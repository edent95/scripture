// 《约书亚记》第 19 章故事版的画面：西缅、西布伦、以萨迦、亚设、拿弗他利、但六个支派依次抽签；约书亚最后得了亭拿西拉。
// 每个支派画自己那片地的样子：干地、日出的山口、平原、海岸、橡树和湖、西边低地。抽到的签是一颗那个颜色的石子，先落下来，地才亮。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ELEAZAR, MUD, STONE, TRIBE, WOOD } from './legacy/joshua-1.js';
import { EARTHY, LANDS, landProps } from './legacy/joshua-17.js';
import { SEVEN, trails } from './joshua-18.js';

const RND = (() => { const r = seeded(1919); return Array.from({ length: 900 }, () => r()); })();
export const BEATS = [
  { at: '第二个签抽出来，是西缅的', set: 'simeon', dur: 7, p: {} },
  { at: '他们的城在南地', set: 'negev', dur: 7, p: {} },
  { at: '第三个签是西布伦的', set: 'zebulun', dur: 7.5, p: {} },
  { at: '他们有十二座城', set: 'bethlehem', dur: 6.5, p: {} },
  { at: '第四个签是以萨迦的', set: 'issachar', dur: 7.5, p: {} },
  { at: '第五个签是亚设的', set: 'asher', dur: 7.5, p: {} },
  { at: '从撒拿音的橡树起', set: 'oak', dur: 7, p: {} },
  { at: '他们有好些坚固的城', set: 'lake', dur: 7, p: {} },
  { at: '第七个签是但支派的', set: 'dan', dur: 7, p: {} },
  { at: '和利善（在最北边）交战', set: 'leshem', dur: 7, p: {} },
  { at: '把利善改名叫但', set: 'rename', dur: 6, p: {} },
  { at: '以色列人才在他们中间给了约书亚一份产业', set: 'whole', dur: 7.5, p: {} },
  { at: '他把那座城建造起来', set: 'build', dur: 8, p: {} },
  { at: '在会幕门口，把抽签的事做完了', set: 'done', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, ell, fill, ink, path, seg, light, at } = K, J = landProps(K), { T, above, city, day, elder, fade, fire, foe, hamlet, haze, highland, joshua, knoll, mob, one, prints, quad, shape, smoke, sun, terrain, tufts } = J, { line, poly } = trails(K);
  /** 抽到的石子从上面落到 (x, y)，落稳了地才亮；返回地亮了几成 */
  const drop = (x, y, c, s) => { const v = cl(s / 0.9), Y = lerp(y - 130, y, v * v); haze(x, Y, 50, 34, 1.2, c); J.stoneOf(x, Y, 1.5, c); return ramp(s, 0.9, 5.6); };
  const crowdOf = (x, y, w, h, n, c, a, seed) => mob(x, y, w, h, n, c, { seed, r: 3.8, a });
  const water = (pts, now, seed = 0, y0 = 0, y1 = 300) => { shape(pts); g.closePath(); fill('#1f4f86'); g.save(); shape(pts); g.closePath(); g.clip(); for (let n = 0; n < 60; n++) { const x = L + RND[n + seed] * (R - L), y = lerp(y0, y1, RND[n + 60 + seed]); shape([[x - 13, y], [x - 6, y - 2.4 - Math.sin(now + n), x, y], [x + 6, y + 2.4, x + 13, y]]); ink(LAMP, 0.42, 1); } g.restore(); shape(pts); ink('236,240,250', 0.8, 1.8); };
  return {
    simeon({ s, now }) {
      // 从南边看：犹大的地是亮的，正中间慢慢分出一块西缅的颜色
      day(0.42); const t = ramp(s, 1.2, 5), P = terrain(now, { az: 'S', l: [0.02, 0.86], d: [-0.06, 0.5], top: 104, amp: 50, c: 1 }, { lit: { judah: 0.75, simeon: 1 }, tint: { simeon: LANDS.judah.split(',').map((v, i) => Math.round(lerp(+v, +TRIBE.simeon.split(',')[i], t))).join(',') } }), [x, y] = P(0.38, 0.07); haze(x, y, 130, 46, 0.9 * t, TRIBE.simeon); J.stoneOf(x, lerp(-20, y, cl(s / 1.1) ** 2), 1.6, TRIBE.simeon); crowdOf(x, y + 16, 60, 9, 18, TRIBE.simeon, t, 3);
    },
    negev({ s, now }) {
      // 干地：黄褐的矮丘、稀稀的灌木、一口井；十七处小村一处处亮
      day(0.5); J.ridge(140, 40, { seed: 3, c: '#4a3c3c' }); J.ground(138, '#4a3d38', 0.4); for (let r = 0; r < 4; r++) { const y = 158 + r * 32; shape([[L, y + 6], [-200, y - 8, 0, y + 4], [200, y + 14, 380, y], [600, y - 10, R, y + 5]]); ink(EARTHY, 0.3, 1.1); } for (let n = 0; n < 30; n++) T.shrub(L * 0.5 + RND[n] * 760, 156 + RND[n + 30] * 126, 0.4 + RND[n + 60] * 0.35); const N = cl(s / 6.2) * 17; Array.from({ length: 17 }, (_, i) => { const row = i < 6 ? 0 : i < 11 ? 1 : 2; return [[-60 + i * 92, 168], [-20 + (i - 6) * 108, 212], [-70 + (i - 11) * 96, 262]][row].map((v, q) => v + (RND[i + 100 + q * 20] - 0.5) * (q ? 14 : 34)).concat([0.36 + row * 0.13, i]); }).forEach(([x, y, k, i]) => { const v = cl(N - ((i * 7) % 17)); haze(x, y - 6, 60 * k + 10, 26 * k + 6, v, TRIBE.simeon); hamlet(x, y, k, now, v, 2); crowdOf(x, y + 8 * k + 4, 20 * k, 3, 3, TRIBE.simeon, v, i); });
      // 井：石头垒的井栏，旁边搁着绳子、水罐和饮羊的石槽
      { const X = 214, Y = 250; shape([[X - 20, Y - 15], [X - 22, Y - 4, X - 19, Y + 3], [X, Y + 10, X + 19, Y + 3], [X + 22, Y - 4, X + 20, Y - 15]]); g.closePath(); fill('#5a5468'); ink(STONE, 1, 1.3); for (let r = 0; r < 3; r++) for (let m = 0; m < 5; m++) { const q = -16 + m * 8 + (r % 2) * 4; ell(X + q, Y - 10 + r * 6 + (1 - (q / 20) ** 2) * 3, 3.8, 2.7); fill(r % 2 ? '#6a6276' : '#524c62'); ink(STONE, 0.6, 0.8); } ell(X, Y - 15, 20, 4.4); fill('#0a0e1a'); ink(STONE, 1, 1.6); seg(X - 26, Y - 26, X + 25, Y - 22, WOOD, 1, 2.6); seg(X - 24, Y + 2, X - 26, Y - 28, WOOD, 1, 2.4); seg(X + 23, Y + 2, X + 25, Y - 25, WOOD, 1, 2.4); seg(X + 2, Y - 24, X + 2, Y - 12, '226,206,170', 0.9, 1.1); K.jar(X + 40, Y + 8, 17); }
    },
    zebulun({ s, now }) {
      // 从中间一座小城起，金线往左走到河边，往右走向慢慢升起来的太阳
      const t = drop(196, 214, TRIBE.zebulun, s), up = ramp(s, 1.6, 6.4); day(0.3 + 0.45 * up); fade(up, () => sun(330, lerp(156, 108, up), 17, now, 1)); J.far(150, 0.8); J.ground(152, '#2c4442', 0.4); knoll(80, 116, 170, 190, { c: '#2c4a50', terr: 3 }); knoll(430, 132, 130, 190, { c: '#33504e', terr: 3 }); J.ground(190, '#294240', 0.4); haze(200, 226, 220, 60, 0.8 * t, TRIBE.zebulun); { const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push([lerp(58, 24, q) + Math.sin(q * 6) * 12, lerp(168, 330, q)]); path(A); ink('44,110,184', 1, 13); path(A); ink(LAMP, 0.6, 1); } J.stoneOf(196, 214, s < 0.9 ? 0.01 : 1.5, TRIBE.zebulun); T.home(168, 204, 0.55, { lit: t }); T.home(230, 208, 0.5, { lit: t }); line(poly([[196, 228], [150, 238], [104, 230], [50, 234]]), t); line(poly([[196, 228], [250, 238], [310, 226], [360, 214], [430, 206]]), t); T.home(330, 214, 0.46, { lit: ramp(t, 0.6, 0.9) }); T.home(372, 208, 0.42, { lit: ramp(t, 0.8, 1) }); J.olive(260, 262, 0.9, now); J.olive(120, 266, 0.8, now); crowdOf(196, 254, 54, 9, 14, TRIBE.zebulun, t, 30);
    },
    bethlehem({ s, now }) {
      // 山坳里的一座小城，屋子一间一间亮，田里有麦子
      const n = cl(s / 5) * 9; day(0.5); highland(now, 160, { tops: [70, 86, 78], near: 0 }); [[128, 206, 0.7], [204, 196, 0.66], [282, 206, 0.7], [90, 240, 0.86], [178, 236, 0.86], [268, 242, 0.86], [342, 236, 0.8], [-60, 226, 0.8], [440, 230, 0.8]].forEach(([x, y, k], i) => { const v = cl(n - i); haze(x, y - 10, 50, 26, 0.9 * v, TRIBE.zebulun); T.home(x, y, k, { lit: v }); light(x + 26 * k, y + 9, 4.6, TRIBE.zebulun, v); }); for (let r = 0; r < 3; r++) for (let m = 0; m < 70; m++) { const x = -160 + m * 10 + (r % 2) * 5 + RND[m] * 4, y = 266 + r * 9; seg(x, y, x + 1.5, y - 11, EARTHY, 0.85, 1.1); ell(x + 1.8, y - 13, 1.4, 3); fill(`rgba(${EARTHY},0.95)`); }
    },
    issachar({ s, now }) {
      // 一望平的麦田，边上一座孤零零的圆山；右边远处是约旦河；田从近到远一片片亮
      const t = drop(96, 262, TRIBE.issachar, s); day(0.52); J.far(150, 0.7); J.ground(152, '#2f4038', 0.4); { const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push([lerp(340, 420, q) + Math.sin(q * 8) * 9, lerp(153, 212, q)]); path(A); ink('44,110,184', 1, 7); path(A); ink(LAMP, 0.7, 1); } for (let r = 0; r < 7; r++) { const y0 = 162 + r * r * 2 + r * 8, y1 = 162 + (r + 1) ** 2 * 2 + (r + 1) * 8 - 2, z = 0.5 + r * 0.2; let x = -190 - RND[r + 300] * 60; for (let m = 0; x < 620; m++) { const w = (34 + RND[r * 17 + m + 310] * 62) * z, sl = (x + w / 2 - 200) * 0.05, v = ramp(t, (6 - r) * 0.11, (6 - r) * 0.11 + 0.3), k = RND[r * 17 + m + 450], c = k < 0.5 ? '196,162,84' : k < 0.8 ? '112,140,82' : '120,92,66'; shape([[x + sl, y1], [x - sl * 0.2, y0 + 1 + k * 2], [x + w * 0.5, y0 - 2 + k * 3, x + w - 3 - sl * 0.2, y0], [x + w - 3 + sl, y1 - 1]]); g.closePath(); fill(`rgba(${c},${0.12 + 0.6 * v})`); for (let q = 1; q < 6; q++) seg(x + sl + (w * q) / 6, y1 - 1, x - sl * 0.2 + (w * q) / 6 + k * 3, y0 + 2, k < 0.5 ? '240,206,130' : '160,200,130', 0.1 + 0.45 * v, 0.9); x += w; } }
      { const P = []; for (let q = -1; q <= 1.001; q += 0.08) P.push([176 + q * 74, 192 - 82 * Math.cos(q * 1.5) ** 0.8]); path([...P, [252, 194], [100, 194]]); g.closePath(); fill('#38564c'); path(P); ink('190,220,200', 0.9, 1.4); for (let n = 0; n < 46; n++) { const q = RND[n + 200] * 1.7 - 0.85, h = 82 * Math.cos(q * 1.5) ** 0.8; J.wood(176 + q * 70, 194 - RND[n + 260] * (h - 8), 11, n, 0.9); } } haze(176, 140, 110, 60, 0.6 * t, TRIBE.issachar); for (const [x, y, k] of [[270, 214, 0.5], [326, 246, 0.66], [30, 226, 0.55]]) hamlet(x, y, k, now, t, 3); crowdOf(212, 258, 60, 10, 18, TRIBE.issachar, t, 60); if (s >= 0.9) J.stoneOf(96, 262, 1.5, TRIBE.issachar); else drop(96, 262, TRIBE.issachar, s);
    },
    asher({ s, now }) {
      // 从南往北看海岸：左边是海，一道迦密山伸进海里，沿岸一座座城亮到远处，最远两座大城
      const n = cl((s - 0.8) / 5.4) * 6, t = ramp(s, 0.8, 6); day(0.5); J.far(142, 0.8); J.ground(142, '#2f4540', 0.4); water([[L, 143], [150, 143], [176, 156, 158, 172], [128, 186, 150, 206], [190, 226, 130, 250], [70, 268, 40, 340], [L, 340]], now, 0, 146, 300); knoll(330, 96, 200, 178, { c: '#2f4c4a', terr: 3 }); J.ground(300, '#2c4240', 0); shape([[176, 212], [230, 178, 330, 180], [430, 176, R, 170], [R, 250], [420, 252, 300, 246], [220, 240, 176, 212]]); g.closePath(); fill('#3a5a50'); ink(PALE, 0.8, 1.3); for (let m = 0; m < 26; m++) J.wood(236 + RND[m] * 260, 200 + RND[m + 30] * 36, 15, m); haze(260, 206, 240, 70, 1.3 * t, TRIBE.asher); mob(250, 222, 70, 9, 16, TRIBE.asher, { seed: 240, r: 4, a: t }); [[108, 160, 0.3, 5], [196, 156, 0.28, 4], [224, 170, 0.22, 3], [226, 266, 0.5, 0], [320, 274, 0.5, 1], [118, 290, 0.5, 2]].forEach(([x, y, k, i]) => { const v = cl(n - i); if (i === 5) { ell(x, y + 2, 38, 7); fill('#4a4452'); ink('236,240,250', 0.9, 1.4); } haze(x, y - 16 * k, 150 * k, 66 * k, 1.5 * v, TRIBE.asher); city(x, y, k, now, { lit: v, open: v }); }); for (const [x, y, k] of [[20, 190, 0.6], [-40, 232, 0.9]]) at(x + Math.sin(now * 0.4 + x) * 5, y, 0, () => { g.scale(k, k); shape([[-24, -6], [0, 8, 26, -8]]); shape([[-24, -7], [-14, 5, 2, 5], [16, 5, 26, -9], [0, -2, -24, -7]]); g.closePath(); fill('#5a4230'); ink(WOOD, 1, 1.4); seg(0, 0, 0, -34, WOOD, 1, 1.8); quad([[-15, -32], [15, -32], [13, -11], [-13, -11]], '#8a7a62', '250,236,206', 1, 1); }); if (s < 1.4) { const v = cl(s / 0.9); J.stoneOf(280, lerp(90, 226, v * v), 1.5 * (1 - ramp(s, 1, 1.4)) + 0.01, TRIBE.asher); }
    },
    oak({ s, now }) {
      // 一棵很大的橡树，边界的金线从树下起，下坡走到约旦河
      const t = drop(150, 268, TRIBE.naphtali, s); day(0.44); J.far(148, 0.8); J.ground(150, '#263c3e', 0.3); knoll(30, 110, 220, 200, { c: '#2c484a', terr: 3 }); J.ground(196, '#2a423e', 0.4); { const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push([lerp(330, 300, q) + Math.sin(q * 7) * 14, lerp(186, 330, q)]); path(A); ink('44,110,184', 1, 24); path(A); ink(LAMP, 0.55, 1.2); for (const [x, y] of A) for (const e of [-1, 1]) J.rush(x + e * 16, y + 2, 12, now, x | 0); } haze(96, 180, 130, 90, 0.8 * t, TRIBE.naphtali); J.oak(96, 246, 1.55, now); line(poly([[112, 250], [160, 262], [206, 244], [256, 252], [308, 240]]), t); crowdOf(200, 226, 40, 8, 12, TRIBE.naphtali, t, 90); if (s >= 0.9) J.stoneOf(150, 268, 1.5, TRIBE.naphtali); else drop(150, 268, TRIBE.naphtali, s);
    },
    lake({ s, now }) {
      // 群山抱着的一片湖，湖边一座座有墙的城亮起来，灯影落在水里
      const n = cl(s / 5.4) * 6; day(0.34); J.ridge(142, 60, { seed: 5 }); J.ground(140, '#2b4140', 0.3); const W = [[40, 186], [90, 164, 200, 164], [316, 164, 364, 188], [392, 214, 330, 236], [220, 262, 96, 238], [4, 220, 40, 186]]; water(W, now, 200, 166, 250); [[112, 166, 0.3], [286, 166, 0.3], [18, 200, 0.42], [388, 204, 0.42], [90, 270, 0.52], [306, 272, 0.52]].forEach(([x, y, k], i) => { const v = cl(n - i); haze(x, y - 16 * k, 120 * k, 54 * k, v, TRIBE.naphtali); city(x, y, k, now, { lit: v }); if (i < 4) { haze(x, y + 12, 34, 8, 0.6 * v, '255,206,122'); } }); crowdOf(200, 282, 60, 5, 14, TRIBE.naphtali, cl(n / 4), 120);
    },
    dan({ s, now }) {
      // 从山上往西看：低处的丘陵一层层下去，尽头是海，海边港口亮着灯
      const t = drop(206, 264, TRIBE.dan, s); day(0.46); g.fillStyle = '#1f4f86'; g.fillRect(L, 122, R - L, 30); for (let n = 0; n < 30; n++) { const x = L + RND[n] * (R - L); seg(x, 126 + RND[n + 30] * 20, x + 22, 126 + RND[n + 30] * 20, LAMP, 0.4, 1); } J.ground(148, '#38493f', 0.4); T.home(196, 150, 0.32, { lit: 1 }); T.home(214, 151, 0.3, { lit: 1 }); T.home(180, 151, 0.28, { lit: 1 }); haze(198, 142, 50, 18, 1, '255,214,140'); [[60, 158, 150, 188], [320, 154, 170, 188], [190, 172, 160, 216], [20, 186, 170, 240], [380, 190, 170, 240]].forEach(([x, top, w, gy], i) => knoll(x, top, w, gy, { c: ['#34524c', '#34524c', '#2f4a48', '#2a4442', '#2a4442'][i], terr: 2 })); J.ground(238, '#273c3c', 0.3); [[48, 176, 0.34], [330, 172, 0.34], [190, 190, 0.42], [18, 206, 0.46], [372, 208, 0.46], [118, 232, 0.5], [280, 234, 0.5]].forEach(([x, y, k], i) => { const v = ramp(t, 0.8 - i * 0.12, 1 - i * 0.1); haze(x, y - 8, 80 * k + 16, 34 * k + 8, v, TRIBE.dan); hamlet(x, y, k, now, v, 3); }); crowdOf(206, 250, 90, 5, 16, TRIBE.dan, t, 150); if (s >= 0.9) J.stoneOf(206, 268, 1.5, TRIBE.dan); else drop(206, 268, TRIBE.dan, s);
    },
    leshem({ s, now }) {
      // 雪山脚下的一座城，淡紫的队伍拿着矛走上来，城里暗红的灯一盏盏灭
      const t = ramp(s, 0, 4), k = ramp(s, 3.4, 6.4); day(0.24); snow(178); J.ground(178, '#273a3c', 0.4); mob(lerp(-60, 82, t), lerp(270, 250, t), 62, 16, 34, TRIBE.dan, { seed: 170, r: 4.6, arms: 18 }); city(280, 236, 0.86, now, { lit: 1 - k, open: ramp(s, 3.6, 4.6), windows: ['236,104,84', '255,150,104'] }); for (let n = 0; n < 12; n++) { const v = ramp(s, 3.4 + n * 0.2, 4.2 + n * 0.2); foe(206 + n * 13, 174 + (n % 2) * 3, 3.8, 1 - v); J.out(206 + n * 13, 174 + (n % 2) * 3, 3.4, '206,96,86', v * 0.8); } prints((q) => [lerp(-80, 130, q), 274], t, TRIBE.dan, 1.2, 0.05);
    },
    rename({ s, now }) {
      // 同一座城：窗里的灯换成淡紫，人住进去，门开着，泉水从城边流过
      const t = ramp(s, 0.2, 4.8); day(0.3 + 0.25 * t); snow(178); J.ground(178, '#2b4240', 0.4); { const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push([lerp(150, 60, q) + Math.sin(q * 6) * 12, lerp(188, 330, q)]); path(A); ink('70,140,210', 1, 9); path(A); ink(LAMP, 0.8, 1.1); } haze(280, 190, 170, 70, 0.9 * t, TRIBE.dan); city(280, 236, 0.86, now, { lit: t, open: t, windows: ['214,196,255', '255,214,160'] }); for (let n = 0; n < 26; n++) { const v = ease(cl(t * 1.7 - RND[n] * 0.7)), [gx, gy] = J.gateOf(280, 236, 0.86), x0 = 150 + RND[n + 40] * 230, y0 = 254 + RND[n + 80] * 26, home = n % 2; light(home ? lerp(x0, gx, v) : x0, home ? lerp(y0, gy - 8, v) : y0, 4.3, TRIBE.dan, home ? 1 - ramp(v, 0.85, 1) : 0.5 + 0.5 * t); }
    },
    whole({ s, now }) {
      // 从海上看整片地：各支派的地一块接一块亮，最后中间山里一小块金色
      const order = ['judah', 'ephraim', 'manasseh', 'benjamin', 'simeon', 'zebulun', 'issachar', 'asher', 'naphtali', 'dan', 'leshem'], n = cl(s / 4.6) * 11, lit = { reuben: 0.7, gad: 0.7, emanasseh: 0.7, joshua: 0 }; order.forEach((o, i) => { lit[o] = 0.85 * cl(n - i); }); const t = ramp(s, 4.8, 6.6); day(0.46); const P = terrain(now, { az: 'S', l: [0, 0.95], d: [-0.06, 1.06], top: 112, amp: 32, c: 0.7 }, { lit, tint: { joshua: TRIBE.ephraim } }), [x, y] = P(0.45, 0.49, 0.04); haze(x, y, 70, 40, 1.6 * t); joshua(lerp(x - 40, x, t), y - 6, 7, now, t);
    },
    build({ s, now }) {
      // 山坡上，约书亚的光在石头中间，屋子一间一间垒起来，最后成了一座小城
      const n = cl(s / 6.6) * 8; day(0.5); highland(now, 170, { tops: [74, 96, 80], near: 0 }); knoll(200, 134, 250, 244, { c: '#35525a', terr: 4 }); J.ground(244, '#2a403e', 0.3); [[200, 164, 0.62], [142, 178, 0.66], [262, 178, 0.66], [92, 204, 0.72], [172, 204, 0.76], [252, 206, 0.76], [326, 208, 0.7], [214, 236, 0.84]].forEach(([x, y, k], i) => { const v = cl(n - i); if (v <= 0) { for (let m = 0; m < 5; m++) J.boulder(x - 20 + m * 10, y + (m % 2) * 4, 0.34, i * 5 + m); return; } if (v < 1) { g.save(); g.beginPath(); g.rect(x - 70, y - 50 * k * 1.1 * v, 140, 80); g.clip(); T.home(x, y, k, { lit: 0 }); g.restore(); } else T.home(x, y, k, { lit: 1 }); }); const i = Math.min(7, Math.floor(n)), at0 = [[200, 164], [142, 178], [262, 178], [92, 204], [172, 204], [252, 206], [326, 208], [214, 250]], a = at0[Math.max(0, i - 1)], b = at0[i], q = ease(cl((n - i) * 2)); joshua(lerp(a[0], b[0], q) + 34, lerp(a[1], b[1], q) + 6, 8.6, now); mob(200, 270, 120, 8, 16, TRIBE.ephraim, { seed: 200, r: 4 });
    },
    done({ s, now }) {
      // 帐幕门口：罐子倒过来是空的，一群群人各带着自己的颜色往四面走开，路上留着脚印
      const t = ramp(s, 0.6, 6.4); J.shiloh(now, { at: [150, 206], z: 7.6, altar: 0, day: 0.5 }); above(170, 0.6, now); J.lots(214, 238, 0.9, ramp(s, 0, 1.4)); one(262, 216, ELEAZAR, 6.6, 1, now); joshua(296, 218, 8.6, now); for (let n = 0; n < 5; n++) elder(326 + (n % 3) * 15, 212 + Math.floor(n / 3) * 12 + RND[n] * 3, 4.8); const TO = [[-70, 226], [-30, 262], [60, 282], [140, 290], [340, 286], [430, 262], [470, 230]]; SEVEN.forEach((nm, i) => { const [a, b] = TO[i], x = lerp(214, a, t), y = lerp(252, b, t); prints((q) => [lerp(214, x, q), lerp(256, y + 6, q)], 1, TRIBE[nm], 1, 0.09); mob(x, y, 20, 7, 8, TRIBE[nm], { seed: i * 9, r: 4.2 }); });
    },
  };
  /** 北边的雪山 */
  function snow(gy) { const P = [[L, gy - 20], [-260, gy - 44], [-170, gy - 30], [-90, gy - 62], [-40, gy - 56], [10, gy - 84], [36, gy - 80], [74, gy - 112], [98, gy - 103], [126, gy - 117], [160, gy - 100], [192, gy - 106], [232, gy - 78], [262, gy - 84], [320, gy - 52], [380, gy - 58], [470, gy - 34], [620, gy - 42], [R, gy - 16]]; path([...P, [R, gy + 2], [L, gy + 2]]); g.closePath(); fill('#3a4a5e'); path(P); ink(PALE, 0.9, 1.3); for (const [x, y, w, h] of [[16, 82, 20, 15], [76, 110, 26, 30], [126, 116, 28, 26], [190, 105, 26, 20], [262, 83, 18, 11]]) { path([[x - w, gy - y + h * 0.75], [x - w * 0.3, gy - y + 3], [x, gy - y + 0.6], [x + w * 0.45, gy - y + h * 0.4], [x + w, gy - y + h * 0.9], [x + w * 0.5, gy - y + h * 0.8], [x + w * 0.2, gy - y + h * 1.25], [x - w * 0.15, gy - y + h * 0.7], [x - w * 0.5, gy - y + h * 1.1]]); g.closePath(); fill('rgba(226,236,252,0.85)'); } for (let n = 0; n < 26; n++) { const x = -120 + n * 19, y = gy - 46 + RND[n + 600] * 26; seg(x, y, x + 9 + RND[n + 630] * 12, y + 16, PALE, 0.22, 1); } }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
