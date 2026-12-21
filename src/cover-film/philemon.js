// 捆着信的绳结松开，信打开，两点光走到一样高，并排站着。
import { GOLD, LAMP, PALE, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, hills, ink, light, path, seg, sky, box, ground, page, curve }) => ({ s }) => {
  sky(1); hills(240, -420, 820, 0.6); ground(244); const k = ramp(s, 0.8, 2.6), o = ramp(s, 2.2, 4), m = ramp(s, 4, 6); box(120, 92, 160, 104, '#22345c', 1, GOLD, 2); path([[120, 196], [180, 148], [220, 148], [280, 196]]); ink(PALE, 0.6, 1); if (o > 0.02) { g.save(); g.beginPath(); g.rect(60, -60, 280, 156); g.clip(); page(134, lerp(96, 46, o), 132, 80, 4, 1); g.restore(); } path([[120, 92], [200, lerp(150, 34, o)], [280, 92]]); g.closePath(); if (o < 0.5) fill('#2b3a63'); ink(GOLD, 1, 1.8);
  if (k < 1) { g.globalAlpha = 1 - k; seg(200, 92, 200, 196, GOLD, 1, 2.6); seg(120, 146, 280, 146, GOLD, 1, 2.6); for (const d of [-1, 1]) { ell(200 + d * 13 * (1 + k), 146 - 7, 12, 7, d * 0.5); ink(GOLD, 1, 2.6); } g.globalAlpha = 1; } if (k > 0.1) curve((q) => [150 + q * 116, 206 + Math.sin(q * 9) * 5], 0, k, GOLD, 0.95, 2.2);
  const y = lerp(250, 228, m); light(lerp(150, 186, m), lerp(222, 228, m), 6.6, GOLD, 1); light(lerp(252, 214, m), y, lerp(4.4, 6.6, m), LAMP, 1); for (let n = 0; n < 3; n++) { ell(200, 228, 34 + n * 9, 15 + n * 4); ink(GOLD, m * (0.8 - n * 0.22), 1.2); }
});
