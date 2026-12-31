// PROTOTYPE - NOT FOR PRODUCTION
// A worked example of a map written from a description rather than clicked out in the editor.
// See data/library.js for the helpers and the terrain and prop names.
//
// "Mercato Sotterraneo - a flooded night market under the Fornaci overpass. Two raised
//  concrete platforms face each other across a drainage channel, three bridges between them.
//  Market stalls and server racks give cover on the platforms; barrels and glass line the
//  channel. Side A comes in from the south walkway, side B from the north."
GAME_LIBRARY.room({
  name: 'Mercato Sotterraneo - night market',
  w: 28, h: 28,
  build(m) {
    m.fill({ t: 'plain', e: 0 });

    // the overpass piers, boxing the plate in
    m.border(0, 0, m.w, m.h, { t: 'wall', e: 2 });

    // the drainage channel, cut east-west through the middle
    m.rect(1, 12, m.w - 2, 4, { t: 'water', e: -1 });

    // the two concrete platforms, north and south of the channel
    m.rect(3, 3, m.w - 6, 8, { t: 'stone', e: 1 });     // north, side B
    m.rect(3, 17, m.w - 6, 8, { t: 'stone', e: 1 });    // south, side A

    // three bridges across the channel: west, centre, east
    for (const bx of [6, 13, 20]) m.rect(bx, 12, 2, 4, { t: 'bridge', e: 0 });

    // stepped ramps off each platform down to the bridges
    for (const bx of [6, 13, 20]) {
      m.rect(bx, 11, 2, 1, { t: 'rubble', e: 0 });
      m.rect(bx, 16, 2, 1, { t: 'rubble', e: 0 });
    }

    // market stalls: crates and barriers in pairs, mirrored across the channel
    // The stall at x=21 used to sit on a deployment square on both walkways, so each side
    // silently started a man down - the engine skips a blocked start. Moved clear of the
    // x = 6, 9, 12, 15, 18, 21 deployment columns. Found by tools/checkroom.js.
    const stalls = [[5, 5], [10, 4], [16, 5], [22, 4], [8, 8], [19, 8]];
    for (const [x, y] of stalls) {
      m.prop(x, y, 'crate');
      m.prop(x + 1, y, 'barrier');
      m.prop(x, m.h - 1 - y, 'crate');
      m.prop(x + 1, m.h - 1 - y, 'barrier');
    }

    // the market's own power and data: server racks at the platform corners
    for (const [x, y] of [[4, 9], [23, 9], [4, 18], [23, 18]]) m.prop(x, y, 'server');

    // the channel itself: barrels caught against the bridges, a glass screen mid-span
    for (const x of [5, 12, 19, 23]) m.prop(x, 13, 'barrel');
    m.prop(13, 14, 'glass');
    m.prop(14, 13, 'glass');

    // pillars holding the overpass up, inside the plate
    for (const [x, y] of [[9, 12], [18, 15]]) m.prop(x, y, 'pillar');

    // ---- the same market as a Subdomain of the Meta ---------------------------------
    // One Node in each side's corner and two over the water, so the bridges are worth as
    // much in here as they are in a firefight.
    m.node(4, 9, 'file', 8);                          // side B's corner
    m.node(23, 9, 'control', 8, 'Synapse Jolt');
    m.node(4, 18, 'control', 8);
    m.node(23, 18, 'file', 8);                        // side A's corner
    m.node(9, 12, 'core', 12);                        // on the water line: nobody owns it cheaply
    m.node(18, 15, 'gate', 10, 'Filter Shredder');

    // deployment: A along the south walkway, B along the north
    for (let x = 6; x <= 21; x += 3) {
      m.start(0, x, 23);
      m.start(1, x, 4);
    }
  },
});
