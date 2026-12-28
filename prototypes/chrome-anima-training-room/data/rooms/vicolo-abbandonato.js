// PROTOTYPE - NOT FOR PRODUCTION
// Vicolo Abbandonato - an abandoned Italian back alley, run down and rechromed.
//
// A deliberately restricted map. Only four of the six floor types appear: an alley is
// asphalt, broken asphalt, the marble of a courtyard that was something once, and the steel
// of a bolted-on catwalk. No water, no open ground to cross - the fight is the corridor.
//
// The vertical reading is the point. The buildings on both sides are `wall` terrain raised
// three levels: not decoration but solid mass that blocks movement and every line of sight,
// so the alley is a true corridor with two ends. A catwalk runs at elevation 2 along the
// west face, reachable by two ramps, and gives the high ground Vandal Hearts fights turn on.
GAME_LIBRARY.room({
  name: 'Vicolo Abbandonato',
  w: 14, h: 22,
  build(m) {
    // ---- the shell ----------------------------------------------------------------
    m.fill({ t: 'plain', e: 0, prop: 'none' });
    // the two buildings: five levels of solid wall, the alley's walls in the literal sense
    m.rect(0, 0, 4, 22, { t: 'wall', e: 3 });
    m.rect(10, 0, 4, 22, { t: 'wall', e: 3 });
    // the alley mouth at each end stays open, so neither side starts boxed in
    m.rect(4, 0, 6, 1, { t: 'plain', e: 0 });
    m.rect(4, 21, 6, 1, { t: 'plain', e: 0 });

    // ---- the courtyard: a small piazza the alley opens into halfway down -------------
    // It eats into the east building, which is what makes the middle worth fighting over.
    m.rect(10, 8, 2, 6, { t: 'plain', e: 0 });
    m.rect(5, 9, 6, 4, { t: 'stone', e: 0 });        // marble paving, cracked and lifting
    m.tile(11, 8, { t: 'rubble', e: 0 });            // where the wall came down
    m.tile(11, 13, { t: 'rubble', e: 0 });

    // ---- the catwalk: bolted to the west building, two levels up --------------------
    m.line(4, 5, 4, 17, { t: 'bridge', e: 2 });
    m.tile(4, 4, { t: 'bridge', e: 1 });             // the ramp down, north end
    m.tile(4, 18, { t: 'bridge', e: 1 });            // and south
    m.tile(5, 3, { t: 'rubble', e: 0 });             // the rubble pile you climb from
    m.tile(5, 19, { t: 'rubble', e: 0 });

    // ---- the floor, broken up -------------------------------------------------------
    for (const [x, y] of [[6, 2], [8, 4], [5, 7], [9, 15], [7, 18], [6, 20], [8, 20]])
      m.tile(x, y, { t: 'rubble' });

    // ---- the walls of the alley, dressed ---------------------------------------------
    // brick and graffiti against the building faces; the variants are picked per prop, so
    // a run of wall does not tile identically down its whole length
    for (let y = 1; y <= 20; y++) {
      if (y >= 4 && y <= 18) continue;               // the catwalk owns that column
      if (y % 3 === 1) m.prop(4, y, 'brickwall');
    }
    for (let y = 1; y <= 20; y++) {
      if (y >= 8 && y <= 13) continue;               // the courtyard opens here
      if (y % 3 === 0) m.prop(9, y, y > 10 ? 'graffitiwall' : 'brickwall');
    }

    // ---- the choke: a chainlink fence across the alley, with one way past -------------
    m.prop(6, 16, 'chainlink');
    m.prop(7, 16, 'chainlink');
    m.prop(8, 16, 'chainlink');
    // x=5 is left open: the gap everyone funnels through

    // ---- what an abandoned alley is full of -------------------------------------------
    m.prop(5, 2, 'dumpster');
    m.prop(8, 6, 'dumpster');
    m.prop(6, 19, 'dumpster');
    m.prop(9, 5, 'acunit');
    m.prop(9, 17, 'acunit');
    m.prop(4, 20, 'cabletray');
    m.prop(5, 5, 'barrel');
    m.prop(8, 14, 'barrel');
    m.prop(7, 7, 'crate');
    m.prop(6, 6, 'crate');
    m.prop(8, 11, 'sandbag');
    m.prop(5, 15, 'sandbag');
    m.prop(7, 3, 'corrugated');
    m.prop(9, 20, 'corrugated');

    // the piazza: a planter nobody waters and a kiosk nobody mans
    m.prop(6, 10, 'planter');
    m.prop(9, 11, 'kiosk');
    m.prop(10, 9, 'vending');

    // ---- where the two sides come in --------------------------------------------------
    // A from the south end, B from the north: the only two ways into a corridor.
    for (const [x, y] of [[5, 20], [7, 20], [8, 19], [6, 21], [8, 21], [5, 18]]) m.start(0, x, y);
    for (const [x, y] of [[5, 1], [7, 1], [8, 2], [6, 0], [8, 0], [5, 3]]) m.start(1, x, y);
  },
});
