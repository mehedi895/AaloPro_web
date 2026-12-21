const { chromium } = require(process.env.AALOPRO_PLAYWRIGHT_PATH || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const base = process.argv[2] || 'http://127.0.0.1:8080/';
const routes = ['', 'aaloapp/', 'aalodot/', 'miss-aalo/'];

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const results = [], errors = [];
  fs.mkdirSync(path.join(root, 'qa'), { recursive: true });
  try {
    for (const route of routes) {
      for (const width of [1440, 1024, 768, 390, 320]) {
        const page = await browser.newPage({ viewport: { width, height: 960 }, reducedMotion: 'reduce' });
        page.on('pageerror', error => errors.push({ route, width, message: error.message }));
        page.on('response', response => { if (response.status() >= 400) errors.push({ route, url: response.url(), status: response.status() }); });
        assert.equal((await page.goto(new URL(route, base).href)).status(), 200);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all([...document.images].map(async image => { image.loading = 'eager'; await image.decode().catch(() => {}); }));
        });
        const result = await page.evaluate(() => ({
          width: innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          h1Count: document.querySelectorAll('h1').length,
          canonical: document.querySelector('link[rel=canonical]')?.href,
          description: document.querySelector('meta[name=description]')?.content,
          missingImages: [...document.images].filter(i => !i.naturalWidth || !i.hasAttribute('alt') || !i.hasAttribute('width') || !i.hasAttribute('height')).map(i => i.src),
          missingFragments: [...document.querySelectorAll('a[href^="#"],use[href^="#"]')].map(a => a.getAttribute('href')).filter(h => h.length > 1 && !document.getElementById(h.slice(1))),
          duplicateIds: [...document.querySelectorAll('[id]')].map(e => e.id).filter((id, i, ids) => ids.indexOf(id) !== i),
          schemaTypes: JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'].map(x => x['@type']),
          cards: [...document.querySelectorAll('.product-card')].map(card => {
            const purchase = card.querySelector('.product-purchase').getBoundingClientRect();
            const art = card.querySelector('.app-preview,.dot-image').getBoundingClientRect();
            const features = card.querySelector('.feature-list').getBoundingClientRect();
            return { artworkClearance: purchase.top - art.bottom, featureClearance: purchase.top - features.bottom, purchaseFits: purchase.bottom <= card.getBoundingClientRect().bottom };
          })
        }));
        assert.equal(result.documentWidth, width, JSON.stringify({ route, ...result }));
        assert.equal(result.h1Count, 1);
        assert.equal(result.canonical, 'https://aalopro.com/' + route);
        assert.ok(result.description);
        assert.deepEqual(result.missingImages, []);
        assert.deepEqual(result.missingFragments, []);
        assert.deepEqual(result.duplicateIds, []);
        assert.ok(result.cards.every(c => c.artworkClearance > 0 && c.featureClearance > 0 && c.purchaseFits), JSON.stringify(result.cards));
        if (route) {
          assert.ok(result.schemaTypes.includes('BreadcrumbList'));
          if (route === 'aaloapp/' || route === 'aalodot/') {
            const isApp = route === 'aaloapp/';
            const product = page.locator('.detail-art-stage img');
            assert.match(await product.getAttribute('src'), isApp ? /aalo-apa-primary-learning\.webp$/ : /aalodot-aalo\.webp$/);
            const art = await product.boundingBox();
            const copy = await page.locator('.detail-hero-copy').boundingBox();
            assert.ok(width > 760 ? art.x + art.width <= copy.x : art.y >= copy.y + copy.height, route + ' hero order');
            const accent = page.locator('.detail-hero h1 mark');
            assert.equal(await accent.innerText(), isApp ? 'On your phone.' : 'Big questions.');
            assert.equal(await page.locator('.detail-hero h1').evaluate(el => getComputedStyle(el).color), 'rgb(0, 0, 0)');
            assert.deepEqual(await accent.evaluate(el => {
              const style = getComputedStyle(el);
              return [style.color, style.backgroundColor, el.clientHeight < 2 * parseFloat(style.lineHeight)];
            }), ['rgb(255, 206, 0)', 'rgba(0, 0, 0, 0)', true]);
          }
          if (route === 'aaloapp/') {
            assert.deepEqual(await page.locator('#pricing .detail-price-value').allTextContents(), ['BDT 499/month', 'SGD 9.99/month', 'IDR 95,000/month']);
            assert.deepEqual(await page.locator('.app-choice-status').allTextContents(), ['Available now', 'Available now', 'Planned']);
            assert.equal(await page.locator('#ibu-aalo .button').getAttribute('href'), '#ibu-aalo-price');
            assert.match(await page.locator('#ibu-aalo-price').innerText(), /Planned price for Indonesia/);
            for (const selector of ['.app-choice h3', '.detail-price h3']) {
              assert.deepEqual(await page.locator(selector).allTextContents(), ['Aalo Apa: Primary Learning 🇧🇩', 'Miss Aalo: Primary Chinese 🇸🇬', 'Ibu Aalo: Primary Learning 🇮🇩']);
            }
            for (const selector of ['.app-choice-audience', '.app-price-local']) {
              assert.deepEqual(await page.locator(selector).allTextContents(), ['আলো আপা: প্রাথমিক শিক্ষা', '阿洛老师：小学华文', 'Belajar untuk Anak SD']);
            }
            assert.equal(await page.locator('.detail-hero a[href*="play.google.com"]').count(), 0);
            assert.equal(await page.locator('a[href*="play.google.com"]').count(), 2);
            const downloads = await page.locator('.app-choice-actions a[href*="play.google.com"]').evaluateAll(links => links.map(a => new URL(a.href).searchParams.get('id')));
            assert.deepEqual(downloads, ['com.aalopro.bd.aaloapp', 'com.aalopro.sg.aaloapp']);
            assert.equal(/secondary/i.test(await page.locator('main').textContent()), false);
            assert.equal(await page.locator('.detail-hero a[href="#editions"]').count(), 1);
          }
          if (route === 'miss-aalo/') {
            assert.match(await page.locator('.sg-hero-art img').getAttribute('src'), /miss-aalo-primary-chinese\.webp$/);
            const install = new URL(await page.locator('.sg-primary-action').getAttribute('href'));
            assert.equal(install.hostname, 'play.google.com');
            assert.equal(install.searchParams.get('id'), 'com.aalopro.sg.aaloapp');
            assert.match(await page.locator('.sg-pilot').innerText(), /≈200/);
            assert.match(await page.locator('.sg-impact-note').innerText(), /have not yet been measured/);
          }
          const questions = page.locator('.faq-list details');
          for (let i = 0; i < await questions.count(); i++) {
            await questions.nth(i).locator('summary').click();
            assert.equal(await questions.nth(i).evaluate(e => e.open), true);
            assert.ok(await questions.nth(i).locator('.faq-answer').isVisible());
            await questions.nth(i).locator('summary').click();
          }
        }
        for (const trigger of await page.locator('[data-app-open]').all()) {
          if (!await trigger.isVisible()) continue;
          await trigger.click();
          assert.equal(await page.locator('.app-dialog').evaluate(d => d.open), true);
          await page.keyboard.press('Escape');
          assert.equal(await trigger.evaluate(e => document.activeElement === e), true);
        }
        if (width <= 960) {
          await page.locator('.menu-toggle').click();
          assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'true');
          await page.keyboard.press('Escape');
          assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'), 'false');
          assert.equal(await page.locator('.menu-toggle').evaluate(e => document.activeElement === e), true);
        }
        await page.evaluate(() => scrollTo(0, 0));
        if ([1440, 390].includes(width)) await page.screenshot({ path: path.join(root, 'qa', `products-${route.replace('/', '') || 'home'}-${width}.png`), fullPage: true });
        results.push({ route, ...result, interactions: 'passed' });
        await page.close();
      }
    }
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(base);
    await page.getByRole('link', { name: 'Explore AaloApp', exact: false }).first().click();
    assert.ok(page.url().includes('/aaloapp/'));
    assert.ok((await page.locator('main').textContent()).includes('Aalo Apa: Primary Learning'));
    assert.ok((await page.locator('main').textContent()).includes('Miss Aalo: Primary Chinese'));
    await page.getByRole('link', { name: 'Explore AaloDot', exact: false }).click();
    assert.ok(page.url().includes('/aalodot/'));
    assert.ok((await page.locator('main').textContent()).includes('planning stage'));
    await page.locator('.faq-list summary').first().click();
    assert.equal(await page.locator('.faq-list details').first().evaluate(e => e.open), true);
    await page.locator('.breadcrumbs a').click();
    assert.ok((await page.locator('h1').textContent()).includes('An offline AI tutor.'));
    await context.close();
    assert.deepEqual(errors, []);
    fs.writeFileSync(path.join(root, 'reports', 'product-pages-checks.json'), JSON.stringify({ date: new Date().toISOString().slice(0, 10), results, noJavaScriptDiscovery: 'passed', errors }, null, 2) + '\n');
    console.log(JSON.stringify({ routes, widths: [1440, 1024, 768, 390, 320], layout: 'passed', imagesAndMetadata: 'passed', interactions: 'passed', noJavaScriptDiscovery: 'passed' }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
