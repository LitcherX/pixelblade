import { readdir, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import type { Catalogue, HitReport } from '../../shared/build.ts';
import { healthRange } from '../../shared/dps.ts';
import type { Store } from './store.ts';

/** The owner's own observation (2026-12-29): one hit for small enemies, 5 to 6 for bosses. */
const FIRST_REPORT = { world: 'Sunken Depths', difficulty: 'Normal', weapon: 'Bow Of Luna', tier: 4, damageBonusPct: 0 } as const;
const FIRST_HITS: Pick<HitReport, 'enemy' | 'hits'>[] = [{ enemy: 'small', hits: 1 }, { enemy: 'boss', hits: 5 }, { enemy: 'boss', hits: 6 }];

/** Fills an empty list of reports with the owner's first one. */
export function seedHits(store: Store, catalogue: Catalogue): void {
  const tier = catalogue.items.find((i) => i.name === FIRST_REPORT.weapon)?.tiers[FIRST_REPORT.tier - 1];
  if (tier?.damage === undefined || store.estimates().length > 0) return;
  const w = { damage: tier.damage, critPct: tier.critPct ?? 0 };
  for (const hit of FIRST_HITS) store.addHit({ ...FIRST_REPORT, ...hit, ...healthRange(hit.hits, w) });
}

const KEEP = 7;
const BACKUP = /^builds-\d{4}-\d{2}-\d{2}\.db$/;

export async function backUp(store: Store, dir: string, now = new Date()): Promise<void> {
  await store.backup(join(dir, `builds-${now.toISOString().slice(0, 10)}.db`));
  const files = (await readdir(dir)).filter((f) => BACKUP.test(f)).sort();
  for (const file of files.slice(0, -KEEP)) await unlink(join(dir, file));
}
