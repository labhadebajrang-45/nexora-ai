import * as THREE from 'three';
import { PlanetConfig } from '@/types';

const textureCache = new Map<string, THREE.CanvasTexture>();

export function createPlanetTexture(
  id: string,
  primary: string,
  secondary: string,
  style: PlanetConfig['surfaceStyle']
): THREE.CanvasTexture {
  const key = `${id}-${primary}-${secondary}-${style}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size / 2;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const w = canvas.width;
    const h = canvas.height;

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, secondary);
    grad.addColorStop(0.5, primary);
    grad.addColorStop(1, '#040814');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (style === 'banded') {
      for (let i = 0; i < 18; i++) {
        const y = (i / 18) * h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(3,5,10,0.22)';
        ctx.fillRect(0, y, w, h / 22 + Math.sin(i) * 3);
      }
    } else if (style === 'grid') {
      ctx.strokeStyle = 'rgba(226, 241, 255, 0.28)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 16) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let i = 0; i < 20; i++) {
        const x = ((i * 37) % w);
        const y = ((i * 23) % h);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (style === 'plasma' || style === 'nebula') {
      for (let i = 0; i < 42; i++) {
        const x = (Math.sin(i * 12.9898) * 0.5 + 0.5) * w;
        const y = (Math.cos(i * 78.233) * 0.5 + 0.5) * h;
        const r = 10 + (i % 6) * 6;
        const rad = ctx.createRadialGradient(x, y, 1, x, y, r);
        rad.addColorStop(0, i % 3 === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(0,240,255,0.24)');
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (style === 'crystalline') {
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 28; i++) {
        const x1 = (Math.sin(i * 3.1) * 0.5 + 0.5) * w;
        const y1 = (Math.cos(i * 2.7) * 0.5 + 0.5) * h;
        const x2 = x1 + Math.cos(i * 1.9) * 32;
        const y2 = y1 + Math.sin(i * 1.3) * 26;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x1 + 12, y2 - 14);
        ctx.closePath();
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,240,255,0.08)';
        ctx.fill();
        ctx.stroke();
      }
    } else if (style === 'quantum') {
      for (let i = 0; i < 12; i++) {
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(0,240,255,0.4)' : 'rgba(226,241,255,0.28)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y = h / 2 + Math.sin((x / w) * Math.PI * 6 + i * 0.7) * (10 + i * 3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    } else {
      // metallic
      for (let y = 0; y < h; y += 6) {
        ctx.fillStyle = y % 12 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.16)';
        ctx.fillRect(0, y, w, 3);
      }
      ctx.strokeStyle = 'rgba(0,240,255,0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.35);
      ctx.lineTo(w, h * 0.35);
      ctx.moveTo(0, h * 0.65);
      ctx.lineTo(w, h * 0.65);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, texture);
  return texture;
}
