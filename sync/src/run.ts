import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, readlink, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import type { World } from '../../shared/types.ts';
import { BlockedError, createClient, type Client } from './api.ts';
import { parseBaits, parseClasses, parseEnchantments, parseFishing, parseItem, parsePoles, parseRing, parseWorld, parseWorlds } from './parse.ts';
import { sanitize, slugs } from './sanitize.ts';
import { decode, merge, parsePictures, parseSecondSource, type Picture, type SecondItem } from './second.ts';

export type Result = 'published' | 'unchanged' | 'failed';
export interface SyncOptions {
  /** Read every page again, and the second wiki. Otherwise only changed pages. */
  full: boolean;
  /** Holds cache.json, releases/ and `current`, a link to the release being served. */
  dir: string;
  client?: Client;
  /** Makes the site in `out` from the data files in `data`. Without it the data itself is published. */
  build?: (data: string, out: string) => Promise<void>;
  /** Names the version of the site, so that a new one is built even when the wiki did not change. */
  version?: string;
  log?: (message: string) => void;
}

interface CachedPage { revid: number; redirect: boolean; wikitext: string; html?: string }
interface Cache {
  pages: Record<string, CachedPage>;
  templates: Record<string, string>;
  /** By item name in letters and digits only: the wikis spell names differently. */
  second: Record<string, SecondItem>;
  /** By file name without extension, in letters and digits only. */
  pictures: Record<string, { url: string; file: string }>;
  publishedItems: number;
  /** When both wikis were last read completely, in ms. */
  lastFull?: number;
}

const TEMPLATES = ['Template:Poles', 'Template:Baits'];
const SECOND_LISTS = ['Weapons', 'Armor'];
const PICTURE_PAGES = ['Rings', 'Locations', 'Enemies', 'Enchants', 'Classes', 'Fishing', 'Items', 'Raids', 'Pets'];
/** Fewer pages or items than this part of last time means the wiki is broken, not smaller. */
const LEAST_KEPT = 0.5;
/** Marks a page to be read again next time. */
const RETRY = -1;

const key = (name: string) => name.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const pictureKey = (file: string) => key(file.slice(0, file.length - extname(file).length));
const message = (error: unknown) => (error instanceof Error ? error.message : String(error));

export async function runSync({ full, dir, client = createClient(), build = copy, version = '', log = console.log }: SyncOptions): Promise<Result> {
  try {
    await mkdir(dir, { recursive: true });
    const cache = await readCache(dir);
    try {
      await fetchChanges(cache, client, dir, full, log);
      if (full) cache.lastFull = Date.now();
    } finally {
      await writeCache(dir, cache);
    }
    const { files, items } = content(cache, log);
    if (items < cache.publishedItems * LEAST_KEPT) throw new Error(`only ${items} items could be read, last time ${cache.publishedItems}`);
    if (!(await publish(dir, files, Object.values(cache.pictures).map((p) => p.file), version, build))) return 'unchanged';
    cache.publishedItems = items;
    await writeCache(dir, cache);
    log(`Published ${items} items and ${Object.keys(cache.pages).length} pages`);
    return 'published';
  } catch (error) {
    log(`${error instanceof BlockedError ? 'BLOCKED by the wiki' : 'Sync failed'}: ${message(error)}. The old site stays.`);
    return 'failed';
  }
}

export const lastFullRun = async (dir: string) => (await readCache(dir)).lastFull ?? -Infinity;

const EMPTY: Cache = { pages: {}, templates: {}, second: {}, pictures: {}, publishedItems: 0 };

async function readCache(dir: string): Promise<Cache> {
  try {
    return { ...EMPTY, ...JSON.parse(await readFile(join(dir, 'cache.json'), 'utf8')) as Partial<Cache> };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    return structuredClone(EMPTY);
  }
}

async function writeCache(dir: string, cache: Cache): Promise<void> {
  await writeFile(join(dir, 'cache.json.tmp'), JSON.stringify(cache));
  await rename(join(dir, 'cache.json.tmp'), join(dir, 'cache.json'));
}

async function fetchChanges(cache: Cache, client: Client, dir: string, full: boolean, log: (m: string) => void): Promise<void> {
  const list = await client.listPages();
  const known = Object.keys(cache.pages).length;
  if (list.length === 0 || list.length < known * LEAST_KEPT) throw new Error(`the wiki lists ${list.length} pages, last time ${known}`);

  const titles = new Set(list.map((p) => p.title));
  for (const title of Object.keys(cache.pages)) if (!titles.has(title)) delete cache.pages[title];

  const changed = list.filter((p) => full || cache.pages[p.title]?.revid !== p.revid);
  const redirects = new Set(changed.filter((p) => p.redirect).map((p) => p.title));
  const texts = changed.length ? await client.fetchWikitext(changed.map((p) => p.title)) : [];
  for (const { title, revid, wikitext } of texts) {
    const page: CachedPage = { ...cache.pages[title], revid: RETRY, redirect: redirects.has(title), wikitext };
    cache.pages[title] = page;
    try {
      if (page.redirect) delete page.html;
      else page.html = await client.fetchHtml(title);
      page.revid = revid;
    } catch (error) {
      if (error instanceof BlockedError) throw error;
      log(`${title}: ${message(error)}`);
    }
  }

  if (full || TEMPLATES.some((t) => cache.templates[t] === undefined)) {
    for (const { title, wikitext } of await client.fetchWikitext(TEMPLATES)) cache.templates[title] = wikitext;
  }
  if (full) await fetchSecond(cache, client, dir, log);
}

async function fetchSecond(cache: Cache, client: Client, dir: string, log: (m: string) => void): Promise<void> {
  const names = Object.entries(cache.pages).filter(([, p]) => /\{\{\s*Statsbox/i.test(p.wikitext)).map(([title]) => key(title));
  const wanted = new Map(names.map((name) => [name, name]));
  for (const name of names) {
    const short = name.replace(/armor$/, '');
    if (!wanted.has(short)) wanted.set(short, name);
  }
  const lists = await client.fetchSecondSource(SECOND_LISTS);
  const listed = lists.flatMap(({ html }) => [...html.matchAll(/href="\/wiki\/([^":?#]+)"/g)].map(([, t]) => decode(t!)?.replaceAll('_', ' ') ?? ''));
  const titles = [...new Set(listed)].filter((title) => wanted.has(key(title)));
  const pages = await client.fetchSecondSource(titles);
  for (const { title, html } of pages) {
    const item = parseSecondSource(html);
    const name = wanted.get(key(title));
    if (name && item.tiers.length) cache.second[name] = item;
  }
  const others = await client.fetchSecondSource(PICTURE_PAGES);
  await fetchPictures(cache, client, dir, parsePictures([...lists, ...pages, ...others].map((p) => p.html).join('')), log);
}

async function fetchPictures(cache: Cache, client: Client, dir: string, pictures: Picture[], log: (m: string) => void): Promise<void> {
  await mkdir(join(dir, 'img'), { recursive: true });
  for (const { name, url } of pictures) {
    const id = pictureKey(name);
    if (Object.hasOwn(cache.pictures, id) && cache.pictures[id]!.url === url) continue;
    try {
      const { bytes, type } = await client.fetchPicture(url);
      const hash = createHash('sha256').update(url).digest('hex').slice(0, 8);
      const file = `${slugs([name.slice(0, name.length - extname(name).length)]).values().next().value}-${hash}.${type}`;
      await writeFile(join(dir, 'img', file), bytes);
      cache.pictures[id] = { url, file };
    } catch (error) {
      if (error instanceof BlockedError) throw error;
      log(`${name}: ${message(error)}`);
    }
  }
}

const isEmpty = ({ html }: CachedPage) =>
  html !== undefined && !/<img|[^\s]/.test(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(?!img)[^>]*>/g, ''));

/** All data files, by path. A page that cannot be read is logged and left out. */
function content(cache: Cache, log: (m: string) => void): { files: Map<string, string>; items: number } {
  const attempt = <T>(title: string, read: () => T): T | null => {
    try {
      return read();
    } catch (error) {
      log(`${title}: ${message(error)}`);
      return null;
    }
  };
  const all = Object.entries(cache.pages).sort(([a], [b]) => (a < b ? -1 : 1));
  const articles = all.filter(([, p]) => !p.redirect && !isEmpty(p));
  const slug = slugs(articles.map(([title]) => title));
  const parseAll = <T>(parse: (title: string, wikitext: string) => T | null) =>
    articles.flatMap(([title, p]) => attempt(title, () => parse(title, p.wikitext)) ?? []);
  const from = <T>(title: string, parse: (wikitext: string) => T[]): T[] => {
    const text = cache.pages[title]?.wikitext ?? cache.templates[title];
    if (text === undefined) log(`${title}: not on the wiki`);
    const found = attempt(title, () => parse(text ?? '')) ?? [];
    if (text !== undefined && found.length === 0) log(`${title}: nothing could be read from it`);
    return found;
  };

  const picture = (file: string) => {
    const id = pictureKey(file);
    return Object.hasOwn(cache.pictures, id) ? `/img/${cache.pictures[id]!.file}` : undefined;
  };
  /** The first of these pictures we have, instead of the wiki's file name. */
  const pictured = <T extends { image?: string }>({ image, ...rest }: T, ...names: string[]) => {
    const found = [...(image ? [image] : []), ...names.map((n) => `${n}.png`)].map(picture).find(Boolean);
    return { ...rest, ...(found && { image: found }) };
  };
  const named = <T extends { name: string; image?: string }>(list: T[], ...suffixes: string[]) =>
    list.map((x) => pictured(x, x.name, ...suffixes.map((s) => x.name + s)));
  const boss = <T extends { name: string; image?: string }>(b: T) => {
    const short = b.name.replace(/^The /, '').replace(/(?:,| the ).*$/, '');
    return pictured(b, b.name, short, `Normal-${b.name}`, `Normal-${short}`);
  };

  const items = parseAll((title, wikitext) => {
    const item = parseItem(title, wikitext);
    const second = Object.hasOwn(cache.second, key(title)) ? cache.second[key(title)] : undefined;
    return item && { ...pictured(second ? merge(item, second) : item, title, title.replace(/ Armor$/, '')), path: `/${item.kind}s/${slug.get(title)}` };
  });
  const listed = from('Worlds', parseWorlds);
  const worlds = parseAll(parseWorld).map((world: World) => {
    const bosses = listed.find((w) => key(w.name) === key(world.name))?.bosses ?? world.bosses;
    return { ...pictured(world, `${world.name} Island`), bosses: bosses.map(boss), path: `/worlds/${slug.get(world.name)}` };
  }).sort((a, b) => a.number! - b.number!);

  const links = new Map(articles.map(([title]) => [title, `/wiki/${slug.get(title)}`]));
  for (const { name, path } of [...items, ...worlds]) links.set(name, path);
  for (const [title, page] of all) {
    const to = page.redirect && links.get(page.wikitext.match(/\[\[([^\]|#]+)/)?.[1]?.trim().replaceAll('_', ' ') ?? '');
    if (to) links.set(title, to);
  }

  const files = new Map<string, unknown>([
    ['items.json', items],
    ['worlds.json', worlds],
    ['fishing.json', {
      drops: named(from('Void Fishing', parseFishing)), poles: named(from('Template:Poles', parsePoles)), baits: named(from('Template:Baits', parseBaits)),
    }],
    ['enchantments.json', named(from('Books', parseEnchantments), ' Book')],
    ['rings.json', named(parseAll(parseRing))],
    ['classes.json', named(from('Classes', parseClasses), 'Class')],
  ]);
  for (const [title, { html }] of articles) {
    const clean = html === undefined ? null : attempt(title, () => sanitize(html, links, picture));
    if (clean !== null) files.set(`pages/${slug.get(title)}.json`, { title, path: links.get(title), html: clean });
  }
  return { files: new Map([...files].map(([file, data]) => [file, JSON.stringify(data)])), items: items.length };
}

const copy = (data: string, out: string) => cp(data, out, { recursive: true });

/** Builds into a new directory, then moves the `current` link in one step. False when nothing changed. */
async function publish(dir: string, files: Map<string, string>, pictures: string[], version: string, build: NonNullable<SyncOptions['build']>): Promise<boolean> {
  const release = createHash('sha256').update(JSON.stringify([version, pictures, ...files])).digest('hex').slice(0, 16);
  const current = join(dir, 'current');
  const previous = await readlink(current).catch(() => null);
  if (previous === join('releases', release)) return false;

  const data = join(dir, 'data');
  const out = join(dir, 'releases', `${release}.tmp`);
  try {
    await rm(data, { recursive: true, force: true });
    await rm(out, { recursive: true, force: true });
    await mkdir(out, { recursive: true });
    for (const [file, text] of files) {
      await mkdir(dirname(join(data, file)), { recursive: true });
      await writeFile(join(data, file), text);
    }
    await mkdir(join(data, 'img'), { recursive: true });
    for (const file of pictures) await cp(join(dir, 'img', file), join(data, 'img', file));
    await build(data, out);
    await rm(join(dir, 'releases', release), { recursive: true, force: true });
    await rename(out, join(dir, 'releases', release));
  } finally {
    await rm(out, { recursive: true, force: true });
  }

  await rm(`${current}.tmp`, { force: true });
  await symlink(join('releases', release), `${current}.tmp`);
  await rename(`${current}.tmp`, current);
  for (const old of await readdir(join(dir, 'releases'))) {
    if (old !== release && join('releases', old) !== previous) await rm(join(dir, 'releases', old), { recursive: true, force: true });
  }
  return true;
}

const HOUR = 3_600_000;

/** Runs every hour, one after the other, and once a day in full. Never returns. */
export async function schedule({ run, lastFull = -Infinity, now = Date.now, sleep = (ms) => new Promise<void>((done) => setTimeout(done, ms)) }: {
  run: (full: boolean) => Promise<Result>;
  lastFull?: number;
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
}): Promise<never> {
  for (;;) {
    const start = now();
    const full = start - lastFull >= 24 * HOUR;
    if (full) lastFull = start;
    await run(full);
    await sleep(Math.max(0, start + HOUR - now()));
  }
}
