// PROTOTYPE - NOT FOR PRODUCTION
// ============================================================================================
// THE FOLDER LIBRARY
// ============================================================================================
// Rooms and operatives that live in this folder as files rather than in the browser's storage.
// Everything under data/rooms/ and data/operatives/ is read when the game starts and appears
// in the Rooms list and the roster alongside whatever you have saved in the browser.
//
// WHY THESE ARE .js AND NOT .json
// A page opened from a file:// address cannot read a .json file beside it - every browser
// blocks that, and this game has a hard rule against running a server or touching the network.
// A <script> tag is the one way in. So each file is a single call whose argument is plain
// JSON: the data is exactly what a .json file would hold, with `GAME_LIBRARY.room(` in front
// of it and `);` behind. You can read, edit and diff them like JSON.
//
// A room file is either DATA or a BUILDER.
//   data    - `tiles` straight out of the game's own Export (the X key in the editor).
//   builder - a `build(m)` function using the helpers below. Far shorter for a 32x32 plate,
//             and the way a map written from a description should be authored.
//
// Builder helpers, all bounds-checked, all silently ignoring anything off the plate:
//   m.w, m.h                      the plate's size
//   m.fill({t, e})                every square
//   m.tile(x, y, {t, e, prop})    one square
//   m.rect(x, y, w, h, {t, e})    a filled block
//   m.border(x, y, w, h, {t, e})  the outline of a block, one square thick
//   m.line(x0, y0, x1, y1, {t,e}) a straight run between two squares
//   m.prop(x, y, 'crate')         drop a prop; null or 'none' clears one
//   m.start(side, x, y)           a deployment square. side 0 is A (scarlet), 1 is B (cobalt)
//   m.rng()                       the game's seeded rng, so a plate is the same every time
//
//   t:    plain | rubble | water | wall | bridge | stone
//   e:    elevation, a whole number of steps
//   prop: crate | barrier | pillar | server | glass | barrel
//
// TO ADD A FILE
// Drop it in data/rooms/ or data/operatives/, then add one <script> line for it in index.html
// next to the others. There is no way to discover files in a folder from a file:// page, so
// the list of script tags is the index.
// ============================================================================================

window.GAME_LIBRARY = { rooms: [], operatives: [], errors: [] };
(function () {
  const L = window.GAME_LIBRARY;
  L.room = function (def) {
    if (!def || !def.name) { L.errors.push('a room file has no name'); return; }
    L.rooms.push(def);
  };
  L.operative = function (def) {
    if (!def || !def.name) { L.errors.push('an operative file has no name'); return; }
    L.operatives.push(def);
  };
})();
