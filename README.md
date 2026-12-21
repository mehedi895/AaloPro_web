# AALO — Education for everyone.

Recovered on 16 October 2026 after the working files were accidentally deleted. The latest layout was reconstructed from this task's edit history, with the surviving original brand images, generated artwork, phone cutout, flags, and Git-backed testimonial portraits. The downloaded Nunito Sans and Kalam fonts and Singapore flag match the original file hashes.

## AaloApp and AaloDot — 21 December 2026 (published)

The product wordmarks use the supplied transparent SVGs. Website colours are black, white and yellow `#FFCE00`. The AaloApp hero places the Aalo Apa illustration on the left on desktop and below the headline and links on mobile.

The two Google Play links are in the listings at `/aaloapp/#editions`. They use the existing app IDs for Aalo Apa: Primary Learning (আলো আপা: প্রাথমিক শিক্ষা) and Miss Aalo: Primary Chinese (阿洛老师：小学华文). The old Singapore page redirects to `/miss-aalo/`, preserving the pilot impact link. The build excludes the retired Buddy icon and artwork.

Published to aalopro.com on `red-snow-e6ee` as `e4f42030-e322-468b-8844-a7bc8ea3b953`. The 118-file build passed local product and homepage checks. All 32 updated public paths returned the expected content. Live checks also covered three redirects, removal of the icon, both app links, and desktop and mobile layouts.

## AALO identity — 21 December 2026 (published)

Use AALO in titles, headings and navigation, and Aalo in paragraphs. Preserve the spelling of AaloApp, AaloDot, Aalo Apa and Miss Aalo. The homepage title is “AALO | Education for everyone.” The header shows the transparent lowercase logo on its own. The footer places “Affordable Alternative Learning Opportunities.” in white below the logo, with both left edges aligned. The homepage explains AALO in About. The existing legal company names, domain, account links and app identifiers stay in place. The supplied vertical mark appears on AaloDot in stills and the preview video. The updated video retains the original audio. Original media is retained separately from the new versions. See asset-manifest.json for provenance.

The build has 125 files. Modern Web Guidance informed the responsive logo sizing and accessible names. Local checks covered nine pages at six widths, homepage navigation at 11 widths, product pages with and without JavaScript, and both videos. All 28 changed paths matched the live build. Browser checks passed at 1440px and 390px. On a cold request, the host can return a full video instead of the requested range. Playback works, but seeking may restart the clip on the first load. See reports/aalo-brand-2026-12-21/ for the checks.

Published on red-snow-e6ee as 356b1a11-0ad5-4732-bed5-f32eb06b2d0a, followed by the footer update 534254a0-558d-4765-bb8c-0fd1786aaa35.

Version `db704746-b1c9-41dd-b1db-82a0d7961dcf` removes the header tagline, updates AALO titles and aligns the white footer text 12px below the logo. Checks covered nine pages at six local widths and two live widths. The live pages and stylesheets matched the build, including the Bangladesh redirect and custom 404. Both country links work with and without JavaScript.

## AaloApp two-app listing — 15 December 2026 (published)

Redesigned `/aaloapp/` around the two available apps: Ask Ms. Aalo for Bangladesh primary students and Let’s Ask Buddy for Singapore primary Chinese. Two responsive cards contain the page’s only Google Play buttons, linking to `com.aalopro.bd.aaloapp` and `com.aalopro.sg.aaloapp`. The hero uses “Explore our apps” to open the listing. Removed the obsolete secondary-app edition and pricing references from this page; updated its metadata, structured data, FAQs and pricing labels for the two apps. Scoped styling is in `aaloapp/apps.css`; the hero headline now uses readable dark text.

The build produces 113 files. Product-page checks passed at 20 route/viewport combinations, including navigation without JavaScript. The redesigned page passed five responsive widths and had zero automated axe violations in its main content at 1440px and 390px. Published to `aalopro.com` on `red-snow-e6ee` as version `011bc003-9523-4166-9c1a-3f54b1cd834a`, replacing `fa1d1384-dd8a-48a8-8cb7-97c1fea03b50`. Live HTML and CSS match the build; desktop/mobile checks confirmed both store destinations, hero navigation and no horizontal overflow. Evidence is in `reports/aaloapp-two-apps-2026-12-15/`, including `live.json`. The secondary Worker was not updated.

## Let’s Ask Buddy and Singapore availability — 15 December 2026 (published)

Added `/lets-ask-buddy/` under the homepage Products section, with official Google Play imagery, primary Chinese learning features, parent FAQs and direct installation links. The page presents the founder’s approximately 200 Singapore pilot users as participation, and easing tuition costs as the product’s goal. It does not claim measured savings or learning gains. The feature copy follows the official listing checked on 15 December; the existing AaloApp Singapore edition now links to Buddy and no longer promises English or maths coverage.

The homepage markets section says “Live in Bangladesh and Singapore”. Both countries have active links and visible live labels; Indonesia, the Philippines, Vietnam and Pakistan remain priority markets, in that order. The hero availability badge is removed, and its primary button is “Explore AaloApp”, linking to `/aaloapp/`. Buddy leads the product section, followed by the existing AaloApp and planned AaloDot cards. The standalone Singapore pilot section above Products has been removed at the founder’s request, and Markets leads directly into Products. The Impact navigation opens the existing Bangladesh impact section. The original broad hero headline is retained, and the homepage avoids corporate-origin positioning at the founder’s request. Existing participation figures are explicitly labelled Bangladesh. Shared English footers, metadata and the sitemap include the new page.

Modern Web Guidance informed the responsive layout. The build produces 113 files. Verification passed at 11 homepage widths and 20 product page/viewport combinations. All 476 local references resolve. The homepage and Buddy page have zero automated axe violations at 390px and 1440px. Buddy’s native FAQs, no-JavaScript discovery and reduced-motion behaviour passed. The refined homepage also passed 11 screen widths, desktop/mobile axe checks and no-JavaScript discovery. Its review evidence is in `reports/singapore-live-2026-12-15/`. Initial Buddy screenshots and reports are in `reports/buddy-singapore-2026-12-15/`; official image provenance is in `assets/products/buddy/sources.json` and `asset-manifest.json`. The scoped copy brief is retained in `founder/marketing.md`.

Published to `https://aalopro.com/` and `https://aalopro.com/lets-ask-buddy/` on the existing `red-snow-e6ee` Worker. The initial release is version `72cc8074-acfb-46a6-8328-134ee6036944`, replacing `21d60146-09ac-43b2-8bc5-9a815b21d931`. All 15 changed pages/assets matched the live responses byte for byte, and live Chrome checks passed at 390px and 1440px, including Impact navigation and Buddy’s Google Play link. The separate `sweet-poetry-0acd` Worker was not updated. Deployment used pinned Wrangler 4.162.0 and the existing configuration with `--keep-vars`, following https://developers.cloudflare.com/workers/wrangler/commands/workers/.

Flag-size follow-up: both Bangladesh and Singapore flags now fill matching frames in the hero availability badge and live-market row. Their artwork is not stretched. The homepage stylesheet URL is versioned to refresh cached styling. The correction passed all 11 responsive widths and was published as version `85538d5a-51dc-400f-a737-c876f84503e0`.

Homepage follow-up: removed the hero availability badge while retaining the markets announcement, changed the primary hero button to “Explore AaloApp” with its `/aaloapp/` destination, and reordered the markets to Bangladesh, Singapore, Indonesia, Philippines, Vietnam and Pakistan. The changes passed the homepage checks at all 11 widths and were published as version `3520b90c-da3d-4222-967e-b602734bdbef`.

Pilot-section follow-up: removed the entire standalone “Let’s Ask Buddy · Singapore pilot” section from the homepage, including its heading, participation figure and benefit columns. The Impact navigation now targets the existing Bangladesh section. The update passed the homepage checks at all 11 widths and was published as version `b960384e-a71b-4279-860c-4c394402351b`.

Buddy copy follow-up: replaced the homepage Buddy card copy with the founder’s supplied “AaloApp for Singapore 🇸🇬” introduction, Chinese-speaking confidence tagline, three paragraphs about learning support, and the participation/offline/primary-student proof line. “Download on Google Play” now links directly to the Singapore app listing. The existing icon and app preview remain. Checks passed at all 11 homepage widths, with desktop/mobile visual review. Published as version `acfb0c2e-1d5a-44d7-994b-8cad58f68a72`; the public homepage matches the built HTML exactly.

Artwork and presentation follow-up: replaced the homepage lesson preview with the founder’s supplied Buddy illustration, preserved its full canvas in an optimized WebP, and removed the Bangladesh participation note and Singapore pilot link. The final desktop layout pairs that illustration with the Chinese word lesson screenshot. It groups the copy and download action more closely, retains the founder’s final two paragraphs verbatim, and shows one illustration in the compact mobile layout. The section is about 27% shorter at 1440px and 52% shorter at 390px than the earlier long card. Modern Web Guidance informed the scoped responsive layout. Homepage checks passed at 11 widths; the component has zero automated axe violations at 1440, 1024, 390 and 320px. Published as version `3890b5fb-33e9-4d46-b83d-c074e812ff86`. Live desktop/mobile checks passed, and the public HTML and versioned stylesheet match the build. Evidence is in `reports/singapore-live-2026-12-15/buddy-two-images-final.json` and `buddy-two-images-live.json`; asset provenance is in `asset-manifest.json`.

Landscape image follow-up: replaced both homepage Buddy previews with the supplied phone image, saved as `assets/products/buddy/homepage-phone.webp`. The original 1672 × 941 canvas is preserved in the optimized asset. Desktop uses a wider 4:3 panel focused on the phone; mobile shows the full landscape image above the unchanged copy. The Google Play action and both supplied paragraphs remain unchanged. Homepage checks passed at 11 widths, image layout checks passed at five widths, and automated axe found zero component violations at 1440 and 390px. Published as version `fe749b9f-9fa2-46e2-936e-8ba0f0f18821`. Live desktop/mobile rendering passed, and the homepage, stylesheet and image match the build. Evidence is in `reports/singapore-live-2026-12-15/buddy-phone-local.json` and `buddy-phone-live.json`.

Download-button follow-up: removed “≈200 pilot users in Singapore” and “Works offline after setup” from the homepage Buddy card. Its Google Play button now aligns with the left edge of the copy at desktop and mobile sizes. Targeted checks passed at 1440, 390 and 320px, including button placement, destination and overflow. Published as version `fa1d1384-dd8a-48a8-8cb7-97c1fea03b50`; live desktop/mobile checks passed and the HTML and stylesheet match the build. Evidence is in `reports/singapore-live-2026-12-15/buddy-download-left-local.json` and `buddy-download-left-live.json`.

## Homepage redesign — 1 December 2026 (published)

The homepage now positions AaloPro as a Singapore based AI education company for the next billion students. It retains the original logo, yellow/black/white palette and Manrope typography. At the founder’s follow-up request, the full-width banner reuses the existing child-with-AaloDot image; app screenshots have been removed. The exact requested headline, short supporting copy and two actions remain.

Immediately below the hero, five local SVG flags show Bangladesh, Pakistan, Indonesia, Vietnam and the Philippines. Bangladesh is the first launch market; the other four are priority markets. The layout is five across on desktop and three plus two centred on mobile. Four concise advantages lead into AaloApp (available on Android in Bangladesh), planned AaloDot, and a single Bangladesh launch section with the retained participation figures, testimonials and pilot timeline. The main content is approximately 320 words; product details and pricing remain on their existing pages.

The five main English pages share Home / Products / Our Markets / Impact / About Us / Contact navigation. The requested Bangladesh-services legal sentence has been removed from their footers. The Singapore company information and origin line remain.

Source changes: `index.html`, new `homepage.css`, `design-system.css`, `script.js`, the shared header/footer in `aaloapp/index.html`, `aalodot/index.html`, `privacy/index.html`, and `terms/index.html`; three new SVG flags and `asset-manifest.json`; `scripts/build.cjs` and the homepage/navigation verification scripts. `dist/` is rebuilt from those sources. The founder approved this version for deployment on 1 December 2026. It is published on both existing Cloudflare targets; no GitHub push was performed in this deployment step.

Serve `dist/` over HTTP to review all routes (for example, `python3 -m http.server 8084 --directory dist`). The local review URL is `http://127.0.0.1:8084/`. Browser checks and desktop/mobile screenshots are retained under `reports/global-homepage-2026-12-01/`. The build has 91 files; there is no separate lint command or dependency installation for this static site. JavaScript syntax and Git whitespace checks are used alongside the browser checks.

Verification: the homepage passed 11 responsive widths (320–1440px), flag proportions and layout, store/country/contact links and menu operation. Shared checks covered 30 page/viewport combinations, with no browser errors, missing assets, duplicate IDs or broken fragments. All 362 local references resolved. Product-page and analytics regression checks passed. The homepage had zero automated axe violations at 390 and 1440px. Existing product-page accessibility findings remain: yellow headline accents on white (1.53:1 contrast) and AaloDot’s nested development-status landmark. The wider axe check deliberately reports a failing result for those unchanged issues. Full evidence and modified-file details: `reports/global-homepage-2026-12-01/review-notes.txt` and `checks.json`.

Publication: production `aalopro.com` (`red-snow-e6ee`) is version `1785e1cc-9c52-444c-ba43-320f341b86ec`; `sweet-poetry-0acd.mehedi-f58.workers.dev` is version `6ec95e11-8f0f-4474-bbe8-b84404b21e1a`. The pinned Wrangler 4.162.0 build and both dry runs passed. Fourteen pages/assets on each live host matched `dist/` byte for byte. Live Chrome checks at 1440 and 390px confirmed the AaloDot hero, five flags, removed footer sentence, no horizontal overflow and no browser errors. Evidence: `live-deployment-checks.json`, `live-visual-checks.json` and `live-hero-*.png` in the review report folder.

## Banner, benefit icons and enhanced product images — 1 December 2026

Removed the top “Built in Singapore for emerging markets” banner line at the founder’s request, and changed the secondary hero action to “Explore AaloDot”. The footer origin line remains. “Meet AaloDot” now uses the same solid black button, white label, arrow, spacing and corner radius as “Explore AaloApp”.

Replaced the four homepage benefit icons with a consistent Phosphor duotone SVG set using brand yellow and black. The icons are sharp vector paths, locally hosted in `assets/icons/advantages.svg`, hidden from screen readers beside their visible headings, and adapt to forced colours. The MIT license is bundled. Modern Web Guidance informed the decorative SVG markup, native link behaviour and inherited colour handling.

Enhanced the supplied AaloApp.png and AaloDot.jpeg with the built-in image editing tool for clearer text, product edges and surface detail. The selected masters retain the 1254 × 1254 source dimensions and composition. They are saved as `assets/products/aaloapp-enhanced-20261201.png` and `assets/products/aalodot-enhanced-20261201.png`; exact prompts and source details are in `assets/products/enhancement-20261201.json`. Original artwork is retained. The homepage and both product pages now use new 480, 800 and 1254px WebP variants at quality 96, with the full-resolution source selected on high-density desktop displays. The homepage AaloDot showcase uses the supplied illustrated product overview.

Validation: the 101-file build and whitespace checks passed. Eleven homepage widths (320–1440px) and fifteen product-page/viewport combinations passed layout, image, navigation and no-JavaScript discovery checks. Both product buttons have matching computed styles. Homepage axe checks reported zero violations at 390 and 1440px. High-density checks confirmed both enhanced 1254px product assets load on the homepage and their respective detail pages. The previously documented product-page accessibility findings are unchanged. Local evidence: `reports/banner-icons-images-2026-12-01/`.

Published after the founder’s approval to `aalopro.com` (`red-snow-e6ee`), version `c3bf3176-8dca-4b60-bc9f-68150ae7e8c4`, and to `sweet-poetry-0acd.mehedi-f58.workers.dev`, version `d6a32d7e-4e5e-482c-9266-155e7c971ef9`. The live homepage was checked at 1440 and 390px: the top line is removed, both exploration links work, the yellow/black icons and enhanced product images are present, and the AaloDot product action has the requested black/white styling. No horizontal overflow or browser errors were observed. This source snapshot includes the global homepage redesign and all subsequent approved refinements.

## Open and build

Serve the project folder over HTTP and open the local preview URL. Keep all extracted files and folders together, including the product and legal page folders and their stylesheets. Website artwork and fonts are local. The source-controlled Google Analytics tag loads only after analytics consent on the production domain. Hosting may inject additional scripts; see the November review below.

Run `node scripts/build.cjs` to build `dist/`. The build validates its input files before replacing that generated folder. No dependency installation is needed to use or build the website.

The GitHub repository includes the website source, assets, build and verification scripts, and the deployable `dist/` folder. ZIP downloads, local screenshots, audit reports and retained founder drafts are excluded from Git. References to `qa/` and `reports/` below describe local verification evidence; these files are available in the local project or source backup. Upload the contents of `dist/` to publish the website on your existing host.

The browser verification script requires Playwright and Chrome. Serve the website locally, then run `node scripts/verify.cjs http://127.0.0.1:8080/`. An existing Playwright installation can be selected with `AALOPRO_PLAYWRIGHT_PATH`.

## Latest requested content

- AaloApp: Primary US$1/month; Secondary US$2/month.
- AaloDot: Primary US$39; Secondary US$49.
- Product subtitle: “Customised Small LLMs. Curriculum Aligned · Voice Activated” on one line, in a consistent font size and colour.
- Impact: 2,000+ Students Activated; 500+ Teachers Onboarded; 7+ MOUs Signed with Schools; ~50,000 Questions Asked, with corresponding icons.
- Teacher testimonial: Ms. Rabeya, Teacher, Dhaka, Bangladesh.
- Parent testimonial: Mrs. Fatima, Parent, Barishal, Bangladesh.
- Supplied AaloPro header/footer logos, transparent AaloApp and AaloDot logos, and transparent AaloApp teacher splash-screen phone mockup.
- Supplied market flag files and rectangular Singapore flag.
- Bold “Built in Singapore for emerging markets.” with 24px of bottom spacing.
- Footer: AALO PRO PTE. LTD. | 10 BUKIT BATOK CRESCENT, #10-05B THE SPIRE, SINGAPORE 658079.
- Get in touch: `help@aalopro.com`. Product cards link to their detail pages.
- Premium gold and charcoal SVG icons in the Why AaloPro, AaloApp, and AaloDot sections.
- The homepage and AaloApp hero download badges link directly to AaloApp BD Primary on Google Play. Explore AaloApp links continue to open the editions page.

## Files and verification

`index.html` contains page content, semantic pricing lists, and SVG icons. `styles.css` contains responsive styling. `script.js` handles navigation and the accessible dialog. `asset-manifest.json` records active asset hashes. `quality-checks.json` records the recovery checks; `qa/` contains screenshots.

Recovery checks covered 1440, 1201, 1024, 721, 640, 480, 390, and 320px widths, image/font loading, anchors, overflow, pricing, artwork clearance, menu operation, dialog operation, and focus restoration.

The website ZIP is the ready-to-use website. The source backup ZIP additionally includes the build/check scripts, documentation, and retained source images. This recovery updates local files only; it does not publish a new hosted version.

## SEO update — 16 October 2026

The main public URL is https://aalopro.com/. The homepage uses the founder’s exact title and description, consistent sharing metadata, a canonical URL, Organization and WebSite JSON-LD, and intrinsic dimensions on all images. The build includes robots.txt and sitemap.xml. See reports/AaloPro-SEO-Audit-2026-10-16.html for live findings and deployment steps. These changes are local and are not yet published.

The founder subsequently deployed that SEO package. A follow-up live check confirmed the new metadata, canonical, structured data, robots.txt and sitemap.xml, plus a permanent HTTP-to-HTTPS redirect. The original audit is retained as a historical snapshot.

## Product detail pages — 16 October 2026

The latest package adds `aaloapp/index.html` and `aalodot/index.html`, styled by `product-pages.css`. Their canonical production URLs are https://aalopro.com/aaloapp/ and https://aalopro.com/aalodot/. Links include `index.html` so the extracted download also works when opened directly from a computer. The existing homepage, navigation, product cards and footers link to the detail pages; the pages link to each other and back to the homepage.

Founder-confirmed product facts:

- AaloApp Bangla Primary: built for the Bangladesh primary school curriculum.
- AaloApp Bangla Secondary: built for the Bangladesh secondary school curriculum.
- AaloApp SG Primary: built for Singapore primary school students, focusing on Chinese, English and maths.
- Public AaloApp store links are still coming soon. Existing primary/secondary pricing is retained.
- AaloDot is in planning, with a target to build it by early 2027. Its US$39/US$49 prices are marked as planned, with no claim that orders or demos are currently available. The homepage links to the AaloDot detail page through its “Explore AaloDot” button.
- Exact grade ranges, supported phone platforms, initial download requirements, and AaloDot's final curriculum and language coverage have not been confirmed. No additional specifications are asserted.

Each detail page includes a unique title and description, canonical and social metadata, Organization/WebSite/WebPage/BreadcrumbList JSON-LD, and a product entity (SoftwareApplication for AaloApp, Product for the planned AaloDot). Pricing remains visible HTML; there are no fabricated ratings, availability claims or purchase offers in structured data. FAQ answers are present in the delivered HTML and expand with native HTML details/summary controls. No JavaScript is required to read the product information or follow product links.

`robots.txt` continues to allow crawlers; the sitemap now lists all five canonical pages, including the legal pages added below. No training permissions or Cloudflare security settings have been changed. This improves discovery and clarity but does not guarantee indexing, inclusion in AI answers, or Google rich results.

Validation: run `node scripts/verify-product-pages.cjs http://127.0.0.1:8080/` with Playwright available. It covers all three pages at 1440, 1024, 768, 390 and 320px, metadata, image loading, overflow, anchors, product-card clearance, menus, FAQs, coming-soon dialogs and navigation with JavaScript disabled. Evidence is in `reports/product-pages-checks.json`, with local Lighthouse reports for each page.

### Uploading this version

The new detail pages are not yet published. The earlier ChatGPT Site is a separate preview with no custom domain attached; this package targets the founder's current aalopro.com hosting.

1. Upload the complete ready-to-use website ZIP to the current host, retaining the `aaloapp/`, `aalodot/`, `terms/`, `privacy/` and `assets/` directories. Keep all three stylesheets, script.js, the updated homepage, robots.txt and sitemap.xml at the website root.
2. Confirm the homepage, both product URLs, https://aalopro.com/terms/ and https://aalopro.com/privacy/ return HTTP 200, and the live sitemap lists all five URLs. Preserve the existing HTTPS and www redirects.
3. Submit the updated sitemap through Google Search Console and Bing Webmaster Tools, and inspect the new URLs' indexing status. These account actions have not been performed here.
4. Check the hosting/CDN logs for legitimate search crawlers. robots.txt permits crawling, but firewall rules can still block it; allow verified crawlers using their providers' published guidance. No firewall configuration has been changed here.

Provider references: [OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Google AI search](https://developers.google.com/search/docs/appearance/ai-features), [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), and [Claude crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

## Legal pages — 16 October 2026

`terms/index.html` and `privacy/index.html` use the founder's supplied drafts, retaining all 33 Terms sections and 24 Privacy sections. Company UEN: 202647042K. Effective and last-updated dates: 16 October 2026. Support and privacy contact: help@aalopro.com.

`legal-pages.css` provides readable desktop and mobile layouts, a collapsible table of contents, links to the student/family explanations and contact sections, and print styling. The pages work without JavaScript. All five footers link to both legal pages using paths compatible with an extracted local download. Each legal page has unique metadata, a canonical URL, Organization/WebSite/WebPage/BreadcrumbList structured data and a sitemap entry.

Editorial changes clarify AaloDot's planning stage and the conditional availability of product features. The Terms distinguish contractual acceptance from privacy consent, and the Privacy Policy describes the present information-and-enquiry website. No app consent workflow, analytics configuration or data-processing backend was changed. See `reports/Legal-Pages-Review-Notes-2026-10-16.txt` for precise changes and review points. The supplied liability cap and indemnity are retained for legal review; no compliance or enforceability certification is made.

Validation: all 249 internal references resolved, all five schemas parsed and all five sitemap entries were present. Original draft paragraphs, headings and list items were checked for preservation after formatting, except for the explicitly updated AaloDot descriptions. Browser checks covered 17 page/viewport combinations, including 320px mobile, all footer links, section navigation, image/font loading, menus, the app placeholder dialog and operation without JavaScript. Both legal pages scored 100 for local Lighthouse accessibility and SEO. Evidence: `reports/legal-pages-checks.json`, `reports/lighthouse-privacy.report.html`, `reports/lighthouse-terms.report.html` and `qa/legal-*.png`.

The legal pages are ready locally and in the download package; they have not been uploaded to aalopro.com. Review the wording against actual operating practices and obtain appropriate legal advice before publishing.

## Product-page brand yellow — 16 October 2026

The AaloApp and AaloDot detail pages now use the existing brand yellow (`#FFCA08`) in headline accents, feature-icon accents, section markers, edition badges, FAQ controls and development indicators. Previous muted gold backgrounds and borders use pale tints of the same yellow. Small text remains charcoal or neutral grey. The supplied artwork and shared homepage/legal-page styles are unchanged.

Verification covered both pages at 1440, 390 and 320px: computed brand colours, image loading, FAQ interaction and horizontal overflow. Desktop and mobile screenshots were visually reviewed. Evidence: `reports/brand-yellow-checks.json` and `qa/brand-yellow-*.png`. Earlier product-page Lighthouse scores predate this colour change. This update is local and included in the latest download package.

The Terms and Conditions and Privacy pages now use the same brand-yellow accents, pale yellow surfaces, contents controls, section-number badges and link underlines. Text remains dark for readability. Legal wording is unchanged. Both pages passed visual and navigation checks at 1440, 390 and 320px, including expanded contents menus. Evidence: `reports/legal-brand-yellow-checks.json`. Earlier legal-page Lighthouse scores predate this colour change.

The homepage also uses brand yellow (`#FFCA08`) for its hero headline, impact icons, feature and benefit badges, testimonial stars, link accents and launch placeholder. Yellow surfaces use tints of that same colour. Changes are scoped with `home-page`; supplied artwork and wording are preserved. Homepage checks passed at 1440, 768, 390 and 320px, including images, anchors, the coming-soon dialog and horizontal overflow. Evidence: `reports/home-brand-yellow-checks.json`. Earlier homepage Lighthouse scores predate this colour change.

## Homepage product-card actions — 16 October 2026

Each product card now has one full-width black button below its primary and secondary prices: Explore AaloApp or Explore AaloDot. The buttons link directly to the relevant local-compatible detail-page URL. The extra Try AaloApp, Discuss AaloDot and secondary text links were removed from the cards. Availability notes and pricing remain, and tablet/mobile card spacing is more compact. Other navigation and launch placeholders remain in their existing locations.

The build, both button destinations, action counts, placement after prices, retained prices and all internal references were checked. The existing file:// preview could not be inspected automatically because the browser URL policy blocked access; no new visual-browser verification is claimed for this edit. Evidence: `reports/product-card-actions-checks.json`.

## Product videos — 16 October 2026

Both detail pages now include a ten-second video beneath the introduction and above the feature list. The AaloApp video features Miss ALO and a phone learning preview; AaloDot is clearly labelled as a concept preview for the planned device. The supplied MP4 files are copied byte-for-byte, retaining original audio and embedded provenance. Lightweight WebP posters are extracted from the actual clips.

The native players provide playback, pause, seeking, volume and fullscreen controls where supported by the browser. Videos use `controls`, `playsinline` and `preload="none"`, with no autoplay, third-party embeds or new tracking. Both use the original 16:9 proportions on desktop and mobile, and have direct MP4 download links. No verified dialogue transcript was supplied, so captions have not been invented; the original soundtrack has not been transcribed or editorially reviewed.

The build and ready-to-upload package include all four media assets in `assets/videos/`. Upload this directory with the updated product HTML and `product-pages.css`. The server should serve MP4 as `video/mp4` and support byte-range requests for efficient seeking. No publishing action was performed.

Verification: both videos played, paused and sought successfully at 1440, 768, 390 and 320px, without horizontal overflow. Posters loaded, video transfers waited until playback, and native controls remain present without JavaScript. All 259 relative references resolved and the five page schemas parsed. Evidence: `reports/product-video-checks.json`; screenshots: `qa/video-*.png`. Run `node scripts/verify-videos.cjs http://127.0.0.1:8080/` against a local server with byte-range support, using `AALOPRO_PLAYWRIGHT_PATH` if required. The original basic Python preview server did not support seeking; final playback checks used a range-capable local server.

## Try AaloApp navigation — 16 October 2026

All seven Try AaloApp controls now use ordinary links to `aaloapp/index.html`, with relative paths adjusted for each page. Button styling is retained, and navigation works without JavaScript, from an extracted local folder and on the live host. The AaloApp FAQ reflects the new behaviour while retaining the app-store availability notice. Link destinations and the rebuilt ZIP were checked; no visual layout changed. This update has not been published.

## AaloDot main image — 16 October 2026

The AaloDot detail-page hero now uses the founder’s supplied `AaloDot.png`, copied without alteration to `assets/products/aalodot-overview.png`. The full square artwork fills its responsive frame with no cropping or cutout shadow. The product’s social metadata and structured-data image use the same asset. The homepage AaloDot artwork and product video are unchanged. The build and download package include the new image.

## AaloApp main image — 16 October 2026

The AaloApp detail-page hero now uses the founder’s supplied `AaloApp.png`, copied without alteration to `assets/products/aaloapp-overview.png`. The full square artwork replaces the cropped phone treatment and fills a responsive frame. Social metadata and the product schema use the same asset. The homepage phone artwork and product video are unchanged. The build and download package include the new image.

## Optional Google Analytics — 16 October 2026

`analytics.js` connects all five pages to the founder-provided GA4 web stream `G-YYPTQER95H`. `analytics-consent.css` styles an accessible, non-modal Accept/Reject panel and the Cookie settings controls in every footer. The complete site remains usable without analytics or JavaScript. Only HTTPS `aalopro.com` and `www.aalopro.com` can load the Google tag; local folders and localhost previews never send analytics.

The Google library is entirely blocked before acceptance and after refusal (basic consent mode). Acceptance grants only analytics storage; advertising storage, ad user data and ad personalisation stay denied, and Google Signals is disabled in the tag. The local consent preference and analytics cookie lifetime are set to 180 days. Rejecting after acceptance disables the property, removes accessible `_ga` and `_ga_YYPTQER95H` cookies and reloads the page to unload the library. Refusal propagates to other tabs. No consent choice is inferred from scrolling or using the website.

Events: one `page_view` per document; `product_click` for product CTA buttons; `contact_click` for mailto links; `video_start`, `video_progress` at 25/50/75% of played time since consent, and `video_complete` at playback end; `video_download` for the supplied MP4 download links. Email clicks are not confirmed enquiries, product clicks are not installations, and video completion does not prove that someone watched every second. Custom event parameters are fixed product/placement labels and numeric playback information, never email contents, student details or learning interactions.

Page-location overrides use the page's canonical URL, and referrer overrides retain only its origin. Before loading the tag after acceptance, the static site's URL query string and unrecognised fragments are removed with history.replaceState. Real section anchors continue to work. This prevents Google's automatic site-search event from collecting arbitrary query values, even if that account setting is enabled. UTM campaign parameters are consequently not retained by this minimal integration; source attribution uses referral origins. Google's account-controlled Enhanced measurement settings are separate from this source code; review the account settings described in `reports/GA4-Setup-2026-10-16.txt`. Backend retention, access permissions and Google product links were not modified through the public Measurement ID.

Privacy Policy section 11 now describes the provider, choices, identifiers, cookie lifetime, withdrawal, processing and limitations. Deployment remains manual: upload the full latest ZIP to the existing host. Verify live collection in the GA4 Realtime report after accepting analytics. A public Measurement ID is not an account credential, and no password or API secret is embedded.

Browser checks use local build files with an intercepted production origin. Google collection requests are fulfilled locally, so verification does not pollute the live property. Run `node scripts/verify-analytics.cjs /path/to/downloaded-gtag.js` with Playwright available. Evidence: `reports/analytics-checks.json`; browser screenshots: `qa/analytics-consent-*.png`. Receiving data in the actual Google Analytics dashboard must be checked after deployment.

## Footer social links — 17 October 2026

The copyright line has been replaced on all five pages with LinkedIn, YouTube, Facebook, Instagram and TikTok links supplied by the founder. The icons use light grey with brand-yellow hover and keyboard-focus states, accessible platform labels and 42px targets. Links open in a new tab with `noopener noreferrer`. The same profile URLs are listed under the Organization structured data. Social links do not load platform scripts or embeds. Icons are from Bootstrap Icons v1.13.1; the MIT license is included at `assets/icons/bootstrap-icons-LICENSE.txt`.

## Yellow header and supplied logo — 6 November 2026

All five page headers use brand yellow (#FFCA08), dark navigation and a black Try AaloApp button. The header uses `assets/brand/aalopro-header-transparent.png`, with a real transparent alpha channel, so no CSS filters or blend modes are needed to hide its background. CSS frames the artwork at the existing responsive sizes. Mobile menus use the same yellow. Organization metadata references the transparent logo; the homepage sharing image retains the supplied yellow-background version in `assets/brand/aalopro-header-yellow.png`. The stylesheet URL is versioned for the 10 November 2026 logo update to avoid stale cached styling.

The matching supplied golden-yellow lowercase footer logo is now used on all five pages. Its original file is retained at `assets/brand/aalopro-footer-yellow.png`; proportional CSS framing removes excess empty space while preserving the full bulb and wordmark.

## Modern Web Guidance and Foundation update — 16 November 2026

- Added `foundation/index.html`, with live Bengali text and photos displayed from the supplied Foundation reference. `foundation/foundation.css` provides desktop and mobile layouts; Bengali fonts are hosted locally with their OFL license. The page links back to the main website and uses `help@aalopro.com` for enquiries. No donation, registration-status or impact claims have been added beyond the supplied reference.
- Only the existing header “Try AaloApp” links now read “AaloPro Foundation” and link to the new page. All other existing buttons and their destinations are preserved at the founder's request.
- The homepage “Brighter Tomorrows.” remains the original brand yellow at the founder's request. Product-page heading accents use a darker tone for contrast.
- Markets heading: “Started in Bangladesh. Expanding across emerging markets in South and South East Asia.”
- Added responsive WebP images with `srcset`/`sizes`, preserving the original artwork and intrinsic dimensions. Original PNGs remain available. `scripts/optimize-images.cjs` is an optional regeneration utility requiring Sharp; normal builds remain dependency-free.
- Reserved space for the non-modal analytics panel and kept keyboard focus above it. Corrected landmark and rating labels. Primary navigation now also works on mobile with JavaScript disabled.
- `_headers` supplies basic MIME, referrer, framing and unused-permission protections. These headers were verified on the live Cloudflare Workers response after deployment.

Run `node scripts/build.cjs` to rebuild `dist/`. Upload the complete contents of `dist/`, including `foundation/`, new fonts, responsive images and `_headers`, to the current hosting. The Foundation canonical URL is `https://aalopro.com/foundation/`; it is included in the sitemap.

Validation: `node scripts/verify-modern-web.cjs http://127.0.0.1:8080/` checks six pages at 320, 390, 768, 1024 and 1440px, keyboard navigation, consent-banner focus, assets, metadata, and navigation without JavaScript. Set `AALOPRO_PLAYWRIGHT_PATH` to an existing Playwright installation and optionally `AALOPRO_AXE_PATH` to `axe.min.js`. The existing analytics test intercepts all collection requests locally. Local evidence is retained under `reports/modern-web-2026-11-16/`.

Hosting follow-up: the live audit observed Cloudflare's injected `beacon.min.js` and `/cdn-cgi/rum` performance requests before a consent choice. This is separate from the Google Analytics code in this repository. Review Web Analytics/Observatory automatic injection in the Cloudflare dashboard if all optional measurement should follow the banner choice. The local package does not change that account setting.

### Cloudflare production deployment — 16 November 2026

The update is published at `https://aalopro.com/`, with the Foundation page at `https://aalopro.com/foundation/`. The existing host is the static-assets Worker `red-snow-e6ee` in Mehedi Account, not Cloudflare Pages. `wrangler.jsonc` records the existing custom domain, workers.dev access, disabled preview URLs, HTML handling and compatibility date (`2026-11-10`). The prior deployment had no Worker code or resource bindings; this remains a static website.

To publish future prepared updates, run `node scripts/build.cjs`, then `pnpm dlx wrangler@4.162.0 deploy --keep-vars`. Authenticate through `wrangler login` if required; credentials are not stored in this repository. The production version for this release is `bc36f591-db21-4c05-adc2-a9dc4e3a343d`; the previous version was `bd61412b-1849-4fbc-a0f2-06c619433d61`.

For live verification, run the modern-web verification script against `https://aalopro.com/`. Set `AALOPRO_VERIFY_OUTPUT` to a separate directory to preserve the local verification evidence.

## Landing-page design refresh — 17 November 2026

Applied the founder-requested `landing-page-design` skill. The skill is installed at `~/.codex/skills/landing-page-design/SKILL.md`, and the preference to use it for future website/UI work is recorded in `~/.codex/AGENTS.md`.

`design-system.css` adds locally hosted Manrope, named typography tokens, consistent spacing, flatter product cards, open benefit/quote layouts, and stronger 18px navigation. The approved full-screen hero, yellow branding, supplied logos and original product facts are retained. The homepage adds a learning walkthrough, benefit statement, six concise FAQs and a closing product link. No download or purchase availability is implied: store links are still coming soon and AaloDot remains planned for early 2027.

`script.js` uses IntersectionObserver for the header state, current section, and optional one-time reveals. The mobile menu expands below the header, traps focus within the navigation while open, keeps background content inert, and supports Escape. Reduced-motion and no-JavaScript experiences keep content visible. `404.html` is a branded recovery page; Workers uses `assets.not_found_handling: "404-page"` to retain a proper HTTP 404 response, following https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/.

The scoped visual brief is in `founder/brand.md`; the Manrope font source and checksums are in `asset-manifest.json`. Original artwork and product copy remain in place. Validation evidence and desktop/mobile previews are under `reports/design-refresh-2026-11-17/` (excluded from deployment).

Published to the existing Cloudflare Worker as version `5b79153e-0fa0-4948-a3c9-c5af3a526f99` on 17 November 2026. Previous production version: `e39ca35f-3e7a-47c8-8334-367b5fb3af31`. Validation: 30 page/viewport checks across six pages; keyboard and no-JavaScript checks; dedicated menu, motion and 404 layout checks at 320, 390, 768, 1024 and 1440px.

Footer refinement, 17 November 2026: moved “Built in Singapore for emerging markets.” and its Singapore flag from the homepage hero to the footer. The sentence appears once, with the original wording. Confirmed no horizontal overflow at 320, 390 and 1440px; screenshots are in `reports/footer-origin-2026-11-17/`.

Footer placement follow-up: the Singapore flag and origin sentence now belong to the logo group, directly beneath the AaloPro logo on all homepage breakpoints. The footer columns align at the top across the shared layout. Checks and screenshots are under `reports/footer-logo-2026-11-17/`.

## Foundation colour and header update — 17 November 2026

The Foundation page now has a yellow header, mint hero, teal statement section, peach/green/lavender programme cards, warm peach story section and dark teal footer. Existing Bengali content and photographs are retained. The header email action is replaced by “Back to AaloPro Main Website”, linking to `../index.html`; the contact-section email remains available. Responsive checks at 320, 390, 768, 1024 and 1440px passed, including text contrast (minimum measured 5.11:1), font loading, anchor destinations, keyboard focus and the return link. No-JavaScript navigation and forced-colour checks also passed. Evidence is in `reports/foundation-colour-2026-11-17/`.

Both Foundation updates are published as Cloudflare version `570b7ca9-6271-4660-9a79-f42e463127f5`; the live HTML and stylesheet were verified after deployment.

Headline refinements, 17 November 2026: the AaloApp and AaloDot hero headlines now pair black text with the exact homepage yellow (`#ffca08`), replacing the darker gold accent at the founder’s explicit request. Their banner backgrounds are unchanged. The homepage markets heading uses the full content width so the sentence fits one line on large screens, retaining natural wrapping on smaller screens.

Published headline updates as Cloudflare version `4ad421b9-f798-4f10-8588-f462a11e8df9`. Verified live stylesheet bytes and page version references. Local checks covered all three pages at 320, 390, 1024, 1280 and 1440px, including exact heading colours, no overflow, and the markets sentence on one line from 1024px.

## Additional Cloudflare deployment — 23 November 2026

The full approved website is also published at https://sweet-poetry-0acd.mehedi-f58.workers.dev using the existing Worker `sweet-poetry-0acd` in Mehedi Account. Version: `885c99c5-ad70-472d-80c9-1f679be73f48`. Its separate configuration is `wrangler.sweet-poetry-0acd.jsonc`, preserving the target's compatibility date, observability settings and public workers.dev access. The `aalopro.com` domain remains attached to `red-snow-e6ee`; its deployment was not changed.

To update this additional target, run `node scripts/build.cjs`, then `pnpm dlx wrangler@4.162.0 deploy --config wrangler.sweet-poetry-0acd.jsonc --keep-vars`. Canonical URLs continue to point to `aalopro.com`.

Validation: deployment dry run passed; all 77 public page and asset files matched the local build byte for byte, including both videos. The branded missing-page response returned HTTP 404 and matched the build; configured response headers were present. Evidence: `reports/deploy-sweet-poetry-0acd-2026-11-23/live-checks.json`.

## AaloDot structured data fix — 25 November 2026

Removed the incomplete AaloDot `Product` object and its `WebPage.mainEntity` reference. AaloDot remains in planning with provisional prices and no ordering or preorder offer, so its page retains `Organization`, `WebSite`, `WebPage` and `BreadcrumbList` structured data. No prices, ratings or availability claims were added. The visible page content is unchanged.

Published to the existing `aalopro.com` Worker `red-snow-e6ee` as version `2f094e53-c1d3-4d75-88be-d624f90e59cc`. Only `/aalodot/index.html` changed in the deployment. The source and `dist/` copies match the live page byte for byte.

Validation: the static build and deployment dry run passed; the JSON-LD parses correctly and has no dangling product reference. Google's live Rich Results Test detected two valid items (Breadcrumbs and Organization) and no invalid Product item: https://search.google.com/test/rich-results/result?id=MfV7tzMwPjCgSqf39uW_Mw . Search Console's historical issue report will update after validation or recrawling. The separate `sweet-poetry-0acd` deployment was not updated by this fix.


## Google Play download badge — 25 November 2026

The homepage and AaloApp hero now feature a Google Play badge linking to [https://play.google.com/store/apps/details?id=com.aalopro.bd.aaloapp](https://play.google.com/store/apps/details?id=com.aalopro.bd.aaloapp). The released app is **AaloApp BD Primary**, identified in the accessible link text. The visible edition caption and homepage Meet AaloDot hero button were removed as requested; the Google Play badge is the sole homepage hero action. The AaloApp page keeps its vertically centered pricing link beside the badge. Internal Explore AaloApp links remain available for learning about the other editions.

Removed the stale app-store coming-soon messages and unused launch dialogs, and updated the AaloApp metadata and download FAQ. The supplied badge was edited with the built-in image tool to remove its white background and preserve the logo, wording and black badge. The transparent PNG source is `assets/brand/google-play-badge.png`; its 600 × 200 WebP delivery asset is `assets/responsive/google-play-badge-600.webp`.

Image-edit prompt: Remove the surrounding white square and excessive whitespace; preserve the Google Play triangle, black rounded rectangle, gray border and exact GET IT ON / Google Play wording; use transparent corners and a closely fitted horizontal canvas. Web delivery preserves alpha and aspect ratio.

Modern Web Guidance: native links handle navigation without JavaScript; meaningful image alt text names the app and store; explicit image dimensions reserve layout space. The badge includes hover, active and keyboard-focus states and respects reduced motion.

Validation: the 80-file static build, JavaScript syntax check and Wrangler dry run passed. JSON-LD and local asset references validated on all five updated pages. Desktop and 320/390 px mobile checks confirmed the simplified homepage hero, no horizontal overflow and 24 px clearance above the mobile hero image. The AaloApp badge and pricing link share a vertical center when side by side; they wrap at narrow widths. Keyboard focus, store navigation and mobile-menu Escape behavior were checked.

Published to `aalopro.com` via the existing `red-snow-e6ee` Worker as version `b8625849-9874-4db9-bea8-1f5c4b56f6c1`. All eight uploaded pages/assets were verified byte for byte against `dist/`, and the live homepage was checked visually.


## AaloPro Bangladesh and language versions — 30 November 2026

Renamed the Foundation page to AaloPro Bangladesh and added the Kishoreganj and Pirojpur pilot: a target of reaching 50,000 parents by June 2027, planned evaluation of children's educational progress, and planned expansion across Bangladesh during July–December 2027. These are future targets, not reported results. Bangladesh services are provided by AALO PRO LTD, incorporated in Bangladesh, with its head office in Banani, Dhaka, and a subsidiary of AALO PRO PTE LTD, Singapore.

The complete English page is at https://aalopro.com/bangladesh/en/ and the Bangla page remains at https://aalopro.com/bangladesh/. Header links throughout the main website and the homepage pilot link open the English version. Both pages include a native Bangla/English language switch with a current-language indicator; switching works with keyboard navigation and does not require JavaScript. Each page has translated metadata and image descriptions, its own canonical URL and reciprocal language alternatives. The sitemap includes both versions. Legacy Foundation page URLs permanently redirect to the Bangla page.

The build includes both language pages and `_redirects`. The production deployment on Worker `red-snow-e6ee` is version `a9863c08-e0c7-4333-b1b7-6192c6e247d2`. The separate `sweet-poetry-0acd` Worker was not changed.

Validation: static builds and deployment dry runs passed; local assets, anchors, language metadata and JSON-LD were checked. Browser checks covered mobile and desktop layouts, English at 320, 390, 768 and 1440px, and keyboard switching in both directions. Live pages matched the published builds, and all three legacy Foundation page URL variants returned HTTP 301 to `/bangladesh/`.


## Bangladesh pilot map and new vision — 30 November 2026

The Bangla and English Bangladesh pages now include a district map identifying Kishoreganj in Dhaka division and Pirojpur in Barishal division. Numbered callouts and a matching text legend distinguish the locations without relying on colour alone. The map uses local SVG geometry, translated labels and screen reader descriptions, and requires no JavaScript or external map service. Legacy Foundation URLs still redirect to the Bangla Bangladesh page.

District boundaries: Bangladesh Bureau of Statistics / OCHA ROAP via [geoBoundaries](https://www.geoboundaries.org/api/current/gbOpen/BGD/ADM2/), dataset `BGD-ADM2-16705992` (2020 boundaries), [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/). Geometry was projected, simplified and coloured for display. The source metadata, license and map are in `assets/maps/`, and attribution is visible beneath the map. Division names were checked against the [Kishoreganj District Judiciary](https://kishoreganj.judiciary.gov.bd/en/menu/page/history-of-district-judiciary) and [Bangladesh Police](https://www.police.gov.bd/en/barisal_range).

The homepage now leads with “A personal AI tutor. For the next billion students.” Its introduction, About section, learning goals, benefits, FAQ and search/social metadata reflect the founder's vision: affordable, offline, adaptive learning in native languages, starting in emerging markets, with a focus on measurable improvement in reading, writing and mathematics. Existing participation figures are identified as reach, and the Bangladesh pilot is described as the planned evaluation of educational impact. Product availability, pricing, the Google Play action and full page hero are retained.

Validation: the 87-file build and publishing dry run passed. Fifteen page/viewport checks covered the homepage and both translations at 320, 390, 768, 1024 and 1440 px, with no horizontal overflow, duplicate IDs or browser errors. Checked map labels, 100 local file references, structured data, all 64 district shapes and the two highlighted districts. Language switching and the map work without JavaScript. Live checks confirmed the seven updated pages/assets on both hosts and both legacy Foundation redirects. Evidence is in `reports/map-and-vision-2026-11-30/`.

Published to `aalopro.com` (`red-snow-e6ee`) as version `666be06b-c840-4db0-85b3-5332e398f5f1`, and to `sweet-poetry-0acd.mehedi-f58.workers.dev` as version `9288219f-df9f-4a3f-87fc-0d8527aa733d`. The latter is now synchronized with the current website, including the earlier Bangladesh language pages and Google Play download updates.

## Classic homepage middle sections — 1 December 2026

Restored the founder-approved pre-Foundation middle layout from the 10 November backup: two product cards with prices and black Explore buttons, the illustrated impact section, four Why AaloPro benefits and testimonial cards. The current header, hero, focus-market strip and footer remain byte-for-byte unchanged in the HTML. Product detail pages, Bangladesh pages, legal pages, analytics and deployment configuration are retained. AaloApp's availability text stays current, and the participation note distinguishes reach from learning outcomes.

`home-classic.css` scopes the earlier styles to `#classic-content`, keeping the current design system outside those sections. The homepage loads this stylesheet after the existing styles. The shared script now treats the animated promise heading as optional; the Contact navigation target sits immediately before the unchanged footer. Build output includes the new stylesheet.

Validation: the 102-file build and Wrangler dry run passed, 240 local references resolved, structured data parsed, and no duplicate IDs were found. Homepage checks passed at 11 widths from 320 to 1440px, including product-card stacking, market-flag layout, product and Google Play destinations, mobile navigation and normal-motion initialization. Header/hero screenshots match the prior version at desktop and mobile sizes. The pre-edit source backup is `AaloPro-Before-Middle-Restore-2026-12-01.zip`; evidence is in `reports/home-middle-restore-2026-12-01/`.

The classic-section restoration was published on `aalopro.com` as Worker version `0d1a15fd-5a6a-44f4-b088-077675a11068` on 1 December 2026.

## Homepage FAQ and offline headline — 3 December 2026

Restored the seven-question homepage FAQ from revision `60e14e9`, below the testimonials, with the existing styling and a new `#faq` anchor. Updated the hero headline to “An offline AI tutor. For the next billion students.” at the founder's request. Apart from the FAQ insertion and this headline, the homepage is identical to the approved classic restoration. All 101 other deployment files are unchanged by these two requests.

Published on `aalopro.com` (`red-snow-e6ee`) as version `21d60146-09ac-43b2-8bc5-9a815b21d931`. The build and pinned Wrangler dry run passed; 13 live HTML/CSS/JS responses matched the build. FAQ checks passed at 320, 390, 768 and 1440px, including visibility without JavaScript. The revised headline passed the same four widths with no automated axe violations or browser errors. The separate `sweet-poetry-0acd` Worker was not updated.

## Modern Web Guidance verification — 3 December 2026

Reviewed the installed GoogleChrome Modern Web Guidance accessibility, performance, privacy, security, HTML, form-factor and image-priority guidance. Browser checks covered seven content pages at five widths (320–1440px), with axe-core at 390 and 1440px. Layout, assets, anchors and tested keyboard interactions passed; the accessibility check intentionally reports the existing yellow-on-white product headline contrast failures (1.53:1, below the 3:1 large-text requirement).

Live Lighthouse mobile lab results: homepage performance 69 and 84 in two runs, AaloApp 94, AaloDot 97. Homepage accessibility scored 100; both product pages scored 96. All three scored 100 for Lighthouse SEO and best practices. These automated scores are not accessibility certification or real-user Core Web Vitals. The main loading opportunity is approximately 2.1 MiB of estimated image savings on the homepage. Further review is needed for video captions/transcripts, generic-element ARIA labels, Cloudflare browser telemetry outside the Google consent control, and stronger CSP/HSTS headers. Audit recommendations were recorded without changing the approved design or consent settings. Full local evidence and the readable report are in `reports/modern-web-audit-2026-12-03/` (excluded from Git and deployment).
