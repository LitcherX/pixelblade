import { describe, expect, it } from 'vitest';
import type { Build, Catalogue, CatalogueItem } from '../../../shared/build.ts';
import { addToBuild, effects, estimateClear, levelText, repair, weaponDps } from './plan.ts';

const weapon = (name: string, rarity: string, damage = 1000, speed?: number): CatalogueItem =>
  ({ name, kind: 'weapon', rarity, tiers: [{ damage: damage / 2, critPct: 0, speed: 1, unlocks: [] }, { damage, critPct: 50, ...(speed && { speed }), unlocks: [] }] });
const armor = (name: string, rarity: string): CatalogueItem => ({ name, kind: 'armor', rarity, tiers: [{ health: 5, unlocks: ['Passive: Shield'] }] });
const ench = (name: string, on: 'weapon' | 'armor', buff: string, nerf: string, maxLevel: number) => ({ name, on, buff, nerf, maxLevel });
const c: Catalogue = {
  items: [weapon('Sword', 'Epic', 1000, 2), weapon('Volt', 'Mythical', 500, 1), armor('Elk Armor', 'Mythical'), armor('Leather', 'Common'), weapon('Slow', 'Epic', 100)],
  rings: [{ name: 'Rage Ring', rarity: 'Legendary', bonuses: ['Crit', 'Damage'] }, { name: 'Health Ring', rarity: 'Legendary', bonuses: ['Health'] }],
  classes: [{ name: 'Paladin', rarity: 'Legendary', modifiers: ['+15% Max Health'], perks: ['Radiant Aura: You attack 10% faster.'] }],
  enchantments: [
    ench('Overhead', 'weapon', 'Increases damage done by 20% per level while airborne.', 'Decreases damage done by 10% per level while grounded.', 4),
    ench('Wind Gust', 'weapon', 'Swinging creates a small wind gust.', 'Decreases base damage by 15% per level.', 2),
    ench('Smite', 'weapon', 'Melee hit has a 20% chance to smite.', 'Speed is reduced by 10%.', 1),
    ench('Speed', 'armor', 'Increases speed by 15% per level.', 'Lowers Crit Damage by 10% per level.', 3),
    ench('Magnet', 'armor', 'Spirit collection range increases by 100% per level.', 'Campfires heal 20% less per level.', 3),
  ],
  worlds: ['Sunken Depths'],
};
const build: Build = { weapon: 'Sword', weaponTier: 2, mythic: null, mythicTier: null, armor: null, armorTier: null, ring: null, ringDamagePct: 0, class: null, enchants: [] };
const on = (name: string, level: number) => ({ name, level, on: c.enchantments.find((e) => e.name === name)!.on });

describe('effects', () => {
  it('counts Overhead by whether you jump', () => {
    const b = { ...build, enchants: [on('Overhead', 4)] };
    expect(effects(b, c, true)).toMatchObject({ damageBonusPct: [80], critDamageLossPct: 0, notCounted: [] });
    expect(effects(b, c, false).damageBonusPct).toEqual([-40]);
  });
  it('counts Speed, Wind Gust and the ring, and names what it cannot count', () => {
    const e = effects({ ...build, ring: 'Rage Ring', ringDamagePct: 20, class: 'Paladin', enchants: [on('Speed', 3), on('Wind Gust', 2), on('Smite', 1), on('Magnet', 3)] }, c, false);
    expect(e.damageBonusPct).toEqual([-30, 20]);
    expect(e.critDamageLossPct).toBe(30);
    expect(e.notCounted).toEqual(['Smite', 'Rage Ring: Crit', 'Paladin']);
  });
  it('ignores ring damage without a damage ring', () => {
    expect(effects({ ...build, ring: 'Health Ring', ringDamagePct: 20 }, c, false).damageBonusPct).toEqual([]);
  });
});

describe('weaponDps', () => {
  const none = effects(build, c, false);
  it('uses the tier, crits and bonuses', () => {
    expect(weaponDps(c.items[0]!, 2, none)).toBe(2500);
    expect(weaponDps(c.items[0]!, 1, none)).toBe(500);
    expect(weaponDps(c.items[0]!, 2, { ...none, damageBonusPct: [80, 20], critDamageLossPct: 30 })).toBe(4400);
  });
  it('is unknown without a speed', () => expect(weaponDps(c.items[4]!, 2, none)).toBeNull());
});

it('fills the matching slot', () => {
  expect(addToBuild(build, c.items[4]!, 1)).toMatchObject({ weapon: 'Slow', weaponTier: 1 });
  expect(addToBuild(build, c.items[1]!, 2)).toMatchObject({ weapon: 'Sword', mythic: 'Volt', mythicTier: 2 });
  expect(addToBuild(build, c.items[3]!, 1)).toMatchObject({ armor: 'Leather', armorTier: 1 });
  expect(addToBuild(build, c.items[3]!, 99)).toMatchObject({ armorTier: 1 });
  expect(addToBuild({ ...build, weapon: 'Volt' }, c.items[1]!, 1)).toMatchObject({ weapon: 'Volt', mythic: null });
});

describe('repair', () => {
  it('keeps what still exists and names what is gone', () => {
    const old: Build = { ...build, weapon: 'Gone Sword', mythic: 'Volt', mythicTier: 9, ring: 'Old Ring', ringDamagePct: 5, class: 'Paladin', enchants: [on('Overhead', 4), { name: 'Lost', level: 1, on: 'weapon' }, { ...on('Speed', 3), level: 7 }] };
    const { build: b, missing } = repair(old, c);
    expect(missing).toEqual(['Gone Sword', 'Old Ring', 'Lost']);
    expect(b).toMatchObject({ weapon: 'Sword', weaponTier: 2, mythic: 'Volt', mythicTier: 2, ring: null, class: 'Paladin' });
    expect(b.enchants).toEqual([on('Overhead', 4), on('Speed', 3)]);
  });
  it('changes nothing in a good build', () => expect(repair(build, c)).toEqual({ build, missing: [] }));
});

it('works out amounts for a level', () => {
  expect(levelText('Increases damage done by 20% per level while airborne.', 4)).toBe('Increases damage done by 80% while airborne.');
  expect(levelText('Increases loot pulls by 1 per level.', 3)).toBe('Increases loot pulls by 3.');
  expect(levelText('Speed is reduced by 10%.', 1)).toBe('Speed is reduced by 10%.');
  expect(levelText('Deal more damage with less health (up to 100% multiplier per level).', 2)).toBe('Deal more damage with less health (up to 200% multiplier).');
  expect(levelText('Deals 25% of your damage per level, and the stun grows by 100% per level.', 2)).toBe('Deals 50% of your damage, and the stun grows by 200%.');
});

describe('estimateClear', () => {
  const w = { damage: 1000, critPct: 0, speed: 1 };
  const est = (enemy: 'small' | 'boss', min: number, max: number) => ({ world: 'Sunken Depths', difficulty: 'Normal' as const, enemy, min, max, reports: 1 });
  it('needs both enemies and a speed', () => {
    expect(estimateClear(w, [], [est('small', 0, 900)])).toBeNull();
    expect(estimateClear({ damage: 1000, critPct: 0 }, [], [est('small', 0, 900), est('boss', 4000, 5000)])).toBeNull();
  });
  it('kills 197 small enemies and 3 bosses', () => {
    expect(estimateClear(w, [], [est('small', 0, 900), est('boss', 4000, 5000)])).toEqual({ low: 197 + 12, mean: 197 + 15, high: 197 + 15 });
    expect(estimateClear(w, [100], [est('small', 0, 900), est('boss', 4000, 5000)])!.high).toBe(197 + 9);
  });
});
