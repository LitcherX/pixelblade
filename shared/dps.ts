import type { WeaponStats } from './types.ts';

/** Game rules, each in one place so a test in the game can change it (see the spec). */
export const CRIT_MULTIPLIER = 1.5;

export const critChance = (critPct: number) => Math.min(Math.max(critPct, 0), 100) / 100;

/** Bonuses add: +80% and +20% make +100%. */
export const damageFactor = (bonusPct: number[] = []) =>
  Math.max(0, 1 + bonusPct.reduce((sum, b) => sum + b, 0) / 100);

const averageHit = (w: WeaponStats, bonusPct?: number[], critDamageLossPct = 0) =>
  w.damage * damageFactor(bonusPct) * (1 + (CRIT_MULTIPLIER - critDamageLossPct / 100 - 1) * critChance(w.critPct));

export function dps(
  w: WeaponStats,
  fx: { damageBonusPct?: number[]; critDamageLossPct?: number } = {},
): number | null {
  if (w.speed === undefined) return null;
  return Math.round(averageHit(w, fx.damageBonusPct, fx.critDamageLossPct) * w.speed);
}

/** The enemy health that a number of hits points to. */
export function healthRange(hits: number, w: WeaponStats, damageBonusPct?: number[]): { min: number; max: number } {
  if (hits === 1) return { min: 0, max: Math.round(w.damage * damageFactor(damageBonusPct)) };
  const hit = averageHit(w, damageBonusPct);
  return { min: Math.round((hits - 1) * hit), max: Math.round(hits * hit) };
}
