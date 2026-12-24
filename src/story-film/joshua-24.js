// 《约书亚记》第 24 章故事版的画面：示剑立约。从亚伯拉罕讲到今天，「至于我和我的家」，橡树下那块听见话的石头，三处安葬。
// 亚伯拉罕一家和法老用创世记第 12 章的画法（house12）；以撒 蓝白加光圈、雅各 金、以扫 红（同创世记）；摩西 金加杖、亚伦 橙；巴兰 BALAAM 灰紫；以利亚撒 ELEAZAR、非尼哈 PRIEST。
// 安葬只画山边的石洞和堆起来封住洞口的石头，不画遗体、不画棺。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ELEAZAR, FOE, MUD, PRIEST, STONE, TRIBE, WOOD } from './joshua-1.js';
import { house12 } from './genesis-12.js';
import { landProps } from './joshua-17.js';

const RND = (() => { const r = seeded(2424); return Array.from({ length: 1400 }, () => r()); })();
const ISAAC = '176,206,255', ESAU = '232,92,82', AARON = '255,170,96', BALAAM = '204,178,214';
const TRIBES = Object.values(TRIBE);
/** 站得自然的一片人：n 个点撒在 1×1 里，彼此不挤，也不成排 */
const SCAT = (n, seed) => { const q = seeded(seed), A = []; let d = 0.86 / Math.sqrt(n); for (let i = 0; A.length < n; i++) { const p = [q(), q()]; if (A.every((o) => Math.hypot(o[0] - p[0], o[1] - p[1]) > d)) A.push(p); if (i % 400 === 399) d *= 0.93; } return A; };
const HALF = SCAT(40, 71), WIDE = SCAT(54, 72), BIG = SCAT(120, 73), FEW = SCAT(16, 74);
export const BEATS = [
  { at: '都聚集到示剑', set: 'gather', dur: 7.5, p: {} },
  { at: '住在大河那边，事奉别的神', set: 'terah', dur: 7.5, p: {} },
  { at: '上帝把亚伯拉罕从那边带出来', set: 'abraham', dur: 7.5, p: {} },
  { at: '以扫得了西珥山', set: 'brothers', dur: 7, p: {} },
  { at: '上帝差遣摩西和亚伦去', set: 'egypt', dur: 7, p: {} },
  { at: '上帝在两边中间放了黑暗', set: 'sea', dur: 7.5, p: {} },
  { at: '巴兰说出口的', set: 'balaam', dur: 7.5, p: {} },
  { at: '打发黄蜂飞在你们前面', set: 'hornet', dur: 7, p: {} },
  { at: '吃的葡萄和橄榄', set: 'gift', dur: 7, p: {} },
  { at: '约书亚叫他们今天就选', set: 'choose', dur: 7.5, p: {} },
  { at: '至于我和我的家', set: 'house', dur: 7, p: {} },
  { at: '一路上保护了他们', set: 'answer', dur: 7, p: {} },
  { at: '是嫉妒的上帝', set: 'holy', dur: 7, p: {} },
  { at: '你们自己就是见证人', set: 'witness', dur: 7, p: {} },
  { at: '除掉你们中间外族人的神', set: 'away', dur: 7, p: {} },
  { at: '立在橡树下', set: 'stone', dur: 7.5, p: {} },
  { at: '这块石头要作见证', set: 'heard', dur: 7, p: {} },
  { at: '打发百姓各自回家去了', set: 'home', dur: 6.5, p: {} },
  { at: '约书亚死了', set: 'joshua', dur: 7.5, p: {} },
  { at: '亲眼见过这一切的长老', set: 'served', dur: 7, p: {} },
  { at: '约瑟的骸骨', set: 'joseph', dur: 8, p: {} },
  { at: '以利亚撒也死了', set: 'eleazar', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, light } = K, J = landProps(K), H = house12(K), { T, above, city, day, elder, fade, foe, haze, highland, joshua, knoll, mob, oak, one, out, prints, priest, quad, shape, sheep, smoke, terrain } = J;
  const aged = (x, y, now, r = 8, a = 1) => { seg(x + 17, y + 22, x + 15, y - 14, '176,124,78', a, 2.6); joshua(x, y, r, now, a); };
  /** 示剑的山谷：左右两座山，中间一片平地 */
  const valley = (now, k = 0.42) => { day(k); J.far(132, 0.8); J.ground(134, '#22363c', 0.35); knoll(20, 62, 190, 196, { c: '#2a464a', terr: 4 }); knoll(388, 54, 190, 196, { c: '#2c484a', terr: 4 }); J.ground(194, '#2b4240', 0.4); };
  /** 橡树下那块大石头；up 立起来几成 */
  const witness = (x, y, k, up = 1, glow = 0) => { if (glow) haze(x, y - 34 * k, 84 * k, 62 * k, glow); at(x, y, lerp(-1.25, 0, up), () => { g.scale(k, k); path([[-34, 2], [-37, -16], [-30, -37], [-33, -50], [-17, -66], [-2, -62], [13, -73], [25, -58], [24, -41], [35, -25], [33, 2]]); g.closePath(); fill('#5d576c'); ink(STONE, 1, 1.7); for (const [a, b, c, d] of [[-30, -37, -12, -32], [-17, -66, -12, -32], [-12, -32, -18, -4], [13, -73, 8, -46], [8, -46, 24, -41], [8, -46, 14, -14], [-6, -20, 6, -24]]) seg(a, b, c, d, STONE, 0.45, 1.1); }); };
  /** 山边的石洞：shut 从 0 到 1，石头一块块堆起来把洞口封住 */
  const cave = (x, y, k, shut = 0, lit = 0) => at(x, y, 0, () => { g.scale(k, k); path([[-330, 6], [-300, -14], [-240, -22], [-196, -46], [-150, -50], [-118, -78], [-74, -84], [-40, -108], [8, -102], [46, -118], [92, -100], [128, -104], [170, -74], [214, -70], [262, -38], [320, -30], [390, 6]]); g.closePath(); fill('#3b3746'); path([[-300, -14], [-240, -22], [-196, -46], [-150, -50], [-118, -78], [-74, -84], [-40, -108], [8, -102], [46, -118], [92, -100], [128, -104], [170, -74], [214, -70], [262, -38], [320, -30]]); ink(STONE, 0.8, 1.4); for (const [a, b, c, d] of [[-118, -78, -100, -44], [-100, -44, -122, -8], [-40, -108, -46, -70], [-46, -70, -76, -48], [-76, -48, -70, -10], [46, -118, 52, -80], [52, -80, 84, -58], [84, -58, 76, -14], [128, -104, 122, -62], [122, -62, 146, -30], [-196, -46, -178, -14], [214, -70, 200, -26], [-20, -84, 24, -78]]) seg(a, b, c, d, STONE, 0.34, 1.1); for (const [x, y, q] of [[-150, 4, 0.5], [-88, 6, 0.36], [66, 6, 0.4], [112, 5, 0.6], [178, 5, 0.42]]) J.boulder(x, y, q, Math.abs(x) % 11); path([[-29, 4], [-31, -18], [-22, -30], [-19, -41], [-3, -47], [14, -42], [21, -33], [30, -25], [29, 4]]); g.closePath(); fill('#07090f'); ink(STONE, 0.95, 1.4); if (lit > 0) haze(1, -16, 34, 30, lit); const S = [[-19, 0, 11], [0, 1, 12], [20, 0, 11], [-12, -14, 11], [9, -14, 12], [23, -14, 8], [-19, -26, 8], [0, -27, 11], [17, -28, 9], [-6, -39, 9], [9, -40, 8]]; S.forEach(([a, b, r], n) => { const v = cl(shut * S.length - n); if (v <= 0) return; const X = lerp(a + 62, a, ease(v)), Y = lerp(6, b, ease(v)) - Math.sin(Math.PI * v) * 14; shape([[X - r, Y], [X - r * 1.05, Y - r * 0.9, X - r * 0.2, Y - r * 0.95], [X + r * 0.9, Y - r, X + r, Y - r * 0.1], [X + r * 0.7, Y + r * 0.7, X - r * 0.1, Y + r * 0.6], [X - r * 0.9, Y + r * 0.6, X - r, Y]]); g.closePath(); fill(['#6a6276', '#5a5468', '#746c7c'][n % 3]); ink(STONE, 1, 1.2); }); });
  const stars = (n, v, now, x0 = L, x1 = R, y1 = 130) => { for (let m = 0; m < n; m++) { const a = cl(v * n - m); if (a > 0) light(lerp(x0, x1, RND[m + 100]), 14 + RND[m + 300] * (y1 - 14), 1.3 + RND[m + 500] * 1.3, m % 3 ? LAMP : GOLD, a * (0.75 + 0.25 * Math.sin(now * 2 + m))); } };
  const house = (x, y, k, now, lit = 1) => { fade(cl(lit * 3), () => T.home(x, y, k, { lit })); };
  return {
    gather({ s, now }) {
      // 两座山夹着的谷地，中间一棵大橡树；十二种颜色的光从四面走来，在树前聚成一大片
      const t = ramp(s, 0, 5.8); valley(now, 0.42); oak(200, 212, 1.35, now); joshua(200, 226, 9, now); TRIBES.forEach((c, i) => { const row = i < 5 ? 0 : 1, m = row ? i - 5 : i, N = row ? 7 : 5, x = 200 + (m - (N - 1) / 2) * (row ? 60 : 66), y = 246 + row * 22, e = x < 200 ? -1 : 1, v = ease(cl(t * 1.45 - RND[i] * 0.45)); mob(lerp(x + e * 330, x, v), lerp(y + 18, y, v), 25, 6, 8, c, { seed: i * 9, r: 4 }); }); haze(200, 252, 200, 46, 0.7 * t);
    },
    terah({ s, now }) {
      // 很宽的大河那边：泥砖的城和点着火的石像台，他拉一家的光朝着它们；上面没有金光，只有月牙
      const t = ramp(s, 0.4, 5.4); day(0.28); J.far(146, 0.6); J.ground(148, '#2a3038', 0.4); shape([[296, 46], [288, 58, 297, 68], [306, 74, 314, 68], [303, 67, 299, 59], [296, 52, 296, 46]]); g.closePath(); fill('rgba(226,234,250,0.95)'); city(330, 190, 0.6, now, { lit: 0.8, open: 1 }); city(520, 196, 0.6, now, { lit: 0.8 }); J.box(70, 190, 176, 9, '#5a4a4c', MUD, 1, 1.2); J.box(82, 182, 152, 8, '#66545a', MUD, 1, 1.2); for (const [x, k] of [[104, 0.78], [158, 1.02], [210, 0.8]]) J.stele(x, 183, k); for (const x of [131, 185]) { J.box(x - 7, 174, 14, 9, '#6e5240', MUD, 1, 1.1); J.fire(x, 175, 0.12 + 0.3 * t, now + x); } smoke(185, 164, 80, now, 0.5 * t); haze(160, 190, 110, 50, 0.9 * t, '255,150,96'); for (let n = 0; n < 11; n++) { const x = lerp(250 + (n % 4) * 26, 104 + FEW[n][0] * 118, t) + RND[n] * 4, y = 212 + FEW[n][1] * 20; if (n === 4) one(x, y, GOLD, 6, 1, now); else light(x, y, n === 2 ? 6.4 : 4.2, n === 2 ? '226,196,140' : LAMP, 0.95); } J.river(now, 238, 296, { reeds: 1 });
    },
    abraham({ s, now }) {
      // 亚伯拉罕领着一家人、骆驼和羊往左走，地在脚下亮起来；头上的星一颗颗多起来；身边多了一点带光圈的蓝白
      const t = ramp(s, -0.4, 6.8); day(0.3); stars(130, ramp(s, 0.6, 6.4), now, L, R, 126); highland(now, 178, { tops: [100, 120, 98], near: 0 }); const X = lerp(330, 92, t); above(X, 0.45, now); haze(X, 236, 80, 40, 0.9); prints((q) => [lerp(640, X + 10, q), 256 + Math.sin(q * 14) * 3], 1, GOLD, 1, 0.03); for (let n = 0; n < 14; n++) light(X + 46 + n * 15 + RND[n] * 9, 234 + RND[n + 20] * 26, 4, LAMP, 0.95); for (const [d, k] of [[104, 0.72], [172, 0.66]]) { J.donkey(X + d, 252, k, -1, now + d, 1); for (const e of [-1, 1]) T.pot(X + d + e * 7, 238, 12); } for (let n = 0; n < 5; n++) at(X + 224 + n * 27, 252 + (n % 2) * 8, 0, () => { g.scale(-1, 1); sheep(0, 0, 0.62, now * 3 + n, 0); }); { haze(X, 236, 44, 36, 1.1); one(X, 236, GOLD, 8.6, 1, now); } seg(X - 13, 256, X - 12, 222, WOOD, 1, 2.4); one(X + 26, 240, '250,206,218', 6.4, 1, now); { const v = ramp(s, 3.8, 5.2); one(X + 14, 256, ISAAC, 4.6, v, now); haze(X + 14, 256, 26, 18, v, ISAAC); }
    },
    brothers({ s, now }) {
      // 以撒的帐棚前两点光分开：红的往右，走进西珥的红山；金的带着一串小光往左，走进有门墙和棕树的埃及
      const t = ramp(s, 0.4, 6); day(0.44); J.far(146, 0.7); J.ground(178, '#35403c', 0.4); for (const [x, y, w] of [[300, 92, 90], [392, 78, 110], [500, 96, 120], [620, 84, 130]]) { shape([[x - w, 182], [x - w * 0.6, y + 40, x - w * 0.3, y + 14], [x - w * 0.1, y - 6, x + w * 0.12, y + 4], [x + w * 0.5, y + 30, x + w, 182]]); g.closePath(); fill('#5c3236'); ink('240,146,120', 0.8, 1.3); for (let n = 0; n < 5; n++) seg(x - w * 0.4 + n * w * 0.2, y + 34 + (n % 2) * 10, x - w * 0.46 + n * w * 0.22, 172, '240,146,120', 0.25, 1); } H.pylon(-6, 184, 0.62, 2); J.datePalm(66, 188, 0.8, now); J.datePalm(-96, 188, 0.9, now); T.longTent(200, 200, 0.8, 0.8); one(200, 214, ISAAC, 6.4, 1, now); haze(200, 214, 30, 24, 0.7, ISAAC); one(lerp(214, 330, t), lerp(232, 206, t), ESAU, lerp(7.6, 6.4, t), 1, now); prints((q) => [lerp(214, 330, q), lerp(238, 212, q)], t, ESAU, 1, 0.06); const x = lerp(186, 24, t); prints((q) => [lerp(186, 24, q), 244 - 12 * q], t, GOLD, 1, 0.05); one(x, 236 - 12 * t, GOLD, 7.4, 1, now); for (let n = 0; n < 12; n++) light(x + 18 + FEW[n][0] * 92 * cl(t * 2), 232 - 9 * t + FEW[n][1] * 26, 3.5, LAMP, cl(t * 4 - n * 0.1));
    },
    egypt({ s, now }) {
      // 埃及的门墙前，摩西举杖，亚伦在旁边；天黑下来，冰雹带着火落下，灯灭；奴隶的光从砖堆边一串走出来
      const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6.4); day(0.44 - 0.26 * t); J.ground(188, '#3a3a38', 0.4); J.datePalm(196, 198, 1, now); J.datePalm(410, 200, 0.9, now); H.pylon(304, 196, 0.92, 1 + k); haze(304, 150, 160, 80, 0.9 * (1 - t), '255,200,120'); for (let n = 0; n < 5; n++) haze(-60 + n * 120, 60 + (n % 2) * 24, 160, 80, 0.75 * t, n % 2 ? '8,8,16' : '30,22,34'); for (let n = 0; n < 46; n++) { const q = (RND[n] + now * (0.7 + RND[n + 50] * 0.4)) % 1, x = 150 + RND[n + 100] * 330, y = q * 230 - 10, a = t * (1 - 0.7 * k); if (n % 3) { ell(x, y, 2.6, 3); fill(`rgba(224,236,252,${0.9 * a})`); } else { seg(x, y, x + 3, y - 15, '255,150,80', a, 2); light(x, y, 2, '255,170,90', a); } } for (let n = 0; n < 9; n++) { ell(176 + (n % 5) * 15, 222 - Math.floor(n / 5) * 8, 0.1, 0.1); quad([[168 + (n % 5) * 15, 226 - Math.floor(n / 5) * 8], [168 + (n % 5) * 15, 219 - Math.floor(n / 5) * 8], [181 + (n % 5) * 15, 219 - Math.floor(n / 5) * 8], [181 + (n % 5) * 15, 226 - Math.floor(n / 5) * 8]], '#6e5240', MUD, 1, 1); }
      const u = lerp(0, -0.5, t); at(84, 238, u * 0.6, () => seg(16, 18, 15, -40, '196,150,96', 1, 3)); haze(84, 232, 60, 40, 0.8); one(84, 236, GOLD, 8.4, 1, now); one(58, 244, AARON, 7.2, 1, now); for (let n = 0; n < 34; n++) { const v = ease(cl(k * 1.5 - n * 0.014)); light(lerp(176 + WIDE[n][0] * 130, -30 + n * 9.4, v) + RND[n + 200] * 8, lerp(236 + WIDE[n][1] * 28, 262 + WIDE[n][1] * 22, v), 3.8, LAMP, 0.6 + 0.4 * v); }
    },
    sea({ s, now }) {
      // 两堵水墙中间一条干路，人从中间过去；一团黑云挡在后面，云后是暗红的战车；人过完，水合拢
      const t = ramp(s, -0.2, 5), k = ramp(s, 4.6, 7); day(0.24); above(70, 0.7, now, -96); g.fillStyle = '#123a66'; g.fillRect(L - 60, 168, R - L + 120, 200); quad([[L, 238], [L, 206], [R, 200], [R, 240]], '#5a4c4a', MUD, 0.7, 1); for (let n = 0; n < 40; n++) { const x = lerp(400, -40, cl(t * 1.1 - (n / 40) * 0.1)) - RND[n + 60] * 130; light(x, 212 + (n % 4) * 7 + RND[n] * 3, 3.8, LAMP, 1); } for (const [x, d] of [[330, 0], [388, 1], [446, 0], [510, 1]]) { const X = x + 120 - 190 * t; J.chariot(X, 236, 0.5, now * 5 + d, -1); foe(X + 8, 208, 4, 1 - k); } 
      for (const e of [0, 1]) { const A = [], base = e ? 236 : 208; for (let x = L; x <= R; x += 14) { const c = cl((x - 60) / 60), h = (e ? -10 : 52) , close = c * k; A.push([x, (e ? lerp(240, 178, close) : lerp(208 - h, 176, close)) + Math.sin(x * 0.06 + now * 2.2 + e) * (3 + 7 * k * c)]); } path([...A, [R, e ? 420 : lerp(208, 250, 0)], [L, e ? 420 : 208]]); g.closePath(); fill(e ? '#1b5590' : '#1c4f88'); path(A); ink(PALE, 0.9, 1.7); for (let n = 0; n < 34; n++) { const x = L + n * 38 + (e ? 12 : 0); if (e) J.curve && seg(x, 252 + (n % 3) * 12, x + 20, 251 + (n % 3) * 12, PALE, 0.3, 1.1); else seg(x, 164, x + Math.sin(now * 2 + n) * 3, 204, PALE, 0.25, 1.1); } } for (let n = 0; n < 5; n++) haze(lerp(420, 176, t) + (n % 2) * 26, 128 + n * 24, 66, 52, 1 - k, n % 2 ? '8,8,16' : '26,20,36'); if (k > 0) for (let n = 0; n < 26; n++) light(130 + RND[n + 400] * 330, 176 + RND[n + 430] * 60, 2.2, PALE, k * (0.5 + 0.5 * Math.sin(now * 5 + n)));
    },
    balaam({ s, now }) {
      // 山顶上一点灰紫的光朝山下的营地说话：飞出来的是黑点，到半路遇上金光，都变成金的落在营地上
      const t = ramp(s, 0.2, 2.4), k = ramp(s, 1.8, 6); day(0.36); J.ridge(170, 60, { seed: 14, a: 0.8 }); J.ground(172, '#38403c', 0.4); knoll(330, 96, 150, 232, { c: '#453c44', terr: 0, line: MUD }); for (const x of [302, 318, 334]) J.boulder(x, 104, 0.3, x % 9); J.chief(364, 104, 6); one(330, 88, BALAAM, 7.6, 1, now); above(170, 0.3 + 0.7 * k, now); J.camp(now, [[10, 222, 0.62], [76, 216, 0.6], [146, 224, 0.62], [38, 250, 0.8], [116, 254, 0.8], [-70, 238, 0.7]], { lit: 0.5 + 0.5 * k }); haze(80, 240, 150, 46, 1.3 * k); mob(90, 274, 100, 6, 16, LAMP, { seed: 60, r: 4 }); for (let n = 0; n < 30; n++) { const q = (n / 30 + now * 0.12) % 1, x = lerp(318, 20 + RND[n] * 160, q), y = lerp(92, 236, q) - Math.sin(Math.PI * q) * (20 + RND[n + 40] * 30), f = q > 0.45 ? 1 : 0; if (f) light(x, y, 2.6, GOLD, t * (1 - ramp(q, 0.92, 1))); else { ell(x, y, 3, 3); fill(`rgba(10,8,16,${0.95 * t})`); ink(BALAAM, 0.7 * t, 0.9); } }
    },
    hornet({ s, now }) {
      // 一大群黄蜂从左边压过去，两个大的暗红光带着一群小的往右逃；后面百姓的刀和弓都放在地上
      const t = ramp(s, 0, 6.2); day(0.44); J.ridge(166, 48, { seed: 17, a: 0.8 }); J.ground(168, '#364038', 0.4); city(330, 178, 0.42, now, { lit: 0.6, ruin: 0 }); mob(16, 246, 60, 16, 22, LAMP, { seed: 7, r: 4.4 }); joshua(74, 238, 7.6, now); J.blade(40, 276, 0.6, 1.4); J.blade(-24, 274, 0.6, 1.5); { const P = J.curve([84, 270], [104, 252], [126, 256], [138, 274]), A = []; for (let q = 0; q <= 1.001; q += 0.1) A.push(P(q)); path(A); ink('206,160,104', 1, 2.6); path([[84, 270], [138, 274]]); ink(PALE, 0.7, 0.9); } const F = lerp(196, 330, t); for (let n = 0; n < 34; n++) foe(F + 40 + RND[n] * 130 + (n % 5) * 5, 206 + RND[n + 40] * 62 - Math.abs(Math.sin(now * 9 + n)) * 3, 3.6, 1); for (const [x, y] of [[F + 36, 214], [F + 52, 252]]) J.chief(x, y - Math.abs(Math.sin(now * 8 + x)) * 3, 7);
      for (let n = 0; n < 90; n++) { const x = F - 100 + RND[n + 90] * 150 + Math.sin(now * 5 + n * 2) * 7, y = 176 + RND[n + 200] * 84 + Math.cos(now * 6 + n * 3) * 7; at(x, y, Math.sin(now * 4 + n) * 0.4, () => { ell(-1.8, -2, 2.8, 1.2, -0.7); fill('rgba(226,236,252,0.55)'); ell(0, 0, 3.1, 1.6); fill('rgba(255,196,64,1)'); seg(-0.4, -1.5, -0.4, 1.5, '40,24,20', 1, 1); }); }
    },
    gift({ s, now }) {
      // 一座现成的城，坡上一片葡萄架和橄榄树：灯一盏盏亮，果子一串串显出来，人坐在树下吃
      const t = ramp(s, 0.2, 6.4); day(0.24 + 0.38 * t); J.far(134, 0.8); J.ground(136, '#2d4a42', 0.4); knoll(90, 96, 230, 212, { c: '#2c4a44', terr: 3 }); city(96, 142, 0.46, now, { lit: t, open: 1 }); J.ground(208, '#2f4a40', 0.35); for (const [x, y, k] of [[250, 196, 0.9], [306, 188, 0.8], [360, 198, 0.95], [420, 190, 0.85], [-60, 206, 1], [490, 204, 1]]) { J.olive(x, y, k, now); for (let n = 0; n < 16; n++) { const v = cl(t * 20 - n); if (v <= 0) continue; const a = n * 2.4, q = Math.sqrt(RND[n + 700]); ell(x + Math.cos(a) * q * 20 * k, y - 32 * k + Math.sin(a) * q * 11 * k, 1.9, 2.5); fill(`rgba(206,220,120,${v})`); } }
      for (const [x, y] of [[-20, 246], [92, 264], [176, 244], [262, 268], [350, 248], [470, 262]]) { seg(x, y, x + 3, y - 26, '150,108,76', 1, 4); { const P = J.curve([x + 3, y - 24], [x + 16, y - 36], [x + 34, y - 22], [x + 48, y - 26]), Q = J.curve([x + 3, y - 24], [x - 12, y - 34], [x - 22, y - 20], [x - 34, y - 22]); for (const [F, d] of [[P, 1], [Q, 2]]) { const A = []; for (let q = 0; q <= 1.001; q += 0.1) A.push(F(q)); path(A); ink('150,108,76', 1, 2.4); for (let n = 1; n < 7; n++) { const [X, Y] = F(n / 7); ell(X, Y - 3, 6, 4.4, n); fill('#3f7a52'); ink('150,214,150', 0.6, 0.8); if (n % 2) { const v = cl(t * 6 - n * 0.5 - d * 0.4); for (let m = 0; m < 6; m++) { ell(X + ((m % 3) - 1) * 3 * (m < 3 ? 1 : 0.6), Y + 5 + Math.floor(m / 3) * 4, 2.2 * v, 2.2 * v); fill('rgba(176,110,206,1)'); } } } } } } for (const [x, y] of [[128, 278], [148, 270], [216, 262], [306, 280], [330, 270]]) light(x, y, 4.8, LAMP, 0.6 + 0.4 * t);
    },
    choose({ s, now }) {
      // 众人站在岔口：左边大河边的石像，右边山上的石柱和火，中间一条路通到金光；他们停着，三边轮流亮
      const q = cl(s / 6.6) * 3, lit = (n) => Math.max(0.22, 1 - Math.abs(q - 0.6 - n) * 1.1); day(0.26); J.far(148, 0.6); J.ground(150, '#263238', 0.4); above(200, 0.2 + 0.9 * (q > 2 ? ramp(q, 2, 2.7) : 0), now); const a = lit(0), b = lit(1), c = q > 2 ? ramp(q, 2, 2.7) : 0.12; shape([[L, 176], [-60, 164, 20, 172], [70, 178, 96, 196], [30, 214, L, 214]]); g.closePath(); fill('#1d4f86'); ink(PALE, 0.4, 1.1); fade(0.3 + 0.7 * a, () => { J.box(4, 202, 92, 9, '#5a4a4c', MUD, 1, 1.1); J.stele(28, 203, 0.95); J.stele(70, 203, 0.8); }); haze(50, 186, 84, 50, 1.3 * a, '150,180,240'); knoll(350, 142, 90, 206, { c: '#33363f', terr: 0 }); fade(0.3 + 0.7 * b, () => { J.stele(346, 146, 1); J.stele(382, 156, 0.8); J.fire(312, 164, 0.6 * b, now); }); haze(346, 146, 84, 50, 1.3 * b, FOE); { const A = [], B = []; for (let u = 0; u <= 1.001; u += 0.05) { const [x, y] = J.curve([200, 236], [176, 204], [232, 184], [206, 152])(u), w = lerp(19, 2.5, u ** 0.8); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#5c5254'); ink(MUD, 0.3 + 0.5 * c, 1); } haze(200, 172, 60, 60, 1.6 * c); aged(200, 224, now, 8.4); for (let n = 0; n < 54; n++) { const x = 72 + WIDE[n][0] * 256, y = 246 + WIDE[n][1] * 38; light(x + [-7, 7, 0][Math.min(2, Math.floor(q))], y, 4.2, LAMP, 0.8); }
    },
    house({ s, now }) {
      // 一间亮着门的屋子，约书亚的光走到门前站住，家里大大小小的光一个个出来站到他身边；金光从上面落在屋顶上
      const t = ramp(s, 0, 2.2), k = ramp(s, 1.8, 5.6); day(0.34); highland(now, 178, { tops: [98, 118, 96], near: 0 }); above(200, 0.4 + 0.6 * k, now); haze(200, 190, 150, 80, 0.5 + 0.8 * k); T.home(210, 226, 1.75, { lit: 0.6 + 0.4 * k }); J.olive(60, 232, 1.15, now); T.pot(302, 240, 26); aged(lerp(80, 168, t), lerp(270, 256, t), now, 9.4); [[206, 254, 6.6, '250,206,218'], [230, 260, 5.4, LAMP], [252, 254, 5.8, LAMP], [272, 262, 4.6, LAMP], [148, 270, 4, LAMP], [190, 274, 3.6, LAMP], [292, 256, 5, LAMP], [128, 262, 4.8, LAMP]].forEach(([x, y, r, c], n) => { const v = ramp(k, n * 0.09, n * 0.09 + 0.3); light(lerp(212, x, v), lerp(232, y, v), r * (0.6 + 0.4 * v), c, v); });
    },
    answer({ s, now }) {
      // 众人一片一片亮起来，像风吹过麦田；他们身后的地上，从埃及一路走来的长长脚印也亮着
      const t = ramp(s, 0, 5.6); valley(now, 0.34); above(200, 0.4 + 0.5 * t, now); prints((q) => J.curve([-420, 208], [-60, 190], [90, 214], [200, 232])(q), t, GOLD, 1.3, 0.018); oak(312, 212, 1.1, now); aged(200, 214, now, 8.6); for (let n = 0; n < 120; n++) { const x = -210 + BIG[n][0] * 840, y = 238 + BIG[n][1] * 46, v = ramp(t, cl((x + 100) / 640) * 0.6, cl((x + 100) / 640) * 0.6 + 0.3); light(x, y - 4 * Math.sin(Math.PI * v), 4.2, n % 4 ? LAMP : TRIBES[n % 12], 0.32 + 0.68 * v); }
    },
    holy({ s, now }) {
      // 金光忽然变得极亮、压得很低，山上冒烟；人群往后退开一大步，约书亚一个人站在中间
      const t = ramp(s, 0.6, 6.2); valley(now, 0.3); above(200, 0.8 + 0.3 * t, now); haze(200, 120, 250, 90, 1.7 * t, '255,226,150'); haze(200, 176, 160, 60, 1.2 * t); for (const x of [40, 366]) { smoke(x, 80, 80, now, 0.8 * t); J.fire(x, 82, 0.6 * t, now + x); } aged(200, 222, now, 9); for (let n = 0; n < 80; n++) { const e = n % 2 ? 1 : -1, u = n >> 1, x0 = 200 + e * (20 + (e > 0 ? HALF[u][0] : 1 - HALF[39 - u][0]) * 158), y = 238 + (e > 0 ? HALF[u][1] : HALF[39 - u][1]) * 46; light(x0 + e * 74 * t, y + 5 * t, 4.2, LAMP, 1 - 0.45 * t); }
    },
    witness({ s, now }) {
      // 退开的人又走回来，站得比先前还近；每个人那里升起一点光，都升到同一处
      const t = ramp(s, 0, 3), k = ramp(s, 2.4, 6); valley(now, 0.34); above(200, 0.8, now); aged(200, 214, now, 9); haze(200, 236, 180, 50, 1.1 * k); for (let n = 0; n < 80; n++) { const e = n % 2 ? 1 : -1, u = n >> 1, x0 = 200 + e * (20 + (e > 0 ? HALF[u][0] : 1 - HALF[39 - u][0]) * 158), y = 238 + (e > 0 ? HALF[u][1] : HALF[39 - u][1]) * 46, x = x0 + e * 74 * (1 - t); light(x, y, 4.3, LAMP, 0.55 + 0.45 * t); if (n % 2 === 0 || n % 5 === 0) { const q = (RND[n + 300] + now * 0.14) % 1; light(lerp(x, 200 + (x - 200) * 0.25, q), lerp(y, 70, q), 1.9, GOLD, k * Math.sin(Math.PI * q)); } }
    },
    away({ s, now }) {
      // 人把家里藏着的小石像、小铜牛搬出来，搁进树下的坑里；坑填平了，人都转过来朝着金光
      const t = ramp(s, 0, 3.6), k = ramp(s, 3.6, 5.4); valley(now, 0.34); oak(290, 218, 1.3, now); above(110, 0.3 + 0.7 * k, now); path([[226, 247], [246, 241], [262, 243], [290, 239], [322, 242], [348, 248], [342, 262], [318, 268], [296, 266], [262, 271], [240, 264]]); g.closePath(); fill('#0d0e14'); ink(MUD, 0.6, 1.2); for (let n = 0; n < 11; n++) { ell(348 + (n % 4) * 10 - Math.floor(n / 4) * 2, 262 - Math.floor(n / 4) * 6, 9, 5.5); fill(n % 2 ? '#54473f' : '#483c38'); } for (let n = 0; n < 8; n++) { const v = ease(cl(t * 1.7 - n * 0.09)), x = lerp(20 + n * 22, 250 + (n % 4) * 25, v), y = lerp(258 + (n % 2) * 14, 254 + Math.floor(n / 4) * 8, v), a = 1 - ramp(k, 0.1, 0.5); at(x, y, 1.3 * ramp(v, 0.7, 1), () => { g.scale(0.44, 0.44); g.save(); g.globalAlpha *= a; if (n % 3 === 1) { shape([[-18, 0], [-18, -20, -16, -26], [0, -30, 16, -27], [24, -40, 30, -34], [32, -24, 22, -18], [20, -8, 18, 0]]); g.closePath(); fill('#a8753c'); ink('255,214,140', 1, 3); } else { shape([[-11, 0], [-13, -26, -9, -46], [0, -56, 9, -46], [13, -24, 11, 0]]); g.closePath(); fill('#77707e'); ink(STONE, 1, 3); } g.restore(); }); light(lerp(x - 10, 56 + n * 23 + RND[n] * 10, k), lerp(y + 14, 258 + RND[n + 7] * 22, k), 4.6, LAMP, 1); } fade(k, () => { for (let n = 0; n < 40; n++) { const an = n * 2.4, q = Math.sqrt((n + 0.5) / 40); ell(288 + Math.cos(an) * q * 60, 255 + Math.sin(an) * q * 13, 13, 6); fill(n % 2 ? '#40403c' : '#483f3a'); } for (let n = 0; n < 13; n++) J.boulder(238 + RND[n + 800] * 100, 247 + RND[n + 820] * 20, 0.12 + RND[n + 840] * 0.14, n); }); haze(130, 262, 130, 36, 1.1 * k); aged(110, 226, now, 8.6);
    },
    stone({ s, now }) {
      // 大橡树下：大石头由几个人撬着慢慢立起来；前面石板上摊着写好的皮卷
      const t = ramp(s, 0.4, 5.2); valley(now, 0.42); above(200, 0.6, now); oak(236, 224, 1.9, now); witness(176, 246, 1, t, 0.8 * ramp(s, 4.4, 6.4)); for (let n = 0; n < 6; n++) light(lerp(100, 116, t) + [14, 0, -16, 8, -6, -24][n], 238 + [0, -5, 4, 13, 17, 11][n], 5, LAMP, 1); if (t < 0.98) for (const y of [0, 8]) seg(124, 236 + y, 170, 252 - 26 * t, WOOD, 1, 3); aged(252, 252, now, 9); { J.sheet(326, 278, 0.52, ramp(s, 0, 4)); haze(326, 262, 60, 26, 0.7); seg(286, 282, 270, 262, '206,170,120', 1, 1.8); } mob(40, 268, 60, 7, 12, LAMP, { seed: 3, r: 4.2 }); mob(420, 264, 46, 9, 12, LAMP, { seed: 13, r: 4.2 });
    },
    heard({ s, now }) {
      // 夜里，说过的话像一粒粒金光，从人群和天上飘过来，都落进石头里；石头从里面透出淡淡的光
      const t = ramp(s, 1.4, 6.6); valley(now, 0.22); above(200, 0.7, now); oak(264, 224, 1.9, now); witness(200, 252, 1.25, 1, 0.2 + 1.3 * t); for (let n = 0; n < 44; n++) { const q = (n / 44 + now * 0.13) % 1, a = RND[n] * Math.PI, x0 = n % 2 ? 200 + Math.cos(a) * 190 : 60 + RND[n + 50] * 280, y0 = n % 2 ? 262 : 40, w = ease(q); light(lerp(x0, 200 + (RND[n + 90] - 0.5) * 26, w), lerp(y0, 214 + (RND[n + 120] - 0.5) * 40, w), 2.2, GOLD, Math.sin(Math.PI * q)); } for (const e of [-1, 1]) for (let n = 0; n < 16; n++) light(200 + e * (72 + (e > 0 ? FEW[n][0] : 1 - FEW[n][0]) * 160), 254 + (e > 0 ? FEW[n][1] : 1 - FEW[n][1]) * 30, 4.2, LAMP, 0.85);
    },
    home({ s, now }) {
      // 从高处看：石头和橡树在中间，各色的光沿着几条路散开，走到哪里，哪里的灯就亮
      const t = ramp(s, 0, 6); day(0.46); const P = terrain(now, { az: 'S', l: [0.12, 0.98], d: [0.14, 0.94], top: 112, amp: 36, c: 0.7 }, { houses: 0 }), C = [0.47, 0.56], G = [['judah', 0.4, 0.24], ['simeon', 0.3, 0.17], ['benjamin', 0.56, 0.42], ['dan', 0.24, 0.42], ['asher', 0.36, 0.86], ['zebulun', 0.44, 0.76], ['naphtali', 0.56, 0.86], ['issachar', 0.57, 0.68], ['reuben', 0.8, 0.3], ['gad', 0.8, 0.52], ['manasseh', 0.8, 0.78], ['ephraim', 0.4, 0.5]]; { const [X, Y] = P(...C, 0); haze(X, Y - 10, 60, 34, 1.2); } G.forEach(([c, x, y], i) => { const col = TRIBE[c], F = (q) => P(lerp(C[0], x, q), lerp(C[1], y, q), 0), [X, Y, k] = F(1), v = ramp(t, 0.72, 1); prints((q) => F(q).slice(0, 2), t, col, 0.8, 0.09); haze(X, Y - 6, 40, 22, 1.3 * v, col); J.hamlet(X, Y, 0.3 * k, now, v, 3); for (let m = 0; m < 4; m++) { const [a, b] = F(cl(t * 1.04 - m * 0.05)); light(a, b - 4, 3.4, col, 1); } }); { const [X, Y] = P(...C, 0); oak(X + 8, Y + 2, 0.5, now); witness(X - 8, Y + 5, 0.24, 1); }
    },
    joshua({ s, now }) {
      // 傍晚的山坡，约书亚的光慢慢熄成一圈；洞口的石头一块块堆上，杖靠在旁边，人站着送他
      const d = ramp(s, 0.4, 2.8), k = ramp(s, 3, 6.4); day(0.42 - 0.2 * d); haze(330, 150, 200, 70, 1 - 0.7 * d, '255,150,96'); highland(now, 176, { tops: [84, 112, 96], near: 0 }); J.olive(330, 214, 1.1, now); cave(170, 226, 1.12, k, 0); aged(262, 238, now, 9, 1 - d); seg(279, 260, 277, 224, '176,124,78', d, 2.6); out(262, 238, 9, GOLD, d); above(262, 0.5 * d, now); for (let n = 0; n < 24; n++) light(40 + WIDE[n][0] * 330, 262 + WIDE[n][1] * 25, n % 5 ? 4.2 : 5.4, LAMP, 0.9 - 0.25 * d);
    },
    served({ s, now }) {
      // 一年一年过去：坛上的火一直点着，长老们坐在前面，太阳升了又落；长老一位位成了圈，火还亮着
      const c = cl(s / 6.6) * 3, d = Math.min(2, Math.floor(c)), q = Math.min(1, c - d); day(0.3 + 0.3 * Math.sin(Math.PI * q)); { const x = lerp(20, 390, q), y = 150 - 86 * Math.sin(Math.PI * q); haze(x, y, 80, 60, 0.9, '255,206,140'); ell(x, y, 11, 11); fill('rgba(255,222,160,0.95)'); } highland(now, 176, { tops: [98, 118, 96], near: 0 }); J.altar(200, 222, 0.95, now, { fire: 0.9, smoke: 0.8 }); haze(200, 200, 120, 60, 1); for (let n = 0; n < 9; n++) { const x = 72 + n * 32, y = 240 + Math.abs(n - 4) * -3 + 8, v = n % 2 ? 0 : ramp(s, 1.4 + n * 0.55, 2.4 + n * 0.55); J.mat(x, y + 7, 20); elder(x, y, 5.6, 1 - v); out(x, y, 5.4, LAMP, v); } for (let n = 0; n < 34; n++) light(-90 + WIDE[n][0] * 590, 266 + WIDE[n][1] * 20, 3.9, n % 5 ? LAMP : TRIBES[n % 12], 0.9);
    },
    joseph({ s, now }) {
      // 一条很长的脚印从左边的埃及一直通到示剑的山边；一点金光的圈停在石洞里，石头堆上，坡上长出嫩绿
      const t = ramp(s, -0.3, 3.6), k = ramp(s, 3.6, 6.4); valley(now, 0.42); fade(0.75, () => { H.pylon(-120, 196, 0.42, 1); J.datePalm(-64, 198, 0.6, now); }); J.city(98, 178, 0.32, now, { lit: 0.8 }); cave(282, 224, 1.05, k, 0.9 * ramp(t, 0.8, 1) * (1 - k)); const P = J.curve([-150, 214], [10, 280], [120, 236], [250, 246]); prints(P, t, GOLD, 1.3, 0.025); const [x, y] = P(t); for (let n = 0; n < 14; n++) light(x - 44 + FEW[n][0] * 74 - 26 * k, y + 6 + FEW[n][1] * 26, 4.4, n % 2 ? TRIBE.ephraim : TRIBE.manasseh, 1); out(lerp(x + 20, 283, ramp(t, 0.86, 1)), lerp(y - 8, 210, ramp(t, 0.86, 1)), 7, GOLD, 1 - ramp(k, 0.4, 0.8)); J.tufts(230, 46, now, 60 * k, '176,224,166'); above(282, 0.7 * k, now);
    },
    eleazar({ s, now }) {
      // 另一座山冈：珊瑚橙的光熄成一圈，非尼哈站在旁边；洞口封好，天边亮起来，山谷里的灯都还亮着
      const d = ramp(s, 0.2, 2.2), k = ramp(s, 2, 4.8), m = ramp(s, 4, 6.8); day(0.3 + 0.5 * m); haze(60, 158, 260, 80, 1.1 * m, '255,180,120'); J.far(158, 0.8); for (let n = 0; n < 7; n++) J.hamlet(-140 + n * 74, 184 + (n % 2) * 8, 0.42, now, 0.9, 3); J.ground(206, '#33484a', 0.4); cave(300, 216, 0.82, k, 0); one(206, 228, ELEAZAR, 8, 1 - d, now); out(206, 228, 8, ELEAZAR, d); haze(166, 236, 54, 34, 0.8, PRIEST); priest(166, 234, 8); J.olive(60, 236, 1.2, now); for (let n = 0; n < 16; n++) light(70 + FEW[n][0] * 250, 262 + FEW[n][1] * 24, 4.3, n % 4 ? LAMP : PRIEST, 0.75 + 0.25 * m);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
