// 一点光半夜走出城门，走到远处的树下，树亮了起来。
import { GOLD, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, fill, hills, ink, light, ring, seg, sky, box, ground, tree, rays, curve }) => ({ s, now }) => {
  sky(1); hills(206, -420, 820, 0.8); ground(206); const go = ramp(s, 0.8, 4), aw = ramp(s, 4, 6.2), tx = 262;
  for (let n = 0; n < 5; n++) ring(tx, 134, 40 + n * 13 + Math.sin(now + n) * 1.5, GOLD, (0.55 - n * 0.09) * aw, 1); rays(tx, 134, 46, 104, 28, 0.55 * aw);
  tree(tx, 210, 128, 1, 5, (x, y) => { ell(x, y, 5.4, 4.6); fill(aw > 0.3 ? 'rgba(231,191,106,0.6)' : '#22345c'); ink(GOLD, 0.8, 0.9); });
  for (const x of [66, 124]) { box(x - 7, 118, 14, 88); for (let n = 0; n < 8; n++) seg(x - 7, 128 + n * 10, x + 7, 128 + n * 10, GOLD, 0.35, 0.7); ell(x, 114, 11, 6); fill('#22345c'); ink(GOLD, 1, 1.2); } for (const y of [98, 84, 70]) { g.beginPath(); g.moveTo(44, y + 5); g.quadraticCurveTo(95, y - 5, 146, y + 5); g.lineTo(146, y + 11); g.quadraticCurveTo(95, y + 1, 44, y + 11); g.closePath(); fill('#1d2b4c'); ink(GOLD, 1, 1.3); for (const x of [44, 146]) { ring(x, y + 8, 5, GOLD, 1, 1.2); } }
  const F = (k) => [lerp(95, tx - 6, k), 216 + Math.sin(k * Math.PI) * 24]; curve(F, 0, go, GOLD, 0.8, 1.3, 1); const [x, y] = F(go); light(x, y - 6, 5.4 + 2.4 * aw, GOLD, 1);
});
