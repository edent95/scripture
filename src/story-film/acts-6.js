// 《使徒行传》第 6 章故事版的画面：被漏掉的寡妇、挑出来的七个人、说不过他的人、假见证、公会里亮起来的那一点。
// 光的说法照第 1 章（acts-1.js 开头）：彼得 橙，约翰 蓝白带细环，司提反 薄荷绿，腓利 天蓝，寡妇 淡粉，祭司、长老 淡紫，差役 红，耶稣 金。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, PHAR, PHILIP, RND, STEPHEN, STONE, WOMAN, actsProps, scatter } from './acts-1.js';
import { plain } from './acts-3.js';

const DIM = '140,158,204', WARM = '255,232,176', ORANGE = '244,156,88', GREEK = '176,226,214', HEB = '250,220,170', b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('门徒越来越多', 'grow', 7),
  b('他们的寡妇被忽略了', 'missed', 8),
  b('管饭桌上的事', 'weigh', 7),
  b('从自己中间挑出七个人', 'pick', 7),
  b('专心祷告和传讲', 'word', 7),
  b('他们选出了司提反', 'full', 6.5),
  b('还有腓利', 'seven', 7.5),
  b('把手按在他们身上', 'laid', 7),
  b('上帝的话传开了', 'spread', 7.5),
  b('也有一大群祭司', 'priests', 7),
  b('大奇事和神迹', 'wonders', 7.5),
  b('起来和他辩论', 'argue', 7),
  b('他们抵挡不住', 'lose', 7),
  b('暗中唆使一些人', 'secret', 7),
  b('把司提反抓住', 'seize', 7),
  b('攻击这神圣的地方和律法', 'false', 7),
  b('要毁掉这地方', 'ruin', 7.5),
  b('都定睛看着司提反', 'gaze', 6.5, { look: 1 }),
  b('好像天使的脸', 'gaze', 8, { look: 1, face: 1 }),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), gaze: { look: 0, face: 0 } };
const FOLK = scatter(60, L, R, 214, 270, 6601, 21), MANY = scatter(130, L, R, 200, 276, 6602, 15);
const SEVEN = [STEPHEN, PHILIP, LAMP, LAMP, LAMP, LAMP, '200,226,190'], SIDE = ['226,170,120', '236,150,150', '170,190,240', '220,220,140', '200,160,220', '150,210,180'];

const sets = (K) => {
  const A = plain(K, actsProps(K)), { g, at, ell, fill, ink, jar, light, moon, path, seg, sky } = K;
  const { W, box, breath, coin, council, court, day, fade, far, ground, haze, house, jerusalem, john, lamp, loaf, one, pallet, paving, peter, porch, prints, road, say, scroll, shade, spear, upper, village, wall } = A;
  const twelve = (x, y, now, k = 1) => { for (let n = 0; n < 12; n++) { const X = x + (n - 5.5) * 17 * k, Y = y + ((n * 5) % 3) * 6; n === 5 ? peter(X, Y - 2, now, 7) : n === 7 ? john(X, Y, now, 5.6) : one(X, Y, LAMP, 5, 1, now); } };
  /** 分饭的长桌 */
  const board = (x0, x1, y) => { box(x0, y, x1 - x0, 10, '#6a4a30', '224,170,112', 1, 1.5); for (const x of [x0 + 10, x1 - 18]) box(x, y + 10, 8, 26, '#4a3626', '224,170,112', 1, 1.1); };
  /** 空着的木碗 */
  const bowl = (x, y) => { path([[x - 9, y - 4], [x - 5, y + 3], [x + 5, y + 3], [x + 9, y - 4]]); g.closePath(); fill('#5a4030'); ink('200,150,110', 1, 1); ell(x, y - 4, 9, 2.6); fill('#1a1218'); ink('200,150,110', 1, 1.2); };
  /** 会堂里面：石柱、墙上的灯 */
  const synagogue = (now) => { g.fillStyle = '#161e3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 356, '#263050', 20); for (const x of [-220, -80, 60, 340, 480, 620]) { box(x - 12, -200, 24, 390, '#414b6a', STONE, 0.95, 1.3); box(x - 18, 184, 36, 12, '#59607c', STONE, 1, 1.2); } box(140, 126, 120, 5, '#5a4430', '214,160,104', 1, 1); lamp(200, 120, now, 1, 1.2); paving(196, '#262c4a'); };
  return {
    grow({ s, now }) {
      // 两种颜色的光聚到一处，越来越多
      const k = ramp(s, 0.1, 6.4); day(0.35); jerusalem(200, 160, 0.62, now, { lit: 0.8 }); ground(162, '#1a2340', 0.3); MANY.forEach(([x, y], n) => { const v = ((n * 0.618) % 1) * 0.75, u = ramp(k, v, v + 0.25); if (u > 0) one(lerp(x < 200 ? x - 160 : x + 160, x, u), y, n % 5 === 2 ? LAMP : x + Math.sin(n) * 60 < 200 ? GREEK : HEB, 4.8, u, now); });
    },
    missed({ s, now }) {
      // 饼一个个分到桌边的人面前；墙角那几个淡粉的，碗一直空着
      const k = cl((s - 0.2) / 5.4), x = lerp(110, 370, k), q = ramp(s, 4.4, 6.6); upper(now, { open: 0.4, day: 0.3 }); board(110, 384, 218); for (let n = 0; n < 6; n++) { const u = 140 + n * 42, v = ramp(x, u - 8, u + 6); fade(v, () => { loaf(u, 214, 10); loaf(u + 8, 209, 9); }); one(u, 262, HEB, 5.8, lerp(0.6, 1, v), now); } one(x, 194, LAMP, 6.4, 1, now); if (k < 1) loaf(x + 14, 202, 8); for (const [u, y] of [[20, 232], [54, 244], [26, 262], [74, 264]]) { bowl(u + 16, y + 6); one(u, y, WOMAN, 6, lerp(1, 0.42, q), now); }
    },
    weigh({ s, now }) {
      // 一边是展开的经卷，一边是堆满的饭桌；使徒从饭桌这边回到经卷那边
      const k = ramp(s, 0.8, 5.6); upper(now, { open: 0.1 }); box(28, 214, 122, 9, '#5a4430', '214,160,104', 1, 1.4); haze(88, 190, 120 * k + 10, 80 * k + 10, k); scroll(88, 192, 104, 44, 1, 1, 3); board(256, 376, 222); for (let n = 0; n < 7; n++) loaf(272 + (n % 4) * 24 + (n > 3 ? 12 : 0), n > 3 ? 210 : 218, 9); jar(362, 222, 30, 1); for (let n = 0; n < 12; n++) { const X = lerp(252 + (n % 6) * 21, 30 + (n % 6) * 22, k) + (RND[n][0] - 0.5) * 14, Y = 246 + Math.floor(n / 6) * 13 + RND[n][1] * 11; n === 3 ? peter(X, Y, now, 7) : n === 8 ? john(X, Y, now, 5.4) : one(X, Y, LAMP, 4.8, 1, now); }
    },
    pick({ s, now }) {
      // 人群里七点亮起来，往前站
      const k = ramp(s, 0.6, 5.6); porch(now, { day: 0.4 }); FOLK.forEach(([x, y], n) => one(x, y + 6, n % 3 ? LAMP : n % 2 ? GREEK : HEB, 4.4, 0.7, now)); for (let n = 0; n < 7; n++) { const q = cl(k * 1.5 - n * 0.08), x = 80 + n * 42 + Math.sin(n * 3) * 9, y = lerp(250 + (n % 3) * 8, 218 + (n % 2) * 5, q); haze(x, y, 40 * q + 1, 28 * q + 1, q); one(x, y, q > 0.4 ? SEVEN[n] : LAMP, lerp(4.4, 7, q), 1, now); }
    },
    word({ s, now }) {
      // 使徒围着经卷；祷告的亮往上去
      const k = ramp(s, 0.4, 4.6); upper(now, { open: 0.6 }); box(140, 216, 120, 9, '#5a4430', '214,160,104', 1, 1.4); haze(200, 196, 150 * k + 20, 100 * k + 20, 1); scroll(200, 194, lerp(20, 118, k), 46, k, 1, 3); [[60, 220], [86, 240], [112, 224], [130, 252], [164, 246], [196, 256], [230, 246], [264, 254], [286, 226], [310, 244], [336, 222], [104, 262]].forEach(([x, y], n) => { n === 4 ? peter(x, y, now, 7) : n === 6 ? john(x, y, now) : one(x, y, LAMP, 5.2, 1, now); for (let m = 0; m < 3; m++) { const u = (now * 0.2 + m / 3 + n * 0.17) % 1; light(x + Math.sin(u * 5 + n) * 4, y - 10 - u * 120, 1.5, HOLY, k * Math.sin(Math.PI * u)); } });
    },
    full({ s, now }) {
      // 薄荷绿的一点站出来，风和光点充满他
      const k = ramp(s, 0.2, 3), q = ramp(s, 2, 5.6); porch(now, { day: 0.35 }); FOLK.forEach(([x, y], n) => { if (Math.abs(x - 212) > 60) one(x, y + 4, n % 3 ? LAMP : HEB, 4.4, 0.75, now); }); breath(now, q, 212, 224, { w: 100, n: 16 }); haze(212, 222, 130 * q + 10, 70 * q + 10, 1.1 * q, STEPHEN); one(212, lerp(262, 222, k), STEPHEN, lerp(5, 11, k), 1, now);
    },
    seven({ s, now }) {
      // 七个人站到桌后，一个接一个；饼也一份份摆好了
      const k = ramp(s, 0.2, 6); upper(now, { open: 0.4, day: 0.3 }); board(50, 350, 236); SEVEN.forEach((c, n) => { const q = ramp(k, n * 0.12, n * 0.12 + 0.25), x = 74 + n * 42; haze(x, 212, 40 * q + 1, 28 * q + 1, q, c); one(x, 212 + (n % 2) * 4, c, n < 2 ? 8 : 6.4, lerp(0.12, 1, q), now); if (q > 0) fade(q, () => { loaf(x - 5, 232, 9); loaf(x + 9, 232, 9); }); });
    },
    laid({ s, now }) {
      // 使徒站在后面一排，亮从他们那里落到七个人身上
      const k = ramp(s, 0.6, 4.8); upper(now, { open: 0.2 }); twelve(200, 206, now, 1.35); SEVEN.forEach((c, n) => { const x = 74 + n * 42, y = 252 + (n % 2) * 6, X = 200 + (n - 3) * 26; for (let m = 0; m < 10; m++) { const u = (now * 0.28 + m / 10 + n * 0.13) % 1; if (u < k * 1.02) light(lerp(X, x, u), lerp(214, y - 5, u) - Math.sin(Math.PI * u) * 12, 1.8, GOLD, k * Math.sin(Math.PI * u)); } haze(x, y, 44 * k + 1, 30 * k + 1, k); one(x, y, c, lerp(5.4, 7.6, k), lerp(0.7, 1, k), now); });
    },
    spread({ s, now }) {
      // 话顺着路传出城去，远近的村子一处处亮
      const k = ramp(s, 0.2, 7); sky(1); far(110, 0.7); ground(116, '#18213d'); [[40, 150, 0.4], [350, 148, 0.4], [20, 214, 0.5], [366, 216, 0.5], [-110, 170, 0.46], [500, 172, 0.46], [-180, 232, 0.55], [580, 232, 0.55]].forEach(([x, y, z], n) => { const P = (t) => [lerp(200, x, t), lerp(196, y, t) + Math.sin(t * 6) * 5], q = ramp(k, 0.1 + n * 0.07, 0.4 + n * 0.07); road(P, 9, 7); for (let m = 0; m < 9; m++) { const u = (now * 0.12 + m / 9) % 1; if (u < q) light(...P(u), 1.9, GOLD, 0.95); } village(x, y, z, ramp(q, 0.7, 1), now, n); }); jerusalem(200, 206, 0.5, now, { lit: 1 }); for (const [x, y] of [[170, 222], [200, 230], [232, 222]]) one(x, y, x === 200 ? ORANGE : LAMP, 4.6, 1, now);
    },
    priests({ s, now }) {
      // 淡紫的祭司从殿的台阶上一个个下来，走进这群人里，变成一样的亮
      const k = ramp(s, 0.2, 6.6); court(now, { day: 0.45 }); FOLK.forEach(([x, y]) => { if (Math.abs(x - 200) > 80) one(x, y + 6, LAMP, 4.4, 1, now); }); twelve(200, 262, now, 0.7); for (let n = 0; n < 14; n++) { const u = cl(k * 1.8 - n * 0.06); one(lerp(188 + (n % 3) * 12, 100 + ((n * 61) % 200), u), lerp(188, 220 + (n % 4) * 8, u), u > 0.92 ? WARM : PHAR, 5.4, ramp(u, 0, 0.08), now); }
    },
    wonders({ s, now }) {
      // 他走过去，铺上的人一个个起来
      const k = cl((s - 0.2) / 6.6), x = lerp(10, 366, k); day(0.5); far(126, 0.7); for (const [u, z] of [[-280, 1], [-150, 1.05], [-20, 1], [110, 1.05], [236, 1], [366, 1.05], [490, 1], [620, 1.05]]) house(u, 184, z, now, { lit: 0.25, stair: u % 4 ? 1 : 0 }); paving(186, '#28304e'); [[70, 250], [180, 256], [290, 250]].forEach(([u, v]) => { const q = ramp(x, u, u + 50); pallet(u, v, 0.62); haze(u + 14, v - 26, 60 * q + 1, 40 * q + 1, q); one(lerp(u - 14, u + 26, q), v - lerp(22, 32, q), q > 0.5 ? WARM : DIM, lerp(5, 7, q), 1, now); for (let m = 0; m < 6; m++) { const w = (now * 0.3 + m / 6) % 1; light(u + 26 + (RND[m][0] - 0.5) * 30, v - 36 - w * 60, 1.6, GOLD, q * Math.sin(Math.PI * w)); } }); prints((t) => [lerp(0, x, t), 214], 1, STEPHEN, 1, 0.05); haze(x, 202, 50, 36, 1, STEPHEN); one(x, 202, STEPHEN, 8.6, 1, now);
    },
    argue({ s, now }) {
      // 各地来的人，颜色不一样，一个个站起来朝他说
      const k = ramp(s, 0.2, 4.4); synagogue(now); one(100, 222, STEPHEN, 9, 1, now); SIDE.forEach((c, n) => { const q = ramp(k, n * 0.12, n * 0.12 + 0.3), x = lerp(330 + (n % 2) * 24, 220 + (n % 3) * 42, q), y = lerp(262, 206 + Math.floor(n / 3) * 34, q); say(x, y, Math.PI, now + n, c, q, 96, 14, 0.3); one(x, y, c, 6.4, lerp(0.4, 1, q), now); });
    },
    lose({ s, now }) {
      // 他的话像风一样过去，对面的一个个往后退、暗下去
      const k = ramp(s, 0.4, 5); synagogue(now); haze(110, 214, 200 * k + 30, 90 * k + 20, 1.1, STEPHEN); for (let n = 0; n < 26; n++) { const u = (now * 0.24 + n * 0.618) % 1, y = 196 + (n % 9) * 8; for (let m = 0; m < 7; m++) { const t = u - m * 0.02; if (t > 0) { ell(110 + t * 300 * k, y + Math.sin(t * 7 + n) * 6, 2, 1.1); fill(`rgba(${n % 3 ? STEPHEN : HOLY},${0.9 * k * Math.sin(Math.PI * u) * (1 - m / 7)})`); } } } one(100, 222, STEPHEN, lerp(9, 11, k), 1, now); SIDE.forEach((c, n) => one(lerp(220 + (n % 3) * 42, 312 + (n % 3) * 30, k), 206 + Math.floor(n / 3) * 34 + 10 * k, c, lerp(6.4, 4.6, k), lerp(1, 0.55, k), now));
    },
    secret({ s, now }) {
      // 夜里的墙角：几枚钱换过手，暗红的烟漫上来
      const k = ramp(s, 0.4, 5); sky(1); moon(60, 36, 1); wall(L, 96, 580, 100, '#1a2240', 18); wall(150, 60, 700, 136, '#1d2645', 18); box(146, 52, 710, 10, '#39425f', STONE, 0.9, 1.1); g.fillStyle = 'rgba(3,5,14,0.45)'; g.fillRect(150, 62, 700, 134); paving(196, '#171e3a'); shade(280, 224, 1.7 * k + 0.2, now, k); for (const [x, y] of [[214, 216], [226, 244]]) one(x, y, '200,160,220', 6.4, 1, now); [[300, 212], [330, 226], [306, 246]].forEach(([x, y], n) => { one(x, y, k > 0.6 ? '222,142,150' : LAMP, 6, 1, now); for (let m = 0; m < 3; m++) { const u = ramp(k, n * 0.14 + m * 0.08, n * 0.14 + m * 0.08 + 0.4); if (u > 0) coin(lerp(228, x - 18 + m * 11, u), lerp(232, y + 14 + (m % 2) * 4, u) - Math.sin(Math.PI * u) * 16, 4.4); } });
    },
    seize({ s, now }) {
      // 一群人从两边合过来，把薄荷绿的一点围住，带往石阶上的公会
      const k = ramp(s, 0.2, 3), q = ramp(s, 3, 6.8), X = lerp(120, 292, q), Y = lerp(236, 214, q); day(0.3); far(130, 0.7); ground(136, '#1b2442'); wall(248, 60, 700, 130, '#2b3554', 16); box(240, 50, 720, 11, '#4a5170', STONE, 1, 1.3); W.door(330, 190, 60, 96, { open: 1, glow: 0.7 }); for (let n = 0; n < 4; n++) box(286 - n * 10, 190 + n * 6, 88 + n * 20, 6.6, '#414a68', STONE, 0.95, 1); prints((t) => [lerp(40, X, t), lerp(262, Y + 18, t)], 1, STEPHEN, 1, 0.06); for (let n = 0; n < 14; n++) { const a = n * 2.4, r = 26 + (n % 3) * 13, x = lerp(X + (n % 2 ? 260 : -260), X + Math.cos(a) * r, k), y = lerp(Y, Y + Math.sin(a) * r * 0.5, k); one(x, y, n % 4 === 0 ? FOE : n % 3 ? PHAR : LAMP, 5.2, 1, now); if (n % 4 === 0) spear(x + 8, y + 12, 54, 0); } haze(X, Y, 40, 28, 1, STEPHEN); one(X, Y, STEPHEN, 8.4, 1, now);
    },
    false({ s, now }) {
      // 三个作假见证的上前；说出来的话带着暗红
      const k = ramp(s, 0.4, 4.4); council(now, { press: 0.8 * k }); one(148, 238, STEPHEN, 8.6, 1, now); [[250, 226], [272, 242], [236, 250]].forEach(([x0, y], n) => { const x = lerp(x0 + 130, x0, ramp(k, n * 0.12, 0.5 + n * 0.12)); shade(x, y, 0.8, now + n, 0.7 * k); one(x, y, '222,142,150', 6, 1, now); for (let m = 0; m < 9; m++) { const u = (now * 0.3 + m / 9 + n * 0.1) % 1; light(lerp(x - 10, 162, u), lerp(y, 238, u) - Math.sin(Math.PI * u) * 8, 1.8, '226,90,84', k * Math.sin(Math.PI * u)); } });
    },
    ruin({ s, now }) {
      // 他们话里说的殿塌下来；真的殿好好的，没有动
      const k = ramp(s, 1, 5.8); sky(1); far(170, 0.6); ground(176, '#161f3a'); A.temple(112, 190, 0.78, now, { door: 0.4, smoke: 0.6, glow: 0.9 }); haze(310, 120, 110, 100, 0.7, '168,40,40'); [[262, 182, 96, 8], [268, 174, 84, 8], ...[0, 1, 2, 3].map((n) => [274 + n * 21, 122, 9, 52]), [300, 132, 20, 42], [266, 112, 88, 10], [262, 104, 96, 8], ...[0, 1, 2, 3, 4, 5].map((n) => [264 + n * 16, 97, 9, 7])].forEach(([x, y, w, h], i) => { const [c, d] = RND[i + 3], q = i < 2 ? 0 : cl(k * 1.4 - (13 - i) * 0.03), X = x + w / 2, Y = y + h / 2; at(lerp(X, 310 + (X - 310) * 1.5 + (c - 0.5) * 40, q), lerp(Y, 176 - d * 16, q * q), (h > 30 ? 1.45 : 0.5) * (c > 0.5 ? 1 : -1) * q, () => box(-w / 2, -h / 2, w, h, '#4a2a36', '226,130,120', 0.9, 1.2)); }); for (const [x, y] of [[268, 236], [300, 248], [334, 238]]) { shade(x, y, 0.7, now + x, 0.7); one(x, y, '222,142,150', 6, 1, now); for (let m = 0; m < 6; m++) { const u = (now * 0.24 + m / 6) % 1; light(x + Math.sin(u * 6 + m) * 5, y - 10 - u * 46, 1.6, '226,90,84', Math.sin(Math.PI * u)); } } one(112, 236, STEPHEN, 8.4, 1, now);
    },
    gaze({ now, p }) {
      // 座上的目光都落到他身上；他亮起来，像天上来的那种亮
      const f = p.face, X = lerp(404, 236, ramp(p.look, 0, 1)); council(now, { press: 0.2 * p.look }); prints((t) => [lerp(420, X, t), 256], p.look, STEPHEN, 1, 0.07); haze(X, 200, 60 + 230 * f, 40 + 130 * f, 0.7 + 0.8 * f); haze(X, 238, 90 * f + 1, 60 * f + 1, f, STEPHEN); for (let n = 0; n < 15; n++) { const a = Math.PI + 0.12 + n * 0.206; for (let m = 0; m < 4; m++) { const u = (now * 0.22 + m / 4 + n * 0.13) % 1; light(lerp(200 + Math.cos(a) * 142, X, u), lerp(206 + Math.sin(a) * 76, 236, u), 1.5, PHAR, 1.4 * p.look * (1 - 0.7 * f) * Math.sin(Math.PI * u)); } } for (let n = 0; n < 24; n++) { const u = (now * 0.12 + n * 0.618) % 1; light(X + (RND[n][0] - 0.5) * 150, 240 - u * 190, 1.7, n % 3 ? '255,240,206' : STEPHEN, f * Math.sin(Math.PI * u)); } one(X, 238, STEPHEN, 8.6 + 3 * f, 1, now); light(X, 238, 6 + 2 * f, '255,250,226', f);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
