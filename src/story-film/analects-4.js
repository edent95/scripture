// 《论语》第四篇的画面：二十六段话，一段一个意思（两层意思的拆成两刻）。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子、君子、仁 = 金；学生和一般人 = 蓝白；父母、祖先 = 橙；君主 = 紫；装出来的、怕丢脸 = 粉；过错、怨恨 = 红。
// 心里有了（仁、明白、恭敬）= 整点光变成金的；没有 = 光点发暗。朝南看：画面左边是东，太阳从左边升、往右边落。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, mod, props } from './analects-kit.js';

export const BEATS = [
  { at: '挑选住处', set: 'hamlet', dur: 7.5, p: {} },
  { at: '不能长久过穷困的日子', set: 'stay', dur: 8, p: {} },
  { at: '只有有仁德的人', set: 'fair', dur: 7.5, p: {} },
  { at: '真的立志', set: 'aim', dur: 7, p: {} },
  { at: '人人都想要的', set: 'crook', dur: 8, p: {} },
  { at: '连吃一顿饭的工夫', set: 'keep', dur: 7.5, p: {} },
  { at: '没有什么比仁更高', set: 'above', dur: 7, p: {} },
  { at: '在一天里把力气', set: 'effort', dur: 7.5, p: {} },
  { at: '各有各的类型', set: 'faults', dur: 7.5, p: {} },
  { at: '早上明白了道', set: 'dawnroad', dur: 8, p: {} },
  { at: '穿得差、吃得差', set: 'shabby', dur: 7.5, p: {} },
  { at: '没有一定要怎样做的', set: 'gates', dur: 8, p: {} },
  { at: '田地家产', set: 'minds', dur: 8, p: {} },
  { at: '招来很多怨恨', set: 'grab', dur: 7, p: {} },
  { at: '还有什么难的呢', set: 'bridge', dur: 7.5, p: {} },
  { at: '站得住脚的本领', set: 'ram', dur: 7.5, p: {} },
  { at: '没人了解自己', set: 'worth', dur: 7.5, p: {} },
  { at: '从头到尾贯穿起来', set: 'thread', dur: 7.5, p: {} },
  { at: '孔子出去以后', set: 'strands', dur: 8, p: {} },
  { at: '君子懂得的是义', set: 'found', dur: 7.5, p: {} },
  { at: '向他看齐', set: 'level', dur: 7.5, p: {} },
  { at: '在心里反省自己', set: 'basin', dur: 7.5, p: {} },
  { at: '委婉地劝', set: 'remon', dur: 8, p: {} },
  { at: '确定的去处', set: 'trip', dur: 7.5, p: {} },
  { at: '父亲留下的做法', set: 'unchanged', dur: 8, p: {} },
  { at: '不能不记在心里', set: 'years', dur: 7.5, p: {} },
  { at: '说了却做不到', set: 'unsaid', dur: 7.5, p: {} },
  { at: '是很少的', set: 'potter', dur: 7.5, p: {} },
  { at: '做事勤快一点', set: 'plant', dur: 7, p: {} },
  { at: '不会孤单', set: 'neigh', dur: 7.5, p: {} },
  { at: '招来羞辱', set: 'lord', dur: 7.5, p: {} },
  { at: '就会被疏远', set: 'friend', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const COLD = '132,146,176', SHELL = '236,226,196', DARK = '34,45,82';
/** 4.15 散着的竹简：[x, y, 斜多少] */
const LOOSE = Array.from({ length: 14 }, (_, n) => [112 + RND[n + 30][0] * 176, 62 + RND[n + 30][1] * 92, (RND[n + 30][2] - 0.5) * 2.6]);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, bale, spokes, dawn, rage, shout } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, home, hall, mat, slip, desk, bowl, lamp } = props(K);
  const heart = (x, y, r, k) => { if (k <= 0.01) return; light(x, y, r, GOLD, cl(k)); };
  const person = (x, y, r, k = 0, a = 1) => { light(x, y, r, LAMP, a); if (a > 0.5) heart(x, y, r, k); };
  const FAR = [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]];
  const stage = (now, F, trees = FAR, clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const flow = (P, now, k, c, n = 3, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  /** 一条土路：粗的暗线，两边细边（中间不画虚线） */
  const track = (P, w = 11, a = 1) => { path(P); ink(PALE, 0.4 * a, w + 1.6); path(P); ink(DARK, 1, w); };
  const band = (y0, y1) => { path([[L, y0], [R, y0], [R, y1], [L, y1]]); g.closePath(); fill('#26325a'); seg(L, y0, R, y0, PALE, 0.6, 1); seg(L, y1, R, y1, PALE, 0.6, 1); };
  /** 一串贝（当时的钱），顶在 (x, y)，往下挂 n 枚 */
  const cowries = (x, y, n, a = 1) => { if (a <= 0.02) return; seg(x, y, x, y + n * 5 + 2, PALE, 0.7 * a, 0.7); for (let m = 0; m < n; m++) { ell(x, y + 4 + m * 5, 2.7, 2.1); fill(`rgba(${SHELL},${cl(a)})`); seg(x - 1.7, y + 4 + m * 5, x + 1.7, y + 4 + m * 5, '90,80,60', a, 0.6); } };
  /** 一卷布 */
  const cloth = (x, y, w, a = 1) => dim(a, () => { g.beginPath(); g.roundRect(x - w / 2, y - 7, w, 7, 3); fill('#3a4a78'); ink(PALE, 0.9, 1); ell(x + w / 2 - 1.5, y - 3.5, 2, 3.5); ink(PALE, 0.8, 0.8); });
  /** 鼎：三足两耳，足尖在 (x, y) */
  const ding = (x, y, k, a = 1) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, 0, 13]) seg(e, -13, e * 1.1, 0, GOLD, 1, 3); g.beginPath(); g.moveTo(-18, -32); g.bezierCurveTo(-19, -7, 19, -7, 18, -32); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.3); seg(-21, -32, 21, -32, GOLD, 1, 2.2); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 15 - 2.5, -41, 5, 8); ink(GOLD, 1, 1.3); } for (let q = -12; q <= 12; q += 6) ring(q, -25, 1.8, GOLD, 0.7, 0.8); }));
  /** 粮食堆，底边中点在 (x, y) */
  const grain = (x, y, w, k) => { if (k <= 0.04) return; const h = w * 0.62 * k; g.beginPath(); g.moveTo(x - w * k, y); g.quadraticCurveTo(x - w * 0.3 * k, y - h * 0.9, x, y - h); g.quadraticCurveTo(x + w * 0.3 * k, y - h * 0.9, x + w * k, y); g.closePath(); fill('#a8823c'); ink(GOLD, 1, 1.2); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 200], v = b * b, q = (a * 2 - 1) * w * k * (1 - v) * 0.8; ell(x + q, y - 1.5 - v * h * 0.86, 1.5, 0.9, a * 3); fill('#ffe2a0'); } };
  /** 两根柱一根横梁的门，门槛中点在 (x, y) */
  const gate = (x, y, w, h) => { for (const e of [-1, 1]) seg(x + e * w, y, x + e * w, y - h, PALE, 0.95, 3.2); seg(x - w - 6, y - h + 3, x + w + 6, y - h + 3, PALE, 0.95, 3.6); seg(x - w - 3, y - h + 10, x + w + 3, y - h + 10, PALE, 0.5, 1.2); };
  /** 篱笆：一段编起来的矮栅 */
  const fence = (x0, x1, y) => { for (let x = x0; x <= x1; x += 9) seg(x, y, x, y - 15, PALE, 0.6, 1.3); for (const q of [-5, -11]) seg(x0, y + q, x1, y + q, PALE, 0.4, 0.8); };
  /** 屋里：墙、柱、梁 */
  const room = (F, now) => { sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L + 30; x < R; x += 132) { g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); seg(L, 38, R, 38, PALE, 0.25, 0.8); ground(F); for (const x of [-296, -164, 548, 680]) lamp(x, F + 4, 66, 1, now); };
  /** 一捆割下来的庄稼，底在 (x, y) */
  const sheaf = (x, y, a = 1) => dim(a, () => { for (let m = -3; m <= 3; m++) { seg(x + m * 1.3, y, x + m * 3.4, y - 30, GOLD, 0.9, 1); ell(x + m * 3.6, y - 32, 1.4, 2.6, m * 0.12); fill('#ffe2a0'); } seg(x - 5, y - 12, x + 5, y - 12, PALE, 0.95, 1.8); });
  /** 说出口的话：一条波纹线 */
  const wave = (x0, x1, y, now, c, a, amp = 3.4) => { if (x1 - x0 < 2 || a <= 0.01) return; const m = Math.max(2, Math.ceil((x1 - x0) / 4)); path(Array.from({ length: m + 1 }, (_, n) => { const x = lerp(x0, x1, n / m); return [x, y + Math.sin(x * 0.2 - now * 2.4) * amp]; })); ink(c, a, 1.6); };

  return {
    hamlet({ s, now }) {
      const F = 192, come = ramp(s, 0.2, 2.4), turn = ramp(s, 3.2, 5.4), k = ramp(s, 5.2, 7.2); stage(now, F, [[-330, 1.6], [640, 1.5], [770, 1.8]]); moon(352, 30, 0.75);
      // 右边远处那个村子：窗是暗的，各家不来往
      for (const [x, z] of [[322, 0.46], [356, 0.52], [390, 0.44], [452, 0.5], [506, 0.46], [560, 0.52]]) hut(x, F - 1, z, 0.03, 0.75);
      const IN = bez(520, 262, 400, 262, 312, 244, 20), OFF = bez(312, 244, 338, 226, 352, F + 2, 12), NEAR = bez(312, 244, 286, 240, 258, 232, 12);
      track(OFF, 6, 0.6); track(IN, 11); track(NEAR, 11); track(bez(258, 232, 60, 246, L, 232, 20), 11);
      // 近处这个村子：窗都亮着，家家之间有来有往（金线）
      const H = [[-268, F + 6, 0.9], [-176, F + 10, 1], [-84, F + 6, 0.9], [8, F + 10, 1], [96, F + 5, 0.88], [182, F + 11, 1]];
      glow(100, F, 220, 70, GOLD, 0.3); for (const [x, y, z] of H) hut(x, y, z, 0.95);
      H.forEach(([x, y, z], n) => { if (n) { const [a, b] = H[n - 1], P = bez(a + 8, b + 4, (a + x) / 2, b + 30, x - 8, y + 4, 14); path(P); ink(GOLD, 0.75, 1.2); flow(P, now + n * 0.6, 1, GOLD, 2, 2); } person(x + 27 * z, y + 12, 5.4, 1); });
      bowl(54, F + 30, 5, 0.8, 1, now); jar(140, F + 22, 15); jar(-40, F + 24, 15);
      const [x, y] = turn > 0 ? along(NEAR, turn) : along(IN, come);
      if (come > 0.9 && turn < 1) { for (let n = 2; n < 12; n += 2) seg(...OFF[n], ...OFF[n + 1], COLD, 0.8 * (1 - turn), 1.2); }
      { const P = bez(196, F + 18, 226, F + 8, 258, 222, 12); line(P, k, GOLD, 0.85, 1.4); flow(P, now, k, GOLD, 2, 2); }
      bale(turn < 1 ? x + 12 : 274, turn < 1 ? y + 4 : 238, 15, 11, 1); person(x, y - 10, 7.5, k); ring(x, y - 10, 13, GOLD, k, 1.2);
    },

    stay({ s, now }) {
      const F = 214, a = ramp(s, 1, 2.4), b = ramp(s, 3.4, 4.6), w = ramp(s, 4.8, 7.2), A = [60, F - 22], S1 = [118, F - 12], S2 = [282, F - 18]; stage(now, F, [[-110, 1.6], [-250, 1.9], [540, 1.6], [660, 1.9], [770, 1.5]]);
      // 左：穷屋，薄席、半碗饭；右：富屋，满桌的饭、成罐的粮
      home(86, F, 64, 60); glow(86, F - 20, 70 * w, 50 * w, GOLD, 0.45 * w); mat(60, F - 5, 20); mat(118, F - 2, 15, PALE, 0.7); bowl(140, F - 1, 6, 0.3, 0, now);
      home(316, F, 72, 86); desk(330, F - 22, 30, 22); bowl(318, F - 22, 8, 0.95, 1, now); bowl(342, F - 22, 8, 0.95, 1, now); mat(282, F - 5, 20, PALE, 0.8); jar(374, F, 26); cowries(262, F - 78, 5); cowries(270, F - 78, 4); grain(470, F + 10, 30, 1); jar(510, F + 8, 24);
      // 没有仁德的那个：穷屋里坐不住，到了富屋里也坐不住
      const P1 = bez(...S1, 196, F + 50, ...S2, 24), P2 = bez(...S2, 250, F + 34, 204, F + 26, 16), [x, y] = b > 0 ? along(P2, b) : along(P1, a);
      const itch = a < 0.02 ? ramp(s, 0.1, 0.8) : a >= 1 && b < 0.02 ? 1 : b >= 1 ? 0.6 : 0, jx = Math.sin(now * 15) * 2 * itch, jy = Math.cos(now * 11) * 1.4 * itch;
      for (let n = 1; n < 24 * a; n += 2) { ell(...P1[n], 1.5, 1.5); fill(`rgba(${COLD},0.75)`); } for (let n = 1; n < 16 * b; n += 2) { ell(...P2[n], 1.5, 1.5); fill(`rgba(${COLD},0.75)`); }
      light(x + jx, y + jy, 7.5, COLD, 0.9); ring(x + jx, y + jy, 12, COLD, 0.6 * itch, 1);
      // 有仁德的：穷屋里坐得安稳；聪明的看出这样好，也走过来
      for (let n = 0; n < 3; n++) { ell(A[0], F - 5, 22 + n * 9, 6 + n * 2.6); ink(GOLD, 0.7 - n * 0.2, 1.1); } sage(...A, 9, now);
      const W = bez(-14, F + 26, 60, F + 44, ...S1, 20), [wx, wy] = along(W, w); if (w < 1) line(bez(wx, wy - 4, (wx + A[0]) / 2, wy - 44, A[0] + 6, A[1] - 4, 14), ramp(s, 4, 5), GOLD, 0.6, 1.1); person(wx, wy, 6.4, w * 0.55); ring(wx, wy, 11, GOLD, ramp(s, 6.6, 7.4), 1.1);
    },

    fair({ s, now }) {
      const F = 204, k1 = ramp(s, 0.4, 2.6), k2 = ramp(s, 3, 5), k3 = ramp(s, 5, 7), X = 200, Y = F + 6; stage(now, F, []);
      g.beginPath(); g.rect(L, F - 30, R - L, 30); fill('#1a2544'); seg(L, F - 30, R, F - 30, PALE, 0.7, 1.1); for (const q of [-22, -14, -7]) seg(L, F + q, R, F + q, PALE, 0.14, 0.5); for (const [x, z] of [[30, 1.3], [372, 1.2], [-120, 1.5], [-270, 1.3], [-380, 1.5], [520, 1.5], [660, 1.3], [780, 1.5]]) tree(x, F - 28, z, now);
      // 左边那个把自己的饭分给小的；右边那个抢小的手里的东西
      glow(84, F + 12, 60, 40, GOLD, 0.3 + 0.4 * k1); bowl(62, F + 28, 6.5, 0.8, 1, now); line(bez(84, F + 10, 70, F + 6, 52, F + 20, 8), 1, GOLD, 0.8, 1.2); light(46, F + 24, 4.6, LAMP, 1); person(88, F + 8, 8, 1);
      bale(336, F + 30, 15, 11, 1); for (let n = 0; n < 3; n++) { const t = mod(now * 0.6 + n / 3, 1); seg(350 - t * 16, F + 22, 346 - t * 16, F + 26, RED, 1 - t, 1.4); } light(358, F + 26, 4.6, LAMP, 0.6); light(318, F + 8, 8, LAMP, 0.75); light(318, F + 8, 4.4, RED, 0.8); rays(318, F + 8, 11, 17, 9, RED, 0.9, now * 0.3);
      mat(X, Y + 14, 26); glow(X, Y, 80, 60, GOLD, 0.3);
      // 有仁德的：喜欢的是好的那个（金线接过去），厌恶的是坏的那个（一道弧挡开）
      { const P = bez(X - 14, Y - 4, 150, Y - 46, 98, F + 2, 18); line(P, k1, GOLD, 0.95, 2); flow(P, now, k1, GOLD, 3, 2.2); ring(88, F + 8, 14, GOLD, k1, 1.2); }
      if (k2 > 0.01) { for (const e of [0, 5]) { g.beginPath(); g.arc(X, Y, 58 + e, -0.62 * k2, 0.62 * k2); ink(GOLD, k2 * (1 - e * 0.1), 2.4 - e * 0.2); } for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); seg(304 - t * 34, F + 2 + n * 6, 296 - t * 34, F + 2 + n * 6, RED, k2 * (1 - t), 1.5); } }
      sage(X, Y, 9.5, now);
      // 旁边一个平常的人：谁给他好处就喜欢谁（粉线）
      if (k3 > 0.01) dim(k3, () => { const P = bez(250, 246, 290, 250, 312, F + 16, 12); path(P); ink(PINK, 0.9, 1.4); flow(P, now, 1, PINK, 2, 2); cowries(262, 222, 3); light(246, 244, 6, LAMP, 0.8); ring(246, 244, 10.5, PINK, 0.8, 1.1); });
    },

    aim({ s, now }) {
      const H = 104, k = ramp(s, 0.6, 2.2), off = ramp(s, 1.8, 3.8), go = ramp(s, 2.4, 6.6), G = [330, 132]; sky(1); plane(H);
      for (const [x, y, z] of [[-90, 170, 1.3], [-240, 220, 1.7], [-360, 160, 1.2], [84, 150, 0.9], [470, 220, 1.7], [600, 160, 1.2], [740, 220, 1.6]]) tree(x, y, z, now);
      // 一条路弯弯地通到仁那里；路两边一条条岔出去的小路，尽头是坏事（红）
      const P = [...bez(-60, 256, 50, 270, 112, 236, 16), ...bez(112, 236, 176, 200, 236, 190, 16), ...bez(236, 190, 304, 180, 324, 146, 14)], a = 1 - off;
      track(bez(L, 240, -220, 262, -60, 256, 16), 12);
      for (const [i, ex, ey, cx, cy] of [[7, 34, 196, 30, 240], [14, 168, 266, 120, 262], [21, 128, 158, 150, 196], [29, 268, 240, 210, 232], [37, 222, 142, 236, 172], [43, 388, 196, 350, 196]]) { const [x, y] = P[i], Q = bez(x, y, cx, cy, ex, ey, 12); path(Q); ink('58,34,48', 1, 8); path(Q); ink(RED, 0.16 + 0.8 * a, 1.2); for (let m = 0; m < 5; m++) { const q = (m - 2) * 4.4; path([[ex + q, ey + 5], [ex + q * 1.6, ey - 9 - (m % 2) * 5]]); ink(RED, 0.3 + 0.6 * a, 1.1); } light(ex, ey - 2, 4.4, RED, 0.2 + 0.8 * a); }
      track(P, 12);
      glow(G[0], G[1], 84, 60, GOLD, 0.75); rays(G[0], G[1], 10, 16, 12, GOLD, 0.9, now * 0.1); light(G[0], G[1], 6, GOLD, 1); mat(G[0], G[1] + 16, 16, GOLD, 0.6);
      // 志向一立（金线接过去），不再往岔路上张望，顺着路一直走
      const u = lerp(0.1, 0.74, go), [x0, y0] = along(P, u), w = Math.sin(now * 1.9) * 13 * a, x = x0 + w * 0.5, y = y0 - 9 + w, r = lerp(8.5, 7, go);
      if (k > 0.01) seg(x, y, lerp(x, G[0], k), lerp(y, G[1], k), GOLD, 0.9, 1.5); person(x, y, r, k); ring(x, y, r * 1.7, GOLD, k, 1.2);
    },

    crook({ s, now }) {
      const F = 184, come = ramp(s, 0.4, 2.4), back = ramp(s, 2.9, 4.4), lure = ramp(s, 4.4, 5.2), rest = ramp(s, 5.2, 7.4); stage(now, F, [[-120, 1.6], [-250, 1.9], [-360, 1.5], [560, 1.6], [680, 1.9], [780, 1.5]]);
      // 左：贫贱的小屋；右：富贵的大屋、粮堆、成串的贝
      hut(58, F + 2, 1.25, 0.2 + 0.8 * rest); hall(322, F + 2, 0.76); cowries(286, F - 40, 4); cowries(294, F - 40, 5); cowries(350, F - 40, 5); cowries(358, F - 40, 3); grain(420, F + 8, 30, 1); grain(470, F + 10, 24, 1); jar(398, F + 8, 22);
      // 正路（金边）中间断了一截；旁边一条弯弯的小路（红）绕得过去
      band(F + 12, F + 30); for (const y of [F + 12, F + 30]) seg(L, y, R, y, GOLD, 0.55, 1.2); path([[160, F + 10], [168, F + 21], [158, F + 32], [224, F + 32], [216, F + 20], [226, F + 10]]); g.closePath(); fill('#070c1c'); ink(PALE, 0.7, 1); for (let n = 0; n < 5; n++) seg(170 + n * 10, F + 14 + (n % 2) * 3, 174 + n * 10, F + 28 - (n % 3) * 3, PALE, 0.25, 0.7);
      const C = [...bez(112, F + 36, 118, 252, 170, 246, 14), ...bez(170, 246, 240, 238, 288, F + 36, 14)], hot = Math.max(come * (1 - back), lure * (1 - rest * 0.8));
      path(C); ink('58,34,48', 1, 9); path(C); ink(RED, 0.3 + 0.6 * hot, 1.4);
      // 富贵顺着弯路送过来：不接，退回去
      const u = 0.66 * come * (1 - back), [gx, gy] = along(C, 1 - u); bale(gx, gy + 2, 17, 12, 1); cowries(gx + 12, gy - 20, 3); grain(gx - 15, gy + 3, 9, 1);
      if (come > 0.5 && back < 0.6) for (const e of [0, 4]) seg(132 + e, F + 34, 138 + e, 250, GOLD, come * (1 - back), 2 - e * 0.2);
      // 弯路也是离开穷屋的路：不走，安安稳稳坐在自家门口
      if (lure > 0.01 && rest < 1) for (let m = 0; m < 3; m++) { const t = mod(now * 0.35 + m / 3, 1); light(...along(C, t), 2.2, RED, lure * (1 - rest) * Math.sin(Math.PI * t)); }
      dim(rest, () => mat(104, F + 31, 20)); for (let n = 0; n < 3; n++) { ell(104, F + 30, 24 + n * 9, 6 + n * 2.4); ink(GOLD, rest * (0.8 - n * 0.22), 1.1); } glow(92, F + 12, 80 * rest, 56 * rest, GOLD, 0.4 * rest); sage(104, F + 17, 9, now);
    },

    keep({ s, now }) {
      const F = 212, u = cl((s - 1.1) / 5.6), x = u < 0.42 ? lerp(46, 246, ease(u / 0.42)) : lerp(246, 368, (u - 0.42) / 0.58), run = u > 0.02 && u < 0.42 ? 1 : 0; stage(now, F, FAR, 0.9);
      const gy = (q) => F + 12 - (q > 246 ? Math.abs(Math.sin((q - 246) * 0.07)) * 11 * cl((q - 246) / 24) * cl((396 - q) / 18) : 0) - (q < 80 ? 12 * cl((80 - q) / 30) : 0);
      // 左：一顿饭；中间：匆匆赶路；右：乱石里跌跌撞撞
      mat(44, F + 16, 22); desk(86, F - 4, 22, 18); bowl(78, F - 4, 7, 0.85, 1, now); bowl(95, F - 4, 5, 0.8, 1, now); jar(116, F + 2, 18);
      band(F + 18, F + 34); for (const [q, z] of [[150, 0.55], [206, 0.7]]) tree(q, F + 16, z, now);
      for (const [cx, w, h, t] of [[268, 24, 26, -0.1], [313, 26, 30, 0.12], [358, 23, 25, -0.06]]) at(cx, F + 34, t, () => { path([[-w, 0], [-w * 0.7, -h * 0.7], [-w * 0.1, -h], [w * 0.6, -h * 0.8], [w, 0]]); g.closePath(); fill('#1d2744'); ink(PALE, 0.9, 1.3); for (let n = 0; n < 4; n++) seg(-w * 0.5 + n * w * 0.3, -h * 0.2, -w * 0.3 + n * w * 0.3, -h * 0.62, PALE, 0.25, 0.7); });
      at(292, F + 30, 0.5, () => spokes(0, 0, 11, 0.4, PALE, 0.8)); at(338, F + 33, 1.3, () => jar(0, 0, 18)); bale(388, F + 30, 16, 11, 0.8);
      for (let n = 0; n < 7; n++) { const t = mod(now * 0.9 + n * 0.37, 1), y = F - 30 + n * 7; seg(x - 16 - t * 60, y, x - 40 - t * 60, y, PALE, 0.6 * run * (1 - t), 1); }
      // 这点金光身上的一圈（仁）一路没有离开过：一条金线从头连到尾
      const P = []; for (let q = 46; q <= x; q += 3) P.push([q, gy(q) - 12]); P.push([x, gy(x) - 12]); if (P.length > 1) { path(P); ink(GOLD, 0.25, 6); path(P); ink(GOLD, 0.95, 1.6); }
      const y = gy(x) - 12 - Math.abs(Math.sin(now * 7)) * 3 * (u > 0.42 && u < 1 ? 1 : run * 0.5); glow(x, y, 46, 46, GOLD, 0.35); sage(x, y, 8.5, now); ring(x, y, 22 + Math.sin(now * 1.6) * 0.8, GOLD, 0.7, 1);
    },

    above({ s, now }) {
      const F = 224, k = ramp(s, 0.5, 3), d = ramp(s, 3.2, 5), X = 196, T = F - 104; sky(1); hills(F - 6, L, R, 0.85); ground(F); for (const [x, z] of [[-90, 1.6], [-230, 1.9], [-350, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]) tree(x, F + 3, z, now);
      // 三层土台：下面两层摆着粮、贝、玉、布，最高一层只有仁，再往上是空的
      for (const [w, y0, h] of [[90, F, 26], [60, F - 26, 26], [28, F - 52, 30]]) { g.beginPath(); g.rect(X - w, y0 - h, w * 2, h); fill('#1a2544'); ink(PALE, 0.85, 1.2); for (let q = 6; q < h; q += 7) seg(X - w + 2, y0 - h + q, X + w - 2, y0 - h + q, PALE, 0.16, 0.5); }
      jar(X - 76, F - 26, 21); grain(X + 75, F - 26, 13, 1); ring(X - 46, F - 61, 6, LEAF, 1, 3.2); cloth(X + 45, F - 52, 22); cloth(X + 43, F - 59, 18); cowries(X - 12, F - 22, 3); cowries(X + 12, F - 22, 3);
      glow(X, T, 80, 70, GOLD, 0.7); rays(X, T, 13, 20 + Math.sin(now * 2) * 1.5, 16, GOLD, 0.9, now * 0.1); light(X, T, 8, GOLD, 1);
      // 左：爱好仁的，眼里越过别的东西，只看最高的那一点
      mat(52, F + 18, 20); { const P = bez(56, F - 6, 76, T - 30, X - 16, T - 2, 20); line(P, k, GOLD, 0.9, 1.6); flow(P, now, k, GOLD, 2, 2); } person(52, F + 2, 8, k); ring(52, F + 2, 14, GOLD, k, 1.2);
      // 右：厌恶不仁的，不让红的沾到身上
      const RX = 342, RY = F + 2; mat(RX, F + 18, 20);
      for (let n = 0; n < 16; n++) { const t = mod(now * 0.1 + n / 16, 1), x = lerp(660, 262, t), y0 = F - 44 + RND[n + 60][0] * 62, e = y0 < RY ? -1 : 1, y = y0 + e * 24 * d * Math.exp(-(((x - RX) / 36) ** 2)) + Math.sin(now * 2 + n) * 2; ell(x, y, 2.2, 1.6, n); fill(`rgba(${RED},${0.9 * cl((x - 262) / 30)})`); seg(x + 3, y, x + 11, y - 1, RED, 0.3 * cl((x - 262) / 30), 0.8); }
      for (const [dx, dy] of [[5, -5], [-4, 3], [6, 5]]) { ell(RX + dx, RY + dy, 2.2, 1.7); fill(`rgba(${RED},${1 - d})`); }
      if (d > 0.01) { g.beginPath(); g.arc(RX, RY, 21, -1.25, 1.25); ink(GOLD, d, 2.2); } person(RX, RY, 8, d);
    },

    effort({ s, now }) {
      const k = ramp(s, 0.9, 5.2), top = ramp(s, 5, 6.8), gy = (x) => (x < 126 ? 238 : x < 286 ? lerp(238, 142, ease((x - 126) / 160)) : x < 356 ? 142 : lerp(142, 226, ease((x - 356) / 240)));
      sky(0.5); dawn(0.22 + 0.36 * Math.sin(Math.PI * cl(s / 9))); hills(150, L, R, 0.7);
      { const P = []; for (let x = L; x <= R; x += 8) P.push([x, gy(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); path(P); ink(PALE, 0.75, 1.2); for (let n = 1; n < 6; n++) { path(P.map(([x, y]) => [x, y + n * n * 3])); ink(PALE, 0.17 - n * 0.02, 0.6); } }
      for (const [x, z] of [[-150, 1.6], [-300, 1.9], [344, 1], [470, 1.4], [600, 1.7], [740, 1.5]]) tree(x, gy(x) + 3, z, now);
      // 坡顶是仁；只有几级石阶
      for (let n = 0; n < 9; n++) { const x = 136 + n * 17; path([[x - 7, gy(x) + 1], [x + 8, gy(x) + 1], [x + 8, gy(x) + 6]]); ink(PALE, 0.8, 1.6); }
      glow(322, 118, 76, 64, GOLD, 0.7); rays(322, 118, 12, 19, 14, GOLD, 0.9, now * 0.1); light(322, 118, 7.5, GOLD, 1);
      // 坡下坐着没动的；肯用力的这一个，一级一级就上去了
      for (const [x, y, r] of [[-110, 250, 6.4], [-44, 262, 6], [18, 248, 6.6], [66, 264, 5.6]]) { mat(x, y, 15, PALE, 0.7); light(x, y - 14, r, LAMP, 0.62); }
      const x = lerp(108, 290, k), y = gy(x) - 11 - Math.abs(Math.sin(k * 9 * Math.PI)) * 4;
      for (let n = 0; n < 9; n++) { const q = 136 + n * 17; if (x > q) { ell(q, gy(q) + 1, 4.4, 1.6); fill(`rgba(${GOLD},0.9)`); } }
      person(x, y, 8, Math.max(k * 0.6, top)); ring(x, y, 14, GOLD, top, 1.3); if (top > 0.01) line(bez(x + 6, y - 6, 304, 112, 314, 118, 8), top, GOLD, 0.9, 1.4);
    },

    faults({ s, now }) {
      const ka = ramp(s, 0.3, 1.4), kb = ramp(s, 1, 2.2), kc = ramp(s, 1.7, 2.9), see = ramp(s, 3.4, 6.6); sky(0.95); plane(92);
      for (const [x, y, z] of [[-80, 150, 1.3], [-220, 190, 1.6], [-350, 140, 1.2], [226, 112, 0.7], [480, 150, 1.3], [600, 200, 1.7], [740, 150, 1.3]]) tree(x, y, z, now);
      // 三个人，三样过错：一个打翻了饭碗，一个把编好的竹简弄散了，一个碰倒了陶罐
      // 左上：饭碗翻了，饭撒了一地
      glow(118, 168, 50, 26, RED, 0.3 * ka); desk(60, 160, 22, 16); at(lerp(74, 116, ka), lerp(160, 176, ka), 1.9 * ka, () => bowl(0, 0, 13, 1 - ka, 0, now)); for (let m = 0; m < 34; m++) { const [p, q, r] = RND[m + 90]; ell(122 + (p - 0.3) * 62 * ka, 172 + (q - 0.5) * 22 * ka, 2, 1.3, r * 3); fill(`rgba(255,232,176,${ka})`); }
      light(48, 146, 9.5, LAMP, 1);
      // 右边：竹简的绳断了，一片片散开
      glow(292, 176, 60, 30, RED, 0.3 * kb); for (let m = 0; m < 11; m++) { const [p, q, r] = RND[m + 140]; slip(lerp(262 + m * 6.2, 250 + p * 96, kb), lerp(160, 166 + q * 30, kb), 5.4, 32, 0.2, (r - 0.5) * 2.8 * kb); } for (const q of [-9, 9]) { path(Array.from({ length: 12 }, (_, m) => [260 + m * 6.4, 160 + q + Math.sin(m * 1.7 + q) * 5 * kb + kb * 16])); ink(PALE, 0.7 * (1 - 0.5 * kb), 0.8); }
      light(362, 150, 8, LAMP, 1);
      // 下面：陶罐倒了，水淌出来
      glow(206, 246, 60, 26, RED, 0.3 * kc); at(lerp(176, 186, kc), 250, 1.42 * kc, () => jar(0, 0, 44, 1)); for (let m = 0; m < 3; m++) { ell(232 + m * 9, 249 + m * 2, (16 + m * 12) * kc, (3.4 + m * 1.6) * kc); ink(LAMP, 0.6 - m * 0.15, 1); }
      light(128, 228, 10.5, LAMP, 1);
      // 看的人不数有几样，只看这是哪一类的过错：金线把其中一样圈出来细看
      mat(330, 262, 18); const LOOP = Array.from({ length: 49 }, (_, n) => { const t = (n / 48) * TAU + 0.5; return [100 + Math.cos(t) * (88 + 7 * Math.sin(t * 3)), 160 + Math.sin(t) * (46 + 4 * Math.cos(t * 2))]; }), P = bez(322, 244, 262, 232, LOOP[0][0], LOOP[0][1], 14);
      line(P, see * 3, GOLD, 0.9, 1.5); line(LOOP, cl(see * 1.5 - 0.5), GOLD, 1, 2); glow(96, 162, 96 * ramp(s, 5.6, 6.8), 46 * ramp(s, 5.6, 6.8), GOLD, 0.3 * ramp(s, 5.6, 6.8)); sage(330, 246, 8.5, now);
    },

    dawnroad({ s, now }) {
      const H = 150, X = 200, Y = 226, day = s < 2.8 ? lerp(0.05, 0.2, s / 2.8) : lerp(0.2, 1, cl((s - 2.8) / 3.4)), th = Math.PI * day, hear = ramp(s, 0.7, 2.6), gone = ramp(s, 6.2, 7.8);
      // 朝南看：太阳从左边（东）升起来，到右边（西）落下去
      const sx = 200 - 172 * Math.cos(th), sy = H + 7 - Math.sin(th) * 128; sky(0.9 - 0.5 * Math.sin(th)); dawn(0.18 + 0.7 * Math.sqrt(Math.max(0, Math.sin(th)))); glow(sx, sy, 110, 80, ORA, 0.55); glow(sx, sy, 44, 44, GOLD, 0.8); ell(sx, sy, 13, 13); fill('#ffe29e');
      hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.4, R, H + n * n * 2.4, PALE, 0.12, 0.6);
      hut(70, H + 22, 0.62, 0.5); hut(342, H + 16, 0.5, 0.5); for (const [x, y, z] of [[26, 190, 1.2], [372, 204, 1.4], [-120, 180, 1.3], [-280, 210, 1.7], [500, 180, 1.3], [660, 210, 1.7], [118, H + 14, 0.6], [296, H + 12, 0.55]]) tree(x, y, z, now);
      // 道：脚下这条路，一直到天边
      const e = (y) => ((y - H) / (300 - H)) ** 1.25 * 58 + 2.5, mid = (y) => X + 34 + Math.sin((y - H) / 30) * 26 * cl((y - H) / 50) - (y - H) * 0.3, edge = (d, y0) => { const Q = []; for (let y = 300; y > y0; y -= 5) Q.push([mid(y) + d * e(y), y]); Q.push([mid(y0) + d * e(y0), y0]); return Q; }, top = lerp(Y, H, hear), RX = mid(Y); path([...edge(-1, H), ...edge(1, H).reverse()]); g.closePath(); fill('#26325a'); for (const d of [-1, 1]) { path(edge(d, H)); ink(PALE, 0.6, 1); }
      if (hear > 0.01) { path([...edge(-1, top), ...edge(1, top).reverse()]); g.closePath(); fill(`rgba(${GOLD},0.3)`); for (const d of [-1, 1]) { path(edge(d, top)); ink(GOLD, 1, 1.8); } glow(mid(top), top, 40 * hear, 22 * hear, GOLD, 0.6); }
      // 早上明白了；晚上，光只剩一圈，路还亮着
      light(RX, Y, 9, LAMP, 1 - gone); heart(RX, Y, 9, hear * (1 - gone)); ring(RX, Y, 9, GOLD, gone, 1.7); ring(RX, Y, 15, GOLD, hear * (1 - gone), 1.2);
    },

    shabby({ s, now }) {
      const F = 214, k = ramp(s, 0.3, 2), sh = ramp(s, 2.3, 4.4), away = ramp(s, 4.6, 7), X = 136, Y = F + 2; stage(now, F, [[-110, 1.6], [-250, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 道：一条金线从他脚下往远处去
      const P = [...bez(X + 8, Y - 4, 250, F - 70, 440, 70, 30), [860, -110]]; glow(430, 74, 120, 70, GOLD, 0.35); path(P); ink(GOLD, 0.2 * k * (1 - 0.6 * sh), 6); line(P, k, GOLD, 1 - 0.72 * sh, 1.8);
      // 横杆上搭着打了补丁的粗布衣，矮几上半碗粗饭
      for (const q of [30, 98]) seg(q, F + 6, q, F - 58, PALE, 0.9, 2.4); seg(24, F - 54, 104, F - 54, PALE, 0.95, 2.6);
      path([[36, F - 54], [92, F - 54], [92, F - 34], [86, F - 34], [86, F - 16], [80, F - 12], [74, F - 17], [68, F - 12], [61, F - 17], [54, F - 12], [48, F - 17], [42, F - 13], [42, F - 34], [36, F - 34]]); g.closePath(); fill('#27314e'); ink(COLD, 0.95, 1.3); for (const [px, py, w] of [[48, F - 44, 11], [68, F - 32, 13]]) { g.beginPath(); g.rect(px, py, w, w * 0.8); ink(COLD, 0.9, 0.9); for (let n = 1; n < 4; n++) seg(px + n * w / 4, py, px + n * w / 4, py + w * 0.8, COLD, 0.6, 0.6); } for (let n = 0; n < 5; n++) seg(44, F - 50 + n * 8, 84, F - 50 + n * 8, COLD, 0.2, 0.5);
      desk(188, F - 6, 18, 16); bowl(188, F - 6, 8, 0.28, 0, now);
      // 他嫌这些丢脸（粉）；想跟他谈的人，走开了
      mat(X, F + 16, 22); glow(X, Y, 60 * sh, 50 * sh, PINK, 0.55 * sh); for (const [tx, ty] of [[70, F - 26], [186, F - 14]]) line(bez(X, Y, (X + tx) / 2, Y - 26, tx, ty, 10), sh, PINK, 0.9, 1.4);
      person(X, Y + 5 * sh, 8.5, k * (1 - sh)); ring(X, Y + 5 * sh, 14, PINK, sh, 1.3);
      mat(250, F + 16, 22, GOLD, 0.5); const gx = away > 0 ? lerp(250, 372, away) : lerp(440, 250, ramp(s, 0, 2.2)); for (let n = 0; n < 8; n++) { const q = lerp(262, 372, n / 8); if (q < gx - 12) { ell(q, F + 16, 3.4 - n * 0.2, 1.5); fill(`rgba(${GOLD},${0.3 + n * 0.06})`); } } sage(gx, Y, 8.5, now);
    },

    gates({ s, now }) {
      const H = 124, Y = 192, G = [[84, Y + 2, 19, 46], [216, Y - 4, 17, 56], [320, Y + 4, 23, 40]], S = [170, 256], order = [0, 2, 1], n0 = Math.min(2, Math.max(0, Math.floor((s - 0.4) / 2.4))); sky(1); plane(H);
      for (const [x, y, z] of [[-60, 160, 1.2], [-200, 150, 1.1], [-340, 164, 1.3], [150, 150, 0.9], [270, 158, 1], [470, 150, 1.1], [600, 160, 1.3], [740, 150, 1.1]]) tree(x, y, z, now);
      // 三道门后面各有一条路通到天边；门都开着：没有非走不可的，也没有不许走的
      const BACK = [bez(84, Y, 60, 160, 22, H + 1, 12), bez(216, Y - 6, 250, 166, 236, H + 1, 12), bez(320, Y + 2, 372, 176, 440, H + 1, 12)], FRONT = [bez(S[0], S[1] - 6, 70, 262, 84, Y + 6, 18), bez(S[0], S[1] - 6, 176, 216, 216, Y, 14), bez(S[0], S[1] - 6, 300, 268, 320, Y + 8, 18)];
      BACK.forEach((P, n) => track(P, [6, 5, 7][n], 0.7)); track([[440, H + 1], [R, H + 14]], 5, 0.6);
      fence(L, 58, Y + 2); fence(110, 192, Y); fence(240, 290, Y + 2); fence(350, R, Y + 4);
      const leg = (n) => { const t = s - 0.4 - n * 2.4; return n > n0 ? 0 : n < n0 ? 1 : ramp(t, 0, 1.2); }, here = (n) => (n === n0 ? 1 - (n < 2 ? ramp(s - 0.4 - n * 2.4, 1.4, 2.2) : 0) : 0);
      FRONT.forEach((P, n) => track(P, [9, 7, 10][n], 0.7)); order.forEach((gi, n) => line(FRONT[gi], leg(n), GOLD, 0.9, 1.6));
      // 方柱、横梁和柱子齐平（不出挑）
      G.forEach(([gx, gy, w, h]) => { for (const e of [-1, 1]) { g.beginPath(); g.rect(gx + e * w - 3, gy - h, 6, h); fill('#26345a'); ink(PALE, 0.95, 1.1); } g.beginPath(); g.rect(gx - w - 3, gy - h - 6, w * 2 + 6, 6); fill('#26345a'); ink(PALE, 0.95, 1.1); });
      // 义（门上的一点金）在哪一道，就走哪一道
      order.forEach((gi, n) => { const [gx, gy, , h] = G[gi], on = ramp(s, 0.1 + n * 2.4, 0.5 + n * 2.4) * (n < n0 ? 0.3 : 1); if (on > 0.01) { glow(gx, gy - h - 18, 30, 30, GOLD, 0.6 * on); rays(gx, gy - h - 18, 6, 10, 8, GOLD, on, now * 0.2); light(gx, gy - h - 18, 3.6, GOLD, on); } });
      const q = leg(n0) * here(n0), [x, y] = along(FRONT[order[n0]], q); mat(S[0], S[1] + 8, 18, GOLD, 0.6); sage(x, y - 2, lerp(9, 7.5, q), now);
    },

    minds({ s, now }) {
      const H = 118, a = ramp(s, 0.3, 2), b = ramp(s, 1.4, 3.6), c = ramp(s, 4, 5.6), d = ramp(s, 5.2, 7.4), GX = 92, GY = 200, SX = 296, SY = 190; sky(0.95); plane(H);
      for (const [x, y, z] of [[-60, 190, 1.6], [-200, 150, 1.2], [-340, 200, 1.7], [22, H + 12, 0.7], [176, H + 10, 0.6]]) tree(x, y, z, now);
      // 右边：一块块大小不一的田，田埂是弯的，地里一垄垄土、一行行苗
      const ridge = [[142, 3, 0.031, 0.4], [166, 4, 0.024, 2.1], [198, 5, 0.019, 4.4], [246, 6, 0.016, 1.2]].map(([y, w, f, ph]) => (x) => y + Math.sin(x * f + ph) * w), X0 = (y) => 226 - (y - 142) * 0.14 + Math.sin(y * 0.08) * 5;
      const sprout = (x, y, z) => { seg(x, y, x, y - 6 * z, LEAF, 0.95, 1.1); path([[x - 3.4 * z, y - 9 * z], [x, y - 4.5 * z], [x + 3.4 * z, y - 9.5 * z]]); ink(LEAF, 0.95, 1.1); };
      const cuts = [[258, 344, 392, 470, 560, 610, 700, 780], [292, 372, 468, 520, 640, 730], [270, 388, 440, 566, 690, 770]];
      { const Q = []; for (let y = 142; y <= 246; y += 8) Q.push([X0(y), y]); const B = []; for (let x = R; x >= X0(246); x -= 12) B.push([x, ridge[3](x)]); const T = []; for (let x = X0(142); x <= R; x += 12) T.push([x, ridge[0](x)]); path([...T, ...B, ...Q.reverse()]); g.closePath(); fill('#17253d'); }
      for (let r = 0; r < 3; r++) { const z = 0.62 + r * 0.2, xs = [X0(ridge[r](230)), ...cuts[r], R]; for (let n = 0; n < xs.length - 1; n++) { const planted = (n + r) % 3 !== 1, x0 = xs[n] + 5, x1 = xs[n + 1] - 5; for (let m = 1; m < 2 + r; m++) { const u = m / (2 + r), P = []; for (let x = x0; x <= x1; x += 8) P.push([x, lerp(ridge[r](x), ridge[r + 1](x), u)]); if (P.length > 1) { path(P); ink(PALE, 0.2, 0.7); if (planted) for (let i = 0; i < P.length; i += r ? 1 : 2) sprout(P[i][0] + 3, P[i][1] + 2 * z, z); else for (const [x, y] of P) seg(x, y + 2, x + 3 * z, y - 2 * z, PALE, 0.25, 0.7); } } } cuts[r].forEach((x, n) => { const y0 = ridge[r](x), y1 = ridge[r + 1](x); path(bez(x, y0, x - 6 + (n % 2) * 14, (y0 + y1) / 2, x - 9, y1, 8)); ink(PALE, 0.6, 1.1); }); }
      ridge.forEach((f) => { const P = []; for (let x = X0(f(230)); x <= R; x += 10) P.push([x, f(x)]); path(P); ink(PALE, 0.7, 1.2); }); { const Q = []; for (let y = 140; y <= 248; y += 6) Q.push([X0(y), y]); path(Q); ink(PALE, 0.7, 1.2); }
      hut(262, H + 20, 0.56, 0.5); jar(296, H + 22, 13); hall(404, H + 20, 0.36);
      // 小人的心思绕着自己那几块地打转：一圈一圈量着地界（界石立在角上）
      { const LOOP = []; for (let x = X0(166); x <= 372; x += 8) LOOP.push([x, ridge[1](x) + 1]); for (const pt of bez(372, ridge[1](372), 378, 184, 372 - 9, ridge[2](372), 6)) LOOP.push(pt); for (let x = 360; x >= X0(198); x -= 8) LOOP.push([x, ridge[2](x) - 1]); LOOP.push(LOOP[0]); line(LOOP, b, LAMP, 0.9, 1.3); for (const [x, y] of [LOOP[0], [372, ridge[1](372)], [363, ridge[2](363)], [X0(198), ridge[2](X0(198))]]) { path([[x - 4, y + 2], [x - 2.5, y - 8], [x + 2, y - 9], [x + 4, y + 2]]); g.closePath(); fill('#33416a'); ink(PALE, 0.95, 1); } const [lx, ly] = along(LOOP, b < 1 ? b : 0.3); light(b < 1 ? lx : SX + 12 * d, (b < 1 ? ly : SY - 2 * d) - 8, 8, LAMP, 0.85); }
      // 好处从上面一样样递下来，他迎上去
      { const P = bez(398, H + 6, 372, 150, 334, 178, 14); flow(P, now, d, SHELL, 3, 2); cowries(332, 162, 4, d); cowries(340, 164, 3, d); cloth(344, 196, 18, d); }
      // 左边：君子心里的是品德（自己发亮），和法度（一把矩尺、一根拉直的绳）
      mat(GX, GY + 14, 24); glow(GX, GY, 90 * a, 70 * a, GOLD, 0.55 * a); rays(GX, GY, 19, 24 + 8 * a, 18, GOLD, a, now * 0.1);
      if (c > 0.01) dim(c, () => { at(172, 208, -0.1, () => { path([[-22, -64], [-13, -64], [-13, -9], [34, -9], [34, 0], [-22, 0]]); g.closePath(); fill('#6a5428'); ink(GOLD, 1, 1.6); for (let n = 1; n < 7; n++) seg(-22, -n * 9, -17 + (n % 2) * 2, -n * 9, GOLD, 1, 1.1); for (let n = 1; n < 6; n++) seg(-22 + n * 9, 0, -22 + n * 9, -4 - (n % 2) * 2, GOLD, 1, 1.1); seg(-17.5, -60, -17.5, -6, '40,32,14', 0.5, 0.8); }); seg(L, 232, 206, 232, GOLD, 0.8, 1.2); for (const q of [-200, 206]) seg(q, 224, q, 239, GOLD, 0.9, 2.4); });
      sage(GX, GY, 9.5, now);
    },

    grab({ s, now }) {
      const F = 184, u = cl((s - 0.4) / 5.6), X = lerp(4, 348, u), Y = F + 44; stage(now, F, [[-380, 1.5], [800, 1.5]]);
      // 一路走过去，各家门口的粮都到了他车上；身后一家一家冒起火（怨恨）
      for (let x = -212; x < 640; x += 66) { const hit = ramp(X, x - 4, x + 34), n = (x + 212) / 66; hut(x, F + 4, 0.62, 0.55); grain(x + 6, F + 24, 13, 1 - 0.78 * hit); const px = x - 15, py = F + 15; if (hit > 0.02) { seg(px + 4, py + 3, lerp(px + 4, X - 6, hit), lerp(py + 3, Y - 4, hit), RED, 0.5 * hit, 1); glow(px, py, 22, 22, RED, 0.4 * hit); } light(px, py, 5.6, LAMP, 1); rage(px, py, hit); if (hit > 0.02 && hit < 0.98) for (let m = 0; m < 3; m++) { const t = mod(now * 0.9 + m / 3, 1); ell(lerp(x + 6, X - 26, t), lerp(F + 18, Y - 6, t), 1.6, 1.1); fill('#ffe2a0'); } void n; }
      band(Y + 10, Y + 30);
      const w = 8 + 24 * u; at(X - 30, Y + 12, 0, () => { path([[-22, -4], [22, -4], [18, -12], [-18, -12]]); g.closePath(); fill(BROWN); ink(GOLD, 0.9, 1.1); spokes(-12, 0, 6.5, X * 0.08, PALE, 1); spokes(12, 0, 6.5, X * 0.08, PALE, 1); seg(22, -8, 30, -10, GOLD, 0.9, 1.4); }); grain(X - 30, Y, w, 1);
      light(X, Y, 8.5, LAMP, 1); ring(X, Y, 14, COLD, 0.9, 1.3);
    },

    bridge({ s, now }) {
      const k = ramp(s, 0.2, 1.6), j = ramp(s, 3.6, 6), W0 = 148, W1 = 208, A = 108, B = 296; sky(0.95); hills(98, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, 98, R - L, 600); seg(L, 98, R, 98, PALE, 0.6, 1);
      // 对岸是国都：夯土的墙、门、宫室
      hall(200, 122, 0.5); light(200, 108, 4.6, KING, 1); g.beginPath(); g.rect(L, 118, R - L, 26); fill('#1a2544'); seg(L, 118, R, 118, PALE, 0.8, 1.2); for (const q of [125, 132, 139]) seg(L, q, R, q, PALE, 0.16, 0.5); for (const x of [A, B]) { g.beginPath(); g.rect(x - 9, 124, 18, 20); fill('#070c1c'); ink(PALE, 0.8, 1); }
      for (const [x, z] of [[-60, 1], [-190, 1.2], [-330, 1], [450, 1], [560, 1.2], [700, 1]]) tree(x, 118, z * 0.7, now);
      g.fillStyle = '#12244c'; g.fillRect(L, W0, R - L, W1 - W0); seg(L, W0, R, W0, PALE, 0.7, 1.1); seg(L, W1, R, W1, PALE, 0.7, 1.1); for (let n = 0; n < 60; n++) { const [p, q] = RND[n + 100], x = L + p * (R - L) + Math.sin(now * 0.6 + n) * 5, y = W0 + 6 + q * (W1 - W0 - 12); path(Array.from({ length: 7 }, (_, m) => [x + m * 4, y + Math.sin(m * 1.3 + now * 1.5 + n) * 1.3])); ink(PALE, 0.5, 0.8); }
      g.fillStyle = LAND; g.fillRect(L, W1, R - L, 600); for (let n = 1; n < 6; n++) seg(L, W1 + n * n * 3, R, W1 + n * n * 3, PALE, 0.13, 0.6);
      const plank = (x) => { path([[x - 9, W0 - 3], [x + 9, W0 - 3], [x + 21, W1 + 4], [x - 21, W1 + 4]]); g.closePath(); fill(BROWN); ink(GOLD, 0.8, 1.1); for (let q = W0 + 3; q < W1; q += 7) { const w = lerp(9, 21, (q - W0 + 3) / (W1 - W0 + 7)); seg(x - w, q, x + w, q, GOLD, 0.35, 0.7); } for (const e of [-1, 1]) { seg(x + e * 9, W0 - 12, x + e * 21, W1 - 6, PALE, 0.8, 1.2); for (const [y, w] of [[W0 - 3, 9], [(W0 + W1) / 2, 15], [W1 + 4, 21]]) seg(x + e * w, y + 1, x + e * w, y - 10, PALE, 0.9, 2); } };
      plank(A); plank(B);
      // 左边这座窄桥：有礼、肯让，一个等在桥头，一个先过，谁也不耽误；岸上的礼器是亮的
      glow(A, 174, 60 * k, 50 * k, GOLD, 0.45 * k); ding(40, 250, 0.8); jar(66, 250, 17); glow(48, 236, 40, 30, GOLD, 0.45);
      { const c = mod(now * 0.3, 1), dn = c < 0.5, t = ease(mod(c * 2, 1)); person(A, dn ? lerp(W0 - 8, W1 + 10, t) : lerp(W1 + 10, W0 - 8, t), 6, 1); const wy = dn ? W1 + 16 : W0 - 10, wx = A + (dn ? 24 : -24); person(wx, wy, 6, 1); ring(wx, wy, 10.5, GOLD, 0.9, 1.1); for (const [x, y] of [[A - 20, W1 + 34], [A + 12, W1 + 40], [A + 22, W0 - 12]]) person(x, y, 5.4, 1); }
      // 右边这座：谁也不让，两头一起挤上去，卡在桥中间；礼器摆着，是暗的
      ding(366, 250, 0.8, 0.45); jar(340, 250, 17, 0.4);
      { const m = (W0 + W1) / 2, sh = Math.sin(now * 13) * 1.6 * j; for (const [e, n] of [[-1, 0], [-1, 1], [1, 0], [1, 1]]) { const y0 = e < 0 ? W0 - 10 - n * 15 : W1 + 12 + n * 15, y1 = m + e * (6 + n * 12); light(B + (n ? e * 3 : 0) + sh * (n ? -1 : 1), lerp(y0, y1, j), 6, LAMP, 1); } glow(B, m, 40 * j, 34 * j, RED, 0.6 * j); rays(B, m, 9, 16, 10, RED, j, now * 0.4); for (const [x, y] of [[B - 18, W1 + 36], [B + 16, W1 + 40], [B - 20, W0 - 12]]) { light(x, y, 5.4, LAMP, 0.9); rage(x, y, j * 0.8); } }
    },

    ram({ s, now }) {
      const F = 230, T = 134, look = ramp(s, 0.2, 1.3) * (1 - ramp(s, 1.8, 2.8)), k = ramp(s, 2, 6.2), X = 110, h = k * (F - T), eq = ramp(s, 6, 7.2); stage(now, F, [[-70, 1.6], [-200, 1.9], [-340, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      // 右边高台上的那张席（职位）空着
      g.beginPath(); g.rect(264, T, 122, F - T); fill('#1a2544'); ink(PALE, 0.85, 1.2); for (let q = T + 8; q < F; q += 8) seg(266, q, 384, q, PALE, 0.15, 0.5);
      { const P = [[222, F]]; for (let n = 0; n < 6; n++) P.push([222 + n * 7, F - (n + 1) * 16], [229 + n * 7, F - (n + 1) * 16]); P.push([264, T], [264, F]); path(P); g.closePath(); fill('#1f2a4a'); ink(PALE, 0.8, 1.1); }
      for (const q of [284, 366]) seg(q, T, q, T - 44, PALE, 0.9, 2.6); path([[268, T - 42], [286, T - 62], [364, T - 62], [382, T - 42]]); g.closePath(); fill('#1b2747'); ink(PALE, 0.95, 1.3); for (let n = 1; n < 12; n++) seg(lerp(286, 364, n / 12), T - 61, lerp(270, 380, n / 12), T - 43, PALE, 0.3, 0.6);
      mat(325, T - 7, 24); glow(325, T - 14, 40, 24, GOLD, 0.25);
      // 他先是盯着那张席发愁；后来低头夯自己脚下的土，一层一层夯实
      for (const e of [-1, 1]) { seg(X + e * 32, F, X + e * 32, F - h - 14, PALE, 0.9, 2.4); seg(X + e * 36, F, X + e * 36, F - h - 6, PALE, 0.5, 1.2); }
      for (let n = 0; n * 12 < h; n++) { const hh = Math.min(12, h - n * 12); g.beginPath(); g.rect(X - 30, F - n * 12 - hh, 60, hh); fill('#2a3558'); ink(GOLD, 0.7, 1); for (let m = 0; m < 9; m++) { const [p, q] = RND[(n * 9 + m) % 400]; ell(X - 27 + p * 54, F - n * 12 - 2 - q * (hh - 3), 0.9, 0.9); fill(`rgba(${GOLD},0.5)`); } }
      const top = F - h, tamp = k > 0.01 && k < 1 ? Math.abs(Math.sin(now * 6)) * 12 : 0; seg(X + 17, top - 44 - tamp, X + 17, top - 5 - tamp, GOLD, 0.9, 2); g.beginPath(); g.rect(X + 12, top - 8 - tamp, 10, 8); fill(BROWN); ink(GOLD, 0.95, 1.1);
      const px = X - 8, py = top - 11; if (look > 0.01) { g.setLineDash([4, 4]); line(bez(px, py, 200, 110, 318, T - 14, 16), look, PALE, 0.8, 1.2); g.setLineDash([]); }
      person(px, py + Math.sin(now * 9) * 1.5 * look, 8.5, k); ring(px, py, 15, GOLD, eq, 1.3); if (eq > 0.01) { g.setLineDash([5, 5]); seg(X + 40, T, lerp(X + 40, 222, eq), T, GOLD, 0.9, 1.3); g.setLineDash([]); }
    },

    worth({ s, now }) {
      const F = 222, call = ramp(s, 0.2, 1) * (1 - ramp(s, 2.4, 3.4)), k = ramp(s, 3.6, 7), X = 150, px = 170, py = F - 52; stage(now, F, [[-90, 1.6], [-230, 1.9], [-350, 1.5], [640, 1.7], [770, 1.5]]); moon(352, 14, 0.8);
      // 远处的人家窗都暗着，没有谁朝这边看，也没有一条线连过来
      for (const [x, y, z] of [[292, F - 3, 0.44], [326, F - 1, 0.52], [362, F - 4, 0.44], [398, F - 1, 0.5], [450, F - 3, 0.46], [500, F - 1, 0.52], [556, F - 3, 0.44]]) hut(x, y, z, 0.03, 0.8);
      home(X, F, 104, 96); glow(X, F - 40, 100 * k, 70 * k, GOLD, 0.4 * k); lamp(70, F, 46, 0.25 + 0.75 * ramp(s, 3, 4), now); mat(px, F - 4, 30);
      // 起先朝那边张望（虚线伸过去，够不着）；后来不望了，低头练自己的瑟，一根弦一根弦练响，自己这边亮起来
      if (call > 0.01) { g.setLineDash([3, 5]); for (const [tx, ty] of [[292, F - 16], [326, F - 18], [362, F - 16]]) line(bez(px + 10, py, (px + tx) / 2, py - 30, tx, ty, 14), call * 0.8, LAMP, 0.7 * call, 1); g.setLineDash([]); }
      const body = [[98, F - 22], [224, F - 34], [227, F - 25], [100, F - 11]]; for (const [x, y] of [[112, F - 12], [212, F - 25]]) seg(x, y, x, F - 1, GOLD, 0.9, 2.2); path(body); g.closePath(); fill(BROWN); ink(GOLD, 0.95, 1.2);
      for (let n = 0; n < 9; n++) { const q = (n + 0.5) / 9, on = cl(k * 9 - n), a0 = [lerp(body[0][0], body[3][0], q) + 2, lerp(body[0][1], body[3][1], q)], a1 = [lerp(body[1][0], body[2][0], q) - 2, lerp(body[1][1], body[2][1], q)], P = Array.from({ length: 21 }, (_, m) => { const t = m / 20; return [lerp(a0[0], a1[0], t), lerp(a0[1], a1[1], t) + Math.sin(Math.PI * t) * Math.sin(now * 17 + n * 2) * 1.2 * on]; }); path(P); ink(on > 0.3 ? GOLD : PALE, 0.45 + 0.55 * on, 0.9); const bx = lerp(a0[0], a1[0], 0.3 + n * 0.05), by = lerp(a0[1], a1[1], 0.3 + n * 0.05); seg(bx, by - 2, bx, by + 1.5, GOLD, 0.9, 1.6); }
      for (let n = 0; n < 6; n++) { const t = mod(now * 0.3 + n / 6, 1), [p] = RND[n + 40]; ell(116 + p * 96 + Math.sin(now + n) * 3, F - 34 - t * 44, 1.7, 1.7); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * t)})`); }
      person(px, py, 9, k, 1 - 0.3 * call); ring(px, py, 16, GOLD, ramp(s, 6, 7.2), 1.3);
    },

    thread({ s, now }) {
      const F = 228, k = ramp(s, 0.6, 5), yes = ramp(s, 5.4, 7), SX = 62, ZX = 334, Y = F - 30; room(F, now);
      g.beginPath(); g.rect(SX - 40, F - 10, 80, 10); fill('#1f2a4a'); ink(PALE, 0.7, 1); mat(SX, F - 12, 26); mat(ZX, F + 8, 20);
      // 老师讲过的道理，一片一片散着；一根线从头穿到尾，就成了整整齐齐的一编
      const pos = LOOSE.map(([x, y, r], n) => { const q = ease(cl(k * 15.5 - n)); return [lerp(x, 112 + n * 13.6, q), lerp(y, 122, q), r * (1 - q), q]; }), done = pos.filter((p) => p[3] > 0.02);
      glow(200, 122, 130 * k, 50 * k, GOLD, 0.45 * k); pos.forEach(([x, y, r, q]) => slip(x, y, 7, 40, 0.1 + 0.8 * q, r));
      const P = [[SX + 10, Y - 6], [84, 150], ...done.map(([x, y]) => [x, y])]; if (k >= 1) P.push([lerp(289, 318, yes), lerp(122, 150, yes)], [lerp(289, ZX - 8, yes), lerp(122, F - 14, yes)]);
      if (P.length > 2) { path(P); ink(GOLD, 0.22, 6); path(P); ink(GOLD, 1, 1.9); } for (const [x, y, , q] of pos) if (q > 0.5) { ell(x, y, 1.9, 1.9); fill('#fff0cc'); }
      sage(SX, Y, 10, now); person(ZX, F - 8, 7.5, yes * 0.7); ring(ZX, F - 8, 12.5, GOLD, yes, 1.2);
    },

    strands({ s, now }) {
      const F = 228, out = ramp(s, 0, 1.6), ask = ramp(s, 0.8, 2.4), k = ramp(s, 2.8, 4.2), z = ramp(s, 4, 5.6), sh = ramp(s, 5.4, 7.6), X = 206, Y = F - 30; room(F, now);
      // 门开着，老师已经出去了
      g.beginPath(); g.rect(8, F - 92, 78, 92); fill('#1c2c50'); ink(PALE, 0.85, 1.6); for (const [dx, dy] of [[14, 20], [40, 12], [62, 30], [30, 44], [70, 52]]) { ell(8 + dx, F - 92 + dy, 0.9, 0.9); fill('rgba(214,224,248,0.9)'); } seg(8, F - 22, 86, F - 22, PALE, 0.5, 0.8); seg(0, F - 94, 94, F - 94, PALE, 0.9, 3); for (let n = 0; n < 5; n++) { ell(lerp(92, 58, n / 5), F + 4 - n, 3.2 - n * 0.3, 1.4); fill(`rgba(${GOLD},${0.3 + 0.1 * n})`); } sage(lerp(96, 34, out), lerp(F - 30, F - 34, out), lerp(8.5, 4, out), now, 1);
      // 别的学生围过来问
      for (const [n, [x, y]] of [[112, F + 4], [152, F + 22], [258, F + 22], [300, F + 4]].entries()) { mat(x, y + 4, 14, PALE, 0.7); line(bez(x, y - 16, (x + X) / 2, y - 44, X + (x < X ? -10 : 10), Y - 2, 10), cl(ask * 1.4 - n * 0.1), PALE, 0.7 * (1 - 0.7 * k), 1.1); person(x, y - 12, 6.5, sh); }
      mat(X, F - 6, 24);
      // 曾子把那根线拆开来看：一股是忠，把自己这点光全送给对方；一股是恕，把自己的心放到对方的位置上
      const top = lerp(Y - 12, 152, k); seg(X, Y - 12, X, top, GOLD, 1, 2.2); const A = bez(X, 152, 196, 104, 150, 86, 14), B = bez(X, 152, 250, 168, 292, 150, 14); line(A, z, GOLD, 1, 1.6); line(B, z, GOLD, 1, 1.6);
      if (sh > 0.01) dim(sh, () => {
        glow(112, 76, 56, 40, GOLD, 0.3); const G1 = [140, 84], G2 = [88, 62], Q = bez(...G1, 118, 60, ...G2, 12); path(Q); ink(GOLD, 0.25, 7); path(Q); ink(GOLD, 0.95, 1.4); for (let m = 0; m < 5; m++) { const t = mod(now * 0.5 + m / 5, 1); light(...along(Q, t), 2, GOLD, 1); } light(...G1, 6.5, GOLD, 1); light(...G2, 4.6, LAMP, 1); ring(...G2, 9, GOLD, 0.9, 1.1);
        glow(322, 144, 56, 40, GOLD, 0.3); const H1 = [302, 150], H2 = [350, 132], t = 0.5 - 0.5 * Math.cos(now * 1.3); seg(...H1, ...H2, GOLD, 0.6, 1.1); light(...H1, 6.5, GOLD, 1); light(...H2, 5, LAMP, 1); ring(lerp(H1[0], H2[0], t), lerp(H1[1], H2[1], t), 10.5, GOLD, 1, 1.5); ring(...H1, 10.5, GOLD, 0.35, 0.9);
      });
      person(X, Y, 9, 1); ring(X, Y, 16, GOLD, 0.9, 1.3);
    },

    found({ s, now }) {
      const F = 200, a = ramp(s, 0.5, 3.2), b = ramp(s, 3.6, 6.2), BX = 206, BY = F + 34; sky(0.75); dawn(0.3); hills(F - 6, L, R, 0.85); ground(F); for (const [x, z] of [[-100, 1.6], [-240, 1.9], [-360, 1.5], [300, 1.2], [520, 1.6], [650, 1.9], [770, 1.5]]) tree(x, F + 3, z, now);
      // 路中间有人掉了一包东西；一行脚印通到那户人家
      hut(120, F + 2, 0.86, 0.5 + 0.5 * a); band(F + 18, F + 46);
      const T = bez(BX - 6, BY - 6, 190, F + 12, 140, F + 8, 12); for (let n = 1; n < 12; n++) { ell(T[n][0] + (n % 2 ? 2.5 : -2.5), T[n][1], 2.6, 1.3, -0.5); fill(`rgba(${PALE},0.6)`); }
      at(BX, BY, -0.25, () => bale(0, 0, 22, 15, 1)); const sh = [[228, BY - 2], [237, BY + 3], [246, BY - 3], [255, BY + 2], [263, BY - 2]]; path([[218, BY - 3], ...sh]); ink(PALE, 0.6, 0.7); sh.forEach(([x, y]) => { ell(x, y, 3.2, 2.3, 0.4); fill(`rgba(${SHELL},1)`); seg(x - 2, y - 0.6, x + 2, y + 0.6, '90,80,60', 1, 0.6); });
      // 君子看的是：这是谁的，该不该拿（金线顺着脚印找到主人家）
      const P = [...bez(86, F + 22, 140, F + 60, BX - 4, BY - 8, 14), ...T, [124, F - 4]]; line(P, a, GOLD, 0.95, 1.8); flow(P, now, a, GOLD, 2, 2.2); glow(120, F - 14, 50 * a, 36 * a, GOLD, 0.5 * a);
      mat(74, F + 34, 18); sage(76, F + 18, 9, now);
      // 小人看的是：一枚、两枚……能得多少
      sh.forEach(([x, y], n) => { const q = cl(b * 5.4 - n); line(bez(326, F + 16, (326 + x) / 2, y - 26 - n * 3, x, y - 3, 10), q, PALE, 0.85, 1.1); ring(x, y, 5, PALE, q, 1); if (q > 0.5) seg(312 + n * 7, F - 16, 313 + n * 7, F - 5, PALE, 0.95, 1.8); });
      light(330, F + 20, 8.5, LAMP, 0.85); ring(330, F + 20, 14, COLD, b, 1.2);
    },

    level({ s, now }) {
      const F = 228, see = ramp(s, 0.3, 1.6), k = ramp(s, 2, 5.6), eq = ramp(s, 5.6, 7.2), WX = 104, WY = 112, X = 292, y = lerp(F - 14, WY + 2, k); room(F, now);
      // 左边的贤人坐在高高的土台上
      g.beginPath(); g.rect(WX - 46, WY + 22, 92, F - WY - 22); fill('#1a2544'); ink(PALE, 0.85, 1.2); for (let q = WY + 30; q < F; q += 8) seg(WX - 44, q, WX + 44, q, PALE, 0.15, 0.5); mat(WX, WY + 16, 26); glow(WX, WY, 70, 56, GOLD, 0.5); rays(WX, WY, 17, 23, 14, GOLD, 0.9, now * 0.1); person(WX, WY, 10, 1);
      // 他看见了，把自己脚下的土一层层垫起来，垫到一样高，光也一样亮
      g.setLineDash([5, 5]); seg(WX + 30, WY, lerp(WX + 30, X + 40, see), WY, GOLD, 0.8 * see, 1.2); g.setLineDash([]);
      const h = F - (y + 20); for (let n = 0; n * 13 < h; n++) { const hh = Math.min(13, h - n * 13); g.beginPath(); g.rect(X - 34, F - n * 13 - hh, 68, hh); fill('#1a2544'); ink(PALE, 0.45, 0.8); }
      if (s < 2) line(bez(X - 6, F - 20, 200, 90, WX + 16, WY - 6, 16), see, PALE, 0.6 * (1 - ramp(s, 1.6, 2)), 1);
      mat(X, y + 14, 22); person(X, y, lerp(7, 9, k), k); ring(X, y, 15, GOLD, eq, 1.3);
    },

    basin({ s, now }) {
      const F = 216, see = ramp(s, 0.3, 1.6), turn = ramp(s, 1.9, 3.4), clean = ramp(s, 4, 6.6), X = 150, Y = F - 34, BX = 196, BY = F + 6; stage(now, F, [[-80, 1.6], [-210, 1.9], [-340, 1.5], [500, 1.6], [630, 1.9], [760, 1.5]]);
      // 右边是不贤的那个：身上沾着红，东西倒了一地
      const UX = 338, UY = F + 12; at(366, F + 28, 1.35, () => jar(0, 0, 20)); bale(312, F + 34, 15, 10, 0.8); for (let n = 0; n < 7; n++) { const [p, q] = RND[n + 150]; ell(350 + p * 40, F + 30 + q * 10, 1.6, 1, p * 3); fill('#ffe2a0'); }
      light(UX, UY, 8, LAMP, 0.55); for (const [dx, dy] of [[4, -4], [-5, 2], [3, 5]]) { ell(UX + dx, UY + dy, 2.4, 1.8); fill(`rgba(${RED},1)`); } ring(UX, UY, 13, RED, 0.7, 1.1);
      // 他看了一眼，不去指那个人，转过来照自己（一盆水当镜子），把自己身上同样的一点红去掉
      line(bez(X + 8, Y, 250, Y - 40, UX - 12, UY - 8, 16), see, PALE, 0.8 * (1 - 0.75 * turn), 1.2);
      path([[BX - 13, BY + 24], [BX + 13, BY + 24], [BX + 17, BY + 34], [BX - 17, BY + 34]]); g.closePath(); fill('#26345a'); ink(GOLD, 0.95, 1.3);
      g.beginPath(); g.moveTo(BX - 34, BY); g.bezierCurveTo(BX - 33, BY + 36, BX + 33, BY + 36, BX + 34, BY); g.closePath(); fill('#26345a'); ink(GOLD, 0.95, 1.4); for (const q of [9, 16]) { g.beginPath(); g.moveTo(BX - 31 + q * 0.5, BY + q); g.quadraticCurveTo(BX, BY + q + 5, BX + 31 - q * 0.5, BY + q); ink(GOLD, 0.4, 0.7); } for (const e of [-1, 1]) { g.beginPath(); g.rect(BX + e * 36 - 2, BY + 3, 4, 8); ink(GOLD, 0.9, 1.3); }
      ell(BX, BY, 34, 9); fill('#13244c'); ink(GOLD, 0.95, 1.4); g.save(); ell(BX, BY, 32, 8); g.clip(); for (let n = 0; n < 3; n++) seg(BX - 24 + n * 14 + Math.sin(now + n) * 3, BY - 3 + n * 3, BX - 10 + n * 14 + Math.sin(now + n) * 3, BY - 3 + n * 3, PALE, 0.4, 0.7); const rx = BX - 8, ry = BY + 0.5; if (turn > 0.01) { g.save(); g.translate(rx, ry); g.scale(1, 0.55); light(0, 0, 7, LAMP, 0.9 * turn); light(0, 0, 7, GOLD, clean * turn); ell(3.4, 2.5, 2.3, 2.3); fill(`rgba(${RED},${turn * (1 - clean)})`); g.restore(); } g.restore();
      line(bez(X + 2, Y + 8, X + 8, BY - 20, rx, BY - 4, 12), turn, GOLD, 0.9, 1.5);
      mat(X - 4, F + 6, 20); person(X, Y, 9, clean); ell(X + 4, Y + 3.5, 2.4, 1.8); fill(`rgba(${RED},${turn * (1 - clean)})`); ring(X, Y, 16, GOLD, clean, 1.3);
    },

    remon({ s, now }) {
      const F = 226, say = ramp(s, 0.4, 2.2), no = ramp(s, 2.4, 3.4), bow = ramp(s, 3.6, 4.8), w = cl((s - 5) / 2.8), X = 200; stage(now, F, [[-100, 1.6], [-240, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      home(X, F, 152, 106); lamp(64, F, 46, 1, now); mat(112, F - 6, 44, ORA, 0.9); jar(332, F, 28); jar(312, F, 20);
      const P1 = [98, F - 52], P2 = [136, F - 38]; light(...P1, 10, ORA, 1); light(...P2, 7.8, ORA, 1);
      // 委婉地劝：一条又细又软的线，慢慢递过去
      const cx = w < 0.4 ? lerp(250, 316, ease(w / 0.4)) : lerp(316, 190, ease((w - 0.4) / 0.6)), cy = F - 22 + 9 * bow;
      { const P = Array.from({ length: 25 }, (_, n) => { const t = n / 24; return [lerp(238, 150, t), lerp(F - 26, F - 42, t) - Math.sin(Math.PI * t) * 18 + Math.sin(t * 9 - now * 1.5) * 2.2]; }); line(P, say, LAMP, 0.9 * (1 - 0.7 * no) * (1 - w), 1.1); if (no < 0.5) flow(P, now, say, LAMP, 2, 1.6); }
      // 父母不听（一道弧挡回来）；他不顶撞，身子放得更低，照旧恭敬
      if (no > 0.01) { for (const e of [0, 5]) { g.beginPath(); g.arc(112, F - 44, 46 + e, -0.7 * no, 0.5 * no); ink(ORA, no * (1 - e * 0.1), 2.2 - e * 0.2); } }
      dim(1 - w, () => mat(250, F - 4, 20, PALE, 0.8)); dim(ramp(w, 0.8, 1), () => mat(190, F - 4, 20));
      // 照旧为他们操劳：打水、端汤，没有一点红
      if (w > 0.4) bowl(w < 1 ? cx - 14 : 158, w < 1 ? cy + 12 : F - 12, 7, 0.85, 1, now); if (w > 0.02 && w < 1) for (let n = 1; n < 5; n++) { ell(cx + (w < 0.4 ? -1 : 1) * n * 7, cy + 4, 3 - n * 0.5, 3 - n * 0.5); fill(`rgba(${LAMP},${0.45 - n * 0.08})`); }
      person(cx, cy, 8.5, Math.max(bow * 0.7, w)); ring(cx, cy, 15, GOLD, bow, 1.3);
    },

    trip({ s, now }) {
      const H = 100, k = ramp(s, 0.8, 4.8), tie = ramp(s, 4.4, 6.4); sky(1); plane(H);
      for (const [x, y, z] of [[-70, 170, 1.3], [-210, 210, 1.7], [-350, 150, 1.2], [176, 150, 0.9], [226, 256, 1.5], [470, 230, 1.7], [600, 160, 1.2], [740, 220, 1.6]]) tree(x, y, z, now);
      // 远路一直通到天边（暗的，没有走）；近处有一个说得出名字的地方
      const P = [...bez(126, 238, 196, 246, 236, 208, 16), ...bez(236, 208, 268, 176, 312, 180, 14)], FARR = [...bez(312, 180, 372, 186, 384, 150, 12), ...bez(384, 150, 392, 122, 470, H + 3, 12), [640, H + 2]];
      track(FARR, 6, 0.5); for (let n = 1; n < FARR.length - 1; n += 2) seg(...FARR[n], ...FARR[n + 1], COLD, 0.5, 1); track(P, 10);
      hut(334, 166, 0.52, 0.85); hut(366, 172, 0.46, 0.85); hut(300, 160, 0.42, 0.85); glow(316, 160, 26 * tie, 26 * tie, GOLD, 0.6 * tie);
      // 家：父母在门口。孩子出门，父母的线一直牵着，知道他在哪里
      hut(58, 236, 1.2, 0.9); glow(100, 226, 60, 44, ORA, 0.3); const A = [104, 212]; light(...A, 8.6, ORA, 1); light(126, 230, 6.8, ORA, 1);
      const [x, y] = along(P, k), r = lerp(7.5, 5.6, k); { const Q = bez(A[0] + 6, A[1] - 4, (A[0] + x) / 2, Math.min(A[1], y) - 30 - 20 * k, x, y - r - 2, 20); path(Q); ink(ORA, 0.2, 5); path(Q); ink(ORA, 0.95, 1.5); flow(Q, now, 1, ORA, 2, 2); }
      person(x, y - r, r, tie); ring(x, y - r, r * 1.8, ORA, tie, 1.2);
    },

    unchanged({ s, now }) {
      const F = 226, yr = cl((s - 0.8) / 5) * 3, k = ramp(s, 6, 7.6), X = 166; stage(now, F, [[-110, 1.6], [-250, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      home(X, F, 142, 106);
      // 父亲的席空着，旁边只剩一圈光；他用过的东西、摆的位置，一样没动（橙色的角）
      mat(76, F - 6, 30, ORA, 0.9); glow(76, F - 66, 28, 28, ORA, 0.35); ring(76, F - 66 + Math.sin(now * 1.1) * 1.5, 9.5, ORA, 1, 1.8);
      desk(156, F - 24, 30, 24); for (let n = 0; n < 9; n++) slip(134 + n * 4.6, F - 31, 3.8, 12, 0.15); bowl(176, F - 24, 6, 0.5, 0, now); lamp(214, F, 52, 1, now); jar(42, F, 24); seg(232, F, 250, F - 62, PALE, 0.9, 2.2); path([[250, F - 62], [262, F - 58], [258, F - 50]]); ink(PALE, 0.95, 2.4);
      const corner = (x0, y0, x1, y1) => { void y0; seg(x0, y1, x1, y1, ORA, 0.95, 1.8); glow((x0 + x1) / 2, y1, (x1 - x0) / 2 + 6, 7, ORA, 0.35); };
      corner(40, F - 16, 112, F + 4); corner(122, F - 42, 190, F + 2); corner(202, F - 66, 226, F + 6); corner(28, F - 28, 56, F + 4); corner(228, F - 68, 266, F + 4);
      // 门外一年一捆新割的庄稼：三年
      for (let n = 0; n < 3; n++) sheaf(332 + n * 22, F + 10 - (n % 2) * 3, cl(yr - n));
      // 儿子坐在自己的席上（守丧的麻衣叠好放在旁边）
      mat(282, F - 4, 18); for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(256, F - 8 - n * 3.4, 15, 3.4); fill('#3b3f52'); ink('206,196,170', 0.8, 0.7); }
      person(282, F - 24, 8.5, k); ring(282, F - 24, 15, GOLD, k, 1.3); if (k > 0.01) line(bez(274, F - 30, 190, F - 96, 88, F - 70, 16), k, ORA, 0.7, 1.2);
    },

    years({ s, now }) {
      const F = 206, k = cl((s - 0.4) / 3.6), joy = ramp(s, 4, 5.4), fear = ramp(s, 5.2, 7), CX = 330, CY = F + 12; stage(now, F, [[-110, 1.6], [-250, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]); tree(40, F + 3, 2.7, now);
      // 父母坐在树下
      mat(76, F + 30, 34, ORA, 0.85); const A = [58, F + 6], B = [100, F + 18]; for (let n = 0; n < 2; n++) { const t = mod(now * 0.22 + n / 2, 1); ring(...A, 12 + t * 16, COLD, 0.7 * fear * (1 - t), 1); }
      light(...A, 10 - 1.4 * fear, ORA, 1 - 0.28 * fear); light(...B, 7.8 - 1.2 * fear, ORA, 1 - 0.28 * fear);
      // 一年摆一根算筹：两排，越摆越长
      path([[146, F + 8], [286, F + 8], [296, F + 44], [136, F + 44]]); g.closePath(); fill('#2a3350'); ink(PALE, 0.8, 1.1); glow(216, F + 26, 96 * joy, 34 * joy, GOLD, 0.55 * joy);
      for (let n = 0; n < 26; n++) { const r = n % 2, c = Math.floor(n / 2), x = 154 + c * 8.6 + Math.floor(c / 5) * 6 - r * 3, y = F + 18 + r * 16, q = cl(k * 26 - n); if (q > 0.01) seg(x, y - 5 * q, x + 1.4, y + 5 * q, GOLD, 1, 1.7); }
      // 记着的人：一边是高兴（金），一边是害怕（冷的、发抖的线）
      { const P = bez(CX - 8, CY + 2, 300, F + 4, 270, F + 20, 10); line(P, joy, GOLD, 0.95, 1.6); }
      { const P = Array.from({ length: 31 }, (_, n) => { const t = n / 30; return [lerp(CX - 6, B[0] + 12, t), lerp(CY - 8, B[1] - 8, t) - Math.sin(Math.PI * t) * 12 + Math.sin(t * 40 + now * 9) * 1.8 * Math.sin(Math.PI * t)]; }); line(P, fear, COLD, 0.9, 1.3); }
      mat(CX, CY + 16, 18); const jx = Math.sin(now * 12) * 1.2 * fear; light(CX + jx, CY, 8.5, LAMP, 1); heart(CX + jx, CY, 8.5, joy * 0.5); g.beginPath(); g.arc(CX + jx, CY, 15, Math.PI * 0.5, Math.PI * 1.5); ink(GOLD, joy, 1.4); g.beginPath(); g.arc(CX + jx, CY, 15, -Math.PI * 0.5, Math.PI * 0.5); ink(COLD, fear, 1.4);
    },

    unsaid({ s, now }) {
      const H = 98, out = ramp(s, 0.3, 1.1) * (1 - ramp(s, 1.3, 2)), walk = ramp(s, 2.2, 5.2), say = ramp(s, 5.4, 7.2), Y = 218, A = 62, B = 332, x = lerp(A, B, walk); sky(1); plane(H);
      for (const [x1, y, z] of [[-80, 170, 1.4], [-220, 220, 1.8], [-350, 160, 1.3], [128, H + 16, 0.8], [250, H + 12, 0.7], [470, 180, 1.4], [600, 230, 1.8], [740, 170, 1.3]]) tree(x1, y, z, now); tree(20, 190, 2.2, now);
      // 话要说到那根桩子那么远
      seg(B + 16, Y + 12, B + 16, Y - 30, PALE, 0.95, 2.6); ring(B + 16, Y - 35, 5, GOLD, 0.5 + 0.5 * walk, 1.5); for (let q = A; q < B + 10; q += 12) seg(q, Y + 12, q + 5, Y + 12, PALE, 0.3, 0.9);
      // 话到嘴边又收回去（盘成一圈）；先一步一步走到了，话才出口，正好和走过的一样长
      if (say < 1) { g.beginPath(); for (let q = 0; q < 12; q += 0.3) g.lineTo(A + 2 + Math.cos(q) * (1.5 + q * 0.75), Y - 42 + Math.sin(q) * (1.5 + q * 0.75)); ink(LAMP, 0.9 * (1 - say), 1.4); } wave(A + 12, A + 12 + 70 * out, Y - 42, now, LAMP, 0.8);
      for (let q = A + 12, n = 0; q < x - 4; q += 11, n++) { ell(q, Y + 10 + (n % 2) * 5, 3.2, 1.5, -0.2); fill(`rgba(${GOLD},0.9)`); }
      wave(A, lerp(A, B + 14, say), Y - 42, now, GOLD, 1, 4); if (say > 0.01) { glow((A + B) / 2, Y - 42, 150 * say, 20, GOLD, 0.3 * say); for (const q of [A, lerp(A, B + 14, say)]) seg(q, Y - 34, q, Y + 4, GOLD, 0.35 * say, 0.8); }
      person(x, Y - 4 - Math.abs(Math.sin(walk * 14 * Math.PI)) * 3 * (walk < 1 ? 1 : 0), 8.5, walk); ring(x, Y - 4, 15, GOLD, say, 1.3);
    },

    potter({ s, now }) {
      const H = 104, u = cl(s / 6.4), bad = ramp(s, 5.2, 5.8); sky(0.95); plane(H);
      for (const [x, y, z] of [[-90, 140, 1.1], [-240, 150, 1.3], [-360, 200, 1.6], [470, 140, 1.1], [620, 150, 1.3], [760, 200, 1.6]]) tree(x, y, z, now);
      // 晾坯的草棚，和地上两排大大小小的陶罐，中间只留一条窄道
      for (const q of [112, 200, 288]) seg(q, 150, q, 112, PALE, 0.9, 2.4); path([[98, 116], [120, 94], [280, 94], [302, 116]]); g.closePath(); fill('#1b2747'); ink(PALE, 0.95, 1.3); for (let n = 1; n < 16; n++) seg(lerp(120, 280, n / 16), 95, lerp(100, 300, n / 16), 115, PALE, 0.3, 0.6); seg(112, 134, 288, 134, PALE, 0.8, 1.6); for (let n = 0; n < 6; n++) bowl(128 + n * 29, 134, 6 + (n % 3), 0, 0, now); for (let n = 0; n < 4; n++) jar(140 + n * 40, 150, 13 + (n % 2) * 4, 0.7);
      for (let n = 0; n < 7; n++) { const [p, q] = RND[n + 170]; jar(58 + n * 47 + p * 12, 196 + q * 4, 26 + q * 16, 0.9); }
      // 一个个收着身子（外面一圈收得紧紧的）排成一行从窄道里过去
      for (const y of [208, 232]) for (let x = 30; x < 372; x += 12) seg(x, y, x + 5, y, PALE, 0.3, 0.8);
      for (let n = 0; n < 6; n++) { const x0 = -24 - n * 40, x = x0 + u * 440, y = 220 + Math.sin(x * 0.07) * 2; for (let q = x0; q < x - 8; q += 9) if (q > -30) { ell(q, 223, 2, 1); fill(`rgba(${GOLD},0.5)`); } light(x, y, 5.6, LAMP, 1); ring(x, y, 8.6, GOLD, 0.95, 1.5); }
      for (let n = 0; n < 6; n++) { const [p, q] = RND[n + 180], x = 78 + n * 50 + p * 12, h = 28 + q * 16; if (n === 5) { at(lerp(x, x + 8, bad), 262, 1.25 * bad, () => jar(0, 0, h, 0.9)); if (bad > 0.01) { glow(x + 14, 250, 26, 20, RED, 0.5 * bad); for (let m = 0; m < 3; m++) seg(x + 26 + m * 5, 236 - m * 2, x + 30 + m * 6, 230 - m * 3, RED, bad, 1.3); } } else jar(x, 262, h, 0.9); }
    },

    plant({ s, now }) {
      const H = 110, k = cl((s - 0.3) / 5.4) * 3, X0 = 34, X1 = 366, rows = [[158, 0.72], [192, 0.9], [232, 1.1]]; sky(0.6); dawn(0.42); plane(H);
      for (const [x, y, z] of [[-80, 150, 1.2], [-230, 140, 1.1], [-350, 160, 1.3], [470, 150, 1.2], [610, 140, 1.1], [750, 160, 1.3]]) tree(x, y, z, now); hut(318, H + 20, 0.56, 0.6); tree(360, H + 20, 0.7, now);
      // 一垄垄翻好的地
      rows.forEach(([y, z]) => { for (const q of [-9, 7]) seg(L, y + q * z, R, y + q * z, PALE, 0.4, 1); for (let x = L; x < R; x += 13 * z) seg(x, y + 6 * z, x + 5 * z, y - 8 * z, PALE, 0.12, 0.6); });
      // 做事：三垄苗，一口气插完
      const sprout = (x, y, z) => { seg(x, y, x, y - 7 * z, LEAF, 1, 1.3); path([[x - 4 * z, y - 10 * z], [x, y - 5 * z], [x + 4 * z, y - 11 * z]]); ink(LEAF, 1, 1.3); };
      let px = X0, py = rows[0][0], pz = rows[0][1];
      rows.forEach(([y, z], r) => { const q = cl(k - r), dir = r % 2 ? -1 : 1, head = dir > 0 ? lerp(X0, X1, q) : lerp(X1, X0, q); if (q > 0) { for (let x = dir > 0 ? X0 : X1; dir > 0 ? x < head - 2 : x > head + 2; x += dir * 12.5 * z) sprout(x, y + 3 * z, z); if (q < 1 || r === 2) { px = head; py = y; pz = z; } } });
      // 说话：从头到尾只慢慢出来这么短的一句
      wave(X0 - 4, X0 - 4 + 8 + 30 * (k / 3), 132, now * 0.4, GOLD, 0.95, 2.6); ring(X0 - 4, 132, 3, GOLD, 0.9, 1.2);
      const hop = k < 3 ? Math.abs(Math.sin(now * 9)) * 3 : 0; for (let n = 1; n < 5; n++) if (k < 3) { ell(px - (Math.floor(Math.min(k, 2.99)) % 2 ? -1 : 1) * n * 7, py - 8 * pz, 3 - n * 0.5, 3 - n * 0.5); fill(`rgba(${GOLD},${0.5 - n * 0.09})`); }
      sage(px, py - 9 * pz - hop, 7.5 * pz, now);
    },

    neigh({ s, now }) {
      const H = 112, k = cl((s - 0.5) / 4.2), lit = ramp(s, 4.4, 7), C = [200, 204]; sky(1); moon(54, 26, 0.8); plane(H);
      for (const [x, y, z] of [[-110, 160, 1.3], [-260, 220, 1.7], [-370, 150, 1.2], [500, 160, 1.3], [640, 220, 1.7], [770, 150, 1.2]]) tree(x, y, z, now);
      // 起先只有这一户亮着；一个一个从四面走过来，在旁边住下
      const N = [[150, 152, 0.56, 60, H + 6], [258, 150, 0.56, 420, H + 20], [92, 190, 0.8, -160, 170], [314, 186, 0.8, 600, 180], [44, 238, 0.98, -200, 262], [362, 236, 0.98, 640, 270], [130, 250, 1.05, 40, 330], [286, 252, 1.05, 380, 330]];
      glow(C[0], C[1] - 10, 90 + 130 * lit, 60 + 60 * lit, GOLD, 0.35 + 0.2 * lit);
      const one = ([x, y, z, ex, ey], n) => { const q = cl(k * 1.5 - n * 0.06), P = bez(ex, ey, (ex + x) / 2, (ey + y) / 2 + 14, x + 24 * z, y + 8 * z, 16), [lx, ly] = along(P, ease(q)); g.setLineDash([2, 5]); line(P, ease(q), PALE, 0.4, 1); g.setLineDash([]); hut(x, y, z, 0.9 * lit, ramp(q, 0.75, 1)); if (lit > 0.01) line(bez(C[0], C[1] - 8, (C[0] + x) / 2, (C[1] + y) / 2 - 16, x, y - 6 * z, 12), lit, GOLD, 0.6, 1); if (q > 0.01) person(lx, ly, 5.2 * z + 1, lit); };
      N.slice(0, 4).forEach(one); hut(...C, 1.1, 1); tree(164, C[1] + 2, 1.1, now); sage(C[0] + 34, C[1] + 8, 8.5, now); N.slice(4).forEach((q, n) => one(q, n + 4));
    },

    lord({ s, now }) {
      const F = 214, N = 5, shut = ramp(s, 5, 6), fall = ramp(s, 5.4, 7), HX = 288, MX = 108, x = lerp(MX, 44, fall), y = lerp(F - 6, F + 26, ease(fall)); stage(now, F, [[-90, 1.6], [-230, 1.9], [-350, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]);
      hall(HX, F, 1.05); glow(HX, F - 40, 60, 44, KING, 0.5 * (1 - 0.6 * shut)); light(HX, F - 40, 8.5, KING, 1); ring(HX, F - 40, 14, KING, 0.8, 1.2); rays(HX, F - 40, 17, 24, 12, RED, ramp(s, 2.6, 5), now * 0.3);
      // 劝了一次，又一次，又一次……
      for (let n = 0; n < N; n++) { const q = ramp(s, 0.3 + n * 0.95, 1.1 + n * 0.95), old = ramp(s, 1.2 + n * 0.95, 2 + n * 0.95), P = bez(MX + 10, F - 12, 180, F - 78 - n * 13, HX - 14, F - 44, 20); line(P, q, n < 2 ? GOLD : LAMP, 0.95 - 0.55 * old, 1.6); if (q > 0 && old < 1) flow(P, now, q, n < 2 ? GOLD : LAMP, 2, 2); if (q >= 1 && n > 1) { const [ex, ey] = P[18]; seg(ex - 5, ey - 5, ex + 5, ey + 5, RED, 0.9, 1.6); seg(ex - 5, ey + 5, ex + 5, ey - 5, RED, 0.9, 1.6); } }
      // 门关上了，他被赶下来，光也暗了
      if (shut > 0.01) dim(shut, () => { g.beginPath(); g.rect(HX - 36, F - 60, 72, 41); fill('rgba(12,19,39,0.9)'); ink(PALE, 0.8, 1.2); for (let q = -30; q <= 30; q += 10) seg(HX + q, F - 58, HX + q, F - 21, PALE, 0.4, 0.8); seg(HX - 40, F - 40, HX + 40, F - 40, RED, 0.95, 3); });
      mat(MX, F + 8, 22); for (let n = 1; n < 6; n++) if (fall > n / 6) { ell(lerp(MX, 44, n / 6), lerp(F - 6, F + 26, ease(n / 6)), 2.2, 2.2); fill(`rgba(${LAMP},0.4)`); }
      light(x, y, lerp(8.5, 6.4, fall), LAMP, 1 - 0.5 * fall); ring(x, y, 12, COLD, fall, 1.2); if (fall > 0.01) { g.beginPath(); g.arc(x, y - 4, 20, Math.PI * 1.1, Math.PI * 1.9); ink(RED, fall * 0.8, 1.4); }
    },

    friend({ s, now }) {
      const F = 216, N = 5, d = (n) => ramp(s, 1 + n * 1.05, 1.9 + n * 1.05), gap = Array.from({ length: N }, (_, n) => d(n)).reduce((a, b) => a + b, 0), AX = 132, BX = 222 + gap * 27, Y = F - 2; stage(now, F, [[-100, 1.6], [-240, 1.9], [-360, 1.5], [520, 1.6], [650, 1.9], [770, 1.5]]); tree(62, F + 3, 2.5, now);
      // 两个朋友本来对坐着，中间一张矮几、两碗酒
      mat(AX, F + 14, 22); desk(178, F + 2, 20, 14); bowl(170, F + 2, 6, 0.8, 0, now); bowl(187, F + 2, 6, 0.8, 0, now); dim(1 - cl(gap), () => mat(222, F + 14, 22, PALE, 0.8));
      // 劝一次，他挪远一点；劝了又劝，就坐到老远去了
      for (let n = 0; n < N; n++) { const q = ramp(s, 0.4 + n * 1.05, 1.2 + n * 1.05), old = d(n), P = bez(AX + 10, Y - 8, 176, F - 56 - n * 11, 214, Y - 10, 16); line(P, q, LAMP, 0.95 - 0.55 * old, 1.5); if (q > 0 && old < 1) flow(P, now, q, LAMP, 2, 1.8); }
      for (let q = 236; q < BX - 16; q += 10) { ell(q, F + 14, 2, 1); fill(`rgba(${COLD},0.7)`); }
      mat(BX, F + 14, lerp(22, 17, gap / N), PALE, 0.8); light(BX, Y + 2, lerp(8.5, 6.4, gap / N), LAMP, lerp(1, 0.6, gap / N)); if (gap > 0.5) { g.beginPath(); g.arc(BX, Y + 2, 13, Math.PI * 0.6, Math.PI * 1.4); ink(COLD, cl(gap - 0.5), 1.6); }
      light(AX, Y, 8.5, LAMP, 1); ring(AX, Y, 14, LAMP, 0.6, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
