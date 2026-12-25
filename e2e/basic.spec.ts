import { test, expect } from '@playwright/test';

test.describe('ice example (basic)', () => {
  test('renders the app, styles and assets without runtime errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (msg) => {
      if (msg.type() !== 'error') return;
      const url = msg.location().url;
      if (msg.text().includes('favicon') || url.includes('favicon')) return;
      errors.push(`${msg.text()} ${url}`.trim());
    });

    await page.goto('/');

    await expect(page.locator('h1')).toHaveText('Hello ice');
    await expect(page.locator('p')).toHaveText('env: development');

    await expect(page.locator('h1')).toHaveCSS('color', 'rgb(37, 99, 235)');
    await expect(page.locator('p')).toHaveCSS('color', 'rgb(107, 114, 128)');

    const app = page.locator('#root > div');
    await expect(app).toHaveCSS('padding', '24px');

    const logo = page.locator('img');
    await expect(logo).toBeVisible();
    const loaded = await logo.evaluate(
      (img) => img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0,
    );
    expect(loaded).toBe(true);

    expect(errors).toEqual([]);
  });
});
