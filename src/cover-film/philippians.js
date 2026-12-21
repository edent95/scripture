// 一点光沿着跑道一直往前，跑到尽头的冠。
import { GOLD, PALE, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(6.5, ({ at, ell, fill, hills, ink, light, seg, sky, ground, rays }) => ({ s, now }) => {
  sky(1); hills(150, -420, 820, 0.7); ground(150); for (let n = -3; n <= 3; n++) seg(200 + n * 5, 150, 200 + n * 62, 340, Math.abs(n) === 3 ? GOLD : PALE, Math.abs(n) === 3 ? 1 : 0.5, 1.3); for (let n = 0; n < 9; n++) { const t = ((n + now * 0.7 * (1 - ramp(s, 5, 6))) % 9) / 9, y = 150 + t * t * 150, w = (y - 150) * 0.97 + 15; seg(200 - w, y, 200 + w, y, PALE, 0.25, 0.9); }
  const k = ramp(s, 0.4, 5.2); for (let n = 0; n < 12; n++) { const q = Math.max(0, k - n * 0.03), y = lerp(262, 160, q ** 0.75); light(200, y, lerp(8, 3, q) * (1 - n * 0.07), GOLD, n ? 0.45 - n * 0.035 : 1); }
  seg(200, 150, 200, 112, GOLD, 1, 3); const e = ramp(s, 5, 6.4); light(200, 88, 12, GOLD, 0.4 + 0.6 * e); rays(200, 88, 34, 34 + 26 * e, 26, e); for (const d of [-1, 1]) for (let n = 0; n < 9; n++) { const a = Math.PI / 2 + d * (0.22 + n * 0.31); at(200 + Math.cos(a) * 25, 88 + Math.sin(a) * 25, a + (d > 0 ? 2.6 : 0.55), () => { ell(0, -6, 3.2, 8); fill('#4b5136'); ink(GOLD, 1, 1.1); }); }
});
