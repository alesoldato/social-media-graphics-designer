import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

function failOnBrowserErrors(page: import('@playwright/test').Page) {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', (response) => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  page.on('requestfailed', (request) => errors.push(`${request.failure()?.errorText} ${request.url()}`));
  return errors;
}

for (const width of [1440, 1280, 1024, 768, 390, 360]) {
  test(`full layout, internal links and loaded assets at ${width}px`, async ({ page }) => {
    const errors = failOnBrowserErrors(page);
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/All your marketing.*graphics.*One monthly price\./);
    await expect(page.locator('main section')).toHaveCount(11);
    await expect(page.locator('footer')).toBeVisible();

    const images = page.locator('img:visible:not(details:not([open]) img)');
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0),
        { message: (await image.getAttribute('src')) ?? 'Image loads' }).toBe(true);
    }
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth,
      brokenLinks: [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
        .map((link) => link.hash)
        .filter((hash) => !document.getElementById(hash.slice(1))),
      font: document.fonts.check('500 16px Switzer'),
    }))).toEqual({ width, viewport: width, brokenLinks: [], font: true });
    expect(errors).toEqual([]);
  });
}

test('planning totals and pricing CTAs select the right package', async ({ page }) => {
  await page.goto('./');
  const planning = page.locator('[data-planning-section]');
  const total = planning.getByRole('status');
  const packageSelect = page.getByLabel('Which package are you interested in?');
  const planningCheck = page.getByLabel('Include optional content planning');
  await expect(total).toHaveText('$548');
  for (const [posts, combined] of [[30, 748], [40, 948], [20, 548], [40, 948]]) {
    await planning.getByRole('radio', { name: `${posts} posts` }).check();
    await expect(total).toHaveText(`$${combined}`);
  }
  await planning.getByRole('link', { name: "Let's work together" }).click();
  await expect(packageSelect).toHaveValue('40');
  await expect(planningCheck).toBeChecked();
  const pricing = page.locator('#pricing');
  for (const [posts, price] of [[20, 399], [30, 549], [40, 699]]) {
    const card = pricing.getByRole('article').filter({ has: page.getByRole('heading', { name: `${posts} posts`, exact: true }) });
    await expect(card).toContainText(`$${price}`);
    await card.getByRole('link', { name: 'Contact me' }).click();
    await expect(packageSelect).toHaveValue(String(posts));
    await expect(planningCheck).not.toBeChecked();
  }
  const form = page.locator('[data-contact-form]');
  await expect(form.getByRole('button', { name: "Let's work together" })).toBeDisabled();
  await expect(form).toContainText('Form submission is unavailable');
  await form.getByLabel('Email address').fill('bad-address');
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(false);
  await form.getByLabel('Email address').fill('review@example.com');
  await form.getByLabel('Your name').fill('Review User');
  await form.getByLabel('Tell me a little about your business…').fill('QA only');
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(true);
});

test('keyboard navigation, the project previews, and FAQ disclosure', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  const menu = page.locator('[data-mobile-menu]');
  const toggle = menu.locator('summary');
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('open', '');
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open', '');
  await expect(toggle).toBeFocused();
  await toggle.press('Enter');
  await menu.getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(menu).not.toHaveAttribute('open', '');

  const first = page.getByRole('tab', { name: 'Social media posts' });
  await first.focus();
  await first.press('ArrowDown');
  await expect(page.getByRole('tab', { name: 'Carousels' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel')).toContainText('Educate, inspire');
  await page.getByRole('tab', { name: 'Carousels' }).press('End');
  await expect(page.getByRole('tab', { name: 'Pinterest graphics' })).toBeFocused();

  for (const project of await page.locator('.project_details').all()) {
    await project.locator('summary').press('Enter');
    await expect(project.locator('.project_gallery')).toBeVisible();
    await expect(project.locator('.poster_wrap')).toHaveCount(3);
  }
  await expect(page.locator('.project_details[open]')).toHaveCount(1);

  const faq = page.locator('#faq');
  await expect(faq.locator('details')).toHaveCount(12);
  await faq.getByText('How do carousels work?', { exact: true }).press('Space');
  await expect(faq.getByText(/up to 4, 6 and 8 carousels/)).toBeVisible();
  await faq.getByText('How does payment work?', { exact: true }).press('Enter');
  await expect(faq.getByText(/up to 4, 6 and 8 carousels/)).toBeHidden();
});

test('essential content and disclosure controls work without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await page.goto(baseURL!);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-service-panel]')).toHaveCount(5);
  for (const panel of await page.locator('[data-service-panel]').all()) await expect(panel).toBeVisible();
  await expect(page.locator('.planning_table')).toContainText('$948');
  await page.locator('.header_toggle').click();
  await expect(page.locator('.header_mobile-links')).toBeVisible();
  await page.locator('.header_toggle').click();
  await page.getByText('Do you use AI?', { exact: true }).click();
  await expect(page.getByText('Yes, where appropriate.', { exact: false })).toBeVisible();
  await expect(page.getByRole('button', { name: "Let's work together" })).toBeDisabled();
  await page.close();
});

test('reduced motion, metadata and accessibility', async ({ page, request }) => {
  await page.goto('./');
  await expect(page.locator('h1')).toHaveCSS('opacity', '1');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://alesoldato.github.io/social-media-graphics-designer/');
  const sitemap = await request.get('./sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain('https://alesoldato.github.io/social-media-graphics-designer/');
  expect(await (await request.get('./robots.txt')).text()).toContain('/social-media-graphics-designer/sitemap.xml');
  const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(scan.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
});

test('animated mode settles while navigating and scrolling', async ({ page }) => {
  const errors = failOnBrowserErrors(page);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('./');
  await expect(page.locator('[data-hero-line]').first()).toHaveCSS('opacity', '1');
  await page.getByRole('link', { name: 'See selected work' }).click();
  await expect(page).toHaveURL(/#work$/);
  const title = page.locator('#work-heading');
  await expect(title).toBeInViewport();
  await expect(title.locator('..')).toHaveCSS('opacity', '1');
  expect(errors).toEqual([]);
});
