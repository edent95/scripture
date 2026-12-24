// 《楞伽经》第 6 页（第五品「如来是常还是无常」）的画面。说法和零件照第 5 页（lankavatara-sutra-5.js 开头）。
// 佛 = 莲花座上的金光；外道 = 青光；造出来的东西照经文：瓶子、布、草、木、砖；兔子、马的角只画虚线（从来没有过）。
import { ASK, BODHI, GOLD, JADE, L, LAMP, OCHRE, PALE, R, RED, RND, TAU, WHITE, cl, lanka, lerp, makeFilm, ramp, starts } from './lankavatara-sutra-5.js';

export const BEATS = [
  { at: '如来是常的，还是无常的', set: 'ask', dur: 6, p: {} },
  { at: '两种说法都会带来过失', set: 'neither', dur: 7.5, p: {} },
  { at: '就跟外道说的', set: 'maker', dur: 7.5, p: {} },
  { at: '像瓶子、布、草、木、砖', set: 'made', dur: 8.5, p: {} },
  { at: '拿虚空来说', set: 'space', dur: 7, p: {} },
  { at: '兔子头上的角', set: 'horns', dur: 8, p: {} },
  { at: '无论如来出世还是不出世', set: 'stands', dur: 8.5, p: {} },
  { at: '整个世界都是由分别心生出来的', set: 'born', dur: 7.5, p: {} },
  { at: '有了两边', set: 'wall', dur: 8, p: {} },
  { at: '只要还在立论', set: 'dispute', dur: 7, p: {} },
  { at: '看清一切只是自心', set: 'quiet', dur: 7, p: {} },
];

/** 兔、马、蛇、鱼：后面断食肉品也用。脚底在 (x, y)，dir 1 头朝右 */
export const beasts = (K, S) => {
  const { at, ell, fill, g, ink, path } = K, { T } = S, { sh } = T, { lerp } = { lerp: (a, b, k) => a + (b - a) * k };
  const hare = (x, y, k, dir = 1, a = 1) => T.veil(a, () => at(x, y, 0, () => { g.scale(k * dir, k); for (const [e, c] of [[-6, '#8a7a6a'], [0, '#a8967e']]) at(24 + e, -34, -0.42 + e * 0.02, () => { ell(0, -14, 4.2, 15); fill(c); ink('244,226,196', 1, 1); ell(0.6, -13, 1.6, 10); fill('#c89a8a'); }); sh('M-28 0 C-44 -6 -42 -30 -20 -34 C-6 -37 6 -32 12 -26 C14 -36 24 -42 33 -38 C43 -33 43 -23 36 -19 C30 -16 26 -15 23 -11 L25 -3 L31 0 L16 0 L11 -9 L-4 -6 L2 0 Z'); fill('#a8967e'); ink('244,226,196', 1, 1.2); ell(-34, -12, 5.4, 5); fill('#f0e6d2'); g.beginPath(); g.arc(-18, -12, 12, -2.6, 0.2); ink('110,90,72', 0.8, 1.1); ell(32, -30, 1.5, 1.5); fill('#241c1c'); }));
  const snake = (x, y, k, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const w = Math.sin(T.now * 1.6) * 2; for (const [c, lw] of [['200,170,96', 7], ['88,96,54', 5]]) { g.beginPath(); g.moveTo(-46, -2); g.bezierCurveTo(-34, -16 + w, -24, 8, -10, -3); g.bezierCurveTo(2, -14 - w, 10, 6, 22, -4); g.quadraticCurveTo(32, -12, 34, -22); ink(c, 1, lw); } ell(37, -24, 6.4, 4); fill('#58603a'); ink('200,170,96', 1, 1); });
  const fish = (x, y, k, dir = 1, rot = 0, c = '#5a86b0') => at(x, y, rot, () => { g.scale(k * dir, k); sh('M-20 0 C-10 -11 12 -11 22 0 C12 10 -10 10 -20 0 Z'); fill(c); ink(LAMP, 1, 1); path([[-18, 0], [-30, -8], [-27, 0], [-30, 8]]); g.closePath(); fill(c); ink(LAMP, 1, 1); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(-8 + n * 5.4, 0, 4, -1.1, 1.1); ink(LAMP, 0.5, 0.7); } ell(15, -2, 1.3, 1.3); fill('#141a2c'); });
  const horse = (x, y, k, dir = 1, c = '#7a5a44') => at(x, y, 0, () => { g.scale(k * dir, k); for (const d of ['M-22 -28 L-14 -14 L-17 0 L-11 0 L-6 -15 L-9 -28 Z', 'M10 -28 L14 -13 L11 0 L17 0 L21 -14 L22 -30 Z']) { sh(d); fill('#553e30'); ink('240,214,176', 0.8, 1); } { const w = Math.sin(T.now * 1.3) * 2; g.beginPath(); g.moveTo(-35, -42); g.bezierCurveTo(-46, -38, -44 + w, -20, -48 + w, -10); ink('60,42,34', 1, 5); } sh('M-33 -45 C-20 -51 4 -46 18 -49 C25 -57 29 -70 39 -80 L42 -88 L47 -80 C55 -75 62 -66 66 -60 C65 -54 59 -53 54 -57 C48 -61 46 -58 44 -52 C41 -42 36 -33 30 -28 L30 -14 L28 0 L22 0 L22 -14 L19 -25 C4 -21 -12 -21 -21 -26 L-26 -14 L-23 0 L-29 0 L-33 -14 L-34 -28 C-40 -34 -39 -42 -33 -45 Z'); fill(c); ink('240,214,176', 1, 1.2); for (let n = 0; n < 8; n++) { const u = n / 7; g.beginPath(); g.moveTo(lerp(41, 17, u), lerp(-82, -50, u)); g.quadraticCurveTo(lerp(32, 10, u), lerp(-80, -50, u), lerp(31, 9, u), lerp(-70, -40, u)); ink('60,42,34', 1, 2.6); } ell(50, -70, 1.4, 1.4); fill('#1c1416'); });
  return { hare, snake, fish, horse };
};

const sets = (K) => {
  const { g, at, clouds, ell, fill, ink, light, moon, path, seg, sky } = K;
  const S = lanka(K), { T, M, dash, deep, court, scenery, flowDots } = S, { veil, flood, glow, tree, ground, hills, box } = T, Z = beasts(K, S);
  /** 一根粗石柱，y 是脚。fall 塌掉多少 */
  const pillar = (x, y, w, h, fall = 0) => { const n0 = 6; for (let n = 0; n < n0; n++) { const k = cl(fall * 2.2 - (n0 - 1 - n) * 0.2), v = y - (n * h) / n0, dx = [-30, 26, -52, 4, 46, -12][n] * k; at(x + dx, lerp(v, y + [4, 10, 12, 22, 24, -12][n], k * k), (RND[n + 17] - 0.5) * 2.4 * k, () => { path([[-w - 2 + (n % 3) * 3, 0], [-w - 3 + (n % 2) * 6, -h / n0 * 0.55], [-w + 5, -h / n0 + 1], [-w * 0.1, -h / n0 - 1], [w - 6 + (n % 2) * 3, -h / n0 + 2], [w + 2 - (n % 3) * 3, -h / n0 * 0.5], [w - 1, 0]]); g.closePath(); fill(fall > 0 ? '#6a5a4c' : '#5a5f7c'); ink(PALE, 0.95, 1.2); for (let m = 0; m < 4; m++) seg(-w * 0.7 + m * w * 0.45, -4 - RND[m + n] * 8, -w * 0.5 + m * w * 0.45, -8 - RND[m + n] * 8, PALE, 0.35, 0.8); }); } if (fall > 0.1) for (let n = 0; n < 26; n++) { const v = cl(fall * 1.5 - RND[n] * 0.4); ell(x + (RND[n + 40] - 0.5) * 130 * v, y + RND[n + 120] * 26 - RND[n + 80] * h * (1 - v), 2, 1.6); fill(`rgba(200,170,136,${0.8 * v})`); } };
  const cloth = (x, y, w, h, un) => { seg(x - w * 0.64, y + 78, x - w * 0.64, y - 4, OCHRE, 1, 3); seg(x + w * 0.64, y + 78, x + w * 0.64, y - 4, OCHRE, 1, 3); seg(x - w * 0.72, y, x + w * 0.72, y, OCHRE, 1, 2.4); M.cloth(x, y, w, h, un); };
  return M.stage({
    ask: (t) => M.near(lerp(1, 1.28, t(0, 0.8)), 205, 172, () => court(-1, 1)),
    // 左边搬不动的石柱（常），右边塌成碎石的柱子（无常），佛的光两边都不靠
    neither: (t) => { sky(1); hills(196); ground(206, '#1f2840', 0.06); pillar(66, 232, 25, 150); pillar(334, 232, 25, 150, t(0.25, 0.8)); T.enthroned(200, 214, 118, lerp(0.5, 1, t(0, 0.5))); },
    // 外道指着天上：那里有一个从来不变的造物之因，万物都从它来。只有虚线
    maker: (t) => { sky(1); hills(206); ground(214, '#1b2a34', 0.05); const k = t(0, 0.3), a = t(0.3, 0.9); g.save(); g.translate(224, 74); dash(() => { g.beginPath(); g.moveTo(-50, 24); g.bezierCurveTo(-78, 16, -70, -18, -44, -14); g.bezierCurveTo(-40, -48, 6, -54, 16, -30); g.bezierCurveTo(48, -42, 66, -12, 50, 2); g.bezierCurveTo(74, 12, 60, 34, 40, 28); g.bezierCurveTo(20, 42, -34, 40, -50, 24); g.closePath(); fill(`rgba(244,240,228,${0.1 * k})`); ink(WHITE, k, 2.2); }, [6, 5]); g.restore(); const things = [[132, 218, () => tree(0, 0, 0.6)], [206, 232, () => T.hut(0, 0, 1)], [276, 218, () => T.crag(0, 4, 70, 46, '#3a3e62')], [344, 236, () => Z.hare(0, 0, 0.7)]]; things.forEach(([x, y, f], n) => { const q = ramp(a, n * 0.18, 0.45 + n * 0.18); dash(() => { path([[210 + n * 10, 114], [lerp(210 + n * 10, x, q), lerp(114, y - 40, q)]]); ink(WHITE, 0.75 * k, 1.4); }, [3, 4]); veil(q, () => at(x, y, 0, f)); }); M.ask(52, 238); flowDots(62, 226, 172, 96, ASK, k, 11, 12); },
    // 瓶子裂了，布散了线，草枯了，木头朽了，砖碎了
    made: (t) => { sky(1); hills(150); flood('#26283c', 158); seg(L, 158, R, 158, PALE, 0.5, 1); T.grass(170, 290, 40); const k = (n) => t(0.12 + n * 0.14, 0.34 + n * 0.14);
      const pot = k(0); if (pot < 0.05) M.pot(66, 226, 66); else { for (const [dx, r, pts] of [[-20, -0.5, [[-16, 0], [-20, -26], [-4, -34], [2, -10], [8, 0]]], [14, 0.4, [[-14, 0], [-4, -30], [14, -24], [18, 0]]], [36, 1, [[-8, 0], [-6, -12], [8, -10], [10, 0]]]]) at(66 + dx * pot, 226 + 4 * pot, r * pot, () => { path(pts); g.closePath(); fill('#8a5434'); ink(GOLD, 1, 1.2); }); }
      cloth(162, 132, 62, 78, k(1) * 0.86);
      for (let n = 0; n < 17; n++) { const q = k(2), x = 222 + n * 3.2, h = 38 + RND[n] * 20, b = (RND[n + 20] - 0.5) * 16 + q * (n % 2 ? 26 : -20); g.beginPath(); g.moveTo(x, 224); g.quadraticCurveTo(x + b * 0.2, 224 - h * 0.7, x + b, 224 - h * (1 - q * 0.55)); ink(q > 0.5 ? '176,142,92' : JADE, 1, 1.8); }
      { const q = k(3); at(326, 206, -0.06, () => { path([[-34, 8], [-34, -9], [30, -10 + q * 6], [34 - q * 12, -2], [32 - q * 6, 8]]); g.closePath(); fill(q > 0.5 ? '#4a3c34' : '#7a5636'); ink(OCHRE, 1, 1.3); ell(-34, 0, 5, 8.6); fill('#a07a54'); ink(OCHRE, 1, 1); for (let n = 0; n < 7 * q; n++) { ell(-20 + n * 7.4, -3 + (n % 3) * 3.4, 3, 2); fill('#1c1620'); } }); }
      { const q = k(4); for (let n = 0; n < 5; n++) { const r = n > 2 ? 1 : 0, x = 282 + (n % 3) * 28 + r * 14, y = 262 - r * 13; at(x + (RND[n] - 0.5) * 26 * q, y, (RND[n + 3] - 0.5) * 1.1 * q, () => { box(-13, -12, 26, 12, '#8a4a36', '236,170,130', 1, 1.1); if (q > 0.4) { path([[-4, -12], [2, -6], [-3, 0]]); ink('30,18,18', 1, 2); } }); } } },
    // 云来云去，天空还是天空
    space: (t) => { sky(1); const k = t(0.05, 0.85); clouds(1, lerp(0, 330, k)); g.save(); g.translate(0, 92); clouds(0.9, lerp(20, 380, k)); g.restore(); hills(240, 0.9); flood('#141d33', 246); tree(120, 262, 0.4); tree(300, 266, 0.46); glow(200, 110, 200, LAMP, 0.16 * k); light(214, 262, 4.6, LAMP, 1); },
    // 兔子和马；青光给它们画上角，虚线的角又散掉
    horns: (t) => { sky(1); hills(164); flood('#1f3a38', 172); T.grass(180, 290, 120); tree(-60, 190, 0.9); tree(480, 190, 0.9); Z.hare(98, 262, 1.25); Z.horse(256, 254, 1.45); const a = t(0.15, 0.4); dash(() => { for (const [x, y] of [[128, 214], [139, 218]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 12, x + 10, y - 40); ink(WHITE, a, 2.2); } for (const x of [314, 325]) { g.beginPath(); g.moveTo(x, 134); g.quadraticCurveTo(x + 18, 116, x + 10, 84); ink(WHITE, a, 2.2); } }, [4, 4]); M.ask(26, 226); flowDots(38, 216, 126, 190, ASK, a, 9, 14); },
    // 佛出现、又不在了；地上那一片光一直都在
    stands: (t) => { const v = t(0, 1), a = Math.sin(Math.PI * cl(t(0.1, 0.72))), day = Math.sin(Math.PI * cl(t(0.05, 0.75))); sky(1 - day * 0.8); K.dawn(0.65 * day); hills(170); flood('#1d2c38', 178); T.grass(188, 290, 80); tree(52, 206, 0.9, { bloom: day }); tree(348, 206, 0.9, { bloom: day }); glow(200, 222, 150, GOLD, 0.7); for (let n = 0; n < 5; n++) { ell(200, 232, 118 - n * 22, 24 - n * 4.6); fill(`rgba(255,226,158,${0.18 + n * 0.1})`); } for (let n = 0; n < 60; n++) { const q = RND[n] * TAU, d = Math.sqrt(RND[n + 60]); seg(200 + Math.cos(q) * d * 140, 234 + Math.sin(q) * d * 26, 201 + Math.cos(q) * d * 140, 227 + Math.sin(q) * d * 26, BODHI, 0.8, 1); } T.enthroned(200, 204, 104, a); for (let n = 0; n < 4; n++) light(132 + n * 46, 264 + (n % 2) * 6, 4, LAMP, 1); if (v > 0.8) moon(300, 60, t(0.8, 0.95)); },
    // 分别心的海里升起虚线的世界；金光没有一根线连着海
    born: (t) => { sky(1); const top = deep(196, { amp: 6, rows: 12, seeds: 0.8 }), k = t(0.08, 0.65); for (const [x, y, z] of [[70, 128, 0.62], [322, 126, 0.66], [-110, 130, 0.7], [500, 130, 0.7]]) { for (let n = 0; n < 6; n++) { const X = x - 25 + n * 10, pts = []; for (let v = 0; v <= 1.001; v += 0.1) pts.push([X + Math.sin(v * 6 + T.now * 1.4 + n) * 4, lerp(top(X), y + 20, v * k)]); path(pts); ink(LAMP, 0.6, 1.3); } at(x, y, 0, () => veil(k, () => M.faint(1, () => scenery(z), 0.95))); } T.buddha(200, 84, 1.1, 1); glow(200, 84, 130, GOLD, 0.4 * t(0.4, 0.9)); },
    // 一道石墙把水分成两边；墙沉下去，本来是同一片水
    wall: (t) => { const k = t(0.42, 0.9), a = t(0.02, 0.32); sky(1); hills(128); moon(200, 58, k); deep(138, { amp: lerp(3, 0.4, k), rows: 15 }); veil(1 - k, () => { g.fillStyle = 'rgba(150,196,255,0.24)'; g.fillRect(L, 139, 200 - L, 200); g.fillStyle = 'rgba(226,130,96,0.24)'; g.fillRect(200, 139, R - 200, 200); }); for (let r = 0; r < 10; r++) { const z = 0.6 + r * 0.13, y = 146 + r * r * 0.95 + r * 6 + k * 170; veil(cl(a * 10 - r) * (1 - ramp(k, 0.5, 1)), () => at(200, y, 0, () => { g.scale(z, z); for (const e of [-1, 1]) { path([[e * 1, 12], [e * 2, -11], [e * 15, -14 + (r % 2) * 3], [e * 27, -8], [e * 31, 12]]); g.closePath(); fill(r % 2 ? '#55506a' : '#4b4760'); ink(PALE, 0.8, 1.1); } })); } light(96, 206, 5.6, LAMP, 1); light(304, 206, 5.6, LAMP, 1); S.glint(200, 144, 262, ramp(k, 0.4, 1)); },
    // 两边争论，线头缠成一团
    dispute: (t) => { sky(1); hills(186); ground(196, '#232034', 0.05); const k = t(0.05, 0.85); M.ask(66, 236); M.ans(334, 236); for (let n = 0; n < 12; n++) { const c = n % 2 ? ASK : '246,168,92', e = n % 2 ? 1 : -1, x0 = n % 2 ? 76 : 324, q = cl(k * 1.4 - n * 0.03), pts = []; for (let u = 0; u <= q + 0.001; u += 0.02) { const w = Math.sin(cl(u * 1.05) * Math.PI); pts.push([x0 + e * u * 210 + Math.sin(u * (13 + n) + n * 2) * 30 * w, lerp(228, 130, Math.sin(u * Math.PI * 0.72)) + Math.cos(u * (15 + n) + n) * 34 * w]); } if (pts.length > 1) { path(pts); ink(c, 0.9, 1.7); } } },
    // 线都放下了，两个人在同一片静水边
    quiet: (t) => { const k = t(0.1, 0.8); sky(1); moon(200, 60, 1); hills(140); deep(150, { amp: lerp(5, 0.25, k), rows: 8 }); path([[L, 226], [60, 214], [200, 222], [340, 214], [R, 226], [R, 700], [L, 700]]); g.closePath(); fill('#22303a'); ink(PALE, 0.7, 1.1); T.grass(228, 290, 60); S.glint(200, 155, 210, k); for (let n = 0; n < 6; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([lerp(110, 290, u), lerp(140 + Math.sin(u * (6 + n * 1.7) + n * 2) * (18 + n * 6), 262 + n * 2.4 + Math.sin(u * 5 + n) * 3, k)]); path(pts); ink(n % 2 ? ASK : '246,168,92', 0.9 * (1 - k * 0.75), 1.6); } M.ask(lerp(66, 140, k), 236); M.ans(lerp(334, 260, k), 236); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
