// 《使徒行传》第 7 章故事版的画面：司提反在公会里把这个民族的历史从头讲一遍，然后是城外的石头。
// 光的说法照第 1 章（acts-1.js 开头）：司提反 薄荷绿，扫罗 暗橙，座上的 淡紫，耶稣 金。人死了 = 光灭成空圈；不画打人，石头只画散在地上。
// 讲旧约的几刻用 A.replay 把各卷现成的画面原样演在这里：创世记 12、39、41、46，出埃及记 1、2、3、14、32、40，撒母耳记下 7。
import { BEATS as B12, createFilm as f12 } from './genesis-12.js';
import { BEATS as B39, createFilm as f39 } from './genesis-39.js';
import { BEATS as B41, createFilm as f41 } from './genesis-41.js';
import { BEATS as B46, createFilm as f46 } from './genesis-46.js';
import { BEATS as X1, createFilm as x1 } from './exodus-1.js';
import { BEATS as X2, createFilm as x2 } from './exodus-2.js';
import { BEATS as X3, createFilm as x3 } from './exodus-3.js';
import { BEATS as X14, createFilm as x14 } from './exodus-14.js';
import { BEATS as X32, createFilm as x32 } from './exodus-32.js';
import { BEATS as X40, createFilm as x40 } from './exodus-40.js';
import { BEATS as D7, createFilm as d7 } from './2samuel-7.js';
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HOLY, PHAR, RND, SAUL, STEPHEN, STONE, actsProps, scatter } from './acts-1.js';
import { plain } from './acts-3.js';

const DIM = '140,158,204', WARM = '255,232,176', b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
// 现成的画面：[刻名, 哪一章, 刻表, 那一刻的锚点]
const OLD = [
  ['leave', f12, B12, '你要离开你的本地'], ['canaan', f12, B12, '他们就到了迦南地'], ['bricks', x1, X1, '和泥、做砖'],
  ['sold', f39, B39, '约瑟被带下埃及去'], ['chariot', f41, B41, '坐自己的第二辆车'], ['famine', f41, B41, '各地都有饥荒，埃及全地却有粮食'], ['family', f46, B46, '来到埃及。儿子和孙子'],
  ['many', x1, X1, '一代比一代多'], ['order', x1, X1, '命令他所有的百姓'], ['hidden', x2, X2, '就把他藏了三个月'], ['basket', x2, X2, '她打开一看'], ['palace', x2, X2, '他就成了她的儿子'],
  ['burdens', x2, X2, '看见他们背的重担'], ['fight', x2, X2, '两个希伯来人在打架'], ['flee', x2, X2, '摩西逃走了'], ['bush', x3, X3, '在一丛荆棘里的火焰中向他显现'], ['shoes', x3, X3, '把你脚上的鞋脱掉'], ['go', x3, X3, '现在你去吧，我要派你'],
  ['sea', x14, X14, '水分开了，海中间露出干地'], ['calf', x32, X32, '做成一头铸的牛犊'], ['tent', x40, X40, '白天，云彩停在帐幕上面'], ['build', d7, D7, '他要为我的名建造'],
];
export const BEATS = [
  b('这些事是真的吗', 'asked', 6.5),
  b('从头讲了一遍', 'history', 8),
  b('离开你的本地和你的亲族', 'leave', 8),
  b('搬到公会里这些人现在住的', 'canaan', 7),
  b('连一脚宽的地也没有', 'foot', 7.5),
  b('苦待他们四百年', 'bricks', 7.5),
  b('雅各生了十二位先祖', 'twelve', 7.5),
  b('把他卖到埃及去', 'sold', 7),
  b('法老就立他作总管', 'chariot', 7),
  b('祖先们找不到吃的', 'famine', 7.5),
  b('一共七十五个人', 'family', 8),
  b('买来的坟墓里', 'shechem', 7.5),
  b('人口增加，越来越多', 'many', 7),
  b('逼他们把婴孩丢掉', 'order', 8),
  b('摩西出生了', 'hidden', 7.5),
  b('法老的女儿把他抱了去', 'basket', 6),
  b('学了埃及人的一切学问', 'palace', 7),
  b('要去看望自己的同胞', 'burdens', 6.5),
  b('有人在打架', 'fight', 6),
  b('摩西听了这话就逃走了', 'flee', 7),
  b('在荆棘丛的火焰里', 'bush', 6),
  b('把你脚上的鞋脱下来', 'shoes', 6),
  b('我要派你到埃及去', 'go', 7),
  b('就是他们拒绝过的那一位', 'refused', 7),
  b('在埃及地、在红海', 'sea', 7),
  b('一位像他一样的先知', 'like', 7),
  b('他领受了活的话语', 'tablets', 8),
  b('心里转向了埃及', 'back', 7.5),
  b('他们造了一头牛犊', 'calf', 8),
  b('去拜天上的星宿', 'stars', 7),
  b('迁到巴比伦的那一边去', 'babylon', 7.5),
  b('有作见证的帐幕', 'tent', 7.5),
  b('同接替摩西的约书亚', 'jordan', 7.5),
  b('却是大卫的儿子所罗门', 'build', 7.5),
  b('天是我的宝座', 'sky', 8),
  b('你们总是抗拒圣灵', 'resist', 7),
  b('没有受过你们祖先的迫害', 'prophets', 7.5),
  b('咬牙切齿', 'rage', 6.5),
  b('我看见天开了', 'open', 8),
  b('把他拖到城外', 'out', 7),
  b('把自己的外衣放在', 'coats', 7.5),
  b('求你接收我的灵', 'spirit', 7.5),
  b('不要把这罪算在他们身上', 'forgive', 7.5),
  b('他就睡了', 'sleep', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const FOLK = scatter(60, L, R, 214, 270, 7701, 21), CAMP = scatter(110, L, R, 206, 276, 7702, 16), ROCKS = scatter(40, 110, 330, 216, 272, 7703, 19);

const sets = (K) => {
  const A = plain(K, actsProps(K)), { g, at, ell, fill, hills, ink, light, palm, path, seg, sky } = K;
  const { box, breath, council, curve, day, fade, far, ground, haze, hollow, jesus, jordan, one, outside, prints, quad, road, say, shade, shape, spear, stone, temple } = A;
  /** 山羊毛帐棚 */
  const tent = (x, y, k, lit = 0.5) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) seg(e * 42, -20, e * 58, 2, '200,170,120', 0.8, 0.9); path([[-46, 0], [-46, -19], [-26, -28], [0, -31], [26, -28], [46, -19], [46, 0]]); g.closePath(); fill('#2a2430'); ink('206,180,146', 1, 1.5); for (const e of [-34, -22, 24, 36]) seg(e, -21, e, -1, '206,180,146', 0.35, 1); box(-12, -21, 24, 21, `rgba(246,206,128,${0.08 + 0.9 * lit})`, '206,180,146', 0.9, 1); });
  /** 叠平的羊毛外衣：两层方布，一道织纹，一头的穗子 */
  const coat = (x, y, k, n) => { const [c, e] = [['#6a5a48', '226,200,160'], ['#5a3f3a', '222,166,140'], ['#4c5668', '186,200,226'], ['#66603e', '220,210,150'], ['#574660', '206,180,222']][n % 5]; at(x, y, 0, () => { g.scale(n % 2 ? -k : k, k); for (const v of [6, -2]) { quad([[-22, v - 7], [20, v - 7], [22, v], [-24, v]], c, e, 1, 1.3); quad([[-24, v], [22, v], [22, v + 4], [-24, v + 4]], c, e, 1, 1.1); } for (const u of [-13, -9]) seg(u, -9, u - 1, 2, e, 0.7, 1.4); for (let m = 0; m < 5; m++) seg(4 + m * 4, 10, 4 + m * 4, 14, e, 0.8, 1); }); };
  const pyramids = (x, y, k) => { for (const [d, z] of [[0, 1], [52, 0.7], [-44, 0.6]]) { path([[x + (d - 44 * z) * k, y], [x + d * k, y - 56 * z * k], [x + (d + 46 * z) * k, y]]); g.closePath(); fill('#3a3440'); ink('226,196,140', 0.95, 1.2); seg(x + d * k, y - 56 * z * k, x + (d + 12 * z) * k, y, '226,196,140', 0.5, 0.8); } };
  const sinai = (x, y, k) => { path([[-120, 0], [-84, -46], [-62, -58], [-40, -104], [-18, -112], [0, -140], [22, -118], [40, -96], [58, -60], [90, -34], [124, 0]].map(([u, v]) => [x + u * k, y + v * k])); g.closePath(); fill('#2b3350'); ink(STONE, 1, 1.5); for (let n = 0; n < 8; n++) seg(x + (-56 + n * 16) * k, y - (20 + ((n * 29) % 60)) * k, x + (-62 + n * 16) * k, y - (6 + ((n * 29) % 60)) * k, STONE, 0.4, 1); };
  /** 城外：城门、城墙；司提反在 (230, 236) 附近 */
  const field = (now, d = 0.5) => outside(now, { day: d });
  const rocks = (k, upto = 40) => ROCKS.slice(0, upto).forEach(([x, y], n) => { if (Math.hypot(x - 230, (y - 236) * 2) < 26) return; const q = ramp(k, (n / 40) * 0.8, (n / 40) * 0.8 + 0.2); if (q > 0) fade(q, () => stone(x, y, 0.3 + RND[n][0] * 0.26, 1)); });
  const old = Object.fromEntries(OLD.map(([name, f, B, a]) => { const n = B.findIndex((q) => q.at.startsWith(a)); if (n < 0) throw new Error(`没有这一刻：${a}`); return [name, A.replay(f, B, n)]; }));
  return {
    ...old,
    asked({ s, now }) {
      // 高处最大的那一点问下来，满座等着他答
      const k = ramp(s, 0.4, 3); council(now, {}); const x = lerp(372, 246, ramp(s, 0, 3.6)); prints((t) => [lerp(392, x, t), 255], 1, STEPHEN, 1, 0.08); haze(x, 238, 70 * k + 20, 40 * k + 14, 1, STEPHEN); for (let n = 0; n < 14; n++) { const u = (now * 0.28 + n / 14) % 1; light(lerp(200, x, u) + Math.sin(u * 7 + n) * 6, lerp(126, 230, u), 2, PHAR, k * Math.sin(Math.PI * u)); } one(x, 238, STEPHEN, lerp(7, 9, k), 1, now);
    },
    history({ s, now }) {
      // 从他那里伸出一条长路：帐棚、金字塔、西奈山、圣殿，一处处亮起来
      const k = ramp(s, 0.2, 7.2), P = curve([20, 262], [120, 262], [250, 236], [372, 176]); sky(1); far(150, 0.6); ground(156, '#1a2140'); road(P, 26, 9); prints(P, k, STEPHEN, 1, 0.045); const T = [[86, 230, () => tent(86, 230, 0.8, 1)], [176, 206, () => pyramids(176, 206, 0.8)], [268, 192, () => sinai(268, 192, 0.52)], [364, 172, () => temple(364, 172, 0.36, now, { door: 0.5, smoke: 0.3, glow: 0.8 })]]; T.forEach(([x, y, f], n) => { const q = ramp(k, 0.1 + n * 0.22, 0.24 + n * 0.22); haze(x, y - 24, 64 * q + 1, 48 * q + 1, q); fade(0.16 + 0.84 * q, f); }); one(20, 246, STEPHEN, 9, 1, now); const [x, y] = P(k); light(x, y - 4, 4, GOLD, 1);
    },
    foot({ s, now }) {
      // 整片地都是别人的村子；他从当中走过去，脚印在身后一个个淡掉。头上的星却多得数不清
      const k = ramp(s, 1, 6.4); sky(1); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n]; light(L + a * (R - L), 4 + c * 108, 1.1 + d * 1.6, n % 4 ? LAMP : GOLD, ramp(k, (n % 12) * 0.06, (n % 12) * 0.06 + 0.3)); } hills(140, L, R, 0.9); ground(144, '#1f3a36'); for (const [x, y, z] of [[30, 168, 0.4], [120, 160, 0.36], [286, 162, 0.38], [372, 172, 0.42], [-90, 170, 0.45], [500, 172, 0.45], [40, 226, 0.6], [362, 228, 0.6], [-160, 226, 0.6], [560, 226, 0.6]]) A.village(x, y, z, 1, now, 1); const X = lerp(30, 330, ramp(s, 0, 7.2)), Y = 244 + Math.sin(X * 0.02) * 6; for (let n = 0; n < 5; n++) fade(1 - n * 0.2, () => prints((t) => [X - 14 - (n + 1 - t) * 44, 258 + Math.sin(X * 0.02) * 6], 1, GOLD, 1.3, 0.25)); haze(X, Y, 60, 36, 0.8); one(X, Y, GOLD, 8, 1, now);
    },
    twelve({ s, now }) {
      // 一点生一点，再一点，然后是十二点
      const k = ramp(s, 0, 6.8); day(0.12); far(140, 0.8); ground(146, '#1c2340'); const G = [[60, 196, 'A'], [134, 206, 'B'], [208, 200, 'C']]; G.forEach(([x, y], n) => { const q = ramp(k, n * 0.2, n * 0.2 + 0.14); tent(x, y, 0.7, q); haze(x, y + 14, 44 * q + 1, 30 * q + 1, q); one(x, y + 20, n ? WARM : GOLD, 7.4, q, now); if (n) prints((t) => [lerp(G[n - 1][0] + 10, x - 12, t), lerp(G[n - 1][1] + 26, y + 26, t)], q, GOLD, 0.9, 0.18); }); for (let n = 0; n < 12; n++) { const q = ramp(k, 0.56 + n * 0.03, 0.7 + n * 0.03), a = -1.15 + n * 0.21, r = 92 + (n % 2) * 44, x = 208 + Math.cos(a) * r, y = 226 + Math.sin(a) * r * 0.46; if (q > 0) { light(lerp(208, x, q * 0.5), lerp(220, y, q * 0.5), 1.6, GOLD, q); one(lerp(208, x, q), lerp(220, y, q), LAMP, 6, q, now); } }
    },
    shechem({ s, now }) {
      // 从埃及那边抬回来，葬在示剑买来的山洞坟里
      const k = ramp(s, 0, 5.4), q = ramp(s, 5, 7), P = curve([20, 196], [90, 262], [200, 262], [292, 228]); day(0.35); far(140, 0.8); ground(146, '#1f2a44'); pyramids(16, 172, 0.7); path([[212, 226], [226, 186], [248, 176], [262, 142], [296, 126], [340, 130], [372, 152], [396, 160], [440, 200], [470, 226]]); g.closePath(); fill('#2f3a5a'); ink(STONE, 1, 1.6); box(280, 176, 46, 50, '#070b17', STONE, 1, 1.5); haze(303, 200, 60 * q + 1, 44 * q + 1, 0.8 * q); road(P, 14, 10); prints(P, k, LAMP, 1, 0.05); for (let n = 0; n < 7; n++) { const u = k * 1.02 - n * 0.075; if (u < 0) continue; const [x, y] = P(Math.min(1, u)); if (n % 2) { if (q < 0.8) hollow(x, y - 6, 5.4, 1 - q); } else one(x + (u >= 1 ? n * 9 : 0), y - 6 + (u >= 1 ? 12 : 0), LAMP, 5.2, 1, now); } for (let n = 0; n < 4; n++) A.coin(222 + n * 9, 240 + (n % 2) * 3, 4.4, 0.4, 1);
    },
    refused({ s, now }) {
      // 被大家推到外面的那一点，后来拿着杖走在最前面，大家跟着他
      const k = ramp(s, 0.2, 2.2), q = ramp(s, 2.8, 6.8); sky(1); far(150, 0.7); ground(156, '#2a2434'); pyramids(20, 176, 0.8); const X = lerp(lerp(150, 262, k), 368, q), Y = lerp(236, 224, q); CAMP.forEach(([x, y], n) => { if (n > 70) return; const u = 90 + (x - 200) * 0.24; one(lerp(lerp(u, u - 22, k), u + 170, q), y, LAMP, 4.6, 1, now); }); prints((t) => [lerp(150, X, t), 250], 1, GOLD, 1.1, 0.07); haze(X, Y, 40 + 50 * q, 30 + 30 * q, 0.5 + 0.7 * q); seg(X + 13, Y + 14, X + 16, Y - 24, '214,160,104', 1, 2.8); one(X, Y, GOLD, lerp(7, 9, q), lerp(1, 0.6, k) + 0.4 * q, now);
    },
    like({ s, now }) {
      // 山上一点亮，底下弟兄们当中起来同样的一点
      const k = ramp(s, 0.6, 5.8), y = lerp(262, 182, k); sky(1); far(170, 0.6); sinai(96, 216, 1.06); ground(212, '#1c2340'); haze(96, 66, 90, 60, 1); one(80, 84, GOLD, 8, 1, now); for (let n = 0; n < 9; n++) tent(-330 + n * 118, 236 + (n % 2) * 6, 0.44, 0.7); CAMP.forEach(([x, v], n) => { if (v > 240 && Math.abs(x - 274) > 20) one(x, v, LAMP, 4.2, 0.9, now); }); haze(274, y, 120 * k + 1, 90 * k + 1, 1.2 * k); for (let n = 0; n < 12; n++) { const u = (now * 0.2 + n / 12) % 1; light(lerp(92, 264, u), lerp(84, y, u) - Math.sin(Math.PI * u) * 22, 1.7, GOLD, k * Math.sin(Math.PI * u)); } jesus(274, y, now, 4 + 5.6 * k);
    },
    back({ s, now }) {
      // 脚印往前走着，忽然掉了头；大家的亮都朝着远处的埃及和肉锅，那一点被撇在后面
      const k = ramp(s, 0.8, 6); day(0.2); far(150, 0.8); ground(156, '#33293a'); pyramids(40, 178, 0.9); haze(40, 150, 110 * k + 1, 70 * k + 1, k, '226,150,90'); fade(k, () => { for (const [x, y] of [[70, 208], [104, 214]]) { A.W.fire(x, y + 8, 0.5, now, 1); at(x, y, 0, () => { shape([[-13, -12], [-15, 4, 0, 6], [15, 4, 13, -12]]); g.closePath(); fill('#5a3a2a'); ink('226,170,120', 1, 1.3); }); } }); FOLK.forEach(([x, y], n) => { if (x < 150) return; const X = x - 74 * k; prints((t) => [lerp(x + 24, X + 6, t), y + 9], k, DIM, 0.6, 0.3); one(X, y + 2, LAMP, 4.8, 1, now); }); seg(371, 206, 374, 170, '214,160,104', 1, 2.6); one(358, 194, GOLD, 7.6, lerp(1, 0.55, k), now);
    },
    stars({ s, now }) {
      // 上面那道亮转开了；人在屋顶、山头朝着星星烧香
      const k = ramp(s, 0.4, 5.4); sky(1); haze(lerp(200, 640, k), 40, 220, 120, 1.1 * (1 - k * 0.9)); for (let n = 0; n < 44; n++) { const [a, c, d] = RND[n]; light(L + a * (R - L), 8 + c * 112, 1.4 + d * 4.4 * k, n % 3 ? '196,206,250' : '236,190,150', k * (0.7 + 0.3 * Math.sin(now * 2 + n))); } hills(168, L, R, 1); ground(174, '#1a1f3a'); for (const [x, y, z] of [[56, 226, 1], [160, 214, 0.8], [260, 226, 1], [356, 214, 0.8], [-90, 222, 1], [490, 222, 1]]) { box(x - 13 * z, y - 18 * z, 26 * z, 18 * z, '#4a5170', STONE, 1, 1.2); A.W.fire(x, y - 18 * z, 0.5 * z, now, k); for (let m = 0; m < 6; m++) { const u = (now * 0.12 + m / 6 + x * 0.01) % 1; haze(x + Math.sin(u * 6 + m) * 7, y - 28 * z - u * 100, 9 + u * 12, 9 + u * 10, 0.8 * k * Math.sin(Math.PI * u), '150,150,180'); } for (const d of [-26, 26, 38]) one(x + d * z, y + 6, DIM, 4.8, 1, now); }
    },
    babylon({ s, now }) {
      // 一长列人被带走，过了大河，往有梯级高塔的那边去
      const k = ramp(s, 0, 6.8), P = curve([-60, 262], [80, 262], [180, 214], [346, 206]); day(0.2); far(130, 0.7); ground(136, '#2a2a40'); for (let n = 0; n < 5; n++) box(282 + n * 15, 158 - n * 17, 124 - n * 30, 17.6, n % 2 ? '#5a4a44' : '#66544a', '232,196,140', 1, 1.3); box(336, 78, 22, 14, '#4c5f86', '232,196,140', 1, 1.2); path([[328, 176], [340, 92], [354, 92], [366, 176]]); g.closePath(); fill('#7a6450'); ink('232,196,140', 0.9, 1); for (let n = 0; n < 13; n++) seg(341 - n * 0.95, 97 + n * 6.2, 353 + n * 0.95, 97 + n * 6.2, '232,196,140', 0.5, 0.9); box(274, 175, 146, 6, '#4a3e3c', '232,196,140', 0.9, 1); quad([[232, 136], [252, 136], [268, 300], [206, 300]], '#24508a', HOLY, 0.8, 1.2); for (let n = 0; n < 9; n++) { const y = 146 + ((n * 17 + now * 8) % 150); seg(228, y, 246, y + 2, HOLY, 0.5, 1); } for (const [x, y] of [[212, 178], [274, 200], [196, 240]]) palm(x, y, 24, 0.9); prints(P, k, DIM, 1, 0.05); for (let n = 0; n < 16; n++) { const u = k * 1.08 - n * 0.058; if (u < 0) continue; const [x, y] = P(Math.min(1, u)); if (u < 1) { one(x, y - 6, n % 5 === 4 ? FOE : DIM, 5, 1, now); if (n % 5 === 4) spear(x + 8, y + 6, 46, 0); } }
    },
    jordan({ s, now }) {
      // 抬着约柜过约旦河，水停住了，一行人走进那地
      const k = ramp(s, 0, 6.6), X = lerp(20, 330, k); day(0.5); far(130, 0.8); ground(136, '#2a4038'); A.village(340, 160, 0.4, 1, now); quad([[140, 137], [190, 137], [170, 168], [104, 168]], '#28588f', HOLY, 0.9, 1.4); for (let n = 0; n < 6; n++) seg(118 + n * 9, 162 - n * 4, 150 + n * 7, 162 - n * 4, HOLY, 0.7, 1.2); quad([[104, 168], [170, 168], [150, 300], [10, 300]], '#6a5a46', '226,200,150', 0.6, 1); for (let n = 0; n < 12; n++) stone(40 + (n * 23) % 100, 186 + ((n * 31) % 76), 0.24, 1); haze(X, 204, 90, 60, 1.1); prints((t) => [lerp(-40, X, t), 240], 1, GOLD, 1, 0.05); seg(X - 34, 214, X + 34, 214, '240,200,120', 1, 3); box(X - 17, 192, 34, 20, '#a5813f', GOLD, 1, 1.6); box(X - 20, 187, 40, 6, '#d0a850', GOLD, 1, 1.3); for (const e of [-1, 1]) for (const d of [0, 1]) one(X + e * (28 + d * 14), 224 + d * 7, LAMP, 5.2, 1, now); for (let n = 0; n < 18; n++) one(X - 74 - (n % 9) * 22, 218 + ((n * 7) % 5) * 9, LAMP, 4.6, 1, now); for (let n = 0; n < 5; n++) one(X + 66 + (n % 3) * 16, 216 + n * 7, WARM, 4.8, 1, now);
    },
    sky({ s, now }) {
      // 整片天都是他的座位，整片地只是脚凳；底下那座殿小得像一粒亮
      const k = ramp(s, 0.4, 6.4); sky(1); haze(200, 70, 420 * k + 60, 190 * k + 40, 1.3 * k); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n]; light(L + a * (R - L), c * 150, 1.2 + d * 1.8, n % 2 ? GOLD : LAMP, k); } const E = '255,224,154'; fade(k, () => { const F = 'rgba(255,226,160,0.2)'; path([[128, 126], [134, 8], [160, 14], [200, -6], [240, 14], [266, 8], [272, 126]]); g.closePath(); fill(F); ink(E, 0.9, 1.8); for (const e of [-1, 1]) { const x = 200 + e * 96; box(x - 24, 84, 48, 15, 'rgba(255,226,160,0.34)', E, 0.9, 1.6); box(x - 16, 99, 32, 78, F, E, 0.8, 1.4); } box(118, 126, 164, 18, 'rgba(255,236,186,0.42)', E, 1, 1.8); box(126, 144, 148, 33, F, E, 0.8, 1.4); for (let n = 0; n < 2; n++) box(66 - n * 26, 177 + n * 11, 268 + n * 52, 11, 'rgba(255,226,160,0.26)', E, 0.9, 1.4); }); hills(214, L, R, 1); ground(220, '#1c2746'); temple(200, 236, lerp(0.7, 0.2, k), now, { door: 0.5, smoke: 0, glow: 1 }); for (const x of [150, 170, 232, 254]) light(x, 246, 2.4, LAMP, 1);
    },
    resist({ s, now }) {
      // 风和光点来到座前，一排排淡紫的却都暗了下去，不肯接
      const k = ramp(s, 0.4, 3), q = ramp(s, 2.4, 5.8); council(now, { press: 0 }); breath(now, k, 240, 236, { w: 150, n: 18 }); one(246, 240, STEPHEN, 9, 1, now); haze(200, 176, 270 * q + 1, 100 * q + 1, 1.3 * q, '10,12,30'); one(246, 240, STEPHEN, 9, 1, now);
    },
    prophets({ s, now }) {
      // 一位位先知举着的灯，一盏盏灭成空圈；最后一位是金的，也灭了；律法的卷子搁在地上没人拿
      const k = ramp(s, 0.4, 6.6), P = curve([24, 254], [120, 246], [230, 226], [350, 176]); sky(1); far(150, 0.6); ground(156, '#171d38'); road(P, 24, 9); for (let n = 0; n < 7; n++) { const t = 0.05 + n * 0.14, [x, y] = P(t), z = lerp(1.2, 0.75, t), q = ramp(k, n * 0.11, n * 0.11 + 0.12); one(x, y - 14 * z, WARM, 6.4 * z, 1 - q, now); hollow(x, y - 14 * z, 6.4 * z, q); for (let m = 0; m < 3; m++) { const u = (now * 0.12 + m / 3) % 1; ell(x + Math.sin(u * 5 + n) * 4, y - 24 * z - u * 26, 1.3, 1.3); fill(`rgba(170,180,208,${0.5 * q * (1 - u)})`); } } const q = ramp(k, 0.82, 1), [x, y] = P(0.98); haze(x + 14, y - 18, 100 * (1 - q) + 1, 70 * (1 - q) + 1, 1.1); one(x + 14, y - 18, GOLD, 9, 1 - q, now); hollow(x + 14, y - 18, 9, q); A.scroll(270, 256, 84, 26, 1, 1, 2);
    },
    rage({ s, now }) {
      const k = ramp(s, 0.4, 4.4); council(now, { press: k }); for (const [x, y] of [[80, 184], [130, 150], [200, 134], [270, 150], [320, 184]]) shade(x, y, 1.2 * k + 0.1, now + x, 0.85 * k); for (let n = 0; n < 11; n++) { const a = Math.PI + 0.2 + n * 0.274, x = 200 + Math.cos(a) * 140, y = 206 + Math.sin(a) * 78; one(x + Math.sin(now * 13 + n) * 1.4 * k, y, '240,120,130', 5.4, k, now); say(x, y, Math.atan2(238 - y, 240 - x), now + n, '240,120,130', k, 70, 10, 0.2); } one(246, 240, STEPHEN, 9, 1, now);
    },
    open({ s, now }) {
      // 屋顶不见了，天开了：一大片亮，右边站着那一点金的
      const k = ramp(s, 0.4, 5); council(now, {}); if (k > 0) { fade(k, () => { g.save(); g.beginPath(); g.rect(L * 2, -500, 2500, 610); g.clip(); sky(1); g.restore(); }); haze(200, 30, 330 * k + 1, 130 * k + 1, 1.4 * k); haze(170, 40, 120 * k + 1, 70 * k + 1, 1.2 * k, '255,250,230'); for (let n = 0; n < 30; n++) { const [a, c] = RND[n]; light(200 + (a - 0.5) * 420, 6 + c * 96, 1.6, n % 2 ? GOLD : LAMP, k * (0.6 + 0.4 * Math.sin(now * 2 + n))); } fade(k, () => jesus(262, 52, now, 10)); } for (let n = 0; n < 16; n++) { const u = (now * 0.2 + n / 16) % 1; light(lerp(246, 256, u) + Math.sin(u * 6 + n) * 5, lerp(230, 68, u), 1.8, STEPHEN, k * Math.sin(Math.PI * u)); } haze(246, 240, 60, 36, 1, STEPHEN); one(246, 240, STEPHEN, lerp(9, 11, k), 1, now);
    },
    out({ s, now }) {
      // 一群淡紫和红的拥着他，从城门出来
      const k = ramp(s, 0, 5.8), X = lerp(70, 230, k), Y = lerp(196, 236, k); field(now, 0.45); prints((t) => [lerp(74, X, t), lerp(212, Y + 14, t)], 1, STEPHEN, 1.1, 0.08); for (let n = 0; n < 18; n++) { const u = cl(k * 1.15 - (n % 5) * 0.03), a = n * 2.4, r = 34 + (n % 4) * 13; if (u <= 0.02) continue; one(lerp(72, 230 + Math.cos(a) * r * 1.2, u), lerp(196, 236 + Math.sin(a) * r * 0.42, u), n % 3 ? PHAR : '226,110,88', 5, ramp(u, 0, 0.1), now); } haze(X, Y, 44, 30, 1, STEPHEN); one(X, Y, STEPHEN, 9, 1, now);
    },
    tablets({ s, now }) {
      // 两块石板的近景：一行行短横的刻痕亮起来（不刻成字形）
      const k = cl(s / 5); sky(0.8); far(252, 0.5); ground(256, '#2c2430'); haze(200, 130, 240, 150, 0.5 + 0.3 * k, HOLY); [[116, 136, 0.06], [284, 130, -0.05]].forEach(([x, y, r], b) => at(x, y, r, () => { quad([[-56, -82], [54, -82], [62, -76], [-48, -76]], '#6a6484', LAMP, 1, 1.2); quad([[54, -82], [62, -76], [62, 88], [54, 82]], '#3f3b58', LAMP, 1, 1.2); quad([[-56, -82], [54, -82], [54, 82], [-56, 82]], '#554f70', LAMP, 1, 1.6); for (let n = 0; n < 11; n++) { const q = cl(k * 13 - n - b); for (let m = 0, u = -45; u < 40; m++) { const w = 6 + RND[(n * 9 + m + b * 40) % RND.length][0] * 13, v = -68 + n * 13.6; if (u + w > 45) break; seg(u, v, u + w, v, '30,26,48', 1, 3); if (q > 0) seg(u, v, u + w, v, '255,226,158', 0.9 * q, 1.7); u += w + 6; } } })); haze(200, 252, 60, 34, 0.9); one(200, 250, GOLD, 8, 1, now); seg(216, 266, 219, 224, '226,176,110', 1, 2.6);
    },
    coats({ s, now }) {
      // 近看：一件件叠好的外衣放在一点暗橙旁边
      const k = ramp(s, 0.2, 6); field(now, 0.45); for (let n = 0; n < 5; n++) { const q = ramp(k, n * 0.15, n * 0.15 + 0.3), x = [92, 146, 200, 120, 174][n], y = [250, 254, 250, 268, 270][n]; if (q > 0.02) { coat(lerp(x + 130, x, q), y - Math.sin(Math.PI * q) * 16, 1, n); if (q < 1) one(lerp(x + 156, x + 26, q), y - 10, PHAR, 5.4, 1, now); else one(300 + n * 16, 214 + (n % 3) * 13, PHAR, 5.4, 1, now); } } haze(56, 232, 60, 40, 0.8, SAUL); one(56, 232, SAUL, 10, 1, now);
    },
    spirit({ s, now }) {
      // 石头一块块落在地上；他的亮往上去，上面那一点金的等着
      const k = ramp(s, 0.2, 5), q = ramp(s, 1, 6); field(now, 0.3); rocks(k, 26); haze(262, 34, 170 * q + 40, 80 * q + 20, 1.2); jesus(262, 36, now, 9); for (let n = 0; n < 18; n++) { const u = (now * 0.18 + n / 18) % 1; light(lerp(230, 258, u) + Math.sin(u * 7 + n) * 6, lerp(228, 50, u), 2, STEPHEN, q * Math.sin(Math.PI * u)); } haze(230, 236, 50, 30, 1, STEPHEN); one(230, 236, STEPHEN, 9, 1, now); for (const [x, y] of [[136, 214], [350, 214], [372, 236], [120, 236], [340, 262]]) one(x, y, PHAR, 5.2, 1, now); one(56, 236, SAUL, 7, 1, now); coat(92, 252, 0.7, 1);
    },
    forgive({ s, now }) {
      // 他低下来；一圈亮从他那里漫出去，漫过石头，漫到每一个人身上
      const k = ramp(s, 0.6, 6.2); field(now, 0.3); rocks(1, 34); haze(230, 244, 300 * k + 40, 90 * k + 24, 1.1, STEPHEN); one(230, lerp(236, 246, ramp(s, 0, 1.6)), STEPHEN, 8.6, 1, now); [[136, 214], [350, 214], [372, 236], [120, 240], [340, 264], [300, 212], [160, 266]].forEach(([x, y], n) => { const q = ramp(k, Math.hypot(x - 230, y - 244) / 190 - 0.1, Math.hypot(x - 230, y - 244) / 190 + 0.2); haze(x, y, 30 * q + 1, 20 * q + 1, q, STEPHEN); one(x, y, PHAR, 5.4, 1, now); for (let m = 0; m < 5; m++) { const u = (now * 0.24 + m / 5 + n * 0.13) % 1; light(lerp(230, x, u), lerp(244, y, u), 1.6, STEPHEN, k * Math.sin(Math.PI * u)); } }); one(56, 236, SAUL, 7.6, 1, now); coat(92, 252, 0.7, 1);
    },
    sleep({ s, now }) {
      // 人散了，天黑下来；石头中间一个空圈，头上那一点金的旁边多了一粒薄荷绿
      const k = ramp(s, 0.6, 3.4), q = ramp(s, 2.6, 7); field(now, lerp(0.3, 0, q)); rocks(1); one(230, 246, STEPHEN, 8.6, 1 - k, now); hollow(230, 246, 8.4, k); haze(262, 34, 210, 90, 1.2 * (0.4 + 0.6 * q)); jesus(262, 36, now, 9); const y = lerp(238, 44, ramp(s, 1.2, 5.6)), x = lerp(230, 236, ramp(s, 1.2, 5.6)); haze(x, y, 26 * k, 20 * k, k, STEPHEN); light(x, y, 4.6, STEPHEN, k); for (let n = 1; n < 10; n++) light(x + Math.sin(n) * 3, y + n * 8, 1.4, STEPHEN, k * (1 - n / 10) * (1 - ramp(s, 5.6, 7))); [[136, 214], [350, 214], [372, 236], [120, 240]].forEach(([u, v]) => one(lerp(u, 70, q), lerp(v, 206, q), PHAR, 5.2, 1 - ramp(q, 0.7, 1), now)); one(56, 240, SAUL, 7.6, 1, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
