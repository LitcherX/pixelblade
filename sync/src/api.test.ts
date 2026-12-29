import { describe, expect, it, vi } from 'vitest';
import { BlockedError, createClient } from './api.ts';

type Reply = { status?: number; json?: unknown; text?: string; url?: string; type?: string; body?: BodyInit };

/** Answers each request from `answer`; records the URLs asked for. */
function client(answer: (url: URL, call: number) => Reply | Error) {
  const urls: URL[] = [];
  const agents: (string | null)[] = [];
  const waits: number[] = [];
  const fetch = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = new URL(String(input));
    urls.push(url);
    agents.push(new Headers(init?.headers).get('user-agent'));
    const r = answer(url, urls.length);
    if (r instanceof Error) throw r;
    const res = new Response(r.body ?? r.text ?? JSON.stringify(r.json), {
      status: r.status ?? 200,
      headers: { 'content-type': r.type ?? (r.text === undefined ? 'application/json' : 'text/html') },
    });
    Object.defineProperty(res, 'url', { value: r.url ?? url.href });
    return res;
  });
  const c = createClient({ fetch: fetch as typeof globalThis.fetch, sleep: async (ms) => void waits.push(ms) });
  return { c, urls, agents, waits };
}
const page = (title: string, revid: number, extra = {}) => ({ title, lastrevid: revid, ns: 0, ...extra });

describe('listPages', () => {
  it('follows continue and reports redirects', async () => {
    const { c } = client((url) => {
      if (url.searchParams.get('gapnamespace') !== '0') return { json: { batchcomplete: true } };
      return url.searchParams.get('gapcontinue')
        ? { json: { query: { pages: [page('Volt', 2, { redirect: true })] } } }
        : { json: { continue: { gapcontinue: 'Volt', continue: '-||' }, query: { pages: [page('Atlantis', 1)] } } };
    });
    expect(await c.listPages()).toEqual([
      { title: 'Atlantis', revid: 1, redirect: false },
      { title: 'Volt', revid: 2, redirect: true },
    ]);
  });
  it('never asks for talk, wall, thread, comment or user namespaces', async () => {
    const { c, urls } = client(() => ({ json: { batchcomplete: true } }));
    await c.listPages();
    const asked = urls.map((u) => Number(u.searchParams.get('gapnamespace')));
    expect(asked).toContain(0);
    expect(asked.filter((n) => n % 2 === 1 || [2, 1200, 1201, 2000, 2001].includes(n))).toEqual([]);
  });
  it('names itself honestly', async () => {
    const { c, agents } = client(() => ({ json: { batchcomplete: true } }));
    await c.listPages();
    expect(agents[0]).toMatch(/^pixel-blade-wiki-sync\//);
    expect(agents[0]).not.toMatch(/mozilla/i);
  });
});

describe('fetchWikitext', () => {
  it('asks for at most 50 titles at a time', async () => {
    const { c, urls } = client((url) => ({
      json: { query: { pages: url.searchParams.get('titles')!.split('|').map((title) => ({
        title, revisions: [{ revid: 7, slots: { main: { content: `text of ${title}` } } }] })) } },
    }));
    const titles = Array.from({ length: 120 }, (_, i) => `P${i}`);
    const pages = await c.fetchWikitext(titles);
    expect(urls.map((u) => u.searchParams.get('titles')!.split('|').length)).toEqual([50, 50, 20]);
    expect(pages).toHaveLength(120);
    expect(pages[119]).toEqual({ title: 'P119', revid: 7, wikitext: 'text of P119' });
  });
  it('collects pages whose text arrives only after continue', async () => {
    const rev = (n: string) => [{ revid: 1, slots: { main: { content: n } } }];
    const { c } = client((url) => url.searchParams.get('rvcontinue')
      ? { json: { query: { pages: [{ title: 'A' }, { title: 'B', revisions: rev('b') }] } } }
      : { json: { continue: { rvcontinue: 'x' }, query: { pages: [{ title: 'A', revisions: rev('a') }, { title: 'B' }] } } });
    expect((await c.fetchWikitext(['A', 'B'])).map((p) => p.wikitext)).toEqual(['a', 'b']);
  });
  it('leaves out pages that do not exist', async () => {
    const { c } = client(() => ({ json: { query: { pages: [{ title: 'Fishing', missing: true }] } } }));
    expect(await c.fetchWikitext(['Fishing'])).toEqual([]);
  });
});

describe('errors', () => {
  it.each([402, 403, 429])('stops at once on %i', async (status) => {
    const { c, urls } = client(() => ({ status, json: {} }));
    await expect(c.fetchWikitext(['A'])).rejects.toBeInstanceOf(BlockedError);
    expect(urls).toHaveLength(1);
  });
  it('treats a browser challenge instead of JSON as a block', async () => {
    const { c, urls } = client(() => ({ text: '<title>Just a moment...</title>' }));
    await expect(c.fetchWikitext(['A'])).rejects.toBeInstanceOf(BlockedError);
    expect(urls).toHaveLength(1);
  });
  it('retries other failures three times, then gives up', async () => {
    const { c, urls } = client((_, n) => (n % 2 ? { status: 500, json: {} } : new Error('socket closed')));
    await expect(c.fetchWikitext(['A'])).rejects.toThrow();
    expect(urls).toHaveLength(4);
  });
  it('recovers when a retry works', async () => {
    const { c } = client((_, n) => (n === 1 ? { status: 502, json: {} } : { json: { query: { pages: [] } } }));
    expect(await c.fetchWikitext(['A'])).toEqual([]);
  });
  it('reports an API error', async () => {
    const { c } = client(() => ({ json: { error: { code: 'badvalue', info: 'Bad value' } } }));
    await expect(c.fetchWikitext(['A'])).rejects.toThrow(/Bad value/);
  });
});

describe('fetchHtml', () => {
  it('returns the rendered page', async () => {
    const { c, urls } = client(() => ({ json: { parse: { title: 'Volt', revid: 9, text: '<p>Volt</p>' } } }));
    expect(await c.fetchHtml('Volt')).toBe('<p>Volt</p>');
    expect(urls[0]!.searchParams.get('action')).toBe('parse');
  });
});

describe('fetchSecondSource', () => {
  it('reads only allowed pages, slowly, and skips missing ones', async () => {
    const { c, urls, waits } = client((url) => (url.pathname.endsWith('Nope') ? { status: 404, text: '' } : { text: `<h1>${url.pathname}</h1>` }));
    const pages = await c.fetchSecondSource(["Dragon's Heart", 'Nope', 'Bow of Luna']);
    expect(urls.map((u) => u.origin + u.pathname)).toEqual([
      "https://pixelblade.wiki/wiki/Dragon's_Heart", 'https://pixelblade.wiki/wiki/Nope', 'https://pixelblade.wiki/wiki/Bow_of_Luna']);
    expect(urls.every((u) => u.search === '')).toBe(true);
    expect(waits).toEqual([2000, 2000]);
    expect(pages.map((p) => p.title)).toEqual(["Dragon's Heart", 'Bow of Luna']);
  });
  it('stops when it is blocked', async () => {
    const { c, urls } = client(() => ({ status: 403, text: '' }));
    await expect(c.fetchSecondSource(['A', 'B'])).rejects.toBeInstanceOf(BlockedError);
    expect(urls).toHaveLength(1);
  });
});

describe('fetchPicture', () => {
  const url = 'https://static.wikitide.net/pixelbladewiki/thumb/f/f5/Volt.png/270px-Volt.png';
  const png = '\x89PNG\r\n\x1a\n';
  const latin = (text: string) => Uint8Array.from(text, (c) => c.charCodeAt(0));
  it('downloads a picture and tells its real type', async () => {
    const { c, waits } = client(() => ({ body: latin(png + 'data'), type: 'image/png' }));
    expect(await c.fetchPicture(url)).toEqual({ bytes: latin(png + 'data'), type: 'png' });
    expect(waits).toEqual([500]);
    for (const [start, type] of [['\xff\xd8\xff', 'jpg'], ['GIF89a', 'gif'], ['RIFF1234WEBP', 'webp']]) {
      expect((await client(() => ({ body: latin(start!), type: 'image/png' })).c.fetchPicture(url)).type).toBe(type);
    }
  });
  it('refuses other places and anything that is not a picture', async () => {
    const { c, urls } = client((u) => u.pathname.endsWith('svg') ? { text: '<svg>', type: 'image/svg+xml' }
      : u.pathname.endsWith('fake.png') ? { text: '<script>x</script>', type: 'image/png' } : { text: 'no' });
    for (const bad of ['https://static.wikia.nocookie.net/a.png', 'https://static.wikitide.net/otherwiki/a.png', 'http://static.wikitide.net/pixelbladewiki/a.png',
      'https://static.wikitide.net/pixelbladewiki/../otherwiki/a.png']) await expect(c.fetchPicture(bad)).rejects.toThrow();
    expect(urls).toHaveLength(0);
    for (const file of ['a.png', 'a.svg', 'fake.png']) await expect(c.fetchPicture(`https://static.wikitide.net/pixelbladewiki/${file}`)).rejects.toThrow(/no picture/);
  });
  it('stops reading a file that is too large', async () => {
    let sent = 0;
    const body = new ReadableStream({ pull(s) { sent++; if (sent > 1000) s.close(); else s.enqueue(new Uint8Array(100_000)); } });
    await expect(client(() => ({ body, type: 'image/png' })).c.fetchPicture(url)).rejects.toThrow(/too large/);
    expect(sent).toBeLessThan(30);
  });
});
