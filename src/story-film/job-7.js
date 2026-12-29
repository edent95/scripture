// 《约伯记》第 7 章的画面：约伯接着说，从第 7 节起对上帝说。画他举的比方：等天黑的雇工、织布的梭子、散去的云、被看守的大海、靶子。
// 谁是哪种光见 job-kit.js：约伯 金，别的人 蓝白，走了的只剩一圈；上帝只画上面来的光。共用画法在 job-3.js。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, HOLY, RED } from './job-kit.js';
import { CLAY, LEAF, RND, WOOD, jobArt, mod } from './job-3.js';

export const BEATS = [
  { at: '人在地上，不就是服苦役吗', set: 'toil', dur: 8, p: {} },
  { at: '像奴隶喘着气盼望阴影', set: 'shade', dur: 8, p: {} },
  { at: '一个月又一个月的落空', set: 'months', dur: 8, p: {} },
  { at: '我翻来覆去，一直到天亮', set: 'toss', dur: 8, p: {} },
  { at: '我的皮肤结了痂', set: 'crust', dur: 8, p: {} },
  { at: '比织布的梭子还快', set: 'loom', dur: 8, p: {} },
  { at: '我的命不过是一阵风', set: 'breath', dur: 7.5, p: {} },
  { at: '你的眼睛转向我，我已经不在了', set: 'sought', dur: 7.5, p: {} },
  { at: '云彩消散，就过去了', set: 'cloud', dur: 8.5, p: {} },
  { at: '他不再回自己的家', set: 'home', dur: 8, p: {} },
  { at: '所以我也不管住自己的嘴了', set: 'speak', dur: 6.5, p: {} },
  { at: '我是海里的巨兽吗', set: 'beast', dur: 8, p: {} },
  { at: '你就用梦来惊吓我', set: 'dream', dur: 8, p: {} },
  { at: '别管我吧', set: 'alone', dur: 8, p: {} },
  { at: '人算什么', set: 'small', dur: 8.5, p: {} },
  { at: '连咽一口唾沫的工夫', set: 'follow', dur: 8, p: {} },
  { at: '你为什么拿我当你的靶子', set: 'target', dur: 8, p: {} },
  { at: '你为什么不赦免我的过犯', set: 'bundle', dur: 7.5, p: {} },
  { at: '我现在就要躺在尘土里了', set: 'dust', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, foam } = K, A = jobArt(K);
  const { above, along, bez, box, dim, glow, ground, house, land, part, poly, rock, shape, soul, tree } = A;
  const cloud = (x, y, w, a) => { if (a > 0.01) dim(a, () => { for (const [dx, dy, k] of [[-0.95, 7, 0.58], [0.95, 8, 0.52], [0, 0, 0.9]]) { ell(x + dx * w, y + dy, w * k, w * k * 0.56); fill('#33456f'); for (let n = 0; n < 5; n++) { ell(x + dx * w, y + dy + n * 1.4, w * k * (1 - n * 0.17), w * k * 0.56 * (1 - n * 0.17), 0, n ? 0.25 : Math.PI, n ? Math.PI - 0.5 : TAU); ink(n ? PALE : '236,242,255', n ? 0.3 : 0.95, n ? 0.6 : 1.3); } } }); };
  /** 从上面落到 (x, y) 的一束窄光 */
  const beam = (x, y, w, a, x0 = 200) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, -100, 0, y); q.addColorStop(0, `rgba(${HOLY},${0.55 * a})`); q.addColorStop(1, `rgba(${HOLY},${0.16 * a})`); path([[x0 - 12, -420], [x0 + 12, -420], [x + w, y], [x - w, y]]); g.closePath(); g.fillStyle = q; g.fill(); ell(x, y, w, w * 0.26); fill(`rgba(${HOLY},${0.3 * a})`); };
  return {
    toil({ s, now }) {
      const T = (x) => 232 - 0.42 * cl(x - 40, 0, 250); land(212, { day: 0.85, scrub: 0 }); A.sun(66, 56, 13, now);
      // 一队人背着砖筐，一个跟一个上坡，倒下，再回头，没有完的时候
      const P = []; for (let x = L; x <= R; x += 10) P.push([x, T(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#2c2834'); path(P); ink(CLAY, 0.95, 1.4); for (let r = 0; r < 9; r++) for (let n = 0; n < 60; n++) { const x = L + n * 21 + (r % 2) * 10, y = T(x) + 9 + r * 11; if (x > 60) seg(x, y, x + 16, T(x + 16) + 9 + r * 11, CLAY, 0.2, 0.8); } for (let r = 0; r < 3; r++) for (let n = 0; n < 12 - r; n++) box(296 + n * 15 + r * 7, 118 - r * 9, 14, 8, '#5a4038', CLAY, 0.95, 1);
      for (let n = 0; n < 9; n++) { const u = mod(now * 0.045 + n / 9, 1), x = lerp(-90, 290, u), y = T(x), b = Math.abs(Math.sin(now * 3 + n)) * 1.6, c = n === 4 ? GOLD : LAMP; light(x, y - 12 - b, 6.6, c, 1); poly([[x - 21, y - 21 - b], [x - 3, y - 25 - b], [x - 6, y - 9 - b], [x - 18, y - 7 - b]], '#4a3a30', WOOD, 1, 1.2); for (const d of [0, 7]) box(x - 19 + d, y - 29 - b, 7, 6, '#6a4a3e', CLAY, 1, 0.9); seg(x + 7, y, x + 11, y - 25, WOOD, 0.9, 1.6); }
    },

    shade({ s, now }) {
      const F = 186, k = cl(s / 7); land(F, { day: lerp(1, 0.55, k), scrub: 0 }); A.sun(lerp(300, 386, k), lerp(60, 172, k * k), 14, now, 1); g.fillStyle = '#3a3034'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, CLAY, 0.8, 1.2); for (let n = 0; n < 8; n++) seg(L, F + 12 + n * 11, R, F + 12 + n * 11, '20,16,26', 0.6, 2.6); // 日头往西落，树影越拉越长，一点点挪到他身上；他还在等工钱
      const l = lerp(60, 268, k); const q = g.createLinearGradient(290, 0, 290 - l, 0); q.addColorStop(0, 'rgba(6,8,20,.9)'); q.addColorStop(1, 'rgba(6,8,20,.55)'); path([[286, F + 14], [290 - l * 0.55, F + 28], [290 - l, F + 34], [290 - l - 8, F + 58], [290 - l * 0.5, F + 60], [286, F + 26]]); g.closePath(); g.fillStyle = q; g.fill(); tree(292, F + 18, 2, now);
      const on = cl((l - 170) / 60); soul(78, F + 34, 9.5, GOLD, now); glow(78, F + 34, 40 * on, 30 * on, LAMP, 0.4 * on); light(130, F + 24, 6.6, LAMP, 0.95); light(34, F + 26, 6.6, LAMP, 0.95); for (const [x, y, r] of [[96, F + 50, 0.9], [144, F + 42, 0.9]]) at(x, y, r, () => { seg(0, 0, 0, -34, WOOD, 1, 2.4); poly([[-2, -34], [13, -37], [15, -32], [-1, -29]], '#8a7a6a', CLAY, 1, 1); });
      ell(356, F + 46, 22, 6); fill('#4a3a30'); ink(WOOD, 1, 1.2); for (let n = 0; n < 5; n++) box(342 + n * 6, F + 40 - (n % 2) * 4, 6, 4, '#aab4cc', '244,248,255', 1, 0.9);
    },

    months({ s, now }) {
      const F = 214, k = cl(s / 7) * 6; land(F); // 一个月一只罐子，挨个倒过来，什么也没有
      K.moon(lerp(60, 340, k / 6), 62 - 22 * Math.sin(Math.PI * k / 6), 1); box(-400, F - 8, 1220, 8, '#4a3a34', WOOD, 1, 1.2); for (let n = -7; n < 13; n++) { const x = 50 + n * 60, u = ease(cl((k - n) * 1.4)); at(x + 4 * u, F - 8 - 22 * u, 2.2 * u, () => { g.translate(0, 13 * u); jar(0, 0, 46, 1); }); if (u > 0.9) { ell(x + 14, F + 14, 12, 3); ink(ASH, 0.65, 1); } } soul(200, F + 42, 8.5, GOLD, now, { a: 0.8 });
    },

    toss({ s, now }) {
      const F = 202, k = cl(s / 7.2); sky(1); dawn(0.75 * ramp(s, 6, 8)); for (let n = 0; n < 22; n++) { const t = n * 0.29 + now * 0.02 + k * 1.6; const x = 200 + Math.cos(t) * (120 + (n % 5) * 34), y = 60 + Math.sin(t) * (40 + (n % 4) * 24); if (y < F - 10) light(x, y, 1.6, LAMP, 0.9); } hills(F, L, R, 0.8); ground(F); A.bed(76, F + 40, 248); // 他在褥子前翻过来、翻过去，路线来回叠成一团，天才蒙蒙亮
      const f = (t) => [200 + Math.sin(t * 1.9) * 96 * (0.75 + 0.25 * Math.sin(t * 0.7)), F + 18 - Math.abs(Math.cos(t * 1.9)) * 24], n = Math.floor(k * 120), P = Array.from({ length: n + 2 }, (_, i) => f(i / 9)); path(P); ink(GOLD, 0.42, 1.4); const [x, y] = P.at(-1); soul(x, y, 9.5, GOLD, now);
    },

    crust({ s, now }) {
      const k = ramp(s, 0.4, 2.8), b = ramp(s, 3.8, 6.6); sky(0.6); g.fillStyle = '#4a3a36'; g.fillRect(L, 74, R - L, 600); seg(L, 74, R, 74, CLAY, 1, 1.6); // 干土慢慢结成一层壳，又从中间裂开
      for (let n = 0; n < 200; n++) { const [u, v, w] = RND[n], x = lerp(L, R, u), y = 84 + v * 220; ell(x, y, 2 + w * 3, 1.4 + w * 1.6); fill(`rgba(${CLAY},${0.12 + 0.18 * w})`); } A.cracked(L, R, 84, 316, k, '34,22,24'); g.save(); g.translate(0, -1.4); A.cracked(L, R, 84, 316, k * 0.55, CLAY); g.restore();
      const C = [[96, 78], [112, 104], [104, 128], [132, 150], [138, 176], [170, 190], [178, 214], [212, 226], [222, 250], [250, 268], [262, 300]], D = [[170, 190], [196, 180], [214, 158], [244, 152]], split = (P, z) => { const T = P.map(([x, y], i) => { const q = z * b * Math.sin(Math.PI * cl((i + 0.4) / (P.length - 0.2))) * (0.7 + RND[i + 9][0] * 0.6); return [x + q, y - q * 0.7]; }), U = P.map(([x, y], i) => { const q = z * b * Math.sin(Math.PI * cl((i + 0.4) / (P.length - 0.2))) * (0.7 + RND[i + 31][0] * 0.6); return [x - q, y + q * 0.7]; }).reverse(); path([...T, ...U]); g.closePath(); fill('#5a1f22'); ink(RED, 1, 1.4); path(P); ink('236,150,110', 0.7 * b, 1.3); }; if (b > 0.02) { split(C, 7); split(D, 4); }
      for (let n = 0; n < 7; n++) { const [u, v] = RND[n + 20], x0 = 60 + n * 46, y = 104 + v * 150 + (n % 2) * 24, a = ramp(s, 0.6 + n * 0.2, 1.8 + n * 0.2); path(Array.from({ length: 9 }, (_, i) => [x0 + i * 3 + Math.sin(now * 0.7 + n) * 3 + u * 8, y + Math.sin(i * 0.9 + now * 2.4 + n) * 2.6])); ink('214,190,170', a, 3.4); }
    },

    loom({ s, now }) {
      const k = cl(s / 6.2), run = k < 1 ? 1 : 0; sky(0.7); hills(240, L, R, 0.6); ground(240); // 直立的织布机：梭子来回飞，布往上长，线团越来越小；线用完了，布就停在那里
      for (const x of [74, 326]) { seg(x, 262, x, 18, WOOD, 1, 7); seg(x, 262, x, 18, '90,64,48', 1, 4); } seg(58, 26, 342, 26, WOOD, 1, 8); seg(58, 26, 342, 26, '90,64,48', 1, 5); const N = 34, top = 44, bot = 226, h = lerp(8, 118, k); for (let n = 0; n <= N; n++) { const x = 92 + n * 216 / N; seg(x, 28, x, bot, '232,224,210', 0.6, 0.9); if (n % 3 === 1) { ell(x, bot + 7, 4.4, 6.4); fill('#6a4c38'); ink(CLAY, 1, 1); } }
      const rows = Math.floor(h / 4); for (let r = 0; r < rows; r++) seg(90, top + r * 4, 310, top + r * 4, ['196,120,96', '224,190,130', '110,130,180'][Math.floor(r / 4) % 3], 1, 3.4); const y = top + rows * 4 + 5, u = 0.5 - 0.5 * Math.cos(s * 11), x = run ? lerp(100, 300, u) : 210; path([[90, y - 3], [x, y]]); ink(GOLD, 1, 1.7); if (run) for (let n = 1; n < 5; n++) { const q = lerp(100, 300, 0.5 - 0.5 * Math.cos((s - n * 0.025) * 11)); ell(q, y, 20, 4.4); fill(`rgba(${GOLD},${0.16 - n * 0.03})`); }
      const sx = run ? x : 252, sy = run ? y : 254; at(sx, sy, run ? 0 : 0.2, () => { shape([[-22, 0], [0, -11, 22, 0], [0, 11, -22, 0]]); g.closePath(); fill('#7a5438'); ink('255,226,158', 1, 1.5); ell(0, 0, 10 * (1 - k) + 1.2, 3.6 * (1 - k) + 0.6); fill(`rgb(${GOLD})`); }); if (!run) { path([[90, y - 3], [210, y], [218, y + 5], [215, y + 13]]); ink(GOLD, 1, 1.7); } soul(38, 250, 8.5, GOLD, now, { a: 1 - 0.4 * k });
    },

    breath({ s, now }) {
      const F = 212, k = ramp(s, 0.6, 3), out = ramp(s, 3.4, 7); land(F); A.heap(96, F - 24, 74, 28); soul(96, F - 34, 9, GOLD, now, { a: 1 - 0.3 * out }); // 他呼出来的一口气，往夜里飘，散了
      for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n], t = cl(k * 1.4 - u * 0.4), X = 108 + t * (40 + u * 170) + out * u * 130, Y = F - 38 - t * (12 + u * 74) + (v - 0.5) * (14 + 74 * u) * (0.4 + 0.6 * t) + Math.sin(now * 0.8 + n) * 3 - out * 26 * w; glow(X, Y, (9 + 22 * u) * t, (7 + 15 * u) * t, n % 3 ? LAMP : HOLY, 0.34 * t * (1 - 0.86 * out)); } for (let n = 0; n < 7; n++) { const P = bez(106, F - 38, 170, F - 60 - n * 8, 250 + n * 12 + 40 * out, F - 118 + n * 14, 26).map(([x, y], i) => [x, y + Math.sin(i * 0.6 - now * 1.6 + n) * i * 0.24]); path(part(P, k)); ink(HOLY, 0.55 * k * (1 - out * 0.8), 1.1); }
    },

    sought({ s, now }) {
      const F = 214, gone = ramp(s, 0.6, 2.8), k = ramp(s, 2.6, 6); land(F); A.heap(200, F - 28, 90, 34); beam(lerp(420, 200, ease(k)), F - 32, 34, 1, 200); // 上面的光转过来照到灰堆上，那里已经空了，只剩一圈
      light(200, F - 41, 10, GOLD, 1 - gone); ring(200, F - 41, 10.4, GOLD, 0.35 + 0.55 * k, 1.5);
    },

    cloud({ s, now }) {
      const F = 158, k = ramp(s, 0.6, 3.6), d = ramp(s, 3, 7); sky(1); hills(F, L, R, 0.8); A.below(F, now, 1, 20); // 上面一朵云散了；下面一点光走下去，回头的路没有脚印
      for (const [n, [x, y, w]] of [[200, 58, 40], [150, 70, 24], [258, 70, 26]].entries()) cloud(x + (n - 0.6) * 46 * k, y - 8 * k, w * (1 + 0.5 * k), 1 - ease(k)); if (k > 0) for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 40]; glow(200 + (u - 0.5) * 260 * k, 58 + (v - 0.5) * 50, 26, 9, PALE, 0.4 * k * (1 - k) * 3); }
      const P = [[104, F - 8], [128, F - 8], [142, F + 24], [176, F + 34], [192, F + 62], [230, F + 72], [252, F + 92]]; for (let n = 0; n < 5; n++) { const x = 126 + n * 24, y = F + 4 + n * 20; box(x, y, 26, 4, '#1a2138', PALE, 0.55, 1); } const [x, y] = along([[104, F - 8], [140, F - 6], [164, F + 14], [188, F + 34], [212, F + 54], [246, F + 76]], d); void P; light(x, y, 8, GOLD, 1 - ramp(s, 6, 8)); ring(x, y, 8.4, GOLD, 0.2 + 0.6 * d, 1.4);
    },

    home({ s, now }) {
      const F = 200, k = ramp(s, 0.6, 6.6); land(F, { scrub: 0 }); house(214, F + 6, 132, 96, 0.9 * (1 - ramp(s, 0.4, 2.4))); // 灯灭了，门口的脚印没了，草长到门槛上；别人家的灯照样亮着
      const P = bez(20, F + 74, 110, F + 64, 182, F + 14, 20); A.steps(P, 1, 16, GOLD, 0.8 * (1 - ramp(s, 1.6, 4))); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n], x = lerp(60, 360, u), y = F + 9 + v * 66, h = (9 + w * 15) * cl(k * 1.5 - RND[n][3] * 0.5); if (h > 1) for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e, y - h * 0.6, x + e * h * 0.35 + Math.sin(now + n) * 1.2, y - h); ink(LEAF, 0.85, 1.1); } } for (const [x, w] of [[-60, 60], [-190, 56], [-320, 60], [30, 42], [380, 44], [500, 60], [630, 56], [760, 60]]) house(x, F + 2, w, w * 0.62, 0.9); light(66, F - 3, 5, LAMP, 0.9); light(348, F - 1, 5, LAMP, 0.9);
      path(part(bez(256, F - 88, 246, F - 60, 262, F - 34, 10), k)); ink('8,8,16', 0.95, 2.4);
    },

    speak({ s, now }) { const F = 222, k = ramp(s, 0.4, 3); land(F, { clear: 0.8 }); A.heap(200, F - 34, 126, 42); glow(200, F - 48, 150 * k, 120 * k, RED, 0.4 * k); for (let n = 0; n < 11; n++) { const t = Math.PI * (1.06 + n / 10 * 0.88), w = Math.sin(now * 3 + n * 1.7) * 6; path(Array.from({ length: 18 }, (_, i) => { const d = 16 + i * lerp(1, 7.4, k) * (0.75 + RND[n][0] * 0.4), q = t + Math.sin(i * 0.7 - now * 4 + n) * 0.055; return [200 + Math.cos(q) * d, F - 48 + Math.sin(q) * d + w * i * 0.03]; })); ink(n % 2 ? GOLD : '240,160,110', 0.95 * k, 2); } soul(200, F - 48, 13, GOLD, now); }, // 堵不住了：话从他这里往四面冲出去

    beast({ s, now }) {
      const B = 150, up = ramp(s, 0.4, 3.4), k = ramp(s, 3.4, 5.6); sky(0.7); hills(B - 26, L, R, 0.6); water(0, 2, 0.4, B); // 海里的巨兽一节节拱出水面，岸上一排守望的火；小小的约伯身边，也围着一样的火
      const E = '126,196,190', hump = (x, w, h) => { if (h < 2) return; g.beginPath(); g.moveTo(x - w, B + 30); g.bezierCurveTo(x - w * 0.8, B + 26 - h * 1.3, x + w * 0.8, B + 26 - h * 1.3, x + w, B + 30); g.lineTo(x + w * 0.52, B + 30); g.bezierCurveTo(x + w * 0.4, B + 30 - h * 0.62, x - w * 0.4, B + 30 - h * 0.62, x - w * 0.52, B + 30); g.closePath(); fill('#1f4650'); ink(E, 1, 1.6); for (let n = 1; n < 8; n++) { const u = n / 8, px = lerp(x - w * 0.8, x + w * 0.8, u), py = B + 26 - h * 0.97 * 4 * u * (1 - u) * 0.98 - 2; poly([[px - 4, py + 4], [px, py - 7], [px + 4, py + 4]], '#2f6a6c', E, 1, 1); } };
      const b = Math.sin(now * 0.8) * 3; hump(276, 50, 74 * up + b); hump(362, 38, 52 * up - b); hump(196, 40, 58 * up - b); { const h = up; at(118, B + 34 - 78 * h + b, 0, () => { shape([[34, 90], [40, 44, 14, 22], [-4, 10, -30, 16], [-52, 18, -58, 8], [-56, 0, -40, -4], [-34, -18, -12, -20], [22, -22, 44, 14], [60, 44, 58, 90]]); g.closePath(); fill('#1f4650'); ink(E, 1, 1.7); path([[-58, 9], [-36, 8], [-20, 5]]); ink(E, 1, 1.3); for (let n = 0; n < 5; n++) poly([[-48 + n * 6, 8 - n * 0.5], [-46 + n * 6, 13 - n * 0.5], [-44 + n * 6, 8 - n * 0.5]], '#eef4f0', null); ell(-22, -8, 2.4, 2); fill('#ffe2a0'); for (let n = 0; n < 6; n++) poly([[-6 + n * 11, -21 + n * n * 1.5], [4 + n * 11, -34 + n * n * 1.9], [6 + n * 10, -18 + n * n * 1.7]], '#2f6a6c', E, 1, 1); for (let n = 0; n < 9; n++) { g.beginPath(); g.arc(14 + (n % 3) * 9 + n * 1.6, 2 + n * 8, 4, 0.2, 2.6); ink(E, 0.5, 0.9); } ell(-52, 3, 1.4, 1); fill('#0a1a20'); }); }
      water(3, 5, 0.32, B); foam(3, 0.5); const S = []; for (let x = L; x <= R; x += 12) S.push([x, 226 + Math.sin(x * 0.02) * 4]); path(S); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#2a2632'); path(S); ink(CLAY, 0.95, 1.4); const fire = (x, y, a) => { if (a > 0.02) { seg(x, y, x, y - 17, WOOD, a, 2.4); A.flame(x, y - 16, 12, now + x, a); } }; for (let n = 0; n < 32; n++) { const x = L + n * 40; if (Math.abs(x - 200) > 60) fire(x, 236, 1); }
      soul(200, 254, 7.5, GOLD, now); for (let n = 0; n < 6; n++) { const t = n / 6 * TAU + 0.5; fire(200 + Math.cos(t) * 46, 262 + Math.sin(t) * 12, cl(k * 2 - n * 0.15)); }
    },

    dream({ s, now }) {
      const F = 226, k = ramp(s, 1.6, 5); land(F, { scrub: 0, clear: 1 - 0.7 * k }); A.bed(104, F + 26, 150); // 他挨着褥子歇下，上面就压下来一团翻滚的黑影
      const Y = lerp(-40, 104, k); for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 70], t = now * (0.25 + w * 0.3) + n, x = 200 + (u - 0.5) * 520 + Math.sin(t) * 16, y = Y - v * 130 + Math.cos(t * 1.2) * 9, r = 34 + w * 34; ell(x, y, r * 1.3, r * 0.72); fill(`rgba(${n % 3 ? '10,8,20' : '50,26,52'},${0.55 * k})`); if (n % 2) { ell(x, y, r * 1.1, r * 0.6, 0, t, t + 2); ink(n % 5 ? '150,110,170' : RED, 0.6 * k, 1.2); } } for (let n = 0; n < 13; n++) { const x = 70 + n * 23, h = (50 + RND[n][0] * 52) * k; path(Array.from({ length: 16 }, (_, i) => [x + Math.sin(i * 0.5 - now * 1.6 + n * 2) * (2 + i * 0.9), Y + 6 + (i / 15) * h])); ink('24,16,38', 0.9 * k, 7); path(Array.from({ length: 16 }, (_, i) => [x + Math.sin(i * 0.5 - now * 1.6 + n * 2) * (2 + i * 0.9), Y + 6 + (i / 15) * h])); ink('150,110,170', 0.5 * k, 1); } soul(280 + Math.sin(now * 16) * 1.6 * k, F + 14, 9.5, GOLD, now, { a: 1 - 0.3 * k });
    },

    alone({ s, now }) {
      const F = 202, k = cl(s / 7), x = lerp(150, 342, ease(k)), w = lerp(46, 40, k); land(F); beam(x - 26, F + 22, w, 1, 60); A.steps([[110, F + 30], [x, F + 30]], 1, 16, GOLD, 0.6); soul(x + 16, F + 18, lerp(10, 7, k), GOLD, now, { a: 1 - 0.35 * k }); for (let n = 0; n < 12; n++) { const t = mod(now * 0.3 + n / 12, 1); glow(x + 14 - t * 40, F + 6 - t * 34, 5 + t * 10, 4 + t * 7, LAMP, 0.45 * (1 - t)); } // 他想走开，光还跟着
      poly([[388, F + 32], [396, F - 24], [440, F - 52], [R, F - 60], [R, F + 32]], '#1a2138', PALE, 0.7, 1.2);
    },

    small({ s, now }) {
      const F = 232, t = s * 0.62, day = mod(t, 1), n0 = Math.floor(t), sn = Math.sin(Math.PI * day), k = ramp(s, 0.3, 2); sky(1); dawn(0.75 * (s >= 8.4 ? 0.8 : cl(sn * 1.2))); hills(F, L, R, 1); ground(F); // 天底下很小很小的一点，上面那么大的光只照着他；一天又一天，早晨一到就照下来，地上多摆一块石子
      const a = s >= 8.4 ? 1 : 0.35 + 0.65 * sn; above(0.95 * a * k, 200, F + 14); beam(200, F + 14, 15, a, 200); for (let n = 0; n < Math.min(6, n0 + 1); n++) { rock(118 + n * 33, F + 52, 8, 9 + (n % 3) * 2, GOLD); } light(200, F + 11, 3.2, GOLD, 1);
    },

    follow({ s, now }) {
      const F = 176; land(F, { scrub: 0 }); const f = (t) => [200 + Math.sin(t * 1.15) * 118, F + 46 + Math.sin(t * 2.1) * 26], q = s < 7.9 ? s : 7.9, P = Array.from({ length: 50 }, (_, i) => f(q - 1.7 * (1 - i / 49))); const [x, y] = f(q); path(P); ink(GOLD, 0.55, 1.4); for (const [a, b] of [[60, 28], [330, 22], [206, 14]]) rock(a, F + b, 20, 26); beam(x, y + 6, 32, 1, 200); glow(200, -30, 180, 110, HOLY, 0.5); soul(x, y, 9, GOLD, now); }, // 他往左躲、往右躲，那束光一步不离

    target({ s, now }) {
      const F = 214, k = ramp(s, 1, 6); land(F, { scrub: 0 }); glow(420, 20, 240, 150, HOLY, 0.55); // 箭一支支朝他飞来；他身上还压着自己这块重石头
      box(84, F - 74, 58, 78, '#6a5434', CLAY, 1, 1.5); for (let n = 0; n < 40; n++) { const [u, v] = RND[n]; seg(87 + u * 48, F - 70 + v * 66, 93 + u * 48, F - 66 + v * 66, GOLD, 0.55, 0.9); } for (const y of [-54, -20]) seg(84, F + y, 142, F + y, WOOD, 1, 2.6);
      for (const [n, [x, y, r]] of [[128, -66, 2.75], [132, -44, 2.86], [124, -8, 2.7], [140, -58, 2.95], [158, 3, 2.35], [184, 5, 2.3], [136, -30, 2.8], [206, 6, 2.2]].entries()) { const t = cl((s - 0.5 - n * 0.75) / 0.45), q = 300 * (1 - t); if (t > 0) A.arrow(x - Math.cos(r) * q, F + y - Math.sin(r) * q, 54, r, 1, HOLY); }
      soul(162, F - 32 + 16 * k, 10, GOLD, now, { a: 1 - 0.25 * k }); rock(163, F - 44 + 16 * k, 25 + 5 * k, 24 + 10 * k, '206,206,226', '#565a74');
    },

    bundle({ s, now }) {
      const F = 206, k = ramp(s, 1, 3), t = Math.sin(now * 2.4) * 0.05; land(F); above(0.35, 200, F + 10); A.heap(200, F - 14, 104, 28); soul(178, F - 28, 11, GOLD, now, { talk: 0.6 * k }); // 一捆黑东西用绳子缠在他身上；他朝上问，绳结一直没有解开
      at(232, F - 12, t, () => { g.scale(1.25, 1.25); shape([[-30, 0], [-38, -16, -28, -30], [-20, -42, -6, -40], [2, -48, 12, -41], [30, -40, 32, -24], [38, -10, 28, 0], [0, 6, -30, 0]]); g.closePath(); fill('#2c2234'); ink('190,150,176', 1, 1.5); for (const [a, b, c, d] of [[-22, -8, -14, -28], [10, -6, 18, -26], [-4, -10, -2, -20]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 - 5, (b + d) / 2, c, d); ink('190,150,176', 0.45, 1); } g.beginPath(); g.moveTo(-35, -18); g.quadraticCurveTo(0, -8, 35, -18); ink(WOOD, 1, 2.8); g.beginPath(); g.moveTo(0, -43); g.quadraticCurveTo(6, -20, 0, 3); ink(WOOD, 1, 2.8); ell(3, -13, 4.6, 3.8); fill('#8a6a44'); ink(WOOD, 1, 1.6); }); path(bez(192, F - 30, 180, F - 12, 168, F - 22, 10)); ink(WOOD, 1, 2.4); path(bez(168, F - 34, 178, F - 46, 194, F - 38, 10)); ink(WOOD, 1, 2.4);
      A.wave(178, F - 44, 194, 24, now, GOLD, 0.95, k, 3);
    },

    dust({ s, now }) {
      const F = 156, sink = ramp(s, 0.4, 3), k = cl((s - 2.6) / 5.6); land(F, { scrub: 0, day: 0.4 * k }); g.fillStyle = '#3a3034'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, CLAY, 0.85, 1.3); for (let n = 0; n < 260; n++) { const [u, v, w] = RND[(n * 3 + 1) % 500]; ell(lerp(L, R, (u + n * 0.618) % 1), F + 5 + v * 130, 1.2 + w * 1.4, 0.9 + w * 0.6); fill(`rgba(${CLAY},0.4)`); } // 他落进尘土里；天亮了，那束光在空地上来回找，找不到
      const x = 286, y = F + 56; light(x, lerp(y - 26, y, sink), 9.5, GOLD, 1 - sink); ring(x, y, 9.8, GOLD, 0.5 * sink, 1.3); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 90]; ell(x + (u - 0.5) * 34, lerp(y - 40 - v * 30, y + 2 + v * 5, sink), 1.8, 1.2); fill(`rgba(${CLAY},${0.95 * sink})`); }
      const f = (t) => [lerp(330, 96, 0.5 - 0.5 * Math.cos(t * 7.2)), F + 30 + 44 * (0.5 - 0.5 * Math.cos(t * 4.1))], [bx, by] = f(k); if (k > 0) { g.setLineDash([3, 6]); path(Array.from({ length: 50 }, (_, i) => f(k * i / 49))); ink(HOLY, 0.5, 1.2); g.setLineDash([]); beam(bx, by, 40, cl(k * 8), 200); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
