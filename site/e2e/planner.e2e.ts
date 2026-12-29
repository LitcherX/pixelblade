import { expect, test, type Page } from '@playwright/test';

const today = '2026-12-29T12:00:00';
const open = async (page: Page, path = '/planner') => {
  await page.clock.setFixedTime(new Date(today));
  await page.goto(path);
  await expect(page.getByLabel('Weapon', { exact: true })).toBeVisible();
};
const options = (page: Page, label: string) => page.getByLabel(label, { exact: true }).locator('option').allTextContents();
const dps = (page: Page) => page.getByTestId('planner-dps');
const toggle = (page: Page, name: string) => page.getByRole('button', { name: new RegExp(`^${name}`) });

test('the Mythical slot offers only mythicals', async ({ page }) => {
  await open(page);
  const mythic = await options(page, 'Mythical slot');
  expect(mythic).toContain('Volt');
  expect(mythic).toContain('Elk Armor');
  expect(mythic).not.toContain('Atlantis');
});

test('off-sale vaulted items are hidden until switched on', async ({ page }) => {
  await open(page);
  expect(await options(page, 'Weapon')).toContain('Bow Of Luna');
  expect(await options(page, 'Weapon')).not.toContain('Black Star');
  await page.getByLabel('Show off-sale vaulted items').check();
  expect(await options(page, 'Weapon')).toContain('Black Star');
});

test('Overhead changes the DPS up in the air and down on the ground', async ({ page }) => {
  await open(page);
  await page.getByLabel('Weapon', { exact: true }).selectOption('Bow Of Luna');
  await expect(dps(page)).toContainText('41,098');
  await toggle(page, 'Overhead').click();
  await expect(dps(page)).toContainText('24,659');
  await expect(dps(page).locator('.bad')).toHaveText('−16,439');
  await page.getByRole('button', { name: /Jump-attacking/ }).click();
  await expect(dps(page)).toContainText('73,977');
  await expect(dps(page).locator('.good')).toHaveText('+32,879');
});

test('a seventh enchantment is refused', async ({ page }) => {
  await open(page);
  const weapon = page.getByRole('region', { name: 'Weapon enchantments' });
  const buttons = weapon.getByRole('button');
  for (let i = 0; i < 6; i++) await buttons.nth(i).click();
  await buttons.nth(6).click();
  await expect(weapon.getByRole('button', { pressed: true })).toHaveCount(6);
  await expect(weapon.getByRole('alert')).toContainText('At most 6');
});

test('a mythical armor adds passives but no stats; a mythical weapon has its own DPS', async ({ page }) => {
  await open(page);
  await page.getByLabel('Armor', { exact: true }).selectOption('Mushroom Armor');
  const health = page.getByTestId('health');
  const before = await health.textContent();
  await page.getByLabel('Mythical slot', { exact: true }).selectOption('Elk Armor');
  await expect(page.getByText('Adds only its passives')).toBeVisible();
  expect(await health.textContent()).toBe(before);
  await page.getByLabel('Mythical slot', { exact: true }).selectOption('Volt');
  await expect(page.getByTestId('mythic-dps')).toContainText('22,777');
});

test('an unknown speed gives an unknown DPS', async ({ page }) => {
  await open(page);
  await page.getByLabel('Show off-sale vaulted items').check();
  await page.getByLabel('Weapon', { exact: true }).selectOption('Dev Blade');
  await expect(dps(page)).toContainText('DPS unknown');
});

test('clear time is known for Sunken Depths Normal only, until someone reports', async ({ page }) => {
  await open(page);
  const clear = page.getByRole('region', { name: 'Time to clear' });
  await expect(clear).toContainText(/about .*min/);
  await expect(clear).toContainText('200 enemies');
  await clear.getByLabel('Difficulty').selectOption('Heroic');
  await expect(clear).toContainText('Health unknown');
  await clear.getByLabel('World').selectOption('Grasslands');
  for (const [enemy, hits] of [['Small enemy', '1'], ['Boss', '4']] as const) {
    await clear.getByLabel('Enemy').selectOption({ label: enemy });
    await clear.getByLabel('Hits needed').fill(hits);
    await clear.getByRole('button', { name: 'Send' }).click();
    await expect(clear.getByText('Thanks')).toBeVisible();
  }
  await expect(clear).not.toContainText('Health unknown');
});

test('a saved build opens again from its link', async ({ page }) => {
  await open(page);
  await page.getByLabel('Weapon', { exact: true }).selectOption('Atlantis');
  await page.getByLabel('Weapon tier').selectOption('3');
  await page.getByLabel('Ring', { exact: true }).selectOption('Rage Ring');
  await page.getByLabel('Ring damage in %').fill('10');
  await toggle(page, 'Overhead').click();
  const shown = await dps(page).textContent();
  await page.getByRole('button', { name: 'Save and get link' }).click();
  const link = (await page.getByTestId('link').textContent())!.trim();
  expect(link).toMatch(/\/b\/[\w-]{22}$/);
  await page.evaluate(() => localStorage.clear());
  await open(page, new URL(link).pathname);
  await expect(page.getByLabel('Weapon', { exact: true })).toHaveValue('Atlantis');
  await expect(page.getByLabel('Weapon tier')).toHaveValue('3');
  await expect(toggle(page, 'Overhead')).toHaveAttribute('aria-pressed', 'true');
  await expect(dps(page)).toHaveText(shown!);
});

test('a removed item shows a notice and the rest loads; an unknown link says so', async ({ page }) => {
  await page.route('**/api/builds/*', (r) => r.fulfill({ json: {
    weapon: 'Atlantis', weaponTier: 6, mythic: null, mythicTier: null, armor: 'Lost Armor', armorTier: 2, ring: null, ringDamagePct: 0, class: null, enchants: [],
  } }));
  await open(page, '/b/AAAAAAAAAAAAAAAAAAAAAA');
  await expect(page.getByRole('status')).toContainText('Lost Armor');
  await expect(page.getByLabel('Weapon', { exact: true })).toHaveValue('Atlantis');
  await page.unrouteAll();
  await open(page, '/b/BBBBBBBBBBBBBBBBBBBBBB');
  await expect(page.getByRole('status')).toContainText('does not exist');
});

test('"Add to build" fills the right slot and keeps the rest', async ({ page }) => {
  await open(page);
  await page.getByLabel('Weapon', { exact: true }).selectOption('Atlantis');
  await page.goto('/weapons/volt');
  await page.getByRole('button', { name: 'Tier 2', exact: true }).click();
  await page.getByRole('link', { name: 'Add to build' }).click();
  await expect(page.getByLabel('Mythical slot', { exact: true })).toHaveValue('Volt');
  await expect(page.getByLabel('Mythical slot tier')).toHaveValue('2');
  await expect(page.getByLabel('Weapon', { exact: true })).toHaveValue('Atlantis');
  await expect(page).toHaveURL(/\/planner$/);
});

test('the planner fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  expect((await dps(page).boundingBox())!.y).toBeLessThan((await page.getByLabel('Weapon', { exact: true }).boundingBox())!.y);
});

test('the planner keeps working when the builds service fails', async ({ page }) => {
  await page.route('**/api/**', (r) => r.fulfill({ status: 500, json: { error: 'Something went wrong' } }));
  await open(page);
  await page.getByLabel('Weapon', { exact: true }).selectOption('Atlantis');
  await expect(dps(page)).toContainText('28,460');
  await expect(page.getByRole('region', { name: 'Time to clear' })).toContainText('Health unknown');
  await page.getByRole('button', { name: 'Save and get link' }).click();
  await expect(page.getByRole('status')).toContainText('Something went wrong');
});
