import { test, expect } from '@playwright/test';

/**
 * Smoke + responsive-layout checks for the site's highest-traffic pages.
 * Runs against the built `public/` directory (see playwright.config.js),
 * on desktop; responsive checks also run on mobile.
 *
 * Scope is deliberately minimal: catch a broken page, a missing primary
 * CTA, or a layout that overflows horizontally -- not a full visual
 * regression suite. Assertions target structure (h1 count, link hrefs)
 * rather than translated copy, so they don't break when i18n strings change.
 */

const PAGES = [
  { name: 'homepage', path: '/' },
  { name: 'install', path: '/install.html' },
  { name: 'demo', path: '/demo.html' },
];

for (const { name, path } of PAGES) {
  test(`${name} loads, has valid structure, primary CTAs and no horizontal overflow`, { tag: '@responsive' }, async ({ page }) => {
    const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/ChurchCRM/);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).not.toHaveText('');

    if (name === 'homepage' || name === 'install') {
      await expect(page.locator('a[href*="demo.html"]').first()).toBeAttached();
    }
    if (name === 'homepage') {
      await expect(page.locator('a[href*="install.html"]').first()).toBeAttached();
    }
    if (name === 'demo') {
      await expect(page.locator('a[href*="softaculous.com/demos/churchcrm"]').first()).toBeAttached();
    }

    await page.evaluate(() => document.fonts.ready);
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow).toBe(false);
  });

  test(`${name} has no console errors`, { tag: '@cdn-live' }, async ({ page }) => {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    // Retain the load event for resource errors, including CDN media.
    await page.goto(path, { waitUntil: 'load' });
    expect(errors).toEqual([]);
  });
}

test('German headings fit on narrow Home and Install pages', { tag: '@responsive' }, async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of ['/de/', '/de/install.html']) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test.describe('link underlines', () => {
  const decoration = (locator) => locator.evaluate((el) => getComputedStyle(el).textDecorationLine);

  test('blog rows and in-page navigation are not underlined, prose links are underlined', { tag: '@responsive' }, async ({ page }) => {
    await page.goto('/blog/', { waitUntil: 'domcontentloaded' });
    expect(await decoration(page.locator('a.ed-post-row').first())).toBe('none');
    await page.goto('/tags/', { waitUntil: 'domcontentloaded' });
    expect(await decoration(page.locator('.breadcrumb a').first())).toBe('none');
    await page.goto('/demo.html', { waitUntil: 'domcontentloaded' });
    expect(await decoration(page.locator('nav[aria-label="On this page"] a').first())).toBe('none');
    expect(await decoration(page.locator('p a[href="https://www.softaculous.com"]'))).toBe('underline');
  });
});

for (const locale of ['', '/ar', '/de', '/es', '/fr', '/pt', '/ru', '/zh']) {
  test(`hosting and install buttons retain their editorial colors (${locale || '/en'})`, { tag: '@responsive' }, async ({ page }) => {
    for (const path of ['/hosting.html', '/install.html']) {
      await page.goto(`${locale}${path}`, { waitUntil: 'domcontentloaded' });
      const buttons = page.locator('main a.btn-ed');
      expect(await buttons.count()).toBeGreaterThan(0);
      for (const button of await buttons.all()) {
        await expect(button).toBeVisible();
        await expect(button).toHaveCSS('color', 'rgb(250, 248, 245)');
        await expect(button).toHaveCSS('background-color', 'rgb(29, 74, 110)');
        await expect(button).toHaveCSS('text-decoration-line', 'none');
      }
    }
  });
}

test.describe('navbar', () => {
  test('primary actions, navigation link styling and English blog placement', { tag: '@responsive' }, async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const ctas = page.locator('.ed-nav-ctas a');
    await expect(ctas).toHaveCount(2);
    await expect(ctas.nth(0)).toHaveAttribute('href', /install\.html$/);
    await expect(ctas.nth(1)).toHaveAttribute('href', /demo\.html$/);
    await expect(page.locator('.navbar-nav a.nav-link[href$="demo.html"], .navbar-nav a.nav-link[href$="install.html"]')).toHaveCount(0);
    const decoration = (locator) => locator.evaluate((el) => getComputedStyle(el).textDecorationLine);
    expect(await decoration(page.locator('a.navbar-brand'))).toBe('none');
    expect(await decoration(page.locator('a.nav-link').first())).toBe('none');
    expect(await decoration(page.locator('footer a').first())).toBe('none');
    await expect(page.locator('.navbar-nav > .nav-item > a.nav-link[href="/blog/"]')).toBeAttached();
    await expect(page.locator('.dropdown-menu a[href="/blog/"]')).toHaveCount(0);
  });

  test('keeps Demo in the bar when the menu is collapsed', { tag: '@responsive' }, async ({ page }) => {
    for (const width of [320, 820]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('.ed-nav-demo')).toBeVisible();
      const bar = await page.locator('.ed-nav').boundingBox();
      expect(bar.height, `one-row header at ${width}px`).toBeLessThan(80);
    }
  });

  test('opens the Product dropdown on desktop and inside the mobile menu', { tag: '@responsive' }, async ({ page }) => {
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      const menu = page.locator('#navbarNav');
      if (width === 390) {
        const toggle = page.locator('.navbar-toggler');
        await expect(menu).toBeHidden();
        await toggle.click();
        await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      }
      await expect(menu).toBeVisible();

      const product = menu.locator('[data-bs-toggle="dropdown"]').first();
      const screenshots = menu.locator('.dropdown-item[href="/screenshots/"]');
      await expect(screenshots).toBeHidden();
      await product.click();
      await expect(screenshots).toBeVisible();
    }
  });

  test('blog stays under Community in languages without posts', async ({ page }) => {
    await page.goto('/es/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.navbar-nav > .nav-item > a.nav-link[href="/blog/"]')).toHaveCount(0);
    await expect(page.locator('.dropdown-menu a[href="/blog/"]')).toBeAttached();
  });
});

test('both Start Demo buttons send a single launch event with their location', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.abort());
  await page.goto('/demo.html', { waitUntil: 'domcontentloaded' });

  for (const location of ['demo_hero', 'demo_experience']) {
    const button = page.locator(`a[data-ga-location="${location}"]`);
    await button.evaluate((a) => a.addEventListener('click', (event) => event.preventDefault()));
    await button.click();
  }

  const events = await page.evaluate(() =>
    window.dataLayer
      .filter((event) => event[0] === 'event' && event[2]?.link_url?.startsWith('https://softaculous.com/demos/'))
      .map((event) => [event[1], event[2].cta_location])
  );
  expect(events).toEqual([
    ['demo_launch', 'demo_hero'],
    ['demo_launch', 'demo_experience'],
  ]);
});

test('Install Docker card sends docker_click and onward docs link sends docs_click', async ({ page }) => {
  await page.route('https://www.googletagmanager.com/**', (route) => route.abort());
  await page.goto('/install.html', { waitUntil: 'domcontentloaded' });

  const dockerCard = page.locator('a[data-ga-location="install_method"][href*="docker.html"]');
  await expect(dockerCard).toHaveCount(1);
  await dockerCard.evaluate((a) => a.addEventListener('click', (event) => event.preventDefault()));
  await dockerCard.click();

  const installEvents = await page.evaluate(() =>
    window.dataLayer
      .filter((event) => event[0] === 'event' && event[1] === 'docker_click')
      .map((event) => ({
        name: event[1],
        cta_location: event[2]?.cta_location,
        page_path: event[2]?.page_path,
        link_url: event[2]?.link_url,
      }))
  );
  expect(installEvents).toHaveLength(1);
  expect(installEvents[0].cta_location).toBe('install_method');
  expect(installEvents[0].page_path).toBe('/install.html');
  expect(installEvents[0].link_url).toMatch(/\/docker\.html$/);

  await page.goto('/docker.html', { waitUntil: 'domcontentloaded' });
  const docsLink = page.locator('article a[href^="https://docs.churchcrm.io/installation/docker"]').first();
  await expect(docsLink).toBeVisible();
  await docsLink.evaluate((a) => a.addEventListener('click', (event) => event.preventDefault()));
  await docsLink.click();

  const docsEvents = await page.evaluate(() =>
    window.dataLayer
      .filter((event) => event[0] === 'event' && event[1] === 'docs_click')
      .map((event) => ({
        name: event[1],
        cta_location: event[2]?.cta_location,
        page_path: event[2]?.page_path,
        link_url: event[2]?.link_url,
      }))
  );
  expect(docsEvents).toHaveLength(1);
  expect(docsEvents[0].cta_location).toBe('page_content');
  expect(docsEvents[0].page_path).toBe('/docker.html');
  expect(docsEvents[0].link_url).toContain('https://docs.churchcrm.io/installation/docker');
  expect(docsEvents[0].link_url).toContain('utm_source=churchcrm_io');
  expect(docsEvents[0].link_url).toContain('utm_content=page_content');
});

test.describe('link-in-bio landing pages', () => {
  for (const network of ['instagram', 'facebook', 'linkedin', 'x']) {
    test(`/${network}.html tags network on view and CTA clicks`, async ({ page }) => {
      await page.goto(`/${network}.html`, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);

      await page.locator('main a[href*="demo.html"]').first().evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
      await page.locator('main a[href*="demo.html"]').first().click();

      const events = await page.evaluate(() =>
        window.dataLayer.filter((e) => e[0] === 'event').map((e) => ({ name: e[1], ...e[2] }))
      );
      expect(events.find((e) => e.name === 'link_in_bio_view')?.social_network).toBe(network);
      const demo = events.find((e) => e.name === 'demo_click');
      expect(demo?.social_network).toBe(network);
      expect(demo?.cta_location).toBe('link_in_bio');
    });
  }
});

test('church story pages keep their URLs and fit the viewport', { tag: '@responsive' }, async ({ page }) => {
  const paths = [
    '/testimonials.html',
    '/blog/2026-06-10-missouri-church-testimonial.html',
  ];

  for (const path of paths) {
    const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), path).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);

    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
