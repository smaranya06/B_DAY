import * as THREE from 'three';
import { GATE_PALETTE, getGateCameraConfig } from '../models/scenePresets';
import { createWhiteBirthdayDuck3D, updateDuckWalkAnimation } from '../utils/duck3d';

function createSkyTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#0f0c29');
  grad.addColorStop(0.38, '#241752');
  grad.addColorStop(0.68, '#53276b');
  grad.addColorStop(0.88, '#a33c6d');
  grad.addColorStop(1.0, '#f38170');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBalloonMesh(color, sphereGeo, coneGeo, stringGeo, stringMat) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.22, metalness: 0.18 });
  const bulb = new THREE.Mesh(sphereGeo, mat);
  bulb.scale.set(0.46, 0.58, 0.46);
  group.add(bulb);

  const knot = new THREE.Mesh(coneGeo, mat);
  knot.position.y = -0.6;
  group.add(knot);

  group.add(new THREE.Mesh(stringGeo, stringMat));
  return group;
}

export function createDuckSceneRenderer(container) {
  const scene = new THREE.Scene();
  scene.background = createSkyTexture();
  scene.fog = new THREE.FogExp2(0x3b1d5e, 0.022);

  let w = container.clientWidth || window.innerWidth;
  let h = Math.max(1, container.clientHeight || window.innerHeight);
  let camBase = getGateCameraConfig(w, h);
  const isMobile = w < 768;

  const camera = new THREE.PerspectiveCamera(camBase.fov, w / h, 0.1, 80);
  camera.position.set(0, camBase.y, camBase.z);
  camera.lookAt(0, 2.1, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: !isMobile, powerPreference: 'high-performance' });
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.5));
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xc4b5fd, 0x1b4332, 1.0));

  const frontKeyLight = new THREE.DirectionalLight(0xfff1d6, 1.45);
  frontKeyLight.position.set(2.5, 6.5, 9);
  frontKeyLight.castShadow = true;
  frontKeyLight.shadow.mapSize.set(512, 512);
  scene.add(frontKeyLight);

  const rimPink = new THREE.DirectionalLight(0xff6b9d, 0.9);
  rimPink.position.set(-7, 5, -5);
  scene.add(rimPink);

  const rimCyan = new THREE.DirectionalLight(0x38bdf8, 0.6);
  rimCyan.position.set(7, 4, -5);
  scene.add(rimCyan);

  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(40, 48),
    new THREE.MeshStandardMaterial({ color: 0x1e4d3b, roughness: 0.85 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const pathway = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.08, 40),
    new THREE.MeshStandardMaterial({ color: 0x3b2d54, roughness: 0.78 })
  );
  pathway.position.set(0, 0.01, -4);
  pathway.receiveShadow = true;
  scene.add(pathway);

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xffd166,
    emissive: 0xff9f1c,
    emissiveIntensity: 0.25,
    roughness: 0.5,
  });
  const petalMat = new THREE.MeshStandardMaterial({
    color: 0xfbcfe8,
    emissive: 0xff4d8d,
    emissiveIntensity: 0.18,
    roughness: 0.45,
  });

  const scrollProps = [];
  const markerGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.05, 10);
  for (let i = 0; i < 14; i++) {
    const marker = new THREE.Mesh(markerGeo, stoneMat);
    marker.position.set(i % 2 === 0 ? -1.45 : 1.45, 0.04, -18 + i * 2.3);
    scene.add(marker);
    scrollProps.push(marker);
  }

  const centerGeo = new THREE.SphereGeometry(0.09, 8, 8);
  const petalGeo = new THREE.SphereGeometry(0.075, 8, 8);
  for (let i = 0; i < 16; i++) {
    const flower = new THREE.Group();
    const center = new THREE.Mesh(centerGeo, stoneMat);
    center.position.y = 0.08;
    flower.add(center);
    for (let p = 0; p < 5; p++) {
      const ang = (p / 5) * Math.PI * 2;
      const petal = new THREE.Mesh(petalGeo, petalMat);
      petal.position.set(Math.cos(ang) * 0.13, 0.07, Math.sin(ang) * 0.13);
      flower.add(petal);
    }
    const side = i % 2 === 0 ? -1 : 1;
    flower.position.set(side * (2.3 + Math.random() * 6), 0.02, -20 + i * 2.1);
    scene.add(flower);
    scrollProps.push(flower);
  }

  const hillMat = new THREE.MeshStandardMaterial({ color: 0x16382d, roughness: 0.9 });
  [
    { x: -8.5, y: -1.4, z: -13, r: 5.0 },
    { x: 0, y: -1.8, z: -16, r: 6.2 },
    { x: 8.5, y: -1.3, z: -12, r: 4.8 },
  ].forEach((cfg) => {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(cfg.r, 20, 16), hillMat);
    hill.position.set(cfg.x, cfg.y, cfg.z);
    hill.scale.set(1.5, 0.72, 1.0);
    scene.add(hill);
  });

  const starGeo = new THREE.SphereGeometry(0.045, 6, 6);
  const starMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });
  const stars = Array.from({ length: 32 }, () => {
    const s = new THREE.Mesh(starGeo, starMat);
    s.position.set((Math.random() - 0.5) * 24, 3.5 + Math.random() * 8, -10 - Math.random() * 10);
    scene.add(s);
    return { mesh: s, phase: Math.random() * Math.PI * 2, speed: 1.5 + Math.random() * 2.2 };
  });

  const sphereGeo = new THREE.SphereGeometry(1, 20, 16);
  const coneGeo = new THREE.ConeGeometry(0.075, 0.14, 8);
  const stringGeo = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.62, 0),
      new THREE.Vector3(0.05, -1.2, 0.04),
      new THREE.Vector3(-0.05, -1.8, -0.04),
      new THREE.Vector3(0.02, -2.4, 0),
    ]),
    10,
    0.012,
    5,
    false
  );
  const stringMat = new THREE.MeshBasicMaterial({ color: 0xe9d5ff, transparent: true, opacity: 0.65 });

  const balloons = Array.from({ length: 10 }, (_, idx) => {
    const b = createBalloonMesh(
      GATE_PALETTE.balloonColors[idx % GATE_PALETTE.balloonColors.length],
      sphereGeo,
      coneGeo,
      stringGeo,
      stringMat
    );
    const sideX = idx % 2 === 0 ? -1 : 1;
    b.position.set(sideX * (2.8 + Math.random() * 6.0), Math.random() * 9 - 1, -2.5 - Math.random() * 7);
    b.scale.setScalar(0.72 + Math.random() * 0.3);
    scene.add(b);
    return { mesh: b, speedY: 0.45 + Math.random() * 0.4, phase: Math.random() * Math.PI * 2 };
  });

  const duckRig = createWhiteBirthdayDuck3D();
  duckRig.root.position.set(0, 0.02, 2.0);
  duckRig.root.rotation.y = -Math.PI / 2;
  scene.add(duckRig.root);

  // Lightweight ground contact shadow (always crisp even when shadowMap is off on mobile)
  const contactShadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.05, 24),
    new THREE.MeshBasicMaterial({ color: 0x10081c, transparent: true, opacity: 0.28 })
  );
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.position.set(0, 0.055, 2.0);
  scene.add(contactShadow);

  const confettiGeo = new THREE.BoxGeometry(0.13, 0.075, 0.02);
  const burstParticles = [];

  let currentMood = 'walking';
  let moodTimer = 0;
  let hopY = 0;
  let hopVel = 0;
  let walkPhase = 0;
  let blinkTimer = 2.6;
  let blinkAmount = 0;
  let animId = 0;
  let lastTime = performance.now();

  const mouse = { x: 0, y: 0 };
  function onPointerMove(e) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }
  window.addEventListener('pointermove', onPointerMove);

  function onResize() {
    w = container.clientWidth || window.innerWidth;
    h = Math.max(1, container.clientHeight || window.innerHeight);
    camBase = getGateCameraConfig(w, h);
    camera.fov = camBase.fov;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', onResize);

  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const time = now / 1000;

    if (moodTimer > 0) {
      moodTimer -= dt;
      if (moodTimer <= 0 && currentMood === 'wrong') {
        currentMood = 'walking';
      }
    }

    const isWrong = currentMood === 'wrong' && moodTimer > 0;
    const isCelebrating = currentMood === 'celebrating' && moodTimer > 0;

    if (isCelebrating && hopY === 0 && hopVel === 0) {
      hopVel = 5.0;
    }
    if (hopY > 0 || hopVel > 0) {
      hopY += hopVel * dt;
      hopVel -= 14.5 * dt;
      if (hopY <= 0) {
        hopY = 0;
        hopVel = 0;
      }
    }

    blinkTimer -= dt;
    if (blinkTimer <= 0) {
      blinkAmount = 1;
      blinkTimer = 2.2 + Math.random() * 2.5;
    }
    blinkAmount = Math.max(0, blinkAmount - dt * 8);

    if (!isWrong) {
      walkPhase += (isCelebrating ? 10.5 : 6.6) * dt;
      const groundSpeed = isCelebrating ? 3.0 : 1.95;
      scrollProps.forEach((prop) => {
        prop.position.z -= groundSpeed * dt;
        if (prop.position.z < -20) prop.position.z = 12;
      });
    }

    updateDuckWalkAnimation(duckRig, {
      walkPhase,
      time,
      hopY,
      isWrong,
      isCelebrating,
      eyeScaleY: blinkAmount > 0.5 ? 0.15 : 1.0,
    });

    stars.forEach((s) => {
      s.mesh.scale.setScalar(0.7 + 0.55 * Math.sin(time * s.speed + s.phase));
    });
    balloons.forEach((b) => {
      b.mesh.position.y += b.speedY * dt;
      b.mesh.position.x += Math.sin(time * 1.2 + b.phase) * 0.25 * dt;
      if (b.mesh.position.y > 10.5) b.mesh.position.y = -3.2;
    });

    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.mesh.position.addScaledVector(p.vel, dt);
      p.vel.y -= 9.8 * dt;
      p.mesh.rotation.x += 6 * dt;
      p.mesh.rotation.y += 5 * dt;
      p.life -= dt;
      if (p.life <= 0) {
        scene.remove(p.mesh);
        p.mesh.material.dispose();
        burstParticles.splice(i, 1);
      }
    }

    const targetCamX = mouse.x * 0.55;
    const targetCamY = camBase.y + mouse.y * 0.3 + Math.sin(time * 0.8) * 0.06;
    camera.position.x += (targetCamX - camera.position.x) * 0.05;
    camera.position.y += (targetCamY - camera.position.y) * 0.05;
    camera.position.z += (camBase.z - camera.position.z) * 0.08;
    camera.lookAt(0, 2.1, 0);

    renderer.render(scene, camera);
    animId = requestAnimationFrame(loop);
  }

  animId = requestAnimationFrame(loop);

  return {
    setMood(mood) {
      currentMood = mood;
      if (mood === 'wrong') moodTimer = 2.2;
      else if (mood === 'celebrating') moodTimer = 3.0;
    },
    triggerBurst() {
      for (let i = 0; i < 80; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: GATE_PALETTE.confettiColors[i % GATE_PALETTE.confettiColors.length],
        });
        const piece = new THREE.Mesh(confettiGeo, mat);
        piece.position.set(duckRig.root.position.x, duckRig.root.position.y + 1.9, duckRig.root.position.z);
        scene.add(piece);
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.6 + Math.random() * 5.2;
        burstParticles.push({
          mesh: piece,
          vel: new THREE.Vector3(Math.cos(angle) * speed, 3.8 + Math.random() * 5.0, Math.sin(angle) * speed * 0.6),
          life: 2.4,
        });
      }
    },
    dispose() {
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
