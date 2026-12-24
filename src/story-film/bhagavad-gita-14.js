// 《薄伽梵歌》第 14 章故事版的画面：三德是三根绳子。萨埵（清明）= 白，罗阇（躁动）= 橙，多摩（昏沉）= 灰紫；
// 被绑住的真我 = SELF 暖白小火，绳子怎么拉都不摇、不灭。身体 = 一座开着九个小窗的塔。阿周那 = 金，黑天 = 青蓝加一圈细环。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RAJAS, RED, RND, SATTVA, SELF, SILVER, TAMAS } from './bhagavad-gita-kit.js';
import { LEAF, common } from './bhagavad-gita-13.js';

export const BEATS = [
  { at: '我再讲一讲至高的知识', set: 'talk', dur: 5, p: { word: 1 } },
  { at: '伟大的梵是我的子宫', set: 'womb', dur: 7, p: { on: 1 } },
  { at: '这三种德都从原质', set: 'bind', dur: 6.5, p: { tie: 1 } },
  { at: '萨埵因为纯净', set: 'silk', dur: 6, p: { on: 1 } },
  { at: '罗阇的本性是激情', set: 'wheel', dur: 6, p: { on: 1 } },
  { at: '它从无知产生', set: 'fog', dur: 6.5, p: { on: 1 } },
  { at: '压倒另外两种', set: 'crests', dur: 6.5, p: { on: 1 } },
  { at: '所有门户', set: 'tower', dur: 5.5, p: { sat: 1 } },
  { at: '忙着开创事业', set: 'tower', dur: 6.5, p: { raj: 1 } },
  { at: '懒散、疏忽和迷惑', set: 'tower', dur: 6, p: { tam: 1 } },
  { at: '安住于萨埵的人往上走', set: 'tiers', dur: 7, p: { on: 1 } },
  { at: '善行的果报', set: 'fruit', dur: 6.5, p: { on: 1 } },
  { at: '再没有别的行动者', set: 'bind', dur: 7, p: { tie: 0, free: 1 } },
  { at: '超越了这三德的人有什么标志', set: 'talk', dur: 5, p: { ask: 1 } },
  { at: '他像旁观者那样坐着', set: 'bank', dur: 6.5, p: { on: 1 } },
  { at: '把土块、石头和黄金看得一样', set: 'scale', dur: 6.5, p: { on: 1 } },
  { at: '因为我是梵的根基', set: 'base', dur: 6.5, p: { on: 1 } },
];
const START = {
  talk: { word: 0, ask: 0 }, womb: { on: 0 }, bind: { tie: 0, free: 0 }, silk: { on: 0 }, wheel: { on: 0 }, fog: { on: 0 }, crests: { on: 0 }, tower: { sat: 0, raj: 0, tam: 0 },
  tiers: { on: 0 }, fruit: { on: 0 }, bank: { on: 0 }, scale: { on: 0 }, base: { on: 0 },
};
const THREE = [SATTVA, RAJAS, TAMAS];

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, path, ring, seg, sky } = K;
  const { hills, ground, arjuna, krishna, dots, flame, glow, plant, hut, tree, talk } = common(K);
  /** 一根拧成的绳子，沿着 P(0..1) 走，只画到 t */
  const rope = (P, c, t = 1, a = 1, w = 4) => { if (t <= 0.02) return; const pts = []; for (let n = 0; n <= 36; n++) pts.push(P((n / 36) * t)); path(pts); ink('14,20,40', a, w + 2.4); path(pts); ink(c, a, w); for (let n = 1; n < pts.length; n++) { const [x, y] = pts[n], [u, v] = pts[n - 1], d = Math.hypot(x - u, y - v) || 1, nx = -(y - v) / d, ny = (x - u) / d; seg(x + nx * w * 0.5 + (x - u) * 0.3, y + ny * w * 0.5 + (y - v) * 0.3, x - nx * w * 0.5 - (x - u) * 0.3, y - ny * w * 0.5 - (y - v) * 0.3, '14,20,40', 0.7 * a, 0.9); } };
  const bez = (a, b, c) => (t) => [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]];
  const WIN = [[0, -112], [-17, -88], [17, -88], [-24, -60], [0, -60], [24, -60], [-24, -28], [24, -28], [0, -20]];
  /** 身体：一座有九个门户的塔，底在 (x, y)。lit 门里透出多少光 */
  const tower = (x, y, k, { lit = 0, c = SELF, a = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; g.beginPath(); g.moveTo(-42, 0); g.lineTo(-40, -70); g.bezierCurveTo(-40, -112, -18, -128, 0, -148); g.bezierCurveTo(18, -128, 40, -112, 40, -70); g.lineTo(42, 0); g.closePath(); fill('#2a2c4c'); ink(GOLD, 1, 1.7); for (let r = 0; r < 17; r++) { const yy = -6 - r * 7.4, w = yy > -72 ? 39 : 39 * Math.sqrt(cl(1 - ((-yy - 70) / 76) ** 1.7)); seg(-w, yy, w, yy, PALE, 0.2, 0.6); for (let n = -3; n <= 3; n++) { const u = n * 12 + (r % 2) * 6; if (Math.abs(u) < w - 2) seg(u, yy, u, yy - 7, PALE, 0.16, 0.6); } } g.beginPath(); g.rect(-50, -3, 100, 7); fill('#3a2c44'); ink(GOLD, 1, 1.3);
    WIN.forEach(([u, v], n) => { const w = n === 8 ? 8 : 5.4, h = n === 8 ? 20 : 11; g.beginPath(); g.moveTo(u - w, v + h * 0.5); g.lineTo(u - w, v - h * 0.2); g.arc(u, v - h * 0.2, w, Math.PI, TAU); g.lineTo(u + w, v + h * 0.5); g.closePath(); fill('#070b18'); if (lit > 0.01) fill(`rgba(${c},${cl(lit)})`); ink(GOLD, 1, 1.1); }); g.globalAlpha = 1; });
  /** 一团团雾 */
  const mist = (y, k, now, half, c = TAMAS, seed = 0) => { if (k < 0.02) return; for (let n = 0; n < 26; n++) { const x = L + n * 50 + Math.sin(now * 0.25 + n * 1.3 + seed) * 12, r = 40 + RND[n + seed] * 22, yy = y + (RND[n + seed + 30] - 0.5) * 16; if (Math.abs(x - 200) > half + 70) continue; g.globalAlpha = k * 0.62; ell(x, yy, r, r * 0.36); fill('#1f1c34'); g.globalAlpha = 1; for (let m = 0; m < 3; m++) { ell(x, yy + m * 3, r * (1 - m * 0.22), r * 0.36 * (1 - m * 0.22), 0, Math.PI * 1.05, TAU * 0.98); ink(c, k * (0.75 - m * 0.2), 1); } } };
  const cluster = (x, y, r, n, f) => { for (let q = 0; q < n; q++) { const t = q * 2.4, d = Math.sqrt((q + 0.4) / n) * r; f(x + Math.cos(t) * d, y + Math.sin(t) * d * 0.72, q); } };

  return {
    talk({ s, now, p }) { talk({ s, now, word: p.word, ask: p.ask }); THREE.forEach((c, n) => rope((v) => [lerp(84, 316, v), 46 + n * 24 + Math.sin(v * 7 + n * 1.3 + now * 0.7) * 7], c, p.ask > 0.02 ? 1 : ramp(s, 0.8 + n * 0.7, 2.8 + n * 0.7), 1, 4.6)); // 他要讲的三根绳子
      if (p.ask > 0.02) { const t = ramp(s, 1.4, 4.4); dots(150, 212, 262, 12, t, GOLD, 34); if (t > 0.9) { arjuna(264, 10, (t - 0.9) * 8, 5); ring(264, 10, 12, GOLD, (t - 0.9) * 8, 1.1); } } }, // 怎样才能到绳子的那一边去
    womb({ s, now }) {
      sky(1); hills(226, L, R, 0.5); ground(238); const t = ramp(s, 0.3, 2.2), b = ramp(s, 2, 3.2), o = ramp(s, 3, 6.4);
      krishna(200, 6, 1, 9); glow(200, 6, 80, KRISHNA, 0.7); const sy = lerp(20, 150, t); dots(200, 22, 200, 88, t, KRISHNA, 0); // 胎种落进母胎，万物从那里出来
      glow(200, 150, 150, GOLD, 0.25 + 0.5 * b); g.beginPath(); g.moveTo(178, 84); g.bezierCurveTo(186, 98, 124, 106, 124, 158); g.bezierCurveTo(124, 206, 160, 226, 200, 226); g.bezierCurveTo(240, 226, 276, 206, 276, 158); g.bezierCurveTo(276, 106, 214, 98, 222, 84); fill('rgba(30,26,58,0.94)'); ink(GOLD, 1, 2); for (let n = 1; n < 6; n++) { ell(200, 160, 76 - n * 12, 60 - n * 9.5); ink(GOLD, 0.3 + 0.35 * b * (0.6 + 0.4 * Math.sin(now * 1.6 - n)), 0.9); }
      light(200, sy, 5, KRISHNA, 1); if (b > 0) for (let n = 0; n < 7; n++) { const a = (n / 7) * TAU + now * 0.2; light(200 + Math.cos(a) * 26 * b, 158 + Math.sin(a) * 20 * b, 3, [LAMP, GOLD, LEAF, RED, SILVER, RAJAS, KRISHNA][n], b); }
      for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, k = cl(o * 1.7 - RND[n] * 0.7), x = 200 + e * lerp(58, 92 + Math.floor(n / 2) * 27, k), y = lerp(170, 66 + RND[n + 60] * 134, k) - Math.sin(k * Math.PI) * 24; if (k > 0) light(x, y, 2.4 + RND[n + 9] * 1.8, [LAMP, GOLD, LEAF, RED, SILVER, RAJAS][n % 6], k); } if (o > 0.3) { const q = cl(o * 1.6 - 0.5); for (const x of [-120, 22, 378, 530]) tree(x, 240, 62 * q); for (const x of [-60, 62, 96, 306, 338, 440]) plant(x, 240, 32 * q, { now, head: GOLD }); }
    },
    bind({ s, now, p }) {
      const f = p.free; sky(0.8 + 0.2 * f); hills(212, L, R, 0.6); ground(224); if (f > 0.02) glow(200, 58, 190, SELF, 0.9 * f); tower(200, 226, 1.02, { a: 0.95 }); const y = lerp(166, 48, f);
      const u = f > 0.02 ? 1 : ramp(s, 0.4, 5); if (f < 0.5) { ell(200, 162, 22, 27); fill('rgba(10,14,30,0.9)'); ink(GOLD, 1, 1.4); }
      THREE.forEach((c, n) => { const drop = ramp(f, 0.05, 0.9), A = [[-430, 10], [830, -70], [-430, 280]][n], t = f > 0.02 ? 1 : cl(0.3 + u * 1.6 - n * 0.35); // 先一根根拉过来，再绕上去
        if (drop < 0.98) { const P = bez(A, [lerp(A[0], 200, 0.6), lerp([150, 130, 250][n], 260, drop) + Math.sin(now * 1.5 + n) * 4], [200 + [-1, 1, -1][n] * 40, lerp([136, 160, 184][n], 236, drop)]); rope(P, c, cl(t * 1.5), 1 - drop, 5); for (let q = 0; q < 2; q++) { const k = cl(t * 2.4 - 1.2 - q * 0.2); if (k > 0) rope((v) => { const a = (n === 1 ? 0 : Math.PI) + (n === 1 ? 1 : -1) * v * Math.PI; return [200 + Math.cos(a) * 42, lerp(136 + n * 24 + q * 7, 232, drop) + Math.abs(Math.sin(a)) * 9]; }, c, k, 1 - drop, 4.4); } }
        if (drop > 0.4) for (let q = 0; q < 4; q++) { ell([92, 312, 256][n], [246, 248, 262][n] - q * 5, 30 - q * 2, 8); g.globalAlpha = cl((drop - 0.4) * 1.6); fill('#141f3b'); g.globalAlpha = 1; ink(c, (drop - 0.4) * 1.6, 3.4); } });
      flame(200, y + 4, lerp(1.25, 2, f)); if (f > 0.1) for (let n = 0; n < 4; n++) ring(200, y, 28 + n * 16, SELF, f * (0.65 - n * 0.13), 1.1);
    },
    silk({ s, now, p }) {
      sky(1); hills(214, L, R, 0.6); ground(226); const t = ramp(s, 0.8, 4); glow(200, 104, 170, SATTVA, 0.75 * p.on); // 清清亮亮的一个球，却也用白绳拴着：一头是快乐，一头是知识
      ell(200, 108, 50, 50); fill('rgba(70,90,140,0.4)'); ink(SATTVA, 1, 1.8); for (let n = 1; n < 4; n++) { g.beginPath(); g.arc(200, 108, 50 - n * 7, 3.6, 4.6); ink(SATTVA, 0.8 - n * 0.18, 1.4); } for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(200 + Math.cos(a) * 58, 108 + Math.sin(a) * 58, 200 + Math.cos(a) * (n % 2 ? 66 : 76), 108 + Math.sin(a) * (n % 2 ? 66 : 76), SATTVA, 0.8 * p.on, 1.1); }
      plant(66, 226, 62, { now, head: GOLD, w: 2.1 }); plant(38, 226, 40, { now, head: '240,170,180', w: 1.6 }); plant(96, 226, 34, { now, head: SILVER, w: 1.5 }); // 花 = 快乐
      at(330, 212, 0, () => { for (let n = 4; n >= 0; n--) { g.beginPath(); g.rect(-38, -16 - n * 7, 76, 6); fill('#5a4a32'); ink(GOLD, 1, 1); for (let m = 0; m < 13; m++) seg(-33 + m * 5.4, -13 - n * 7, -30 + m * 5.4, -13 - n * 7, GOLD, 0.6, 0.9); } for (const e of [-1, 1]) seg(e * 16, -46, e * 16, -8, SATTVA, 1, 1.4); g.beginPath(); g.rect(-44, -9, 88, 6); fill('#3a2c44'); ink(GOLD, 1, 1.2); }); // 一叠写满字的贝叶 = 知识
      for (const P of [bez([166, 144], [120, 204], [76, 158]), bez([234, 144], [262, 206], [318, 166])]) { rope(P, SATTVA, t, 1, 3.6); for (let n = 0; n < 5; n++) { const q = (now * 0.16 + n / 5) % 1; if (q < t) { const [x, y] = P(q); light(x, y, 1.6, GOLD, 0.9); } } } if (t > 0.9) { ring(68, 162, 14, SATTVA, 1, 3); ell(330, 166, 40, 7); ink(SATTVA, 1, 3); }
      flame(200, 112, 2);
    },
    wheel({ s, now }) {
      sky(0.5); dawn(0.35); hills(198, L, R, 0.7); ground(230, '#2a1d26'); const t = now * 2.6, T = ramp(s, 0.4, 3.6); glow(200, 132, 170, RAJAS, 0.75);
      for (let n = 0; n < 40; n++) { const x = 820 - ((n * 61 + now * 210) % 1240), y = 238 + (n % 5) * 8; seg(x, y, x + 34, y, RAJAS, 0.7, 1.3); } for (let n = 0; n < 24; n++) { const q = (now * 0.8 + n / 24) % 1, x = 160 - q * 230, y = 226 - Math.sin(q * 3) * (20 + RND[n] * 50); light(x, y, 2.2 * (1 - q) + 0.5, RAJAS, 1 - q); }
      for (let r = 0; r < 3; r++) ring(200, 138, 90 - r * 4.5, r === 1 ? RAJAS : GOLD, 1, r === 1 ? 5 : 1.6); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + t; seg(200 + Math.cos(a) * 22, 138 + Math.sin(a) * 22, 200 + Math.cos(a) * 80, 138 + Math.sin(a) * 80, GOLD, 0.95, 2.6); const m = a + 0.26; seg(200 + Math.cos(m) * 74, 138 + Math.sin(m) * 74, 200 + Math.cos(m - 0.2) * 60, 138 + Math.sin(m - 0.2) * 60, RAJAS, 0.7, 1.2); } // 轮子一直转，真我被拴在轴上
      ell(200, 138, 24, 24); fill('#3a2430'); ink(GOLD, 1, 1.8); rope((v) => [lerp(220, 520, v), lerp(138, 150, v) + Math.sin(v * 9 - now * 6) * 4 * v], RAJAS, T, 1, 5); for (let q = 0; q < 2; q++) rope((v) => { const a = v * TAU; return [200 + Math.cos(a) * 22, 138 + Math.sin(a) * 22 + q * 2]; }, RAJAS, T, 1, 3); flame(200, 142, 1.3);
    },
    fog({ s, now, p, half }) {
      sky(0.45); hills(206, L, R, 0.5); ground(222, '#15142a'); const k = p.on, y = 150; glow(200, y, 90, SELF, 0.5 - 0.25 * k); for (const [x, w, h, d] of [[104, 34, 30, 0], [296, 38, 34, 1], [200, 30, 24, 2]]) { const yy = [232, 236, 254][d]; g.beginPath(); g.moveTo(x - w, yy); g.lineTo(x - w * 0.8, yy - h * 0.7); g.lineTo(x - w * 0.2, yy - h); g.lineTo(x + w * 0.7, yy - h * 0.8); g.lineTo(x + w, yy); g.closePath(); fill('#2c2a48'); ink(TAMAS, 1, 1.7); for (let n = 0; n < 6; n++) seg(x - w * 0.6 + n * w * 0.24, yy - 5, x - w * 0.4 + n * w * 0.2, yy - h * 0.6, TAMAS, 0.6, 0.8); rope(bez([200, y + 6], [lerp(200, x, 0.7), y + 4], [x, yy - h]), TAMAS, ramp(s, 0.2 + d * 0.4, 1.8 + d * 0.4), 1, 4.4); }
      flame(200, y, 1.9); for (let r = 0; r < 4; r++) mist(lerp(270, 196 - r * 22, ramp(s, 1 + r * 0.8, 3.2 + r * 0.8)), ramp(s, 0.8 + r * 0.8, 2.6 + r * 0.8) * 0.8, now, half, TAMAS, r * 37); // 雾一层层盖上来，火没灭，只是看不清
      glow(200, y - 4, 40, SELF, 0.95); flame(200, y, 1.7, 0.62);
    },
    crests({ s, now, half }) {
      sky(0.8); const a = Math.max(L, 200 - half - 10), b = Math.min(R, 200 + half + 10), sh = Math.sin(now * 0.25) * 10; // 三道浪轮流压过另外两道
      [[2, 330], [1, 200], [0, 70]].forEach(([i, cx], o) => { const t = ramp(s, 0.4 + (2 - o) * 1.3, 2 + (2 - o) * 1.3), pts = []; for (let x = a; x <= b; x += 6) { const h = Math.exp(-(((x - cx - sh) / 50) ** 2)); pts.push([x, 212 + i * 3 + Math.sin(x * 0.04 + now * 1.3 + i * 2) * 4 - h * 118 * t]); }
        path([...pts, [b, 600], [a, 600]]); g.closePath(); fill(['rgba(118,132,176,0.92)', 'rgba(122,66,38,0.94)', 'rgba(48,42,72,0.96)'][i]); for (let n = 0; n < 9; n++) { path(pts.map(([x, y]) => [x, y + n * (5 + n)])); ink(THREE[i], (n ? 0.5 - n * 0.045 : 1), n ? 0.8 : 2.4); } });
      [70, 200, 330].forEach((x, i) => { const t = ramp(s, 1.4 + i * 1.3, 2.4 + i * 1.3); glow(x + sh, 90, 60, THREE[i], 0.8 * t); for (let n = 0; n < 7; n++) { const u = Math.PI * (1.15 + n * 0.117); seg(x + sh + Math.cos(u) * 34, 118 + Math.sin(u) * 44, x + sh + Math.cos(u) * 44, 118 + Math.sin(u) * 58, THREE[i], t, 1.4); } });
    },
    tower({ s, now, p, half }) {
      const { sat, raj, tam } = p; sky(1 - 0.6 * tam); if (raj > 0.02) dawn(0.45 * raj); hills(206, L, R, 0.7); ground(218, raj > 0.5 ? '#2a1d26' : '#141b34'); const Y = 222;
      if (raj > 0.02) for (const [x, w, n] of [[-250, 50, 3], [-150, 44, 4], [-62, 48, 2], [46, 46, 4], [112, 30, 2], [292, 32, 3], [356, 46, 5], [470, 50, 3], [570, 46, 4], [680, 48, 2]]) { const f = cl(raj * 1.4 - RND[n + w] * 0.4), h = n * 22 * f; for (let r = 0; r * 22 < h; r++) { const hh = Math.min(22, h - r * 22); g.beginPath(); g.rect(x - w * 0.36, Y - r * 22 - hh, w * 0.72, hh); fill('#3a2a34'); ink(RAJAS, 0.9, 1); for (let q = 0; q < 4; q++) seg(x - w * 0.3 + q * w * 0.18, Y - r * 22 - 4, x - w * 0.3 + q * w * 0.18, Y - r * 22 - hh + 3, RAJAS, 0.4, 0.8); } for (const e of [-1, 1]) seg(x + e * w * 0.5, Y, x + e * w * 0.5, Y - h - 20 * f, GOLD, f, 1.4); for (let r = 0; r <= n; r++) seg(x - w * 0.56, Y - r * 22 * f - 8, x + w * 0.56, Y - r * 22 * f - 8, GOLD, 0.8 * f, 1.1); seg(x + w * 0.5, Y, x + w * 0.9, Y - h, GOLD, 0.8 * f, 1.2); } // 到处开工，没有一座盖完
      if (sat > 0.02) { glow(200, 140, 230, SATTVA, 0.8 * sat); for (let n = 0; n < 9; n++) { const [u, v] = WIN[n], a = n === 4 ? -1.2 : n === 8 ? Math.PI / 2 : Math.atan2(v + 66, u || 0.01), t = ramp(s, 0.4 + n * 0.25, 2 + n * 0.25) * sat, x = 200 + u * 1.12, y = Y + v * 1.12, l = 680 * t; for (const d of [-0.11, 0.11]) seg(x, y, x + Math.cos(a + d) * l, y + Math.sin(a + d) * l, SATTVA, 0.55 * t, 1); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a - 0.11) * l, y + Math.sin(a - 0.11) * l); g.lineTo(x + Math.cos(a + 0.11) * l, y + Math.sin(a + 0.11) * l); g.closePath(); fill(`rgba(${SATTVA},${0.2 * t})`); } }
      tower(200, Y, 1.12, { lit: Math.max(sat, raj * (0.55 + 0.35 * Math.sin(now * 7)), 0.07), c: raj > sat ? RAJAS : SELF });
      if (raj > 0.02) for (let n = 0; n < 46; n++) { const e = n % 2 ? 1 : -1, q = (now * (0.16 + RND[n] * 0.2) + RND[n + 50]) % 1, x = 200 + e * lerp(-330, 330, q), y = Y + 6 + (n % 5) * 8; light(x, y, 2.6, RAJAS, raj); seg(x - e * 5, y, x - e * 16, y, RAJAS, 0.6 * raj, 1.1); }
      if (tam > 0.02) { for (const [x, d] of [[92, 0], [120, 5], [306, 2], [286, 8], [-40, 3], [440, 5]]) { light(x, Y + 8 + d, 3, TAMAS, tam); ring(x, Y + 8 + d, 6, TAMAS, 0.6 * tam, 0.9); } for (let n = 0; n < 6; n++) { const u = 160 + n * 16; g.beginPath(); g.moveTo(u, 118 + Math.abs(n - 2.5) * 14); g.quadraticCurveTo(u + 6 + Math.sin(now + n) * 1.5, 160, u - 4, 184 + n * 3); ink(TAMAS, tam, 1.3); for (let m = 1; m < 4; m++) { ell(u + 3, 130 + m * 14, 3, 1.8, 0.5); fill(`rgba(${TAMAS},${0.8 * tam})`); } } mist(206, tam, now, half, TAMAS, 3); mist(168, 0.75 * tam, now * 0.8, half, TAMAS, 60); mist(226, tam, now, half, TAMAS, 110); }
    },
    tiers({ s, now, half }) {
      sky(1); glow(300, 34, 190, SATTVA, 0.6); // 上：清净的世界；中：忙碌的人间；下：看不清的地方
      for (let n = 0; n < 3; n++) { ell(300, 40, 62 + n * 20, 13 + n * 5); ink(SATTVA, 0.85 - n * 0.22, 1.3); } for (let n = 0; n < 9; n++) light(300 + Math.cos(n * 0.7) * 62, 40 + Math.sin(n * 0.7) * 13, 2.6, SATTVA, 0.95);
      hills(148, L, R, 0.7); ground(162, '#231f2e'); for (const [x, k] of [[262, 0.5], [312, 0.58], [364, 0.5], [470, 0.6], [-60, 0.6]]) hut(x, 170, k, 0.9); for (let n = 0; n < 16; n++) { const q = (now * 0.12 + RND[n]) % 1; light(lerp(232, 520, n % 2 ? q : 1 - q), 176 + (n % 3) * 4, 2.2, RAJAS, 0.9); }
      g.fillStyle = '#0a0a18'; g.fillRect(L, 192, R - L, 500); seg(L, 192, R, 192, PALE, 0.7, 1.2); for (let r = 0; r < 4; r++) for (let x = L; x < R; x += 36) if (Math.abs(x - 200) < half + 40) { g.beginPath(); g.arc(x + (r % 2) * 18, 212 + r * 17, 19, Math.PI * 1.1, Math.PI * 1.9); ink(TAMAS, 0.5 - r * 0.07, 0.9); } for (const x of [258, 306, 354]) { ell(x, 236, 17, 21); fill('#17152b'); ink(TAMAS, 1, 1.4); ell(x, 236, 9, 13); ink(TAMAS, 0.6, 0.9); }
      const away = ramp(s, 0.6, 3); tower(78, 172, 0.62, { a: 1 - 0.5 * away }); [[SATTVA, 300, 40], [RAJAS, 288, 164], [TAMAS, 306, 238]].forEach(([c, x, y], n) => { const t = ramp(s, 0.8 + n * 0.8, 3.6 + n * 0.9), P = bez([78, 128], [[150, 20], [180, 104], [130, 250]][n], [x, y]), pts = []; for (let q = 0; q <= 26; q++) pts.push(P((q / 26) * t)); path(pts); ink(c, 0.95, 2.6); const [u, v] = P(t); glow(u, v, 26, c, 0.9); flame(u, v, 1); });
    },
    fruit({ s }) {
      sky(0.85); hills(204, L, R, 0.7); ground(218, '#1c1b2c'); // 三棵一样的树，结三种果子
      [[70, SATTVA], [200, RAJAS], [330, TAMAS]].forEach(([x, c], i) => { const t = ramp(s, 0.4 + i * 1.1, 2.6 + i * 1.1); glow(x, 124, 80, c, (i === 2 ? 0.35 : 0.65) * t); const limb = (u, v, a, l, d) => { const x1 = u + Math.cos(a) * l, y1 = v + Math.sin(a) * l; seg(u, v, x1, y1, GOLD, 0.95, 5.4 - d * 1.4); if (d < 3) { limb(x1, y1, a - 0.55, l * 0.74, d + 1); limb(x1, y1, a + 0.52, l * 0.74, d + 1); } }; limb(x, 222, -Math.PI / 2, 42, 0); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x, 220); g.quadraticCurveTo(x + e * 10, 224, x + e * 20, 232); ink(GOLD, 0.8, 1.8); }
        cluster(x, 122, 46, 11, (u, v, q) => { const k = cl(t * 1.8 - q * 0.07), y = v + 9; if (k <= 0) return; seg(u, v - 2, u, y - 5, GOLD, 0.9 * k, 1); if (i === 0) { light(u, y, 6 * k, SATTVA, 0.95 * k); ell(u - 1.6, y - 1.8, 1.4, 1.4); fill('#fff'); } else if (i === 1) { for (let m = 0; m < 9; m++) { const a = (m / 9) * TAU; seg(u, y, u + Math.cos(a) * 10 * k, y + Math.sin(a) * 10 * k, RED, 1, 1.4); } ell(u, y, 5.4 * k, 5.4 * k); fill('#a8482e'); ink(RAJAS, 1, 1.4); } else { const w = 6 * k; g.beginPath(); g.moveTo(u, y - w); g.quadraticCurveTo(u + w * 1.2, y - w * 0.3, u + w * 0.5, y + w); g.quadraticCurveTo(u, y + w * 0.4, u - w * 0.6, y + w * 0.8); g.quadraticCurveTo(u - w, y - w * 0.2, u, y - w); fill('#221e36'); ink(TAMAS, 1, 1.5); seg(u - 1, y - w * 0.5, u + 1, y + w * 0.6, TAMAS, 0.8, 0.8); } }); });
    },
    bank({ now, p, half }) {
      sky(1); hills(140, L, R, 0.9); ground(154, '#1a2338'); tree(292, 172, 100); // 坐在岸上，看三种颜色的水流过去
      THREE.forEach((c, i) => { const y0 = 196 + i * 27, pts = [], a = Math.max(L, 200 - half - 14), b = Math.min(R, 200 + half + 14); for (let x = a; x <= b; x += 7) pts.push([x, y0 + Math.sin(x * 0.02 + i * 1.4) * 5 + Math.sin(x * 0.05 - now * 1.6 + i) * 1.6 + (1 - p.on) * 90]); path([...pts, [b, 600], [a, 600]]); g.closePath(); fill(['#5d6a96', '#7a4426', '#332c4e'][i]); for (let n = 0; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 6])); ink(c, n ? 0.55 - n * 0.1 : 1, n ? 0.9 : 1.8); }
        const big = 0.5 + 0.5 * Math.sin(now * 0.7 - i * 2.1); for (let n = 0; n < 26; n++) { const x = L + ((n * 48 + now * 46 + i * 17) % 1240), y = y0 + 10 + (n % 2) * 6 + Math.sin(x * 0.02 + i * 1.4) * 5 + (1 - p.on) * 90; if (Math.abs(x - 200) < half + 20) { seg(x, y, x + 17, y, c, 0.95, 1.6); if (n % 3 === 0) light(x + 8, y - 2, 1.8 + 1.6 * big, c, 0.9); } } });
      g.beginPath(); g.moveTo(132, 192); g.lineTo(140, 176); g.quadraticCurveTo(178, 168, 216, 176); g.lineTo(226, 194); g.closePath(); fill('#2c3a5c'); ink(PALE, 1, 1.5); for (let n = 0; n < 7; n++) seg(144 + n * 11, 178, 140 + n * 12, 190, PALE, 0.4, 0.8); glow(178, 158, 60, GOLD, 0.55); arjuna(178, 160, 1, 8.5); for (let n = 0; n < 3; n++) ring(178, 160, 17 + n * 9, GOLD, (0.75 - n * 0.2) * p.on, 1.1);
    },
    scale({ s, now }) {
      sky(0.9); hills(212, L, R, 0.7); ground(222); const cx = 200, cy = 66, t = 0.24 * (1 - ramp(s, 0.4, 3.6)) * Math.cos(s * 2.6), C = Math.cos(t) * 104, D = Math.sin(t) * 104; seg(cx, 214, cx, cy, PALE, 1, 5); seg(cx, 214, cx, cy, '34,48,79', 1, 2.6); path([[cx - 34, 226], [cx - 20, 214], [cx + 20, 214], [cx + 34, 226]]); g.closePath(); fill('#22304f'); ink(PALE, 1, 1.3); seg(cx - C, cy - D, cx + C, cy + D, GOLD, 1, 3); ell(cx, cy, 6, 6); fill('#22304f'); ink(GOLD, 1, 1.5);
      for (const e of [-1, 1]) { const x = cx + e * C, y = cy + e * D; for (const d of [-44, 44]) seg(x, y, x + d, y + 76, PALE, 0.8, 0.9); const Y = y + 76; if (e < 0) { g.beginPath(); g.moveTo(x - 36, Y + 2); g.bezierCurveTo(x - 40, Y - 16, x - 24, Y - 26, x - 14, Y - 20); g.bezierCurveTo(x - 2, Y - 22, x + 2, Y - 8, x - 1, Y + 2); g.closePath(); fill('#5a4030'); ink('200,150,110', 1, 1.4); for (let n = 0; n < 7; n++) { ell(x - 30 + n * 4.2, Y - 6 - (n % 3) * 5, 1.3, 1); fill('rgba(200,150,110,0.9)'); } path([[x + 4, Y + 2], [x + 6, Y - 16], [x + 18, Y - 23], [x + 32, Y - 14], [x + 36, Y + 2]]); g.closePath(); fill('#4a5470'); ink(SILVER, 1, 1.4); seg(x + 6, Y - 16, x + 20, Y - 9, SILVER, 0.6, 0.9); seg(x + 20, Y - 9, x + 32, Y - 14, SILVER, 0.6, 0.9); seg(x + 20, Y - 9, x + 19, Y + 1, SILVER, 0.6, 0.9); } // 左：土块和石头；右：黄金
        else { for (const [u, v] of [[-20, 0], [18, 0], [-1, -13]]) { path([[x + u - 18, Y + v + 1], [x + u - 13, Y + v - 11], [x + u + 13, Y + v - 11], [x + u + 18, Y + v + 1]]); g.closePath(); fill('#c9963a'); ink('255,232,170', 1, 1.4); seg(x + u - 10, Y + v - 8, x + u + 8, Y + v - 8, '255,240,200', 0.9, 1.2); } glow(x, Y - 10, 50, GOLD, 0.5); }
        g.beginPath(); g.moveTo(x - 50, Y); g.quadraticCurveTo(x, Y + 28, x + 50, Y); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.7); }
      const y = 196; for (const [e, c] of [[-1, GOLD], [1, RED]]) for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; g.beginPath(); g.arc(200 + e * lerp(210, 14, q), y, 26, e > 0 ? Math.PI * 0.72 : -Math.PI * 0.28, e > 0 ? Math.PI * 1.28 : Math.PI * 0.28); ink(c, 0.95 * Math.sin(Math.PI * q), 1.6); } arjuna(200, y, 1, 8); ring(200, y, 17, GOLD, 0.8, 1.1); // 称赞从左边来，骂声从右边来
    },
    base({ s, now, half }) {
      sky(1); const t = ramp(s, 0.3, 3), u = ramp(s, 2, 5); glow(200, 60, 260, SELF, 0.85 * u); // 底下的基石透出青蓝的光，上面的都立在它上面
      for (let r = 0; r < 6; r++) for (let n = -14; n < 16; n++) { const w = 58, x = 200 + n * w + (r % 2) * 29 - 29, y = 192 + r * 25; if (Math.abs(x + 29 - 200) > half + 60) continue; const a = cl(1.15 - Math.abs(x + 29 - 200) / 520) * t; g.beginPath(); g.rect(x, y, w, 25); fill('#141d3a'); if (a > 0) { g.globalAlpha = cl(a * (0.42 + 0.08 * Math.sin(now * 1.4 + n + r))); fill(`rgb(${KRISHNA})`); g.globalAlpha = 1; } ink(LAMP, 0.55 + 0.4 * a, 1.2); }
      for (let n = 0; n < 9; n++) { const w = 4 + n * 5.5, q = g.createLinearGradient(0, 232, 0, -120); q.addColorStop(0, `rgba(${KRISHNA},${0.1 * u})`); q.addColorStop(0.16, `rgba(${SELF},${0.13 * u})`); q.addColorStop(1, `rgba(${SELF},${0.05 * u})`); path([[200 - w * 0.4, 232], [200 + w * 0.4, 232], [200 + w * 2.4, -140], [200 - w * 2.4, -140]]); g.closePath(); g.fillStyle = q; g.fill(); } glow(200, 232, 190, KRISHNA, t); krishna(200, 232, t, 12); arjuna(110, 180, 1, 7); dots(116, 184, 188, 226, ramp(s, 1.4, 3.4), GOLD, -12); for (let n = 0; n < 3; n++) { ell(306, 188 - n * 4.4, 24 - n * 2, 6); fill('#141f3b'); ink(THREE[n], 1, 3); } // 三根绳子留在旁边
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
