import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, readlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { BlockedError, type Client } from './api.ts';
import { lastFullRun, runSync, schedule, type SyncOptions } from './run.ts';

const fixture = (name: string) => readFileSync(new URL(`../../fixtures/${name}`, import.meta.url), 'utf8');

let dir: string;
let wiki: Record<string, { revid: number; text: string }>;
let calls: string[];
let logs: string[];
let broken: Partial<Client>;

const client = (): Client => ({
  async listPages() {
    calls.push('list');
    return Object.entries(wiki).filter(([t]) => !t.startsWith('Template:'))
      .map(([title, p]) => ({ title, revid: p.revid, redirect: /^#redirect/i.test(p.text) }));
  },
  async fetchWikitext(titles) {
    calls.push(`text ${titles.join()}`);
    return titles.flatMap((title) => (wiki[title] ? [{ title, revid: wiki[title].revid, wikitext: wiki[title].text }] : []));
  },
  async fetchHtml(title) {
    calls.push(`html ${title}`);
    return `<p onclick="x()">${title} v${wiki[title]!.revid}</p><a href="/wiki/BowOld">bow</a>`;
  },
  async fetchSecondSource(titles) {
    calls.push(`second ${titles.join()}`);
    return titles.flatMap((title) => title === 'Weapons' ? [{ title, html: '<a href="/wiki/Bow_of_Luna">x</a><a href="/wiki/Unrelated">x</a><a href="/wiki/%E0%A4%A">x</a>' }]
      : title === 'Bow of Luna' ? [{ title, html: fixture('second-bow-of-luna.html') }] : []);
  },
  async fetchPicture(url) {
    calls.push(`picture ${url.split('/').at(-1)}`);
    return { bytes: new TextEncoder().encode(url), type: 'webp' };
  },
  ...broken,
});
const sync = (opts: Partial<SyncOptions> = {}) => runSync({ full: false, dir, client: client(), log: (m) => logs.push(m), ...opts });
const read = (file: string) => JSON.parse(readFileSync(join(dir, 'current', file), 'utf8'));
const snapshot = () => Object.fromEntries((readdirSync(join(dir, 'current'), { recursive: true, withFileTypes: true }))
  .filter((f) => f.isFile()).map((f) => [join(f.parentPath, f.name), readFileSync(join(f.parentPath, f.name), 'utf8')]));

beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'sync-'));
  calls = [];
  logs = [];
  broken = {};
  wiki = {
    'Bow Of Luna': { revid: 1, text: fixture('bow-of-luna.wikitext') },
    BowOld: { revid: 1, text: '#REDIRECT [[Bow Of Luna]]' },
    'Sunken Depths': { revid: 1, text: fixture('sunken-depths.wikitext') },
    Worlds: { revid: 1, text: fixture('worlds.wikitext') },
    'Void Fishing': { revid: 1, text: fixture('void-fishing.wikitext') },
    'Rage Ring': { revid: 1, text: fixture('rage-ring.wikitext') },
    Books: { revid: 1, text: fixture('books.wikitext') },
    Classes: { revid: 1, text: fixture('classes.wikitext') },
    'Template:Poles': { revid: 1, text: fixture('poles.wikitext') },
    'Template:Baits': { revid: 1, text: fixture('baits.wikitext') },
  };
});

describe('runSync', () => {
  it('publishes everything from both wikis', async () => {
    expect(await sync({ full: true })).toBe('published');
    const [bow] = read('items.json');
    expect(bow).toMatchObject({ name: 'Bow Of Luna', path: '/weapons/bow-of-luna' });
    expect(bow.tiers[3].statsSource).toBe('pixelblade.wiki');
    expect(read('worlds.json').map((w: { name: string }) => w.name)).toContain('Sunken Depths');
    const fishing = read('fishing.json');
    expect([fishing.drops.length, fishing.poles.length, fishing.baits.length].every((n) => n > 0)).toBe(true);
    expect(read('rings.json')).toHaveLength(1);
    expect(read('enchantments.json').length).toBeGreaterThan(0);
    expect(read('classes.json').length).toBeGreaterThan(0);
  });
  it('writes clean articles, with links through redirects', async () => {
    await sync({ full: true });
    expect(read('pages/books.json')).toEqual({
      title: 'Books', path: '/wiki/books', html: '<p>Books v1</p><a href="/weapons/bow-of-luna">bow</a>',
    });
    expect(existsSync(join(dir, 'current/pages/bowold.json'))).toBe(false);
  });
  it('fetches only changed pages in the hourly run', async () => {
    await sync({ full: true });
    calls = [];
    expect(await sync()).toBe('unchanged');
    expect(calls).toEqual(['list']);
    wiki.Books!.revid = 2;
    expect(await sync()).toBe('published');
    expect(calls).toEqual(['list', 'list', 'text Books', 'html Books']);
    expect(read('pages/books.json').html).toContain('v2');
    expect(read('items.json')[0].tiers[3].statsSource).toBe('pixelblade.wiki');
  });
  it('finds an armor the second wiki names without "Armor", but never takes a weapon for it', async () => {
    const armor = fixture('mushroom-armor.wikitext');
    wiki['Celestial Dragon Armor'] = { revid: 1, text: armor };
    wiki['Volt Armor'] = { revid: 1, text: armor };
    wiki.Volt = { revid: 1, text: fixture('volt.wikitext') };
    broken.fetchSecondSource = async (titles) => {
      calls.push(`second ${titles.join()}`);
      return titles.includes('Weapons') ? [{ title: 'Weapons', html: '<a href="/wiki/Volt">x</a><a href="/wiki/Celestial_Dragon">x</a>' }]
        : [{ title: 'Volt', html: fixture('second-volt.html') }, { title: 'Celestial Dragon', html: fixture('second-celestial-dragon.html') }];
    };
    await sync({ full: true });
    expect(calls).toContain('second Volt,Celestial Dragon');
    const { second } = JSON.parse(readFileSync(join(dir, 'cache.json'), 'utf8'));
    expect(Object.keys(second).sort()).toEqual(['celestialdragonarmor', 'volt']);
  });
  it('leaves out empty pages and links to them', async () => {
    wiki.Empty = { revid: 1, text: '[[Category:Weather]]' };
    broken.fetchHtml = async (title) => title === 'Empty' ? '<div><!-- report --></div>' : '<p>ok <a href="/wiki/Empty">x</a></p>';
    await sync({ full: true });
    expect(existsSync(join(dir, 'current/pages/empty.json'))).toBe(false);
    expect(read('pages/books.json').html).toBe('<p>ok <span>x</span></p>');
  });
  describe('pictures', () => {
    const img = (dir: string, name: string) => `<img src="//static.wikitide.net/pixelbladewiki/thumb/a/ab/${name}.png/${dir}px-${name}.png">`;
    let shown: string;
    beforeEach(() => {
      shown = img('220', 'Bow_Of_Luna') + img('66', 'Sunken_Depths_Island') + img('90', 'Classic_Pole') + img('90', 'Normal-Morvik');
      broken.fetchSecondSource = async (titles) => titles.includes('Weapons') ? [{ title: 'Weapons', html: shown }] : [];
      broken.fetchHtml = async () => '<p>ok</p><img data-image-key="Classic_Pole.png"><img data-image-key="Nope.png">';
    });
    it('stores them locally and gives them to items, worlds, bosses, poles and articles', async () => {
      await sync({ full: true });
      const { image } = read('items.json')[0];
      expect(image).toMatch(/^\/img\/bow-of-luna-[0-9a-f]{8}\.webp$/);
      expect(readFileSync(join(dir, 'current', image), 'utf8')).toMatch(/220px-Bow_Of_Luna/);
      const depths = read('worlds.json').find((w: { name: string }) => w.name === 'Sunken Depths');
      expect(depths.image).toMatch(/sunken-depths-island/);
      expect(depths.bosses.at(-1).image).toMatch(/normal-morvik/);
      expect(read('fishing.json').poles.find((p: { name: string }) => p.name === 'Classic Pole').image).toMatch(/classic-pole/);
      expect(read('pages/books.json').html).toMatch(/^<p>ok<\/p><img src="\/img\/classic-pole-[^"]+" loading="lazy" \/>$/);
    });
    it('has no picture rather than an outside or missing one', async () => {
      shown = '';
      await sync({ full: true });
      expect(read('items.json')[0]).not.toHaveProperty('image');
      expect(read('rings.json')[0]).not.toHaveProperty('image');
    });
    it('downloads each only once and carries on when one fails', async () => {
      const ok = broken.fetchPicture;
      broken.fetchPicture = async (url) => { if (url.includes('Luna')) throw new Error('too big'); return { bytes: new Uint8Array([1]), type: 'png' }; };
      expect(await sync({ full: true })).toBe('published');
      expect(logs.join()).toMatch(/Bow_Of_Luna\.png.*too big/);
      broken.fetchPicture = ok;
      delete broken.fetchPicture;
      calls = [];
      expect(await sync({ full: true })).toBe('published');
      expect(calls.filter((c) => c.startsWith('picture'))).toEqual(['picture 220px-Bow_Of_Luna.png']);
    });
  });
  it('remembers the last complete full run, for after a restart', async () => {
    expect(await lastFullRun(dir)).toBe(-Infinity);
    await sync();
    expect(await lastFullRun(dir)).toBe(-Infinity);
    await sync({ full: true });
    const at = await lastFullRun(dir);
    expect(Math.abs(Date.now() - at)).toBeLessThan(5000);
    broken.fetchSecondSource = async () => { throw new BlockedError('403'); };
    await sync({ full: true });
    expect(await lastFullRun(dir)).toBe(at);
  });
  it('publishes again when the site itself is a new version', async () => {
    expect(await sync({ version: 'a' })).toBe('published');
    expect(await sync({ version: 'a' })).toBe('unchanged');
    expect(await sync({ version: 'b' })).toBe('published');
  });
  it('reads an item named like a built-in property', async () => {
    wiki.Constructor = { revid: 1, text: fixture('volt.wikitext') };
    expect(await sync({ full: true })).toBe('published');
    expect(read('items.json').map((i: { name: string }) => i.name)).toContain('Constructor');
  });
  it('skips an item whose second wiki data is broken', async () => {
    await sync({ full: true });
    const cache = JSON.parse(readFileSync(join(dir, 'cache.json'), 'utf8'));
    wiki.Volt = { revid: 1, text: fixture('volt.wikitext') };
    cache.second.volt = {};
    writeFileSync(join(dir, 'cache.json'), JSON.stringify(cache));
    expect(await sync()).toBe('published');
    expect(logs.join()).toMatch(/Volt: /);
    expect(read('items.json').map((i: { name: string }) => i.name)).toEqual(['Bow Of Luna']);
  });
  it('drops pages that were deleted on the wiki', async () => {
    await sync({ full: true });
    delete wiki['Rage Ring'];
    expect(await sync()).toBe('published');
    expect(read('rings.json')).toEqual([]);
  });
  it('logs a page that fails and carries on', async () => {
    broken.fetchHtml = async (title) => {
      if (title === 'Classes') throw new Error('cannot render');
      return '<p>ok</p>';
    };
    expect(await sync({ full: true })).toBe('published');
    expect(logs.join()).toMatch(/Classes.*cannot render/);
    expect(read('pages/books.json').html).toBe('<p>ok</p>');
    broken = {};
    calls = [];
    await sync();
    expect(calls).toContain('html Classes');
  });

  describe('keeps the old site untouched when', () => {
    let before: Record<string, string>;
    let release: string;
    beforeEach(async () => {
      await sync({ full: true });
      before = snapshot();
      release = readlinkSync(join(dir, 'current'));
      wiki.Books!.revid = 2;
    });
    const unchanged = () => {
      expect(snapshot()).toEqual(before);
      expect(readlinkSync(join(dir, 'current'))).toBe(release);
    };
    it('the wiki blocks us, and makes no more requests', async () => {
      broken.fetchHtml = async (title) => { calls.push(`blocked ${title}`); throw new BlockedError('403 from fandom'); };
      calls = [];
      expect(await sync({ full: true })).toBe('failed');
      expect(calls.filter((c) => c.startsWith('blocked'))).toHaveLength(1);
      expect(calls.at(-1)).toMatch(/^blocked/);
      expect(logs.join()).toMatch(/BLOCKED.*403/);
      unchanged();
    });
    it('the second wiki blocks us', async () => {
      broken.fetchSecondSource = async () => { throw new BlockedError('403 from pixelblade.wiki'); };
      expect(await sync({ full: true })).toBe('failed');
      unchanged();
    });
    it('the build fails, and publishes the change next time', async () => {
      const build = async (_: string, out: string) => { writeFileSync(join(out, 'half'), 'x'); throw new Error('build broke'); };
      expect(await sync({ build })).toBe('failed');
      expect(logs.join()).toMatch(/build broke/);
      unchanged();
      expect(await sync()).toBe('published');
      expect(read('pages/books.json').html).toContain('v2');
    });
    it('the wiki suddenly lists almost nothing', async () => {
      wiki = { Books: wiki.Books! };
      expect(await sync()).toBe('failed');
      unchanged();
    });
    it('no item can be read any more', async () => {
      wiki['Bow Of Luna'] = { revid: 2, text: 'new template' };
      expect(await sync()).toBe('failed');
      expect(logs.join()).toMatch(/items/);
      unchanged();
    });
  });

  it('builds from the data and keeps one older release', async () => {
    const build = async (data: string, out: string) => { mkdirSync(join(out, 'd')); cpSync(data, join(out, 'd'), { recursive: true }); };
    for (let v = 1; v <= 4; v++) {
      wiki.Books!.revid = v;
      expect(await sync({ build })).toBe('published');
    }
    expect(read('d/pages/books.json').html).toContain('v4');
    expect(readdirSync(join(dir, 'releases'))).toHaveLength(2);
  });
});

describe('schedule', () => {
  it('runs hourly, does a full run daily, and never two at once', async () => {
    let now = 0;
    let active = 0;
    const runs: [number, boolean][] = [];
    const stop = new Error('stop');
    await expect(schedule({
      now: () => now,
      sleep: async (ms) => { now += ms; if (runs.length >= 26) throw stop; },
      run: async (full) => {
        expect(++active).toBe(1);
        await Promise.resolve();
        runs.push([now / 3_600_000, full]);
        now += 5 * 60_000;
        active--;
        return 'unchanged';
      },
    })).rejects.toBe(stop);
    expect(runs.map(([h]) => h)).toEqual(runs.map((_, i) => i));
    expect(runs.filter(([, full]) => full).map(([h]) => h)).toEqual([0, 24]);
  });
  it('does not start with a full run soon after the last one', async () => {
    const HOUR = 3_600_000;
    let now = 100 * HOUR;
    const runs: boolean[] = [];
    await expect(schedule({
      lastFull: 90 * HOUR, now: () => now, sleep: async (ms) => { now += ms; if (runs.length > 14) throw new Error('stop'); },
      run: async (full) => { runs.push(full); return 'unchanged'; },
    })).rejects.toThrow('stop');
    expect(runs.indexOf(true)).toBe(14);
  });
});
