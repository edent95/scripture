// 《使徒行传》第 10 章故事版的画面：百夫长哥尼流看见的光、约帕房顶上那一大块布、一屋子等着的人、话还没说完就落下来的圣灵。
// 光的说法照第 1 章：哥尼流 珊瑚红 CORNELIUS，他的亲友是带一点珊瑚色的淡光 KIN，陪彼得来的约帕弟兄 蓝白；天使只有光。
//
// ── feastProps(K)：第 10、11 章共用（已经并好 seaProps）──
//   sheet(x, y, k, now, { clean, beasts, top }) 从天上放下来的一大块布：平平摊开，四个角各有一根绳子往上；布上站着真的走兽、爬物、飞鸟。(x, y) 是布前沿的中间，k=1 宽 320
//   kin(pts, now, a) 哥尼流的亲友；oven(x, y, k, now) 院子里烤饼的泥炉
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { CORNELIUS, DIM, FOE, HOLY, PETER, RND, STONE, WOMAN, WOOD, scatter } from './acts-8.js';
import { SICK, seaProps } from './acts-9.js';

export const KIN = '250,196,190', SERV = '240,206,170';

export function feastProps(K) {
  const A = seaProps(K), { g, at, ell, fill, ink, path, seg } = K, { box, quad, shape, haze, one } = A;
  const sheet = (x, y, k, now, { clean = 0, beasts = 1, top = -400, a = 1 } = {}) => A.fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const w = Math.sin(now * 0.9) * 1.5; for (const [u, v] of [[-112, -74], [112, -74], [-162, -8], [162, -8]]) seg(u, v + w, u * 0.8, top, '236,226,200', 0.9, 1.4 / Math.sqrt(k));
    haze(0, -40, 230, 110, 0.35 + 0.8 * clean); const C = () => { shape([[-112, -74 + w], [0, -64 + w, 112, -74 + w], [140, -44, 162, -8 + w], [0, 20 + w, -162, -8 + w], [-140, -44, -112, -74 + w]]); g.closePath(); }; C(); fill(clean > 0.5 ? '#efe2be' : '#c9c3b4'); ink('255,250,234', 1, 1.8);
    g.save(); C(); g.clip(); for (let n = -6; n <= 6; n++) seg(n * 17, -74, n * 25, 14, '120,112,110', 0.22, 1); for (let n = 1; n < 5; n++) { shape([[-170, -74 + n * 15], [0, -66 + n * 17, 170, -74 + n * 15]]); ink('120,112,110', 0.2, 1); } g.restore();
    if (beasts) { const Z = 1, S = [[() => A.camel(-78, -40, 0.62 * Z, 1, now)], [() => A.lion(4, -44, 0.5 * Z, now)], [() => A.ox(74, -40, 0.46 * Z, 0)], [() => A.goat(-128, -14, 0.72 * Z, 1, now)], [() => A.pig(-72, -4, 0.66 * Z, 1)], [() => A.sheep(100, -6, 0.62 * Z, 0)], [() => A.snake(-34, 26, 1, now)], [() => A.lizard(48, -14, 0.8 * Z, now)]]; for (const [f] of S) f(); A.stork(-34, -52, 0.6, now); A.eagle(118, -112, 0.55, now); for (const [u, v, t] of [[-96, -100, 0], [-34, -108, 2], [24, -100, 4]]) A.bird(u + Math.sin(now * 0.5 + t) * 8, v + Math.cos(now * 0.7 + t) * 4, 0.7, now * 6 + t); }
    if (clean > 0.01) { g.globalAlpha *= 0.34 * clean; C(); fill('rgb(255,222,140)'); }
  }));
  const kin = (pts, now, a = 1) => pts.forEach(([x, y], n) => one(x, y, n % 5 === 3 ? WOMAN : KIN, 4.8, a, now));
  const oven = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, -10, 60, 40, 0.8, '244,150,70'); shape([[-24, 0], [-24, -26, -10, -34], [0, -37, 10, -34], [24, -26, 24, 0]]); g.closePath(); fill('#6a4632'); ink('240,196,140', 1, 1.5); shape([[-11, 0], [-11, -16, 0, -17], [11, -16, 11, 0]]); g.closePath(); fill('#2a1210'); for (let n = 0; n < 4; n++) A.W.flame(-6 + n * 4, 0, 10 + Math.sin(now * 7 + n) * 2, 3, now * 5 + n, '255,190,100', 0.95); ell(0, -35, 8, 2.6); fill('#1a0c0c'); ink('240,196,140', 1, 1.1); });
  /** 从北边该撒利亚到南边约帕的海岸：海在左（西） */
  const coastal = (now, { d = 0.4 } = {}) => { A.day(d); K.water(0, 9, 0.03, 66); const C = (u) => [lerp(128, 176, u) + Math.sin(u * 7) * 12, lerp(56, 300, u)], pts = []; for (let u = 0; u <= 1.01; u += 0.05) pts.push(C(u)); path([...pts, [R, 400], [R, 56]]); g.closePath(); fill('#223050'); path(pts); ink(STONE, 1, 1.8); A.tufts(110, 150, now, 40); for (const [x, y, k] of [[330, 130, 0.6], [368, 190, 0.8], [310, 236, 0.7], [470, 160, 1], [560, 230, 1.1]]) A.olive(x, y, k, now); return C; };
  /** 山羊毛织的黑帐篷：几根杆撑起来，宽宽矮矮 */
  const tent = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-40, 0], [-33.2, -9.8, -24.8, -19.7], [-12, -20.2, 0, -24], [12, -20.2, 24.8, -19.7], [33.2, -9.8, 40, 0]]); g.closePath(); fill('#3a2c30'); ink('226,196,160', 1, 1.3); quad([[-22, 0], [-20, -13], [20, -13], [22, 0]], '#ffd890'); for (const e of [-8, 8]) seg(e, 0, e, -13, WOOD, 1, 1.8); for (const e of [-1, 1]) { seg(e * 27, -17, e * 50, 0, '226,196,160', 0.8, 0.9); seg(e * 49.2, -3, e * 50.5, 2.5, WOOD, 1, 1.6); } });
  return { ...A, coastal, kin, oven, sheet, tent };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('管一百个兵的罗马军官', 'hundred', 7),
  b('常常大量周济百姓', 'alms', 6.5),
  b('大约下午三点，他在异象里', 'angel', 6.5, { come: 1 }),
  b('害怕起来', 'fear', 5.5),
  b('已经升到上帝面前', 'rise', 7),
  b('那人的房子在海边', 'where', 7),
  b('就派他们到约帕去', 'send', 6.5),
  b('那三个人还走在路上', 'three', 6.5),
  b('彼得上房顶去祷告', 'roof', 7),
  b('他觉得饿了', 'hungry', 6.5),
  b('像一大块布', 'sheet', 7.5),
  b('各样四脚的走兽', 'beasts', 7),
  b('宰了吃', 'eat', 6.5),
  b('主啊，绝对不行', 'no', 6),
  b('那声音第二次', 'clean', 7),
  b('这样一连三次', 'thrice', 7.5),
  b('彼得心里正在纳闷', 'gate', 6.5),
  b('看，有人在找你', 'spirit', 6.5),
  b('我就是你们要找的人', 'meet', 6.5),
  b('百夫长哥尼流是个义人', 'say', 6),
  b('留他们住下', 'lodge', 6.5),
  b('约帕的几个弟兄也陪着', 'go', 7),
  b('彼得进了该撒利亚', 'arrive', 7),
  b('俯伏在他脚前拜他', 'bow', 7),
  b('是不合规矩的', 'line', 6),
  b('不可把任何人看作俗的', 'over', 6.5),
  b('四天以前', 'four', 6.5),
  b('现在我们都在上帝面前', 'all', 6.5),
  b('上帝是不偏待人的', 'fair', 7),
  b('传和平的好消息', 'peace', 6.5),
  b('它从加利利起', 'galilee', 7),
  b('走遍各处，做好事', 'good', 7),
  b('挂在木头上杀了', 'tree', 6.5),
  b('第三天，上帝使他复活', 'third', 7),
  b('要审判活人和死人', 'judge', 6.5),
  b('所有的先知都为他作见证', 'witness', 7),
  b('圣灵就降在所有听道的人身上', 'fall', 7),
  b('都受过割礼', 'awe', 6.5),
  b('说起别的语言', 'speech', 6.5),
  b('谁能拦住水', 'water', 6.5),
  b('奉耶稣基督的名受洗', 'bapt', 7.5),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), angel: { come: 0, fear: 0 } };
const FAM = scatter(20, 40, 360, 218, 264, 919, 26), CO = [[52, 220], [34, 240], [70, 246], [20, 224], [88, 226], [48, 260]];

const WL = (r) => [164 + r * 11, 186 + r * 9.4, 0.72 + r * 0.055];
const sets = (K) => {
  const A = feastProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { W, altar, angel, arcade, beams, box, breath, chamber, coastal, coin, cross, crowd, curve, day, fade, far, fold, ground, hall, haze, hollow, house, jesus, john, kin, lamp, lane, loaf, mat, meal, olive, one, oven, paving, peter, prints, quad, road, rolled, rope, say, scroll, seaside, shape, sheet, sun2, town, trail, tufts, tent, village, walkers, wall, wet } = A;
  /** 斜斜横过地上的一道矮石墙，从里往外砌到 k */
  const WALL = (k) => { if (k < 0.02) return; const X = (t) => lerp(150, 262, t), Y = (t) => lerp(184, 266, t), H = (t) => lerp(15, 30, t); quad([[X(0), Y(0) - H(0)], [X(k), Y(k) - H(k)], [X(k), Y(k)], [X(0), Y(0)]], '#4a5272', STONE, 1, 1.4); quad([[X(0), Y(0) - H(0)], [X(k), Y(k) - H(k)], [X(k) + 13, Y(k) - H(k) - 2], [X(0) + 8, Y(0) - H(0) - 1]], '#7a819e', STONE, 1, 1.2); for (const h of [0.34, 0.67]) seg(X(0), Y(0) - H(0) * h, X(k), Y(k) - H(k) * h, STONE, 0.6, 0.9); for (let n = 1; n < 24; n++) { const t = n / 24, m = n % 3; if (t < k) seg(X(t), Y(t) - H(t) * m * 0.333, X(t), Y(t) - H(t) * (m + 1) * 0.333, STONE, 0.6, 0.9); } };
  const CR = (x, y, now, r = 7.6, a = 1) => one(x, y, CORNELIUS, r, a, now);
  const co = (now, dx = 0, dy = 0, a = 1) => CO.forEach(([x, y]) => one(x + dx, y + dy, LAMP, 4.8, a, now));
  const three = (x, y, now, step = 0) => [[0, 0, SERV], [-22, 8, SERV], [-10, 22, FOE]].forEach(([u, v, c], n) => { one(x + u, y + v - Math.abs(Math.sin(now * 6 + n)) * 2.4 * step, c, 5.6, 1, now); if (n === 2) A.spear(x + u + 8, y + v + 12, 40, 0.05); });
  /** 房顶近看：地面就是屋顶，矮矮一圈女儿墙，外面是海 */
  const roof = (now, d = 0.7) => { day(d); K.water(0, 6, 0.05, 150); quad([[L, 196], [R, 196], [R, 400], [L, 400]], '#3a4364', STONE, 0.9, 1.2); for (let n = 1; n < 7; n++) seg(L, 196 + n * (8 + n * 1.8), R, 196 + n * (8 + n * 1.8), STONE, 0.18, 0.8); for (let n = -14; n < 26; n++) seg(200 + n * 40, 196, 200 + n * 70, 290, STONE, 0.12, 0.8); wall(L, 178, 1240, 20, '#2f3a5a', 10); box(L, 173, 1240, 6, '#59607c', STONE, 1, 1.1); };
  return {
    hundred({ s, now }) {
      // 一百个兵排成十排；他在前面
      const k = cl(s / 5.6); day(0.45); K.water(0, 3, 0.05, 140); town(300, 160, 0.5, now, 0.6, { shrine: 1 }); paving(162, '#252c4a'); for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) { const q = ramp(k * 10, r - 0.5, r + 0.5), y = 178 + r * 5.6 + (r * r) * 0.22, x = 256 + (c - 4.5) * (15 + r * 1.5) + (1 - q) * 160; if (q > 0.02) { light(x, y, 2.2 + r * 0.14, FOE, q); if (r > 6 && c % 2 === 0) A.spear(x + 4, y + 5, 22, 0.02, q); } } CR(110, 224, now, 9); haze(110, 224, 70, 50, 0.8, CORNELIUS); W.guard(74, 256, 0.01); A.spear(140, 262, 96, 0); quad([[142, 170], [178, 170], [178, 192], [142, 192]], '#7a2f38', GOLD, 1, 1.3); for (const e of [147, 154, 161, 168, 174]) seg(e, 192, e, 198, GOLD, 1, 1.2);
    },
    alms({ s, now }) {
      lane(now, 0.5, 0.5); CR(96, 214, now, 8.6); const G = [[176, 230], [222, 246], [266, 226], [310, 250], [350, 230]]; A.purse(120, 262, 1.2, 0.8); G.forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 0.7, 2 + n * 0.7); one(x, y, n % 2 ? WOMAN : LAMP, 5.4, lerp(0.45, 1, q), now); haze(x, y, 34 * q, 22 * q, q); if (q > 0.01) { if (n % 2) loaf(lerp(120, x + 17, q), lerp(224, y + 6, q) - Math.sin(Math.PI * q) * 22, 8); else for (const e of [15, 23]) coin(lerp(120, x + e, q), lerp(224, y + 7, q) - Math.sin(Math.PI * q) * 22, 4.6); } }); for (let m = 0; m < 8; m++) { const u = (now * 0.14 + m / 8) % 1; ell(96 + Math.sin(u * 6) * 4, 202 - u * 180, 1.8, 1.8); fill(`rgba(255,236,190,${0.9 * Math.sin(Math.PI * u)})`); }
    },
    angel({ s, now, p }) {
      hall(now, { day: 0.4 }); const x = lerp(420, 292, p.come); angel(x, 150, now, p.come, 0.95); CR(lerp(120, 82, p.fear), lerp(222, 232, p.fear), now, lerp(8.4, 6, p.fear)); if (p.fear < 0.9) say(292, 150, 2.7, now, HOLY, p.come * (1 - p.fear), 130, 26, 0.3); if (p.fear > 0.02) { const X = lerp(120, 82, p.fear); for (let n = 0; n < 3; n++) ring(X, 232, 11 + n * 5 + Math.sin(now * 13 + n) * 1.2, CORNELIUS, 0.7 * p.fear * (1 - n * 0.25), 1.2); }
    },
    fear({ s, now }) {
      // 天使的光大起来；他往后退到院子边上
      const k = ramp(s, 1, 4.8), x = lerp(150, 26, k), y = lerp(216, 240, k); hall(now, { day: 0.4 }); g.fillStyle = `rgba(8,10,28,${0.45 * k})`; g.fillRect(L * 2, -500, 2500, 1300); angel(292, 150, now, 1, lerp(0.95, 1.5, k)); prints((t) => [lerp(150, 26, t), lerp(226, 250, t)], k, CORNELIUS, 1.3, 0.1); CR(x + Math.sin(now * 15) * 1.4 * k, y, now, lerp(8.4, 6, k));
    },
    rise({ s, now }) {
      // 祷告的光点、给出去的铜钱和饼，一起升上去，在高处留住
      const k = ramp(s, 0.2, 6); sky(1); far(170, 0.6); W.tileHouse(110, 226, 110, 62, 1); ground(226, '#1a2340'); CR(200, 236, now, 7.4); haze(210, 40, 190 * k + 20, 100 * k + 20, 1.2 * k); for (let n = 0; n < 26; n++) { const q = ramp(k, n * 0.022, 0.4 + n * 0.022), [a, c] = RND[n + 12], x = lerp(200 + (a - 0.5) * 50, 210 + (a - 0.5) * 220, q) + Math.sin(q * 6 + n) * 8, y = lerp(232, 24 + c * 56, q) + Math.sin(now + n) * 1.6; if (q <= 0) continue; if (n % 4 === 1) coin(x, y, 5, 0.7); else if (n % 8 === 2) loaf(x, y, 7); else light(x, y, 2, HOLY, 1); }
    },
    where({ s, now }) {
      const k = ramp(s, 0.4, 6), C = coastal(now, { d: 0.35 }); town(206, 108, 0.42, now, 1, { shrine: 1 }); const P = (t) => [C(lerp(0.2, 0.74, t))[0] + 46 + Math.sin(t * 7) * 14, C(lerp(0.2, 0.74, t))[1]]; trail(P, k, GOLD, 2, 0.03); const e = ramp(k, 0.7, 1); haze(210, 238, 110 * e + 10, 60 * e + 10, 1.1 * e); house(212, 262, 1, now, { lit: 0.3 + 0.7 * e, stair: -1 }); A.hide(290, 266, 0.62, 0); A.hide(322, 262, 0.6, 1); peter(212, 202, now, 6.6, e); W.voyage(60, 208, 0.5, now, 1); angel(80, 60, now, 0.85, 0.5);
    },
    send({ s, now }) {
      const k = ramp(s, 2.4, 6); hall(now, { day: 0.35 }); CR(120, 210, now, 8.4); say(120, 210, 0.1, now, CORNELIUS, 1 - k, 70, 14, 0.4); [[186, 218, SERV], [206, 240, SERV], [170, 246, FOE]].forEach(([x, y, c], n) => { const q = ramp(k, n * 0.08, 0.84 + n * 0.08), X = lerp(x, 330 + n * 26, q), Y = lerp(y, 236 + n * 6, q); prints((t) => [lerp(x, X, t), lerp(y, Y, t) + 6], 1, c, 0.9, 12 / Math.max(14, X - x)); one(X, Y, c, 5.8, 1, now); if (n === 2) A.spear(X + 9, Y + 12, 42, 0.05); });
    },
    three({ s, now }) {
      // 正午，太阳在头顶；路的尽头是海边的约帕
      const k = ramp(s, 0, 6.2); day(0.8); sun2(200, 34, 12); far(140, 0.8); K.water(0, 3, 0.04, 142); g.fillStyle = '#22304c'; g.fillRect(L, 172, R - L, 500); village(330, 178, 0.5, 0.4, now, 2); const P = curve([-30, 262], [120, 280], [180, 204], [310, 184]); road(P, 28, 9); tufts(186, 90, now, 60); olive(60, 206, 0.9, now); olive(440, 220, 1, now); const [x, y] = P(lerp(0.12, 0.84, k)); prints(P, lerp(0.12, 0.84, k), SERV, 1, 0.035); three(x, y - 14, now, k < 1 ? 1 : 0);
    },
    roof({ s, now }) {
      const k = cl(s / 5), P = (t) => (t < 0.3 ? [lerp(60, 98, t / 0.3), lerp(236, 206, t / 0.3)] : t < 0.75 ? [lerp(98, 168, (t - 0.3) / 0.45), lerp(206, 116, (t - 0.3) / 0.45)] : [lerp(168, 236, (t - 0.75) / 0.25), 112]); seaside(now, { day: 0.8, lit: 0.4 }); sun2(330, 34, 11); const [x, y] = P(k); prints(P, k, PETER, 1.2, 0.07); peter(x, y - 7, now, 7.4); const q = ramp(s, 4.8, 6.4); for (let m = 0; m < 9; m++) { const u = (now * 0.14 + m / 9) % 1; ell(236 + Math.sin(u * 6) * 5, 96 - u * 100, 1.8, 1.8); fill(`rgba(255,240,200,${0.95 * q * Math.sin(Math.PI * u)})`); }
    },
    hungry({ s, now }) {
      // 楼下院子里在烤饼；香气飘上来；他的光慢慢飘远了
      const k = ramp(s, 2, 5.6); seaside(now, { day: 0.7, hides: 0, lit: 0.5 }); oven(110, 250, 1.1, now); quad([[142, 258], [150, 244], [226, 244], [234, 258]], '#5a4a34', '226,190,132', 1, 1.2); for (let n = 0; n < 3; n++) loaf(166 + n * 22, 250, 9 * ramp(s, n * 0.6, 1 + n * 0.6)); one(258, 240, WOMAN, 5.4, 1, now); one(70, 246, SERV, 5.4, 1, now); for (let n = 0; n < 8; n++) { const u = (now * 0.12 + n / 8) % 1; haze(lerp(110, 228, u) + Math.sin(u * 7) * 8, lerp(210, 116, u), 13, 9, 0.6 * Math.sin(Math.PI * u), '255,214,160'); } haze(244, 84, 100 * k, 60 * k, k, HOLY); peter(244, lerp(110, 84, k), now, lerp(7.4, 6.4, k), lerp(1, 0.75, k)); if (k > 0) for (let n = 0; n < 3; n++) ring(244, lerp(110, 84, k), 12 + n * 7 + Math.sin(now + n) * 1.5, HOLY, 0.5 * k * (1 - n * 0.28), 1);
    },
    sheet({ s, now }) {
      // 天从中间开了，一块布平平地放下来
      const o = ramp(s, 0, 2), k = ramp(s, 1.4, 6.8); seaside(now, { day: 0.6, lit: 0.4 }); haze(200, -30, 420 * o, 130 * o, 1.3 * o, HOLY); haze(200, -40, 260 * o, 110 * o, 1.2 * o, '255,250,232'); if (k > 0) sheet(214, lerp(-60, 86, k), 0.76, now, { beasts: k > 0.3 ? 1 : 0, top: -500 }); peter(186, 110, now, 7.4); 
    },
    beasts({ s, now }) {
      const k = ramp(s, 0.2, 4.6), z = lerp(0.82, 1.22, k); roof(now, 0.5); haze(200, 40, 260, 120, 0.8, HOLY); sheet(200, lerp(180, 226, k), z, now, { beasts: 1 }); peter(200, 262, now, 7);
    },
    eat({ s, now }) {
      const k = ramp(s, 0.4, 3); roof(now, 0.45); haze(260, 20, 260, 120, 1, HOLY); sheet(262, 206, 0.84, now); for (let n = 0; n < 5; n++) { const q = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(230, -60, 60 + q * 270, 1.75, 2.45); ink('255,250,232', 0.95 * k * Math.sin(Math.PI * q), 1.8); } peter(74, 232, now, 8); haze(74, 232, 60 * k, 40 * k, k); at(118, 262, -0.12, () => fade(k, () => { quad([[0, -3], [26, -4], [35, 0], [26, 4], [0, 3]], '#8a94b4', LAMP, 1, 1.2); box(-14, -3, 14, 6, '#6a4a30', WOOD, 1, 1); }));
    },
    no({ s, now }) {
      // 他往后退；布上的东西在他眼里分成两边：可以吃的，不可以吃的
      const k = ramp(s, 1, 5.4); roof(now, 0.35); haze(262, 20, 240, 100, 0.7, HOLY); sheet(262, 206, 0.84, now); const x = lerp(118, 14, k); peter(x, 236, now, 7.6); prints((t) => [lerp(118, 14, t), 244], k, PETER, 1.3, 0.16); for (let n = 0; n < 7; n++) { const q = (now * 0.24 + n / 7) % 1; ell(lerp(x + 12, 128, q), 232 - q * 22, 1.8, 1.8); fill(`rgba(${PETER},${Math.sin(Math.PI * q)})`); } for (let n = 0; n < 9; n++) if (n / 9 < k) seg(118 - n * 1.5, 204 + n * 9, 117.2 - n * 1.5, 209 + n * 9, FOE, 0.95, 2.6);
    },
    clean({ s, now }) {
      const k = ramp(s, 0.8, 4.8); roof(now, 0.4); haze(220, 10, 330, 150, 0.8 + 0.6 * k, HOLY); for (let n = 0; n < 40; n++) { const [a, c] = RND[n + 60], u = (now * 0.2 + c) % 1; ell(90 + a * 280, lerp(-20, 190, u), 1.7, 3); fill(`rgba(255,240,196,${0.95 * k * Math.sin(Math.PI * u)})`); } sheet(232, 212, 0.98, now, { clean: k }); peter(lerp(34, 44, k), 240, now, 7.6);
    },
    thrice({ s, now }) {
      // 放下来、收上去，三回；最后一回收回天上不见了
      const k = cl(s / 6.8), c = k * 3, u = c % 1, y = k >= 1 ? -90 : lerp(-90, 90, Math.sin(Math.PI * u) ** 0.8); seaside(now, { day: 0.55, lit: 0.4 }); haze(214, -30, 380, 120, lerp(1.2, 0.4, k), HOLY); sheet(214, y, 0.72, now, { clean: 0.6, top: -500 }); peter(186, 110, now, 7.4); for (let n = 0; n < 3; n++) if (c > n + 0.75) ell(236 + n * 15, 110, 3.6, 3.6), fill('rgb(255,232,176)'), haze(236 + n * 15, 110, 14, 12, 0.8);
    },
    gate({ s, now }) {
      const k = ramp(s, 0.2, 3.4); seaside(now, { day: 0.55, lit: 0.6 }); peter(262, 110, now, 7); for (let n = 0; n < 3; n++) { const t = now * 0.8 + n * 2.1; ell(262 + Math.cos(t) * 20, 104 + Math.sin(t) * 6, 1.8, 1.8); fill(`rgba(${PETER},0.8)`); } const x = lerp(20, 212, k); prints((t) => [lerp(-10, 212, t), 246], k, SERV, 1, 0.06); three(x, 222, now, k < 1 ? 1 : 0); if (k > 0.9) say(x + 6, 220, -0.7, now, SERV, 1, 60, 12, 0.5);
    },
    spirit({ s, now }) {
      const k = ramp(s, 0.4, 3.4), q = ramp(s, 3, 6); seaside(now, { day: 0.45, lit: 0.6 }); breath(now, k, 262, 96, { w: 90, top: -90, n: 12 }); peter(262, 110, now, lerp(7, 8.4, k)); three(212, 222, now); const P = curve([252, 114], [130, 100], [70, 200], [196, 220]); trail(P, q, GOLD, 2, 0.045);
    },
    meet({ s, now }) {
      const k = cl(s / 4.8), P = (t) => (t < 0.25 ? [lerp(262, 168, t / 0.25), 110] : t < 0.75 ? [lerp(168, 96, (t - 0.25) / 0.5), lerp(114, 206, (t - 0.25) / 0.5)] : [lerp(96, 168, (t - 0.75) / 0.25), lerp(206, 230, (t - 0.75) / 0.25)]); seaside(now, { day: 0.5, lit: 0.6 }); prints(P, k, PETER, 1.1, 0.05); const [x, y] = P(k); peter(x, y - 5, now, 7.8); three(230, 222, now); if (k > 0.98) { say(168, 225, 0, now, PETER, 1, 36, 12, 0.4); haze(200, 226, 90, 44, 0.8); }
    },
    say({ s, now }) {
      const k = ramp(s, 0.6, 3.6); arcadeFront(); peter(92, 222, now, 8); three(270, 214, now); say(250, 214, Math.PI, now, SERV, 1, 120, 14, 0.3); fade(k, () => { haze(262, 92, 130, 74, 1); angel(306, 84, now, 1, 0.6); CR(228, 104, now, 6.4); for (const [x, y] of [[190, 112], [172, 104], [206, 120]]) one(x, y, LAMP, 3.8, 1, now); }); for (let n = 0; n < 6; n++) { const u = (now * 0.22 + n / 6) % 1; ell(lerp(262, 250, u), lerp(204, 128, u), 1.7, 1.7); fill(`rgba(${SERV},${k * Math.sin(Math.PI * u)})`); }
      function arcadeFront() { day(0.4); K.water(0, 4, 0.05, 146); wall(L, 128, 1240, 58, '#26345a', 12); box(L, 122, 1240, 7, '#59607c', STONE, 1, 1.2); box(140, 134, 34, 52, '#0a1022', GOLD, 1, 1.3); box(142, 136, 30, 50, 'rgba(246,206,128,0.7)'); paving(186, '#2a3048'); }
    },
    lodge({ s, now }) {
      const k = ramp(s, 1.6, 6); chamber(now, { open: 0.1, lit: 1 }); [[60, 260], [340, 260]].forEach(([x, y]) => mat(x, y, 44)); mat(200, 262, 72); meal(200, 240, 1.3); peter(200, 206, now, 8); one(268, 208, '214,190,160', 6, 1, now); [[350, 206, 118, 226, SERV], [360, 214, 142, 252, SERV], [370, 224, 286, 236, FOE]].forEach(([x0, y0, x, y, c], n) => { const q = ramp(k, n * 0.16, 0.6 + n * 0.16); one(lerp(x0, x, q), lerp(y0, y, q), c, 6, 1, now); haze(x, y, 34 * q, 22 * q, q); }); A.spear(364, 196, 74, 0.08);
    },
    go({ s, now }) {
      const k = ramp(s, 0, 6.6); day(0.7); K.water(0, 5, 0.05, 140); A.sun2(70, 118, 10); shape([[L, 206], [80, 200, 170, 190], [300, 176, R, 172], [R, 700], [L, 700]]); g.closePath(); fill('#22304c'); ink(STONE, 0.7, 1.2); const P = (t) => [lerp(-60, 460, t), 244 - t * 34 + Math.sin(t * 7) * 6]; road(P, 26, 18); tufts(210, 60, now, 50); for (const [x, y, q] of [[330, 192, 0.7], [372, 276, 1], [540, 200, 1]]) olive(x, y, q, now); W.voyage(190, 168, 0.4, now, 1); const t = lerp(0.24, 0.72, k); prints(P, t, PETER, 1.1, 0.03, 0.12); walkers(P, t, [[0, -8, SERV, 5.4], [0.035, -2, SERV, 5.4], [0.07, -9, PETER, 7.4], [0.12, -2, LAMP, 5], [0.145, -10, LAMP, 5], [0.17, -3, LAMP, 5], [0.195, -10, LAMP, 5], [0.22, -3, LAMP, 5], [0.245, -9, LAMP, 5]], now);
    },
    arrive({ s, now }) {
      // 进城：港口的石堤、柱廊；哥尼流家里已经坐满了人
      const k = ramp(s, 0.2, 6); day(0.45); K.water(0, 3, 0.05, 132); town(66, 160, 0.4, now, 0.7, { shrine: 1 }); paving(162, '#242c4a'); box(196, 72, 236, 134, '#2b2440', '240,196,140', 1, 1.6); quad([[182, 74], [206, 54], [422, 54], [446, 74]], '#5e382c', '240,196,140', 1, 1.5); for (let n = 1; n < 18; n++) seg(206 + n * 12, 54, 182 + n * 14.6, 74, '240,196,140', 0.5, 0.9); for (const x of [212, 268, 324, 380]) { box(x - 5, 84, 10, 120, '#6a5a62', '255,232,206', 1, 1.1); } haze(312, 160, 130, 60, 0.9, '255,214,160'); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 51]; one(228 + (n % 8) * 22 + a * 8, 150 + Math.floor(n / 8) * 24 + c * 10, n % 5 === 3 ? WOMAN : KIN, 4.6, ramp(s, n * 0.12, 1 + n * 0.12), now); } CR(232, 214, now, 8); const P = (t) => [lerp(-40, 172, t), 252 - t * 24]; prints(P, k, PETER, 1.2, 0.07); walkers(P, k, [[0, -6, PETER, 7.6], [0.14, 2, LAMP, 5], [0.2, -8, LAMP, 5], [0.27, 2, LAMP, 5], [0.34, -8, LAMP, 5]], now);
    },
    bow({ s, now }) {
      const k = ramp(s, 0.4, 3), q = ramp(s, 4.2, 6.4); hall(now, { day: 0.35, water: 0 }); peter(164, 206, now, 8.4); co(now, -8, 0); const y = lerp(lerp(206, 252, k), 206, q); CR(lerp(262, 206, k), y, now, lerp(8.4, 6, k * (1 - q)) + 0.4 * q); haze(185, 206, 80 * q, 44 * q, q); if (q > 0.01 && q < 1) for (let n = 0; n < 4; n++) { ell(206, y + 14 + n * 9, 1.6, 1.6); fill(`rgba(${CORNELIUS},${0.8 - n * 0.18})`); } kin([[280, 220], [312, 214], [336, 232], [300, 244], [356, 214], [330, 256], [368, 246]], now);
    },
    line({ s, now }) {
      // 门槛：一边犹太人，一边外族人，中间一道矮墙
      const k = ramp(s, 0.2, 3.4); hall(now, { day: 0.25, water: 0 }); g.fillStyle = 'rgba(10,14,34,0.35)'; g.fillRect(L * 2, 168, 2500, 400); WALL(k); peter(140, 214, now, 7.8); co(now, 0, 2); CR(262, 214, now, 7.8); kin([[292, 224], [322, 214], [342, 236], [302, 248], [362, 218], [330, 256], [374, 246]], now);
    },
    over({ s, now }) {
      // 那道矮墙一块块散开，两边的人走到一处
      const k = ramp(s, 0.2, 2.8), q = ramp(s, 2, 5.6); hall(now, { day: 0.4, water: 0 }); haze(200, 214, 190 * q, 80 * q, q); for (let r = 0; r < 9; r++) { const [a, c] = RND[r + 24], [x, y0] = WL(r), y = y0 - 10; fade(1 - ramp(q, 0.4, 0.9), () => at(lerp(x, 120 + a * 170, k), lerp(y, 252 + c * 14, k), a * 3 * k, () => box(-7, -6, 14, 13, '#59607c', STONE, 1, 1.3))); } peter(lerp(140, 214, q), 208, now, 8.4); CR(lerp(262, 248, q), 212, now, 7.6); CO.forEach(([x, y], n) => one(lerp(x, [110, 162, 290, 132, 330, 184][n], q), lerp(y, [226, 250, 234, 248, 256, 228][n], q), LAMP, 4.8, 1, now)); [[292, 224], [322, 214], [342, 236], [302, 248], [362, 218], [330, 256], [374, 246]].forEach(([x, y], n) => one(lerp(x, [272, 140, 312, 212, 350, 246, 88][n], q), lerp(y, [230, 226, 220, 258, 232, 244, 240][n], q), n % 5 === 3 ? WOMAN : KIN, 4.8, 1, now));
    },
    four({ s, now }) {
      // 四个太阳排开，往回数到四天前的那个下午
      const k = ramp(s, 0.2, 3), q = ramp(s, 2.8, 5.4); sky(1); far(168, 0.6); ground(200, '#1a2340'); for (let n = 0; n < 4; n++) { const u = ramp(k, n * 0.2, 0.4 + n * 0.2), x = 330 - n * 70; haze(x, 54, 40 * u, 34 * u, 0.9 * u * (n === 3 ? 1 : 0.5)); ell(x, 54, 9 * u, 9 * u); fill(n === 3 ? '#ffe09a' : '#a98c5c'); if (n && u > 0.4) for (let m = 1; m < 5; m++) { ell(x + 70 - m * 14, 54, 1.4, 1.4); fill(`rgba(${GOLD},${0.8 * u})`); } } fade(q, () => { haze(120, 140, 120, 70, 1); trail((t) => [120, lerp(70, 118, t)], 1, GOLD, 1.5, 0.12, 0.7); angel(146, 136, now, 1, 0.66); CR(82, 156, now, 6.4); }); CR(230, 226, now, 8.6); peter(308, 226, now, 7.4); for (let n = 0; n < 6; n++) { const u = (now * 0.22 + n / 6) % 1; ell(lerp(224, 140, u), lerp(216, 166, u), 1.7, 1.7); fill(`rgba(${CORNELIUS},${k * Math.sin(Math.PI * u)})`); }
    },
    all({ s, now }) {
      const k = ramp(s, 0.4, 5); hall(now, { day: 0.3, water: 0 }); haze(200, 30, 260 * k + 20, 130 * k + 20, 1.1 * k, HOLY); peter(200, 196, now, 8.6); CR(200, 232, now, 7.8); kin(FAM.filter(([x, y]) => Math.abs(x - 200) > 24).map(([x, y]) => [200 + (x - 200) * lerp(1.15, 0.9, k), y]), now); FAM.forEach(([x, y], n) => { if (Math.abs(x - 200) < 24) return; const u = (now * 0.2 + n * 0.31) % 1; ell(lerp(x * 0.9 + 20, 200, u), lerp(y - 8, 204, u), 1.5, 1.5); fill(`rgba(${KIN},${0.9 * k * Math.sin(Math.PI * u)})`); }); co(now, -20, 14);
    },
    fair({ s, now }) {
      // 各处不同颜色的人，落到每一个身上的光一样大
      const k = ramp(s, 0.4, 5.6); sky(1); K.dawn(0.4 * k); hills(150, L, R, 0.8); g.fillStyle = '#1a2542'; g.fillRect(L, 149, R - L, 500); W.temple(60, 172, 56, 38, 1); village(200, 172, 0.34, 0.8, now); tent(326, 172, 1); haze(200, -20, 420, 110, 1.1 * k); const Cs = ['250,196,190', LAMP, '196,232,160', '240,206,150', '196,180,255', '150,220,230', WOMAN]; for (let n = 0; n < 11; n++) { const x = n * 58 - 90, y = 218 + (n % 2) * 24, q = ramp(k, (n % 5) * 0.08, 0.6 + (n % 5) * 0.08); for (let m = 0; m < 6; m++) { const u = (now * 0.2 + m / 6 + n * 0.13) % 1; ell(x, lerp(10, y - 10, u), 1.6, 2.8); fill(`rgba(255,232,176,${0.95 * q * Math.sin(Math.PI * u)})`); } haze(x, y, 36 * q, 28 * q, q); one(x, y, Cs[n % 7], 6.2, 1, now); }
    },
    peace({ s, now }) {
      // 橄榄枝从一处长开，刀剑躺在地上
      const k = ramp(s, 0.3, 5.6); day(0.6 * k); far(150, 0.8); ground(156, '#1f2c48'); village(320, 186, 0.44, 0.4 + 0.6 * k, now); village(80, 184, 0.44, 0.4 + 0.6 * k, now, 3); haze(200, 60, 200 * k + 20, 100 * k + 20, k); jesus(200, 60, now, 8.6, k); const B = (t) => [lerp(70, 330, t), 236 - Math.sin(t * Math.PI) * 34]; const pts = []; for (let t = 0; t <= k; t += 0.03) pts.push(B(t)); if (pts.length > 1) { path(pts); ink('150,120,80', 1, 3.4); } for (let n = 1; n < 15; n++) { const t = n / 15; if (t > k) break; const [x, y] = B(t), e = n % 2 ? -1 : 1, z = ramp(k, t, t + 0.12); at(x, y, e * 0.8 + 0.1, () => { ell(e > 0 ? 9 : 9, e * 7, 12 * z, 4.4 * z, e * 0.5); fill('#3f6a52'); ink('176,220,180', 1, 1.1); }); if (n % 3 === 0) { ell(x + 3, y + 9, 3.6 * z, 4.6 * z); fill('#5a6a3a'); ink('214,230,160', 1, 1); } } A.sword(120, 266, 0.1, 0.8, lerp(1, 0.5, k)); A.sword(282, 268, Math.PI - 0.1, 0.8, lerp(1, 0.5, k));
    },
    galilee({ s, now }) {
      // 从北边的湖起，一路往南，走到全犹太
      const t = ramp(s, 0.2, 6.8); day(0.5); far(108, 0.8); ground(114, '#1d2946'); shape([[90, 128], [170, 116, 250, 124], [300, 138, 262, 156], [180, 172, 110, 156], [70, 144, 90, 128]]); g.closePath(); fill('#24457a'); ink('150,196,255', 1, 1.4); A.boat(170, 146, 0.42, now); K.palm(290, 158, 26, 0.8); { const pts = []; for (let q = 0; q <= 1.01; q += 0.06) pts.push([lerp(258, 330, q) + Math.sin(q * 11) * 8, lerp(154, 300, q)]); path(pts); ink('96,150,214', 0.95, 4); } one(284, 164, '244,156,88', 5.4, 1, now); const P = (u) => [lerp(200, 150, u) + Math.sin(u * 8) * 66, lerp(168, 266, u)]; const V = [[262, 194, 0.26, 0.2], [104, 216, 0.3, 0.52], [240, 246, 0.32, 0.8]]; V.forEach(([x, y, k, u], n) => { const q = ramp(t, u - 0.05, u + 0.08); haze(x, y - 10, 60 * q, 34 * q, q); village(x, y, k, 0.05 + 0.95 * q, now, n); }); prints(P, t, GOLD, 1.3, 0.028); const [x, y] = P(t); jesus(x, y - 6, now, 6.6); A.jerusalem(70, 272, 0.24, now);
    },
    good({ s, now }) {
      const k = ramp(s, 0.2, 6.6), X = lerp(20, 372, k); day(0.5); far(130, 0.8); ground(136, '#1d2946'); for (const [x, z] of [[-60, 1], [90, 0.95], [230, 1], [350, 0.95], [480, 1]]) house(x, 184, z, now, { lit: 0.5 }); paving(186, '#232b49'); jesus(X, 208, now, 8); prints((t) => [lerp(20, 372, t), 218], k, GOLD, 1.3, 0.04); [[70, 246, 0], [140, 252, 1], [206, 244, 2], [276, 254, 1], [334, 246, 0]].forEach(([x, y, m], n) => { const q = ramp(X, x - 24, x + 24); if (m === 1) A.pallet(x + 16, y + 14, 0.36); if (m === 2 || n === 4) fade(1 - ramp(q, 0.4, 1), () => haze(x + q * 20, y - 6 - q * 34, 40, 26, 1.3, '74,66,110')); haze(x, y, 44 * q, 28 * q, q); one(x, y - (m === 1 ? 6 : 0), q > 0.5 ? '255,236,190' : SICK, 5.8, lerp(0.6, 1, q), now); });
    },
    tree({ s, now }) {
      const k = ramp(s, 1, 5); day(0.35 * (1 - k)); far(180, 0.7); shape([[L, 262], [70, 256, 120, 214], [200, 176, 280, 214], [330, 256, R, 262], [R, 700], [L, 700]]); g.closePath(); fill('#1c2543'); ink(STONE, 0.8, 1.2); A.jerusalem(48, 226, 0.3, now, { lit: 0.4 }); cross(200, 196, 134); one(250, 218, GOLD, 8, 1 - k, now); hollow(250, 218, 8, k); [[112, 250], [88, 262], [136, 264]].forEach(([x, y], n) => (n ? one(x, y, LAMP, 5, 1, now) : peter(x, y, now, 6.4)));
    },
    third({ s, now }) {
      // 天亮了；他回到他们中间，一同吃、一同喝
      const k = ramp(s, 0.2, 3), q = ramp(s, 2.6, 6); day(0.7 * k); far(150, 0.8); A.lake(152, 186, now); A.boat(330, 176, 0.5, now); ground(188, '#212b48', 1); shape([[-20, 206], [0, 158, 44, 154], [92, 158, 100, 206]]); g.closePath(); fill('#39435f'); ink(STONE, 1, 1.4); box(24, 172, 26, 34, '#ffe6b0', GOLD, 1, 1.3); ell(74, 192, 15, 15); fill('#59607c'); ink(STONE, 1, 1.4); const x = lerp(38, 214, k); haze(x, 204, 110, 60, 1); W.fire(214, 246, 0.9, now, 1); for (const e of [170, 188]) loaf(e, 250, 9 * q); A.fish(262, 248, 0.5, now); A.cup(286, 250, 0.7, 1); jesus(x, 206, now, 8.4); [[136, 226], [128, 250], [160, 268], [214, 272], [262, 270], [304, 254], [298, 226]].forEach(([u, v], n) => { const w = ramp(q, n * 0.06, 0.6 + n * 0.06); n === 0 ? peter(lerp(u - 40, u, w), v, now, 6.6) : one(200 + (u - 200) * lerp(1.4, 1, w), v, LAMP, 5, 1, now); });
    },
    judge({ s, now }) {
      // 座位高处一片光；两边一边是亮着的，一边是灭了的圈，都朝着它
      const k = ramp(s, 0.4, 5); sky(1); ground(212, '#161f3a'); haze(200, 70, 260, 130, 1.2 * k); for (let n = 0; n < 4; n++) box(130 + n * 14, 196 - n * 10, 140 - n * 28, 10.4, n % 2 ? '#39425f' : '#434c6a', STONE, 0.95, 1.1); box(166, 138, 68, 22, '#59607c', '255,232,176', 1, 1.5); box(160, 132, 80, 7, '#6c7390', '255,232,176', 1, 1.3); jesus(200, lerp(-20, 62, ramp(s, 0.2, 5)), now, 10, ramp(s, 0.2, 2)); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 77], r = n % 3, y = 222 + r * 17, d = 62 + Math.floor(n / 3) * 34 + a * 12; const u = d + 110 * (1 - k); one(200 - u, y, LAMP, 5, 1, now); hollow(200 + u, y, 5.4, 1); haze(200 + u, y, 20 * k, 14 * k, 0.8 * k); void c; }
    },
    witness({ s, now }) {
      // 从很早以前起，一位位先知，手边一卷书，都指向同一点光；听的人身上那层灰雾散开
      const k = ramp(s, 0.2, 4.4), q = ramp(s, 3.6, 6.4); sky(1); far(150, 0.6); ground(156, '#18213e'); haze(334, 74, 150 * k + 20, 100 * k + 20, k); jesus(334, 74, now, 9); for (let n = 0; n < 7; n++) { const u = ramp(k, n * 0.1, 0.36 + n * 0.1), x = 26 + n * 42, y = 184 - n * 11; one(x, y, '240,222,170', lerp(4, 6, n / 6), u, now); fade(u, () => rolled(x + 4, y + 16, 0.6 + n * 0.04, -0.1)); if (u > 0) trail((t) => [lerp(x + 8, 322, t), lerp(y - 6, 80, t)], u, GOLD, 1.2, 0.05, 0.55); } [[90, 246], [190, 250], [290, 246]].forEach(([x, y], n) => { one(x, y - 14, n === 1 ? CORNELIUS : KIN, 6.4, lerp(0.5, 1, q), now); haze(x, y - 14, 50 * q, 34 * q, q); haze(x - 4 + q * 30, y - 12 - q * 26, 46, 26, 1.6 * (1 - q), '70,64,104'); haze(x + 8, y - 6, 34, 20, 1.4 * (1 - q), '60,56,92'); });
    },
    fall({ s, now }) {
      const k = ramp(s, 0.4, 3.6); hall(now, { day: 0.25, water: 0 }); for (const [x, w] of [[200, 200], [60, 150], [340, 150]]) breath(now + x, k, x, 224, { w, n: 14, top: -110 }); peter(200, 196, now, 8.4); say(200, 196, 1.5, now, PETER, 1 - k * 0.5, 40, 14, 1); FAM.filter(([x]) => Math.abs(x - 200) > 20).forEach(([x, y], n) => { const q = ramp(s, 1.4 + (n % 6) * 0.35, 3 + (n % 6) * 0.35); haze(x, y, 34 * q, 24 * q, q, HOLY); one(x, y, KIN, lerp(4.4, 6, q), lerp(0.7, 1, q), now); }); CR(200, 240, now, lerp(7, 9, k));
    },
    awe({ s, now }) {
      // 同来的几个退在一边看：风和光也浇在那边的人身上，和当初一样多
      const k = ramp(s, 0.2, 4); hall(now, { day: 0.25, water: 0 }); breath(now, 1, 282, 226, { w: 190, n: 22 }); kin([[232, 222], [262, 244], [286, 220], [312, 250], [336, 224], [360, 246], [254, 262], [300, 264]], now); CR(282, 236, now, 8.6); haze(290, 236, 150, 60, 1, HOLY); CO.forEach(([x, y], n) => { const X = x + 30 - 26 * k; one(X, y, LAMP, 5, 1, now); for (let m = 0; m < 2; m++) { const u = (now * 0.3 + m / 2 + n * 0.2) % 1; ring(X, y, 8 + u * 12, LAMP, 0.7 * (1 - u) * k, 1.1); } }); peter(180, 206, now, 7.8); seg(150, 214, 150, 214, LAMP, 0, 1);
    },
    speech({ s, now }) {
      const k = ramp(s, 1.2, 5.4); hall(now, { day: 0.35, water: 0 }); haze(210, 226, 210, 80, 0.9, HOLY); const Cs = ['250,206,150', '180,232,200', '196,190,255', '255,170,190', '150,214,250']; [[96, 226], [136, 250], [176, 222], [222, 252], [262, 224], [304, 250], [346, 226]].forEach(([x, y], n) => { one(x, y, n === 3 ? CORNELIUS : n % 3 === 1 ? WOMAN : KIN, n === 3 ? 8 : 6, 1, now); const c = Cs[n % 5]; for (let m = 0; m < 8; m++) { const u = (now * 0.16 + m / 8 + n * 0.17) % 1; const q = u * (n % 2 ? 1 : -1); light(x + q * 34 + Math.sin(u * 5 + n) * 7, y - 12 - u * 150, 2.2, c, k * Math.sin(Math.PI * u)); } }); peter(34, 214, now, 7.4);
    },
    water({ s, now }) {
      // 水就在那里：当中那方池子，没有东西拦着
      const k = ramp(s, 0.4, 4); hall(now, { day: 0.5, water: 1 }); haze(200, 200, 130 * k, 50 * k, 0.9 * k, '150,196,255'); for (let n = 0; n < 5; n++) { const u = (now * 0.26 + n / 5) % 1; ell(200, 200, 8 + u * 58, 2 + u * 12); ink(LAMP, 0.8 * (1 - u), 1.2); } peter(96, 214, now, 8.4); say(96, 214, -0.15, now, PETER, 1, 70, 14, 0.4); const X = lerp(170, -30, k); CR(290 + X * 0.3, 224, now, 7.6); [[316, 238], [340, 222], [300, 250], [356, 246], [328, 258]].forEach(([x, y], n) => one(x + X * 0.4, y, n % 3 === 1 ? WOMAN : KIN, 5, 1, now)); co(now, -16, 14);
    },
    bapt({ s, now }) {
      day(0.55); far(130, 0.7); A.colonnade(L, R, 168, 60, 38, 0.9); g.fillStyle = '#2a2f4c'; g.fillRect(L * 2, 166, 2500, 500); seg(L, 166, R, 166, STONE, 0.8, 1.2); const Q = [[96, 184], [304, 184], [344, 262], [56, 262]]; quad([[84, 176], [316, 176], [360, 272], [40, 272]], '#59607c', STONE, 1, 1.6); quad(Q, '#24457a', STONE, 1, 1.4); g.save(); path(Q); g.closePath(); g.clip(); A.pool(190, now, '#24457a', 0.5); g.restore(); for (let n = 0; n < 8; n++) { const t = cl((s + 0.8 - n * 0.5) / 3), x = lerp(384, 16, t) + (t >= 1 ? n * 0 : 0), y = 218 + (n % 3) * 12, w = ramp(t, 0.45, 0.6), e = ramp(s, 5.2, 6.8), X = lerp(x, [22, 48, 14, 34, -8, 60, -24, 6][n], ramp(t, 0.86, 1)), Y = lerp(y, [186, 206, 214, 238, 196, 184, 226, 252][n], ramp(t, 0.86, 1)) + e * 0; if (t <= 0) { one(376 + (n % 2) * 12, 190 + n * 9, n === 0 ? CORNELIUS : KIN, 5, 0.9, now); continue; } one(X, Y, w > 0.5 ? '255,236,200' : n === 0 ? CORNELIUS : KIN, n === 0 ? 7 : 5.6, 1, now); if (t > 0.14 && t < 0.86) wet(X, Y + 5, now + n, 0.9, LAMP); if (w > 0.5) haze(X, Y, 28, 20, 0.8); } peter(200, 174, now, 7);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
