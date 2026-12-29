import { mkdtempSync, readdirSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { expect, it } from 'vitest';
import type { Catalogue } from '../../shared/build.ts';
import { openStore } from './store.ts';
import { backUp, seedHits } from './upkeep.ts';

const luna = { name: 'Bow Of Luna', kind: 'weapon' as const, rarity: 'Vaulted', tiers: Array.from({ length: 6 }, () => ({ damage: 17933.1, critPct: 26.6, unlocks: [] })) };
const catalogue: Catalogue = { items: [luna], rings: [], classes: [], enchantments: [], worlds: ['Sunken Depths'] };

it('starts with the owner’s first report, once', () => {
  const store = openStore(':memory:');
  seedHits(store, catalogue);
  seedHits(store, catalogue);
  const all = store.estimates();
  expect(all.find((e) => e.enemy === 'small')).toMatchObject({ world: 'Sunken Depths', difficulty: 'Normal', min: 0, max: 17933, reports: 1 });
  const boss = all.find((e) => e.enemy === 'boss')!;
  expect(boss.min).toBeGreaterThan(80_000);
  expect(boss.max).toBeLessThan(125_000);
  store.close();
});
it('does nothing when the bow is not in the catalogue', () => {
  const store = openStore(':memory:');
  seedHits(store, { ...catalogue, items: [] });
  expect(store.estimates()).toEqual([]);
  store.close();
});
it('writes a readable backup and keeps the last seven', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'backup-'));
  for (let d = 1; d <= 8; d++) writeFileSync(join(dir, `builds-2026-12-0${d}.db`), '');
  writeFileSync(join(dir, 'notes.txt'), 'mine');
  utimesSync(join(dir, 'notes.txt'), 0, 0);
  const store = openStore(join(dir, 'live.db'));
  const id = store.saveBuild({ weapon: 'x' } as never);
  await backUp(store, dir, new Date('2026-12-29T05:00:00Z'));
  store.close();
  const files = readdirSync(dir).filter((f) => f.startsWith('builds-'));
  expect(files.sort()).toEqual(['03', '04', '05', '06', '07', '08', '29'].map((d) => `builds-2026-12-${d}.db`));
  expect(readdirSync(dir)).toContain('notes.txt');
  const copy = new Database(join(dir, 'builds-2026-12-29.db'), { readonly: true });
  expect(copy.prepare('SELECT id FROM builds').get()).toEqual({ id });
  copy.close();
});
