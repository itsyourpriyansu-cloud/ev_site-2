# Exploded charger: ready-to-paste prompts (Set C, 360 kW)

**For:** the image team.
**What this is:** every prompt you need for the homepage charger (the EnviQ Smart Series 360 kW, charcoal and lime), written out in full. Copy each block as it is. The rules behind them are in [`exploded-view-brief.md`](exploded-view-brief.md); this file only adds the finished prompts.

**Save everything to:** `assets/img/explore/neo-360/`

---

## Before you start

**Make the files in this order.** Each one is built from the one before.

| Order | File | Made by | Size |
|---|---|---|---|
| 1 | `exploded.webp` (E2) | Prompt 1 | 2400 × 1200 |
| 2 | logo on E2 | Pasted by hand (step 3) | — |
| 3 | `layers/*.webp` (E4) × 13 | **Cut out of E2**, not generated (step 4) | 2400 × 1200 each |
| 4 | `assembled.webp` (E1) | Prompt 2 | 2400 × 1200 |
| 5 | `xray.webp` (E3) | Prompt 3 | 2400 × 1200 |
| 6 | `detail/*.webp` (E5) × 13 | Prompts 4.1–4.13 (optional) | 1200 × 1200 each |

**Attach these to the prompts** (each prompt says which ones it needs):

- **[PHOTO]** `assets/img/products/neo-360.webp`: the real charger. Shape, colours, front panel.
- **[STYLE-PARTS]** `docs/reference/exploded-style-parts.png`: the look of the exploded view. Copy the look only, never its labels, numbers, legend or title.
- **[STYLE-XRAY]** `docs/reference/exploded-style-cutaway.png`: the look of the X-ray. Again, look only.
- **[CLOSE-UPS]** `assets/img/products/neo-360-power.webp`, `neo-360-guns.webp`, `neo-360-interface.webp`, `neo-360-enclosure.webp`: details of the real charger.

**Tool settings:**

- Wide 2:1 output where the tool allows it (for example 2048 × 1024, or "21:9" and then extend).
- Photoreal or "product photo" style. No "illustration", "3D cartoon" or "concept art" preset.
- If the tool has a separate negative-prompt box, paste the **Negative** text there. If it doesn't, add it to the end of the prompt as "Avoid: …".

**Three differences from the product photo, on purpose:**

1. **No logo is drawn.** Leave the area under the light bar blank. The real logo is pasted on afterwards (step 3).
2. **No "360 kW" lettering** on the lower front. The site adds all text in code. Keep the lime and grey dash graphic.
3. **Screen shows no readable content,** only a soft green glow.

---

## Prompt 1 · E2 exploded master (`exploded.webp`)

**Attach:** [PHOTO], [STYLE-PARTS]. Regenerate until it passes the checks under the prompt.

```text
Exploded technical product render of the charging cabinet in the attached product photo, taken apart with every part floating in mid-air, in the photoreal style of the attached exploded-view reference but with no labels, no numbers and no lines of any kind.

Layout: the parts float from left to right, the back of the cabinet on the far left and the front on the far right, all centred on one horizontal line at mid-height. Three-quarter front view at the same angle as the product photo: the front faces the viewer, turned about 25 degrees so the right side shows, eye at mid-height, gentle perspective. Flat, plain, deep green-black background, colour #0E1C18, with nothing on it: no floor, no shadow, no glow. Every part has clear empty space around it. No part touches or overlaps another. Nothing comes near the edges of the image.

The charger: a tall, upright outdoor DC fast-charging cabinet, about 1.1 m wide, 2.0 m tall and 0.85 m deep, with crisp vertical edges and a flat top. Matte charcoal grey powder-coat body, colour #3A3B3E. A bright lime green strip, colour #7DCB0A, runs down the full left front edge. A lime green base plinth. A short lime light bar slot glows across the top of the front. Small corner screws, fine powder-coat texture.

The parts, in order from left to right:
(1) the rear door, charcoal powder coat, with two groups of horizontal vent louvres and a recessed lock handle;
(2) the open galvanised-steel box frame with bolted corners;
then one vertical column of the inside parts, spaced well apart from top to bottom, the way they sit in the cabinet:
(3) two large cooling fans mounted on a finned aluminium heat sink,
(4) a green controller circuit board with a small 4G modem, a short stub antenna and an Ethernet port,
(5) a dense rack of identical slim silver power modules stacked in slots, each with a small fan grille on its face, with muted orange high-voltage cables, colour #D9822B,
(6) two clearly separate columns of DC contactors and fuses, one column per charging gun, with a small insulation monitor, joined by muted orange cables, the two columns visibly apart,
(7) a mounting plate holding a main isolator switch, a surge protector, a residual-current breaker and a terminal block, with thick black three-phase cables;
then:
(8) a plain galvanised inner steel sheet with a few cable cut-outs;
(9) the charcoal side panel with vertical louvre slots along its lower part;
(10) the charcoal front door with the lime strip down its left edge, the lime light bar slot across the top, a plain blank area below the light bar, a rectangular opening for the screen in the upper middle, a gun holster pocket on the left edge and on the right edge, and a small graphic of lime and grey dashes in the lower half;
(11) the interface module: a landscape touchscreen of about 10 inches in a black recessed bezel, glowing soft green with nothing readable on it, a square card-reader pad with a contactless symbol to its right, and a small red emergency-stop button below the pad, with the clear cover glass in place;
(12) two CCS2 charging guns with thick black cables in loose loops.
Under the frame, slightly forward, floats (13) the lime green base plinth with a sealed cable-entry plate.

Even soft studio light from the top left. Photoreal powder coat, galvanised and brushed steel, copper and rubber. Crisp detail, product catalogue quality.
```

**Negative:**

```text
text, letters, numbers, kW figures, 360 kW lettering, labels, captions, numbered circles, callout lines, leader lines, legend, title, infographic, logos, brand names, watermark, readable screen text, dashed guide lines, floating screws, floor, floor glow, floor reflection, cast shadows on background, gradient background, white background, room, blueprint grid, overlapping parts, parts touching, parts cut off by the image edge, cropped cables, parts out of order, more than two guns, extra cables, cables going nowhere, wires floating in air, random components, warped connector, Tesla or NACS connector, CHAdeMO connector, Type 2 socket, wallbox, cream body, white body, chrome, neon, holograms, glowing circuitry, sparks, smoke, lens flare, cartoon, low-poly, oversaturated green, golden hour, warm yellow light
```

**Check before moving on (regenerate if any fails):**

- [ ] All 13 parts are there, in the order above, on one horizontal line, with the inside parts (3–7) in one vertical column.
- [ ] No two parts touch. There is a clear gap (at least 40 px at final size) around every part, and at least 80 px to every edge.
- [ ] The background is plain `#0E1C18`: no floor, glow, shadows, guide lines or loose screws.
- [ ] No text, numbers, labels, circles or lines anywhere. No logo drawn.
- [ ] Exactly two CCS2 guns. Two visibly separate DC output columns. Orange only on high-voltage cables.
- [ ] The front door (10) matches the product photo: charcoal, lime left strip, light bar, holsters on both edges, dash graphic.

**If one thing goes wrong, keep the image and fix just that part** (inpaint or edit mode), using these:

| Problem | Fix prompt (inpaint the problem area) |
|---|---|
| Two parts touch | `Move this part slightly apart from its neighbour so there is a clear gap of plain #0E1C18 background between them. Keep everything else unchanged.` |
| Text or numbers appeared | `Remove all text, numbers and symbols from this area, replacing them with the plain surface it sits on. Keep everything else unchanged.` |
| Floor, glow or shadow on the background | `Replace this area with flat plain deep green-black background #0E1C18, with no floor, glow or shadow.` |
| A part is cut off by the edge | Extend the canvas (step 2) instead of regenerating, then check the 80 px edge gap. |
| Wrong body colour (cream or white) | Regenerate. Colour is hard to fix part by part. |

---

## Step 2 · Size E2 to exactly 2400 × 1200

Not a prompt. Do this before cutting anything.

1. Upscale E2 (for example 2× with the tool's upscaler).
2. If it isn't exactly 2:1, **extend the plain background** to 2:1 (outpaint with `flat plain deep green-black background #0E1C18, nothing else`). Never stretch or squash the image.
3. Resize to exactly **2400 × 1200**.

## Step 3 · Paste the real logo onto the front door

Not a prompt. **Never let the image tool draw the logo.**

1. Open `assets/brand/logo-full-white.svg` (Set C has a dark front, so it gets the white logo).
2. Place it in the blank area under the light bar on part 10 (front door), sized as on the product photo.
3. Perspective-warp it to the angle of the door.
4. Use only the "envizon" wordmark and the green "ev" pill (`#19AA4B`). No tagline.

Save this as the final `exploded.webp` (WebP, quality 88, sRGB).

## Step 4 · Cut out the 13 layers (`layers/*.webp`)

**Not generated.** Each layer is cut out of the finished E2 so it lines up exactly. A separately generated part never lines up.

For each part: select it (SAM, Photoshop "Select Subject" / "Object Selection", or any segmentation tool), tidy the edge by hand, and save it on a **transparent 2400 × 1200 canvas in exactly the same position**. Lossless WebP or PNG.

If your segmentation tool takes a text query (for example Grounded-SAM), these work as starting points:

| # | File | Text query for selection |
|---|---|---|
| 1 | `rear-door.webp` | `charcoal rear door panel with vent louvres, leftmost part` |
| 2 | `frame.webp` | `open galvanised steel box frame` |
| 3 | `cooling.webp` | `two cooling fans on a finned heat sink` |
| 4 | `control.webp` | `green circuit board with modem and antenna` |
| 5 | `power-modules.webp` | `rack of silver power modules with orange cables` |
| 6 | `dc-output.webp` | `two columns of contactors and fuses with orange cables` |
| 7 | `ac-input.webp` | `mounting plate with switches, breakers and black cables` |
| 8 | `inner-sheet.webp` | `plain galvanised steel sheet with cut-outs` |
| 9 | `side-panel.webp` | `charcoal side panel with louvre slots` |
| 10 | `front-door.webp` | `charcoal front door with lime strip and light bar` |
| 11 | `interface.webp` | `touchscreen with card reader pad and red button` |
| 12 | `guns.webp` | `two charging guns with black cables` |
| 13 | `base.webp` | `lime green base plinth` |

**Each layer must have:**

- only its own part, at exactly its position in E2;
- a smooth edge, with no dark fringe from the background;
- no shadow or glow in the transparent area.

**Test:** stack all 13 layers over a plain `#0E1C18` background. It should look the same as E2, with nothing shifted or missing.

---

## Prompt 2 · E1 assembled (`assembled.webp`)

**Attach:** the finished `exploded.webp` (as the input or reference image) and [PHOTO].

```text
The same charger as in the attached exploded image, fully assembled and standing upright in the centre of the image, at the same camera angle, lighting and scale as the exploded image: three-quarter front view, the front turned about 25 degrees so the right side shows, eye at mid-height, gentle perspective. The same flat, plain, deep green-black background, colour #0E1C18, with nothing else in frame: no floor, no shadow, no glow.

The charger matches the attached product photo: a tall, upright outdoor DC fast-charging cabinet, about 1.1 m wide, 2.0 m tall and 0.85 m deep, crisp vertical edges, flat top. Matte charcoal grey powder-coat body, colour #3A3B3E. A bright lime green strip, colour #7DCB0A, down the full left front edge. A lime green base plinth. A lime light bar slot glowing across the top of the front, and a plain blank area below it where the logo will go. In the upper middle of the front, a black recessed panel holding a landscape touchscreen of about 10 inches glowing soft green with nothing readable, a square card-reader pad with a contactless symbol to its right, and a small red emergency-stop button below the pad. A gun holster on the left and right front edges, each holding a CCS2 gun, with thick black cables looping down. A small graphic of lime and grey dashes on the lower front. Vertical louvre slots along the lower part of the right side. Small corner screws, fine powder-coat texture.

The charger is about the same height as the frame in the exploded image. Even soft studio light from the top left. Photoreal, product catalogue quality.
```

**Negative:** the same as Prompt 1.

**Then:** size to exactly 2400 × 1200 (as step 2) and paste the logo (as step 3).

**Check:** put E1 next to the product photo. The colours, light bar, lime trim, front panel, holsters and base should all match. Small size differences from E2 are fine, because E1 only crossfades.

---

## Prompt 3 · E3 X-ray (`xray.webp`)

**Attach:** the finished `assembled.webp` (as the input image, image-to-image or edit mode) and [STYLE-XRAY].

```text
The same image, unchanged in position, angle, scale and background, but the front-left two-thirds of the charger's outer shell turns to frosted, translucent glass, with a clean, slightly irregular edge where it meets the solid charcoal shell on the right, revealing the parts inside, in the photoreal style of the attached cutaway reference but with no labels and no arrows.

Inside, from top to bottom: two large cooling fans on a finned aluminium heat sink; a green controller circuit board with a small modem and stub antenna; a dense rack of identical slim silver power modules, each with a small fan grille, with muted orange high-voltage cables, colour #D9822B; two clearly separate columns of DC contactors and fuses, one per gun, with an insulation monitor; a mounting plate with a main isolator switch, surge protector, residual-current breaker and terminal block, with thick black three-phase cables. Neat cable runs with ties, no loose ends.

The screen, card-reader pad, emergency-stop button, holsters, guns, light bar, lime strip, base and logo stay fully solid. Soft rim light on the glass edges. Crisp, photoreal internals. Flat plain deep green-black background #0E1C18, unchanged.
```

**Negative:**

```text
text, letters, numbers, labels, captions, numbered circles, callout lines, leader lines, legend, title, airflow arrows, arrows, watermark, readable screen text, floor, floor glow, cast shadows on background, gradient background, extra cables, cables going nowhere, wires floating in air, random components, more than two guns, chrome, neon, holograms, glowing circuitry, sparks, smoke, lens flare, cartoon, low-poly, oversaturated green
```

**Check:** overlay E3 on E1 at 50% opacity. The charger's outline should match.

---

## Prompts 4.1–4.13 · E5 close-ups (`detail/*.webp`, optional)

One per part, **1200 × 1200**, WebP quality 88. Used in the hover card; if you skip them, the site shows an enlarged crop of the part instead.

**Attach to each:** [PHOTO], plus [CLOSE-UPS] where they match the part.

**Use the same Negative for all of them:**

```text
text, letters, numbers, kW figures, labels, captions, logos, brand names, watermark, readable screen text, callout lines, arrows, white background, room, cream body, white body, chrome, neon, holograms, glowing circuitry, sparks, smoke, lens flare, cartoon, low-poly, oversaturated green, golden hour, warm yellow light
```

Every prompt ends with the same shared look line, already included below.

### 4.1 `detail/rear-door.webp`
```text
Photoreal close-up product photograph of the rear door of an outdoor DC fast-charging cabinet: a matte charcoal grey powder-coat steel door, colour #3A3B3E, with two groups of horizontal vent louvres and a recessed lock handle, seen at a three-quarter angle. Macro lens, shallow depth of field, soft top-left key light, fine powder-coat texture, background falling off to deep green-black #0E1C18.
```

### 4.2 `detail/frame.webp`
```text
Photoreal close-up product photograph of the corner of an open galvanised-steel box frame from an outdoor charging cabinet, with bolted corner joints, spangled galvanised finish and crisp folded edges. Macro lens, shallow depth of field, soft top-left key light, background falling off to deep green-black #0E1C18.
```

### 4.3 `detail/cooling.webp`
```text
Photoreal close-up product photograph of two large black cooling fans mounted on a finned brushed-aluminium heat sink, inside an industrial charging cabinet. Macro lens, shallow depth of field, soft top-left key light, fine metal detail, background falling off to deep green-black #0E1C18.
```

### 4.4 `detail/control.webp`
```text
Photoreal close-up product photograph of a green industrial controller circuit board with neat components, a small 4G modem module with a short stub antenna, and an Ethernet port, mounted inside a charging cabinet. Nothing readable printed on the parts. Macro lens, shallow depth of field, soft top-left key light, background falling off to deep green-black #0E1C18.
```

### 4.5 `detail/power-modules.webp`
```text
Photoreal close-up product photograph of a rack of identical slim silver power-electronics modules stacked in slots, each with a small fan grille on its face, with muted orange high-voltage cables, colour #D9822B, neatly tied. Macro lens, shallow depth of field, soft top-left key light, brushed metal detail, background falling off to deep green-black #0E1C18.
```

### 4.6 `detail/dc-output.webp`
```text
Photoreal close-up product photograph of two clearly separate columns of DC contactors and fuses on a mounting rail, one column per charging output, with a small insulation-monitoring module, joined by muted orange high-voltage cables, colour #D9822B. The two columns are visibly apart. Nothing readable printed on the parts. Macro lens, shallow depth of field, soft top-left key light, background falling off to deep green-black #0E1C18.
```

### 4.7 `detail/ac-input.webp`
```text
Photoreal close-up product photograph of an AC distribution mounting plate: a main isolator switch, a surge protector, a residual-current breaker and a terminal block on a DIN rail, with thick black three-phase cables entering from below. Nothing readable printed on the parts. Macro lens, shallow depth of field, soft top-left key light, background falling off to deep green-black #0E1C18.
```

### 4.8 `detail/inner-sheet.webp`
```text
Photoreal close-up product photograph of a plain galvanised inner steel safety sheet from a charging cabinet, with a few neat round and rectangular cable cut-outs with rubber grommets. Macro lens, shallow depth of field, soft top-left key light, spangled galvanised texture, background falling off to deep green-black #0E1C18.
```

### 4.9 `detail/side-panel.webp`
**Also attach:** `neo-360-enclosure.webp`.
```text
Photoreal close-up product photograph of the side panel of the charger in the attached photos: matte charcoal grey powder coat, colour #3A3B3E, with a run of vertical louvre slots, and a glimpse of the lime green base at the bottom edge, colour #7DCB0A. Macro lens, shallow depth of field, soft top-left key light, fine powder-coat texture, background falling off to deep green-black #0E1C18.
```

### 4.10 `detail/front-door.webp`
**Also attach:** `neo-360-enclosure.webp`.
```text
Photoreal close-up product photograph of the top of the front door of the charger in the attached photos: matte charcoal grey powder coat, colour #3A3B3E, the bright lime green strip down the left edge, colour #7DCB0A, and the lime light bar slot glowing across the top. The area below the light bar is plain and blank. Macro lens, shallow depth of field, soft top-left key light, fine powder-coat texture, background falling off to deep green-black #0E1C18.
```

### 4.11 `detail/interface.webp`
**Also attach:** `neo-360-interface.webp`.
```text
Photoreal close-up product photograph of the user interface of the charger in the attached photos: a landscape touchscreen of about 10 inches in a black recessed bezel, glowing soft green with nothing readable on it, a square card-reader pad with a contactless symbol to its right, and a small red emergency-stop button below the pad, set in the charcoal front panel. Macro lens, shallow depth of field, soft top-left key light, background falling off to deep green-black #0E1C18.
```

### 4.12 `detail/guns.webp`
**Also attach:** `neo-360-guns.webp`.
```text
Photoreal close-up product photograph of a CCS2 DC charging gun resting in a charcoal holster on the edge of the charger in the attached photos, with its thick black cable looping down, and a thin lime green ring on the handle. Correct CCS2 Combo-2 connector shape. Macro lens, shallow depth of field, soft top-left key light, rubber and plastic detail, background falling off to deep green-black #0E1C18.
```

### 4.13 `detail/base.webp`
```text
Photoreal close-up product photograph of the base plinth of the charger in the attached photo: a lime green powder-coat plinth, colour #7DCB0A, under the charcoal body, with a sealed cable-entry plate and anchor bolts at the foot. Macro lens, shallow depth of field, soft top-left key light, fine powder-coat texture, background falling off to deep green-black #0E1C18.
```

---

## Send back

- All files in `assets/img/explore/neo-360/`: `exploded.webp`, `assembled.webp`, `xray.webp`, `layers/` (13 files) and, if made, `detail/` (13 files).
- The layered working file (PSD or similar), **outside** `assets/`.
- A list of every file with its pixel size, and anything you're unsure about.

The full delivery checklist is in [`exploded-view-brief.md`](exploded-view-brief.md) §8.
