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
  kind: 'weapon' | 'armor' | 'ring';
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
