# Sprite guide v2 — tiles, field sheets, cut-ins and props

> PROTOTYPE - NOT FOR PRODUCTION
> For `prototypes/chrome-anima-training-room`. Written 2026-12-30, replacing the 2026-12-27 guide.

**This replaces guide v1.** v1 got two things badly wrong and the board shows it: it asked for
art far larger than the screen ever displays, and it never said what a *tile* is, so the
textures came back as pictures of floors rather than things that repeat. Both are fixed here.

Everything below is measured from the running game, not guessed. Where a number looks oddly
specific, it is because it came off a screenshot.

---

## 0. The short version

Six rules. If you only read one section, read this one.

1. **Dark ground, bright people.** Floors sit at luminance 30–45, walls 22–36, props 55–85,
   characters 100–140. Right now the floor is *brighter* than the operatives, which is why
   everything reads as grey soup.
2. **Draw small.** A character is 24–55 pixels tall on screen. The old sheets were 128. Art
   bigger than the screen does not add detail — it gets thrown away, unevenly, and turns to mud.
3. **A tile is not a picture.** No border, no frame, no shadow along the top, nothing centred.
   The left edge must flow into the right edge, and the top into the bottom.
4. **One material per tile.** A brick tile is only bricks. Graffiti, vents, stains and posters
   are *separate files* used sparingly on top of the plain one.
5. **No feature larger than a third of the tile.** Anything bigger becomes a visible polka dot
   when it repeats.
6. **Never bake light into a tile.** No highlight, no gradient, no "lit from the left". The
   engine lights it. A baked highlight repeats and reads as a pattern of lamps.

---

## 1. The measurements this guide is built on

The game renders at **640 × 360** internally and upscales to the window. That small buffer is
the whole point of the PS1 look, and it is also the budget you are drawing for.

| | 32 × 32 room (the courtyard) | 14-wide room (the alley) |
|---|---|---|
| one grid square on screen | **12.6 px** | **28.7 px** |
| a standing character | **24 px** | **55 px** |

One grid square is **2 metres**. So at the alley's zoom you have roughly **14 pixels per metre**
and a person is about 55 pixels tall. That is the resolution of the game. Everything below
follows from it.

> **Why "better resolution" would make it worse.** The old field cell was 128 px tall and lands
> on 24–55 px. That is a 2.3× to 5.4× reduction, done by nearest-neighbour sampling, which keeps
> every third pixel row and discards the rest. Fine detail does not get smaller — it gets
> *deleted at random*, and what survives is noise. Drawing near the display size is how you
> choose which pixels live.

---

## 2. The value ladder

This is the most important table in the guide. "Median luminance" is the middle brightness of
the opaque pixels, on the usual 0–255 scale. I can measure any file you send in a few seconds.

| Layer | Median luminance | Why |
|---|---|---|
| **Wall faces** (vertical) | **22–36** | the darkest thing; an alley should read as a trench |
| **Floor tops** | **30–45** | dark, and above all *quiet* |
| **Props** | **55–85** | clearly above the floor, clearly below people |
| **Characters** | **100–140** | the brightest thing on the board, always |
| character highlights | up to **200–230** | chrome, muzzle flash, visor glow — small areas only |
| neon / water / signage | saturated, any value | the only places colour is allowed to shout |

For reference, here is what you sent last time:

| | median | |
|---|---|---|
| bridge floor | 75 | too bright |
| wall | 68 | far too bright, and it is a *wall* |
| plain floor | 61 | too bright |
| props | 48–89 | roughly right |
| **characters** | **42** | **darker than the ground** |
| drbo | 17 | nearly invisible |

The ladder is inverted top to bottom. Fixing that one thing will do more for the look than any
amount of extra detail.

**Draw the final look.** The engine's texture gain is now 1.0 and the lights are normalised, so
what you see in Gemini is what appears in the game. Do not pre-brighten or pre-darken anything
to compensate.

---

## 3. Colour: six terrains that look like six things

Every texture you sent sits in the same blue-grey — red 35–63, green 45–85, blue 56–116. Plain,
wall and rubble are within four luminance points of one another. On screen they are one
surface.

Give each kind its own base colour and keep it there:

| Kind | File | Base | Character |
|---|---|---|---|
| plain | `plain.png` | `#262a31` | cool neutral concrete, faintly blue, almost featureless |
| rubble | `rubble.png` | `#2d2924` | **warm** grey-brown, broken, the only earthy one |
| marble | `marble.png` | `#30353e` | pale cool stone — the brightest floor, a piazza |
| wall | `wall.png` | `#1d2025` | darkest and flattest; it exists to be a backdrop |
| bridge | `bridge.png` | `#322c24` | warm steel and rust, a walkway you can hear |
| water | `water.png` | `#0f2638` | deep cyan; the **only** strongly saturated floor |

Hold the base colour across at least 70% of the tile. Variation lives in the remaining 30% and
stays within about ±15 luminance of the base. That constraint is what makes a floor read as
*clean* rather than noisy — and "clean" was the word you used.

---

## 4. How to draw a tile that actually tiles

This is point three of your note, and it is the one with the most rules.

### 4.1 The hard rules

- **Size: 64 × 64 px**, covering exactly one grid square — **2 metres**. So 32 pixels per metre.
- **Seamless both ways.** The rightmost column must continue into the leftmost column, and the
  bottom row into the top row, as if the image were printed on a cylinder in both directions.
- **No border. No frame. No vignette. No dark edge.** This is the single most common failure.
  Every texture you sent has a darker rim, which is why the board looks like it is made of
  bathroom tiles.
- **Nothing centred.** A box, vent, drain or tag placed in the middle of the tile becomes a
  regular grid of boxes the moment it repeats. If you want one, it goes in a *separate accent
  file* (section 4.3).
- **No baked lighting.** No gradient, no top-left highlight, no drop shadow under anything. The
  engine lights the surface and will add its own shadow.
- **Feature size: between 4 px and 21 px** — never larger than a third of the tile. Below 4 px
  a feature vanishes on screen; above 21 px it reads as a repeating motif.
- **Draw the material at true scale.** At 32 px per metre: a house brick is 20 cm long, so
  **6–7 px wide and 3 px tall**. A paving slab at 50 cm is **16 px**. A floorboard at 15 cm is
  **5 px**. Getting this wrong is what made the floor look like a mosaic — your tiles contained
  2 × 2 groups of slabs, so every 2-metre square showed four of them.

### 4.2 The test before you send

Paste the tile into a 3 × 3 grid in any image editor and look at it from arm's length.

- See a grid? The edges do not match, or there is a border.
- See diagonal stripes or a houndstooth? There is a large low-frequency blob in the tile. This
  is exactly what `plain.png` does today.
- See the same spot repeating? Something is centred or too large.
- Can you tell where one tile ends? It is not seamless yet.

A good tile looks like an *uninterrupted surface* with no rhythm in it at all.

Send me the file and I will measure the edge mismatch directly. A seamless tile scores under 5.
Your marble scored **44** and your water **38**; plain, wall and bridge were fine at 2–6.

### 4.3 Clean bases and sparse accents — your 50-metre wall

This is exactly the system you described, and it is now how the game works.

A **base tile** is the material and nothing else. `brickwall.png` is bricks. Not bricks with a
tag, not bricks with a vent, not bricks with an arch of shadow across the top — *bricks*.

An **accent tile** is one variation on that base, drawn as its own file, sharing the base's
colour and brick alignment so it sits in the run without a jolt:

```
brickwall.png          the clean wall                        used ~85% of the time
brickwall-v2.png       a graffiti tag across it
brickwall-v3.png       a vent, a drainpipe, a boarded window
```

The engine now places the clean base most of the time and sprinkles the accents at roughly
**15%**, tunable with `prop_accent_chance`. Over a 25-square wall you get a clean brick run
with three or four tagged blocks — which is what you asked for.

> **What went wrong before:** the three brickwall variants were each a complete composition with
> something centred in it, and the engine picked between them with equal probability. So a wall
> was one third clean, one third box, one third vent — a different picture every 2 metres. The
> graffiti was also painted *into* the brick, so clean brick with sparse tags was impossible.

Accents to draw, in the order they are worth having: **graffiti tag**, **damp stain / water
streak**, **cracks and a missing brick**, **bolted vent or grate**, **torn poster**,
**scorch mark**.

### 4.4 Walls need a side as well as a top

The engine builds raised terrain as boxes. Until now it painted the *floor* texture on the
vertical faces, stretched to the full height — which is why the buildings in the alley read as
sloped ground rather than walls.

You can now supply a second file per terrain kind:

```
assets/terrain/wall.png           the TOP    (what you walk on / the roof)
assets/terrain/wall-side.png      the SIDE   (the vertical face, optional)
```

- Same 64 × 64, same rules, but it must tile **left-to-right and top-to-bottom**, because tall
  walls stack it vertically — one copy per metre of height.
- Draw it **darker than the top** (the 22–36 band). A vertical face catches less light.
- Course lines run **horizontally**. This is what sells height.
- If you do not supply one, the engine tiles the top texture down the face instead of
  stretching it. Better than today, but a real side texture is much better.

Worth having sides for: `wall` (buildings), `bridge` (the catwalk's underside), `plain` and
`marble` (the cut edge where ground steps up).

---

## 5. Field sheets — the board figures

**The cell changes from 160 × 128 to 80 × 80.** This is the resize that matters, and it is the
change that will make the operatives readable.

### 5.1 The cell

| | v1 (old) | **v2 (draw this)** |
|---|---|---|
| cell | 160 × 128 | **80 × 80** |
| figure height | ~110 px | **56–64 px** |
| baseline (soles) | 120 | **72** |
| columns | 4 | **4** |
| full 9-row sheet | 640 × 1152 | **320 × 720** |

- **Baseline at y = 72** inside each cell: the soles sit on that line, and the 8 px below it are
  for a trailing foot.
- **56–64 px of figure**, leaving roughly 10 px of headroom for a raised weapon or an antenna.
- **80 px of width** is generous on purpose — a levelled rifle needs it.
- Transparent background. No ground shadow baked in; the engine draws one.

At this size a head is about 8 px and an eye is one pixel. Do not fight that — it is the look.
Readability comes from **silhouette and value**, not features: a distinct outline, a clear
weapon shape, and a bright figure against a dark floor.

### 5.2 The rows — unchanged from v1

Nine rows, four columns, front and back views. The game mirrors the front view for the two side
facings, so you only ever draw two views.

| Row | What | Required | If you leave it out |
|---|---|---|---|
| **0** | **front idle** — standing, facing camera. Loops. | **required** | — |
| **1** | **front walk** | **required** | row 0, held |
| 2 | front fire | recommended | row 0 |
| **3** | **back idle** | **required** | row 0 (face on the wrong side) |
| **4** | **back walk** | **required** | row 3, held |
| 5 | back fire | recommended | row 3 |
| 6 | **hit** — flinch in place, either view | optional | row 0 / 3 under the white flash |
| 7 | **down** — knocked out or dead, on the ground | optional | row 0 / 3 tinted maroon, tipped over |
| 8 | **prone** — lying flat deliberately, can still get up | optional | row 7 |

Rows 7 and 8 need no front/back pair — a body on the floor reads the same from either side.

A 4-row sheet (320 × 320) is valid and gives idle and walk both ways. Six rows is 320 × 480.
Nine rows is 320 × 720.

**Down, out and dead share row 7.** The game separates them itself: down is the body, dead is
the same body fading, and a Mortally Wounded operative gets the body plus the scarlet wound
ring. Draw it as a loop that can sit on screen for minutes — a slow breath, a sparking
cyberarm, or a dead still frame. All three read fine; a frantic loop does not.

### 5.3 Brightness, specifically

Median **100–140**, which is roughly *twice* what you sent. Practically:

- Mid-tones on cloth and armour around `#6b7280`, not `#2b2f36`.
- Keep a **1–2 px bright rim** on the lit side — at 56 px tall this is most of what separates a
  figure from the floor.
- Reserve 200+ values for chrome, visors, muzzle flash and cyberlimb glow, in small areas.
- Drbo is the extreme case at median 17 — essentially a silhouette. It needs the most work.

---

## 6. Cut-in sheets — **no change**

The cut-in is the one place the art is *magnified* (about 2.5×), so the big cells are correct
and these sheets are fine as they are. Keep drawing them exactly as v1 specified.

- **160 × 200 cells, 4 columns.** Figure fills the cell; feet at y = 190.
- Everything faces **right**; the game mirrors the defender.
- `<id>-attack.png` — 4 rows: **fire, melee, autofire, stance** (640 × 800).
- `<id>-hit.png` — 6 rows: **brace, hit, armour held, critical, dropped, out** (640 × 1200).
  You have been shipping 5 rows; the sixth (`out`) is still optional and falls back to
  `dropped`.

These are the sheets that look best in the game today. Whatever you did on them, keep doing.

---

## 7. Prop skins

Unchanged in layout, changed in philosophy.

**File: 128 × 128, four 64 × 64 cells, RGBA.**

```
+----------------+----------------+
|  FACE          |  SIDE          |   top-left  = face (the wide front)
|  (0,0)         |  (64,0)        |   top-right = side (the narrow end)
+----------------+----------------+
|  TOP           |  WRECKED       |   bottom-left  = top (seen from above)
|  (0,64)        |  (64,64)       |   bottom-right = destroyed
+----------------+----------------+
```

- Props sit in the **55–85** band — above the floor, below the characters.
- **Wall-type props** (`brickwall`, `graffitiwall`, `corrugated`, `secwall`, `bulkhead`,
  `chainlink`) are the ones that repeat in runs. Their **face cell must tile left-to-right**
  with itself, and follow every rule in section 4: no top shadow, no icicle fringe, no centred
  motif. They are the files that most need redrawing.
- **Object props** (dumpster, barrel, crate, AC unit, vending machine) are single objects and do
  *not* need to tile. Draw them as objects. These came out well.
- `wrecked` is the same object destroyed — the engine squashes it and swaps the cell.

### 7.1 Alpha, and why padding is not free size

**Key the background out with alpha. Draw the object at the size it really is inside the
cell — do not pad it to make it look bigger, and do not inflate it to fill the cell.**

The engine now reads the alpha twice over, so both halves of that sentence matter:

- **It keys the transparent pixels out.** Whatever colour is sitting underneath them is never
  drawn. It used to be: prop materials had no `alphaTest`, so every keyed-out pixel painted
  its hidden colour as a solid block — green `(71,112,76)` on sheets saved from a palette,
  black on most of the rest. That is fixed, and the colour you leave under the padding now
  makes no difference at all.
- **It measures what is left and sizes the mesh to it.** The opaque bounding box of each cell
  is measured at load; the prop's mesh is then as wide as the artwork, not as wide as the
  cell. So a relay mast drawn 12 px across a 64 px cell renders as a mast, where it used to be
  smeared across most of a 2-metre square. A prop narrower than 0.45 of a tile is drawn as two
  crossed planes instead of a box.

The consequence for you: **the silhouette is the size.** Padding no longer buys a prop any
presence on the board, and a prop drawn edge-to-edge will fill its whole square. Draw each
object at its true proportion and the board will read at its true proportion.

The **height** is the one thing the art does not control: it comes from the prop's declared
`h` in `index.html`, because that same number is what vertical line of sight uses. Your cell
is stretched to it. If a prop looks the wrong height on the board, that is a number to change
in `PROPS`, not a thing to fix by redrawing.

`tools/bleedalpha.py` runs over the sheets and copies each sprite's edge colour outward into
its own padding, so that nothing haloes when the texture is minified. It never touches the
alpha channel or any visible pixel, and it is safe to re-run. Run it, then `tools/bake.py`,
after adding sheets.

Field sheets follow the same rule and always have — the unit billboards have keyed their
alpha out since the first build, which is why the same green in those files never showed.

---

> **The list of what to draw now lives in `asset-requests.md`** - 100 props and 50 textures
> for a control room, a night club and an abandoned factory, every one already registered in
> the game and placeable today. This guide stays the *how*; that file is the *what*.

## 8. What to send, in priority order

The board is mostly floor and wall, so fixing those two changes the most for the least drawing.

1. **The six floor tops** — `plain`, `rubble`, `marble`, `wall`, `bridge`, `water`, to section 4.
   Biggest single improvement.
2. **`wall-side.png`** — makes the alley's buildings read as buildings.
3. **The wall-type prop faces** — clean bases, tiling left-to-right.
4. **Field sheets at 80 × 80**, brightness first. Start with one chassis so we can check it on
   the board before you redo all six.
5. Accent tiles — graffiti, stains, cracks, vents.

---

## 9. Prompting Gemini

Two things it gets wrong by default: it frames and vignettes everything, and it drifts bright.
Say so explicitly.

**For a floor tile:**

> A seamless tileable 64x64 pixel art texture of wet cracked concrete, PS1 era, top-down view.
> Dark and muted: base colour #262a31, overall brightness low, median around 40 of 255. The
> pattern must tile seamlessly on all four edges with no visible seam. NO border, NO frame, NO
> vignette, NO dark edges, NO drop shadow, NO lighting gradient, NO highlight. Flat even
> lighting across the whole image. No single feature larger than 20 pixels. No object in the
> centre. Fine even detail only. Scale: the image covers 2 metres of ground.

**For a wall side:**

> A seamless tileable 64x64 pixel art texture of a dirty brick wall seen straight on, PS1 era.
> Bricks are 6 pixels wide and 3 pixels tall in horizontal courses. Base colour #1d2025, very
> dark, median brightness around 30 of 255. Tiles seamlessly left-to-right and top-to-bottom.
> NO border, NO frame, NO vignette, NO shadow at the top edge, NO graffiti, NO vents, NO pipes,
> NO windows, NO objects of any kind — plain brick only. Flat even lighting.

**For a graffiti accent:**

> The same dirty brick wall texture as before, with a single cyberpunk graffiti tag in magenta
> and cyan spray paint across it. Keep the identical brick colour, brick size and course
> alignment as the plain version. Still tiles left-to-right. NO border, NO frame, NO shadow at
> the top edge.

**For a field sheet:**

> A 320x720 pixel art sprite sheet, 4 columns by 9 rows, each cell 80x80 pixels, transparent
> background. A cyberpunk mercenary, 60 pixels tall, feet resting on y=72 within each cell.
> PS1 era low-resolution pixel art. The character is BRIGHTLY lit against darkness — mid-tones
> around #6b7280, bright rim light on one side, chrome highlights near white. Readable
> silhouette. No ground shadow, no background, no frame, no text, no labels.

The phrase that matters most is **"NO border, NO frame, NO vignette"**. Without it you get a
framed picture of a texture, which is what happened last time.

---

## 10. Checklist before you send

- [ ] Correct pixel dimensions (64 × 64 tiles, 80 × 80 field cells, 160 × 200 cut-in cells)
- [ ] No border, frame, vignette or dark edge anywhere
- [ ] 3 × 3 preview shows no grid, no stripes, no repeating spot
- [ ] Nothing centred in a tile; nothing larger than a third of it
- [ ] No baked lighting, gradient or drop shadow
- [ ] Floors 30–45, walls 22–36, props 55–85, characters 100–140
- [ ] Each terrain is a visibly different colour from the other five
- [ ] Base tiles are the plain material only; variations are separate files
- [ ] Transparent background on sheets and props; opaque on terrain
- [ ] No watermark — check the bottom of every cell

Send them into `references/` as before and I will measure brightness and edge seams on every
file, tell you which ones fail and by how much, then bake and wire them up.

---

## 11. What changed in the engine for this

So the guide is honest about what is on the other side:

1. **Mipmaps on terrain textures**, with nearest-neighbour magnification. Point-sampling a
   64 px texture into 12 screen pixels was generating most of the static. Sprites and props get
   smoothed minification without mipmaps, because they are atlases and mipmaps would bleed
   between cells.
2. **Terrain sides are their own surface.** Tiles are grouped by kind *and* elevation, so a
   vertical face tiles its texture once per metre of height instead of stretching one copy over
   the whole wall. `<kind>-side.png` is used when present.
3. **Weighted prop variants** — the clean base at ~85%, accents sprinkled, via
   `prop_accent_chance`.
4. **Taller elevation.** A step was 0.45 world units, so a three-level building stood 2.7 m —
   shorter than two people. Raised so buildings read as buildings.
5. **`terrain_skin_gain` back to 1.0** and the lights normalised, so the art is not silently
   brightened and what you draw is what you get.
