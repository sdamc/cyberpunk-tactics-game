# Game Brief: Chrome Anima — Training Room

## In your words

> i want to create a tactics game with cyberpunk theme. for that purpose, i uploaded the game's rules on the cyberpunk_rules.md. i also uploaded vandal-hearts-mechanics-reference.md to give you an idea that i want a game similar to vandal hearts 1 that is a tactical rpg with a very retro ps1 design. the overall storyline is in the chrome-annima.md

1. Slice: "as a prototype, we will have a customizable single room as training mode. players will be able to create a room, position the objects and insert the characters. to make it easy, it must be able to create a character in the opening menu, so one can use the same character in several rooms. the rooms will also be saved as files, so i can reopen a previous room and improve it. dont forget that i must be able to add and remove chars and items before the start of a practice. also, players will control both teams so there is no ai"
2. Feel: "the closest do RED's d10"
3. Rules depth: "all of RED's math go in, but netrunning will need a different type of room. make it possible to chose before entering training"
4. Fallen unit: "for now dont worry about next match. we will use a one and done training room"
5. Camera: "vandal hearts camera"
6. Look: "vandal hearts 2d sprites nd 3d terrain. ill provide the sprites, just tell me where to upload them"
7. Squad: "not important in trainin mode"
8. Challenge: "not important now in trainingg mode" · "all campaign related decisions will be left for later"
9. Facings: "optioon 2. i fixed the sprites for you" — front and back sheets provided

**Pitch:** Build a room, drop in operatives you made yourself, and fight both sides of a Cyberpunk RED firefight on a rotatable Vandal Hearts grid.

**Genre:** tactical RPG (sandbox training room)

**Controls:** every screen prints its own keys at the foot. In combat: arrows or a click move the cursor, `Enter` moves or attacks, `F` opens the actions, `V` ends the turn and sets facing, `C` and `Tab` inspect, `L` spends LUCK, `Q`/`E` rotate the camera 90°, `R` tilts, `+`/`-` zoom, `P` pauses. In Preparation: `[`/`]` pick the operative, arrows spend Rank points, `K` switches speedware, `Enter` rolls Initiative. In the editor: `1`–`6` pick terrain, `[`/`]` raise and lower elevation, `O`/`P` place props, `S` saves to a file. In Operatives: arrows pick a card, `ENTER` opens it, `N` builds one, `R` renames it, `C` copies, `D` removes, `PAGE UP`/`PAGE DOWN` turn a page. In the creator: `TAB` walks the five sections, `ENTER` types into a text field, and on CHROME the arrows move between the twelve installation points and their catalogues, `ENTER` installs or takes a piece out, `K` sets the Skill Chip's skill, `Z` strips it all.

**Question:** Does Cyberpunk RED's full math play cleanly on a Vandal Hearts grid — and is a room you built yourself enough to want to practise in it?

**Hooks:** You are the GM and both players. Every roll is RED's real math, shown openly: `STAT + Skill + 1d10` against a Range DV, SP ablating a point a hit, a Critical Injury when two damage dice come up 6. Rooms and operatives are files you keep and re-open.

**Intent:** *no goal to reach* (you said) · *soft or no failure* (you said)

**After play:** "1 In all interfaces, the UI must show the hotkeys for all possible actions / 2 I didnt find how to create a new operative in the Operatives Menu. There showld be a easy to access, always avalieble list of operatives / 3 i know how to create a new empty room, but i should see a list of all my saved rooms so i can pick one for editting if i want to / 4 The default room has 12x12 pixels but i want 32x32 / 5 the combat is more weapon focused so its important to have a visible shooting line when i lock into an atttack. also, i need a model to show when i chose an attack, showing the relevant offensive and defensive stats and the possible outcome depending on the d10. also, the range should be available as soon as i chose a character / 6 the Figures Menu is useless, remove it / 7 this is turn based, so we should have a logical sequence: preparation (activate initiative or other temporary mods) > start (quehre you roll initiative order) > combat (based on the initiative. then it should follow a turn sequence order. / 8 it should be easier to click one all the available units and check them for intelligence and planning"

**After play:** "1 add a . gitignore file so we only commit what was developed, not the .claude contents nor the Claude Game Studio Files / 2 create a branch feat/version-2 to push changes to github, then let me open the PR / 3 allowme open the text box inside operators to rename the characters / 4 we should implement the full Cyberware options with 12 slots and multipick lists on all of them, and then add out cyberware shoip with the cyberpunk red's prices and stat modifiers and effects / 5 we need to expand the operatives limit to 100 ordered aphabetically"

## Look and references
- Look: PS1-era 2.5D — your 2D sprites billboarded upright on 3D grid terrain with discrete elevation steps. Low-res dithered ground textures, point filtering (no smoothing), heavy distance fog, slight vertex jitter on the terrain. Palette with roles: gray concrete `#4a4e56` and wet asphalt for ground; white stone and gold for Papal-tier blocks; scarlet `#ff2b4a` = side A, cobalt `#2b6bff` = side B, carried as a rim-light on the sprite and as the team colour in the HUD; sickly green `#39ff88` reserved for the netrunning room's wireframe architecture. Tile highlights: blue for movement range, red for attack range, as Vandal Hearts. Signature detail: the exaggerated stylised blood fountain on a KO, drawn in code. Every figure drawn, no emoji, no plain circles.
- Sprites (yours, in `references/`): `igor-ironclad-1.png`, `ivo-maltine-1.png`, `paul-shane-1.png` — each 320x384 RGBA, a 4x6 grid of 80x64 cells, binary alpha, ~40 colours. Rows 1-3 front view, rows 4-6 back view; each triplet is idle / walk / fire (brace, flash, flash+smoke, recover). Mirrored horizontally for the two side facings, giving all four the rotating camera needs. Anchored to the cell baseline at y=60. Hit and death frames are not in the sheets: a flash, a shake and the code-drawn blood fountain stand in. An operative made in the creator picks one of the three sets as its look.
- References: Vandal Hearts 1 (the grid, elevation, facing, counters, the camera, sprites-on-terrain, the blood spray); Cyberpunk RED (every formula, DV table and damage die); Chrome Anima (the palette of Rome 2077 — concrete ruins, exposed wiring, scarlet/cobalt neon); Signalis and Crow Country (PS1 dithered software-render feel).
- View: 2.5D · Camera: angled isometric, rotatable in 90° steps and tiltable, as Vandal Hearts — *(you said)*

## First minute

The opening menu offers Operatives, Rooms and Start Practice. You open Operatives and build one: allocate 62 STAT points across the ten STATs, 86 skill points (the 13 Basic Skills already at 2), pick a Role, spend 2,550eb on a Heavy Pistol and Light Armorjack, and choose Ironclad's chassis as her look. HP computes itself: `10 + 5 * ceil((BODY + WILL) / 2)`. You save her. You open Rooms, take an empty 12x12 plate, paint concrete, raise a two-step block with `]`, drop three crates and a stretch of thin wood cover, and save the room to a file. Start Practice: you pick Meatspace, place her on a scarlet tile and a Boosterganger on a cobalt one, press Begin. You move her four squares, the tiles light blue, you click the ganger 9m away — the panel reads `REF 7 + Handgun 5 + 1d10 vs DV15`, rolls a natural 10, explodes into another d10, and 3d6 goes in against SP11, which drops to SP10. Two sixes come up. The Critical Injury table takes over, +5 straight to HP, and a Broken Arm makes him drop the pistol. That's the hook paying off: RED's math, fully visible, on a board you built.

## Challenge

No difficulty curve — the trouble is whatever you place on the board. A practice ends when one side has no standing units, or when you end it from the menu; a loss costs nothing but restarting. RED's own lethality supplies the tension: Seriously Wounded at half HP is `-2` to everything, Mortally Wounded is a death save every turn, and a single Critical Injury can end a unit. *(provisional — you parked difficulty)*

## Core loop
- Make an operative in the menu → saved to your roster, reusable in any room.
- Build or re-open a room → paint terrain and elevation, place cover and props → save it as a file.
- Set up a practice → pick Meatspace or Netrunning, add and remove units and items on both sides until you press Begin.
- Play both sides turn by turn → Player Phase A, Player Phase B, every roll shown → someone drops → you learn what the room and the build actually do, and go change one of them.

## Goal & fail state
- A practice is complete when one side has no standing units, or you end it from the menu. There is no campaign win and no permanent loss — a downed unit is simply out of *this* practice.

## Features
- [x] Room editor — square grid, integer elevation, terrain types (plain, rubble/thicket, water, wall, bridge) with defence and evasion bonuses, placeable cover props carrying RED's cover HP by material (steel 50/25, concrete 25/10, wood 20/5, plaster 15/0). Save and re-open rooms as `.json` files.
- [x] Operative creator in the opening menu — Complete Package generation (62 STAT points bounded [2,8], 86 skill points, 13 Basic Skills at 2, 2,550eb + 800eb fashion), all ten Roles with their Rank 4 ability, derived HP / Seriously Wounded / Death Save / Humanity, and a choice of the three sprite sets. Roster persists across rooms and exports as a file.
- [x] Practice setup — choose Meatspace or Netrunning before entering, then add and remove characters and items on either side freely until Begin.
- [x] Vandal Hearts turn loop — strict phase-based turns, both sides player-controlled (no AI), split movement, orthogonal 4-direction moves, non-committing Examine and Push, facing chosen at turn end, front/side/back block chances, melee counter-attacks, ranged counter asymmetry, elevation advantage.
- [x] Cyberpunk RED combat math, in full — `STAT + Skill + 1d10` vs DV, the seven difficulty tiers, criticals on natural 10 and 1, LUCK spend, the full Range DV table per weapon class, autofire `2d6 * margin`, shotgun shells, suppressive fire, explosives in a 5x5 area, melee halving SP, brawling damage by BODY, grapple/choke/throw, SP ablation (-1, -2 for AP), both Critical Injury tables, wound states, death saves, armour and cover.
- [x] Netrunning room — a different room type: procedurally generated NET architecture (3d6 floors, branches on 7+, Lobby table, difficulty tiers), Interface actions by Rank, Black ICE, Demons, programs in cyberdeck slots, REZ and brain damage.
- [x] PS1 presentation — your sprite sheets sliced to 80x64 cells and billboarded on 3D elevated terrain, four facings from front + back + mirror, idle/walk/fire animation, 90° camera rotation and tilt, dithering, point-filtered textures, distance fog, blue move / red attack tile highlights, blood fountain on KO.
- [x] Three-stage turn sequence — **Preparation** (spend the Solo's Combat Awareness Rank points, switch speedware on), **Initiative** (`REF + 1d10`, ties rerolled, the order shown and held for the fight), then **Combat** running down that order one operative at a time, a new Round at the top of the list.
- [x] The shot, before you take it — a firing line from attacker to target, green when clear and dashed scarlet with the blocking square marked when not; and a forecast panel giving both sides' numbers, the exact chance to hit by enumerating the d10, what the die needs, the damage band after SP, and the odds of a Critical Injury. Every enemy carries its distance and Range DV as soon as an operative is picked.
- [x] Click or Tab any operative on the board to inspect them — full card, both sides, without taking their turn.
- [x] Operatives list — all twelve roster slots on one screen, build, edit, copy, delete, import and export from there.
- [x] Rooms list — every saved plate on one screen, pick one to edit, take one into practice, or start a new one.
- [x] Every screen prints its own hotkeys, in full, at the foot of the screen.
- [x] Cyberware, in full - spec 8.2's twelve installation points (Fashionware, Neuralware, each Cyberoptic, the Cyberaudio suite, Internal and External body, each Cyberarm and Cyberleg, Borgware), each a multi-pick list capped by its own option slots and gated on its foundational housing. The shop gives every piece its price, its Humanity Loss, the slots it eats and what it does, and marks whether that price and HL are the spec's words or this build's reading of the Price Category table.
- [x] What the chrome does, wired rather than described - Kerenzikov and Sandevistan on Initiative, Grafted Muscle & Bone Lace and the Linear Frames on BODY (so on HP, Death Save and brawling damage), Skin Weave and Subdermal Armor on SP (highest layer wins), the Targeting Scope on Aimed Shots, TeleOptics past 51m, the Pain Editor cancelling the wound penalties, the Skill Chip's +3, and Big Knucks, Talon Foot, Cybersnake and Vampyres as weapons you can carry. Humanity Loss drags EMP down with it and says so.
- [x] A text box - press ENTER on a typed field, or R on a roster card, and type. Renaming re-files the operative alphabetically.
- [x] The damage shows inside the cut-in - a big number over the one who took it, climbing through the react phase and hanging while you read the roll, with TO HP under it; "SP HELD" or the outcome's word when nothing got through. The board still throws its own number once the cut-in lets go, which is what you see when the cut-in is skipped or switched off.
- [x] The mouse does more than point - the wheel zooms, the right button is the `[` key on whatever screen you are on (stepping the operative in Preparation, the roster in Start Practice, lowering a square in the editor), and a double click is ENTER, which is what lets the mouse drive the list screens. Left click is untouched. `mouse_bindings 0` puts all three back.
- [x] The camera goes where the cursor goes. It used to lock onto the selected operative, so zooming in and then moving the cursor away to read the board lost the cursor off screen. Play now follows the cursor, as every other board scene already did, except while someone is actually walking, when the camera stays with the walk.
- [x] A prop fills its square. Only pillars and server racks used to stop a unit, because only those block line of sight - a different question from whether you can stand there, and crates, barriers, glass and barrels could all be stood on. Now any standing prop blocks: movement, placement in Start Practice, and filling from the start squares, which skips a blocked square instead of stacking someone into it. A prop cannot be dropped onto someone either, and a wrecked prop is rubble and blocks nobody. `props_block_move 0` restores the old rule.
- [x] One Action a turn, and the movement survives it. `F` checked that the Action was spent but the two Enter-on-the-cursor routes into the same menu did not, so with movement left you could put the cursor back on the target and fire again, and again. RED gives 1 Move Action and 1 Action: the Action goes, the squares stay. Trying to act twice now says so and tells you what is left. The blue movement squares stay lit after the shot; only the red can-be-hit squares go.
- [x] Floating damage - the number comes off the figure it landed on and rises, scarlet for HP lost, blue "SP held" when the armour ate it, gold for CRITICAL and the injury's name under it. Spawned when the shot resolves but frozen while the cut-in plays, so it runs when the board comes back rather than behind the cut-in. It scales with the camera and is drawn over the range tags.
- [x] Every outcome has a word, on the board and in the cut-in: NO SHOT, JAMMED, MISS, DODGED, THE ARMOUR HOLDS, HIT, CRITICAL INJURY, DOWN - each in its own colour, with a line under it saying what it means (a dodge is not a miss: it is DEX + Evasion rolled against the attack because the defender has REF 8+). A shot that never reached the defender leaves them on the idle row instead of flinching.
- [x] The folder library - `data/rooms/` and `data/operatives/` hold maps and operatives as files, read at startup and listed beside whatever is saved in the browser, marked "from the folder". A map is either the tiles the game's own Export writes, or a short `build(m)` function with helpers (`fill`, `rect`, `border`, `line`, `tile`, `prop`, `start`) - which is how a map written from a description should be authored. An operative file only has to say what differs from a blank build. SHIFT+X in the Rooms list writes a room out in the folder's own form. Browser-saved entries shadow a file of the same name, and nothing in the browser is ever written over a file. `data/library.js` is the format's documentation.
- [x] No Eurodollar cap - this is a sandbox, so an operative may spend whatever it likes. The purse is still shown, as a multiple rather than a limit (`6010eb  2.4x purse`), the chrome shop header counts up instead of down (`1110eb spent`, not `1440eb left`), nothing turns scarlet for being dear, and an over-spent operative still reads LEGAL and saves. `eb_limit 1` puts the old 2,550eb cap back.
- [x] The roster holds 100 operatives, A to Z, a page of cards at a time, with no empty slots to step over and a card at the end that builds a new one.
- [x] The combat cut-in - the screen splits when a shot resolves: the attacker firing on one side, the one being shot taking it on the other, both blown up from the field sheets at four screen pixels per drawn pixel, about ten times the size they are on the board. Four phases - brace, fire, react, hold - each with its own length in `config.js`, and each row spread evenly across its phase rather than run at a fixed frame rate, so lengthening a phase genuinely slows that animation: the muzzle flash now holds for about four tenths of a second instead of flicking past in two frames. The banner underneath carries the whole roll, the verdict (miss, the armour holds, hit, critical injury, down) and the damage after SP. The defender is mirrored so the two face each other. Any key skips it; `cutin_enabled 0` turns it off. It draws from the field sheets until the dedicated 160x200 attack and hit sheets of `sprite-guide.md` section 3 arrive, which swap in here.
- [x] Field sheets at twice the resolution - 160x128 cells, 4 x 9, measured from the file rather than assumed, so a sheet may carry any number of frames and any of the nine rows. Rows 6, 7 and 8 fixed the three states the board used to get wrong: a hit flinch instead of only a white flash, a body on the ground for Unconscious and Dead instead of a figure standing upright tinted maroon, and a prone figure lying down instead of standing while the cover system treated them as half a metre tall. A sheet that is short of a row says so on screen and falls back down a named chain.
- [x] Prop skins - a cyberpunk texture on every cover piece: the wide face, the narrow side and the top mapped onto the real 3D shape, and the wrecked cell left standing low on the board once cover HP runs out, where the prop used to just vanish.

## Your systems
- customizable single room as training mode · in the slice
- create a room, position the objects, insert the characters · in the slice
- create a character in the opening menu, reusable across rooms · in the slice
- rooms saved as files, reopen a previous room and improve it · in the slice
- add and remove chars and items before the start of a practice · in the slice
- players control both teams, so there is no ai · in the slice
- all of RED's math · in the slice
- netrunning as a different room type, chosen before entering training · in the slice
- your sprites, front and back facings · in the slice
- hotkeys shown on every screen · in the slice
- an always-available list of operatives · in the slice
- a list of saved rooms to pick one for editing · in the slice
- a 32x32 default room · in the slice
- a visible shooting line and an attack forecast before you commit · in the slice
- preparation, then initiative, then combat in initiative order · in the slice
- click any unit to inspect it for planning · in the slice
- rename an operative by typing into a text box · in the slice
- the full cyberware list, twelve installation points, multi-pick · in the slice
- a cyberware shop with prices, stat modifiers and effects · in the slice
- up to 100 operatives, ordered alphabetically · in the slice
- campaign, story, missions, the Chrome Anima plot · later
- progression between matches · later

## Keep
-

## Avoid
- Enemy AI of any kind — you said players control both teams
- Anything that carries between practices: XP, gold penalties, wounds, a roster that remembers the last fight — you said one and done
- Campaign, story beats, cutscenes, the four-faction plot, named NPCs as fixed squadmates — you said all campaign decisions are left for later
- Difficulty tuning and balance curves — you parked them
- Vandal Hearts' own characters, art, names and UI, and CD Projekt / R. Talsorian branding: the rules are built from your spec, the game is yours

## Out of scope
- A campaign map of battles with a story → grow it
- Classes and promotions (the Dojo tree) → add it as a feature
- A base, research and gear between battles → add it as a feature
- Soldiers with names, histories and a memorial → add it as a feature
- Fire, rain and lightning on the battlefield → change it after play
- Moves queued and played together in real time → change it after play
- No online or shared play of any kind: both sides are played at one keyboard, hotseat
- No mid-practice save; a room file stores the layout, not a fight in progress

## Build order
1. The slice: opening menu → operative creator → room editor with save/load → practice setup with add/remove → the Meatspace turn loop with RED's core resolution, SP ablation, criticals and wound states, on the rotatable 3D grid with your sprites.
2. RED's fuller combat math: autofire, shotgun, suppressive fire, explosives, grapple/choke/throw, both Critical Injury tables, death saves, Role abilities.
3. The Netrunning room as the second room type.
4. Cyberware, Humanity and the gear economy in the creator. **Done, iteration 2; corrected against the complete implant spec in iteration 3.**
5. The full equipment catalogue - weapon quality, attachments, the clip chart, every ammunition type, the exotics, head armour and shields. **Done, iteration 3.**
6. A line of fire cast as a real ray in metres, that props, terrain and other operatives stop. **Done, iteration 3.**
7. The GUI round: the combat cut-in and the prop skins. **Guide written, iteration 4. Field sheets and prop skins in, iteration 5. Cut-in built, iteration 6, drawing from the field sheets. Iteration 9: the dedicated 160x200 attack and hit sheets swapped in as promised, so the cut-in now plays an aiming stance, a shot, and the right reaction of five - brace, hit, armour held, critical, dropped; three more chassis, eighteen more prop kinds with alternative skins, and real terrain textures.**
8. The board reading itself: an HP bar over every sprite in its side's colour, and the Death Save given a moment of its own. **Done, iteration 9 - and the save turned out never to have been rolled at all.**

**After play:** "1 - create branch feat/hardware-v2 / 2 - improve the cyberware sockets to 3 for each type / 3- read the cyberpunk-red-implants to correct your assumptions since it is supposed to be the complete RED's list. Implement the encessary rules in the code so all implants have their desired effect / 4- implement the cyberpunk-red-equipment.md in the weapon shop. / 5- implement a cover system where phisical objects (the ones we place in the room and also characters can stay inh te shooting line and hence make a shot impossible. Make sure that, for that purpuso, vertical and horizontal distances and trajectories are considered"

**After play:** "now it looks like most of the mechanics are already working. ill invest more on the GUI. i want that in a combat: 1- The camera splits between the attacker and the attacked, shoing one attacking and the other being hit. Ill provide a attacking sprite grid and a defending/wonded sprite / 2- The scenery have skins for the props in a cyberpunk theme. Ill provide the sprites, but i need you to write a guide for me on how they should be in termos of configs and organization"

**After play:** "your spect terribly misses the character standing and waling, wich could be a separate sprite, and also a knocked out frames in the \"hit\" sprite. improve it"

**After play:** "aaaight, ive uploaded my new 3 -field png images. ive also uploaded somme props but havent added them to my notes.md. add it if necessary and lets try to render these new sprites to check if our gui is improved"

---

**Kill condition:** if setting up a practice takes longer than playing one, two simplification rounds in.

**Who it's for / what they feel:** you, testing whether RED's tabletop math survives contact with a tactics grid — the feeling of being both players and the GM, with nothing hidden.

**Games you love / don't:** Love Vandal Hearts 1 (the grid, elevation, facing, the camera); love Cyberpunk RED (the math is the point).

**After play:** "i accept the changes but we need more improvements. when i attack, it is not showing a slow zoomed in scene. rather the sprit is just firing its gun on a speed so fast it lasts only a couple of frames. i need it zoomed in, thats why the screen must divide so it shows the attacked and victim bigger and slower> Also, i need to remove the Eurodollars limit. Since its a sandbox, players can spend how much they want and the bar just shows how much that amount already is"

**After play:** "some items that needs improving: 1 turn order (for some reason, if i dont spend all my movement, i can just keep shooting infinitely. After my action, a char turn should be over / 2 When a unit is shot, i need that the damage it took to be shown floating in the image (e.g. the total damage after all calculations is 6 hp, so a red number six pops into the screen and slightly moves upwards) / 3 The same way, all the string outcomes like MISS and DODGE should all be shown in the zoomed/split combat screen / 4 All maps and operatives should be saved here in this folder as json automaticallly and the game should read from that. this would allowme to ask you to create a custom map based on description and thus saving me time"

**After play:** notes taken in `.claude/docs/memento-improvements.md` - "1 attach actions to mouse buttons (check if it breaks something before apply): zoom with scroll up/down, [ with right click, enter with double click / 2 Moving camera with square selection is outside window, so i can zoom in and not loose sight of a unit / 3 A square occupied by a prop should not be able to be occupied by a unit / Bugfix 1 The damage is popping up in the normal view, so i cannot see it in the zoomed in split combat. Fix it because it needs to be shown on the shooting/hit zoomed in animation"

**After play:** notes taken in `.claude/docs/memento-improvements.md` - "1 show HP bar o top of sprite with the team's color (red or blue) / 2 implement the new characters, props and floors that i uploaded on references / 3 Create a nice custom room as an abandoned italian alley. you dont need to use all of the floors tiles since an alley is a restricted space, but pay attention to rpvoding vertical buildings / Bugfix 1 It says that a downed unit will perform a death save at its turn, but if this is taking place i cant see it"

> The bugfix was the find of the round. The save was not merely invisible: `advanceInitiative` passed over
> every `down` unit before `startUnitTurn` could roll it, so a Mortally Wounded operative never took
> another turn and the line promising "a Death Save at the start of each of its turns" was never true.
> It now rolls, on a held beat that shows the 1d10 against BODY, and the penalty climbs each round as RED
> says. One thing is left deliberately as it was: a Mortally Wounded operative still cannot act. RED lets
> them act at -4, and this build does not - that is a combat change beyond what the notes asked for, so
> it is flagged here rather than made quietly.

**After play:** "look, i uploaded a print screen as reference, and it is not even close to being good. We need to drastically improve our texture sprites. [...] 1 contrast between the background that should be DARK, but CLEAN / 2 Brighter character sprites with a better resolution (without losing the pixelyzed PS1 style) / 3 Improved texture layout so i can build a wall by using the sprite WALL on repeat and it really looks like a wall. That means creating more generic tyles, for example a brick wall should have only bricks. then, if i want a graffited brick wall, i draw another sprite. [...] Do a complete review in the sprites engine and come up with a new guideline so i can draw the sprites on gemini"

> Reviewed and measured rather than judged by eye. Three faults were the engine's, not the art's.
> **Mipmaps were off**, so a 64px texture was point-sampled down into the ~12 screen pixels one square
> occupies - that was most of the static. **Raised terrain painted the floor texture on its vertical
> faces, stretched to the full height**, so buildings read as sloped ground; tiles are now bucketed by
> kind *and* elevation and a side face tiles once per world unit, with an optional `<kind>-side.png`.
> **Prop variants were picked with equal probability**, so a wall was a different picture every 2 metres;
> the clean base now wins ~85% of the time. A fourth fell out of raising the elevation step from 0.45 to
> 0.9 world units: the **camera fit measured only the floor's footprint**, so a room with tall buildings
> overflowed the frame - it now counts the tallest tile and lifts its aim.
>
> The art faults are measured in `sprite-guide.md` v2, which replaces v1. The two that matter: the
> **value ladder is inverted** - floors sit at median luminance 61-75 and characters at 42, so the ground
> is brighter than the people - and the **field art is 2.3x to 5.4x larger than the screen ever shows**,
> so nearest-neighbour sampling deletes most of it at random. The guide moves the field cell from
> 160x128 to 80x80 and sets a value ladder; the engine probes for both sizes so a v1 and a v2 sheet work
> side by side while the sheets are redrawn.
>
> Lighting was normalised to about 1.0 on a flat top face and `terrain_skin_gain` returned to 1.0, so
> what is drawn is what appears. **Until the new art lands the board is darker than before, on purpose** -
> the old textures were painted for a board that silently multiplied them by about 2.2.

**After play:** "i have uploaded a new version for karla e a new character on garou-field. all are on my references sheets. apply them and let me render it on production to sse if its improved"

> Both are in. Karla's three sheets were replaced; her hit sheet grew from 5 rows to 6, so the
> `out` pose exists for the first time on any chassis. Garou is a seventh chassis, and the first
> drawn to sprite-guide v2: the upload was 836x1881 (a 4x9 grid of 209px square cells) with a
> light grey haze where the transparency should have been, so it was resampled here to the
> 320x720 v2 grid, the haze cut, and each row aligned so the soles rest on the y=72 baseline.
> The engine's v2 probe picked it up without a config change, and the figures board reports it
> as "4 x 9 of 80x80" beside six sheets still reading 160x128.
>
> Measured against the guide's 100-140 band: garou 72.5 (the brightest sheet in the set by a
> wide margin, and the only one that reads clearly against the floor), karla 43.0 - the same
> median as the version it replaced, with brighter highlights (95th percentile 163.7 to 174.8).
> So karla is a small improvement, not the one section 5.3 asked for; she still needs her
> mid-tones lifted, not just her chrome.
>
> Garou has no cut-in sheets, so a cut-in starring him falls back to his field sheet, which is
> correct but small.

**After play:** "ive updated garou and keni's sprites directly on the prototype/assets folder but when i relead my index.html i cant see the changes. is the index.html a compiled file?"

> No - `index.html` is the game, written by hand. But `assets/` is not what it reads. A page
> opened from a `file://` address cannot read a PNG off disk into a WebGL texture, so every
> sheet is baked into `assets/sprites.js` and `assets/cutins.js` as a data URI, and those two
> files are what the page loads. Replacing a PNG and reloading therefore changes nothing. The
> PNGs are the source; the two `.js` files are the build, and they need rebaking after any art
> change. That is a trap of my making and it is now written at the top of both files.
>
> Rebaked, and your new art is in. **Your garou sheet is the first one drawn straight to the
> v2 spec and it lands exactly where the guide asked:** 320x720, 80x80 cells, a 60px figure,
> soles on y=72 in all nine rows, median luminance 111.9 - inside the 100-140 band, and nearly
> three times the median of the sheets around it. Nothing had to be processed. He has cut-ins
> now too.
>
> Kenji is in as an eighth chassis, on the v1 160x128 grid, nine rows, both cut-ins present and
> correctly sized. His brightness is the opposite story: median 32.8 on the field sheet and
> 26.0 / 27.6 on the cut-ins, which makes him the darkest chassis in the set - darker than
> drbo in the cut-in. Garou shows what the band does; kenji is the before picture.

**After play:** "aaight ive uploaded new props and textures but they havent updated in my html. rebake for me and guaranteee that it will refresh whan i open my game"

> Same trap as last round, one folder over. `assets/skins.js` carries the props and the
> terrain and it had not been rebaked since the 28th. Two causes, not one: the bake script
> only knew about field sheets and cut-ins, and even a fresh bundle can be served from the
> browser cache under an unchanged URL. Both are now closed. `tools/bake.py` bakes all three
> bundles from key lists it parses out of `index.html`, then stamps every local `<script src>`
> with a sha256 of the file it points at, so new bytes always mean a new URL. The 12 new props
> and 6 new terrain tiles are all on spec, and the terrain is the first art to sit squarely in
> the guide band - floors 35-44, walls 27-30. A seventh terrain file, `wall-side.png`, was
> picked up that nothing had been loading: raised tiles now have a drawn vertical face instead
> of the floor art tiled down it.

**After play:** "ive attached a new image in references showing how much better our graphics are as new-gui.png. lets keep improving. list 100 props and 50 textures ... 1 a control room 2 a night club 3 a abandoned factory / Also, implement a new suggestion on the memento-improvements.md / At last, improve our map vicolo abandonato to use the best way possible our current sprites"

> Three things, and the first one forced a decision: a list of 100 props and 50 textures has
> nowhere to land when the engine knows 24 props and 6 terrains, and the editor paints terrain
> with the number row. Rather than hand over a list that could not be used, the catalogues grew
> first - 29 terrain kinds, 124 props - and `asset-requests.md` is generated from the same data
> that generates the catalogue, so the spec and the game cannot drift. Every one of the 150 new
> entries is placeable right now and draws as a flat colour until its PNG exists, which means
> the art can arrive one file at a time.
>
> That outgrew the number row, so there is now one modal picker shared by terrain (B), props
> (O) and the room. The room one is memento item 1: pick the plate from inside Start Practice
> with L, instead of escaping to the menu, into Rooms, select, T.
>
> The alley was rebuilt to use all 24 drawn props and all 6 textured floors, with four
> elevation levels and three lanes that cost different amounts to walk. Writing it by hand put
> three props on solid wall squares, where the engine draws nothing, and sealed side B off from
> side A entirely - neither visible in a screenshot. A room validator now replays a builder
> file against the real terrain and prop tables and reports unreachable starts, blocked
> squares and invisible props. It should have existed before the first room was written.

**After play:** "keep the room validator as is, bake the new field and cutin that ive just uploaded so i can see them on my html"

> Six chassis redrawn and all six came back to the v2 spec without being asked twice: 320x720,
> 80x80 cells, soles on the baseline. The brightness problem that has run through every round
> since the sprite-engine review is closed. Field sheet medians were 17 to 45 against a guide
> band of 100-140; they are now 116 to 123. The cut-ins, where the art is magnified four times
> and every flaw shows, went from 26-46 to 106-125. Seven of the eight chassis are now v2 and
> in band. Kenji is the only one left on the old grid and the only one still dark, which makes
> him the before picture in every comparison.
>
> Two knockout rows float a few pixels - gorov down by 6, karla down and prone by 4 - so those
> bodies hover slightly. Left alone rather than nudged, because it is their art.

**After play:** "yes to all your questions"

> Housekeeping with one real find in it. The three knockout rows that floated are on the
> baseline now, so a downed gorov or karla lies on the ground rather than just above it, and
> the duplicate prop file is gone - `assets/` and `provenance.yaml` now agree in both
> directions, 74 entries with nothing missing on either side.
>
> The nudge itself went wrong first in a way worth remembering: the field sheets are
> palettised PNG-8 with 28 to 36 colours, and reading one into RGBA to shift it and writing it
> back more than doubled the file. Restored from the commit and redone on the palette indices,
> which came out *smaller* than the originals.
>
> Then the room validator earned itself twice over. Run across both rooms, it found that a
> market stall in Mercato Sotterraneo had been sitting on a deployment square on both
> walkways since the room was written. The engine skips a blocked start without complaint, so
> every practice there had quietly been five a side instead of six. Nobody would have seen it;
> the setup screen says "6 / 6 starts" either way.

## Iteration 17 - the Meta

The netrunning room rebuilt to `.claude/docs/chrome-anima-netrunning.md`. A separate room
with no tie to the tactical board: the netrunners are at their desks, and where their bodies
are is not this game's business.

**The door.** ROP authenticates on a live human brain wave, so Humanity is the gatekeeper and
not Interface. HUM 30+ is Verified Human; 20-29 is Dissociative Drift, -2 on every Interface
check and +2 for patrols to spot you; under 20 ROP refuses the signature. The lockout is OFF
by default (`net_humanity_gate`) because this is a sandbox - the -2 still lands either way,
and the band is always on screen. Every point of Humanity burned on chrome walks a netrunner
toward the door, which is what makes the cyberware shop a real decision for them.

**The opposition.** No AI can hold an ROP signature, so Black ICE and the three Demons are
gone from the game. What is left is two things. People: SysAdmins on shift, built as ordinary
operatives on the roster, so the only thing that makes one a SysAdmin is which side you put
them on. And five illegal Neural Traps - Synapse Jolt, Filter Shredder, Cortex Burn,
Neuro-Spike, Lock-Cage - which are hardware, not hunters: they take no turn, roll no
initiative, and fire exactly once, when a failed Scanner sweep or a booby-trapped File or Gate
trips them. An Unsafe Jack Out sets off every armed one behind you at once.

**The deck.** Bought on a new DECK tab of the operative and kept with them. Quality buys
Option Slots (Poor 5, Standard 7, Excellent 9, plus a Cyberarm Cyberdeck or a Bodyweight Suit),
and Amplifiers and Hardware share them. Seven Attackers were added - Hellbolt, Vrizzbolt,
Nervescrub, Poison Flatline, Superglue, Sword, Banhammer - each one-shot, as RED has them.
Seven pieces of Hardware were added, including the two that Traps name by hand: Insulated
Wiring stops Cortex Burn dead, and a KRASH Barrier stops Neuro-Spike throwing you out.

**The Load Balancer.** 1,000eb and two slots. It tethers up to three passengers into the Node
under one signature, and at the moment an effect lands the host chooses who wears it: keep it,
split it evenly across the tether, or dump all of it onto one body.

**Receive-only.** Nothing can be uploaded, so there is no password to crack and no virus to
inject. Backdoor is mental deconstruction of the ROP boundary; Virus is sustained pressure on
the Core Node over several NET Actions at a harder DV, and it rewires the Node for good.

**Lethal.** Brain damage goes straight to HP, past worn armour, so only the deck's Defenders
stand in the way. Past 0 a runner is Mortally Wounded, rolls a Death Save at the start of every
turn, and dies in the Node - a user-side hardware failure with no weapon at the scene. Critical
Injuries roll on the Head table, because the pulse goes into the cortex. All of that is the
board's own trauma code, reused rather than rewritten.

**After play:** "be mindfull that now we'll possibly have to make drastic changes"

> They were drastic, and the drastic part was subtraction. Deleting Black ICE and the Demons
> took out more code than the Load Balancer put back, and the room got better for it: the
> opposition is now something you build with the tools already in the game instead of a table
> of monsters, which is the same move the room editor made for terrain.
>
> The one place the spec and RED genuinely disagree is Boost. "+2 INT" cannot do anything,
> because an Interface check is Interface + 1d10 with no STAT anywhere in it. Moved to
> Backdoor and Virus on the owner's instruction, which is what "analytical checks around
> deconstruction" has to mean if it means anything.

## Iteration 18 - the Meta as a 3D board

The Meta is a rendered VR space, so it is played on the same board as a firefight: the same
rooms, the same props, the same textures. The separate netrunning scene is gone, and with it
the 3d6 stack of floors and its branches. What makes a room a Subdomain is that somebody has
told its props what they are.

- **Nodes are marked in the room editor.** Put the cursor on a prop, press `I` and pick a role
  and a difficulty - File, Security Gate, Control Node or the Core, at DV6/8/10/12. Press `U`
  to wire one of the five Neural Traps into it, hidden until a Scanner or Pathfinder finds it.
  The mark rides on the prop and saves with the room.
- **A Meta practice on an unmarked room refuses to start** and says which key marks one. There
  is no auto-assign: a room is a Subdomain because you made it one.
- **The ruleset, not the room, is what changes.** No weapons, no armour, no SP, and BODY and
  DEX never come up. Every check is `Interface + 1d10`.
- **A pulse** rolls against an invented range table - DV13 / 15 / 17 / 20 / 25 across the
  weapon bands - and against the harder of that DV and the target's own Interface roll, the way
  RED lets a defender substitute an active defence for the Range DV. The bands never widen with
  Rank: Rank is already in the roll.
- **Cover is Meatspace's, whole.** A prop blocks the line, and a pulse that clips one is eaten
  by the prop's cover HP. Wreck the casing and the Node goes with it - except the Core, which is
  the architecture rather than a box in the room.
- **A turn is one Move Action plus all of your NET Actions**, by Interface Rank, instead of the
  single Action a body gets. An avatar moves `3 + ceil(Interface Rank / 2)` squares: it runs on
  its link, not its legs.
- Vicolo Abbandonato is marked up as 8 Nodes - the gutted unit is the architecture, with three
  strays out in the alley - and Mercato Sotterraneo as 6, one in each side's corner and two over
  the water. `tools/checkroom.js` now reports and validates them.

**After play:** the thing that makes it work is that nothing about the room changes. The same
server rack is cover when you are shooting at it and a File when you are reading it, and the
glyph over it is the only tell. A Solo in there is almost helpless - Interface 1 against a Pulse
DV of 20 at forty metres - which is the point, and the log says so plainly rather than hiding it.

## Iteration 19 - the Cyberpunk RED audit, made true

The book was read end to end (`.claude/rules/cyberpunk-red-combat.md`, all 1535 lines of
Friday Night Firefight) and the engine audited against it function by function. The spine was
already right - the d10 with its explosion and its subtraction, the HP and Humanity formulas,
the Death Save, every Range DV row, both Autofire rows, the Armor and Cover HP tables, the
Critical Injury on two sixes, the Aimed Shot multipliers. What follows is everything that was
not.

**Five bugs.** Armor-Piercing ammo was halving damage after SP, which is not a RED rule - its
one effect is ablating 2 SP, and the switch stays in `config.js` so a table can house-rule it
back. Shotgun Shells hit through walls inside 6m; the book says "that you can see".
Brawling never got the Cyberarm 2d6 floor because all three call sites passed a hardcoded
`false`. Suppressive Fire skipped your own side and then did nothing at all; it now contests
everyone on foot within 25m against a single shooter roll, and a unit that fails spends its
next Move Action reaching cover, taking the Run Action too when one Move will not get there.
A ranged dodge was taking Torn Muscle's "-2 to Melee Attacks", which is not an Evasion penalty.
(A sixth was claimed and was wrong: the Bayonet already halves SP, because it dispatches as a
melee attack with Light Melee as its weapon.)

**2 ROF, with splitting.** `w.rof` was printed in four places and used in none. Every 2 ROF
source now gets two Attack Checks inside one Attack Action, and the movement splits around
them: move, shoot, move, shoot, move. Two checks is the ceiling, the two checks may come from
two different 2 ROF sources, and no two 1 ROF attacks may share an Action - the menu says so
on the second pass rather than silently dropping the row. An Aimed Shot is 1 ROF and takes the
whole Action, as the book has it.

**Core rules that were simply absent.** A Mortally Wounded character now suffers a Critical
Injury from any attack damage and gains +1 to its Death Save Penalty - a second, independent
trigger beside the two sixes, so one attack can fire both. The Base Death Save Penalty is now
a separate number that Stabilization resets to, instead of a single figure that only ever grew.
REF 8+ may dodge Autofire and, per target, Shotgun Shells. A missed explosive now scatters
inside its own 10x10m area and detonates there; REF 8+ dodges it by beating the attacker's
actual roll; cover the blast cannot destroy protects whoever is behind it. Choke spares only a
target that was above 1 HP, and three successive Rounds of it put anyone out regardless. A
Grapple can be ended free by the attacker and broken by any adjacent character who spends an
Action on a won Grab. Shields are real: equipping or dropping one is an Action, holding one
with HP left counts as cover, interposing it forfeits the dodge entirely and feeds the whole
attack to the shield's HP, and a destroyed shield stays in your hand until an Action drops it.
Human Shields work the same but cannot block melee or a head Aimed Shot, and take the damage
as if shot normally. Objects can be thrown - DEX + Athletics, 25m, off the Grenade Launcher
row, and a thrown melee weapon does not halve SP. Hold Action drops you to the bottom of the
Round's queue and cannot be held across Rounds. Run buys a second Move Action for your Action.
Steel cover shrugs off fists unless you have a Cyberarm or BODY 10+.

**Martial Arts**, the one absent chapter. Four Forms on the operative sheet, 2 ROF, half the
defender's SP, damage off the BODY table and no Cyberarm clause - that one is Brawling's
alone. All nine Special Moves are in, each appearing in the menu only once its requirement is
met, so the menu teaches the rule: Recovery, Disarming Combination, Iron Grip, Armor Breaking
Combination, Bone Breaking Strike, Counter Throw, Grab Escape, Pressure Point Strike and
Flying Kick. Which ones cost an Action is the book's own list, not a guess - Iron Grip and
Counter Throw say "as an Action" and the three combinations do not, so those three stay
available after the Action is spent and each fires once a Turn. Maltine carries Aikido so the
skill is not dead in the starter roster.

**Known gaps, by decision:** the environmental hazards (falling, drowning, electrocution,
exposure, the poison and drug tables, radiation), Reputation and Facedowns, and the whole
Vehicle chapter are out. The four Vandal Hearts house rules stay exactly as they were -
orthogonal movement, the high-ground damage bonus, facing with its block chance, and one
Action per turn with movement continuing. They are the game, not bugs.

**After play:** the change you feel is the splitting. A Heavy Pistol used to be one shot and
the turn was over; now it is shoot, walk, shoot, and the walk in the middle is a real decision
because the second check sees the range you moved to. The other one is the dying. A unit at
-1 HP is no longer just waiting for its Death Save - every hit that lands on it rolls a fresh
injury and loads another +1 onto the save, so Maltine D went from -1 to dead on a roll of 6
against BODY 7, which it would have survived an hour earlier.

## Iteration 20 - the studio sprite drop, and Bene Ditto

198 sheets arrived in one delivery, drawn to `sprite-guide.md` v2: 139 props, 50 terrain tops
and sides, and three new chassis at nine sheets. Nothing was overwritten and nothing needed
renaming except the chassis - the bake reads its key list out of `index.html` and its regex
allows only lowercase letters and digits, so `01-o-mago` became `mago`, `03-a-imperatriz`
became `imperatriz` and `04-o-imperador` became `imperador`. The prop and terrain names
matched the declared keys exactly, 139 of 139 and 23 of 23.

Measured on arrival against the guide's brightness bands: terrain median 37 (band 30-45),
props 66 (band 55-85), O Mago 102 and A Imperatriz 116 (band 100-140). O Imperador measures
31 and is below the character band; Kenji measures 54 and is still on the old 160x128 cell
grid. Both are noted, neither was altered. The missing-art banner fell from "143 of 179 prop
skins" to "4 of 179" and the terrain banner is gone.

**Bene Ditto**, a third room, built to use the night club set. A deconsecrated chapel running
as a club - the name is *benedetto* split in two because one neon tube died and nobody rewired
the sign. The chapel's own geometry is what makes it a tactical room: a long nave that is now
the dance floor, the altar at the north end that is now the stage, two side aisles that run
past it, and a narrow south door that is now the queue. Four elevations. The stage sits two
steps up with exactly three ways onto it - the front lip across open floor and a wing stair at
each end of the altar rail - and all three arrive in front of four stage monitors. West is the
VIP balcony, one step up, the only lane with furniture and a dead end at its north end. East is
the bar behind a six-square counter, joining a backstage aisle that runs to the wing stair:
the flanking route. The nave itself has two structural columns and nothing else taller than a
bar stool. It is also a Subdomain of the Meta, nine Nodes, with the Core on the DJ booth,
because a club this size runs its lights, door, tills and cameras off one rack.

All 33 night club prop skins are placed on it at least once - a sprite that is never put on a
plate might as well not have been drawn.

**After play:** the drop changed what the game is to look at more than any code in this
round. The rooms were mostly flat colour before it and are mostly art now. Bene Ditto is the
first plate designed around a prop set rather than dressed with whatever existed, and it shows
in the reading: you can tell the bar from the stage from the foyer at a glance, from the floor
texture alone, before a single prop resolves.

## Iteration 21 - props rendered at the size they were drawn

A screenshot of Bene Ditto showed half the props sitting inside solid green boxes. Two faults
were stacked on top of each other, both in the engine.

**The alpha was being thrown away.** `propMaterial` set `transparent` only for Bulletproof
Glass and never set `alphaTest`, so WebGL drew the colour sitting underneath each fully
transparent pixel. Every sheet carries one: `(71,112,76)` green on the 62 palettised files,
black on 93 more, a pale cyan on one. The twelve oldest props - crate, pillar, dumpster,
sandbag and the rest of the first batch - have no transparency at all, which is the only
reason this went unseen for twenty iterations. The proof it was never the art: the character
field sheets carry the *same* green and have always looked right, because the unit billboard
has set `transparent: true, alphaTest: 0.5` since the first build. Props now do the same,
with `DoubleSide`, since each face has the prop's silhouette cut through it.

**The mesh ignored how much of the cell the art used.** Props were sized from hardcoded
numbers and the whole 64x64 cell was stretched across them - but 144 of the 175 face cells
are drawn smaller than their cell, and the spread is wide: the relay mast is 12 px of 64, the
precision cooler 35, the bar counter 60. A mast was being smeared across most of a two-metre
square. Each skin's alpha bounding box is now measured once at load, the UVs are cropped to
it, and the mesh is as wide as the artwork rather than as wide as the cell. A prop narrower
than 0.45 of a tile is drawn as two crossed planes instead of a box, which is the PS1 answer
and costs fewer triangles than the cylinder it replaces - 29 props qualify.

**The height deliberately did not change.** It stays the declared `h` in `PROPS`, because
`propTopM` feeds that same number into vertical line of sight and the inspect panel prints
it. Taking the height from the art as well would have put the picture and the rules out of
step by a median 9% and, on one prop, 72%. `prop_fit_height` switches it for anyone who wants
the other trade, and `prop_fit` turns the whole thing off.

**The sheets were cleaned too.** New `tools/bleedalpha.py` copies each sprite's edge colour
outward into its own padding across all 174 sheets that have any. A keyed-out pixel is still
*sampled* - prop textures take `LinearFilter` when minified - so whatever hides in the padding
haloes the visible edge at distance. Bleeding the neighbours outward makes that average
harmless, where flooding a single neutral would only choose which halo you get. It never
touches the alpha channel or any visible pixel, and both invariants were checked against the
committed copies afterwards: 174 of 174 files, alpha byte-identical, not one visible pixel
moved. `sprite-guide.md` section 7.1 now says all of this, so the next batch is drawn to it.

**After play:** the board stopped looking like a box of bricks. What is striking is how much
of the art was already there and simply not being shown - the prop board in the Figures scene
is *pixel-identical* before and after, because that view always drew through a canvas and so
always honoured the alpha. Everything that changed, changed in the 3D board alone. The tagged
pillars in Bene Ditto's nave went from two fat black columns to two tagged concrete pillars,
and they were drawn that way all along.

## Iteration 22 - props given a declared footprint

You said the tall objects were still flat cards while the crates read as solid boxes. That
was three faults, and the first one was mine from iteration 21.

**I had scaled depth by the artwork's width.** Iteration 21 sized a prop's width from the
drawn silhouette, which was right, and then did the same to its depth, which was not:

```js
if (p.shape !== 'slab') depth = Math.max(0.04, depth * f.w);
```

`f.w` is how much of its cell the picture fills. That is a fact about the drawing, not about
the object - a barrel is narrow for being a barrel. So every prop whose art stopped short of
the cell edges got thinned front to back, and the crate, whose art runs edge to edge, was
left alone. That is exactly the split you saw: one solid crate in a gallery of cards.

**The crossed-plane rule swept up solid objects.** Deciding "is this flat?" from drawn width
put 24 props onto two flat quads with no top face - bar stools, fuel barrels, the feed silo,
the neon vendor, the cryo cabinet, the stamping press, the mirror ball rig. Four of those are
genuinely thin. The rest are solid things that lost their volume.

**And `slab` meant 0.16 of a tile for all 40 of them.** Right for a chainlink fence or a
video wall; wrong for the bar counter, back bar, equipment lockers, speaker stack, pallet
racking, drum rack, breaker cabinet, furnace, stair flight and server bank, all of which were
cabinets rendered as cards.

The root cause under all three: **the prop table never declared a footprint.** `shape` holds
three values and depth came from a hardcoded if-chain naming four prop kinds by hand.
Everything else was inferred from pixels, and pixels do not carry that information.

So the footprint is now data, where the coding standards say gameplay values belong. Every
box and slab declares `d`, its depth in tiles, beside the `h` it has always had - 93 of them,
checked to cover every box and slab with no strays. Cylinders are round, so their depth is
simply their width. Crossed planes survive, because they are the right answer for an open
lattice, but they are now **declared** on three props - the relay mast, the lighting truss and
the chain hoist - rather than measured, because no measurement of artwork can tell a lattice
from a narrow solid.

One smaller thing went with it: a sealed box is back to `FrontSide`. `DoubleSide` earned its
place in iteration 21 when the faces first had holes cut through them, but on a closed box it
lets you look through the near face's keyed-out padding and see the dim *inside* of the far
wall, which reads as hollow. Panels and crossed planes still need it and still have it.

`h` is untouched for every prop, so vertical line of sight, cover HP and every DV are exactly
as they were - this iteration is all picture and no rules.

**After play:** 22 props came back from flat quads to solid geometry, and the slabs that were
really cabinets gained the most - the stair flight went 5.6x deeper, pallet racking 4.4x, the
drum rack and server bank 3.8x, the bar counter 3.4x. 48 props are deeper, 35 unchanged, and
40 are *thinner* - which is the rule working in both directions, because a chainlink fence
declares 0.08 where the old blanket slab gave it 0.16. The honest caveat is that Bene Ditto
is a nightclub and most of its floor sits under almost no light, so the before-and-after
screenshots are far less convincing than the measurements; the place to judge it is a lit
room with the camera low.

## Iteration 23 - props can be spun to face the room

You spotted the flaw the moment the footprints landed: a bar counter with real depth is still
wrong if it cannot choose which way it faces. Every prop can now be spun, in eight directions.

**The facing is an index, not an angle.** A prop carries `rot`, an integer from 0 to
`prop_rot_steps - 1`, clockwise from south. Storing the step rather than the degrees means it
survives a change of `prop_rot_steps` and saves as one small number. `makePropMesh` turns the
mesh about Y by `rot * 2PI / steps`; the prop still occupies exactly its own square.

**Z spins left, X spins right.** They were the only free adjacent pair left - `[ ]` is
elevation, `,` `.` steps the prop and `Q` `E` rotate the camera. They work in the room editor
and on the practice setup screen, and both places gained a key-bar line and a facing readout
on the TILE panel, so the current angle is always on screen rather than in your head.

The spin moves **the brush and the square under the cursor together**. That was the one real
design choice here: turning each counter after placing it would mean six spins to lay a
six-square bar, where this way you set the angle once and paint the row.

Room files can author it too - `m.prop(x, y, kind, v, rot)` takes an optional fifth argument -
and a saved room carries it, because `roomToJSON` stringifies the whole tile and
`roomFromJSON` keeps what it parses rather than rebuilding from a whitelist.

**Facing is a picture and not a rule.** Cyberpunk RED's cover is a 2m x 2m *section* of a
square (PG. 182), so which way a counter points changes neither its cover HP, nor line of
sight, nor any DV. Unit facing - the Vandal Hearts front/side/back block chance - is a
separate thing on the unit and is untouched.

**After play:** the proof is in two frames of one crate, placed and then spun two steps from
S to E: the side cell swings round to meet the camera and the top turns with it. The honest
caveat stays the one from the plan - at 45 degrees a wide prop reaches about 1.03 tiles
corner to corner, so a bar counter on a diagonal overhangs its square slightly and can clip a
neighbour. That is what eight directions on a square grid costs; `prop_rot_steps: 4` buys it
back. And because every existing prop defaults to `rot: 0`, the Bene Ditto board renders
**pixel-identical** to the frame before this change - the only pixels that moved in the whole
room were the two lines of HUD text this iteration added.
