import * as THREE from 'three';

function makeCanvas(w: number, h: number) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return { canvas, ctx };
}

export interface SushiTextureSet {
  salmon: THREE.CanvasTexture;
  tuna: THREE.CanvasTexture;
  hamachi: THREE.CanvasTexture;
  hinoki: THREE.CanvasTexture;
  nori: THREE.CanvasTexture;
  riceBump: THREE.CanvasTexture;
  scaleDial: THREE.CanvasTexture;
  tobiko: THREE.CanvasTexture;
}

let cachedSet: SushiTextureSet | null = null;

export function getSushiTextures(): SushiTextureSet {
  if (cachedSet) return cachedSet;

  // 1. Salmon marbling texture
  const sal = makeCanvas(512, 256);
  const sGrad = sal.ctx.createLinearGradient(0, 0, 512, 256);
  sGrad.addColorStop(0, '#f47d54');
  sGrad.addColorStop(0.5, '#ea623b');
  sGrad.addColorStop(1, '#f0784e');
  sal.ctx.fillStyle = sGrad;
  sal.ctx.fillRect(0, 0, 512, 256);
  sal.ctx.strokeStyle = 'rgba(255, 224, 200, 0.65)';
  for (let i = -4; i < 18; i++) {
    sal.ctx.lineWidth = 4 + (i % 3) * 2;
    sal.ctx.beginPath();
    const startX = i * 38;
    sal.ctx.moveTo(startX, 0);
    sal.ctx.bezierCurveTo(startX + 45, 85, startX - 25, 175, startX + 35, 256);
    sal.ctx.stroke();
  }
  const salmon = new THREE.CanvasTexture(sal.canvas);
  salmon.colorSpace = THREE.SRGBColorSpace;
  salmon.wrapS = salmon.wrapT = THREE.RepeatWrapping;

  // 2. Bluefin Tuna texture
  const tun = makeCanvas(512, 256);
  const tGrad = tun.ctx.createLinearGradient(0, 0, 512, 256);
  tGrad.addColorStop(0, '#8f1726');
  tGrad.addColorStop(0.5, '#b62436');
  tGrad.addColorStop(1, '#7d1220');
  tun.ctx.fillStyle = tGrad;
  tun.ctx.fillRect(0, 0, 512, 256);
  tun.ctx.strokeStyle = 'rgba(245, 175, 180, 0.28)';
  for (let i = 0; i < 12; i++) {
    tun.ctx.lineWidth = 2 + (i % 2) * 2;
    tun.ctx.beginPath();
    tun.ctx.moveTo(0, i * 24);
    tun.ctx.bezierCurveTo(180, i * 24 + 14, 340, i * 24 - 12, 512, i * 24 + 8);
    tun.ctx.stroke();
  }
  const tuna = new THREE.CanvasTexture(tun.canvas);
  tuna.colorSpace = THREE.SRGBColorSpace;

  // 3. Hamachi (Yellowtail) texture
  const ham = makeCanvas(512, 256);
  const hGrad = ham.ctx.createLinearGradient(0, 0, 512, 256);
  hGrad.addColorStop(0, '#f0d8c8');
  hGrad.addColorStop(0.45, '#e8c4b4');
  hGrad.addColorStop(1, '#c9948f');
  ham.ctx.fillStyle = hGrad;
  ham.ctx.fillRect(0, 0, 512, 256);
  ham.ctx.strokeStyle = 'rgba(255, 248, 240, 0.55)';
  for (let i = 0; i < 10; i++) {
    ham.ctx.lineWidth = 3;
    ham.ctx.beginPath();
    ham.ctx.moveTo(i * 58, 0);
    ham.ctx.quadraticCurveTo(i * 58 + 30, 128, i * 58 - 10, 256);
    ham.ctx.stroke();
  }
  const hamachi = new THREE.CanvasTexture(ham.canvas);
  hamachi.colorSpace = THREE.SRGBColorSpace;

  // 4. Hinoki cypress wood grain
  const wood = makeCanvas(512, 512);
  wood.ctx.fillStyle = '#d9b583';
  wood.ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 3) {
    const shade = Math.sin(y * 0.08) * 10 + Math.cos(y * 0.23) * 6;
    const r = Math.min(255, Math.max(0, 214 + shade));
    const g = Math.min(255, Math.max(0, 178 + shade * 0.9));
    const b = Math.min(255, Math.max(0, 126 + shade * 0.7));
    wood.ctx.fillStyle = `rgb(${r | 0},${g | 0},${b | 0})`;
    wood.ctx.fillRect(0, y, 512, 3);
  }
  wood.ctx.strokeStyle = 'rgba(130, 92, 48, 0.14)';
  for (let i = 0; i < 24; i++) {
    wood.ctx.lineWidth = 1.5;
    wood.ctx.beginPath();
    wood.ctx.moveTo(0, i * 22);
    wood.ctx.bezierCurveTo(170, i * 22 + 8, 340, i * 22 - 8, 512, i * 22 + 2);
    wood.ctx.stroke();
  }
  const hinoki = new THREE.CanvasTexture(wood.canvas);
  hinoki.colorSpace = THREE.SRGBColorSpace;
  hinoki.wrapS = hinoki.wrapT = THREE.RepeatWrapping;

  // 5. Roasted Nori seaweed
  const nor = makeCanvas(256, 256);
  nor.ctx.fillStyle = '#18241c';
  nor.ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2800; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const a = 0.05 + Math.random() * 0.12;
    nor.ctx.fillStyle = Math.random() > 0.5 ? `rgba(56, 82, 54, ${a})` : `rgba(8, 12, 10, ${a})`;
    nor.ctx.fillRect(x, y, 3, 2);
  }
  const nori = new THREE.CanvasTexture(nor.canvas);
  nori.colorSpace = THREE.SRGBColorSpace;
  nori.wrapS = nori.wrapT = THREE.RepeatWrapping;

  // 6. Sushi rice bump map
  const rice = makeCanvas(256, 256);
  rice.ctx.fillStyle = '#909090';
  rice.ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const rot = Math.random() * Math.PI;
    rice.ctx.save();
    rice.ctx.translate(x, y);
    rice.ctx.rotate(rot);
    rice.ctx.fillStyle = i % 2 === 0 ? '#f0f0f0' : '#d8d8d8';
    rice.ctx.beginPath();
    rice.ctx.ellipse(0, 0, 8, 4.2, 0, 0, Math.PI * 2);
    rice.ctx.fill();
    rice.ctx.restore();
  }
  const riceBump = new THREE.CanvasTexture(rice.canvas);
  riceBump.wrapS = riceBump.wrapT = THREE.RepeatWrapping;

  // 7. Scale dial face (0 - 1000g)
  const dial = makeCanvas(512, 512);
  const cx = 256;
  const cy = 256;
  dial.ctx.fillStyle = '#F7F1E3';
  dial.ctx.fillRect(0, 0, 512, 512);
  dial.ctx.strokeStyle = '#1E2421';
  dial.ctx.lineWidth = 10;
  dial.ctx.beginPath();
  dial.ctx.arc(cx, cy, 232, 0, Math.PI * 2);
  dial.ctx.stroke();

  dial.ctx.strokeStyle = '#C93B2B';
  dial.ctx.lineWidth = 5;
  dial.ctx.beginPath();
  dial.ctx.arc(cx, cy, 212, 0, Math.PI * 2);
  dial.ctx.stroke();

  for (let g = 0; g <= 1000; g += 25) {
    const angle = -Math.PI * 0.5 + (g / 1000) * Math.PI * 2;
    const major = g % 100 === 0;
    const rOuter = 204;
    const rInner = major ? 168 : 186;
    dial.ctx.strokeStyle = major ? '#181818' : '#706B61';
    dial.ctx.lineWidth = major ? 5 : 2;
    dial.ctx.beginPath();
    dial.ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    dial.ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
    dial.ctx.stroke();

    if (major && g < 1000) {
      dial.ctx.fillStyle = '#181818';
      dial.ctx.font = 'bold 28px "JetBrains Mono", monospace';
      dial.ctx.textAlign = 'center';
      dial.ctx.textBaseline = 'middle';
      dial.ctx.fillText(
        `${g}`,
        cx + Math.cos(angle) * 136,
        cy + Math.sin(angle) * 136
      );
    }
  }
  dial.ctx.fillStyle = '#C93B2B';
  dial.ctx.font = 'bold 22px "Space Grotesk", sans-serif';
  dial.ctx.textAlign = 'center';
  dial.ctx.fillText('KUMO GRAM', cx, cy + 56);
  dial.ctx.fillStyle = '#2B2B2B';
  dial.ctx.font = 'bold 18px "JetBrains Mono", monospace';
  dial.ctx.fillText('MAX 1000g', cx, cy + 84);

  const scaleDial = new THREE.CanvasTexture(dial.canvas);
  scaleDial.colorSpace = THREE.SRGBColorSpace;

  // 8. Tobiko roe texture
  const tob = makeCanvas(256, 256);
  tob.ctx.fillStyle = '#d94814';
  tob.ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 240; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    tob.ctx.fillStyle = i % 3 === 0 ? '#ff8b3d' : '#ff5e1f';
    tob.ctx.beginPath();
    tob.ctx.arc(x, y, 6 + Math.random() * 4, 0, Math.PI * 2);
    tob.ctx.fill();
    tob.ctx.fillStyle = 'rgba(255,255,255,0.45)';
    tob.ctx.beginPath();
    tob.ctx.arc(x - 2, y - 2, 2, 0, Math.PI * 2);
    tob.ctx.fill();
  }
  const tobiko = new THREE.CanvasTexture(tob.canvas);
  tobiko.colorSpace = THREE.SRGBColorSpace;

  cachedSet = { salmon, tuna, hamachi, hinoki, nori, riceBump, scaleDial, tobiko };
  return cachedSet;
}
