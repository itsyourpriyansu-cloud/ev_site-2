> **Superseded by [`docs/exploded-view-brief.md`](exploded-view-brief.md)** (5 Dec 2026). This brief shows the old NEO cabinet; the new one covers the three EnviQ Smart Series cabinets and adds floating layers.

# Antigravity: "Inside the NEO" explorer images (hover section)

**Your task:** generate the images below for one interactive section, and save each with the exact file name, folder and pixel size given. Don't edit any HTML, CSS or JSON. The site developer builds the section from these files afterwards.

**Read first:** `docs/antigravity-image-prompts-v3.md`, sections **A1** (`[NEO-LOOK]`), **A2** (what sits inside a NEO), **A4** (colour) and **A6** (negative prompts). Every rule there applies here. The real product reference is `docs/reference/neo-180-240.webp`; attach it to every prompt.

---

## 1. What the section does

A new section, **Inside the NEO Smart Series**, sits on each product page between the overview and the key features.

| State | What the visitor sees |
|---|---|
| **On arrival** | The assembled NEO, centred on a dark stage. As the section scrolls into view, it crossfades into the exploded view: every part separated along one horizontal line. |
| **Hover a part** (desktop) | That part brightens with a soft green edge glow and lifts 6 px. Every other part dims to about 35%. A detail card beside the stage shows the part's name, what it does, and 2–3 datasheet facts for this model. |
| **Hover a name** in the parts list | The same highlight, so the list and the picture always agree. |
| **Click or tap** | Pins the selection, so it stays when the pointer leaves. Click again or press Esc to clear it. |
| **Keyboard** | The parts list is a set of buttons. Tab or the arrow keys move through the parts, and the stage follows. |
| **Phone** | The exploded image sits in a horizontal scroll strip. Tapping a part in the list scrolls the strip to it and highlights it. The detail card appears under the strip. |
| **Model switch** | On the 60/120 kW page the power rack shows 4 modules; on 180/240 kW it shows 6; on 360 kW it shows the full rack. Only the rack layer changes. |
| **Reduced motion** | No crossfade or lift. The exploded view shows straight away, and the highlight is brightness only. |

**How the highlight works (why the files must be layered):** the page stacks one transparent image per part exactly on top of the exploded picture. Hovering a part dims the base picture and shows that part's layer at full brightness. The site works out each part's hover area from the layer's transparent pixels, so **every layer must line up pixel-for-pixel with the exploded picture**, and parts must not touch.

---

## 2. The files

| # | File | Size | Background |
|---|---|---|---|
| E1 | `assets/img/explore/neo-assembled.webp` | 2400×1200 | Night `#0E1C18` |
| E2 | `assets/img/explore/neo-exploded.webp` | 2400×1200 | Night `#0E1C18` |
| E3 | `assets/img/explore/layers/<part>.webp` × 11 (see §4) | 2400×1200 each | Transparent |
| E4 | `assets/img/explore/layers/power-rack-4.webp`, `power-rack-6.webp`, `power-rack-full.webp` | 2400×1200 each | Transparent |
| E5 | `assets/img/explore/neo-xray.webp` (optional) | 2400×1200 | Night `#0E1C18` |

WebP, quality 88, sRGB. Layers keep full transparency (alpha), with no shadow baked into the transparent area.

**The rules that make the interaction work:**

1. **Same canvas.** E1, E2, E5 and every layer are exactly 2400×1200, with the same camera and the same scale.
2. **Layers are cut out of E2. Don't generate them separately.** Generate E2 once, then segment each part out of that exact image (for example with a segmentation tool such as SAM) into its own transparent file at the same canvas size, leaving the part's pixels where they are. Generating parts one by one won't line up.
3. **Clear gaps.** In E2, every part has at least 40 px of empty background around it, and parts never overlap. Thin dashed guide lines and floating screws may cross the gaps; leave them in E2 only, not in the layers.
4. **One horizontal axis.** Parts float left to right, back of the cabinet to front, all centred on one horizontal line at about 45% of the height. The base sits below the line, under the frame.
5. **No text, numbers, labels, callout circles or leader lines.** The site draws all of that. (The reference images you've seen have labels; ours must not.)
6. **E1 is the same cabinet assembled**, standing where the frame sits in E2, at the same scale, so the crossfade reads as the parts flying apart.

---

## 3. Prompts

### E2 · Exploded view (make this first)
> Exploded technical product render of the Envizon NEO Smart Series DC fast charger, every part floating apart **left to right along one horizontal axis** at mid-height, from the back of the cabinet on the left to the front on the right, on a flat deep green-black background (#0E1C18) with a faint green floor glow. Thin dashed alignment lines run through the centre of each part along the axis, and small screws float between neighbouring parts. Every part has clear empty space around it and no part overlaps another. [NEO-LOOK] The parts, in order from left to right: (1) the rear door, a cream panel with horizontal vents; (2) the galvanised steel structural frame, an open box frame; (3) the AC input and distribution plate, with a main isolator switch, surge protection, a residual-current device, a terminal block and thick black incoming cables; (4) the power module rack, six identical slim silver power modules stacked vertically, each with a small fan on its face and orange high-voltage cables; (5) the DC output and protection plate, two clearly separate columns of contactors, fuses and an insulation monitor, joined by orange cables; (6) the cooling assembly, two large fans over a finned heat-sink; (7) the control and communication board, a green controller circuit board with a small modem and antenna; (8) the brand-green side panel with two groups of louvred vents; (9) the cream front enclosure, with the blank logo plate, the two holster pockets outlined in green, the green circuit-trace lines and diagonal band, and an opening for the screen; (10) the interface assembly, the green shield-shaped bezel holding the near-square touchscreen glowing with a soft two-column layout, the light bars, the RFID symbol and QR square, and the red emergency-stop button on a yellow ring; (11) the two CCS2 charging guns with their thick black cables coiled in a loose loop. Below the frame, slightly forward, floats (12) the brushed-steel plinth with a sealed cable-entry plate. Even top-left studio light, soft shadows, photoreal powder coat, brushed steel, copper and rubber, crisp detail.
>
> Negative: NEG-TECH + overlapping parts, parts touching, labels, leader lines, numbered circles, legend, title text, vertical stacking, parts out of order

### E1 · Assembled (same canvas)
**Method:** after E2 is approved, generate E1 with the same camera, light and scale, with the assembled cabinet standing where the frame (part 2) sits in E2.
> The same Envizon NEO Smart Series DC fast charger, fully assembled and standing upright, three-quarter front view turned slightly to the left, on the same flat deep green-black background with the same faint green floor glow, the same camera, lighting and scale as the exploded render. [NEO-LOOK] Both CCS2 guns holstered, cables looping down. Nothing else in frame.
>
> Negative: NEG-TECH

### E3 · Part layers (segment from E2)
Cut each part out of E2 into its own 2400×1200 transparent file. Keep its pixels in exactly the same place. Each file holds **only** that part: no guide lines, no screws, no floor glow, no other part.

### E4 · Power rack variants
Start from the `power-rack` layer (part 4). Edit it into three versions, keeping the same outline, position and size:
- `power-rack-4.webp`: four module slots, all four filled (60/120 kW).
- `power-rack-6.webp`: six slots, all filled (180/240 kW). This is the same as the layer from E2.
- `power-rack-full.webp`: the rack visibly denser, with more modules in the same outline (360 kW). Don't make the module count a focal point; the datasheet doesn't publish it.

### E5 · X-ray (optional)
> The same assembled NEO as E1, same canvas, camera, light and scale, with the front-left two-thirds of the shell turned to frosted translucent glass revealing the parts in the A2 table of the v3 brief. Screen, bezel, e-stop, holsters and guns stay solid.
>
> Negative: NEG-TECH

---

## 4. Part map (layer files and the copy the site will show)

The detail card copy comes from the published datasheet. "Per model" values change with the page.

| # | Layer file | Name on the site | What it does | Datasheet facts shown |
|---|---|---|---|---|
| 1 | `rear-door.webp` | Rear door | Service access from behind, vented for airflow. | 1.2 mm door · GI 120 GSM |
| 2 | `frame.webp` | Structural frame | Carries every part and anchors to the plinth. | 2.0 mm base frame · 1.6 mm body frame |
| 3 | `ac-input.webp` | AC input and distribution | Takes the 3-phase supply and protects it. | 415 VAC, 3-phase · Max kVA per model · Surge and residual-current protection |
| 4 | `power-rack-4/6/full.webp` | Power modules | Turn AC into DC, in modules you can add on site. | Modules per model (2–4 × 30 kW, 6 × 30/40 kW) · ≥ 95% peak efficiency |
| 5 | `dc-output.webp` | DC output and protection | Feeds the two guns and switches power between them. | 150–1000 V DC · Each output isolated · Per-module load switching |
| 6 | `cooling.webp` | Cooling | Keeps the modules in range outdoors. | −30 °C to +55 °C · De-rating above 55 °C |
| 7 | `control.webp` | Control and communication | Runs sessions and talks to your CMS. | OCPP 1.6J, upgradable to 2.x · Wi-Fi, Ethernet, 4G |
| 8 | `side-panel.webp` | Side panel | Louvred outer panel for intake and exhaust. | IP55 |
| 9 | `front-enclosure.webp` | Front enclosure | Weatherproof outer shell with the gun holsters. | IK10 · Fire-resistant polyester coat, 80–100 µm |
| 10 | `interface.webp` | Screen, card reader and emergency stop | Where drivers start, follow and stop a session. | 10.1-inch touch, IK08 · RFID, QR, app and OTP · 1 emergency stop |
| 11 | `guns.webp` | Two CCS2 guns | Charge two vehicles at once. | CCS2 (Combo-2) · 5.5 m usable cable · Current per gun per model |
| 12 | `plinth.webp` | Plinth | Bolts to the foundation and seals the cable entry. | 1100 × 2000 × 850 mm cabinet |

---

## 5. Before you deliver

- [ ] E2 parts are in the order above, left to right on one axis, with ≥ 40 px gaps and no overlaps.
- [ ] Every layer is 2400×1200 with alpha, and lines up with E2. Overlay each at 100% on E2: nothing should shift.
- [ ] No text, numbers, labels or callout circles in any file.
- [ ] Two separate DC output columns in part 5. Orange only on high-voltage cables.
- [ ] It's recognisably the NEO: cream front, green louvred side panel, green shield bezel, two holsters, red e-stop on a yellow ring, steel plinth.

List every file you saved with its size, and flag anything you're unsure about.

**Engineering check:** the internal parts are illustrative and built from the public datasheet. The client's engineers should confirm them before launch.

---

## 6. What the site developer builds once the files exist

- A `parts` list in `content/pages.json` holding the table in §4, with the per-model facts pulled from each product's specs.
- `build.mjs` reads each layer's transparent pixels at build time to work out its hover area, so nobody positions hotspots by hand.
- The section markup: the stage (base image plus stacked layers), the parts list as buttons, and the detail card.
- A small script for hover, pin, keyboard and the phone scroll-to-part behaviour, with the reduced-motion fallback.
