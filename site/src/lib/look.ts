import type { Item, Rarity } from '../../../shared/types.ts';

export const RARITY: Record<Rarity, string> = {
  Common: '#b8c0cc', Rare: '#5dade2', Epic: '#c084fc', Legendary: '#fbbf24', Mythical: '#f472b6', Vaulted: '#2dd4bf',
};
const NO_RARITY = '#9aa3b5';
export const rarityColor = (r: Rarity | null) => (r ? RARITY[r] : NO_RARITY);

const WORLDS: Record<string, string> = {
  Grasslands: '#a3d160', 'Ancient Sands': '#e8b872', 'Haunted Tundra': '#9bd5f5', 'Crimson Abyss': '#f08a9b', 'Sunken Depths': '#7c9cff',
};
/** New worlds get the text colour until someone picks one. */
export const worldColor = (name: string) => WORLDS[name] ?? '#e9ecf2';
export const DIFFICULTY: Record<string, string> = { Normal: '#4ade80', Heroic: '#fb923c', Nightmare: '#f87171' };

export const ICONS = {
  sword: 'M20 4L9 15M20 4v3L10 17M6 14l4 4M7.5 16.5L4 20',
  greatsword: 'M19 3l-9 11M19 3v4l-8 8M6 12l6 6M7.5 16.5l-4 4',
  bow: 'M7 3c9 3 9 15 0 18M7 3v18M3 12h15M15 9l3 3-3 3',
  blades: 'M4 4l12 12M20 4L8 16M13 17l4-4M11 17l-4-4M16 16l4 4M8 16l-4 4',
  spear: 'M4 20L16 8M14 4l6 0 0 6-4 0-2-2z',
  scythe: 'M6 21L16 4M16 4c-5-2-10 0-12 5 4-2 8-2 10-1',
  armor: 'M8 3l4 2 4-2 4 4-3 3v11H7V10L4 7z',
  ring: 'M12 9a6 6 0 100 12 6 6 0 000-12zM9 6l3-3 3 3-3 3z',
  fish: 'M3 12c4-6 11-6 14 0-3 6-10 6-14 0zM17 12l4-4v8zM7 11h.5',
  boot: 'M7 4h6v9l6 3v4H5v-6l2-2z',
  key: 'M8 8a4 4 0 100 8 4 4 0 000-8zM12 12h9M18 12v4M21 12v3',
  page: 'M6 3h9l3 3v15H6zM9 9h6M9 13h6',
  gem: 'M12 3l7 6-7 12-7-12z',
  book: 'M5 4h13v16H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h11',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0',
  world: 'M2 19l7-12 4 7 3-4 6 9z',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  crown: 'M4 18h16M4 18L3 7l5 4 4-7 4 7 5-4-1 11',
  bars: 'M4 20V11M10 20V4M16 20v-6M22 20H2',
  info: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7h.01',
  clock: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2',
  pin: 'M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12zM12 7a2 2 0 100 4 2 2 0 000-4z',
  plus: 'M12 5v14M5 12h14',
  crit: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 100 8 4 4 0 000-8z',
  frost: 'M12 2v20M3 7l18 10M21 7L3 17',
  up: 'M12 19V5M6 11l6-6 6 6',
  bolt: 'M13 2L4 14h6l-1 8 9-12h-6z',
  drop: 'M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z',
  link: 'M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1',
} as const;
export type IconName = keyof typeof ICONS;

const WEAPON_ICONS: Record<string, IconName> = {
  Greatsword: 'greatsword', Bow: 'bow', 'Dual Blades': 'blades', Spear: 'spear', Scythe: 'scythe',
};
export const itemIcon = (i: Pick<Item, 'kind' | 'weaponType'>): IconName =>
  i.kind === 'armor' ? 'armor' : WEAPON_ICONS[i.weaponType ?? ''] ?? 'sword';

export interface StatLook { label: string; icon: IconName; color: string; pct?: boolean }
const STATS: Record<string, StatLook> = {
  Damage: { label: 'Damage', icon: 'sword', color: '#fb923c' },
  Crit: { label: 'Crit chance', icon: 'crit', color: '#fbbf24', pct: true },
  'Attack Speed': { label: 'Attack speed', icon: 'bolt', color: '#facc15' },
  Frost: { label: 'Frost', icon: 'frost', color: '#9bd5f5', pct: true },
  Flame: { label: 'Flame', icon: 'drop', color: '#fb923c', pct: true },
  Poison: { label: 'Poison', icon: 'drop', color: '#a3d160', pct: true },
  'Bleed Chance': { label: 'Bleed chance', icon: 'drop', color: '#f87171', pct: true },
  Knockback: { label: 'Knockback', icon: 'up', color: '#9aa3b5' },
  Health: { label: 'Health', icon: 'plus', color: '#4ade80' },
  Speed: { label: 'Speed', icon: 'bolt', color: '#facc15' },
  Energy: { label: 'Energy', icon: 'bars', color: '#f2b84b' },
  'Energy Recovery': { label: 'Energy recovery', icon: 'clock', color: '#9aa3b5' },
};
export const statLook = (stat: string): StatLook => STATS[stat] ?? { label: stat, icon: 'info', color: '#9aa3b5' };

export const num = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 3 });

export interface Part { text: string; color?: string; tag?: boolean }
/** Splits a sentence so that world names and difficulties can be coloured. */
export function colourWords(text: string, worlds: string[]): Part[] {
  const words = [...worlds, ...Object.keys(DIFFICULTY)].map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return text.split(new RegExp(`\\b(${words.join('|')})\\b`)).filter(Boolean).map((part) => {
    if (DIFFICULTY[part]) return { text: part, color: DIFFICULTY[part], tag: true };
    return worlds.includes(part) ? { text: part, color: worldColor(part) } : { text: part };
  });
}
