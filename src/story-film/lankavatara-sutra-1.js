// 《楞伽经·开经》故事版的画面。只有两行原文，四刻：写下经名、佛的光过海到岛上、三宝（佛、法、僧）、向一切佛和菩萨行礼。
// 布景和人物照《罗婆那王劝请品》（lankavatara-sutra-2.js 开头）。
import { GOLD, L, LAMP, R, cl, lerp, ramp, makeFilm, seeded } from './kit.js';
import { BODHI, JADE, tools } from './legacy/lotus-sutra-2.js';
import { lanka } from './legacy/lankavatara-sutra-2.js';

export const BEATS = [
  { at: '第一行是经名', set: 'title', dur: 7, p: { on: 1 } },
  { at: '佛来到这座岛上说法', set: 'cross', dur: 7.5, p: { on: 1 } },
  { at: '三宝是佛', set: 'three', dur: 7.5, p: { on: 1 } },
  { at: '礼敬一切佛和菩萨', set: 'homage', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, ell, fill, ink, light, path, seg, sky } = K;
  const T = tools(K), N = lanka(K, T), { ocean, malaya, jewel, maha } = N, { sh, veil, box, ground, hills, glow, enthroned, bodhi, monk, lotus, oil, dotted } = T;
  const leaf = (x, y, w, h, t, seed = 1, k = 1) => { g.save(); g.translate(x, y); sh(`M${-w} ${-h * 0.9} L${w * 0.99} ${-h} L${w} ${h * 0.92} L${-w * 0.99} ${h} Z`); fill('#c8a868'); ink(GOLD, 1, 1.6); seg(-w * 0.93, 0, w * 0.93, 0, '150,110,60', 0.5, 1); for (const e of [-1, 1]) { ell(e * w * 0.42, 0, 2.6 * k, 2.6 * k); fill('#1c2438'); } g.save(); g.beginPath(); g.rect(-w, -h, w * 2 * t, h * 2); g.clip(); { const r = seeded(seed * 97 + 11); for (const v of k > 1 ? [-0.66, -0.34, 0.34, 0.66] : [-0.5, 0.5]) for (let u = -w * 0.84; u < w * 0.82;) { const q = (3 + r() * 5) * k; seg(u, v * h, u + q, v * h + (r() - 0.5) * 1.6, '80,54,30', 0.72, 1.3 * k); u += q + (2.6 + (r() > 0.8 ? 4 : 0)) * k; } } /* 字只画成细短的点划 */ g.restore(); g.restore(); };
  const all = {
    title({ s }) { sky(1); const w = cl((s - 0.4) / 4.6), t = ramp(s, 4.4, 6.6); malaya(200, 156, 0.62, { lit: 0.3 + 0.7 * t }); ocean(152, { storm: 0.1, rows: 6 }); ground(200, '#2a2a40', 0.07); glow(200, 208, 120 + 80 * t, GOLD, 0.22 + 0.3 * t); leaf(200, 226, 158, 25, w, 1, 1.15); light(lerp(52, 340, w), 198 - 6 * t, 5.6, LAMP, 1); oil(22, 262, 58); oil(378, 262, 58); }, // 贝叶上写下经名，后面的岛亮起来
    cross({ s }) { sky(1); const t = ramp(s, 0.5, 5.6); malaya(276, 206, 0.92, { lit: 0.25 + 0.75 * ramp(s, 3.6, 6.4) }); ocean(202, { storm: 0.14 }); const F = (q) => [lerp(-10, 112, q), lerp(236, 222, q) - Math.sin(q * Math.PI) * 10]; for (const e of [-1, 1]) for (let r = 0; r < 3; r++) { const p = []; for (let q = Math.max(0, t - 0.75); q <= t; q += 0.03) { const [a, b] = F(q); p.push([a, b + 6 + e * (t - q) * (18 + r * 16) + Math.sin(q * 20 + T.now + r) * 1.2]); } if (p.length > 1) { path(p); ink(r ? LAMP : GOLD, 0.75 - r * 0.2, 1.6); } } const [x, y] = F(t); glow(x, y - 30, 90, GOLD, 0.4); enthroned(x, y, 84); for (let n = 0; n < 9; n++) { ell(x + Math.sin(T.now + n) * (6 + n * 2), y + 10 + n * 6, 26 - n * 2, 1.1); fill(`rgba(${GOLD},${0.65 - n * 0.06})`); } }, // 佛的光从海上过来，岛上一层层亮
    three({ s }) { sky(1); hills(158); ground(174, '#1f2a44', 0.06); const a = [0, 1, 2].map((n) => ramp(s, 0.2 + n * 1.8, 1.9 + n * 1.8)); [74, 200, 326].forEach((x, n) => { jewel(x, 238, 104, 44, [1, 6, 5][n], 0.25 + 0.75 * a[n]); glow(x, 150, 74, GOLD, 0.4 * a[n]); }); veil(0.12 + 0.88 * a[0], () => enthroned(74, 196, 78)); veil(0.12 + 0.88 * a[1], () => { lotus(200, 196, 78, { line: JADE, deep: ['#1c4a44', '#2a665a', '#3a8270'] }); for (let n = 0; n < 5; n++) box(166 + (n % 2), 162 - n * 6, 68, 6, n % 2 ? '#c2a468' : '#b0905a', '90,64,34', 1, 1); for (const u of [184, 216]) seg(u, 168, u, 137, '110,60,40', 1, 1.6); leaf(200, 126, 38, 9, 1, 2, 0.6); }); veil(0.12 + 0.88 * a[2], () => { T.tree(326, 194, 0.95, {}); for (const [x, y] of [[290, 200], [314, 204], [338, 204], [362, 200], [302, 188], [350, 188]]) monk(x, y, 5.4); }); }, // 佛、写下来的道理、修行的僧团
    homage({ s }) { sky(1); ocean(150, { storm: 0.07, rows: 6 }); ground(192, '#242c50', 0.06); const N0 = [[200, 130, 74], [100, 118, 52], [300, 118, 52], [24, 92, 42], [376, 92, 42], [148, 60, 34], [252, 60, 34], [-70, 116, 50], [470, 116, 50], [-160, 76, 42], [560, 76, 42], [-250, 116, 46], [650, 116, 46]]; glow(200, 110, 260, GOLD, 0.2 + 0.25 * ramp(s, 0.2, 5)); N0.forEach(([x, y, w], n) => enthroned(x, y, w, ramp(s, -0.6 + n * 0.3, 0.8 + n * 0.3))); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, i = n >> 1; bodhi(200 + e * (62 + i * 42), 186 + (i % 2) * 16, 5, ramp(s, 1.6 + i * 0.3, 2.9 + i * 0.3)); } maha(200, 190, 7, ramp(s, 1.4, 2.8)); const u = ramp(s, 4.4, 6.6); for (let n = -5; n <= 5; n++) light(200 + n * 34, 238 + 16 * u + (n % 2 ? 5 : 0), n ? 4.4 : 7, LAMP, 1); dotted((k) => [200, lerp(230 + 16 * u, 212, k)], 3, LAMP, 0.9 * u, 1.8, u); }, // 一尊尊佛、一位位菩萨亮起来，下面的人低下去行礼
  };
  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (o) => { T.now = o.now; f(o); }]));
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
