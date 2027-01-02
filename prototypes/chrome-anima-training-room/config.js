// PROTOTYPE - NOT FOR PRODUCTION
// Question: Does Cyberpunk RED's full math play cleanly on a Vandal Hearts grid - and is a room you built yourself enough to want to practise in it?
// Date: 2026-12-27
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The board -------------------------------------------------------------------
  tile_metres: { value: 2, min: 1, max: 4, step: 0.5 },          // metres across one grid square (RED: 2m x 2m)
  climb_steps: { value: 1, min: 0, max: 4, step: 1 },            // elevation steps a ground unit may step up or down
  default_room_w: { value: 32, min: 6, max: 48, step: 1 },       // squares
  default_room_h: { value: 32, min: 6, max: 48, step: 1 },       // squares
  // One world unit is one grid square, which is 2 m. At 0.45 a three-level building stood
  // 2.7 m - shorter than two people - and read as a plateau rather than a building. At 0.9 a
  // step is a full 2 m storey. This is the DRAWN height only; elev_step_metres below is what
  // the cover and falling rules count.
  elev_step_height: { value: 0.9, min: 0.1, max: 2.5, step: 0.05 }, // world units per elevation step

  // ---- Line of fire: a real ray, in metres -----------------------------------------
  // elev_step_height above is how tall a step is DRAWN; this is how tall it COUNTS. They are
  // separate on purpose: the drawn dais reads as a low platform, and at half a metre a step
  // a two-step dais is chest-high cover you can shoot over from standing and fight from on
  // top of. Tie them together and a two-step dais becomes a head-high wall nobody shoots past.
  elev_step_metres: { value: 0.5, min: 0.1, max: 3, step: 0.1 },
  unit_height_m: { value: 1.8, min: 0.5, max: 3, step: 0.1 },    // how tall a standing operative is
  eye_height_m: { value: 1.5, min: 0.3, max: 3, step: 0.1 },     // where the shot leaves from
  prone_height_m: { value: 0.5, min: 0.1, max: 1.5, step: 0.1 }, // and when they are Prone
  wall_height_m: { value: 3, min: 0.5, max: 8, step: 0.5 },      // a wall square, above its own ground
  los_samples: { value: 6, min: 2, max: 16, step: 1 },           // ray samples per square crossed
  los_bodies_block: { value: 1, min: 0, max: 1, step: 1 },       // 1: an operative in the way stops the shot
  los_aim_points: { value: 3, min: 1, max: 3, step: 1 },         // head, chest and legs; RED's cover is binary

  // ---- Vandal Hearts layer over RED ------------------------------------------------
  block_front: { value: 30, min: 0, max: 90, step: 5 },          // % block chance attacked from the front
  block_side: { value: 15, min: 0, max: 90, step: 5 },           // % attacked from the side
  block_back: { value: 0, min: 0, max: 90, step: 5 },            // % attacked from behind
  block_per_dex: { value: 2, min: 0, max: 10, step: 1 },         // % added per point of DEX
  block_damage_cut: { value: 0.5, min: 0, max: 1, step: 0.05 },  // fraction of post-SP damage a block removes
  high_ground_damage: { value: 2, min: 0, max: 8, step: 1 },     // flat damage added per elevation step above the target
  high_ground_block: { value: 5, min: 0, max: 30, step: 1 },     // % block removed from a target below the attacker
  high_ground_range: { value: 1, min: 0, max: 4, step: 1 },      // squares of extra reach per step of height, ranged only
  counter_enabled: { value: 1, min: 0, max: 1, step: 1 },        // 1 = a melee survivor counter-attacks

  // ---- Cyberpunk RED knobs ---------------------------------------------------------
  crit_bonus_damage: { value: 5, min: 0, max: 15, step: 1 },     // HP straight through armour on a Critical Injury
  ablate_normal: { value: 1, min: 0, max: 4, step: 1 },          // SP lost when damage penetrates
  ablate_ap: { value: 2, min: 0, max: 4, step: 1 },              // SP lost, armour-piercing ammo
  // NOT a RED rule. The equipment list gives Armor-Piercing one effect: it ablates 2 SP
  // instead of 1. Left here as a switch so a table can house-rule it back on.
  ap_damage_halved: { value: 0, min: 0, max: 1, step: 1 },       // 1 = AP ammo halves damage after SP
  luck_per_point: { value: 1, min: 0, max: 3, step: 1 },         // bonus to a check per LUCK point spent
  seriously_wounded_penalty: { value: -2, min: -6, max: 0, step: 1 },
  mortally_wounded_penalty: { value: -4, min: -8, max: 0, step: 1 },
  mortally_wounded_move: { value: -6, min: -10, max: 0, step: 1 },
  autofire_max_smg: { value: 3, min: 1, max: 6, step: 1 },       // multiplier cap on 2d6 x margin
  autofire_max_ar: { value: 4, min: 1, max: 6, step: 1 },
  autofire_bullets: { value: 10, min: 1, max: 30, step: 1 },
  suppressive_range_m: { value: 25, min: 5, max: 60, step: 5 },
  shotgun_shell_range_m: { value: 6, min: 2, max: 20, step: 1 },
  explosive_radius_sq: { value: 2, min: 1, max: 5, step: 1 },    // squares from centre; RED's 5x5 is radius 2
  armor_break_ablate: { value: 2, min: 0, max: 6, step: 1 },     // 4.3 Karate Armor Breaking Combination
  throw_range_m: { value: 25, min: 5, max: 50, step: 1 },        // 4.3 a thrown object reaches 25m
  cover_attack_range_m: { value: 50, min: 5, max: 200, step: 5 },// how far off you may shoot at cover
  dodge_min_ref: { value: 8, min: 2, max: 10, step: 1 },         // REF needed to dodge a ranged attack

  // ---- Character creation pools ----------------------------------------------------
  stat_points: { value: 62, min: 40, max: 90, step: 1 },         // Complete Package
  stat_min: { value: 2, min: 1, max: 8, step: 1 },
  stat_max: { value: 8, min: 2, max: 10, step: 1 },
  skill_points: { value: 86, min: 40, max: 160, step: 2 },
  skill_cap_creation: { value: 6, min: 2, max: 10, step: 1 },
  basic_skill_min: { value: 2, min: 0, max: 4, step: 1 },
  starting_eb: { value: 2550, min: 0, max: 100000, step: 50 },
  attachment_slots: { value: 3, min: 0, max: 6, step: 1 },     // 2.2: three on every non-exotic ranged weapon
  exotic_ap_sp: { value: 11, min: 1, max: 20, step: 1 },       // 4: monoblade and railgun ignore armour under this  // RED's Complete Package; raise it to field chrome
  role_rank_start: { value: 4, min: 1, max: 10, step: 1 },
  roster_max: { value: 100, min: 3, max: 200, step: 1 },         // how many operatives the roster holds
  roster_page: { value: 12, min: 3, max: 24, step: 3 },          // cards shown at once on the Operatives screen

  // ---- The Meta (netrunning) -------------------------------------------------------
  net_zap_damage_dice: { value: 1, min: 1, max: 4, step: 1 },    // Zap: 1d6 into the cortex
  // 2.2 The ROP Humanity Threshold. 0 keeps the sandbox open: a runner under HUM 20 is
  // flagged and takes the -2, but is never refused at the door. 1 enforces the lockout.
  net_humanity_gate: { value: 0, min: 0, max: 1, step: 1 },
  // 6.2 Traps are wired into Nodes by hand in the room editor, not rolled for.
  net_fire_damage: { value: 2, min: 0, max: 6, step: 1 },        // a burning deck, HP a turn
  net_tether_max: { value: 3, min: 0, max: 3, step: 1 },         // 5.2 Load Balancer passengers
  // 4.2 Rewiring the Core Node: sustained pressure over several NET Actions, at a harder DV
  net_virus_actions: { value: 3, min: 1, max: 6, step: 1 },
  net_virus_dv_bonus: { value: 4, min: 0, max: 10, step: 1 },
  // The Meta is played on the board now: an avatar moves on its link, not its legs.
  net_move_base: { value: 3, min: 1, max: 10, step: 1 },          // squares, + half Interface Rank
  net_scan_radius: { value: 6, min: 1, max: 20, step: 1 },        // how far a Scanner sweep reads
  net_scan_dv: { value: 13, min: 6, max: 24, step: 1 },           // 1.1 Everyday

  // ---- The look --------------------------------------------------------------------
  cam_tilt_deg: { value: 42, min: 15, max: 80, step: 1 },        // Vandal Hearts angled view
  cam_distance: { value: 17, min: 6, max: 90, step: 0.5 },       // the floor; a big room scales it up
  cam_fit_room: { value: 1, min: 0, max: 1, step: 1 },           // 1: pull back far enough to hold the room
  // How much of the tallest terrain's height the camera lifts its aim by. 0 looks at the
  // ground, 1 at the rooftops; halfway keeps both the alley floor and the buildings in frame.
  cam_height_bias: { value: 0.45, min: 0, max: 1, step: 0.05 },
  cam_zoom_step: { value: 4, min: 1, max: 12, step: 0.5 },       // how far +/- moves the camera
  cam_rotate_time: { value: 0.28, min: 0.05, max: 1.2, step: 0.01 }, // seconds for a 90 degree turn
  fog_density: { value: 0.028, min: 0, max: 0.12, step: 0.002 }, // PS1 distance haze
  vertex_jitter: { value: 0.9, min: 0, max: 4, step: 0.1 },      // PS1 wobble, in snap units
  sprite_scale: { value: 1.9, min: 0.5, max: 4, step: 0.05 },   // world units tall for a 48px figure
  dither_strength: { value: 0.5, min: 0, max: 1, step: 0.05 },
  blood_drops: { value: 90, min: 0, max: 300, step: 10 },        // the KO fountain
  blood_time: { value: 1.3, min: 0.2, max: 4, step: 0.1 },       // seconds
  anim_fps: { value: 7, min: 1, max: 24, step: 1 },              // sprite animation rate
  walk_speed: { value: 4.2, min: 1, max: 14, step: 0.2 },        // squares per second while a move plays out
  shot_line_time: { value: 0.9, min: 0.1, max: 4, step: 0.1 },    // how long the tracer hangs after a shot
  forecast_on: { value: 1, min: 0, max: 1, step: 1 },           // the odds panel when an attack is picked
  hit_shake: { value: 0.22, min: 0, max: 1, step: 0.02 },        // seconds of shake on a hit

  // 8.1 The purse. 0 is the sandbox: spend what you like and the bar reports the total against
  // the Complete Package purse as a reference, rather than refusing the build. 1 puts RED's
  // 2,550eb cap back and an operative over it is not legal to save.
  eb_limit: { value: 0, min: 0, max: 1, step: 1 },

  // 8.6 Terrain textures. assets/terrain/<kind>.png replaces the dithered flat colour. The
  // art is painted dark, and the board is lit for flat colour, so the texture is brightened
  // by terrain_skin_gain as it is baked - the pixels are untouched, only their level moves.
  // 0 turns the textures off and puts the old dithered colour back.
  terrain_skins: { value: 1, min: 0, max: 1, step: 1 },
  // 1.0 means the art is shown as drawn. It was 1.6 to rescue textures painted too dark for a
  // board that was itself multiplying them by ~2.2; the lights are normalised now, so what is
  // drawn is what appears. Raise it only to rescue a sheet you cannot redraw.
  terrain_skin_gain: { value: 1, min: 0.3, max: 3, step: 0.05 },

  // 8.6b Texture filtering. A 64px texture lands on about 12 screen pixels in a big room;
  // point-sampling that is what made the floor read as static. Mipmaps fix it. Sheets and prop
  // skins are atlases and are never mipmapped - the cells would bleed into each other - so
  // they get smoothed minification instead. 0 restores the old hard point sampling everywhere.
  texture_mipmaps: { value: 1, min: 0, max: 1, step: 1 },
  texture_aniso: { value: 8, min: 1, max: 16, step: 1 },   // clamped to what the card allows

  // 8.6c The lights. Ambient plus the key's straight-down share comes to about 1.0, so a flat
  // top face renders at the brightness it was painted. sprite-guide.md section 2.
  light_ambient: { value: 0.55, min: 0, max: 3, step: 0.05 },
  light_key: { value: 0.73, min: 0, max: 3, step: 0.05 },
  light_rim: { value: 0.5, min: 0, max: 3, step: 0.05 },   // the scarlet and cobalt point lights

  // 8.7 The mouse. Scroll zooms, right click is the [ key on whatever screen you are on, and
  // a double click is ENTER. mouse_bindings 0 turns all three off and leaves the mouse as it
  // was - a plain left click - in case one of them gets in the way.
  mouse_bindings: { value: 1, min: 0, max: 1, step: 1 },
  mouse_wheel_zoom: { value: 1, min: 0, max: 1, step: 1 },
  mouse_wheel_step: { value: 0.07, min: 0.01, max: 0.5, step: 0.01 },  // of the zoom range, per notch
  mouse_dbl_ms: { value: 320, min: 80, max: 900, step: 10 },

  // 8.8 Props and squares. A prop fills the square it sits in and nobody stands there.
  // 0 goes back to the old rule, where only a prop that blocks line of sight - a pillar or a
  // server rack - stopped a unit, and crates, barriers, glass and barrels could be stood on.
  props_block_move: { value: 1, min: 0, max: 1, step: 1 },

  // 8.9 Floating numbers. A hit throws its damage up off the figure it landed on: the number
  // rises float_rise metres over float_time seconds and fades out over the last float_fade of
  // them. float_size is the type size at the board's own scale; it shrinks with distance down
  // to float_min_size so a figure at the back of a 32x32 plate still reads.
  float_enabled: { value: 1, min: 0, max: 1, step: 1 },
  float_time: { value: 1.6, min: 0.2, max: 6, step: 0.1 },
  float_rise: { value: 1.5, min: 0, max: 6, step: 0.1 },      // metres
  float_fade: { value: 0.55, min: 0.05, max: 1, step: 0.05 },  // last fraction of the life
  float_base: { value: 2.1, min: 0, max: 6, step: 0.1 },      // metres above the tile it starts at
  float_size: { value: 30, min: 8, max: 72, step: 1 },
  float_min_size: { value: 17, min: 6, max: 40, step: 1 },
  float_drift: { value: 0.25, min: 0, max: 2, step: 0.05 },    // sideways wander, metres

  // 9.0 The combat cut-in. The screen splits when a shot resolves and both figures are drawn
  // from the field sheets, blown up by cutin_scale. The four phases run in this order and each
  // has its own length in seconds. Each row is spread evenly across its phase rather than run
  // at a fixed frame rate, so making a phase longer genuinely slows that animation down - the
  // muzzle flash of a 4-frame fire row is on screen for a quarter of cutin_fire_s. Any key skips
  // a running cut-in; cutin_enabled 0 turns it off and the game plays as it did before.
  cutin_enabled: { value: 1, min: 0, max: 1, step: 1 },
  cutin_scale: { value: 4, min: 1, max: 8, step: 1 },            // screen pixels per drawn pixel
  cutin_brace_s: { value: 0.8, min: 0, max: 4, step: 0.1 },      // both stand, before the shot
  cutin_fire_s: { value: 1.6, min: 0.1, max: 6, step: 0.1 },     // the fire row spread across this
  cutin_react_s: { value: 1.3, min: 0.1, max: 6, step: 0.1 },    // the hit row spread across this
  cutin_hold_s: { value: 1.5, min: 0, max: 6, step: 0.1 },       // both hold while you read the roll
  cutin_min_damage: { value: 0, min: 0, max: 20, step: 1 },      // skip the cut-in below this much damage
  cutin_damage_size: { value: 92, min: 16, max: 200, step: 2 },  // the damage number over the defender
  cutin_damage_rise: { value: 46, min: 0, max: 240, step: 2 },   // how far it climbs, in screen pixels

  // 9.0b The cut-in sheets. assets/cutin/<id>-attack.png and -hit.png, drawn at 160x200 with
  // the figure's feet on y=190, as sprite-guide.md section 3 sets out. Attack rows are
  // fire / melee / autofire / stance; hit rows are brace / hit / armour held / critical /
  // dropped / out. A chassis with no cut-in sheet falls back to its field sheet, so this can
  // be turned off and the cut-in still plays.
  cutin_sheets: { value: 1, min: 0, max: 1, step: 1 },
  cutin_cell_w: { value: 160, min: 16, max: 512, step: 1 },
  cutin_cell_h: { value: 200, min: 16, max: 512, step: 1 },
  cutin_baseline: { value: 190, min: 0, max: 512, step: 1 },
  // Headroom above the figure, in HUD pixels: the band the name and HP bar sit in. The figure
  // is scaled to fill whatever is left, up to cutin_scale, so a taller cell draws smaller
  // rather than off the top of the screen.
  cutin_head_room: { value: 110, min: 0, max: 400, step: 2 },

  // 9.0c The HP bar over each sprite. Filled in the side's own colour - red for A, blue for
  // B - so the board reads at a glance without clicking anyone. Height is in metres above
  // the square; width is in HUD pixels at the widest zoom and shrinks with distance.
  hpbar_enabled: { value: 1, min: 0, max: 1, step: 1 },
  hpbar_height: { value: 2.05, min: 0, max: 6, step: 0.05 },
  hpbar_width: { value: 48, min: 8, max: 160, step: 1 },
  hpbar_min_width: { value: 20, min: 4, max: 80, step: 1 },
  hpbar_thick: { value: 7, min: 1, max: 24, step: 1 },

  // 9.0d The Death Save beat. A Mortally Wounded unit rolls at the start of its turn; the
  // roll used to resolve and advance the initiative inside one frame, so nothing was ever
  // drawn. This holds the board for a moment and shows it. Any key skips it.
  deathbeat_enabled: { value: 1, min: 0, max: 1, step: 1 },
  deathbeat_time: { value: 2.4, min: 0.2, max: 8, step: 0.1 },
  // Both the beat and the cut-in are started BY a keypress - Enter ends the turn, Enter
  // confirms the shot - and that same press is still down on the moment's first frame, so
  // without a grace it skipped itself and was never once seen. Input is ignored this long.
  beat_grace: { value: 0.35, min: 0, max: 2, step: 0.05 },

  // 9.1 Field sheets. A cell is field_cell_w x field_cell_h with the feet on field_baseline.
  // Columns and rows are measured from each file, so a sheet may carry any number of frames
  // and any number of the rows in sprite-guide.md section 2.3. A 320x384 sheet from the first
  // build is read with the legacy 80 x 64 cell instead; both have the same aspect and the same
  // baseline fraction, so the billboard maths is identical either way.
  // sprite-guide v2 moves the cell to 80 x 80 with the baseline at 72, drawn near the size the
  // board actually shows. The engine PROBES for that size as well as the one set here, so a v1
  // and a v2 sheet work side by side; these values stay on v1 until every sheet is redrawn.
  field_cell_w: { value: 160, min: 16, max: 512, step: 8 },
  field_cell_h: { value: 128, min: 16, max: 512, step: 8 },
  field_baseline: { value: 120, min: 8, max: 512, step: 1 },
  field_hit_time: { value: 0.45, min: 0, max: 2, step: 0.05 },   // seconds the hit row plays
  field_down_tilt: { value: 1, min: 0, max: 1, step: 1 },        // tip a downed figure over when its sheet has no down row

  // 9.2 Prop skins. prop-<kind>.png, 128x128, four 64x64 cells: face, side, top, wrecked.
  prop_skins: { value: 1, min: 0, max: 1, step: 1 },
  // How often a prop with variants wears an accent skin instead of the clean one. A brick wall
  // should be bricks, with a tag here and there - not a different picture every 2 metres.
  prop_accent_chance: { value: 0.15, min: 0, max: 1, step: 0.05 },
  // The prop sheets are keyed out with alpha. Below the cut the pixel is thrown away instead
  // of drawing whatever colour is hiding under it - green on the palettised sheets, black on
  // the rest. 0 would put every one of those blocks back.
  prop_alpha_cut: { value: 0.5, min: 0, max: 1, step: 0.05 },
  prop_fit: { value: 1, min: 0, max: 1, step: 1 },               // size each prop from the art's own extent, not its cell
  prop_fit_height: { value: 0, min: 0, max: 1, step: 1 },        // 1 also takes the HEIGHT from the art - then the picture no longer matches the p.h that vertical LOS uses
  prop_depth: { value: 1, min: 0.2, max: 2, step: 0.05 },   // scales every declared prop footprint
  prop_rot_steps: { value: 8, min: 1, max: 16, step: 1 },  // facings a prop can be spun to // narrower than this, in tiles, and a prop is drawn as two crossed planes instead of a box
  prop_wreck_show: { value: 1, min: 0, max: 1, step: 1 },        // leave the wreck on the board after cover HP runs out
  prop_wreck_height: { value: 0.35, min: 0.05, max: 1, step: 0.05 }, // how tall the wreck stands, as a fraction
};
