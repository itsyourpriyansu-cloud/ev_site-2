# Scene images: swap in the new NEO cabinets

**Status (2026-12-02):** brief only. Nothing here is generated yet. Every product image on the site already uses the six picker renders (see [`homepage-chargers-images.md` §6](homepage-chargers-images.md#6-site-wide-rollout-2026-12-02)). These are the scenes, photos and videos that still show the **old** shield-bezel NEO or a generic charger.

**Your task:** for each image below, make a new version that **keeps the current file's composition, camera, people, cars and lighting** and replaces every charger with the named new cabinet. Save it at the **same path, file name and pixel size**, so no code changes are needed. Work in priority order. Don't edit HTML, CSS or JSON. The site owner reviews every image before it goes live.

**Attach to every prompt:**
1. The current file (the composition to keep).
2. The cut-out of the cabinet to use, from `assets/img/products/`:
   - **A** (60/120 kW): `neo-120.webp`
   - **B** (180/240 kW): `neo-240.webp`
   - **C** (360/480 kW): `neo-360.webp`

The cut-out is the real product. Where this text and the cut-out disagree, match the cut-out.

**Shared rules:** `docs/antigravity-image-prompts-v3.md` section A still applies for Indian context (A3), colour (A4), styles (A5), negatives (A6) and export (A7). The exceptions are listed below. **A1 (`[NEO-LOOK]`) and its reference files are retired: don't use them.**

---

## 1. The three cabinets (paste the matching block where a prompt says `[CAB-A]`, `[CAB-B]` or `[CAB-C]`)

**[CAB-A] 60/120 kW, slim pedestal**
> A slim floor-standing DC fast charger about as tall as an adult. The front is warm cream (#F6F3EC) with a softly rounded crown, and the body flares out slightly at mid-height into curved shoulders. A glowing green light bar runs across the top of the front, with a small 2 × 2 grid of grey dots to its right. A tall rounded black glass panel runs down the middle of the front, with a small touchscreen near its top and two short glowing green dashes below the screen. A thin glowing green line traces the outline of the cream front. One holster sits on each curved shoulder, left and right, each with a small green status light, holding a black CCS2 gun whose thick black cable drops in a loop down that side. The sides are dark charcoal grey with vertical stacks of horizontal vents. The cabinet stands on a bright green plinth.

**[CAB-B] 180/240 kW, wide cabinet**
> A wide, deep, boxy floor-standing DC fast charger about as tall as an adult. The front is warm cream (#F6F3EC) with a rounded top-left corner and a glowing green light slot across the top. A large black rectangular panel on the front holds a small touchscreen and, below it, two gun holsters side by side, each under a short glowing green status light, holding black CCS2 guns. A bright lime-green vertical strip runs down the edge between the front and the side. The side is dark charcoal grey with four large louvred grilles and a side door with a handle. A cable-management box on the top of the side feeds one gun's thick black cable down in a wide loop. The cabinet stands on a bright lime-green plinth.

**[CAB-C] 360/480 kW, charcoal cabinet**
> A tall rectangular floor-standing DC fast charger about as tall as an adult. The body is matt charcoal grey (#3D3D3D) with small visible screws on the front panel. A bright lime-green (#81D002) vertical strip runs down the left edge and the cabinet stands on a lime-green plinth. A green light slot runs across the top of the front. A recessed black panel holds a landscape touchscreen, a small contactless-card reader tile and a red emergency-stop button. Two tall holsters sit on the left and right edges, each holding a black CCS2 gun whose black cable loops down and is clipped to the body halfway. A short pattern of green and grey dashes sits on the lower front. Horizontal vents run low on the right side.

**Which cabinet goes where:** A at shops, hotels, offices and other commercial sites. B at fleet depots, logistics yards, industrial sites and highway stops. C at large public hubs, canopies and city charging plazas.

## 2. Rules that override the shared prompt doc

- **Branding:** the cut-outs carry an "envizon ev" logo and a large grey "NNN kW" marking. In scenes, render the logo plate **blank** and leave out the kW marking. Generators garble small text, and a wrong rating is worse than none.
- **Green (overrides A4 "charger green"):** the new cabinets use a brighter grass-to-lime green (about `#2BB500` on A and B, `#81D002` on C). Use it only on the cabinet. Glow green (`#16B14C`) still applies to emitted light.
- **Emergency stop and card reader:** only C shows them. Don't add them to A or B. This is an open question for the client (see §5 of the homepage plan); follow the cut-outs until it's answered.
- **Never mix** parts of two cabinets in one unit. Two different cabinets may stand in the same scene only where the brief says so.

Negative prompt for every image: **NEG-ALL** (A6) + `old charger design, shield-shaped bezel, cream-and-green shield charger, generic charger, wallbox, logo text, kW numbers, garbled text`. For isometric images, also add NEG-TECH.

---

## 3. The images

### Priority 1: seen first

| # | File | Size | Where it shows | Cabinet | Notes |
|---|---|---|---|---|---|
| S1 | `assets/img/hero-charge-poster.webp` | 1920×1080 | Homepage hero (video poster) | A | Keep the hand plugging the gun into the white car on the left. Only the charger behind changes. |
| S2 | `assets/video/hero-charge-960.mp4`, `hero-charge-1920.mp4` | 960 / 1920 wide | Homepage hero video | A | Same scene as S1, and S1 must match its first frame. If a new video can't be made, say so; the owner may switch the hero to the S1 still. |
| S3 | `assets/img/gen/hero-solutions.webp` | 2560×1440 | /solutions/ hero | A, B, C | Keep the three zones: retail forecourt (A), fleet bay (two B), highway canopy far right (C). The left 40% stays in shadow for the headline. |
| S4 | `assets/img/gen/hero-about.webp` | 2560×1440 | /about/ hero | B | The engineers open B's **side door** (the real door with a handle). |
| S5 | `assets/img/gen/hero-partners.webp` | 2560×1440 | /partners/ hero | A and C | Showroom: one A and one C on display. |
| S6 | `assets/img/gen/hero-contact.webp` | 2560×1440 | /contact/ hero | C | Field engineer beside one C at an open-air hub. |

### Priority 2: homepage and /solutions/ sections

| # | File | Size | Where it shows | Cabinet | Notes |
|---|---|---|---|---|---|
| S7 | `assets/img/partners-poster.webp` | 1920×1080 | Homepage partners band (video poster) | B | Highway food-plaza bays at dusk. |
| S8 | `assets/video/partners-960.mp4`, `partners-1920.mp4` | 960 / 1920 wide | Homepage partners band | B | As S2. |
| S9 | `assets/img/gen/seg-commercial.webp` | 1600×1200 | /solutions/, 60/120 page | A | Isometric. |
| S10 | `assets/img/gen/seg-fleets.webp` | 1600×1200 | Homepage, /solutions/, product pages | B | Isometric. |
| S11 | `assets/img/gen/seg-highway.webp` | 1600×1200 | Homepage, /solutions/, product pages | B | Isometric. |
| S12 | `assets/img/gen/seg-industrial.webp` | 1600×1200 | /solutions/, 180/240 and 360 pages | B | Isometric. |
| S13 | `assets/img/gen/seg-cpo.webp` | 1600×1200 | /solutions/, /partners/, product pages | C | Isometric canopy hub. |
| S14 | `assets/img/night-canopy.webp` | 1600×1200 | Homepage, /solutions/ | C | |
| S15–S18 | `assets/img/gen/stage-2`, `stage-4`, `stage-5`, `stage-6.webp` | 1600×1200 | Homepage, /solutions/ and /about/ process | B | One site across the steps, so use the same B on every step. Stage 2 shows B as glowing green wireframe outlines; stages 4–6 show solid B. Stages 1 and 3 have no charger: leave them. |

### Priority 3: /partners/ isometrics

| # | File | Size | Where it shows | Cabinet | Notes |
|---|---|---|---|---|---|
| S19 | `assets/img/model-turnkey.webp` | 1600×1200 | Homepage, /partners/ | C | |
| S20 | `assets/img/model-distributor.webp` | 582×582 | /partners/ | A, B, C | Showroom shelves: a mix of all three. |
| S21 | `assets/img/price-equipment.webp` | 1600×1000 | /partners/ | A, B, C | One of each, side by side. |
| S22 | `assets/img/price-project.webp` | 1600×1000 | /partners/ | B | |
| S23 | `assets/img/support-hub.webp` | 1600×1000 | /partners/ | C | |
| S24 | `assets/img/deployment-cutaway-v2.webp` | 1600×1000 | /chargers/ "Hardware backed by deployment" | B | Keep the feeder cabinet and the ducts. Re-centre as before: the subject fills 70–75% of the width, centred. |
| S25 | `assets/img/opportunity-network.webp` | 1600×900 | /partners/ | A, B, C | Optional: the chargers are tiny here. |

These have no charger and stay as they are: `gen/stage-1`, `gen/stage-3`, `activation-roadmap`, `price-recurring`, `faq-cta`, `tech/power-module`.

---

## 4. Check before delivering

- [ ] Same path, file name, pixel size and format as the file it replaces (WebP q85; MP4 for the videos).
- [ ] The composition matches the current file. Headline zones (the left 40% on DOC heroes) stay dark and empty.
- [ ] Every charger is exactly one of A, B or C, matching its cut-out: holster positions, screen size, side vents, plinth colour.
- [ ] A and B have no emergency stop or card reader. C has both.
- [ ] Blank logo plates, no kW numbers, no readable or garbled text anywhere.
- [ ] Cables run from the cabinet to the gun: no extra guns, and no cables that go nowhere.

## 5. Going live (for whoever runs the site, after the owner approves)

1. Replace the files in place, keeping the same names.
2. No build step is needed, because the paths don't change. Run `node build.mjs` anyway if `content/` changed for any other reason.
3. Update the alt text in `content/pages.json` or `index.html` where it describes the old charger. Search for "NEO" in `alt=` and `imageAlt`.
4. Tick the image off the "Still showing the old NEO" table in `homepage-chargers-images.md` §6.
