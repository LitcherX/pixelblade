import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { Drop, Enchantment, GameClass, Item, Ring, Tackle, World } from '../../../shared/types.ts';

export type LocalItem = Item & { path: string };
export type LocalWorld = World & { path: string };
export interface Article { title: string; path: string; html: string }

/** What the sync wrote. The build sets DATA_DIR. */
const DIR = resolve(process.env.DATA_DIR ?? 'data/data');
if (!existsSync(DIR)) throw new Error(`No wiki data in ${DIR}: run the sync first`);
const read = <T>(file: string) => JSON.parse(readFileSync(join(DIR, file), 'utf8')) as T;

const mainStat = (i: Item) => i.tiers.at(-1)?.stats?.[i.kind === 'weapon' ? 'Damage' : 'Health'] ?? 0;
export const items = read<LocalItem[]>('items.json').sort((a, b) => mainStat(b) - mainStat(a));
export const weapons = items.filter((i) => i.kind === 'weapon');
export const armors = items.filter((i) => i.kind === 'armor');
export const vaulted = items.filter((i) => i.rarity === 'Vaulted')
  .sort((a, b) => (b.saleWindow?.to ?? '').localeCompare(a.saleWindow?.to ?? '') || a.name.localeCompare(b.name));
export const worlds = read<LocalWorld[]>('worlds.json');
export const fishing = read<{ drops: Drop[]; poles: Tackle[]; baits: Tackle[] }>('fishing.json');
export const enchantments = read<Enchantment[]>('enchantments.json');
export const rings = read<Ring[]>('rings.json');
export const classes = read<GameClass[]>('classes.json');
/** By their file name, which is also their address under /wiki/. */
export const articles = new Map(readdirSync(join(DIR, 'pages')).map((f) => [f.replace(/\.json$/, ''), read<Article>(`pages/${f}`)]));

export const slugOf = (path: string) => path.split('/').at(-1)!;
