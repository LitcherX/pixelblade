import { CRIT_MULTIPLIER, critChance, damageFactor } from './dps.ts';
import type { WeaponStats } from './types.ts';

export interface ClearTime {
  mean: number;
  /** 5% of runs are faster than this. */
  low: number;
  /** 5% of runs are slower than this. */
  high: number;
}

/** Seconds of hitting to kill the enemies one at a time. Damage beyond a kill is wasted. */
export function clearTime(
  w: WeaponStats,
  enemies: { health: number; count: number }[],
  opts: { runs: number; random: () => number; damageBonusPct?: number[]; critDamageLossPct?: number },
): ClearTime | null {
  const hit = w.damage * damageFactor(opts.damageBonusPct);
  if (w.speed === undefined || hit <= 0) return null;
  const crit = critChance(w.critPct);
  const critHit = hit * (CRIT_MULTIPLIER - (opts.critDamageLossPct ?? 0) / 100);
  const times: number[] = [];
  for (let run = 0; run < opts.runs; run++) {
    let hits = 0;
    for (const { health, count } of enemies) {
      for (let e = 0; e < count; e++) {
        for (let left = health; left > 0; hits++) left -= opts.random() < crit ? critHit : hit;
      }
    }
    times.push(hits / w.speed);
  }
  times.sort((a, b) => a - b);
  const at = (share: number) => times[Math.floor(share * (times.length - 1))]!;
  return { mean: times.reduce((a, b) => a + b, 0) / times.length, low: at(0.05), high: at(0.95) };
}
