// @ts-check
const { test, expect } = require('@playwright/test');

const PAGE = '/sog-digital-studio.html';

test.describe('Navigation & structure', () => {
  test('page principale se charge avec les sections clés', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/SOG Digital Studio/);
    for (const id of ['hero', 'services', 'pricing', 'projects', 'contact', 'faq']) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test('CTA WhatsApp présents', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    const wa = page.locator('a[href*="wa.me"]');
    expect(await wa.count()).toBeGreaterThan(3);
  });

  test('nav Tarifs → section pricing', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    // Sur mobile, la nav desktop est masquée : passer par le menu hamburger
    if (await page.locator('#hamburger').isVisible()) {
      await page.locator('#hamburger').click();
      await page.locator('#mobileMenu a[href="#pricing"]').click();
    } else {
      await page.locator('.nav-links a[href="#pricing"]').click();
    }
    await expect(page.locator('#pricing')).toBeInViewport();
  });

  test('page guidelines accessible', async ({ page }) => {
    await page.goto('/blog/index.html', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toContainText('Guides');
    await expect(page.locator('a[href="prix-site-web-cotonou-2026.html"]')).toBeVisible();
  });
});

test.describe('FAQ & chatbot', () => {
  test('FAQ accordion s\'ouvre', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    const btn = page.locator('.faq-question').first();
    await btn.click();
    await expect(page.locator('.faq-item').first()).toHaveClass(/open/);
    await expect(btn).toHaveAttribute('aria-expanded', 'true');
  });

  test('SOG Bot s\'ouvre et répond aux tarifs', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    await page.locator('#chatFab').click();
    await expect(page.locator('#chatPanel')).toHaveClass(/open/);
    await page.locator('#chatQuick button[data-q*="tarifs"]').click();
    await expect(page.locator('.chat-msg.bot').last()).toContainText(/250|350|FCFA/i, {
      timeout: 5000,
    });
  });
});

test.describe('Formulaire contact', () => {
  test('champs requis présents + honeypot caché', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#form-name')).toBeVisible();
    await expect(page.locator('#form-phone')).toBeVisible();
    await expect(page.locator('#form-type')).toBeVisible();
    await expect(page.locator('#form-website')).toBeHidden();
  });

  test('honeypot bloque les bots', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    await page.locator('#form-name').fill('Bot Test');
    await page.locator('#form-phone').fill('+229000000000');
    await page.locator('#form-type').selectOption({ index: 1 });
    await page.locator('#form-message').fill('Spam message');
    await page.locator('#form-website').evaluate((el) => {
      el.value = 'http://spam.example';
    });
    await page.locator('#contactForm button[type="submit"]').click();
    await expect(page.locator('#formStatus')).toContainText('WhatsApp');
    await expect(page.locator('#formStatus')).not.toContainText('Message envoyé');
  });
});

test.describe('Thème & mobile', () => {
  test('toggle light/dark', async ({ page }) => {
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).toHaveClass(/light-theme/);
    await page.locator('#themeToggle').click();
    await expect(page.locator('html')).not.toHaveClass(/light-theme/);
  });

  test('menu mobile s\'ouvre (viewport petit)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(PAGE, { waitUntil: 'domcontentloaded' });
    await page.locator('#hamburger').click();
    await expect(page.locator('#mobileMenu')).toHaveClass(/open/);
  });
});
