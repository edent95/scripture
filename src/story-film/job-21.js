// 《约伯记》第 21 章的画面：约伯说恶人明明过得好。牛羊、鼓笛、不灭的灯、两种死法同躺尘土、守着的坟。
// 恶人 = 红光，他的儿女 = 小一点的红光；别的人 = 蓝白；死了只剩一圈暗的光。共用的画法在 job-19.js 的 jobMore。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIPHAZ, FRIENDS, HOLY, RED } from './job-kit.js';
import { BRICK, CLAYLINE, DARK, LEAF, RND, jobMore, mod } from './job-19.js';

export const BEATS = [
  { at: '你们好好听我的话', set: 'talk', dur: 5.5, p: {} },
  { at: '势力还越来越大', set: 'grow', dur: 7.5, p: {} },
  { at: '他们的子孙就在眼前', set: 'kin', dur: 6.5, p: {} },
  { at: '上帝的杖不落在他们身上', set: 'rod', dur: 6, p: {} },
  { at: '他们的公牛配种', set: 'cattle', dur: 7, p: {} },
  { at: '他们的孩子蹦蹦跳跳', set: 'flock', dur: 6.5, p: {} },
  { at: '他们随着铃鼓和竖琴', set: 'music', dur: 6.5, p: {} },
  { at: '一转眼就下到阴间', set: 'sheol', dur: 7, p: {} },
  { at: '离开我们吧', set: 'shut', dur: 7, p: {} },
  { at: '不在他们自己手里', set: 'hands', dur: 7, p: {} },
  { at: '有几次熄灭了呢', set: 'lamps', dur: 7, p: {} },
  { at: '像风前的麦秸', set: 'chaff', dur: 7, p: {} },
  { at: '让上帝报应他本人', set: 'guilt', dur: 8, p: {} },
  { at: '他的月数一到头', set: 'months', dur: 7, p: {} },
  { at: '连高高在上的', set: 'heights', dur: 6.5, p: {} },
  { at: '他的桶里满是奶', set: 'two', dur: 6, p: { a: 1 } },
  { at: '心里苦透了', set: 'two', dur: 6, p: { a: 1, b: 1 } },
  { at: '一样躺在尘土里', set: 'two', dur: 7, p: { a: 1, b: 1, down: 1 } },
  { at: '那贵人的房子在哪里', set: 'where', dur: 6.5, p: {} },
  { at: '走路经过的人', set: 'road', dur: 8, p: {} },
  { at: '谁会当着他的面', set: 'face', dur: 6.5, p: {} },
  { at: '还有人守着他的坟', set: 'tomb', dur: 7.5, p: {} },
  { at: '山谷里的土块', set: 'valley', dur: 7.5, p: {} },
  { at: '拿一口气来安慰我', set: 'breath', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'two' ? { a: 0, b: 0, down: 0 } : {}]));
const MILK = '#efe6d2';

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, jar, palm } = K;
  const { wild, box, wall, flat, fire, oil, beam, dashes, glow, bez, part, along, soul, circle, above, tent, below, bigtree, bowl, hoard, sack, heap, dim, ox, sheep, room } = jobMore(K);
  const steps = (P, k, n = 10) => { for (let m = 1; m < n; m++) if (m / n < k) { const [x, y] = along(P, m / n); ell(x, y + 7 + (m % 2) * 2, 1.7, 0.9); fill(`rgba(${PALE},0.5)`); } };
  /** 木桶一样的陶奶罐：宽口，里面满满的奶。底在 (x, y) */
  const pail = (x, y, r, milk = 1) => { path([[x - r, y - r * 1.7], [x - r * 0.78, y], [x + r * 0.78, y], [x + r, y - r * 1.7]]); g.closePath(); fill('#6a4c38'); ink(CLAYLINE, 1, 1.3); for (const q of [0.5, 1.15]) seg(x - r * (0.78 + q * 0.13), y - r * q, x + r * (0.78 + q * 0.13), y - r * q, GOLD, 0.7, 1.4); ell(x, y - r * 1.7, r, r * 0.3); fill(milk > 0.3 ? MILK : DARK); ink(CLAYLINE, 1, 1.2); if (milk > 0.3) { ell(x - r * 0.2, y - r * 1.72, r * 0.4, r * 0.1); ink('255,255,255', 0.8, 0.9); } };
  /** 驮着货的驴，头朝右，蹄在 (x, y) */
  const ass = (x, y, k, now, load = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [q, ph] of [[-14, 0], [-10, 2.6], [10, 1.2], [14, 3.9]]) { const w = Math.sin(now * 3 + ph) * 4; path([[q, -15], [q + w * 0.4, -8], [q + w, 0]]); ink('150,146,160', 1, 2.8); } g.beginPath(); g.moveTo(-18, -26); g.quadraticCurveTo(0, -24, 13, -27); g.lineTo(22, -39); g.quadraticCurveTo(26, -42, 29, -39); g.lineTo(37, -32); g.quadraticCurveTo(37, -28, 33, -28.5); g.lineTo(26, -30); g.lineTo(19, -17); g.quadraticCurveTo(4, -11, -14, -14); g.quadraticCurveTo(-20, -17, -18, -26); g.closePath(); fill('#5d5c70'); ink('206,204,220', 1, 1.2); for (const [e, r] of [[20, -0.75], [25, -0.3]]) { ell(e, -45, 2.7, 7.2, r); fill('#5d5c70'); ink('206,204,220', 1, 1); ell(e, -44.6, 1, 4.4, r); fill('#3a3848'); } for (let q = 0; q < 6; q++) seg(14 + q * 1.5, -28 - q * 2, 11 + q * 1.5, -31 - q * 2, '58,56,72', 1, 2); path([[-18, -25], [-23, -13]]); ink('206,204,220', 0.9, 1.3); if (load) { sack(-6, -12, 21); sack(6, -12, 20, '#7a4a3c'); } });
  const wind = (now, a, y0, y1, n = 16) => { for (let m = 0; m < n; m++) { const [u, v] = RND[m + 310], x = L + mod(u * 1240 + now * 170, 1240), y = lerp(y0, y1, v); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 30, y - 7, x + 60, y + 6, x + 92, y - 2); ink(PALE, 0.5 * a, 1.1); } };

  return {
    talk({ now }) { K.sky(0.9); K.hills(214, L, R, 0.7); circle(now, { who: 1 }); },
    grow({ s, now }) {
      const F = 208, k = ramp(s, 0.4, 6); wild(F); const q = (a, b) => cl((k - a) / (b - a));
      // 从一间小屋，到一大片宅院
      const grow = (x, w, h, a, b) => { const t = q(a, b); if (t > 0.01) flat(x, F + 5, w, Math.max(16, h * t), t); }; grow(276, 88, 96, 0.3, 0.6); grow(122, 78, 80, 0.45, 0.75); grow(200, 74, 132, 0.6, 1); grow(346, 58, 62, 0.65, 0.95); grow(54, 56, 54, 0.6, 0.9); flat(200, F + 7, lerp(50, 104, k), lerp(38, 66, k), 1); if (k > 0.6) for (const x of [88, 318]) palm(x, F + 8, 60 * q(0.6, 1), 0.8);
      hoard(262, 238, 26 * q(0.2, 0.9), 1); for (let n = 0; n < 4; n++) if (k > 0.3 + n * 0.15) jar(104 + n * 17, 236 + (n % 2) * 4, 22); soul(200, 226, lerp(6, 10.5, k), RED, now);
    },
    kin({ s, now }) {
      const F = 196; wild(F); flat(200, F + 5, 150, 92, 1); for (const [x, w, h] of [[-90, 90, 60], [-250, 100, 70], [500, 100, 66], [680, 90, 60]]) flat(x, F + 5, w, h, 0.7); soul(200, 208, 9.5, RED, now);
      const a = ramp(s, 0.6, 2.6), b = ramp(s, 2.6, 5); for (const [n, x] of [122, 176, 226, 280].entries()) { const y = 226 + (n % 2) * 4; beam(200, 212, x, y, a, RED, 0.8, 1.5); if (a > 0.9) soul(x, y, 6.2, RED, now); for (let m = 0; m < 3; m++) { const X = x + (m - 1) * 15 + (n - 1.5) * 22, Y = 250 + (m % 2) * 6; beam(x, y, X, Y, b, '240,170,150', 0.7, 1.1); if (b > 0.9) soul(X, Y - Math.abs(Math.sin(now * 2 + n + m)) * 1.5, 3.7, '240,170,150', now); } }
    },
    rod({ s, now }) {
      const F = 208, k = ramp(s, 0.4, 3); wild(F); above(0.55, 316, 210); flat(142, F + 6, 150, 96, 1); jar(230, F + 12, 28); for (const [x, y, r] of [[120, 226, 8], [148, 232, 5], [98, 236, 4.4], [172, 226, 4.4]]) soul(x, y, r, RED, now);
      // 杖悬在一旁，一直没有落下来
      at(314, lerp(20, 70, k) + Math.sin(now * 0.9) * 2.5, 0.42, () => { glow(0, 20, 46, 90, HOLY, 0.5); path([[-3, 92], [-4, 40], [-3, 8], [-5, -30], [-8, -42], [-6, -56], [2, -61], [9, -54], [9, -42], [5, -30], [4.5, 10], [5, 44], [3, 92]]); g.closePath(); fill('#8a6040'); ink(HOLY, 1, 1.7); for (const [x, y] of [[0, -44], [1, -8], [0, 34], [0, 66]]) { ell(x, y, 2, 3.2); ink('60,40,30', 0.9, 1); } for (const x of [-1.6, 1.8]) seg(x, 84, x, -28, '206,160,116', 0.5, 0.8); }); for (const [x, y] of [[-70, 60], [-220, 70], [500, 64], [650, 74]]) flat(x, F + 5, 80, y, 0.8);
    },
    cattle({ s, now }) {
      const F = 176, k = ramp(s, 1.8, 5); wild(F); for (const x of [-300, -130, 470, 640]) ox(x, 214, 0.8, now, { cow: x > 0, flip: x > 0 ? -1 : 1 }); for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 150], x = L + a * (R - L), y = F + 14 + b * 74; seg(x, y, x + c * 3 - 1, y - 6 - c * 3, LEAF, 0.6, 1); }
      ox(112, 222, 1.32, now); ox(286, 218, 1.12, now, { cow: 1, flip: -1 });
      // 母牛身边一头接一头，都是活蹦乱跳的小牛
      for (const [n, [x, y]] of [[222, 244], [310, 250], [160, 254], [358, 240]].entries()) { const t = cl(k * 2 - n * 0.3); if (t > 0.02) dim(t, () => ox(x, y - Math.abs(Math.sin(now * 3 + n)) * 3, 0.5 * t, now, { step: 0.6, cow: 0, flip: n % 2 ? -1 : 1 })); }
    },
    flock({ s, now }) {
      const F = 172, k = ramp(s, 0.2, 5); wild(F); flat(56, F + 8, 96, 76, 1); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 190], x = L + a * (R - L), y = F + 14 + b * 74; seg(x, y, x + c * 3 - 1, y - 5 - c * 3, LEAF, 0.55, 1); }
      const P = [[150, 196], [196, 206], [246, 198], [296, 210], [344, 198], [176, 232], [232, 238], [288, 234], [338, 242], [126, 226]]; for (const [n, [x, y]] of P.entries()) { const X = lerp(70 + n * 4, x, k), Y = lerp(190, y, k); if (n % 2) sheep(X, Y + 6, 1.15, now, { step: 1 - k * 0.6, flip: n % 4 === 3 ? -1 : 1 }); else { const j = Math.abs(Math.sin(now * 3.2 + n * 1.1)) * 17; ell(X, Y + 7, 5, 1.6); fill('rgba(4,6,14,0.6)'); g.beginPath(); g.arc(X - 8, Y - 1, 9, -2.6, -0.6); ink(RED, 0.4, 1); soul(X, Y - j, 5, '240,150,130', now); } }
      for (const [x, y, f] of [[-80, 210, 1], [-160, 226, 1], [-290, 206, -1], [450, 216, -1], [560, 230, 1], [700, 212, -1]]) sheep(x, y, 1.15, now, { step: 0.4, flip: f }); soul(84, 198, 8, RED, now);
    },
    music({ s, now }) {
      const F = 210, k = cl(s / 1.5), b = Math.sin(now * 4); wild(F); glow(200, 210, 230, 70, ELIPHAZ, 0.4); for (const [x, w] of [[-60, 90], [-220, 100], [500, 100], [670, 90]]) flat(x, F + 4, w, 64, 1);
      // 铃鼓
      at(94, 126 + b * 2, -0.3 + b * 0.05, () => { ell(5, 4, 41, 41); fill('#4a342c'); ink(CLAYLINE, 1, 1.4); ell(0, 0, 41, 41); fill('#d9c29a'); ink(CLAYLINE, 1, 3); ell(0, 0, 34, 34); ink('150,112,78', 0.6, 1); g.beginPath(); g.arc(-4, -4, 24, 2.6, 4.2); ink('255,246,222', 0.8, 1.6); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU; ell(Math.cos(t) * 41, Math.sin(t) * 41, 3.6, 3.6); fill('#c0923c'); ink('255,226,158', 1, 0.9); } });
      // 竖琴：两臂一横梁，弦拉到音箱上
      at(204, 140, 0.06, () => { g.beginPath(); g.moveTo(-31, 48); g.quadraticCurveTo(0, 60, 31, 48); g.lineTo(27, 20); g.quadraticCurveTo(0, 28, -27, 20); g.closePath(); fill('#7a5034'); ink(CLAYLINE, 1, 1.6); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 26, 24); g.quadraticCurveTo(e * 42, -14, e * (e > 0 ? 27 : 33), -60); ink('122,80,52', 1, 7); g.beginPath(); g.moveTo(e * 26, 24); g.quadraticCurveTo(e * 42, -14, e * (e > 0 ? 27 : 33), -60); ink(CLAYLINE, 0.95, 1.2); } seg(-40, -53, 37, -58, GOLD, 1, 4.4); for (let n = 0; n < 7; n++) { const x = -22 + n * 7.2, w = Math.sin(now * 22 + n) * 0.9 * k; g.beginPath(); g.moveTo(x * 1.05, -55 - n * 0.3); g.quadraticCurveTo(x + w, 0, x * 0.75, 38); ink('255,240,206', 0.95, 1); } });
      // 笛：一对芦管
      at(312, 130 - b * 2, 0.5, () => { for (const e of [-1, 1]) at(0, -46, e * 0.1, () => { box(-3.4, 0, 6.8, 98, '#a98a4e', '255,226,158', 1, 1.2); for (let n = 0; n < 5; n++) { ell(0, 34 + n * 11, 1.7, 1.7); fill('#2a1c14'); } box(-2.4, -12, 4.8, 13, '#d9c29a', GOLD, 1, 0.9); }); });
      for (const [n, [x, y]] of [[94, 80], [204, 72], [292, 70]].entries()) for (let m = 0; m < 4; m++) { const u = mod(now * 0.24 + m / 4 + n * 0.1, 1), P = []; for (let q = 0; q <= 1; q += 0.1) P.push([x + (q - 0.5) * (26 + u * 30), y - u * 44 + Math.sin(q * 9 + now * 3 + n) * 3]); path(P); ink(ELIPHAZ, 0.85 * Math.sin(Math.PI * u) * k, 1.4); }
      for (const [n, x] of [46, 128, 164, 244, 282, 354].entries()) soul(x, 224 + (n % 2) * 9 - Math.abs(Math.sin(now * 3.6 + n)) * 6, n === 2 ? 8 : 5, RED, now);
    },
    sheol({ s, now }) {
      const F = 134, k = ramp(s, 2.6, 4); K.sky(0.9); K.hills(F, L, R, 0.8); below(F, now, 1, 26); flat(116, F, 96, 66, 1); jar(174, F, 24); box(206, F - 20, 84, 5, '#5a4434', CLAYLINE, 1, 1); for (const x of [214, 278]) seg(x, F - 15, x, F, CLAYLINE, 0.9, 2.2); for (const [n, x] of [222, 248, 274].entries()) bowl(x, F - 20, 9, 0.9, ['#e6d3a0', '#c98f2e', '#b8604a'][n]); for (const x of [-80, -240, 480, 650]) flat(x, F, 90, 56, 0.8);
      const y = lerp(F - 34, 224, k); if (k > 0.02) { const q = g.createLinearGradient(0, F, 0, y); q.addColorStop(0, `rgba(${RED},0.05)`); q.addColorStop(1, `rgba(${RED},0.55)`); g.fillStyle = q; path([[242, F], [254, F], [255, y - 9], [241, y - 9]]); g.closePath(); g.fill(); } soul(248, y, 9, RED, now, { a: 1 - 0.95 * ramp(s, 4, 5.4) }); ring(248, y, 9, LAMP, 0.75 * ramp(s, 4, 5.4), 1.5); for (const x of [306, 326]) soul(x, F - 6, 4.6, RED, now);
    },
    shut({ s, now }) {
      const F = 200, k = ramp(s, 2, 5); wild(F); above(0.75, 92, 210); 
      // 光里伸过来一条路，通到他门口；他把门关上，门前的路也暗了
      const P = bez(92, 214, 170, 236, 314, 212, 30); for (let n = 0; n < 30; n++) { const [x, y] = P[n], u = n / 30; ell(x, y, 11, 3.4); fill(`rgba(${HOLY},${0.34 * (1 - k * cl(u * 1.8 - 0.3))})`); } flat(300, F + 6, 150, 116, 1); glow(315, F - 24, 60, 60, ELIPHAZ, 0.7 * (1 - k)); soul(314, F - 14, 9, RED, now, { a: 1, talk: 0.8 * (1 - ramp(s, 4, 5)) });
      const w = 37 * k; if (k > 0.02) box(296.5, F - 64, w, 70, '#4a342c', CLAYLINE, 1, 1.4); for (let n = 1; n < 4; n++) if (n * 9.2 < w) seg(296.5 + n * 9.2, F - 63, 296.5 + n * 9.2, F + 5, CLAYLINE, 0.6, 0.9); if (k > 0.95) for (const y of [F - 50, F - 10]) seg(298, y, 332, y, GOLD, 0.9, 2.4); for (const x of [-90, -250, 480, 660]) flat(x, F + 5, 90, 60, 0.7);
    },
    hands({ s, now }) {
      const F = 204, k = ramp(s, 0.6, 4.6); wild(F); above(0.9 * k, 236, 210);
      // 他的宅院和财物，一根根线都牵在上面的光里
      const T = [[176, 0], [236, 1], [296, 2]], up = 34 * k + Math.sin(now * 0.8) * 2 * k; for (const [x, n] of T) { const y = F + 12 - up * (1 + (n % 2) * 0.35); for (const e of n === 1 ? [-26, 26] : [0]) seg(x + e, -300, x + e, y - (n === 1 ? 52 : 26), HOLY, 0.8 * k, 1.3); ell(x, F + 16, 32, 5); fill('rgba(3,5,12,0.6)'); if (n === 1) flat(x, y, 74, 52, 1); else if (n === 0) hoard(x, y, 26, 1); else { sack(x, y, 28); jar(x + 22, y, 24); jar(x - 20, y, 20); } } soul(236, 234, 8.5, RED, now); for (const e of [-1, 0, 1]) beam(236, 228, 236 + e * 32, 212 - (e ? 0 : 6), k, RED, 0.7, 1.4);
      heap(46, 214, 34, 15); soul(46, 206, 6, GOLD, now); dashes([[66, 222], [150, 232]], k, PALE, 0.4);
    },
    lamps({ s, now }) {
      const F = 206, w = ramp(s, 1.2, 2.6) * (1 - ramp(s, 5, 6.6)); room(F, now); for (const [n, x] of [58, 114, 170, 226, 282, 338].entries()) { box(x - 23, 178, 46, 7, '#5a4434', CLAYLINE, 1, 1.1); box(x - 17, 185, 6, 34, '#4a382e', CLAYLINE, 0.8, 0.9); box(x + 11, 185, 6, 34, '#4a382e', CLAYLINE, 0.8, 0.9); const out = n === 4 ? ramp(s, 3, 4) : 0; oil(x - 4, 178, 1.65, (1 - out) * (1 - 0.35 * w * Math.abs(Math.sin(now * 6 + n))), now); if (out) { const P = []; for (let u = 0; u < 1; u += 0.1) P.push([x + 19 + Math.sin(u * 6 + now) * 4, 160 - u * 34]); path(P); ink(ASH, 0.7 * out, 1.4); } }
      wind(now, w, 90, 168); for (const x of [-60, -170, -280, -390, 450, 560, 670, 780]) { box(x - 23, 178, 46, 41, '#4a382e', CLAYLINE, 0.8, 1); oil(x - 4, 178, 1.6, 1, now); } for (const [n, x] of [86, 198, 310].entries()) soul(x, 236 + (n % 2) * 8, 6.4, RED, now);
    },
    chaff({ s, now }) {
      const F = 184, k = ramp(s, 0.6, 2.6); wild(F, { clear: 0.8 }); ell(140, 222, 104, 25); fill('#3a3140'); ink(CLAYLINE, 0.85, 1.4); g.beginPath(); g.moveTo(82, 226); g.quadraticCurveTo(128, 176, 178, 226); g.closePath(); fill('#a8823c'); ink(GOLD, 1, 1.4); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 60], x = 90 + a * 80, y = 224 - b * 24 * Math.sin(a * 3.1); seg(x, y, x + (c - 0.5) * 10, y - 3, '255,226,158', 0.8, 1); }
      wind(now, k, 60, 200, 20); for (let n = 0; n < 130; n++) { const [a, b, c] = RND[n + 200], u = mod(now * (0.2 + b * 0.12) + a, 1), x = 140 + u * 420, y = 206 - Math.sin(u * 1.9) * (60 + b * 90) + Math.sin(now * 2 + n) * 5; seg(x, y, x + 7 * Math.cos(n + now), y + 4 * Math.sin(n + now * 1.4), c > 0.4 ? GOLD : '236,220,170', 0.9 * k * Math.sin(Math.PI * cl(u * 1.05)), 1.4); }
      // 恶人的家在风里好好的
      flat(306, F + 34, 88, 70, 1); soul(296, 238, 8.5, RED, now); soul(330, 242, 4.6, RED, now);
    },
    guilt({ s, now }) {
      const F = 200, a = ramp(s, 0.4, 2.2), b = ramp(s, 3, 5), w = ramp(s, 5, 7.4); wild(F); soul(126, 214, 10, RED, now); for (const [n, [x, y]] of [[268, 212], [300, 226], [330, 212]].entries()) soul(x, y, 5, '240,150,130', now, { a: lerp(1, 0.85, a) });
      // 一袋罪孽，先滑到儿女那边，又推回他本人身上
      const u = a * (1 - b), x = lerp(142, 292, u), y = 236 - Math.sin(Math.PI * u) * 46; dashes(bez(150, 210, 214, 140, 290, 200, 20), a, ASH, 0.6); sack(lerp(x, 78, b), lerp(y, 240, b), 56, '#3c3544'); above(0.95 * b, 126, 214);
      if (w > 0.01) { const cx = 148, cy = 124; bowl(cx, cy + 14, 24, 0, '#000', -0.35); for (let n = 0; n < 12; n++) { const q = mod(now * 0.8 + n / 12, 1); seg(cx - 22 + (n % 3) * 2 - q * 2, cy + 4 + q * 80, cx - 22 + (n % 3) * 2 - q * 2, cy + 14 + q * 80, RED, 0.9 * w, 2.2); } glow(126, 212, 70, 40, RED, 0.7 * w); }
    },
    months({ s, now }) {
      const F = 196, k = ramp(s, 0.4, 4.6) * 12, end = ramp(s, 4.6, 6.2); wild(F); flat(306, F + 5, 96, 72, lerp(1, 0.8, end)); for (const [x, y] of [[284, 214], [316, 222], [342, 212]]) soul(x, y, 5, '240,150,130', now); for (const x of [-120, -290, 500, 680]) flat(x, F + 5, 90, 60, 0.7);
      for (let n = 0; n < 12; n++) { const x = 40 + n * 19.5, y = 240 + Math.sin(n * 1.3) * 4, on = 1 - cl(k - n); path([[x - 7, y + 3], [x - 5, y - 4], [x + 1, y - 6], [x + 7, y - 1], [x + 5, y + 4]]); g.closePath(); fill(on > 0.5 ? '#d9c08a' : '#1f2942'); ink(on > 0.5 ? '255,236,190' : PALE, on > 0.5 ? 1 : 0.5, 1.1); if (on > 0.1) glow(x, y, 15, 12, GOLD, 0.6 * on); }
      const x = lerp(36, 254, cl(k / 12)); soul(x, 222, 9, RED, now, { a: 1 - end }); ring(x, 222, 9, ASH, 0.85 * end, 1.5);
    },
    heights({ s, now }) {
      const F = 214, k = ramp(s, 1, 4.4); wild(F); above(k, 200, 214);
      // 高台、高塔、山顶上的人，都在同一道光底下
      const T = [[86, 92, 34], [148, 124, 26], [206, 58, 40], [272, 108, 28], [328, 78, 32]]; for (const [n, [x, y, w]] of T.entries()) { for (let m = 0; m < 4; m++) { const h = (F + 4 - y) / 4, W = w * (0.62 + m * 0.2); box(x - W, y + m * h, W * 2, h, '#2b2f4a', PALE, 0.85, 1.1); for (let q = 7; q < h; q += 7) seg(x - W + 2, y + m * h + q, x + W - 2, y + m * h + q, CLAYLINE, 0.2, 0.6); } glow(x, y - 6, 34, 26, HOLY, 0.8 * k); soul(x, y - 9, 6.4, n === 2 ? RED : LAMP, now); }
      for (const [x, y, w] of [[-60, 120, 34], [-190, 90, 40], [-330, 130, 34], [460, 110, 36], [590, 84, 42], [730, 126, 36]]) for (let m = 0; m < 4; m++) { const h = (F + 4 - y) / 4, W = w * (0.62 + m * 0.2); box(x - W, y + m * h, W * 2, h, '#232842', PALE, 0.5, 1); }
    },
    two({ now, p }) {
      const F = lerp(196, 138, p.down); K.sky(0.9); K.hills(F, L, R, 0.8); if (p.down > 0.01) { g.fillStyle = '#17131f'; g.fillRect(L, F, R - L, 600); seg(L, F, R, F, CLAYLINE, 0.9, 1.3); for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n + 100]; ell(L + a * (R - L), F + 8 + b * 110, 1 + c * 1.8, 0.8 + c); fill(`rgba(${CLAYLINE},${0.32 * p.down})`); } } else K.path([[L, F], [R, F]]);
      if (p.down < 0.99) dim(1 - p.down, () => { g.fillStyle = '#111a33'; g.fillRect(L, F, R - L, 600); seg(L, F, R, F, PALE, 0.7, 1.2); });
      const b = p.b, d = p.down; // 左边的人样样都有，右边的人只有一只空碗、一顶破帐篷
      dim(p.a, () => { flat(66, F + 3, 92, 74, 1 - 0.7 * d); for (const [n, x] of [128, 152, 176].entries()) pail(x, F + 5 + (n % 2) * 5 * (1 - d), 11 + (n === 1 ? 2 : 0), 1); });
      dim(b, () => { path([[246, F + 3], [262, F - 32], [292, F - 44], [318, F - 26], [338, F + 3]]); g.closePath(); fill('#262c42'); ink(PALE, 0.8, 1.2); path([[284, F - 20], [296, F - 30], [300, F - 12], [290, F - 8]]); g.closePath(); fill(DARK); ink(PALE, 0.7, 0.9); path([[312, F - 14], [320, F - 18], [322, F - 4]]); g.closePath(); fill(DARK); ink(PALE, 0.7, 0.9); bowl(232, F + 6, 11, 0, '#000', 0.25); });
      const y = lerp(222, 206, d); soul(124, y, lerp(10, 8, d), LAMP, now, { a: p.a * (1 - d) }); glow(124, y, 60, 44, GOLD, 0.45 * p.a * (1 - d)); soul(282, y, 6, LAMP, now, { a: b * 0.75 * (1 - d) }); if (d > 0.01) for (const [x, r, y] of [[124, 9, 216], [282, 7, 198]]) { ring(x, y, r, LAMP, 0.85 * d, 1.5); for (let n = 0; n < 11; n++) { const [a, q] = RND[n + 44 + x], X = x + (a - 0.5) * 120, Y = y - 24 + q * 46; if (Math.hypot(X - x, Y - y) < r + 5) continue; const w = Math.sin(now * 2 + n) * 1.6; g.beginPath(); g.moveTo(X - 6, Y); g.quadraticCurveTo(X - 3, Y - 4 - w, X, Y); g.quadraticCurveTo(X + 3, Y + 4 + w, X + 6, Y); ink('214,170,150', 0.9 * d, 1.9); } }
    },
    where({ s, now }) {
      const F = 196, k = ramp(s, 0.5, 4); wild(F); FRIENDS.forEach((c, n) => { const x = 58 + n * 22, y = 222 + (n % 2) * 12; soul(x, y, 6, c, now); const P = bez(x + 8, y - 6, 130 + n * 10, 150 + n * 14, 204 + n * 20, 196, 24); dashes(P, k, c, 0.75, 1.5); });
      // 他们指着的地方：只剩一圈墙脚和倒了的帐篷杆
      dim(k, () => { for (const [x, w, h] of [[196, 30, 20], [232, 20, 10], [262, 26, 27], [296, 40, 14]]) wall(x, F + 16, w, h, 1, 13, 7); for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 9]; at(200 + a * 140, F + 22 + b * 22, c * 3, () => box(-6, -3, 12, 6, BRICK, CLAYLINE, 0.7, 0.8)); } seg(212, F + 46, 262, F + 34, CLAYLINE, 0.9, 2.4); seg(236, F + 50, 252, F + 22, CLAYLINE, 0.9, 2.2); }); g.save(); g.setLineDash([4, 6]); path([[190, F + 12], [190, 112], [342, 112], [342, F + 12]]); ink(RED, 0.65 * k, 1.4); path([[244, F + 12], [244, 148], [276, 148], [276, F + 12]]); ink(RED, 0.5 * k, 1.2); g.restore(); heap(20, 208, 30, 14); soul(18, 200, 5.6, GOLD, now, { a: 0.9 });
    },
    road({ s, now }) {
      const F = 150, k = ramp(s, 0.2, 6); wild(F, { n: 50 }); 
      // 远处风暴落在别家头上；恶人的家在晴天底下；过路的人从头到尾看见了
      glow(76, 70, 130, 60, '4,6,14', 0.9); for (let n = 0; n < 5; n++) { const x = 20 + n * 28, y = 66 + (n % 2) * 9; ell(x, y, 30, 15); fill('#0e1730'); g.beginPath(); g.ellipse(x, y, 30, 15, 0, 0.1, 3); ink(PALE, 0.7, 1.1); } for (let n = 0; n < 34; n++) { const [a, b] = RND[n + 70], u = mod(now * 0.9 + b, 1); seg(4 + a * 142, 80 + u * 72, 0 + a * 142, 90 + u * 72, LAMP, 0.6, 1.1); } for (const [x, w, h, r] of [[44, 44, 32, -0.12], [104, 40, 28, 0.14]]) at(x, F + 5, r, () => flat(0, 0, w, h, 0));
      flat(302, F + 6, 96, 74, 1); soul(272, F + 12, 7.5, RED, now); jar(362, F + 9, 22);
      g.fillStyle = '#2b3558'; g.fillRect(L, 196, R - L, 46); seg(L, 196, R, 196, PALE, 0.6, 1.2); seg(L, 242, R, 242, PALE, 0.6, 1.2); for (let n = 0; n < 50; n++) { const [a, b] = RND[n + 270]; ell(L + a * (R - L), 200 + b * 38, 2, 0.9); fill(`rgba(${PALE},0.3)`); } const X = lerp(-20, 168, k); for (let n = 0; n < 3; n++) { ass(X - n * 92, 230 - (n % 2) * 5, 1.15, now); soul(X + 48 - n * 92, 222 + (n % 2) * 5, 6, LAMP, now); } for (const [x, y] of [[88, 152], [292, 122]]) dashes([[X + 48, 214], [x, y]], ramp(s, 4.6, 7), LAMP, 0.7, 1.4);
    },
    face({ s, now }) {
      const F = 186, k = ramp(s, 0.6, 5); wild(F); g.fillStyle = '#2b3558'; g.fillRect(L, 204, R - L, 26); seg(L, 204, R, 204, PALE, 0.6, 1.1); seg(L, 230, R, 230, PALE, 0.6, 1.1); const X = lerp(90, 250, k); glow(X, 214, 90, 60, RED, 0.5); steps([[70, 212], [X, 212]], 1, 14); for (let m = 1; m < 12; m++) if (m * 15 < X - 60) { ell(70 + m * 15, 218 + (m % 2) * 4, 2.6, 1.3); fill(`rgba(${RED},0.8)`); }
      // 路两旁的人都往后退，没有一个出声
      for (let n = 0; n < 14; n++) { const up = n % 2, x = 40 + n * 25, near = Math.exp(-(((x - X) / 50) ** 2)), y = up ? 196 - near * 9 : 240 + near * 14; soul(x, y, 5.2, LAMP, now, { a: 0.9 - near * 0.55 }); } for (const x of [-60, -140, -230, -330, 440, 520, 610, 700]) soul(x, x % 20 ? 196 : 242, 5, LAMP, now, { a: 0.7 }); soul(X, 212, 11, RED, now); flat(330, F + 2, 66, 50, 0.6); flat(64, F + 2, 60, 46, 0.6);
    },
    tomb({ s, now }) {
      const F = 206, k = ramp(s, 0.3, 4), g1 = ramp(s, 4.2, 6.4); wild(F); path([[176, F + 6], [184, 120], [220, 84], [286, 70], [352, 88], [460, 66], [600, 100], [R, 80], [R, F + 6]]); g.closePath(); fill('#39415e'); ink(PALE, 0.95, 1.7); for (const P of [[[220, 84], [232, 122], [214, 160], [222, F + 4]], [[352, 88], [344, 130], [362, 170], [354, F + 4]], [[286, 70], [292, 92], [340, 96]], [[460, 66], [470, 130], [456, F + 4]]]) { path(P); ink(PALE, 0.4, 1); }
      // 凿在石壁里的墓：方门，门口两盏灯，守的人站着
      box(252, F - 78, 76, 84, '#454f70', PALE, 0.95, 1.6); box(264, F - 66, 52, 72, '#05070f', CLAYLINE, 0.9, 1.4); for (const [x, y] of [[244, F + 12], [340, F + 14]]) { box(x - 9, y - 22, 18, 22, '#454f70', PALE, 0.9, 1.1); oil(x - 2, y - 22, 1.15, g1, now); } soul(232, 232, 6.2, LAMP, now, { a: g1 }); soul(354, 238, 6.2, LAMP, now, { a: g1 });
      const x = lerp(60, 290, k), y = lerp(214, 184, ramp(s, 2.4, 4)); for (const [dx, dy] of [[-22, 12], [-6, 17], [12, 15], [24, 9]]) { const q = ramp(s, 3.6, 5.4); soul(x + dx - q * 110, 214 + dy, 5, LAMP, now, { a: 0.95 }); } ring(x, y, 9, RED, 0.95, 1.8); glow(x, y, 34, 26, RED, 0.5);
    },
    valley({ s, now }) {
      const k = ramp(s, 0.4, 5); K.sky(0.95); K.hills(140, L, R, 1); path([[L, 60], [-160, 78], [-20, 96], [90, 130], [160, 160], [240, 160], [312, 128], [420, 92], [560, 74], [R, 56], [R, 700], [L, 700]]); g.closePath(); fill('#141d38'); path([[L, 60], [-160, 78], [-20, 96], [90, 130], [160, 160], [240, 160], [312, 128], [420, 92], [560, 74], [R, 56]]); ink(PALE, 0.9, 1.4); for (let n = 1; n < 7; n++) { path([[L, 60 + n * 24], [-20, 96 + n * 20], [90, 130 + n * 16], [160, 162 + n * 9], [240, 162 + n * 9], [312, 128 + n * 16], [420, 92 + n * 20], [R, 56 + n * 24]]); ink(PALE, 0.14, 0.8); }
      const P = [...bez(-60, 268, 40, 236, 128, 248, 24), ...bez(132, 248, 250, 262, 262, 218, 24), ...bez(262, 215, 262, 188, 206, 188, 20), ...bez(203, 188, 160, 186, 200, 162, 16)]; path(P); ink('74,62,60', 0.95, 17); path(P); ink(CLAYLINE, 0.25, 19);
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 128], u = 0.36 + a * 0.4, [x, y] = along(P, u), X = x + (b - 0.5) * 70, Y = y + 13 + c * 13; path([[X - 5, Y + 2], [X - 3, Y - 3], [X + 3, Y - 3.4], [X + 5.5, Y + 2]]); g.closePath(); fill('#5f4636'); ink(CLAYLINE, 0.35 + 0.5 * k, 1); } glow(...along(P, 0.52), 90, 34, GOLD, 0.5 * k);
      for (let n = 0; n < 64; n++) { const u = n / 64 + mod(now * 0.004, 1 / 64), [x, y] = along(P, u); if (Math.abs(u - 0.52) < 0.03) continue; const z = lerp(4.6, 1.7, u); light(x + Math.sin(n * 5) * 5 * (1.2 - u), y + Math.cos(n * 3) * 4 * (1.2 - u), z, LAMP, cl(k * 3 - Math.abs(u - 0.52) * 3.4) * 0.95); } const [x, y] = along(P, 0.52); ring(x, y - 2, 8.5, RED, 1, 2); glow(x, y - 2, 30, 24, RED, 0.55);
    },
    breath({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 3), end = ramp(s, 3.6, 6.2); wild(F); heap(300, 200, 66, 24); soul(300, 190, 7.5, GOLD, now, { a: lerp(1, 0.75, end) });
      // 三口气吹过去，没到他跟前就散了，掉下来的只有灰
      FRIENDS.forEach((c, n) => { const x = 54 + n * 24, y = 216 + (n % 2) * 10; soul(x, y, 6.4, c, now); const Y = 146 + n * 17, P = []; for (let u = 0; u <= 1.001; u += 0.04) P.push([lerp(x + 8, 250, u), lerp(y - 8, Y, Math.min(1, u * 1.8)) + Math.sin(u * 14 - now * 1.6 + n) * (2 + u * 6)]); for (let m = 0; m < 24; m++) if (m / 24 < k) { path([P[m], P[m + 1]]); ink(c, (1 - m / 25) * lerp(0.95, 0.42, end), 2.4 - m * 0.05); } });
      for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 350], u = cl(end * 1.5 - b * 0.5), x = 150 + a * 104; ell(x, lerp(150 + b * 40, F + 8 + c * 24, u * u), 1.6, 1.1); fill(`rgba(${ASH},${0.85 * cl(end * 4)})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
