// 《提摩太前书》第 3 章的画面：监督和执事该是什么样的人；真理的柱子和根基；一首讲基督的短诗。
// 光色照第 1 章：保罗 橙，提摩太 淡绿，众人 蓝白，监督与执事 稍大的暖白，女人 淡粉，耶稣与上帝给的 金光。
import { BRONZE, CLAY, DIM, FAIR, IRON, PINK, RED, WARM, pastor, rnd, scatter, step } from './1timothy-1.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const BEATS = [
  { at: '他渴慕的是一件好工作', set: 'work', dur: 7, p: {} },
  { at: '所以监督必须无可指摘', set: 'pair', dur: 7, p: {} },
  { at: '乐意接待客人', set: 'guests', dur: 7.5, p: {} },
  { at: '不好争斗', set: 'aside', dur: 7, p: {} },
  { at: '好好管理自己的家', set: 'home', dur: 8, p: {} },
  { at: '自高自大', set: 'proud', dur: 7.5, p: {} },
  { at: '落进魔鬼的圈套', set: 'snare', dur: 7.5, p: {} },
  { at: '不说两面话', set: 'both', dur: 7.5, p: {} },
  { at: '持守信（信靠）的奥秘', set: 'clear', dur: 7, p: {} },
  { at: '也要先受考验', set: 'test', dur: 8, p: {} },
  { at: '不说人坏话', set: 'women', dur: 7, p: {} },
  { at: '得到美好的地位', set: 'standing', dur: 7.5, p: {} },
  { at: '我盼望很快到你那里去', set: 'soon', dur: 7.5, p: {} },
  { at: '真理的柱子和根基', set: 'pillar', dur: 8, p: {} },
  { at: '他在肉身里显现', set: 'flesh', dur: 7.5, p: {} },
  { at: '被天使', set: 'angels', dur: 7.5, p: {} },
  { at: '在荣耀里被接上去', set: 'glory', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const LANDS = scatter(26, L, R, 206, 284, 57, 30);

const sets = (K0) => {
  const K = pastor(K0), { g, at, ell, fill, hills, ink, jar, palm, light, moon, path, ring, seg, sky, water, haze, ground, scene, fade, poly, box, bowl, cup, basket, loaf, lamp, table, people, glory, rays, rock, chain, cell, door, papyrus, letter, road, milestone, flow, voyage, tileHouse, house, arch, column, sack, coins, me, tim, hall, shelf, bench, chest, cloths, smoke, ephesus, staff, tree, pink, turn, arcF, trail, speak } = K;
  const elder = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.4 * a); light(x, y, r, WARM, a); };
  return {
    work({ s, now }) {
      const H = 220, k = ramp(s, 1, 4), W = ramp(s, 3.2, 5.4); scene(H, 0.9, 0.6); K.room(258, H + 6, 220, 140, { now, lit: W }); [[190, 206], [222, 212], [254, 204], [288, 212], [322, 206]].forEach(([x, y], n) => turn(x, y, 6, ramp(s, 3.8 + n * 0.3, 5 + n * 0.3), DIM));
      road((t) => [lerp(-120, 152, t), 252 - 24 * t], () => 11); const x = lerp(-6, 126, k); light(x, 226 + 10 * (1 - k) - step(now, k > 0 && k < 1), 8, LAMP, 1 - W); elder(x, 226 + 10 * (1 - k), 8.4, now, W); jar(150, H + 6, 26); flow(arcF(130, 210, 246, 116, 44), now, { n: 6, k: ramp(s, 3, 4.4), sp: 0.35, a: 1 });
    },
    pair({ s, now }) {
      const H = 224, k = ramp(s, 1, 4.6); hall(H); table(200, 190, 130, 34); lamp(204, 187, 1.5, now, 0.25 + 0.75 * k); cloths(66, H, 58, 4); shelf(330, 96, 80); jar(306, 95, 24); jar(338, 95, 20); bowl(164, 187, 11, '226,190,120'); bowl(246, 187, 11, '226,190,120'); haze(200, 170, 130, 0.5 * k); elder(lerp(30, 118, k), 208 - step(now, k > 0 && k < 1), 8.4, now); pink(lerp(370, 284, k), 208 - step(now + 1, k > 0 && k < 1), 8, now); 
    },
    guests({ s, now }) {
      const H = 222, o = ramp(s, 0.6, 2); scene(H, 0.7, 0.6); K.room(110, H, 200, 132, { now }); door(214, H, 40, 88, { open: o, glow: o }); haze(222, H + 14, 60, 0.45 * o, '244,176,96'); table(90, 192, 96, 28); for (const x of [62, 88, 112]) loaf(x, 189, 1); bowl(134, 189, 9, '190,80,90'); elder(164, 206, 7.4, now); staff(360, H + 34, 60, 0.1);
      [[0, 178, 214], [0.8, 142, 218], [1.6, 40, 212]].forEach(([d, X, Y], n) => { const q = ramp(s, 1.2 + d, 5.4 + d * 0.7), x = q < 0.5 ? lerp(392 + n * 26, 216, q * 2) : lerp(216, X, q * 2 - 1), y = q < 0.5 ? lerp(258, 216, q * 2) : lerp(216, Y, q * 2 - 1); turn(x, y - step(now + n, q > 0 && q < 1), 6.2, ramp(q, 0.4, 0.7)); }); sack(376, H + 34, 0.7);
    },
    aside({ s, now }) {
      const H = 226, q = (n) => ramp(s, 0.6 + n * 1.1, 2.2 + n * 1.1); hall(H); lamp(200, 91, 0.95, now); shelf(196, 92, 76); table(200, 194, 190, 32); haze(200, 180, 110, 0.5);
      at(lerp(150, 44, q(0)), lerp(191, H, q(0)) - Math.sin(q(0) * 3.14) * 20, 0, () => jar(0, 0, 46)); at(lerp(150, 62, q(0)), lerp(191, H, q(0)) - Math.sin(q(0) * 3.14) * 20, 0, () => { cup(26, 0, 20); });
      at(lerp(206, 116, q(1)), lerp(186, H + 26, q(1)), lerp(-0.1, 0.12, q(1)), () => { poly([[-36, -2], [20, -6], [36, -5], [36, 5], [20, 6], [-36, 2.4]], '#5a4030', CLAY, 1, 1.4); for (const x of [16, 24]) seg(x, -5, x + 2, 5, CLAY, 0.6, 1); }); at(lerp(252, 344, q(2)), lerp(191, H + 14, q(2)), 0, () => sack(0, 0, 0.9)); coins(lerp(276, 366, q(2)), lerp(189, H + 12, q(2)), 4); loaf(200, 191, 1.4 * ramp(s, 3.6, 4.6)); elder(200, 212, 8.4, now); people([[156, 216, 1], [244, 216, 2]], now, 1, 6);
    },
    home({ s, now }) {
      const H = 220, k = ramp(s, 3.4, 5.6), B = ramp(s, 5, 7); scene(H, 0.9, 0.5); K.room(84, H, 128, 96, { now, lit: 1 }); elder(60, 204, 7, now); pink(82, 206, 6.4, now); [[104, 208], [120, 208], [134, 209]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 0.5, 2 + n * 0.5); light(lerp([160, 28, 178][n], x, q), lerp([252, 262, 246][n], y, q) - step(now + n, q > 0 && q < 1), 4.4, WARM, 1); });
      K.room(296, H, 180, 148, { now, lit: 0.12 + 0.88 * B, hang: true }); [[232, 204], [256, 210], [282, 202], [308, 210], [334, 204], [360, 210]].forEach(([x, y], n) => turn(x, y, 5.6, ramp(s, 5.2 + n * 0.25, 6.2 + n * 0.25), DIM)); if (k > 0 && k < 1) { const [x, y] = arcF(84, 138, 296, 104, 52)(k); lamp(x, y, 0.9, now); } trail(arcF(84, 138, 296, 104, 52), k, 0.3);
    },
    proud({ s, now }) {
      const H = 232, up = ramp(s, 0.2, 3.4), f = ramp(s, 4.2, 6.6); scene(H, 0.7, 0.6); smoke(300, 270, 60, now, 0.9, '96,26,36'); poly([[240, H], [262, H + 16], [272, 300], [350, 300], [356, H + 14], [378, H]], '#05070f', RED, 0.7, 1.3); haze(312, 268, 70, 0.4 + 0.3 * f, RED);
      { const P = [[52, H]]; for (let n = 0; n < 7; n++) P.push([52 + n * 21, H - (n + 1) * 21], [73 + n * 21, H - (n + 1) * 21]); P.push([212, H - 147], [212, H]); poly(P, '#22305a', LAMP, 0.95, 1.4); g.beginPath(); for (let m = 1; m < 14; m++) { const y = H - m * 10.5, x0 = 52 + Math.floor((m * 10.5) / 21) * 21; g.moveTo(x0, y); g.lineTo(212, y); for (let x = x0 + 8 + (m % 2) * 11; x < 210; x += 22) { g.moveTo(x, y); g.lineTo(x, y + 10.5); } } ink(LAMP, 0.22, 0.8); } for (let n = 0; n < 7; n++) { seg(54 + n * 21, H - (n + 1) * 21 + 5, 71 + n * 21, H - (n + 1) * 21 + 5, LAMP, 0.3, 0.8); }
      people([[14, 246, 1], [38, 258, 2], [70, 252, 3], [106, 262, 4]], now, 1, 5.6); const i = up * 6.98, m = Math.min(6, Math.floor(i)), x0 = 62 + i * 21, y0 = H - 12 - (m + 1) * 21, r = lerp(5, 14, up); const x = lerp(x0, 312, f), y = lerp(y0, 270, f * f) - Math.sin(f * 3.14) * 26; ring(x, y, r + 5 + Math.sin(now * 5) * 2, WARM, 0.7 * up * (1 - f), 1.4); light(x, y, lerp(r, 5, f), LAMP, 1 - f); light(x, y, lerp(r, 6, f), RED, f);
    },
    snare({ s, now }) {
      const H = 206; scene(H, 0.9, 0.7); for (const [x, w, h] of [[-90, 90, 60], [20, 78, 52], [108, 70, 58], [318, 72, 54], [402, 80, 62], [500, 84, 58]]) tileHouse(x, H, w, h, 0.9); const f = (t) => [lerp(-60, 460, t), 244 + Math.sin(t * 6.3) * 3]; road((t) => [lerp(-440, 840, t), 244 + Math.sin(t * 9) * 3], () => 20, { n: 60 }); 
      { const Q = (u, v) => [lerp(lerp(168, 252, u), lerp(180, 262, u), v), lerp(246, 272, v) + Math.sin(u * Math.PI) * 5 + Math.sin(v * 3) * 2]; for (let n = -5; n < 11; n++) for (const e of [0, 1]) { const P = []; for (let m = 0; m <= 10; m++) { const v = m / 10, u = (n + v * 5) / 10, w = e ? 1 - u : u; if (w >= 0 && w <= 1) P.push(Q(w, v)); } if (P.length > 1) { path(P); ink(CLAY, 0.9, 1.1); } } path([...[0, 0.25, 0.5, 0.75, 1].map((u) => Q(u, 0)), ...[1, 0.75, 0.5, 0.25, 0].map((u) => Q(u, 1)), Q(0, 0)]); ink(CLAY, 1, 2.2); g.beginPath(); g.moveTo(...Q(1, 0)); g.bezierCurveTo(284, 236, 296, 262, 318, 252); ink(CLAY, 1, 2); for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const [a, b] = Q(u, v); seg(a, b + 5, a, b - 5, '150,104,72', 1, 3); } }
      haze(212, 258, 50, 0.45, RED);
      const x = lerp(-10, 330, cl(s / 7)), d = Math.exp(-(((x - 212) / 46) ** 2)); elder(x, 236 - d * 24 - step(now, s < 7), 7.6, now); [[34, 214, 0.2], [122, 212, 2], [304, 212, 5], [270, 214, 4]].forEach(([a, b, t], n) => { light(a, b, 5.6, LAMP, 1); speak(a, b, now + n, ramp(s, t, t + 1), WARM, a < x ? 0.4 : Math.PI - 0.4, 26); }); staff(x + 13, 246 - d * 24, 34, 0.08);
    },
    both({ s, now }) {
      const H = 222; hall(H, { warm: 0.9 }); door(44, H, 52, 108, { open: 1, glow: 0.7 }); door(356, H, 52, 108, { open: 1, glow: 0.7 }); people([[70, 214, 1], [92, 224, 2]], now, 1, 6); people([[330, 214, 3], [308, 224, 4]], now, 1, 6); table(200, 176, 104, 46); const k = ramp(s, 3.4, 5); jar(174, 173, 36); at(214, 173, 0, () => cup(0, 0, 17)); fade(1 - k, () => coins(238, 171, 5)); if (k > 0.02) { coins(lerp(238, 252, k), lerp(171, H + 40, k * k), 5); }
      const a = ramp(s, 0.4, 1.2) * (1 - ramp(s, 2.4, 3)), b = ramp(s, 2.6, 3.4) * (s < 100 ? 1 : 0); speak(192, 214, now, Math.max(a, ramp(s, 4.6, 5.4)), WARM, Math.PI, 58); speak(208, 214, now, b, WARM, 0, 58); elder(200, 214, 8.6, now);
    },
    clear({ s, now }) {
      const H = 226, k = ramp(s, 1, 4); hall(H, { warm: 0.5 }); table(200, 196, 170, 30); haze(200, 150, 160 * k, 0.8 * k); // 一碗清水，光在水底
      const X = 200, Y = 192, w = 84; g.beginPath(); g.moveTo(X - w, Y - 38); g.bezierCurveTo(X - w * 0.94, Y - 10, X - w * 0.6, Y, X - w * 0.42, Y); g.lineTo(X + w * 0.42, Y); g.bezierCurveTo(X + w * 0.6, Y, X + w * 0.94, Y - 10, X + w, Y - 38); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.6); for (const o of [0.35, 0.5]) { g.beginPath(); g.ellipse(X, Y - 40 + 40 * o, w * (1.02 - o * 0.36), 22 * (1 - o * 0.4), 0, 0.25, Math.PI - 0.25); ink(CLAY, 0.45, 1); } ell(X, Y - 38, w, 27); fill('#6b4a38'); ink(CLAY, 1, 1.6); ell(X, Y - 37, w - 7, 22); fill('#24508a'); ink(FAIR, 0.9, 1.2); light(X, Y - 36, 9.6, GOLD, 0.12 + 0.88 * k); if (k > 0.3) for (let n = 0; n < 3; n++) { const t = (now * 0.15 + n / 3) % 1; ell(X, Y - 37, 16 + (w - 26) * t, 5 + 15 * t); ink('255,236,190', 0.8 * (1 - t) * k, 1.2); }
      const c = ramp(s, 0.2, 2.8); at(lerp(200, 318, c), lerp(Y - 42, H + 20, c) - Math.sin(c * 3.14) * 36, 0.16 * Math.sin(c * 3.14), () => { ell(0, 0, 80, 24); fill('#5a4030'); ink(CLAY, 1, 1.5); ell(0, -3, 12, 4); fill('#6b4a34'); ink(CLAY, 1, 1.2); }); elder(76, 212, 8.4, now);
    },
    test({ s, now }) {
      const H = 218, o = ramp(s, 5.4, 6.8); scene(H, 0.9, 0.6); poly([[L, H], [L, H + 60], [150, H + 60], [150, H]], '#111a33', null); K.room(328, H, 150, 112, { now, lit: 1 }); table(332, 200, 60, 16); loaf(322, 198, 0.9); loaf(340, 198, 0.9); door(248, H, 34, 74, { open: o, glow: 0.3 + 0.7 * o }); const G = (t) => [lerp(-10, 232, t), 236 + Math.sin(t * 9) * 4]; road(G, () => 11);
      // 一样一样背过去：石头、水罐、粮袋
      const n = Math.min(2, Math.floor(s / 1.8)), t = s < 5.4 ? (s % 1.8) / 1.8 : 1, [x, y] = s < 5.4 ? G(0.06 + 0.72 * ease(t)) : [lerp(178, 290, ramp(s, 5.8, 7.6)), lerp(236, 206, ramp(s, 5.8, 7.6))]; const items = [(a) => poly([[a - 17, 214], [a - 19, 200], [a - 9, 188], [a + 10, 190], [a + 18, 202], [a + 16, 214]], '#34406a', PALE, 1, 1.5), (a) => jar(a, 214, 32), (a) => sack(a, 214, 0.9)]; for (let m = 0; m < 3; m++) if (m < n || s >= 5.4) items[m](158 + m * 27 - 4); if (s < 5.4) at(0, y - 6 - 214 + 6, 0, () => items[n](x + 21)); light(x, y - 8 - step(now, s < 7.6), 7.6, LAMP, 1 - o); elder(x, y - 8, 7.8, now, o); people([[318, 208, 1], [352, 210, 2], [376, 206, 3]], now, 1, 5.4, WARM);
    },
    women({ s, now }) {
      const H = 224; hall(H); shelf(300, 92, 150); for (let n = 0; n < 5; n++) jar(242 + n * 29, 91, 24 - (n % 2) * 4); shelf(300, 142, 150); const k = (n) => ramp(s, 0.8 + n * 1.2, 2 + n * 1.2); [[250, 0], [290, 1], [334, 2]].forEach(([x, n]) => { const q = k(n); if (q > 0) at(lerp(150, x, q), lerp(200, 141, q) - Math.sin(q * 3.14) * 14, 0, () => { n === 0 ? cloths(0, 0, 32, 2) : n === 1 ? (loaf(-8, 0, 1), loaf(9, 0, 1)) : bowl(0, 0, 13, '226,190,120'); }); });
      lamp(66, 118, 1, now); shelf(62, 119, 70); pink(lerp(120, 262, ramp(s, 0.8, 4.6)), 212 - step(now, s > 0.8 && s < 4.6), 8, now); pink(74, 208, 7, now); pink(104, 216, 7, now); 
    },
    standing({ s, now }) {
      const H = 226, q = ramp(s, 0.4, 2.4), z = ramp(s, 3.2, 5.2); scene(H, 0.95, 0.7); K.stoa(200, H - 4, 300, 128, 7, 0.8); [[230, 0], [178, 1]].forEach(([w, n]) => { const u = ramp(s, 0.3 + n * 0.9, 1.6 + n * 0.9); fade(u, () => { const y = H + 18 - (n + 1) * 17 - (1 - u) * 12; box(200 - w / 2, y, w, 17, '#25345e', n ? GOLD : LAMP, 0.95, 1.4); for (let m = 1; m < w / 26; m++) seg(200 - w / 2 + m * 26 - n * 8, y + 2, 200 - w / 2 + m * 26 - n * 8, y + 15, LAMP, 0.35, 0.8); }); });
      const x = lerp(20, 200, ramp(s, 0.8, 3.4)), Y = lerp(238, H - 26, ramp(s, 2, 3.4)) - step(now, s > 0.8 && s < 3.4); elder(x, Y, lerp(6.4, 9.6, z), now); speak(212, Y, now, z, WARM, 0.35, 74); speak(188, Y, now, z, WARM, Math.PI - 0.35, 74); [[32, 244], [58, 256], [90, 248], [312, 250], [344, 258], [370, 244]].forEach(([x, y], n) => turn(x, y, 5.6, ramp(s, 4.6 + n * 0.15, 6 + n * 0.15)));
    },
    soon({ s, now }) {
      sky(1); hills(200, L, R, 1); ground(200); const f = (t) => [lerp(-20, 420, t), 266 - 58 * t + Math.sin(t * 7) * 10]; road(f, (t) => lerp(20, 9, t)); milestone(118, 226, 30); milestone(254, 208, 22); ephesus(350, 202, 0.5, { lit: 1 }); tim(330, 206, 5, now); const [x, y] = f(lerp(0.12, 0.26, cl(s / 7.5))); me(x, y - 10 - step(now, s < 7.5), 9, now); staff(x + 16, y + 2, 42, 0.08); const q = ramp(s, 0.6, 5.6), [a, b] = f(lerp(0.2, 0.76, q)); haze(a, b - 12, 30, 0.7); letter(a, b - 12 - Math.abs(Math.sin(s * 3)) * 3 * (q < 1 ? 1 : 0), lerp(40, 24, q), -0.12, lerp(1.1, 0.7, q)); trail((t) => { const [u, v] = f(lerp(0.2, 0.76, t)); return [u, v - 12]; }, q, 0.3);
    },
    pillar({ s, now }) {
      const H = 246, a = ramp(s, 0.2, 1.8), b = ramp(s, 1.6, 4.2), c = ramp(s, 4, 5.4), d = ramp(s, 5.2, 7); scene(H, 0.9, 0.5); haze(200, 110, 200, 0.6 * d); fade(a, () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 9 - r; n++) { const w = 38, x = 200 - ((9 - r) * w) / 2 + n * w; box(x, H - 12 - r * 15, w, 15, '#2b3a68', d > 0.5 ? GOLD : LAMP, 0.95, 1.3); } });
      const base = H - 42; for (let n = 0; n < 6; n++) { const q = cl(b * 6 - n); if (q > 0) fade(q, () => { const y = base - n * 19 - (1 - q) * 16; box(180, y - 19, 40, 19, '#33447a', d > 0.5 ? GOLD : LAMP, 1, 1.4); for (const e of [-12, -4, 4, 12]) seg(200 + e, y - 18, 200 + e, y - 1, LAMP, 0.4, 0.9); }); } fade(cl(b * 6 - 5), () => box(170, base - 122, 60, 9, '#33447a', d > 0.5 ? GOLD : LAMP, 1, 1.4));
      fade(c, () => { const y = base - 122 - (1 - c) * 24; poly([[44, y], [356, y], [342, y - 15], [58, y - 15]], '#5e382c', CLAY, 1, 1.6); for (let n = 1; n < 22; n++) seg(58 + n * 12.91, y - 15, 44 + n * 14.18, y, CLAY, 0.5, 0.9); for (const x of [60, 340]) column(x, base, 15, 106, 0.9); }); [[96, 196], [122, 190], [148, 197], [252, 197], [280, 190], [308, 196]].forEach(([x, y], n) => light(x, y, 6, WARM, ramp(s, 5 + n * 0.2, 6 + n * 0.2))); if (d > 0) lamp(200, base - 134 + 0, 0.001, now, 0);
    },
    flesh({ s, now }) {
      const H = 220, q = ramp(s, 0.3, 4), k = ramp(s, 3.8, 5.6); scene(H, 1, 1); house(200, H, 116, 84, 0.2 + 0.8 * k); house(60, H, 74, 52, 0.4); house(330, H, 80, 56, 0.4); palm(268, H + 2, 60); const y = lerp(-60, 196, q); haze(200, y, lerp(150, 90, q), 0.8); if (q < 1) rays(200, y, 14, lerp(70, 30, q), now, 1 - q); glory(200, y, lerp(15, 7.4, q), now); trail((t) => [200, lerp(-70, y - 14, t)], 1, 0.4 * q); [[116, 244], [150, 252], [246, 252], [284, 244]].forEach(([x, y2], n) => turn(x, y2, 6, ramp(s, 4.4 + n * 0.3, 5.6 + n * 0.3)));
      flow((t) => [200 + Math.sin(t * 7) * 9, lerp(-60, 186, t)], now, { n: 9, k, sp: 0.25, c: '255,250,226', r: 2.2 });
    },
    angels({ s, now }) {
      const H = 214, k = ramp(s, 0.2, 2.6), w = ramp(s, 2.6, 6.6); sky(1); hills(H, L, R, 0.9); ground(H, 0.6); const D = [[96, 46], [126, 14], [166, -12], [234, -12], [274, 14], [304, 46], [66, 82], [334, 82]]; D.forEach(([x, y], n) => { const q = ramp(s, n * 0.15, 1.8 + n * 0.15), a = lerp(200 + (x - 200) * 1.9, x, q), b = lerp(y - 60, y, q); haze(a, b, 40, 0.75 * q, '255,246,224'); for (let m = 0; m < 6; m++) seg(a + Math.cos(m * 1.05) * 6, b + Math.sin(m * 1.05) * 6, a + Math.cos(m * 1.05) * 14, b + Math.sin(m * 1.05) * 14, FAIR, 0.55 * q, 1); light(a, b, 6, '255,248,230', q); }); haze(200, 90, 130, 0.7 * k); rays(200, 90, 16, 48, now, 0.8 * k); glory(200, 90, 11, now);
      for (const [x, y, h] of [[-160, 236, 26], [-50, 250, 30], [44, 232, 26], [118, 262, 34], [284, 262, 34], [356, 232, 26], [450, 250, 30], [560, 236, 26]]) { const d = Math.abs(x - 200) / 360, on = ramp(s, 2.8 + d * 3.4, 3.8 + d * 3.4), f = (t) => [lerp(200, x, t), lerp(224, y - 4, t) + Math.sin(t * Math.PI) * 9]; trail(f, ramp(s, 2.6, 3.6 + d * 3.4), 0.5); flow(f, now, { n: 6, k: w, sp: 0.2 }); tileHouse(x, y, h * 1.5, h, on); light(x + h, y + 2, 4.6, WARM, on); }
    },
    glory({ s, now }) {
      const H = 212, k = ramp(s, 2.4, 7), y = lerp(188, 8, k); sky(1); haze(200, -10, 260, 0.85 * k); hills(H, L, R, 1); ground(H, 0.6); 
      LANDS.forEach(([x, v, t], n) => { const q = ramp(s, 0.2 + (n % 9) * 0.22, 1.4 + (n % 9) * 0.22); turn(x, v + 4, lerp(4.2, 6.2, (v - 206) / 78), q); }); K.clouds(0.85, 26 * k); flow((t) => [200 + Math.sin(t * 9) * (20 - t * 12), lerp(200, y + 18, t)], now, { n: 12, k: 1, a: k, sp: 0.22 }); haze(200, y, 100, 0.8); rays(200, y, 15, lerp(34, 78, k), now, 0.9); glory(200, y, lerp(9, 13, k), now);
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
