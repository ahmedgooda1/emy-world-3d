import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

// Swaps the primitive stand-in for a real rigged mesh, matched to the height the
// stand-in already occupies so the world scale and the camera framing hold.
export async function attachAvatar(player, url, opts = {}) {
  const { yaw = Math.PI } = opts; // the mesh faces -Z; the world's forward is +Z
  const body = player.root.getObjectByName('body');
  const rootScale = player.root.scale.y || 1;

  // the stand-in's own height, measured in root-local units
  const box = new THREE.Box3().setFromObject(body);
  const targetHeight = (box.max.y - box.min.y) / rootScale;

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);
  const model = gltf.scene;

  const mbox = new THREE.Box3().setFromObject(model);
  const h = mbox.max.y - mbox.min.y;
  const s = targetHeight / h;
  model.scale.setScalar(s);

  // feet on the ground plane the stand-in stands on
  const floor = box.min.y / rootScale;
  model.position.y = floor - mbox.min.y * s;
  model.rotation.y = yaw;

  model.traverse((o) => {
    if (o.isMesh) {
      o.frustumCulled = false;
      o.castShadow = true;
      o.receiveShadow = false;
    }
  });

  player.root.add(model);
  if (body) body.visible = false;

  // rest pose is a T-pose; idle is the only clip needed to stand naturally
  let mixer = null;
  const idleClip = gltf.animations.find((c) => /idle/i.test(c.name)) || gltf.animations[0];
  if (idleClip) {
    mixer = new THREE.AnimationMixer(model);
    mixer.clipAction(idleClip).play();
  }

  return { model, mixer, height: targetHeight };
}
