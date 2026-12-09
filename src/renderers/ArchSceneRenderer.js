import * as THREE from 'three';
import { ARCH_PALETTE, getArchCameraConfig } from '../models/scenePresets';
import { createWhiteBirthdayDuck3D, updateDuckWalkAnimation } from '../utils/duck3d';

function createWoodFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#784b20';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 16; i++) {
    const x = i * 16;
    ctx.fillStyle = i % 3 === 0 ? '#8c5828' : i % 2 === 0 ? '#70441c' : '#7f4e22';
    ctx.fillRect(x, 0, 15, 256);
    ctx.fillStyle = 'rgba(42, 22, 6, 0.35)';
    ctx.fillRect(x + 15, 0, 1, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCurtainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  for (let x = 0; x < 256; x++) {
    const wave = Math.sin((x / 256) * Math.PI * 24) * 0.5 + 0.5;
    const r = Math.floor(96 + wave * 92);
    const g = Math.floor(66 + wave * 70);
    const b = Math.floor(18 + wave * 26);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(x, 0, 1, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createButterfly3D(goldMat, crystalMat, wingGeo, bodyGeo) {
  const group = new THREE.Group();
  const rightWing = new THREE.Mesh(wingGeo, goldMat);
  const leftWing = new THREE.Mesh(wingGeo, crystalMat);
  leftWing.scale.x = -1;
  rightWing.rotation.y = -0.35;
  leftWing.rotation.y = 0.35;
  const body = new THREE.Mesh(bodyGeo, goldMat);
  group.add(body, rightWing, leftWing);
  return { group, rightWing, leftWing };
}

function createGiftBox3D(boxColor, ribbonColor, size = [0.72, 0.62, 0.72]) {
  const [w, h, d] = size;
  const gift = new THREE.Group();
  const boxMat = new THREE.MeshStandardMaterial({ color: boxColor, roughness: 0.38, metalness: 0.15 });
  const ribMat = new THREE.MeshStandardMaterial({ color: ribbonColor, roughness: 0.22, metalness: 0.75 });

  const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMat);
  box.position.y = h / 2;
  gift.add(box);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(w * 1.07, h * 0.18, d * 1.07), boxMat);
  lid.position.y = h + h * 0.05;
  gift.add(lid);

  const rib1 = new THREE.Mesh(new THREE.BoxGeometry(w * 1.09, h * 1.12, d * 0.16), ribMat);
  rib1.position.y = h * 0.54;
  gift.add(rib1);

  const rib2 = new THREE.Mesh(new THREE.BoxGeometry(w * 0.16, h * 1.12, d * 1.09), ribMat);
  rib2.position.y = h * 0.54;
  gift.add(rib2);

  const loopGeo = new THREE.TorusGeometry(0.11, 0.032, 8, 16);
  [-0.14, 0.14].forEach((offset, i) => {
    const loop = new THREE.Mesh(loopGeo, ribMat);
    loop.position.set(offset, h + h * 0.18, 0);
    loop.rotation.y = i === 0 ? 0.35 : -0.35;
    loop.rotation.x = 0.5;
    gift.add(loop);
  });

  return gift;
}

function createMarqueeDigit21() {
  const marqueeGroup = new THREE.Group();
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xfbf7f0, roughness: 0.42, metalness: 0.05 });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e7,
    emissive: 0xffd275,
    emissiveIntensity: 2.2,
    roughness: 0.15,
  });
  const bulbGeo = new THREE.SphereGeometry(0.068, 10, 10);
  const extrudeSettings = { depth: 0.36, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 };

  const shape2 = new THREE.Shape();
  shape2.moveTo(-0.56, 0);
  shape2.lineTo(0.56, 0);
  shape2.lineTo(0.56, 0.36);
  shape2.lineTo(-0.08, 0.36);
  shape2.lineTo(0.55, 1.24);
  shape2.lineTo(0.55, 1.98);
  shape2.lineTo(0.26, 2.32);
  shape2.lineTo(-0.26, 2.32);
  shape2.lineTo(-0.56, 1.98);
  shape2.lineTo(-0.56, 1.56);
  shape2.lineTo(-0.2, 1.56);
  shape2.lineTo(-0.2, 1.85);
  shape2.lineTo(-0.08, 1.96);
  shape2.lineTo(0.1, 1.96);
  shape2.lineTo(0.2, 1.84);
  shape2.lineTo(0.2, 1.32);
  shape2.lineTo(-0.56, 0.36);
  shape2.closePath();

  const digit2Group = new THREE.Group();
  const mesh2 = new THREE.Mesh(new THREE.ExtrudeGeometry(shape2, extrudeSettings), frameMat);
  mesh2.castShadow = true;
  digit2Group.add(mesh2);

  const base2 = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.07, 0.72), frameMat);
  base2.position.set(0, 0.035, 0.18);
  digit2Group.add(base2);

  [
    [-0.38, 1.74], [-0.36, 1.98], [-0.14, 2.14], [0.16, 2.14], [0.38, 1.96],
    [0.38, 1.62], [0.36, 1.32], [0.18, 1.04], [0.0, 0.78], [-0.18, 0.52],
    [-0.38, 0.18], [-0.12, 0.18], [0.14, 0.18], [0.38, 0.18],
  ].forEach(([bx, by]) => {
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(bx, by, 0.41);
    digit2Group.add(bulb);
  });
  digit2Group.position.set(1.55, 0, 0.65);
  digit2Group.rotation.y = -0.25;
  marqueeGroup.add(digit2Group);

  const shape1 = new THREE.Shape();
  shape1.moveTo(-0.44, 0);
  shape1.lineTo(0.44, 0);
  shape1.lineTo(0.44, 0.34);
  shape1.lineTo(0.19, 0.34);
  shape1.lineTo(0.19, 2.32);
  shape1.lineTo(-0.12, 2.32);
  shape1.lineTo(-0.52, 1.92);
  shape1.lineTo(-0.32, 1.68);
  shape1.lineTo(-0.17, 1.84);
  shape1.lineTo(-0.17, 0.34);
  shape1.lineTo(-0.44, 0.34);
  shape1.closePath();

  const digit1Group = new THREE.Group();
  const mesh1 = new THREE.Mesh(new THREE.ExtrudeGeometry(shape1, extrudeSettings), frameMat);
  mesh1.castShadow = true;
  digit1Group.add(mesh1);

  const base1 = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.07, 0.72), frameMat);
  base1.position.set(0, 0.035, 0.18);
  digit1Group.add(base1);

  [
    [-0.36, 1.88], [-0.14, 2.08], [0.02, 2.15],
    [0.02, 1.84], [0.02, 1.52], [0.02, 1.2], [0.02, 0.88], [0.02, 0.56],
    [-0.26, 0.17], [0.02, 0.17], [0.28, 0.17],
  ].forEach(([bx, by]) => {
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(bx, by, 0.41);
    digit1Group.add(bulb);
  });
  digit1Group.position.set(2.8, 0, 0.92);
  digit1Group.rotation.y = -0.3;
  marqueeGroup.add(digit1Group);

  return marqueeGroup;
}

export function createArchSceneRenderer(container, { onPopperBlast } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x181006);
  scene.fog = new THREE.FogExp2(0x1f1409, 0.019);

  let w = container.clientWidth || window.innerWidth;
  let h = Math.max(1, container.clientHeight || window.innerHeight);
  let camBase = getArchCameraConfig(w, h);
  const isMobile = w < 768;

  const camera = new THREE.PerspectiveCamera(camBase.fov, w / h, 0.1, 80);
  camera.position.set(0.1, camBase.y, camBase.z);
  camera.lookAt(camBase.lookX, camBase.lookY, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: 'high-performance' });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5));
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffe7ba, 0x3b2310, 1.05));

  const mainSpot = new THREE.SpotLight(0xffe3a8, 46, 30, Math.PI * 0.42, 0.45, 1.1);
  mainSpot.position.set(1.0, 9.6, 8.6);
  mainSpot.castShadow = true;
  mainSpot.shadow.mapSize.set(512, 512);
  scene.add(mainSpot);

  const duckFrontLight = new THREE.DirectionalLight(0xffffff, 1.15);
  duckFrontLight.position.set(0, 4.2, 9.5);
  scene.add(duckFrontLight);

  const archGlowLight = new THREE.PointLight(0xffcb77, 16, 16);
  archGlowLight.position.set(-0.4, 4.2, -0.4);
  scene.add(archGlowLight);

  const marqueeGlowLight = new THREE.PointLight(0xffd584, 14, 12);
  marqueeGlowLight.position.set(2.2, 1.4, 2.2);
  scene.add(marqueeGlowLight);

  const woodTex = createWoodFloorTexture();
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(46, 34),
    new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.34, metalness: 0.08 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const stageZ = -1.25;
  const backCurtain = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 16),
    new THREE.MeshStandardMaterial({ map: createCurtainTexture(), roughness: 0.55, metalness: 0.25 })
  );
  backCurtain.position.set(0, 6.2, stageZ - 1.9);
  scene.add(backCurtain);

  // Shimmering gold tinsel fringe inside the arch
  const tinselMat = new THREE.MeshStandardMaterial({
    color: 0xffcf56,
    metalness: 0.88,
    roughness: 0.18,
    side: THREE.DoubleSide,
  });
  const tinselGeo = new THREE.PlaneGeometry(0.068, 5.8);
  const tinselStrips = [];
  const ringCenterX = -0.35;
  const ringCenterY = 3.45;
  const ringRadius = 2.85;

  for (let i = 0; i < 84; i++) {
    const offsetX = -2.55 + (i / 83) * 5.1;
    const maxHalfH = Math.sqrt(Math.max(0.4, ringRadius * ringRadius - offsetX * offsetX));
    const strip = new THREE.Mesh(tinselGeo, tinselMat);
    strip.scale.y = Math.min(5.5, maxHalfH * 1.95) / 5.8;
    strip.position.set(ringCenterX + offsetX, ringCenterY, stageZ - 0.55 + (i % 3) * 0.03);
    scene.add(strip);
    tinselStrips.push({ mesh: strip, phase: i * 0.35 });
  }

  // Hanging fairy light garlands
  const fairyLights = [];
  const fairyBulbMat = new THREE.MeshBasicMaterial({ color: 0xfff5c0 });
  const wireMat = new THREE.MeshBasicMaterial({ color: 0xffe099, transparent: true, opacity: 0.5 });
  const fairyBulbGeo = new THREE.SphereGeometry(0.065, 8, 8);

  [-1, 1].forEach((dir) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.5 * dir, 7.0, stageZ - 0.8),
      new THREE.Vector3(-4.2 * dir, 5.7, stageZ - 0.6),
      new THREE.Vector3(0, 6.3, stageZ - 0.5),
    ]);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.014, 5, false), wireMat));

    for (let b = 0; b <= 12; b++) {
      const pt = curve.getPoint(b / 12);
      const bulb = new THREE.Mesh(fairyBulbGeo, fairyBulbMat);
      bulb.position.copy(pt);
      bulb.position.y -= 0.05;
      scene.add(bulb);
      fairyLights.push({ mesh: bulb, phase: b * 0.6 + dir });
    }
  });

  // Fast single-pass MeshStandardMaterial balloon garland (zero expensive transmission pass!)
  const archGroup = new THREE.Group();
  archGroup.position.z = stageZ;

  const matChromeGold = new THREE.MeshStandardMaterial({ color: ARCH_PALETTE.chromeGold, metalness: 0.84, roughness: 0.16 });
  const matCopper = new THREE.MeshStandardMaterial({ color: ARCH_PALETTE.copper, metalness: 0.86, roughness: 0.18 });
  const matPeach = new THREE.MeshStandardMaterial({ color: ARCH_PALETTE.peach, roughness: 0.3, metalness: 0.12 });
  const matCream = new THREE.MeshStandardMaterial({ color: ARCH_PALETTE.cream, roughness: 0.28, metalness: 0.14 });
  const matRoseGold = new THREE.MeshStandardMaterial({ color: ARCH_PALETTE.roseGold, metalness: 0.65, roughness: 0.22 });
  const matPearl = new THREE.MeshStandardMaterial({
    color: ARCH_PALETTE.pearl,
    transparent: true,
    opacity: 0.65,
    roughness: 0.15,
    metalness: 0.25,
  });

  const balloonMaterials = [matChromeGold, matCopper, matPeach, matChromeGold, matCream, matRoseGold, matPeach, matPearl];
  const sphereGeo = new THREE.SphereGeometry(1, 18, 14);

  for (let i = 0; i < 142; i++) {
    const t = (i / 142) * Math.PI * 2;
    const radialOffset = ((i * 37) % 100) / 100 - 0.5;
    const r = ringRadius + radialOffset * 0.62;
    const bx = ringCenterX + Math.cos(t) * r;
    const by = ringCenterY + Math.sin(t) * r;
    if (by < 0.26) continue;

    const size = 0.21 + (((i * 53) % 100) / 100) * 0.25;
    const bz = (((i * 71) % 100) / 100 - 0.5) * 0.7;

    const balloon = new THREE.Mesh(sphereGeo, balloonMaterials[i % balloonMaterials.length]);
    balloon.scale.set(size, size * 1.08, size);
    balloon.position.set(bx, by, bz);
    archGroup.add(balloon);
  }

  [
    { cx: -4.2, cy: 4.8, count: 12 },
    { cx: 3.9, cy: 4.6, count: 12 },
    { cx: 3.8, cy: 1.1, count: 9 },
  ].forEach((cluster, cIdx) => {
    for (let i = 0; i < cluster.count; i++) {
      const b = new THREE.Mesh(sphereGeo, balloonMaterials[(i + cIdx) % balloonMaterials.length]);
      const s = 0.22 + (i % 4) * 0.06;
      b.scale.set(s, s * 1.08, s);
      b.position.set(cluster.cx + Math.sin(i * 1.9) * 0.75, cluster.cy + Math.cos(i * 1.3) * 0.75, ((i % 3) - 1) * 0.35);
      archGroup.add(b);
    }
  });

  [
    { x: ringCenterX - 2.2, y: ringCenterY + 2.2, z: 0.4, s: 0.56, mat: matChromeGold },
    { x: ringCenterX + 2.2, y: ringCenterY + 2.15, z: 0.38, s: 0.54, mat: matCopper },
    { x: ringCenterX - 1.65, y: ringCenterY - 2.0, z: 0.42, s: 0.5, mat: matChromeGold },
    { x: ringCenterX + 2.6, y: ringCenterY - 0.2, z: 0.4, s: 0.46, mat: matRoseGold },
  ].forEach((orb) => {
    const m = new THREE.Mesh(sphereGeo, orb.mat);
    m.scale.setScalar(orb.s);
    m.position.set(orb.x, orb.y, orb.z);
    archGroup.add(m);
  });

  const plinthBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 2.35, 1.15),
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.15 })
  );
  plinthBox.position.set(-3.8, 1.17, 1.3);
  archGroup.add(plinthBox);

  for (let i = 0; i < 10; i++) {
    const innerBalloon = new THREE.Mesh(sphereGeo, balloonMaterials[i % 6]);
    innerBalloon.scale.setScalar(0.26 + (i % 3) * 0.05);
    innerBalloon.position.set(-3.8 + (i % 2 === 0 ? -1 : 1) * 0.22, 0.34 + Math.floor(i / 2) * 0.38, 1.3);
    archGroup.add(innerBalloon);
  }

  scene.add(archGroup);

  [
    { pos: [-2.45, 0, 0.85], rotY: 0.35, box: 0xf7e1b5, rib: 0xd4a03a, size: [0.85, 0.7, 0.85] },
    { pos: [-1.75, 0, 1.35], rotY: -0.25, box: 0xd97742, rib: 0xffd166, size: [0.58, 0.5, 0.58] },
    { pos: [-2.55, 0.72, 0.85], rotY: 0.15, box: 0xffd6cc, rib: 0xc97b38, size: [0.52, 0.42, 0.52] },
    { pos: [3.65, 0, 0.2], rotY: -0.45, box: 0xf7e1b5, rib: 0xe68a5c, size: [0.72, 0.6, 0.72] },
  ].forEach((g) => {
    const box = createGiftBox3D(g.box, g.rib, g.size);
    box.position.set(...g.pos);
    box.rotation.y = g.rotY;
    scene.add(box);
  });

  // 6 Fluttering 3D Butterflies (shared geometries)
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.bezierCurveTo(0.18, 0.28, 0.42, 0.24, 0.34, 0.04);
  wingShape.bezierCurveTo(0.32, -0.06, 0.22, -0.1, 0.16, -0.04);
  wingShape.bezierCurveTo(0.28, -0.16, 0.22, -0.32, 0.04, -0.22);
  wingShape.lineTo(0, 0);
  const bfWingGeo = new THREE.ShapeGeometry(wingShape);
  const bfBodyGeo = new THREE.CylinderGeometry(0.018, 0.015, 0.24, 6);
  const bfGoldMat = new THREE.MeshStandardMaterial({ color: 0xffd166, metalness: 0.88, roughness: 0.18, side: THREE.DoubleSide });
  const bfCrystalMat = new THREE.MeshStandardMaterial({ color: 0xfff3c4, metalness: 0.72, roughness: 0.2, side: THREE.DoubleSide });

  const butterflies = [
    { x: ringCenterX - 2.0, y: ringCenterY + 1.45, z: stageZ + 0.65, rotZ: 0.35, s: 1.25 },
    { x: ringCenterX + 0.65, y: ringCenterY + 2.55, z: stageZ + 0.62, rotZ: -0.25, s: 1.35 },
    { x: ringCenterX + 2.55, y: ringCenterY + 0.85, z: stageZ + 0.58, rotZ: -0.4, s: 1.15 },
    { x: ringCenterX - 2.55, y: ringCenterY - 0.35, z: stageZ + 0.62, rotZ: 0.48, s: 1.1 },
    { x: ringCenterX - 0.85, y: ringCenterY + 2.65, z: stageZ + 0.64, rotZ: 0.18, s: 1.15 },
    { x: ringCenterX + 2.1, y: ringCenterY + 1.95, z: stageZ + 0.62, rotZ: -0.32, s: 1.2 },
  ].map((cfg, idx) => {
    const bf = createButterfly3D(bfGoldMat, bfCrystalMat, bfWingGeo, bfBodyGeo);
    bf.group.position.set(cfg.x, cfg.y, cfg.z);
    bf.group.rotation.z = cfg.rotZ;
    bf.group.scale.setScalar(cfg.s);
    scene.add(bf.group);
    return { ...bf, phase: idx * 1.1 };
  });

  scene.add(createMarqueeDigit21());

  const duckRig = createWhiteBirthdayDuck3D({
    capColor: 0xd97706,
    capBandColor: 0xff4d8d,
    capGoldColor: 0xfff3b0,
  });
  duckRig.root.scale.setScalar(0.84);
  duckRig.root.position.set(-0.25, 0.02, 2.75);
  duckRig.root.rotation.y = -Math.PI / 2;
  scene.add(duckRig.root);

  const contactShadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 24),
    new THREE.MeshBasicMaterial({ color: 0x1a0d04, transparent: true, opacity: 0.32 })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.set(-0.25, 0.015, 2.75);
  scene.add(contactShadow);

  // Shared confetti materials for zero-GC popper blasts
  const popperParticles = [];
  const confettiGeo = new THREE.BoxGeometry(0.14, 0.08, 0.018);
  const popperMats = ARCH_PALETTE.popperColors.map(
    (color) => new THREE.MeshBasicMaterial({ color })
  );

  function firePartyPoppers() {
    if (onPopperBlast) onPopperBlast();
    const origins = [
      { x: -4.4, y: 0.35, z: 4.5, dirX: 1.0 },
      { x: 4.4, y: 0.35, z: 4.5, dirX: -1.0 },
    ];

    origins.forEach((origin) => {
      for (let i = 0; i < 110; i++) {
        const piece = new THREE.Mesh(confettiGeo, popperMats[i % popperMats.length]);
        piece.position.set(origin.x, origin.y, origin.z);
        if (i % 4 === 0) piece.scale.set(1.8, 0.6, 1);
        scene.add(piece);

        const speed = 4.5 + Math.random() * 7.2;
        const spreadAngle = (Math.random() - 0.35) * 0.95;
        popperParticles.push({
          mesh: piece,
          vel: new THREE.Vector3(origin.dirX * (2.6 + Math.random() * 4.6) + spreadAngle, speed, -1.2 - Math.random() * 3.8),
          rotVel: new THREE.Vector3((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14),
          life: 4.0 + Math.random() * 1.2,
        });
      }
    });
  }

  firePartyPoppers();

  const dustGeo = new THREE.SphereGeometry(0.036, 6, 6);
  const dustMat = new THREE.MeshBasicMaterial({ color: 0xffe69c });
  const dustMotes = Array.from({ length: 42 }, () => {
    const m = new THREE.Mesh(dustGeo, dustMat);
    const base = new THREE.Vector3((Math.random() - 0.5) * 13, 0.4 + Math.random() * 6.5, -1.0 + Math.random() * 5.5);
    m.position.copy(base);
    scene.add(m);
    return { mesh: m, base, phase: Math.random() * Math.PI * 2 };
  });

  const mouse = { x: 0, y: 0 };
  function onPointerMove(e) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }
  window.addEventListener('pointermove', onPointerMove);

  function onResize() {
    w = container.clientWidth || window.innerWidth;
    h = Math.max(1, container.clientHeight || window.innerHeight);
    camBase = getArchCameraConfig(w, h);
    camera.fov = camBase.fov;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', onResize);

  let animId = 0;
  let paused = false;
  let lastTime = performance.now();
  let walkPhase = 0;
  let blinkTimer = 2.4;
  let blinkAmount = 0;

  function loop(now) {
    if (paused) return;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const time = now / 1000;

    walkPhase += 6.8 * dt;
    woodTex.offset.y = (woodTex.offset.y + dt * 0.24) % 1;

    blinkTimer -= dt;
    if (blinkTimer <= 0) {
      blinkAmount = 1;
      blinkTimer = 2.2 + Math.random() * 2.5;
    }
    blinkAmount = Math.max(0, blinkAmount - dt * 8);

    updateDuckWalkAnimation(duckRig, {
      walkPhase,
      time,
      baseX: -0.25,
      eyeScaleY: blinkAmount > 0.5 ? 0.15 : 1.0,
    });

    tinselStrips.forEach((s) => {
      s.mesh.rotation.y = Math.sin(time * 1.8 + s.phase) * 0.35;
    });

    fairyLights.forEach((fl) => {
      fl.mesh.scale.setScalar(0.8 + 0.35 * Math.sin(time * 3.0 + fl.phase));
    });

    butterflies.forEach((bf) => {
      const flap = Math.sin(time * 4.2 + bf.phase) * 0.35;
      bf.rightWing.rotation.y = -0.35 + flap;
      bf.leftWing.rotation.y = 0.35 - flap;
    });

    dustMotes.forEach((d) => {
      d.mesh.position.y = d.base.y + Math.sin(time * 0.9 + d.phase) * 0.28;
    });

    for (let i = popperParticles.length - 1; i >= 0; i--) {
      const p = popperParticles[i];
      p.vel.y -= 7.2 * dt;
      p.vel.x *= 0.992;
      p.vel.z *= 0.992;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      if (p.mesh.position.y < 0.04) {
        p.mesh.position.y = 0.04;
        p.vel.set(0, 0, 0);
        p.rotVel.set(0, 0, 0);
      }
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        popperParticles.splice(i, 1);
      }
    }

    const targetX = 0.1 + mouse.x * 0.45;
    const targetY = camBase.y + mouse.y * 0.22;
    camera.position.x += (targetX - camera.position.x) * 0.05;
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.z += (camBase.z - camera.position.z) * 0.08;
    camera.lookAt(camBase.lookX, camBase.lookY, 0);

    renderer.render(scene, camera);
    animId = requestAnimationFrame(loop);
  }

  animId = requestAnimationFrame(loop);

  return {
    triggerPopper: firePartyPoppers,
    pause() {
      if (paused) return;
      paused = true;
      cancelAnimationFrame(animId);
    },
    resume() {
      if (!paused) return;
      paused = false;
      lastTime = performance.now();
      animId = requestAnimationFrame(loop);
    },
    dispose() {
      paused = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
