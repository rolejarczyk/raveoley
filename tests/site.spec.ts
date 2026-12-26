import { expect, test } from '@playwright/test';

test('pinned scroll choreography sequences hero, carousel, centered launch reveal and intake form', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-motion', 'enhanced');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('He mains it.');

  const heroCopy = page.locator('.hero-copy-layer');
  const workLayer = page.locator('#highlights');
  await expect(heroCopy).toHaveCSS('opacity', '1');
  await expect(workLayer).toHaveCSS('opacity', '0');
  await expect(workLayer).toHaveAttribute('aria-hidden', 'true');

  // Scroll through hero -> highlights transition
  const heroWrap = page.locator('.stage-wrap--hero');
  const heroTravel = await heroWrap.evaluate((el) => el.offsetHeight - window.innerHeight);
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(heroTravel * 0.96));

  await expect(workLayer).toHaveCSS('opacity', '1');
  await expect(page.locator('#hero')).toHaveAttribute('aria-hidden', 'true');

  // Carousel navigation works without a visible scrollbar
  const carousel = page.locator('.work-carousel');
  const beforeScroll = await carousel.evaluate((el) => el.scrollLeft);
  await page.getByRole('button', { name: 'Next highlight' }).click();
  await expect
    .poll(() => carousel.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(beforeScroll);

  // Launch -> Squad Up stage: headline remains vertically stationary across reveal & hold
  const launchWrap = page.locator('.stage-wrap--launch');
  const launchGeom = await launchWrap.evaluate((el) => ({
    top: el.offsetTop,
    travel: el.offsetHeight - window.innerHeight,
  }));

  const launchHeadline = page.locator('.launch-headline-slot');
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(launchGeom.top + launchGeom.travel * 0.25));
  await expect(launchHeadline).toHaveCSS('opacity', '1');
  const boxAtReveal = await launchHeadline.boundingBox();

  await page.evaluate((y) => window.scrollTo(0, y), Math.round(launchGeom.top + launchGeom.travel * 0.6));
  const boxAtHold = await launchHeadline.boundingBox();
  expect(boxAtReveal).not.toBeNull();
  expect(boxAtHold).not.toBeNull();
  expect(Math.abs(boxAtReveal!.y - boxAtHold!.y)).toBeLessThanOrEqual(2);
  await expect(page.locator('.pillar-col--3')).toHaveCSS('opacity', '1');
  await expect(page.locator('.spark-canvas')).toHaveCSS('display', 'block');
  await expect(page.locator('.spark-canvas')).toHaveAttribute('data-sparks', 'active');
  await expect(page.locator('.flame-btn .flame-tongue--outer').first()).toHaveCSS(
    'animation-name',
    'tongue-dance-a'
  );

  // Direct anchor or scroll to end reveals Squad Up form cleanly
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(launchGeom.top + launchGeom.travel));
  const intakeLayer = page.locator('#squad-up');
  await expect(intakeLayer).toHaveCSS('opacity', '1');
  await expect(page.locator('#playstyle')).toHaveAttribute('aria-hidden', 'true');

  // Form validation & submission flow
  await page.getByRole('button', { name: 'Build squad brief' }).click();
  await expect(page.getByText('Enter your player handle or tag.')).toBeVisible();

  await page.getByLabel('Player handle').fill('FlankBurner');
  await page.getByLabel('Discord or Embark ID').fill('flank#1234');
  await page.getByLabel('Lobby plan or note').fill('Running Heavy cashout stacks tonight at 8pm EST.');
  await page.getByRole('button', { name: 'Build squad brief' }).click();
  await expect(page.getByText('Locked in, FlankBurner.')).toBeVisible();

  expect(errors).toEqual([]);
});

test('reduced motion and insufficient viewport height return to static normal flow', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-motion', 'static');
  await expect(page.locator('#highlights')).toHaveCSS('opacity', '1');
  await expect(page.locator('#squad-up')).toHaveCSS('opacity', '1');
  await expect(page.locator('.spark-canvas')).toHaveCSS('display', 'none');
  await expect(page.locator('.spark-canvas')).toHaveAttribute('data-sparks', 'reduced');

  // Also test short viewport fallback with normal motion preference
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1280, height: 580 });
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'static');
});

test('interior pages, artwork and narrow mobile viewports work without overflow', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  for (const img of await page.locator('main img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBeTruthy();
  }

  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();

  await page.getByRole('button', { name: 'Toggle navigation' }).click();
  await page.locator('#mobile-nav-drawer').getByRole('link', { name: 'Clips' }).click();
  await expect(page).toHaveURL(/\/clips$/);
  await expect(page).toHaveTitle(/Clips & Highlights/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();

  await page.goto('/about');
  await expect(page).toHaveTitle(/The Legend/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();

  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/contact');
  await expect(page).toHaveTitle(/Squad Up/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();

  expect(errors).toEqual([]);
});

test('Pocket Heavy reacts and the About sticker downloads', async ({ page }) => {
  await page.setViewportSize({width: 375, height: 812});
  await page.goto('/about');
  await expect(page.locator('h1')).toContainText('Yellow headband');
  const mascot = page.locator('.mascot-strip button');
  await mascot.click();
  await expect(mascot).toContainText('Hands off my cashout!');
  await mascot.press('Enter');
  await expect(mascot).toContainText('I called Heavy.');
  const download = page.waitForEvent('download');
  await page.getByText('Get the sticker').click();
  expect((await download).suggestedFilename()).toBe('raveoley-mascot.webp');
});
