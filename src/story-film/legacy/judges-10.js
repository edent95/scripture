// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《士师记》第 10 章故事版的画面：陀拉与睚珥，以色列人又离弃耶和华，两边的仇敌压过来。
// 光照第 9 章开头：以色列人 蓝白，非利士人与亚扪人 红，耶和华 = 没有轮廓的金光加散点。陀拉 = 浅陶，睚珥 = 天蓝。
// 方位：非利士人在左（西），亚扪人在右（东），约旦河在中间。外邦的神不画像，只画没有凿过的立石、陶香台。死 = 光灭了，墓口合上石头。
import { L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { STONE, canaan } from './judges-9.js';

const TOLA = '240,196,156', JAIR = '130,190,255';
const RND = (() => { const r = seeded(1010); return Array.from({ length: 900 }, () => r()); })();

/** 立石、约旦河、墓口：第 11、12 章也用 */
export function gilead(K) {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = canaan(K), { blob, haze, shape } = S;
  /** 没有凿过的立石，n 换样子；tilt 倒下 */
  const SHAPES = [[13, 54], [17, 40], [11, 62], [20, 34], [14, 48], [12, 58], [18, 38]];
  const stela = (x, y, k, n = 0, { tilt = 0, lit = 0 } = {}) => { const [w, h] = SHAPES[n % 7]; at(x, y, tilt, () => { g.scale(k, k); if (lit) haze(0, -h * 0.5, 44, 44, 0.5 * lit, '255,150,90'); const Q = (m) => (RND[(n % 7) * 11 + m + 300] - 0.5) * 0.36; path([[-w * 1.05, 1], [-w * (1.05 + Q(1)), -h * 0.34], [-w * (0.8 + Q(2)), -h * 0.72], [-w * (0.42 + Q(3)), -h * (0.98 + Q(4) * 0.5)], [w * (0.12 + Q(5)), -h * (1.1 + Q(6) * 0.6)], [w * (0.62 + Q(7)), -h * (0.8 + Q(8) * 0.6)], [w * (0.8 + Q(9)), -h * 0.45], [w * 1.1, 1]]); g.closePath(); fill('#4b4c62'); ink(STONE, 1, 1.4); for (const [a, b] of [[-0.4, 0.3], [0.2, 0.62], [-0.2, 0.8]]) seg(w * a, -h * b, w * (a + 0.4), -h * b + 4, STONE, 0.35, 0.9); }); for (let m = 0; m < 6; m++) blob(x + (-w * 1.5 + m * w * 0.6) * k, y + (1 + (m % 2) * 2) * k, 5.4 * k, 3.8 * k, n * 6 + m, '#3d4260', STONE, 0.7); };
  /** 河：从远处（窄）弯下来到近处（宽）。RIV(u) 是 u=0 远、1 近 处的中线，RW(u) 半宽 */
  const RIV = (u) => [212 + Math.sin(u * 5.2) * 24 * (0.4 + u) - 22 * u, lerp(178, 300, u)], RW = (u) => lerp(5, 40, u);
  const jordan = (now, a = 1) => { const A = [], B = []; for (let u = 0; u <= 1.001; u += 0.05) { const [x, y] = RIV(u); A.push([x - RW(u), y]); B.push([x + RW(u), y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill('#24508a'); path(A); ink(LAMP, 0.7 * a, 1.1); path(B); ink(LAMP, 0.7 * a, 1.1); for (let n = 0; n < 40; n++) { const u = (((RND[n] + now * 0.03) % 1) + 1) % 1, [x, y] = RIV(u), w = RW(u), q = x + (RND[n + 50] - 0.5) * w * 1.3; seg(q - w * 0.16, y, q + w * 0.16, y, LAMP, 0.5, 1); } for (let n = 0; n < 26; n++) { const u = RND[n + 100], [x, y] = RIV(u), e = n % 2 ? 1 : -1, z = 0.4 + u; for (const d of [-2, 0, 2]) seg(x + e * (RW(u) + 5 * z) + d * z, y, x + e * (RW(u) + 5 * z) + d * 1.8 * z + Math.sin(now + n), y - 12 * z, '150,206,176', 0.7, 1); } };
  /** 岩壁上凿的墓口；shut 石头堵上几成 */
  const grave = (x, y, k, shut) => at(x, y, 0, () => { g.scale(k, k); path([[-104, 6], [-88, -30], [-66, -38], [-52, -62], [-8, -70], [28, -64], [52, -66], [78, -34], [96, -26], [110, 6]]); g.closePath(); fill('#2c3558'); ink(STONE, 0.7, 1.3); for (const [a, b, c, d] of [[-62, -20, -50, 2], [-30, -58, -20, -44], [48, -44, 58, -20], [66, -14, 72, 2]]) seg(a, b, c, d, STONE, 0.3, 1); shape([[-18, 4], [-19, -24, -10, -30], [2, -34, 13, -29], [20, -22, 18, 4]]); g.closePath(); fill('#070b17'); ink(STONE, 1, 1.4); [[-12, 1, 12, 8], [8, 1, 14, 8], [-9, -12, 13, 8], [10, -12, 11, 8], [-1, -24, 13, 8]].forEach(([u, v, w, h], m) => { const q = cl(shut * 3 - m * 0.5); if (q > 0 || shut <= 0) blob(lerp([46, 62, 78, 54, 70][m], u, q), lerp(m > 2 ? -7 : 2, v, q) - Math.sin(Math.PI * q) * 14, w, h, m * 3 + 6, '#565c74', STONE, 1); else blob([46, 62, 78, 54, 70][m], m > 2 ? -7 : 2, w, h, m * 3 + 6, '#565c74', STONE, 1); }); }); // 旁边的石头一块块堵上
  /** 麦捆：腰里扎一道，穗子密密的 */
  const sheaf = (x, y, k = 1, a = 1) => S.fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-10, 0], [-3, -13, -13, -28], [0, -26, 13, -28], [3, -13, 10, 0]]); g.closePath(); fill('#7a5c26'); for (let n = -6; n <= 6; n++) { shape([[n * 1.6, 0], [n * 0.5, -13, n * 2.3, -29]]); ink('232,190,104', 0.9, 1.1); ell(n * 2.7, -33 + (n % 2) * 3, 1.6, 4.6, n * 0.09); fill('rgb(246,210,128)'); seg(n * 2.8, -37, n * 3.3, -45 + (n % 2) * 2, '246,210,128', 0.7, 0.7); } seg(-4.4, -13, 4.4, -13, '150,100,56', 1, 3); }));
  return { ...S, sheaf, grave, jordan, stela, RIV, RW };
}

export const BEATS = [
  { at: '起来拯救以色列的是陀拉', set: 'tola', dur: 6.5, p: {} },
  { at: '他死了，葬在沙密', set: 'years', dur: 7.5, p: {} },
  { at: '骑着三十头驴驹', set: 'sons', dur: 7.5, p: {} },
  { at: '他们事奉众巴力、亚斯他录', set: 'idols', dur: 7, p: {} },
  { at: '把他们卖在非利士人和亚扪人手里', set: 'sold', dur: 7, p: {} },
  { at: '压垮、压碎了以色列人', set: 'crush', dur: 7.5, p: {} },
  { at: '亚扪人又渡过约旦河', set: 'cross', dur: 7, p: {} },
  { at: '以色列人向耶和华呼求', set: 'cry', dur: 7, p: {} },
  { at: '从埃及人手里', set: 'saved', dur: 7.5, p: {} },
  { at: '向你们选的那些神呼求吧', set: 'mute', dur: 7, p: {} },
  { at: '你看怎样好，就怎样对待我们吧', set: 'plead', dur: 6.5, p: {} },
  { at: '他们把外邦的神从他们当中除掉', set: 'away', dur: 7, p: {} },
  { at: '再也受不了以色列人受的苦', set: 'mercy', dur: 7, p: {} },
  { at: '也聚集起来，在米斯巴', set: 'camps', dur: 7, p: {} },
  { at: '谁肯先出来和亚扪人打仗', set: 'who', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = gilead(K), { blob, burg, censer, curve, dawn, donkey, dot, fade, grave, haze, hill, house, jordan, oliveT, one, road, scene, shape, smoke, spots, stela, step, tufts, village, wheat, words, RIV, RW } = S;
  /** 七族的神：高低不一的立石，前面几座陶香台 */
  const ROW = [[52, 226, 1.1, 0], [98, 214, 1, 1], [146, 222, 1.12, 2], [198, 212, 1.05, 3], [246, 222, 1.12, 4], [298, 213, 1, 5], [348, 226, 1.1, 6]];
  return {
    tola({ now, s }) {
      scene(0.35, 190); hill(300, 116, 160, 210, '#22305a'); S.ground(210, '#172241'); burg(40, 204, 0.5, now, { lit: 0, ruin: 1 }); smoke(40, 190, 90, now, 0.5); village(300, 160, 0.52, 0.2 + 0.7 * ramp(s, 1.5, 5), now, 0.2); const P = curve([120, 252], [180, 262], [230, 240], [286, 178]); road(P, 15, 6); spots(110, 246, 70, 14, 26, 1).forEach(([x, y], n) => { const q = ramp(s, 1.6 + n * 0.05, 5 + n * 0.05); dot(lerp(x, 170 + (x - 110) * 0.9, q), lerp(y, y - 6, q), 3.6, LAMP); }); const [x, y] = step(P, ramp(s, 0.1, 4.6), TOLA, 8.5, now); haze(x, y, 70, 56, 0.7, TOLA);
    },
    years({ now, s }) {
      scene(0.4, 190); const t = ramp(s, 0, 4.6), o = ramp(s, 4.4, 5.6); tufts(214, 60, now, 50); oliveT(112, 226, lerp(0.3, 1.35, t), now, { fruit: t > 0.8 ? 1 : 0 }); house(-20, 206, 0.6, now, { lit: 0.6 }); grave(300, 224, 0.95, ramp(s, 5.4, 7)); spots(182, 252, 60, 9, 18, 3).forEach(([x, y]) => dot(x, y, 3.4, LAMP)); const X = lerp(170, 301, ramp(s, 3.2, 4.6)); if (o < 1) one(X, 214, TOLA, 8.5, 1 - o, now); // 一棵小树长大：二十三年；人不在了，墓口合上
    },
    sons({ now, s }) {
      scene(0.5, 180); for (const [x, y, k, e] of [[44, 176, 0.24, 0.1], [104, 166, 0.22, 0.3], [160, 174, 0.25, 0.5], [222, 164, 0.23, 0.7], [280, 174, 0.25, 0.2], [342, 166, 0.23, 0.4], [400, 176, 0.25, 0.6], [-20, 170, 0.24, 0.8]]) { hill(x, y - 6, 44, 188, '#22305a'); village(x, y, k, 0.8, now, e); } S.ground(188, '#1a2444');
      const t = ramp(s, 0, 6.6); for (let n = 0; n < 30; n++) { const r = n % 3, x = lerp(-280, -24, t) + Math.floor(n / 3) * 38 + r * 12 + (RND[n] - 0.5) * 16, y = 212 + r * 24 + (RND[n + 30] - 0.5) * 9, k = 0.6 + r * 0.12; donkey(x, y, k, t < 1 ? now * 8 + n : n); dot(x - 2 * k, y - 40 * k, 4.2, '176,214,255'); } one(378, 204, JAIR, 9.5, 1, now);
    },
    idols({ now, s }) {
      sky(0.8); dawn(0.15); S.land(186); const t = ramp(s, 0.6, 5.8); S.glow(200, 24, now, 1 - t * 0.85); ROW.forEach(([x, y, k, n], m) => { const q = cl(t * 8 - m); stela(x, y, k, n, { lit: q }); }); for (const [x, m] of [[74, 0.5], [172, 2.5], [272, 4.5], [326, 6]]) { const q = cl(t * 8 - m); censer(x, 236, now, q); } spots(200, 248, 60, 12, 42, 2).forEach(([x, y], n) => { const T = ROW[n % 7]; dot(lerp(x, T[0] + (RND[n] - 0.5) * 34, t), lerp(y, 240 + RND[n + 60] * 20, t), 3.6, LAMP); });
    },
    sold({ now, s }) {
      sky(0.7); S.land(186); const t = ramp(s, 0.2, 6), sq = lerp(1, 0.5, t); S.glow(200, 10, now, 0.7 * (1 - t)); haze(200, 10, 180, 80, 0.8 * t, '236,120,70'); S.sea(200, 250, 30, now); spots(200, 232, 92, 24, 46, 5).forEach(([x, y]) => dot(200 + (x - 200) * sq, y, 3.6, LAMP)); for (const e of [-1, 1]) { haze(200 + e * 180, 226, 110, 60, 0.6, FOE); spots(0, 0, 70, 30, 40, 3 + e).forEach(([u, v], n) => { const x = 200 + e * lerp(230, 126, t) + u, y = 230 + v; dot(x, y, 3.8, FOE); if (n % 4 === 0) S.spear(x + 4, y + 4, 28, 1, -e * 0.24); }); }
    },
    crush({ now, s }) {
      scene(0.3, 184); const t = ramp(s, 0.3, 6.6); hill(330, 118, 120, 206, '#22305a'); village(330, 152, 0.42, 0.75 * (1 - t), now, 0.5); S.ground(206, '#1c2342'); wheat(212, 60, now, { n: 440, k: 1.15, cut: (x) => x < lerp(-60, 400, t) }); const X = lerp(-60, 330, t); spots(0, 0, 60, 26, 34, 4).forEach(([u, v]) => dot(X + u, 236 + v, 3.9, FOE)); // 一年又一年从麦地里踩过去
      spots(306, 222, 60, 10, 16, 8).forEach(([x, y]) => dot(x + t * 60, y, 3.6, LAMP, 1 - 0.55 * t));
    },
    cross({ now, s }) {
      scene(0.25, 178); jordan(now); hill(40, 150, 100, 200, '#22305a'); village(44, 176, 0.34, 0.8, now, 0.3); village(112, 208, 0.36, 0.8, now, 0.6); village(20, 238, 0.42, 0.8, now, 0.1); const t = ramp(s, 0.1, 6); spots(0, 0, 62, 30, 46, 6).forEach(([u, v], n) => { const q = cl(t * 1.3 - RND[n] * 0.3), x = lerp(370, 128, q) + u * lerp(1, 0.8, q), y = 238 + v * 0.8, [rx] = RIV(cl((y - 178) / 122)), wet = Math.abs(x - rx) < RW(cl((y - 178) / 122)); dot(x, y - Math.abs(Math.sin(now * 5 + n)) * 2, 3.8, FOE); if (wet) for (const e of [-1, 1]) seg(x + e * 5, y + 4, x + e * 10, y + 2, LAMP, 0.9, 1.1); if (n % 5 === 0) S.spear(x + 4, y + 4, 28, 1, -0.2); }); spots(60, 256, 50, 8, 14, 3).forEach(([x, y]) => dot(x - t * 26, y, 3.5, LAMP));
    },
    cry({ now, s }) {
      sky(0.8); S.land(196); ROW.slice(4).forEach(([x, y, k, n]) => stela(x + 6, y - 6, k * 0.85, n)); ROW.slice(0, 2).forEach(([x, y, k, n]) => stela(x - 20, y - 6, k * 0.85, n)); const t = ramp(s, 0.4, 5), C = spots(178, 244, 74, 17, 46, 7); C.forEach(([x, y]) => dot(x, y, 3.8, LAMP)); C.forEach(([x, y], n) => { for (const d of [0, 0.5]) { const q = (((now * 0.16 + RND[n + 20] + d) % 1) + 1) % 1, v = y - q * 190 * t; ell(x + (190 - x) * q * 0.5, v, 1.7, 2.6); fill(`rgba(${LAMP},${Math.sin(Math.PI * q) * t})`); } }); haze(190, 0, 190, 80, 0.45 * t);
    },
    saved({ now, s }) {
      sky(0.7); S.glow(200, 0, now, 0.8); const t = ramp(s, 0.2, 6.4); S.ground(206, '#3a3444'); // 从埃及出来那一次：海水分在两边，中间一条干地
      for (const e of [-1, 1]) { const E = Array.from({ length: 15 }, (_, m) => { const u = m / 14; return u < 0.5 ? [200 + e * (lerp(128, 48, u * 2) + Math.sin(m * 1.9 + now) * 3), lerp(330, 204, u * 2)] : [200 + e * (lerp(48, 56, u * 2 - 1) + Math.sin(m * 1.7 + now * 1.3) * 4), lerp(204, 92, u * 2 - 1)]; }), T = Array.from({ length: 40 }, (_, m) => [200 + e * (56 + m * 15), 90 + Math.sin(m * 1.1 + now * 1.6) * 4 + Math.sin(m * 0.37) * 5]); path([...E, ...T, [200 + e * 660, 330]]); g.closePath(); fill('#1d3f74'); path([...E, ...T]); ink(LAMP, 0.9, 1.6); for (let n = 0; n < 9; n++) { path(Array.from({ length: 40 }, (_, m) => { const u = m / 39, x = 200 + e * (58 + n * 3 + u * 420); return [x, 104 + n * 15 + n * n * 0.8 + Math.sin(x * 0.05 + now * 1.2 + n) * 2.4]; })); ink(LAMP, 0.34, 1); } for (let n = 0; n < 60; n++) { const u = RND[n + 200], q = (((now * 0.5 + RND[n + 260]) % 1) + 1) % 1; ell(200 + e * (50 + u * 300), 90 - Math.sin(Math.PI * q) * 12 + (RND[n + 320] - 0.5) * 8, 1.6, 1.4); fill(`rgba(232,242,255,${0.9 * Math.sin(Math.PI * q)})`); } }
      for (let n = 0; n < 44; n++) { const q = cl(RND[n] * 0.62 + t * 0.62 - 0.1), z = lerp(1.25, 0.45, q), x = 200 + (RND[n + 60] - 0.5) * lerp(150, 60, q); dot(x, lerp(284, 208, q), 4.4 * z, LAMP); }
    },
    mute({ now, s }) {
      sky(0.5); S.land(186); const t = ramp(s, 0.6, 5); S.glow(200, lerp(20, -70, t), now, 0.8 * (1 - t)); ROW.forEach(([x, y, k, n]) => stela(x, y, k * 1.08, n)); for (const x of [74, 272]) censer(x, 238, now, 0.12 * (1 - t)); spots(200, 252, 150, 11, 40, 2).forEach(([x, y]) => dot(x, y - 6 * t, 3.6, LAMP, lerp(1, 0.55, t))); for (let n = 0; n < 7; n++) { const [x, y] = ROW[n]; words(x, 246, x, y - 20, now, LAMP, t * 0.9, 5, 5); } g.fillStyle = `rgba(5,8,20,${0.32 * t})`; g.fillRect(L, -400, R - L, 1100); // 话到石头跟前就没了，石头不动
    },
    plead({ now, s }) {
      sky(0.8); S.land(196); const t = ramp(s, 0.2, 5); ROW.forEach(([x, y, k, n]) => stela(x * 0.6 + 246, y - 14, k * 0.6, n)); const C = spots(0, 0, 78, 18, 46, 7); C.forEach(([u, v]) => dot(lerp(290, 120, t) + u, lerp(238, 246, t) + v * 0.8, 3.9, LAMP)); haze(110, -20, 170, 90, 0.8 * t); S.motes(110, 0, 20, 120, 0.3, 2.8, now, t * 0.7); for (let n = 0; n < 16; n++) { const q = (((now * 0.16 + n / 16) % 1) + 1) % 1; ell(120 + (RND[n] - 0.5) * 60 * (1 - q), lerp(230, 60, q), 1.7, 2.5); fill(`rgba(${LAMP},${Math.sin(Math.PI * q) * t})`); } // 离开那些石头，走到另一边来求
    },
    away({ now, s }) {
      scene(0.35, 186); const t = ramp(s, 0.2, 6); S.glow(200, 6, now, 0.3 + 0.6 * t); ROW.forEach(([x, y, k, n], m) => { const q = cl(t * 6.5 - m * 0.8), e = m % 2 ? 1 : -1, z = q * q; stela(x, y + z * 6, k, n, { tilt: e * z * 1.45 }); if (q > 0.1 && q < 0.99) S.motes(x + e * 20, y, 6, 34, Math.PI, TAU, now, 1 - q, { c: STONE, n: 10 }); if (q < 0.9) { dot(x - e * 17, y + 6, 4.2, LAMP); dot(x - e * 24, y + 13, 4.2, LAMP); } }); spots(200, 252, 160, 10, 30, 5).forEach(([x, y]) => dot(x, y + 4, 3.6, LAMP));
    },
    mercy({ now, s }) {
      sky(0.8); S.land(192); village(330, 206, 0.42, 0.5, now, 0.4); village(70, 208, 0.42, 0.5, now, 0.7); const t = ramp(s, 0.3, 5.8), y = lerp(-40, 176, t); S.glow(200, y, now, 1, lerp(1, 1.7, t)); haze(200, 236, 190, 50, 1.2 * t); S.motes(200, y, 20, 160, 0.2, 2.94, now, t, { n: 40 }); spots(200, 244, 96, 17, 46, 7).forEach(([x, y]) => dot(x, y, lerp(3, 4.4, t), LAMP, lerp(0.45, 1, t))); // 金光从高处一直低到他们中间
    },
    camps({ now, s }) {
      sky(0.9); S.land(184); hill(74, 132, 120, 212, '#22305a'); S.ground(212, '#172241'); village(74, 160, 0.4, 0.7, now, 0.2); const t = ramp(s, 0.1, 5.4); for (let n = 0; n < 12; n++) { const q = cl(t * 13 - n), x = 236 + (n % 6) * 34 + (n > 5 ? 14 : 0), y = n > 5 ? 238 : 216; if (q > 0) fade(q, () => S.booth(x, y, 0.62, 0.6, FOE)); const w = cl(t * 13 - n - 0.5), X = 14 + (n % 5) * 30 + (n > 4 ? 12 : 0), Y = n > 4 ? 244 : 222; if (n < 10 && w > 0) fade(w, () => S.booth(X, Y, 0.62, 0.6, LAMP)); }
      spots(320, 256, 86, 9, 28, 1).forEach(([x, y]) => dot(lerp(x + 130, x, t), y, 3.5, FOE)); spots(72, 258, 66, 8, 24, 4).forEach(([x, y]) => dot(lerp(x - 110, x, t), y, 3.5, LAMP));
    },
    who({ now, s }) {
      sky(0.85); S.land(190); for (let n = 0; n < 8; n++) S.booth(-10 + n * 22, 204, 0.6, 0.5, LAMP); for (let n = 0; n < 6; n++) S.booth(320 + n * 24, 204, 0.6, 0.5, FOE); spots(360, 236, 44, 24, 26, 2).forEach(([x, y]) => dot(x, y, 3.6, FOE)); const t = ramp(s, 0.2, 5.4); spots(90, 238, 74, 22, 40, 9).forEach(([x, y]) => dot(x - t * 16, y, 3.6, LAMP, lerp(1, 0.8, t))); const H = [[60, 218], [92, 212], [124, 220], [140, 238], [122, 256]]; H.forEach(([x, y]) => one(x, y, LAMP, 6, 1, now)); H.forEach(([x, y], n) => { const [u, v] = H[(n + 2) % 5]; words(x, y, u, v, now + n, LAMP, 0.9, 4, 4); });
      S.spear(236, 262, 62, 1, 0.06); S.shield(256, 250, 1.15, 0.2); haze(236, 246, lerp(20, 80, t), lerp(16, 56, t), 0.9 * t); // 两军中间的空地：一杆矛、一面盾摆着，没有人去拿
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
