import * as THREE from 'three';

function createSculptedWebbedFoot(material) {
  const foot = new THREE.Group();
  [-0.36, 0, 0.36].forEach((angle, idx) => {
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), material);
    const len = idx === 1 ? 2.2 : 1.95;
    toe.scale.set(len, 0.35, 0.72);
    toe.rotation.y = angle;
    toe.position.set(Math.cos(angle) * 0.16, 0, -Math.sin(angle) * 0.16);
    toe.castShadow = true;
    foot.add(toe);
  });
  const heel = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), material);
  heel.scale.set(1.1, 0.42, 1.0);
  heel.castShadow = true;
  foot.add(heel);
  return foot;
}

export function createWhiteBirthdayDuck3D({
  capColor = 0x7c3aed,
  capBandColor = 0xff4d8d,
  capGoldColor = 0xffd166,
} = {}) {
  const duck = new THREE.Group();

  const whiteMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.32,
    metalness: 0.02,
    clearcoat: 0.18,
    clearcoatRoughness: 0.4,
  });
  const softFeatherMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5ff,
    roughness: 0.45,
  });
  const beakMat = new THREE.MeshStandardMaterial({
    color: 0xff8a1e,
    roughness: 0.28,
    metalness: 0.05,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x11111b,
    roughness: 0.08,
    metalness: 0.3,
  });
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const cheekMat = new THREE.MeshStandardMaterial({
    color: 0xff7597,
    roughness: 0.55,
  });
  const capMat = new THREE.MeshPhysicalMaterial({
    color: capColor,
    roughness: 0.28,
    clearcoat: 0.45,
  });
  const capGoldMat = new THREE.MeshStandardMaterial({
    color: capGoldColor,
    roughness: 0.22,
    metalness: 0.45,
  });
  const capBandMat = new THREE.MeshStandardMaterial({
    color: capBandColor,
    roughness: 0.3,
  });

  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = 1.12;
  duck.add(bodyPivot);

  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.88, 36, 28), whiteMat);
  torso.scale.set(1.22, 0.92, 0.98);
  torso.castShadow = true;
  torso.receiveShadow = true;
  bodyPivot.add(torso);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.68, 30, 24), whiteMat);
  chest.position.set(0.4, 0.14, 0);
  chest.scale.set(0.86, 0.96, 0.9);
  chest.castShadow = true;
  bodyPivot.add(chest);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-0.96, 0.28, 0);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.58, 18), softFeatherMat);
  tail.rotation.z = 0.92;
  tail.position.set(-0.14, 0.12, 0);
  tail.castShadow = true;
  tailPivot.add(tail);
  bodyPivot.add(tailPivot);

  function createWing(side) {
    const pivot = new THREE.Group();
    pivot.position.set(0.04, 0.16, side * 0.8);
    const wing = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 18), softFeatherMat);
    wing.scale.set(1.22, 0.66, 0.32);
    wing.position.set(-0.12, -0.06, side * 0.12);
    wing.rotation.y = side * -0.15;
    wing.castShadow = true;
    pivot.add(wing);
    return pivot;
  }
  const leftWingPivot = createWing(1);
  const rightWingPivot = createWing(-1);
  bodyPivot.add(leftWingPivot);
  bodyPivot.add(rightWingPivot);

  const headGroup = new THREE.Group();
  headGroup.position.set(0.46, 0.94, 0);
  bodyPivot.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.62, 36, 28), whiteMat);
  head.castShadow = true;
  head.receiveShadow = true;
  headGroup.add(head);

  const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), whiteMat);
  tuft.scale.set(0.8, 1.5, 0.7);
  tuft.position.set(-0.18, 0.58, 0);
  tuft.rotation.z = 0.45;
  headGroup.add(tuft);

  // Birthday Cap
  const capGroup = new THREE.Group();
  capGroup.position.set(0.02, 0.54, 0);
  capGroup.rotation.x = 0.1;
  capGroup.rotation.z = 0.06;

  const capCone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 32), capMat);
  capCone.position.y = 0.38;
  capCone.castShadow = true;
  capGroup.add(capCone);

  const capBand = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.036, 12, 28), capBandMat);
  capBand.rotation.x = Math.PI / 2;
  capBand.position.y = 0.28;
  capGroup.add(capBand);

  const capTrim = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.052, 14, 32), capGoldMat);
  capTrim.rotation.x = Math.PI / 2;
  capTrim.position.y = 0.01;
  capGroup.add(capTrim);

  [
    [0.24, 0.16, 0.14],
    [0.2, 0.18, -0.15],
    [0.14, 0.46, 0.02],
    [-0.18, 0.2, 0.14],
    [-0.14, 0.42, -0.06],
  ].forEach(([dx, dy, dz]) => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 12), capGoldMat);
    dot.position.set(dx, dy, dz);
    capGroup.add(dot);
  });

  const pomPivot = new THREE.Group();
  pomPivot.position.y = 0.79;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 18), capGoldMat);
  pomPivot.add(pom);
  capGroup.add(pomPivot);
  headGroup.add(capGroup);

  const upperBeak = new THREE.Mesh(new THREE.SphereGeometry(0.26, 24, 18), beakMat);
  upperBeak.scale.set(1.36, 0.44, 1.14);
  upperBeak.position.set(0.62, -0.04, 0);
  upperBeak.castShadow = true;
  headGroup.add(upperBeak);

  const lowerBeakPivot = new THREE.Group();
  lowerBeakPivot.position.set(0.44, -0.13, 0);
  const lowerBeak = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 14), beakMat);
  lowerBeak.scale.set(1.16, 0.34, 0.94);
  lowerBeak.position.set(0.16, 0, 0);
  lowerBeakPivot.add(lowerBeak);
  headGroup.add(lowerBeakPivot);

  const eyeGroups = [];
  [-1, 1].forEach((side) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(0.5, 0.16, side * 0.25);

    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.108, 20, 20), eyeMat);
    eyeGroup.add(eye);

    const shine1 = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), shineMat);
    shine1.position.set(0.08, 0.04, side * 0.02);
    eyeGroup.add(shine1);

    const shine2 = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 10), shineMat);
    shine2.position.set(0.088, -0.025, side * -0.02);
    eyeGroup.add(shine2);

    headGroup.add(eyeGroup);
    eyeGroups.push(eyeGroup);

    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 16), cheekMat);
    cheek.scale.set(0.52, 0.62, 0.92);
    cheek.position.set(0.45, -0.05, side * 0.38);
    headGroup.add(cheek);
  });

  function createArticulatedLeg(zOffset) {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(0.06, 0.64, zOffset);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.56, 16), beakMat);
    leg.position.y = -0.28;
    leg.castShadow = true;
    hipPivot.add(leg);

    const anklePivot = new THREE.Group();
    anklePivot.position.set(0.04, -0.56, 0);
    anklePivot.add(createSculptedWebbedFoot(beakMat));
    hipPivot.add(anklePivot);

    return { hipPivot, anklePivot };
  }

  const leftLeg = createArticulatedLeg(0.3);
  const rightLeg = createArticulatedLeg(-0.3);
  duck.add(leftLeg.hipPivot);
  duck.add(rightLeg.hipPivot);

  return {
    root: duck,
    bodyPivot,
    headGroup,
    tailPivot,
    pomPivot,
    lowerBeakPivot,
    eyeGroups,
    leftWingPivot,
    rightWingPivot,
    leftLeg,
    rightLeg,
  };
}

function animateLegStride(legRig, phase, paused) {
  if (paused) {
    legRig.hipPivot.rotation.z = 0;
    legRig.hipPivot.position.y = 0.64;
    legRig.anklePivot.rotation.z = 0;
    return;
  }
  const s = Math.sin(phase);
  const lift = Math.max(0, Math.cos(phase));
  legRig.hipPivot.rotation.z = s * 0.58;
  legRig.hipPivot.position.y = 0.64 + lift * 0.14;
  legRig.anklePivot.rotation.z = lift > 0.1 ? -lift * 0.45 : -s * 0.18;
}

export function updateDuckWalkAnimation(
  duckRig,
  { walkPhase, time, hopY = 0, baseX = 0, baseY = 0.02, isWrong = false, isCelebrating = false, eyeScaleY = 1 }
) {
  duckRig.eyeGroups.forEach((eg) => {
    eg.scale.y = eyeScaleY;
  });

  const step = Math.sin(walkPhase);
  const doubleBounce = Math.abs(step);
  duckRig.root.position.y = baseY + hopY;
  duckRig.root.position.x = baseX + (isWrong ? 0 : Math.cos(walkPhase) * 0.12);
  duckRig.bodyPivot.position.y = 1.12 + doubleBounce * 0.11;

  duckRig.bodyPivot.rotation.x = isWrong ? 0.12 : Math.cos(walkPhase) * 0.09;
  duckRig.bodyPivot.rotation.z = isWrong ? 0 : -0.05 + step * 0.04;

  animateLegStride(duckRig.leftLeg, walkPhase, isWrong);
  animateLegStride(duckRig.rightLeg, walkPhase + Math.PI, isWrong);

  duckRig.headGroup.rotation.x = isWrong ? 0.24 : Math.cos(walkPhase - 0.55) * 0.06;
  duckRig.headGroup.rotation.y = isWrong ? Math.sin(time * 5) * 0.14 : Math.sin(walkPhase * 0.5) * 0.05;
  duckRig.headGroup.rotation.z = isWrong ? -0.1 : Math.sin(walkPhase * 2 - 0.5) * 0.05;

  duckRig.tailPivot.rotation.y = Math.sin(walkPhase * 2) * 0.18;
  duckRig.pomPivot.position.x = Math.sin(walkPhase - 0.8) * 0.035;

  duckRig.lowerBeakPivot.rotation.z = isCelebrating
    ? -0.22 - Math.abs(Math.sin(time * 12)) * 0.15
    : -0.04 - Math.max(0, Math.sin(time * 2.5)) * 0.06;

  const wingSway = isCelebrating
    ? Math.sin(time * 14) * 0.52
    : Math.sin(walkPhase - 0.4) * 0.14;
  duckRig.leftWingPivot.rotation.x = 0.16 + wingSway;
  duckRig.rightWingPivot.rotation.x = -0.16 - wingSway;
}
