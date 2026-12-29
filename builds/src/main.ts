import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Catalogue } from '../../shared/build.ts';
import { createServer } from './server.ts';
import { openStore } from './store.ts';
import { backUp, seedHits } from './upkeep.ts';

const dir = process.env.BUILDS_DIR ?? 'data/builds';
const catalogue = process.env.CATALOGUE ?? 'data/current/catalogue.json';
const EVERY = 10 * 60_000;

await mkdir(join(dir, 'backup'), { recursive: true });
const store = openStore(join(dir, 'builds.db'));
const server = createServer({ store, catalogue }).listen(Number(process.env.PORT ?? 8081));

async function upkeep() {
  try {
    await backUp(store, join(dir, 'backup'));
    seedHits(store, JSON.parse(await readFile(catalogue, 'utf8')) as Catalogue);
  } catch (error) {
    // Before the first sync there is no catalogue yet; the next round tries again.
    console.error(`Upkeep: ${error instanceof Error ? error.message : error}`);
  }
}
await upkeep();
setInterval(upkeep, EVERY).unref();

for (const signal of ['SIGTERM', 'SIGINT'] as const) process.on(signal, () => server.close(() => { store.close(); process.exit(0); }));
