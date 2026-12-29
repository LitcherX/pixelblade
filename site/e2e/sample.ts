/** Makes the test data from a real sync: node site/e2e/sample.ts data/data. Trimmed, and changed where tests need a rare case. */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const from = process.argv[2] ?? 'data/data';
const to = 'site/e2e/data';
const PAGES = ['atlantis', 'bow-of-luna', 'books', 'classes', 'codes', 'grasslands', 'haunted-tundra', 'sunken-depths', 'ancient-sands', 'pixel-blade-wiki', 'rings', 'void-fishing', 'volt', 'worlds'];
const PICTURES = /^\/img\/(volt|grasslands-island|rage-ring|nekros)-/;

rmSync(to, { recursive: true, force: true });
mkdirSync(join(to, 'pages'), { recursive: true });
mkdirSync(join(to, 'img'));
const keepPicture = (key: string, value: unknown) => {
  if (key !== 'image') return value;
  if (typeof value !== 'string' || !PICTURES.test(value)) return undefined;
  cpSync(join(from, value), join(to, value));
  return value;
};
for (const file of ['items', 'worlds', 'fishing', 'enchantments', 'rings', 'classes']) {
  const data = JSON.parse(readFileSync(join(from, `${file}.json`), 'utf8'));
  // No real item lacks a tier's stats today, but the wikis often do.
  if (file === 'items') for (const t of data.find((i: { name: string }) => i.name === 'Samurai Armor').tiers.slice(1)) { t.stats = null; delete t.statsSource; }
  writeFileSync(join(to, `${file}.json`), JSON.stringify(data, keepPicture, 1));
}
for (const page of PAGES) {
  const article = JSON.parse(readFileSync(join(from, 'pages', `${page}.json`), 'utf8'));
  article.html = article.html.replace(/<img[^>]*>/g, '');
  writeFileSync(join(to, 'pages', `${page}.json`), JSON.stringify(article));
}
