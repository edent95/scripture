// 《尼希米记》第 7 章故事版的画面：安上门扇、太阳热了才开门、空荡荡的大城，和第一批回来的人的名册。人物颜色与布景见 nehemiah-1.js。
// 名册用以斯帖那一套皮卷；一家画成一团灯，大家小家大小不一。找不到名字的祭司 暖白，暗下去。
import { GOLD, LAMP, cl, lerp, makeFilm, ramp } from './kit.js';
import { HANANI, LEVI, PRIEST, RND, walls } from './legacy/nehemiah-1.js';

export const BEATS = [
  { at: '安上了门扇', set: 'doors', dur: 7.5, p: {} },
  { at: '堡垒的统领哈拿尼雅管理', set: 'charge', dur: 7, p: {} },
  { at: '太阳热起来以前', set: 'sunhot', dur: 8, p: {} },
  { at: '里面的人却很少', set: 'empty', dur: 7.5, p: {} },
  { at: '把一个念头放进他心里', set: 'thought', dur: 7.5, p: {} },
  { at: '尼布甲尼撒掳去巴比伦的人', set: 'journey', dur: 8, p: {} },
  { at: '册子一家一家地数', set: 'families', dur: 7.5, p: {} },
  { at: '说不清自己的父家', set: 'missing', dur: 7.5, p: {} },
  { at: '共有四万二千三百六十人', set: 'total', dur: 8, p: {} },
  { at: '为这工程捐了东西', set: 'gifts', dur: 7, p: {} },
  { at: '已经安顿下来了', set: 'towns', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, sky } = K;
  const W = walls(K), { U, above, box, circuit, curve, day, fade, haze, land, neh, one, portal, run, say, shape } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200], CAPT = '214,226,160';
  /** 门洞和两扇木门；shut 0 开着 1 关上，bar 0–1 门闩 */
  const gate = (x, y, k, shut, bar = 0, lit = 0.8) => { portal(x, y, k, { built: 1, doors: 1, open: 1 - shut, lit }); if (bar > 0) fade(bar, () => box(x - 30 * k, y - 34 * k, lerp(10, 60, bar) * k, 7 * k, '#8a6440', '236,190,130', 1, 1.4)); };
  const book = (x, y, w, h, t, warm = 0.6) => { haze(x, y, w * 0.9, h * 0.9, warm); U.scroll(x, y, w, h, { t }); };
  return {
    doors({ now, s }) {
      const t = ramp(s, 0.4, 5.6); day(0.3); land(136); run(-420, 820, 206, 120, 1, { seed: 6 }); gate(200, 208, 1.6, lerp(0, 1, t), 0, lerp(0.9, 0.3, t)); neh(96, 240, 12, now); for (let n = 0; n < 3; n++) { const a = ramp(s, 1.4 + n * 0.5, 3.4 + n * 0.5); one(lerp(430, 292 + n * 24, a), 236 + (n % 2) * 10, LAMP, 6.4, 1, now); one(lerp(-30, 44 - n * 24, a), 238 + (n % 2) * 12, LEVI, 6.4, 1, now); } W.lyre(52, 266, 0.7, now, t); W.spear(364, 256, 66, t, 0.04); W.lamp(320, 264, now, t, 0.9);
    },
    charge({ now, s }) {
      const t = ramp(s, 0.4, 5); sky(0.9); above(262, 0.6 * t, now); land(140); run(-420, 820, 196, 96, 1, { seed: 12 }); neh(110, 226, 13, now); say(110, 226, 0, now, GOLD, t, 54, 18, 0.5); one(lerp(330, 206, t), 222, HANANI, 10, 1, now); haze(262, 236, 60, 46, 0.7 * t); one(lerp(330, 262, t), 236, '186,216,255', 10, 1, now); W.sword(lerp(344, 276, t), 246, 0.7, 0.4);
    },
    sunhot({ now, s }) {
      // 天亮了门还关着；太阳升高，门才开；天色一晚，守卫还在，门就关上闩好
      const q = cl(s / 7.6), th = Math.PI * (1 - lerp(0.04, 0.98, q)), x = 200 + Math.cos(th) * 185, y = 118 - Math.sin(th) * 96, up = Math.sin(th), op = ramp(s, 2.6, 3.8) - ramp(s, 5.6, 6.8); day(0.2 + 0.75 * up); haze(x, y, 60 + 40 * up, 56 + 36 * up, 0.7 + 0.6 * up); ell(x, y, 11, 11); fill('#f6d88e'); land(142); run(-420, 820, 206, 110, 1, { seed: 9 }); gate(200, 208, 1.5, 1 - op, ramp(s, 6.6, 7.4), 0.9); for (const e of [-1, 1]) { W.spear(200 + e * 72, 244, 70, 1, 0); one(200 + e * 84, 226, LAMP, 7, 1, now); } for (let n = 0; n < 9; n++) { const a = s > 4.6 ? 1 : cl(op * 1.3 - n * 0.04), X = 200 + (rnd(n) - 0.5) * 120, Y = 250 + rnd(n + 9) * 14; one(lerp(X, 200 + (rnd(n) - 0.5) * 30, a * 0.8), lerp(Y, 216, a * 0.8), '216,226,246', 5, 1 - ramp(s, 5.2, 6.2), now); } for (const e of [-1, 1]) W.lamp(200 + e * 108, 262, now, ramp(s, 6, 7.4), 1);
    },
    empty({ now, s }) {
      const t = ramp(s, 0.4, 6), o = { cy: lerp(144, 150, t), rx: lerp(120, 176, t), ry: lerp(52, 80, t), H: 26 }; sky(1); moon(48, 36, 0.8, 0); land(62); circuit(now, { ...o, h: () => 1, gate: () => 1, houses: 0, lit: 0.8 }); const k = o.rx / 176; for (const [x, y, n] of [[-104, 4, 1], [-70, 34, 2], [20, 46, 3], [96, 12, 4], [70, -22, 5]]) { const X = 200 + x * k, Y = o.cy + y * k; U.house(X, Y, 22 * k, 15 * k, 0.9); one(X + 17 * k, Y + 2, LAMP, 4.2, 1, now); } for (let n = 0; n < 26; n++) { const a = rnd(n) * 6.28, d = Math.sqrt(rnd(n + 40)) * 0.68, X = 200 + Math.cos(a) * o.rx * d, Y = o.cy + 6 + Math.sin(a) * o.ry * d; if (Math.hypot(X - 200, (Y - 140) * 1.5) < 44) continue; at(X, Y, 0, () => { g.scale(0.6, 0.6); W.stones(0, 0, 14, 1, n * 5); }); }
    },
    thought({ now, s }) {
      const t = ramp(s, 0.4, 3.4), u = ramp(s, 3, 6.6); sky(0.9); above(120, t, now); land(170); neh(110, 226, lerp(11, 14, t), now); for (let n = 0; n < 9; n++) { const q = cl(t * 1.6 - n * 0.07); if (q < 1) { ell(110 + 10 * Math.sin(n * 2), lerp(-10, 214, q), 2.4, 2.4); fill(`rgba(255,232,176,${Math.sin(Math.PI * q)})`); } } W.bench(286, 262, 176, 40); book(286, 172, 158, 88, u, 0.8 * u); 
    },
    journey({ now, s }) {
      // 从东边的大河，一长队灯火走回山地的城
      const t = cl(s / 7.4); sky(1); land(96); W.haze(350, 110, 90, 40, 0.7, '255,190,120'); for (const [x, w, h] of [[322, 26, 26], [352, 34, 40], [384, 26, 24], [414, 40, 30]]) U.house(x, 122, w, h, 0.9); const riv = (d) => { g.beginPath(); for (let x = 250; x <= 420; x += 6) g.lineTo(x, 146 + d + (x - 250) * 0.12 + 7 * Math.sin(x * 0.045)); }; for (const d of [0, 5, 10]) { riv(d); ink('120,176,232', 0.9 - d * 0.04, 2); } circuit(now, { cx: 62, cy: 196, rx: 54, ry: 24, H: 9, h: () => 0.2, houses: 0.5, lit: 0.5 }); const P = curve([356, 136], [250, 120], [240, 262], [84, 208]); for (let n = 0; n < 60; n++) { const q = cl(t * 1.5 - n * 0.0145), [x, y] = P(q); { const X = x + (rnd(n) - 0.5) * (q > 0 && q < 1 ? 14 : 64), Y = y + (rnd(n + 70) - 0.5) * (q < 1 ? 16 : 26); if (n < 2) one(X, Y, GOLD, 6, 1, now); else { ell(X, Y, 3.2, 3.2); fill(`rgba(${CAPT},${q > 0 ? 1 : 0.55})`); if (n % 6 === 0) haze(X, Y, 20, 14, 0.5, CAPT); } } if (n % 14 === 7 && q > 0.04 && q < 0.95) W.donkey(x, y + 10, 0.36, -1, now, { walk: 1 }); }
    },
    families({ now, s }) {
      const t = ramp(s, 0.2, 6.8); sky(1); land(80); book(200, 62, 230, 62, 1, 0.5); const F = [[60, 172, 46, LAMP], [150, 156, 22, '176,226,206'], [226, 178, 34, '244,206,168'], [318, 160, 14, '250,206,218'], [366, 206, 26, '214,226,160'], [30, 242, 9, '196,186,250'], [128, 236, 28, PRIEST], [214, 248, 12, LEVI], [292, 238, 18, '186,216,255'], [-60, 200, 24, LAMP], [460, 180, 30, LAMP], [-130, 240, 18, PRIEST], [500, 250, 14, LEVI]]; F.forEach(([x, y, m, c], i) => { const a = ramp(t, i * 0.065, i * 0.065 + 0.2), r = 6 + Math.sqrt(m) * 5; haze(x, y, r * 1.6, r, 0.5 * a, c); for (let n = 0; n < m; n++) { const b = n * 2.4, d = Math.sqrt((n + 0.5) / m) * r; one(x + Math.cos(b) * d * 1.25 + 3 * rnd(n + i), y + Math.sin(b) * d * 0.72, c, 3.2, a, now); } });
    },
    missing({ now, s }) {
      const t = ramp(s, 0.6, 6.4); sky(0.9); land(176); book(240, 110, 270, 116, 1); const x = lerp(118, 356, (t * 2) % 1); if (t < 1) haze(x, lerp(84, 134, t), 34, 24, 1.4); for (let n = 0; n < 5; n++) one(64 + n * 22 + 6 * rnd(n), 232 + 12 * rnd(n + 4), PRIEST, 8, lerp(1, 0.32, ramp(t, 0.5, 1)), now); fade(ramp(t, 0.4, 1), () => W.folded(230, 264, 0.9, '#d8d0bc', PRIEST)); one(36, 206, '186,172,140', 6, 0.6, now); one(20, 224, '186,172,140', 6, 0.6, now);
    },
    total({ now, s }) {
      const t = ramp(s, 0.2, 6.4); sky(1); land(96); for (let n = 0; n < 460; n++) { const u = Math.sqrt(rnd(n)), y = lerp(104, 262, u), x = 200 + (rnd(n + 480) - 0.5) * 1240 * lerp(0.55, 1, u), a = ramp(t, rnd(n + 200) * 0.75, rnd(n + 200) * 0.75 + 0.2); if (a > 0) { ell(x, y, 1 + 2.6 * u, 1 + 2.6 * u); fill(`rgba(${n % 9 ? '230,238,255' : n % 2 ? '255,230,180' : PRIEST},${a * (0.7 + 0.3 * Math.sin(now * 2 + n))})`); } } for (let n = 0; n < 5; n++) W.camel(lerp(-90, 40, t) + n * 78 + 30 * rnd(n + 3), 170 + 26 * rnd(n + 8), 0.5, now, 1, 1); for (let n = 0; n < 9; n++) W.donkey(lerp(-120, 0, t) + n * 52 + 26 * rnd(n), 236 + 32 * rnd(n + 5), 0.5, 1, now, { walk: t < 1 ? 1 : 0 }); neh(200, 118, 7, now);
    },
    gifts({ now, s }) {
      const t = ramp(s, 0.2, 6); sky(0.8); land(150); W.shrine(200, 190, 1.05, now, { fire: 1 }); for (let n = 0; n < 9; n++) { const a = ramp(t, n * 0.07, n * 0.07 + 0.35), x = [60, 92, 124, 282, 314, 346, 28, 378, 200][n], y = 252 + (n % 2) * 10, X = lerp(x < 200 ? -60 : 460, x, a); one(X, y - 26, LAMP, 6, 1, now); if (n % 3 === 0) { for (let m = 0; m < 5; m++) { ell(X - 8 + m * 4, y - (m % 2) * 3, 3.2, 2.4); fill('#e8bc58'); ink('255,240,196', 1, 0.8); } } else if (n % 3 === 1) at(X, y, 0, () => { shape([[-11, -9], [-8, 0, 0, 1], [8, 0, 11, -9]]); g.closePath(); fill(n % 2 ? '#c89a48' : '#94a0c0'); ink('255,240,206', 1, 1.2); ell(0, -9, 11, 2.6); fill('#4a3a30'); ink('255,240,206', 1, 1); }); else W.folded(X, y, 0.62, '#d8d0bc', PRIEST); } neh(200, 236, 11, now);
    },
    towns({ now, s }) {
      const t = ramp(s, 0.2, 6.6); sky(1); moon(330, 40, 0.8, 0); land(76); circuit(now, { cx: 200, cy: 134, rx: 62, ry: 26, H: 12, h: () => 1, gate: () => 1, houses: 0.6, lit: 1 }); [[40, 122], [94, 178], [320, 124], [356, 184], [30, 226], [150, 226], [262, 220], [-50, 164], [450, 156], [-90, 236], [480, 226], [370, 246]].forEach(([x, y], n) => { const a = ramp(t, n * 0.06, n * 0.06 + 0.35); for (const [u, v] of [[-20, 0], [4, 8], [24, -3]]) U.house(x + u, y + v, 22, 15, a); haze(x, y, 50, 30, 0.7 * a); for (let m = 0; m < 5; m++) { const q = ramp(a, m * 0.06, 0.7 + m * 0.06), P = [lerp(200, x - 18 + m * 9, q), lerp(166, y + 14 + (m % 2) * 4, q)]; one(P[0], P[1], LAMP, 3.8, a > 0 ? 1 : 0, now); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
