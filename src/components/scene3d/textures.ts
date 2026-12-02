import * as THREE from 'three';

let cachedSolarTex: THREE.CanvasTexture | null = null;
let cachedPatioTex: THREE.CanvasTexture | null = null;
let cachedRoofTex: THREE.CanvasTexture | null = null;
let cachedTrunkingTex: THREE.CanvasTexture | null = null;
let cachedGxTouchTex: THREE.CanvasTexture | null = null;
let cachedFroniusTex: THREE.CanvasTexture | null = null;
let cachedDeyeTex: THREE.CanvasTexture | null = null;
let cachedSmartMeterTex: THREE.CanvasTexture | null = null;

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

/** Generates industrial slotted gray cable trunking texture (#8E959B) */
export function getSlottedTrunkingTexture(): THREE.CanvasTexture {
  if (cachedTrunkingTex) return cachedTrunkingTex;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8E959B';
  ctx.fillRect(0, 0, 256, 64);

  // Subtle metallic highlight center band
  ctx.fillStyle = '#9BA2A8';
  ctx.fillRect(0, 18, 256, 28);

  // Slotted side vent teeth along top and bottom borders
  ctx.fillStyle = '#5B6268';
  for (let x = 6; x < 252; x += 14) {
    ctx.fillRect(x, 2, 7, 13);
    ctx.fillRect(x, 49, 7, 13);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedTrunkingTex = tex;
  return tex;
}

/** Generates illuminated Victron GX Touch energy-flow display texture */
export function getGxTouchTexture(): THREE.CanvasTexture {
  if (cachedGxTouchTex) return cachedGxTouchTex;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0B1220';
  ctx.fillRect(0, 0, 256, 160);

  // Top Victron header bar
  ctx.fillStyle = '#13213C';
  ctx.fillRect(0, 0, 256, 24);
  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('VRM · OFF-GRID 3F', 10, 16);

  // Center MultiPlus tile (Victron blue)
  ctx.fillStyle = '#0066B3';
  ctx.fillRect(88, 38, 80, 50);
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  ctx.strokeRect(88, 38, 80, 50);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 10px sans-serif';
  ctx.fillText('9 kVA 3F', 104, 60);
  ctx.fillStyle = '#7DD3FC';
  ctx.fillText('48V BUS', 106, 76);

  // Left AC Loads tile (emerald)
  ctx.fillStyle = '#064E3B';
  ctx.fillRect(14, 42, 58, 42);
  ctx.strokeStyle = '#10B981';
  ctx.strokeRect(14, 42, 58, 42);
  ctx.fillStyle = '#A7F3D0';
  ctx.fillText('CASA AC', 20, 66);

  // Right Solar MPPT tile (amber)
  ctx.fillStyle = '#451A03';
  ctx.fillRect(184, 42, 58, 42);
  ctx.strokeStyle = '#F59E0B';
  ctx.strokeRect(184, 42, 58, 42);
  ctx.fillStyle = '#FDE68A';
  ctx.fillText('SOLAR', 194, 66);

  // Bottom Battery tile (cyan/blue)
  ctx.fillStyle = '#082F49';
  ctx.fillRect(72, 106, 112, 40);
  ctx.strokeStyle = '#22D3EE';
  ctx.strokeRect(72, 106, 112, 40);
  ctx.fillStyle = '#E0F2FE';
  ctx.fillText('BSLBATT 96%', 92, 130);

  // Glowing flow connector lines
  ctx.strokeStyle = '#38BDF8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(72, 63);
  ctx.lineTo(88, 63);
  ctx.moveTo(168, 63);
  ctx.lineTo(184, 63);
  ctx.moveTo(128, 88);
  ctx.lineTo(128, 106);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedGxTouchTex = tex;
  return tex;
}

/** Generates illuminated LCD display texture for Fronius Primo inverter */
export function getFroniusLcdTexture(): THREE.CanvasTexture {
  if (cachedFroniusTex) return cachedFroniusTex;

  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 192, 128);
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(6, 6, 180, 24);
  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('FRONIUS PRIMO', 12, 22);
  ctx.fillStyle = '#34D399';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('4.85 kW', 14, 68);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '12px sans-serif';
  ctx.fillText('ON-GRID · 220V CA', 14, 96);
  ctx.fillStyle = '#10B981';
  ctx.fillRect(14, 108, 164, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedFroniusTex = tex;
  return tex;
}

/** Generates color touchscreen UI texture for Deye 8 kW Hybrid Inverter */
export function getDeyeScreenTexture(): THREE.CanvasTexture {
  if (cachedDeyeTex) return cachedDeyeTex;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 176;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#09111E';
  ctx.fillRect(0, 0, 256, 176);
  ctx.fillStyle = '#0F1E33';
  ctx.fillRect(0, 0, 256, 26);
  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('DEYE 8K HYBRID · 120/240V', 10, 17);

  // Solar -> Inverter -> Loads / Battery icons
  const boxes = [
    { x: 14, y: 40, w: 64, h: 46, border: '#F59E0B', text: 'FV 6.4kW', color: '#FDE68A' },
    { x: 96, y: 40, w: 64, h: 46, border: '#38BDF8', text: 'DEYE 8K', color: '#E0F2FE' },
    { x: 178, y: 40, w: 64, h: 46, border: '#10B981', text: 'CASA OK', color: '#A7F3D0' },
    { x: 14, y: 108, w: 104, h: 46, border: '#22D3EE', text: 'LITIO 94%', color: '#CFFAFE' },
    { x: 138, y: 108, w: 104, h: 46, border: '#3B82F6', text: 'CFE SYNC', color: '#BFDBFE' },
  ];
  for (const b of boxes) {
    ctx.fillStyle = '#111C2E';
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeStyle = b.border;
    ctx.lineWidth = 2;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = b.color;
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(b.text, b.x + 8, b.y + 27);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedDeyeTex = tex;
  return tex;
}

/** Generates glowing amber LCD texture for Huawei DDSU666-H Zero-Export Smart Meter */
export function getSmartMeterLcdTexture(): THREE.CanvasTexture {
  if (cachedSmartMeterTex) return cachedSmartMeterTex;

  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1C1005';
  ctx.fillRect(0, 0, 192, 128);
  ctx.strokeStyle = '#F97316';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 184, 120);
  ctx.fillStyle = '#FDBA74';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('SMART METER CT', 14, 28);
  ctx.fillStyle = '#FB923C';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('0.00 kW', 14, 68);
  ctx.fillStyle = '#34D399';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('EXP: ZERO ACTIVE', 14, 102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedSmartMeterTex = tex;
  return tex;
}
