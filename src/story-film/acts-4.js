// 《使徒行传》第 4 章故事版的画面：关了一夜、站在公会当中、被丢弃的石头、震动的屋子、放在使徒脚前的钱。
// 光的说法照第 1 章（acts-1.js 开头）：彼得 橙，约翰 蓝白带细环，医好的人 暖白，祭司长、长老 淡紫，差役 红，巴拿巴 青，耶稣 金。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { BARNABAS, FOE, HOLY, KING, PHAR, RND, STONE, WOMAN, actsProps, scatter } from './acts-1.js';
import { plain } from './acts-3.js';

const DIM = '140,158,204', WARM = '255,232,176', ORANGE = '244,156,88', b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('撒都该人忽然来了', 'come', 7),
  b('把他们关押到第二天', 'jail', 7),
  b('约到了五千', 'five', 7.5),
  b('首领、长老和文士', 'gather', 7),
  b('站在当中', 'midst', 7),
  b('健健康康地站在你们面前', 'well', 7),
  b('你们把他钉了十字架', 'raised', 7),
  b('丢弃的石头', 'stone', 8),
  b('没有赐下别的名', 'name', 7),
  b('没读过书的平常人', 'plain', 7),
  b('那个被治好的人又和他们一同站着', 'three', 6.5),
  b('到公会外面去', 'out', 7),
  b('在百姓中间传得更开', 'spread', 7.5),
  b('绝对不可奉耶稣的名', 'cover', 6.5),
  b('我们不能不说', 'spring', 7.5),
  b('就把两人放了', 'free', 7.5),
  b('到自己的人那里去', 'home', 7),
  b('造天、地、海和其中万物', 'made', 8),
  b('列国为什么喧闹', 'kings', 7),
  b('希律和本丢彼拉多', 'plot', 7.5),
  b('求你伸出手来医治人', 'heal', 7.5),
  b('聚会的地方震动起来', 'shake', 7.5),
  b('都是一心一意的', 'one', 7),
  b('放在使徒脚前，照各人的需要', 'feet', 7.5),
  b('塞浦路斯', 'isle', 7.5),
  b('劝慰之子', 'comfort', 7),
  b('他有一块田', 'field', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const FOLK = scatter(60, L, R, 218, 270, 4401, 21), FIVE = scatter(520, L, R, 150, 282, 4402, 11), ROOM = scatter(34, -80, 480, 206, 268, 4403, 22), ONE = scatter(70, 60, 340, 186, 268, 4404, 14);

const sets = (K) => {
  const A = plain(K, actsProps(K)), { g, at, ell, fill, hills, ink, light, moon, path, seg, sky } = K;
  const { W, boat, box, breath, coin, council, court, curve, day, fade, far, ground, haze, hollow, house, jail, jerusalem, jesus, john, lamp, loft, mat, olive, one, pallet, peter, pile, prints, purse, quad, room, say, shape, spear, stairs, stone, tufts, upper, wall } = A;
  return {
    come({ s, now }) {
      // 天色往下沉；淡紫的一伙和拿矛的从右边压过来，听的人往左让
      const k = ramp(s, 0.2, 5.6); court(now, { day: lerp(0.6, 0.15, k) }); peter(136, 214, now, 7.6); john(162, 222, now, 6); say(136, 214, Math.PI - 0.4, now, ORANGE, 1 - k, 50, 14, 0.7); FOLK.filter((_, n) => n % 2 === 0).forEach(([x, y]) => { if (x < 230) one(lerp(x, x - 30, k), y + 6, LAMP, 4.6, 1, now); }); for (let n = 0; n < 13; n++) { const x = lerp(470, 200 + (n % 5) * 34 + (n % 3) * 7, k), y = 206 + (n % 4) * 16; one(x, y, n < 4 ? FOE : PHAR, 5.6, 1, now); if (n < 4) spear(x + 9, y + 12, 58, 0); }
    },
    jail({ s, now }) {
      // 门关上，木闩落下；墙上的小窗里透出两点光
      const k = ramp(s, 0.4, 3), q = ramp(s, 3, 5); jail(now, { open: 1 - k, glow: 0.7 * (1 - k), bar: q }); moon(340, 20, 1); if (k < 0.7) fade(1 - k, () => { peter(190, 196, now, 6.4); john(208, 200, now, 5.2); }); haze(62, 95, 40 * q + 1, 30 * q + 1, 1.2 * q); one(56, 96, ORANGE, 4, q, now); one(68, 97, LAMP, 3.4, q, now); for (const e of [-4, 5]) seg(62 + e, 84, 62 + e, 106, '176,186,212', q, 1.8); for (const x of [146, 254]) { one(x, 226, FOE, 5.6, 1, now); spear(x + 9, 238, 62, 0); }
    },
    five({ s, now }) {
      const k = ramp(s, 0.2, 7); day(0.2); jerusalem(200, 142, 0.6, now, { lit: 0.8 }); ground(144, '#1a2340', 0.2); FIVE.forEach(([x, y], n) => { const u = (n * 0.618) % 1, q = ramp(k, u * 0.8, u * 0.8 + 0.2); light(x, y, lerp(1.3, 3.4, (y - 150) / 132) * (0.5 + 0.5 * q), LAMP, 0.12 + 0.88 * q); }); haze(200, 220, 420 * k + 1, 70 * k + 1, 0.5 * k);
    },
    gather({ s, now }) { council(now, { come: ramp(s, 0.2, 5.6) }); },
    midst({ s, now }) {
      const k = ramp(s, 0.3, 3.4), q = ramp(s, 3.4, 5.4); council(now, { press: 0.4 * q }); prints((t) => [lerp(200, 192, t), lerp(290, 246, t)], k, LAMP, 1.1, 0.16); peter(188, lerp(292, 234, k), now, 7.4); john(216, lerp(298, 240, k), now, 6); for (let n = 0; n < 24; n++) { const u = (now * 0.24 + n / 24) % 1, a = Math.PI + (n % 8) * 0.45; light(lerp(200 + Math.cos(a) * 130, 200, u), lerp(222 + Math.sin(a) * 74, 228, u), 1.5, PHAR, q * Math.sin(Math.PI * u)); }
    },
    well({ s, now }) {
      const k = ramp(s, 0.4, 4); council(now, {}); breath(now, 0.5 * k, 176, 230, { w: 60, n: 7 }); peter(170, 234, now, 8.4); john(146, 242, now, 6); haze(232, 232, 120 * k + 1, 60 * k + 1, 1.2 * k); one(232, 232, WARM, lerp(5, 10, k), 1, now); say(170, 234, -1.2, now, ORANGE, 1, 56, 14, 0.9); prints((t) => [lerp(330, 246, t), 262 - t * 10], 1, WARM, 1.1, 0.12);
    },
    raised({ s, now }) {
      const k = ramp(s, 0.3, 1.4), q = ramp(s, 2.2, 6); sky(1); K.dawn(0.5 * q); far(190, 0.8); ground(196, '#18213d'); shape([[30, 230], [80, 178, 110, 176], [150, 178, 200, 230]]); g.closePath(); fill('#25304e'); ink(STONE, 0.8, 1.2); A.cross(112, 180, 96); one(142, 212, GOLD, 7, 1 - k, now); hollow(142, 212, 7, k * (1 - q * 0.6)); haze(300, 150, 200 * q + 1, 150 * q + 1, 1.2 * q); fade(ramp(q, 0, 0.2), () => jesus(lerp(236, 300, q), lerp(220, 126, q), now, 6 + 4 * q)); for (let n = 1; n < 14; n++) { const u = n / 14; if (u < q) light(lerp(160, 300, u), lerp(226, 136, u ** 1.4), 1.6, GOLD, 0.8); }
    },
    stone({ s, now }) {
      // 工地：匠人把一块石头丢在一边；后来就是这一块，放到房角最要紧的地方
      const k = ramp(s, 1.8, 5.4), row = (y, x0, n) => { for (let m = 0; m < n; m++) box(x0 + m * 50, y, 48, 24, '#3a4568', STONE, 1, 1.2); }; day(0.45); far(140, 0.8); ground(148, '#1e2846'); row(206, 208, 13); row(181, 160, 14); row(156, 184, 13); const x = lerp(60, 158, k), y = lerp(236, 206, k) - Math.sin(Math.PI * k) * 40; haze(x + 14, y + 12, 90 * k + 20, 60 * k + 14, 0.3 + k); at(x, y, lerp(-0.22, 0, k), () => { box(0, 0, 49, 24, '#8a7450', GOLD, 1, 1.8); seg(26, 6, 40, 9, GOLD, 0.5, 1); seg(4, 8, 16, 6, GOLD, 0.6, 1); seg(8, 17, 20, 16, GOLD, 0.5, 1); }); for (const [u, v, z] of [[36, 252, 0.6], [102, 262, 0.5], [16, 238, 0.4], [300, 262, 0.5]]) stone(u, v, z, 2); [[250, 246], [290, 252], [336, 244], [146, 252]].forEach(([u, v], n) => one(u, v, n % 2 ? PHAR : LAMP, 5.2, 1, now));
    },
    name({ s, now }) {
      // 一排门都是黑的，只有一扇开着、有光；人都朝它走
      const k = ramp(s, 0.4, 3), q = ramp(s, 1.6, 6.6); g.fillStyle = '#161e3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 356, '#222c4c', 20); A.paving(196, '#1f2644'); for (let n = -6; n < 7; n++) { const x = 200 + n * 92; if (n === 0) continue; box(x - 24, 98, 48, 98, '#080c18', STONE, 0.8, 1.3); box(x - 30, 90, 60, 9, '#39425f', STONE, 0.9, 1.1); } haze(200, 160, 190 * k + 10, 130 * k + 10, 1.2); W.door(200, 196, 56, 106, { open: k, glow: 1 }); FOLK.filter((_, n) => n % 2).forEach(([x, y], n) => { const u = cl(q * 1.3 - (n % 6) * 0.05); one(lerp(x, 200 + (x - 200) * 0.2, u), lerp(y + 10, 210 + (n % 5) * 9, u), LAMP, lerp(5, 4, u), 1, now); });
    },
    plain({ s, now }) {
      // 他们原是打鱼的：船、网；岸上还有从前跟着那一位走的脚印
      const k = ramp(s, 0.4, 6), X = (a, c) => [30 + a * 12 + c * 5, 210 + c * 8 + Math.sin(a * 1.1 + c) * 2], P = (t) => [lerp(180, 372, t), 246 - Math.sin(t * 3) * 14]; day(0.35); A.lake(130, 192, now); boat(286, 180, 1, now); g.fillStyle = '#2a2f48'; g.fillRect(L, 192, R - L, 400); seg(L, 192, R, 192, STONE, 0.7, 1.2); for (let r = 0; r < 6; r++) for (let n = 0; n < 9; n++) { const p = X(n, r); if (n < 8) seg(...p, ...X(n + 1, r), '216,196,150', 0.85, 1); if (r < 5) seg(...p, ...X(n, r + 1), '216,196,150', 0.85, 1); } prints(P, k, GOLD, 1.4, 0.07); const [x, y] = P(k), [u] = P(Math.max(0, k - 0.18)), [w] = P(Math.max(0, k - 0.32)); haze(x, y - 14, 70, 50, 1); jesus(x, y - 14, now, 8.6); peter(u, 248, now, 7); john(w - 6, 256, now, 5.8);
    },
    three({ s, now }) {
      // 三点光并排站着；座上想说话的一个个静下来
      const k = ramp(s, 0.8, 5); council(now, { press: 0.3 * (1 - k) }); haze(200, 234, 170, 60, 0.6 + 0.6 * k); peter(166, 236, now, 8); john(234, 238, now, 6.4); { const u = ramp(s, 0, 3.4), x = lerp(310, 200, u); prints((t) => [lerp(324, x + 4, t), 252], Math.max(0.02, u), WARM, 1.1, 0.1); one(x, 232, WARM, 9, 1, now); } for (let n = 0; n < 9; n++) { const a = Math.PI + 0.2 + n * 0.34; say(200 + Math.cos(a) * 140, 206 + Math.sin(a) * 74, a + Math.PI, now + n, PHAR, 1 - k, 44, 12, 0.5); }
    },
    out({ s, now }) {
      const k = ramp(s, 0.2, 3.6), q = ramp(s, 3.4, 5.4), P = curve([270, 204], [240, 236], [180, 240], [108, 232]); day(0.4); wall(L, 40, 1240, 160, '#2b3554', 18); box(L, 30, 1240, 11, '#4a5170', STONE, 1, 1.4); for (const x of [-120, 20, 380, 520]) box(x - 12, 10, 24, 190, '#414b6a', STONE, 0.95, 1.3); W.door(270, 200, 76, 120, { open: 1 - q, glow: 1 }); A.paving(200, '#232b49'); prints(P, k, LAMP, 1.1, 0.09); const [x, y] = P(k), [u, v] = P(Math.max(0, k - 0.2)); peter(x, y - 5, now, 7.6); john(u, v - 5, now, 6); one(66, 240, WARM, 7, 1, now); one(320, 218, FOE, 5.6, 1, now); spear(330, 230, 70, 0);
    },
    spread({ s, now }) {
      // 消息从圣殿一家传一家，拦不住
      const k = ramp(s, 0.2, 7), H = [[200, 176, 0.8], [110, 172, 0.7], [290, 174, 0.7], [30, 180, 0.8], [372, 180, 0.8], [150, 218, 0.9], [250, 220, 0.9], [60, 226, 0.95], [344, 226, 0.95], [-60, 190, 0.9], [464, 190, 0.9], [-130, 230, 1], [540, 232, 1], [-230, 200, 1], [640, 204, 1]]; sky(1); far(120, 0.7); ground(126, '#18213d'); H.forEach(([x, y, z], n) => { const q = ramp(k, n * 0.055, n * 0.055 + 0.12); haze(x, y - 16, 70 * q + 1, 46 * q + 1, 0.9 * q); house(x, y, z, now, { lit: Math.max(0.03, q), stair: n % 2 ? 1 : -1 }); }); H.forEach(([x, y], n) => { if (!n) return; const [a, c] = H[Math.floor((n - 1) / 2)]; for (let m = 1; m < 9; m++) { const u = m / 9; if (u < ramp(k, n * 0.055 - 0.05, n * 0.055 + 0.08)) light(lerp(a, x, u), lerp(c - 12, y - 12, u) - Math.sin(Math.PI * u) * 22, 1.7, GOLD, 0.95); } }); one(200, 192, ORANGE, 5, 1, now);
    },
    cover({ s, now }) {
      // 一只量粮食的篓扣到灯上；光从缝里照样漏出来
      const k = ramp(s, 0.4, 2.6), q = ramp(s, 3, 6), y = lerp(60, 196, k); room(now, { FY: 196, door: 380, open: 0, win: -60 }); box(120, 196, 160, 12, '#5a4430', '214,160,104', 1, 1.6); for (const x of [130, 262]) box(x, 208, 9, 44, '#4a3626', '214,160,104', 1, 1.2); haze(200, 176, lerp(150, 60, k) + 80 * q, lerp(110, 40, k) + 60 * q, 1.1); if (k < 1) lamp(200, 190, now, 1, 1.7); at(200, y, 0, () => { shape([[-44, 0], [-40, -40, -30, -64], [30, -64], [40, -40, 44, 0]]); g.closePath(); fill('#7a5a34'); ink('240,200,140', 1, 1.6); for (let r = 0; r < 7; r++) for (let n = -5; n <= 5; n++) { const w = lerp(41, 30, r / 7), X = (n / 5.5) * w, Y = -5 - r * 9; seg(X - 3, Y + ((n + r) % 2 ? 3 : -3), X + 3, Y + ((n + r) % 2 ? -3 : 3), '58,36,18', 0.95, 1.6); if (q > 0 && (n * 3 + r * 5) % 4 === 0) { ell(X + 3.6, Y - 3, 1.5, 1.5); fill(`rgba(255,232,150,${q})`); } } box(-47, -5, 94, 7, '#8a6a40', '240,200,140', 1, 1.4); for (const e of [-1, 1]) { path([[e * 38, -34], [e * 48, -32], [e * 48, -22], [e * 41, -20]]); ink('240,200,140', 1, 2.6); } }); if (q > 0) for (let n = 0; n < 18; n++) { const a = (n / 18) * Math.PI * 2, u = (now * 0.2 + n * 0.37) % 1; light(200 + Math.cos(a) * (48 + u * 70), y - 32 + Math.sin(a) * (40 + u * 40), 1.8, GOLD, q * Math.sin(Math.PI * u)); } for (const [x, c] of [[60, ORANGE], [340, PHAR]]) one(x, 236, c, 7.4, 1, now); john(86, 246, now, 6);
    },
    spring({ s, now }) {
      // 堵着石头的泉眼：水从缝里顶出来，石头滚开，流成一条河
      const k = ramp(s, 0.6, 3.4), q = ramp(s, 2.4, 7), P = curve([196, 184], [240, 214], [300, 214], [470, 262]); day(0.4); far(130, 0.8); ground(138, '#222c48'); path([[L, 222], [L, 96], [-60, 88], [20, 104], [84, 92], [150, 108], [196, 104], [214, 150], [206, 190], [226, 222]]); g.closePath(); fill('#2f3a5a'); ink(STONE, 0.9, 1.5); for (let n = 0; n < 4; n++) { const pts = []; for (let x = L; x <= 208; x += 30) pts.push([x, 122 + n * 24 + Math.sin(x * 0.05 + n * 2) * 4]); path(pts); ink(STONE, 0.45, 1.1); } path([[150, 118], [166, 140], [158, 158], [182, 176], [196, 188]]); ink('6,10,22', 1, 5 + 2 * k); path([[182, 176], [176, 150], [190, 130]]); ink('6,10,22', 1, 3 + 2 * k); if (q > 0.03) { const U = [], V = []; for (let t = 0; t <= q; t += 0.02) { const [x, y] = P(t), w = lerp(7, 26, t); U.push([x, y - w * 0.4]); V.push([x, y + w * 0.6]); } path([...U, ...V.reverse()]); g.closePath(); fill('#2f66a8'); ink(HOLY, 0.9, 1.3); for (let n = 0; n < 16; n++) { const t = (now * 0.2 + n / 16) % 1; if (t < q) { const [x, y] = P(t); seg(x, y + (n % 3) * 3, x + 9, y + 2 + (n % 3) * 3, HOLY, 0.9, 1.4); } } tufts(214, 40, now, 60 * q); } for (const [x, y] of [[166, 140], [160, 158], [182, 176], [190, 130]]) for (let n = 0; n < 7; n++) { const u = (now * 0.8 + n / 7 + x * 0.1) % 1, X = x + u * (212 - x), Y = y + u * u * (204 - y); seg(X, Y, X + 4, Y + 6, HOLY, k, 2); } [[178, 198, 0.7, -60, 40], [204, 200, 0.8, 40, 54], [190, 184, 0.7, -20, 66]].forEach(([x, y, z, dx, dy]) => stone(x + dx * k, y + dy * k, z, 1)); peter(320, 184, now, 7.4); john(346, 190, now, 6);
    },
    free({ s, now }) {
      const k = ramp(s, 0.2, 6.2), P = (t) => [lerp(64, 336, t), lerp(206, 232, t)]; day(0.55); far(140, 0.8); wall(L, 86, 600, 112, '#2b3554', 16); A.cityGate(60, 200, 1, now); A.paving(196, '#232b49'); prints(P, k, LAMP, 1.1, 0.07); const [x, y] = P(k), [u, v] = P(Math.max(0, k - 0.12)); FOLK.forEach(([a, c, d], n) => { if (a < 110) return; const Y = c < 240 ? 206 + (n % 3) * 6 : 258 + (n % 3) * 7; one(a, Y - Math.abs(Math.sin(now * 3 + n)) * 5 * k, LAMP, 4.4, 1, now); const w = (now * 0.25 + d) % 1; light(a, Y - 12 - w * 70, 1.5, GOLD, k * Math.sin(Math.PI * w)); }); peter(x, y - 5, now, 8); john(u, v - 4, now, 6.4); one(lerp(64, 370, k), lerp(206, 226, k), WARM, 7, 1, now);
    },
    home({ s, now }) {
      const k = ramp(s, 0.1, 5.4), P = stairs(236, 226, 1.3); sky(1); moon(60, 40, 1); far(170, 0.7); ground(200, '#18213d'); loft(236, 226, 1.3, now, 1); haze(262, 112, 100, 60, 0.4 + 0.8 * ramp(s, 4.6, 6)); for (const x of [252, 290]) for (let n = 0; n < 2; n++) light(x + n * 8, 104, 2.4, LAMP, 1); for (let n = 0; n < 6; n++) { const u = ramp(s, 1.6 + n * 0.3, 3.4 + n * 0.3); one(210 + n * 17 + (n % 2) * 4, lerp(118, 137, u) - 4, n % 3 === 1 ? WOMAN : LAMP, 4.6, u, now); } prints(P, Math.min(0.96, k), LAMP, 0.8, 0.05); { const [x, y] = P(Math.min(0.94, k)), [u, v] = P(Math.max(0, k - 0.12)); john(u, v - 7, now, 5.6); peter(x, y - 7, now, 6.8); }
    },
    made({ s, now }) {
      // 天、地、海，一样样出来
      const k = ramp(s, 0.2, 2), q = ramp(s, 1.6, 4), r = ramp(s, 3.4, 7); g.fillStyle = '#050814'; g.fillRect(L * 2, -500, 2500, 1300); fade(k, () => { sky(1); moon(310, 48, 1); }); for (let n = 0; n < 40; n++) light(L + RND[n][0] * (R - L), 8 + RND[n][1] * 90, 1 + RND[n][2] * 1.4, LAMP, ramp(k, RND[n][2] * 0.7, RND[n][2] * 0.7 + 0.3)); if (q > 0) fade(q, () => { hills(140, L, R, 1); A.lake(140, 300, now); shape([[L, 300], [L, 206], [40, 190, 120, 200], [190, 210, 214, 236], [230, 262, 200, 300]]); g.closePath(); fill('#22403c'); ink('150,206,170', 1, 1.3); }); if (r > 0) { for (const [x, y, z] of [[40, 212, 1], [96, 218, 0.8], [-80, 214, 1.1], [-180, 216, 1.1]]) olive(x, y, z * r + 0.02, now); fade(r, () => { A.sheep(118, 236, 0.8, now * 0.2, 0.4); A.sheep(160, 250, 0.7, now * 0.2 + 1, 0); for (const [x, y] of [[290, 214], [340, 236], [270, 252], [520, 230]]) A.fish(x, y, 0.42, now); for (const [x, y] of [[200, 100], [230, 88], [256, 104]]) { path([[x - 8, y - 4], [x, y], [x + 8, y - 4]]); ink(LAMP, 0.95, 1.5); } }); }
    },
    kings({ s, now }) {
      // 各处的王和兵从两边聚拢，矛都斜着指向当中那一位；他的亮没有少
      const k = ramp(s, 0.2, 5.4); day(0.12); far(150, 0.8); ground(156, '#1c2036'); haze(200, 150, 160, 110, 1.1); jesus(200, 160, now, 10); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const x = 200 + e * lerp(330, 66 + (n % 5) * 27 + (n % 2) * 9, k), y = 206 + (n % 3) * 20; spear(x - e * 9, y + 14, 82, -e * 0.28); if (n % 4 === 1) one(x, y, KING, 7.6, 1, now); else one(x, y, FOE, 5.2, 1, now); }
    },
    plot({ s, now }) {
      // 两个掌权的从城的两头来，外族的兵、城里的人，都围到一处；地上早有一条金线画好了
      const k = ramp(s, 0.2, 4), q = ramp(s, 3, 7), P = curve([-40, 252], [90, 246], [170, 244], [218, 200]), Q = curve([218, 200], [250, 150], [290, 60], [330, 30]); day(0.15); jerusalem(200, 170, 0.8, now, { lit: 0.7 }); ground(172, '#1a2340', 0.2); one(200, 226, GOLD, 8, 1, now); [-1, 1].forEach((e, m) => { one(200 + e * lerp(260, 74, k), 216, KING, 9.4, 1, now); for (let n = 0; n < 6; n++) { const x = 200 + e * (lerp(300, 100, k) + (n % 3) * 22), y = 212 + n * 9; one(x, y, m ? FOE : PHAR, 5, 1, now); if (m) spear(x + 8, y + 12, 52, 0); } }); FOLK.filter((_, n) => n % 3 === 0).forEach(([x], n) => one(200 + (x - 200) * lerp(1, 0.5, k), 262 + (n % 3) * 5, LAMP, 4.4, 1, now)); for (let n = 0; n < 50; n++) { const t = n / 50; if (t > q) break; const [x, y] = t < 0.5 ? P(t * 2) : Q(t * 2 - 1); light(x, y, 1.9, GOLD, 0.95); }
    },
    heal({ s, now }) {
      // 上面来的亮伸到病铺上；一个个起来
      const k = ramp(s, 0.4, 3.4); sky(1); far(160, 0.6); ground(166, '#18213d'); haze(200, 20, 320, 120, 1.1 * k); [[56, 236], [164, 250], [278, 242], [384, 250], [-90, 240], [500, 242]].forEach(([x, y], n) => { const q = ramp(s, 1.4 + (n % 4) * 0.8, 3 + (n % 4) * 0.8); pallet(x, y, 0.62); for (let m = 0; m < 12; m++) { const u = (now * 0.2 + m / 12) % 1; if (u < k) light(lerp(200 + (x - 200) * 0.4, x, u), lerp(20, y - 24, u), 1.8, GOLD, k * Math.sin(Math.PI * u)); } haze(x + 18 * q, y - 26, 60 * q + 1, 40 * q + 1, q); one(x - 16 + 44 * q, y - lerp(22, 34, q), q > 0.5 ? WARM : DIM, lerp(5, 7, q), 1, now); });
    },
    shake({ s, now }) {
      // 屋子震起来：灯摇、罐子跳、土从梁上落；风和光点灌满了
      const k = ramp(s, 0.6, 2) * (1 - 0.55 * ramp(s, 5, 7)), j = Math.sin(now * 31) * 3 * k, v = Math.sin(now * 37 + 1) * 2.4 * k, q = ramp(s, 2.4, 6); g.save(); g.translate(j, v); upper(now, { open: 0.3 }); g.restore(); for (let n = 0; n < 50; n++) { const [a, c, d] = RND[n], u = (now * (0.5 + d * 0.3) + c) % 1; ell(L + a * (R - L), 86 + u * 120, 1.3 + d, 1.3 + d); fill(`rgba(206,190,160,${0.85 * k * (1 - u)})`); } for (let n = 0; n < 4; n++) { const x = 60 + n * 90, e = n % 2 ? 1 : -1; path([[x, 194], [x + 6 * e, 178], [x - 4, 166], [x + 5 * e, 150]]); ink(STONE, 0.8 * ramp(s, 1.4, 2.6), 1.4); } breath(now, q, 200, 220, { w: 250, n: 28 }); ROOM.forEach(([x, y], n) => { haze(x, y, 26 * q, 18 * q, q, HOLY); n === 9 ? peter(x + j * 0.6, y, now, 7) : n === 14 ? john(x + j * 0.6, y, now) : one(x + j * 0.6, y + v * 0.5, n % 5 === 1 ? WOMAN : LAMP, 5, 1, now); });
    },
    one({ s, now }) {
      // 散着的光聚拢，明暗也合到了一个拍子上
      const k = ramp(s, 0.4, 5.4), beat = 0.7 + 0.3 * Math.sin(now * 2); sky(1); far(170, 0.6); ground(176, '#18213d'); haze(200, 226, 230 * k + 1, 84 * k + 1, 1.2 * k * beat); ONE.forEach(([x, y], n) => { const o = 0.55 + 0.45 * Math.sin(now * (1.4 + (n % 7) * 0.4) + n); light(lerp(200 + (x - 200) * 3.4, 200 + Math.cos(n * 2.4) * Math.sqrt((n + 1) / 71) * 122, k), lerp(200 + (n % 9) * 9, 226 + Math.sin(n * 2.4) * Math.sqrt((n + 1) / 71) * 34, k), 4.6, n % 5 === 1 ? WOMAN : LAMP, lerp(o, beat, k)); }); haze(200, 60, 160 * k + 1, 90 * k + 1, k); fade(k, () => jesus(200, 62, now, 8.4));
    },
    feet({ s, now }) {
      // 卖了田、卖了屋的，一个个上前把钱放下；堆高了，又分到缺的人那里
      const k = ramp(s, 0.2, 4), q = ramp(s, 4, 7); upper(now, { open: 0.7 }); peter(200, 206, now, 7.4); john(226, 210, now, 6); one(174, 210, LAMP, 5.2, 1, now); mat(200, 238, 56); pile(200, 232, 0.6 + 0.9 * k, Math.max(1, Math.round(k * 16 - q * 5))); for (let n = 0; n < 6; n++) { const u = ramp(k, n * 0.13, n * 0.13 + 0.3), e = n % 2 ? 1 : -1, x = 200 + e * lerp(230, 92 + n * 13, u), y = 230 + (n % 3) * 14; one(x, y, n % 3 === 1 ? WOMAN : LAMP, 5.4, 1, now); if (u < 1) purse(x - e * 14, y + 5, 0.55, 0.8); else { const w = ramp(q, n * 0.08, n * 0.08 + 0.5); if (n > 2 && w > 0) for (const d of [14, 20]) coin(lerp(200, x - e * d, w), lerp(230, y + d * 0.4, w), 4.6); } }
    },
    isle({ s, now }) {
      // 海当中的大岛；一点青色从岛上坐船到这边来
      const k = ramp(s, 0.2, 7); day(0.45); hills(120, L, R, 0.5); A.lake(120, 300, now); shape([[-30, 176], [0, 150, 44, 148], [70, 122, 100, 126], [130, 146, 176, 150], [214, 158, 220, 176], [100, 190, -30, 176]]); g.closePath(); fill('#26443f'); ink('170,214,180', 1, 1.5); for (const [x, y] of [[30, 162], [70, 150], [126, 158], [160, 166]]) olive(x, y, 0.42, now); house(96, 168, 0.36, now, { lit: 0.7 }); shape([[R, 226], [420, 222, 356, 236], [318, 256, 300, 310], [R, 310]]); g.closePath(); fill('#2c3654'); ink(STONE, 0.9, 1.3); jerusalem(384, 250, 0.3, now); const x = lerp(160, 292, k), y = lerp(196, 250, k); W.voyage(x, y, 0.62, now, 1); one(x + 6, y - 14, BARNABAS, 5, 1, now); for (let n = 0; n < 12; n++) { const u = n / 12; if (u < k - 0.12) { ell(lerp(160, 292, u), lerp(198, 252, u), 2.4, 1); fill(`rgba(${HOLY},0.7)`); } }
    },
    comfort({ s, now }) {
      // 青色的光走到一个个暗下去的人旁边，他们就又亮起来
      const k = cl((s - 0.2) / 6.4), P = (t) => [lerp(20, 372, t), 212 + Math.sin(t * 12) * 8]; upper(now, { open: 0.2 }); prints((t) => [lerp(20, 372, t), 226 + Math.sin(t * 12) * 8], k, BARNABAS, 1, 0.05); [[60, 240], [132, 252], [206, 238], [280, 252], [350, 238]].forEach(([x, y]) => { const q = ramp(P(k)[0], x - 14, x + 26); haze(x, y, 44 * q + 1, 28 * q + 1, q, BARNABAS); one(x, y, q > 0.5 ? LAMP : DIM, lerp(4.6, 6.4, q), lerp(0.5, 1, q), now); one(x + 20, y + 12, q > 0.5 ? WOMAN : DIM, 4.4, lerp(0.45, 1, q), now); }); one(...P(k), BARNABAS, 8.6, 1, now);
    },
    field({ s, now }) {
      // 一块田换成一袋钱；他把它放到使徒跟前
      const k = ramp(s, 0.2, 2.2), q = ramp(s, 1.8, 5.4), r = ramp(s, 5, 6.6), P = curve([110, 236], [170, 262], [230, 256], [290, 232]), [x, y] = P(q); day(0.45); far(130, 0.8); ground(136, '#1d2744'); quad([[-10, 158], [150, 152], [186, 214], [-50, 222]], '#2c4a3a', '176,216,150', lerp(1, 0.45, k), 1.3); for (let n = 1; n < 9; n++) seg(lerp(-10, -50, n / 9), lerp(158, 222, n / 9), lerp(150, 186, n / 9), lerp(152, 214, n / 9), '176,216,150', lerp(0.7, 0.2, k), 1.1); for (let n = 0; n < 26; n++) { const [a, c] = RND[n]; W.wheat(lerp(-20, 158, a), 164 + c * 50, 14, now, lerp(0.95, 0.15, k)); } loft(330, 196, 0.8, now, 1); prints(P, q, BARNABAS, 1.1, 0.08); one(x, y - 8, BARNABAS, 7.4, 1, now); purse(r < 0.5 ? x + 17 : 312, r < 0.5 ? y : 250, 0.9, r < 0.5 ? 1 : 0.5); if (r > 0) fade(r, () => pile(340, 252, 1.1, 10)); peter(330, 218, now, 7); john(354, 224, now, 5.8); one(306, 212, LAMP, 5, 1, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
