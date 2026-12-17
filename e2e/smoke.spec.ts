import { expect, test } from '@playwright/test';

const publicRoutes = ['/', '/contacto', '/novedades-contables'];

test.describe('public route smoke checks', () => {
  for (const route of publicRoutes) {
    test(`${route} renders without a browser-side exception`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on('pageerror', (error) => pageErrors.push(error.message));

      const response = await page.goto(route);
      expect(response?.status(), `${route} HTTP status`).toBe(200);
      await expect(page.locator('body')).toBeVisible();
      await expect(page.locator('body')).not.toBeEmpty();
      expect(pageErrors, `${route} browser errors`).toEqual([]);
    });
  }
});

test('home page has no horizontal overflow at supported responsive widths', async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));

    expect(dimensions.document, `document overflow at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.body, `body overflow at ${width}px: ${JSON.stringify(dimensions)}`).toBeLessThanOrEqual(dimensions.viewport);
  }
});
