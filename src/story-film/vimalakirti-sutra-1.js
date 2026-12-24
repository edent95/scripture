// 《维摩诘经·开经》故事版的画面。只有两行原文，四刻：写经名、城里那位在家人、向一切佛和菩萨行礼、下一章的园林。
// 布景和人物照《佛国品》（vimalakirti-sutra-2.js 开头）。
import { GOLD, L, LAMP, R, cl, lerp, ramp, makeFilm } from './kit.js';
import { BLUE, BODHI, JADE, PINK, RND, tools } from './lotus-sutra-2.js';
import { vimala } from './vimalakirti-sutra-2.js';

export const BEATS = [
  { at: '第一行是经名', set: 'title', dur: 7, p: { on: 1 } },
  { at: '名声清净无垢的人', set: 'spotless', dur: 7.5, p: { on: 1 } },
  { at: '礼敬一切佛与菩萨', set: 'homage', dur: 7.5, p: { on: 1 } },
  { at: '城外的一座园林', set: 'road', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, sky } = K;
  const T = tools(K), V = vimala(K, T), { script, vima, city, street } = V;
  const { sh, veil, box, flood, ground, hills, glow, buddha, enthroned, bodhi, tree, hall, dotted, oil } = T;
  const all = {
    title({ s }) { sky(1); hills(186); ground(206, '#1c2a34'); const w = cl((s - 0.4) / 4.6), t = ramp(s, 4.6, 6.6); glow(200, 142, 130 + 90 * t, GOLD, 0.25 + 0.4 * t); box(66, 176, 268, 9, '#8a6040', GOLD, 1, 1.3); for (const x of [92, 300]) box(x, 185, 8, 36, '#7a5234', GOLD, 1, 1.1);
      sh('M44 146 C52 126 58 122 72 122 L328 122 C342 122 348 126 356 146 C348 168 342 172 328 172 L72 172 C58 172 52 168 44 146 Z'); fill('#c8a868'); ink(GOLD, 1, 1.8); K.seg(54, 147, 346, 147, '150,110,60', 0.5, 1); ell(200, 147, 4, 4); fill('#1c2438'); g.save(); g.beginPath(); g.rect(72, 118, 256 * w, 58); g.clip(); for (const [y, d] of [[135, 1], [159, 5]]) { script(74, y, 112, '70,44,26', 1, d, 1.15); script(216, y, 112, '70,44,26', 1, d + 2, 1.15); } g.restore(); { const x = lerp(76, 326, w); light(x, 128 - 10 * t, 5.6, LAMP, 1); } oil(28, 236, 66); oil(372, 236, 66); }, // 贝叶上写下经名
    spotless({ s }) { street(214, { seed: 2 }); const t = ramp(s, 0.8, 5); glow(200, 176, 60 + 200 * t, '255,190,110', 0.6); for (let n = 0; n < 14; n++) { const x = L + 40 + n * 88 + (n % 2) * 20; if (Math.abs(x - 200) < 50) continue; const q = cl(t * 1.6 - Math.abs(x - 200) / 420); light(x, 236 + (n % 3) * 6, 4.2, LAMP, 1 - q); light(x, 236 + (n % 3) * 6, 4.2, GOLD, q); } vima(200, 226, 11); for (let n = 0; n < 210; n++) { const q = (T.now * 0.05 + RND[n]) % 1, x0 = L + q * 1240, y0 = 150 + RND[n + 80] * 96, dx = x0 - 200, dy = y0 - 226, d = Math.hypot(dx, dy) || 1, R0 = 30 + 78 * t, k = d < R0 ? R0 / d : 1; ell(200 + dx * k, Math.min(256, 226 + dy * k), 1.1 + RND[n + 9] * 0.9, 1 + RND[n + 9] * 0.7); fill(`rgba(214,184,150,${0.8 * Math.min(1, q * 8, (1 - q) * 8)})`); } }, // 街上的尘土飘不到他身上
    homage({ s }) { sky(1); hills(166); ground(188, '#1c2a40'); const t = ramp(s, 0.2, 4.6); glow(200, 120, 280, GOLD, 0.2 + 0.3 * t); const N = [[200, 124, 76], [92, 112, 52], [308, 112, 52], [20, 86, 40], [380, 86, 40], [146, 58, 34], [254, 58, 34], [-70, 110, 50], [470, 110, 50], [-160, 70, 42], [560, 70, 42], [-250, 110, 46], [650, 110, 46]]; N.forEach(([x, y, w], n) => enthroned(x, y, w, ramp(s, 0.1 + n * 0.28, 1.2 + n * 0.28))); for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1, i = n >> 1; bodhi(200 + e * (40 + i * 40), 178 + (i % 2) * 14, 5, ramp(s, 2.4 + i * 0.16, 3.4 + i * 0.16)); } const u = ramp(s, 4.6, 6.4); light(200, 226 + 14 * u, 7.4, LAMP, 1); dotted((k) => [200, lerp(224 + 14 * u, 140, k)], 8, LAMP, 0.9 * u, 2, u); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) light(200 + e * (34 + n * 30), 232 + 11 * u + (n % 2) * 4, 4, LAMP, 0.9); }, // 一尊尊佛、一位位菩萨都亮起来，下面的人低下去行礼
    road({ s }) { sky(1); hills(150); ground(172, '#1c3436'); city(74, 196, 0.72, { open: 1 }); const F = (q) => [lerp(78, 312, q), 204 + Math.sin(q * Math.PI) * 32]; { const a = [], b = []; for (let q = 0; q <= 1.01; q += 0.05) { const [x, y] = F(q); a.push([x, y - 6]); b.unshift([x, y + 6]); } path([...a, ...b]); g.closePath(); fill('#5a4c3a'); ink(GOLD, 0.8, 1.2); } const t = ramp(s, 0.8, 5.4); for (const [x, y, k] of [[262, 190, 0.8], [372, 190, 0.9], [440, 200, 1], [530, 200, 1], [620, 200, 1], [290, 182, 0.6]]) tree(x, y, k, { fruit: 0.42 }); glow(324, 170, 40 + 90 * t, GOLD, 0.6 * t); enthroned(326, 196, 54, 0.12 + 0.88 * ramp(s, 3.6, 6.4)); dotted(F, 18, GOLD, 0.95, 2.2, t); { const [x, y] = F(t); light(x, y, 6, LAMP, 1 - ramp(s, 5.4, 6.6) * 0.4); } }, // 从城里出来，沿路走到城外的园子
  };
  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (o) => { T.now = o.now; f(o); }]));
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
