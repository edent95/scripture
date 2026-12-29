// 《约伯记》第 22 章的画面：以利法列出约伯的罪名，劝他回到上帝那里。抵押的衣服、网罗、大水、丢进溪石的金子。
// 以利法说的「约伯」一直是金光，被欺压的人 = 蓝白；从前作恶的人 = 红。共用的画法在 job-19.js 的 jobMore。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIPHAZ, HOLY, RED } from './job-kit.js';
import { BRICK, CLAYLINE, DARK, LEAF, RND, jobMore, mod } from './job-19.js';

export const BEATS = [
  { at: '人能让上帝得什么好处吗', set: 'talk', dur: 5, p: {} },
  { at: '他就有利可得吗', set: 'gain', dur: 7, p: {} },
  { at: '你的罪孽没有尽头', set: 'endless', dur: 7, p: {} },
  { at: '拿东西作抵押', set: 'pledge', dur: 7.5, p: {} },
  { at: '你不给水喝', set: 'thirst', dur: 7, p: {} },
  { at: '地归他所有', set: 'land', dur: 7, p: {} },
  { at: '你打发寡妇空着手走', set: 'widow', dur: 7.5, p: {} },
  { at: '所以有网罗围着你', set: 'snares', dur: 6.5, p: {} },
  { at: '有大水淹没你', set: 'deep', dur: 7, p: {} },
  { at: '你看最顶上的星星', set: 'stars', dur: 7, p: {} },
  { at: '密云遮住他', set: 'vault', dur: 7.5, p: {} },
  { at: '那条古老的路', set: 'oldway', dur: 7, p: {} },
  { at: '根基被大水冲掉', set: 'washed', dur: 7.5, p: {} },
  { at: '装满了好东西', set: 'filled', dur: 7, p: {} },
  { at: '他们剩下的也被火吃掉了', set: 'burnt', dur: 6.5, p: {} },
  { at: '把他的话放在心里', set: 'words', dur: 7, p: {} },
  { at: '重新被建立起来', set: 'rebuild', dur: 7.5, p: {} },
  { at: '丢在河谷的石头中间', set: 'ophir', dur: 7.5, p: { toss: 1 } },
  { at: '就要作你的金子', set: 'ophir', dur: 6.5, p: { toss: 1, shine: 1 } },
  { at: '向上帝仰起脸来', set: 'vow', dur: 7, p: {} },
  { at: '光要照在你的路上', set: 'way', dur: 7, p: {} },
  { at: '要高升', set: 'raise', dur: 7, p: {} },
  { at: '因为你手里干净而得救', set: 'pull', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'ophir' ? { toss: 0, shine: 0 } : {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, jar } = K;
  const { wild, box, wall, flat, fire, beam, dashes, glow, bez, part, along, soul, circle, above, tent, bigtree, bowl, lump, hoard, sack, heap, dim, hide, room, stars } = jobMore(K);
  /** 叠好的外衣，底边中点 (x, y) */
  const cloak = (x, y, w, c, n = 0) => { path([[x - w, y], [x - w, y - w * 0.28], [x - w * 0.8, y - w * 0.4], [x + w * 0.86, y - w * 0.42], [x + w, y - w * 0.2], [x + w, y]]); g.closePath(); fill(c); ink(CLAYLINE, 0.95, 1.1); seg(x - w, y - w * 0.2, x + w * 0.98, y - w * 0.18, CLAYLINE, 0.6, 0.8); for (let q = -3; q <= 3; q++) seg(x + q * w * 0.26, y - w * 0.18, x + q * w * 0.26 + 1, y - 1, '240,214,170', 0.5, 0.8); };
  const COL = ['#7a4a3c', '#4a5a78', '#6d5a3a', '#5a3f58'];
  const field = (F) => { for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 150], x = L + a * (R - L), y = F + 14 + b * 74; seg(x, y, x + c * 3 - 1, y - 5 - c * 3, LEAF, 0.5, 1); } };
  /** 河谷：一条从远处弯过来的溪，两边是石头。返回左右岸 */
  const brook = (F, now) => { const A = [], B = []; for (let u = 0; u <= 1.5; u += 0.04) { const w = 7 + u * 74, x = 214 + Math.sin(u * 4.2) * 26 * (1 - u * 0.4) - u * 14; A.push([x - w, F + u * 130]); B.push([x + w, F + u * 130]); } path([...A, ...B.slice().reverse()]); g.closePath(); fill('#1f4169'); path(A); ink(LAMP, 0.85, 1.4); path(B); ink(LAMP, 0.85, 1.4); for (let n = 0; n < 30; n++) { const u = mod(n / 30 + now * 0.05, 1), [a, y] = along(A, u), [b] = along(B, u), q = RND[n + 3][0], x = lerp(a + 6, b - 20 * u - 4, q); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 7 * (0.4 + u), y + 3, x + 16 * (0.4 + u), y); ink(LAMP, 0.6, 1); } return [A, B]; };
  const stone = (x, y, r, n) => { const q = RND[n % 400]; path([[x - r, y + r * 0.35], [x - r * 0.8, y - r * 0.35 - q[0] * r * 0.2], [x - r * 0.1, y - r * 0.62], [x + r * 0.75, y - r * 0.35], [x + r, y + r * 0.3], [x + r * 0.3, y + r * 0.5]]); g.closePath(); fill(n % 3 ? '#3b4666' : '#4a4a62'); ink(PALE, 0.85, 1.1); };

  return {
    talk({ now }) { K.sky(0.9); K.hills(214, L, R, 0.7); circle(now, { who: 2 }); },
    gain({ s, now }) {
      const F = 208, k = ramp(s, 0.4, 2.4); wild(F); above(0.9, 200, 208);
      // 他走得笔直，一点点金光升上去；上面的光一直是那么亮，没有多也没有少
      g.fillStyle = '#33406a'; g.fillRect(L, 216, R - L, 18); seg(L, 216, R, 216, PALE, 0.7, 1.1); seg(L, 234, R, 234, PALE, 0.7, 1.1); const x = lerp(70, 200, k); for (let m = 0; m < 14; m++) if (74 + m * 10 < x - 6) { ell(74 + m * 10, 224 + (m % 2) * 4, 2.2, 1.2); fill(`rgba(${GOLD},0.75)`); } soul(x, 216, 8.5, GOLD, now);
      for (let n = 0; n < 12; n++) { const u = mod(now * 0.13 + n / 12, 1), X = x + (RND[n][0] - 0.5) * 30 * (1 + u); if (k > 0.3) light(X, lerp(206, 40, u), 2.6 * (1 - u * 0.7), GOLD, 0.95 * Math.sin(Math.PI * u) * k); }
    },
    endless({ s, now }) {
      const F = 126, k = ramp(s, 0.3, 5.6); wild(F, { n: 50 }); const N = 38; // 一袋接一袋，一直排到地平线
      for (let n = 0; n < N; n++) { const u = 1 - n / N, z = u * u; if (n / N < 1 - k) continue; const x = 214 + Math.sin(n * 0.42) * 74 * z ** 0.6 + (n % 2 ? 26 : -26) * z, y = F + 5 + z * 128; }
      for (let n = 0; n < N; n++) { const u = (n + 1) / N, z = u ** 1.9; if (u < 1 - k) continue; sack(222 + Math.sin(n * 0.36 + 1) * 90 * u ** 1.4 + (n % 2 ? 24 : -24) * z, F + 5 + z * 122, 5 + z * 50, n % 3 ? '#3c3544' : '#4a3c40'); } soul(62, 226, 8, GOLD, now); soul(24, 206, 5.5, ELIPHAZ, now, { talk: 0.6 });
    },
    pledge({ s, now }) {
      const F = 204, k = ramp(s, 0.4, 5.4); wild(F); flat(70, F + 6, 104, 82, 1); soul(56, 224, 8.5, GOLD, now); for (let n = 0; n < 5; n++) { const q = cl(k * 5.4 - n - 0.3); const x1 = 122, y1 = 240 - n * 8.5, [x0, y0] = [[214, 214], [252, 236], [292, 212], [326, 238], [352, 214]][n], P = bez(x0, y0 - 6, (x0 + x1) / 2, 150 + n * 6, x1, y1, 24), [x, y] = along(P, q);
        soul(x0 + 14, y0, 6, LAMP, now, { a: 1 - 0.55 * q }); if (q > 0.3) for (const e of [-1, 1]) { const w = Math.sin(now * 14 + n) * 1; g.beginPath(); g.arc(x0 + 14 + w, y0, 11, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(LAMP, 0.7 * q, 1.1); } if (q < 0.99) dashes(P, q, CLAYLINE, 0.4); at(x, y, Math.sin(q * 3.14) * -0.25, () => cloak(0, 0, 21, COL[n % 4], n)); }
    },
    thirst({ s, now }) {
      const F = 204, k = ramp(s, 0.6, 3.4), w = ramp(s, 3, 5.6); wild(F); flat(330, F + 6, 104, 92, 1); 
      // 一边是满满的水罐和饼，一边是空碗；水和饼往屋里收
      const X = lerp(214, 262, k); for (const [n, d] of [0, 24].entries()) { K.jar(X + d, F + 24, 52 - n * 10, 1); ell(X + d, F + 24 - (52 - n * 10), 7, 2.4); fill('#4a86c0'); ink(LAMP, 1, 1); } const Y = F + 40; path([[X + 40, Y - 12], [X + 46, Y], [X + 82, Y], [X + 88, Y - 12]]); g.closePath(); fill('#7a5c30'); ink(GOLD, 1, 1.2); for (let q = 0; q < 6; q++) seg(X + 46 + q * 7, Y - 11, X + 48 + q * 6.4, Y - 1, GOLD, 0.6, 0.8); for (let n = 0; n < 5; n++) { ell(X + 48 + n * 8, Y - 14 - (n % 2) * 5, 9, 4.4); fill('#d6a65c'); ink('255,226,158', 1, 1); } soul(352, 226, 8, GOLD, now);
      for (const [n, [x, y]] of [[56, 214], [104, 232]].entries()) { soul(x, y + w * 3, 7 - n, LAMP, now, { a: lerp(1, 0.45, w) }); bowl(x + 22, y + 12, 11, 0); dashes(bez(x + 28, y, (x + X) / 2, y - 40, X - 20, F + 4, 20), k * (1 - 0.6 * w), LAMP, 0.7); } for (let n = 0; n < 3; n++) { const q = 44 + n * 34; path([[q, 250], [q + 8, 246], [q + 14, 252], [q + 24, 247]]); ink(CLAYLINE, 0.6, 1.1); }
    },
    land({ s, now }) {
      const F = 134, k = ramp(s, 0.4, 4.6), o = ramp(s, 2.4, 6); wild(F, { n: 40 }); for (let r = 0; r < 8; r++) { const y = F + 14 + r * r * 1.6 + r * 5; for (let n = 0; n < 46; n++) { const x = L + n * 27 + (r % 2) * 13; for (const e of [-1, 0, 1]) seg(x, y, x + e * 2.6, y - 5 - r * 0.7, GOLD, 0.55, 1); } }
      // 石墙一圈圈起来，地全归了他；别人被挡在外面
      const Q = [[104, 152], [304, 152], [352, 236], [54, 236]], all = 4 * k; for (let e = 0; e < 4; e++) { const [x0, y0] = Q[e], [x1, y1] = Q[(e + 1) % 4], n = e % 2 ? 9 : e ? 17 : 14; for (let m = 0; m < n; m++) if (e + m / n < all) { const u = m / n, x = lerp(x0, x1, u), y = lerp(y0, y1, u); stone(x, y, 7 + (y - 150) * 0.05, e * 20 + m); stone(x + 5, y - 6, 5.5 + (y - 150) * 0.04, e * 20 + m + 7); } } flat(204, 190, 74, 56, 1); soul(190, 204, 9, RED, now); ring(190, 204, 0, GOLD, 0);
      for (const [n, [x, y, X, Y]] of [[140, 214, 20, 222], [262, 216, 382, 224], [246, 176, 372, 160], [130, 180, 36, 166]].entries()) soul(lerp(x, X, o), lerp(y, Y, o), 5.6, LAMP, now, { a: lerp(1, 0.7, o) });
    },
    widow({ s, now }) {
      const F = 204, k = ramp(s, 0.6, 5), c = ramp(s, 4, 5); wild(F); flat(306, F + 6, 130, 100, 1); soul(318, 194, 9, GOLD, now); const x = lerp(272, 116, k);
      soul(x, 214, 7.2, LAMP, now, { a: 0.95 }); path([[x + 12, 214], [x + 15, 226], [x + 31, 226], [x + 34, 214]]); g.closePath(); fill('#4a3b26'); ink(GOLD, 0.95, 1.1); ell(x + 23, 214, 11, 3); fill(DARK); ink(GOLD, 0.95, 1.1); g.beginPath(); g.arc(x + 23, 214, 11, Math.PI, 0); ink(GOLD, 0.8, 1.1); for (let q = 0; q < 4; q++) seg(x + 16 + q * 5, 217, x + 17 + q * 4.4, 225, GOLD, 0.5, 0.7); for (let m = 1; m < 11; m++) { const X = 272 - m * 14; if (X > x + 34) { ell(X, 230 + (m % 2) * 3, 2, 1); fill(`rgba(${PALE},0.55)`); } }
      const X = 66, Y = 242; soul(X - 14, Y - 12, 5, LAMP, now, { a: 0.85 }); if (c < 0.02) seg(X + 6, Y + 2, X + 14, Y - 42, CLAYLINE, 1, 3.2); else { at(X + 6, Y + 2, 0, () => { path([[0, 0], [3.4, -18], [6, -22], [4, -24]]); ink(CLAYLINE, 1, 3.2); }); at(X + 12, Y - 22, 1.5 * c, () => { path([[0, 0], [-1.6, -4], [6, -22]]); ink(CLAYLINE, 1, 3.2); }); for (let n = 0; n < 5; n++) { const t = -0.3 - n * 0.6; seg(X + 12 + Math.cos(t) * 6, Y - 23 + Math.sin(t) * 6, X + 12 + Math.cos(t) * 12, Y - 23 + Math.sin(t) * 12, RED, 0.9 * c * (1 - ramp(s, 6, 7) * 0.5), 1.3); } }
    },
    snares({ s, now }) {
      const F = 176, k = ramp(s, 0.4, 4.4), t = Math.sin(now * 12) * 1.4 * ramp(s, 3.4, 4.6); wild(F, { n: 40 }); // 地上一个个活套，绳头都拴在木桩上
      for (const [n, [x, y, r]] of [[116, 200, 24], [200, 192, 22], [286, 202, 25], [330, 232, 29], [84, 236, 30], [160, 252, 30], [252, 252, 30], [-20, 214, 26], [-130, 236, 30], [-260, 212, 26], [430, 216, 27], [560, 238, 30], [690, 214, 26]].entries()) { const q = cl(k * 2 - (n % 7) * 0.14); if (q <= 0.02) continue; for (const [lw, c] of [[3.6, '70,48,40'], [1.6, CLAYLINE]]) { ell(x, y, r * q, r * 0.36 * q); ink(c, 0.95, lw); g.beginPath(); g.moveTo(x + r * q * 0.7, y - r * 0.25 * q); g.bezierCurveTo(x + r * 1.25, y - r * 0.75, x + r * 0.9, y + r * 0.35, x + r * 1.9, y + r * 0.1); ink(c, 0.95 * q, lw); } for (let m = 0; m < 12; m++) { const a = (m / 12) * TAU; seg(x + Math.cos(a) * r * q, y + Math.sin(a) * r * 0.36 * q - 1.4, x + Math.cos(a) * r * q + 2, y + Math.sin(a) * r * 0.36 * q + 1.4, '255,230,190', 0.7, 0.9); } ell(x + r * q * 0.7, y - r * 0.25 * q, 3, 2.4); fill('#6a4c38'); ink(CLAYLINE, 0.95, 1); path([[x + r * 1.9 - 1.6, y + r * 0.1 - 8], [x + r * 1.9 + 2, y + r * 0.1 - 7], [x + r * 1.9 + 0.6, y + r * 0.1 + 4]]); g.closePath(); dim(q, () => { fill('#6a4c38'); ink(CLAYLINE, 1, 1); }); }
      soul(204 + t, 220, 8.5, GOLD, now); for (const e of [-1, 1]) for (const d of [15, 20]) { g.beginPath(); g.arc(204 + t, 220, d, e > 0 ? -0.45 : Math.PI - 0.45, e > 0 ? 0.45 : Math.PI + 0.45); ink(GOLD, 0.75 * ramp(s, 3.4, 4.6), 1.3); }
    },
    deep({ s, now }) {
      const k = ramp(s, 0.4, 5.4), base = lerp(250, 104, k); wild(206, { clear: 0.5 }); const q = g.createLinearGradient(0, -100, 0, 260); q.addColorStop(0, `rgba(2,3,8,${0.95 * k})`); q.addColorStop(1, `rgba(2,3,8,${0.45 * k})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); K.water(0, 3, 0.34, base); soul(200, 200, 8.5, GOLD, now, { a: lerp(1, 0.75, k) }); ell(200, 200, 40, 26); g.globalAlpha = 0.5 * k; fill('#0f2038'); g.globalAlpha = 1; light(200, 200, 7, GOLD, lerp(1, 0.6, k)); for (let n = 0; n < 12; n++) { const u = mod(now * 0.2 + n / 12, 1), y = lerp(190, base + 24, u); if (base < 170) ring(200 + Math.sin(n * 2 + u * 6) * 10, y, 1.6 + u * 2.6, LAMP, 0.7 * k * (1 - u * 0.5), 1); } for (let r = 0; r < 5; r++) for (let n = 0; n < 11; n++) { const x = L + mod(n * 118 + r * 47 + now * 9, 1240), y = base + 52 + r * 24; if (y < 178 || r !== 4) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 16, y - 4, x + 32, y); g.quadraticCurveTo(x + 46, y + 4, x + 60, y); ink(PALE, 0.22 * k, 1); } }
    },
    stars({ s, now }) {
      const k = ramp(s, 0.5, 4.6); wild(236, { clear: 1, n: 30 }); above(0.45 * k, 200, 200); stars('bear', 110, 66, 1.15, k, now); stars('orion', 290, 104, 1.05, k, now); stars('pleiades', 212, 34, 1.1, k, now); heap(200, 236, 46, 16); soul(200, 227, 5, GOLD, now); soul(136, 240, 4.4, ELIPHAZ, now); const P = [[200, 218], [200, 60]]; dashes([P[0], [200, 170], [200, 120], P[1]], k, LAMP, 0.55, 1.2); for (let n = 1; n < 5; n++) if (n / 5 < k) seg(195, 218 - n * 32, 205, 218 - n * 32, LAMP, 0.6, 1);
    },
    vault({ s, now }) {
      const F = 214, k = ramp(s, 0.3, 2.6), u = ramp(s, 2, 7); wild(F); 
      // 天的圆顶上，光从一头走到另一头；中间隔着一层厚云，底下看不见
      const pt = (t) => [200 - Math.cos(t * Math.PI) * 236, 182 - Math.sin(t * Math.PI) * 152]; path(Array.from({ length: 41 }, (_, n) => pt(n / 40))); ink(HOLY, 0.9, 2); path(Array.from({ length: 41 }, (_, n) => { const [x, y] = pt(n / 40); return [200 + (x - 200) * 0.97, 182 + (y - 182) * 0.96]; })); ink(HOLY, 0.4, 1); const [x, y] = pt(lerp(0.22, 0.6, u)); glow(x, y - 6, 74, 52, HOLY, 1); glow(x, y - 6, 26, 22, HOLY, 1);
      for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 17], X = -40 + n * 16.4 + Math.sin(now * 0.3 + n) * 4, Y = 128 + Math.sin(n * 1.9) * 9 - 16 * Math.sin(cl((X - 0) / 400) * Math.PI), W = 26 + b * 16; dim(k, () => { ell(X, Y, W, W * 0.56); fill('#0b1122'); g.beginPath(); g.ellipse(X, Y, W, W * 0.56, 0, 0.3, 2.8); ink(PALE, 0.6, 1.1); g.beginPath(); g.ellipse(X, Y + 1, W * 0.7, W * 0.36, 0, 0.4, 2.7); ink(PALE, 0.28, 0.8); }); }
      soul(200, 222, 7, GOLD, now); for (const [X, w] of [[96, 60], [312, 66], [-60, 80], [-220, 70], [480, 80], [650, 70]]) flat(X, F + 5, w, 44, 0.6);
    },
    oldway({ s, now }) {
      const F = 126, k = ramp(s, 0.4, 5); wild(F); const way = (P, w0, w1, c) => { const A = P.map(([x, y], n) => [x - lerp(w0, w1, n / (P.length - 1)), y]), B = P.map(([x, y], n) => [x + lerp(w0, w1, n / (P.length - 1)), y]).reverse(); path([...A, ...B]); g.closePath(); fill(c); path(A); ink(PALE, 0.55, 1.1); path(B); ink(PALE, 0.55, 1.1); }; const W = [...bez(290, F, 330, 170, 236, 200, 16), ...bez(232, 202, 206, 220, 200, 300, 12)]; way(W, 3, 44, '#3d3040');
      for (let n = 0; n < 64; n++) { const u = 1 - n / 64, [x, y] = along(W, u), z = lerp(0.3, 1.5, u); if (1 - u < k * 1.05) { ell(x + (n % 2 ? 7 : -7) * z * (1 + RND[n][0]), y, 3 * z, 1.7 * z); fill(`rgba(${RED},${0.35 + 0.5 * RND[n][1]})`); } } for (const [x, y, r] of [[250, 178, 9], [322, 158, 6], [176, 224, 13], [262, 234, 15], [286, 188, 8]]) stone(x, y, r, Math.round(x)); at(306, 176, 0, () => { path([[-7, 4], [-5, -17], [2, -22], [6, -4], [8, 4]]); g.closePath(); fill('#454f70'); ink(PALE, 1, 1.2); }); for (const [u, a] of [[0.1, 1], [0.2, 1], [0.3, 1]]) { const [x, y] = along(W, u); soul(x, y - 3, 1.8 + u * 5, RED, now, { a: 0.9 }); } soul(196, 236, 8.5, GOLD, now);
    },
    washed({ s, now }) {
      const k = ramp(s, 0.4, 2.6), c = ramp(s, 2.8, 5.8), F = 196; wild(F, { clear: 0.7 }); for (let n = 0; n < 9; n++) stone(104 + n * 24 - c * n * 3, F + 12 + c * (12 + (n % 3) * 9), 13, n); at(lerp(200, 172, c), F + 4 + c * 30, -0.3 * c, () => { flat(0, 0, 176, 104, 1 - c); }); for (let n = 0; n < 12; n++) { const [a, b, d] = RND[n + 70], u = cl(c * 1.4 - a * 0.4); if (u > 0) at(270 + a * 60 + u * 90, F - 60 * b + u * u * 80, d * 5 + u * 3, () => box(-7, -3.5, 14, 7, BRICK, CLAYLINE, 0.9, 0.9)); }
      soul(lerp(210, 296, c), lerp(F - 14, F + 22, c), 8, RED, now, { a: 1 - 0.7 * c }); K.water(1, 5, 0.1, lerp(262, 194, k)); for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 111], x = L + mod(a * 1240 + now * 130, 1240); seg(x, F + 14 + b * 70, x + 30, F + 14 + b * 70, LAMP, 0.55 * k, 1.2); }
    },
    filled({ s, now }) {
      const F = 208, k = ramp(s, 0.6, 5.6); wild(F); above(0.95, 214, 208); box(104, 104, 220, 110, '#22263e', PALE, 0.95, 1.4); glow(214, 170, 130, 70, ELIPHAZ, 0.35 * k); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 20]; seg(110 + a * 196, 110 + b * 98, 120 + a * 196, 110 + b * 98, CLAYLINE, 0.18, 0.7); } box(98, 96, 78, 9, BRICK, CLAYLINE, 0.95, 1.1); box(252, 96, 78, 9, BRICK, CLAYLINE, 0.95, 1.1); g.fillStyle = `rgba(${HOLY},0.22)`; path([[176, 96], [252, 96], [290, 212], [138, 212]]); g.closePath(); g.fill(); box(108, 164, 60, 5, '#5a4434', CLAYLINE, 1, 1); box(262, 160, 58, 5, '#5a4434', CLAYLINE, 1, 1);
      const T = [['sack', 128, 212, 36], ['jar', 154, 212, 38], ['sack', 268, 212, 40], ['jar', 296, 212, 44], ['jar', 118, 164, 26], ['bowl', 140, 164, 10], ['jar', 158, 164, 20], ['bowl', 276, 160, 10], ['jar', 296, 160, 28], ['bowl', 312, 160, 8], ['hoard', 212, 212, 30], ['sack', 180, 212, 28], ['jar', 246, 212, 30]]; for (const [n, [t, x, y, z]] of T.entries()) { const q = cl(k * 4 - n * 0.24); if (q <= 0.01) continue; const X = lerp(214, x, q), Y = lerp(40, y, q * q); dim(cl(q * 2), () => { if (t === 'sack') sack(X, Y, z); else if (t === 'jar') jar(X, Y, z, 1); else if (t === 'bowl') bowl(X, Y, z, 0.9, n % 2 ? '#e6d3a0' : '#c98f2e'); else hoard(X, Y, z, 1); }); } soul(346, 222, 8, RED, now); soul(30, 224, 5.6, ELIPHAZ, now);
    },
    burnt({ s, now }) {
      const F = 200, k = ramp(s, 0.3, 3), j = ramp(s, 2, 4); wild(F, { clear: 0.8 }); wall(156, F + 14, 26, 44, 1); wall(226, F + 14, 30, 30, 1); wall(180, F + 14, 48, 12, 1); for (const [n, [x, w, h]] of [[164, 22, 44], [190, 30, 76], [216, 34, 92], [244, 26, 56]].entries()) fire(x, F + 14, w, h * cl(k * 1.6 - n * 0.12), now, 1); seg(170, F + 18, 196, F - 30, '60,40,34', 1, 4); seg(214, F + 18, 246, F - 12, '60,40,34', 1, 4); seg(198, F + 20, 252, F + 17, '60,40,34', 1, 4); for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 200], u = mod(now * 0.2 + b, 1); ell(180 + a * 60 + Math.sin(u * 7 + n) * 9, 180 - u * 130, 1.3, 1.3); fill(`rgba(${n % 2 ? ELIPHAZ : ASH},${0.9 * k * (1 - u)})`); }
      for (const [n, [x, y]] of [[44, 222], [76, 236], [104, 218], [60, 206], [296, 220], [322, 236], [348, 216], [336, 204]].entries()) { const h = Math.abs(Math.sin(now * 3 + n * 0.9)) * 9 * j; ell(x, y + 8, 6, 1.6); fill('rgba(3,5,12,0.55)'); soul(x, y - h, 6, LAMP, now); if (n % 3 === 0) for (let m = 0; m < 2; m++) { const q = mod(now * 0.5 + m / 2 + n * 0.1, 1); g.beginPath(); g.arc(x, y - h, 9 + q * 18, x < 200 ? -0.6 : Math.PI - 0.6, x < 200 ? 0.6 : Math.PI + 0.6); ink(LAMP, 0.7 * (1 - q) * j, 1.2); } }
    },
    words({ s, now }) {
      const F = 210, k = ramp(s, 0.4, 5.4); wild(F); above(0.95, 200, 206); // 话一点点落下来，收进他心里，他的光一圈圈稳下来
      for (let n = 0; n < 15; n++) { const u = mod(now * 0.17 + n / 15, 1), x = 200 + Math.sin(n * 2.4 + u * 3) * 40 * (1 - u); if (s > 0.4) light(x, lerp(-10, 180, u), 3, HOLY, 0.95 * Math.sin(Math.PI * cl(u + 0.1))); } glow(200, 184, 30 + 80 * k, 26 + 62 * k, GOLD, 0.4 + 0.35 * k); soul(200, 184, lerp(5, 11, k), GOLD, now); light(200, 184, 4.5 * k, HOLY, k); for (const [x, y] of [[70, 226], [334, 230], [120, 240], [286, 242]]) { for (let q = 0; q < 5; q++) { const t = (q - 2) * 0.35, h = 15 * k; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.sin(t) * h * 0.5, y - h * 0.8, x + Math.sin(t) * h * 1.3, y - Math.cos(t) * h); ink(LEAF, 0.9, 1.3); } } seg(200, 197, 200, 214, GOLD, 0.0, 1);
    },
    rebuild({ s, now }) {
      const F = 208, k = ramp(s, 0.4, 5), o = ramp(s, 2.6, 6.4); wild(F); above(0.7, 146, 210); for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 9]; dim(1 - k, () => at(60 + a * 170, F + 20 + b * 20, c * 3, () => box(-7, -3.5, 14, 7, BRICK, CLAYLINE, 0.8, 0.9))); } wall(78, F + 8, 136, 84, lerp(0.16, 1, k), 15, 7); if (k > 0.8) { const q = cl((k - 0.8) * 5); dim(q, () => { box(130, F - 44, 34, 52, 'rgba(255,206,130,0.95)', GOLD, 1, 1.4); box(94, F - 54, 18, 16, 'rgba(255,206,130,0.95)', GOLD, 1, 1.2); box(72, F - 84, 148, 9, '#5a4434', CLAYLINE, 1, 1.2); glow(146, F - 14, 74, 60, ELIPHAZ, 0.5); }); } soul(182, 222, 8.5, GOLD, now);
      tent(268, F + 14, 34, 0.7); const x = lerp(284, 372, o); sack(x, F + 34, lerp(32, 26, o), '#3c3544', 1); for (let m = 1; m < 8; m++) if (m / 8 < o) { ell(lerp(280, x, m / 8), F + 36, 3, 1); fill(`rgba(${PALE},0.35)`); }
    },
    ophir({ s, now, p }) {
      const F = 134; wild(F, { n: 46 }); if (p.shine > 0.01) above(p.shine, 200, 236); brook(F, now); const ST = [[130, 176, 12], [152, 206, 17], [118, 226, 20], [164, 240, 17], [208, 196, 12], [226, 226, 16], [252, 178, 10], [290, 204, 16], [272, 242, 19], [322, 232, 18], [196, 168, 8], [240, 160, 7], [62, 246, 18], [352, 200, 12]]; for (const [n, [x, y, r]] of ST.entries()) stone(x, y, r, n + 3);
      // 一把把金子丢出去，落在石头缝里；后来只剩上面来的光照着他
      const TG = [[142, 220], [186, 204], [186, 230], [214, 212], [240, 208], [250, 234], [168, 188], [226, 182], [270, 220], [204, 244], [146, 194], [298, 226]]; for (const [n, [x, y]] of TG.entries()) { const u = cl(p.toss * 2.2 - n * 0.1), P = bez(74, 192, (74 + x) / 2, 104 - (n % 3) * 12, x, y, 24), [X, Y] = along(P, u); if (u > 0.02) { if (u < 1) dashes(P, u, GOLD, 0.25); glow(X, Y, 14, 11, GOLD, 0.6 * (1 - 0.7 * p.shine)); lump(X, Y, 5.4, n, true, 1 - 0.35 * p.shine); if (u >= 1) { ell(x, y + 3, 10 + Math.sin(now * 2 + n) * 2, 3); ink(LAMP, 0.6, 0.9); } } }
      const sx = lerp(56, 200, p.shine), sy = lerp(206, 176, p.shine); if (p.toss < 0.95) hoard(82, 214, 20 * (1 - p.toss * 0.9), 1, 1); glow(sx, sy, 130 * p.shine, 100 * p.shine, HOLY, 0.7 * p.shine); soul(sx, sy, lerp(8, 11, p.shine), GOLD, now); if (p.shine > 0.05) for (let n = 0; n < 20; n++) { const u = mod(now * 0.14 + n / 20, 1), [a] = RND[n + 60]; light(200 + (a - 0.5) * 110, lerp(-20, 188, u), 2, HOLY, p.shine * Math.sin(Math.PI * u)); }
    },
    vow({ s, now }) {
      const F = 208, k = ramp(s, 0.4, 3.6), v = ramp(s, 3, 5.8); wild(F); above(0.95 * k, 170, 208); soul(136, lerp(222, 206, k), 9, GOLD, now); dashes(bez(136, 196, 138, 120, 168, 30, 24), k, GOLD, 0.9, 1.7); for (let m = 0; m < 4; m++) { const u = mod(now * 0.2 + m / 4, 1); if (u < k) light(...along(bez(136, 196, 138, 120, 168, 30, 24), u), 2.4, GOLD, 0.95); } for (let m = 0; m < 4; m++) { const u = mod(now * 0.2 + m / 4, 1); if (v > 0.05) light(...along(bez(190, 30, 178, 120, 146, 196, 24), u), 2.6, HOLY, v * Math.sin(Math.PI * u)); }
      // 还愿：粗石垒的祭坛，火和烟往上走
      for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - (r > 2 ? 1 : 0); n++) stone(236 + n * 21 + (r % 2) * 9 + (r > 2 ? 4 : 0), F + 14 - r * 14, 12.5, r * 7 + n); for (let n = 0; n < 4; n++) seg(250 + n * 9, F - 38, 288 - n * 6, F - 43 - (n % 2) * 3, '122,80,52', 1, 4); fire(276, F - 42, 34, 50 * v, now, 1, ELIPHAZ); for (let n = 0; n < 3; n++) { const P = []; for (let u = 0; u <= 1; u += 0.05) P.push([276 + (n - 1) * 7 + Math.sin(u * 7 - now * 1.3 + n) * 10 * u - u * 24, 120 - u * 150]); path(P); ink(ASH, 0.6 * v, 2.2); }
    },
    way({ s, now }) {
      const F = 124, k = ramp(s, 0.4, 5.6); wild(F, { n: 60 }); const N = 30, P = [...bez(200, 300, 206, 226, 246, 196, 14), ...bez(250, 192, 292, 166, 214, F, 18)], w = (n) => lerp(50, 3, (n / (P.length - 1)) ** 0.62); // 路一段一段亮起来，一直亮到地平线
      for (let n = 0; n < P.length - 1; n++) { const [x0, y0] = P[n], [x1, y1] = P[n + 1], q = cl(k * (P.length + 3) - n); path([[x0 - w(n), y0], [x0 + w(n), y0], [x1 + w(n + 1), y1], [x1 - w(n + 1), y1]]); g.closePath(); fill('#26325a'); if (q > 0) { fill(`rgba(${HOLY},${0.62 * q})`); } } for (const e of [-1, 1]) { path(P.map(([x, y], n) => [x + e * w(n), y])); ink(GOLD, 0.8, 1.4); } glow(214, F, 130 * k, 56 * k, HOLY, 0.85 * k); above(0.4 * k, 214, F + 20); const [x, y] = along(P, 0.2 + 0.22 * k); soul(x, y, 8.5, GOLD, now); for (const [X, Y, z] of [[70, 180, 0.8], [340, 176, 0.7], [-60, 200, 0.95], [-210, 176, 0.7], [-330, 210, 1], [470, 206, 0.9], [610, 176, 0.7], [740, 212, 1]]) bigtree(X, Y, z, now);
    },
    raise({ s, now }) {
      const F = 168, k = ramp(s, 1.2, 5.6); wild(F, { n: 40 }); above(0.95 * k, 214, 240); path([[120, F], [138, 250], [292, 250], [310, F]]); g.closePath(); fill('#090d1a'); ink(CLAYLINE, 0.95, 1.5); for (let n = 1; n < 5; n++) { seg(120 + n * 4, F + n * 17, 134 + n * 4, F + n * 17 + 3, CLAYLINE, 0.6, 1); seg(310 - n * 4, F + n * 17, 296 - n * 4, F + n * 17 + 3, CLAYLINE, 0.6, 1); } for (const [n, [x, d]] of [[162, 34], [190, 66], [216, 92], [244, 60], [270, 38]].entries()) { const q = cl(k * 1.5 - n * 0.1), y = lerp(238 - (n % 2) * 5, F - d, q); if (q > 0.03) { const G = g.createLinearGradient(0, y, 0, 240); G.addColorStop(0, `rgba(${LAMP},0.22)`); G.addColorStop(1, `rgba(${LAMP},0)`); g.fillStyle = G; path([[x - 3, y], [x + 3, y], [x + 6, 240], [x - 6, 240]]); g.closePath(); g.fill(); } soul(x, y, 6.4, LAMP, now, { a: lerp(0.5, 1, q) }); } soul(72, 160, 8.5, GOLD, now, { talk: 1 - 0.5 * k });
    },
    pull({ s, now }) {
      const F = 150, k = ramp(s, 1, 3), u = ramp(s, 3, 6.8); wild(F, { n: 40 }); above(0.8 * u, 236, 226); path([[180, F], [192, 262], [300, 262], [316, F]]); g.closePath(); fill('#090d1a'); ink(CLAYLINE, 0.95, 1.6); for (let r = 0; r < 7; r++) for (const e of [-1, 1]) stone(248 + e * (66 - r * 1.4) + (e > 0 ? 3 : -3), F + 8 + r * 15, 8.5, r * 3 + e + 5); for (let n = 0; n < 12; n++) { g.beginPath(); g.moveTo(194 + n * 9, 246 + (n % 3) * 5); g.quadraticCurveTo(200 + n * 9, 242 + (n % 3) * 5, 206 + n * 9, 247 + (n % 3) * 5); ink('150,112,92', 0.8, 1.2); }
      // 坑里的红光，被一根绳子慢慢拉上来，出了坑颜色也变了
      const y = lerp(236, F - 24, u); for (const [lw, c] of [[3.4, '70,48,40'], [1.6, CLAYLINE]]) { g.beginPath(); g.moveTo(116, 140); g.quadraticCurveTo(200, F - 44, 236, F - 40); ink(c, 1, lw); beam(236, F - 40, 236, y - 10, k, `${c}`, 1, lw); } if (k > 0.9) { ell(236, y, 14, 5.4); ink(CLAYLINE, 1, 2); } seg(236, F - 40, 236, F - 46, CLAYLINE, 0, 1); path([[214, F + 2], [234, F - 46], [240, F - 46], [260, F + 2]]); ink('122,80,52', 1, 4.4); seg(222, F - 16, 252, F - 16, '122,80,52', 1, 3.4); soul(236, y, 8, RED, now, { a: 1 - 0.75 * ramp(s, 5.6, 7.2) }); light(236, y, 8, LAMP, ramp(s, 5.6, 7.2)); soul(104, 142, 9.5, GOLD, now); glow(104, 142, 60, 46, HOLY, 0.6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
