// 《历代志上》第 1 章故事版的画面：从亚当数到以色列。这一章的家谱是一棵从地里长起来的大树：亚当是土里的种子，挪亚是分叉的地方，三根大枝各往一边长。
// 光：主线（亚当到以色列）金；闪 淡金白，含 橙，雅弗 青绿（照创世记第 9、10 章）；宁录 深橙；以实玛利 橙，基土拉 淡绿，以撒 蓝白，以扫与以东人 红，西珥的本地人 绿；以东的王 紫加窄额带；非利士人 红。
// 不在了的 = 只剩一圈。数目都照经文：十代、七个、四个、十三个、十二个、六个、八个王、十一个族长。
//
// ── 第 1–9 章共用：roots(K) ──
//   R.thru(点)               把几个点连成平顺的线，返回 f(u) → [x, y]，u 0–1
//   R.limb(点, w0, w1, k, o)  一根树枝，从 w0 粗到 w1，长到 k（0–1）；o.c 皮色 o.line 边线
//   R.tree(枝, k, now, o)     一棵树：枝 = [[点, w0, w1, 开始, 结束], …]，每根自动带小枝和叶子；o.leaf 叶子出来几成（0–1），o.dry 枯
//                             o.ks 直接给每根枝长了几成
//   R.relay(f, n, k, now, o)  一条线上的 n 点光，一个点着下一个；k 0–1；o.c 颜色 o.end 最后一点的颜色 o.r o.r1 大小
//   R.soil(y, now)            剖开的土：上面草，底下一层层土和小石子
import { GOLD, L, LAMP, PALE, R as RR, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { kingdom } from './legacy/2samuel-1.js';
import { judgesLand } from './legacy/judges-1.js';
import { NIMROD, tongues } from './genesis-10.js';
import { kin } from './genesis-36.js';

export const SHEM = '255,240,208', HAM = '244,152,84', JAPH = '118,214,190', ESAU = '240,96,78', ISHMAEL = '246,158,84', KETURAH = '190,226,176', ISAAC = '176,206,255', HORI = '140,216,158', KING = '190,166,232', FOE = '226,104,80', PINK = '250,206,218', BARK = '206,160,112', LEAF = '150,206,160';
export const RND = (() => { const r = seeded(13001); return Array.from({ length: 1600 }, () => r()); })();
const CURVES = new WeakMap(), TWIGS = new WeakMap();

export function roots(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K, S = kingdom(K), J = judgesLand(K), { haze, one } = S;
  const thru = (P) => {
    if (CURVES.has(P)) return CURVES.get(P);
    const D = [], N = 14, q = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
    for (let i = 0; i < P.length - 1; i++) { const a = P[i - 1] ?? P[i], b = P[i], c = P[i + 1], d = P[i + 2] ?? c; for (let m = 0; m < N; m++) D.push([q(a[0], b[0], c[0], d[0], m / N), q(a[1], b[1], c[1], d[1], m / N)]); }
    D.push(P.at(-1)); const len = [0]; for (let i = 1; i < D.length; i++) len.push(len[i - 1] + Math.hypot(D[i][0] - D[i - 1][0], D[i][1] - D[i - 1][1]));
    const all = len.at(-1), f = (u) => { const v = cl(u) * all; let i = 1; while (i < D.length - 1 && len[i] < v) i++; const t = cl((v - len[i - 1]) / Math.max(0.001, len[i] - len[i - 1])); return [lerp(D[i - 1][0], D[i][0], t), lerp(D[i - 1][1], D[i][1], t)]; };
    f.all = all; CURVES.set(P, f); return f;
  };
  const side = (f, u) => { const a = f(Math.max(0, u - 0.02)), b = f(Math.min(1, u + 0.02)), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  const limb = (P, w0, w1, k = 1, { c = '#4a3730', line = BARK, a = 1 } = {}) => {
    if (k <= 0.01) return; const f = thru(P), N = Math.max(6, Math.ceil(f.all * k / 9)), A = [], B = [], M = [];
    for (let i = 0; i <= N; i++) { const u = (i / N) * k, [x, y] = f(u), [nx, ny] = side(f, u), knot = 1 + 0.07 * Math.sin(u * f.all * 0.13 + w0), w = lerp(w0, w1, u) * 0.5 * lerp(0.42, 1, k) * knot * (k < 1 ? cl((1 - i / N) * 5, 0.25) : 1); A.push([x + nx * w, y + ny * w]); B.push([x - nx * w, y - ny * w]); M.push([x + nx * w * 0.35, y + ny * w * 0.35]); }
    path([...A, ...[...B].reverse()]); g.closePath(); fill(c); path(A); ink(line, 0.95 * a, 1.1); path(B); ink(line, 0.7 * a, 1);
    if (w0 > 6) { path(M); ink(line, 0.35 * a, 0.8); path(M.map(([x, y], i) => [lerp(x, B[i][0], 0.55), lerp(y, B[i][1], 0.55)])); ink(line, 0.25 * a, 0.7); }
  };
  const leaf = (x, y, r, s, dry) => at(x, y, r, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 0.5, -s * 0.42, s, 0); g.quadraticCurveTo(s * 0.5, s * 0.42, 0, 0); fill(dry ? '#5a4638' : '#22564c'); ink(dry ? '190,150,110' : LEAF, 0.9, 0.8); });
  /** 还在长的枝头：几片嫩叶 */
  const bud = (P, k, now, z = 1) => { const f = thru(P), [x, y] = f(k), [a, b] = f(Math.max(0, k - 0.06)), t = Math.atan2(y - b, x - a); [[-0.95, 12], [-0.4, 15], [0.15, 16], [0.6, 14], [1.1, 11]].forEach(([d, r], n) => leaf(x, y, t + d + Math.sin(now * 1.2 + n) * 0.08, r * z)); };
  /** 一根枝上自动长的小枝：[点, 开始, 粗] */
  const twigs = (Q) => { if (TWIGS.has(Q)) return TWIGS.get(Q); const f = thru(Q[0]), q = seeded(Math.round(Q[0][0][0] * 7 + Q[0].at(-1)[1] * 31 + 991)), O = [], n = Math.max(2, Math.round(f.all / 24)); for (let i = 0; i < n; i++) { const u = 0.3 + (i / n) * 0.68 + q() * 0.04, [x, y] = f(u), [nx, ny] = side(f, u), e = i % 2 ? 1 : -1, l = (15 + q() * 15) * (1.1 - u * 0.4), t = [ny, -nx], dx = (nx * e * 0.8 + t[0] * 0.65) * l, dy = (ny * e * 0.8 + t[1] * 0.65) * l - l * 0.3; O.push([[[x, y], [x + dx * 0.55, y + dy * 0.45], [x + dx, y + dy]], u, Array.from({ length: 6 }, () => [0.35 + q() * 0.65, q() * TAU, 5.5 + q() * 3.5])]); } O.push([[f(0.93), f(0.965), f(1)], 0.94, Array.from({ length: 5 }, () => [0.5 + q() * 0.5, q() * TAU, 6 + q() * 3])]); TWIGS.set(Q, O); return O; };
  const tree = (T, k, now, { leaf: lf = 1, dry = 0, c, line, bare = 0, ks } = {}) => {
    const K1 = ks ?? T.map((Q) => cl((k - Q[3]) / Math.max(0.001, Q[4] - Q[3])));
    T.forEach((Q, i) => { if (bare || Q[5]) return; for (const [P, u] of twigs(Q)) { const m = cl((K1[i] - u) * 6 + (K1[i] >= 1 ? 1 : 0)); if (m > 0.02) limb(P, 2.6, 1, m, { c, line }); } });
    T.forEach((Q, i) => { limb(Q[0], Q[1], Q[2], K1[i], { c, line }); if (K1[i] > 0.04 && K1[i] < 0.97 && lf > 0.05 && !bare) bud(Q[0], K1[i], now, lf * cl((0.97 - K1[i]) * 6)); });
    T.forEach((Q, i) => { if (bare || Q[5]) return; for (const [P, u, V] of twigs(Q)) { const m = cl((K1[i] - u) * 4 + (K1[i] >= 1 ? 1 : 0)) * lf; if (m > 0.05) for (const [v, r, s] of V) { const [x, y] = thru(P)(v); leaf(x, y, r + Math.sin(now * 1.1 + x * 0.1) * 0.12, s * m, dry); } } });
  };
  const relay = (f, n, k, now, { c = GOLD, end = c, r = 3.6, r1 = 6, u0 = 0, u1 = 1, a = 1, trail = 1 } = {}) => {
    const q = k * (n - 1), P = (i) => f(lerp(u0, u1, n > 1 ? i / (n - 1) : 1));
    if (trail) for (let i = 0; i < q * 4; i++) { const [x, y] = P(Math.min(n - 1, i / 4)); ell(x, y, 0.9, 0.9); fill(`rgba(${c},${0.65 * a})`); }
    for (let i = 0; i < n; i++) { const on = k >= 1 ? 1 : cl((q - i) * 3 + 1); if (on <= 0) continue; const last = i === n - 1, [x, y] = P(i); haze(x, y, r * 5, r * 5, 0.4 * on * a, last ? end : c); one(x, y, last ? end : c, lerp(1.4, last ? r1 : r, on), on * a, now); }
    if (k < 1 && q % 1 > 0.08) { const [x, y] = P(q); light(x, y, 2, '255,250,230', a); }
  };
  const soil = (y, now, a = 1) => { g.fillStyle = '#2b2430'; g.fillRect(L, y, RR - L, 500); for (let n = 1; n < 7; n++) { path(Array.from({ length: 32 }, (_, i) => { const x = L + i * 40; return [x, y + n * 17 + Math.sin(x * 0.013 + n * 2) * 4]; })); ink(BARK, 0.16 * a, 0.9); } for (let n = 0; n < 90; n++) { const x = L + RND[n] * (RR - L), v = y + 8 + RND[n + 100] * 130; ell(x, v, 1.5 + RND[n + 200] * 3.6, 1 + RND[n + 300] * 2, RND[n + 400]); fill('rgba(120,104,108,0.75)'); ink(BARK, 0.4, 0.6); } seg(L, y, RR, y, BARK, 0.9, 1.6); for (let n = 0; n < 150; n++) { const x = L + n * 8.3 + RND[n + 500] * 5, h = 4 + RND[n + 700] * 6; seg(x, y, x + Math.sin(now * 0.9 + x) * 1.2 + (RND[n] - 0.5) * 4, y - h, LEAF, 0.75, 1); } };
  /** 山羊毛织的长帐棚（盖掉旧件里圆顶的那一种），底边中间在 (x, y)，k=1 约 72 宽 */
  const booth = (x, y, k = 1, lit = 0.6) => J.goatTent(x, y, k * 0.54, 0, { lit });
  /** 一家人的帐篷：棚下的火光加门口一点光 */
  const home = (x, y, k, c, now, a = 1, lit = 1) => S.fade(a, () => { booth(x, y, k, 0.7 * lit); one(x - 26 * k, y + 5 * k, c, 3.6 * Math.max(0.8, k), 1, now); });
  /** 一堆人：散开的小光点，n 个 */
  const flock = (n, cx, cy, rx, ry, c, now, { r = 3, seed = 0, k = 1, a = 1 } = {}) => S.pts(n, cx, cy, rx, ry, seed).forEach(([x, y], i) => { if (i / n < k) light(x, y, r, c, a * cl((k - i / n) * n)); });
  return { ...S, S, J, booth, bud, flock, home, leaf, limb, relay, side, soil, thru, tree };
}

// 大树：干、三根大枝。[点, 起粗, 末粗, 开始长, 长到头]
const TRUNK = [[[200, 240], [194, 214], [203, 188], [197, 160]], 32, 21, 0, 0.45, 1];
const BJ = [[[[198, 164], [160, 136], [112, 126], [56, 130]], 14, 3], [[[150, 133], [120, 104], [82, 84]], 7, 2], [[[112, 126], [84, 148], [50, 160]], 6, 2], [[[176, 146], [152, 108], [124, 62]], 8, 2]].map((q) => [...q, 0, 1]);
const BH = [[[[200, 168], [244, 142], [296, 134], [350, 142]], 14, 3], [[[262, 139], [294, 108], [334, 92]], 7, 2], [[[296, 134], [324, 154], [356, 170]], 6, 2], [[[226, 151], [256, 106], [276, 62]], 8, 2]].map((q) => [...q, 0, 1]);
const BS = [[[[198, 164], [208, 124], [192, 84], [206, 36]], 14, 3], [[[203, 108], [226, 80], [238, 44]], 6, 2], [[[193, 88], [172, 64], [164, 34]], 6, 2]].map((q) => [...q, 0, 1]);
const ROOT = [[[200, 238], [186, 254], [156, 264], [118, 282]], [[201, 238], [206, 262], [198, 290]], [[202, 238], [222, 256], [252, 262], [292, 280]]];
const SHORE = [[150, 120], [190, 143], [236, 156], [290, 170], [330, 198], [390, 226], [560, 240], [820, 236]];
const MAINLINE = [[200, 236], [194, 214], [203, 188], [198, 162], [208, 124], [192, 84], [206, 38]];
const LINE10 = [[52, 246], [92, 214], [146, 220], [196, 186], [250, 178], [292, 138], [344, 108]];
const FORKB = [[[[-30, 214], [60, 210], [130, 196], [196, 178]], 17, 12, 0, 0.3, 1], [[[194, 179], [236, 156], [284, 146], [332, 112]], 10, 4, 0.3, 1], [[[196, 178], [236, 190], [288, 186], [350, 204]], 9, 3, 0.3, 1]];
const JOKB = [[[20, 208], [90, 190], [170, 178], [250, 172], [340, 150], [400, 146]], 13, 3, 0, 0.9];

export const BEATS = [
  { at: '头一个词是一个人名', set: 'seed', dur: 7.5, p: { on: 1 } },
  { at: '第十个是挪亚', set: 'trunk', dur: 8, p: { on: 1 } },
  { at: '一条线分成三条', set: 'trunk', dur: 8, p: { on: 1, fork: 1 } },
  { at: '先数雅弗', set: 'japh', dur: 8, p: { on: 1 } },
  { at: '他有四个儿子：古实', set: 'ham', dur: 8, p: { on: 1 } },
  { at: '头一个成为勇士的人', set: 'might', dur: 7.5, p: { on: 1 } },
  { at: '从麦西出来七族人', set: 'delta', dur: 8, p: { on: 1 } },
  { at: '迦南的长子是西顿', set: 'canaan', dur: 8, p: { on: 1 } },
  { at: '最后才数闪', set: 'shem', dur: 7.5, p: { on: 1 } },
  { at: '意思是「分开」', set: 'split', dur: 8, p: { on: 1 } },
  { at: '他的兄弟约坍', set: 'joktan', dur: 8, p: { on: 1 } },
  { at: '名单在这里回过头来', set: 'back', dur: 7.5, p: { on: 1 } },
  { at: '第十个是亚伯兰', set: 'ten', dur: 8.5, p: { on: 1 } },
  { at: '以实玛利生了十二个儿子', set: 'ishmael', dur: 8, p: { on: 1 } },
  { at: '还有基土拉生的六个', set: 'keturah', dur: 8, p: { on: 1 } },
  { at: '以撒有两个儿子', set: 'twins', dur: 8, p: { on: 1 } },
  { at: '以扫有五个儿子', set: 'esau', dur: 8, p: { on: 1 } },
  { at: '接着是西珥的七个儿子', set: 'seir', dur: 8, p: { on: 1 } },
  { at: '以色列人还没有王的时候', set: 'noking', dur: 7.5, p: { on: 1 } },
  { at: '一个死了，另一个接替他', set: 'kings', dur: 9, p: { on: 1 } },
  { at: '第四个叫哈达', set: 'hadad', dur: 7.5, p: { on: 1 } },
  { at: '最后一个也叫哈达', set: 'mothers', dur: 7.5, p: { on: 1 } },
  { at: '记的是十一个族长', set: 'chiefs', dur: 7.5, p: { on: 1 } },
  { at: '旁边的几支到这里都数完了', set: 'left', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.trunk = { on: 0, fork: 0 };

const SETS = (K) => {
  const R = roots(K), T = tongues(K), N = kin(K), { g, at, ell, fill, ink, light, path, ring, seg } = K, { bud, crown, day, fade, flock, folks, foe, haze, home, land, leaf, limb, one, out, prints, pts, relay, sheep, soil, thru, tree, tufts, who } = R;
  /** 大树：干长到 t，三边的枝各长到 j h m；side 旁边两边还亮几成 */
  const bigTree = (now, { t = 1, j = 1, h = 1, m = 1, side = 1, lf = 1 } = {}) => { const set = (B, k) => tree(B, 1, now, { leaf: lf, ks: B.map((_, i) => (i ? cl(k * 1.6 - 0.6) : k)) }); ROOT.forEach((P) => limb(P, 11, 2, cl(t * 2.5))); limb(TRUNK[0], TRUNK[1] * lerp(0.4, 1, t), TRUNK[2] * lerp(0.4, 1, t), t); if (j < 0.05) bud(TRUNK[0], t, now, 1.3); fade(lerp(0.3, 1, side), () => { set(BJ, j); set(BH, h); }); set(BS, m); };
  const HILLT = [[70, 178], [142, 156], [214, 172], [292, 154], [360, 176], [40, 226], [116, 214], [196, 224], [268, 210], [342, 228], [158, 262]];
  const EDOM = [[52, 196], [138, 176], [232, 184], [330, 172], [92, 258], [186, 246], [282, 254], [364, 236]];
  const kingLit = (x, y, now, a, r = 6.5) => { who(x, y, r, now, KING, a); crown(x, y - r * 1.2, r / 8.5, a); };
  return {
    seed({ s, now }) { // 土里的一点光往上冒芽
      const k = ramp(s, 0.6, 5.2); day(0.12); K.hills(150, L, RR, 0.7); soil(150, now); const v = 226, up = ramp(s, 1.4, 5.4);
      [[[200, 226], [186, 244], [168, 262], [160, 290]], [[200, 226], [204, 252], [196, 288]], [[200, 226], [220, 242], [236, 266], [262, 280]]].forEach((P) => limb(P, 3.6, 1, up, { c: '#6a5140' }));
      limb([[204, 214], [195, 192], [205, 170], [200, 122]], 5, 2.2, k, { c: '#4d6a4a', line: LEAF }); if (up > 0.75) { const m = ramp(up, 0.75, 1); leaf(200, 128, -2.7 + Math.sin(now) * 0.06, 30 * m); leaf(200, 128, -0.5 + Math.sin(now) * 0.06, 32 * m); }
      haze(200, v, 90, 60, 0.9); at(200, v + 3, 0.35, () => { R.shape([[-3, -15], [-13, -2, -8, 9], [0, 17, 9, 8], [12, -3, 3, -15], [0, -18, -3, -15]]); fill('#7a5230'); ink(GOLD, 1, 1.4); R.shape([[0, -14], [-4, 0, 1, 12]]); ink(GOLD, 0.6, 1); }); one(204, v - 14, GOLD, 5, 1, now);
    },
    trunk({ s, now, p }) { // 十代往上长；分叉
      day(0.14); land(238, 0.6); R.ground(238, '#232338'); tufts(240, 40, now, 60); const f = p.fork, go = f > 0.01 ? 1 : ramp(s, 0.2, 6), y = cl(go * 2 - 1) * 0.34;
      bigTree(now, { t: lerp(0.35, 1, go), j: Math.max(y, f), h: Math.max(y * 0.9, f), m: Math.max(y, f) }); relay(thru(TRUNK[0]), 10, f > 0.01 ? 1 : go, now, { r: 2.9, r1: 7, u0: 0.03 });
      if (f > 0.03) for (const [B, c] of [[BJ, JAPH], [BH, HAM], [BS, SHEM]]) B.forEach((Q, i) => { const [x, y] = thru(Q[0])(i ? cl(f * 1.6 - 0.6) : f), a = i ? cl(f * 1.6 - 0.6) : 1; haze(x, y, 40, 34, 0.6 * f * a, c); one(x, y, c, i ? 4 : 6, a, now); });
    },
    japh({ s, now }) { // 枝子伸到海上，光落到海岛
      const k = ramp(s, 0.4, 5.8); K.sky(1); K.hills(150, L, RR, 0.5); K.water(0, 8, 0.02, 168);
      const I = [[92, 206, 40], [176, 186, 28], [262, 212, 44], [338, 190, 32], [40, 248, 30], [186, 250, 40], [322, 254, 38]];
      I.forEach(([x, y, w], n) => { R.shape([[x - w, y], [x - w * 0.6, y - w * 0.42, x, y - w * 0.4], [x + w * 0.7, y - w * 0.36, x + w, y]]); g.closePath(); fill('#2a4a4c'); ink(LEAF, 0.9, 1.1); T.village(x + w * 0.42, y - w * 0.2, 0.34, 3, n * 5, 1); for (let m = 0; m < 7; m++) { const e = -0.62 + m * 0.11; R.leaf(x + e * w, y - w * 0.28, -1.6 + (m % 3) * 0.3, 6); } });
      const B = [[[-60, 96], [40, 92], [130, 74], [220, 78], [306, 60], [352, 66]], 15, 3, 0, 1]; tree([B], 1, now);
      const F = thru(B[0]); I.forEach(([x, y, w], n) => { const q = ramp(k, n * 0.1, n * 0.1 + 0.4), [a, b] = F(0.3 + n * 0.11), u = lerp(a, x, q), v = lerp(b + 8, y - w * 0.42 - 3, q * q); haze(u, v, 26, 22, 0.7, JAPH); one(u, v, JAPH, 5, 1, now); });
    },
    ham({ s, now }) { // 四个儿子：南边的河、沙地、山地
      const k = ramp(s, 0.4, 5.6); day(0.35); K.hills(140, L, RR, 0.8); R.ground(140, '#3a3036'); T.river(T.bend([[236, 140, 4], [214, 176, 8], [246, 214, 14], [218, 300, 24]]), now); for (const [x, y] of [[196, 180], [262, 206], [190, 236], [272, 256]]) K.palm(x, y, 34, 0.9);
      const B = [[[460, 62], [380, 66], [290, 46], [200, 60], [110, 44], [50, 56]], 16, 3, 0, 1]; tree([B], 1, now); const F = thru(B[0]);
      const Z = [[80, 206], [168, 190], [286, 186], [340, 244]]; Z.forEach(([x, y], n) => { const q = ramp(k, n * 0.16, n * 0.16 + 0.45), [a, b] = F([0.92, 0.68, 0.45, 0.22][n]); if (q > 0.9) T.village(x + 24, y + 14, 0.95, 4, n * 9, ramp(q, 0.9, 1)); const u = lerp(a, x, q), v = lerp(b + 8, y + 16, q * q); haze(u, v, 34, 28, 0.7, HAM); one(u, v, HAM, 5.5, 1, now); });
    },
    might({ s, now }) { // 宁录：一群光里一点越来越大
      const k = ramp(s, 0.8, 5); day(0.3); K.hills(150, L, RR, 0.8); R.ground(150, '#33303e'); tufts(156, 100, now, 60, '190,160,120');
      flock(34, 200, 226, 176, 40, HAM, now, { r: 2.8, seed: 3 }); const x = 200, y = lerp(226, 176, k); haze(x, y, 60 + 90 * k, 50 + 60 * k, 0.9 * k, NIMROD); one(x, y, NIMROD, lerp(3, 14, k), 1, now);
      fade(k, () => { R.spear(104, 214, 100); R.bow(300, 176, 1.2, 0.12); R.shield(126, 206, 1.6); });
    },
    delta({ s, now }) { // 七族，一族往海边去，变成红的
      const k = ramp(s, 0.4, 3), q = ramp(s, 2.6, 6.6); K.sky(1); K.hills(120, L, RR, 0.5); R.ground(120, '#2c3140'); { const Z = Array.from({ length: 41 }, (_, n) => thru(SHORE)(n / 40)); path([[L, 120], ...Z, [RR, 110], [L, 110]]); g.closePath(); fill('#17386a'); path(Z); ink(LAMP, 0.9, 1.3); } for (let n = 0; n < 12; n++) seg(220 + n * 26, 128 + (n % 3) * 9, 238 + n * 26, 128 + (n % 3) * 9, LAMP, 0.35, 0.8);
      T.river(T.bend([[150, 128, 3], [128, 170, 6], [140, 216, 10], [120, 300, 18]]), now); T.river(T.bend([[196, 150, 3], [160, 176, 5], [136, 206, 7], [138, 226, 9]]), now); for (const [x, y] of [[92, 180], [178, 214], [84, 248], [44, 210]]) K.palm(x, y, 32, 0.9);
      [[70, 196], [104, 158], [176, 184], [60, 250], [178, 250], [230, 204]].forEach(([x, y], n) => { const u = ramp(k, n * 0.13, n * 0.13 + 0.3); T.village(x + 14, y, 0.62, 3, n * 7, u); one(x - 8, y + 4, HAM, 4.4, u, now); });
      const W = thru([[214, 246], [262, 240], [300, 226], [340, 244], [372, 262]]), [x, y] = W(q); prints(W, q, FOE); haze(x, y, 44, 36, 0.8, FOE); one(x, y, q > 0.5 ? FOE : HAM, 6, k, now); if (q > 0.85) fade(ramp(q, 0.85, 1), () => { T.village(330, 268, 0.8, 4, 80); });
    },
    canaan({ s, now }) { // 十一座有城墙的小城，一座座亮起来
      const k = ramp(s, 0.3, 6); K.sky(1); K.hills(140, L, RR, 0.8); R.ground(140, '#223040'); for (const [x, y] of HILLT) { R.shape([[x - 62, y + 12], [x - 34, y - 12, x, y - 12], [x + 34, y - 12, x + 62, y + 12]]); fill('#26404a'); ink(LEAF, 0.6, 1); }
      for (const [x, y] of [[104, 190], [250, 192], [20, 200], [312, 262], [84, 262], [226, 262]]) R.olive(x, y, 0.62, now);
      HILLT.forEach(([x, y], n) => { const q = ramp(k, n * 0.08, n * 0.08 + 0.14); T.fort(x, y - 6, n ? 0.52 : 0.7, 0.35 + 0.65 * q); if (q > 0) { haze(x, y - 8, 46, 30, 0.7 * q, HAM); one(x + (n ? 0 : 0), y + 8, HAM, n ? 4 : 5.6, q, now); } });
    },
    shem({ s, now }) { // 九个名字，只跟一家：别的停住，一根往上长
      const k = ramp(s, 0.3, 3), q = ramp(s, 2.6, 6.4); day(0.18); land(252, 0.5);
      const B = [[[200, 270], [206, 226], [196, 180], [200, 150]], 20, 12, 0, 0.3, 1], tw = Array.from({ length: 9 }, (_, n) => { const t = Math.PI * (1.03 + (n / 8) * 0.94), r = n === 2 ? 74 : 92 + (n % 2) * 22; return [[[200, 156], [200 + Math.cos(t) * r * 0.5, 150 + Math.sin(t) * r * 0.36], [200 + Math.cos(t) * r * 1.25, 160 + Math.sin(t) * r * 0.86]], 6, 2, 0, 1]; });
      tree([B, ...tw], k, now, { leaf: 0.8 }); tw.forEach((Q, n) => { if (n === 2) return; const [x, y] = thru(Q[0])(k); one(x, y, SHEM, 4, 0.75, now); });
      const [x0, y0] = thru(tw[2][0])(1), E = [[x0, y0], [x0 - 8, y0 - 24], [x0 + 12, y0 - 48], [x0 + 2, y0 - 72]]; limb(E, 3.4, 1.4, q); relay(thru(E), 3, q, now, { c: SHEM, r: 5.5, r1: 7 }); one(x0, y0, SHEM, 6, k, now);
    },
    split({ s, now }) { // 地分开：中间裂出一道水，两边的人隔开
      const k = ramp(s, 1, 6), d = 58 * k; day(0.2); K.hills(140, L, RR, 0.8); g.fillStyle = '#122a52'; g.fillRect(L, 140, RR - L, 400); for (let n = 0; n < 26; n++) { const y = 150 + n * 6; seg(200 - d + 6 + (n % 3) * 9, y, 200 - d + 22 + (n % 4) * 8, y, LAMP, 0.4 * k, 0.8); }
      const J = [[0, 140], [9, 158], [-8, 176], [12, 196], [-6, 218], [14, 240], [-4, 262], [10, 300]]; for (const e of [-1, 1]) { const E = J.map(([x, y]) => [200 + x + e * d * lerp(0.35, 1.15, (y - 140) / 150), y]); path([...E, [e < 0 ? L : RR, 420], [e < 0 ? L : RR, 140]]); g.closePath(); fill('#38323f'); path(E); ink(BARK, 1, 1.8); path(E.map(([x, y]) => [x + e * -4, y + 6])); ink(BARK, 0.35, 1); }
      for (const e of [-1, 1]) at(e * d, 0, 0, () => { for (const [x, y] of pts(24, 200 + e * 88, 214, 64, 46, e + 8)) light(x, y, 3, SHEM, 0.95); fade(k, () => R.booth(200 + e * 108, 176, 0.8, 0.6)); });
      const x = 200 - d - 34; haze(x, 196, 46, 38, 0.8); one(x, 196, GOLD, 7, 1, now); one(200 + d + 40, 190, SHEM, 6, 1, now);
    },
    joktan({ s, now }) { // 一根枝上十三点
      const k = ramp(s, 0.3, 6); day(0.28); land(214, 0.7); R.ground(214, '#3a3338'); for (const [x, y, z] of [[70, 262, 0.7], [190, 250, 0.6], [316, 264, 0.75]]) fade(ramp(k, 0.4, 0.9), () => R.booth(x, y, z, 0.7));
      tree([JOKB], lerp(0.25, 0.9, k), now); const F = thru(JOKB[0]); for (let n = 0; n < 13; n++) { const u = 0.08 + n * 0.068, q = ramp(k, u, u + 0.06), [x, y] = F(u), v = y + (n % 2 ? 20 + RND[n] * 26 : -20 - RND[n + 9] * 40), d = 6 + RND[n + 20] * 14, P = [[x, y], [x + d * 0.8, lerp(y, v, 0.5)], [x + d, v]]; limb(P, 2.8, 1.2, q); if (q > 0) { for (const e of [0.45, 0.75]) for (const r of [-0.9, 0.7]) leaf(lerp(x, x + d, e), lerp(y, v, e), r + (n % 2 ? 1.6 : -1.6), 8 * q); at(d, 0, 0, () => { haze(x, v, 22, 20, 0.6 * q, SHEM); one(x, v, SHEM, 5, q, now); }); } }
    },
    back({ s, now }) { // 回到闪：别的枝暗下去，一条线亮起来
      const k = ramp(s, 0.6, 5.6); day(0.12); land(238, 0.6); R.ground(238, '#232338'); bigTree(now, { side: 1 - k }); for (const [B, c] of [[BJ, JAPH], [BH, HAM]]) B.forEach((Q, i) => one(...thru(Q[0])(1), c, i ? 4 : 5, 1 - 0.85 * k, now)); const F = thru(BS[0][0]), G = thru(TRUNK[0]);
      for (let n = 0; n < 26; n++) { const u = n / 26, q = cl((k - u) * 5), [x, y] = F(1 - u); light(x, y, 1.6, GOLD, 0.9 * q); } const [x, y] = F(1 - 0.98 * k); haze(x, y, 60, 50, 1); one(x, y, SHEM, 7, 1, now); one(...G(1), GOLD, 4, 1, now);
    },
    ten({ s, now }) { // 一条线，十点，最后一点最大
      const k = ramp(s, 0.3, 6.4), F = thru(LINE10); day(0.2 + 0.2 * k); K.hills(196, L, RR, 0.7); R.ground(196, '#25263a'); tufts(200, 80, now, 60);
      limb([[-60, 266], [0, 262], [30, 250], [52, 246]], 24, 17); tree([[LINE10, 17, 5, 0, 1]], lerp(0.12, 1, k), now); relay(F, 10, k, now, { c: SHEM, end: GOLD, r: 5, r1: 11 }); if (k > 0.9) haze(...F(1), 120, 90, ramp(k, 0.9, 1));
    },
    ishmael({ s, now }) { // 旷野里十二顶帐篷，一顶顶亮起来
      const k = ramp(s, 0.4, 6); day(0.4); K.hills(138, L, RR, 0.8); R.ground(138, '#43363a'); tufts(144, 130, now, 40, '196,170,120'); haze(200, 212, 46, 40, 0.8, ISHMAEL); one(200, 212, ISHMAEL, 9, 1, now);
      [[70, 170], [150, 160], [236, 158], [320, 168], [40, 206], [118, 196], [284, 196], [364, 208], [64, 248], [140, 262], [262, 260], [342, 252]].forEach(([x, y], n) => home(x + 10, y, 0.62 + y / 900, ISHMAEL, now, ramp(k, n * 0.075, n * 0.075 + 0.12))); R.camel(200, 184, 0.62, 1, 0, 1);
    },
    keturah({ s, now }) { // 六个，再加七个；往东去的矮树丛
      const k = ramp(s, 0.4, 3.6), q = ramp(s, 3.2, 6.6); day(0.3); land(222, 0.6); R.ground(222, '#33323c'); limb([[200, 262], [198, 234], [202, 204]], 11, 8);
      const W = [-1.3, -0.86, -0.3, 0.26, 0.8, 1.3].map((t, n) => { const r = 88 + (n % 2) * 16; return [[[201, 208], [200 + Math.sin(t) * r * 0.55, 204 - Math.cos(t) * r * 0.5 - 8], [200 + Math.sin(t) * r * 1.3, 206 - Math.cos(t) * r * 0.95]], 5.5, 2, 0, 1]; }); tree(W, k, now, { leaf: 0.7 });
      W.forEach((Q, n) => { const [x, y] = thru(Q[0])(k); haze(x, y, 28, 24, 0.7, KETURAH); one(x, y, KETURAH, 6, 1, now); const m = { 1: 2, 3: 5 }[n]; if (m) for (let i = 0; i < m; i++) { const t = -Math.PI / 2 + (i - (m - 1) / 2) * 0.42 + (n === 1 ? -0.3 : 0.1), r = 34 + (i % 2) * 7; limb([[x, y], [x + Math.cos(t) * r * 0.5, y + Math.sin(t) * r * 0.6], [x + Math.cos(t) * r, y + Math.sin(t) * r]], 2, 0.9, q); one(x + Math.cos(t) * r * q, y + Math.sin(t) * r * q, '226,244,206', 3.6, q, now); } });
      haze(200, 244, 40, 30, 0.7); one(176, 250, GOLD, 7, 1, now); one(226, 252, KETURAH, 7, 1, now);
    },
    twins({ s, now }) { // 一根分两根
      const k = ramp(s, 0.6, 6); day(0.2); K.hills(230, L, RR, 0.8); tree(FORKB, lerp(0.3, 1, k), now); const M = thru(FORKB[0][0])(1); haze(...M, 40, 34, 0.7, ISAAC); one(...M, ISAAC, 7.5, 1, now); ring(...M, 13, ISAAC, 0.8, 1);
      const [a, b] = thru(FORKB[1][0])(k), [c, d] = thru(FORKB[2][0])(k); haze(a, b, 60, 50, 0.9); one(a, b, GOLD, 8, 1, now); haze(c, d, 50, 40, 0.8, ESAU); one(c, d, ESAU, 7.5, 1, now);
    },
    esau({ s, now }) { // 五个儿子散进红岩山；两家往下记
      const k = ramp(s, 0.4, 4), q = ramp(s, 3.2, 6.6); N.seir(now, { y: 150, day: 0.35 }); N.crag(64, 214, 120, 96, 1); N.crag(338, 214, 128, 110, 2); haze(200, 250, 50, 34, 0.8, ESAU); one(200, 252, ESAU, 9, 1, now);
      const Z = [[116, 222, 7], [292, 214, 4], [168, 186, 0], [238, 190, 0], [204, 166, 0]]; Z.forEach(([x, y, m], n) => { const u = lerp(200, x, k), v = lerp(250, y, k); fade(ramp(k, 0.8, 1), () => R.booth(x + 24, y - 2, 0.7, 0.8)); haze(u, v, 24, 20, 0.6, ESAU); one(u, v, ESAU, 5.6, 1, now); pts(m || 1, x + 8, y + 18, 38, 14, n + 3).forEach(([X, Y]) => { if (m) one(lerp(x, X, q), lerp(y, Y, q), '255,160,130', 3.4, q, now); }); });
    },
    seir({ s, now }) { // 本来就住在那里的七家，和一个妹妹
      const k = ramp(s, 0.3, 4), q = ramp(s, 3.8, 6.6); N.seir(now, { y: 146, day: 0, night: 1 }); [[74, 186], [150, 170], [250, 168], [330, 186], [60, 246], [140, 232], [342, 244]].forEach(([x, y], n) => { const u = ramp(k, n * 0.12, n * 0.12 + 0.2); home(x + 8, y, 0.78, HORI, now, 0.25 + 0.75 * u, u); [[24, 9], [36, 2], [31, 15]].forEach(([a, b], i) => one(x + a + RND[n * 3 + i] * 5, y + b, HORI, 2.6, u, now)); });
      R.fire(236, 240, 0.7, now); haze(236, 236, 70, 40, 0.5, HAM); one(200, 236, HORI, 6.5, 1, now); haze(266, 238, 34, 28, q, PINK); one(lerp(306, 266, q), 238, PINK, 6.5, q, now);
    },
    noking({ s, now }) { // 左边以色列人只有帐篷，右边红山上已经有城有王
      const k = ramp(s, 0.6, 5.4); K.sky(1); K.hills(160, L, 230, 0.8); R.ground(160, '#26303c'); [[230, 160, 70], [310, 176, 90], [400, 170, 84]].forEach(([x, y, h], n) => N.crag(x + 20, y + 20, 130, h, n + 1, 0.4)); g.fillStyle = '#44302f'; path([[214, 178], [196, 300], [RR, 300], [RR, 178]]); g.closePath(); g.fill(); T.river(T.bend([[196, 164, 5], [186, 200, 9], [196, 240, 12], [178, 300, 16]]), now);
      for (const [x, y, z] of [[60, 186, 0.7], [130, 194, 0.72], [42, 226, 0.8], [124, 240, 0.85]]) home(x, y, z, LAMP, now, 1, 0.6); flock(12, 90, 258, 70, 10, LAMP, now, { r: 2.6, seed: 5 });
      N.hold(300, 226, 1.15, k); kingLit(300, 250, now, k, 9);
    },
    kings({ s, now }) { // 八座小城；一个灭了，下一个在别处亮
      const k = ramp(s, 0.2, 8.6) * 7.999; N.seir(now, { y: 142, day: 0, night: 1, h: 46 }); const at8 = Math.min(7, Math.floor(k * 1.02)); EDOM.forEach(([x, y], n) => { N.hold(x, y, 0.66, n === at8 ? 1 : 0.08); }); EDOM.forEach(([x, y], n) => { if (n < at8) { N.gone(x, y + 12, 4.6); } });
      for (let n = 0; n < at8; n++) { const [a, b] = EDOM[n], [c, d] = EDOM[n + 1]; for (let i = 1; i < 9; i++) { ell(lerp(a, c, i / 9), lerp(b, d, i / 9) + 12, 0.9, 0.9); fill(`rgba(${KING},0.5)`); } } const [x, y] = EDOM[at8]; kingLit(x, y + 12, now, 1, 7.5);
    },
    hadad({ s, now }) { // 摩押地的一仗：红的一队压过去，骆驼队散开
      const k = ramp(s, 0.6, 5.6); day(0.3); K.hills(150, L, RR, 0.8); R.ground(150, '#3a3138'); tufts(156, 120, now, 50, '190,170,120'); const x0 = lerp(20, 150, k); for (const [x, y] of pts(20, x0, 214, 66, 36, 4)) { light(x, y, 3.2, ESAU, 1); } for (let n = 0; n < 7; n++) R.spear(x0 - 40 + n * 15, 222 + (n % 3) * 9, 46, 1, 0.5); kingLit(x0 + 58, 208, now, 1, 9);
      for (let n = 0; n < 4; n++) R.camel(lerp(250, 330 + n * 34, k) + n * 30, 182 + n * 24, 0.66, now * 5 * (1 - k) + n, 0, 1); for (const [x, y] of pts(12, lerp(262, 340, k), 224, 50 + 20 * k, 40, 11)) if (x < 420) { if (RND[Math.round(x + y) % 900 | 0] < 0.35 * k) out(x, y, 3.2, '206,160,140'); else light(x, y, 3.2, '206,160,140', 1); } R.dust(lerp(200, 280, k), 236, 60, now, 0.7);
    },
    mothers({ s, now }) { // 王和妻子，妻子身后母亲、外祖母
      const k = ramp(s, 1, 6); K.sky(1); K.hills(150, L, RR, 0.6); R.ground(196, '#44302f'); R.house(118, 206, 1.35, now, { c: '#5a3f3a' }); R.house(276, 200, 1.0, now, { c: '#523a38' }); kingLit(112, 230, now, 1, 10);
      [[176, 236, 8, 'P'], [244, 230, 7], [310, 224, 6.2]].forEach(([x, y, r], n) => { const q = n ? ramp(k, n * 0.36 - 0.2, n * 0.36 + 0.15) : 1; if (n && q > 0) { const [a, b] = [[176, 236], [244, 230]][n - 1]; for (let i = 1; i < 8; i++) { ell(lerp(a, x, i / 8), lerp(b, y, i / 8), 1, 1); fill(`rgba(${PINK},${0.75 * q})`); } } haze(x, y, 34, 30, 0.7 * q, PINK); one(x, y, PINK, r, q, now); });
    },
    chiefs({ s, now }) { // 十一家，各在自己的岩山脚下
      const k = ramp(s, 0.3, 6); N.seir(now, { y: 150, day: 0.5 }); [[50, 190], [130, 176], [214, 184], [296, 176], [370, 190], [84, 226], [170, 222], [258, 226], [344, 230], [128, 264], [268, 266]].forEach(([x, y], n) => { const q = ramp(k, n * 0.08, n * 0.08 + 0.14); if (n % 2 === 0) N.crag(x + 4, y - 4, 60, 38, n, 0.1); fade(0.3 + 0.7 * q, () => R.booth(x + 8, y, 0.66, q)); if (q > 0) { haze(x - 18, y + 6, 22, 18, 0.7 * q, ESAU); one(x - 18, y + 6, ESAU, 5, q, now); } });
    },
    left({ s, now }) { // 整棵树：旁边的枝暗下去，剩最上面一枝金的
      const k = ramp(s, 0.8, 6.6); day(0.12 + 0.12 * k); land(238, 0.6); R.ground(238, '#232338'); bigTree(now, { side: 1 - k }); const side = [...BJ, ...BH, BS[1], BS[2]].map((Q) => thru(Q[0])(1)), C = [JAPH, JAPH, JAPH, JAPH, HAM, HAM, HAM, HAM, ESAU, ISHMAEL];
      side.forEach(([x, y], n) => { const q = cl(1 - (k * 1.4 - n * 0.09) * 2); if (q > 0.02) one(x, y, C[n], 5, q, now); if (q < 0.9) out(x, y, 3.6, C[n], 0.8 * (1 - q)); });
      relay(thru(MAINLINE), 14, k, now, { r: 2.6, r1: 9 }); if (k > 0.85) { haze(206, 38, 120, 80, ramp(k, 0.85, 1)); }
    },
  };
};
export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets: SETS }, opts);
