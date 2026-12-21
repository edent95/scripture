// 海从中间分开，露出一条路，一长串光走过去。
import { GOLD, LAMP, PALE, TAU, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, fill, ink, light, moon, path, seg, sky, rays, crowd }) => ({ s, now }) => {
  sky(1); const k = ramp(s, 0.8, 3.4), hy = 128; moon(200, 82, 1, 0); g.fillStyle = '#0c1530'; g.fillRect(-420, hy, 1240, 500);
  for (const d of [-1, 1]) { const E = (t) => [200 + d * (3 + 76 * k * t ** 1.3), hy + t * 170]; const p = []; for (let t = 0; t <= 1.001; t += 0.05) p.push(E(t)); path([...p, [200 + d * 620, hy + 170], [200 + d * 620, hy]]); g.closePath(); fill('#1a2a50'); path(p); ink(GOLD, 1, 1.8);
  for (let n = 0; n < 15; n++) { const t0 = (n / 15) ** 1.2 + 0.02, [x, y] = E(t0), h = (8 + 40 * t0) * k; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + d * 4, y - h * 0.8, x + d * 16, y - h - 3, x + d * (28 + t0 * 30), y - h * 0.8 + Math.sin(now * 1.6 + n) * 2); g.bezierCurveTo(x + d * 90, y - h * 0.5, x + d * 160, y - h * 0.3 + Math.sin(now + n) * 3, x + d * 460, y); ink(n % 3 ? PALE : LAMP, n % 3 ? 0.45 : 0.85, 1.1); } }
  for (let n = 0; n < 9; n++) { const y = hy + 8 + n * n * 1.9, w = (y - hy) * 0.38 * k; seg(200 - w, y, 200 + w, y, GOLD, 0.3 * k, 0.8); }
  crowd(26, (n) => { const t = cl((s - 2.4 - n * 0.11) / 3.6); if (t <= 0) return; const q = lerp(0.98, 0.04, t * (1 - n * 0.012)); return [200 + (((n * 37) % 21) - 10) * 3.3 * q ** 1.2, hy + q * 150 - 3, 0.4 + 0.6 * q, n % 4 ? LAMP : GOLD]; }, LAMP, 3); light(200, hy - 1, 5, GOLD, ramp(s, 4.6, 6.6)); rays(200, hy, 9, 34, 15, ramp(s, 5, 7), Math.PI, TAU);
});
