import { expect, test } from '@playwright/test';

const publicRoutes = [
  '/',
  '/contacto',
  '/novedades-contables',
  '/estudio-contable-mendoza',
  '/contadores-lujan',
  '/servicios-contables-lasheras',
];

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

test('desktop navbar and footer anchors navigate to visible Home sections', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const header = page.getByRole('banner');
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Servicios' }).click();
  await expect(page).toHaveURL(/#servicios$/);
  const services = page.locator('#servicios');
  await expect(services).toBeVisible();
  const headerBox = await header.boundingBox();
  await expect.poll(async () => (await services.boundingBox())?.y ?? Number.NEGATIVE_INFINITY).toBeGreaterThanOrEqual((headerBox?.height ?? 80) - 2);
  await expect.poll(async () => (await services.boundingBox())?.y ?? Number.POSITIVE_INFINITY).toBeLessThanOrEqual((headerBox?.height ?? 80) + 8);

  await page.getByRole('contentinfo').getByRole('link', { name: 'FAQs' }).click();
  await expect(page).toHaveURL(/#preguntas-frecuentes$/);
  const faq = page.locator('#preguntas-frecuentes');
  await expect(faq).toBeVisible();
  await expect.poll(async () => (await faq.boundingBox())?.y ?? Number.NEGATIVE_INFINITY).toBeGreaterThanOrEqual((headerBox?.height ?? 80) - 2);
  await expect.poll(async () => (await faq.boundingBox())?.y ?? Number.POSITIVE_INFINITY).toBeLessThanOrEqual((headerBox?.height ?? 80) + 8);
});

test('mobile navbar opens, follows anchor links and closes after selection', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  await page.getByRole('button', { name: 'Abrir menú' }).click();
  const mobileNav = page.getByRole('navigation', { name: 'Navegación móvil' });
  await expect(mobileNav).toBeVisible();
  await mobileNav.getByRole('link', { name: 'Oficinas' }).click();
  await expect(page).toHaveURL(/#sucursales$/);
  await expect(page.getByRole('navigation', { name: 'Navegación móvil' })).toHaveCount(0);
  const offices = page.locator('#sucursales');
  await expect(offices).toBeVisible();
  await expect.poll(async () => (await offices.boundingBox())?.y ?? Number.NEGATIVE_INFINITY).toBeGreaterThanOrEqual(78);
  await expect.poll(async () => (await offices.boundingBox())?.y ?? Number.POSITIVE_INFINITY).toBeLessThanOrEqual(88);
});

test('regional footer links navigate to local landing pages on the same origin', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const footer = page.getByRole('contentinfo');
  const expectedRoutes = [
    '/estudio-contable-mendoza',
    '/contadores-lujan',
    '/servicios-contables-lasheras',
    '/contacto',
  ];

  for (const route of expectedRoutes) {
    const link = footer.locator(`a[href="${route}"]`);
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute('href', route);
  }
});

test('study section displays both professional portraits with loaded image assets', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#estudio');

  const section = page.locator('#estudio');
  await expect(section).toBeVisible();
  await expect(section.getByRole('heading', { name: 'Marcelo Martínez' })).toBeVisible();
  await expect(section.getByRole('heading', { name: 'Martín Martínez' })).toBeVisible();

  const portraits = [
    { alt: 'Marcelo Martínez, profesional del Estudio Martínez Contable', src: '/assets/images/marcelo-martinez.webp' },
    { alt: 'Martín Martínez, profesional del Estudio Martínez Contable', src: '/assets/images/martin-martinez.webp' },
  ];

  for (const portrait of portraits) {
    const image = section.locator(`img[src="${portrait.src}"]`);
    await expect(image).toHaveAttribute('alt', portrait.alt);
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  }
});

test('study section presents the three institutional cards in responsive columns', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/#estudio');

  const section = page.locator('#estudio');
  const headings = ['Nuestro objetivo', 'Nuestro propósito', 'Nuestro enfoque'];
  const cards = headings.map((heading) => section.locator('article').filter({ has: page.getByRole('heading', { name: heading }) }));
  for (const card of cards) await expect(card).toBeVisible();

  const desktopPositions = await Promise.all(cards.map(async (card) => (await card.boundingBox())?.x ?? -1));
  expect(desktopPositions[0]).toBeLessThan(desktopPositions[1]);
  expect(desktopPositions[1]).toBeLessThan(desktopPositions[2]);

  await page.setViewportSize({ width: 375, height: 812 });
  await page.reload();
  const mobilePositions = await Promise.all(cards.map(async (card) => (await card.boundingBox())?.y ?? -1));
  expect(mobilePositions[0]).toBeLessThan(mobilePositions[1]);
  expect(mobilePositions[1]).toBeLessThan(mobilePositions[2]);
});
