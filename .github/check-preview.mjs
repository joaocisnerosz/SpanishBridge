// These checks run against the checked-out files only. No reservations are submitted.
import { strict as assert } from 'node:assert';
import { chromium } from 'playwright-core';

const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(new URL('../index.html', import.meta.url).href);
    await page.evaluate(() => document.fonts.ready.then(() => true));

    const layout = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      brokenImages: [...document.images].filter(img => !img.naturalWidth).map(img => img.alt),
      missingAnchors: [...document.querySelectorAll('a[href^="#"]')]
        .filter(a => a.hash && !document.getElementById(a.hash.slice(1))).map(a => a.hash),
      imageCount: document.images.length,
      fontLoaded: [...document.fonts].some(f => f.family.includes('Jakarta') && f.status === 'loaded')
    }));
    console.log(width + 'px', layout);
    assert.ok(layout.width <= width, 'The page scrolls horizontally at ' + width + 'px');
    assert.deepEqual(layout.brokenImages, []);
    assert.deepEqual(layout.missingAnchors, []);
    assert.ok(await page.locator('h1').isVisible());

    // Only exercise the three local demonstration controls, never the final booking link.
    const label = page.locator('[data-bind="ctaLabel"]');
    if (await label.count()) {
      const before = await label.textContent();
      for (const group of ['teachers', 'days', 'slots']) {
        const buttons = page.locator('[data-slot="' + group + '"] button');
        await buttons.last().click({ timeout: 5000 });
        assert.equal(await buttons.last().getAttribute('aria-pressed'), 'true');
      }
      assert.notEqual(await label.textContent(), before);
      console.log('Demo selection:', await label.textContent());
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
