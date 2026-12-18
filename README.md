# عالم إيمي — 3D

The 3D rebuild of Emy World. Three.js + Vite, static build, deployed to GitHub Pages.

- Live: https://ahmedgooda1.github.io/emy-world-3d/
- Source: `main`. Deployed build: `gh-pages` (push `dist/` there after `npm run build`).

## Run

```
npm install
npm run dev      # local
npm run build    # dist/
```

## Where things are

- `src/data/places.js` — the 22 places (Arabic names, blurbs, map coordinates, enter/hotspot labels), the frozen 13-stop tour, and all UI copy. Carried over unchanged from the approved 2.5D build.
- `src/world.js` — the neighbourhood: plazas with kerbs, building volumes per place kind, Arabic facade signs, palms, lamps, parked cars, colliders, walkable heights. `S` scales map units to metres.
- `src/character.js` — the joint rig (hips, torso, head, arms, legs) and the idle/walk/run animation clips that drive it.
- `src/interiors.js` — the enterable rooms (cinema auditorium, museum gallery, generic room) with the hotspot and exit pad.
- `src/main.js` — renderer, sky, lights, input (joystick, drag-orbit camera, keyboard), collisions, tour, save/load, HUD wiring.
- `src/signs.js` — canvas textures: Arabic signs (Tajawal, self-hosted in `src/assets/fonts`), windows, sand, stone.

## Notes

- Mobile first: pixel ratio capped at 1.75, no shadow maps (blob shadows under the characters), textures are generated in code and small.
- Save format is v1 (`localStorage: emyworld3d.save.v1`), same shape as the 2.5D build. `hydrated` in `main.js` stops a background tab from overwriting a save before the resume prompt is answered.
- Known gaps: only cinema and museum have purpose-built interiors, no per-place activities, no car or Alexandria, simple building volumes, no audio, frame rate unverified on a real phone.
