// PROTOTYPE - NOT FOR PRODUCTION
// Bene Ditto - a deconsecrated chapel off the Vicolo, running as a club since the Fall.
//
// The name is the joke the owners never explain: benedetto, blessed, split in two so the
// sign could be rewired as two words of neon when one tube died. Nobody has fixed it.
//
// WHY THIS PLATE LOOKS THE WAY IT DOES
// The building was a chapel, so the club inherited a chapel's geometry and that is what
// makes it a good tactical room: one long nave, an altar at the north end that is now the
// stage, two side aisles that run past it, and a narrow west door that is now the queue.
// Every height in here is something the church already had.
//
//   0  the nave - the dance floor, the foyer, both aisles. The killing ground.
//   1  the bar and the VIP balcony, one step up either side of the nave, and the hazard
//      stripe along the lip of the stage
//   2  the stage itself, the old altar, with a back wall of speakers and video
//   3  the shell
//
// A unit climbs one step, so the stage is never a free gift: it has exactly three ways up -
// the lip at the front, across open floor, and a wing stair at each end of the altar rail.
// Take one and you are in front of four monitor wedges with nothing behind you.
//
// THREE LANES, north to south, the way a club actually funnels people:
//   west   the VIP balcony at elevation 1 - high ground that looks straight down the nave,
//          and the only lane with furniture to hide behind. Also a dead end at the north.
//   centre the dance floor - neon grid, glass plate, four lit floor panels and nothing
//          taller than a bar stool. Fast, and there is no cover worth the name
//   east   the bar at elevation 1 behind a six-square counter, joining a backstage aisle
//          that runs the whole way to the wing stair. The flanking route, if you live
//
// Every one of the 33 night club prop skins is placed here at least once. A sprite that is
// never put on a plate might as well not have been drawn.
GAME_LIBRARY.room({
  name: 'Bene Ditto',
  w: 20, h: 26,
  build(m) {
    // ---- the shell -----------------------------------------------------------------
    m.fill({ t: 'concrete', e: 0, prop: 'none' });
    m.border(0, 0, 20, 26, { t: 'wall', e: 3 });

    // ---- the stage: the old altar, two steps above the nave --------------------------
    m.rect(4, 1, 12, 5, { t: 'stage', e: 2 });
    m.rect(4, 6, 12, 1, { t: 'hazard', e: 1 });    // the lip, striped - the front way up
    m.tile(3, 5, { t: 'hazard', e: 1 });           // west wing stair
    m.tile(16, 5, { t: 'hazard', e: 1 });          // east wing stair, off the backstage aisle

    // ---- the nave: the dance floor ---------------------------------------------------
    m.rect(4, 7, 12, 10, { t: 'dancefloor', e: 0 });
    m.line(4, 11, 15, 11, { t: 'neongrid', e: 0 });   // the cross the floor is laid out on
    m.line(9, 7, 9, 16, { t: 'neongrid', e: 0 });
    m.line(10, 7, 10, 16, { t: 'neongrid', e: 0 });
    m.rect(9, 11, 2, 2, { t: 'glassfloor', e: 0 });   // the lit panel at the crossing
    m.rect(4, 7, 2, 2, { t: 'mirrorfloor', e: 0 });   // polished corners: -1 to evade, and
    m.rect(14, 7, 2, 2, { t: 'mirrorfloor', e: 0 });  // they are exactly where you want to
    m.rect(4, 15, 2, 2, { t: 'mirrorfloor', e: 0 });  // stand, which is the point
    m.rect(14, 15, 2, 2, { t: 'mirrorfloor', e: 0 });

    // ---- the VIP balcony, west aisle, one step up -------------------------------------
    m.rect(1, 8, 3, 9, { t: 'carpet', e: 1 });

    // ---- the bar, east aisle, one step up ---------------------------------------------
    m.rect(16, 8, 3, 9, { t: 'duckboard', e: 1 });

    // ---- the foyer, and the washroom off it --------------------------------------------
    m.rect(1, 17, 18, 8, { t: 'carpet', e: 0 });
    m.rect(8, 19, 4, 6, { t: 'mirrorfloor', e: 0 });  // the entrance lane, walked to a shine
    m.rect(1, 21, 3, 3, { t: 'cracked', e: 0 });      // the washroom, never retiled

    // =================================================================================
    // THE STAGE
    // =================================================================================
    // The back row is solid gear on purpose: it gives side B a wall to fight from, and it
    // is the only place in the room where line of sight is denied outright.
    // vidwall is named at variant 2 everywhere it appears - the clean skin and the first
    // accent were never drawn, so left to itself it would fall back to a flat colour.
    m.prop(4, 1, 'speakerstk', 0);
    m.prop(5, 1, 'speakerstk', 2);
    m.prop(6, 1, 'vidwall', 2);
    m.prop(7, 1, 'vidwall', 2);
    m.prop(8, 1, 'neonsign', 0);
    // 9,1 and 10,1 stay clear: the gap the acts come on through
    m.prop(11, 1, 'neonsign', 2);
    m.prop(12, 1, 'vidwall', 2);
    m.prop(13, 1, 'vidwall', 2);
    m.prop(14, 1, 'speakerstk', 2);
    m.prop(15, 1, 'speakerstk', 0);

    m.prop(4, 2, 'trussleg');
    m.prop(5, 2, 'parcan');                        // the cans sit inboard of the stacks so
    m.prop(7, 2, 'mirrorball');                    // x6 and x13 stay walkable: the video
    m.prop(9, 2, 'djbooth');                       // walls are Gates, and a Gate nobody can
    m.prop(12, 2, 'mirrorball');                   // stand beside cannot be deconstructed
    m.prop(14, 2, 'parcan');
    m.prop(15, 2, 'trussleg');
    // 10,2 is deliberately clear: it is the only way off the walk-on gap at 9,1 / 10,1,
    // and a second booth square there sealed four squares behind the rig.

    m.prop(5, 3, 'lasercan');
    m.prop(14, 3, 'lasercan');

    m.prop(6, 4, 'podium');
    m.prop(9, 4, 'hazer');
    m.prop(13, 4, 'podium');

    m.prop(5, 5, 'monitorwdg');                    // the wedges face out, so anyone who
    m.prop(7, 5, 'monitorwdg');                    // takes the lip arrives into them
    m.prop(12, 5, 'monitorwdg');
    m.prop(14, 5, 'monitorwdg');

    m.prop(4, 6, 'stagestep');                     // the lip is open from x5 to x14 -
    m.prop(15, 6, 'stagestep');                    // eleven squares wide, and all of it
                                                   // under the wedges

    // =================================================================================
    // THE DANCE FLOOR - kept almost empty, because that is what makes it dangerous
    // =================================================================================
    m.prop(5, 9, 'dancecage', 0);
    m.prop(14, 9, 'dancecage', 1);
    m.prop(10, 9, 'podium');
    m.prop(7, 12, 'graffpillar');                  // two structural columns the chapel
    m.prop(12, 12, 'graffpillar');                 // always had - the only real cover here
    m.prop(6, 8, 'danceplate');
    m.prop(13, 8, 'danceplate');
    m.prop(6, 15, 'danceplate');
    m.prop(13, 15, 'danceplate');
    m.prop(4, 10, 'hazer');
    m.prop(4, 13, 'clubtable');
    m.prop(4, 14, 'barstool');
    m.prop(15, 10, 'barstool');                    // the rail: stools on the nave side of
    m.prop(15, 12, 'barstool');                    // the counter, which is where you stand
    m.prop(15, 14, 'barstool');                    // when you are about to be shot at

    // =================================================================================
    // THE VIP BALCONY - elevation 1, furniture to spare, and no way out to the north
    // =================================================================================
    m.prop(3, 8, 'ropepost');                      // the rope at each end of the balcony;
    m.prop(3, 16, 'ropepost');                     // x3 is otherwise open, so the balcony
                                                   // is entered anywhere along its length
    m.prop(1, 9, 'vipsofa');
    m.prop(2, 9, 'booth');
    m.prop(1, 10, 'clubtable');
    m.prop(1, 11, 'mirrorpanel', 0);
    m.prop(1, 12, 'drugtable');
    m.prop(1, 13, 'vipsofa');
    m.prop(2, 13, 'booth');
    m.prop(1, 14, 'clubtable');
    m.prop(1, 16, 'cashcage');

    // =================================================================================
    // THE BAR - six squares of counter, three service gaps
    // =================================================================================
    m.prop(16, 9, 'barcounter', 0);
    m.prop(16, 10, 'barcounter', 1);
    m.prop(16, 11, 'barcounter', 2);
    m.prop(16, 12, 'barcounter', 0);
    m.prop(16, 13, 'barcounter', 1);
    m.prop(16, 14, 'barcounter', 2);
    // 16,8 / 16,15 / 16,16 are the gaps - the only way behind the bar without vaulting
    m.prop(18, 9, 'backbar', 0);
    m.prop(18, 10, 'backbar', 1);
    m.prop(18, 11, 'backbar', 0);
    m.prop(18, 12, 'backbar', 1);
    m.prop(18, 14, 'kegstack');
    m.prop(18, 15, 'icebin');
    m.prop(17, 15, 'bottlecrate');

    // =================================================================================
    // BACKSTAGE - the two aisles that run past the altar, both at nave level
    // =================================================================================
    m.prop(2, 2, 'vipsofa');                       // west: the green room, such as it is
    m.prop(1, 4, 'clubtable');
    m.prop(2, 5, 'barstool');
    m.prop(17, 2, 'kegstack');                     // east: the cellar run, and the route
    m.prop(18, 3, 'bottlecrate');                  // from the bar to the wing stair
    m.prop(17, 5, 'bottlecrate');

    // =================================================================================
    // THE FOYER - the door, the queue, the coats and the till
    // =================================================================================
    m.prop(8, 18, 'ropepost');
    m.prop(11, 18, 'ropepost');
    m.prop(6, 18, 'clubtable');
    m.prop(13, 18, 'clubtable');
    m.prop(6, 19, 'barstool');
    m.prop(13, 19, 'barstool');
    m.prop(16, 19, 'coatcheck');
    m.prop(17, 19, 'coatcheck');
    m.prop(17, 20, 'cashcage');
    m.prop(17, 17, 'vendingneon');
    m.prop(2, 18, 'vendingneon');
    m.prop(5, 20, 'graffpillar');
    m.prop(14, 20, 'graffpillar');
    // The queue snake. bouncer is named at 0 or 2 on purpose: the middle accent skin was
    // never drawn, and an unnamed variant would roll onto it.
    m.prop(7, 21, 'bouncer', 0);
    m.prop(12, 21, 'bouncer', 2);
    m.prop(7, 23, 'bouncer', 2);
    m.prop(12, 23, 'bouncer', 0);
    // The washroom: the stalls are its east wall, and you come in from the south.
    m.prop(4, 21, 'toiletstall', 0);
    m.prop(4, 22, 'toiletstall', 1);
    m.prop(4, 23, 'toiletstall', 0);
    m.prop(1, 21, 'sinkrun');
    m.prop(2, 21, 'sinkrun');

    // =================================================================================
    // THE SAME CLUB AS A SUBDOMAIN OF THE META
    // =================================================================================
    // A club of this size runs on one rack, and that rack is under the DJ booth - lights,
    // door, tills and the cameras all hang off the same box, which is why the Core is on
    // the stage and why taking it means crossing the whole nave.
    m.node(9, 2, 'core', 12, 'Cortex Burn');       // the booth: the architecture itself
    m.node(6, 1, 'gate', 10, 'Filter Shredder');   // the west video wall, a ROP boundary
    m.node(13, 1, 'gate', 10);                     // and the east one, unwired
    m.node(5, 3, 'control', 8);                    // the lighting desk - house lights, haze
    m.node(1, 16, 'control', 8, 'Synapse Jolt');   // the VIP safe, on the camera loop
    m.node(1, 12, 'file', 6);                      // the dealer's ledger, never encrypted
    m.node(16, 19, 'file', 8);                     // the coat check: tonight's guest list
    m.node(17, 20, 'file', 10);                    // the door till, and what it does not say
    m.node(17, 17, 'control', 6);                  // the neon vendor, same loop as the door

    // ---- where the two sides come in ---------------------------------------------------
    // A comes through the front door into the foyer. B is the house: the stage and the bar,
    // which between them see every square of the nave.
    for (const [x, y] of [[9, 24], [10, 24], [8, 23], [11, 23], [9, 22], [10, 22]]) m.start(0, x, y);
    for (const [x, y] of [[9, 3], [10, 3], [7, 3], [12, 3], [17, 10], [17, 12]]) m.start(1, x, y);
  },
});
