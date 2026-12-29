import { describe, expect, it } from 'vitest';
import { dps, healthRange } from './dps.ts';

const bow = { damage: 26757.5, speed: 1.3, critPct: 36.3 };
const volt = { damage: 12083.2, speed: 1.3, critPct: 90 };

describe('dps', () => {
  it('counts a crit as 1.5x', () => {
    expect(dps(bow)).toBe(41098);
    expect(dps(volt)).toBe(22777);
  });
  it('adds damage bonuses together', () => {
    expect(dps({ damage: 1000, speed: 1, critPct: 0 }, { damageBonusPct: [80, 20] })).toBe(2000);
  });
  it('subtracts penalties and never goes below zero', () => {
    expect(dps({ damage: 1000, speed: 1, critPct: 0 }, { damageBonusPct: [-40] })).toBe(600);
    expect(dps({ damage: 1000, speed: 1, critPct: 0 }, { damageBonusPct: [-150] })).toBe(0);
  });
  it('wastes crit chance above 100%', () => {
    expect(dps({ damage: 1000, speed: 1, critPct: 130 })).toBe(1500);
  });
  it('subtracts lost crit damage from the 1.5x', () => {
    expect(dps(volt, { critDamageLossPct: 30 })).toBe(18536);
  });
  it('is unknown without an attack speed', () => {
    expect(dps({ damage: 1000, critPct: 0 })).toBeNull();
  });
});

describe('healthRange', () => {
  const bow4 = { damage: 17933.1, critPct: 26.6 };
  it('caps a one-hit kill at a hit without a crit', () => {
    expect(healthRange(1, bow4)).toEqual({ min: 0, max: 17933 });
  });
  it('puts five hits between four and five average hits', () => {
    expect(healthRange(5, bow4)).toEqual({ min: 81273, max: 101591 });
  });
  it('includes damage bonuses', () => {
    expect(healthRange(1, bow4, [100])).toEqual({ min: 0, max: 35866 });
  });
});
