/** Helpers that turn wikitext into plain text. The result is data to show, never HTML. */

const ENTITIES: Record<string, string> = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };

export function plain(wikitext: string): string {
  return wikitext
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\[\[(?:File|Image):[^\]]*\]\]/gi, '')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/\{\{\s*([^{}|]*?)\s*\}\}/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/'{2,}/g, '')
    .replace(/&(nbsp|amp|lt|gt|quot|#39);/g, (_, e: string) => ENTITIES[e]!)
    .replace(/[\s\uFEFF]+/g, ' ')
    .trim();
}

export function number(text: string | undefined): number | undefined {
  const m = text?.replaceAll(',', '').match(/-?\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : undefined;
}

/** The text between `{{name` and its matching `}}`, or null. */
export function template(wikitext: string, name: RegExp): string | null {
  const start = wikitext.match(new RegExp(`\\{\\{\\s*(?:${name.source})`, 'i'));
  if (start?.index === undefined) return null;
  const from = start.index + start[0].length;
  for (let depth = 1, i = from; i < wikitext.length - 1; i++) {
    const pair = wikitext.slice(i, i + 2);
    if (pair === '{{') { depth++; i++; }
    else if (pair === '}}') {
      if (--depth === 0) return wikitext.slice(from, i);
      i++;
    }
  }
  return null;
}

/** Cells of every table row, without the cell's own attributes. */
export function tableRows(wikitext: string): string[][] {
  return wikitext.split(/\n\|-[^\n]*/).map((row) =>
    row
      .split(/\n\|(?![-}])/)
      .slice(1)
      .map((cell) => cell.replace(/\n\|\}[\s\S]*$/, '').replace(/^\s*(?:[a-z]+="[^"]*"\s*)*\|/i, '')),
  );
}
