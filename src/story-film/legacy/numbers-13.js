// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《民数记》第 13 章故事版的画面：十二个探子走遍迦南，抬回一挂葡萄；迦勒说上去，另外十个人说不行，自己看自己像蚱蜢。
// 摩西 金加一根杖，亚伦 橙，迦勒 浅橙 CALEB，约书亚 天蓝，其余十个探子照各支派的颜色，迦南各城的人 暗红 FOE（只画光）。巨人不画身体，只画高得看不到顶的城墙。
// 迦南的山、城、葡萄、加低斯从 deuteronomy-1.js 的 moab(K) 来，两卷书同一个样子。
//
// ── 第 14 章也用 ──  从本文件 import { landProps, SPIES }；const M = landProps(K);
//   M.Q = campProps(K)，M 其余 = moab(K)；M.wall(x0, x1, y, h, now)  泥砖高墙；M.spies(P, now, { r, pole })  十二个探子沿 P(t) 走
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './exodus-1.js';
import { locustProps } from './exodus-10.js';
import { CALEB, FOE, JOSHUA, moab } from './deuteronomy-1.js';
import { TRIBES } from '../numbers-1.js';
import { campProps, mix } from './numbers-11.js';

const RND = (() => { const r = seeded(413); return Array.from({ length: 1200 }, () => r()); })();
/** 十二个探子：[支派号码, 颜色] */
export const SPIES = [0, 1, 3, 4, 6, 8, 5, 7, 9, 10, 11, 2].map((i) => [i, i === 3 ? CALEB : i === 6 ? JOSHUA : TRIBES[i].c]);

export function landProps(K) {
  const { g, light, path, seg } = K, M = moab(K), Q = campProps(K), { fade, quad } = M, good = (now, o = {}) => { M.J.day(0.22 + 0.4 * (o.k ?? 1)); M.good(now, o); };
  const wall = (x0, x1, y, h, now, { a = 1, gate = 0 } = {}) => fade(a, () => {
    const w = x1 - x0, F = (x, d, H) => { quad([[x, y], [x + 4, y - H], [x + d - 4, y - H], [x + d, y]], '#4b3743', '222,176,140', 1, 1.6); g.beginPath(); for (let r = 0; r < H / 13; r++) { const Y = y - r * 13; for (let m = 0; m < d / 26; m++) if (RND[(r * 37 + m * 11 + Math.round(x)) % 1200 | 0] > 0.42) { const X = x + 8 + m * 26 + (r % 2) * 9; if (X + 17 < x + d - 6) g.rect(X, Y - 9, 17, 8); } } K.ink('222,176,140', 0.15, 0.9); seg(x + 1, y - H - 1, x + d - 1, y - H - 1, '96,70,80', 1, 9); seg(x + 1, y - H - 6, x + d - 1, y - H - 6, '222,176,140', 1, 1.6); for (let m = 0; m < d / 24; m++) { seg(x + 12 + m * 24, y - H + 9, x + 12 + m * 24, y - H + 14, WOOD, 0.9, 4); } };
    F(x0, w, h); for (let x = x0 + 20; x < x1 - 30; x += 190) F(x, 62, h * 1.16); if (gate) { const X = x0 + 128; quad([[X, y], [X, y - 54], [X + 44, y - 54], [X + 44, y]], '#5a3a22', STRAW, 1, 1.8); for (const u of [11, 22, 33]) seg(X + u, y, X + u, y - 54, '40,24,18', 0.7, 1.2); seg(X - 5, y - 57, X + 49, y - 57, WOOD, 1, 5); }
  });
  const spies = (P, now, { r = 5, gap = 0.035, only } = {}) => SPIES.forEach(([, c], m) => { if (only && !only(m)) return; const [x, y] = P(m * gap); light(x, y + (RND[m] - 0.5) * 15 - Math.abs(Math.sin(now * 3 + m)) * 1.4, r, c, 1); });
  return { ...M, Q, good, spies, wall };
}

export const BEATS = [
  ['你派人去察看迦南地', 'send', 7.5], ['每个祖宗支派你们要派一个人', 'pick', 8], ['十二个名字都记了下来', 'names', 8], ['犹大支派的是迦勒', 'joshua', 7],
  ['从这里上到南地', 'negev', 7.5], ['是强是弱', 'few', 7], ['是敞开的营地', 'cities', 7], ['是肥是瘦', 'fat', 7.5], ['壮起胆来', 'ripe', 7.5],
  ['一直走到最北头', 'length', 8], ['他们来到希伯仑', 'hebron', 7.5], ['在以实各谷', 'pole', 8.5], ['又带了些石榴和无花果', 'fruit', 7],
  ['过了四十天', 'back', 7.5], ['他们拿出果子', 'show', 7.5], ['住在那地的人很强悍', 'but', 7.5], ['海边和约旦河旁边有迦南人', 'peoples', 8],
  ['迦勒叫大家安静', 'caleb', 8], ['一同去的那些人却说', 'cannot', 7.5], ['吞吃自己居民的地', 'rumor', 8], ['个个身材高大', 'giants', 7.5], ['我们看自己像蚱蜢', 'hoppers', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, ell, fill, ink, light, path, seg, sky } = K, M = landProps(K), { J, Q, chart, cluster, earth, fade, fig, glow, good, hamlet, kadesh, longTent, moses, one, pome, prints, quad, rock, shape, shrub, spies, trellis, wall } = M, { locust } = locustProps(K), { banner, crowdAt, ground, land, lowTent, mass, spark, words } = Q;
  const foe = (x, y, r = 4, a = 1) => light(x, y, r, FOE, a), aaron = (x, y, r, now) => one(x, y, AARON, r, 1, now);
  /** 两边比较：左边一种，右边一种，中间一道暗的谷 */
  const split = (now, k) => { good(now, { gy: 150, tops: [92, 108, 84], vines: 0, k }); earth(166, '#332d3a', SAND, 0.5); };
  const mat = (y = 252, h = 26) => { quad([[92, y], [308, y], [288, y - h], [112, y - h]], '#5a4426', STRAW, 1, 1.4); for (let n = 1; n < 12; n++) seg(92 + n * 18, y, 112 + n * 14.7, y - h, STRAW, 0.35, 0.8); };
  const HILL = (x) => 176 - 92 * ease(cl((x - 150) / 240));

  return {
    send: ({ s, now }) => { const k = ramp(s, 0.6, 6); good(now, { gy: 146, tops: [96, 78, 88], vines: 0, k: 0.25 + 0.75 * k }); glow(200, 104, 210, 0.45 * k, GOLD); earth(152, '#332d3a', SAND, 0.6); for (const [x, y, z] of [[-90, 186, 0.7], [20, 180, 0.62], [348, 182, 0.64], [470, 188, 0.72]]) longTent(x, y, z, 0.6); moses(200, 224, 2.1); words(200, 200, 200, 118, now, GOLD, k, 14, 20); mass(60, 244, 120, 16, 44, { now, r: 3.2 }); mass(350, 246, 120, 16, 44, { now, r: 3.2, seed: 50 }); },
    pick: ({ s, now }) => {
      // 整座营地：从每一支派里走出一点亮的光，到南边路口会合
      land(78, 0.4); const V = ground({ y: 166, k: 0.98 }); Q.whole(V, now, { lit: 0.3, a: 0.62, levi: 0.6 }); SPIES.forEach(([i, c], m) => { const [x, y] = Q.V(V, ...Q.AT[i]), e = ramp(s, 0.4 + m * 0.2, 4.4 + m * 0.2), X = 150 + (m % 6) * 20 + RND[m] * 8, Y = 252 + Math.floor(m / 6) * 12 + RND[m + 20] * 5; light(lerp(x, X, e), lerp(y, Y, e) - Math.sin(e * Math.PI) * 8, lerp(3.4, 5.6, e), c, 1); }); },
    names: ({ s, now }) => { land(112, 0.35); const X = (m) => 18 + (m % 6) * 72 + (m > 5 ? 26 : 0), Y = (m) => (m > 5 ? 250 : 184) + (m % 3) * 5; SPIES.forEach(([i, c], m) => { const e = ramp(s, 0.2 + m * 0.52, 1.1 + m * 0.52); fade(0.2 + 0.8 * e, () => banner(X(m), Y(m), 56, i, now)); glow(X(m) - 14, Y(m) - 6, 34, 0.5 * e, c); light(X(m) - 14, Y(m) - 6, 3 + 3.6 * e, c, 0.3 + 0.7 * e); }); },
    joshua: ({ s, now }) => { land(116, 0.4); const k = ramp(s, 1.6, 5.2); banner(70, 236, 104, 3, now); banner(330, 238, 104, 6, now); glow(112, 226, 60, 0.4, CALEB); light(112, 226, 8, CALEB, 1); moses(200, 210, 2); words(212, 206, 282, 224, now, GOLD, ramp(s, 0.6, 1.8), 14, 16); glow(292, 228, 40 + 40 * k, 0.3 + 0.35 * k, JOSHUA); light(292, 228, 7 + 1.6 * k, mix('196,196,214', JOSHUA, k), 1); },

    negev: ({ s, now }) => {
      // 从干旱的南地，一步步走上绿的山地
      J.day(0.55); J.ridge(168, 46, { c: '#3a2f3c', seed: 2 }); earth(168, '#4a3a3a', SAND, 0.7); path([[10, 340], [34, 262], [70, 222], ...Array.from({ length: 74 }, (_, n) => [96 + n * 10, HILL(96 + n * 10) + 30]), [R, 340]]); K.g.closePath(); fill('#2a5040'); path(Array.from({ length: 74 }, (_, n) => [96 + n * 10, HILL(96 + n * 10) + 30])); ink('132,206,154', 1, 1.4); for (let r = 1; r < 5; r++) { path(Array.from({ length: 60 }, (_, n) => [150 + r * 16 + n * 11, HILL(150 + n * 11) + 30 + r * 22])); ink('132,206,154', 0.3, 1); } for (const x of [286, 340, 420]) J.olive ? J.olive(x, HILL(x) + 30, 0.7, now) : K.palm(x, HILL(x) + 30, 26); for (const [x, y] of [[-40, 196], [30, 214], [76, 188]]) shrub(x, y, 1); const P = (t) => { const x = lerp(-60, 330, t); return [x, HILL(x) + 28 + (x < 130 ? lerp(26, 0, cl((x + 60) / 190)) : 0)]; }, k = ramp(s, 0, 7); prints(P, k, STRAW, 1, 0.035); spies((d) => P(Math.max(-0.2, k - d * 0.8)), now, { r: 5 });
    },
    few: ({ s, now }) => { split(now, 0.6); const k = ramp(s, 1.4, 5.6); hamlet(74, 204, 0.9, '255,206,122', 0.6); hamlet(286, 200, 0.95, '255,206,122', 0.9); hamlet(350, 210, 0.9, '255,206,122', 0.9); hamlet(238, 214, 0.8, '255,206,122', 0.9); [[52, 226], [92, 232], [120, 222]].forEach(([x, y]) => foe(x, y, 4.4, 0.95)); crowdAt(44, 296, 236, 92, 18, 7).forEach(([x, y], m) => { const a = ramp(k * 44, m, m + 4); foe(x, y, 4.4, a); }); spies((d) => [150 + d * 190 + (RND[Math.round(d * 100)] - 0.5) * 8, 160], now, { r: 3.6, gap: 0.035 }); },
    cities: ({ s, now }) => { split(now, 0.6); const k = ramp(s, 1.6, 5); [[34, 206, 0.8], [96, 200, 0.74], [66, 234, 0.95], [130, 230, 0.86]].forEach(([x, y, z]) => longTent(x, y, z, 0.8)); fade(0.15 + 0.85 * k, () => M.town(302, 238, 0.92, now)); const x = lerp(66, 200, ramp(s, 0, 4)); spies((d) => [x - d * 150, 256], now, { r: 3.8 }); },
    fat: ({ s, now }) => {
      // 左边是石头和干草，右边是树、麦子和葡萄：走过去才看清
      const k = ramp(s, 0, 6); J.day(0.5); J.ridge(140, 44, { c: '#3a2f3c', seed: 3 }); earth(140, '#4a3a3a', SAND, 0.6); for (const [x, y] of [[-60, 176], [8, 166], [40, 214], [96, 186], [120, 228]]) shrub(x, y, 1.1); rock(66, 180, 46, 22, '#5a5068'); rock(20, 240, 60, 26, '#5a5068'); const a = ramp(k, 0.3, 1); fade(0.12 + 0.88 * a, () => { shape([[180, 340], [170, 200, 214, 172], [280, 146, 360, 150], [R, 146]]); K.g.lineTo(R, 340); K.g.closePath(); fill('#2b5442'); ink('132,206,154', 1, 1.4); M.wheat(276, 210, 74, now); trellis(366, 218, 1, now); trellis(320, 254, 1.1, now); for (const x of [230, 300, 356]) { J.olive ? J.olive(x, 172, 0.8, now) : K.palm(x, 172, 30); } }); const P = (t) => [lerp(-20, 236, t), 258 - t * 10]; prints(P, k, STRAW, 1, 0.05); spies((d) => P(k - d * 0.7), now, { r: 4 });
    },
    ripe: ({ s, now }) => { good(now, { gy: 146, tops: [90, 104, 84], vines: 0, k: 0.8 }); earth(150, '#2f4a3c', '132,206,154', 0.4); const k = ramp(s, 0, 4); glow(200, 180, 150, 0.4 * k, GOLD); shape([[L, 128], [0, 118, 120, 126], [260, 134, 400, 122], [600, 112, R, 126]]); ink(WOOD, 1, 5); for (const x of [-60, 34, 362, 470]) seg(x, 124, x, 262, WOOD, 1, 5); [[200, 138, 1.25], [96, 134, 0.92], [304, 134, 0.92], [-10, 130, 0.86], [410, 128, 0.86]].forEach(([x, y, z], n) => cluster(x, y, z * (0.62 + 0.38 * ramp(k, n * 0.12, 0.5 + n * 0.12)))); },

    length: ({ s, now }) => {
      // 从高处看整片地：一小串光从南边的旷野一路走到最北头
      const C = chart(now), PT = [[170, 250], [186, 214], [178, 176], [198, 148], [216, 112], [222, 78], [214, 40]], P = (t) => { const m = cl(t) * 6, i = Math.min(5, Math.floor(m)), f = m - i; return [lerp(PT[i][0], PT[i + 1][0], f), lerp(PT[i][1], PT[i + 1][1], f)]; }, k = ramp(s, 0, 7.2); path(Array.from({ length: 41 }, (_, n) => P((k * n) / 40))); ink(GOLD, 0.95, 2.6); const [x, y] = P(k); glow(x, y, 40, 0.5, GOLD); spies((d) => { const [a, b] = P(Math.max(0, k - d * 0.4)); return [a, b]; }, now, { r: 2.8 });
    },
    hebron: ({ s, now }) => { const k = ramp(s, 0, 6); good(now, { gy: 156, tops: [100, 72, 92], vines: 0, k: 0.6 }); earth(168, '#332d3a', SAND, 0.5); M.town(216, 206, 1.35, now); const q = ramp(s, 2, 6); [[160, 222, 9.4], [216, 226, 11], [274, 221, 9.8]].forEach(([x, y, r]) => { glow(x, y, 50, 0.4 * q, FOE); foe(x, y, r * (0.3 + 0.7 * q), q); }); spies((d) => [lerp(-60, 66, k) - d * 130, 250], now, { r: 3.2 }); },
    pole: ({ s, now }) => {
      // 一根枝子砍下来，挂在杠上；两点光一前一后抬着走，后面的人跟着
      good(now, { gy: 146, tops: [84, 96, 80], vines: 0, k: 0.8 }); earth(196, '#332d3a', SAND, 0.4); const w = s * 9, x = lerp(110, 176, cl(s / 8.5)), b = Math.abs(Math.sin(now * 2.6)) * 2, d = 1 - ramp(s, 0, 1.4); glow(x, 210, 110, 0.35, GOLD); seg(x - 78, 170 - b, x + 78, 168 - b, '60,38,24', 1, 7); seg(x - 78, 169 - b, x + 78, 167 - b, WOOD, 1, 4.6); at(x, 170 - b, Math.sin(now * 1.7) * 0.05, () => { seg(-26, 0, 28, 8, '96,128,72', 1, 4); cluster(0, 14 - d * 40, 1.02); }); light(x - 80, 184 - b, 8, TRIBES[10].c, 1); light(x + 80, 182 - b, 8, TRIBES[4].c, 1); SPIES.forEach(([i, c], m) => { if (i === 10 || i === 4) return; light(x - 128 - m * 17 - RND[m] * 8, 214 + (RND[m + 9] - 0.5) * 34, 5.4, c, 1); }); prints((t) => [lerp(-160, x - 60, t), 256], 1, STRAW, 1.1, 0.07);
    },
    fruit: ({ s, now }) => { good(now, { gy: 140, tops: [84, 90, 80], vines: 0, k: 0.7 }); earth(150, '#332d3a', SAND, 0.5); const T = (x, y, z, c) => { K.seg(x, y, x + 3, y - 52 * z, WOOD, 1, 6 * z); for (const [a, b, r] of [[-26, -62, 24], [22, -66, 26], [0, -86, 26]]) { ell(x + a * z, y + b * z, r * z, r * 0.74 * z); fill(c); ink('132,206,154', 0.9, 1.1); } }; T(70, 206, 1.1, '#2f5a48'); T(334, 206, 1.1, '#38604a'); for (const [a, b] of [[46, 142], [84, 124], [98, 144], [60, 116]]) pome(a, b, 0.62); for (const [a, b] of [[312, 142], [350, 128], [362, 146], [334, 112]]) fig(a, b, 0.66); const B = (x, y) => { shape([[x - 44, y - 22], [x - 36, y + 14, x, y + 14], [x + 36, y + 14, x + 44, y - 22]]); K.g.closePath(); fill('#5a4426'); ink(STRAW, 1, 1.6); for (let n = 1; n < 4; n++) { path([[x - 44 + n * 3, y - 22 + n * 8], [x + 44 - n * 3, y - 22 + n * 8]]); ink(STRAW, 0.5, 1); } ell(x, y - 22, 44, 10); fill('#2a1f22'); ink(STRAW, 1, 1.6); }; [[146, pome], [256, fig]].forEach(([x, f], j) => { B(x, 236); for (let n = 0; n < 9; n++) { const e = ramp(s, 0.4 + n * 0.55, 1.4 + n * 0.55), r = n < 5 ? 0 : n < 8 ? 1 : 2, X = x + ((r ? (r > 1 ? 0 : n - 6) : n - 2)) * 15, Y = 214 - r * 13; if (e > 0) f(lerp(j ? 334 : 70, X, e), lerp(130, Y, e) - Math.sin(e * Math.PI) * 14, 0.95); } }); light(96, 246, 6.4, TRIBES[0].c, 1); light(310, 246, 6.4, JOSHUA, 1); light(200, 250, 6.4, CALEB, 1); },

    back: ({ s, now }) => { kadesh(now, { k: 0.5, y: 150 }); const k = ramp(s, 0, 6.4), P = (t) => [lerp(470, 232, t), lerp(166, 222, t) + Math.sin(t * 3) * 6]; prints(P, k, STRAW, 1.2, 0.045); spies((d) => P(k - d), now, { r: 5.4 }); const [x, y] = P(k - 0.02); cluster(x + 10, y - 34, 0.4); seg(x - 16, y - 36, x + 38, y - 36, WOOD, 1, 2.6); moses(150, 220, 1.9); aaron(124, 236, 7, now); mass(30, 232, 100, 24, 74, { now, r: 3.4 }); },
    show: ({ s, now }) => { good(now, { gy: 146, tops: [90, 96, 84], vines: 0, k: 0.8 * ramp(s, 1, 5) }); earth(154, '#332d3a', SAND, 0.5); const d = (a) => (1 - ramp(s, a, a + 1.4)) * -60; glow(200, 210, 170, 0.5 * ramp(s, 1, 5), GOLD); mat(246, 28); fade(ramp(s, 0.2, 0.8), () => cluster(200, 146 + d(0.2), 1.05)); [[134, 232], [150, 238], [142, 222], [160, 230]].forEach(([x, y], n) => fade(ramp(s, 1.4 + n * 0.3, 2 + n * 0.3), () => pome(x, y + d(1.4 + n * 0.3), 1))); [[252, 232], [268, 238], [260, 222], [242, 240]].forEach(([x, y], n) => fade(ramp(s, 2.6 + n * 0.3, 3.2 + n * 0.3), () => fig(x, y + d(2.6 + n * 0.3), 1))); mass(20, 220, 74, 36, 40, { now, r: 3.8 }); mass(380, 220, 74, 36, 40, { now, r: 3.8, seed: 30 }); mass(200, 266, 260, 8, 50, { now, r: 3.6, seed: 80 }); },
    but: ({ s, now }) => { const k = ramp(s, 0.6, 6); J.day(0.3); J.ridge(170, 46, { c: '#2c2638', seed: 7 }); earth(170, '#332d3a', SAND, 0.5); wall(196, 900, 214, lerp(60, 176, k), now, { gate: 1 }); for (let m = 0; m < 9; m++) { const x = 216 + m * 62; Q.spear(x + 6, 232, 34, 0.04); foe(x, 226, 6, ramp(s, 1 + m * 0.3, 2.4 + m * 0.3)); } fade(1 - 0.5 * k, () => { quad([[40, 246], [130, 246], [120, 230], [52, 230]], '#5a4426', STRAW, 1, 1.2); cluster(86, 178, 0.66); }); mass(70, 258, 80, 9, 34, { now, r: 3.2, a: 1 - 0.35 * k }); },
    peoples: ({ s, now }) => { chart(now); const G = [[170, 226, 26, 9, 15], [176, 164, 22, 26, 26], [112, 110, 9, 62, 18], [232, 150, 8, 40, 16], [204, 116, 18, 12, 10]]; G.forEach(([x, y, a, b, n], j) => { const e = ramp(s, 0.3 + j * 1.2, 1.7 + j * 1.2); glow(x, y, 46, 0.3 * e, FOE); crowdAt(n, x, y, a, b, j * 31 + 3).forEach(([X, Y], m) => foe(X, Y, 3.4, ramp(e * n, m, m + 2))); }); const [x, y] = [162, 262]; spies((d) => [x - 14 + d * 90, y], now, { r: 2.6 }); },

    caleb: ({ s, now }) => {
      // 他往前站一步，身后的人静下来；上山的路在他前面亮了
      const k = ramp(s, 1, 6.6); good(now, { gy: 150, tops: [96, 74, 84], vines: 0, k: 0.3 + 0.6 * k }); earth(160, '#332d3a', SAND, 0.5); const P = (t) => [lerp(214, 246, t) + Math.sin(t * 5) * 16, 214 - t * 126]; for (let m = 0; m < 24; m++) { const t = m / 24, [x, y] = P(t); if (t < k) spark(x, y, 2.6 - t, GOLD, 1); } glow(200, 220, 120, 0.3 + 0.3 * k, CALEB); one(200, lerp(240, 222, ramp(s, 0, 1.6)), CALEB, 10, 1, now); moses(108, 214, 1.8); aaron(84, 230, 7, now); crowdAt(80, 200, 256, 330, 13, 23).forEach(([x, y], m) => { const j = 1 - ramp(s, 0.4, 3); light(x + Math.sin(now * 6 + m) * 3 * j, y + Math.cos(now * 7 + m) * 3 * j, 3.6, LAMP, 0.95); });
    },
    cannot: ({ s, now }) => { const k = ramp(s, 0.4, 6); J.day(0.2); J.ridge(166, 40, { c: '#2c2638', seed: 7 }); earth(166, '#2f2937', SAND, 0.5); wall(246, 900, 200, 150, now, { gate: 0 }); for (let m = 0; m < 7; m++) foe(266 + m * 60, 214, 7.4, 1); SPIES.forEach(([i, c], m) => { if (i === 3 || i === 6) return; const x = lerp(232 - (m % 4) * 15, 120 - (m % 4) * 24, k) - RND[m] * 10, y = 222 + Math.floor(m / 4) * 15 + RND[m + 30] * 6; light(x, y, lerp(6, 4.4, k), mix(c, '130,126,146', k * 0.6), 1 - 0.25 * k); }); light(214, 244, 7, CALEB, 1); light(232, 250, 7, JOSHUA, 1); },
    rumor: ({ s, now }) => {
      // 灰暗的话从十点光那里传开，一圈圈的人跟着暗下去；远处山上村子的灯一盏盏像被吞掉
      const k = ramp(s, 0.4, 7); good(now, { gy: 146, tops: [92, 86, 88], vines: 0, k: 0.7 * (1 - k) }); [[60, 128, 0.42], [152, 116, 0.42], [238, 108, 0.42], [330, 124, 0.42], [-60, 126, 0.42], [440, 118, 0.42]].forEach(([x, y, z], n) => { const e = ramp(k, n * 0.14, n * 0.14 + 0.25); hamlet(x, y + e * 9, z, '255,206,122', 1 - e, 1 - e); }); earth(150, '#2f2937', SAND, 0.5); crowdAt(150, 200, 208, 380, 50, 9).forEach(([x, y], m) => { if (y < 160) return; const d = Math.hypot(x - 200, (y - 210) * 1.9), e = cl(k * 3.2 - d / 120); light(x, y, 3.7, mix(LAMP, '142,120,140', e), 1 - 0.4 * e); if (e > 0 && e < 1 && m % 2) for (let i = 0; i < 3; i++) spark(x - ((x - 200) / (d + 1)) * i * 9, y - 6 - i * 3, 1.7, '196,120,108', 0.8); }); SPIES.forEach(([i, c], m) => { if (i === 3 || i === 6) return; light(168 + (m % 5) * 17, 200 + Math.floor(m / 5) * 13 + RND[m] * 6, 5, mix(c, '130,126,146', 0.45), 1); });
    },
    giants: ({ s, now }) => { const k = ramp(s, 0, 6); J.day(0.15); earth(230, '#2f2937', SAND, 0.5); glow(200, 50, 260, 0.25 * k, FOE); [[36, 46, 13], [104, 42, 15], [178, 45, 14], [258, 41, 15], [330, 46, 13], [-60, 44, 14], [440, 43, 14], [-150, 45, 13], [540, 43, 14]].forEach(([x, y, r], n) => { const e = ramp(s, 0.8 + n * 0.45, 3.2 + n * 0.45); fade(e, () => Q.spear(x + 19, y + 40 + (1 - e) * 80, 74, 0.03)); foe(x, y + (1 - e) * 80, r * e, e); }); wall(-460, 900, 238, lerp(110, 176, k), now, { gate: 0 }); spies((d) => [116 + d * 430, 262], now, { r: lerp(5, 2.4, k) }); },
    hoppers: ({ s, now }) => {
      // 十几点小光站在高墙脚下，一点一点变成蚱蜢；墙高得看不见顶
      const k = ramp(s, 1.6, 6.8); J.day(0.12); earth(196, '#33293a', SAND, 0.6); wall(-460, 900, 200, 420, now, { gate: 0 }); glow(200, 236, 170, 0.35, GOLD); Q.shrub(60, 250, 1.4); Q.shrub(352, 246, 1.2); SPIES.forEach(([i, c], m) => { if (i === 3 || i === 6) return; const [x, y] = [[84, 226], [150, 232], [0, 0], [214, 222], [0, 0], [278, 230], [334, 222], [66, 256], [132, 262], [198, 254], [262, 262], [326, 256]][m], e = ramp(k * 1.5, RND[m + 50] * 0.5, RND[m + 50] * 0.5 + 0.5); light(x, y - 6, lerp(5, 1.4, e), c, 1 - e); locust(x, y, 1.05, m % 2 ? 1 : -1, now, 0, e); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
