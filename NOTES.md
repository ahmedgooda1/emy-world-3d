
## 2026-12-19 17:34 — uni + mall verified (bundle S0dp2ck5, gh-pages 56e0f8a)
DONE and looked at:
- uni (`src/uni.js`): tier boxes now rise from the floor (no scale hack), five separate desk
  units per row with aprons and legs, chair seat+back+post, chalk tray under the board.
  Frames 152945 (front: board + desk row) and 152950 (back: rows stepping up to the door) both read
  as a lecture hall. Still crude: desk wood very dark, wall above the door bare.
- mall (`src/mall.js`): side walls are pillars + lintels; each gap is a recessed shop bay 2.2 m deep
  with lit ceiling strip, shelves, coloured goods, glass front with mullions, door, sign band.
  Upper gallery + railing + skylight ribs + escalator + planters/benches off the centre line.
  Frames 153429 (concourse, shops right) and 153434 (across the atrium, both levels of bays).
  NOT verified in this build: the escalator (behind the camera in both frames) — check it next.
  Sign bands read as thin strips at an angle; may need to be taller or proud of the fascia.

ORDER: pyramids, uni, mall done. Next: cinema, party, station, airport, train, tower, ashrafco,
cafe, rest, dorm, flat, bday, wed, zoo, park, nile.

## Airport (مطار القاهرة)
- check-in desks with screens, hanging departure board, seating blocks, stanchion queue, window wall with mullions.
- Outside: apron ground, tail fin, fuselage, engine nacelle, gear. First pass: the sky plane sat right on the glass and hid them, so no aircraft showed at all. Moved the sky 26 m out, added apron. Second pass: fog (near 44) washed the outside to pale grey - pushed fog to 90/160, moved the aircraft closer and larger. One-pass item: verify the aircraft reads as an aircraft, not a grey slab.
- Third pass (bundle Ddp8csIx): parked airliner with grey belly, dark window line + individual windows, red cheat line, swept red tail fin with white chevron band on a tail cone, stabiliser, nose cone, engine with dark intake, wing, gear, jet bridge, apron lane lines. Verified in a frame at phone size: the tail fin and window line read as an aircraft. Open one-pass item: the rear fuselage end still reads slightly flat where the cylinder caps, and the cabin windows only show on one side - check when the airport gets its final pass.

## محطة مصر (train)
- Platform under an arched shed: track bed with ballast, sleepers, rails; platform edge with the yellow safety line; ticket windows with grilles in the back wall; departure board with yellow/green rows; clock; benches; luggage trolley with suitcases; kiosk.
- The train: two coaches (green body, cream window band, individual dark windows, doors, bogies with wheels) and a red locomotive with a cab, windscreen, nose, headlights, white stripe, pantograph, buffers.
- Faults found and fixed in the frames: a column stood in the door axis (removed); the ribs of the roof were rotated edge-on and read as a dark bar hanging in the doorway (now they arch across the shed); the vestibule window plane faced away and was buried in the far wall, so it showed as a sliver (now double-sided and in front of the wall).
- Vestibule standard now also closes the wall above its roof: before, the room's sky showed over the top of the doorway.
- One-pass item: the two tiny dark specks on the wall above the vestibule window (rib ends at x=0) - harmless but worth tidying.

## برج القاهرة (tower)
- Round observation deck at the top: ring of glass panes between mullions, a parapet with a brass handrail, a central core with two lift doors and a lit band, benches round the core, a coin telescope, a postcard kiosk, downlights in the ceiling, and the door in the glass with the vestibule outside.
- Outside: city blocks on a ground plane far below (raised once so they show over the parapet), lit window bands on the near blocks, the Nile as a ribbon, a horizon band.
- Verified in two frames at phone size: the deck reads, the city shows over the rail.
- One-pass items: (1) the view out is still pale and milky - the glass tint plus a pale sky washes the city; strengthen with closer/taller blocks and a warmer horizon band. (2) A hard bright line where the ceiling cylinder meets the glass ring.

## أشرفكو للدهانات (ashrafco)
- Paint warehouse: five bays of steel shelving stacked with coloured tins (each with a steel lid), a colour-fan wall of swatch cards, a mixing bench with the shaker and a scale, a counter with a till and a fan deck, stacked tins and buckets on the floor, a roller trolley, a ladder, a pallet of boxes, paint splashes on the concrete, strip lights.
- Second pass: the wall by the door was bare, so a colour-chart board, a brush bin and a roller rack went in, plus a shelf of tins and a stack of buckets on the front wall.
- One-pass item: the front wall right of the colour board still has a long bare stretch in the corner view; dress it or bring the shelves further along when the building gets its final pass.

## كافيه إيمي (cafe)
- Warm corner cafe: wooden counter with a slatted front, espresso machine with portafilters, a glazed pastry case with cakes, cups, a grinder, a chalkboard menu with prices above it; a red banquette down the right wall with small tables; round tables with bentwood chairs; pendant lamps over the tables with real point lights; a bookshelf of coloured spines; potted plants; a window with a cool night pane; ceiling downlights.
- Second pass: the room was too dark (the ceiling read black) - raised the ambient, added three fill lights and downlights. Third pass: the front half near the door was bare - two more tables, chairs, a rug and a floor lamp.
- One-pass item: the strip of floor between the door and the rug is still empty; a doormat or a plant would finish it.
- Rebuilt four times in one run: the first version's floor was a flat brown void (the runner was 6 m wide and filled the frame at close range) and the ceiling read black. Fixed: stone tiles with grout both ways, a 2.6 m red rug, lighter ceiling with six downlight discs, fill lights front and back, a 13-table grid, brass pendants over every table (a point light on every other one to keep the light count down), a service counter with a lit pass and a shelf of plates, a bar with six stools and bottles, the day's chalkboard, wall pictures, sconces, plants by the door and a host stand.
- Vestibule pane dimmed from near-white (0xfff0cf) to 0xc9b48c in src/vestibule.js: it read as a white board at the end of the vestibule. This changes every interior, so the next pass must check one other room's doorway to confirm it still reads as light beyond, not a blank panel.
- Open faults on the restaurant (next pass): (1) portrait framing still shows an empty rug down the middle - both views put the tables at the frame edges, so the near field needs a table or a serving station on the rug edge; (2) the cloth tables read as white blocks at distance; (3) the counter and the plate shelf are dim and the plates read as dashes; (4) the sconces sit outside the narrow portrait frame.

## المدينة الجامعية (dorm)
- A student room: bed against the back wall with a blanket and pillow, a desk under the window with a lamp, books, a notebook and a mug, a chair, a wardrobe with a suitcase on top, a shelf of books, a shelf over the bed with a clock and a small plant, three posters, a rug, a shoe rack and a plant by the door, a kettle table, slippers, a ceiling dome light.
- First layout put the bed and desk against the side walls and the room read as empty: in portrait the visible cone from the door is only about +/-2 m at the back wall. The bed moved to the back wall and the desk to x=-2.4, and the room read at once. That is the lesson for every room still to build: key furniture goes in the centre band, not against the side walls.
- Posters first came out as black rectangles (near-black inner panel). They now have a pale panel with a sun-and-hills motif.

## شقة أحمد (flat)
- Living room, kitchenette, dining nook and the shelf of things he collected: sofa with cushions under the window, coffee table with a bowl and a book, rug, floor lamp, TV on a unit, kitchen run with sink, hob, upper cupboards and a fridge, dining table with two chairs, shelf of collectibles, plant, boxes still waiting to be unpacked, entry console, doormat, runner and two pictures.
- Three passes. The sofa started on the left wall and was invisible from the door; it now faces the door from under the window. The floor was a saturated orange and is now calmer. The floor lamp stood in the sight line from the door and moved to the sofa's left.
- Open: the near half of the floor still reads long from the door; the runner helps but a low bench or a second chair would finish it.

## عيد ميلاد إيمي (bday)
- The party room: a long table with a white cloth and a pink runner, a two-tier cake with frosting drips and six candles whose flames flicker in update(), plates, a jug, eight chairs, four wrapped presents, seven balloons with strings, two paper garlands across the ceiling, a sideboard with a fruit bowl, a drinks table, two pendants with lights.
- The pendant shades were 0.52 m across and filled the frame whenever the camera passed under them; they are now 0.34 m.

## wed — جنينة الفرح (4 passes, live on index-BnIQ2sXy)
- Built: gravel path between six rows of white chairs either side, flowered arch with drape,
  hedges for walls, four string-light poles, flower beds, punch table, two flower stands.
- Faults found and fixed by looking at the frames:
  1. the string lights were bare dots in the sky — they had no wire. Added 14 sagging wire
     segments per run and dropped the bulbs to 0.045.
  2. the sky was a near-black plum at an evening wedding. Warmer dusk sky, fog matched.
  3. the vestibule's cap (a 4.2 m stone wall above the door) stood over the gate as a plain
     tan slab in the sky. First tried to hide it under a hedge; that only made a huge green
     wall. Real fix: addVestibule now takes `cap: false`, so a garden keeps open sky over the
     gate, and the gate got its own flowered arch and lanterns instead.
- Honest: the nearest bulb reads like a moon when you stand under it (a 4.5 cm sphere 2 m from
  the camera). It is on the wire, so it is a lamp, but it is the one thing I would change next.

## zoo — حديقة الحيوانات (4 passes, live on index-BWmCfIwK)
- Built: sand paths, three railed paddocks, the elephant straight down the middle at the end,
  the lion on rock to the left, the giraffe at its rail on the right, hay stand and feeding
  board, kiosk with a striped awning, benches, acacias, palms, a tree line across the back.
- Faults found and fixed:
  1. bare sky behind the elephant — added a nine-tree line at the back.
  2. the lion and the giraffe both stood outside the door's narrow portrait cone (28° wide
     here), so the door view showed one animal. Moved both into the cone.
  3. the lion stood behind the rock built for it. Moved it in front of the rock.
  4. the giraffe's patches were boxes at fixed radii and floated off its silhouette; they are
     now placed on the body's own ellipsoid and on the neck's axis.
  5. the feeding sign read as a blank white card in the air — now a framed board on two posts.
  6. the vestibule's side walls showed as tan stubs either side of the gate — shrubs cover them.
  7. the lion read as a doll: rebuilt with a longer body, a chest, longer legs and the head
     carried clear of the mane. It is still stylised, not a real lion, at close range.

## park — مدينة الملاهي (3 passes, live on index-_2RQGac5)
- Built: the big wheel turning straight down the middle (10 hanging gondolas that stay upright),
  the carousel to the left with four carved horses that rise and fall, a little train running a
  rail loop on the right, six lamp posts with warm globes, ticket kiosk, popcorn stand, benches,
  balloons, trees and a tree line across the back, and a lit gateway arch.
- Faults found and fixed:
  1. the carousel canopy stripes poked up through the cone roof like fins — they are a valance
     under the roof edge now.
  2. the park was too dark to read: the lawn and path were nearly black. Raised the ambient and
     hemisphere light, lightened lawn and path, stronger lamp pools.
  3. the wheel's top was cut off by the portrait frame — smaller radius and further back.
  4. the carousel horses were pale spheres; rebuilt from boxes with legs, neck, head, mane,
     tail and a red saddle.
- Still open, named honestly: the ground in the first few metres inside the gate is a flat empty
  expanse. It wants planters or a light near the entrance on a later pass.

## Pass: floor rings, cinema, mall, pyramids, station, airport (Dec 19, evening)

- **The pale ellipse on every floor was the hotspot ring.** Every interior drew a
  RingGeometry(1.5, 1.85) in 0xffd98a at opacity 0.45-0.5 at room centre, to mark the
  interaction point. At play distance it read as a stain, not as light. All 22 files now set
  hotspot.visible = false before scene.add(hotspot): the hotspot position is still returned
  for gameplay, the ring is never drawn. Verified in mall, cinema, pyramids, cafe, flat, station,
  airport on bundle index-zyb8UJIv.js.
- **pyramids**: the daylight pool was a hard-edged 2.0 m disc; it is now a radial-gradient decal
  that fades to nothing at the edge. The burial chamber got a painted tomb wall behind the
  sarcophagus (winged sun, two seated figures, glyph columns, stone frame) and the sarcophagus
  became pale limestone with a gilded band, a raised head end with a carved face and a gold foot
  band. It still reads a little chest-like from the door; the head end helps.
- **cinema**: the rake was 0.3 m a row over nine rows, so the rear steps were 2.1 m high and the
  door view was a wall of step risers. The rake is now 0.12 m over eight rows, the seats are split
  into two blocks of five either side of a 1.9 m centre aisle, and ambient/hemisphere light and
  two side wall washes went up. The door view now runs down the aisle to the screen.
- **mall**: the door view was empty floor. Added a two-storey feature wall at the far end with the
  centre's name in Arabic, pilasters, a three-tier fountain in front of it, and two more planters
  near the door. Two hanging banners were added and then removed: at play distance they read as
  slabs floating in the air.
- **station**: the back wall was a blank slab. It is now the shop front: glazing with mullions, a
  door, a red fascia with the market name, a shop light and bollards along the front. Fault left:
  the pump sits on the door axis and blocks the middle of the view.
- **airport**: the seating blocks were too far to the sides to read from the door; they are now
  closer to the walkway, there is a lit check-in sign over the desks, and two luggage trolleys in
  the walkway. Fault left: the departure board reads as a black bar from the door.

## Still open (parent's queue)
1. Floor rings: done, all rooms.
2. Cinema door view: done. Mall door view: done. Pyramids coffin and walls: done. Station and
   airport density: done.
3. Villa list, not started: the stairs, Emy's room dressing and its second view, the hood chimney,
   the bare wall above the kitchen counters, the bathroom wc and basin.

### Debug-view capture of the villa is returning flat grey frames
Both routes come back grey:
- `window.__dbg.exitPlace()` then `window.__setView('kitchen')`: after exit `window.__dbg.camera`
  is undefined, so `__setView` does nothing.
- A fresh load, the "كمّل" click, then `window.__freeCam = window.__views.kitchen` (pos
  [-12.55,1.55,-36.1], target [-7.05,0.95,-39.1]): still flat grey, so it is not the camera.
  `window.__setView('kitchen')` does report a real camera position (0,2.84,7.79), so the setter
  runs and something else is grey: probably the intro/cutscene state after the click, or the
  night state of the day cycle, and the shot is taken before the villa renders.
Next run: after the click, read `window.__dbg.state` / wait for the intro to end, confirm the
camera really moved, and take one test frame of the living room (which worked at 16:00) before
trusting any villa frame. Do not judge the villa list off these grey shots.
