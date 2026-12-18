// per-building multiplier that brings the painted parapet to the tone of that building's
// own painted upper floors, so the cap stops reading as a lighter band on the front
export const CAP_TINT = {
  airport: 0xb8d8fa,
  ashrafco: 0xffffff,
  bday: 0xffffff,
  cafe: 0xfbffff,
  cinema: 0xf6ffff,
  dorm: 0xffffff,
  flat: 0xd9f8ff,
  gem: 0xffffff,
  mall: 0xa6aea7,
  mosque: 0xffffff,
  rest: 0xefffff,
  tower: 0xffffff,
  train: 0xffffff,
  uni: 0xffffff,
  villa: 0xe8ffff,
};

// the mean colour of each graded tile, used where a piece of the building has to be the
// front's own tone rather than the flank plaster (the cornice under the parapet)
export const TILE_TONE = {
  airport: 0x7c6b60,
  ashrafco: 0xa8876a,
  bday: 0xb6885e,
  cafe: 0x916a4d,
  cinema: 0x8e7157,
  dorm: 0xa07b56,
  flat: 0x7d5e41,
  gem: 0xab865e,
  mall: 0x6e5640,
  mosque: 0x9e7854,
  rest: 0x8a694a,
  station: 0x8d6951,
  tower: 0x977656,
  train: 0xab8968,
  uni: 0x957357,
  villa: 0x866447,
};
