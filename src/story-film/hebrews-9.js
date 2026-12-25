// 《希伯来书》第 9 章的画面：帐幕里的两间和里面的东西；大祭司一年一次；基督一次就永远地进去；立约的血；第二次显现。
// 光色与布景照第 8 章（hebKit）。血只画成盆里的暗红和暗红的小光点；宰杀不画，只剩一根空绳子。
// 第 10 章也用的：skyVeil(H, now, part, k) 天上的幔子往两边分开；goldRoom(H, y, lit) 包金板墙的头一间。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { yardWall } from './hebrews-1.js';
import { CORE, SAND } from './legacy/exodus-1.js';
import { covenantProps } from './legacy/exodus-24.js';
import { rollEnd } from './1corinthians-1.js';
import { BLOOD, RND, WARM, WRITER, hebKit, scatter } from './hebrews-8.js';

/** 天上的幔子：一幅幅金光的布，part 从中间往两边让开几成，后面是没有边的光 */
export const skyVeil = (H, K, now, part, k = 1) => {
  const { g, fill, ink, path, seg } = K, { glow, quad } = H.T; K.sky(1); glow(200, 110, 420, 0.5 * k, GOLD); glow(200, 120, 90 + 190 * part, 0.95 * k * (0.25 + 0.75 * part), CORE); glow(200, 120, 40 + 90 * part, part, '255,252,236');
  for (const e of [-1, 1]) { const X = (u, v) => 200 + e * (lerp(3, 74, ease(part)) * (1 - 0.35 * Math.sin(v * Math.PI) * part) + u * lerp(1, 0.86, part)); g.beginPath(); g.moveTo(X(0, 0), -140); for (let m = 0; m <= 16; m++) g.lineTo(X(0, m / 16), lerp(-140, 222, m / 16)); g.lineTo(X(640, 1), 222); g.lineTo(X(640, 0), -140); g.closePath(); const q = g.createLinearGradient(X(0, 0), 0, X(260, 0), 0); q.addColorStop(0, `rgba(255,222,148,${0.62 * k})`); q.addColorStop(1, `rgba(150,112,72,${0.42 * k})`); fill(q); for (let n = 0; n < 26; n++) { const u = n * n * 0.95 + n * 2; g.beginPath(); for (let m = 0; m <= 16; m++) g.lineTo(X(u, m / 16) + Math.sin(m * 0.5 + n + now * 0.6) * 1.6, lerp(-140, 222, m / 16)); ink(n % 2 ? '255,246,214' : WARM, (n % 2 ? 0.35 : 0.8) * k, n ? 1 : 2); } for (const v of [0.94, 0.965]) { g.beginPath(); for (let u = 0; u < 640; u += 8) g.lineTo(X(u, v), lerp(-140, 222, v) + Math.sin(u * 0.1) * 1.4); ink('255,246,214', 0.8 * k, 1.3); } }
  quad([[L, 226], [R, 226], [R, 500], [L, 500]], `rgba(120,88,58,${0.75 * k})`, WARM, 0.8 * k, 1.3); for (let n = -9; n < 10; n++) seg(200 + n * 34, 226, 200 + n * 74, 330, WARM, 0.35 * k, 1);
};
export const goldRoom = (H, K, y, lit = 0.8) => { const { g, seg } = K, { quad } = H.T; g.fillStyle = '#17121f'; g.fillRect(L - 300, -300, R - L + 600, 900); for (let n = -9; n < 17; n++) quad([[n * 52, y], [n * 52 + 50, y], [n * 52 + 50, -80], [n * 52, -80]], n % 2 ? '#6b4a24' : '#7a5529', GOLD, 0.35 + 0.3 * lit, 1.1); for (const v of [50, 124]) { seg(L, y - v, R, y - v, '70,44,18', 1, 7); seg(L, y - v, R, y - v, GOLD, 0.5 + 0.3 * lit, 4); } g.fillStyle = `rgba(14,10,24,${0.6 * (1 - lit)})`; g.fillRect(L - 300, -300, R - L + 600, 900); quad([[L - 60, y], [R + 60, y], [R + 60, 420], [L - 60, 420]], '#2a2130', SAND, 0.5, 1.2); };

/** 看得出是一行行的字、认不出是哪个字母：一笔一笔分开的短划和点，互不相连 */
export const marks = (g, w, rows, dy, k, z, m = 0) => { for (let r = 0; r < rows; r++) { const y = (r - (rows - 1) / 2) * dy; let u = -w / 2 + RND[(m + r * 7) % 60] * 3 * z, n = m + r * 13; const end = w / 2 - RND[(m + r * 11) % 60] * w * 0.14; while (u < end) { if ((r + (u + w / 2) / w) / rows > k) return; const a = RND[n % 60], b = RND[(n * 3 + 7) % 60], v = (1.6 + a * 2.6) * z; if (b < 0.5) { g.moveTo(u, y + (a - 0.5) * 1.4 * z); g.quadraticCurveTo(u + v * 0.5, y - (0.9 - a) * 1.6 * z, u + v, y + (0.5 - a) * z); u += v; } else if (b < 0.82) { g.moveTo(u + z, y - 1.5 * z); g.quadraticCurveTo(u + 1.3 * z, y + 0.4 * z, u + (0.2 + a * 0.6) * z, y + 1.6 * z); u += 1.4 * z; } else { g.moveTo(u, y + z); g.lineTo(u + 0.5 * z, y + z); u += 0.6 * z; } u += (1.7 + (n % 5 === 0 ? 2.4 : 0)) * z; n++; } } };
/** 展开的皮卷：样子照第 8 章，字换成上面那种短划 */
export const markRoll = (K) => (x, y, k, done = 1, a = 0) => K.at(x, y, a, () => { const { g, fill, ink } = K, w = 66; g.scale(k, k); g.beginPath(); g.moveTo(-w, -32); g.quadraticCurveTo(0, -35, w, -32); g.quadraticCurveTo(w + 2, 0, w, 32); g.quadraticCurveTo(0, 29, -w, 32); g.closePath(); fill('#c9ae82'); ink('250,232,196', 1, 1.4); g.save(); g.scale(-1, 1); g.translate(-3, -0.5); g.beginPath(); marks(g, 112, 7, 7.6, done, 1.05, 40); ink('58,36,28', 0.95, 1.1); g.restore(); rollEnd(K, -w, 0, 65, 6.5, '#b89a70'); });

export const BEATS = [
  { at: '属于这世界的圣所', set: 'court', dur: 7, p: {} },
  { at: '头一间里有灯台', set: 'firstroom', dur: 7.5, p: {} },
  { at: '叫作至圣所', set: 'second', dur: 7, p: {} },
  { at: '四面包金的约柜', set: 'goldark', dur: 7, p: {} },
  { at: '盛着吗哪', set: 'kept', dur: 8, p: {} },
  { at: '遮着施恩座', set: 'wings', dur: 7, p: {} },
  { at: '经常进头一间', set: 'daily', dur: 7.5, p: {} },
  { at: '一年进去一次', set: 'yearly', dur: 8, p: {} },
  { at: '路还没有显明出来', set: 'noway', dur: 7.5, p: {} },
  { at: '不能使敬拜的人在良心上', set: 'notclean', dur: 7.5, p: {} },
  { at: '更新的时候为止', set: 'rules', dur: 7, p: {} },
  { at: '更大、更完全的会幕', set: 'greater', dur: 8, p: {} },
  { at: '一次就永远地进了圣所', set: 'once', dur: 8, p: {} },
  { at: '母牛犊的灰', set: 'ashes', dur: 7.5, p: {} },
  { at: '更能洗净我们的良心', set: 'inner', dur: 8, p: {} },
  { at: '永远的产业', set: 'inherit', dur: 8, p: {} },
  { at: '遗嘱要到人死了才生效', set: 'will', dur: 8, p: {} },
  { at: '朱红色的羊毛和牛膝草', set: 'sprinkle', dur: 8, p: {} },
  { at: '一切敬拜用的器具上', set: 'vessels', dur: 7, p: {} },
  { at: '没有流血', set: 'forgive', dur: 7.5, p: {} },
  { at: '他进的是天本身', set: 'itself', dur: 8, p: {} },
  { at: '每年带着不是自己的血', set: 'years', dur: 8, p: {} },
  { at: '他显现了一次', set: 'endage', dur: 8, p: {} },
  { at: '人都要死一次', set: 'dieonce', dur: 7, p: {} },
  { at: '还要第二次显现', set: 'again', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const CROWD = scatter(30, -400, 800, 226, 270, 91, 22), SIDE = scatter(16, 214, 380, 206, 266, 17, 20);

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K, light = K.light, H = hebKit(K), S = { ...covenantProps(K), scroll: markRoll(K) }, { T, C, L1, P, jesus, priest, folk, dusk, heaven, skyTent, sanctum } = H, { altar, ark, blood, bowl, court, courtView, fade, glow, incense, lampstand, laver, moses, near, prints, quad, shrine, table, view } = T;
  const step = (now, on, n = 0) => (on ? Math.abs(Math.sin(now * 5 + n)) * 2 : 0);
  /** 陶盆里的暗红：口中间在 (x, y) */
  const basin = (x, y, k, full = 1) => { bowl(x, y, k, 0); if (full > 0.02) { ell(x, y + 2 * k, 43 * k * (0.5 + 0.5 * full), 9 * k * full); fill('#6e1f2a'); ink(BLOOD, 1, 1.2); } };
  const hung = (a) => { const F = (u, v) => [-70 + u * 13, -50 + v * 24.2]; T.hanging(F, 10, 9.4, { wings: 1, line: 0.7, s: 1.1, a }); };
  return {
    court({ s, now }) {
      T.day(0.42); T.far(76, 0.6); T.earth(84, '#33293a', SAND, 0.6); const V = courtView({ y: 190, k: 2.9 }), k = ramp(s, 0, 4.4), some = (v) => (v < 0.06 ? 0 : cl(v)); court(V, now, { north: some(k * 2.4), west: some(k * 2.4), east: some(k * 2.4 - 1), gate: some(k * 2.4 - 1.2), south: some(k * 2.4 - 1), inner: () => { shrine(V.shift(18, 20), now, { screen: 1 }); laver(V, 61, 25, now, {}); altar(V, 76, 25, now, { poles: 0, fire: ramp(s, 3.4, 6) }); } }); folk([[318, 236, 1], [342, 226, 2], [336, 252, 3], [366, 242, 4], [300, 258, 5], [380, 218, 1], [274, 268, 2]], now, 1, 4.6); [[70, 28], [52, 20], [84, 18]].forEach(([X, Y], n) => priest(V(X + Math.sin(now * 0.5 + n) * 3, Y)[0], V(X, Y)[1] - 5, 3.6, now));
    },
    firstroom({ s, now }) {
      const q = cl((s - 0.4) / 5) * 7.05; goldRoom(H, K, 176, 0.1 + 0.8 * (q / 7)); hung(0.4 + 0.6 * (q / 7)); const b = Math.floor(cl((s - 3.4) / 3) * 12.4); glow(286, 110, 170, 0.75 * (q / 7), GOLD); table(near({ x: 142, y: 252, k: 58 }), 0, 0, now, { bread: Math.min(12, b), poles: 0 }); lampstand(near({ x: 292, y: 260, k: 54 }), 0, 0, now, { lit: Math.floor(q) }); priest(q < 7 ? 292 + (Math.floor(q) - 3) * 22 + 14 : 214, q < 7 ? 76 : 214, 7, now);
    },
    second({ s, now }) {
      sky(1); K.dawn(0.12); T.earth(110, '#241f34', SAND, 0.4); const V = view({ x: 204, y: 216, k: 10.6 }), k = ramp(s, 1, 6); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 1, table: 1, lamps: 7, incense: 1 }); g.save(); path([V(0, 0, 0), V(10, 0, 0), V(10, 10, 0), V(10, 10, 10), V(0, 10, 10), V(0, 0, 10)]); g.closePath(); g.clip(); glow(...V(5, 5, 3), 110, 0.95 * k, CORE); g.restore(); fade(1, () => ark(V, 5, 5, now, { turn: 1 })); path([V(0, 0, 0), V(10, 0, 0), V(10, 0, 10), V(0, 0, 10), V(0, 0, 0)]); ink('255,240,196', k, 1.8); path([V(0, 0, 10), V(0, 10, 10), V(10, 10, 10), V(10, 0, 10)]); ink('255,240,196', k, 1.8); const X = lerp(29, 12, ramp(s, 0.2, 4.6)), [x, y] = V(X, 3.4, 0); priest(x, y - 8 - step(now, s < 4.6), 6.4, now);
    },
    goldark({ s, now }) {
      const k = ramp(s, 0.6, 5); goldRoom(H, K, 172, 0.3 + 0.5 * k); glow(240, 170, 190, 0.6 * k, CORE); incense(near({ x: 84, y: 244, k: 56 }), 0, 0, now, { poles: 0, smoke: Math.max(0.01, k) }); ark(near({ x: 256, y: 248, k: 48 }), 0, 0, now, { shine: 0.2 + 0.8 * k }); const u = (s * 0.32) % 1.3; if (u < 1) for (let n = 0; n < 5; n++) { const x = lerp(196, 318, u) + n * 3; seg(x, 238 - n * 4, x + 8, 176 + n * 3, '255,250,226', 0.5 * Math.sin(Math.PI * u), 1.4); }
    },
    kept({ s, now }) {
      goldRoom(H, K, 172, 0.35); glow(200, 130, 210, 0.55, GOLD); ark(near({ x: 200, y: 266, k: 46 }), 0, 0, now, { open: 1, cover: 0, poles: 0, shine: 0.4 }); const up = (n) => ramp(s, 0.4 + n * 1.5, 2.2 + n * 1.5), Y = (n, y) => lerp(206, y, up(n)) + Math.sin(now * 1.1 + n * 2) * 1.6 * up(n);
      g.save(); g.beginPath(); g.rect(L, -300, R - L, 300 + 193); g.clip();
      if (up(0) > 0) at(96, Y(0, 134), 0, () => { glow(0, -24, 60, 0.6, GOLD); const J = () => { T.shape([[-11, -52], [-9, -44, -9, -42], [-30, -34, -26, -12], [-20, 2, -10, 2], [10, 2], [20, 2, 26, -12], [30, -34, 9, -42], [9, -44, 11, -52]]); g.closePath(); }; J(); fill('#9c7430'); ink('255,232,170', 1, 1.8); ell(0, -52, 11, 3); fill('#3a2a18'); ink('255,232,170', 1, 1.4); for (const v of [-30, -24]) seg(-26, v, 26, v, '255,232,170', 0.6, 1); for (let n = 0; n < 9; n++) T.flake(-8 + (n % 5) * 4, -54 - Math.floor(n / 5) * 4 - (n % 2) * 2, 4, n, 1); });
      if (up(1) > 0) at(200, Y(1, 150), 0.06, () => { glow(0, -50, 70, 0.55, GOLD); seg(0, 20, 0, -108, '60,38,28', 1, 7); seg(0, 20, 0, -108, '196,150,100', 1, 4.6); for (let n = 0; n < 7; n++) { const e = n % 2 ? 1 : -1, v = -20 - n * 13, q = ramp(s, 3 + n * 0.3, 4 + n * 0.3); if (q <= 0) continue; seg(0, v, e * 13 * q, v - 9 * q, '150,196,128', 1, 2); for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU; ell(e * 15 * q + Math.cos(t) * 4 * q, v - 11 * q + Math.sin(t) * 4 * q, 3 * q, 3 * q); fill('#f0d8dc'); ink('255,250,240', 0.9, 0.7); } ell(e * 15 * q, v - 11 * q, 1.7 * q, 1.7 * q); fill('#d08a5a'); } });
      if (up(2) > 0) for (const e of [-1, 1]) C.slab(304 + e * 27, Y(2, 104) + e * 4, 0.92, { tilt: e * 0.08, lit: up(2), face: e < 0 ? 0 : 1 }); g.restore();
    },
    wings({ s, now }) {
      goldRoom(H, K, 160, 0.3 + 0.4 * ramp(s, 0, 4)); const k = ramp(s, 0, 5), V = near({ x: 200, y: 316, k: lerp(62, 82, k) }); glow(200, 130, 230, 0.6 * k, CORE); ark(V, 0, 0, now, { poles: 0, shine: 1 }); const [x, y] = V(0, 0, 1.9); glow(x, y - 20, 90, 0.8 * k, '255,252,236'); for (let n = 0; n < 16; n++) { const t = (now * 0.14 + RND[n]) % 1; ell(x + (RND[n + 20] - 0.5) * 170, y - 10 - t * 150, 1.5, 1.5); fill(`rgba(255,250,226,${0.85 * k * Math.sin(Math.PI * t)})`); }
    },
    daily({ s, now }) {
      const day = (s * 0.42) % 1, up = Math.max(0, Math.sin(Math.PI * day)); sky(1 - 0.4 * up); K.dawn(0.12 + 0.3 * up); T.far(104, 0.5); { const x = lerp(40, 360, day), y = 100 - Math.sin(Math.PI * day) * 66; glow(x, y, 46, 0.7 * up, GOLD); light(x, y, 7, GOLD, up); } T.earth(110, '#241f34', SAND, 0.4); const V = view({ x: 196, y: 218, k: 10.4 }); shrine(V, now, { linen: 0, cut: 1, ark: 0, veil: 1, table: 1, lamps: 7, incense: 1 }); for (let n = 0; n < 5; n++) { const t = (s * 0.17 + n / 5) % 1, u = t < 0.5 ? t * 2 : 2 - t * 2, X = lerp(37, 12.5, ease(u)), [x, y] = V(X, t < 0.5 ? 2.6 : 5.2, 0); priest(x, y - 6 - step(now, 1, n), 5.6, now); } prints((t) => { const [x, y] = V(lerp(37, 12.5, t), 3.8, 0); return [x, y]; }, 1, '246,152,84', 0.9, 0.05);
    },
    yearly({ s, now }) {
      const k = ramp(s, 1.2, 6.6), part = 0.5 * ramp(s, 3.4, 6.2); sanctum(now, { veil: 1, part: Math.max(0, part), lit: 1 }); const y = lerp(276, 206, k), x = lerp(262, 200, k), z = lerp(1.2, 0.72, k); prints((t) => [lerp(280, 200, t), lerp(282, 212, t)], k, '246,152,84', 1.2, 0.08); priest(x, y - 12 * z - step(now, k < 1), 9 * z, now); basin(x + 24 * z, y + 2, 0.34 * z); T.smoke(x - 22 * z, y - 6, 80, 22, now, 0.55);
    },
    noway({ s, now }) {
      dusk(130, 0.24); const V = view({ x: 142, y: 196, k: 8 }); glow(...V(5, 5, 4), 60, 0.35, CORE); yardWall(T, 158, now, 7); shrine(V, now, { screen: 1 }); const [ex, ey] = V(32, 5, 0), F = (t) => [lerp(ex, 470, t), lerp(ey, 262, t) + Math.sin(t * 5) * 6], k = ramp(s, 0.4, 4.6); L1.road(F, 8, 20, 0.9);
      // 众人沿路走到门帘前就停住，又慢慢散在两边坐下
      for (let n = 0; n < 14; n++) { const t = lerp(1.1 + n * 0.08, 0.08 + n * 0.052, k), [x, y] = F(t), d = ramp(s, 4.4, 7) * (n % 2 ? 15 : -13); light(x, y + d - step(now, k < 1, n), 5.2, LAMP, 1); } glow(...V(30, 5, 4), 40, 0.4 * Math.max(0, Math.sin(now * 1.3)), '104,146,238');
    },
    notclean({ s, now }) {
      dusk(132, 0.3); const V = near({ x: 292, y: 236, k: 19 }), c = (s * 0.42) % 1, n = Math.floor(s * 0.42); T.smoke(292, 164, 130, 50, now, 0.9); altar(V, 0, 0, now, { poles: 0, fire: 0.5 + 0.5 * Math.sin(Math.PI * c) }); const t = ramp(c, 0, 0.6); if (c < 0.64) bowl(lerp(176, 286, t), lerp(180, 166, t) - Math.sin(t * Math.PI) * 24, 0.34, 1, '238,226,196');
      // 外面一圈越来越亮，当中那块暗的一直还在
      const x = 116, y = 170; glow(x, y, 120, 0.35 + 0.2 * cl(s / 6), LAMP); for (const q of [46, 34]) glow(x, y, q, 0.9, '214,228,255'); for (let m = 0; m < 5; m++) glow(x - 26 + m * 13, y + 12 + Math.sin(m * 2.4 + now * 0.3) * 9, 17, 0.8, '30,14,30'); for (let m = 0; m <= Math.min(5, n); m++) bowl(40 + m * 26, 252, 0.2, 0);
    },
    rules({ s, now }) {
      const d = ramp(s, 2.4, 7); sky(1 - 0.5 * d); K.dawn(0.15 + 0.75 * d); glow(200, 146, 240, 0.8 * d, GOLD); if (d > 0) light(200, lerp(160, 134, d), 12, GOLD, d); T.far(146, 0.8); T.earth(150, '#2f2838', SAND, 0.6); P.table(118, 206, 170, 36); for (const [x, z] of [[70, 1.1], [92, 1], [81, 1]]) P.loaf(x, x === 81 ? 194 : 202, z); bowl(140, 191, 0.3, 1, '122,34,48'); S.herbs(178, 202, 0.7); const V = near({ x: 294, y: 252, k: 42 }); T.basin(V, 0, 0, now, { water: 1 }); const [x, y] = [294, 252 - 42 * 2.2]; T.water(236, 240, 0.5, now); if (s < 5.4) { const u = (s * 0.8) % 1; ell(x, y, 14 + u * 40, (14 + u * 40) * 0.26); ink('176,212,255', 1 - u, 1.4); } folk([[222, 176, 1], [342, 176, 2], [360, 214, 3], [30, 216, 4]], now, 1, 6);
    },
    greater({ s, now }) {
      sky(1); T.far(232, 0.6); T.earth(236, '#2a2336', SAND, 0.5); const k = ramp(s, 0.2, 3), V = view({ x: 176, y: 204, k: 11 }), W = view({ x: 60, y: 262, k: 2.2 }); skyTent(V, 0.4 + 0.6 * k, now); shrine(W, now, { screen: 1 }); const t = ramp(s, 2, 7), [ex, ey] = V(31, 5, 1.6), x = lerp(430, ex, t), y = lerp(226, ey, t); prints((u) => [lerp(430, ex, u), lerp(240, ey + 14, u)], t, GOLD, 1.4, 0.07); jesus(x, y - step(now, t < 1), 8.4, now); folk([[96, 268, 1], [112, 260, 2], [22, 272, 3], [10, 264, 1]], now, 0.9, 3);
    },
    once({ s, now }) {
      const k = ramp(s, 0.4, 5.4); skyVeil(H, K, now, ramp(s, 0.8, 5), 1); const F = (t) => [lerp(290, 200, t), lerp(284, 206, t)]; prints(F, k * 0.98, GOLD, 1.8, 0.07); const [x, y] = F(k); jesus(x, y - 14 - step(now, k < 1), lerp(11, 9, k), now); for (let n = 0; n < 3; n++) { const q = cl((s - 5.4 - n * 0.4) / 2); if (q > 0) { ell(200, 212, 20 + q * 230, 6 + q * 50); ink('255,250,226', 0.9 * (1 - q), 1.6); } }
    },
    ashes({ s, now }) {
      dusk(136, 0.34); T.shape([[14, 214], [34, 204, 48, 190], [60, 178, 74, 190], [92, 204, 114, 214], [64, 224, 14, 214]]); g.closePath(); fill('#5e5a68'); ink(PALE, 0.9, 1.3); for (let n = 0; n < 40; n++) { const v = RND[n + 80], x = 64 + (RND[n] - 0.5) * 84 * v; ell(x, 188 + v * 26, 2.4, 1.2); fill(n % 6 ? 'rgba(178,176,196,0.7)' : 'rgba(240,140,80,0.9)'); } T.smoke(64, 184, 60, 20, now, 0.3); basin(140, 224, 0.62, 0.5); const F = SIDE, t = ramp(s, 1, 6), hx = lerp(180, 330, t), hy = 160 + Math.sin(now * 4) * 8; F.forEach(([x, y], n) => { const q = ramp(t * 1.3 - (x - 210) / 190, 0, 0.18); light(x, y, 5.4, LAMP, 0.5 + 0.5 * q); for (let m = 0; m < 5; m++) { const a = m * 1.4 + n; ell(x + Math.cos(a) * 6, y + Math.sin(a) * 6, 2.6, 2.1); fill(`rgba(96,66,56,${1 - q})`); } if (q >= 1) ring(x, y, 9, LAMP, 0.5, 1); }); if (t < 1 && t > 0) for (let m = 0; m < 22; m++) { const u = (now * 0.9 + RND[m]) % 1; ell(hx + 30 + (RND[m + 30] - 0.3) * 70 * u, hy + 10 + u * 74, 1.8, 2.4); fill(m % 3 ? `rgba(190,206,236,${1 - u})` : `rgba(206,84,84,${1 - u})`); } S.hyssop(hx + 8, hy, 0.5, 0.74, 0.7); priest(hx - 18, hy - 12, 8, now);
    },
    inner({ s, now }) {
      dusk(206, 0.14); const k = ramp(s, 1.4, 5.8), x = 200, y = 138; glow(x, y, 210, 0.5, LAMP); glow(x, y, 230, 0.8 * k, GOLD); for (const q of [104, 82]) { glow(x, y, q, 1 - k, '206,222,255'); glow(x, y, q, k, '255,236,186'); } jesus(lerp(388, x, ramp(s, 0.2, 2.6)), lerp(80, y, ramp(s, 0.2, 2.6)), lerp(9, 13, k), now);
      // 里面一块块暗的，被当中的光推出来，散成灰
      for (let m = 0; m < 12; m++) { const a = m * 2.39996, q = cl(k * 1.5 - m * 0.04), r = Math.sqrt(m) * 13 + q * (110 + RND[m] * 60); glow(x - 14 + Math.cos(a) * r * 1.25, y + 16 + Math.sin(a) * r * 0.7, 36 + q * 20, 0.85 * (1 - q), '28,14,32'); } folk([[40, 246, 1], [84, 258, 2], [128, 248, 3], [272, 250, 4], [318, 260, 5], [360, 246, 1]], now, 1, 5);
    },
    inherit({ s, now }) {
      const k = ramp(s, 1, 7), d = ramp(s, 0.5, 6); sky(1 - 0.4 * d); K.dawn(0.6 * d); glow(300, 130, 260, 0.9 * d, GOLD); T.far(148, 0.7); T.earth(152, '#33323a', '176,196,150', 0.6); fade(0.3 + 0.7 * d, () => { L1.jerusalem(306, 170, 0.44, now, { lit: d }); for (const [x, y, h] of [[214, 176, 30], [386, 180, 34], [196, 190, 24]]) K.palm(x, y, h, 0.9); for (let n = 0; n < 26; n++) P.wheat(232 + RND[n] * 170, 196 + RND[n + 30] * 24, 16 + RND[n + 60] * 8, now, 0.9); }); const F = (t) => [lerp(-30, 250, t), lerp(262, 192, t) + Math.sin(t * 6) * 6]; L1.road(F, 16, 7, 0.9);
      // 松开的链子留在身后
      for (const [x, y] of [[36, 268], [96, 246], [70, 230]]) P.chain(x - 16, y, x + 18, y + 3, 5, { w: 0.8 }); for (let n = 0; n < 12; n++) { const [x, y] = F(cl(k * 0.96 - n * 0.055, 0, 1)); if (k * 0.96 - n * 0.055 > 0) light(x, y - 6 - step(now, k < 1, n), 5, LAMP, 1); } jesus(...((q) => [q[0] + 10, q[1] - 10])(F(cl(k * 0.96 + 0.05))), 8, now);
    },
    will({ s, now }) {
      L1.room(now, { FY: 214 }); const off = ramp(s, 2.4, 3.8), op = ramp(s, 4.4, 7); glow(300, 130, 170, 0.5 * (1 - off), '244,176,96'); P.table(200, 196, 300, 34); P.lamp(326, 193, 1.1, now, 1 - off); if (off > 0.6) for (let n = 0; n < 5; n++) { const t = (now * 0.16 + n / 5) % 1; ell(304 + Math.sin(t * 6 + n) * 6, 176 - t * 60, 3 + t * 6, 3 + t * 5); ink(PALE, 0.4 * (1 - t), 1); }
      // 立的人还在：卷着、绳子上压着泥封；灯灭了，封才打开
      if (op < 0.03) { at(168, 170, 0, () => { P.letter(0, 0, 120, 0, 1.6); for (const x of [-44, 0, 44]) { ell(x, 2, 9, 8); fill('#8a5038'); ink('240,196,140', 1, 1.4); for (const v of [-3, 0, 3]) seg(x - 4, v + 2, x + 4, v + 2, '240,196,140', 0.6, 0.8); } }); } else { glow(178, 130, 150, 0.8 * op, GOLD); P.papyrus(178, 142, 200, 92, { open: Math.max(0.12, op), write: 1, cols: 2 }); for (const x of [84, 116, 262]) { ell(x, 192, 6, 3); fill('#8a5038'); ink('240,196,140', 1, 1.1); } } const a = 1 - off; if (a > 0) light(372, 176, 8, LAMP, a); if (off > 0) { ring(372, 176, 8, PALE, 0.8 * off, 1.2); } folk([[30, 236, 1], [64, 248, 2], [100, 240, 3]], now, 0.6 + 0.4 * op, 6); if (op > 0) for (const [x, y] of [[30, 236], [64, 248], [100, 240]]) glow(x, y, 40, 0.6 * op, GOLD);
    },
    sprinkle({ s, now }) {
      dusk(138, 0.4); altar(near({ x: 60, y: 188, k: 11 }), 0, 0, now, { poles: 0, fire: 0.6 }); S.scroll(128, 226, 0.86, 1); basin(202, 214, 0.5); const t = ramp(s, 1, 6), hx = lerp(150, 330, t), hy = 150 + Math.sin(now * 4) * 9; SIDE.forEach(([x, y], n) => { const X = x + 14, q = ramp(t * 1.3 - (x - 210) / 190, 0, 0.18); light(X, y, 5.2, LAMP, 1); if (q > 0) { glow(X, y, 24, 0.34 * q, BLOOD); for (let m = 0; m < 3; m++) blood(X + (m - 1) * 6, y + 9 + (m % 2) * 3, 1.7, q); } }); if (t < 1) for (let m = 0; m < 26; m++) { const u = (now * 0.8 + RND[m]) % 1; blood(hx + 26 + (RND[m + 30] - 0.4) * 90 * u, hy + 12 + u * 74, 2, 1 - u); } for (let m = 0; m < 12; m++) if (s > 1.4) blood(92 + RND[m] * 72, 206 + RND[m + 14] * 40, 1.7, 0.95); S.hyssop(hx + 10, hy, 0.5, 0.8, 1); K.ring(hx - 8, hy - 2, 3, '238,100,86', 1, 3); moses(hx - 26, hy - 6, 1.9);
    },
    vessels({ s, now }) {
      sky(1); K.dawn(0.14); T.earth(110, '#241f34', SAND, 0.4); const V = view({ x: 204, y: 214, k: 10.6 }), q = cl(s / 6), X = lerp(29, 4, q); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 0, table: 1, lamps: 7, incense: 1 }); for (const [x, y] of [[21.8, 1.8], [22, 8], [13.5, 5], [5, 5]]) { const k = cl((x - X) / 3 + 0.4); if (k > 0) { const [u, v] = V(x, y, 1.6); glow(u, v, 40, 0.5 * k, BLOOD); for (let m = 0; m < 7; m++) blood(u + (RND[m + Math.round(x)] - 0.5) * 34, v + (RND[m + 9] - 0.5) * 30, 1.8, k); } } const [mx, my] = V(X, -2.2, 0); if (s < 6.2) { for (let m = 0; m < 14; m++) { const u = (now + RND[m]) % 1; blood(mx - 18 - u * 26, my - 40 - Math.sin(u * 3) * 18 + u * 22, 1.9, 1 - u); } S.hyssop(mx - 4, my - 34, 3.6, 0.5, 1); } moses(mx + 12, my - 20, 1.6);
    },
    forgive({ s, now }) {
      dusk(136, 0.22); const V = near({ x: 244, y: 232, k: 24 }), k = ramp(s, 1.6, 6); altar(V, 0, 0, now, { poles: 0, fire: 0.75 }); T.smoke(244, 148, 160, 60, now, 0.8);
      // 坛脚一根木桩，绳子空了；盆里一点暗红。众人身上罩着的影子一层层褪掉
      seg(120, 226, 120, 196, '196,150,100', 1, 5); g.beginPath(); g.moveTo(120, 206); g.quadraticCurveTo(138, 236, 160, 230); g.bezierCurveTo(182, 224, 186, 246, 166, 244); g.bezierCurveTo(152, 242, 156, 232, 166, 232); ink('226,194,112', 1, 2.4); basin(76, 228, 0.5); for (let m = 0; m < 6; m++) { const [x, y] = V(-2.5 + m, -2.5, 2.9); blood(x, y, 2.2, 1); } [[24, 262], [66, 268], [110, 262], [152, 270], [196, 264], [300, 268], [340, 256], [372, 266], [-30, 256], [-80, 266], [430, 260], [486, 268]].forEach(([x, y], n) => { const q = ramp(k, n * 0.05, 0.4 + n * 0.05); light(x, y, 5.6, LAMP, 0.35 + 0.65 * q); if (q < 1) glow(x, y - q * 34, 24 + 12 * q, 0.95 * (1 - q), '18,10,22'); });
    },
    itself({ s, now }) {
      const k = ramp(s, 0.4, 5), [hx, hy] = heaven(now, 1); g.fillStyle = 'rgba(26,20,34,0.94)'; T.shape([[L, 250], [-100, 236, 40, 240], [200, 244, 340, 238], [560, 230, R, 250], [R, 600], [L, 600]]); g.closePath(); g.fill(); ink(SAND, 0.8, 1.3); shrine(view({ x: 320, y: 272, k: 2.7 }), now, { screen: 1 }); jesus(lerp(200, 200, k), lerp(262, 150, k), 11, now); for (let n = 0; n < 9; n++) { const x = 64 + n * 22, y = 262 + (n % 2) * 8; light(x, y, 4.6, LAMP, 1); if (s > 4.4) { const t = (now * 0.2 + n / 9) % 1; ell(lerp(x, 200, t), lerp(y, 160, t), 1.7, 1.7); fill(`rgba(255,244,206,${Math.sin(Math.PI * t) * ramp(s, 4.4, 6)})`); } }
    },
    years({ s, now }) {
      // 一年一轮月亮；同一条路来来回回，每次都要再端一盆
      const q = s * 0.62, c = q % 1, n = Math.floor(q), u = c < 0.5 ? c * 2 : 2 - c * 2; dusk(128, 0.16); K.moon(lerp(60, 350, c), 74 - Math.sin(c * Math.PI) * 44, 0.95, 0); const V = view({ x: 122, y: 212, k: 8.4 }); yardWall(T, 160, now, 7); shrine(V, now, { screen: 1 }); const [ex, ey] = V(31, 5, 0), F = (t) => [lerp(396, ex + 4, t), lerp(244, ey, t)]; for (let m = 0; m <= Math.min(5, n + 1); m++) prints((t) => { const [x, y] = F(t); return [x, y + (m - 2) * 5]; }, m <= n ? 1 : u, '246,152,84', 1, 0.07); const [x, y] = F(ease(u)); if (u < 0.97) { priest(x, y - 12 - step(now, 1), 8, now); if (c < 0.5) basin(x - 20, y, 0.3); } for (let m = 0; m <= Math.min(5, n); m++) basin(250 + m * 26, 268, 0.22, 0.4);
    },
    endage({ s, now }) {
      // 一条很长的路从开头通到末了，路上一直是暗的；到末了亮起一盏，暗的就往回退
      sky(1); T.far(120, 0.5); T.earth(126, '#1f1b2c', SAND, 0.4); const F = (t) => [200 + Math.sin(t * 9) * 92 * (1 - t) + lerp(150, 0, t) * 0.3, lerp(130, 236, t ** 1.5)], k = ramp(s, 0.6, 2.4), q = ramp(s, 2.4, 7); L1.road(F, 2, 26, 1); jesus(...F(0.97), 12, now, k); glow(...F(0.97), 320 * q, 0.7 * q, GOLD); for (let n = 0; n < 44; n++) { const t = n / 44, z = lerp(0.35, 1.5, t), [x, y] = F(t), e = (n % 3 - 1) * 15 * z, gone = cl((q * 1.25 - (1 - t)) * 5), a = 0.75 * (1 - gone); glow(x + e, y - 6 * z - gone * 30 * z + Math.sin(now * 0.8 + n) * 2, 26 * z, a * 0.55, '8,8,18'); if (gone > 0.4 && n % 3 === 0) light(x + e, y - 3 * z, 3.4 * z, WARM, gone); }
    },
    dieonce({ s, now }) {
      sky(1); const d = ramp(s, 4, 7); glow(200, -30, 340, 0.95 * d, CORE); glow(200, -30, 200, d, '255,252,240'); T.far(158, 0.6); T.earth(164, '#231e30', SAND, 0.5); quad([[L, 206], [R, 206], [R, 214], [L, 214]], '#4a4458', PALE, 0.9, 1.2); quad([[L, 214], [R, 214], [R, 246], [L, 246]], '#2c2840', PALE, 0.6, 1); g.beginPath(); for (let x = L; x < R; x += 58) { g.moveTo(x, 214); g.lineTo(x + 3, 246); } ink(PALE, 0.4, 0.9);
      // 一道石台上一排灯，从左到右一盏一盏灭，灭了就不再亮；然后上面亮起来
      for (let n = 0; n < 15; n++) { const x = -230 + n * 62, k = ramp(s, 0.2 + n * 0.28, 0.7 + n * 0.28); P.lamp(x, 206, 1, now, 1 - k); if (k > 0.5) for (let m = 0; m < 2; m++) { const t = (now * 0.12 + n * 0.3 + m * 0.5) % 1; ell(x - 20 + Math.sin(t * 7) * 4, 184 - t * 44, 2 + t * 6, 2 + t * 5); ink(PALE, 0.5 * (1 - t), 1); } }
    },
    again({ s, now }) {
      const d = ramp(s, 1.4, 7); sky(1 - 0.8 * d); K.dawn(0.95 * d); glow(290, 96, 420, 0.95 * d, GOLD); glow(290, 96, 160, 0.95 * d, CORE); jesus(290, lerp(176, 96, d), 16, now, d); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU, r = 40 + RND[n] * 12; seg(290 + Math.cos(t) * r, 96 + Math.sin(t) * r, 290 + Math.cos(t) * (r + 60 + RND[n + 30] * 60), 96 + Math.sin(t) * (r + 60 + RND[n + 30] * 60), WARM, 0.25 * d, 1.4); } K.hills(178, L, R, 1); T.earth(180, '#2b2636', SAND, 0.6); T.shape([[L, 330], [L, 214], [-120, 176, 40, 170], [150, 166, 210, 214], [250, 250, 330, 330]]); g.closePath(); fill('#251f33'); ink(SAND, 0.8, 1.4); [[-60, 182], [-14, 176], [22, 170], [56, 168], [88, 170], [120, 174], [150, 184], [176, 200], [-104, 188], [36, 192], [72, 196], [108, 202], [-30, 204], [140, 216], [2, 214], [-160, 198], [-220, 208]].forEach(([x, y], n) => { const u = ramp(d, 0.2 + n * 0.02, 0.7 + n * 0.02), h = 6 * u * Math.abs(Math.sin(now * 2 + n)); light(x, y - 8 - h, 5.4, LAMP, 1 - u); light(x, y - 8 - h, 5.8, WARM, u); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
