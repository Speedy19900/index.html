import * as THREE from 'three';

const stage = document.querySelector('three-d-stage');
const { THREE: T } = await stage.ready;

// ---------- materials ----------
const matCream   = new T.MeshStandardMaterial({ name: 'fur_cream',  color: 0xf3e3c8, roughness: 0.85, metalness: 0.02 });
const matBlush   = new T.MeshStandardMaterial({ name: 'fur_blush',  color: 0xf1c7d6, roughness: 0.85, metalness: 0.02 });
const matEarCream= new T.MeshStandardMaterial({ name: 'ear_inner_cream', color: 0xffc7d6, roughness: 0.6, metalness: 0.02 });
const matEarBlush= new T.MeshStandardMaterial({ name: 'ear_inner_blush', color: 0xffd9e3, roughness: 0.6, metalness: 0.02 });
const matNose    = new T.MeshStandardMaterial({ name: 'nose',       color: 0xd9607a, roughness: 0.4, metalness: 0.05 });
const matEye     = new T.MeshStandardMaterial({ name: 'eye',        color: 0x2a2430, roughness: 0.25, metalness: 0.1 });
const matTail    = new T.MeshStandardMaterial({ name: 'tail_white', color: 0xfbf6ec, roughness: 0.9, metalness: 0.0 });
const matHeart   = new T.MeshStandardMaterial({ name: 'heart_red',  color: 0xd9506e, roughness: 0.35, metalness: 0.05 });
const matHeart2  = new T.MeshStandardMaterial({ name: 'heart_rose', color: 0xe98aa3, roughness: 0.35, metalness: 0.05 });
const matGold    = new T.MeshStandardMaterial({ name: 'text_gold',  color: 0xd9a441, roughness: 0.35, metalness: 0.4 });

// ---------- geometry helpers (shared, reused across meshes) ----------
const gBody   = new T.SphereGeometry(0.045, 32, 24);
const gHead   = new T.SphereGeometry(0.032, 32, 24);
const gMuzzle = new T.SphereGeometry(0.015, 20, 16);
const gEar    = new T.CapsuleGeometry(0.011, 0.05, 4, 12);
const gEarIn  = new T.CapsuleGeometry(0.007, 0.038, 4, 10);
const gEye    = new T.SphereGeometry(0.0055, 12, 10);
const gNose   = new T.SphereGeometry(0.006, 12, 10);
const gPaw    = new T.SphereGeometry(0.013, 16, 12);
const gFoot   = new T.SphereGeometry(0.02, 16, 12);
const gTail   = new T.SphereGeometry(0.017, 16, 12);

function makeBunny(name, fur, earIn) {
  const g = new T.Group();
  g.name = name;

  const body = new T.Mesh(gBody, fur);
  body.name = name + '_body';
  body.scale.set(1, 1.15, 0.9);
  body.position.set(0, 0.045 * 1.15, 0);
  body.castShadow = true;
  g.add(body);

  const head = new T.Mesh(gHead, fur);
  head.name = name + '_head';
  head.position.set(0, 0.115, 0.012);
  head.castShadow = true;
  g.add(head);

  const muzzle = new T.Mesh(gMuzzle, fur);
  muzzle.name = name + '_muzzle';
  muzzle.scale.set(1, 0.8, 0.9);
  muzzle.position.set(0, 0.104, 0.036);
  muzzle.castShadow = true;
  g.add(muzzle);

  const nose = new T.Mesh(gNose, matNose);
  nose.name = name + '_nose';
  nose.position.set(0, 0.11, 0.048);
  g.add(nose);

  [-1, 1].forEach((side) => {
    const eye = new T.Mesh(gEye, matEye);
    eye.name = name + '_eye_' + (side < 0 ? 'l' : 'r');
    eye.position.set(side * 0.014, 0.122, 0.034);
    g.add(eye);

    const ear = new T.Mesh(gEar, fur);
    ear.name = name + '_ear_' + (side < 0 ? 'l' : 'r');
    ear.position.set(side * 0.024, 0.163, -0.006);
    ear.rotation.z = side * 0.32;
    ear.rotation.x = -0.12;
    ear.castShadow = true;
    g.add(ear);

    const earInner = new T.Mesh(gEarIn, earIn);
    earInner.name = name + '_ear_inner_' + (side < 0 ? 'l' : 'r');
    earInner.scale.set(0.5, 0.92, 0.4);
    earInner.position.set(side * 0.026, 0.16, 0.004);
    earInner.rotation.z = side * 0.32;
    earInner.rotation.x = -0.1;
    g.add(earInner);

    const paw = new T.Mesh(gPaw, fur);
    paw.name = name + '_paw_' + (side < 0 ? 'l' : 'r');
    // inner paw (side === 1 arm) reaches forward to hold hands
    if (side === 1) {
      paw.position.set(0.028, 0.07, 0.05);
    } else {
      paw.position.set(-0.036, 0.062, 0.03);
    }
    paw.castShadow = true;
    g.add(paw);

    const foot = new T.Mesh(gFoot, fur);
    foot.name = name + '_foot_' + (side < 0 ? 'l' : 'r');
    foot.scale.set(1, 0.5, 1.5);
    foot.position.set(side * 0.03, 0.012, 0.02);
    foot.castShadow = true;
    g.add(foot);
  });

  const tail = new T.Mesh(gTail, matTail);
  tail.name = name + '_tail';
  tail.position.set(0, 0.05, -0.05);
  tail.castShadow = true;
  g.add(tail);

  return g;
}

// ---------- heart shape ----------
function heartGeometry(size, depth) {
  const s = new T.Shape();
  s.moveTo(0, 0.35);
  s.bezierCurveTo(0, 0.35, -0.5, -0.1, -1, 0.35);
  s.bezierCurveTo(-1.6, 0.85, -0.9, 1.4, 0, 1.9);
  s.bezierCurveTo(0.9, 1.4, 1.6, 0.85, 1, 0.35);
  s.bezierCurveTo(0.5, -0.1, 0, 0.35, 0, 0.35);
  const geo = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 2, curveSegments: 16 });
  geo.center();
  geo.scale(size, size, size);
  return geo;
}

function makeHeart(size, depth, mat, name) {
  const geo = heartGeometry(size, depth);
  const m = new T.Mesh(geo, mat);
  m.name = name;
  m.castShadow = true;
  return m;
}

// ---------- pixel-block word ----------
const FONT = {
  H: ['10001','10001','10001','11111','10001','10001','10001'],
  O: ['01110','10001','10001','10001','10001','10001','01110'],
  N: ['10001','11001','10101','10101','10011','10001','10001'],
  E: ['11111','10000','10000','11110','10000','10000','11111'],
  Y: ['10001','10001','01010','00100','00100','00100','00100'],
  B: ['11110','10001','10001','11110','10001','10001','11110'],
  U: ['10001','10001','10001','10001','10001','10001','01110'],
};

function makeWord(word, cell, boxSize, mat) {
  const group = new T.Group();
  group.name = 'text_honey_bunny';
  const geo = new T.BoxGeometry(boxSize, boxSize, boxSize);
  let cursor = 0;
  const letterSpacing = cell * 6;
  const spaceWidth = cell * 3;
  let totalWidth = 0;
  const chars = word.split('');
  chars.forEach((ch) => { totalWidth += ch === ' ' ? spaceWidth : letterSpacing; });

  cursor = -totalWidth / 2;
  chars.forEach((ch, ci) => {
    if (ch === ' ') { cursor += spaceWidth; return; }
    const pattern = FONT[ch];
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (pattern[row][col] === '1') {
          const px = new T.Mesh(geo, mat);
          px.name = 'letter_' + ch + '_' + ci + '_' + row + '_' + col;
          px.position.set(cursor + col * cell, (6 - row) * cell, 0);
          px.castShadow = true;
          group.add(px);
        }
      }
    }
    cursor += letterSpacing;
  });
  // center vertically around its own mid-height
  group.position.y -= 3 * cell;
  return group;
}

// ---------- assemble scene ----------
const root = new T.Group();
root.name = 'honey_bunny_scene';

const milo = makeBunny('milo', matCream, matEarCream);
milo.position.set(-0.075, 0, 0);
milo.rotation.y = 0.55;
root.add(milo);

const rosie = makeBunny('rosie', matBlush, matEarBlush);
rosie.position.set(0.075, 0, 0);
rosie.rotation.y = -0.55;
root.add(rosie);

// scattered hearts around the bunnies
const heartSpecs = [
  { size: 0.02,  depth: 0.5, mat: matHeart,  pos: [0, 0.085, 0.075],  rot: [0, 0, 0] },
  { size: 0.014, depth: 0.5, mat: matHeart2, pos: [-0.13, 0.16, 0.03], rot: [0, 0.1, 0.15] },
  { size: 0.016, depth: 0.5, mat: matHeart,  pos: [0.14, 0.15, 0.0], rot: [0, -0.1, -0.1] },
  { size: 0.012, depth: 0.5, mat: matHeart2, pos: [-0.1, 0.06, 0.12],  rot: [0.05, 0.1, 0.2] },
  { size: 0.012, depth: 0.5, mat: matHeart,  pos: [0.11, 0.05, 0.12], rot: [0.05, -0.1, -0.2] },
  { size: 0.01,  depth: 0.5, mat: matHeart2, pos: [0, 0.2, 0.04],   rot: [0.1, 0, 0] },
  { size: 0.017, depth: 0.5, mat: matHeart,  pos: [-0.17, 0.09, -0.02], rot: [0, 0.15, 0.1] },
  { size: 0.013, depth: 0.5, mat: matHeart2, pos: [0.17, 0.1, -0.03], rot: [0, -0.15, -0.1] },
];
heartSpecs.forEach((h, i) => {
  const heart = makeHeart(h.size, h.depth, h.mat, 'heart_' + i);
  heart.position.set(...h.pos);
  heart.rotation.set(...h.rot);
  root.add(heart);
});

const word = makeWord('HONEY BUNNY', 0.0075, 0.0062, matGold);
word.position.set(0, 0.235, 0.02);
root.add(word);

root.updateMatrixWorld(true);
stage.setObject(root);
