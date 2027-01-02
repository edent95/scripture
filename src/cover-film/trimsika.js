// 种子落进井里存着，存够了，长出一个世界。
import { GOLD, LAMP, PALE, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, ink, light, ring, seg, sky, ground, curve, mount }) => ({ s, now }) => {
  sky(1); const gy = 190; ground(gy); const up = ramp(s, 3.2, 6);
  for (let n = 0; n < 5; n++) ring(200, 114, 58 * up - n * 1.8, n ? PALE : GOLD, (n ? 0.3 : 1) * up, n ? 0.7 : 1.7); if (up > 0.3) { g.save(); ell(200, 114, 56 * up, 56 * up); g.clip(); g.globalAlpha = up; mount(180, 142, 44, 42); mount(222, 142, 34, 28); light(228, 92, 5, GOLD, 1); for (let n = 0; n < 5; n++) seg(140, 142 + n * 6, 260, 142 + n * 6, LAMP, 0.6 - n * 0.09, 1); g.globalAlpha = 1; g.restore(); }
  for (let n = -3; n <= 3; n++) curve((k) => [200 + n * 9 + Math.sin(k * 7 + n + now) * 5 * (1 - k) + n * 3 * k * (1 - k), lerp(gy + 4, 170, k)], 0, up, GOLD, 0.8, 1.1);
  g.beginPath(); g.moveTo(140, gy); g.lineTo(152, 268); g.quadraticCurveTo(200, 280, 248, 268); g.lineTo(260, gy); g.closePath(); fill('#080d1c'); ink(PALE, 0.7, 1.2);
  for (let n = 0; n < 34; n++) { const t = cl((s - 0.2 - n * 0.09) / 0.9), a = n * 2.39996, r = Math.sqrt(n) * 7.4, tx = 200 + Math.cos(a) * r, ty = 242 + Math.sin(a) * r * 0.42; if (t <= 0) continue; ell(lerp(200 + ((n * 37) % 80) - 40, tx, t), lerp(60, ty, t * t), 2.5, 3.6); fill(`rgba(${GOLD},${0.55 + 0.4 * Math.sin(now * 2 + n) ** 2})`); }
  ell(200, gy, 60, 9); ink(GOLD, 1, 1.8); for (let n = 0; n < 14; n++) { const a = Math.PI * (n / 14); seg(200 + Math.cos(a) * 60, gy + Math.sin(a) * 9, 200 + Math.cos(a) * 66, gy + Math.sin(a) * 9 + 7, GOLD, 0.8, 1); }
});
