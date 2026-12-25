// 《利未记》第 17 章故事版的画面：宰牲口要带到会幕门口，谁都不可吃血。
// 血 = 生命：活的动物身子里一点暖红的光，一闪一闪；离开身子的血只画盆里、坛脚和土里的一点深红。
// 山羊鬼不画样子，只画野外一堆乱石、冷了的灰。以色列人 蓝白，外族人 淡绿，亚伦 橙，摩西 金加杖。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { beasts } from './leviticus-11.js';
import { dwell } from './leviticus-12.js';

const RND = (() => { const r = seeded(1717); return Array.from({ length: 900 }, () => r()); })();
export const STRANGER = '176,232,190';
const LIFE = '255,120,90', RED = '150,36,42';

export const BEATS = [
  { at: '不论在营里还是营外', set: 'bring', dur: 8, p: { on: 1 } },
  { at: '谁不这样做', set: 'cut', dur: 7, p: { on: 1 } },
  { at: '从前以色列人就', set: 'field', dur: 8, p: { on: 1 } },
  { at: '山羊鬼」', set: 'stones', dur: 7, p: { on: 1 } },
  { at: '都要带到会幕门口', set: 'strangers', dur: 7.5, p: { on: 1 } },
  { at: '谁都不可吃血', set: 'table', dur: 7, p: { on: 1 } },
  { at: '因为肉体的生命在血里', set: 'life', dur: 8, p: { on: 1 } },
  { at: '放在坛上为你们的', set: 'altar', dur: 8, p: { on: 1 } },
  { at: '用土盖上', set: 'cover', dur: 7.5, p: { on: 1 } },
  { at: '耶和华又说了一遍', set: 'all', dur: 8, p: { on: 1 } },
  { at: '自己死的或被野兽', set: 'found', dur: 8, p: { on: 1 } },
  { at: '要是他不洗', set: 'bear', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, seg, sky } = K, A = beasts(K), D = dwell(K), { altar, ash, bird, bowl, bull, cloth, day, dove, earth, fade, far, fire, folk, fume, glow, goat, gone, gore, line, loaf, longTent, mat, moses, near, one, prints, pyre, ram, rock, rows, shade, shape, sheep, shrub, tent, water, wild } = D, { gazelle, lion } = A;

  const plain = (d, y = 118, c = '#262038') => { sky(1); K.dawn(d); far(y, 0.6); earth(y, c, SAND, 0.5); };
  const ME = (x, y, now, a = 1, r = 8) => one(x, y, LAMP, r, a, now);
  /** 身子里的一点命：像心跳一样一亮一暗 */
  const beat = (x, y, r, now, a = 1) => { const p = 0.6 + 0.4 * Math.max(Math.sin(now * 4), Math.sin(now * 4 + 0.9) * 0.7); glow(x, y, r * 4 * p, 0.8 * a, LIFE); ell(x, y, r * (0.85 + 0.2 * p), r * (0.85 + 0.2 * p)); fill(`rgba(255,150,110,${a})`); };
  const heap = (x, y, k) => { for (const [u, w, h] of [[-6, 46, 27], [-30, 30, 15], [27, 40, 18], [8, 24, 10], [-14, 18, 8]]) rock(x + u * k, y, w * k, h * k, '#4b4150'); };
  return {
    bring: ({ s, now }) => { plain(0.44, 112); rows(132, 0.7, 0.5, (x) => x > 250); tent(now, 316, 186, 10, 1); const q = ramp(s, 0.2, 6), t = q < 0.985 ? s * 4 : 0, d = lerp(-300, 0, q); bull(74 + d, 184, 1.1, t); sheep(168 + d, 190, 1.1, t + 1); goat(110 + d, 252, 1.3, t + 2); for (const [a, b] of [[134, 150], [208, 172], [166, 222]]) ME(a + d, b, now, 1, 7); prints((u) => [lerp(-260, 60, u), 258], q, SAND, 1.2, 0.06); one(262, 214, AARON, 9, 1, now); moses(346, 246, 1.5); },
    cut: ({ s, now }) => { plain(0.08, 104); for (const [a, b, k] of [[-70, 132, 0.6], [16, 126, 0.56], [100, 134, 0.6], [-30, 176, 0.76], [74, 184, 0.8], [-90, 236, 0.95], [24, 246, 0.98]]) longTent(a, b, k, 0.95); const q = ramp(s, 0.4, 4.6), g1 = ramp(s, 4.4, 6.4), x = lerp(136, 312, q); prints((t) => [lerp(136, 304, t), 226 - Math.sin(t * 3) * 6], q, LAMP, 1.2, 0.07); if (g1 < 1) ME(x, 206, now, (1 - 0.4 * q) * (1 - g1), 9); gone(x, 206, 9, g1); },
    field: ({ s, now }) => { day(0.42); far(108, 0.8); earth(108, '#322a38', SAND, 0.5); const q = ramp(s, 1.4, 6.4); heap(70, 206, 1.1); fire(68, 178, 0.9, now, 1 - q); fume(70, 160, 90 * (1 - q), 12, now, 1 - q); if (q > 0.3) fade(q, () => ash(70, 178, 18, 0.7)); pyre(300, 214, 17, now, { fire: 0.3 + 1.2 * q, smoke: 240 * q, load: 0 }); prints((t) => [lerp(106, 236, t), 246 - Math.sin(t * 3) * 6], q, LAMP, 1.3, 0.09); const x = lerp(110, 220, q); ME(x, 218, now, 1, 9); sheep(x - 34, 246, 0.9, q > 0.01 && q < 0.98 ? s * 4 : 0); one(362, 196, AARON, 9, 1, now); },
    stones: ({ s, now }) => { sky(1); far(112, 0.5); earth(112, '#221c30', SAND, 0.4); for (let n = 0; n < 8; n++) shrub(-20 + n * 66, 140 + (n % 3) * 44, 0.8); heap(286, 206, 1.7); ash(222, 226, 26, 0.7); const q = ramp(s, 1.2, 6), x = lerp(206, 70, q); for (const [a, b, e] of [[0, 0, 0], [26, 12, 1], [20, -14, 2]]) ME(x + a, 206 + b, now + e, lerp(0.55, 1, q), 7); prints((t) => [lerp(210, 88, t), 242], q, LAMP, 1.2, 0.1); glow(10, 170, 60 + 130 * q, 0.6 * q, GOLD); longTent(-60, 190, 0.9, 0.9); },
    strangers: ({ s, now }) => { plain(0.4, 110); tent(now, 200, 158, 8.4, 1); pyre(200, 236, 12, now, { fire: 1, smoke: 0, load: 0 }); const q = ramp(s, 0.2, 5.6), t = q < 0.985 ? s * 4 : 0, d = lerp(230, 0, q); K.at(108 - d, 240, 0, () => ram(0, 0, 1.15, t)); ME(76 - d, 194, now, 1, 9); folk(54 - d, 208, 1, 5); K.at(296 + d, 240, 0, () => { g.scale(-1, 1); ram(0, 0, 1.15, t); }); one(328 + d, 194, STRANGER, 9, 1, now); one(350 + d, 208, STRANGER, 5, 1, now + 1); one(200, 182, AARON, 8, 1, now); },
    table: ({ s, now }) => { D.inside(150); const q = ramp(s, 0.8, 5); mat(176, 256, 150, 44); loaf(96, 232, 0.9); loaf(130, 242, 0.9); bowl(196, 238, 0.7, 0.7, '176,130,84'); bowl(258, 228, 0.55, 0.8, '206,176,110'); gore(lerp(166, 356, q), lerp(214, 190, q) - Math.sin(Math.PI * q) * 26, 25); for (const [a, b, c] of [[70, 184, LAMP], [128, 176, LAMP], [196, 178, STRANGER], [252, 186, LAMP]]) one(a, b, c, 8, 1, now + a); },
    life: ({ s, now }) => { plain(0.3, 120); const q = ramp(s, 0.4, 3); shade(196, 236, 96, 9); sheep(190, 234, 3.1, 0); beat(196, 168, 7, now, q); [[[214, 150], [262, 158]], [[222, 178], [236, 224]], [[206, 190], [222, 224]], [[178, 190], [166, 224]], [[166, 176], [150, 222]], [[172, 150], [140, 162]]].forEach(([[a, b], [c, d]], m) => { shape([[196, 168], [a, b, c, d]]); ink(LIFE, 0.3 * q, 4.5); for (let n = 0; n < 5; n++) { const u = (now * 0.3 + n / 5 + m * 0.13) % 1, x = (1 - u) ** 2 * 196 + 2 * u * (1 - u) * a + u * u * c, y = (1 - u) ** 2 * 168 + 2 * u * (1 - u) * b + u * u * d; ell(x, y, 2.2, 2.2); fill(`rgba(255,196,150,${q * Math.sin(Math.PI * cl(u * 0.9 + 0.08))})`); } }); },
    altar: ({ s, now }) => { plain(0.24, 96); const V = near({ x: 196, y: 208, k: 27 }), c = ramp(s, 3.8, 7.4); shade(200, 230, 130, 14); altar(V, 0, 0, now, { fire: 1 }); const p = ramp(s, 0.8, 1.8), e = 1 - ramp(s, 4.6, 5.6); at(76, 172, 0.55 * p * e, () => gore(0, 0, 25)); if (p * e > 0.4) for (let n = 0; n < 9; n++) { const t = (now * 1.1 + n / 9) % 1; ell(98 + t * 14, 186 + t * t * 42, 2, 3.4); fill(`rgb(${RED})`); } ell(120, 232, 34 * ramp(s, 1.6, 4.4), 5 * ramp(s, 1.6, 4.4)); fill(`rgba(${RED},0.85)`); one(56, 146, AARON, 9, 1, now); [[326, 214], [352, 200], [372, 224], [340, 244], [310, 250]].forEach(([a, b], n) => { glow(a, b, 30 * c, 0.6 * c, GOLD); one(a, b, n === 2 ? STRANGER : LAMP, 5.4, 0.55 + 0.45 * c, now + n); }); glow(196, 130, 130 * c, 0.4 * c, GOLD); },
    cover: ({ s, now }) => { wild(110, 0.42, 6); const q = ramp(s, 1, 6); for (let n = 0; n < 2; n++) gazelle(lerp(250, 440, ramp(s, 0, 7)) + n * 54, 150 + n * 8, 0.62, s * 7 + n); ell(192, 245, 25, 5); fill(`rgba(${RED},0.9)`); ell(210, 248, 13, 3); fill(`rgba(${RED},0.9)`); shape([[196 - 66 * q, 252], [196 - 40 * q, 252 - 26 * q, 196, 252 - 32 * q], [196 + 40 * q, 252 - 26 * q, 196 + 66 * q, 252], [196, 258, 196 - 66 * q, 252]]); g.closePath(); fill('#6a4c34'); ink(SAND, q, 1.4); for (let n = 0; n < 24; n++) { const t = (now * 1.2 + RND[n]) % 1; if (q > 0.01 && q < 0.97) { ell(196 + (RND[n + 30] - 0.5) * 50 * (0.4 + t), lerp(170, 236, t * t), 2 + RND[n + 60] * 1.6, 1.8); fill('#9a7450'); } } ME(196, 160, now, 1, 10); at(322, 214, 0.2, () => { shape([[0, -52], [30, -30, 28, 0], [30, 30, 0, 52]]); ink('60,38,28', 1, 6); shape([[0, -52], [30, -30, 28, 0], [30, 30, 0, 52]]); ink(WOOD, 1, 3.8); seg(0, -52, 0, 52, STRAW, 1, 1.1); }); for (const e of [0, 7]) { seg(296 + e, 252, 306 + e, 186, WOOD, 1, 2); for (const d of [-3, 3]) seg(306 + e, 188, 306 + e + d, 196, LAMP, 1, 1.4); } },
    all: ({ s, now }) => { wild(100, 0.46, 5); const q = (n) => ramp(s, 0.3 + n * 0.6, 1.8 + n * 0.6); bull(82, 176, 1, 0); beat(80, 140, 3.6, now, q(0)); gazelle(196, 168, 1, 0); beat(196, 128, 3, now + 0.7, q(1)); sheep(300, 170, 1.05, 0); beat(302, 148, 3, now + 1.3, q(2)); goat(96, 250, 1.25, 0); beat(94, 222, 3, now + 2, q(3)); dove(196, 246, 1, 1, now); beat(192, 233, 2.4, now + 2.4, q(4)); ram(300, 250, 1.1, 0); beat(300, 226, 3, now + 3, q(5)); for (const [a, b, n] of [[130, 52, 0], [264, 66, 1]]) { bird(a + Math.sin(now * 0.5 + n) * 10, b, 1.2, now * 6 + n); beat(a + Math.sin(now * 0.5 + n) * 10, b, 1.8, now + n, q(5)); } },
    found: ({ s, now }) => { const q = ramp(s, 0.4, 7.2); sky(0.4 + 0.6 * q); K.dawn(lerp(0.5, 0.14, q)); far(112, 0.9); earth(112, '#282238', SAND, 0.5); lion(lerp(112, 30, q), 158, 0.72, s * 4, now, -1); prints((t) => [lerp(66, 104, t), lerp(232, 168, t)], 1, SAND, 1.5, 0.14); for (let n = 0; n < 9; n++) { const a = RND[n] * 6; ell(56 + Math.cos(a) * 26 * RND[n + 9], 244 + Math.sin(a) * 9, 5, 3.4); fill('#c8c4d4'); ink('240,238,250', 0.8, 0.8); } water(200, 222, 1.15, now); line(272, 154, 382, 154, 92); fade(ramp(s, 2.8, 4.4), () => { cloth(284, 157, 40, 52, now, { drip: 1 - ramp(s, 5, 7.4) }); cloth(332, 157, 38, 46, now + 1, { drip: 1 - ramp(s, 5, 7.4), stripe: '238,100,86' }); }); const w = ramp(s, 0.6, 2.4); ME(lerp(110, 200, w), lerp(204, 190, w), now, lerp(0.5, 1, q), 9); if (w > 0.9) for (let n = 0; n < 7; n++) { const t = (now * 0.8 + n / 7) % 1; ell(200 + (RND[n] - 0.5) * 24, 202 + t * 22, 1.6, 3); fill(`rgba(176,212,255,${1 - t})`); } },
    bear: ({ s, now }) => { sky(1); far(118, 0.5); earth(118, '#201b2e', SAND, 0.4); water(88, 214, 1.2, now); const q = ramp(s, 0.6, 6), x = lerp(150, 322, q), y = 212; prints((t) => [lerp(150, 314, t), 246], q, LAMP, 1.2, 0.08); ME(x, y, now, lerp(0.7, 0.4, q), 9); for (let n = 0; n < 12; n++) { const m = n * 2.4, a = ramp(s, 0.4 + n * 0.2, 2 + n * 0.2); for (const [z, b] of [[17, 0.09], [10, 0.14]]) { ell(x + Math.cos(m) * 17, y + Math.sin(m) * 13, z * 1.2, z); fill(`rgba(128,126,150,${b * a * 0.55})`); } } longTent(-40, 190, 0.9, 0.9); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
void L; void R; void cl;
