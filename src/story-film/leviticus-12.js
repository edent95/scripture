// 《利未记》第 12 章故事版的画面：女人生完孩子以后的日子，和她带来的羊羔、鸟。
// 母亲 = 淡粉的光，孩子 = 一点小光；祭司 橙，家里人 蓝白。不画身体，只画帐篷、日子（太阳、月亮、数日子的小石子）、路和坛。
//
// ── 第 13–15 章也用的零件：const D = dwell(K)  连同 leviticus-10.js priestly(K) 的全部，再加 ──
//   D.home(x, y, k, lit, shut)  一座近看的长帐篷，shut 0–1 门口的帘子放下几成
//   D.week(q, n, o)  太阳沿天弧一天留下一个，q 演到几成，n 几天；D.moonAt(x, y, r, ph) 月亮的圆缺，ph 0 新月 0.5 满月
//   D.pebbles(x, y, n, q, seed)  数日子的小石子堆；D.priest(x, y, now, o) 祭司和他手里的油灯；D.mould(x, y, w, h, now, o) 有斑的布
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { priestly } from './legacy/leviticus-10.js';

export const MOTHER = '255,206,222';
const RND = (() => { const r = seeded(1212); return Array.from({ length: 900 }, () => r()); })();

export function dwell(K) {
  const { g, at, ell, fill, ink, path, seg } = K, W = priestly(K), { cloth, fade, glow, lamp, longTent, one, shape } = W;
  const home = (x, y, k, lit = 0.8, shut = 0) => { longTent(x, y, k, lit); if (shut > 0.01) at(x, y, 0, () => { g.scale(k, k); const h = (u) => -(Math.abs(u) > 34 ? 14.4 * (38.4 - Math.abs(u)) / 4.4 : 14.4), S = () => { g.beginPath(); for (let n = 0; n <= 22; n++) { const u = -37.6 + (n / 22) * 75.2; g.lineTo(u, h(u)); } for (let n = 22; n >= 0; n--) { const u = -37.6 + (n / 22) * 75.2; g.lineTo(u, h(u) * (1 - shut) + Math.sin(n * 1.3) * 0.5); } g.closePath(); }; S(); fill('#4a3730'); g.save(); S(); g.clip(); for (let n = 0; n < 15; n++) seg(-37.6 + n * 5.4, -16, -38.4 + n * 5.5, 1, n % 2 ? '214,176,130' : '30,20,24', n % 2 ? 0.28 : 0.5, 0.8); g.restore(); S(); ink(STRAW, 0.9, 0.8); }); };
  const week = (q, n = 7, { x0 = 30, x1 = 370, base = 82, top = 18, r = 8, a = 1 } = {}) => { for (let m = 0; m < n; m++) { const k = cl(q * n - m); if (k <= 0) continue; const t = n > 1 ? m / (n - 1) : 0.5, x = lerp(x0, x1, t), y = base - Math.sin(Math.PI * t) * (base - top) + (1 - k) * 26, last = m === Math.min(n - 1, Math.floor(q * n - 0.001)); fade(k * a, () => { glow(x, y, r * (last ? 6 : 3.4), last ? 0.6 : 0.34, '255,196,116'); ell(x, y, r, r); fill(last ? '#f7d896' : '#c99a58'); ink(GOLD, last ? 1 : 0.7, 1.1); }); } };
  const moonAt = (x, y, r, ph, a = 1) => fade(a, () => { glow(x, y, r * 3.4, 0.2, GOLD); ell(x, y, r, r); fill('#1c2644'); ink(GOLD, 0.45, 0.8); const f = (1 - Math.cos(ph * TAU)) / 2, e = ph < 0.5 ? 1 : -1; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, e < 0); g.ellipse(x, y, Math.abs(1 - 2 * f) * r, r, 0, Math.PI / 2, -Math.PI / 2, (f > 0.5) === (e < 0)); g.closePath(); fill('#ecd9a4'); });
  const pebbles = (x, y, n, q, seed = 0) => { for (let m = 0; m < n; m++) { const k = cl(q * n * 1.04 - m), row = Math.floor(Math.sqrt(m) * 0.62), w = Math.sqrt(n) * 7.4 * (1 - row * 0.1); if (k <= 0) continue; const px = x + (RND[(m + seed) % 400] - 0.5) * 2 * w * (1 - (row / 9)), py = y - (m / n) * Math.sqrt(n) * 3 * (1 - Math.abs(px - x) / (w * 1.25)) + (RND[(m + seed) % 400 + 400] - 0.5) * 5, z = 4 + RND[(m + seed) % 300 + 100] * 2; ell(px, py - (1 - k) * 40, z, z * 0.72, RND[(m + seed) % 300]); fill(m % 3 ? '#8f8aa0' : '#b3a694'); ink('232,226,236', 0.95, 0.9); } };
  const priest = (x, y, now, { r = 8, dir = -1, lit = 1, k = 1 } = {}) => { lamp(x + dir * 27 * k, y + 13 * k, 0.86 * k, now, lit); one(x, y, AARON, r, 1, now); };
  /** 有斑的布：big 斑多大 0–1，pale 褪色 0–1，hue 'green' | 'red'，hole 撕掉那一块 0–1 */
  const mould = (x, y, w, h, now, { big = 0.5, pale = 0, hue = 'green', hole = 0, c, stripe = '178,122,222', sway = 0.5, drip = 0 } = {}) => { cloth(x, y, w, h, now, { c, stripe, sway, drip }); g.save(); g.beginPath(); g.rect(x - 1, y + 2, w + 2, h - 3); g.clip(); const X = x + w * 0.52, Y = y + h * 0.42; if (hole < 0.99) for (let n = 0; n < 16; n++) { const t = n * 2.4, d = (n < 2 ? 0 : 1) * (0.25 + 0.75 * RND[n + 30]) * big, px = X + Math.cos(t) * d * w * 0.46, py = Y + Math.sin(t) * d * h * 0.36, z = (4 + RND[n + 60] * 8) * (0.35 + big * 0.9) * (w / 90); ell(px, py, z, z * 0.8, t); fill(hue === 'green' ? `rgba(92,146,82,${0.85 * (1 - pale)})` : `rgba(176,74,64,${0.85 * (1 - pale)})`); ell(px, py, z * 0.5, z * 0.4, t); fill(hue === 'green' ? `rgba(50,92,54,${0.8 * (1 - pale)})` : `rgba(112,36,44,${0.8 * (1 - pale)})`); } g.restore();
    if (hole > 0.02) { const S = (z) => { g.beginPath(); for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU, q = (n % 2 ? 1 : 0.8) * z * w * 0.2; g.lineTo(X + Math.cos(t) * q * 1.15, Y + Math.sin(t) * q); } g.closePath(); }; S(1); fill('#171a30'); ink('236,226,206', 1, 1.2); const q = hole, dx = w * 0.62 * q, dy = h * 0.72 * q * q; g.save(); g.translate(dx, dy); S(0.94); fill('#a59d8e'); ink('236,226,206', 1, 1.1); for (let n = 0; n < 5; n++) { ell(X + (RND[n] - 0.5) * w * 0.2, Y + (RND[n + 9] - 0.5) * w * 0.16, w * 0.05, w * 0.04); fill(hue === 'green' ? 'rgba(92,146,82,0.7)' : 'rgba(176,74,64,0.7)'); } g.restore(); } };
  void path; void shape; void WOOD;
  return { ...W, home, moonAt, mould, pebbles, priest, week };
}

export const BEATS = [
  { at: '就不洁净七天', set: 'birth', dur: 8, p: { on: 1 } },
  { at: '第八天，孩子要行割礼', set: 'eighth', dur: 7, p: { on: 1 } },
  { at: '也不可进圣所', set: 'wait', dur: 8, p: { on: 1 } },
  { at: '日子加一倍', set: 'twice', dur: 8, p: { on: 1 } },
  { at: '一岁的羊羔', set: 'bring', dur: 7.5, p: { on: 1 } },
  { at: '羊羔作燔祭', set: 'clean', dur: 7.5, p: { on: 1 } },
  { at: '如果够不上一只羊', set: 'birds', dur: 7, p: { on: 1 } },
  { at: '结果完全一样', set: 'same', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { ell, fill, ink, sky } = K, D = dwell(K), { day, dove, earth, far, folk, glow, home, mat, moonAt, one, pebbles, prints, pyre, rows, sheep, shrine, sons, sunAt, tent, view, week, wild } = D;
  const child = (x, y, now, a = 1, c = LAMP) => one(x, y, c, 3.2, a, now + 1);
  const cage = (x, y, k, n, now) => { ell(x, y, 30 * k, 7 * k); fill('#5a4426'); ink(STRAW, 1, 1.5); if (n > 1) dove(x - 12 * k, y - 1, 0.6 * k, 1, now, 'dove'); dove(x + (n > 1 ? 14 : 0) * k, y, 0.6 * k, 1, now + 2, n > 1 ? 'dove' : 'pigeon'); for (let m = -5; m <= 5; m++) { ell(x + m * 5.4 * k, y + 4 * k, 3 * k, 4 * k, 0, 0, Math.PI); ink(STRAW, 0.95, 1.1); } };
  return {
    birth: ({ s, now }) => { sky(1); K.dawn(0.1 + 0.16 * ramp(s, 3, 7)); far(140, 0.6); earth(140, '#262038', SAND, 0.5); home(200, 226, 2.9, 0.75); mat(200, 226, 74, 13); const q = ramp(s, 0.4, 2.4); glow(200, 200, 100, 0.4, '255,196,140'); one(172, 208, MOTHER, 9, 1, now); glow(212, 214, 30, 0.5 * q, GOLD); one(212, 214, '255,255,255', 4.6, q, now); week(ramp(s, 2.6, 7.6), 7); },
    eighth: ({ s, now }) => { const q = ramp(s, 0.2, 4.4); day(0.12 + 0.5 * q); sunAt(0.1 + 0.18 * q, 20, 420, 6, 124); far(118, 0.7); earth(118, '#2a243a', SAND, 0.5); home(300, 206, 1.9, 0.7); mat(150, 232, 66, 20); glow(150, 226, 60, 0.5 * q, GOLD); one(150, 226, '255,255,255', 4.6, 1, now); one(lerp(280, 196, q), lerp(196, 212, q), MOTHER, 8, 1, now); for (let n = 0; n < 8; n++) { const t = Math.PI * (0.62 + n * 0.17), k = ramp(s, n * 0.3, 2 + n * 0.3); folk(lerp(150 + Math.cos(t) * 260, 150 + Math.cos(t) * 88, k), lerp(200, 226 + Math.sin(t) * 40, k), 1, n % 3 ? 4.4 : 5.8); } },
    wait: ({ s, now }) => { sky(1); far(118, 0.6); earth(118, '#231d33', SAND, 0.5); const V = view({ x: 326, y: 152, k: 3.4 }), [x, y] = V(30, 5, 4); shrine(V, now, { screen: 1 }); glow(x, y, 60, 0.4, GOLD); home(72, 218, 1.75, 0.8); const q = ramp(s, 0.4, 7.4); for (let n = 0; n < 5; n++) moonAt(52 + n * 74, 62 - Math.sin(Math.PI * n / 4) * 34, 12, [0.14, 0.32, 0.5, 0.68, 0.86][n], cl(q * 5 - n)); prints((t) => [lerp(126, 200, t), lerp(224, 212, t)], ramp(s, 0.6, 3), MOTHER, 1.2, 0.16); for (let n = 0; n < 11; n++) { const u = n / 10; ell(lerp(208, 344, u), lerp(211, 176, u), 2.2, 1.1); fill('rgba(200,190,220,0.22)'); } one(lerp(126, 198, ramp(s, 0.6, 3)), 202, MOTHER, 8, 1, now); child(lerp(110, 182, ramp(s, 0.6, 3)), 212, now); },
    twice: ({ s, now }) => { sky(1); K.dawn(0.22); far(112, 0.6); earth(112, '#262038', SAND, 0.5); const q = ramp(s, 0.4, 7.4); [[96, 40, 0], [298, 80, 77]].forEach(([x, n, d]) => { home(x, 176, 1.45, 0.7); one(x - 14, 166, MOTHER, 6.6, 1, now); child(x + 10, 169, now); ell(x, 246, Math.sqrt(n) * 8.4, 7); fill('rgba(8,8,20,0.45)'); pebbles(x, 244, n, cl(q * 80 / n), d); }); },
    bring: ({ s, now }) => { sky(0.9); K.dawn(0.36); far(114, 0.6); earth(114, '#28223a', SAND, 0.5); tent(now, 92, 196, 11.4, ramp(s, 3, 6)); const q = ramp(s, 0, 5.4), t = q < 0.985 ? s * 4.6 : 0, x = lerp(400, 246, q); prints((u) => [lerp(470, 252, u), 256], q, MOTHER, 1.2, 0.08); K.at(x - 24, 250, 0, () => { K.g.scale(-1, 1); sheep(0, 0, 0.96, t); }); one(x + 26, 208, MOTHER, 8.6, 1, now); child(x + 46, 216, now); cage(x + 74, 244, 1.05, 1, now); one(lerp(120, 186, q), 194, AARON, 7.6, 1, now); },
    clean: ({ s, now }) => { wild(110, 0.3, 3); const q = ramp(s, 0.4, 5.6); pyre(120, 220, 21, now, { fire: lerp(0.8, 1.7, q), smoke: 250 * q, load: 'whole', q: ramp(s, 0, 1.4) }); dove(56, 256, 0.66, 1, now, 'pigeon'); sons([[206, 196, 1.3]], now); const k = ramp(s, 2.6, 6.4); glow(300, 206, 40 + 100 * k, 0.75 * k, GOLD); one(300, 206, MOTHER, 9 + 3 * k, 0.6 + 0.4 * k, now); child(332, 220, now); for (let n = 0; n < 18; n++) { const t = (now * 0.2 + RND[n]) % 1; ell(300 + (RND[n + 20] - 0.5) * 90, 240 - t * 100, 1.7, 1.7); fill(`rgba(255,232,170,${k * Math.sin(Math.PI * t)})`); } },
    birds: ({ s, now }) => { wild(114, 0.4, 5); rows(136, 0.6, 0.6); const q = ramp(s, 0, 5), x = lerp(20, 190, q); for (let n = 0; n < 3; n++) sheep(300 + n * 44, 178 + (n % 2) * 10, 0.72, now * 0.2 + n); prints((t) => [lerp(-40, 176, t), 258], q, MOTHER, 1.2, 0.08); ell(x, 246, 74, 7); fill('rgba(8,8,20,0.45)'); cage(x, 234, 1.55, 2, now); one(x - 86, 214, MOTHER, 8.6, 1, now); child(x - 104, 224, now); folk(x - 66, 194, 1, 6); },
    same: ({ s, now }) => { sky(1); K.dawn(0.26); far(118, 0.6); earth(118, '#262038', SAND, 0.5); const q = ramp(s, 0.6, 6); [[96, 'whole'], [300, 'birds']].forEach(([x, w]) => { pyre(x, 188, 15.5, now, { fire: lerp(0.7, 1.6, q), smoke: 210 * q, thick: 1, load: w }); glow(x, 242, 80, 0.7 * q, GOLD); one(x - 10, 240, MOTHER, 10, 0.6 + 0.4 * q, now); child(x + 16, 248, now); }); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
void L; void R;
