// 《中庸》第 32 章的画面：最真诚的人理顺人伦、立起根本、懂得天地怎样养育万物，不靠别的；他的仁、他的深、他的广；同样通达天德的人才认得他。
// 最真诚的人（诚）= 不灭的金光；别人 = 蓝白光，心里一小点金；父 = 橙，君 = 紫加小冠，妻 = 淡粉，兄 = 青。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, LEAF, ORA, RIPE, RND, mod, tools } from './doctrine-of-the-mean-2.js';

export const BEATS = [
  { at: '才能理顺天下最大的纲常', set: 'warp', dur: 8, p: {} },
  { at: '立起天下最大的根本', set: 'root', dur: 8, p: {} },
  { at: '化生、养育万物', set: 'moth', dur: 8.5, p: {} },
  { at: '哪里还需要依靠别的', set: 'lean', dur: 8, p: {} },
  { at: '他的仁爱那么恳切', set: 'care', dur: 8, p: {} },
  { at: '他的深沉像深渊', set: 'abyss', dur: 8, p: {} },
  { at: '他的广大像天', set: 'vast', dur: 8, p: {} },
  { at: '谁能了解他呢', set: 'know', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const WOOD = '214,178,130', ROSE = '250,196,206', TEAL = '112,214,206';

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, seg, sky } = K;
  const { bez, bowl, dim, glow, ground, home, hut, king, lamp, land, line, mat, millet, one, part, pot, sage, tree, tuft, village } = tools(K);
  const person = (x, y, r, c, a = 1) => { glow(x, y, r * 6, r * 6, c, 0.32 * a); light(x, y, r, c, a); };
  /** 桑叶：叶柄在原点，叶尖朝右 */
  const leaf = (x, y, r, k, a = 1) => at(x, y, r, () => dim(a, () => { g.scale(k, k); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(8, -22, 34, -22, 52, 0); g.bezierCurveTo(34, 20, 8, 20, 0, 0); g.closePath(); fill('#1f4a48'); ink(LEAF, 0.95, 1.3); seg(0, 0, 48, 0, LEAF, 0.7, 1); for (let n = 1; n < 5; n++) for (const e of [-1, 1]) seg(n * 9, 0, n * 9 + 9, e * (12 - n), LEAF, 0.5, 0.8); }));
  return {
    /** 五根丝线，一头一个人：起先缠成一团，他从左走到右，走过的地方一根一根理直 */
    warp({ s, now }) {
      const F = 250, k = ramp(s, 0.6, 7), X = lerp(74, 326, k); land(F); village(F, now, 260, 0.5);
      // 两根绷线的木柱，底下有石头压着
      for (const x of [84, 316]) { g.beginPath(); g.rect(x - 5, 66, 10, F - 60); fill('#54402c'); ink(WOOD, 0.95, 1.3); seg(x - 1, 76, x - 1, F - 4, WOOD, 0.35, 0.8); for (const [d, z] of [[-11, 8], [10, 9], [0, 7]]) { ell(x + d, F + 4, z, z * 0.7); fill('#2b3a62'); ink(PALE, 0.9, 1.1); } }
      const C = [[ORA, LAMP], [KING, LAMP], [LAMP, ROSE], [TEAL, LAMP], [LAMP, LAMP]];
      C.forEach(([a, b], n) => { const y = 92 + n * 33, P = []; for (let x = 84; x <= 316; x += 2) { const loose = cl((x - X) / 26 + 0.1) * Math.sin(Math.PI * cl((x - 84) / 232)) ** 0.6, w = Math.sin(now * 0.9 + n) * 0.08; P.push([x + loose * 34 * Math.sin(x * 0.085 + n * 1.9 + w), lerp(y, 158 + 66 * Math.sin(x * 0.047 + n * 2.3 + w) + 14 * Math.sin(x * 0.16 + n), loose)]); }
        path(P); ink('20,24,40', 0.9, 5); path(P); ink(['236,150,110', '190,160,240', '240,190,206', '130,214,206', '180,206,250'][n], 0.95, 2.2); const S = P.filter(([x]) => x <= X); if (S.length > 1) { path(S); ink(GOLD, 0.95, 2.2); } for (const x of [84, 316]) { ell(x, y, 6.6, 3.6); ink(GOLD, 0.95, 1.6); }
        const lit = 0.25 + 0.6 * ramp(k, 0.86, 1); for (const [x, c] of [[54, a], [346, b]]) { if (c === KING) king(x, y, 6.6, now); else if (c === LAMP) one(x, y, 6.6, lit); else person(x, y, 6.8, c); } });
      // 理直了就能织：纬线一道一道穿过去，织出一幅布
      for (let n = 0; n < 34; n++) { const x = 101 + n * 6, q = ramp(s, 2.6 + n * 0.13, 3.1 + n * 0.13); if (q > 0) { const P = []; for (let y = 86; y <= lerp(86, 230, q); y += 6) P.push([x + (((y - 86) / 6 + n) % 2 ? 1.4 : -1.4), y]); path(P); ink(n % 5 === 2 ? ORA : RIPE, 0.9, 2.6); } }
      glow(X, 158, 40, 110, GOLD, 0.5); sage(X, 158, 9.5, now); for (let n = 0; n < 5; n++) seg(X, 158, X + 3, 92 + n * 33, GOLD, 0.5 * (1 - k), 1.1);
    },
    /** 一棵歪倒的树：根往深处扎，树就立起来了，一村人都在底下 */
    root({ s, now }) {
      const F = 164, k = ramp(s, 0.5, 5.2), up = ramp(s, 1.6, 6.4), big = lerp(0.62, 1, up); sky(1); hills(F, L, R, 0.9); { const q = g.createLinearGradient(0, F, 0, 300); q.addColorStop(0, '#2b243a'); q.addColorStop(1, '#130f1c'); g.fillStyle = q; g.fillRect(L, F, R - L, 600); } seg(L, F, R, F, PALE, 0.9, 1.3); for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n]; ell(L + a * (R - L), F + 9 + b * 120, 1 + c * 3, 0.8 + c * 1.4); ink('190,160,140', 0.22, 0.7); }
      for (const [x, q] of [[60, 0.9], [118, 0.75], [284, 0.75], [342, 0.9], [-50, 0.9], [-170, 1], [-300, 0.9], [452, 0.9], [570, 1], [700, 0.9]]) hut(x, F + 2, q, 0.2 + 0.7 * up);
      // 根
      for (let n = 0; n < 9; n++) { const e = (n - 4) / 4, P = bez(200 + e * 7, F, 200 + e * 60, F + 34 + (1 - Math.abs(e)) * 40, 200 + e * 150, F + 58 + (1 - Math.abs(e)) * 62, 40).map(([a, b], m) => [a + Math.sin(m * 0.5 + n * 2) * 4 * Math.sin((m / 40) * Math.PI), b + Math.sin(m * 0.4 + n) * 4 * Math.sin((m / 40) * Math.PI)]), q = lerp(0.14, 1, k), S = part(P, q); path(S); ink(GOLD, 0.22, n === 4 ? 11 : 7); path(S); ink(GOLD, 0.95, n % 2 ? 1.6 : 2.8); if (q > 0.5) for (const m of [16, 26]) if (m < q * 40) { const [a, b] = P[m]; path(bez(a, b, a + e * 14, b + 12, a + e * 26 + 5, b + 24, 10).slice(0, Math.max(2, Math.round((q - 0.4) * 17)))); ink(GOLD, 0.7, 1.1); } }
      // 树身：从歪着到立直
      at(200, F + 1, lerp(0.62, 0, up) + Math.sin(now * 0.9) * 0.008, () => { g.scale(big, big); g.beginPath(); g.moveTo(-10, 2); g.quadraticCurveTo(-5, -20, -5, -62); g.lineTo(5, -62); g.quadraticCurveTo(5, -20, 11, 2); g.closePath(); fill('#54402c'); ink(WOOD, 0.95, 1.4); for (const q of [-2, 2]) seg(q, -4, q * 0.7, -58, WOOD, 0.4, 0.8); for (const [a, b] of [[-34, -76], [34, -78], [0, -98]]) seg(0, -60, a, b, WOOD, 0.95, 5); for (const [dx, dy, r] of [[-46, -72, 24], [46, -74, 24], [-22, -92, 27], [24, -94, 28], [0, -112, 25]]) { ell(dx, dy, r, r * 0.86); fill('#1b3d48'); ink(LEAF, 0.95, 1.3); g.beginPath(); g.arc(dx, dy, r * 0.62, 0.2, 1.9); ink(LEAF, 0.45, 0.8); } });
      glow(200, F + 26, 60 + 120 * k, 40 + 40 * k, GOLD, 0.5); sage(200, F + 24, 9.5, now); for (const [x, y] of [[92, -8], [150, -7], [248, -7], [312, -8]]) one(x, F + y, 4.6, 0.2 + 0.75 * up);
    },
    /** 桑枝上：一条蚕吃着叶子往前爬，结成茧，又化成蛾飞起来；底下的谷子一起长高 */
    moth({ s, now }) {
      const F = 236, go = ramp(s, 0.2, 2.8), co = ramp(s, 2.8, 4.4), out = ramp(s, 5, 7.8), Y = (x) => 150 - (x - 60) * 0.12 + Math.sin(x * 0.02) * 5; land(F); village(F, now, 250, 0.5); glow(200, 110, 230, 130, GOLD, 0.16 + 0.14 * out);
      { const P = []; for (let x = -10; x <= 372; x += 8) P.push([x, Y(x)]); path([[-34, 184], [-24, 162], ...P]); ink('84,64,44', 1, 9); path([[-34, 184], [-24, 162], ...P]); ink(WOOD, 0.75, 1.4); } for (const [x, r, q] of [[20, -0.9, 0.9], [84, 0.7, 0.85], [150, -0.7, 1], [262, 0.6, 1], [300, -0.75, 0.95], [366, 0.05, 1]]) leaf(x, Y(x), r + Math.sin(now * 0.9 + x) * 0.03, q);
      const X = lerp(40, 206, go), y = Y(X) - 9; if (co < 1) dim(1 - co, () => { for (let n = 8; n >= 0; n--) { const x = X - n * 6.4, h = Math.abs(Math.sin(now * 3 * (go < 1 ? 1 : 0.2) - n * 0.7)) * 3.4; ell(x, Y(x) - 9 - h, 6.2, 6.4); fill('#dfe3ea'); ink(PALE, 0.95, 1); } ell(X + 5, y - 1, 4.6, 4.8); fill('#b99a70'); ink(WOOD, 1, 0.9); });
      const cx = 182, cy = Y(182) - 15; if (co > 0) dim(co, () => { ell(cx, cy, 27, 14, -0.1); fill('#e6dfc8'); ink(GOLD, 0.95, 1.4); for (let n = 0; n < 9; n++) { ell(cx + Math.sin(n * 2.1) * 3, cy, 25 - n * 2.3, 13 - n * 1.1, -0.1 + Math.sin(n * 1.7) * 0.24); ink('170,150,110', 0.5, 0.7); } if (out > 0) { ell(cx + 25, cy - 3, 5.4, 6.6); fill('#1a1420'); ink(GOLD, 0.9, 1); } });
      if (out > 0.02) { const mx = lerp(cx + 26, 270, out), my = lerp(cy - 4, 66, out) - Math.sin(Math.PI * out) * 12, w = 0.7 + 0.3 * Math.sin(now * (out < 1 ? 12 : 3)), z = lerp(0.45, 1.15, out); glow(mx, my, 60, 50, GOLD, 0.5); at(mx, my, 0.2, () => { g.scale(z, z); for (const e of [-1, 1]) { g.save(); g.scale(e * w, 1); g.beginPath(); g.moveTo(2, -4); g.quadraticCurveTo(20, -26, 42, -20); g.quadraticCurveTo(40, -4, 24, 2); g.quadraticCurveTo(28, 14, 17, 21); g.quadraticCurveTo(6, 16, 2, 6); g.closePath(); fill('#ece4cf'); ink(GOLD, 0.95, 1.2); for (const [a, b] of [[36, -17], [32, -5], [18, 14]]) seg(4, 0, a, b, '170,150,110', 0.6, 0.8); g.restore(); } ell(0, 0, 4.4, 13); fill('#cdbf9c'); ink(GOLD, 1, 1.1); for (const e of [-1, 1]) for (let n = 0; n < 5; n++) seg(e * (2 + n * 2), -12 - n * 2, e * (5 + n * 2), -13 - n * 1.2, GOLD, 0.9, 1); }); }
      const up = ramp(s, 0.6, 7.6); for (let n = 0; n < 20; n++) { const x = 14 + n * 19.6; if (Math.abs(x - 78) < 22) continue; if (up < 0.35) tuft(x, F + 30 + (n % 2) * 10, 0.4 + up * 1.6, now, 0.9); else millet(x, F + 30 + (n % 2) * 10, 0.35 + up * 0.8, now); } sage(78, F + 22, 9.5, now);
    },
    /** 撑着他的木杆、绳子一样一样倒下去，光还在原来的地方，反而更亮 */
    lean({ s, now }) {
      const F = 232, X = 200, Y = 150, D = [0, 1.3, 2.9, 4.5], f = D.map((t) => ramp(s, t, t + 0.9)), k = ramp(s, 1.2, 7); land(F); village(F, now, 215, 0.3 + 0.6 * k); glow(X, Y, 70 + 230 * k, 60 + 130 * k, GOLD, 0.35 + 0.35 * k);
      tree(38, F + 2, 1.3, now); tree(366, F + 2, 1.2, now);
      // 三根撑着的木杆，往外倒
      [[-74, -1, 1], [58, 1, 2], [8, 0.6, 3]].forEach(([dx, e, n]) => { const a0 = Math.atan2(X - (X + dx), F + 10 - (Y + 9)), a = lerp(a0, [0, -1.5, 1.52, -1.6][n], f[n] * f[n]), len = Math.hypot(dx, F + 1 - Y); at(X + dx, F + 10 + [0, 0, 4, 32][n] * f[n], a, () => { path([[-4, 0], [-3, -len], [3, -len], [4, 0]]); g.closePath(); fill('#54402c'); ink(WOOD, 0.95, 1.3); for (const [q, w] of [[0.3, 7], [0.62, -6]]) seg(0, -len * q, w, -len * q - 6, WOOD, 0.95, 2); }); if (f[n] > 0.8 && f[n] < 1) for (let q = 0; q < 6; q++) { const [p, r] = RND[n * 9 + q]; ell(X + dx + (dx < 0 ? -1 : 1) * (30 + p * 70), F + 6 - r * 12, 2, 2); fill(`rgba(${PALE},0.6)`); } });
      sage(X, Y, 11.5, now); for (const x of [96, 134, 262, 300]) one(x, F + 34, 5.6, 0.2 + 0.7 * k);
    },
    /** 有人病倒在席上，光很弱；他坐到旁边，一碗热汤递过去，那人的光慢慢亮起来 */
    care({ s, now }) {
      const F = 230, come = ramp(s, 0.3, 2.4), give = ramp(s, 2.6, 4), warm = ramp(s, 3.8, 7.2); land(F); village(F, now, 215, 0.4); home(200, F, 128, 114); lamp(100, F, 26, 1, now); pot(306, F - 2, 26); mat(254, F - 3, 46); const x = lerp(-10, 176, come), bx = lerp(x + 21, 220, give);
      glow(238, F - 22, 40 + 100 * warm, 34 + 54 * warm, GOLD, 0.65 * warm); ell(288, F - 7, 13, 5); fill('#4a4330'); ink(WOOD, 0.95, 1.2); one(lerp(284, 262, warm), F - 14 - 14 * warm, 10, 0.08 + 0.92 * warm, 0.38 + 0.62 * warm); { const h = 15 - 7 * warm; g.beginPath(); g.moveTo(206, F + 2); g.quadraticCurveTo(214, F - h, 238, F - h); g.quadraticCurveTo(262, F - h - 2, 272, F - 3); g.lineTo(276, F + 5); g.lineTo(206, F + 5); g.closePath(); fill('#7a3f34'); ink(ORA, 0.95, 1.3); for (const x of [222, 238, 254]) { g.beginPath(); g.moveTo(x, F - h + 2); g.quadraticCurveTo(x - 4, F - 3, x + 1, F + 4); ink(ORA, 0.55, 0.9); } seg(207, F + 2, 275, F + 2, GOLD, 0.9, 1.6); }
      bowl(bx, F - 3 - Math.sin(Math.PI * give) * 12, 11, 0.8, 1, now); sage(x, F - 19, 10.5, now); for (const [a, b] of [[292, 14], [318, 20]]) one(a, F + b, 5.4, 0.2 + 0.7 * warm);
    },
    /** 深渊：放下一根系着石头的绳子，一层一层往下，绳子放完了还没有到底，底下有金光 */
    abyss({ s, now }) {
      const k = ramp(s, 0.5, 7.2), v = 360 * k, W = 118 - v; sky(1); if (W > -120) { hills(W, L, R, 1); }
      { const q = g.createLinearGradient(0, W, 0, W + 560); q.addColorStop(0, '#2c5c94'); q.addColorStop(0.35, '#173358'); q.addColorStop(0.7, '#0a1530'); q.addColorStop(1, '#070b1a'); g.fillStyle = q; g.fillRect(L, W, R - L, 1100); } if (W > -20) { seg(L, W, R, W, LAMP, 0.95, 1.5); }
      // 两边的石壁
      for (const e of [-1, 1]) { const P = []; for (let n = 0; n <= 22; n++) { const y = W - 16 + n * 27, [a] = RND[n + (e > 0 ? 40 : 70)]; P.push([200 + e * (lerp(178, 104, cl(n / 22)) + a * 22), y]); } path([[200 + e * 700, W - 16], ...P, [200 + e * 700, W + 640]]); g.closePath(); fill('#17223f'); path(P); ink(PALE, 0.75, 1.4); P.forEach(([x, y], n) => { for (let m = 0; m < 5; m++) seg(x + e * (8 + m * 26), y + 4 + m * 3, x + e * (26 + m * 28), y + 8 + m * 4, PALE, 0.26 - m * 0.035, 0.8); }); }
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 120], y = W + 14 + b * 170; seg(110 + a * 180 + Math.sin(now * 0.5 + n) * 4, y, 122 + a * 180 + c * 10, y, LAMP, 0.4 * (1 - b), 0.9); }
      for (const [x, y, z, d] of [[140, 60, 1, 1], [262, 96, 0.9, -1], [160, 150, 0.8, 1], [256, 400, 0.9, -1], [142, 452, 1, 1], [250, 500, 0.7, 1]]) at(x + Math.sin(now * 0.4 + y) * 12, W + y, 0, () => { g.scale(z * d, z); const w = Math.sin(now * 6 + x) * 3; g.beginPath(); g.moveTo(16, 0); g.quadraticCurveTo(4, -9, -12, 0); g.lineTo(-22, -7 + w); g.lineTo(-19, 0); g.lineTo(-22, 7 + w); g.lineTo(-12, 0); g.quadraticCurveTo(4, 9, 16, 0); g.closePath(); fill('#31557e'); ink(LAMP, 0.9, 1.1); });
      const B = W + 516 + 20; glow(200, B, 260, 190, GOLD, 0.75 * k); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 200], y = W + 330 + b * 260, t = mod(now * 0.06 + c, 1); ell(112 + a * 176, y - t * 26, 0.8 + c * 1.4, 0.8 + c * 1.4); fill(`rgba(${GOLD},${0.9 * b * Math.sin(Math.PI * t) + 0.1 * b})`); }
      // 绳子和石头：放得和镜头一样快
      const Y = lerp(W + 22, 156, ramp(s, 0.5, 1.6)); seg(208, W - 40, 208, Y - 12, WOOD, 0.95, 1.6); for (let y = W; y < Y - 14; y += 26) seg(205.6, y, 210.4, y + 2, GOLD, 0.95, 2); g.beginPath(); g.moveTo(193, Y - 2); g.bezierCurveTo(192, Y - 15, 212, Y - 17, 221, Y - 7); g.bezierCurveTo(227, Y + 6, 214, Y + 12, 203, Y + 10); g.quadraticCurveTo(194, Y + 9, 193, Y - 2); g.closePath(); fill('#4a5270'); ink(PALE, 1, 1.4); path([[208, Y - 14], [205, Y - 3], [207, Y + 10]]); ink(WOOD, 0.95, 1.6);
      if (W > -30) { path([[150, W + 10], [156, W - 4], [260, W - 4], [266, W + 10]]); g.closePath(); fill('#4a3b2c'); ink(WOOD, 0.95, 1.3); one(228, W - 14, 6.5, 0.4); }
    },
    /** 从一个村子往后退，退到只剩底下一条地平线，头顶全是天 */
    vast({ s, now }) {
      const k = ramp(s, 0.4, 7.2), z = lerp(1.25, 0.2, k), F = lerp(226, 272, k); sky(1.1); glow(200, F, 120 + 500 * k, 60 + 260 * k, GOLD, 0.34 + 0.2 * k);
      for (let n = 0; n < 150; n++) { const [a, b, c, d] = RND[n + 30], r = (30 + n * 3.6) * lerp(1.7, 1, k), t = b * TAU + now * 0.02, x = 200 + Math.cos(t) * r, y = lerp(20, 96, k) + Math.sin(t) * r; if (y > F - 8) continue; ell(x, y, 0.7 + d * 1.2, 0.7 + d * 1.2); fill(`rgba(${n % 3 ? LAMP : GOLD},${(0.5 + 0.5 * c) * k})`); const len = 0.08 + c * 0.2; if (20 + Math.sin(t - len) * r < F - 60) { g.save(); g.beginPath(); g.rect(L, -400, R - L, F + 392); g.clip(); g.beginPath(); g.arc(200, lerp(20, 96, k), r, t - len, t); ink(n % 3 ? LAMP : GOLD, 0.8 * k, 1.3); g.restore(); } }
      g.save(); g.translate(200, F); g.scale(z, z); g.translate(-200, 0); const l = 200 + (L - 200) / z, r = 200 + (R - 200) / z; g.fillStyle = '#111a33'; g.fillRect(l, 0, r - l, 900); path([[l, 0], [r, 0]]); ink(PALE, 0.9, 1.2 / z); for (let n = -9; n <= 9; n++) { const x = 200 + n * 92 + 46; hut(x, 2, 1, 0.9); tree(x + 46, 2, 1 + RND[n + 20][0] * 0.4, now); } g.restore();
      sage(200, F - 12 * z - 3, lerp(12, 6, k), now); for (let n = 0; n < 5; n++) { const x = mod(n * 26 + now * 9, 640) - 60, y = 62 + Math.abs(n - 2) * 9; path([[x - 6, y - 3], [x, y], [x + 6, y - 3 + Math.sin(now * 5 + n)]]); ink(LAMP, 0.8 * k, 1.2); }
    },
    /** 路上的人一个一个从坡下走过去，没有停；有一个人走上来，心里的金光长得和他一样亮，两个人对面坐下 */
    know({ s, now }) {
      const F = 236, H = (x) => F - 74 * Math.exp(-(((x - 214) / 88) ** 2)), k = ramp(s, 0.8, 5), same = ramp(s, 3.6, 7); land(F); village(F, now, 235, 0.5); const P = []; for (let x = L; x <= R; x += 8) P.push([x, H(x)]); path([...P, [R, F + 10], [L, F + 10]]); g.closePath(); fill('#17223f'); path(P.filter(([x]) => x > -30 && x < 460)); ink(PALE, 0.85, 1.4); for (let n = 1; n < 6; n++) { path(P.filter(([x]) => x > 40 && x < 390).map(([x, y]) => [x, Math.min(F, y + n * 9)])); ink(PALE, 0.2, 0.7); } tree(214, H(214) + 2, 2, now); tree(338, H(338) + 2, 0.9, now); line(() => F + 36, L, R, 0.5, 1.8);
      for (let n = 0; n < 13; n++) { const x = L + mod(n * 97 + RND[n][0] * 40 + now * 17, R - L); one(x, F + 26 + (n % 3) * 10, 5.6, 0.1); }
      const x0 = 264, x = lerp(30, 136, k), y = k < 0.2 ? lerp(F + 26, H(x) - 11, k * 5) : H(x) - 11; mat(136, H(136) + 3, 20); mat(264, H(264) + 3, 20); glow(214, H(214) - 12, 60 + 110 * same, 50 + 50 * same, GOLD, 0.5); sage(x0, H(x0) - 14, 10.5, now); light(x, y, 10, LAMP, 0.85 * (1 - same)); if (same > 0) sage(x, y - 2, lerp(4, 10.5, same), now, same); if (same > 0.3) for (let n = 1; n < 12; n++) { const t = n / 12; if (t < same * 1.1) { ell(lerp(x, x0, t), H(214) - 20 - Math.sin(Math.PI * t) * 9, 1.8, 1.8); fill(`rgba(${GOLD},${0.6 + 0.4 * Math.sin(now * 3 - n)})`); } } for (let q = 50; q < x - 14; q += 13) { ell(q, H(q) + 1, 2, 1.2); fill(`rgba(${LAMP},0.75)`); }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
