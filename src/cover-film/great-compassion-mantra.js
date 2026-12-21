// 从一只眼睛开始，手一圈圈伸出去，每只手心也有一只眼。
import { GOLD, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ g, at, ell, fill, ink, light, seg, sky, ground }) => ({ s, now }) => {
  sky(1); ground(246);
  const eye = (x, y, w, a) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - w * 0.95, x + w, y); g.quadraticCurveTo(x, y + w * 0.95, x - w, y); fill('#0a1226'); ink(GOLD, a, 1.3); ell(x, y, w * 0.34, w * 0.34); fill(`rgba(${GOLD},${a})`); };
  const hand = (a, r, k, t) => { if (t <= 0.01) return; at(200, 150, a, () => { const d = r * t; seg(-3 * k, -22, -4 * k, -d + 8 * k, GOLD, 0.35 * t, 0.8); seg(3 * k, -22, 4 * k, -d + 8 * k, GOLD, 0.35 * t, 0.8); g.beginPath(); g.moveTo(-6 * k, -d + 9 * k); g.lineTo(-9 * k, -d - 3 * k); for (let n = 0; n < 4; n++) { const x = (-7.5 + n * 5) * k, h = [15, 19, 18, 13][n] * k; g.lineTo(x - 2 * k, -d - h); g.quadraticCurveTo(x, -d - h - 4 * k, x + 2 * k, -d - h); g.lineTo(x + 2.3 * k, -d - 5 * k); } g.lineTo(13 * k, -d - 3 * k); g.lineTo(7 * k, -d + 9 * k); g.closePath(); fill('#22345c'); ink(GOLD, 0.95 * t, 1.1); eye(0, -d + 1 * k, 4.6 * k, t); }); };
  for (let n = 0; n < 21; n++) hand((n / 21) * TAU + 0.15, 92 + Math.sin(now + n) * 1.2, 0.92, ramp(s, 2.6 + (n % 7) * 0.2, 4.2 + (n % 7) * 0.2));
  for (let n = 0; n < 13; n++) hand((n / 13) * TAU, 52 + Math.sin(now * 1.2 + n), 0.86, ramp(s, 1 + (n % 5) * 0.2, 2.4 + (n % 5) * 0.2));
  light(200, 150, 14, GOLD, 0.5); ell(200, 150, 23, 23); fill('#0a1226'); ink(GOLD, 1, 1.6); eye(200, 150, 17 * ramp(s, 0.1, 0.9) + 1, 1);
});
