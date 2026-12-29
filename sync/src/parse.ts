import type { Drop, Enchantment, GameClass, Item, Rarity, Ring, Tackle, Tier, World } from '../../shared/types.ts';
import { number, plain, tableRows, template } from './wikitext.ts';

const MAX_TIERS = 20;
const RARITIES: Rarity[] = ['Common', 'Rare', 'Epic', 'Legendary', 'Mythical', 'Vaulted'];
const RARITY = RARITIES.join('|');
/** The wiki's many labels for one stat. */
const STAT_NAMES: Record<string, string> = {
  hp: 'Health', 'max energy': 'Energy', 'energy rec': 'Energy Recovery', 'kb force': 'Knockback',
  'walk speed': 'Speed', 'crit chance': 'Crit', ice: 'Frost',
};
const COSTS = { copy: 'copies', obsidianreq: 'obsidian', coinreq: 'coins', xpreq: 'xp' } as const;

export const toRarity = (word: string | undefined): Rarity | null =>
  RARITIES.find((r) => r.toLowerCase() === word?.toLowerCase()) ?? null;

const titleCase = (s: string) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());

interface TierText { labels: string[]; stats: Record<string, number>; listed: boolean; unlocks: string[] }

/** One tier's text: `Label: number` lines are stats, the rest says what the tier unlocks. */
function readTier(text: string): TierText {
  const tier: TierText = { labels: [], stats: {}, listed: false, unlocks: [] };
  let heading = '';
  for (const raw of text.split(/<br\s*\/?>|\n/i)) {
    const line = plain(raw).replace(/^[*•\s]+/, '');
    if (!line) continue;
    const stat = line.match(/^([A-Za-z][A-Za-z ]*?)\s*:\s*(NA|N\/A|[-+]?[\d.,]+)\s*[%*]*$/i);
    if (stat) {
      const word = stat[1]!.toLowerCase();
      const label = STAT_NAMES[word] ?? titleCase(word);
      const value = number(stat[2]);
      tier.labels.push(label);
      if (value !== undefined) {
        tier.stats[label] = value;
        tier.listed = true;
      }
    } else if (line.endsWith(':')) heading = `${line} `;
    else {
      tier.unlocks.push(heading + line);
      heading = '';
    }
  }
  return tier;
}

/** Attack speed per tier from upgrade lines such as "Attack speed increase 0.8 -> 0.9". */
function speedsFromUpgrades(tiers: TierText[]): (number | undefined)[] {
  const speeds: (number | undefined)[] = tiers.map(() => undefined);
  let known = false;
  tiers.forEach((tier, i) => {
    for (const line of tier.unlocks) {
      const m = line.match(/^attack spee(?:d|ch) increase:?\s*(?:([\d.]+)\s*-+>\s*)?([\d.]+)$/i);
      if (!m) continue;
      if (!known && m[1]) speeds.fill(Number(m[1]), 0, i);
      speeds.fill(Number(m[2]), i);
      known = true;
    }
  });
  return speeds;
}

const DATE = String.raw`([A-Z][a-z]{2,8})\.? (\d{1,2}),? (\d{4})`;

function isoDate(month: string, day: string, year: string): string | null {
  const at = new Date(`${month} ${day}, ${year} UTC`);
  return Number.isNaN(at.getTime()) ? null : at.toISOString().slice(0, 10);
}

function readSaleWindow(prose: string): Item['saleWindow'] {
  const m = prose.match(new RegExp(`(?:available|obtainable|obtained)[^.]{0,80}?${DATE}\\s*(?:-|–|to|until)\\s*${DATE}`));
  if (!m) return undefined;
  const from = isoDate(m[1]!, m[2]!, m[3]!);
  const to = isoDate(m[4]!, m[5]!, m[6]!);
  return from && to && from <= to ? { from, to } : undefined;
}

function readRarity(prose: string): Rarity | null {
  const m = prose.match(new RegExp(`Rarity:\\s*(${RARITY})\\b`, 'i'))
    ?? prose.match(new RegExp(`\\bis an? (${RARITY})\\b`, 'i'))
    ?? prose.match(/\b(Vaulted)\b/);
  return toRarity(m?.[1]);
}

export function parseItem(title: string, wikitext: string): Item | null {
  const box = template(wikitext, /Statsbox/);
  if (box === null) return null;

  const texts = new Map<number, string>();
  const tiers: Tier[] = [];
  const abilities = new Map<number, string>();
  let image: string | undefined;
  const at = (n: number) => {
    while (tiers.length < n) tiers.push({ stats: null, unlocks: [], cost: {} });
    return tiers[n - 1]!;
  };
  for (const part of box.split(/\|(?=\s*(?:image|title|[a-z]+-\d+)\s*=)/i).slice(1)) {
    const [, key, tier, value] = part.match(/^\s*([a-z]+)(?:-(\d+))?\s*=([\s\S]*)$/i) ?? [];
    if (!key || !value?.trim()) continue;
    if (key === 'image') image = plain(value);
    const n = Number(tier);
    if (!(n >= 1 && n <= MAX_TIERS)) continue;
    if (key === 'stats') texts.set(n, value);
    else if (key === 'ability') abilities.set(n, value);
    else if (key in COSTS) {
      const amount = number(value);
      if (amount !== undefined) at(n).cost[COSTS[key as keyof typeof COSTS]] = amount;
    } else continue;
    at(n);
  }

  const read = tiers.map((_, i) => readTier(texts.get(i + 1) ?? ''));
  const has = (stat: string) => read.some((t) => t.labels.includes(stat));
  const kind = has('Damage') ? 'weapon' : has('Health') ? 'armor' : null;
  if (!kind) return null;

  const derived = kind === 'weapon' ? speedsFromUpgrades(read) : [];
  tiers.forEach((tier, i) => {
    const { stats, listed, unlocks } = read[i]!;
    if (kind === 'weapon') {
      const speed = stats['Attack Speed'] ?? stats.Speed ?? derived[i];
      delete stats['Attack Speed'];
      delete stats.Speed;
      if (speed !== undefined) tier.attackSpeed = { value: speed, source: 'fandom' };
    }
    if (listed) Object.assign(tier, { stats, statsSource: 'fandom' });
    const ability = plain(abilities.get(i + 1) ?? '');
    tier.unlocks = /[a-z]/i.test(ability) ? [`Ability: ${ability}`, ...unlocks] : unlocks;
  });

  const prose = plain(wikitext.replace(box, ''));
  const rarity = readRarity(prose);
  const weaponType = prose.match(/Weapon:\s*(?!NA\b)([A-Za-z]+(?: (?!Attack|Overview)[A-Z][a-z]+)?)/)?.[1];
  const obtain = prose.match(/(?:^|[.!?] )([^.!?]*\b(?:obtained|obtainable|dropped|purchased|bought)\b[^.!?]*[.!?])/)?.[1]
    ?.replace(/^.*\bOverview\b[=:]*\s+/, '').replace(/ +([,.)])/g, '$1');
  const saleWindow = rarity === 'Vaulted' ? readSaleWindow(prose) : undefined;
  return {
    name: title, kind, rarity, tiers,
    ...(weaponType && kind === 'weapon' && { weaponType: weaponType.replace(/great sword/i, 'Greatsword') }),
    ...(image && { image }),
    ...(obtain && { obtain }),
    ...(saleWindow && { saleWindow }),
  };
}

export function parseFishing(wikitext: string): Drop[] {
  return wikitext.split(/Drop Chances from /).slice(1).flatMap((part) => {
    const area = plain(part.split('\n')[0]!);
    const table = part.slice(0, part.search(/\n\|\}/));
    return tableRows(table).flatMap((cells) => {
      const chance = cells.at(-1)?.includes('%') ? number(plain(cells.at(-1)!)) : undefined;
      const name = plain(cells.at(-2) ?? '');
      return chance !== undefined && name ? [{ name, chance, area }] : [];
    });
  });
}

function parseTackle(wikitext: string, columns: { name: number; luck: number; lure: number }): Tackle[] {
  return tableRows(wikitext).flatMap((cells) => {
    const cell = (i: number) => plain(cells[i] ?? '');
    const name = cell(columns.name);
    if (!name || cells.length <= Math.max(columns.luck, columns.lure)) return [];
    const lure = cell(columns.lure);
    return [{ name, luck: number(cell(columns.luck)) ?? null, lure: /^(none|general|-|)$/i.test(lure) ? null : lure }];
  });
}
export const parsePoles = (wikitext: string) => parseTackle(wikitext, { name: 2, luck: 5, lure: 6 });
export const parseBaits = (wikitext: string) => parseTackle(wikitext, { name: 1, luck: 4, lure: 3 });

export function parseWorlds(wikitext: string): World[] {
  return wikitext.split(/^==(?!=)/m).slice(1).flatMap((section) => {
    const bosses = [...section.matchAll(/Boss \d+:\s*([^<\n]+)/g)].map(([, text]) => {
      const [, name, nightmare] = plain(text!).match(/^(.*?)\s*(?:\(Nightmare:\s*(.*?)\))?$/)!;
      return { name: name!, ...(nightmare && { nightmare }) };
    });
    return bosses.length ? [{ name: plain(section.split('\n')[0]!.replace(/=+\s*$/, '')), bosses }] : [];
  });
}

const ORDINALS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];

/** A world's own page says "is the fifth world in Pixel Blade", so new worlds need no code change. */
export function parseWorld(title: string, wikitext: string): World | null {
  const prose = plain(wikitext);
  const claim = prose.match(new RegExp(`(.{0,80})\\bis the (${ORDINALS.join('|')}) world in Pixel Blade`, 'i'));
  const ordinal = claim?.[2];
  if (!ordinal || !claim[1]!.toLowerCase().trimEnd().endsWith(title.toLowerCase())) return null;
  const minis = wikitext.split(/\|-\|\s*Mini-Bosses\s*=/)[1]?.split('|-|')[0] ?? '';
  const names = [...minis.matchAll(/(?:^\s*\{\{#tag:tabber\||\{\{!\}\}-\{\{!\}\})([^=\n]+)=/g)]
    .map(([, name]) => plain(name!))
    .filter((name) => !['Normal', 'Heroic', 'Nightmare'].includes(name));
  const final = wikitext.match(/'''([^']+(?:'[^']+)*)''' is the final boss/)?.[1];
  const bosses = [...names, ...(final ? [plain(final)] : [])].map((name) => ({ name }));
  return { name: title, number: ORDINALS.indexOf(ordinal.toLowerCase()) + 1, bosses };
}

const ROMAN: Record<string, number> = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 };

export function parseEnchantments(wikitext: string): Enchantment[] {
  return (['armor', 'weapon'] as const).flatMap((on) => {
    const part = wikitext.split(new RegExp(`${on} Books</div>`, 'i'))[1] ?? '';
    return tableRows(part.slice(0, part.search(/\n\|\}/))).flatMap((cells) => {
      const [name, buff, nerf, level] = cells.map(plain);
      const maxLevel = ROMAN[level ?? ''];
      return name && buff && nerf && maxLevel ? [{ name, on, buff, nerf, maxLevel }] : [];
    });
  });
}

export function parseRing(title: string, wikitext: string): Ring | null {
  const box = wikitext.match(new RegExp(`\\{\\{(${RARITY})-infobox\\|image=([^}|]+)`, 'i'));
  if (!box || !/ Ring$/.test(title)) return null;
  const list = wikitext.split(/Stat Bonuses/)[1]?.match(/<ul[^>]*>([\s\S]*?)<\/ul>/)?.[1] ?? '';
  const bonuses = [...list.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, b]) => plain(b!).replace(/\s*\((?:best|worst)[^)]*\)/i, ''));
  return { name: title, rarity: toRarity(box[1]), bonuses, image: box[2]!.trim() };
}

export function parseClasses(wikitext: string): GameClass[] {
  const classes = new Map<string, GameClass>();
  for (const part of wikitext.split(/<!-- (?=[A-Z][a-z])/).slice(1)) {
    const name = part.slice(0, part.indexOf(' -->'));
    if (classes.has(name) || !/CLASS PERKS|STAT MODIFIERS|Role:/.test(part)) continue;
    const text = plain(part.slice(part.indexOf('-->') + 3));
    const [stats = '', perks = ''] = part.split('CLASS PERKS');
    const role = text.match(/Role:\s*(?!None)(\w+)/)?.[1];
    const chance = number(text.match(/Chance:\s*([\d.]+)%/)?.[1]);
    classes.set(name, {
      name,
      rarity: toRarity(text.match(new RegExp(`\\b(${RARITY})\\b`))?.[1]),
      ...(role && { role }),
      ...(chance !== undefined && { chance }),
      modifiers: [...stats.matchAll(/[▲▼]\s*([^<\n]+)/g)].map(([, m]) => plain(m!)),
      perks: [...perks.matchAll(/<b[^>]*>([^<]+?):?<\/b>\s*<span[^>]*>([\s\S]*?)<\/span>/g)].map(([, n, t]) => ({ name: plain(n!), text: plain(t!) })),
    });
  }
  return [...classes.values()];
}
