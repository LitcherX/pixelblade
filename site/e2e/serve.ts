/** Builds the site from the sample data and serves it the way Caddy does. For tests only. */
import { mkdtemp, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { createServer as createBuilds } from '../../builds/src/server.ts';
import { openStore } from '../../builds/src/store.ts';
import { seedHits } from '../../builds/src/upkeep.ts';
import { buildSite } from '../../sync/src/build.ts';

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.webp': 'image/webp', '.png': 'image/png',
};
const out = await mkdtemp(join(tmpdir(), 'pixel-blade-e2e-'));
await buildSite('site/e2e/data', out);
const catalogue = join(out, 'catalogue.json');
const store = openStore(':memory:');
seedHits(store, JSON.parse(await readFile(catalogue, 'utf8')));
const builds = createBuilds({ store, catalogue });
createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url!, 'http://localhost').pathname));
  if (path.startsWith('/api/')) return void builds.emit('request', req, res);
  for (const file of path === '/' ? ['index.html'] : /^\/b\//.test(path) ? ['b.html'] : [path, `${path}.html`]) {
    try {
      const body = await readFile(join(out, file));
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
      return;
    } catch { /* try the next name */ }
  }
  res.writeHead(404).end('Not found');
}).listen(Number(process.argv[2]));
