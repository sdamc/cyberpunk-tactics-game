// PROTOTYPE - NOT FOR PRODUCTION
//
// Usage, from the prototype folder:
//     node tools/checkroom.js . data/rooms/vicolo-abbandonato.js
//
// Replays a room builder file against the game's own TERRAIN and PROPS tables - read live out
// of index.html, so this cannot drift from the rules - and reports what a screenshot will not
// show you:
//   * a prop standing on a solid tile, where the engine draws nothing at all
//   * a start square nobody can stand on
//   * any part of the plate cut off from where side A deploys
// It prints an ASCII map as well: # solid, * a prop, a digit is the elevation of a square
// reachable from side A, and a dot is a standable square that is not.
//
// Written after a hand-authored alley turned out to have three invisible props and a layout
// that sealed side B off from side A entirely. Neither was visible by eye or in a screenshot.
const fs = require('fs');
const HTML = fs.readFileSync(process.argv[2] + '/index.html', 'utf8');
const grab = (name) => {
  const head = 'const ' + name + ' = {';
  const a = HTML.indexOf(head) + head.length;
  const src = HTML.slice(a, HTML.indexOf('\n};', a));
  return eval('({' + src.replace(/\/\/[^\n]*/g, '') + '})');
};
const TERRAIN = grab('TERRAIN'), PROPS = grab('PROPS');
const CLIMB = 1;

let room = null;
global.GAME_LIBRARY = { room: (def) => { room = def; } };
eval(fs.readFileSync(process.argv[3], 'utf8'));

const r = { w: room.w, h: room.h, tiles: [], starts: [[], []] };
const ROLES = ['file', 'gate', 'control', 'core'];
const TRAPS = ['Synapse Jolt', 'Filter Shredder', 'Cortex Burn', 'Neuro-Spike', 'Lock-Cage'];
const nodes = [], nodeErrs = [];
for (let y = 0; y < r.h; y++) { r.tiles.push([]); for (let x = 0; x < r.w; x++) r.tiles[y].push({ t: 'plain', e: 0, prop: null }); }
const inb = (x, y) => x >= 0 && y >= 0 && x < r.w && y < r.h;
const put = (x, y, s) => {
  if (!inb(x, y) || !s) return;
  const t = r.tiles[y][x];
  if (s.t != null) t.t = TERRAIN[s.t] ? s.t : 'plain';
  if (s.e != null) t.e = Math.round(s.e);
  if (s.prop !== undefined) t.prop = (s.prop && s.prop !== 'none' && PROPS[s.prop]) ? { kind: s.prop } : null;
};
const m = {
  w: r.w, h: r.h, room: r, rng: () => 0.5,
  fill: s => { for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) put(x, y, s); },
  tile: put,
  rect: (x, y, w, h, s) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) put(i, j, s); },
  border: (x, y, w, h, s) => { for (let i = x; i < x + w; i++) { put(i, y, s); put(i, y + h - 1, s); } for (let j = y; j < y + h; j++) { put(x, j, s); put(x + w - 1, j, s); } },
  line: (x0, y0, x1, y1, s) => { const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0); let x = x0, y = y0; for (;;) { put(x, y, s); if (x === x1 && y === y1) break; x += dx; y += dy; } },
  prop: (x, y, kind, v) => put(x, y, { prop: kind, v }),
  start: (side, x, y) => { if (inb(x, y)) r.starts[side].push([x, y]); },
  // A Node of the Meta, marked onto the prop already on that square. Checked below: a role on
  // an empty square is a mark that will silently do nothing in the game.
  node: (x, y, role, dv, trap) => {
    if (!inb(x, y)) { nodeErrs.push(`node ${role} at ${x},${y} is off the board`); return; }
    const t = r.tiles[y][x];
    if (!t.prop) { nodeErrs.push(`node ${role} at ${x},${y} has no prop under it - it will not exist in game`); return; }
    if (ROLES.indexOf(role) < 0) { nodeErrs.push(`node at ${x},${y} has an unknown role "${role}"`); return; }
    if (t.node) nodeErrs.push(`square ${x},${y} is marked twice - the last one wins`);
    t.node = { role, dv: dv || 8, trap: trap || null };
    nodes.push({ x, y, role, dv: dv || 8, trap: trap || null });
  },
};
room.build(m);

const bad = [];
for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) {
  const t = r.tiles[y][x];
  if (t.prop && !TERRAIN[t.t].walk) bad.push(`prop ${t.prop.kind} sits on solid ${t.t} at ${x},${y} - it will not be drawn`);
}
const stand = (x, y) => { const t = r.tiles[y][x]; return TERRAIN[t.t].walk && !t.prop; };
for (const side of [0, 1]) for (const [x, y] of r.starts[side])
  if (!stand(x, y)) bad.push(`side ${side ? 'B' : 'A'} start ${x},${y} is blocked (${r.tiles[y][x].t}${r.tiles[y][x].prop ? ' + ' + r.tiles[y][x].prop.kind : ''})`);

// flood from side A's starts, stepping at most CLIMB levels
const seen = new Set(), q = [];
for (const [x, y] of r.starts[0]) if (stand(x, y)) { seen.add(y * r.w + x); q.push([x, y]); }
while (q.length) {
  const [x, y] = q.shift();
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = x + dx, ny = y + dy;
    if (!inb(nx, ny) || seen.has(ny * r.w + nx) || !stand(nx, ny)) continue;
    if (Math.abs(r.tiles[ny][nx].e - r.tiles[y][x].e) > CLIMB) continue;
    seen.add(ny * r.w + nx); q.push([nx, ny]);
  }
}
for (const [x, y] of r.starts[1]) if (stand(x, y) && !seen.has(y * r.w + x)) bad.push(`side B start ${x},${y} cannot be reached from side A - the plate is cut in two`);

let walk = 0; for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) if (stand(x, y)) walk++;
const props = {}; const terr = {};
for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) { const t = r.tiles[y][x]; terr[t.t] = (terr[t.t] || 0) + 1; if (t.prop) props[t.prop.kind] = (props[t.prop.kind] || 0) + 1; }
const elev = {}; for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) elev[r.tiles[y][x].e] = (elev[r.tiles[y][x].e] || 0) + 1;

console.log(`${room.name}  ${r.w} x ${r.h}`);
console.log(`terrain used ${Object.keys(terr).length}/${Object.keys(TERRAIN).length}:`, JSON.stringify(terr));
console.log(`elevations:`, JSON.stringify(elev));
console.log(`prop kinds used ${Object.keys(props).length}/${Object.keys(PROPS).length}, ${Object.values(props).reduce((a, b) => a + b, 0)} placed`);
console.log(`standable squares ${walk}, reachable from side A ${seen.size}`);
const unreach = walk - seen.size;
if (unreach) console.log(`  ${unreach} standable square(s) cut off from side A`);

// an ASCII dump: # solid, * prop, digits are elevation, a dot means unreachable from A
console.log('    ' + Array.from({length: r.w}, (_, i) => i % 10).join(''));
for (let y = 0; y < r.h; y++) {
  let row = '';
  for (let x = 0; x < r.w; x++) {
    const t = r.tiles[y][x];
    if (!TERRAIN[t.t].walk) row += '#';
    else if (t.prop) row += '*';
    else if (!seen.has(y * r.w + x)) row += '.';
    else row += String(t.e);
  }
  const sa = r.starts[0].some(([x, yy]) => yy === y) ? ' A' : '';
  const sb = r.starts[1].some(([x, yy]) => yy === y) ? ' B' : '';
  console.log(String(y).padStart(3) + ' ' + row + sa + sb);
}
// ---- the Meta ---------------------------------------------------------------------------
for (const n of nodes) {
  if (n.trap && TRAPS.indexOf(n.trap) < 0) nodeErrs.push(`node at ${n.x},${n.y} names an unknown Trap "${n.trap}"`);
}
if (nodes.length) {
  const by = {};
  for (const n of nodes) by[n.role] = (by[n.role] || 0) + 1;
  console.log(`META: ${nodes.length} Nodes - ` + ROLES.filter(x => by[x]).map(x => `${by[x]} ${x}`).join(', ')
    + `; ${nodes.filter(n => n.trap).length} Traps wired`);
  if ((by.core || 0) > 1) nodeErrs.push(`${by.core} Cores marked - a Subdomain has one`);
  // A Node nobody can stand beside cannot be worked on: every Interface ability needs an
  // orthogonal neighbour a runner can occupy.
  for (const n of nodes) {
    const open = [[0, -1], [1, 0], [0, 1], [-1, 0]].some(([dx, dy]) => {
      const x = n.x + dx, y = n.y + dy;
      if (!inb(x, y)) return false;
      const t = r.tiles[y][x];
      return !t.prop && !(TERRAIN[t.t] && TERRAIN[t.t].solid);
    });
    if (!open) nodeErrs.push(`the ${n.role} at ${n.x},${n.y} has no free square beside it - nobody can work on it`);
  }
} else console.log('META: no Nodes marked - this room cannot host a netrunning practice');
for (const e of nodeErrs) bad.push(e);

console.log(bad.length ? 'PROBLEMS:\n  ' + bad.join('\n  ') : 'PROBLEMS: none');
