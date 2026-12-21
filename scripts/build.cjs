const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const files = [
  'bangladesh/index.html', 'bangladesh/en/index.html', 'bangladesh/bangladesh.css', '_redirects', 'foundation/index.html', 'foundation/foundation.css', 'no-script.css', '_headers',
  'index.html', '404.html', 'aaloapp/index.html', 'aaloapp/apps.css', 'aalodot/index.html', 'lets-ask-buddy/index.html', 'lets-ask-buddy/buddy.css', 'lets-ask-buddy/buddy.js', 'terms/index.html', 'privacy/index.html',
  'styles.css', 'design-system.css', 'homepage.css', 'home-classic.css', 'home-singapore.css', 'product-pages.css', 'legal-pages.css', 'script.js', 'analytics.js', 'analytics-consent.css', 'robots.txt', 'sitemap.xml',
  'assets/brand/aalo-horizontal.svg', 'assets/brand/aalo-vertical.png', 'assets/brand/aalo-share.png', 'assets/bulb.svg', 'assets/favicon.svg', 'assets/flags/singapore.svg',
  'assets/maps/bangladesh-pilot.svg', 'assets/maps/bangladesh-map-source.json', 'assets/maps/LICENSE.txt',
  'assets/icons/bootstrap-icons-LICENSE.txt', 'assets/icons/advantages.svg', 'assets/icons/phosphor-icons-LICENSE.txt',
  'assets/brand/aalopro-gold.png', 'assets/brand/aalopro-footer-yellow.png', 'assets/brand/aalopro-header.png', 'assets/brand/aalopro-header-yellow.png', 'assets/brand/aalopro-header-transparent.png', 'assets/brand/aalodot-logo-transparent.png', 'assets/brand/aaloapp-logo-transparent.png',
  'assets/flags/bangladesh.png', 'assets/flags/pakistan.svg', 'assets/flags/indonesia.svg',
  'assets/flags/vietnam.webp', 'assets/flags/philippines.webp',
  'assets/flags/bangladesh.svg', 'assets/flags/vietnam.svg', 'assets/flags/philippines.svg',
  'assets/fonts/manrope-variable.ttf', 'assets/fonts/Manrope-OFL.txt', 'assets/fonts/nunito-sans.woff2', 'assets/fonts/kalam.woff2',
  'assets/fonts/NunitoSans-OFL.txt', 'assets/fonts/Kalam-OFL.txt',
  'assets/generated/hero-aalo.webp', 'assets/generated/aalodot-aalo.webp', 'assets/generated/aaloapp-phone-aalo.webp',
  'assets/products/aalodot-20261221.png',
  'assets/videos/aalodot-aalo-preview.mp4', 'assets/videos/aalodot-aalo-preview.webp',
  'assets/videos/aaloapp-preview.mp4', 'assets/videos/aaloapp-preview.webp',
  'assets/videos/aalodot-preview.mp4', 'assets/videos/aalodot-preview.webp',
  'assets/products/aaloapp-enhanced-20261201.png', 'assets/products/aalodot-enhanced-20261201.png',
  'assets/products/buddy/icon.webp', 'assets/products/buddy/welcome.webp', 'assets/products/buddy/word.webp', 'assets/products/buddy/practice.webp', 'assets/products/buddy/homepage-artwork.webp', 'assets/products/buddy/homepage-phone.webp',
  'assets/products/aalodot-overview.png', 'assets/products/aaloapp-overview.png',
  'assets/generated/hero.webp', 'assets/generated/impact.webp', 'assets/generated/aalodot.webp', 'assets/generated/aaloapp-phone-transparent.png',
  'assets/reference/rafi.webp', 'assets/reference/ayesha.webp', 'assets/reference/fatima.webp'
];
files.push(...fs.readdirSync(path.join(root, 'assets/responsive')).filter(file => file.endsWith('.webp')).sort().map(file => 'assets/responsive/' + file));
files.push('assets/foundation/reference-optimized.webp', 'assets/fonts/noto-sans-bengali.woff2', 'assets/fonts/noto-sans-bengali-latin.woff2', 'assets/fonts/NotoSansBengali-OFL.txt');
// Validate the inputs before replacing the generated directory.
for (const file of files) {
  if (!fs.statSync(path.join(root, file)).isFile()) throw new Error(`Missing source file: ${file}`);
}
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of files) {
  const destination = path.join(output, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(root, file), destination);
}
console.log(`Built ${files.length} files in dist/`);
