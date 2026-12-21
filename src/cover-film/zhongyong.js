// 秤的两头上下晃，越晃越小，停在正中。
import { GOLD, LAMP, PALE, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, ell, fill, hills, ink, light, seg, sky, box, ground, rays }) => ({ s }) => {
  sky(1); hills(238, -420, 820, 0.7); ground(242); const a = Math.sin(s * 2.7) * 0.34 * (1 - ramp(s, 0.6, 5.2)), y = 92, end = ramp(s, 5, 6.6); light(200, y, 10, GOLD, end); rays(200, y, 14, 14 + 26 * end, 22, end);
  box(196, y, 8, 146, '#22345c'); for (let n = 0; n < 3; n++) box(200 - 40 + n * 10, 242 - (n + 1) * 6, 80 - n * 20, 6); at(200, y, a, () => { g.beginPath(); g.moveTo(-104, 3); g.quadraticCurveTo(0, -13, 104, 3); g.quadraticCurveTo(0, -3, -104, 3); fill('#22345c'); ink(GOLD, 1, 1.8); }); ell(200, y, 8, 8); fill('#22345c'); ink(GOLD, 1, 1.8);
  for (const d of [-1, 1]) { const x = 200 + d * 104 * Math.cos(a), yy = y + 3 + d * 104 * Math.sin(a); for (const q of [-27, 0, 27]) seg(x, yy, x + q, yy + 70, PALE, 0.75, 0.9); g.beginPath(); g.moveTo(x - 31, yy + 70); g.quadraticCurveTo(x, yy + 98, x + 31, yy + 70); g.closePath(); fill('#17233f'); ink(GOLD, 1, 1.7); ell(x, yy + 70, 31, 5); fill('#0e1730'); ink(GOLD, 0.95, 1.1); light(x, yy + 62, 7, d < 0 ? GOLD : LAMP, 0.95); }
});
