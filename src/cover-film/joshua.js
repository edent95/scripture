// 号角响起来，声音一圈圈过去，城墙塌了。
import { GOLD, LAMP, cl, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, ell, hills, ink, sky, ground, bricks, horn, house, crowd }) => ({ s, now }) => {
  sky(1); hills(228, -420, 820, 0.7); ground(232); const fall = cl((s - 2.6) / 2.6); for (let n = 0; n < 6; n++) { const t = (now * 0.5 + n / 6) % 1; g.beginPath(); g.arc(166, 158, 12 + t * 118, -1.15, 0.5); ink(GOLD, 0.9 * (1 - t) * ramp(s, 0.5, 1.2), 1.7); }
  for (const [x, w, h] of [[266, 26, 72], [300, 30, 92], [336, 28, 66]]) house(x, 226, w, h * 0.8, 0.7); bricks(222, 232, 9, 8, 18, 12, (c, r) => { const t = cl(fall * 1.9 - ((c * 5 + r * 3) % 9) * 0.09), v = (c * 7 + r * 11) % 5; if (r < 1 + (c > 5 ? 2 : 0)) return [0, 0, 0]; return [-(8 + v * 9) * t, ((r - 0.3) * 12 - (v % 3) * 7) * t * t, t * (v - 2) * 0.7]; });
  if (fall > 0.1) for (let n = 0; n < 12; n++) { const t = cl(fall * 1.3 - n * 0.02), x = 196 + n * 14, r = (7 + (n % 4) * 5) * t; ell(x, 232 - r * 0.6, r, r * 0.7); ink(LAMP, 0.5, 1); } horn(58, 194, 1.08, -0.06); crowd(7, (n) => [54 + n * 17, 226 - (n % 2) * 5], GOLD, 3.4);
});
