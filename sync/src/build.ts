import { execFile } from 'node:child_process';
import { cp } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const run = promisify(execFile);
const bin = (name: string) => join(ROOT, 'node_modules/.bin', name);

/** Builds the site from the data files, then its search index. */
export async function buildSite(data: string, out: string): Promise<void> {
  const opts = { cwd: ROOT, env: { ...process.env, DATA_DIR: resolve(data), ASTRO_TELEMETRY_DISABLED: '1' }, maxBuffer: 50_000_000 };
  await run(bin('astro'), ['build', '--root', 'site', '--outDir', resolve(out)], opts);
  await cp(join(data, 'img'), join(out, 'img'), { recursive: true });
  await run(bin('pagefind'), ['--site', resolve(out)], opts);
}
