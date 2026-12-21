// 宝池里的莲花一朵朵开，西边的光照过来。
import { GOLD, LAMP, PALE, TAU, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ ell, fill, ink, light, ring, seg, sky, water, lotus, rays }) => ({ s, now }) => {
  sky(1); const up = ramp(s, 0.3, 4); rays(200, 176, 48 * up, 170 * up, 40, 0.5 * up, Math.PI, TAU); for (let n = 0; n < 5; n++) ring(200, 176, (46 - n * 8) * up, GOLD, 0.9 - n * 0.15, n ? 0.8 : 1.6); light(200, 172, 12 * up, GOLD, up);
  water(0, 8, 0.02, 178);
  for (let n = 0; n < 9; n++) { const w = (8 + n * 3) * up + Math.sin(now * 1.5 + n) * 3; seg(200 - w, 188 + n * 7, 200 + w, 188 + n * 7, GOLD, 0.6 - n * 0.05, 1); }
  for (const [x, y, r, t, c] of [[98, 208, 24, 1, PALE], [304, 206, 24, 1.5, LAMP], [142, 232, 32, 2, LAMP], [262, 234, 32, 2.5, PALE], [200, 250, 48, 1.4, GOLD]]) { const o = ramp(s, t, t + 2.4); ell(x, y + 2, r * 1.15, r * 0.2); fill('#0e1730'); ink(c, 0.6, 0.9); lotus(x, y, r, 0.12 + 0.88 * o, c); if (o > 0.4) light(x, y - r * 0.9, r * 0.09, GOLD, o); }
});
