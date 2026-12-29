import type { Build, Catalogue, CatalogueItem, HealthEstimate } from '../../../shared/build.ts';
import { clearTime, type ClearTime } from '../../../shared/clear.ts';
import { dps } from '../../../shared/dps.ts';

export interface Effects {
  damageBonusPct: number[];
  critDamageLossPct: number;
  /** Things that change damage by an amount no wiki gives. */
  notCounted: string[];
}

const firstPct = (text: string) => Number(text.match(/(\d+(?:\.\d+)?)%/)?.[1] ?? 0);
const AFFECTS_DAMAGE = /damage|smite|attack \d+% faster/i;
const DAMAGE_RING_BONUSES = ['Crit', 'Flame', 'Poison'];

/** What a build does to weapon hits. Percentages come from the wiki's text, so they follow its changes. */
export function effects(b: Build, c: Catalogue, jumping: boolean): Effects {
  const out: Effects = { damageBonusPct: [], critDamageLossPct: 0, notCounted: [] };
  for (const { name, level, on } of b.enchants) {
    const e = c.enchantments.find((x) => x.name === name && x.on === on);
    if (!e) continue;
    if (name === 'Overhead') out.damageBonusPct.push(jumping ? firstPct(e.buff) * level : -firstPct(e.nerf) * level);
    else if (name === 'Speed') out.critDamageLossPct += firstPct(e.nerf) * level;
    else if (name === 'Wind Gust') out.damageBonusPct.push(-firstPct(e.nerf) * level);
    else if (AFFECTS_DAMAGE.test(`${name} ${e.buff} ${e.nerf}`)) out.notCounted.push(name);
  }
  const ring = c.rings.find((r) => r.name === b.ring);
  if (ring?.bonuses.includes('Damage') && b.ringDamagePct > 0) out.damageBonusPct.push(b.ringDamagePct);
  for (const bonus of ring?.bonuses ?? []) if (DAMAGE_RING_BONUSES.includes(bonus)) out.notCounted.push(`${ring!.name}: ${bonus}`);
  const cls = c.classes.find((x) => x.name === b.class);
  if (cls && AFFECTS_DAMAGE.test([...cls.modifiers, ...cls.perks].join(' '))) out.notCounted.push(cls.name);
  return out;
}

/** Null when the damage or the speed is not on any wiki. */
export function weaponDps(item: CatalogueItem, tier: number, fx: Effects): number | null {
  const { damage, critPct = 0, speed } = item.tiers[tier - 1] ?? {};
  return damage === undefined ? null : dps({ damage, critPct, ...(speed !== undefined && { speed }) }, fx);
}

/** Puts an item in the slot it belongs to. */
export function addToBuild(b: Build, item: CatalogueItem, tier: number): Build {
  const at = Math.min(Math.max(1, Math.trunc(tier) || item.tiers.length), item.tiers.length);
  if (item.rarity === 'Mythical') return item.name === b.weapon || item.name === b.armor ? b : { ...b, mythic: item.name, mythicTier: at };
  return item.kind === 'weapon' ? { ...b, weapon: item.name, weaponTier: at } : { ...b, armor: item.name, armorTier: at };
}

/** A saved build with only what the wiki still has, and the names of what is gone. */
export function repair(b: Build, c: Catalogue): { build: Build; missing: string[] } {
  const missing: string[] = [];
  const slot = (name: string | null, tier: number | null) => {
    if (name === null) return { name: null, tier: null };
    const item = c.items.find((i) => i.name === name);
    if (!item) missing.push(name);
    return item ? { name, tier: Math.min(tier ?? 1, item.tiers.length) } : { name: null, tier: null };
  };
  const known = <T extends { name: string }>(name: string | null, list: T[]) => {
    if (name === null || list.some((x) => x.name === name)) return name;
    missing.push(name);
    return null;
  };
  const spare = c.items.find((i) => i.kind === 'weapon')!;
  const weapon = slot(b.weapon, b.weaponTier);
  const mythic = slot(b.mythic, b.mythicTier);
  const armor = slot(b.armor, b.armorTier);
  const ring = known(b.ring, c.rings);
  return {
    build: {
      weapon: weapon.name ?? spare.name, weaponTier: weapon.tier ?? spare.tiers.length,
      mythic: mythic.name, mythicTier: mythic.tier, armor: armor.name, armorTier: armor.tier,
      ring, ringDamagePct: ring ? b.ringDamagePct : 0, class: known(b.class, c.classes),
      enchants: b.enchants.flatMap((e) => {
        const now = c.enchantments.find((x) => x.name === e.name && x.on === e.on);
        if (!now) missing.push(e.name);
        return now ? [{ ...e, level: Math.min(e.level, now.maxLevel) }] : [];
      }),
    },
    missing,
  };
}

/** "20% per level" at level 4 becomes "80%". */
export const levelText = (text: string, level: number) =>
  text.replace(/(\d+(?:\.\d+)?)(%?)([^.\d(]*?) per level/g, (_, n: string, pct: string, rest: string) => `${Number(n) * level}${pct}${rest}`);

/** A usual world run, from the owner. */
const RUN = { enemies: 200, bosses: 3 };
const RUNS = 1000;

/** Seconds of hitting for one world run: with the lowest, middle and highest health the reports allow. */
export function estimateClear(
  w: { damage: number; critPct: number; speed?: number }, damageBonusPct: number[], reports: HealthEstimate[], critDamageLossPct = 0,
): ClearTime | null {
  const small = reports.find((r) => r.enemy === 'small');
  const boss = reports.find((r) => r.enemy === 'boss');
  if (!small || !boss) return null;
  const run = (health: (e: HealthEstimate) => number) => clearTime(w, [
    { health: Math.max(1, health(small)), count: RUN.enemies - RUN.bosses }, { health: Math.max(1, health(boss)), count: RUN.bosses },
  ], { runs: RUNS, random: Math.random, damageBonusPct, critDamageLossPct });
  const [low, mid, high] = [run((e) => e.min), run((e) => (e.min + e.max) / 2), run((e) => e.max)];
  return low && mid && high && { low: low.low, mean: mid.mean, high: high.high };
}
