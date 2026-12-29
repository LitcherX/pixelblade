import { randomUUID } from 'node:crypto';
import Database from 'better-sqlite3';
import type { Build, HealthEstimate, HitReport } from '../../shared/build.ts';

/** A uuid as 22 characters that are safe in an address. */
export const encodeId = (uuid: string) => Buffer.from(uuid.replaceAll('-', ''), 'hex').toString('base64url');

export type StoredHit = HitReport & { min: number; max: number };
export type Store = ReturnType<typeof openStore>;

const median = (values: number[]) => {
  const sorted = values.toSorted((a, b) => a - b);
  const mid = sorted.length >> 1;
  return Math.round(sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2);
};

export function openStore(file: string) {
  const db = new Database(file);
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS builds (id TEXT PRIMARY KEY, body TEXT NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP) STRICT;
    CREATE TABLE IF NOT EXISTS hits (
      id INTEGER PRIMARY KEY, world TEXT NOT NULL, difficulty TEXT NOT NULL, enemy TEXT NOT NULL,
      weapon TEXT NOT NULL, tier INTEGER NOT NULL, bonus REAL NOT NULL, hits INTEGER NOT NULL,
      min INTEGER NOT NULL, max INTEGER NOT NULL, created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) STRICT;`);
  const insertBuild = db.prepare<[string, string]>('INSERT INTO builds (id, body) VALUES (?, ?)');
  const selectBuild = db.prepare<[string], { body: string }>('SELECT body FROM builds WHERE id = ?');
  const insertHit = db.prepare<[StoredHit]>(`INSERT INTO hits (world, difficulty, enemy, weapon, tier, bonus, hits, min, max)
    VALUES (@world, @difficulty, @enemy, @weapon, @tier, @damageBonusPct, @hits, @min, @max)`);
  const selectHits = db.prepare<[], Omit<HealthEstimate, 'reports'>>('SELECT world, difficulty, enemy, min, max FROM hits');

  return {
    saveBuild(build: Build): string {
      const id = encodeId(randomUUID());
      insertBuild.run(id, JSON.stringify(build));
      return id;
    },
    /** The build as it was saved, as JSON. */
    findBuild: (id: string): string | undefined => selectBuild.get(id)?.body,
    addHit: (hit: StoredHit): void => void insertHit.run(hit),
    /** The middle report counts, so one wild value changes little. */
    estimates(): HealthEstimate[] {
      const groups = Map.groupBy(selectHits.all(), (h) => JSON.stringify([h.world, h.difficulty, h.enemy]));
      return [...groups.values()].map((all) => ({
        world: all[0]!.world, difficulty: all[0]!.difficulty, enemy: all[0]!.enemy,
        min: median(all.map((h) => h.min)), max: median(all.map((h) => h.max)), reports: all.length,
      }));
    },
    backup: (to: string) => db.backup(to),
    close: () => void db.close(),
  };
}
