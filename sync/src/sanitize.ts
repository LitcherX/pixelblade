import sanitizeHtml from 'sanitize-html';

const FANDOM = 'pixelblade.fandom.com';
const PICTURES = 'static.wikia.nocookie.net';
const BASE = `https://${FANDOM}/`;

/** File names may have 255 bytes. This leaves room for a number and an extension. */
const MAX_SLUG_BYTES = 200;

function shorten(text: string): string {
  let bytes = 0;
  let short = '';
  for (const char of text) {
    bytes += Buffer.byteLength(char);
    if (bytes > MAX_SLUG_BYTES) break;
    short += char;
  }
  return short;
}

/** Local names for wiki pages: safe as file name and address, and unique. */
export function slugs(titles: string[]): Map<string, string> {
  const taken = new Set<string>();
  return new Map(titles.map((title) => {
    const base = shorten(title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-/, '')).replace(/-$/, '') || 'page';
    let slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    taken.add(slug);
    return [title, slug];
  }));
}

/** The local or outside address of a link, or null when it leads nowhere we can show. */
function target(href: string, links: Map<string, string>): string | null {
  if (href.startsWith('#')) return href;
  if (!URL.canParse(href, BASE)) return null;
  const url = new URL(href, BASE);
  if (!/^https?:$/.test(url.protocol) || url.host === PICTURES) return null;
  if (url.host !== FANDOM) return url.href;
  try {
    const title = decodeURIComponent(url.pathname.replace(/^\/wiki\//, '')).replaceAll('_', ' ');
    const path = links.get(title[0]?.toUpperCase() + title.slice(1));
    return path ? path + url.hash : null;
  } catch {
    return null;
  }
}

/** Wiki HTML without scripts, styles or outside images. `links`: page title to local path. `images`: wiki file name to local path. */
export function sanitize(html: string, links: Map<string, string>, images: Map<string, string> = new Map()): string {
  return sanitizeHtml(html, {
    allowedTags: [
      'a', 'b', 'big', 'blockquote', 'br', 'caption', 'center', 'code', 'dd', 'del', 'div', 'dl', 'dt', 'em', 'figcaption', 'figure',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'li', 'ol', 'p', 'pre', 's', 'small', 'span', 'strong', 'sub', 'sup',
      'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'u', 'ul',
    ],
    allowedAttributes: {
      '*': ['id'], a: ['href', 'rel'], img: ['src', 'alt', 'width', 'height', 'loading'], td: ['colspan', 'rowspan'], th: ['colspan', 'rowspan'],
    },
    allowedClasses: { '*': ['wds-*', 'tabber', 'wikitable', 'article-table', 'mw-collapsible', 'mw-collapsed'] },
    allowedSchemes: ['http', 'https'],
    allowProtocolRelative: false,
    transformTags: {
      a: (_, { href = '', id }) => {
        const to = target(href, links);
        if (to === null) return { tagName: 'span', attribs: { ...(id && { id }) } };
        return { tagName: 'a', attribs: { href: to, ...(id && { id }), ...(/^http/.test(to) && { rel: 'noopener noreferrer' }) } };
      },
      img: (_, { 'data-image-key': key = '', alt, width, height }) => {
        const src = images.get(key.replaceAll('_', ' ')) ?? images.get(key);
        return { tagName: 'img', attribs: src ? { src, ...(alt && { alt }), ...(width && { width }), ...(height && { height }), loading: 'lazy' } : {} };
      },
    },
    exclusiveFilter: ({ tag, attribs }) => tag === 'img' && !attribs.src,
  });
}
