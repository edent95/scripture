// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《民数记》第 10 章故事版的画面：两枝银号，云彩升上去，各营按次序起行，请何巴作眼睛，约柜走在前面。
// 摩西 金加一根杖，亚伦 橙，祭司 小一点的橙，以色列人 蓝白，利未人 淡紫，各支派照第 1 章的颜色，何巴 HOBAB 浅青（和叶忒罗一家）。上帝没有样子，只有云和光。
//
// ── 第 11–18 章共用的零件在这里 ──  从本文件 import { trekProps, HOBAB }；const Q = trekProps(K);  // 连同第 4 章的 loadProps(K)、第 2 章的 camp12(K) 全部
//   Q.trumpet(x, y, k, rot)  银号：直的长管，吹口在 (x, y)，往右伸出 100k；Q.tone(x, y, rot, now, { len, quick, a, k })  号声：quick 0 不断的长声，1 一截一截的短声
//   Q.mass(x, y, rx, ry, n, { c, r, a, q, from, seed, now, skip })  一群散开的光点；q 走到几成，from [x, y] 从哪里来；c 可以是 (m) => 颜色
//   Q.column(x, y, h, w, now, fire, a)  云柱；Q.crowdAt(n, x, y, rx, ry, seed)  一批散开的位置
//   Q.road(t, far)  起行的路（同第 2 章）；Q.loads(t, now, far)  抬帐幕的人；Q.trek(now, 组, q, far)  组里依次是支派号码的数组或 'tent' | 'holy'
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, RED, SAND, STRAW } from './exodus-1.js';
import { pillarProps } from './exodus-13.js';
import { warProps } from './exodus-17.js';
import { SILVER } from '../exodus-26.js';
import { LEVI, TRIBES } from '../numbers-1.js';
import { loadProps } from '../numbers-4.js';

export const HOBAB = '142,222,204';
const RND = (() => { const r = seeded(410); return Array.from({ length: 1600 }, () => r()); })();

export function trekProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, C = loadProps(K), { column } = pillarProps(K), { altar: stones, blade, spear } = warProps(K), { banner, glow, near, shape, spark, spot } = C;
  const trumpet = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); const S = () => { shape([[0, -1.6], [70, -3], [84, -4, 98, -11]]); g.lineTo(98, 11); g.quadraticCurveTo(84, 4, 70, 3); g.lineTo(0, 1.6); g.closePath(); }; S(); fill('#8794b4'); ink('246,250,255', 1, 1.3 / Math.max(0.6, k)); seg(4, -0.6, 78, -1.4, '255,255,255', 0.8, 0.9); for (const u of [22, 68]) { seg(u, -3.4, u, 3.4, '246,250,255', 1, 1.8); } ell(98, 0, 3.4, 11); fill('#37415e'); ink('250,252,255', 1, 1.3); ell(0, 0, 1.4, 3); fill('#dfe7f8'); });
  const tone = (x, y, rot, now, { len = 160, quick = 0, a = 1, k = 1, c = STRAW } = {}) => { if (a <= 0.01) return; at(x, y, rot, () => { for (let j = -2; j <= 2; j++) { const Y = (u) => j * 5.4 * k * (0.5 + 0.9 * u) + Math.sin(u * 9 - now * 2.6 + j * 0.7) * 1.8 * k, on = (u) => !quick || ((u * 5.2 - now * 0.9 + 100) % 1) < 0.46; for (let m = 0; m < 44; m++) { const u = m / 44, v = (m + 1.05) / 44; if (!on(u)) continue; seg(u * len, Y(u), v * len, Y(v), c, a * (1 - u * u) * (j ? 0.75 : 1), (j ? 1.3 : 2) * k); } } }); };
  /** 一点光旁边一根长矛 */
  const soldier = (x, y, c, r, tilt = 0.1, h = 26, a = 1) => { C.fade(a, () => spear(x + r * 1.5, y + r * 2, h, tilt, c === RED ? '214,140,100' : undefined)); light(x, y, r, c, a); };
  const crowdAt = (n, x, y, rx, ry, seed = 0) => Array.from({ length: n }, (_, m) => { const [u, v] = spot(m, n, seed); return [x + u * rx + (RND[(m * 3 + seed) % 1600] - 0.5) * rx * 0.12, y + v * ry]; });
  const mass = (x, y, rx, ry, n, { c = LAMP, r = 3, a = 1, q = 1, from, seed = 0, now = 0, skip } = {}) => { crowdAt(n, x, y, rx, ry, seed).forEach(([X, Y], m) => { const e = ease(cl(q * 1.5 - RND[(m + seed) % 1600] * 0.5)), px = from ? lerp(from[0] + (X - x) * 1.2, X, e) : X, py = from ? lerp(from[1] + (Y - y) * 0.8, Y, e) : Y; if (skip?.(px, py)) return; spark(px, py + Math.sin(now * 1.6 + m) * 0.5, r * (0.8 + RND[(m * 7 + seed) % 1600] * 0.4), typeof c === 'function' ? c(m) : c, a * (from ? cl(0.2 + e * 2) : 1)); }); };
  const road = (t, far = 108) => { const u = cl(t, -0.2, 1.08), z = lerp(1.5, 0.26, cl(u) ** 0.78), y = lerp(262, far, 1 - (1 - cl(u)) ** 1.7) + (u < 0 ? -u * 160 : 0); return [200 + Math.sin(u * 7 - 1.75) * 150 * z ** 1.1, y, z]; };
  const file = (i, t, now, far, len = 0.05) => { const n = Math.round(TRIBES[i].n * 0.5); for (let m = 0; m < n; m++) { const [x, y, z] = road(t - (m / n) * len, far); spark(x + (RND[m + i * 40] - 0.5) * 30 * z, y + (RND[m + i * 40 + 500] - 0.5) * 17 * z - Math.abs(Math.sin(now * 3 + m)) * 1.4 * z, 3 * z, TRIBES[i].c); } const [x, y, z] = road(t + 0.004, far); banner(x, y, 52 * z, i, now); };
  const walkers = (t, now, far, n = 16, len = 0.1) => { for (let m = 0; m < n; m++) { const [x, y, z] = road(t - m * (len / n), far); light(x + (RND[m] - 0.5) * 40 * z, y + (RND[m + 20] - 0.5) * 18 * z - Math.abs(Math.sin(now * 3 + m)) * z, 3.2 * z, LEVI, 1); } };
  const loads = (t, now, far) => { walkers(t, now, far, 18, 0.12); let [x, y, z] = road(t - 0.08, far); C.timber(x, y, 0.42 * z, 7); [x, y, z] = road(t - 0.01, far); C.cloths(x, y, 0.62 * z, 5); };
  const holy = (t, now, far) => { walkers(t, now, far, 16, 0.1); for (const [d, f] of [[0.08, C.altarPack], [0.045, C.tablePack], [0, C.arkPack]]) { const [x, y, z] = road(t - d, far); if (!d) glow(x, y - 8 * z, 62 * z, 0.55, GOLD); f(near({ x, y: y - 4 * z, k: (f === C.altarPack ? 6 : 14) * z }), now); } };
  const trek = (now, list, q, far = 100, gap = 0.17) => { const n = list.length - 1; list.forEach((o, j) => { const e = ease(cl(q)), t0 = 0.22 + (n - j) * gap, t = j === n ? lerp(-0.06, t0, e) : t0 - gap * (1 - e); if (t > 1.02) return; o === 'tent' ? loads(t, now, far) : o === 'holy' ? holy(t, now, far) : o.forEach((i, m) => file(i, t - m * 0.052, now, far, 0.042)); }); };
  return { ...C, blade, column, crowdAt, loads, mass, road, soldier, spear, stones, tone, trek, trumpet };
}

export const BEATS = [
  ['你要做两枝银号', 'hammer', 8], ['两枝一起吹', 'both', 7.5], ['来的就是首领们', 'one', 7.5], ['扎在东边的各营要起行', 'east', 7.5], ['第二次急促的号声', 'south', 7.5], ['但不要吹急促的号声', 'pair', 7],
  ['吹号的是', 'priests', 7], ['敌人欺压他们', 'war', 8], ['每月初一', 'feast', 7.5],
  ['从放法版的帐幕上面升上去了', 'lift', 8], ['一站一站往前走', 'paran', 8],
  ['最先动身的是犹大', 'judah', 7.5], ['帐幕拆了下来', 'down', 8], ['再下来是流便那一营', 'reuben', 7.5], ['哥辖人抬着圣物起行', 'kohath', 8], ['先走的人已经把帐幕立好了', 'ready', 7.5], ['然后是以法莲那一营', 'ephraim', 7.5], ['在各营的最后面收尾', 'dan', 8],
  ['摩西对何巴说', 'hobab', 7], ['我要回我自己的地方', 'home', 7], ['作我们的眼睛', 'eyes', 8], ['他们就拿那好处待他', 'fork', 7.5],
  ['约柜走在前面', 'ark', 8], ['有耶和华的云在他们上面', 'cloud', 7], ['愿你的仇敌四散', 'arise', 7.5], ['约柜一停下', 'rest', 8.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, seg, sky } = K, Q = trekProps(K), { altar, arkPack, banner, bearers, center, cloths, cloud, column, crowdAt, day, earth, fade, far, frontView, glow, ground, land, levites, longTent, mass, moonAt, moses, mountain, near, one, prints, quad, rock, shape, shrine, shrub, soldier, spark, sun, timber, tone, trek, tribe, trumpet, view, words } = Q;
  const priest = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now);
  const horn = (x, y, k, rot, now, o) => { trumpet(x, y, k, rot); if (o) tone(x + Math.cos(rot) * 104 * k, y + Math.sin(rot) * 104 * k, rot, now, { k: k * 1.5, ...o }); };
  /** 会幕门前：帐幕在左后，两枝（或一枝）号从右前方吹响 */
  const gate = (now, n, s) => { land(112, 0.45); shrine(frontView({ x: 96, y: 176, k: 8.4 }), now, { screen: 1 }); const u = ramp(s, 0, 1.2); [[352, 246, -2.62], [372, 222, -2.75]].slice(0, n).forEach(([x, y, r]) => { priest(x + 9, y + 3, 6.4, now); horn(x, y, 0.62, r, now, { len: 120, a: u }); }); };
  /** 高处看营地：out 东营、南营各走出去几成 */
  const leave = (now, e, w) => { land(80, 0.62); const V = ground({ x: 160, y: 178, k: 1 }), gone = (i) => (TRIBES[i].side === 'E' ? [e * 88, e * 20] : TRIBES[i].side === 'S' ? [w * 170, w * -14] : [0, 0]), T = (list) => list.forEach((i) => { const [a, b] = gone(i); if (a > 0) for (let m = 0; m < 14; m++) { const [x, y] = Q.V(V, Q.AT[i][0] + a * RND[m + i * 20], Q.AT[i][1] + b * RND[m + i * 20] + (RND[m + 300] - 0.5) * 30); ell(x, y, 2.6, 0.9); fill('rgba(222,190,140,0.4)'); } tribe(V.shift(a, b), i, now, { lit: 0.2, tents: 1 - (TRIBES[i].side === 'E' ? e : TRIBES[i].side === 'S' ? w : 0) }); }); T([10, 9, 11, 7, 4, 6, 3]); for (const sd of ['N', 'W', 'E']) levites(V, now, 1, sd); center(V, now, { fire: 0.5 }); levites(V, now, 1, 'S'); T([8, 5, 1, 0, 2]); const [x, y] = Q.V(V, 58, 0); for (const d of [-7, 7]) horn(x, y + d, 0.36, 0.08, now, { len: 60, quick: 1, k: 0.8 }); };
  const way = (d, now) => { land(102, d); for (let n = 0; n < 12; n++) shrub(L + ((n + RND[n]) / 12) * (R - L), 116 + RND[n + 40] * 26, 0.6); };

  return {
    hammer: ({ s, now }) => {
      // 一块银子放在石头上，一下一下锤长，锤成一根直管；旁边那枝已经好了
      land(118, 0.3); const q = ramp(s, -1, 5), len = lerp(26, 132, q); glow(200, 186, 170, 0.35, SILVER); shape([[58, 226], [70, 196, 104, 194], [300, 192], [340, 196, 350, 226]]); g.closePath(); fill('#4a465c'); ink('176,170,196', 1, 1.4); quad([[74, 210], [330, 207], [350, 226], [58, 226]], '#3a374a', '176,170,196', 0.7, 1);
      if (q < 0.97) { const h = lerp(15, 4, q), W = (e) => Array.from({ length: 9 }, (_, n) => [196 + e * lerp(-len, len, n / 8), 194 - e * h * (0.72 + 0.5 * RND[n + (e > 0 ? 0 : 20)] * (1 - q)) * (n % 8 ? 1 : 0.5)]); path([...W(1), ...W(-1)]); g.closePath(); fill('#8794b4'); ink('246,250,255', 1, 1.5); for (let n = 0; n < 9; n++) { const x = 196 - len + (n + 0.5) * (len * 2 / 9); seg(x - 3, 196 - h * 0.4, x + 3, 196 - h * 0.5, '255,255,255', 0.7, 1); } } fade(ramp(q, 0.9, 1), () => trumpet(62, 196, 2.64, 0)); fade(ramp(s, 5.2, 6.4), () => trumpet(96, 250, 2.2, 0.05));
      [[266, 1.6]].forEach(([x, o]) => { const w = q < 0.97 ? Math.abs(Math.sin(now * 3.4 + o)) : 1, z = ramp(s, 5.4, 7), X = lerp(lerp(196, x, 0.3 + 0.7 * q), o ? 352 : 60, z), y = lerp(184 - w * 26, o ? 172 : 150, z); ell(X, y, 9, 6.4); fill('#6a6480'); ink('206,198,220', 1, 1.2); light(X + (o ? 19 : -19), y - (o ? 11 : 4), o ? 7 : 5.6, LAMP, 1); if (w < 0.25) for (let n = 0; n < 5; n++) spark(X + (RND[n] - 0.5) * 34, 186 - RND[n + 9] * 16, 1.3, '255,255,255', 0.9); });
    },
    both: ({ s, now }) => { gate(now, 2, s); const k = ramp(s, 0.6, 6.6); mass(206, 208, 104, 40, 150, { q: k, from: [230, 300], now, r: 3.2 }); mass(60, 236, 110, 24, 70, { q: k, from: [-190, 280], now, r: 3.4, seed: 60 }); },
    one: ({ s, now }) => { gate(now, 1, s); for (const [x, y, k] of [[-190, 158, 0.7], [-110, 166, 0.72], [270, 146, 0.52], [350, 150, 0.6], [430, 158, 0.7], [520, 166, 0.76]]) longTent(x, y, k, 0.5); mass(440, 186, 130, 16, 60, { a: 0.4, now, r: 2.6 }); mass(-150, 200, 110, 18, 50, { a: 0.4, now, r: 2.8, seed: 40 }); crowdAt(12, 206, 212, 74, 30, 11).forEach(([x, y], m) => { const e = ramp(s, 0.6 + m * 0.22, 3.8 + m * 0.22); light(lerp(m % 2 ? 470 : -80, x, e), lerp(250, y, e), 6.4, TRIBES[m].c, 1); }); },
    east: ({ s, now }) => leave(now, ramp(s, 1, 7), 0),
    south: ({ s, now }) => leave(now, 1, ramp(s, 1, 7)),
    pair: ({ s, now }) => {
      // 上面一枝吹出一条不断的长声，人往这边聚；下面一枝吹出一截一截的短声，旗动身走了
      land(150, 0.25); const a = ramp(s, 0, 1), b = ramp(s, 1.8, 3); horn(20, 62, 1, 0, now, { len: 236, a }); horn(20, 214, 1, 0, now, { len: 236, quick: 1, a: b }); priest(8, 66, 7, now); priest(8, 218, 7, now); const k = ramp(s, 0.4, 4); mass(330, 112, 40, 14, 34, { q: k, from: [420, 112], now, r: 3 }); const x = lerp(250, 372, ramp(s, 2.6, 7)); [3, 4, 5].forEach((i, n) => { banner(x - n * 42, 262 - n * 3, 40, i, now); mass(x - n * 42 - 14, 266 - n * 3, 17, 6, 13, { c: TRIBES[i].c, r: 2.8, seed: n * 9 }); });
    },
    priests: ({ s, now }) => { land(116, 0.4); shrine(frontView({ x: 206, y: 178, k: 9.4 }), now, { screen: 1 }); priest(200, 212, 9, now); const u = ramp(s, 0.6, 3.6), v = ramp(s, 3.4, 5.4); [-1, 1].forEach((e) => { const rot = e > 0 ? lerp(0.02, -0.42, v) : Math.PI - lerp(0.02, -0.42, v), x = 200 + e * lerp(66, 62, v), y = lerp(254, 236, v); trumpet(x, y, 0.95, rot); if (v > 0.6) tone(x + Math.cos(rot) * 98, y + Math.sin(rot) * 98, rot, now, { len: 90, a: ramp(s, 5, 6) }); priest(lerp(200 + e * 26, 200 + e * 52, u), lerp(206, y + 4, u), 6.8, now); }); },
    war: ({ s, now }) => {
      // 敌人从右边压过来，号一响，上面的光落在他们身上，红的往后退
      land(126, 0.2, '#2f2737'); const q = ramp(s, 3, 7), f = lerp(236, 330, q); for (let m = 0; m < 34; m++) { const x = f + RND[m] * 200, y = 168 + RND[m + 60] * 86; soldier(x, y, RED, 4.2, -0.3 + RND[m + 90] * 0.2, 26); } for (let m = 0; m < 26; m++) { const x = 176 - RND[m + 120] * 190 + q * 30, y = 176 + RND[m + 160] * 78; soldier(x, y, LAMP, 4.2, 0.2, 26); } glow(130, 160, 200, 0.6 * q, GOLD); for (let m = 0; m < 26; m++) { const t = (now * 0.2 + RND[m + 200]) % 1; spark(-10 + RND[m + 230] * 230, -20 + t * 200, 1.8, CORE, q * Math.sin(t * Math.PI)); } [[40, 158, -0.16], [30, 132, -0.24]].forEach(([x, y, r]) => { priest(x - 10, y + 3, 6.2, now); horn(x, y, 0.8, r, now, { len: 150, quick: 1, a: ramp(s, 0.5, 1.5) }); });
    },
    feast: ({ s, now }) => { sky(1); far(118, 0.7); earth(118, '#2a2438', SAND, 0.5); moonAt(302, 44, 15, 0.07, ramp(s, 0, 2)); const V = view({ x: 200, y: 214, k: 13, ox: 0, oy: 0, ax: 0.94, ay: 0.1, bx: 0.3, by: 0.32 }); altar(V, 0, 0, now, { poles: 0, fire: 1 }); Q.smoke(200, 162, 150, 34, now, 0.7); const a = ramp(s, 1, 2.4); [[96, 176, 1], [304, 176, -1]].forEach(([x, y, e]) => { const r = e > 0 ? Math.PI + 0.34 : -0.34; priest(x + e * 9, y + 2, 6.8, now); horn(x, y, 0.72, r, now, { len: 80, a }); }); mass(200, 250, 230, 17, 100, { q: ramp(s, 0, 4), from: [200, 310], now, r: 3.4, c: (m) => (m % 3 ? LAMP : TRIBES[m % 12].c) }); },
    lift: ({ s, now }) => {
      // 云停在帐幕上，慢慢升起来；底下的人都抬起光来往上看，开始收帐棚
      const k = ramp(s, 1, 7); land(104, 0.62); const V = ground({ x: 214, y: 214, k: 2.5 }); center(V, now, { fire: 0.3 }); const [x, y] = Q.V(V, -18, 0, 12); glow(x, y - k * 88, 110, 0.4, CORE); cloud(x, y - 6 - k * 92, 62 + k * 14, 26, now, 0.5); for (let m = 0; m < 16; m++) { const t = (now * 0.3 + RND[m]) % 1; spark(x + (RND[m + 20] - 0.5) * 80, y - t * 70 * k, 1.6, CORE, k * 0.8 * (1 - t)); } mass(60, 256, 120, 15, 50, { now, r: 3.2 }); mass(330, 258, 130, 14, 54, { now, r: 3.2, seed: 77 });
    },
    paran: ({ s, now }) => {
      // 身后是西奈山，云在前面走，人跟着，一站一站，到右边停下来
      const k = ramp(s, 0, 6.6); land(126, 0.55); mountain(-10, 128, 130, 84, now, {}); earth(126, '#33293a', SAND, 0.6); const P = (t) => [lerp(20, 316, t), 232 - Math.sin(t * Math.PI) * 44 - t * 6]; prints(P, k, STRAW, 1.3, 0.03); [0.3, 0.62].forEach((t) => { if (k > t) { const [x, y] = P(t); Q.lowTent(x - 12, y - 14, 0.5, 0.2, 0.8); Q.lowTent(x + 16, y - 11, 0.44, 0.2, 0.8); } }); const [x, y] = P(k); mass(x, y, 40, 14, 60, { now, r: 3, c: (m) => (m % 2 ? LAMP : TRIBES[m % 12].c) }); cloud(x + 26 * (1 - k), 112 + 18 * ramp(s, 6, 7.6), 46, 18, now, 0.4); if (k > 0.95) for (const [a, b] of [[-46, -10], [-18, -22], [22, -20], [50, -8]]) Q.lowTent(x + a, y + b, 0.62 * ramp(s, 6.4, 7.4), 0.8, 1);
    },
    judah: ({ s, now }) => { way(0.7, now); sun(66, 52, 13, now); cloud(300, 66, 36, 14, now, 0.5); trek(now, [[3, 4, 5]], s / 6.6); },
    down: ({ s, now }) => {
      // 皮罩、布幔一层层揭下来，板子拆了，捆好抬走
      const q = (a, b) => 1 - ramp(s, a, b); land(108, 0.62); const V = view({ x: 176, y: 188, k: 6.6 }); fade(1 - ramp(s, 5.6, 7.4), () => shrine(V, now, { hide: q(0.2, 1.4), ram: q(0.8, 2), goat: q(1.4, 2.8), linen: q(2, 3.6), bars: 2 * q(3, 4.4), south: 20 * q(3.6, 6), north: 6 + 14 * q(4, 6.8), west: 8 })); const c = ramp(s, 1, 3.6), t = ramp(s, 4, 6.4); if (c > 0.05) cloths(92, 244, 0.95, Math.max(1, Math.round(c * 5))); if (t > 0.05) timber(286, 248, 0.86, Math.max(1, Math.round(t * 9))); crowdAt(18, 200, 238, 190, 18, 5).forEach(([x, y], m) => light(lerp(200, x, 0.4 + 0.6 * c), y - Math.abs(Math.sin(now * 2 + m)) * 2, 4.4, LEVI, 1));
    },
    reuben: ({ s, now }) => {
      // 从旁边看：一面面旗沿着山脊走过去，前面是抬帐幕的利未人
      day(0.62); far(150, 0.7); const Y = (x) => 214 + Math.sin(x * 0.012) * 9, k = s * 13; earth(212, '#33293a', SAND, 0.6); path([[L, 320], ...Array.from({ length: 80 }, (_, n) => [L + n * 16, Y(L + n * 16)]), [R, 320]]); g.closePath(); fill('#33293a'); ink(SAND, 0.7, 1.2); const X = (d) => 262 + k - d; for (const d of [0, 74]) { const x = X(d) + 40; d ? timber(x, Y(x) - 12, 0.46, 7) : cloths(x, Y(x) - 10, 0.62, 5); for (const e of [-28, -12, 14, 30]) light(x + e, Y(x + e) - 7 - Math.abs(Math.sin(now * 3 + e)) * 1.4, 4, LEVI, 1); } [0, 1, 2].forEach((i, n) => { const x = X(150 + n * 88); banner(x, Y(x) + 3, 92, i, now); crowdAt(26, x - 40, Y(x - 40) - 3, 46, 9, n * 31).forEach(([a, b], m) => spark(a, b - Math.abs(Math.sin(now * 3 + m)) * 1.8, 3.6, TRIBES[i].c)); });
    },
    kohath: ({ s, now }) => {
      // 近看：盖着蓝布的约柜、桌子、灯台、香坛，一样样由利未人抬着走
      land(120, 0.6); const k = s * 11; for (let n = 0; n < 12; n++) shrub(L + ((n + RND[n]) / 12) * (R - L), 134 + RND[n + 40] * 16, 0.8); [[210, 232, 25, arkPack, 2.6, 0.95, 0.35], [62, 218, 23, Q.tablePack, 2.1, 0.66, 0.9], [-66, 230, 24, Q.lampPack, 2.4, 0.56, 0.4], [-190, 222, 22, Q.incensePack, 1.6, 0.66, 1.1]].forEach(([x, y, z, f, l, d, h], n) => { const X = x + k, b = -Math.abs(Math.sin(now * 2.4 + n)) * 2, V = near({ x: X, y: y + b, k: z }); if (!n) glow(X, y - 24, 96, 0.55, GOLD); f(V, now); bearers(V, l, d, h); });
    },
    ready: ({ s, now }) => { land(112, 0.45); const k = ramp(s, 0.4, 6.4), V = view({ x: 268, y: 196, k: 7 }); glow(270, 150, 130, 0.3 + 0.3 * k, GOLD); shrine(V, now, { screen: 1 }); crowdAt(9, 330, 236, 66, 12, 4).forEach(([x, y]) => light(x, y, 4, LEVI, 1)); const x = lerp(-60, 156, k), y = lerp(252, 238, k), W = near({ x, y, k: 22 }); glow(x, y - 20, 80, 0.5, GOLD); arkPack(W, now); bearers(W, 2.6, 0.95, 0.35); prints((t) => [lerp(-160, x - 60, t), 262], 1, STRAW, 1.1, 0.07); },
    ephraim: ({ s, now }) => { way(0.45, now); trek(now, ['tent', [0, 1, 2], 'holy', [6, 7, 8]], s / 6.6, 100); },
    dan: ({ s, now }) => { way(0.3, now); glow(20, 104, 120, 0.4, '240,140,96'); trek(now, [[0, 1, 2], 'holy', [6, 7, 8], [9, 10, 11]], s / 7, 98, 0.18); },

    hobab: ({ s, now }) => {
      // 摩西对着何巴；前面那条路通到远处一片亮的地
      land(130, 0.45); const G = ramp(s, 0.6, 4); glow(356, 126, 130, 0.2 + 0.3 * G, GOLD); shape([[270, 132], [300, 104, 336, 108], [372, 92, 410, 108], [450, 100, 500, 132]]); g.closePath(); fill(`rgb(${Math.round(30 + 10 * G)},${Math.round(40 + 52 * G)},${Math.round(62 + 8 * G)})`); ink('132,206,154', 0.3 + 0.7 * G, 1.3); for (const [x, y, h] of [[312, 122, 22], [344, 120, 26], [382, 122, 23]]) K.palm(x, y, h, 0.3 + 0.7 * G); const P = (t) => [lerp(210, 356, t), 236 - t * 106]; prints(P, ramp(s, 1.4, 6), GOLD, 1, 0.05); for (const [x, y, k] of [[-170, 172, 0.8], [-80, 166, 0.76], [-4, 172, 0.7]]) longTent(x, y, k, 0.5); mass(-10, 216, 90, 22, 60, { now, r: 3 }); moses(136, 222, 1.9); const x = 236; one(x, 236, HOBAB, 8, 1, now); words(152, 214, x - 8, 230, now, CORE, 1); },
    home: ({ s, now }) => {
      // 何巴转身，脚印往左边山里自己的帐棚去
      land(124, 0.4); rock(-90, 156, 150, 64); rock(24, 150, 90, 40); for (const [x, y, k] of [[-40, 172, 0.7], [38, 178, 0.86]]) longTent(x, y, k, 0.9); glow(20, 172, 100, 0.4, HOBAB); one(4, 190, HOBAB, 4, 1, now); one(62, 192, HOBAB, 3.6, 1, now); moses(320, 226, 1.8); mass(400, 214, 60, 22, 40, { now, r: 3 }); const P = (t) => [lerp(270, 96, t), 234 - t * 34], k = ramp(s, 0.6, 6) * 0.62; prints(P, k, HOBAB, 1.4, 0.05); one(...P(k), HOBAB, 8, 1, now);
    },
    eyes: ({ s, now }) => {
      // 夜里的荒野，他走过的地方，一样样看清了：石头、灌木、一眼井、一片平地
      sky(1); far(116, 0.6); earth(116, '#1d1a2c', SAND, 0.35); const k = ramp(s, 0, 6.4), P = (t) => [lerp(-30, 296, t), 236 - Math.sin(t * 3.1) * 40], [x, y] = P(k), near1 = (X, d = 0) => cl((k * 330 - 30 - X + 50 - d) / 50); glow(x, y - 6, 120, 0.4, HOBAB); fade(0.12 + 0.88 * near1(40), () => { rock(40, 180, 84, 42, '#4a465c'); shrub(96, 186, 1.6); }); fade(0.08 + 0.92 * near1(160), () => { ell(172, 168, 26, 8); fill('#2b5a94'); ink(LAMP, 1, 1.3); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU; ell(172 + Math.cos(t) * 31, 168 + Math.sin(t) * 11, 7, 4.6); fill('#5a546c'); ink('206,198,220', 0.9, 1); } K.palm(134, 172, 48, 0.9); shrub(214, 172, 1.2); }); fade(0.06 + 0.94 * near1(270, 6), () => { ell(312, 200, 84, 22); fill('rgba(222,190,140,0.24)'); for (const [a, b, z] of [[268, 194, 0.55], [318, 188, 0.6], [362, 200, 0.62]]) longTent(a, b, z, 0.9); }); prints(P, k, HOBAB, 1.4, 0.045); one(x, y, HOBAB, 8, 1, now); [0, 1, 2, 3, 4, 5, 6, 7].forEach((m) => { const [a, b] = P(k - 0.14 - m * 0.022); light(a, b + (m % 3) * 7 - 5, m ? 3.6 : 7, m ? LAMP : GOLD, 1); });
    },
    fork: ({ s, now }) => {
      // 岔路口：左边回家，右边同走；右边的路铺满一样的金光，他停在中间
      land(120, 0.35); const k = ramp(s, 0.6, 6), A = (t) => [lerp(200, 30, t), 244 - t * 98], B = (t) => [lerp(200, 372, t), 244 - t * 98]; for (const [x, y, z] of [[0, 150, 0.5], [44, 146, 0.46]]) longTent(x, y, z, 0.7); glow(374, 140, 120, 0.5, GOLD); mass(350, 156, 56, 14, 46, { now, r: 2.8 }); moses(300, 196, 1.6); prints(A, 1, HOBAB, 1.1, 0.07); prints(B, 1, STRAW, 1.1, 0.07); for (let m = 0; m < 46; m++) { const t = RND[m], [x, y] = B(t); if (1 - t < k * 1.05) spark(x + (RND[m + 50] - 0.5) * 26 * (1.4 - t), y + (RND[m + 90] - 0.5) * 12, 2.4, GOLD, 0.95); } glow(206, 246, 60, 0.55 * ramp(s, 5, 7), GOLD); one(200, 246, HOBAB, 8.6, 1, now);
    },

    ark: ({ s, now }) => {
      // 山留在后面；盖着蓝布的约柜远远走在前头，后面才是长长的队伍
      land(116, 0.55); mountain(16, 118, 130, 92, now, {}); earth(116, '#33293a', SAND, 0.6); const k = ramp(s, 0, 7), x = lerp(200, 292, k), y = 214, V = near({ x, y, k: 21 }); glow(x, y - 18, 110, 0.6, GOLD); for (let m = 0; m < 20; m++) { const t = (now * 0.18 + RND[m]) % 1; spark(x + 50 + t * 110, y - 8 + (RND[m + 30] - 0.5) * 34, 1.8, GOLD, Math.sin(Math.PI * t)); } arkPack(V, now); bearers(V, 2.6, 0.95, 0.35); [3, 4, 0, 6, 9].forEach((i, n) => { const X = x - 150 - n * 50; banner(X, y + 12 + (n % 2) * 14, 48, i, now); mass(X - 8, y + 18 + (n % 2) * 14, 26, 8, 18, { c: TRIBES[i].c, r: 3, seed: n * 13 }); });
    },
    cloud: ({ s, now }) => { land(140, 0.82); sun(330, 34, 13, now); const k = ramp(s, 0, 6.4); cloud(lerp(20, 190, k), 88, 136, 32, now, 0.55, 1, 40); ell(lerp(20, 196, k), 226, 190, 26); fill('rgba(14,14,34,0.42)'); [3, 4, 5, 0, 1, 2, 6, 7, 8, 9].forEach((i, n) => { const x = lerp(20, 196, k) + 170 - n * 38, y = 222 + (n % 3) * 9; banner(x, y, 36, i, now); mass(x - 6, y + 5, 20, 7, 15, { c: TRIBES[i].c, r: 2.8, seed: n * 13 }); }); },
    arise: ({ s, now }) => {
      // 约柜起行，光往前冲开，红的四面散去
      land(114, 0.2, '#2a2436'); const k = ramp(s, 0.8, 6.4), x = lerp(84, 178, ramp(s, 0, 6)), y = 226; glow(x, y - 26, 110 + 170 * k, 0.4 + 0.4 * k, GOLD); for (let m = 0; m < 46; m++) { const a = lerp(-0.62, 0.62, RND[m]), z = 70 + RND[m + 60] * 70 + k * (60 + RND[m + 90] * 170), X = 210 + Math.cos(a) * z, Y = 200 + Math.sin(a) * z * lerp(0.7, 0.45, k); one(X, Math.max(124 + RND[m + 120] * 16, Y), RED, 4, 1 - k * 0.3, now); } for (let m = 0; m < 34; m++) { const t = (now * 0.4 + RND[m + 200]) % 1, a = (RND[m + 240] - 0.5) * 1.9; spark(x + 40 + Math.cos(a) * t * 200, y - 26 + Math.sin(a) * t * 90, 2, CORE, k * Math.sin(Math.PI * t)); } const V = near({ x, y, k: 25 }); arkPack(V, now); bearers(V, 2.6, 0.95, 0.35); moses(20, 240, 1.7);
    },
    rest: ({ s, now }) => {
      // 云落回帐幕上，一圈圈的灯从外面回来，整座营地亮满
      const k = ramp(s, 0, 7); sky(1); K.dawn(0.2); far(78, 0.7); earth(82, '#241f34', SAND, 0.5); const V = ground({ y: 182, k: 1.1 }), [x, y] = Q.V(V, -16, 0, 14); glow(x + 14, y, 140, 0.3 + 0.35 * k, GOLD); Q.whole(V, now, { come: ramp(s, 0.4, 5.6), flag: ramp(s, 0, 2), lit: 0.2 + 0.8 * k, fire: 0.8 }); cloud(x + 2, y - lerp(110, 6, k), 34, 13, now, 0.6, 0.92); for (let n = 0; n < 150; n++) { const t = RND[n] * TAU, r = 1.32 + RND[n + 200] * 0.55 + (1 - ramp(s, RND[n + 400] * 3, 4 + RND[n + 400] * 3)) * 1.6, [a, b] = Q.V(V, Math.cos(t) * 150 * r, Math.sin(t) * 122 * r); if (b > 90) spark(a, b, 1.9, LAMP, 0.9); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
