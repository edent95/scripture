// 《使徒行传》第 2 章故事版的画面：五旬节的风和火舌、各人的家乡话、彼得站起来讲、那一天的三千人、在一起过日子。
// 光的说法照第 1 章（acts-1.js 开头）：彼得 橙，约翰 蓝白带柔光，信的人 蓝白，耶稣 金。圣灵只画风和光点；火舌落在每盏光的右上方，不碰着光。
// 讲道里说到的事（十字架、松开的绳子、大卫的坟、宝座）照他说的画，不画人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, KING, MARY, PETER, RND, STONE, actsProps, scatter } from './acts-1.js';

const WOMAN = '250,208,216', b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('五旬节到了', 'feast', 7.5),
  b('好像一阵猛烈的大风', 'room', 6.5, { wind: 1 }),
  b('又有像火一样的舌头', 'room', 6.5, { wind: 0.4, fire: 1 }),
  b('说起别种语言来', 'room', 6.5, { wind: 0.25, fire: 1, speak: 1, cu: 1 }),
  b('许多人聚拢过来', 'gather', 7),
  b('不都是加利利人吗', 'home', 7),
  b('他们当中哪里的人都有', 'lands', 8),
  b('摸不着头脑', 'puzzle', 6.5),
  b('灌满了甜酒', 'wine', 6.5),
  b('白天的第三时', 'morning', 7),
  b('浇在所有的人身上', 'pour', 7.5),
  b('你们的老年人要做异梦', 'dream', 7.5),
  b('月亮要变为血', 'dark', 7.5),
  b('凡呼求主名的人', 'call', 7),
  b('用异能、奇事和神迹', 'deeds', 7.5),
  b('把他钉死了', 'cross', 6.5),
  b('上帝却解开了死亡的痛苦', 'loose', 7),
  b('也不会让你的圣者见到朽坏', 'harp', 7),
  b('他的坟墓到今天还在', 'tomb', 7),
  b('讲的是基督的复活', 'throne', 7.5),
  b('我们都是这件事的见证人', 'high', 7.5),
  b('放在你脚下当脚凳', 'stool', 7),
  b('你们钉在十字架上的这位', 'lord', 7),
  b('觉得扎心', 'pierced', 6.5),
  b('你们要悔改', 'wash', 7),
  b('在远方的人的', 'afar', 7.5),
  b('这个弯曲的世代', 'crooked', 7),
  b('增加了约三千人', 'three', 8),
  b('掰饼，就是把饼掰开', 'bread', 6.5),
  b('起了敬畏的心', 'awe', 6.5),
  b('变卖田产和家业', 'share', 7.5),
  b('到圣殿里去', 'temple', 7),
  b('主天天把得救的人', 'daily', 8),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), room: { wind: 0, fire: 0, speak: 0 } };
const HALL = [[46, 236], [64, 214], [88, 246], [116, 222], [140, 252], [160, 214], [184, 238], [214, 218], [232, 254], [256, 230], [284, 212], [300, 246], [326, 226], [342, 250], [20, 218], [372, 232], [-40, 236], [-90, 220], [-140, 244], [440, 238], [490, 222], [540, 246], [-190, 226], [600, 232]];
const MASS = scatter(76, L, R, 222, 276, 2202, 21), THREE = scatter(420, L, R, 176, 280, 2203, 12), STREET = scatter(40, -60, 460, 226, 272, 2204, 20), AROUND = scatter(26, 20, 380, 236, 276, 2205, 22);
const SPEECH = ['250,206,150', '180,232,200', '196,190,255', '246,176,180', '160,220,244', '232,232,160'];

const sets = (K) => {
  const A = actsProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, seg, sky } = K;
  const { W, altar, beams, boat, box, breath, coin, court, cross, crowd, curve, day, fade, far, ground, haze, hollow, house, jerusalem, jesus, john, loaf, loft, mat, one, paving, peter, pile, prints, quad, reeds, road, rope, say, seat, shape, tongue, tufts, upper, village, walkers, wet } = A;
  const twelve = (now, y0 = 214) => { for (let n = 0; n < 11; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (24 + Math.floor(n / 2) * 24), y = y0 + 4 + ((n * 7) % 5) * 2; n === 0 ? john(x, y, now) : one(x, y, LAMP, 5, 1, now); } };
  /** 街上：一排屋子，当中是有楼上那间的 */
  const street = (now, d = 0.6) => { day(d); far(140, 0.8); for (const [x, k] of [[-310, 1], [-190, 1.1], [-70, 0.95], [50, 1], [350, 1.05], [470, 1], [590, 1.1], [710, 1]]) house(x, 178, k, now, { stair: x % 3 ? 1 : 0, lit: 0.25 }); loft(204, 180, 0.9, now, 0.6); paving(180, '#232b49'); };
  return {
    feast({ s, now }) {
      day(0.55); far(136, 0.9); ground(142, '#20294a'); jerusalem(230, 176, 0.74, now, { lit: 0.8 }); for (let n = 0; n < 64; n++) { const [a, c] = RND[n + 10], x = L + a * (R - L), y = 206 + c * 66; if (Math.abs(x - 214) < 76) continue; W.wheat(x, y, 17 + c * 12, now, 0.85); }
      for (const [x, y] of [[36, 236], [84, 252], [350, 240], [-70, 246], [470, 248], [570, 236]]) at(x, y, 0, () => { for (let n = -5; n <= 5; n++) { shape([[n * 1.4, 0], [n * 0.7, -12, n * 3.4, -34 + Math.abs(n)]]); ink('231,191,106', 0.95, 1.5); for (const e of [0, 5]) { ell(n * 3.4 - n * e * 0.08, -34 + Math.abs(n) + e, 1.6, 3); fill('#e2bd6a'); } } seg(-7, -13, 7, -13, '180,120,70', 1, 3.4); });
      const P = curve([190, 292], [196, 250], [250, 224], [230, 180]), t = ramp(s, 0, 7); road(P, 30, 10); for (let n = 0; n < 26; n++) { const q = t * 0.62 + (n / 26) * 0.9 - 0.45; if (q < 0.02 || q > 0.98) continue; const [x, y] = P(q); light(x + (RND[n][0] - 0.5) * 22 * (1.1 - q), y, lerp(4, 1.9, q), LAMP, 1); }
    },
    room({ now, p }) {
      const v = p.wind; upper(now, { open: 0.3, day: 0.4 }); if (v > 0.02) { for (let n = 0; n < 4; n++) { const x = 324 + n * 14, w = Math.sin(now * 4 + n) * 7 * v; shape([[x, 106], [x + 13, 106], [x + 13 - 12 * v + w, 150, x + 12 - 26 * v + w, 190], [x - 24 * v + w, 192], [x - 10 * v + w, 150, x, 106]]); g.closePath(); fill(n % 2 ? '#5a3a52' : '#6a4660'); ink('226,180,210', 0.8, 1); } breath(now, v, 200, 220, { w: 220, n: 26 }); breath(now + 3, v * 0.9, 90, 200, { w: 170, n: 14 }); breath(now + 5, v * 0.9, 330, 200, { w: 170, n: 14 }); }
      HALL.forEach(([x, y], n) => { if (p.speak > 0.02 && n % 2 === 0) say(x, y, n % 4 ? -0.5 : Math.PI + 0.5, now + n * 0.7, SPEECH[n % 6], p.speak, 34, 13, 0.7); n === 6 ? peter(x, y, now, 6.4) : n === 9 ? john(x, y, now) : one(x, y, n % 5 === 3 ? (n === 3 ? MARY : WOMAN) : LAMP, 5, 1, now); });
      // 火先在上面，再一条条分开，落到各人旁边
      if (p.fire > 0.01) HALL.forEach(([x, y], n) => { const k = ramp(p.fire, (n % 7) * 0.05, 0.62 + (n % 7) * 0.05); tongue(lerp(200 + (x - 200) * 0.25, x, k), lerp(66, y, k), lerp(0.5, 1, k) * cl(p.fire * 8), now + n); });
    },
    gather({ s, now }) {
      street(now, 0.62); breath(now, 0.6, 220, 120, { w: 90, n: 9 }); STREET.forEach(([x, y], n) => { const k = ramp(s, 0.2 + (n % 8) * 0.16, 4 + (n % 8) * 0.3), e = x < 200 ? -1 : 1, X = lerp(x + e * 230, 200 + (x - 200) * 0.82, k), Y = lerp(y + 6, 200 + (y - 226) * 1.5, k); light(X, Y - Math.abs(Math.sin(now * 5 + n)) * 2 * (1 - k), 4.3, SPEECH[n % 6], 1); if (k < 0.96) for (let m = 1; m < 4; m++) { ell(X + e * m * 7, Y + 5, 1.7, 1); fill(`rgba(${LAMP},${0.55 - m * 0.13})`); } });
    },
    home({ s, now }) {
      // 一个加利利人说话；三个听的人各自看见自己的家乡
      day(0.35); far(170, 0.5); ground(176, '#1b2442'); haze(66, 214, 60, 40, 0.8); one(66, 214, LAMP, 8.4, 1, now); tongue(66, 214, 1.25, now); [[178, 236, '250,206,150'], [268, 244, '180,232,200'], [352, 234, '196,190,255']].forEach(([x, y, c], n) => { const k = ramp(s, 0.4 + n * 1.2, 2.2 + n * 1.2), Y = y - 104; for (let m = 0; m < 14; m++) { const q = (now * 0.22 + m / 14) % 1; if (q < k) { ell(lerp(78, x - 9, q), lerp(212, y, q) - Math.sin(Math.PI * q) * (10 + n * 9), 1.8, 1.8); fill(`rgba(${q > 0.5 ? c : LAMP},0.95)`); } } one(x, y, c, 7, 1, now); haze(x, Y - 10, 70 * k + 1, 56 * k + 1, 0.8 * k, c); fade(k, () => { shape([[x - 42, Y + 4], [x - 20, Y - 4, x, Y], [x + 22, Y - 4, x + 42, Y + 4], [x + 10, Y + 14, x - 42, Y + 4]]); g.closePath(); fill('#24325a'); ink(c, 0.8, 1); if (n === 0) { palm(x - 14, Y, 52, 1); palm(x + 14, Y + 2, 38, 1); reeds(x + 28, Y + 3, 0.7, now); } else if (n === 1) { shape([[x - 34, Y + 1], [x - 14, Y - 44], [x - 2, Y - 28], [x + 10, Y - 56], [x + 36, Y + 2]]); g.closePath(); fill('#2c3a5e'); ink(c, 1, 1.4); A.olive(x - 26, Y + 6, 0.4, now); A.olive(x + 28, Y + 7, 0.36, now); } else { A.fold(x + 30, Y + 4, 0.01); house(x, Y + 2, 0.62, now, { stair: 1 }); } }); });
    },
    lands({ s, now }) {
      // 天下各处：东边的山、两河、埃及、海、罗马来的船，都往这座城来
      const k = ramp(s, 0.2, 7); sky(1); hills(92, L, R, 0.9); g.fillStyle = '#16213f'; g.fillRect(L, 91, R - L, 500); g.save(); shape([[L, 118], [60, 112, 130, 124], [168, 150, 128, 182], [60, 214, L, 208]]); g.closePath(); g.clip(); A.pool(112, now, '#1d3a68'); g.restore(); W.voyage(60, 150, 0.42, now, 1); shape([[64, 186], [88, 178, 112, 184], [98, 194, 64, 186]]); g.closePath(); fill('#26345a'); ink(STONE, 0.9, 1);
      for (const e of [0, 13]) { const pts = []; for (let q = 0; q <= 1.01; q += 0.05) pts.push([lerp(306, 420, q) + Math.sin(q * 6 + e) * 6, lerp(92, 182, q) + e]); path(pts); ink('96,150,214', 0.95, 2.4); } for (const [x, y] of [[334, 112], [356, 128], [384, 146]]) palm(x, y, 18, 0.9); for (const [x, y, q] of [[250, 98, 1], [278, 102, 1.2], [214, 96, 0.8]]) { path([[x - 18 * q, y], [x, y - 28 * q], [x + 18 * q, y]]); g.closePath(); fill('#25345a'); ink(PALE, 0.9, 1); }
      for (const [x, y, q] of [[36, 252, 1], [62, 258, 0.72]]) { path([[x - 20 * q, y], [x, y - 28 * q], [x + 22 * q, y]]); g.closePath(); fill('#5a4c36'); ink('240,214,150', 0.95, 1.1); seg(x, y - 28 * q, x + 6 * q, y, '240,214,150', 0.6, 0.8); } shape([[L, 262], [100, 266, 120, 236], [126, 222, 122, 206]]); ink('96,150,214', 0.95, 3); palm(98, 250, 20, 0.9); shape([[300, 262], [340, 240, 380, 254], [430, 236, 520, 262]]); g.closePath(); fill('#4a4032'); ink('226,196,140', 0.8, 1); W.tileHouse(-60, 104, 40, 20, 1); W.tileHouse(30, 106, 34, 18, 1);
      jerusalem(212, 216, 0.38, now); [[30, 104], [60, 146], [96, 184], [214, 100], [256, 100], [300, 100], [372, 140], [396, 176], [360, 250], [300, 256], [46, 262], [120, 252]].forEach(([x, y], n) => { for (let m = 0; m < 3; m++) { const q = cl(k * 1.15 - m * 0.09 - (n % 4) * 0.03); light(lerp(x, 212 + (x - 212) * 0.1, q), lerp(y, 220, q) - Math.sin(Math.PI * q) * 8, 2.7, SPEECH[n % 6], 1); } });
    },
    puzzle({ s, now }) {
      street(now, 0.5); for (let n = 0; n < 8; n++) { const x = 34 + n * 47, y = 218 + (n % 3) * 19, k = s * (n % 2 ? 0.5 : -0.5), c = SPEECH[n % 6]; for (let m = 0; m < 3; m++) { const t = m * 2.1 + k + n, G = ramp(s, 0.6, 5), u = lerp(200 + (RND[n * 3 + m][0] - 0.5) * 300, x + Math.cos(t) * 14, G), v = lerp(214 + RND[n * 3 + m][1] * 60, y + Math.sin(t) * 8, G); one(u, v, SPEECH[(n + m) % 6], 4.4, 1, now); if (m === Math.floor(now * 0.6 + n) % 3) say(u, v, Math.atan2(y - v, x - u), now + n, c, 1, 20, 7, 0.4); } }
    },
    wine({ s, now }) {
      street(now, 0.45); const k = ramp(s, 0.6, 4); at(272, 240, lerp(0, 0.62, k), () => jar(0, 0, 76, 1)); if (k > 0.4) { const q = ramp(k, 0.4, 0.7); shape([[318, 182], [334, 188, 336, 182 + 44 * q], [331, 182 + 44 * q], [328, 194, 314, 188]]); g.closePath(); fill('#b8487a'); } A.cup(333, 252, 1.05, ramp(s, 2.6, 5.4)); [[362, 230], [380, 248], [368, 210]].forEach(([x, y], n) => { one(x, y, '222,142,150', 5.4, 1, now); say(x, y, Math.PI + 0.2, now + n, '222,142,150', 1, 66, 10, 0.4); }); [[60, 222], [88, 238], [118, 220], [146, 242], [36, 244], [176, 224], [106, 256]].forEach(([x, y], n) => { n === 3 ? peter(x, y, now) : one(x, y, LAMP, 5, 1, now); tongue(x, y, 0.9, now + n); });
    },
    morning({ s, now }) {
      const k = ramp(s, 0.2, 5), q = ramp(s, 1, 4); street(now, 0.4 + 0.35 * k); const t = lerp(0.03, 0.26, k), x = 200 + Math.cos(Math.PI * t) * 176, y = 150 - Math.sin(Math.PI * t) * 150; haze(x, y, 90, 76, 0.9); ell(x, y, 12, 12); fill('#ffe09a'); ink('255,244,214', 1, 1.1);
      twelve(now, lerp(232, 200, q)); peter(200, lerp(236, 200, q), now, lerp(6, 9, q)); say(200, 200, Math.PI / 2, now, PETER, ramp(s, 3, 4.4), 60, 16, 1); crowd(MASS.map(([u, v, z]) => [u, 238 + (v - 222) * 0.8, z]), now, { r: 4.2 });
    },
    pour({ s, now }) {
      const k = ramp(s, 0.2, 5); sky(1); ground(206, '#17203c'); haze(200, -30, 420, 150, 1.1 * k, HOLY); for (const [x, w] of [[200, 190], [40, 170], [360, 170], [-140, 180], [540, 180]]) breath(now + x, k, x, 236, { w, n: 13, top: -110 }); [[60, 234, WOMAN], [92, 250, LAMP], [128, 230, LAMP], [160, 250, WOMAN], [198, 232, LAMP], [236, 252, LAMP], [268, 232, WOMAN], [302, 250, LAMP], [338, 234, LAMP], [30, 250, LAMP], [372, 248, WOMAN]].forEach(([x, y, c], n) => { const q = ramp(s, 1.6 + (n % 5) * 0.4, 3.4 + (n % 5) * 0.5); haze(x, y, 40 * q, 28 * q, q, HOLY); one(x, y, c, lerp(3.4, [6.4, 4, 5.4][n % 3], q), lerp(0.5, 1, q), now); }); crowd(MASS.filter(([x]) => x < 0 || x > 400), now, { a: 0.5 + 0.5 * k });
    },
    dream({ s, now }) {
      // 年轻的抬头，看见天边亮开；年老的在席上睡着，梦里一条发光的路
      const k = ramp(s, 0.4, 3), q = ramp(s, 2, 6); sky(1); far(170, 0.6); ground(176, '#17203c'); haze(96, 66, 130 * k + 1, 74 * k + 1, 1.2 * k); for (let n = 0; n < 22; n++) { const [a, c] = RND[n + 60]; light(96 + (a - 0.5) * 150, 40 + c * 70, 1.4 + a, n % 3 ? HOLY : GOLD, k * (0.6 + 0.4 * Math.sin(now * 2 + n))); } [[72, 228], [106, 236], [134, 224]].forEach(([x, y], n) => { one(x, y, LAMP, 6, 1, now); for (let m = 0; m < 6; m++) { const u = (now * 0.18 + m / 6 + n * 0.2) % 1; ell(lerp(x, 96, u), lerp(y - 9, 90, u), 1.5, 1.5); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * u)})`); } });
      A.pallet(304, 246, 0.84); one(286, 214, '236,220,190', 6.6, lerp(1, 0.7, q), now); haze(306, 116, 100 * q + 1, 60 * q + 1, 0.9 * q, '196,190,255'); fade(q, () => { const P = (t) => [lerp(240, 372, t), 146 - t * 46 + Math.sin(t * 7) * 7]; for (let t = 0; t < q; t += 0.02) { const [x, y] = P(t); ell(x, y, 2.4, 1.7); fill(`rgba(${GOLD},0.95)`); } jerusalem(362, 106, 0.2, now); for (const [x, y] of [[268, 128], [306, 112]]) A.olive(x, y, 0.4, now); light(...P(q), 4, GOLD, 1); }); for (let m = 0; m < 6; m++) { ell(lerp(289, 300, m / 6), lerp(202, 158, m / 6), 1.4 + m * 0.6, 1.2 + m * 0.5); fill(`rgba(196,190,255,${0.7 * q})`); }
    },
    dark({ s, now }) {
      const k = ramp(s, 0.8, 5); sky(1 - k * 0.5); K.dawn(0.4 * (1 - k)); hills(196, L, R, 0.9); g.fillStyle = '#10172d'; g.fillRect(L, 195, R - L, 400); for (let n = 0; n < 7; n++) { const x = -200 + n * 130 + RND[n][0] * 40, q = ramp(s, 0.4 + (n % 3) * 0.7, 2.4 + (n % 3) * 0.7); W.fire(x, 226 + (n % 3) * 12, 0.9 + (n % 2) * 0.4, now, q); for (let m = 0; m < 8; m++) { const u = (now * 0.09 + m / 8 + n * 0.13) % 1; haze(x + Math.sin(u * 4 + n) * 16 + u * 20, 200 - u * 130, 22 + u * 30, 16 + u * 20, 0.75 * q * Math.sin(Math.PI * u), '104,108,132'); } }
      haze(110, 74, 90 * (1 - k) + 1, 76 * (1 - k) + 1, 1 - k); ell(110, 74, 22, 22); fill(`rgb(${Math.round(lerp(255, 24, k))},${Math.round(lerp(224, 28, k))},${Math.round(lerp(154, 46, k))})`); ink(k > 0.5 ? '176,150,110' : '255,244,214', 1, 1.6); haze(296, 70, 80, 66, 0.7, k > 0.5 ? '196,60,56' : GOLD); ell(296, 70, 20, 20); fill(`rgb(${Math.round(lerp(233, 170, k))},${Math.round(lerp(215, 58, k))},${Math.round(lerp(166, 52, k))})`); ink('250,200,170', 0.9, 1.2); for (const [x, y, r] of [[-6, -5, 4], [6, 4, 5], [-3, 8, 2.6]]) { ell(296 + x, 70 + y, r, r * 0.8); fill('rgba(70,24,30,0.4)'); }
    },
    call({ s, now }) {
      const k = ramp(s, 0.4, 3); sky(1); far(196, 0.6); ground(202, '#141c36'); haze(200, 60, 150, 110, 0.6 + 0.6 * k); light(200, 60, 9, GOLD, 1); [[36, 236], [84, 250], [128, 232], [172, 252], [226, 236], [270, 254], [316, 234], [362, 250], [-60, 240], [-140, 250], [460, 240], [540, 252]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + (n % 6) * 0.5, 2.2 + (n % 6) * 0.5); for (let m = 0; m < 4; m++) { const u = (now * 0.2 + m / 4 + n * 0.13) % 1; if (q > 0) light(lerp(x, 200, u), lerp(y - 8, 72, u), 1.6, LAMP, 0.9 * q * Math.sin(Math.PI * u)); } haze(x, y, 34 * q, 22 * q, q); one(x, y, LAMP, 5.2, 1 - ramp(q, 0.6, 1), now); one(x, y, '255,232,170', 5.4, ramp(q, 0.6, 1), now); });
    },
    deeds({ s, now }) {
      // 他们亲眼看见过的：水变酒的石缸、分给众人的饼、病好了留下的席子
      const x = lerp(20, 360, cl(s / 7)), q = (u) => ramp(x, u - 26, u + 14); day(0.4); A.lake(126, 164, now); boat(322, 156, 0.62, now); g.fillStyle = '#1f2946'; g.fillRect(L, 164, R - L, 400); seg(L, 164, R, 164, STONE, 0.6, 1); haze(56, 200, 60, 50, 0.9 * q(56)); for (const [u, v, h] of [[38, 238, 62], [80, 244, 54]]) { jar(u, v, h, 1); ell(u, v - h * 0.97, h * 0.17, h * 0.05); fill(q(u) > 0.5 ? '#c23c6c' : '#5a8ad0'); if (q(u) > 0.5) for (let n = 0; n < 4; n++) { const w = (now * 0.4 + n / 4) % 1; ell(u + (n - 1.5) * 5, v - h - w * 16, 1.6, 1.6); fill(`rgba(232,110,150,${1 - w})`); } } haze(160, 212, 70, 40, 0.9 * q(160)); [[136, 222], [154, 214], [172, 226], [190, 216], [148, 230], [182, 232]].forEach(([u, v], n) => fade(n < 2 ? 1 : q(160 + n * 5), () => loaf(u, v, 9))); A.fish(164, 204, 0.6, now); A.pallet(270, 226, 0.6); one(lerp(262, 296, q(270)), lerp(206, 200, q(270)), LAMP, 5.4, lerp(0.35, 1, q(270)), now); prints((t) => [lerp(296, 350, t), 214], q(280), LAMP, 1, 0.16); jesus(x, 252, now, 7.8); prints((t) => [lerp(10, x, t), 264], 0.98, GOLD, 1, 0.05);
    },
    cross({ s, now }) {
      const k = ramp(s, 1, 5); day(0.45 * (1 - k)); far(196, 0.8); shape([[L, 250], [90, 240, 130, 206], [200, 172, 270, 206], [310, 240, R, 250], [R, 700], [L, 700]]); g.closePath(); fill('#1c2543'); ink(STONE, 0.8, 1.2); jerusalem(40, 208, 0.34, now, { lit: 0.4 }); cross(200, 190, 128); haze(200, 150, 70, 60, 0.5 * k, '196,60,56'); one(236, 214, GOLD, 8, 1 - k, now); hollow(236, 214, 8, k); for (const [x, y] of [[300, 236], [326, 246], [350, 232]]) { one(x, y, '226,110,88', 4.6, 1, now); A.spear(x + 9, y + 12, 44, 0.05); }
    },
    loose({ s, now }) {
      // 绳子捆着石门；绳子一股股松开落地，光从里面出来
      const k = ramp(s, 0.6, 3.6), q = ramp(s, 2.6, 6); sky(1); K.dawn(0.45 * q); far(170, 0.6); ground(214, '#1a2340'); haze(200, 170, 230 * q + 1, 170 * q + 1, 1.2 * q); shape([[70, 216], [78, 130, 130, 98], [200, 70, 276, 100], [326, 134, 332, 216]]); g.closePath(); fill('#2b3350'); ink(STONE, 1, 1.6); box(166, 140, 68, 76, '#070b17', STONE, 1, 1.6); if (q > 0.01) { g.fillStyle = `rgba(255,232,170,${0.9 * q})`; g.fillRect(167, 141, 66, 75); } at(-72 * q, 0, 0, () => { box(162, 136, 76, 80, '#454d6c', STONE, 1, 1.6); for (let n = 0; n < 8; n++) seg(170 + n * 8, 146 + ((n * 13) % 56), 176 + n * 8, 144 + ((n * 13) % 56), STONE, 0.4, 0.9); });
      for (let n = 0; n < 3; n++) { const d = ramp(k, n * 0.22, 0.4 + n * 0.22), y = 156 + n * 20, pts = []; for (let m = 0; m <= 16; m++) { const t = m / 16; pts.push([lerp(142, 258, t) + (n - 1) * 5 * d, lerp(y + Math.sin(t * Math.PI) * 3, 226 + n * 9 + Math.sin(t * 9 + n * 2) * 5, d)]); } rope(pts, 5); } if (q > 0.3) { jesus(212, 178, now, 10 * q); beams(212, 178, q, 26, 60, 24); }
    },
    harp({ s, now }) {
      // 大卫的琴；那点光往下落到深处，没有被留在那里，又上来
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 3, 6.4); sky(1); moon(330, 40, 1); ground(150, '#1a2340', 0.6); shape([[196, 152], [222, 176, 210, 300], [396, 300], [388, 180, 372, 152]]); g.closePath(); fill('#070a16'); ink(STONE, 0.7, 1.2); for (let n = 0; n < 9; n++) seg(214, 164 + n * 12, 223, 168 + n * 12, STONE, 0.4, 1); at(108, 218, 0.1, () => { g.scale(1.6, 1.6); g.beginPath(); g.moveTo(-14, -38); g.bezierCurveTo(-22, -18, -15, 0, 0, 2); g.bezierCurveTo(15, 0, 22, -18, 14, -38); ink(GOLD, 1, 3.2); seg(-17, -34, 17, -34, GOLD, 1, 2.6); for (let n = -3; n <= 3; n++) seg(n * 3.3, -34, n * 2.2, -2 - Math.abs(n), '255,244,214', 0.9, 0.8); }); one(48, 226, KING, 7.4, 1, now); for (let n = 0; n < 8; n++) { const u = (now * 0.16 + n / 8) % 1; light(lerp(124, 230, u), 160 - Math.sin(u * 3) * 26, 1.7, GOLD, Math.sin(Math.PI * u)); }
      const y = q > 0 ? lerp(256, 112, q) : lerp(128, 256, k); haze(296, y, 80, 60, 1); one(296, y, GOLD, 8.4, 1, now); for (let n = 1; n < 10; n++) { ell(296 + Math.sin(n) * 3, y + (q > 0 ? n * 9 : -n * 9), 1.8, 1.8); fill(`rgba(${GOLD},${0.7 - n * 0.06})`); }
    },
    tomb({ s, now }) {
      // 大卫的坟还封着，长了草；彼得指给他们看
      const k = ramp(s, 0.6, 4.6); day(0.45); far(142, 0.8); jerusalem(330, 170, 0.42, now, { lit: 0.5 }); ground(178, '#1c2544'); shape([[30, 226], [36, 150, 96, 128], [170, 108, 226, 146], [252, 180, 254, 226]]); g.closePath(); fill('#2b3350'); ink(STONE, 1, 1.6); box(104, 156, 78, 70, '#3a4362', STONE, 1, 1.4); box(96, 146, 94, 11, '#4a5170', STONE, 1, 1.3); box(112, 166, 62, 60, '#565d7c', STONE, 1, 1.6); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 5]; seg(118 + a * 46, 174 + c * 44, 124 + a * 46, 172 + c * 44, STONE, 0.45, 0.9); } tufts(228, 40, now, 60); for (let n = 0; n < 6; n++) { const x = 112 + n * 12; shape([[x, 227], [x + 3, 214, x + (n % 2 ? 6 : -4), 204 - (n % 3) * 6]]); ink('150,206,186', 0.9, 1.3); } for (let n = 0; n < 10; n++) { const q = n / 10; if (q < k) { ell(lerp(290, 190, q), lerp(236, 206, q), 1.8, 1.8); fill(`rgba(${PETER},0.9)`); } } peter(lerp(372, 304, k), lerp(248, 238, k), now, 8); [[334, 252], [360, 238], [278, 256], [250, 262], [384, 256]].forEach(([x, y], n) => one(lerp(x + 120, x, k), y, LAMP, 5, 1, now));
    },
    throne({ s, now }) {
      const k = ramp(s, 0.8, 5.6); sky(1); K.dawn(0.4 * k); ground(222, '#161f3a'); haze(200, 120, 210 * k + 30, 150 * k + 30, 0.4 + 0.8 * k); for (let n = 0; n < 4; n++) box(106 + n * 14, 226 - n * 11, 188 - n * 28, 11.4, n % 2 ? '#39425f' : '#434c6a', STONE, 0.95, 1.1); box(166, 104, 68, 90, '#5a3a62', GOLD, 1, 1.8); box(175, 112, 50, 58, '#7a4a70', GOLD, 0.7, 1); for (const e of [162, 238]) { box(e - 5, 96, 10, 98, '#8a6c38', GOLD, 1, 1.3); ell(e, 94, 7, 7); fill('#a5813f'); ink(GOLD, 1, 1.2); } box(158, 164, 84, 12, '#8a6c38', GOLD, 1, 1.4);
      A.box(10, 200, 60, 40, '#2b3350', STONE, 1, 1.4); A.box(26, 210, 28, 30, '#070b17', STONE, 1, 1.2); const P = curve([40, 226], [70, 130], [130, 40], [200, 60]), [x, v] = P(k); for (let q = 0; q < k; q += 0.03) { const [u, w] = P(q); ell(u, w, 1.8, 1.8); fill(`rgba(${GOLD},0.85)`); } jesus(x, v, now, lerp(6, 10, k));
    },
    high({ s, now }) {
      const k = ramp(s, 0.4, 3); sky(1); haze(200, 36, 300, 130, 1.2); jesus(200, 40, now, 10); beams(200, 40, 1, 24, 64, 26); loft(200, 226, 0.92, now, 1); ground(226, '#18213d'); breath(now, k, 200, 170, { w: 220, top: 46, n: 28 }); [[70, 244], [100, 256], [132, 246], [268, 248], [300, 258], [330, 244]].forEach(([x, y], n) => { n === 2 ? peter(x, y, now, 7) : one(x, y, LAMP, 5.2, 1, now); tongue(x, y, k, now + n); });
    },
    stool({ s, now }) {
      // 仇敌的矛和盾放倒在宝座脚前，叠成垫脚的
      const k = ramp(s, 0.6, 5); sky(1); ground(212, '#161f3a'); haze(200, 92, 200, 140, 1); seat(200, 178, 2.1); jesus(290, 86, now, 9.4); box(150, 178, 100, 10, '#39425f', STONE, 1, 1.2); [[70, -0.2], [330, 0.2], [110, -0.1], [300, 0.1]].forEach(([x, r], n) => { const q = ramp(k, n * 0.14, 0.55 + n * 0.14); A.spear(lerp(x, 164 + n * 22, q), lerp(214, 204 + n * 3, q), 74, lerp(r, n % 2 ? 1.46 : -1.46, q)); }); [[92, 0], [318, 1]].forEach(([x, e]) => { const q = ramp(k, 0.2, 0.9), X = lerp(x, 168 + e * 92, q), Y = lerp(204, 220 - e * 10, q); ell(X, Y, 15 - e * 3, lerp(21, 7 - e * 2, q)); fill('#5c2a2c'); ink('222,156,96', 1, 1.8); }); [[40, 240], [70, 254], [342, 252], [366, 238]].forEach(([x, y]) => one(x, y, '226,110,88', 5, lerp(1, 0.4, k), now));
    },
    lord({ s, now }) {
      const k = ramp(s, 0.6, 5), y = lerp(150, 44, k), x = lerp(270, 214, k); sky(1); K.dawn(0.5 * k); far(186, 0.8); ground(192, '#1b2442'); jerusalem(96, 210, 0.5, now, { lit: 0.5 + 0.5 * k }); shape([[230, 214], [280, 172, 304, 170], [336, 172, 390, 214]]); g.closePath(); fill('#25304e'); ink(STONE, 0.8, 1.2); cross(306, 174, 66); haze(x, y, 260 * k + 40, 160 * k + 40, 1.1); jesus(x, y, now, lerp(6, 11, k)); crowd(MASS.filter((_, n) => n % 2).map(([u, v, z]) => [u, 236 + (v - 222) * 0.6, z]), now, { r: 3.8 });
    },
    pierced({ s, now }) {
      const k = ramp(s, 0.4, 4.4); street(now, 0.45); peter(200, 196, now, 8.6); twelve(now, 196); AROUND.forEach(([x, y], n) => { const q = ramp(s, 0.6 + (n % 6) * 0.4, 1.8 + (n % 6) * 0.4), u = 200 + (x - 200) * lerp(1.25, 0.94, k), v = lerp(y + 8, y - 6, k); for (let m = 0; m < 3; m++) { const w = (now * 0.4 + m / 3 + n * 0.21) % 1; if (q < 1) { ell(lerp(200, u, w), lerp(206, v, w), 1.4, 1.4); fill(`rgba(${PETER},${0.8 * (1 - q)})`); } } one(u, v, LAMP, 6, 1 - q, now); one(u, v, '250,150,120', 6.2, q, now); });
    },
    wash({ s, now }) {
      // 灰的走进水池，出来是亮的
      day(0.55); far(130, 0.7); A.colonnade(L, R, 170, 52, 34, 0.9); g.fillStyle = '#232c4a'; g.fillRect(L, 168, R - L, 400); seg(L, 168, R, 168, STONE, 0.8, 1.2); const Q = [[20, 186], [380, 186], [420, 262], [-20, 262]]; quad(Q, '#24457a', STONE, 1, 1.6); g.save(); path(Q); g.closePath(); g.clip(); A.pool(192, now, '#24457a', 0.5); g.restore(); for (let n = 1; n < 4; n++) seg(20 - n * 3, 186 + n * 5, 380 + n * 3, 186 + n * 5, STONE, 0.6 - n * 0.12, 1.2);
      for (let n = 0; n < 11; n++) { const t = cl((s + 1 - n * 0.42) / 3.2), e = n % 3, x = lerp(4, 396, t), y = 212 + e * 13 + Math.sin(Math.PI * t) * 9, w = ramp(t, 0.42, 0.56); if (t <= 0) { one(-6 - (n % 5) * 13, 196 + (n % 4) * 16, '130,142,176', 4.6, 0.9, now); continue; } const X = lerp(x, 402 - (n % 4) * 17, ramp(t, 0.85, 1)), Y = lerp(y, 176 + (n % 3) * 3, ramp(t, 0.85, 1)); one(X, Y, w > 0.5 ? LAMP : '130,142,176', lerp(4.8, 6, w), 1, now); if (t > 0.08 && t < 0.86) wet(X, Y + 5, now + n, 0.9, LAMP); if (w > 0.5) haze(X, Y, 30, 20, 0.7); } peter(196, 172, now, 6.6); john(224, 172, now); one(168, 173, LAMP, 5, 1, now);
    },
    afar({ s, now }) {
      sky(1); hills(110, L, R, 0.7); g.fillStyle = '#141d39'; g.fillRect(L, 109, R - L, 40); hills(146, L - 60, R + 90, 0.9); g.fillStyle = '#18213d'; g.fillRect(L, 145, R - L, 500); village(88, 172, 0.3, ramp(s, 3, 4), now); village(330, 168, 0.34, ramp(s, 3.6, 4.6), now, 2); village(-120, 170, 0.36, ramp(s, 4, 5), now); village(520, 170, 0.36, ramp(s, 4, 5), now); haze(200, 236, 120, 50, 0.9); peter(200, 206, now, 7.4); [[150, 234], [200, 250], [250, 236]].forEach(([x, y], n) => { const q = ramp(s, 0.3 + n * 0.3, 1.2 + n * 0.3), w = ramp(s, 1.4 + n * 0.3, 2.4 + n * 0.3); haze(x, y, 36 * q, 24 * q, q); one(x, y, LAMP, 6.4, lerp(0.5, 1, q), now); one(x + 17, y + 8, LAMP, 3.6, lerp(0.35, 1, w), now); if (n !== 1) one(x - 14, y + 11, LAMP, 3.2, lerp(0.35, 1, w), now); });
      for (let n = 0; n < 15; n++) { const x = -160 + n * 52 + RND[n][0] * 20, y = n % 2 ? 108 : 142, q = ramp(s, 4.2 + Math.abs(x - 200) / 160, 5 + Math.abs(x - 200) / 160); haze(x, y - 4, 24 * q, 16 * q, q); light(x, y - 4, 2.8, GOLD, q); }
    },
    crooked({ s, now }) {
      // 弯来弯去的路上灰的一队；几个人从里面走出来，上了一条直的路
      day(0.35); far(130, 0.8); ground(136, '#1a2340'); const C = (t) => [130 + Math.sin(t * 13) * lerp(24, 96, t), lerp(146, 290, t)], U = [], V = []; for (let t = 0; t <= 1.001; t += 0.02) { const [x, y] = C(t), w = lerp(5, 18, t); U.push([x - w, y]); V.push([x + w, y]); } path([...U, ...V.reverse()]); g.closePath(); fill('rgba(70,58,72,0.95)'); ink('190,150,150', 0.7, 1.1); for (let n = 0; n < 16; n++) { const [x, y] = C((n / 16 + now * 0.02) % 1); one(x, y - 3, '150,140,160', lerp(2, 4.6, (y - 144) / 146), 0.8, now); }
      const P = (t) => [lerp(196, 392, t), lerp(232, 158, t)]; road(P, 18, 8); haze(392, 150, 130, 90, 0.9); const t = ramp(s, 0.2, 6.4) * 0.9 + 0.06; prints(P, Math.max(0.02, t - 0.4), GOLD, 1.1, 0.05); walkers(P, t, [0, 0.12, 0.22, 0.34, 0.46].map((d, n) => [d, -4 - (n % 2) * 3, '255,232,170', 6 - n * 0.2]), now);
    },
    three({ s, now }) {
      const k = ramp(s, 0.2, 7); day(0.45); jerusalem(200, 168, 0.8, now, { lit: 0.6 }); ground(168, '#1a2340', 0.3); THREE.forEach(([x, y], n) => { const d = Math.hypot((x - 200) * 0.45, y - 236) / 190, q = ramp(k, d * 0.75, d * 0.75 + 0.22); if (q > 0) light(x, y, lerp(1.8, 3.6, (y - 176) / 104) * (0.6 + 0.4 * q), n % 6 === 2 ? WOMAN : LAMP, q); }); peter(200, 232, now, 7);
    },
    bread({ s, now }) {
      upper(now, { open: 0.2 }); haze(200, 216, 190, 80, 0.9); const k = ramp(s, 0.8, 3.6), e = 14 * k; ell(200, 232, 112, 26); fill('#5a4a34'); ink('226,190,132', 1, 1.5); for (const d of [-1, 1]) { shape([[200 + d * e, 214], [200 + d * (e + 42), 212, 200 + d * (e + 42), 226], [200 + d * (e + 40), 240, 200 + d * e, 239], [200 + d * (e + 4), 232], [200 + d * (e - 3), 226], [200 + d * (e + 3), 220]]); g.closePath(); fill('#c79a5c'); ink('250,222,168', 1, 1.6); for (const [u, v] of [[14, 220], [24, 230], [30, 221]]) { ell(200 + d * (e + u), v, 2.6, 1.5); fill('rgba(112,70,36,0.85)'); } } if (k > 0.4) for (let n = 0; n < 9; n++) { ell(192 + RND[n][0] * 16, 228 + RND[n][1] * 14, 1.2, 1); fill('rgba(240,210,150,0.9)'); } A.cup(284, 240, 0.8, 1); jar(112, 240, 30, 1); const w = ramp(s, 3.4, 6.2); [[76, 250], [104, 264], [154, 264], [208, 266], [258, 264], [308, 258]].forEach(([x, y], n) => { if (w > 0.02) loaf(lerp(200, x, w), lerp(230, y, w), 6); });
      [[70, 214], [96, 204], [56, 240], [84, 262], [130, 268], [180, 272], [232, 272], [284, 266], [328, 246], [334, 220], [308, 206]].forEach(([x, y], n) => (n === 1 ? peter(x, y, now, 6.4) : one(x, y, n % 4 === 2 ? WOMAN : LAMP, 5.4, 1, now)));
    },
    awe({ s, now }) {
      // 病席空了，拐杖搁在一边；旁边的人静静退开几步
      const k = ramp(s, 0.6, 4); street(now, 0.4); A.pallet(196, 250, 0.86); seg(268, 258, 322, 246, '200,160,110', 1, 3.6); haze(238, 206, 90 * k + 1, 60 * k + 1, k); A.prints((t) => [lerp(200, 238, t), lerp(236, 218, t)], k, GOLD, 1.3, 0.2); one(lerp(172, 238, k), lerp(230, 206, k), k > 0.5 ? '255,232,170' : '130,142,176', 7.4, 1, now); peter(146, 206, now, 7); john(118, 214, now); [[60, 236], [84, 256], [40, 214], [326, 226], [344, 244], [310, 262], [370, 222], [18, 244], [388, 254]].forEach(([x, y]) => one(200 + (x - 200) * lerp(0.76, 1, k), y, LAMP, 5, 1, now));
    },
    share({ s, now }) {
      // 田和屋子换成钱，再照各人的需要分出去
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 2.8, 6); day(0.45); far(134, 0.8); ground(140, '#1b2442'); quad([[-40, 156], [96, 152], [112, 196], [-70, 202]], '#2c4038', '176,206,150', lerp(1, 0.4, k), 1.2); for (let n = 1; n < 7; n++) seg(lerp(-40, -70, n / 7), lerp(156, 202, n / 7), lerp(96, 112, n / 7), lerp(152, 196, n / 7), '176,206,150', lerp(0.6, 0.25, k), 1); fade(lerp(1, 0.5, k), () => house(330, 186, 0.9, now, { lit: 1 - k, stair: 0 })); for (let n = 0; n < 10; n++) { const u = ramp(k, n * 0.05, 0.5 + n * 0.05), e = n % 2; if (u > 0.02 && u < 1) coin(lerp(e ? 320 : 60, 200, u), lerp(170, 214, u) - Math.sin(Math.PI * u) * 34, 5); }
      mat(200, 230, 52); fade(k, () => pile(200, 224, 1.3 * (1 - q * 0.5), 13)); peter(160, 200, now, 6.4); john(240, 200, now); [[50, 236], [104, 256], [160, 264], [230, 264], [296, 256], [352, 236]].forEach(([x, y], n) => { const u = ramp(q, n * 0.09, 0.5 + n * 0.09); one(x, y, n % 3 === 1 ? WOMAN : LAMP, 5.6, lerp(0.45, 1, u), now); haze(x, y, 30 * u, 20 * u, u); if (u > 0.02) { if (n % 2) loaf(lerp(200, x + 19, u), lerp(222, y + 6, u), 8); else for (const d of [16, 24]) coin(lerp(200, x + d, u), lerp(220, y + d / 4, u), 4.6); } });
    },
    temple({ s, now }) {
      court(now, { day: 0.6 }); altar(96, 214, 0.62, now, 1); const P = curve([200, 306], [190, 270], [206, 240], [200, 194]), t = ramp(s, 0, 6.4); for (let n = 25; n >= 0; n--) { const q = 0.14 + t * 0.84 - (n / 26) * 0.42; if (q <= 0) continue; const [x, y] = P(q), w = (n % 2 ? 1 : -1) * (6 + (n % 5) * 7) * lerp(1.2, 0.7, q); n === 0 ? peter(x + w, y, now, 6) : n === 1 ? john(x + w, y, now) : one(x + w, y, n % 6 === 3 ? WOMAN : LAMP, lerp(5.6, 3.6, q), 1, now); } crowd(MASS.filter(([x], n) => n % 3 === 0 && Math.abs(x - 200) > 80), now, { r: 3.4, a: 0.8 });
    },
    daily({ s, now }) {
      // 日子一天天过，亮灯的屋子越来越多，人还在往里走
      const k = cl(s / 7.4), d = k < 1 ? 0.5 - 0.5 * Math.cos(k * 3 * TAU) : 0; day(0.4 * d); if (d < 0.6) moon(330, 40, 1 - d); far(130, 0.8); ground(136, '#1a2340'); [[40, 178, 0.9], [150, 174, 0.8], [262, 176, 0.9], [366, 180, 0.8], [92, 226, 1], [214, 224, 1.05], [330, 228, 1], [-70, 184, 1], [-30, 234, 1.05], [476, 182, 1], [450, 236, 1.05], [580, 190, 1], [-190, 200, 1.1]].forEach(([x, y, q], n) => { const u = ramp(k, n * 0.065, n * 0.065 + 0.12); if (u > 0) haze(x, y - 18, 70 * u, 44 * u, 0.7 * u); house(x, y, q, now, { lit: Math.max(0.04, u), stair: n % 2 ? 1 : -1, up: n % 3 === 1 }); for (let m = 0; m < 4; m++) { const w = ramp(k, n * 0.065 + m * 0.03, n * 0.065 + 0.14 + m * 0.05); if (w > 0) one(lerp(x + (m % 2 ? 60 : -60), x + (m - 1.5) * 12, w), y + lerp(26, 11 + (m % 2) * 7, w), m === 2 ? WOMAN : LAMP, 4, w, now); } });
    },
  };
};
// 推近：哪个布景放大几倍、对准哪一点（x, y）、那一点落在画面多高；一刻里写 cu: 1 就推过去
const CLOSE = { room: [1.7, 200, 225, 140] };
for (const n of Object.keys(CLOSE)) START[n].cu = 0;
const closeUp = (K) => { const S = sets(K); for (const [n, [z, x, y, v]] of Object.entries(CLOSE)) { const draw = S[n]; S[n] = (o) => { const q = o.p.cu; K.g.save(); K.g.translate(lerp(x, 200, q), lerp(y, v, q)); K.g.scale(lerp(1, z, q), lerp(1, z, q)); K.g.translate(-x, -y); draw(o); K.g.restore(); }; } return S; };
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets: closeUp }, opt);
