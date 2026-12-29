import { CRIT_MULTIPLIER, critChance, damageFactor } from './dps.ts';
import type { WeaponStats } from './types.ts';

export interface ClearTime {
  mean: number;
  /** 5% of runs are faster than this. */
  low: number;
  /** 5% of runs are slower than this. */
  high: number;
}

/** From this many hits per enemy on, luck evens out: the average is used, so no health value can stall a browser. */
const LONG_FIGHT = 30;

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
  const average = hit * (1 - crit) + critHit * crit;
  const times: number[] = [];
  for (let run = 0; run < opts.runs; run++) {
    let hits = 0;
    for (const { health, count } of enemies) {
      if (health / average > LONG_FIGHT) {
        // The last hit goes to waste by half its damage on average.
        hits += count * (health / average + 0.5);
        continue;
      }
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
