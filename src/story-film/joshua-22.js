// 《约书亚记》第 22 章故事版的画面：河东的支派回家，约旦河边那座误会的坛，和解开误会的一番话。
// 流便、迦得、玛拿西半支派用 TRIBE 各自的颜色（EAST 三色）；河西的人蓝白；非尼哈 PRIEST 大一点；十位首领 = J.elder。那座大坛从头到尾没有火、没有烟；会幕前的坛才有。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ACHAN, ELEAZAR, PRIEST, STONE, TRIBE, WOOD } from './joshua-1.js';
import { landProps } from './joshua-17.js';

const RND = (() => { const r = seeded(2222); return Array.from({ length: 900 }, () => r()); })();
const EAST = [TRIBE.reuben, TRIBE.gad, TRIBE.manasseh];
/** 大坛的石头：大小不一、没凿过，一块块往上摞；[离中间, 高, 半径, 转角, 颜色] */
const GREAT = (() => { const A = []; let h = 7; for (let r = 0; r < 7; r++) { let u = -66 + RND[r + 300] * 8 + r * 1.2; const end = 68 - r * 1.6; while (u < end) { const s = 6 + RND[(A.length * 3 + 310) % 900] * 6.5; A.push([u + s, h + (RND[(A.length + 500) % 900] - 0.5) * 6, s, RND[(A.length + 600) % 900] * 0.8, Math.floor(RND[(A.length + 700) % 900] * 5)]); u += s * 2.05; } h += 11.4; } for (let n = 0; n < 9; n++) A.push([-84 + n * 20 + RND[n + 800] * 8, 1, 4 + RND[n + 820] * 3, 0, n % 5]); return A; })();
export const BEATS = [
  { at: '约书亚把流便、迦得和玛拿西半个支派的人叫来', set: 'call', dur: 7.5, p: {} },
  { at: '约书亚只叮嘱一件事', set: 'bless', dur: 7, p: {} },
  { at: '他们带着牲畜、银子', set: 'goods', dur: 7, p: {} },
  { at: '在那里修了一座坛', set: 'build', dur: 7.5, p: {} },
  { at: '全体都聚到示罗', set: 'muster', dur: 7.5, p: {} },
  { at: '过河去问清楚', set: 'envoy', dur: 7, p: {} },
  { at: '他们说得很重', set: 'accuse', dur: 7, p: {} },
  { at: '他们提起从前两件事', set: 'past', dur: 7.5, p: {} },
  { at: '他们也留了一条路', set: 'offer', dur: 7, p: {} },
  { at: '连声呼求上帝作证', set: 'oath', dur: 7, p: {} },
  { at: '他们怕的是将来', set: 'fear', dur: 7.5, p: {} },
  { at: '照着会幕前那座坛的样子', set: 'copy', dur: 7.5, p: {} },
  { at: '听完，就觉得好', set: 'relief', dur: 7, p: {} },
  { at: '不再说要出兵了', set: 'peace', dur: 7, p: {} },
  { at: '不冒烟，也没有祭物', set: 'stand', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, ell, fill, ink, path, seg, light } = K, J = landProps(K), { T, above, day, elder, fade, haze, highland, joshua, mob, motes, one, out, prints, priest, quad, shape, sheep, smoke, spear } = J;
  /** 那座大坛：没凿过的石头一层层垒起来，上面是平的，没有火。v 垒好几成；返回顶面的 y */
  const great = (x, y, k, v = 1, glow = 0) => {
    if (glow) haze(x, y - 40 * k, 120 * k, 70 * k, glow); const S0 = GREAT, m = v * S0.length; shape([[x - 62 * k, y], [x - 60 * k, y - 60 * k * cl(v * 1.1), x - 40 * k, y - 70 * k * cl(v * 1.1)], [x, y - 76 * k * cl(v * 1.1), x + 44 * k, y - 70 * k * cl(v * 1.1)], [x + 62 * k, y - 56 * k * cl(v * 1.1), x + 64 * k, y]]); g.closePath(); fill('#2a2634');
    for (let n = 0; n < m; n++) { const [u, w, r, q, t] = S0[n], a = cl(m - n); g.save(); g.globalAlpha *= a; const X = x + u * k, Y = y - w * k - (1 - a) * 8, P = []; for (let i = 0; i < 8; i++) { const an = i * 0.785 + q, rr = r * k * (0.82 + 0.3 * RND[(n * 8 + i) % 900]); P.push([X + Math.cos(an) * rr * 1.25, Math.min(y + 2, Y + Math.sin(an) * rr * 0.86)]); } path([...P, P[0]]); g.closePath(); fill(['#575064', '#655d70', '#4b475c', '#726a78', '#5c5666'][t]); ink(STONE, 0.85, 1.1); seg(X - r * k * 0.5, Y - r * k * 0.4, X + r * k * 0.3, Y - r * k * 0.55, PALE, 0.25, 1); g.restore(); } return y - 80 * k; };
  /** 压下来的黑云：没有轮廓的暗团 */
  const gloom = (x, y, w, h, a) => { for (let m = 0; m < 7; m++) haze(x + (RND[m + 700] - 0.5) * w, y + (RND[m + 720] - 0.5) * h * 0.5, w * 0.7, h, a, m % 2 ? '6,6,14' : '26,20,36'); };
  /** 朝北看的约旦河渡口，右岸是东、左岸是西；返回 C(y) 河中心、W(y) 半宽 */
  const bank = (now, { x = 236, w0 = 9, w1 = 62, k = 0.42 } = {}) => { day(k); J.ridge(150, 44, { seed: 3, a: 0.8 }); J.ground(152, '#2b3f3c', 0.35); const q = J.jordan(now, { x, y0: 152, w0, w1 }); for (let n = 0; n < 9; n++) { const y = 166 + n * 14; J.rush(q.C(y) - q.W(y) - 5, y + 4, 11 + n * 1.6, now, n); J.rush(q.C(y) + q.W(y) + 6, y + 6, 11 + n * 1.6, now, n + 20); } return q; };
  const herd = (x, y, now, go, n = 3) => { for (let m = 0; m < n; m++) sheep(x + m * 27, y + (m % 2) * 9, 0.68, go ? now * 3 + m : m, 0); };
  return {
    call({ s, now }) {
      // 三群颜色不同的光从各处走来，在约书亚面前停住；他们把矛放到地上
      const t = ramp(s, 0, 3.6), k = ramp(s, 3.6, 5.6); day(0.42); highland(now, 172, { tops: [92, 112, 88], near: 0 }); joshua(200, 198, 10, now); haze(200, 200, 110, 50, 0.8 * k); EAST.forEach((c, i) => { const x = lerp([-120, 200, 520][i], [92, 200, 308][i], t), y = lerp([240, 330, 240][i], [236, 256, 236][i], t); mob(x, y, 36, 9, 13, c, { seed: i * 17, r: 4.6 }); for (let n = 0; n < 4; n++) { const X = x - 30 + n * 20; spear(X, y + 18 - 3 * k, 46, 1 - k, 0.04); seg(X - 14, y + 20 + (n % 2) * 3, X + 26, y + 18 + (n % 2) * 3, PALE, k, 1.6); } });
    },
    bless({ s, now }) {
      // 约书亚站在高一点的地方，金光从上面经过他，散到三群光身上，它们一群一群亮起来
      const t = ramp(s, 0, 4.8); day(0.36); highland(now, 184, { tops: [104, 124, 100], near: 0 }); above(200, 0.5 + 0.5 * t, now); J.knoll(200, 184, 210, 226, { c: '#2f4a4c', terr: 2 }); joshua(200, 168, 10, now); EAST.forEach((c, i) => { const x = [82, 200, 318][i], v = ramp(t, i * 0.22, i * 0.22 + 0.45); haze(x, 246, 74, 32, 1.4 * v, c); mob(x, 248, 38, 9, 13, c, { seed: i * 17, r: 4.8, a: 0.4 + 0.6 * v }); for (let n = 0; n < 12; n++) { const q = (n / 12 + now * 0.16) % 1; light(lerp(200, x, q) + Math.sin(n * 3) * 9, lerp(174, 240, q), 1.7, GOLD, v * Math.sin(Math.PI * q)); } });
    },
    goods({ s, now }) {
      // 长长一队人往右边（东边）走：牛、羊、驴驮着包，前面摆着银、金、铜、铁和叠起来的衣服
      const t = ramp(s, -0.4, 7), d = lerp(-170, 40, t); day(0.46); J.ridge(168, 46, { seed: 9, a: 0.8 }); J.ground(170, '#2b4040', 0.4); prints((q) => [lerp(-300, d + 330, q), 262 + Math.sin(q * 20) * 2], 1, STONE, 0.9, 0.02); J.ox(d + 40, 256, 0.62, now * 3); J.ox(d + 120, 250, 0.58, now * 3 + 1); J.donkey(d + 214, 254, 0.72, 1, now, 1); J.donkey(d - 50, 254, 0.7, 1, now + 2, 1); for (const X of [d + 214, d - 50]) for (const e of [-1, 1]) { T.pot(X + e * 7 - 2, 240, 12); } herd(d + 272, 256, now, 1, 3); herd(d - 160, 256, now, 1, 3); EAST.forEach((c, i) => mob(d + [80, 170, 300][i], 212, 40, 6, 11, c, { seed: i * 19, r: 4.2 })); mob(d - 90, 212, 60, 6, 13, EAST[1], { seed: 90, r: 4.6 });
      [['214,226,244', 60], ['255,214,120', 126], ['222,142,84', 192], ['128,132,152', 258]].forEach(([c, x], i) => { const v = ramp(s, 0.6 + i * 0.7, 1.4 + i * 0.7); fade(0.15 + 0.85 * v, () => { for (let n = 0; n < 6; n++) { const X = x - 16 + (n % 3) * 13 + (n > 2 ? 6 : 0), Y = 284 - (n > 2 ? 8 : 0); quad([[X, Y], [X + 2, Y - 7], [X + 11, Y - 7], [X + 13, Y]], `rgba(${c},0.8)`, c, 1, 1); } }); haze(x + 4, 280, 30, 14, v, c); }); { const v = ramp(s, 3.4, 4.2); fade(0.15 + 0.85 * v, () => { for (let n = 0; n < 5; n++) J.box(312, 279 - n * 6, 46, 5.4, ['#7a4a5a', '#48608a', '#8a7050', '#5a7a68', '#86506a'][n], PALE, 0.6, 0.8); }); }
    },
    build({ s, now }) {
      // 约旦河左岸（西岸）：三色的光从水边一趟趟搬石头，坛一层层高起来，比人高出许多
      const v = ramp(s, 0, 6.6); bank(now, { x: 300, w1: 56 }); haze(140, 190, 130, 70, 0.7 * v); great(136, 250, 1.12, 0.12 + 0.88 * v); for (let n = 0; n < 11; n++) { const q = (n / 11 + s * 0.13) % 1, X = lerp(250, 196, q), Y = 252 + (n % 4) * 9; J.boulder(X, Y - 9, 0.3, n, Math.sin(Math.PI * q)); light(X, Y, 4.4, EAST[n % 3], Math.sin(Math.PI * q) * 0.8 + 0.2); } EAST.forEach((c, i) => mob([26, 116, 60][i], [262, 268, 276][i], 26, 5, 8, c, { seed: i * 23, r: 4.4 }));
    },
    muster({ s, now }) {
      // 示罗：会幕前的坛冒着烟；蓝白的人从四面涌来，矛一支支竖起来，全朝着右边
      const t = ramp(s, 0, 5.2); J.shiloh(now, { at: [110, 180], z: 4.4, altar: 0, day: 0.32 }); J.altar(212, 206, 0.6, now, { fire: 0.7, smoke: 0.7 }); haze(300, 236, 190, 50, 0.7 * t, '250,150,110'); for (let n = 0; n < 9; n++) { const v = ramp(t, n * 0.07, n * 0.07 + 0.4), tx = -10 + n * 48, ty = 246 + (n % 3) * 11; mob(lerp(tx + (n % 2 ? 420 : -420), tx, v), lerp(ty + 40, ty, v), 28, 7, 11, LAMP, { seed: n * 13, r: 4.2 }); for (let m = 0; m < 4; m++) spear(tx - 20 + m * 13 + RND[n * 4 + m] * 6, ty + 6, 50 + RND[n * 4 + m] * 10, ramp(v, 0.7, 1), 0.12); }
    },
    envoy({ s, now }) {
      // 非尼哈领着十位首领蹚过约旦河，往东岸去；水没到半身，身后不带一支矛
      const t = ramp(s, 0, 6.4); const q = bank(now, { x: 206, w1: 84 }); great(52, 236, 0.62, 1); for (let n = 10; n >= 0; n--) { const u = cl(t * 1.3 - n * 0.028), x = lerp(76 - (n % 5) * 17, 332 - (n % 5) * 19 + RND[n] * 8, u), y = 248 + RND[n + 10] * 8 + Math.floor(n / 5) * 12 - 6 + Math.sin(n * 2) * 3, inW = Math.abs(x - q.C(y)) < q.W(y); if (n === 0) priest(x + 14, y + 6, 8); else elder(x, y, 5.6); if (inW) for (const e of [-1, 1]) seg(x + e * 6, y + 6, x + e * 13, y + 8 + Math.sin(now * 4 + n), PALE, 0.6, 1.1); } mob(384, 226, 22, 8, 9, EAST[1], { seed: 5, r: 4.4, a: 0.5 + 0.5 * t });
    },
    accuse({ s, now }) {
      // 两群人隔着一块空地对站：非尼哈的话像一阵火星飘过去，天边一层黑云压过来，一直压到远处河西的灯上
      const t = ramp(s, 0.2, 3), k = ramp(s, 2.4, 6); day(0.36 - 0.14 * k); J.ridge(160, 40, { seed: 5, a: 0.8 }); J.ground(162, '#2a3c3e', 0.4); for (let n = 0; n < 8; n++) J.hamlet(-60 + n * 58, 178 + (n % 2) * 5, 0.34, now, 0.9 - 0.75 * k, 3); for (let n = 0; n < 6; n++) gloom(lerp(-700, -330 + n * 210, k), 84 + (n % 2) * 26 + Math.sin(now * 0.4 + n) * 5, 230, 96, 0.8 * k); priest(124, 236, 8.6); for (let n = 0; n < 10; n++) elder(100 - (n % 5) * 17 - RND[n + 40] * 9, 222 + Math.floor(n / 5) * 26 + RND[n + 45] * 12, 5.4); EAST.forEach((c, i) => mob(288 + i * 34, 244 + (i % 2) * 6, 20, 14, 10, c, { seed: i * 31, r: 4.5, a: 1 - 0.3 * t })); motes(132, 234, 14, 150, -0.35, 0.28, now, t, { n: 36, flow: 0.24, c: '255,190,120' });
    },
    past({ s, now }) {
      // 左边：一根木柱前拜过的人，一片片光灭成圈；右边：一个帐棚底下藏着的金子，一个人灭了，旁边几个也灭了
      const t = ramp(s, 0.2, 3), k = ramp(s, 3.2, 6); day(0.24); J.far(160, 0.6); J.ground(162, '#2a3440', 0.4); haze(86, 220, 130, 70, 0.7, '150,120,160'); J.stele(84, 206, 0.9); J.fire(116, 206, 0.4, now); smoke(116, 194, 80, now, 0.7); for (let n = 0; n < 26; n++) { const x = 6 + (n % 9) * 20 + RND[n] * 9, y = 218 + Math.floor(n / 9) * 17 + RND[n + 30] * 7, v = n % 5 === 4 ? 0 : cl(t * 1.8 - RND[n + 60] * 0.8); light(x, y, 4.2, LAMP, 1 - v); out(x, y, 4, LAMP, v); }
      J.city(330, 204, 0.5, now, { lit: 0, ruin: 1 }); { for (let n = 0; n < 9; n++) { ell(338 + (n % 5) * 7 - n, 240 - Math.floor(n / 5) * 5, 7, 4.4); fill(n % 2 ? '#5a4a46' : '#4c3f40'); } shape([[270, 238], [276, 229, 300, 231], [326, 227, 334, 237], [330, 247, 304, 246], [276, 248, 270, 238]]); g.closePath(); fill('#0c0a12'); ink(STONE, 0.7, 1.1); for (const [x, y, w] of [[288, 241, 5], [297, 238, 4], [304, 242, 5], [313, 239, 4], [320, 242, 4]]) { ell(x, y, w, 2.2); fill('rgba(255,214,120,0.95)'); } haze(304, 238, 44, 18, 0.8); } one(306, 260, ACHAN, 7, 1 - ramp(k, 0, 0.35), now); out(306, 260, 7, ACHAN, ramp(k, 0, 0.35)); for (let n = 0; n < 9; n++) { const x = 238 + n * 18, y = 274 + (n % 2) * 7, v = n % 3 === 2 ? 0 : ramp(k, 0.4 + n * 0.05, 0.6 + n * 0.05); light(x, y, 4.3, LAMP, 1 - v); out(x, y, 4, LAMP, v); }
    },
    offer({ s, now }) {
      // 从东岸往西看：河对岸会幕的光亮着，旁边空出一块地慢慢亮；非尼哈站在水边，一串脚印通过去
      const t = ramp(s, 0.4, 5.6); day(0.42); highland(now, 156, { tops: [78, 100, 82], near: 0 }); haze(116, 168, 100, 50, 1.2 * t); const V = T.frontView({ x: 92, y: 190, k: 3 }); T.shrine(V, now, { screen: 1 }); fade(0.12 + 0.88 * t, () => { for (const [x, y] of [[204, 192], [262, 190], [322, 192], [382, 190]]) J.plot(x, y, 0.62, now, t, LAMP, x); }); J.river(now, 210, 242, { reeds: 1 }); J.ground(244, '#2c3c3c', 0.4); prints((q) => J.curve([236, 268], [230, 240], [214, 214], [206, 196])(q), t, PRIEST, 1.5, 0.06); priest(222, 262, 8.4); for (let n = 0; n < 5; n++) elder(196 - n * 16, 264 + (n % 2) * 7, 5.2); EAST.forEach((c, i) => mob(290 + i * 40, 268, 18, 6, 8, c, { seed: i * 37, r: 4.4 }));
    },
    oath({ s, now }) {
      // 三色的光聚到坛前，一粒粒往上升；上面的金光亮起来，照见每一个
      const t = ramp(s, 0, 3.6), k = ramp(s, 2.4, 6); day(0.34); J.ridge(170, 44, { seed: 11, a: 0.8 }); J.ground(172, '#2b3e3e', 0.4); great(200, 222, 0.8, 1); above(200, 0.15 + 0.95 * k, now); EAST.forEach((c, i) => { const x = lerp([20, 200, 380][i], [112, 200, 288][i], t); mob(x, 252, 40, 11, 17, c, { seed: i * 41, r: 4.7, a: 0.55 + 0.45 * k }); for (let n = 0; n < 9; n++) { const q = (n / 9 + now * 0.14) % 1; light(x + Math.sin(n * 5 + i) * 34 * (1 - q * 0.5), lerp(240, 60, q), 2.2, c, t * Math.sin(Math.PI * q)); } }); haze(200, 248, 190, 50, 0.8 * k);
    },
    fear({ s, now }) {
      // 将来的一天：大河横在中间，左岸小小的光背过去、挤在一起；右岸小小的光走到水边就停住，暗下来
      const t = ramp(s, 0, 2.6), k = ramp(s, 2.6, 6); const q = bank(now, { x: 200, w0: 12, w1: 78, k: 0.42 - 0.14 * k }); T.home(40, 206, 0.7, { lit: 1 }); T.home(366, 206, 0.7, { lit: 0.7 - 0.4 * k }); haze(56, 244, 80, 44, 1); for (let n = 0; n < 9; n++) light(lerp(92, 34, k) + (n % 3) * 17 + RND[n] * 14, 230 + Math.floor(n / 3) * 14 + RND[n + 50] * 10, 3.8, LAMP, 1); for (let n = 0; n < 9; n++) light(lerp(400, 300, t) + (n % 3) * 19 + 30 * k + RND[n + 9] * 15, 232 + Math.floor(n / 3) * 14 + RND[n + 70] * 10, 3.8, EAST[n % 3], 1 - 0.62 * k); haze(q.C(240), 226, 60, 90, 0.7 * k, '140,160,200');
    },
    copy({ s, now }) {
      // 左边会幕前的坛有火有烟；右边照样垒起的大坛，没有火；一道金线贴着地从这一座牵到那一座
      const t = ramp(s, 0.2, 3.4), k = ramp(s, 3, 6); day(0.4); highland(now, 168, { tops: [90, 112, 94], near: 0 }); const V = T.frontView({ x: 40, y: 192, k: 2.8 }); T.shrine(V, now, { screen: 1 }); J.altar(106, 216, 0.72, now, { fire: 0.9, smoke: 0.8 }); great(302, 226, 0.78, t, 0.6 * k); { const P = J.curve([122, 224], [170, 256], [210, 256], [250, 228]), A = []; for (let q = 0; q <= k + 0.001; q += 0.04) A.push(P(q)); if (A.length > 1) A.forEach(([x, y], n) => { const q = 0.5 + 0.5 * Math.sin(n * 0.9 - now * 2.4); haze(x, y, 15, 7, 0.5 + 0.5 * q); if (n % 2) light(x, y + Math.sin(n * 2.3) * 3, 1.8, GOLD, 0.5 + 0.5 * q); }); } mob(82, 256, 44, 9, 14, LAMP, { seed: 3, r: 4.4 }); mob(312, 260, 60, 9, 20, EAST[0], { seed: 8, r: 4.4 }); mob(330, 252, 50, 9, 10, EAST[2], { seed: 28, r: 4.4 });
    },
    relief({ s, now }) {
      // 非尼哈和十位首领走过来，和三色的光混成一圈，头上的黑云散开，金光落在他们中间
      const t = ramp(s, 0, 4.4), k = ramp(s, 1.6, 6); day(0.24 + 0.24 * k); J.ridge(166, 42, { seed: 5, a: 0.8 }); J.ground(168, '#2c4040', 0.4); great(330, 204, 0.44, 1); for (let n = 0; n < 6; n++) gloom(-330 + n * 210 + (n < 3 ? -420 : 420) * k, 84 + (n % 2) * 26, 230, 96, 0.8 * (1 - k)); above(200, k, now); haze(200, 236, 150, 60, 1.1 * k); one(lerp(110, 190, t), 236, PRIEST, 8.6, 1, now); for (let n = 0; n < 10; n++) { const x = lerp(96 - (n % 5) * 17, 92 + n * 24, t), y = lerp(226 + Math.floor(n / 5) * 24, 254 + (n % 2) * 14, t); elder(x, y, 5.4); } EAST.forEach((c, i) => mob(lerp(300 + i * 34, 130 + i * 70, t), lerp(244, 248 + (i % 2) * 10, t), 30, 13, 10, c, { seed: i * 31, r: 4.5 }));
    },
    peace({ s, now }) {
      // 示罗：竖着的矛一支支放倒在地上，人散开、亮起来，光往上飘
      const t = ramp(s, 0.4, 4), k = ramp(s, 2.6, 6); J.shiloh(now, { at: [110, 180], z: 4.4, altar: 0, day: 0.34 + 0.14 * k }); J.altar(212, 206, 0.6, now, { fire: 0.8, smoke: 0.5 }); above(200, 0.7 * k, now); for (let n = 0; n < 9; n++) { const tx = -10 + n * 48, ty = 246 + (n % 3) * 11; for (let m = 0; m < 4; m++) { const v = ease(cl(t * 2 - RND[n * 4 + m + 100])), X = tx - 20 + m * 13, A = lerp(0.12, 1.5, v), H = 50; spear(X, ty + 8 + v * 3, H, 1 - 0.35 * v, A); } mob(tx, ty - 4 * k, 28, 7, 11, LAMP, { seed: n * 13, r: 4.2 + 0.5 * k, a: 0.7 + 0.3 * k }); } for (let n = 0; n < 24; n++) { const q = (n / 24 + now * 0.13) % 1; light(-40 + RND[n + 200] * 480, lerp(240, 90, q), 1.9, GOLD, k * Math.sin(Math.PI * q)); }
    },
    stand({ s, now }) {
      // 天亮：大坛静静立在河边，没有烟；两岸的人各自走到水边，隔着河，两边的灯一样亮
      const t = ramp(s, 0, 6); const q = bank(now, { x: 240, w0: 9, w1: 54, k: 0.36 + 0.44 * t }); T.home(354, 200, 0.6, { lit: 1 }); J.hamlet(20, 196, 0.6, now, 1, 3); great(112, 246, 0.94, 1, 1.1 * t); for (let n = 0; n < 8; n++) light(lerp(-60, 40, t) + (n % 4) * 32 + RND[n] * 18, 262 + Math.floor(n / 4) * 10 + RND[n + 80] * 9, 4.4, LAMP, 1); for (let n = 0; n < 9; n++) light(lerp(430, 304, t) + (n % 3) * 25 + RND[n + 30] * 16, 234 + Math.floor(n / 3) * 14 + RND[n + 90] * 10, 4.4, EAST[n % 3], 1); haze(q.C(230), 226, 150, 60, 0.7 * t);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
