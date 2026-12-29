import type { Catalogue } from '../../../shared/build.ts';
import { classes, enchantments, items, rings, worlds } from './data.ts';

export const catalogue: Catalogue = {
  items: items.map(({ name, kind, rarity, weaponType, image, saleWindow, tiers }) => ({
    name, kind, rarity, ...(weaponType && { weaponType }), ...(image && { image }), ...(saleWindow && { saleWindow }),
    tiers: tiers.map(({ stats, attackSpeed, unlocks }) => ({
      ...(stats?.Damage !== undefined && { damage: stats.Damage }), ...(stats?.Crit !== undefined && { critPct: stats.Crit }),
      ...(stats?.Health !== undefined && { health: stats.Health }), ...(attackSpeed && { speed: attackSpeed.value }),
      // Only the passives of armors are shown.
      unlocks: kind === 'armor' ? unlocks : [],
    })),
  })),
  rings: rings.map(({ name, rarity, bonuses, image }) => ({ name, rarity, bonuses, ...(image && { image }) })),
  classes: classes.map(({ name, rarity, modifiers, perks, image }) => ({ name, rarity, modifiers, perks: perks.map((p) => `${p.name}: ${p.text}`), ...(image && { image }) })),
  enchantments,
  worlds: worlds.map((w) => w.name),
};
