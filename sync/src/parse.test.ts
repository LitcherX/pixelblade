import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseBaits, parseClasses, parseEnchantments, parseFishing, parseItem, parsePoles, parseRing, parseWorld, parseWorlds } from './parse.ts';

const fixture = (name: string) => readFileSync(new URL(`../../fixtures/${name}.wikitext`, import.meta.url), 'utf8');
const item = (title: string, file: string) => parseItem(title, fixture(file))!;

describe('parseItem', () => {
  it('reads where to get it without the headings before it', () => {
    const page = `{{Statsbox\n|stats-1=Damage: 5\n}}\n'''Rarity: Epic'''\n'''Weapon: Greatsword'''\nAttack Speed: Medium\n==Overview==\nMace is an Epic Greatsword obtained from the depths , early on.`;
    expect(parseItem('Mace', page)!.obtain).toBe('Mace is an Epic Greatsword obtained from the depths, early on.');
  });
  it('reads Atlantis', () => {
    const a = item('Atlantis', 'atlantis');
    expect(a.kind).toBe('weapon');
    expect(a.tiers).toHaveLength(6);
    expect(a.tiers[5]!.stats).toMatchObject({ Damage: 19773, Crit: 61.7, Frost: 42.5 });
    expect(a.tiers[2]!.stats!.Frost).toBe(15);
    expect(a.tiers[2]!.unlocks).toEqual(['Ability buff: Soak dmg increase x0.2 -> x0.25']);
    expect(a.tiers[5]!.cost).toEqual({ copies: 15, coins: 1250, xp: 4000 });
  });
  it('works out attack speed from upgrade text', () => {
    expect(item('Atlantis', 'atlantis').tiers.map((t) => t.attackSpeed?.value)).toEqual([0.8, 0.8, 0.8, 0.9, 0.9, 1]);
  });
  it('reads attack speed listed as a number, not as a stat', () => {
    const v = item('Volt', 'volt');
    expect(v.tiers.map((t) => t.attackSpeed?.value)).toEqual([0.9, 1, 1.1, 1.2, 1.3]);
    expect(v.tiers[0]!.stats).not.toHaveProperty('Attack Speed');
    expect(v.tiers[1]!.cost.obsidian).toBe(30);
  });
  it('reads an armor, where Speed is walking speed', () => {
    const m = item('Mushroom Armor', 'mushroom-armor');
    expect(m.kind).toBe('armor');
    expect(m.tiers.map((t) => t.stats!.Health)).toEqual([3520, 3960, 4488, 5104, 5896, 6776]);
    expect(m.tiers[0]!.stats).toEqual({ Health: 3520, Speed: 18, Energy: 125, 'Energy Recovery': 5 });
    expect(m.tiers[0]!.attackSpeed).toBeUndefined();
  });
  it('gives different labels for the same stat one name', () => {
    expect(item('Valor Armor', 'valor-armor').tiers[4]!.stats).toEqual({ Health: 4824, Speed: 23, Energy: 234, 'Energy Recovery': 6 });
  });
  it('keeps tiers without stats as unknown', () => {
    const b = item('Bow Of Luna', 'bow-of-luna');
    expect(b.tiers).toHaveLength(6);
    expect(b.tiers[0]!.stats!.Damage).toBe(26757.5);
    expect(b.tiers.slice(1).map((t) => t.stats)).toEqual([null, null, null, null, null]);
  });
  it('treats NA as not listed', () => {
    const d = item('Void Daggers', 'void-daggers');
    expect(d.tiers[1]!.stats).not.toHaveProperty('Damage');
    expect(d.tiers[1]!.attackSpeed).toBeUndefined();
  });
  it('reads a number with a footnote star', () => {
    expect(item('Black Star', 'black-star').tiers[0]!.stats!.Knockback).toBe(3.5);
  });
  it('reads rarity, type and sale window from the page text', () => {
    expect(item('Volt', 'volt')).toMatchObject({ rarity: 'Mythical', weaponType: 'Sword' });
    expect(item('Bow Of Luna', 'bow-of-luna')).toMatchObject({
      rarity: 'Vaulted', weaponType: 'Bow', saleWindow: { from: '2026-12-17', to: '2027-01-10' } });
    expect(item('Black Star', 'black-star')).toMatchObject({
      rarity: 'Vaulted', weaponType: 'Greatsword', saleWindow: { from: '2025-06-27', to: '2025-07-11' } });
    expect(item('Volt', 'volt').saleWindow).toBeUndefined();
  });
  it('returns null for anything that is not an item', () => {
    for (const junk of ['', 'hello', '{{Statsbox', '{{Statsbox\n|stats-x=\n}}', '{{Statsbox|stats-1=}}', '|stats-1=Damage: 5', fixture('worlds')]) {
      expect(parseItem('Junk', junk)).toBeNull();
    }
  });
  it('keeps a weapon whose stats are all NA', () => {
    const k = item('Katars', 'katars');
    expect(k).toMatchObject({ kind: 'weapon', rarity: null });
    expect(k.tiers.every((t) => t.stats === null)).toBe(true);
    expect(k).not.toHaveProperty('weaponType');
    expect(k.tiers[1]!.cost).toEqual({ copies: 4, coins: 10, xp: 500 });
  });
  it('takes the weapon type as the wiki words it', () => {
    expect(item('Moon Sickle', 'moon-sickle').weaponType).toBe('Sickle');
  });
  it('keeps an ability sum on one line and drops an empty one', () => {
    const b = item('Black Star', 'black-star');
    expect(b.tiers[0]!.unlocks).toEqual([]);
    expect(b.tiers.flatMap((t) => t.unlocks)).toContain('Ability: Black Hole: 33.2 * 12 tick = 398.4');
  });
  it('ignores an absurd tier number', () => {
    expect(parseItem('Junk', '{{Statsbox\n|stats-1=Damage: 5\n|copy-999999999=1\n}}')!.tiers).toHaveLength(1);
  });
});

describe('fishing', () => {
  it('reads both drop tables', () => {
    const f = parseFishing(fixture('void-fishing'));
    const lobby = f.filter((x) => x.area === 'lobby');
    expect(lobby).toHaveLength(12);
    expect(lobby.find((x) => x.name === 'The Golden Cod')!.chance).toBe(0.267);
    expect(lobby.reduce((n, x) => n + x.chance, 0)).toBeCloseTo(97.37, 1);
    const islands = f.filter((x) => x.area === 'Lost Islands');
    expect(islands.find((x) => x.name === 'Grey Fish')!.chance).toBe(14.9);
  });
  it('reads poles with luck and lure', () => {
    const p = parsePoles(fixture('poles'));
    expect(p[0]).toEqual({ name: 'Classic Pole', luck: 0, lure: null });
    expect(p.find((x) => x.name === 'Lunar Pole')).toEqual({ name: 'Lunar Pole', luck: 70, lure: 'Charm' });
    expect(p.find((x) => x.name === 'White Raven')!.luck).toBe(125);
  });
  it('reads baits with luck and lure', () => {
    const b = parseBaits(fixture('baits'));
    expect(b[0]).toEqual({ name: 'Worms', luck: 20, lure: null });
    expect(b.find((x) => x.name === 'Magic Eyeballs')).toEqual({ name: 'Magic Eyeballs', luck: 125, lure: 'Page' });
  });
});

describe('worlds', () => {
  it('reads bosses in order with their nightmare names', () => {
    const w = parseWorlds(fixture('worlds'));
    expect(w.map((x) => x.name)).toEqual(['Grasslands', 'Ancient Sands', 'Haunted Tundra', 'Crimson Abyss']);
    expect(w[1]!.bosses).toEqual([{ name: 'The Maneater' }, { name: 'Nekros', nightmare: 'Dark Nekros' }, { name: 'Atticus the Forgotten' }]);
  });
  it('finds a world and its bosses from its own page', () => {
    expect(parseWorld('Sunken Depths', fixture('sunken-depths'))).toEqual({
      name: 'Sunken Depths', number: 5, bosses: [{ name: 'Drowned Gladiator' }, { name: 'The Ancient' }, { name: 'Morvik, the Ghost Lord' }] });
  });
  it('picks up a world nobody told it about', () => {
    expect(parseWorld('Sky Realm', "'''Sky Realm''' is the sixth world in Pixel Blade.")).toEqual({ name: 'Sky Realm', number: 6, bosses: [] });
  });
  it('does not take other pages for worlds', () => {
    expect(parseWorld('Atlantis', fixture('atlantis'))).toBeNull();
    expect(parseWorld('Worlds', fixture('worlds'))).toBeNull();
    expect(parseWorld('Grasslands', fixture('grasslands'))).toMatchObject({ number: 1 });
  });
});

describe('build parts', () => {
  it('reads enchantments', () => {
    const e = parseEnchantments(fixture('books'));
    expect(e).toHaveLength(17);
    expect(e.filter((x) => x.on === 'armor').map((x) => x.name)).toEqual(['Wings', 'Berserk', 'Elixir', 'Magnet', 'Greed', 'Speed', 'Nature', 'Resistance']);
    expect(e.find((x) => x.name === 'Overhead')).toEqual({
      name: 'Overhead', on: 'weapon', maxLevel: 4,
      buff: 'Increases damage done by 20% per level while airborne.', nerf: 'Decreases damage done by 10% per level while grounded.' });
  });
  it('reads a ring', () => {
    expect(parseRing('Rage Ring', fixture('rage-ring'))).toMatchObject({ name: 'Rage Ring', rarity: 'Legendary', bonuses: ['Crit', 'Damage', 'Dodge Chance'] });
    expect(parseRing('Rings', fixture('rings'))).toBeNull();
  });
  it('reads classes once each', () => {
    const c = parseClasses(fixture('classes'));
    expect(c.map((x) => x.name)).toEqual(['Townsperson', 'Warrior', 'Knight', 'Alchemist', 'Tree', 'Shroom', 'Elemental Warden', 'Necromancer', 'Paladin', 'Reaper', 'Mage']);
    expect(c[0]).not.toHaveProperty('role');
    const reaper = c.find((x) => x.name === 'Reaper')!;
    expect(reaper).toMatchObject({ rarity: 'Legendary', role: 'DPS', chance: 0.3, modifiers: ['-20% Max Health', '+10% Spirit Heal'] });
    expect(reaper.perks).toHaveLength(5);
    expect(reaper.perks[4]).toEqual({ name: 'Riposte', text: '25% chance a parry raises attack speed 15% and damage 15% for 3s.' });
  });
  it('returns nothing for garbage', () => {
    for (const f of [parseEnchantments, parseClasses, parseFishing, parsePoles, parseBaits, parseWorlds]) expect(f('{| broken')).toEqual([]);
  });
});
