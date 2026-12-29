import { readFile } from 'node:fs/promises';
import { createServer as createHttpServer, type IncomingMessage, type Server } from 'node:http';
import type { Catalogue } from '../../shared/build.ts';
import { healthRange } from '../../shared/dps.ts';
import type { Store } from './store.ts';
import { InvalidError, parseBuild, parseHit } from './validate.ts';

const MAX_BODY_BYTES = 4096;
const BUILD_PATH = /^\/api\/builds\/([\w-]{22})$/;

class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function readJson(req: IncomingMessage): Promise<unknown> {
  if (!/^application\/json\b/i.test(req.headers['content-type'] ?? '')) throw new HttpError(415, 'Send JSON');
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req as AsyncIterable<Buffer>) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'Too large');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, 'Not valid JSON');
  }
}

export function createServer({ store, catalogue, log = console.error }: { store: Store; catalogue: string; log?: (m: string) => void }): Server {
  /** Read each time: a sync may have published a new one. */
  const readCatalogue = async () => {
    try {
      return JSON.parse(await readFile(catalogue, 'utf8')) as Catalogue;
    } catch {
      throw new HttpError(503, 'The site is still being built, try again in a few minutes');
    }
  };

  async function answer(req: IncomingMessage): Promise<{ status: number; body: string }> {
    const path = req.url!.split('?')[0]!;
    const json = (status: number, value: unknown) => ({ status, body: JSON.stringify(value) });
    if (path === '/api/health' && req.method === 'GET') return json(200, { ok: true });
    if (path === '/api/builds') {
      if (req.method !== 'POST') throw new HttpError(405, 'Only POST');
      const body = await readJson(req);
      return json(201, { id: store.saveBuild(parseBuild(body, await readCatalogue())) });
    }
    if (path === '/api/hits') {
      if (req.method === 'GET') return json(200, store.estimates());
      if (req.method !== 'POST') throw new HttpError(405, 'Only GET and POST');
      const body = await readJson(req);
      const { report, damage, critPct } = parseHit(body, await readCatalogue());
      store.addHit({ ...report, ...healthRange(report.hits, { damage, critPct }, [report.damageBonusPct]) });
      return json(201, { ok: true });
    }
    const id = path.match(BUILD_PATH)?.[1];
    if (id) {
      if (req.method !== 'GET') throw new HttpError(405, 'Only GET: saved builds never change');
      const build = store.findBuild(id);
      if (build) return { status: 200, body: build };
    }
    throw new HttpError(404, 'Not found');
  }

  return createHttpServer(async (req, res) => {
    let reply: { status: number; body: string };
    try {
      reply = await answer(req);
    } catch (error) {
      const status = error instanceof HttpError ? error.status : error instanceof InvalidError ? 400 : 500;
      if (status === 500) log(`${req.method} ${req.url}: ${error instanceof Error ? error.stack : error}`);
      reply = { status, body: JSON.stringify({ error: status === 500 ? 'Something went wrong' : (error as Error).message }) };
      if (!req.complete) res.setHeader('connection', 'close');
    }
    res.writeHead(reply.status, { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }).end(reply.body);
  });
}
