// 《使徒行传》第 12 章故事版的画面：雅各死在刀下、彼得半夜出监、马利亚家的大门、希律的王袍。
// 光的说法照第 1 章。天使只是一片亮光；锁链只在地上和墙上，不绕在光上；希律的死只画灯灭、冠落、袍子被虫蛀出洞。
// 雅各 淡蓝 JAMES，罗大 玫瑰 RHODA，马可 嫩绿 MARKJ，伯拉斯都 灰紫 BLAS。
//
// ── nightProps(K)：第 12–14 章共用（已经并好 antiochProps）──
//   sandals(x, y, k) 一双平底的凉鞋；belt(x, y, k) 摊在地上的布腰带；passage(now, { torch }) 监牢里的长过道
//   gateway(now, { open, lit }) 人家临街的大门，门在 x=200；stage(now, { day }) 该撒利亚的高台与台阶；mantle(x, y, k, now, { holes }) 平铺的王袍；bond(x, y, k) 掉在地上的一截锁链
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { BARNABAS, FOE, HOLY, KING, PETER, RND, STONE, WOMAN, WOOD, scatter } from './acts-8.js';
import { WARM, antiochProps } from './acts-11.js';

export const JAMES = '160,200,255', RHODA = '255,146,178', MARKJ = '196,240,160', BLAS = '206,190,232', IRON = '176,186,212';

export function nightProps(K) {
  const A = antiochProps(K), { g, at, ell, fill, ink, path, ring, seg, sky } = K, { box, house, paving, quad, shape, wall, haze, day } = A;
  const sandals = (x, y, k = 1) => { for (const e of [0, 1]) at(x + e * 24 * k, y + e * 5 * k, 0.1 - e * 0.16, () => { g.scale(k, k); shape([[-7, 12], [-9, 2, -7, -8], [-6, -20, 1, -20], [8, -19, 8, -8], [6, 2, 7, 12], [5, 19, 0, 19], [-6, 19, -7, 12]]); g.closePath(); fill('#7a5434'); ink('240,206,150', 1, 1.4); for (const [a, b, c, d] of [[-8, -4, 8, -6], [-7, 6, 7, 5], [0, -14, -8, -4], [0, -14, 8, -6]]) seg(a, b, c, d, '250,226,176', 1, 2); }); };
  const belt = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); const B = () => shape([[-46, 2], [-30, -12, -10, -2], [12, 10, 30, -2], [40, -8, 48, -2]]); B(); ink('90,60,40', 1, 9); B(); ink('214,176,112', 1, 6.4); B(); ink('150,70,60', 1, 1.6); for (let n = -2; n < 3; n++) seg(50, -2 + n * 1.6, 57, -2 + n * 2.8, '214,176,112', 1, 1); });
  const bond = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 9; n++) { ell(-34 + n * 6.4, Math.sin(n * 1.3) * 4, 4.6, 2.6, n % 2 ? 0.5 : -0.4); ink(IRON, 1, 1.8); } g.beginPath(); g.arc(32, 0, 8, 0.7, TAU - 0.5); ink(IRON, 1, 3); });
  const passage = (now, { torch = 1 } = {}) => { sky(1); g.fillStyle = '#121a33'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, 40, 1240, 152, '#222c4a', 17); box(L, 28, 1240, 13, '#3a4364', STONE, 1, 1.3); for (const x of [-300, -120, 100, 300, 480, 660]) { box(x - 11, 40, 22, 152, '#2e385a', STONE, 0.9, 1.3); if (torch) A.lamp(x, 96, now, torch, 1); } paving(192, '#1d2544'); };
  const gateway = (now, { open = 0, lit = 0.5 } = {}) => { sky(1); K.moon(60, 40, 0.8); at(330, 80, 0, () => house(0, 0, 0.8, now, { lit, stair: 0 })); at(-60, 80, 0, () => house(0, 0, 0.8, now, { lit: 0.1, stair: 0 })); wall(L, 78, 1240, 114, '#26345a', 13); box(L, 70, 1240, 9, '#59607c', STONE, 1, 1.3); box(152, 82, 96, 110, '#0a1022', STONE, 1, 1.8); if (open > 0) { const q = g.createLinearGradient(0, 82, 0, 192); q.addColorStop(0, `rgba(170,124,70,${open})`); q.addColorStop(1, `rgba(255,226,160,${open})`); box(155, 85, 90, 107, q); haze(200, 150, 150 * open, 90 * open, open); } for (const e of [-1, 1]) { const w = lerp(45, 12, open), X = 200 + e * 45; quad([[X, 85], [X - e * w, 85 + 8 * open], [X - e * w, 192 + 12 * open], [X, 192]], '#5a4430', '236,196,140', 1, 1.5); for (const h of [104, 140, 176]) seg(X, h, X - e * w, h + 9 * open, IRON, 0.9, 2.4); } box(142, 74, 116, 10, '#7a819e', STONE, 1, 1.4); paving(192, '#232b49'); };
  const stage = (now, { day: d = 0.8 } = {}) => { day(d); K.water(0, 3, 0.05, 118); A.town(20, 146, 0.34, now, 0.6, { shrine: 1 }); A.town(420, 146, 0.34, now, 0.6); paving(146, '#2a3050'); for (let n = 0; n < 6; n++) box(104 - n * 8, 128 + n * 10, 192 + n * 16, 10.4, n % 2 ? '#4a5272' : '#565f80', STONE, 1, 1.2); box(112, 120, 176, 9, '#7a819e', '255,232,206', 1, 1.3); for (const e of [120, 280]) { box(e - 7, 52, 14, 70, '#6a7190', STONE, 1, 1.2); box(e - 11, 46, 22, 7, '#7a819e', STONE, 1, 1.1); } };
  const mantle = (x, y, k = 1, now = 0, { holes = 0, shine = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); const P = () => { shape([[-34, 0], [-26, -4, 0, -3], [26, -4, 34, 0], [40, 24, 52, 50], [20, 58, 0, 55], [-22, 58, -52, 50], [-40, 24, -34, 0]]); g.closePath(); }; P(); fill('#8a93b4'); ink('244,248,255', 1, 1.6); g.save(); P(); g.clip(); for (let n = -6; n <= 6; n++) seg(n * 5.4, -4, n * 8.4, 60, '244,248,255', 0.35, 1.2); shape([[-56, 44], [0, 54, 56, 44]]); ink(KING, 1, 6); shape([[-56, 38], [0, 48, 56, 38]]); ink(GOLD, 1, 1.6); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 33]; const v = Math.max(0, Math.sin(now * 2.2 + d * 20)); ell(-40 + a * 80, 2 + c * 40, 1.5, 1.5); fill(`rgba(255,255,255,${shine * v})`); } for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 71], q = ramp(holes, d * 0.6, d * 0.6 + 0.4); if (q > 0) { ell(-38 + a * 76, 4 + c * 44, (1.6 + d * 2.6) * q, (1.3 + d * 2) * q, a * 3); fill('#3c4462'); ink('70,66,80', q, 1); } } g.restore(); });
  return { ...A, belt, bond, gateway, mantle, passage, sandals, stage };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('希律王下手迫害', 'harm', 6.5),
  b('他用刀杀了雅各', 'james', 6.5),
  b('就又去抓彼得', 'arrest', 6.5),
  b('交给四班士兵看守', 'squads', 7),
  b('打算过了逾越节', 'plan', 7),
  b('教会却为他恳切', 'pray', 7),
  b('被两条铁链锁着', 'bound', 6.5),
  b('牢房里有光照亮', 'shine', 6.5),
  b('天使拍彼得的肋旁', 'wake', 6),
  b('铁链从他手上掉了下来', 'drop', 6.5),
  b('束上腰带，穿上鞋', 'belt', 6.5),
  b('披上外衣，跟着我', 'cloak', 6.5),
  b('还以为自己是见了异象', 'dream', 6.5),
  b('他们过了第一道岗', 'posts', 7),
  b('那门自己给他们开了', 'gate', 7),
  b('走过一条街', 'street', 7),
  b('现在我真知道了', 'know', 6.5),
  b('就到马利亚的家去', 'mary', 6.5),
  b('彼得敲大门', 'knock', 6.5),
  b('高兴得顾不上开门', 'joy', 6.5),
  b('你疯了', 'mad', 5.5),
  b('那是他的天使', 'insist', 6),
  b('还在不停地敲门', 'open', 6.5),
  b('摆手叫他们安静', 'hush', 7),
  b('到别的地方去了', 'away', 6.5),
  b('士兵们乱成一团', 'chaos', 6.5),
  b('希律搜查他，却找不到', 'search', 6.5),
  b('下到海边的大城该撒利亚', 'down', 6.5),
  b('那里的粮食要靠', 'grain', 7),
  b('先说通了王的内侍', 'peace', 6.5),
  b('希律穿上王袍', 'robe', 7),
  b('这是神的声音', 'shout', 6.5),
  b('立刻击打他', 'struck', 6),
  b('他被虫子咬，就断了气', 'worms', 7),
  b('上帝的道却越来越兴旺', 'grow', 7),
  b('还带上了那个又叫马可的约翰', 'back', 7),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
const FACE = scatter(40, -60, 460, 212, 276, 1213, 20), LAND = scatter(80, L, R, 150, 276, 1217, 18), ROOM = [[70, 214], [44, 238], [96, 246], [128, 218], [150, 256], [262, 256], [286, 220], [310, 248], [62, 264], [226, 266]];

const sets = (K) => {
  const A = nightProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { W, angel, belt, bond, box, cell, curve, day, fade, far, gateway, ground, haze, house, jail, john, lamp, mantle, mat, one, passage, paul, paving, peter, prints, quad, road, sandals, shape, snuff, spear, stage, street, sun2, sword, town, trail, tufts, tunic, upper, village, wall } = A;
  /** 王：一点紫光，冠放在旁边，不罩在光上 */
  const ruler = (x, y, r = 8, a = 1) => { haze(x, y, r * 4, r * 3, 0.7 * a, KING); light(x, y, r, KING, a); A.crown(x + r + 9, y + 6, r / 13, a); };
  const pray = (now, pts = ROOM, a = 1) => pts.forEach(([x, y], n) => { one(x, y, n % 3 === 1 ? WOMAN : LAMP, 5.4, 1, now); for (let m = 0; m < 4; m++) { const u = (now * 0.17 + m / 4 + n * 0.19) % 1; ell(x + Math.sin(u * 6 + n) * 4, y - 9 - u * 90, 1.6, 1.6); fill(`rgba(255,236,190,${0.9 * a * Math.sin(Math.PI * u)})`); } });
  /** 牢里：左右墙上的铁环各挂一条链子；on=1 链子还锁着，0 链子散在地上 */
  const den = (now, lit, on = 1) => { cell(now, { dawn: 0 }); g.fillStyle = `rgba(6,8,20,${0.45 * (1 - lit)})`; g.fillRect(L * 2, -500, 2500, 1300); if (lit > 0.01) haze(210, 170, 330 * lit, 190 * lit, 1.1 * lit, HOLY); if (on > 0.5) { W.chain(34, 134, 158, 250, 16); W.chain(366, 134, 242, 250, 16); for (const e of [164, 236]) { g.beginPath(); g.arc(e, 252, 7, 0, TAU); ink(IRON, 1, 3); } } else { bond(120, 262, 1); bond(290, 264, 1); } };
  const pair = (now, a = 1) => [[104, 238], [296, 238]].forEach(([x, y]) => one(x, y, FOE, 7, a, now));
  const dots = (now, P, c, k = 1, n = 8, v = 0.22, r = 1.8) => { for (let m = 0; m < n; m++) { const u = (now * v + m / n) % 1, [x, y] = P(u); ell(x, y, r, r); fill(`rgba(${c},${0.95 * k * Math.sin(Math.PI * u)})`); } };
  return {
    harm({ s, now }) {
      // 王宫的红光伸过来，从那间屋里带走了几个
      const k = ramp(s, 0.2, 2.8), q = ramp(s, 2.6, 6); day(0.1); far(150, 0.7); ground(190, '#1d2544'); A.palace(320, 190, 1.05); ruler(320, 112, 8); W.tileHouse(70, 196, 120, 74, lerp(1, 0.3, q)); haze(lerp(320, 90, k), 180, 160, 70, 0.8 * k, '220,60,50'); [[40, 212], [66, 224], [92, 212], [118, 228], [54, 240]].forEach(([x, y], n) => { const m = n > 1 ? q : 0; one(lerp(x, 236 + n * 20, m), lerp(y, 236, m), n === 3 ? WOMAN : LAMP, 5.6, lerp(1, 0.55, m), now); }); [[150, 214], [166, 236], [150, 256]].forEach(([x, y], n) => { const X = lerp(lerp(290, x - 10, k), 300 + n * 24, q); one(X, y, FOE, 6.4, 1, now); spear(X + 10, y + 14, 48, 0.04); });
    },
    james({ s, now }) {
      const k = ramp(s, 0.8, 4.4); sky(1); far(150, 0.6); ground(168, '#1d2442'); wall(L, 92, 1240, 78, '#222c4a', 15); haze(200, 200, 160, 70, 0.7 * (1 - k * 0.6), FOE); snuff(200, 214, JAMES, 9, k, now); sword(150, 258, 0.04, 1.7, 1); john(84, 226, now, lerp(1, 0.6, k)); [[56, 244], [104, 250], [66, 210]].forEach(([x, y]) => one(x, y, LAMP, 5, lerp(1, 0.5, k), now)); one(330, 216, FOE, 7, 1, now); one(352, 236, FOE, 6, 1, now);
    },
    arrest({ s, now }) {
      // 桌上是节期里薄薄的无酵饼；红光从四面围上来
      const k = ramp(s, 0.6, 4.6); street(now, 0.15, 0.6); quad([[120, 262], [136, 238], [264, 238], [280, 262]], '#5a4a34', '226,190,132', 1, 1.3); for (let n = 0; n < 5; n++) { const x = 152 + n * 24, y = 251 - (n % 2) * 5; ell(x, y, 13, 4.6); fill('#c9a468'); ink('252,230,180', 1, 1.1); for (const e of [-6, 0, 6]) { ell(x + e, y, 1.1, 0.8); fill('#7a5a34'); } } peter(200, 212, now, 8.4); [[130, 206], [150, 226], [248, 226], [270, 206], [200, 190]].forEach(([x, y], n) => { const X = 200 + (x - 200) * lerp(3.4, 0.86, k); one(X, y, FOE, 6.2, n === 4 ? k : 1, now); if (n !== 4) spear(X + (n < 2 ? -9 : 9), y + 14, 50, 0); });
    },
    squads({ s, now }) {
      // 四班，每班四个，轮着上来
      const k = cl(s / 6.4), w = Math.min(3, Math.floor(k * 4)); jail(now, { bar: 1 }); haze(200, 160, 50, 60, 0.6, PETER); for (let q = 0; q < 4; q++) { const x = 46 + q * 100, f = ramp(k * 4, q, q + 0.7); for (let m = 0; m < 4; m++) { const X = x + (m - 1.5) * 18, Y = 244 + (m % 2) * 12 + (1 - f) * 44; if (f <= 0) continue; one(X, Y, FOE, q === w ? 6.4 : 5, f * (q === w ? 1 : 0.6), now); if (m % 2 === 0) spear(X - 7, Y + 12, 44, 0, f); } haze(x, 250, 50, 24, q === w ? 1 : 0.2 * f, FOE); }
    },
    plan({ s, now }) {
      // 七天一天天过去；台子已经搭好，等着
      const k = cl(s / 5.6); sky(1); K.dawn(0.3 * k); far(120, 0.7); paving(150, '#1f2745'); for (let n = 0; n < 4; n++) box(140 - n * 12, 150 + n * 11, 120 + n * 24, 11.4, n % 2 ? '#3c4664' : '#4a5474', STONE, 1, 1.3); ruler(200, 122, 8.4); quad([[40, 274], [52, 250], [348, 250], [360, 274]], '#4a3c30', '226,190,132', 1, 1.3); for (let n = 0; n < 7; n++) { const q = ramp(k * 7, n, n + 0.7), x = 74 + n * 42; haze(x, 262, 22 * q, 14 * q, 0.7 * q); ell(x, 262, 15, 5.4); fill(q > 0.5 ? '#d9b478' : '#2a3354'); ink('240,214,160', lerp(0.4, 1, q), 1.2); if (q > 0.5) for (const e of [-6, 0, 6]) { ell(x + e, 262, 1.1, 0.8); fill('#7a5a34'); } } FACE.filter(([, y]) => y < 242).forEach(([x, y], n) => one(lerp(x + (x < 200 ? -120 : 120), x, ramp(k, n / 36, n / 36 + 0.4)), y, '206,196,220', 4.6, ramp(k, n / 36, n / 36 + 0.3), now));
    },
    pray({ s, now }) {
      // 屋里的祷告越过城，一直到监牢那扇小窗
      const k = ramp(s, 0.4, 5.6); sky(1); moon(330, 40, 0.8); far(130, 0.8); ground(196, '#1b2442'); for (const [x, z] of [[156, 0.6], [206, 0.7], [250, 0.6], [470, 1], [590, 1]]) house(x, 196, z, now, { lit: 0.1, stair: 0 }); W.tileHouse(62, 204, 128, 70, 1); haze(62, 200, 120, 60, 0.8); wall(284, 112, 120, 90, '#27314f', 13); box(278, 104, 132, 9, '#4a5170', STONE, 1, 1.4); box(324, 136, 36, 26, '#070b18', STONE, 1, 1.6); haze(342, 150, 50 * k, 40 * k, k); peter(342, 150, now, 5.6, lerp(0.35, 1, k)); for (const e of [332, 342, 352]) seg(e, 136, e, 162, IRON, 1, 2); [[24, 222], [46, 236], [70, 220], [94, 238], [116, 222], [34, 254], [84, 258]].forEach(([x, y], n) => one(x, y, n % 3 === 1 ? WOMAN : LAMP, 5, 1, now)); for (let n = 0; n < 5; n++) trail((t) => [lerp(40 + n * 18, 338, t), lerp(214, 146, t) - Math.sin(t * Math.PI) * (70 + n * 14)], ramp(k, n * 0.06, 0.7 + n * 0.06), HOLY, 1.6, 0.035);
    },
    bound({ s, now }) {
      const k = ramp(s, 0.2, 5); den(now, 0, 1); haze(200, 220, 60, 34, 0.6 * (1 - k * 0.5), PETER); mat(200, 262, 40); peter(200, 224, now, 7.4, lerp(1, 0.6, k)); [[104, 238], [296, 238]].forEach(([x, y], n) => { const X = lerp(n ? 430 : -30, x, ramp(s, 1, 5.2)); one(X, y, FOE, 7, lerp(1, 0.6, k), now); });
    },
    shine({ s, now }) {
      const k = ramp(s, 0.6, 3.4); den(now, k, 1); angel(292, 142, now, k, 1.25); mat(200, 262, 40); peter(200, 224, now, 7.2, 0.6); pair(now, 0.45);
    },
    wake({ s, now }) {
      const k = ramp(s, 0.3, 2.6), q = ramp(s, 2.6, 4.8); den(now, 1, 1); angel(lerp(292, 244, k), lerp(142, 178, k), now, 1, 1.15); mat(200, 262, 40); peter(200, lerp(226, 204, q), now, lerp(6.6, 9, q), lerp(0.5, 1, q)); haze(200, 206, 80 * q, 50 * q, q, PETER); for (let n = 0; n < 3; n++) { const u = ramp(s, 2.2 + n * 0.4, 3.8 + n * 0.4); if (u > 0 && u < 1) ring(200, 216, 10 + u * 34, HOLY, 1 - u, 2); } pair(now, 0.4);
    },
    drop({ s, now }) {
      // 拉近看：两条链子从墙上松下来，落在地上，铁环开着
      const k = ramp(s, 1, 3.8), f = k * k; sky(1); wall(L, -60, 1240, 256, '#26304e', 30); ground(196, '#1d2442'); haze(200, 110, 330, 150, 1.1, HOLY); for (const [e, y] of [[90, 50], [310, 92]]) { ell(e, y, 13, 13); ink(IRON, 1, 5); box(e - 6, y - 20, 12, 12, '#59607c', STONE, 1, 1.2); } for (const e of [-1, 1]) { const X = 200 + e * 110; for (let n = 0; n < 13; n++) { const hx = X - e * n * 4.4, hy = e < 0 ? 66 + n * 12 : 108 + n * 8.5, gx = X - e * (n * 11 - 40) + Math.sin(n * 2) * 4, gy = 240 + Math.sin(n * 1.7 + e) * 8 + (n % 3) * 3, t = cl(f * 1.35 - (12 - n) * 0.028); ell(lerp(hx, gx, t), lerp(hy, gy, t), 8, 4.8, n % 2 ? 1.3 - t : 0.4 + t * 0.4); ink(IRON, 1, 3.2); } const t = cl(f * 1.35), cx = lerp(X - e * 58, X - e * 66, t), cy = lerp(226, 252, t), o = lerp(0.05, 0.6, k), r = e > 0 ? Math.PI : 0; g.beginPath(); g.arc(cx, cy, 13, o + r, TAU - o + r); ink('214,222,240', 1, 5); } peter(168, lerp(178, 156, k), now, lerp(9, 11, k)); const u = ramp(s, 3.2, 5); if (u > 0 && u < 1) for (let n = 0; n < 8; n++) { ell(120 + n * 24, 236 - Math.sin(u * Math.PI) * (10 + (n % 3) * 6), 1.8, 1.8); fill(`rgba(236,214,170,${1 - u})`); }
    },
    belt({ s, now }) {
      // 地上的腰带和鞋，一样样挪到他旁边
      const k = ramp(s, 0.4, 2.8), q = ramp(s, 3.6, 5.8); den(now, 1, 0); angel(300, 140, now, 1, 1); g.fillStyle = 'rgba(8,10,26,0.25)'; g.fillRect(L * 2, 224, 2500, 300); peter(200, 206, now, 9); belt(lerp(60, 146, k), 238, 0.9); at(lerp(350, 246, q), 236, lerp(0.7, 0, q), () => sandals(0, 0, 0.86)); haze(200, 226, 110 * q, 40 * q, q * 0.7);
    },
    cloak({ s, now }) {
      const k = ramp(s, 0.2, 2.4), q = ramp(s, 2.8, 6); den(now, lerp(1, 0.4, q), 0); W.door(344, 224, 60, 116, { open: lerp(0.2, 1, k), glow: lerp(0.2, 1, k) }); fade(1 - ramp(q, 0.3, 0.8), () => tunic(lerp(70, 170, k) + 96 * q, 234, 0.72, 1, 1)); prints((t) => [lerp(200, 330, t), 240], q, PETER, 1.3, 0.12); peter(lerp(200, 304, q), 212, now, 8.6); angel(lerp(290, 356, q), lerp(150, 170, q), now, 1, lerp(1, 0.8, q)); pair(now, 0.35);
    },
    dream({ s, now }) {
      // 过道里起了一层雾：他跟着那片光走，像在梦里
      const k = ramp(s, 0, 6), X = lerp(40, 190, k); passage(now, { torch: 0.35 }); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 50]; haze(((a * 1240 + now * 14) % 1240) + L, 150 + c * 110, 130, 34, 0.75, '150,160,210'); } angel(X + 120, 150, now, 1, 1.1); prints((t) => [lerp(40, 190, t), 246], k, PETER, 1.2, 0.09); haze(X, 214, 60, 40, 0.8, '214,206,250'); peter(X, 220, now, 7.8, 0.85);
    },
    posts({ s, now }) {
      // 两道岗：卫兵的光暗着，没有动
      const k = ramp(s, 0, 6.6), X = lerp(-20, 380, k), y = 250; passage(now, { torch: 0.8 }); for (const x of [120, 280]) { box(x - 34, 176, 68, 9, '#6a4a30', WOOD, 1, 1.2); for (const e of [-28, 24]) box(x + e, 184, 5, 26, '#5a4430', WOOD, 1, 1); for (const e of [-20, 20]) { one(x + e, 206, FOE, 6.4, 0.45, now); spear(x + e + (e < 0 ? -9 : 9), 218, 72, 0); } } angel(X + 44, y - 34, now, 1, 0.85); peter(X, y, now, 7.8); prints((t) => [lerp(-20, 380, t), y + 10], k, PETER, 1.1, 0.04);
    },
    gate({ s, now }) {
      // 大铁门，没有人碰，自己往外开；外面是城
      const o = ramp(s, 1.4, 5.2); sky(1); wall(L, -60, 1240, 256, '#26304e', 26); if (o > 0) { box(118, 30, 164, 166, '#0a1022'); g.save(); path([[118, 30], [282, 30], [282, 196], [118, 196]]); g.closePath(); g.clip(); sky(1); far(120, 0.8); for (const [x, z] of [[150, 0.8], [214, 0.9], [270, 0.8]]) house(x, 178, z, now, { lit: 0.7, stair: 0 }); g.fillStyle = '#232b49'; g.fillRect(100, 178, 200, 40); g.fillStyle = `rgba(10,14,30,${1 - o})`; g.fillRect(100, 20, 200, 200); g.restore(); } for (const e of [-1, 1]) { const w = lerp(82, 16, o), X = 200 + e * 82; quad([[X, 30], [X - e * w, 30 + 12 * o], [X - e * w, 196 + 22 * o], [X, 196]], '#3a4256', IRON, 1, 2); for (const h of [0.12, 0.38, 0.64, 0.9]) { seg(X, 30 + 166 * h, X - e * w, 30 + 12 * o + (166 + 10 * o) * h, o > 0.5 ? '100,110,140' : IRON, 1, lerp(4, 2, o)); if (o < 0.6) for (const m of [0.2, 0.5, 0.8]) { ell(X - e * w * m, 30 + 12 * o * m + (166 + 10 * o * m) * h, 2.6 * (1 - o * 0.5), 2.6); fill('#d4def4'); } } } box(104, 16, 192, 15, '#59607c', STONE, 1, 1.5); for (const e of [104, 282]) box(e, 30, 14, 168, '#4a5272', STONE, 1, 1.3); ground(196, '#1d2442'); haze(200, 200, 170 * o, 60 * o, o); angel(244, 218, now, 1, 0.9); peter(180, 244, now, 8.4);
    },
    street({ s, now }) {
      const k = ramp(s, 0, 4.6), q = ramp(s, 4.4, 6), X = lerp(-10, 250, k); street(now, 0, 0.3); moon(60, 40, 0.8); prints((t) => [lerp(-10, 250, t), 240], k, PETER, 1.2, 0.06); angel(X + 56, lerp(196, 90, q), now, 1 - q, 1); peter(X, 226, now, 8); for (let n = 0; n < 10; n++) { const u = ramp(s, 4.6 + n * 0.08, 6 + n * 0.08); if (u > 0 && u < 1) { ell(X + 56 + (RND[n][0] - 0.5) * 60, lerp(196, 60, u), 1.8, 1.8); fill(`rgba(${HOLY},${1 - u})`); } }
    },
    know({ s, now }) {
      // 回头看：监牢在远处黑着，锁链丢在里面；他这边亮了
      const k = ramp(s, 1, 5.4); sky(1); far(140, 0.7); ground(170, '#1b2442'); wall(24, 92, 116, 80, '#222b46', 13); box(18, 85, 128, 8, '#3f4866', STONE, 1, 1.3); W.door(82, 172, 34, 54, { open: 1, glow: 0.05 }); road((t) => [lerp(90, 250, t), lerp(176, 240, t)], 10, 44); bond(66, 194, 0.9); prints((t) => [lerp(96, 244, t), lerp(182, 232, t)], 1, PETER, 1.2, 0.08); haze(262, 214, 190 * k + 10, 110 * k + 10, 1.1 * k); peter(262, 218, now, lerp(7, 11, k)); for (let n = 0; n < 9; n++) { const u = (now * 0.15 + n / 9) % 1; ell(262 + Math.sin(u * 6 + n) * 7, 204 - u * 180, 1.9, 1.9); fill(`rgba(255,236,190,${0.95 * k * Math.sin(Math.PI * u)})`); }
    },
    mary({ s, now }) {
      // 从上往下看进院子：屋里坐满了祷告的人，他从巷子走来
      const k = ramp(s, 0, 5.4); sky(1); moon(60, 36, 0.8); far(110, 0.7); ground(116, '#1a2340'); quad([[120, 122], [350, 122], [384, 236], [104, 236]], '#33405f', STONE, 1, 1.8); quad([[134, 132], [338, 132], [364, 224], [120, 224]], '#4a3e3a', STONE, 1, 1.3); lamp(236, 140, now, 1, 1); pray(now, [[162, 156], [196, 172], [232, 160], [268, 174], [304, 158], [176, 194], [216, 200], [256, 204], [298, 196]], 1); wall(104, 236, 280, 20, '#2c3858', 7); box(212, 232, 44, 24, '#6a4a30', WOOD, 1, 1.5); seg(234, 232, 234, 256, WOOD, 1, 1.3); const P = curve([-60, 272], [60, 280], [170, 284], [234, 272]); road(P, 20, 22); prints(P, k, PETER, 1.2, 0.05); const [x, y] = P(k); peter(x, y - 6, now, 8);
    },
    knock({ s, now }) {
      const k = ramp(s, 3, 6), x = lerp(344, 222, k); gateway(now, { lit: 0.1 + 0.9 * ramp(s, 2, 4) }); peter(164, 220, now, 8.6); for (let n = 0; n < 4; n++) { const u = (now * 0.55 + n / 4) % 1; g.beginPath(); g.arc(188, 152, 6 + u * 44, 0, TAU); ink('255,226,170', 0.9 * (1 - u), 2); } prints((t) => [lerp(344, 222, t), 66], k, RHODA, 1, 0.14); haze(x, 58, 44, 30, ramp(s, 2.4, 3.6), RHODA); one(x, 58, RHODA, 7, ramp(s, 2.4, 3.4), now);
    },
    joy({ s, now }) {
      // 从里面看：门还关着，她已经跑回屋里去了
      const k = ramp(s, 1.4, 5.4), J = (t) => [lerp(84, 246, t), 214 - Math.abs(Math.sin(t * Math.PI * 5)) * 20], [x, y] = J(k); A.room(now, { FY: 196, door: 60, open: 0, win: 330, view: () => sky(1) }); lamp(200, 80, now, 1, 1); for (let n = 0; n < 3; n++) { const u = (now * 0.5 + n / 3) % 1; ring(60, 150, 8 + u * 34, PETER, 0.8 * (1 - u), 1.8); } haze(60, 160, 40, 70, 0.7, PETER); trail(J, k, RHODA, 1.6, 0.03); haze(x, y, 60, 44, 1, RHODA); one(x, y, RHODA, 8.4, 1, now); [[280, 212], [304, 238], [334, 214], [276, 256], [350, 250]].forEach(([u, v], n) => one(u, v, n % 3 === 1 ? WOMAN : LAMP, 5.4, 1, now));
    },
    mad({ s, now }) {
      const k = ramp(s, 1, 4.4); upper(now, { open: 0 }); haze(120, 214, 60, 44, 1, RHODA); one(120, 212 - Math.abs(Math.sin(now * 5)) * 5, RHODA, 8, 1, now); [[236, 212], [262, 238], [292, 212], [318, 238], [344, 214], [286, 262], [240, 260]].forEach(([x, y], n) => { const X = lerp(x - 60, x + 14, k); one(X, y, n % 3 === 1 ? WOMAN : LAMP, 5.6, 1, now); if (n < 5) dots(now + n * 0.23, (u) => [lerp(X, 134, u), lerp(y, 214, u) - Math.sin(u * Math.PI) * 10], '190,200,230', k, 5); });
    },
    insist({ s, now }) {
      // 她还是指着门那边；他们想的却是一位天使
      const k = ramp(s, 1, 4.4); upper(now, { open: 0 }); one(284, 218, RHODA, 8, 1, now); dots(now, (u) => [lerp(296, 350, u), lerp(212, 160, u)], RHODA, 1, 6, 0.4); for (let n = 0; n < 3; n++) { const u = (now * 0.5 + n / 3) % 1; ring(352, 150, 6 + u * 26, PETER, 0.8 * (1 - u), 1.6); } [[70, 216], [48, 242], [100, 248], [134, 216], [160, 246], [116, 266]].forEach(([x, y], n) => { one(x, y, n % 3 === 1 ? WOMAN : LAMP, 5.6, 1, now); dots(now + n * 0.2, (u) => [lerp(x, 130, u), lerp(y - 8, 104, u)], HOLY, k, 4); }); haze(130, 84, 90 * k, 60 * k, k); angel(130, 80, now, 0.8 * k, 0.8);
    },
    open({ s, now }) {
      const o = ramp(s, 2, 5); gateway(now, { open: o, lit: 0.8 }); if (o < 0.3) for (let n = 0; n < 5; n++) { const u = (now * 0.9 + n / 5) % 1; g.beginPath(); g.arc(200, 146, 6 + u * 54, 0, TAU); ink('255,226,170', 0.95 * (1 - u) * (1 - o / 0.3), 2.2); } haze(200, 224, 130 * o + 20, 50, 0.8, PETER); peter(200, 226, now, 9); one(182, 176, RHODA, 6, o, now); for (const [x, y] of [[200, 166], [216, 178], [172, 160], [226, 162]]) { one(x, y, LAMP, 4.8, o, now); const u = (now * 0.4 + x * 0.1) % 1; ring(x, y, 7 + u * 8, LAMP, 0.7 * o * (1 - u), 1); }
    },
    hush({ s, now }) {
      // 杂乱的声音一圈圈平下来；他讲监牢里的事
      const k = ramp(s, 0.2, 2.6), q = ramp(s, 2.4, 6); upper(now, { open: 0 }); g.fillStyle = `rgba(10,14,34,${0.9 * q})`; g.fillRect(L * 2, 20, 2500, 174); peter(200, 222, now, 8.6); ROOM.forEach(([x, y], n) => { if (Math.abs(x - 200) < 32) return; one(x, y, n === 3 ? RHODA : n % 3 === 1 ? WOMAN : LAMP, 5.4, 1, now); for (let m = 0; m < 3; m++) { const u = (now * 0.5 + m / 3 + n * 0.2) % 1; ring(x, y, 7 + u * 16, LAMP, 0.8 * (1 - u) * (1 - k), 1.2); } }); fade(ramp(q, 0, 0.35), () => { haze(74, 100, 60, 46, 0.7); bond(74, 128, 0.9); angel(74, 84, now, 1, 0.5); }); fade(ramp(q, 0.3, 0.65), () => { box(172, 56, 56, 76, '#0a1022', IRON, 1, 1.5); haze(200, 110, 40, 40, 0.9); for (const e of [-1, 1]) quad([[200 + e * 28, 56], [200 + e * 18, 62], [200 + e * 18, 142], [200 + e * 28, 132]], '#3a4256', IRON, 1, 1.4); }); fade(ramp(q, 0.6, 1), () => { for (const [x, z] of [[300, 0.6], [350, 0.7]]) house(x, 130, z, now, { lit: 0.8, stair: 0 }); }); trail((t) => [lerp(108, 166, t), 100], ramp(q, 0.2, 0.5), GOLD, 1.7, 0.12); trail((t) => [lerp(234, 276, t), 100], ramp(q, 0.5, 0.8), GOLD, 1.7, 0.16);
    },
    away({ s, now }) {
      const k = ramp(s, 0, 6.2), P = curve([90, 214], [160, 290], [260, 200], [366, 158]); sky(1); moon(300, 44, 0.9); hills(130, L, R, 0.8); g.fillStyle = '#18213e'; g.fillRect(L, 129, R - L, 500); A.jerusalem(64, 206, 0.52, now, { lit: 0.5 }); road(P, 24, 6); tufts(150, 110, now, 60); A.olive(250, 262, 1.1, now); A.olive(330, 226, 0.8, now); prints(P, k * 0.94, PETER, 1.2, 0.045); const [x, y] = P(lerp(0.06, 0.94, k)); peter(x, y - 7, now, lerp(8.4, 5, k));
    },
    chaos({ s, now }) {
      const k = ramp(s, 0, 2); jail(now, { open: 1, glow: 0.05, bar: 0, day: 0.7 }); bond(200, 228, 0.9); for (let n = 0; n < 12; n++) { const d = RND[n + 44][2], sp = 0.9 + d, x = 200 + (n - 5.5) * 32 + Math.sin(now * sp * 1.6 + n * 2) * 34 * k, y = 242 + (n % 3) * 13 + Math.cos(now * sp * 1.9 + n) * 9 * k; one(x, y, FOE, 5.8, 1, now); if (n % 4 === 1) spear(x + 9, y + 14, 48, Math.sin(now * 2 + n) * 0.25 * k); }
    },
    search({ s, now }) {
      // 王前面，四个看守站成一排，一个个灭下去
      const k = cl((s - 1.2) / 4.6); sky(1); far(150, 0.6); A.palace(200, 176, 1.4); ground(176, '#1d2442'); haze(200, 200, 110, 50, 0.9, '220,60,50'); ruler(200, 200, 9); [[92, 236], [152, 250], [248, 250], [308, 236]].forEach(([x, y], n) => { const q = ramp(k * 4, n, n + 1); snuff(x, y, FOE, 7, q, now); at(x + 14, y + 22, 1.5 * q, () => spear(0, 0, 50, 0)); });
    },
    down({ s, now }) {
      const k = ramp(s, 0, 6.2), P = curve([344, 134], [250, 140], [240, 236], [110, 226]); day(0.65); hills(110, 100, R + 200, 1); g.fillStyle = '#26324e'; g.fillRect(L, 109, R - L, 500); K.water(0, 8, 0.05, 150); shape([[70, 150], [120, 200, 60, 250], [40, 280, 40, 320]]); g.lineTo(R, 320); g.lineTo(R, 150); g.closePath(); fill('#26324e'); ink(STONE, 0.9, 1.4); A.jerusalem(350, 130, 0.36, now); town(94, 222, 0.46, now, 0.8, { shrine: 1 }); road(P, 8, 22); tufts(180, 90, now, 40); prints(P, k, KING, 1.2, 0.05); for (const d of [0.16, 0.1]) { const [x, y] = P(cl(k - d)); one(x, y - 6, FOE, 5, 1, now); spear(x + 8, y + 6, 34, 0); } const [x, y] = P(k); ruler(x, y - 8, 7);
    },
    grain({ s, now }) {
      // 从王的地里往两座城运粮；他一怒，路断了，城暗下去
      const k = ramp(s, 2, 5.6); day(0.45); K.water(0, 7, 0.05, 130); shape([[60, 130], [70, 190, 50, 240], [40, 270, 44, 320]]); g.lineTo(R, 320); g.lineTo(R, 130); g.closePath(); fill('#26324e'); ink(STONE, 0.9, 1.5); [[104, 168], [98, 244]].forEach(([x, y]) => { haze(x, y - 14, 60, 30, 1 - k); town(x, y, 0.36, now, lerp(1, 0.08, k)); }); for (const [y, h] of [[200, 30], [228, 34], [260, 38]]) A.ears(270, 390, y, h, 0, now); haze(330, 150, 40 + 110 * k, 30 + 50 * k, k, '230,60,50'); ruler(330, 148, 8.4); [[104, 172], [98, 248]].forEach(([x, y], n) => { for (let m = 0; m < 6; m++) { const u = (now * 0.12 + m / 6 + n * 0.1) % 1, X = lerp(262, x + 40, u), Y = lerp(220, y + 4, u); fade((1 - k) * Math.sin(Math.PI * u), () => { shape([[X - 6, Y], [X - 7, Y - 10, X, Y - 12], [X + 7, Y - 10, X + 6, Y]]); g.closePath(); fill('#a8865a'); ink('250,222,170', 1, 1); }); } }); for (let n = 0; n < 7; n++) { const q = ramp(k, n * 0.1, 0.4 + n * 0.1); if (q > 0) A.stone(222 + (n % 2) * 8, 176 + n * 14, 0.9 * q, n); }
    },
    peace({ s, now }) {
      const k = ramp(s, 0.2, 2.8), q = ramp(s, 2.8, 5.8); A.hall(now, { day: 0.4, water: 0 }); for (let n = 0; n < 3; n++) box(300 - n * 10, 178 + n * 9, 90 + n * 20, 9.4, '#4a5272', STONE, 1, 1.1); haze(344, 160, 80, 46, 1 - q * 0.8, '230,60,50'); ruler(344, 160, 9); one(240, 208, BLAS, 7.6, 1, now); [[-60, 222], [-84, 240], [-40, 246], [-100, 222], [-66, 264]].forEach(([x, y], n) => one(x + 200 * k + (n % 2) * 6, y, n % 2 ? '150,214,230' : '236,214,150', 6, 1, now)); dots(now, (u) => [lerp(150, 232, u), lerp(226, 210, u)], '236,214,150', ramp(s, 2, 3), 6); dots(now, (u) => [lerp(248, 334, u), lerp(202, 166, u)], BLAS, q, 6);
    },
    robe({ s, now }) {
      // 银光闪闪的袍子平铺在台阶上，太阳一照满是亮点；他在高台上，离袍子远一点
      const k = ramp(s, 0.4, 5); stage(now, { day: 0.85 }); sun2(60, lerp(110, 40, k), 12); haze(240, 150, 130 * k, 70 * k, k, '236,240,255'); ruler(158, 98, 10); fade(ramp(k, 0, 0.3), () => mantle(240, 128, lerp(0.6, 1, k), now, { shine: k })); FACE.forEach(([x, y], n) => one(x, y, n % 3 ? '236,214,170' : '150,214,230', 4.8, 1, now));
    },
    shout({ s, now }) {
      const k = ramp(s, 1, 5.4); stage(now, { day: 0.85 }); sun2(60, 40, 12); mantle(240, 128, 1, now, { shine: 1 }); FACE.forEach(([x, y], n) => { const c = n % 3 ? '236,214,170' : '150,214,230', u = Math.abs(Math.sin(now * 4 + n)); one(x, y - u * 6 * k, c, 4.8, 1, now); if (n % 2 === 0) dots(now + n * 0.17, (t) => [lerp(x, 158, t), lerp(y - 8, 104, t)], c, k, 3, 0.35); }); haze(158, 92, 60 + 130 * k, 40 + 70 * k, 0.8 + 0.5 * k, '255,214,110'); ruler(158, 98, lerp(10, 15, k));
    },
    struck({ s, now }) {
      const k = ramp(s, 0.2, 1.8), q = ramp(s, 1.8, 4.6); stage(now, { day: 0.85 * (1 - k * 0.8) }); mantle(240, 128, 1, now, { shine: 1 - q }); angel(158, lerp(-30, 26, k), now, k, 1.2); for (let n = 0; n < 5; n++) seg(150 + n * 4, 46, 150 + n * 4, lerp(46, 88, k), HOLY, 0.9 * k * (1 - q), 1.6); haze(158, 98, 90, 50, 0.8 * q, '40,30,60'); ruler(158, 98, lerp(14, 7, q), lerp(1, 0.4, q)); FACE.forEach(([x, y]) => one(200 + (x - 200) * (1 + 0.3 * q), y + 4 * q, '206,204,214', 4.6, lerp(1, 0.7, q), now));
    },
    worms({ s, now }) {
      // 灯灭了，冠滚下台阶；王袍上蛀出一个个洞
      const k = ramp(s, 0.2, 1.8), q = ramp(s, 1.4, 6), t = ramp(s, 1.4, 3.6); stage(now, { day: 0.05 }); mantle(240, 128, 1, now, { shine: 0, holes: q }); snuff(158, 98, KING, 7, k, now); at(lerp(174, 84, t), lerp(96, 206, t * t), -t * 5.6, () => A.crown(0, 6, 1.4)); FACE.filter(([, y]) => y > 226).forEach(([x, y]) => one(200 + (x - 200) * 1.36, y + 4, '206,204,214', 4.4, 0.6, now));
    },
    grow({ s, now }) {
      const k = ramp(s, 0.2, 6); day(0.75 * k); hills(118, L, R, 0.9); g.fillStyle = '#1d2c46'; g.fillRect(L, 117, R - L, 500); [[60, 150, 0.3], [330, 146, 0.3], [200, 160, 0.34], [-160, 170, 0.4], [540, 170, 0.4]].forEach(([x, y, z], n) => village(x, y, z, 0.1 + 0.9 * ramp(k, n * 0.1, 0.5 + n * 0.1), now, n)); LAND.filter(([, y]) => y > 178).forEach(([x, y], n) => { const d = Math.abs(x - 200) / 640, q = ramp(k, d * 0.7, d * 0.7 + 0.3); if (q <= 0) return; const H = 26 * q * (y / 230); seg(x, y + 8, x, y + 8 - H, '150,196,130', 1, 1.6); for (const e of [-1, 1]) { ell(x + e * 5 * q, y + 8 - H * 0.5, 5 * q, 2.2 * q, -e * 0.6); fill('#5e8a5a'); } haze(x, y + 6 - H, 26 * q, 20 * q, q); one(x, y + 6 - H, n % 5 === 2 ? WOMAN : WARM, 4.8, q, now); });
    },
    back({ s, now }) {
      const t = lerp(0.04, 0.9, ramp(s, 0, 6.6)), P = curve([60, 176], [120, 270], [220, 270], [360, 196]); day(0.6); hills(112, L, R, 0.9); g.fillStyle = '#22304c'; g.fillRect(L, 111, R - L, 500); A.jerusalem(50, 164, 0.44, now); town(362, 176, 0.36, now, 1, { shrine: 1 }); road(P, 10, 20); tufts(190, 90, now, 50); A.olive(200, 190, 0.8, now); prints(P, t, MARKJ, 1.2, 0.045); const [x, y] = P(t); one(x + 16, y - 10, BARNABAS, 7.2, 1, now); paul(x - 4, y - 6, now, 7.2); one(x - 24, y - 12, MARKJ, 6.4, 1, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
