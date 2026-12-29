import { dps } from './dps.ts';
import { describe, expect, it } from 'vitest';
import { clearTime } from './clear.ts';

const never = () => 0.999999;
const always = () => 0;
const world = [{ health: 5000, count: 200 }];

describe('clearTime', () => {
  it('takes one hit per enemy when every hit kills, however strong', () => {
    const t = clearTime({ damage: 26757.5, speed: 1.3, critPct: 36.3 }, world, { runs: 50, random: Math.random })!;
    expect(t.mean).toBeCloseTo(200 / 1.3, 5);
    expect(t.low).toBe(t.high);
  });
  it('does not carry spare damage to the next enemy', () => {
    const t = clearTime({ damage: 3000, speed: 1, critPct: 0 }, world, { runs: 1, random: never })!;
    expect(t.mean).toBe(400);
  });
  it('uses crits to kill sooner', () => {
    const w = { damage: 3500, speed: 1, critPct: 50 };
    expect(clearTime(w, world, { runs: 1, random: always })!.mean).toBe(200);
    expect(clearTime(w, world, { runs: 1, random: never })!.mean).toBe(400);
  });
  it('adds bosses to the run', () => {
    const t = clearTime({ damage: 5000, speed: 2, critPct: 0 }, [{ health: 5000, count: 197 }, { health: 50000, count: 3 }], { runs: 1, random: never })!;
    expect(t.mean).toBe((197 + 30) / 2);
  });
  it('is unknown without speed or without damage', () => {
    expect(clearTime({ damage: 5000, critPct: 0 }, world, { runs: 1, random: never })).toBeNull();
    expect(clearTime({ damage: 5000, speed: 1, critPct: 0 }, world, { runs: 1, random: never, damageBonusPct: [-100] })).toBeNull();
  });
  it('makes crits weaker when crit damage is lost', () => {
    const w = { damage: 100, critPct: 100, speed: 1 };
    const time = (critDamageLossPct: number) => clearTime(w, [{ health: 140, count: 1 }], { runs: 5, random: Math.random, critDamageLossPct })!.mean;
    expect(time(0)).toBe(1);
    expect(time(30)).toBe(2);
  });
  it('stays quick and right for enemies that take very many hits', () => {
    const w = { damage: 10, critPct: 40, speed: 1 };
    let rolls = 0;
    const random = () => { rolls++; return Math.random(); };
    const huge = clearTime(w, [{ health: 1e9, count: 200 }], { runs: 1000, random })!;
    expect(huge.mean / ((200 * 1e9) / 12)).toBeCloseTo(1, 4);
    expect(rolls).toBeLessThan(10_000_000);
    // Just below and above the switch the results must meet.
    const per = (health: number) => clearTime(w, [{ health, count: 200 }], { runs: 300, random: Math.random })!.mean / health;
    expect(per(400) / per(300)).toBeCloseTo(1, 1);
  });
  it('never lets a crit hit weaker than a normal hit, whatever the wiki says', () => {
    let rolls = 0;
    const random = () => { if (++rolls > 100_000) throw new Error('endless'); return Math.random(); };
    const w = { damage: 100, critPct: 90, speed: 1 };
    expect(clearTime(w, [{ health: 500, count: 1 }], { runs: 10, random, critDamageLossPct: 900 })!.mean).toBe(5);
    expect(dps(w, { critDamageLossPct: 900 })).toBe(100);
  });
});
