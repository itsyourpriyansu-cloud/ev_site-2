# Site audit: inner pages, product pages and shared areas

**Date:** 2026-11-30 · **Scope:** every route `node build.mjs` writes (`/chargers/`, the three product pages, `/solutions/`, `/partners/`, `/about/`, `/contact/`, `/privacy/`, `/terms/`, `404.html`), the shared shell (header, footer, quote dialog), and the homepage where it shares content or images.

**Legend:** ✅ fine · 🔧 fixed in this pass · 🟠 needs an owner decision · 🔴 must be fixed before launch · 🧪 needs the client's engineering team

---

## 1. Summary

**Done in this pass**
- The three images from [`chargers-page-images.md`](chargers-page-images.md) are live:
  - **CH-1:** the portrait hero X-ray on /chargers/.
  - **CH-2:** the deployment cutaway, re-centred.
  - **CH-3:** the matched X-ray set. It also feeds the homepage picker, /chargers/, /partners/ and the three product pages.
- The product-page anatomy pins were re-measured for each model. The new X-rays frame each cabinet differently, so the old shared pin set landed on the wrong parts.
- Nine smaller corrections (listed in §6). Each one was rebuilt and checked in a browser.

**Verified:** all 12 routes at 1440 px and 390 px (390 px is a real phone viewport through Chrome DevTools emulation):
- No horizontal overflow and no broken images.
- No console errors and no failed requests.
- One `<h1>` per page.
- No dead internal links or `#anchors`.

**Before launch (🔴), in order:**
1. **The quote form sends nothing.** `script.js` mocks the submit and shows "Enquiry received". Every lead is lost and the visitor is told otherwise. Wire it to the lead endpoint, or hide the form until that exists.
2. ~~**The homepage 3D tour uses a competitor's product.**~~ 🔧 Fixed 2026-12-02: the Plugzmart Eclipz 240 GLB is gone. The tour now loads `assets/3d/neo.glb`, Envizon's own cabinet with the Envizon EV logo, built by `tools/build-neo-glb.py`. Rebuilt 2026-12-03 as the charcoal-and-lime 360 kW cabinet from the product render (`assets/img/products/neo-360.webp`); the 15 pins and 6 camera stops in `#inside` moved onto the new geometry.
3. **Privacy and Terms are placeholders** (`PAGE_PENDING`). The quote form asks for consent "per our Privacy Policy", so the policy has to exist before the form collects data.
4. **Car-maker logos on the homepage** ("Built for the CCS2 electric cars on Indian roads": Tata, MG, Mahindra, Hyundai, Kia, BMW and others). Using their marks needs permission, or a switch to text names. The section also implies tested compatibility, so confirm that claim.
5. **Launch switches:**
   - Drop `<meta name="robots" content="noindex, nofollow">` from `index.html`.
   - Build with `SITE_URL=https://<domain> node build.mjs`, so canonical URLs, `og:url`, absolute `og:image` and breadcrumb JSON-LD are written.

---

## 2. The /chargers/ images (CH-1, CH-2, CH-3)

> **Superseded 2026-12-02:** CH-1, CH-3 and the X-ray anatomy pins were replaced site-wide by the picker renders. See [`homepage-chargers-images.md` §6](homepage-chargers-images.md#6-site-wide-rollout-2026-12-02). The table below is the record of the earlier pass.

| Brief item | Delivered file | Checked against the brief | Wiring |
|---|---|---|---|
| CH-1 hero | `assets/img/tech/neo-xray-hero-portrait.webp` | 1240×2000 ✅. Edges #0D1E18, within ±2 of #0D1E17 ✅. Content margins: left 16%, right 16%, top 10%, bottom 7% ✅. Two holsters, e-stop on a yellow ring, shield bezel, steel plinth ✅. The QR square is part of the NEO look (prompt doc A1) ✅ | 🔧 `pages.json` hero image, `build.mjs` width/height 1240×2000, `style.css` `object-position: 50% 50%`. Also 🔧 a top/bottom fade added to the window's mask: the image's flat colour was showing as a faint box against the hero's noise and floor glow |
| CH-2 cutaway | `assets/img/deployment-cutaway-v2.webp` | 1600×1000 ✅. Flat #0E1C17, no seam ✅. Two cabinets with two holsters each ✅. ❌ The subject sat left of centre (14% margin left, 23% right) at 63% of the width, against 70–75% | 🔧 Re-centred and scaled to 72% width (14% margins each side). It was a crop of the flat background, so nothing was redrawn. The delivered file is kept as `deployment-cutaway-v2.old.webp`. `shared.capabilities` now points at it, with a new alt text that describes it |
| CH-3 X-ray set | `assets/img/tech/neo-{60-120,180-240,360}-xray.webp` | 1020×2000 each ✅. Edges #0C1D17 ✅. Plinth bottoms on rows 1907, 1908 and 1909 (target 1900, aligned within 2 px) ✅. One camera, and module rows step up by model ✅ | 🔧 The v2 files were renamed over the originals. The originals are kept as `*-xray.old.webp`. `build.mjs` builds the path from the product slug, so it needed no change |
| Product anatomy pins | n/a | The old shared pin set landed on the bezel instead of the screen, and on the screen's bottom edge instead of the RFID mark | 🔧 `build.mjs` now has a `PINS` table with one row per model. The build fails if a model has no row. **If an X-ray is ever replaced, re-measure its row.** |

**Where the new files appear:**
- /chargers/: hero and range cards.
- /partners/: range cards.
- The homepage picker: `index.html` uses the same file names.
- Each product page's overview figure.

---

## 3. 🧪 For the client's engineering team

The X-ray internals in CH-1 and CH-3 are **illustrative**: they were drawn from the public datasheet. Please check these against the real cabinets before the site goes public:

1. **Power-module rack:** the 60/120 render shows 4 slots (2 filled at base), the 180/240 shows 6, and the 360 shows a fuller rack. How many modules does the 360 kW really use, and of what size? The compare table now reads "On request" for it, because the datasheet gives no figure.
2. **Cabinet height:** all three spec tables say **1100 × 2000 × 850 mm**. The brochure renders, and so the new X-rays, draw the cabinets at increasing heights (60/120 shortest, 360 tallest). Which is right? If the renders are right, the dimensions row and the overview line "One floor-standing cabinet, 1100 × 2000 × 850 mm" (in `build.mjs`) must change for each model. This repeats brochure question 3.
3. **Internal layout:**
   - Roof fans with air leaving through the top, and air entering through the lower right-side louvres.
   - A controller board with an antenna at the top.
   - Two separate DC output paths with contactors.
   - AC input switchgear at the bottom.
   - Orange HV cabling.

   If the real airflow or layout differs, the renders should be corrected.
4. **Current per gun on the 180/240:** "200 A / 250 A / 375 A". Which configuration gets which value? (Brochure question 4.)
5. **QR start:** the brochure's page 5 lists QR authentication, but the spec sheet doesn't. The anatomy text says "scan the panel QR code". Confirm it applies to the NEO. (Brochure question 8.)
6. **30 kW:** the homepage "Why" block says "30 kW to 360 kW, one platform", while every other page says 60–360 kW. Is a single-module 30 kW unit sold? (Brochure question 1.)

---

## 4. Page by page

### /chargers/

| Section | Status | Notes |
|---|---|---|
| Hero (copy, facts, X-ray) | 🔧 | CH-1 is live and the visible box is fixed (above). Checked at 1920, 1440, 1280 and 390 px |
| Power ladder "Pick a power level." | 🟠 | The intro says "Five power levels" and shows 60, 120, 240, 360 and 480 kW. **180 kW is a real configuration but isn't on the ladder.** Either add a 180 kW item (it links to `/chargers/neo-180-240/`) and change the copy to "Six", or keep the brochure's five and leave it |
| NEO Smart Series cards | 🔧 | CH-3 is live. The cabinets now render at consistent, matched scale |
| "Matched to where vehicles stop" (`by-site`) | ✅ | Hidden on purpose (`BLOCKED`, UX pass 2026-11-29). Its images stay on disk |
| Compare table | 🔧 | The 360 kW "Power modules" cell said "n/a", which reads as "has no modules". It now says "On request" (§3, point 1) |
| Connected. Compatible. Controlled. | 🔧 | "OCPP 1.6 communication" now reads "OCPP 1.6J", like the rest of the site |
| One technology. Multiple applications. | ✅ | All five links resolve to /solutions/ anchors |
| Hardware backed by deployment | 🔧 | CH-2 is live, centred and with new alt text |
| Footer CTA | ✅ | "Not sure which charger fits?" with a site-assessment preset |

### Product pages (`/chargers/neo-60-120/`, `/neo-180-240/`, `/neo-360/`, one template)

| Section | Status | Notes |
|---|---|---|
| Hero (title, line, stats, CTAs) | 🔧 | The 360's fourth stat label said "Ingress". It now says "Ingress protection", like the other two models |
| Sub-nav | ✅ | Scroll-spy works, and every anchor exists |
| Overview / anatomy | 🔧 | The new X-ray and per-model pins are live. Pins checked on all three at 1440 and 390 px. 🧪 The "1100 × 2000 × 850 mm" line depends on §3, point 2 |
| Key features | 🟠 | On the 360, the "OCPP 1.6J" card uses the gun close-up (`detail-guns.webp`). On the 60/120 the same card uses the interface close-up. The 360 lacks a load-switching card, so the gun image was reused. Swap the images or add a matching one |
| Power and output | ✅ | The module rack diagram comes from `modules` data. The 360 has no `modules` data, so it shows the four figures only, which is correct |
| How it's built (exploded view) | ✅ | Separate phone and desktop images through `<picture>` |
| Specifications | ✅ | Six groups with in-page navigation. The footnote uses neutral wording (brochure question 5) |
| Electrical protection | ✅ | Nine protections, matching the spec row |
| Applications | ✅ | Cards link to /solutions/ segments. The "Transport terminals" icon (`site`) maps to `#industrial` |
| The range | ✅ | Includes 480 kW as "Specifications on request" (quote button) |
| FAQ + footer CTA | ✅ | The quote preset carries the model name into the form |

### /solutions/

| Section | Status | Notes |
|---|---|---|
| Hero | ✅ | `gen/hero-solutions.webp` (approved slot). `hero-solutions.v2.webp` and `.old` are on disk but unused: the owner should pick one and delete the rest |
| Sub-nav | ✅ | Seven anchors, all present |
| Segments (5 blocks) | 🔧 | The Industrial diagram node "NEO 240 · Bay 1" now reads "NEO 240 kW · Bay 1". 🟠 The `diagram.pill` values ("DC", "Depot", "OCPP 1.6J"…) are in the data but never rendered. Render or delete them |
| Hub "4 machines. 8 bays." | 🔧🟠 | The alt text described a night photo; it now matches the isometric image. 🟠 The section shows the fallback `night-canopy.webp` because the `hub-concept` slot is `approved: false`. The generated `gen/hub-concept.webp` (four dual-gun chargers, eight bays) fits the headline better. Recommend approving it in `content/images.json` |
| Process (6 stages) | ✅ | Shared block; uses `stage-1…6` |
| Four connected services | ✅ | |
| Connected customer and operator experience | ✅ | |
| Lifecycle support | ✅ | |
| FAQ + footer CTA | ✅ | |

### /partners/

| Section | Status | Notes |
|---|---|---|
| Hero + sub-nav | ✅ | |
| Four ways to earn | ✅ | Uses the fallback image: the `par-opportunity` slot has no generated file |
| What partners get | ✅ | |
| Choose the model (A/B/C) + model D callout | ✅ | Uses the fallback for `par-distributor` (no generated file) |
| A DC range for every scale | 🔧 | CH-3 X-rays are live |
| Three prices | ✅ | Uses the fallback for `par-recurring`: the alt text promises a "service van and technician", but the fallback shows laptops and a cloud |
| Who brings what / From receipts to payouts / Commercial terms | ✅ | |
| You're never on your own | ✅ | |
| Your first 90 days | 🔧 | "Days 16–30" and similar labels broke into three lines in the big stat font. `build.mjs` now uses the stat style only when every label is a plain number, so these labels sit in the normal label column. The /solutions hub ("04 / 08 / 01") keeps the big numbers |
| Partner success dashboard | ✅ | |
| Next steps / FAQ / footer CTA | ✅ | |

### /about/

| Section | Status | Notes |
|---|---|---|
| Hero | ✅ | Slot image `gen/hero-about.webp`. The `image` and `imageAlt` fields in `pages.json` are overridden by the approved slot (see §5) |
| Your partner in EV infrastructure (8 items) | ✅ | Mentions 480 kW "for high-capacity sites", which matches /chargers/ |
| Vision and mission | ✅ | |
| Ecosystem / process | ✅ | Shared blocks |
| Built to recognised standards | ✅ | Says "designed to these standards; certificates on request", which follows the no-"certified" rule |
| Footer CTA | 🟠 | The secondary link "Become a partner" is never rendered (see §5) |

### /contact/

| Section | Status | Notes |
|---|---|---|
| Hero | ✅ | |
| How can we help? (6 cards) | ✅ | Five open the quote dialog with the right preset; one is a `mailto:` link. 🟠 Add the toll-free number when it's unmasked (brochure question 6) |
| Three steps from enquiry to plan | 🟠 | Still `PROPOSED` copy. It promises a phone call, so confirm the sales team will make that call |

### /privacy/, /terms/, 404

| Page | Status | Notes |
|---|---|---|
| /privacy/ | 🔴 | Placeholder text. Needs the legal text before the form collects data |
| /terms/ | 🔴 | Placeholder text |
| 404 | ✅ | Plain hero with five ways back. `vercel.json` redirects old `/chargers/atom-*` URLs to /chargers/ |

### Shared shell (every page)

| Area | Status | Notes |
|---|---|---|
| Header + Solutions menu | ✅ | `aria-current` is set on each page. The menu closes on Esc and on an outside click |
| Footer | 🟠 | "© 2026 Envizon EV Pvt. Ltd." while the logo and titles say "Envizon EV Solutions". Confirm the legal name (brochure question 9) |
| Quote dialog | 🔧🔴 | 🔧 "See our Privacy Policy" is now a link. 🔴 Submission is mocked (§1). It doesn't record which page or button the enquiry came from: add that field when the endpoint exists |
| Metadata | 🔴 | `noindex` and no `SITE_URL` (§1). Titles and descriptions are unique per page ✅ |
| External scripts | 🟠 | Lenis and model-viewer load from unpkg. If unpkg is down, the site still works but loses smooth scrolling and the 3D tour. Consider self-hosting |

### Homepage (where it shares content with the inner pages)

| Area | Status | Notes |
|---|---|---|
| Charger picker | 🔧 | Rebuilt as three site-type tabs, each showing a pair of product cut-outs (60/120, 180/240, 360/480) per `docs/homepage-chargers-images.md`. Notation is now "60/120", matching the other pages. The 480 kW unit has a "Request specs" quote button |
| "Why" block, DC tile | 🧪 | "30 kW to 360 kW" (§3, point 6) |
| 3D tour "Inside every NEO charger" | 🔧 | Own Envizon EV model, `tools/build-neo-glb.py` (§1) |
| CCS2 brands strip | 🔴 | Third-party logos (§1) |
| Process | 🟠 | 5 steps here vs 6 stages on /solutions/ and /about/ (decision D5 in `inner-pages-plan.md`). Still open |

---

## 5. How the system works, and its traps

- **One build, one shell.** `node build.mjs` reads `content/pages.json` (copy, products, shared blocks), `content/icons.json` and `content/images.json` (image slots). It cuts the head, header, footer and dialog out of the hand-written `index.html`, then writes each route. **Edit content in `pages.json`, never in the generated `*/index.html` files**: they are overwritten on every build.
- **Status flags:**
  - `BLOCKED` on a page, section or item means it is never rendered.
  - `PAGE_PENDING` means a plain hero with no photo.
  - `VERIFY` shows a "To be confirmed" tag.
  - A `null` spec value shows "Confirmed per datasheet".
- **Image slots win over `image` fields.** For page heroes, card `slot`s and row `slot`s, an `approved` slot whose file exists replaces whatever `image` the section names. So the `image` and `imageAlt` on the /about/, /contact/, /solutions/ and /partners/ heroes are never shown. Edit `images.json` to change those.
- **X-ray paths come from the product slug** (`/assets/img/tech/<slug>-xray.webp`). Swap files by renaming them, then re-measure `PINS` in `build.mjs`.
- **The /chargers/ hero is special** (`lineupHero`). It ignores the `hero-chargers` slot and uses the section's own `image`. Its `<img>` width and height are hard-coded in `build.mjs`.
- **Data that is never rendered** (🟠 render it or delete it):
  - Hero `band: true` (/solutions/, /about/).
  - `diagram.pill` (/solutions/ segments).
  - `icon` on `flow` items (/partners/, /contact/).
  - `cta.sub` and `cta.secondary` on every page's footer CTA.
- **Image slots that are approved but not used:** `hero-chargers` and `scene-neo-*` (the product features use the `detail-*` close-ups instead).
- **Files on disk that are no longer used** (kept on purpose as originals; delete them once the new versions are signed off):
  - `assets/img/gen/hero-*.old.webp`
  - `hero-solutions.v2.webp`
  - `assets/img/tech/*-xray.old.webp`
  - `neo-xray-hero.webp`
  - `deployment-cutaway.webp`
  - `deployment-cutaway-v2.old.webp`

---

## 6. Changes made in this pass

| File | Change |
|---|---|
| `assets/img/tech/` | v2 X-rays renamed to `neo-*-xray.webp`; the originals were renamed to `*.old.webp` |
| `assets/img/deployment-cutaway-v2.webp` | Re-centred version; the delivered file was renamed to `.old.webp` |
| `content/pages.json` | Hero image set to the portrait render. Capabilities image and alt updated. Hub alt fixed. "OCPP 1.6J" chip. 360 stat label "Ingress protection". Industrial node "NEO 240 kW". 360 modules "On request". `_readme` now names `build.mjs` instead of the old Python script |
| `build.mjs` | Hero `<img>` size set to 1240×2000. `PINS` table for each model, with a build-time check. Big stat style only for plain-number labels |
| `style.css` | Hero image centred. Two-axis edge fade on the hero window. Comment updated |
| `index.html` | Privacy Policy link in the consent line of the quote dialog |
| `docs/chargers-page-images.md` | Repaired the intro paragraph that had been pasted into the CH-1 section, and added a status line |
| Generated pages | Rebuilt with `node build.mjs` |

**How it was verified:** `node build.mjs`, then a link, anchor and `<h1>` check over every generated file. Every route was then loaded in headless Chrome at 1440 px and 390 px (prefers-reduced-motion on, all lazy images forced to load), and each section was screenshotted and reviewed. The hero was also checked at 1920 px and 1280 px.
