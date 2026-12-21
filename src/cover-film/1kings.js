// 殿一根柱一根柱地立起来；盖好以后，地裂成两半。
import { GOLD, LAMP, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ g, fill, hills, ink, path, sky, ground, temple, rays, crowd }) => ({ s }) => {
  sky(1); const up = ramp(s, 0.4, 4), c = ramp(s, 4.8, 6.8); hills(226, -420, 820, 0.7); rays(200, 128, 84, 128, 30, 0.45 * up, Math.PI * 1.05, Math.PI * 1.95); ground(230); temple(200, 232, 1.32, up);
  if (c > 0.01) { const P = [[200, 233], [192, 242], [207, 250], [194, 260], [209, 272], [197, 290], [206, 330]], l = P.map(([x, y], n) => [x - c * (2 + n * 3.4), y]), r = P.map(([x, y], n) => [x + c * (2 + n * 3.4), y]); path([...l, ...r.reverse()]); g.closePath(); fill('#04070f'); path(l); ink(GOLD, c, 1.8); path(r); ink(GOLD, c, 1.8); } crowd(12, (n) => { const d = n % 2 ? 1 : -1; return [200 + d * (18 + (n >> 1) * 15 + 12 * c), 246 + ((n >> 1) % 2) * 7, ramp(s, 1 + n * 0.2, 2 + n * 0.2), d < 0 ? GOLD : LAMP]; }, GOLD, 3.4);
});
