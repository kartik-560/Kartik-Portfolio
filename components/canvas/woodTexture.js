import * as THREE from 'three';

/**
 * Generates procedural walnut/medium-oak wooden plank textures (color, roughness, bump)
 * using an offscreen HTML5 canvas. Callers should dispose() all returned textures on unmount.
 */
export function createWoodFloorTextures({ repeatX = 5, repeatY = 5 } = {}) {
  const size = 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const plankPalette = ['#5C3D28', '#6E4B32', '#4D3220', '#63422B', '#543724'];
  const rows = 8;
  const rowH = size / rows;
  const cols = 3;
  const plankW = size / cols;

  // Deterministic pseudo-random helper for clean, repeatable grain
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let row = 0; row < rows; row++) {
    const y = row * rowH;
    const stagger = (row % 2) * (plankW * 0.5) + (row % 3) * 48;

    for (let col = -1; col <= cols; col++) {
      const x = col * plankW + stagger;
      const baseColor = plankPalette[Math.floor(rand() * plankPalette.length)];

      // Base plank fill
      cCtx.fillStyle = baseColor;
      cCtx.fillRect(x, y, plankW, rowH);

      // Roughness base (satin wood ~120..155)
      const rVal = Math.floor(118 + rand() * 34);
      rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rCtx.fillRect(x, y, plankW, rowH);

      // Bump base (elevated plank face)
      bCtx.fillStyle = 'rgb(200,200,200)';
      bCtx.fillRect(x, y, plankW, rowH);

      // Wood grain streaks
      const streakCount = 26;
      for (let s = 0; s < streakCount; s++) {
        const sy = y + rand() * rowH;
        const sh = 1 + rand() * 2.5;
        const dark = rand() > 0.45;
        cCtx.fillStyle = dark ? 'rgba(28, 16, 8, 0.14)' : 'rgba(155, 110, 74, 0.10)';
        cCtx.fillRect(x, sy, plankW, sh);

        rCtx.fillStyle = dark ? 'rgba(175, 175, 175, 0.18)' : 'rgba(95, 95, 95, 0.15)';
        rCtx.fillRect(x, sy, plankW, sh);

        bCtx.fillStyle = dark ? 'rgba(150, 150, 150, 0.25)' : 'rgba(225, 225, 225, 0.2)';
        bCtx.fillRect(x, sy, plankW, sh);
      }

      // Crisp dark plank seams (vertical joint)
      cCtx.fillStyle = '#26170D';
      cCtx.fillRect(x, y, 3, rowH);
      rCtx.fillStyle = 'rgb(230,230,230)';
      rCtx.fillRect(x, y, 3, rowH);
      bCtx.fillStyle = 'rgb(35,35,35)';
      bCtx.fillRect(x, y, 3, rowH);
    }

    // Horizontal plank seam
    cCtx.fillStyle = '#26170D';
    cCtx.fillRect(0, y, size, 3);
    rCtx.fillStyle = 'rgb(230,230,230)';
    rCtx.fillRect(0, y, size, 3);
    bCtx.fillStyle = 'rgb(35,35,35)';
    bCtx.fillRect(0, y, size, 3);
  }

  const configure = (canvas, isSRGB) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 8;
    if (isSRGB) {
      tex.colorSpace = THREE.SRGBColorSpace;
    }
    tex.needsUpdate = true;
    return tex;
  };

  return {
    colorMap: configure(colorCanvas, true),
    roughnessMap: configure(roughCanvas, false),
    bumpMap: configure(bumpCanvas, false),
  };
}
