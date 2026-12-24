// 《马太福音》第 19 章故事版的画面：一张休书、被拦住的孩子、产业很多的年轻人、骆驼和针眼、十二个宝座、在前的与在后的。
// 光的说法照第 16 章：耶稣 金，彼得 橙，门徒 稍大的蓝白，法利赛人 淡紫，小孩子 小一点的暖白，天国是一扇敞开的门。
// 这一章里：丈夫 蓝白，妻子 粉；产业很多的年轻人 嫩绿；穷人 小而暗的蓝白。阉人那一段只用文字讲，画面停在「有人接受、有人没有」。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { CHILD, FOE, HOLY, PETER, PHAR, PINK, RND, STONE, WOOD, b, matt } from './matthew-16.js';

const YOUNG = '184,226,150';

export const BEATS = [
  b('他就在那里治好了他们', 'jordan', 8), b('试探他的', 'test', 7), b('造物的主从起初', 'first', 8), b('不再是两个', 'joined', 7.5), b('人不可分开', 'hold', 7), b('摩西为什么吩咐人', 'letter', 8), b('因为你们心硬', 'hard', 7.5), b('另娶别人', 'other', 7), b('这话不是人人都能接受的', 'accept', 7.5),
  b('门徒却责备那些人', 'block', 7), b('不要拦阻他们到我这里来', 'let', 7), b('他给孩子们按了手', 'bless', 8),
  b('该做什么善事', 'ask', 7), b('只有一位是善的', 'good', 7), b('不可杀人', 'law', 8), b('还缺什么呢', 'lack', 7), b('分给穷人', 'sell', 8.5), b('难过地走了', 'sad', 7.5),
  b('有钱的人要进天国是难的', 'rich', 7.5), b('骆驼穿过针眼', 'camel', 7.5), b('那么谁还能得救', 'who', 6.5), b('在上帝却什么都可能', 'possible', 8), b('撇下一切跟从你', 'left', 8), b('坐在他荣耀的宝座上', 'throne', 7.5), b('坐在十二个宝座上', 'twelve', 8), b('都要得到百倍', 'hundred', 8), b('在后的要排到最前', 'last', 8),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, {}]));

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, light, path, seg, sky } = K;
  const { boat, box, day, far, flame, folkAt, ground, haze, him, house, jar, jesus, kdoor, lamb, lamp, land, look, one, plant, pr, prints, quad, rays, road, room, sack, say, shape, slabs, stone, throne, village, wavesAt, wheat } = matt(K);
  const kid = (x, y, r = 4.8, a = 1) => one(x, y, CHILD, r, a), she = (x, y, r = 7, a = 1) => one(x, y, PINK, r, a);
  const tears = (x, y, now, a = 1) => { for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(x + (n - 1) * 5, y + 6 + q * 15, 1.7, 2.8); fill(`rgba(170,200,250,${Math.sin(q * Math.PI) * a})`); } };
  /** 骆驼，头朝右，蹄在 y=0（照路加第 18 章、马可第 10 章） */
  const camel = (x, y, k, now, step = 0) => at(x, y, 0, () => { g.scale(k, k); const C = '#8a6a44', E = '250,226,178'; for (const [lx, ph, c] of [[-26, 2, '#6a5034'], [26, 4, '#6a5034'], [-34, 0, C], [34, 1, C]]) { const w = Math.sin(step + ph) * 5; shape([[lx - 5, -40], [lx - 3 + w * 0.4, -20], [lx - 3 + w, 0], [lx + 5 + w, 0], [lx + 3 + w * 0.4, -20], [lx + 6, -40]]); g.closePath(); fill(c); ink(E, 1, 1.4); } g.beginPath(); g.moveTo(-42, -50); g.quadraticCurveTo(-52, -40, -48 + Math.sin(now * 1.4) * 2, -26); ink(E, 1, 2); shape([[-43, -46], [-42, -60, -24, -62], [-14, -92, 4, -88], [16, -84, 20, -62], [34, -62, 44, -52], [54, -48, 58, -66], [60, -88, 70, -100], [80, -106, 92, -98], [102, -94, 100, -88], [90, -84, 80, -86], [76, -74, 72, -60], [66, -34, 44, -32], [10, -26, -30, -32], [-46, -34, -43, -46]]); g.closePath(); fill(C); ink(E, 1, 1.8); shape([[70, -100], [66, -108, 73, -107], [76, -103, 74, -100]]); g.closePath(); fill(C); ink(E, 1, 1.2); ell(82, -96, 1.5, 1.5); fill('#1a1420'); for (let n = 0; n < 6; n++) seg(-10 + n * 5, -78 + Math.abs(n - 2) * 3, -12 + n * 5, -68 + Math.abs(n - 2) * 2, E, 0.4, 1); });
  /** 骨针：尖朝下，上头一个窄孔，穿着一根线 */
  const needle = (x, y, h) => { shape([[x, y], [x - h * 0.022, y - h * 0.5, x - h * 0.04, y - h * 0.86], [x - h * 0.04, y - h, x, y - h], [x + h * 0.04, y - h, x + h * 0.04, y - h * 0.86], [x + h * 0.022, y - h * 0.5, x, y]]); g.closePath(); fill('#a89a80'); ink('250,240,214', 1, 1.8); shape([[x, y - h * 0.95], [x - h * 0.017, y - h * 0.94, x - h * 0.013, y - h * 0.85], [x, y - h * 0.81, x + h * 0.013, y - h * 0.85], [x + h * 0.017, y - h * 0.94, x, y - h * 0.95]]); g.closePath(); fill('#0c1226'); ink('250,240,214', 1, 1.2); shape([[x + 1, y - h * 0.88], [x + 26, y - h * 0.8, x + 30, y - h * 0.4], [x + 34, y - h * 0.1, x + 66, y - 4]]); ink('236,150,120', 1, 1.8); };
  /** 十二个门徒围成一圈，gap 是左边让开多少 */
  const ringOf = (cx, cy, gap) => Array.from({ length: 12 }, (_, n) => { const a = Math.PI + gap + ((n + 0.5) / 12) * (TAU - gap * 2); return [cx + Math.cos(a) * 82, cy + Math.sin(a) * 40, n === 9 ? PETER : LAMP]; });
  /** 年轻人的家业：大房子、罐、袋、牲口 */
  const estate = (x, y, now, lit = 1) => { house(x + 92, y - 6, 0.85, now, { stair: 0, lit }); house(x, y, 1.15, now, { stair: 0, lit }); for (let n = 0; n < 4; n++) jar(x - 64 - n * 17, y + 8 + (n % 2) * 5, 30, 1); for (let n = 0; n < 3; n++) sack(x + 66 + n * 22, y + 20, 0.72); for (let n = 0; n < 6; n++) lamb(x - 40 + n * 25, y + 46 + (n % 2) * 9, 0.42, n % 2 ? 1 : -1); };
  const goods = (n, x, y) => { if (n === 0) jar(x, y, 28, 1); else if (n === 1) sack(x, y, 0.7); else if (n === 2) bale(x, y, 24, 18, 1); else if (n === 3) lamb(x, y, 0.55, 1); else jar(x, y, 22, 1); };
  /** 灯台桌 */
  const table = () => { box(140, 176, 120, 8, '#5a4030', WOOD, 1, 1.4); box(152, 184, 8, 44, '#4a3426', WOOD, 1, 1.2); box(240, 184, 8, 44, '#4a3426', WOOD, 1, 1.2); };
  const meadow = (k) => { for (let n = 0; n < 60; n++) { const a = cl(k * 1.6 - (n % 12) * 0.05); if (a > 0.02) plant(n % 4 ? 'grass' : 'flower', -400 + n * 20.5, 176 + ((n * 37) % 96), 0.75 * a, 0, n); } };
  /** 孩子和带他们来的人，两排 */
  const spot = (n) => [58 + (n % 3) * 36 - (n > 2 ? 14 : 0), 186 + (n > 2 ? 40 : 0) + (n % 2) * 6];

  return {
    jordan({ s, now }) {
      day(0.5); far(116); ground(122, '#23304a'); shape([[176, 122], [164, 150, 188, 174], [214, 200, 186, 232], [170, 256, 176, 700], [262, 700], [256, 256, 268, 230], [286, 200, 250, 172], [222, 150, 232, 122]]); g.closePath(); fill('#1d4478'); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 8; n++) { const q = (now * 0.16 + n / 8) % 1; seg(200 + Math.sin(q * 5) * 16, 126 + q * 150, 214 + Math.sin(q * 5) * 18, 127 + q * 150, LAMP, Math.sin(q * Math.PI), 1.3); } village(-60, 160, 0.6, 0.7, now); const x = lerp(30, 376, ramp(s, 0, 7)); // 过了河，一路上暗的光一盏盏亮起来
      prints((q) => [lerp(-40, x - 8, q), 220], 1, GOLD, 0.8, 0.045); for (let n = 0; n < 9; n++) one(x - 26 - (n % 5) * 17 - (n > 4 ? 9 : 0), 196 + (n > 4 ? 18 : 0) + (n % 2) * 4, n ? LAMP : PETER, 4.6); for (const [u, v] of [[288, 172], [312, 246], [334, 170], [354, 246], [300, 146], [380, 164]]) { const k = ramp(x - u, -40, 14); haze(u, v, 34 * k + 1, 26 * k + 1, k); one(u, v, LAMP, lerp(4, 6.4, k), lerp(0.32, 1, k)); rays(u, v, 10, 17, GOLD, k, 10, 1.2); } jesus(x, 206, now, 8.4);
    },
    test({ s, now }) {
      land(0.5, 140, now); house(306, 190, 1.2, now, { stair: 0 }); one(292, 208, LAMP, 6.4); she(320, 208, 6.4); haze(306, 208, 50, 30, 0.8); jesus(164, 220, now, 9); const k = ramp(s, 0, 3.8); [[112, 200], [94, 218], [112, 236], [70, 204], [68, 234]].forEach(([x, y], n) => pr(lerp(x - 150, x, cl(k * 1.4 - n * 0.09)), y, 6)); say(112, 218, 0, now, PHAR, ramp(s, 2.6, 3.6), 44, 13, 0.4); const q = ramp(s, 4, 6.2); if (q > 0) for (const v of [-1, 1]) look(112, 200 + v, lerp(112, 306, q), lerp(196, 200, q) + v * 6, PHAR, 0.85 * q, 12); // 他们问的是那一家
    },
    first({ s, now }) {
      sky(1); K.dawn(0.8 * ramp(s, -1, 4.4)); const k = ramp(s, -0.4, 4.6), u = ramp(s, 1.8, 5.6); far(156, 0.7); ground(162, '#1f3a38'); haze(200, 176, 300 * k + 1, 90 * k + 1, k, HOLY); meadow(k); one(178, lerp(238, 216, u), LAMP, 8.4, u); she(222, lerp(238, 216, u), 8.4, u); for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 80], q = (now * 0.24 + c) % 1; light(160 + a * 80, lerp(40, 210, q), 1.9, HOLY, Math.sin(q * Math.PI) * ramp(s, 1.4, 3) * (1 - u * 0.6)); } // 天刚亮，草木长出来，两点光一起站在那里
    },
    joined({ s, now }) {
      room(now, { FY: 206 }); const t = ramp(s, 0.6, 3.6), m = ramp(s, 3.4, 5.8); table(); haze(200, 140, 90 + 130 * m, 70 + 100 * m, 0.7 + 0.8 * m); lamp(191, 170, now, 0, 1.7); for (const [x0, c, e] of [[84, LAMP, -1], [316, PINK, 1]]) { const x = lerp(x0, 206 + e * 8, t), y = lerp(196, 162, t) - Math.sin(t * Math.PI) * 24; if (m < 1) { flame(x, y, 34, now + e, 1 - m); haze(x, y - 10, 36, 30, 1 - m, c); } one(200 + e * lerp(130, 62, t), 224, c, 8); } if (m > 0) flame(206, 164, 34 + 32 * m, now, m); // 两朵火合到一盏灯里，成了一朵
    },
    hold({ s, now }) {
      room(now, { FY: 206 }); table(); haze(200, 20, 140, 150, 1, HOLY); haze(200, 140, 210, 160, 1.3); lamp(191, 170, now, 0, 1.7); const p = ramp(s, 0, 1.5) * (1 - ramp(s, 4, 5.8)), v = ramp(s, 4.4, 6.4); flame(206 + Math.sin(s * 9) * 4 * p, 164, 66 - 12 * p, now, 1); rays(206, 136, 44, 62, GOLD, v, 24, 1.8); one(168 - 24, 230, LAMP, 8); she(262, 230, 8); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = 206 + e * lerp(s < 3 ? 230 : 138 + n * 20, 54 + n * 20, p); one(x, 136 + (n - 1) * 15 + v * 70, FOE, 6.4, 1 - v * 0.6); if (p > 0.6) for (const q of [-1, 0, 1]) seg(206 + e * 42, 136 + q * 10, 206 + e * 32, 136 + q * 8, FOE, p, 1.6); } // 有人来拆，火还是一朵
    },
    letter({ s, now }) {
      sky(1); far(150, 0.5); ground(156, '#1a2140'); const w = ramp(s, 0.4, 3), o = ramp(s, 3.6, 7); haze(66, 104, 60, 50, 0.7, HOLY); slabs(66, 104, 1.5); [[36, 166], [58, 172], [82, 166]].forEach(([x, y]) => pr(x, y, 5)); house(190, 210, 1.25, now, { stair: 0, lit: 1 - o * 0.6 }); one(168, 232, LAMP, 7.6); const fl = 1 - o; if (fl > 0) { quad([[268, 74], [340, 72], [344, 128], [266, 130]], '#cdb98c', '255,240,204', 1, 1.6); for (let n = 0; n < 5; n++) { const q = cl(w * 5 - n); for (let m = 0; m < 8; m++) if (m / 8 < q) seg(334 - m * 8, 82 + n * 10, 330 - m * 8, 80 + n * 10 + ((m * 7 + n * 3) % 5), '84,58,40', 1, 1.6); } } const x = lerp(206, 372, o); she(x, 232, 7.6, lerp(1, 0.75, o)); prints((q) => [lerp(200, x - 5, q), 248], o, PINK, 0.9, 0.08); quad([[x + 10, 214], [x + 23, 213], [x + 24, 225], [x + 10, 226]], '#cdb98c', '255,240,204', ramp(o, 0, 0.2), 1.1); // 一张写好的休书，她带着它离开了家
    },
    hard({ s, now }) {
      sky(1); far(134, 0.5); ground(140, '#1a2140'); const k = ramp(s, 0.4, 5.4), a = lerp(1, 0.55, ramp(s, 1.6, 6)); haze(200, 200, 110, 70, 1 - k); one(200, lerp(180, 162, k), LAMP, 8.4, a); for (let r = 0; r < 4; r++) for (let n = 0; n < 48; n++) { const q = cl(k * 5.4 - r - ((n * 7) % 23) / 60); if (q > 0) stone(L + n * 26.5 + (r % 2) * 13, 232 - r * 13 - (1 - q) * 26, 1.75, n * 3 + r); } she(200, lerp(218, 250, k), 8.4, a); // 一层层石头横着垒过去，把两个人隔在墙的两边
    },
    other({ s, now }) {
      sky(1); far(146, 0.5); ground(152, '#1a2140'); const t = ramp(s, 1, 5.6); house(70, 200, 1.1, now, { stair: 0, lit: 0.15 }); house(320, 200, 1.1, now, { stair: 0, lit: 1 }); she(112, 226, 8); one(344, 222, '250,204,160', 7); const x = lerp(76, 306, t), y = lerp(236, 226, t); prints((q) => [lerp(76, x - 6, q), 250], t, LAMP, 0.9, 0.05); one(x, y + Math.sin(t * Math.PI) * 10, LAMP, 8.6); tears(114, 229, now); // 她留在暗了的屋子外面，他往另一家去
    },
    accept({ s, now }) {
      land(0.3, 146, now); jesus(200, 150, now, 9.4); const k = ramp(s, 1.6, 5.6); for (let n = 0; n < 12; n++) { const a = Math.PI * (0.04 + (n / 11) * 0.92), x = 200 + Math.cos(a) * 150, y = 178 + Math.sin(a) * 62, yes = n === 2 || n === 6 || n === 9, q = (now * 0.32 + n * 0.17) % 1; light(lerp(200, x, q), lerp(160, y - 8, q), 2, GOLD, Math.sin(q * Math.PI)); if (yes) haze(x, y, 40 * k + 1, 32 * k + 1, 1.3 * k); one(x, y, n === 5 ? PETER : LAMP, 6 + (yes ? 1.6 * k : 0), yes ? 1 : lerp(1, 0.5, k)); if (yes) rays(x, y, 13, 20, GOLD, k, 12, 1.3); } // 同一句话落到每个人那里，只有几个接得住
    },
    block({ s, now }) {
      land(0.6, 140, now); const k = ramp(s, 1.8, 4.4), t = ramp(s, 0, 2.6); jesus(292, 202, now, 9); for (const [x, y, c] of ringOf(292, 206, lerp(1.1, 0, k))) one(x, y, c, 6.2); say(204, 204, Math.PI, now, LAMP, k, 40, 12, 0.6); for (let n = 0; n < 6; n++) { const [u, v] = spot(n), x = lerp(-90, u, t) - k * 14; him(x, v, 6.4); kid(x + 16, v + 8, 4.6, lerp(1, 0.55, k)); } // 门徒围成一圈，把孩子挡在外面
    },
    let({ s, now }) {
      land(0.75, 140, now, '#22314a'); const o = ramp(s, 0.4, 2), k = ramp(s, 1.6, 6); haze(292, 202, 130 * k + 1, 90 * k + 1, k); for (const [x, y, c] of ringOf(292, 206, o * 1.1)) one(x, y, c, 5.8, 0.85); jesus(292, 202, now, 10); for (let n = 0; n < 6; n++) { const [u, v] = spot(n), q = cl(k * 1.5 - n * 0.1), a = 1.2 + n * 0.8; him(u - 14, v, 6, 0.8); kid(lerp(u + 2, 292 + Math.cos(a) * 38, q), lerp(v + 8, 206 + Math.sin(a) * 21, q) - Math.abs(Math.sin(s * 6 + n)) * 6 * (q > 0 && q < 1 ? 1 : 0), 5); } // 圈子让开，孩子跑进去围着他
    },
    bless({ s, now }) {
      land(0.7, 140, now, '#22314a'); road((t) => [lerp(L, R, t), 178], 26, 26); const t = ramp(s, 0.2, 4.6), v = ramp(s, 5, 7.6), x = lerp(lerp(20, 226, t), 390, v), y = lerp(202, 172, ramp(s, 5, 6)); for (let n = 0; n < 6; n++) { const u = 44 + n * 34, k = ramp(x, u - 10, u + 14); haze(u, 230, 34 * k + 1, 28 * k + 1, 1.2 * k); kid(u, 230, lerp(4.6, 6, k), lerp(0.7, 1, k)); rays(u, 230, 11, 17, GOLD, k, 10, 1.2); } if (v > 0) prints((q) => [lerp(236, x - 8, q), 184], v, GOLD, 0.9, 0.1); for (let n = 0; n < 5; n++) one(280 + n * 15 + v * 74, 206 - v * 28 + (n % 2) * 10, n ? LAMP : PETER, 5.2, 1 - v * 0.2); jesus(x, y, now, 9); // 一个个摸过去，一个个亮起来，然后上路
    },
    ask({ s, now }) {
      land(0.6, 136, now, '#24304a'); estate(280, 166, now); jesus(60, 220, now, 9.4); const t = ramp(s, 0, 4), x = lerp(286, 122, t), y = lerp(184, 224, t); prints((q) => [lerp(286, x + 8, q), lerp(196, y + 14, q)], t, YOUNG, 0.9, 0.06); one(x, y, YOUNG, 8.4); say(x, y, Math.PI, now, YOUNG, ramp(s, 3.8, 4.8), 48, 13, 0.4);
    },
    good({ s, now }) {
      sky(1); far(168, 0.5); ground(174, '#171f3a'); const k = ramp(s, 0.8, 5); haze(200, -10, 300 * k + 1, 190 * k + 1, 1.8 * k, HOLY); light(200, 56, 13 * k, HOLY, k); rays(200, 56, 20, 34 + 30 * k, HOLY, k, 26, 1.6); jesus(156, 218, now, 9); one(244, 222, YOUNG, 8.4); look(162, 206, lerp(162, 190, k), lerp(206, 104, k), GOLD, 0.9, 6); look(238, 210, lerp(238, 210, k), lerp(210, 104, k), YOUNG, 0.9 * ramp(s, 2, 3), 6); // 只有一位是善的
    },
    law({ s, now }) {
      sky(1); far(196, 0.4); ground(202, '#171f3a'); haze(200, 118, 200, 120, 0.8, HOLY); for (const [n, x] of [[0, 142], [1, 258]]) { path([[x - 50, 189], [x - 48, 130], [x - 51, 58], [x - 44, 53], [x - 6, 55], [x + 22, 52], [x + 48, 56], [x + 51, 98], [x + 49, 188], [x + 12, 191]]); g.closePath(); fill('#4a5578'); ink(PALE, 1, 2); for (let m = 0; m < 3; m++) { const i = n * 3 + m, k = ramp(s, 0.5 + i * 0.95, 1.5 + i * 0.95), y = 78 + m * 36; haze(x, y + 4, 60 * k + 1, 20 * k + 1, k); for (let r = 0; r < 2; r++) for (let q = 0; q < 8 - r * 2; q++) seg(x + 36 - q * 9.5, y + r * 11, x + 31 - q * 9.5, y + r * 11 + ((q * 5 + i * 3) % 3 - 1) * 4, k > 0.1 ? GOLD : '24,30,54', lerp(0.7, 1, k), 2.4); } } jesus(112, 232, now, 8.4); one(288, 234, YOUNG, 8); // 一条一条念过去
    },
    lack({ s, now }) {
      land(0.4, 146, now); jesus(60, 210, now, 9.4); box(104, 176, 266, 8, '#5a4030', WOOD, 1, 1.4); for (const x of [116, 236, 350]) box(x, 184, 8, 30, '#4a3426', WOOD, 1, 1.2); for (let n = 0; n < 6; n++) lamp(126 + n * 36, 170, now + n, ramp(s, 0.2 + n * 0.45, 0.8 + n * 0.45), 1.1); const q = ramp(s, 3.4, 4.6); haze(346, 160, 60 * q + 1, 46 * q + 1, 1.8 * q, '4,6,14'); lamp(342, 170, now, 0, 1.1); one(lerp(126, 330, ramp(s, 0, 4)), 236, YOUNG, 8.4); say(330, 236, -1.3, now, YOUNG, q, 46, 11, 0.4); // 六盏都点着了，还空着一盏
    },
    sell({ s, now }) {
      day(0.5); far(140); ground(146, '#22304a'); haze(200, 20, 260, 90, 0.9 * ramp(s, 3, 7), HOLY); house(60, 186, 1.1, now, { stair: 0 }); one(110, 206, YOUNG, 8.4); jesus(376, 176, now, 8.4); for (let n = 0; n < 5; n++) { const t = ramp(s, 0.4 + n * 0.8, 2.6 + n * 0.8), x1 = 184 + n * 38, y1 = 250 - (n % 2) * 8; goods(n, lerp(22 + n * 22, x1, t), lerp(244, y1, t) - Math.sin(t * Math.PI) * 22); him(x1 + 16, y1 - 32, lerp(4.4, 6.4, t), lerp(0.35, 1, t)); haze(x1 + 16, y1 - 32, 28 * t + 1, 22 * t + 1, t); const v = ramp(s, 2.6 + n * 0.8, 4 + n * 0.8), X = 120 + n * 40, Y = 44 + (n % 2) * 14; if (v > 0 && v < 1) light(lerp(x1, X, v), lerp(y1 - 20, Y, v), 2.4, HOLY, 1); if (v > 0.8) { light(X, Y, 6, HOLY, ramp(v, 0.8, 1)); rays(X, Y, 10, 17, HOLY, ramp(v, 0.8, 1), 10, 1.3); } } // 东西分给穷人，天上一份份亮起来
    },
    sad({ s, now }) {
      land(0.15, 140, now, '#1b2440'); estate(270, 172, now, 0.6); jesus(40, 208, now, 9); one(20, 230, PETER, 5.4); him(64, 230, 5.4); const t = ramp(s, 0.4, 6.6), x = lerp(84, 214, t); prints((q) => [lerp(84, x - 6, q), 252], t, YOUNG, 0.9, 0.06); one(x, lerp(218, 240, t), YOUNG, lerp(8.4, 6.6, t), lerp(1, 0.5, t)); tears(x, 242, now, t);
    },
    rich({ s, now }) {
      land(0.35, 146, now); haze(300, 170, 110, 90, 1); kdoor(300, 220, 0.72, 1, now); const p = s < 2.4 ? ramp(s, 0, 2.4) : 1 - 0.12 * Math.max(0, Math.sin((s - 2.4) * 2.4)), x = lerp(-30, 186, p); prints((q) => [lerp(-120, x - 30, q), 252], 1, YOUNG, 0.7, 0.07); for (const [u, v] of [[-30, 26], [-4, 26], [22, 26], [-17, 5], [9, 5], [-4, -16], [-4, -37]]) sack(x + u, 214 + v, 0.9); one(x + 46, 226, YOUNG, 7.4); if (s > 2.4) for (let n = 0; n < 5; n++) seg(247, 176 + n * 11, 238, 174 + n * 11 + (n - 2) * 2, FOE, 0.9 * p * p, 2); // 带着这一大堆，门过不去
    },
    camel({ s, now }) {
      day(0.6); far(170); ground(176, '#2a3048'); const t = ramp(s, 0, 4.4); haze(312, 90, 46, 40, 0.8); needle(314, 260, 190); camel(lerp(-90, 132, t), 256, 1.42, now, t < 1 ? s * 5 : 0); const q = ramp(s, 4.4, 5.6); for (let n = 0; n < 5; n++) { const e = (now * 0.3 + n / 5) % 1; light(lerp(268, 312, e), lerp(118, 94, e), 1.8, GOLD, q * Math.sin(e * Math.PI)); } // 骆驼这么大，孔只有这么一点
    },
    who({ s, now }) {
      sky(1); far(150, 0.5); ground(156, '#1a2140'); jesus(200, 196, now, 9); const k = ramp(s, 1.2, 4.4); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + 0.2, j = Math.sin(now * 12 + n * 2) * 1.3 * k, d = lerp(0.72, 1.4, k), x = 200 + Math.cos(a) * 100 * d + j, y = 200 + Math.sin(a) * 34 * d, m = (n + (n % 2 ? 1 : 11)) % 12, c = (m / 12) * TAU + 0.2; one(x, y, n === 7 ? PETER : LAMP, 6, lerp(1, 0.6, k)); look(x, y, lerp(x, 200 + Math.cos(c) * 100 * d, 0.6), lerp(y, 200 + Math.sin(c) * 34 * d, 0.6), LAMP, k * 0.5, 2); } // 惊得往后退，你看我、我看你
    },
    possible({ s, now }) {
      sky(1); far(156, 0.5); ground(162, '#1a2140'); const o = ramp(s, 2.6, 5.6), v = ramp(s, 4, 7.4); haze(200, 0, 260, 150, 1.4 * ramp(s, 1, 4), HOLY); for (let n = 0; n < 36; n++) { const [a, c] = RND[n + 120], q = (now * 0.35 + c) % 1; light(200 + (a - 0.5) * lerp(200, 60, q), lerp(10, 110, q), 2, HOLY, ramp(s, 1, 2.4) * Math.sin(q * Math.PI)); } haze(200, 160, 180 * o + 1, 120 * o + 1, 1.3 * o); kdoor(200, 206, 0.86, o, now); for (let n = 0; n < 11; n++) { const q = cl(v * 1.5 - Math.abs(n - 5) * 0.12), push = Math.max(0, Math.sin(s * 4)) * 10 * (1 - ramp(s, 1.8, 2.4)); one(lerp(60 + n * 28, 200 + (n - 5) * 5, q), lerp(238 + (n % 2) * 9 - (Math.abs(n - 5) < 3 ? push : 0), 192 + (n % 2) * 6, q), n === 5 ? YOUNG : n === 3 ? PETER : LAMP, lerp(6, 4, q)); } // 人推不开的门打开了
    },
    left({ s, now }) {
      day(0.6); hills(104, L, R, 0.8); g.fillStyle = '#1d3f70'; g.fillRect(L, 104, R - L, 60); wavesAt(110, 152, now, LAMP, 0.36); shape([[L, 156], [60, 148, 200, 158], [330, 166, R, 152], [R, 700], [L, 700]]); g.closePath(); fill('#232c48'); ink(STONE, 0.9, 1.4); boat(60, 170, 0.8, -0.06, { sail: 0 }); for (let r = 0; r < 4; r++) { path(Array.from({ length: 9 }, (_, n) => [116 + n * 6, 176 + r * 6 + Math.sin(n * 1.3 + r) * 2])); ink('206,196,160', 0.9, 1.1); } for (let n = 0; n < 9; n++) seg(116 + n * 6, 174, 118 + n * 6, 196, '206,196,160', 0.8, 1); house(230, 192, 0.95, now, { stair: 0 }); const t = ramp(s, 0.2, 7), X = lerp(90, 370, t); prints((q) => [lerp(20, X - 10, q), 250], 1, LAMP, 0.7, 0.03); for (let n = 0; n < 12; n++) one(X - 26 - (n % 6) * 17, 212 + (n > 5 ? 20 : 0) + (n % 2) * 5, n ? LAMP : PETER, 5.4); jesus(X, 218, now, 9); // 船、网、家都留在后头
    },
    throne({ s, now }) {
      sky(1); K.dawn(ramp(s, 0.4, 5)); const k = ramp(s, 1, 5.4); far(150, 0.9); ground(156, '#24483f'); meadow(k); haze(200, 120, 300 * k + 1, 200 * k + 1, 1.3 * k); rays(200, 120, 90, 110 + 40 * k, GOLD, k, 40, 2); throne(200, 224, 1.45); jesus(200, lerp(40, 146, ramp(s, 0.6, 3.8)), now, 12); // 天地都换新了
    },
    twelve({ s, now }) {
      sky(1); K.dawn(0.8); far(160, 0.7); ground(166, '#24483f'); haze(200, 90, 260, 150, 1); throne(200, 144, 0.92); jesus(200, 94, now, 10); for (let n = 0; n < 12; n++) { const a = Math.PI * (0.03 + (n / 11) * 0.94), x = 200 - Math.cos(a) * 178, y = 130 + Math.sin(a) * 82, k = ramp(s, 0.4 + n * 0.32, 1.6 + n * 0.32); throne(x, y, 0.36, k); one(x, lerp(y + 30, y - 18, k), n === 0 ? PETER : LAMP, 4.8, k); } for (let n = 0; n < 12; n++) folkAt(34 + n * 30, 246, 9, 9, 5, { r: 2.6, a: ramp(s, 3.6 + n * 0.12, 5 + n * 0.12), from: n * 9 }); // 十二个座位，十二族人
    },
    hundred({ s, now }) {
      day(0.75); far(120); ground(126, '#2a3a44'); const k = ramp(s, 0.8, 7); for (let r = 0; r < 5; r++) for (let c = 0; c < 17; c++) { const x = 200 + (c - 8) * (46 + r * 6), y = 146 + r * 26, d = Math.hypot(c - 8, (r - 2) * 1.6) / 9, q = c === 8 && r === 2 ? 1 : ramp(k, d * 0.8, d * 0.8 + 0.2); if (q <= 0) continue; if ((c + r) % 2 === 0) house(x, y, (0.34 + r * 0.04) * q, now, { stair: 0 }); else { wheat(x - 17, x + 17, y, 1, now, undefined, q, 13); one(x + (r % 2 ? 12 : -12), y - 18, (c + r) % 4 === 1 ? CHILD : c % 3 ? LAMP : PINK, 3.4, q); } } haze(200, 190, 260 * k + 1, 120 * k + 1, 0.8 * k); // 一间屋，变成望不到边的屋和田
    },
    last({ s, now }) {
      sky(1); far(150, 0.5); ground(156, '#1a2140'); road((t) => [lerp(L, R, t), 226], 40, 40); const o = ramp(s, 2.4, 4), t = ramp(s, 3.6, 7.2); haze(48, 160, 110 * o + 1, 100 * o + 1, 1.4 * o); kdoor(350, 204, 0.62, 0, now); kdoor(48, 204, 0.62, o, now); for (let n = 0; n < 9; n++) { const x = lerp(312 - n * 24 - 24 * (1 - ramp(s, 0, 1.6)), 254 - n * 24, t); one(x, 220 + (n % 2) * 9, n > 6 ? YOUNG : n < 2 ? PETER : LAMP, lerp(n < 2 ? 8.6 : n > 6 ? 4.6 : 6, n < 2 ? 5 : n > 6 ? 8.6 : 6, t), lerp(n > 6 ? 0.6 : 1, n < 2 ? 0.6 : 1, t)); } // 门在另一头打开：排最后的成了最前
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
