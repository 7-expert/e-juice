import * as THREE from 'three';

export interface MarbleTextureSet {
  frontAlbedo: THREE.CanvasTexture;
  backAlbedo: THREE.CanvasTexture;
  roughness: THREE.CanvasTexture;
}

function hash2(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function noise2(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  return (
    hash2(ix, iy) +
    (hash2(ix + 1, iy) - hash2(ix, iy)) * ux +
    (hash2(ix, iy + 1) - hash2(ix, iy)) * uy +
    (hash2(ix, iy) - hash2(ix + 1, iy) - hash2(ix, iy + 1) + hash2(ix + 1, iy + 1)) * ux * uy
  );
}

function fbm(x: number, y: number): number {
  let v = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < 3; i++) {
    v += amp * (noise2(x * freq, y * freq) * 2 - 1);
    freq *= 2.02;
    amp *= 0.5;
  }
  return v;
}

export function createMarbleTextures(maxAnisotropy = 8): MarbleTextureSet {
  const w = 512;
  const h = 1024;

  const fCanvas = document.createElement('canvas');
  fCanvas.width = w;
  fCanvas.height = h;
  const fctx = fCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = w;
  bCanvas.height = h;
  const bctx = bCanvas.getContext('2d')!;

  const rCanvas = document.createElement('canvas');
  rCanvas.width = w;
  rCanvas.height = h;
  const rctx = rCanvas.getContext('2d')!;

  const fImg = fctx.createImageData(w, h);
  const rImg = rctx.createImageData(w, h);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x / w) * 2.2;
      const ny = (y / h) * 3.4;
      const qx = fbm(nx, ny);
      const qy = fbm(nx + 5.2, ny + 1.3);
      const val = fbm(nx + 1.8 * qx, ny + 1.8 * qy);
      const smoke = Math.max(0, Math.min(1, 0.5 + 0.5 * Math.sin(val * 4.5)));
      const band = Math.pow(smoke, 2.2);

      const c = Math.round(10 + band * 175);
      const idx = (y * w + x) * 4;
      fImg.data[idx] = c;
      fImg.data[idx + 1] = c;
      fImg.data[idx + 2] = c + 2;
      fImg.data[idx + 3] = 255;

      const rv = Math.round(68 - band * 20);
      rImg.data[idx] = rv;
      rImg.data[idx + 1] = rv;
      rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  fctx.putImageData(fImg, 0, 0);
  rctx.putImageData(rImg, 0, 0);
  bctx.drawImage(fCanvas, 0, 0);

  fctx.fillStyle = '#FFFFFF';
  fctx.font = '700 44px sans-serif';
  fctx.textAlign = 'left';
  fctx.fillText('O X', 48, h - 108);
  fctx.fillText('V A', 48, h - 56);

  bctx.strokeStyle = 'rgba(217, 191, 133, 0.85)';
  bctx.lineWidth = 3;
  bctx.beginPath();
  bctx.moveTo(w * 0.36, 40);
  bctx.lineTo(w * 0.36, h - 40);
  bctx.moveTo(w * 0.64, 40);
  bctx.lineTo(w * 0.64, h - 40);
  bctx.stroke();

  bctx.save();
  bctx.translate(w * 0.5, h * 0.42);
  bctx.rotate(Math.PI / 2);
  bctx.fillStyle = '#FFFFFF';
  bctx.font = '700 42px sans-serif';
  bctx.textAlign = 'center';
  bctx.fillText('XLIM  PRO 4', 0, 14);
  bctx.restore();

  bctx.fillStyle = '#D9BF85';
  bctx.fillRect(w * 0.5 - 8, h * 0.66, 16, 140);

  const frontAlbedo = new THREE.CanvasTexture(fCanvas);
  frontAlbedo.colorSpace = THREE.SRGBColorSpace;
  frontAlbedo.anisotropy = maxAnisotropy;

  const backAlbedo = new THREE.CanvasTexture(bCanvas);
  backAlbedo.colorSpace = THREE.SRGBColorSpace;
  backAlbedo.anisotropy = maxAnisotropy;

  const roughness = new THREE.CanvasTexture(rCanvas);
  roughness.anisotropy = maxAnisotropy;

  return { frontAlbedo, backAlbedo, roughness };
}

export function createOledTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#050506';
  ctx.fillRect(0, 0, 512, 1024);

  const grad = ctx.createLinearGradient(80, 0, 432, 0);
  grad.addColorStop(0, '#ec4899');
  grad.addColorStop(0.5, '#22c55e');
  grad.addColorStop(1, '#3b82f6');
  ctx.fillStyle = grad;
  ctx.fillRect(80, 64, 352, 24);

  ctx.strokeStyle = '#71717A';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(256, 220, 64, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '600 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('100%', 256, 360);

  ctx.fillStyle = '#ff7a1a';
  ctx.font = '900 180px sans-serif';
  ctx.fillText('30', 235, 560);
  ctx.font = '700 48px sans-serif';
  ctx.fillText('W', 368, 560);

  ctx.fillStyle = '#D4D4D8';
  ctx.font = '600 42px sans-serif';
  ctx.fillText('0.6Ω  ·  0000P', 256, 740);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
