// 《民数记》第 1 章故事版的画面：西奈旷野里数点能打仗的人；十二个首领；一支派一支派报数；利未人不数，专管帐幕。
// 摩西 金加一根杖，亚伦 橙，以色列人 蓝白，利未人 淡紫 LEVI，各支派有自己的颜色（TRIBES）。上帝没有样子，只有会幕里的光。
//
// ── 全书共用的零件在这里 ──  从本文件 import { LEVI, TRIBES, numProps }；const N = numProps(K);  // 连同会幕、器物、坛、水、烟（exodus-26、29）的全部
//   TRIBES[i] = { name, n, c, side }   十二支派，照第 1 章报数的先后：0 流便 1 西缅 2 迦得 3 犹大 4 以萨迦 5 西布伦 6 以法莲 7 玛拿西 8 便雅悯 9 但 10 亚设 11 拿弗他利；
//       n 是人数（千人），c 颜色，side 扎营在哪边（E S W N）。经文没说旗的样子和颜色：旗上只有织纹，颜色只用来分开各支派。
//   N.banner(x, y, h, i, now, a)       支派的大旗，杆脚在 (x, y)，高 h
//   N.heap(x, y, i, q, { k, from, now })   一支派的人，一点小光 = 一千人；q 0–1 数到几成；k 大小；from 从哪里走过来 [x, y]
//   N.spark(x, y, r, c, a)  便宜的小光点（没有光晕，几百点也不慢）；N.levite(x, y, r)  利未人；N.pebble(x, y, r, c)  计数的小石子；N.lowTent(x, y, k, lit, a)  远处的低矮长帐篷，约 44 宽
//   N.mountain(…)  第 19 章的西奈山 sinaiProps(K).sinai；N.moonAt(x, y, r, lit, a)  月亮，lit 1 满月、0.07 一线月牙；N.people(…) 散开的一片人
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { sinaiProps } from './legacy/exodus-19.js';
import { riteProps } from './exodus-29.js';

export const LEVI = '206,172,246';
export const TRIBES = [
  ['流便', 46.5, '236,128,140', 'S'], ['西缅', 59.3, '206,112,168', 'S'], ['迦得', 45.65, '246,178,176', 'S'],
  ['犹大', 74.6, '248,176,84', 'E'], ['以萨迦', 54.4, '240,222,128', 'E'], ['西布伦', 57.4, '226,146,92', 'E'],
  ['以法莲', 40.5, '112,162,246', 'W'], ['玛拿西', 32.2, '150,136,232', 'W'], ['便雅悯', 35.4, '126,212,236', 'W'],
  ['但', 62.7, '112,200,132', 'N'], ['亚设', 41.5, '190,220,112', 'N'], ['拿弗他利', 53.4, '84,190,176', 'N'],
].map(([name, n, c, side]) => ({ name, n, c, side }));
const RND = (() => { const r = seeded(401); return Array.from({ length: 1400 }, () => r()); })();
const dark = (c, k) => `rgb(${c.split(',').map((v) => Math.round(v * k + 10)).join(',')})`;

export function numProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, P = riteProps(K), { earth, fade, far, glow, longTent, quad, shape } = P, mountain = sinaiProps(K).sinai;
  const spark = (x, y, r, c, a = 1) => { if (a <= 0.01 || r <= 0) return; ell(x, y, r * 2, r * 2); fill(`rgba(${c},${0.2 * cl(a)})`); ell(x, y, r, r); fill(`rgba(${c},${cl(a)})`); };
  const banner = (x, y, h, i, now, a = 1) => fade(a, () => {
    const c = TRIBES[i].c, w = h * 0.46, q = Math.sin(now * 1.2 + i * 1.7) * w * 0.07, big = h > 60, V = (u, v) => [x + u * w + q * v * u, y - h * (0.97 - v * 0.52)]; ell(x, y, h * 0.09, h * 0.026); fill('rgba(8,8,20,0.5)');
    for (const [cc, ww] of [['62,42,30', Math.max(1.8, h * 0.05)], [WOOD, Math.max(1, h * 0.028)]]) { path([[x, y], [x - h * 0.014, y - h * 0.5], [x + h * 0.006, y - h * 1.03]]); ink(cc, 1, ww); }
    const S = () => { shape([V(0, 0), [...V(0.5, 0.2), ...V(1, 0.12)], [...V(0.9, 0.5), ...V(0.97, 0.98)], [...V(0.7, 1.06), ...V(0.48, 0.95)], [...V(0.2, 0.9), ...V(0, 0.98)], [...V(0.06, 0.5), ...V(0, 0)]]); g.closePath(); }; S(); fill(dark(c, 0.56));
    g.save(); S(); g.clip(); for (let n = 0; n < (i % 3) + 1; n++) { g.beginPath(); for (let m = 0; m <= 10; m++) { const [px, py] = V(m / 10, 0.38 + n * 0.17 + (m % 2 ? 0.04 : -0.04)); m ? g.lineTo(px, py) : g.moveTo(px, py); } ink(c, 1, h * 0.024); } for (const u of [0.28, 0.66]) { shape([V(u * 0.9, 0), [...V(u * 1.08, 0.5), ...V(u, 1.05)]]); ink('10,12,30', 0.5, h * 0.024); shape([V(u * 0.9 + 0.06, 0), [...V(u * 1.08 + 0.06, 0.5), ...V(u + 0.06, 1.05)]]); ink('255,246,226', 0.22, h * 0.014); } g.restore(); S(); ink(c, 1, Math.max(0.9, h * 0.015));
    if (big) { for (const [u, v] of [[0.97, 0.98], [0.82, 1.01], [0.66, 1], [0.5, 0.96], [0.34, 0.94], [0.18, 0.94], [0.03, 0.97]]) { const [px, py] = V(u, v); for (const e of [-1, 0, 1]) seg(px, py, px + e * h * 0.012 + q * 0.2, py + h * 0.06, c, 1, 1); } for (const v of [0.02, 0.94]) for (const e of [0, 0.025]) seg(x - h * 0.024, y - h * (0.955 - v * 0.52 + e), x + h * 0.034, y - h * (0.94 - v * 0.52 + e), STRAW, 1, 1.5); }
  });
  /** 向日葵一样散开的第 m 个位置（打散过），半径 1 */
  const spot = (m, n, seed) => { const r = Math.sqrt((m + 0.5) / n) * (0.93 + RND[(m * 3 + seed) % 1400] * 0.12), t = m * 2.39996 + (RND[(m * 5 + seed) % 1400] - 0.5) * 0.7; return [Math.cos(t) * r, Math.sin(t) * r]; };
  const heap = (x, y, i, q = 1, { k = 1, from = null, a = 1, flat = 0.46, now = 0, c = TRIBES[i].c, n = TRIBES[i].n } = {}) => { const N = Math.ceil(n), R0 = 6.7 * k * Math.sqrt(n); if (q > 0) glow(x, y, R0 * 1.5, 0.26 * a * cl(q * 1.4), c); for (let m = 0; m < N; m++) { const z = cl(q * (N + 7) - m, 0, 7) / 7; if (z <= 0) continue; const [u, v] = spot(m, n, i * 97), X = x + u * R0, Y = y + v * R0 * flat, r = 2.5 * k * (m === N - 1 ? 0.55 + (n % 1 || 1) * 0.45 : 1), e = ease(z); if (from && z < 1) spark(lerp(from[0] + u * R0 * 0.5, X, e), lerp(from[1], Y, e), r * lerp(0.7, 1, e), LAMP, a * 0.9); else spark(X, Y, r, c, a * (0.88 + 0.12 * Math.sin(now * 2 + m))); } };
  /** 远处看的低矮长帐篷：黑山羊毛，顶平缓下垂，两边斜到地，拉绳钉在地上。底边中间在 (x, y)，约 44 宽 14 高 */
  const lowTent = (x, y, k, lit = 0.5, a = 1) => fade(a, () => { const Q = (u, v) => [x + u * k, y - v * k], top = [Q(-22, 0), [...Q(-18, 5), ...Q(-13.6, 9.6)], [...Q(-6.5, 9.8), ...Q(0.5, 11.8)], [...Q(7.5, 9.8), ...Q(14.6, 9.6)], [...Q(19, 5), ...Q(23, 0)]]; shape(top); g.closePath(); fill('#241c26'); quad([Q(-15, 0), Q(-13, 6), Q(13, 6), Q(16, 0)], `rgba(240,180,104,${0.2 + 0.75 * lit})`); for (const u of [-5, 5]) seg(...Q(u, 0), ...Q(u, 7), '40,28,30', 1, 1.3 * k + 0.4); shape(top); ink('206,170,128', 0.95, 0.9); shape([Q(-18, 5), [...Q(-8, 5), ...Q(-1, 8.5)], [...Q(8, 5), ...Q(19, 5)]]); ink('206,170,128', 0.5, 0.7); for (const e of [-1, 1]) seg(...Q(e * 16 + 0.5, 7.5), ...Q(e * 26 + 0.5, -0.8), '206,170,128', 0.7, 0.7); });
  const levite = (x, y, r = 5, a = 1) => light(x, y, r, LEVI, a);
  const pebble = (x, y, r, c = '206,198,190') => { ell(x, y, r, r * 0.72); fill(dark(c, 0.7)); ink(c, 1, 0.9); ell(x - r * 0.25, y - r * 0.22, r * 0.36, r * 0.2); fill('rgba(255,250,236,0.45)'); };
  const moonAt = (x, y, r, lit, a = 1) => fade(a, () => { glow(x, y, r * (2.4 + 1.2 * lit), 0.16 + 0.26 * lit, '236,226,190'); at(x, y, lit < 0.3 ? 1.15 : 0.25, () => { if (lit < 1) { ell(0, 0, r, r); fill('rgba(46,58,98,0.7)'); } g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); const c = 1 - 2 * lit; g.ellipse(0, 0, Math.abs(c) * r, r, 0, Math.PI / 2, -Math.PI / 2, c > 0); g.closePath(); fill('#f1e6bf'); }); });
  /** 散开的一片人：f 几点里亮几点；skip(x, y) 空出来的地方 */
  const people = (y0, y1, n, { r = 3, a = 1, c = LAMP, skip, seed = 0 } = {}) => { for (let m = 0; m < n; m++) { const x = L + ((m * 0.618034 + seed * 0.013) % 1) * (R - L), v = RND[(m * 7 + seed) % 1400], y = lerp(y0, y1, v); if (skip?.(x, y)) continue; spark(x, y, r * (0.75 + v * 0.45), typeof c === 'function' ? c(m) : c, a); } };
  const land = (y = 120, d = 0.4, c = '#33293a') => { P.day(d); far(y - 10, 0.75); earth(y, c, SAND, 0.6); };
  /** 一排低平的帐篷：list [x, y, k] */
  const tents = (list, lit = 0.6, a = 1) => { for (const [x, y, k] of list) longTent(x, y, k, lit, a); };
  /** 从 (x, y) 飘向 (x1, y1) 的话：一颗颗小光点 */
  const words = (x, y, x1, y1, now, c = CORE, a = 1, n = 14, w = 16) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (now * 0.24 + RND[m + 710]) % 1; ell(lerp(x, x1, t), lerp(y, y1, t) + (RND[m + 740] - 0.5) * w * Math.sin(Math.PI * t) * 2, 2, 2); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  return { ...P, banner, dark, heap, land, levite, lowTent, moonAt, mountain, pebble, people, spark, spot, tents, words };
}

export const BEATS = [
  ['第二年的二月初一', 'open', 7.5], ['耶和华在会幕里对摩西说话', 'told', 7.5], ['一个人头一个人头地数', 'count', 8], ['每个支派出一个人来帮忙', 'help', 7.5],
  ['名字一个一个念出来', 'names1', 7], ['以萨迦支派的拿坦业', 'names2', 7.5], ['便雅悯支派的亚比但', 'names3', 7.5], ['是以色列各千人队的头', 'heads', 7],
  ['就把全会众召集起来', 'gather', 7.5], ['大家按宗族、按父家登记', 'kin', 7.5],
  ['流便支派四万六千五百人', 'tally1', 8], ['犹大支派七万四千六百人', 'tally2', 8], ['以法莲支派四万零五百人', 'tally3', 8], ['但支派六万二千七百人', 'tally4', 8],
  ['十二个首领和摩西、亚伦一起', 'pour', 7.5], ['总共有六十万三千五百五十人', 'total', 9],
  ['利未支派不在这个数目里', 'skip', 7.5], ['他们另有工作', 'charge', 7.5], ['帐幕要起行的时候', 'move', 8], ['不是利未人的人', 'rope', 7],
  ['各人在自己的大旗下', 'flags', 7.5], ['利未人守在帐幕四周', 'guard', 7.5], ['以色列人就照着做了', 'done', 7],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { dawn, ell, light, sky } = K, N = numProps(K), { banner, day, earth, fade, far, folk, frontView, glow, heap, land, levite, moonAt, moses, mountain, one, pebble, people, prints, quad, shrine, spark, spot, tents, view, words } = N;
  const aaron = (x, y, r = 6.6, now = 0) => one(x, y, AARON, r, 1, now);
  const CAMP = [[-300, 196, 0.62], [-190, 188, 0.56], [-90, 200, 0.62], [20, 186, 0.52], [330, 190, 0.54], [420, 202, 0.62], [530, 190, 0.56], [650, 200, 0.6], [-240, 226, 0.76], [-120, 234, 0.8], [0, 230, 0.74], [92, 246, 0.8], [316, 240, 0.78], [440, 236, 0.8], [560, 230, 0.76], [700, 236, 0.8]];
  /** 几面大旗一面面立起来，首领走到旗边 */
  const roll = (ids, xs, s, now) => { const m = ids.length; for (let n = 0; n < m; n++) { const q = ramp(s, 0.3 + n * (5.4 / m), 1.7 + n * (5.4 / m)), y = 226 + (n % 2) * 12; if (q <= 0) continue; const h = 128 * q; glow(xs[n] + 16, y - h * 0.6, 70, 0.22 * q, TRIBES[ids[n]].c); banner(xs[n], y, h, ids[n], now); light(lerp(xs[n] - 40, xs[n] - 20, q), lerp(150, y - 2, q), lerp(3, 7.6, q), TRIBES[ids[n]].c, 1); } };
  /** 三个支派走到旗下，一点光一千人 */
  const tally = (ids, spots, s, now, d, m) => { land(118, d); m && mountain(...m, now, { cloud: 0.7, fire: 0.1 }); if (m) earth(118, '#33293a', SAND, 0.6); tents(CAMP.map(([x, y, k]) => [x, y - 56, k * 0.7]), 0.6 - d * 0.5); ids.forEach((i, n) => { const [x, y] = spots[n], q = ramp(s, n * 2.15, 2.9 + n * 2.15); if (n * 2.15 > s) return; banner(x, y - 26, 62, i, now, cl((s - n * 2.15) * 2)); heap(x, y, i, q, { from: [x + (n - 1) * 40, 138], now, k: 0.98 }); }); moses(200, 262, 1.3); aaron(222, 263, 5, now); };

  return {
    open: ({ s, now }) => {
      // 傍晚到入夜：西奈山下的营地，会幕在中间；西边天上一线月牙
      const k = ramp(s, 0, 5.6); sky(0.4 + 0.6 * k); dawn(0.75 * (1 - k)); far(146, 0.6); mountain(306, 152, 210, 116, now, { cloud: 0.8, fire: 0.25 }); moonAt(84, 62, 15, 0.08, ramp(s, 1.6, 4)); earth(150, '#2c2539', SAND, 0.6); tents(CAMP, 0.15 + 0.8 * k); const V = view({ x: 178, y: 212, k: 4 }); glow(...V(15, 5, 5), 110, 0.45 * k, GOLD); shrine(V, now, { screen: 1 }); people(236, 268, 90, { r: 2.8, skip: (x) => Math.abs(x - 190) < 26 });
    },
    told: ({ s, now }) => {
      // 会幕里面：柜那边亮着，摩西从门口走进来听
      sky(1); dawn(0.1); far(108, 0.5); earth(116, '#241f34', SAND, 0.4); const V = view({ x: 204, y: 214, k: 10.4 }), q = ramp(s, 0.2, 3.6), b = ramp(s, 2.6, 5), [ax, ay] = V(5, 5, 3); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 0.35, table: 1, lamps: 7, incense: 1 }); glow(ax, ay, 60 + 60 * b, 0.4 + 0.45 * b, CORE); const [mx, my] = V(lerp(34, 18, q), 4, 0); words(ax + 14, ay, mx - 8, my - 10, now, CORE, b, 18, 20); moses(mx, my - 8, 1.8);
    },
    count: ({ s, now }) => {
      // 一个接一个从摩西和亚伦面前走过，走过一个，放下一颗小石子
      land(124, 0.55); tents(CAMP.map(([x, y, k]) => [x, y - 48, k * 0.75]), 0.3); const n0 = 15, step = 0.5; for (let n = 0; n < 60; n++) spark(-30 - RND[n] * 330, 190 + RND[n + 60] * 60, 3.4, LAMP); for (let n = 0; n < n0; n++) { const t = s - n * step, go = t / 2.6 - 0.2, gx = 292 + (n % 5) * 22 + RND[n] * 10, gy = 176 + Math.floor(n / 5) * 22 + RND[n + 20] * 8, wait = 150 - Math.max(0, n * step - s + 0.5) * 34, k = ease(cl(go)); const x = go <= 0 ? Math.min(150, wait) : lerp(150, gx, k), y = go <= 0 ? 206 + Math.sin(n * 2) * 5 : lerp(206, gy, k); if (x > -30) light(x, y, 5, go > 0.25 ? '255,232,186' : LAMP, 1); } const c = Math.min(n0, Math.max(0, Math.floor(s / step + 0.5))); ell(206, 254, 58, 8); K.fill('rgba(8,8,20,0.42)'); for (let n = 0; n < c; n++) { const row = n < 7 ? 0 : n < 12 ? 1 : 2, m = row ? (row > 1 ? n - 12 : n - 7) : n, len = [7, 5, 3][row]; const f = cl((s - (n - 0.5) * step) * 2.6); pebble(206 + (m - (len - 1) / 2) * 13 + (RND[n + 90] - 0.5) * 9, lerp(212, 254 - row * 6 + (RND[n + 70] - 0.5) * 5, f * f), 4.6 + RND[n + 50] * 3.4); } moses(200, 176, 1.8); aaron(232, 184, 7.4, now);
    },
    help: ({ s, now }) => {
      // 十二群人，每群走出一个，来到摩西和亚伦身边
      land(112, 0.42); glow(200, 212, 120, 0.3, GOLD); TRIBES.forEach((t, i) => { const u = (i + 0.5) / 12, a = Math.PI * (1.02 + u * 0.96), X = 200 + Math.cos(a) * 176, Y = 222 + Math.sin(a) * 92; for (let m = 0; m < 11; m++) { const [p, q] = spot(m, 11, i * 31); spark(X + p * 17, Y + q * 9, 2.6, t.c, 0.8); } const q = ramp(s, 0.4 + i * 0.32, 2.9 + i * 0.32), x1 = 200 + Math.cos(a) * 74, y1 = 230 + Math.sin(a) * 34; prints((v) => [lerp(X, x1, v), lerp(Y, y1, v)], q, t.c, 0.8, 0.16); light(lerp(X, x1, q), lerp(Y, y1, q), lerp(3, 6, q), t.c, 1); }); moses(192, 236, 1.9); aaron(222, 240, 7.4, now);
    },
    names1: ({ s, now }) => { land(140, 0.5); mountain(330, 142, 170, 104, now, { cloud: 0.8, fire: 0.1 }); earth(140, '#33293a', SAND, 0.6); people(150, 178, 90, { r: 2.4, a: 0.7 }); roll([0, 1, 3], [84, 190, 300], s, now); },
    names2: ({ s, now }) => { land(132, 0.62); people(142, 172, 90, { r: 2.4, a: 0.7, seed: 30 }); roll([4, 5, 6, 7], [58, 146, 236, 322], s, now); },
    names3: ({ s, now }) => { land(136, 0.32); mountain(60, 138, 170, 96, now, { cloud: 0.8, fire: 0.2 }); earth(136, '#2c2539', SAND, 0.6); people(146, 176, 90, { r: 2.4, a: 0.7, seed: 60 }); roll([8, 9, 10, 2, 11], [40, 116, 192, 268, 338], s, now); },
    heads: ({ s, now }) => {
      // 十二个首领站在前面，各人身后是一大队人，越来越远
      land(104, 0.4); const q = s / 6; for (let r = 13; r >= 1; r--) for (let i = 0; i < 12; i++) for (let m = 0; m < 2; m++) { const z = 0.9 ** r, u = i - 5.5 + (m - 0.5) * 0.44 + (RND[i * 13 + r * 5 + m] - 0.5) * 0.9; spark(200 + u * 33 * (0.45 + 0.55 * z) + (u * 14), 112 + 126 * z ** 1.7 + (RND[i * 17 + r * 7 + m + 300] - 0.5) * 11 * z, 3.2 * z ** 0.8, TRIBES[i].c, ramp(q * 15, r, r + 1.5)); } TRIBES.forEach((t, i) => light(200 + (i - 5.5) * 47 * 0.72, 240 + Math.abs(i - 5.5) * -1.6, 6.6, t.c, 1)); moses(192, 266, 1.4); aaron(214, 266, 5.4, now);
    },
    gather: ({ s, now }) => {
      // 人从四面八方的帐篷里出来，聚到会幕前面
      land(108, 0.6); tents([[-330, 150, 0.5], [-210, 142, 0.46], [-90, 150, 0.5], [10, 140, 0.44], [380, 142, 0.46], [470, 150, 0.5], [580, 142, 0.46], [690, 150, 0.5], [-20, 176, 0.62], [402, 178, 0.62]], 0.2); const V = frontView({ x: 212, y: 178, k: 8.6 }); shrine(V, now, { screen: 1 }); for (let n = 0; n < 190; n++) { const e = n % 2 ? 1 : -1, x0 = 200 + e * (190 + RND[n] * 330), y0 = 150 + RND[n + 200] * 110, x1 = 200 + (RND[n + 400] - 0.5) * 330, y1 = 206 + RND[n + 600] * 56, q = ramp(s, RND[n + 800] * 2.4, 3.6 + RND[n + 800] * 2.6); if (Math.abs(x1 - 205) < 40 && y1 < 226) continue; spark(lerp(x0, x1, q), lerp(y0, y1, q), 3.1, LAMP); } TRIBES.forEach((t, i) => light(128 + i * 13.4, 196 + Math.abs(i - 5.5) * 1.6, 4.2, t.c, 1)); moses(190, 218, 1.7); aaron(216, 220, 6.8, now);
    },
    kin: ({ s, now }) => {
      // 散着的人先聚成一家一家，每家围着一位年长的，再合成一族一族
      land(110, 0.36); const a = ramp(s, 0.3, 3), b = ramp(s, 3.8, 6.4), C = [[30, 150], [78, 190], [136, 222], [170, 236], [206, 194], [238, 150], [276, 168], [326, 210], [372, 166]], G = [[84, 186], [200, 194], [318, 190]]; C.forEach(([x, y], i) => { const [gx, gy] = G[Math.floor(i / 3)], X = lerp(x, lerp(gx, x, 0.5), b), Y = lerp(y, lerp(gy, y, 0.5), b); glow(X, Y, 44, 0.34 * a, GOLD); light(X, Y, 6, '255,232,186', 0.3 + 0.7 * a); for (let m = 0; m < 9; m++) { const t = m * 0.698 + RND[i * 9 + m] * 0.4, r = 17 + RND[i * 9 + m + 90] * 9; spark(lerp(30 + RND[i * 9 + m + 200] * 340, X + Math.cos(t) * r * 1.25, a), lerp(136 + RND[i * 9 + m + 300] * 120, Y + Math.sin(t) * r * 0.62, a), 3, LAMP); } }); people(130, 262, 60, { r: 2.6, a: 0.6, skip: (x) => x > -10 && x < 410 });
    },
    tally1: ({ s, now }) => tally([0, 1, 2], [[74, 192], [200, 214], [326, 192]], s, now, 0.6),
    tally2: ({ s, now }) => tally([3, 4, 5], [[86, 206], [214, 186], [326, 214]], s, now, 0.5, [330, 120, 160, 96]),
    tally3: ({ s, now }) => tally([6, 7, 8], [[78, 188], [196, 210], [312, 188]], s, now, 0.36),
    tally4: ({ s, now }) => tally([9, 10, 11], [[84, 212], [206, 188], [322, 210]], s, now, 0.2, [70, 120, 160, 96]),
    pour: ({ s, now }) => {
      // 十二个首领围着，各人把自己那一份小石子放到中间，堆成一大堆
      land(112, 0.4); ell(200, 236, 84, 15); K.fill('rgba(8,8,20,0.45)'); const M = 108, q = (s / 6.4) * (M + 6), P = (n) => { let m = n, r = 0; const W = [19, 17, 15, 12, 9, 6, 3]; while (r < 6 && m >= W[r]) m -= W[r++]; return [200 + (m - (W[r] - 1) / 2) * 9 + (RND[n] - 0.5) * 9 + (r % 2 ? 6 : -4), 240 - r * 5 + (RND[n + 120] - 0.5) * 5]; }, S = TRIBES.map((t, i) => { const a = Math.PI * (1.1 + (i / 11) * 0.8); return [200 + Math.cos(a) * 168, 236 + Math.sin(a) * 102]; }); for (let n = 0; n < 81; n++) { const i = (n * 5) % 12, f = cl(q * 0.76 - n, 0, 5) / 5; if (f <= 0) continue; const [x, y] = P(n); pebble(lerp(S[i][0], x, f), lerp(S[i][1], y, f) - Math.sin(f * Math.PI) * 26, 4.4 + RND[n + 240] * 3.4, ['176,164,158', '150,142,150', '196,176,152', '134,126,140'][n % 4]); } TRIBES.forEach((t, i) => light(...S[i], 6.4, t.c, 1)); moses(72, 252, 1.8); aaron(332, 252, 7.4, now);
    },
    total: ({ s, now }) => {
      // 十二支派全在眼前，一支派接一支派亮起来
      sky(1); dawn(0.16); far(84, 0.6); mountain(208, 90, 130, 64, now, { cloud: 0.8, fire: 0.25 }); earth(88, '#241f34', SAND, 0.5); const Q = [[60, 120], [148, 108], [240, 112], [336, 124], [38, 170], [136, 158], [222, 166], [318, 178], [92, 222], [190, 216], [276, 228], [366, 232]], O = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; O.forEach((i) => { const z = 0.52 + Q[i][1] * 0.0009; heap(...Q[i], i, ramp(s, i * 0.58, 1.7 + i * 0.58), { k: z, now }); }); moses(196, 262, 1.4); aaron(216, 263, 5.4, now);
    },
    skip: ({ s, now }) => {
      // 数到利未支派这里停住：前面的都亮了，淡紫的这一群没有数，会幕在他们后面
      land(112, 0.34); const V = frontView({ x: 330, y: 156, k: 6.6 }), q = s / 5; glow(326, 130, 90, 0.4 * ramp(s, 4, 6.4), GOLD); shrine(V, now, { screen: 1 }); const X = [-250, -190, -120, -60, 4, 62, 122, 176]; X.forEach((x, n) => { const i = n + 1, y = 186 + (n % 2) * 26, on = q * 8 > n + 0.4; for (let m = 0; m < 22; m++) { const [u, v] = spot(m, 22, i * 41); spark(x + u * 28, y + v * 14, 3, on ? TRIBES[i].c : LAMP, on ? 1 : 0.55); } }); for (let m = 0; m < 24; m++) { const [u, v] = spot(m, 24, 13); levite(302 + u * 42, 206 + v * 20, 4); } const k = Math.min(1, q); moses(lerp(-20, 222, k), 250 - Math.sin(k * Math.PI) * 4, 1.8); aaron(lerp(8, 246, k), 254, 7, now);
    },
    charge: ({ s, now }) => {
      // 利未人一个个走到帐幕四周，各守一处
      land(112, 0.36); const V = view({ x: 206, y: 206, k: 8.6 }), ring = [[-3, 2], [-3, 8], [4, 13.4], [11, 13.4], [18, 13.4], [25, 13.4], [33, 9], [34, 3], [28, -3], [21, -3.4], [14, -3], [7, -3.4], [0, -3]], W = (n) => { const q = ramp(s, 0.2 + n * 0.32, 2 + n * 0.32), [x, y] = V(...ring[n], 0); return [lerp(n < 6 ? -30 : 420, x, q), lerp(230, y, q)]; }; for (let n = 0; n < 6; n++) levite(...W(n), 4.6); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 1, table: 1, lamps: 7, incense: 1 }); for (let n = 6; n < 13; n++) levite(...W(n), 5.6); glow(...V(15, 5, 5), 150, 0.3 * ramp(s, 4, 7), GOLD);
    },
    move: ({ s, now }) => {
      // 左边的帐幕一层层拆下来，抬过去，在右边重新支起来
      land(112, 0.55); const A = view({ x: 84, y: 196, k: 4.4 }), B = view({ x: 312, y: 206, k: 4.7 }), d = 1 - cl(s / 3), u = cl((s - 4.4) / 2.8), sh = (V, k) => { if (k <= 0.01) return; const c = (a, b) => cl((k - a) / (b - a)), top = c(0.55, 1) * 4; shrine(V, now, { north: 20 * c(0, 0.25), west: 8 * c(0.1, 0.35), south: 20 * c(0.2, 0.5), bars: 2 * c(0.4, 0.55), linen: cl(top), goat: cl(top - 1), ram: cl(top - 2), hide: cl(top - 3), screen: k > 0.98 ? 1 : 0 }); }; for (const V of [A, B]) quad([V(-1, -1), V(31, -1), V(31, 11), V(-1, 11)], 'rgba(18,16,32,0.5)', SAND, 0.4, 1); sh(A, d); sh(B, u); for (let n = 0; n < 12; n++) { const t = cl((s - 1.2 - n * 0.24) / 2.8), x = lerp(50 + RND[n + 40] * 90, 256 + RND[n + 60] * 104, ease(t)), y = 224 + RND[n + 80] * 30 - Math.sin(t * Math.PI) * 8; if (t > 0 && t < 1) { const c = ['#a49d94', '#3a2f36', '#8c332c', '#b98a3a'][n % 4]; quad([[x - 15, y - 9], [x + 15, y - 11], [x + 15, y - 5], [x - 15, y - 3]], c, STRAW, 0.9, 1); } levite(x - 10, y + 2, 4.4); levite(x + 10, y + 1, 4.4); }
    },
    rope: ({ s, now }) => {
      // 帐幕前面一道绳子；一点光走近，到绳子前停住，退回去
      land(112, 0.26); const V = frontView({ x: 262, y: 194, k: 11 }); glow(...V(30, 5, 5), 110, 0.45, GOLD); shrine(V, now, { screen: 1 }); const X = (t) => 60 + t * 330, Y = (t) => 246 - t * 22 + Math.sin(t * Math.PI * 5) ** 2 * 5, w = ramp(s, 2, 3.4) * (1 - ramp(s, 5.4, 6.8)); K.path(Array.from({ length: 61 }, (_, n) => [X(n / 60), Y(n / 60) - 12])); K.ink('60,44,34', 1, 4.4); K.path(Array.from({ length: 61 }, (_, n) => [X(n / 60), Y(n / 60) - 12])); K.ink(w > 0.02 ? '246,190,130' : STRAW, 1, 2.4); for (let n = 0; n <= 5; n++) { const x = X(n / 5), y = 246 - (n / 5) * 22; K.seg(x, y + 6, x + 2, y - 18, WOOD, 1, 3.6); } if (w > 0) glow(200, 224, 70, 0.6 * w, '226,104,80'); [[176, 214], [214, 220], [330, 206], [360, 200]].forEach(([x, y]) => levite(x, y, 6)); const q = ramp(s, 0, 2.6) - ramp(s, 4, 6.8) * 0.75, x = lerp(-40, 192, q); prints((v) => [lerp(-40, 192, v), 262], ramp(s, 0, 2.6), LAMP, 1.1, 0.07); light(x, 256, 7.4, LAMP, lerp(1, 0.6, w));
    },
    flags: ({ s, now }) => {
      // 混在一起的人，各找各的颜色，走到自己的旗下
      land(110, 0.46); const F = [[4, 60, 176], [0, 168, 160], [9, 282, 168], [6, 116, 238], [11, 246, 236], [7, 352, 232]]; F.forEach(([i, x, y]) => banner(x, y, 70, i, now)); F.forEach(([i, x, y], n) => { for (let m = 0; m < 26; m++) { const [u, v] = spot(m, 26, n * 53), q = ramp(s, 0.2 + RND[n * 26 + m] * 2, 3 + RND[n * 26 + m] * 3); spark(lerp(20 + RND[n * 26 + m + 300] * 360, x + 8 + u * 38, q), lerp(140 + RND[n * 26 + m + 500] * 120, y + 6 + v * 14, q), 3, TRIBES[i].c); } });
    },
    guard: ({ s, now }) => {
      // 会幕亮着，利未人在四周围成一圈；百姓在外面，安安稳稳
      sky(1); dawn(0.18); far(96, 0.6); earth(104, '#28213a', SAND, 0.5); people(112, 268, 150, { r: 2.8, a: 0.75, skip: (x, y) => ((x - 200) / 176) ** 2 + ((y - 190) / 70) ** 2 < 1 }); const V = view({ x: 200, y: 200, k: 4.6 }); glow(...V(15, 5, 5), 150, 0.6, GOLD); const q = ramp(s, 0.2, 5.4), pts = Array.from({ length: 26 }, (_, n) => { const t = -Math.PI / 2 + (n / 26) * TAU, z = 1.7 - 0.7 * q; return [200 + Math.cos(t) * (130 + (n % 3) * 7) * z, 192 + Math.sin(t) * (46 + (n % 2) * 6) * z, t]; }); for (const [x, y, t] of pts) if (Math.sin(t) < 0) levite(x, y, 4.4); shrine(V, now, { screen: 1 }); for (const [x, y, t] of pts) if (Math.sin(t) >= 0) levite(x, y, 5.2);
    },
    done: ({ s, now }) => {
      // 旗一面面立在各处，帐篷里的灯一顶顶亮
      const k = ramp(s, 0, 5); sky(0.5 + 0.5 * k); dawn(0.6 * (1 - k)); far(120, 0.6); mountain(200, 126, 150, 84, now, { cloud: 0.8, fire: 0.3 }); earth(126, '#28213a', SAND, 0.5); const F = [[1, 36, 168], [4, 130, 162], [10, 236, 162], [6, 336, 168], [3, 70, 226], [9, 196, 222], [8, 318, 228], [0, -70, 200], [5, -170, 172], [7, 440, 206], [11, 540, 178], [2, -260, 210]]; F.forEach(([i, x, y], n) => { const q = ramp(s, 0.4 + n * 0.36, 1.6 + n * 0.36); if (q <= 0) return; banner(x, y, 52 * q, i, now); N.longTent(x + 44, y + 12, 0.56, q, q); N.longTent(x - 20, y + 20, 0.5, q, q); for (let m = 0; m < 6; m++) spark(x - 12 + m * 11, y + 26 + (m % 3) * 4, 2.7, TRIBES[i].c, 0.9); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
