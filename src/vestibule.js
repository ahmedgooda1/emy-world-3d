import * as THREE from 'three';

// ---------------------------------------------------------------- the way out
// Every interior door opens onto a small vestibule, not a white board: a reveal through the
// wall thickness, an architrave round the opening, a floor that carries on outside with a
// threshold, and a dim far wall with a window and its own light. Plain geometry only - no
// painted plate stands in a doorway.

export function addVestibule(scene, { D, doorW, H, floorColor = 0x9c8a70, cap = true }) {
  const z0 = D / 2;            // the face of the front wall
  const depth = 3.2;           // how far the vestibule runs out
  const wide = doorW + 2.2;    // the vestibule is wider than the opening
  const h = Math.min(H, 6);
  const stone = new THREE.MeshStandardMaterial({ color: 0xb6a486, roughness: 0.95 });
  const stoneDark = new THREE.MeshStandardMaterial({ color: 0x8a7a60, roughness: 0.95 });

  // the reveal: the thickness of the wall, seen from inside
  [-1, 1].forEach((s) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.34, h, 0.42), stoneDark);
    jamb.position.set(s * (doorW / 2 + 0.17), h / 2, z0);
    scene.add(jamb);
  });
  const head = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.68, 0.34, 0.42), stoneDark);
  head.position.set(0, h - 0.17, z0);
  scene.add(head);

  // the architrave: a flat band round the opening, so the door is framed, not pasted on
  const band = new THREE.MeshStandardMaterial({ color: 0xd2c3a4, roughness: 0.9 });
  [-1, 1].forEach((s) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.26, h + 0.3, 0.16), band);
    leg.position.set(s * (doorW / 2 + 0.55), (h + 0.3) / 2, z0 + 0.26);
    scene.add(leg);
  });
  const top = new THREE.Mesh(new THREE.BoxGeometry(doorW + 1.36, 0.3, 0.16), band);
  top.position.set(0, h + 0.15, z0 + 0.26);
  scene.add(top);

  // the floor carries on out, with a threshold line at the step
  const outFloor = new THREE.Mesh(
    new THREE.BoxGeometry(wide, 0.2, depth + 0.4),
    new THREE.MeshStandardMaterial({ color: floorColor, roughness: 1 })
  );
  outFloor.position.set(0, -0.1, z0 + depth / 2);
  scene.add(outFloor);
  const threshold = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.3, 0.06, 0.24), stoneDark);
  threshold.position.set(0, 0.03, z0 + 0.1);
  scene.add(threshold);

  // the vestibule walls and its far wall, dimmer than the room you came out of
  [-1, 1].forEach((s) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.3, h, depth), stone);
    side.position.set(s * (wide / 2), h / 2, z0 + depth / 2);
    scene.add(side);
  });
  const far = new THREE.Mesh(new THREE.BoxGeometry(wide, h, 0.3), stone);
  far.position.set(0, h / 2, z0 + depth);
  scene.add(far);
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(wide, 0.25, depth), stoneDark);
  ceil.position.set(0, h, z0 + depth / 2);
  scene.add(ceil);

  // a window in the far wall, lit from behind: the thing that gives the opening depth
  const winW = Math.min(wide - 1.2, 3.0);
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(winW, 2.4),
    new THREE.MeshBasicMaterial({ color: 0xc9b48c, side: THREE.DoubleSide })
  );
  sky.position.set(0, h * 0.5, z0 + depth - 0.22);
  scene.add(sky);
  const winBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.4, 0.05), band);
  winBar.position.set(0, h * 0.5, z0 + depth - 0.21);
  scene.add(winBar);
  const winSill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.3, 0.12, 0.24), stoneDark);
  winSill.position.set(0, h * 0.5 - 1.26, z0 + depth - 0.3);
  scene.add(winSill);

  // the wall above the vestibule roof: without this the room's sky shows over the top of the
  // doorway, which reads as a hole in the wall
  if (cap) {
    const capMesh = new THREE.Mesh(new THREE.BoxGeometry(doorW + 1.0, 4.2, 0.3), stone);
    capMesh.position.set(0, h + 2.1, z0 + 0.06);
    scene.add(capMesh);
  }

  // the vestibule's own light, dimmer than the room, so the doorway reads as a way out
  const lamp = new THREE.PointLight(0xffdca8, 1.2, 11, 1.6);
  lamp.position.set(0, h * 0.7, z0 + depth * 0.55);
  scene.add(lamp);
}
