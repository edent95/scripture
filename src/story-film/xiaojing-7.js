// 《孝经》第 7 章的画面：孝像天上的日月有常、像大地养万物，是人本来该有的行为；君王照着天地去做，自己先做，百姓跟着变好。没有情节，只画经文说的事。
// 孔子 = 金；曾子、百姓 = 蓝白；君王 = 紫；父母 = 橙；尹太师是大臣 = 嫩绿（同第 4 章）。孝、德行 = 金光；板起面孔、争抢、厌恶 = 红。讲的话 = 竹简，做的事 = 脚印（同第 4 章）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { KING, LAND, ORA, RED, WALL, props } from './xiaojing-kit.js';

export const BEATS = [
  { at: '真是太伟大了', set: 'awe', dur: 7, p: {} },
  { at: '是天上不变的常道', set: 'heaven', dur: 8, p: {} },
  { at: '是大地自然合宜的道理', set: 'earth', dur: 7.5, p: {} },
  { at: '是人该有的行为', set: 'three', dur: 6.5, p: {} },
  { at: '人就照着它做', set: 'three', dur: 8, p: { go: 1 } },
  { at: '效法天上日月的光明有常', set: 'shine', dur: 8, p: {} },
  { at: '依靠大地出产的好处', set: 'yield', dur: 8, p: {} },
  { at: '不用板起面孔就能成功', set: 'teach', dur: 8, p: {} },
  { at: '不用严厉就能治理好', set: 'order', dur: 8, p: {} },
  { at: '自己带头博爱众人', set: 'love', dur: 8, p: {} },
  { at: '没有人丢下自己的父母不管', set: 'keep', dur: 8, p: {} },
  { at: '向百姓讲明德行和道义', set: 'act', dur: 8, p: {} },
  { at: '自己带头恭敬谦让', set: 'defer', dur: 8, p: {} },
  { at: '用礼仪和音乐引导百姓', set: 'music', dur: 8, p: {} },
  { at: '百姓就知道什么事不能做', set: 'like', dur: 8, p: {} },
  { at: '威严显赫的尹太师', set: 'yin', dur: 6, p: { up: 1 } },
  { at: '百姓都在看着你', set: 'yin', dur: 8, p: { up: 1, look: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { three: { go: 0 }, yin: { up: 0, look: 0 } });

const LORD = '84,214,206', MIN = '168,232,96', SHI = '92,150,255', GREEN = '136,206,150', RIPE = '236,196,104', WATER = '120,176,230', WOOD = '#4a3d3a', WOODLINE = '222,184,146', INK = '40,34,40';
const RND = (() => { const r = seeded(709); return Array.from({ length: 900 }, () => r()); })();
/** 平原上的人 [x, y, 近大远小]，彼此隔开；skip 是要留空的地方 */
const spread = (seed, n, y0, y1, gap, skip) => { const r = seeded(seed), out = []; for (let t = 0; t < 9000 && out.length < n; t++) { const q = r() ** 1.2, y = lerp(y0, y1, q), x = L + r() * (R - L), k = lerp(0.55, 1, q); if (!skip(x, y) && out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.6) > gap * k)) out.push([x, y, k]); } return out.sort((a, b) => a[1] - b[1]); };
const CROWD = spread(733, 130, 190, 262, 28, (x, y) => Math.abs(x - 200) < 98 && y < 214);
const NEAR = spread(739, 46, 150, 256, 62, (x, y) => Math.hypot((x - 200) * 0.8, (y - 206) * 1.5) < 48 || (Math.abs(x - 200) < 86 && y < 184));
const TREES = [[-50, 1.7], [-140, 1.4], [-250, 1.8], [-370, 1.4], [452, 1.7], [544, 1.4], [652, 1.8], [772, 1.5]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { glow, ground, dim, bez, part, tree, hut, hall, mat } = props(K);
  const rect = (x, y, w, h, c, line = PALE, a = 0.85, lw = 1.1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a > 0) ink(line, a, lw); };
  const plain = (H) => { g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 8; n++) seg(L, H + n * n * 2.5, R, H + n * n * 2.5, PALE, 0.12, 0.6); };
  /** 一个人：自己颜色的光，外面一层父母给的橙线，心里那份孝 gold 有多亮 */
  const who = (x, y, r, now, { c = LAMP, a = 1, gold = 0 } = {}) => { light(x, y, r * 1.4, c, a); if (gold > 0.01) { ell(x, y, r * 0.66, r * 0.66); fill(`rgba(255,190,60,${gold * a})`); } const N = r > 4 ? 5 : 2; for (let n = 0; n < N; n++) { ell(x, y, r * 2.2, r * (0.55 + 0.5 * (n % 3)), (n * Math.PI) / N + now * 0.12); ink(ORA, 0.85 * a, r > 4 ? 1.1 : 0.7); } };
  const king = (x, y, r, now, gold = 0) => who(x, y, r, now, { c: KING, gold });
  const elders = (x, y, r, a = 1, gap = 2.6) => { light(x - r * gap * 0.5, y, r, ORA, a); light(x + r * gap * 0.5, y + r * 0.12, r * 0.92, ORA, a); };
  const flow = (P, k, now, a = 0.9, w = 1.4, c = GOLD) => { if (k <= 0.03 || a <= 0.01) return; path(part(P, k)); ink(c, a, w); if (k > 0.95) { const u = (now * 0.25 + P[0][0] * 0.013 + P[P.length >> 1][1] * 0.02) % 1; light(...P[Math.floor((u + 1) % 1 * (P.length - 1))], 1.6, c, 0.95 * a); } };
  /** 孝：从孩子弯过去、落到父母身上的几道金线 */
  const care = (x0, y0, x1, y1, k, now, h = 26, n1 = 3, a = 1, w = 1.4) => { for (let n = 0; n < n1; n++) flow(bez(x0, y0 - 3, (x0 + x1) / 2, Math.min(y0, y1) - h * (1 + n * 0.6), x1 + (n - 1) * 4, y1 - 4, 24), k, now, a * (0.98 - n * 0.16), w); };
  const sun = (x, y, r, now, a = 1) => { glow(x, y, r * 6, r * 6, GOLD, 0.6 * a); light(x, y, r, GOLD, a); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; seg(x + Math.cos(t) * r * 1.6, y + Math.sin(t) * r * 1.6, x + Math.cos(t) * r * 2.3, y + Math.sin(t) * r * 2.3, GOLD, 0.9 * a, 1.4); } };
  /** 弧上走到 u（0 左边升起，1 右边落下）的地方 */
  const arc = (X, Y, r, u, sy = 1) => [X - Math.cos(Math.PI * u) * r, Y - Math.sin(Math.PI * u) * r * sy];
  const millet = (list, now, { h = 30, c = RIPE, ear = 1 } = {}) => { if (h <= 1) return; const tops = []; g.beginPath(); for (const [x, y, k] of list) { const H = h * k, w = Math.sin(now * 1.1 + x * 0.05) * 1.6 * k; g.moveTo(x, y); g.quadraticCurveTo(x, y - H * 0.8, x + w, y - H); for (const [q, e] of [[0.32, -1], [0.5, 1], [0.68, -1]]) { g.moveTo(x + w * q, y - H * q); g.quadraticCurveTo(x + e * H * 0.16, y - H * (q + 0.16), x + e * H * 0.27, y - H * (q - 0.03)); } tops.push([x + w, y - H, k]); } ink(c, 0.85, 1.1); if (ear > 0.03) { g.beginPath(); for (const [x, y, k] of tops) { const q = ear * h * 0.24 * k; g.moveTo(x, y); g.quadraticCurveTo(x + q * 0.6, y - q * 0.55, x + q * 1.05, y + q * 0.7); } ink(RIPE, 0.95, 3.2); } };
  const sheaf = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); for (let n = -4; n <= 4; n++) { g.moveTo(n * 1.9, 0); g.quadraticCurveTo(n * 0.6, -11, n * 3.1, -25 + Math.abs(n)); } ink(RIPE, 0.95, 1.6); seg(-4, -11, 4, -11, ORA, 1, 2); });
  const bowl = (x, y, r, rot = 0) => at(x, y, rot, () => { g.beginPath(); g.moveTo(-r * 0.9, -r); g.quadraticCurveTo(0, -r * 2.25, r * 0.9, -r); g.closePath(); fill('#b58b3c'); ink(GOLD, 1, 1); g.beginPath(); g.moveTo(-r, -r); g.quadraticCurveTo(-r * 0.75, 0, -r * 0.3, 0); g.lineTo(r * 0.3, 0); g.quadraticCurveTo(r * 0.75, 0, r, -r); g.closePath(); fill('#3a5148'); ink(GOLD, 1, 1.2); });
  /** 夯土台：几级，顶边在 y */
  const dais = (x, y, w, n = 2, h = 11) => { for (let m = n - 1; m >= 0; m--) { const q = w + m * 13, t = y + m * h; rect(x - q, t, q * 2, h, '#2a2f58', PALE, 0.85, 1.1); for (let e = -q + 8; e < q; e += 11) seg(x + e, t + 2, x + e, t + h - 2, PALE, 0.22, 0.6); } };
  /** 一卷摊开的竹简，写着墨记。k 摊开多少 */
  const slips = (x, y, n, w, h, k = 1) => { const open = Math.max(1, Math.round(n * k)), X = x - (open * w) / 2; for (let m = 0; m < open; m++) { rect(X + m * w, y, w - 1, h, '#8a744e', '244,220,170', 0.95, 0.9); for (let q = 0; q < 5; q++) { const t = y + h * (0.16 + q * 0.15); seg(X + m * w + w * 0.3, t, X + m * w + w * (0.52 + 0.16 * RND[m * 5 + q]), t + (RND[m * 7 + q] - 0.5) * 2, INK, 0.95, 1.8); } } for (const q of [0.1, 0.9]) seg(X - 1, y + h * q, X + open * w, y + h * q, RED, 0.8, 1.2); };
  /** 一对对脚印，从 x0 走到 x1 */
  const steps = (x0, x1, y, k = 1, c = GOLD) => { for (let x = x0, n = 0; x < x1; x += 9 * k, n++) { ell(x, y + (n % 2 ? 2.6 : -2.6) * k, 3.1 * k, 1.5 * k); fill(`rgba(${c},0.95)`); } };

  return {
    awe({ s, now }) {
      const F = 226, r = 26 + 640 * ramp(s, 1, 6.4) ** 1.5, X = 200, Y = 204; sky(1); hills(F - 8, L, R, 1); ground(F);
      glow(X, Y, r * 1.25, r * 0.95, GOLD, 0.5 - 0.26 * ramp(s, 3, 6.4)); for (let n = 0; n < 4; n++) { const q = r - n * 30; if (q > 40) ring(X, Y, q, GOLD, 0.5 - n * 0.1, 1.3); } for (let n = 0; n < 6; n++) { const t = (now * 0.1 + n / 6) % 1, q = 60 + t * 420; if (q < r) ring(X, Y, q, GOLD, 0.75 * (1 - t) * Math.min(1, t * 6), 1.4); }
      // 从天子到百姓，光照到谁，谁就亮
      const lit = (x) => cl((r - Math.abs(x - X)) / 40);
      for (const [x, c, k] of [[12, KING, 0.5], [82, LORD, 0.42], [320, MIN, 0.42], [388, SHI, 0]]) { const q = lit(x); if (k) hall(x, F + 2, k); else hut(x, F + 2, 0.8, q); who(x, F + 16, 5, now, { c, a: 0.4 + 0.6 * q, gold: q }); }
      for (const [x, k] of TREES) { hut(x, F + 3, k * 0.55, lit(x)); who(x + 24, F + 16, 4.6, now, { a: 0.4 + 0.6 * lit(x), gold: lit(x) }); }
      // 师生坐着的那间屋子，剖开来看
      rect(142, 146, 116, F - 146, '#1b2340', PALE, 0.8, 1.2); glow(X, 200, 74, 42, GOLD, 0.55); for (const x of [142, 258]) rect(x - 3, 146, 6, F - 146, WOOD, WOODLINE, 0.95, 1); path([[120, 148], [160, 112], [240, 112], [280, 148]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 20; n++) seg(lerp(160, 240, n / 20), 113, lerp(122, 278, n / 20), 147, PALE, 0.28, 0.6);
      mat(172, 220, 17); mat(228, 220, 17); who(172, 206, 7, now, { gold: 0.8 * ramp(s, 0.2, 1.4) }); light(228, 205, 8.6, GOLD, 1);
    },

    heaven({ s, now }) {
      const F = 240, X = 200, k = cl(s / 7.4), t = now * 0.006; sky(0.35); 
      // 每一样各有一条自己的路，一直照着走
      for (const r of [92, 138, 184, 222, 262, 306, 354, 406, 462, 522]) { g.beginPath(); g.arc(X, F, r, Math.PI, TAU); ink(PALE, r < 140 ? 0.5 : 0.24, r < 140 ? 1.1 : 0.8); }
      [184, 222, 262, 306, 354, 406, 462, 522].forEach((r, m) => { const N = 7 + m; for (let n = 0; n < N; n++) { const u = (n / N + RND[m * 20 + n] * 0.06 + k * 0.3 + t) % 1, a = Math.sin(Math.PI * u) ** 0.4, P = []; for (let q = 0; q <= 8; q++) P.push(arc(X, F, r, Math.max(0, u - 0.09 * k * (q / 8)))); path(P); ink(LAMP, 0.55 * a, 1.1); const [x, y] = P[0]; light(x, y, 1.9 + RND[m * 9 + n], LAMP, a); } });
      const U = 0.03 + 0.42 * k, V = 0.34 + 0.4 * k; for (const [r, u, c] of [[138, U, GOLD], [92, V, LAMP]]) for (let q = 0.01; q < u - 0.05; q += r > 100 ? 0.03 : 0.045) { ell(...arc(X, F, r, q), 1.7, 1.7); fill(`rgba(${c},0.95)`); }
      sun(...arc(X, F, 138, U), 11, now); moon(...arc(X, F, 92, V), 1);
      ground(F); hills(F, L, R, 1); for (const [x, z] of [[112, 0.55], [150, 0.45], [262, 0.5], [306, 0.6], ...TREES.map(([a, b]) => [a, b * 0.45])]) tree(x, F + 6, z, now); hut(206, F + 8, 0.5, 0.9);
    },

    earth({ s, now }) {
      const F = 166, G = (x) => ramp(s, 0.3 + Math.abs(x - 200) * 0.006, 3.4 + Math.abs(x - 200) * 0.0075); sky(1); hills(F, L, R, 1);
      g.fillStyle = '#2c2434'; g.fillRect(L, F, R - L, 500); glow(200, 246, 520, 90, GOLD, 0.34); seg(L, F, R, F, WOODLINE, 0.95, 1.8); for (let n = 0; n < 190; n++) { ell(L + RND[n] * (R - L), F + 8 + RND[n + 200] * 110, 1.4 + RND[n + 400] * 2, 1.1 + RND[n + 400]); ink(WOODLINE, 0.32, 0.8); }
      const root = (x, k, z) => { for (let n = -2; n <= 2; n++) { const P = bez(x, F, x + n * 5 * z, F + 16 * z, x + n * 13 * z + (RND[Math.abs(x) % 90 | 0] - 0.5) * 8, F + (46 - Math.abs(n) * 9) * z, 14); if (k > 0.03) { path(part(P, k)); ink(GOLD, 0.9, 1.5 - Math.abs(n) * 0.25); const u = 1 - ((now * 0.3 + n * 0.23 + x * 0.01 + 9) % 1); if (k > 0.8) { ell(...P[Math.floor(u * 14)], 1.7, 1.7); fill('rgba(255,236,184,0.95)'); } } } };
      // 地里长出来的：庄稼、果树、瓜、花
      for (let x = -400, n = 0; x < R; x += 60, n++) { const k = G(x), T = n % 4; root(x, k, T === 1 ? 1.6 : 1);
        if (T === 0 || T === 2) millet([-18, -7, 5, 17].map((d, m) => [x + d, F, 0.85 + RND[n * 4 + m] * 0.3]), now, { h: 48 * k, c: GREEN, ear: ramp(k, 0.6, 1) });
        if (T === 1) { tree(x, F + 1, 2.1 * k, now); if (k > 0.75) for (const [dx, dy] of [[-22, -62], [-14, -50], [4, -88], [-7, -74], [12, -72], [25, -60], [16, -52]]) { ell(x + dx, F + dy, 3.6, 3.6); fill(`rgba(${ORA},${ramp(k, 0.75, 1)})`); } }
        if (T === 3) { path(part(bez(x - 28, F - 2, x, F - 26, x + 30, F - 3, 20), k)); ink(GREEN, 0.95 * cl(k * 6), 1.6); for (const [u, q] of [[-15, 0], [2, 1], [17, 0]]) if (k > 0.3) { const z = ramp(k, 0.3, 1); if (q) { ell(x + u, F - 8 * z, 11 * z, 8 * z); fill('#3f6b45'); ink(GREEN, 1, 1.2); for (const e of [-4, 0, 4]) { ell(x + u, F - 8 * z, Math.abs(e) * z + 0.3, 8 * z); ink(GREEN, 0.6, 0.8); } } else { seg(x + u, F - 12, x + u, F - 12 - 12 * z, GREEN, 0.9, 1.1); for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU; ell(x + u + Math.cos(t) * 3.4 * z, F - 27 * z + Math.sin(t) * 3.4 * z, 2.2 * z, 2.2 * z); fill('rgba(244,178,200,0.95)'); } } } }
      }
    },

    three({ s, now, p, B }) {
      const F = 196, X = 200, first = B.p.go ? 1 : 0, go = first ? cl((s - 0.8) / 6.2) : 0, me = first ? 1 : ramp(s, 2.8, 4.8), walk = first ? 1 : ramp(s, 0.4, 3), u = 0.12 + 0.68 * go, z = lerp(1.32, 1, p.go); sky(0.8); g.save(); g.translate(X, F); g.scale(z, z); g.translate(-X, -F); // 先近看一家，再退开看家家户户
     
      // 上面是天，下面是地，人在中间
      for (const [r, a] of [[142, 0.8], [172, 0.35]]) { g.beginPath(); g.arc(X, F, r, Math.PI, TAU); ink(GOLD, a, 1.3); } for (let n = 0; n < 9; n++) light(...arc(X, F, 172, (n / 9 + 0.05 + go * 0.2 + now * 0.004) % 1), 2, LAMP, 0.95); for (let q = 0.02; q < u - 0.05; q += 0.03) { ell(...arc(X, F, 142, q), 1.6, 1.6); fill(`rgba(${GOLD},0.95)`); } sun(...arc(X, F, 142, u), 10, now);
      hills(F, L, R, 0.9); g.fillStyle = '#2c2434'; g.fillRect(L, F + 14, R - L, 500); g.fillStyle = LAND; g.fillRect(L, F, R - L, 14); seg(L, F, R, F, PALE, 0.6, 1); seg(L, F + 14, R, F + 14, WOODLINE, 0.95, 1.6);
      const F2 = []; for (let x = L; x < R; x += 17) F2.push([x + RND[(x + 420) % 199] * 6, F + 48, 0.95]); g.fillStyle = '#1c3038'; g.fillRect(L, F + 26, R - L, 23); millet(F2, now, { h: 22, c: GREEN, ear: 0.9 }); seg(L, F + 48, R, F + 48, WOODLINE, 0.6, 1); g.beginPath(); for (const [x, y] of F2) for (const e of [-1, 0, 1]) { g.moveTo(x, y); g.lineTo(x + e * 4, y + 9); } ink(GOLD, 0.6, 1);
      // 太阳走到哪里，哪里的人家也照着做：孩子和父母之间，都是同一道弯弯的线
      const front = 560 * go; for (const x of [92, 308, 0, 400, -96, 496, -192, 592, -288, 688, -384, 784]) { const k = first ? cl((front - Math.abs(x - X)) / 90) : 0; hut(x, F + 2, 0.72, 0.1 + 0.9 * k); care(x - 14, F + 9, x + 13, F + 9, k, now, 22, 2, 1, 1.3); light(x - 14, F + 9, 4.4, LAMP, 0.5 + 0.5 * k); elders(x + 12, F + 9, 4.2, 0.5 + 0.5 * k); }
      glow(X, F - 4, 90, 60, GOLD, 0.5 * me); hut(X, F + 1, 1.3, 0.35 * me); mat(X, F + 14, 48); care(174, F + 6, 226, F + 6, me, now, 34, 4, 1, 1.7); who(lerp(92, 172, walk), F + 6, 7.4, now, { gold: me }); elders(228, F + 5, 7, 0.6 + 0.4 * me, 2.7);
      // 一条线从天上下来，穿过这一家，一直到地里
      dim((1 - p.go) * ramp(s + first * 9, 4.2, 6), () => { seg(X, F - 142, X, F - 57, GOLD, 0.95, 2); seg(X, F + 22, X, F + 60, GOLD, 0.95, 2); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; light(X, F - 142 + 85 * q, 1.8, GOLD, 0.95); if (n < 2) light(X, F + 60 - 38 * ((q * 2) % 1), 1.8, GOLD, 0.95); } }); g.restore();
    },

    shine({ s, now }) {
      const F = 232, X = 200, k = cl(s / 7), a = ramp(s, 0.6, 2.6), out = ramp(s, 2.6, 6.8), u = 0.2 + 0.16 * k, v = 0.66 + 0.16 * k; sky(0.7); hills(F - 6, L, R, 1); ground(F);
      g.beginPath(); g.arc(X, 214, 150, Math.PI, TAU); ink(PALE, 0.6, 1.2); const S = arc(X, 214, 150, u), M = arc(X, 214, 150, v); for (let q = 0.02; q < v - 0.07; q += 0.03) if (Math.abs(q - u) > 0.07) { ell(...arc(X, 214, 150, q), 1.5, 1.5); fill(`rgba(${GOLD},0.9)`); }
      for (let n = 0; n < 3; n++) { flow(bez(S[0], S[1], 150 + n * 10, 110 + n * 14, X - 5, 172, 24), a, now, 0.8 - n * 0.2, 1.4); flow(bez(M[0], M[1], 250 - n * 10, 110 + n * 14, X + 5, 172, 24), a, now, 0.8 - n * 0.2, 1.4, LAMP); } sun(...S, 11, now); moon(...M, 1);
      // 他也这样天天亮着，远近的人家照到的光一样多
      for (const [x, z] of [[90, 0.95], [310, 0.95], [14, 0.95], [386, 0.95], [-64, 0.95], [464, 0.95], [-142, 0.95], [542, 0.95], [-220, 0.95], [620, 0.95], [-298, 0.95], [698, 0.95], [-376, 0.95], [776, 0.95]]) { const q = ramp(out * 1.5 - Math.abs(x - X) * 0.0011, 0, 0.6); glow(x, F, 46, 40, GOLD, 0.45 * q); hut(x, F + 4, z, q); light(x - 11, F + 16, 4.4, LAMP, 0.45 + 0.55 * q); elders(x + 11, F + 16, 4, 0.45 + 0.55 * q); flow(bez(X, 176, (x + X) / 2, 150 - Math.abs(x - X) * 0.05, x, F - 34, 24), q, now, 0.75, 1.3); }
      dais(X, 194, 42, 4, 11); glow(X, 178, 90 + 40 * out, 70, GOLD, 0.6 * a); for (let n = 0; n < 3; n++) ring(X, 177, 22 + n * 9 + Math.sin(now * 1.4 + n) * 1.4, GOLD, a * (0.95 - n * 0.28), 1.5); king(X, 177, 8, now, 0.85 * a);
    },

    yield({ s, now }) {
      const H = 118, k = ramp(s, 0.4, 2.4), run = ramp(s, 2, 5.6), full = ramp(s, 4.6, 7); sky(1); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.7, 1);
      // 山边的树、左边的谷子地、右边的水田；中间高台上是君王
      for (let x = L + 8, n = 0; x < R; x += 27, n++) if (Math.abs(x - 200) > 64) tree(x + RND[n] * 9, H + 14 + RND[n + 40] * 8, 0.62 + RND[n + 80] * 0.2, now);
      path([[L, 146], [142, 146], [126, 206], [L, 206]]); g.closePath(); fill('#33302a'); ink(PALE, 0.4, 1); path([[258, 146], [R, 146], [R, 206], [274, 206]]); g.closePath(); fill('#1b3a60'); ink(PALE, 0.5, 1);
      for (const [y, z] of [[168, 0.7], [184, 0.85], [203, 1]]) { const A = []; for (let x = L; x < 132; x += 15 * z) A.push([x + RND[((x * 7 | 0) + 3000) % 300] * 4, y, z]); millet(A, now, { h: lerp(8, 25, k), c: RIPE, ear: k }); g.beginPath(); for (let x = 276; x < R; x += 16 * z) for (let n = -2; n <= 2; n++) { const h = lerp(5, 17, k) * z; g.moveTo(x + n, y); g.quadraticCurveTo(x + n * 2, y - h * 0.8, x + n * 3.4 * z, y - h); } ink(GREEN, 0.95, 1.1); for (let x = 268; x < R; x += 44) seg(x, y + 1.5, x + 24, y + 1.5, WATER, 0.7, 1); }
      path([[186, 160], [214, 160], [246, 290], [154, 290]]); g.closePath(); fill('#26325a'); ink(PALE, 0.6, 1); hall(200, 158, 0.72); glow(200, 138, 70, 44, KING, 0.4); king(200, 137, 5.6, now, 0.7);
      // 地里出产的，一样一样送到每一家
      for (const [x, z] of [[52, 1.05], [126, 1.05], [274, 1.05], [348, 1.05], [-30, 1.05], [430, 1.05], [-114, 1.05], [514, 1.05], [-200, 1.05], [600, 1.05], [-288, 1.05], [688, 1.05], [-376, 1.05], [776, 1.05]]) { const P = bez(x - 22, 190, x - 38, 208, x - 31, 238, 20); glow(x, 240, 42, 34, GOLD, 0.5 * full); hut(x, 250, z * 0.88, full); for (const [d, q] of [[-26, 0.62], [-35, 0.5]]) if (full > 0.05) sheaf(x + d, 254, q * full); for (let q = 0; q <= 20; q += 2) if (q / 20 < run) { ell(...P[q], 1.6, 1.6); fill(`rgba(255,220,140,0.95)`); } if (run > 0.05 && run < 0.98) sheaf(...P[Math.floor(run * 20)], 0.6); light(x + 6, 258, 4.2, LAMP, 0.5 + 0.5 * full); elders(x + 22, 258, 3.8, 0.5 + 0.5 * full); }
    },

    teach({ s, now }) {
      const F = 214, X = 200, Y = 166, hard = ramp(s, 0.2, 1.1) * (1 - ramp(s, 2.2, 3.4)), soft = ramp(s, 3.2, 6.8); sky(0.9); hills(F - 40, L, R, 1); plain(F - 40);
      // 板起面孔：又直又硬的红线压过去，人缩得远远的；收起来，换成温和的光，每个人心里本来就有的那一点自己亮起来
      glow(X, 200, 240, 110, GOLD, 0.45 * soft); dais(X, 186, 34, 2, 10);
      const P = []; for (let n = 0; n < 11; n++) { const t0 = Math.PI * (0.05 + 0.9 * (n / 10)), t = t0 + 0.17 * Math.sin(2 * t0), j = 1 + (RND[n + 50] - 0.5) * 0.16, far = lerp(1.18, 0.86, soft) + 0.16 * hard; P.push([X + Math.cos(t) * 152 * far * j, 190 + Math.sin(t) * 62 * Math.min(1.02, far) * j, 1]); } for (const e of [-1, 1]) for (let n = 0; n < 11; n++) P.push([X + e * (232 + n * 40 + RND[n + 70] * 16 + 24 * hard - 20 * soft), 192 + RND[n + 90 + e * 11] * 62, 0]);
      for (const [x, y, near] of P) { const dx = x - X, dy = y - Y, d = Math.hypot(dx, dy); if (hard > 0.02) seg(X + (dx / d) * 24, Y + (dy / d) * 24, X + dx * lerp(0.2, 0.86, hard), Y + dy * lerp(0.2, 0.86, hard), RED, hard * (near ? 0.95 : 0.45), 2.2); if (soft > 0.03) flow(bez(X, Y, X + dx * 0.5, Math.min(Y, y) - 22 - Math.abs(dx) * 0.08, x, y, 20), soft, now, near ? 0.8 : 0.4, 1.3); }
      for (const [x, y, near] of P) { const r = near ? 5.8 : 4.8; if (soft > 0.05) ring(x, y, r * (2.6 + 0.2 * Math.sin(now * 2 + x)), GOLD, 0.85 * soft, 1.1); who(x, y, r * (1 - 0.18 * hard), now, { a: 0.5 + 0.5 * soft - 0.1 * hard, gold: 0.35 + 0.65 * soft }); }
      if (hard > 0.02) { g.beginPath(); g.rect(X - 20, Y - 20, 40, 40); ink(RED, hard, 2.6); } king(X, Y, 8, now, 0.9 * soft); if (soft > 0.02) ring(X, Y, 25, GOLD, soft, 1.6);
    },

    order({ s, now }) {
      const F = 172, down = ramp(s, 1.6, 4.4), on = ramp(s, 3.4, 6); sky(1); hills(F - 4, L, R, 1); ground(F); for (const [x, z] of [[296, 0.85], [344, 0.85], [6, 0.85], [394, 0.85], ...[-46, -98, -150, -204, -256, -310, -362, 446, 498, 552, 604, 658, 710, 764].map((x) => [x, 0.85])]) hut(x, F + 4, z, 0.25 + 0.75 * on); hall(200, F + 4, 0.86); king(200, F - 24, 5.6, now, 0.5 + 0.4 * on);
      // 大路。命令写在竹简上，挂在路边；路两边本来插着尖桩，尖桩沉下去了，人照样走得整整齐齐
      rect(L, 196, R - L, 58, '#26325a', PALE, 0.75, 1.2); seg(L, 225, R, 225, PALE, 0.3, 1); glow(200, 225, 460, 40, GOLD, 0.4 * on);
      for (const [y, dir, off] of [[211, -1, 0], [240, 1, 19]]) for (let n = 0; n < 33; n++) { const w = R - L, messy = (1 - on) * (RND[n + (dir > 0 ? 40 : 0)] - 0.5), x = L + ((((n * (w / 33) + off + dir * now * 9 + messy * 26) % w) + w) % w); who(x, y + messy * 13, 4.6, now, { a: 0.6 + 0.4 * on, gold: 0.2 + 0.7 * on }); if (on > 0.3) for (let q = 1; q < 3; q++) { ell(x - dir * (9 + q * 5), y + 7, 1.6, 1.1); fill(`rgba(${GOLD},${0.8 * on})`); } }
      if (down < 0.99) for (const [y, h] of [[198, 24], [256, 30]]) { g.save(); g.beginPath(); g.rect(L, y - 60, R - L, 60); g.clip(); for (let x = L + 5; x < R; x += 13) { const t = y - h + h * down; path([[x - 3.4, y + 40], [x - 3.4, t + 7], [x, t], [x + 3.4, t + 7], [x + 3.4, y + 40]]); g.closePath(); fill('#4a2530'); ink(RED, 0.95, 1.1); } if (down < 0.8) seg(L, y - h * 0.45 + h * down, R, y - h * 0.45 + h * down, RED, 0.9, 2); g.restore(); }
      for (const x of [40, 124]) seg(x, 104, x, 180, WOODLINE, 0.95, 3); seg(34, 109, 130, 109, WOODLINE, 0.95, 3); glow(82, 134, 66, 40, GOLD, 0.45); slips(82, 113, 7, 10.5, 44);
    },

    love({ s, now }) {
      const H = 132, X = 200, walk = ramp(s, 0.2, 2.4), a = ramp(s, 2, 4.4), b = ramp(s, 4, 7); sky(1); hills(H, L, R, 1); plain(H); hall(X, H + 22, 0.8);
      // 君王先从高处走下来，到众人中间；他把爱送给身边的每一个人，后来那些人也这样对旁边的人
      const Y = lerp(H - 2, 206, walk); for (let y = H + 4; y < Y - 14; y += 8) { ell(X, y, 1.7, 1.3); fill(`rgba(${KING},0.9)`); }
      const near = NEAR.map(([x, y]) => Math.hypot((x - X) * 0.75, (y - 206) * 1.3) < 140), T = NEAR.map(([x, y], n) => (near[n] ? a : ramp(b * 1.35 - Math.abs(x - X) * 0.0011, 0, 0.5)));
      glow(X, 206, 180 * a + 20, 80, GOLD, 0.45 * a); NEAR.forEach(([x, y], n) => { if (near[n]) flow(bez(X, 206, (x + X) / 2, Math.min(y, 206) - 22 - Math.abs(x - X) * 0.1, x, y - 3, 22), a, now, 0.95, 1.6); else { let m = -1, d = 1e9; NEAR.forEach(([u, v], i) => { const q = Math.hypot(u - x, (v - y) * 1.6); if (Math.abs(u - X) < Math.abs(x - X) && q < d) { d = q; m = i; } }); if (m >= 0) flow(bez(NEAR[m][0], NEAR[m][1], (x + NEAR[m][0]) / 2, Math.min(y, NEAR[m][1]) - 20, x, y - 3, 18), T[n], now, 0.85, 1.2); } });
      NEAR.forEach(([x, y, k], n) => { const q = 0.4 + 0.6 * T[n]; glow(x, y, 30 * k, 22 * k, GOLD, 0.5 * T[n]); if (n % 3 === 0) elders(x, y, 5.2 * k, q); else who(x, y, 5.2 * k, now, { a: q, gold: T[n] }); });
      king(X, Y, 8, now, 0.9 * a); if (a > 0.02) ring(X, 206, 24, GOLD, a, 1.6);
    },

    keep({ s, now }) {
      const F = 216, out = ramp(s, 0, 1.6), back = ramp(s, 2.6, 5.4), c = ramp(s, 5, 7.2); sky(1); hills(F - 8, L, R, 1); ground(F); for (const [x, z] of [[-30, 1.2], [430, 1.2], [-262, 1.2], [662, 1.2]]) tree(x, F + 2, z, now);
      // 孩子越走越远，父母留在门口；后来一个个都回过头，走回父母身边
      for (const [x, z] of [[258, 1.75], [104, 1.15], [-104, 1.35], [-208, 1.1], [-340, 1.35], [510, 1.35], [602, 1.1], [742, 1.35]]) { const big = x === 258, hx = x, ex = x + 13 * z, y = F + (big ? 24 : 14), far = big ? 200 : 92, k = lerp(out, 0, back), kx = ex - 25 * z - far * k, r = big ? 7.4 : 5; glow(ex, y - 6, 70 * z, 44 * z, ORA, 0.2 + 0.4 * c); hut(hx, F + 2, z, 0.15 + 0.85 * back); mat(ex, y + (big ? 13 : 9), 17 * z); elders(ex, y, r * 0.95, 0.45 + 0.55 * back, 2.7);
        if (big) { steps(ex - 25 * z - far, ex - 25 * z - 14, y + 12, 1, out < 0.98 ? PALE : GOLD); } care(kx, y, ex, y, c, now, 20 * z, big ? 4 : 2, 1, 1.5); who(kx, y, r, now, { a: 0.55 + 0.45 * back, gold: back }); if (big && s > 1.4 && c < 0.6) flow(bez(ex - 8, y - 6, (ex + kx) / 2, y - 44, kx, y - 6, 24), ramp(s, 1.4, 2.8), now, 0.8 * (1 - c), 1.2, ORA); }
    },

    act({ s, now }) {
      const F = 172, open = ramp(s, 0.2, 2.2), wake = ramp(s, 2, 3.6), go = cl((s - 3) / 4.6); sky(1); hills(F - 6, L, R, 1); ground(F); for (const [x, z] of [[52, 1], [350, 1], ...TREES]) tree(x, F + 2, z * 0.9, now);
      // 道理写在竹简上，摊开给大家看；没有人推，每个人心里先亮，再自己迈开步子
      for (const x of [118, 282]) seg(x, 52, x, F + 2, WOODLINE, 0.95, 3.4); seg(108, 58, 292, 58, WOODLINE, 0.95, 3.4); glow(200, 96, 130, 60, GOLD, 0.45 * open); slips(200, 62, 13, 11, 66, open); dais(200, 160, 34, 2, 9); king(200, 146, 6.6, now, 0.9);
      for (const [y, z, gap, o] of [[200, 0.8, 58, 12], [224, 0.95, 70, 44], [250, 1.1, 82, 20]]) for (let x = L + o - 60, n = 0; x < R; x += gap, n++) { const w = ramp(wake * 1.5 - RND[n + y] * 0.5, 0, 1), d = go * (gap * 0.72) * (0.85 + RND[n + y + 30] * 0.3) * (w > 0.9 ? 1 : w), X = x + d; if (Math.abs(x - 200) < 330) flow(bez(200 + (X - 200) * 0.2, 128, (X + 200) / 2, 150, X, y - 8, 18), wake, now, 0.6, 1.1, GOLD); steps(x, X - 11, y + 8 * z, 0.95 * z); who(X, y, 5.4 * z, now, { a: 0.5 + 0.5 * w, gold: w }); }
    },

    defer({ s, now }) {
      const F = 200, k = ramp(s, 0.8, 3), tug = 1 - ramp(s, 3, 4.4), give = ramp(s, 4.2, 6.6); sky(1); hills(F - 34, L, R, 1); plain(F - 34);
      // 高处：君王从中间的座位退到一边、低下来，把座位让给客人
      hall(200, F - 26, 1.35); glow(200, 124, 60, 34, GOLD, 0.6 * k); mat(200, 140, 17); light(lerp(258, 200, k), lerp(142, 124, k), 6.6, MIN, 1); if (k > 0.05) for (let n = 0; n < 2; n++) { g.beginPath(); g.arc(200, 128, 15 + n * 7, Math.PI * 1.06, Math.PI * 1.94); ink(GOLD, k * (0.95 - n * 0.3), 1.5); } king(lerp(200, 146, k), lerp(124, 142, k), 6, now, 0.9 * k); if (k > 0.05) { ell(146, 153, 16, 3.4); ink(GOLD, k, 1.3); }
      // 百姓：两边抢一碗饭，扯来扯去；后来都松手，把碗往对方那边推
      for (const X of [200, 58, 342, -84, 484, -226, 626, -368, 768]) { const big = X === 200 ? 1 : 0.78, y = 232 + (X === 200 ? 4 : 0), w = Math.sin(now * 7 + X) * 7 * tug, a = lerp(24, 38, give) * big; rect(X - 19 * big, y + 7, 38 * big, 4, WOOD, WOODLINE, 0.95, 1); for (const e of [-1, 1]) seg(X + e * 15 * big, y + 11, X + e * 15 * big, y + 22, WOODLINE, 0.95, 2); if (tug > 0.02) for (const e of [-1, 1]) for (let n = -1; n <= 1; n++) seg(X + e * 9 + w, y - 4 + n * 3, X + e * a + w * 0.4, y + n * 5, RED, tug, 1.8); glow(X, y, 56 * big, 34, GOLD, 0.55 * give);
        for (const e of [-1, 1]) { if (give > 0.02) { flow(bez(X + e * a, y - 4, X + e * 8, y - 34 - (e > 0 ? 9 : 0), X - e * a, y - 6, 22), give, now, 0.95, 1.5); } if (tug > 0.05) for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + now; seg(X + e * a + w * 0.4 + Math.cos(t) * 13, y + Math.sin(t) * 13, X + e * a + w * 0.4 + Math.cos(t) * 18, y + Math.sin(t) * 18, RED, 0.9 * tug, 1.2); } who(X + e * a + w * 0.4, y, 6.4 * big, now, { gold: give }); } bowl(X + w, y + 7, 8.5 * big, w * 0.03); }
    },

    music({ s, now }) {
      const F = 176, k = ramp(s, 1.8, 5.4), hit = cl(s / 1.2); sky(1); hills(F - 6, L, R, 1); ground(F); for (const [x, z] of TREES) tree(x, F + 4, z, now);
      // 一架编钟；钟声一圈圈出去，本来东一个西一个的人，围成圈，一起起落
      for (let n = 0; n < 6; n++) { const t = (now * 0.16 + n / 6) % 1; ell(200, 120, 60 + t * 330, 30 + t * 170); ink(GOLD, 0.6 * (1 - t) * hit * Math.min(1, t * 5), 1.3); }
      glow(200, 112, 150, 70, GOLD, 0.45 * hit); for (const x of [104, 296]) { seg(x, 58, x, F + 2, WOODLINE, 0.95, 4); seg(x - 12, F + 3, x + 12, F + 3, WOODLINE, 0.95, 4); } for (const y of [66, 118]) { rect(96, y - 4, 208, 7, WOOD, WOODLINE, 0.95, 1.1); for (let x = 104; x < 300; x += 10) seg(x, y - 3, x + 5, y + 2, ORA, 0.6, 0.9); }
      const bell = (x, y, h, n) => at(x, y, Math.sin(now * 2.4 + n * 1.3) * 0.07 * hit, () => { const w = h * 0.4; seg(0, 0, 0, 7, WOODLINE, 1, 2.4); g.beginPath(); g.moveTo(-w * 0.72, 7); g.lineTo(w * 0.72, 7); g.lineTo(w, 7 + h); g.quadraticCurveTo(0, h * 0.78 + 5, -w, 7 + h); g.closePath(); fill('#54603c'); ink(GOLD, 1, 1.3); for (const q of [0.25, 0.42]) seg(-w * 0.76, 7 + h * q, w * 0.76, 7 + h * q, GOLD, 0.6, 0.8); for (const e of [-0.5, 0, 0.5]) { ell(e * w, 7 + h * 0.34, 1.2, 1.2); fill(`rgba(${GOLD},1)`); } });
      for (let n = 0; n < 8; n++) bell(121 + n * 22.6, 69, 22 + n * 0.8, n); for (let n = 0; n < 5; n++) bell(130 + n * 35, 121, 30 + n * 2.4, n + 9);
            const beat = Math.sin(now * 2) * 3, N = 14; if (k > 0.05) { ell(200, 226, 138, 28); ink(GOLD, 0.8 * k, 1.4); } const put = []; for (let n = 0; n < N; n++) { const t0 = (n / N) * TAU + now * 0.1, t = t0 + 0.14 * Math.sin(2 * t0), ox = 200 + Math.cos((n / N) * TAU + 0.9 * (RND[n] - 0.5)) * (104 + RND[n + 20] * 115), oy = 222 + Math.sin((n / N) * TAU) * 24 + (RND[n + 40] - 0.5) * 22; put.push([lerp(ox, 200 + Math.cos(t) * 138, k), lerp(oy + Math.sin(now * 2 + RND[n] * 9) * 3, 226 + Math.sin(t) * 28 + beat, k)]); }
      for (const e of [-1, 1]) for (let n = 0; n < 12; n++) { const x = 200 + e * (188 + n * 37); put.push([x + (1 - k) * (RND[n + 60] - 0.5) * 34, lerp(204 + RND[n + 80 + e * 12] * 48, 214 + (n % 2) * 22 + beat, k)]); }
      for (const [x, y] of put.sort((a, b) => a[1] - b[1])) who(x, y, 5.2, now, { a: 0.6 + 0.4 * k, gold: k }); king(200, 224 + beat * k, 7, now, 0.9);
    },

    like({ s, now }) {
      const F = 176, g1 = ramp(s, 0.4, 2), r1 = ramp(s, 1.6, 3.2), go = ramp(s, 3.4, 7); sky(1); hills(F - 6, L, R, 1); ground(F); for (const [x, z] of TREES) tree(x, F + 3, z, now); hall(200, F + 2, 0.9); king(200, F - 26, 6.4, now, 0.7);
      // 他喜欢的照成金色：孩子照顾父母；他厌恶的照成红色：两个人争抢
      path([[196, F - 24], [34, 190], [150, 212]]); g.closePath(); fill(`rgba(${GOLD},${0.2 * g1})`); path([[204, F - 24], [366, 190], [250, 212]]); g.closePath(); fill(`rgba(${RED},${0.2 * r1})`);
      ell(92, 204, 66 , 24); fill(`rgba(${GOLD},${0.2 * g1})`); ell(92, 204, 66, 24); ink(GOLD, 0.35 + 0.65 * g1, 1.8); ell(308, 204, 66, 24); fill(`rgba(${RED},${0.2 * r1})`); ell(308, 204, 66, 24); ink(RED, 0.35 + 0.65 * r1, 1.8);
      care(68, 204, 114, 204, g1, now, 24, 3, 1, 1.5); who(66, 204, 6, now, { gold: g1 }); elders(114, 204, 6); const w = Math.sin(now * 7) * 5; for (const e of [-1, 1]) { for (let n = -1; n <= 1; n++) seg(308 + e * 9 + w, 201 + n * 3, 308 + e * 31, 204 + n * 5, RED, 0.95, 1.8); who(308 + e * 34 + w * 0.4, 204, 5.6, now, { a: 0.85 }); } bowl(308 + w, 210, 8, w * 0.03);
      // 百姓看清楚了，都走到金色这一边
      for (let n = 0; n < 25; n++) { const o = L + 14 + n * 50 + RND[n + 10] * 12, e = lerp(-400, 178, n / 24) + RND[n + 10] * 6, y = 240 + (n % 3) * 11 + RND[n + 50] * 4, t = ease(cl(go * 1.35 - RND[n + 90] * 0.35)), x = lerp(o, e, t); who(x, y, 4.7, now, { a: 0.6 + 0.4 * t, gold: t }); if (o > 200 && t > 0.02) for (let q = x + 13; q < Math.min(o, x + 60); q += 8) { ell(q, y + 3, 1.4, 1); fill(`rgba(${GOLD},${0.7 * (1 - (q - x) / 62)})`); } }
    },

    yin({ s, now, p, B }) {
      const H = 168, X = 200, sit = B.p.look ? 9 : s, look = B.p.look ? ramp(s, 0.2, 2.6) : 0, k = B.p.look ? ramp(s, 3, 7) : 0, up = p.up * ramp(sit, 3, 5.4); sky(1); hills(H, L, R, 1); plain(H);
      glow(X, 92, 190 * up, 130 * up, MIN, 0.35 * up); for (let n = 0; n < 22; n++) { const t = Math.PI * (1 + (n + 0.5) / 22); seg(X + Math.cos(t) * 74, 104 + Math.sin(t) * 74, X + Math.cos(t) * (74 + (18 + (n % 2) * 16) * up), 104 + Math.sin(t) * (74 + (18 + (n % 2) * 16) * up), GOLD, 0.85 * up * (1 - 0.5 * look), 1.3); }
      // 高高的台阶，两排旗子
      for (let n = 4; n >= 0; n--) { const y = 118 + n * 16 + 100 * (1 - ramp(sit, 0.2 + (4 - n) * 0.35, 1.2 + (4 - n) * 0.35)), w = 50 + n * 13; if (y > 196 + n) continue; rect(X - w, y, w * 2, 17, ['#2c3a5e', '#293557', '#263151', '#222d4b', '#1f2945'][n], PALE, 0.85, 1.2); for (let q = -w + 8; q < w; q += 12) seg(X + q, y + 3, X + q, y + 14, PALE, 0.18, 0.6); } for (let y = 122; y < 198; y += 6) seg(X - 14, y, X + 14, y, GOLD, 0.7 * ramp(sit, 2.4, 3.2), 1);
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = X + e * (62 + n * 18), y = 134 + n * 16, f0 = ramp(sit, 2.4 + (2 - n) * 0.5, 3.4 + (2 - n) * 0.5); if (f0 <= 0.02) continue; g.save(); g.translate(0, y * (1 - f0)); g.scale(1, f0); seg(x, y, x, y - 56, WOODLINE, 0.95, 2); g.beginPath(); const f = Math.sin(now * 2 + n + e) * 3; g.moveTo(x, y - 55); g.quadraticCurveTo(x + e * 7, y - 58 + f, x + e * 15, y - 53); g.lineTo(x + e * 13, y - 30 + f); g.quadraticCurveTo(x + e * 6, y - 27, x, y - 30); g.closePath(); fill('#3f5a33'); ink(MIN, 0.95, 1.2); g.restore(); }
      const Y = lerp(182, 98, ramp(sit, 0.8, 3.2)); for (const [x, y] of CROWD.filter((_, n) => n % 2 === 0)) { if (look > 0.02) { const P = bez(x, y - 3, (x + X) / 2, (y + Y) / 2 - 14, X, Y + 4, 16); path(part(P, look)); ink(LAMP, 0.3 + 0.15 * (1 - k), 0.8); if (k > 0.02) { const Q = [...P].reverse(); path(part(Q, cl(k * 1.3))); ink(GOLD, 0.42, 1); } } }
      // 他亮成金色，看着他的人也一个个亮成金色
      for (const [x, y, z] of CROWD) { const q = ramp(k * 1.5 - Math.hypot(x - X, (y - 190) * 2) * 0.0011, 0, 0.45); light(x, y, 5 * z, LAMP, 0.5 + 0.2 * look + 0.3 * q); if (q > 0.02) { ell(x, y, 3 * z, 3 * z); fill(`rgba(255,196,72,${q})`); ring(x, y, 9.5 * z, GOLD, 0.9 * q, 1.1); } }
      who(X, Y, lerp(6, 9.5, up), now, { c: MIN, gold: cl(k * 3) }); if (k > 0.02) ring(X, Y, 27, GOLD, cl(k * 3), 2);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
