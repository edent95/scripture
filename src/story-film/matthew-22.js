// 《马太福音》第 22 章故事版的画面：王的婚宴和没穿礼服的人、一个银币、七兄弟、最大的诫命、轮到耶稣发问。
// 光的说法照第 21 章：耶稣 金，门徒 蓝白，众人 蓝白，法利赛人、撒都该人与律法专家 淡紫，希律党 紫红，大卫与凯撒 紫加冠。
// 比喻里：王 紫加冠，王的儿子 金，仆人与侍从 暖白，被请的人 蓝白，凶手 红；大路口召来的，好的蓝白、坏的暗红。礼服只画叠好的一件放在门口。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { CHILD, FOE, GRAIN, HOLY, KING, LEAF, PHAR, PINK, RND, STONE, WOOD } from './mark-9.js';
import { matt } from './matthew-21.js';

const HEROD = '214,110,170', DIM = '176,104,100', DULL = '150,150,164', INK = '44,54,86';
const b = (at, set, dur = 6.5) => ({ at, set, dur, p: {} });
export const BEATS = [
  b('为自己的儿子办婚宴', 'king', 7), b('他们却不肯来', 'call', 7.5), b('公牛和肥畜都宰了', 'ready', 7.5), b('一个到自己的田里去', 'off', 7.5), b('侮辱他们，把他们杀了', 'kill', 6.5), b('烧了他们的城', 'burn', 7.5), b('你们到大路口去', 'roads', 7.5), b('不管坏的好的', 'fill', 8), b('是怎么进到这里来的', 'garment', 7.5), b('那人无话可说', 'mute', 6), b('扔到外面的黑暗里去', 'dark', 8), b('选上的人少', 'few', 7.5),
  b('在耶稣的话上抓把柄', 'plot', 7), b('谁的脸色你都不顾', 'flatter', 7.5), b('向凯撒交人头税', 'tax', 8), b('他们拿了一个银币给他', 'coin', 6.5), b('这上面的像和字是谁的', 'face', 7), b('凯撒的东西还给凯撒', 'give', 8), b('就离开他走了', 'leave', 6),
  b('说没有复活这回事', 'sadd', 7), b('替兄弟留下后代', 'law', 7.5), b('从前我们这里有兄弟七个', 'seven', 9), b('她算是七个人里哪一个的妻子', 'whose', 7), b('也不知道上帝的能力', 'power', 7.5), b('人不娶也不嫁', 'angels', 7.5), b('我是亚伯拉罕的上帝', 'three', 8), b('对他的教导十分惊奇', 'amaze', 6.5),
  b('就聚到一起', 'gather', 6.5), b('律法里哪一条诫命最大', 'which', 7), b('用全部的心、全部的生命', 'love', 8), b('要爱你的邻人', 'near', 7.5), b('都挂在这两条诫命上', 'hang', 8),
  b('这回是耶稣问他们', 'christ', 7), b('是大卫的。', 'david', 7), b('你坐在我的右边', 'right', 8), b('他又怎么会是大卫的子孙呢', 'how', 8), b('没有一个人能回答他一句话', 'hush', 7),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, path, ring, seg, sky } = K;
  const { angel, box, curve, day, fade, far, field, flame, gone, ground, haze, hit, house, jerusalem, jesus, king, lamp, line, loaf, look, many, mat, one, pr, prints, prs, purse, quad, road, rolled, room, scroll, shape, spear, table, talk, temple, throne, tomb, walk, wavesAt, yard, zoom } = matt(K);
  const srv = (x, y, r = 5.6, a = 1) => one(x, y, CHILD, r, a), her = (x, y, r = 5.8, a = 1) => one(x, y, HEROD, r, a);
  /** 宴会厅：石墙上一条枝叶扎的彩带、墙洞里的油灯，地上几张矮桌 */
  const hall = (now, food = 1, lit = 1) => { room(now, { FY: 150 }); for (let n = -5; n < 11; n++) { const x0 = 5 + n * 65 - 32; shape([[x0, 50], [x0 + 32, 74, x0 + 65, 50]]); ink(LEAF, 0.9, 2); for (let m = 0; m < 8; m++) { const u = (m + 0.5) / 8, x = x0 + u * 65, y = 50 + Math.sin(u * Math.PI) * 12; ell(x, y + 3, 3, 5, (u - 0.5) * 1.4); fill('#2f6a54'); ink(LEAF, 0.9, 0.8); } } for (const x of [-120, 40, 360, 520]) { box(x - 11, 92, 22, 24, '#10182f', STONE, 0.9, 1.1); lamp(x - 2, 110, now, lit, 0.8); } for (const [x, y, w] of [[92, 206, 46], [308, 206, 46], [200, 232, 50], [-70, 214, 46], [470, 214, 46]]) table(x, y, w, 1, food); };
  /** 主位：王和他的儿子 */
  const host = (now, y = 164) => { box(128, y + 10, 144, 9, '#3a4362', STONE, 0.9, 1.2); mat(200, y + 10, 62); king(180, y - 6, 9, 1, now); haze(222, y - 4, 44, 34, 1); one(222, y - 4, GOLD, 7.4); };
  /** 叠好的一件礼服：几层白细布，边上一道金线 */
  const folded = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 4; n++) { g.beginPath(); g.roundRect(-24 + n * 0.6, -7 - n * 6, 48 - n * 1.2, 6.6, 3); fill(n % 2 ? '#d9d2c4' : '#efe9dc'); ink('255,250,238', 1, 1); } seg(-23, -9, 23, -9, GOLD, 1, 1.6); quad([[8, -26], [16, -26], [16, -3], [8, -3]], 'rgba(231,191,106,0.55)', GOLD, 1, 1); for (let n = 0; n < 5; n++) seg(8.6 + n * 1.8, -3, 8.6 + n * 1.8, 2, GOLD, 1, 0.9); });
  /** 门口的木凳，上面放着叠好的礼服 */
  const bench = (x, y) => { box(x - 31, y, 62, 8, '#6a4a2c', WOOD, 1, 1.4); for (const e of [-25, 25]) seg(x + e, y + 8, x + e, y + 26, WOOD, 1, 3); folded(x, y, 1.05); };
  /** 银币：边上一圈短道道当字，中间一圈系着带子的桂冠，不画脸 */
  const silver = (x, y, r) => { ell(x + 1.5, y + r * 0.07, r, r); fill('#59658a'); ell(x, y, r, r); fill('#97a5c8'); ink('240,245,255', 1, 1.8); ring(x, y, r * 0.93, '240,245,255', 0.6, 0.9); if (r < 9) { ring(x, y, r * 0.5, INK, 0.9, 1.4); return; } for (let n = 0; n < 32; n++) { if (n % 8 === 7) continue; const t = (n / 32) * TAU, m = (n * 5) % 7; at(x + Math.cos(t) * r * 0.82, y + Math.sin(t) * r * 0.82, t + Math.PI / 2, () => { const h = r * 0.06, w = r * 0.035, lw = r * 0.022; seg(-w, -h, -w, h, INK, 1, lw); if (m % 2) seg(-w, 0, w, 0, INK, 1, lw); if (m > 3) seg(w, -h, w, h, INK, 1, lw); if (m === 2 || m === 6) seg(-w, h, w, h, INK, 1, lw); if (m === 0) seg(-w, -h, w, h, INK, 1, lw); }); } ring(x, y, r * 0.69, INK, 0.6, 1); for (const e of [-1, 1]) for (let n = 0; n < 8; n++) { const t = Math.PI / 2 - e * (0.25 + n * 0.32); at(x + Math.cos(t) * r * 0.44, y + Math.sin(t) * r * 0.44, t - e * 1.2, () => { for (const d of [-1, 1]) { ell(0, d * r * 0.06, r * 0.115, r * 0.045, d * 0.5); fill('#e6ecf8'); ink(INK, 0.9, r * 0.014); } }); } for (const e of [-1, 1]) { shape([[x, y + r * 0.46], [x + e * r * 0.1, y + r * 0.5, x + e * r * 0.16, y + r * 0.62]]); ink('230,236,248', 1, r * 0.04); } if (r > 20) for (const [e, d] of [[0, -0.12], [-0.13, 0.06], [0.13, 0.06]]) { ell(x + e * r, y + d * r, r * 0.05, r * 0.05); fill('#e6ecf8'); ink(INK, 0.8, r * 0.012); } };
  /** 大卫的琴 */
  const lyre = (x, y, k) => at(x, y, -0.1, () => { g.scale(k, k); shape([[-13, 0], [-25, -22, -17, -46]]); ink(WOOD, 1, 4.4); shape([[13, 0], [27, -22, 20, -42]]); ink(WOOD, 1, 4.4); seg(-21, -42, 24, -38, GOLD, 1, 3.2); shape([[-17, -2], [-20, 14, 0, 15], [20, 14, 17, -2], [0, -7, -17, -2]]); g.closePath(); fill('#6a4a2c'); ink(WOOD, 1, 1.6); for (let n = -3; n <= 3; n++) seg(n * 3.6, 7, n * 4.8, -41, HOLY, 0.95, 0.9); });
  /** 一张网，两根桩撑着 */
  const net = (x, y, w, h, a = 1) => fade(a, () => { for (const e of [-1, 1]) seg(x + e * w, y + h * 0.7, x + e * w, y - h * 1.1, WOOD, 1, 3); const F = () => { shape([[x - w, y - h], [x, y - h * 0.5, x + w, y - h], [x + w, y + h * 0.6], [x, y + h * 1.1, x - w, y + h * 0.6]]); g.closePath(); }; g.save(); F(); fill('rgba(30,22,28,0.4)'); F(); g.clip(); for (let n = -14; n < 15; n++) { seg(x + n * 9 - h, y - h, x + n * 9 + h, y + h, GRAIN, 0.85, 1.1); seg(x + n * 9 + h, y - h, x + n * 9 - h, y + h, GRAIN, 0.85, 1.1); } g.restore(); F(); ink(GRAIN, 1, 1.8); });

  return {
    king({ s, now }) {
      const k = ramp(s, 0.4, 5.6); hall(now, k, k); host(now); for (const [n, x] of [[0, 60], [1, 130], [2, 270], [3, 340]]) { const q = ramp(s, 0.6 + n * 0.7, 2.6 + n * 0.7); srv(lerp(n < 2 ? -30 : 430, x, q), 238 + (n % 2) * 10, 5.4); } haze(222, 160, 100 * k + 1, 70 * k + 1, k);
    },
    call({ s, now }) {
      field(now, 0.45, 146); house(74, 196, 0.9, now, { stair: 0, up: 1 }); [[214, 190], [290, 186], [366, 192], [250, 256], [342, 258]].forEach(([x, y], n) => { house(x, y, 0.56, now, { lit: 1 - ramp(s, 2.4 + n * 0.5, 3.4 + n * 0.5), stair: 0 }); const t = ramp(s, 0.2 + n * 0.3, 2.4 + n * 0.5), q = ramp(s, 3.6 + n * 0.5, 7 + n * 0.1); srv(lerp(lerp(96, x - 24, t), 104 + n * 6, q), lerp(lerp(212, y + 8, t), 214 + n * 9, q), 5); prints(line(100, 222, x - 26, y + 15), t, CHILD, 0.6, 0.1); talk(x - 22, y + 2, x - 2, y - 8, now, CHILD, t * (1 - ramp(s, 2.6 + n * 0.5, 3.6 + n * 0.5)), 3, 5); }); king(66, 218, 7.4, 1, now); // 去请的人一个个空着回来，那些人家把灯灭了
    },
    ready({ s, now }) {
      day(0.35); far(140); ground(148, '#222a44'); for (const x of [64, 128]) { flame(x, 222, 30, now, 1, x); for (const e of [-20, 20]) seg(x + e, 230, x + e, 184, WOOD, 1, 3); seg(x - 26, 186, x + 26, 186, WOOD, 1, 3); at(x, 188, 0, () => { shape([[-17, 0], [-19, -8, -6, -9], [8, -10, 18, -5], [20, 3, 12, 7], [-4, 10, -17, 0]]); g.closePath(); fill('#8a4e34'); ink('250,190,140', 1, 1.4); for (const d of [-8, 0, 8]) seg(d, -7, d + 2, 5, '250,190,140', 0.5, 1); }); } // 肉架在火上，饭桌一张张摆满
      [[230, 196, 40], [330, 200, 40], [284, 246, 46]].forEach(([x, y, w], n) => { const q = ramp(s, 1 + n * 1.3, 2.4 + n * 1.3); table(x, y, w, 1, 0); fade(q, () => table(x, y, w, 1, 1)); srv(lerp(150, x - w - 6, q), lerp(234, y + 2, q), 5.4); }); jar(184, 262, 34); jar(206, 268, 28); jar(372, 262, 32);
    },
    off({ s, now }) {
      field(now, 0.6, 146, '#222c48', 20); for (let r = 0; r < 6; r++) for (let n = 0; n < 6; n++) { const X = 24 + n * 22 - r * 6, Y = 196 + r * 13; shape([[X, Y], [X + 9, Y - 5, X + 20, Y]]); ink(GRAIN, 0.8, 1.6); } const t = ramp(s, 0.8, 7), P = curve([204, 214], [260, 220], [310, 206], [372, 184]); road(P, 20, 10); srv(200, 178, 6); talk(200, 186, 200, 206, now, CHILD, 1 - ramp(s, 0.8, 2), 4, 0); const [x, y] = walk(line(196, 216, 70, 240), t, LAMP, 6.6, 1, 0.08); seg(x + 9, y + 8, x + 40, y - 12, WOOD, 1, 3); shape([[x + 38, y - 16], [x + 50, y - 12, x + 52, y + 2], [x + 44, y - 6, x + 36, y - 9]]); g.closePath(); fill('#8f9bbb'); ink(STONE, 1, 1.4); const [u, v] = P(t * 0.86); walk(P, t * 0.86, LAMP, 6.6, 1, 0.08); K.bale(u - 16, v + 4, 18, 13); purse(u - 32, v + 8, 0.7, 1); haze(200, 150, 110, 60, 1); box(150, 104, 100, 54, '#22304f', PALE, 1, 1.4); box(145, 99, 110, 6, '#3a4362', STONE, 1, 1.2); box(164, 116, 72, 42, '#ffe2a0', GOLD, 0.9, 1.4); table(200, 142, 30, 1); // 一个下田，一个做买卖；摆好的宴席没人去
    },
    kill({ s, now }) {
      day(0.12); far(140); ground(148, '#1b2140'); house(90, 198, 0.9, now, { stair: 0, lit: 0.4 }); house(320, 196, 0.9, now, { stair: 0, lit: 0.4 }); [[110, 232], [204, 242], [298, 230]].forEach(([x, y], n) => { const k = ramp(s, 0.6 + n * 0.5, 2.2 + n * 0.5), d = ramp(s, 2.8 + n * 0.8, 4 + n * 0.8); for (let m = 0; m < 4; m++) { const T = (m / 4) * TAU + 0.5; one(x + Math.cos(T) * lerp(56, 24, k), y + Math.sin(T) * lerp(30, 15, k), FOE, 5.2); } if (d < 0.95) srv(x, y, 6.4, 1 - d); gone(x, y, 7.4, CHILD, d); hit(x, y, d > 0.05 && d < 0.8 ? 1 : 0); });
    },
    burn({ s, now }) {
      sky(0.8); const k = ramp(s, 2.6, 6); haze(280, 150, 240 * k + 1, 150 * k + 1, 1.4 * k, FOE); hills(150, L, R, 0.7); ground(158, '#1b2140'); for (const [x, y, z] of [[230, 196, 0.8], [306, 190, 0.86], [372, 198, 0.8], [262, 226, 0.8], [344, 230, 0.86]]) { house(x, y, z, now, { stair: 0, lit: 1 - k }); if (k > 0) flame(x, y - 38 * z, 46 * k, now, 1, x); } king(40, 178, 9, 1, now); const t = ramp(s, 0, 3); for (let n = 0; n < 12; n++) { const x = lerp(-60 + (n % 4) * 26, 76 + (n % 4) * 26, t), y = 212 + Math.floor(n / 4) * 20; spear(x + 9, y + 10, 36); one(x, y, KING, 5); }
    },
    roads({ s, now }) {
      field(now, 0.55, 140, '#1f2945', 50); const Ps = [curve([200, 214], [150, 200], [80, 176], [-40, 168]), curve([200, 214], [250, 200], [320, 172], [440, 160]), curve([200, 214], [180, 240], [100, 262], [-40, 276]), curve([200, 214], [240, 236], [320, 262], [440, 268])]; Ps.forEach((P, n) => road(P, 26, n < 2 ? 10 : 30)); road(line(200, 150, 200, 214), 8, 8); house(200, 156, 1.1, now, { stair: 0, up: 1 }); Ps.forEach((P, n) => { const t = ramp(s, 0.4 + n * 0.2, 5 + n * 0.2) * 0.56; walk(P, t, CHILD, 5.8, 1, 0.07); const near = ramp(s, 4.8, 7); for (let m = 0; m < 3; m++) { const [x, y] = P(0.66 + m * 0.09), [a, c] = P(0.44 - m * 0.09); one(lerp(x, a, near), lerp(y, c, near) - 6 - (m % 2) * 8, m === 1 ? DIM : LAMP, 5); } }); // 往四条路上去，见一个请一个
    },
    fill({ s, now }) {
      hall(now); host(now); const S = [[48, 218], [60, 192], [92, 184], [126, 190], [140, 216], [94, 236], [262, 216], [276, 190], [308, 184], [342, 192], [352, 218], [308, 236], [150, 246], [178, 262], [224, 262], [252, 246], [-24, 214], [-70, 190], [424, 214], [470, 190]]; S.forEach(([x, y], n) => { const q = ramp(s, 0.2 + (n % 16) * 0.32, 2 + (n % 16) * 0.32); if (q > 0) one(lerp(200 + (n % 2 ? 30 : -30), x, q), lerp(310, y, q), n % 3 === 1 ? DIM : LAMP, 6, q); });
    },
    garment({ s, now }) { zoom(1.12, 176, 196, () => {
      hall(now); const k = ramp(s, 1, 4); host(now); for (const [x, y] of [[92, 184], [126, 190], [262, 216], [276, 190], [308, 184], [342, 192], [308, 236], [224, 262], [252, 246], [180, 262]]) { haze(x, y, 26, 22, 1, HOLY); one(x, y, LAMP, 6.4); } bench(38, 236); haze(38, 222, 50, 36, 0.4 + 0.7 * k); const x = lerp(20, 122, ramp(s, 0, 2)); one(x, 254, DULL, 7); prints(line(-20, 268, x - 6, 268), 1, DULL, 0.9, 0.12); look(174, 172, 128, 246, KING, ramp(s, 2.4, 4), 8); look(110, 248, 68, 230, GOLD, ramp(s, 4.6, 6.4), 4); // 礼服叠好放在门口，他从旁边走过，没有穿
    }, 190); },
    mute({ s, now }) { zoom(1.48, 142, 206, () => {
      hall(now); host(now); const k = ramp(s, 1.6, 5); bench(38, 236); one(126, 240, DULL, 7.4 - k * 2, 1 - k * 0.35); talk(176, 166, 132, 230, now, KING, 1 - ramp(s, 3, 4.4), 6, 6); haze(126, 240, 44 * k + 1, 34 * k + 1, 1.4 * k, '4,6,14'); // 一句话也答不上来
    }, 176); },
    dark({ s, now }) {
      sky(0.5); g.fillStyle = 'rgba(3,4,10,0.6)'; g.fillRect(L, -400, R - L, 1100); ground(204, '#0b1022', 0.3); const t = ramp(s, 1.2, 4.4), sh = ramp(s, 5, 6.6); box(L, 60, 130 - L, 144, '#26304e', STONE, 1, 1.5); for (let y = 74; y < 204; y += 14) seg(L, y, 130, y, STONE, 0.2, 0.6); box(52, 118, 48, 86, '#ffe2a0', GOLD, 1, 2); if (sh < 1) { haze(76, 168, 110 * (1 - sh) + 1, 90, 1 - sh); path([[52, 204], [100, 204], [240, 290], [70, 290]]); g.closePath(); fill(`rgba(255,226,158,${0.28 * (1 - sh)})`); } box(52, 118, 48 * sh + 0.01, 86, '#4e3a2a', WOOD, 1, 1.6); if (sh > 0.9) for (let n = 1; n < 4; n++) seg(52 + n * 12, 118, 52 + n * 12, 204, WOOD, 0.8, 1); const x = lerp(76, 300, t), y = lerp(190, 236, t) - Math.sin(t * Math.PI) * 24; one(x, y, DULL, 6.4, 1 - sh * 0.3); if (t < 1 && sh < 0.6) for (const e of [-12, 14]) srv(76 + e + t * 20, 198, 5.4, 1 - sh); for (let n = 0; n < 7; n++) { const q = (now * 0.3 + n / 7) % 1; ell(x - 9 + n * 3, y + 9 + q * 24, 1.4, 2.4); fill(`rgba(${LAMP},${ramp(s, 5, 6.8) * (1 - q)})`); } // 里头的门关上，外头只剩黑
    },
    few({ s, now }) {
      sky(1); hills(140, L, R, 0.6); ground(148, '#17203c'); const k = ramp(s, 0.2, 3), f = ramp(s, 3.6, 6.8); haze(200, -10, 280, 110, 1.3, HOLY); many(86, (n, a, c) => { const x = L + ((n * 0.618) % 1) * (R - L), y = 166 + c * 96, sel = n % 12 === 5; one(x, y, sel ? GOLD : LAMP, sel ? 4.6 + f * 2.6 : 4.2, sel ? 1 : 1 - f * 0.72); const q = (now * 0.2 + a) % 1; if (sel || f < 0.6) { ell(x, lerp(-20, y - 10, q), 1.6, 1.6); fill(`rgba(${HOLY},${k * Math.sin(q * Math.PI) * (sel ? 1 : 1 - f * 1.6)})`); } }); // 叫了一大片，选上的只有几个
    },
    plot({ s, now }) {
      room(now, { FY: 176, win: 330, view: () => sky(1) }); box(178, 184, 44, 7, '#6a4a2c', WOOD, 1, 1.4); for (const x of [184, 216]) seg(x, 191, x, 208, WOOD, 1, 3); lamp(198, 180, now, 1, 1.2); const k = ramp(s, 0.2, 2.4), h = ramp(s, 3, 6); [[116, 200], [138, 226], [172, 238], [230, 238], [264, 224], [284, 200]].forEach(([x, y]) => pr(200 + (x - 200) * lerp(1.7, 1, k), y, 6.6)); if (h > 0.02) net(200, 268, 100 * h, 16, h); talk(138, 218, 262, 218, now, PHAR, k * (1 - h * 0.4), 6, 26); // 夜里围着一盏灯，一起编一张网
    },
    flatter({ s, now }) {
      yard(now, 96, { tx: 90, tk: 0.5 }); jesus(96, 210, now, 9.4); const t = ramp(s, 0, 3.4), k = ramp(s, 3.6, 6.6); [[214, 190], [236, 208], [216, 226]].forEach(([x, y]) => pr(x + (1 - t) * 180, y, 6)); [[262, 196], [276, 214]].forEach(([x, y]) => her(x + (1 - t) * 180, y, 6.4)); for (let m = 0; m < 9; m++) { const q = (now * 0.16 + m / 9) % 1, x = lerp(204, 116, q), y = 206 - Math.sin(q * Math.PI) * 30 + (m % 3) * 5; for (let n = 0; n < 5; n++) { const T = (n / 5) * TAU + m; ell(x + Math.cos(T) * 2.6, y + Math.sin(T) * 2.6, 1.7, 1.7); fill(`rgba(${m % 2 ? PINK : GOLD},${t * Math.sin(q * Math.PI)})`); } } net(336 - k * 40, 250, 46, 17, k); // 满嘴是花一样的好话，网藏在身后
    },
    tax({ s, now }) {
      day(0.4); far(120, 0.6); g.fillStyle = '#1d3660'; g.fillRect(L, 128, R - L, 500); wavesAt(136, 230, now, LAMP, 0.36); throne(356, 122, 0.62); king(356, 92, 5.6, 1, now); const t = ramp(s, 3.6, 7.6), bx = lerp(160, 254, t), by = lerp(178, 156, t) + Math.sin(now) * 1.6; at(bx, by, 0, () => { const z = lerp(0.8, 0.5, t); g.scale(z, z); K.ship({ sail: ramp(s, 3, 4.4) }); }); shape([[L, 214], [60, 204, 150, 210], [230, 214, 250, 236], [240, 300, 260, 320], [L, 320]]); g.closePath(); fill('#2a3150'); ink(STONE, 1, 1.4); box(180, 210, 40, 26, '#5a4028', GRAIN, 1, 1.5); her(238, 226, 5.6); for (let n = 0; n < 8; n++) { const q = (s * 0.1 + n / 8) % 1, x = lerp(-10, 172, q); one(x, 236 + (n % 2) * 8, LAMP, 5.6); const u = Math.max(0, (q - 0.92) / 0.08); silver(lerp(x + 12, 200, u), lerp(246 + (n % 2) * 8, 210, u) - Math.sin(u * Math.PI) * 14, 4); } // 一个人头一份钱，装上船，送到海那边的皇帝那里
    },
    coin({ s, now }) { zoom(1.3, 200, 214, () => {
      yard(now, 96); jesus(136, 214, now, 9.6); const t = ramp(s, 0.6, 4.4), x = lerp(320, 184, t); prs([[304, 194], [322, 216], [304, 236]], 6); her(338, 200, 6); one(x + 18, 222, PHAR, 6.6); prints(line(330, 240, x + 18, 240), 1, PHAR, 0.9, 0.12); haze(x, 210, 34, 30, 1, LAMP); silver(x, 210, 11.5);
    }, 190); },
    face({ s, now }) {
      sky(1); ground(262, '#17203d'); const k = ramp(s, 0, 3), r = lerp(26, 92, k), u = ramp(s, 3, 6.8), t = -Math.PI / 2 + u * TAU; haze(200, 142, 180, 140, 0.7, LAMP); silver(200, 142, r); if (u > 0) { haze(200 + Math.cos(t) * 75, 142 + Math.sin(t) * 75, 32, 32, 1.4); g.beginPath(); g.arc(200, 142, 75, -Math.PI / 2, t); ink(GOLD, 0.35, 13); } jesus(44, 244, now, 7.6); prs([[338, 246], [358, 236], [376, 250]], 5.6); // 边上一圈是字，中间是皇帝的桂冠
    },
    give({ s, now }) {
      sky(1); hills(166, L, R, 0.5); ground(174, '#1a2340'); const a = ramp(s, 0.6, 3.6), c = ramp(s, 3.6, 7.4); box(38, 200, 70, 40, '#5a4028', GRAIN, 1, 1.6); ell(73, 200, 34, 8); fill('#15101a'); ink(GRAIN, 1, 1.4); king(18, 176, 7.4, 1, now); for (let n = 0; n < 7; n++) { const q = cl(a * 1.8 - n * 0.13); silver(lerp(200 + (n - 3) * 12, 54 + (n % 4) * 13, q), lerp(238 + (n % 2) * 8, 197 - (n > 3 ? 7 : 0), q) - Math.sin(q * Math.PI) * 50, 7); } temple(312, 190, 0.7, now, { door: 0.4 + 0.6 * c, glow: 0.4 + 0.8 * c }); haze(312, 0, 190 * c + 1, 170 * c + 1, 1.5 * c, HOLY); many(12, (n, p) => { const u = ramp(s, 3.8 + p * 1.4, 6 + p * 1.4); one(230 + n * 14, lerp(250 + (n % 2) * 10, 212 + (n % 3) * 9, u), u > 0.6 ? GOLD : LAMP, 5.2 + u); }); jesus(170, 212, now, 8.4); // 钱回皇帝的箱子，人归上帝
    },
    leave({ s, now }) {
      yard(now, 96); const t = ramp(s, 1, 5.6); jesus(130, 212, now, 9.8); [[214, 190], [238, 206], [214, 226], [260, 192], [270, 222]].forEach(([x, y], n) => { const X = x + t * (90 + n * 8); (n % 2 ? her : pr)(X, y, 6.2); prints(line(x + 6, y + 14, X, y + 14), 1, n % 2 ? HEROD : PHAR, 0.7, 0.12); }); silver(196, 246, 8); // 钱还丢在地上，人走了
    },
    sadd({ s, now }) {
      day(0.15); far(150, 0.5); ground(186, '#171d36'); const k = ramp(s, 1, 4.6); tomb(272, 210, 1.05, k, 0.0); for (const [x, y] of [[214, 238], [240, 250], [320, 246]]) gone(x, y, 7, LAMP, 0.8); haze(272, 196, 170 * k + 1, 80 * k + 1, 1.1 * k, '4,6,16'); jesus(44, 214, now, 8.4); prs([[110, 204], [132, 222], [112, 242], [146, 202], [156, 240]], 6.4); talk(104, 216, 58, 214, now, PHAR, 1, 5, 10);
    },
    law({ s, now }) {
      sky(0.8); hills(150, L, R, 0.5); ground(158, '#1a2240'); scroll(200, 76, 150, 70, ramp(s, 0, 2.6), 1, 3); haze(200, 76, 150, 70, 0.6); const o = ramp(s, 1.4, 2.8), t = ramp(s, 3, 5), c = ramp(s, 5.6, 7); house(80, 206, 1, now, { stair: 0, lit: 1 - 0.8 * o }); house(320, 206, 1, now, { stair: 0 }); one(66, 232, LAMP, 7, 1 - o); gone(66, 232, 8, LAMP, o); walk(line(96, 244, 296, 244), t, PINK, 7, 1, 0.07); one(322, 236, LAMP, 7); if (c > 0) { one(309, 256, CHILD, 4.4 * c); for (let n = 0; n < 12; n++) { const q = n / 11; ell(lerp(300, 78, q), 262 - q * 20, 1.5, 1.5); fill(`rgba(${GOLD},${ramp(c, q * 0.7, q * 0.7 + 0.3)})`); } } // 哥哥去世，弟弟娶过来，生的孩子接在哥哥名下
    },
    seven({ s, now }) {
      sky(1); far(150, 0.5); ground(158, '#1a2240'); const f = Math.min(7, s / 1.14), i = Math.min(6, Math.floor(f)), u = f - i, H = (n) => [20 + n * 60, 204 + (n % 2) * 14]; for (let n = 0; n < 7; n++) { const [x, y] = H(n), d = n < i ? 1 : n === i ? ramp(u, 0.5, 0.8) : 0; house(x, y, 0.5, now, { stair: 0, lit: 1 - d }); if (d < 0.9) one(x + 10, y + 12, LAMP, 5.8, 1 - d); gone(x + 10, y + 12, 6.4, LAMP, d); } const a = H(i), c = H(Math.min(6, i + 1)), m = i < 6 ? ramp(u, 0.78, 1) : 0, last = i === 6 ? ramp(u, 0.8, 0.98) : 0, x = lerp(a[0], c[0], m) - 6, y = lerp(a[1], c[1], m) + 26; if (last < 0.95) one(x, y, PINK, 6.4, 1 - last); gone(x, y, 7.4, PINK, last); for (let n = 0; n < i; n++) { const [p, q] = H(n); prints(line(p + 2, q + 36, p + 52, H(n + 1)[1] + 36), 1, PINK, 0.8, 0.18); } // 一家一家走过去，灯一盏一盏灭，最后她也灭了
    },
    whose({ s, now }) {
      yard(now, 96, { lit: 0.25 }); jesus(200, 146, now, 7.6); prs([[156, 140], [244, 140], [264, 154], [136, 154]], 5.6); const P = []; for (let n = 0; n < 7; n++) P.push([44 + n * 52, 214 - Math.sin((n / 6) * Math.PI) * 14 + (n % 2) * 6]); const f = Math.min(6.99, Math.max(0, s - 0.8) * 1.15), i = Math.floor(f); P.forEach(([x, y], n) => { one(x, y, LAMP, 6.4 + (n === i ? 1.6 : 0)); if (n === i && s > 0.8) haze(x, y, 34, 28, 1); }); const X = lerp(200, P[i][0], 0.35 * Math.sin((f - i) * Math.PI)); one(X, 256, PINK, 8); for (let m = 1; m < 6; m++) { ell(lerp(X, P[i][0], m / 6), lerp(256, P[i][1], m / 6), 1.6, 1.6); fill(`rgba(${GOLD},${s > 0.8 ? 1 : 0})`); } // 七个都娶过她，算谁的
    },
    power({ s, now }) {
      sky(1); const k = ramp(s, 1.6, 6.4); K.dawn(0.8 * k); far(150, 0.6); ground(176, '#1c2442'); tomb(250, 206, 1.1, 1 - k, k); haze(250, 186, 130 * k + 1, 90 * k + 1, 1.6 * k); for (let n = 0; n < 5; n++) { const q = ramp(s, 3.4 + n * 0.5, 5.4 + n * 0.5); if (q > 0) one(lerp(250, 196 + n * 32, q), lerp(196, 238 + (n % 2) * 10, q), LAMP, 6, q); } scroll(74, 196, 70, 40, 1, 1, 2); prs([[46, 236], [70, 246], [98, 238]], 6); // 他们守着书卷，却没看见这个
    },
    angels({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 5); haze(200, 60, 320, 190, 1.3 * k, HOLY); ground(238, '#1a2340'); [[-40, 60], [70, 34], [330, 34], [440, 60]].forEach(([x, y], n) => angel(x, y, now + n, k, 0.6)); for (let n = 0; n < 8; n++) { const q = ramp(s, 0.4 + n * 0.2, 4 + n * 0.3), x = 46 + n * 44, y = lerp(250, 118 + (n % 2) * 26 + Math.abs(n - 3.5) * 8, q); one(x, y, q > 0.7 ? HOLY : n === 3 ? PINK : LAMP, 6 + q * 1.6); haze(x, y, 40 * q + 1, 34 * q + 1, q, HOLY); if (q < 1) for (let m = 1; m < 4; m++) { ell(x, y + 6 + m * 8, 1.4, 1.4); fill(`rgba(${LAMP},${0.7 - m * 0.18})`); } } // 各自发亮，不再一对一对
    },
    three({ s, now }) {
      sky(1); hills(160, L, R, 0.7); ground(168, '#1b2342'); haze(200, -20, 300, 130, 1.2, HOLY); [[78, 0], [200, 1], [322, 2]].forEach(([x, n]) => { const q = ramp(s, 0.8 + n * 1.9, 2.8 + n * 1.9); at(x, 218, 0, () => { path([[-54, 0], [-52, -13], [-36, -29], [-18, -25], [0, -30], [18, -25], [36, -29], [52, -13], [54, 0]]); g.closePath(); fill('#2e2630'); ink(GRAIN, 1, 1.5); for (let m = -5; m <= 5; m++) seg(m * 9, -25, m * 10, 0, GRAIN, 0.25, 0.8); for (const e of [-36, 0, 36]) seg(e, -34, e, -28, WOOD, 1, 2); quad([[-14, 0], [-14, -21], [14, -21], [14, 0]], `rgba(250,214,140,${0.08 + 0.9 * q})`, GOLD, 1, 1.3); }); for (let m = 0; m < 7; m++) { ell(x, lerp(20, 158, m / 6), 2, 2); fill(`rgba(${HOLY},${ramp(q, m / 9, m / 9 + 0.12)})`); } haze(x + 26, 244, 70 * q + 1, 40 * q + 1, q); gone(x + 26, 244, 8, GOLD, 1 - q); if (q > 0.02) one(x + 26, 244, GOLD, 8, q); }); // 三位早已去世的祖先，在他面前是活的
    },
    amaze({ s, now }) {
      yard(now, 96); const k = ramp(s, 0.4, 5.6); jesus(200, 190, now, 9.6); for (let n = 0; n < 60; n++) { const [a, c, , d] = RND[n + 60], x = 200 + (a - 0.5) * 420, y = 224 + c * 44, q = cl(k * 2 - Math.abs(x - 200) / 210); one(x, y - q * 5 * Math.abs(Math.sin(now * 2 + n)), q > 0.5 ? GOLD : LAMP, 4 + d + q); }
    },
    gather({ s, now }) {
      yard(now, 100, { lit: 0.25 }); jesus(200, 172, now, 8.4); const k = ramp(s, 0, 5.4); for (let n = 0; n < 11; n++) { const [a, c] = RND[n + 5], T = (n / 11) * TAU + 0.3, r1 = 40 + a * 26, x = 200 + Math.cos(T) * lerp(170, r1, k), y = 236 + Math.sin(T) * lerp(38, r1 * 0.34, k) + c * 3; pr(x, y, 5.8); prints(line(200 + Math.cos(T) * 170, 246 + Math.sin(T) * 38, x, y + 8), 1, PHAR, 0.6, 0.12); }
    },
    which({ s, now }) {
      room(now, { FY: 196 }); const Q = []; for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) Q.push([40 + n * 40, 72 + r * 29]); for (let r = 0; r < 5; r++) box(16, 56 + r * 29, 368, 4, '#5a4028', WOOD, 1, 1.1); for (let n = 0; n < 10; n++) box(16 + n * 40.4, 56, 4, 118, '#5a4028', WOOD, 1, 1); Q.forEach(([x, y], n) => { for (const [e, d] of [[-9, 7], [2, 7], [12, 7], [-3, 0], [7, 0]].slice(0, 2 + ((n * 7) % 4))) { ell(x + e - 1, y + d + 1, 5, 5); fill('#c0ab7c'); ink('255,240,204', 0.9, 0.9); ell(x + e - 1, y + d + 1, 1.6, 1.6); fill('#6a4a2c'); } }); const f = Math.min(5.99, s / 1.05), i = Math.floor(f), O = [3, 25, 14, 8, 28, 13], u = ramp(f - i, 0.5, 1), a = Q[O[i]], c = Q[O[Math.min(5, i + 1)]]; haze(lerp(a[0], c[0], u), lerp(a[1], c[1], u), 44, 34, 1.8, PHAR); one(130, 226, PHAR, 7.6); jesus(256, 226, now, 9); prs([[60, 238], [82, 250], [38, 252]], 5.4); talk(142, 222, 240, 222, now, PHAR, ramp(s, 3, 4.4), 6, 14); // 满架子的书卷，哪一条最大
    },
    love({ s, now }) {
      sky(1); hills(196, L, R, 0.6); ground(204, '#18213d'); const k = ramp(s, 2, 7); haze(200, -10, 260 * k + 1, 130, 1.5 * k, HOLY); [[-1, FOE], [0, GOLD], [1, '130,190,250']].forEach(([e, c], n) => { const q = ramp(s, 0.6 + n * 1.3, 3.2 + n * 1.3); for (let m = 0; m < 30; m++) { const u = m / 29; if (u > q) break; const x = 200 + e * lerp(4, 46, Math.sin(u * Math.PI)) + Math.sin(u * 7 + n + now * 0.6) * 4, y = lerp(222, 6, u), r = 3.8 - u * 1.4; ell(x, y, r, r); fill(`rgba(${c},${0.95 - u * 0.4})`); if (m % 5 === 0) haze(x, y, 22, 20, 0.7, c); } }); haze(200, 232, 90, 60, 0.7 + k); one(200, 234, k > 0.4 ? GOLD : LAMP, 8 + 3 * k); // 心、生命、心思三股，一点不剩都往上去
    },
    near({ s, now }) {
      sky(1); hills(150, L, R, 0.6); ground(158, '#1a2240'); const k = ramp(s, 3.8, 6.4); house(84, 208, 1.1, now, { stair: 0 }); house(316, 208, 1.1, now, { stair: 0, lit: 0.05 + 0.95 * k }); one(112, 232, GOLD, 7.6); one(268, 232, LAMP, lerp(5, 7.6, k), 0.5 + 0.5 * k); haze(268, 232, 60, 44, k); [(x, y) => loaf(x, y, 12), (x, y) => jar(x, y + 6, 26), (x, y) => lamp(x, y, now, 1, 0.9)].forEach((f, n) => { f(34 + n * 30, 256); const q = ramp(s, 1 + n * 0.9, 3.4 + n * 0.9); f(lerp(34 + n * 30, 300 + n * 30, q), 256 - Math.sin(q * Math.PI) * 26); }); prints(line(122, 246, 260, 246), ramp(s, 1, 3.8), GOLD, 0.9, 0.09); // 自己有什么，照样给隔壁一份
    },
    hang({ s, now }) {
      room(now, { FY: 236 }); const k = ramp(s, 0.2, 1.8); seg(20, 52, 380, 52, WOOD, 1, 9); for (const e of [-1, 1]) { const px = 200 + e * 82; haze(px, 60, 90 * k + 1, 60 * k + 1, 1.4 * k); box(px - 5, 48, 10, 18, '#e0b45c', '255,246,220', k, 1.6); for (let n = 0; n < 6; n++) { const q = ramp(s, 1.4 + n * 0.8, 2.6 + n * 0.8); if (q <= 0) continue; const x = px + (n % 3 - 1) * 50, y = lerp(270, 116 + Math.floor(n / 3) * 58 + (n % 3 === 1 ? 14 : 0), q) + Math.sin(now * 1.2 + n); seg(px, 64, x, y - 14, GRAIN, q, 1.7); for (const d of [-13, 13]) seg(x + d, y - 4, x, y - 14, GRAIN, q, 1.4); rolled(x, y, 1, Math.sin(now * 1.1 + n) * 0.04); } } // 两根钉子，整部律法和先知的书都挂在上面
    },
    christ({ s, now }) {
      yard(now, 96); jesus(124, 218, now, 9.8); for (let n = 0; n < 9; n++) { const [a] = RND[n + 9], T = Math.PI * (-0.42 + (n / 8) * 0.84); pr(214 + Math.cos(T) * (56 + a * 20), 220 + Math.sin(T) * 34, 6); } talk(140, 216, 262, 218, now, GOLD, ramp(s, 0.6, 2), 9, 20); const u = ramp(s, 2.4, 4); haze(316, 150, 80 * u + 1, 50 * u + 1, 1.6 * u); for (let m = 0; m < 12; m++) { const q = ramp(s, 3.4 + m * 0.22, 3.9 + m * 0.22), x = 304 - m * 23; ell(x, 150 + Math.sin(m * 0.8) * 5, 3, 3); fill(`rgba(${m < 2 ? GOLD : KING},${q * (1 - m * 0.07)})`); } one(316, 150, GOLD, 7, u); // 盼望的那一位是从谁来的？往回追一条线
    },
    david({ s, now }) {
      sky(1); hills(170, L, R, 0.7); ground(178, '#18213d'); jerusalem(330, 176, 0.42, now, { lit: 0.7 }); throne(84, 236, 1); king(84, 182, 9, 1, now); lyre(156, 232, 1); for (let n = 0; n < 11; n++) { const q = ramp(s, 1.4 + n * 0.4, 2.2 + n * 0.4), x = 186 + n * 16, y = 246 - Math.sin((n / 10) * Math.PI) * 14; one(x, y, n === 10 ? GOLD : KING, n === 10 ? 8 : 4, q); if (n === 10) haze(x, y, 60 * q + 1, 46 * q + 1, q); }
    },
    right({ s, now }) {
      sky(1); hills(196, L, R, 0.4); ground(204, '#18213d'); haze(140, 80, 210, 170, 1.6, HOLY); haze(140, 80, 80, 70, 1.8, HOLY); const t = ramp(s, 0.6, 3.4), f = ramp(s, 3.8, 7); throne(270, 206, 1.25); one(270, lerp(250, 142, t), GOLD, 9); haze(270, lerp(250, 142, t), 70, 54, 1.1); for (let n = 0; n < 8; n++) one(lerp(n % 2 ? 440 + n * 12 : -40 - n * 12, 214 + n * 16, f), lerp(236, 228 + (n % 2) * 9, f), FOE, 5.4, 1 - f * 0.4); king(66, 236, 7.4, 1, now); talk(78, 230, 236, 150, now, KING, ramp(s, 1, 2) * (1 - f * 0.5), 7, 20); // 右边的座位给了他，仇敌都在他脚下
    },
    how({ s, now }) {
      sky(1); hills(176, L, R, 0.6); ground(184, '#18213d'); king(90, 214, 9, 1, now); const u = ramp(s, 0.4, 3), d = ramp(s, 3.4, 6.4); haze(210, 56, 120 * u + 1, 80 * u + 1, 1.5 * u); one(210, 56, GOLD, 10, u); for (let m = 1; m < 8; m++) { ell(lerp(90, 210, m / 8), lerp(200, 56, m / 8), 2.2, 2.2); fill(`rgba(${KING},${ramp(u, m / 9, m / 9 + 0.1)})`); } for (let m = 1; m < 9; m++) one(lerp(100, 318, m / 9), 226 + Math.sin(m) * 4, KING, 3.6, ramp(d, m / 11, m / 11 + 0.1)); haze(326, 226, 70 * d + 1, 50 * d + 1, d); one(326, 226, GOLD, 9, d); // 又在他上面，又在他后面
    },
    hush({ s, now }) {
      yard(now, 96, { lit: 0.25 }); jesus(200, 206, now, 10.4); haze(200, 206, 120, 80, 0.8); for (let n = 0; n < 12; n++) { const e = n < 6 ? -1 : 1, m = n % 6, q = ramp(s, 0.6 + m * 0.6, 3 + m * 0.6); pr(200 + e * (60 + (m % 3) * 22 + q * (44 + m * 5)), 186 + Math.floor(m / 3) * 40 + (m % 3) * 8, 6.2, 1 - q * 0.6); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
