export type Rarity = 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythical' | 'Vaulted';
export type Source = 'fandom' | 'pixelblade.wiki';

export interface AttackSpeed {
  value: number;
  source: Source;
  /** What the other wiki says, when it disagrees. */
  other?: number;
}

export interface Tier {
  /** null: the wiki does not list stats for this tier. */
  stats: Record<string, number> | null;
  statsSource?: Source;
  attackSpeed?: AttackSpeed;
  unlocks: string[];
  cost: { copies?: number; obsidian?: number; coins?: number; xp?: number };
}

export interface Item {
  name: string;
  kind: 'weapon' | 'armor';
  rarity: Rarity | null;
  weaponType?: string;
  image?: string;
  obtain?: string;
  tiers: Tier[];
  /** ISO dates, both inclusive. */
  saleWindow?: { from: string; to: string };
}

export interface WeaponStats {
  damage: number;
  /** Hits per second. Missing when no wiki lists it. */
  speed?: number;
  critPct: number;
}

/** A chance in percent, for one cast without any luck. */
export interface Drop { name: string; chance: number; area: string; image?: string }
/** Luck in percent. The lure is the kind of catch it draws, null for none. */
export interface Tackle { name: string; luck: number | null; lure: string | null; image?: string }
export interface World { name: string; number?: number; bosses: { name: string; nightmare?: string; image?: string }[]; image?: string }
export interface Enchantment { name: string; on: 'weapon' | 'armor'; buff: string; nerf: string; maxLevel: number; image?: string }
export interface Ring { name: string; rarity: Rarity | null; bonuses: string[]; image?: string }
export interface GameClass {
  name: string;
  rarity: Rarity | null;
  role?: string;
  chance?: number;
  modifiers: string[];
  perks: { name: string; text: string }[];
  image?: string;
}
