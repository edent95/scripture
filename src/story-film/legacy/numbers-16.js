// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《民数记》第 16 章故事版的画面：可拉带着二百五十个人反对摩西和亚伦；地裂开，帐棚和器皿沉下去，地又合上。
// 摩西 金加一根杖，亚伦 橙，可拉 紫（利未的颜色，深一点），大坍和亚比兰 照流便支派的红，二百五十个首领 大一点的蓝白，会众 小的蓝白。上帝没有样子，只有光。
// 地裂只画帐棚、陶罐、铜盆往下沉，不画人掉下去；人的光随着帐棚里的灯一起熄。死 = 空圈。
//
// ── 第 17 章也用 ──  从本文件 import { censerProps, KORAH }；const C = censerProps(K);
//   C.pan(x, y, k, now, f)  浅铜盘带长柄的香炉，f 火多旺（0 = 冷的）；C.wisp(x, y, h, now, a)  一缕香的烟；C.pans(list)  二百五十个里看得见的那些
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, SAND, STRAW } from './exodus-1.js';
import { TRIBES } from '../numbers-1.js';
import { mix } from './numbers-11.js';
import { landProps } from './numbers-13.js';

export const KORAH = '190,112,240';
const REUBEN = TRIBES[0].c, HOT = '240,104,66', RND = (() => { const r = seeded(416); return Array.from({ length: 1400 }, () => r()); })();

export function censerProps(K) {
  const { g, ell, fill, ink, path } = K, M = landProps(K), { glow, shape } = M;
  /** 浅铲盘：一个浅浅的方口铜盘，后面一条扁扁的直柄 */
  const pan = (x, y, k, now = 0, f = 1) => { const P = (l) => { path(l.map(([a, b]) => [x + a * k, y + b * k])); g.closePath(); }, w = Math.max(0.9, 0.36 * k); P([[12, -2.4], [40, -6], [40.6, -3], [13, 1.4]]); fill('#8a5234'); ink('226,148,90', 1, w); P([[-17, 2], [-15, 8.4], [10, 8.4], [12, 2]]); fill('#6b3b28'); ink('226,148,90', 1, w); P([[12, 2], [10, 8.4], [15, 3], [17, -4]]); fill('#5a3022'); ink('226,148,90', 1, w); P([[-17, 2], [12, 2], [17, -4], [-11, -4]]); fill('#24140f'); ink('255,200,150', 1, w * 1.2); if (f > 0.02) { glow(x, y - 3 * k, 26 * k, 0.5 * f, HOT); for (let n = 0; n < 9; n++) { ell(x + (-11 + (n % 5) * 5.4 + (n > 4 ? 2.6 : 0)) * k, y + (n > 4 ? -2.2 : 0.2) * k, 2.5 * k, 1.7 * k); fill(n % 2 ? '#ffb45c' : '#e2582e'); } } };
  const wisp = (x, y, h, now, a = 1, w = 1) => { if (a <= 0.01) return; path(Array.from({ length: 16 }, (_, n) => { const t = n / 15; return [x + Math.sin(t * 6 - now * 1.6 + x) * 7 * t * w, y - t * h]; })); ink('226,220,232', (w > 2 ? 0.14 : 0.42) * a, 1.4 * w); for (let n = 0; n < 14; n++) { const t = (now * 0.16 + n / 14) % 1; ell(x + Math.sin(t * 6 - now * 1.6 + x) * 7 * t * w, y - t * h, (2 + t * 6) * w, (2 + t * 7) * w); fill(`rgba(214,206,226,${0.13 * a * Math.sin(Math.PI * t)})`); } };
  return { ...M, pan, wisp };
}

export const BEATS = [
  ['利未支派的可拉', 'rise', 7.5], ['你们为什么把自己抬高', 'level', 8], ['就脸伏在地上', 'down', 7], ['你们都拿香炉来', 'censer', 8], ['已经让利未人走近他', 'near', 8],
  ['摩西派人去叫', 'refuse', 8], ['把田地和葡萄园分给我们', 'fields', 7], ['没有拿过他们一头驴', 'ass', 7],
  ['各拿自己的香炉', 'pans', 8], ['把全体会众都召集来', 'glory', 8], ['在一瞬间灭掉会众', 'plead', 8], ['要离开「可拉', 'word', 7],
  ['凡是他们的东西', 'back', 7.5], ['站在自己的帐棚门口', 'doors', 7], ['就不是耶和华派我来的', 'sign', 8],
  ['他刚说完这一切话', 'split', 7.5], ['连同一切属于可拉的人', 'sink', 8.5], ['地在他们上面合上', 'shut', 8], ['都逃跑了', 'flee', 7.5], ['又有火从耶和华那里', 'fire', 8.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K, M = censerProps(K), { J, Q, earth, fade, glow, good, longTent, moses, one, pan, quad, shape, shrub, wisp } = M, { cloud, crowdAt, far, frontView, land, mass, shrine, spark, words } = Q;
  const aaron = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now), korah = (x, y, r, now, a = 1) => one(x, y, KORAH, r, a, now), reu = (x, y, r, a = 1) => light(x, y, r, REUBEN, a);
  const night = (y, c = '#2a2436', d = 0.9) => { sky(d); far(y, 0.6); earth(y, c, SAND, 0.45); };
  /** 二百五十个首领，比会众大一点 */
  const chiefs = (x, y, rx, ry, now, a = 1, n = 70) => mass(x, y, rx, ry, n, { now, r: 4.8, a, seed: 9, c: '214,226,255' });
  const tents = [[104, 204, 1.05], [202, 212, 1.25], [304, 206, 1.08]], TC = [REUBEN, KORAH, REUBEN];
  /** 三家的帐棚，门口的陶罐和铜盆。d 往下沉多少 */
  const homes = (now, { d = 0, lit = 0.8, a = 1, tilt = 0 } = {}) => tents.forEach(([x, y, z], n) => { const D = d * (0.7 + 0.3 * n % 1) + (d > 0 ? RND[n] * 12 * Math.min(1, d / 30) : 0); at(x, y + D, tilt * [0.16, -0.1, -0.18][n], () => { longTent(0, 0, z, lit, a); jug(-46 * z, 8, 0.52 * z); jug(-58 * z, 11, 0.42 * z); basin(48 * z, 10, 0.8 * z); }); });
  const jug = (x, y, k) => { shape([[x - 7 * k, y - 40 * k], [x - 7 * k, y - 32 * k, x - 13 * k, y - 26 * k], [x - 20 * k, y - 10 * k, x - 8 * k, y], [x + 8 * k, y], [x + 20 * k, y - 10 * k, x + 13 * k, y - 26 * k], [x + 7 * k, y - 32 * k, x + 7 * k, y - 40 * k]]); g.closePath(); fill('#8a5140'); ink('226,164,124', 1, 1.2); ell(x, y - 40 * k, 7 * k, 2.4 * k); fill('#3a221c'); ink('226,164,124', 1, 1); };
  const basin = (x, y, k) => { shape([[x - 14 * k, y - 10 * k], [x - 10 * k, y, x, y], [x + 10 * k, y, x + 14 * k, y - 10 * k]]); g.closePath(); fill('#7a452e'); ink('226,148,90', 1, 1.2); ell(x, y - 10 * k, 14 * k, 3.6 * k); fill('#2a1814'); ink('255,200,150', 1, 1); };
  /** 裂口：上沿与下沿两条锯齿线。w 张开几成 */
  const LIP = (e, w) => Array.from({ length: 27 }, (_, n) => { const t = n / 26, x = 12 + t * 376, q = Math.sin(t * Math.PI) ** 0.6; return [x + (n % 2 ? 3 : -3), 218 + (n % 2 ? 4 : -4) * (0.4 + RND[n]) + e * q * w * (e > 0 ? 34 : 26) * (0.8 + RND[n + 40] * 0.4)]; });
  const hole = (w) => { if (w <= 0) return; const A = LIP(-1, w), B = LIP(1, w); path([...A, ...B.toReversed()]); g.closePath(); fill('#07060c'); ink('236,170,120', 1, 1.6); g.save(); path([...A, ...B.toReversed()]); g.closePath(); g.clip(); for (let r = 1; r < 5; r++) { path(A.map(([x, y]) => [x, y + r * 7 * w])); ink('150,92,76', 0.55 - r * 0.1, 1.4); } for (let n = 0; n < 26; n += 2) seg(A[n][0], A[n][1], A[n][0] + 3, A[n][1] + 26 * w, '150,92,76', 0.45, 1.2); g.restore(); };
  /** 只画在下沿以上：沉下去的东西被裂口的前沿挡住 */
  const inHole = (w, f) => { g.save(); path([[L - 60, -400], [R + 60, -400], [R + 60, 218], ...LIP(1, w).toReversed(), [L - 60, 218]]); g.closePath(); g.clip(); f(); g.restore(); };
  /** 站在外圈的会众。q 往外退多少 */
  const around = (now, q, a = 1, back = 1) => { const pts = crowdAt(130, 0, 0, 1, 1, 77); pts.forEach(([u, v], m) => { const t = (m / pts.length) * TAU, r = 1 + RND[m + 200] * 0.32 + q * 0.23; const x = 200 + Math.cos(t) * 172 * r, y = 214 + Math.sin(t) * 47 * r; if (y < 124 || (!back && y < 200)) return; light(x, y, 3.9, LAMP, a); }); };
  /** 会幕门口，香炉一片 */
  const court = (now) => { land(112, 0.3); shrine(frontView({ x: 200, y: 156, k: 6.6 }), now, { screen: 1 }); };
  const POS = Array.from({ length: 34 }, (_, m) => [24 + ((m * 0.618 + 0.13) % 1) * 352, 186 + (Math.floor(m / 6) + RND[m] * 0.7) * 15]).filter(([x, y]) => Math.hypot(x - 200, (y - 188) * 1.8) > 46).sort((a, b) => a[1] - b[1]);

  return {
    rise: ({ s, now }) => { night(118); for (const [x, y, z] of [[-80, 172, 0.7], [60, 160, 0.6], [330, 160, 0.6], [470, 172, 0.7]]) longTent(x, y, z, 0.5); const k = ramp(s, 0.2, 5.4), D = lerp(230, 0, k); moses(72, 222, 2.1); aaron(100, 238, 8.4, now); glow(84, 226, 80, 0.4, GOLD); chiefs(322 + D, 216, 100, 40, now); korah(214 + D, 220, 10, now); for (const [x, y] of [[238, 202], [242, 222], [234, 242]]) reu(x + D, y, 7.6); },
    level: ({ s, now }) => {
      // 每一点光都一样亮起来：「个个都是圣洁的」；只有石坡上那两点站得高
      night(112); const k = ramp(s, 0.4, 4), q = ramp(s, 4, 6.4); shape([[-40, 250], [20, 206, 60, 196], [100, 186, 132, 200], [164, 226, 196, 256]]); g.closePath(); fill('#3a3246'); ink(SAND, 0.9, 1.4); seg(58, 197, 74, 226, SAND, 0.4, 1); seg(118, 194, 128, 232, SAND, 0.4, 1); moses(82, 172, 2); aaron(108, 182, 8, now); crowdAt(120, 200, 226, 330, 44, 15).forEach(([x, y], m) => { if (x < 210 && y < 262) return; const e = ramp(k * 1.3, RND[m] * 0.8, RND[m] * 0.8 + 0.4); if (e > 0.1) glow(x, y, 13, 0.34 * e, GOLD); light(x, y, 4.6, mix(LAMP, '255,232,170', e), 1); }); korah(224, 222, 10, now); words(214, 214, 122, 172, now, KORAH, q, 14, 18); },
    down: ({ s, now }) => { night(116); const d = ramp(s, 0.8, 3.4); moses(150, lerp(208, 252, d), 2.2, 1, 0); at(lerp(162, 118, d), lerp(222, 266, d), 1.5 * d, () => Q.staff(0, 0, 1.9, 0)); ell(150, 262, lerp(4, 22, d), 2.8); fill('rgba(255,226,170,0.34)'); aaron(98, 226, 7.6, now); chiefs(330, 216, 90, 38, now); korah(242, 220, 9.4, now); for (const [x, y] of [[262, 202], [264, 238]]) reu(x, y, 7); glow(150, 246, 90, 0.4 * d, GOLD); },
    censer: ({ s, now }) => {
      // 大特写：空的铜盘，火炭放进去，香撒上去，烟升起来
      land(170, 0.3); const c = ramp(s, 0.6, 2.8), i = ramp(s, 3, 4.6), f = ramp(s, 4.4, 7); ell(204, 262, 120, 10); fill('rgba(8,8,20,0.45)'); pan(180, 216, 5, now, 0); if (c > 0) { glow(180, 212, 120, 0.55 * c, HOT); for (let n = 0; n < 15; n++) { const e = ramp(c * 15, n, n + 3), r = n < 7 ? 0 : n < 12 ? 1 : 2, X = 178 + (n - [3, 9, 13][r]) * 18 + (RND[n] - 0.5) * 7, Y = 219 - r * 9 - (1 - e) * 90; if (e <= 0) continue; path(Array.from({ length: 6 }, (_, m) => { const t = (m / 6) * TAU + n, q = 9 * (0.8 + RND[n * 6 + m] * 0.4); return [X + Math.cos(t) * q, Y + Math.sin(t) * q * 0.66]; })); g.closePath(); fill(n % 2 ? '#d9502a' : '#a83a22'); ink('255,190,110', 1, 1.2); } } for (let n = 0; n < 26; n++) { const e = ramp(i * 26, n, n + 8); if (e <= 0 || e >= 1) continue; ell(180 + (RND[n + 90] - 0.5) * 100, 90 + e * 116, 3, 2.4); fill('#ffe7b0'); } for (const x of [146, 180, 214]) wisp(x, 200, 170, now, f, 2.6); one(330, 246, KORAH, 9, 1, now); },
    near: ({ s, now }) => { land(112, 0.35); const k = ramp(s, 3.4, 6.8), V = frontView({ x: 200, y: 168, k: 8.2 }); glow(200, 130, 160, 0.4, CORE); shrine(V, now, { screen: 1 }); crowdAt(40, 200, 186, 126, 28, 5).forEach(([x, y], m) => { if (y < 176) return; light(x, y, 4.6, '206,172,246', 1); }); mass(200, 258, 380, 14, 90, { now, r: 3.6 }); const [x, y] = [lerp(116, 190, k), lerp(206, 182, k)]; for (let n = 0; n < 9; n++) spark(lerp(116, x, n / 9), lerp(206, y, n / 9), 2, KORAH, 0.9 * k); aaron(236, 184, 8.4, now); glow(x, y, 50, 0.6 * k, KORAH); korah(x, y, 9.6, now); moses(300, 218, 1.9); },

    refuse: ({ s, now }) => {
      // 摩西派的人走过去，走回来；帐棚门口那两点一动也不动
      night(116); longTent(318, 206, 1.5, 0.8); reu(304, 224, 8.6); reu(334, 226, 8.6); moses(66, 220, 2.1); const go = ramp(s, 0.4, 3.2), re = ramp(s, 4.6, 7.4), x = lerp(92, 262, go) - re * 164; for (let n = 0; n < 14; n++) if (92 + n * 12.4 < 92 + go * 172) spark(92 + n * 12.4, 244, 1.8, STRAW, 0.8); light(x, 232 - Math.abs(Math.sin(now * 5)) * 2, 6, LAMP, 1); if (s > 3) { const q = ramp(s, 3, 4.4); for (let n = 0; n < 9; n++) { const e = ramp(q * 9, n, n + 2); spark(298 - n * 5, 216 - Math.sin((n / 9) * Math.PI) * 14, 3, REUBEN, e * (1 - re)); } } },
    fields: ({ s, now }) => { const k = ramp(s, 0.8, 6); good(now, { gy: 150, tops: [84, 96, 74], vines: 1, k: 0.9 * (1 - k) }); fade(1 - k, () => { for (const [x, y] of [[80, 196], [320, 196]]) M.trellis(x, y, 1.1, now); M.wheat(200, 200, 90, now); }); fade(k, () => { J.ridge(150, 46, { c: '#3a2f3c', seed: 5 }); earth(150, '#42343a', SAND, 0.7); for (const [x, y] of [[40, 176], [150, 200], [280, 178], [352, 206], [-60, 196], [460, 190]]) shrub(x, y, 1); }); reu(186, 238, 8.6); reu(214, 242, 8.6); mass(200, 266, 300, 8, 50, { now, r: 3.4 }); },
    ass: ({ s, now }) => { land(122, 0.35); const k = ramp(s, 1.4, 5.6); longTent(330, 190, 1.05, 0.7); Q.donkey(260, 222, 1.15, 0, 0, -1); reu(340, 214, 7.6); seg(286, 226, 296, 192, '150,108,74', 1, 4); moses(110, 224, 2.3); glow(110, 200, 110, 0.35 + 0.25 * k, GOLD); words(110, 206, 130, 60, now, GOLD, k, 16, 18); },

    pans: ({ s, now }) => { court(now); const k = ramp(s, 0.2, 2.6); POS.forEach(([x, y], m) => { const e = ramp(s, 0.2 + RND[m] * 1.4, 1.6 + RND[m] * 1.4), Y = y + (1 - e) * 60; fade(e, () => { light(x - 9, Y + 3, 4.8, '214,226,255', 1); pan(x + 5, Y, 0.62, now, ramp(s, 2.4 + RND[m + 40] * 2, 3.4 + RND[m + 40] * 2)); }); wisp(x + 5, Y - 4, 54 + RND[m] * 30, now, 0.8 * ramp(s, 4 + RND[m + 40] * 2, 5.4 + RND[m + 40] * 2)); }); moses(186, 184, 1.7); aaron(212, 186, 7.6, now); pan(228, 184, 0.66, now, k); },
    glory: ({ s, now }) => { const k = ramp(s, 1, 6); land(112, 0.2); glow(200, 120, 300, 0.85 * k, CORE); shrine(frontView({ x: 200, y: 156, k: 6.6 }), now, { screen: 1 }); cloud(196, 60, 100, 28, now, 0.2 + 0.8 * k, 1, 40); for (let m = 0; m < 60; m++) { const t = (now * 0.14 + RND[m]) % 1, a = RND[m + 60] * TAU; spark(200 + Math.cos(a) * t * 270, 96 + Math.sin(a) * t * 120, 2, CORE, k * Math.sin(Math.PI * t)); } const e = ramp(s, 0, 2.6); mass(lerp(-160, 60, e), 230, 130, 34, 90, { now, r: 3.8 }); mass(lerp(560, 340, e), 230, 130, 34, 90, { now, r: 3.8, seed: 40 }); moses(186, 190, 1.8); aaron(212, 194, 7.6, now); korah(262, 204, 8.8, now); },
    plead: ({ s, now }) => { const h = ramp(s, 0, 2), k = ramp(s, 3.4, 7.4); night(122); cloud(200, 34, 170, 32, now, 0.8, 1, 40); glow(200, 40, 280, 0.6 * h * (1 - 0.8 * k), HOT); glow(200, 60, 240, 0.4 * k, GOLD); crowdAt(120, 200, 214, 380, 40, 19).forEach(([x, y]) => { if (y > 160 && Math.hypot(x - 200, (y - 232) * 1.5) > 60) light(x, y, 3.8, LAMP, 0.55 + 0.45 * k); }); const d = ramp(s, 1, 2.6); moses(184, lerp(214, 246, d), 1.9, 1, 0); aaron(220, lerp(222, 248, d), 8, now); at(150, 258, 1.5, () => Q.staff(0, 0, 1.6, 0)); for (const x of [184, 220]) { ell(x, 257, 16 * d, 2.4); fill('rgba(255,226,170,0.34)'); } words(200, 232, 200, 62, now, GOLD, ramp(s, 2.6, 5), 18, 10); },
    word: ({ s, now }) => { night(112); const k = ramp(s, 0.4, 6); cloud(76, 40, 100, 26, now, 0.7, 1, 40); moses(76, 206, 2); words(76, 62, 76, 190, now, GOLD, 1, 12, 6); [[250, 172, 0.72], [306, 184, 0.86], [360, 170, 0.72]].forEach(([x, y, z], n) => { longTent(x, y, z, 0.7); light(x, y + 7, 5.6, TC[n], 1); }); crowdAt(110, 220, 220, 330, 38, 25).forEach(([x, y]) => { if (y < 192 || Math.hypot(x - 76, y - 206) < 28) return; const d = Math.hypot(x - 76, y - 206), e = cl(k * 3.4 - d / 100); light(x, y, 3.9, mix(LAMP, GOLD, e), 1); }); },

    back: ({ s, now }) => { night(110); const k = ramp(s, 1, 6.4); around(now, 1.3 * k, 1); homes(now); light(100, 220, 6.4, REUBEN, 1); light(306, 220, 6.4, REUBEN, 1); light(202, 230, 6.8, KORAH, 1); moses(150, 256, 1.9); },
    doors: ({ s, now }) => { night(110); around(now, 1.4, 0.9); homes(now, { lit: 1 }); tents.forEach(([x, y, z], n) => [[0, 7.4], [-15, 5.6], [14, 5.2], [-5, 3.4], [23, 3.2], [7, 3]].forEach(([d, r], m) => { const e = ramp(s, 0.3 + n * 0.8 + m * 0.35, 1.2 + n * 0.8 + m * 0.35); light(x + d * z, y + 6 + e * (8 + (m > 2 ? 9 : 0)), r, m ? mix(TC[n], '255,240,230', m > 2 ? 0.6 : 0.3) : TC[n], e); })); },
    sign: ({ s, now }) => { night(110); const k = ramp(s, 1.4, 7); around(now, 1.4, 0.9, 1); homes(now); tents.forEach(([x, y], n) => light(x, y + 16, 7, TC[n], 1)); moses(46, 244, 2.3); glow(46, 240, 80, 0.5, GOLD); const A = LIP(-1, 0.02); A.forEach(([x, y], n) => { if (n && n / 26 < k) { seg(A[n - 1][0], A[n - 1][1] + 26, x, y + 26, '20,14,22', 1, 3.4); seg(A[n - 1][0], A[n - 1][1] + 25, x, y + 25, '236,170,120', 0.9, 1.2); } }); },

    split: ({ s, now }) => { const j = s < 5 ? Math.sin(now * 38) * 1.8 * (1 - s / 5) : 0; g.save(); g.translate(j, j * 0.6); night(110); const w = ramp(s, 0.4, 6); around(now, 1.7, 0.9); hole(w); inHole(w, () => homes(now, { d: 14 * w, tilt: w, lit: 0.7 })); moses(20, 262, 1.8); for (let n = 0; n < 30; n++) { const t = (now * 0.5 + RND[n]) % 1; ell(20 + RND[n + 30] * 360, 226 - t * 34, 2 + t * 3, 1.6 + t * 2); fill(`rgba(200,160,130,${0.5 * w * (1 - t)})`); } g.restore(); },
    sink: ({ s, now }) => { night(110); const k = ramp(s, 0.2, 7.6); around(now, 1.8, 0.9); hole(1); inHole(1, () => homes(now, { d: 14 + 116 * k, tilt: 1 + k, lit: 0.7 * (1 - k) })); for (let n = 0; n < 5; n++) { const t = ramp(k, n * 0.13, n * 0.13 + 0.4), X = 70 + n * 64; if (t < 1) inHole(1, () => at(X, 206 + t * 60, t * 2 * (n % 2 ? 1 : -1), () => (n % 2 ? basin(0, 0, 1) : jug(0, 0, 0.6)))); } moses(20, 262, 1.8); },
    shut: ({ s, now }) => { night(110); const w = 1 - ramp(s, 0.2, 4), q = ramp(s, 3.4, 7); around(now, 1.8, 0.9); hole(w); if (w < 0.12) { const A = LIP(-1, 0.02); path(A); ink('16,12,20', 1 - 0.7 * q, 2.6); } for (let n = 0; n < 40; n++) { const t = (now * 0.14 + RND[n]) % 1; ell(20 + RND[n + 30] * 360, 222 - t * 30, 6 + t * 12, 3 + t * 5); fill(`rgba(168,140,128,${0.22 * (1 - w) * (1 - t) * (1 - 0.8 * q)})`); } moses(20, 262, 1.8); },
    flee: ({ s, now }) => { night(110); path(LIP(-1, 0.02)); ink('16,12,20', 0.35, 2.2); const k = ramp(s, 0, 6.4); for (let m = 0; m < 120; m++) { const t = (m / 120) * TAU, r = 1.25 + RND[m + 200] * 0.3 + k * (RND[m] * 0.9 - 0.1), x = 200 + Math.cos(t) * 172 * r * (1 + k * 0.4), y = 214 + Math.sin(t) * 44 * r; if (y < 122) continue; light(x, y - Math.abs(Math.sin(now * 9 + m)) * 3, 3.9, LAMP, 1); for (let i = 1; i < 5; i++) spark(200 + (x - 200) * (1 - i * 0.05), 214 + (y - 214) * (1 - i * 0.05), 2.4 - i * 0.3, LAMP, 0.9 - i * 0.17); } moses(150, 236, 1.9); aaron(178, 246, 7, now); },
    fire: ({ s, now }) => {
      // 火从会幕门口铺出来，二百五十点光熄成空圈；香炉落在地上，还冒着一丝烟
      const f = ramp(s, 0.2, 1.8) * (1 - ramp(s, 4, 6.6)), k = ramp(s, 1.2, 4.6); court(now); glow(200, 170, 300, 0.8 * f, HOT); for (let n = 0; n < 70; n++) { const t = (now * 0.8 + RND[n]) % 1, a = Math.PI * (0.04 + 0.92 * RND[n + 70]), x = 200 + Math.cos(a) * t * 250, y = 168 + Math.sin(a) * t * 92, h = (16 + RND[n + 140] * 26) * f * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.1)); if (h < 2) continue; shape([[x - h * 0.24, y], [x - h * 0.34, y - h * 0.5, x + Math.sin(now * 9 + n) * 4, y - h], [x + h * 0.34, y - h * 0.4, x + h * 0.24, y]]); g.closePath(); fill(n % 3 ? 'rgba(240,120,60,0.8)' : 'rgba(255,214,120,0.9)'); } POS.forEach(([x, y], m) => { const e = ramp(k, cl((Math.hypot(x - 200, y - 168) / 230) * 0.8), cl((Math.hypot(x - 200, y - 168) / 230) * 0.8) + 0.2); if (e < 1) light(x - 9, y + 3, 4.8, '214,226,255', 1 - e); if (e > 0) ring(x - 11, y + 4, 4.4, PALE, 0.8 * e, 1.1); pan(x + 5, y + 5 * e, 0.62, now, 1 - 0.75 * e); wisp(x + 5, y, 30, now, 0.4 * e); }); moses(-20, 236, 1.6); aaron(24, 262, 7, now); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
