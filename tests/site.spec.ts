import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('loads without console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('SEO basics are present', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page).toHaveTitle(/RB Furniture/);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^https?:\/\//);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\//);
  const ld = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(ld ?? '{}')['@type']).toBe('FurnitureStore');
});

test('every in-page link points to an existing section', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('a[href^="#"], a[href^="/#"]')
    .evaluateAll((as) =>
      as.map((a) => a.getAttribute('href')!.replace(/^\/?#/, '')).filter(Boolean),
    );
  for (const id of new Set(hrefs)) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
});

test('WhatsApp links use the business number', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('a[href*="wa.me"]')
    .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(10);
  for (const h of hrefs) expect(h).toMatch(/^https:\/\/wa\.me\/918340496083/);
});

test.describe('hero slider', () => {
  test('pagination, pause and keyboard work', async ({ page }) => {
    await page.goto('/');
    const slides = page.locator('.hero__slide');
    await page.locator('[data-goto="1"]').click();
    await expect(slides.nth(1)).toHaveAttribute('data-active', '');
    await expect(slides.nth(0)).not.toHaveAttribute('data-active', '');

    const toggle = page.locator('[data-toggle]');
    await expect(toggle).toHaveAttribute('aria-label', 'Pause slideshow');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-label', 'Play slideshow');

    await page.locator('[data-goto="1"]').focus();
    await page.keyboard.press('ArrowRight');
    await expect(slides.nth(2)).toHaveAttribute('data-active', '');
  });

  test('autoplay is off for reduced-motion users', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('[data-toggle]')).toHaveAttribute('aria-label', 'Play slideshow');
  });
});

test('mobile menu opens, closes with Escape and restores focus', async ({ page }, info) => {
  test.skip(
    !info.project.name.startsWith('mobile') && info.project.name !== 'tablet',
    'Menu is only shown below 1024px',
  );
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  await toggle.click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('gallery filter shows only the chosen group', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Living', exact: true }).click();
  const visibleGroups = await page
    .locator('[data-gallery] > li:not([hidden])')
    .evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.group));
  expect(visibleGroups.length).toBeGreaterThan(0);
  expect(new Set(visibleGroups)).toEqual(new Set(['living']));
});

test('YouTube facade loads the player on click', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-yt]').first().click();
  await expect(page.locator('#youtube iframe').first()).toHaveAttribute(
    'src',
    /youtube-nocookie\.com\/embed\//,
  );
});

test('has no detectable WCAG 2.2 AA violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // reveals all content immediately
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});
