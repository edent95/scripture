// 中间一点光先亮，然后一圈圈推出去：一间屋、一座城、整个天下。
import { GOLD, PALE, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, at, hills, light, ring, sky, ground, rays, house }) => ({ s, now }) => {
  sky(1); hills(248, -420, 820, 0.6); ground(252); const cy = 156; [[26, 0.3], [50, 1.5], [76, 2.7], [103, 3.9]].forEach(([r, t], n) => { const on = ramp(s, t, t + 1.3); for (let q = 0; q < 3; q++) ring(200, cy, (r - q * 2.6) * (0.75 + 0.25 * on), q ? PALE : GOLD, on * (q ? 0.4 : 1), q ? 0.7 : 1.8); if (!n) return; const m = [0, 6, 12, 24][n]; for (let q = 0; q < m; q++) { const a = (q / m) * TAU - Math.PI / 2 + n * 0.13; at(200 + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12), 0, () => { g.globalAlpha = on; house(0, 6, [0, 11, 9, 7][n], [0, 10, 8, 6][n], 0.45); g.globalAlpha = 1; }); } });
  light(200, cy, 8 + Math.sin(now * 2) * 0.5, GOLD, ramp(s, 0, 0.8)); rays(200, cy, 13, 21, 16, 0.9);
});
