// 《希伯来书》第 10 章的画面：年年重来的祭物只是影子；基督一次献上，幔子开了；彼此劝勉；严厉的警告；从前受过的苦；不退缩。
// 光色与布景照第 8、9 章。基督的死 = 光熄成空圈，活过来 = 灯再亮；十字架只画两根木头，立在远处，上面没有人。审判只画暗红的火光和软烟。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CORE, SAND } from './legacy/exodus-1.js';
import { covenantProps } from './legacy/exodus-24.js';
import { BLOOD, RND, WARM, WRITER, hebKit, scatter } from './hebrews-8.js';
import { goldRoom, markRoll, marks, skyVeil } from './hebrews-9.js';

export const BEATS = [
  { at: '只有将来美事的影子', set: 'shade', dur: 7.5, p: {} },
  { at: '每年不断献上的同样的祭物', set: 'yearround', dur: 8, p: {} },
  { at: '每年想起罪来', set: 'reminder', dur: 7.5, p: {} },
  { at: '不可能除掉罪', set: 'basinstay', dur: 7, p: {} },
  { at: '却为我预备了身体', set: 'comes', dur: 7.5, p: {} },
  { at: '经卷上写着我的事', set: 'bookroll', dur: 7.5, p: {} },
  { at: '为要立定第二样', set: 'replace', dur: 8, p: {} },
  { at: '我们已经成为圣洁了', set: 'oncebody', dur: 7.5, p: {} },
  { at: '天天站着事奉', set: 'standing', dur: 7.5, p: {} },
  { at: '就在上帝的右边坐下', set: 'sat', dur: 8, p: {} },
  { at: '那些正被成为圣洁的人', set: 'onegift', dur: 7, p: {} },
  { at: '写在他们的心思里', set: 'inside', dur: 7.5, p: {} },
  { at: '不再需要为罪献祭', set: 'cold', dur: 7.5, p: {} },
  { at: '穿过幔子', set: 'opened', dur: 8, p: {} },
  { at: '身体也用清水洗过了', set: 'washed', dur: 7.5, p: {} },
  { at: '毫不动摇', set: 'holdfast', dur: 7.5, p: {} },
  { at: '激发爱心', set: 'kindle', dur: 7.5, p: {} },
  { at: '看见那日子', set: 'gather', dur: 7.5, p: {} },
  { at: '再没有为罪献的祭了', set: 'turned', dur: 7, p: {} },
  { at: '吞灭敌对者的烈火', set: 'fire', dur: 7.5, p: {} },
  { at: '把那使他成为圣洁的立约之血当作平常', set: 'trampled', dur: 7.5, p: {} },
  { at: '伸冤在我', set: 'living', dur: 7, p: {} },
  { at: '像经过一场大争战', set: 'former', dur: 7.5, p: {} },
  { at: '陪着那些受到这样对待的人', set: 'beside', dur: 7.5, p: {} },
  { at: '更好的、长存的家产', set: 'robbed', dur: 8, p: {} },
  { at: '需要的是忍耐', set: 'keepon', dur: 7.5, p: {} },
  { at: '还有一点点时候', set: 'soon', dur: 7.5, p: {} },
  { at: '保全性命的人', set: 'notback', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const CROWD = scatter(26, -400, 800, 228, 270, 121, 24), LOW = scatter(14, 40, 360, 232, 264, 45, 24), FOE = '226,96,78';

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky, light } = K, H = hebKit(K), S = { ...covenantProps(K), scroll: markRoll(K) }, { T, C, L1, P, jesus, priest, folk, dusk, heaven, skyTent, sanctum } = H, { altar, bowl, fade, glow, near, prints, quad, sheep, shrine, view } = T;
  /** 一片字（从右往左写）；heart 是一个人的光里写进了字，q 写了几成 */
  const write = (x, y, w, h, q, c = WARM, a = 1, { rows = 5, seed = 0, lw = 1.3 } = {}) => { if (q <= 0.01) return; const dy = h / rows; g.save(); g.translate(x - w / 2, y + h / 2); g.scale(-1, 1); g.beginPath(); marks(g, w, rows, dy, q, Math.min(dy * 0.2, 2.3), seed + 3); ink(c, a, lw); g.restore(); };
  const heart = (x, y, r, q, now, seed = 0) => { glow(x, y, r * 3.6, 0.6, LAMP); glow(x, y, r * 3.4, 0.9 * q, GOLD); for (const c of [1.75, 1.45]) { glow(x, y, r * c, 1 - q, '214,228,255'); glow(x, y, r * c, q, '255,232,176'); } write(x + r * 0.7, y - r * 0.62, r * 1.36, r * 1.34, q, '92,48,20', 1, { rows: 5, seed, lw: Math.max(1.1, r / 20) }); };
  const step = (now, on, n = 0) => (on ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0);
  const basin = (x, y, k, full = 1) => { bowl(x, y, k, 0); if (full > 0.02) { ell(x, y + 2 * k, 43 * k * (0.5 + 0.5 * full), 9 * k * full); fill('#6e1f2a'); ink(BLOOD, 1, 1.2); } };
  /** 一块泥板，上面记着的 q 几成 */
  const clay = (x, y, z, q, seed = 0) => at(x, y, -0.05, () => { g.scale(z * 1.34, z * 0.84); const D = (d) => { path([[-43, -45 + d], [-20, -50 + d], [24, -47 + d], [33, -36 + d], [41, -33 + d], [45, 8 + d], [50, 45 + d], [8, 50 + d], [-49, 47 + d], [-46, 6 + d]]); g.closePath(); }; D(9); fill('#3a2a28'); ink('240,196,140', 0.7, 1.2); D(0); fill('#6a4e3c'); ink('240,196,140', 1, 1.7); write(33, -40, 64, 80, q, '34,16,16', 1, { rows: 6, lw: 2.8, seed }); write(32, -41, 64, 80, q, '240,140,112', 0.95, { rows: 6, lw: 1.3, seed }); });
  return {
    shade({ s, now }) {
      const k = ramp(s, 0.4, 3.4), d = ramp(s, 3.4, 7); sky(1 - 0.4 * d); K.dawn(0.2 + 0.5 * d); glow(330, 90, 240, 0.35 + 0.6 * d, GOLD); T.far(168, 0.7); T.earth(174, '#4a4350', SAND, 0.6);
      // 右边一棵结满果子的树，影子长长地落到左边的人脚下
      fade(0.8 * k, () => { const D = 'rgb(6,8,20)', B = (x0, y0, x1, y1, w) => { seg(x0, y0, x1, y1, '6,8,20', 1, w); }; g.beginPath(); g.moveTo(322, 212); g.lineTo(196, 219); g.lineTo(196, 225); g.lineTo(322, 222); g.closePath(); fill(D); for (const [a, b, w] of [[150, 202, 5], [120, 240, 5], [90, 221, 5]]) B(200, 222, a, b, w); for (let n = 0; n < 62; n++) { const a = n * 2.39996, q = Math.sqrt((n + 3) / 65), x = 104 + Math.cos(a) * q * 100, y = 221 + Math.sin(a) * q * 28; if (n % 3 === 0) B(lerp(196, x, 0.35), lerp(222, y, 0.35), x, y, 2); g.save(); g.translate(x, y); g.rotate(a); ell(0, 0, 9, 3.6); fill(D); g.restore(); } }); fade(0.22 + 0.78 * d, () => P.tree(326, 218, 150, 1, d, now)); folk([[60, 214, 1], [96, 224, 2], [132, 212, 3], [80, 240, 4], [156, 236, 5]], now, 0.55 + 0.45 * d, 5.6);
    },
    yearround({ s, now }) {
      // 坛边的队伍没有头：羊一只接一只，坛脚一年添一道刻痕
      dusk(128, 0.36); const V = near({ x: 110, y: 236, k: 23 }); T.smoke(110, 146, 150, 54, now, 0.9); altar(V, 0, 0, now, { poles: 0, fire: 0.85 }); for (let n = 0; n < 9; n++) { const x = 196 + (((n * 66 - s * 26) % 594) + 594) % 594; const a = cl((x - 196) / 30); fade(a, () => { sheep(x + 18, 240, 0.86, s * 5 + n, 0); if (n % 2) priest(x - 14, 220 - step(now, 1, n), 6, now); else light(x - 14, 222 - step(now, 1, n), 5, LAMP, 1); }); } const N = Math.floor(4 + s * 1.7); P.rock(252, 284, 330, 26); for (let n = 0; n < N; n++) seg(110 + n * 14, 262, 112 + n * 14, 276, WARM, 0.9, 2); priest(38, 232, 7, now);
    },
    reminder({ s, now }) {
      // 刚抹干净的泥板，一到时候又写满；下面的人跟着又暗下去
      dusk(172, 0.2); const c = s * 0.3 + 0.25, u = c % 1, q = s >= 7.4 ? 1 : u < 0.3 ? 1 - u / 0.3 : ramp(u, 0.42, 0.95); K.moon(lerp(40, 360, (s * 0.3 + 0.7) % 1), 42, 0.9, 0); P.rock(200, 222, 250, 40); clay(200, 136, 1.34, q, 40); folk(LOW, now, 1 - 0.65 * q, 5.4); if (u < 0.3 && s < 7.4) glow(200, 136, 110, 0.7 * (1 - u / 0.3), GOLD);
    },
    basinstay({ s, now }) {
      dusk(160, 0.24); P.rock(222, 246, 300, 52); quad([[96, 178], [328, 170], [352, 206], [80, 214]], '#c9c1b2', '240,232,212', 1, 1.6); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(96 + n * 38, 178 - n * 1.3); g.quadraticCurveTo(92 + n * 42, 194, 82 + n * 45, 213 - n * 1.4); ink('110,104,112', 0.5, 1); }
      // 白麻布上一片黑渍：一盆盆倒上去，流走了，黑渍还是那么大
      for (let m = 0; m < 9; m++) { const a = m * 2.4, r = 5 + m * 2.6; g.save(); g.translate(224 + Math.cos(a) * r * 1.3, 192 + Math.sin(a) * r * 0.36); g.scale(1, 0.4); glow(0, 0, 24, 0.75, '24,14,28'); g.restore(); } const c = (s * 0.42) % 1, pour = s < 6.6 && c > 0.2 && c < 0.8; if (pour) { T.stream(170, 118, 214, 186, '140,56,62', 4, now); const u = (c - 0.2) / 0.6; ell(224, 192, 20 + u * 70, 5 + u * 13); ink('206,84,84', 0.9 * (1 - u), 2); } at(152, 112, pour ? 0.7 : 0.1, () => basin(0, 0, 0.5, pour ? 0.4 : 1)); priest(116, 100, 8, now); for (let m = 0; m < 1 + Math.floor(s * 0.42); m++) basin(40 + m * 30, 262, 0.26, 0);
    },
    comes({ s, now }) {
      const k = ramp(s, 1.6, 6.4), f = 1 - ramp(s, 0.4, 3); sky(1); glow(236, -40, 300, 0.7, GOLD); T.far(146, 0.7); T.earth(152, '#2a2438', SAND, 0.55); altar(near({ x: 74, y: 236, k: 15 }), 0, 0, now, { poles: 0, fire: 0.8 * f }); if (f > 0) T.smoke(74, 176, 90, 34, now, 0.7 * f); L1.village(286, 214, 0.86, 0.35, now, 0.3); const x = lerp(236, 236, k), y = lerp(-20, 226, k); for (let n = 0; n < 9; n++) { const t = k - n * 0.045; if (t > 0) light(236, lerp(-20, 226, t), 3 * (1 - n / 10), WARM, 0.6 * (1 - n / 9)); } jesus(x, y, lerp(5, 9, k), now); folk([[204, 246, 1], [274, 250, 2], [300, 240, 3]], now, 0.6 + 0.4 * ramp(s, 5.6, 7), 5);
    },
    bookroll({ s, now }) {
      dusk(196, 0.18); glow(200, 130, 210, 0.6, GOLD); const k = cl((s - 0.4) / 6), X = 200, Y = 134; S.scroll(X, Y, 2, 1); const n = k * 7, r = Math.min(6, Math.floor(n)), u = n - r, rx = X + 118 - 236 * u, ry = Y - 50 + r * 15.5; for (let m = 0; m < r; m++) { const y = Y - 45 + m * 15.5; glow(X + 60, y, 26, 0.3, GOLD); glow(X - 60, y, 26, 0.3, GOLD); glow(X, y, 26, 0.3, GOLD); } if (k < 1) jesus(rx, ry, 7, now); else jesus(200, 230, 10, now); folk([[52, 244, 1], [92, 256, 2], [308, 256, 3], [350, 244, 4]], now, 1, 5.4);
    },
    replace({ s, now }) {
      const k = ramp(s, 0.4, 3.6), q = ramp(s, 3.4, 7); dusk(150, 0.2 + 0.2 * q); fade(1 - 0.86 * k, () => at(0, 14 * k, 0, () => { altar(near({ x: 92, y: 232, k: 16 }), 0, 0, now, { poles: 0, fire: 0.8 * (1 - k) }); bowl(38, 240, 0.4, 1, '238,226,196'); sheep(160, 244, 0.9, 0); })); if (k > 0) ell(98, 238, 74, 10), ink(PALE, 0.35 * k, 1);
      // 右边一块一块立起来的，是一座站得住的门
      const B = [[250, 0], [330, 0], [250, 1], [330, 1], [250, 2], [330, 2], [250, 3], [330, 3]]; if (q > 0) { glow(290, 176, 150, 0.95 * q, GOLD); glow(290, 190, 54, q, CORE); } B.forEach(([x, r], n) => { const u = ease(cl(q * 10 - n)); if (u > 0) quad([[x - 17, 232 - r * 25 - (1 - u) * 40], [x + 17, 232 - r * 25 - (1 - u) * 40], [x + 17, 207 - r * 25 - (1 - u) * 40], [x - 17, 207 - r * 25 - (1 - u) * 40]], '#6d5838', WARM, u, 1.5); }); const u = ease(cl(q * 10 - 8.6)); if (u > 0) quad([[222, 132 - (1 - u) * 40], [358, 132 - (1 - u) * 40], [358, 108 - (1 - u) * 40], [222, 108 - (1 - u) * 40]], '#80683e', WARM, u, 1.7); jesus(200, 238, 8, now, 1 - 0); folk([[36, 262, 1], [70, 268, 2], [150, 264, 3], [250, 264, 4], [340, 262, 5]], now, 0.9, 5);
    },
    oncebody({ s, now }) {
      const off = ramp(s, 0.4, 2.2), on = ramp(s, 3, 6.6); sky(1); K.dawn(0.12 + 0.5 * on); T.far(196, 0.6); T.shape([[L, 330], [L, 214], [60, 212, 130, 176], [200, 150, 270, 176], [340, 212, R, 214], [R, 330]]); g.closePath(); fill('#241d30'); ink(SAND, 0.8, 1.4); P.cross(270, 178, 74, { lit: 0.25 + 0.3 * on, now }); const x = 176, y = 144; if (on > 0) glow(x, y, 60 + 280 * on, 0.75 * on, GOLD); jesus(x, y, 11, now, 1 - off); if (off > 0 && on < 1) ring(x, y, 11, WARM, 0.9 * off * (1 - on), 1.8); jesus(x, y, 11, now, on); LOW.forEach(([u, v], n) => { const q = ramp(on, n * 0.03, 0.45 + n * 0.03); light(u, v + 4, 5.4, LAMP, 1 - q); light(u, v + 4, 5.6, WARM, q); });
    },
    standing({ s, now }) {
      const day = (s * 0.5) % 1, up = Math.max(0, Math.sin(day * Math.PI)); sky(1 - 0.5 * up); K.dawn(0.1 + 0.4 * up); T.far(134, 0.7); { const x = lerp(20, 380, day), y = 130 - Math.sin(day * Math.PI) * 96; glow(x, y, 50, 0.8 * up, GOLD); light(x, y, 8, GOLD, up); } T.earth(140, '#332a3a', SAND, 0.6); const V = near({ x: 254, y: 240, k: 23 }); T.smoke(254, 150, 120, 50, now, 0.4 + 0.5 * up); altar(V, 0, 0, now, { poles: 0, fire: 0.4 + 0.6 * up }); const u = (s * 0.9) % 2, t = u < 1 ? u : 2 - u, x = lerp(64, 172, ease(t)); for (let m = 0; m < 2; m++) prints((q) => [lerp(64, 172, q), 242 + m * 8], 1, '246,152,84', 0.9, 0.08); priest(x, 224 - step(now, 1), 9, now); if (u < 1) bowl(x + 18, 226, 0.26, 1, '238,226,196'); for (let m = 0; m < 1 + Math.floor(s * 0.9); m++) bowl(36 + (m % 5) * 34, 274 - Math.floor(m / 5) * 11, 0.32, 0);
    },
    sat({ s, now }) {
      const k = ramp(s, 0.2, 3), [x, y] = heaven(now, 1); jesus(lerp(60, x, k), lerp(250, y, k) - Math.sin(k * Math.PI) * 22, 10, now); g.fillStyle = 'rgba(20,14,26,0.9)'; g.fillRect(L, 232, R - L, 400); seg(L, 232, R, 232, SAND, 0.7, 1.2);
      // 台阶底下原来立着一片红的，一点一点矮下去，贴到最底下
      for (let n = 0; n < 30; n++) { const X = -190 + n * 27 + (RND[n] - 0.5) * 18, h = 14 + RND[n + 40] * 34, d = ramp(s, 3 + RND[n + 80] * 2, 5.4 + RND[n + 80] * 2), Y = lerp(230 - h * 0.7, 256 + RND[n + 90] * 10, d); if (d < 1) { seg(X + 7, Y + 12, X + 7, Y - 26 * (1 - d), '222,156,96', 1 - d, 1.4); } light(X, Y, 4.6 * lerp(1, 0.7, d), FOE, lerp(1, 0.4, d)); }
    },
    onegift({ s, now }) {
      dusk(166, 0.14); const k = ramp(s, 0.4, 1.8), q = cl((s - 1.8) / 4.6); jesus(200, lerp(40, 128, k), 10, now); quad([[L, 212], [R, 212], [R, 220], [L, 220]], '#4a4458', PALE, 0.9, 1.2); quad([[L, 220], [R, 220], [R, 252], [L, 252]], '#2c2840', PALE, 0.6, 1); if (k > 0) glow(200, 200, 60 + 420 * q, 0.6 * q, GOLD); for (let n = -9; n <= 9; n++) { const on = ramp(q * 9.6 - Math.abs(n), 0, 1); P.lamp(204 + n * 46, 212, 1.02, now, on); }
    },
    inside({ s, now }) {
      dusk(206, 0.14); const q = cl((s - 1) / 5.4); for (let m = 0; m < 14; m++) { const t = (now * 0.24 + m / 14) % 1, x = 200 + Math.sin(m * 2.1) * (90 * (1 - t)); if (q < 1) seg(x - 4, lerp(-40, 90, t), x + 4, lerp(-37, 93, t), WARM, 0.9 * Math.sin(Math.PI * t), 1.8); } heart(200, 138, 58, q, now, 70); [[58, 172], [342, 176]].forEach(([x, y], n) => heart(x, y, 27, ramp(s, 4 + n * 0.6, 6.6 + n * 0.3), now, 120 + n * 50)); folk([[30, 256, 1], [120, 262, 2], [276, 262, 3], [366, 254, 4]], now, 1, 5);
    },
    cold({ s, now }) {
      const k = ramp(s, 0.4, 3.4), d = ramp(s, 2.4, 7); sky(1 - 0.75 * d); K.dawn(0.2 + 0.75 * d); glow(330, 120, 220, 0.8 * d, GOLD); T.far(144, 0.8); T.earth(150, '#3b3a40', '176,196,150', 0.6); const V = near({ x: 176, y: 236, k: 25 }); if (k < 1) T.smoke(176, 146, 140, 50, now, 0.8 * (1 - k)); altar(V, 0, 0, now, { poles: 0, fire: 0.9 * (1 - k) }); for (let n = 0; n < 46; n++) { const x = -160 + RND[n + 10] * 720, y = 200 + RND[n + 70] * 66, h = (5 + RND[n] * 10) * d; if (h > 1) for (const e of [-1, 0, 1]) seg(x, y, x + e * h * 0.5, y - h, '150,206,150', 0.9, 1.2); } sheep(lerp(420, 318, d), 236, 1.15, s < 7 ? s * 4 : 0, d); sheep(lerp(470, 366, d), 254, 1, s < 7 ? s * 4 + 1 : 0, 0); g.beginPath(); g.moveTo(70, 246); g.bezierCurveTo(92, 238, 104, 258, 84, 260); g.bezierCurveTo(66, 262, 62, 250, 76, 248); ink('226,194,112', 1, 2.4);
    },
    opened({ s, now }) {
      const k = ramp(s, 0.6, 4.4); sanctum(now, { veil: 1, part: k, lit: 1 }); glow(200, 150, 60 + 170 * k, 0.9 * k, CORE); jesus(200, 146, 10, now, k); for (let n = 0; n < 15; n++) { const t = ramp(s, 2.6 + n * 0.16, 7 + n * 0.1), e = ((n * 0.618) % 1 - 0.5) * 2, x = lerp(200 + e * 190, 200 + e * 58, t), y = lerp(262 + (n % 3) * 9, 212 + (n % 4) * 9, t); light(x, y - step(now, t > 0 && t < 1, n), lerp(7, 4.8, t), t > 0.6 ? WARM : LAMP, 1); }
    },
    washed({ s, now }) {
      sky(1); K.dawn(0.24); T.far(128, 0.7); T.earth(134, '#2d2a3c', SAND, 0.55); glow(330, 110, 170, 0.7, GOLD); jesus(338, 122, 9, now); K.water(3, 7, 0.02, 152); quad([[L, 226], [R, 226], [R, 420], [L, 420]], '#2d2a3c', SAND, 0.7, 1.2); const F = (t) => [lerp(20, 336, t), t < 0.25 ? lerp(250, 206, t * 4) : t < 0.62 ? 206 : lerp(206, 146, (t - 0.62) / 0.38)]; for (let n = 0; n < 9; n++) { const t = cl(s / 6.6 * 1.05 - n * 0.075), [x, y] = F(Math.min(t, 0.96 - n * 0.07)), c = ramp(t, 0.3, 0.6); glow(x, y + 5, 16, 0.75 * (1 - c), '34,18,34'); light(x, y - 4, 5.8, LAMP, 0.5 + 0.5 * c); if (c > 0) glow(x, y - 4, 26, 0.7 * c, WARM); if (t > 0.22 && t < 0.66) for (let m = 0; m < 3; m++) { const u = (now * 0.6 + m / 3 + n * 0.2) % 1; ell(x, y + 6, 6 + u * 20, 2 + u * 5); ink('190,216,255', 0.9 * (1 - u), 1.2); } }
    },
    holdfast({ s, now }) {
      // 夜里的大风，浪打着船：一条粗绳系在岸边的大石头上，船上的人一起拉住
      const w = 0.28 + 0.3 * Math.sin(Math.min(s, 7.5) * 0.5); sky(0.8); K.water(0, 3, w, 176); at(150, K.sea(150, 3, w, 176) + 2, Math.sin(now * 1.1) * 0.07, () => { g.scale(1.05, 1.05); K.ship({ sail: 0 }); for (let n = 0; n < 5; n++) light(-20 + n * 15, -17 - (n % 2) * 4, 4.6, LAMP, 1); }); T.shape([[286, 300], [292, 232, 312, 196], [336, 166, 380, 164], [470, 160, R, 172], [R, 400], [286, 400]]); g.closePath(); fill('#1c2543'); ink(PALE, 0.9, 1.5); for (const [a, b, c, d] of [[318, 200, 330, 262], [352, 178, 366, 240], [404, 172, 420, 244], [470, 172, 486, 250]]) seg(a, b, c, d, PALE, 0.35, 1); quad([[330, 176], [348, 174], [350, 140], [329, 141]], '#33416b', LAMP, 1, 1.4); const y0 = K.sea(150, 3, w, 176) - 20 + Math.sin(now * 1.1) * 4, sag = 12 + 10 * Math.sin(now * 1.1); g.beginPath(); g.moveTo(214, y0); g.quadraticCurveTo(278, (y0 + 156) / 2 + sag, 332, 156); ink('60,38,28', 1, 6); g.beginPath(); g.moveTo(214, y0); g.quadraticCurveTo(278, (y0 + 156) / 2 + sag, 332, 156); ink('226,194,112', 1, 3.4); for (const v of [150, 156, 162]) seg(329, v, 350, v - 1, '226,194,112', 1, 2.4); glow(400, 120, 150, 0.7, GOLD); K.water(4, 7, w, 176); P.gust(0.7, now, 20, 150);
    },
    kindle({ s, now }) {
      dusk(150, 0.1); const k = ramp(s, 0.6, 6.4); glow(200, 214, 90 + 170 * k, 0.75 * (0.3 + 0.7 * k), '240,150,80'); T.fire(200, 232, 0.7 + 1.9 * k, now); const Q = [[96, 222], [126, 250], [180, 264], [240, 264], [286, 248], [306, 218], [262, 200], [142, 200]]; Q.forEach(([x, y], n) => { const u = cl(k * 8 - n), dx = 200 - x, dy = 226 - y, t = Math.sin(Math.PI * u) * 0.34; const X = x + dx * t, Y = y + dy * t; if (u < 1) { const h = Math.hypot(dx, dy), a = X + (dx / h) * 26, b = Y + (dy / h) * 22; seg(a - 11, b + 3, a + 11, b - 3, '60,38,28', 1, 5.6); seg(a - 11, b + 3, a + 11, b - 3, '196,150,100', 1, 3.6); seg(a - 9, b - 4, a + 10, b + 4, '60,38,28', 1, 5.6); seg(a - 9, b - 4, a + 10, b + 4, '214,168,116', 1, 3.6); } glow(x, y, 34, 0.7 * k, '244,176,96'); light(X, Y, 6, LAMP, 0.55 + 0.45 * k); }); for (let n = 0; n < 16; n++) { const t = (now * 0.24 + RND[n]) % 1; ell(200 + (RND[n + 20] - 0.5) * 60 + Math.sin(t * 6 + n) * 8, 196 - t * 150 * k, 1.5, 1.5); fill(`rgba(255,206,130,${(1 - t) * k})`); }
    },
    gather({ s, now }) {
      const d = ramp(s, 3, 7); sky(1 - 0.6 * d); K.dawn(0.08 + 0.8 * d); glow(392, 176, 200, 0.9 * d, GOLD); T.far(196, 0.8); T.earth(202, '#2b2738', SAND, 0.55); P.room(176, 240, 262, 142, { now, lit: 1 }); L1.mat(176, 236, 104); const Q = [[96, 222], [124, 210], [150, 226], [178, 210], [206, 224], [234, 210], [258, 226]]; Q.forEach(([x, y], n) => { const t = ramp(s, n < 3 ? 0 : 0.6 + (n - 3) * 0.9, n < 3 ? 0.01 : 2.6 + (n - 3) * 0.9); const X = lerp(430, x, t), Y = lerp(256, y, t); light(X, Y - step(now, t > 0 && t < 1, n), 6, LAMP, n < 3 || t > 0 ? 1 : 0); }); if (d > 0) for (const [x, y] of Q) glow(x, y, 28, 0.5 * d, WARM);
    },
    turned({ s, now }) {
      const k = ramp(s, 0.8, 6.4); sky(1); T.far(140, 0.6); T.earth(146, '#231e30', SAND, 0.5); const V = view({ x: 288, y: 202, k: 7, back: 0 }); glow(330, 170, 170, 0.8 * (1 - 0.45 * k), GOLD); skyTent(V, 1 - 0.45 * k, now); altar(near({ x: 62, y: 236, k: 14 }), 0, 0, now, { poles: 0, fire: 0 }); g.beginPath(); g.moveTo(110, 246); g.bezierCurveTo(128, 238, 136, 256, 120, 256); g.bezierCurveTo(106, 256, 108, 246, 118, 246); ink('226,194,112', 0.8, 2); const F = (t) => [lerp(340, 116, t), lerp(214, 224, t) + Math.sin(t * 5) * 7]; prints(F, k, LAMP, 1.4, 0.06); const [x, y] = F(k); light(x, y - 10 - step(now, k < 1), 7, LAMP, lerp(1, 0.35, k)); folk([[366, 220, 1], [350, 236, 2], [380, 240, 3]], now, 1, 5.4);
    },
    fire({ s, now }) {
      const k = ramp(s, 0.4, 5.6); sky(1 - 0.6 * k); glow(200, 190, 420, 0.75 * k, '170,44,34'); T.far(182, 0.8); for (let n = 0; n < 40; n++) { const t = (now * 0.05 + RND[n]) % 1; glow(-120 + RND[n + 40] * 640 + Math.sin(t * 5 + n) * 20, 190 - t * 230, 46 + t * 40, 0.34 * k * Math.sin(Math.PI * t), n % 3 ? '70,34,44' : '150,54,40'); } for (let n = 0; n < 24; n++) { const x = L + 20 + n * 53; T.fire(x + RND[n] * 20, 196, (0.7 + RND[n + 40] * 0.9) * Math.max(0.05, k), now + n); } T.earth(188, '#1c1420', '226,104,80', 0.6); light(200, 244, 6, LAMP, lerp(1, 0.5, k)); L1.prints((t) => [lerp(200, 380, t), 254 + t * 10], 1, LAMP, 1, 0.08);
    },
    trampled({ s, now }) {
      // 立约的盆打翻在地，书卷摊着；一行脚印从上面踩过去，光跟着暗了
      const k = ramp(s, 0.8, 6); dusk(150, 0.2); glow(200, 190, 170, 0.6 * (1 - k), GOLD); S.scroll(216, 212, 1.2, 1); at(98, 226, lerp(0, 0.95, ramp(s, 0.4, 1.8)), () => basin(0, 0, 0.62, 1 - ramp(s, 0.6, 1.8))); const q = ramp(s, 1, 3.4); if (q > 0) { T.shape([[112, 236], [150, 226, 150 + 40 * q, 240], [150 + 30 * q, 254, 128, 252], [104, 250, 112, 236]]); g.closePath(); fill('#5e1a24'); ink(BLOOD, 0.8, 1.1); } const F = (t) => [lerp(20, 390, t), lerp(262, 194, t)]; for (let n = 0; n < 15 * k; n++) { const [x, y] = F(n / 15); at(x, y + (n % 2 ? 6 : -4), -0.18, () => { ell(0, 0, 8, 3.8); fill('rgba(18,10,20,0.92)'); ink(PALE, 0.35, 0.8); }); } const [x, y] = F(k); light(x + 6, y - 20 - step(now, k < 1), 8, FOE, 0.95);
    },
    living({ s, now }) {
      const k = ramp(s, 0.2, 5); sky(1); glow(200, 10, 400, 0.95 * k, '255,190,110'); glow(200, 10, 230, 0.95 * k, CORE); for (let n = 0; n < 3; n++) { const t = (now * 0.1 + n / 3) % 1; ell(200, 10, 90 + t * 230, 60 + t * 170); ink('255,240,200', 0.35 * k * (1 - t), 2); } T.far(214, 0.7); T.earth(218, '#241d2e', SAND, 0.6); const b = ramp(s, 1.6, 3.6); for (const [x, r] of [[200, 5], [120, 4], [282, 4], [60, 4], [344, 4]]) { ell(x, 246, 14 + 6 * b, 3); fill(`rgba(8,8,18,${0.6 * b})`); light(x, lerp(232, 243, b), r, LAMP, 1 - 0.3 * b); }
    },
    former({ s, now }) {
      const k = ramp(s, 0.2, 2), w = ramp(s, 3.2, 5.4); sky(0.9); T.far(150, 0.6); T.earth(156, '#2a2436', SAND, 0.55); glow(200, 60, 260, 0.6 * k, GOLD); K.wind(0.9 * w); P.gust(w, now, 60, 250); const Q = LOW; Q.forEach(([x, y], n) => { const b = Math.sin(now * 5 + n * 2) * 4 * w - 16 * w; light(x + b, y - 26, 6, LAMP, 1); glow(x + b, y - 26, 28, 0.85 * k, WARM); }); for (let n = 0; n < 24; n++) { const t = (now * 0.5 + RND[n]) % 1, x = lerp(460, -60, t), y = 80 + RND[n + 30] * 130 + t * 60; if (w > 0.1) { seg(x, y, x + 16, y - 6, FOE, w * Math.sin(Math.PI * t), 3); } }
    },
    beside({ s, now }) {
      dusk(130, 0.24); P.wall(-60, 180, 520, 70, { a: 1 }); for (let n = 0; n < 24; n++) { const x = -100 + n * 26, e = Math.abs(x - 200) < 92; if (!e) { light(x, 206 + (n % 3) * 18, 5, FOE, 0.95); } } quad([[128, 236], [272, 236], [284, 246], [116, 246]], '#3d3a56', PALE, 0.9, 1.2); quad([[116, 246], [284, 246], [284, 258], [116, 258]], '#2a2744', PALE, 0.9, 1.2);
      // 台上三个人，四周喊声冲过来；旁边走出几个人，上去跟他们站在一处
      for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; g.beginPath(); g.arc(200 + e * 150, 212, 20 + t * 70, e < 0 ? -0.5 : Math.PI - 0.5, e < 0 ? 0.5 : Math.PI + 0.5); ink(FOE, 0.7 * (1 - t), 1.4); } [[178, 228], [200, 222], [222, 228]].forEach(([x, y]) => light(x, y, 6, LAMP, 1)); [[-60, 268, 156, 230], [-90, 272, 166, 216], [480, 268, 244, 230], [510, 272, 234, 216]].forEach(([a, b, x, y], n) => { const t = ramp(s, 1.4 + n * 0.6, 5 + n * 0.6); light(lerp(a, x, t), lerp(b, y, t) - Math.sin(t * Math.PI) * 6 - step(now, t < 1, n), 6, LAMP, 1); }); glow(200, 222, 90, 0.75 * ramp(s, 5, 7), GOLD);
    },
    robbed({ s, now }) {
      dusk(172, 0.16); const k = ramp(s, 0.6, 4.6), q = ramp(s, 4, 7.6); fade(0.15 + 0.85 * q, () => { glow(278, 70, 190, 0.85, GOLD); L1.jerusalem(278, 118, 0.4, now, { lit: 1 }); }); L1.house(94, 226, 1.36, now, { lit: 0.7 }); const out = [['chest', 0], ['jar', 0.12], ['bale', 0.24], ['jar', 0.36]]; out.forEach(([kind, d], n) => { const t = cl(k * 1.36 - d), x = lerp(126, 470, t), y = 252 + (n % 2) * 8; if (t <= 0) return; if (kind === 'chest') P.chest(x, y, 40, 24, 0, now); else if (kind === 'jar') K.jar(x, y, 32, 1); else K.bale(x, y, 30, 22, 1); light(x + 28, y - 14 - step(now, t < 1, n), 5.6, FOE, 1); }); folk([[150, 240, 1], [176, 250, 2], [132, 256, 3]], now, 1, 6.4); for (const [x, y] of [[150, 240], [176, 250], [132, 256]]) glow(x, y, 36, 0.7 * q, WARM);
    },
    keepon({ s, now }) {
      const k = cl(s / 6.8); sky(1); glow(344, 50, 190, 0.85, GOLD); T.far(170, 0.6); const M = [[L, 250, 30, 206, 140, 232], [80, 236, 190, 164, 290, 206], [200, 214, 330, 66, R, 150]]; M.reverse().forEach(([a, b, c, d, e, f], n) => { T.shape([[a, 340], [a, b], [lerp(a, c, 0.5), d + 6, c, d], [lerp(c, e, 0.5), d + 4, e, f], [R, f + 20], [R, 340]]); g.closePath(); fill(['#1c2644', '#202a4a', '#262f50'][n]); ink(PALE, 0.8, 1.3); }); const F = (t) => { const Q = [[-30, 262], [30, 208], [120, 226], [190, 166], [252, 190], [330, 70]], u = cl(t) * 5, i = Math.min(4, Math.floor(u)), f = ease(u - i); return [lerp(Q[i][0], Q[i + 1][0], u - i), lerp(Q[i][1], Q[i + 1][1], f)]; }; g.beginPath(); for (let m = 0; m <= 60; m++) g.lineTo(...F(m / 60)); ink('176,140,96', 0.9, 4); for (let n = 0; n < 6; n++) { const t = 0.94 * k - n * 0.045; if (t < 0) continue; const [x, y] = F(t); if (!n) seg(x + 8, y + 1, x + 10, y - 25, SAND, 1, 2); light(x, y - 9 - step(now, k < 1, n), n ? 5 : 6.6, LAMP, 1); } light(340, 58, 6, GOLD, 1);
    },
    soon({ s, now }) {
      const k = ramp(s, 0.4, 6.8); sky(1 - 0.55 * k); K.dawn(0.1 + 0.8 * k); const HY = 158; glow(200, HY, 260, 0.85 * k, GOLD); T.far(HY, 0.8); T.earth(HY + 2, '#2c2738', SAND, 0.55); const F = (t) => [200 + Math.sin(t * 3) * 14 * (1 - t), lerp(HY + 2, 330, t * t)]; quad([[196, HY + 2], [204, HY + 2], [262, 330], [138, 330]], '#4a3f4c', SAND, 0.8, 1.2); L1.house(66, 232, 1, now, { lit: 1 }); L1.house(340, 236, 1.05, now, { lit: 1 }); const [x, y] = F(0.66 * k); jesus(x, y - 4 - 7 * k, 2.6 + 7 * k, now); folk([[112, 246, 1], [134, 256, 2], [278, 256, 3], [296, 246, 4]], now, 1, 6);
    },
    notback({ s, now }) {
      const k = ramp(s, 0.4, 7); sky(1); K.dawn(0.12 + 0.35 * k); glow(420, 110, 320, 0.9, GOLD); glow(-60, 220, 200, 0.95, '4,5,12'); T.far(156, 0.7); T.earth(162, '#29243a', SAND, 0.55); const F = (t) => [lerp(-200, 470, t), 232 - t * 34 + Math.sin(t * 6) * 6]; L1.road(F, 18, 18, 0.9); for (let n = 0; n < 11; n++) { const t0 = 0.28 + n * 0.03, t = t0 + 0.36 * k, [x, y] = F(t), e = (n % 3 - 1) * 8; light(x, y + e - 4 - step(now, k < 1, n), 5.8, LAMP, 1); glow(x, y + e - 4, 26, 0.7 * k, WARM); }
      // 有一个停住往回走，前面的人回头带上他
      const u = s < 2.6 ? 0.27 - 0.07 * ramp(s, 0.6, 2.6) : lerp(0.2, 0.58, ramp(s, 3, 7)), [x, y] = F(u); light(x, y - 4, 5.8, LAMP, 0.6 + 0.4 * ramp(s, 3, 6));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
