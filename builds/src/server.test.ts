import { mkdtempSync, writeFileSync } from 'node:fs';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { Build, Catalogue, HitReport } from '../../shared/build.ts';
import { createServer } from './server.ts';
import { encodeId, openStore, type Store } from './store.ts';

const tier = (damage: number) => ({ damage, critPct: 0, speed: 1, unlocks: [] });
const item = (name: string, kind: 'weapon' | 'armor', rarity: string, tiers = 6) =>
  ({ name, kind, rarity, tiers: Array.from({ length: tiers }, (_, i) => (kind === 'weapon' ? tier((i + 1) * 1000) : { health: 1, unlocks: [] })) });
const ench = (name: string, on: 'weapon' | 'armor', maxLevel = 4) => ({ name, on, maxLevel, buff: '', nerf: '' });
const catalogue = (): Catalogue => ({
  items: [item('Atlantis', 'weapon', 'Legendary'), item('Volt', 'weapon', 'Mythical', 5), item('Elk Armor', 'armor', 'Mythical', 5), item('Mushroom Armor', 'armor', 'Legendary')],
  rings: [{ name: 'Rage Ring', rarity: 'Legendary', bonuses: ['Damage'] }],
  classes: [{ name: 'Knight', rarity: 'Common', modifiers: [], perks: [] }],
  enchantments: [...['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((n) => ench(n, 'weapon')), ench('Speed', 'armor', 3)],
  worlds: ['Sunken Depths', 'Grasslands'],
});
const build: Build = {
  weapon: 'Atlantis', weaponTier: 6, mythic: 'Volt', mythicTier: 5, armor: 'Mushroom Armor', armorTier: 2, ring: 'Rage Ring', ringDamagePct: 12.5, class: 'Knight',
  enchants: [{ name: 'A', level: 4, on: 'weapon' }, { name: 'Speed', level: 3, on: 'armor' }],
};
const report: HitReport = { world: 'Sunken Depths', difficulty: 'Normal', enemy: 'boss', weapon: 'Atlantis', tier: 1, damageBonusPct: 0, hits: 5 };

let dir: string;
let store: Store;
let server: Server;
let url: string;
const setCatalogue = (c: Catalogue) => writeFileSync(join(dir, 'catalogue.json'), JSON.stringify(c));
const post = (path: string, body: unknown, headers = {}) =>
  fetch(url + path, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });

beforeEach(async () => {
  dir = mkdtempSync(join(tmpdir(), 'builds-'));
  setCatalogue(catalogue());
  store = openStore(join(dir, 'builds.db'));
  server = createServer({ store, catalogue: join(dir, 'catalogue.json'), log: () => {} });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterEach(async () => {
  await new Promise((done) => server.close(done));
  store.close();
});

describe('builds', () => {
  it('saves a build under a new 22 character id and returns it', async () => {
    const res = await post('/api/builds', build);
    expect(res.status).toBe(201);
    const { id } = await res.json();
    expect(id).toMatch(/^[\w-]{22}$/);
    const back = await fetch(`${url}/api/builds/${id}`);
    expect(back.status).toBe(200);
    expect(await back.json()).toEqual(build);
    expect((await (await post('/api/builds', build)).json()).id).not.toBe(id);
  });
  it('accepts empty slots', async () => {
    const bare = { ...build, mythic: null, mythicTier: null, armor: null, armorTier: null, ring: null, ringDamagePct: 0, class: null, enchants: [] };
    expect((await post('/api/builds', bare)).status).toBe(201);
  });
  it.each<[string, object]>([
    ['seven enchantments on one item', { enchants: ['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((name) => ({ name, level: 1, on: 'weapon' })) }],
    ['the same enchantment twice', { enchants: [build.enchants[0], build.enchants[0]] }],
    ['an armor enchantment on a weapon', { enchants: [{ name: 'Speed', level: 1, on: 'weapon' }] }],
    ['a level above the maximum', { enchants: [{ name: 'Speed', level: 4, on: 'armor' }] }],
    ['level zero', { enchants: [{ name: 'Speed', level: 0, on: 'armor' }] }],
    ['a non-mythical in the Mythical slot', { mythic: 'Mushroom Armor', mythicTier: 1 }],
    ['the same item in two slots', { weapon: 'Volt', weaponTier: 5 }],
    ['an unknown weapon', { weapon: 'Excalibur 2' }],
    ['no weapon', { weapon: null }],
    ['an armor as weapon', { weapon: 'Mushroom Armor' }],
    ['a tier that does not exist', { weaponTier: 7 }],
    ['half a tier', { weaponTier: 1.5 }],
    ['a tier for an empty slot', { armor: null }],
    ['an unknown ring', { ring: 'One Ring' }],
    ['a huge ring bonus', { ringDamagePct: 1e9 }],
    ['an unknown class', { class: 'Bard' }],
    ['an unknown field', { note: 'hi' }],
    ['a built-in property name', { ring: 'constructor' }],
    ['enchantments that are no list', { enchants: { length: 1 } }],
  ])('refuses %s', async (_, change) => {
    const res = await post('/api/builds', { ...build, ...change });
    expect(res.status).toBe(400);
    expect((await res.json()).error).toEqual(expect.any(String));
  });
  it('refuses bodies that are no JSON object, too large or of another type', async () => {
    for (const body of ['{', 'null', '[]', '"x"']) expect((await post('/api/builds', body)).status).toBe(400);
    expect((await post('/api/builds', JSON.stringify(build) + ' '.repeat(4096))).status).toBe(413);
    expect((await post('/api/builds', build, { 'content-type': 'text/plain' })).status).toBe(415);
  });
  it('still returns a build whose item was removed from the wiki', async () => {
    const { id } = await (await post('/api/builds', build)).json();
    const c = catalogue();
    c.items.shift();
    setCatalogue(c);
    expect(await (await fetch(`${url}/api/builds/${id}`)).json()).toEqual(build);
  });
  it('has no way to change or delete, and 404 for the rest', async () => {
    const { id } = await (await post('/api/builds', build)).json();
    for (const method of ['PUT', 'PATCH', 'DELETE']) expect((await fetch(`${url}/api/builds/${id}`, { method })).status).toBe(405);
    for (const path of ['/api/builds/AAAAAAAAAAAAAAAAAAAAAA', '/api/builds/short', '/api/builds/%00', '/api/nope', '/']) expect((await fetch(url + path)).status).toBe(404);
  });
  it('answers 503 while there is no site yet', async () => {
    server.close();
    server = createServer({ store, catalogue: join(dir, 'none.json'), log: () => {} });
    await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
    url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    expect((await post('/api/builds', build)).status).toBe(503);
  });
});

it('writes a uuid as 22 characters', () => {
  expect(encodeId('00000000-0000-0000-0000-000000000000')).toBe('A'.repeat(22));
  expect(encodeId('ffffffff-ffff-ffff-ffff-ffffffffffff')).toBe('_____________________w');
});

describe('hits', () => {
  const estimates = async () => (await fetch(`${url}/api/hits`)).json();
  it('turns reports into a health range per world, difficulty and enemy', async () => {
    expect(await estimates()).toEqual([]);
    expect((await post('/api/hits', report)).status).toBe(201);
    expect((await post('/api/hits', { ...report, enemy: 'small', hits: 1 })).status).toBe(201);
    const all = await estimates();
    expect(all).toHaveLength(2);
    expect(all).toContainEqual({ world: 'Sunken Depths', difficulty: 'Normal', enemy: 'boss', min: 4000, max: 5000, reports: 1 });
    expect(all).toContainEqual({ world: 'Sunken Depths', difficulty: 'Normal', enemy: 'small', min: 0, max: 1000, reports: 1 });
  });
  it('is not moved outside the others by one wild report', async () => {
    for (const hits of [5, 5, 6, 6, 1000]) await post('/api/hits', { ...report, hits });
    const [boss] = await estimates();
    expect(boss.reports).toBe(5);
    expect(boss.min).toBeGreaterThanOrEqual(4000);
    expect(boss.max).toBeLessThanOrEqual(6000);
  });
  it('counts the damage bonus', async () => {
    await post('/api/hits', { ...report, damageBonusPct: 100 });
    expect((await estimates())[0]).toMatchObject({ min: 8000, max: 10000 });
  });
  it.each<[string, object]>([
    ['0 hits', { hits: 0 }], ['1001 hits', { hits: 1001 }], ['half a hit', { hits: 1.5 }], ['an unknown world', { world: 'Moon' }], ['an unknown difficulty', { difficulty: 'Easy' }],
    ['an unknown enemy', { enemy: 'cat' }], ['an armor', { weapon: 'Mushroom Armor' }], ['an unknown tier', { tier: 9 }], ['a text bonus', { damageBonusPct: '10' }], ['a bonus below -100%', { damageBonusPct: -101 }], ['a bonus above 2000%', { damageBonusPct: 2001 }],
  ])('refuses %s', async (_, change) => expect((await post('/api/hits', { ...report, ...change })).status).toBe(400));
});
