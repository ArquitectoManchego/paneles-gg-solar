import * as THREE from 'three';

let cachedSolarTex: THREE.CanvasTexture | null = null;
let cachedPatioTex: THREE.CanvasTexture | null = null;
let cachedRoofTex: THREE.CanvasTexture | null = null;

/** Generates a crisp monocrystalline solar panel texture with white cell grid & busbars */
export function getSolarPanelTexture(): THREE.CanvasTexture {
  if (cachedSolarTex) return cachedSolarTex;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep photovoltaic silicon navy gradient
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#17375e');
  grad.addColorStop(0.5, '#1e4675');
  grad.addColorStop(1, '#122c4d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const cols = 6;
  const rows = 10;
  const cw = 512 / cols;
  const ch = 512 / rows;

  // Individual silicon cells with subtle tone variation
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const shade = ((r * 7 + c * 13) % 5) * 3;
      ctx.fillStyle = `rgb(${22 + shade}, ${58 + shade}, ${98 + shade})`;
      ctx.fillRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);

      // Subtle thin busbars inside each cell
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
      ctx.lineWidth = 1;
      for (let b = 1; b <= 3; b++) {
        const bx = c * cw + (cw * b) / 4;
        ctx.beginPath();
        ctx.moveTo(bx, r * ch + 2);
        ctx.lineTo(bx, (r + 1) * ch - 2);
        ctx.stroke();
      }
    }
  }

  // Crisp white backsheet cell grid lines
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.85)';
  ctx.lineWidth = 2.5;
  for (let c = 1; c < cols; c++) {
    ctx.beginPath();
    ctx.moveTo(c * cw, 0);
    ctx.lineTo(c * cw, 512);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * ch);
    ctx.lineTo(512, r * ch);
    ctx.stroke();
  }

  // Half-cell central divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  cachedSolarTex = tex;
  return tex;
}

/** Generates subtle light-gray architectural patio paving tile texture */
export function getPatioTexture(): THREE.CanvasTexture {
  if (cachedPatioTex) return cachedPatioTex;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#cfd6de';
  ctx.fillRect(0, 0, 512, 512);

  const step = 64;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      const v = 203 + (((x * 3 + y * 5) / step) % 9);
      ctx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 8})`;
      ctx.fillRect(x + 1, y + 1, step - 2, step - 2);
    }
  }

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i <= 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.5, 2.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedPatioTex = tex;
  return tex;
}

/** Generates standing-seam dark charcoal-bronze metal roof shading texture */
export function getStandingSeamRoofTexture(): THREE.CanvasTexture {
  if (cachedRoofTex) return cachedRoofTex;

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#4e4b49';
  ctx.fillRect(0, 0, 512, 512);

  const seams = 16;
  const sw = 512 / seams;
  for (let i = 0; i < seams; i++) {
    const x = i * sw;
    const g = ctx.createLinearGradient(x, 0, x + sw, 0);
    g.addColorStop(0, '#363433');
    g.addColorStop(0.08, '#696562');
    g.addColorStop(0.2, '#4e4b49');
    g.addColorStop(0.92, '#464341');
    g.addColorStop(1, '#2f2d2c');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, sw, 512);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedRoofTex = tex;
  return tex;
}
