// 火苗落到十二点光上；光沿着地面一路传到远处的大城。
import { GOLD, LAMP, PALE, cl, lerp, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7.5, ({ ell, fill, ink, light, seg, sky, flame, curve, house }) => ({ s }) => {
  sky(1); const R0 = 330, cy = 540, P = (a, r = R0) => [200 + Math.cos(a) * r, cy + Math.sin(a) * r]; ell(200, cy, R0, R0); fill('#16223f'); ink(GOLD, 1, 1.9); for (let n = -5; n <= 5; n++) { const a = -Math.PI / 2 + n * 0.085; seg(...P(a), ...P(a, R0 - 60), PALE, 0.3, 0.8); } for (let n = 1; n < 4; n++) { ell(200, cy, R0 - n * 16, R0 - n * 16); ink(PALE, 0.35, 0.8); }
  const A = -Math.PI / 2 + 0.3, B = -Math.PI / 2 - 0.31, go = ramp(s, 2.8, 6); for (let n = 0; n < 12; n++) { const x = 238 + (n % 6) * 16, y = 206 + (n > 5 ? 13 : 0) + Math.abs(n % 6 - 2.5) * 1, t = cl((s - 0.2 - (n % 5) * 0.12) / 1.5); light(x, y, 3, LAMP, 1); flame(x, lerp(30, y - 7, t * t), 20, 1 - 0.3 * go); }
  for (const [n, w, h] of [[0, 18, 30], [1, 22, 46], [2, 20, 38], [3, 24, 54], [4, 18, 32]]) { const [x, y] = P(B + (n - 2) * 0.062); house(x, y + 3, w, h, go > 0.94 ? 1 : 0.1); } const F = (k) => { const a = lerp(A, B, k); return P(a, R0 + Math.abs(Math.sin(k * Math.PI * 4)) * 26 + 6); }; curve(F, 0, go, GOLD, 1, 1.9); for (let n = 0; n < 5; n++) if (go > n / 4 - 0.02) light(...P(lerp(A, B, n / 4), R0 + 4), 4.4, GOLD, 1); light(...F(go), 5, GOLD, go > 0 ? 1 : 0);
});
