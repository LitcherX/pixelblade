/** Formulas from pixelblade.wiki, used with the owner's consent. Without luck they return the published odds. */
const LURE_FACTOR = 1.225;
/** How much of the luck counts: none for plain catches, half for charms, all for the rest. */
const luckShare = (name: string) => (/fish|cod$|boot/i.test(name) ? 0 : /charm/i.test(name) ? 0.5 : 1);
const UNLISTED = 'Not listed by the wiki';
/** Published odds are rounded, so a smaller gap is not a missing item. */
const ROUNDING = 0.5;

export interface Odds { name: string; chance: number; image?: string }

/** The chance of each catch in percent, highest first. `lures` are the kinds of catch the rod and bait draw. */
export function catchOdds(drops: Odds[], luckPct: number, lures: string[]): Odds[] {
  const missing = 100 - drops.reduce((sum, d) => sum + d.chance, 0);
  // Fandom's lobby table lacks two charms. pixelblade.wiki lists them at about this chance.
  const all = missing > ROUNDING ? [...drops, { name: UNLISTED, chance: missing }] : drops;
  const weights = all.map(({ name, chance }) => {
    const matches = lures.filter((lure) => name.toLowerCase().includes(lure.toLowerCase())).length;
    const share = name === UNLISTED ? 0.5 : luckShare(name);
    return chance * (1 + (luckPct / 100) * share) * LURE_FACTOR ** matches;
  });
  const total = weights.reduce((sum, w) => sum + w, 0);
  return all.map((d, i) => ({ ...d, chance: (weights[i]! / total) * 100 })).sort((a, b) => b.chance - a.chance);
}

/** Chance in percent of at least one in `casts` catches. */
export const atLeastOne = (chance: number, casts: number) => (1 - (1 - chance / 100) ** casts) * 100;

const RARITIES = [
  { min: 10, label: 'Common', color: '#d5dae4' }, { min: 2, label: 'Uncommon', color: '#5dade2' },
  { min: 0.5, label: 'Rare', color: '#c084fc' }, { min: 0, label: 'Very rare', color: '#fbbf24' },
];
export const rarityOf = (chance: number) => RARITIES.find((r) => chance >= r.min) ?? RARITIES.at(-1)!;
export { RARITIES };
