// Homepage layout and link regression checks. Run against the built local preview.
const { chromium } = require(process.env.AALOPRO_PLAYWRIGHT_PATH || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const base = process.argv[2] || 'http://127.0.0.1:8080/';
const widths = [1440, 1201, 1024, 960, 768, 721, 720, 640, 480, 390, 320];
const output = process.env.AALOPRO_VERIFY_OUTPUT || path.join(root, 'reports/global-homepage-2026-12-01');
(async () => {
 const browser = await chromium.launch({ headless: true, channel: 'chrome' });
 const checks = [], errors = [];
 fs.mkdirSync(output, { recursive: true });
 try {
  for (const width of widths) {
   const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
   page.on('pageerror', error => errors.push({ width, message: error.message }));
   page.on('response', r => { if (r.status() >= 400) errors.push({ width, url: r.url(), status: r.status() }); });
   assert.equal((await page.goto(base)).status(), 200);
   await page.locator('[data-consent-reject]').click();
   await page.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(async i => { i.loading = 'eager'; await i.decode(); })); });
   const state = await page.evaluate(() => {
    const box = e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; };
    return {
     width: innerWidth, documentWidth: document.documentElement.scrollWidth,
     fontLoaded: document.fonts.check('600 18px Manrope'),
     countries: [...document.querySelectorAll('.market-country')].map(e => e.innerText.replace('↗', '').trim()),
     flags: [...document.querySelectorAll('.market-flag img')].map(e => ({ ...box(e), src: e.currentSrc, aspect: e.naturalWidth / e.naturalHeight, fit: getComputedStyle(e).objectFit })),
     marketItems: [...document.querySelectorAll('.market-flags>li')].map(box),
     hero: box(document.querySelector('.global-hero')),
     markets: box(document.querySelector('#markets')),
     mainWords: document.querySelector('main').innerText.trim().split(/\s+/).length,
     contact: document.querySelector('.footer-contact-link').getAttribute('href'),
     productOrder: [...document.querySelectorAll('.showcase-copy h3')].map(e => e.innerText),
     removedFooterText: document.querySelector('footer').innerText.includes('Bangladesh services:')
    };
   });
   assert.equal(state.documentWidth, width, `Horizontal overflow at ${width}`);
   assert.ok(state.fontLoaded);
   assert.deepEqual(state.countries, ['Bangladesh', 'Pakistan', 'Indonesia', 'Vietnam', 'Philippines']);
   assert.ok(Math.abs(state.markets.y - (state.hero.y + state.hero.height)) < 2, 'Markets must follow the hero directly');
   assert.ok(state.flags.every(f => f.src.endsWith('.svg') && f.fit === 'contain'));
   assert.ok(state.flags.every(f => Math.abs(f.height - state.flags[0].height) < 1));
   assert.ok(state.flags.every(f => Math.abs(f.width / f.height - f.aspect) < .02), 'Flag proportions changed');
   const items = state.marketItems;
   if (width > 720) assert.ok(items.every(i => Math.abs(i.y - items[0].y) < 1), 'Desktop flags must share one row');
   else {
    assert.ok(items.slice(0, 3).every(i => Math.abs(i.y - items[0].y) < 1));
    assert.ok(items[3].y > items[0].y && Math.abs(items[3].y - items[4].y) < 1);
    assert.ok(Math.abs((items[3].x + items[4].x + items[4].width) / 2 - width / 2) < 2, 'Second flag row is not centred');
   }
   assert.deepEqual(state.productOrder, ['AaloApp', 'AaloDot']);
   assert.equal(state.removedFooterText, false);
   assert.equal(state.contact, 'mailto:help@aalopro.com');
   const play = new URL(await page.locator('.google-play-link').getAttribute('href'));
   assert.equal(play.hostname, 'play.google.com'); assert.equal(play.searchParams.get('id'), 'com.aalopro.bd.aaloapp');
   await page.getByRole('link', { name: 'Explore AaloDot', exact: true }).click();
   assert.equal(new URL(page.url()).pathname, '/aalodot/');
   await page.goBack();
   if (width <= 960) await page.locator('.menu-toggle').click();
   await page.locator('#navigation a[href="#markets"]').click();
   assert.equal(new URL(page.url()).hash, '#markets');
   if (width <= 960) {
    await page.locator('.menu-toggle').click();
    assert.equal(await page.locator('main').evaluate(e => e.inert), true);
    await page.locator('#navigation a[href="#products"]').click();
    assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
    assert.equal(await page.locator('main').evaluate(e => e.inert), false);
    assert.equal(new URL(page.url()).hash, '#products');
   }
   await page.locator('.market-country[href]').click();
   assert.equal(new URL(page.url()).pathname, '/bangladesh/en/');
   assert.equal(await page.locator('#pilot-locations').count(), 1);
   checks.push(state); await page.close();
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ widths, flagLayoutAndProportions: 'passed', navigationAndContactLinks: 'passed', productAvailabilityLinks: 'passed', overflow: 'none', errors }));
 } finally {
  fs.writeFileSync(path.join(output, 'homepage-checks.json'), JSON.stringify({ date: '2026-12-01', checks, errors }, null, 2) + '\n');
  await browser.close();
 }
})().catch(error => { console.error(error); process.exitCode = 1; });
