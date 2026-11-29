# Antigravity: "Inside the NEO" image brief (v3, 20 images)

**Your task:** generate the images below and save each one with the exact file name, folder and pixel size given. Work in priority order (P1 first). Don't edit any HTML, CSS or JSON, and don't overwrite any existing file unless the brief says so. The site owner reviews every image before anything goes live.

**Why:** the client wants the product to look engineered, not just styled. Two reference images set the look: an **X-ray cutaway** (the shell turns to frosted glass and the internals show through) and an **exploded view** (every layer of the cabinet floats apart along dashed guide lines on a dark background). This brief takes that look and applies it to the **real Envizon NEO Smart Series** cabinet. It also fixes the remaining scene photos that show a lookalike charger instead of the NEO.

**The one big difference from the references:** the references print numbers, labels, a legend and a "power flow" box inside the image. **Ours have no text, numbers or callout circles at all.** The website draws every label, number and diagram in code so it stays sharp, readable on phones, translatable and accurate. If your model adds a label, a number or a badge, regenerate.

---

## A. Rules for every image

### A1. The NEO look (paste this block wherever a prompt says `[NEO-LOOK]`)

> A tall floor-standing rectangular DC fast charging cabinet, 1100 mm wide × 2000 mm tall × 850 mm deep, as tall as an adult, with softly rounded top corners. The front face is warm cream powder coat. The right side is a brand-green panel with two groups of horizontal louvred vents, one high and one low, and the green wraps around the top-right edge. A blank logo plate sits at the top of the front face. Below it, a green shield-shaped bezel (wide at the top, tapering to a point at the bottom) frames a near-square touchscreen glowing with a soft two-column layout, with a thin vertical light bar on each side of the bezel. Inside the bezel's lower point are a contactless RFID symbol and a small QR square. Below the bezel is a red emergency-stop mushroom button on a yellow ring. At mid-height, two rectangular holsters sit side by side, each a recessed cream pocket outlined in green with a short green status light above it, each holding a CCS2 charging gun with a cream grip and a green accent. Thick black cables leave the upper left and upper right edges of the cabinet and drop in a wide loop to each gun. Two thin green circuit-trace lines with dot ends and a green diagonal band cross the lower front. The cabinet stands on a brushed-steel plinth.

**Reference:** attach `docs/reference/neo-180-240.webp` to every prompt. It is cut out of the client's brochure (reference only, not used on the site) and it is the real product, so match it over anything written here. For a 60/120 kW image, also attach `docs/reference/neo-60-120.webp`; for 360 kW, attach `docs/reference/neo-360.webp`.

### A2. What sits inside a NEO (for X-ray and exploded images only)

This is what the published datasheet supports. Draw these parts and nothing else.

| Zone (top → bottom) | What's there |
|---|---|
| Roof | Exhaust fans under a vented top. Hot air leaves upwards. |
| Upper front, behind the screen | Charger controller board (green PCB), a communications module with a small antenna (4G, Wi-Fi, Ethernet), and the touchscreen's back. |
| Middle | **The power module rack**: identical rectangular silver modules stacked in slots, each with a small fan on its face. 60/120 kW has **4 slots**, 180/240 kW has **6 slots**. |
| Lower middle | DC output: two separate output paths, one per gun, each with DC contactors, fuses and an insulation monitor. Keep the two paths visibly apart (the guns are isolated from each other). |
| Bottom | AC input: main isolator switch, surge protection, residual-current device, a terminal block, and thick incoming 3-phase cables rising through a sealed gland in the plinth. |
| Cabling | Orange sheathed cables for high-voltage DC, black for AC. Neat runs, cable ties, no loose ends. |
| Airflow | Cool air enters through the lower green louvres and leaves through the roof. Show it, if at all, as soft translucent mint arrows. |

### A3. Indian context (scene images)

- Right-hand-drive cars in white or light grey: compact SUVs, hatchbacks, sedans. Electric delivery vans, trucks, coaches.
- Indian commercial architecture with a Bengaluru or Hyderabad feel, neem and palm planting.
- People wear plain clothes with no logos, are mid-task and never look at the camera.

### A4. Colour

| Token | Hex | Use |
|---|---|---|
| Night | `#0E1C18` | Background of every dark image, and all shadows. Never pure black. |
| Charger green | `#4E9A1E` → `#71BF45` | Only the charger's own green panels, bezel and stripes. |
| Glow green | `#16B14C` | Only emitted light: screen glow, status lights, glowing guide lines and slab edges. |
| Cream | `#F6F3EC` | The charger's body, and the background of light cut-outs. |
| Frost | translucent white, ~25% | The X-ray shell. |
| HV orange | muted `#D9822B` | **Only** high-voltage cable sheathing inside X-ray and exploded images. Nowhere else. |

No golden hour, no warm yellow light, no green-painted walls or ground.

### A5. Styles

| Code | Style |
|---|---|
| **XRAY** | Technical product illustration in the style of the first reference. Camera, angle and crop identical to the attached NEO reference. The front-left two-thirds of the shell becomes frosted translucent glass with a clean, slightly irregular edge where it meets the solid cream and green shell on the right. The screen, bezel, e-stop, holsters and guns stay fully solid and in place. Internals are crisp, photoreal and evenly lit, with soft rim light on the glass edges. Flat **Night** background. |
| **EXPLODE** | Exploded axonometric technical render in the style of the second reference. Parts float apart along one axis, connected by thin dashed alignment lines and small floating screws. Even studio light from the top left, soft shadows, photoreal metal and powder coat. Flat **Night** background with a faint green floor glow under the plinth. |
| **MACRO** | Photoreal close-up product photography of one part of the NEO. Macro lens, very shallow depth of field, soft top-left key light, fine surface detail (powder-coat texture, brushed steel, rubber grip). Background falls off to **Night**. |
| **CUT** | Studio product render on a transparent background (or a flat, evenly lit `#F2F2F2` that is then removed cleanly). Soft contact shadow kept as a semi-transparent layer. |
| **DOC** | Photoreal documentary photo at blue hour or early dusk, with a cool neutral grade and shallow depth of field. The left 40% of the frame falls off into **Night** so white headline text can sit there. Subject in the right 55%, and the centre-right must survive a 4:5 portrait crop for phones. |

### A6. Negative prompts (append the matching one)

- **NEG-ALL:** text, letters, numbers, labels, captions, legend, callout circles, numbered markers, logos, watermark, brand badges, readable signage, readable screen text, number plates, wall-mounted charger, wallbox, home socket, Type 2 socket, coiled home cable, chrome charger, sci-fi charger, neon, holograms, lightning-bolt icons, energy particles, light trails, lens flare, golden hour, warm yellow light, gold trim, teal-and-orange grade, left-hand drive, snow, warped connector, extra cables, cables going nowhere, extra guns, more than two guns, extra fingers, distorted hands, people looking at camera, stock smile, oversaturated green, green walls or ground
- **NEG-TECH:** NEG-ALL + infographic, diagram box, UI panel, arrows with text, blueprint grid, white background, gradient background, room, floor texture, clutter, cartoon, low-poly, wires floating in air, random components, steam, smoke, sparks, glowing circuitry everywhere
- **NEG-CUT:** NEG-ALL + background scene, floor texture, room reflections, cropped cables, cropped plinth
- **NEG-DOC:** NEG-ALL + Western suburb, apartment blocks, orange accents

### A7. Export

- WebP, quality 85, sRGB, at the **exact pixel size listed**. Generate at the listed aspect ratio, then resize or crop. Never stretch.
- Cut-outs keep transparency.
- New tech images go in a new folder, `assets/img/tech/`.

---

## B. The images

### P1 · Inside the NEO (new)

#### 01 · `assets/img/tech/neo-180-240-xray.webp`
**XRAY · 1020×2057 (same 425:857 ratio as `neo-180-240.webp`).** Goes on the homepage "inside" tour and the 180/240 kW product page overview, where it swaps in for the solid render.

**Method:** use `docs/reference/neo-180-240.webp` as the **input image and edit it**. Don't generate from scratch. The cabinet outline, screen, holsters, guns and cables must stay in **exactly** the same place, so the solid and X-ray views line up when the page crossfades between them. The page's hotspots are positioned on that outline.

> Technical X-ray cutaway illustration of the Envizon NEO Smart Series 180/240 kW DC fast charger. [NEO-LOOK] Keep the exact camera, angle, crop and silhouette of the input image. The front-left two-thirds of the cream shell has become frosted translucent glass with a clean edge, revealing the interior, while the right green side panel, the shield bezel and screen, the emergency stop, both holsters and both guns stay solid. Inside, from top to bottom: exhaust fans under the vented roof; a green controller circuit board and a small communications module with an antenna behind the screen; a rack of **six** identical silver power modules stacked in the middle, each with a small fan on its face; below them, two clearly separate DC output paths, each with contactors, fuses and an insulation monitor; at the bottom, a main isolator switch, surge protection, a residual-current device and a terminal block, with thick incoming cables rising through a sealed gland in the plinth. Orange sheathed high-voltage DC cables and black AC cables in neat tied runs. Soft translucent mint arrows show cool air entering the lower green louvres and leaving through the roof. Crisp photoreal internals, even studio light, soft rim light on the glass edges, flat deep green-black background.
>
> Negative: NEG-TECH

#### 02 · `assets/img/tech/neo-60-120-xray.webp`
**XRAY · 1020×1991 (same 413:806 ratio as `neo-60-120.webp`).** Goes on the 60/120 kW product page overview. Use `neo-60-120.webp` as the input image. Same method and prompt as 01, with one change:

> …a rack of **four** module slots in the middle, all four filled with identical silver power modules…

Negative: NEG-TECH

#### 03 · `assets/img/tech/neo-360-xray.webp`
**XRAY · 1020×2141 (same 434:911 ratio as `neo-360.webp`).** Goes on the 360 kW product page overview. Use `neo-360.webp` as the input image. Same method and prompt as 01, with these changes:

> …a full-height rack of identical silver power modules filling the whole middle of the cabinet, denser than the 180/240, on heavier orange high-voltage cables…

The datasheet doesn't publish the 360 kW module count, so don't make the count a focal point.

Negative: NEG-TECH

#### 04 · `assets/img/tech/neo-exploded.webp`
**EXPLODE · 2400×1500 (16:10).** Goes in a new "How it's built" band on every product page, next to the enclosure and construction specs. Keep all parts inside the central 80% of the width so the image still reads on a phone.

> Exploded axonometric technical render of the Envizon NEO Smart Series DC fast charger, every layer floating apart from back-left to front-right along one diagonal axis, joined by thin dashed alignment lines and small floating screws, on a flat deep green-black background with a faint green floor glow. [NEO-LOOK] The parts, from back to front: the rear door, a cream panel with horizontal vents; the galvanised steel body frame; the internal mounting sheet; the power and control assembly, a tall open chassis with a stack of silver power modules with small fans, a green controller board, contactors and breakers linked by orange high-voltage and black AC cables; the brand-green right side panel with its louvres; the cream front enclosure with the blank logo plate, the two holster pockets and the green circuit-trace lines; the near-square touchscreen; the green shield-shaped bezel with its light bars, RFID symbol and QR square; a clear toughened glass cover; the red emergency-stop button with yellow ring; the two CCS2 guns with their thick black cables, lying in a loop beside the front enclosure. Below the stack, the brushed-steel plinth floats apart into a sealed cable-entry plate and its base. In the lower-left corner, a small fully assembled NEO stands upright for reference. Even top-left studio light, soft shadows, photoreal powder coat, brushed steel and rubber.
>
> Negative: NEG-TECH

#### 05 · `assets/img/tech/power-module.webp`
**CUT · 1200×900 (4:3), transparent.** Goes in the "Power and output" module rack on the 60/120 and 180/240 pages, one image per slot.

> Studio product render of a single rectangular EV charger power module, a slim brushed-aluminium box about the size of a small suitcase lying flat, three-quarter front view from slightly above. The front face has a small round fan grille, two tiny status LEDs (one glowing soft green) and two recessed handles; the rear has heavy terminal connectors. Clean, industrial, precise. Soft top-left key light, soft contact shadow, transparent background.
>
> Negative: NEG-CUT

### P2 · Detail macros for the feature cards

**MACRO · 1200×1200 (1:1) each.** One per feature card on the product pages, in this order. All four use the same lighting and grade so they read as one set.

| # | File | Feature card | Prompt (append NEG-ALL) |
|---|---|---|---|
| 06 | `assets/img/tech/detail-power.webp` | Output power | Close-up of the open NEO cabinet: a stack of silver power modules in their rack, small fans on each face, one status LED glowing soft green per module, orange high-voltage cables tied neatly down one side. The cream door edge is just visible at the left of frame. |
| 07 | `assets/img/tech/detail-guns.webp` | Dynamic load switching | Close-up of the two holsters on the NEO's cream front face, both green status lights glowing. The left gun sits holstered; the right gun is lifted halfway out by a hand in a plain grey sleeve, its thick black cable curving away. Shallow focus on the CCS2 pins. |
| 08 | `assets/img/tech/detail-interface.webp` | Tap, scan or plug in | Close-up of the green shield bezel: the near-square touchscreen glowing with a soft two-column layout and no readable text, the vertical light bars, the RFID symbol and QR square. A hand holds a plain white RFID card just in front of the RFID symbol. The red emergency stop is just visible at the bottom edge. |
| 09 | `assets/img/tech/detail-enclosure.webp` | IP55, IK10, outdoors | Close-up of the top-right edge of the NEO where the cream front meets the green louvred side panel. Fine rain droplets bead on the powder coat and run off the louvres. Blue-hour light, wet ground reflections out of focus below. |

### P3 · Sharper product renders (only if the owner asks for them)

The site no longer shows the five brochure cut-outs (they were too soft; they now live in `docs/reference/` as references only). **The best fix is the client's original render files.** Make these only if the owner says those aren't available.

| # | File | Input image |
|---|---|---|
| 10 | `assets/img/hd/neo-60.webp` | `docs/reference/neo-60.webp` |
| 11 | `assets/img/hd/neo-60-120.webp` | `docs/reference/neo-60-120.webp` |
| 12 | `assets/img/hd/neo-180-240.webp` | `docs/reference/neo-180-240.webp` |
| 13 | `assets/img/hd/neo-360.webp` | `docs/reference/neo-360.webp` |
| 14 | `assets/img/hd/neo-480.webp` | `docs/reference/neo-480.webp` |

**CUT · same aspect ratio as the input, 1000 px wide, transparent.** Save to the new `hd/` folder; never overwrite the originals.

**Method:** upscale and restore the input image. Don't redesign it. Same silhouette, proportions, colours, camera and crop, so the page hotspots still line up.

> Restore and upscale this product render of an Envizon NEO Smart Series DC fast charger to crisp studio quality. Keep the silhouette, proportions, colours, camera angle and crop exactly the same. Sharpen the powder-coat texture, the louvres, the bezel edges, the holsters, the CCS2 guns and the cables. If the logo or the screen text can't be reproduced exactly, leave the logo plate blank and the screen as a soft two-column layout. Transparent background.
>
> Negative: NEG-CUT + redesign, different proportions, different colours, extra parts

### P4 · Scene heroes that still show a lookalike charger (replace)

**DOC · 2560×1440 (16:9) each.** These overwrite existing files, so first copy each original to the same name with `.old.webp` (for example `hero-about.old.webp`). Keep the subjects the same so the existing image descriptions on the site stay true.

#### 15 · `assets/img/gen/hero-about.webp` · About page
> Photoreal dusk photograph at an Indian commercial charging site. Two Indian engineers in plain dark work shirts commission a NEO Smart Series DC fast charger: one reads a tablet, the other has the charger's side door open and checks inside with a torch. [NEO-LOOK] A white compact SUV is plugged into one gun with a single CCS2 cable. Both are mid-task and not looking at the camera. The left 40% falls into deep green-black shadow. Cool neutral grade, shallow depth of field, 35 mm lens.
>
> Negative: NEG-DOC

#### 16 · `assets/img/gen/hero-partners.webp` · Partners page
> Photoreal early-evening photograph of an Indian EV charger partner showroom with a glass front. Two NEO Smart Series DC fast chargers stand on display on a polished concrete floor, screens glowing. [NEO-LOOK] Two Indian business people in smart casual clothes talk beside them, one gesturing at a charger, neither looking at the camera. Warm-neutral interior light balanced by cool dusk outside. The left 40% falls into deep green-black shadow. Shallow depth of field, 35 mm lens.
>
> Negative: NEG-DOC

#### 17 · `assets/img/gen/hero-contact.webp` · Contact page
> Photoreal dusk photograph at an open-air EV charging hub in India. An Indian field-support engineer in his late 30s, in a plain dark-grey polo with no logo and a tablet under one arm, stands in profile talking on a phone beside a NEO Smart Series DC fast charger. [NEO-LOOK] A white sedan charges on one CCS2 cable behind him. Calm and mid-conversation, not looking at the camera. The left 40% falls into deep green-black shadow. Cool neutral grade, shallow depth of field, 50 mm lens.
>
> Negative: NEG-DOC

#### 18 · `assets/img/gen/hero-solutions.webp` · Solutions page
`hero-solutions.old.webp` already exists, so save the current file as `hero-solutions.v2.webp` instead.
> Photoreal wide blue-hour photograph of one continuous Indian commercial site from a slightly elevated angle. Left-centre: a retail forecourt where a white hatchback charges at a NEO Smart Series DC fast charger. Middle: a fleet bay where two white electric vans charge at two NEO chargers under a slim canopy. Far right, through trees: a highway-side charging canopy. Every charger is the same cabinet: [NEO-LOOK] Office and retail buildings only. The left 40% falls into deep green-black shadow. Cool neutral grade.
>
> Negative: NEG-DOC

### P5 · Dark "tech" hero for the chargers page (optional)

#### 19 · `assets/img/tech/neo-xray-hero.webp`
**XRAY · 2560×1440 (16:9).** An alternative /chargers hero that leads with engineering. Place the cabinet in the right 45% of the frame; the left 50% is empty Night for the headline.

> Technical X-ray cutaway of an Envizon NEO Smart Series DC fast charger standing slightly turned to the left, positioned in the right half of a wide frame, on a flat deep green-black background with a faint green floor glow. [NEO-LOOK] The front-left of the shell is frosted translucent glass revealing the rack of silver power modules with small fans, the green controller board, contactors and orange high-voltage cables, with soft mint airflow arrows from the lower louvres to the roof. Screen, bezel, holsters and guns stay solid. Crisp photoreal internals, rim light on the glass edges. The left half of the frame is completely empty.
>
> Negative: NEG-TECH

#### 20 · `assets/img/tech/neo-exploded-phone.webp`
**EXPLODE · 1200×1800 (2:3).** A phone version of 04: the same parts and order, but exploded **vertically** (roof at the top, plinth at the bottom) so the image reads at phone width. Use 04's prompt, replacing "back-left to front-right along one diagonal axis" with "top to bottom along one vertical axis, with the front parts offset slightly to the right".

Negative: NEG-TECH

---

## C. Don't generate these (they're built in code)

- Callout numbers, part labels and the legend for the X-ray and exploded views.
- The "power flow" diagram (grid → rectifier → DC-DC → vehicle).
- Any spec value, kW figure or model name.
- Icons.

If an image seems to need any of these to make sense, leave a clean empty area for them instead.

---

## D. Before you deliver

Check every image against this list. Regenerate any that fail.

- [ ] It looks like the attached NEO reference: cream front, green right side with louvres, green shield bezel, **two** holsters side by side, red e-stop on a yellow ring, steel plinth.
- [ ] No text, numbers, labels, logos or callout circles anywhere.
- [ ] X-rays 01–03: the silhouette lines up with the input image. Overlay them at 50% opacity to check. Module slots: **4** for 60/120, **6** for 180/240.
- [ ] Two separate DC output paths are visible in 01–04.
- [ ] Orange appears only on cables inside the tech images.
- [ ] Exact pixel size, WebP, transparency kept on cut-outs.

Then list every file you saved with its pixel size, and flag anything you're unsure about.

**Engineering check:** the internal layouts in 01–05 and 19–20 are illustrative and built from the public datasheet. Send them to the client's engineering team to confirm before they go live.

---

## E. Going live (for whoever runs the site, after the owner approves)

- **P4 (15–18):** live as soon as you run `node build.mjs`. These slots are already approved in `content/images.json`.
- **P1, P2, P5 (01–09, 19–20):** these are new placements, so the page templates need small changes (the X-ray crossfade on the tour and product overview, the "How it's built" band, the module rack images, and photos on the feature cards). Ask the site developer to wire them once the files are in `assets/img/tech/`.
- **P3 (10–14):** product pages are image-free for now, so these need the site developer to add product images back to the templates after a side-by-side check against the references.
