// 《中庸》第 5 章的画面：只有一句叹息。道 = 金线的路，别人 = 蓝白光，孔子 = 金光（和《论语》一致）。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { RND, tools } from './doctrine-of-the-mean-2.js';

export const BEATS = [
  { at: '有人做过了头', set: 'cross', dur: 7.5, p: {} },
  { at: '恐怕是推行不开了吧', set: 'sigh', dur: 8, p: {} },
];
const START = { cross: {}, sigh: {} };

const F0 = 112, Y0 = (u) => F0 + 186 * u ** 1.3, X0 = (u) => 200 + Math.sin(u * 5 + 0.6) * (5 + 46 * u), W0 = (u) => 2 + 26 * u ** 1.2;
const GREENS = (() => { const r = seeded(83), out = []; for (let t = 0; t < 4000 && out.length < 170; t++) { const u = 0.03 + r() * 0.97, x = L + r() * (R - L), off = Math.abs(x - X0(u)) - W0(u); if (off > 5 && out.every((o) => Math.hypot((o.x - x) / 2, Y0(o.u) - Y0(u)) > 6 + 8 * u)) out.push({ u, x, tree: off > 26 && u < 0.72 && r() < 0.17 }); } return out.sort((a, b) => a.u - b.u); })();
const FOLK = Array.from({ length: 30 }, (_, n) => ({ x: L + 20 + n * 41 + (RND[n][0] - 0.5) * 22, over: n % 2, q: RND[n][1], z: RND[n][2] }));

const sets = (K) => {
  const { ell, fill, g, hills, ink, moon, path, sky } = K;
  const { glow, ground, hut, one, sage, tree, tuft, way } = tools(K);
  return {
    /** 一条金路横在中间：有人从这边走来，还没走到就停了；有人一脚跨过去，走到那一边去了。路上空着 */
    cross({ s, now }) {
      const F = 128, y = (x) => 206 + Math.sin(x * 0.012) * 9; sky(1); hills(F, L, R, 0.9); ground(F); for (let n = 0; n < 9; n++) { const x = L + 40 + n * 146; hut(x, F + 5, 0.72, 0.7); tree(x + 66, F + 5, 0.75, now); }
      const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y(x)]); path(pts); ink(GOLD, 0.16, 40); path(pts); ink(GOLD, 0.34, 25); for (const e of [-13, 13]) { path(pts.map(([a, b]) => [a, b + e])); ink(GOLD, 0.95, 1.5); }
      for (const o of FOLK) { const k = ramp(s, 0.3 + o.q, 5 + o.q * 1.4), to = o.over ? y(o.x) + 38 + o.z * 22 : y(o.x) - 27 - o.z * 16, Y = lerp(148 + o.z * 8, to, k); for (let q = 156; q < Y - 7; q += 9) { ell(o.x + ((q / 9) % 2 < 1 ? -2 : 2), q, 1.4, 2.2); fill(`rgba(${LAMP},0.5)`); } one(o.x, Y, lerp(4, 5.6, k), 0.4); }
    },
    /** 路从远处一段一段暗下来，草长上去，只剩他脚边还亮着 */
    sigh({ s, now }) {
      const k = ramp(s, 0.6, 6.6); sky(lerp(1, 0.75, k)); moon(lerp(306, 336, k), lerp(56, 84, k), 0.95); hills(F0, L, R, 0.9); ground(F0);
      const pts = []; for (let u = 0; u <= 1.02; u += 0.02) pts.push([X0(u), Y0(u), W0(u)]); const cut = Math.round(lerp(0, 34, k)); way(pts, 0, 0.7); way(pts.slice(cut), 1);
      for (let n = 0; n < 34; n++) { const u = 0.05 + n * 0.019, q = ramp(k, u * 1.15, u * 1.15 + 0.16); if (q > 0.03) tuft(X0(u) + (RND[n][0] - 0.5) * W0(u) * 1.8, Y0(u), (0.45 + 0.95 * u) * q, now, 0.95); }
      for (const o of GREENS) { if (o.tree) tree(o.x, Y0(o.u), 0.4 + 0.75 * o.u, now); else tuft(o.x, Y0(o.u), 0.45 + 0.85 * o.u, now); }
      const x = X0(0.8), y = Y0(0.8); glow(x, y, 120, 60, GOLD, 0.45); sage(x, y - 8, 9, now);
      // 叹的那一口气
      for (let n = 0; n < 3; n++) { const t = cl((s - 1 - n * 0.7) / 4.4), a = Math.sin(Math.PI * t); if (a > 0.02) { g.beginPath(); for (let q = 0; q <= 40; q += 4) g.lineTo(x + 14 + t * 62 + q, y - 20 - t * 26 - n * 7 + Math.sin(q * 0.16 + n) * 3); ink(PALE, 0.7 * a, 1.2); } }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
