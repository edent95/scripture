// 《使徒行传》第 9 章故事版的画面：大马士革路上的光、直街上的人家、城墙上的筐子、大家都怕他、吕大的以尼雅、约帕的多加。
// 光的说法照第 1 章。扫罗归主以前是暗橙 SAUL，受洗以后就是保罗那个橙 PAUL，身边多一粒小金光。多加 粉紫 TABITHA，以尼雅 浅灰绿 SICK。
// 路上那一刻：只画天上来的光和倒在路边的行囊；人的光被那片光盖住。
//
// ── seaProps(K)：第 9–14 章共用（已经并好 moreProps）──
//   seaside(now, { day, hides, lit }) 约帕：海边硝皮匠的房子，平顶、屋外石阶，院里撑着几张皮子；房顶在 y=118、x 170–330
//   chamber(now, { door, open, win, night, lit }) 普通人家的屋里，地在 y=190；pack(x, y, k, spill) 倒在路边的行囊；staff(x0, y0, x1, y1) 木杖
//   damascus(x, y, k, now) 大马士革的城墙与城门；meal(x, y, k) 席上的饼和水；sheet 在第 10 章
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ANANIAS, BARNABAS, DIM, FOE, HOLY, PAUL, PETER, PHAR, RND, SAUL, STONE, WOMAN, WOOD, moreProps, scatter } from './acts-8.js';

export const TABITHA = '232,156,222', SICK = '150,176,160';

export function seaProps(K) {
  const A = moreProps(K), { g, at, ell, fill, hills, ink, jar, path, seg, water } = K, { box, day, house, quad, shape, wall, cityGate } = A;
  const hide = (x, y, k, c = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-19, 19]) seg(e, 0, e, -46, WOOD, 1, 2.6); for (const e of [-44, -3]) seg(-23, e, 23, e, WOOD, 1, 2.2); shape([[-12, -39], [0, -34, 12, -39], [15, -30, 11, -24], [15, -12, 12, -8], [0, -13, -12, -8], [-15, -14, -11, -24], [-15, -32, -12, -39]]); g.closePath(); fill(['#8a5a3c', '#a87a50', '#6e5246'][c % 3]); ink('240,196,150', 1, 1.2); for (const [a, b, u, v] of [[-12, -39, -19, -44], [12, -39, 19, -44], [-12, -8, -19, -3], [12, -8, 19, -3], [-11, -24, -19, -24], [11, -24, 19, -24]]) seg(a, b, u, v, '240,220,190', 0.9, 1); });
  const seaside = (now, { day: d = 0.55, hides = 1, lit = 0.6 } = {}) => { day(d); hills(150, L, 60, 0.5); water(0, 5, 0.05, 146); shape([[L, 214], [40, 210, 120, 204], [240, 200, R, 198], [R, 700], [L, 700]]); g.closePath(); fill('#2a3048'); ink(STONE, 0.7, 1.2); for (const [x, k] of [[420, 1], [540, 1.1], [660, 1]]) house(x, 206, k, now, { lit: 0.4 }); wall(170, 124, 160, 84, '#26345a', 12); box(162, 118, 176, 8, '#59607c', STONE, 1, 1.4); for (let n = 0; n < 9; n++) box(170 - (9 - n) * 8, 208 - 9.2 * (n + 1), 8 * (9 - n) + 2, 9.2, '#2f3b5c', STONE, 0.9, 0.9); for (let e = 180; e < 326; e += 16) { ell(e, 134, 2.6, 2.6); fill('#7a5a3a'); } box(234, 160, 30, 48, '#0a1022', GOLD, 1, 1.4); box(236, 162, 26, 46, `rgba(246,206,128,${lit})`); box(228, 153, 42, 7, '#6a4e34', WOOD, 1, 1); for (const e of [190, 292]) box(e, 152, 14, 14, `rgba(246,206,128,${lit})`, GOLD, 1, 1); if (hides) { hide(362, 226, 0.92, 0); hide(28, 236, 0.9, 1); hide(-26, 230, 0.86, 2); hide(406, 236, 0.86, 1); jar(330, 232, 26, 1); } };
  const pack = (x, y, k, spill = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [u, e] of [[-24, -0.08], [16, 0.1]]) at(u, -6, e, () => { quad([[-14, -14], [13, -15], [16, 10], [-16, 11]], '#7a3f3a', '240,206,150', 1, 1.4); for (const [v, c] of [[-9, '#d8b070'], [-3, '#3f5a6e'], [3, '#d8b070']]) quad([[-14.6, v], [14, v - 0.6], [14.6, v + 2.4], [-15, v + 3]], c); for (let m = -5; m <= 5; m++) seg(m * 2.9, 10.5, m * 3.1, 15, '240,206,150', 1, 1); }); quad([[-12, -19], [5, -20], [5, -13], [-12, -12]], '#5a2f2c', '240,206,150', 1, 1.2); if (spill > 0.01) { A.rolled(lerp(24, 50, spill), lerp(-2, 2, spill), 0.72, 0.2 * spill); A.rolled(lerp(22, 66, spill), lerp(0, 13, spill), 0.72, -0.4 * spill); } });
  const staff = (x0, y0, x1, y1) => { seg(x0, y0, x1, y1, '110,78,48', 1, 4); seg(x0, y0, x1, y1, '226,186,130', 0.9, 1.4); };
  const damascus = (x, y, k, now, lit = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 200], X = -190 + n * 25, h = 64 + a * 26 + (n % 3) * 5; box(X - 13, -h, 25, h, n % 2 ? '#26345a' : '#1f2b4c', PALE, 0.6, 1); seg(X - 15, -h, X + 14, -h, STONE, 1, 1.8); box(X - 3, 10 - h, 6, 8, `rgba(255,206,122,${lit * (b < 0.7 ? 0.9 : 0.1)})`); } wall(-210, -52, 420, 54, '#2f3a5a', 11); for (let e = -208; e < 206; e += 14) box(e, -59, 8, 7, '#2f3a5a', STONE, 0.95, 1); for (const e of [-210, 210]) wall(e - 14, -72, 28, 74, '#364264', 11); cityGate(0, 2, 0.72, now, { lit }); });
  const chamber = (now, { door = 344, open = 0.2, win = 62, night = 1, lit = 1, FY = 190 } = {}) => { A.room(now, { FY, door, open, win, view: () => { K.sky(1); if (night < 1) { g.fillStyle = `rgba(150,184,236,${0.85 * (1 - night)})`; g.fillRect(-60, 60, 520, 80); } } }); box(178, 112, 46, 5, '#5a4430', WOOD, 1, 1); A.lamp(200, 106, now, lit, 1); jar(20, 200, 34, 0.95); jar(-6, 204, 26, 0.9); };
  const meal = (x, y, k = 1) => { quad([[x - 40 * k, y + 8 * k], [x - 32 * k, y - 6 * k], [x + 36 * k, y - 6 * k], [x + 44 * k, y + 8 * k]], '#5a4a34', '226,190,132', 1, 1.2); A.loaf(x - 14 * k, y - 2, 11 * k); A.cup(x + 16 * k, y + 4, 0.8 * k, 0.6); };
  return { ...A, chamber, damascus, hide, meal, pack, seaside, staff };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('口吐威吓和杀气', 'letters', 6.5),
  b('有了这些信', 'plan', 6.5),
  b('忽然有光从天上', 'flash', 7),
  b('你为什么迫害我', 'fallen', 6.5),
  b('就是你迫害的那一位', 'iam', 7),
  b('说不出话来', 'mates', 6.5),
  b('却什么也看不见', 'blind', 6),
  b('同行的人拉着他的手', 'led', 6.5),
  b('他三天看不见', 'three', 7.5),
  b('大马士革有一个门徒', 'called', 6.5),
  b('到那条叫『直街』的街上去', 'straight', 7),
  b('怎样大大苦害你的圣徒', 'doubt', 6.5),
  b('这个人是我拣选的器皿', 'vessel', 7.5),
  b('他为我的名必须受多少苦', 'suffer', 7),
  b('亚拿尼亚就去了', 'touch', 6.5),
  b('像鳞片一样的东西', 'scales', 6.5),
  b('他起来受了洗', 'eat', 7),
  b('随即到各会堂里宣讲', 'preach', 6.5),
  b('不就是他吗', 'same', 6.5),
  b('驳得无话可说', 'prove', 6.5),
  b('犹太人商量要杀他', 'plot', 6),
  b('日夜守着各个城门', 'gates', 7),
  b('用一个筐子', 'basket', 7.5),
  b('大家却都怕他', 'afraid', 6),
  b('巴拿巴却接纳他', 'barnabas', 7),
  b('同说希腊话的犹太人', 'argue', 6.5),
  b('再打发他到大数去', 'tarsus', 7),
  b('各处的教会都得了平安', 'peace', 7),
  b('他下到吕大', 'lydda', 6.5),
  b('躺在垫子上已经八年', 'eight', 6.5),
  b('收拾你的铺盖', 'rise', 6.5),
  b('沙仑平原的人都看见了他', 'sharon', 7),
  b('名叫大比大', 'dorcas', 7),
  b('她病死了', 'died', 6.5),
  b('就派两个人去求他', 'two', 6.5),
  b('他们领他上楼', 'upstairs', 6.5),
  b('做的内衣、外衣', 'clothes', 7),
  b('他跪下祷告', 'kneel', 6.5),
  b('她睁开眼睛', 'alive', 7),
  b('这事传遍了约帕', 'joppa', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const HALL = scatter(18, 50, 350, 212, 262, 313, 26), PLAIN = scatter(80, L, R, 196, 276, 640, 18);

const sets = (K) => {
  const A = seaProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { W, arcade, box, chamber, curve, damascus, day, fade, far, fold, ground, haze, hollow, house, jesus, john, lamp, loaf, loft, mat, meal, olive, one, pack, pallet, paul, paving, peter, prints, quad, road, rolled, rope, say, scroll, seaside, shape, staff, stairs, stone, sword, synagogue, town, trail, tufts, tunic, upper, village, wall, wet } = A;
  const SA = (x, y, now, r = 7.4, a = 1) => one(x, y, SAUL, r, a, now), AN = (x, y, now, r = 6.8, a = 1) => one(x, y, ANANIAS, r, a, now), BA = (x, y, now, r = 7, a = 1) => one(x, y, BARNABAS, r, a, now), TA = (x, y, now, r = 7, a = 1) => one(x, y, TABITHA, r, a, now);
  /** 天上来的光：没有边、没有形状的一大片，和里面往下落的细光丝 */
  const flood = (now, k) => { if (k <= 0.01) return; const q = g.createLinearGradient(0, -90, 0, 250); q.addColorStop(0, `rgba(255,248,226,${0.95 * k})`); q.addColorStop(0.55, `rgba(255,232,180,${0.55 * k})`); q.addColorStop(1, `rgba(255,220,150,${0.12 * k})`); g.fillStyle = q; g.fillRect(L * 2, -500, 2500, 1200); for (let n = 0; n < 70; n++) { const [a, c, d] = RND[n + 140], x = L + (((n * 0.618) % 1) * (R - L)), y = -60 + ((now * (0.12 + d * 0.1) + c) % 1) * 320, h = 24 + a * 50; seg(x, y, x, y + h, '255,250,232', 0.55 * k * Math.sin(Math.PI * cl((y + 60) / 320)), 1 + a); } };
  const ROAD = (t) => [lerp(L, R, t), 238 + Math.sin(t * 8) * 6];
  const way = (now, d = 0.75) => { day(d); far(140, 0.9); damascus(330, 168, 0.42, now, 0.4); ground(166, '#2c2f48'); tufts(176, 90, now, 50, '190,196,140'); for (const [x, y, k] of [[60, 190, 0.7], [220, 184, 0.5], [440, 196, 0.8], [-90, 196, 0.9]]) olive(x, y, k, now); road(ROAD, 34, 34); A.stones(256, 24, 41, 16, 0.6); };
  const ropeCoil = (x, y, z, k = 1, w = 3.2) => { const pts = []; for (let n = 0; n <= 40; n++) { const t = n / 40; pts.push([x + Math.cos(t * 16) * lerp(22, 9, t) * z, y + Math.sin(t * 16) * lerp(8, 3, t) * z - t * 5 * z]); } rope(pts.slice(0, 2 + Math.floor(39 * k)), w * z); };
  const dark = (a) => { g.fillStyle = `rgba(5,7,16,${a})`; g.fillRect(L * 2, -500, 2500, 1300); };
  return {
    letters({ s, now }) {
      const k = ramp(s, 0.6, 4.6); A.porch(now, { day: 0.25 }); one(286, 214, PHAR, 9, 1, now); A.priest(322, 222); A.priest(344, 214); const X = lerp(60, 122, ramp(s, 0, 2)); SA(X, 220, now, 8); haze(X, 212, 80, 54, 0.9, FOE); for (let n = 0; n < 7; n++) { const q = (now * 0.24 + n / 7) % 1; haze(X + (RND[n][0] - 0.5) * 40, 208 - q * 52, 10 + q * 12, 9 + q * 9, 0.9 * Math.sin(Math.PI * q), '214,70,50'); } for (let n = 0; n < 3; n++) { const q = ramp(k, n * 0.22, 0.5 + n * 0.22); rolled(lerp(272, 150 + n * 14, q), lerp(224, 236 + n * 9, q) - Math.sin(Math.PI * q) * 24, 1, -0.2 + n * 0.16); } box(256, 236, 70, 6, '#6a4c32', WOOD, 1, 1.2); for (const e of [262, 314]) box(e, 242, 6, 18, '#5a4430', WOOD, 1, 1);
    },
    plan({ s, now }) {
      // 大马士革城里亮着的人家；城外等着绳子
      const k = ramp(s, 0.4, 5.4); sky(1); far(140, 0.8); damascus(240, 196, 0.86, now); ground(198, '#1b2442'); for (const [x, y] of [[150, 156], [196, 150], [292, 154], [340, 158], [384, 152]]) { haze(x, y, 22, 16, 0.9); light(x, y, 3.8, LAMP, 1); } SA(lerp(24, 92, k), 224, now, 8); [[-26, 236], [-46, 222], [-10, 250]].forEach(([e, y]) => one(lerp(24, 92, k) + e, y, FOE, 5, 1, now)); for (let m = 0; m < 3; m++) ropeCoil(162 + m * 62, 250 + (m % 2) * 8, 1.1, ramp(k, m * 0.2, 0.5 + m * 0.2)); rolled(100, 256, 0.9, 0.1);
    },
    flash({ s, now }) {
      const k = ramp(s, 1.7, 3.6), t = ramp(s, 0, 2.2), X = lerp(60, 176, t); way(now, 0.75); const a = 1 - ramp(s, 2, 3); if (a > 0) { SA(X, 226, now, 8, a); [[-30, 236], [-52, 226], [-70, 240]].forEach(([e, y]) => one(X + e, y, DIM, 5, a, now)); } flood(now, k); if (k > 0.3) fade(ramp(s, 2.4, 3.2), () => { pack(196, 250, 1.15, ramp(s, 2.8, 4.6)); staff(120, 262, 164, 246); });
    },
    fallen({ s, now }) {
      // 拉近：行囊倒在路边，信滚了出来，声音一圈圈从上面下来
      const k = ramp(s, 0.2, 4); day(0.6); far(110, 0.8); g.fillStyle = '#2f3046'; g.fillRect(L * 2, 126, 2500, 600); olive(40, 170, 1.1, now); olive(380, 160, 0.9, now); olive(-120, 176, 1.2, now); olive(520, 170, 1.2, now); road((t) => [lerp(L, R, t), 226 + Math.sin(t * 8) * 6], 96, 96); flood(now, 1); pack(lerp(200, 170, k), 236, 2.1, ramp(s, 0.4, 4.6)); staff(66, 268, 130, 246);  for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; g.beginPath(); g.arc(200, -110, 60 + q * 260, Math.PI * 0.24, Math.PI * 0.76); ink('255,252,240', 0.95 * k * Math.sin(Math.PI * q), 2.2); }
    },
    iam({ s, now }) {
      // 你迫害的那些人，和那片光是连着的：关在牢里的每一点，都有一根光丝接到上面
      const k = ramp(s, 0.4, 5.4); sky(1); far(150, 0.6); ground(186, '#1a2340'); haze(200, 20, 330, 150, 1.2); haze(200, 10, 160, 80, 1.2, '255,244,214'); A.beams(200, 24, 1, 20, 70, 28); [[54, 216], [128, 232], [200, 216], [272, 232], [346, 216]].forEach(([x, y], n) => { const q = ramp(k, n * 0.1, 0.5 + n * 0.1); y = 226; if (!n) { wall(L, 178, 1240, 64, '#222c4c', 14); box(L, 171, 1240, 8, '#4a5170', STONE, 1, 1.3); } box(x - 25, y - 32, 50, 44, '#27314f', STONE, 1, 1.4); one(x, y - 8, LAMP, 6, 1, now); haze(x, y - 8, 40 * q, 34 * q, q); for (let e = -18; e <= 18; e += 9) seg(x + e, y - 32, x + e, y + 12, '176,186,212', 0.95, 2); if (q > 0) trail((t) => [lerp(200, x, t), lerp(34, y - 34, t) + Math.sin(t * Math.PI) * 6], q, GOLD, 1.7, 0.035); });
    },
    mates({ s, now }) {
      const k = ramp(s, 0.4, 4.6); way(now, 0.6); flood(now, 1 - 0.8 * k); pack(254, 252, 1.1, 1); staff(176, 264, 214, 250); [[112, 222], [146, 236], [92, 240], [128, 256]].forEach(([x, y], n) => { one(x - 10 * k, y, LAMP, 6, 1, now); for (let m = 0; m < 3; m++) { const q = (now * 0.24 + m / 3 + n * 0.2) % 1; ring(x - 10 * k, y, 10 + q * 16, '255,246,220', 0.75 * (1 - q), 1.2); } }); one(214, 226, SAUL, 7, k, now);
    },
    blind({ s, now }) {
      // 周围的路、树、城一样样暗下去，只剩他自己
      const k = ramp(s, 0.4, 4); way(now, 0.6 * (1 - k)); g.fillStyle = `rgba(3,5,12,${0.965 * k})`; g.fillRect(L * 2, -500, 2500, 1300); one(200, lerp(240, 220, ramp(s, 0, 2)), SAUL, 8, lerp(1, 0.72, k), now);
    },
    led({ s, now }) {
      const k = ramp(s, 0, 6); day(0.4); far(140, 0.8); damascus(250, 200, 1.05, now); ground(202, '#232a46'); const P = (t) => [lerp(20, 246, t), lerp(262, 212, t)]; road((t) => (t < 0.5 ? [lerp(L, 20, t * 2), 262] : P(t * 2 - 1)), 30, 22); prints(P, k, DIM, 1.2, 0.06); const [x, y] = P(lerp(0.1, 0.94, k)); one(x + 18, y - 11, LAMP, 5.6, 1, now); one(x - 26, y - 4, LAMP, 5.4, 1, now); one(x - 44, y - 10, LAMP, 5, 1, now); SA(x - 4, y - 6, now, 6.6, 0.75); for (let m = 1; m < 5; m++) { ell(lerp(x - 4, x + 18, m / 5), lerp(y - 6, y - 11, m / 5), 1.2, 1.2); fill('rgba(255,236,190,0.95)'); }
    },
    three({ s, now }) {
      // 窗外白天黑夜来回三次；饼和水一直没有动
      const k = cl(s / 7), w = k < 1 ? 0.5 + 0.5 * Math.cos(k * 3 * TAU) : 1; chamber(now, { night: w, lit: 0.25, win: 90 }); g.fillStyle = 'rgba(6,9,20,0.4)'; g.fillRect(L * 2, -500, 2500, 1300); g.fillStyle = `rgba(150,184,236,${0.7 * (1 - w)})`; g.fillRect(67, 77, 46, 44); for (let n = 0; n < 3; n++) if (k > (n + 0.8) / 3) seg(256 + n * 12, 112, 258 + n * 12, 134, '255,232,176', 1, 2.6); mat(140, 246, 60); one(140, 216, SAUL, 7.6, 0.75, now); meal(272, 238, 1.2);
    },
    called({ s, now }) {
      const k = ramp(s, 0.4, 3.4); sky(1); far(150, 0.7); for (const [x, q] of [[-240, 1], [-110, 1.1], [20, 1], [340, 1.1], [470, 1], [600, 1.1]]) house(x, 196, q, now, { lit: 0.12 }); house(180, 200, 1.2, now, { lit: 0.6, up: 1 }); paving(200, '#1f2745'); haze(286, 40, 170 * k + 10, 110 * k + 10, 1.1 * k, HOLY); for (let n = 0; n < 5; n++) { const q = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(286, 20, 40 + q * 170, 1.4, 2.6); ink(HOLY, 0.95 * k * Math.sin(Math.PI * q), 1.6); } const x = lerp(180, 214, k); AN(x, lerp(208, 232, k), now, lerp(5, 8.4, k)); haze(x, 230, 60 * k, 40 * k, k, ANANIAS);
    },
    straight({ s, now }) {
      // 一条笔直的长街，两边是柱子，从城这头通到那头；有一户亮着
      const k = ramp(s, 0.4, 5.6); sky(1); far(120, 0.6); const H = 126, VX = 200, tt = (n) => 0.04 + 0.96 * ((9 - n) / 9) ** 2.1; shape([[-260, 300], [VX - 12, H], [VX + 12, H], [660, 300]]); g.closePath(); fill('#262e4c'); for (let n = 0; n < 9; n++) { const t = (n / 9) ** 2, y = lerp(H + 3, 300, t); seg(lerp(VX - 13, -260, t), y, lerp(VX + 13, 660, t), y, STONE, 0.25, 1); }
      for (const e of [-1, 1]) for (let n = 8; n >= 0; n--) { const t = tt(n), x = VX + e * lerp(20, 330, t), y = lerp(H + 4, 292, t), h = lerp(17, 230, t), w = lerp(2.4, 26, t); if (n < 8) { const t2 = tt(n + 1), x2 = VX + e * lerp(20, 330, t2), y2 = lerp(H + 4, 292, t2), h2 = lerp(17, 230, t2); quad([[x2, y2 - h2], [x, y - h], [x, y], [x2, y2]], n % 2 ? '#1b2544' : '#1f2a4c', STONE, 0.4, 1); if (n === 3 && e > 0) { const X = (q) => lerp(x2, x, q), Y = (q) => lerp(y2, y, q), M = (q) => lerp(h2, h, q); haze(X(0.5), Y(0.5) - M(0.5) * 0.25, 70 * k + 8, 60 * k + 8, k + 0.2); quad([[X(0.3), Y(0.3) - M(0.3) * 0.44], [X(0.7), Y(0.7) - M(0.7) * 0.44], [X(0.7), Y(0.7)], [X(0.3), Y(0.3)]], '#ffdc94', GOLD, 1, 1.4); one(X(0.5) - 12, Y(0.5) + 5, SAUL, 5, 1, now); } } box(x - w / 2, y - h, w, h, '#4a5474', STONE, 1, 1.2); box(x - w * 0.7, y - h, w * 1.4, h * 0.05, '#6a718c', STONE, 1, 1); }
      const P = (t) => [lerp(186, 292, t), lerp(284, 206, t)]; trail(P, k, GOLD, 2.4, 0.08); AN(...P(k * 0.86), now, lerp(8, 5.6, k));
    },
    doubt({ s, now }) {
      const k = ramp(s, 0.5, 4.6); sky(1); far(150, 0.6); ground(190, '#182140'); AN(lerp(214, 256, k), 228, now, 8); haze(110, 110, 150 * k, 100 * k, 0.9 * k, '200,70,56'); fade(k, () => { box(46, 92, 62, 72, '#27314f', STONE, 1, 1.5); one(76, 134, LAMP, 5, 0.8, now); for (let e = 54; e < 108; e += 10) seg(e, 92, e, 164, '176,186,212', 1, 2.2); W.chain(122, 92, 196, 92, 22); W.chain(122, 122, 196, 118, 22); rolled(146, 168, 1, 0.1); }); for (let n = 0; n < 7; n++) { const q = (now * 0.2 + n / 7) % 1; ell(lerp(246, 190, q), lerp(216, 150, q) - Math.sin(q * 3) * 14, 1.8, 1.8); fill(`rgba(${ANANIAS},${k * Math.sin(Math.PI * q)})`); }
    },
    vessel({ s, now }) {
      // 一只陶罐，光倒进去，再送到三处：外邦的城、王座、以色列人的帐篷
      const k = ramp(s, 0.3, 2.6), q = ramp(s, 2.8, 6.8); sky(1); far(150, 0.6); ground(176, '#182140'); haze(200, 60, 80, 120, 0.8 * (1 - q)); if (q < 1) for (let n = 0; n < 16; n++) { const u = (now * 0.4 + n / 16) % 1; ell(200 + (n % 3 - 1) * 2.4, -10 + u * 146, 2, 3.4); fill(`rgba(255,232,176,${0.95 * Math.sin(Math.PI * u) * (1 - ramp(q, 0, 0.3))})`); } haze(200, 186, 90 * k + 20, 76 * k + 20, k + 0.2); jar(200, 232, 92, 1); ell(200, 141, 14, 4.4); fill(`rgba(255,226,158,${0.2 + 0.8 * k})`); W.temple(62, 146, 84, 56, 1); fade(ramp(q, 0.1, 0.4), () => { A.ruler(200, 74, 10); }); for (const [x, y, z] of [[322, 146, 1.1], [362, 150, 0.95]]) { path([[x - 24 * z, y], [x - 8 * z, y - 26 * z], [x, y - 32 * z], [x + 8 * z, y - 26 * z], [x + 24 * z, y]]); g.closePath(); fill('#4a4038'); ink(STONE, 1, 1.3); path([[x - 6 * z, y], [x, y - 28 * z], [x + 6 * z, y]]); g.closePath(); fill('#ffd890'); } [[62, 146], [200, 96], [340, 146]].forEach(([x, y], n) => { if (n === 1) trail((t) => [200, lerp(134, 98, t)], q, GOLD, 2, 0.12); else trail((t) => [lerp(200, x, t), lerp(140, y, t) - Math.sin(t * Math.PI) * 30], q, GOLD, 2, 0.05); const e = ramp(q, 0.7, 1); haze(x, y - 26, 70 * e, 50 * e, 0.9); });
    },
    suffer({ s, now }) {
      // 前面的路上排着：石头、木棍、锁链、风浪里的船；一点橙光一站站走过去
      const k = ramp(s, 0.2, 6.8); sky(1); far(120, 0.6); ground(126, '#182140'); const P = curve([20, 262], [180, 270], [110, 170], [388, 146]); road(P, 26, 8); for (const [x, y, q] of [[58, 222, 1.1], [80, 216, 0.9], [70, 232, 0.8], [96, 226, 1]]) stone(x, y, q, x); for (const x of [176, 187, 198]) staff(x, 254, x + 20, 212); W.chain(222, 164, 298, 158, 22); g.save(); shape([[262, 250], [290, 204, R, 194], [R, 300], [280, 300, 262, 250]]); g.closePath(); g.clip(); K.water(0, 8, 0.4, 216); g.restore(); W.voyage(338, 224, 0.62, now * 1.8, 0.05); trail(P, k, GOLD, 1.8, 0.03); const [x, y] = P(k); one(x, y - 8, SAUL, lerp(8, 5.4, k), 1, now); const e = ramp(k, 0.8, 1); haze(388, 140, 60 * e, 40 * e, 1);
    },
    touch({ s, now }) {
      const k = ramp(s, 0.2, 4); chamber(now, { open: 0.7, lit: 0.6 }); mat(130, 248, 62); one(130, 214, SAUL, 8, 0.75, now); const x = lerp(344, 172, k); prints((t) => [lerp(344, 172, t), 232], k, ANANIAS, 1.2, 0.1); AN(x, 210, now, 7.8); const q = ramp(s, 3.8, 5.6); if (q > 0) { haze(150, 208, 80 * q, 50 * q, q, HOLY); for (let n = 0; n < 7; n++) { const u = (now * 0.5 + n / 7) % 1; ell(lerp(164, 140, u), 209 + Math.sin(n) * 5, 1.6, 1.6); fill(`rgba(${HOLY},${q * Math.sin(Math.PI * u)})`); } }
    },
    scales({ s, now }) {
      // 几片薄鳞落到地上；屋子一下子亮了
      const k = ramp(s, 1.6, 4.6); chamber(now, { open: 0.7, lit: 0.3 + 0.7 * k }); dark(0.5 * (1 - k)); haze(130, 206, 170 * k + 20, 100 * k + 20, k); mat(130, 250, 60); one(130, 208, SAUL, 8, 1 - k, now); one(130, 208, PAUL, 8.6, k, now); AN(172, 206, now, 7.4); [[208, 250, 0.3], [230, 260, -0.5], [252, 246, 0.9], [230, 238, -0.2], [276, 258, 0.2]].forEach(([x, y, r], n) => { const q = ramp(s, 0.5 + n * 0.25, 2.4 + n * 0.25); if (q > 0) at(lerp(146, x - 14, q), lerp(219, y, q), lerp(2.4, r, q), () => { g.scale(0.72, 0.72); shape([[-9, 0], [-7, -7, 0, -7.4], [8, -6, 9, 1], [4, 6, -2, 5.4], [-7, 5, -9, 0]]); g.closePath(); fill('#8d97b4'); ink('240,246,255', 1, 1.3); for (const m of [3.4, 6]) { g.beginPath(); g.arc(-8, 1, m + 3, -0.9, 0.7); ink('240,246,255', 0.7, 0.9); } }); });
    },
    eat({ s, now }) {
      const k = ramp(s, 0.4, 3), q = ramp(s, 3, 5.8); chamber(now, { open: 0.9, night: 0.3 }); quad([[40, 260], [62, 214], [190, 214], [212, 260]], '#59607c', STONE, 1, 1.8); for (let n = 1; n < 6; n++) { seg(lerp(62, 190, n / 6), 214, lerp(64, 188, n / 6), 221, STONE, 0.6, 1); seg(lerp(48, 204, n / 6), 251, lerp(40, 212, n / 6), 260, STONE, 0.6, 1); } quad([[56, 251], [73, 221], [179, 221], [196, 251]], '#24457a', STONE, 1, 1.4); quad([[73, 221], [179, 221], [182, 227], [70, 227]], '#142a52'); for (let n = 0; n < 3; n++) seg(90 + n * 26 + Math.sin(now + n) * 4, 230 + n * 5, 112 + n * 24 + Math.sin(now + n) * 4, 230 + n * 5, LAMP, 0.6, 1.1); const x = lerp(126, 270, q); haze(x, 206, 60 + 50 * q, 44 + 26 * q, 0.5 + 0.5 * q); paul(x, lerp(208, 208, q) + Math.sin(k * Math.PI) * 18 * (1 - q), now, lerp(6.6, 9.4, q)); if (q < 0.4) wet(126, 228, now, 1, LAMP); AN(206, 204, now, 6.8); quad([[226, 254], [234, 238], [322, 238], [332, 254]], '#5a4a34', '226,190,132', 1, 1.2); loaf(256, 245, 11); at(298, 245, 0, () => { const e = 7 * q; for (const d of [-1, 1]) { shape([[d * e, -5], [d * (e + 11), -6, d * (e + 11), 0], [d * (e + 10), 6, d * e, 5]]); g.closePath(); fill('#b98a4c'); ink('250,222,168', 1, 1); } });
    },
    preach({ s, now }) {
      const k = ramp(s, 0.4, 3.4); synagogue(now); haze(200, 196, 110 * k, 70 * k, k); paul(200, lerp(246, 200, k), now, 9); for (const d of [0.4, 1.3, 2.7]) say(200, 200, d, now + d, GOLD, k, 90, 16, 0.4); HALL.filter(([x]) => Math.abs(x - 200) > 36).forEach(([x, y], n) => one(x, y, n % 6 === 3 ? WOMAN : LAMP, 5, 1, now)); [[40, 144], [90, 142], [150, 144], [252, 144], [304, 142], [360, 144]].forEach(([x, y]) => one(x, y, LAMP, 4.4, 0.9, now));
    },
    same({ s, now }) {
      // 从前那个：绳子、信、暗橙；现在这个：站在会堂里的橙光加金点
      const k = ramp(s, 0.6, 4.8); synagogue(now, { read: 0 }); haze(86, 98, 90, 56, 0.9 * k, '200,70,56'); fade(k, () => { one(92, 88, SAUL, 7.4, 1, now); rolled(128, 108, 0.9, 0.2); ropeCoil(50, 112, 0.8); }); haze(310, 196, 80, 56, 0.9); paul(310, 196, now, 9); [[70, 226], [104, 246], [140, 228], [172, 250], [206, 230], [236, 254], [48, 252]].forEach(([x, y], n) => { one(x, y, LAMP, 5.4, 1, now); for (let m = 0; m < 4; m++) { const q = (now * 0.2 + m / 4 + n * 0.13) % 1, e = n % 2; ell(lerp(x, e ? 90 : 300, q), lerp(y - 6, e ? 104 : 200, q), 1.6, 1.6); fill(`rgba(${LAMP},${0.9 * k * Math.sin(Math.PI * q)})`); } });
    },
    prove({ s, now }) {
      // 一卷卷经书摊开，每一卷里都有一行亮起来，线都接到同一点金光
      const k = ramp(s, 0.4, 5.2); synagogue(now, { read: 0 }); [[70, 214], [152, 246], [262, 246], [336, 214]].forEach(([x, y], n) => { const q = ramp(k, n * 0.14, 0.4 + n * 0.14); scroll(x, y, 72, 34, 1, 0.92, 3); seg(x - 26, y + 1, lerp(x - 26, x + 26, q), y + 1, '255,206,90', q > 0 ? 1 : 0, 3); trail((t) => [lerp(x, 200, t), lerp(y - 18, 112, t) - Math.sin(t * Math.PI) * 10], q, GOLD, 1.8, 0.05); }); const e = ramp(s, 3, 5.4); haze(200, 104, 130 * e + 10, 80 * e + 10, 1.1 * e); jesus(200, 104, now, 7 + 2 * e, 0.3 + 0.7 * e); paul(200, 206, now, 8); [[30, 252], [378, 252], [16, 236], [392, 236]].forEach(([x, y]) => one(x, y, '190,170,190', 5, lerp(1, 0.55, k), now));
    },
    plot({ s, now }) {
      const k = ramp(s, 0.2, 4); chamber(now, { open: 0, lit: 0.2, win: 62 }); dark(0.4); haze(200, 226, 120, 60, 0.7, FOE); quad([[140, 240], [152, 220], [250, 220], [262, 240]], '#4a3428', WOOD, 1, 1.3); lamp(172, 222, now, 1, 0.9); sword(206, 230, 0.05, 0.9, k); [[118, 222], [136, 250], [176, 260], [226, 260], [268, 248], [286, 222], [244, 206], [160, 204]].forEach(([x, y], n) => { const q = lerp(1.7, 1, ramp(s, n * 0.1, 2.6 + n * 0.12)); one(200 + (x - 200) * q, 230 + (y - 230) * q, FOE, 5.4, 1, now); });
    },
    gates({ s, now }) {
      // 太阳和月亮轮着过，城门口的红光一直不走
      const k = cl(s / 6.6), T0 = Math.min(3.78, k * 4), u = T0 % 1, sunny = Math.floor(T0) % 2 === 0; day(sunny ? 0.7 * Math.sin(Math.PI * u) : 0); const x = lerp(20, 380, u), y = 120 - Math.sin(Math.PI * u) * 84; far(140, 0.8); if (sunny) A.sun2(x, y, 11); else moon(x, y, 1); damascus(200, 206, 1.02, now, sunny ? 0.2 : 1); ground(208, '#20284a'); for (const e of [-30, 30]) W.guard(200 + e, 240, 0.8, { c: FOE, r: 7 }); [[88, 236], [112, 250], [288, 250], [314, 236], [60, 250], [342, 252]].forEach(([a, c]) => { one(a, c, FOE, 5.4, 1, now); A.spear(a + 8, c + 12, 44, 0.04); });
    },
    basket({ s, now }) {
      const k = ramp(s, 0.4, 6.4); sky(1); moon(64, 48, 1); far(170, 0.6); ground(240, '#161f3a'); wall(150, 52, R - 150, 192, '#2f3a5a', 16); for (let e = 150; e < R; e += 26) box(e, 38, 15, 15, '#2f3a5a', STONE, 1, 1.2); wall(126, 30, 44, 214, '#364264', 16); box(214, 64, 40, 44, '#0a1022', STONE, 1, 1.6); g.fillStyle = 'rgba(246,206,128,0.6)'; g.fillRect(216, 66, 36, 40); one(226, 84, LAMP, 5, 1, now); box(206, 108, 56, 6, '#59607c', STONE, 1, 1.2); const y = lerp(126, 220, k), w = Math.sin(now * 1.2) * 3 * (1 - k), X = 234 + w; for (const e of [-15, 15]) seg(234 + e * 0.35, 110, X + e, y, '206,176,128', 1, 1.8); paul(X, y - 8, now, 6.4); shape([[X - 22, y], [X - 18, y + 24, X - 10, y + 24], [X + 10, y + 24], [X + 18, y + 24, X + 22, y]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.5); for (let n = 1; n < 4; n++) seg(X - 21 + n * 1.6, y + n * 6, X + 21 - n * 1.6, y + n * 6, '236,190,130', 0.6, 1); for (let n = -3; n <= 3; n++) seg(X + n * 5.6, y, X + n * 3.4, y + 24, '236,190,130', 0.45, 0.9); for (const [x, v] of [[330, 256], [356, 250]]) one(x, v, LAMP, 4.4, 0.8, now);
    },
    afraid({ s, now }) {
      const k = ramp(s, 0.6, 3.8); upper(now, { open: 0.5 }); paul(332, 216, now, 7.6); HALL.slice(0, 14).forEach(([x, y], n) => { const u = lerp(x * 0.86 + 6, 26 + ((x - 50) / 300) * 116, k); n === 2 ? peter(u, y, now, 6.4) : n === 5 ? john(u, y, now) : one(u, y, n % 5 === 3 ? WOMAN : LAMP, 5, 1, now); });
    },
    barnabas({ s, now }) {
      // 巴拿巴把他领到中间，讲路上那片光
      const k = ramp(s, 0.2, 3), q = ramp(s, 2.6, 5.6); upper(now, { open: 0.4 }); const x = lerp(330, 226, k); haze(200, 214, 130 * k, 60 * k, 0.8 * k); paul(x + 24, 220, now, 7.6); BA(x - 8, 216, now, 8); peter(112, 214, now, 6.8); john(84, 228, now); [[60, 212], [44, 244], [104, 250], [146, 256], [70, 260], [188, 262]].forEach(([u, v]) => one(u, v, LAMP, 5, 1, now)); fade(q, () => { haze(270, 92, 90, 60, 1.2, '255,240,204'); for (let n = 0; n < 11; n++) seg(236 + n * 7, 62 + (n % 3) * 7, 236 + n * 7, 84 + (n % 4) * 6, '255,250,232', 0.85, 1.4); pack(266, 122, 0.62, 1); }); for (let n = 0; n < 5; n++) { const u = (now * 0.24 + n / 5) % 1; ell(lerp(x - 8, 262, u), lerp(204, 130, u), 1.8, 1.8); fill(`rgba(${BARNABAS},${q * Math.sin(Math.PI * u)})`); }
    },
    argue({ s, now }) {
      const k = ramp(s, 2.6, 5.4); arcade(now, 0.35); paul(110, 214, now, 8.6); BA(66, 226, now, 6.4); one(84, 250, LAMP, 5, 1, now); say(110, 214, 0.05, now, PAUL, 1, 90, 14, 0.4); [[262, 206], [288, 226], [264, 246], [320, 210], [326, 244], [352, 226]].forEach(([x, y], n) => { const X = x - 24 * k; one(X, y, '206,214,170', 5.6, 1 - k, now); one(X, y, FOE, 5.8, k, now); if (n < 3) say(X, y, Math.PI, now + n, k > 0.5 ? FOE : '206,214,170', 1, 70, 12, 0.3); }); fade(k, () => { sword(256, 266, Math.PI + 0.1, 0.8); sword(320, 262, Math.PI - 0.15, 0.8); });
    },
    tarsus({ s, now }) {
      const k = ramp(s, 0.6, 6.6), x = lerp(236, 300, k), z = lerp(1.05, 0.5, k), y = lerp(208, 178, k); day(0.5); hills(150, 200, R + 200, 0.8); K.water(0, 6, 0.06, 156); fade(ramp(s, 3, 6), () => { haze(372, 138, 50, 26, 0.8); town(372, 150, 0.22, now, 1); }); W.voyage(x, y, z, now, ramp(s, 0.4, 2.4)); paul(x - 26 * z, y - 32 * z, now, 6.6 * lerp(1, 0.66, k)); quad([[L * 2, 206], [120, 206], [146, 224], [146, 330], [L * 2, 330]], '#2c3654', STONE, 0.95, 1.4); for (let n = 0; n < 4; n++) seg(L, 224 + n * 17, 146, 224 + n * 17, STONE, 0.3, 0.8); A.palace(20, 206, 0.72); for (const e of [-160, -280]) W.tileHouse(e, 206, 84, 50, 0.5); [[70, 224], [92, 236], [112, 226]].forEach(([u, v], n) => one(u, v, n ? LAMP : BARNABAS, 5.4, 1, now));
    },
    peace({ s, now }) {
      const k = ramp(s, 0.4, 6.4); day(0.75 * k); hills(110, L, R, 0.9); g.fillStyle = '#1c2846'; g.fillRect(L, 109, R - L, 500); [[60, 160, 0.44], [204, 150, 0.4], [338, 160, 0.44], [118, 246, 0.56], [290, 248, 0.56], [-120, 200, 0.5], [510, 200, 0.5], [640, 250, 0.5], [-250, 250, 0.5]].forEach(([x, y, q], n) => { const t = ramp(k, n * 0.05, 0.4 + n * 0.05); haze(x, y - 14, 80 * t, 46 * t, 0.9 * t); village(x, y, q, 0.15 + 0.85 * t, now, n); for (let m = 0; m < 8; m++) { const w = ramp(k, 0.2 + m * 0.09, 0.32 + m * 0.09); light(x - 44 + m * 12.5, y + 10 + (m % 3) * 5, 3.4, m % 4 === 2 ? WOMAN : LAMP, w); } });
    },
    lydda({ s, now }) {
      const t = 0.06 + 0.9 * ramp(s, 0, 6.4), P = curve([-20, 214], [110, 180], [170, 290], [318, 222]); day(0.55); far(136, 0.9); ground(142, '#1f2c48'); village(330, 208, 0.72, 0.5, now, 3); tufts(170, 100, now, 80); for (const [x, y, k] of [[60, 196, 0.7], [30, 260, 1.1], [232, 176, 0.6], [470, 236, 1], [-100, 230, 1]]) olive(x, y, k, now); road(P, 20, 14); prints(P, t, PETER, 1.3, 0.045); const [x, y] = P(t); peter(x, y - 8, now, 7.6); [[290, 236], [312, 244], [340, 238], [366, 244]].forEach(([u, v]) => one(u, v, LAMP, 4.6, 1, now));
    },
    eight({ s, now }) {
      const k = cl(s / 5.6); chamber(now, { open: 0.5, night: 0.4, lit: 0.4 }); pallet(150, 246, 0.86); one(146, 214, SICK, 7, 0.65, now); for (let n = 0; n < 8; n++) { const q = ramp(k * 8, n, n + 0.8); seg(232 + n * 10, 130, 233.5 + n * 10, 130 + 22 * q, '255,232,176', q, 2.4); } peter(lerp(344, 300, ramp(s, 2, 5)), 214, now, 7.4);
    },
    rise({ s, now }) {
      // 起来；席子卷好
      const k = ramp(s, 0.8, 3), q = ramp(s, 2.6, 5.4); chamber(now, { open: 0.7, night: 0.2, lit: 0.8 }); peter(286, 210, now, 8); say(286, 210, Math.PI, now, PETER, 1 - k * 0.6, 80, 14, 0.4); fade(1 - q, () => pallet(150, 246, 0.86)); if (q > 0) fade(q, () => at(lerp(80, 168, q), 246, -0.06, () => { g.beginPath(); g.roundRect(-34, -9, 68, 18, 8); fill('#6d5a38'); ink('236,206,150', 1, 1.5); for (const e of [-5, 0, 5]) seg(-30, e, 28, e, '236,206,150', 0.4, 0.8); ell(34, 0, 5, 9); fill('#5e4e34'); ink('236,206,150', 1, 1.3); ell(34, 0, 2.4, 4.6); ink('236,206,150', 1, 1); for (const e of [-16, 14]) seg(e, -9, e, 9, '170,92,64', 1, 2.6); })); haze(130, lerp(214, 194, k), 100 * k, 70 * k, k); one(lerp(146, 128, k), lerp(214, 196, k), k > 0.4 ? '216,255,214' : SICK, lerp(7, 9, k), lerp(0.65, 1, k), now);
    },
    sharon({ s, now }) {
      const k = ramp(s, 0.6, 5.6); day(0.7); hills(136, L, R, 0.9); g.fillStyle = '#24384a'; g.fillRect(L, 135, R - L, 500); village(80, 164, 0.34, 0.6, now); village(330, 162, 0.32, 0.6, now, 2); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 30], x = L + a * (R - L), y = 172 + c * 100; seg(x, y, x + Math.sin(now + n) * 1.4, y - 7 - d * 5, '130,190,150', 0.8, 1); ell(x + Math.sin(now + n) * 1.4, y - 8 - d * 5, 2.2, 1.9); fill(['#e8c0d8', '#f0dca0', '#d8785e'][n % 3]); } haze(200, 196, 120, 60, 0.9); one(200, 196, '216,255,214', 8.6, 1, now); peter(232, 204, now, 6.6); PLAIN.filter(([x, y]) => Math.hypot((x - 200) * 0.7, y - 200) > 34).forEach(([x, y], n) => { const q = ramp(k, Math.abs(x - 200) / 900, Math.abs(x - 200) / 900 + 0.4), u = lerp(x, 200 + (x - 200) * 0.86, k); one(u, y, LAMP, 4, 1 - q, now); if (q > 0) one(u, y, '255,234,184', 4.4, q, now); });
    },
    dorcas({ s, now }) {
      // 她在织机旁做衣服，一件件送给穷人
      const k = ramp(s, 0.2, 6), f = lerp(0.3, 0.9, k); chamber(now, { open: 0.6, night: 0.2, win: 40, door: 372 }); at(112, 206, 0, () => { g.scale(1.25, 1.25); for (const e of [-1, 1]) { seg(e * 24, 0, e * 24, -62, WOOD, 1, 3.4); seg(e * 24, -30, e * 34, 0, WOOD, 0.9, 2.2); } seg(-29, -60, 29, -60, WOOD, 1, 3.6); for (let n = -9; n <= 9; n++) { seg(n * 2.2, -58, n * 2.2, -8, LAMP, 0.7, 0.7); if (n % 3 === 0) { ell(n * 2.2, -5, 2.6, 3); fill('#9a6a4a'); ink('240,196,150', 1, 0.8); } } box(-20, -57, 40, 44 * f, '#6a86a8', '206,226,250', 1, 1); for (const q of [0.3, 0.6]) box(-20, -57 + 44 * f * q, 40, 3, '#e2c27a'); }); TA(174, 212, now, 8.4); haze(174, 212, 60, 40, 0.8, TABITHA); [[236, 226], [276, 250], [318, 228], [350, 254]].forEach(([x, y], n) => { const q = ramp(s, 1 + n * 0.9, 2.6 + n * 0.9); one(x, y - 14, n % 2 ? WOMAN : LAMP, 5, lerp(0.5, 1, q), now); if (q > 0) fold(lerp(174, x + 22, q), lerp(228, y + 4, q) - Math.sin(Math.PI * q) * 18, 0.6, n); });
    },
    died({ s, now }) {
      const k = ramp(s, 0.8, 4); upper(now, { open: 0.1 }); dark(0.35 * k); mat(200, 252, 90); A.snuff(200, 218, TABITHA, 8, k, now); W.bowl(330, 246, 34, '150,196,255', 0.8); fold(70, 246, 0.9, 1); fold(52, 262, 0.8, 0); lamp(300, 220, now, 0.6, 0.9);
    },
    two({ s, now }) {
      // 海边的约帕在西（左），吕大在内陆（右）
      const k = ramp(s, 0, 5.8); day(0.5); far(120, 0.8); g.fillStyle = '#121c38'; g.fillRect(L, 118, R - L, 20); K.water(0, 9, 0.04, 134); shape([[30, 122], [66, 156], [40, 220, 84, 300], [R, 300], [R, 122]]); g.closePath(); fill('#1f2b48'); ink(STONE, 0.7, 1.3); W.voyage(-30, 190, 0.5, now, 1); village(118, 178, 0.5, 0.7, now); village(326, 186, 0.46, 0.7, now, 3); const P = curve([134, 192], [190, 270], [260, 250], [318, 198]); road(P, 12, 10); tufts(200, 80, now, 40); const f = (t, e) => { const [x, y] = P(t); one(x, y - 7 - Math.abs(Math.sin(now * 7 + e)) * 4 * (k < 1 ? 1 : 0), LAMP, 5.4, 1, now); }; prints(P, k * 0.92, LAMP, 1, 0.05); f(k * 0.92, 0); f(Math.max(0, k * 0.92 - 0.07), 1); peter(334, 206, now, 7);
    },
    upstairs({ s, now }) {
      day(0.35); K.water(0, 4, 0.04, 150); hills(152, 260, R + 200, 0.5); ground(206, '#222a46'); for (const [x, k] of [[-300, 1], [-170, 1.1], [-50, 0.9], [440, 1], [570, 1.1], [690, 1]]) house(x, 214, k, now, { lit: 0.3 }); loft(232, 224, 1.36, now, 0.5); const P = stairs(232, 224, 1.36), t = 0.2 + cl(s / 6.4) * 0.84; [[0, LAMP, 5.2], [0.1, PETER, 7], [0.2, LAMP, 5.2]].forEach(([d, c, r]) => { const q = cl(t - d), [x, y] = P(q); one(x, y - 7, c, r, 1 - ramp(q, 0.96, 1), now); }); [[300, 244], [326, 252], [274, 254]].forEach(([x, y]) => one(x, y, WOMAN, 5, 1, now));
    },
    clothes({ s, now }) {
      const k = cl(s / 5.6); upper(now, { open: 0.2 }); mat(336, 238, 40); hollow(336, 212, 7, 1); peter(234, 208, now, 7.6); [[50, 244, 0.8, 0], [122, 252, 0.84, 1], [198, 254, 0.86, 4], [270, 260, 0.74, 3]].forEach(([x, y, q, c], n) => { const w = ramp(k, n * 0.2, 0.34 + n * 0.2); if (w > 0.01) at(x, y - 22 * q * (1 - w), 0, () => { g.scale(1, lerp(0.15, 1, w)); tunic(0, 0, q, c, w); }); }); [[12, 214], [86, 212], [160, 210], [106, 206], [300, 218]].forEach(([x, y], n) => { one(x, y, WOMAN, 5.6, 1, now); for (let m = 0; m < 2; m++) { const q = (now * 0.26 + m / 2 + n * 0.21) % 1; ell(x + 5, y + 4 + q * 13, 1.3, 2); fill(`rgba(150,196,255,${0.95 * Math.sin(Math.PI * q)})`); } });
    },
    kneel({ s, now }) {
      const k = ramp(s, 0.2, 2.4), q = ramp(s, 2.4, 4.6); upper(now, { open: 0.4 * (1 - k) + 0.05 }); [[270, 214], [300, 226], [326, 212], [246, 230]].forEach(([x, y]) => one(lerp(x, 352, k), lerp(y, 200, k), WOMAN, 5, 1 - k, now)); mat(140, 248, 72); hollow(140, 218, 8, 1); peter(248, lerp(212, 238, q), now, 8); for (let m = 0; m < 12; m++) { const u = (now * 0.13 + m / 12) % 1; ell(248 + Math.sin(u * 6) * 5, 226 - u * 190, 2, 2); fill(`rgba(255,236,190,${0.95 * q * Math.sin(Math.PI * u)})`); } tunic(20, 252, 0.6, 1);
    },
    alive({ s, now }) {
      const k = ramp(s, 0.4, 2.8), q = ramp(s, 3, 5.8); upper(now, { open: 0.2 + 0.7 * q }); haze(140, lerp(218, 208, k), 150 * k, 90 * k, k); mat(140, 250, 72); hollow(140, 218, 8, 1 - k); TA(140, lerp(218, 206, k), now, lerp(4, 9.6, k), k); peter(190, 212, now, 7.6); tunic(20, 252, 0.6, 1); [[350, 210], [364, 222], [352, 230], [372, 212], [360, 240]].forEach(([x, y], n) => { const w = ramp(q, n * 0.12, 0.5 + n * 0.12); one(lerp(x, [236, 262, 240, 292, 278][n], w), lerp(y, [226, 214, 250, 232, 254][n], w), n % 2 ? LAMP : WOMAN, 5.4, ramp(w, 0, 0.2), now); });
    },
    joppa({ s, now }) {
      const k = ramp(s, 0.4, 5.6); seaside(now, { day: 0.55, lit: 0.8 }); peter(200, 224, now, 7.6); haze(200, 222, 60, 36, 0.8, PETER); one(292, 232, '214,190,160', 6, 1, now); for (let n = 0; n < 22; n++) { const [a, c] = RND[n + 66], x = L + 60 + n * 52 + a * 20, y = 244 + c * 24, q = ramp(k, Math.abs(x - 200) / 620, Math.abs(x - 200) / 620 + 0.2); if (Math.abs(x - 200) < 30) continue; one(x, y, LAMP, 4.4, 1 - q, now); if (q > 0) { haze(x, y, 26 * q, 18 * q, q); one(x, y, '255,232,176', 4.8, q, now); } } W.voyage(-70, 186, 0.55, now, 1); W.voyage(60, 178, 0.4, now, 1);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
