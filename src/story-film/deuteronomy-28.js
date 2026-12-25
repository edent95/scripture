// 《申命记》第 28 章故事版的画面：祝福和咒诅一对一对照着画（追上、筐子和揉面盆、一条路七条路、雨和尘土），然后是围城、剩下的几个人、分散、船。
// 光色照第 1、23 章：百姓 蓝白，外族与敌人 暗红，寄居的人 浅陶色；自己立的王 淡紫，额带单独落在地上。福气 = 金光，灾祸 = 灰红的烟。
// 围城里吃儿女那几句照经文写在字里，画面只画空锅、熄掉的灯和城墙。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CREAM, FOE, GUEST, MUD, SAND, WOOD, late } from './deuteronomy-23.js';
import { firsts } from './deuteronomy-26.js';

const RND = (() => { const r = seeded(2833); return Array.from({ length: 1400 }, () => r()); })();
const VIOLET = '200,168,244';

export const BEATS = [
  { at: '下面这一切福气都要临到你', set: 'overtake', dur: 7.5, p: {} },
  { at: '你的筐子和你的揉面盆都蒙福', set: 'full', dur: 7.5, p: {} },
  { at: '仇敌来了', set: 'seven', dur: 7.5, p: {} },
  { at: '打开他美好的仓库', set: 'rain', dur: 8, p: {} },
  { at: '只要你不偏右也不偏左', set: 'head', dur: 7.5, p: {} },
  { at: '前面那些话就全都反过来', set: 'chased', dur: 7.5, p: {} },
  { at: '在城里受咒诅', set: 'empty', dur: 7.5, p: {} },
  { at: '庄稼也会枯萎、发霉', set: 'blight', dur: 7.5, p: {} },
  { at: '你头上的天要变成铜', set: 'bronze', dur: 8, p: {} },
  { at: '要在他们面前分七条路逃跑', set: 'flee', dur: 8, p: {} },
  { at: '你要在正午摸索', set: 'noon', dur: 7.5, p: {} },
  { at: '你盖了房子', set: 'house', dur: 7.5, p: {} },
  { at: '驴在你面前被抢走', set: 'herds', dur: 7, p: {} },
  { at: '儿子和女儿也被交给别的民族', set: 'children', dur: 8, p: {} },
  { at: '你和你立的王', set: 'king', dur: 7.5, p: {} },
  { at: '因为蝗虫把它吃光了', set: 'locust', dur: 8, p: {} },
  { at: '会越升越高', set: 'sink', dur: 7.5, p: {} },
  { at: '为什么会这样', set: 'yoke', dur: 7.5, p: {} },
  { at: '从地的尽头', set: 'eagle', dur: 7.5, p: {} },
  { at: '他们要围住你所有的城', set: 'siege', dur: 8, p: {} },
  { at: '粮食全没了', set: 'pot', dur: 8, p: {} },
  { at: '连书上没有写的也会来', set: 'book', dur: 7.5, p: {} },
  { at: '你们本来像天上的星那样多', set: 'stars', dur: 8, p: {} },
  { at: '分散到万民中', set: 'scatter', dur: 8, p: {} },
  { at: '巴不得现在是晚上', set: 'dread', dur: 8, p: {} },
  { at: '用船把你们送回埃及', set: 'ships', dur: 8, p: {} },
  { at: '是上帝在摩押地吩咐摩西', set: 'moab', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = late(K), { M, J, X, basket, beam, bend, dusk, eagle, fade, field, front, glow, one, quad, shape, sheet } = W, fruit = firsts(K, W);
  const ROAD = bend([[-120, 252], [20, 246], [130, 222], [230, 226], [330, 206], [470, 196]]);
  /** 弯弯的一条路，从左走到右 */
  const road = (c = SAND, a = 0.7) => { for (const e of [-1, 1]) { const P = []; for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = ROAD(t); P.push([x, y + e * lerp(26, 13, t)]); } path(P); ink(c, a, 1.4); } };
  const smoke = (x, y, r, a, n) => { glow(x, y, r * 2.2, 0.55 * a, '150,46,44'); shape([[x - r, y + r * 0.6], [x - r * 0.4, y - r * 0.2, x + Math.sin(n) * r * 0.5, y], [x + r * 0.6, y + r * 0.2, x + r * 0.5 + Math.cos(n) * 3, y - r]]); ink('206,96,84', 0.75 * a, 1.6); };
  /** 揉面盆：木头挖的长浅盆；d 里面的面团发起来几成，crack 裂了几成 */
  const trough = (x, y, k, d, crack = 0) => at(x, y, 0, () => { g.scale(k, k); ell(0, -20, 46, 9); fill('#3a261e'); ink(CREAM, 1, 1.3); if (d > 0) { shape([[-38, -20], [-34, -20 - 26 * d, 0, -22 - 26 * d], [34, -20 - 26 * d, 38, -20], [0, -12, -38, -20]]); g.closePath(); fill('#ecd9ae'); ink('255,246,220', 1, 1.2); } shape([[-46, -20], [-40, 0, -24, 0], [24, 0], [40, 0, 46, -20], [0, -8, -46, -20]]); g.closePath(); fill('#7a5636'); ink(CREAM, 1, 1.4); if (crack > 0) { path([[4, -14], [10, -9], [5, -5], [12, 0]].slice(0, 1 + Math.ceil(crack * 3))); ink('16,10,12', 1, 3); } });
  /** 一条路来，七条路逃：c 来的那一群的颜色，d 守在左边的那一群 */
  const seven = (s, now, c, d) => {
    const a = ramp(s, 0, 2.6), b = ramp(s, 3.2, 7); J.day(0.25); J.ridge(112, 40, { seed: 4 }); X.earth(110, '#3a3138', SAND, 0.4); const E = [[430, 124], [450, 152], [470, 180], [480, 208], [470, 236], [440, 262], [390, 286]], S = (n) => bend([[156, 206], [230, lerp(206, E[n][1], 0.32)], [320, lerp(206, E[n][1], 0.72)], E[n], [E[n][0] + 200, E[n][1] + (E[n][1] - 206) * 0.8]]);
    E.forEach((_, n) => { const P = S(n), Q = []; for (let t = 0; t <= 1.001; t += 0.1) Q.push(P(t)); path(Q); ink(SAND, n === 3 ? 0.9 : 0.25 + 0.65 * b, n === 3 ? 9 : 6); path(Q); ink('70,56,58', 1, n === 3 ? 6.4 : 3.8); });
    M.mass(66, 212, 56, 34, 34, { r: 4.4, c: d, now, seed: 20 }); for (let n = 0; n < 49; n++) { if (b <= 0) { const [x, y] = S(3)(cl(lerp(0.9, 0.04, a) + RND[n] * 0.26)); light(x, y + (RND[n + 60] - 0.5) * 20, 4.4, c, 1); } else { const [x, y] = S(n % 7)(cl(0.02 + RND[n] * 0.16 + b * (0.36 + RND[n + 120] * 0.3))); light(x, y + (RND[n + 60] - 0.5) * 12, 4.2, c, 1); } }
  };
  /** 一个麦穗：两排谷粒，顶上几根芒 */
  const ear = (x, y, r, c) => at(x, y, r, () => { for (const e of [-1, 0, 1]) seg(0, -6, e * 4, -17, c, 0.7, 0.7); for (let q = 0; q < 3; q++) for (const e of [-1, 1]) { ell(e * 1.7, -1 - q * 3.4, 1.5, 2.5, e * 0.45); fill(`rgb(${c})`); } });
  /** 一片庄稼：good 好的几成，剩下的发黑垂下 */
  const crop = (y, now, good, n = 170, h0 = 34) => { for (let m = 0; m < n; m++) { const x = L + ((m + RND[m]) / n) * (R - L), g1 = typeof good === 'function' ? good(x) : good, h = h0 * (0.8 + RND[m + 100] * 0.4), b = (1 - g1) * 13, c = g1 > 0.5 ? '214,176,100' : '112,92,84', yy = y + RND[m + 200] * 12; shape([[x, yy], [x, yy - h * 0.7, x + b * 0.6, yy - h * (1 - 0.18 * (1 - g1))]]); ink(c, 1, 1.5); ear(x + b, yy - h * (1 - 0.3 * (1 - g1)), (1 - g1) * 2 + 0.12 + Math.sin(now + m) * 0.08, g1 > 0.5 ? '244,212,130' : '92,74,72'); } };
  const locust = (x, y, k, t) => at(x, y, -0.2, () => { g.scale(k, k); ell(0, 0, 8, 2.4); fill('#8a7a3a'); ink('240,224,150', 1, 0.8); const f = Math.sin(t * 20) * 3; shape([[2, -1], [-3, -9 - f, -12, -8 - f]]); ink('240,232,200', 0.9, 1.6); shape([[-1, 1], [-6, -4, -11, 5]]); ink('240,224,150', 1, 1); ell(8, -0.6, 2, 2); fill('#b8a458'); });
  return {
    overtake({ s, now }) {
      // 一点光在路上走；麦穗、果子和金光从后面赶上来，追上它，绕在它四周
      const k = ramp(s, 0, 7), [x, y] = ROAD(lerp(0.2, 0.62, k)), c = ramp(s, 1.6, 5.4); field(now, { gy: 150, k: 0.5 }); road(); for (let n = 0; n < 70; n++) { const t = RND[n] * TAU + now * 0.4, d = 18 + RND[n + 80] * 46, [px, py] = ROAD(lerp(-0.02, 0.1, RND[n + 160])), ex = x + Math.cos(t) * d * 1.3, ey = y - 14 + Math.sin(t) * d * 0.6, u = lerp(px - 60, ex, c), v = lerp(py - RND[n + 240] * 60, ey, c); glow(u, v, 7, 0.6, GOLD); ell(u, v, 2, 2); fill('rgba(255,226,150,1)'); } [[-40, -34, 0], [36, -40, 1], [-8, -58, 2], [54, -8, 3], [-58, -4, 4]].forEach(([dx, dy, m]) => { const u = lerp(-60 + m * 14, x + dx, c), v = lerp(210 - m * 8, y + dy + Math.sin(now + m) * 3, c); if (m === 0) W.sheaf(u, v + 18, 0.5); else if (m === 1) M.pome(u, v, 1.1); else if (m === 2) M.cluster(u, v - 14, 0.36); else if (m === 3) M.fig(u, v, 1.1); else J.loaf(u, v, 10); }); glow(x, y, 90, 0.5 * c, GOLD); one(x, y, LAMP, 8, 1, now);
    },
    full({ s, now }) {
      // 亮着灯的屋子；筐子慢慢装满，盆里的面团发起来；那点光走进门，又走出来
      const k = ramp(s, 0.3, 4.4), w = Math.sin(Math.PI * cl(s / 6)); field(now, { gy: 150, k: 0.45 }); front(200, 212, 150, 90, { lit: 1, dw: 42, dh: 62 }); basket(78, 252, 1.05, () => fruit(k * 7)); trough(324, 252, 1.2, k); one(lerp(206, 200, w), lerp(244, 200, w), LAMP, 8, 1, now); glow(200, 230, 150, 0.3 * k, GOLD);
    },
    seven({ s, now }) { seven(s, now, FOE, LAMP); },
    rain({ s, now }) {
      // 天上开了一处，金亮亮的，雨斜斜落下；庄稼长起来，仓房一座座装满
      const k = ramp(s, 0.4, 6); J.day(0.35); J.ridge(156, 40, { c: '#2a3c4c', seed: 3 }); J.ground(156, '#264236'); glow(200, 10, 190, 0.7 * ramp(s, 0, 1.6), GOLD); X.cloud(90, 40, 150, 40, now, 0.35); X.cloud(310, 36, 150, 40, now, 0.35); for (let n = 0; n < 150; n++) { const t = (now * 0.9 + RND[n]) % 1, x = L + RND[n + 160] * (R - L) - t * 20, y = lerp(56, 240, t); seg(x, y, x - 3, y + 11, '176,212,255', 0.75 * ramp(s, 0.6, 1.6), 1.2); } J.tufts(166, 90, now, 90); for (const v of [196, 218]) crop(v, now + v, 1, 170, 6 + 34 * k); for (const [x, y, d] of [[46, 246, 0], [84, 252, 0.2], [122, 246, 0.4]]) fade(cl(k * 2.4 - d * 2), () => J.sack(x, y, 1)); one(330, 250, LAMP, 8, 1, now);
    },
    head({ s, now }) {
      // 一条直路往光里去，左右各有一条岔到石柱那里；那点光走在最前头，后面跟着长长一队
      const k = ramp(s, 0, 7); J.day(0.35); J.ridge(140, 40, { c: '#2a3c4c', seed: 6 }); J.ground(140, '#2b4438'); glow(200, 130, 120, 0.7, GOLD); quad([[132, 300], [268, 300], [208, 141], [192, 141]], '#5a4e46', SAND, 0.8, 1.2); for (const e of [-1, 1]) { path([[200 + e * 40, 216], [200 + e * 110, 192], [200 + e * 176, 186]]); ink('90,78,70', 1, 9); J.asherah(200 + e * 178, 190, 0.75); } const y0 = lerp(246, 176, k); for (let n = 0; n < 22; n++) { const y = y0 + 22 + n * 8; if (y > 296) break; const z = (y - 130) / 160; light(200 + (RND[n] - 0.5) * 70 * z, y, 3 + 2.4 * z, n % 3 ? GUEST : LAMP, 1); } one(200, y0, LAMP, 8, 1, now); glow(200, y0, 40, 0.7, GOLD);
    },
    chased({ s, now }) {
      // 同一条路，天是暗的；灰红的烟从后面赶上来，追上那点光，把它裹得越来越暗
      const k = ramp(s, 0, 7), [x, y] = ROAD(lerp(0.2, 0.62, k)), c = ramp(s, 1.6, 5.4); dusk(now, 0.06, 150, '#282430', 3); road(MUD, 0.5); for (let n = 0; n < 44; n++) { const t = RND[n] * TAU + now * 0.5, d = 14 + RND[n + 80] * 44, u = lerp(-120 + RND[n + 160] * 90, x + Math.cos(t) * d * 1.4, c), v = lerp(238 - RND[n + 240] * 70, y - 8 + Math.sin(t) * d * 0.7, c); smoke(u, v, 9 + RND[n + 320] * 9, 0.9, t); } one(x, y, LAMP, 8, 1 - 0.55 * c, now);
    },
    empty({ s, now }) {
      // 还是那间屋，灯暗了；筐子空空的，盆也裂了；那点光进去又出来，什么也没有带
      const k = ramp(s, 0.3, 4), w = Math.sin(Math.PI * cl(s / 6)); dusk(now, 0.08, 150, '#2c2832', 3); front(200, 212, 150, 90, { lit: 1 - 0.85 * k, dw: 42, dh: 62, c: '#332d3a' }); basket(78, 252, 1.05, () => fruit((1 - k) * 2.99)); trough(324, 252, 1.2, 0.25 * (1 - k), k); one(lerp(206, 200, w), lerp(244, 200, w), LAMP, 8, 1 - 0.35 * k, now);
    },
    blight({ s, now }) {
      // 金黄的庄稼从右往左一片片发黑、垂下头；田边的几点光也暗了
      const k = ramp(s, 0.4, 6.4), e = lerp(540, -120, k); J.day(0.3 - 0.2 * k); J.ridge(150, 40, { c: '#2a3040', seed: 3 }); J.ground(150, '#363a34'); const good = (x) => cl((e - x) / 60 + 0.5); for (const y of [186, 210, 236]) crop(y, now + y, good, 170, 40); for (let n = 0; n < 26; n++) { const x = e + 20 + RND[n] * 170, y = 160 + RND[n + 40] * 80; smoke(x, y + Math.sin(now + n) * 3, 6 + RND[n + 80] * 7, 0.6, n); } for (const [x, y, d] of [[60, 258, 0.75], [92, 262, 0.7], [310, 260, 0.3]]) one(x, y, LAMP, 6.6, 1 - 0.6 * cl((k - d + 0.2) * 4), now);
    },
    bronze({ s, now }) {
      // 天从上到下变成一整片铜，一颗颗铆在一起似的敲痕；地变成铁灰，裂开；落下来的不是雨，是沙
      const k = ramp(s, 0.2, 3), d = ramp(s, 2.4, 4); sky(1 - k); { const q = g.createLinearGradient(0, -60, 0, 176); q.addColorStop(0, `rgba(116,64,36,${k})`); q.addColorStop(0.6, `rgba(176,104,56,${k})`); q.addColorStop(1, `rgba(214,142,84,${k})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 580); } for (let n = 0; n < 150; n++) { const x = L + RND[n] * (R - L), y = -20 + RND[n + 160] * 180; g.beginPath(); g.arc(x, y, 6 + RND[n + 320] * 5, 0.4, 2.2); ink('255,206,150', 0.35 * k, 1.1); }
      g.fillStyle = '#3c424e'; g.fillRect(L, 172, R - L, 500); seg(L, 172, R, 172, '190,200,220', 1, 1.6); for (let r = 0; r < 4; r++) { const N = 40, y = 190 + r * 21, Q = []; for (let m = 0; m <= N; m++) Q.push([L + ((m + RND[m + r * 41 + 500] * 0.7) / N) * (R - L), y + (RND[m + r * 41 + 40] - 0.5) * 13]); for (let m = 0; m < N; m++) if (RND[m + r * 41 + 700] < 0.8 * k) seg(...Q[m], ...Q[m + 1], '10,12,18', 1, 2); for (let m = 0; m < N; m += 2) if (RND[m + r * 41 + 800] < k) seg(...Q[m], Q[m][0] + (RND[m] - 0.5) * 18, y + 21 + (RND[m + 9] - 0.5) * 10, '10,12,18', 1, 1.6); } for (let n = 0; n < 220; n++) { const t = (now * 0.35 + RND[n + 600]) % 1; ell(L + RND[n + 820] * (R - L) + t * 12, lerp(0, 262, t), 1.5, 1.5); fill(`rgba(250,220,170,${0.9 * d * Math.sin(Math.PI * t)})`); } for (const x of [96, 128, 300]) { shape([[x, 226], [x - 2, 212, x + 5 + 5 * k, 206 + 6 * k]]); ink('120,104,88', 1, 2); } one(204, 240, LAMP, 8, 1 - 0.3 * d, now);
    },
    flee({ s, now }) { seven(s, now, LAMP, FOE); const b = ramp(s, 5, 7); for (let n = 0; n < 7; n++) M.gone(200 + n * 27, 196 + RND[n + 400] * 50, 4.4, b); for (let n = 0; n < 5; n++) { const t = now * 0.35 + n * 1.26, x = 270 + Math.cos(t) * 84, y = 66 + Math.sin(t) * 18; eagle(x, y, 0.2, Math.sin(now * 1.4 + n) * 0.4, { a: b, look: Math.sin(t) > 0 ? -1 : 1 }); } },
    noon({ s, now }) {
      // 正午，日头在头顶，四周都亮；那点光自己裹在一团黑里，脚印绕来绕去，摸不到门
      const k = ramp(s, 0, 7), P = bend([[60, 250], [120, 214], [90, 204], [160, 246], [214, 210], [180, 200], [262, 236], [250, 212]]), [x, y] = P(k); J.day(1); X.sun(200, 48, 17, now, 1); J.ridge(156, 34, { c: '#3a4450', seed: 3 }); X.earth(156, '#6a5a4c', SAND, 0.8); front(346, 206, 112, 68, { lit: 0.7, dw: 26, dh: 46, c: '#5a4c58' }); M.prints(P, k, LAMP, 1, 0.035); for (let n = 0; n < 46; n++) { const t = RND[n + 700] * TAU + now * 0.15, d = Math.sqrt(RND[n + 760]) * 34; ell(x + Math.cos(t) * d * 1.3, y - 6 + Math.sin(t) * d * 0.8, 12 + RND[n + 820] * 9, 9 + RND[n + 820] * 6); fill('rgba(6,8,16,0.3)'); } one(x, y, LAMP, 7, 0.75, now);
    },
    house({ s, now }) {
      // 他刚垒好的房子亮起来，旁边葡萄熟了；暗红的光走进门，他一个人往外走
      const b = ramp(s, 0, 2.2), k = ramp(s, 2.6, 6.8); field(now, { gy: 150, k: 0.35 }); at(0, 212, 0, () => { g.save(); path([[60, -100 * b], [300, -100 * b], [300, 4], [60, 4]]); g.closePath(); g.clip(); g.translate(0, -212); front(176, 212, 170, 92, { lit: 0.9 * b, dw: 44, dh: 62 }); g.restore(); }); M.trellis(316, 214, 1.7, now); one(lerp(110, -10, k), lerp(236, 250, k), LAMP, 8, 1 - 0.4 * k, now); one(lerp(430, 178, k), lerp(246, 200, ramp(s, 5, 6.8)) - 4, FOE, 8, 1, now); one(lerp(470, 316, k), 244, FOE, 6.6, 1, now);
    },
    herds({ s, now }) {
      // 牛、驴、羊一只跟一只被赶着往右走远；石头圈空了，只剩主人一点光
      const k = ramp(s, 0.4, 6.8), dx = 330 * k; dusk(now, 0.25, 150); for (const [r, y] of [[-1, 176], [1, 250]]) for (let n = 0; n < 9; n++) if (r < 0 || n < 5) J.boulder(-20 + n * 21, y, 0.6, n); for (const y of [196, 214, 232]) J.boulder(-34, y, 0.62, y % 7); X.ox(108 + dx * 0.72, 218, 0.95, now * 3 * (k < 1 ? 1 : 0)); X.donkey(66 + dx * 0.66, 236, 0.85, now * 3 * (k < 1 ? 1 : 0)); for (let n = 0; n < 4; n++) J.sheep(20 + n * 24 + dx * 0.56, 246 + (n % 2) * 8, 0.7, k < 1 ? now * 4 + n : 0); for (const [x, y] of [[176, 206], [40, 262]]) one(x + dx * 0.72, y, FOE, 7, 1, now); one(lerp(40, 74, k), 216, LAMP, 8, 1 - 0.35 * k, now);
    },
    children({ s, now }) {
      // 两点小光夹在暗红的光中间，沿着路越走越远，快到天边；做父母的两点光站在门口，走不过去
      const k = ramp(s, 0, 7.4), P = bend([[120, 238], [210, 224], [270, 200], [322, 176], [352, 158]]); dusk(now, 0.32, 150, '#332c3a', 8); front(48, 206, 116, 74, { lit: 0.6, dw: 28, dh: 50 }); M.prints(P, k, LAMP, 1, 0.05); for (const [d, c, r, e] of [[0.14, FOE, 7, -8], [0.05, LAMP, 4.6, 6], [0, LAMP, 4, -2], [-0.1, FOE, 7, 8]]) { const t = cl(k * 0.88 + d), [x, y] = P(t), z = lerp(1, 0.45, t); one(x, y + e * z, c, r * z, 1, now); } one(62, 234, LAMP, 8, 0.85, now); one(94, 242, LAMP, 7, 0.85, now); const [x, y] = P(cl(k * 0.88)); for (let n = 0; n < 14; n++) { const t = (n + (now * 0.4) % 1) / 14; ell(lerp(104, x - 14, t), lerp(232, y, t) - Math.sin(Math.PI * t) * 26, 1.4, 1.4); fill(`rgba(${LAMP},${0.55 * Math.sin(Math.PI * t)})`); }
    },
    king({ s, now }) {
      // 一队人被押着往远处一座陌生的城走；王的金额带落在路上；城门前立着石柱和木柱
      const k = ramp(s, 0, 7); dusk(now, 0.22, 150, '#3a3032', 9); J.city(320, 176, 0.72, now, { lit: 0.8 }); for (const [u, v, z, c] of [[222, 193, 1, '#5b5f78'], [246, 187, 0.62, '#4c5068']]) { path([[-14, 0], [-12, -17], [-7, -24], [-6, -38], [3, -35], [5, -25], [10, -21], [11, -8], [15, 0]].map(([p, q]) => [u + p * z, v + q * z])); g.closePath(); fill(c); ink('214,222,246', 0.9, 1.2); seg(u - 6 * z, v - 24 * z, u + 1 * z, v - 5 * z, '214,222,246', 0.45, 0.9); seg(u + 5 * z, v - 25 * z, u + 2 * z, v - 14 * z, '214,222,246', 0.45, 0.9); } J.asherah(190, 194, 0.7); const P = bend([[-120, 256], [30, 250], [140, 232], [250, 214], [318, 186]]); M.queue(P, 26, now, { r: 4.2, t0: 0, t1: 0.3 + 0.42 * k }); for (const t of [0.12, 0.3, 0.46]) { const [x, y] = P(t + 0.3 * k); one(x, y - 14, FOE, 7, 1, now); } const [x, y] = P(0.34 + 0.44 * k); one(x, y, VIOLET, 8, 1, now); const c = ramp(s, 1.6, 2.8); M.circlet(96, lerp(226, 262, c), 1.15, ramp(s, 1.2, 1.7), 0.2 * c);
    },
    locust({ s, now }) {
      // 一大片庄稼；黑压压的蝗虫从左边飞来，飞过的地方只剩光秆子
      const k = ramp(s, 0.2, 6.6), e = lerp(-180, 560, k); J.day(0.45 - 0.15 * k); J.ridge(150, 40, { c: '#2a3c4c', seed: 3 }); J.ground(150, '#3e4a34'); for (const y of [190, 214, 240]) for (let m = 0; m < 160; m++) { const x = L + ((m + RND[m + y]) / 160) * (R - L), eaten = cl((e - x) / 50), h = lerp(38, 9 + RND[m + 90] * 8, eaten); seg(x, y + RND[m + 180] * 10, x + 1, y - h, eaten > 0.6 ? '140,116,90' : '214,176,100', 1, 1.6); if (eaten < 0.5) ear(x + 1, y - h, 0.15, '244,212,130'); } for (let n = 0; n < 120; n++) { const x = e - 40 + (RND[n + 400] - 0.6) * 330 + Math.sin(now * 2 + n) * 5, y = 60 + RND[n + 530] * 180 + Math.cos(now * 2.4 + n) * 5; locust(x, y, 0.7 + RND[n + 660] * 0.6, now + n); } for (let n = 0; n < 16; n++) { const x = 40 + n * 22; locust(x, 240 + RND[n] * 14, 0.9 * ramp(s, 5, 6.4), 0); } one(330, 256, LAMP, 7.6, 1 - 0.3 * k, now);
    },
    sink({ s, now }) {
      // 一道石阶：寄居的人那点光一级一级往上走，原来在上头的这一点一级一级往下走，越来越暗
      const k = ramp(s, 0.4, 6.8), st = (t) => { const n = t * 6, i = Math.floor(n), f = ease(cl((n - i) * 1.6)); return [70 + (i + f) * 43, 238 - (i + f) * 19]; }; dusk(now, 0.25, 170); for (let n = 6; n >= 0; n--) quad([[48 + n * 43, 260], [48 + n * 43, 250 - n * 19], [R, 250 - n * 19], [R, 260]], n % 2 ? '#4a4258' : '#544b63', PALE, 0.8, 1.2); quad([[L, 260], [R, 260], [R, 700], [L, 700]], '#2c2636', PALE, 0.4, 1); const [a, b] = st(cl(k)), [c, d] = st(cl(1 - k)); glow(a, b, 50, 0.6 * k, GOLD); one(a, b, GUEST, 8, 1, now); one(c + 14, d, LAMP, 8, 1 - 0.55 * k, now);
    },
    yoke({ s, now }) {
      // 满满的筐和酒罐慢慢暗下去、不见了；一副沉重的铁轭落到地上，旁边那点光被压得又低又暗
      const o = ramp(s, 0.2, 2.6), k = ramp(s, 2.2, 4.4); dusk(now, 0.24, 160); fade(1 - o, () => { basket(120, 250, 1.1, () => fruit(7)); X.pot(210, 250, 46); X.pot(252, 252, 38); W.sheaf(312, 252, 1); }); at(214, lerp(-60, 220, k * k), 0, () => { const C = '176,186,210'; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 62 - 22, 4); g.bezierCurveTo(e * 62 - 24, 46, e * 62 + 24, 46, e * 62 + 22, 4); ink('60,68,86', 1, 9); g.beginPath(); g.moveTo(e * 62 - 22, 4); g.bezierCurveTo(e * 62 - 24, 46, e * 62 + 24, 46, e * 62 + 22, 4); ink(C, 1, 2); } shape([[-116, 0], [-90, -16, -62, -8], [0, -26, 62, -8], [90, -16, 116, 0], [90, 6, 62, 8], [0, -6, -62, 8], [-90, 6, -116, 0]]); g.closePath(); fill('#454e62'); ink(C, 1, 1.6); for (const u of [-84, -40, 40, 84]) { ell(u, -2, 2.4, 2.4); fill(`rgb(${C})`); } }); one(52, lerp(226, 250, k), LAMP, 8, 1 - 0.5 * k, now); one(376, 222, FOE, 8.6, k, now);
    },
    eagle({ s, now }) {
      // 天边一个黑点越来越大，是一只鹰，收着翅膀直扑下来；底下小城的灯还亮着，后头跟着一大片暗红
      const k = ramp(s, 0, 5); J.day(0.14); J.ridge(180, 40, { seed: 4 }); X.earth(180, '#332c3a', SAND, 0.5); for (let n = 0; n < 60; n++) light(lerp(520, 250, k) + RND[n] * 330, 186 + RND[n + 70] * 26, 3, FOE, ramp(s, 0.6, 3)); M.hamlet(86, 222, 1, '255,206,122', 0.9); for (const [x, y] of [[60, 246], [92, 252], [124, 244]]) one(x, y, LAMP, 5.6, 1, now); eagle(lerp(400, 224, k), lerp(20, 104, k), lerp(0.18, 1.12, k), lerp(0.2, 0.75, k) + Math.sin(now * 1.6) * 0.1, { look: -1, rot: -0.22 });
    },
    siege({ s, now }) {
      // 高高的城被一圈暗红的营火围住；城墙一段段塌下来，灯一盏盏灭
      const k = ramp(s, 0.2, 2.6), f = ramp(s, 3, 7); dusk(now, 0.1, 160, '#2c2636', 4); J.city(200, 212, 1.35, now, { lit: 0.9 * (1 - 0.8 * f), fall: 0.85 * f }); for (let n = 0; n < 60; n++) { const t = Math.PI * (n / 60), x = 200 + Math.cos(t) * lerp(420, 196, k), y = 214 + Math.sin(t) * 40 + RND[n] * 10; light(x, y, 4.4, FOE, 1); if (n % 7 === 0) J.spear(x + 7, y + 6, 34, 1, 0.1); } for (const x of [22, 126, 274, 378]) J.fire(x, 254, 0.5, now, k);
    },
    pot({ s, now }) {
      // 城里的屋子：锅是空的，倒扣着的碗也是空的；窗外一圈营火；那盏灯慢慢灭了，人的光也暗下去
      const o = ramp(s, 1.6, 5.8); X.room(now, { door: 0, warm: 1 - 0.8 * o }); X.box(244, 88, 104, 62, '#0a0e1c', SAND, 1, 1.6); for (let n = 0; n < 12; n++) { light(254 + n * 7.8, 138 - (n % 3) * 4, 2.4, FOE, 1); } g.fillStyle = '#40364a'; g.fillRect(246, 140, 100, 9); seg(240, 86, 352, 86, WOOD, 1, 5); at(150, 246, 0.1, () => { ell(0, -58, 36, 11); fill('#0a0c16'); ink(CREAM, 1, 1.8); shape([[-36, -58], [-62, -20, -30, -2], [0, 6, 30, -2], [62, -20, 36, -58], [0, -42, -36, -58]]); g.closePath(); fill('#5a3f38'); ink(CREAM, 1, 1.5); for (const e of [-1, 1]) { g.beginPath(); g.arc(e * 46, -36, 9, e < 0 ? 1.6 : -1.5, e < 0 ? 4.7 : 1.6); ink(CREAM, 1, 2.4); } }); J.bowl(238, 250, 1.4, 0); J.bowl(272, 254, 1.2, 0); J.lamp(56, 206, now, 1 - o); X.box(34, 208, 46, 8, '#5a4030', SAND, 1, 1.1); one(322, 236, LAMP, 7.4, 1 - 0.6 * o, now); one(350, 244, LAMP, 5, 1 - 0.7 * o, now);
    },
    book({ s, now }) {
      // 摊开的皮卷上一行行写满；字写完了，灰红的烟还在外面一团团冒出来
      const k = cl(s / 4), m = ramp(s, 3, 7); X.room(now, { door: 0 }); glow(200, 140, 170, 0.45, GOLD); sheet(200, 142, 210, 116, { done: k, cols: 3, rows: 8 }); for (let n = 0; n < 40; n++) { const t = RND[n] * TAU, d = 1 + RND[n + 50] * 0.5, q = cl(m * 40 - n); if (q > 0) smoke(200 + Math.cos(t) * 160 * d, 146 + Math.sin(t) * 94 * d, 14 * q, 0.9, t + now * 0.2); } one(330, 244, LAMP, 7.6, 1 - 0.4 * m, now);
    },
    stars({ s, now }) {
      // 满天的星和满地的光一样多；一片片灭下去，天上还有星，地上只剩五六点
      const k = ramp(s, 1.6, 6.8); sky(1); for (let n = 0; n < 190; n++) { const x = L + RND[n] * (R - L), y = -20 + RND[n + 200] * 170; ell(x, y, 1.4, 1.4); fill(`rgba(255,240,200,${0.6 + 0.4 * Math.sin(now * 2 + n)})`); } J.ridge(176, 30, { seed: 2 }); X.earth(176, '#262233', SAND, 0.4); for (let n = 0; n < 170; n++) { const x = L + RND[n + 400] * (R - L), y = 190 + RND[n + 600] * 66, q = cl(k * 190 - n), stay = n >= 164; const X1 = stay ? 172 + (n - 164) * 13 : x, Y1 = stay ? 226 + (n % 3) * 9 : y; if (stay) light(X1, Y1, 5, LAMP, 1); else if (q < 0.7) light(x, y, 4, LAMP, 1 - q); else M.gone(x, y, 3, 0.4 * (1 - ramp(s, 6, 7.6))); }
    },
    scatter({ s, now }) {
      // 从高处看整片地：一团光从中间被拔起来，吹向海那边、山那边、河那边，一处只落几点
      const k = ramp(s, 0.8, 6.6); M.chart(now); glow(196, 160, 60, 0.6 * (1 - k), GOLD); for (let n = 0; n < 60; n++) { const t = (n / 60) * TAU + RND[n] * 0.4, d = 110 + RND[n + 70] * 260, q = cl(k * 1.5 - RND[n + 140] * 0.5), x = 196 + (RND[n + 210] - 0.5) * 50, y = 162 + (RND[n + 280] - 0.5) * 40, u = lerp(x, 196 + Math.cos(t) * d * 1.3, q), v = lerp(y, 140 + Math.sin(t) * d * 0.46, q) - Math.sin(Math.PI * q) * 30; if (q > 0 && q < 1) for (let m = 1; m < 4; m++) { ell(lerp(u, x, m * 0.05), lerp(v, y, m * 0.05), 1.4, 1.4); fill(`rgba(${LAMP},0.5)`); } light(u, v, 4.2, LAMP, 1); }
    },
    dread({ s, now }) {
      // 日头和月亮换来换去，那点光在陌生的墙外来回走，坐不下来
      const c = cl(s / 7) * 3.5, h = c % 1, day = Math.floor(c) % 2 === 0, a = Math.sin(Math.PI * h), x = 200 + Math.sin(s * 1.5) * 96; J.day(day ? 0.15 + 0.6 * a : 0.05); if (day) X.sun(400 - h * 400, 130 - a * 90, 13, now, 1); else K.moon(400 - h * 400, 130 - a * 90, 1); J.ridge(150, 34, { seed: 9 }); X.earth(150, '#3a3032', SAND, 0.5); J.city(330, 190, 0.7, now, { lit: 0.7 }); J.asherah(60, 200, 0.9); M.prints((t) => [104 + t * 192, 246 + Math.sin(t * 9) * 5], 1, PALE, 1, 0.05); one(x, 232, LAMP, 7.4, 0.6 + 0.25 * Math.sin(now * 6), now);
    },
    ships({ s, now }) {
      // 几只船靠近埃及的岸，光一队队站到岸上；对面空着，没有一个人过来
      const k = ramp(s, 0, 4), m = ramp(s, 3.6, 7); sky(0.8); X.pyramid(330, 158, 0.55); X.pyramid(392, 158, 0.36); K.water(0, 6, 0.02, 160); for (const [x, y, z] of [[lerp(-160, 40, k), 190, 0.8], [lerp(-260, -70, k), 176, 0.62], [lerp(-60, 118, k), 172, 0.6]]) at(x, y + Math.sin(now + x) * 1.4, 0, () => { g.scale(z, z); K.ship({ sail: 1 }); }); path([[196, 300], [226, 226], [270, 192], [330, 176], [R, 168], [R, 700], [196, 700]]); g.closePath(); fill('#6a5440'); ink(SAND, 1, 1.6); for (let n = 0; n < 14; n++) { const q = cl(m * 1.6 - n * 0.04), x = lerp(120, 254 + RND[n + 900] * 124, q), y = lerp(216, 212 + RND[n + 930] * 46, q); if (q > 0) light(x, y, 4.8, LAMP, 0.85); }
    },
    moab({ s, now }) {
      // 先看见远处何烈山上的火，然后回到摩押平原：摩西站在百姓前面，摊开的皮卷发着光
      const k = ramp(s, 1.8, 4); M.plains(now, { k: 0.3 }); M.teach(now, { x: 200, y: 198, n: 110, a: ramp(s, 3, 5) }); if (k < 1) fade(1 - k, () => { sky(1); X.sinai(200, 210, 240, 170, now, { cloud: 0.7, fire: 0.9 }); X.earth(208, '#2c2636', SAND, 0.4); M.mass(200, 240, 300, 16, 90, { r: 3.8, now }); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
