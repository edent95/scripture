// 《孝经》第 1 章的画面：一间屋子里的一问一答，和孔子讲的「孝」从头到尾是什么样子。
// 谁是哪种光：孔子 = 金；曾子和经文里说的「我们」（做儿女的）= 蓝白；父母、祖先 = 橙；君王 = 紫。孝 = 金光。
// 身体是父母给的：儿女那点光外面有一层橙色的线，从父母那里来，一路都不许断。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '陪坐在旁边', set: 'room', dur: 5, p: {} },
  { at: '天下人心和顺', set: 'realm', dur: 7.5, p: {} },
  { at: '彼此都没有怨恨', set: 'level', dur: 7.5, p: {} },
  { at: '你知道那是什么吗', set: 'ask', dur: 5, p: { ask: 1 } },
  { at: '离开坐席站起来', set: 'ask', dur: 5, p: { ask: 1, up: 1 } },
  { at: '孝是德行的根本', set: 'tree', dur: 5.5, p: { root: 1 } },
  { at: '一切教化都从它生出来', set: 'tree', dur: 7, p: { root: 1, grow: 1 } },
  { at: '你坐回去', set: 'tell', dur: 5, p: { up: 0, know: 1 } },
  { at: '都是从父母那里得来的', set: 'given', dur: 7, p: {} },
  { at: '不敢让它受到损伤', set: 'thorn', dur: 7.5, p: {} },
  { at: '自己立得住', set: 'road', dur: 7, p: {} },
  { at: '好名声传到后世', set: 'name', dur: 8, p: {} },
  { at: '从侍奉父母开始', set: 'steps', dur: 5.5, p: { x: 1 } },
  { at: '为君主做事', set: 'steps', dur: 6, p: { x: 2 } },
  { at: '落在自己立身', set: 'steps', dur: 6.5, p: { x: 3 } },
  { at: '想着你的祖先', set: 'kin', dur: 7, p: { think: 1 } },
  { at: '修养自己的德行', set: 'kin', dur: 7, p: { think: 1, grow: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { ask: { ask: 0, up: 0, know: 0 }, tell: { ask: 1, up: 1, know: 0.15 }, tree: { root: 0, grow: 0 }, steps: { x: 0 }, kin: { think: 0, grow: 0 } });

const ORA = '244,164,96', KING = '190,150,240', RED = '226,104,80', LEAF = '150,206,186', LAND = '#111a33', WALL = '#1b2747';
const RND = (() => { const r = seeded(131); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
/** 平地上的百姓：[x, y, 半径, 相位]，中间留给君王的台 */
const FOLK = (() => { const r = seeded(37), out = []; for (let t = 0; t < 6000 && out.length < 90; t++) { const y = 148 + r() * 112, x = L + r() * (R - L), k = (y - 148) / 112; if (Math.abs(x - 200) < 84 && y < 182) continue; if (out.every(([a, b]) => Math.hypot(a - x, (b - y) * 1.6) > 25)) out.push([x, y, lerp(2, 3.6, k), r() * TAU]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 大树的枝：从干上一层层分出去 [x0, y0, x1, y1, 粗, 先后]，末梢是叶 */
const TREE = (() => { const r = seeded(211), limbs = [], leaves = []; const go = (x, y, a, len, w, d) => { const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len; limbs.push([x, y, x1, y1, w, d]); if (d > 2) for (let n = 0; n < 6; n++) leaves.push([lerp(x, x1, r()) + (r() - 0.5) * 16, lerp(y, y1, r()) + (r() - 0.5) * 12, r() * TAU, d + r()]); if (d < 4) for (const e of d < 2 ? [-1, 0, 1] : [-1, 1]) go(x1, y1, a + e * (d ? 0.42 : 0.72) + (r() - 0.5) * 0.2, len * (0.72 + r() * 0.1), w * 0.64, d + 1); }; go(200, 190, -Math.PI / 2, 44, 10, 0); return { limbs, leaves }; })();
/** 根：从树下往两边和深处分开 */
const ROOTS = (() => { const r = seeded(83), out = []; const go = (x, y, a, len, w, t0, d) => { const pts = [[x, y]]; let q = a; const n = Math.ceil(len / 6); for (let m = 0; m < n; m++) { q += (r() - 0.5) * 0.4; x += Math.cos(q) * 6; y = Math.max(196 + r() * 3, y + Math.sin(q) * 6); pts.push([x, y]); if (d < 3 && m > 2 && r() < 0.2) go(x, y, q + (r() < 0.5 ? -0.6 : 0.6), len * 0.5, w * 0.6, t0 + m / n / (d + 1.5), d + 1); } out.push({ pts, w, t0 }); }; for (const a of [0.12, 0.5, 0.95, 1.4, 1.78, 2.2, 2.64, 3.02]) go(200 + Math.cos(a) * 5, 192, a, 74 + r() * 40, 3.6, 0, 0); return out; })();
/** 从同一条根上，两边远处再长出来的小树 */
const SPROUTS = [[112, 0.62, 0.1], [290, 0.66, 0.16], [46, 0.5, 0.3], [356, 0.52, 0.36], [-30, 0.7, 0.45], [440, 0.62, 0.48], [-120, 0.56, 0.55], [530, 0.72, 0.56], [-220, 0.7, 0.62], [630, 0.6, 0.62], [-330, 0.6, 0.68], [740, 0.7, 0.68]];
/** 祖先：上一代 2 个，再上一代 4 个……越远越小 */
const KIN = (() => { const r = seeded(59), H = [0, 46, 90, 130, 166, 198, 228], G = [0, 108, 74, 58, 45, 37, 21]; return H.map((h, n) => Array.from({ length: 2 ** n }, (_, i) => [200 + (i - (2 ** n - 1) / 2) * G[n] * (n ? 0.94 + r() * 0.12 : 1), 226 - h - (n ? (r() - 0.5) * 12 : 0), n ? lerp(5.4, 1.6, n / 6) : 7])); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, shout, sky } = K;
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.4, `rgba(${c},${cl(a) * 0.4})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const ground = (y, x0 = L, x1 = R) => { g.fillStyle = LAND; g.fillRect(x0, y, x1 - x0, 500); seg(x0, y, x1, y, PALE, 0.7, 1.1); for (let n = 1; n < 7; n++) seg(x0, y + n * n * 2.6, x1, y + n * n * 2.6, PALE, 0.2 - n * 0.024, 0.6); };
  const dim = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const bez = (x0, y0, cx, cy, x1, y1, n = 24) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const part = (pts, k) => pts.slice(0, Math.max(2, Math.round(cl(k) * pts.length)));
  /** 儿女：蓝白的光，外面一层父母给的橙线，像绕起来的线团。k 绕了多少，gold 德行有多亮 */
  const child = (x, y, r, now, { k = 1, a = 1, gold = 0 } = {}) => {
    light(x, y, r * 1.25, LAMP, a * (1 - gold)); light(x, y, r * 1.25, GOLD, a * gold);
    const N = 7; for (let n = 0; n < N; n++) { const on = cl(k * N - n); if (on <= 0) continue; g.beginPath(); g.ellipse(x, y, r * 1.85, r * (0.3 + 0.42 * (n % 3)), n * 1.31 + now * 0.12, 0, TAU * on); ink(ORA, a * 0.9, 1); }
  };
  /** 一棵小树，底在原点 */
  const tree = (x, y, k, now, a = 1) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); dim(a, () => { seg(0, 0, 0, -26, PALE, 0.9, 2.4); const w = Math.sin(now * 0.8 + x) * 0.8; for (const [dx, dy, r] of [[-10, -28, 9], [10, -29, 9.5], [0, -39, 12.5]]) { ell(dx + w, dy, r, r * 0.92); fill('#1b3548'); ink(LEAF, 0.85, 1); g.beginPath(); g.arc(dx + w, dy, r * 0.6, 0.2, 1.9); ink(LEAF, 0.4, 0.7); } }); }); };
  /** 民居：土墙、草顶、亮着的窗 */
  const hut = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { path([[-24, 0], [-24, -26], [24, -26], [24, 0]]); g.closePath(); fill('#222d4a'); ink(PALE, 0.9, 1.2); for (let q = -21; q < 0; q += 5) seg(-23, q, 23, q, PALE, 0.16, 0.5); path([[-33, -24], [-17, -43], [17, -43], [33, -24]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 11; n++) seg(lerp(-17, 17, n / 11), -43, lerp(-32, 32, n / 11), -25, PALE, 0.34, 0.6); for (const [hx, hy, w, h] of [[-5, -17, 10, 17], [-19, -18, 8, 8], [11, -18, 8, 8]]) { g.beginPath(); g.rect(hx, hy, w, h); fill(lit > 0.02 ? `rgba(255,214,136,${0.12 + 0.8 * lit})` : '#080d1c'); ink(GOLD, 0.35 + 0.45 * lit, 0.8); } }); });
  /** 宫室：夯土台、柱子、翘起一点的大屋顶。底边中点在原点，宽 150 */
  const hall = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    for (const [w, y0, h] of [[84, 0, 9], [72, -9, 9]]) { g.beginPath(); g.rect(-w, y0 - h, w * 2, h); fill('#1a2544'); ink(PALE, 0.8, 1.1); for (let q = -w + 6; q < w; q += 9) seg(q, y0 - h + 2, q, y0 - 2, PALE, 0.2, 0.5); }
    for (let n = 0; n < 4; n++) seg(-13, -3 - n * 4.4, 13, -3 - n * 4.4, GOLD, 0.6, 0.9);
    g.beginPath(); g.rect(-60, -58, 120, 40); fill('#0c1327'); for (const q of [-58, -35, 35, 58]) { g.beginPath(); g.rect(q - 2.5, -58, 5, 40); fill('#2a3960'); ink(PALE, 0.85, 0.9); } for (const e of [-1, 1]) for (let n = 0; n < 4; n++) seg(e * 39 + e * n * 4.6, -54, e * 39 + e * n * 4.6, -20, PALE, 0.25, 0.6);
    g.beginPath(); g.moveTo(-82, -60); g.quadraticCurveTo(-54, -68, -42, -92); g.lineTo(42, -92); g.quadraticCurveTo(54, -68, 82, -60); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 20; n++) { const q = n / 20; seg(lerp(-42, 42, q), -91, lerp(-78, 78, q), -61, PALE, 0.32, 0.6); } seg(-44, -93, 44, -93, GOLD, 0.9, 2);
  }); });
  /** 席子：斜斜铺开的一块，有编纹和包边 */
  const mat = (x, y, w, c = GOLD) => { const P = [[x - w, y - 7], [x + w, y - 7], [x + w + 8, y + 7], [x - w - 8, y + 7]]; path(P); g.closePath(); fill('#2a3350'); ink(c, 0.85, 1.2); g.save(); path(P); g.closePath(); g.clip(); for (let n = -9; n < 18; n++) { seg(x - w + n * 8, y - 8, x - w + n * 8 - 14, y + 8, PALE, 0.22, 0.6); seg(x - w + n * 8 - 14, y - 8, x - w + n * 8, y + 8, PALE, 0.22, 0.6); } g.restore(); };
  /** 竹简一卷，摊开一段 */
  const slips = (x, y, w, h, a = 0.9) => { const n = Math.floor(w / 4); for (let m = 0; m < n; m++) { g.beginPath(); g.rect(x + m * 4, y - h, 3.2, h); fill('#4a4330'); ink(GOLD, a * 0.8, 0.6); } for (const q of [0.25, 0.75]) seg(x, y - h * q, x + n * 4, y - h * q, PALE, a * 0.6, 0.6); ell(x + n * 4 + 3, y - h / 2, 3.6, h / 2 + 0.5); fill('#4a4330'); ink(GOLD, a, 0.8); };

  /** 孔子的屋子。up 曾子离席站起来多少，ask 问题，know 答案亮了多少 */
  const room = ({ s, now, up = 0, ask = 0, know = 0, first = false }) => {
    const F = 218; sky(0.9); hills(F - 6, L, R, 0.8); ground(F);
    for (const [x, k] of [[-20, 1.3], [-92, 1.7], [-190, 1.4], [-290, 1.8], [-380, 1.3], [424, 1.5], [500, 1.2], [590, 1.7], [690, 1.4], [780, 1.6]]) tree(x, F + 4, k, now);
    // 屋里：后墙、窗格、柱子、梁和椽
    g.beginPath(); g.rect(22, 58, 356, F - 58); fill('#141d38'); glow(200, 150, 190, 105, ORA, 0.26);
    for (const wx of [84, 316]) { g.beginPath(); g.rect(wx - 27, 84, 54, 44); fill('#0b1226'); ink(PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(wx - 27 + n * 9, 84, wx - 27 + n * 9, 128, PALE, 0.42, 0.8); for (let n = 1; n < 4; n++) seg(wx - 27, 84 + n * 11, wx + 27, 84 + n * 11, PALE, 0.42, 0.8); }
    for (const x of [22, 146, 254, 378]) { g.beginPath(); g.rect(x - 4, 58, 8, F - 58); fill('#26345a'); ink(PALE, 0.75, 1); g.beginPath(); g.rect(x - 7, F - 5, 14, 5); fill('#2f3f6a'); ink(PALE, 0.7, 0.9); }
    g.beginPath(); g.rect(10, 48, 380, 11); fill('#26345a'); ink(GOLD, 0.75, 1.1); for (let n = 0; n < 24; n++) seg(18 + n * 15.8, 50, 18 + n * 15.8, 57, GOLD, 0.35, 0.8);
    g.beginPath(); g.moveTo(-26, 50); g.quadraticCurveTo(26, 36, 62, 2); g.lineTo(338, 2); g.quadraticCurveTo(374, 36, 426, 50); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 36; n++) seg(lerp(62, 338, n / 36), 3, lerp(-20, 420, n / 36), 49, PALE, 0.26, 0.6);
    // 地面的木板
    path([[14, F], [386, F], [420, 254], [-20, 254]]); g.closePath(); fill('#18223f'); ink(PALE, 0.6, 1); for (let n = 1; n < 12; n++) seg(lerp(14, 386, n / 12), F, lerp(-20, 420, n / 12), 254, PALE, 0.2, 0.6);
    // 灯
    seg(360, F + 4, 360, F - 40, GOLD, 0.95, 2); ell(360, F + 5, 11, 3.4); fill('#3a3524'); ink(GOLD, 0.9, 1); ell(360, F - 41, 10, 3); fill('#3a3524'); ink(GOLD, 0.95, 1); light(360, F - 48 + Math.sin(now * 7) * 0.4, 2.6, ORA, 0.95);
    mat(276, 236, 38); mat(116, 236, 34, PALE);
    // 孔子面前的矮几和竹简
    g.beginPath(); g.rect(296, 210, 50, 4); fill('#3a3524'); ink(GOLD, 0.95, 1); for (const x of [300, 342]) seg(x, 214, x, 230, GOLD, 0.9, 2); slips(302, 209, 30, 9);
    glow(272, 200, 74, 60, GOLD, 0.35); light(272, 208, 8, GOLD, 1);
    const zx = lerp(116, 74, up), zy = lerp(211, 180, up) + (first ? lerp(-26, 0, ramp(s, 0.2, 2.4)) : 0) - Math.sin(Math.PI * cl(up)) * 8;
    if (up > 0.02) { for (let n = 0; n < 8; n++) { const q = n / 8; if (q < up) { ell(lerp(116, 74, q), lerp(211, 180, q) - Math.sin(Math.PI * q) * 8, 1.3, 1.3); fill(`rgba(${LAMP},0.6)`); } } g.beginPath(); g.ellipse(116, 235, 20, 5, 0, 0, TAU); ink(LAMP, 0.6 * up, 1); }
    light(zx, zy, 6, LAMP, 1);
    if (up > 0.5) seg(zx, zy + 12, zx, 232, LAMP, 0.35 * up, 1); // 站着：离地高了
    // 问的那件事：两个人中间一个空着的圈；知道了，里面才有光
    if (ask > 0.01) {
      const X = 194, Y = 142; const talk = (1 - up) * ask * (1 - know); for (let n = 0; n < 4; n++) { const t = (now * 0.35 + n / 4) % 1; g.beginPath(); g.arc(272, 208, 14 + t * 130, Math.PI * 0.94, Math.PI * 1.22); ink(GOLD, 0.85 * (1 - t) * talk, 1.4); }
      glow(X, Y, 46, 46, GOLD, 0.16 * ask); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.1; g.beginPath(); g.arc(X, Y, 25, t, t + 0.24); ink(GOLD, ask, 1.8); }
      if (know > 0.01) { glow(X, Y, 80 * know, 80 * know, GOLD, 0.75 * know); light(X, Y, 11 * know, GOLD, know); ring(X, Y, 25, GOLD, know, 1.8); }
    }
  };

  /** 逃不开的荆棘：一条弯弯的长枝，两边是刺 */
  const bramble = (x0, y0, cx, cy, x1, y1, now) => { const w = Math.sin(now * 0.8 + x0) * 2, P = bez(x0, y0, cx + w, cy, x1 + w, y1, 34); path(P); ink('150,120,150', 0.95, 2.2); for (let n = 3; n < P.length - 1; n += 2) { const [a, b] = P[n], [c, d] = P[n + 1], t = Math.atan2(d - b, c - a) + (n % 4 === 1 ? 1.15 : -1.15); seg(a, b, a + Math.cos(t) * 8, b + Math.sin(t) * 8, RED, 0.95, 1.4); } };

  return {
    room: ({ s, now }) => room({ s, now, first: true }),
    ask: ({ s, now, p }) => room({ s, now, up: p.up, ask: p.ask }),
    tell: ({ s, now, p }) => room({ s, now, up: p.up, ask: 1, know: p.know }),

    realm({ s, now }) {
      sky(0.9); hills(126, L, R, 1); g.fillStyle = LAND; g.fillRect(L, 126, R - L, 600); seg(L, 126, R, 126, PALE, 0.6, 1);
      for (let n = 1; n < 9; n++) seg(L, 126 + n * n * 2.4, R, 126 + n * n * 2.4, PALE, 0.13, 0.6); for (let n = -16; n <= 16; n++) seg(200 + n * 26, 126, 200 + n * 128, 300, PALE, 0.09, 0.6);
      const W = 760 * ramp(s, 1.9, 6.6) ** 1.25, reach = (x, y) => cl((W - Math.hypot(x - 200, (y - 150) * 2.1)) / 50);
      if (W > 2) for (let n = 0; n < 5; n++) { const r = W - n * 34; if (r > 8) { ell(200, 158, r, r / 2.1); ink(GOLD, 0.75 - n * 0.14, n ? 0.9 : 1.8); } }
      glow(200, 150, 60 + W, 40 + W / 2, GOLD, 0.3 * ramp(s, 1.6, 3));
      FOLK.forEach(([x, y, r, t], n) => { if (n % 3 === 0) hut(x + 13, y - 5, r * 0.17, reach(x, y), 0.95); });
      // 先是各乱各的，一碰就起火星；光过去，心就平顺下来
      FOLK.forEach(([x, y, r, t]) => {
        const k = reach(x, y), m = 1 - k, a = x + m * Math.sin(now * 5.2 + t) * 5, b = y + m * Math.cos(now * 6.1 + t * 2) * 3.4;
        if (m > 0.02) { g.beginPath(); for (let q = 0; q <= 12; q++) { const u = (q / 12) * TAU, z = r * (q % 2 ? 1.7 : 3.4); q ? g.lineTo(a + Math.cos(u + now) * z, b + Math.sin(u + now) * z * 0.8) : g.moveTo(a + Math.cos(u + now) * z, b + Math.sin(u + now) * z * 0.8); } ink(RED, 0.9 * m, 1.1); }
        light(a, b, r, RED, 0.75 * m); light(a, b, r, LAMP, k); if (k > 0.1) ring(a, b, r * 2.3, GOLD, 0.65 * k, 0.9);
      });
      hall(200, 172, 0.72); glow(200, 142, 50, 40, KING, 0.5); light(200, 143, 6.5, KING, 1); ring(200, 143, 12 + Math.sin(now * 1.7), GOLD, 0.9 * ramp(s, 0.8, 1.8), 1.2);
    },

    level({ s, now }) {
      const calm = ramp(s, 2.4, 5), U = 132, D = 214; sky(0.9); hills(U - 4, L, R, 0.7);
      // 上面一层：高台；下面一层：平地
      g.fillStyle = '#16213f'; g.fillRect(L, U, R - L, D - U); seg(L, U, R, U, PALE, 0.95, 1.5); for (let y = U + 8, m = 0; y < D; y += 8, m++) { seg(L, y, R, y, PALE, 0.22, 0.6); for (let x = L + (m % 2) * 13; x < R; x += 26) seg(x, y, x, y + 8, PALE, 0.14, 0.6); }
      ground(D); hall(72, U, 0.5); hall(328, U, 0.5); for (const x of [-60, -190, -320, 470, 600, 730]) hall(x, U, 0.5); for (const [x, k] of [[36, 0.8], [368, 0.8], [-50, 0.9], [-150, 0.75], [-250, 0.95], [-350, 0.8], [450, 0.9], [550, 0.8], [650, 0.95], [760, 0.8]]) hut(x, D + 6, k, 0.3 + 0.7 * calm);
      // 台阶
      path([[182, U], [218, U], [244, D + 4], [156, D + 4]]); g.closePath(); fill('#1f2b4c'); ink(PALE, 0.8, 1.2); for (let n = 1; n < 11; n++) { const q = n / 11; seg(lerp(182, 156, q), lerp(U, D + 4, q), lerp(218, 244, q), lerp(U, D + 4, q), GOLD, 0.2 + 0.7 * calm, 1.1); } glow(200, 176, 62, 62, GOLD, 0.45 * calm);
      // 怨恨：上下之间一道烧着的红线，两边都往后躲
      const hot = 1 - calm; if (hot > 0.02) for (let m = 0; m < 3; m++) { const pts = []; for (let x = L; x <= R; x += 9) pts.push([x, 174 + (RND[(Math.round((x - L) / 9) * 3 + m * 40) % 400][0] - 0.5) * 34 + Math.sin(now * 5 + x * 0.3 + m) * 4]); path(pts); ink(RED, hot * (0.95 - m * 0.25), 2 - m * 0.4); } glow(200, 174, 620, 46, RED, 0.35 * hot);
      const top = [[112, 0], [150, 0], [252, 0], [290, 0], [20, 0], [382, 0]], low = [[88, 6], [124, 14], [276, 8], [312, 16], [6, 12], [392, 12], [100, 32], [298, 34]];
      top.forEach(([x], n) => light(x + (x < 200 ? -1 : 1) * 8 * hot + Math.sin(now * 9 + n) * hot * 1.6, U - 9 - 4 * hot, 4.6, KING, 1)); low.forEach(([x, dy], n) => light(x + (x < 200 ? -1 : 1) * 8 * hot + Math.sin(now * 8 + n * 2) * hot * 1.6, D + 10 + dy + 4 * hot, 4, LAMP, 1));
      for (let n = 0; n < 20; n++) { const x = n < 10 ? -10 - n * 41 : 420 + (n - 10) * 41; light(x, U - 9, 3.8, KING, 0.9); light(x + 14, D + 18 + (n % 3) * 8, 3.6, LAMP, 0.9); }
      // 没有怨恨了：上去的上去，下来的下来
      if (calm > 0.05) for (let n = 0; n < 6; n++) { const t = (now * 0.09 + n / 6) % 1, up = n % 2, q = up ? 1 - t : t, x = lerp(200, 200, q) + (up ? -1 : 1) * lerp(8, 20, q); light(x, lerp(U - 8, D + 2, q), 4, up ? LAMP : KING, calm * cl(Math.sin(Math.PI * t) * 4)); }
    },

    tree({ s, now, p }) {
      const G = 190; sky(1); moon(338, 40, 0.9 * (1 - 0.4 * p.grow)); hills(G, L, R, 0.9);
      { const q = g.createLinearGradient(0, G, 0, 300); q.addColorStop(0, '#2a2433'); q.addColorStop(1, '#14121f'); g.fillStyle = q; g.fillRect(L, G, R - L, 600); } seg(L, G, R, G, PALE, 0.9, 1.4);
      for (let n = 0; n < 150; n++) { const [a, b, c, d] = RND[n]; ell(L + a * (R - L), G + 8 + b * 100, 1 + c * 3, 0.8 + d * 1.6); ink('190,160,140', 0.24, 0.7); }
      glow(200, G + 22, 190 * p.root, 84 * p.root, GOLD, 0.55 * p.root);
      // 根先长；后来沿着地下一直通到两边
      if (p.grow > 0.01) for (const e of [-1, 1]) for (let m = 0; m < 3; m++) { const pts = []; for (let d = 30; d <= 30 + 600 * p.grow; d += 8) pts.push([200 + e * d, G + 16 + m * 13 + Math.sin(d * 0.045 + m * 2 + e) * 5]); if (pts.length > 1) { path(pts); ink(GOLD, 0.85 - m * 0.2, 2.2 - m * 0.5); } }
      for (const { pts, w, t0 } of ROOTS) { const k = cl((p.root * 1.6 - t0) / 0.9); if (k > 0.03) { path(part(pts, k)); ink(GOLD, 0.95, w); const [x, y] = part(pts, k).at(-1); if (k < 0.99) light(x, y, 1.6, GOLD, 1); } }
      for (let n = 0; n < 14; n++) { const o = ROOTS[(n * 5) % ROOTS.length].pts, t = 1 - ((now * 0.22 + n * 0.37) % 1), q = o[Math.floor(t * (o.length - 1))]; light(q[0], q[1], 1.6, GOLD, 0.95 * p.root * cl(4 * Math.sin(Math.PI * t))); }
      // 地上：起先只是一棵小苗
      const k = p.grow; dim(1 - k * 4, () => { g.beginPath(); g.moveTo(200, G); g.quadraticCurveTo(198, G - 12, 201, G - 24); ink(LEAF, 1, 2.2); for (const e of [-1, 1]) { ell(201 + e * 7, G - 26, 8, 3.6, e * -0.5); fill('#2c5a58'); ink(LEAF, 1, 1.1); } });
      if (k > 0.02) {
        TREE.limbs.forEach(([x0, y0, x1, y1, w, d]) => { const q = ease(k * 8 - d * 0.85); if (q > 0) { seg(x0, y0, lerp(x0, x1, q), lerp(y0, y1, q), '196,178,150', 0.98, w * lerp(0.5, 1, k)); if (d < 3) seg(x0 - w * 0.2, y0, lerp(x0, x1, q) - w * 0.2, lerp(y0, y1, q), GOLD, 0.6, 0.9); } });
        TREE.leaves.forEach(([x, y, t, d]) => { const q = ease(k * 8 - d * 1.05 - 0.6); if (q > 0.02) { ell(x + Math.sin(now + t) * 0.8, y, 5 * q, 2.8 * q, t); fill('#24504f'); ink(LEAF, 0.9 * q, 0.8); } });
        for (let n = 0; n < 26; n++) { const [x, y, , d] = TREE.leaves[Math.floor(RND[n][0] * TREE.leaves.length)], q = ease(k * 8 - d * 1.05 - 1.2); light(x, y, 2.3 * q, GOLD, q); }
        for (const [x, z, t0] of SPROUTS) tree(x, G + 1, z * 1.25 * ease((k - t0) * 3.4), now);
      }
    },

    given({ s, now }) {
      const F = 232; sky(0.9); hills(F - 12, L, R, 0.8); ground(F); for (const [x, k] of [[-40, 1.5], [-140, 1.9], [-250, 1.5], [-360, 1.8], [440, 1.6], [540, 1.9], [650, 1.4], [760, 1.8]]) tree(x, F + 4, k, now);
      // 一间屋里：榻上慢慢有了一个孩子
      g.beginPath(); g.rect(34, 60, 332, F - 60); fill('#151d37'); path([[2, 62], [70, 14], [330, 14], [398, 62]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 32; n++) seg(lerp(70, 330, n / 32), 15, lerp(8, 392, n / 32), 61, PALE, 0.26, 0.6); for (const x of [34, 366]) { g.beginPath(); g.rect(x - 4, 62, 8, F - 62); fill('#26345a'); ink(PALE, 0.8, 1); } seg(34, 68, 366, 68, GOLD, 0.6, 1.2);
      g.beginPath(); g.rect(126, F - 36, 148, 12); fill('#3a3524'); ink(GOLD, 0.95, 1.2); for (const x of [132, 268]) seg(x, F - 24, x, F, GOLD, 0.9, 3); g.beginPath(); g.moveTo(132, F - 36); g.quadraticCurveTo(200, F - 54, 268, F - 36); g.closePath(); fill('#2a3a62'); ink(PALE, 0.9, 1.1); for (let n = 0; n < 7; n++) { g.beginPath(); g.moveTo(146 + n * 18, F - 38); g.quadraticCurveTo(150 + n * 17, F - 46, 156 + n * 15, F - 47); ink(PALE, 0.3, 0.7); }
      const k = ramp(s, 0.8, 5.6), X = 200, Y = 160; glow(X, Y, 150, 110, ORA, 0.16 + 0.24 * k);
      // 父亲和母亲各抽出线来，一圈一圈绕成孩子的身体
      for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const P = bez(X + e * 104, 108, X + e * (66 - Math.abs(n - 3) * 5), 60 + n * 24, X + e * 20 * Math.cos((n - 3) * 0.42), Y + 20 * Math.sin((n - 3) * 0.42), 30), q = cl(k * 2 - n * 0.09); if (q > 0.02) { path(part(P, q)); ink(ORA, 0.85 - 0.25 * ramp(s, 5.6, 7), 1.1); const [a, b] = P[Math.floor(((now * 0.4 + n * 0.29) % 1) * q * (P.length - 1))]; ell(a, b, 1.7, 1.7); fill('rgba(255,214,160,0.95)'); } }
      light(X, Y, 14 * ramp(k, 0.1, 1), LAMP, 0.85 * ramp(k, 0.05, 0.6));
      for (let n = 0; n < 12; n++) { const q = cl(k * 14 - n - 1.5); if (q > 0) { g.beginPath(); g.ellipse(X, Y, 23, 23 * (0.12 + 0.28 * (n % 3)), n * 0.92 + now * 0.1, 0, TAU * q); ink(ORA, 0.95, 1.2); } }
      for (const e of [-1, 1]) { glow(X + e * 104, 108, 56, 56, ORA, 0.4); light(X + e * 104, 108, e < 0 ? 9.5 : 8.4, ORA, 1); }
    },

    thorn({ s, now }) {
      const F = (x) => 232 + Math.sin(x * 0.02) * 6; sky(0.8); moon(56, 44, 0.8); hills(222, L, R, 0.6); { const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, F(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); for (let n = 0; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * n * 3])); ink(PALE, n ? 0.18 : 0.75, n ? 0.6 : 1.2); } }
      for (const [x, h] of [[104, 92], [250, 112], [-46, 100], [-180, 84], [-310, 108], [396, 90], [520, 108], [650, 88], [770, 104]]) for (const [e, k, w] of [[-1, 1, 44], [1, 0.94, 46], [-1, 0.62, 58], [1, 0.58, 62], [1, 1.04, 16]]) bramble(x + e * 5, 240, x + e * 4, 236 - h * 1.5 * k, x + e * w, 232 - h * 0.62 * k, now);
      for (const [x, r] of [[30, 12], [182, 9], [332, 14], [-90, 16], [470, 13], [600, 18]]) { g.beginPath(); g.moveTo(x - r, F(x)); g.lineTo(x - r * 0.6, F(x) - r); g.lineTo(x + r * 0.3, F(x) - r * 1.2); g.lineTo(x + r, F(x)); g.closePath(); fill('#25335a'); ink(PALE, 0.85, 1.1); }
      // 快碰到刺了，马上缩回来，慢慢绕过去；身上那层线一根也没断
      const W = [[-20, 190], [32, 184], [44, 104], [104, 84], [166, 118], [180, 180], [196, 110], [250, 72], [312, 120], [330, 190]], sp = (t) => { const m = cl(t) * (W.length - 1), i = Math.min(W.length - 2, Math.floor(m)), f = m - i, a = W[Math.max(0, i - 1)], b = W[i], c = W[i + 1], d = W[Math.min(W.length - 1, i + 2)]; return [0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * f + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * f * f + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * f ** 3)); };
      const t = s < 2.4 ? 0.125 * ease(s / 2) : s < 3.1 ? 0.125 - 0.03 * ramp(s, 2.4, 2.8) : lerp(0.095, 0.56, ramp(s, 3.1, 7)), tr = []; for (let q = 0; q <= t; q += 0.012) tr.push(sp(q));
      for (let n = 0; n < tr.length; n += 2) { ell(...tr[n], 1.5, 1.5); fill(`rgba(${GOLD},0.85)`); }
      const [x, y] = sp(t), near = ramp(s, 1.6, 2.3) * (1 - ramp(s, 3, 3.8)); glow(x, y, 60, 60, ORA, 0.4); if (near > 0.02) for (let n = 0; n < 7; n++) { const a = -0.9 + n * 0.3; seg(x + Math.cos(a) * 24, y + Math.sin(a) * 24, x + Math.cos(a) * 31, y + Math.sin(a) * 31, RED, near, 1.6); }
      child(x, y, 7.5 - near * 1.5, now);
    },

    road({ s, now }) {
      const H = 118; sky(1); hills(H, L, R, 1); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.7, 1); for (let n = 1; n < 9; n++) seg(L, H + n * n * 2.5, R, H + n * n * 2.5, PALE, 0.12, 0.6);
      const w = (y) => 3 + (y - H) * 0.3, k = ramp(s, 0.4, 6), Y = lerp(268, 176, k);
      // 两边的岔路：弯弯曲曲，走着走着就没进黑里
      for (const [e, y0, len] of [[-1, 250, 1], [1, 214, 0.9], [-1, 184, 0.7], [1, 162, 0.5]]) { const z = (y0 - H) / 130, P = [[200 + e * w(y0) * 0.9, y0]]; for (let q = 1; q <= 26; q++) { const u = q / 26; P.push([200 + e * (w(y0) + u * 175 * len), y0 - Math.sin(u * 7) * 9 * z - u * 10 * z + u * u * 26 * z]); } const W = (q) => lerp(11, 2.5, q / 26) * z, up = P.map(([x, y], q) => [x, y - W(q)]), dn = P.map(([x, y], q) => [x, y + W(q)]), q = g.createLinearGradient(P[0][0], 0, P[26][0], 0); q.addColorStop(0, 'rgba(58,60,92,0.95)'); q.addColorStop(0.45, 'rgba(46,48,76,0.7)'); q.addColorStop(1, 'rgba(30,32,52,0)'); path([...up, ...dn.reverse()]); g.closePath(); g.fillStyle = q; g.fill(); dn.reverse(); for (const e2 of [up, dn]) for (let m = 1; m < 24; m += m < 10 ? 1 : 2) seg(...e2[m - 1], ...e2[m], PALE, 0.6 * (1 - m / 25), 1); }
      path([[200 - w(H), H], [200 + w(H), H], [200 + w(300), 300], [200 - w(300), 300]]); g.closePath(); fill('#2a3556'); path([[200 - w(H), H], [200 - w(300), 300]]); ink(PALE, 0.95, 1.4); path([[200 + w(H), H], [200 + w(300), 300]]); ink(PALE, 0.95, 1.4);
      for (let n = 0; n < 15; n++) { const y = H + 3 + n * n * 0.93; seg(200 - w(y), y, 200 + w(y), y, PALE, 0.3, 0.8); }
      // 走过的地方亮起来
      path([[200 - w(Y) * 0.55, Y + 8], [200 + w(Y) * 0.55, Y + 8], [200 + w(300) * 0.55, 300], [200 - w(300) * 0.55, 300]]); g.closePath(); { const q = g.createLinearGradient(0, Y, 0, 300); q.addColorStop(0, `rgba(${GOLD},0.75)`); q.addColorStop(1, `rgba(${GOLD},0.2)`); g.fillStyle = q; g.fill(); }
      for (const [x, y, z] of [[96, 146, 0.8], [306, 140, 0.7], [44, 196, 1.3], [352, 188, 1.2], [-60, 160, 1], [-170, 190, 1.5], [-300, 170, 1.3], [470, 158, 1], [580, 196, 1.5], [710, 172, 1.3]]) tree(x, y, z, now);
      // 站得住：不左不右，端端正正
      const r = lerp(10, 8.5, k); glow(200, Y - 16, 80, 80, GOLD, 0.35 + 0.35 * k); ell(200, Y + 2, r * 2.2, r * 0.62); fill(`rgba(${GOLD},0.35)`); ink(GOLD, 1, 1.6); child(200, Y - 16, r, now, { gold: k * 0.9 });
    },

    name({ s, now }) {
      const G = 216, k = ramp(s, 1, 5.4), W = 760 * k ** 1.3, back = ramp(s, 5.2, 7.2); sky(1); hills(G - 4, L, R, 0.9); ground(G);
      // 右边是一代一代的后人；声名像一圈圈水波，走到哪里哪里亮
      const X = 190, Y = 200; for (let n = 0; n < 7; n++) { const r = W - n * 26; if (r > 12) { g.beginPath(); g.arc(X, Y, r, -1.15, 0.36); ink(GOLD, 0.85 - n * 0.11, n ? 1 : 1.9); } }
      const HOMES = []; for (let n = 0, x = 254; x < R; n++) { HOMES.push([x, G + 4, lerp(0.86, 0.62, Math.min(1, n / 5)), n]); x += lerp(56, 46, Math.min(1, n / 5)); }
      for (const [x, y, z, n] of HOMES) { const on = cl((W - (x - X)) / 34); hut(x, y, z, on, 0.55 + 0.45 * on); tree(x + 27, y + 1, 0.4 + (n % 3) * 0.12, now, 0.6 + 0.4 * on); glow(x, y - 14, 34, 30, GOLD, 0.5 * on); for (let m = 0; m < 2; m++) light(x - 10 + m * 17, y + 18 + ((n + m) % 2) * 9, 3.4, LAMP, 0.35 + 0.65 * on); }
      // 左边：父母，跟着亮了
      for (const [x, z] of [[-50, 1.4], [-140, 1.7], [-240, 1.4], [-350, 1.7]]) tree(x, G + 3, z, now); hut(28, G + 2, 1.5, 0.35 + 0.65 * back);
      if (back > 0.01) { glow(84, 200, 130 * back, 100 * back, GOLD, 0.65 * back); for (let n = 0; n < 5; n++) { const r = lerp(8, 92, back) - n * 15; if (r > 6) { g.beginPath(); g.arc(X, Y, r, Math.PI - 0.5, Math.PI + 0.5); ink(GOLD, 0.8 - n * 0.15, 1.3); } } }
      for (const [x, r] of [[82, 6.8], [108, 6]]) { light(x, 214, r * lerp(0.75, 1.4, back), ORA, lerp(0.55, 1, back)); for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU + now * 0.1; if (back > 0.02) seg(x + Math.cos(a) * 12, 214 + Math.sin(a) * 12, x + Math.cos(a) * (15 + (n % 2) * 3), 214 + Math.sin(a) * (15 + (n % 2) * 3), GOLD, back, 1); } }
      glow(X, Y, 70, 70, GOLD, 0.6); ell(X, Y + 21, 22, 6); fill(`rgba(${GOLD},0.35)`); ink(GOLD, 1, 1.6); child(X, Y, 9, now, { gold: 0.9 });
    },

    steps({ s, now, p }) {
      const v = cl(p.x, 0, 3), t = v - 1, cx = v <= 1 ? 76 : v <= 2 ? lerp(76, 330, ease(t)) : lerp(330, 304, ease(v - 2)), z = v <= 1 ? 1.36 : v <= 2 ? lerp(1.36, 1.24, t) : lerp(1.24, 0.7, ease(v - 2)), G = 220;
      sky(0.95); at(200, lerp(230, 222, cl(v - 2)), 0, () => {
        g.scale(z, z); g.translate(-cx, -G); hills(G, cx - 1080, cx + 1080, 0.8); ground(G, cx - 1200, cx + 1200);
        for (const [x, k] of [[-120, 1.6], [-200, 1.2], [-300, 1.8], [-420, 1.5], [-560, 1.7], [-690, 1.4], [186, 1.3], [216, 1], [436, 0.8], [600, 1.3], [660, 1.1], [760, 1.5], [860, 1.2], [960, 1.7], [1080, 1.4], [1210, 1.6]]) tree(x, G + 3, k, now);
        // 一：家里，端饭给父母
        g.beginPath(); g.rect(-24, G - 82, 200, 82); fill('#151d37'); path([[-46, G - 80], [2, G - 124], [150, G - 124], [198, G - 80]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 22; n++) seg(lerp(2, 150, n / 22), G - 123, lerp(-42, 194, n / 22), G - 81, PALE, 0.28, 0.6); for (const x of [-24, 176]) { g.beginPath(); g.rect(x - 3, G - 80, 6, 80); fill('#26345a'); ink(PALE, 0.85, 1); } glow(76, G - 34, 110, 52, ORA, 0.32);
        jar(-10, G, 26); jar(8, G, 20); mat(116, G + 7, 40); g.beginPath(); g.rect(88, G - 14, 36, 4); fill('#3a3524'); ink(GOLD, 0.95, 1); for (const x of [92, 120]) seg(x, G - 10, x, G + 2, GOLD, 0.9, 1.8);
        const bowl = (x, y, a = 1) => { g.beginPath(); g.moveTo(x - 7, y - 6); g.quadraticCurveTo(x - 5, y, x, y); g.quadraticCurveTo(x + 5, y, x + 7, y - 6); g.closePath(); fill('#5b4334'); ink(ORA, a, 1.1); for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q < 10; q++) g.lineTo(x + e * 2.5 + Math.sin(q * 0.8 + now * 2 + e) * 1.6, y - 8 - q * 1.5); ink(LAMP, 0.65 * a, 0.8); } };
        light(136, G - 18, 6.6, ORA, 1); light(155, G - 17, 5.8, ORA, 1);
        const serve = ramp(v, 0, 0.8); if (serve > 0.98) bowl(98, G - 14); bowl(113, G - 14);
        // 二：出去，站在君主的堂前
        hall(330, G + 2, 1.05); glow(330, G - 40, 52, 40, KING, 0.5); light(330, G - 34, 6.6, KING, 1); if (v > 1.7) dim((v - 1.7) * 3.4, () => slips(294, G - 20, 14, 8));
        // 三：自己站住的地方：脚下是稳的，光比前两步都大
        const st = ramp(v, 2.25, 2.85); path([[462, G + 4], [470, G - 10], [542, G - 10], [550, G + 4]]); g.closePath(); fill('#2a3a62'); ink(PALE, 0.95, 1.5); seg(478, G - 6, 534, G - 6, PALE, 0.4, 0.8);
        // 走过的路
        const mx = v <= 1 ? lerp(24, 92, serve) : v <= 2 ? lerp(92, 296, ease(t)) : lerp(296, 506, ramp(v, 2, 2.75)), my = v <= 1 ? G - 24 : v <= 2 ? lerp(G - 24, G - 30, t) : lerp(G - 30, G - 38, ramp(v, 2.5, 2.75)), done = v > 1 ? mx : 0;
        if (done) { seg(92, G + 14, done, G + 14, GOLD, 0.95, 2 / Math.sqrt(z)); for (const x of [92, 296]) if (x <= done) { ell(x, G + 14, 4.5, 3); fill(`rgba(${GOLD},1)`); } }
        if (st > 0.01) { glow(506, G - 32, 130 * st, 130 * st, GOLD, 0.75 * st); for (let n = 0; n < 3; n++) ring(506, G - 38, 32 + n * 13 + Math.sin(now * 1.3 + n) * 1.5, GOLD, st * (0.75 - n * 0.22), 1.4); ell(506, G - 10, 30, 7); ink(GOLD, st, 2.4); }
        child(mx, my, lerp(5.6, 13, st), now, { gold: st * 0.9 }); if (serve < 0.98) bowl(mx + 17, my + 10);
      });
    },

    kin({ s, now, p }) {
      const G = 244; sky(1); hills(G, L, R, 0.8); ground(G); for (const [x, k] of [[40, 1.1], [-30, 1.5], [-130, 1.2], [-240, 1.6], [-350, 1.3], [366, 1.2], [440, 1.6], [540, 1.2], [650, 1.5], [760, 1.3]]) tree(x, G + 4, k, now);
      const T = p.think * 6.8, on = (n) => ramp(T, n - 0.7, n + 0.3); glow(200, 90, 330, 150, ORA, 0.2 * p.think);
      for (let n = 6; n > 0; n--) KIN[n].forEach(([x, y, r], i) => { const a = on(n); if (a <= 0.01) return; const [qx, qy] = KIN[n - 1][i >> 1], P = bez(qx, qy, qx + (x - qx) * 0.2, lerp(qy, y, 0.7), x, y, 14); path(part(P, a)); ink(ORA, lerp(0.75, 0.25, n / 6), lerp(1.5, 0.6, n / 6));
        // 先人的德行顺着一代代传下来
        if (p.grow > 0.02 && n < 6) { const q = 1 - ((now * 0.3 + n * 0.17 + i * 0.09) % 1), [bx, by] = P[Math.round(q * 14)]; light(bx, by, lerp(2.4, 1.3, n / 6), GOLD, p.grow * cl(4 * Math.sin(Math.PI * q))); }
        light(x, y, r, ORA, a * lerp(1, 0.6, n / 6)); });
      const [x, y] = KIN[0][0]; glow(x, y, 70 + 130 * p.grow, 60 + 50 * p.grow, GOLD, 0.75 * p.grow); if (p.grow > 0.02) { for (let n = 0; n < 3; n++) { ell(x, G + 8, (22 + n * 24) * p.grow, (5 + n * 4) * p.grow); ink(GOLD, 0.9 - n * 0.25, 1.3); } for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.08; seg(x + Math.cos(t) * 23, y + Math.sin(t) * 23, x + Math.cos(t) * (29 + (n % 2) * 6), y + Math.sin(t) * (29 + (n % 2) * 6), GOLD, 0.9 * p.grow, 1.2); } }
      child(x, y, lerp(6, 9.5, p.grow), now, { gold: p.grow });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
