const FANDOM = 'https://pixelblade.fandom.com/api.php';
const SECOND = 'https://pixelblade.wiki/wiki/';
const PICTURES = 'https://static.wikitide.net/pixelbladewiki/';
/** What a file really is, by its first bytes. Never trust its name or the header alone. */
const PICTURE_TYPES = { png: /^\x89PNG\r\n\x1a\n/, jpg: /^\xff\xd8\xff/, gif: /^GIF8[79]a/, webp: /^RIFF[^]{4}WEBP/ };
export type PictureType = keyof typeof PICTURE_TYPES;
const MAX_PICTURE_BYTES = 2_000_000;
const PICTURE_WAIT = 500;
const USER_AGENT = 'pixel-blade-wiki-sync/1.0 (private read-only copy)';
/** Main, project, help, category and blog pages. No talk, walls, threads, comments or user pages. */
const NAMESPACES = [0, 4, 12, 14, 500, 502];
const BLOCKED = [402, 403, 429];
const BATCH = 50;
const RETRY_WAITS = [1000, 5000, 15000];
const SECOND_SOURCE_WAIT = 2000;

/** The wiki refused us. Stop and report it; never work around it. */
export class BlockedError extends Error {
  override name = 'BlockedError';
}

export interface PageRef { title: string; revid: number; redirect: boolean }
export interface PageText { title: string; revid: number; wikitext: string }
export type Client = ReturnType<typeof createClient>;

interface ApiPage {
  title: string;
  lastrevid?: number;
  redirect?: boolean;
  revisions?: { revid: number; slots: { main: { content: string } } }[];
}
interface ApiReply {
  error?: { info: string };
  continue?: Record<string, string>;
  query?: { pages?: ApiPage[] };
  parse?: { text: string };
}

export function createClient(deps: { fetch?: typeof fetch; sleep?: (ms: number) => Promise<void> } = {}) {
  const doFetch = deps.fetch ?? fetch;
  const sleep = deps.sleep ?? ((ms) => new Promise<void>((done) => setTimeout(done, ms)));

  async function get(url: string): Promise<Response> {
    for (let attempt = 0; ; attempt++) {
      let failure: Error;
      try {
        const res = await doFetch(url, { headers: { 'user-agent': USER_AGENT }, signal: AbortSignal.timeout(30_000) });
        if (BLOCKED.includes(res.status)) throw new BlockedError(`${res.status} from ${new URL(url).host}`);
        if (res.ok || res.status === 404) return res;
        failure = new Error(`${res.status} from ${url}`);
      } catch (error) {
        if (error instanceof BlockedError) throw error;
        failure = error as Error;
      }
      const wait = RETRY_WAITS[attempt];
      if (wait === undefined) throw failure;
      await sleep(wait);
    }
  }

  async function api(params: Record<string, string>): Promise<ApiReply> {
    const res = await get(`${FANDOM}?${new URLSearchParams({ ...params, format: 'json', formatversion: '2' })}`);
    if (!res.headers.get('content-type')?.includes('json')) {
      throw new BlockedError('pixelblade.fandom.com sent a web page instead of data');
    }
    const reply = (await res.json()) as ApiReply;
    if (reply.error) throw new Error(reply.error.info);
    return reply;
  }

  async function* queryPages(params: Record<string, string>): AsyncGenerator<ApiPage> {
    let next: Record<string, string> | undefined = {};
    while (next) {
      const reply: ApiReply = await api({ action: 'query', ...params, ...next });
      yield* reply.query?.pages ?? [];
      next = reply.continue;
    }
  }

  return {
    async listPages(): Promise<PageRef[]> {
      const pages: PageRef[] = [];
      for (const ns of NAMESPACES) {
        for await (const p of queryPages({ generator: 'allpages', gapnamespace: String(ns), gaplimit: '500', prop: 'info' })) {
          pages.push({ title: p.title, revid: p.lastrevid ?? 0, redirect: p.redirect ?? false });
        }
      }
      return pages;
    },

    async fetchWikitext(titles: string[]): Promise<PageText[]> {
      const pages: PageText[] = [];
      for (let i = 0; i < titles.length; i += BATCH) {
        const batch = titles.slice(i, i + BATCH).join('|');
        for await (const p of queryPages({ prop: 'revisions', rvprop: 'ids|content', rvslots: 'main', titles: batch })) {
          const rev = p.revisions?.[0];
          if (rev) pages.push({ title: p.title, revid: rev.revid, wikitext: rev.slots.main.content });
        }
      }
      return pages;
    },

    async fetchHtml(title: string): Promise<string> {
      const reply = await api({ action: 'parse', page: title, prop: 'text', disableeditsection: '1' });
      if (!reply.parse) throw new Error(`No rendered page for ${title}`);
      return reply.parse.text;
    },

    /** pixelblade.wiki allows automated reading of /wiki/ pages only, so no API here. */
    async fetchSecondSource(titles: string[]): Promise<{ title: string; html: string }[]> {
      const pages: { title: string; html: string }[] = [];
      for (const [i, title] of titles.entries()) {
        if (i > 0) await sleep(SECOND_SOURCE_WAIT);
        const res = await get(SECOND + encodeURIComponent(title.replaceAll(' ', '_')));
        if (res.ok) pages.push({ title, html: await res.text() });
      }
      return pages;
    },

    async fetchPicture(url: string): Promise<{ bytes: Uint8Array; type: PictureType }> {
      const { href } = new URL(url);
      if (!href.startsWith(PICTURES)) throw new Error('not a picture of pixelblade.wiki');
      await sleep(PICTURE_WAIT);
      const res = await get(href);
      const chunks: Uint8Array[] = [];
      let size = 0;
      if (res.ok) {
        for await (const chunk of res.body ?? []) {
          size += chunk.length;
          if (size > MAX_PICTURE_BYTES) throw new Error('picture too large');
          chunks.push(chunk);
        }
      }
      const bytes = new Uint8Array(Buffer.concat(chunks));
      const start = Buffer.from(bytes.subarray(0, 16)).toString('latin1');
      const type = (Object.keys(PICTURE_TYPES) as PictureType[]).find((t) => PICTURE_TYPES[t].test(start));
      if (!type) throw new Error(`no picture: ${res.status} ${res.headers.get('content-type')}`);
      return { bytes, type };
    },
  };
}
