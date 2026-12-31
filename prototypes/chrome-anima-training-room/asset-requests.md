# Asset requests - 100 props and 50 textures

Everything here is **already in the game's catalogue**. Each prop and each terrain kind is
registered, placeable in the editor, and fully playable right now - it just draws as a flat
colour or a dithered tone until its PNG exists. So you can draw these in any order, one at a
time, and each one appears the moment you bake it. Nothing has to be finished for anything to
work.

Drawn to `sprite-guide.md`. Read sections 2 (the value ladder), 4 (how to draw a tile that
tiles) and 7 (prop skins) before starting - this file gives you *what* to draw, that one gives
you *how*.

## How to add one

1. Draw it to the measurements below.
2. Save it at the exact filename in the table - the name is how the engine finds it.
3. Run `python tools/bake.py` from the prototype folder.
4. Reload. The bake prints a tally of what is still missing, and stamps the page so the
   browser cannot hand you a cached copy of the old art.

A kind with no PNG is not an error. The game says so once, as a count, in the corner.

## The measurements, in one line each

| | size | cells | notes |
|---|---|---|---|
| **Prop skin** | 128 x 128 RGBA | four 64 x 64: face / side / top / wrecked | value band **55-85** |
| **Terrain top** | 64 x 64 RGBA | one | must tile with itself on all four edges |
| **Terrain side** | 64 x 64 RGBA | one | the vertical face of a raised tile; tiles left-right |

Cell layout for a prop, repeated from the guide so you do not have to flip back:

```
+----------------+----------------+
|  FACE          |  SIDE          |   top-left  = face (the wide front)
|  (0,0)         |  (64,0)        |   top-right = side (the narrow end)
+----------------+----------------+
|  TOP           |  WRECKED       |   bottom-left  = top (seen from above)
|  (0,64)        |  (64,64)       |   bottom-right = the same thing destroyed
+----------------+----------------+
```

**Variants.** A prop with `3 skins` needs `prop-<name>.png`, `prop-<name>-v2.png` and
`prop-<name>-v3.png`. v1 is the clean material. v2 and v3 are the *same wall* with an accent -
a tag, a vent, a stain. They are sprinkled sparsely, so a 50-metre run reads as one wall that
happens to be marked, not as three different walls. This is section 4.3 of the guide and it is
the single thing that most changes how a long wall looks.

**A note on heights.** The `h` column is world units, and one unit is two metres - the game's
own convention, inherited from the 24 props that already exist. It runs about a third tall
against life size (the vending machine that shipped is 3.8 m). I matched it rather than fix it,
because changing the scale now would silently resize every prop in every saved room. Worth
revisiting as its own change.

## Control room - 33 props

A corporate operations centre: the room a crew breaks into. Hard surfaces, cold light, status LEDs as the only colour. Keep it **clean** - this is the one location where the cyberpunk is corporate rather than scavenged, so grime is the exception and reads as damage.

| file | what it is | material | cover HP | h | blocks sight | skins | draw it as |
|---|---|---|---|---|---|---|---|
| `prop-conswide.png` | Wide Console | Steel | 25 | 2.0 m | no | 1 | curved operator desk, three dead screens, amber standby LEDs |
| `prop-conscurve.png` | Curved Console | Steel | 25 | 2.0 m | no | 1 | quarter-arc desk, keyboard tray, one screen still showing a waveform |
| `prop-holotable.png` | Holo Table | Steel | 50 | 1.8 m | no | 1 | waist-high slab projecting a faint blue wireframe above it |
| `prop-mapwall.png` | Map Wall | Steel | 50 | 4.4 m | yes | 3 | tiled screens, a city grid in cyan; v2 cracked, v3 dead black |
| `prop-rackbank.png` | Server Bank | Steel | 50 | 4.0 m | yes | 3 | double-height server rank, green status columns; v2 amber, v3 dark |
| `prop-bladerack.png` | Blade Rack | Steel | 25 | 3.2 m | yes | 1 | open frame, slotted blades, loose fibre looping out the front |
| `prop-patchpanel.png` | Patch Panel | Steel | 50 | 4.0 m | yes | 2 | wall of RJ45 ports and a chaos of patch leads; v2 half torn out |
| `prop-fibrespool.png` | Fibre Spool | Steel | 25 | 1.6 m | no | 1 | industrial drum wound with glowing fibre, a loose tail on the floor |
| `prop-coolriser.png` | Coolant Riser | Steel | 25 | 4.4 m | yes | 1 | frost-sheathed vertical pipe, condensation beading, valve wheel |
| `prop-aircon.png` | Precision Cooler | Steel | 25 | 3.8 m | yes | 1 | floor-standing CRAC unit, louvred front, frost on the lower vanes |
| `prop-batterybk.png` | Battery Bank | Steel | 50 | 2.8 m | yes | 1 | rank of sealed cells on a steel frame, thick orange bus bars |
| `prop-genset.png` | Backup Genset | Steel | 50 | 3.4 m | yes | 1 | yellow diesel set in a sound hood, exhaust elbow, warning decals |
| `prop-breaker.png` | Breaker Cabinet | Steel | 50 | 4.0 m | yes | 2 | grey switchgear door, rotary isolator, lockout tag; v2 arc-scorched |
| `prop-opschair.png` | Ops Chair | Plaster/Foam/Plastic | 0 | 1.8 m | no | 1 | high-backed gel seat on a five-star base, one armrest cracked |
| `prop-glasspart.png` | Glass Partition | Bulletproof Glass | 15 | 4.0 m | no | 3 | floor-to-ceiling pane in a thin steel frame; v2 starred, v3 shattered |
| `prop-blastdoor.png` | Blast Door | Steel | 50 | 4.8 m | yes | 2 | slab door on a track, hazard chevrons, recessed handle; v2 buckled |
| `prop-secdesk.png` | Security Desk | Plaster/Foam/Plastic | 15 | 2.2 m | no | 1 | reception block with a glass top and a card reader on the near edge |
| `prop-turretmt.png` | Turret Mount | Steel | 50 | 3.0 m | yes | 1 | ceiling-less pintle mount, twin barrels folded down, red standby eye |
| `prop-scanarch.png` | Scanner Arch | Plaster/Foam/Plastic | 15 | 4.6 m | no | 1 | walk-through arch, blue scan bar sweeping, floor plate |
| `prop-lockers.png` | Equipment Lockers | Steel | 50 | 4.0 m | yes | 2 | bank of tall grey lockers, one door hanging; v2 all forced open |
| `prop-armscab.png` | Arms Cabinet | Steel | 50 | 3.8 m | yes | 1 | steel weapons cabinet, chain and padlock through the handles |
| `prop-medstation.png` | Med Station | Plaster/Foam/Plastic | 0 | 2.6 m | no | 1 | white wall cabinet with a green cross, open drawer, spilled gauze |
| `prop-printer.png` | Fab Printer | Steel | 25 | 2.8 m | yes | 1 | enclosed resin printer, amber window, half-built part on the bed |
| `prop-cartstack.png` | Supply Cart | Steel | 25 | 1.8 m | no | 1 | wheeled trolley stacked with sealed grey cases |
| `prop-cablespool.png` | Cable Drum | Wood | 5 | 2.0 m | no | 1 | wooden reel on its side, heavy black cable, stencilled lot number |
| `prop-floorhatch.png` | Floor Hatch | Steel | 25 | 0.8 m | no | 1 | lifted access panel leaning on its hinge, dark void beneath |
| `prop-ductrun.png` | Duct Run | Steel | 25 | 4.2 m | yes | 1 | rectangular overhead duct dropping to floor level, taped seams |
| `prop-firepanel.png` | Suppression Panel | Steel | 50 | 3.6 m | yes | 1 | red cylinder bank plumbed into the ceiling, pressure gauges |
| `prop-whiteboard.png` | Smart Board | Plaster/Foam/Plastic | 15 | 3.8 m | yes | 2 | wall board covered in half-erased diagrams; v2 a bullet spray |
| `prop-vaultdoor.png` | Vault Door | Steel | 50 | 4.8 m | yes | 1 | circular bank door, spoked wheel, deep bolt housing |
| `prop-antenna.png` | Relay Mast | Steel | 25 | 4.8 m | no | 1 | slim mast with three stacked dishes and a blinking red lamp |
| `prop-uplinkdish.png` | Uplink Dish | Steel | 50 | 3.2 m | yes | 1 | tilted parabolic dish on a motorised yoke, cable spine |
| `prop-cryocab.png` | Cryo Cabinet | Steel | 50 | 4.0 m | yes | 1 | frosted upright freezer, blue interior glow, vapour at the sill |

## Night club - 33 props

The one location with saturated colour. Magenta and cyan do the lighting; everything else is near-black so the lit things carry. This is where the value ladder earns its keep - a figure at 100-140 must still read against a lit floor, so keep the floor itself **under 60** and put the brightness in small sources, not large areas.

| file | what it is | material | cover HP | h | blocks sight | skins | draw it as |
|---|---|---|---|---|---|---|---|
| `prop-barcounter.png` | Bar Counter | Wood | 20 | 2.2 m | no | 3 | long bar front, back-lit panel, brass rail; v2 bullet-chewed, v3 smashed |
| `prop-backbar.png` | Back Bar | Bulletproof Glass | 30 | 4.2 m | yes | 2 | lit bottle shelving, mirrored back; v2 bottles shot out |
| `prop-barstool.png` | Bar Stool | Steel | 25 | 1.6 m | no | 1 | chrome stool, round red seat, scuffed footring |
| `prop-booth.png` | Booth Seat | Plaster/Foam/Plastic | 0 | 2.2 m | no | 1 | curved vinyl banquette, buttoned back, one panel split |
| `prop-clubtable.png` | Club Table | Steel | 25 | 1.6 m | no | 1 | small round table on a chrome column, glowing rim, two glasses |
| `prop-vipsofa.png` | VIP Sofa | Plaster/Foam/Plastic | 0 | 1.8 m | no | 1 | low leather couch under a magenta wash, cushions askew |
| `prop-ropepost.png` | Rope Post | Steel | 25 | 2.0 m | no | 1 | brass bollard with a sagging velvet rope hooked to it |
| `prop-dancecage.png` | Dance Cage | Steel | 50 | 4.6 m | no | 2 | barred cage on a raised plinth, pink tube light; v2 bars bent |
| `prop-djbooth.png` | DJ Booth | Plaster/Foam/Plastic | 15 | 2.6 m | yes | 1 | angled desk wall of decks and faders, VU meters bouncing |
| `prop-speakerstk.png` | Speaker Stack | Wood | 20 | 4.4 m | yes | 3 | stacked bass bins, torn grille cloth; v2 cone blown, v3 toppled |
| `prop-monitorwdg.png` | Stage Monitor | Wood | 5 | 1.2 m | no | 1 | wedge monitor angled up, gaffer tape across the grille |
| `prop-trussleg.png` | Lighting Truss | Steel | 25 | 4.8 m | no | 1 | triangular alloy truss leg, clamped pars, safety bonds |
| `prop-parcan.png` | Par Can Cluster | Steel | 25 | 2.0 m | no | 1 | four-lamp bar on a yoke, magenta and cyan gels, haze in the beam |
| `prop-lasercan.png` | Laser Projector | Steel | 25 | 1.8 m | no | 1 | squat black head on a bracket, green fan of light, fine haze |
| `prop-hazer.png` | Haze Machine | Steel | 25 | 1.4 m | no | 1 | road-cased hazer on legs, nozzle fogging, duct tape on the lid |
| `prop-mirrorball.png` | Mirror Ball Rig | Bulletproof Glass | 15 | 3.6 m | no | 1 | motorised drop pole with a mirror ball, scattered specular dots |
| `prop-neonsign.png` | Neon Sign | Bulletproof Glass | 30 | 4.0 m | no | 3 | wall-mounted kanji neon, pink and cyan; v2 half dark, v3 broken tubes |
| `prop-vidwall.png` | Video Wall | Bulletproof Glass | 30 | 4.6 m | yes | 3 | tiled LED wall, scrolling ad loop; v2 banding, v3 dead panels |
| `prop-stagestep.png` | Stage Step | Wood | 5 | 1.0 m | no | 1 | single riser step with anti-slip tread and taped edge |
| `prop-podium.png` | Go-Go Podium | Plaster/Foam/Plastic | 15 | 2.4 m | no | 1 | round lit plinth, frosted side glowing violet |
| `prop-bouncer.png` | Barrier Fence | Steel | 25 | 2.2 m | no | 3 | crowd-control barrier, chipped yellow paint; v2 bent, v3 flattened |
| `prop-coatcheck.png` | Coat Check | Wood | 20 | 3.8 m | yes | 1 | hatch counter with a rail of jackets behind a roll shutter |
| `prop-vendingneon.png` | Neon Vendor | Steel | 25 | 3.8 m | yes | 1 | drinks machine with a glowing front, one row sold out |
| `prop-icebin.png` | Ice Bin | Steel | 25 | 1.8 m | no | 1 | stainless well full of ice and necks of bottles, water pooling |
| `prop-kegstack.png` | Keg Stack | Steel | 25 | 2.2 m | no | 1 | three steel kegs, one on its side, hose coupling trailing |
| `prop-bottlecrate.png` | Bottle Crate | Plaster/Foam/Plastic | 0 | 1.2 m | no | 1 | plastic crate of empties, label faded, two bottles broken |
| `prop-toiletstall.png` | Stall Partition | Plaster/Foam/Plastic | 15 | 4.0 m | yes | 2 | laminate cubicle wall covered in marker tags; v2 kicked through |
| `prop-sinkrun.png` | Washroom Sinks | Stone | 40 | 2.0 m | no | 1 | run of three basins under a cracked mirror strip |
| `prop-drugtable.png` | Dealer Table | Wood | 5 | 1.6 m | no | 1 | folding table with scales, baggies and a cash roll |
| `prop-cashcage.png` | Cash Cage | Steel | 50 | 4.2 m | yes | 1 | barred payment window, slot tray, intercom grille |
| `prop-danceplate.png` | Lit Floor Plate | Bulletproof Glass | 15 | 0.6 m | no | 1 | single glowing floor panel, colour cycling, scuffed surface |
| `prop-mirrorpanel.png` | Mirror Panel | Bulletproof Glass | 30 | 4.4 m | yes | 3 | full-height mirror in a chrome frame; v2 starred, v3 shattered |
| `prop-graffpillar.png` | Tagged Pillar | Concrete | 25 | 4.6 m | yes | 1 | structural column buried under layered spray tags |

## Abandoned factory - 34 props

Dead plant: rust, oil, broken glazing, daylight implied from a hole in the roof. The widest silhouettes in the set. Most of these are **thick** cover, which is 40-50 HP, so a factory fight is slower and more about position than the alley is.

| file | what it is | material | cover HP | h | blocks sight | skins | draw it as |
|---|---|---|---|---|---|---|---|
| `prop-presshead.png` | Stamping Press | Steel | 50 | 4.8 m | yes | 1 | massive press frame, ram at the top, oil-black guide pillars |
| `prop-lathe.png` | Lathe | Steel | 50 | 2.8 m | yes | 1 | long bed lathe, chuck jaws open, swarf curled on the ways |
| `prop-conveyor.png` | Conveyor Run | Steel | 25 | 1.8 m | no | 3 | belt on roller legs; v2 belt torn, v3 frame collapsed |
| `prop-robotarm.png` | Assembly Arm | Steel | 50 | 4.0 m | yes | 1 | orange six-axis arm folded at rest, cable loom down the spine |
| `prop-cnccell.png` | CNC Cell | Steel | 50 | 4.2 m | yes | 1 | enclosed machining cell, scratched window, coolant mist inside |
| `prop-weldrig.png` | Welding Rig | Steel | 25 | 3.0 m | yes | 1 | wire feeder on a trolley, torch hung on the handle, scorch marks |
| `prop-toolchest.png` | Tool Chest | Steel | 25 | 2.0 m | no | 1 | red roller cabinet, drawers part open, spanners on the top |
| `prop-workbench.png` | Workbench | Wood | 5 | 1.8 m | no | 1 | battered timber bench with a vice bolted to the near corner |
| `prop-palletrack.png` | Pallet Racking | Steel | 50 | 4.8 m | yes | 3 | upright racking bay loaded with crates; v2 half empty, v3 buckled |
| `prop-palletstack.png` | Pallet Stack | Wood | 5 | 1.4 m | no | 1 | stack of blue plastic pallets, top one cracked |
| `prop-cratelarge.png` | Shipping Crate | Wood | 20 | 3.0 m | yes | 3 | stencilled timber crate; v2 lid prised, v3 staved in |
| `prop-drumrack.png` | Drum Rack | Steel | 50 | 3.2 m | yes | 1 | tilted frame of chemical drums with taps and a drip tray |
| `prop-chemvat.png` | Chemical Vat | Steel | 50 | 4.0 m | yes | 1 | riveted vat, inspection hatch, green residue down one side |
| `prop-mixer.png` | Mixing Tank | Steel | 50 | 4.4 m | yes | 1 | stirred tank with a motor on top and a sight glass at the waist |
| `prop-silo.png` | Feed Silo | Steel | 50 | 4.8 m | yes | 1 | conical-bottomed silo on legs, ladder up the side, rust bloom |
| `prop-pipebank.png` | Pipe Bank | Steel | 50 | 4.2 m | yes | 3 | bundled horizontal pipes, lagging split; v2 leaking, v3 ruptured |
| `prop-valvewheel.png` | Valve Stand | Steel | 25 | 2.4 m | no | 1 | red handwheel on a riser, gauge, chained tag |
| `prop-boiler.png` | Boiler | Steel | 50 | 4.6 m | yes | 1 | lagged horizontal boiler on saddles, firebox door, soot streak |
| `prop-furnace.png` | Furnace Door | Steel | 50 | 4.4 m | yes | 2 | cast door in a brick surround, glowing seam; v2 cold and cracked |
| `prop-ladle.png` | Pour Ladle | Steel | 50 | 3.0 m | yes | 1 | refractory-lined ladle on a yoke, slag crusted round the lip |
| `prop-scrappile.png` | Scrap Pile | Steel | 25 | 2.0 m | no | 3 | heap of cut offcuts and rebar; v2 flatter, v3 mostly rust |
| `prop-rustbarrel.png` | Rusted Barrel | Steel | 25 | 1.4 m | no | 3 | corroded drum, lid gone; v2 crushed, v3 split and leaking |
| `prop-gascylinder.png` | Gas Cylinders | Steel | 25 | 2.6 m | no | 1 | pair of bottles chained to a frame, one valve cap missing |
| `prop-forklift.png` | Forklift | Steel | 50 | 3.6 m | yes | 1 | abandoned forklift, forks down, one flat tyre, cab glass gone |
| `prop-hoistchain.png` | Chain Hoist | Steel | 25 | 4.4 m | no | 1 | chain block hanging from an overhead beam, hook at head height |
| `prop-gantryleg.png` | Gantry Leg | Steel | 50 | 4.8 m | yes | 1 | lattice crane leg bolted to a pad, cable tray strapped to it |
| `prop-stairflight.png` | Stair Flight | Steel | 50 | 4.0 m | no | 1 | open steel stair with a handrail, treads worn through the paint |
| `prop-mezzrail.png` | Mezzanine Rail | Steel | 25 | 2.2 m | no | 3 | tube handrail with a kick plate; v2 a section missing, v3 flattened |
| `prop-ventfan.png` | Extract Fan | Steel | 50 | 4.0 m | yes | 1 | wall fan in a round housing, blades stopped, grime feathering out |
| `prop-brokenwin.png` | Broken Window Bay | Bulletproof Glass | 30 | 4.6 m | no | 3 | steel-framed industrial glazing; v2 half out, v3 empty frame |
| `prop-collapse.png` | Collapsed Roof | Concrete | 25 | 3.4 m | yes | 1 | fallen slab and bent purlins, daylight implied from above |
| `prop-rebarclump.png` | Rebar Clump | Concrete | 10 | 2.4 m | no | 1 | broken concrete with rebar twisting up out of it |
| `prop-firebarrel.png` | Fire Barrel | Steel | 25 | 1.6 m | no | 1 | drum with a live fire in it, warm underlight, ash around the base |
| `prop-cablereel.png` | Heavy Cable Reel | Wood | 5 | 2.6 m | no | 1 | tall wooden reel, armoured cable, one flange split away |

## Terrain - 50 textures

Every terrain kind wants **two** files: `<name>.png` is the top, what you walk on, and
`<name>-side.png` is the vertical face shown when the tile is raised. The side is optional -
without it the top art is tiled down the face, which works but reads as a smear on anything
over one step. The alley's buildings only started looking like buildings when `wall-side.png`
arrived, so the sides are worth more than their count suggests.

Floors sit in the **30-45** value band and walls in **22-36**. They are the darkest things on
screen on purpose: every figure is 100-140, and the contrast is what makes a unit findable.

| top | side | what it is | movement | draw it as |
|---|---|---|---|---|
| `servertile.png` | `servertile-side.png` | Server Floor | normal | raised antistatic panels, fine seams, a lifted corner |
| `grating.png` | `grating-side.png` | Steel Grating | normal | open mesh over a dark void, diagonal tread bars |
| `cablefloor.png` | `cablefloor-side.png` | Cable Floor | normal | glass panels over bundled trunking lit from beneath |
| `hazard.png` | `hazard-side.png` | Hazard Stripe | normal | yellow and black chevrons, paint scuffed to bare steel |
| `glassfloor.png` | `glassfloor-side.png` | Glass Floor | -1 evade | smoked structural glass, hairline cracks, cold reflection |
| `dancefloor.png` | `dancefloor-side.png` | Dance Floor | normal | lit grid squares, colour varying cell to cell, scuffed gloss |
| `neongrid.png` | `neongrid-side.png` | Neon Grid | normal | dark panel scored by glowing cyan lines, wet sheen |
| `carpet.png` | `carpet-side.png` | Velvet Carpet | normal | deep red pile, cigarette burns, a drink stain spreading |
| `stage.png` | `stage-side.png` | Stage Deck | normal | matt black ply, gaffer tape lines, screw heads at the joints |
| `mirrorfloor.png` | `mirrorfloor-side.png` | Mirror Floor | -1 evade | polished mirror tiles, smeared, reflecting unseen light |
| `plating.png` | `plating-side.png` | Steel Plating | normal | chequer plate, raised lozenges, oil in the low spots |
| `oilstain.png` | `oilstain-side.png` | Oiled Concrete | normal | grey slab blotched with black oil, boot prints through it |
| `gravel.png` | `gravel-side.png` | Slag Gravel | 2 move, +10% block, +2 evade | loose grey clinker and crushed slag, no two stones alike |
| `railtrack.png` | `railtrack-side.png` | Rail Track | 2 move | narrow-gauge rails in sleepers, grease on the railhead |
| `catwalk.png` | `catwalk-side.png` | Mesh Catwalk | normal | expanded metal walkway, bolt plates, a dropped spanner |
| `sludge.png` | `sludge-side.png` | Chemical Sludge | 2 move, -2 evade | viscous green-brown pool, skin on the surface, dull bubbles |
| `asphalt.png` | `asphalt-side.png` | Cracked Asphalt | normal | worn blacktop, fine aggregate, cracks sealed with tar |
| `wetasphalt.png` | `wetasphalt-side.png` | Wet Asphalt | -1 evade | the same blacktop soaked, neon smeared in standing water |
| `concrete.png` | `concrete-side.png` | Poured Concrete | normal | flat power-floated slab, faint trowel arcs, a saw-cut line |
| `cracked.png` | `cracked-side.png` | Cracked Slab | +10% block, +1 evade | concrete broken into plates, weeds in the gaps |
| `rust.png` | `rust-side.png` | Rusted Deck | normal | iron eaten to orange scale, pitting, a bright scratch |
| `ductfloor.png` | `ductfloor-side.png` | Duct Grille | normal | recessed louvred grille, lint caught in the blades |
| `duckboard.png` | `duckboard-side.png` | Duckboard | normal | slatted timber walkway, dark between the boards |

### Sides for the six that already have tops

These kinds ship with their top drawn and no side. Water needs none - it never sits raised.

| file | draw it as |
|---|---|
| `plain-side.png` | the vertical face of a raised plain tile - packed earth and cut asphalt |
| `rubble-side.png` | the face of a raised rubble tile - loose fill held by a kerb |
| `bridge-side.png` | the face of a raised bridge tile - riveted girder web and shadow |
| `marble-side.png` | the face of a raised marble tile - cut stone courses, one chipped |

## What to draw first

The board is mostly floor and wall, so those change the most for the least work.

1. **The four missing sides** for the floors you already have - `plain-side`, `rubble-side`,
   `bridge-side`, `marble-side`. Four files, and every raised tile in every existing room
   improves at once. Cheapest win on the list.
2. **The shared terrain**, tops first - `asphalt`, `concrete`, `cracked`, `rust`. These serve
   all three locations and the alley.
3. **One location, end to end.** Pick whichever you want to build a room in and draw its five
   or six floors plus its ten most distinctive props. A half-dressed location is worth more
   than three locations one-third done.
4. **The wall-type props with variants** - these repeat in runs, so they carry a room.
5. Everything else, in whatever order is fun.

## Prompting for these

The guide's section 9 has the full prompt scaffolding. The short version, per file:

> Pixel art sprite sheet, 128x128, exactly four 64x64 cells in a 2x2 grid. Top-left: the
> object seen face on. Top-right: the same object from its narrow side. Bottom-left: the same
> object seen from directly above. Bottom-right: the same object destroyed. **[the "draw it
> as" text from the table]**. PS1-era low-fidelity look, limited palette, hard pixel edges,
> no anti-aliasing, no outline glow. Mid-tones around 55-85 on a 0-255 luminance scale.
> Transparent background. No text, no watermark, no logo, no border.

And for a terrain tile:

> Pixel art texture tile, exactly 64x64, seamlessly tileable on all four edges. **[the "draw
> it as" text]**. PS1-era low-fidelity look, limited palette, hard pixel edges, no
> anti-aliasing. Even coverage with no centred motif and no vignette - it will be repeated
> dozens of times in a grid and any centre of interest becomes a visible pattern. Mid-tones
> around 30-45 on a 0-255 luminance scale. No text, no watermark, no logo, no border.

The two things that most often come back wrong are a **centred motif** (which tiles into
polka dots) and a **drop shadow along one edge** (which tiles into stripes). Section 4.2 of
the guide has the test to run before you send one over.
