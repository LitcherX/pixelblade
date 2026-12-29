import type { Item, Rarity, Tier } from '../../shared/types.ts';
import { toRarity } from './parse.ts';
import { number, plain } from './wikitext.ts';

export interface SecondTier { stats: Record<string, number>; attackSpeed?: number }
export interface SecondItem { type?: string; rarity?: Rarity; tiers: SecondTier[] }

const COLUMNS = { dmg: 'Damage', crit: 'Crit', hp: 'Health', eng: 'Energy' } as const;

/** Weapon type and tier table of a rendered pixelblade.wiki item page. */
export function parseSecondSource(html: string): SecondItem {
  const tiers: SecondTier[] = [];
  for (const [, row] of html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)) {
    const tier = Number(row!.match(/pb-tier-pill[^>]*>\s*Tier (\d+)/)?.[1]);
    if (tier !== tiers.length + 1) continue;
    const cell = (name: string) => number(plain(row!.match(new RegExp(`class="td-${name}"[^>]*>([\\s\\S]*?)</td>`))?.[1] ?? ''));
    const stats: Record<string, number> = {};
    for (const [column, stat] of Object.entries(COLUMNS)) {
      const value = cell(column);
      if (value !== undefined) stats[stat] = value;
    }
    const speed = cell('spd');
    const weapon = row!.includes('td-dmg');
    if (speed !== undefined && !weapon) stats.Speed = speed;
    tiers.push({ stats, ...(speed !== undefined && weapon && { attackSpeed: speed }) });
  }
  while (tiers.length && mainStat(tiers.at(-1)!.stats) === undefined) tiers.pop();
  const rarity = toRarity(html.match(/pb-rarity-tag[^>]*>\s*(\w+)/)?.[1]);
  const type = plain(html.match(/pb-type-sub">([^•<]*)•/)?.[1] ?? '');
  return { ...(type && { type }), ...(rarity && { rarity }), tiers };
}

const mainStat = (stats: Record<string, number> | null | undefined) => stats?.Damage ?? stats?.Health;

/** Adds pixelblade.wiki's speeds and missing tiers. Fandom decides which tiers exist, unless it lists no stats at all. */
export function merge(item: Item, { type, rarity, tiers: second }: SecondItem): Item {
  if (second.length === 0) return item;
  const tiers: Tier[] = item.tiers.map((t) => ({ ...t }));
  if (tiers.every((t) => !t.stats)) {
    while (tiers.length < second.length) tiers.push({ stats: null, unlocks: [], cost: {} });
  }

  // Some Fandom pages put the top tier's stats in tier 1. The other wiki shows which tier they belong to.
  const listed = tiers.filter((t) => t.stats);
  const top = tiers.length - 1;
  if (top > 0 && listed.length === 1 && tiers[0]!.stats && mainStat(tiers[0]!.stats) === mainStat(second[top]?.stats)) {
    const { stats, statsSource, attackSpeed } = tiers[0]!;
    Object.assign(tiers[top]!, { stats, statsSource }, attackSpeed && { attackSpeed });
    tiers[0]!.stats = null;
    delete tiers[0]!.statsSource;
    delete tiers[0]!.attackSpeed;
  }

  tiers.forEach((tier, i) => {
    const other = second[i];
    if (!other) return;
    if (mainStat(tier.stats) === undefined) {
      tier.stats = other.stats;
      tier.statsSource = 'pixelblade.wiki';
    }
    if (other.attackSpeed !== undefined) {
      const fandom = tier.attackSpeed?.value;
      tier.attackSpeed = {
        value: other.attackSpeed,
        source: 'pixelblade.wiki',
        ...(fandom !== undefined && fandom !== other.attackSpeed && { other: fandom }),
      };
    }
  });
  return { ...item, rarity: item.rarity ?? rarity ?? null, ...(type && item.kind === 'weapon' && { weaponType: type }), tiers };
}

export interface Picture { name: string; width: number; url: string }
/** Pictures that only say a photo is still to come. */
const PLACEHOLDERS = ['Voidsucks.jpg'];

/** Null when an address is not properly encoded. */
export function decode(text: string): string | null {
  try {
    return decodeURIComponent(text);
  } catch {
    return null;
  }
}

/** The largest version of every picture on a rendered pixelblade.wiki page. */
export function parsePictures(html: string): Picture[] {
  const found = new Map<string, Picture>();
  for (const [tag] of html.matchAll(/<img[^>]*>/g)) {
    const sources = [...tag.matchAll(/\ssrc(?:set)?="([^"]*)"/g)].map(([, value]) => value).join(' ');
    for (const [url, file, px] of sources.matchAll(/\/\/static\.wikitide\.net\/pixelbladewiki\/(?:thumb\/)?\w\/\w\w\/([^/"\s]+)(?:\/(\d+)px[^"\s]*)?/g)) {
      const name = decode(file!);
      const width = Number(px ?? 0);
      if (!name || !/\.(?:png|jpe?g|webp|gif)$/i.test(name) || PLACEHOLDERS.includes(name) || width < (found.get(name)?.width ?? 0)) continue;
      found.set(name, { name, width, url: `https:${url}` });
    }
  }
  return [...found.values()];
}
