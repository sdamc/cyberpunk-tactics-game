# PROTOTYPE - NOT FOR PRODUCTION
#
# Usage, from anywhere:   python tools/bake.py
#
# Rebake every baked asset bundle from the PNGs in assets/, then stamp index.html's
# <script> tags with a content hash so the browser cannot serve a stale copy.
#
# RUN THIS AFTER CHANGING ANY PNG IN assets/.
#
# The game reads the baked bundles, not the PNGs: a page opened from a file:// address
# cannot read a PNG off disk into a WebGL texture, so the PNGs are the source and
#   assets/sprites.js   field sheets        (window.SPRITE_DATA)
#   assets/cutins.js    cut-in sheets       (window.CUTIN_DATA)
#   assets/skins.js     props and terrain   (window.PROP_DATA, window.TERRAIN_DATA)
# are the build. Changing a PNG alone changes nothing on screen.
#
# Every key list below is parsed out of index.html, so the bake can never drift from
# the game: add a chassis or a prop there and the next bake picks it up.
import base64, hashlib, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
HDR = """// PROTOTYPE - NOT FOR PRODUCTION
//
// ============================================================================
//  THIS FILE IS THE BUILD. THE GAME READS IT, NOT THE PNGs.
//  Replacing a PNG in assets/ and reloading the page CHANGES NOTHING until
//  this file is regenerated. Rebake after ANY art change: see tools/bake.py.
//  (Why: a page opened from a file:// address cannot read a PNG off disk into
//  a WebGL texture, so every sheet is carried here as a data URI instead.)
// ============================================================================
//
// %s
"""

def uri(p):
    with open(p, 'rb') as f:
        return 'data:image/png;base64,' + base64.b64encode(f.read()).decode('ascii')

def key(k):
    """A bare identifier where JS allows one, quoted where it does not."""
    return k if re.match(r'^[A-Za-z_$][A-Za-z0-9_$]*$', k) else "'%s'" % k

def write(rel, note, blocks):
    """blocks: list of (window-name, [(key, path), ...]). Missing paths are skipped."""
    out, counted = HDR % note, 0
    for name, entries in blocks:
        out += 'window.%s = {\n' % name
        for k, p in entries:
            if not os.path.exists(p):
                continue
            out += "  %s: '%s',\n" % (key(k), uri(p))
            counted += 1
        out += '};\n'
    dst = os.path.join(ROOT, rel)
    open(dst, 'w', encoding='utf-8', newline='\n').write(out)
    print('%-18s %9d bytes  %3d images' % (rel, len(out), counted))
    return counted

html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

# ---- the key lists, read out of the game -------------------------------------------
chassis = re.findall(r"\{\s*id:\s*'([a-z0-9]+)'",
                     html.split('const CHASSIS = [', 1)[1].split('\n];', 1)[0])

props_src = html.split('const PROPS = {', 1)[1].split('\n};', 1)[0]
skin_keys = []
for line in props_src.splitlines():
    m = re.match(r"\s*([a-z0-9]+):\s*\{", line)
    if not m:
        continue
    k = m.group(1)
    skin_keys.append(k)
    v = re.search(r'variants:\s*(\d+)', line)
    for n in range(2, (int(v.group(1)) if v else 1) + 1):
        skin_keys.append('%s-v%d' % (k, n))

# TERRAIN_FILE is derived in the game now, so the texture names come from TERRAIN itself.
terrain_src = html.split('const TERRAIN = {', 1)[1].split('\n};', 1)[0]
terrain = re.findall(r"file:\s*'([a-z0-9-]+)'", terrain_src)

print('from index.html: %d chassis, %d prop skins, %d terrain kinds'
      % (len(chassis), len(skin_keys), len(terrain)))

# ---- the bundles --------------------------------------------------------------------
n = write('assets/sprites.js',
          'Field sheets: standing, walking, firing, hit, down, prone.',
          [('SPRITE_DATA', [(c, os.path.join(ROOT, 'assets/field/%s-field.png' % c))
                            for c in chassis])])
for c in chassis:
    if not os.path.exists(os.path.join(ROOT, 'assets/field/%s-field.png' % c)):
        print('  NO FIELD SHEET (stand-in will show):', c)

write('assets/cutins.js',
      'Cut-in sheets: the attack and hit rows drawn at 160x200.',
      [('CUTIN_DATA', [('%s:%s' % (c, w), os.path.join(ROOT, 'assets/cutin/%s-%s.png' % (c, w)))
                       for c in chassis for w in ('attack', 'hit')])])
for c in chassis:
    for w in ('attack', 'hit'):
        if not os.path.exists(os.path.join(ROOT, 'assets/cutin/%s-%s.png' % (c, w))):
            print('  no cut-in for %s:%s - the field sheet stands in' % (c, w))

# Terrain carries an optional <name>-side.png for the vertical face of a raised tile.
terrain_entries = []
for t in terrain:
    terrain_entries.append((t, os.path.join(ROOT, 'assets/terrain/%s.png' % t)))
    terrain_entries.append((t + '-side', os.path.join(ROOT, 'assets/terrain/%s-side.png' % t)))
write('assets/skins.js',
      'Prop skins (128x128, four 64x64 cells) and terrain textures (64x64).',
      [('PROP_DATA', [(k, os.path.join(ROOT, 'assets/props/prop-%s.png' % k)) for k in skin_keys]),
       ('TERRAIN_DATA', terrain_entries)])
# The catalogues are bigger than the art, on purpose: a kind with no PNG falls back to a flat
# colour, so the list can run ahead of the drawing. Count what is waiting rather than name it.
def waiting(paths):
    return [n for n, p in paths if not os.path.exists(p)]
no_prop = waiting([(k, os.path.join(ROOT, 'assets/props/prop-%s.png' % k)) for k in skin_keys])
no_top = waiting([(x, os.path.join(ROOT, 'assets/terrain/%s.png' % x)) for x in terrain])
no_side = waiting([(x, os.path.join(ROOT, 'assets/terrain/%s-side.png' % x)) for x in terrain])
print('awaiting art: %d prop skins, %d terrain tops, %d terrain sides' % (len(no_prop), len(no_top), len(no_side)))
print('  (a kind with no PNG draws as a flat colour - see asset-requests.md)')
for label, names in (('prop skins', no_prop), ('terrain tops', no_top), ('terrain sides', no_side)):
    if names and len(names) <= 12:
        print('  %s still missing: %s' % (label, ' '.join(names)))

# ---- cache-bust: stamp each <script src> with a hash of what it now holds ------------
# A reloaded file:// page happily serves a cached .js. The browser keys its cache on the
# URL, so the URL has to change when the bytes do - otherwise new art needs a hard reload
# and "nothing changed" comes back. vendor/three.js is left alone: it never changes, and
# an unstamped URL keeps it cached.
head, sep, rest = html.partition('\n<script>\n')
stamped = []

def stamp(m):
    src = m.group(1)
    p = os.path.join(ROOT, src)
    if not os.path.exists(p):
        return m.group(0)
    h = hashlib.sha256(open(p, 'rb').read()).hexdigest()[:10]
    stamped.append('%s?v=%s' % (src, h))
    return '<script src="%s?v=%s"></script>' % (src, h)

head = re.sub(r'<script src="(?!vendor/)([^"?]+)(?:\?v=[0-9a-f]+)?"></script>', stamp, head)
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='\n').write(head + sep + rest)
print('stamped %d script tags in index.html:' % len(stamped))
for s in stamped:
    print('   ', s)
