// 《民数记》第 17 章故事版的画面：亚伦拿着香炉站在死人和活人中间；十二根杖放了一夜，只有亚伦的那一根开了花、结了杏仁。
// 摩西 金加一根杖，亚伦 橙，以利亚撒 小一点的橙，会众 蓝白，十二个首领 各支派的颜色。死 = 光熄成空圈。上帝没有样子，只有云和光。
// 开花那一刻（bloom）是全章最静的地方：没有人，没有风，只有花慢慢开。
//
// ── 第 18 章也用 ──  从本文件 import { rodProps }；const D = rodProps(K);
//   D.rod(x, y, len, rot, c, q)  一根手杖，脚在 (x, y)，c 杖头那圈布条的颜色；q 0–1 发芽、长苞、开花、结杏仁
//   D.holy(now, o)  会幕最里面：约柜和它前面的地
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW } from './exodus-1.js';
import { offering } from './leviticus-1.js';
import { TRIBES } from './numbers-1.js';
import { mix } from './numbers-11.js';
import { censerProps } from './numbers-16.js';

const HOT = '240,104,66', RND = (() => { const r = seeded(417); return Array.from({ length: 1400 }, () => r()); })();

export function rodProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, M = censerProps(K), { Q, earth, fade, glow, shape } = M;
  const leaf = (x, y, r, z) => at(x, y, r, () => { shape([[0, 0], [z * 0.34, -z * 0.5, 0, -z * 1.3], [-z * 0.34, -z * 0.5, 0, 0]]); g.closePath(); fill('#3f7a52'); ink('164,226,160', 1, 1); seg(0, -2, 0, -z, '164,226,160', 0.6, 0.8); });
  const bud = (x, y, r, z) => at(x, y, r, () => { shape([[-z * 0.3, 0], [-z * 0.42, -z * 0.6, 0, -z], [z * 0.42, -z * 0.6, z * 0.3, 0]]); g.closePath(); fill('#e8a0b4'); ink('255,226,232', 1, 1); shape([[-z * 0.34, 0], [-z * 0.3, -z * 0.36, 0, -z * 0.24], [z * 0.3, -z * 0.36, z * 0.34, 0]]); g.closePath(); fill('#5a8a56'); ink('164,226,160', 1, 0.8); });
  const flower = (x, y, z, r = 0) => at(x, y, r, () => { for (let n = 0; n < 5; n++) at(0, 0, (n / 5) * TAU, () => { shape([[0, 0], [-z * 0.62, -z * 0.5, -z * 0.3, -z], [0, -z * 0.86], [z * 0.3, -z], [z * 0.62, -z * 0.5, 0, 0]]); g.closePath(); fill('#fbe9ee'); ink('240,170,190', 0.9, Math.max(0.6, z * 0.06)); }); ell(0, 0, z * 0.24, z * 0.24); fill('#d8648c'); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU; seg(0, 0, Math.cos(t) * z * 0.46, Math.sin(t) * z * 0.46, '232,130,160', 0.9, 0.7); ell(Math.cos(t) * z * 0.48, Math.sin(t) * z * 0.48, z * 0.06, z * 0.06); fill('#ffd878'); } });
  /** 熟的杏仁：青绿的外皮裂开，露出里面有小坑的棕色硬壳 */
  const nut = (x, y, r, z) => at(x, y, r, () => { shape([[0, -z * 0.1], [-z * 0.7, z * 0.2, -z * 0.5, z * 0.86], [0, z * 1.36, z * 0.5, z * 0.86], [z * 0.7, z * 0.2, 0, -z * 0.1]]); g.closePath(); fill('#7f9a58'); ink('206,226,150', 1, 1); shape([[0, z * 0.16], [-z * 0.4, z * 0.5, 0, z * 1.22], [z * 0.4, z * 0.5, 0, z * 0.16]]); g.closePath(); fill('#b67a42'); ink('246,206,146', 1, 1); for (const [a, b] of [[-0.08, 0.5], [0.1, 0.66], [-0.04, 0.86]]) { ell(a * z, b * z, z * 0.045, z * 0.045); fill('#6e4422'); } });
  const SPOT = [[0.98, 0.35, 0], [0.9, -0.9, 0], [0.84, 0.95, 1], [0.76, -0.7, 2], [0.69, 0.8, 0], [0.62, -1, 1], [0.55, 0.7, 2], [0.48, -0.8, 0], [0.4, 1, 1], [0.33, -0.9, 2], [0.26, 0.8, 0]];
  const rod = (x, y, len, rot, c, q = 0) => at(x, y, rot, () => {
    const w = Math.max(2.6, len * 0.04), W = (v) => Math.sin(v * 9) * w * 0.28; for (const [col, k] of [['58,38,28', 1.5], ['168,122,82', 1]]) { path(Array.from({ length: 15 }, (_, n) => [W(n / 14), -(n / 14) * len])); ink(col, 1, w * k); } for (const v of [0.22, 0.47, 0.71]) { ell(W(v), -v * len, w * 0.66, w * 0.4); fill('#8a6040'); } if (len > 90) { path(Array.from({ length: 15 }, (_, n) => [W(n / 14) - w * 0.2, -(n / 14) * len])); ink('214,170,122', 0.6, w * 0.16); }
    seg(-w * 0.62, -len * 0.14, w * 0.62, -len * 0.14, c, 1, w * 1.1);
    if (q > 0) SPOT.forEach(([v, e, kind], n) => { const b = ramp(q, n * 0.012, 0.22 + n * 0.012), f = ramp(q, 0.3 + n * 0.02, 0.6 + n * 0.02), h = ramp(q, 0.7, 0.92), z = len * 0.07 * [1, 0.86, 1.1, 1.15, 0.8, 1.05, 1.15, 0.78, 1, 1.15, 0.84][n], X = W(v), Y = -v * len, far = [0.5, 1.5, 0.9, 1.7, 0.7, 1.9, 1.5, 0.8, 1.6, 1.3, 0.7][n], tx = X + e * z * far * b, ty = Y - z * (0.3 + far * 0.5) * b; if (b <= 0) return; path([[X, Y], [tx, ty]]); ink('150,176,104', 1, Math.max(1, w * 0.26)); leaf(X + e * z * 0.3, Y - z * 0.1, e * 1.25, z * 0.95 * b); if (n % 2) leaf(tx, ty, e * 0.4, z * 0.7 * b); if (kind === 2 && h > 0) nut(tx, ty, -e * 0.2, z * 1.05 * h); else if (f > 0.05) flower(tx, ty, z * 0.78 * f, n); else bud(tx, ty, e * 0.5, z * 0.7 * b); });
  });
  /** 会幕最里面：垂着的布，约柜，前面一块地 */
  const holy = (now, { lit = 0.7, k = 15, y = 168 } = {}) => { g.fillStyle = '#15111f'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let n = -12; n < 24; n++) { shape([[n * 34, -60], [n * 34 + 6, 60, n * 34, 190]]); ink(n % 3 ? '96,84,150' : '150,66,84', 0.28, 1.4); } earth(190, '#2b2030', SAND, 0.4); glow(200, y - 40, 170, 0.7 * lit, CORE); Q.ark(Q.near({ x: 200, y, k }), 0, 0, now, { poles: 1, shine: lit }); };
  /** 幔子：从两边合起来。o 还开着几成 */
  const veil = (o) => { if (o >= 1) return; for (const d of [-1, 1]) { const X0 = 200 + d * 230 * o, X1 = 200 + d * 760; path([[X0, -300], [X1, -300], [X1, 400], [X0, 400]]); g.closePath(); fill('#2c2a62'); ink('214,180,120', 0.8, 1.6); for (let n = 1; n < 22; n++) { const x = X0 + d * n * 22; shape([[x, -60], [x + 5, 100, x, 340]]); ink(['110,120,214', '176,96,190', '206,72,84'][n % 3], 0.6, 2); } } };
  return { ...M, bud, flower, holy, leaf, nut, rod, veil };
}

export const BEATS = [
  ['从烧过的地方捡出来', 'gather', 7.5], ['锤成了薄片', 'plates', 8.5],
  ['全会众都埋怨', 'blame', 7], ['云遮住了会幕', 'glory', 7.5], ['你们离开这群会众', 'down', 7.5], ['从坛上取火', 'coals', 8], ['他站在死人和活人中间', 'between', 9.5], ['一万四千七百人', 'dead', 8],
  ['一共十二根', 'twelve', 8], ['他的杖会发芽', 'choose', 7.5], ['放在耶和华面前', 'lay', 8],
  ['发了芽，长出花苞', 'bloom', 11], ['各人把自己的杖', 'show', 8.5], ['给那些悖逆的人作记号', 'keep', 8.5], ['我们全都完了', 'afraid', 8],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K, D = rodProps(K), O = offering(K), { Q, earth, fade, glow, holy, moses, one, pan, quad, rod, shape, veil, wisp } = D, { cloud, crowdAt, far, frontView, land, mass, near, shrine, spark } = Q;
  const aaron = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now), night = (y, c = '#2a2436', d = 0.9) => { sky(d); far(y, 0.6); earth(y, c, SAND, 0.45); };
  /** 十二根杖的次序：亚伦（利未）那一根在第五 */
  const LINE = [0, 1, 3, 4, -1, 5, 6, 7, 8, 9, 10, 11], COL = (i) => (i < 0 ? AARON : TRIBES[i].c), LEAN = (m) => (RND[m + 300] - 0.5) * 0.2;
  const SCAT = Array.from({ length: 22 }, (_, m) => [30 + ((m * 0.618 + 0.2) % 1) * 340, 180 + (Math.floor(m / 5) + RND[m] * 0.7) * 18]);

  return {
    gather: ({ s, now }) => {
      // 一地冷下来的香炉；一点小橙光走过去，一个个捡起来摞在一边，炭火撒到远处
      land(114, 0.25); shrine(frontView({ x: 96, y: 148, k: 5 }), now, { screen: 1 }); const k = ramp(s, 0.3, 6.6); SCAT.forEach(([x, y], m) => { const e = ramp(k * 23, m, m + 2.4); ring(x - 14, y + 5, 4.2, PALE, 0.55, 1); if (e < 1) { pan(lerp(x, 330, e), lerp(y, 214, e) - Math.sin(e * Math.PI) * 34, 0.62, now, 0.2 * (1 - e)); if (e <= 0) wisp(x, y - 3, 22, now, 0.35); } }); const N = Math.floor(k * 21); for (let n = 0; n < N; n++) pan(318 + (n % 3) * 15 - 8, 246 - Math.floor(n / 3) * 7, 0.7, now, 0); const [x, y] = SCAT[Math.min(21, Math.floor(k * 22))]; light(lerp(x, 300, k > 0.97 ? 1 : 0), y - 12, 6.6, AARON, 1); for (let n = 0; n < 26; n++) { const e = ramp(k, RND[n] * 0.7, RND[n] * 0.7 + 0.2); if (e > 0) spark(lerp(230, 420 + RND[n + 30] * 330, e), 150 - Math.sin(e * Math.PI) * 50 - RND[n + 60] * 14, 2.4, HOT, 1 - 0.6 * e); } },
    plates: ({ s, now }) => {
      // 左边石砧上，铜盘一下下锤平；右边的坛一片片包起来
      land(126, 0.3); const V = near({ x: 266, y: 226, k: 27 }), k = ramp(s, 1, 7.6); O.pyre(266, 226, 27, now, { fire: 0.5, haze: 0.8 }); for (let n = 0; n < 12; n++) { const e = ramp(k * 12, n, n + 1); if (e <= 0) continue; const side = n > 7, i = side ? n - 8 : n, c = side ? 2 : 4, a = i % c, b = Math.floor(i / c), u0 = -2.56 + (a * 5.12) / c, u1 = u0 + 5.12 / c - 0.08, z0 = 0.1 + b * 1.42, z1 = z0 + 1.34, P = side ? [V(2.6, u0, z0), V(2.6, u1, z0), V(2.6, u1, z1), V(2.6, u0, z1)] : [V(u0, -2.6, z0), V(u1, -2.6, z0), V(u1, -2.6, z1), V(u0, -2.6, z1)], w = P.map(([x, y]) => [lerp(84, x, e), lerp(222, y, e)]); quad(w, side ? '#8f5530' : '#b36c3c', '255,206,150', 1, 1.4); } path([[30, 262], [36, 246], [48, 233], [84, 229], [122, 231], [136, 240], [146, 256], [140, 264], [84, 268]]); g.closePath(); fill('#5a5470'); ink('206,198,220', 1, 1.4); const h = Math.abs(Math.sin(now * 4)), f = (s * 0.6) % 1; if (f < 0.4) pan(80, 226, 1.1, now, 0); else quad([[60, 230], [106, 230], [112, 222], [66, 222]], '#b36c3c', '255,206,150', 1, 1.3); at(116, 214 - h * 26, -0.5 - h * 0.3, () => { seg(0, 0, 46, 0, '70,44,30', 1, 7); seg(0, 0, 46, 0, '186,136,92', 1, 4.4); shape([[-10, -10], [2, -14, 8, -9], [10, 6, 6, 12], [-6, 14, -11, 8], [-14, 0, -10, -10]]); g.closePath(); fill('#7d7794'); ink('224,218,236', 1, 1.2); }); light(158, 214, 7.4, AARON, 1); },

    blame: ({ s, now }) => { night(116); const k = ramp(s, 0.2, 5.6); glow(200, 220, 260, 0.22 * k, HOT); for (let m = 0; m < 170; m++) { const t = m * 2.399, r = lerp(1.5, 1, k) * (0.72 + 0.62 * RND[m]), x = 200 + Math.cos(t) * 200 * r, y = 218 + Math.sin(t) * 62 * r; if (y < 132 || y > 292) continue; light(x, y, 4, mix(LAMP, '255,176,160', k * 0.8), 1); } moses(188, 218, 2); aaron(216, 224, 8.2, now); },
    glory: ({ s, now }) => { const k = ramp(s, 0.4, 6); land(112, 0.18); glow(110, 130, 280, 0.8 * k, CORE); shrine(frontView({ x: 116, y: 172, k: 8 }), now, { screen: 1 }); for (let n = 0; n < 3; n++) cloud(lerp(-120, 78, k) + n * 18, 56 + n * 27, 92 - n * 6, 26, now + n * 2, 0.75 * k, 1, 34); for (let m = 0; m < 50; m++) { const t = (now * 0.14 + RND[m]) % 1, a = RND[m + 60] * TAU; spark(116 + Math.cos(a) * t * 270, 120 + Math.sin(a) * t * 120, 2, CORE, k * Math.sin(Math.PI * t)); } moses(222, 216, 1.9); aaron(248, 222, 7.8, now); mass(340, 234, 82, 34, 70, { now, r: 4 }); mass(560, 234, 120, 34, 60, { now, r: 4, seed: 9 }); },
    down: ({ s, now }) => { const h = ramp(s, 0, 2.6), d = ramp(s, 2, 4.4); night(116); shrine(frontView({ x: 90, y: 156, k: 6 }), now, { screen: 1 }); cloud(90, 68, 110, 30, now, 0.9, 1, 40); glow(90, 70, 300, 0.75 * h, HOT); moses(150, lerp(206, 246, d), 2, 1, 0); aaron(188, lerp(212, 248, d), 8.2, now); at(112, 258, 1.5, () => Q.staff(0, 0, 1.6, 0)); for (const x of [150, 188]) { ell(x, 257, 17 * d, 2.6); fill('rgba(255,226,170,0.34)'); } mass(330, 226, 92, 40, 80, { now, r: 4, a: 1 - 0.35 * h }); mass(560, 226, 120, 40, 60, { now, r: 4, a: 1 - 0.35 * h, seed: 9 }); },
    coals: ({ s, now }) => {
      // 坛上的火炭一块块落进香炉；他端起来，跑向右边
      land(122, 0.24); O.pyre(112, 212, 23, now, { fire: 1.1, smoke: 60 }); const k = ramp(s, 0.4, 3.6), i = ramp(s, 3.6, 4.8), go = ramp(s, 5, 7.8), X = lerp(224, 306, go), Y = 216 - Math.abs(Math.sin(now * 7)) * 5 * (go > 0 && go < 1 ? 1 : 0); for (let n = 0; n < 9; n++) { const e = ramp(k * 9.7, n, n + 1.6); if (e <= 0 || e >= 1) continue; const x = lerp(150, X, e), y = lerp(148, Y - 4, e) - Math.sin(e * Math.PI) * 40; glow(x, y, 14, 0.7, HOT); ell(x, y, 5.4, 4); fill('#e2582e'); ink('255,190,110', 1, 1.1); } for (let n = 0; n < 12; n++) { const e = ramp(i * 15.2, n, n + 4); if (e > 0 && e < 1) { ell(X + (RND[n] - 0.5) * 36, 150 + e * 62, 2.2, 1.8); fill('#ffe7b0'); } } wisp(X, Y - 8, 96, now, ramp(s, 4.4, 5.6), 1.6); pan(X, Y, 2, now, k); aaron(X + 82, Y - 2, 10, now); moses(196, 252, 1.8); mass(520, 226, 110, 40, 70, { now, r: 4 }); },
    between: ({ s, now }) => {
      // 光从左往右一片片熄成空圈，熄到他那里，停住了
      night(108, '#241f30'); const X = 200, run = ramp(s, 0, 2.6), k = ramp(s, 0, 3.8), stop = ramp(s, 3.6, 6.4), ax = lerp(400, X, run), P = crowdAt(190, 200, 212, 400, 58, 71); P.forEach(([x, y], m) => { if (y < 136 || y > 286) return; if (Math.abs(x - X) < 34) return; if (x < X) { const e = cl(k * 3 - (x - L) / (X - L) * 1.9 - RND[m] * 0.3); if (e < 1) light(x, y, 4.4, LAMP, 1 - e); if (e > 0) ring(x, y, 4.2, PALE, 0.6 * e, 1.1); } else light(x, y, 4.4, mix(LAMP, GOLD, 0.35 * stop), 0.75 + 0.25 * stop); }); glow(ax, 206, 60 + 110 * stop, 0.6, GOLD); for (const d of [-7, 0, 7]) wisp(ax - 16 + d, 206, 60 + 110 * stop, now, 0.5 + 0.5 * stop, 1.8); pan(ax - 16, 214, 1.1, now, 1); aaron(ax + 36, 213, 10, now); },
    dead: ({ s, now }) => { night(108, '#241f30'); const k = ramp(s, 0.6, 6.6); shrine(frontView({ x: 330, y: 150, k: 5.4 }), now, { screen: 1 }); crowdAt(210, 200, 226, 400, 48, 93).forEach(([x, y]) => { if (y < 172 || y > 290) return; if (Math.hypot(x - 340, (y - 190) * 1.4) < 34) return; ring(x, y, 4, PALE, 0.5, 1); }); for (let n = 0; n < 13; n++) { const [x, y] = [-10 + RND[n + 700] * 330, 186 + RND[n + 730] * 90], a = ramp(s, 1 + n * 0.3, 2 + n * 0.3); light(x, y, 4.6, LAMP, a); for (let i = 0; i < 2; i++) { const t = (now * 0.5 + i / 2 + RND[n]) % 1; ell(x + 5, y + 4 + t * 12, 1.1, 1.8); fill(`rgba(176,210,255,${0.8 * (1 - t) * a})`); } } moses(342, 184, 1.7); const x = lerp(120, 312, k), y = lerp(244, 190, k); wisp(x - 12, y, 34, now, 0.7 * (1 - k)); pan(x - 12, y + 4, 0.7, now, 0.7 * (1 - 0.7 * k)); aaron(x + 20, y, 8.6, now); },

    twelve: ({ s, now }) => { land(120, 0.35); moses(200, 176, 2); glow(200, 170, 80, 0.4, GOLD); LINE.forEach((i, m) => { const e = ramp(s, 0.2 + m * 0.42, 1.4 + m * 0.42), x = 28 + m * 31, y = 266 + (m % 3) * 5; fade(e, () => rod(x, lerp(y + 40, y, e), 74, LEAN(m), COL(i))); light(x + 13, lerp(y + 44, y - 3, e), i < 0 ? 6.4 : 5, COL(i), 0.25 + 0.75 * e); }); },
    choose: ({ s, now }) => {
      // 十二根一样干的木头插在地上；光从头走到尾，每一根都照了一照
      sky(1); far(150, 0.6); earth(214, '#2a2233', SAND, 0.5); const k = ramp(s, 0.4, 7), X = lerp(10, 390, k); cloud(200, 30, 170, 26, now, 0.6, 1, 40); glow(X, 170, 80, 0.75, GOLD); for (let n = 0; n < 16; n++) { const t = (now * 0.35 + RND[n]) % 1; spark(X + (RND[n + 20] - 0.5) * 50, 50 + t * 150, 2, CORE, Math.sin(Math.PI * t)); } LINE.forEach((i, m) => rod(26 + m * 31.6, 238 + (m % 3) * 6, 132, LEAN(m) * 0.7, COL(i))); },
    lay: ({ s, now }) => { holy(now, { lit: 0.8, y: 200 }); LINE.forEach((i, m) => { const e = ramp(s, 0.4 + m * 0.36, 1.7 + m * 0.36), u = m - 5.5; fade(e, () => rod(200 + u * 25, lerp(330, 276 + (m % 2) * 5, e), 66, u * 0.02 + LEAN(m) * 0.5, COL(i))); }); const q = ramp(s, 5.6, 7.6); moses(lerp(60, 14, q), 236, 2, 1 - q); },
    bloom: ({ s, now }) => {
      // 很暗，很静。旁边几根还是干木头；中间这一根，芽、苞、花、杏仁
      const q = cl(s / 9.6); g.fillStyle = '#100d19'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let n = -12; n < 24; n++) { shape([[n * 38, -60], [n * 38 + 6, 100, n * 38, 270]]); ink('96,84,150', 0.14, 1.4); } earth(272, '#1d1726', SAND, 0.3); glow(200, 130, 60 + 170 * q, 0.2 + 0.4 * q, '255,236,214'); [[24, 0], [78, 2], [126, 3], [274, 6], [324, 8], [376, 10], [-60, 1], [-120, 5], [456, 9], [520, 11]].forEach(([x, i], m) => fade(0.55, () => rod(x, 284 + (m % 2) * 4, 186, LEAN(m) * 0.6, COL(LINE[i])))); rod(200, 288, 250, 0.03, AARON, q); },
    show: ({ s, now }) => { land(112, 0.4); const k = ramp(s, 2.6, 7.6); glow(200, 180, 120, 0.5, GOLD); LINE.forEach((i, m) => { if (i < 0) return; const u = m < 4 ? m - 4 : m - 4.4, x = 200 + u * 24 + u * 12 * k + (m < 4 ? -14 : 0), y = 252 + (m % 3) * 7 + k * (m % 2 ? 10 : -14); rod(x, y, 66, LEAN(m), COL(i)); light(x + 12, y - 2, 5.4, COL(i), 0.35 + 0.65 * ramp(s, 0.4 + m * 0.15, 1.6 + m * 0.15)); }); rod(200, 246, 118, 0.02, AARON, 1); aaron(176, 246, 8.4, now); moses(156, 196, 1.7); mass(200, 280, 380, 10, 80, { now, r: 3.6 }); },
    keep: ({ s, now }) => { holy(now, { lit: 0.8, y: 200 }); const e = ramp(s, 0.2, 2.4); glow(262, 226, 70, 0.4 * e, '255,236,214'); rod(262, lerp(340, 280, e), 104, 0.04, AARON, 1); veil(1 - 0.6 * ramp(s, 3.6, 8)); },
    afraid: ({ s, now }) => { const k = ramp(s, 0.4, 6.6); night(110); glow(200, 130, 150, 0.45, CORE); shrine(frontView({ x: 200, y: 160, k: 7 }), now, { screen: 1 }); for (let m = 0; m < 150; m++) { const t = m * 2.399, r = lerp(0.62, 1.12, k) + RND[m] * 0.42, x = 200 + Math.cos(t) * 190 * r, y = 196 + Math.sin(t) * 70 * r; if (y < 176 || y > 290) continue; light(x, y, 4, mix(LAMP, '150,150,186', k), 1 - 0.3 * k); } moses(200, 212, 1.9); aaron(226, 216, 7.6, now); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
