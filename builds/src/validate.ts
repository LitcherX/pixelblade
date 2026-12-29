import { DIFFICULTIES, ENEMIES, MAX_ENCHANTS, type Build, type Catalogue, type CatalogueItem, type HitReport } from '../../shared/build.ts';

/** The request is wrong; the message tells the visitor why. */
export class InvalidError extends Error {}

const MAX_RING_PCT = 1000;
const MAX_BONUS_PCT = 10_000;
const MAX_HITS = 1000;

function check(ok: boolean, message: string): asserts ok {
  if (!ok) throw new InvalidError(message);
}
function object(value: unknown, keys: string[], what: string): Record<string, unknown> {
  check(typeof value === 'object' && value !== null && !Array.isArray(value), `${what} is not an object`);
  const given = Object.keys(value);
  check(given.length === keys.length && keys.every((k) => given.includes(k)), `${what} must have exactly: ${keys.join(', ')}`);
  return value as Record<string, unknown>;
}
const whole = (value: unknown, min: number, max: number): value is number => Number.isInteger(value) && (value as number) >= min && (value as number) <= max;
const between = (value: unknown, min: number, max: number): value is number => typeof value === 'number' && value >= min && value <= max;

function itemWithTier(c: Catalogue, name: unknown, tier: unknown, slot: string, fits: (i: CatalogueItem) => boolean): { name: string; tier: number; item: CatalogueItem } {
  const item = c.items.find((i) => i.name === name);
  check(item !== undefined, `Unknown item in the ${slot} slot`);
  check(fits(item), `${item.name} does not fit the ${slot} slot`);
  check(whole(tier, 1, item.tiers.length), `${item.name} has tiers 1 to ${item.tiers.length}`);
  return { name: item.name, tier, item };
}

export function parseBuild(body: unknown, c: Catalogue): Build {
  const b = object(body, ['weapon', 'weaponTier', 'mythic', 'mythicTier', 'armor', 'armorTier', 'ring', 'ringDamagePct', 'class', 'enchants'], 'The build');
  const optional = (name: unknown, tier: unknown, slot: string, fits: (i: CatalogueItem) => boolean) => {
    if (name !== null) return itemWithTier(c, name, tier, slot, fits);
    check(tier === null, `The ${slot} slot is empty but has a tier`);
    return null;
  };
  const weapon = itemWithTier(c, b.weapon, b.weaponTier, 'weapon', (i) => i.kind === 'weapon');
  const mythic = optional(b.mythic, b.mythicTier, 'Mythical', (i) => i.rarity === 'Mythical');
  const armor = optional(b.armor, b.armorTier, 'armor', (i) => i.kind === 'armor');
  check(!mythic || (mythic.name !== weapon.name && mythic.name !== armor?.name), 'The Mythical slot holds the same item as another slot');
  const ring = b.ring === null ? null : c.rings.find((r) => r.name === b.ring)?.name;
  check(ring !== undefined, 'Unknown ring');
  check(between(b.ringDamagePct, 0, MAX_RING_PCT), `Ring damage must be 0 to ${MAX_RING_PCT}%`);
  const className = b.class === null ? null : c.classes.find((x) => x.name === b.class)?.name;
  check(className !== undefined, 'Unknown class');

  check(Array.isArray(b.enchants), 'Enchantments must be a list');
  const enchants = b.enchants.map((value) => {
    const e = object(value, ['name', 'level', 'on'], 'An enchantment');
    const known = c.enchantments.find((x) => x.name === e.name && x.on === e.on);
    check(known !== undefined, 'Unknown enchantment, or not for this item');
    check(whole(e.level, 1, known.maxLevel), `${known.name} has levels 1 to ${known.maxLevel}`);
    return { name: known.name, level: e.level, on: known.on };
  });
  for (const on of ['weapon', 'armor'] as const) {
    const names = enchants.filter((e) => e.on === on).map((e) => e.name);
    check(names.length <= MAX_ENCHANTS, `At most ${MAX_ENCHANTS} enchantments on the ${on}`);
    check(new Set(names).size === names.length, 'The same enchantment twice');
  }
  return {
    weapon: weapon.name, weaponTier: weapon.tier, mythic: mythic?.name ?? null, mythicTier: mythic?.tier ?? null,
    armor: armor?.name ?? null, armorTier: armor?.tier ?? null, ring, ringDamagePct: b.ringDamagePct, class: className, enchants,
  };
}

export function parseHit(body: unknown, c: Catalogue): { report: HitReport; damage: number; critPct: number } {
  const b = object(body, ['world', 'difficulty', 'enemy', 'weapon', 'tier', 'damageBonusPct', 'hits'], 'The report');
  const world = c.worlds.find((w) => w === b.world);
  const difficulty = DIFFICULTIES.find((d) => d === b.difficulty);
  const enemy = ENEMIES.find((e) => e === b.enemy);
  check(world !== undefined, 'Unknown world');
  check(difficulty !== undefined, 'Unknown difficulty');
  check(enemy !== undefined, 'Unknown enemy');
  const { name, tier, item } = itemWithTier(c, b.weapon, b.tier, 'weapon', (i) => i.kind === 'weapon');
  const { damage, critPct = 0 } = item.tiers[tier - 1]!;
  check(damage !== undefined, `The damage of ${name} at tier ${tier} is unknown`);
  check(between(b.damageBonusPct, -100, MAX_BONUS_PCT), 'The damage bonus is out of range');
  check(whole(b.hits, 1, MAX_HITS), `Hits must be 1 to ${MAX_HITS}`);
  return { report: { world, difficulty, enemy, weapon: name, tier, damageBonusPct: b.damageBonusPct, hits: b.hits }, damage, critPct };
}
