// Homepage layout and link regression checks. Run against the built local preview.
const { chromium } = require(process.env.AALOPRO_PLAYWRIGHT_PATH || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const base = process.argv[2] || 'http://127.0.0.1:8080/';
const widths = [1440, 1201, 1024, 960, 768, 721, 720, 640, 480, 390, 320];
const output = process.env.AALOPRO_VERIFY_OUTPUT || path.join(root, 'reports/home-middle-restore-2026-12-01');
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
     fontLoaded: document.fonts.check('600 18px Manrope') && document.fonts.check('900 34px Nunito'),
     countries: [...document.querySelectorAll('.market-name')].map(e => e.innerText.replace('↗', '').trim()),
     liveMarkets: [...document.querySelectorAll('.market-country:has(.is-live) .market-name')].map(e => e.innerText.replace('↗', '').trim()),
     heroLiveCount: document.querySelectorAll('.hero-live').length,
     marketsHeading: document.querySelector('#markets-title')?.innerText,
     singaporeLink: document.querySelector('.home-sg .button')?.getAttribute('href'),
     heroProductLink: document.querySelector('.hero-actions .button-yellow')?.getAttribute('href'),
     heroProductLabel: document.querySelector('.hero-actions .button-yellow')?.innerText.trim(),
     singaporeImpactCount: document.querySelectorAll('.singapore-impact').length,
     impactHeading: document.querySelector('#impact h2')?.textContent,
     products: box(document.querySelector('#products')),
     singaporeProduct: box(document.querySelector('.home-sg')),
     flags: [...document.querySelectorAll('.market-flag img')].map(e => ({ ...box(e), src: e.currentSrc, aspect: e.naturalWidth / e.naturalHeight, fit: getComputedStyle(e).objectFit })),
     marketItems: [...document.querySelectorAll('.market-flags>li')].map(box),
     hero: box(document.querySelector('.global-hero')),
     markets: box(document.querySelector('#markets')),
     mainWords: document.querySelector('main').innerText.trim().split(/\s+/).length,
     contact: document.querySelector('.footer-contact-link').getAttribute('href'),
     productOrder: [...document.querySelectorAll('#classic-content .product-card')].map(e => e.id),
     productCards: [...document.querySelectorAll('#classic-content .product-card')].map(box),
     productButtons: [...document.querySelectorAll('#classic-content .product-purchase .button')].map(e => e.innerText.trim()),
     benefits: document.querySelectorAll('#classic-content .why-grid article').length,
     testimonials: document.querySelectorAll('#classic-content .testimonial').length,
     stats: document.querySelectorAll('#classic-content .stat').length,
     appAvailability: document.querySelector('.app-card .product-availability').textContent,
     appMarkets: [...document.querySelectorAll('.app-markets li')].map(item => item.textContent),
     removedFooterText: document.querySelector('footer').innerText.includes('Bangladesh services:')
    };
   });
   assert.equal(state.documentWidth, width, `Horizontal overflow at ${width}`);
   assert.ok(state.fontLoaded);
   assert.deepEqual(state.countries, ['Bangladesh', 'Singapore', 'Indonesia', 'Philippines', 'Vietnam', 'Pakistan']);
   assert.deepEqual(state.liveMarkets, ['Bangladesh', 'Singapore']);
   assert.equal(state.heroLiveCount, 0);
   assert.equal(state.marketsHeading, 'Live in Bangladesh and Singapore');
   assert.equal(state.singaporeLink, 'https://play.google.com/store/apps/details?id=com.aalopro.sg.aaloapp');
   assert.equal(state.heroProductLink, '/aaloapp/');
   assert.equal(state.heroProductLabel, 'Explore AaloApp');
   assert.equal(state.singaporeImpactCount, 0);
   assert.match(state.impactHeading, /Our learning journey.*in Bangladesh/);
   assert.ok(Math.abs(state.markets.y - (state.hero.y + state.hero.height)) < 2, 'Markets must follow the hero directly');
   assert.ok(state.flags.every(f => f.src.endsWith('.svg')));
   assert.ok(state.flags.slice(0, 2).every(f => f.fit === 'cover' && Math.abs(f.width / f.height - 1.5) < .02), 'Live-country flags must fill equal frames');
   assert.ok(state.flags.every(f => Math.abs(f.height - state.flags[0].height) < 1));
   assert.ok(state.flags.slice(2).every(f => f.fit === 'contain' && Math.abs(f.width / f.height - f.aspect) < .02), 'Priority-market flag proportions changed');
   const items = state.marketItems;
   if (width > 960) assert.ok(items.every(i => Math.abs(i.y - items[0].y) < 1), 'Desktop flags must share one row');
   else {
    assert.ok(items.slice(0, 3).every(i => Math.abs(i.y - items[0].y) < 1));
    assert.ok(items[3].y > items[0].y && items.slice(3).every(i => Math.abs(i.y - items[3].y) < 1));
    assert.ok(Math.abs((items[3].x + items[5].x + items[5].width) / 2 - width / 2) < 2, 'Second flag row is not centred');
   }
   assert.deepEqual(state.productOrder, ['aaloapp', 'aalodot']);
   assert.ok(state.singaporeProduct.y + state.singaporeProduct.height <= state.productCards[0].y, 'Miss Aalo must lead the product section without overlap');
   assert.deepEqual(state.productButtons, ['Explore AaloApp', 'Explore AaloDot']);
   assert.equal(state.benefits, 4); assert.equal(state.testimonials, 3); assert.equal(state.stats, 4);
   assert.equal(state.appAvailability, 'Available on Android · Price starting from US$4 per month');
   assert.deepEqual(state.appMarkets, state.liveMarkets);
   if (width > 720) assert.ok(Math.abs(state.productCards[0].y - state.productCards[1].y) < 1, 'Desktop product cards must sit side by side');
   else assert.ok(state.productCards[1].y >= state.productCards[0].y + state.productCards[0].height, 'Mobile product cards must stack without overlap');
   assert.equal(state.removedFooterText, false);
   assert.equal(state.contact, 'mailto:help@aalopro.com');
   await page.locator('.hero-actions .button-yellow').click();
   assert.equal(new URL(page.url()).pathname, '/aaloapp/');
   await page.goBack();
   await page.locator('#classic-content .app-card .button').click();
   const play = new URL(await page.locator('#aalo-apa .app-choice-actions a').getAttribute('href'));
   assert.equal(play.hostname, 'play.google.com'); assert.equal(play.searchParams.get('id'), 'com.aalopro.bd.aaloapp');
   await page.goBack();
   await page.locator('.global-hero').getByRole('link', { name: 'Explore AaloDot', exact: true }).click();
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
   await page.locator('.market-country[href="/miss-aalo/"]').click();
   assert.equal(new URL(page.url()).pathname, '/miss-aalo/');
   assert.equal(new URL(await page.locator('.sg-primary-action').getAttribute('href')).searchParams.get('id'), 'com.aalopro.sg.aaloapp');
   await page.goBack();
   await page.locator('.market-country[href="/bangladesh/en/"]').click();
   assert.equal(new URL(page.url()).pathname, '/bangladesh/en/');
   assert.equal(await page.locator('#pilot-locations').count(), 1);
   checks.push(state); await page.close();
  }
  // A restored page has no animated promise heading. Normal-motion navigation
  // must still initialize without a null-element error.
  const animated = await browser.newPage({ viewport: { width: 390, height: 900 } });
  animated.on('pageerror', error => errors.push({ mode: 'normal-motion', message: error.message }));
  await animated.goto(base, { waitUntil: 'networkidle' });
  await animated.locator('[data-consent-reject]').click();
  await animated.locator('.menu-toggle').click();
  await animated.keyboard.press('Escape');
  assert.equal(await animated.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
  assert.equal(await animated.locator('main').evaluate(e => e.inert), false);
  await animated.close();
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ widths, flagLayoutAndProportions: 'passed', navigationAndContactLinks: 'passed', productAvailabilityLinks: 'passed', overflow: 'none', errors }));
 } finally {
  fs.writeFileSync(path.join(output, 'homepage-checks.json'), JSON.stringify({ date: new Date().toISOString().slice(0, 10), checks, errors }, null, 2) + '\n');
  await browser.close();
 }
})().catch(error => { console.error(error); process.exitCode = 1; });
