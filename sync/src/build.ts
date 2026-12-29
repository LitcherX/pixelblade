import { execFile } from 'node:child_process';
import { cp, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const run = promisify(execFile);
const bin = (name: string) => join(ROOT, 'node_modules/.bin', name);

/** Builds the site from the data files, then its search index. */
export async function buildSite(data: string, out: string): Promise<void> {
  const opts = { cwd: ROOT, env: { ...process.env, DATA_DIR: resolve(data), ASTRO_TELEMETRY_DISABLED: '1' }, maxBuffer: 50_000_000 };
  // Astro moves files into place, which fails between disks, so it builds beside its own work folder.
  await mkdir(join(ROOT, '.astro'), { recursive: true });
  const work = await mkdtemp(join(ROOT, '.astro', 'site-'));
  try {
    await run(bin('astro'), ['build', '--root', 'site', '--outDir', work], opts);
    await run(bin('pagefind'), ['--site', work], opts);
    await cp(work, out, { recursive: true });
    await cp(join(data, 'img'), join(out, 'img'), { recursive: true });
  } finally {
    await rm(work, { recursive: true, force: true });
  }
}
