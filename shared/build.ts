/** At most this many different enchantments on the weapon, and as many on the armor. */
export const MAX_ENCHANTS = 6;
export const DIFFICULTIES = ['Normal', 'Heroic', 'Nightmare'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];
export const ENEMIES = ['small', 'boss'] as const;
export type Enemy = (typeof ENEMIES)[number];

export interface BuildEnchant { name: string; level: number; on: 'weapon' | 'armor' }
export interface Build {
  weapon: string; weaponTier: number;
  mythic: string | null; mythicTier: number | null;
  armor: string | null; armorTier: number | null;
  ring: string | null;
  /** The wikis do not list ring amounts, so the player types their own. */
  ringDamagePct: number;
  class: string | null;
  enchants: BuildEnchant[];
}

export interface HitReport {
  world: string; difficulty: Difficulty; enemy: Enemy; weapon: string; tier: number; damageBonusPct: number; hits: number;
}
export interface HealthEstimate { world: string; difficulty: Difficulty; enemy: Enemy; min: number; max: number; reports: number }

/** What the planner and the builds service know about the game. The site build writes it to /catalogue.json. */
export interface Catalogue {
  items: CatalogueItem[];
  rings: { name: string; rarity: string | null; bonuses: string[]; image?: string }[];
  classes: { name: string; rarity: string | null; modifiers: string[]; perks: string[]; image?: string }[];
  enchantments: { name: string; on: 'weapon' | 'armor'; buff: string; nerf: string; maxLevel: number; image?: string }[];
  worlds: string[];
}
export interface CatalogueItem {
  name: string; kind: 'weapon' | 'armor'; rarity: string | null; weaponType?: string; image?: string;
  saleWindow?: { from: string; to: string };
  tiers: { damage?: number; critPct?: number; speed?: number; health?: number; unlocks: string[] }[];
}
