import * as THREE from 'three';

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createWoodPlankTexture(
  baseHex: number,
  maxAnisotropy: number,
  repeatX = 4,
  repeatY = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const c = new THREE.Color(baseHex);
  const r = Math.round(c.r * 255);
  const g = Math.round(c.g * 255);
  const b = Math.round(c.b * 255);

  ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
  ctx.fillRect(0, 0, 512, 512);

  const plankCount = 8;
  const plankH = 512 / plankCount;

  for (let i = 0; i < plankCount; i++) {
    const y = i * plankH;
    const shade = (i % 2 === 0 ? 1 : -1) * 8 + ((i * 17) % 12) - 6;
    ctx.fillStyle = `rgb(${Math.max(12, Math.min(240, r + shade))}, ${Math.max(
      10,
      Math.min(240, g + shade)
    )}, ${Math.max(8, Math.min(240, b + shade))})`;
    ctx.fillRect(0, y + 2, 512, plankH - 4);

    // Subtle wood grain streaks
    ctx.strokeStyle = `rgba(0, 0, 0, 0.16)`;
    ctx.lineWidth = 1.2;
    for (let s = 0; s < 14; s++) {
      const sy = y + 6 + ((s * 9) % (plankH - 12));
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.bezierCurveTo(170, sy + ((s % 3) - 1) * 4, 340, sy - ((s % 2) * 3), 512, sy);
      ctx.stroke();
    }

    // Plank seam
    ctx.fillStyle = 'rgba(8, 6, 5, 0.55)';
    ctx.fillRect(0, y, 512, 3);

    // Staggered vertical plank joint
    const jointX = ((i * 193 + 80) % 440) + 36;
    ctx.fillRect(jointX, y, 3, plankH);
  }

  return finalizeColorTexture(canvas, maxAnisotropy, repeatX, repeatY);
}

export function createPlasterWallTexture(
  baseHex: number,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const c = new THREE.Color(baseHex);
  const r = Math.round(c.r * 255);
  const g = Math.round(c.g * 255);
  const b = Math.round(c.b * 255);

  ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle aging & moisture mottling near bottom and corners
  for (let i = 0; i < 160; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    const rad = 18 + (i % 45);
    const alpha = i % 2 === 0 ? 0.04 : 0.03;
    ctx.fillStyle = i % 2 === 0 ? `rgba(0,0,0,${alpha})` : `rgba(255,255,255,${alpha})`;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lower wooden wainscoting band hint
  const grad = ctx.createLinearGradient(0, 380, 0, 512);
  grad.addColorStop(0, 'rgba(10, 12, 16, 0)');
  grad.addColorStop(1, 'rgba(10, 12, 16, 0.45)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 380, 512, 132);

  // Hairline plaster cracks
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(90, 60);
  ctx.lineTo(118, 135);
  ctx.lineTo(105, 190);
  ctx.lineTo(132, 240);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(390, 110);
  ctx.lineTo(372, 175);
  ctx.lineTo(405, 225);
  ctx.stroke();

  return finalizeColorTexture(canvas, maxAnisotropy, 2, 1);
}

export function createChalkboardTexture(
  title: string,
  steps: string[],
  accentColor: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep dusty chalkboard green-slate
  ctx.fillStyle = '#152924';
  ctx.fillRect(0, 0, 1024, 512);

  // Chalk dust smudges
  for (let i = 0; i < 45; i++) {
    const x = (i * 197) % 1024;
    const y = (i * 113) % 512;
    ctx.fillStyle = 'rgba(226, 232, 240, 0.025)';
    ctx.beginPath();
    ctx.arc(x, y, 30 + (i % 50), 0, Math.PI * 2);
    ctx.fill();
  }

  // Inner chalk border
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.22)';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 976, 464);

  // Title
  ctx.fillStyle = accentColor;
  ctx.font = 'bold 42px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(title, 58, 98);

  // Divider chalk line
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(58, 122);
  ctx.lineTo(960, 122);
  ctx.stroke();

  // Steps
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 32px "Plus Jakarta Sans", sans-serif';
  steps.forEach((step, idx) => {
    ctx.fillText(step, 64, 198 + idx * 78);
  });

  // Footer chalk reminder
  ctx.fillStyle = 'rgba(248, 250, 252, 0.65)';
  ctx.font = 'italic 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Catatan Laboratorium Sains Sekolah — Cari 2 Petunjuk Tersembunyi!', 64, 442);

  return finalizeColorTexture(canvas, maxAnisotropy);
}

export function createBurlapTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#8b6f47';
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(0, y, 256, 2);
  }
  for (let x = 0; x < 256; x += 6) {
    ctx.fillStyle = x % 12 === 0 ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.06)';
    ctx.fillRect(x, 0, 2, 256);
  }

  return finalizeColorTexture(canvas, maxAnisotropy, 2, 2);
}

export function createDoorPlaqueTexture(
  levelNum: number,
  roomName: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1e1b18';
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 144);

  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 34px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`PINTU LEVEL ${levelNum}`, 256, 68);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(roomName, 256, 114);

  return finalizeColorTexture(canvas, maxAnisotropy);
}

export function createRadialContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  grad.addColorStop(0.6, 'rgba(0, 0, 0, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
