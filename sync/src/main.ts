import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSite } from './build.ts';
import { lastFullRun, runSync, schedule } from './run.ts';

const dir = process.env.SYNC_DIR ?? 'data';
const ROOT = fileURLToPath(new URL('../../', import.meta.url));

/** Changes with the site's own code, so that an update is built even when the wiki did not change. */
async function siteVersion(): Promise<string> {
  const hash = createHash('sha256');
  for (const part of ['site/src', 'site/public', 'shared', 'package-lock.json']) {
    const path = join(ROOT, part);
    const files = part.endsWith('.json') ? [path] : (await readdir(path, { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => join(f.parentPath, f.name)).sort();
    for (const file of files) hash.update(file.slice(ROOT.length)).update(await readFile(file));
  }
  return hash.digest('hex');
}

const version = await siteVersion();
const run = (full: boolean) => runSync({ full, dir, build: buildSite, version, log: (m) => console.log(`${new Date().toISOString()} ${m}`) });
if (process.argv.includes('--once')) {
  if ((await run(true)) === 'failed') process.exitCode = 1;
} else {
  await schedule({ run, lastFull: await lastFullRun(dir) });
}
