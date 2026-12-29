import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseItem } from './parse.ts';
import { merge, parsePictures, parseSecondSource } from './second.ts';

const read = (f: string) => readFileSync(new URL(`../../fixtures/${f}`, import.meta.url), 'utf8');
const both = (title: string, wikitext: string, html: string) => merge(parseItem(title, read(wikitext))!, parseSecondSource(read(html)));

describe('parseSecondSource', () => {
  it('reads weapon tiers', () => {
    const { type, tiers: t } = parseSecondSource(read('second-bow-of-luna.html'));
    expect(type).toBe('Bow');
    expect(parseSecondSource(read('second-bow-of-luna.html')).rarity).toBe('Vaulted');
    expect(t).toHaveLength(6);
    expect(t[3]).toMatchObject({ stats: { Damage: 17933.1, Crit: 26.6 }, attackSpeed: 1.2 });
  });
  it('reads armor tiers, where speed is walking speed', () => {
    const { tiers: t } = parseSecondSource(read('second-celestial-dragon.html'));
    expect(t[0]).toEqual({ stats: { Health: 2739, Speed: 21, Energy: 187 } });
    expect(t).toHaveLength(6);
  });
  it('returns nothing for other pages', () => {
    expect(parseSecondSource('<p>hello</p>')).toEqual({ tiers: [] });
  });
});

describe('merge', () => {
  it('moves stats Fandom lists in the wrong tier', () => {
    const b = both('Bow Of Luna', 'bow-of-luna.wikitext', 'second-bow-of-luna.html');
    expect(b.tiers.map((t) => t.stats!.Damage)).toEqual([6230, 9725.1, 13722.1, 17933.1, 22289.6, 26757.5]);
    expect(b.tiers[0]!.statsSource).toBe('pixelblade.wiki');
    expect(b.tiers[5]!.statsSource).toBe('fandom');
    expect(b.tiers[5]!.stats!.Frost).toBe(50);
    expect(b.tiers[0]!.attackSpeed).toEqual({ value: 1, source: 'pixelblade.wiki' });
    expect(b.tiers[5]!.attackSpeed).toEqual({ value: 1.3, source: 'pixelblade.wiki' });
  });
  it('keeps Fandom stats when Fandom lists the tier', () => {
    const v = both('Volt', 'volt.wikitext', 'second-volt.html');
    expect(v.tiers.map((t) => t.statsSource)).toEqual(Array(5).fill('fandom'));
  });
  it('shows both speeds when the wikis disagree', () => {
    const atlantis = parseItem('Atlantis', read('atlantis.wikitext'))!;
    const second = [0.8, 0.8, 0.8, 0.9, 1, 1.1].map((attackSpeed) => ({ stats: {}, attackSpeed }));
    const m = merge(atlantis, { type: 'Greatsword', tiers: second });
    expect(m.tiers[5]!.attackSpeed).toEqual({ value: 1.1, source: 'pixelblade.wiki', other: 1 });
    expect(m.tiers[3]!.attackSpeed).toEqual({ value: 0.9, source: 'pixelblade.wiki' });
  });
  it('leaves the item alone without a second source', () => {
    const atlantis = parseItem('Atlantis', read('atlantis.wikitext'))!;
    expect(merge(atlantis, { tiers: [] })).toEqual(atlantis);
  });
  it('does not invent tiers Fandom does not have', () => {
    const volt = parseItem('Volt', read('volt.wikitext'))!;
    expect(merge(volt, { tiers: Array(9).fill({ stats: { Damage: 1 }, attackSpeed: 2 }) }).tiers).toHaveLength(5);
  });
  it('skips a tier the second wiki leaves blank', () => {
    expect(parseSecondSource(read('second-volt.html')).tiers).toHaveLength(5);
  });
  it('takes all tiers from the second wiki when Fandom lists no stats', () => {
    const katars = parseItem('Katars', read('katars.wikitext'))!;
    const m = merge(katars, { type: 'Dual Blades', rarity: 'Rare', tiers: Array.from({ length: 8 }, (_, i) => ({ stats: { Damage: i + 1 }, attackSpeed: 1 })) });
    expect(m.tiers.map((t) => t.stats!.Damage)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(m.tiers[1]!.cost.copies).toBe(4);
    expect(m).toMatchObject({ weaponType: 'Dual Blades', rarity: 'Rare' });
  });
  it('fills a tier that has only side stats', () => {
    const daggers = parseItem('Void Daggers', read('void-daggers.wikitext'))!;
    const m = merge(daggers, { tiers: Array.from({ length: 6 }, (_, i) => ({ stats: { Damage: 100 * (i + 1), Crit: 10 }, attackSpeed: 1 })) });
    expect(m.tiers[1]).toMatchObject({ stats: { Damage: 200, Crit: 10 }, statsSource: 'pixelblade.wiki' });
    expect(m.tiers[0]!.stats!.Damage).toBe(2550);
  });
  it('keeps the tiers after a blank one in the middle', () => {
    const row = (n: number, dmg: string) => `<tr><td><span class="pb-tier-pill">Tier ${n}</span></td><td class="td-dmg">${dmg}</td><td class="td-spd">1.0</td></tr>`;
    const { tiers } = parseSecondSource(row(1, '10') + row(2, '—') + row(3, '30') + row(4, '—'));
    expect(tiers.map((t) => t.stats.Damage)).toEqual([10, undefined, 30]);
  });
});

describe('parsePictures', () => {
  it('finds the largest version of each picture of this wiki', () => {
    const base = '//static.wikitide.net/pixelbladewiki';
    const html = `<img src="${base}/thumb/9/9a/Dragon%27s_Heart.png/110px-Dragon%27s_Heart.png" srcset="${base}/thumb/9/9a/Dragon%27s_Heart.png/220px-Dragon%27s_Heart.png 2x">
      <img src="${base}/thumb/9/9a/Dragon%27s_Heart.png/40px-Dragon%27s_Heart.png"><img src="${base}/a/ab/Small.png"><img src="${base}/thumb/0/0c/Voidsucks.jpg/220px-Voidsucks.jpg">
      <img src="https://meta.miraheze.org/cc.png"><img src="//static.wikitide.net/commonswiki/f/fe/Powered.svg">`;
    expect(parsePictures(html)).toEqual([
      { name: "Dragon's_Heart.png", width: 220, url: `https:${base}/thumb/9/9a/Dragon%27s_Heart.png/220px-Dragon%27s_Heart.png` },
      { name: 'Small.png', width: 0, url: `https:${base}/a/ab/Small.png` },
    ]);
  });
  it('ignores broken addresses, other attributes and files that are no pictures', () => {
    const at = (file: string) => `//static.wikitide.net/pixelbladewiki/a/ab/${file}`;
    expect(parsePictures(`<img src="${at('%E0%A4%A.png')}"><img alt="${at('Alt.png')}"><img src="${at('x.html')}"><img src="${at('Ok.PNG')}">`).map((p) => p.name)).toEqual(['Ok.PNG']);
  });
});
