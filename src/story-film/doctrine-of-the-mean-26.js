// 《中庸》第 26 章的画面：至诚不息；像地一样承载、像天一样覆盖；天、地、山、水都从一点点积到没有边；天不停，文王的纯粹也不停。
// 诚 = 不灭的金光；圣王（文王）= 紫光加小冠；别人 = 蓝白光。天、地、山、水四段各有两刻：先是眼前那一点点，再长成极大，那一点点仍留在画面里。
// broad 是第 26 到 31 章共用的布景：石头与大山（同一个轮廓）、日头、四季的树、水、船、水里的活物、镜头、说话的短声、脚印。器物只用先秦有的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { KING, LEAF, ORA, PINK, RIPE, RND, THATCH, WATER, mod } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';

export const WOOD = '214,178,130', DEEP = '#0c1730';
/** 石头和山同一个轮廓：半宽 1、高 1 */
const CRAG = [[-1, 0], [-0.88, -0.26], [-0.64, -0.38], [-0.53, -0.72], [-0.33, -0.66], [-0.14, -1], [0.08, -0.93], [0.22, -0.62], [0.42, -0.74], [0.6, -0.42], [0.86, -0.27], [1, 0]];
const FACET = [[[-0.14, -1], [-0.06, -0.6], [-0.2, -0.28], [-0.12, 0]], [[-0.53, -0.72], [-0.43, -0.4], [-0.55, 0]], [[0.42, -0.74], [0.36, -0.36], [0.48, 0]], [[0.08, -0.93], [0.15, -0.5], [0.08, -0.2]]];

export function broad(K) {
  const { at, ell, fill, g, ink, light, path, ring, seg } = K, T = more(K), G = props(K), { bez, dim, glow } = T;
  /** 一块石头，或者一座山：底边中点 (x, y)，半宽 w，高 h */
  const crag = (x, y, w, h, a = 1, c = '#1f2d54', ln = PALE) => dim(a, () => { const q = (P) => P.map(([u, v]) => [x + u * w, y + v * h]); path(q(CRAG)); g.closePath(); fill(c); ink(ln, 0.95, lerp(1.1, 1.6, cl(w / 120))); for (const f of FACET) { const P = q(f); path(P); ink(ln, 0.55, 1); for (let n = 1; n < P.length; n++) for (let m = 0; m < 4; m++) { const t = m / 4, X = lerp(P[n - 1][0], P[n][0], t), Y = lerp(P[n - 1][1], P[n][1], t); seg(X, Y, X + w * 0.07, Y + h * 0.09, ln, 0.22, 0.7); } } });
  const sun = (x, y, r = 15, a = 1) => { if (a <= 0.01) return; glow(x, y, r * 6, r * 6, '255,214,140', 0.75 * a); dim(a, () => { ell(x, y, r, r); fill('#ffe29e'); ink('255,240,200', 1, 1.2); }); };
  /** 平平的一片水，从 y 往下，x0 到 x1 */
  const lake = (y, now, x0 = L, x1 = R, deep = 0) => { if (x1 <= x0) return; const q = g.createLinearGradient(0, y, 0, 300); q.addColorStop(0, '#2a5288'); q.addColorStop(1, deep ? '#081024' : '#1a3560'); g.beginPath(); g.moveTo(x0, 700); for (let x = x0; x < x1; x += 10) g.lineTo(x, y + Math.sin(x * 0.05 + now * 1.2) * 1.3); g.lineTo(x1, y); g.lineTo(x1, 700); g.closePath(); g.fillStyle = q; g.fill(); g.beginPath(); for (let x = x0; x < x1; x += 10) g.lineTo(x, y + Math.sin(x * 0.05 + now * 1.2) * 1.3); ink(LAMP, 0.85, 1.3); };
  /** 四季的树：q 从 0 春、1 夏、2 秋、3 冬 */
  const year = (x, y, k, q, now, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { q = mod(q, 4); const i = Math.floor(q), f = ramp(q - i, 0.55, 1), W = [0, 0, 0, 0]; W[i] = 1 - f; W[(i + 1) % 4] += f; seg(0, 0, 0, -30, PALE, 0.95, 2.8); for (const [ax, ay] of [[-14, -44], [0, -52], [14, -43], [-7, -47], [8, -48]]) seg(0, -24, ax, ay, PALE, 0.9, 1.3);
    for (const [ax, ay, r] of [[-12, -40, 11], [12, -40, 11], [0, -52, 13.5]]) { const w = Math.sin(now * 0.8 + x) * 0.8; if (W[1] > 0.02) dim(W[1], () => { ell(ax + w, ay, r, r * 0.92); fill('#1f4a48'); ink(LEAF, 0.95, 1.1); }); if (W[2] > 0.02) dim(W[2], () => { ell(ax + w, ay, r, r * 0.92); fill('#6b4024'); ink(ORA, 0.95, 1.1); }); if (W[0] > 0.02) for (let n = 0; n < 10; n++) { const t = n * 2.4, d = r * Math.sqrt(n / 10); ell(ax + w + Math.cos(t) * d, ay + Math.sin(t) * d, 2, 2); fill(`rgba(${PINK},${0.95 * W[0]})`); } } if (W[3] > 0.02) for (const [ax, ay] of [[-14, -45], [0, -53], [14, -44]]) { ell(ax, ay, 6, 2); fill(`rgba(232,238,252,${W[3]})`); } }); });
  /** 小木船，吃水线中点在 (x, y) */
  const boat = (x, y, k, d = 1) => at(x, y, 0, () => { g.scale(k * d, k); g.beginPath(); g.moveTo(-30, -8); g.quadraticCurveTo(-20, 6, -12, 6); g.lineTo(14, 6); g.quadraticCurveTo(24, 5, 32, -9); g.quadraticCurveTo(0, -1, -30, -8); g.closePath(); fill('#4a3b2c'); ink(WOOD, 0.95, 1.3); seg(-22, -2, 24, -2, WOOD, 0.5, 0.8); });
  /** 说话：几段短短的声音往一边散开，不要整齐的同心弧 */
  const say = (x, y, dir, now, a = 1, c = GOLD, far = 40) => { if (a <= 0.01) return; for (let n = 0; n < 6; n++) { const t = mod(now * 0.4 + n * 0.37, 1), e = dir + (RND[n + 7][0] - 0.5) * 1.1, r = 13 + t * far, w = 0.13 + 0.1 * RND[n][1]; g.beginPath(); g.arc(x, y, r, e - w, e + w); ink(c, a * Math.sin(Math.PI * t), 1.6); } };
  /** 一串脚印，从 (x0, y0) 到 (x1, y1)，走到 k */
  const steps = (x0, y0, x1, y1, k, c = GOLD, a = 0.85, gap = 11) => { const D = Math.hypot(x1 - x0, y1 - y0), n = Math.floor((D * cl(k)) / gap); for (let m = 0; m < n; m++) { const t = (m * gap) / D; ell(lerp(x0, x1, t), lerp(y0, y1, t) + (m % 2 ? 2.4 : -2.4), 2.5, 1.5); fill(`rgba(${c},${a})`); } };
  /** 镜头：把 (cx, cy) 放到画面 (sx, sy)，放大 z */
  const cam = (z, cx, cy, f, sx = 200, sy = 150) => { g.save(); g.translate(sx, sy); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 大鳖：侧面，头朝右 */
  const turtle = (x, y, k, now, a = 1) => at(x, y, Math.sin(now * 0.6 + x) * 0.08, () => dim(a, () => { g.scale(k, k); const w = Math.sin(now * 2 + x) * 5; for (const [q, d] of [[-18, -1], [14, 1]]) { g.beginPath(); g.moveTo(q, 3); g.quadraticCurveTo(q + d * 9, 12 + w, q + d * 18, 13 + w); g.quadraticCurveTo(q + d * 8, 4, q + 5, 2); g.closePath(); fill('#3a5a4e'); ink(LEAF, 0.95, 1.1); } g.beginPath(); g.moveTo(24, 1); g.quadraticCurveTo(34, -8, 43, -5); g.quadraticCurveTo(47, -1, 40, 3); g.quadraticCurveTo(32, 3, 24, 6); g.closePath(); fill('#3a5a4e'); ink(LEAF, 0.95, 1.2); ell(40, -2.4, 1, 1); fill('#0a1022'); g.beginPath(); g.moveTo(-31, 5); g.bezierCurveTo(-28, -20, 22, -22, 29, 4); g.quadraticCurveTo(0, 10, -31, 5); g.closePath(); fill('#2f4a48'); ink(LEAF, 1, 1.5); for (const [m, h] of [[-15, -9], [0, -12], [14, -9]]) { path([[m - 6, 3], [m - 4, h], [m + 5, h], [m + 7, 3]]); ink(LEAF, 0.6, 0.8); } }));
  /** 鳄鱼：长身子、一排背脊、长嘴，头朝右 */
  const gator = (x, y, k, now, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); const w = Math.sin(now * 1.6 + x) * 4; for (const q of [-14, 18]) { path([[q, 5], [q - 5, 13], [q - 11, 14]]); ink(LEAF, 0.95, 3); } g.beginPath(); g.moveTo(62, 0); g.lineTo(40, -5); g.quadraticCurveTo(34, -11, 27, -7); g.quadraticCurveTo(0, -13, -26, -6); g.quadraticCurveTo(-48, -4, -70, -4 + w); g.quadraticCurveTo(-46, 4, -26, 7); g.quadraticCurveTo(0, 12, 28, 6); g.lineTo(61, 3); g.closePath(); fill('#3d4a3a'); ink(RIPE, 0.95, 1.3); for (let n = 0; n < 13; n++) { const q = 22 - n * 7, t = -9.5 + Math.abs(n - 5) * 0.6; path([[q - 3, t + 1], [q, t - 4], [q + 3, t + 1]]); ink(RIPE, 0.9, 1); } seg(40, 1, 61, 1.6, RIPE, 0.8, 0.8); for (let n = 0; n < 5; n++) seg(43 + n * 4, 1, 44 + n * 4, 3, LAMP, 0.9, 0.8); ell(33, -7, 1.4, 1.4); fill(`rgb(${GOLD})`); }));
  /** 蛟：没有角，一条长长弯弯的身子，头朝右 */
  const jiao = (x, y, k, now, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(k, k); const f = (q) => Math.sin(q * 0.055 - now * 1.4) * 13 * (1 - 0.35 * (q / 90 + 0.5)), P = []; for (let q = -92; q <= 62; q += 4) P.push([q, f(q)]); const top = P.map(([q, v]) => [q, v - 6.4 * Math.sin(Math.PI * cl((q + 96) / 200)) ** 0.6]), bot = P.map(([q, v]) => [q, v + 6.4 * Math.sin(Math.PI * cl((q + 96) / 200)) ** 0.6]); path([...top, ...bot.reverse()]); g.closePath(); fill('#5a4a28'); ink(GOLD, 1, 1.3); for (let n = 2; n < P.length - 2; n += 2) { g.beginPath(); g.arc(P[n][0], P[n][1], 4, -1.2, 1.2); ink(GOLD, 0.6, 0.8); } for (const q of [-40, 26]) { const v = f(q); path([[q, v + 5], [q - 7, v + 14], [q - 1, v + 18]]); ink(GOLD, 0.95, 2); for (const e of [-4, 0, 4]) seg(q - 1, v + 18, q + 3 + e, v + 22, GOLD, 0.9, 1); } const v = f(62); at(62, v, 0.08, () => { g.beginPath(); g.moveTo(-3, -6); g.quadraticCurveTo(10, -12, 20, -6); g.lineTo(33, -4); g.lineTo(32, 0); g.lineTo(18, 1); g.lineTo(31, 5); g.lineTo(28, 8); g.quadraticCurveTo(8, 9, -3, 6); g.closePath(); fill('#6b5830'); ink(GOLD, 1, 1.4); ell(14, -4, 1.6, 1.6); fill('#fff0c0'); g.beginPath(); g.moveTo(30, -3); g.quadraticCurveTo(42, -10 + Math.sin(now * 2) * 3, 48, 0); ink(GOLD, 0.9, 1); }); }));
  /** 天圆圆地转：星星绕着北边那一点走，留下一小段弧。t 转了多少 */
  const wheel = (cx, cy, t, a = 1, tail = 0.3) => { for (const [r, a0, z, w] of ORBIT) { const e = a0 - t, x = cx + Math.cos(e) * r, y = cy + Math.sin(e) * r; if (y > 260 && r > 200 && x < -400) continue; g.beginPath(); g.arc(cx, cy, r, e, e + tail * w); ink(LAMP, 0.36 * a, 0.9); ell(x, y, z, z); fill(`rgba(226,234,252,${0.95 * a})`); } glow(cx, cy, 26, 26, LAMP, 0.6 * a); ell(cx, cy, 2.6, 2.6); fill(`rgba(240,246,255,${a})`); };
  return { ...T, boat, bird: G.bird, cam, crag, deer: G.deer, fish: G.fish, gator, jiao, lake, ox: G.ox, say, sheep: G.sheep, slim: G.slim, steps, sun, turtle, wheel, year, bez };
}
const ORBIT = (() => { const r = seeded(401); return Array.from({ length: 150 }, () => [16 + r() ** 0.7 * 560, r() * TAU, 0.8 + r() * 1.3, 0.6 + r() * 0.6]); })();

export const BEATS = [
  { at: '极其真诚是永不停息的', set: 'walk', dur: 8, p: {} },
  { at: '长久就会显出效验', set: 'years', dur: 8, p: {} },
  { at: '再往上「就会高大光明」', set: 'spread', dur: 8, p: {} },
  { at: '用来承载万物', set: 'bear', dur: 8, p: {} },
  { at: '用来覆盖万物', set: 'cover', dur: 7.5, p: {} },
  { at: '用来成就万物', set: 'ripen', dur: 8, p: {} },
  { at: '不用表现自己也会显明', set: 'glow', dur: 7.5, p: {} },
  { at: '不用动作也会让事物改变', set: 'still', dur: 8, p: {} },
  { at: '它始终专一', set: 'one', dur: 8, p: {} },
  { at: '天地的道理就是', set: 'six', dur: 8, p: {} },
  { at: '只是一小片光亮', set: 'sky', dur: 6, p: {} },
  { at: '太阳、月亮、星辰都挂在上面', set: 'sky', dur: 8, p: { open: 1 } },
  { at: '只是一撮土', set: 'soil', dur: 6, p: {} },
  { at: '承载着华山也不觉得重', set: 'soil', dur: 8, p: { open: 1 } },
  { at: '拳头大的一块石头', set: 'rock', dur: 6, p: {} },
  { at: '草木在上面生长', set: 'rock', dur: 8, p: { open: 1 } },
  { at: '只是一勺水', set: 'ladle', dur: 6, p: {} },
  { at: '深不可测的地步', set: 'ladle', dur: 8, p: { open: 1 } },
  { at: '只有上天的运行', set: 'turn', dur: 8, p: {} },
  { at: '文王的德行那样纯粹', set: 'wen', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
for (const k of ['sky', 'soil', 'rock', 'ladle']) START[k] = { open: 0 };

/** 从一粒种子往两边长开的万物 */
const LIFE = (() => { const r = seeded(83), out = []; for (let t = 0; t < 5000 && out.length < 120; t++) { const x = L + r() * (R - L), u = r(), y = 158 + 110 * u; if (Math.abs(x - 200) < 13 || out.some((o) => Math.hypot((o.x - x) * 0.9, (o.y - y) * 1.5) < 22 + 12 * u)) continue; out.push({ x, y, k: 0.65 + 0.7 * u, w: Math.floor(r() * 10), d: Math.hypot(x - 200, (y - 214) * 1.4), t: r() }); } return out.sort((a, b) => a.y - b.y); })();

const sets = (K) => {
  const { at, clouds, dawn, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { basket, bird, boat, cam, crag, deer, dim, fish, gator, glow, ground, hut, jiao, king, lake, land, line, millet, one, ox, pot, sage, slim, steps, stone, sun, tree, tuft, turtle, village, way, wheel, year } = broad(K);
  /** 地底下一层一层，从 F 往下 */
  const layers = (F, now, a = 1) => { const q = g.createLinearGradient(0, F, 0, 300); q.addColorStop(0, '#2b2a33'); q.addColorStop(1, '#151a2c'); g.fillStyle = q; g.fillRect(L, F, R - L, 600); for (let n = 0; n < 7; n++) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, F + 14 + n * 22 + n * n * 1.4 + Math.sin(x * 0.012 + n * 1.7) * 5 + Math.sin(x * 0.031 + n) * 2]); path(P); ink(n % 2 ? GOLD : '176,150,120', (0.42 - n * 0.03) * a, 1); } for (let n = 0; n < 80; n++) { const [a1, b, c] = RND[n + 150]; ell(L + a1 * (R - L), F + 12 + b * 150, 2 + c * 5, 1.4 + c * 3); fill('rgba(120,110,110,0.35)'); } };
  return {
    /** 一起出发的几个人，走着走着停下来歇了；月亮从东走到西，他没有停 */
    walk({ s, now }) {
      const F = 200, k = ramp(s, 0, 9), f = (x) => F + 34 + Math.sin(x * 0.02) * 5, X = lerp(60, 338, k); sky(1); moon(lerp(60, 330, k), 86 - Math.sin(Math.PI * k) * 44, 1); hills(F, L, R, 1); ground(F); village(F, now, 215, 0.35); tree(120, F + 2, 1.2, now); tree(286, F + 2, 1.1, now); hut(206, F + 2, 1, 0.3);
      line(f, L, X, 0.95); line(f, X, R, 0.25, 1.6); steps(-60, f(0) + 9, X - 12, f(X) + 9, 1, GOLD, 0.5, 12);
      [112, 164, 218, 262].forEach((q, n) => { const x = Math.min(X - 16 - n * 3, q), on = 1 - ramp(X, q + 20, q + 60); one(x, lerp(f(x) + 12 + (n % 2) * 13, f(x) - 9 + (n % 2) * 26, on), 6.5, 0.6 * on, 0.55 + 0.45 * on); if (on < 0.5) { ell(x, f(x) + 22 + (n % 2) * 13, 13, 2.2); fill(`rgba(${PALE},0.3)`); } }); sage(X, f(X) - 11, 9, now);
    },
    /** 日头一趟一趟过去，他每天浇水：小苗长成大树，结了果子，旁边的田也满了 */
    years({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 7.4), d = mod(k * 5.45, 1), up = Math.sin(Math.PI * d); sky(1 - 0.4 * up); dawn(0.42 * up); hills(F, L, R, 0.9); if (k < 1 || 1) sun(lerp(-30, 430, d), 190 - up * 150, 13); ground(F); village(F, now, 230, 0.6);
      const z = lerp(0.18, 2.7, k); glow(200, F - 40 * z, 60 * z, 40 * z, GOLD, 0.3 * k); tree(200, F + 4, z, now); if (k > 0.62) for (let n = 0; n < 22; n++) { const [a, b] = RND[n + 30], q = ramp(k, 0.62 + a * 0.2, 0.8 + a * 0.2), t = n * 2.4, r = Math.sqrt(n / 22) * 13; ell(200 + Math.cos(t) * r * z * 1.15, F + 4 - 33 * z + Math.sin(t) * r * z * 0.95, 3.4 * q, 3.4 * q); fill(b > 0.5 ? `rgb(${ORA})` : `rgb(${RIPE})`); }
      for (let r = 0; r < 3; r++) for (let n = 0; n < 34; n++) { const x = L + n * 36.5 + r * 9, y = F + 26 + r * 17; if (Math.abs(x - 200) > 58) millet(x, y, (0.25 + 1.05 * k) * (0.85 + r * 0.15), now); }
      const X = 154; pot(X + 22, F + 24, 20); for (let n = 0; n < 4; n++) { const t = mod(now * 0.9 + n / 4, 1); ell(lerp(X + 26, 192, t), F + 6 + t * t * 10, 1.4, 2); fill(`rgba(150,196,244,${1 - t * 0.5})`); } sage(X, F + 14, 8.5, now);
    },
    /** 从他身上亮开：先往两边远远地去，再往地底下厚厚地积，最后往天上去 */
    spread({ s, now }) {
      const F = 166, a = ramp(s, 0.3, 2.8), b = ramp(s, 2.4, 5), c = ramp(s, 4.6, 7.6); sky(1); glow(200, F, 640 * c, 300 * c, GOLD, 0.6 * c); hills(F, L, R, 0.9); layers(F, now); { const h = 130 * b; if (h > 1) { const q = g.createLinearGradient(0, F, 0, F + h + 20); q.addColorStop(0, `rgba(${GOLD},0.6)`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(200 - 620 * a, F, 1240 * a, h + 20); } } seg(200 - 640 * a, F, 200 + 640 * a, F, GOLD, 1, 2.8);
      for (const [x, q] of [[70, 1], [326, 1], [-60, 0.9], [-190, 1], [-330, 0.9], [470, 1], [600, 0.9], [740, 1]]) hut(x, F + 1, q, 0.15 + 0.85 * cl((640 * a - Math.abs(x - 200)) / 60)); for (const [x, q] of [[118, 1], [282, 1.1], [18, 1.1], [382, 1], [-120, 1.1], [540, 1.2], [670, 1]]) tree(x, F + 1, q, now);
      for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n + 60], y = lerp(F - 14, -40, v), on = cl((c * 230 - (F - y)) / 30); if (on > 0) light(L + u * (R - L), y, (1 + w * 1.4) * on, GOLD, on * (0.6 + 0.4 * Math.sin(now * 2 + n))); } sage(200, F - 12, 9.5, now);
    },
    /** 厚厚的地上，一样一样放上来：山、树林、村子、牛。地还是平平的 */
    bear({ s, now }) {
      const F = 150, q = (n) => ramp(s, 0.2 + n * 1.1, 1.8 + n * 1.1); sky(1); hills(F, L, R, 0.7); for (const [x, w, h, n] of [[84, 78, 112, 0], [-120, 90, 100, 0], [-320, 80, 120, 0], [560, 90, 104, 0], [760, 90, 124, 0]]) crag(x, F + 1, w, h * q(n) + 0.1, 1, '#22315a'); layers(F, now); glow(200, F + 70, 460, 90, GOLD, 0.35 + 0.08 * Math.sin(now)); seg(L, F, R, F, GOLD, 1, 2.6);
      for (const [x, z] of [[176, 1.25], [204, 1.5], [234, 1.3], [-30, 1.2], [-220, 1.4], [440, 1.3], [656, 1.3]]) tree(x, F + 1, z * q(1), now); for (const [x, z] of [[326, 1.05], [388, 1.15], [440, 1], [-10, 0.8], [500, 1], [700, 1]]) if (q(2) > 0.03) at(x, F + 1, 0, () => { g.scale(1, q(2)); hut(0, 0, z, 0.9); }); if (q(3) > 0.02) dim(q(3), () => { ox(264, F + 1, 0.5, 0); for (const x of [16, 30, 156, 318, 380]) one(x, F - 7, 5, 0.6); });
      // 地底下托着的一道道金线
      for (let n = 0; n < 30; n++) { const x = L + n * 42 + 10, a = 0.35 + 0.3 * Math.sin(now * 1.4 + n * 1.9); g.beginPath(); g.moveTo(x, F + 64); g.quadraticCurveTo(x + 4, F + 34, x + (n % 2 ? 5 : -5), F + 8); ink(GOLD, a, 1.5); }
    },
    /** 天从正中往两边张开，一直垂到最远的地边，村子、山、水都在它底下 */
    cover({ s, now }) {
      const F = 236, k = ramp(s, 0.3, 6.4); sky(1); g.save(); g.beginPath(); g.ellipse(200, F, 30 + 720 * k, 30 + 330 * k, 0, Math.PI, TAU); g.clip(); { const q = g.createLinearGradient(0, -20, 0, F); q.addColorStop(0, 'rgba(236,200,120,0.62)'); q.addColorStop(0.55, 'rgba(150,140,140,0.45)'); q.addColorStop(1, 'rgba(90,110,160,0.3)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 800); } for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 90]; ell(L + a * (R - L), -30 + b * 200, 0.8 + c * 1.4, 0.8 + c * 1.4); fill(`rgba(255,240,200,${0.6 + 0.4 * Math.sin(now * 2 + n)})`); } g.restore(); ell(200, F, 30 + 720 * k, 30 + 330 * k, 0, Math.PI, TAU); ink(GOLD, 0.35 * (1 - k), 1.2);
      for (let n = 0; n < 5; n++) { const x = mod(60 + n * 260 + now * 5, R - L) + L, y = 62 + (n % 3) * 24; for (const [dx, r] of [[-16, 9], [0, 13], [17, 10]]) { ell(x + dx, y, r * 1.6, r * 0.6); fill('rgba(226,232,250,0.34)'); } }
      hills(F, L, R, 1); ground(F); for (const [x, w, h] of [[96, 34, 34], [320, 30, 30], [-140, 40, 36], [560, 40, 38]]) crag(x, F + 1, w, h); for (const [x, q] of [[30, 0.55], [170, 0.6], [206, 0.65], [246, 0.55], [374, 0.6], [-60, 0.6], [-240, 0.6], [460, 0.6], [680, 0.6]]) hut(x, F + 3, q, 0.4 + 0.6 * k); for (const x of [58, 142, 276, 350, -100, -190, 420, 500, 620]) tree(x, F + 3, 0.62, now); for (const [x, y] of [[150, F + 16], [190, F + 20], [232, F + 15], [288, F + 19], [90, F + 18]]) one(x, y, 3.6, 0.3 + 0.6 * k); for (const [x, y] of [[132, 118], [160, 106], [282, 130]]) bird(x + Math.sin(now * 0.3 + x) * 14, y, 0.62, now * 5 + x);
    },
    /** 一条通到天边、还没有完的路：走到哪里，两边的苗就长成、结了穗 */
    ripen({ s, now }) {
      const H = 108, k = ramp(s, 0.2, 7), Y = (u) => H + 190 * u ** 1.35, W = (u) => 1.6 + 26 * u ** 1.2, C = (u) => 200 + Math.sin(u * 4.4 + 0.6) * 34 * u, now0 = lerp(0.95, 0.03, k); sky(1); glow(200, H, 200, 70, GOLD, 0.25 + 0.5 * k); hills(H, L, R, 0.8); ground(H); const P = []; for (let u = 0; u <= 1.04; u += 0.04) P.push([C(u), Y(u), W(u)]); way(P, 0.25); way(P.filter((_, n) => n * 0.04 >= now0 - 0.02), 1);
      for (let n = 0; n < 15; n++) { const u = 0.06 + (n / 15) ** 1.15 * 0.92, grow = ramp(now0, u + 0.04, u - 0.12), gap = 9 + 24 * u, z = 0.35 + 1.25 * u; for (let m = 0; m < 34; m++) for (const e of [-1, 1]) { const x = C(u) + e * (W(u) + 8 + 10 * u + m * gap); if (x < L || x > R) continue; const tall = (n * 7 + m * 3) % 11 === 0 && m > 0; if (tall) { tree(x, Y(u), z * lerp(0.25, 0.95, grow), now); if (grow > 0.7) for (const [a, b] of [[-9, -28], [8, -30], [0, -40], [-3, -33], [5, -37]]) { ell(x + a * z * 0.95, Y(u) + b * z * 0.95, 2 * z, 2 * z); fill(`rgb(${ORA})`); } } else if (grow < 0.35) tuft(x, Y(u), z * lerp(0.35, 0.7, grow * 2.8), now); else millet(x, Y(u), z * lerp(0.5, 0.95, grow), now); } } sage(C(now0), Y(now0) - 4 - 7 * now0, 3.2 + 7 * now0, now);
    },
    /** 他关着门坐在屋里，什么也没拿出来给人看，光却从门缝、窗格、草顶里透出来，路上的人都看见了 */
    glow({ s, now }) {
      const F = 216, k = ramp(s, 0.6, 5.4); land(F); village(F, now, 180, 0.1); glow(200, F - 46, 90 + 190 * k, 60 + 110 * k, GOLD, 0.8 * k);
      at(200, F + 2, 0, () => { g.scale(2.1, 2.1); hut(0, 0, 1, 0); g.beginPath(); g.rect(-24, -26, 48, 22); g.save(); g.clip(); glow(-1, -12, 40, 30, GOLD, 0.75 * k); g.restore(); g.beginPath(); g.rect(-6, -20, 10, 16); fill('#3a3024'); ink(THATCH, 0.9, 0.8); for (const q of [-6.2, -1, 4.2]) seg(q, -20, q, -4, '255,236,180', k, 1); seg(-6, -20.4, 4, -20.4, '255,236,180', k, 1); g.beginPath(); g.rect(12, -17, 5, 5); fill(`rgba(255,226,150,${k})`); for (let n = 0; n < 9; n++) { const q = n / 8; seg(lerp(-14, 14, q), -42, lerp(-28, 28, q), -22, '255,226,150', 0.75 * k, 0.8); } });
      [[62, 40, -40], [98, 58, -20], [306, 58, 430], [344, 40, 450], [40, 62, -70], [366, 60, 480]].forEach(([x, y, x0], n) => { const t = ramp(s, 1.6 + n * 0.3, 5.2 + n * 0.3); one(lerp(x0, x, t), F + y, 6, 0.1 + 0.8 * t, 0.9); });
    },
    /** 冬天的水边，他坐着不动；雪从他身边化开，草绿了，花开了，冰变成水，鱼游过来 */
    still({ s, now }) {
      const F = 176, k = ramp(s, 0.8, 7), r = k * 700, on = (x, y) => cl((r - Math.hypot(x - 200, (y - 214) * 1.7)) / 50); sky(1); hills(F, L, R, 1); ground(F); g.fillStyle = '#ccd6ee'; g.fillRect(L, F, R - L, 500); for (let n = 1; n < 7; n++) seg(L, F + n * n * 2.6, R, F + n * n * 2.6, '120,140,190', 0.35, 0.8); if (r > 1) { const q = g.createRadialGradient(200, 214, 0, 200, 214, r); q.addColorStop(0, 'rgba(24,48,52,1)'); q.addColorStop(0.86, 'rgba(24,46,52,1)'); q.addColorStop(1, 'rgba(24,46,52,0)'); g.save(); g.beginPath(); g.rect(L, F, R - L, 500); g.clip(); g.fillStyle = q; g.fillRect(L, F - 100, R - L, 700); g.restore(); }
      for (const [x, z] of [[40, 1.5], [104, 1.1], [330, 1.3], [384, 1.6], [-60, 1.4], [-170, 1.2], [-300, 1.5], [480, 1.3], [600, 1.5], [740, 1.3]]) year(x, F + 4, z, 3 + on(x, F) * 0.999 + (on(x, F) > 0.99 ? 0.01 : 0), now);
      // 水面：先是冰，后是水
      const w = on(306, 236); g.beginPath(); g.moveTo(236, 232); g.bezierCurveTo(262, 208, 372, 206, 440, 222); g.bezierCurveTo(480, 250, 440, 300, 330, 292); g.bezierCurveTo(262, 286, 224, 258, 236, 232); g.closePath(); fill('#b9c8ea'); if (w > 0) { g.globalAlpha = w; fill(WATER); g.globalAlpha = 1; } ink(LAMP, 0.9, 1.3); if (w < 0.95) for (const P of [[[262, 236], [300, 246], [326, 236], [366, 250]], [[300, 246], [290, 268]], [[326, 236], [346, 222]]]) { path(P); ink('90,112,170', 1 - w, 1.2); } if (w > 0.4) { fish(296 + Math.sin(now * 0.5) * 12, 246, 0.5 * w, now); slim(348 + Math.sin(now * 0.6) * 14, 262, 0.7 * w, now); }
      for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n + 20], x = L + a * (R - L), y = F + 10 + b * 100, q = on(x, y); if (q < 0.1 || (x > 226 && x < 460 && y > 204) || Math.hypot(x - 200, y - 220) < 20) continue; tuft(x, y, (0.6 + 0.6 * b) * q, now, 0.9); if (c > 0.6) for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU; ell(x + Math.cos(t) * 2.2, y - 11 * q + Math.sin(t) * 2.2, 1.6 * q, 1.6 * q); fill(`rgb(${c > 0.8 ? PINK : '240,230,180'})`); } } stone(200, 238, 27); glow(200, 208, 70, 56, GOLD, 0.6); sage(200, 206, 9.5, now);
    },
    /** 土里只有一点金光，从头到尾就这一点；从它往外长出来的，多得数不清 */
    one({ s, now }) {
      const k = ramp(s, 0.5, 7.4), z = lerp(1.7, 1, ramp(s, 1.2, 7)), F = 148, reach = 34 + 700 * k ** 1.2; sky(1.1); cam(z, 200, lerp(192, 150, (1.7 - z) / 0.7), () => { hills(F, L, R, 0.9); ground(F);
        for (const o of LIFE) { const q = cl((reach - o.d) / 46); if (q <= 0.02) continue; const e = q * o.k; if (o.w < 3) tree(o.x, o.y, e, now); else if (o.w < 5) millet(o.x, o.y, e * 1.1, now); else if (o.w < 8) { tuft(o.x, o.y, e * 1.1, now); if (o.w === 7) for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU; ell(o.x + Math.cos(t) * 2.6 * e, o.y - 13 * e + Math.sin(t) * 2.6 * e, 1.9 * e, 1.9 * e); fill(`rgb(${PINK})`); } } else if (o.w === 8) deer(o.x, o.y, 0.36 * e, 0, o.t > 0.5 ? 1 : 0); else K.g && tree(o.x, o.y, e * 0.7, now); }
        for (const [x, y, d] of [[120, 92, 200], [262, 76, 260], [300, 100, 300], [60, 70, 340], [-120, 90, 420], [480, 84, 420]]) if (reach > d) bird(x + Math.sin(now * 0.4 + x) * 14, y, 0.6, now * 5 + x);
        g.beginPath(); g.moveTo(178, 224); g.quadraticCurveTo(190, 214, 200, 214); g.quadraticCurveTo(211, 214, 222, 224); g.closePath(); fill('#4a3a30'); ink(RIPE, 0.8, 1); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200, 214); g.quadraticCurveTo(200 + e * 2, 204, 200 + e * 11, 201); ink(LEAF, 1, 2); } glow(200, 216, 52, 38, GOLD, 0.85); light(200, 215, 5.4 * (1 + 0.05 * Math.sin(now * 2)), GOLD, 1); });
    },
    /** 广、厚、高、明、远、久：地铺开，土层露出来，山立起来，日头照着，河一直往远处去 */
    six({ s, now }) {
      const F = 142, q = (n) => ramp(s, 0.2 + n * 1.05, 1.8 + n * 1.05); sky(1); dawn(0.5 * q(3)); if (q(3) > 0) sun(296, lerp(F + 14, 62, q(3)), 16, q(3)); hills(F, L, R, 0.9); crag(94, F + 1, 92, 118 * q(2) + 0.1, 1, '#22315a', q(2) > 0.95 ? '226,206,160' : PALE); crag(-160, F + 1, 100, 96 * q(2) + 0.1); crag(620, F + 1, 110, 104 * q(2) + 0.1); g.fillStyle = '#1b2c3a'; g.fillRect(L, F, R - L, 60); seg(200 - 640 * q(0), F, 200 + 640 * q(0), F, GOLD, 1, 2.2);
      // 河：从眼前弯弯地去到天边
      { const A = [], B = [], m = q(4); for (let n = 0; n <= 20; n++) { const u = n / 20; if (1 - u > m) continue; const x = 236 + Math.sin(u * 7) * 34 * u + 20 * u, w = 1.2 + 15 * u * u; A.push([x - w, F + 58 * u ** 1.4]); B.push([x + w, F + 58 * u ** 1.4]); } if (A.length > 1) { path([...A, ...B.reverse()]); g.closePath(); fill('#3f74b4'); ink(LAMP, 0.9, 1.1); } } for (const [x, y, z] of [[150, 14, 0.7], [176, 26, 0.9], [320, 12, 0.7], [356, 28, 1], [20, 24, 0.9], [-60, 20, 0.8], [440, 24, 0.9], [560, 18, 0.8], [720, 24, 0.9]]) tree(x, F + y, z, now); for (const [x, y, z] of [[128, 34, 0.8], [306, 38, 0.8], [390, 40, 0.8], [-20, 38, 0.8], [500, 38, 0.8]]) hut(x, F + y, z, 0.8);
      const D = F + 58; g.save(); g.beginPath(); g.rect(L, D, R - L, 500); g.clip(); layers(D, now, 0.4 + 0.6 * q(1)); glow(200, D + 60, 600, 70, GOLD, 0.45 * q(1)); g.restore(); seg(L, D, R, D, GOLD, 0.4 + 0.6 * q(1), 1.8);
      // 久：月亮跟在日头后面，一样一样轮着来
      if (q(5) > 0.02) moon(lerp(360, 332, q(5)) - 190, lerp(-30, 26, q(5)), q(5));
    },
    /** 天：先在暗屋里，从屋顶的口子看见一小片光亮；屋顶退开，那一小片就是整片天，日月星辰都在上面 */
    sky({ s, now, p }) {
      const o = p.open, z = 1 + 26 * o ** 2.4, F = 232; sky(1.2); dawn(0.16); const wake = o > 0.01 ? 1 : ramp(s, 0.4, 4); { const q = g.createLinearGradient(0, -80, 0, F); q.addColorStop(0, `rgba(76,118,190,${0.55 * wake})`); q.addColorStop(1, 'rgba(150,170,214,0.4)'); g.fillStyle = q; g.fillRect(L, -300, R - L, 540); } const a = ramp(o, 0.5, 0.95);
      dim(a, () => { sun(92, 74, 19); moon(312, 74, 1); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 240], x = L + u * (R - L), y = -20 + v * 170; if (Math.hypot(x - 92, y - 74) < 60 || Math.hypot(x - 312, y - 74) < 36) continue; const r = 1 + w * 1.6; ell(x, y, r, r); fill('#f4f7ff'); if (w > 0.7) { seg(x - r * 3, y, x + r * 3, y, LAMP, 0.8, 0.7); seg(x, y - r * 3, x, y + r * 3, LAMP, 0.8, 0.7); } } for (const P of [[[168, 40], [186, 52], [206, 50], [222, 62], [246, 58], [250, 76], [226, 80], [222, 62]]]) { path(P); ink(LAMP, 0.5, 0.8); for (const [x, y] of P) { ell(x, y, 2, 2); fill('#ffffff'); } } });
      hills(F, L, R, 1); ground(F); for (const [x, w, h] of [[70, 40, 40], [340, 34, 32], [-150, 40, 40], [570, 40, 36]]) crag(x, F + 1, w, h); for (const [x, q] of [[136, 0.6], [240, 0.62], [276, 0.55], [-40, 0.6], [440, 0.6], [680, 0.6]]) hut(x, F + 3, q, 0.8); for (const x of [112, 170, 300, 376, -90, 480, 620]) tree(x, F + 3, 0.62, now);
      if (o < 0.93) { // 屋里：黑的四壁，斜斜的椽子，中间一个口子
        const cx = 200, cy = 84, gap = o > 0.01 ? 1 : lerp(0.22, 1, wake), H = [[-25, -13], [-6, -17], [19, -14], [27, 4], [14, 16], [-13, 17], [-28, 6]].map(([x, y]) => [cx + x * z * gap, cy + y * z * gap]); g.beginPath(); g.rect(L - 9, -420, R - L + 18, 1200); H.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = '#0b0f1d'; g.fill('evenodd'); path(H); g.closePath(); ink(THATCH, 0.9, 2);
        g.save(); g.beginPath(); g.rect(L - 9, -420, R - L + 18, 1200); H.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.clip('evenodd'); const fade = 1 - ramp(o, 0.1, 0.5); for (const [ax, ay] of [[-260, 238], [-120, 238], [10, 238], [110, 238], [290, 238], [390, 238], [520, 238], [660, 238]]) { const [hx, hy] = [cx + Math.sign(ax - cx) * 20 * z, cy + 8 * z]; seg(ax, ay, hx, hy, '110,92,66', 0.85 * fade, 5); seg(ax, ay, hx, hy, THATCH, 0.35 * fade, 1); } for (let n = 1; n < 9; n++) seg(cx - n * 44 - 20, cy + n * 19, cx + n * 44 + 20, cy + n * 19, THATCH, 0.13 * fade, 1); g.fillStyle = `rgba(20,24,42,${fade})`; g.fillRect(L, 238, R - L, 300); seg(L, 238, R, 238, PALE, 0.4 * fade, 1); glow(200, 246, 66, 13, LAMP, 0.65 * fade * wake); if (o < 0.01) glow(cx, cy, 70, 52, LAMP, 0.4 * wake); dim(fade, () => { pot(96, 262, 34); pot(134, 262, 24); basket(312, 262, 17); }); g.restore(); } one(o > 0.01 ? 200 : lerp(250, 200, ramp(s, 1.4, 5)), 252, lerp(8, 4.5, ramp(o, 0.3, 1)), 0.4 + 0.4 * o);
    },
    /** 地：一撮土撒在石板上；它越积越大，成了载着华山、收着江海的大地。那一撮还在正中 */
    soil({ s, now, p }) {
      const o = p.open, a = ramp(o, 0.05, 0.75), F = 214, w = lerp(24, 900, a ** 1.6), h = lerp(15, 66, a), top = lerp(F, 226, a); sky(1); hills(F + 20, L, R, 0.7 * (1 - a)); g.fillStyle = '#111a33'; g.fillRect(L, F + 20, R - L, 400); if (a < 1) dim(1 - a, () => { path([[84, F + 22], [104, F + 4], [150, F - 3], [236, F - 1], [292, F + 5], [318, F + 20], [290, F + 34], [196, F + 38], [112, F + 34]]); g.closePath(); fill('#33436c'); ink(PALE, 0.95, 1.4); for (const [x, y] of [[120, 14], [170, 24], [262, 16], [288, 24]]) seg(x, F + y, x + 16, F + y + 3, PALE, 0.4, 0.9); { const q = ramp(s, 0, 0.9) * (1 - ramp(s, 4, 5.4)); one(lerp(126, 204, q), lerp(F - 8, F - 62, q), 9, 0.5); } });
      const fall = o > 0.01 ? 1 : ramp(s, 0.8, 4), H = h * (o > 0.01 ? 1 : fall);
      if (a > 0.3) { const m = ramp(a, 0.35, 0.95); crag(136, top - H * 0.55 + 6, 106, 150 * m + 0.1, 1, '#2b3a66', '226,214,190'); for (const [x, q, z] of [[-90, 80, 88], [-260, 100, 110], [560, 90, 96], [730, 90, 110]]) crag(x, top - H * 0.4 + 8, q, z * m + 0.1, 1, '#1f2d54'); }
      g.beginPath(); g.moveTo(200 - w, top + 12); g.bezierCurveTo(200 - w * 0.6, top + 8, 200 - w * 0.34, top - H * 1.02, 200, top - H); g.bezierCurveTo(200 + w * 0.36, top - H * 0.96, 200 + w * 0.6, top + 8, 200 + w, top + 12); g.lineTo(200 + w, lerp(top + 13, 700, cl(a * 3))); g.lineTo(200 - w, lerp(top + 13, 700, cl(a * 3))); g.closePath(); fill(a > 0.3 ? '#3a3230' : '#5a4434'); ink('214,170,126', 0.95, 1.5); for (let n = 0; n < 34; n++) { const [u, v, c] = RND[n + 12], x = 200 + (u - 0.5) * w * 1.05, y = top + 8 - v * H * 0.8 * (1 - Math.abs(u - 0.5) * 1.7); if (a < 0.5) { ell(x, y, 1 + c * 1.4, 0.8 + c); fill(`rgba(226,186,146,${(0.9 * (1 - a * 2)) * fall})`); } }
      if (o < 0.02) for (let n = 0; n < 26; n++) { const t = cl((s - 0.4 - RND[n][0] * 3.2) / 0.7); if (t > 0 && t < 1) { ell(200 + (RND[n][1] - 0.5) * 26 * t, lerp(F - 50, top - 8, t * t), 1.6, 1.5); fill('rgb(214,170,126)'); } }
      if (a > 0.5) { const m = ramp(a, 0.5, 1), base = top - H + 4; // 江河从山脚弯下来，流进右边的海
        const P = [[190, 166], [222, 172], [204, 188], [192, 200], [244, 200], [262, 212], [310, 218]]; const N = Math.max(2, Math.round(P.length * m)); const curve = () => { g.beginPath(); g.moveTo(...P[0]); for (let n = 1; n < N - 1; n++) g.quadraticCurveTo(...P[n], (P[n][0] + P[n + 1][0]) / 2, (P[n][1] + P[n + 1][1]) / 2); g.lineTo(...P[N - 1]); }; curve(); ink(LAMP, 0.9 * m, 12); curve(); ink('63,116,180', m, 9.5); dim(m, () => { g.beginPath(); g.moveTo(286, 218); for (let x = 296; x <= R; x += 12) g.lineTo(x, 210 + Math.sin(x * 0.06 + now * 1.3) * 1.5 + Math.max(0, 12 - (x - 290) * 0.4)); g.lineTo(R, 600); g.lineTo(300, 600); g.quadraticCurveTo(262, 250, 286, 218); g.closePath(); fill('#2a5288'); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 20; n++) { const x = 306 + n * 26 + Math.sin(now + n) * 4; seg(x, 226 + (n % 5) * 11, x + 13, 226 + (n % 5) * 11, LAMP, 0.55, 1); } boat(356 + Math.sin(now * 0.4) * 6, 226, 0.6); for (const [x, y, z] of [[30, 6, 0.8], [64, 12, 0.9], [232, 6, 0.7], [248, 10, 0.75], [-40, 10, 0.9], [-150, 12, 0.8]]) tree(x, base + y, z, now); for (const [x, y, z] of [[100, 22, 0.72], [150, 26, 0.72], [-100, 20, 0.75], [-220, 20, 0.8]]) hut(x, base + y, z, 0.9); });
        // 那一撮
        dim(m, () => { glow(200, 246, 46, 26, GOLD, 0.7); g.beginPath(); g.moveTo(182, 250); g.quadraticCurveTo(194, 236, 200, 236); g.quadraticCurveTo(208, 236, 220, 250); g.closePath(); fill('#7a5a40'); ink(GOLD, 1, 1.5); }); }
    },
    /** 山：手边一块拳头大的石头；它长成大山，长草木，住禽兽，出玉和铜。那块石头还在山脚 */
    rock({ s, now, p }) {
      const o = p.open, a = ramp(o, 0, 0.7), b = ramp(o, 0.55, 1), F = 232; land(F); village(F, now, 260, 0.5); const got = o > 0.01 ? 1 : ramp(s, 0.4, 3.4); crag(lerp(66, 200, got), F + 2 - 26 * Math.sin(Math.PI * cl(got * 1.05)), lerp(34, 186, a), lerp(30, 196, a), 1, a > 0.4 ? '#22315a' : '#3a4870'); if (o < 0.5) dim(1 - o * 2, () => { one(lerp(20, 150, got), F - 8, 9, 0.5); glow(200, F - 12, 70, 50, GOLD, 0.35 * ramp(s, 2, 4)); for (const [x, k] of [[100, 1], [262, 1.4], [306, 1.1], [58, 1.3]]) tuft(x, F + 6, k, now); });
      if (b > 0.01) { const Y = (x) => { const u = (x - 200) / 186; let i = 0; while (i < CRAG.length - 2 && CRAG[i + 1][0] < u) i++; const [x0, y0] = CRAG[i], [x1, y1] = CRAG[i + 1]; return F + 2 + 196 * lerp(y0, y1, cl((u - x0) / (x1 - x0))); };
        for (let n = 0; n < 13; n++) { const x = 34 + n * 27, q = ramp(b, n * 0.04, 0.4 + n * 0.04); tree(x, Y(x) + 3, (0.5 + 0.2 * RND[n][0]) * q, now); } for (const [x, y, z] of [[108, 200, 0.95], [140, 186, 0.75], [252, 172, 0.7], [290, 204, 1], [196, 152, 0.6], [164, 226, 1.05], [324, 226, 0.9], [70, 226, 0.9], [226, 128, 0.5]]) tree(x, y, z * ramp(b, 0.2, 0.8), now); for (const [x, y] of [[122, 214], [210, 178], [268, 210], [174, 172], [306, 218]]) tuft(x, y, 1.1 * b, now);
        dim(ramp(b, 0.35, 0.8), () => { deer(246, 218, 0.42, 0, 0); deer(196, 196, 0.34, 0, 1); for (const [x, y] of [[116, 66], [146, 48], [292, 70]]) bird(x + Math.sin(now * 0.4 + x) * 12, y, 0.72, now * 5 + x);
          // 山洞里的玉石和铜矿
          g.beginPath(); g.moveTo(104, F + 2); g.bezierCurveTo(102, F - 30, 150, F - 34, 152, F + 2); g.closePath(); fill('#080c18'); ink(PALE, 0.9, 1.4); for (const [x, y, r, c] of [[114, 0, 5, '120,214,180'], [126, 0, 6.5, '236,190,96'], [139, 0, 5, '120,214,180'], [121, -8, 4.6, '236,190,96'], [132, -9, 5, '150,230,200'], [126, -16, 4, '236,190,96']]) { path([[x - r, F + y], [x - r * 0.5, F + y - r], [x + r * 0.6, F + y - r], [x + r, F + y], [x, F + y + r * 0.6]]); g.closePath(); fill(`rgb(${c})`); ink('255,250,225', 0.9, 0.8); } glow(128, F - 8, 46, 30, GOLD, 0.5); one(166, F + 10, 5, 0.6); basket(180, F + 16, 8); });
        dim(b, () => { glow(262, F + 12, 34, 24, GOLD, 0.7); crag(262, F + 18, 14, 13, 1, '#3a4870', GOLD); }); }
    },
    /** 水：木勺里的一勺水；它往下没有底，大鳖、鳄鱼、蛟、鱼都在里面，船上捞起来的都是财货。那把勺还舀在水面上 */
    ladle({ s, now, p }) {
      const o = p.open, a = ramp(o, 0, 0.6), b = ramp(o, 0.45, 1), W = lerp(330, 76, a); sky(1); hills(lerp(222, W, a), L, R, 0.8); if (a < 0.98) { g.fillStyle = '#111a33'; g.fillRect(L, 222, R - L, 400); seg(L, 222, R, 222, PALE, 0.6 * (1 - a), 1); dim(1 - a, () => { village(222, now, 210, 0.5); }); }
      if (a > 0.01) lake(W, now, L, R, 1);
      if (b > 0.01) dim(b, () => { for (let n = 0; n < 5; n++) { const q = g.createLinearGradient(0, W, 0, 260); q.addColorStop(0, 'rgba(180,214,255,0.16)'); q.addColorStop(1, 'rgba(180,214,255,0)'); g.fillStyle = q; const x = 40 + n * 90 + Math.sin(now * 0.3 + n) * 10; path([[x, W], [x + 22, W], [x - 14, 270], [x - 60, 270]]); g.closePath(); g.fill(); }
        for (const x of [-360, -250, -120, -30, 24, 48, 356, 382, 470, 590, 720]) for (let m = 0; m < 3; m++) { g.beginPath(); g.moveTo(x + m * 7, 300); g.quadraticCurveTo(x + m * 7 + Math.sin(now + m) * 9, 262, x + m * 7 + Math.sin(now * 1.2 + m + x) * 8, 232 - m * 7); ink(LEAF, 0.7, 1.7); }
        const X = (x, v) => x + Math.sin(now * 0.35 + x) * v; turtle(X(108, 12), 138, 0.92, now); gator(X(284, 14), 122, 0.86, now); jiao(X(214, 16), 184, 1.12, now); fish(X(98, 16), 212, 0.6, now); fish(X(318, 16), 228, 0.52, now); turtle(X(346, 8), 176, 0.5, now); for (const [x, y] of [[180, 226], [204, 236], [232, 224], [150, 160], [52, 176]]) slim(X(x, 12), y, 0.62, now); for (const [x, y, f] of [[-90, 150, turtle], [-250, 170, gator], [-180, 220, fish], [520, 150, turtle], [650, 200, jiao], [470, 220, fish], [740, 130, gator], [-370, 130, fish]]) f(X(x, 14), y, 0.8, now);
        // 水面上的船和捞上来的贝、鱼
        for (const [x, d] of [[302, 1], [-160, 1], [540, -1]]) { boat(x + Math.sin(now * 0.5) * 4, W - 2, 1, d); basket(x + 8, W - 5, 9); for (const [e, f] of [[-5, -16], [2, -17], [7, -15.5]]) { ell(x + 8 + e, W + f, 3.4, 2.6); fill('#f0e2c0'); ink(GOLD, 0.9, 0.8); seg(x + 6 + e, W + f, x + 10 + e, W + f, '120,90,50', 0.9, 0.8); } one(x - 12, W - 14, 5, 0.6); } });
      // 勺：先近，后远
      const X = lerp(196, 82, a), Y = lerp(168, W + 2, a), z = lerp(1.5, 0.3, a), tip = 0; at(X, Y, tip, () => { g.scale(z, z); path([[30, -9], [104, -42], [110, -36], [36, 4]]); g.closePath(); fill('#54402c'); ink(WOOD, 1, 1.4); g.beginPath(); g.moveTo(-40, -8); g.bezierCurveTo(-38, 30, 36, 32, 40, -8); g.closePath(); fill('#54402c'); ink(WOOD, 1, 1.8); for (const q of [6, 14]) { g.beginPath(); g.moveTo(-36 + q * 0.5, q); g.quadraticCurveTo(0, q + 12, 36 - q * 0.5, q); ink(WOOD, 0.45, 1); } ell(0, -8, 40, 10); fill('#3a2b1e'); ink(WOOD, 1, 1.6); ell(0, -6, 36 * (o > 0.01 ? 1 : ramp(s, 0.3, 2.6)), 7.6 * (o > 0.01 ? 1 : ramp(s, 0.3, 2.6))); fill('#4a86c8'); ink(LAMP, 0.95, 1.2); const t = mod(now * 0.5, 1); ell(0, -6, 30 * t, 6 * t); ink(LAMP, 0.8 * (1 - t), 1); glow(0, -6, 46, 24, LAMP, 0.4); }); if (o < 0.02 && s < 3) for (let n = 0; n < 7; n++) { const t = mod(now * 1.3 + n / 7, 1); ell(X + (n - 3) * 1.2, lerp(30, Y - 12, t * t), 2, 3.4); fill('rgba(150,196,244,0.95)'); }
    },
    /** 天的运行：满天的星绕着北边那一点，一圈一圈，没有停过 */
    turn({ s, now }) {
      const F = 246; { const q = g.createLinearGradient(0, -100, 0, 250); q.addColorStop(0, '#060a18'); q.addColorStop(1, '#1b2b50'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } wheel(200, 92, s * 0.16 + now * 0.03, 1, 0.1 + 1.2 * ramp(s, 0, 7.5)); hills(F, L, R, 1); g.fillStyle = '#0f1830'; g.fillRect(L, F, R - L, 300); seg(L, F, R, F, PALE, 0.7, 1.2); village(F, now, 90, 0.6); tree(148, F + 2, 1.1, now); tree(262, F + 2, 1, now); hut(206, F + 2, 1, 0.8);
    },
    /** 文王：身上的灰点一粒粒落掉，只剩纯粹的光；天在上面转，他在下面也不停 */
    wen({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 5.6); { const q = g.createLinearGradient(0, -100, 0, 250); q.addColorStop(0, '#060a18'); q.addColorStop(1, '#1b2b50'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } wheel(200, 60, s * 0.16 + now * 0.05, 0.75, 0.5); hills(F, L, R, 1); ground(F); village(F, now, 150, 0.3 + 0.5 * k); glow(200, F - 40, 90 + 230 * k, 70 + 120 * k, GOLD, 0.7 * k);
      // 夯土台，三层台阶
      for (const [w, y] of [[92, 0], [72, 13], [52, 26]]) { path([[200 - w, F + 6 - y], [200 - w + 4, F - 7 - y], [200 + w - 4, F - 7 - y], [200 + w, F + 6 - y]]); g.closePath(); fill('#3a3234'); ink(THATCH, 0.9, 1.2); for (let q = -w + 10; q < w - 4; q += 14) seg(200 + q, F - y, 200 + q + 7, F - y + 0.6, THATCH, 0.3, 0.7); }
      const X = 200, Y = F - 54; king(X, Y, 11, now); glow(X, Y, 60 * k, 60 * k, GOLD, 0.9 * k); { const h = g.createRadialGradient(X, Y, 0, X, Y, 11); h.addColorStop(0, `rgba(255,236,180,${k})`); h.addColorStop(0.7, `rgba(248,206,110,${0.95 * k})`); h.addColorStop(1, `rgba(231,191,106,${0.5 * k})`); ell(X, Y, 11, 11); g.fillStyle = h; g.fill(); }
      for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 44], t = cl((s - 0.6 - n * 0.23) / 1.3), e = a * TAU, r = 3 + b * 10; if (t >= 1) continue; ell(X + Math.cos(e) * r * (1 + t * 0.8), Y + Math.sin(e) * r + t * t * 54, 2 + c * 1.6, 2 + c); fill(`rgba(66,60,78,${0.95 * (1 - t * 0.6)})`); }
      for (const [x, y] of [[74, 34], [104, 48], [142, 38], [258, 38], [296, 48], [328, 34]]) one(x, F + y, 5.6, 0.15 + 0.8 * k);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
