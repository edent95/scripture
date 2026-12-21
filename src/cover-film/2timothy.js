// 一点光跑完长长的路，停在书卷和冠旁边。
import { GOLD, LAMP, PALE, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ at, ell, fill, hills, ink, light, seg, sky, box, ground, crown, rays, curve }) => ({ s }) => {
  sky(1); hills(170, -420, 820, 0.8); ground(174); const k = ramp(s, 0.3, 4.4), F = (q) => [200 + Math.sin(q * 7 + 0.4) * 122 * (1 - q) ** 0.8, lerp(262, 176, q)]; for (const o of [-7, 7]) curve((q) => { const [x, y] = F(q); return [x + o * 0.3, y + o * (0.1 + (1 - q) * 0.9)]; }, 0, 1, PALE, 0.6, 1); curve(F, 0, k, GOLD, 1, 2); const p = F(k); light(p[0], p[1] - 4, 5.6, GOLD, 1);
  const e = ramp(s, 4, 6); rays(200, 112, 48, 48 + 30 * e, 30, 0.75 * e); light(200, 112, 16, GOLD, 0.6 * e); for (const [x, y] of [[158, 148], [242, 148], [200, 148]]) at(x, y, 0, () => { box(-26, -9, 52, 18, '#22345c', 1, GOLD, 1.5); ell(-26, 0, 5, 9); fill('#0e1730'); ink(GOLD, 1, 1.4); ell(26, 0, 5, 9); fill('#1d2b4c'); ink(GOLD, 1, 1.4); ell(26, 0, 2.4, 4.6); ink(GOLD, 0.9, 0.9); seg(-6, -9, -6, 9, LAMP, 0.8, 1.6); }); crown(200, 134, 1.55, 0.25 + 0.75 * e);
});
