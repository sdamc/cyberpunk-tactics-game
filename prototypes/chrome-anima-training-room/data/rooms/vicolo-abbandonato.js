// PROTOTYPE - NOT FOR PRODUCTION
// Vicolo Abbandonato - an abandoned Italian back alley, run down and rechromed.
//
// REBUILT to use every piece of art the game actually has. The first pass used 13 of the 24
// prop kinds and four of the six floors; this one uses all 24 and all six, because a map is
// the only place the art is ever seen together and a sprite nobody places might as well not
// have been drawn.
//
// The vertical reading is still the point, and there are now four levels instead of two:
//   0  the alley floor, the courtyard, the gutted unit
//   1  the loading dock - one step, so you walk straight up and fire down
//   2  the catwalk bolted to the west building
//   3  the buildings themselves, solid and sight-blocking
// A unit may climb one step, so the dock is free to take and the catwalk needs its ramps.
//
// Three lanes down the corridor, each with a different cost:
//   west   under the catwalk - covered, but the catwalk shoots into it
//   centre open marble and asphalt - fast and lethal
//   east   the flooded gutter - 2 move a square and -2 evade, one plank across it
GAME_LIBRARY.room({
  name: 'Vicolo Abbandonato',
  w: 14, h: 22,
  build(m) {
    // ---- the shell -----------------------------------------------------------------
    m.fill({ t: 'plain', e: 0, prop: 'none' });
    m.rect(0, 0, 4, 22, { t: 'wall', e: 3 });      // west building, five storeys of nothing
    m.rect(10, 0, 4, 22, { t: 'wall', e: 3 });     // east building, the same
    m.rect(4, 0, 6, 1, { t: 'plain', e: 0 });      // the north mouth stays open
    m.rect(4, 21, 6, 1, { t: 'plain', e: 0 });     // and the south

    // ---- the gutter: the drain backed up years ago ----------------------------------
    // Water is 2 move and -2 evade, so the east lane is the slow, exposed way down. One
    // plank crosses it, which makes that square the cheapest place to be shot.
    m.line(9, 3, 9, 8, { t: 'water', e: 0 });
    m.tile(9, 6, { t: 'bridge', e: 0 });           // the plank

    // ---- the loading dock: the east building's apron, one step up -------------------
    m.rect(10, 3, 2, 4, { t: 'bridge', e: 1 });
    m.tile(10, 7, { t: 'bridge', e: 1 });
    m.tile(12, 4, { t: 'rubble', e: 1 });

    // ---- the courtyard: a piazza the alley opens into halfway down ------------------
    m.rect(10, 9, 2, 5, { t: 'plain', e: 0 });
    m.rect(5, 9, 6, 4, { t: 'stone', e: 0 });      // marble paving, cracked and lifting
    m.tile(11, 9, { t: 'rubble', e: 0 });
    m.tile(11, 13, { t: 'rubble', e: 0 });

    // ---- the gutted unit: a ground-floor data room opened to the street --------------
    // Somebody took the door off and never came back for the hardware. It is the only
    // interior on the plate and the only place the facility props make sense.
    m.rect(10, 15, 3, 5, { t: 'plain', e: 0 });
    m.tile(10, 15, { t: 'rubble', e: 0 });
    m.tile(12, 19, { t: 'rubble', e: 0 });

    // ---- the catwalk: bolted to the west building, two levels up ---------------------
    m.line(4, 5, 4, 17, { t: 'bridge', e: 2 });
    m.tile(4, 4, { t: 'bridge', e: 1 });           // the ramp down, north end
    m.tile(4, 18, { t: 'bridge', e: 1 });          // and south
    m.tile(5, 3, { t: 'rubble', e: 0 });           // the rubble pile you climb from
    m.tile(5, 19, { t: 'rubble', e: 0 });

    // ---- the floor, broken up ---------------------------------------------------------
    for (const [x, y] of [[6, 2], [8, 4], [5, 7], [7, 14], [9, 15], [7, 18], [6, 20], [8, 20]])
      m.tile(x, y, { t: 'rubble' });

    // ---- the building faces, dressed ---------------------------------------------------
    // Brick along the west, security plate and bulkhead where the east building turns into
    // the facility. Variants are named outright in a few places so a run reads as one wall
    // with a tag on it, not as three different walls.
    for (let y = 1; y <= 20; y++) {
      if (y >= 4 && y <= 18) continue;             // the catwalk owns that column
      if (y % 3 === 1) m.prop(4, y, 'brickwall');
    }
    m.prop(9, 1, 'brickwall');
    m.prop(9, 2, 'graffitiwall', 1);
    m.prop(9, 19, 'graffitiwall', 2);
    m.prop(9, 20, 'brickwall');
    m.prop(9, 13, 'secwall');                      // the facility frontage begins
    m.prop(9, 14, 'bulkhead');
    m.prop(12, 15, 'bulkhead', 1);
    m.prop(9, 18, 'secwall', 2);
    // 9,15 and 9,17 are deliberately clear: they are the gutted unit's two doors

    // ---- the choke: a chainlink fence across the alley, with one way past ---------------
    m.prop(6, 16, 'chainlink');
    m.prop(7, 16, 'chainlink', 1);
    m.prop(8, 16, 'chainlink');
    // 9,16 is left open too: the fence never reached the east wall, which is how you get
    // to the gutted unit from the south without crossing the whole alley
    // x=5 is left open: the gap everyone funnels through

    // ---- the catwalk's legs, and what leans on them --------------------------------------
    m.prop(5, 6, 'pillar');
    m.prop(5, 8, 'pillar');
    m.prop(5, 11, 'corrugated');
    m.prop(6, 2, 'corrugated', 2);
    m.prop(6, 13, 'cabletray');
    m.prop(4, 20, 'cabletray');
    m.prop(8, 9, 'coolant');                       // a riser climbing the courtyard wall

    // ---- what an abandoned alley is full of -----------------------------------------------
    m.prop(5, 2, 'dumpster');
    m.prop(8, 6, 'dumpster');
    m.prop(6, 19, 'dumpster');
    m.prop(5, 4, 'acunit');
    m.prop(8, 17, 'acunit');
    m.prop(5, 5, 'barrel');
    m.prop(8, 13, 'barrel');
    m.prop(8, 7, 'crate');
    m.prop(6, 6, 'crate');
    m.prop(8, 18, 'crate');
    m.prop(8, 11, 'sandbag');
    m.prop(7, 15, 'sandbag');
    m.prop(6, 3, 'barrier');                       // the mouths are blocked to traffic,
    m.prop(8, 3, 'barrier');                       // but x=7 stays open - a corridor needs two ends
    m.prop(6, 18, 'barrier');

    // ---- the loading dock, worked ------------------------------------------------------
    m.prop(11, 3, 'crate');
    m.prop(11, 6, 'sandbag');
    m.prop(10, 5, 'barrel');

    // ---- the piazza: a planter nobody waters, a kiosk nobody mans ------------------------
    m.prop(6, 10, 'planter');
    m.prop(9, 11, 'kiosk');
    m.prop(10, 10, 'vending');
    m.prop(10, 12, 'glass');                       // a shopfront pane, still somehow whole

    // ---- the gutted unit, as it was left --------------------------------------------------
    m.prop(10, 16, 'securitygate');                // the shutter, forced off its track and
                                                   // leaning between the unit's two doorways
    m.prop(11, 15, 'mainframe');
    m.prop(12, 16, 'server');
    m.prop(11, 18, 'console');
    m.prop(12, 18, 'ups');
    m.prop(11, 16, 'barrel');

    // ---- the same room as a Subdomain of the Meta -----------------------------------
    // Nothing here is a second set of props: these are the props above, told what they are.
    // The gutted unit is the architecture, and three strays out in the alley mean a runner
    // has to come down the corridor rather than camp the one corner.
    m.node(11, 15, 'core', 12, 'Cortex Burn');       // the mainframe: the architecture itself
    m.node(10, 16, 'gate', 10, 'Filter Shredder');   // the forced shutter, still a boundary
    m.node(12, 16, 'file', 8);                       // the server that was not carried out
    m.node(11, 18, 'control', 8, 'Synapse Jolt');    // the console: cameras, doors, the shutter
    m.node(12, 18, 'file', 6);                       // the UPS logs - cheap, and nobody wiped them
    m.node(9, 11, 'file', 6);                        // the kiosk's till records
    m.node(10, 10, 'control', 6);                    // the vending machine, on the same loop
    m.node(8, 9, 'file', 8);                         // the coolant riser's telemetry

    // ---- where the two sides come in ---------------------------------------------------
    // A from the south end, B from the north: the only two ways into a corridor.
    for (const [x, y] of [[5, 20], [7, 20], [8, 19], [6, 21], [8, 21], [5, 18]]) m.start(0, x, y);
    for (const [x, y] of [[5, 1], [7, 1], [8, 2], [6, 0], [8, 0], [5, 3]]) m.start(1, x, y);
  },
});
