# Rebuild: real buildings, walkable stairs

Ahmed, 22 Dec 10:03: no building may be a painted facade. Every building must be a real
structure you can see and walk around. The amusement park must be an open gate with the rides
visible from the street. Villa Eman must be its own walled plot with the pool, the villa and
the guard inside. The stairs must be walkable to the first floor and the roof.

Main approved this order and ruled: everything reachable on the six streets and every named
place gets real geometry; the unreachable skyline ring stays painted. Vertical movement ships
with the rebuild, not after it. No link to Ahmed until a person walking it can go through the
park gate, around Villa Eman's wall, and up the stairs.

## Where the current code is

- `src/world.js` builds each place as a box body plus, when the place has a facade texture, a
  painted plate plane on the street face (`plate.position.set(0, plateH / 2, d / 2 + 0.01)`).
  The plate IS the street wall today. This is the thing being replaced.
- There is already a built-front path when a place has no plate texture
  (`src/world.js` ~594): plaster body, cornice, then `buildCairoFacade` from `src/facade.js`.
  That path is the seed of the new facade, but it is a flat window grid, not openings.
- Per-place interiors already exist as separate scenes (`src/villa.js` with an upstairs flight
  and stairwell, `src/mall.js` with an escalator, `src/tower.js` with a lift). They are rooms
  the player is teleported into, not volumes in the street world.
- The player walks on one ground plane: `main.js` keeps her y fixed and the camera follows at a
  fixed height. There is no vertical movement anywhere in the game.

## Order of work

1. **Facade kit** (`src/facade3d.js`), used by every place and every street-facing block:
   wall built from segments around real openings (door, shopfront glazing, upper windows),
   sills, shutters, balconies with railings, cornice, awnings on brackets, a real lintel over
   each opening. A wall with a hole in it, never a picture with a hole drawn on it. The painted
   art becomes the colour and proportion reference only.
2. **Vertical movement** (the largest change, do it before the special builds so they can use
   it): stairs as collider-backed ramps, player y driven by a height query, camera following the
   height, collision on the new levels, and a roof you can stand on. Mall escalator and villa
   flight are the first two users.
3. **Amusement park** (`src/park.js`): perimeter wall with a wide open gate you walk through;
   ferris wheel, carousel and stall row modelled in 3D behind it, sized and placed so they read
   from the pavement through and over the gate.
4. **Villa Eman** (`src/villa.js` + its plot in `world.js`): own walled plot standing to the
   side, gate, pool, villa body and guard post inside the wall, not a frontage on a block.
5. Sweep the remaining named places: any place still drawing a plate on its street face gets
   the kit or its own build. Then the walk: park gate, villa wall, stairs, roof.

## Acceptance before any link goes out

Frames at 390x844 on the live bundle, bundle name read out of the page first:
walking through the park gate with rides visible from outside; standing inside Villa Eman's
wall with the pool and the villa; climbing the stairs from the ground floor to the first floor
and out onto the roof.
