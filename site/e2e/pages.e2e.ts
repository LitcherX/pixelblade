import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('fishing rows go from likely to unlikely on one scale', async ({ page }) => {
  await page.goto('/fishing');
  const rows = page.getByRole('region', { name: 'Lobby' }).getByRole('listitem');
  await expect(rows).toHaveCount(12);
  const texts = await rows.allTextContents();
  const chances = texts.map((t) => Number(t.match(/([\d.]+)%/)![1]));
  expect(chances).toEqual([...chances].sort((a, b) => b - a));
  await expect(rows.first()).toContainText('Common');
  await expect(rows.last()).toContainText('Very rare');
  const bars = await rows.locator('.bar').evaluateAll((els) => els.map((e) => [e.getBoundingClientRect().width, e.firstElementChild!.getBoundingClientRect().width]));
  expect(new Set(bars.map(([track]) => Math.round(track!))).size).toBe(1);
  expect(bars[1]![1]! / bars[0]![1]!).toBeCloseTo(20 / 26.7, 1);
});

test('the fishing calculator counts a full bag', async ({ page }) => {
  await page.goto('/fishing/calculator');
  await page.getByLabel('Rod').selectOption('Classic Pole');
  await page.getByLabel('Bait').selectOption('No bait');
  await page.getByLabel('Empty bag spaces').fill('50');
  const row = page.getByRole('row', { name: /^Page/ });
  await expect(row).toContainText('5%');
  await expect(row).toContainText('2.5');
  await expect(row).toContainText('92.3%');
  await expect(page.getByRole('row', { name: /^Grey Fish/ })).toContainText('over 99.9%');
  await expect(page.getByText('Estimate', { exact: true })).toBeHidden();
  await page.getByLabel('Bait').selectOption('Magic Eyeballs');
  await expect(page.getByText('Estimate', { exact: true })).toBeVisible();
  await expect(row).not.toContainText('92.3%');
  await page.getByLabel('Empty bag spaces').fill('999');
  await expect(page.getByText('Choose 1 to 200 spaces')).toBeVisible();
});

test('a world shows difficulties and bosses in order', async ({ page }) => {
  await page.goto('/worlds/ancient-sands');
  const main = page.getByRole('main');
  for (const tag of ['Normal', 'Heroic', 'Nightmare']) await expect(main.getByText(tag, { exact: true }).first()).toBeVisible();
  await expect(main.getByRole('region', { name: 'Bosses, in order' }).getByRole('heading', { level: 3 })).toHaveText(['The Maneater', 'Nekros', 'Atticus the Forgotten']);
  await expect(main.getByText('Dark Nekros')).toBeVisible();
});

test('Sunken Depths has its bosses', async ({ page }) => {
  await page.goto('/worlds/sunken-depths');
  await expect(page.getByRole('main').getByRole('heading', { level: 3 })).toHaveText(['Drowned Gladiator', 'The Ancient', 'Morvik, the Ghost Lord']);
});

test('every synced article is reachable from the list of pages', async ({ page, request }) => {
  await page.goto('/wiki');
  const links = await page.getByRole('complementary').getByRole('link').evaluateAll((els) => els.map((e) => e.getAttribute('href')!));
  expect(links.toSorted()).toEqual(readdirSync('site/e2e/data/pages').map((f) => `/wiki/${f.replace('.json', '')}`).sort());
  for (const link of links) expect((await request.get(encodeURI(link))).status(), link).toBe(200);
});

test('article tabs show one part at a time', async ({ page }) => {
  await page.goto('/wiki/grasslands');
  const zombie = page.getByRole('main').getByRole('button', { name: 'Archer', exact: true }).first();
  await expect(zombie).toHaveAttribute('aria-pressed', 'false');
  await zombie.click();
  await expect(zombie).toHaveAttribute('aria-pressed', 'true');
});

test('enchantments show effect and penalty, rings their bonuses', async ({ page }) => {
  await page.goto('/enchantments');
  const main = page.getByRole('main');
  await expect(main).toContainText('Increases damage done by 20% per level while airborne.');
  await expect(main).toContainText('Decreases damage done by 10% per level while grounded.');
  await expect(main).toContainText('Rage Ring');
});

test('nothing scrolls sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of ['/weapons', '/vaulted', '/worlds', '/more', '/armors', '/fishing', '/fishing/calculator', '/enchantments', '/wiki', '/wiki/void-fishing', '/wiki/grasslands', '/wiki/classes', '/worlds/haunted-tundra']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
  }
});
