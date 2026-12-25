// 《利未记》第 3 章故事版的画面：平安祭。只有脂肪上坛，肉留下来大家吃。光色与零件照第 1 章的 offering(K)。
// 祭司 橙，献祭的人和他一家 大小不同的蓝白。宰杀不画；血 = 坛边一道暗红的小点。
import { GOLD, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, SAND, STRAW } from './legacy/exodus-1.js';
import { FAT, offering } from './leviticus-1.js';

const RND = (() => { const r = seeded(3003); return Array.from({ length: 500 }, () => r()); })();

export const BEATS = [
  { at: '无论公的母的」，只要', set: 'come', dur: 7, p: { on: 1 } },
  { at: '要把手按在供物的头上', set: 'hand', dur: 7, p: { on: 1 } },
  { at: '泼在坛的四面」。（祭司', set: 'dash', dur: 7, p: { on: 1 } },
  { at: '先是脂肪', set: 'fat', dur: 6.5, p: { on: 1 } },
  { at: '再加上', set: 'kidneys', dur: 7, p: { on: 1 } },
  { at: '坛上已经有燔祭在烧', set: 'ontop', dur: 7, p: { on: 1 } },
  { at: '从羊群里献也可以', set: 'flock', dur: 7, p: { on: 1 } },
  { at: '整条肥尾巴', set: 'tail', dur: 7, p: { on: 1 } },
  { at: '这是食物', set: 'food', dur: 7, p: { on: 1 } },
  { at: '献山羊', set: 'goat', dur: 6.5, p: { on: 1 } },
  { at: '取出来的也是那几样', set: 'three', dur: 7.5, p: { on: 1 } },
  { at: '肉不烧', set: 'share', dur: 7, p: { on: 1 } },
  { at: '所有的脂肪都是耶和华的', set: 'all', dur: 7.5, p: { on: 1 } },
  { at: '你们世世代代在一切住处', set: 'homes', dur: 8, p: { on: 1 } },
  { at: '任何脂肪、任何血', set: 'not', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, seg, sky } = K, O = offering(K), { altar, blood, bowl, brisket, bull, earth, fade, far, giver, glow, goat, kidney, leg, loaf, longTent, mat, one, plate, prints, pyre, ram, rope, shade, shape, sheep, sons, suet, sun, tail, tray, wild } = O;
  /** 献祭的人一家：大大小小几点光 */
  const family = (x, y, now, k = 1) => { for (const [u, v, r] of [[0, 0, 7.4], [-20, 8, 6.4], [-36, -2, 3.8], [-46, 12, 4.6], [-62, 4, 3.2]]) giver(x + u * k, y + v * k, now, r * k); };
  /** 肥尾绵羊，头朝右 */
  const ewe = (x, y, k, t = 0) => { at(x - 21 * k, y - 21 * k, 0.12, () => { g.scale(k, k); shape([[-5, -9], [-19, -8, -18, 6], [-17, 17, -7, 15], [-4, 21, -1, 15], [9, 15, 8, 2], [8, -8, -5, -9]]); g.closePath(); fill('#a9b6d8'); ink('240,245,255', 1, 1.5); for (const u of [-10, -4, 2]) { shape([[u, -4], [u - 1, 4, u + 1, 10]]); ink('110,112,146', 0.7, 0.9); } }); sheep(x, y, k, t); };
  /** 肝上的那一叶 */
  const lobe = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-26, 6], [-24, -14, -2, -16], [22, -18, 28, -4], [28, 6, 12, 6], [-4, 6, -10, 13], [-22, 16, -26, 6]]); g.closePath(); fill('#6d2f36'); ink('226,140,130', 1, 1.5); shape([[-18, 0], [-10, -10, 4, -10]]); ink('255,206,190', 0.7, 1.8); });
  const fats = (x, y, k, q = 1, n = 9) => { for (let m = 0; m < n; m++) { const a = ease(q * 2 - m * 0.11); if (a > 0) suet(x + ((m % 5) - 2 + (m > 4 ? 0.5 : 0)) * 21 * k, y - (m > 4 ? 13 : 0) * k - (1 - a) * 60, (9 + RND[m] * 3) * k, cl(a * 2)); } };
  const tents = (a = 0.6, y = 0) => { for (const [x, d] of [[-330, 4], [-220, 0], [-110, 4], [0, 0], [110, 4], [220, 0], [330, 4], [440, 0], [550, 4]]) longTent(x, 130 + d + y, 0.5, a); };
  return {
    come: ({ s, now }) => { wild(108, 0.44, 5); tents(0.7); const q = ramp(s, 0, 5), w = q < 0.985 ? s * 4 : 0, x = lerp(-190, 128, q); prints((t) => [lerp(-200, 300, t), 260], q, STRAW, 1.2, 0.05); bull(x - 60, 212, 1.1, w + 2); bull(x + 6, 250, 1.35, w); rope([[x + 60, 186], [x + 80, 220, x + 116, 206]]); family(x + 184, 212, now, 1.1); },
    hand: ({ s, now }) => { const V = O.gate(now, { x: 128, y: 144, k: 6, horizon: 94, light: 0.36, alt: 0 }); altar(V, 52, 5, now, { fire: 0.7, poles: 0 }); const q = ramp(s, 0.4, 3.8), k = 1.75, x = 148, H = [x + 44 * k, 252 - 66 * k]; glow(H[0], H[1] + 6, 70, 0.5 * q, CORE); bull(x, 254, k, 0); giver(lerp(396, H[0] + 2, q), lerp(236, H[1] + 6, q) - Math.sin(q * Math.PI) * 22, now, 9); for (const [u, v, r] of [[342, 232, 6.4], [362, 244, 3.8], [326, 250, 4.6], [378, 228, 3.2]]) giver(u, v, now, r); },
    dash: ({ s, now }) => { wild(96, 0.28, 0); const t = ramp(s, 0.6, 5.8) * 4; pyre(196, 240, 31, now, { fire: 0.7, sides: t }); const x = lerp(56, 372, ramp(s, 0.4, 5.6)), y = 176 - Math.sin(ramp(s, 0.4, 5.6) * Math.PI) * 6 + 40 * ramp(s, 0.2, 1); sons([[x, y - 26, 1.8]], now); bowl(x, y, 0.42, 0.01); ell(x, y + 0.6, 17, 3.6); fill('rgb(122,30,40)'); if (s > 0.6 && s < 5.8) for (let n = 0; n < 9; n++) { const u = (s * 1.6 + n / 9) % 1, tx = lerp(120, 300, cl((x - 56) / 316)); blood(lerp(x, tx, u), lerp(y, 214, u) - Math.sin(u * Math.PI) * 26, 2.6, 0.95); } sons([[36, 246]], now); },
    fat: ({ s, now }) => { wild(100, 0.34, 4); shade(196, 252, 122, 10); tray(196, 222, 116); fats(196, 226, 1.35, ramp(s, 0.3, 4.4), 10); giver(330, 130, now, 8); sons([[56, 160, 1.5], [36, 184]], now); glow(196, 210, 100, 0.3 * ramp(s, 3, 5.6), GOLD); },
    kidneys: ({ s, now }) => { wild(100, 0.34, 4); shade(196, 252, 122, 10); tray(196, 222, 116); fats(196, 220, 1.1, 1, 9); const f = (n, x, y, d) => { const a = ramp(s, 0.3 + n * 1.3, 1.7 + n * 1.3); if (a > 0) fade(cl(a * 2), () => d(x, y - (1 - a) * 80)); }; f(0, 134, 224, (x, y) => { suet(x - 4, y + 6, 14); kidney(x, y - 2, 2); }); f(1, 188, 230, (x, y) => { suet(x + 4, y + 6, 14); kidney(x, y - 2, 2, -1); }); f(2, 256, 226, (x, y) => lobe(x, y, 1.35)); giver(330, 130, now, 8); sons([[56, 160, 1.5], [36, 184]], now); },
    ontop: ({ s, now }) => { const q = ramp(s, 0.4, 3.4), b = ramp(s, 3.2, 6.4); wild(120, 0.24, 5); const V = pyre(196, 232, 25, now, { fire: lerp(0.6, 1, b), smoke: 90 + 200 * b, load: 'whole' }), [x, y] = V(0, 0, 3); for (let n = 0; n < 8; n++) { const a = cl(q * 1.9 - n * 0.12); if (a > 0) suet(lerp(330, x - 44 + (n % 4) * 28 + (n > 3 ? 12 : 0), ease(a)), lerp(146, y - 34 - (n > 3 ? 12 : 0) + Math.abs((n % 4) - 1.5) * 5, ease(a)) - Math.sin(a * Math.PI) * 34, 8, a); } { const a = ramp(q, 0.6, 1); if (a > 0) { kidney(lerp(330, x - 16, a), lerp(146, y - 24, a), 1.05); kidney(lerp(330, x + 18, a), lerp(146, y - 22, a), 1.05, -1); } } for (let n = 0; n < 5; n++) O.tongue(x - 46 + n * 23, y - 2, (24 + RND[n] * 22) * (0.4 + b * 0.6), 11, now * 3 + n * 2, 0.75); sons([[336, 170, 1.6], [360, 206], [344, 236]], now); giver(50, 236, now, 7); },
    flock: ({ s, now }) => { wild(112, 0.42, 6); tents(0.6); const q = ramp(s, 0, 4.8), w = q < 0.985 ? s * 4.4 : 0, a = lerp(430, 250, q), b = lerp(-70, 92, q); at(a, 0, 0, () => { g.scale(-1, 1); ram(0, 240, 1.75, w); }); ewe(b, 244, 1.75, w + 1); giver(lerp(170, 172, q), 172, now, 8.4); for (let n = 0; n < 6; n++) sheep(-300 + n * 190 + (n > 1 ? 40 : 0), 168 + (n % 2) * 6, 0.62, now * 0.5 + n, 0.4); },
    tail: ({ s, now }) => { wild(112, 0.36, 4); const a = ramp(s, 0.4, 2.4), b = ramp(s, 3, 5.6), k = 2.9, x = 160; glow(x - 23 * k, 246 - 18 * k, 62, 0.65 * a * (1 - b * 0.5), GOLD); fade(1 - ramp(s, 2.6, 3.2), () => ewe(x, 246, k, 0)); fade(ramp(s, 3, 3.8), () => O.away(130, 246, 1.2)); shade(318, 250, 60, 6); tray(318, 232, 56); if (b > 0) tail(lerp(x - 25 * k, 318, b), lerp(246 - 18 * k, 222, b) - Math.sin(b * Math.PI) * 70, lerp(1.4, 1.9, b)); giver(lerp(20, 330, b), lerp(150, 146, b) - Math.sin(b * Math.PI) * 30, now, 8.4); },
    food: ({ s, now }) => { const q = ramp(s, 1.4, 6); sky(1); K.dawn(0.16); far(134, 0.6); earth(134, '#262038', SAND, 0.5); const V = pyre(200, 234, 27, now, { fire: 0.85, smoke: 300 * q, thick: 0.9, load: 'fat', q: ramp(s, 0, 1.6) }), [x, y] = V(0, -0.2, 3.5); tail(x + 6, lerp(60, y - 10, ramp(s, 0.4, 1.9)), 1.35); glow(x, -10, 170, 0.5 * q, CORE); sons([[62, 214, 1.5], [44, 240]], now); giver(344, 238, now, 7); },
    goat: ({ s, now }) => { O.gate(now, { x: 236, y: 134, k: 5.6, horizon: 90, light: 0.4 }); const q = ramp(s, 0.4, 3.6), k = 2.5, x = 150; goat(x, 250, k, 0, { he: 0 }); glow(x + 22 * k, 250 - 42 * k, 66, 0.5 * q, CORE); giver(lerp(380, x + 20 * k, q), lerp(200, 250 - 47 * k, q) - Math.sin(q * Math.PI) * 20, now, 9); family(376, 236, now, 0.9); },
    three: ({ s, now }) => { wild(100, 0.32, 4); [[66, 0], [200, 1], [334, 2]].forEach(([x, n]) => { const a = ramp(s, 0.2 + n * 1.5, 1.4 + n * 1.5), b = ramp(s, 1 + n * 1.5, 2.6 + n * 1.5); fade(a, () => { n ? n > 1 ? goat(x, 160, 1.05, 0, { he: 0 }) : ewe(x, 160, 1.15) : bull(x - 6, 160, 0.82, 0); shade(x, 246, 58, 6); tray(x, 226, 56); }); fade(b, () => { const y = 224 - (1 - b) * 34; for (let m = 0; m < 5; m++) suet(x - 32 + m * 12, y + 2 - (m % 2) * 7, 7); kidney(x + 4, y - 11, 0.9); lobe(x + 32, y - 4, 0.62); kidney(x + 12, y + 7, 0.9, -1); if (n === 1) tail(x - 34, y - 12, 0.95); }); }); },
    share: ({ s, now }) => plate('peace', now, s),
    all: ({ s, now }) => { const q = ramp(s, 1, 6.2); sky(1); K.dawn(0.18); far(146, 0.6); earth(146, '#262038', SAND, 0.5); glow(200, -30, 280, 0.75 * q, CORE); [[76, 0], [200, 1], [324, 2]].forEach(([x, n]) => { pyre(x, 214, 12, now, { fire: 0.8, load: 'fat', q: ramp(s, 0, 1.4) }); for (let m = 0; m < 20; m++) { const t = (now * 0.11 + RND[m + n * 30]) % 1, w = Math.sin(t * 5 + m) * 8, X = lerp(x + 8, 200, t * t) + w, Y = lerp(166, -40, t); light(X, Y, 1.9 + RND[m] * 1.4, FAT, q * Math.sin(Math.PI * t)); } }); bull(62, 262, 0.78, 0); ewe(196, 260, 0.92); goat(320, 262, 0.92, 0, { he: 0 }); },
    homes: ({ s, now }) => { const d = ramp(s, 0.2, 7.4); sky(0.8); K.dawn(0.3 + 0.2 * Math.sin(d * Math.PI * 3)); sun(lerp(400, 50, d), 80 - Math.sin(d * Math.PI) * 40, 12, now); far(120, 0.8); earth(120, '#32283a', SAND, 0.6); for (let n = 0; n < 7; n++) { const x = -130 + n * 108, on = cl(d * 9 - n), y = 176 + (n % 2) * 12; if (n < 4) longTent(x, y, 0.86, 0.15 + 0.85 * on); else { O.home(x, y, 0.68, { lit: on, stair: n % 2 ? 1 : -1 }); } const a = cl(on); if (a > 0) { mat(x, y + 44, 32, 9); fade(a, () => { loaf(x - 9, y + 44, 8); leg(x + 8, y + 42, 0.32); }); for (const [u, v, r] of [[-30, -2, 5], [30, 0, 4.6], [-14, 13, 3.4], [16, 14, 4]]) one(x + u, y + 44 + v, '196,216,255', r * a, a, now); } } },
    not: ({ s, now }) => { wild(104, 0.34, 4); const a = ramp(s, 0.4, 3), b = ramp(s, 2.4, 5.2); O.supper(142, 222, 84, now, 'family', () => { leg(120, 220, 1); loaf(166, 226, 15); loaf(184, 218, 14); }, 1); const x1 = lerp(120, 326, a), y1 = lerp(200, 158, a) - Math.sin(a * Math.PI) * 30, x2 = lerp(170, 340, b), y2 = lerp(204, 232, b) - Math.sin(b * Math.PI) * 40; shade(x1, y1 + 24, 34, 5); bowl(x1, y1, 0.66, 0.01); for (let n = 0; n < 5; n++) suet(x1 - 16 + n * 8, y1 - 4 - (n % 2) * 6, 6.4); shade(x2, y2 + 24, 34, 5); bowl(x2, y2, 0.66, 0.01); ell(x2, y2 + 1, 28, 6.6); fill('rgb(122,30,40)'); ell(x2 - 8, y2 - 0.4, 9, 1.5); fill('rgba(206,84,82,0.8)'); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
