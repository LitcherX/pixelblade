import type { LocalItem, LocalWorld } from './data.ts';
import { itemIcon, num, rarityColor, worldColor, type IconName } from './look.ts';

/** One line of a section's list. */
export interface Row {
  path: string;
  name: string;
  sub?: string;
  /** Coloured words before `sub`. */
  tag?: string;
  color: string;
  nameColor?: string;
  icon: IconName;
  image?: string;
  tiers?: number;
  right?: string;
  /** Shows "Until ..." or "Off sale" by today's date instead of `right`. */
  sale?: { window?: { from: string; to: string } };
}

const base = (i: LocalItem): Row => ({
  path: i.path, name: i.name, tag: i.rarity ?? 'Rarity unknown', sub: (i.weaponType ?? i.kind).toLowerCase(),
  color: rarityColor(i.rarity), icon: itemIcon(i), tiers: i.tiers.length, ...(i.image && { image: i.image }),
});

export function itemRow(i: LocalItem): Row {
  const stat = i.tiers.at(-1)?.stats?.[i.kind === 'weapon' ? 'Damage' : 'Health'];
  return { ...base(i), right: stat === undefined ? 'unknown' : `${num(stat)} ${i.kind === 'weapon' ? 'dmg' : 'HP'}` };
}

export const vaultedRow = (i: LocalItem): Row => ({
  ...base(i), path: i.path.replace(/^\/\w+/, '/vaulted'), sale: i.saleWindow ? { window: i.saleWindow } : {},
});

export const worldRow = (w: LocalWorld): Row => ({
  path: w.path, name: w.name, nameColor: worldColor(w.name), color: worldColor(w.name), icon: 'world', ...(w.image && { image: w.image }),
  sub: w.bosses.map((b) => b.name.split(',')[0]).join(', ') || 'Bosses not listed', ...(w.number && { right: String(w.number) }),
});

const plain = (path: string, name: string, sub: string, icon: IconName, color = '#b8c0cc'): Row => ({ path, name, sub, icon, color });
export const MORE: Row[] = [
  plain('/planner', 'Build planner', 'Make and share a build', 'gem', '#f2b84b'),
  plain('/armors', 'Armors', 'Stats and passives', 'armor'),
  plain('/enchantments', 'Enchantments and rings', 'Effects and trade-offs', 'book'),
  plain('/wiki', 'All wiki pages', 'Everything else', 'page'),
];
export const FISHING: Row[] = [
  plain('/fishing', 'Fishing chances', 'What you can catch', 'fish', '#5dade2'),
  plain('/fishing/calculator', 'Fishing calculator', 'Your rod, bait and bag', 'bars', '#f2b84b'),
  plain('/wiki/void-fishing', 'How to fish', 'Timing, luck and unlock', 'page'),
];
