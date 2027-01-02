// 《中庸》第 3 章的画面：最高的德行 = 最高的山顶上一点不灭的金光，道 = 通上去的金线；很少有人走得到，路长满了草。
// 谁是哪种光照第 1、2 章：君子和道 金，一般人 蓝白，心里都有天给的一小点金。
import { GOLD, L, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { mod, tools } from './doctrine-of-the-mean-2.js';

export const BEATS = [
  { at: '大概是最高的德行', set: 'mount', dur: 7, p: { up: 1 } },
  { at: '一般人很少能做到', set: 'mount', dur: 8, p: { up: 1, climb: 1 } },
  { at: '已经很久了', set: 'mount', dur: 8, p: { up: 1, climb: 1, old: 1 } },
];
const START = { mount: { up: 0, climb: 0, old: 0 } };

const F = 236, TOP = [246, 70];
/** 山的轮廓，和盘上去的路（从山脚 0 到山顶 1） */
const RIDGE = [[-60, F], [-14, 214], [22, 208], [52, 188], [84, 178], [104, 156], [138, 148], [164, 122], [188, 114], [212, 88], [230, 80], [246, 68], [262, 82], [274, 104], [294, 118], [306, 146], [334, 160], [352, 188], [386, 200], [410, 222], [452, F]];
/** 山上的几道沟脊 */
const FOLDS = [[[212, 88], [204, 122], [172, 152], [160, 190], [128, F]], [[246, 70], [238, 110], [250, 146], [230, 186], [236, F]], [[274, 104], [286, 146], [282, 182], [306, 212], [312, F]], [[138, 148], [122, 178], [92, 200], [76, F]], [[334, 160], [336, 196], [362, F]]];
const PATH = (() => { const K = [[96, F + 8], [122, 222], [186, 214], [262, 208], [298, 190], [262, 176], [196, 172], [166, 154], [190, 138], [240, 134], [262, 118], [240, 106], [228, 94], [244, 84], [246, 74]], out = []; for (let i = 0; i < K.length - 1; i++) { const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)]; for (let m = 0; m < 14; m++) { const t = m / 14, h = (q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); out.push([h(0), h(1)]); } } return [...out, K.at(-1)]; })();
/** 走的人：[站在山脚哪里, 走到几成, 什么时候出发] */
const FOLK = (() => { const r = seeded(331), out = []; const stop = [0.89, 0.62, 0.47, 0.4, 0.33, 0.29, 0.24, 0.2, 0.16, 0.12, 0.09, 0.06]; for (let t = 0; t < 900 && out.length < 34; t++) { const x = 20 + r() * 360, y = F + 12 + r() * 34; if (out.every((o) => Math.hypot(o.x - x, (o.y - y) * 1.6) > 17)) out.push({ x, y, to: stop[out.length] ?? 0, t0: out.length * 0.12, q: r() }); } return out; })();
/** 路上长出来的草和小树 */
const WILD = (() => { const r = seeded(59); return Array.from({ length: 66 }, (_, n) => ({ u: 0.01 + (n / 66) * 0.93, d: (r() - 0.5) * 13, k: 0.6 + r() * 0.5, t: r(), tree: n % 6 === 2 })); })();

const sets = (K) => {
  const { fill, g, light, moon, path, seg, sky, hills } = K;
  const { along, glow, ground, one, tree, tuft, village } = tools(K);
  return {
    mount({ s, now, p, B }) {
      const climb = B.p.climb ? 1 : 0, old = B.p.old ? cl((s - 0.4) / 6.8) : 0, k = climb ? 1 : ramp(s, 1.6, 6);
      g.save(); g.translate(0, lerp(-64, 0, p.up)); sky(1);
      // 很久：月亮一次次地过去
      if (B.p.old) { const q = old * 3.25, u = mod(q, 1), a = Math.sin(Math.PI * u); moon(lerp(-10, 410, u), 104 - a * 84, Math.min(1, a * 2.4)); }
      hills(F, L, R, 1); ground(F); glow(...TOP, 230 * k, 150 * k, GOLD, 0.42);
      path(RIDGE); g.closePath(); fill('#1a2747'); path(RIDGE); K.ink(PALE, 0.95, 1.5);
      for (const f of FOLDS) { path(f); K.ink(PALE, 0.4, 0.9); f.slice(1).forEach(([x, y], n) => { for (let m = 0; m < 5; m++) { const t = m / 5, X = lerp(f[n][0], x, t), Y = lerp(f[n][1], y, t); seg(X, Y, X + 7 + n * 3, Y + 9 + n * 3, PALE, 0.2, 0.7); } }); } for (const [x, y, q] of [[68, 208, 0.5], [132, 192, 0.42], [350, 218, 0.5], [214, 194, 0.4], [322, 182, 0.36], [28, 226, 0.55], [214, 154, 0.3]]) tree(x, y, q, now);
      const lit = lerp(1, 0.2, old), n = Math.floor(lerp(0, PATH.length, k)); if (n > 1) { const T = PATH.slice(PATH.length - n); path(T); K.ink(GOLD, 0.18 * lit, 8); T.forEach(([x, y], m) => { if (!m) return; seg(...T[m - 1], x, y, GOLD, 0.95 * lit, lerp(1.4, 4.4, cl((y - 70) / 170))); }); }
      village(F, now, 200, 0.6);
      if (old) for (const w of WILD) { const [x, y] = along(PATH, w.u), q = ramp(old, w.t * 0.7, w.t * 0.7 + 0.3); if (w.tree) tree(x + w.d, y + 3, 0.4 * w.k * q, now); else if (q > 0.05) tuft(x + w.d * 0.5, y + 3, lerp(0.45, 1, cl((y - 70) / 160)) * w.k * q, now, 0.95); }
      glow(...TOP, 60 * k, 60 * k, GOLD, 0.6); light(...TOP, lerp(3, 9, k), GOLD, 1);
      for (const o of FOLK) {
        // 出发，走到走不动的地方；后来都下山了
        const go = o.to ? (B.p.old ? 1 - ramp(old, 0.05 + o.q * 0.2, 0.4 + o.q * 0.2) : climb * ramp(s, 0.4 + o.t0, 4.2 + o.t0 + 2 * o.to)) : 0, [px, py] = along(PATH, o.to * Math.max(0, go * 1.12 - 0.12)), h = cl(go / 0.12);
        const x = lerp(o.x, px, h), y = lerp(o.y, py - 4, h), top = o.to > 0.8 ? ramp(go, 0.9, 1) : 0; one(x, y, lerp(4.4, 3.8, h), 0.45 + 0.55 * top);
      }
      g.restore();
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
