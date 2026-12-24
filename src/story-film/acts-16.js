// 《使徒行传》第 16 章故事版的画面：提摩太、夜里的马其顿人、卖紫布的吕底亚、使女、监牢和半夜的地震。
// 光色照第 1、15 章：保罗 橙，西拉 雪青，提摩太 淡绿，「我们」 蓝白。这一章另加：吕底亚 紫粉 LYDIA，使女 杏色 GIRL，她的主人们 褐 BOSS，狱卒 红，信了以后转暖白。
// 木枷画成一块带孔的木头，放在光的旁边；棍打只画棍子和暗下去的光。
// gaolProps(A, K)：stocks 木枷、rod 一根棍子、bundle 差役扛的一捆棍子
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FOE, PAUL, RND, SILAS, STONE, TIM, WOMAN, WOOD, scatter } from './acts-1.js';
import { PLACE, WARM, roadProps } from './acts-15.js';

export const LYDIA = '222,150,226', GIRL = '246,190,150', BOSS = '190,146,104';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('名叫提摩太', 'lystra', 7),
  b('带他去行了割礼', 'cut', 7),
  b('一座城一座城地走', 'towns', 8),
  b('不许他们在亚西亚讲道', 'barred', 8.5),
  b('保罗见到一个异象', 'vision', 7),
  b('我们立刻想办法', 'quay', 7.5),
  b('直航到撒摩特喇', 'sail', 8),
  b('到河边去', 'river', 7),
  b('主就打开她的心', 'purple', 7.5),
  b('请到我家里来住', 'stay', 8),
  b('一个使女迎面遇见我们', 'girl', 7),
  b('她跟在保罗和我们后面', 'cry', 7),
  b('从她身上出来', 'out', 7),
  b('拉到集市上去', 'agora', 7.5),
  b('用棍子打', 'rods', 6.5),
  b('把他们关进监牢', 'jail', 6.5),
  b('两只脚上了木枷', 'stocks', 6.5),
  b('唱诗赞美上帝', 'cells', 7.5),
  b('忽然来了大地震', 'cells', 7, { q: 1 }),
  b('拔出刀来就要自杀', 'sword', 6),
  b('不要伤害自己', 'sword', 6.5, { call: 1 }),
  b('狱卒叫人拿灯来', 'lights', 7),
  b('我该做什么才能得救', 'yard', 6),
  b('你和你一家就会得救', 'yard', 7, { word: 1 }),
  b('洗他们的伤', 'wash', 8),
  b('摆上饭食', 'table', 7),
  b('官长派差役来说', 'dawn', 7),
  b('我们是罗马公民', 'citizen', 7),
  b('亲自来向他们说好话', 'sorry', 7.5),
  b('到吕底亚家里去', 'bye', 8),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), cells: { q: 0 }, sword: { call: 0 }, yard: { word: 0 } };
const AGORA = scatter(40, -80, 480, 214, 262, 161, 18), WOMEN = scatter(9, 150, 262, 210, 248, 163, 21);

export function gaolProps(A, K) {
  const { g, at, ell, fill, ink, path, seg } = K, { box } = A, CLAY = '240,196,140';
  /** 木枷：上下两块厚木板，当中四个孔；up 上面那块抬起多少 */
  const stocks = (x, y, k = 1, up = 0) => at(x, y, 0, () => { g.scale(k, k); for (const [v, dy] of [[-15, 0], [-31, -up]]) { box(-78, v + dy, 156, 15, '#5a3d26', CLAY, 1, 1.6); for (let n = 0; n < 4; n++) seg(-70 + n * 38, v + dy + 5 + (n % 2) * 4, -48 + n * 38, v + dy + 4 + (n % 2) * 4, CLAY, 0.4, 0.9); } for (const e of [-52, -22, 22, 52]) { g.beginPath(); g.arc(e, -15.5, 6.6, 0, Math.PI); fill('#070b18'); ink(CLAY, 1, 1.2); g.beginPath(); g.arc(e, -16 - up, 6.6, Math.PI, 0); fill('#070b18'); ink(CLAY, 1, 1.2); } for (const e of [-86, 77]) box(e, -40, 9, 42, '#4a3428', CLAY, 1, 1.3); box(-9, -28 - up, 18, 9, '#3c4668', '176,186,212', 1, 1.2); });
  const rod = (x, y, r, len = 78, a = 1) => A.fade(a, () => at(x, y, r, () => { box(-len / 2, -2.2, len, 4.6, '#6a4a30', CLAY, 1, 1); for (const e of [-0.3, 0.05, 0.32]) seg(e * len, -2, e * len + 3, 2, CLAY, 0.6, 0.8); }));
  /** 差役扛的一捆棍子，用皮带捆着 */
  const bundle = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); for (const [e, h] of [[-7, 50], [-3.6, 57], [0, 53], [3.6, 59], [7, 51]]) { seg(e, 4, e * 0.8, -h, '62,40,26', 1, 4.4); seg(e, 4, e * 0.8, -h, '190,140,92', 1, 2.6); ell(e * 0.8, -h, 1.5, 1); fill('rgba(250,216,168,1)'); } for (const v of [-10, -38]) { path([[-9, v + 3], [9, v - 3]]); ink('120,40,40', 1, 3); path([[-9, v - 3], [9, v + 3]]); ink('150,56,50', 1, 3); } });
  return { stocks, rod, bundle };
}

const sets = (K) => {
  const A = roadProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, seg, sky } = K;
  const { H, along, atlas, box, coin, colonnade, curve, day, fade, far, flat, gate, ground, haze, house, lamp, loaf, mat, merchant, olive, one, paul, paving, pile, prints, quad, road, room, ruler, say, shape, spot, steps, sword, torch, trail, wall, warm } = A;
  const { stocks, rod, bundle } = gaolProps(A, K);
  const bob = (now, n, on) => Math.abs(Math.sin(now * 5 + n)) * 1.6 * on;
  /** 走着的一行人：保罗在前，西拉、提摩太、「我们」跟着 */
  const party = (P, t, now, on = 1, r = 1, gap = 0.055) => [[SILAS, 6], [TIM, 5.4], [LAMP, 5.2], [null, 7]].forEach(([c, q], n) => { const u = t - (n === 3 ? 0 : (n + 1) * gap); if (u < 0) return; const [x, y] = P(u), v = y - 7 - bob(now, n, on) + (n % 2 ? 3 : -2); c ? one(x, v, c, q * r, 1, now) : paul(x, v, now, q * r); });
  /** 牢房剖开来看：三间，隔墙，每间后墙一扇门；保罗和西拉在当中最里面那间 */
  const three = (now, { open = 0, drop = 0 } = {}) => {
    H.cell(222, { slit: null }); for (const x of [-196, 60, 200, 340, 596]) H.door(x, 222, 46, 92, { open, glow: open * 0.8 }); for (const x of [-268, -124, 122, 278, 524, 668]) wall(x - 9, -200, 18, 424, '#2c3656', 16);
    for (const [x, e] of [[18, 1], [104, -1], [296, 1], [384, -1], [-150, -1], [560, 1]]) { H.wallRing(x, 140); H.chain(lerp(x, x - e * 14, drop), lerp(152, 240, drop), x + e * lerp(26, 30, drop), lerp(230, 242, drop), lerp(14, 2, drop)); }
  };
  const agora = (now, d = 0.42) => { day(d); far(136, 0.7); ground(142, '#1c2542'); H.temple(200, 170, 132, 82, 1); colonnade(L, 112, 178, 74, 38); colonnade(288, R, 178, 74, 38); for (const [a, c] of [[L, 112 - L], [288, R - 288]]) { box(a, 98, c, 8, '#4a5170', STONE, 1, 1.1); quad([[a, 98], [a + 10, 86], [a + c - 10, 86], [a + c, 98]], '#5e382c', '240,196,140', 0.9, 1); } paving(178, '#232b48'); };
  const street = (now, d, o = 0) => { day(d); far(140, 0.6); ground(146, '#1c2541'); for (let n = -5; n < 8; n++) if (o || (n !== 2)) H.tileHouse(n * 106 + 8 - o, 202 + (Math.abs(n) % 2) * 2, 92, 52, 0.5); paving(202, '#232b48'); };
  const lhouse = (x, y, k = 1, lit = 1) => at(x, y, 0, () => { g.scale(k, k); H.tileHouse(0, 0, 150, 84, lit); for (let n = 0; n < 3; n++) { const X = 40 + n * 11; quad([[X, -76], [X + 10, -76], [X + 10, -34 - n * 5], [X, -36 - n * 5]], ['#6a2f86', '#8a3f8e', '#56307a'][n], '236,180,246', 1, 1); } seg(36, -77, 78, -77, WOOD, 1, 2.4); });
  const river = (x0, now) => { g.save(); shape([[x0 + 40, 150], [x0 - 20, 180, x0 + 10, 214], [x0 + 34, 250, x0 - 10, 300], [x0 + 150, 300], [x0 + 180, 250, x0 + 140, 214], [x0 + 90, 180, x0 + 110, 150]]); g.closePath(); g.clip(); A.pool(148, now, '#24508a'); g.restore(); };
  return {
    lystra({ s, now }) {
      const k = ramp(s, 0.6, 4.6); day(0.45); far(138); ground(144, '#1c2642'); for (const [x, y, z] of [[-200, 200, 1.1], [-70, 204, 1.2], [44, 200, 1.1], [340, 202, 1.2], [470, 204, 1.1], [600, 200, 1.2]]) house(x, y, z, now, { lit: 0.6 }); olive(256, 196, 1.1, now); olive(-10, 208, 0.8, now); haze(196, 232, 90 * k, 40 * k, 0.8 * k, TIM); one(196, 230, TIM, lerp(5, 9, k), 1, now); one(166, 218, WOMAN, 6, 1, now); one(226, 218, '196,206,170', 6, 1, now);
      [[96, 224], [76, 242], [118, 246], [286, 246], [310, 228], [140, 262], [262, 262], [330, 252]].forEach(([x, y], n) => one(lerp(x, lerp(x, 196, 0.26), k), lerp(y, lerp(y, 232, 0.2), k), LAMP, 4.8, 1, now + n)); const q = ramp(s, 0, 4.4); paul(lerp(430, 268, q), 218, now, 7.2); one(lerp(454, 290, q), 212, SILAS, 6.2, 1, now);
    },
    cut({ s, now }) {
      // 屋里：叠好的布、小石刀、一碗水；然后门开了，三个人一起走出去
      const k = ramp(s, 2.4, 4.4), t = ramp(s, 3.2, 6.8); room(now, { FY: 196, win: 56, door: 334, open: k }); box(120, 122, 56, 5, '#5a4430', WOOD, 1, 1); lamp(148, 116, now, 1, 1.1); mat(140, 254, 96); A.cloth(98, 250, 1.1, 0); A.bowl(158, 250, 1.2, 0.9, '120,170,226'); at(206, 248, -0.35, () => { g.scale(1.3, 1.3); path([[-15, 3], [-5, -7], [13, -3], [17, 2], [5, 7]]); g.closePath(); fill('#7a84a4'); ink('236,242,255', 1, 1.5); for (const e of [-3, 4, 9]) seg(e, -4, e - 3, 5, '236,242,255', 0.6, 0.8); }); jar(20, 208, 34, 0.9);
      for (const [x, y, u, v, c] of [[92, 210, 300, 216, TIM], [226, 212, 330, 208, null], [252, 220, 352, 222, SILAS]]) { const X = lerp(x, u, t), Y = lerp(y, v, t); c ? one(X, Y, c, 6.6, 1, now) : paul(X, Y, now, 7.4); }
    },
    towns({ s, now }) {
      // 一座城一座城走过去，每到一处留下一卷；光一天天多起来
      const t = ramp(s, 0.2, 7.4); day(0.42); far(136); ground(142, '#1b2541'); const P = curve([-90, 250], [90, 250], [220, 190], [470, 226]); road(P, 18, 16); const S = [[36, 206, 0.14], [178, 192, 0.42], [318, 188, 0.7]]; for (const [x, y, q] of [...S, [-140, 210, 0], [470, 196, 0.95]]) H.colony(x, y, 0.42, 0.2 + 0.8 * ramp(t, q, q + 0.12));
      S.forEach(([x, y, q], m) => { const k = ramp(t, q, q + 0.1), w = ramp(s, q * 7.4 + 0.4, 8); fade(k, () => H.letter(x + 4, y + 15, 24, -0.1, 0.9)); for (let n = 0; n < 11; n++) { const [a, c] = RND[n + m * 13 + 40]; one(x - 44 + a * 88, y + 26 + c * 22, n % 4 === 2 ? WOMAN : LAMP, 3.6, ramp(w, n * 0.08, n * 0.08 + 0.12) * k, now); } }); party(P, 0.12 + t * 0.72, now, t < 0.99);
    },
    barred({ s, now }) {
      // 图上的路：往西被挡，往北也被挡，最后一直走到海边的特罗亚
      const P = atlas({ lon: 29, lat: 38.7, z: 56 }), W = [PLACE.icon, PLACE.pisid, [29.4, 38.4], [28.6, 38.25], [29.6, 39], [30.2, 39.6], [30.1, 40.15], [29.2, 39.6], [27.8, 39.7], PLACE.troas].map(P), k = ramp(s, 0.2, 8); for (const q of ['icon', 'pisid', 'eph']) spot(P(PLACE[q]), q === 'eph' ? 0 : 0.6, 1.2); spot(P([30.4, 40.55]), 0, 1.2); spot(P(PLACE.troas), ramp(k, 0.92, 1), 1.4);
      const wind = (x, y, r, a) => { if (a <= 0.02) return; haze(x, y, 50, 50, 0.7 * a, '255,242,212'); for (let n = 0; n < 7; n++) { const q = (n - 3) * 9, pts = []; for (let m = 0; m <= 10; m++) { const d = m / 10 - 0.5; pts.push([d * 12 + Math.sin(now * 2 + n + m * 0.5) * 2.4, q + d * 8]); } at(x, y, r, () => { path(pts); ink('255,242,212', a * 0.95, 1.6); }); } }; const [ax, ay] = P([28.2, 38.2]), [bx, by] = P([30.1, 40.35]); wind(ax, ay, 0, ramp(k, 0.2, 0.3)); wind(bx, by, Math.PI / 2, ramp(k, 0.5, 0.6)); trail(W, Math.max(0.02, k), now, { who: [PAUL, SILAS, TIM], r: 4.8 });
    },
    vision({ s, now }) {
      const k = ramp(s, 0.8, 4); sky(1); moon(96, 40, 0.9); hills(150, L, R, 0.7); K.water(0, 9, 0.05, 154); shape([[246, 170], [290, 146, 340, 148], [430, 138, 520, 146], [R, 140], [R, 176], [246, 176]]); g.closePath(); fill('#22304e'); ink(PALE, 0.8, 1.2); shape([[L, 206], [80, 200, 130, 214], [180, 232, 160, 300], [L, 300]]); g.closePath(); fill('#1c2645'); ink(STONE, 0.7, 1.2); H.tileHouse(20, 222, 96, 58, 0.5); H.tileHouse(-90, 220, 92, 54, 0.3); mat(108, 250, 34); paul(108, 230, now, 7.4);
      haze(308, 120, 100 * k, 80 * k, 0.9 * k); one(308, 134, '214,226,255', lerp(4, 9, k), k, now); for (let n = 0; n < 22; n++) { const q = (now * 0.16 + n / 22) % 1, x = lerp(296, 122, q), y = lerp(136, 226, q) - Math.sin(Math.PI * q) * 26 + (n % 3 - 1) * 5; ell(x, y, 2, 2); fill(`rgba(255,240,200,${k * 0.95 * Math.sin(Math.PI * q)})`); }
    },
    quay({ s, now }) {
      const k = ramp(s, 0.4, 5.4); A.harbour(now, { sail: 0.05 + 0.9 * ramp(s, 5, 7.2), day: 0.42 }); quad([[140, 200], [226, 196], [226, 201], [140, 206]], '#5a4430', WOOD, 1, 1.2); [[0, SILAS, 6], [0.13, TIM, 5.4], [0.24, LAMP, 5.2], [-0.12, null, 7]].forEach(([d, c, r], n) => { const t = cl(k * 1.3 - 0.12 - d), x = t < 0.6 ? lerp(-40 - n * 14, 226, t / 0.6) : lerp(226, 262 + n * 15, (t - 0.6) / 0.4), y = t < 0.6 ? lerp(208, 190, t / 0.6) : 184 - (n % 2) * 3; c ? one(x, y, c, r, 1, now) : paul(x, y, now, r); });
    },
    sail({ s, now }) {
      const P = atlas({ lon: 25.2, lat: 40.1, z: 92 }), W = [PLACE.troas, [25.95, 40.05], [25.75, 40.36], [25.35, 40.38], [24.7, 40.55], [24.9, 40.85], PLACE.neap, PLACE.phil].map(P), k = ramp(s, 0.2, 7.4), f = along(W); for (const [q, t] of [['troas', 0], ['neap', 0.88], ['phil', 0.98]]) spot(P(PLACE[q]), t ? ramp(k, t - 0.04, t + 0.02) : 0.7, q === 'phil' ? 1.8 : 1.3); for (let n = 0; n < 80 * k; n++) { const [x, y] = f(n / 80); ell(x, y, 1.8, 1.6); fill(`rgba(${GOLD},0.95)`); } const [x, y] = f(Math.min(k, 0.86)); merchant(x, y + 2, 0.42, now, k < 0.86 ? 1 : 0.1, -1); if (k > 0.86) { const [u, v] = f(k); paul(u - 6, v - 10, now, 5.4); one(u + 6, v - 8, SILAS, 4.6, 1, now); }
    },
    river({ s, now }) {
      const k = ramp(s, 0.4, 5.4); day(0.5); far(132, 0.8); ground(138, '#1d2844'); wall(L, 112, 420, 88, '#2b3554', 14); box(L, 105, 424, 8, '#4a5170', STONE, 1, 1.1); gate(44, 200, 1, 0.8); river(292, now); A.reeds(296, 226, 1, now); A.reeds(284, 252, 1.1, now); A.reeds(330, 176, 0.7, now); for (const [x, y, z] of [[222, 186, 1.1], [180, 180, 0.8], [262, 190, 0.9], [480, 206, 1.2], [580, 196, 1.1], [462, 176, 0.8]]) olive(x, y, z, now); WOMEN.forEach(([x, y], n) => one(x + 14, y + 6, n === 3 ? LYDIA : WOMAN, n === 3 ? 6 : 5, 1, now)); const P = curve([50, 204], [70, 250], [100, 256], [140, 240]); for (const [c, d, x, y] of [[null, 0, 168, 226], [SILAS, 0.1, 146, 240], [TIM, 0.18, 164, 256], [LAMP, 0.26, 132, 254]]) { const t = cl(k * 1.3 - d), [u, v] = P(t), X = lerp(u, x, ramp(t, 0.6, 1)), Y = lerp(v, y, ramp(t, 0.6, 1)); c ? one(X, Y, c, 5.8, ramp(t, 0, 0.05), now) : paul(X, Y, now, 7); } say(168, 226, 0.1, now, PAUL, ramp(s, 4.6, 5.6), 70, 12, 0.6);
    },
    purple({ s, now }) {
      // 她的紫布和染料；一片金光落下来，进到她里面
      const k = ramp(s, 1.4, 5.4); day(0.3); far(150, 0.6); flat(206, '#1f2745'); const C = ['#6a2f86', '#8a3f8e', '#56307a', '#7a3a96']; for (let n = 0; n < 4; n++) { const x = 60 + (n % 2) * 6, y = 236 - n * 15; g.beginPath(); g.roundRect(x - 48, y - 14, 96, 14, 6); fill(C[n]); ink('236,180,246', 1, 1.4); ell(x + 48, y - 7, 4, 7); fill('#3a1c50'); ink('236,180,246', 1, 1.1); ell(x + 48, y - 7, 1.6, 3); ink('236,180,246', 1, 0.8); } seg(290, 206, 290, 90, WOOD, 1, 4); seg(384, 206, 384, 90, WOOD, 1, 4); seg(280, 92, 394, 92, WOOD, 1, 4); for (const [x, w, h, c] of [[296, 38, 84, 0], [338, 40, 70, 1]]) { const d = Math.sin(now * 0.8 + x) * 2; shape([[x, 94], [x + w, 94], [x + w + d, 94 + h * 0.6, x + w + d * 0.5, 94 + h], [x + w / 2, 98 + h, x + d * 0.5, 94 + h]]); g.closePath(); fill(C[c]); ink('236,180,246', 1, 1.4); for (let n = 1; n < 4; n++) seg(x + (w * n) / 4, 96, x + (w * n) / 4 + d * 0.5, 92 + h, '236,180,246', 0.35, 0.9); } A.bowl(150, 238, 1.4, 0.9, '176,80,196'); for (const [x, y] of [[330, 236], [346, 240], [362, 235]]) at(x, y, 0.3, () => { shape([[-9, 3], [-4, -8, 6, -5], [11, 0, 6, 5], [0, 7, -9, 3]]); g.closePath(); fill('#8a7a86'); ink('240,226,236', 1, 1.1); seg(-3, -3, 3, 3, '240,226,236', 0.7, 0.8); });
      haze(220, 60, 150 * k, 150 * k, 0.8 * k); for (let n = 0; n < 34; n++) { const [a, c] = RND[n], t = (now * 0.14 + n * 0.618) % 1; light(220 + (a - 0.5) * 130 * (1 - t * 0.85) + Math.sin(t * 5 + n) * 4, lerp(-50 - c * 20, 196, t), 1.5, '255,242,212', k * Math.sin(Math.PI * t)); } haze(220, 206, 90, 60, 0.4 + 0.6 * k, LYDIA); one(220, 206, LYDIA, 10, 1, now); light(220, 206, 5.4 * k, '255,240,200', k); paul(126, 206, now, 7); say(134, 206, 0, now, PAUL, 1, 62, 10, 0.35);
    },
    stay({ s, now }) {
      // 左边河里受洗，右边是她的家：先从水里上来，再一起往门里走
      const w = ramp(s, 0.2, 2.4), t = ramp(s, 2.6, 7.4); day(0.42); far(136, 0.8); ground(142, '#1c2642'); g.save(); shape([[L, 176], [60, 170, 100, 190], [146, 222, 90, 300], [L, 300]]); g.closePath(); g.clip(); A.pool(170, now, '#24508a'); g.restore(); A.reeds(108, 214, 1, now); A.reeds(6, 178, 0.8, now); lhouse(300, 218, 1.1, 0.5 + 0.5 * t); H.tileHouse(480, 214, 100, 60, 0.5); H.tileHouse(600, 212, 96, 56, 0.4); const P = curve([120, 248], [180, 262], [250, 252], [284, 222]); road(P, 12, 12);
      [[30, 226, LYDIA, 6.8], [56, 214, WOMAN, 5.2], [8, 212, LAMP, 5], [62, 240, '244,214,170', 4.4]].forEach(([x, y, c, r], n) => { const d = Math.sin(cl(w * 1.4 - n * 0.12) * Math.PI) * 9; if (t < 0.03) A.wet(x, y + 6, now, 1, c); const u = cl(t * 1.5 - n * 0.09), [a, e] = P(cl(u * 1.25 - 0.25)), X = u < 0.2 ? lerp(x, a, u / 0.2) : a, Y = u < 0.2 ? lerp(y + d, e - 8, u / 0.2) : e - 8; one(X + n * 7 * u, Y + n * 4 * u, c, r, 1, now); }); [[96, 262, null], [132, 236, SILAS], [150, 262, TIM], [176, 246, LAMP]].forEach(([x, y, c], n) => { const u = cl(t * 1.35 - 0.3 - n * 0.06), X = lerp(x, 252 - n * 17, u), Y = lerp(y, 246 - (n % 2) * 9, u); c ? one(X, Y, c, 5.6, 1, now) : paul(X, Y, now, 7); });
    },
    girl({ s, now }) {
      // 使女身边绕着黑烟；她每说一次，主人们脚边的钱就多一点
      const k = ramp(s, 0.6, 5.6); street(now, 0.38); H.smoke(232, 210, 30, now, 0.9, 0.7); one(232, 224, GIRL, 6.4, 1, now); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; coin(lerp(244, 322 + n * 6, q), lerp(222, 238, q) - Math.sin(Math.PI * q) * 26, 4.6, 0.6, Math.sin(Math.PI * q)); } pile(338, 248, 1.1, Math.round(3 + 14 * k)); for (const [x, y] of [[318, 222], [344, 216], [368, 226]]) one(x, y, BOSS, 6, 1, now); const X = lerp(-20, 116, ramp(s, 0, 4)); [[0, 226, null, 7.2], [-20, 236, SILAS, 6], [-38, 224, TIM, 5.4], [-54, 238, LAMP, 5.2]].forEach(([d, y, c, r], n) => (c ? one(X + d, y - bob(now, n, X < 115), c, r, 1, now) : paul(X + d, y - bob(now, n, X < 115), now, r)));
    },
    cry({ s, now }) {
      // 一天又一天：太阳在屋顶上来去，她一直跟在后面喊
      const t = cl(s / 6.9), ph = t >= 1 ? 0.5 : (t * 2.5) % 1, up = Math.sin(Math.PI * ph); street(now, 0.15 + 0.45 * up, 0.01 + ((Math.min(s, 6.9) * 34) % 106)); { const x = lerp(-20, 420, ph), y = 142 - up * 104; if (up > 0.05) { haze(x, y, 70, 60, 0.8 * up); ell(x, y, 11, 11); fill('#ffe09a'); } } const on = s < 6.9 ? 1 : 0; [[286, 226, null, 7.2], [262, 236, SILAS, 6], [246, 222, TIM, 5.4], [226, 238, LAMP, 5.2]].forEach(([x, y, c, r], n) => (c ? one(x, y - bob(now, n, on), c, r, 1, now) : paul(x, y - bob(now, n, on), now, r))); H.smoke(108, 210, 30, now, 0.9, 0.7); one(108, 226, GIRL, 6.4, 1, now); say(116, 224, -0.05, now, GIRL, 1, 96, 10, 0.5); say(116, 224, -0.05, now + 0.9, FOE, 0.7, 96, 10, 0.8);
    },
    out({ s, now }) {
      // 黑烟离开她，往上散掉；她的光变清亮；主人们的钱袋瘪了
      const k = ramp(s, 1.6, 5); street(now, 0.4); paul(140, 226, now, 8.4); say(150, 224, 0, now, GOLD, ramp(s, 0.2, 1), 76, 12, 0.3); H.smoke(lerp(244, 320, k), lerp(212, 40, k), lerp(32, 60, k), now, 1 - k * 0.7, 0.7); haze(244, 226, 70 * k, 50 * k, 0.9 * k); one(244, 226, GIRL, lerp(5.6, 9, k), 1, now); for (const [x, y, c, r] of [[112, 238, SILAS, 6], [96, 222, TIM, 5.4], [76, 238, LAMP, 5.2]]) one(x, y, c, r, 1, now); for (const [x, y] of [[334, 222], [358, 214], [380, 226]]) one(x, y, BOSS, 6, 1, now); A.pouch(352, 252, 1.3, 1 - ramp(s, 4, 6));
    },
    agora({ s, now }) {
      const k = ramp(s, 0.2, 4.4); agora(now); box(130, 172, 140, 22, '#4a5170', STONE, 1, 1.4); steps(142, 194, 116, 2); A.stool(150, 172, 1.1); ruler(186, 152, 7.6); ruler(238, 158, 7.6); light(200, 162, 5, FOE, 1); AGORA.forEach(([x, y], n) => { if (Math.abs(x - 200) < 62 && y < 250) return; light(x, y, 4.4, n % 3 ? LAMP : FOE, 1); }); const X = lerp(-60, 186, k); for (const [d, y] of [[-26, 224], [50, 222], [-10, 246], [40, 246]]) one(X + d, y, BOSS, 6, 1, now); paul(X, 232, now, 7.2); one(X + 24, 234, SILAS, 6.4, 1, now); for (let n = 0; n < 9; n++) seg(X - 44 - n * 9, 238 + (n % 3) * 5, X - 38 - n * 9, 238 + (n % 3) * 5, STONE, 0.6 * (1 - ramp(s, 4, 5)), 1.1); for (const d of [-26, 50]) say(X + d, 220, -1.5 + (d < 0 ? 0.3 : -0.3), now + d, FOE, ramp(s, 4, 5), 52, 10, 0.4);
    },
    rods({ s, now }) {
      // 衣服丢在地上；一根根棍子落下来，两点光一下一下暗下去
      agora(now, 0.25); const hit = s < 6 ? Math.max(0, Math.sin(s * 4.2)) : 0, k = ramp(s, 0.6, 5.6); haze(200, 226, 130, 50, 0.5 * k, '170,30,34'); A.cloth(80, 252, 1.1, 1); A.cloth(322, 254, 1.1, 0); for (let n = 0; n < 6; n++) { const q = ramp(s, 0.4 + n * 0.7, 0.9 + n * 0.7), [, c, e] = RND[n + 210], x = 130 + n * 28; rod(lerp(x + (n % 2 ? 50 : -50), x, q), lerp(110, 246 + c * 12, q), lerp(n % 2 ? -0.9 : 0.9, (e - 0.5) * 0.7, q), 74, cl(q * 4)); } paul(178, 216, now, 7.6 * (1 - 0.1 * hit), lerp(1, 0.45, k)); one(224, 216, SILAS, 6.8 * (1 - 0.1 * hit), lerp(1, 0.45, k), now); for (let n = 0; n < 5; n++) seg(172 + n * 14, 202 - hit * 4, 168 + n * 14, 194 - hit * 6, FOE, hit, 2); AGORA.forEach(([x, y], n) => { if (x > 50 && x < 350) return; light(x, y, 4.4, n % 3 ? LAMP : FOE, 1); }); ruler(130, 164, 6.4); ruler(262, 168, 6.4);
    },
    jail({ s, now }) {
      const o = ramp(s, 0.2, 1.4) * (1 - ramp(s, 4, 5.6)), t = ramp(s, 1.2, 4); A.jail(now, { open: o, glow: 0.35 * o, bar: ramp(s, 5.4, 6.2) }); if (t < 0.98) { const a = 0.8 * (1 - ramp(t, 0.85, 1)); paul(lerp(90, 192, t), lerp(248, 204, t), now, 7 * (1 - 0.3 * t), a); one(lerp(66, 206, t), lerp(254, 206, t), SILAS, 6.2 * (1 - 0.3 * t), a, now); } for (const [x, y] of [[44, 236], [110, 262]]) { const X = lerp(x, x + 60, t); A.spear(X + 12, y + 12, 52, 0); light(X, y, 5.6, FOE, 1); } one(268, 234, FOE, 7, 1, now); torch(284, 238, 1, now);
    },
    stocks({ s, now, half }) {
      const k = ramp(s, 1.2, 3.4); H.cell(224, { half, slit: null, tone: '#0d142a' }); H.wallRing(44, 120); H.wallRing(356, 120); H.chain(44, 132, 84, 216, 12); H.chain(356, 132, 316, 216, 12); stocks(200, 238, 1.05, lerp(46, 0, k)); paul(70, 214, now, 9, 0.85); one(330, 214, SILAS, 8, 0.85, now); for (let n = 0; n < 3; n++) rod(30 + n * 9, 254 + n * 3, 0.1 - n * 0.12, 60); if (s > 3.2 && s < 4) for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU; seg(200 + Math.cos(t) * 14, 206 + Math.sin(t) * 8, 200 + Math.cos(t) * 24, 206 + Math.sin(t) * 14, '255,232,190', 1 - (s - 3.2) / 0.8, 1.4); }
    },
    cells({ s, now, p }) {
      // 剖开的牢房：歌声穿过隔墙；地震来了，墙晃，门开，锁链落地
      const q = p.q, sh = q > 0.01 ? Math.max(0, 1 - ramp(s, 3, 5.4)) : 0, op = q * ramp(s, 1.2, 2.8), dr = q * ramp(s, 1.6, 3.2); g.save(); g.translate(Math.sin(now * 34) * 4 * sh * q, Math.sin(now * 41) * 3 * sh * q); three(now, { open: op, drop: dr }); stocks(200, 250, 0.62, 22 * dr); const k = 1 - q, a = ramp(s, 0.6, 5.6) * k; haze(200, 206, 90, 60, 0.7); paul(158, 216, now, 7); one(244, 216, SILAS, 6.4, 1, now); if (a > 0.01) for (let n = 0; n < 6; n++) for (const e of [-1, 1]) { const t = (now * 0.13 + n / 6) % 1, r = (30 + t * 190) * lerp(0.4, 1, a); g.beginPath(); g.ellipse(200, 196, r, r * 0.42, 0, e > 0 ? -0.42 : Math.PI - 0.42, e > 0 ? 0.32 : Math.PI + 0.42); ink('255,232,176', a * Math.sin(Math.PI * t), 2.2); }
      [[42, 222], [80, 232], [318, 232], [356, 222], [-190, 226], [590, 226], [60, 250], [340, 250]].forEach(([x, y], n) => { const e = q > 0.01 ? 1 : a; one(x, y, '182,196,226', lerp(3.8, 5.4, e), lerp(0.55, 1, e), now + n); });
      if (q > 0.02) { for (const P of [[[96, 60], [104, 84], [92, 104], [110, 130]], [[262, 40], [254, 72], [270, 96], [258, 128]], [[196, 222], [184, 238], [204, 252], [192, 270]], [[330, 66], [342, 96], [330, 116]], [[20, 224], [40, 240], [30, 260]]]) { const m = Math.max(2, Math.round(1 + (P.length - 1) * ramp(s, 0.4, 2))); path(P.slice(0, m)); ink('6,8,18', q, 4); path(P.slice(0, m)); ink(STONE, 0.6 * q, 1); } for (let n = 0; n < 26; n++) { const [a1, c] = RND[n + 90], t = ramp(s, 0.4 + c * 2, 2 + c * 2); ell(a1 * 460 - 30, lerp(-20, 226 + c * 34, t * t), 2.2 + c * 2, 1.8 + c * 1.4); fill(`rgba(140,150,180,${q * cl(t * 5)})`); } } g.restore();
    },
    sword({ s, now, p }) {
      // 牢门都开着，里头黑；刀出了鞘。里面有人喊，刀掉在地上
      const c = p.call; H.cell(212, { slit: null, tone: '#141c36' }); for (const x of [-190, -50, 90, 310, 450, 590]) H.door(x, 212, 60, 118, { open: 1, glow: x === 310 ? 0.7 * c : 0 }); const tr = s < 5.6 ? Math.sin(now * 22) * 1.2 * (1 - c) : 0; one(200 + tr, 226, FOE, 8, 1, now); const k = c > 0.01 ? ramp(s, 1.8, 3) : 0, d = c > 0.01 ? 1 : ramp(s, 0.6, 3); shape([[96, 258], [50, 252], [48, 260], [94, 266]]); g.closePath(); fill('#5a3a2a'); ink('240,196,140', 1, 1.3); sword(lerp(lerp(150, 126, d), 116, k), lerp(lerp(253, 224, d), 256, k), lerp(lerp(3.2, TAU + 0.04, d), TAU + 0.08, k), 1.25);
      if (c > 0.01) { haze(310, 176, 60 * c, 50 * c, 0.8 * c); paul(304, 194, now, 6.4, c); one(322, 200, SILAS, 5.4, c, now); say(300, 196, Math.PI - 0.35, now, PAUL, c, 92, 10, 0.4); [[82, 200], [98, 206], [444, 202], [460, 206], [-54, 202]].forEach(([x, y]) => one(x, y, '182,196,226', 4.2, c * ramp(s, 1, 3), now)); }
    },
    lights({ s, now }) {
      // 火把冲进来，黑牢房亮了；狱卒的光低低地伏在两个人前面
      const k = ramp(s, 0.2, 2.8), q = ramp(s, 2.6, 4.8); H.cell(222, { slit: null, tone: '#10172e' }); H.door(338, 222, 62, 124, { open: 1, glow: 0.5 * k }); H.wallRing(56, 128); H.chain(40, 240, 84, 242, 2); stocks(216, 214, 0.6, 24); haze(200, 200, 300 * k, 140 * k, 0.8 * k, '240,160,90'); for (const [x, y, d] of [[288, 214, 0], [364, 226, 0.3], [318, 236, 0.6]]) { const t = ramp(s, d, 2.2 + d); one(lerp(350, x, t), y, LAMP, 5, t, now); if (t > 0.05) torch(lerp(350, x, t) + 10, y + 4, 1.1, now + d * 9); } paul(100, 214, now, 8); one(132, 220, SILAS, 7, 1, now); one(lerp(330, 176, k), lerp(216, 254, q), FOE, lerp(8, 6, q), 1, now); haze(176, 258, 50 * q, 16 * q, 0.7 * q, FOE);
    },
    yard({ s, now, p }) {
      // 牢门外，半夜：他问；回答的话落到他身上，也落到他家的窗里
      const w = p.word; sky(1); moon(200, 34, 0.9); wall(L, 62, 566, 150, '#27314f', 18); box(L, 52, 572, 11, '#4a5170', STONE, 1, 1.4); H.door(84, 212, 62, 108, { open: 1, glow: 0.5 }); flat(210, '#1f2644'); H.tileHouse(300, 210, 122, 72, 0.15 + 0.85 * w * ramp(s, 2.6, 5)); H.tileHouse(470, 210, 100, 60, 0.1); H.tileHouse(600, 210, 100, 58, 0.1); torch(20, 242, 1.1, now); const u = w > 0.01 ? 1 : ramp(s, 0.8, 3.4); paul(lerp(92, 128, u), lerp(204, 228, u), now, 8); one(lerp(76, 98, u), lerp(206, 238, u), SILAS, 7, 1, now); const c = w * ramp(s, 1.4, 4); one(lerp(80, 206, w > 0.01 ? 1 : ramp(s, 0.4, 3)), lerp(214, 244, w > 0.01 ? 1 : ramp(s, 0.4, 3)), FOE, 7, 1 - c, now); one(206, 244, WARM, 8, c, now); haze(206, 244, 70 * c, 40 * c, 0.9 * c); if (w < 0.99) say(198, 242, Math.PI + 0.1, now, FOE, (1 - w) * ramp(s, 1.6, 2.6), 54, 10, 0.4); for (let n = 0; n < 24; n++) { const q = (now * 0.2 + n / 24) % 1, f = n % 2, x = lerp(140, f ? 288 : 200, q), y = lerp(230, f ? 196 : 240, q) - Math.sin(Math.PI * q) * (f ? 44 : 20); ell(x, y, 2, 2); fill(`rgba(255,228,160,${w * Math.sin(Math.PI * q)})`); } [[284, 224], [306, 230], [326, 224], [298, 244]].forEach(([x, y], n) => one(x, y, WARM, 4.8, w * ramp(s, 3 + n * 0.4, 4 + n * 0.4), now));
    },
    wash({ s, now }) {
      // 一盆水：先洗他们的伤，再给他一家施洗
      const k = ramp(s, 0.4, 3), q = ramp(s, 3.8, 7.4); sky(1); far(150, 0.6); flat(196, '#1e2644'); H.tileHouse(330, 200, 130, 78, 0.9); H.tileHouse(-60, 200, 110, 62, 0.2); H.tileHouse(500, 200, 110, 62, 0.2); torch(26, 214, 1.1, now); haze(196, 236, 150, 50, 0.7); ell(196, 238, 74, 20); fill('#59607c'); ink(STONE, 1, 1.6); ell(196, 235, 64, 15); fill('#24508a'); for (let n = 0; n < 3; n++) { const t = (now * 0.25 + n / 3) % 1; ell(196, 235, 60 * t, 14 * t); ink('160,206,255', 0.8 * (1 - t), 1.1); } fade(1 - ramp(s, 3, 3.8), () => { at(150, 176, 1.9, () => jar(0, 0, 40, 1)); shape([[190, 190], [196, 204, 196, 232]]); ink('150,200,255', 1, 4); });
      paul(lerp(130, 96, q), 222, now, lerp(6.4, 8.4, k), lerp(0.55, 1, k)); one(lerp(262, 122, q), lerp(222, 238, q), SILAS, lerp(5.6, 7.4, k), lerp(0.55, 1, k), now); A.cloth(300, 256, 0.9, 0); one(lerp(292, 190, q), 226 + Math.sin(q * Math.PI) * 8, FOE, 7, 1 - q, now); one(lerp(292, 190, q), 226 + Math.sin(q * Math.PI) * 8, WARM, 7, q, now); [[316, 234], [338, 226], [356, 238], [330, 250]].forEach(([x, y], n) => warm(lerp(x, 214 + n * 14, q), lerp(y, 222 + (n % 2) * 12, q), q, now, 5));
    },
    table({ s, now }) {
      const k = ramp(s, 0.2, 3.4); room(now, { FY: 190, win: 60, door: 344, open: 0.1 }); box(172, 104, 56, 5, '#5a4430', WOOD, 1, 1); lamp(200, 98, now, 1, 1.2); haze(200, 214, 200, 70, 0.9); ell(200, 226, 92, 22); fill('#5a4a34'); ink('226,190,132', 1, 1.5); ell(200, 226, 82, 18); ink('226,190,132', 0.5, 0.8); [[150, 222], [182, 232], [226, 230], [252, 220]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 0.5, 1.6 + n * 0.5); if (q > 0) loaf(lerp(200, x, q), lerp(150, y, q), 10); }); fade(ramp(s, 1.6, 2.6), () => { A.bowl(200, 226, 1.2, 0.9, '150,170,90'); jar(276, 226, 28, 1); }); paul(122, 206, now, 8); one(146, 198, SILAS, 7, 1, now); one(260, 198, WARM, 8, 1, now); [[288, 206], [308, 222], [298, 244], [256, 256], [206, 260], [156, 256], [114, 240]].forEach(([x, y], n) => one(lerp(x + 40, x, k), y - Math.abs(Math.sin(now * 2 + n)) * 2, n % 3 === 1 ? WOMAN : WARM, n > 3 ? 4.6 : 5.6, k, now));
    },
    dawn({ s, now }) {
      const k = ramp(s, 0.4, 4.6); day(0.2 + 0.6 * k); { const y = lerp(150, 92, k); haze(330, y, 110, 90, k); ell(330, y, 13, 13); fill('#ffe09a'); } far(156, 0.8); wall(L, 78, 640, 136, '#27314f', 18); box(L, 68, 646, 11, '#4a5170', STONE, 1, 1.4); H.door(120, 214, 64, 108, { open: 0.15, glow: 0.4 }); box(20, 110, 26, 22, '#070b18', STONE, 1, 1.4); for (const e of [28, 37]) seg(e, 110, e, 132, '176,186,212', 1, 1.8); flat(212, '#232b48'); one(166, 226, WARM, 7, 1, now); const X = lerp(440, 226, k); for (const [d, y] of [[0, 236], [38, 244]]) { bundle(X + d + 13, y + 16, 1, 0.08); one(X + d, y, FOE, 6.4, 1, now); } say(X - 6, 234, Math.PI + 0.1, now, FOE, ramp(s, 4.6, 5.4), 44, 9, 0.4);
    },
    citizen({ s, now }) {
      // 门大开着，他却不走：光停在门里，越来越亮；差役和棍子退后
      const k = ramp(s, 0.8, 4.4); day(0.7); far(156, 0.8); wall(L, 50, 1240, 164, '#2b3554', 18); box(L, 40, 1240, 11, '#4a5170', STONE, 1, 1.4); H.door(200, 214, 92, 130, { open: 1, glow: 0.25 + 0.5 * k }); flat(212, '#262e4c'); haze(200, 180, 110 * k, 90 * k, 0.9 * k, PAUL); paul(192, 190, now, lerp(7.4, 10.4, k)); one(218, 196, SILAS, lerp(6.4, 8, k), 1, now); say(192, 192, 0.6, now, PAUL, k, 74, 16, 0.5); say(188, 192, Math.PI - 0.6, now, PAUL, k, 74, 16, 0.5); const d = 46 * k; for (const [x, y, e] of [[272, 238, 1], [300, 248, 1], [126, 240, -1]]) { if (e > 0) bundle(x + e * d + 13, y + 16, 1, 0.08 + 0.2 * k); one(x + e * d, y, e < 0 ? WARM : FOE, 6.4, 1, now); }
    },
    sorry({ s, now }) {
      // 两位官长自己来了，低低地站在门口，请他们出来
      const k = ramp(s, 0.2, 2.8), q = ramp(s, 3, 7); day(0.7); far(156, 0.8); wall(L, 50, 566, 164, '#2b3554', 18); box(L, 40, 572, 11, '#4a5170', STONE, 1, 1.4); H.door(84, 214, 70, 124, { open: 1, glow: 0.4 }); flat(212, '#262e4c'); H.colony(330, 204, 0.6, 0.6); const P = curve([90, 216], [140, 262], [240, 262], [420, 238]); road(P, 12, 14); for (const [x, y] of [[172, 222], [204, 230]]) ruler(lerp(x + 220, x, k), lerp(y - 8, y + 4, ramp(s, 2.4, 3.4)), 7); for (const [x, y] of [[246, 224], [270, 230]]) one(lerp(x + 220, x, k), y, FOE, 5.4, 1, now); const [x, y] = P(q * 0.66), [u, v] = P(Math.max(0, q * 0.66 - 0.09)); prints(P, q * 0.62, GOLD, 1.1, 0.06); one(u, v - 9, SILAS, 6.6, 1, now); paul(x, y - 9, now, 8);
    },
    bye({ s, now }) {
      // 吕底亚的家坐满了人；然后两个人上路，灯还亮着
      const t = ramp(s, 2.4, 7.6); day(0.6); far(136, 0.8); ground(142, '#1f2946'); lhouse(116, 214, 1.3, 1); H.tileHouse(-70, 212, 110, 62, 0.4); H.tileHouse(-200, 212, 110, 62, 0.4); const P = curve([150, 236], [230, 272], [300, 220], [452, 196]); road(P, 16, 8); olive(330, 194, 0.9, now); olive(420, 184, 0.7, now); olive(560, 200, 1.1, now); haze(110, 236, 120, 44, 0.9); one(150, 224, LYDIA, 7.4, 1, now); [[60, 228], [84, 240], [108, 230], [46, 246], [128, 250], [92, 258], [68, 256], [150, 252], [26, 236]].forEach(([x, y], n) => warm(x, y, 1, now, n % 3 ? 5 : 5.6)); prints(P, t * 0.74, GOLD, 1.1, 0.05); for (const [c, d] of [[SILAS, 0.08], [null, 0]]) { const [x, y] = P(Math.max(0.03, t * 0.78 - d)); c ? one(x, y - 8, c, 6, 1, now) : paul(x, y - 8, now, 7); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
