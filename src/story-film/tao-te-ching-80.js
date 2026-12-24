// 《道德经》第 80 章的画面：山谷里几户人家的小国，灯一盏一盏亮起来；长满藤、住了鸟的汲水架，大家用罐子提水；走到险路口又回家的人；拴着的船里睡着鸭子，停着的车上歇着鸡；挂着长矛和皮甲的库房结了蜘蛛网；收一筐粮打一个结的绳子；一锅饭，几碗热汤；晾在竹竿上的衣服；熄了灯静静歇着的一家；围着火跳舞的人；隔着小河的两个村子，望得见，鸡叫狗叫都听得见；小树长成大树，路上长满了草，一个人就这样过完了一辈子。没有情节，只画经文说的关系。
// 和第 1 到 54 章同一套说法：百姓 = 蓝白光点；够了 = 一碗饭（第 44、46 章）；死了的光 = 只剩一圈（第 31 章）。
// 这一章自己的说法：不用的东西 = 上面长了藤、住了鸟、结了网；十个人、百个人的器具 = 当时的汲水架（桔槔，《庄子》写过）。
import { L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { INK } from './tao-te-ching-42.js';
import { gear } from './tao-te-ching-78.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '国家小，百姓少', set: 'vale', dur: 7, p: {} },
  { at: '顶得上十个、百个人功效', set: 'sweep', dur: 8, p: {} },
  { at: '让百姓看重生死', set: 'pass', dur: 8, p: {} },
  { at: '虽然有船有车', set: 'idle', dur: 7.5, p: {} },
  { at: '虽然有铠甲兵器', set: 'store', dur: 7.5, p: {} },
  { at: '回到用结绳', set: 'knots', dur: 8, p: {} },
  { at: '饭菜香甜', set: 'meal', dur: 7, p: {} },
  { at: '衣服漂亮', set: 'robes', dur: 7, p: {} },
  { at: '住得安稳', set: 'sleep', dur: 7, p: {} },
  { at: '喜欢自己的风俗', set: 'dance', dur: 7.5, p: {} },
  { at: '彼此望得见', set: 'near', dur: 6.5, p: { see: 1 } },
  { at: '鸡叫狗叫的声音', set: 'near', dur: 7, p: { see: 1, call: 1 } },
  { at: '一直到老死', set: 'near', dur: 8, p: { see: 1, age: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { see: 0, call: 0, age: 0 }]));
const { LEAF, FRESH, CLAY, WARM, STRAW, RED, HOT } = INK, WOOD = '#6a4f3e', HIDE = '#5f4236';
const HOMES = [[112, 214, 0.86], [156, 206, 0.74], [204, 210, 0.8], [250, 204, 0.72], [292, 214, 0.86], [178, 232, 0.94], [240, 234, 0.96]];
const PATHGRASS = (() => { const q = seeded(8011); return Array.from({ length: 70 }, () => [q(), q() - 0.5, 7 + q() * 9, q()]); })();
const RIDGE = [[L, 90], [-300, 60], [-200, 110], [-110, 66], [-30, 120], [40, 74], [90, 128], [150, 104], [200, 142], [256, 98], [310, 130], [366, 70], [430, 116], [520, 58], [620, 112], [720, 64], [R, 100]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, path, ring, seg, sky, dawn, moon, spokes, bale } = K;
  const { thatch } = taoFolk(K);
  const { haze, ground, tufts, man, shape, sides, house, bush, tree, fire, bird, sun, pot } = gear(K);
  /** 从 (x, y) 往上飘的热气或烟：高 h，摆 w */
  const steam = (x, y, h, w, now, a, lw = 1.8) => { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([x + Math.sin(u * 6 - now * 2 + x) * w * u, y - u * h]); path(pts); ink(LAMP, a, lw); };
  /** 公鸡，头朝右，脚在 y=0；open 张嘴叫 */
  const cock = (x, y, z, open = 0) => at(x, y, 0, () => { g.scale(z, z); const o = open; for (const d of [-3, 4]) { seg(d, -10, d, 0, STRAW, 1, 1.6); seg(d, 0, d + 5, 0, STRAW, 1, 1.4); } for (const [a, b, c, d] of [[-34, -34, -30, -14], [-32, -44, -36, -24], [-24, -50, -34, -36]]) { g.beginPath(); g.moveTo(-10, -20); g.bezierCurveTo(-16, -34, a, b, c - 4, d); ink('70,120,124', 1, 4); } g.beginPath(); g.moveTo(-14, -20); g.quadraticCurveTo(-6, -30, 6, -29); g.quadraticCurveTo(10, -44, 17, -48 - o * 3); g.quadraticCurveTo(25, -50 - o * 3, 25, -42 - o * 2); g.quadraticCurveTo(24, -28, 17, -16); g.quadraticCurveTo(8, -6, -4, -8); g.quadraticCurveTo(-14, -10, -14, -20); g.closePath(); fill('#9a5a3c'); ink(WARM, 1, 1.5); g.beginPath(); g.moveTo(8, -24); g.quadraticCurveTo(-2, -28, -11, -19); g.quadraticCurveTo(0, -11, 8, -24); fill('#5e3a34'); ink(WARM, 0.8, 1); path([[13, -48], [12, -55], [17, -52], [19, -58], [22, -52], [26, -54], [25, -47]].map(([a, b]) => [a, b - o * 3])); g.closePath(); fill(`rgb(${RED})`); shape([[25, -46 - o * 4], [34, -45 - o * 9], [25, -42 - o * 2]], '#e8c46c', WARM, 1, 0.8); if (o > 0.2) shape([[25, -42 - o * 2], [32, -38 - o], [24, -39 - o]], '#e8c46c', WARM, 1, 0.8); ell(23, -36 - o, 2.4, 4); fill(`rgb(${RED})`); });
  /** 狗，头朝左，脚在 y=0；lie 趴着睡 */
  const dog = (x, y, z, open = 0, lie = 0) => at(x, y, 0, () => { g.scale(z, z); const C = '#7d6248'; if (lie) { ell(4, -9, 24, 10); fill(C); ink(CLAY, 1, 1.5); ell(-19, -8, 10, 7); fill(C); ink(CLAY, 1, 1.4); shape([[-15, -14], [-11, -7], [-19, -9]], '#4d3a30', CLAY, 1, 1); g.beginPath(); g.moveTo(26, -8); g.quadraticCurveTo(34, 0, 14, 0); ink(CLAY, 1, 3.4); return; } for (const d of [-14, -9, 11, 16]) seg(d, -16, d, 0, '125,98,72', 1, 4); g.beginPath(); g.moveTo(17, -27); g.bezierCurveTo(26, -32, 28, -42, 18, -43); ink('125,98,72', 1, 4); g.beginPath(); g.moveTo(-17, -29); g.lineTo(16, -29); g.quadraticCurveTo(22, -20, 15, -13); g.quadraticCurveTo(0, -17, -13, -12); g.quadraticCurveTo(-21, -18, -17, -29); g.closePath(); fill(C); ink(CLAY, 1, 1.4); at(-19, -32, 0.34 * open, () => { shape([[8, 6], [4, -9], [1, -16], [-3, -9], [-18, -4 - open * 2], [-18, 0], [-6, 5]], C, CLAY, 1, 1.4); if (open > 0.2) shape([[-6, 5], [-15, 7], [-5, 9]], C, CLAY, 1, 1.2); ell(-5, -4, 1.2, 1.2); fill('#1a1420'); }); });
  const duck = (x, y, z, f = 1) => at(x, y, 0, () => { g.scale(z * f, z); g.beginPath(); g.moveTo(-15, -6); g.quadraticCurveTo(-8, -12, 4, -9); g.quadraticCurveTo(4, -20, 11, -20); g.quadraticCurveTo(18, -19, 15, -11); g.quadraticCurveTo(14, 1, -2, 1); g.quadraticCurveTo(-12, 0, -15, -6); g.closePath(); fill('#8f9fc2'); ink(LAMP, 1, 1.4); shape([[16, -17], [23, -14], [16, -13]], '#e8c46c', WARM, 1, 0.8); g.beginPath(); g.moveTo(-9, -5); g.quadraticCurveTo(-1, -9, 5, -4); ink(PALE, 1, 1.1); });
  /** 藤：沿着 pts 长出来，k 长到几成 */
  const vine = (pts, k) => { const N = pts.length - 1, u = k * N, some = []; for (let t = 0; t <= u + 0.001; t += 0.1) { const i = Math.min(N - 1, Math.floor(t)), f = t - i; some.push([lerp(pts[i][0], pts[i + 1][0], f) + Math.sin(t * 5) * 2, lerp(pts[i][1], pts[i + 1][1], f)]); } if (some.length < 2) return; path(some); ink(LEAF, 1, 1.7); some.forEach(([x, y], n) => { if (n % 4 !== 2) return; const e = n % 8 === 2 ? 1 : -1; ell(x + e * 5, y - 1, 5, 3, e * 0.6); fill('#3f7f6a'); ink(FRESH, 0.9, 0.9); }); };
  /** 剖开来看的大屋子：左右墙在 x±w，墙脚 y，墙高 h */
  const hall = (x, y, w, h) => { shape([[x - w, y], [x - w, y - h], [x + w, y - h], [x + w, y]], '#2a283a', PALE, 1, 1.8); thatch(x - w - 22, x + w + 22, x - w + 22, x + w - 22, y - h + 5, y - h - 42); };
  const chirp = (x, y, rot, now, a, c) => { for (let n = 0; n < 4; n++) { const u = (now * 0.5 + n / 4) % 1; g.beginPath(); g.arc(x, y, 10 + u * 120, rot - 0.3, rot + 0.3); ink(c, a * Math.sin(Math.PI * u), 2.2); } };
  return {
    // 大山中间，矮矮一圈土墙，数得过来的几户人家
    vale: ({ s, half }) => {
      sky(); moon(322, 38, ramp(s, 1, 4)); path([...RIDGE, [R, 240], [L, 240]]); g.closePath(); fill('#1b2850'); path(RIDGE); ink(LAMP, 0.9, 1.6); RIDGE.forEach(([x, y], n) => { if (n % 2) for (let m = 0; m < 4; m++) seg(x + 4 + m * 7, y + 8 + m * 9, x - 4 + m * 9, y + 30 + m * 9, PALE, 0.35, 1); });
      ground(186); tufts(270, 294, half); for (const x of [-60, -150, -280, 450, 540, 680]) bush(x, 214, 1.2); bush(48, 206, 0.8); bush(356, 206, 0.8);
      // 一圈夯土矮墙：后面的先画，前面的盖在房子前
      const wall = (a, b, h) => { const P = (o, y) => Array.from({ length: 21 }, (_, n) => { const t = lerp(a, b, n / 20); return [200 + Math.cos(t) * (156 + o), 222 + Math.sin(t) * (52 + o * 0.4) + y]; }); shape([...P(0, 0), ...P(-3, -h).reverse()], '#5a4634', CLAY, 1, 1.4); path(P(-1.5, -h / 2)); ink(CLAY, 0.4, 0.9); }; wall(Math.PI + 0.06, TAU - 0.06, 7);
      HOMES.forEach(([x, y, z], n) => { const on = ramp(s, 0.5 + n * 0.62, 1.2 + n * 0.62); haze(x, y - 10, 34 * z, 0.75 * on); house(x, y, z, on); if (on > 0.02) man(x + 24 * z, y + 5, 4.2, on); });
      wall(0.06, Math.PI / 2 - 0.1, 13); wall(Math.PI / 2 + 0.1, Math.PI - 0.06, 13); for (const x of [183, 217]) shape([[x - 5, 276], [x - 4, 252], [x + 4, 252], [x + 5, 276]], '#6d5540', CLAY, 1, 1.4); seg(178, 253, 222, 253, CLAY, 1, 4);
    },
    // 一架省力的汲水架闲着：藤爬上去，鸟在上面做了窝；人还是用罐子提水
    sweep: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.9); ground(206); tufts(256, 294, half); sides(212, 1.1); const k = ramp(s, 0.4, 6);
      ell(98, 250, 44, 12); fill('#0a1124'); ink(LAMP, 1, 2); ell(98, 254, 33, 7); fill('#3f6fb4'); for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU; ell(98 + Math.cos(a) * 48, 251 + Math.sin(a) * 14, 8, 5); fill('#33406c'); ink(PALE, 1, 1.1); }
      seg(196, 252, 199, 118, CLAY, 1, 9); seg(199, 122, 186, 98, CLAY, 1, 5); seg(199, 122, 214, 98, CLAY, 1, 5); const T = -0.32; at(200, 112, -T, () => { seg(-112, 0, 86, 0, CLAY, 1, 6); shape([[72, 3], [98, 2], [104, 20], [90, 32], [70, 26]], '#3a4770', LAMP, 1, 1.6); for (const d of [78, 90]) seg(d, -4, d, 28, STRAW, 1, 2); });
      const ex = 200 - 112 * Math.cos(T), ey = 112 + 112 * Math.sin(T); seg(ex, ey, ex, 178, STRAW, 1, 1.8); shape([[ex - 11, 178], [ex + 11, 178], [ex + 8, 200], [ex - 8, 200]], WOOD, CLAY, 1, 1.5);
      vine([[186, 254], [206, 226], [190, 196], [207, 168], [193, 140], [201, 112], [170, 102], [140, 92], [104, 80]], k); vine([[210, 254], [192, 220], [207, 186], [195, 156], [208, 122], [236, 124], [262, 133]], ramp(s, 1.4, 7));
      const nest = ramp(s, 3, 4.6); if (nest > 0.02) { g.beginPath(); g.moveTo(199 - 17 * nest, 97); g.quadraticCurveTo(200, 97 + 17 * nest, 201 + 17 * nest, 97); g.closePath(); if (s > 5.75) at(201, 96, 0, () => { g.beginPath(); g.moveTo(-14, -4); g.quadraticCurveTo(-13, -13, -6, -12); g.quadraticCurveTo(-1, -9, 8, -6); g.lineTo(18, -9); g.quadraticCurveTo(12, 4, -4, 3); g.closePath(); fill('#46568a'); ink(LAMP, 1, 1.4); shape([[-13, -9], [-19, -7], [-13, -6]], '#e8c46c', WARM, 1, 0.8); }); g.beginPath(); g.moveTo(199 - 17 * nest, 97); g.quadraticCurveTo(200, 97 + 17 * nest, 201 + 17 * nest, 97); g.closePath(); fill('#5b482f'); ink(STRAW, 1, 1.6); for (const d of [-9, -2, 6]) seg(200 + d - 6, 99, 200 + d + 7, 103, STRAW, 0.8 * nest, 1); } const f = ramp(s, 4, 5.8); if (s > 4 && f < 0.99) bird(lerp(330, 202, f), lerp(20, 86, f), 0.6, now * 11, -1);
      for (const n of [0, 1]) { const x = lerp(152 + n * 40, 300 + n * 44, ramp(s, 0.4 + n, 7 + n * 0.4)), y = 262 + n * 8; man(x, y, 7); pot(x + 17, y + 9, 24, 0); }
    },
    // 前面是险路，后面是家：他看了看，转身回家
    pass: ({ s, half }) => {
      sky(); moon(60, 38, 1); hills(196, L, R, 0.9); ground(226); tufts(262, 294, half);
      shape([[232, 300], [240, 236], [262, 214], [258, 168], [282, 142], [278, 92], [306, 62], [330, 78], [342, 30], [384, 8], [430, 40], [500, -6], [600, 40], [R, -10], [R, 300]], '#26335a', LAMP, 1, 1.8); for (let n = 0; n < 26; n++) { const x = 296 + ((n * 41) % 500), y = 80 + ((n * 53) % 150); seg(x, y, x - 8, y + 26, PALE, 0.35, 1); }
      const W = [[230, 240], [274, 222], [270, 196], [304, 176], [292, 144], [326, 122], [318, 92], [356, 66], [372, 24]]; path(W); ink('14,22,46', 1, 10); path(W); ink('176,150,130', 1, 4.5); for (const [x, y] of [[292, 208], [316, 148], [338, 100]]) shape([[x, y], [x + 10, y - 9], [x + 19, y - 2], [x + 15, y + 8], [x + 3, y + 8]], '#33406c', LAMP, 1, 1.2);
      for (let n = 0; n < 4; n++) { const t = cl((s - 1.5 - n * 0.5) / 1.5); if (t <= 0) continue; at(lerp(326, 262 + n * 14, t), lerp(88, 238 + (n % 2) * 7, t * t), t * 7, () => shape([[-12, 0], [-4, -11], [10, -7], [10, 8], [-7, 9]], '#4a5b8c', LAMP, 1, 1.3)); }
      for (const x of [-90, -210, -330]) bush(x, 230, 1.2); house(66, 232, 1.5, 1); haze(66, 210, 70, 0.4 + 0.4 * ramp(s, 5, 7.6)); man(108, 238, 5); man(98, 248, 4); const out = ramp(s, 0.2, 2), back = ramp(s, 3.4, 7), x = lerp(lerp(136, 216, out), 128, back), y = 238; for (let q = 128; q < Math.max(x, s > 2 ? 210 : 0); q += 12) { ell(q, 254, 3, 1.7); fill('rgba(150,170,214,0.6)'); } bale(x - 1, y - 7, 17, 13, 1); man(x, y, 7);
    },
    // 船拴在岸边，鸭子在里面打盹；车停在树下，鸡在上面做窝
    idle: ({ s, now, half }) => {
      sky(); hills(182, L, R, 0.9); ground(182); const k = ramp(s, 0.4, 6.6); for (const x of [-70, -190, -320]) house(x, 200, 1.1, 1); tree(40, 214, 1.25, now); tufts(200, 236, half, 0.4);
      const shore = [[R, 214], [226, 214], [204, 232], [196, 262], [204, 400]]; path([...shore, [R, 400]]); g.closePath(); fill('#2b5290'); path(shore); ink(LAMP, 1, 1.6); for (let n = 0; n < 28; n++) { const x = 230 + ((n * 67 + now * 6) % 580); seg(x, 224 + (n % 6) * 12, x + 20, 224 + (n % 6) * 12, LAMP, 0.45, 1.1); }
      // 车
      for (const d of [0, 9]) seg(140, 210 + d, 192, 240 + d, CLAY, 1, 3.4); spokes(116, 220, 24, 0.5, '150,116,96', 1); shape([[62, 200], [146, 200], [140, 218], [68, 218]], WOOD, CLAY, 1, 1.8); for (const x of [66, 84, 104, 124, 142]) seg(x, 200, x, 184, CLAY, 1, 2.2); seg(63, 184, 145, 184, CLAY, 1, 2.6); spokes(98, 228, 26, 0.3, STRAW, 1); vine([[84, 258], [78, 236], [92, 214], [108, 228], [124, 210], [116, 192], [138, 182]], k);
      const hop = ramp(s, 1, 2.2); cock(lerp(24, 98, hop), lerp(256, 184, hop) - Math.sin(Math.PI * hop) * 30, 0.78); for (let n = 0; n < 3; n++) { const t = ramp(s, 2.2 + n * 0.4, 3.8 + n * 0.4), x = lerp(6 - n * 10, 24 + n * 15, t); ell(x, 266, 5, 4.2); fill('#e8cf8a'); ell(x + 4, 261, 3, 3); fill('#e8cf8a'); }
      // 船
      const by = 238 + Math.sin(now * 1.3) * 1.5; seg(214, 206, 214, 236, CLAY, 1, 5); g.beginPath(); g.moveTo(214, 214); g.quadraticCurveTo(228, 236, 246, by - 6); ink(STRAW, 1, 1.8); for (const [n, x] of [276, 310, 342].entries()) { const t = ramp(s, 1.4 + n * 0.9, 3.6 + n * 0.9), u = ramp(t, 0.7, 1); duck(lerp(420 + n * 20, x, t), lerp(262, by - 1, u) - Math.sin(Math.PI * u) * 18, 1, -1); }
      g.beginPath(); g.moveTo(238, by - 8); g.quadraticCurveTo(252, by + 17, 272, by + 18); g.lineTo(346, by + 18); g.quadraticCurveTo(366, by + 16, 380, by - 9); g.quadraticCurveTo(310, by + 3, 238, by - 8); g.closePath(); fill(WOOD); ink(CLAY, 1, 1.8); g.beginPath(); g.moveTo(250, by + 6); g.quadraticCurveTo(310, by + 14, 368, by + 5); ink(CLAY, 0.6, 1);
    },
    // 库房里的长矛和皮甲，没有人来拿；蜘蛛在中间结了一张网
    store: ({ s, half }) => {
      sky(); hills(222, L, R, 0.8); ground(222); tufts(262, 294, half); sides(230, 1.2); hall(200, 250, 158, 168); haze(200, 180, 150, 0.22, WARM);
      for (let n = 0; n < 5; n++) { const x = 66 + n * 19; seg(x, 246, x + 7, 118, '150,116,96', 1, 3); shape([[x + 2.4, 118], [x + 8, 98], [x + 12, 118]], '#7fa392', LEAF, 1, 1.3); } seg(54, 176, 158, 176, CLAY, 1, 4);
      // 皮甲搭在横木上
      seg(296, 246, 296, 130, CLAY, 1, 5); seg(256, 134, 336, 134, CLAY, 1, 5); for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const w = 13.6 - r * 0.3, x = 296 + (c - 2) * w, y = 140 + r * 15; shape([[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 1, y + 16], [x - w / 2 + 1, y + 16]], HIDE, '190,140,110', 1, 1.2); ell(x, y + 4, 1, 1); fill(`rgb(${STRAW})`); } for (const e of [-1, 1]) shape([[296 + e * 14, 128], [296 + e * 32, 130], [296 + e * 34, 142], [296 + e * 12, 142]], HIDE, '190,140,110', 1, 1.2);
      // 蜘蛛网
      const [cx, cy] = [208, 132], S = [[-72, -46], [-20, -48], [44, -48], [66, -4], [54, 30], [4, 52], [-46, 46], [-78, 2]]; S.forEach(([dx, dy], n) => { const t = ramp(s, 0.3 + n * 0.25, 0.9 + n * 0.25); seg(cx, cy, cx + dx * t, cy + dy * t, LAMP, 0.9, 1); });
      const turn = 48 * ramp(s, 1.8, 6.8); let last = [cx, cy]; for (let n = 0; n <= turn; n++) { const [dx, dy] = S[n % 8], r = 0.12 + n * 0.0165, q = [cx + dx * r, cy + dy * r]; if (n) { g.beginPath(); g.moveTo(...last); g.quadraticCurveTo(lerp((last[0] + q[0]) / 2, cx, 0.06), lerp((last[1] + q[1]) / 2, cy, 0.06), ...q); ink(LAMP, 0.85, 0.9); } last = q; }
      for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(...last); g.quadraticCurveTo(last[0] + e * 8, last[1] - 8 + n * 4, last[0] + e * 10, last[1] - 3 + n * 4); ink('240,224,196', 1, 1); } ell(last[0], last[1], 3.6, 4.6); fill('#c79a6a');
    },
    // 收一筐粮，绳子上打一个结
    knots: ({ s, now, half }) => {
      sky(); hills(212, L, R, 0.9); ground(212); tufts(258, 294, half); sides(218, 1.1); seg(24, 250, 40, 60, '150,116,96', 1, 12); g.beginPath(); g.moveTo(36, 78); g.quadraticCurveTo(110, 52, 236, 60); ink('150,116,96', 1, 7); for (const [x, y, t] of [[96, 52, 0.4], [140, 48, -0.4], [186, 50, 0.5], [230, 52, -0.2], [250, 62, 0.5], [60, 56, -0.7], [30, 48, 0.3], [14, 62, 0.8], [118, 66, 1], [208, 68, 1.1]]) { ell(x, y, 12, 6.4, t); fill('#2f6a5a'); ink(LEAF, 1, 1.2); }
      const X = 168, wob = Math.sin(now * 1.2) * 1.5; for (const [c, w] of [['120,92,56', 8], [STRAW, 5]]) { g.beginPath(); g.moveTo(X, 58); g.quadraticCurveTo(X + wob, 140, X + wob, 226); ink(c, 1, w); } for (let y = 66; y < 224; y += 7) seg(X - 2.6 + wob * 0.6, y + 3, X + 2.6 + wob * 0.6, y - 1, '120,92,56', 0.9, 1.1); for (const d of [-4, 0, 4]) seg(X + wob, 226, X + wob + d, 238, STRAW, 1, 1.6);
      for (let n = 0; n < 3; n++) { const k = ramp(s, 1.4 + n * 1.9, 2.2 + n * 1.9); if (k > 0.02) { haze(X + wob * 0.7, 100 + n * 40, 32, 0.7 * k); at(X + wob * 0.7, 100 + n * 40, 0, () => { g.scale(k, k); for (const y of [-7, 0, 7]) { ell(0, y, 11 - Math.abs(y) * 0.35, 4.6, -0.42); fill('#c49a58'); ink('90,64,38', 1, 1.6); } for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 8, -5); g.quadraticCurveTo(e * 14, 0, e * 8, 6); ink(WARM, 1, 2); } }); }
        const t = ramp(s, 0.1 + n * 1.9, 1.4 + n * 1.9), x = lerp(450, 250 + n * 48, t), y = 252; if (t <= 0) continue; g.beginPath(); g.moveTo(x - 18, y - 22); g.quadraticCurveTo(x, y - 46, x + 18, y - 22); g.closePath(); fill('#e0b665'); ink(WARM, 1, 1.3); g.beginPath(); g.moveTo(x - 21, y - 23); g.quadraticCurveTo(x - 18, y + 3, x, y + 3); g.quadraticCurveTo(x + 18, y + 3, x + 21, y - 23); g.closePath(); fill('#5b482f'); ink(STRAW, 1, 1.5); for (const q of [-15, -7]) seg(x - 18, y + q, x + 18, y + q, STRAW, 0.6, 1); }
      man(X - 27, lerp(lerp(100, 140, ramp(s, 2.4, 3.2)), 180, ramp(s, 4.3, 5.1)), 7.5);
    },
    // 一锅热饭，围坐着的一家
    meal: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.9); ground(196); tufts(262, 294, half); house(40, 210, 1.5, 1); sides(202, 1.1); ell(200, 246, 134, 26); fill('#5b482f'); ink(STRAW, 1, 1.6); for (const q of [0.86, 0.72]) { ell(200, 246, 134 * q, 26 * q); ink(STRAW, 0.4, 0.9); }
      haze(200, 220, 100, 0.45, WARM); // 三只空脚的陶锅（鬲）
      for (const d of [-20, 0, 20]) { g.beginPath(); g.moveTo(200 + d - 11, 222); g.quadraticCurveTo(200 + d * 1.2, 256, 200 + d + 11, 222); g.closePath(); fill('#7a5644'); ink(CLAY, 1, 1.6); } g.beginPath(); g.moveTo(170, 186); g.bezierCurveTo(156, 204, 160, 230, 178, 230); g.lineTo(222, 230); g.bezierCurveTo(240, 230, 244, 204, 230, 186); g.closePath(); fill('#7a5644'); ink(CLAY, 1, 1.8); ell(200, 186, 31, 7); fill('#e0c58a'); ink(WARM, 1, 1.6); for (let n = 0; n < 9; n++) { ell(180 + n * 5, 185 + (n % 3) * 2, 2.4, 1.5); fill('#fff0c8'); }
      for (let n = 0; n < 4; n++) steam(180 + n * 13, 176, 92, 7, now, 0.6, 2);
      [[96, 240], [132, 262], [268, 262], [304, 240]].forEach(([x, y], n) => { const t = ramp(s, 0.4 + n * 1.1, 1.6 + n * 1.1), bx = lerp(200, x + (x < 200 ? 18 : -18), t), by = lerp(196, y - 2, t) - Math.sin(Math.PI * t) * 30; haze(x, y, 26, 0.6 * ramp(t, 0.8, 1), WARM); man(x, y, n % 3 ? 6 : 7.5, 0.7 + 0.3 * t); if (t > 0.01) { for (const m of [-3, 3]) steam(bx + m, by - 10, 20, 3, now, 0.6 * t, 1.2); ell(bx, by - 6, 11, 4); fill('#f0ddb0'); g.beginPath(); g.moveTo(bx - 11, by - 6); g.quadraticCurveTo(bx - 8, by + 5, bx, by + 5); g.quadraticCurveTo(bx + 8, by + 5, bx + 11, by - 6); g.quadraticCurveTo(bx, by - 1, bx - 11, by - 6); g.closePath(); fill('#7a5644'); ink(CLAY, 1, 1.4); } });
    },
    // 自己织、自己染的衣服，一件一件晾出来
    robes: ({ s, now, half }) => {
      sky(0.4); dawn(0.5); hills(206, L, R, 0.9); ground(206); tufts(256, 294, half); sides(212, 1.1); for (const x of [18, 382]) { seg(x, 250, x, 84, FRESH, 0.8, 5); for (const e of [-1, 1]) seg(x, 92, x + e * 8, 78, FRESH, 0.8, 3); } seg(4, 90, 396, 90, FRESH, 1, 5);
      const robe = (x, c, line, trim, t, kind) => { if (t <= 0.01) return; const w = Math.sin(now * 1.1 + x) * 3; g.save(); g.beginPath(); g.rect(x - 70, 78, 140, 6 + 160 * t); g.clip();
        g.beginPath(); g.moveTo(x - 52, 94); g.lineTo(x + 52, 94); g.quadraticCurveTo(x + 57 + w * 0.4, 124, x + 50 + w * 0.6, 160); g.quadraticCurveTo(x + 30, 160, x + 22, 128); g.quadraticCurveTo(x + 24, 180, x + 25 + w, 238); g.lineTo(x - 25 + w, 238); g.quadraticCurveTo(x - 24, 180, x - 22, 126); g.quadraticCurveTo(x - 30, 160, x - 50 + w * 0.6, 160); g.quadraticCurveTo(x - 57 + w * 0.4, 124, x - 52, 94); g.closePath(); fill(c); ink(line, 1, 1.8); // 宽袖长袍
        path([[x - 24 + w, 235], [x + 24 + w, 235]]); ink(trim, 1, 5); for (const e of [-1, 1]) seg(x + e * 52, 97, x + e * 50 + w * 0.5, 157, trim, 1, 4.4); seg(x - 11, 95, x + 1, 116, trim, 1, 4.6); seg(x + 12, 95, x - 15, 140, trim, 1, 4.6); seg(x - 21, 142, x + 21, 142, trim, 1, 5); // 交领，束带
        for (let r = 0; r < 2; r++) for (let q = -1; q <= 1; q++) { const X = x + q * 15 + r * 7 - 3 + w * 0.8, Y = 206 + r * 13; if (kind === 0) shape([[X, Y - 4], [X + 4, Y], [X, Y + 4], [X - 4, Y]], 'rgba(0,0,0,0)', trim, 0.9, 1.2); else if (kind === 1) { path([[X - 5, Y + 2], [X, Y - 3], [X + 5, Y + 2]]); ink(trim, 0.9, 1.3); } else { ell(X, Y, 2, 2); fill(`rgba(${trim},0.95)`); } } g.restore(); };
      robe(80, '#2f4f86', LAMP, '214,226,250', ramp(s, 0.1, 1.6), 0); robe(200, '#7d3f3a', '240,180,150', WARM, ramp(s, 1.8, 3.6), 1); robe(320, '#4e6a48', '200,226,170', STRAW, ramp(s, 3.6, 5.2), 2);
      for (const [x, y, d] of [[112, 256, 1], [222, 262, 2.6], [286, 256, 4.2], [252, 270, 4.6]]) { const k = ramp(s, d, d + 1.2); haze(x, y, 24, 0.5 * k, WARM); man(x, y - Math.abs(Math.sin(now * 3 + x)) * 4 * k, 6.5, 0.6 + 0.4 * k); }
    },
    // 灯灭了，席子铺平，被子叠好，一家人静静歇在灯边，狗也睡着了
    sleep: ({ s, now, half }) => {
      const off = ramp(s, 1.6, 3.4), u = ramp(s, 0, 6.8), b = 0.5 + 0.5 * Math.sin(now * 1.2); sky(); moon(lerp(40, 360, u), 48 - 12 * Math.sin(Math.PI * u), 1); hills(216, L, R, 0.9); ground(216); tufts(262, 294, half); sides(224, 1.15); hall(190, 250, 118, 116); haze(262, 190, 90, 0.7 * (1 - off), WARM);
      seg(262, 248, 262, 212, CLAY, 1, 3.4); seg(252, 248, 272, 248, CLAY, 1, 3); g.beginPath(); g.moveTo(248, 206); g.quadraticCurveTo(262, 220, 276, 206); g.closePath(); fill('#6b5240'); ink(CLAY, 1, 1.5); if (off < 0.98) fire(262, 206, 20 * (1 - off) + 1, now); else steam(262, 202, 26, 3, now, 0.4 * (1 - ramp(s, 5, 6.6)), 1.2);
      g.beginPath(); g.rect(82, 243, 156, 6); fill('#6a5636'); ink(STRAW, 1, 1.4); for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect(112 - 44 / 2 + m * 1.5, 243 - 7 - m * 7, 44 - m * 3, 7, 3); fill('#3a5284'); ink(LAMP, 0.95, 1.2); } for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect(162 - 44 / 2 + m * 1.5, 243 - 7 - m * 7, 44 - m * 3, 7, 3); fill('#3a5284'); ink(LAMP, 0.95, 1.2); } man(214, 232 - b, 7, 0.85); man(236, 238, 4.6, 0.85); man(290, 234 - b, 7, 0.85);
      dog(346, 262, 1, 0, 1); for (let n = 0; n < 3; n++) { const t = (now * 0.25 + n / 3) % 1; ring(320 - t * 10, 246 - t * 28, 1.5 + t * 3, LAMP, 0.5 * Math.sin(Math.PI * t), 1); }
    },
    // 过节的晚上，围着火，踩着鼓点转圈
    dance: ({ s, now, half }) => {
      sky(); hills(190, L, R, 0.9); ground(190); sides(196, 1.1); for (const x of [40, 360]) house(x, 200, 0.95, 1); tufts(270, 294, half); haze(200, 214, 150, 0.55, HOT, 1.2);
      const N = 9, list = Array.from({ length: N }, (_, n) => { const a = (n / N) * TAU + s * 0.55 + 0.2; return [200 + Math.cos(a) * 104, 232 + Math.sin(a) * 28, Math.sin(a), n]; }).sort((a, b) => a[2] - b[2]), dot = ([x, y, d, n]) => { const w = Math.sin(now * 4 + n), j = Math.abs(w) * 9; const k = ramp(s, n * 0.5 - 0.6, n * 0.5 + 0.5); if (k < 0.02) return; y += 30 * (1 - k); man(x, y - j, 6.4 + d * 1.2, k); for (let m = 1; m < 9; m++) { const a = (n / N) * TAU + s * 0.55 + 0.2 - m * 0.055, q = Math.abs(Math.sin(now * 4 + n - m * 0.3)) * 9; ell(200 + Math.cos(a) * 104, 232 + Math.sin(a) * 28 - q, 3 - m * 0.26, 3 - m * 0.26); fill(`rgba(${n % 2 ? '240,170,140' : '160,200,250'},${k * (0.85 - m * 0.09)})`); } };
      list.filter((p) => p[2] < 0).forEach(dot); for (const [a, b] of [[-24, 20], [22, -18], [-6, 28]]) seg(200 + a, 244, 200 + b, 236, CLAY, 1, 6); for (const [x, h, o] of [[-14, 46, 0], [14, 50, 2], [0, 72, 1]]) fire(200 + x, 242, h * ramp(s, -1, 1.2), now + o); list.filter((p) => p[2] >= 0).forEach(dot);
      // 土鼓：陶的鼓身，蒙着皮
      for (const [x, e] of [[62, 1], [338, -1]]) { const hit = Math.max(0, Math.sin(now * 8 + (e > 0 ? 0 : 1.6))); shape([[x - 17, 262], [x - 22, 280], [x + 22, 280], [x + 17, 262]], '#7a5644', CLAY, 1, 1.6); ell(x, 262, 18, 5.4); fill('#d9bf92'); ink(WARM, 1, 1.4); man(x - e * 26, 252, 7); seg(x - e * 21, 250, x - e * 3, 258 - (1 - hit) * 12, CLAY, 1, 2.8); for (let n = 0; n < 2; n++) { const u = (now * 1.25 + n / 2) % 1; g.beginPath(); g.arc(x, 256, 8 + u * 28, -Math.PI * 0.72, -Math.PI * 0.28); ink(STRAW, 0.9 * (1 - u), 1.6); } }
    },
    // 隔着一条小河的两个村子
    near: ({ s, now, p, half, B }) => {
      const A = B.p.age, day = A && s < 6 ? Math.sin(s * TAU * 0.25) ** 2 : 0, age = A ? ramp(s, 0.4, 6.4) : 0, call = p.call * (1 - age); sky(1 - 0.6 * day); dawn(0.75 * day); if (!A || s >= 6) moon(200, 38, A ? ramp(s, 6, 6.8) : 1); else { const t = (s * 0.5) % 1; sun(20 + t * 360, 96 - Math.sin(Math.PI * t) * 62, 13, Math.min(1, day * 1.4)); }
      hills(168, L, R, 0.9); ground(168); for (const e of [-1, 1]) for (const [d, y, z] of [[166, 192, 0.86], [128, 184, 0.7], [152, 226, 1.1], [240, 206, 1], [330, 196, 1.1], [440, 210, 1.2], [560, 200, 1]]) { const x = 200 + e * d, on = d < 200 ? ramp(p.see, d / 400, 0.5 + d / 400) : 1; haze(x, y - 8, 30 * z, 0.5 * on); house(x, y, z, on); if (d < 160) steam(x + 10 * z, y - 47 * z, 44 * on, 5, now, 0.6 * on); }
      { const l = [], r = []; for (let y = 168; y <= 304; y += 8) { const u = (y - 168) / 136, x = 200 + Math.sin(u * 4) * 10, w = 9 + 22 * u; l.push([x - w, y]); r.unshift([x + w, y]); } path([...l, ...r]); g.closePath(); fill('#2f5fa6'); path(l); ink(LAMP, 1, 1.5); path(r); ink(LAMP, 1, 1.5); for (let n = 0; n < 12; n++) { const u = (n / 12 + now * 0.05) % 1, x = 200 + Math.sin(u * 4) * 10; seg(x - 5 - 8 * u, 168 + u * 134, x + 3 + 8 * u, 168 + u * 134, LAMP, 0.6, 1.2); } }
      // 通到河边、又没有人走的小路
      for (const e of [-1, 1]) { shape([[200 + e * 122, 230], [200 + e * 30, 242], [200 + e * 32, 252], [200 + e * 126, 242]], '#4a4048', CLAY, 0.6, 1); for (const [u, v, h, o] of PATHGRASS) { const k = cl(age * 2.2 - o); if (k <= 0) continue; const x = 200 + e * lerp(34, 126, u), y = lerp(248, 237, u) + v * 9 + 3; for (const d of [-0.4, 0, 0.4]) seg(x, y, x + d * h * k, y - h * k, FRESH, 0.95, 1.4); } }
      // 一辈子：小树长成大树，树下的人老了
      tree(66, 266, lerp(0.16, 1.12, age), now); const gone = A ? ramp(s, 5.8, 7.4) : 0, X = 100; if (gone < 1) man(X, 268, 7, 1 - gone); if (gone > 0) { haze(X, 268, 26, 0.35 * gone, LAMP); ring(X, 268, 8.5, LAMP, gone, 2.2); }; if (age > 0.4) seg(X + 11, 256, X + 13, 278, CLAY, ramp(age, 0.4, 0.6) * (1 - gone), 2.4); if (age > 0.3) for (const [x, d] of [[128, 0], [144, 1.4]]) man(x + Math.sin(now * 1.5 + d) * 4, 272 - Math.abs(Math.sin(now * 4 + d)) * 5, 4.6, ramp(age, 0.3, 0.6));
      man(300, 266, 6.4); man(318, 272, 5);
      const c1 = call * Math.max(0, Math.sin(now * 2)), c2 = call * Math.max(0, -Math.sin(now * 2)); if (age < 0.3) cock(48, 175, 0.72, c1); if (call > 0.02) chirp(76, 142, 0.12, now, call, WARM); dog(336, 252, 1, c2); if (call > 0.02) chirp(312, 214, Math.PI + 0.1, now + 0.4, call, CLAY);
      // 鸡叫从左岸高处过河，狗叫从右岸低处过河，两边都听见
      if (call > 0.02) for (const [x0, x1, y0, y1, h, c] of [[82, 340, 138, 150, 58, WARM], [304, 108, 214, 262, -26, CLAY]]) { const k = call * ramp(s, 0.4, 4.6); for (let n = 0; n < 40; n++) { const u = (n / 40 + now * 0.05) % 1; if (u > k) continue; ell(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(Math.PI * u) * h, 2.3, 2.3); fill(`rgba(${c},${0.95 * Math.min(1, u * 8, (1 - u) * 8)})`); } haze(x1, y1, 34, 0.8 * ramp(k, 0.8, 1), c); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
