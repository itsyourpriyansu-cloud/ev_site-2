# Homepage charger section (`#chargers`): new product images and layout

**Scope:** the homepage "The NEO Smart Series" picker (`index.html` → `section#chargers`). The 3D tour (`#inside`) is not part of this. **Status:** live (2026-11-30). The owner chose to use the six source renders as they are (the three cabinet designs in §0). Each was cut out with rembg (`isnet-general-use`) and placed in a 1000×1600 transparent frame: top y=160, baseline y=1560, centred, max width 920. They are wired as `assets/img/products/neo-{60,120,180,240,360,480}.webp`. Still open: the product pages show the NEO bezel cabinet, not these designs (§0), and the 180/240 photos have garbled screen text (§1), which is unreadable at picker size.

**Source images (2026-11-30):** six product renders, one per power rating: 60, 120, 180, 240, 360 and 480 kW.

---

## 0. Decide this first: which cabinet is the real NEO?

The six renders show **three different cabinet designs**, and none of them is the cabinet the rest of the site shows.

| Design | Ratings | Look | Front panel |
|---|---|---|---|
| **A · Slim pedestal** | 60, 120 kW | Cream body with a rounded top. A green light bar and green edge lines. A grey louvred side and a green base | Small touchscreen on a black panel. Holsters on the two sides. **No e-stop and no RFID reader visible** |
| **B · Wide box** | 180, 240 kW | Cream front with a green edge and a deep grey louvred side cabinet. Cables hang from a bracket on the side top | Small touchscreen on a black panel. Both guns in the centre. **No e-stop and no RFID reader visible** |
| **C · Charcoal cabinet** | 360, 480 kW | Dark grey body with a lime side strip, a lime base and a green "speed lines" graphic | Wider touchscreen, RFID pad, red e-stop. Holsters on the two sides |
| *Site today: NEO* | all | Cream front, green shield-shaped bezel, green right side, steel plinth | Shield bezel around the screen, RFID and QR below, red e-stop, two holsters side by side. Used by the X-rays, the /chargers/ hero, the product pages, the exploded view and `docs/reference/` |

These pages make claims that the new renders contradict:
- The homepage says "on one field-upgradable platform".
- The /chargers/ ladder says "five power levels on one platform".
- The spec tables list one 1100 × 2000 × 850 mm cabinet for every model.
- The anatomy text describes a front panel with an e-stop, RFID and QR.

Three different cabinets on the homepage, followed by a different cabinet again on the product page, would undercut all of that.

**Pick one:**
1. **These are the real production designs.** Use them, but the change is site-wide:
   - The X-rays, the /chargers/ hero (CH-1), the exploded view and the anatomy pins all need redrawing for each design.
   - The "one platform" copy changes.
   - The dimensions come from three datasheets instead of one.

   Get the client's engineering team to confirm each design first (§5).
2. **They are concept or marketing renders.** Don't put them on the site. Keep the X-ray picker as it is, or brief a NEO-look set made the same way (§3 still applies).
3. *Homepage only, X-rays everywhere else.* **Not recommended.** A visitor would click "View specifications" and land on a different-looking charger.

The rest of this document assumes option 1, or option 2 with a NEO-look set generated to the same spec. The layout works the same either way.

---

## 1. What the six files are

| File | Model | Size | Background | Usable as-is? | Problems |
|---|---|---|---|---|---|
| `1.png` | 180 kW | 941×1672 (9:16) | Photo: office building at dusk, wet paving | No | Photo background, floor reflection and low camera don't match the other four. The touchscreen shows garbled text. The cable loop runs past the cabinet's side |
| `2.png` | 240 kW | 941×1672 (9:16) | Same photo | No | Same as 180, plus the screen reads "240lw" (an AI artifact) |
| `6.png` | 60 kW | 1122×1402 (4:5) | Light grey studio with a soft gradient | After a cut-out | Same render as 120 except for the printed number |
| `4.png` | 120 kW | 1122×1402 (4:5) | Same studio | After a cut-out | About 1% of pixels differ from 60: only the "120" |
| `3.png` | 360 kW | 1122×1402 (4:5) | Lilac-grey studio | After a cut-out | Lilac tints the edges and reflections, so neutralise it during the cut-out |
| `5.png` | 480 kW | 1122×1402 (4:5) | Same lilac studio | After a cut-out | About 0.5% of pixels differ from 360: only the "480" |

**Camera:** all six are three-quarter views from the front-left, showing the right side. The 60/120 and 360/480 pairs share one eye-level studio camera. The 180/240 pair is lower, with stronger perspective, and the cabinet fills more of the frame.

**Printed text:** every render has the Envizon logo and a big "NNN kW" on the cabinet. Keep them, because they are the only visible difference inside a pair. They must read cleanly: check the logo against `assets/brand/logo-full.svg`, and fix the two garbled 180/240 screens.

**Verdict:** the 60, 120, 360 and 480 files work after a cut-out and normalising (§3). **180 and 240 need a studio re-render** on the 60/120 camera: same angle, light and framing, with no photo background. Cutting them out of the photo would keep the dusk lighting and reflections, and they would never match the other four.

---

## 2. Layout: one tab per cabinet design, both ratings side by side

The images pair up exactly as the brochure groups the range, and as the /chargers/ ladder does. So each tab is one site type, one cabinet design and two ratings:

| Tab | Shows | Links to |
|---|---|---|
| **01 · Urban & commercial** | 60 kW + 120 kW | `/chargers/neo-60-120/` |
| **02 · Fleet & highway** | 180 kW + 240 kW | `/chargers/neo-180-240/` |
| **03 · Larger hubs** | 360 kW + 480 kW | 360 → `/chargers/neo-360/` · 480 → quote ("specs on request") |

This brings 480 kW onto the homepage, matching /chargers/. Inside a pair the two cabinets are identical apart from the number, so standing them side by side says "same cabinet, two ratings" without any extra copy. Nothing hides behind a toggle, so no new JavaScript is needed: the existing tab script works unchanged.

### Desktop (≥ 1024 px)

```
The NEO Smart Series.                      Dual-output CCS2 DC fast chargers from 60 to
                                           360 kW, with 480 kW on request. Made in India.
┌──────────────────────┬──────────────────────┬──────────────────────┐
│01 Urban & commercial │02 Fleet & highway    │03 Larger hubs        │  ← tablist (unchanged pattern)
│   60/120 kW          │   180/240 kW         │   360/480 kW         │
└──────────────────────┴──────────────────────┴──────────────────────┘
┌────────────────────────────────────────┬─────────────────────────────┐
│  image well (#0E1C17)                  │  60/120 kW DC               │
│                                        │  NEO Smart Series 60/120 kW │
│      ▐▀▀▌            ▐▀▀▌              │  Dual-output CCS2 charging  │
│      ▐  ▌            ▐  ▌              │  that starts at 60 kW and   │
│      ▐60▌            ▐120▌             │  grows to 120 kW in the     │
│      ▐▄▄▌            ▐▄▄▌              │  field…                     │
│   ═══════════ floor glow ═══════════   │  ▪ 2 × CCS2 · 250 A per gun │
│    60 kW              120 kW           │  ▪ Field-upgradable modules │
│    Base · 2 modules   Full · 4 modules │  ▪ IP55 · OCPP 1.6J         │
│                                        │  [Request a Quote] [Specs →]│
└────────────────────────────────────────┴─────────────────────────────┘
```

- **Well:** both cabinets stand on **one baseline** at the **same height**, because all ratings share a 2000 mm cabinet; confirm this in §5. They are centred as a pair with a fixed gap. One soft green floor glow spans both, drawn in CSS. Each cabinet gets a CSS contact shadow, so the cut-outs carry no shadow of their own.
- **Captions** under each cabinet: kW in the display face, plus one line of detail.
  - 60/120: "Base · 2 × 30 kW" / "Full · 4 × 30 kW".
  - 180/240: "6 × 30 kW" / "6 × 40 kW".
  - 360/480: "375 A, 500 A boost" / "Specs on request".
- **Info panel:** same as today. Change "60–120" to "**60/120**" to match every other page. The Larger hubs panel says "360/480 kW DC" at the top. Its first spec line is "360 kW: 375 A, 500 A boost". Its buttons are **Request a Quote** (preset to the 360) and **View specifications** (360 page), and the 480 caption carries a small "Request specs" text button.
- **Motion:** keep `pick-rise`, with the second cabinet delayed by 80 ms. Off under reduced motion, as today.

### Tablet (640–1023 px)
The tablist stays 3 across. The panel stacks, with the well on top at 420 px tall and the info below. The pair stays side by side.

### Phone (< 640 px)

```
┌──────────────┐ ← tabs scroll sideways (snap), or a 3-up row of short labels:
│01 Urban 60/120│ 02 Fleet …     "60/120 · 180/240 · 360/480"
└──────────────┘
┌──────────────────────────────┐
│   ▐▀▀▌          ▐▀▀▌          │  well 340–380 px tall, pair side by side,
│   ▐60▌          ▐120▌         │  each cabinet about 40% of the width
│   ═══════ glow ═══════        │
│   60 kW         120 kW        │
├──────────────────────────────┤
│ 60/120 kW DC …  specs, CTAs  │
└──────────────────────────────┘
```

### Markup (replaces the single `<div class="pick-img">` in each panel)

```html
<div class="pick-img pick-pair">
  <figure class="pick-unit">
    <img src="/assets/img/products/neo-60.webp" alt="Envizon NEO Smart Series charger, 60 kW rating" width="1000" height="1600" loading="lazy" decoding="async">
    <figcaption><b>60 kW</b><span>Base · 2 × 30 kW</span></figcaption>
  </figure>
  <figure class="pick-unit">
    <img src="/assets/img/products/neo-120.webp" alt="The same cabinet at the 120 kW rating" width="1000" height="1600" loading="lazy" decoding="async">
    <figcaption><b>120 kW</b><span>Full · 4 × 30 kW</span></figcaption>
  </figure>
</div>
```

### CSS (add after the existing `.pick-img` rules)

```css
/* two cut-outs on one floor: same height, shared baseline, glow + shadows drawn here so the images stay clean */
.pick-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: end; gap: clamp(12px, 3vw, 48px);
  padding: 40px clamp(20px, 4vw, 64px) 28px; background: radial-gradient(55% 14% at 50% 84%, rgb(22 177 76 / .22), transparent 72%), rgb(14 28 23); }
.pick-unit { display: grid; justify-items: center; gap: 16px; }
.pick-pair img { position: static; width: 100%; height: clamp(300px, 34vw, 440px); object-fit: contain; object-position: 50% 100%;
  filter: drop-shadow(0 22px 14px rgb(0 0 0 / .45)); }
.pick-unit figcaption { display: grid; justify-items: center; gap: 2px; text-align: center; }
.pick-unit b { font: 300 clamp(22px, 2vw, 28px)/1 var(--font-head); letter-spacing: -.02em; color: var(--color-lime); }
.pick-unit span { font-size: 13px; color: var(--mint-muted); }
.pick.is-active .pick-unit:nth-child(2) img { animation-delay: .08s; }
@media (max-width: 639px) { .pick-pair { padding: 28px 16px 20px; } .pick-pair img { height: clamp(220px, 62vw, 300px); } }
```

`script.js` needs no change: the tablist, roving focus and `#hash` deep links work as they do now. Update each tab's text (`<b>`/`<span>`) and keep the panel `id`s (`neo-60-120`, `neo-180-240`, `neo-360`), so existing `/#neo-360`-style links still open the right tab.

---

## 3. Image spec: make the six read as one set

These rules apply to the re-rendered 180/240 and to the cut-outs of the other four.

| Rule | Value |
|---|---|
| Files | `assets/img/products/neo-60.webp`, `neo-120`, `neo-180`, `neo-240`, `neo-360`, `neo-480` |
| Canvas | **1000 × 1600 px**, identical for all six |
| Background | **Transparent** (WebP with alpha). No floor, no shadow, no reflection: the page draws those |
| Baseline | The bottom edge of the green base sits on **y = 1560** in every file |
| Height | Cabinet top (body, not cables) at **y = 160**, so 1400 px = 2000 mm in every file. If the datasheets give different heights for each design, scale to them instead and note it here |
| Width | Natural width at that scale, **centred**. Cables and holsters must stay inside **x = 40…960** |
| Camera | Three-quarter front-left at eye level, as the 60/120 studio renders: the right side visible, the front face about 70% of the visible width |
| Light | Soft studio key from the top left, gentle rim on the right edge, neutral white balance. No coloured cast: remove the lilac on 360/480 and the warm grey on 60/120 from edges and reflections during the cut-out |
| Edges | Clean alpha with no halo. Check by placing each file on #0E1C17 and on #FFFFFF at 200% zoom |
| Text in the image | Logo plus the printed "NNN kW" only. Screens show a neutral two-gun UI with **no readable text** (fixes the 180/240 "240lw" garble) |
| Export | WebP, quality 85, alpha on. Target ≤ 120 KB each |

**Prompt for the 180/240 re-render.** Attach `4.png` as the camera, light and framing reference, and `1.png` as the cabinet reference.

> Studio product render of an Envizon DC fast charging cabinet (the wide cream-front cabinet with the deep grey louvred side and green edge trim from the attached cabinet reference), standing alone on a seamless neutral light-grey studio background, three-quarter view from the front-left at eye level, right side visible. Same camera, lens, height and soft top-left studio lighting as the attached studio reference. Two CCS2 guns holstered on the front, cables hanging in neat loops close to the cabinet. Small touchscreen with a clean two-column charging interface and no readable text. "180 kW" printed large on the lower front in light grey. Whole cabinet in frame with generous margin, centred.
>
> Negative: outdoor scene, building, sky, wet floor, reflections, photo background, dusk light, garbled text, extra cables, cropped cabinet, people, cars

Repeat with "240 kW". Then cut out both and normalise them to the canvas rules above.

**Before delivering, check:**
- [ ] All six are 1000×1600 with transparent backgrounds.
- [ ] Laid side by side, the six bases sit on y = 1560 and the bodies are the same height.
- [ ] Within each pair, the only difference is the printed number.
- [ ] No coloured fringe on #0E1C17 or on white.
- [ ] The screens carry no readable text, and the logo matches `logo-full.svg`.

---

## 4. Going live (after §0 is decided and §5 is answered)

1. Save the six files to `assets/img/products/`.
2. In `index.html` → `section#chargers`:
   - Change the head note to "Dual-output CCS2 DC fast chargers from 60 to 360 kW, with 480 kW on request. Made in India."
   - Update the three tab labels.
   - Replace each panel's `.pick-img` with the `.pick-pair` markup (§2).
   - Fix "60–120" to "60/120".
   - In the Larger hubs panel, add the 480 "Request specs" button (`data-quote="PRODUCT_QUOTE" data-product="NEO Smart Series 480 kW"`).
3. Add the CSS from §2 to `style.css`, under the picker rules.
4. No `node build.mjs` is needed for the homepage itself. Run it anyway if `index.html` changed, because every inner page takes its header, footer and quote dialog from it.
5. Check at 1440, 1024 and 390 px:
   - The pairs share a baseline.
   - No cabinet is cropped.
   - Tabs work with the arrow keys.
   - `/#neo-360` opens tab 3.

**If option 1 is chosen**, the same cut-outs should also replace the X-rays in the /chargers/ and /partners/ product cards (`build.mjs` → `productCard`), so a visitor sees the same cabinet from the homepage to the product page. That is a separate brief.

---

## 5. 🧪 Questions for the client's engineering team

1. Are designs A, B and C the real production cabinets for 60/120, 180/240 and 360/480? Or is the NEO shield-bezel cabinet (brochure, X-rays) the real one?
2. If A, B and C are real:
   - The 60/120 and 180/240 renders show **no emergency stop and no RFID reader** on the front, but the datasheet lists both on every model. Where are they?
   - What are each design's dimensions? The datasheet gives one 1100 × 2000 × 850 mm cabinet for all.
3. Is the printed "NNN kW" on the cabinet a real production marking, or only a render device? If it isn't real, drop it from the renders and label the ratings in the page captions only.
4. Does a 480 kW datasheet exist yet? (Brochure question 2.)

---

## 6. Site-wide rollout (2026-12-02)

The owner asked for the picker renders to be used everywhere a charger is shown. Each family is one cabinet at two ratings: 60/120, 180/240 and 360/480.

### What now uses them

| Where | Before | Now |
|---|---|---|
| /chargers/ hero | CH-1 X-ray portrait | Three cut-outs on one floor (120, 240, 360), set by `"units"` in `pages.json`. Columns follow each cabinet's drawn width (`style.css` `.lu-trio`), so all three share a height and a baseline |
| /chargers/ "Pick a power level" | Five levels, no 180 kW | Six levels: 180 kW "Fleet depots" added to the fleet group, linking to the 180/240 page |
| /chargers/ and /partners/ range cards | CH-3 X-rays | The family pair with captions, the same markup as the homepage picker (`build.mjs` `pair()`) |
| Product pages: overview anatomy | X-ray with 6 pins | The family's top-rating cut-out. Pins are re-measured in `build.mjs` `PINS`. **The 60/120 and 180/240 renders show no emergency stop and no RFID/QR reader, so pins 2 and 3 are left off those two** (the list keeps all six items) |
| Product pages: key features | Four close-ups of the old NEO (`tech/detail-*.webp`) | Four crops of the page's own family render: `products/<family>-{power,guns,interface,enclosure}.webp` |
| Product pages: "How it's built" | Exploded view of the old NEO | The family pair beside five construction facts taken from the specs (frame, body, finish, protection) |
| Footer banner (every page) | Old NEO gun close-up | A crop of the 120 kW render (`products/footer-banner.webp`) |

The crops are cut from the 1000×1600 cut-outs, so they're only as sharp as the renders. The feature tiles are 380–520 px squares, which is soft on 2× screens. The crop boxes live in a scratch script, not the repo: if a render changes, re-cut the crops at the same boxes.

### Still showing the old NEO design (needs new scene images)

The generation brief for all of these is [`scene-images-new-cabinets.md`](scene-images-new-cabinets.md).

These are scenes, photos or videos with the old shield-bezel NEO inside them. Code can't swap a cabinet inside a picture, so each one needs a new image made with the matching new cabinet (60/120 pedestal for commercial scenes, 180/240 for fleet and highway, 360/480 for hubs):

| File | Shown on |
|---|---|
| `assets/video/hero-charge-*.mp4` and `hero-charge-poster.webp` | Homepage hero |
| `assets/video/partners-*.mp4` and `partners-poster.webp` | Homepage partners band |
| `gen/stage-2`, `stage-4`, `stage-5`, `stage-6.webp` | Homepage, /solutions/ and /about/ process steps (stages 1 and 3 have no charger) |
| `gen/seg-commercial`, `seg-cpo`, `seg-fleets`, `seg-highway`, `seg-industrial.webp` | Homepage, /solutions/, /partners/ and the product pages' Applications |
| `gen/hero-about`, `hero-contact`, `hero-partners`, `hero-solutions.webp` | Page heroes |
| `night-canopy.webp`, `model-turnkey.webp`, `model-distributor.webp`, `support-hub.webp`, `price-equipment.webp`, `price-project.webp`, `opportunity-network.webp` (some show a generic charger rather than the old NEO; all need the new cabinets) | Homepage, /solutions/ and /partners/ |
| `deployment-cutaway-v2.webp` (CH-2) | /chargers/ "Hardware backed by deployment" |

`tech/power-module.webp` (the module on the product pages' Power section) shows no cabinet and stays.

### Unused now

`tech/neo-*-xray*.webp`, `tech/neo-xray-hero-portrait.webp`, `tech/neo-exploded*.webp` and `tech/detail-*.webp` are no longer referenced. They're kept in case the owner wants them back; delete them before launch if not.
