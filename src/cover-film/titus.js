// 海里的长岛上，一座座城的灯依次点起来。
import { GOLD, PALE, TAU, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, fill, ink, light, moon, path, sky, water, curve, house }) => ({ s }) => {
  sky(1); moon(306, 72, 1, 0); water(0, 1, 0.05, 178); const S = (n) => { const p = []; for (let q = 0; q <= TAU; q += 0.1) p.push([200 + Math.cos(q) * (138 - n * 17) + Math.sin(q * 3) * 8, 206 - n * 12 + Math.sin(q) * (31 - n * 3.7) + Math.cos(q * 4) * 3]); return p; }; for (let n = 0; n < 6; n++) { path(S(n)); g.closePath(); fill(`rgb(${22 + n * 4},${34 + n * 5},${66 + n * 7})`); ink(n ? PALE : GOLD, n ? 0.6 : 1, n ? 1 : 2); } for (const [n, x, y] of [[0, 92, 200], [1, 136, 214], [2, 172, 184], [3, 214, 206], [4, 250, 180], [5, 300, 200]]) { const on = ramp(s, 0.6 + n * 0.85, 1.4 + n * 0.85); for (const [d, h] of [[-9, 14], [0, 21], [9, 12]]) house(x + d, y, 10, h, on); light(x, y - 25, 3.4, GOLD, on); if (n) { const q = [[92, 200], [136, 214], [172, 184], [214, 206], [250, 180]][n - 1]; curve((k) => [lerp(q[0], x, k), lerp(q[1], y, k) - Math.sin(Math.PI * k) * 9 + 3], 0, on, GOLD, 0.85, 1.2, 1); } } water(6, 9, 0.05, 178);
});
