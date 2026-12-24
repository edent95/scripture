// 《歌罗西书》第 2 章的画面：没见过面的牵挂；扎根与建造；欠据涂掉、钉在十字架上（全章的中心）；影子和实体；「不可拿，不可尝，不可摸」。
// 光色照第 1 章：保罗 橙，众人 蓝白，基督与上帝给的 金光，骗人的、敌对的 红。割礼只画没有用上的石刀和落下来的硬壳，不画身体。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { cursive } from './1corinthians-1.js';
import { CLAY, FAIR, IRON, LEAF, PAUL, RED, scatter } from './philippians-1.js';
import { BRIGHT, colProps } from './colossians-1.js';

export const BEATS = [
  { at: '是怎样竭力奋斗', set: 'strive', dur: 7.5, p: {} },
  { at: '在爱里连结在一起', set: 'loom', dur: 8, p: {} },
  { at: '一切智慧和知识的宝藏', set: 'treasure', dur: 8, p: {} },
  { at: '用听上去有理的话', set: 'sweet', dur: 8, p: {} },
  { at: '看见你们有秩序', set: 'order', dur: 8, p: {} },
  { at: '就要在他里面生活', set: 'walk', dur: 7.5, p: {} },
  { at: '在他里面扎了根', set: 'root', dur: 8, p: {} },
  { at: '又被建造起来', set: 'build', dur: 8, p: {} },
  { at: '空洞的骗人话把你们掳走', set: 'captive', dur: 8, p: {} },
  { at: '都有形有体地住在', set: 'dwell', dur: 8, p: {} },
  { at: '你们也在他里面得了丰满', set: 'heads', dur: 8, p: {} },
  { at: '不是人手行的割礼', set: 'husk', dur: 8, p: {} },
  { at: '中和他一同埋葬', set: 'pool', dur: 8, p: {} },
  { at: '使你们和基督一同活过来', set: 'alive', dur: 8, p: {} },
  { at: '涂掉了那张用条文写成', set: 'wipe', dur: 8, p: {} },
  { at: '把它拿走，钉在十字架', set: 'nail', dur: 8, p: {} },
  { at: '走在凯旋的行列里', set: 'triumph', dur: 8, p: {} },
  { at: '这些事上评判你们', set: 'judge', dur: 8, p: {} },
  { at: '是将来之事的影子', set: 'shadow', dur: 8, p: {} },
  { at: '无缘无故地自高自大', set: 'puffed', dur: 8, p: {} },
  { at: '全身是从这头得到供应', set: 'pipes', dur: 8, p: {} },
  { at: '为什么还像活在世界里一样', set: 'pen', dur: 8, p: {} },
  { at: '不可拿，不可尝，不可摸', set: 'donts', dur: 8, p: {} },
  { at: '一经使用就都没有了', set: 'used', dur: 8, p: {} },
  { at: '确实有智慧的名声', set: 'fast', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const LOST = scatter(26, 20, 380, 120, 246, 59, 40);

const sets = (K0) => {
  const K = colProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, wheat, haze, ground, scene, fade, poly, box, bowl, cup, loaf, lamp, table, people, glory, rays, chain, wallRing, cell, papyrus, inkpot, road, flow, tileHouse, arch, room, openJar, rock, house, me, far, step, wall, town, prison, tree, gust, folded, letter } = K;
  const lit = (x, y, r, k, c = LAMP) => { light(x, y, r, c, 1 - k); light(x, y, r * 1.08, BRIGHT, k); };
  const cord = (a, b, c, d, sag, col = CLAY, w = 2.4) => { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, (b + d) / 2 + sag, c, d); ink(col, 1, w); };
  return {
    strive({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 5); scene(H, 1, 0.9); prison(18, H, 116, 128, now); haze(76, 158, 100 + 14 * Math.sin(now * 3), 0.7, PAUL); town(236, 176, 0.62, 0.15 + 0.85 * ramp(s, 3, 5)); town(344, 222, 0.62, 0.15 + 0.85 * ramp(s, 4, 6));
      [[236, 158, 70], [344, 204, 46], [250, 150, 92]].forEach(([x, y, h], n) => { const f = (t) => [lerp(84, x, t), lerp(152, y, t) - Math.sin(Math.PI * t) * h], P = []; for (let m = 0; m <= 30 * k; m++) P.push(f(m / 30)); if (P.length > 1) { path(P); ink(PAUL, 0.28, 7); path(P); ink('255,200,150', 0.9, 1.7); } flow(f, now, { k, n: 9, sp: 0.3, ph: n * 0.1, r: 2.3, c: '255,214,170' }); }); far(now);
    },
    loom({ s, now }) {
      // 立着的织布机：每个人带来一根线，横线一道道把它们织在一起
      const H = 244, k = cl((s - 0.8) / 6.6); scene(H, 0.8, 0.4); haze(200, 120, 170, 0.6 * k); for (const x of [84, 316]) box(x - 5, 26, 10, H - 24, '#5a4030', CLAY, 1, 1.4); box(70, 30, 260, 10, '#6b4a30', CLAY, 1, 1.5); const N = 19, y0 = 42, y1 = 212, C = [LAMP, '250,176,196', '178,230,170', '250,206,140', '192,176,250'];
      for (let n = 0; n < N; n++) { const x = 104 + n * (192 / (N - 1)), q = ramp(s, 0, 0.9); seg(x, y0, x, lerp(y0, y1, q), C[n % 5], 0.95, 1.7); if (q > 0.9) { ell(x, y1 + 7, 4.4, 7); fill('#6b4a34'); ink(CLAY, 1, 1); } } const rows = 24, d = k * rows; for (let r = 0; r < d; r++) { const q = cl(d - r), y = y0 + 4 + r * 5, a = r % 2 ? 104 + 192 * (1 - q) : 104, b = r % 2 ? 296 : 104 + 192 * q; box(a, y - 2.6, Math.max(0.1, b - a), 5.2, r % 4 < 2 ? '#c79a48' : '#a8763c'); g.beginPath(); for (let n = 0; n < N; n++) { const x = 104 + n * (192 / (N - 1)); if ((n + r) % 2 && x > a && x < b) { g.moveTo(x, y - 2.6); g.lineTo(x, y + 2.6); } } ink(BRIGHT, 0.9, 2.2); if (q < 1) { const x = r % 2 ? a : b; haze(x, y, 26, 0.9); light(x, y, 4, GOLD, 1); } }
      [[40, 214], [22, 238], [54, 252], [360, 214], [378, 238], [346, 252]].forEach(([x, y], n) => lit(x, y, 7, ramp(s, 1.4 + n * 0.8, 3 + n * 0.8))); far(now);
    },
    treasure({ s, now }) {
      const H = 104, d = ramp(s, 0.4, 3.8), o = ramp(s, 3.8, 6.2); sky(1); hills(H, L, R, 0.9); g.fillStyle = '#17203a'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.9, 1.4); g.beginPath(); for (let n = 0; n < 70; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = H + 12 + ((n * 53) % 150); if (Math.abs(x - 200) < 66) continue; g.moveTo(x, y); g.lineTo(x + 9, y + 2); } ink(PALE, 0.35, 1.1); for (const x of [52, 82, 330, 362, -60, 460]) wheat(x, H, 28, now, 0.9, LEAF);
      haze(200, 206, 60 + 150 * o, 0.35 + 0.65 * o); const B = lerp(H, 248, d), W = lerp(30, 104, d); poly([[200 - W - 18, H], [200 - W, lerp(H, 180, d)], [200 - W + 12, B], [200 + W - 12, B], [200 + W, lerp(H, 180, d)], [200 + W + 18, H]], '#080d1c', PALE, 0.8, 1.3); g.save(); g.beginPath(); g.rect(200 - W - 18, H - 60, W * 2 + 36, B - H + 61); g.clip(); openJar(200, 247, 96, 0.94, now, 1); for (const [x, y, z] of [[258, 238, 1], [262, 226, 1]]) { haze(x, y, 34, 0.6 * o); K.letter(x, y, 36, 0, z); } g.restore(); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (30 + (n % 5) * 5), y = 244 - Math.floor(n / 5) * 5, t = ease(cl(o * 1.8 - n * 0.05)); if (t <= 0) continue; const X = lerp(200, x, t), Y = lerp(150, y, t) - Math.sin(Math.PI * t) * 30; ell(X, Y, 6, 3); fill('#d9a045'); ink(BRIGHT, 1, 1.1); } const lx = lerp(90, 118, ramp(s, 0, 1)) + 24 * o, ly = lerp(H - 10, 228, d * d); light(lx, ly, 8, LAMP, 1 - o); light(lx, ly, 8.4, BRIGHT, o);
    },
    sweet({ s, now }) {
      // 大路直通亮着的城门；红的人在岔路口说好听的话，岔路的尽头是断崖
      const H = 170, k = ramp(s, 0.4, 4), b = ramp(s, 4.6, 7); sky(1); hills(H, L, R, 0.8); ground(H, 0.4); haze(330, 140, 110, 0.8); arch(332, 190, 74, 96, { inside: 'rgba(255,214,140,0.8)' }); const A = (t) => [lerp(L, 330, t), lerp(262, 192, ease(cl(t * 1.3 - 0.3)))], B = (t) => [lerp(168, 330, t), lerp(244, 262, t) + Math.sin(t * 3) * 6]; road(B, () => 8, { n: 10 }); road(A, (t) => lerp(14, 8, t), { n: 32 });
      poly([[326, 246], [342, 252], [336, 264], [350, 274], [340, 300], [R, 300], [R, 244]], '#02040a', PALE, 0.9, 1.4); const X = 206, Y = 232; haze(X, Y, 44, 0.6, RED); light(X, Y, 8, RED, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; g.beginPath(); for (let m = 0; m <= 10; m++) g.lineTo(X - 14 - m * 6 - t * 26, Y - 16 - t * 16 + Math.sin(m * 1.1 + now * 3) * 4); ink('250,176,160', 0.9 * Math.sin(Math.PI * t), 1.8); }
      [0, 1, 2, 3].forEach((n) => { const t = lerp(0.6 + n * 0.04, 0.78 + n * 0.02, k), P = A(t * 0.92), Q = B(0.3 + n * 0.14), G = A(0.9 + n * 0.028), w = ramp(k, 0.55, 1), x = lerp(lerp(P[0], Q[0], w), G[0], b), y = lerp(lerp(P[1], Q[1], w), G[1], b) - 6 - step(now + n, k < 1 || (b > 0 && b < 1)); lit(x, y, 6.8, b); }); far(now, 0.4);
    },
    order({ s, now }) {
      const H = 238, k = ramp(s, 0.6, 4), q = ramp(s, 3, 5.6); scene(H, 0.9, 0.5); room(214, H, 312, 160, { now }); prison(-20, H, 60, 74, now); tileHouse(490, H, 90, 66, 0.4); [[96, 180], [150, 226], [132, 160], [214, 176], [196, 228], [262, 210], [300, 164], [338, 226], [318, 196], [250, 152]].forEach(([x, y], n) => { const X = 132 + (n % 5) * 42, Y = 192 + Math.floor(n / 5) * 28; lit(lerp(x, X, k), lerp(y, Y, k), 7, q); if (k > 0.95) { ell(X, Y + 13, 9, 2.6); fill(`rgba(255,226,158,${0.4 * q})`); } }); // 他人在石屋里，心却坐到了他们中间：只有一圈暖光
      flow((t) => [lerp(12, 88, t), lerp(192, 204, t) - Math.sin(Math.PI * t) * 34], now, { k: ramp(s, 1, 2.6), n: 6, sp: 0.4, c: '255,200,150', r: 2.2 }); haze(88, 206, 44, 0.8 * q, PAUL); ring(88, 206, 9, PAUL, q, 1.8);
    },
    walk({ s, now }) {
      const k = ramp(s, 0, 7), H = 150; sky(1 - 0.5 * k); dawn(0.65 * k); hills(H, L, R, 0.9); ground(H, 0.5); haze(262, 138, 170, 0.95); rays(262, 134, 18, 36, now, 0.8); glory(262, 134, 13, now); const f = (t) => [lerp(90, 262, t) + Math.sin(t * 5.4) * 38 * (1 - t), lerp(292, 152, t)]; road(f, (t) => lerp(40, 4, t), { n: 20 }); { const P = []; for (let n = 0; n <= 24; n++) P.push(f(n / 24)); path(P); ink(GOLD, 0.3, 24); path(P); ink(BRIGHT, 0.4, 7); }
      for (const [x, y, h] of [[30, 222, 74], [326, 210, 66], [374, 238, 84], [-60, 230, 80], [470, 230, 80]]) tree(x, y, h, 1, 0, now); for (let n = 0; n < 6; n++) { const t = cl(lerp(0.02, 0.6, k) + n * 0.055), [x, y] = f(t); lit(x + (n % 2 ? 10 : -10) * (1 - t), y - 8 - step(now + n, k < 1), lerp(8.4, 4, t), k); }
    },
    root({ s, now }) {
      const H = 118, k = cl((s - 0.4) / 6.6); sky(1); hills(H, L, R, 0.8); g.fillStyle = '#141c36'; g.fillRect(L, H, R - L, 500); { const q = g.createLinearGradient(0, 170, 0, 280); q.addColorStop(0, 'rgba(231,191,106,0)'); q.addColorStop(1, `rgba(231,191,106,${0.3 + 0.35 * k})`); g.fillStyle = q; g.fillRect(L, 170, R - L, 300); } seg(L, H, R, H, PALE, 0.9, 1.4); tree(200, H, 122, lerp(0.62, 1, k), 0, now); for (const x of [40, 74, 322, 356, -60, 450]) wheat(x, H, 22, now, 0.9, LEAF);
      const grow = (x0, y0, x1, y1, b, a0, a1, w) => { const q = ramp(k, a0, a1); if (q <= 0) return; const P = [], cx = (x0 + x1) / 2 + b, cy = lerp(y0, y1, 0.35); for (let m = 0; m <= 16; m++) { const t = (m / 16) * q; P.push([(1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1 + Math.sin(t * 12 + x1) * 2.4, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1]); } path(P); ink(CLAY, 1, w + 2); path(P); ink(k > 0.75 ? '214,166,78' : '96,70,52', 1, w); if (q < 1) { const e = P.at(-1); haze(...e, 18, 0.8); } };
      for (const e of [-1, 1]) { grow(200 + e * 6, H, 200 + e * 60, 214, e * 24, 0, 0.5, 5); grow(200 + e * 10, H, 200 + e * 126, 176, e * 34, 0.08, 0.6, 4); grow(200 + e * 40, 172, 200 + e * 24, 246, e * 8, 0.35, 0.85, 2.8); grow(200 + e * 56, 206, 200 + e * 96, 252, e * 14, 0.45, 0.95, 2.4); grow(200 + e * 84, 154, 200 + e * 156, 220, e * 18, 0.45, 1, 2.4); grow(200 + e * 100, 163, 200 + e * 178, 160, e * 6, 0.5, 0.95, 2); } grow(200, H, 200, 254, 10, 0, 0.8, 6);
    },
    build({ s, now }) {
      const H = 236, k = cl((s - 0.2) / 6), q = ramp(s, 5.6, 7.4); sky(1); hills(H - 4, L, R, 0.8); ground(H - 2); haze(200, 160, 180, 0.25 + 0.6 * q); // 房子一层一层砌高，每个人都搬一块
      const U = 28, V = 18, cols = 7, rows = 7, X0 = 200 - (cols * U) / 2, d = k * rows * cols; for (let r = 0; r < rows; r++) for (let c = 0; c < cols + (r % 2); c++) { const n = r * cols + Math.min(c, cols - 1), t = ease(cl((d - n) / 2)); if (t <= 0) continue; const x = Math.max(X0, X0 + (c - (r % 2) / 2) * U), wide = Math.min(X0 + cols * U, X0 + (c + 1 - (r % 2) / 2) * U) - x, y = H - (r + 1) * V, sx = c < 3 ? 30 : 350; box(lerp(sx, x, t), lerp(226, y, t) - Math.sin(Math.PI * t) * 30, wide, V, t < 1 ? '#7a6238' : '#4e3f34', t < 1 ? BRIGHT : CLAY, 0.95, 1.2); } if (k > 0.55) { box(X0 + 3 * U, H - 4 * V, U, 4 * V, '#0a1020', CLAY, 1, 1.2); g.fillStyle = `rgba(255,214,140,${0.85 * q})`; g.fillRect(X0 + 3 * U + 1, H - 4 * V, U - 2, 4 * V); box(X0 + 3 * U - 4, H - 4 * V - 7, U + 8, 8, '#5a4030', CLAY, 1, 1.2); }
      [[24, 226], [50, 242], [78, 228], [322, 228], [350, 242], [376, 226]].forEach(([x, y], n) => { lit(x, y - Math.abs(Math.sin(now * 3 + n)) * 3 * (k < 1 ? 1 : 0), 7, q); flow((t) => [x + Math.sin(t * 7) * 6, lerp(y - 10, -40, t)], now, { n: 6, k: q, sp: 0.22, ph: n * 0.17 }); }); far(now);
    },
    captive({ s, now }) {
      const H = 220, k = ramp(s, 0.2, 7.2); sky(0.6); hills(H - 6, L, R, 0.6); ground(H - 6); tileHouse(66, H - 2, 104, 76, 1); haze(66, 196, 90, 0.6); { const q = g.createLinearGradient(230, 0, 400, 0); q.addColorStop(0, 'rgba(3,4,10,0)'); q.addColorStop(1, 'rgba(3,4,10,0.85)'); g.fillStyle = q; g.fillRect(230, -400, 700, 1100); } const x0 = lerp(192, 344, k), P = [0, 1, 2, 3, 4].map((n) => [x0 - 38 - n * 32, 236 + (n % 2) * 9]); cord(x0, 234, ...P[0], 7); P.forEach(([x, y], n) => { if (n) cord(...P[n - 1], x, y, 9); }); P.forEach(([x, y], n) => { light(x, y - step(now + n, k < 1) * 0.5, 7, LAMP, 1); }); haze(x0, 230, 60, 0.7, RED); light(x0, 232, 9.5, RED, 1);
      far(now, 0.4);
    },
    dwell({ s, now }) {
      const H = 234, k = ramp(s, 0.6, 5.4); scene(H, 1, 0.6); haze(200, lerp(20, 186, k), lerp(260, 130, k), 0.95); for (let n = 0; n < 60; n++) { const a = n * 2.39996, r = 24 + Math.sqrt(n) * 26, x0 = 200 + Math.cos(a) * r * 1.3, y0 = 24 + Math.sin(a) * r * 0.5, t = ease(cl(k * 1.6 - (n % 9) * 0.06)); if (t >= 1) continue; ell(lerp(x0, 200, t), lerp(y0, 190, t), 2.6, 2.6); fill('rgba(255,226,158,0.95)'); } for (const [x, w, h] of [[36, 72, 54], [364, 72, 54], [-50, 72, 52], [450, 72, 52]]) house(x, H, w, h, 0.15); house(200, H, 128, 96, k); if (k > 0.3) { fade((k - 0.3) * 1.4, () => { rays(200, 186, 82, 112, now, 1, GOLD, 40); }); } house(200, H, 128, 96, k); g.fillStyle = `rgba(255,226,158,${0.22 * k})`; g.fillRect(137, H - 96, 126, 95); const q = ramp(s, 5.6, 7.2); [[92, 250], [122, 244], [278, 244], [308, 250]].forEach(([x, y]) => lit(x, y, 7, q));
    },
    heads({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 2.4), b = ramp(s, 1.4, 4); scene(H, 0.9, 0.6); haze(200, 44, 170, 0.95 * k); rays(200, 46, 22, 44, now, k); glory(200, 46, 15, now, k); [62, 138, 262, 338].forEach((x) => { const y = lerp(70, 142, b); K.throne(x, y, 1, 1 - 0.3 * b); }); // 有权势的都排在他下面；底下每个空着的都被装满
      [44, 96, 148, 200, 252, 304, 356].forEach((x, n) => { const q = ramp(s, 3 + n * 0.45, 4.4 + n * 0.45); flow((t) => [lerp(200, x, t), lerp(62, 208, t)], now, { n: 6, k: q, sp: 0.32, ph: n * 0.15 }); bowl(x, 246, 21, '255,226,158', q); haze(x, 226, 34, 0.7 * q); }); far(now);
    },
    husk({ s, now }) {
      // 石刀放在一边没有用上；上面的光照下来，硬壳自己裂开掉下去
      const H = 232, k = ramp(s, 0.4, 2.6); scene(H, 0.8, 0.5); haze(200, 10, 190, 0.85 * k); box(24, 206, 78, 28, '#26335a', PALE, 1, 1.3); poly([[62, 199], [66, 191], [92, 188], [108, 196], [90, 202]], '#7f8aa8', LAMP, 1, 1.4); for (const a of [70, 79, 88]) seg(a, 190, a + 5, 200, '40,50,80', 0.9, 1); box(26, 191, 38, 9, '#5a4030', CLAY, 1, 1.3); for (const a of [54, 58, 62]) seg(a, 190, a, 201, FAIR, 0.9, 1.3); [156, 226, 296, 362].forEach((x, n) => { const y = 190, o = ramp(s, 1.4 + n * 0.9, 2.6 + n * 0.9), d = ease(cl((s - 2.2 - n * 0.9) / 1.6)); flow((t) => [lerp(200 + (x - 200) * 0.4, x, t), lerp(-20, y - 22, t)], now, { n: 6, k: o, sp: 0.35, ph: n * 0.2 }); haze(x, y, 52, 0.85 * o); light(x, y, 9.5, BRIGHT, o); for (const e of [-1, 1]) at(x + e * (6 * o + 12 * d), lerp(y, 244, d), e * d * 1.45, () => { g.beginPath(); g.moveTo(0, -23); g.quadraticCurveTo(e * 25, -16, e * 21, 4); g.quadraticCurveTo(e * 17, 21, 0, 24); g.quadraticCurveTo(e * 5, 12, e * 3, 0); g.quadraticCurveTo(e * 5, -12, 0, -23); g.closePath(); fill('#4a4038'); ink(CLAY, 1, 1.5); for (const q of [0.45, 0.75]) { g.beginPath(); g.moveTo(e * 2, -19); g.quadraticCurveTo(e * 24 * q, -8, e * 20 * q, 4); g.quadraticCurveTo(e * 16 * q, 15, e * 2, 20); ink(CLAY, 0.45, 1); } }); }); far(now);
    },
    pool({ s, now }) {
      const H = 168, t = cl((s - 0.3) / 6.8), D = ramp(t, 0, 0.45), U = ramp(t, 0.55, 1); sky(1 - 0.5 * U); dawn(0.6 * U); hills(H, L, R, 0.8); g.fillStyle = '#18233f'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.9, 1.3); poly([[70, H], [330, H], [300, 186], [300, 204], [272, 204], [272, 222], [244, 222], [244, 240], [156, 240], [156, 222], [128, 222], [128, 204], [100, 204], [100, 186], [70, 186]], '#1b3a6a', LAMP, 1, 1.6); g.save(); g.beginPath(); g.rect(70, 176, 260, 90); g.clip(); for (let r = 0; r < 5; r++) { g.beginPath(); for (let x = 74 + r * 12; x <= 326 - r * 12; x += 6) g.lineTo(x, 180 + r * 11 + Math.sin(x * 0.06 + now * 1.3 + r) * 1.8); ink(LAMP, r ? 0.35 : 0.95, r ? 1 : 1.6); } g.restore();
      const X = lerp(lerp(26, 200, D), 372, U), Y = t < 0.5 ? lerp(156, 222, D) : lerp(222, 154, U); haze(X, Y, 90, 0.45 + 0.5 * U); light(X + 13, Y - 3, 9, GOLD, 1); lit(X - 12, Y + 3, 7.4, U, t > 0.3 ? '150,176,220' : LAMP); if (U > 0) for (let n = 0; n < 8; n++) { const q = (now * 0.8 + n / 8) % 1; ell(X - 20 + n * 5, Y + 10 + q * 24, 1.5, 2.6); fill(`rgba(${LAMP},${0.9 * (1 - q)})`); } [[-20, 154], [-60, 158], [440, 156], [480, 154]].forEach(([x, y]) => light(x, y, 6, LAMP, 0.8));
    },
    alive({ s, now }) {
      const H = 104, k = cl((s - 0.4) / 6.4), x = lerp(-20, 420, k); sky(0.7); hills(H, L, R, 0.7); ground(H, 0.5); haze(x > 330 ? 330 : x, 96, 190, 0.9); const gx = lerp(-20, 330, k); LOST.forEach(([a, b]) => { const q = ramp(x, a - 4, a + 40); if (q < 1) ring(a, b, 7, '130,142,176', 0.9 * (1 - q), 1.5); haze(a, b, 34, 0.6 * q); light(a, b, 7.4, BRIGHT, q); if (q > 0 && q < 1) ring(a, b, 8 + q * 16, GOLD, 1 - q, 1.6); }); rays(gx, 80, 20, 38, now, 0.8); glory(gx, 80, 14, now); far(now, 0.2);
    },
    wipe({ s, now }) {
      // 一张写满字的欠据，湿海绵一趟一趟抹过去，字没有了
      const X = 200, Y = 126, w = 224, h = 118, k = cl((s - 0.8) / 6), rows = 4, d = k * rows, r = Math.min(rows - 1, Math.floor(d)), q = d - r; scene(236, 0.6, 0.3); haze(X, Y, 180, 0.35 + 0.55 * k); table(X, 214, 290, 34); papyrus(X, Y, w, h, { write: 1 }); g.save(); g.beginPath(); for (let n = 0; n < rows; n++) { const f = n < r ? 1 : n === r ? (k >= 1 ? 1 : q) : 0, sw = (w - 14) * f; if (f > 0) g.rect(n % 2 ? X + w / 2 - 7 - sw : X - w / 2 + 7, Y - h / 2 + 1 + n * ((h - 2) / rows), sw, (h - 2) / rows); } g.clip(); papyrus(X, Y, w, h, { write: 0 }); g.restore();
      const sx = k >= 1 ? 330 : k <= 0 ? X - w / 2 : r % 2 ? X + w / 2 - 7 - (w - 14) * q : X - w / 2 + 7 + (w - 14) * q, sy = k >= 1 ? 200 : Y - h / 2 + 15 + r * ((h - 2) / rows); haze(sx, sy, 46, 0.8); poly([[-15, 5], [-17, -4], [-9, -11], [4, -12], [15, -7], [16, 4], [7, 9], [-7, 10]].map(([a, b]) => [sx + a, sy + b]), '#a8763c', BRIGHT, 1, 1.5); for (const [a, b] of [[-9, -2], [-2, -6], [5, -1], [-4, 4], [10, -3], [8, 4]]) { ell(sx + a, sy + b, 1.7, 1.5); fill('#5a3d26'); } bowl(68, 210, 26, '110,160,220', 1); [[46, 252], [88, 258], [312, 258], [354, 252]].forEach(([x, y]) => lit(x, y, 7, ramp(s, 5.6, 7.2)));
    },
    nail({ s, now }) {
      const k = ramp(s, 0.2, 2.4), n1 = ramp(s, 2.6, 4.6), q = ramp(s, 4.8, 7); sky(0.7); hills(236, L, R, 0.7); ground(238); haze(200, 108, 230, 0.3 + 0.65 * q); box(178, -120, 44, 360, '#4a3222', CLAY, 1, 1.8); box(40, 32, 320, 40, '#4a3222', CLAY, 1, 1.8); for (const d of [-14, -5, 6, 15]) { g.beginPath(); g.moveTo(200 + d, -120); g.quadraticCurveTo(200 + d + 3, 60, 200 + d, 238); ink(CLAY, 0.4, 0.9); } g.beginPath(); for (const d of [41, 50, 63]) { g.moveTo(44, d); g.quadraticCurveTo(200, d + 4, 356, d); } ink(CLAY, 0.4, 0.9); for (const e of [-1, 1]) poly([[200 + e * 22, 240], [200 + e * 46, 246], [200 + e * 40, 226], [200 + e * 22, 220]], '#26335a', PALE, 1, 1.3);
      const y = lerp(250, 124, k); at(200, y, 0.03 * Math.sin(now * 1.2) * q, () => { box(-58, -40, 116, 82, '#5b5150', FAIR, 1, 1.6); for (let n = 1; n < 12; n++) seg(-57, -40 + n * 6.8, 57, -40 + n * 6.8, FAIR, 0.12, 0.7); for (let n = 1; n < 12; n++) seg(-58 + n * 9.6, -39, -58 + n * 9.6, 41, FAIR, 0.1, 0.7); for (const [a, b, c] of [[-44, -16, -8], [4, -16, 40], [-44, 0, 26], [-44, 16, -20], [-8, 16, 34]]) { seg(a, b, c, b + 1, PALE, 0.2, 3); } });
      if (s > 2.2) { const d = lerp(20, 3, n1); seg(200 + d * 0.9, y - 30 - d, 200, y - 30, IRON, 1, 4.4); at(200 + d * 0.9, y - 30 - d, 0.7, () => box(-7, -3, 14, 6, '#aab4cc', FAIR, 1, 1.3)); if (n1 >= 1) haze(200, y - 30, 40, 0.8 * q); } [[56, 250], [98, 256], [300, 256], [344, 250]].forEach(([a, b]) => lit(a, b, 7, q)); far(now);
    },
    triumph({ s, now }) {
      // 得胜的走在前头；那些掌权的，兵器被卸下来堆成一堆，一个个拴着跟在后面
      const H = 214, k = ramp(s, 0.2, 7.2); scene(H, 1, 0.6); K.stoa(74, H, 170, 96, 7, 0.6); arch(322, 224, 104, 140, { inside: 'rgba(255,214,140,0.4)' }); road((t) => [lerp(L, R, t), 238], () => 15, { n: 46 }); const x = lerp(150, 322, k); haze(x, 226, 110, 0.95); glory(x, 226, 13, now); const P = [0, 1, 2, 3].map((n) => [x - 54 - n * 40, 236]); chain(x - 12, 230, ...P[0], 6, { c: BRIGHT }); P.forEach(([a, b], n) => { if (n) chain(...P[n - 1], a, b, 7); }); P.forEach(([a, b], n) => { haze(a, b, 34, 0.45, RED); light(a, b - step(now + n, k < 1) * 0.5, 8.4, RED, 1); });
      for (let n = 0; n < 16; n++) { const a = -170 + n * 42; lit(a, 263 + (n % 2) * 6, 5.6, ramp(x, a - 60, a)); } const a0 = 44; for (const [d, r] of [[-22, -0.5], [-8, -0.2], [8, 0.25], [20, 0.55]]) at(a0 + d, 216, r, () => { seg(0, 0, 0, -62, CLAY, 1, 2.6); poly([[0, -76], [4, -65], [0, -59], [-4, -65]], '#8894b4', LAMP, 1, 1.2); }); for (const [d, y] of [[-24, 206], [22, 206], [0, 200]]) { ell(a0 + d, y, 15, 17); fill('#5c2a2c'); ink('222,156,96', 1, 1.8); ell(a0 + d, y, 4, 4.6); fill('#b07a3e'); }
    },
    judge({ s, now }) {
      const H = 238, k = ramp(s, 0.4, 2.6), b = ramp(s, 4, 6.6); scene(H, 1, 0.5); { ell(54, 44, 16, 16); fill('#e9d7a6'); ell(47, 40, 15.4, 15.4); fill('#0f1830'); } room(228, H, 258, 158, { now }); table(232, 204, 158, 34); loaf(182, 201, 1.5); jar(214, 201, 27, 1); bowl(250, 201, 17, '178,60,70', 1); K.grapes(286, 186, 0.9); [[140, 210], [152, 230], [208, 226], [256, 228], [312, 230], [324, 210]].forEach(([x, y]) => light(x, y, 7, LAMP, 1));
      const x = lerp(-10, 62, k) - 34 * b; for (const [d, y] of [[0, 214], [-24, 236], [-34, 206], [14, 240]]) { haze(x + d, y, 36, 0.55, RED); light(x + d, y, 7.6, RED, 1); } for (let n = 0; n < 7; n++) { const t = (now * 0.6 + n / 7) % 1, y = 180 + n * 8, a = lerp(82, 150, t); seg(a, y, a + 11, y + (n % 2 ? 1 : -1), RED, k * (1 - b) * Math.sin(Math.PI * t), 2.2); } const h = 92 * b; if (b > 0) { g.fillStyle = `rgba(74,52,36,${b})`; g.fillRect(91, H - h, 12, h); seg(91, H - h, 91, H, CLAY, b, 1.8); seg(103, H - h, 103, H, CLAY, b, 1.8); } haze(232, 190, 130, 0.4 * b);
    },
    shadow({ s, now }) {
      // 地上长长的影子，一路走到头，是那棵结满果子的树
      const H = 150, k = ramp(s, 0.4, 6.4), X = 262; sky(0.8); dawn(0.35); hills(H, L, R, 0.8); ground(H, 0.5); haze(X + 20, 86, 190, 0.95); light(X + 34, 20, 13, GOLD, 1); poly([[X - 5, H + 12], [X + 5, H + 12], [136, 226], [112, 219]], '#050913', null, 0); at(126, 222, 0, () => { g.transform(1, -0.42, 0.62, 0.5, 0, 0); for (const [a, b] of [[-70, -36], [-84, 0], [-70, 34], [-46, -52], [-44, 50]]) { g.beginPath(); g.moveTo(10, 0); g.quadraticCurveTo(-24, b * 0.3, a, b); ink('5,9,19', 1, 5); } for (let n = 0; n < 88; n++) { const a = n * 2.39996, q = Math.sqrt((n + 0.5) / 88), u = -58 + Math.cos(a) * q * 60, v = Math.sin(a) * q * 78; at(u, v, a, () => { ell(6, 0, 9, 4.4); fill('#050913'); }); } }); tree(X, H + 14, 128, 1, 1, now); for (let n = 0; n < 5; n++) { const t = ease(cl(k * 1.5 - n * 0.11)), x = lerp(74 + n * 13, 222 + (n % 3) * 36 + (n > 2 ? 9 : 0), t), y = lerp(240 - (n % 2) * 14, 182 + (n % 2) * 14, t) - step(now + n, t > 0 && t < 1); lit(x, y, lerp(7.6, 6.4, t), ramp(t, 0.6, 1), '150,170,214'); } far(now, 0.4);
    },
    puffed({ s, now }) {
      const H = 234, k = ramp(s, 0.4, 6.8); scene(H, 0.8, 0.5); K.clouds(0.9); for (const [x, y] of [[130, 26], [166, 12], [204, 6], [242, 12], [278, 26]]) { haze(x, y, 24, 0.5, '240,244,255'); light(x, y, 4.4, '240,244,255', 0.9); } // 他一边低低地坐着，一边把自己吹得越来越大，里面是空的
      const r = lerp(14, 74, k), y = lerp(222, 150, k); haze(200, y, r * 1.5, 0.35, RED); for (let n = 0; n < 5; n++) { const q = r * (1 - n * 0.05); g.beginPath(); for (let m = 0; m <= 48; m++) { const t = (m / 48) * TAU, u = q * (1 + 0.035 * Math.sin(t * 5 + now * 1.6 + n)); g.lineTo(200 + Math.cos(t) * u, y + Math.sin(t) * u); } ink(RED, n ? 0.16 : 1, n ? 1 : 2); } light(200, 222, 7.4, RED, 1); for (let n = 0; n < 8; n++) { const t = (now * 0.4 + n / 8) % 1; ell(200 + Math.sin(n * 2 + t * 4) * r * 0.4 * t, lerp(214, y - r * 0.7, t), 1.8, 1.8); fill(`rgba(250,176,160,${Math.sin(Math.PI * t)})`); }
      [[50, 226], [76, 244], [36, 250], [330, 228], [356, 246], [308, 248]].forEach(([x, y0], n) => { const e = x < 200 ? -1 : 1; light(x + e * 10 * k, y0, 7, LAMP, 1); }); far(now);
    },
    pipes({ s, now }) {
      // 一处泉源，陶管一节接一节，水送到每一块地；没有接上的那一块枯着
      const k = cl((s - 0.3) / 5.4); sky(1); hills(150, L, R, 0.8); ground(150, 0.3); poly([[-60, 152], [-6, 128], [40, 118], [84, 92], [124, 84], [158, 66], [244, 66], [282, 88], [318, 94], [352, 122], [410, 132], [470, 152]], '#1f2b50', LAMP, 1, 1.5); g.beginPath(); for (const [a, b] of [[60, 118], [100, 104], [128, 116], [276, 104], [312, 116], [342, 132], [20, 136]]) { g.moveTo(a, b); g.lineTo(a + 14, b - 6); g.lineTo(a + 22, b + 4); } ink(PALE, 0.4, 1); haze(200, 76, 120, 0.9); ell(200, 78, 32, 9); fill('#d6a64e'); ink(BRIGHT, 1, 1.5); 
      const pipe = (pts, a, b, cut) => { for (let n = 1; n < pts.length; n++) { const [x0, y0] = pts[n - 1], [x1, y1] = pts[n], len = Math.hypot(x1 - x0, y1 - y0), r = Math.atan2(y1 - y0, x1 - x0), m = Math.max(1, Math.round(len / 24)); for (let j = 0; j < m; j++) { if (cut && n === 2 && j === 1) continue; at(lerp(x0, x1, j / m), lerp(y0, y1, j / m), r, () => { box(0, -4.6, len / m, 9.2, '#6b4630', CLAY, 1, 1.2); box(-2.5, -6.6, 6, 13.2, '#8a5a3c', CLAY, 1, 1.2); }); } } if (!cut) flow((t) => { const u = t * (pts.length - 1), n = Math.min(pts.length - 2, Math.floor(u)), v = u - n; return [lerp(pts[n][0], pts[n + 1][0], v), lerp(pts[n][1], pts[n + 1][1], v)]; }, now, { n: 9, k: ramp(k, a, b), sp: 0.35, r: 2.6, c: '255,240,190' }); };
      const B = [[34, 0], [118, 1], [200, 2], [282, 3], [364, 4]]; pipe([[200, 88], [200, 172], [34, 172], [34, 208]], 0, 0.7); pipe([[200, 88], [200, 172], [118, 172], [118, 208]], 0, 0.55); pipe([[200, 172], [282, 172], [282, 208]], 0.1, 0.55); pipe([[282, 172], [308, 172], [364, 172], [364, 208]], 0, 1, true); pipe([[200, 88], [200, 208]], 0, 0.5);
      B.forEach(([x, n]) => { const q = n === 4 ? 0 : ramp(k, 0.45 + (n % 3) * 0.1, 1); box(x - 34, 210, 68, 42, n === 4 ? '#3a3230' : q > 0.5 ? '#4a4a2c' : '#3a3430', CLAY, 0.95, 1.3); if (q > 0) haze(x, 214, 46, 0.5 * q); for (let m = 0; m < 6; m++) { const X = x - 27 + m * 11, Y = 230 + (m % 2) * 14, h = n === 4 ? 13 : lerp(8, 34, q); if (n === 4) { g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X, Y - h, X + 8, Y - h * 0.4); ink('150,130,110', 0.95, 1.6); } else { seg(X, Y, X, Y - h, LEAF, 1, 1.8); for (const e of [-1, 1]) for (const v of [0.45, 0.8]) K.leaf(X, Y - h * v, e > 0 ? -0.5 : Math.PI + 0.5, 0.5 + 0.35 * q, LEAF, 1); } } });
    },
    pen({ s, now }) {
      const H = 164, k = ramp(s, 0.6, 7); sky(1); hills(H, L, R, 0.8); ground(H, 0.5); haze(80, 150, 200, 0.85); light(62, 116, 15, GOLD, 1); for (let n = 0; n < 11; n++) wheat(-40 + n * 20, 196 + (n % 3) * 9, 36, now, 0.95, '238,196,104'); // 已经在栅栏外面的人，又一个个自己走回栅栏里
      g.fillStyle = 'rgba(3,4,10,0.5)'; poly([[250, 176], [392, 176], [430, 256], [226, 256]], 'rgba(3,4,10,0.6)', PALE, 0.3, 1); const rail = (x0, y0, x1, y1, n) => { for (let m = 0; m <= n; m++) { const x = lerp(x0, x1, m / n), y = lerp(y0, y1, m / n); seg(x, y, x, y - 40, CLAY, 1, 4); } for (const v of [13, 29]) seg(x0, y0 - v, x1, y1 - v, CLAY, 1, 2.6); }; rail(250, 178, 392, 178, 6); rail(392, 178, 430, 256, 3); rail(250, 178, 243, 202, 1);
      for (let n = 0; n < 6; n++) { const t = ease(cl(k * 1.6 - n * 0.12)), x = lerp(60 + n * 24, 270 + (n % 3) * 42, t), y = lerp(232 + (n % 2) * 12, 206 + Math.floor(n / 3) * 24, t) - step(now + n, t > 0 && t < 1); light(x, y, 7, BRIGHT, 1 - ramp(t, 0.6, 1)); light(x, y, 7, '140,156,196', ramp(t, 0.6, 1)); } rail(229, 246, 226, 258, 1); rail(226, 258, 430, 258, 8);
    },
    donts({ s, now }) {
      const H = 236; scene(H, 0.7, 0.4); haze(200, 150, 190, 0.35, '244,176,96'); [[78, () => jar(78, 176, 60, 1)], [200, () => { loaf(186, 176, 2); bowl(228, 176, 17, '178,60,70', 1); }], [322, () => folded(322, 176, 66, 40, '#6a4a6a', { band: GOLD })]].forEach(([x, f], n) => { box(x - 46, 176, 92, 62, '#26335a', PALE, 1, 1.4); box(x - 52, 170 + 6, 104, 7, '#2d3c6a', PALE, 1, 1.3); f(); const t = s - 0.3 - n * 2.2, c = ramp(t, 0.9, 1.7), y = lerp(252, 208, ramp(t, 0, 1.1)) + 46 * ramp(t, 1.4, 2.2); // 一伸过去，红绳就横在前面
        light(x, y, 7.6, LAMP, 1); if (c > 0) { for (const e of [-1, 1]) seg(x + e * 58, 110, x + e * 58, 238, CLAY, c, 4); for (const y1 of [130, 162]) { g.beginPath(); g.moveTo(x - 58, y1); g.quadraticCurveTo(x, y1 + 12, lerp(x - 58, x + 58, c), y1); ink(RED, 1, 3.4); } haze(x, 146, 60, 0.4 * c, RED); } }); far(now);
    },
    used({ s, now }) {
      const H = 236, k = cl((s - 0.4) / 6); scene(H, 0.7, 0.4); room(200, H, 330, 166, { now, hang: false }); table(142, 196, 184, 42); [78, 118, 158, 198].forEach((x, n) => { const q = 1 - ramp(k, n * 0.2, n * 0.2 + 0.24); if (q > 0.05) loaf(x, 193, 1.7 * q); for (let m = 0; m < 5; m++) { ell(x - 10 + m * 5, 192 - (m % 2), 1.4, 1.1); fill(`rgba(${CLAY},${1 - q})`); } }); [[70, 222], [110, 232], [150, 222], [192, 232]].forEach(([x, y]) => light(x, y, 7, LAMP, 1)); lamp(214, 150, 1, now, 1 - 0.85 * k); box(182, 150, 56, 5, '#5a4030', CLAY, 1, 1.1);
      const f = (n) => ramp(k, 0.15 + n * 0.12, 0.45 + n * 0.12); box(262, 100, 84, 112, '#6b4a30', CLAY, 1, 1.8); box(269, 107, 70, 98, '#2a1d18', CLAY, 0.8, 1.1); for (let r = 0; r < 7; r++) { g.beginPath(); cursive(g, 277, 122 + r * 12, 52 - (r % 3) * 5, 30 + r, 1.6); ink(FAIR, 0.95 * (1 - f(r)), 1.2); if (f(r) > 0 && f(r) < 1) for (let m = 0; m < 7; m++) { ell(279 + m * 7.6, 122 + r * 12 + f(r) * 60, 1, 1); fill(`rgba(${FAIR},${1 - f(r)})`); } }
    },
    fast({ s, now }) {
      // 外面看着越来越亮，围着看的人越来越多；里头那一点红，一点没有少
      const H = 226, k = ramp(s, 0.4, 5); scene(H, 0.7, 0.5); tileHouse(-80, H, 90, 64, 0.4); tileHouse(480, H, 90, 64, 0.4); poly([[134, 226], [266, 226], [284, 246], [116, 246]], '#4a4038', CLAY, 1, 1.4); for (let n = 1; n < 8; n++) seg(134 + n * 16.5, 226, 116 + n * 21, 246, CLAY, 0.45, 0.9); bowl(262, 240, 17, null); at(132, 236, 0, () => { K.sack(0, 6, 0.75); }); haze(200, 186, 60 + 100 * k, 0.9 * k); haze(200, 186, 20, 0.9, RED); light(200, 186, 8 + 1.6 * Math.sin(now * 3), RED, 1);
      [[30, 216], [52, 238], [78, 214], [92, 250], [308, 250], [322, 214], [348, 238], [372, 216], [18, 250], [384, 250]].forEach(([x, y], n) => { const q = ramp(s, 1 + n * 0.35, 3 + n * 0.35), e = x < 200 ? -1 : 1; light(x + e * 80 * (1 - q), y, 6.8, LAMP, q); flow((t) => [lerp(x, 200, t), lerp(y - 8, 178, t) - Math.sin(Math.PI * t) * 60], now, { n: 4, k: ramp(s, 2.4 + n * 0.35, 4 + n * 0.35), sp: 0.3, ph: n * 0.19, r: 2 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
