const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.PUBLIC_BASE_URL || 'https://orshypro.github.io/renfort-studio-site/';
const publicUrl = (path) => new URL(path.replace(/^\/+/, ''), BASE_URL.endsWith('/') ? BASE_URL : BASE_URL + '/').toString();

const pages = [
  { path: '/', title: /Renfort Studio/, heading: /Votre métier mérite une présence/i },
  { path: '/demo-menuiserie/', title: /Atelier sur mesure/, heading: /Des lignes nettes/i },
  { path: '/demo-peinture/', title: /Nuance & espace/, heading: /La couleur change/i },
  { path: '/demo-charpente/', title: /Maison & matière/, heading: /La matière juste/i },
  { path: '/demo-sillage/', title: /Atelier Sillage/, heading: /Faire de l’espace/i },
  { path: '/demo-renfort-sav/', title: /Renfort SAV — Le suivi client/, heading: /Vos clients attendent/i }
];

test('la page principale publique répond et expose les cinq démonstrations', async ({ page, request }) => {
  const response = await request.get(publicUrl('/'));
  expect(response.status()).toBe(200);
  await page.goto(publicUrl('/'));
  await expect(page).toHaveTitle(/Renfort Studio/);
  await expect(page.locator('h1')).toContainText(/Votre métier mérite une présence remarquable/i);

  for (const path of ['/demo-menuiserie/', '/demo-peinture/', '/demo-charpente/', '/demo-sillage/', '/demo-renfort-sav/']) {
    const link = page.locator(`a[href*="${path.slice(1)}"]`);
    await expect(link).toHaveCount(1);
    const target = await request.get(publicUrl(path));
    expect(target.status(), `La démonstration ${path} doit répondre`).toBe(200);
  }

  const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
  expect(canonical).toBe(process.env.EXPECTED_CANONICAL_URL || publicUrl('/'));
});

for (const item of pages) {
  test(`page publique ${item.path} : contenu, images et navigation`, async ({ page, request }) => {
    const response = await request.get(publicUrl(item.path));
    expect(response.status()).toBe(200);
    await page.goto(publicUrl(item.path));
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.locator('h1').first()).toContainText(item.heading);
    await expect(page).toHaveTitle(item.title);

    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img).toHaveAttribute('alt', /.+/);
      await img.scrollIntoViewIfNeeded();
      await expect.poll(async () => img.evaluate(node => node.complete && node.naturalWidth > 0), {
        timeout: 15000
      }).toBe(true);
    }

    if (item.path !== '/') {
      const home = page.locator('a[href="../"], a[href="/renfort-studio-site/"], a[href="https://orshypro.github.io/renfort-studio-site/"]').first();
      await expect(home).toHaveCount(1);
    }
  });
}

for (const width of [320, 375, 768, 1280]) {
  for (const item of pages) {
    test(`responsive ${width}px — ${item.path} sans débordement horizontal`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(item.path);
      await page.evaluate(() => document.fonts.ready);
      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth
      }));
      expect(
        dimensions.content,
        `Débordement horizontal sur ${item.path} à ${width}px : ${JSON.stringify(dimensions)}`
      ).toBeLessThanOrEqual(dimensions.viewport + 1);
      await page.screenshot({ path: testInfo.outputPath("full-page.png"), fullPage: true });
    });
  }
}

test('les appels à l’action e-mail utilisent une adresse et un sujet', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('a[href^="mailto:"]');
  const count = await links.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    const href = await links.nth(i).getAttribute('href');
    expect(href).toMatch(/^mailto:[^?]+\?subject=/i);
  }
});

test('Renfort SAV : filtres, ouverture de dossier et action locale', async ({ page }) => {
  await page.goto(publicUrl('/demo-renfort-sav/'));
  const rows = page.locator('.demorow');
  const visibleRows = page.locator('.demorow:visible');
  await expect(rows).toHaveCount(4);
  await page.getByRole('button', { name: 'À traiter' }).click();
  await expect(visibleRows).toHaveCount(2);
  await visibleRows.nth(0).click();
  await expect(page.locator('#drawer')).toBeVisible();
  await expect(page.locator('#drawerTitle')).toContainText('DEMO-');
  await page.getByRole('button', { name: /Marquer comme vérifié/ }).click();
  await expect(page.locator('#drawerStatus')).toHaveText('Vérifié localement');
  await expect(page.locator('#markDone')).toBeDisabled();
});

test('Renfort SAV : menu mobile accessible et sans débordement', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(publicUrl('/demo-renfort-sav/'));
  const menu = page.getByRole('button', { name: 'Ouvrir le menu' });
  await menu.click();
  await expect(page.locator('#navlinks')).toHaveClass(/open/);
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#navlinks').getByRole('link', { name: 'Démo interactive' }).click();
  await expect(page.locator('#navlinks')).not.toHaveClass(/open/);
});
