# Road network plan (next build)

Ahmed's ask: «عاوز شبكة طرق تلف المدينة كلها وطرق فرعية متفرعه منها كمان ويكون فيه نفق ف الطرق لو شكلها هيكون احلى».
Ring road round the whole town, secondary roads branching off it, and a tunnel if it makes it look better.
Deliverable: one batch, then a top-down frame of the town and a street-level frame of the tunnel portal, plus how junctions behave.

## What exists now (src/world.js)

- Grid: `HZ = [-44, 0, 44]` (east-west streets), `VX = [-50, 0, 50]` (north-south streets).
- `ROAD_HALF = 5.2` (10.4 m carriageway), `EDGE_X = 122`, `EDGE_Z = 114` (streets run past the last block), `CORNER = 6.5`.
- `roadSlab(x0,x1,z0,z1)` builds a 0.12 m slab with `stoneTexture()` and pushes a `walkables` rect at h 0.06.
  HZ streets run full width; VX streets are split into runs that stop at each HZ edge (so no z-fighting at junctions).
- `kerbRun(ax,az,bx,bz)` lays 1.15 m kerb blocks along a run, merged into one mesh, colour 0xc3b79a.
- Block interiors are paved courtyards (`pavingTexture`, colour 0xc9b48f).
- Road paint block: `MARK_Y = 0.066`, centre dashes + gutter lines + zebra at junctions, two merged meshes.
- Colliders are AABB world boxes; `walkables` sets the walking height.

## Correction to what I told main

The car is NOT on a road graph. `car.state` is `{x, z, heading, speed, fuel, engine}` and it drives freely
with collision, so turnings already work by steering. What the network actually needs is geometry and paint
that read as a network, plus a verified drive: a full loop of the ring and two turnings, reading position back
to prove nothing blocks the carriageway.

## Build order

1. **Ring road**: a closed loop outside the last blocks (around |x| ≈ 88, |z| ≈ 82), carriageway the same
   width, with proper filleted corners (quarter-arc slabs, or 4 diagonal chamfers at 45°) and kerbs that follow
   the arc. Leave the ring 12–16 m clear of the outermost frontages so buildings do not sit on it.
2. **Arterials**: four roads from the ring into the districts, meeting `HZ`/`VX` at real junctions, same width,
   centre dashes continuing.
3. **Secondaries**: narrower streets (ROAD_HALF ≈ 3.6) branching off the arterials between the existing lines,
   with kerbs, paint and frontages that stop `CORNER` short of the junction.
4. **Junctions**: priority by width, kerb radius at each corner (a short arc of kerb, not a right angle),
   zebra only on the wider road, stop line on the narrower one.
5. **Tunnel**: on the ring where it crosses the high ground by the pyramids. Built portals, not painted:
   stone surround, wing walls, a ceiling slab and side walls, dark interior with tunnel lamps every 8 m,
   the road slab running through, and the ring's paint continuing inside.
6. **Verify**: drive a full loop (harness: hold the accelerator, steer along the ring) and two turnings;
   read `car.state` back at each stage; confirm no collider crosses the carriageway; check the player can
   still walk the pavements and the crossings.

## Rules still in force

- Keep the approved look. Depth and structure, no restyle.
- No mid-pass deploy unless something is badly broken, and then ask main first.
- Frames at player height and at an angle, never straight on, and never from a camera standing on the subject.
- Name my own faults before main finds them.
