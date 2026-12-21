// 一个圆，一半黑一半亮；亮的那边慢慢铺满整个圆。
import { GOLD, LAMP, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, ink, light, ring, seg, sky, ground, rays, crowd }) => ({ s, now }) => {
  sky(1); ground(256); const k = ramp(s, 0.8, 5), cy = 150, R0 = 80; light(200, cy, 34, GOLD, 0.45 * k); ell(200, cy, R0, R0); fill('#070b17'); g.save(); ell(200, cy, R0, R0); g.clip(); const x = lerp(212, 100, k); for (let n = 0; n < 34; n++) { const X = 118 + n * 5; if (X < x) seg(X, cy - 84, X, cy + 84, PALE, 0.55, 1); } g.beginPath(); g.moveTo(320, cy - 90); g.lineTo(x, cy - 90); g.quadraticCurveTo(x - 26 * Math.sin(Math.PI * k) - 5, cy, x, cy + 90); g.lineTo(320, cy + 90); g.closePath(); fill('#e2bd6d'); ink('255,240,200', 1, 2.4); for (let n = 1; n < 10; n++) { ell(200, cy, R0 - n * 8, R0 - n * 8); ink('150,112,50', 0.4 * k, 1); } g.restore(); ring(200, cy, R0, GOLD, 1, 2.4); ring(200, cy, R0 + 6, GOLD, 0.5, 1); rays(200, cy, R0 + 11, R0 + 11 + 26 * k, 44, k); crowd(12, (n) => { const a = (n / 12) * TAU + now * 0.12; return [200 + Math.cos(a) * 42, cy + Math.sin(a) * 42, k, LAMP]; }, LAMP, 4);
});
