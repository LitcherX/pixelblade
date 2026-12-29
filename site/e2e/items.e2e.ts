import { expect, test } from '@playwright/test';

test('an item opens on its highest tier and steps through the others', async ({ page }) => {
  await page.goto('/weapons/atlantis');
  await expect(page.getByText('Tier 6 of 6')).toBeVisible();
  await expect(page.getByRole('main')).toContainText('19,773');
  await page.getByRole('button', { name: 'Tier 1', exact: true }).click();
  await expect(page.getByText('Tier 1 of 6')).toBeVisible();
  await expect(page.getByRole('main')).toContainText('4,309.5');
  await expect(page.getByRole('main')).toContainText('Your first copy');
  await expect(page.getByRole('main')).not.toContainText('19,773');
});

test('five and nine tiers fit a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [path, tiers] of [['/weapons/volt', 5], ['/weapons/wooden-sword', 9]] as const) {
    await page.goto(path);
    const steps = page.getByRole('button', { name: /^Tier \d+$/ });
    await expect(steps).toHaveCount(tiers);
    await expect(steps.last()).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    const last = (await steps.last().boundingBox())!;
    expect(last.x + last.width).toBeLessThanOrEqual(390);
  }
});

test('DPS is shown when the speed is known, else unknown', async ({ page }) => {
  await page.goto('/weapons/bow-of-luna');
  await expect(page.getByTestId('dps')).toContainText('41,098');
  await page.goto('/weapons/dev-blade');
  await expect(page.getByTestId('dps')).toContainText('DPS unknown');
});

test('a tier without stats says unknown, not zero', async ({ page }) => {
  await page.goto('/armors/samurai-armor');
  await page.getByRole('button', { name: 'Tier 2', exact: true }).click();
  const stats = page.getByTestId('stats');
  await expect(stats).toContainText('Unknown');
  await expect(stats).toContainText('last listed at tier 1');
  await expect(stats).not.toContainText('0');
});

test('a disagreement between the wikis is shown', async ({ page }) => {
  await page.goto('/weapons/atlantis');
  await expect(page.getByTestId('stats')).toContainText('Fandom says 1');
});

test('weapon lists show damage, highest first', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/weapons');
  const rows = page.getByRole('complementary').getByRole('link');
  await expect(rows.first()).toContainText('Bow Of Luna');
  await expect(rows.first()).toContainText('26,757.5 dmg');
  await expect(rows.first()).toContainText('Vaulted bow');
});

test('vaulted sale labels follow the visitor’s date', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-10T12:00:00'));
  await page.goto('/vaulted');
  const luna = page.getByRole('complementary').getByRole('link', { name: /Bow Of Luna/ });
  await expect(luna).toContainText('Until Jan 10');
  await page.clock.setFixedTime(new Date('2027-01-11T12:00:00'));
  await page.reload();
  await expect(luna).toContainText('Off sale');
  await expect(luna).not.toContainText('Until');
});

test('armors are listed under More', async ({ page }) => {
  await page.goto('/armors');
  await expect(page.getByRole('complementary').getByRole('link', { name: /Mushroom Armor/ })).toContainText('6,776 HP');
  await expect(page.getByRole('navigation', { name: 'Sections' }).getByRole('link', { name: 'More' })).toHaveAttribute('aria-current', 'page');
});
