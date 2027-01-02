// 《念处经》第三章「观受」的画面。布景与光色照第一章（satiProps）。
// 三种感受 = 光脚走过的三片地：乐 开花的软草，苦 荆棘，不苦不乐 平平的沙地。颜色一路用到底：乐 粉，苦 红，不苦不乐 沙白。
// 「带着世俗诱饵的」原文就是鱼饵（āmisa）：水里一只钓钩挂着饵，鱼绕着它转；不带诱饵 = 钩没有了，鱼在月光里自己游。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, JADE, PINK, RED, RND } from './legacy/lotus-sutra-2.js';
import { satiProps } from './satipatthana-sutta-1.js';

export const BEATS = [
  { at: '我在感受乐受', set: 'walk', dur: 6.5, p: { k: 1 } },
  { at: '我在感受苦受', set: 'walk', dur: 6.5, p: { k: 2 } },
  { at: '我在感受不苦不乐', set: 'walk', dur: 6.5, p: { k: 3 } },
  { at: '我在感受世俗的乐受', set: 'bait', dur: 7, p: { hook: 1 } },
  { at: '我在感受非世俗的乐受', set: 'bait', dur: 7, p: { hook: 0 } },
  { at: '各分世俗的和非世俗的', set: 'six', dur: 7.5, p: { on: 1 } },
  { at: '感受里生起的现象', set: 'rings', dur: 7, p: { on: 1 } },
  { at: '心里确立了', set: 'pass', dur: 7, p: { on: 1 } },
];
const START = { walk: { k: 0 }, bait: { hook: 1 }, six: { on: 0 }, rings: { on: 0 }, pass: { on: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, seg, sky } = K;
  const T = satiProps(K), { veil, flood, ground, hills, grass, glow, rays, tree, blossom, soul, lamp, sitter, basin, thorns, prints, near, padFlower, night, stage } = T;
  const SAND = '226,212,184';
  /** 钓钩：线从上面垂下来，钩上一团饵 */
  const hook = (x, y, k, a = 1, top = -60) => veil(a, () => at(x, y, 0, () => { g.scale(k, k); seg(0, top, 0, -10, LAMP, 0.9, 1); g.beginPath(); g.moveTo(0, -10); g.lineTo(0, 6); g.arc(-7, 6, 7, 0, Math.PI * 0.95); g.lineTo(-10, 0); ink(PALE, 1, 2.2); g.beginPath(); g.moveTo(3, -4); g.bezierCurveTo(12, 0, 9, 12, 0, 13); g.bezierCurveTo(-8, 12, -6, 0, 3, -4); g.closePath(); fill('#e07a52'); ink(GOLD, 1, 1.2); }));
  const fish = (x, y, k, d, c = '#c8944a') => at(x, y, 0, () => { g.scale(k * d, k); const w = Math.sin(T.now * 5 + x * 0.01) * 3; g.beginPath(); g.moveTo(22, 0); g.quadraticCurveTo(8, -11, -12, -2); g.lineTo(-24, -9 + w); g.lineTo(-20, w * 0.5); g.lineTo(-24, 9 + w); g.lineTo(-12, 2); g.quadraticCurveTo(8, 11, 22, 0); g.closePath(); fill(c); ink(GOLD, 1, 1.2); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(3 - n * 6, 0, 5, -1.1, 1.1); ink(BODHI, 0.6, 0.9); } ell(14, -2, 1.3, 1.3); fill('#141a2e'); g.beginPath(); g.moveTo(4, -6); g.lineTo(-2, -12); g.lineTo(-6, -5); ink(GOLD, 1, 1.1); });
  const bloom = (x0, x1, y0, y1, q, n = 34) => { for (let k = 0; k < n; k++) { const x = lerp(x0, x1, RND[k + 11]), y = lerp(y0, y1, k / n), h = 9 + RND[k + 60] * 11, X = x + Math.sin(T.now + k) * 1.5; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1, y - h * 0.6, X, y - h); ink(JADE, 1, 1.2); blossom(X, y - h, 5.4 * q, k, k % 3 ? PINK : BODHI, 1); } };
  const speck = (x0, x1, y0, y1, n = 60) => { for (let k = 0; k < n; k++) { ell(lerp(x0, x1, RND[k]), lerp(y0, y1, RND[k + 80]), 1.6, 0.9); fill(`rgba(${SAND},0.6)`); } for (let k = 0; k < 7; k++) { const y = lerp(y0 + 4, y1 - 3, k / 6); g.beginPath(); g.moveTo(x0 + 6, y); g.quadraticCurveTo((x0 + x1) / 2, y - 4, x1 - 6, y + 1); ink(SAND, 0.35, 1); } };
  /** 左边一块岸，右边都是水，水面在 y */
  const shore = (y, x = 96) => { flood('#17406e', y); path([[L - 300, y - 20], [x, y - 20], [x + 20, y - 12], [x + 10, y + 16], [x - 4, 400], [L - 300, 400]]); g.closePath(); fill('#223a3a'); ink(JADE, 0.8, 1.3); const q = []; for (let u = x + 14; u <= R; u += 8) q.push([u, y + Math.sin(u * 0.05 + T.now) * 1.4]); path(q); ink(BODHI, 1, 1.7); };

  return stage({
    // 同一个人光着脚走过三片地：花草、荆棘、沙
    walk({ p }) { const k = p.k, X = [-60, 40, 200, 360], i = cl(Math.floor(k), 0, 2), x = lerp(X[i], X[i + 1], k - i); sky(1); near(1.55, x, 190, () => { moon(x + 74, 118, 0.85); hills(150); ground(164, '#17303a'); path([[118, 172], [282, 172], [296, 300], [104, 300]]); g.closePath(); fill('#3a2528'); path([[284, 172], [640, 172], [700, 300], [298, 300]]); g.closePath(); fill('#8c7c62'); speck(300, 640, 176, 280, 150); for (const [a, b] of [[-160, 0.8], [-100, 0.7], [500, 0.8], [590, 0.9]]) tree(a, 178, b); const f = cl(k * 1.4); bloom(-190, 116, 178, 208, f, 50); thorns(140, 204, 50, 34); thorns(200, 198, 60, 40); thorns(262, 206, 50, 34); prints((q) => [lerp(-160, 372, q), 226], 42, (x + 160) / 532); bloom(-190, 104, 238, 286, f, 46); thorns(164, 268, 60, 32); thorns(234, 272, 60, 34);
      const j = Math.round(k), m = 1 - Math.min(1, Math.abs(k - j) * 2.4), c = [LAMP, PINK, RED, SAND][j], y = 212 - (j === 2 ? Math.abs(Math.sin(T.now * 7)) * 3 : 0); glow(x, y, 46, c, 0.6 * m); if (j === 2) for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU, r = 18 + 4 * Math.sin(T.now * 6 + n * 2); seg(x + Math.cos(a) * 10, y + Math.sin(a) * 10, x + Math.cos(a) * r, y + Math.sin(a) * r, RED, m, 1.5); } if (j === 1) for (let n = 0; n < 9; n++) { const v = (T.now * 0.25 + n / 9) % 1; blossom(x + Math.sin(n * 2.4) * (10 + v * 26), y - v * 46, 4.4, n + v * 4, PINK, m * Math.sin(v * Math.PI)); } soul(x, y, 6.4, GOLD); }); },
    // 带诱饵的乐：钓钩挂着饵，鱼绕着转；不带诱饵的乐：没有钩，鱼在月光和莲花中间自己游
    bait({ p }) { const h = p.hook, f = 1 - h; night({ mx: 300, my: 34, y: 96 }); shore(124); tree(16, 118, 0.95); sitter(74, 116, { w: 24, r: 6.4, gold: 1 }); for (let n = 0; n < 40; n++) { const x = 130 + RND[n] * 690, y = 136 + RND[n + 40] * 150; seg(x - 9, y, x + 9, y, LAMP, 0.2, 1); }
      veil(h, () => { seg(338, 122, 240, 60, '176,146,84', 1, 4); for (let n = 1; n < 7; n++) { const q = n / 7, x = lerp(338, 240, q), y = lerp(122, 60, q); seg(x - 2, y + 3, x + 2, y - 3, '96,72,36', 1, 1.4); } for (const [x, y, w, z] of [[322, 122, 20, 13], [356, 124, 22, 14], [338, 128, 26, 13]]) { ell(x, y, w, z); fill('#4a4a60'); ink(PALE, 0.9, 1.1); g.beginPath(); g.ellipse(x, y, w * 0.7, z * 0.6, 0, 3.5, 4.8); ink(PALE, 0.5, 1); } }); glow(240, 200, 50, '224,122,82', 0.6 * h); hook(240, 196, 1.5, h, -91); if (f > 0) { for (let n = 0; n < 8; n++) seg(286 - n * 4, 134 + n * 17, 314 + n * 4, 134 + n * 17, GOLD, f * (0.75 - n * 0.07), 1.6); for (const [x, w] of [[196, 44], [382, 40], [540, 44], [690, 40]]) padFlower(x, 133, w, f, f); }
      const a = T.now * 0.9, x = lerp(240 + Math.cos(a) * 74, 250 + Math.cos(a * 0.45) * 100, f), y = lerp(204 + Math.sin(a) * 36, 214 + Math.sin(a * 0.9) * 40, f), d = lerp(-Math.sin(a), -Math.sin(a * 0.45), f) >= 0 ? 1 : -1; fish(x, y, 1.15, d); for (let n = 0; n < 4; n++) { const b = a * 0.5 + n * 1.6; fish(520 + n * 80 + Math.cos(b) * 30, 180 + (n % 3) * 34, 0.8, Math.sin(b) < 0 ? 1 : -1, '#6a8ab0'); } for (let n = 0; n < 5; n++) { const v = (T.now * 0.3 + n / 5) % 1; ell(x + d * 20 + n * 2, y - v * 60, 1.4 + v * 2, 1.4 + v * 2); ink(LAMP, f * (1 - v), 1.1); } },
    // 合起来六种：上排没有钩，下排有钩；三列是莲花、荆棘、沙
    six({ s }) { sky(1); moon(354, 26, 0.8); hills(70); ground(82, '#17303a'); grass(88, 280, 150); for (const [x, k] of [[-70, 1], [-200, 1.1], [-330, 1], [476, 1], [610, 1.1], [740, 1]]) tree(x, 200, k); for (let r = 0; r < 2; r++) for (let n = 0; n < 3; n++) { const x = 84 + n * 116, y = 128 + r * 96, q = ramp(s, 0.4 + (r * 3 + n) * 0.8, 1.4 + (r * 3 + n) * 0.8); glow(x, y, 74, [PINK, RED, SAND][n], 0.5 * q); basin(x, y, 40, () => { if (n === 2) { ell(x, y, 40, 12); fill('#8c7c62'); speck(x - 38, x + 38, y - 10, y + 10, 34); } }, n === 1 ? '#3a2528' : '#17406e'); veil(0.25 + 0.75 * q, () => { if (n === 0) padFlower(x, y + 2, 46, q); if (n === 1) thorns(x, y + 6, 46, 30); }); if (r) hook(x + 34, y - 12 - 14 * (1 - q), 0.8, q, -34); } },
    // 生起又消逝：水面上一圈圈粉的、红的、沙白的水纹，起来，散掉
    rings({ s }) { night({ mx: 330, y: 104 }); shore(128, 70); tree(2, 122, 0.95); sitter(52, 122, { w: 24, r: 6.4, gold: 1 }); const t = ramp(s, 0.2, 2); for (let n = 0; n < 24; n++) { const v = (T.now * 0.13 + RND[n + 5]) % 1, x = n < 14 ? 116 + ((n * 97) % 272) : 420 + (n - 14) * 40, y = 152 + ((n * 53) % 112), c = [PINK, RED, SAND][n % 3], a = Math.sin(v * Math.PI) * t; if (v < 0.5) { glow(x, y, 20, c, a * 0.8); ell(x, y, 3 + v * 4, 2 + v * 2); fill(`rgba(${c},${a})`); } for (let m = 0; m < 3; m++) { const r = v * 46 - m * 9; if (r > 0) { ell(x, y, r, r * 0.32); ink(c, a * (1 - m * 0.25), 1.8); } } } },
    // 只是知道「有感受」：风把花瓣、刺枝、沙子吹过去，一样也没有挂住，灯火是直的
    pass({ s }) { night({ mx: 330, my: 34, y: 142 }); tree(52, 194, 1.25); const t = ramp(s, 0, 1); sitter(200, 234, { w: 32, r: 8, gold: 1 }); lamp(262, 240, 1.3, 1, 0); rays(200, 221, 16, 26, 22, GOLD, ramp(s, 3, 5) * 0.8, 1); for (let n = 0; n < 48; n++) { const v = (T.now * (0.07 + RND[n] * 0.03) + RND[n + 90]) % 1, x = lerp(L, R, v), y0 = 92 + RND[n + 30] * 150, d = Math.exp(-(((x - 226) / 80) ** 2)), y = y0 + Math.sin(v * 22 + n) * 7 - d * Math.max(0, y0 - 150) * 0.75; if (n % 3 === 0) blossom(x, y, 9, v * 20 + n, PINK, t); else if (n % 3 === 1) at(x, y, v * 16 + n, () => { seg(-14, 0, 14, 0, '112,70,54', t, 2.6); for (const e of [-10, -3, 4, 10]) seg(e, 0, e + 4, e % 4 ? -7 : 7, RED, t, 1.6); }); else for (let m = 0; m < 4; m++) { ell(x + m * 5, y + Math.sin(m * 2 + n) * 4, 1.8, 1.3); fill(`rgba(${SAND},${t})`); } } },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
