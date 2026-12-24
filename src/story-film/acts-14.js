// 《使徒行传》第 14 章故事版的画面：以哥念分成两派、路司得的公牛和花环、散在光旁边的石头、走回去的路、开着的门。
// 光的说法照第 1 章。生来瘸腿的人 浅灰绿 SICK，站起来以后是暖绿 WELL；说外族话的人 青绿 GREEK，吕高尼人 土黄 LYCA。
// 石头只散在光的旁边，不堆在光上；锁链、绳子都不碰光。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { BARNABAS, FOE, HOLY, PAUL, RND, STONE, WOMAN, WOOD, scatter } from './acts-8.js';
import { SICK } from './acts-9.js';
import { GREEK, WARM } from './acts-11.js';
import { SP, journeyProps } from './acts-13.js';

export const LYCA = '232,200,140', WELL = '200,255,206';

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('一大群犹太人和希腊人都信了', 'believe', 6.5),
  b('心怀恶意', 'poison', 6.5),
  b('住了很长时间', 'long', 7),
  b('主让神迹奇事', 'signs', 7),
  b('分成了两派', 'split', 6.5),
  b('要凌辱两人，用石头打他们', 'riot', 6),
  b('两人知道了，就逃走了', 'flee', 6.5),
  b('路司得和特庇', 'lycaonia', 7),
  b('从来没有走过路', 'lame', 6.5),
  b('起来，两脚站直', 'up', 6),
  b('那人跳起来', 'leap', 6.5),
  b('神明变成人的样子', 'gods', 6.5),
  b('他们称巴拿巴为宙斯', 'zeus', 7),
  b('把公牛和花环带到门口', 'bulls', 7),
  b('撕开自己的衣服', 'tear', 6.5),
  b('和你们性情一样', 'same', 6.5),
  b('创造了天、地、海', 'maker', 7.5),
  b('各走各的路', 'ways', 6.5),
  b('从天上降雨', 'rain', 7.5),
  b('才勉强拦住群众', 'held', 6.5),
  b('从彼西底的安提阿和以哥念来了', 'come', 6.5),
  b('就用石头打保罗', 'stones', 7),
  b('他站起来，进城去了', 'rise', 7),
  b('同巴拿巴往特庇去', 'next', 6.5),
  b('然后往回走', 'back', 7),
  b('经过许多患难', 'through', 7.5),
  b('选立了长老', 'elders', 7),
  b('从那里坐船回叙利亚', 'sail', 7),
  b('现在工作已经完成了', 'done', 7.5),
  b('为外族人开了信的门', 'door', 7.5),
  b('住了不短的时间', 'stay', 6.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const FOLK = scatter(26, 30, 370, 212, 270, 1409, 22), WIDE = scatter(70, L, R, 208, 280, 1423, 18), JEWS = [[40, 214], [70, 236], [36, 254], [98, 214], [104, 254], [130, 234]], DEV = [[364, 214], [332, 236], [366, 254], [304, 214], [298, 254], [272, 234]];

const sets = (K) => {
  const A = journeyProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { W, arcade, chamber, curve, day, fade, far, ground, haze, hilltown, lane, loaf, mat, one, paul, paving, peaks, place, prints, quad, road, sandals, say, shape, southMap, sun2, synagogue, town, trail, tufts, wall } = A;
  const BA = (x, y, now, r = 7.4, a = 1) => one(x, y, BARNABAS, r, a, now);
  const dots = (now, P, c, k = 1, n = 8, v = 0.22, r = 1.8) => { for (let m = 0; m < n; m++) { const u = (now * v + m / n) % 1, [x, y] = P(u); ell(x, y, r, r); fill(`rgba(${c},${0.95 * k * Math.sin(Math.PI * u)})`); } };
  /** 有棱有角的整块石头 */
  const rough = (x, y, k, n = 0) => at(x, y, (n * 1.3) % 3, () => { const Q = Array.from({ length: 7 }, (_, m) => { const a = (m / 7) * TAU, d = (8 + RND[(n * 3 + m) % 60][0] * 6) * k; return [Math.cos(a) * d, Math.sin(a) * d * 0.86]; }); path(Q); g.closePath(); fill('#5b6078'); ink('214,206,196', 0.95, 1.2); path([Q[1], [Q[1][0] * 0.2, Q[3][1] * 0.2], Q[4]]); ink('214,206,196', 0.5, 0.9); });
  /** 平放在地上的长衣：没有袖子的宽长布、领口、两道窄条、褶子；o 从领口往下裂开多少 */
  const robe = (x, y, k, f, e, stripe, o) => { for (const d of [-1, 1]) at(x + d * 22 * o, y, d * 0.16 * o, () => { g.scale(k * d, k * 0.72); const Z = [0, 4, -3, 5, -4, 4, -2, 3], T = Z.map((z, n) => [Math.max(0, 2 + z * d) * o, -40 + n * 14.6]); path([[11, -52], [34, -51], [55, -46], [57, 8], [62, 60], [34, 63], ...T.reverse()]); g.closePath(); fill(f); ink(e, 1, 1.4); path([[11, -52], [0, -40]]); ink(e, 1, 1.4); path([[17, -51], [18, 10], [21, 62]]); ink(stripe, 1, 2.6); for (const q of [28, 36]) { path([[q - 2, -36], [q - 4, 10], [q + 2, 60]]); ink('30,24,40', 0.45, 1.3); } }); };
  /** 花环：一圈叶子和小花，平放 */
  const garland = (x, y, rx, ry, rot = 0) => at(x, y, rot, () => { ell(0, 0, rx, ry); ink('110,150,90', 1, 2.6); const N = Math.round(rx * 0.9) + 6; for (let n = 0; n < N; n++) { const a = (n / N) * TAU; at(Math.cos(a) * rx, Math.sin(a) * ry, a + 0.6, () => { ell(0, 0, 4.4, 2); fill('#4e7a52'); ink('180,220,160', 0.8, 0.7); }); if (n % 3 === 0) { ell(Math.cos(a) * rx, Math.sin(a) * ry, 2.6, 2.4); fill(['#e8b0c8', '#f4e0a0', '#f2f2ff'][(n / 3) % 3 | 0]); } } });
  /** 戴花环的公牛 */
  const bull = (x, y, k, step = 0, deck = 1) => { A.ox(x, y, k, step); if (deck) garland(x + 21 * k, y - 34 * k, 8 * k, 17 * k, 0.35); };
  /** 路司得城门口：左边城门，右边城外的宙斯庙 */
  const lystra = (now, { d = 0.6, temple = 1 } = {}) => { day(d); far(126, 0.9); hills(140, L, R, 0.6); if (temple) W.temple(318, 178, 108, 72, 1); wall(L, 104, 430, 84, '#2b3554', 14); A.cityGate(60, 190, 0.96, now, { lit: 0.6 }); g.fillStyle = '#2c3049'; g.fillRect(L * 2, 186, 2500, 400); seg(L, 186, R, 186, STONE, 0.8, 1.2); for (let n = 1; n < 6; n++) seg(L, 186 + n * (7 + n * 2), R, 186 + n * (7 + n * 2), STONE, 0.12, 0.8); };
  /** 城墙外的野地 */
  const outer = (now, d = 0.4) => { day(d); far(130, 0.8); wall(L, 92, 560, 92, '#2b3554', 14); A.cityGate(70, 186, 1, now, { lit: 0.6 }); g.fillStyle = '#2e3046'; g.fillRect(L * 2, 184, 2500, 400); seg(L, 184, R, 184, STONE, 0.8, 1.2); tufts(196, 80, now, 60, '170,176,130'); };
  const SCAT = [[176, 250, 1.1], [198, 262, 0.9], [226, 266, 1.2], [262, 262, 1], [288, 250, 1.1], [300, 232, 0.8], [168, 232, 0.8], [312, 262, 0.9], [146, 262, 0.7]];
  return {
    believe({ s, now }) {
      const k = ramp(s, 0.4, 5.2); synagogue(now); paul(214, 202, now, 8.6); BA(184, 208, now, 7.4); say(214, 202, 0.4, now, GOLD, 1, 80, 14, 0.4); say(184, 208, 2.8, now + 1, GOLD, 1, 80, 14, 0.4); [...JEWS.map((p) => [...p, LAMP]), ...DEV.map((p) => [...p, GREEK])].forEach(([x, y, c], n) => { const q = ramp(k, (n % 6) * 0.12, 0.4 + (n % 6) * 0.12); haze(x, y, 36 * q, 26 * q, q); one(x, y, c, lerp(4.4, 6.6, q), lerp(0.5, 1, q), now); });
    },
    poison({ s, now }) {
      // 暗绿的烟从一边贴着地爬过来，爬到的光都变了颜色
      const k = ramp(s, 0.4, 5.4), E = lerp(20, 330, k); arcade(now, 0.2); for (const [x, y] of [[20, 214], [40, 240], [16, 262]]) one(x, y, '142,168,64', 6.4, 1, now); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 33], x = lerp(20, E, a); haze(x + Math.sin(now * 0.6 + n) * 8, 206 + c * 62, 44, 18, 0.7, '110,136,50'); } [[96, 222], [128, 250], [160, 216], [194, 244], [226, 214], [258, 254], [290, 224]].forEach(([x, y], n) => { const q = ramp(E, x - 10, x + 40); one(x, y, GREEK, 5.8, 1 - q, now); one(x, y, '142,168,64', 5.8, q, now); if (q > 0.6) dots(now + n * 0.2, (u) => [lerp(x, 344, u), lerp(y, 222, u)], '170,196,76', q, 3, 0.3); }); BA(346, 210, now, 7.4); paul(368, 232, now, 7.8);
    },
    long({ s, now }) {
      // 日头一回回从东到西，影子跟着转；每过一天，围着的人多几个
      const k = cl(s / 6.2), T0 = Math.min(3.62, k * 4), u = T0 % 1; day(0.65 * Math.sin(Math.PI * u) + 0.05); sun2(lerp(10, 390, u), 118 - Math.sin(Math.PI * u) * 86, 11); far(140, 0.8); for (const e of [-300, -190, 470, 590, 710]) W.tileHouse(e, 188, 84, 50, 0.4); W.tileHouse(110, 192, 130, 76, 0.8); W.tileHouse(300, 192, 110, 64, 0.6); paving(188, '#2a3050'); for (const [x, w] of [[110, 130], [300, 110]]) quad([[x - w / 2, 192], [x + w / 2, 192], [x + w / 2 + lerp(60, -60, u), 212], [x - w / 2 + lerp(60, -60, u), 212]], 'rgba(8,10,26,0.5)'); BA(184, 226, now, 7.6); paul(214, 230, now, 7.8); FOLK.filter(([x, y]) => Math.abs(x - 200) > 36 && y > 218).forEach(([x, y], n) => { const q = ramp(k * 22, n - 1, n + 1); one(x, y, n % 5 === 3 ? WOMAN : n % 2 ? GREEK : LAMP, 5, q, now); });
    },
    signs({ s, now }) {
      // 席子一张张空了，躺着的都起来；光是从上面来的，经过他们
      const k = cl(s / 6.2); lane(now, 0.35, 0.5); haze(200, -10, 220, 120, 1, HOLY); BA(180, 210, now, 7.8); paul(220, 210, now, 7.8); for (const x of [180, 220]) dots(now + x, (u) => [lerp(200, x, u), lerp(10, 200, u)], HOLY, 1, 9); [[54, 246], [122, 258], [278, 258], [346, 246]].forEach(([x, y], n) => { const q = ramp(k * 4, n * 0.8, n * 0.8 + 1.2); mat(x, y, 50); trail((t) => [lerp(x < 200 ? 180 : 220, x, t), lerp(214, y - 18, t)], ramp(q, 0, 0.5), GOLD, 1.5, 0.12); haze(x, y - 16, 50 * q, 36 * q, q); one(x, lerp(y - 9, y - 24, q), q > 0.5 ? WELL : SICK, lerp(5, 7.2, q), lerp(0.5, 1, q), now); });
    },
    split({ s, now }) {
      // 一座城，中间裂成两半
      const k = ramp(s, 0.4, 4.8), D = 26 * k; hilltown(now, { d: 0.35, lit: 0.6 }); const Z = [[200, 104], [208, 124], [194, 142], [210, 164], [192, 186], [206, 206], [188, 232], [206, 254], [190, 320]]; if (k > 0) { path([...Z.map(([x, y], n) => [x - D * (0.1 + n * 0.05), y]), ...Z.map(([x, y], n) => [x + D * (0.1 + n * 0.05), y]).reverse()]); g.closePath(); fill('#070b1a'); ink(STONE, k, 1.3); } WIDE.filter(([x]) => x > -60 && x < 460).forEach(([x, y], n) => { const e = n % 2 ? 1 : -1, X = lerp(x, 200 + e * (62 + Math.abs(x - 200) * 0.7), k); one(X, y, e > 0 ? WARM : '142,168,64', 5, k, now); one(X, y, GREEK, 5, 1 - k, now); }); BA(280, 214, now, 7.2); paul(306, 220, now, 7.6);
    },
    riot({ s, now }) {
      const k = ramp(s, 0.4, 4.6); arcade(now, 0.15); haze(110, 220, 190, 80, k, '200,60,50'); BA(334, 212, now, 7.2); paul(360, 228, now, 7.6); for (let n = 0; n < 20; n++) { const [a, c] = RND[n + 120], x = -40 + a * 230 + 40 * k, y = 208 + c * 62; one(x, y, n < 4 ? '196,150,255' : FOE, n < 4 ? 6.6 : 5.6, 1, now); if (n % 2) rough(x + 11, lerp(y + 14, y - 14, k), 0.62, n); }
    },
    flee({ s, now }) {
      const k = ramp(s, 0, 6), P = curve([80, 190], [130, 290], [260, 230], [400, 196]); sky(1); moon(320, 40, 0.8); far(150, 0.8); wall(L, 100, 520, 84, '#2b3554', 14); A.cityGate(66, 186, 0.96, now, { lit: 0.7 }); g.fillStyle = '#1c2440'; g.fillRect(L * 2, 184, 2500, 400); seg(L, 184, R, 184, STONE, 0.7, 1.2); road(P, 24, 12); tufts(196, 80, now, 60); prints(P, k * 0.9, PAUL, 1.2, 0.045); const [x, y] = P(0.06 + k * 0.86); BA(x + 14, y - 12, now, 6.8); paul(x - 6, y - 6, now, 7); for (const [u, v] of [[26, 216], [50, 232], [80, 220]]) { one(u, v, FOE, 5.6, ramp(s, 1.4, 2.6), now); }
    },
    lycaonia({ s, now }) {
      const k = ramp(s, 0.4, 6.4); southMap(now, { d: 0.35 }); place(SP.pant, 0.4, now, 0.15); place(SP.icon, 0.6, now, 0.18); const P1 = curve([216, 118], [200, 124], [196, 134], [208, 146]), P2 = curve([212, 148], [230, 160], [246, 160], [262, 154]); trail(P1, ramp(k, 0, 0.4), PAUL, 2, 0.12); trail(P2, ramp(k, 0.5, 0.9), PAUL, 2, 0.1); place(SP.lystra, ramp(k, 0.36, 0.5), now, 0.16); place(SP.derbe, ramp(k, 0.86, 1), now, 0.16); const [x, y] = k < 0.45 ? P1(ramp(k, 0, 0.4)) : P2(ramp(k, 0.5, 0.9)); BA(x + 7, y - 12, now, 4.6); paul(x - 5, y - 9, now, 4.6);
    },
    lame({ s, now }) {
      // 他坐在城门边；别人的脚印来来去去，他旁边那双鞋是新的，从来没沾过土
      const k = cl(s / 5.8); lystra(now, { temple: 0, d: lerp(0.9, 0, k) }); for (let n = 0; n < 5; n++) { const u = cl(k * 1.5 - n * 0.12), y = 208 + n * 12, x = n % 2 ? lerp(430, -40, u) : lerp(-40, 430, u); for (let m = 0; m < 26 * u; m++) { const q = m / 26, X = n % 2 ? lerp(430, -40, q) : lerp(-40, 430, q); if (y < 226 || Math.abs(X - 180) > 110) { ell(X, y + 6 + (m % 2 ? 4 : 0), 4, 2); fill('rgba(222,198,160,0.8)'); } } if (u < 1 && n !== 3) one(x, y - 3, n % 3 ? LYCA : WOMAN, 5.2, 0.9, now); } mat(200, 266, 60); haze(200, 236, 60, 34, 0.5, SICK); one(200, 238, SICK, 7.4, 0.75, now); sandals(104, 262, 0.7);
    },
    up({ s, now }) {
      const k = ramp(s, 0.4, 2.6), q = ramp(s, 2.4, 4.8); lystra(now, { temple: 0 }); mat(260, 262, 60); BA(84, 216, now, 7); paul(118, 222, now, 8.6); for (let n = 0; n < 5; n++) { const u = (now * 0.32 + n / 5) % 1; g.beginPath(); g.arc(118, 222, 16 + u * 130, -0.24, 0.34); ink(GOLD, 0.95 * k * (1 - u), 2.4); } haze(260, 232, 100 * q, 66 * q, q); one(260, lerp(240, 214, q), SICK, 7, 1 - q, now); one(260, lerp(240, 214, q), WELL, 8.4, q, now); if (q > 0) seg(260, 252, 260, lerp(250, 228, q), WELL, 0.6 * q, 2); [[340, 212], [366, 234], [334, 250]].forEach(([x, y]) => one(x, y, LYCA, 5, 0.9, now));
    },
    leap({ s, now }) {
      // 一跳一跳地走，地上第一次有了他的脚印
      const k = ramp(s, 0.2, 5.6), J = (t) => [lerp(260, 60, t), 236 - Math.abs(Math.sin(t * Math.PI * 5)) * lerp(46, 14, t)]; lystra(now); mat(280, 262, 60); prints((t) => [lerp(260, 60, t), 250], k, WELL, 1.8, 0.055); trail(J, k, WELL, 1.6, 0.02, 0.7); const [x, y] = J(k); haze(x, y, 70, 50, 1, WELL); one(x, y, WELL, 8.6, 1, now); paul(330, 222, now, 7.6); BA(358, 230, now, 7); [[110, 208], [150, 210], [190, 206], [230, 210], [40, 268], [120, 272], [200, 272]].forEach(([u, v], n) => { one(u, v, n % 3 === 1 ? WOMAN : LYCA, 5, 1, now); const w = (now * 0.5 + n * 0.2) % 1; ring(u, v, 7 + w * 9, LYCA, 0.6 * (1 - w) * k, 1); });
    },
    gods({ s, now }) {
      // 满场的喊声往天上去，云上好像真有几点光走下来
      const k = ramp(s, 0.6, 5); lystra(now); FOLK.forEach(([x, y], n) => { if (Math.abs(x - 200) < 34 && y < 236) return; one(x, y - Math.abs(Math.sin(now * 4 + n)) * 5, n % 5 === 3 ? WOMAN : LYCA, 5.2, 1, now); if (n % 2 === 0) dots(now + n * 0.16, (u) => [x + Math.sin(u * 5 + n) * 6, lerp(y - 10, 50, u)], LYCA, k, 4, 0.26); }); BA(184, 222, now, 7.6); paul(214, 224, now, 7.8); for (let n = 0; n < 7; n++) haze(100 + n * 34, 40 + Math.sin(n * 2) * 8, 60, 20, 0.9 * k, '214,204,190'); for (const [e, x] of [[0, 170], [1, 230]]) for (let m = 0; m < 6; m++) { const u = (now * 0.18 + m / 6 + e * 0.1) % 1; ell(lerp(x, e ? 214 : 184, u), lerp(44, 206, u), 2.4, 2.4); fill(`rgba(255,226,150,${0.95 * k * Math.sin(Math.PI * u)})`); }
    },
    zeus({ s, now }) {
      // 他们想的：一边是鹰和雷电，一边是报信的神那双带翅膀的鞋
      const k = ramp(s, 0.2, 2.8), q = ramp(s, 2.6, 5.4); sky(1); far(150, 0.6); ground(190, '#232845'); BA(110, 222, now, 9); paul(290, 222, now, 8.6); fade(k, () => { haze(110, 90, 110, 70, 1, '230,214,170'); A.eagle(110, 78, 1.25, now); path([[104, 104], [120, 122], [106, 126], [124, 152], [116, 128], [130, 124], [116, 102]]); g.closePath(); fill('#ffe08a'); ink('255,250,220', 1, 1.2); }); fade(q, () => { haze(290, 90, 100, 70, 1, '230,214,170'); sandals(290, 104, 1.5); for (const d of [-1, 1]) for (let n = 0; n < 5; n++) { path([[290 + d * 26, 112 - n * 4], [290 + d * (50 + n * 3), 100 - n * 9 - Math.sin(now * 3) * 4], [290 + d * (58 + n * 2), 84 - n * 10 - Math.sin(now * 3) * 6]]); ink('255,232,180', 0.95, 2.2); } }); [[40, 254], [80, 266], [150, 262], [200, 268], [250, 262], [330, 266], [368, 252]].forEach(([x, y], n) => { one(x, y, n % 3 === 1 ? WOMAN : LYCA, 5.2, 1, now); dots(now + n * 0.2, (u) => [lerp(x, x < 200 ? 110 : 290, u), lerp(y, 150, u)], LYCA, x < 200 ? k : q, 3); });
    },
    bulls({ s, now }) {
      const k = ramp(s, 0, 5.6), X = lerp(330, 150, k); lystra(now); W.altar(200, 212, 44, 30, now, 0); g.save(); g.translate(X + 40, 0); g.scale(-1, 1); bull(0, 246, 0.95, now * 2 * (k < 1 ? 1 : 0)); g.restore(); g.save(); g.translate(X + 128, 0); g.scale(-1, 1); bull(0, 262, 1.02, now * 2 * (k < 1 ? 1 : 0) + 1); g.restore(); one(X - 16, 226, '230,220,255', 7, 1, now); [[X + 70, 212], [X + 180, 240], [X + 200, 262], [X - 40, 262], [X - 70, 246]].forEach(([x, y], n) => one(x, y, n % 3 === 1 ? WOMAN : LYCA, 5.2, 1, now)); garland(lerp(420, 96, k), 206, 14, 5); garland(lerp(450, 60, k), 264, 14, 5);
    },
    tear({ s, now }) {
      // 一件外衣从领口往下裂成两半
      const k = ramp(s, 0.6, 3.6); sky(1); far(140, 0.6); ground(150, '#262b48'); haze(200, 200, 200, 90, 0.8 * k, '240,150,110'); robe(104, 198, 1.05, '#5f7f96', '206,230,246', '226,196,130', k); robe(296, 198, 1.05, '#a08a66', '250,232,200', '150,70,84', k); BA(170, 272, now, 7.8); paul(230, 272, now, 7.8);
    },
    same({ s, now }) {
      const k = ramp(s, 0.2, 4.2); lystra(now); W.altar(318, 206, 44, 26, now, 0); const G = FOLK.filter(([, y]) => y > 214); G.forEach(([x, y], n) => { const d = Math.hypot(x - 200, (y - 240) * 2), q = ramp(k, 0.3, 1); one(200 + (x - 200) * lerp(0.9, 1.06, q), y, n % 5 === 3 ? WOMAN : LYCA, lerp(5, 6, q), 1, now); void d; }); const X = lerp(60, 184, k); prints((t) => [lerp(60, 200, t), lerp(208, 244, t)], k, PAUL, 1.2, 0.09); BA(X, lerp(200, 236, k), now, lerp(8.6, 6, k)); paul(X + 30, lerp(204, 246, k), now, lerp(8.6, 6, k)); for (const e of [2.9, 0.2, 1.4, 4.4]) say(200, 240, e, now + e, GOLD, ramp(s, 3, 4.6), 100, 14, 0.4);
    },
    maker({ s, now }) {
      // 先是天，后是海，然后地，和里面的活物
      const a = ramp(s, 0.2, 2.2), c = ramp(s, 1.8, 3.8), e = ramp(s, 3.4, 5.4), z = ramp(s, 4.8, 7); g.fillStyle = '#05070f'; g.fillRect(L * 2, -500, 2500, 1300); fade(a, () => { sky(1); for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 20]; light(L + u * 1240, 8 + v * 110, 1 + (n % 3) * 0.6, '240,244,255', 0.6 + 0.4 * Math.sin(now * 1.6 + n)); } moon(320, 46, 1); }); fade(c, () => K.water(0, 7, 0.05, 134)); if (c > 0.02) for (let n = 0; n < 4; n++) A.fish(-60 + n * 70 + Math.sin(now * 0.6 + n) * 10, 214 + (n % 2) * 26, 0.5 * z + 0.001, now); fade(e, () => { shape([[210, 300], [220, 214, 270, 196], [320, 150, 400, 146], [520, 120, R, 150]]); g.lineTo(R, 400); g.lineTo(210, 400); g.closePath(); fill('#294238'); ink('170,214,170', 0.9, 1.4); hills(152, 380, R + 200, 0.8); }); fade(z, () => { A.olive(300, 212, 1, now); A.olive(370, 184, 0.8, now); A.olive(520, 190, 1, now); A.deer(338, 246, 0.6, now, 0); A.sheep(280, 264, 0.6, 0); A.ox(384, 264, 0.6, 0); for (const [x, y, n] of [[110, 74, 0], [150, 88, 2], [90, 98, 4]]) A.bird(x + Math.sin(now * 0.4 + n) * 12, y, 0.9, now * 5 + n); }); haze(200, -20, 360, 90, 1.1 * a);
    },
    ways({ s, now }) {
      // 从高处看：一条条路四散开去，各走各的
      const k = ramp(s, 0.2, 5.8); sky(1); K.dawn(0.2); g.fillStyle = '#202a46'; g.fillRect(L * 2, 60, 2500, 600); seg(L, 60, R, 60, STONE, 0.7, 1.2); const Cs = ['236,190,130', '150,220,206', '206,176,250', '250,176,170', '180,220,130', '150,196,255', WOMAN]; for (let n = 0; n < 7; n++) { const X = [-60, 40, 120, 210, 290, 370, 470][n], P = (t) => [lerp(200, X, t) + Math.sin(t * 9 + n * 2) * 30 * t, lerp(262, 78 + (n % 3) * 20, t) + Math.cos(t * 7 + n) * 10 * t]; road(P, 12, 5); prints(P, k, Cs[n], 1.1, 0.045); for (let m = 0; m < 3; m++) { const [x, y] = P(Math.max(0, k - m * 0.06)); one(x, y - 5, Cs[n], lerp(5.4, 3.8, k), 1, now); } }
    },
    rain({ s, now }) {
      // 雨从天上下来，地里的苗长高、变黄；屋里桌上有了饼
      const k = ramp(s, 0.2, 1.8), q = ramp(s, 1.6, 5.4), w = 1 - ramp(s, 4.4, 6), z = ramp(s, 5, 7); day(lerp(0.2, 0.75, ramp(s, 4, 6.6))); hills(126, L, R, 0.9); g.fillStyle = '#2c3430'; g.fillRect(L * 2, 125, 2500, 500); for (let n = 0; n < 9; n++) haze(-40 + n * 60, 34 + Math.sin(n * 2) * 8, 80, 26, 1.1 * k * (0.25 + 0.75 * w), '130,140,176'); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 60], u = (now * (0.8 + d * 0.3) + c) % 1, x = L + a * 1240, y = lerp(50, 262, u); seg(x, y, x - 3, y + 12, '170,206,255', 0.8 * k * w, 1.3); } if (q > 0.02) for (const [y, h] of [[156, 20], [184, 30], [216, 42]]) A.ears(L, R, y, h * q, 0.42 * (1 - q), now + y); fade(z, () => quad([[120, 274], [136, 244], [264, 244], [280, 274]], '#5a4a34', '226,190,132', 1, 1.4)); if (z > 0.02) for (let n = 0; n < 4; n++) loaf(158 + n * 28, 262 - (n % 2) * 8, 11 * ramp(z, n * 0.15, 0.5 + n * 0.15)); [[84, 262], [104, 240], [296, 240], [316, 262]].forEach(([x, y], n) => { haze(x, y, 40 * z, 28 * z, z); one(x, y, n % 2 ? WOMAN : LYCA, lerp(4.8, 7, z), lerp(0.55, 1, z), now); });
    },
    held({ s, now }) {
      // 牛牵回去了，花环搁在地上，祭坛没有点火
      const k = ramp(s, 1, 6); lystra(now); W.altar(200, 214, 46, 32, now, 0); bull(lerp(262, 384, k), 246, 0.95, now * 2 * (k < 1 ? 1 : 0), 0); bull(lerp(310, 470, k), 262, 1, now * 2 * (k < 1 ? 1 : 0) + 1, 0); garland(150, 262, 16, 6); garland(112, 272, 16, 6); BA(170, 244, now, 7.2); paul(206, 254, now, 7.4); [[40, 220], [66, 244], [96, 222], [118, 240], [30, 262], [70, 268]].forEach(([x, y], n) => one(x - 34 * k, y, n % 3 === 1 ? WOMAN : LYCA, 5, lerp(1, 0.75, k), now)); dots(now, (u) => [lerp(160, 90, u), 232 + Math.sin(u * 5) * 4], GOLD, 1 - k * 0.6, 6);
    },
    come({ s, now }) {
      const k = ramp(s, 0.2, 5.6); southMap(now, { d: 0.2 }); place(SP.pant, 0.7, now, 0.2); place(SP.icon, 0.7, now, 0.2); place(SP.lystra, lerp(1, 0.4, k), now, 0.2); const P1 = curve([134, 112], [150, 150], [180, 156], [200, 148]), P2 = curve([220, 118], [236, 126], [230, 140], [216, 146]); for (const [P, n] of [[P1, 6], [P2, 4]]) { trail(P, k, FOE, 1.8, 0.07); for (let m = 0; m < n; m++) { const [x, y] = P(Math.max(0, k - m * 0.07)); one(x, y - 5, FOE, 4.2, 1, now); } } haze(208, 142, 90 * k, 50 * k, k, '220,60,50');
    },
    stones({ s, now }) {
      // 石头落在他四周的地上；光暗下去；然后一道拖痕，一直到城墙外
      const k = cl(s / 3.2), q = ramp(s, 3.6, 6.6); outer(now, 0.25); const X = lerp(96, 232, q), Y = lerp(222, 238, q); for (const e of [-4, 4]) if (q > 0) trail((t) => [lerp(100, 232, t), lerp(222, 238, t) + e], q, '176,140,110', 1.7, 0.028, 0.9); SCAT.forEach(([x, y, z], n) => { const t = ramp(k * 9, n * 0.8, n * 0.8 + 1.4), x1 = 96 + (x - 232) * 0.9, y1 = Math.max(206, y - 14); if (t > 0) rough(lerp(n % 2 ? 10 : 210, x1, t), lerp(170, y1, t) - Math.sin(t * Math.PI) * 36, z * 0.9, n); }); for (let n = 0; n < 9; n++) one(-20 + n * 26 + (n > 4 ? 40 : 0), 262 + (n % 2) * 8, FOE, 5.4, 1 - q * 0.6, now); paul(X, Y, now, lerp(8, 6, k), lerp(1, 0.3, k));
    },
    rise({ s, now }) {
      // 门徒围过来；石头散在旁边，光又亮起来，站起来，走回城门
      const k = ramp(s, 0.2, 2), q = ramp(s, 2, 3.8), w = ramp(s, 4.2, 6.8); outer(now, lerp(0.25, 0.5, q)); SCAT.forEach(([x, y, z], n) => rough(x, y + 4, z, n)); const X = lerp(232, 78, w), Y = lerp(lerp(238, 216, q), 200, w); haze(X, Y, 100 * q, 66 * q, q); prints((t) => [lerp(232, 82, t), lerp(244, 206, t)], w, PAUL, 1.3, 0.08); [[190, 214, LAMP], [214, 204, WOMAN], [252, 204, GREEK], [278, 214, LYCA], [326, 246, LAMP], [128, 246, GREEK]].forEach(([x, y, c], n) => one(lerp(x + (x < 232 ? -120 : 120), x, k), y, c, 5.4, 1, now)); BA(lerp(300, 246, k) - 130 * w, lerp(222, 206, w), now, 7); paul(X, Y, now, lerp(6, 9.4, q), lerp(0.3, 1, q));
    },
    next({ s, now }) {
      const t = lerp(0.05, 0.9, ramp(s, 0, 6)); peaks(now, 0.7); K.dawn(0.4); g.fillStyle = '#26324c'; g.fillRect(L * 2, 176, 2500, 400); const P = curve([30, 194], [90, 280], [230, 270], [350, 200]); town(26, 190, 0.36, now, 0.6); town(356, 190, 0.32, now, lerp(0.3, 1, t), { shrine: 1 }); road(P, 14, 16); tufts(200, 70, now, 60); A.olive(200, 214, 0.8, now); prints(P, t, PAUL, 1.2, 0.045); const [x, y] = P(t); BA(x + 14, y - 11, now, 7); paul(x - 8, y - 6, now, 7.2);
    },
    back({ s, now }) {
      // 从最远的特庇掉头，一城一城走回去
      const k = ramp(s, 0.2, 6.6); southMap(now, { d: 0.45 }); const S = [SP.derbe, SP.lystra, SP.icon, SP.pant], u = k * 3, i = Math.min(2, Math.floor(u)), f = u - i; S.forEach((p, n) => place(p, n === 0 ? 1 : ramp(u, n - 0.15, n + 0.05), now, 0.18)); for (let n = 0; n < 3; n++) trail((t) => [lerp(S[n][0], S[n + 1][0], t), lerp(S[n][1], S[n + 1][1], t) - Math.sin(t * Math.PI) * 12], ramp(u, n, n + 1), GOLD, 2, 0.08); const x = lerp(S[i][0], S[i + 1][0], f), y = lerp(S[i][1], S[i + 1][1], f) - Math.sin(f * Math.PI) * 12; BA(x + 7, y - 11, now, 4.8); paul(x - 6, y - 8, now, 4.8);
    },
    through({ s, now }) {
      // 一条路：荆棘、乱石、急水，尽头是一片大光；一群光互相挨着走过去
      const k = ramp(s, 0, 7), P = curve([-30, 268], [130, 280], [170, 190], [352, 116]); sky(1); hills(112, 100, R, 0.7); g.fillStyle = '#1c2440'; g.fillRect(L * 2, 110, 2500, 500); haze(362, 84, 140 + 60 * k, 90 + 30 * k, 1.2); haze(362, 80, 80, 60, 1); A.kdoor(362, 116, 0.55, k, now); road(P, 34, 8); for (let n = 0; n < 9; n++) { const x = 30 + n * 9, y = 252 + (n % 3) * 9; path([[x - 10, y + 6], [x - 3, y - 6], [x + 6, y + 2], [x + 12, y - 9]]); ink('140,110,90', 1, 1.7); for (const e of [[-6, 0], [2, -2], [9, -4]]) seg(x + e[0], y + e[1], x + e[0] + 2, y + e[1] - 6, '200,166,130', 1, 1.1); } for (const [x, y, z] of [[138, 262, 1.1], [160, 252, 0.9], [150, 236, 0.8], [178, 240, 1.1], [132, 244, 0.7]]) rough(x, y, z, x); shape([[196, 120], [220, 160, 212, 190], [204, 230, 240, 300]]); g.lineTo(300, 300); g.quadraticCurveTo(244, 230, 248, 186); g.quadraticCurveTo(252, 150, 222, 120); g.closePath(); fill('rgba(36,69,122,0.85)'); for (let n = 0; n < 7; n++) seg(212 + n * 5 + Math.sin(now * 3 + n) * 4, 140 + n * 22, 236 + n * 6 + Math.sin(now * 3 + n) * 4, 144 + n * 22, LAMP, 0.7, 1.3); prints(P, k * 0.94, GOLD, 1.1, 0.03); [PAUL, BARNABAS, GREEK, WOMAN, LYCA, LAMP].forEach((c, n) => { const t = cl(k * 1.02 - n * 0.032), [x, y] = P(t), z = lerp(1, 0.5, t); one(x + (n % 2) * 4, y - 9 * z - (n % 2) * 6 * z, c, 6.8 * z, 1, now); });
    },
    elders({ s, now }) {
      // 三座城，三处屋子；每处众人当中亮起几盏，光从上面托住
      const k = cl(s / 6.2); peaks(now, 0.25); [[66, 206], [200, 220], [334, 206]].forEach(([x, y], n) => { const q = ramp(k * 3, n * 0.8, n * 0.8 + 1.2); haze(x, y - 70, 60 * q, 110 * q, q, HOLY); W.tileHouse(x, y, 100, 58, 0.3 + 0.7 * q); [[-38, 14], [-14, 28], [18, 30], [42, 16], [-28, 38], [28, 38]].forEach(([u, v], m) => one(x + u, y + v, m % 3 === 1 ? WOMAN : n === 1 ? GREEK : LYCA, 4.6, 0.85, now)); for (const [u, v] of [[-20, 6], [6, 16], [24, 2]]) { haze(x + u, y + v, 30 * q, 24 * q, q); one(x + u, y + v, '255,240,200', lerp(4.4, 7.4, q), lerp(0.5, 1, q), now); } dots(now + n, (u) => [x + Math.sin(u * 6) * 5, y - 66 - u * 70], '255,236,190', q, 5, 0.16); }); const X = lerp(0, 380, k); BA(X, 270, now, 6.4); paul(X + 18, 274, now, 6.6);
    },
    sail({ s, now }) {
      const k = ramp(s, 0.4, 6.4), x = lerp(140, 300, k), z = lerp(1.1, 0.72, k), y = lerp(232, 208, k); day(0.55); K.water(0, 9, 0.05, 132); shape([[L, 210], [-40, 206, 40, 176], [80, 150, 96, 132]]); g.lineTo(L, 132); g.closePath(); fill('#2a3654'); ink(STONE, 0.9, 1.4); town(20, 172, 0.42, now, 0.8); W.tileHouse(-120, 190, 90, 50, 0.5); hills(132, 300, R + 200, 0.8); W.voyage(x, y, z, now, 1); BA(x - 26 * z, y - 32 * z, now, 6.6 * z); paul(x - 8 * z, y - 30 * z, now, 6.6 * z); trail((t) => [lerp(110, x - 40 * z, t), lerp(196, y + 6, t)], 1, LAMP, 1.3, 0.09, 0.6); for (let n = 0; n < 3; n++) A.bird(x + 40 + n * 22, 90 + n * 9, 0.8, now * 5 + n);
    },
    done({ s, now }) {
      // 走过的整条路，从安提阿出去，再回到安提阿，一站站都亮着
      const k = ramp(s, 0.2, 6); southMap(now, { d: 0.3 }); const S = [SP.ant, [324, 226], SP.paphos, SP.perga, SP.pant, SP.icon, SP.lystra, SP.derbe, SP.lystra, SP.icon, SP.pant, SP.perga, SP.att, SP.ant], N = S.length - 1, u = k * N; for (let n = 0; n < N; n++) { const e = n < 7 ? 1 : -1, big = n === N - 1; trail((t) => [lerp(S[n][0], S[n + 1][0], t), lerp(S[n][1], S[n + 1][1], t) + e * Math.sin(t * Math.PI) * (big ? -46 : 6)], ramp(u, n, n + 1), n < 7 ? PAUL : GOLD, 1.8, big ? 0.03 : 0.08); } [[SP.ant, 0], [[324, 226], 1], [SP.paphos, 2], [SP.perga, 3], [SP.pant, 4], [SP.icon, 5], [SP.lystra, 6], [SP.derbe, 7], [SP.att, 12]].forEach(([p, n]) => place(p, ramp(u, n - 0.3, n + 0.1), now, n === 0 ? 0.26 : 0.14)); const e = ramp(u, N - 0.4, N); haze(396, 196, 110 * e, 70 * e, e); BA(388, 186, now, 5.4, e); paul(406, 188, now, 5.4, e);
    },
    door({ s, now }) {
      // 一扇大门慢慢开了，各种颜色的光从外面走进来
      const o = ramp(s, 0.4, 3.4), k = ramp(s, 2.4, 7); sky(1); wall(L, -60, 1240, 250, '#222c4c', 24); A.kdoor(200, 192, 1.5, o, now); ground(196, '#232b49'); haze(200, 200, 260 * o, 80 * o, o); const Cs = [GREEK, LYCA, '206,176,250', '250,176,170', '180,220,130', '150,196,255', WOMAN]; for (let n = 0; n < 16; n++) { const q = cl(k * 1.7 - n * 0.05), x1 = 50 + ((n * 0.618) % 1) * 300, y1 = 214 + (n % 4) * 13; if (q <= 0) continue; const x = lerp(200 + ((n % 3) - 1) * 14, x1, q ** 1.3), y = lerp(170, y1, q); one(x, y, Cs[n % 7], lerp(3.4, 6, q), 1, now); } [[24, 214], [40, 246], [16, 262], [376, 214], [362, 246], [386, 262]].forEach(([x, y], n) => one(x, y, n % 3 === 1 ? WOMAN : LAMP, 5, 1, now)); BA(84, 268, now, 6.8); paul(316, 268, now, 7);
    },
    stay({ s, now }) {
      const k = ramp(s, 0.4, 5.4); chamber(now, { night: k, lit: lerp(0.4, 1, k), open: 0.2 }); for (let n = 0; n < 4; n++) { seg(40 + n * 14, 72, 40 + n * 14, 118, WOOD, 1, 3); seg(38, 76 + n * 13, 86, 76 + n * 13, WOOD, 1, 2.4); } quad([[118, 256], [134, 234], [266, 234], [282, 256]], '#5a4a34', '226,190,132', 1, 1.3); for (const e of [160, 192]) loaf(e, 246, 10); A.cup(244, 250, 0.8, 0.7); haze(200, 232, 200 * k, 70 * k, k); BA(170, 214, now, 7.8); paul(214, 212, now, 7.8); [[84, 216], [70, 244], [110, 264], [290, 264], [330, 244], [312, 216], [198, 270], [40, 224], [364, 222]].forEach(([x, y], n) => { const q = ramp(k, n * 0.07, 0.35 + n * 0.07); one(lerp(x + (x < 200 ? -60 : 60), x, q), y, [LAMP, GREEK, WOMAN, LYCA][n % 4], 5.6, q, now); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
