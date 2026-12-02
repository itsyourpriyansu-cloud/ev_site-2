# Chargers page (/chargers/): image brief

> **Update (2026-12-02): CH-1 and CH-3 are no longer used on the site.** The owner chose the six homepage picker renders for every charger image; see [`homepage-chargers-images.md` §6](homepage-chargers-images.md#6-site-wide-rollout-2026-12-02). The files stay in `assets/img/tech/` but nothing references them. CH-2 is still live.
>
> **Status (2026-11-30): all three delivered and wired live.** CH-1 is the /chargers/ hero; CH-2 is the "Hardware backed by deployment" image (re-centred in post: the delivered file put the subject left of centre at 63% width, kept as `deployment-cutaway-v2.old.webp`); CH-3 replaced the three X-rays (originals kept as `*-xray.old.webp`) and the product-page anatomy pins were re-measured per model in `build.mjs` (`PINS`). Still open: the engineering check below. Full audit: [`docs/audit-inner-pages.md`](audit-inner-pages.md).

**Your task:** generate the 3 images below and save each one with the exact file name, folder and pixel size given. Work in priority order. Don't edit any HTML, CSS or JSON, and don't overwrite an existing file. The site owner reviews every image before it goes live.

**Shared rules:** `docs/antigravity-image-prompts-v3.md` section A still applies: the NEO look (`[NEO-LOOK]`, A1), what sits inside a NEO (A2), colour (A4), styles (A5), negative prompts (A6) and export (A7). Attach `docs/reference/neo-180-240.webp` to every prompt. Anything this brief says overrides that file for these 3 images.

**Why this page needs them:** the page was rebuilt on 2026-11-29 (UX pass). The hero now shows the charger in a **portrait window** to the right of the headline, and the product cards show each model's X-ray. Today's images were made for other layouts. They work, but CSS has to crop them hard, and one has a visible seam. The 3 images below are drop-in replacements sized for the new slots.

---

## Page map: every image slot on /chargers/

| # | Section | Slot (CSS) | File today | Status |
|---|---|---|---|---|
| 1 | Hero, right column | `.lu-media` (portrait window, aspect 0.62) | `assets/img/tech/neo-xray-hero.webp` (2560×1440) | **Replace: CH-1** |
| 2 | Power ladder ("Pick a power level.") | none | n/a | Built in code (kW bars, icons). No image. |
| 3 | NEO Smart Series cards | `.pcard-img` (wide dark well, image `contain`, bottom-aligned) | `assets/img/tech/neo-{60-120,180-240,360}-xray.webp` | Works. **Optional matched set: CH-3** |
| 4 | Compare table | none | n/a | Text only. No image. |
| 5 | Connected / Applications lists | none | n/a | Text only. No image. |
| 6 | Hardware backed by deployment | `.tbl-img` (16:10, `cover`) | `assets/img/deployment-cutaway.webp` (1600×1000) | **Replace: CH-2** |
| 7 | Footer banner | shared with every page | `assets/img/tech/detail-guns.webp` | Not part of this brief |

Hidden section: "Matched to where vehicles stop" (`by-site`) now has `"status": "BLOCKED"` because it repeated the power ladder. Its isometric scenes (`assets/img/gen/dc-*.webp`) stay on disk. Don't regenerate them.

---

## Priority 1

### CH-1 · `assets/img/tech/neo-xray-hero-portrait.webp`
**XRAY · 1240×2000 (0.62:1, portrait) · WebP q85.**

**Where it goes:** the hero's right column, next to "DC charging solutions for every scale." The slot shows the whole image (its aspect matches the slot). Slot height is `clamp(520px, 100svh − 108px, 900px)`. On phones it sits under the buttons at 340–520 px tall.

**Why replace:** the current render is 16:9 with the cabinet in its right third. CSS crops to a portrait window anchored on the right, so the airflow arrows end about 2% from the edge, 70% of the file's pixels are never shown, and the cabinet touches the top of the frame.

**Composition (this matters more than the prompt wording):**
- The cabinet is centred horizontally and fills about **78% of the frame height**. Keep **6–8% empty space above** the top airflow arrows and **8–10% below** the plinth.
- Keep **at least 7% clear space on each side**, outside the cables and the side airflow arrows. CSS fades the outer 12% (left) and 6% (right) of the window, so nothing important may sit there.
- Turn the cabinet slightly to the left (towards the headline). Same angle as the current hero render.
- **Background: flat `#0D1E17`, exactly that colour, edge to edge.** The hero is painted that colour, so any other shade shows the image as a visible box. No vignette, no gradient, no floor texture. One soft green floor glow (`#16B14C`, low opacity) directly under the plinth, ending well before the frame edges.

> Technical X-ray cutaway of an Envizon NEO Smart Series DC fast charger, standing centred in a tall portrait frame and turned slightly to the left, on a flat, uniform deep green-black background (#0D1E17) with a faint soft green glow on the floor directly under the plinth. [NEO-LOOK] The front-left two-thirds of the shell is frosted translucent glass, revealing the rack of identical silver power modules with small fans, the green controller board with a small antenna, two separate DC output paths with contactors, the AC input switchgear at the bottom, and neat orange high-voltage cables. Soft translucent mint airflow arrows enter the lower green louvres and leave through the roof. The screen, bezel, e-stop, holsters and guns stay solid. Crisp photoreal internals, even studio light from the top left, rim light on the glass edges. Generous empty margin on all four sides.
>
> Negative: NEG-TECH, cropped cabinet, cropped cables, cropped arrows, cabinet touching frame edge, vignette, background gradient

**Check before delivering:**
- [ ] The background samples `#0D1E17` (±2 per channel) at all four corners and at the middle of each edge.
- [ ] Nothing (cabinet, cable, arrow) comes within 7% of the left or right edge or 6% of the top or bottom edge.
- [ ] Two holsters, red e-stop on a yellow ring, green shield bezel, steel plinth: same as the reference.
- [ ] No text, numbers, labels or logos.

---

### CH-2 · `assets/img/deployment-cutaway-v2.webp`
**Isometric render · 1600×1000 (16:10) · WebP q85.**

**Where it goes:** "Hardware backed by deployment.", the left column next to the capability table. Shown with `object-fit: cover` in a rounded 16:10 box, about 730×455 px on desktop and full width on phones.

**Why replace:** the current file has a faint inner rectangle (a letterbox seam) inside its dark background, and the subject fills only about 55% of the width, so the box reads as mostly empty dark.

**Composition:**
- The same subject as today: an isometric cutaway of a small charging site. Two NEO cabinets on a concrete slab, a low-voltage feeder panel, a survey tripod, glowing green cable ducts running underground through a sliced-open section of soil and gravel.
- The subject fills **70–75% of the width** and is centred. Keep 8% clear on every side, because `cover` crops slightly on narrow screens.
- **Background: flat `#0E1C18` to every edge.** No inner frame, no seam, no gradient band.
- Same isometric angle and clean "architectural model" look as `assets/img/gen/stage-*.webp`, so it matches the rest of the site.

> Clean isometric 3D render of a compact EV charging site shown as a sliced architectural model, on a flat uniform deep green-black background (#0E1C18). A rectangular concrete slab with two parking bays outlined by thin glowing green lines. Two tall cream-and-green DC fast charging cabinets with steel plinths stand at the back edge of the slab [NEO-LOOK, simplified for isometric scale], next to a grey low-voltage feeder cabinet. A survey tripod stands on the slab. The front and left faces of the slab are cut away, showing layered soil, gravel and a sand bed, with two glowing green cable ducts running underground from the feeder cabinet to the chargers. Soft top-left studio light, gentle contact shadows, matte materials. The model fills most of the frame, centred, with even margins.
>
> Negative: NEG-TECH, inner frame, letterbox, border, background seam, vignette, cars, people

**Check before delivering:**
- [ ] No visible rectangle, seam or tone change anywhere in the background (raise the exposure in an editor to check).
- [ ] The subject is 70–75% of the width, centred, with 8% clear margins.
- [ ] Exactly two charger cabinets, each with two holsters.

---

## Priority 2 (optional, for consistency)

### CH-3 · Matched X-ray set for the product cards
**XRAY · 3 files · 1020×2000 each (0.51:1) · WebP q85.**

| File | Model | Module slots |
|---|---|---|
| `assets/img/tech/neo-60-120-xray-v2.webp` | NEO 60/120 kW | 4 |
| `assets/img/tech/neo-180-240-xray-v2.webp` | NEO 180/240 kW | 6 |
| `assets/img/tech/neo-360-xray-v2.webp` | NEO 360 kW | match `docs/reference/neo-360.webp` |

**Where they go:** the three "NEO Smart Series" cards. Each card has a dark well 280–380 px tall. The image is shown whole (`contain`), bottom-aligned, with 28 px of air above it. The homepage picker and the product pages use the same files.

**Why:** the current three files are 1991, 2057 and 2141 px tall, with slightly different camera distances, so side by side the cabinets render at uneven sizes and the 360 looks narrower. A set made in one pass looks deliberate.

**Composition (identical for all three):**
- Same canvas, camera, angle and light for all three. **The plinth's bottom edge sits on the same pixel row (y = 1900) in every file**, and the cabinet top lands where the model's real height puts it.
- Background flat `#0D1D17` to every edge (the card well is painted this colour).
- Prompt: CH-1's prompt with "standing centred in a tall portrait frame" kept, plus the model's module-slot count from the table above. For 360 kW, attach `docs/reference/neo-360.webp`; for 60/120 kW, attach `docs/reference/neo-60-120.webp`.

**Check before delivering:**
- [ ] Put the three files side by side at the same height. The plinths line up and the camera angle matches.
- [ ] The module slot counts are right.
- [ ] The background is `#0D1D17` at the corners.

---

## Don't generate these (they're built in code)

- The kW power bars, group icons and kW figures in the power ladder.
- The four hero facts (CCS2 · 2 guns, ≥ 95% peak efficiency, OCPP 1.6J, IP55 · Made in India).
- Any table, spec value, model name or badge.
- Images for the Connected or Applications sections. They are deliberately text-only lists.

---

## Going live (for whoever runs the site, after the owner approves)

**CH-1:**
1. In `content/pages.json` (chargers → hero), set `"image"` to `/assets/img/tech/neo-xray-hero-portrait.webp`.
2. In `build.mjs` → `lineupHero()`, change the hero `<img>` attributes from `width="2560" height="1440"` to `width="1240" height="2000"`.
3. In `style.css`, change `.lu-media img` `object-position: 100% 50%` to `50% 50%`.
4. Run `node build.mjs` and check /chargers/ at 1920, 1280 and 390 px wide.

**CH-2:** in `content/pages.json`, find `shared.capabilities` (a shared block; today only /chargers/ uses it) and point its image at `/assets/img/deployment-cutaway-v2.webp`. Then run `node build.mjs`.

**CH-3:** once all three are approved, rename the `-v2` files over the originals (keep the old ones as `.old.webp`, like the hero files), because `build.mjs` builds the X-ray path from the product slug. Then run `node build.mjs` and check the homepage picker, /chargers/, /partners/ and the three product pages.

**Engineering check:** the internals in CH-1 and CH-3 are illustrative, drawn from the public datasheet. Ask the client's engineering team to confirm them before they go live.
