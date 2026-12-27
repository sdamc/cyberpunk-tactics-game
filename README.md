# Chrome Anima — Training Room

A Cyberpunk RED tactics sandbox on a Vandal Hearts grid. Build a room, make
operatives, put them on either side, and play both teams yourself.

![the board](prototypes/chrome-anima-training-room/evidence/iteration-1-play.png)

## Play it

No build step, no server, no network. Open
`prototypes/chrome-anima-training-room/index.html` in a browser.

Every screen prints its own keys along the foot, so there is nothing to learn
from a manual.

## What it is

- **The room editor** — a square grid with integer elevation, five terrain
  types, and cover props that carry Cyberpunk RED's cover HP by material.
  Rooms save and re-open as `.json` files.
- **The operative creator** — Complete Package generation: 62 STAT points
  bounded [2,8], 86 skill points, the 13 Basic Skills at 2, 2,550eb of gear,
  all ten Roles at Rank 4, and derived HP / Seriously Wounded / Death Save /
  Humanity.
- **Cyberpunk RED's combat math, in full** — `STAT + Skill + 1d10` against a
  Range DV, criticals on a natural 10 and 1, LUCK, autofire at `2d6 × margin`,
  shotgun shells, suppressive fire, explosives, melee halving SP, grapple,
  choke and throw, SP ablation, both Critical Injury tables, wound states and
  death saves.
- **The Vandal Hearts layer** — orthogonal moves, split movement, facing chosen
  at turn end, front/side/back block, melee counters, high-ground advantage,
  a 90°-rotating camera over 2D sprites on 3D terrain.
- **Preparation → Initiative → Combat** — spend the Solo's Combat Awareness and
  switch speedware in, roll `REF + 1d10` with ties rerolled, then act down that
  order one operative at a time.
- **The shot before you take it** — a firing line, both sides' numbers, and the
  exact chance to hit worked out by enumerating all 100 d10 outcomes.
- **A netrunning room** — a procedurally generated NET architecture with Black
  ICE, Demons and programs in cyberdeck slots.

Both sides are played at one keyboard. There is no AI, by design.

## Where things are

| Path | What |
|---|---|
| `prototypes/chrome-anima-training-room/index.html` | the whole game |
| `prototypes/chrome-anima-training-room/config.js` | every tuning value, read live |
| `prototypes/chrome-anima-training-room/assets/` | the sprite sheets |
| `prototypes/chrome-anima-training-room/evidence/` | screenshots from each check |
| `design/game-brief.md` | the one-page design record |

## Credits and licensing

Built with [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios),
which is kept on disk but out of this repository.

The rules implemented here are *Cyberpunk RED*, by R. Talsorian Games. This is a
personal, non-commercial practice tool and is not affiliated with or endorsed by
R. Talsorian Games or CD Projekt. No licence is set on this repository yet.
