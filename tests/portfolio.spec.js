import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('desktop loads local assets, has working navigation, and no runtime errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto('/');
  await expect(page).toHaveTitle('Daniel — Web Developer');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Kode yang rapi.');
  await page.getByRole('link', { name: 'Lihat proyek', exact: true }).click();
  await expect(page).toHaveURL(/#proyek$/);
  await expect(page.locator('#projects-heading')).toBeInViewport();
  await expect(page.locator('img[src]').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0))).resolves.toBe(true);
  await expect(page.locator('.nav-contact')).toHaveAttribute('href', '#kontak');
  await expect(page.getByRole('link', { name: /Sapa di GitHub/ })).toHaveAttribute('href', 'https://github.com/Daniel-030501');
  expect(errors).toEqual([]);
});

test('project dialog traps focus, closes with Escape, and restores the trigger', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('link', { name: 'Detail Ruang Studio', exact: true });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading')).toHaveText('Ruang Studio');
  await expect(page.locator('body')).toHaveClass(/dialog-open/);
  await expect(dialog.getByRole('button', { name: 'Tutup detail proyek' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await expect(page.locator('body')).not.toHaveClass(/dialog-open/);
});

test('each concept opens its own content and supports close button and backdrop', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Lihat detail proyek Taskflow', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading')).toHaveText('Taskflow');
  await expect(dialog.locator('img')).toHaveAttribute('src', /taskflow.webp$/);
  await dialog.getByRole('button', { name: 'Tutup detail proyek' }).click();
  await expect(dialog).not.toBeVisible();
  await page.getByRole('link', { name: 'Detail Ruang Studio', exact: true }).click();
  await page.mouse.click(5, 5);
  await expect(dialog).not.toBeVisible();
});

test('mobile menu toggles, closes on navigation and Escape, and survives a resize', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  const nav = page.getByRole('navigation');
  await expect(toggle).toBeVisible();
  await expect(nav).not.toBeVisible();
  await toggle.click();
  await expect(nav).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await nav.getByRole('link', { name: 'Proyek', exact: true }).click();
  await expect(page).toHaveURL(/#proyek$/);
  await expect(nav).not.toBeVisible();
  await page.locator('[data-menu-toggle]').click();
  await page.keyboard.press('Escape');
  await expect(nav).not.toBeVisible();
  await expect(page.locator('[data-menu-toggle]')).toBeFocused();
  await page.setViewportSize({ width: 1200, height: 900 });
  await expect(nav).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(nav).not.toBeVisible();
});

test('desktop and narrow mobile meet WCAG AA and never overflow', async ({ page }) => {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1024 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(scan.violations).toEqual([]);
  }
});

test('dialog also meets WCAG AA', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Detail Taskflow', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(scan.violations).toEqual([]);
});

test('without JavaScript navigation and project summaries remain accessible', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.getByRole('navigation')).toBeVisible();
  await page.getByRole('navigation').getByRole('link', { name: 'Proyek', exact: true }).click();
  await expect(page).toHaveURL(/#proyek$/);
  await page.locator('#detail-ruang summary').click();
  await expect(page.locator('#detail-ruang')).toHaveAttribute('open', '');
  await context.close();
});

test('reduced motion is honored and built files use relative URLs', async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.locator('html').evaluate(element => getComputedStyle(element).scrollBehavior)).toBe('auto');
  expect(await page.locator('.project-image').first().evaluate(element => getComputedStyle(element).transitionDuration)).toBe('0s');
  const html = await (await request.get('/')).text();
  expect(html).not.toMatch(/(?:src|href)="\/(?!\/)/);
  expect((await request.get('/.git/config')).status()).toBe(404);
  expect((await request.get('/package.json')).status()).toBe(404);
  expect((await request.post('/')).status()).toBe(405);
});
