# Exploded charger explorer: image brief

**For:** the image team (Antigravity or any image tool).
**Your job:** make the images listed below and save each one with the exact name, folder and pixel size given. Don't edit any HTML, CSS, JS or JSON. The site developer builds the section from your files.
**Ready-to-paste prompts for Set C (360 kW, the homepage charger):** [`exploded-prompts-set-c.md`](exploded-prompts-set-c.md).
**This replaces:** `docs/antigravity-explorer-prompts.md`. That brief was for the old NEO cabinet, which is no longer on the site.

**Reference images (attach them to your prompts):**

| File | What it's for |
|---|---|
| `docs/reference/exploded-style-parts.png` | **Style** of the exploded view: parts floating apart, photoreal, dark background. Copy the look, **not** its labels, numbers or legend. |
| `docs/reference/exploded-style-cutaway.png` | **Style** of the X-ray image: the shell turns to frosted glass so you can see inside. Again, copy the look and ignore all text. |
| `assets/img/products/neo-360.webp` | **The real charger** for Set C (360 kW): shape, colours, front panel. |
| `assets/img/products/neo-60.webp` | The real charger for Set A (60/120 kW). |
| `assets/img/products/neo-180.webp` | The real charger for Set B (180/240 kW). |
| `assets/img/products/neo-360-{power,guns,interface,enclosure}.webp` | Close-ups of Set C's details. There are matching files for `neo-60-120-*` and `neo-180-240-*`. |
| `assets/brand/logo-full-white.svg` / `assets/brand/logo-full.svg` | The real Envizon EV logo. It is pasted on in step 3 of §7. **Never let the image tool draw the logo.** |

---

## 1. What we're building, in plain words

A new section on each charger page shows the charger **taken apart, with every part floating in the air**. When a visitor moves the mouse over a part, that part lifts up and glows, and a card names it and says what it does. Every part can be found and understood this way.

**A note on "3D":** image tools make flat pictures, not 3D models. The 3D feel comes from the code. Every part is its own transparent picture stacked in layers, and the code makes each layer float, drift with the mouse at a different depth, and lift on hover. That is why the files must be made **exactly** as described in §3. If one rule is broken, the hover and floating effects break too.

### What the visitor sees

| Moment | What happens on screen |
|---|---|
| **Section scrolls into view** | The assembled charger stands in the middle of a dark stage (image E1). |
| **Keeps scrolling** | Its shell turns to frosted glass and the parts inside show (image E3, the X-ray). |
| **Keeps scrolling** | The charger flies apart: every part slides out from the centre to its own spot (the E4 layers). |
| **Idle** | Each part floats gently up and down, a few pixels, each at its own pace. |
| **Mouse moves over the stage** | Parts drift slightly with the mouse. Parts nearer the front drift more, which gives the depth. |
| **Hover a part** (desktop) | That part lifts, gets a soft green glow around its edge, and the other parts dim. A card shows its name, what it does and 2–3 facts from the datasheet. |
| **Hover a name in the parts list** | Same highlight, so the list and the picture always agree. |
| **Click or tap** | Keeps the selection until clicked again or Esc is pressed. |
| **Keyboard** | The parts list is a set of buttons. Tab or the arrow keys move through it and the picture follows. |
| **Phone** | The exploded picture sits in a strip you can swipe sideways. Tapping a part name scrolls the strip to that part and highlights it, with the card below. |
| **"Reduce motion" turned on** | No flying, floating or drifting. The exploded view shows straight away and the highlight is brightness only. |

The site draws all names, numbers, lines, dots and cards in code. **None of that goes in the images.**

---

## 2. Which charger: three sets

The site has three cabinet designs, one per product page. Each needs its own set of images.

| Set | Product page | Cabinet (see the product photo) | Status |
|---|---|---|---|
| **C** | `/chargers/neo-360/` (360 kW) | Charcoal body, lime trim | **Make this first.** It is also the charger in the homepage 3D tour. |
| **A** | `/chargers/neo-60-120/` (60/120 kW) | Slim cream pedestal with a rounded top | Wait for the answer to question 1 in §11. |
| **B** | `/chargers/neo-180-240/` (180/240 kW) | Cream front with a wide grey louvred side | Wait for the answer to question 1 in §11. |

Each set needs the same files (§3), made the same way (§7). Only the look block (§4) and a few part details (§6) change.

---

## 3. Files to deliver (per set)

`<set>` is `neo-360` for Set C, `neo-60-120` for Set A and `neo-180-240` for Set B. Everything goes in `assets/img/explore/<set>/`.

| # | File | Size (px) | Background | What it is |
|---|---|---|---|---|
| **E2** | `exploded.webp` | 2400 × 1200 | Flat Night `#0E1C18` | The master. All 13 parts floating apart. **Make this first.** |
| **E1** | `assembled.webp` | 2400 × 1200 | Flat Night `#0E1C18` | The whole charger, assembled, in the centre. |
| **E3** | `xray.webp` | 2400 × 1200 | Flat Night `#0E1C18` | E1 with the shell turned to frosted glass, showing the insides. |
| **E4** | `layers/<part>.webp` × 13 | 2400 × 1200 each | **Transparent** | One file per part, cut out of E2 (see the part list in §6). |
| E5 *(optional)* | `detail/<part>.webp` × 13 | 1200 × 1200 each | Night `#0E1C18` | A close-up photo of each part for the hover card. If skipped, the card shows an enlarged crop of the part instead. |

**Formats:**
- E1, E2, E3 and E5: WebP, quality 88, sRGB.
- E4 layers: **lossless** WebP (or PNG) with transparency.
- Also send the layered working file (PSD or similar) along with the delivery, but **don't** put it inside `assets/`. It's needed for any later fixes.

### The rules that make hover and floating work

1. **One canvas.** E1, E2, E3 and every E4 layer are exactly 2400 × 1200. They share the same camera, light and scale.
2. **Layers are cut out of E2, never generated on their own.** Two separate generations never line up. Cut each part out of the finished E2 and leave its pixels exactly where they are, so the 13 layers stacked together rebuild E2.
3. **Parts never touch.** In E2, every part has **at least 40 px** of empty background on every side. No part overlaps another, and none goes within **80 px** of the canvas edge.
4. **A clean, empty background.** No floor, no floor glow, no dashed guide lines, no floating screws and no shadows on the background. The site adds those in code. If you leave them in, they stay frozen while the parts float, and the result looks broken.
5. **No text of any kind:** no numbers, kW figures, labels, numbered circles, leader lines, legend or title. The only exception is the real Envizon EV logo, pasted onto the front door in step 3 of §7.
6. **Clean edges on layers.** The edges are smooth, with no dark fringe left over from the background and no shadow in the transparent area. The site draws the green hover glow from these edges, so any fringe shows up.

---

## 4. Look blocks (paste into the prompts)

### [LOOK-C] EnviQ Smart Series 360 kW (Set C)
> A tall, upright outdoor DC fast-charging cabinet, about 1.1 m wide, 2.0 m tall and 0.85 m deep, with crisp vertical edges and a flat top. Body in matte **charcoal grey powder coat** (`#3A3B3E`). A bright **lime green** (`#7DCB0A`) strip runs down the full left front edge. A lime base plinth. A short lime light bar glows across the top of the front. Below the light bar is the logo area. In the upper middle of the front is a black recessed panel holding a wide touchscreen, a square RFID card pad with a contactless symbol, and a small red emergency-stop button. A gun holster sits on the left and right front edges, each holding a CCS2 gun with a thick black cable looping down. The lower front carries a graphic of lime and grey "speed line" dashes. Vertical louvre slots run along the lower part of the right side. Small corner screws, fine powder-coat texture.

### [LOOK-A] EnviQ Smart Series 60/120 kW (Set A)
> A slim upright pedestal DC charger with a **cream** body (`#F1EBDD`) and a softly **rounded top**. A lime light bar glows across the top of the front, and thin green edge lines trace the front outline. Below the light bar is the logo area. A tall black front panel runs down the middle with a small touchscreen and two short green status lights under it. A gun holster sits on the left and right sides, each holding a CCS2 gun with a black cable looping down. Grey side with horizontal louvres. Green base plinth.

### [LOOK-B] EnviQ Smart Series 180/240 kW (Set B)
> A wide, boxy DC charger. The front is **cream** (`#F1EBDD`) with a lime edge on the left and a lime base. A lime light bar glows across the top of the front, with the logo area below it. A black front panel holds a small touchscreen, and below it are **two CCS2 guns docked side by side in the centre**, each with a short green status light above it. A deep **charcoal grey side cabinet** with tall horizontal louvre panels. A cable bracket on the top of that side carries the two thick black cables in big loops.

### [INSIDE] What's inside (all sets)
Draw these parts and nothing else. This is what the published datasheet supports.
- **Cooling:** two large fans on a finned aluminium heat sink.
- **Control and communication:** a green controller circuit board, a small 4G/Wi-Fi modem with a short stub antenna, and an Ethernet port.
- **Power modules:** identical slim silver modules stacked in slots, each with a small fan grille on its face.
  - Set A: **4 modules**.
  - Set B: **6 modules**.
  - Set C: a fuller, denser rack. Don't make the count stand out, because the datasheet doesn't publish it.
- **DC output and protection:** **two clearly separate columns**, one per gun. Each has DC contactors and fuses, plus an insulation monitor. The two outputs are isolated from each other, so keep the columns visibly apart.
- **AC input and distribution:** a main isolator switch, a surge protector, a residual-current breaker and a terminal block on a mounting plate, with thick **black** 3-phase cables.
- **Cables:** muted **orange** (`#D9822B`) sheathing for high-voltage DC cables only, black for AC. Neat runs with cable ties and no loose ends.

### Colours

| Use | Hex |
|---|---|
| Background of every image (never pure black) | Night `#0E1C18` |
| Light only: screen glow, status lights, light bar | Glow green `#16B14C` |
| Charger's own lime trim (Set C) | `#7DCB0A` |
| Charger's own green trim (Sets A and B) | `#71BF45` |
| High-voltage cable sheathing only | Muted orange `#D9822B` |

No golden-hour or warm yellow light. No green floor, walls or haze.

### [NEG] Negative prompt (add to every prompt)
> text, letters, numbers, kW figures, labels, captions, numbered circles, callout lines, leader lines, legend, title, infographic, logos, brand names, watermark, readable screen text, dashed guide lines, floating screws, floor, floor glow, floor reflection, cast shadows on background, gradient background, white background, room, blueprint grid, overlapping parts, parts touching, parts cut off by the image edge, cropped cables, parts out of order, more than two guns, extra cables, cables going nowhere, wires floating in air, random components, warped connector, Tesla or NACS connector, CHAdeMO connector, Type 2 socket, wallbox, chrome, neon, holograms, glowing circuitry, sparks, smoke, lens flare, cartoon, low-poly, oversaturated green

---

## 5. Layout of the exploded view (E2)

The parts float apart from **left to right, back of the charger to front**, all centred on one horizontal line at about 45% of the image height. The inside parts (3–7) form one **vertical column**, spaced apart top to bottom, the way they sit in the cabinet. The base floats under the frame.

```
2400 × 1200, flat Night #0E1C18, keep 80 px clear on every edge
┌────────────────────────────────────────────────────────────────────────────┐
│                  (3) cooling                                               │
│                  (4) control                                               │
│ (1) rear  (2)    (5) power        (8) inner  (9) side  (10) front  (11)  (12)│
│     door  frame      modules          sheet      panel      door   screen guns│
│                  (6) DC output                                             │
│                  (7) AC input                                              │
│      (13) base                                                             │
└────────────────────────────────────────────────────────────────────────────┘
```

- **Camera:** three-quarter front view, the same angle as the product photo. The front faces the viewer, turned about 25° so the right side shows. The eye is at roughly mid-height, with gentle perspective.
- **Spacing:** keep at least 40 px between parts and 80 px from the edges. Exact positions may shift; the site reads every part's position from its layer.
- **Scale:** the panels, frame and column are each about 60–70% of the image height. Every part must be big enough to recognise, even in the swipe strip on phones.

---

## 6. Part list (layer file names, and what the site will show)

Use these 13 file names in `layers/`. The last three columns are for the site developer; the facts come from the product specs in `content/pages.json`.

| # | Layer file | What to draw | Name on the site | What it does | Facts on the card |
|---|---|---|---|---|---|
| 1 | `rear-door.webp` | Rear door, cabinet colour, two groups of vent louvres, a recessed lock handle | Rear door | Service access from behind, vented for airflow | 1.2 mm door · GI 120 GSM steel |
| 2 | `frame.webp` | Open galvanised-steel box frame with bolted corners | Structural frame | Carries every part and bolts to the base | 2.0 mm base frame · 1.6 mm body frame |
| 3 | `cooling.webp` | Two large fans on a finned heat sink | Cooling | Pulls air through to keep the power modules in range outdoors | −30 °C to +55 °C · de-rating above 55 °C |
| 4 | `control.webp` | Green controller board, small modem, stub antenna | Control and communication | Runs each session and talks to your CMS | OCPP 1.6J, upgradable to 2.x · Wi-Fi, Ethernet, 4G · keeps working offline |
| 5 | `power-modules.webp` | Rack of identical silver modules (count per set in [INSIDE]), orange cables | Power modules | Turn AC from the grid into DC for the car | A: 2–4 × 30 kW · B: 6 × 30/40 kW · C: up to 360 kW · ≥ 95% peak efficiency |
| 6 | `dc-output.webp` | Two separate columns of DC contactors and fuses, insulation monitor, orange cables | DC output and protection | Feeds the two guns and keeps them isolated from each other | 150–1000 V DC · each output isolated (IEC 61851-23) · power shared between guns |
| 7 | `ac-input.webp` | Isolator, surge protector, residual-current breaker, terminal block, black cables | AC input and distribution | Takes the 3-phase supply and protects it | 415 VAC, 3-phase · max 140 / 270 / 405 kVA (A / B / C) · surge and residual-current protection |
| 8 | `inner-sheet.webp` | Plain galvanised inner steel panel with a few cable cut-outs | Inner safety sheet | Separates the high-voltage parts from the user side | 1.2 mm internal sheet |
| 9 | `side-panel.webp` | Side panel with the louvres, as on the product photo | Side panel | Lets air in and out while keeping rain and dust out | IP55 |
| 10 | `front-door.webp` | Front door with light bar, trim, holster pockets, graphic and an opening for the screen. Logo area blank until step 3 of §7 | Front door | The tough outer shell drivers see | IK10 · fire-resistant polyester coat, 80–100 µm |
| 11 | `interface.webp` | Touchscreen in its bezel (soft green glow, nothing readable), RFID pad, red e-stop, with the cover glass included | Screen, card reader and emergency stop | Where drivers start, follow and stop a charge | 10.1-inch touch, IK08 · RFID, app and OTP, Auto Charge · 1 emergency stop |
| 12 | `guns.webp` | Two CCS2 guns with thick black cables in loose loops | Two CCS2 guns | Charge two vehicles at once | CCS2 · 5.5 m usable cable · per gun: A 250 A · B up to 375 A · C 375 A, boost 500 A |
| 13 | `base.webp` | Base plinth in the trim colour, with a sealed cable-entry plate | Base | Bolts to the foundation and seals the cable entry | 1100 × 2000 × 850 mm (W × H × D) |

**Why the cover glass isn't a separate part:** clear glass doesn't cut out cleanly and is too hard to see to hover. It stays part of #11.

**Where the sets differ:**
- **Set A:** holsters on both sides of the front door (#10). 4 power modules (#5).
- **Set B:** the guns dock in the centre of the front panel (#10 has two gun sockets in the middle). The cable bracket belongs to the side panel (#9). 6 power modules (#5).
- **Set C:** holsters on the left and right front edges (#10). Dense power rack (#5). Lime base (#13).

---

## 7. How to make a set, step by step

Follow this order. Each step depends on the one before.

**Step 1: generate E2 (the exploded master).** Attach the product photo for the set and `exploded-style-parts.png`. Generate wide (2:1) and keep regenerating until every rule in §3 passes. The prompt for Set C is below. For Sets A and B, swap the look block and the part details from §6.

> Exploded technical product render of the charging cabinet in the attached product photo, taken apart with every part floating in mid-air, in the photoreal style of the attached exploded-view reference but **with no labels, numbers or lines**. Parts float from left to right, back of the cabinet on the left and front on the right, centred on one horizontal line at mid-height. Three-quarter front view at the same angle as the product photo, gentle perspective. Flat, plain deep green-black background (#0E1C18) with nothing on it. Every part has clear empty space around it; no part touches or overlaps another; nothing near the image edges. [LOOK-C] Parts, left to right: (1) the rear door in charcoal powder coat with two groups of vent louvres and a recessed lock handle; (2) the open galvanised-steel box frame; then (3–7) one vertical column of the inside parts, spaced apart top to bottom: (3) two large cooling fans on a finned heat sink, (4) a green controller circuit board with a small modem and stub antenna, (5) a dense rack of identical slim silver power modules, each with a small fan grille, with muted orange high-voltage cables, (6) two clearly separate columns of DC contactors and fuses with an insulation monitor, joined by orange cables, (7) a mounting plate with a main isolator switch, surge protector, residual-current breaker and terminal block, with thick black cables; (8) a plain galvanised inner steel sheet with a few cable cut-outs; (9) the charcoal side panel with vertical louvre slots in its lower part; (10) the charcoal front door with the lime left-edge strip, the lime light bar across the top, a plain blank area below the light bar, the opening for the screen, holster pockets on the left and right edges, and lime and grey speed-line dashes in the lower half; (11) the interface module: a wide touchscreen in a black bezel glowing soft green with nothing readable, a square RFID pad with a contactless symbol and a small red emergency-stop button; (12) two CCS2 charging guns with thick black cables in loose loops. Under the frame, slightly forward, floats (13) the lime base plinth with a sealed cable-entry plate. [INSIDE] Even soft studio light from the top left, photoreal powder coat, galvanised and brushed steel, copper and rubber, crisp detail, product catalogue quality.
>
> Negative: [NEG]

**Step 2: upscale E2 to exactly 2400 × 1200.** If the tool gave a different ratio, extend the plain background to 2:1. Never stretch the image. Do this **before** cutting anything, so every file comes from the same final picture.

**Step 3: paste the real logo onto the front door.** In the blank area below the light bar on part 10, paste the real logo.
- Set C (dark front): `assets/brand/logo-full-white.svg`.
- Sets A and B (cream front): `assets/brand/logo-full.svg`.
- Bend it to match the door's angle (perspective warp) and size it as on the product photo.
- Use only the "envizon" wordmark and the green "ev" pill (`#19AA4B`). Leave out any tagline in the file, as on the product photo.
- Never let the image tool draw or redraw the logo.

**Step 4: cut out the 13 layers (E4).** Use a segmentation tool (such as SAM or Photoshop's object selection), then tidy by hand.
- Each layer is a 2400 × 1200 transparent file holding **only** that part, in exactly the same position.
- Edges are smooth with no dark fringe, and there is no shadow in the transparent area.
- Name the files as in §6.

**Step 5: make E1 (assembled).** Give the tool E2 as the input image, plus the product photo:
> The same charger, fully assembled and standing upright in the centre of the image, at the same camera angle, light and scale as the attached exploded image, on the same flat plain deep green-black background (#0E1C18) with nothing else in frame. [LOOK-C] Both guns holstered, cables looping down. The real logo area left blank.
>
> Negative: [NEG]

Then paste the logo as in step 3. The charger should be about the same height as the frame in E2. Small differences are fine, because E1 only crossfades.

**Step 6: make E3 (X-ray).** Give the tool E1 as the input image, plus `exploded-style-cutaway.png`:
> The same image, unchanged in position, angle, scale and background, but the front-left two-thirds of the charger's shell turns to frosted translucent glass with a clean, slightly irregular edge where it meets the solid shell on the right, revealing the inside parts. [INSIDE] Inside, top to bottom: cooling fans, controller board and modem, the power module rack, the two separate DC output columns, the AC input plate. The screen, RFID pad, emergency stop, holsters, guns, light bar and logo stay fully solid. Soft rim light on the glass edges, crisp photoreal internals, no labels, no arrows.
>
> Negative: [NEG], airflow arrows

Overlay E3 on E1 at 50%: the outline should match.

**Step 7 (optional): make E5 close-ups.** One per part, 1200 × 1200, named as in §6 but in `detail/`.
> Photoreal close-up product photograph of the [part name from §6] of the attached charger, [what to draw from §6], macro lens, shallow depth of field, soft top-left key light, fine surface detail, background falling off to deep green-black (#0E1C18). [LOOK-C]
>
> Negative: [NEG]

---

## 8. Check before you deliver

- [ ] E2 has all 13 parts in the order in §5, with at least 40 px between parts and at least 80 px from every edge.
- [ ] E2's background is plain `#0E1C18`: no floor, glow, shadows, guide lines or screws.
- [ ] E1, E2, E3 and all 13 layers are exactly 2400 × 1200.
- [ ] Every layer has transparency, holds only its own part, and has clean edges with no dark fringe.
- [ ] Stack all 13 layers over a plain `#0E1C18` background. It should look the same as E2, with no part shifted.
- [ ] No text, numbers, labels or circles in any file. The only lettering is the real logo on the front door (pasted, not generated).
- [ ] Two separate DC output columns. Orange only on high-voltage cables. Exactly two CCS2 guns.
- [ ] It is clearly **this** charger: put E1 next to the product photo and compare the colours, light bar, trim, front panel, holsters and base.

When the files arrive, the site developer runs an automatic check on these points:
- every file is the right size;
- the layers have transparency;
- no two layers overlap;
- every part is at least 40 px from its neighbours.

**Send back:** a list of every file with its size, plus anything you're unsure about.

---

## 9. What the site developer builds once the files exist

- **Parts content:** a `parts` list in `content/pages.json` holding the table in §6, with the per-model facts taken from each product's specs.
- **Build step:** `build.mjs` crops each layer to its part (to keep the page light) and records where it sits. It also works out each part's hover area from the transparent pixels, so nobody places hotspots by hand.
- **Markup:** the section itself, with the stage (stacked layers), the parts list as buttons, the detail card, and the dashed guide lines and floor glow drawn in code.
- **Script:**
  - the scroll sequence (assembled → X-ray → exploded);
  - idle floating, mouse depth drift, hover lift and glow;
  - pinning a selection, keyboard control and the phone swipe strip;
  - the reduced-motion fallback.

---

## 10. Engineering note

The inside parts are illustrative, drawn from the public datasheet. Before launch, the client's engineers should confirm the following, and say whether the power-module count can be shown:
- the parts list;
- the module counts;
- the two isolated DC outputs.

## 11. Questions for the client (needed before Sets A and B)

1. **Emergency stop and RFID on Sets A and B.** The 60/120 and 180/240 product photos show no emergency stop and no RFID pad, but the datasheet says every unit has both. Should part 11 add them, or follow the photos?
2. **Section placement.** The plan is one section on each product page, between the overview and the key features. Should Set C also replace or sit next to the homepage 3D tour?
