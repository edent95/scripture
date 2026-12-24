// 《使徒行传》第 5 章故事版的画面：私下留的那一份、两个空圈、街上的病铺、锁着的空监牢、迦玛列的话。
// 光的说法照第 1 章（acts-1.js 开头）：彼得 橙，约翰 蓝白带细环，亚拿尼亚 沙黄，撒非喇 浅陶粉，迦玛列 大一点的淡紫，天使 暖白，耶稣 金。人死了 = 光灭成空圈，不画人。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ANANIAS, FOE, PHAR, RND, SAPPHIRA, STONE, WOMAN, actsProps, scatter } from './acts-1.js';
import { plain } from './acts-3.js';

const DIM = '140,158,204', WARM = '255,232,176', ORANGE = '244,156,88', b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('私下留了一部分，只拿了', 'kept', 8),
  b('撒旦充满了你的心', 'heart', 7),
  b('地没卖的时候', 'yours', 7.5),
  b('就倒下，断了气', 'fall', 7),
  b('把他裹好', 'buried', 7),
  b('大约过了三个小时', 'hours', 7.5),
  b('就是这么多', 'much', 7),
  b('已经到门口了', 'door', 6.5),
  b('埋在她丈夫旁边', 'beside', 7),
  b('全教会和所有听见这些事的人', 'fear', 6.5),
  b('没有一个敢靠近他们', 'apart', 7),
  b('成群成群', 'crowds', 7),
  b('哪怕只有影子', 'shadow', 8),
  b('耶路撒冷周围各城', 'towns', 7.5),
  b('满心嫉妒', 'jealous', 6.5),
  b('公家的监牢里', 'locked', 6.5),
  b('打开了监牢的门', 'angel', 7.5),
  b('天刚亮就进圣殿', 'dawn', 7),
  b('召集公会', 'send', 7),
  b('锁得严严实实', 'empty', 7.5),
  b('不知道这事会闹成什么样', 'puzzled', 6.5),
  b('正站在圣殿里教导百姓', 'teach', 7),
  b('怕百姓用石头打他们', 'fetch', 7),
  b('传遍了耶路撒冷', 'filled', 7.5),
  b('应当顺从的是上帝', 'obey', 7),
  b('挂在木头上', 'tree', 7),
  b('立他作元首', 'leader', 7.5),
  b('恼怒得很', 'rage', 6.5),
  b('他名叫迦玛列', 'gamaliel', 7),
  b('有个名叫丢大的人起来', 'theudas', 7.5),
  b('加利利人犹大', 'galilean', 7.5),
  b('就必定垮掉', 'ofmen', 7),
  b('你们就没法把他们推倒', 'ofgod', 7.5),
  b('把使徒叫进来', 'beaten', 7),
  b('心里欢喜', 'joy', 7),
  b('又挨家挨户', 'houses', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const FOLK = scatter(60, L, R, 214, 270, 5501, 21), MANY = scatter(120, L, R, 206, 276, 5502, 16), RING = scatter(34, -40, 440, 208, 270, 5503, 24);
const NEAR = [[-62, 6], [-34, 14], [34, 14], [62, 6], [88, 16], [-88, 16], [-16, 22], [16, 24]];
const BEAR = [[-24, 2], [-14, 14], [16, 14], [26, 0]];

const sets = (K) => {
  const A = plain(K, actsProps(K)), { g, at, ell, fill, ink, light, moon, path, seg, sky } = K;
  const { W, angel, box, breath, coin, council, court, crowd, curve, day, fade, far, foe, ground, haze, hollow, house, jail, jerusalem, jesus, john, loft, mat, olive, one, pallet, peter, pile, porch, prints, purse, quad, road, say, seat, shade, shape, snuff, spear, stone, torch, upper, village, wall } = A;
  const twelve = (x, y, now, k = 1) => { NEAR.forEach(([a, c]) => one(x + a * k, y + c * k, LAMP, 5, 1, now)); peter(x - 6, y, now, 7.6); john(x + 24, y + 4, now, 5.6); };
  /** 屋里使徒坐着的地方：席子在当中 */
  const hall = (now, o = {}) => { upper(now, { open: 0.5, ...o }); mat(200, 236, 54); };
  /** 山坡上凿出来的小坟，石头堵着口 */
  const grave = (x, y, k, shut = 1) => at(x, y, 0, () => { g.scale(k, k); path([[-84, 0], [-70, -24], [-54, -30], [-44, -54], [-22, -58], [-6, -70], [20, -64], [38, -52], [46, -34], [66, -26], [82, 0]]); g.closePath(); fill('#2b3350'); ink(STONE, 1, 1.5); for (let n = 0; n < 5; n++) seg(-42 + n * 19, -20 - ((n * 13) % 22), -32 + n * 19, -23 - ((n * 13) % 22), STONE, 0.4, 0.9); box(-14, -36, 28, 36, '#070b17', STONE, 1, 1.3); if (shut > 0.02) fade(shut, () => { path([[-22, 1], [-19, -34], [-13, -39], [15, -40], [19, -33], [23, 1]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.4); for (const [u, v] of [[-11, -28], [2, -18], [-9, -9]]) seg(u, v, u + 9, v - 2, STONE, 0.45, 0.9); box(-25, -47, 50, 9, '#59607c', STONE, 1, 1.2); }); });
  /** 屋前一面墙，中间一扇门 */
  const front = (now, x, o) => { wall(L, 40, 1240, 160, '#2b3554', 18); box(L, 30, 1240, 11, '#4a5170', STONE, 1, 1.4); for (const u of [-120, 60, 430, 560]) box(u - 12, 10, 24, 190, '#414b6a', STONE, 0.95, 1.3); W.door(x, 200, 76, 122, o); A.paving(200, '#232b49'); };
  return {
    kept({ s, now }) {
      // 一堆钱分成两堆：一堆藏进墙角的罐子，用布盖上；一堆留着拿去
      const k = ramp(s, 0.4, 3), q = ramp(s, 3, 5.6), r = ramp(s, 5.2, 7); g.fillStyle = '#171f3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -120, 1240, 316, '#1d2645', 20); A.paving(196, '#26293f'); box(278, 122, 44, 5, '#5a4430', '200,150,100', 1, 1); A.lamp(300, 116, now, 1, 1.1); K.jar(70, 250, 76, 1); const left = Math.round(8 * (1 - q)); if (left) pile(lerp(200, 134, k), 246, 1.1, left); pile(lerp(200, 262, k), 246, 1.1, 8); for (let n = 0; n < 8; n++) { const u = ramp(q, n * 0.09, n * 0.09 + 0.35); if (u > 0 && u < 1) coin(lerp(134, 70, u), lerp(242, 176, u) - Math.sin(Math.PI * u) * 34, 5); } if (r > 0) fade(r, () => { shape([[48, 186], [54, 172, 70, 174], [88, 172, 92, 186], [86, 194, 70, 190], [54, 194, 48, 186]]); g.closePath(); fill('#5a4a6e'); ink('214,196,240', 1, 1.3); }); one(162, 212, ANANIAS, 8, 1, now); one(118, 218, SAPPHIRA, 7, 1, now); say(162, 212, Math.PI - 0.2, now, ANANIAS, 0.8 * k, 26, 10, 0.4);
    },
    heart({ s, now }) {
      const k = ramp(s, 0.6, 5); hall(now); pile(200, 232, 0.9, 7); peter(262, 218, now, 9); john(292, 226, now, 6); one(322, 218, LAMP, 5, 1, now); shade(112, 226, 0.4 + 1.5 * k, now, k); one(112, 226, ANANIAS, 8.6, 1 - 0.35 * k, now); for (let n = 0; n < 10; n++) { const u = (now * 0.25 + n / 10) % 1; light(lerp(250, 126, u), 220 + Math.sin(u * 6 + n) * 3, 1.6, ORANGE, Math.sin(Math.PI * u)); }
    },
    yours({ s, now }) {
      // 地本来是自己的，钱也由自己作主：两条路都可以走
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 2.4, 6.6), P = curve([150, 236], [220, 226], [280, 196], [360, 172]), Q = curve([150, 236], [230, 250], [300, 254], [410, 250]); day(0.45); far(130, 0.8); ground(136, '#1d2744'); quad([[-20, 154], [150, 150], [176, 196], [-60, 202]], '#2c4a3a', '176,216,150', 1, 1.3); for (let n = 0; n < 26; n++) { const [a, c] = RND[n]; W.wheat(lerp(-24, 154, a), 162 + c * 34, 14, now, 0.95); } road(P, 14, 8); road(Q, 14, 14); loft(346, 168, 0.5, now, 1); haze(368, 158, 80 * q + 1, 56 * q + 1, q); prints(P, q, GOLD, 1.2, 0.08); shade(396, 244, 1.1 * q + 0.1, now, q); prints(Q, q * 0.9, '196,96,84', 1.2, 0.08); if (k > 0.05) purse(120, 250, 1.4 * k, 1); one(72, 232, ANANIAS, 8, 1, now);
    },
    fall({ s, now }) {
      const k = ramp(s, 1.2, 3.6); hall(now); pile(200, 232, 0.9, 7); peter(262, 216, now, 8.6); john(290, 224, now, 6); snuff(128, 234, ANANIAS, 8.6, k, now); RING.forEach(([x, y], n) => { if (Math.hypot(x - 128, (y - 234) * 2) < 60 || (x > 150 && x < 306)) return; one(x + (x < 128 ? -1 : 1) * 16 * k + Math.sin(now * 9 + n) * 1.1 * k, y, n % 4 === 1 ? WOMAN : LAMP, 4.8, 1 - 0.25 * k, now); });
    },
    buried({ s, now }) {
      // 几个年轻的送出去一个空圈，送进山坡的坟；石头推上
      const k = ramp(s, 0, 4.6), q = ramp(s, 4.6, 6.4), P = curve([40, 222], [120, 250], [220, 250], [300, 226]), [x, y] = P(k); day(0.3); far(150, 0.8); ground(156, '#1b2340'); A.cityGate(20, 190, 0.8, now); grave(316, 214, 1.05, q); prints(P, k, LAMP, 1, 0.07); if (q < 0.7) hollow(x, y - 8, 8 - 2 * k, 1 - q); for (const [a, c] of BEAR) one(lerp(x + a, 270 + a * 1.4, q), y + c - 6 + q * 14, LAMP, 5.4, 1, now);
    },
    hours({ s, now }) {
      // 太阳走过三个钟头，柱子的影子转过去；她这才走来
      const k = ramp(s, 0, 5.4), q = ramp(s, 3.4, 7), t = lerp(0.42, 0.72, k), x = 200 - Math.cos(Math.PI * t) * 190, y = 140 - Math.sin(Math.PI * t) * 122, d = lerp(26, -96, k), P = (u) => [lerp(-30, 300, u), 240 - u * 28]; day(0.6); far(140, 0.8); haze(x, y, 80, 70, 0.9); ell(x, y, 11, 11); fill('#ffe09a'); ink('255,244,214', 1, 1); A.paving(192, '#262e4c'); loft(320, 194, 1.05, now, 0.5); for (const u of [-250, -138, -26, 84]) { quad([[u, 226], [u + 12, 226], [u + 12 + d * 1.2, 256], [u + d * 1.2, 256]], 'rgba(5,8,20,0.75)'); box(u - 2, 128, 16, 98, '#4a5474', STONE, 1, 1.5); box(u - 10, 220, 32, 8, '#59607c', STONE, 1, 1.2); } box(-270, 116, 384, 13, '#59607c', STONE, 1, 1.3); prints(P, q, SAPPHIRA, 1.1, 0.06); one(P(q)[0], P(q)[1] - 6, SAPPHIRA, 7.4, 1, now);
    },
    much({ s, now }) {
      // 她指着席上这一小堆；另一堆在她身后的罐子里透出光来
      const k = ramp(s, 0.6, 4.6); hall(now); pile(200, 232, 0.9, 7); peter(268, 214, now, 8.6); john(296, 224, now, 6); shade(130, 230, 1.2, now, 0.8 * k); one(130, 228, SAPPHIRA, 8.6, 1, now); say(130, 228, 0, now, SAPPHIRA, 1, 50, 12, 0.3); K.jar(50, 254, 70, 1); haze(50, 224, 70 * k + 1, 60 * k + 1, k); fade(k, () => pile(50, 236, 0.7, 7));
    },
    door({ s, now }) {
      const k = ramp(s, 0.2, 4.4); hall(now, { open: 1 }); peter(200, 214, now, 7.4); one(240, 226, SAPPHIRA, 8, 1, now); haze(352, 176, 60, 70, 0.8); for (let n = 0; n < 4; n++) { const u = cl(k * 1.3 - n * 0.1); prints((t) => [lerp(470, 344 + (n % 2) * 20, t), 214 + n * 13], u, LAMP, 1.2, 0.12); one(lerp(470, 330 + (n % 2) * 26, u), 206 + n * 13, LAMP, 5.6, 1, now); }
    },
    beside({ s, now }) {
      // 山坡上第二座坟挨着第一座，两个空圈并排
      const k = ramp(s, 0, 4.4), q = ramp(s, 4.4, 6.2), P = curve([30, 262], [110, 262], [190, 262], [262, 230]), [x, y] = P(k); sky(1); K.dawn(0.25); far(150, 0.8); ground(156, '#1b2340'); grave(142, 196, 0.72, 1); grave(272, 220, 1.18, q); olive(374, 214, 1.1, now); olive(-60, 214, 1.2, now); prints(P, k, LAMP, 1, 0.07); hollow(142, 212, 6, 0.8); hollow(lerp(x, 276, q), lerp(y - 8, 240, q), 7, 1); for (const [a, c] of BEAR) one(lerp(x + a, 318 + a, q), y + c - 6 + q * 12, LAMP, 5.2, 1, now);
    },
    fear({ s, now }) {
      // 满街的光往后缩，矮下去、发抖；当中空出一块
      const k = ramp(s, 0.4, 3.6); sky(1); moon(330, 40, 1); far(130, 0.7); for (const [u, z] of [[-240, 1], [-110, 1.1], [20, 1], [140, 1.05], [262, 1], [384, 1.05], [510, 1], [640, 1]]) house(u, 180, z, now, { stair: 0, lit: lerp(1, 0.12, k) }); A.paving(182, '#1e2543'); MANY.forEach(([x, y], n) => { const a = Math.atan2((y - 236) * 2, x - 200), d = Math.hypot(x - 200, (y - 236) * 2), D = d < 130 ? lerp(d, 96 + d * 0.3, k) : d; one(200 + Math.cos(a) * D + Math.sin(now * 11 + n) * 1.2 * k, 236 + (Math.sin(a) * D) / 2, n % 4 === 1 ? WOMAN : LAMP, lerp(5.4, 3.8, k), lerp(1, 0.6, k), now); });
    },
    apart({ s, now }) {
      // 廊下信的人在一起；别人隔着一段，不敢上前
      const k = ramp(s, 0.4, 4.6); porch(now, { day: 0.5 }); haze(212, 226, 130, 50, 0.9); twelve(212, 216, now, 0.9); FOLK.forEach(([x, y], n) => { const e = x < 212 ? -1 : 1, d = Math.abs(x - 212); one(212 + e * Math.max(d * 0.9, lerp(84 + (n % 4) * 10, 150 + (n % 4) * 14, k)), y + 2, '176,190,226', 4.6, 0.95, now); });
    },
    crowds({ s, now }) {
      const k = ramp(s, 0.2, 6.4); court(now, { day: 0.55 }); twelve(200, 204, now, 0.8); MANY.forEach(([x, y], n) => { const u = cl(k * 1.6 - (n % 10) * 0.06); if (u > 0) one(lerp(x + (x < 200 ? -420 : 420), 200 + (x - 200) * 0.9, u), y + 10 - Math.abs(Math.sin(now * 5 + n)) * 2 * (1 - u), n % 2 ? WOMAN : LAMP, 4.6, 1, now); });
    },
    shadow({ s, now }) {
      // 街上一排小床；彼得走过，长长的影子扫过去，扫到的就亮了
      const k = cl((s - 0.1) / 7), x = lerp(-10, 372, k); day(0.5); far(120, 0.7); for (const [u, z] of [[-300, 1], [-180, 1.05], [-60, 1], [60, 1.05], [180, 1], [300, 1.05], [420, 1], [540, 1.05], [660, 1]]) house(u, 178, z, now, { lit: 0.2, stair: 0 }); A.paving(180, '#2a3150'); haze(380, 40, 80, 70, 0.8); ell(380, 40, 11, 11); fill('#ffe09a'); [[40, 238], [128, 246], [216, 238], [304, 246]].forEach(([u, v]) => pallet(u, v, 0.56)); quad([[x - 5, 200], [x + 5, 200], [x - 46, 272], [x - 72, 272]], 'rgba(4,7,18,0.72)'); [[40, 238], [128, 246], [216, 238], [304, 246]].forEach(([u, v]) => { const q = ramp(x, u + 6, u + 40); haze(u, v - 14, 50 * q + 1, 32 * q + 1, q); one(lerp(u - 12, u + 16, q), v - lerp(20, 30, q), q > 0.5 ? WARM : DIM, lerp(4.8, 6.6, q), 1, now); }); prints((t) => [lerp(-20, x, t), 204], 1, ORANGE, 0.9, 0.05); peter(x, 194, now, 7.4);
    },
    towns({ s, now }) {
      const k = ramp(s, 0.2, 5.6), q = ramp(s, 4.8, 7); day(0.4); [[20, 164], [380, 164], [-140, 184], [540, 184]].forEach(([x, y], n) => village(x, y, 0.4, 1, now, n)); ground(170, '#1b2442', 0.3); jerusalem(200, 176, 0.62, now, { lit: 0.9 }); [[-30, 262], [60, 280], [340, 280], [430, 262], [-160, 240], [560, 240]].forEach(([a, c]) => { const P = (t) => [lerp(a, 200 + (a - 200) * 0.2, t), lerp(c, 200, t)]; road(P, 12, 5); for (let n = 0; n < 5; n++) { const u = k * 0.95 - n * 0.15; if (u < 0) continue; const [x, y] = P(u); if (n % 2) { mat(x, y + 6, 13 * (1.2 - u)); one(x, y - 4, q > 0.5 ? WARM : DIM, 4.8, 1, now); } else one(x, y, LAMP, 4.8, 1, now); } }); haze(200, 212, 170 * q + 1, 70 * q + 1, 1.2 * q);
    },
    jealous({ s, now }) {
      // 人都围着使徒；另一边这几点淡紫被暗红罩住了
      const k = ramp(s, 0.4, 4.6); court(now, { day: 0.35 }); haze(300, 236, 110, 50, 0.9); twelve(300, 230, now, 0.6); crowd(MANY.filter(([x], n) => x > 200 && n % 2).map(([x, y, t]) => [x, y + 6, t]), now, { r: 3.8 }); const Q = [[60, 214], [90, 228], [118, 214], [34, 228], [76, 244], [140, 234]]; Q.forEach(([x, y], n) => shade(x, y, 0.3 + 0.8 * k, now + n, k * 0.8)); Q.forEach(([x, y], n) => one(x, y, PHAR, n === 2 ? 8 : 6, 1, now));
    },
    locked({ s, now }) {
      const k = ramp(s, 0, 3.4), q = ramp(s, 3.4, 5); jail(now, { open: 1 - q, glow: 0.3 * (1 - q), bar: q }); moon(300, 14, 1); for (let n = 0; n < 7; n++) { const u = cl(k * 1.4 - n * 0.06); one(lerp(20 + NEAR[n][0] * 0.5, 200, u), 222 - 8 * u, n === 2 ? ORANGE : LAMP, 5.6, 1 - ramp(u, 0.85, 1), now); } for (const x of [140, 262]) { foe(x, 230, 1, 5.8); spear(x + 9, 242, 64, 0); } for (const x of [62, 338]) { haze(x, 95, 34 * q + 1, 26 * q + 1, q); for (const e of [-8, 0, 9]) light(x + e, 98, 2.4, x < 100 && e === 0 ? ORANGE : LAMP, q); }
    },
    angel({ s, now }) {
      // 夜里一团暖白的亮；门自己开了，里面的一个个出来
      const k = ramp(s, 0.4, 2.6), q = ramp(s, 2.4, 6.8); jail(now, { open: k, glow: 1.1 * k, bar: 1 - k }); haze(200, 180, 180 * k + 1, 130 * k + 1, 1.2 * k); angel(286, 176, now, k, 1); for (let n = 0; n < 7; n++) { const u = cl(q * 1.5 - n * 0.09); if (u <= 0) continue; const x = lerp(200, 30 + n * 24, u), y = lerp(204, 238 + (n % 2) * 12, u); n === 0 ? peter(x, y, now, 7) : n === 2 ? john(x, y, now, 5.6) : one(x, y, LAMP, 5.2, 1, now); } for (const x of [140, 352]) { foe(x, 228, 0.45, 5.4); spear(x + 9, 240, 60, 0); }
    },
    dawn({ s, now }) {
      const k = ramp(s, 0, 6.2), P = curve([20, 290], [90, 262], [170, 250], [200, 208]); court(now, { day: lerp(0.05, 0.5, k) }); K.dawn(0.5 * k); haze(340, 150, 160 * k + 1, 90 * k + 1, 1.1 * k); road(P, 26, 14); for (let n = 7; n >= 0; n--) { const [x, y] = P(cl(k * 1.1 - n * 0.045)); one(x + (n % 2 ? 9 : -9), y - 4, LAMP, 5, 1, now); } const [x, y] = P(cl(k * 1.1)); peter(x, y - 6, now, 7.4); crowd(FOLK.filter(([u], n) => n % 3 === 0 && Math.abs(u - 200) > 70), now, { r: 3.8, a: k });
    },
    send({ s, now }) {
      // 座上坐满了；差役跑出去提人，当中的空地还空着
      const k = ramp(s, 0.2, 3.2), q = ramp(s, 3, 6.6); council(now, { come: k }); for (let n = 0; n < 4; n++) { const u = cl(q * 1.2 - n * 0.08), x = lerp(170 + n * 18, 350 + n * 24, u), y = 236 + (n % 2) * 14; prints((t) => [lerp(170 + n * 18, x, t), y + 15], u, FOE, 0.9, 0.08); foe(x, y, 1, 5.8); spear(x + 9, y + 13, 56, 0.1 * u); }
    },
    empty({ s, now }) {
      // 门锁得好好的，看守也在；一打开，里面只有铺草
      const k = ramp(s, 1.6, 4.6); jail(now, { open: k, glow: 0.45 * k, bar: 1 - k, day: 0.4 }); if (k > 0.3) fade(k, () => { for (let n = 0; n < 12; n++) seg(182 + n * 3.4, 210 - (n % 3) * 2, 188 + n * 3.4, 206 - (n % 4) * 2, '226,196,130', 1, 1.3); }); for (const x of [134, 268]) { foe(x, 224, 1, 6); spear(x + 9, 238, 66, 0); } [[172, 238], [204, 248], [234, 238]].forEach(([x, y], n) => { foe(x, lerp(y + 14, y, k), 1, 5.6); if (k > 0.8) say(x, y, -Math.PI / 2, now + n, FOE, 0.9, 26, 9, 0.8); });
    },
    puzzled({ s, now }) {
      // 座上交头接耳，话在彼此之间来来去去
      const k = ramp(s, 0.4, 3); council(now, { press: 0.25 * k }); for (let n = 0; n < 18; n++) { const a = Math.PI + 0.15 + n * 0.165, c = a + (n % 2 ? 0.5 : -0.5), u = (now * 0.3 + n * 0.37) % 1; for (let m = 0; m < 4; m++) { const t = u - m * 0.05; if (t > 0) light(200 + Math.cos(lerp(a, c, t)) * 150, 206 + Math.sin(lerp(a, c, t)) * 84 - Math.sin(Math.PI * t) * 36, 1.7, PHAR, k * Math.sin(Math.PI * u) * (1 - m * 0.2)); } } for (const [x, y] of [[lerp(60, 186, k), 236], [lerp(40, 216, k), 242]]) foe(x, y, 1, 6);
    },
    teach({ s, now }) {
      // 使徒们就在圣殿里讲；听的人一圈圈多起来
      const k = ramp(s, 0.2, 5.6); porch(now, { day: 0.65 }); haze(212, 220, 160 * k + 20, 64 * k + 10, 1); twelve(212, 212, now, 0.7); for (let n = 0; n < 6; n++) say(212, 214, 0.3 + n * 0.5, now + n, ORANGE, 1, 90, 18, 0.3); MANY.forEach(([x, y], n) => { const u = ramp(k, (n % 9) * 0.08, (n % 9) * 0.08 + 0.3); if (Math.hypot(x - 212, (y - 220) * 2) > 88) one(x, y + 8, n % 3 ? LAMP : WOMAN, 4.4, u, now); });
    },
    fetch({ s, now }) {
      // 差役请他们走，矛尖朝下；两旁百姓手边都有石头
      const k = ramp(s, 0.2, 6.2), X = lerp(60, 250, k); day(0.5); far(130, 0.7); for (const [u, z] of [[-280, 1], [-150, 1.05], [-20, 1.1], [112, 1], [240, 1.1], [372, 1], [500, 1.05], [630, 1]]) house(u, 194, z, now, { lit: 0.3, stair: 0 }); A.paving(196, '#262e4c'); prints((t) => [lerp(20, X, t), 242], 1, LAMP, 1, 0.07); for (const d of [-40, 62]) { at(X + d + 10, 180, Math.PI, () => spear(0, 0, 54, 0)); foe(X + d, 226, 1, 6); } for (const [a, c] of NEAR.slice(0, 5)) one(X + 12 + a * 0.36, 224 + c * 0.7, LAMP, 5, 1, now); peter(X + 10, 216, now, 7.2); MANY.forEach(([x], n) => { if (n % 3 === 0) return; const Y = 256 + (n % 4) * 5; one(x, Y, LAMP, 4.6, 1, now); if (n % 4 === 1) stone(x + 14, Y + 7, 0.34 + 0.14 * k, 1); });
    },
    filled({ s, now }) {
      // 话从他们那里漫到每条街每扇窗，满城都亮
      const k = ramp(s, 0.2, 6.8); sky(1); jerusalem(200, 214, 1.12, now, { lit: k }); ground(216, '#18213d', 0.3); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n % 60], t = (now * 0.07 + d + n * 0.03) % 1, e = (a - 0.5) * 2; light(200 + e * t * 330 * k, 244 - Math.sin(t * Math.PI * 0.6) * (60 + c * 130) * k, 1.7, n % 3 ? GOLD : ORANGE, k * Math.sin(Math.PI * t)); } twelve(200, 236, now, 0.7);
    },
    obey({ s, now }) {
      // 他们朝着上面那一道亮
      const k = ramp(s, 0.6, 4.6); council(now, { press: 0.4 * (1 - k) }); haze(200, 20, 210 * k + 1, 130 * k + 1, 1.3 * k); fade(k, () => jesus(200, 52, now, 9)); for (let n = 0; n < 18; n++) { const u = (now * 0.22 + n / 18) % 1; light(200 + Math.sin(u * 6 + n) * 6 + (n % 3 - 1) * 14 * (1 - u), lerp(226, 66, u), 1.9, GOLD, k * Math.sin(Math.PI * u)); } twelve(200, 232, now, 0.62);
    },
    tree({ s, now }) {
      const k = ramp(s, 0.4, 1.4), q = ramp(s, 2.4, 6); sky(1); K.dawn(0.5 * q); far(190, 0.8); ground(196, '#18213d'); shape([[L, 250], [20, 240, 80, 206], [120, 184, 168, 204], [220, 238, 320, 244], [R, 246], [R, 700], [L, 700]]); g.closePath(); fill('#25304e'); ink(STONE, 0.8, 1.2); A.cross(120, 196, 116); if (k < 1) one(156, 214, GOLD, 7.4, 1 - k, now); hollow(156, 214, 7.4, k * (1 - 0.6 * q)); grave(322, 246, 1, 1 - q); if (q > 0) { haze(300, 210, 180 * q + 1, 130 * q + 1, 1.2 * q); prints((t) => [lerp(312, 256, t), 256 - t * 4], q, GOLD, 1.3, 0.2); jesus(lerp(322, 250, q), lerp(230, 200, q), now, 9 * q); }
    },
    leader({ s, now }) {
      // 高处座位旁亮着他；底下的人灰的变亮，风和光点落下来
      const k = ramp(s, 0.4, 3.4), q = ramp(s, 2.6, 6.8); sky(1); haze(200, 60, 260, 140, 1.2); seat(176, 116, 1.5); prints((t) => [lerp(300, 252, t), lerp(216, 100, t)], k * 0.98, GOLD, 0.9, 0.1); jesus(lerp(300, 246, k), lerp(206, 78, k), now, 10); ground(206, '#18213d'); breath(now, q, 200, 246, { w: 240, n: 22, top: 90 }); [[40, 240], [80, 254], [120, 238], [160, 256], [204, 240], [246, 256], [286, 240], [326, 254], [364, 240]].forEach(([x, y], n) => { const u = ramp(q, n * 0.07, n * 0.07 + 0.3); one(x, y, u > 0.5 ? WARM : DIM, lerp(4.8, 6.2, u), 1, now); });
    },
    rage({ s, now }) {
      const k = ramp(s, 0.4, 4); council(now, { press: k }); for (const [x, y] of [[90, 176], [140, 146], [200, 132], [260, 146], [310, 176]]) shade(x, y, 1.1 * k + 0.1, now + x, k * 0.8); for (let n = 0; n < 11; n++) { const a = Math.PI + 0.2 + n * 0.274, x = 200 + Math.cos(a) * 140, y = 206 + Math.sin(a) * 78; one(x, y, '240,120,130', 5, k, now); say(x, y, a + Math.PI, now + n, '240,120,130', k, 60, 12, 0.3); } twelve(200, 234, now, 0.6);
    },
    gamaliel({ s, now }) {
      // 座上一点大的淡紫站了出来；使徒从旁边出去了
      const k = ramp(s, 0.3, 3), q = ramp(s, 2.6, 6.4); council(now, { press: 0.3 * (1 - k) }); for (let n = 0; n < 6; n++) { const [a, c] = NEAR[n]; one(lerp(100 + a * 0.4, -110 + a * 0.4, cl(q * 1.2 - n * 0.03)), 246 + c * 0.8, n ? LAMP : ORANGE, 5.2, 1, now); } { const x = lerp(262, 246, k), y = lerp(166, 236, k); prints((t) => [lerp(266, x + 4, t), lerp(182, y + 14, t)], Math.max(0.02, k), PHAR, 1.1, 0.16); haze(x, y, 44, 30, 0.9, PHAR); for (let n = 0; n < 7; n++) say(x, y, Math.PI + 0.35 + n * 0.4, now + n, '214,186,255', ramp(s, 3, 4.6), 70, 13, 0.24); one(x, y, '214,186,255', lerp(6, 9.6, k), 1, now); }
    },
    theudas({ s, now }) {
      // 一点光自己越胀越大，身边围上四百；它一灭，全散了
      const k = ramp(s, 0.1, 2.4), q = ramp(s, 3.2, 6.8); day(0.3); far(150, 0.8); ground(156, '#1d2744'); for (let n = 0; n < 200; n++) { const a = n * 2.4, r = Math.sqrt((n + 9) / 209), d = q * (240 + (n % 9) * 44) + (1 - k) * (90 + (n % 7) * 40); const [j, h] = RND[n % 60]; light(200 + Math.cos(a) * (r * 190 + d) + (j - 0.5) * 34, 222 + Math.sin(a) * (r * 46 + d * 0.2) + (h - 0.5) * 14, 2.8, LAMP, k * (1 - 0.8 * q)); } haze(200, 218, 110 * k * (1 - q) + 1, 60 * k * (1 - q) + 1, 1, '240,170,90'); if (q < 0.25) one(200, 218, '240,170,90', lerp(5, 14, k), 1 - q * 4, now); hollow(200, 218, 11, ramp(q, 0.1, 0.3));
    },
    galilean({ s, now }) {
      // 桌上是登记户口的册子；另一伙举火把的也散了，地上剩下灭了的火把
      const k = ramp(s, 0.1, 2.6), q = ramp(s, 3.4, 6.8); sky(1); far(150, 0.8); ground(156, '#1b2340'); box(16, 206, 104, 9, '#5a4430', '214,160,104', 1, 1.4); for (const x of [26, 102]) box(x, 215, 7, 34, '#4a3626', '214,160,104', 1, 1.1); A.scroll(68, 188, 84, 32, k, 1, 2); one(68, 234, FOE, 5.6, 1, now); for (let n = 0; n < 16; n++) { const x = 180 + (n % 6) * 34 + (n % 2) * 8 + lerp(200, 0, k) + (n % 2 ? 1 : -0.4) * q * (260 + n * 16), y = 212 + (n % 4) * 15; if (n % 3 === 0 && q < 0.4) torch(x + 9, y + 10, 0.8, now, 0.1); one(x, y, '236,150,96', n === 6 ? 9 : 5, 1 - 0.75 * q, now); } if (q > 0.3) fade(ramp(q, 0.3, 0.7), () => { for (const [x, y, r] of [[196, 236, 1.3], [250, 252, -1.4], [316, 238, 1.5], [350, 256, 1.2]]) at(x, y, r, () => { box(-2.4, -18, 4.8, 36, '#6a4a30', '200,150,100', 1, 1); box(-4, -24, 8, 9, '#1a1218', '150,110,90', 1, 1); }); hollow(276, 226, 8, 1); });
    },
    ofmen({ s, now }) {
      // 人自己垒的高台：越垒越歪，塌了
      const k = ramp(s, 0, 2.6), q = ramp(s, 2.8, 5.4); day(0.4); far(150, 0.8); ground(156, '#1d2744'); for (let n = 0; n < 11; n++) { const u = ramp(k, n / 13, n / 13 + 0.14), e = n % 2 ? 1 : -1, f = cl(q * 1.4 - (10 - n) * 0.04), y0 = 236 - n * 17, x = 200 + Math.sin(n * 0.9) * n * 1.9 + e * f * (26 + n * 11), y = lerp(y0, 246 - (n % 3) * 7, f * f); if (u > 0) fade(u, () => at(x, y, e * f * (0.5 + n * 0.22), () => { const [c, d, h] = RND[n + 20], w = 36 - n * 1.3; path([[-w, 7], [-w + 4 * c, -6 - 3 * d], [-w * 0.3, -9], [w * 0.4, -7 - 3 * h], [w - 5 * d, -8], [w, 3], [w - 7 * h, 9], [-w * 0.2, 8]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.4); seg(-w * 0.4, -2, w * 0.1, 1, STONE, 0.4, 0.9); })); } for (let n = 0; n < 14; n++) { const u = ramp(q, 0.4, 1); haze(200 + (RND[n][0] - 0.5) * 220, 240 - u * 20, 40 * u + 1, 16 * u + 1, 0.7 * Math.sin(Math.PI * u), '150,150,170'); } for (const [x, y] of [[70, 244], [96, 256], [312, 256], [338, 244]]) one(200 + (x - 200) * lerp(0.8, 1.3, q), y, LAMP, 5, 1, now);
    },
    ofgod({ s, now }) {
      // 山上的亮：一拨人拿木梁去撞，山不动，亮照旧
      const k = ramp(s, 0.4, 3), end = ramp(s, 5.6, 6.8), hit = Math.max(0, Math.sin(s * 2.2)) * (1 - end), x = lerp(56, 104, hit) - end * 24; sky(1); far(170, 0.6); path([[132, 250], [150, 206], [172, 188], [186, 146], [210, 128], [232, 106], [262, 108], [288, 134], [304, 172], [334, 196], [352, 250]]); g.closePath(); fill('#38425f'); ink(STONE, 1, 1.7); for (let n = 0; n < 9; n++) seg(190 + n * 14, 168 + ((n * 23) % 60), 202 + n * 14, 162 + ((n * 23) % 60), STONE, 0.4, 1); ground(248, '#161f3a'); haze(246, 88, 190 * k + 50, 120 * k + 30, 1.2); jesus(246, 82, now, lerp(7, 11, k)); at(x, lerp(226, 246, end), 0, () => { box(-70, -6, 104, 12, '#6a4a30', '214,160,104', 1, 1.5); box(28, -8, 14, 16, '#59607c', STONE, 1, 1.2); }); for (let n = 0; n < 5; n++) one(x - 62 + n * 22 - end * 30, 246 + (n % 2) * 6 + end * 12, PHAR, 5.4, 1, now);
    },
    beaten({ s, now }) {
      // 不画打人：地上扔着用过的荆条；他们从门里出来，亮暗了一层，又亮回来
      const k = ramp(s, 0.2, 5), q = ramp(s, 4.4, 6.8); day(0.35); front(now, 300, { open: 1, glow: 0.6 }); for (let n = 0; n < 6; n++) seg(330 + n * 3, 246 + (n % 3) * 3, 376 + n * 2, 240 + (n % 4) * 4, '190,140,96', 1, 2); for (let n = 0; n < 7; n++) { const u = cl(k * 1.4 - n * 0.07); if (u <= 0) continue; const x = lerp(300, 60 + n * 28, u), y = lerp(206, 232 + (n % 2) * 14, u); haze(x, y, 30 * q + 1, 20 * q + 1, q); one(x, y, q > 0.4 ? (n === 2 ? ORANGE : LAMP) : n === 2 ? '176,112,74' : DIM, 5.8, lerp(0.7, 1, q), now); }
    },
    joy({ s, now }) {
      const k = ramp(s, 0, 6.6), P = curve([20, 206], [120, 262], [230, 206], [400, 240]); day(0.6); far(140, 0.8); ground(146, '#1f2a48'); jerusalem(40, 178, 0.44, now, { lit: 0.7 }); olive(250, 188, 0.9, now); olive(350, 184, 0.8, now); road(P, 18, 18); prints(P, k * 0.9, GOLD, 1.2, 0.05); for (let n = 7; n >= 0; n--) { const u = k * 0.92 - n * 0.065; if (u < 0) continue; const [x, y] = P(u), h = Math.abs(Math.sin(now * 3.4 + n * 0.9)) * 13; haze(x, y - 8 - h, 32, 24, 0.9); n === 0 ? peter(x, y - 6 - h, now, 7.6) : n === 1 ? john(x, y - 6 - h, now, 6) : one(x, y - 6 - h, LAMP, 5.6, 1, now); for (let m = 0; m < 3; m++) { const w = (now * 0.5 + m / 3 + n * 0.2) % 1; light(x + (m - 1) * 9, y - 16 - w * 34, 1.5, GOLD, Math.sin(Math.PI * w)); } }
    },
    houses({ s, now }) {
      // 一家一家地走进去；进过的门里都亮着
      const k = cl((s - 0.1) / 7.2), X = lerp(-20, 384, k); day(0.25); A.temple(200, 134, 0.44, now, { door: 0.6, smoke: 0.4, glow: 0.8 }); ground(134, '#1b2442'); [[30, 188, 1], [130, 184, 0.95], [236, 188, 1], [344, 184, 0.95], [-120, 190, 1.1], [-240, 194, 1.1], [470, 190, 1.05], [590, 194, 1.1]].forEach(([x, y, z], n) => { const u = n < 4 ? ramp(X, x - 6, x + 26) : ramp(k, 0.1 + n * 0.09, 0.25 + n * 0.09); haze(x, y - 14, 76 * u + 1, 50 * u + 1, u); house(x, y, z, now, { lit: Math.max(0.04, u), stair: 0 }); if (u > 0) for (const d of [-22, 0, 22]) one(x + d, y + 12 + Math.abs(d) * 0.2, d ? LAMP : WOMAN, 4.6, u, now); }); prints((t) => [lerp(-30, X, t), 242], 1, GOLD, 1.1, 0.04); peter(X, 228, now, 7.4); john(X - 20, 236, now, 5.8); one(X - 40, 230, LAMP, 5.2, 1, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
