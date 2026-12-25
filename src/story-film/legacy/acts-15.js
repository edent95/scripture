// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 15 章故事版的画面：外族人要不要受割礼、彼得和雅各的话、一封信、两个人分开走。
// 光色照第 1 章。这几章另加：雅各（耶路撒冷带头的那位）浅草黄 JAMES，马可 淡黄 MARK；从犹太下来的人、法利赛人一派 淡紫 PHAR；外族人 蓝白，信了、得了安慰转成暖白 WARM。
//
// ── roadProps(K)：第 15–21 章（保罗在路上）共用的零件 ──
// 用法：从这一章 import { roadProps, … }；const A = roadProps(K)。A = actsProps 的全部，再加：
//   A.H 帖撒罗尼迦前书的 thessProps（港城 H.portCity、软烟 H.smoke…，它的 haze 是 (x, y, r, 浓淡, 颜色)）；A.tents 做帐篷的零件 goat、needleKit、tent
//   atlas({ lon, lat, z }) 从天上看的地中海东部，返回把经纬度变成画面位置的函数；PLACE 是各城的经纬度；spot(xy, lit) 图上的一座城；trail(pts, k, now) 图上走过的路，返回走到哪里
//   syn(now, { read, dark }) 会堂里面（地在 y=196，念经的木架在 x=200）；warm(x, y, k, now, r) 一点光，k 从蓝白转成暖白；folk(点表, now, k) 一群这样的光；mob(点表, now, a) 闹事的人（红，几支火把）
//   gate(x, y, k, lit) 平顶的石头城门（没有垛口）；rock(x, y, k) 石头；yoke(x, y, k) 牛轭；cloth(x, y, k, c) 叠好的长布；pouch(x, y, k, full) 钱袋；seaDay(now, { day }) 白天的海；merchant(x, y, z, now, sail, flip) 船
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { BARNABAS, FOE, HOLY, PAUL, PETER, PHAR, RND, SILAS, STONE, TIM, WOMAN, WOOD, actsProps, scatter } from './acts-1.js';
import { WARM, thessProps } from '../1thessalonians-1.js';
import { tentWork } from '../1thessalonians-2.js';

export { WARM };
export const JAMES = '214,226,180', MARK = '240,222,150', ROPE = '206,176,128';
export const PLACE = { antioch: [36.15, 36.2], tyre: [35.25, 33.27], ptol: [35.1, 32.92], caes: [34.92, 32.5], samaria: [35.25, 32.25], jeru: [35.2, 31.78], sidon: [35.4, 33.6], damas: [36.3, 33.5], tarsus: [34.9, 36.92], derbe: [33.35, 37.35], lystra: [32.5, 37.6], icon: [32.5, 37.95], pisid: [31.2, 38.3], perga: [30.85, 36.96], salamis: [33.85, 35.2], paphos: [32.45, 34.8], troas: [26.2, 39.75], samoth: [25.55, 40.42], neap: [24.4, 40.95], phil: [24.28, 41.1], amph: [23.84, 40.82], apol: [23.45, 40.62], thess: [22.95, 40.68], berea: [22.2, 40.5], athens: [23.72, 38.02], corinth: [22.9, 37.9], cench: [23.02, 37.85], eph: [27.4, 37.98], assos: [26.35, 39.5], mity: [26.52, 39.12], chios: [26.12, 38.3], samos: [26.9, 37.72], milet: [27.3, 37.55], cos: [27.15, 36.85], rhodes: [28.15, 36.4], patara: [29.35, 36.28], alex: [29.95, 31.2] };
const LAND = [
  [[-20, 62], [-20, 44.5], [13.5, 45.6], [15.5, 43.6], [19.4, 41.9], [19.3, 40.5], [20, 39.75], [20.7, 39], [21.1, 38.35], [22.4, 38.4], [22.9, 38.1], [22.5, 38.05], [21.8, 38.28], [21.2, 37.9], [21.6, 37.4], [21.7, 36.85], [22.05, 37], [22.4, 36.45], [22.75, 36.8], [23.1, 36.5], [22.9, 37.3], [23.4, 37.35], [23.12, 37.9], [23.5, 37.98], [24.05, 37.68], [24, 38.2], [23.4, 38.5], [22.75, 38.85], [23.05, 39.05], [22.95, 39.35], [23.3, 39.2], [23.1, 39.5], [22.68, 40], [22.6, 40.45], [22.92, 40.62], [22.85, 40.4], [23.3, 40.2], [23.4, 39.95], [23.72, 39.95], [23.4, 40.25], [23.95, 39.97], [23.8, 40.22], [24.3, 40.12], [23.75, 40.72], [24.4, 40.92], [25.1, 40.95], [26, 40.8], [26.8, 40.6], [26.2, 40.1], [26.7, 40.35], [27.5, 40.65], [27.5, 40.98], [28.9, 41.05], [29.1, 41.2], [28, 41.9], [27.7, 42.6], [28.2, 43.5], [29.5, 45], [31, 46.6], [33, 46], [33.5, 44.6], [36.5, 45.2], [37.5, 47], [60, 47], [60, 62]],
  [[26.2, 40], [26.1, 39.5], [26.9, 39.5], [26.7, 39.2], [27, 38.9], [26.8, 38.6], [26.3, 38.3], [26.7, 38.1], [27.2, 37.95], [27, 37.65], [27.25, 37.5], [27.5, 37.1], [27.4, 36.7], [28.1, 36.7], [28.9, 36.7], [29.2, 36.25], [30.3, 36.3], [30.6, 36.85], [31.3, 36.8], [32.3, 36.1], [33, 36.1], [33.9, 36.25], [34.6, 36.75], [35.6, 36.6], [36.1, 36.8], [35.8, 36.3], [36, 35.95], [35.75, 35.5], [35.9, 34.7], [35.6, 34.1], [35.2, 33.3], [35.02, 32.9], [34.9, 32.5], [34.7, 32], [34.5, 31.5], [34, 31.2], [33, 31.1], [32.3, 31.3], [31, 31.6], [30, 31.25], [29, 30.85], [25, 31.6], [23, 32.7], [20, 31], [-20, 34], [-20, 10], [60, 10], [60, 43], [41.5, 41.5], [39, 41.1], [36.5, 41.3], [35, 42], [33, 42], [31.4, 41.3], [30, 41.15], [29.1, 41.2], [29, 41], [29.9, 40.7], [29, 40.45], [27.8, 40.45], [27.3, 40.4], [26.7, 40.25]],
  [[32.3, 35.05], [32.45, 34.7], [33, 34.6], [33.6, 34.85], [34.05, 34.98], [33.95, 35.25], [34.55, 35.68], [33.7, 35.4], [33, 35.35], [32.9, 35.15]], [[23.5, 35.5], [24.2, 35.5], [25, 35.35], [26.3, 35.25], [26.1, 35], [24.7, 34.95], [23.6, 35.2]],
  [[25.85, 39.25], [26.4, 39.35], [26.6, 39.05], [26.1, 38.98]], [[25.95, 38.55], [26.15, 38.5], [26.05, 38.2], [25.9, 38.3]], [[26.6, 37.75], [26.85, 37.8], [27.05, 37.72], [26.7, 37.65]], [[26.95, 36.8], [27.3, 36.9], [27.15, 36.75]], [[27.7, 36.15], [28.2, 36.45], [28.05, 36.05], [27.8, 35.9]], [[25.42, 40.5], [25.72, 40.5], [25.66, 40.4]], [[24.55, 40.76], [24.76, 40.65], [24.62, 40.58]], [[23, 39], [23.5, 38.95], [24.2, 38.55], [24.55, 38], [24.2, 38.15], [23.5, 38.6]], [[25.1, 39.98], [25.4, 39.95], [25.3, 39.8], [25.05, 39.85]], [[25.4, 37.15], [25.62, 37.05], [25.45, 36.95]], [[24.8, 37.8], [25, 37.6], [24.85, 37.6]], [[12.5, 38], [15.6, 38.2], [15.1, 36.7]], [[8, 44.4], [12.4, 44.4], [14, 42.4], [16, 41.7], [18.4, 40.1], [16.8, 40.4], [17, 39], [15.8, 38], [15.7, 40], [12.3, 41.8], [10.5, 43]],
];
const PEAKS = [[30.6, 37.5], [31.8, 37.1], [33, 36.8], [34, 37.2], [34.8, 37.5], [35.9, 37.8], [36.7, 36.9], [36, 34.2], [36.2, 33.9], [35.9, 32.4], [29.6, 36.8], [28.6, 38.3], [29.8, 39], [32, 40.4], [34.4, 40.2], [37.6, 39.2], [21.2, 39.6], [21.6, 38.7], [22.3, 40.1], [23.4, 41.5], [25, 41.6], [22.4, 37.3], [21.2, 40.8], [35.2, 32], [39, 37.8], [27.9, 39.5]];

export function roadProps(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K;
  const A = actsProps(K), H = thessProps(K), { box, fade, haze, one, quad, room, shape, wall } = A;
  const warm = (x, y, k, now, r = 5) => { if (k < 0.99) one(x, y, LAMP, r, 1 - k, now); if (k > 0.01) one(x, y, WARM, r * 1.06, k, now); };
  const folk = (pts, now, k = 0, r = 4.4) => pts.forEach(([x, y, t], n) => { const u = typeof k === 'function' ? k(x, y, n) : k; if (u >= 0) warm(x, y + Math.sin(now * 0.9 + (t ?? n)) * 0.7, u, now, r * (0.88 + ((n * 0.618) % 1) * 0.26)); });
  const atlas = ({ lon, lat, z }) => {
    const P = ([a, b]) => [200 + (a - lon) * z * 0.8, 145 - (b - lat) * z]; g.fillStyle = '#0a1226'; g.fillRect(L, -400, R - L, 1100);
    g.beginPath(); for (let r = 0; r < 34; r++) for (let c = 0; c < 44; c++) { const x = L + c * 29 + (r % 2) * 14, y = -110 + r * 14; g.moveTo(x, y); g.quadraticCurveTo(x + 4, y - 2.4, x + 8, y); } ink(PALE, 0.13, 0.8);
    for (const Q of LAND) { path(Q.map(P)); g.closePath(); ink(PALE, 0.1, 9); fill('#1d2b50'); ink(LAMP, 0.9, 1.4); }
    for (const q of PEAKS) { const [x, y] = P(q), h = Math.min(11, z * 0.2); path([[x - h, y + h * 0.7], [x, y - h * 0.7], [x + h, y + h * 0.7]]); ink(PALE, 0.45, 1); seg(x, y - h * 0.7, x + h * 0.25, y + h * 0.4, PALE, 0.3, 0.8); }
    return P;
  };
  /** 图上的一座城：一圈小城墙，两间平顶屋；lit 点着多少 */
  const spot = ([x, y], lit = 0, k = 1) => at(x, y, 0, () => { g.scale(k, k); if (lit > 0.02) haze(0, -3, 34 * lit, 24 * lit, 1.1 * lit); box(-7, -11, 6, 8, '#2b3a66', STONE, 0.9, 0.9); box(0, -13, 7, 10, '#2b3a66', STONE, 0.9, 0.9); box(-11, -5, 22, 7, '#364672', STONE, 1, 1); box(-2.4, -4, 4.8, 6, `rgba(255,214,140,${0.12 + 0.88 * lit})`, STONE, 0.8, 0.7); for (const e of [-11, -6, -1, 4, 9]) box(e, -7, 2.4, 2.4, '#364672', STONE, 0.8, 0.6); if (lit > 0.02) box(2, -10, 2.6, 3, `rgba(255,214,140,${lit})`); });
  const along = (pts) => { const d = [0]; for (let n = 1; n < pts.length; n++) d.push(d[n - 1] + Math.hypot(pts[n][0] - pts[n - 1][0], pts[n][1] - pts[n - 1][1])); return (t) => { const q = cl(t) * d.at(-1); let n = 1; while (n < pts.length - 1 && d[n] < q) n++; const u = cl((q - d[n - 1]) / Math.max(0.001, d[n] - d[n - 1])); return [lerp(pts[n - 1][0], pts[n][0], u), lerp(pts[n - 1][1], pts[n][1], u)]; }; };
  const trail = (pts, k, now, { c = GOLD, who = [PAUL], r = 4.6 } = {}) => { const f = along(pts), N = 70; for (let n = 0; n < N * k; n++) { const [x, y] = f(n / N); ell(x, y, 1.7, 1.5); fill(`rgba(${c},0.95)`); } const e = f(k); if (who.length) haze(...e, 40, 30, 0.8); who.forEach((q, n) => one(e[0] + (n - (who.length - 1) / 2) * r * 2, e[1] - 7 - (n % 2) * 2, q, r * (n ? 0.85 : 1.05), 1, now)); return e; };
  /** 会堂里面：沿墙两级石凳，当中一个木架，上面摊着书卷 */
  const syn = (now, { read = 1, glow = 0.6, x = 200 } = {}) => {
    room(now, { FY: 190 }); for (const c of [-250, -130, -10, 110, 290, 410, 530, 650]) { box(c - 9, 44, 18, 146, '#39425f', STONE, 0.9, 1.3); box(c - 14, 44, 28, 8, '#4a5170', STONE, 1, 1.1); box(c - 13, 182, 26, 8, '#4a5170', STONE, 1, 1.1); }
    for (const [y, h, e] of [[164, 13, 0], [177, 15, 1]]) box(L, y, R - L, h, e ? '#3a4364' : '#323a5a', STONE, 0.9, 1.1); for (let q = -12; q < 24; q++) seg(q * 36 + 6, 177, q * 36 + 6, 192, STONE, 0.4, 0.8);
    for (const q of [-190, 50, 350, 590]) { box(q - 20, 104, 40, 5, '#5a4430', WOOD, 1, 1); A.lamp(q, 98, now, 1, 0.9); }
    haze(x, 190, 130, 80, glow); for (const e of [-1, 1]) { seg(x + e * 26, 222, x + e * 16, 190, '120,86,54', 1, 5); seg(x + e * 26, 222, x + e * 16, 190, WOOD, 0.8, 1); } seg(x - 22, 210, x + 22, 210, WOOD, 0.9, 2.4); box(x - 46, 184, 92, 7, '#6a4c30', WOOD, 1, 1.2); A.scroll(x, 166, 104, 34, read, 1, 4);
  };
  const mobTorch = (pts, now, a = 1, r = 4.6) => pts.forEach(([x, y, t], n) => { if (n % 4 === 1) A.torch(x + 7, y + 3, 0.8 * a, now + n, 0.08); light(x + Math.sin(now * 3 + (t ?? n)) * 1.1, y, r * (0.9 + ((n * 0.618) % 1) * 0.22), FOE, a); });
  const rock = (x, y, k = 1, c = '#4a5474') => at(x, y, 0, () => { g.scale(k, k); path([[-13, 4], [-11, -6], [-2, -11], [8, -8], [13, 1], [9, 7], [-7, 8]]); g.closePath(); fill(c); ink(STONE, 1, 1.4 / Math.max(0.6, k)); path([[-2, -11], [1, -2], [-3, 8]]); ink(STONE, 0.45, 0.9); });
  /** 牛轭：一根粗木横梁，下面两个弯木套，中间一个铁环 */
  const yoke = (x, y, k = 1, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); for (const e of [-1, 1]) for (const [c, w] of [['#', 0], [WOOD, 6], ['86,60,38', 3.4]]) { if (!w) continue; g.beginPath(); g.moveTo(e * 34 - 14, -2); g.bezierCurveTo(e * 34 - 14, 40, e * 34 + 14, 40, e * 34 + 14, -2); ink(c, 1, w); } shape([[-66, -6], [-50, -16, -34, -8], [-16, -2, 0, -9], [16, -2, 34, -8], [50, -16, 66, -6], [66, 3], [48, 0, 34, 5], [16, 9, 0, 3], [-16, 9, -34, 5], [-48, 0, -66, 3]]); g.closePath(); fill('#6a4c30'); ink(WOOD, 1, 1.6); for (const e of [-50, -30, -10, 14, 34, 52]) seg(e, -5, e + 10, -5, WOOD, 0.5, 0.9); ring(0, 11, 6, '176,186,212', 1, 2.4); }));
  /** 城门：两边平顶方塔，中间方门洞，上面一条大横石 */
  const gate = (x, y, k = 1, lit = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-66, 28]) { wall(e, -96, 38, 96, '#364264', 12); box(e - 4, -103, 46, 8, '#59607c', STONE, 1, 1.2); } wall(-28, -84, 56, 84, '#2f3a5a', 12); box(-32, -91, 64, 8, '#59607c', STONE, 1, 1.2); const q = g.createLinearGradient(0, -62, 0, 0); q.addColorStop(0, `rgba(150,110,76,${lit})`); q.addColorStop(1, `rgba(246,206,140,${lit})`); box(-19, -60, 38, 60, '#070b17'); box(-19, -60, 38, 60, q, GOLD, 1, 1.5); box(-26, -70, 52, 11, '#6a718c', STONE, 1, 1.3); });
  /** 叠好的长布：三层软软的褶，边上有流苏。c 0 白麻 1 褐 2 紫 3 青 */
  const cloth = (x, y, k = 1, c = 0) => at(x, y, 0, () => { g.scale(k, k); const [a, b] = [['#8c8672', '244,232,204'], ['#6a4a3a', '236,196,150'], ['#5a3a72', '220,186,244'], ['#3f5a62', '176,220,220']][c % 4]; for (let n = 0; n < 3; n++) { const w = 25 - n * 2.4, v = -n * 6.4, e = n % 2 ? 1 : -1; shape([[-w, v], [-w - 5, v - 4, -w + 1, v - 7.4], [0, v - 9.4 + e, w - 1, v - 7], [w + 5, v - 3.4, w, v + 0.6], [0, v + 2.4, -w, v]]); g.closePath(); fill(a); ink(b, 1, 1.2); shape([[-w + 5, v - 2.6], [0, v - 1.6, w - 6, v - 3]]); ink(b, 0.45, 0.9); } for (let n = 0; n < 7; n++) seg(-20 + n * 3.6, 1, -21 + n * 3.6, 5.4, b, 0.9, 1); });
  /** 钱袋：full 1 鼓着，0 瘪了搭在地上 */
  const pouch = (x, y, k = 1, full = 1) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(8, 24, full), w = lerp(17, 15, full); shape([[-6, -h], [-w - 4, -h * 0.55, -w, -2], [0, 4, w, -2], [w + 4, -h * 0.55, 6, -h]]); g.closePath(); fill('#6a4632'); ink('240,196,140', 1, 1.4); if (full > 0.5) { shape([[-6, -h], [-11, -h - 8, -3, -h - 6], [0, -h - 9, 4, -h - 6], [11, -h - 8, 6, -h]]); g.closePath(); fill('#7a563e'); ink('240,196,140', 1, 1.2); } else shape([[w - 4, -4], [w + 8, -10, w + 13, -1], [w + 10, 4, w - 2, 1]]), g.closePath(), fill('#7a563e'), ink('240,196,140', 1, 1.2); shape([[-8, -h], [0, -h + 3, 8, -h], [13, -h + 5, 15, -h + 12]]); ink(ROPE, 1, 1.8); for (const e of [-5, 4]) shape([[e, -h + 4], [e * 1.5, -h * 0.5, e * 1.4, -2]]), ink('240,196,140', 0.4, 0.9); });
  const merchant = (x, y, z, now, sail = 1, flip = 1) => H.voyage(x, y, z, now, sail, flip);
  const seaDay = (now, { day = 0.5, y = 176, far = 0.6 } = {}) => { if (day) A.day(day); else sky(1); if (far) hills(y - 6, L - 200, R + 200, far); water(0, 9, 0.06, y); };
  const flat = (y, c = '#1c2644') => { g.fillStyle = c; g.fillRect(L * 2, y, 2500, 500); seg(L, y, R, y, STONE, 0.6, 1.1); };
  return { ...A, H, tents: tentWork(H), along, atlas, cloth, flat, folk, gate, merchant, mobTorch, pouch, rock, seaDay, spot, syn, trail, warm, yoke };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('不照摩西的规矩受割礼', 'bar', 7),
  b('闹得不小', 'argue', 6.5),
  b('经过腓尼基和撒玛利亚', 'south', 8),
  b('都接待他们', 'gate', 6.5),
  b('法利赛人那一派的', 'law', 7),
  b('辩论了很久', 'meet', 7, { up: 1 }),
  b('在两边之间不作任何分别', 'houses', 7.5),
  b('背不动的轭', 'yoke', 7),
  b('靠主耶稣的恩典得救', 'grace', 7.5),
  b('都静了下来', 'told', 7),
  b('雅各开了口', 'james', 6, { up: 1 }),
  b('选取一群百姓', 'gather', 7.5),
  b('大卫倒塌了的帐幕', 'tent', 8),
  b('不要为难那些归向上帝的外族人', 'clear', 7.5),
  b('会堂里都诵读他的书', 'read', 7),
  b('选出来两个', 'pick', 7),
  b('用一些话搅扰你们', 'write', 7.5),
  b('把性命都豁出去的人', 'danger', 7.5),
  b('不该把别的重担加在你们身上', 'load', 7.5),
  b('把信交给他们', 'hand', 7),
  b('他们就欢喜了', 'glad', 7),
  b('又用许多话劝勉弟兄们', 'home', 7.5),
  b('保罗和巴拿巴却留在安提阿', 'stay', 7),
  b('到我们宣讲过主的道的每一座城', 'plan', 7.5),
  b('曾在旁非利亚离开他们', 'left', 7.5),
  b('最后彼此分开了', 'split', 8),
  b('保罗选了西拉', 'silas', 8),
];
const START = { ...Object.fromEntries(BEATS.map((q) => [q.set, {}])), meet: { up: 0 }, james: { up: 0 } };
const HALL = scatter(46, -60, 460, 216, 264, 151, 17), SIDE = scatter(12, 20, 150, 214, 258, 77, 19), SIDE2 = scatter(12, 252, 384, 214, 258, 79, 19), WIDE = scatter(64, -160, 560, 200, 266, 153, 20), PLAIN = scatter(90, -300, 700, 176, 266, 154, 22);
const OLD = [[36, 220], [64, 236], [100, 226], [136, 242], [264, 240], [298, 228], [336, 238], [366, 222]];

const sets = (K) => {
  const A = roadProps(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { H, along, atlas, box, breath, coin, colonnade, crowd, curve, day, fade, far, flat, folk, ground, haze, house, jerusalem, kdoor, lamp, loaf, mat, merchant, olive, one, paul, paving, peter, prints, quad, road, rock, room, say, scroll, seaDay, shape, spot, syn, tents, tongue, trail, village, walkers, wall, warm, yoke } = A;
  /** 耶路撒冷教会聚会的大屋：两根柱子，靠墙坐一圈长老 */
  const big = (now, o = { door: 372, open: 0.35, win: 30 }) => { room(now, { FY: 194, ...o }); for (const x of [-120, 108, 292, 520]) { box(x - 9, 38, 18, 156, '#39425f', STONE, 0.9, 1.3); box(x - 14, 36, 28, 8, '#4a5170', STONE, 1, 1.1); box(x - 14, 186, 28, 9, '#4a5170', STONE, 1, 1.1); } box(150, 122, 100, 5, '#5a4430', WOOD, 1, 1.1); lamp(170, 116, now, 1, 1); lamp(230, 116, now, 1, 1); box(124, 182, 152, 12, '#3a4364', STONE, 0.9, 1.1); };
  const elders = (now, a = 1) => [[134, 176], [152, 178], [172, 175], [230, 177], [250, 175], [268, 178]].forEach(([x, y]) => one(x, y, '226,232,246', 4.6, a, now));
  /** 瓦顶屋一屋子人：安提阿的弟兄 */
  const antioch = (now, d = 0.4) => { day(d); far(140, 0.8); shape([[L, 150], [-60, 120, 60, 96], [150, 70, 230, 100], [330, 140, R, 150], [R, 300], [L, 300]]); g.closePath(); fill('#18223f'); ink(PALE, 0.5, 1); for (let n = 0; n < 9; n++) { const x = -30 + n * 34; seg(x, 118 - Math.sin((n / 8) * 3) * 22, x + 12, 138 - Math.sin((n / 8) * 3) * 16, PALE, 0.22, 0.8); } H.colony(206, 200, 1.12, 0.6); };
  return {
    bar({ s, now }) {
      // 门里有光，人正往里走；一卷律法横过来，挡在门口
      const k = ramp(s, 1.6, 4); day(0.3); far(150); flat(200); for (const x of [-190, -80, 470, 590]) H.tileHouse(x, 204, 92, 52, 0.5); wall(118, 86, 164, 116, '#263458', 14); box(110, 78, 180, 10, '#59607c', STONE, 1, 1.3); { const q = g.createLinearGradient(0, 112, 0, 202); q.addColorStop(0, 'rgba(190,140,90,1)'); q.addColorStop(1, 'rgba(255,226,158,1)'); haze(200, 166, 120, 90, 0.9 - 0.5 * k); box(168, 112, 64, 90, '#0a0f1f'); box(168, 112, 64, 90, q, GOLD, 1, 1.6); }
      for (const [x, y, d] of [[186, 194, 0], [208, 192, 0.1], [198, 198, 0.25]]) light(x, lerp(236, y, ramp(s, d, 1.6 + d)), 4.4, WARM, 1);
      at(lerp(-120, 200, k), 182, 0, () => { A.scroll(0, 0, 124, 40, 1, 1, 5); }); [[lerp(-180, 116, k), 212], [lerp(-160, 134, k), 226], [lerp(-200, 96, k), 228]].forEach(([x, y]) => one(x, y, PHAR, 5.6, 1, now)); say(134, 214, 0.3, now, PHAR, k, 60, 10, 0.5);
      [[196, 244], [222, 236], [244, 250], [270, 238], [214, 258], [300, 252], [172, 254]].forEach(([x, y], n) => one(x, lerp(y - 12, y, k), LAMP, 4.8, 1, now + n));
    },
    argue({ s, now }) {
      // 一屋子人分成两边，话在当中撞上；中间留出的空地越来越宽
      const k = ramp(s, 0.4, 4.4); room(now, { FY: 194, win: 60, door: 346, open: 0.2 }); box(170, 118, 60, 5, '#5a4430', WOOD, 1, 1); lamp(200, 112, now, 1, 1.1); folk(SIDE.map(([x, y]) => [x + 34 - 62 * k, y, x]), now, 0.4); folk(SIDE2.map(([x, y]) => [x - 34 + 62 * k, y, x]), now, 0);
      paul(140, 214, now, 7.4); one(120, 230, BARNABAS, 6.6, 1, now); for (const [x, y] of [[262, 212], [282, 226], [258, 236]]) one(x, y, PHAR, 6, 1, now); say(148, 212, 0, now, PAUL, 1, 52, 10, 0.5); say(254, 212, Math.PI, now + 0.3, PHAR, 1, 52, 10, 0.5); haze(201, 212, 34 * k, 40 * k, 0.8 * k, FOE); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + n, q = (now * 0.7 + n * 0.37) % 1; seg(201 + Math.cos(t) * 7, 212 + Math.sin(t) * 7, 201 + Math.cos(t) * (9 + q * 14), 212 + Math.sin(t) * (9 + q * 14), '255,214,170', 0.9 * (1 - q) * k, 1.5); }
    },
    south({ s, now }) {
      // 从安提阿沿海岸往南：腓尼基、撒玛利亚，走过一城亮一城
      const k = 0.03 + 0.97 * ramp(s, 0.2, 7.4), P = atlas({ lon: 35.7, lat: 34.1, z: 44 }), W = [PLACE.antioch, [36.1, 35.3], [36.05, 34.4], PLACE.sidon, PLACE.tyre, [35.35, 32.85], PLACE.samaria, PLACE.jeru].map(P), at0 = along(W); for (const [q, t] of [[PLACE.antioch, 0], [[36.05, 34.4], 0.42], [PLACE.sidon, 0.6], [PLACE.tyre, 0.67], [PLACE.samaria, 0.9], [PLACE.jeru, 0.99]]) spot(P(q), t ? ramp(k, t - 0.03, t + 0.02) : 1, q === PLACE.jeru || q === PLACE.antioch ? 1.5 : 1); trail(W, k, now, { who: [PAUL, BARNABAS] }); at0(0);
    },
    gate({ s, now }) {
      const k = ramp(s, 0.4, 4.8); day(0.45); far(140); wall(L, 98, 1240, 108, '#2b3554', 14); box(L, 90, 1240, 9, '#4a5170', STONE, 1, 1.2); A.gate(200, 206, 1.36, 1); flat(204, '#212a48');
      SIDE.slice(0, 9).forEach(([x, y], n) => one(lerp(200 + (n - 4) * 5, x + 20, k), lerp(200, y, k), n % 4 === 2 ? WOMAN : LAMP, 4.8, ramp(s, n * 0.1, 0.6 + n * 0.1), now)); SIDE2.slice(0, 8).forEach(([x, y], n) => one(lerp(200 + (n - 4) * 5, x - 8, k), lerp(200, y, k), LAMP, 4.8, ramp(s, n * 0.1, 0.6 + n * 0.1), now)); peter(174, lerp(204, 224, k), now, 6); one(226, lerp(204, 224, k), JAMES, 6, 1, now); haze(200, 236, 90 * k, 36 * k, 0.8 * k); paul(192, lerp(290, 244, k), now, 7); one(212, lerp(296, 250, k), BARNABAS, 6.2, 1, now);
    },
    law({ s, now }) {
      // 几个人站起来；一长卷律法摊开，旁边一把小石刀、一块叠好的布
      big(now); elders(now, 0.9); const k = ramp(s, 0.6, 3), q = ramp(s, 2, 5.6); mat(200, 256, 150); folk(HALL.filter(([x, y]) => x < 30 || x > 372 || y < 0), now, 0); at(196, 234, 0, () => A.scroll(0, 0, lerp(40, 236, q), 42, 1, 1, Math.max(1, Math.round(lerp(1, 8, q)))));
      at(344, 244, -0.5, () => { path([[-13, 3], [-4, -6], [12, -3], [15, 2], [4, 6]]); g.closePath(); fill('#7a84a4'); ink('236,242,255', 1, 1.4); for (const e of [-3, 3, 8]) seg(e, -4, e - 3, 4, '236,242,255', 0.6, 0.8); }); [[84, 214], [112, 206], [66, 200], [140, 200]].forEach(([x, y], n) => one(x, lerp(y + 12, y - 8, k), PHAR, lerp(4.6, 6.6, k), 1, now + n)); say(112, 198, 0.1, now, PHAR, k, 90, 12, 0.4); paul(306, 206, now, 6.4); one(326, 214, BARNABAS, 5.8, 1, now); A.cloth(380, 250, 0.7, 0);
    },
    meet({ s, now, p }) {
      // 争论的话在屋里来回穿；彼得站起来，外族人的那一刻回到大家眼前
      big(now); elders(now); const u = p.up, busy = 1 - ramp(s, 2, 3.6); HALL.forEach(([x, y], n) => { if (Math.hypot(x - 200, (y - 214) * 1.4) > 44) one(x, y, n % 6 === 2 ? PHAR : LAMP, 4.4, 1, now + n); }); for (const [x, y, d, c] of [[70, 226, -0.2, PHAR], [330, 232, Math.PI + 0.2, LAMP], [104, 250, -0.3, LAMP], [300, 214, Math.PI, PHAR]]) say(x, y, d, now + x, c, busy, 110, 10, 0.5);
      haze(200, 206, 110 * u, 70 * u, 0.9 * u, PETER); peter(200, lerp(240, 208, ramp(s, 1.8, 3.8)), now, lerp(5.6, 9.6, ramp(s, 1.8, 3.8))); const q = ramp(s, 3.6, 6); for (const e of [-1, 1]) say(200, 208, e > 0 ? -0.25 : Math.PI + 0.25, now, PETER, q, 120, 16, 0.5);
    },
    houses({ s, now }) {
      // 左边犹太人的平顶屋，右边外族人的瓦顶屋：从上面来的是同一阵风，中间那道墙落下去
      const k = ramp(s, 0.4, 3.4), q = ramp(s, 3.4, 6.6); sky(1); far(160, 0.7); flat(212, '#19223f'); house(76, 214, 1.5, now, { lit: 0.3 + 0.7 * k, stair: -1 }); H.tileHouse(324, 214, 128, 74, 0.3 + 0.7 * k); house(-140, 214, 1.2, now, { lit: 0.3 }); H.tileHouse(520, 214, 104, 60, 0.3); breath(now, k, 76, 178, { w: 92, n: 10 }); breath(now, k, 324, 178, { w: 92, n: 10 });
      for (let r = 0; r < 7; r++) for (let c = 0; c < 2; c++) { const f = ramp(q, (6 - r) * 0.09, (6 - r) * 0.09 + 0.4), n = r * 2 + c, x = 186 + c * 15 + (r % 2) * 5, y = 210 - r * 12; fade(1 - f * 0.55, () => at(lerp(x, 168 + RND[n][0] * 66, f), lerp(y, 214 + RND[n][1] * 12, f), f * (RND[n][2] - 0.5) * 2, () => box(-7, -11, 14, 11, '#46506e', STONE, 1, 1.1))); }
      [[40, 236], [66, 248], [94, 234], [120, 250], [78, 260]].forEach(([x, y], n) => { warm(lerp(x, x + 58, q), y, k, now, 5.2); if (n < 4) tongue(lerp(x, x + 58, q), y, k * 0.72, now); }); [[284, 236], [312, 250], [340, 234], [362, 250], [328, 262]].forEach(([x, y], n) => { warm(lerp(x, x - 58, q), y, k, now, 5.2); if (n < 4) tongue(lerp(x, x - 58, q), y, k * 0.72, now); });
    },
    yoke({ s, now }) {
      // 一副大轭拴着一车石头；一代一代的人都来拉过，拉不动；轭放下了
      const k = ramp(s, 0.2, 2.6), t = s < 4 ? Math.sin(s * 5) * 2 * k : 0, q = ramp(s, 4, 6.4); day(0.3); far(146, 0.8); ground(152, '#1b2440'); flat(226, '#1d2543');
      quad([[214, 196], [370, 196], [362, 210], [222, 210]], '#5a4430', WOOD, 1, 1.5); for (const x of [250, 336]) { ell(x, 216, 15, 15); fill('#4a3626'); ink(WOOD, 1, 2); for (const e of [-6, 6]) seg(x + e, 203, x + e, 229, WOOD, 0.6, 1); ell(x, 216, 3.4, 3.4); fill('#c49664'); } for (const [x, y, z] of [[240, 186, 1.2], [270, 184, 1.4], [304, 185, 1.4], [340, 186, 1.2], [256, 166, 1.2], [288, 164, 1.3], [322, 166, 1.2], [274, 147, 1.1], [306, 146, 1]]) rock(x, y, z);
      A.rope([[176 + t, lerp(190, 219, q)], [196, lerp(202, 219, q)], [216, 205]], 3.4); yoke(112 + t, lerp(182, 218, q), 1.05, lerp(0, -0.05, q)); for (const [x, y] of [[40, 246], [70, 254], [104, 260], [136, 256], [168, 248]]) one(lerp(x + 18, x - 18, q) + t * 1.4, y, q > 0.5 ? WARM : LAMP, 5.2, 1, now); [[-20, 236], [-50, 250], [-90, 240], [-130, 254]].forEach(([x, y]) => one(x, y, LAMP, 4, 0.5, now)); peter(190, 252, now, 6.4); for (let n = 0; n < 6; n++) seg(20 + n * 14 - t * 3, 232 + (n % 3) * 3, 32 + n * 14 - t * 3, 231 + (n % 3) * 3, STONE, 0.5 * k, 1);
    },
    grace({ s, now }) {
      // 两条路从两边来，进同一扇开着的门
      const k = ramp(s, 0.2, 6.6); sky(1); far(156, 0.7); ground(162, '#18213d'); kdoor(200, 176, 1.05, 0.95, now); const P = curve([-60, 262], [60, 262], [120, 236], [186, 186]), Q = curve([460, 262], [340, 262], [280, 236], [214, 186]); road(P, 16, 5); road(Q, 16, 5); haze(200, 200, 120, 40, 0.8);
      for (const [F, c] of [[P, PHAR], [Q, LAMP]]) for (let n = 0; n < 8; n++) { const t = 0.12 + k * 1.05 - n * 0.115; if (t <= 0 || t >= 0.97) continue; const [x, y] = F(t), w = ramp(t, 0.35, 0.75); one(x, y - 6 + (n % 3) * 3 - 3, c, 5.4 * lerp(1, 0.7, t), 1 - w, now); one(x, y - 6 + (n % 3) * 3 - 3, WARM, 5.6 * lerp(1, 0.7, t), w, now); }
    },
    told({ s, now }) {
      // 他们讲的事一样一样浮出来：海船、山路上的城、能走路的人留下的空铺
      big(now, {}); elders(now); const V = [[76, 98], [200, 84], [324, 98]]; V.forEach(([x, y], n) => { const k = ramp(s, 0.6 + n * 1.4, 2 + n * 1.4); fade(k, () => { haze(x, y, 78, 56, 1); if (n === 0) { for (let m = 0; m < 4; m++) { const v = [], w = 46 - m * 7; for (let q = -w; q <= w; q += 6) v.push([x + q, y + 16 + m * 5 + Math.sin(q * 0.2 + now * 1.4 + m) * 1.6]); path(v); ink(PALE, 0.8 - m * 0.14, 1.2); } H.voyage(x, y + 14, 0.46, now, 1); } if (n === 1) H.colony(x, y + 30, 0.42, 1); if (n === 2) { A.rolled(x - 18, y + 16, 0.9); for (let m = 0; m < 5; m++) { ell(x - 2 + m * 9, y + 24 - m * 3, 2.6, 1.6); fill(`rgba(${GOLD},0.9)`); } light(x + 42, y + 4, 4, WARM, 1); } }); });
      HALL.forEach(([x, y], n) => { if (Math.abs(x - 200) > 34 || y > 240) one(x, y, n % 6 === 2 ? PHAR : LAMP, 4.4, 1, now + n); }); haze(200, 222, 80, 36, 0.8); one(186, 218, BARNABAS, 7, 1, now); paul(212, 216, now, 7.4);
    },
    james({ s, now, p }) {
      big(now); const u = p.up; haze(200, 172, 90, 60, 0.8 * u, JAMES); one(200, lerp(178, 160, u), JAMES, lerp(5, 9, u), 1, now); elders(now, 0.9); if (p.up > 0.02) { say(200, 162, 0.4, now, JAMES, p.up, 90, 14, 0.5); say(200, 162, Math.PI - 0.4, now + 1, JAMES, p.up, 90, 14, 0.5); } HALL.forEach(([x, y], n) => one(lerp(x, 200 + (x - 200) * 0.72, u), y, n % 6 === 2 ? PHAR : LAMP, 4.4, 1, now + n)); peter(150, 206, now, 6);
    },
    pick({ s, now }) {
      // 人群让开一条路，两个人走到门口，和保罗、巴拿巴站在一起
      const q = ramp(s, 0.2, 2), k = ramp(s, 1.8, 6); room(now, { FY: 194, door: 320, open: 0.95, win: 60 }); box(150, 122, 60, 5, '#5a4430', WOOD, 1, 1.1); lamp(180, 116, now, 1, 1); HALL.forEach(([x, y], n) => { if (x > 292 && y < 240) return; const v = lerp(y, y < 238 ? 206 + (y - 214) * 0.4 : 256 + (y - 238) * 0.4, q); one(x, v, n % 6 === 2 ? PHAR : LAMP, 4.4, 1 - 0.4 * q, now + n); }); peter(96, 204, now, 6); one(120, 202, JAMES, 6.4, 1, now); haze(lerp(130, 290, k), 232, 80, 34, 0.9); one(lerp(140, 300, k), 230, SILAS, 8, 1, now); one(lerp(112, 276, k), 238, '190,214,255', 8, 1, now); paul(336, 214, now, 7.6); one(356, 226, BARNABAS, 7, 1, now); prints((e) => [lerp(110, 272, e), 244], k, LAMP, 1, 0.09);
    },
    gather({ s, now }) {
      // 夜里的平原，各处散着的光；其中一些被照亮，走到一处
      const k = ramp(s, 0.6, 2.8), q = ramp(s, 2.6, 6.8); sky(1); far(150, 0.8); ground(156, '#17203c'); village(46, 178, 0.42, 0.6, now); H.colony(360, 178, 0.42, 0.7); H.tileHouse(210, 176, 40, 24, 0.7); village(-160, 180, 0.5, 0.5, now, 0.3); H.colony(560, 180, 0.5, 0.6); haze(200, 60, 240 * k, 130 * k, 0.8 * k); haze(200, 226, 90 * q, 34 * q, q);
      PLAIN.forEach(([x, y], n) => { const pick = n % 4 === 1 && x > -100 && x < 500; if (!pick) return one(x, y, LAMP, 3.6, 0.65, now + n); const a = n * 2.4, r = 9 + (n % 7) * 6, u = lerp(x, 200 + Math.cos(a) * r * 1.5, q), v = lerp(y, 226 + Math.sin(a) * r * 0.6, q); if (k > 0.01 && q < 0.9) for (let m = 0; m < 3; m++) { const t = (now * 0.35 + m / 3 + n * 0.21) % 1; ell(u, lerp(v - 90, v - 6, t), 1.2, 1.2); fill(`rgba(255,232,176,${k * (1 - q) * Math.sin(Math.PI * t)})`); } warm(u, v, k, now, lerp(3.8, 4.8, k)); });
    },
    tent({ s, now }) {
      // 倒了的帐幕重新撑起来，里头点上灯，两边的人都来
      const k = ramp(s, 0.6, 4.4), q = ramp(s, 4, 7.4); day(0.32); far(150, 0.8); ground(156, '#1b2442'); olive(-40, 200, 1.1, now); olive(436, 200, 1.1, now); at(200, 226, lerp(0.05, 0, k), () => tents.tent(0, 0, lerp(1, 1.12, k), lerp(0.2, 1, k), k)); if (k < 0.96) fade(1 - k, () => { seg(96, 232, 164, 222, WOOD, 1, 4); seg(238, 226, 318, 236, WOOD, 1, 4); for (const [x, y] of [[80, 236], [330, 230], [210, 240]]) rock(x, y, 0.7); });
      haze(200, 206, 110 * k, 60 * k, 0.8 * k); if (k > 0.6) lamp(200, 200, now, (k - 0.6) * 2.5, 1.3); [[20, 250, 150, 238], [50, 262, 172, 252], [-30, 256, 122, 250], [384, 250, 252, 238], [350, 262, 228, 254], [432, 256, 280, 250], [-80, 246, 98, 260], [480, 246, 306, 260]].forEach(([x, y, u, v], n) => warm(lerp(x, u, q), lerp(y, v, q), q, now, 5.2));
    },
    clear({ s, now }) {
      // 路上拦着的石头搬开，人走过去；路旁只立着四件要避开的东西
      const k = ramp(s, 0.2, 3), q = ramp(s, 1.8, 7); day(0.38); far(140); ground(146, '#1b2542'); const P = curve([-70, 246], [80, 266], [230, 246], [330, 178]); road(P, 22, 9); kdoor(344, 172, 0.7, 0.9, now); [[150, 252, 124, 278], [170, 244, 210, 280], [186, 258, 258, 274], [164, 262, 60, 284], [204, 246, 300, 262]].forEach(([x, y, u, v], n) => rock(lerp(x, u, k), lerp(y, v, k) - Math.sin(Math.PI * k) * 14, 1.1));
      // 祭过偶像的肉、放绳套的架子、一碗血、拉着红幔子的门
      A.W.altar(40, 196, 34, 26, now, 0.7); box(26, 163, 28, 5, '#8a4a40', '240,170,150', 1, 1); seg(80, 198, 84, 184, WOOD, 1, 3); shape([[82, 190], [96, 184, 104, 190], [128, 184, 128, 193], [124, 201, 108, 198], [98, 195, 104, 190]]); ink(ROPE, 1, 2.2); for (const [x, y, d] of [[112, 192, 0.3], [118, 195, -0.4], [98, 199, 0.8]]) at(x, y, d, () => { shape([[-8, 0], [0, -5, 9, 0], [0, 4, -8, 0]]); g.closePath(); fill('#8a94b0'); ink('226,234,250', 0.9, 0.8); }); A.bowl(156, 196, 1.1, 0.8, '196,54,60'); box(196, 146, 34, 50, '#101830', STONE, 1, 1.4); for (let n = 0; n < 5; n++) { quad([[198 + n * 6, 148], [204 + n * 6, 148], [205 + n * 6, 195], [198 + n * 6, 195]], n % 2 ? '#7a2c3a' : '#93394a', '240,150,150', 0.7, 0.8); }
      for (let n = 0; n < 7; n++) { const t = 0.1 + q * 0.92 - n * 0.1; if (t <= 0 || t > 0.97) continue; const [x, y] = P(t); warm(x, y - 6 + (n % 3) * 4 - 4, ramp(t, 0.2, 0.8), now, lerp(5.6, 3.8, t)); }
    },
    read({ s, now }) {
      syn(now, { read: ramp(s, 0.6, 6.6) }); one(200 + Math.sin(ramp(s, 0.6, 6.6) * 9) * 30, 208, PHAR, 7, 1, now); [[20, 158], [70, 159], [136, 158], [160, 172], [240, 172], [264, 158], [330, 159], [376, 158], [44, 172], [96, 171], [314, 172], [356, 171], [-50, 159], [-90, 172], [450, 159], [500, 172]].forEach(([x, y], n) => one(x, y - 2, LAMP, 4.6, ramp(s, n * 0.1, 0.6 + n * 0.1), now)); [[60, 236], [104, 248], [148, 238], [252, 240], [296, 250], [342, 236], [30, 254], [374, 252]].forEach(([x, y], n) => one(x, y, n % 3 === 1 ? WOMAN : LAMP, 5, ramp(s, 1 + n * 0.12, 1.8 + n * 0.12), now));
    },
    write({ s, now }) {
      g.fillStyle = '#171f3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -120, 1240, 280, '#1b2443', 20); A.tableTop(166); haze(60, 150, 160, 110, 0.8); lamp(42, 182, now, 1, 1.6); H.papyrus(206, 206, 230, 84, { open: ramp(s, 0, 1.2), write: cl((s - 1) / 6) * 0.86, pen: ramp(s, 1, 1.4) }); H.inkpot(346, 228, 1.1); [[80, 134], [116, 126], [152, 132], [250, 132], [288, 126], [324, 134]].forEach(([x, y], n) => one(x, y, n === 2 ? PETER : n === 3 ? JAMES : '226,232,246', 5.6, 1, now));
    },
    danger({ s, now }) {
      // 从前在路司得：石头从城里飞出来，光暗下去，又亮起来，接着走
      const h = ramp(s, 1.4, 2.6) * (1 - ramp(s, 3.8, 5)); day(0.35); far(146); ground(152, '#1b2442'); wall(L, 118, 578, 88, '#2b3554', 14); box(L, 111, 580, 8, '#4a5170', STONE, 1, 1.1); A.gate(54, 206, 1.05, 0.7); flat(206, '#1f2846'); [[24, 222], [56, 230], [84, 220], [38, 240], [100, 236]].forEach(([x, y], n) => light(x, y, 5, FOE, 1)); const X = lerp(200, 344, ramp(s, 4.6, 7.2));
      for (let n = 0; n < 12; n++) { const q = ramp(s, 0.4 + n * 0.17, 1.5 + n * 0.17), [a, c] = RND[n + 60], x = lerp(70, 176 + a * 84, q), y = lerp(214, 232 + c * 28, q) - Math.sin(Math.PI * q) * 70; if (q > 0) rock(x, y, 0.5 + a * 0.35); } prints((q) => [lerp(200, 344, q), 246 - q * 14], ramp(s, 4.6, 7.2), PAUL, 1.1, 0.08); haze(X, 238, 60, 34, 0.6 * (1 - h)); paul(X, 238 - ramp(s, 4.6, 7.2) * 14, now, 7.6 * (1 - 0.3 * h), 1 - 0.72 * h); one(X + 24, 246 - ramp(s, 4.6, 7.2) * 14, BARNABAS, 6.6, 1, now);
    },
    load({ s, now }) {
      // 大包小包从驴背旁边搬走，只留下四小件
      const k = ramp(s, 0.4, 4.6); day(0.35); far(142); ground(148, '#1b2542'); const P = (t) => [lerp(-120, 520, t), 232 - t * 16]; road(P, 24, 18); const S = [[150, 226, 54, 34], [198, 228, 58, 38], [246, 226, 54, 34], [172, 190, 50, 32], [222, 189, 52, 34], [197, 154, 48, 30]]; S.forEach(([x, y, w, h], n) => { const q = ramp(k, (5 - n) * 0.13, (5 - n) * 0.13 + 0.35), d = n % 2 ? 1 : -1; at(lerp(x, 200 + d * (190 + n * 14), q), lerp(y, 214 + (n % 3) * 8, q) - Math.sin(Math.PI * q) * 26, d * q * 0.16, () => H.sack(0, 0, w / 30)); });
      const f = ramp(s, 4, 5.6); [[158, 226], [184, 230], [212, 230], [240, 226]].forEach(([x, y]) => fade(f, () => { haze(x, y - 5, 22, 16, 0.8); H.sack(x, y, 0.62); })); [[96, 250], [128, 258], [164, 254], [200, 260], [238, 255], [272, 258], [306, 250]].forEach(([x, y], n) => warm(x, y - 4 * f, f, now, 5.2));
    },
    hand({ s, now }) {
      const k = ramp(s, 0.2, 3.6), q = ramp(s, 3.2, 5.4); antioch(now, 0.35); flat(202, '#1e2745'); const X = lerp(420, 250, k); one(X, 226, SILAS, 6.4, 1, now); one(X + 20, 236, '190,214,255', 6.2, 1, now); paul(X + 40, 224, now, 6.6); one(X + 60, 234, BARNABAS, 6, 1, now); [[60, 222], [88, 236], [114, 224], [140, 240], [72, 252], [106, 256], [164, 228], [30, 238], [146, 258]].forEach(([x, y], n) => one(x + 14 * k, y, n % 4 === 2 ? WOMAN : LAMP, 5, 1, now)); const u = lerp(X - 16, 190, q), v = lerp(218, 214, q) - Math.sin(Math.PI * q) * 16; haze(u, v, 60, 36, 0.9); H.letter(u, v, 34, -0.1, 1.1);
    },
    glad({ s, now }) {
      // 念信：蓝白的光一排排转暖
      room(now, { FY: 194, win: 60, door: 346, open: 0.3 }); box(170, 104, 60, 5, '#5a4430', WOOD, 1, 1); lamp(200, 98, now, 1, 1.1); H.papyrus(200, 164, 190, 52, { open: ramp(s, 0, 1.2) }); one(200, 206, LAMP, 6.4, 1, now); const k = ramp(s, 1.6, 6); haze(200, 226, 230 * k, 60 * k, 0.8 * k); folk(WIDE.filter(([x, y]) => y > 210 && Math.hypot(x - 200, y - 206) > 24), now, (x) => ramp(k * 420, Math.abs(x - 200), Math.abs(x - 200) + 60), 4.6); paul(150, 208, now, 6.4); one(130, 216, BARNABAS, 5.8, 1, now); one(252, 208, SILAS, 6, 1, now); one(272, 216, '190,214,255', 5.8, 1, now);
    },
    home({ s, now }) {
      // 送行：两个人沿大路往南，一屋子人举着灯站在门口
      const t = ramp(s, 0.2, 7); day(0.42); far(140); ground(146, '#1b2542'); const P = curve([110, 236], [220, 262], [300, 210], [452, 196]); road(P, 18, 9); H.tileHouse(50, 212, 112, 66, 1); H.tileHouse(-90, 210, 100, 58, 0.7); H.tileHouse(-220, 210, 100, 58, 0.5); olive(250, 198, 0.9, now); olive(388, 186, 0.7, now); olive(520, 196, 1, now); [[70, 224], [92, 238], [48, 236], [116, 222], [74, 252], [30, 250], [104, 256]].forEach(([x, y], n) => warm(x, y, 1, now, 5)); prints(P, t * 0.76, GOLD, 1.1, 0.05); for (const [c, d] of [[SILAS, 0], ['190,214,255', 0.07]]) { const [x, y] = P(Math.max(0.02, t * 0.78 - d)); one(x, y - 7, c, 6.2, 1, now); } for (let n = 0; n < 6; n++) { const q = (now * 0.16 + n / 6) % 1, [x, y] = P(q * t * 0.72); ell(x, y - 26 - Math.sin(q * 9) * 3, 1.5, 1.5); fill(`rgba(255,232,176,${0.8 * Math.sin(Math.PI * q)})`); }
    },
    stay({ s, now }) {
      // 他们留在城里教导人：一扇扇窗亮起来
      antioch(now, 0.18); flat(202, '#1b2441'); for (const [x, w, d] of [[-150, 96, 3], [-30, 92, 1.6], [70, 88, 0.6], [330, 88, 1], [430, 92, 2.2], [550, 96, 3.4]]) H.tileHouse(x, 216, w, 54, ramp(s, d, d + 1.8)); haze(200, 234, 130, 40, 0.8); one(186, 224, BARNABAS, 7, 1, now); paul(214, 222, now, 7.6); say(214, 222, 0.2, now, PAUL, 1, 90, 14, 0.5); say(186, 224, Math.PI - 0.2, now, BARNABAS, 1, 90, 14, 0.5); folk(WIDE.filter(([x, y]) => y > 226 && Math.hypot(x - 200, (y - 224) * 1.4) > 30), now, (x, y, n) => ramp(s, 1 + (n % 9) * 0.4, 2.4 + (n % 9) * 0.4), 4.6);
    },
    plan({ s, now }) {
      // 头一趟走过的城：塞浦路斯、旁非利亚、彼西底、以哥念、路司得、特庇，一座一座想起来
      const P = atlas({ lon: 33.4, lat: 36.3, z: 58 }), C = ['antioch', 'salamis', 'paphos', 'perga', 'pisid', 'icon', 'lystra', 'derbe']; const W = [PLACE.antioch, [35.7, 36], ...C.slice(1).map((q) => PLACE[q])].map(P), k = ramp(s, 0.3, 6.6), f = along(W); for (let n = 0; n < 90 * k; n++) { const [x, y] = f(n / 90); ell(x, y, 1.5, 1.4); fill(`rgba(${LAMP},0.8)`); } C.forEach((q, n) => spot(P(PLACE[q]), n ? ramp(k, n * 0.12, n * 0.12 + 0.1) : 1, n ? 1.1 : 1.6)); const [x, y] = P(PLACE.antioch); paul(x + 26, y - 4, now, 6.4); one(x + 42, y + 8, BARNABAS, 5.8, 1, now);
    },
    left({ s, now }) {
      // 从前在旁非利亚的码头：船带着一点光开走，两个人留在岸上
      const t = ramp(s, 1, 7.2); A.harbour(now, { ship: 0, day: 0.35 }); const X = lerp(236, 352, t), z = lerp(1.05, 0.72, t); merchant(X, lerp(212, 192, t), z, now, ramp(s, 0.4, 2)); one(X - 6 * z, lerp(188, 176, t), MARK, 6 * z, 1, now); for (let n = 0; n < 7; n++) seg(X - 74 * z - n * 11, 208 + (n % 2) * 5, X - 66 * z - n * 11, 208 + (n % 2) * 5, LAMP, (0.6 - n * 0.07) * t, 1.1); paul(116, 226, now, 7.4); one(92, 236, BARNABAS, 6.6, 1, now);
    },
    split({ s, now }) {
      // 同一个路口：一个往左下海，一个往右上山
      const k = ramp(s, 0.4, 2), t = ramp(s, 1.8, 7.6); day(0.35); far(140); g.fillStyle = '#1b2542'; g.fillRect(L, 146, R - L, 400); g.save(); shape([[L, 160], [60, 160, 96, 186], [120, 220, 70, 300], [L, 300]]); g.closePath(); g.clip(); K.water(0, 9, 0.06, 166); g.restore(); shape([[270, 186], [330, 110, 390, 100], [460, 70, 540, 110], [R, 90], [R, 210], [270, 210]]); g.closePath(); fill('#22304e'); ink(PALE, 0.6, 1.1); const P = curve([210, 270], [200, 220], [150, 226], [106, 212]), Q = curve([210, 270], [226, 220], [300, 226], [372, 148]); road(P, 15, 10); road(Q, 15, 6); rock(212, 222, 1.3); olive(236, 200, 0.9, now); olive(150, 190, 0.8, now); const X = 62 - ramp(s, 5, 7.6) * 26; merchant(X, 196, 0.8, now, ramp(s, 4.4, 6), -1);
      if (t < 0.02) { say(196, 252, 0, now, BARNABAS, k, 20, 8, 0.6); } const [x, y] = P(cl(t * 1.7)), [u, v] = Q(t * 0.9); if (t < 0.56) { one(x - 6, y - 8 - 8 * (1 - t), BARNABAS, 6.6, 1, now); one(x + 10, y - 2, MARK, 5, 1, now); } else { one(X - 6, 172, BARNABAS, 5.4, 1, now); one(X + 10, 174, MARK, 4.8, 1, now); } paul(u + 6, v - 9, now, lerp(7.2, 5.4, t));
    },
    silas({ s, now }) {
      // 山口的大路：两个人走过去，一处处屋子亮起来
      const t = ramp(s, 0.2, 7.6); day(0.4); far(134); shape([[L, 160], [-60, 90, 40, 70], [110, 60, 150, 150], [L, 190]]); g.closePath(); fill('#1d2846'); ink(PALE, 0.6, 1.1); shape([[236, 150], [290, 60, 380, 70], [500, 60, R, 150], [R, 190], [236, 190]]); g.closePath(); fill('#1d2846'); ink(PALE, 0.6, 1.1); ground(156, '#1b2542'); const P = curve([-80, 262], [120, 268], [250, 220], [196, 152]); quad([[L, 240], [-76, 240], [-76, 284], [L, 284]], '#2b3452', PALE, 0.5, 1.1); H.road(P, (q) => lerp(22, 6, q)); for (const [x, y, w, d] of [[62, 214, 64, 0.35], [286, 222, 66, 0.6], [120, 178, 38, 0.78], [262, 176, 38, 0.86], [-90, 214, 80, 0.1], [440, 214, 84, 0.5]]) { H.tileHouse(x, y, w, w * 0.6, ramp(t, d - 0.1, d + 0.06)); const q = ramp(t, d - 0.1, d + 0.06); warm(x + w * 0.6, y + 8, q, now, w * 0.075); warm(x + w * 0.78, y + 2, q, now, w * 0.07); }
      const [x, y] = P(t * 0.8 + 0.14), [u, v] = P(Math.max(0.02, t * 0.8 + 0.06)); one(u, v - 9, SILAS, lerp(6.4, 4, t), 1, now); paul(x, y - 9, now, lerp(7.4, 4.8, t));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
