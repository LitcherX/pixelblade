import { expect, test } from '@playwright/test';

const noSideScroll = (page: import('@playwright/test').Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test('phone: five tabs at the bottom, list first', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const tabs = page.getByRole('navigation', { name: 'Sections' }).getByRole('link');
  await expect(tabs).toHaveText(['Weapons', 'Fishing', 'Vaulted', 'Worlds', 'More']);
  expect((await tabs.first().boundingBox())!.y).toBeGreaterThan(760);
  await expect(page.getByRole('heading', { level: 1, name: 'Weapons' })).toBeVisible();
  await expect(page.getByRole('main')).toBeHidden();
  expect(await noSideScroll(page)).toBe(true);
});

test('desktop: tabs on top, 330px list, details beside it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 860 });
  await page.goto('/weapons/atlantis');
  const tab = page.getByRole('navigation', { name: 'Sections' }).getByRole('link', { name: 'Weapons' });
  expect((await tab.boundingBox())!.y).toBeLessThan(66);
  await expect(tab).toHaveAttribute('aria-current', 'page');
  const list = page.getByRole('complementary');
  expect((await list.boundingBox())!.width).toBe(330);
  await expect(list.getByRole('link', { name: /Atlantis/ })).toHaveAttribute('aria-current', 'page');
  await expect(list.getByRole('link', { name: /Atlantis/ })).toBeInViewport();
  expect((await page.getByRole('main').boundingBox())!.x).toBeGreaterThanOrEqual(330);
  expect(await noSideScroll(page)).toBe(true);
});

test('search finds bosses and items while typing', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox').fill('kori');
  const boss = page.getByRole('link', { name: /Kori, Commander of the Damned/ });
  await expect(boss).toBeVisible();
  await expect(boss).toContainText('Boss, Haunted Tundra');
  await boss.click();
  await expect(page).toHaveURL(/\/worlds\/haunted-tundra#boss-/);
  await page.goto('/');
  await page.getByRole('searchbox').fill('volt');
  await expect(page.getByRole('region', { name: 'Search results' }).getByRole('link').first()).toHaveAttribute('href', '/weapons/volt');
  await page.getByRole('searchbox').fill('zzzzqqq');
  await expect(page.getByText('Nothing found')).toBeVisible();
});

test('the footer credits both wikis and says it is unofficial', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('unofficial');
  await expect(footer).toContainText('CC BY-SA');
  await expect(footer.getByRole('link', { name: 'pixelblade.fandom.com' })).toBeVisible();
  await expect(footer.getByRole('link', { name: 'pixelblade.wiki' })).toBeVisible();
});

test('pages load nothing from other sites', async ({ page }) => {
  const outside: string[] = [];
  page.on('request', (r) => { if (!/^(http:\/\/localhost|data:|blob:)/.test(r.url())) outside.push(r.url()); });
  for (const path of ['/', '/weapons/atlantis', '/fishing', '/worlds/grasslands', '/wiki/grasslands']) await page.goto(path);
  expect(outside).toEqual([]);
});
