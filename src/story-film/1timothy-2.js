// 《提摩太前书》第 2 章的画面：为所有的人祷告、一位中间人、赎价、男人和女人怎样来、亚当和夏娃。
// 光色照第 1 章：保罗 橙，提摩太 淡绿，众人 蓝白，耶稣与上帝给的 金光，君王 紫加窄金带，女人 淡粉。亚当、夏娃和园子照创世记第 2 章（eden）。
import { CLAY, FAIR, IRON, RED, TITUS, WARM, pastor, rnd, step } from './1timothy-1.js';
import { eden } from './legacy/genesis-2.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const PINK = '244,178,200', PURPLE = '176,140,236';
export const BEATS = [
  { at: '要为所有的人恳求', set: 'all', dur: 7.5, p: {} },
  { at: '为君王和一切在高位的人', set: 'kings', dur: 7, p: {} },
  { at: '庄重地过平静安宁', set: 'calm', dur: 7.5, p: {} },
  { at: '他愿意所有的人都得救', set: 'gate', dur: 8, p: {} },
  { at: '在上帝和人之间的中间人', set: 'between', dur: 7.5, p: {} },
  { at: '作所有人的赎价', set: 'ransom', dur: 8, p: {} },
  { at: '派作传令的人', set: 'herald', dur: 7, p: {} },
  { at: '作外族人', set: 'coasts', dur: 8, p: {} },
  { at: '举起圣洁的手', set: 'men', dur: 7.5, p: {} },
  { at: '不靠编的发式', set: 'jewels', dur: 7.5, p: {} },
  { at: '而是靠善行', set: 'deeds', dur: 7.5, p: {} },
  { at: '女人要安静地学', set: 'learn', dur: 7, p: {} },
  { at: '安安静静的', set: 'still', dur: 7, p: {} },
  { at: '先造出来的是亚当', set: 'formed', dur: 8, p: {} },
  { at: '而且受骗的不是亚当', set: 'tricked', dur: 8, p: {} },
  { at: '借着生儿育女得救', set: 'child', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K = pastor(K0), E = eden(K0), { g, at, ell, fill, hills, ink, jar, palm, light, moon, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, basket, loaf, lamp, table, people, glory, rays, rock, sheep, chain, wallRing, cell, papyrus, letter, road, flow, voyage, tileHouse, house, arch, column, sack, leaf, coins, me, tim, hall, shelf, bench, chest, cloths, smoke, ephesus, shout, temple } = K;
  const pink = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.3 * a, PINK); light(x, y, r, PINK, a); };
  const arcF = (x0, y0, x1, y1, h) => (t) => [lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * h];
  const trail = (f, k, a = 0.5) => { const P = []; for (let m = 0; m <= 30 * k; m++) P.push(f(m / 30)); if (P.length > 1) { path(P); ink(GOLD, 0.14 * a * 2, 8); path(P); ink(GOLD, a, 1.6); } };
  /** 树：无花果树、橄榄树都用这棵不加果子的 */
  const tree = (x, y, h, now) => E.tree('know', x, y, h, now, { fruit: 0, glow: 0 });
  return {
    all({ s, now }) {
      const H = 206; sky(1); hills(H, L, R, 1); ground(H); g.fillStyle = '#0d1730'; g.fillRect(270, H + 6, R, 400); seg(270, H + 6, R, H + 6, LAMP, 0.5, 1); for (let n = 0; n < 8; n++) seg(280 + n * 5, H + 14 + n * 9, R, H + 14 + n * 9, LAMP, 0.16, 0.8);
      K.room(118, 266, 150, 92, { now }); people([[66, 250, 1], [92, 256, 2], [118, 250, 3], [146, 256, 4], [170, 250, 5]], now, 1, 5.4, WARM);
      const G = [[22, 178, 0.4], [352, 226, 1.1], [246, 150, 1.8], [330, 168, 2.5]]; box(8, 164, 32, 42, '#22305a', PALE, 0.95, 1.3); box(5, 160, 38, 6, '#2b3a68', PALE, 0.95, 1); box(18, 174, 12, 12, '#070b18', PALE, 0.9, 1); for (const e of [-3, 0, 3]) seg(24 + e, 174, 24 + e, 186, IRON, 0.9, 1); voyage(352, 240, 0.42, now); poly([[196, H], [214, 172], [246, 160], [282, 178], [300, H]], '#1a2850', PALE, 0.8, 1.2); tileHouse(248, 164, 26, 16, ramp(s, 3.4, 4.4)); tileHouse(330, 190, 42, 24, ramp(s, 4.2, 5.2)); tileHouse(376, 192, 34, 20, ramp(s, 4.4, 5.4));
      G.forEach(([x, y, d], n) => { const q = ramp(s, d, d + 2.2), f = arcF(118, 160, x, y, [54, 50, 74, 90][n]); trail(f, q, 0.6); flow(f, now, { n: 6, k: q, sp: 0.22, ph: n * 0.2 }); const on = ramp(s, d + 1.9, d + 3); haze(x, y, 44, 0.7 * on); if (n < 2) light(x + (n ? 14 : 0), y + (n ? 2 : 2), 3.4, WARM, on); });
    },
    kings({ s, now }) {
      const H = 216, k = ramp(s, 2.6, 5); sky(0.8); hills(H, L, R, 0.6); ground(H); for (let n = 0; n < 6; n++) box(212 + n * 9, H - 6 - n * 8, 400, 8, '#1f2c52', LAMP, 0.85, 1); const Y = H - 46; box(270, Y - 104, 400, 104, '#141c38', null); for (const x of [282, 318, 366, 404, 452, 500, 548]) column(x, Y, 15, 92); box(266, Y - 116, 420, 14, '#25345e', LAMP, 0.95, 1.3); for (let n = 0; n < 30; n++) seg(272 + n * 13, Y - 114, 272 + n * 13, Y - 104, LAMP, 0.35, 0.8);
      haze(342, Y - 28, 80, 0.4 + 0.4 * k); box(346, Y - 20, 26, 20, '#4a2f5e', GOLD, 0.95, 1.2); box(364, Y - 46, 8, 46, '#4a2f5e', GOLD, 0.95, 1.2); ell(355, Y - 23, 7.6, 2.6); ink(GOLD, 1, 2.4); light(326, Y - 13, 8, PURPLE, 1);
      const P = [[34, 246], [62, 238], [90, 250], [118, 240], [146, 254]]; P.forEach(([x, y], n) => { const f = arcF(x, y - 8, 322, Y - 26, 74 + n * 9), q = ramp(s, 0.3 + n * 0.3, 3.4 + n * 0.3); trail(f, q, 0.35); flow(f, now, { n: 4, k: q, sp: 0.16, ph: n * 0.17 }); light(x, y, 6, LAMP, 1); });
    },
    calm({ s, now }) {
      const H = 214, k = ramp(s, 0.4, 5); scene(H, 1, 0.9); moon(318, 40, lerp(0.4, 1, k)); house(92, H, 120, 84, k); tree(296, H + 4, 128, now); table(196, 238, 74, 20); loaf(180, 235, 1.1); jar(212, 235, 22); lamp(196, 262, 0.7, now, k); people([[148, 236, 1], [240, 240, 2], [172, 266, 3], [222, 268, 4]], now * 0.5, 1, 6, WARM);
      sheep(316, 246, 0.9, now); sheep(350, 254, 0.8, now, 2, -1); sheep(286, 260, 0.75, now, 4); const x = lerp(210, 700, ramp(s, 0, 5)); for (const d of [0, 34, 62, 96]) { K.torch(x + d + 9, H + 62 - d * 0.2, 0.62, now, 1, d); light(x + d - 9, H + 56 - d * 0.2, 5, RED, 1); }
    },
    gate({ s, now }) {
      const H = 178, k = ramp(s, 0.3, 3); scene(H, 0.9, 0.8); haze(200, 130, 210, 0.75 * k); box(L, H - 58, 160 - L, 58, '#1b274a', LAMP, 0.9, 1.3); box(240, H - 58, R, 58, '#1b274a', LAMP, 0.9, 1.3); g.beginPath(); for (let r = 1; r < 5; r++) for (const [a, b] of [[L, 158], [242, R]]) { g.moveTo(a, H - r * 11.6); g.lineTo(b, H - r * 11.6); } ink(LAMP, 0.25, 0.8);
      arch(200, H, 104, 112, { inside: `rgba(255,222,150,${0.25 + 0.75 * k})` }); if (k > 0.5) rays(200, 142, 62, 92, now, k - 0.3);
      for (let n = 0; n < 26; n++) { const a = lerp(0.04, 0.96, (n * 0.618) % 1) * Math.PI, d = 1 - cl(s / 8 * (0.62 + 0.3 * rnd(n)) + 0.04), r0 = 90 + 230 * rnd(n * 3 + 1), x = 200 + Math.cos(a) * r0 * d * 1.3, y = H + 4 + Math.sin(a) * (24 + r0 * 0.5) * d; light(x, y - step(now + n, s < 8), lerp(4, 6.4, cl((y - H) / 90)), d < 0.55 ? WARM : [LAMP, PINK, '150,210,200', '236,190,140'][n % 4], 1); }
    },
    between({ s, now }) {
      sky(0.9); const k = ramp(s, 0.6, 4), y = (x) => 214 - (x - 120) * 0.36; poly([[L, 236], [60, 226], [118, 214], [126, 240], [112, 280], [130, 500], [L, 500]], '#1c2850', PALE, 0.9, 1.4); poly([[R, 100], [340, 118], [286, 142], [280, 176], [298, 214], [276, 500], [R, 500]], '#1c2850', GOLD, 0.8, 1.4); haze(352, 66, 190, 0.85); for (let n = 0; n < 16; n++) { const a = Math.PI * (0.55 + n * 0.055); seg(352 + Math.cos(a) * 46, 58 + Math.sin(a) * 40, 352 + Math.cos(a) * (92 + (n % 2) * 26), 58 + Math.sin(a) * (80 + (n % 2) * 20), GOLD, 0.5, 1.2); }
      smoke(204, 276, 56, now, 0.6); const h = 1, m = lerp(206, 120, k), M = lerp(206, 288, k); path([[m, y(m)], [M, y(M)]]); ink('236,186,96', 0.3 * h, 14); for (const o of [-3, 5]) { path([[m, y(m) + o], [M, y(M) + o]]); ink(GOLD, 1, 1.8); } for (let x = Math.ceil(m / 12) * 12; x < M; x += 12) { seg(x, y(x) - 3, x + 1, y(x) + 5, FAIR, 0.9, 1.4); if (x % 36 === 0) seg(x, y(x) - 14, x, y(x) - 3, GOLD, 0.9, 1.5); } for (const e of [0, 1]) { path([[m, y(m) - 14], [206, y(206) - 10], [M, y(M) - 14]]); ink(GOLD, 0.6, 1.2); }
      glory(206, y(206) - 14, 10, now); const P = [[88, 0], [60, 1.1], [30, 2.2], [4, 3.3]]; P.forEach(([x, d], n) => { const q = ramp(s, 3.8 + d * 0.4, 7.4), X = lerp(x, [178, 152, 126, 92][n], q); light(X, X > 118 ? y(X) - 10 : 216 - step(now + n, q > 0 && q < 1), 6, q > 0.4 ? WARM : LAMP, 1); }); 
    },
    ransom({ s, now, half }) {
      const H = 224, free = ramp(s, 3.8, 5), x = lerp(-10, 104, ramp(s, 0.2, 2.6)); cell(H, { half, slit: null }); K.door(344, H, 60, 128, { open: free, glow: free }); wallRing(104, 118); const P = [[168, 206], [196, 222], [224, 204], [252, 220]]; P.forEach(([a, b], n) => { const q = ramp(s, 4.6 + n * 0.25, 7.6), X = lerp(a, [300, 318, 284, 336][n], q); light(X, b + 8 * q, 6.4, LAMP, 1 - free); light(X, b + 8 * q, 7, WARM, free); if (free < 1) chain(110, 126, a - 6, b - 4, 12 - n * 2, { a: 1 - free }); });
      fade(free, () => { chain(150, H + 10, 196, H + 16, 2, { a: 0.8 }); chain(214, H + 18, 262, H + 8, 2, { a: 0.8 }); }); const out = ramp(s, 3.4, 5.4); haze(x, 176, 120, 0.8 * (1 - 0.6 * out)); glory(x, 176, 12, now, 1 - out); ring(x, 176, 12, GOLD, out, 1.8);
    },
    herald({ s, now }) {
      const H = 212; scene(H, 0.9, 0.5); arch(66, H, 86, 96); for (const [x, w, h, d] of [[176, 72, 56, 1.4], [262, 78, 66, 2], [346, 74, 54, 2.6], [436, 84, 62, 2.8], [-60, 90, 60, 1.2]]) tileHouse(x, H, w, h, ramp(s, d, d + 1)); box(96, H + 14, 50, 22, '#25345e', LAMP, 0.95, 1.3); box(90, H + 30, 62, 9, '#1f2c52', LAMP, 0.9, 1.1); letter(136, H + 10, 22, 0.1, 0.8); const a = ramp(s, 0.5, 1.5); K.speak(122, H - 4, now, a, '255,196,130', 0.05, 90); me(116, H - 1, 9.4, now);
      [[166, 1.6], [252, 2.2], [336, 2.8], [292, 2.6], [206, 1.9]].forEach(([x, d], n) => { const q = ramp(s, d, d + 3); light(lerp(x, lerp(x, 180, 0.35), q), lerp(H - 6, H + [30, 46, 34, 62, 58][n], q) - step(now + n, q > 0 && q < 1), 6, LAMP, ramp(s, d, d + 0.4)); });
    },
    coasts({ s, now }) {
      sky(1); moon(330, 30, 0.8); water(0, 9, 0.02, 168); const C = [[24, 0.4], [200, 2.8], [352, 5.4]]; C.forEach(([x, d], n) => { const on = ramp(s, d + 0.3, d + 1.6); poly([[x - 74, 184], [x - 56, 164], [x - 20, 152], [x + 26, 156], [x + 58, 168], [x + 72, 184]], '#1b274a', PALE, 0.9, 1.3); haze(x, 146, 74, 0.6 * on); if (n === 0) { house(x - 24, 162, 34, 26, on); house(x + 14, 164, 30, 22, on); palm(x + 44, 168, 40); } else if (n === 1) { temple(x - 6, 162, 58, 44, 0.95); tileHouse(x + 42, 168, 26, 16, on); tileHouse(x - 48, 170, 26, 16, on); } else { tileHouse(x - 30, 164, 34, 22, on); arch(x + 6, 162, 30, 34); tileHouse(x + 42, 170, 30, 18, on); } [[-38, 178], [-10, 180], [20, 179]].forEach(([a, b]) => { light(x + a, b, 4.6, LAMP, 1 - on); light(x + a, b, 5, WARM, on); }); });
      const x = lerp(-40, 340, cl(s / 7.6)); voyage(x, 236, 0.86, now); me(x + 16, 217 + Math.sin(now * 1.1) * 1.6, 7, now); water(5, 9, 0.02, 180); 
    },
    men({ s, now }) {
      const H = 210, k = ramp(s, 2, 3.4); scene(H, 1, 0.9); poly([[L, H], [-60, 170], [30, 128], [96, 130], [150, 172], [176, H]], '#1a2850', PALE, 0.85, 1.3); tree(330, H + 6, 124, now); house(212, H, 66, 62, 0.6); 
      const Gp = [[[34, 122], [62, 116], [92, 122]], [[196, 136], [226, 136]], [[286, 238], [316, 250], [350, 242]], [[90, 250], [122, 262], [154, 248]]]; Gp.forEach((P, m) => P.forEach(([x, y], n) => { light(x, y, 6, '232,120,92', 1 - k); light(x, y, 6.4, WARM, k); const q = ramp(s, 3 + m * 0.3 + n * 0.2, 6.2 + m * 0.2), f = (t) => [x + Math.sin(t * 5 + n + m) * 5, lerp(y - 10, y - 112, t)]; flow(f, now, { n: 5, k: q, sp: 0.2, ph: n * 0.3 + m * 0.2, r: 1.7 }); if (n < P.length - 1) for (let j = 0; j < 3; j++) { const u = P[n + 1], cx = (x + u[0]) / 2, cy = (y + u[1]) / 2, a = j * 2.1 + now * 2; seg(cx + Math.cos(a) * 3, cy + Math.sin(a) * 3, cx + Math.cos(a) * 9, cy + Math.sin(a) * 8, RED, 1 - k, 1.6); } }));
    },
    jewels({ s, now }) {
      const H = 226, k = ramp(s, 3, 5.4); hall(H); shelf(330, 84, 76); lamp(334, 83, 0.9, now); table(192, 190, 270, 36); haze(180, 150, 130, 0.5 * (1 - k));
      chest(112, 187, 92, 46, { open: lerp(1, 0.02, k), glow: 0.8 * (1 - k) }); fade(1 - 0.72 * k, () => {
        for (let n = 0; n < 17; n++) { const t = (n / 16) * Math.PI, x = 200 + Math.cos(t) * 25, y = 172 + Math.sin(t) * 12; ell(x, y, 2.8, 2.8); fill('rgb(240,240,250)'); ink('150,170,214', 1, 0.8); } ell(200, 187, 4, 4.6); fill('#e7bf6a'); ink(FAIR, 1, 1);
        for (const [x, r] of [[246, 11], [268, 9]]) { ell(x, 180, r, r * 0.6); ink(GOLD, 1, 3.4); ell(x, 180, r, r * 0.6); ink(FAIR, 0.7, 0.8); } cloths(306, 187, 46, 2, ['#6a3a7a', '#7a3a4c']); for (let n = 0; n < 6; n++) seg(286 + n * 7.6, 179, 289 + n * 7.6, 175, GOLD, 1, 1.4);
        path([[158, 183], [168, 178], [178, 183]]); ink(GOLD, 1, 2); ell(158, 184, 2.6, 2.6); fill('rgb(240,240,250)'); ell(178, 184, 2.6, 2.6); fill('rgb(240,240,250)'); });
      const x = lerp(150, 330, ramp(s, 3.6, 7)); pink(x, 214 - step(now, s > 3.6 && s < 7), 8, now);
    },
    deeds({ s, now }) {
      const H = 212, k = ramp(s, 4.6, 6.4); scene(H, 0.9, 0.6); house(58, H, 104, 76, 0.9); house(336, H + 2, 88, 58, k); g.save(); g.restore(); road((t) => [lerp(-80, 480, t), 244 + Math.sin(t * 5) * 5], () => 15); const Q = [[0, 214], [0.9, 262], [1.8, 304]].map(([d, X0], n) => { const q = ramp(s, d * 0.5, 5 + n * 0.3), x = lerp(60 + n * 34, X0, q); return [x, 240 - step(now + n, q > 0 && q < 1), q]; });
      Q.forEach(([x, y], n) => { pink(x, y, 7, now); if (n === 0) { basket(x - 25, y + 11, 13); loaf(x - 30, y + 4, 0.8); loaf(x - 21, y + 4, 0.8); } if (n === 1) jar(x - 21, y + 11, 28); if (n === 2) cloths(x + 22, y + 11, 24, 2); }); light(352, H + 14, 5.4, LAMP, 1 - k); light(352, H + 14, 6, WARM, k); light(372, H + 24, 4.6, WARM, k); haze(336, H - 20, 90, 0.5 * k);
    },
    learn({ s, now }) {
      const H = 224; hall(H); shelf(66, 90, 84); lamp(70, 89, 0.95, now); for (const x of [38, 96]) jar(x, 89, 20); papyrus(270, 126, 158, 76, { open: ramp(s, 0, 2.6), write: 1 }); me(364, 156, 7, now, 0.9); const k = ramp(s, 2, 5.5); [[60, 214], [98, 222], [136, 212], [172, 222]].forEach(([x, y], n) => { pink(x, y, 6.6, now); haze(x, y, 34 * k, 0.6 * k); }); people([[262, 216, 1], [296, 224, 2], [332, 216, 3]], now, 1, 6.2);
      for (let n = 0; n < 9; n++) { const t = (now * 0.14 + n / 9) % 1, m = n % 4; ell(lerp(200, [60, 98, 136, 172][m], t), lerp(142, 208, t) + Math.sin(t * 7 + n) * 3, 1.7, 1.7); fill(`rgba(255,232,184,${0.9 * k * Math.sin(Math.PI * t)})`); }
    },
    still({ s, now }) {
      const H = 220, k = ramp(s, 0, 7); scene(H, 1, 0.8); moon(lerp(70, 300, k), lerp(78, 26, Math.sin(k * Math.PI * 0.6)), 1); for (const [x, w, h, d] of [[-130, 88, 58, 1], [-30, 84, 66, 2], [64, 72, 54, 3], [372, 78, 60, 2.4], [466, 90, 64, 1.6], [570, 84, 54, 3]]) tileHouse(x, H, w, h, 1 - ramp(s, d, d + 1.4)); box(134, H - 112, 184, 112, '#1b2747', PALE, 0.95, 1.5); poly([[127, H - 110], [140, H - 125], [312, H - 125], [325, H - 110]], '#5e382c', CLAY, 1, 1.5); for (let n = 1; n < 15; n++) seg(140 + n * 11.47, H - 125, 127 + n * 13.2, H - 110, CLAY, 0.5, 0.9);
      haze(200, H - 54, 130, 0.5, '244,176,96'); box(156, H - 84, 96, 52, 'rgba(250,196,110,0.32)', CLAY, 1, 2); lamp(236, H - 34, 0.7, now); [[172, H - 44], [192, H - 40], [212, H - 45]].forEach(([x, y]) => pink(x, y, 5.4, now)); seg(204, H - 84, 204, H - 32, CLAY, 0.6, 1.2); box(274, H - 62, 30, 62, '#5a3d26', CLAY, 1, 1.4); for (const y of [20, 42]) seg(276, H - y, 302, H - y, CLAY, 0.7, 1);
    },
    formed({ s, now }) {
      E.backdrop(now, { day: 0.5, skip: (x, u) => x > 60 && x < 340, bright: 0.8 }); E.tree('life', 32, 226, 120, now); E.river([[420, 178], [330, 190], [300, 216], [370, 260], [460, 300]], 16, 34, 1, now); const k = ramp(s, 0.2, 2.4), l = ramp(s, 2.2, 3.6), e = ramp(s, 4.8, 6.4); haze(150, 60, 150, 0.4 + 0.3 * l); E.dust(150, 220, 20, k, l, now); flow((t) => [150 + Math.sin(t * 6) * 6, lerp(-60, 212, t)], now, { n: 7, k: ramp(s, 1.6, 3), sp: 0.3, a: 1 - e }); E.him(150, 220, now, l, 7); E.she(232, 224, now, e, 7); haze(232, 224, 60 * e, 0.6 * e);
    },
    tricked({ s, now }) {
      const k = ramp(s, 4, 7); E.backdrop(now, { day: 0.4, skip: (x, u) => x > 40 && x < 390, bright: 0.8 }); E.tree('know', 262, 230, 190, now, { gone: 2 }); const u = ramp(s, 0.4, 2.8), v = ramp(s, 4.2, 7.4); E.him(74, 236, now, 1 - 0.35 * k, 6.4); const x = lerp(lerp(118, 206, u), 128, v); E.she(x, 238 - step(now, (u > 0 && u < 1) || (v > 0 && v < 1)), now, 1 - 0.55 * k, 6.4); const d = ramp(s, 2.8, 4); if (s > 2.8) E.half(lerp(224, x + 18, d), lerp(150, 238, d), 7); g.fillStyle = `rgba(6,8,20,${0.34 * k})`; g.fillRect(L, -400, R - L, 1100); smoke(230, 210, 80, now, 0.4 * k, '80,30,44');
    },
    child({ s, now }) {
      const H = 224; hall(H, { warm: 1 }); // 立式织布机：两根柱、横梁、垂着陶坠的经线
      for (const x of [262, 352]) seg(x, H, x + 5, 74, CLAY, 1, 4); seg(256, 78, 364, 78, CLAY, 1, 4.6); for (let n = 0; n < 19; n++) { const x = 272 + n * 4.4; seg(x, 82, x, H - 26, FAIR, 0.5, 0.9); if (n % 2) { ell(x, H - 22, 3, 4.4); fill('#6b4a34'); ink(CLAY, 1, 0.9); } } box(271, 82, 82, 40, '#7a4a56', FAIR, 0.8, 1); for (let n = 0; n < 5; n++) seg(272, 89 + n * 7, 352, 89 + n * 7, FAIR, 0.45, 0.9);
      shelf(76, 92, 80); lamp(80, 91, 1, now); const k = ramp(s, 0.8, 2.6); haze(150, 196, 110, 0.6 * k); pink(130, 200, 9, now); light(156, 208, 4.2 * (1 + 0.12 * Math.sin(now * 3)), WARM, k); const B = [[210, 214, 3], [54, 212, 4]]; B.forEach(([x, y, d], n) => light(lerp(x, x + (n ? 40 : -24), ramp(s, d, d + 2)), y - step(now + n, s > d && s < d + 2), 5, WARM, ramp(s, d - 0.6, d))); for (let n = 0; n < 3; n++) { const q = ramp(s, 4.2 + n * 0.5, 5.6 + n * 0.5), x = 158 + n * 38; if (!n) shelf(192, 130, 128); lamp(x, 129, 0.62, now + n, q); }
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
