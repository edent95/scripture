// 《约书亚记》第 18 章故事版的画面：示罗立起会幕，七个支派还没有地；二十一个人走遍那地写下来，在帐幕门口抽签；便雅悯的边界绕一圈。
// 光的颜色照 joshua-1.js；七个支派各用自己的颜色（SEVEN）。整片地、示罗、陶罐都从 joshua-17.js 的 landProps(K) 拿。
// trails(K)：边界和路用的 line(P, t) 贴地的金线、poly(pts) 折线。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { STONE, TRIBE } from './legacy/joshua-1.js';
import { VIEWS, landProps } from './legacy/joshua-17.js';

const RND = (() => { const r = seeded(1818); return Array.from({ length: 900 }, () => r()); })();
/** 还没有地的七个支派，照抽签的次序 */
export const SEVEN = ['benjamin', 'simeon', 'zebulun', 'issachar', 'asher', 'naphtali', 'dan'];
const S7 = SEVEN.map((n) => TRIBE[n]), BEN = '214,240,250';
export const trails = ({ path, ink }) => ({
  line: (P, t, w = 2.4, c = GOLD) => { const A = []; for (let q = 0; q <= t + 0.0001; q += 0.02) A.push(P(q)); if (A.length < 2) return; path(A); ink(c, 0.28, w * 6); path(A); ink(c, 1, w); },
  poly: (pts) => (q) => { const n = cl(q) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(n)), k = n - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; },
});
export const BEATS = [
  { at: '在那里立起了会幕', set: 'yard', dur: 7, p: {} },
  { at: '还有七个支派没有分到地', set: 'seven', dur: 7, p: {} },
  { at: '你们还要松懈到几时', set: 'slack', dur: 7, p: {} },
  { at: '每个支派要选出三个人来', set: 'three', dur: 6.5, p: {} },
  { at: '犹大支派留在南边', set: 'stay', dur: 7, p: {} },
  { at: '利未人（专管会幕里的事）没有地', set: 'levi', dur: 7, p: {} },
  { at: '已经在约旦河东边得了产业', set: 'eastside', dur: 6.5, p: {} },
  { at: '他们就去了，走遍那地', set: 'walk', dur: 7.5, p: {} },
  { at: '写在一卷书上', set: 'write', dur: 7, p: {} },
  { at: '回到示罗的营里', set: 'home', dur: 6.5, p: {} },
  { at: '为他们抽签，把地分给各支派', set: 'cast', dur: 7, p: {} },
  { at: '夹在犹大和约瑟两家中间', set: 'between', dur: 7, p: {} },
  { at: '北边的边界从约旦河起', set: 'north', dur: 7.5, p: {} },
  { at: '又到尼弗多亚的水泉', set: 'spring', dur: 7, p: {} },
  { at: '下到欣嫩谷', set: 'hinnom', dur: 7, p: {} },
  { at: '到盐海（今死海）的北头', set: 'salt', dur: 8, p: {} },
  { at: '东边十二座', set: 'twelve', dur: 7, p: {} },
  { at: '西边十四座', set: 'jebus', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, ell, fill, ink, path, seg, light } = K, J = landProps(K), { T, above, city, day, fire, foe, haze, highland, joshua, knoll, mob, motes, prints, priest, quad, shape, terrain } = J, { line, poly } = trails(K);
  return {
    yard({ s, now }) {
      // 院子的帷幔一面一面立起来，帐幕在里面；众人从四面聚过来
      const t = ramp(s, 0, 5.4); J.yard(now, { set: 0.12 + 0.88 * t, k: 2.9, y: 202 }); for (let n = 0; n < 60; n++) { const e = n % 2 ? 1 : -1, v = ease(cl(t * 1.5 - RND[n] * 0.5)), x1 = 200 + e * (20 + RND[n + 60] * 230), y1 = 262 + RND[n + 120] * 24 - Math.abs(x1 - 200) * 0.12; light(lerp(200 + e * 420, x1, v), lerp(270, y1, v), 3.8, LAMP, 1); } haze(178, 186, 110, 50, 0.7 * t);
    },
    seven({ s, now }) {
      // 夜里的营地，七堆小火，七个颜色的人各围一堆，在帐棚前面，山外的地是黑的
      day(0.12); highland(now, 158, { tops: [80, 98, 78], near: 0 }); [[-30, 184], [84, 178], [200, 184], [316, 178], [430, 186], [120, 238], [284, 240]].forEach(([x, y], n) => { const v = ramp(s, 0.2 + n * 0.7, 1.3 + n * 0.7); T.longTent(x, y, 0.62, 0.15 + 0.5 * v); fire(x, y + 24, 0.3 + 0.25 * v, now + n); haze(x, y + 22, 64, 30, 0.9 * v, S7[n]); for (let m = 0; m < 9; m++) { const a = m * 0.7 + 0.35; light(x + Math.cos(a) * (24 + RND[n * 9 + m] * 12), y + 24 + Math.sin(a) * 11, 4.2, S7[n], 0.25 + 0.75 * v); } });
    },
    slack({ s, now }) {
      // 约书亚从左边走进营地；帐棚里的人还懒着不动，他走过的地方才一个个亮起来
      const t = ramp(s, 0, 5.4), x = lerp(-40, 250, t); day(0.2 + 0.25 * t); highland(now, 158, { tops: [80, 98, 78], near: 0 }); [[10, 196], [120, 202], [232, 196], [344, 202], [-90, 200], [456, 198]].forEach(([a, b], n) => { T.longTent(a, b, 0.8, 0.2 + 0.7 * cl((x - a) / 50)); for (let m = 0; m < 6; m++) { const v = cl((x - a) / 50 - m * 0.1); light(a - 26 + m * 11, b + 12 - 3 * v + RND[n * 6 + m] * 5, 4.2, S7[(n + (m > 2)) % 7], 0.3 + 0.7 * v); } }); prints((q) => [lerp(-70, x - 12, q), 250], 1, GOLD, 1.2, 0.05); joshua(x, 244, 9.6, now); motes(x, 236, 12, 90, -Math.PI * 0.85, -Math.PI * 0.15, now, t, { n: 22, flow: 0.12 });
    },
    three({ s, now }) {
      // 七群人里，每群走出三个，到约书亚面前排开
      const t = ramp(s, 0.4, 5); day(0.42); highland(now, 156, { tops: [82, 100, 80], near: 0 }); joshua(200, 262, 10, now); S7.forEach((c, n) => { const x = 14 + n * 62, y = 180 + (n % 2) * 9; mob(x, y, 24, 9, 9, c, { seed: n * 13, r: 3.6, a: 0.65 }); const v = ease(cl(t * 1.6 - n * 0.09)), X = lerp(x, 200 + (n - 3) * 40, v), Y = lerp(y, 222 + Math.abs(n - 3) * 7, v); haze(X, Y, 26, 18, v, c); [[-8, 4], [8, 5], [0, -7]].forEach(([a, b]) => light(X + a, Y + b, 4.8, c, 1)); });
    },
    stay({ s, now }) {
      // 从南边朝北看：近处犹大亮了，中间约瑟家亮了，别的地还黑
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 2.2, 4.6); day(0.4); terrain(now, VIEWS.south, { lit: { judah: a, simeon: a, ephraim: b, manasseh: b, joshua: b }, tint: { simeon: TRIBE.judah, joshua: TRIBE.ephraim } });
    },
    levi({ s, now }) {
      // 帐幕门口，米白的光一个个走来，站在坛旁边；光从上面落在他们身上
      const t = ramp(s, 0.2, 4.6), V = J.shiloh(now, { at: [170, 226], z: 9.4 }), [x, y] = V(30, 5, 4); haze(x, y, 100, 70, 0.9 * t); [[236, 246], [262, 256], [214, 262], [186, 252], [288, 262], [240, 274], [160, 268], [330, 262]].forEach(([X, Y], n) => { const v = ease(cl(t * 1.6 - n * 0.08)); priest(lerp(440 + n * 14, X, v), lerp(262, Y, v), 5); }); above(170, 0.7 * t, now);
    },
    eastside({ s, now }) {
      // 从河东看过去：河这一边三块地接连亮起来
      const n = cl(s / 5.2) * 3; day(0.42); const P = terrain(now, VIEWS.east, { lit: { reuben: cl(n), gad: cl(n - 1), emanasseh: cl(n - 2) } }); [['reuben', 0.27], ['gad', 0.48], ['manasseh', 0.8]].forEach(([c, y], i) => { const [X, Y] = P(0.82, y, 0); mob(X, Y - 4, 26, 6, 8, TRIBE[c], { seed: i * 10, r: 3.6, a: cl(n - i) }); });
    },
    walk({ s, now }) {
      // 整片地上，七队人从中间出发，往四面走出一条条脚印
      const t = ramp(s, 0, 6.8); day(0.45); const P = terrain(now, { az: 'S', l: [0, 0.95], d: [-0.06, 1.06], top: 118, amp: 30, c: 0.7 }, {}), WAY = [[0.46, 0.5, 0.6, 0.42, 0.64, 0.38], [0.46, 0.5, 0.36, 0.25, 0.36, 0.08], [0.46, 0.5, 0.42, 0.62, 0.38, 0.78], [0.46, 0.5, 0.56, 0.62, 0.6, 0.72], [0.46, 0.5, 0.36, 0.66, 0.28, 0.9], [0.46, 0.5, 0.5, 0.72, 0.56, 0.93], [0.46, 0.5, 0.34, 0.44, 0.2, 0.42]];
      WAY.forEach((w, n) => { const F = (q) => { const u = 1 - q, [X, Y] = P(u * u * w[0] + 2 * u * q * w[2] + q * q * w[4], u * u * w[1] + 2 * u * q * w[3] + q * q * w[5]); return [X, Y]; }, [X, Y] = F(t); prints(F, t, S7[n], 1, 0.05); haze(X, Y - 4, 26, 16, 1, S7[n]); for (const [a, b] of [[-5, 0], [5, 1], [0, -6]]) light(X + a, Y - 5 + b, 3.6, S7[n], 1); }); const [x, y] = P(0.46, 0.5); haze(x, y, 30, 18, 0.9);
    },
    write({ s, now }) {
      // 石头上摊开一卷皮卷，一行一行写满；对面山上的城一座座跟着亮
      const t = ramp(s, 0, 6.4); day(0.46); highland(now, 150, { tops: [70, 88, 72], near: 0 }); [[30, 150, 0.2], [112, 132, 0.18], [198, 116, 0.18], [286, 132, 0.18], [366, 150, 0.2]].forEach(([x, y, k], n) => city(x, y + 12, k, now, { lit: cl(t * 5 - n) })); shape([[70, 300], [60, 262, 92, 222], [140, 208, 200, 211], [270, 206, 312, 222], [338, 258, 334, 300]]); g.closePath(); fill('#3d4154'); ink(STONE, 0.9, 1.3); for (const [x0, y0, x1, y1] of [[80, 268, 96, 292], [322, 260, 312, 290], [100, 226, 120, 220]]) seg(x0, y0, x1, y1, STONE, 0.4, 1); haze(200, 236, 150, 50, 0.7, '255,214,140'); J.sheet(202, 274, 1.18, 0.06 + 0.94 * t); [[62, 244], [48, 262], [74, 268]].forEach(([x, y]) => light(x, y, 5.4, S7[2], 1)); [[348, 246], [366, 262], [340, 270]].forEach(([x, y]) => light(x, y, 5.4, S7[5], 1));
    },
    home({ s, now }) {
      // 七队人带着书卷走回帐幕前，约书亚在门口等
      const t = ramp(s, 0, 5); J.shiloh(now, { at: [92, 206], z: 7.4, altar: 0 }); joshua(196, 222, 9.4, now); S7.forEach((c, n) => { const v = ease(cl(t * 1.5 - n * 0.08)), X = lerp(470 + n * 30, 244 + (n % 4) * 42 + (n > 3 ? 20 : 0), v), Y = lerp(236, 216 + (n > 3 ? 32 : 0) + (n % 2) * 8, v); prints((q) => [lerp(520, X + 12, q), Y + 10], v, c, 1, 0.08); [[-8, 3], [8, 4], [0, -7]].forEach(([a, b]) => light(X + a, Y + b, 4.6, c, 1)); }); const x = lerp(470, 206, ramp(t, 0.2, 1)), y = 256; quad([[x - 20, y + 9], [x - 16, y - 8], [x + 16, y - 8], [x + 20, y + 9]], '#a88a5a', '250,222,160', 1, 1.2); for (let m = 0; m < 4; m++) seg(x - 12, y - 5 + m * 3.6, x + 12 - (m % 2) * 5, y - 5 + m * 3.6, '90,62,36', 0.9, 1);
    },
    cast({ s, now }) {
      // 帐幕门口，陶罐里的石子一颗接一颗跳出来，七种颜色；上面有光
      const n = cl(s / 6) * 7; J.shiloh(now, { at: [120, 214], z: 8.4, altar: 0 }); above(170, 1, now); joshua(286, 214, 9.6, now); light(322, 220, 6.6, '255,164,128', 1); J.lots(214, 268, 1.25); S7.forEach((c, i) => { const v = cl(n - i); if (v <= 0) return; const X = lerp(214, 252 + i * 19 + (RND[i] - 0.5) * 6, v), Y = lerp(214, 262 + (i % 3) * 7, v) - Math.sin(Math.PI * v) * 26; haze(X, Y, 18, 13, 1, c); J.stoneOf(X, Y, 0.95, c); }); S7.forEach((c, i) => mob(20 + i * 24, 268 + (i % 2) * 10, 9, 5, 3, c, { seed: i * 5, r: 3.8 }));
    },
    between({ s, now }) {
      // 拉近看中段：犹大在近处，约瑟家在远处，中间窄窄一条亮起来
      const t = ramp(s, 1, 4.6); day(0.45); const P = terrain(now, { az: 'S', l: [0.22, 0.86], d: [0.2, 0.8], top: 100, amp: 62, c: 1 }, { lit: { judah: 0.55, simeon: 0.55, ephraim: 0.6, joshua: 0.6, manasseh: 0.5, benjamin: t }, tint: { benjamin: BEN, joshua: TRIBE.ephraim } }), [x, y] = P(0.55, 0.42); haze(x, y, 110, 30, 1.1 * t, TRIBE.benjamin); mob(lerp(x - 180, x, t), y - 4, 40, 6, 14, BEN, { seed: 4, r: 4 });
    },
    north({ s, now }) {
      // 从约旦河边起，金线爬上耶利哥北边的坡，一层层山往上，到伯特利的山顶
      const t = ramp(s, 0.2, 6.4); day(0.42); J.ridge(150, 60, { seed: 2.2, a: 0.7 }); J.ground(150, '#2a333c', 0.4); knoll(20, 78, 180, 212, { c: '#2c414c', terr: 4 }); knoll(150, 128, 150, 236, { c: '#30444c', terr: 3 }); J.ground(236, '#28323a', 0.4); { const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push([lerp(360, 330, q) + Math.sin(q * 7) * 16, lerp(150, 330, q)]); path(A); ink('44,104,176', 1, 26); path(A); ink(LAMP, 0.45, 1.2); for (const [x, y] of A) for (const e of [-1, 1]) J.rush(x + e * 17, y + 2, 13, now, x | 0); } for (const [x, y, k] of [[262, 250, 0.36], [284, 258, 0.42], [214, 262, 0.4]]) J.datePalm(x, y, k, now); J.tell(238, 262, 0.3, now, { ruin: 1, lit: 0 }); T.home(20, 84, 0.5, { lit: ramp(s, 5, 6.4) }); T.home(-2, 90, 0.42, { lit: ramp(s, 5.2, 6.6) }); T.home(44, 91, 0.42, { lit: ramp(s, 5.4, 6.8) }); line(poly([[334, 226], [290, 224], [240, 204], [196, 162], [152, 134], [112, 140], [74, 112], [40, 92]]), t);
    },
    spring({ s, now }) {
      // 山边的泉水从石头里涌出来；金线从山上的小城绕下来，经过水边
      const t = ramp(s, 0.2, 5.4), P = poly([[82, 104], [120, 130], [146, 176], [168, 236], [208, 272], [262, 276], [330, 262], [470, 268]]); day(0.44); highland(now, 162, { tops: [70, 100, 84], near: 0 }); knoll(76, 96, 150, 216, { c: '#2e434c', terr: 4 }); J.hamlet(80, 108, 0.6, now, 1, 3); J.ground(214, '#26383a', 0.4); J.spring(236, 240, 1.35, now, 0.35 + 0.65 * ramp(s, 2.4, 4.6)); J.olive(330, 226, 1, now); J.olive(150, 232, 0.8, now); line(P, t); light(...P(t), 5, TRIBE.benjamin, 1);
    },
    hinnom({ s, now }) {
      // 两道山脊中间的深谷，山上一座围着墙的城，灯是暗红的；金线从谷底绕过城的南坡
      const t = ramp(s, 0.2, 5.8); day(0.36); J.far(150, 0.7); knoll(250, 118, 180, 256, { c: '#33404e', terr: 4 }); city(250, 166, 0.52, now, { lit: 1 }); for (let n = 0; n < 6; n++) foe(222 + n * 11, 142, 3); shape([[L, 210], [-60, 176, 40, 214], [90, 250, 150, 268], [260, 290, 420, 262], [560, 240, R, 250], [R, 340], [L, 340]]); g.closePath(); fill('#2a3640'); ink(PALE, 0.7, 1.2); for (let n = 0; n < 5; n++) { shape([[L, 222 + n * 12], [-60, 190 + n * 13, 30, 224 + n * 12], [100, 262 + n * 9, 160, 282 + n * 7]]); ink(STONE, 0.35, 1.3); } const P = poly([[-30, 190], [40, 206], [92, 236], [150, 256], [220, 266], [300, 262], [370, 246], [440, 240]]); line(P, t); light(...P(t), 5, TRIBE.benjamin, 1); J.olive(20, 262, 0.9, now); J.olive(352, 284, 0.8, now);
    },
    salt({ s, now }) {
      // 荒山往下，一块立着的石头；底下是盐海，岸边一圈白盐，约旦河流进来；金线走到水边，再沿河往上合起来
      const t = ramp(s, 0, 4.2), b = ramp(s, 4.2, 7.2); day(0.45); J.ridge(140, 60, { seed: 4 }); J.ground(138, '#3a3540', 0.4); shape([[104, 214], [118, 198, 142, 200], [160, 190, 186, 192], [214, 184, 238, 190], [280, 178, 316, 184], [360, 176, 420, 182], [560, 176, R, 184], [R, 340], [122, 340], [96, 316, 108, 292], [78, 274, 92, 254], [84, 232, 104, 214]]); g.closePath(); fill('#24588c'); ink('246,244,236', 0.35, 9); ink('255,255,255', 0.8, 2); for (let n = 0; n < 40; n++) { const x = 130 + RND[n] * 640, y = 196 + RND[n + 40] * 90; seg(x, y, x + 20, y + Math.sin(now + n) * 1.4, LAMP, 0.4, 1); } for (let n = 0; n < 26; n++) { const q = n / 26, x = 98 + Math.sin(q * 9) * 7 + (RND[n + 90] - 0.5) * 22, y = lerp(212, 296, q); shape([[x - 5, y], [x - 2, y - 6], [x + 3, y - 5], [x + 6, y]]); g.closePath(); fill('rgba(240,240,236,0.95)'); } const RV = J.curve([232, 138], [190, 152], [240, 168], [190, 192]), A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push(RV(q)); path(A); ink('44,110,184', 1, 13); path(A); ink(LAMP, 0.6, 1.2); J.boulder(20, 212, 1.5, 3); J.boulder(38, 214, 0.8, 5); line(poly([[-90, 160], [-20, 196], [24, 224], [64, 228], [100, 206], [150, 186], [188, 184]]), t); if (b > 0) line((q) => RV(1 - q), b);
    },
    twelve({ s, now }) {
      // 东边的坡地，十二处小城从河边往山上一处处亮
      const n = cl(s / 6.2) * 12; day(0.42); J.ridge(132, 60, { seed: 2.2, a: 0.8 }); J.ground(130, '#2f3640', 0.4); knoll(80, 104, 240, 200, { terr: 3 }); knoll(340, 124, 220, 200, { terr: 3, c: '#2b3e4a' }); J.ground(200, '#27343c', 0.4); [[352, 264, 0.62], [248, 272, 0.6], [140, 266, 0.6], [40, 270, 0.62], [300, 226, 0.5], [196, 224, 0.5], [92, 226, 0.5], [-6, 222, 0.5], [330, 174, 0.38], [150, 160, 0.36], [66, 142, 0.34], [-30, 164, 0.38]].map((c, i) => [...c, i]).reverse().forEach(([x, y, k, i]) => { const v = cl(n - i); haze(x, y - 8, 70 * k, 34 * k, v, TRIBE.benjamin); J.hamlet(x, y, k, now, v, 3); mob(x, y + 8, 22 * k, 4, 4, BEN, { seed: i * 4, r: 3.2, a: v }); }); J.datePalm(384, 270, 0.42, now);
    },
    jebus({ s, now }) {
      // 傍晚的山岭：近处的城一座座亮成便雅悯的浅蓝，最后看到山上那座，灯还是暗红
      const n = cl(s / 5) * 7, r = ramp(s, 4.6, 6.8); day(0.3); J.far(146, 0.7); knoll(290, 92, 200, 206, { c: '#33404e', terr: 4 }); knoll(-10, 116, 200, 206, { terr: 3 }); J.ground(206, '#26343a', 0.4); [[-20, 142, 0.3], [70, 166, 0.34], [24, 212, 0.42], [150, 222, 0.42], [262, 234, 0.44], [80, 268, 0.52], [360, 262, 0.5]].forEach(([x, y, k], i) => { const v = cl(n - i); haze(x, y - 16 * k, 130 * k, 60 * k, 0.9 * v, TRIBE.benjamin); city(x, y, k, now, { lit: v, open: v }); mob(x, y + 6, 50 * k, 5, 6, BEN, { seed: i * 6, r: 3.2, a: v }); }); haze(290, 96, 100, 46, 1.1 * r, '206,66,62'); J.tell(290, 130, 0.42, now, { lit: 0.2 + 0.8 * r, windows: ['236,104,84', '255,150,104'] }); for (let m = 0; m < 5; m++) foe(262 + m * 14, 104, 3, r);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
