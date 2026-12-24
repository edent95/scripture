// 《使徒行传》第 11 章故事版的画面：彼得在耶路撒冷把事情从头讲一遍；安提阿的大城；饥荒的消息和捐出去的钱。
// 光的说法照第 1 章。彼得讲的是第 10 章的事，这里换成他讲的样子：小小一幕一幕、走兽排开来看、两边一样的火。说希腊话的人 青绿 GREEK，亚迦布 橄榄黄绿 AGABUS。
//
// ── antiochProps(K)：第 11、13、14 章共用（已经并好 feastProps）──
//   antioch(now, { d, lit }) 安提阿：山坡上的大城，城前一条河，地在 y=214；coastMap(now, { d }) 从犹太到叙利亚的海岸，海在左、塞浦路斯在海里
//   PT 地图上各地的位置；chest(x, y, k, fill) 收捐款的大陶盆；ears(x0, x1, y, h, k, now) 一片麦子，k 从青黄到枯死
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { BARNABAS, CORNELIUS, DIM, FOE, HOLY, PETER, PHAR, RND, SAUL, STONE, WOMAN, WOOD, scatter } from './acts-8.js';
import { KIN, SERV, feastProps } from './acts-10.js';

export const GREEK = '150,232,206', AGABUS = '200,220,130', WARM = '255,232,184';
export const PT = { jer: [262, 268], joppa: [214, 250], caes: [222, 222], tyre: [238, 178], sidon: [246, 156], ant: [290, 66], tarsus: [196, 34], cyp: [104, 132] };

export function antiochProps(K) {
  const A = feastProps(K), { g, at, ell, fill, hills, ink, path, seg } = K, { box, day, ground, quad, shape, town, wall, haze, one } = A;
  const antioch = (now, { d = 0.4, lit = 0.6 } = {}) => {
    day(d); shape([[L, 168], [-200, 120, -60, 108], [80, 40, 190, 34], [330, 30, 420, 96], [560, 120, R, 150], ]); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill('#1c2848'); ink(STONE, 0.7, 1.3);
    for (const [x, y, k] of [[-300, 172, 0.7], [-110, 168, 0.72], [500, 168, 0.72], [690, 172, 0.7], [60, 166, 0.66], [340, 166, 0.66], [200, 166, 0.86]]) town(x, y, k, now, lit, { shrine: x === 200 ? 1 : 0 });
    quad([[L * 2, 172], [R * 2, 172], [R * 2, 206], [L * 2, 206]], '#1d3a68', STONE, 0.7, 1.2); for (let n = 0; n < 16; n++) { const x = ((RND[n][0] * 1240 + now * 9) % 1240) + L; seg(x, 178 + (n % 5) * 5, x + 34, 178 + (n % 5) * 5, '150,196,255', 0.5, 1); }
    ground(206, '#22294a', 1); };
  const coastMap = (now, { d = 0.25 } = {}) => {
    day(d); K.water(0, 12, 0.02, 6); g.fillStyle = 'rgba(14,30,62,0.5)'; g.fillRect(L * 2, 4, 2500, 500);
    const C = [[70, 6], [150, 30], [206, 48], [252, 44], [262, 84], [246, 120], [234, 160], [222, 200], [206, 246], [186, 300]]; path([...C, [R, 400], [R, 6]]); g.closePath(); fill('#22304f'); path(C); ink(STONE, 1, 1.8);
    shape([[44, 138], [50, 122, 76, 122], [96, 112, 118, 118], [140, 116, 160, 102], [156, 116, 142, 126], [146, 140, 122, 146], [110, 158, 88, 150], [60, 156, 44, 138]]); g.closePath(); fill('#22304f'); ink(STONE, 1, 1.6);
    for (const [x, y, h] of [[330, 110, 22], [352, 118, 18], [336, 168, 18], [360, 176, 22], [130, 18, 12], [340, 230, 16], [470, 140, 26], [500, 150, 20]]) { path([[x - h, y], [x, y - h], [x + h, y]]); ink(STONE, 0.5, 1.2); } };
  const chest = (x, y, k = 1, n = 0) => at(x, y, 0, () => { g.scale(k, k); ell(0, -24, 36, 8); fill('#2a1c18'); for (let m = 0; m < Math.floor(n); m++) { const w = m < 9 ? 9 : m < 15 ? 6 : 3, r = m < 9 ? 0 : m < 15 ? 1 : 2, c = m < 9 ? m : m < 15 ? m - 9 : m - 15; A.coin((c - (w - 1) / 2) * 7, -23 - r * 5, 4.4); } shape([[-36, -24], [-34, -4, -14, 0], [0, 2, 14, 0], [34, -4, 36, -24], [30, -15, 0, -15], [-30, -15, -36, -24]]); g.closePath(); fill('#7a4a34'); ink('240,196,150', 1, 1.6); shape([[-33, -13], [0, -3, 33, -13]]); ink('240,196,150', 0.6, 1.1); });
  const ears = (x0, x1, y, h, k, now) => { for (let x = x0, n = 0; x < x1; x += 9, n++) { const [a, c] = RND[n % 240], H = h * (0.8 + a * 0.35), b = k * (0.7 + c * 0.6), tx = x + Math.sin(now + n) * 2 * (1 - k) + b * H * 0.42, ty = y - H * (1 - b * 0.34), col = k < 0.5 ? '236,206,110' : '134,112,92'; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - H * 0.7, tx, ty); ink(col, 0.9, 1.3); at(tx, ty, b * 1.5 + 0.15, () => { for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(e * 2.2, -m * 4, lerp(2, 1.1, k), lerp(3, 2.2, k), e * 0.5); fill(`rgba(${col},0.95)`); } }); } };
  return { ...A, antioch, chest, coastMap, ears };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('外族人也接受了上帝的道', 'news', 6.5),
  b('还和他们一起吃饭', 'dispute', 6.5),
  b('从头开始', 'order', 7.5),
  b('四个角吊着', 'down', 6.5),
  b('四脚的牲畜、野兽', 'kinds', 7),
  b('宰了吃', 'eat', 6),
  b('从来没有进过我的口', 'never', 7.5),
  b('又都被拉回天上去', 'up', 7),
  b('有三个人站在', 'door', 6),
  b('不要犹豫', 'spirit', 6.5),
  b('这六位弟兄', 'six', 7),
  b('怎样看见天使', 'told', 7),
  b('正像当初降在我们身上一样', 'same', 7),
  b('约翰是用水施洗', 'john', 7),
  b('能拦住上帝呢', 'hinder', 7),
  b('只把荣耀归给上帝', 'glory', 7),
  b('分散出去的人', 'scatter', 7.5),
  b('他们只对犹太人讲这道', 'only', 6.5),
  b('也对说希腊话的人讲', 'greek', 7),
  b('主的手与他们同在', 'many', 7),
  b('他们就派巴拿巴到安提阿去', 'send', 6.5),
  b('看见上帝的恩典，就很欢喜', 'grace', 7),
  b('到大数去找扫罗', 'seek', 7.5),
  b('足足有一年', 'year', 8),
  b('门徒被称为「基督徒」', 'name', 6.5),
  b('有几位先知从耶路撒冷', 'seers', 6.5),
  b('普天下将有大饥荒', 'famine', 7),
  b('革老丢在位的时候', 'claudius', 7),
  b('各人照自己的力量捐钱', 'give', 7),
  b('把钱托给巴拿巴和扫罗', 'carry', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const HALL = scatter(18, 46, 350, 214, 264, 1117, 26), CITY = scatter(70, L, R, 222, 280, 1121, 18);

const sets = (K) => {
  const A = antiochProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { W, angel, antioch, arcade, box, breath, chest, coastMap, coin, curve, day, ears, fade, far, ground, hall, haze, house, jesus, john, kin, lamp, loaf, mat, one, paul, paving, peter, prints, quad, road, rolled, room, say, scroll, seaside, shape, sheet, stone, sun2, synagogue, tongue, town, trail, tufts, upper, village, walkers, wall } = A;
  const CR = (x, y, now, r = 7.6, a = 1) => one(x, y, CORNELIUS, r, a, now), BA = (x, y, now, r = 7.4, a = 1) => one(x, y, BARNABAS, r, a, now), AG = (x, y, now, r = 7.6, a = 1) => one(x, y, AGABUS, r, a, now);
  const JUD = [[70, 214], [44, 240], [92, 250], [320, 212], [352, 238], [308, 252], [126, 262], [274, 264]];
  const jud = (now, c = LAMP, a = 1) => JUD.forEach(([x, y]) => one(x, y, c, 5.4, a, now));
  const three = (x, y, now, step = 0) => [[0, 0, SERV], [-22, 8, SERV], [-10, 22, FOE]].forEach(([u, v, c], n) => { one(x + u, y + v - Math.abs(Math.sin(now * 6 + n)) * 2.4 * step, c, 5.6, 1, now); if (n === 2) A.spear(x + u + 8, y + v + 12, 40, 0.05); });
  const dots = (now, P, c, k = 1, n = 8, v = 0.22, r = 1.8) => { for (let m = 0; m < n; m++) { const u = (now * v + m / n) % 1, [x, y] = P(u); ell(x, y, r, r); fill(`rgba(${c},${0.95 * k * Math.sin(Math.PI * u)})`); } };
  const place = ([x, y], k, now, z = 0.17) => { haze(x, y - 5, 34 * k, 22 * k, k); town(x, y, z, now, 0.2 + 0.8 * k); };
  return {
    news({ s, now }) {
      const k = ramp(s, 0.3, 5.6); day(0.45); hills(118, L, R, 0.8); g.fillStyle = '#1d2946'; g.fillRect(L, 117, R - L, 500); K.water(0, 1, 0.03, 118); g.fillStyle = '#1d2946'; g.fillRect(130, 117, R, 500); shape([[130, 117], [120, 170, 60, 210], [20, 250, 10, 300]]); g.lineTo(R, 300); g.lineTo(R, 117); g.closePath(); fill('#1d2946'); ink(STONE, 0.9, 1.4); town(160, 154, 0.4, now, 1, { shrine: 1 }); haze(160, 140, 70, 36, 1, CORNELIUS); [[250, 172], [330, 196], [150, 222], [240, 232], [322, 258], [470, 180], [560, 240]].forEach(([x, y], n) => { const q = ramp(k, 0.1 + n * 0.09, 0.4 + n * 0.09); trail((t) => [lerp(166, x, t), lerp(146, y - 14, t) - Math.sin(t * Math.PI) * 16], q, CORNELIUS, 1.6, 0.06); const e = ramp(q, 0.8, 1); haze(x, y - 10, 60 * e, 34 * e, e); village(x, y, 0.27, 0.05 + 0.95 * e, now, n); }); A.jerusalem(80, 284, 0.24, now);
    },
    dispute({ s, now }) {
      // 众人对着他说；他们说的那张席子：外族人和他一同吃
      const k = ramp(s, 0.4, 4); upper(now, { open: 0.3 }); peter(200, 232, now, 8); JUD.forEach(([x, y], n) => { const q = lerp(1.15, 0.94, k), X = 200 + (x - 200) * q; one(X, y, '206,214,240', 5.6, 1, now); dots(now + n * 0.3, (u) => [lerp(X, 200, u * 0.86), lerp(y, 232, u * 0.86)], '206,214,240', k, 4); }); fade(k, () => { haze(266, 92, 90, 50, 0.9, '250,196,190'); A.meal(266, 100, 0.9); for (const [x, y] of [[222, 88], [246, 80], [286, 80], [310, 88]]) one(x, y, KIN, 4.6, 1, now); peter(266, 76, now, 5.4); });
    },
    order({ s, now }) {
      // 一件接一件：房顶、大布、三个人、天使、落下来的火
      const k = cl(s / 6.4); upper(now, { open: 0.2 }); g.fillStyle = 'rgba(10,14,34,0.9)'; g.fillRect(L * 2, 20, 2500, 174); jud(now); peter(200, 224, now, 8.4); const X = [40, 120, 200, 280, 360]; X.forEach((x, n) => { const q = ramp(k * 5, n, n + 0.8); haze(x, 96, 46 * q, 46 * q, 0.7 * q); if (n < 4) trail((t) => [lerp(x + 26, x + 54, t), 130], ramp(k * 5, n + 0.7, n + 1.1), GOLD, 1.6, 0.25); fade(q, () => { if (n === 0) { box(x - 24, 96, 48, 30, '#26345a', STONE, 1, 1.4); box(x - 27, 92, 54, 5, '#59607c', STONE, 1, 1); box(x - 6, 106, 12, 20, '#ffd890'); peter(x, 84, now, 5); } if (n === 1) { g.save(); sheet(x, 116, 0.2, now, { top: -330, beasts: 0 }); g.restore(); A.ox(x - 9, 112, 0.2, 0); A.bird(x + 10, 98, 0.5, now * 6); } if (n === 2) { box(x - 16, 72, 32, 54, '#0a1022', GOLD, 1, 1.5); for (const [u, v, c] of [[-24, 118, SERV], [-8, 122, SERV], [10, 120, FOE]]) one(x + u, v, c, 4.4, 1, now); } if (n === 3) { angel(x + 6, 88, now, 1, 0.42); CR(x - 18, 118, now, 4.8); } if (n === 4) for (const [u, v] of [[-18, 116], [0, 122], [18, 116]]) { one(x + u, v, KIN, 4.2, 1, now); tongue(x + u, v - 6, 1, now + u); } }); });
    },
    down({ s, now }) {
      // 从远处的高天下来，越来越近，一直来到他跟前
      const k = ramp(s, 0.2, 5.8), z = lerp(0.12, 1.16, k); day(0.4); K.water(0, 7, 0.05, 170); shape([[L, 236], [40, 226, 200, 222], [320, 220, R, 228], [R, 700], [L, 700]]); g.closePath(); fill('#262e4c'); ink(STONE, 0.8, 1.2); village(-140, 236, 0.8, 0.6, now); village(560, 232, 0.8, 0.6, now, 2); haze(lerp(250, 206, k), lerp(20, 130, k), 100 + 160 * k, 60 + 60 * k, 1, HOLY); sheet(lerp(250, 206, k), lerp(26, 214, k), z, now, { beasts: 0, top: -520 / z }); peter(200, 256, now, 7.6);
    },
    kinds({ s, now }) {
      // 他定睛细看：一样一样看清楚
      const k = cl(s / 5.6); sky(1); quad([[L * 2, -500], [R * 2, -500], [R * 2, 700], [L * 2, 700]], '#cfc7b2'); for (let n = -20; n < 44; n++) seg(n * 26, -500, n * 26, 700, '120,112,110', 0.2, 1); for (let n = 0; n < 16; n++) seg(L * 2, n * 22, R * 2, n * 22 + 4, '120,112,110', 0.2, 1); const S = [[60, 116, 1.25, () => A.ox(0, 0, 0.78, 0)], [168, 116, 0, () => A.sheep(0, 0, 1.1, 0)], [262, 118, 0, () => A.goat(0, 0, 1.1, 1, now)], [350, 118, 0, () => A.pig(0, 0, 1, -1)], [80, 206, 0, () => A.lion(0, 0, 0.9, now)], [214, 206, 0, () => A.camel(0, 0, 0.95, 1, now)], [334, 206, 0, () => A.deer(0, 0, 0.8, now, 0)], [90, 262, 0, () => A.snake(-40, 50, 0, now)], [250, 262, 0, () => A.lizard(0, 0, 1.5, now)], [60, 40, 0, () => A.eagle(0, 0, 0.8, now)], [200, 34, 0, () => A.dove(0, 0, 0.55, now)], [330, 56, 0, () => A.stork(0, 0, 0.8, now)], [-120, 116, 0, () => A.camel(0, 0, 0.8, 1, now)], [-260, 206, 0, () => A.ox(0, 0, 0.8, 0)], [-110, 220, 0, () => A.sheep(0, 0, 1.2, 0)], [500, 118, 0, () => A.lion(0, 0, 0.8, now)], [630, 206, 0, () => A.camel(0, 0, 0.9, -1, now)], [500, 220, 0, () => A.pig(0, 0, 1, 1)]]; S.forEach(([x, y, , f], n) => fade(ramp(k * 12, (n % 12) * 0.95, (n % 12) * 0.95 + 1.4), () => at(x, y, 0, () => { ell(0, 1, 34, 4); fill('rgba(70,60,60,0.25)'); f(); }))); 
    },
    eat({ s, now }) {
      const k = ramp(s, 0.6, 4.6); sky(1); far(150, 0.6); ground(182, '#232b49'); haze(200, 0, 300 * k + 20, 100 * k + 20, 1.1 * k, HOLY); for (let n = 0; n < 5; n++) { const q = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(200, -90, 60 + q * 260, Math.PI * 0.28, Math.PI * 0.72); ink('255,250,232', 0.95 * k * Math.sin(Math.PI * q), 1.9); } A.goat(300, 212, 1.1, -1, now); A.pig(352, 240, 1, -1); A.oven(100, 226, 1.2, now); quad([[166, 262], [176, 244], [250, 244], [260, 262]], '#5a4a34', '226,190,132', 1, 1.2); at(lerp(150, 212, k), 252, -0.06, () => { quad([[0, -3], [24, -4], [33, 0], [24, 4], [0, 3]], '#8a94b4', LAMP, 1, 1.2); box(-15, -3, 15, 6, '#6a4a30', WOOD, 1, 1); }); peter(200, 218, now, 7.6);
    },
    never({ s, now }) {
      // 先是他分开的：一边可以吃，一边不可以；后来天上的光一样照在两边
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 3.4, 6.6); sky(1); far(120, 0.5); ground(128, '#232b49'); quad([[24, 214], [40, 150], [186, 150], [188, 214]], '#4a4a5c', STONE, 1, 1.4); quad([[212, 214], [214, 150], [360, 150], [376, 214]], '#4a4a5c', STONE, 1, 1.4); loaf(64, 200, 11); A.fish(104, 198, 0.62, now); A.sheep(150, 204, 0.86, 0); A.ox(82, 172, 0.42, 0); A.pig(246, 206, 0.8, -1); A.lizard(312, 202, 0.95, now); A.camel(270, 172, 0.4, -1, now); A.eagle(330, 160, 0.4, now); for (let n = 0; n < 7; n++) if (n / 7 < k) { const a = 1 - ramp(q, 0.3, 0.8); fade(a, () => stone(200, 148 + n * 12, 0.62, n)); } if (q > 0) { haze(290, 180, 190 * q, 90 * q, 1.1 * q); haze(200, 176, 300 * q, 90 * q, 0.7 * q); for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 20], u = (now * 0.2 + c) % 1; ell(30 + a * 340, lerp(-10, 200, u), 1.7, 2.8); fill(`rgba(255,240,196,${0.95 * q * Math.sin(Math.PI * u)})`); } } peter(lerp(110, 96, k), 246, now, 7.8);
    },
    up({ s, now }) {
      const k = cl(s / 6.2); day(0.35); K.water(0, 4, 0.05, 196); ground(230, '#262e4c'); haze(200, -10, 300, 100, 1.1, HOLY); for (let n = 0; n < 3; n++) { const q = ramp(k * 3, n * 0.8, n * 0.8 + 1.5); if (q > 0 && (q < 1 || n === 2)) sheet(200, lerp(218, n === 2 ? 44 : -70, q), lerp(1, n === 2 ? 0.3 : 0.2, q), now, { clean: 1, top: -900 }); } peter(200, 254, now, 7.6);
    },
    door({ s, now }) {
      const k = ramp(s, 0.2, 3.6); day(0.4); wall(L, 40, 1240, 150, '#26345a', 13); box(L, 30, 1240, 11, '#59607c', STONE, 1, 1.4); for (let n = -9; n < 18; n++) { ell(n * 44 + 20, 56, 4, 4); fill('#7a5a3a'); ink(WOOD, 0.8, 0.9); } paving(190, '#2a3048'); box(158, 78, 84, 112, '#0a1022', GOLD, 1, 2); box(161, 81, 78, 109, 'rgba(246,206,128,0.75)'); box(148, 68, 104, 11, '#6a4e34', WOOD, 1, 1.4); for (const e of [70, 310]) box(e, 96, 24, 24, 'rgba(246,206,128,0.6)', GOLD, 1, 1.3); A.hide(24, 222, 1.1, 1); A.hide(382, 226, 1.1, 0); peter(200, 176, now, 8); [[130, 226, SERV], [176, 244, SERV], [232, 240, FOE]].forEach(([x, y, c], n) => { const q = ramp(k, n * 0.12, 0.7 + n * 0.12), X = lerp(x - 230, x, q); prints((t) => [lerp(x - 230, x, t), y + 9], q, c, 1.1, 0.09); one(X, y, c, 7.4, 1, now); if (n === 2) A.spear(X + 13, y + 14, 62, 0.04); });
    },
    spirit({ s, now }) {
      // 前面的路本来一片雾；风一吹，路清楚了
      const k = ramp(s, 1, 5.2); day(0.45); far(140, 0.8); ground(146, '#22304c'); const P = curve([150, 262], [230, 230], [130, 190], [280, 150]); road(P, 40, 7); town(300, 150, 0.32, now, 0.3 + 0.7 * k, { shrine: 1 }); tufts(160, 100, now, 60); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 80]; haze(80 + a * 260 + (n % 2 ? 1 : -1) * 190 * k, 168 + c * 50, 90, 30, 1.2 * (1 - k), '120,130,170'); } breath(now, ramp(s, 0.2, 2.6), 160, 226, { w: 130, top: -60, n: 14 }); trail(P, k, GOLD, 1.8, 0.045); peter(150, 244, now, 8.4); three(212, 236, now);
    },
    six({ s, now }) {
      // 六点蓝白的光，一个一个跟着他进了那道门
      const k = cl(s / 6); day(0.4); wall(L, 60, 1240, 126, '#4c2c3a', 13); quad([[L * 2, 34], [R * 2, 34], [R * 2, 60], [L * 2, 60]], '#5e382c', '240,196,140', 1, 1.4); for (let n = -30; n < 60; n++) seg(n * 18, 34, n * 18, 60, '240,196,140', 0.45, 0.9); paving(186, '#2a2f4c'); for (const e of [232, 352]) { box(e - 9, 60, 18, 126, '#6a5a62', '255,232,206', 1, 1.3); box(e - 13, 178, 26, 9, '#7a6a70', '255,232,206', 1, 1); } box(254, 82, 76, 104, '#0c1024', '255,232,206', 1, 1.6); box(257, 85, 70, 101, `rgba(255,214,150,${0.4 + 0.5 * k})`); haze(292, 160, 110, 70, 0.8, '255,214,160'); const P = curve([-120, 250], [80, 262], [230, 250], [292, 176]); for (let n = 6; n >= 0; n--) { const t = cl(k * 1.5 - n * 0.085), [x, y] = P(t), a = 1 - ramp(t, 0.96, 1); if (n) one(x, y - 8, LAMP, 6.2, a, now); else peter(x, y - 8, now, 8, a); } prints(P, cl(k * 1.4), PETER, 1.1, 0.035); for (let n = 0; n < 6; n++) { const t = cl(k * 1.5 - (n + 1) * 0.085); if (t >= 0.96) one([268, 284, 302, 318, 276, 310][n], [132, 150, 128, 146, 168, 166][n], LAMP, 5, 1, now); }
    },
    told({ s, now }) {
      // 他家里的天使，一根光丝牵到海边那一家，再牵回来，全家都亮了
      const k = ramp(s, 0.2, 3), q = ramp(s, 3, 6.2); sky(1); K.water(0, 6, 0.03, 60); shape([[104, 60], [130, 120, 116, 180], [130, 240, 150, 300]]); g.lineTo(R, 300); g.lineTo(R, 60); g.closePath(); fill('#22304f'); ink(STONE, 1, 1.6); box(180, 46, 176, 78, '#4c2c3a', '255,232,206', 1, 1.6); quad([[168, 46], [186, 30], [350, 30], [368, 46]], '#5e382c', '240,196,140', 1, 1.4); for (const e of [184, 340]) box(e, 50, 12, 74, '#6a5a62', '255,232,206', 1, 1); angel(300, 74, now, 1, 0.6); CR(232, 96, now, 7); house(206, 256, 1, now, { lit: 0.2 + 0.8 * k, stair: -1 }); A.hide(286, 260, 0.66, 0); peter(206, 196, now, 6.6); trail((t) => [lerp(214, 178, t) - Math.sin(t * Math.PI) * 40, lerp(106, 196, t)], k, HOLY, 2, 0.05); trail((t) => [lerp(226, 262, t) + Math.sin(t * Math.PI) * 44, lerp(196, 116, t)], q, PETER, 2, 0.05); haze(262, 100, 130 * q, 50 * q, q); for (let n = 0; n < 8; n++) one(212 + n * 17, 110 + (n % 2) * 8, n % 5 === 3 ? WOMAN : KIN, 4, lerp(0.35, 1, q), now);
    },
    same({ s, now }) {
      // 左边是当初在耶路撒冷的楼上，右边是哥尼流家里：一样的火
      const k = ramp(s, 0.2, 2.4), q = ramp(s, 3, 5.6); sky(1); g.fillStyle = '#1b2442'; g.fillRect(L * 2, 20, 2500, 500); wall(L, 40, 610, 150, '#1f2b4c', 13); seg(L, 40, 190, 40, WOOD, 1, 3); box(210, 40, 610, 150, '#4c2c3a'); seg(210, 40, R, 40, '240,196,140', 1, 4); for (const e of [232, 372]) box(e - 7, 42, 14, 148, '#6a5a62', '255,232,206', 1, 1.1); g.fillStyle = '#2a2f4c'; g.fillRect(L * 2, 190, 2500, 300); seg(L, 190, R, 190, STONE, 0.8, 1.2); box(190, 20, 20, 400, '#0c1226', STONE, 1, 1.4); for (const [e, a, c] of [[0, k, LAMP], [212, q, KIN]]) { haze(96 + e, 150, 100 * a, 100 * a, a, HOLY); [[30, 216], [64, 234], [98, 214], [132, 236], [164, 216], [46, 256], [116, 260]].forEach(([x, y], n) => { one(x + e, y, c, 6, lerp(0.6, 1, a), now); tongue(x + e, y - 9, 1.15 * ramp(a, n * 0.05, 0.6 + n * 0.05), now + n); }); for (let n = 0; n < 12; n++) { const [h, i] = RND[n + 9], u = (now * 0.25 + i) % 1; seg(24 + h * 150 + e, 50 + u * 130, 24 + h * 150 + e + 6, 62 + u * 130, HOLY, 0.8 * a * Math.sin(Math.PI * u), 1.4); } }
    },
    john({ s, now }) {
      const k = ramp(s, 0.2, 2.4), q = ramp(s, 3, 6); day(0.4); far(130, 0.8); ground(136, '#232e4a'); shape([[40, 136], [96, 180, 60, 230], [40, 270, 60, 310]]); g.lineTo(178, 310); shape2(); fill('#24457a'); function shape2() { g.quadraticCurveTo(150, 260, 168, 220); g.quadraticCurveTo(180, 176, 84, 136); g.closePath(); } for (let n = 0; n < 7; n++) seg(84 + n * 5 + Math.sin(now + n) * 5, 170 + n * 18, 132 + n * 4 + Math.sin(now + n) * 5, 170 + n * 18, LAMP, 0.6, 1.2); A.reeds?.(26, 250, 1, now); haze(112, 208, 70 * k, 40 * k, k, LAMP); one(112, lerp(196, 218, k), LAMP, 6.4, 1, now); A.wet(112, 226, now, k, LAMP); one(64, 190, '244,156,88', 7, 1, now); breath(now, q, 300, 214, { w: 170, top: -100, n: 20 }); [[250, 214], [286, 232], [322, 212], [354, 236], [268, 256], [324, 260]].forEach(([x, y], n) => { one(x, y, KIN, 6, lerp(0.5, 1, q), now); tongue(x, y - 9, 1.1 * ramp(q, n * 0.06, 0.6 + n * 0.06), now + n); });
    },
    hinder({ s, now }) {
      // 一片光像大水一样从高处流下来，漫过他，流到另一边的人那里；他挪开了
      const k = ramp(s, 0.2, 6); sky(1); far(150, 0.5); ground(170, '#1b2442'); const E = lerp(60, 620, k); const F = (x, n) => 192 + n * 9 + Math.sin(x * 0.022 + n * 0.5 + now * 0.5) * 6 - Math.max(0, 90 - x) * (0.42 - n * 0.02); g.save(); path([...Array.from({ length: 40 }, (_, m) => { const x = lerp(L, E, m / 39); return [x, F(x, 0)]; }), ...Array.from({ length: 40 }, (_, m) => { const x = lerp(E, L, m / 39); return [x, F(x, 9)]; })]); g.closePath(); const Q = (a) => { const q = g.createLinearGradient(E - 170, 0, E, 0); q.addColorStop(0, `rgba(255,232,178,${a})`); q.addColorStop(1, 'rgba(255,232,178,0)'); return q; }; fill(Q(0.34)); g.restore(); for (let n = 0; n < 10; n++) { path(Array.from({ length: 50 }, (_, m) => { const x = lerp(L, E - (n % 3) * 16, m / 49); return [x, F(x, n)]; })); g.strokeStyle = Q(n % 3 === 0 ? 0.95 : 0.5); g.lineWidth = n % 3 === 0 ? 2.2 : 1.2; g.stroke(); for (let m = 0; m < 6; m++) { const x = lerp(L, E, (now * 0.09 + m / 6 + n * 0.13) % 1); ell(x, F(x, n), 2.2, 1.6); fill('rgba(255,250,230,0.95)'); } } haze(lerp(20, 200, k), 220, lerp(150, 330, k), 90, 1); peter(lerp(180, 200, k), lerp(226, 180, ramp(s, 2, 4.4)), now, 7); [[292, 206], [320, 232], [350, 206], [300, 256], [360, 252]].forEach(([x, y], n) => { const q = ramp(E, x + 40, x + 160); haze(x, y, 36 * q, 24 * q, q); one(x, y, KIN, 6, lerp(0.45, 1, q), now); });
    },
    glory({ s, now }) {
      // 争论停了；屋里的光都亮起来往上升；敞开的门外是各处的人
      const k = ramp(s, 0.4, 5.6); upper(now, { open: k }); peter(200, 222, now, 7.8); JUD.forEach(([x, y], n) => { one(x, y, '206,214,240', 5.4, 1 - k, now); one(x, y, WARM, 6.4, k, now); haze(x, y, 34 * k, 24 * k, k); for (let m = 0; m < 5; m++) { const u = (now * 0.15 + m / 5 + n * 0.13) % 1; ell(x + Math.sin(u * 6 + n) * 5, y - 10 - u * 170, 1.9, 1.9); fill(`rgba(255,236,190,${0.95 * k * Math.sin(Math.PI * u)})`); } }); haze(200, 20, 260 * k, 90 * k, k); [[372, 186, KIN], [362, 170, GREEK], [380, 160, '196,180,255'], [396, 200, '240,206,150']].forEach(([x, y, c], n) => one(x, y, c, 4.6, ramp(k, 0.3 + n * 0.1, 0.6 + n * 0.1), now));
    },
    scatter({ s, now }) {
      const k = ramp(s, 0.2, 6.8); coastMap(now); A.jerusalem(PT.jer[0], PT.jer[1] + 6, 0.2, now, { lit: 0.5 }); const T = [[[262, 254], [262, 220], [250, 200], PT.tyre], [[238, 172], [236, 168], [240, 160], PT.sidon], [[232, 176], [180, 190], [140, 160], PT.cyp], [[250, 150], [280, 120], [262, 96], PT.ant]]; T.forEach((c, n) => { const P = curve(...c), q = ramp(k, [0, 0.3, 0.36, 0.44][n], [0.34, 0.46, 0.72, 0.9][n]); trail(P, q, LAMP, 2, n === 1 ? 0.2 : 0.04); if (q > 0 && q < 1) { const [x, y] = P(q); one(x, y - 4, LAMP, 4.4, 1, now); one(x - 9, y + 3, LAMP, 4, 1, now); } }); place(PT.tyre, ramp(k, 0.28, 0.4), now, 0.14); place(PT.sidon, ramp(k, 0.42, 0.52), now, 0.14); place([PT.cyp[0], PT.cyp[1] + 6], ramp(k, 0.68, 0.8), now, 0.16); place(PT.ant, ramp(k, 0.86, 1), now, 0.26);
    },
    only({ s, now }) {
      // 话只在会堂的门里传；街上别的人照样走过
      const k = ramp(s, 1.6, 5); sky(1); far(120, 0.6); arcade(now, 0.1); g.fillStyle = 'rgba(8,12,30,0.5)'; g.fillRect(L * 2, 20, 2500, 170); box(96, 58, 208, 126, '#33405f', STONE, 1, 1.8); quad([[84, 58], [108, 38], [292, 38], [316, 58]], '#4a5272', STONE, 1, 1.5); box(112, 74, 176, 110, '#10162c', GOLD, 1, 1.4); haze(200, 140, 110, 60, 0.2 + k); scroll(200, 104, 64, 26, 1, 0.9, 3); one(200, 134, LAMP, 7, 1, now); [[134, 146], [156, 164], [178, 152], [224, 152], [246, 164], [268, 146]].forEach(([x, y], n) => { one(x, y, LAMP, lerp(4, 6, k), lerp(0.5, 1, k), now); dots(now + n * 0.2, (u) => [lerp(200, x, u), lerp(134, y, u)], GOLD, k, 5); }); for (let n = 0; n < 9; n++) { const u = (n / 9 + now * 0.06) % 1, x = lerp(-60, 460, u); one(x, 222 + (n % 3) * 18, GREEK, 5.4, 0.55, now); }
    },
    greek({ s, now }) {
      const k = ramp(s, 0.4, 6); arcade(now, 0.4); [[84, 218], [58, 242], [104, 250]].forEach(([x, y]) => one(x, y, LAMP, 6.4, 1, now)); [[178, 214], [214, 240], [248, 214], [284, 246], [316, 218], [350, 240], [182, 262], [250, 266]].forEach(([x, y], n) => { const q = ramp(k, (x - 170) / 300, (x - 170) / 300 + 0.4); dots(now + n * 0.23, (u) => [lerp(104, x, u), lerp(226, y, u) - Math.sin(u * Math.PI) * 14], GOLD, k, 5); haze(x, y, 34 * q, 24 * q, q); one(x, y, GREEK, 5.6, 1 - q, now); one(x, y, '222,250,200', 6.4, q, now); });
    },
    many({ s, now }) {
      const k = ramp(s, 0.2, 6); antioch(now, { d: 0.35, lit: 0.6 }); haze(200, 30, 420 * k, 120 * k, 1.1 * k); haze(200, 236, 460 * k, 60 * k, 0.7 * k); CITY.forEach(([x, y], n) => { const q = ramp(k * 1.1, n / 90, n / 90 + 0.2); if (q > 0) one(lerp(x, x, q), lerp(y - 26, y, q), n % 5 === 3 ? WOMAN : n % 2 ? GREEK : WARM, 4.8, q, now); });
    },
    send({ s, now }) {
      const k = ramp(s, 0.4, 6); coastMap(now, { d: 0.35 }); A.jerusalem(PT.jer[0], PT.jer[1] + 6, 0.22, now); place(PT.ant, 1, now, 0.28); place(PT.tyre, 0.4, now, 0.12); trail((t) => [lerp(302, 330, t) + Math.sin(t * Math.PI) * 26, lerp(72, 250, t)], ramp(s, 0, 2.4), WARM, 1.6, 0.05); const P = curve([258, 256], [250, 200], [272, 120], [286, 76]); prints(P, k, BARNABAS, 1.2, 0.05); const [x, y] = P(k); BA(x, y - 4, now, 6.6);
    },
    grace({ s, now }) {
      // 他也亮起来；众人跟着前面那点金光，一步一步站定
      const k = ramp(s, 0.2, 3), q = ramp(s, 2.6, 6); antioch(now, { d: 0.45, lit: 0.8 }); haze(lerp(20, 120, k), 234, 90 * k, 50 * k, k, BARNABAS); jesus(344, 218, now, 8.4, 0.4 + 0.6 * q); haze(344, 218, 80 * q, 50 * q, q); BA(lerp(-20, 110, k), 232, now, lerp(6, 9, k)); for (let n = 0; n < 14; n++) { const [a, c] = RND[n + 14], x0 = 150 + a * 160, y0 = 222 + c * 46, x = 150 + (n % 7) * 26, y = 232 + Math.floor(n / 7) * 22; one(lerp(x0, x, q), lerp(y0, y, q), n % 4 === 2 ? WOMAN : n % 2 ? GREEK : LAMP, 5.4, 1, now); } dots(now, (u) => [lerp(124, 330, u), lerp(228, 216, u) - Math.sin(u * Math.PI) * 10], GOLD, q, 9);
    },
    seek({ s, now }) {
      // 大数的街上，一家一家问过去；找到了，两点光一同走
      const k = ramp(s, 0.2, 4.2), q = ramp(s, 4.4, 7); A.lane(now, 0.35, 0.15); const P = (t) => [lerp(-30, 300, t), 212 + Math.abs(Math.sin(t * Math.PI * 3)) * -14]; const x = q > 0 ? lerp(300, 120, q) : P(k)[0], y = q > 0 ? 218 : P(k)[1]; prints((t) => [P(t)[0], P(t)[1] + 12], k, BARNABAS, 1.1, 0.04); for (const e of [80, 190]) { const u = ramp(k * 330 - 30, e - 14, e + 4) * (1 - ramp(k * 330 - 30, e + 20, e + 60)); haze(e, 176, 60 * u, 40 * u, u); } haze(330, 200, 60 * ramp(k, 0.8, 1), 44, ramp(k, 0.8, 1) * (1 - q)); BA(x, y, now, 7.6); paul(q > 0 ? lerp(332, 152, q) : 332, 218, now, lerp(6, 7.8, ramp(k, 0.8, 1)), lerp(0.5, 1, ramp(k, 0.75, 1))); if (q > 0) haze(lerp(316, 136, q), 218, 90, 40, q);
    },
    year({ s, now }) {
      // 一年：同一棵树发芽、长满、结果、落叶，又发芽；围着听的人越来越多
      const k = cl(s / 7), u = k * 4, w = Math.min(3, Math.floor(u)), f = u - w; day([0.5, 0.75, 0.55, 0.2][w]); far(140, 0.8); ground(150, '#22304c'); W.tileHouse(110, 188, 150, 84, 0.9); W.tileHouse(-120, 184, 110, 64, 0.4); W.tileHouse(540, 184, 120, 70, 0.4); const T = [306, 206]; shape([[T[0] - 6, T[1]], [T[0] - 3, 160, T[0] - 2, 130], [T[0] + 3, 130], [T[0] + 3, 160, T[0] + 7, T[1]]]); g.closePath(); fill('#5a4434'); ink(WOOD, 1, 1.2); for (let n = 0; n < 11; n++) { const a = -2.8 + n * 0.25, r = 34 + RND[n][0] * 18, x = T[0] + Math.cos(a) * r, y = 128 + Math.sin(a) * r; seg(T[0], 134, x, y, WOOD, 1, 1.8); for (let m = 0; m < 6; m++) { const [c, d] = RND[n * 6 + m], lx = lerp(T[0], x, 0.5 + 0.6 * c) + (d - 0.5) * 16, ly = lerp(134, y, 0.5 + 0.6 * c) + (c - 0.5) * 16, fall = w === 3 ? f : 0, z = w === 0 ? 0.3 + 0.7 * f : 1, col = w < 2 ? '110,176,110' : w === 2 ? '168,166,84' : '196,132,72'; if (k >= 1) { ell(lx, ly, 2, 1.4); fill('rgba(170,226,150,0.95)'); continue; } const yy = ly + fall * (T[1] - ly) * (0.7 + d * 0.5); ell(lx + Math.sin(fall * 6 + m) * 6 * fall, Math.min(yy, T[1] + 6), 5 * z, 3.4 * z, d * 3); fill(`rgba(${col},${0.95 - (fall > 0.85 ? (fall - 0.85) * 5 : 0)})`); if (w === 2 && m === 1) { ell(lx, ly + 5, 3.4, 4); fill('#8a4a6a'); } } } haze(150, 222, 130 * (0.4 + 0.6 * k), 50, 0.8); BA(136, 212, now, 7.8); paul(168, 214, now, 7.8); for (let n = 0; n < 22; n++) { const [a, c] = RND[n + 100], q = ramp(k * 22, n - 3, n); one(20 + ((n * 0.618) % 1) * 350, 236 + c * 32, n % 5 === 3 ? WOMAN : n % 2 ? GREEK : LAMP, 4.8, q, now); void a; }
    },
    name({ s, now }) {
      // 每一点光旁边都多了一粒小金光，和基督那点光同一色
      const k = ramp(s, 0.4, 5.2); antioch(now, { d: 0.2, lit: 0.7 }); haze(56, 48, 170, 80, 1); jesus(56, 48, now, 10); CITY.filter(([x, y]) => y < 276).forEach(([x, y], n) => { const q = ramp(k, Math.abs(x - 200) / 900, Math.abs(x - 200) / 900 + 0.34); one(x, y, n % 5 === 3 ? WOMAN : n % 2 ? GREEK : LAMP, 5.4, 1, now); if (q > 0) { if (n % 3 === 0 && q < 1) trail((t) => [lerp(60, x + 7, t), lerp(62, y - 7, t)], q, GOLD, 1.3, 0.05, 0.7); haze(x + 7, y - 7, 18 * q, 16 * q, q); light(x + 7, y - 7, 2.6, GOLD, q); } }); BA(170, 226, now, 7.4); paul(232, 226, now, 7.4);
    },
    seers({ s, now }) {
      const t = lerp(0.06, 0.86, ramp(s, 0, 6)), P = curve([-20, 156], [130, 170], [120, 262], [350, 236]); day(0.6); hills(116, L, R, 0.9); ground(124, '#22304c'); A.jerusalem(30, 152, 0.42, now); town(362, 210, 0.44, now, 0.9, { shrine: 1 }); tufts(170, 90, now, 60); A.olive(210, 176, 0.7, now); A.olive(80, 270, 1, now); road(P, 14, 24); prints(P, t, AGABUS, 1.2, 0.045); walkers(P, t, [[0, -8, AGABUS, 7.4], [0.08, -4, '230,226,190', 5.6], [0.14, -10, '230,226,190', 5.6], [0.21, -4, '230,226,190', 5.6]], now);
    },
    famine({ s, now }) {
      // 他站起来；眼前的麦田从金黄枯到倒伏，一直枯到天边
      const k = ramp(s, 1, 5.8); day(0.5 * (1 - k)); far(126, 0.8); ground(132, k > 0.5 ? '#2e2a30' : '#2e3440'); for (const [y, h, d] of [[150, 16, 0.3], [170, 24, 0.2], [196, 36, 0.1]]) ears(L, R, y, h, ramp(k, d, d + 0.6), now + y); haze(200, 60, 320, 90, 0.7 * k, '120,90,70'); g.fillStyle = '#222946'; g.fillRect(L * 2, 200, 2500, 300); seg(L, 200, R, 200, STONE, 0.8, 1.2); AG(200, lerp(240, 216, ramp(s, 0, 1.4)), now, 9); breath(now, 0.6 * (1 - k * 0.4), 200, 206, { w: 70, top: -60, n: 8 }); [[70, 226], [104, 250], [146, 262], [256, 262], [298, 250], [332, 226]].forEach(([x, y], n) => one(x, y, n % 2 ? GREEK : LAMP, 5.4, 1, now));
    },
    claudius({ s, now }) {
      // 罗马的宫殿照旧亮着；城下的谷仓空了，地裂了，碗也空了
      const k = ramp(s, 0.4, 5.4); day(0.15); A.palace(292, 122, 0.8); A.ruler(292, 60, 8); g.fillStyle = '#37302f'; g.fillRect(L * 2, 122, 2500, 500); seg(L, 122, R, 122, STONE, 0.9, 1.3); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 60], x = L + a * 1240, y = 136 + c * 130, q = ramp(k, d * 0.5, d * 0.5 + 0.4); path([[x, y], [x + 16 * q, y + 7 * q], [x + 26 * q, y + 2 * q], [x + 48 * q, y + 11 * q]]); ink('14,12,22', 0.9 * q, 2.2); seg(x + 26 * q, y + 2 * q, x + 34 * q, y - 9 * q, '14,12,22', 0.9 * q, 1.7); } ears(20, 180, 176, 30, 1, now); [[70, 226], [122, 240], [174, 226]].forEach(([x, y], n) => { at(x, y, n === 1 ? 1.45 * k : 0, () => jar(0, 0, 56, 1)); if (k < 0.7) { ell(x, y - 55, 8, 3); fill(`rgba(236,196,104,${1 - ramp(k, 0, 0.6)})`); } }); W.bowl(250, 240, 34, GOLD, lerp(0.8, 0, k)); [[300, 214], [330, 236], [286, 258], [356, 254], [226, 262]].forEach(([x, y]) => one(x, y, LAMP, lerp(5.8, 4.2, k), lerp(1, 0.45, k), now));
    },
    give({ s, now }) {
      // 有的多，有的少，都放进同一个陶盆
      const k = cl(s / 6); A.room(now, { FY: 190, door: 352, open: 0.2, win: 60, view: () => { sky(1); } }); lamp(200, 74, now, 1, 1); const G = [[70, 218, 5, LAMP], [118, 254, 1, WOMAN], [286, 254, 3, GREEK], [336, 218, 7, GREEK], [40, 250, 2, LAMP], [366, 250, 2, WOMAN]]; let N = 0; G.forEach(([x, y, m, c], n) => { const q = ramp(k * 6, n * 0.9, n * 0.9 + 1.5); one(x, y, c, lerp(5.6, 7, q), 1, now); haze(x, y, 34 * q, 24 * q, q); for (let e = 0; e < m; e++) { const u = cl(q * 1.3 - e * 0.04), cx = lerp(x + 14 + (e % 3) * 8, 200, u), cy = lerp(y + 10 - Math.floor(e / 3) * 3, 204, u) - Math.sin(Math.PI * u) * 46; if (u < 1) coin(cx, cy, 4.6); else N++; } }); haze(200, 214, 90 * k, 46 * k, k); chest(200, 244, 1.3, Math.min(18, N * 0.9)); BA(158, 206, now, 7); paul(246, 206, now, 7);
    },
    carry({ s, now }) {
      const k = ramp(s, 0.2, 4.4), q = ramp(s, 4.2, 7); day(0.5); hills(112, L, R, 0.9); ground(122, '#22304c'); town(20, 160, 0.4, now, 0.7, { shrine: 1 }); A.jerusalem(330, 184, 0.6, now, { lit: 0.4 + 0.6 * q }); const P = curve([10, 176], [60, 270], [190, 270], [268, 222]); road(P, 14, 24); tufts(190, 90, now, 50); prints(P, k, BARNABAS, 1.2, 0.045); const [x, y] = P(k); BA(x - 14, y - 12, now, 7.2); paul(x + 12, y - 6, now, 7.2); A.purse(lerp(x - 2, 300, q), lerp(y + 12, 246, q), 1.1, 1); [[318, 222], [346, 234], [372, 222]].forEach(([u, v]) => one(u, v, PHAR === LAMP ? LAMP : '232,232,214', 6.2, 1, now)); [[214, 252], [250, 266], [290, 272], [332, 268], [368, 260]].forEach(([u, v], n) => { const w = ramp(q, n * 0.12, 0.5 + n * 0.12); one(u, v, n % 2 ? WOMAN : LAMP, 4.8, lerp(0.35, 1, w), now); haze(u, v, 30 * w, 20 * w, w); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
