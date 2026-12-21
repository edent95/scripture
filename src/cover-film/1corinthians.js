// 铜锣敲得很响，声音是空的；安静以后，中间亮起温暖的光。
import { GOLD, LAMP, PALE, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, ell, fill, hills, ink, light, path, ring, seg, sky, ground, rays }) => ({ s, now }) => {
  sky(1); hills(240, -420, 820, 0.7); ground(244); const loud = 1 - ramp(s, 2.6, 3.8), love = ramp(s, 3.8, 6), sw = Math.sin(now * 9) * 0.05 * loud, cy = 150; for (let n = 0; n < 6; n++) { const t = (now * 0.75 + n / 6) % 1, r = 60 + t * 74, p = []; for (let q = 0; q <= 72; q++) { const a = (q / 72) * TAU; const j = r + (q % 2 ? 5 : -5); p.push([200 + Math.cos(a) * j, cy + Math.sin(a) * j]); } path(p); ink(LAMP, 0.75 * (1 - t) * loud, 1.1); }
  for (const x of [112, 288]) { seg(x, 244, x, 74, GOLD, 1, 4.4); seg(x - 14, 244, x + 14, 244, GOLD, 1, 3); } g.beginPath(); g.moveTo(98, 78); g.quadraticCurveTo(200, 58, 302, 78); ink(GOLD, 1, 5); at(200, 74, sw, () => { for (const d of [-24, 24]) seg(d, -4, d, 30, PALE, 0.9, 1.4); ell(0, 76, 56, 56); fill(love > 0.05 ? '#3c3a50' : '#22345c'); ink(GOLD, 1, 2.4); for (let n = 1; n < 7; n++) ring(0, 76, 56 - n * 7, n % 2 ? PALE : GOLD, 0.55, 0.9); ell(0, 76, 12, 12); fill('#2b3a63'); ink(GOLD, 1, 1.4); });
  light(200, cy, 6 + 11 * love, GOLD, love); rays(200, cy, 20, 20 + 34 * love, 24, love * 0.9); for (let n = 0; n < 5; n++) { const t = (now * 0.12 + n / 5) % 1; ring(200, cy, 24 + t * 110, GOLD, 0.65 * (1 - t) * love, 1.4); }
});
