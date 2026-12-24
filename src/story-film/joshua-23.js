// 《约书亚记》第 23 章故事版的画面：约书亚老了，把长老们叫来，说最后的叮嘱。
// 约书亚的光这一章起小一点、暖一点，手边一根木杖；长老 J.elder；剩下的民族 FOE 暗红；黑夜和荆棘是他说的「要是」，不是真发生的事。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, MUD, STONE, TRIBE, WOOD } from './joshua-1.js';
import { landProps } from './joshua-17.js';

const RND = (() => { const r = seeded(2323); return Array.from({ length: 1200 }, () => r()); })();
export const BEATS = [
  { at: '约书亚已经很老了', set: 'old', dur: 6.5, p: {} },
  { at: '都叫来', set: 'gather', dur: 7, p: {} },
  { at: '他先请他们回头看', set: 'saw', dur: 7, p: {} },
  { at: '从约旦河到日落那边的大海', set: 'land', dur: 7, p: {} },
  { at: '有些地方还住着原来的民族', set: 'remain', dur: 6.5, p: {} },
  { at: '不偏向右边，也不偏向左边', set: 'straight', dur: 7.5, p: {} },
  { at: '不要跟着周围的民族', set: 'cling', dur: 7, p: {} },
  { at: '一个人能追赶一千人', set: 'thousand', dur: 7, p: {} },
  { at: '要是你们转过身去', set: 'turn', dur: 7, p: {} },
  { at: '你们的网和陷阱', set: 'snare', dur: 7.5, p: {} },
  { at: '世上众人都要走的路', set: 'road', dur: 7, p: {} },
  { at: '他要他们全心记住', set: 'words', dur: 7, p: {} },
  { at: '把一切坏事带到你们身上', set: 'warn', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, light } = K, J = landProps(K), { T, above, day, elder, fade, foe, haze, highland, joshua, knoll, mob, oak, one, out, prints, quad, shape, spear, sun, terrain } = J;
  const aged = (x, y, now, r = 8) => { seg(x + 17, y + 22, x + 15, y - 14, '176,124,78', 1, 2.6); joshua(x, y, r, now); };
  /** 一丛荆棘：弯弯的枝条带着刺，v 长出几成 */
  const thorn = (x, y, k, v, i = 0) => { if (v <= 0) return; for (let m = 0; m < 5; m++) { const e = m - 2, h = (38 + RND[i * 5 + m] * 26) * k * v, P = J.curve([x + e * 5 * k, y], [x + e * 7 * k, y - h * 0.8], [x + e * 22 * k, y - h * 1.25], [x + e * 34 * k, y - h * 0.5]), A = []; for (let q = 0; q <= 1.001; q += 0.1) A.push(P(q)); path(A); ink('126,92,96', 1, 2 * k + 0.6); for (let n = 1; n < 10; n++) { const [X, Y] = P(n / 10), s = (n % 2 ? 1 : -1) * 6 * k; seg(X, Y, X + s, Y - 5 * k, '206,166,160', 0.95, 1.2); } } };
  return {
    old({ s, now }) {
      // 屋前的黄昏：太阳往下落，约书亚坐在老橡树底下，树影越拉越长，门里的灯亮起来
      const t = ramp(s, 0, 5.8); day(0.72 - 0.34 * t); haze(326, 150, 220, 90, 1.1 * (1 - 0.5 * t), '255,150,90'); { ell(326, lerp(104, 168, t), 15, 15); fill('rgba(255,206,140,0.95)'); } J.far(164, 0.9); J.ground(166, '#2d4040', 0.45); shape([[116, 250], [100 - 20 * t, 262, 60 - 190 * t, 278], [40 - 190 * t, 292, 120, 268]]); g.closePath(); fill('rgba(10,14,26,0.42)'); T.home(248, 222, 1.1, { lit: 0.15 + 0.85 * t }); oak(112, 252, 1.15, now); J.mat(170, 266, 40); aged(168, 252, now, 8.4); for (const [x, y, q] of [[290, 258, 0], [308, 264, 1], [326, 256, 2]]) light(x - 10 * Math.sin(now * 0.8 + q), y, 4, LAMP, 1);
    },
    gather({ s, now }) {
      // 长老、首领从四面的路上走来，在他面前坐成一片，空的席子一张张有了人
      const t = ramp(s, 0, 5.6); day(0.42); highland(now, 172, { tops: [92, 112, 90], near: 0 }); J.knoll(200, 190, 240, 214, { c: '#2c4648', terr: 0 }); aged(200, 194, now, 9); haze(200, 200, 90, 40, 0.8 * t); for (let n = 0; n < 24; n++) { const row = n < 7 ? 0 : n < 15 ? 1 : 2, i = n - [0, 7, 15][row], N = [7, 8, 9][row], x = 200 + (i - (N - 1) / 2) * (32 + row * 7) + RND[n] * 8, y = 228 + row * 19 + RND[n + 40] * 6, v = ease(cl(t * 1.7 - RND[n + 80] * 0.7)), e = x < 200 ? -1 : 1; J.mat(x, y + 7, 17); elder(lerp(x + e * 260, x, v), lerp(y + 24, y, v) - Math.abs(Math.sin(now * 6 + n)) * 2 * (v > 0 && v < 1 ? 1 : 0), 5.4); }
    },
    saw({ s, now }) {
      // 他身后的夜空里显出往日：立起来的河水、塌下的城墙；下面的人抬头看，一个个亮起来
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 2.4, 4.8); day(0.2); J.ground(206, '#22323a', 0.4); haze(98, 150, 130, 80, 0.9 * a, '110,160,240'); haze(300, 150, 130, 80, 0.9 * b, '255,170,110'); fade(a, () => { shape([[-30, 196], [-24, 140, 14, 134], [40, 104, 66, 116], [94, 124, 82, 146], [76, 170, 88, 196]]); g.closePath(); fill('rgba(48,104,184,0.7)'); ink(PALE, 0.8, 1.3); for (let n = 0; n < 12; n++) light(38 + n * 4.4, 118 + ((n * 7) % 11) + Math.sin(now * 3 + n) * 2, 1.7, PALE, 0.8); for (let n = 0; n < 6; n++) seg(26 + n * 10, 126 - n, 25 + n * 10 + Math.sin(now * 2 + n) * 3, 192, PALE, 0.4, 1.1); quad([[82, 196], [92, 172], [176, 172], [186, 196]], '#5a4c4a', MUD, 0.6, 1); for (let n = 0; n < 11; n++) light(94 + n * 8 + Math.sin(now * 0.7) * 3, 184 - (n % 3) * 4, 2.6, LAMP, 0.95); }); fade(ramp(s, 1, 2.4), () => J.city(304, 194, 0.72, now, { lit: 0.8 * (1 - b), ruin: 0.72 * ramp(s, 2.8, 5.8) })); above(200, 0.8, now); for (let n = 0; n < 30; n++) { const x = 40 + (n % 15) * 23 + RND[n] * 9, y = 238 + Math.floor(n / 15) * 21 + RND[n + 30] * 9; elder(x, y, 4.8, 0.45 + 0.55 * ramp(a + b, RND[n + 60] * 1.3, RND[n + 60] * 1.3 + 0.6)); } aged(200, 222, now, 8.4);
    },
    land({ s, now }) {
      // 从北往南看整片地：左手是约旦河，右手是大海；一个支派一个支派亮起来，太阳落在海上
      const N = ['naphtali', 'emanasseh', 'asher', 'zebulun', 'issachar', 'gad', 'manasseh', 'ephraim', 'dan', 'benjamin', 'reuben', 'judah', 'simeon'], n = cl(s / 5.4) * N.length, lit = {}; N.forEach((k, i) => { lit[k] = 0.66 * cl(n - i); }); lit.joshua = lit.ephraim; lit.leshem = lit.dan; day(0.5); ell(372, 106, 12, 12); fill('rgba(255,196,128,0.95)'); haze(372, 110, 130, 50, 1, '255,160,96'); terrain(now, { az: 'N', l: [0.04, 0.98], d: [-0.04, 1.04], top: 114, amp: 32, c: 0.7 }, { lit, houses: 0 });
    },
    remain({ s, now }) {
      // 山坡上还有几处暗红的小镇；金光从上面过来，暗红的光一处处往山外退，灯换成蓝白
      const t = ramp(s, 0.6, 5.8); day(0.4); highland(now, 170, { tops: [88, 110, 86], near: 0 }); above(lerp(20, 360, t), 0.75, now); [[60, 180, 0.6], [186, 176, 0.56], [320, 182, 0.6], [112, 232, 0.86], [270, 236, 0.86]].forEach(([x, y, k], i) => { const v = ramp(t, i * 0.16, i * 0.16 + 0.3); haze(x, y - 10, 70 * k, 34 * k, 1.2 * (1 - v), FOE); haze(x, y - 10, 70 * k, 34 * k, 1.1 * v, LAMP); J.hamlet(x, y, k, now, 1, 4); for (let n = 0; n < 6; n++) { foe(x - 26 + n * 11 + 330 * v * v, y + 12 + (n % 2) * 6 - 50 * v * v, 4, 1 - ramp(v, 0.7, 1)); light(x - 26 + n * 11 - 40 * (1 - v), y + 13 + (n % 2) * 6, 4, LAMP, ramp(v, 0.6, 1)); } });
    },
    straight({ s, now }) {
      // 摊开的律法书在近处，一条笔直的路从它前面伸到远处的光；人沿着路走，两边的岔路都是黑的
      const t = ramp(s, 0, 6.2); day(0.4); J.far(146, 0.7); J.ground(148, '#23343a', 0.35); above(200, 0.7, now); haze(200, 146, 110, 40, 1.1); for (const [e, y, w] of [[-1, 204, 5], [1, 226, 7]]) { const P = J.curve([200, y], [200 + e * 70, y + 4], [200 + e * 120, y - 22], [200 + e * 330, y - 12]), A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push(P(q)); path(A); ink('44,44,52', 1, w * 1.7); path(A); ink(MUD, 0.22, 0.9); for (let n = 0; n < 6; n++) thorn(200 + e * (86 + n * 44), y - 2 - n * 2, 0.34, 1, n + (e > 0 ? 7 : 0)); } { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.05) { const y = lerp(149, 300, q), w = 3 + 24 * q; A.push([200 - w - RND[Math.round(q * 20) + 300] * 3 * q, y]); B.push([200 + w + RND[Math.round(q * 20) + 330] * 3 * q, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#6c5e58'); ink(MUD, 0.6, 1); for (let n = 0; n < 22; n++) { const q = n / 22, y = lerp(154, 292, q), w = 8 + 28 * q; for (const e of [-1, 1]) J.boulder(200 + e * w, y, 0.08 + 0.2 * q, n * 2 + (e > 0)); } } haze(200, 208, 40, 60, 0.6 * t); for (let n = 0; n < 22; n++) { const q = cl(t * 1.25 - (n / 22) * 0.45), y = lerp(252, lerp(162, 236, (n % 11) / 11), ease(q)), c = (y - 148) / 114; if (q > 0 || n < 5) light(200 + ((n % 3) - 1) * 13 * c, y - 4, 1.8 + 3.4 * c, LAMP, 1); } J.sheet(84, 286, 0.5, 1); haze(84, 270, 70, 24, 0.8);
    },
    cling({ s, now }) {
      // 山头上立着别国的石柱和木柱，火一闪一闪；人不往那边去，都聚拢到从上面落下来的金光里，越靠越近
      const t = ramp(s, 0, 5.4); day(0.26); J.far(150, 0.7); J.ground(152, '#22313a', 0.35); knoll(30, 128, 110, 206, { c: '#2a3642', terr: 0 }); knoll(376, 124, 110, 206, { c: '#2a3642', terr: 0 }); haze(30, 120, 60, 34, 0.8, FOE); haze(376, 116, 60, 34, 0.8, FOE); J.stele(24, 131, 0.62); J.stele(366, 127, 0.7); J.fire(48, 134, 0.3, now); J.fire(398, 132, 0.3, now); above(200, 0.5 + 0.5 * t, now); haze(200, 230, lerp(190, 110, t), 60, 1.2); for (let n = 0; n < 46; n++) { const a = n * 2.4, q = Math.sqrt((n + 0.5) / 46), w = lerp(230, 78, t), h = lerp(46, 26, t); light(200 + Math.cos(a) * q * w, 238 + Math.sin(a) * q * h, 4.4, LAMP, 0.65 + 0.35 * t); }
    },
    thousand({ s, now }) {
      // 一点蓝白的光往前跑，前面一大片暗红的光掉头就逃，矛丢了一地
      const t = ramp(s, 0.2, 6); day(0.38); J.ridge(168, 52, { seed: 4, a: 0.8 }); J.ground(170, '#2d3a3c', 0.4); above(110, 0.6 + 0.3 * t, now); const X = lerp(20, 150, t); prints((q) => [lerp(-60, X - 10, q), 252 + Math.sin(q * 9) * 3], 1, LAMP, 1.2, 0.05); for (let n = 0; n < 120; n++) { const u = RND[n], v = RND[n + 160], x0 = 130 + u * 230, y0 = 196 + v * 82, x = x0 + (50 + 250 * u) * ease(cl(t * 1.2 - (1 - u) * 0.15)); foe(x, y0 - Math.abs(Math.sin(now * 8 + n)) * 2.4 * t, 2.7 + v * 0.8, 1); if (n % 15 === 0) spear(x0, y0 + 6, 38, ramp(t, 0.1, 0.35), 1.5 + (u - 0.5) * 0.5); } haze(X, 246, 70, 44, 1.2); one(X, 246 - Math.abs(Math.sin(now * 8)) * 4, LAMP, 8.6, 1, now);
    },
    turn({ s, now }) {
      // 说的是「要是」：蓝白的光一个个离开金光，走去和暗红的光成双成对；上面的金光淡下去
      const t = ramp(s, 0.4, 6); day(0.34 - 0.14 * t); highland(now, 166, { tops: [82, 104, 90], near: 0 }); above(70, 0.9 * (1 - t), now, -96); haze(70, 230, 120, 50, 1 - t); haze(300, 230, 160, 60, 1.1 * t, FOE); J.stele(352, 194, 0.7); J.fire(330, 200, 0.5, now); for (let n = 0; n < 15; n++) { const X = 200 + (n % 5) * 38 + RND[n] * 26, Y = 218 + Math.floor(n / 5) * 20 + RND[n + 20] * 17, v = ease(cl(t * 1.6 - (n % 7) * 0.09)), x = lerp(14 + (n % 5) * 22 + RND[n + 40] * 18, X - 7, v), y = lerp(222 + Math.floor(n / 5) * 19, Y, v); foe(X + 7, Y, 4.4, 1); light(x, y, 4.5, LAMP, 1 - 0.35 * v); }
    },
    snare({ s, now }) {
      // 网从地上收起来罩住一群光，四边的荆棘越长越高，光在里面暗下去；地上一条鞭子
      const t = ramp(s, 0, 3.4), k = ramp(s, 1.8, 6.4); day(0.24 - 0.06 * k); J.far(158, 0.6); J.ground(160, '#262c36', 0.35); for (let n = 0; n < 9; n++) thorn(-70 + n * 68, 206 + (n % 2) * 8, 0.8, k, n); for (let n = 0; n < 17; n++) light(142 + (n % 6) * 22 + RND[n] * 10, 224 + Math.floor(n / 6) * 14 + RND[n + 20] * 6, 4.6, LAMP, 1 - 0.6 * k);
      { const W = lerp(170, 104, t), H = lerp(6, 62, t), dome = () => { shape([[200 - W, 266], [200 - W * 0.96, 266 - H * 0.9, 200 - W * 0.5, 262 - H], [204, 256 - H * 1.12, 200 + W * 0.52, 264 - H], [200 + W * 0.98, 266 - H * 0.8, 200 + W, 268], [200 + W * 0.4, 282, 200, 280], [200 - W * 0.5, 284, 200 - W, 266]]); g.closePath(); }; g.save(); dome(); g.clip(); for (let m = -9; m < 30; m++) for (const e of [-1, 1]) { const A = []; for (let q = 0; q <= 1.001; q += 0.1) { const x = m * 13 + 60 + e * (q - 0.5) * 90, u = cl(Math.abs(x - 200) / W); A.push([x, 284 - q * (H + 30) - Math.sin(Math.PI * q) * 7 * (1 - u)]); } path(A); ink('214,184,140', 0.75, 1.1); } g.restore(); dome(); ink('226,196,150', 1, 2.2); for (let n = 0; n < 11; n++) { const u = n / 10, x = 200 - W + u * 2 * W, y = 267 + Math.sin(Math.PI * u) * 14; J.boulder(x, y + 3, 0.16, n); } }
      for (const [x, y, i] of [[40, 272, 20], [366, 274, 21], [-40, 280, 22], [450, 276, 23]]) thorn(x, y, 1.05, k, i); { const P = J.curve([96, 282], [150, 270], [190, 296], [262, 278]), A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push(P(q)); path(A); ink('150,96,64', 1, 2.6); seg(96, 282, 72, 286, WOOD, 1, 5); }
    },
    road({ s, now }) {
      // 夜里一条长路通到天边，天边一点亮；约书亚拄着杖慢慢走远，长老们站在路的这头送他
      const t = ramp(s, 0, 6.6); day(0.3); haze(206, 154, 180, 60, 1.1, '255,206,140'); J.far(156, 0.8); J.ground(158, '#24343a', 0.35); const P = J.curve([170, 300], [150, 244], [260, 214], [206, 160]), A = [], B = []; for (let q = 0; q <= 1.001; q += 0.04) { const [x, y] = P(q), w = lerp(30, 2.4, q ** 0.8); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#5c5254'); ink(MUD, 0.6, 1); const q = lerp(0.16, 0.8, t), [x, y] = P(q), k = lerp(1, 0.3, q); seg(x + 15 * k, y + 8 * k, x + 13 * k, y - 26 * k, '176,124,78', 1, 2.6 * k + 0.4); joshua(x, y - 8 * k, 9.6 * k, now); for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1; elder(170 + e * (54 + Math.floor(n / 2) * 15 + RND[n] * 8), 262 + RND[n + 20] * 20, 5); } J.oak(330, 214, 0.7, now); J.olive(66, 212, 0.9, now);
    },
    words({ s, now }) {
      // 一行撒下去的种子，一棵不落地全长起来：先是芽，再是穗，长老们站在田边看
      const t = cl(s / 5.6); day(0.5); above(200, 0.8, now); J.far(150, 0.8); J.ground(152, '#33413a', 0.4); for (let r = 0; r < 5; r++) { const y = 184 + r * 20, k = 0.62 + r * 0.13; seg(L, y + 2, R, y + 2, '108,84,66', 0.9, 4 * k); for (let n = 0; n < 100; n++) { const x = -390 + n * 12.4 + (r % 2) * 6 + RND[(n + r * 100) % 1200] * 4, v = ramp(t, cl((x + 100) / 900) * 0.6, cl((x + 100) / 900) * 0.6 + 0.34), h = (17 + RND[(n * 3 + r) % 1200] * 6) * k * v, sw = (Math.sin(now * 1.2 + n * 0.3 + r) * 1.6 + (RND[(n * 7 + r) % 1200] - 0.4) * 7) * v; ell(x, y, 2.2 * k, 1.6 * k); fill('rgba(255,222,150,0.95)'); if (v <= 0) continue; seg(x, y, x + sw, y - h, v > 0.7 ? '230,196,112' : '142,206,132', 1, 1.6 * k); if (v < 0.75) seg(x, y - h * 0.3, x - 4 * k, y - h * 0.8, '142,206,132', 0.95, 1.2 * k); else { const z = ramp(v, 0.75, 1), X = x + sw, Y = y - h; for (let m = 0; m < 4; m++) { ell(X + m * 0.9 * k, Y - m * 2.6 * k * z, 1.5 * k, 2 * k, 0.4); fill('rgba(246,208,120,1)'); } for (const e of [-1.5, 1.5, 4]) seg(X + 2.4 * k, Y - 8 * k * z, X + (2.4 + e) * k, Y - 14 * k * z, '246,220,150', 0.8, 0.7); } } } for (let n = 0; n < 9; n++) elder(52 + n * 34 + RND[n] * 9, 286 - RND[n + 9] * 5, 5); aged(20, 280, now, 7.6);
    },
    warn({ s, now }) {
      // 说的还是「要是」：同一片亮着灯的田和屋，从一边黑到另一边，麦子倒了，灯一盏盏灭，只剩空屋和风里的沙
      const t = ramp(s, 0.6, 6.4); day(0.44 - 0.28 * t); J.ridge(162, 44, { seed: 8, a: 0.8 }); J.ground(164, '#2f3f3a', 0.4); [[28, 196, 0.7], [134, 192, 0.66], [246, 194, 0.7], [352, 192, 0.66], [74, 244, 1], [214, 250, 1], [346, 246, 1], [-70, 226, 0.9], [470, 226, 0.9]].forEach(([x, y, k], n) => { const v = ramp(t, cl((x + 80) / 560) * 0.62, cl((x + 80) / 560) * 0.62 + 0.3); T.home(x, y - (n % 3) * 3, k * (0.62 + 0.24 * RND[n + 500]), { lit: 1 - v, stair: n % 3 ? 1 : 0 }); haze(x, y - 10, 60 * k, 30 * k, 0.9 * (1 - v)); for (let m = 0; m < 12; m++) { const X = x + 36 * k + m * 3.6 * k, l = lerp(0.05, 1.25, v) * (m % 2 ? 1 : 0.8), h = 19 * k; seg(X, y + 6, X + Math.sin(l) * h, y + 6 - Math.cos(l) * h, v > 0.5 ? '130,112,96' : '236,196,110', 0.95, 1.3); } light(x - 34 * k, y + 8, 4.4, LAMP, 1 - v); }); for (let n = 0; n < 26; n++) { const y = 176 + RND[n] * 110, x = ((RND[n + 40] * 900 + now * 60 * (0.6 + RND[n + 80])) % 1240) - 420; seg(x, y, x + 34, y - 2, '176,152,126', 0.5 * t, 1.1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
