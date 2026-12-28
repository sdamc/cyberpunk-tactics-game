# Sprite guide — field sheets, the combat cut-in, and prop skins

> PROTOTYPE - NOT FOR PRODUCTION
> For `prototypes/chrome-anima-training-room`. Written 2026-12-27, revised the same day after you
> pointed out that standing, walking and being knocked out were missing. Nothing in the game reads
> the new sheets yet: drop the files in, say so, and the build follows.

Three sheets per chassis, and one small file per prop:

| | File | What it is | New? |
|---|---|---|---|
| **1** | `<id>-field.png` | standing, walking, firing, **hit, down, prone** — the figure on the board | an upgrade; you have rows 0–5 of it already |
| **2** | `<id>-attack.png` | the attacker's half of the combat cut-in | new |
| **3** | `<id>-hit.png` | the defender's half, **including being knocked out** | new |
| **4** | `prop-<kind>.png` | a cyberpunk skin on a cover piece | new |

`<id>` is the chassis id as the game spells it: `ironclad`, `maltine`, `shane`.

---

## 0. The short version

| Sheet | Cell | Anchor | File size | Columns × rows |
|---|---|---|---|---|
| field | **160 × 128** | x=80, baseline y=120 | 160·C × 128·R | derived from the file |
| attack | **160 × 200** | x=80, baseline y=190 | 160·C × 200·R | derived from the file |
| hit | **160 × 200** | x=80, baseline y=190 | 160·C × 200·R | derived from the file |
| prop skin | 64 × 64 | — | 128 × 128 | fixed 2 × 2 |

**The game measures every sheet and works out the columns and rows itself.** There is no frame
count to keep in step, and you can append a row later without me touching code. Four frames a row
is the recommendation; 2 to 8 all work.

**What to draw first.** The cut-in cannot exist without new art, so start there:

- `<id>-attack.png` at 640 × 200 — one row of four, firing.
- `<id>-hit.png` at 640 × 600 — three rows of four: **brace**, **hit**, **dropped**.

Sixteen cells per chassis and the split camera works end to end, knockouts included.

**The field sheet is an upgrade, not a requirement.** Your existing `igor-ironclad-1.png` and the
other two already *are* field sheets — section 2.2 explains why — so the board keeps working
untouched. Redraw them only when you want the extra states and twice the resolution.

---

## 1. Where the files go

```
prototypes/chrome-anima-training-room/assets/
  field/    ironclad-field.png     160·C × 128·R   standing, walking, down
            maltine-field.png
            shane-field.png
  cutin/    ironclad-attack.png    160·C × 200·R
            ironclad-hit.png
            maltine-attack.png
            maltine-hit.png
            shane-attack.png
            shane-hit.png
  props/    prop-crate.png         128 × 128
            prop-barrier.png
            prop-pillar.png
            prop-server.png
            prop-glass.png
            prop-barrel.png
  legacy/   igor-ironclad-1.png    320 × 384       your three current sheets, kept as the fallback
            ivo-maltine-1.png
            paul-shane-1.png
  sprites.js        baked, regenerated — never edit by hand
  provenance.yaml   one entry per file — I write these
```

File names are lower case, no spaces, no version number. A name that does not match a chassis id
is not found, and that chassis falls back with a notice on screen (section 5).

**You can also just hand me the loose files.** Drop them in `references/` with a line in
`references/notes.md` saying which is which, same as the first time, and I will file and rename
them. The layout above is where they end up, not a hoop to jump through.

---

## 2. The field sheet — standing, walking, and going down

This is the sprite you look at for all but two seconds of a fight. It is a texture on a billboard
in the 3D room, so it is drawn small and it is drawn *constantly*.

### 2.1 The cell

```
          160 px
  +-------------------+  y=0
  |                   |
  |        ###        |
  |       #####       |
  |        ###        |     128 px
  |      --###--      |
  |       #/ \#       |
  |       /   \       |
  +--------- ● -------+  y=120   ← baseline: the ground under the feet
  |                   |  y=128
  +-------------------+
            ↑
          x=80  anchor: the figure's centre, left to right
```

- **Anchor x = 80**, **baseline y = 120.** Body centred on the anchor, not the weapon.
- The cell is **wider than it is tall on purpose** — a rifle held across the body, a swung blade
  and a sprawled body all need width. A standing figure uses maybe 60 of the 160.
- The figure stands about **95–115 px** of the 128. The 8 px under the baseline is for dust, a
  shadow of your own if you want one, the hem of a coat.

### 2.2 Your current sheets are already rows 0–5 of this

The three sheets you gave me are 320 × 384: four columns of 80 × 64, six rows, baseline at y=60.
**Double every one of those numbers and you get this spec exactly** — 640 × 768, cells 160 × 128,
baseline 120. The row order is unchanged too.

So there are three honest ways to do the field sheet, and the cheap one is real:

1. **Do nothing.** The board keeps using the 320 × 384 sheets. Prone, down and dead keep looking
   wrong (section 2.4), but nothing breaks.
2. **Upscale 2× and append.** Nearest-neighbour your existing sheet to 640 × 768, then paint rows
   6, 7 and 8 under it. You get the new states at today's detail level.
3. **Redraw at 160 × 128.** Twice the pixels on the board, and the new states.

### 2.3 The rows

Front and back views, as now; the game mirrors the front view for the two side facings, so there
are only ever two views to draw.

| Row | What | Required | If you leave it out |
|---|---|---|---|
| **0** | **front idle** — standing, facing the camera. Loops. | **required** | — |
| **1** | **front walk** — the walk cycle | **required** | row 0, held |
| 2 | front fire | recommended | row 0 |
| **3** | **back idle** — standing, seen from behind | **required** | row 0 (their face on the wrong side: legible, wrong) |
| **4** | **back walk** | **required** | row 3, held |
| 5 | back fire | recommended | row 3 |
| 6 | **hit** — flinch where they stand, either view | optional | row 0 / 3 under the white flash the game already draws |
| 7 | **down** — knocked out or dead, on the ground | optional | row 0 / 3 tinted maroon and tipped over |
| 8 | **prone** — lying flat on purpose, can still get up | optional | row 7 |

Rows 0–5 are the layout you already drew. **6, 7 and 8 are the new ones**, and they are the
answer to the hole you spotted.

Rows 7 and 8 need **no front/back pair**. A body on the floor reads the same from either side at
this size, so one row covers both views and the game stops mirroring.

A four-row file (640 × 512) is valid and gives you idle and walk in both views. A six-row file
(640 × 768) matches what you have. Nine rows is 640 × 1152.

### 2.4 Why rows 6–8 matter: what the board does today

These are real defects, not polish. The state exists in the rules and in the cover system; the
sprite simply does not know about it.

| State | Where it comes from | What the board shows **today** | With the row |
|---|---|---|---|
| took damage | any hit that gets through SP | a white flash over the standing sprite | row 6 |
| **Prone** | thrown out of a grapple, Sleep ammo, knocked down | **stands bolt upright** — and the cover system is meanwhile treating them as 0.5 m tall, so people shoot *over* a figure that is drawn standing | row 8 |
| **Unconscious / out** | choked out, stunned to 1 HP, Sleep ammo | **stands bolt upright**, tinted dark red | row 7 |
| **Dead** | a failed death save | **stands bolt upright** and fades away over about a second and a half | row 7, then fades |

The prone one is the worst of the three: the game is making a correct ruling that the picture
flatly contradicts.

### 2.5 Down, out and dead share one row

Do not draw three. The game separates them itself — **down** is the body as you drew it,
**dead** is the same body fading out, and a **Mortally Wounded** operative who is still taking
death saves gets the body plus the scarlet wound ring it already draws. One good "on the ground"
row covers all of it.

Draw it as a **loop that can sit there for several minutes of real time**: a fight often ends with
two bodies on the floor and the survivors still manoeuvring. A slow breath, a sparking cyberarm, a
twitch — or a dead still frame. All three read fine; a frantic loop does not.

---

## 3. The combat cut-in

### 3.1 What it looks like on screen

The HUD is **1280 × 720**. When a shot resolves it splits down the middle:

```
+--------------------------------+--------------------------------+
|                                |                                |
|   ATTACKER                     |                      DEFENDER   |
|   640 × 720                    |                    640 × 720    |
|                                |                                |
|   attack cell 160×200          |   hit cell 160×200             |
|   at ×3 = 480 × 600            |   at ×3 = 480 × 600            |
|   AS YOU DREW IT               |   MIRRORED                     |
|                                |                                |
+--------------------------------+--------------------------------+
|  Maltine II   14 + 1d10(9) = 23  vs DV 20   ·   3d6 = 11 − SP13 |
+--------------------------------+--------------------------------+
```

**Each cell shows at 3×: 160 × 200 of art becomes 480 × 600 real pixels.** One drawn pixel is a
3 × 3 block — about twice the chunk of the field sprites, which is the point of a cut-in.

### 3.2 Draw everything facing RIGHT

Both figures, in both cut-in sheets. The attacker is drawn as you made it; **the defender is
flipped horizontally by the game**, so the two always end up facing each other and you draw one
facing direction instead of two.

The catch: nothing in a cut-in cell may carry *information* that breaks when mirrored — text, a
letter on a shoulder, a holster that has to stay on one hip. Asymmetry in the silhouette is good.

### 3.3 The cell

```
      160 px
  +-----------+  y=0
  |     #     |
  |    ###    |
  |   #####   |     200 px
  |    ###    |
  |   #/ \#   |
  |   /   \   |
  +--- ● -----+  y=190   ← baseline
  +-----------+  y=200
        ↑
      x=80
```

- **Anchor x = 80**, **baseline y = 190.** The 10 px below takes a shell casing, a spent mag, dust.
- The figure fills about **150–175 px** of the 200. Smaller and it floats; taller and the banner
  crops the head.
- **A frame may break the baseline** — recoil lifting the heels, a lunge, a body hitting the
  floor. The anchor is where the pose is measured from, not a cage.

### 3.4 `<id>-attack.png`

| Row | What | Required | If you leave it out |
|---|---|---|---|
| **0** | **fire** — the shot or the main strike. Recoil, muzzle flash, the lot. | **required** | — |
| 1 | melee — blade, fist, Wolvers, rifle butt | optional | row 0 |
| 2 | autofire — a burst, built to loop tight | optional | row 0 at double speed |
| 3 | **stance** — a held aiming pose that loops while the forecast is up and while the defender braces | recommended | row 0 frame 0, held still |

A one-row file is 640 × 200 and is a complete attack sheet.

**Row 3 is the standing half of the cut-in** and it is worth the four cells: without it the
attacker is a frozen frame for the half-second the defender spends bracing. It is the only looping
row in the file.

**Timing.** 7 frames a second by default, so four frames is a bit over half a second. Draw row 0
as *one shot*, not a loop: wind-up, discharge, recovery. Row 2 is the exception — that one loops.

### 3.5 `<id>-hit.png` — including the knockout

| Row | What | Required | If you leave it out |
|---|---|---|---|
| **0** | **brace** — standing, weapon up, the half-second before it lands. **Loops.** | **required** | — |
| **1** | **hit** — damage got through the armour. Flinch, stagger, blood. | **required** | row 0 |
| 2 | **armour held** — it connected, SP ate all of it. Sparks off the plate, no wound. | recommended | row 1 |
| 3 | **critical** — a Critical Injury landed, +5 straight to HP past the armour | recommended | row 1 |
| **4** | **dropped** — the hit that takes them out. Knees, fall, **ending flat on the ground.** | **required for knockouts** | row 1, held and tinted |
| 5 | **out** — the body on the ground, a slow loop | optional | row 4's last frame, held |

A three-row file (640 × 600 — brace, hit, dropped) is the minimum that covers a whole firefight
from first shot to last body.

**Row 4 is the one you said was missing, and it has a hard rule: the last frame has to work as a
still.** When an operative goes down the cut-in ends on that frame and the board takes over, so
frame 3 of a 4-frame drop is the pose that holds. Do not end the row mid-fall.

**Row 5 is optional because row 4's last frame already covers it.** Draw it only if you want the
body to keep moving — chrome arcing, a slow breath — under the "unconscious for a minute" that
RED hands out for a choke or Sleep ammo.

**Rows 2 and 3 are the two worth drawing next**, because the game already knows the difference and
has no way to show it. **Armour held** happens constantly — SP 11 to 13 against 2d6 means most
shots bounce. **Critical** is RED's loudest moment and currently reads as a number in a log.

### 3.6 Which row plays when

The mapping from what actually happens at the table to what you drew. This is also the list of
every case the cut-in has to cover, so it is the list to check your rows against.

| What happened | attacker row | defender row |
|---|---|---|
| the shot misses | fire | brace, held through |
| hits, SP absorbs all of it | fire | armour held → hit |
| hits, damage to HP, still standing | fire | hit |
| two or more damage dice show 6 → Critical Injury | fire | critical → hit |
| HP drops below 1 → Mortally Wounded | fire | **dropped** |
| a death save fails → Dead | fire | **dropped**, then the board fades them |
| choked, stunned or Sleep ammo → Unconscious at 1 HP | fire | **dropped** → out |
| autofire burst | autofire → fire | hit, once for the burst |
| melee or a cyberlimb weapon | melee → fire | hit |
| thrown out of a grapple | melee → fire | dropped, and the board shows **prone** after |
| the weapon jams on a natural 1 (Poor quality) | fire frame 0, held | brace |

Two things to read off that table: **fire** and **brace** carry the whole thing on their own, and
**dropped** is the single row that turns a knockout from a log line into a moment.

### 3.7 What the cut-in will not do

Said now so you do not draw for it:

- **No weapon-specific art.** The fire row plays for a Malorian and for a flamethrower alike.
  Draw a generic sidearm or rifle for that chassis, or keep it a silhouette with a muzzle.
- **No cyberware shown.** Three cyberarms look like none. The chassis is the whole identity.
- **No facing, elevation or cover in the panel.** The cut-in is a close-up; the board behind it
  keeps all of that.
- **No background.** The game draws a dark gradient and the team colour behind your figure.

---

## 4. Rules for every sheet

**Format.** PNG, RGBA 32-bit, not interlaced. PNG-8 with a palette is fine and much smaller — use
it where the art allows.

**Hard-edged transparency.** Everything is drawn nearest-neighbour with smoothing off, because
that is what makes the PS1 look. A feathered, anti-aliased edge turns into a ring of grey
half-pixels. Alpha should be **0 or 255 on the silhouette**. Partial alpha *inside* the figure — a
visor, muzzle smoke, a neon glow — is fine and will look right.

**No background.** Not black, not a colour key, not a checkerboard. Transparent.

**No baked shadow.** The game draws the floor and the shadow under the figure.

**No baked frame, border, panel or caption.** The HUD draws all of that around the art.

**One cell, one pose. Nothing crosses a cell boundary.** A rifle, a blade arc or a muzzle flash
may run to the edge of its own cell; it must not bleed into the next.

**Every row in a file has the same number of frames.** Blank cells at the end of a short row are
fine — a 2-frame idle in a 4-column sheet just leaves two empty.

**No emoji, and nothing traceable to Vandal Hearts, Cyberpunk 2077 or R. Talsorian.** That is an
Avoid line in the brief: the rules come from your spec, the art has to be yours.

**The palette**, if you want the art to sit inside the HUD rather than on top of it:

```
background   #07080b      panel edge   #2b3340
ink          #e6ebf2      dim          #8d99a9      faint   #5a6572
scarlet      #ff2b4a      cobalt       #2b6bff
green        #39ff88      gold         #d9b96a      warn    #ffb020
concrete     #4a4e56
```

Scarlet and cobalt are the two team colours and the two point lights in the room — a red rim from
one side and a blue rim from the other is the house look. A sheet that ignores it still works.

---

## 5. When a sheet or a row is missing

Nothing goes blank and nothing crashes. Every fallback is in the tables above, and **the game says
on screen which one it took**:

```
no cut-in sheet for maltine — board sheet in use
shane-hit.png has 2 rows — "dropped" falling back to "hit"
```

A fallback that keeps quiet is worse than no fallback, because you cannot tell a missing row from
a row you drew badly. So it will not keep quiet.

---

## 6. Prop skins

### 6.1 What a prop is

Props are the cover pieces you place in the room editor. They are real 3D shapes, not billboards,
because the cover system casts rays at their true height — so a skin is a **texture on the shape**,
not a picture of the prop.

Their real dimensions, in world units where **1 unit = 2 metres**:

| Kind | Shape | W × H × D | Height | Material / cover HP | Blocks line of sight |
|---|---|---|---|---|---|
| `crate` | box | 0.72 × 0.55 × 0.72 | 1.1 m | Wood, 5 HP | no |
| `barrier` | box | 0.92 × 0.60 × 0.42 | 1.2 m | Concrete, 10 HP | no |
| `pillar` | cylinder r 0.30 | 1.80 tall | 3.6 m | Stone, 40 HP | **yes** |
| `server` | box | 0.70 × 1.30 × 0.50 | 2.6 m | Steel, 25 HP | **yes** |
| `glass` | box | 0.90 × 1.20 × 0.14 | 2.4 m | Bulletproof Glass, 15 HP | no |
| `barrel` | cylinder r 0.30 | 0.70 tall | 1.4 m | Steel, 25 HP | no |

The shapes are not changing. A skin dresses the shape it is given.

### 6.2 The file

**`assets/props/prop-<kind>.png`, 128 × 128, four 64 × 64 cells:**

```
  +---------+---------+
  |  FACE   |  SIDE   |   FACE  the wide face (a box's front and back;
  |         |         |         a cylinder's whole wrap, all the way round)
  +---------+---------+   SIDE  the narrow face (a box's left and right;
  |   TOP   | WRECKED |         on a cylinder, ignored)
  |         |         |   TOP   seen from above — the camera tilts, you see these
  +---------+---------+ WRECKED the face again, shot to pieces
       128 × 128
```

**A 64 × 64 single-cell file also works** — that one cell covers every face, the top and the
wreck, with the game darkening the wreck. Start there if you want six props in the room tonight.

**The game stretches each cell onto the shape.** A crate is nearly square and comes through
honest; a server rack is 0.7 wide by 1.3 tall, so its face is squashed to half width. Either
ignore it, or pre-distort — draw the server's face stretched *wide* so it lands right. The ratio
for each kind is W ÷ H from the table.

**The WRECKED cell** shows when cover HP reaches 0. Right now the prop simply vanishes, which is
the weakest moment in the room. Burst, holed, scorched, collapsed — whatever says "that is not
cover any more" at a glance.

**`prop-glass` keeps its alpha.** The glass screen is drawn transparent and stays transparent; the
alpha in its face cell is the control. Crazing, an etched corporate logo, a dead HUD overlay —
those read beautifully through a transparent panel.

### 6.3 What the cyberpunk versions could be

Not instructions — just what each slot wants, since the names are generic:

| Kind | Reads as | Could be |
|---|---|---|
| `crate` | low, soft, knock-it-over cover | a stencilled corp shipping crate, stacked ration cases |
| `barrier` | waist-high, hard, deliberate | a crash barrier in hazard chevrons, a riot block |
| `pillar` | floor to ceiling, unbreakable | a cable-wrapped column, a neon-ringed support |
| `server` | tall, blocks sight, worth money | a rack of blinking LEDs, a cooling tower, an ICE node |
| `glass` | tall, see-through, shatters | a cracked ad panel, a sliding partition, a holo-booth wall |
| `barrel` | low, round, obviously volatile | a fuel drum, a coolant cylinder, a chem canister |

### 6.4 New prop kinds

Cheap and welcome. A new kind needs four things and nothing else: a name, which RED cover material
it is made of (that sets its HP), how tall in metres, and whether it blocks line of sight. Send
`prop-<newkind>.png` with those four and it joins the editor's brush list.

### 6.5 Terrain, if you want it later

The six floor types — plain, rubble, water, wall, bridge, marble — are drawn by code: a flat
colour under a Bayer dither. They can take skins the same way: **`assets/terrain/<kind>.png`,
64 × 64, and it must tile seamlessly** in both directions, because one image repeats across the
whole floor. Separate job, not part of what you asked for; here so you know the door is open.

---

## 7. What goes in `config.js`

Every number here is a live tuning value, read on the fly and reachable from the tweak panel,
same as the rest of the game.

| Name | Default | What it does |
|---|---|---|
| `field_cell_w` | 160 | field-sheet cell width |
| `field_cell_h` | 128 | field-sheet cell height |
| `field_baseline` | 120 | where the feet sit in a field cell |
| `field_down_tilt` | 1 | 1 tips a downed figure over when it has no row 7; 0 leaves it upright |
| `cutin_enabled` | 1 | 0 switches the split off and the game plays as it does today |
| `cutin_cell_w` | 160 | cut-in cell width |
| `cutin_cell_h` | 200 | cut-in cell height |
| `cutin_baseline` | 190 | where the feet sit in a cut-in cell |
| `cutin_scale` | 3 | screen pixels per drawn pixel; 2 and 4 also look right |
| `cutin_fps` | 7 | frames a second, matching the board sprites |
| `cutin_brace_s` | 0.5 | how long brace and stance run before the shot |
| `cutin_hold_s` | 1.1 | how long the panel stays after the dice land |
| `cutin_drop_s` | 1.6 | how long the dropped row holds when someone goes down — longer than a normal hit |
| `cutin_min_damage` | 0 | skip the cut-in below this much damage, so grazes stop interrupting |
| `cutin_split_angle` | 0 | 0 is a straight vertical split; above 0 slants it |
| `prop_skins` | 1 | 0 goes back to the flat coloured shapes |

**The six cell values are the escape hatch.** If 160 × 128 or 160 × 200 turns out wrong once you
are drawing — too cramped, too much air, the wrong aspect for your figures — tell me the size you
want and those move. Nothing else changes, because columns and rows are measured from the file.

Any key skips a running cut-in; `cutin_enabled 0` turns it off for good.

---

## 8. When the files are ready

Hand them over and say they are there. Then:

1. I file and rename them into `assets/` as section 1 lays out, and move your three current
   sheets into `legacy/` where they stay as the fallback.
2. I re-bake `assets/sprites.js`. The game runs from a double-click on `index.html`, and a page
   opened from a file cannot load a PNG off disk into a WebGL texture — so every sheet is baked
   into a base64 data URL. **The PNGs stay the editable source**; `sprites.js` is generated and
   must never be hand-edited. Any sheet you change has to be re-baked: one command, one second.
3. I add an entry per file to `assets/provenance.yaml`. Tell me if any came out of an image
   generator and which one — that goes in the record.
4. I build it, run it, and screenshot it for you.

**Partial deliveries are better than waiting.** One chassis' attack and hit sheets are enough for
me to build the whole split camera and show it working; the other two fall back to their board
sheets with the notice from section 5. One `prop-crate.png` proves the prop pipeline. One
`<id>-field.png` with rows 7 and 8 fixes prone and down for that chassis alone.

### Size budget

`sprites.js` is 230 KB today for the three board sheets, and base64 adds a third on top of
whatever a file weighs. Aim for **under 150 KB per cut-in sheet** and **under 250 KB per field
sheet** on disk. At these sizes with flat cyberpunk colour that is easy; it gets tight if the art
is painterly with gradients everywhere. If a sheet comes in much heavier I will say so and suggest
a PNG-8 palette pass, which usually costs nothing visible at this chunk size.

---

## 9. Checklist before you send

- [ ] PNG, RGBA, transparent background, no baked shadow, no baked frame
- [ ] Silhouette edges hard — alpha 0 or 255, no feathering
- [ ] Cut-in figures all face **right**; nothing in a cut-in cell reads wrong mirrored
- [ ] Field cells 160 × 128, figure centred on x=80, feet on y=120
- [ ] Cut-in cells 160 × 200, figure centred on x=80, feet on y=190
- [ ] File width an exact multiple of the cell width; height an exact multiple of the cell height
- [ ] Every row in a file has the same number of frames
- [ ] Field rows in order: front idle, front walk, front fire, back idle, back walk, back fire,
      then hit, down, prone
- [ ] Hit-sheet rows in order: brace, hit, armour held, critical, **dropped**, out
- [ ] **The last frame of `dropped` works as a still** — it is the pose that holds
- [ ] `brace`, `stance`, `out` and both idles **loop**; `fire`, `hit` and `dropped` do not
- [ ] Prop skins 128 × 128, or 64 × 64 for the quick version
- [ ] Named `<id>-field.png`, `<id>-attack.png`, `<id>-hit.png`, `prop-<kind>.png`, with the ids
      spelled `ironclad`, `maltine`, `shane`
- [ ] You can tell me where each file came from, for the provenance record
