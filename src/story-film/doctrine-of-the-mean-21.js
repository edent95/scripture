// 《中庸》第 21 章的画面：心里先有火，四周就看清了（性）；先有人一路点灯照给他看，他自己心里也亮了（教）；两条路走到同一个山顶。
// 天生真诚的人 = 金光；学着来的人 = 蓝白光，心里的金一点点满起来；道理照出来的明 = 金色的亮。
import { GOLD, L, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ORA, RND } from './doctrine-of-the-mean-2.js';
import { EARTH, gov } from './doctrine-of-the-mean-20.js';

export const BEATS = [
  { at: '由真诚而自然明白', set: 'inner', dur: 8, p: {} },
  { at: '由明白而做到真诚', set: 'taught', dur: 8.5, p: {} },
  { at: '前一种人', set: 'peak', dur: 7.5, p: {} },
  { at: '后一种人', set: 'peak', dur: 8.5, p: { both: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.peak = { both: 0 };

const sets = (K) => {
  const { ell, fill, g, ink, light, path, seg } = K;
  const { bez, flame, glow, home, hut, land, millet, pot, pupil, sage, stone, tree, village, way } = gov(K);
  /** 四周的黑：只在 (x, y) 旁边 r 以内看得见 */
  const dark = (x, y, r, a = 0.93) => { const q = g.createRadialGradient(x, y, r * 0.25, x, y, r); q.addColorStop(0, 'rgba(5,8,18,0)'); q.addColorStop(1, `rgba(5,8,18,${a})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); };
  const lampOn = (x, y, h, k, now) => { const w = h * 0.62; path([[x - w * 1.3, y + 3], [x - w * 0.8, y - 3], [x + w * 0.8, y - 3], [x + w * 1.3, y + 3]]); g.closePath(); fill('#4a3c30'); ink(EARTH, 0.9, 1); g.beginPath(); g.moveTo(x - w, y - 7); g.quadraticCurveTo(x - w * 0.7, y - 2, x, y - 2); g.quadraticCurveTo(x + w * 0.7, y - 2, x + w, y - 7); g.closePath(); fill('#5a463a'); ink(ORA, 1, 1.1); if (k > 0.02) { glow(x, y - 10, 46 * k, 40 * k, ORA, 0.6); flame(x, y - 6, 0.7 * k, now + x); } };
  return {
    /** 起先一片漆黑，只有他心里那点火；火旺起来，屋、树、田、石头、路，一样样都看见了 */
    inner({ s, now }) {
      const F = 208, k = ramp(s, 0.8, 7), X = 200, Y = F + 14; land(F); village(F, now, 190, 0.5); hut(70, F + 2, 1.5, 0.6); tree(134, F + 2, 1.5, now); tree(352, F + 2, 1.7, now); for (let n = 0; n < 8; n++) millet(258 + n * 10, F + 8, 1.1, now); const P = []; for (let u = 0; u <= 1; u += 0.05) P.push([200 + Math.sin(u * 4) * 60 * (1 - u), lerp(300, F, u ** 0.7), lerp(20, 3, u)]); way(P, 0.25 + 0.5 * k); stone(118, F + 44, 15); stone(296, F + 54, 13); pot(28, F + 18, 26);
      dark(X, Y, lerp(42, 760, k * k), lerp(0.96, 0.1, k)); glow(X, Y, lerp(40, 210, k), lerp(40, 130, k), GOLD, 0.5); sage(X, Y, lerp(7, 12, k), now);
    },
    /** 走在前面的人把陶灯一盏盏点在路边；他看清了路，一盏一盏跟过去，到屋里时自己心里也亮了 */
    taught({ s, now }) {
      const F = 176, k = cl((s - 1) / 6.6), A = bez(20, 262, 150, 296, 176, 236, 20).concat(bez(176, 236, 204, 190, 322, 214, 20).slice(1)), pt = (t) => { const m = cl(t) * (A.length - 1), i = Math.min(A.length - 2, Math.floor(m)); return [lerp(A[i][0], A[i + 1][0], m - i), lerp(A[i][1], A[i + 1][1], m - i)]; }; land(F); village(F, now, 215, 0.3); tree(34, F + 2, 1.3, now); tree(130, F + 2, 1.1, now);
      path(A); ink('150,122,70', 0.5, 17); path(A); ink(GOLD, 0.25, 1); stone(92, 238, 12); stone(236, 256, 14); const done = ramp(s, 7, 8.2); home(338, 204, 44, 62); lampOn(352, 203, 17, 1, now);
      const lead = cl(ramp(s, 0, 5.4)); dark(...pt(lerp(0, 1, lead)), lerp(130, 420, lead), lerp(0.72, 0.12, lead)); [0.1, 0.28, 0.46, 0.64, 0.82].forEach((t, n) => { const [x, y] = pt(t); lampOn(x + (n > 2 ? 0 : 6), y - 15 + (n > 2 ? 34 : 0), 17, ramp(lead, t, t + 0.08), now); }); const [tx, ty] = pt(lead); sage(lerp(tx, 330, ramp(s, 5.4, 6.4)), lerp(ty, 190, ramp(s, 5.4, 6.4)) - 8, 8, now);
      const [x, y] = pt(k * 0.97); glow(x, y - 9, 110 * done, 80 * done, GOLD, 0.6); pupil(x, y - 9, 10.5, now, 0.3 + 6.7 * k * k);
    },
    /** 一座山，两边两条路。左边的人自己带着光，走到哪里亮到哪里；右边的人照着灯走，越走心里越亮。山顶上是同一片光 */
    peak({ s, now, B }) {
      const F = 226, two = B.p.both, a = two ? 1 : ramp(s, 0.3, 6.6), b = two ? ramp(s, 0, 6.6) : 0; land(F); village(F, now, 262, 0.5); const M = [[-10, F], [34, 206], [66, 196], [102, 164], [134, 152], [166, 122], [186, 112], [214, 112], [236, 124], [268, 154], [300, 166], [334, 198], [368, 208], [410, F]]; path(M); g.closePath(); fill('#1a2747'); path(M); ink(PALE, 0.95, 1.5); for (const [x0, y0, x1, y1] of [[186, 114, 176, 176], [214, 114, 226, 180], [134, 154, 120, 204], [268, 156, 280, 206], [66, 198, 58, 222], [334, 200, 342, 222]]) { seg(x0, y0, x1, y1, PALE, 0.35, 0.9); for (let n = 1; n < 5; n++) seg(lerp(x0, x1, n / 5), lerp(y0, y1, n / 5), lerp(x0, x1, n / 5) + 8, lerp(y0, y1, n / 5) + 10, PALE, 0.2, 0.7); }
      const side = (e) => { const q = (x) => 200 + e * x; return [...bez(q(172), F + 26, q(70), F + 14, q(116), 196, 14), ...bez(q(116), 196, q(136), 176, q(58), 168, 12).slice(1), ...bez(q(58), 168, q(22), 158, q(48), 134, 10).slice(1), [q(12), 109]]; }, at2 = (P, k) => { const m = cl(k) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)); return [lerp(P[i][0], P[i + 1][0], m - i), lerp(P[i][1], P[i + 1][1], m - i)]; };
      const A = side(-1), C = side(1); for (const P of [A, C]) { path(P); ink(PALE, 0.4, 1.6); } const go = (P, k) => { const Q = P.slice(0, Math.max(2, Math.ceil(k * P.length))); path(Q); ink(GOLD, 0.25, 9); path(Q); ink(GOLD, 0.95, 2.4); };
      for (const [x, y, t] of [[62, 194, 0.15], [100, 168, 0.4], [152, 146, 0.75]]) { const on = ramp(a, t, t + 0.2); glow(x, y - 14, 44 * on, 36 * on, GOLD, 0.55); tree(x, y + 2, 0.75, now, lerp(0.4, 1, on)); }
      const N = [0.12, 0.34, 0.56, 0.78]; N.forEach((t) => { const [x, y] = at2(C, t); lampOn(x + 10, y + 4, 12, two ? ramp(b, t - 0.16, t - 0.04) : 0, now); });
      const top = two ? ramp(s, 6, 8) : 0; glow(200, 104, 60 + 230 * top, 40 + 130 * top, GOLD, 0.2 * a + 0.5 * top); go(A, a); if (b > 0.02) go(C, b); const [x, y] = at2(A, a); glow(x, y - 8, 90, 64, GOLD, 0.45); const J = two ? ramp(s, 7, 8.2) : 0; sage(lerp(x, 188, J), y - 8 - 11 * J, 9, now); const [u, v] = at2(C, b); if (J < 1) pupil(u, v - 8, 9, now, 0.2 + 6.8 * b, 1 - J); if (J > 0) { glow(u, v - 8, 60, 50, GOLD, 0.5 * J); light(u, v - 8, 9, GOLD, J); }
      for (let n = 0; n < 40; n++) { const [c, d, e] = RND[n + 20], t = c * TAU, r = 40 + d * 190; ell(200 + Math.cos(t) * r, 104 - Math.abs(Math.sin(t)) * r * 0.6, 1 + e, 1 + e); fill(`rgba(${GOLD},${top * (0.5 + 0.4 * Math.sin(now * 2 + n))})`); }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
