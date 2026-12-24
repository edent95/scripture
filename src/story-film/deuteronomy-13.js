// 《申命记》第 13 章故事版的画面：先知、亲人、整座城，三种来劝人拜别神的情形。
// 光色照第 1、12 章：摩西 金加杖，百姓 蓝白，长老 大一点的蓝白加一圈；来劝的人 先是普通的蓝白，话说出口就染成暗红。
// 处死只画灭了的光圈和石堆，灭城只画灯一扇扇熄、火和废堆。上帝没有样子，只有光。
import { LAMP, PALE, TAU, cl, lerp, makeFilm, ramp, seeded, GOLD } from './kit.js';
import { FOE, SAND, lawland } from './deuteronomy-12.js';

const RND = (() => { const r = seeded(1319); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '不可加添，也不可删减', set: 'words', dur: 7, p: {} },
  { at: '预先说出一个神迹', set: 'sign', dur: 7.5, p: {} },
  { at: '这是上帝在试验你们', set: 'fork', dur: 7.5, p: {} },
  { at: '那个先知要被处死', set: 'out', dur: 7.5, p: {} },
  { at: '如果来的是你的兄弟', set: 'whisper', dur: 7.5, p: {} },
  { at: '不管那是近处的神', set: 'ends', dur: 7, p: {} },
  { at: '也不可替他遮掩', set: 'stones', dur: 7.5, p: {} },
  { at: '全以色列都会听见', set: 'hear', dur: 7.5, p: {} },
  { at: '如果听说有一座城', set: 'inquire', dur: 7.5, p: {} },
  { at: '用刀击杀那城的居民', set: 'dark', dur: 7, p: {} },
  { at: '城里的财物都要聚到广场上', set: 'fire', dur: 8, p: {} },
  { at: '一点都不可沾在你手上', set: 'clean', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = lawland(K), { M, J, O, S, F, bend, cairn, fade, field, glow, hands, holy, one, quad, shape } = W;
  const tint = (k) => LAMP.split(',').map((v, i) => Math.round(lerp(+v, +FOE.split(',')[i], k))).join(',');
  return {
    words({ s, now }) {
      // 一卷写好的话摊在石台上：右边想接上一截，接不上，落在地上；左边的小刀伸过来要割，也放下了
      const b = ramp(s, 2.6, 4.6), c = Math.sin(Math.PI * cl((s - 0.4) / 3.6)), d = ramp(s, 2.6, 4.2); J.day(0.2); J.ridge(150, 50, { seed: 1 }); J.ground(150, '#332c3a'); glow(200, 140, 170, 0.45, GOLD); W.level(200, 214, 250, 1.6); W.sheet(200, 154, 176, 82); const x = lerp(392, 330, ramp(s, 0, 1.6)) + 8 * b, y = lerp(134, 240, b); at(x, y, b * 1.4, () => { quad([[-20, -36], [20, -38], [21, 34], [-19, 37]], '#a08c62', '250,226,176', 1, 1.2); for (let n = 0; n < 5; n++) seg(-13, -24 + n * 12, 12 - (n % 2) * 7, -25 + n * 12, '90,66,44', 0.8, 2); }); at(lerp(0, 74, c) + 60 * d, lerp(130, 236, d), lerp(1.5, 1.7, d), () => S.blade(0, 0, 2.2, 0)); one(28, 214, LAMP, 6, 1, now); one(372, 200, LAMP, 6, 1, now); M.moses(200, 250, 1.3);
    },
    sign({ s, now }) {
      // 他指着天上说的那颗星真的亮了，众人围过来；他的光却染红了，影子指向后面那几根石柱
      const k = ramp(s, 0.6, 2.4), v = ramp(s, 2.8, 5.8); sky(1); { const q = 12 + 5 * Math.sin(now * 2); glow(230, 58, 60 * k, 0.9 * k, LAMP); for (const [u, w] of [[1, 0], [0, 1], [0.7, 0.7], [0.7, -0.7]]) seg(230 - u * q * 1.6 * k, 58 - w * q * 1.6 * k, 230 + u * q * 1.6 * k, 58 + w * q * 1.6 * k, LAMP, k, 1.2); ell(230, 58, 4 * k, 4 * k); fill(`rgba(244,248,255,${k})`); } J.ridge(158, 44, { seed: 4 }); M.earth(160, '#2a2838', PALE, 0.4); for (const [x, y, z, n] of [[330, 196, 1, 1], [364, 206, 1.25, 2], [396, 194, 0.9, 3]]) J.stele(x, y, z, n); const c = tint(v); one(214, 196, c, 8.4, 1, now); M.words(214, 190, 232, 70, now, LAMP, 1 - v, 12, 8); M.words(224, 194, 350, 176, now, FOE, v, 16, 8); for (let n = 0; n < 34; n++) { const t = RND[n] * TAU, d = 1 + RND[n + 40] * 1.1, x = 206 + Math.cos(t) * 74 * d + v * 26 * (RND[n + 80] > 0.5 ? 1 : 0), y = 226 + Math.sin(t) * 18 * d; light(x, y, 4 + RND[n + 120], LAMP, 1); }
    },
    fork({ s, now }) {
      // 岔路：右边通到石柱那里，左边通到发光的云柱；众人站住，然后跟着光走
      const k = ramp(s, 1, 7); J.day(0.18); J.ridge(150, 56, { seed: 8 }); M.earth(152, '#312a38', SAND, 0.5); M.X.pillar(76, 196, 170, 18, now, 0.75); glow(76, 150, 130, 0.5, GOLD); for (const [x, y, z, n] of [[318, 182, 1, 1], [350, 190, 1.2, 2]]) J.stele(x, y, z, n); one(300, 190, FOE, 6, 1, now); const A = bend([[210, 268], [206, 238], [170, 220], [116, 210]]), B = bend([[210, 268], [212, 238], [250, 220], [300, 204]]); M.prints(B, 1, PALE, 0.9, 0.09); M.prints(A, 1, GOLD, 1.3, 0.07); for (let n = 0; n < 26; n++) { const t = cl(k * 1.25 - RND[n] * 0.35), [x, y] = A(t); light(x + (RND[n + 40] - 0.5) * 80 * lerp(1, 0.8, t), y + (RND[n + 80] - 0.5) * 24 - 4 + 8 * t, 4.4, LAMP, 1); }
    },
    out({ s, now }) {
      // 营地外面：那点暗红灭了，只剩空圈和一堆石头；另一边，众人记起的是一条从水里走出来的路
      const k = ramp(s, 0.4, 2.6), v = ramp(s, 2.6, 6.2); J.day(0.12); M.X.far(150, 0.5); M.earth(154, '#2c2736', SAND, 0.5); for (const e of [-1, 1]) { shape([[92 + e * 15, 236], [92 + e * 26, 200, 92 + e * 20, 168], [92 + e * 60, 150, 92 + e * 92, 170], [92 + e * 98, 210, 92 + e * 96, 236]]); g.closePath(); fill('#21508c'); ink(LAMP, 0.85, 1.3); for (let n = 0; n < 5; n++) { shape([[92 + e * (28 + n * 14), 226 - n], [92 + e * (34 + n * 13), 200, 92 + e * (34 + n * 13) + Math.sin(now + n) * 2, 178]]); ink(LAMP, 0.35, 1); } } M.queue((t) => [92 + Math.sin(t * 5) * 6, lerp(172, 236, t)], 14, now, { r: 3.4, wide: 4, t0: 0, t1: lerp(0.3, 1, v) }); glow(92, 200, 90, 0.4, GOLD); if (k < 0.98) one(300, 214, FOE, 8, 1 - k, now); if (k > 0.4) M.gone(300, 214, 8, ramp(k, 0.4, 1)); cairn(350, 246, 0.95, Math.floor(12 * v + 0.01)); M.mass(200, 262, 120, 5, 16, { r: 4, now, seed: 30 });
    },
    whisper({ s, now }) {
      // 夜里的屋中，灯放在壁龛里；一点光挨近另一点，暗红的话一颗颗飘过去，听的那一点往后退开
      const a = ramp(s, 0, 2), b = ramp(s, 3.4, 6); M.room(now, { door: 1, dayK: 0 }); O.lamp(96, 128, 0.9, now); quad([[76, 138], [118, 138], [114, 146], [80, 146]], '#5a4038', SAND, 1, 1.1); O.mat(150, 236, 84, 20); J.jar(40, 226, 44); O.pot(66, 232, 30); const x = lerp(312, 226, a), y = lerp(214, 206, a), X = lerp(166, 116, b); one(X, 210, LAMP, 7.6, 1, now); one(x, y, tint(ramp(s, 0.6, 1.8)), 7.6, 1, now); M.words(x - 8, y - 2, X + 8, 206, now, FOE, ramp(s, 1, 1.8) * (1 - b * 0.55), 14, 7);
    },
    ends({ s, now }) {
      // 从地这头到地那头，一根根各样的石柱和木柱，由近到远亮出来
      const k = ramp(s, 0, 5.6); J.day(0.14); J.ridge(128, 40, { seed: 9 }); M.earth(132, '#2a2c38', PALE, 0.4); const P = [[40, 236, 1.7, 0], [128, 226, 1.35, 1], [330, 236, 1.6, 0], [256, 214, 1.15, 2], [196, 194, 0.85, 1], [90, 186, 0.75, 0], [316, 186, 0.75, 1], [238, 168, 0.5, 0], [150, 164, 0.46, 2], [370, 164, 0.5, 0], [30, 160, 0.44, 1], [-60, 214, 1.2, 1], [460, 214, 1.2, 2], [290, 150, 0.32, 0], [200, 148, 0.3, 1], [106, 148, 0.3, 2], [540, 190, 0.8, 0], [-140, 190, 0.8, 2]]; [...P.entries()].sort((a, b) => a[1][1] - b[1][1]).forEach(([n, [x, y, z, t]]) => { const a = ramp(k * 18, n * 0.95, n * 0.95 + 2); if (a <= 0) return; glow(x, y - 24 * z, 46 * z, 0.4 * a, FOE); fade(a, () => (t === 0 ? J.stele(x, y, z, n) : t === 1 ? J.asherah(x, y, z * 0.62) : J.baal(x, y, z * 0.55, now + n, { fire: 0.7 }))); }); one(200, 250, LAMP, 7, 1, now); glow(200, 250, 50, 0.5, LAMP);
    },
    stones({ s, now }) {
      // 遮着他的布帘掀开；光先灭了，才有第一块石头，后来是众人的
      const o = ramp(s, 0.2, 1.4), k = ramp(s, 1.4, 2.8), a = ramp(s, 3, 3.8), b = ramp(s, 4, 6.8); J.day(0.12); J.ridge(150, 46, { seed: 2 }); J.town(66, 178, 0.6, now, 0.5); M.earth(172, '#2e2836', SAND, 0.5); for (const e of [196, 292]) seg(e, 238, e, 158, '66,44,32', 1, 5); for (const e of [196, 292]) seg(e, 238, e, 158, WOODC, 1, 3); seg(190, 160, 298, 160, WOODC, 1, 3); { const w = lerp(92, 20, o); g.beginPath(); g.moveTo(198, 161); for (let n = 0; n <= 10; n++) g.lineTo(198 + (w * n) / 10, 226 + (n % 2) * 4 - o * 6); g.lineTo(198 + w, 161); g.closePath(); fill('#4a3444'); ink(SAND, 1, 1.2); for (let n = 1; n < 7; n++) seg(198 + (w * n) / 7, 162, 198 + (w * n) / 7, 222, SAND, 0.4, 0.9); } if (k < 0.98) one(256, 206, FOE, 8, (1 - k) * (0.4 + 0.6 * o), now); if (k > 0.4) M.gone(256, 206, 8, ramp(k, 0.4, 1)); if (a > 0) fade(a, () => S.stone(316, 246, 10, 0)); cairn(352, 252, 0.9, Math.floor(b * 11.99)); one(150, 236, LAMP, 7, 1, now); M.mass(60, 256, 110, 10, 22, { r: 4, seed: 50, now });
    },
    hear({ s, now }) {
      // 从那堆石头起，报信的光沿着路跑到一个个村子，村里人都出来了
      const k = ramp(s, 0.2, 6); sky(0.9); J.ridge(130, 40, { seed: 5 }); M.earth(132, '#26303a', PALE, 0.4); cairn(200, 208, 0.62, 12); const V = [[66, 168], [330, 162], [44, 236], [352, 238], [200, 152], [-80, 200], [480, 200]]; V.forEach(([x, y], n) => { const P = (t) => [lerp(200, x, t) + Math.sin(t * Math.PI) * (n % 2 ? 14 : -14), lerp(204, y + 8, t)], t = cl(k * 1.35 - n * 0.03); M.prints(P, t, PALE, 0.7, 0.07); M.hamlet(x, y, 0.62, GOLD, 0.25 + 0.75 * ramp(t, 0.85, 1)); const [a, b] = P(t); one(a, b, LAMP, 4.6, 1, now); const q = ramp(t, 0.85, 1); if (q > 0) for (let m = 0; m < 7; m++) light(x - 30 + m * 10 + RND[m + n * 7] * 5, y + 10 + RND[m + n * 7 + 60] * 9 * q, 3, LAMP, q); });
    },
    inquire({ s, now }) {
      // 天黑了，几位长老举着火把绕着城查看，走到门前，一家家问
      const k = ramp(s, 0.2, 6.4); sky(0.8); J.ridge(150, 44, { seed: 3 }); M.earth(154, '#272837', PALE, 0.4); J.tell(200, 206, 0.92, now, { lit: 0.8, windows: ['226,104,80', '255,206,122'] }); [[24, 246, 96, 232], [382, 248, 306, 232], [200, 262, 200, 238], [70, 256, 146, 250], [336, 258, 256, 252]].forEach(([x0, y0, x1, y1], n) => { const x = lerp(x0, x1, k), y = lerp(y0, y1, k); M.elder(x, y, 1, 6.4); S.torch(x + (n % 2 ? -17 : 17), y - 2, 0.62, now + n); }); for (let n = 0; n < 5; n++) light(176 + n * 12, 214 + (n % 2) * 4, 3.4, tint(0.95), ramp(s, 4.4, 5.6));
    },
    dark({ s, now }) {
      // 城里的灯一扇扇灭掉，圈里的牲畜也不见了，只剩城门外插着的刀
      const k = ramp(s, 0.4, 5.8); sky(0.6); J.ridge(150, 44, { seed: 3 }); M.earth(154, '#232331', PALE, 0.35); M.town(200, 204, 0.92, now, k); for (let n = 0; n < 18; n++) { const a = ramp(k * 18, n, n + 1.5), x = 80 + RND[n + 200] * 240, y = 222 + RND[n + 240] * 28; if (a < 1) light(x, y, 4, tint(0.95), 1 - a); if (a > 0.3) M.gone(x, y, 4, a); } for (const [x, y] of [[36, 238], [368, 240]]) { for (let m = 0; m < 6; m++) seg(x - 34 + m * 13, y + 2, x - 34 + m * 13, y - 14, WOODC, 0.9, 2.2); seg(x - 38, y - 9, x + 36, y - 9, WOODC, 0.9, 1.8); fade(1 - k, () => { S.beast('sheep', x - 8, y - 4, 0.6); S.beast('sheep', x + 16, y - 2, 0.55); }); }
    },
    fire({ s, now }) {
      // 财物堆在广场上，火起来，连城一起烧，最后只剩一座土堆
      const b = Math.min(ramp(s, 0.4, 2), 1 - ramp(s, 5, 6.8)), r = ramp(s, 3, 6.4); sky(0.6); J.ridge(150, 44, { seed: 3 }); M.earth(154, '#262331', PALE, 0.35); if (r > 0) W.mesa(200, 168, 190, 214, 90, '#383040'); J.tell(200, 212, 0.98, now, { lit: 0, burn: b, ruin: r }); if (r < 0.9) fade(1 - r, () => { for (const [x, y] of [[172, 246], [196, 250], [222, 247]]) J.sack(x, y, 0.8); J.jar(244, 250, 32); S.cloak(146, 246, 0.4, 0); O.basket(268, 250, 1.1); J.fire(206, 236, 1.2 * b + 0.01, now, b); }); if (r > 0) { for (let n = 0; n < 40; n++) { ell(60 + RND[n] * 280, 206 + RND[n + 50] * 44, 3 + RND[n + 100] * 6, 1.6 + RND[n + 100] * 2); fill(`rgba(16,14,24,${0.7 * r})`); } J.smoke(150, 176, 70, now, 0.5 * r, 0.7); J.smoke(262, 180, 56, now + 3, 0.4 * r, 0.6); }
    },
    clean({ s, now }) {
      // 灰堆旁还有几块银子和一件外衣，没有人拿，人都走开了；走远以后，地上的光一点点多起来，和星一样多
      const k = ramp(s, 0.2, 3.6), v = ramp(s, 2.8, 7.2); sky(1); J.ridge(142, 40, { seed: 6 }); M.earth(146, '#27333a', PALE, 0.4); O.ash(82, 232, 66, 1); W.silver(66, 238, 9, 1.1); S.cloak(116, 236, 0.42, 0.2); at(38, 238, 1.2, () => J.jar(0, 0, 30)); const x = lerp(146, 268, k); M.prints((t) => [lerp(146, x - 10, t), 240], 1, LAMP, 1.1, 0.1); one(x, 222, LAMP, 7.6, 1, now); glow(286, 206, 130, 0.45 * v, GOLD); for (let n = 0; n < 120; n++) { const a = ramp(v * 1.3 - RND[n + 300] * 0.9, 0, 0.3), X = 200 + RND[n + 440] * 420, Y = 158 + RND[n + 580] * 96; if (a > 0 && Math.hypot(X - x, Y - 222) > 18) light(X, Y, 2.4 + (Y - 158) * 0.018, LAMP, a); }
    },
  };
};
const WOODC = '190,140,96';

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
