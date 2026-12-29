const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
const SHORTEST = 60;

/** The first real paragraph of an article, as plain text. */
export function firstParagraph(html: string): string | undefined {
  for (const [, inner] of html.matchAll(/<p>([\s\S]*?)<\/p>/g)) {
    const text = inner!.replace(/<[^>]*>/g, '').replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (e) => ENTITIES[e]!).replace(/\s+/g, ' ').trim();
    if (text.length >= SHORTEST) return text;
  }
  return undefined;
}
