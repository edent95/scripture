// 桥从两岸往中间长，合上了；桥顶的灯点亮，一点点光走过河。
import { GOLD, LAMP, PALE, cl, ramp } from '../story-film/kit.js';
import { cover } from './cover.js';
export default cover(7, ({ g, hills, ink, moon, path, seg, sky, water, lamp, crowd }) => ({ s, now }) => {
  sky(1); moon(200, 78, ramp(s, 0.2, 2.4), 0); hills(196, -420, 820, 0.7); water(0, 8, 0.03, 204); const k = ramp(s, 0.6, 3.4), A = (t) => 196 - Math.sin(Math.PI * t) * 46;
  for (const d of [0, 1]) { const T = (q) => (d ? 1 - q * 0.5 * k : q * 0.5 * k); for (const [o, c, w] of [[0, GOLD, 2], [9, GOLD, 1.2], [-13, PALE, 1.1]]) { const p = []; for (let q = 0; q <= 1.001; q += 0.05) p.push([40 + 320 * T(q), A(T(q)) + o]); path(p); ink(c, 1, w); } for (let q = 0; q <= 1; q += 0.09) { const x = 40 + 320 * T(q); seg(x, A(T(q)), x, A(T(q)) - 13, GOLD, 0.85, 1.2); seg(x, A(T(q)) + 1, x, A(T(q)) + 9, PALE, 0.6, 0.8); } }
  for (const [x, r] of [[116, 24], [200, 34], [284, 24]]) { const t = ramp(s, 1.6, 3.4); g.beginPath(); g.arc(x, 214, r, Math.PI, Math.PI + Math.PI * t); ink(GOLD, 0.95, 1.6); g.beginPath(); g.arc(x, 214, r - 5, Math.PI, Math.PI + Math.PI * t); ink(PALE, 0.5, 0.8); }
  lamp(200, 148, 0.8, ramp(s, 3.2, 4)); crowd(9, (n) => { const t = cl((s - 3.2 - n * 0.3) / 3.4) * (1 - n * 0.085); return t > 0 && [40 + 320 * t, A(t) - 6, 1, n % 3 ? LAMP : GOLD]; }, LAMP, 3);
  for (let n = 0; n < 8; n++) { const w = 7 + n * 2.4 + Math.sin(now * 1.7 + n) * 3; seg(200 - w, 224 + n * 6, 200 + w, 224 + n * 6, GOLD, 0.6 - n * 0.06, 1); }
});
