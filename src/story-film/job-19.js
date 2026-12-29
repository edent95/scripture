// 《约伯记》第 19 章的画面：约伯回答比勒达。网、墙、冠冕、拔掉的树、围城的军队、刻在磐石上的话、尘土上站起来的一点光。
// 光色照 job-kit.js；妻子 = 淡粉；上帝的军队 = 暖白小光加矛。这里导出的 jobMore 给 20–23 章共用。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ASH, BILDAD, ELIPHAZ, FRIENDS, HOLY, RED, ZOPHAR, jobProps } from './job-kit.js';

export const CLAYLINE = '226,182,140', BRICK = '#4a3b3d', LEAF = '150,206,186', ROSE = '244,178,196', DARK = '#060a16';
export const RND = (() => { const r = seeded(1919); return Array.from({ length: 500 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;
/** 一棵树的枝和根：[x0, y0, x1, y1, 粗细]，树脚在原点 */
const limbs = (seed, ang, len, depth, spread) => { const r = seeded(seed), out = [], tips = []; const go = (x, y, a, l, d) => { const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; out.push([x, y, X, Y, d]); if (d <= 1) { tips.push([X, Y]); return; } const n = d > 3 ? 3 : 2; for (let k = 0; k < n; k++) go(X, Y, a + (k - (n - 1) / 2) * spread + (r() - 0.5) * 0.3, l * (0.68 + r() * 0.16), d - 1); }; go(0, 0, ang, len, depth); return { out, tips }; };
const CROWN = limbs(37, -Math.PI / 2, 27, 5, 0.62), ROOTS = [0.35, 1.0, 1.57, 2.1, 2.75].map((a, n) => limbs(51 + n, a, 15, 3, 0.7).out).flat();

export function jobMore(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, J = jobProps(K), { dim, glow, ground } = J;
  /** 旷野：天、远山、地，地上有碎石和枯草。F 地平线 */
  const wild = (F, { clear = 0.95, hill = 0.85, n = 90 } = {}) => { sky(clear); hills(F, L, R, hill); ground(F); for (let m = 0; m < n; m++) { const [a, b, c, d] = RND[m], x = L + a * (R - L), y = F + 6 + b * b * 70, k = 0.6 + b; if (d < 0.6) { path([[x - 3 * k, y], [x - 2 * k, y - 2 * k - c * 2], [x + 1.5 * k, y - 2.4 * k], [x + 3.4 * k, y]]); g.closePath(); fill('#22304f'); ink(PALE, 0.42, 0.7); } else for (const e of [-1, 0, 1]) seg(x, y, x + e * 2.4 * k, y - (5 + c * 3) * k, CLAYLINE, 0.34, 0.7); } };
  const box = (x, y, w, h, c, line = PALE, a = 0.8, lw = 1) => { g.beginPath(); g.rect(x, y, w, h); fill(c); if (a) ink(line, a, lw); };
  /** 土砖墙，左下角 (x, y)；k 砌了多少 */
  const wall = (x, y, w, h, k = 1, bw = 15, bh = 7) => { const rows = Math.round(h / bh), all = rows * Math.ceil(w / bw + 0.5); let left = k * all; g.save(); g.beginPath(); g.rect(x, y - rows * bh - 1, w, rows * bh + 2); g.clip(); for (let r = 0; r < rows && left > 0; r++) for (let c = 0; c < w / bw + 0.5 && left > 0; c++, left--) { const q = cl(left), X = x + (c - (r % 2) / 2) * bw; dim(q, () => { box(X, y - (r + 1) * bh - (1 - q) * 9, bw, bh, (r * 3 + c * 7) % 5 ? BRICK : '#55433f', CLAYLINE, 0.62, 0.8); }); } g.restore(); };
  /** 泥砖平顶屋，底边中点 (x, y)，宽 w 高 h；lit 门窗里的灯 */
  const flat = (x, y, w, h, lit = 1, a = 1) => dim(a, () => { box(x - w / 2, y - h, w, h, '#2b2f4a', PALE, 0.85, 1.1); for (let q = 1; q < h / 7; q++) for (let n = 0; n < 3; n++) { const u = RND[(q * 7 + n * 13 + Math.round(w)) % 400]; seg(x - w / 2 + u[0] * w * 0.8 + 2, y - q * 7, x - w / 2 + u[0] * w * 0.8 + 9, y - q * 7, CLAYLINE, 0.25, 0.6); } box(x - w / 2 - 2, y - h - 5, w + 4, 5.5, BRICK, CLAYLINE, 0.85, 1); for (let n = 0; n < w / 9 - 0.5; n++) { ell(x - w / 2 + 6 + n * 9, y - h + 3.4, 1.4, 1.4); fill('#6a4c38'); } const c = lit > 0.02 ? `rgba(255,206,130,${0.15 + 0.7 * cl(lit)})` : DARK; box(x - w * 0.02, y - h * 0.6, w * 0.24, h * 0.6, c, GOLD, 0.35 + 0.45 * lit, 1); box(x - w * 0.32, y - h * 0.68, w * 0.13, h * 0.17, c, GOLD, 0.35 + 0.45 * lit, 0.9); if (lit > 0.02) glow(x + w * 0.1, y - h * 0.25, w * 0.5, h * 0.7, ELIPHAZ, 0.4 * lit); });
  /** 一棵真的树：树脚 (x, y)，k 大小，root 露出多少根，leaf 叶子 */
  const bigtree = (x, y, k, now, { rot = 0, root = 0, leaf = 1, a = 1 } = {}) => at(x, y, rot, () => { g.scale(k, k); dim(a, () => { if (root > 0.02) for (const [a0, b0, c0, d0, w] of ROOTS) seg(a0 * root, b0 * root, c0 * root, d0 * root, CLAYLINE, 0.85, w * 0.75); for (const [a0, b0, c0, d0, w] of CROWN.out) seg(a0, b0, c0, d0, w > 3 ? CLAYLINE : PALE, 0.85, w * w * 0.2 + 0.5); if (leaf > 0.02) for (const [n, [u, v]] of CROWN.tips.entries()) for (const e of [-1, 1]) { const t = Math.sin(now * 1.1 + n) * 0.8; ell(u + e * 3 + t, v - 2 + e, 4.6 * leaf, 2.5 * leaf, e * 0.6 + n); fill(n % 3 ? '#2b5560' : '#3a6f68'); ink(LEAF, 0.7 * leaf, 0.6); } }); });
  /** 剑：尖朝下，尖在 (x, y)，长 h */
  const sword = (x, y, h, { a = 1, rot = 0, c = LAMP } = {}) => at(x, y, rot, () => dim(a, () => { const w = h * 0.055; path([[0, 0], [w, -h * 0.13], [w * 0.8, -h * 0.76], [-w * 0.8, -h * 0.76], [-w, -h * 0.13]]); g.closePath(); fill('#54658f'); ink(c, 1, 1.2); seg(0, -h * 0.06, 0, -h * 0.74, c, 0.6, 0.8); seg(-h * 0.1, -h * 0.77, h * 0.1, -h * 0.77, GOLD, 1, 3); seg(0, -h * 0.79, 0, -h * 0.94, CLAYLINE, 1, 3.4); ell(0, -h * 0.97, 3, 2.4); fill('#6a4c38'); ink(GOLD, 1, 1); }));
  const spear = (x, y, h, rot = 0, c = PALE, a = 0.9) => at(x, y, rot, () => { seg(0, 0, 0, -h, c, a, 1.3); path([[-2.4, -h], [0, -h - 9], [2.4, -h]]); g.closePath(); fill('#54658f'); ink(c, a, 0.9); });
  /** 一丛火，脚在 (x, y) */
  const fire = (x, y, w, h, now, a = 1, c = RED) => { if (a <= 0.01 || h <= 1) return; glow(x, y - h * 0.4, w * 2.2, h * 1.2, c, 0.5 * a); for (let n = -3; n <= 3; n++) { const hh = h * (1 - Math.abs(n) * 0.2) * (0.78 + 0.22 * Math.sin(now * 5 + n * 1.9 + x)), X = x + n * w * 0.24, s = Math.sin(now * 3.7 + n + x) * w * 0.12, q = w * 0.2; g.beginPath(); g.moveTo(X - q, y); g.quadraticCurveTo(X - q * 1.2, y - hh * 0.5, X + s, y - hh); g.quadraticCurveTo(X + q * 1.2, y - hh * 0.4, X + q, y); fill(`rgba(${n % 2 ? c : ELIPHAZ},${0.4 * a})`); ink(n % 2 ? c : ELIPHAZ, 0.9 * a, 1); } };
  /** 平放的陶灯，灯嘴朝右，底在 (x, y)；lit 火苗 */
  const oil = (x, y, k, lit, now) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-11, -7); g.quadraticCurveTo(-9, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(9, -1, 14, -8); g.quadraticCurveTo(4, -5, -11, -7); g.closePath(); fill('#6a4c38'); ink(CLAYLINE, 1, 1 / k + 0.3); if (lit > 0.01) { glow(14, -14, 34 * lit, 34 * lit, ELIPHAZ, 0.6 * lit); const s = Math.sin(now * 6) * 0.7; g.beginPath(); g.moveTo(12, -8); g.quadraticCurveTo(10, -14, 14 + s, -20 * lit - 2); g.quadraticCurveTo(18, -13, 15.5, -8); g.closePath(); fill('#ffe2a0'); ink(ELIPHAZ, lit, 0.8); } });
  /** 屋里：泥砖墙、壁龛、木梁、挂着的布；F 地面 */
  const room = (F, now, lit = 1) => { g.fillStyle = '#1d2138'; g.fillRect(L, -400, R - L, 400 + F); for (let m = 0; m < 170; m++) { const [a, b] = RND[m], x = L + a * (R - L), y = 40 + b * (F - 44); seg(x, y, x + 12, y, CLAYLINE, 0.14, 0.7); } box(L, 14, R - L, 8, '#4a3a34', CLAYLINE, 0.6, 1); for (let x = L + 14; x < R; x += 38) { ell(x, 27, 5.5, 5.5); fill('#5a4434'); ink(CLAYLINE, 0.7, 0.9); ring(x, 27, 2.6, CLAYLINE, 0.4, 0.6); } for (const x of [-330, -110, 46, 330, 530, 750]) { box(x - 15, 92, 30, 34, '#0d1224', CLAYLINE, 0.6, 1); if (x === 46 || x === -330 || x === 530) oil(x - 1, 125, 0.8, lit, now); else { K.jar(x - 5, 125, 22, 0.7); K.jar(x + 8, 125, 15, 0.6); } } ground(F); };
  /** 皮卷：摊开的一张羊皮，两头卷着，没有木轴。中间 (x, y)，半宽 w，高 h；ink 写了多少（只画划痕，认不出字） */
  const hide = (x, y, w, h, k, now) => { path([[x - w, y - h / 2 + 2], [x - w * 0.4, y - h / 2 - 1.5], [x + w * 0.3, y - h / 2 + 1], [x + w, y - h / 2 - 1], [x + w, y + h / 2], [x + w * 0.2, y + h / 2 + 2], [x - w * 0.5, y + h / 2 - 1], [x - w, y + h / 2 + 1]]); g.closePath(); fill('#c9ab7c'); ink('246,220,170', 1, 1.2); for (const e of [-1, 1]) { ell(x + e * (w + 4), y, 6.5, h / 2 + 3); fill('#a98a5e'); ink('246,220,170', 1, 1.1); ell(x + e * (w + 4), y - h / 2 - 1, 6.5, 2.8); fill('#8a6c46'); ink('246,220,170', 0.9, 0.9); g.beginPath(); g.ellipse(x + e * (w + 4), y - h / 2 - 1, 3.4, 1.5, 0, 0, 4.6); ink('246,220,170', 0.9, 0.7); } marks(x + w - 12, y - h / 2 + 12, w * 2 - 24, 5, (h - 20) / 4, k, '66,42,28', 1, 3.6); };
  /** 一行行短划，从右往左。(x, y) 右上角；认不出字 */
  const marks = (x, y, w, rows, dy, k, c, a = 1, size = 4, lw = 1.2) => { const per = Math.floor(w / (size * 1.9)); let last = [x, y]; for (let m = 0; m < rows * per; m++) { if (m / (rows * per) >= k) break; const r = Math.floor(m / per), q = m % per, [u, v, t] = RND[(m * 7 + 40) % 500]; if (u < 0.13) continue; const X = x - q * size * 1.9, Y = y + r * dy; seg(X, Y - size * 0.5, X - size * (v - 0.5), Y + size * 0.6, c, a, lw); if (t > 0.45) seg(X - size * 0.62, Y - size * (0.45 - u * 0.4), X - size * (v - 0.5) - size * 0.62, Y + size * (0.6 - u * 0.5), c, a, lw); last = [X, Y]; } return last; };
  const beam = (x0, y0, x1, y1, k, c, a = 0.8, w = 1.3) => { if (k > 0.01) seg(x0, y0, lerp(x0, x1, cl(k)), lerp(y0, y1, cl(k)), c, a, w); };
  const dashes = (P, k, c, a, w = 1.2) => { if (k <= 0.01) return; g.save(); g.setLineDash([4, 6]); path(J.part(P, k)); ink(c, a, w); g.restore(); };
  /** 碗，底在 (x, y)；food 盛了多少 */
  const bowl = (x, y, r, food = 0.6, c = '#e6d3a0', rot = 0) => at(x, y, rot, () => { if (food > 0.02) { ell(0, -r * 0.8, r * 0.85, r * 0.6 * food, 0, Math.PI, TAU); fill(c); } g.beginPath(); g.moveTo(-r, -r * 0.8); g.quadraticCurveTo(-r * 0.7, 0, -r * 0.3, 0); g.lineTo(r * 0.3, 0); g.quadraticCurveTo(r * 0.7, 0, r, -r * 0.8); g.closePath(); fill('#6a4c38'); ink(CLAYLINE, 0.95, 1.1); });
  /** 一小块银子或金子（那时用碎银称重，还没有铸的钱币） */
  const lump = (x, y, r, n = 0, gold = false, a = 1) => at(x, y, RND[(n + 11) % 500][0] * 3, () => dim(a, () => { path([[-r, r * 0.4], [-r * 0.7, -r * 0.5], [r * 0.2, -r * 0.75], [r, -r * 0.1], [r * 0.6, r * 0.6]]); g.closePath(); fill(gold ? '#c0923c' : '#8d9cc4'); ink(gold ? '255,226,158' : LAMP, 1, 1); seg(-r * 0.7, -r * 0.5, r * 0.1, r * 0.1, gold ? '255,240,200' : LAMP, 0.7, 0.7); }));
  /** 一堆碎银和金子，底边中点 (x, y)，半宽 w；k 堆了多少 */
  const hoard = (x, y, w, k = 1, gold = 0.35) => { const N = 34; for (let n = 0; n < N * k; n++) { const u = n / N, row = Math.floor(u * 4), cnt = N / 4, q = (n % cnt) / (cnt - 1) * 2 - 1; lump(x + q * w * (1 - row * 0.24), y - 3 - row * w * 0.2 - RND[n][1] * 2, w * 0.115 + 1, n, RND[n + 9][2] < gold); } };
  /** 装满的皮袋，底边中点 (x, y)，高 h */
  const sack = (x, y, h, c = '#6a4c38', a = 1) => at(x, y, 0, () => dim(a, () => { g.beginPath(); g.moveTo(-h * 0.13, -h * 0.84); g.bezierCurveTo(-h * 0.62, -h * 0.5, -h * 0.5, 0, -h * 0.25, 0); g.lineTo(h * 0.28, 0); g.bezierCurveTo(h * 0.52, 0, h * 0.6, -h * 0.5, h * 0.13, -h * 0.84); g.lineTo(h * 0.22, -h); g.lineTo(-h * 0.2, -h * 0.98); g.closePath(); fill(c); ink(CLAYLINE, 0.95, 1.1); seg(-h * 0.16, -h * 0.83, h * 0.16, -h * 0.83, GOLD, 1, 1.8); g.beginPath(); g.moveTo(-h * 0.1, -h * 0.7); g.quadraticCurveTo(-h * 0.3, -h * 0.4, -h * 0.2, -h * 0.1); ink(CLAYLINE, 0.45, 0.8); }));
  /** 牛，头朝右，蹄在 (x, y)；cow 母牛 */
  const ox = (x, y, k, now, { cow = 0, step = 0, flip = 1 } = {}) => at(x, y, 0, () => { g.scale(k * flip, k); const S = '#6b4a3a', D = '#4a342c'; for (const [q, c, ph] of [[-22, D, 1], [20, D, 2.4], [-28, S, 0], [14, S, 3.4]]) { const w = Math.sin(now * 3 + ph) * 4 * step; path([[q - 4, -22], [q - 2 + w * 0.4, -10], [q - 2.4 + w, 0], [q + 2.4 + w, 0], [q + 2.4 + w * 0.4, -10], [q + 5, -22]]); g.closePath(); fill(c); ink(CLAYLINE, 0.8, 1 / k + 0.1); seg(q - 2.4 + w, -0.6, q + 2.4 + w, -0.6, '40,30,30', 1, 2); } if (cow) { ell(-13, -16, 7, 5); fill('#c9948a'); ink(CLAYLINE, 0.9, 0.8); } g.beginPath(); g.moveTo(-33, -38); g.quadraticCurveTo(-10, -42, 10, -41); g.quadraticCurveTo(20, cow ? -44 : -51, 28, -45); g.quadraticCurveTo(36, -50, 43, -48); g.lineTo(54, -37); g.quadraticCurveTo(56, -31, 50, -31); g.lineTo(42, -34); g.quadraticCurveTo(38, -28, 32, -23); g.quadraticCurveTo(27, -16, 16, -17); g.quadraticCurveTo(0, -12, -18, -17); g.quadraticCurveTo(-35, -19, -33, -38); g.closePath(); fill(S); ink(CLAYLINE, 1, 1.2 / k + 0.2); for (const q of [-20, -8, 4]) { g.beginPath(); g.moveTo(q, -37); g.quadraticCurveTo(q + 4, -28, q, -20); ink(CLAYLINE, 0.28, 0.8); } g.beginPath(); g.moveTo(-33, -37); g.quadraticCurveTo(-40, -28, -37 + Math.sin(now * 1.6 + x) * 2, -13); ink(CLAYLINE, 0.95, 1.5); ell(-37 + Math.sin(now * 1.6 + x) * 2, -11, 2, 3.6); fill(D); g.beginPath(); g.moveTo(40, -48); g.quadraticCurveTo(38, -57, 46, -61); g.quadraticCurveTo(43, -54, 44, -47); g.closePath(); fill('#e6d3a0'); ink(CLAYLINE, 1, 0.8); path([[37, -47], [29, -49], [33, -43]]); g.closePath(); fill(D); ink(CLAYLINE, 0.9, 0.8); ell(46, -42, 1.1, 1.1); fill('#ffe2a0'); });
  /** 羊，头朝右，蹄在 (x, y) */
  const sheep = (x, y, k, now, { step = 0, flip = 1, c = '#cfc8bc' } = {}) => at(x, y - Math.abs(Math.sin(now * 5 + x)) * 3 * step * k, 0, () => { g.scale(k * flip, k); for (const [n, q] of [-7, -4, 5, 8].entries()) seg(q, -6, q + Math.sin(now * 5 + n * 2) * 2.4 * step, 0, '120,104,96', 1, 1.7); for (const [u, v, r] of [[-8, -11, 5], [-3, -13.5, 5.6], [3, -13.5, 5.6], [8, -11.5, 5], [0, -8.5, 6.4], [-6, -8, 4.6], [6, -8, 4.6]]) { ell(u, v, r, r * 0.86); ink('240,234,222', 0.75, 1.6 / k); } for (const [u, v, r] of [[-8, -11, 5], [-3, -13.5, 5.6], [3, -13.5, 5.6], [8, -11.5, 5], [0, -8.5, 6.4], [-6, -8, 4.6], [6, -8, 4.6]]) { ell(u, v, r, r * 0.86); fill(c); } for (const [u, v] of [[-6, -11], [0, -13], [5, -10], [-1, -7]]) { g.beginPath(); g.arc(u, v, 2.2, 0.2, 2.6); ink('120,112,108', 0.6, 0.7); } g.beginPath(); g.moveTo(11, -17); g.quadraticCurveTo(17, -18, 19.5, -11.5); g.quadraticCurveTo(18, -9, 15.5, -10); g.quadraticCurveTo(12, -11, 11, -17); g.closePath(); fill('#5a4a48'); ink('200,186,170', 0.9, 0.8); path([[12, -16.5], [8, -14], [11.5, -13.4]]); g.closePath(); fill('#5a4a48'); });
  return { ...J, bowl, lump, hoard, sack, ox, sheep, wild, box, wall, flat, bigtree, sword, spear, fire, oil, room, hide, marks, beam, dashes };
}

export const BEATS = [
  { at: '用话把我压碎', set: 'crush', dur: 6.5, p: {} },
  { at: '用他的网把我团团围住', set: 'net', dur: 6.5, p: {} },
  { at: '却没有人回答', set: 'cry', dur: 6, p: {} },
  { at: '在我的路上筑了墙', set: 'walled', dur: 8, p: {} },
  { at: '摘走了我头上的冠冕', set: 'crown', dur: 7, p: {} },
  { at: '连根拔起', set: 'uproot', dur: 7, p: {} },
  { at: '修起路来攻打我', set: 'siege', dur: 8, p: {} },
  { at: '全都成了陌生人', set: 'away', dur: 7, p: {} },
  { at: '我叫我的仆人', set: 'servant', dur: 7, p: {} },
  { at: '我的气息叫我的妻子厌恶', set: 'breath', dur: 6.5, p: {} },
  { at: '连小孩子也看不起我', set: 'kids', dur: 6.5, p: {} },
  { at: '只剩牙齿的皮', set: 'skin', dur: 7, p: {} },
  { at: '可怜我，可怜我吧', set: 'pity', dur: 6.5, p: {} },
  { at: '像上帝一样追逼我', set: 'pursue', dur: 6.5, p: {} },
  { at: '刻在书卷上', set: 'scroll', dur: 7, p: {} },
  { at: '凿在磐石上', set: 'rock', dur: 8, p: {} },
  { at: '我的救赎者活着', set: 'dust', dur: 7.5, p: {} },
  { at: '我的皮这样被剥掉以后', set: 'see', dur: 6.5, p: { peel: 1 } },
  { at: '不是别人', set: 'see', dur: 6.5, p: { peel: 1, eye: 1 } },
  { at: '就该怕刀剑', set: 'sword', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'see' ? { peel: 0, eye: 0 } : {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, shout, jar } = K;
  const { wild, box, wall, flat, bigtree, sword, spear, fire, room, hide, marks, beam, dashes, glow, dim, bez, part, along, heap, soul, circle, above, tent } = jobMore(K);
  return {
    crush({ s, now }) {
      const k = ramp(s, 1, 4.6); K.sky(0.9); K.hills(214, L, R, 0.7); circle(now, { who: 0, job: lerp(1, 0.5, k) });
      // 三个人的话，三股压到约伯身上；他的光一点点变小、变低
      FRIENDS.forEach((c, n) => { const x = 66 + n * 27, y = 199 + (n % 2) * 6, P = bez(x, y, 110 + n * 26, 66 + n * 18, 198 + n * 3, 164, 34); path(part(P, k)); ink(c, 0.85, 2.4); for (let m = 0; m < 5; m++) { const u = mod(now * 0.28 + m / 5, 1); if (u < k) { const [a, b] = along(P, u); at(a, b, 0.4 + m, () => { path([[-5, 3], [-4, -4], [3, -5], [6, 1], [1, 5]]); g.closePath(); fill('#33416a'); ink(c, 0.95, 1.1); }); } } });
      if (k > 0.4) for (const e of [-1, 0, 1]) seg(200 + e * 10, 184, 200 + e * 22, 191, ASH, k, 1.2);
    },
    net({ s, now }) {
      const F = 206, k = ramp(s, 0.3, 2.8), t = ramp(s, 3, 5.6); wild(F); above(0.7, 200, 206);
      soul(200, 188 + t * 4, lerp(8, 6.5, t), GOLD, now);
      const top = lerp(-60, 92, k), rim = lerp(150, 62, t), bot = lerp(70, 212, k); seg(200, -400, 200, top, HOLY, 0.85, 1.8);
      const pt = (u, v) => { const r = rim * Math.sin(u * Math.PI / 2) ** 0.8; return [200 + Math.cos(v) * r, lerp(top, bot, u) + Math.sin(v) * r * 0.2]; };
      for (const e of [-1, 1]) for (let n = 0; n < 18; n++) { const P = []; for (let u = 0; u <= 1.001; u += 0.05) P.push(pt(u, (n / 18) * TAU + e * u * 1.5)); path(P); ink(HOLY, Math.sin((n / 18) * TAU) > 0 ? 0.62 : 0.3, 1); }
      for (let n = 0; n < 24; n++) { const [x, y] = pt(1, (n / 24) * TAU); ell(x, y, 2, 2.4); fill('#8a7a56'); ink(HOLY, 0.9, 0.8); } ell(200, lerp(top, bot, 1), rim, rim * 0.2); ink(HOLY, 0.9, 1.6);
    },
    cry({ s, now }) {
      const F = 190; wild(F, { clear: 0.7 });
      for (const [x, w, h] of [[36, 52, 44], [98, 44, 36], [306, 48, 40], [366, 54, 48], [-40, 60, 46], [-130, 48, 38], [-220, 62, 50], [-330, 52, 42], [450, 52, 40], [540, 62, 50], [640, 50, 38], [740, 60, 46]]) flat(x, F + 5, w, h, 0);
      // 喊声一圈圈出去，两边的屋子没有一盏灯亮
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.16 + n / 5, 1), r = 12 + t * 165; ell(200, 212, r, r * 0.44); ink(GOLD, 0.85 * (1 - t) * cl(s), 1.6); } soul(200, 212, 8.5, GOLD, now);
    },
    walled({ s, now }) {
      wild(150, { n: 60 }); const k = (a) => ramp(s, a, a + 2.2);
      path([[L, 178], [R, 178], [R, 206], [L, 206]]); g.closePath(); fill('#33406a'); seg(L, 178, R, 178, PALE, 0.6, 1.2); seg(L, 206, R, 206, PALE, 0.6, 1.2); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 200]; ell(L + a * (R - L), 181 + b * 22, 2, 0.9); fill(`rgba(${PALE},0.35)`); }
      // 四面一道一道砌起来，把路两头都堵死
      const H = 49; wall(122, 172, 156, H, k(0.3));
      for (const [e, a] of [[1, 1.4], [-1, 2.3]]) { const x = 200 + e * 78, X = 200 + e * 100, q = H * k(a); path([[x, 172], [X, 226], [X, 226 - q], [x, 172 - q]]); g.closePath(); fill('#3c3136'); ink(CLAYLINE, 0.8, 1.1); for (let y = 7; y < q; y += 7) seg(x, 172 - y, X, 226 - y, CLAYLINE, 0.4, 0.7); }
      soul(lerp(150, 200, k(0)), 184, 7.5, GOLD, now); wall(100, 226, 200, 28, k(3.2), 17);
      const d = ramp(s, 4.6, 7.4); for (const e of [-1, 1]) { const q = g.createLinearGradient(200 + e * 104, 0, 200 + e * 210, 0); q.addColorStop(0, 'rgba(3,5,12,0)'); q.addColorStop(1, `rgba(3,5,12,${0.93 * d})`); g.fillStyle = q; if (e > 0) g.fillRect(304, 152, R - 304, 400); else g.fillRect(L, 152, 96 - L, 400); }
    },
    crown({ s, now }) {
      const F = 206, k = ramp(s, 1.4, 5.4); wild(F); above(0.5 + 0.3 * k, 200, 200); glow(200, 184, lerp(130, 26, k), lerp(110, 22, k), GOLD, lerp(0.75, 0.3, k));
      for (let n = 0; n < 22; n++) { const t = -Math.PI * (n + 0.5) / 22, r = lerp(66, 16, k), off = k * 100; seg(200 + Math.cos(t) * 24, 184 + Math.sin(t) * 24 - off * 0.3, 200 + Math.cos(t) * r, 184 + Math.sin(t) * r - off * 0.3, GOLD, 0.75 * (1 - k), 1.6); }
      soul(200, 186, lerp(9, 6, k), GOLD, now, { a: lerp(1, 0.6, k) });
      const y = lerp(158, 62, k) + Math.sin(now) * 1.2; dashes([[200, 170], [200, y + 12]], k, HOLY, 0.5); glow(200, y, 60, 34, GOLD, 0.55); at(200, y, 0.12 * k, () => { ell(0, -5, 25, 6); ink(GOLD, 0.9, 1.4); path([[-25, -5], [-24, 7]]); g.beginPath(); g.moveTo(-25, -5); g.lineTo(-24, 7); g.ellipse(0, 7, 24, 6, 0, Math.PI, 0, true); g.lineTo(25, -5); g.ellipse(0, -5, 25, 6, 0, 0, Math.PI); g.closePath(); fill('#a8823c'); ink('255,226,158', 1, 1.5); for (let n = -3; n <= 3; n++) { ell(n * 6.6, 6 - n * n * 0.32, 1.9, 1.9); fill('#fff0c0'); } });
    },
    uproot({ s, now }) {
      const F = 200, k = ramp(s, 1.2, 5); wild(F);
      // 左边一间拆倒的屋，右边一棵树连根离了地
      wall(18, F + 10, 74, 52, 1); path([[14, F - 48], [30, F - 48], [36, F - 30], [50, F - 34], [56, F - 12], [74, F - 18], [78, F - 2], [96, F - 6], [96, F - 60], [14, F - 60]]); g.closePath(); g.save(); g.clip(); K.sky(0.95); K.hills(F, L, R, 0.85); g.restore(); path([[18, F - 40], [30, F - 40], [36, F - 30], [50, F - 34], [56, F - 12], [74, F - 18], [78, F - 2], [92, F - 4]]); ink(CLAYLINE, 1, 1.4); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 90]; at(30 + a * 92, F + 14 + b * 18, c * 3, () => box(-6, -3, 12, 6, BRICK, CLAYLINE, 0.8, 0.8)); }
      ell(240, F + 12, lerp(6, 46, k), lerp(2, 9, k)); fill(DARK); ink(CLAYLINE, 0.8 * k, 1.2); for (let n = 0; n < 20; n++) { const [a, b, c] = RND[n + 130]; ell(240 + (a - 0.5) * 120 * k, F + 12 + (b - 0.3) * 16, 2 + c * 2, 1.4 + c); fill(`rgba(${CLAYLINE},${0.6 * k})`); }
      bigtree(lerp(240, 244, k), lerp(F + 10, F - 34, k), 1.12, now, { rot: 0.3 * k + Math.sin(now * 0.8) * 0.01, root: cl(k * 1.4), leaf: 1 - 0.35 * k }); if (k > 0.1) for (let n = 0; n < 14; n++) { const u = mod(now * 0.5 + n / 14, 1), [a] = RND[n + 60]; ell(222 + a * 48, lerp(F - 22, F + 10, u), 1.3, 1.3); fill(`rgba(${CLAYLINE},${0.8 * k * (1 - u)})`); }
      soul(150, F + 12, 6.5, GOLD, now, { a: lerp(1, 0.65, k) });
    },
    siege({ s, now }) {
      const F = 134, road = ramp(s, 0.3, 4), c = ramp(s, 3, 6); wild(F, { n: 50 });
      const X = lerp(L, 158, road); path([[L, 214], [X, 184], [X + 4, 200], [L, 256]]); g.closePath(); fill('#4b4048'); ink(CLAYLINE, 0.8, 1.3); for (let n = 0; n < 40; n++) { const u = n / 40, x = lerp(L, X, u); seg(x, lerp(214, 184, (x - L) / (158 - L)), x + 5, lerp(256, 200, (x - L) / (158 - L)), CLAYLINE, 0.25, 0.7); }
      const ringT = [[62, 158, 15], [122, 148, 13], [200, 144, 12], [278, 148, 13], [340, 160, 15], [372, 200, 19], [316, 236, 23], [196, 246, 24], [84, 252, 22]];
      for (const [n, [x, y, w]] of ringT.entries()) { const q = cl(c * 2.4 - n * 0.15); tent(x, y, w, 0.5, q); for (const e of [-1, 1]) { spear(x + e * w * 1.45, y + 5, w * 1.7, e * 0.06, HOLY, 0.85 * q); soul(x + e * w * 1.45 + 3, y + 1, w * 0.18, HOLY, now, { a: q }); } }
      for (const [x, y, w] of [[-70, 160, 17], [-190, 150, 16], [-320, 162, 18], [470, 160, 18], [570, 210, 22], [680, 170, 18], [770, 230, 22]]) { tent(x, y, w, 0.5, c); soul(x + w * 1.5, y + 2, w * 0.18, HOLY, now, { a: c }); spear(x + w * 1.4, y + 5, w * 1.7, 0.06, HOLY, 0.8 * c); }
      for (let n = 0; n < 16; n++) { const x = X - 14 - n * 24, u = (x - L) / (158 - L), y = lerp(236, 193, u) - Math.abs(Math.sin(now * 3 + n)) * 1.5 * (1 - c); if (x < L) break; spear(x + 4, y + 5, 26, 0.12, HOLY, 0.85); soul(x, y, 3.6, HOLY, now); }
      tent(216, 206, 32, 0.6); soul(200, 214, 6.5, GOLD, now); if (c > 0) ring(208, 200, 58 - c * 4, RED, 0);
    },
    away({ s, now }) {
      const k = ramp(s, 0.8, 5); wild(178); heap(200, 194, 62, 22); soul(200, 184, 7.5, GOLD, now);
      for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + 0.35 + RND[n][0] * 0.3, near = [200 + Math.cos(t) * 62, 200 + Math.sin(t) * 22], d = 125 + RND[n][1] * 40, y1 = Math.sin(t) < 0 ? 186 - 6 * Math.sin(-t) - 2 : 200 + Math.sin(t) * 52, far = [200 + Math.cos(t) * d * 1.2, y1], x = lerp(near[0], far[0], k), y = lerp(near[1], far[1], k); if (k < 0.55) beam(200, 184, x, y, 1, GOLD, 0.55 * (1 - k * 1.8)); else { beam(x, y, 200, 184, 0.16, ASH, 0.8); beam(200, 184, x, y, 0.1, GOLD, 0.7); } soul(x, y, 5.2, k > 0.5 ? ASH : LAMP, now, { a: lerp(1, 0.75, k) }); for (let m = 1; m < 7; m++) if (m / 7 < k) { ell(lerp(near[0], far[0], m / 7), lerp(near[1], far[1], m / 7) + 5 + (m % 2) * 2, 1.6, 0.9); fill(`rgba(${PALE},0.5)`); } }
    },
    servant({ s, now }) {
      const F = 206, k = ramp(s, 1, 3), low = ramp(s, 3.6, 6); wild(F); for (const [x, w, h] of [[-60, 70, 54], [-190, 80, 62], [-330, 70, 50], [520, 90, 66], [660, 74, 54], [770, 80, 62]]) flat(x, F + 4, w, h, 0.4);
      // 他自己的家：里面的人都在，门口的仆人不动
      box(208, 92, 180, 118, '#2b2f4a', PALE, 0.9, 1.3); for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 20]; seg(212 + a * 160, 98 + b * 104, 222 + a * 160, 98 + b * 104, CLAYLINE, 0.25, 0.7); } box(204, 84, 188, 9, BRICK, CLAYLINE, 0.9, 1.1); for (let x = 216; x < 388; x += 14) { ell(x, 99, 2.4, 2.4); fill('#6a4c38'); }
      box(226, 124, 148, 86, '#3f3434', GOLD, 0.8, 1.4); glow(300, 160, 90, 62, ELIPHAZ, 0.5); jar(356, 208, 30); jar(338, 208, 20); for (const [x, y] of [[282, 186], [310, 196], [326, 178]]) soul(x, y, 5.4, LAMP, now, { a: 0.9 });
      soul(244, 196, 6.4, LAMP, now); seg(232, 124, 232, 210, GOLD, 0.8, 1.6);
      const x = lerp(96, 150, low), y = lerp(180, 215, low); for (let n = 0; n < 4; n++) { const t = mod(now * 0.32 + n / 4, 1); g.beginPath(); g.arc(x, y, 12 + t * 66, -0.75, 0.6); ink(GOLD, 0.85 * (1 - t) * k, 1.5); } soul(x, y, 7.5, GOLD, now); ell(x, 219, 13, 3); ink(GOLD, 0.4, 1);
    },
    breath({ s, now }) {
      const F = 204, k = ramp(s, 1, 4.6); room(F, now); path([[150, F + 10], [250, F + 10], [268, F + 28], [132, F + 28]]); g.closePath(); fill('#4a3b46'); ink(CLAYLINE, 0.8, 1.1); for (let n = 1; n < 6; n++) seg(150 + n * 16.6, F + 10, 132 + n * 22.6, F + 28, CLAYLINE, 0.4, 0.8);
      // 他一呼气，妻子往右躲，兄弟往左躲
      for (const e of [-1, 1]) for (let m = -1; m <= 1; m++) { const P = [], far = e > 0 ? 96 - Math.abs(m) * 14 : 58 - Math.abs(m) * 10; for (let u = 0; u <= 1; u += 0.04) P.push([200 + e * (12 + u * far), 190 + m * (3 + u * 13) + Math.sin(u * 13 - now * 2 + m * 2) * (1 + u * 2.6)]); path(part(P, k * 1.6 - (e < 0 ? 0.4 : 0))); if (k * 1.6 > 0.45) ink('170,196,130', 0.8 - Math.abs(m) * 0.2, 1.5); }
      soul(200, 190, 7.5, GOLD, now, { a: 0.9 }); soul(lerp(244, 334, k), lerp(192, 200, k), 7, ROSE, now); for (const [n, x] of [92, 48].entries()) soul(lerp(150 - n * 26, x, k), 194 + n * 14, 6.4, LAMP, now);
      for (const [x0, x1, c, y] of [[244, 318, ROSE, 212], [150, 108, LAMP, 212]]) dashes([[x0, y], [x1, y]], k, c, 0.55);
    },
    kids({ s, now }) {
      const F = 176, up = ramp(s, 0.8, 2.4), t = ramp(s, 2, 4); wild(F); for (const [x, w, h] of [[40, 60, 52], [350, 66, 58], [-60, 74, 48], [-180, 60, 56], [-310, 80, 50], [470, 72, 48], [600, 80, 58], [730, 66, 50]]) flat(x, F + 5, w, h, 0.7);
      heap(200, 208, 58, 22); soul(200, lerp(200, 168, up), 8, GOLD, now); dashes([[200, 202], [200, 176]], up, GOLD, 0.5);
      for (const [n, [x, y]] of [[58, 222], [80, 208], [98, 232], [118, 214], [40, 240]].entries()) { const j = Math.abs(Math.sin(now * 3.4 + n * 1.3)) * 7 * t; soul(x, y - j, 3.5, LAMP, now); g.beginPath(); for (let m = 0; m < 2; m++) { const q = mod(now * 0.6 + n * 0.3 + m / 2, 1); g.beginPath(); g.arc(x, y - j, 7 + q * 22, -0.9, 0.25); ink(LAMP, 0.85 * (1 - q) * t, 1.1); } }
      // 右边：谈心的朋友转身走开
      for (const [n, [x, y]] of [[268, 206], [286, 226], [262, 236]].entries()) { const X = lerp(x, x + 72, t); soul(X, y, 6, t > 0.6 ? RED : LAMP, now, { a: 0.95 }); for (let m = 1; m < 5; m++) if (m / 5 < t) { ell(lerp(x, X, m / 5), y + 8 + (m % 2) * 2, 1.7, 0.9); fill(`rgba(${PALE},0.55)`); } }
    },
    skin({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 4), out = ramp(s, 4, 6.4); wild(F); const top = 74, feet = [70, 118, 166, 234, 282, 330], tops = [152, 166, 184, 216, 234, 248];
      // 皮帐篷：皮子本来撑得开，后来贴紧一根根支架
      const P = [[feet[0] - 6, F + 2]]; for (let n = 0; n < 6; n++) { P.push([lerp(tops[n], feet[n], 0.5), 0]); }
      const side = (e, m = 12) => Array.from({ length: m + 1 }, (_, n) => { const u = n / m, x0 = 200 + e * 132, x1 = 200 + e * 50, bulge = Math.sin(Math.PI * u) * lerp(26, -12, k); return [lerp(x0, x1, u) + e * bulge, lerp(F + 2, top, u) - Math.max(0, bulge) * 0.3]; });
      path([...side(-1), [200, top - lerp(10, -4, k)], ...side(1).reverse()]); g.closePath(); fill('#5b463e'); glow(200, 170, 90, 60, GOLD, 0.35 * (1 - out)); path([...side(-1), [200, top - lerp(10, -4, k)], ...side(1).reverse()]); ink(CLAYLINE, 1, 1.8);
      for (let n = 0; n < 6; n++) { const q = 200 + (feet[n] - 200) * 0.985, w = Math.sign(n - 2.5) * -lerp(0, 9, k); g.beginPath(); g.moveTo(tops[n], top + 1); g.quadraticCurveTo(lerp(tops[n], q, 0.5) + w, 150, q, F); ink(CLAYLINE, lerp(0.12, 1, k), lerp(1, 3.6, k)); if (k > 0.2 && n < 5) for (let m = 1; m < 7; m++) { const u = m / 7, a = lerp(tops[n], feet[n], u), b = lerp(tops[n + 1], feet[n + 1], u), y = lerp(top, F, u); if (n === 2 && u > 0.55) continue; g.beginPath(); g.moveTo(a + 3, y); g.quadraticCurveTo((a + b) / 2, y - 7 * k, b - 3, y); ink('90,62,50', 0.9 * k, 1.1); } }
      for (const [n, x] of tops.entries()) seg(x, top + 3, x + (n - 2.5) * -5, top - 13, CLAYLINE, 0.9, 2.2);
      path([[196, F + 2], [200, F - 42], [205, F + 2]]); g.closePath(); fill(DARK); ink(GOLD, 0.8, 1); soul(200, lerp(F - 12, F + 20, out), lerp(3.4, 6, out), GOLD, now);
    },
    pity({ s, now }) {
      const k = ramp(s, 0.4, 2.4), q = ramp(s, 2.2, 5); K.sky(0.8); K.hills(214, L, R, 0.7); above(k, 200, 196); circle(now, { who: 1, talk: 0.7 * q });
      // 他向三个朋友伸出一条条金线，都差一点没接上
      FRIENDS.forEach((c, n) => { const x = 66 + n * 27, y = 205 + (n % 2) * 6, P = bez(196, 174, 150, 128 + n * 16, x + 5, y - 12, 26); path(part(P, q * 0.9)); ink(GOLD, 0.95, 1.8); if (q > 0.05) light(...along(P, q * 0.9), 2, GOLD, 0.9); });
    },
    pursue({ s, now }) {
      const F = 176, k = ramp(s, 0.2, 5.4), d = now * 60; wild(F, { n: 40 }); for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 260], x = L + mod(a * 1240 - d * (0.6 + b), 1240); seg(x, F + 8 + b * 64, x + 16 + b * 14, F + 8 + b * 64, PALE, 0.35, 1); }
      const y = (n) => 208 + Math.sin(now * 5 + n * 2) * 3, X = lerp(214, 300, k); above(0.75, lerp(20, 92, k), 214);
      for (let m = 1; m < 9; m++) light(X - m * 9, y(0) + m * 0.4, 6 - m * 0.55, GOLD, 0.32 - m * 0.03); soul(X, y(0), 8, GOLD, now);
      FRIENDS.forEach((c, n) => { const x = lerp(20, 178, k) - n * 34, q = y(n + 1) + (n - 1) * 17; for (let m = 1; m < 8; m++) light(x - m * 9, q, 5.5 - m * 0.55, c, 0.3 - m * 0.03); soul(x, q, 6.6, c, now); });
    },
    scroll({ s, now }) {
      const F = 200, k = ramp(s, 0.4, 6.4) * 0.92; room(F, now); box(52, 194, 296, 9, '#5a4434', CLAYLINE, 0.9, 1.2); for (const x of [70, 322]) box(x, 203, 9, 40, '#4a382e', CLAYLINE, 0.8, 1);
      hide(196, 146, 104, 82, k, now); const per = Math.floor(184 / (3.6 * 1.9)), m = Math.min(5 * per - 1, Math.floor(k * 5 * per)), px = 288 - (m % per) * 6.84, py = 117 + Math.floor(m / per) * 15.5; glow(200, 140, 150, 80, GOLD, 0.16);
      at(px, py, 0.6, () => { path([[0, 0], [2.4, -9], [2.4, -52], [-2.4, -52], [-2.4, -9]]); g.closePath(); fill('#a98a4e'); ink(GOLD, 1, 1); seg(0, 0, 0, -8, '40,26,18', 1, 1.2); for (const q of [-24, -40]) seg(-2.4, q, 2.4, q, GOLD, 0.8, 0.8); });
      jar(66, 194, 17, 0.9); soul(330, 176, 7, GOLD, now);
    },
    rock({ s, now }) {
      const F = 218, k = ramp(s, 0.4, 4.6), pb = ramp(s, 4.8, 7.4); wild(F); 
      path([[30, F + 6], [44, 150], [38, 96], [70, 52], [140, 40], [232, 20], [330, 26], [440, -8], [560, 14], [690, -20], [R, 4], [R, F + 6]]); g.closePath(); fill('#39415e'); ink(PALE, 0.95, 1.8); for (const P of [[[70, 52], [82, 74], [62, 120], [70, 176], [56, F + 4]], [[140, 40], [150, 62], [232, 58], [330, 62], [440, 40], [600, 58], [R, 40]], [[340, 62], [352, 120], [338, 184], [350, F + 4]], [[350, 120], [470, 128], [610, 112], [R, 124]], [[70, 192], [160, 200], [270, 192], [344, 200], [500, 188], [R, 200]], [[470, 128], [482, 192]], [[610, 112], [596, 190]]]) { path(P); ink(PALE, 0.4, 1); } for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 300]; const x = 70 + a * 720, y = 200 + b * 14; seg(x, y, x + 5, y + 4, PALE, 0.25, 0.7); }
      marks(308, 91, 214, 5, 19, k, '10,14,28', 1, 7.4, 3); marks(309, 92, 214, 5, 19, pb, '222,232,248', 1, 7.4, 1.7);
      const per = Math.floor(214 / (7.4 * 1.9)), of = (q) => { const m = Math.min(5 * per - 1, Math.floor(q * 5 * per)); return [308 - (m % per) * 14.06, 91 + Math.floor(m / per) * 19]; };
      if (pb <= 0.001 || true) { const [x, y] = of(k), hit = Math.abs(Math.sin(now * 6)) * (1 - ramp(s, 4.5, 4.8)); at(lerp(x, 62, pb) + hit * 3, lerp(y, 214, pb) - hit * 4, lerp(0.7, 1.45, pb), () => { path([[0, 0], [3, -10], [3, -46], [-3, -46], [-3, -10]]); g.closePath(); fill('#7f8db0'); ink(LAMP, 1, 1.2); }); if (hit > 0.05) for (let n = 0; n < 7; n++) { const q = mod(now * 2 + n / 7, 1), t = -0.4 - n * 0.4; ell(x + Math.cos(t) * q * 17, y + Math.sin(t) * q * 14 + q * q * 12, 1.2, 1.2); fill(`rgba(255,226,158,${1 - q})`); } }
      soul(30, 226, 6, GOLD, now);
    },
    dust({ s, now }) {
      const F = 196, k = ramp(s, 1, 5.4); wild(F, { n: 60 }); for (let n = 0; n < 130; n++) { const [a, b, c] = RND[n + 100]; ell(L + a * (R - L), F + 6 + b * 60, 1 + c, 0.7); fill(`rgba(${CLAYLINE},0.45)`); }
      // 尘土上站起来的一点光，不画是谁
      const y = lerp(F + 14, 138, k); glow(214, F + 14, 110 * k, 18 * k, HOLY, 0.7 * k); glow(214, lerp(F + 14, 176, k), 30, 66 * k, HOLY, 0.8 * k); glow(214, y, 100 * k, 84 * k, HOLY, 0.6 * k); light(214, y, 10 * cl(k * 2), HOLY, cl(k * 2));
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 40], u = mod(now * 0.12 + b, 1); ell(214 + (a - 0.5) * (60 + u * 90), F + 14 - u * 66, 1.1 + c, 1.1 + c); fill(`rgba(${CLAYLINE},${0.7 * k * (1 - u)})`); } heap(76, 214, 44, 18); soul(76, 206, 6, GOLD, now);
    },
    see({ s, now, p }) {
      const F = 214, k = p.peel; wild(F); above(0.25 + 0.75 * lerp(k * 0.5, 1, p.eye), 200, 212);
      // 一层层壳落到地上，里面那点光还在，抬头看见上面的光
      for (let n = 0; n < 3; n++) { const q = cl(k * 2.2 - n * 0.45), r = 40 - n * 9; if (q >= 1) continue; dim(1 - q, () => { for (const e of [-1, 1]) at(200 + e * q * 34, 176 + q * 34, e * q * 0.9, () => { g.beginPath(); g.arc(0, 0, r, e > 0 ? -Math.PI / 2 : Math.PI / 2, e > 0 ? Math.PI / 2 : Math.PI * 1.5); ink(CLAYLINE, 0.95, 4); }); }); }
      dim(k, () => { for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 70], x = 200 + (n < 5 ? -1 : 1) * (34 + a * 74); at(x, F + 9 + b * 20, c * 0.8 - 0.4, () => { g.beginPath(); g.moveTo(-12, -5); g.quadraticCurveTo(-7, 5, 3, 4); g.quadraticCurveTo(10, 3, 12, -3); g.quadraticCurveTo(4, 0, -1, -1); g.quadraticCurveTo(-7, -1, -12, -5); g.closePath(); fill('#40363c'); ink(ASH, 0.75, 0.9); }); } });
      soul(200, 178, lerp(8, 6, p.eye), GOLD, now); if (p.eye > 0.01) { beam(200, 168, 200, 44, p.eye, GOLD, 0.95, 2); for (let m = 0; m < 4; m++) { const u = mod(now * 0.2 + m / 4, 1); if (u < p.eye) light(200, lerp(168, 44, u), 2.2, GOLD, 0.95); } glow(200, 40, 120 * p.eye, 60 * p.eye, HOLY, 0.7 * p.eye); for (const [n, [x, y]] of [[60, 228], [334, 228]].entries()) soul(x, y, 5, LAMP, now, { a: 0.5 * p.eye }); }
    },
    sword({ s, now }) {
      const F = 206, k = ramp(s, 0.6, 4.2); wild(F, { clear: 0.7 }); glow(150, 120, 170, 110, RED, 0.28 * k); heap(330, 214, 46, 18); soul(330, 206, 6.5, GOLD, now, { talk: 0.6 * (1 - k) });
      FRIENDS.forEach((c, n) => { const x = 74 + n * 66, y = 212 + (n % 2) * 9; sword(x, lerp(-20, 178 + (n % 2) * 9, cl(k * 1.3 - n * 0.12)) + Math.sin(now * 1.4 + n) * 1.2, 104, { c: LAMP }); soul(x, y, 6.6, c, now); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
