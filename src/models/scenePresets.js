export const ARCH_PALETTE = {
  chromeGold: 0xdca538,
  copper: 0xa45d22,
  peach: 0xf4ae65,
  cream: 0xfbe0b0,
  roseGold: 0xf0a69c,
  pearl: 0xfff3d6,
  popperColors: [0xffd166, 0xfff3b0, 0xe89c31, 0xff7eb3, 0xffffff, 0xc97b38],
};

export const GATE_PALETTE = {
  balloonColors: [0xff4d8d, 0xffbe0b, 0x00d4ff, 0xa855f7, 0x2ec4b6, 0xff7b54],
  confettiColors: [0xffd166, 0xff4d8d, 0x38bdf8, 0xc084fc, 0x34d399, 0xfb7185],
};

export function getGateCameraConfig(width, height) {
  const aspect = width / Math.max(1, height);
  if (aspect < 0.72) return { fov: 54, z: 11.4, y: 2.65 };
  if (aspect < 1.05) return { fov: 48, z: 10.4, y: 2.6 };
  return { fov: 43, z: 9.4, y: 2.55 };
}

export function getArchCameraConfig(width, height) {
  const aspect = width / Math.max(1, height);
  if (aspect < 0.72) return { fov: 56, z: 13.8, y: 2.85, lookX: 0.2, lookY: 2.55 };
  if (aspect < 1.05) return { fov: 50, z: 12.2, y: 2.75, lookX: 0.15, lookY: 2.5 };
  return { fov: 44, z: 10.2, y: 2.65, lookX: 0.15, lookY: 2.45 };
}
