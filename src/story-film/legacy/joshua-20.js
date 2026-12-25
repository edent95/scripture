// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 20 章故事版的画面：六座逃城。
// 失手打死了人的人 RUNNER 浅黄绿；报血仇的人 AVENGER 橙红；被误杀的人灭成一圈；大祭司 PRIEST 大一点；寄居的外族人 GUEST 淡紫灰。逃城的灯是暖金的，城门开着。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { MUD, PRIEST, STONE, TRIBE, WOOD } from './joshua-1.js';
import { landProps } from './joshua-17.js';
import { trails } from '../joshua-18.js';

const RND = (() => { const r = seeded(2020); return Array.from({ length: 900 }, () => r()); })();
export const RUNNER = '216,236,140', AVENGER = '250,128,84', GUEST = '206,190,226';
/** 六座逃城在 terrain 里的位置 [x, y, 所在支派] */
export const REFUGE = [[0.55, 0.9, 'naphtali'], [0.47, 0.6, 'manasseh'], [0.46, 0.27, 'judah'], [0.8, 0.31, 'reuben'], [0.8, 0.56, 'gad'], [0.78, 0.8, 'manasseh']];
/** 整片地上的一座小城：高低错落的几间屋挤在矮墙里，只有两扇亮窗。seed 每座不一样 */
export const speck = (K) => (X, Y, q, v, c, now, big = 1, seed = 0) => { const { g, fill, ink, light } = K, z = 8 * q * big + 2; if (v <= 0) return; g.save(); g.globalAlpha *= v; const B = [[-1.5, 0.9, 0.8], [-0.65, 1.1, 1.45], [0.45, 0.8, 1.05], [1.2, 1, 1.3]]; B.forEach(([dx, w, h], n) => { const H = z * (h + 0.35 * RND[(seed * 5 + n) % 800]); g.beginPath(); g.rect(X + dx * z, Y - H, w * z, H); fill(n % 2 ? '#574452' : '#4a3b48'); ink(MUD, 0.95, 0.9); if (n === seed % 4 || n === (seed + 2) % 4) { g.beginPath(); g.rect(X + (dx + w * 0.4) * z, Y - H * 0.82, z * 0.26, z * 0.32); fill('rgba(255,220,150,0.95)'); } }); g.beginPath(); g.moveTo(X - z * 3.1, Y + z * 0.9); g.quadraticCurveTo(X - z * 1.9, Y - z * 0.5, X - z * 1.2, Y - z * 0.4); g.lineTo(X + z * 1.9, Y - z * 0.3); g.quadraticCurveTo(X + z * 2.6, Y - z * 0.1, X + z * 3.6, Y + z * 0.8); g.quadraticCurveTo(X, Y + z * 1.3, X - z * 3.1, Y + z * 0.9); fill('#3a3440'); g.beginPath(); g.moveTo(X - z * 1.7, Y); g.lineTo(X - z * 1.6, Y - z * 0.5); g.lineTo(X + z * 2.3, Y - z * 0.42); g.lineTo(X + z * 2.3, Y + z * 0.1); g.closePath(); fill('#54424e'); ink(MUD, 0.8, 0.8); g.restore(); if (c) light(X + z * (seed % 2 ? 2.7 : -2.3), Y - z * 0.1, 1.4 + z * 0.16, c, v); };
export const BEATS = [
  { at: '定出几座逃城来', set: 'speak', dur: 6.5, p: {} },
  { at: '失手打死了人、事先并不知情的人', set: 'axe', dur: 7.5, p: {} },
  { at: '得在被他追上以前逃进城里', set: 'run', dur: 7.5, p: {} },
  { at: '把事情说给城里的长老听', set: 'gate', dur: 7, p: {} },
  { at: '长老们要把他收进城里', set: 'inside', dur: 6.5, p: {} },
  { at: '长老们不可把他交出去', set: 'refuse', dur: 7, p: {} },
  { at: '站在会众面前受审', set: 'trial', dur: 7, p: {} },
  { at: '一直住到那时的大祭司', set: 'wait', dur: 7, p: {} },
  { at: '他才可以回去', set: 'back', dur: 7, p: {} },
  { at: '在约旦河西边选了三座', set: 'west', dur: 7, p: {} },
  { at: '河东边也有三座', set: 'east', dur: 7, p: {} },
  { at: '谁失手打死了人，都可以往那里跑', set: 'all', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, light } = K, J = landProps(K), { T, above, city, day, elder, fade, gateOf, haze, highland, joshua, knoll, mob, motes, one, out, prints, priest, quad, shape, smoke, terrain } = J, { line, poly } = trails(K), dot = speck(K);
  /** 一条清干净的大路，从近处弯到城门；返回路上的点 P(q) */
  const highway = (gx, gy, x0 = 150, bend = 70) => { const P = J.curve([x0, 318], [x0 + bend, 270], [gx - bend, gy + 50], [gx, gy]), A = [], B = []; for (let q = 0; q <= 1.001; q += 0.04) { const [x, y] = P(q), w = lerp(34, 6, q ** 0.8); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#6c5e58'); ink(MUD, 0.7, 1.1); for (let n = 0; n < 24; n++) { const q = n / 24, [x, y] = P(q), w = lerp(38, 8, q ** 0.8); for (const e of [-1, 1]) J.boulder(x + e * w, y + 2, lerp(0.34, 0.1, q), n * 2 + (e > 0)); } return P; };
  const land = (now, k = 0.42) => { day(k); J.far(140, 0.8); J.ground(142, '#263a3c', 0.4); knoll(20, 104, 170, 190, { c: '#2c464c', terr: 3 }); knoll(420, 98, 190, 190, { c: '#2c464c', terr: 3 }); J.ground(186, '#273c3c', 0.35); };
  return {
    speak({ s, now }) {
      // 光从上面落到约书亚身上；他身后的山里，六处灯远远地亮起来
      const t = ramp(s, 0, 2.6), n = cl((s - 2) / 4) * 6; highlandNight(now, 0.28 + 0.1 * t); above(200, 0.3 + 0.7 * t, now); joshua(200, 238, 10, now); [[40, 176], [118, 152], [92, 196], [282, 152], [330, 182], [246, 172]].forEach(([x, y], i) => { const v = cl(n - i); haze(x, y - 6, 30, 16, 1.2 * v); J.hamlet(x, y, 0.36, now, v, 3); }); mob(200, 270, 130, 8, 18, LAMP, { seed: 4, r: 3.8 });
    },
    axe({ s, now }) {
      // 树林里两个人砍树：斧头从木柄上飞出去，另一个人的光熄成一圈，砍树的人的光缩小、发抖
      const f = cl((s - 0.9) / 1.5), d = ramp(s, 2.3, 3.4), b = ramp(s, 2.8, 5); day(0.42 - 0.18 * d); J.far(140, 0.8); J.ground(144, '#22383a', 0.4); for (let n = 0; n < 26; n++) J.wood(-170 + n * 28 + RND[n] * 12, 168 + (n % 3) * 7, 50 + RND[n + 30] * 12, n); J.wood(104, 256, 128, 3); for (const [dx, dy, w] of [[5, -8, 5], [3, -5, 8], [2, -2, 9], [3, 1, 7], [5, 4, 4]]) seg(104 + dx, 238 + dy, 104 + dx - w * 0.7, 238 + dy + (dy > -2 ? -1.5 : 1.5), '226,190,130', 1, 2);
      for (let m = 0; m < 6; m++) seg(82 + RND[m] * 40, 258 + RND[m + 9] * 8, 88 + RND[m] * 40, 256 + RND[m + 9] * 8, '226,190,130', 1, 1.6); { const w = f > 0 ? 0 : Math.sin(s * 7) * 0.25; at(172, 246, -0.2 + w, () => { seg(0, 0, -34, -16, '92,64,40', 1, 5.4); seg(0, 0, -34, -16, '226,186,130', 1, 3); }); } const X = lerp(140, 292, f), Y = lerp(230, 246, f) - Math.sin(Math.PI * f) * 40; at(X, Y, f * 9, () => { g.scale(1.4, 1.4); shape([[-9, -3.4], [0, -4, 6, -7.4], [10.5, 0, 6, 7.4], [0, 4, -9, 3.4]]); g.closePath(); fill('#a8753c'); ink('255,214,140', 1, 1.2); ell(-4.6, 0, 1.3, 1.3); fill('#1c1420'); shape([[5, -5.6], [8.4, 0, 5, 5.6]]); ink('255,240,206', 0.9, 0.9); }); if (f > 0 && f < 1) for (let m = 1; m < 5; m++) { const q = Math.max(0, f - m * 0.07); ell(lerp(140, 292, q), lerp(230, 246, q) - Math.sin(Math.PI * q) * 40, 2.4, 2); fill(`rgba(255,232,180,${0.5 - m * 0.1})`); } const shake = Math.sin(now * 29) * 1.5 * b; one(158 + shake, 232, RUNNER, lerp(8, 5.4, b), 1, now); one(316, 238, LAMP, 7, 1 - d, now); out(316, 238, 7, LAMP, d); haze(316, 238, 50, 34, 0.4 * (1 - d), LAMP);
    },
    run({ s, now }) {
      // 一条宽路通到开着门、亮着灯的城；浅黄绿的光在前面跑，橙红的光带着刀在后面追
      const t = ramp(s, -0.6, 6.6); land(now, 0.34); const G = gateOf(262, 166, 0.62); haze(262, 140, 130, 60, 1); const P = highway(G[0], G[1] + 2, 60, 90); city(262, 166, 0.62, now, { lit: 1, open: 1 }); const a = lerp(0.2, 0.93, t), b = lerp(0.0, 0.6, t), [x, y] = P(a), [u, v] = P(b), hop = (k) => Math.abs(Math.sin(now * 8 + k)) * 3; prints(P, a, RUNNER, lerp(1.6, 0.8, a), 0.035); one(x, y - 7 - hop(0), RUNNER, lerp(8.4, 4.6, a), 1, now); one(u, v - 7 - hop(1), AVENGER, lerp(8.6, 6, b), 1, now); J.blade(u + 14, v - 2, 0.5, 0.5); haze(u, v - 6, 50, 34, 0.7, AVENGER);
    },
    gate({ s, now }) {
      // 近看城门：他停在门槛外，话一点点飘给坐在门里外的长老们；长老一个个亮起来听
      const t = ramp(s, 0, 1.8), k = ramp(s, 1.6, 5.4); day(0.36); doorway(now, 1); [[92, 238], [116, 252], [146, 244], [262, 246], [288, 254], [314, 240]].forEach(([x, y], n) => { J.mat(x, y + 8, 24); elder(x, y, 5.8, 0.55 + 0.45 * ramp(k, n * 0.12, n * 0.12 + 0.4)); haze(x, y, 26, 18, 0.7 * ramp(k, n * 0.12, n * 0.12 + 0.4), LAMP); }); const x = lerp(330, 206, t), y = lerp(300, 262, t); one(x, y, RUNNER, 8, 1, now); motes(206, 254, 10, 96, -Math.PI * 1.02, 0.02, now, ramp(s, 1.6, 2.6), { n: 34, flow: 0.14, c: RUNNER });
    },
    inside({ s, now }) {
      // 他跟着一位长老穿过城门，城里一间空着的屋子亮起了灯
      const t = ramp(s, 0, 4), k = ramp(s, 3.4, 5.6); day(0.3); lane(now, k); const P = J.curve([70, 290], [120, 262], [200, 268], [262, 244]), [x, y] = P(t), [u, v] = P(cl(t + 0.12)); prints(P, t, RUNNER, 1.2, 0.05); elder(lerp(u, 224, k), lerp(v, 240, k), 6); one(lerp(x, 276, k), lerp(y, 236, k), RUNNER, 7.6, 1, now); haze(276, 224, 70, 44, 1.2 * k); mob(330, 270, 40, 8, 7, LAMP, { seed: 8, r: 4.2 });
    },
    refuse({ s, now }) {
      // 橙红的光追到城门口；长老们站成一排挡在门前，他停下来，刀垂到地上
      const t = ramp(s, 0, 2.2), k = ramp(s, 1.4, 3.4), b = ramp(s, 4, 6.2); day(0.3); doorway(now, 1 - 0.7 * k); one(196, 206, RUNNER, 5.6, 0.95, now); for (let n = 0; n < 7; n++) { const x1 = 124 + n * 24, x0 = n < 4 ? 80 + n * 10 : 280 + n * 8; elder(lerp(x0, x1, k), lerp(244, 236 + Math.abs(n - 3) * 1.6, k), 6.4); } haze(196, 238, 110, 26, 0.9 * k, LAMP); const x = lerp(400, 214, t) + 46 * b, y = lerp(300, 270, t) + 4 * b; one(x, y, AVENGER, 8.6, 1 - 0.25 * b, now); haze(x, y, 60, 36, 0.8 * (1 - b), AVENGER); J.blade(x + 20, y + lerp(-2, 11, b), 0.6, lerp(-0.7, 1.5, b));
    },
    trial({ s, now }) {
      // 会众在两边和后面站着，长老坐在席上；他一个人走到前面，把事情说出来
      const t = ramp(s, 0, 4.6), k = ramp(s, 2.6, 6); highlandNight(now, 0.46); J.ground(196, '#2c4040', 0.2); [[52, 224, 62, 15, 20], [348, 224, 62, 15, 20], [140, 200, 60, 8, 14], [262, 198, 60, 8, 14], [-60, 240, 60, 18, 14], [462, 240, 60, 18, 14]].forEach(([x, y, w, h, n], i) => mob(x, y, w, h, n - 5, LAMP, { seed: i * 21, r: 3.7, a: 0.55 + 0.45 * t })); quad([[150, 214], [158, 206], [246, 206], [256, 214]], '#5a4632', '236,190,130', 0.9, 1); for (const [x, y] of [[166, 206], [190, 203], [214, 204], [238, 206]]) elder(x, y, 6); { const y = lerp(300, 252, t); prints((q) => [214 - 10 * q, lerp(320, y + 10, q)], 1, RUNNER, 1.2, 0.12); one(204, y, RUNNER, 8.4, 1, now); motes(204, y, 10, 74, -Math.PI * 0.85, -Math.PI * 0.15, now, k, { n: 30, flow: 0.12, c: RUNNER }); haze(204, y, 70, 34, 0.9 * k, RUNNER); }
    },
    wait({ s, now }) {
      // 城里的树：青了又黄；远处帐幕前那点大的米白的光，慢慢熄成一圈；窗里的人还亮着
      const y0 = ramp(s, 0, 3.6), d = ramp(s, 3.4, 5.4); day(0.42 - 0.2 * d); J.far(136, 0.8); J.ground(140, '#263a3c', 0.4); knoll(80, 88, 170, 180, { c: '#2c464c', terr: 3 }); const V = T.frontView({ x: 66, y: 112, k: 4.2 }); T.shrine(V, now, { screen: 1 }); priest(122, 118, 6.6, 1 - d); haze(122, 118, 60, 36, 1.1 * (1 - d), PRIEST); out(122, 118, 6.4, PRIEST, d); J.ground(178, '#2a3a3e', 0.3); quad([[L, 262], [L, 214], [R, 214], [R, 262]], '#4a3b4a', MUD, 1, 1.4); for (let r = 1; r < 5; r++) for (let x = L; x < R; x += 26) seg(x + (r % 2) * 13, 214 + r * 9.6 - 9.6, x + (r % 2) * 13, 214 + r * 9.6, MUD, 0.2, 0.8); T.home(270, 214, 1.15, { lit: 1 }); J.ground(262, '#38343c', 0.4);
      { const x = 168, y = 268; seg(x, y, x + 3, y - 54, '110,80,56', 1, 6); seg(x + 2, y - 40, x - 18, y - 64, '110,80,56', 1, 3); seg(x + 2, y - 44, x + 26, y - 70, '110,80,56', 1, 3); for (let n = 0; n < 120; n++) { const a = RND[n + 200] * 6.28, q = Math.sqrt(RND[n + 330]), px = x + 4 + Math.cos(a) * q * 40, py = y - 80 + Math.sin(a) * q * 28, fall = cl((y0 - 0.55 - RND[n + 460] * 0.4) * 9), Y = lerp(py, 264 + RND[n + 90] * 12, fall * fall); ell(px + fall * 12 * Math.sin(n), Y, 3.4, 2.2, n); fill(y0 < 0.35 + RND[n + 460] * 0.3 ? 'rgba(96,158,110,0.95)' : 'rgba(214,150,70,0.95)'); } } one(238, 246, RUNNER, 7, 1, now);
    },
    back({ s, now }) {
      // 天亮了：他从开着的城门走出来，沿大路走回自己的村子，家门口亮着灯
      const t = ramp(s, 0, 6.2); land(now, 0.4 + 0.35 * t); city(66, 164, 0.44, now, { lit: 0.6, open: 1 }); const G = gateOf(66, 164, 0.44), P = J.curve([G[0], G[1]], [90, 234], [200, 210], [292, 246]), A = []; for (let q = 0; q <= 1.001; q += 0.04) A.push(P(q)); path(A); ink('108,94,88', 1, 17); path(A); ink(MUD, 0.25, 1); J.hamlet(316, 240, 0.95, now, 0.4 + 0.6 * t, 4); haze(306, 226, 80, 44, 1.1 * t); prints(P, t, RUNNER, 1.1, 0.045); const [x, y] = P(t); one(x, y - 6, RUNNER, lerp(5, 8, t), 1, now); for (const [a, b] of [[318, 258], [336, 256], [354, 262]]) light(a - 12 * ramp(s, 4, 6), b, 4.8, LAMP, 0.4 + 0.6 * ramp(s, 3.6, 5.4)); J.olive(230, 268, 0.9, now);
    },
    west({ s, now }) {
      // 从海上朝东看：河西的山地上，由北往南亮起三座城
      const n = cl((s - 0.2) / 4.8) * 3; day(0.42); const P = terrain(now, { az: 'W', l: [0.02, 1.0], d: [0.1, 0.98], top: 120, amp: 36, c: 0.7 }, { lit: { naphtali: 0.26 * cl(n), manasseh: 0.2 * cl(n - 1), ephraim: 0.2 * cl(n - 1), judah: 0.2 * cl(n - 2), simeon: 0.2 * cl(n - 2) }, tint: { simeon: TRIBE.judah }, houses: 0 }); REFUGE.slice(0, 3).forEach(([x, y], i) => { const [X, Y] = P(x, y, 0.02), v = cl(n - i); haze(X, Y - 8, 74, 40, 1.4 * v); dot(X, Y, 0.9, 0.35 + 0.65 * v, null, now, 1.5, i); });
    },
    east({ s, now }) {
      // 从河东看过去：近处这一边，又亮起三座
      const n = cl((s - 0.2) / 4.8) * 3; day(0.42); const P = terrain(now, { az: 'E', l: [0.1, 1.0], d: [0.02, 0.9], top: 108, amp: 48, c: 1 }, { lit: { reuben: 0.5 * cl(n), gad: 0.5 * cl(n - 1), emanasseh: 0.5 * cl(n - 2) }, houses: 0 }); REFUGE.slice(0, 3).forEach(([x, y]) => dot(...P(x, y, 0.02), 1, null, now, 1.1, x * 100 | 0)); REFUGE.slice(3).forEach(([x, y], i) => { const [X, Y] = P(x, y, 0.02), v = cl(n - i); haze(X, Y - 8, 84, 44, 1.4 * v); dot(X, Y, 1, 0.35 + 0.65 * v, null, now, 1.9, i + 5); });
    },
    all({ s, now }) {
      // 整片地上六座城都亮着；各种颜色的光从四面八方沿着路往最近的城跑，外族人淡紫的光也在里面
      const t = ramp(s, 0, 6.4); day(0.4); const P = terrain(now, { az: 'S', l: [0.08, 1.02], d: [0.02, 1.04], top: 112, amp: 32, c: 0.7 }, { houses: 0 }); const C = REFUGE.map(([x, y]) => P(x, y, 0.02)); C.forEach(([X, Y, q]) => { haze(X, Y - 6, 60, 34, 1.3); }); [[0.3, 0.86, 0], [0.62, 0.99, 0], [0.32, 0.6, 1], [0.6, 0.52, 1], [0.32, 0.18, 2], [0.58, 0.14, 2], [0.3, 0.36, 2], [0.88, 0.2, 3], [0.9, 0.42, 4], [0.74, 0.44, 4], [0.9, 0.66, 5], [0.87, 0.92, 5]].forEach(([x, y, c], i) => { const F = (q) => { const [X, Y] = P(lerp(x, REFUGE[c][0], q), lerp(y, REFUGE[c][1], q), 0); return [X, Y]; }, guest = i % 3 === 1; const col = guest ? GUEST : RUNNER; line(F, 1, 1, '200,184,160'); prints(F, t * 0.94, col, 0.8, 0.09); const [X, Y] = F(t * 0.94); haze(X, Y - 4, 22, 14, 0.9, col); light(X, Y - 4, 4.6, col, 1); }); C.forEach(([X, Y, q], i) => dot(X, Y, q, 1, null, now, 1, i));
    },
  };
  function highlandNight(now, k) { day(k); highland(now, 172, { tops: [92, 116, 88], near: 0 }); }
  /** 近看的城门：两座泥砖的门楼，厚墙，门开着，里面是亮的街 */
  function doorway(now, open) { J.ground(214, '#38343e', 0.4); for (const e of [-1, 1]) { const X = e < 0 ? L : 252, w = e < 0 ? 140 - L : R - 252; J.box(X, 116, w, 102, '#43364a', MUD, 1, 1.4); for (let r = 1; r < 9; r++) { seg(X, 116 + r * 11, X + w, 116 + r * 11, MUD, 0.22, 0.8); for (let x = X + (r % 2) * 14; x < X + w; x += 28) seg(x, 105 + r * 11, x, 116 + r * 11, MUD, 0.18, 0.8); } } J.box(140, 92, 24, 128, '#574656', MUD, 1, 1.4); J.box(228, 92, 24, 128, '#574656', MUD, 1, 1.4); for (let r = 1; r < 11; r++) for (const x of [140, 228]) seg(x, 92 + r * 11.4, x + 24, 92 + r * 11.4, MUD, 0.25, 0.8); J.box(164, 126, 64, 94, '#1a1622'); T.home(206, 206, 0.6, { lit: 1 }); { const q = g.createLinearGradient(0, 126, 0, 220); q.addColorStop(0, `rgba(190,130,70,${0.35 * open})`); q.addColorStop(1, `rgba(255,214,140,${0.6 * open})`); g.fillStyle = q; g.fillRect(164, 126, 64, 94); } for (const e of [0, 1]) { const w = lerp(31, 9, open), x = e ? 228 - w : 164; J.box(x, 128, w, 92, '#5c4028', WOOD, 1, 1.3); for (const v of [146, 176, 206]) seg(x, v, x + w, v, WOOD, 0.8, 1.6); } J.box(158, 114, 76, 13, '#6a4a2e', WOOD, 1, 1.3); shape([[164, 220], [228, 220], [252, 256, 290, 330], [110, 330], [142, 256, 164, 220]]); g.closePath(); fill('#5e525a'); ink(MUD, 0.5, 1); haze(196, 226, 90, 30, 0.8 * open); }
  /** 城里的巷子：几间平顶屋，中间那间本来是黑的；k 亮了几成 */
  function lane(now, k) { J.far(140, 0.6); J.box(L, 128, R - L, 60, '#3c3040', MUD, 0.9, 1.2); for (let r = 1; r < 5; r++) seg(L, 128 + r * 12, R, 128 + r * 12, MUD, 0.2, 0.8); J.ground(186, '#3c3540', 0.4); for (const [x, y, z, l] of [[-90, 208, 1, 0.9], [60, 206, 1, 0.9], [170, 200, 0.86, 0.9], [276, 222, 1.2, k], [410, 208, 1, 0.9]]) T.home(x, y, z, { lit: l }); T.pot(338, 226, 24); T.pot(218, 226, 20); J.sack(120, 218, 0.8); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
