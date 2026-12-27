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
  elev_step_height: { value: 0.45, min: 0.1, max: 1.5, step: 0.05 }, // world units per elevation step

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
  ap_damage_halved: { value: 1, min: 0, max: 1, step: 1 },       // 1 = AP ammo halves damage after SP (RED)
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
  dodge_min_ref: { value: 8, min: 2, max: 10, step: 1 },         // REF needed to dodge a ranged attack

  // ---- Character creation pools ----------------------------------------------------
  stat_points: { value: 62, min: 40, max: 90, step: 1 },         // Complete Package
  stat_min: { value: 2, min: 1, max: 8, step: 1 },
  stat_max: { value: 8, min: 2, max: 10, step: 1 },
  skill_points: { value: 86, min: 40, max: 160, step: 2 },
  skill_cap_creation: { value: 6, min: 2, max: 10, step: 1 },
  basic_skill_min: { value: 2, min: 0, max: 4, step: 1 },
  starting_eb: { value: 2550, min: 0, max: 100000, step: 50 },  // RED's Complete Package; raise it to field chrome
  role_rank_start: { value: 4, min: 1, max: 10, step: 1 },
  roster_max: { value: 100, min: 3, max: 200, step: 1 },         // how many operatives the roster holds
  roster_page: { value: 12, min: 3, max: 24, step: 3 },          // cards shown at once on the Operatives screen

  // ---- Netrunning ------------------------------------------------------------------
  net_floor_dice: { value: 3, min: 1, max: 6, step: 1 },         // 3d6 floors
  net_branch_threshold: { value: 7, min: 2, max: 11, step: 1 },  // 1d10 of this or more adds a branch
  net_zap_damage_dice: { value: 1, min: 1, max: 4, step: 1 },    // Zap: 1d6

  // ---- The look --------------------------------------------------------------------
  cam_tilt_deg: { value: 42, min: 15, max: 80, step: 1 },        // Vandal Hearts angled view
  cam_distance: { value: 17, min: 6, max: 90, step: 0.5 },       // the floor; a big room scales it up
  cam_fit_room: { value: 1, min: 0, max: 1, step: 1 },           // 1: pull back far enough to hold the room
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
};
