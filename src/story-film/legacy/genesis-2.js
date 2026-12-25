// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 2 章故事版的画面：第七天歇工、还没有草木的地、尘土捏的人、伊甸园、四条河、给活物起名字、一根肋骨。
// 光的说法（全书一致，见 genesis-kit.js）：上帝 = 没有轮廓的金光，不画样子；那人 = 金色光点带光圈，女人 = 偏桃色的金光点，都不画身体。
// 生命树、知道善恶的树：经文没说是哪一种树，画成两棵普通的大树；生命树的叶子带白金的光，善恶树的果子一半亮一半暗，不画成苹果。
// 第 3、4、5 章共用的布景在 eden(K) 里：上帝的光、两个人的光、大树、无花果叶、河、尘土、园子的底子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FRUIT, LEAF, WOODC, props } from '../genesis-kit.js';

export const BEATS = [
  { at: '六天里都造完了', set: 'rest', dur: 7, p: { six: 1 } },
  { at: '到第七天', set: 'rest', dur: 6.5, p: { six: 1, seven: 1 } },
  { at: '赐福给第七天', set: 'rest', dur: 6.5, p: { six: 1, seven: 1, holy: 1 } },
  { at: '草和菜也没有长出来', set: 'bare', dur: 6.5, p: { dry: 1 } },
  { at: '从地里涌上来', set: 'bare', dur: 7, p: { dry: 1, spring: 1 } },
  { at: '捏成了人', set: 'dust', dur: 7, p: { gather: 1 } },
  { at: '吹进那人的鼻孔', set: 'dust', dur: 7, p: { gather: 1, breath: 1 } },
  { at: '栽了一个园子', set: 'plant', dur: 7.5, p: { grow: 1, come: 1 } },
  { at: '看着悦目', set: 'boughs', dur: 6.5, p: { on: 1 } },
  { at: '园子中间有生命树', set: 'two', dur: 7, p: { grow: 1 } },
  { at: '又从那里分开', set: 'rivers', dur: 7.5, p: { flow: 1 } },
  { at: '第一条叫比逊', set: 'pishon', dur: 7, p: { flow: 1 } },
  { at: '第二条叫基训', set: 'gihon', dur: 6.5, p: { flow: 1 } },
  { at: '第三条是底格里斯河', set: 'twin', dur: 7, p: { flow: 1 } },
  { at: '让他耕种园子', set: 'till', dur: 7.5, p: { go: 1 } },
  { at: '你都可以随意吃', set: 'allow', dur: 7, p: { on: 1 } },
  { at: '必定会死', set: 'forbid', dur: 7.5, p: { on: 1 } },
  { at: '独自一个不好', set: 'alone', dur: 6.5, p: { on: 1 } },
  { at: '看他叫它们什么', set: 'names', dur: 7.5, p: { come: 1 } },
  { at: '那人怎样叫每一个活物', set: 'names', dur: 7.5, p: { come: 1, call: 1 } },
  { at: '都有了名字', set: 'names', dur: 7, p: { come: 1, call: 1, go: 1 } },
  { at: '沉沉地睡着了', set: 'rib', dur: 6, p: { sleep: 1 } },
  { at: '取了他的一根肋骨', set: 'rib', dur: 7, p: { sleep: 1, lift: 1 } },
  { at: '造成一个女人', set: 'rib', dur: 7.5, p: { sleep: 0.25, lift: 1, make: 1 } },
  { at: '我骨头里的骨头', set: 'meet', dur: 6.5, p: { on: 1 } },
  { at: '要离开父亲和母亲', set: 'leave', dur: 7.5, p: { go: 1 } },
  { at: '却不觉得羞耻', set: 'open', dur: 7, p: { on: 1 } },
];
const START = {
  rest: { six: 0, seven: 0, holy: 0 }, bare: { dry: 0, spring: 0 }, dust: { gather: 0, breath: 0 }, plant: { grow: 0, come: 0 }, boughs: { on: 0 }, two: { grow: 0.12 },
  rivers: { flow: 0 }, pishon: { flow: 0 }, gihon: { flow: 0 }, twin: { flow: 0 }, till: { go: 0 }, allow: { on: 0 }, forbid: { on: 0 }, alone: { on: 0 },
  names: { come: 0, call: 0, go: 0 }, rib: { sleep: 0, lift: 0, make: 0 }, meet: { on: 0 }, leave: { go: 0 }, open: { on: 0 },
};

// ── 共用的布景 ──
export const EVE = '252,204,168', CLAY = '206,168,124';
/** 一棵大树的骨架：树枝一节一节分叉，固定种子。高 1，画的时候再放大 */
const growTree = (seed, spread = 0.52) => {
  const q = seeded(seed), limbs = [], tips = [];
  const go = (x, y, a, len, w, d) => { const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len; limbs.push([x, y, x1, y1, w, d, (q() - 0.5) * len * 0.3]); if (d >= 3) { tips.push([x1, y1, q() * 9]); return; } const n = d === 0 ? 3 : 2; for (let i = 0; i < n; i++) go(x1, y1, a + (i - (n - 1) / 2) * spread * (n === 3 ? 1.25 : 1.5) + (q() - 0.5) * 0.24, len * (0.66 + q() * 0.1), w * 0.6, d + 1); };
  go(0, 0, -Math.PI / 2 + 0.03, 0.34, 0.058, 0);
  const leaves = []; for (const [x, y] of tips) for (let n = 0; n < 13; n++) { const t = q() * TAU, r = Math.sqrt(q()) * 0.12; leaves.push([x + Math.cos(t) * r * 1.2, y + Math.sin(t) * r, q() * TAU, q()]); }
  const low = tips.slice().sort((a, b) => b[1] - a[1]), fruits = []; for (const [x, y, t] of [...low, ...low]) { const fx = x + (q() - 0.5) * 0.2, fy = y + 0.02 + q() * 0.09; if (fruits.every(([a, b]) => Math.hypot(a - fx, b - fy) > 0.115)) fruits.push([fx, fy, t]); }
  return { limbs, tips, leaves, fruits };
};
const TREE_LIFE = growTree(4242, 0.56), TREE_KNOW = growTree(918, 0.6), GRAINS = (() => { const q = seeded(77), out = []; for (let n = 0; n < 420; n++) { const t = q() * TAU, r = Math.sqrt(q()); out.push([Math.cos(t) * r, Math.sin(t) * r, (q() - 0.5) * 520, q(), q()]); } return out; })();

export function eden(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg } = K, P = props(K), { air, garden, ground, haze, plant, shape, person } = P;
  const see = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const veil = (c, a) => { if (a <= 0.01) return; g.fillStyle = `rgba(${c},${cl(a)})`; g.fillRect(L - 300, -500, R - L + 600, 1300); };
  const quad = (pts, c) => { path(pts); g.closePath(); if (c) fill(c); };
  const flip = (x, y, d, f) => at(x, y, 0, () => { g.scale(d, 1); f(); });
  /** 上帝：没有样子、没有圆面的一团金光（和第 6、8 章同一种画法） */
  const glory = (x, y, k, now, r = 100) => { if (k <= 0.01) return; haze(x, y, r * 2.7, r * 1.3, 1.5 * k); haze(x, y, r * 0.9, r * 0.6, 1.5 * k, '255,240,204'); for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, q = r * 0.34 + 4 * Math.sin(now + n * 1.7), b = r * (n % 2 ? 0.78 : 1.04) + 4 * Math.sin(now * 0.8 + n); seg(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, x + Math.cos(a) * b, y + Math.sin(a) * b * 0.8, '255,232,176', 0.5 * k, 0.9); } };
  /** 女人：偏桃色的金光，一圈光 */
  const she = (x, y, now, a = 1, r = 5, halo = 1) => { light(x, y, r * (1 + 0.05 * Math.sin(now * 2.1 + x)), EVE, a); ring(x, y, r * 2.2 + Math.sin(now * 1.3), EVE, 0.75 * a * halo, 1); };
  const him = person;

  /** 大树。x、y 树脚，h 高，grow 长到几成；kind life 生命树、know 善恶树；fruit 果子熟了几成，gone 前几个果子已经没了 */
  const tree = (kind, x, y, h, now, { grow = 1, fruit = 1, glow = 1, gone = 0 } = {}) => {
    const T = kind === 'life' ? TREE_LIFE : TREE_KNOW, life = kind === 'life', k = ease(cl(grow)); if (k <= 0.01) return;
    const lc = life ? '226,238,196' : LEAF, sway = (ty) => Math.sin(now * 0.7 + ty * 4) * 0.006 * -ty * 2;
    if (glow > 0.01) haze(x, y - h * 0.68, h * 0.75, h * 0.6, (life ? 0.75 : 0.42) * glow * k, life ? '255,240,204' : '214,150,196');
    at(x, y, 0, () => {
      const s = h * lerp(0.25, 1, k); g.scale(s, s);
      for (const e of [-1, 1]) { shape([[e * 0.02, -0.03], [e * 0.05, 0, e * 0.1, 0.012]]); ink(WOODC, 0.9, 0.018); }
      for (const [x0, y0, x1, y1, w, d, b] of T.limbs) { const m = cl(k * 4 - d * 0.7); if (m <= 0) continue; for (const [c, ww] of [[WOODC, w], ['58,44,32', w * 0.62]]) { shape([[x0 + sway(y0), y0], [(x0 + x1) / 2 + b, (y0 + y1) / 2, lerp(x0, x1, m) + sway(y1), lerp(y0, y1, m)]]); ink(c, 1, ww); } }
      for (let n = 0; n < 5; n++) seg(-0.012 + (n % 2) * 0.018, -0.03 - n * 0.055, -0.006 + (n % 2) * 0.014, -0.065 - n * 0.055, WOODC, 0.55, 0.005);
      const m = ease(cl(k * 2.2 - 1.2)); if (m <= 0.01) return;
      for (const [tx, ty] of T.tips) { ell(tx + sway(ty), ty, 0.105 * m, 0.088 * m); fill(life ? 'rgba(66,86,74,0.8)' : 'rgba(26,62,66,0.86)'); }
      for (const [lx, ly, a, q] of T.leaves) { ell(lx + sway(ly), ly, 0.021 * m, 0.0095 * m, a); fill(`rgba(${lc},${0.35 + 0.6 * q})`); }
      if (life) for (const [fx, fy, t] of T.fruits) { const q = 0.7 + 0.3 * Math.sin(now * 1.3 + t * 3); ell(fx + sway(fy), fy, 0.034 * fruit, 0.034 * fruit); fill(`rgba(255,240,190,${0.22 * q})`); ell(fx + sway(fy), fy, 0.0155 * fruit, 0.0155 * fruit); fill(`rgba(255,246,214,${q})`); }
      else T.fruits.forEach(([fx, fy], n) => { if (n >= gone && fruit > 0.02) half(fx + sway(fy), fy, 0.036 * fruit); });
    });
  };
  /** 善恶树的果子：上尖下圆，一半亮一半暗。经文没说是什么果子 */
  const half = (x, y, r) => at(x, y, 0, () => { const F = [[0, -r * 1.5], [r * 0.35, -r * 0.7, r, -r * 0.35, r, r * 0.25], [r, r * 0.95, r * 0.45, r * 1.2, 0, r * 1.2]]; for (const e of [-1, 1]) { g.save(); g.scale(e, 1); shape(F); g.closePath(); fill(e < 0 ? '#ffe9bd' : '#3b1f42'); g.restore(); } for (const e of [-1, 1]) { g.save(); g.scale(e, 1); shape(F); ink('244,196,214', 1, r * 0.16); g.restore(); } seg(0, -r * 1.5, r * 0.25, -r * 2.1, WOODC, 1, r * 0.2); });
  /** 无花果叶：五个圆瓣 */
  const figLeaf = (x, y, k, rot = 0, a = 1) => { if (k > 0.01) at(x, y, rot, () => { g.scale(k, k); const F = [[0, 8], [-10, 9, -15, 3], [-9, 0, -8, -2], [-20, -4, -19, -13], [-11, -14, -6, -9], [-10, -22, 0, -27], [10, -22, 6, -9], [11, -14, 19, -13], [20, -4, 8, -2], [9, 0, 15, 3], [10, 9, 0, 8]]; shape(F); g.closePath(); fill(`rgba(34,84,74,${a})`); ink(LEAF, a, 1.3); for (const [px, py] of [[0, -22], [-14, -10], [14, -10], [-10, 3], [10, 3]]) seg(0, 6, px, py, LEAF, 0.6 * a, 0.8); seg(0, 8, 0, 15, LEAF, a, 1.6); }); };
  /** 河：沿着 pts 走，两头宽 w0、w1；flow 流到几成；lit 亮不亮 */
  const river = (pts, w0, w1, flow, now, lit = 0) => {
    const N = 44, at1 = (q) => { const m = q * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(m)), f = m - i, A = pts[Math.max(0, i - 1)], B = pts[i], C = pts[i + 1], D = pts[Math.min(pts.length - 1, i + 2)]; return [0, 1].map((e) => 0.5 * (2 * B[e] + (C[e] - A[e]) * f + (2 * A[e] - 5 * B[e] + 4 * C[e] - D[e]) * f * f + (3 * B[e] - A[e] - 3 * C[e] + D[e]) * f ** 3)); };
    if (flow <= 0.01) return; const mid = []; for (let n = 0; n <= N; n++) { const q = n / N; if (q <= flow + 0.001) mid.push([...at1(q), q]); } if (mid.length < 3) return;
    const side = (e) => mid.map(([x, y, q], n) => { const a = mid[Math.max(0, n - 1)], b = mid[Math.min(mid.length - 1, n + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = lerp(w0, w1, q ** 1.5) * e; return [x - ((b[1] - a[1]) / d) * w, y + ((b[0] - a[0]) / d) * w * 0.7]; }), A = side(-0.5), B = side(0.5);
    path([...A, ...B.slice().reverse()]); g.closePath(); fill(lit > 0.5 ? '#2f5f9e' : '#244a80'); for (const pts2 of [A, B]) { path(pts2); ink(lit > 0.5 ? '255,226,158' : LAMP, 0.95, lit > 0.5 ? 1.7 : 1.1); }
    for (const e of [-0.24, 0, 0.22]) { const C = side(e); for (let n = 1; n < C.length - 1; n++) if ((n + Math.floor(now * 5) + (e ? 3 : 0)) % 6 < 3) seg(...C[n - 1], ...C[n], LAMP, 0.55, 0.9); }
  };
  /** 尘土：gather 从地上聚成一团（不是人形）；life 里面有了气息，尘土慢慢透出光来 */
  const dust = (x, y, r, gather, life, now) => { haze(x, y, r * 2.4, r * 2, 0.9 * life); for (const [gx, gy, far, a, b] of GRAINS) { const k = ease(cl(gather * 1.7 - a * 0.7)), t = now * 0.6 + b * TAU, w = Math.sin(Math.PI * k); const sx = x + far, sy = y + r + 6 + b * 40, ex = x + gx * r, ey = y + gy * r * 0.94, px = lerp(sx, ex, k) + Math.cos(t + k * 5) * w * 34, py = lerp(sy, ey, k) - w * (18 + 46 * b); const v = cl(life * 1.6 - Math.hypot(gx, gy) * 0.6); ell(px, py, 1.3 + b * 1.1, 1 + b * 0.9); fill(v > 0.5 ? `rgba(255,226,158,${0.55 + 0.45 * b})` : `rgba(${CLAY},${0.55 + 0.45 * b})`); } };
  /** 园子的底子：day 亮不亮，skip 空出来的地方 */
  const backdrop = (now, { day = 0.6, y = 148, deep = 128, k = 1, skip, bright = 0.85, soil = '#22334a' } = {}) => { air(day, y + 40); hills(y, L, R, 0.8); ground(y, soil); garden(y, deep, k, now, skip, bright); };
  /** 泥屋：平顶，泥抹的墙，没有窗，门洞里一点灯光 */
  const hut = (x, y, k, lit = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-37, 0], [-35, -20, -33, -35], [0, -39, 33, -35], [36, -18, 38, 0]]); g.closePath(); fill('#5a4538'); ink(CLAY, 1, 1.4); for (let n = 0; n < 16; n++) { const q = -30 + ((n * 23) % 60), w = -5 - ((n * 11) % 26); if (q > -6 && q < 14) continue; seg(q, w, q + 5, w - 1, CLAY, 0.45, 0.7); } for (let m = -26; m <= 26; m += 13) { ell(m, -31, 2.2, 2); fill('#3a2c22'); ink(WOODC, 0.9, 0.7); } shape([[-36, -36], [-18, -41, 0, -39], [20, -42, 36, -36]]); ink(CLAY, 1, 3.4); shape([[-6, 0], [-7, -14, -4, -21], [4, -25, 11, -21], [13, -12, 12, 0]]); g.closePath(); fill('#120d14'); ink(CLAY, 0.9, 1.1); if (lit > 0.01) { haze(3, -5, 15, 13, 1.2 * lit, '255,190,110'); } });
  /** 走过的脚印：从 a 到 b，k 走到几成 */
  const steps = (pts, k, c = GOLD, a = 0.75) => pts.forEach(([x, y], n) => { if (n / pts.length > k) return; const [x1, y1] = pts[Math.min(pts.length - 1, n + 1)], [x0, y0] = pts[Math.max(0, n - 1)], t = Math.atan2(y1 - y0, x1 - x0), e = n % 2 ? 1 : -1; at(x - Math.sin(t) * 3.4 * e, y + Math.cos(t) * 2.6 * e, t, () => { ell(0, 0, 3.4, 1.5); fill(`rgba(${c},${a})`); ell(-3.9, 0, 1.4, 1.1); fill(`rgba(${c},${a * 0.8})`); }); });
  /** 干裂的地 */
  const cracks = (list, k, c = '96,72,52', w = 1.4) => list.forEach((pts, n) => { const m = cl(k * 2 - (n % 5) * 0.2); if (m > 0.02) { path(pts.slice(0, 2 + Math.round(m * (pts.length - 2)))); ink(c, 0.95, w); } });
  return { ...P, see, veil, quad, flip, glory, she, him, tree, half, figLeaf, river, dust, backdrop, steps, cracks, hut };
}
/** 地上的裂缝，y0 到 y1 之间 */
export const crackle = (seed, count, y0, y1) => { const q = seeded(seed), out = []; for (let n = 0; n < count; n++) { let x = L + q() * (R - L), y = lerp(y0, y1, q()); const pts = [[x, y]]; for (let m = 0; m < 6; m++) { x += 8 + q() * 12; y += (q() - 0.5) * 13; pts.push([x, y]); } out.push(pts); } return out; };

// ── 这一章自己的 ──
const DRY = crackle(58, 34, 176, 292), PEBBLES = (() => { const q = seeded(12), out = []; for (let n = 0; n < 150; n++) out.push([L + q() * (R - L), 172 + q() * 124, 0.8 + q() * 2]); return out; })();
const SPRINGS = [[74, 238, 1.1], [186, 206, 0.9], [300, 244, 1.2], [372, 196, 0.8], [18, 194, 0.7], [-90, 226, 1.1], [-210, 210, 1], [-330, 240, 1.2], [480, 232, 1.1], [600, 206, 0.9], [720, 240, 1.2]];
const STANDS = [[40, 214, 2, 'fruit'], [100, 196, 1.6, 'round'], [152, 230, 1.9, 'fruit'], [262, 196, 1.6, 'palm'], [318, 226, 2, 'fruit'], [368, 200, 1.7, 'round'], [-60, 220, 2, 'palm'], [-150, 200, 1.8, 'fruit'], [-260, 224, 2, 'round'], [450, 222, 2, 'fruit'], [550, 200, 1.8, 'palm'], [650, 226, 2, 'fruit'], [760, 206, 1.8, 'round']];
const SEEDLINGS = (() => { const out = []; for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) out.push([L + 12 + n * 37 + r * 9, r]); return out; })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, palm, path, ring, seg, sky, shout, voice } = K;
  const E = eden(K), { air, backdrop, bird, cracks, deer, dust, eagle, fish, flip, garden, glory, ground, half, haze, him, land, lion, lizard, ox, plant, quad, river, see, shape, she, sheep, stork, sun, tree, veil } = E;
  const pome = (x, y, r) => at(x, y, 0, () => { for (const d of [-0.32, 0, 0.32]) { path([[d * r - r * 0.17, r * 0.85], [d * r * 1.5, r * 1.42], [d * r + r * 0.17, r * 0.85]]); g.closePath(); fill('#a24a3c'); ink(FRUIT, 1, 1); } ell(0, 0, r, r * 0.97); fill('#a24a3c'); ink(FRUIT, 1, 1.5); g.beginPath(); g.arc(-r * 0.15, -r * 0.1, r * 0.62, 2.6, 4.4); ink('255,214,180', 0.8, 1.4); });
  const fig = (x, y, r) => at(x, y, 0, () => { shape([[0, -r * 1.35], [r * 0.3, -r * 0.5, r, -r * 0.3, r, r * 0.35], [r * 0.9, r * 1.1, 0, r * 1.1], [-r * 0.9, r * 1.1, -r, r * 0.35], [-r, -r * 0.3, -r * 0.3, -r * 0.5, 0, -r * 1.35]]); g.closePath(); fill('#5a4a7c'); ink('206,190,236', 1, 1.4); for (const d of [-0.5, 0, 0.5]) { shape([[0, -r], [d * r * 1.5, 0, d * r * 0.7, r * 0.95]]); ink('206,190,236', 0.4, 0.8); } });
  const olive = (x, y, r) => { ell(x, y, r * 0.72, r); fill('#5d7a46'); ink('206,226,160', 1, 1.1); ell(x - r * 0.2, y - r * 0.3, r * 0.14, r * 0.26); fill('rgba(240,250,214,0.9)'); };
  const dates = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = -3; n <= 3; n++) { shape([[0, -12], [n * 3, 4, n * 5, 28 - Math.abs(n) * 2]]); ink(GOLD, 0.95, 1.1); for (let m = 0; m < 4; m++) { const q = 0.4 + m * 0.2; ell(n * 5 * q + (m % 2 ? 2 : -2), -10 + (36 - Math.abs(n) * 2) * q, 2.7, 4); fill('#b9682e'); ink('255,206,140', 0.9, 0.7); } } });
  /** 一根肋骨：弯弯的、两头圆；curl 越大越弯成圈 */
  const bone = (x, y, k, rot, curl, a = 1) => at(x, y, rot, () => { const r = lerp(30, 15, curl) * k, th = lerp(0.82, Math.PI, curl), cx = lerp(-r * 0.8, 0, curl), w = lerp(5.4, 3, curl) * k; g.beginPath(); g.arc(cx, 0, r, -th, th); ink('150,118,72', a, w + 2.4); if (curl < 0.6) for (const e of [-1, 1]) for (const d of [-1, 1]) { ell(cx + Math.cos(th) * r + d * w * 0.42, e * Math.sin(th) * r + e * w * 0.3, w * 0.52, w * 0.52); fill(`rgba(255,244,214,${a})`); ink('150,118,72', a, 1); } g.beginPath(); g.arc(cx, 0, r, -th, th); ink('255,244,214', a, w); });
  const beast = { lion: (now) => lion(0, 0, 0.62, now), deer: (now, t) => deer(0, 0, 0.72, t), ox: (now, t) => ox(0, 0, 0.66, t), sheep: (now, t) => sheep(0, 0, 0.98, t) };
  // 活物：[谁, 站在哪, 高低, 从哪来, 往哪走（起完名以后）]
  const LINE = [['sheep', 148, 252, 0, 138], ['ox', 222, 254, 1, 206], ['deer', 186, 206, 2, 272], ['lion', 276, 210, 3, 338], ['sheep', 298, 260, 4, 162], ['deer', 360, 250, 5, 298], ['ox', 470, 246, 6, 236], ['lion', 560, 226, 7, 370], ['deer', 650, 250, 8, 560]];
  const DAYS = [
    () => { g.fillStyle = '#ffe9bd'; g.fillRect(-18, -18, 18, 36); g.fillStyle = '#0a1022'; g.fillRect(0, -18, 18, 36); },
    (now) => { g.fillStyle = '#26508c'; g.fillRect(-18, -18, 36, 36); g.beginPath(); g.arc(0, 8, 13, Math.PI, TAU); g.closePath(); fill('#9fb6dc'); ink(GOLD, 1, 1.4); for (const y of [11, 15]) seg(-16, y + Math.sin(now) * 0.6, 16, y, LAMP, 0.8, 0.9); },
    (now) => { g.fillStyle = '#30486e'; g.fillRect(-18, -18, 36, 36); g.fillStyle = '#3a3430'; g.fillRect(-18, 9, 36, 12); plant('round', -4, 10, 0.5, now, 1); plant('wheat', 9, 11, 0.55, now, 2); },
    (now) => { g.fillStyle = '#16264a'; g.fillRect(-18, -18, 36, 36); sun(-6, -2, 5, now, 1); ell(9, 5, 4.4, 4.4); fill('#dfe7fb'); for (const [x, y] of [[8, -9], [13, -4], [2, 11]]) { ell(x, y, 0.9, 0.9); fill('#fff'); } },
    (now) => { g.fillStyle = '#24508a'; g.fillRect(-18, -18, 36, 36); g.fillStyle = '#5b7aa8'; g.fillRect(-18, -18, 36, 18); bird(0, -7, 0.62, now * 4); fish(0, 8, 0.32, now); },
    (now) => { g.fillStyle = '#30486e'; g.fillRect(-18, -18, 36, 36); g.fillStyle = '#23403f'; g.fillRect(-18, 9, 36, 12); at(-7, 10, 0, () => deer(0, 0, 0.27, 0.6)); light(7, 5, 1.7, GOLD, 1); light(12, 6, 1.6, EVE, 1); },
  ];

  return {
    rest({ s, now, p }) {
      // 上面七个圆，一天一个；下面是造完了的天地。第七天光静静地落下来，走兽都趴着、停着；然后第七个圆自己分出来
      const q = p.seven, h = p.holy; air(lerp(0.75, 0.42, q), 196); hills(150, L, R, 0.9); ground(150, '#22334a'); garden(150, 120, 1, now * (1 - 0.8 * q), (x, u) => u > 0.3 && u < 0.8 && x > 20 && x < 390, lerp(0.95, 0.75, q));
      const st = now * 2 * (1 - q); lion(70, 214, 0.62, now * 0.4); at(150, 206, 0, () => deer(0, 0, 0.68, st, q)); ox(262, 212, 0.62, st); sheep(330, 226, 0.95, st, q); sheep(206, 244, 1, st, q); flip(-90, 224, -1, () => deer(0, 0, 0.8, st)); ox(490, 230, 0.75, st); sheep(610, 238, 1, st);
      him(104, 246, now, 1, 4.6, 1); she(124, 248, now, 1, 4.6, 1);
      see(1 - q, () => { bird(60, 104, 0.9, now * 5); bird(330, 98, 0.95, now * 5 + 2); stork(230, 112, 0.8, now * 2.4); });
      haze(200, 80, 420, 150, 0.8 * q * (1 - 0.3 * h));
      for (let n = 0; n < 6; n++) { const on = p.six > 0.995 ? 1 : ease(cl(p.six * 6.6 - n)), x = 50 + n * lerp(50, 40, h) - h * 20, y = 44 + h * 4, r = lerp(18, 15, h); see(lerp(1, 0.55, h), () => { at(x, y, 0, () => { g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.closePath(); fill('#0c142a'); g.clip(); g.scale(r / 18, r / 18); see(on, () => DAYS[n](now)); g.restore(); ring(0, 0, r, on > 0.5 ? GOLD : PALE, on > 0.5 ? 1 : 0.4, on > 0.5 ? 1.6 : 1); }); }); }
      { const x = lerp(350, 324, h), y = lerp(44, 62, h), r = lerp(18, 30, h); haze(x, y, r * 4.4, r * 3.6, 1.2 * q); ell(x, y, r, r); fill(q > 0.02 ? `rgba(255,232,176,${0.25 + 0.65 * q})` : '#0c142a'); ring(x, y, r, q > 0.3 ? GOLD : PALE, q > 0.3 ? 1 : 0.4, q > 0.3 ? 1.8 : 1); if (h > 0.02) for (let n = 0; n < 3; n++) ring(x, y, r + 7 + n * 7 + Math.sin(now * 0.8 + n), GOLD, h * (0.8 - n * 0.22), 1.1); }
    },
    bare({ now, p }) {
      // 光秃秃的地，只有石头和裂缝，风吹着尘土；然后水从地里一处一处涌上来，把地漫湿
      const w = p.spring, d = p.dry; air(0.5, 190); hills(166, L, R, 0.9); ground(166, '#4a3d38'); g.fillStyle = `rgba(28,40,62,${0.55 * w})`; g.fillRect(L - 300, 167, R - L + 600, 600);
      for (const [x, y, r] of PEBBLES) { ell(x, y, r * 1.5, r); fill('#6b5a50'); ink(CLAY, 0.6, 0.6); } cracks(DRY, 0.05 + 0.95 * d, '24,16,18', 1.6); cracks(DRY, 1.2 * w, '70,124,190', 2.6 * w + 0.01);
      see(1 - w, () => { for (let n = 0; n < 46; n++) { const t = (now * 0.1 + n * 0.618) % 1, x = lerp(L, R, t), y = 150 + ((n * 37) % 11) * 11, pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([x + q * 74, y - Math.sin(q * 3 + n) * 5]); path(pts); ink(CLAY, 0.75 * d, 1.5); for (let m = 0; m < 6; m++) { ell(x + m * 14 + 5, y - 5 + ((m * 7) % 11), 1.6, 1.3); fill(`rgba(${CLAY},${0.8 * d})`); } } });
      if (w > 0.01) SPRINGS.forEach(([x, y, k], n) => { const m = ease(cl(w * 1.8 - (n % 4) * 0.2)); if (m <= 0.01) return; g.beginPath(); for (let q = 0; q <= 40; q++) { const t = (q / 40) * TAU, r = 1 + 0.16 * Math.sin(t * 3 + n * 2) + 0.1 * Math.sin(t * 5 + n); g.lineTo(x + Math.cos(t) * 62 * k * m * r, y + Math.sin(t) * 16 * k * m * r); } g.closePath(); fill('#2c5c98'); ink(LAMP, 0.95, 1.2); for (let q = 0; q < 3; q++) { const t = (now * 0.35 + q / 3) % 1; ell(x, y, 66 * k * m * t, 17 * k * m * t); ink(LAMP, 0.75 * (1 - t), 0.9); } for (let j = 0; j < 7; j++) { const t = (now * 0.4 + j * 0.37) % 1, dx = (((j * 5) % 7) - 3) * 13 * k * m, dy = (((j * 3) % 5) - 2) * 3.4 * k * m; ell(x + dx, y + dy, 2 + t * 11, 0.8 + t * 3.2); ink('236,244,255', 0.95 * (1 - t), 1.3); ell(x + dx, y + dy - 1, 3.2 * (1 - t), 2.2 * (1 - t)); fill('rgba(236,244,255,0.95)'); } });
    },
    dust({ now, p }) {
      // 地上的尘土旋起来聚成一团（不画人形）；上面的光送下一缕气息，那一团从里面亮起来
      const b = p.breath, x = 200, y = 192, lit = ease(cl(b * 2 - 0.9)); air(0.3, 200); hills(218, L, R, 0.7); ground(218, '#4a3d38'); for (const [px, py, r] of PEBBLES) if (py > 224) { ell(px, py, r * 1.4, r); fill('#6b5a50'); }
      glory(200, 24, 1, now, 78); ell(x, 224, 74, 12); fill('rgba(14,10,18,0.5)');
      haze(x, y, 46, 42, 0.5 * p.gather, CLAY); dust(x, y, 30, p.gather, lit, now);
      if (b > 0.01) { const k = cl(b * 1.9); for (let n = 0; n < 6; n++) { const pts = []; for (let q = 0; q <= k; q += 0.03) pts.push([x + (n - 2.5) * lerp(13, 2.5, q) + Math.sin(q * 6 - now * 2) * lerp(9, 4, q), lerp(58, y - 8, q)]); if (pts.length > 1) { path(pts); ink(n % 2 ? LAMP : '255,240,204', 0.85 - n * 0.07, n % 2 ? 1.1 : 1.8); } } }
      if (lit > 0.01) { him(x, y, now, lit, 9, lit); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; seg(x + Math.cos(a) * 38, y + Math.sin(a) * 36, x + Math.cos(a) * (n % 2 ? 50 : 60), y + Math.sin(a) * (n % 2 ? 47 : 56), '255,232,176', 0.7 * lit, 1); } }
    },
    plant({ now, p }) {
      // 天边在右边亮起来（东方）；草木一片一片长出来，那人的光从左边走进园子中间
      const k = p.grow; air(0.45, 190); haze(420, 140, 330, 150, 0.9, '255,214,150'); hills(148, L, R, 0.9); ground(148, '#2f3140');
      garden(148, 128, k, now, (x, u) => Math.abs(148 + 3 + 128 * u ** 1.2 - 246) < 16 && x < 240, 0.95);
      STANDS.forEach(([x, y, z, kind], n) => { const m = ease(cl(k * 2.2 - 0.25 - (n % 6) * 0.16)); if (m > 0.02) { ell(x, y, 26 * m * z * 0.6, 4 * m * z * 0.6); fill('rgba(8,14,26,0.45)'); plant(kind, x, y, z * m, now, n); } });
      const x = lerp(-60, 206, p.come), y = 246 - 3 * Math.abs(Math.sin(p.come * 16)); for (let n = 0; n < 15; n++) { const q = -60 + n * 18; if (q < x - 10) { ell(q, 251 + (n % 2) * 4, 3.2, 1.4); fill(`rgba(${GOLD},0.55)`); } } haze(x, y, 50, 34, 0.9); him(x, y, now, 1, 6.2);
    },
    boughs({ now, p }) {
      // 抬头近看：几根枝子垂下来，石榴、无花果、椰枣、橄榄一样一样熟了
      const k = p.on; air(0.72, 260); haze(200, 130, 330, 200, 0.45); const sw = (n) => Math.sin(now * 0.8 + n) * 2, m = (n) => ease(cl(k * 2 - n * 0.16));
      const bough = (pts, w) => { shape(pts); ink(WOODC, 1, w); shape(pts); ink('58,44,32', 1, w * 0.6); }, leaf = (x, y, r, a, c = LEAF) => at(x, y, a, () => { shape([[0, 0], [r * 0.5, -r * 0.34, r, 0], [r * 0.5, r * 0.34, 0, 0]]); g.closePath(); fill('#1f4f50'); ink(c, 1, 1.1); seg(0, 0, r * 0.9, 0, c, 0.5, 0.7); });
      for (const dx of [-520, 0, 520]) at(dx, 0, 0, () => {
        bough([[-70, -8], [30, 30, 120, 16]], 9); bough([[30, 14], [44, 40, 52, 58]], 4); bough([[96, 18], [112, 44, 118, 66]], 4); bough([[470, -14], [380, 34, 292, 18]], 9); bough([[352, 14], [340, 50, 334, 78]], 4); bough([[262, -20], [250, 40, 236, 74]], 5); bough([[180, -30], [186, 0, 184, 24]], 6);
        for (const [x, y, a] of [[-30, 6, 2.2], [0, 16, -0.6], [18, 20, 1.9], [40, 34, 0.3], [46, 44, 2.7], [70, 20, -0.9], [88, 20, 1.2], [110, 40, 0.1], [106, 34, 2.8], [120, 16, -0.3], [122, 18, 0.6]]) leaf(x, y, 25, a + sw(x) * 0.02);
        for (const [x, y, rot, z] of [[436, 14, 0.5, 1], [398, 26, -0.4, 1.1], [366, 20, 0.7, 0.9], [318, 24, -0.8, 1], [352, 54, 0.9, 0.95], [322, 62, -0.7, 0.95]]) E.figLeaf(x, y, z, rot + Math.PI + sw(x) * 0.02);
        for (let n = 0; n < 9; n++) { const q = n / 8, x = lerp(260, 236, q), y = lerp(-6, 74, q); leaf(x, y, 21, 0.5 + sw(n) * 0.02, '206,226,160'); leaf(x, y, 21, 2.7 + sw(n) * 0.02, '206,226,160'); }
        for (let n = 0; n < 11; n++) { const t = Math.PI * (n / 10); shape([[184, 22], [184 + Math.cos(t) * 26, 4 + Math.sin(t) * 6, 184 + Math.cos(t) * 50, 18 + Math.sin(t) * 26]]); ink(LEAF, 0.95, 2); }
        for (const [x, y, r, n] of [[52, 92, 27, 0], [118, 100, 30, 1], [6, 62, 19, 2]]) if (m(n) > 0.02) { seg(x, y - r * m(n), x + (x < 20 ? 0 : 0), y - r - 9, WOODC, 1, 2); haze(x, y, 60, 60, 0.5 * m(n), FRUIT); pome(x + sw(n) * 0.5, y, r * m(n)); }
        dates(184, 60, 1.6 * m(2)); for (const [x, y, n] of [[230, 88, 3], [246, 78, 3], [222, 72, 4], [252, 56, 4], [238, 106, 4]]) if (m(n) > 0.02) olive(x + sw(n) * 0.4, y, 10 * m(n));
        for (const [x, y, r, n] of [[334, 108, 21, 5], [382, 78, 19, 4], [298, 74, 17, 5]]) if (m(n) > 0.02) { haze(x, y, 48, 48, 0.4 * m(n), '206,190,236'); fig(x + sw(n) * 0.5, y, r * m(n)); }
      });
      // 底下一点金光：站在树下抬头看的那人
      ground(252, '#22334a'); garden(252, 40, 1, now, (x) => Math.abs(x - 200) < 26, 0.9); haze(200, 236, 80, 46, 0.9); him(200, 238, now, 1, 6.4);
    },
    two({ now, p }) {
      // 园子正中间两棵大树并排长起来：左边生命树（白金的光），右边知道善恶的树（果子一半亮一半暗）
      const k = p.grow; backdrop(now, { day: 0.5, skip: (x, u, kind) => (x > 10 && x < 390 && (u > 0.1 || kind === 'round' || kind === 'fruit' || kind === 'palm')), bright: 0.7 });
      for (const [x, y] of [[96, 232], [304, 232]]) { ell(x, y + 2, 62, 9); fill('rgba(8,14,26,0.45)'); }
      tree('life', 96, 232, 180, now, { grow: k, fruit: ease(cl(k * 3 - 2)) }); tree('know', 304, 232, 180, now, { grow: k, fruit: ease(cl(k * 3 - 2)) });
      for (const [x, y, z] of [[60, 246, 1], [150, 250, 0.9], [204, 244, 1], [250, 250, 0.9], [342, 246, 1]]) plant('grass', x, y, z, now, x); plant('flower', 180, 256, 1, now, 1); plant('flower', 226, 258, 0.9, now, 3);
      him(200, 262, now, 1, 5.4);
    },
    rivers({ now, p }) {
      // 从高处看：一条河从上面流进园子，出来分成四条，流到四方
      const f = p.flow, a = cl(f / 0.36), b = cl((f - 0.34) / 0.66); air(0.5, 90); hills(70, L, R, 1); ground(70, '#2a3346');
      const ENDS = [[[200, 146], [150, 156], [96, 186], [26, 184], [-60, 236], [-190, 320]], [[200, 146], [182, 172], [128, 206], [140, 248], [84, 284], [70, 340]], [[200, 146], [220, 174], [270, 204], [256, 248], [306, 284], [322, 340]], [[200, 146], [252, 154], [306, 186], [372, 182], [460, 236], [590, 320]]];
      garden(74, 206, 1, now, (x, u) => { const y = 77 + 206 * u ** 1.2; return Math.abs(x - 200) < 96 && y < 162 || ENDS.some((e) => e.some(([ex, ey], n) => { const [fx, fy] = e[Math.min(5, n + 1)]; for (let q = 0; q <= 1; q += 0.25) if (Math.hypot(lerp(ex, fx, q) - x, (lerp(ey, fy, q) - y) * 1.4) < 24) return true; return false; })); }, 0.75);
      ell(200, 126, 92, 27); fill('#234a48'); ink(LEAF, 0.9, 1.3); haze(200, 120, 130, 50, 0.6);
      river([[214, 62], [226, 84], [190, 106], [200, 130], [200, 150]], 6, 17, a, now, 0); for (const e of ENDS) river(e, 9, 30, b, now, 0);
      for (const [x, y, z, kind] of [[132, 122, 0.95, 'fruit'], [156, 112, 0.85, 'round'], [150, 138, 1, 'palm'], [246, 110, 0.85, 'palm'], [268, 124, 0.95, 'fruit'], [244, 138, 1, 'round'], [172, 128, 0.7, 'fruit'], [120, 134, 0.8, 'round'], [280, 134, 0.8, 'fruit']]) plant(kind, x, y, z, now, x);
      if (a > 0.98) for (let n = 0; n < 3; n++) { const t = (now * 0.3 + n / 3) % 1; ell(200, 148, 8 + t * 26, 3 + t * 8); ink(LAMP, 0.7 * (1 - t), 1); }
    },
    pishon({ s, now, p }) {
      // 比逊：河绕着一块地弯过去，地里露出金子，树干上淌着香树脂，地上有一条一条花纹的红玛瑙
      const f = p.flow, on = (n) => ramp(s, 1.6 + n * 0.9, 2.8 + n * 0.9); air(0.55, 130); hills(104, L, R, 0.9); ground(104, '#5a4a3a');
      river([[470, 112], [330, 118], [170, 122], [50, 140], [24, 190], [90, 246], [230, 270], [400, 268], [640, 300]], 8, 34, f, now, 1);
      for (const [x, y, k] of [[130, 206, 1], [168, 222, 0.8], [104, 190, 0.7], [152, 192, 0.7], [190, 204, 0.6]]) { const m = on(0); haze(x, y, 40 * k, 30 * k, 1.2 * m); at(x, y, k, () => { g.scale(k, k); path([[-14, 5], [-10, -7], [-1, -11], [9, -8], [14, 1], [8, 8], [-5, 9]]); g.closePath(); fill(m > 0.4 ? '#e8b84e' : '#6b5638'); ink('255,240,190', 0.3 + 0.7 * m, 1.3); path([[-10, -7], [-2, -1], [9, -8]]); ink('255,246,210', 0.8 * m, 0.9); path([[-2, -1], [-5, 9]]); ink('160,110,40', 0.9 * m, 0.9); }); }
      // 流树脂的矮树
      at(262, 232, 0, () => { for (const [c, w] of [[WOODC, 13], ['72,54,40', 9]]) { shape([[0, 0], [-6, -30, 4, -58]]); ink(c, 1, w); shape([[2, -46], [22, -66, 34, -84]]); ink(c, 1, w * 0.55); shape([[0, -50], [-14, -72, -26, -88]]); ink(c, 1, w * 0.55); } for (const [x, y] of [[-26, -92], [-38, -82], [-14, -98], [34, -90], [46, -80], [22, -98], [4, -96], [-4, -84], [14, -84]]) { ell(x, y, 12, 9); fill('#234a48'); ink(LEAF, 0.9, 1); } for (const [x, y, z, n] of [[4, -44, 5, 0], [-4, -30, 6, 1], [5, -20, 5, 2], [-2, -8, 6, 3]]) { const m = ease(cl(on(1) * 1.6 - n * 0.2)); if (m > 0.02) { haze(x, y, 18, 18, 0.9 * m); shape([[x, y - z * 1.5 * m], [x + z * m, y - z * 0.2, x + z * 0.8 * m, y + z * 0.4 * m], [x, y + z * 1.3 * m, x - z * 0.8 * m, y + z * 0.4 * m], [x - z * m, y - z * 0.2, x, y - z * 1.5 * m]]); g.closePath(); fill('#ffcf70'); ink('255,246,210', 1, 0.9); } } });
      for (const [x, y, k, rot] of [[326, 220, 1.15, 0.2], [352, 238, 0.85, -0.3], [318, 244, 0.7, 0.5]]) { const m = on(2); at(x, y, rot, () => { g.scale(k, k); ell(0, 0, 20, 13); fill(m > 0.4 ? '#b8452f' : '#5a4038'); ink('255,206,180', 0.4 + 0.6 * m, 1.4); g.save(); ell(0, 0, 20, 13); g.clip(); for (let q = -4; q < 5; q++) { g.beginPath(); g.moveTo(-24, q * 6 + 6); g.bezierCurveTo(-8, q * 6 - 7, 8, q * 6 + 9, 24, q * 6 - 4); ink(q % 2 ? '255,226,200' : '110,30,24', m, q % 2 ? 1.7 : 2.6); } g.restore(); ell(0, 0, 20, 13); ink('255,206,180', 0.4 + 0.6 * m, 1.4); }); }
      for (const [x, y, z, kind] of [[-40, 226, 1.4, 'palm'], [-120, 180, 1.3, 'round'], [450, 200, 1.4, 'palm'], [520, 230, 1.5, 'round'], [-220, 220, 1.5, 'palm'], [640, 200, 1.4, 'palm'], [384, 178, 1, 'grass'], [210, 160, 0.9, 'grass'], [300, 150, 0.8, 'grass']]) plant(kind, x, y, z, now, x);
    },
    gihon({ now, p }) {
      // 基训：大河在南边的高地和草原之间拐来拐去。伞一样的平顶树是那一带常见的
      const f = p.flow; air(0.62, 130); sun(318, 52, 17, now, 1); for (const [y, h, c] of [[118, 44, '#33405e'], [128, 26, '#26334f']]) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y - h * cl(0.5 + 0.75 * Math.sin(x * 0.021 + h))]); path(pts); g.lineTo(R, 330); g.lineTo(L, 330); g.closePath(); fill(c); path(pts); ink(PALE, 0.8, 1.1); }
      ground(128, '#4d4636'); river([[96, 126], [170, 134], [270, 146], [300, 168], [200, 186], [70, 200], [40, 232], [180, 262], [420, 286], [640, 330]], 5, 44, f, now, 1);
      const flat = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const [c, w] of [[WOODC, 5], ['72,54,40', 3]]) { shape([[0, 0], [-3, -20, 0, -34]]); ink(c, 1, w); for (const d of [-24, -10, 12, 26]) { shape([[0, -30], [d * 0.4, -44, d, -54]]); ink(c, 1, w * 0.5); } } for (const [dx, dy, rx] of [[-18, -56, 22], [18, -57, 24], [0, -62, 28]]) { ell(dx, dy, rx, 6.5); fill('#2f5644'); ink(LEAF, 0.95, 1.1); } });
      flat(352, 196, 0.8); flat(96, 178, 0.6); flat(122, 236, 1.25); flat(-80, 220, 1.3); flat(-230, 190, 1); flat(480, 216, 1.2); flat(610, 190, 1); flat(-350, 230, 1.3); flat(740, 230, 1.3);
      for (const [x, y] of [[230, 214], [252, 222], [280, 206], [318, 232], [160, 160], [360, 246], [24, 176], [-30, 250], [540, 250], [-150, 240], [680, 240]]) plant('wheat', x, y, 0.8, now, x); flip(238, 246, 1, () => deer(0, -8, 0.5, 0.6)); at(284, 232, 0, () => deer(0, 0, 0.44, 1.6, 1)); stork(210, 84, 0.8, now * 2.4); stork(150, 70, 0.62, now * 2.4 + 1);
    },
    twin({ now, p }) {
      // 底格里斯河和幼发拉底河：两条大河并排流过平原，近处是芦苇，岸边是椰枣树
      const f = p.flow; air(0.6, 130); haze(200, 116, 420, 60, 0.7, '255,214,150'); hills(112, L, R, 0.6); ground(112, '#3a4038');
      river([[250, 112], [226, 128], [190, 146], [150, 180], [60, 232], [-90, 330]], 4, 74, f, now, 1); river([[290, 112], [300, 130], [282, 150], [300, 190], [352, 240], [440, 330]], 4, 74, cl(f * 1.5 - 0.5), now, 1);
      for (const [x, y, k] of [[214, 176, 1.1], [240, 202, 1.5], [196, 236, 1.9], [262, 240, 1.7], [146, 140, 0.8], [338, 150, 0.8], [368, 180, 1.2], [30, 178, 1.2], [-70, 210, 1.6], [-190, 190, 1.4], [470, 220, 1.7], [580, 200, 1.5], [690, 226, 1.7], [-310, 220, 1.7]]) plant('palm', x, y, k, now, x);
      for (const [x, y] of [[226, 218], [214, 252], [250, 258], [100, 150], [380, 200], [-20, 190], [510, 240], [620, 230]]) plant('wheat', x, y, 1, now, x);
      const reed = (x, y, h) => { const w = Math.sin(now * 0.9 + x) * 4; shape([[x, y], [x + w * 0.2, y - h * 0.5, x + w, y - h]]); ink(LEAF, 0.95, 2); at(x + w, y - h, w * 0.02, () => { ell(0, -7, 2.6, 9); fill('#8a6438'); ink(GOLD, 0.9, 0.8); }); shape([[x, y - h * 0.3], [x + 10, y - h * 0.6, x + 20 + w, y - h * 0.62]]); ink(LEAF, 0.8, 1.5); };
      for (let n = 0; n < 60; n++) { const x = L + n * 21 + ((n * 7) % 9); if ((x > 70 && x < 330)) continue; reed(x, 304, 44 + ((n * 13) % 7) * 7); }
    },
    till({ now, p }) {
      // 那人的光沿着一行一行的土走过去，走过的地方土翻开、苗长出来；水沿着小沟跟着流
      backdrop(now, { day: 0.62, skip: (x, u) => u > 0.26, bright: 0.85 }); const x = lerp(-40, 330, p.go), Y = [204, 230, 260];
      plant('fruit', 36, 184, 1.5, now, 1); plant('round', 356, 180, 1.5, now, 2); plant('palm', 206, 178, 1.2, now, 3); plant('fruit', -120, 188, 1.6, now, 4); plant('palm', 500, 186, 1.5, now, 4); plant('round', 640, 188, 1.6, now, 4);
      Y.forEach((y, r) => { const z = 0.8 + r * 0.22; g.fillStyle = '#3f3230'; g.fillRect(L - 300, y - 5 * z, R - L + 600, 13 * z); for (let n = 0; n < 62; n++) { const q = L + n * 20 + r * 6; if (q > x + 6) { ell(q, y, 1.6, 1); fill(`rgba(${CLAY},0.5)`); continue; } g.beginPath(); g.arc(q, y + 2 * z, 7 * z, Math.PI, TAU); fill('#5b453a'); ink(CLAY, 0.9, 1); } g.fillStyle = '#2f62a2'; const wx = x - 26; if (wx > L) { g.fillRect(L - 300, y + 8 * z, wx - L + 300, 4 * z); seg(L, y + 8 * z, wx, y + 8 * z, LAMP, 0.8, 1); } });
      for (const [sx, r] of SEEDLINGS) { const k = ease(cl((x - sx - 10) / 90)); if (k > 0.02) plant(r === 1 ? 'wheat' : r === 2 ? 'flower' : 'grass', sx, Y[r] - 2, (0.75 + r * 0.24) * k, now, sx); }
      // 翻土的木棍
      seg(x + 12, 246, x + 24, 200, WOODC, 1, 3); seg(x + 12, 246, x + 9, 254, WOODC, 1, 5); for (let n = 0; n < 5; n++) { const t = (now * 0.8 + n / 5) % 1; ell(x + 10 + n * 4 - 8, 250 - 22 * t * (1 - t) * 3, 1.6, 1.3); fill(`rgba(${CLAY},${1 - t})`); }
      haze(x, 222, 52, 40, 1); him(x, 222, now, 1, 6.6);
    },
    allow({ now, p }) {
      // 园子里的树一棵接一棵亮起来，果子落到那人的光旁边：都可以吃
      const k = p.on; backdrop(now, { day: 0.5, skip: (x, u) => u > 0.28, bright: 0.55 });
      STANDS.forEach(([x, y, z, kind], n) => { const m = ease(cl(k * 2.4 - Math.abs(x - 200) / 330 - 0.1)); haze(x, y - 34 * z, 50 * z * 0.7, 46 * z * 0.7, 1.15 * m); see(0.42 + 0.58 * m, () => plant(kind === 'round' ? 'fruit' : kind, x, y - 4, z * (1 + 0.08 * m), now, n)); if (m > 0.05) { ell(x, y - 2, 24 * z * m, 5 * z * m); ink(GOLD, 0.9 * m, 1.3); } });
      [[150, 178, 176, 252], [262, 150, 226, 254], [318, 170, 246, 246], [44, 160, 156, 246], [104, 160, 190, 262], [368, 160, 214, 264]].forEach(([a, b, x, y], n) => { const t = ease(cl(k * 2.6 - 0.9 - n * 0.14)); if (t <= 0.01) return; const X = lerp(a, x, t), Y = lerp(b, y, t * t); if (n % 3 === 0) pome(X, Y, 5.5); else if (n % 3 === 1) fig(X, Y, 5); else olive(X, Y, 5); });
      haze(200, 236, 60, 40, 1); him(200, 236, now, 1, 6.6);
    },
    forbid({ s, now, p }) {
      // 别的树都暗下去，只剩这一棵；地上一圈发亮的界线。右边那一小点光照他说的，吃的那天就灭了，只剩一圈
      const k = p.on; backdrop(now, { day: 0.28, bright: 0.4, skip: (x, u, kind) => (x > 60 && x < 300 && (u > 0.2 || kind === 'round' || kind === 'fruit' || kind === 'palm')) }); veil('5,8,19', 0.25 * k);
      ell(176, 238, 66, 10); fill('rgba(8,14,26,0.5)'); tree('know', 176, 236, 214, now, { glow: 1.6 });
      for (let n = 0; n < 44; n++) { const t = -Math.PI / 2 + (n / 44) * TAU; if (n / 44 > k * 1.05) break; const x = 176 + Math.cos(t) * 92, y = 240 + Math.sin(t) * 21; const t2 = t + TAU / 44; seg(x, y, 176 + Math.cos(t2) * 92, 240 + Math.sin(t2) * 21, '255,190,130', 0.95, 2.4); } haze(176, 240, 110, 34, 0.5 * k, '255,170,120');
      him(52, 252, now, 1, 6);
      const d = ramp(s, 3.2, 6); { const f = ramp(s, 0.8, 2.8); half(lerp(262, 336, f), lerp(196, 212, f) - 22 * Math.sin(Math.PI * f), lerp(6.5, 9, f) * (1 - 0.999 * ramp(s, 2.8, 3.6))); } light(336, 232, 6.4, GOLD, 1 - d); ring(336, 232, 6.4, PALE, 0.4 + 0.6 * d, 1.5); if (d > 0.02) for (let n = 0; n < 8; n++) { const t = cl(d * 1.4 - n * 0.05); ell(336 + Math.sin(n * 2.4 + d * 3) * (3 + n), 224 - t * (10 + n * 5), 1.3 * (1 - t * 0.6), 1.3 * (1 - t * 0.6)); fill(`rgba(${GOLD},${0.8 * (1 - t)})`); }
    },
    alone({ s, now, p }) {
      // 很大一片地，只有一点光；旁边慢慢显出一个空着的圈
      const k = p.on; air(0.24, 200); haze(200, 180, 460, 60, 0.6, '240,170,110'); hills(178, L, R, 0.9); ground(178, '#1f2c44'); garden(178, 104, 1, now, (x, u, kind) => Math.abs(x - 200) < 110 || kind === 'round' || kind === 'fruit', 0.7);
      plant('round', 40, 200, 1.5, now, 1); plant('palm', 372, 196, 1.4, now, 2); plant('round', -120, 206, 1.7, now, 1); plant('palm', 520, 206, 1.6, now, 2);
      const x = lerp(200, 176, k), y = 226, r = lerp(8.5, 6, k); haze(x, y, 74, 50, 1); him(x, y, now, 1, r);
      for (let n = 0; n < 18; n++) { const t = -Math.PI / 2 + (n / 18) * TAU; if (n / 18 > k * 1.02) break; g.beginPath(); g.arc(236, y, 13, t, t + 0.2); ink(EVE, 0.95, 1.8); }
      const v = cl(k * 1.4); voice(200, 190, 0.8 * v); glory(200, 6, 0.75 * v, now, 58);
    },
    names({ now, p }) {
      // 活物从土里出来，一样一样走到那人面前；他的声音到了哪一样，那一样就亮；最后一对一对走开，只剩他和那个空圈
      const c = p.come, n0 = p.call, go = p.go; backdrop(now, { day: 0.55, y: 144, skip: (x, u) => u > 0.2, bright: 0.8 }); plant('round', 28, 178, 1.5, now, 1); plant('fruit', 362, 176, 1.4, now, 2); plant('palm', -130, 190, 1.6, now, 1); plant('fruit', -250, 200, 1.7, now, 1); const X = 62, Y = 234;
      const birds = [[130, 78, 1.1, 'bird'], [196, 58, 1.2, 'bird'], [278, 92, 1, 'stork'], [336, 58, 0.62, 'eagle'], [470, 80, 1, 'stork'], [-60, 74, 1.1, 'bird']];
      birds.forEach(([x, y, z, kind], n) => { const k = ease(cl(c * 1.8 - n * 0.12)), px = x + (1 - k) * 260 + go * ([-40, -30, -66, -52, -130, 180][n]), py = y - (1 - k) * 40 - go * 26, on = ease(cl(n0 * 2.6 - 0.9 - n * 0.24)); if (on * (1 - go) > 0.02) { haze(px, py, 44, 34, 0.9 * on * (1 - go)); ring(px + (kind === 'stork' ? 4 : 0), py - 4, (kind === 'stork' ? 40 : 29) + Math.sin(now * 1.4 + n), GOLD, 0.9 * on * (1 - go), 1.4); } see((1 - go * 0.55) * cl(k * 4), () => { if (kind === 'stork') stork(px, py, z, now * 2.4 + n); else if (kind === 'eagle') eagle(px, py, z, now); else bird(px, py, z, now * 5 + n, 1, on > 0.5 ? GOLD : LAMP); }); });
      LINE.slice().sort((a, b) => a[2] - b[2]).forEach(([kind, x, y0, n, far]) => { const k = ease(cl(c * 1.9 - n * 0.1)), on = ease(cl(n0 * 2.6 - n * 0.26)), out = ease(cl(go * 1.4 - (n % 3) * 0.15)), px = lerp(x + (1 - k) * 120, far, out), y = lerp(y0, 178 + (n % 2) * 3, out), z = lerp(1, 0.46, out), t = k < 0.99 || (go > 0.01 && go < 0.99) ? now * 5 + n : n;
        if (k < 0.98) { ell(px, y, 34 * k + 6, 7 * k + 2); fill(`rgba(120,92,70,${0.8 * (1 - k)})`); ink(CLAY, 1 - k, 1.3); }
        if (on * (1 - out) > 0.02) { haze(px, y - 22, 60, 40, 1.1 * on * (1 - out)); ell(px, y + 1, 40, 8); ink(GOLD, 0.95 * on * (1 - out), 1.6); }
        g.save(); g.beginPath(); g.rect(px - 100, y - 130, 200, 134); g.clip(); at(px, y + (1 - k) * 60, 0, () => { g.scale(out > 0.02 && far > x ? z : -z, z); beast[kind](now, t); }); g.restore(); });
      if (n0 > 0.01 && go < 0.5) for (let n = 0; n < 5; n++) { const t = (now * 0.24 + n / 5) % 1; g.beginPath(); g.arc(X, Y, 20 + t * 210, -1.1, 0.35); ink('255,226,158', 0.85 * (1 - t) * cl(n0 * 4) * (1 - go * 2), 1.5); }
      haze(X, Y, 60, 44, 1); him(X, Y, now, 1, 7); if (go > 0.3) for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU; if (n / 18 > (go - 0.3) * 1.5) break; g.beginPath(); g.arc(X + 62, Y, 14, t, t + 0.2); ink(EVE, 0.95, 1.9); }
    },
    rib({ now, p }) {
      // 夜里，那人的光低低地睡着；身边弯弯的几道（肋骨）里有一道升起来，空的地方合上；那一道弯成一圈、亮成另一点光，落到他身边
      const sl = p.sleep, li = p.lift, mk = p.make, x = 150, y = 222; sky(1); if (li < 0.01) see(1 - sl, () => air(0.6, 200)); veil('5,8,19', 0.25 * sl); hills(196, L, R, 0.9); ground(196, '#16223a'); garden(196, 90, 1, now * 0.4, (px, u, kind) => (Math.abs(px - 190) < 120 && u > 0.12) || kind === 'palm', 0.55); plant('round', 34, 206, 1.8, now * 0.4, 1); plant('round', 384, 208, 1.7, now * 0.4, 2); plant('round', -130, 210, 1.9, now * 0.4, 3); plant('round', 540, 210, 1.9, now * 0.4, 4);
      for (let n = -9; n <= 9; n++) { shape([[x + n * 6, y + 28], [x + n * 6.6, y + 16, x + n * 7.4, y + 12 + Math.abs(n) * 0.8]]); ink(LEAF, 0.7, 1.5); }
      const br = 1 + 0.07 * Math.sin(now * (sl > 0.6 ? 0.9 : 2.2)); haze(x, y, 70 * br, 48 * br, lerp(1, 0.55, sl)); light(x, y, 8.5 * br, GOLD, lerp(1, 0.55, sl)); for (let n = 0; n < 3; n++) ring(x, y, (16 + n * 9) * br, GOLD, lerp(0.7, 0.3, sl) * (1 - n * 0.28), 1.1);
      if (li > 0.01) { // 合上的地方
        const m = ease(cl(li * 2 - 1)); haze(x + 14, y, 26, 30, 1.2 * Math.sin(Math.PI * cl(li * 1.1))); g.beginPath(); g.arc(x, y, 16 * br, -0.7 * m, 0.7 * m); if (m > 0.02) ink('255,246,214', 0.9, 2.6); glory(210, 14, Math.min(1, li * 1.6), now, 70);
        const up = ease(li), dn = ease(cl(mk * 1.7 - 0.7)), rx = lerp(lerp(x + 8, 212, up), 246, dn), ry = lerp(lerp(y, 122, up), y, dn), cur = ease(cl(mk * 2)); haze(rx, ry, 60, 50, 0.9 * up, '255,240,204'); bone(rx, ry, lerp(0.6, 1.25, up) * lerp(1, 0.85, cur), lerp(0, 0.35, up), cur, 1 - 0.55 * dn);
        if (mk > 0.2) { const a = ease(cl((mk - 0.2) * 1.8)); haze(rx, ry, 56, 46, a, EVE); light(rx, ry, 8 * a, EVE, a); } if (mk < 0.05) { for (let n = 1; n < 9; n++) { const q = n / 9; if (q < up) { ell(lerp(x + 22, rx + 16, q), lerp(y, ry, q), 1.3, 1.3); fill(`rgba(255,226,158,${0.75 * (1 - Math.abs(up - q) * 0.5)})`); } } }
      }
    },
    meet({ now, p }) {
      // 天亮了，两点光面对面；他身上少的那一道，就是围着她的那一道，对得上
      const k = p.on, x = 166, y = 212; backdrop(now, { day: lerp(0.35, 0.72, k), y: 156, skip: (px, u) => u > 0.2 && Math.abs(px - 200) < 170, bright: 0.85 }); haze(200, 150, 330, 90, 0.7 * k, '255,214,150'); plant('fruit', 44, 196, 1.9, now, 1); plant('fruit', 362, 194, 1.8, now, 2); plant('round', -110, 204, 2, now, 3); plant('fruit', 520, 204, 2, now, 4);
      const X2 = lerp(286, 236, k); haze(x, y, 84, 64, 1.1); haze(X2, y, 76, 58, 0.9, EVE);
      him(x, y, now, 1, 9);  light(X2, y, 9, EVE, 1); g.beginPath(); g.ellipse(X2, y, 16, 17, 0, 0, TAU); ink(EVE, 0.75, 1.3); bone(X2 - 22, y, 0.8, Math.PI, 0, 1); haze(X2 - 20, y, 30, 36, 0.7 * k, '255,240,204'); for (let n = 0; n < 7; n++) { const q = (n / 7 + now * 0.12) % 1; ell(lerp(x + 12, X2 - 22, q), y, 1.7, 1.7); fill(`rgba(255,240,204,${k * Math.sin(Math.PI * q)})`); }
      if (k > 0.3) { shout(x, y, 0.9 * (k - 0.3), 110); for (let n = 0; n < 14; n++) { const t = n / 14, a = t * TAU + now * 0.1; ell(200 + Math.cos(a) * 94, y - 6 + Math.sin(a) * 46, 1.6, 1.6); fill(`rgba(255,232,176,${0.8 * k})`); } }
      for (let n = -14; n <= 14; n++) plant(n % 3 ? 'grass' : 'flower', 200 + n * 24, 252 + (Math.abs(n) % 3) * 5, 0.9, now, n);
    },
    leave({ now, p }) {
      // 左边是父母的家；一点光从家里走出来，走到右边等着的另一点光旁边，两点合成一团光
      const k = p.go, w = ease(cl(k * 1.5)), j = ease(cl(k * 2.6 - 1.6)); air(0.5, 170); hills(152, L, R, 0.9); ground(152, '#2f3846'); garden(152, 124, 1, now, (x, u) => u > 0.16 && x > -60 && x < 460, 0.8);
      E.hut(66, 216, 1.4); plant('palm', 10, 214, 1.7, now, 1); light(30, 232, 6, GOLD, 0.95); ring(30, 232, 12, GOLD, 0.6, 1); light(52, 236, 5.6, EVE, 0.95); ring(52, 236, 11, EVE, 0.6, 1); E.hut(-220, 212, 1.2); E.hut(560, 212, 1.2); plant('fruit', 366, 196, 1.7, now, 3); plant('palm', 460, 200, 1.6, now, 3);
      const road = (x) => 244 - 10 * Math.sin((x - 90) * 0.014); for (const d of [-9, 9]) { const pts = []; for (let x = 92; x <= 300; x += 10) pts.push([x, road(x) + d]); path(pts); ink(CLAY, 0.6, 1); }
      const x = lerp(96, lerp(268, 274, j), w), x2 = lerp(290, 284, j), y = road(280) - 4; const st = []; for (let q = 104; q < 262; q += 12) st.push([q, road(q)]); E.steps(st, (x - 104) / 158);
      haze(279, y, 90 * j, 66 * j, 1.4 * j); light(x2, lerp(y, y, j), 6.2, EVE, 1); light(x, lerp(road(x) - 4, y, w), 6.6, GOLD, 1); for (let n = 0; n < 3; n++) ring(279, y, 17 + n * 8 + Math.sin(now * 1.2 + n), n % 2 ? EVE : GOLD, j * (0.95 - n * 0.24), 1.6);
      if (j > 0.05) for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU; seg(279 + Math.cos(a) * 42, y + Math.sin(a) * 40, 279 + Math.cos(a) * (n % 2 ? 52 : 60), y + Math.sin(a) * (n % 2 ? 49 : 56), '255,232,176', 0.75 * j, 1); } if (j < 0.5) ring(x2, y, 13, EVE, 0.7, 1);
    },
    open({ now, p }) {
      // 园子里一块空地，两点光走到当中，什么也没有遮着；两边的枝叶让开
      const k = p.on; backdrop(now, { day: 0.78, y: 140, skip: (x, u) => u > 0.14 && Math.abs(x - 200) < 190, bright: 0.95 }); tree('life', 116, 194, 150, now, { glow: 0.8 }); tree('know', 284, 194, 150, now, { glow: 0.8 });
      at(40, 214, 0, () => deer(0, 0, 0.7, 0.6, 1)); sheep(352, 214, 0.95, 0, 1); lion(-110, 226, 0.7, now); ox(500, 226, 0.75, 0.6); bird(200, 62, 1, now * 5); bird(230, 46, 0.8, now * 5 + 2);
      ell(200, 236, 92, 20); fill(`rgba(255,232,176,${0.16 * k})`); haze(200, 226, 190, 80, 1.1 * k); him(lerp(120, 184, k), 230, now, 1, lerp(6, 8.6, k)); she(lerp(280, 218, k), 231, now, 1, lerp(5.6, 8.2, k));
      const sp = lerp(0, 128, k); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const x = 200 + e * (28 + sp + n * 40), y = 300 - (n % 3) * 9; for (let m = -1; m <= 1; m++) E.figLeaf(x + m * 13, y - 16 + Math.abs(m) * 7, 0.95, m * 0.6 + e * 0.3 * k + Math.sin(now * 0.8 + n) * 0.04); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
