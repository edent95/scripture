// 三只碗一层层亮起来，响过之后，一滴光落进整片海，整片海也在那一滴里。
import { GOLD, LAMP, PALE, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, ink, light, ring, seg, sky, water }) => ({ s, now }) => {
  sky(1); water(0, 8, 0.02, 226); const y = 146; for (let n = 0; n < 3; n++) { const on = ramp(s, 0.3 + n, 1.5 + n), r = 44 + n * 25; for (let q = 0; q < 4; q++) { g.beginPath(); g.arc(200, y, r - q * 3.4, 0.12, Math.PI - 0.12); ink(q ? PALE : GOLD, (0.25 + 0.75 * on) * (q ? 0.45 : 1), q ? 0.8 : 1.9); } for (const d of [-1, 1]) light(200 + d * r, y + 4, 3, GOLD, on); }
  const e = ramp(s, 3.4, 5.6), big = 92 * e; for (let n = 0; n < 7; n++) ring(200, y, Math.max(0, big - n * 11), GOLD, (0.75 - n * 0.09) * e, 1); for (let n = 0; n < 60; n++) { const a = n * 2.39996, r = Math.sqrt(n) * 11.6 * e; ell(200 + Math.cos(a + now * 0.05) * r, y + Math.sin(a + now * 0.05) * r, 1.3, 1.3); fill(`rgba(${n % 4 ? LAMP : GOLD},${0.85 * e})`); }
  light(200, lerp(76, y, ramp(s, 0.2, 3.6)), 7 + 3 * e, GOLD, 1); for (let n = 0; n < 5; n++) { const w = 12 + n * 6 + Math.sin(now * 1.6 + n) * 3; seg(200 - w, 236 + n * 6, 200 + w, 236 + n * 6, GOLD, 0.65 - n * 0.1, 1.1); }
});
