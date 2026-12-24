// 《提摩太后书》第 3 章的画面：末后的日子像要变的天、只剩门面的敬虔、钻进人家的、埃及的两个术士、三座城的苦、从小熟悉的经书、上帝呼出的气。
// 光色照这一卷第 1 章：保罗 橙，提摩太 淡绿，外祖母 淡紫灰，母亲 淡粉，众人 蓝白，听信后 暖白，骗人的 红，摩西照《出埃及记》暖白配一根杖。
import { BRONZE, CLAY, DIM, FAIR, IRON, PINK, RED, TIM, WARM, pastor, rnd, step } from './1timothy-1.js';
import { more } from './1timothy-4.js';
import { WIDOW } from './1timothy-5.js';
import { jail } from './2timothy-1.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const BEATS = [
  { at: '会有艰难的时期来到', set: 'storm', dur: 7.5, p: {} },
  { at: '只爱自己', set: 'self', dur: 7.5, p: {} },
  { at: '不听从父母', set: 'home', dur: 7.5, p: {} },
  { at: '出卖人', set: 'betray', dur: 7.5, p: {} },
  { at: '有敬虔', set: 'front', dur: 8, p: {} },
  { at: '钻进别人家里', set: 'creep', dur: 7.5, p: {} },
  { at: '总是在学', set: 'always', dur: 7.5, p: {} },
  { at: '从前雅尼和佯庇', set: 'egypt', dur: 8, p: {} },
  { at: '他们的愚蠢会在众人面前', set: 'shown', dur: 7.5, p: {} },
  { at: '紧紧跟随了我的教导', set: 'follow', dur: 8, p: {} },
  { at: '安提阿、以哥念、路司得', set: 'towns', dur: 9, p: {} },
  { at: '都会受迫害', set: 'wind', dur: 7.5, p: {} },
  { at: '恶人和骗子', set: 'worse', dur: 8, p: {} },
  { at: '要留在你所学的', set: 'stay', dur: 7.5, p: {} },
  { at: '从小就熟悉神圣的经书', set: 'child', dur: 8.5, p: {} },
  { at: '上帝呼气而出', set: 'breath', dur: 8.5, p: {} },
  { at: '装备齐全', set: 'ready', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K1 = pastor(K0), K = { ...K1, ...more(K1) }, J = jail(K), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, cup, basket, sack, loaf, lamp, table, people, glory, rays, rock, door, papyrus, letter, inkpot, road, flow, voyage, torch, tileHouse, house, arch, column, stoa, me, tim, hall, shelf, bench, chest, cloths, staff, spear, smoke, tree, turn, arcF, trail, speak, capsa } = K;
  const blow = (now, a, y0 = 90, dir = -1, m0 = 14) => { for (let n = 0; n < m0; n++) { const t = (now * 0.45 + n * 0.29) % 1, y = y0 + (n % 7) * 22; path([0, 1, 2, 3, 4, 5].map((m) => [200 + dir * (-260 + t * 500 + m * 12), y + Math.sin(m * 0.8 + n) * 4])); ink(PALE, a * 0.65 * Math.sin(Math.PI * t), 1.1); } };
  const rain = (now, a) => { g.beginPath(); for (let n = 0; n < 120; n++) { const t = (now * 1.1 + rnd(n)) % 1, x = L + rnd(n * 3) * (R - L) - t * 60, y = -90 + t * 420; g.moveTo(x, y); g.lineTo(x - 4, y + 15); } ink(PALE, 0.45 * a, 1); };
  return {
    storm({ s, now }) {
      const H = 212, k = ramp(s, 0.8, 6); sky(1 - 0.8 * k); K.clouds(0.5 + 0.5 * k, -90 * (1 - k)); fade(k, () => at(0, 34, 0, () => K.clouds(1, 60))); hills(H, L, R, 1); ground(H); for (const [x, w] of [[60, 70], [140, 80], [306, 84], [390, 70], [-40, 80], [480, 80]]) tileHouse(x, H + 4, w, w * 0.66, 0.9 - 0.7 * k); blow(now, k, 96); rain(now, ramp(s, 4, 6.4)); haze(224, 236, 60, 0.7); lamp(200, 246, 0.95, now, 1); tim(232, 236, 8.6, now); [[96, 244], [122, 254], [330, 246], [362, 254]].forEach(([x, y], n) => light(x, y, 5.6, LAMP, 1 - 0.55 * k));
    },
    self({ s, now }) {
      const H = 222, k = ramp(s, 1, 5.6); hall(H, { warm: 1 - 0.5 * k }); table(200, 188, 84, 34); loaf(200, 185, 1.6); [[200, 0, 74, 224, sack], [130, 1, 148, 256, null], [262, 2, 262, 258, sack], [292, 3, 336, 224, null]].forEach(([, n, X, Y]) => { const a = [170, 184, 216, 232][n], q = ramp(s, 0.6 + n * 0.3, 3.4 + n * 0.3), x = lerp(a, X, q), y = lerp(216, Y - 8, q); const c = n < 2 ? -1 : 1; fade(q, () => { n % 2 ? K.coins(X + c * 26, Y + 6, 9) : sack(X + c * 24, Y + 6, 1.1); jar(X + c * 48, Y + 8, 32); }); haze(x, y, 34, 0.5 * q, RED); turn(x, y, 7, q, LAMP, RED); }); fade(1 - k, () => haze(200, 190, 90, 0.7)); lamp(84, 126, 1, now, 1 - 0.0); shelf(80, 127, 64);
    },
    home({ s, now }) {
      const H = 214, k = ramp(s, 1.4, 5.8); scene(H, 1, 0.8); K.room(150, H, 210, 126, { now, lit: 1 - 0.5 * k }); table(130, H - 24, 76, 24); bowl(116, H - 27, 12, '226,190,120'); bowl(144, H - 27, 12, '226,190,120'); door(276, H, 40, 88, { open: 1 - ramp(s, 5.6, 7), glow: 0.4 }); light(74, H - 10, 8, WARM, 1); light(186, H - 10, 7.6, PINK, 1); [[104, 0, 366, 236], [160, 1, 342, 256], [146, 2, 394, 254]].forEach(([x, n, X, Y]) => { const q = ramp(s, 0.6 + n * 0.8, 3.8 + n * 0.8), u = cl(q * 2), v = cl(q * 2 - 1); light(lerp(lerp(x, 268, u), X, v), lerp(lerp(H + 4, H - 6, u), Y, v) - step(now + n, q > 0 && q < 1), 5.8, n ? LAMP : RED, 1); }); haze(366, 246, 50, 0.4 * k, RED);
    },
    betray({ s, now }) {
      const H = 210, a = ramp(s, 0.6, 3), b = ramp(s, 3.2, 6.6); scene(H, 0.8, 0.5); stoa(74, H, 150, 92, 5); road((t) => [lerp(-440, 840, t), 246 + Math.sin(t * 13) * 3], () => 13, { n: 58 }); light(150, 226, 7.6, RED, 1); haze(150, 226, 70, 0.6, RED); if (a > 0) { const [x, y] = arcF(210, 214, 166, 236, 34)(a); sack(x, y + 8, 0.8); } const X = lerp(232, 344, b); for (const [d, n] of [[-22, 0], [24, 1]]) { spear(X + d, 262, 76, 0.04); light(X + d - 6, 236 - step(now + n, b > 0 && b < 1), 6, RED, 1); } light(X, 238 - step(now, b > 0 && b < 1), 7.6, WARM, 1 - 0.35 * b); box(352, H - 84, 90, 84, '#222c50', PALE, 1, 1.5); for (let r = 1; r < 6; r++) seg(352, H - r * 14, 442, H - r * 14, PALE, 0.25, 0.8); door(396, H, 34, 60, { open: 1, glow: 0 });
    },
    front({ s, now }) {
      const H = 220, k = ramp(s, 1.6, 6); scene(H, 0.9, 0.6); // 正面看是殿，绕到侧面，只是一片用木架撑着的板
      const c = lerp(1, 0.34, k), X = lerp(200, 128, k); at(X, H, 0, () => { g.save(); g.scale(c, 1); stoa(0, 0, 210, 134, 6); g.restore(); }); fade(k, () => { for (const y of [H - 100, H - 54]) seg(X + 42, y, X + 108, H, CLAY, 1, 4.4); seg(X + 42, H - 122, X + 42, H, CLAY, 1, 5); for (const u of [96, 112]) seg(X + u, H + 6, X + u + 4, H - 12, CLAY, 1, 3.4); }); haze(200, 170, 120, 0.5 * (1 - k), GOLD); for (const [x, y] of [[176, 246], [204, 252], [232, 246]]) light(lerp(x, x - 80, k), y, 6, RED, 0.9); lamp(270, H + 34, 1, now, 0); tim(lerp(300, 356, ramp(s, 4, 7)), 242 - step(now, s > 4 && s < 7), 8.4, now); 
    },
    creep({ s, now }) {
      const H = 214, q = ramp(s, 0.6, 5), k = ramp(s, 4.4, 6.8); scene(H, 0.9, 0.7); moon(352, 30, 0.7, H); K.room(144, H, 214, 130, { now, lit: 1 - 0.5 * k }); door(272, H, 40, 92, { open: 0.4 + 0.6 * ramp(s, 1, 2.6), glow: 0.5 }); [[88, 200], [116, 206], [146, 202]].forEach(([x, y], n) => { light(x, y, 7, PINK, 1 - 0.4 * k); const t = ramp(s, 4 + n * 0.4, 5.6 + n * 0.4); sack(x - 4, y + 34, 0.95 * t + 0.001); }); [[0, 212], [0.7, 190]].forEach(([d, X], n) => { const u = ramp(s, 0.4 + d, 4.6 + d), x = lerp(390 + n * 26, X, u), y = u < 0.6 ? 236 : lerp(236, 198 + n * 10, (u - 0.6) / 0.4); smoke(x, y, 20, now + n, 0.8, '120,30,36'); light(x, y, 6.6, RED, 1); if (n) speak(x - 8, y, now, k, RED, Math.PI, 40); }); 
    },
    always({ s, now }) {
      const H = 226; hall(H); const k = cl(s / 7); table(150, 192, 190, 34); lamp(78, 189, 1.05, now); papyrus(160, 142, 120, 60, { cols: 2, open: 0.5 + 0.5 * Math.abs(Math.sin(k * 9)) }); for (let n = 0; n < 11; n++) { const q = cl(k * 12 - n); if (q > 0) { const r = n < 5 ? 0 : n < 9 ? 1 : 2, m = n - [0, 5, 9][r]; letter(lerp(214, 40 + m * 27 + r * 13, q) - (q < 1 ? 0 : 0), lerp(150, 264 - r * 12, q) - Math.sin(q * 3.1) * 24, 30, 0.05, 0.9); } } [[96, 216], [128, 226], [202, 222]].forEach(([x, y], n) => light(x + Math.sin(now * 1.3 + n) * 3, y, 6.6, PINK, 1)); door(330, H, 56, 122, { open: 0 }); haze(330, H - 60, 90, 0.8); seg(359, H - 116, 359, H - 4, GOLD, 1, 2.4); seg(304, H - 1, 357, H - 1, GOLD, 1, 2.6); 
    },
    egypt({ s, now }) {
      const H = 206, k = ramp(s, 2, 6); scene(H, 1, 0); for (const [x, w, h] of [[318, 150, 84], [420, 110, 62]]) { poly([[x - w / 2, H], [x, H - h], [x + w / 2, H]], '#3a3550', FAIR, 0.8, 1.3); poly([[x, H - h], [x + w * 0.16, H], [x + w / 2, H]], '#2a2744', FAIR, 0.5, 0.9); } poly([[-60, H], [-44, H - 104], [44, H - 104], [60, H]], '#3a3550', FAIR, 0.9, 1.4); poly([[86, H], [98, H - 104], [186, H - 104], [202, H]], '#3a3550', FAIR, 0.9, 1.4); box(44, H - 88, 54, 14, '#3a3550', FAIR, 0.9, 1.3); box(54, H - 74, 36, 74, '#120f1c', FAIR, 0.8, 1.1); for (const x of [-30, 0, 30, 116, 142, 168]) seg(x, H - 92, x, H - 14, FAIR, 0.3, 1); palm: for (const x of [232]) K.palm(x, H + 6, 86, now);
      ground(H, 0); const S = (x, y, e, c, z, t) => { g.beginPath(); for (let n = 0; n <= 14; n++) { const u = n / 14; g[n ? 'lineTo' : 'moveTo'](x + e * u * 40 * z, y - Math.sin(u * 9 + t) * 4 * (1 - u * 0.4)); } ink(c, 1, 4 * z); ell(x + e * 42 * z, y - Math.sin(9 + t) * 2.4, 4.2 * z, 2.6 * z); fill(`rgb(${c})`); }; light(118, 232, 8.6, WARM, 1); haze(118, 232, 80, 0.6); for (const [x, n] of [[262, 0], [296, 1]]) light(x, 226 + n * 10, 7.6, RED, 1 - 0.4 * ramp(s, 6, 7.4)); const m = ramp(s, 0.8, 2.2); if (m < 1) fade(1 - m, () => { staff(136, 254, 52, 0.1); staff(246, 250, 48, -0.1); staff(280, 260, 48, -0.1); }); fade(m, () => { S(140, 262, 1, '226,190,120', lerp(1, 1.5, k), now * 3); fade(1 - k, () => { S(258, 256, -1, '200,90,74', 0.8, now * 3 + 1); S(292, 270, -1, '200,90,74', 0.8, now * 3 + 2); }); });
    },
    shown({ s, now }) {
      const H = 204, k = ramp(s, 1, 5); sky(1 - k); dawn(k); haze(330, 90, 230 * k + 10, 0.9 * k); fade(k, () => { rays(330, 128, 24, 60, now, k); light(330, 128, 14, '255,236,190', 1); }); hills(H, L, R, 1); ground(H); for (const x of [40, 120]) column(x, H + 4, 16, 90); box(26, H - 92, 108, 9, '#25345e', LAMP, 1, 1.2); // 台上的袋子裂了口，倒出来的全是石子
      box(150, 224, 110, 22, '#4a3428', CLAY, 1, 1.4); sack(182, 224, 1.2); sack(230, 224, 1.2); for (const [x, n] of [[182, 0], [230, 1]]) { for (let m = 0; m < 9; m++) { const q = cl(k * 1.6 - m * 0.09); if (q <= 0) continue; rock(x + (rnd(m + n * 9) - 0.5) * 50 * q + 6, lerp(214, 248 + (m % 3) * 6, q * q), 8, 6); } } for (const [x, n] of [[130, 0], [280, 1]]) { light(x, 232, 7.6, RED, 1 - 0.6 * k); smoke(x, 226, 40, now + n, 1 - k, '120,30,36'); } [[54, 264], [88, 272], [122, 268], [310, 268], [342, 272], [374, 262], [420, 254], [-10, 256]].forEach(([x, y], n) => turn(x, y, 5.8, ramp(s, 2 + n * 0.2, 4 + n * 0.2)));
    },
    follow({ s, now }) {
      const f = (t) => [lerp(20, 390, t), 222 + Math.sin(t * 7.4) * 26], q = ramp(s, 0.4, 7); scene(178, 1, 1); road((t) => f(lerp(-1.4, 2, t)), () => 17, { n: 60 }); const [a, b] = f(lerp(0.28, 0.9, q)), [c, d] = f(lerp(0.08, 0.72, q)); for (let n = 0; n < 7; n++) { const v = 0.2 + n * 0.1, [x, y] = f(v), on = cl((lerp(0.28, 0.9, q) - v) * 14); lamp(x - 4, y - 24, 0.6, now + n, on); haze(x, y - 30, 26, 0.6 * on); box(x - 9, y - 24, 16, 9, '#25345e', LAMP, 0.9, 1); } haze(a, b, 70, 0.5, '244,176,96'); me(a, b - 2 - step(now, q > 0 && q < 1), 9, now); tim(c, d - 2 - step(now + 1, q > 0 && q < 1), 8, now); 
    },
    towns({ s, now }) {
      const H = 196, q = cl(s / 8), f = (t) => [lerp(-16, 372, t), 244 + Math.sin(t * 9) * 8], X = [70, 200, 326]; scene(H, 0.9, 1); road((t) => f(lerp(-1.1, 2.1, t)), () => 13, { n: 58 }); X.forEach((x, n) => { box(x - 44, H - 28, 88, 34, '#2a3866', LAMP, 1, 1.4); box(x - 47, H - 32, 94, 5, '#34437a', LAMP, 1, 1.1); for (let r = 1; r < 3; r++) for (let m = 0; m < 6; m++) seg(x - 40 + m * 15 + r * 4, H - 28 + r * 10, x - 32 + m * 15 + r * 4, H - 28 + r * 10, LAMP, 0.35, 0.8); g.beginPath(); g.moveTo(x - 9, H + 6); g.lineTo(x - 9, H - 9); g.arc(x, H - 9, 9, Math.PI, 0); g.lineTo(x + 9, H + 6); fill('#0a1020'); ink(CLAY, 1, 1.2); for (const [d, w, h] of [[-26, 26, 22], [4, 30, 28], [30, 24, 20]]) tileHouse(x + d, H - 34, w, h, 0.7); }); const t = q, [x, y] = f(t); X.forEach((c, n) => { const u = cl((x - c + 44) / 60), w = Math.sin(Math.PI * cl((x - c + 50) / 100)); for (let m = 0; m < 6; m++) { const v = cl(u * 1.5 - m * 0.1); if (v > 0) { const [a, b] = arcF(c + (m - 3) * 10, H + 8, c + (rnd(m + n * 7) - 0.5) * 66 + 20, 264 + (m % 3) * 9, 14)(v); rock(a, b, 9, 7); } } if (w > 0.05) { [[c - 20, 214], [c + 18, 216]].forEach(([a, b]) => light(a, b, 5, RED, w)); haze(x, y - 40, 60, 0.9 * w); flow((r) => [x, lerp(y - 90, y - 12, r)], now, { n: 6, k: w, sp: 0.4, r: 2 }); } }); me(x, y - 4 - step(now, s < 8), lerp(8, 8.8, q), now); const e = ramp(s, 7.4, 8.8); haze(x, y - 6, 80, 0.9 * e); 
    },
    wind({ s, now }) {
      const H = 206, k = ramp(s, 1, 4); sky(0.6); K.clouds(1); hills(H, L, R, 0.7); ground(H); haze(208, 220, 130, 0.35 + 0.3 * k); tree(338, H + 14, 128, now * 2.4); blow(now, 1, 84, -1, 20); [[70, 236], [128, 250], [186, 232], [244, 252], [300, 238]].forEach(([x, y], n) => { const w = Math.abs(Math.sin(now * 2.4 + n * 1.7)) * 0.35 * (1 - 0.6 * k); lamp(x, y + 12, 0.9, now * 1.6 + n, 1 - w); turn(x + 26, y + 2, 7, 1); haze(x + 10, y, 40, 0.5 * (1 - w)); }); for (let n = 0; n < 9; n++) { const t = (now * 0.6 + n / 9) % 1; K.leaf(lerp(360, -60, t), 120 + n * 14 + Math.sin(t * 9 + n) * 16, now * 3 + n, 0.7); } 
    },
    worse({ s, now }) {
      const q = ramp(s, 0.4, 7), f = (t) => [lerp(40, 330, t), lerp(188, 268, t) + Math.sin(t * 6) * 5]; sky(0.7); hills(170, L, R, 0.8); poly([[L, 176], [-20, 178], ...Array.from({ length: 19 }, (_, n) => f(n / 18)).map(([a, b]) => [a, b + 8]), [420, 300], [R, 320], [L, 320]], '#1b2546', PALE, 0.9, 1.4); smoke(360, 250, 110, now + 6, 1, '110,26,34'); smoke(300, 270, 70, now + 2, 1, '30,16,26'); for (let n = 0; n < 6; n++) { const u = cl(lerp(0.05, 0.92, q) - n * 0.09), [x, y] = f(Math.max(0, u)); const dark = ramp(u, 0.5, 0.95); light(x, y - 4 - step(now + n, q > 0 && q < 1), 7 - n * 0.3, RED, 1 - 0.55 * dark); if (n < 2 && u < 0.9) { at(x + 14, y + 4, 0, () => lamp(0, 0, 0.5, now, 0)); } } haze(60, 150, 100, 0.5); tileHouse(14, 182, 90, 58, 1); light(76, 176, 6.4, WARM, 1);
    },
    stay({ s, now }) {
      const H = 212, k = ramp(s, 1, 5.4); sky(1); dawn(0.4 * k); hills(H, L, R, 0.7); g.fillStyle = '#1a1622'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, CLAY, 0.9, 1.4); tree(200, H + 4, 178, now); const rt = (P, a) => { const n = Math.max(2, Math.ceil(P.length * k)); path(P.slice(0, n)); ink(CLAY, a, 3.4); path(P.slice(0, n)); ink('90,66,50', a, 1.8); }; for (const e of [-1, 1]) { rt([[200, H], [200 + e * 18, H + 12], [200 + e * 44, H + 20], [200 + e * 78, H + 40], [200 + e * 118, H + 48]], 1); rt([[200, H], [200 + e * 8, H + 22], [200 + e * 26, H + 42], [200 + e * 34, H + 70]], 1); rt([[200 + e * 18, H + 12], [200 + e * 52, H + 10], [200 + e * 92, H + 18], [200 + e * 140, H + 16]], 0.9); } haze(200, 180, 150, 0.5 * k); [[-10, 244, 0], [54, 0, 1]].slice(0, 0); tim(162, H - 10, 8.8, now); K.me(236, H - 10, 7.6, now, 0.95); light(262, H - 10, 7, PINK, 0.95); light(286, H - 10, 7, WIDOW, 0.95); const w = 1 - ramp(s, 4, 6); blow(now, 0.6 * w, 60);
    },
    child({ s, now }) {
      const H = 226, k = ramp(s, 0.6, 6.8); hall(H, { warm: 1 }); shelf(66, 84, 76); K.capsa(52, 83, 0.7); lamp(84, 83, 0.9, now); table(206, 190, 190, 36); papyrus(206, 142, 172, 76, { open: 0.45 + 0.55 * k, cols: 3 }); haze(206, 142, 130, 0.35 + 0.5 * k); light(86, 206, 8.4, WIDOW, 1); light(330, 206, 8, PINK, 1); tim(206, 214 - lerp(0, 0, k), lerp(3.6, 9, k), now); flow((t) => [lerp(206, 206, t) + Math.sin(t * 7) * 22, lerp(168, 210, t)], now, { n: 7, k: 1, sp: 0.35, r: 1.8 }); door(362, H, 40, 104, { open: 1, glow: 0.2 + 0.7 * k });
    },
    breath({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 5); scene(H, 1, 1); haze(60, -10, 260, 0.9); haze(60, -10, 90, 1, '255,244,214'); for (let n = 0; n < 28; n++) { const t = (now * 0.24 + rnd(n * 3)) % 1, X = 74 + (n % 4) * 80 + (rnd(n) - 0.5) * 40; path([0, 1, 2, 3, 4, 5, 6].map((m) => { const u = Math.min(1, t + m * 0.028); return [lerp(70, X, u ** 0.8) + Math.sin(u * 8 + n) * 5, lerp(10, 186, u ** 1.3)]; })); ink(GOLD, 0.85 * Math.sin(Math.PI * t) * k, 1.4); } const S = [[74, 200], [152, 214], [232, 206], [314, 216]]; S.forEach(([x, y], n) => { const q = ramp(s, 1.4 + n * 1, 3.4 + n * 1); haze(x, y, 70, 0.8 * q); if (q < 0.05) letter(x, y + 26, 44, 0.04, 1.2); else papyrus(x, y, 52, 44, { open: q, cols: 1 }); }); [[112, 256], [194, 260], [274, 258], [356, 262]].forEach(([x, y], n) => turn(x, y, 6.4, ramp(s, 3 + n * 0.9, 4.6 + n * 0.9)));
    },
    ready({ s, now }) {
      const H = 224, I = [(q) => staff(62, H + 14, 96 * q, 0.05), () => sack(104, H + 14, 1.15), () => K.cloths(152, H + 12, 48, 3), () => { loaf(198, H + 12, 1.7); jar(222, H + 14, 36); }, () => lamp(262, H + 12, 1.1, now), () => K.capsa(312, H + 14, 0.95)]; hall(H, { warm: 1 }); door(364, H, 54, 118, { open: ramp(s, 5.8, 7.4), glow: 0.8 }); I.forEach((f, n) => { const q = ramp(s, 0.2 + n * 0.85, 1.4 + n * 0.85); fade(q, () => at(0, -14 * (1 - q), 0, () => f(1))); haze([62, 104, 152, 210, 262, 312][n], H, 44, 0.4 * q); }); tim(lerp(200, 346, ramp(s, 6, 7.6)), lerp(186, 262, ramp(s, 5.6, 6.6)), lerp(7, 10, ramp(s, 1, 6)), now); haze(200, 150, 160, 0.5 * ramp(s, 2, 6));
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
