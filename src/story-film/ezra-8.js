// 《以斯拉记》第 8 章故事版的画面：河边的营地、没有兵护送的长路、两头各秤一次的金银。
// 光：以斯拉 = 金；祭司 = 暖白；利未人 = 浅青白；众人 = 蓝白；亚达薛西 = 紫红加金额带；埋伏的人 = 红；省长 = 橙褐。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ARTAX, EZRA, FOE, OFF, PRIEST, STONE, TATT, WARM, WOOD, rnd } from './ezra-1.js';
import { court6 } from './ezra-6.js';

export const LEVI = '196,240,236';
export const BEATS = [
  { at: '他先记下和他一起从巴比伦上来的各家', set: 'list', dur: 8, p: {} },
  { at: '少的一家只有二十八人', set: 'count', dur: 7.5, p: {} },
  { at: '没有找到利未的子孙', set: 'camp', dur: 8, p: {} },
  { at: '他派人去见迦西斐雅', set: 'send', dur: 7, p: {} },
  { at: '他们带来了利未人', set: 'bring', dur: 8, p: {} },
  { at: '在河边宣告禁食', set: 'fast', dur: 7.5, p: {} },
  { at: '羞于向王要步兵和骑兵', set: 'horse', dur: 7.5, p: {} },
  { at: '所以他们禁食祈求', set: 'heard', dur: 7.5, p: {} },
  { at: '把银子、金子和器皿秤给他们', set: 'weigh', dur: 8, p: {} },
  { at: '要警醒看守', set: 'guard', dur: 7.5, p: {} },
  { at: '从亚哈瓦河启程', set: 'go', dur: 8, p: {} },
  { at: '又秤了一次', set: 'again', dur: 8, p: {} },
  { at: '羊羔七十七只', set: 'offer', dur: 7.5, p: {} },
  { at: '他们又把王的诏令交给', set: 'hand', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = court6(K), { altar, box, bowl, camel, crate, curve, deed, dust, fade, goat, grace, haze, house, kingOf, one, ox, pen, plain, quad, road, room, scroll, shape, sheep, smoke, steps, tent, vessel, yard } = S;
  const HEAP = (n, x, y, rx, ry, seed = 0) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996 + seed, r = Math.sqrt((i + 0.5) / n) * (0.86 + 0.2 * Math.sin(a * 0.5 + seed + 1) * Math.sin(i) + 0.16 * Math.sin((a % TAU) * 3 + seed)); return [x + Math.cos(a) * r * rx, y + Math.sin(a) * r * ry]; });
  /** 银块、金块一堆 */
  const lumps = (x, y, n, gold = 0) => { for (let m = 0; m < n; m++) { const r = m < 4 ? 0 : m < 7 ? 1 : m < 9 ? 2 : 3, i = m - [0, 4, 7, 9][r], u = x + (i - (3 - r) / 2) * 13 + (rnd(m + 3) - 0.5) * 3, v = y - r * 6, w = 7 + rnd(m + 8) * 2; shape([[u - w, v - 1], [u - w * 0.9, v - 6 - rnd(m) * 2, u - 1, v - 7], [u + w * 0.8, v - 7 + rnd(m + 5) * 2, u + w, v - 2], [u + w * 0.6, v + 1, u - w, v - 1]]); g.closePath(); fill(gold ? '#d8a748' : '#a9b5d6'); ink(gold ? '255,246,214' : '240,246,255', 1, 1); } };
  /** 天平：从梁上吊下来的一根横木、两个浅盘；d 往左沉（−1..1）。左边放货，右边放石砝码 */
  const balance = (x, y, k, d, left, right) => at(x, y, 0, () => { g.scale(k, k); seg(0, -400, 0, 0, '214,190,150', 1, 2); at(0, 0, -d * 0.16, () => { box(-84, -3.4, 168, 7, '#8a5e38', '250,206,150', 1, 1.2); }); for (const e of [-1, 1]) { const px = e * 82 * Math.cos(d * 0.16), py = -e * -1 * Math.sin(-d * 0.16) * 82; seg(px, py, px - 24, py + 66, '214,190,150', 1, 1); seg(px, py, px + 24, py + 66, '214,190,150', 1, 1); shape([[px - 28, py + 66], [px - 18, py + 76, px, py + 76], [px + 18, py + 76, px + 28, py + 66]]); g.closePath(); fill('#a8743e'); ink('255,222,160', 1, 1.2); g.save(); g.translate(px, py + 66); (e < 0 ? left : right)(); g.restore(); } });
  /** 石头砝码 */
  const stone = (x, y, k = 1) => { shape([[x - 9 * k, y], [x - 11 * k, y - 10 * k, x, y - 11 * k], [x + 11 * k, y - 10 * k, x + 9 * k, y]]); g.closePath(); fill('#59648a'); ink('255,236,196', 1, 1); };
  /** 亚哈瓦河：横过画面下方 */
  const river = (now, y = 236) => { g.fillStyle = '#1d3f74'; path([[L, y], [-80, y + 8], [120, y - 4], [300, y + 6], [R, y - 4], [R, 700], [L, 700]]); g.closePath(); fill('#1c3c6e'); ink('150,196,246', 0.8, 1.3); for (let n = 0; n < 40; n++) { const x = L + ((rnd(n) * (R - L) + now * 10) % (R - L)), v = y + 14 + rnd(n + 9) * 60; seg(x, v, x + 22, v, '150,196,246', 0.35, 1); } };
  const camp = (now) => { for (const [x, y, k] of [[20, 176, 0.86], [92, 166, 0.76], [330, 170, 0.8], [392, 182, 0.9], [-70, 180, 0.9], [-150, 172, 0.8], [480, 176, 0.86], [560, 170, 0.8], [250, 160, 0.66], [168, 158, 0.64]]) tent(x, y, k, 1); void now; };
  const SIZE = [150, 200, 300, 50, 70, 80, 218, 160, 28, 110, 60, 70];
  return {
    list({ now, s }) {
      plain(130, 0.2); scroll(200, 74, 260, 84, { t: cl(s / 6.6), rows: 4 }); for (let n = 0; n < 12; n++) { const x = 38 + (n % 6) * 65 + (n > 5 ? 14 : -4), y = 168 + Math.floor(n / 6) * 58 + (rnd(n) - 0.5) * 22, a = ramp(s, 0.3 + n * 0.5, 1.4 + n * 0.5), r = 6 + Math.sqrt(SIZE[n]) * 1.1; for (const [u, v] of HEAP(Math.round(SIZE[n] / 10), x, y + 10, r * 1.05, r * 0.6, n)) one(u, v, LAMP, 2.8, a); one(x + ((n * 7) % 5) - 2, y + 9, '255,226,170', 6, a); } void now;
    },
    count({ now, s }) {
      plain(140, 0.2); const t = ramp(s, 0.2, 5.6); const A = HEAP(300, 142, 216, 134, 60), B = HEAP(28, 346, 236, 38, 17); A.forEach(([x, y], n) => { if (n < t * 300) one(x, y, LAMP, 2.7); }); B.forEach(([x, y], n) => { if (n < t * 60) one(x, y, LAMP, 2.7); }); for (let n = 0; n < 60; n++) { one(-220 + rnd(n) * 200, 180 + rnd(n + 60) * 100, LAMP, 2.4, 0.4 * t); one(420 + rnd(n) * 240, 180 + rnd(n + 60) * 100, LAMP, 2.4, 0.4 * t); } void now;
    },
    camp({ now, s }) {
      plain(140, 0.15); camp(now); river(now, 250); const t = cl(s / 5), x = lerp(-10, 214, t), P = HEAP(46, 200, 212, 220, 26); for (const [u, v] of P) { if (Math.hypot((u - 250) / 56, (v - 214) / 20) < 1) continue; const lit = Math.abs(u - x) < 40 ? 1 : 0.7; one(u, v, LAMP, 3.6, lit); } one(x, 222, EZRA, 10); const u = ramp(s, 4, 6); for (const x of [240, 286]) tent(x, 218, 0.62, 0); for (let n = 0; n < 3; n++) seg(252 + n * 7, 227, 266 + n * 4, 221, WOOD, 0.6 + 0.4 * u, 2.6); // 留给利未人的帐棚是黑的，没有人
    },
    send({ now, s }) {
      plain(140, 0.25); for (const [x, y, k] of [[-20, 226, 1], [50, 236, 1.1], [-90, 230, 1]]) tent(x, y, k, 1); for (const [x, y] of [[316, 160], [356, 156], [336, 176], [392, 170], [300, 182]]) house(x, y, 34, 25, 1); const f = curve([84, 244], [170, 270], [240, 190], [318, 186]); road(f, 24, 10); const t = cl(s / 5.6); for (let n = 0; n < 11; n++) { const q = cl(t * 1.3 - n * 0.032), [x, y] = f(q); one(x, y, LAMP, lerp(5.2, 3.6, q)); } one(66, 252, EZRA, 9); one(344, 190, LEVI, 7.4); haze(344, 186, 40, 26, ramp(s, 4.6, 6)); steps(f, t, LAMP, 0.8, 0.06); dust(10, 260, 0.1, now, 0);
    },
    bring({ now, s }) {
      plain(140, 0.25); camp(now); one(200, 262, EZRA, 10); const t = ramp(s, 0.2, 5.6); const G = [[HEAP(18, 78, 218, 27, 13), 0, LEVI], [HEAP(20, 322, 218, 28, 13), 0.1, LEVI], [HEAP(220, 200, 224, 86, 25), 0.2, '236,226,210']]; for (const [P, d, c] of G) P.forEach(([x, y], n) => { const q = cl(ramp(s, 0, 4.6) * 1.5 - d - rnd(n) * 0.25); if (q > 0) one(lerp(x + (x < 200 ? -190 : 190), x, q), lerp(y - 40, y, q), c, c === LEVI ? 4.4 : 2.9); }); // 十八、二十、二百二十
    },
    fast({ now, s }) {
      plain(130, 0.15); const t = ramp(s, 1.6, 6); for (const [x, y, k] of [[10, 176, 0.86], [388, 176, 0.86], [-80, 180, 0.9], [480, 180, 0.9]]) tent(x, y, k, 0); { const f = curve([190, 252], [250, 214], [170, 176], [226, 134]); fade(t, () => { road(f, 74, 5, 1.2); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const q = n / 9, [x, y] = f(q), w = lerp(42, 6, q); ell(x + e * w, y, 2.6 - q * 1.6, 1.8 - q); fill('#8d9ac0'); } }); for (let n = 0; n < 14; n++) { const [x, y] = f((now * 0.12 + n / 14) % 1); ell(x, y, 1.8, 1.8); fill(`rgba(255,230,170,${t})`); } haze(200, 180, 60, 60, 0.5 * t); } river(now, 262); for (const [x, y] of HEAP(54, 200, 222, 190, 24)) if (Math.abs(x - 204) > 46) { one(x, y, LAMP, 3.6, 0.55); } for (let n = 0; n < 8; n++) one(128 + (n % 4) * 6 + (n > 3 ? 132 : 0), 236 + (n % 2) * 7, '255,240,220', 2.4, 0.8); one(200, 246, EZRA, 10); // 面前显出一条直路
    },
    horse({ now, s }) {
      plain(150, 0.25); S.palaceFar(320, 162, 0.62, now); const t = ramp(s, 1, 6); kingOf(320, 150, ARTAX, 8); for (let r = 0; r < 2; r++) for (let n = 0; n < 5; n++) { const x = 236 + n * 40 + r * 18, y = 208 + r * 30; S.steed(x, y, 0.66, -1); S.spear(x + 6, y - 14, 34); one(x, y - 24, OFF, 4.6); } const x = lerp(196, 40, t); road((q) => [lerp(L - 20, 240, q), 262], 26, 26); one(x, 256, EZRA, 10); for (let n = 0; n < 12; n++) one(x - 26 - n * 13, 258 + (n % 2) * 7, LAMP, 4); steps((q) => [lerp(196, 40, q), 274], t, EZRA, 1, 0.08); // 骑兵留在原地
    },
    heard({ now, s }) {
      plain(140, 0.15); const t = ramp(s, 0.8, 5); camp(now); river(now, 256); for (let n = 0; n < 5; n++) haze(200, 30 + n * 44, 240 - n * 10, 80, 0.36 * t, '255,226,160'); grace(120, 206, t, now, 80); grace(200, 206, t, now + 3, 110); grace(280, 206, t, now + 5, 80); for (const [x, y] of HEAP(60, 200, 220, 210, 24)) one(x, y, t > 0.5 ? '255,238,206' : LAMP, 3.6, 0.5 + 0.5 * t); one(200, 230, EZRA, 10);
    },
    weigh({ now, s }) {
      room(226); haze(200, 150, 220, 110, 0.6, WARM); const t = cl(s / 7), d = Math.sin(now * 1.5) * 0.18 * (1 - ramp(s, 5, 7)) + lerp(-0.7, 0, ramp(s, 0.4, 5)); const n = Math.round(ramp(s, 0.2, 5) * 10); balance(200, 62, 1.1, d, () => lumps(0, 0, n), () => { stone(-10, 0, 1.1); stone(11, 0, 1); if (s > 0) stone(0, -10, 0.9); }); lumps(46, 226, 10); lumps(92, 226, 7); lumps(330, 226, 10, 1); bowl(376, 226, 24, 'gold'); vessel(0, 292, 226, 0.8, 0, '226,150,90'); for (let m = 0; m < 12; m++) one(68 + m * 24, 248 + (m % 2) * 9, PRIEST, 5.6); one(200, 214, EZRA, 9); void t;
    },
    guard({ now, s }) {
      plain(150); const q = cl(s / 7), a = Math.PI * (1 - q * 0.8 - 0.1), mx = 200 + Math.cos(a) * 170, my = 130 - Math.sin(a) * 96; ell(mx, my, 14, 14); fill('#f1e2b8'); haze(mx, my, 44, 38, 0.6, '240,226,184'); for (const [x, y] of [[164, 226], [212, 226], [260, 226], [188, 204], [236, 204]]) crate(x, y, 0.94, 0); haze(212, 210, 110, 50, 0.5, WARM); for (let n = 0; n < 12; n++) { const b = (n / 12) * TAU + 0.2, x = 212 + Math.cos(b) * 116, y = 222 + Math.sin(b) * 34; one(x, y, PRIEST, 6, 0.8 + 0.2 * Math.sin(now * 2 + n)); } S.flame(60, 262, 18, now); for (const e of [-1, 1]) seg(60 - e * 12, 266, 60 + e * 10, 260, WOOD, 1, 4); tent(-40, 220, 1, 0); tent(420, 214, 1, 0); // 月亮走过，十二个人一直醒着
    },
    go({ now, s }) {
      plain(170, 0.35); const t = cl(s / 7); shape([[L, 178], [-100, 120, 20, 126], [90, 136, 140, 178]]); g.closePath(); fill('#141b36'); ink(STONE, 0.5, 1); shape([[260, 178], [330, 120, 410, 118], [540, 124, R, 178]]); g.closePath(); fill('#141b36'); ink(STONE, 0.5, 1); for (let n = 0; n < 16; n++) { const e = n % 2, x = e ? 300 + rnd(n) * 130 : -20 + rnd(n) * 120, y = 164 - rnd(n + 7) * 24; one(x, y, FOE, 4, 0.9 - 0.75 * ramp(s, 2 + rnd(n) * 2, 4 + rnd(n) * 2)); } road((q) => [lerp(L - 20, R + 20, q), 236], 40, 40); const X = lerp(-40, 330, t); haze(X - 100, 206, 210, 70, 0.7, '255,226,160'); grace(X - 60, 220, 0.7, now, 80); grace(X - 160, 220, 0.7, now + 4, 80); one(X + 26, 232, EZRA, 10); for (let n = 0; n < 7; n++) { camel(X - 30 - n * 52, 238, 0.76, now * 4 + n, n % 3 === 0 ? 2 : 1, 1); one(X - 54 - n * 52, 246, n % 3 === 0 ? PRIEST : LAMP, 4.6); } for (let n = 0; n < 12; n++) one(X - 8 - n * 30, 258, LAMP, 3.6);
    },
    again({ now, s }) {
      room(226); { box(20, 96, 82, 130, '#46507a', STONE, 1, 1.4); for (let v = 110; v < 226; v += 15) seg(20, v, 102, v, STONE, 0.4, 0.9); box(34, 112, 54, 114, '#101a3a', STONE, 1, 1.2); box(26, 102, 70, 10, '#7a5638', WOOD, 1, 1.2); for (const [u, v] of [[48, 214], [66, 208], [80, 216]]) house(u, v + 8, 18, 14, 1); } const d = Math.sin(now * 1.5) * 0.16 * (1 - ramp(s, 3, 5)); const u = ramp(s, 0.2, 3); balance(196, 66, 0.96, lerp(0.7, 0, u) + d, () => lumps(0, 0, 10, 1), () => { stone(-10, 0, 1.1); if (u > 0.3) stone(11, 0, 1); if (u > 0.7) stone(0, -10, 0.9); }); const t = cl((s - 1) / 5.6); scroll(336, 116, 104, 92, { t, rows: 5 }); pen(lerp(380, 296, (t * 5) % 1), 82 + Math.min(4, Math.floor(t * 5)) * 17, 0.8); lumps(130, 226, 10); bowl(272, 226, 24, 'gold'); for (let n = 0; n < 5; n++) one(120 + n * 24, 250 + (n % 2) * 8, n < 2 ? PRIEST : LEVI, 6.6); one(270, 254, EZRA, 9.4); for (let n = 0; n < 7; n++) one(306 + n * 15, 252 + (n % 2) * 9, LAMP, 4.4);
    },
    offer({ now, s }) {
      plain(140, 0.4); yard(now, { x: 200, gy: 160, k: 0.82, ax: 200, ay: 212, ak: 0.72, fire: ramp(s, 0.6, 3) }); smoke(200, 162, 140, now, 1.8 * ramp(s, 1, 4)); const m = (n) => lerp(200, 0, ramp(s, (n % 6) * 0.2, 3 + (n % 6) * 0.2)); for (let n = 0; n < 12; n++) ox((n < 6 ? 6 + n * 22 : -190 + (n - 6) * 30) - m(n), 216 + (n % 2) * 16, 0.62, now * 2 + n); for (let n = 0; n < 16; n++) sheep(282 + (n % 8) * 26 + m(n), 212 + Math.floor(n / 8) * 18, 0.6, now + n, 0); for (let n = 0; n < 12; n++) goat(34 + (n % 6) * 62 + (n > 5 ? 28 : 0), 262 + (n > 5 ? 17 : 0), 0.82, 0, n % 2 ? '#5a4634' : '#3c332e'); one(146, 206, EZRA, 8);
    },
    hand({ now, s }) {
      plain(150, 0.4); const t = ramp(s, 0.4, 3), u = ramp(s, 3, 6.4); yard(now, { x: 130, gy: 196, k: 0.96, ak: 0, lit: 0.35 + 0.65 * u }); deed(lerp(210, 300, t), lerp(170, 84, t), 124, 72, { t: 1, rows: 4, seals: 1 }); one(236, 240, EZRA, 10); one(310, 236, TATT, 9); for (let n = 0; n < 4; n++) one(340 + n * 18, 244 + (n % 2) * 8, OFF, 6); for (let n = 0; n < 16; n++) one(20 + n * 13, 250 + (n % 3) * 8, LAMP, 4); for (let n = 0; n < 5; n++) { const q = cl(u * 1.6 - n * 0.14); if (q <= 0) continue; const x = lerp(360, 60 + n * 38, q), y = lerp(262, 226, q) - Math.sin(Math.PI * q) * 20; if (n % 2) S.grain(x, y, 0.8); else K.jar(x, y, 22, 1); } void quad; void curve;
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
