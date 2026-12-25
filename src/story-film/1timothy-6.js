// 《提摩太前书》第 6 章的画面：在轭下的人听信、拿敬虔做生意、贪钱是根、逃开与追求、不能靠近的光、守住所托付的。
// 光色照第 1 章：提摩太 淡绿，众人 蓝白，听信后 暖白，耶稣与上帝 金光（不画样子），彼拉多 紫加窄金带（带子放在座上），教别样东西的、贪财的牵引 红。
import { BRONZE, CLAY, DIM, FAIR, IRON, PINK, RED, TIM, WARM, pastor, rnd, step } from './1timothy-1.js';
import { more } from './1timothy-4.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const BEATS = [
  { at: '凡在轭下作奴隶的', set: 'yoke', dur: 7.5, p: {} },
  { at: '反倒要更好地服侍', set: 'serve', dur: 7.5, p: {} },
  { at: '健全的话', set: 'other', dur: 7, p: {} },
  { at: '字眼之争', set: 'words', dur: 7.5, p: {} },
  { at: '发财的门路', set: 'stall', dur: 7.5, p: {} },
  { at: '敬虔加上知足', set: 'enough', dur: 7, p: {} },
  { at: '也不能带什么出去', set: 'through', dur: 9, p: {} },
  { at: '只要有吃的、有穿的', set: 'camp', dur: 7, p: {} },
  { at: '那些想要发财的人', set: 'sink', dur: 8, p: {} },
  { at: '是一切恶事的根', set: 'root', dur: 8.5, p: {} },
  { at: '要逃避这些事', set: 'flee', dur: 8, p: {} },
  { at: '抓住永生', set: 'hold', dur: 8, p: {} },
  { at: '本丢彼拉多', set: 'pilate', dur: 7.5, p: {} },
  { at: '没有污点', set: 'until', dur: 8, p: {} },
  { at: '住在人不能靠近的光里', set: 'light', dur: 8, p: {} },
  { at: '靠不住的钱财', set: 'rich', dur: 8, p: {} },
  { at: '积存一个美好的根基', set: 'base', dur: 8.5, p: {} },
  { at: '要保守所托付给你的', set: 'guard', dur: 7.5, p: {} },
  { at: '与你们同在', set: 'grace', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K1 = pastor(K0), K = { ...K1, ...more(K1) }, { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, cup, basket, loaf, lamp, table, people, glory, rays, rock, wheat, grapes, sheep, fire, door, papyrus, letter, road, flow, voyage, tileHouse, house, arch, column, stoa, sack, coins, tim, hall, shelf, bench, chest, cloths, smoke, ephesus, tree, pink, turn, arcF, trail, speak, elder, fish } = K;
  const coin = (x, y, r = 5, a = 1) => { ell(x, y, r, r * 0.5); fill(`rgba(150,110,56,${a})`); ink(GOLD, a, 1); };
  return {
    yoke({ s, now }) {
      const H = 214; scene(H, 0.9, 0.7); for (let n = 0; n < 7; n++) wheat(324 + n * 11, H + 8 + (n % 2) * 5, 40, now, 0.8); K.room(128, H + 4, 178, 118, { now }); door(224, H + 4, 34, 78, { open: 1, glow: 0.8 }); people([[70, 200, 1], [94, 206, 2]], now, 1, 6, WARM); const k = ramp(s, 0.4, 3); // 牛轭:一根弯木,两个套圈,靠着墙放下
      at(lerp(330, 280, k), lerp(212, H + 14, k), lerp(0, -0.18, k), () => { g.beginPath(); g.moveTo(-38, 0); g.quadraticCurveTo(-20, -13, 0, -5); g.quadraticCurveTo(20, -13, 38, 0); ink(CLAY, 1, 6.6); g.beginPath(); g.moveTo(-38, 0); g.quadraticCurveTo(-20, -13, 0, -5); g.quadraticCurveTo(20, -13, 38, 0); ink('90,64,44', 1, 4); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 28, -6); g.bezierCurveTo(e * 30, 20, e * 12, 20, e * 13, -8); ink(CLAY, 1, 2); } });
      [[0.8, 116, 200], [1.6, 142, 207], [2.4, 168, 200]].forEach(([d, X, Y], n) => { const q = ramp(s, d, d + 4), x = q < 0.55 ? lerp(350 + n * 18, 224, q / 0.55) : lerp(224, X, (q - 0.55) / 0.45), y = q < 0.55 ? lerp(238, H - 2, q / 0.55) : lerp(H - 2, Y, (q - 0.55) / 0.45); turn(x, y - step(now + n, q > 0 && q < 1), 6, ramp(q, 0.5, 0.9)); });
    },
    serve({ s, now }) {
      const H = 224, k = ramp(s, 3.8, 6.2); hall(H); shelf(72, 92, 82); lamp(76, 91, 1, now); jar(46, 91, 22); table(214, 188, 170, 36); loaf(214, 185, 1.4); elder(300, 206, 7.4, now); light(276, 220, 6, WARM, 1); haze(214, 196, 130, 0.6 * k); [[0, 176], [1.4, 252]].forEach(([d, x], n) => { const q = ramp(s, 0.4 + d, 3 + d), X = lerp(-20, x - 6, q); if (q > 0) { const Y = lerp(200, 185, q); n ? jar(X, Y, 28) : bowl(X, Y, 14, '226,190,120'); } turn(lerp(-34, n ? 188 : 150, q), 212 + n * 8 - step(now + n, q > 0 && q < 1), 6.4, k); });
    },
    other({ s, now }) {
      const H = 222, k = ramp(s, 1.4, 4.4); scene(H, 0.8, 0.4); stoa(200, H, 360, 156, 7); haze(104, 150, 90, 0.7 * (1 - k)); papyrus(106, 160, lerp(104, 46, k), 58, { open: 1 - 0.7 * k, cols: 2 }); papyrus(294, 160, 110, 58, { open: 0.25 + 0.75 * k, cols: 2 }); haze(294, 160, 80, 0.5 * k, RED); const x = lerp(140, 246, k); light(x, 210 - step(now, k > 0 && k < 1), 8, LAMP, 1 - k); light(x, 210, 8.4, RED, k); speak(252, 206, now, ramp(s, 4.2, 5.4), RED, 0.9, 40); [[262, 254], [294, 262], [326, 254]].forEach(([a, b], n) => light(a, b, 5.8, LAMP, 1 - 0.55 * ramp(s, 4.6 + n * 0.3, 6 + n * 0.3))); [[62, 254], [92, 264], [124, 254]].forEach(([a, b]) => light(a, b, 5.8, WARM, 1));
    },
    words({ s, now }) {
      const H = 226, k = ramp(s, 0.8, 4.6); hall(H, { warm: 0.6 }); shelf(200, 76, 74); lamp(204, 75, 0.9, now, 1 - 0.6 * k); table(200, 196, 150, 28); const P = [[62, 214], [96, 230], [96, 192], [304, 192], [304, 230], [338, 214]]; P.forEach(([x, y], n) => { turn(x, y, 6, ramp(s, 1 + n * 0.4, 2.6 + n * 0.4), LAMP, RED); }); haze(200, 172, lerp(30, 70, k), 0.5, LAMP); light(200, 172, lerp(6, 20, k) * (1 + 0.04 * Math.sin(now * 5)), '226,206,226', 1);
      // 刻着字的碎陶片扔来扔去
      for (let n = 0; n < 8; n++) { const t = (now * 0.32 + n / 8) % 1, e = n % 2 ? 1 : -1, x = 200 - e * lerp(100, -100, t), y = 176 - Math.sin(t * Math.PI) * (54 + (n % 3) * 26); at(x, y, t * 7 + n, () => { poly([[-13, -4], [-5, -9], [4, -7], [13, -9], [10, 2], [14, 7], [1, 6], [-9, 10]], '#b0693f', FAIR, k, 1.3); g.beginPath(); g.moveTo(-5, 0); g.quadraticCurveTo(-3, -4, -1, 0); g.moveTo(1, -2); g.quadraticCurveTo(4, 2, 5, -2); g.moveTo(-3, 3); g.lineTo(3, 3); ink('50,30,24', k, 1.1); }); } [[62, 214, 0.2], [338, 214, 3], [96, 192, -0.3], [304, 230, 2.8]].forEach(([x, y, r], n) => speak(x, y, now + n, k, RED, r, 34));
    },
    stall({ s, now }) {
      const H = 220, k = cl((s - 0.6) / 6); scene(H, 0.8, 0.5); for (const [x, w, h] of [[-60, 90, 62], [36, 74, 54], [380, 80, 60], [476, 84, 56]]) tileHouse(x, H, w, h, 0.7); for (const x of [128, 272]) seg(x, H + 8, x, 104, CLAY, 1, 3.4); poly([[108, 122], [130, 96], [270, 96], [292, 122]], '#6a3a3a', CLAY, 1, 1.5); for (let n = 1; n < 9; n++) seg(130 + n * 15.5, 96, 108 + n * 20.4, 122, CLAY, 0.6, 1);  box(120, H - 34, 160, 42, '#4a3428', CLAY, 1, 1.4); seg(120, H - 20, 280, H - 20, CLAY, 0.5, 1);
      letter(150, H - 42, 30, 0.05, 0.9); letter(156, H - 52, 30, -0.1, 0.9); lamp(200, H - 34, 0.8, now); haze(212, 182, 90, 0.5, '244,176,96'); const c = Math.floor(k * 12); for (let n = 0; n < c; n++) coin(240 + (n % 4) * 9 + (Math.floor(n / 4) % 2) * 4, H - 37 - Math.floor(n / 4) * 4.4, 5.4); light(224, 170, 8, RED, 1); speak(224, 172, now, 1, RED, 2.2, 34); [[82, 246, 0], [112, 254, 1], [146, 250, 2], [180, 258, 3]].forEach(([x, y, n]) => { light(x, y, 6, LAMP, 1); const t = ((now * 0.35 + n * 0.25) % 1); const [a, b] = arcF(x, y - 10, 250, H - 40, 30)(t); coin(a, b, 4, Math.sin(Math.PI * t)); });
    },
    enough({ s, now }) {
      const H = 220, k = ramp(s, 1, 5); hall(H, { warm: 0.5 + 0.5 * k }); haze(150, 180, 260 * k + 30, 0.7 * k); table(150, 192, 100, 28); loaf(134, 189, 1.4); cup(166, 189, 18, '96,150,214'); lamp(80, 128, 1, now); shelf(76, 129, 60); light(150, 208, lerp(6, 11, k), WARM, 1); if (k > 0.4) rays(150, 208, 17, 40, now, k - 0.3); fade(1 - 0.6 * k, () => { chest(306, H, 84, 50, { open: 0 }); chest(306, H - 56, 62, 34, { open: 0 }); });
    },
    through({ s, now }) {
      const H = 214, q = cl(s / 8), x = lerp(28, 382, q); scene(H, 0.9, 0.6); road((t) => [lerp(-440, 840, t), 240 + Math.sin(t * 20) * 2], () => 16, { n: 60 }); arch(28, H + 6, 66, 96, { inside: '#04060d' }); arch(372, H + 6, 66, 96, { inside: '#04060d' }); const N = [[110, (a, b) => sack(a, b, 1)], [150, (a, b) => jar(a, b, 32)], [190, (a, b) => chest(a, b, 36, 24, {})], [228, (a, b) => cloths(a, b, 30, 3)], [262, (a, b) => coins(a, b, 6)]];
      N.forEach(([a, f], n) => { const got = x > a, stop = 330 - n * 34, X = got ? Math.min(stop, x - 22 - n * 24 < a ? a : x - 22 - n * 24) : a, y = got && X < stop ? 244 : 246; f(Math.max(a, X), y); }); const dim = ramp(s, 0, 0.8); haze(x, 226, 40, 0.5 * dim); light(x, 226 - step(now, s < 8), 7.6, WARM, 1);
    },
    camp({ s, now }) {
      const H = 212, k = ramp(s, 2.6, 5); scene(H, 1, 1); moon(330, 40, 0.8); tree(70, H + 8, 138, now); fire(214, 250, 1.05, now); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { ell(214 + e * (22 - n * 3), 252 + n * 4, 6, 4); fill('#33406a'); ink(PALE, 0.9, 1); } const a = ramp(s, 0.4, 1.8), b = ramp(s, 1.6, 3); fade(a, () => { box(258, 252, 58, 6, '#5a4030', CLAY, 1, 1.1); loaf(274, 251, 1.4); cup(300, 251, 17, '96,150,214'); }); fade(b, () => cloths(138, 262, 50, 2)); haze(176, 236, 70, 0.6 * k); turn(176, 240, 8, k);
    },
    sink({ s, now }) {
      const k = ramp(s, 1.4, 7.4), W = 120; sky(0.6); for (let n = 0; n < 5; n++) coin(70 + n * 26, W - 14 + n * 3, 5.6); poly([[L, W - 12], [40, W - 12], [150, W + 2], [214, W + 40], [232, 320], [L, 320]], '#1a2546', PALE, 0.9, 1.4); water(0, 0, 0.03, W); g.fillStyle = 'rgba(9,20,44,0.72)'; g.fillRect(L, W + 4, R - L, 400); poly([[L, W - 12], [40, W - 12], [150, W + 2], [214, W + 40], [232, 320], [L, 320]], '#1a2546', PALE, 0.9, 1.4); for (let n = 0; n < 4; n++) coin(58 + n * 27, W - 14 + n * n * 1.1, 5.6);
      for (let n = 0; n < 16; n++) { const t = (now * 0.1 + rnd(n)) % 1; ring(252 + rnd(n * 3) * 110, 290 - t * 160, 1.6 + rnd(n) * 2, LAMP, 0.6 * Math.sin(Math.PI * t) * ramp(s, 2, 3), 0.9); } haze(300, 306, 130, 0.6, '110,24,30'); const u = ramp(s, 0, 1.6), x = lerp(170, 292, u) + Math.sin(s * 1.1) * 6 * (1 - k), y = lerp(W - 16, 226, k * k * 0.4 + k * 0.6) + (u < 1 ? -Math.sin(u * 3.1) * 12 : 0); for (let n = 0; n < 6; n++) { const q = ramp(s, 2 + n * 0.5, 7 + n * 0.3); coin(300 + (rnd(n) - 0.5) * 70, lerp(W, 284, q), 4.6, s > 2 + n * 0.5 ? 0.9 : 0); } at(x + 26, y + 26, 0.25, () => sack(0, 0, 1.15)); light(x, y, 8, WARM, 1 - 0.75 * k); light(x, y, 8, '120,130,150', 0.7 * k);
    },
    root({ s, now }) {
      const H = 164, k = ramp(s, 0.3, 4), t2 = ramp(s, 3, 6.4); sky(0.7); hills(H, L, R, 0.6); g.fillStyle = '#17131f'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, CLAY, 0.8, 1.6); for (let n = 0; n < 60; n++) { ell(L + rnd(n) * (R - L), H + 12 + rnd(n * 7) * 116, 2 + rnd(n * 3) * 4, 1.6 + rnd(n) * 2); ink(CLAY, 0.28, 0.9); } haze(200, 250, 90, 0.55 + 0.2 * k, '214,130,60'); for (let n = 0; n < 22; n++) coin(200 + (rnd(n * 5) - 0.5) * 78 * (1 - (n / 22) * 0.6), 272 - (n / 22) * 30, 6.4);
      const br = (P, w, kk, c) => { const M = P.length - 1, m = cl(kk) * M, Q = []; for (let n = 0; n <= m; n++) Q.push(P[n]); const n = Math.floor(m); if (n < M) Q.push([lerp(P[n][0], P[n + 1][0], m - n), lerp(P[n][1], P[n + 1][1], m - n)]); if (Q.length > 1) { path(Q); ink(c, 1, w); path(Q); ink('40,20,26', 1, w * 0.6); } }; const C = '206,96,78'; [[[200, H], [196, 196], [202, 222], [198, 254]], [[200, H], [178, 188], [160, 220], [166, 254]], [[200, H], [222, 190], [244, 218], [236, 256]], [[200, H], [152, 178], [112, 206], [96, 246]], [[200, H], [250, 180], [292, 208], [306, 250]]].forEach((P) => br(P.slice().reverse(), 6.4, k, C));
      const u = cl((k - 0.7) * 3.3); br([[200, H + 2], [204, 132], [196, 104]], 9, u, C); const B = [[[198, 112], [168, 84], [128, 76], [84, 92]], [[198, 106], [186, 64], [152, 38], [118, 30]], [[197, 104], [214, 58], [248, 36], [286, 32]], [[200, 116], [240, 88], [286, 84], [326, 102]], [[196, 104], [200, 60], [196, 24]]]; B.forEach((P, m) => { br(P, 4.6, t2, C); for (let n = 0; n < P.length - 1; n++) for (const v of [0.25, 0.6, 0.9]) { if (t2 * (P.length - 1) < n + v) continue; const x = lerp(P[n][0], P[n + 1][0], v), y = lerp(P[n][1], P[n + 1][1], v), a = Math.atan2(P[n + 1][1] - P[n][1], P[n + 1][0] - P[n][0]) + (v === 0.6 ? 1.2 : -1.2); seg(x, y, x + Math.cos(a) * 11, y + Math.sin(a) * 11, FAIR, 0.95, 1.6); } });
      [[84, 122], [330, 130], [140, 100], [262, 112]].forEach(([x, y], n) => { const q = ramp(s, 4.4 + n * 0.4, 6.4 + n * 0.4); light(lerp(x + (x < 200 ? -70 : 70), x, q), lerp(H - 10, y, q), 6, LAMP, 1 - 0.4 * q); if (q > 0.9) for (let m = 0; m < 3; m++) { const a = m * 2.1 + n; seg(x + Math.cos(a) * 15, y + Math.sin(a) * 15, x + Math.cos(a) * 4, y + Math.sin(a) * 4, RED, 0.95, 1.7); } });
    },
    flee({ s, now }) {
      const H = 206, q = cl(s / 7.4), f = (t) => [lerp(40, 372, t), 250 - 26 * t + Math.sin(t * 5) * 5]; scene(H, 0.9, 0.8); smoke(-10, 220, 90, now + 6, 1, '120,30,36'); smoke(40, 200, 60, now + 2, 0.8, '40,20,30'); for (let n = 0; n < 5; n++) coin(8 + n * 13, 262 + (n % 2) * 6, 5.4, 0.9); road((t) => f(lerp(-1.3, 1.5, t)), (t) => 15, { n: 44 }); haze(380, 170, 130, 0.3 + 0.5 * q); for (let n = 0; n < 6; n++) { const [x, y] = f(0.3 + n * 0.125), on = cl((q * 1.02 - (0.27 + n * 0.125)) * 9); box(x - 8, y - 38, 16, 22, '#25345e', LAMP, 0.9, 1.1); lamp(x + 2, y - 38, 0.62, now + n, on); haze(x, y - 46, 30, 0.6 * on); } const [x, y] = f(lerp(0.05, 0.98, q)); K.feet(f(0.05)[0], x, y + 4, 1, 0.45, TIM); tim(x, y - 8 - step(now * 1.4, q < 1), 8, now);
    },
    hold({ s, now }) {
      const H = 224, k = ramp(s, 1, 5), g1 = ramp(s, 5, 6.8); scene(H, 0.9, 0.4); for (let r = 3; r >= 0; r--) { g.beginPath(); g.ellipse(200, 150 - r * 13, 170 + r * 26, 40 + r * 5, 0, Math.PI, TAU); g.lineTo(370 + r * 26, 190); g.lineTo(30 - r * 26, 190); g.closePath(); fill(r % 2 ? '#1b274a' : '#202d55'); ink(LAMP, 0.7, 1.2); for (let n = 0; n < 9; n++) { const a = Math.PI * (1.08 + n * 0.105); light(200 + Math.cos(a) * (174 + r * 26), 146 - r * 13 + Math.sin(a) * (42 + r * 5) , 4, WARM, 0.35 + 0.65 * ramp(s, 4.6 + r * 0.3, 6 + r * 0.3)); } } ell(200, 236, 210, 56); fill('#2b3150'); ink(FAIR, 0.8, 1.4); 
      haze(306, 212, 90, 0.8 + 0.2 * g1); if (g1 < 1) glory(306, 214, 9, now, 1); smoke(200, 232, 60, now + 4, 1 - k * 0.8, '130,34,38'); const x = lerp(82, 292, k); K.shield(82, 250, 0.8, 1.35); tim(x, 226 - step(now, k > 0 && k < 1) , lerp(7.6, 10, g1), now); if (g1 > 0) { rays(x, 226, 16, 50, now, g1); haze(x, 226, 80, 0.7 * g1); }
    },
    pilate({ s, now }) {
      const H = 222, k = ramp(s, 1.2, 4); scene(H, 0.7, 0.3); box(230, H - 128, 400, 128, '#1a2444', LAMP, 0.8, 1.4); for (const x of [252, 312, 372, 432, 492]) column(x, H - 40, 15, 88); for (let n = 0; n < 4; n++) box(236 + n * 9, H - (n + 1) * 10, 400, 10, '#25345e', LAMP, 0.95, 1.2); box(326, H - 70, 30, 30, '#4a2f5e', GOLD, 1, 1.3); box(350, H - 94, 8, 54, '#4a2f5e', GOLD, 1, 1.3); ell(340, H - 73, 8, 2.8); ink(GOLD, 1, 2.4); light(306, H - 50, 8, '176,140,236', 1); for (const x of [204, 226]) K.spear(x, H + 6, 92, 0); light(196, H - 12, 5.6, RED, 1); light(236, H + 12, 5.6, RED, 1); haze(118, 206, 130, 0.5 + 0.4 * k); if (k > 0.2) rays(118, 210, 16, 50, now, k); glory(118, 210, 10, now); speak(118, 210, now, k, GOLD, -0.35, 90); people([[24, 246, 1], [50, 256, 2], [84, 262, 3], [150, 264, 4], [-10, 254, 5]], now, 1, 5.4, LAMP);
    },
    until({ s, now }) {
      const k = ramp(s, 3.4, 7.6), H = 214; sky(1 - 0.5 * k); dawn(0.8 * k); haze(290, 120, 260 * k, 0.9 * k); K.clouds(0.8 * (1 - 0.6 * k), 60 * k); hills(H, L, R, 1); ground(H, 0.6); house(120, H + 14, 128, 92, 0.8); box(90, H - 84, 62, 6, '#5a4030', CLAY, 1, 1.1); lamp(118, H - 84, 0.95, now); tim(150, H - 91, 7.6, now); moon(lerp(150, 34, cl(s / 5)), lerp(20, 118, cl(s / 5)), 1 - ramp(s, 3.4, 5)); if (k > 0.1) { rays(290, 120, 20, 110, now, k); light(290, 120, 13 * k, '255,240,206', k); } cloths(192, H + 14, 34, 2, ['#d6d2cc', '#c6c2be']);
    },
    light({ s, now }) {
      const k = ramp(s, 0.4, 3.6); sky(0.7); haze(200, 40, 330, 0.9 * k); haze(200, 40, 150, 1 * k, '255,244,214'); for (let n = 0; n < 44; n++) { const a = (n / 44) * TAU + now * 0.02, r0 = 62 + (n % 3) * 7, r1 = r0 + 44 + (n % 4) * 28; seg(200 + Math.cos(a) * r0, 40 + Math.sin(a) * r0, 200 + Math.cos(a) * r1, 40 + Math.sin(a) * r1, GOLD, 0.6 * k, 1.3); } poly([[L, 246], [-60, 216], [40, 196], [116, 176], [160, 172], [240, 172], [288, 178], [366, 198], [470, 218], [R, 246], [R, 500], [L, 500]], '#1a2546', GOLD, 0.8, 1.4); g.beginPath(); for (let n = 0; n < 18; n++) { const x = 20 + n * 21; g.moveTo(x, 214 + (n % 3) * 10); g.lineTo(x + 8, 228 + (n % 3) * 12); } ink(PALE, 0.25, 0.9);
      // 各国的王把金带放在地上，没有人能再往上走
      [[96, 226, 0], [140, 216, 1], [260, 216, 2], [306, 226, 3]].forEach(([x, y, n]) => { const q = ramp(s, 2 + n * 0.4, 5 + n * 0.3), X = lerp(x < 200 ? x - 130 : x + 130, x, q), e = x < 200 ? 1 : -1; light(X, y + 26 - step(now + n, q > 0 && q < 1), 7, '176,140,236', 1); const d = ramp(s, 5 + n * 0.2, 6.4 + n * 0.2); ell(lerp(X + e * 14, X + e * 22, d), lerp(y + 30, y + 14, d), 9, 3.2); ink(GOLD, 1, 2.4); }); [[60, 278], [170, 274], [214, 280], [336, 278]].forEach(([x, y], n) => light(x, y, 5.6, WARM, 1));
    },
    rich({ s, now }) {
      const H = 214, k = ramp(s, 0.8, 4.4), u = ramp(s, 3.6, 7); scene(H, 0.9, 0.7); haze(260, -20, 230, 0.8 * u); table(108, 204, 134, 30); chest(76, 201, 52, 32, { open: 0.8, glow: 0.7 * (1 - k) }); for (let n = 0; n < 26; n++) { const q = cl(k * 1.9 - rnd(n) * 0.9), t = ease(q), bx = 124 + (n % 6) * 9, by = 199 - Math.floor(n / 6) * 5; const x = bx + t * (60 + rnd(n * 3) * 330) * -1 + t * 40, y = by - Math.sin(t * Math.PI) * 60 + t * 40; coin(x, y, 5.2, 1 - ramp(t, 0.6, 1)); } for (let n = 0; n < 6; n++) { const t = (now * 0.4 + n / 6) % 1; path([0, 1, 2, 3, 4].map((m) => [240 - t * 260 + m * 14, 130 + n * 16 + Math.sin(m + n) * 3])); ink(PALE, 0.5 * Math.sin(Math.PI * t) * (1 - u), 1); }
      light(150, 238, 7.4, LAMP, 1 - u); light(lerp(150, 206, u), 238, 7.8, WARM, u); for (let n = 0; n < 10; n++) wheat(250 + n * 8, 250 + (n % 3) * 5, 52 * lerp(0.35, 1, u), now, 0.3 + 0.7 * u); tree(368, 236, 120, now); for (const [a, b] of [[340, 152], [360, 138], [384, 150], [372, 162]]) { ell(a, b, 4.4 * u, 5 * u); fill('#d6785a'); ink(FAIR, u, 1); } flow((t) => [lerp(260, 300, t) + Math.sin(t * 6) * 30, lerp(-60, 220, t)], now, { n: 14, k: u, sp: 0.2 });
    },
    base({ s, now }) {
      const H = 236, q = cl((s - 0.4) / 5.4) * 6; scene(H, 0.9, 0.6); box(12, H - 84, 96, 84, '#1b2747', PALE, 0.95, 1.4); box(6, H - 91, 108, 8, '#24325a', PALE, 0.95, 1.1); box(40, H - 60, 42, 60, 'rgba(250,196,110,0.5)', CLAY, 1, 1.3); for (let n = 0; n < 6; n++) if (q < n + 0.2) { const a = 48 + (n % 3) * 13, b = H - Math.floor(n / 3) * 24; n % 2 ? sack(a, b, 0.62) : jar(a, b, 22); } elder(112, H - 8, 7.4, now);
      const S = [[256, 0], [300, 0], [344, 0], [256, 1], [300, 1], [344, 1]]; S.forEach(([x, r], n) => { const u = cl(q - n), v = cl((u - 0.75) * 4), X = lerp(118, 176, Math.min(1, u * 1.4)); if (u > 0 && u < 0.8) (n % 2 ? sack(X, H + 16 - Math.sin(u * 3) * 6, 0.62) : jar(X, H + 16 - Math.sin(u * 3) * 6, 22)); if (v > 0) fade(v, () => { box(x - 22, H - 2 - (r + 1) * 20 - (1 - v) * 16, 44, 20, '#6b5a3e', GOLD, 1, 1.5); for (let m = 0; m < 3; m++) seg(x - 14 + m * 11, H - 14 - r * 20, x - 8 + m * 11, H - 11 - r * 20, GOLD, 0.6, 0.9); }); }); [[172, 266], [196, 254], [214, 270], [148, 272]].forEach(([x, y], n) => turn(x, y, 5.8, cl(q - n * 1.2 - 0.6)));
      const w = ramp(s, 6, 7.6); haze(300, 150, 130, 0.8 * w); fade(w, () => { tileHouse(300, H - 42, 116, 72, 1); });
    },
    guard({ s, now }) {
      const H = 224, k = ramp(s, 1, 3); hall(H); shelf(72, 92, 74); lamp(76, 91, 1, now); chest(172, H, 104, 56, { open: 1 - 0.96 * k, glow: 1 }); if (k < 0.96) letter(172, lerp(H - 82, H - 54, k), 48, 0, 1.2); haze(172, H - 40, 90, 0.5); tim(lerp(92, 246, ramp(s, 2.4, 4)), 208, 8.8, now); door(346, H, 52, 108, { open: 1 - ramp(s, 4, 5.4), glow: 0.3 }); const a = 1 - ramp(s, 4.4, 5.6); [[368, 236], [388, 220]].forEach(([x, y], n) => { light(x, y, 6.4, RED, 0.3 + 0.7 * a); speak(x - 10, y - 8, now + n, a, RED, Math.PI, 74); });
    },
    grace({ s, now }) {
      sky(1); moon(64, 38, 0.8, 214); hills(204, L, 120, 0.6); water(0, 9, 0.02, 204); ephesus(238, 212, 1.05, { lit: 0.4 + 0.6 * ramp(s, 1, 5) }); g.fillStyle = '#1b274a'; { const C = [[432, 198], [444, 210], [470, 219], [492, 236], [536, 247], [570, 266], [628, 280], [700, 300]]; path([[R * 2, 198], ...C, [R * 2, 300]]); g.closePath(); g.fill(); path([[R * 2, 198], ...C]); ink(LAMP, 0.8, 1.2); } /* 有坡度的海岸 */ const k = ramp(s, 0.4, 4.6); haze(238, 90, 240, 0.65 * k); for (let n = 0; n < 60; n++) { const t = (now * 0.06 + rnd(n * 3)) % 1, x = 60 + rnd(n) * 360 + Math.sin(now * 0.5 + n) * 7, y = -60 + t * 250; if (n / 60 > k) continue; ell(x, y, 1.9, 1.9); fill(`rgba(255,226,158,${0.95 * Math.sin(Math.PI * t)})`); } tim(152, 216, 6.4, now); [[180, 218], [206, 220], [236, 218], [262, 220], [292, 218], [320, 220]].forEach(([x, y], n) => turn(x, y, 5, ramp(s, 2 + n * 0.4, 3.4 + n * 0.4))); voyage(lerp(40, 82, cl(s / 8)), 246, 0.6, now); water(6, 9, 0.02, 204);
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
