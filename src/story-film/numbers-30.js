// 《民数记》第 30 章故事版的画面：许愿。一句说出口的话 = 一根绳，算数了就打成一个结，废掉了结就松开。
// 许愿的女人 粉 VOWER，父亲 稍大的暖白 FATHER，丈夫 青 HUSBAND，许愿的男人 蓝白，摩西 金加一根杖，各支派首领用 numbers-1 的颜色。上帝没有样子，只有从上面来的光。
// 绳子系在两根木桩之间，不系在光上。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { TRIBES } from './numbers-1.js';
import { yearProps } from './numbers-28.js';

const VOWER = '248,176,204', FATHER = '255,232,196', HUSBAND = '132,214,214';
const RND = (() => { const r = seeded(3019); return Array.from({ length: 600 }, () => r()); })();

export const BEATS = [
  ['都告诉了以色列人', 'tell', 7.5], ['讲许愿的事', 'word', 7.5],
  ['就不可失信', 'knot', 7.5], ['他都要照做', 'done', 8],
  ['却对她不作声', 'silent', 8], ['父亲若在听见的那天拦阻她', 'loose', 8],
  ['她嫁人的时候', 'marry', 8], ['那天不作声，愿就算数', 'two', 8],
  ['寡妇或被休的女人许了愿', 'alone', 7.5],
  ['没有拦阻，愿就都算数', 'home', 7.5], ['从她嘴里说出来的', 'undo', 7.5],
  ['一天又一天始终对她不作声', 'days', 8.5], ['过了听见的那天才来废掉', 'late', 8],
  ['这些律例', 'both', 8],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K, Y = yearProps(K), { air, disc, earth, fade, far, glow, longTent, mat, moonAt, moses, one, pyre, scene, shape, sheep, spark } = Y;
  /** 一根绳，中间一个结。左右两头在 (x ± w, y)，结挂在中间；q 0 松开垂着 → 1 打紧。size 结的大小，cut 1 = 右边那头已经解下来，掉在地上 */
  const cord = (x, y, w, q, { size = 13, c = STRAW, lw = 5, sag = 26, a = 1, now = 0 } = {}) => {
    const P = [], N = 90; for (let m = 0; m <= N; m++) { const u = m / N, sx = lerp(-w, w, u), sy = Math.sin(Math.PI * u) * sag * (1 - q * 0.8) + Math.sin(now * 0.8 + u * 5) * 1.2; let kx = sx, ky = sy, z = 0; if (u > 0.24 && u < 0.76) { const t = Math.PI + ((u - 0.24) / 0.52) * TAU; const X0 = Math.sin(t) + 2 * Math.sin(2 * t), Y0 = Math.cos(t) - 2 * Math.cos(2 * t) + 3; kx = (X0 * 0.78 + Y0 * 0.2 * Math.sin(t * 0.5) + (Y0 > 3 ? (Y0 - 3) * 0.24 : 0)) * size; ky = (Y0 * 0.5 - 1.05) * size + sag * 0.2 + X0 * size * 0.09; z = -Math.sin(3 * t); } else { const v = u <= 0.24 ? u / 0.24 : (1 - u) / 0.24; kx = lerp(-w, 0, v) * (u <= 0.24 ? 1 : -1); ky = (sag * 0.2 - size * 1.05) * Math.sin(v * Math.PI / 2) ** 3; z = u > 0.5 ? 0.7 : -0.2; } P.push([x + lerp(sx, kx, q), y + lerp(sy, ky, q), z]); }
    const S = []; for (let m = 0; m < N; m += 3) S.push([m, P[Math.min(N, m + 1)][2]]); if (q > 0.05) S.sort((u, v) => u[1] - v[1]);
    fade(a, () => { for (const [m] of S) { const pts = P.slice(m, Math.min(N + 1, m + 4)); path(pts); ink('46,32,30', 1, lw + 3); path(P.slice(Math.max(0, m - 1), Math.min(N + 1, m + 5))); ink(c, 1, lw); if (lw > 3) for (let j = m; j < Math.min(N, m + 3); j++) { const [px, py] = P[j], [nx, ny] = P[j + 1], d = Math.atan2(ny - py, nx - px) + 0.9; seg(px - Math.cos(d) * lw * 0.45, py - Math.sin(d) * lw * 0.45, px + Math.cos(d) * lw * 0.45, py + Math.sin(d) * lw * 0.45, '132,96,54', 0.8, 0.9); } } });
  };
  /** 一根埋在地里的木桩，绳头在桩上绕两圈 */
  const post = (x, y, h, turns = 1) => { ell(x, y + 1, 13, 4); fill('rgba(12,10,22,0.6)'); path([[x - 6, y], [x - 5, y - h], [x + 4, y - h - 3], [x + 6, y]]); g.closePath(); fill('#6a4a34'); ink(WOOD, 1, 1.4); for (const e of [-2, 2]) seg(x + e, y - 4, x + e, y - h + 4, WOOD, 0.4, 0.8); if (turns) for (const v of [0, 5]) { seg(x - 6.6, y - h * 0.74 + v, x + 6.6, y - h * 0.74 + v + 1.4, '46,32,30', 1, 6); seg(x - 6.6, y - h * 0.74 + v, x + 6.6, y - h * 0.74 + v + 1.4, STRAW, 1, 4); } };
  /** 两根桩和中间的绳 */
  const bond = (x, y, w, q, now, o = {}) => { const h = o.h ?? 56; post(x - w, y, h); post(x + w, y, h, o.free ? 0 : 1); if (o.glow) glow(x, y - h * 0.4, 84, 0.5 * o.glow, GOLD); cord(x, y - h * 0.72, w - 4, q, { now, ...o }); };
  /** 从一点光飘到 (x1, y1) 的话 */
  const speech = (x, y, x1, y1, now, a, c = CORE) => Y.words(x, y, x1, y1, now, c, a, 22, 16);
  const grace = (x, y, a, now) => { if (a <= 0.01) return; for (let n = 0; n < 9; n++) glow(x + Math.sin(n * 1.7) * 10, lerp(-60, y, n / 8), 70 + n * 4, 0.17 * a, '255,222,150'); for (let n = 0; n < 26; n++) { const t = (now * 0.14 + RND[n]) % 1; spark(x + (RND[n + 30] - 0.5) * 120, lerp(-40, y, t), 1.8, CORE, a * Math.sin(Math.PI * t)); } };

  return {
    tell: ({ s, now }) => {
      // 摩西在前，十二个首领走来站成一片，后面是百姓
      scene(118, 'dawn', 0.45); const q = ramp(s, 0.2, 5); for (const [x, y, k] of [[-300, 144, 0.7], [-180, 140, 0.64], [30, 140, 0.6], [340, 142, 0.62], [460, 140, 0.66], [590, 144, 0.7]]) longTent(x, y, k, 0.6); TRIBES.forEach((t, n) => { const x = 176 + (n % 4) * 52 + (n > 3 && n < 8 ? 22 : 0) + (RND[n] - 0.5) * 14, y = 178 + Math.floor(n / 4) * 30 + (RND[n + 12] - 0.5) * 8, e = ramp(s, 0.2 + n * 0.14, 3 + n * 0.14); K.light(lerp(x + 260, x, e), y, 5.4, t.c, 1); }); speech(76, 196, 200, 200, now, ramp(s, 3, 4.6)); moses(62, 202, 2.2); Y.mass(280, 276, 220, 12, 60, { q, from: [520, 290], r: 3, now });
    },
    word: ({ s, now }) => { scene(112, 'dusk', 0.3); const q = ramp(s, 1.6, 6.4); post(300, 224, 62, 0); post(130, 224, 62, 0); one(60, 150, LAMP, 8, 1, now); speech(66, 152, 214, 184, now, 1 - 0.7 * q); for (let n = 0; n < 60; n++) { const u = n / 60, a = cl(q * 1.4 - u * 0.4), px = lerp(66 + RND[n] * 40, lerp(134, 296, u), ease(a)), py = lerp(150 + RND[n + 60] * 30, 180 + Math.sin(u * Math.PI) * 26, ease(a)); if (q < 0.985) spark(px, py, 2.2, GOLD, 0.9 * a); } fade(ramp(s, 5, 6.8), () => { cord(215, 180, 80, 0, { now }); post(300, 224, 62); post(130, 224, 62); }); },
    knot: ({ s, now }) => { scene(100, 'dusk', 0.4, { hills: 0.5 }); const q = ramp(s, 0.6, 4.4); bond(206, 252, 128, q, now, { h: 132, size: lerp(24, 17, ramp(s, 4.4, 6.4)), lw: 11, sag: 46, glow: ramp(s, 4, 6) }); one(lerp(46, 40, q), 200, LAMP, 8.4, 1, now); },
    done: ({ s, now }) => { scene(116, 'dawn', 0.55); const q = ramp(s, 0.2, 5); bond(84, 170, 46, 1, now, { h: 44, size: 6.4, lw: 3.4, sag: 12 }); pyre(330, 214, 17, now, { fire: 0.8, smoke: 150 * ramp(s, 4.6, 7.6), thick: 0.8 }); const x = lerp(-50, 222, q); Y.prints((t) => [lerp(-40, 200, t), 252], q, STRAW, 1.1, 0.07); sheep(x, 246, 1.5, q < 0.985 ? s * 4 : 0); one(x - 62, 222, LAMP, 8, 1, now); },
    silent: ({ s, now }) => { const k = ramp(s, 0.4, 7.2); scene(112, 'dusk', lerp(0.34, 0.75, k)); disc(lerp(150, 56, k), lerp(54, 104, k), 12, now, 108); longTent(292, 200, 2.1, 0.8); one(286, 182, FATHER, 8.6, 1, now); bond(108, 226, 64, 1, now, { h: 66, size: 8.6, lw: 5.6, sag: 18, glow: ramp(s, 5, 7) }); one(196, 222, VOWER, 7, 1, now); speech(190, 222, 262, 192, now, 1 - ramp(s, 2.4, 3.6), VOWER); },
    loose: ({ s, now }) => { const q = ramp(s, 1.6, 4.4); scene(112, 'dusk', 0.4); longTent(320, 184, 1.7, 0.7); const x = lerp(300, 222, ramp(s, 0, 1.8)); one(x, 170, FATHER, 8.6, 1, now); speech(x - 8, 172, 128, 190, now, ramp(s, 1, 1.8) * (1 - ramp(s, 3.6, 4.6)), FATHER); grace(116, 250, ramp(s, 4.4, 6.8), now); bond(116, 238, 70, 1 - q, now, { h: 72, size: 9.4, lw: 6, sag: lerp(18, 58, q) }); one(218, 244, VOWER, 7.2, 1, now); },
    marry: ({ s, now }) => {
      // 从父亲的帐篷走到丈夫的帐篷，驴背上驮着那根打了结的绳
      scene(116, 'dawn', 0.5); const q = ramp(s, 0.4, 6.6), x = lerp(76, 246, q), y = 228 - Math.sin(q * Math.PI) * 14; longTent(24, 172, 1.5, 0.6); one(30, 160, FATHER, 7.6, 1, now); longTent(366, 172, 1.5, 0.8); one(352, 160, HUSBAND, 7.6, 1, now); Y.prints((t) => [lerp(60, 246, t), 240 - Math.sin(t * Math.PI) * 14], q, VOWER, 1.1, 0.06); Y.donkey(x, y + 16, 1.15, q < 0.985 ? s * 4 : 0, 1); cord(x + 2, y - 34, 24, 1, { size: 4.6, lw: 3, sag: 8 }); one(x + 72, y - 4, VOWER, 7, 1, now);
    },
    two: ({ s, now }) => {
      // 左边太阳落了，结还在；右边当天就松开了
      scene(104, 'dusk', 0.45); const a = ramp(s, 0.3, 3), b = ramp(s, 3, 6); bond(96, 184, 64, 1, now, { h: 62, size: 8.6, lw: 5.6, sag: 16, glow: a }); bond(300, 184, 64, 1 - b, now, { h: 62, size: 8.6, lw: 5.6, sag: lerp(16, 50, b) }); one(70, 232, VOWER, 6.6, 1, now); one(128, 238, HUSBAND, 7.4, 1, now); one(274, 232, VOWER, 6.6, 1, now); const hx = lerp(344, 324, ramp(s, 2.6, 4)); one(hx, 226, HUSBAND, 7.4, 1, now); speech(hx - 4, 220, 304, 160, now, ramp(s, 2.6, 3.4) * (1 - ramp(s, 5, 6)), HUSBAND); fade(ramp(s, 5, 7), () => glow(274, 220, 60, 0.5, GOLD));
    },
    alone: ({ s, now }) => { const k = ramp(s, 0.2, 6.6); sky(1); air('rain', 0.5); far(120, 0.8); earth(124, '#28263a', SAND, 0.5); longTent(96, 186, 1.7, 0.7); one(150, 216, VOWER, 7.6, 1, now); for (let n = 0; n < 15; n++) { const t = (now * 0.3 + n * 0.17) % 1, y = 20 + RND[n] * 80, x = -60 + t * 540; shape([[x, y], [x + 26, y - 5, x + 52, y + 1], [x + 74, y + 5, x + 92, y - 2]]); ink(LAMP, 0.32 * Math.sin(Math.PI * t), 1.1); } bond(294, 244, 74, 1, now * 2.2, { h: 78, size: lerp(13, 10.4, k), lw: 5.4, sag: 18, glow: k }); moonAt(330, 40, 13, 0.4, 1); },
    home: ({ s, now }) => { inside(now); const a = ramp(s, 0.4, 3.2), b = ramp(s, 3.4, 6); mat(92, 236, 66, 20); mat(312, 236, 66, 20); one(92, 212, VOWER, 7.4, 1, now); one(312, 210, HUSBAND, 8, 1, now); speech(100, 206, 300, 204, now, (1 - ramp(s, 3, 4)) * ramp(s, 0.2, 1)); bond(202, 206, 62, a, now, { h: 70, size: 8.8, lw: 5.8, sag: lerp(34, 16, a), glow: b }); },
    undo: ({ s, now }) => { inside(now); const q = ramp(s, 1.6, 4.4), x = lerp(312, 268, ramp(s, 0, 1.6)); mat(92, 236, 66, 20); one(92, 212, VOWER, 7.4, 1, now); one(x, 196, HUSBAND, 8, 1, now); speech(x - 6, 192, 206, 170, now, ramp(s, 1, 1.8) * (1 - ramp(s, 4, 5)), HUSBAND); fade(ramp(s, 4.4, 6.6), () => { glow(92, 206, 90, 0.55, GOLD); }); bond(180, 226, 58, 1 - q, now, { h: 74, size: 8.8, lw: 5.8, sag: lerp(16, 62, q) }); },
    days: ({ s, now }) => {
      // 太阳一次次过去，结越来越紧，影子越来越长
      const t = ramp(s, 0, 7.6) * 3, d = s < 7.6 ? t % 1 : 0.9, x = lerp(370, 30, d); scene(122, 'noon', 0.15 + 0.5 * Math.sin(Math.PI * d)); if (d > 0.8) air('dusk', (d - 0.8) * 2.4); disc(x, 128 - Math.sin(Math.PI * d) * 96, 13, now, 118); const lean = (200 - x) * 0.3; for (const e of [-110, 110]) { path([[200 + e - 6, 246], [200 + e + 6, 246], [200 + e + lean * 1.4 + 4, 262], [200 + e + lean * 1.4 - 4, 262]]); g.closePath(); fill('rgba(10,8,20,0.5)'); } bond(200, 244, 110, 1, now, { h: 92, size: lerp(18, 10.5, ramp(s, 0, 7.6)), lw: 8, sag: 26, glow: ramp(s, 5.6, 7.6) }); one(48, 206, VOWER, 7, 1, now); one(352, 200, HUSBAND, 8, 1, now);
    },
    late: ({ s, now }) => { sky(1); far(116, 0.7); earth(120, '#241f34', SAND, 0.5); moonAt(66, 42, 14, 0.6, 1); const q = ramp(s, 1.2, 3.8), d = ramp(s, 3.6, 6.6); longTent(326, 164, 1.2, 0.4); bond(130, 236, 78, 1 - q, now, { h: 80, size: 10, lw: 6.4, sag: lerp(18, 66, q) }); one(56, 262, VOWER, 7, 1, now); const hx = 268, hy = 204; speech(hx - 8, hy, 150, 190, now, ramp(s, 0.4, 1.2) * (1 - ramp(s, 3.4, 4.2)), HUSBAND); one(hx, hy, HUSBAND, 9, 1 - 0.35 * d, now); for (let n = 0; n < 22; n++) { const e = ease(cl(d * 1.6 - RND[n] * 0.6)), px = lerp(130 + (RND[n + 30] - 0.5) * 80, hx + (RND[n + 60] - 0.5) * 44, e), py = lerp(226 + RND[n + 90] * 14, hy - 4 + (RND[n + 120] - 0.5) * 34, e) - Math.sin(e * Math.PI) * 40; if (d > 0.01) glow(px, py, 24, 0.3 * cl(d * 3), '74,50,74'); } fade(d, () => one(hx, hy, HUSBAND, 6, 0.55, now)); },
    both: ({ s, now }) => { scene(110, 'dawn', 0.4); const a = ramp(s, 0.2, 3), b = ramp(s, 2, 5); longTent(94, 178, 1.55, 0.3 + 0.5 * a); longTent(306, 178, 1.55, 0.3 + 0.5 * b); one(74, 166, FATHER, 8, a, now); one(116, 206, VOWER, 6.4, a, now); one(330, 166, HUSBAND, 8, b, now); one(286, 206, VOWER, 6.4, b, now); bond(94, 262, 50, 1, now, { h: 34, size: 5.4, lw: 3.4, sag: 8, a, glow: 0.6 * a }); bond(306, 262, 50, 1, now, { h: 34, size: 5.4, lw: 3.4, sag: 8, a: b, glow: 0.6 * b }); },
  };
  function inside(now) { Y.inside(214); Y.box(338, 184, 52, 32, '#5e4434', WOOD, 0.9, 1.2); for (const v of [195, 206]) seg(340, v, 388, v, SAND, 0.3, 0.8); Y.lamp(364, 178, 1, now, 1); glow(330, 170, 190, 0.22); }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
