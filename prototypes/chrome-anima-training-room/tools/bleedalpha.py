# PROTOTYPE - NOT FOR PRODUCTION
#
# Usage, from the prototype folder:
#     python -I tools/bleedalpha.py            # report only, writes nothing
#     python -I tools/bleedalpha.py --write    # rewrite the sheets in place
#
# Bleeds the edge colour of every sprite outward into its own transparent padding, across
# assets/props/ and assets/field/. Terrain is skipped: all 57 tiles are fully opaque.
#
# WHY THIS EXISTS
# The sheets are keyed out with alpha, and each export tool left a different colour sitting
# under the transparent pixels - (71,112,76) green on the palettised files, black on most of
# the rest, a pale cyan on one. That colour used to be drawn as a solid block, because the
# prop material never set alphaTest; it does now, so the block is gone.
#
# But a keyed-out pixel is still SAMPLED. pixelFilter() gives prop textures LinearFilter for
# minification, so when a prop is small on screen the GPU averages neighbouring texels -
# including transparent ones - and whatever colour is hiding in them bleeds into the visible
# edge as a halo. Flooding the padding with any single neutral just picks which halo you get;
# black gives every sprite a dark fringe. Copying each hidden pixel's nearest VISIBLE
# neighbour colour outward makes the average harmless at every distance. This is the standard
# fix and it is what "clean the PNGs" actually means.
#
# TWO INVARIANTS, asserted before anything is written:
#   * the alpha channel comes out byte-for-byte identical to the one that went in
#   * RGB is unchanged wherever alpha > 0
# Only pixels nobody can see are touched. Re-run it as often as you like: it is idempotent
# once the padding already holds its neighbours' colours.
#
# RUN tools/bake.py AFTERWARDS. The game reads the baked bundles, not these PNGs.
import os
import sys
from collections import deque

try:
    from PIL import Image
except ImportError:
    sys.exit('Pillow is needed: python -m pip install pillow')

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOLDERS = ('assets/props', 'assets/field')


def bleed(im):
    """Return (new image, pixels moved). Alpha and every visible pixel are left alone."""
    w, h = im.size
    px = list(im.getdata())
    alpha = [p[3] for p in px]
    rgb = [(p[0], p[1], p[2]) for p in px]

    # Seed the walk with every pixel that is even slightly visible; those keep their colour.
    q = deque(i for i, a in enumerate(alpha) if a > 0)
    if not q or len(q) == len(px):
        return im, 0                      # nothing hidden, or nothing visible: leave it alone

    seen = [a > 0 for a in alpha]
    moved = 0
    while q:
        i = q.popleft()
        y, x = divmod(i, w)
        src = rgb[i]
        if x > 0:
            j = i - 1
            if not seen[j]:
                seen[j] = True; rgb[j] = src; moved += 1; q.append(j)
        if x < w - 1:
            j = i + 1
            if not seen[j]:
                seen[j] = True; rgb[j] = src; moved += 1; q.append(j)
        if y > 0:
            j = i - w
            if not seen[j]:
                seen[j] = True; rgb[j] = src; moved += 1; q.append(j)
        if y < h - 1:
            j = i + w
            if not seen[j]:
                seen[j] = True; rgb[j] = src; moved += 1; q.append(j)

    out = Image.new('RGBA', (w, h))
    out.putdata([(rgb[i][0], rgb[i][1], rgb[i][2], alpha[i]) for i in range(len(px))])
    return out, moved


def check(before, after):
    """The two invariants. Raises rather than letting a bad sheet reach the bake."""
    a, b = list(before.getdata()), list(after.getdata())
    assert len(a) == len(b), 'pixel count changed'
    for i, (p, q) in enumerate(zip(a, b)):
        assert p[3] == q[3], 'alpha changed at pixel %d: %d -> %d' % (i, p[3], q[3])
        if p[3] > 0:
            assert p[:3] == q[:3], 'a VISIBLE pixel changed colour at %d: %s -> %s' % (i, p[:3], q[:3])


def main():
    write = '--write' in sys.argv
    touched = skipped = 0
    before_bytes = after_bytes = 0
    for folder in FOLDERS:
        d = os.path.join(ROOT, folder)
        if not os.path.isdir(d):
            continue
        for name in sorted(os.listdir(d)):
            if not name.lower().endswith('.png'):
                continue
            path = os.path.join(d, name)
            src = Image.open(path)
            mode = src.mode
            src = src.convert('RGBA')
            out, moved = bleed(src)
            if not moved:
                skipped += 1
                continue
            check(src, out)
            before_bytes += os.path.getsize(path)
            if write:
                out.save(path, 'PNG', optimize=True)
                after_bytes += os.path.getsize(path)
            touched += 1
            print('  %-34s %-5s %6d hidden pixels bled' % (folder + '/' + name, mode, moved))

    print('')
    print('%d sheets bled, %d left alone (nothing hidden in them)' % (touched, skipped))
    if write:
        print('%.0f KB -> %.0f KB (%+.0f%%)'
              % (before_bytes / 1024.0, after_bytes / 1024.0,
                 100.0 * after_bytes / before_bytes - 100.0 if before_bytes else 0))
        print('NOW RUN: python -I tools/bake.py')
    else:
        print('report only - nothing written. Pass --write to rewrite the sheets in place.')


if __name__ == '__main__':
    main()
