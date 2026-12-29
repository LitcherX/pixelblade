import { describe, expect, it } from 'vitest';
import { atLeastOne, catchOdds, rarityOf } from './fishing.ts';

const lobby = [['Grey Fish', 26.7], ['Blue Fish', 13.4], ['Cyan Fish', 2.67], ['The Golden Cod', 0.267], ['Brown Starfish', 12.5], ['Blue Starfish', 6.25],
  ['Purple Starfish', 1.25], ['Old Boot', 20], ['Charm', 7.33], ['Page', 5], ['Dark Key', 1.5], ['Golden Tooth', 0.5]].map(([name, chance]) => ({ name: name as string, chance: chance as number }));
const odds = (luck: number, lures: string[] = []) => new Map(catchOdds(lobby, luck, lures).map((o) => [o.name, o.chance]));
const sum = (m: Map<string, number>) => [...m.values()].reduce((a, b) => a + b, 0);

describe('catchOdds', () => {
  it('gives the published odds without luck', () => {
    for (const { name, chance } of lobby) expect(odds(0).get(name)).toBeCloseTo(chance, 5);
  });
  it('always adds up to 100%, with what the wiki leaves out named', () => {
    expect(odds(0).get('Not listed by the wiki')).toBeCloseTo(2.633, 3);
    for (const m of [odds(0), odds(125, ['Page']), odds(265, ['Tooth', 'Dark Key'])]) expect(sum(m)).toBeCloseTo(100, 8);
  });
  it('lowers plain fish and boots and raises the rest with luck', () => {
    const lucky = odds(100);
    for (const name of ['Grey Fish', 'Blue Starfish', 'Old Boot', 'The Golden Cod']) expect(lucky.get(name)!).toBeLessThan(odds(0).get(name)!);
    expect(lucky.get('Page')! / odds(0).get('Page')!).toBeGreaterThan(lucky.get('Charm')! / odds(0).get('Charm')!);
    expect(lucky.get('Charm')! / lucky.get('Old Boot')!).toBeCloseTo((7.33 * 1.5) / 20, 8);
    expect(lucky.get('Page')! / lucky.get('Old Boot')!).toBeCloseTo((5 * 2) / 20, 8);
  });
  it('raises what the rod and bait lure, twice when both do', () => {
    const ratio = (lures: string[]) => odds(0, lures).get('Golden Tooth')! / odds(0, lures).get('Old Boot')!;
    expect(ratio(['Tooth'])).toBeCloseTo((0.5 * 1.225) / 20, 8);
    expect(ratio(['Tooth', 'Tooth'])).toBeCloseTo((0.5 * 1.225 ** 2) / 20, 8);
    expect(ratio(['Page'])).toBeCloseTo(0.5 / 20, 8);
  });
});

it('works out the chance of at least one in a full bag', () => {
  expect(atLeastOne(5, 50)).toBeCloseTo(92.3, 1);
  expect(atLeastOne(0, 50)).toBe(0);
  expect(atLeastOne(100, 1)).toBe(100);
});

it.each([[26.7, 'Common'], [10, 'Common'], [7.33, 'Uncommon'], [2, 'Uncommon'], [1.5, 'Rare'], [0.5, 'Rare'], [0.267, 'Very rare']])('%s%% is %s', (chance, label) =>
  expect(rarityOf(chance).label).toBe(label));
