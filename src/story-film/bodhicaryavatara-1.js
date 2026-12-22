// 《入菩萨行论》第 1 品（菩提心的好处）的画面。没有情节：只画颂里自己举的东西（闪电、牢狱、点金药水、商队、芭蕉、勇士、劫火、上路的人、头痛、种子、一顿饭）。
// 光的说法（全书一致）：菩提心和发了菩提心的人 = 金；寂天自己 = 小一点的金光；众生 = 蓝白；恶、痛苦、折磨 = 红；
// 还没发心的普通好人（父母、施饭的人）= 橙；佛和天神不画样子，只是高处没有轮廓的白光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

const RED = '226,104,80', ORA = '244,164,96', WHITE = '255,244,214', LEAF = '142,200,170', FOOD = '226,206,150', LAND = '#111a33', WALL = '#17233f';
export const BEATS = [
  { at: '他恭敬地礼拜善逝', set: 'bow', dur: 6, p: {} },
  { at: '熏染自己的心', set: 'write', dur: 7, p: {} },
  { at: '这样的好机会极难得到', set: 'night', dur: 6, p: { cloud: 0.45 } },
  { at: '闪电一瞬间照出光亮', set: 'night', dur: 6, p: { cloud: 1, flash: 1 } },
  { at: '善总是很弱', set: 'weak', dur: 7.5, p: {} },
  { at: '无数的人群就这样被它托起', set: 'flood', dur: 7, p: {} },
  { at: '被关在轮回牢狱里', set: 'prison', dur: 6.5, p: {} },
  { at: '点化的力量极强', set: 'elixir', dur: 6.5, p: {} },
  { at: '漂泊做客', set: 'caravan', dur: 7, p: {} },
  { at: '都像芭蕉树', set: 'trees', dur: 6, p: { k: 1 } },
  { at: '菩提心这棵树', set: 'trees', dur: 6.5, p: { k: 1, gold: 1 } },
  { at: '依靠一位勇士', set: 'hero', dur: 6.5, p: {} },
  { at: '劫末的大火', set: 'fire', dur: 7.5, p: {} },
  { at: '简单说有两种', set: 'road', dur: 6.5, p: { go: 1 } },
  { at: '福德源源不断', set: 'road', dur: 6.5, p: { go: 1, fruit: 1 } },
  { at: '哪怕他睡着了', set: 'stream', dur: 7.5, p: {} },
  { at: '我要治好众生的头痛', set: 'ache', dur: 6, p: { wish: 1 } },
  { at: '每一个众生无量的痛苦', set: 'ache', dur: 6.5, p: { wish: 1, all: 1 } },
  { at: '哪一位母亲、哪一位父亲有过', set: 'kin', dur: 6.5, p: { home: 1 } },
  { at: '众生里特别的珍宝', set: 'kin', dur: 6.5, p: { home: 1, jewel: 1 } },
  { at: '全世界欢乐的种子', set: 'seed', dur: 7, p: {} },
  { at: '就胜过供养佛', set: 'offer', dur: 7, p: {} },
  { at: '朝着痛苦奔去', set: 'run', dur: 7, p: {} },
  { at: '像乞丐一样', set: 'friend', dur: 7.5, p: {} },
  { at: '没有人请求就主动对人好', set: 'unasked', dur: 7, p: {} },
  { at: '只够人撑半天', set: 'meal', dur: 8, p: {} },
  { at: '他就给个不停', set: 'endless', dur: 6.5, p: {} },
  { at: '起了恶念', set: 'ill', dur: 6.5, p: { ill: 1 } },
  { at: '生出清净的信心', set: 'ill', dur: 6.5, p: { ill: 1, faith: 1 } },
  { at: '向他们的身体敬礼', set: 'ill', dur: 7, p: { ill: 1, faith: 1, bow: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { night: { cloud: 0, flash: 0 }, trees: { k: 0, gold: 0 }, road: { go: 0, fruit: 0 }, ache: { wish: 0, all: 0 }, kin: { home: 0, jewel: 0 }, ill: { ill: 0, faith: 0, bow: 0 } });

const RND = (() => { const r = seeded(613); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的一大群众生：[x, 远近 0–1, 先后] */
const CROWD = (() => { const r = seeded(211), out = []; for (let t = 0; t < 9000 && out.length < 150; t++) { const u = r(), x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - u) * 190) > 26)) out.push([x, u, r()]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 菩提心那棵树：根在原点，往上分四层枝 */
const TREE = (() => { const r = seeded(31), segs = [], tips = []; const grow = (x, y, a, len, d) => { const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len; segs.push([x, y, x1, y1, d]); if (d === 0) { tips.push([x1, y1, r()]); return; } const n = d > 2 ? 2 : 3; for (let m = 0; m < n; m++) grow(x1, y1, a + (m - (n - 1) / 2) * 0.6 + (r() - 0.5) * 0.3, len * (0.66 + r() * 0.12), d - 1); }; grow(0, 0, -Math.PI / 2, 42, 4); return { segs, tips }; })();
const mod = (a, m) => ((a % m) + m) % m;

const sets = (K) => {
  const { g, at, bale, clouds, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky, water, sea } = K;
  let walked = 0, was = 0;
  const adv = (now, v) => { walked += cl(now - was, 0, 0.1) * v; was = now; return walked; };
  const ground = (y) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 500); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 6; n++) seg(L, y + n * n * 2.6, R, y + n * n * 2.6, PALE, 0.2 - n * 0.025, 0.6); };
  const glow = (x, y, rx, ry, c, a) => { if (a <= 0.01 || rx <= 0.5 || ry <= 0.5) return; g.save(); g.translate(x, y); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const pt = (x, y, r, c, a = 1, now = 0) => light(x, y, r * (1 + 0.06 * Math.sin(now * 2.2 + x)), c, a);
  /** 一点光从一种颜色变成另一种 */
  const mix = (x, y, r, c0, c1, k, a = 1, now = 0) => { pt(x, y, r, c0, a * (1 - cl(k)), now); pt(x, y, r, c1, a * cl(k), now); };
  const mote = (x, y, r, c, a) => { if (a <= 0.01) return; ell(x, y, r, r); fill(`rgba(${c},${cl(a)})`); };
  const curve = (x0, y0, cx, cy, x1, y1, n = 20) => Array.from({ length: n + 1 }, (_, m) => { const t = m / n, u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; });
  const part = (pts, q) => pts.slice(0, Math.max(2, Math.ceil(cl(q) * pts.length)));
  /** 一根线从 (x0, y0) 长到 (x1, y1)，中间拱起 lift；q 长了多少 */
  const thread = (x0, y0, x1, y1, q, c = GOLD, a = 0.6, w = 0.9, lift = 14) => { if (q <= 0.01 || a <= 0.01) return; path(part(curve(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - lift, x1, y1), q)); ink(c, a, w); };
  /** 沿着线一直流的小光点 */
  const flowing = (pts, now, c, a, r = 1.2, n = 3, v = 0.3, off = 0) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = mod(now * v + m / n + off, 1), [x, y] = pts[Math.min(pts.length - 1, Math.floor(t * pts.length))]; mote(x, y, r, c, a * Math.sin(Math.PI * t) ** 0.5); } };
  /** 碗：口沿中点在 (x, y)。full 里面盛了多少 */
  const bowl = (x, y, k, full = 0, c = GOLD) => { if (full > 0.03) { ell(x, y, 5.4 * k, 4.2 * k * cl(full), 0, Math.PI, TAU); fill(`rgba(${c},0.95)`); if (c === GOLD) glow(x, y - 2 * k, 11 * k, 9 * k, GOLD, 0.5 * cl(full)); } g.beginPath(); g.ellipse(x, y, 6.6 * k, 5.2 * k, 0, 0, Math.PI); g.closePath(); fill('#1a2747'); ink(PALE, 0.9, 0.9); seg(x - 6.6 * k, y, x + 6.6 * k, y, PALE, 0.9, 0.9); };
  const flame = (x, y, w, h, c, a, now, n = 0) => { if (a <= 0.01 || h <= 0.3) return; const q = h * (0.8 + 0.2 * Math.sin(now * 5 + n * 1.7)), sw = Math.sin(now * 3 + n) * w * 0.4; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.9, y - q * 0.5, x + sw, y - q); g.quadraticCurveTo(x + w * 0.9, y - q * 0.4, x + w, y); g.closePath(); fill(`rgba(${c},${0.42 * cl(a)})`); ink(c, 0.9 * a, 1); };
  /** 草顶的小屋，底边中点在原点 */
  const hut = (x, y, k, c, now) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-26, -30, 52, 30); fill(WALL); ink(PALE, 0.8, 1.1); g.beginPath(); g.moveTo(-36, -27); g.quadraticCurveTo(-20, -54, 0, -57); g.quadraticCurveTo(20, -54, 36, -27); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -5; n <= 5; n++) seg(n * 2.4, -55, n * 6.2, -28, PALE, 0.3, 0.6); g.beginPath(); g.rect(-6, -21, 12, 21); fill(`rgba(${c},${0.75 + 0.1 * Math.sin(now * 1.7)})`); ink(c, 0.9, 1); });
  /** 高处没有样子的光：佛、天神 */
  const high = (x, y, r, a, now, n = 0) => { glow(x, y, r * 7, r * 7, WHITE, 0.5 * a * (0.85 + 0.15 * Math.sin(now * 1.1 + n))); pt(x, y, r, WHITE, 0.95 * a, now); for (let m = 0; m < 3; m++) ring(x, y, r * 2.2 + m * r * 1.4, WHITE, a * (0.3 - m * 0.08), 0.7); };
  /** 珍宝：切面的宝石，中心在原点 */
  const gem = (k, a, now) => { const P = [[-10, -11], [10, -11], [17, -2], [0, 17], [-17, -2]].map(([x, y]) => [x * k, y * k]); glow(0, 0, 44 * k, 44 * k, GOLD, 0.55 * a); path(P); g.closePath(); fill(`rgba(${GOLD},${0.3 * a})`); ink(GOLD, a, 1.4); for (const [x, y] of [[-10, -11], [10, -11], [0, -11]]) seg(x * k, y * k, 0, 17 * k, GOLD, 0.5 * a, 0.7); seg(-17 * k, -2 * k, 17 * k, -2 * k, GOLD, 0.6 * a, 0.7); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + now * 0.2; seg(Math.cos(t) * 22 * k, Math.sin(t) * 22 * k, Math.cos(t) * (28 + 3 * Math.sin(now * 2 + n)) * k, Math.sin(t) * (28 + 3 * Math.sin(now * 2 + n)) * k, GOLD, 0.6 * a, 0.9); } };
  /** 一群众生铺在地上。f(x, y, r, 第几个) 画每一个；skip 让开主角 */
  const crowd = (y0, y1, f, skip = () => false) => CROWD.forEach(([x, u, q], n) => { const y = lerp(y0, y1, u); if (!skip(x, y)) f(x, y, lerp(1.6, 3.3, u), n, q); });

  /** 芭蕉：根在原点。fruit 结了多少果，dry 枯了多少 */
  const plantain = (fruit, dry, now) => {
    const a = 1 - 0.55 * dry, c = dry > 0.5 ? '176,160,128' : LEAF;
    g.rotate(dry * 0.1);
    for (const [ang, len] of [[-2.75, 56], [-2.2, 70], [-1.78, 64], [-1.3, 70], [-0.85, 66], [-0.35, 54]]) {
      const e = Math.cos(ang) > 0 ? 1 : -1, sway = Math.sin(now * 0.9 + len) * 1.6 * (1 - dry), droop = 8 + dry * len * 0.95, ex = Math.cos(ang) * len * (1 - 0.45 * dry) + sway, ey = -74 + Math.sin(ang) * len * 0.62 + droop, mid = curve(0, -72, Math.cos(ang) * len * 0.55, -74 + Math.sin(ang) * len * 0.95, ex, ey, 14);
      const side = (s) => mid.map(([x, y], m) => { const t = m / 14, w = 10.5 * Math.sin(Math.PI * t ** 0.8) * (1 - 0.45 * dry), nx = mid[Math.min(14, m + 1)][1] - mid[Math.max(0, m - 1)][1], ny = -(mid[Math.min(14, m + 1)][0] - mid[Math.max(0, m - 1)][0]), d = Math.hypot(nx, ny) || 1; return [x + (nx / d) * w * s, y + (ny / d) * w * s]; });
      path([...side(1), ...side(-1).reverse()]); g.closePath(); g.globalAlpha = a; fill(dry > 0.5 ? '#262a33' : '#1b3440'); g.globalAlpha = 1; ink(c, 0.85 * a, 1); path(mid); ink(c, 0.7 * a, 0.8);
      const A = side(1), B = side(-1); for (let m = 2; m < 13; m += 2) { seg(mid[m][0], mid[m][1], A[m + 1][0], A[m + 1][1], c, 0.35 * a, 0.5); seg(mid[m][0], mid[m][1], B[m + 1][0], B[m + 1][1], c, 0.35 * a, 0.5); }
      void e;
    }
    path([[-8, 0], [-5.5, -74], [5.5, -74], [8, 0]]); g.closePath(); fill(dry > 0.5 ? '#232733' : '#1d3040'); ink(c, 0.9 * a, 1.2); for (let n = 1; n < 7; n++) { g.beginPath(); g.moveTo(-7.4 + n * 0.3, -n * 10.5); g.quadraticCurveTo(0, -n * 10.5 + 4, 7.4 - n * 0.3, -n * 10.5 - 2); ink(c, 0.4 * a, 0.6); }
    if (fruit > 0.02) { const pts = curve(3, -70, 30, -74, 31, -44, 12); path(part(pts, fruit * 1.6)); ink(c, 0.9, 1.4); for (let tier = 0; tier < 4; tier++) { const k = ramp(fruit, 0.3 + tier * 0.12, 0.6 + tier * 0.12); if (k <= 0) continue; for (let m = -2; m <= 2; m++) { ell(31 + m * 3.6, -48 + tier * 7.4 + Math.abs(m) * 1.2, 1.9 * k, 4.4 * k, m * 0.22); fill(`rgba(${FOOD},0.95)`); ink('120,96,50', 0.8, 0.5); } } }
  };
  /** 菩提心的树：根在原点。a 多亮，gold 结了多少果 */
  const bodhi = (a, gold, now) => {
    for (const [x0, y0, x1, y1, d] of TREE.segs) seg(x0, y0, x1, y1, d > 2 ? PALE : LEAF, a * (d > 1 ? 0.9 : 0.6), 0.7 + d * 0.9);
    TREE.tips.forEach(([x, y, q], n) => { for (const e of [-1, 1]) { ell(x + e * 2.6, y - 1, 3, 1.5, e * 0.6); ink(LEAF, 0.55 * a, 0.7); } const k = ramp(gold * 1.5 - q * 0.6, 0, 0.3); if (k > 0.01) pt(x, y + 3, 2.5 * k, GOLD, 0.95, now + n); });
    // 越结越多：枝中间也结出来
    if (gold > 0.5) TREE.segs.forEach(([x0, y0, x1, y1, d], n) => { if (d > 1) return; const k = ramp(gold, 0.55 + RND[n][0] * 0.35, 1) * (0.75 + 0.25 * Math.sin(now * 1.4 + n)); pt((x0 + x1) / 2, (y0 + y1) / 2 + 2, 1.9 * k, GOLD, 0.9 * k, now); });
    glow(0, -96, 90 * gold, 80 * gold, GOLD, 0.22 * gold);
  };

  return {
    // 1：寂天行礼。高处一排光 = 善逝们，下面小些的金光 = 他们的孩子（菩萨）
    bow({ s, now }) {
      const k = ramp(s, 0.8, 3.6);
      sky(1); hills(220, L, R, 0.6); ground(222); hut(86, 222, 0.8, ORA, now); palm(322, 223, 44); palm(338, 224, 30, 0.5); hut(-150, 222, 0.7, ORA, now + 2); palm(540, 223, 40); palm(-300, 223, 36);
      for (let n = -6; n <= 6; n++) high(200 + n * 62, 50 + n * n * 1.5, 4.2, 1, now, n);
      for (let n = -6; n <= 5; n++) pt(231 + n * 62, 96 + (n + 0.5) ** 2 * 1.3, 2.7, GOLD, 0.92, now + n);
      const y = 198 + 12 * k;
      for (let n = -3; n <= 3; n++) thread(200, y - 5, 200 + n * 62, 58 + n * n * 1.5, k, GOLD, 0.42, 0.8, 0);
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.25 + n / 3, 1); ring(200, y, 7 + t * 26, GOLD, 0.5 * k * (1 - t), 0.9); }
      ell(200, 216, 22, 4.4); fill('#1a2747'); ink(GOLD, 0.6, 0.9);
      g.beginPath(); g.arc(200, 198, 12 * k + 0.01, Math.PI * 0.5, Math.PI * 0.5 + 0.01); if (k > 0.05) seg(200, 196, 200, y - 5, GOLD, 0.28, 0.7);
      pt(200, y, 4.6, GOLD, 1, now);
    },
    // 2：贝叶上一行行写出来，香气回到他自己心里；后来另一个人也来看
    write({ s, now }) {
      const wr = ramp(s, 0.4, 3.4), other = ramp(s, 3.8, 5.8);
      sky(0.8); hills(224, L, R, 0.5); ground(226);
      g.beginPath(); g.rect(84, 190, 232, 7); fill(WALL); ink(PALE, 0.85, 1.1); for (const x of [98, 302]) { g.beginPath(); g.rect(x - 4, 197, 8, 29); fill(WALL); ink(PALE, 0.7, 1); }
      // 三片贝叶叠着，两个穿绳的孔
      for (let n = 0; n < 4; n++) { const y = 190 - n * 2.6; g.beginPath(); g.moveTo(108, y); g.lineTo(286, y); g.quadraticCurveTo(302, y - 9, 298, y - 18); g.lineTo(122, y - 18); g.quadraticCurveTo(100, y - 9, 108, y); g.closePath(); fill(n === 3 ? '#3a3a4e' : '#26293f'); ink(n === 3 ? '226,206,150' : PALE, n === 3 ? 0.95 : 0.55, 1.1); }
      for (const x of [166, 246]) { ell(x, 173, 2, 1.2); fill('#070c1c'); ink(PALE, 0.8, 0.6); g.beginPath(); g.moveTo(x, 173); g.quadraticCurveTo(x - 4, 204, x + 10, 206 + (x % 7)); ink(GOLD, 0.7, 0.8); }
      let m = 0; for (let row = 0; row < 3; row++) for (let col = 0; col < 15; col++, m++) { const x = 124 - row * 3 + col * 11.4, y = 168 + row * 5.2; if (Math.abs(x + 4 - (x < 206 ? 166 : 246)) < 8 && row === 1) continue; if (m / 45 < wr) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2, y - 3.4 - RND[m][0] * 1.5, x + 4.4, y - 0.6); g.quadraticCurveTo(x + 6, y + 1.6, x + 8, y - 1 - RND[m][1] * 2); ink(GOLD, 0.9, 0.9); } else if (m / 45 < wr + 0.03 && wr < 0.99) seg(x + 2, y, x + 13, y - 17, GOLD, 0.95, 1.4); }
      // 油灯
      at(96, 190, 0, () => { ell(0, -3, 7, 3); fill('#1a2747'); ink(GOLD, 0.9, 0.9); flame(1, -5, 2.6, 9, ORA, 1, now); glow(1, -9, 16, 16, ORA, 0.45); });
      // 熏染：香气从字里升起来，回到他自己心里
      for (let n = 0; n < 6; n++) { const x0 = 136 + n * 26, pts = []; for (let k = 0; k <= 26; k++) { const t = k / 26; pts.push([lerp(x0, 200, t * t) + Math.sin(t * 7 + now * 1.4 + n * 2) * 9 * (1 - t), lerp(164, 112, t)]); } path(part(pts, wr * 1.3 - n * 0.04)); ink(GOLD, 0.6 * wr, 1.1); flowing(pts, now, '255,236,180', 0.8 * wr, 1, 2, 0.22, n * 0.17); }
      glow(200, 104, 40, 40, GOLD, 0.4 * wr); pt(200, 104, 5, GOLD, 1, now);
      // 另一个性情相同的人
      if (other > 0.01) { const x = lerp(430, 330, other); pt(x, 168, 3.8, LAMP, other, now); const pts = []; for (let k = 0; k <= 18; k++) { const t = k / 18; pts.push([lerp(286, x - 5, t), 170 - Math.sin(t * Math.PI) * 12 + Math.sin(t * 9 + now * 1.4) * 2.5]); } path(part(pts, other * 1.4 - 0.3)); ink(GOLD, 0.55 * other, 0.9); flowing(pts, now, '255,236,180', 0.8 * ramp(other, 0.7, 1), 1, 2, 0.25); glow(x, 168, 22, 22, GOLD, 0.3 * ramp(other, 0.75, 1)); }
    },
    // 3–4：云先还让开一块，后来合拢成黑夜；闪电一下照出路和屋子，地上的心有一刻变金
    night({ now, p }) {
      const pulse = Math.max(0, 1 - mod(now * 0.9, 3) / 0.7), fl = p.flash * (0.62 + 0.38 * pulse), open = 1 - ramp(p.cloud, 0.45, 1);
      sky(1 - 0.92 * ramp(p.cloud, 0.45, 1) * (1 - 0.3 * fl));
      if (fl > 0.01) { g.fillStyle = `rgba(190,206,246,${0.2 * fl})`; g.fillRect(L, -400, R - L, 1100); }
      const ca = cl(p.cloud * 2.6); at(0, 34, 0, () => clouds(ca, 8 + open * 58)); at(47, 78, 0, () => clouds(ca, 4 + open * 70)); at(-52, 118, 0, () => clouds(ca * (1 - open), 0)); at(22, -8, 0, () => clouds(ca, open * 40));
      const see = 0.22 + 0.78 * fl + 0.25 * open; g.globalAlpha = cl(see);
      hills(212, L, R, 0.8); ground(214);
      path([[150, 300], [192, 214]]); ink(PALE, 0.6, 1); path([[262, 300], [206, 214]]); ink(PALE, 0.6, 1);
      hut(104, 216, 0.85, ORA, now); hut(308, 215, 0.6, ORA, now + 1); palm(58, 216, 50); palm(350, 216, 38); hut(-190, 216, 0.8, ORA, now); palm(-90, 216, 44); hut(560, 216, 0.75, ORA, now); palm(640, 216, 46); palm(-330, 216, 40);
      g.globalAlpha = 1;
      for (let n = 0; n < 30; n++) { const x = L + 30 + n * 41 + RND[n][0] * 22, y = 222 + RND[n][1] * 38; if (Math.abs(x - 200) < 24) continue; mix(x, y, 2 + RND[n][2] * 1.2, LAMP, GOLD, fl, 0.4 + 0.6 * fl, now); }
      mix(200, 232, 4.2, LAMP, GOLD, fl * 0.9, 0.95, now);
      if (fl > 0.01) { const B = [[228, 62], [219, 94], [236, 103], [224, 134], [246, 146], [237, 177], [252, 214]]; glow(228, 66, 80, 46, LAMP, 0.5 * fl); for (const [w, c, a] of [[4.5, LAMP, 0.3], [2, WHITE, 1]]) { path(B); ink(c, a * fl, w); path([[224, 134], [203, 150], [209, 168]]); ink(c, a * fl * 0.8, w * 0.6); path([[246, 146], [268, 160], [264, 174]]); ink(c, a * fl * 0.8, w * 0.6); } glow(252, 212, 40, 12, WHITE, 0.6 * fl); }
    },
    // 5：恶又大又可怕，善只是一点小光；菩提心一起来，压不住了
    weak({ s, now }) {
      const grow = ramp(s, 0.3, 2.8), bd = ramp(s, 3.8, 6.2);
      sky(0.5); glow(200, 60, 620, 230, RED, 0.14 * grow * (1 - 0.5 * bd)); ground(226);
      for (let k = 0; k < 3; k++) { const pts = []; let m = 0; for (let x = L; x <= R; x += 10, m++) { const open = cl((Math.abs(x - 200) - 22 - 46 * bd - k * 12) / (118 - k * 20)); pts.push([x, 226 - ((62 - k * 18 + 104 * grow) * open ** 0.7 * (0.82 + 0.18 * Math.sin(x * 0.05 + k * 2 + now * 0.7)) + (m % 2 ? 11 : 0) * open)]); } path(pts); g.lineTo(R, 226); g.lineTo(L, 226); g.closePath(); fill(['#22101a', '#30131c', '#40181f'][k]); ink(RED, 0.45 + k * 0.2, 1); }
      for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const pts = curve(200 + e * (150 + n * 9), 226 - 150 * grow, 200 + e * (112 - n * 12), 30 + n * 10, 200 + e * (14 + n * 9 + 58 * bd), 168 - n * 7 - 44 * bd, 22); path(part(pts, grow * 1.1)); ink(RED, 0.85 - n * 0.14, 2.6 - n * 0.5); }
      glow(200, 206, 26 + 70 * bd, 26 + 70 * bd, GOLD, 0.6 * bd);
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); ring(200, 206, 8 + t * 50, GOLD, 0.6 * bd * (1 - t), 1); }
      mix(200, 206, 2.6 + 3 * bd, LAMP, GOLD, bd, (0.6 + 0.25 * Math.sin(now * 7)) * (1 - bd) + bd, now);
    },
    // 6：沉在水里的人群，被一道金光托上水面
    flood({ s, now }) {
      const lift = ramp(s, 1.4, 5.2), S = 0.2;
      sky(0.8); moon(322, 44, 0.9, 152); water(0, 1, S, 150);
      const P = []; for (let n = 0; n < 52; n++) { const x = L + (n + RND[n][0]) * ((R - L) / 52), k = ramp(lift * 1.5 - Math.abs(x - 200) / 900 - RND[n][1] * 0.15, 0, 0.45), y = sea(x, 2, S, 150); P.push([x, y, k, 2.4 + RND[n][2] * 1.3]); }
      water(2, 5, S, 150);
      for (const [x, y, k, r] of P) { const dip = 9 + r + Math.sin(now * 1.3 + x) * 3; g.save(); g.beginPath(); g.rect(x - 20, y + 1, 40, 60); g.clip(); pt(x, y + dip * 0.45, r, LAMP, 0.5 * (1 - k), now); g.restore(); g.beginPath(); g.arc(x, y + 1, r + 3.5, Math.PI, TAU); ink(LAMP, 0.55 * (1 - k), 0.7); for (let m = 0; m < 2; m++) { const t = mod(now * 0.4 + m / 2 + x, 1); ring(x + 4, y - 2 - t * 14, 1 + t * 1.6, LAMP, 0.6 * (1 - k) * (1 - t), 0.6); } }
      if (lift > 0.01) { glow(200, 172, 330, 34, GOLD, 0.42 * lift); const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, sea(x, 2, S, 150) - 2 - 9 * ramp(lift * 1.5 - Math.abs(x - 200) / 900, 0, 0.45)]); for (let m = 0; m < 3; m++) { path(pts.map(([x, y]) => [x, y + m * 3.4])); ink(GOLD, (0.9 - m * 0.28) * lift, 1.8 - m * 0.5); } }
      for (const [x, y, k, r] of P) if (k > 0.01) { pt(x, y - 4 - 12 * k, r, LAMP, k, now); seg(x, y - 3 - 12 * k + r, x, y - 2 - 9 * k, GOLD, 0.5 * k, 0.7); }
    },
    // 7：牢里的一点光变成金色，人间和天上的光都转向他；栏杆还在
    prison({ s, now }) {
      const k = ramp(s, 1.4, 4.4);
      sky(0.7); hills(222, L, R, 0.5); ground(224);
      for (let n = -4; n <= 4; n++) { const x = 200 + n * 92, y = 30 + Math.abs(n) * 6; high(x, y, 3.4, 0.55 + 0.45 * k, now, n); thread(x, y + 8, 200 + n * 9, 104, k, WHITE, 0.4, 0.8, -10); }
      g.beginPath(); g.rect(112, 100, 176, 124); fill(WALL); ink(PALE, 0.85, 1.5);
      for (let y = 110, m = 0; y < 224; y += 10, m++) { seg(113, y, 287, y, PALE, 0.2, 0.6); for (let x = 122 + (m % 2) * 11; x < 286; x += 22) seg(x, y, x, y + 10, PALE, 0.18, 0.5); }
      for (let x = 112; x < 288; x += 16) { g.beginPath(); g.rect(x, 92, 9, 8); fill(WALL); ink(PALE, 0.7, 0.9); }
      const hole = () => { g.beginPath(); g.moveTo(164, 224); g.lineTo(164, 152); g.arc(200, 152, 36, Math.PI, TAU); g.lineTo(236, 224); g.closePath(); };
      hole(); fill('#050914'); g.save(); hole(); g.clip(); glow(200, 190, 64, 74, GOLD, 0.6 * k);
      for (let n = 0; n < 6; n++) ring(lerp(172, 196, n / 5), lerp(220, 200, n / 5) + Math.sin(n * 2) * 1.5, 2.3, PALE, 0.8, 0.9);
      mix(200, 192, 4.8, LAMP, GOLD, k, 0.55 + 0.45 * k, now); g.restore();
      for (let n = -3; n <= 3; n++) { const x = 200 + n * 10; seg(x, 152 - Math.sqrt(36 * 36 - (n * 10) ** 2), x, 224, PALE, 0.95, 2); } for (const y of [150, 186]) seg(164, y, 236, y, PALE, 0.9, 1.8);
      hole(); ink(GOLD, 0.5 + 0.45 * k, 1.5);
      if (k > 0.01) { path([[166, 224], [234, 224], [276, 262], [124, 262]]); g.closePath(); const q = g.createLinearGradient(0, 224, 0, 262); q.addColorStop(0, `rgba(${GOLD},${0.4 * k})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fill(); }
      for (let n = 0; n < 22; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (112 + (n >> 1) * 46 + RND[n][0] * 16), y = 232 + RND[n][1] * 24; thread(x, y - 3, 200 + e * 30, 196, k * 1.2 - RND[n][2] * 0.2, GOLD, 0.34, 0.7, 12); pt(x, y + 3 * k, 3, LAMP, 0.7 + 0.25 * k, now); if (k > 0.3) { g.beginPath(); g.arc(x, y + 3 * k, 6, e > 0 ? Math.PI * 0.8 : -Math.PI * 0.2, e > 0 ? Math.PI * 1.25 : Math.PI * 0.25); ink(GOLD, 0.6 * k, 0.9); } }
    },
    // 8：一滴点金的药水落在一块粗铁上，从上到下变成发光的金
    elixir({ s, now }) {
      const fall = ramp(s, 0.5, 1.6), turn = ramp(s, 1.6, 4.8);
      sky(0.6); hills(224, L, R, 0.4); ground(226);
      const LUMP = [[-44, 0], [-50, -17], [-37, -36], [-20, -42], [-7, -56], [15, -52], [26, -39], [43, -33], [50, -13], [41, 0]].map(([x, y]) => [200 + x, 206 + y]);
      glow(200, 176, 150 * turn, 120 * turn, GOLD, 0.5 * turn);
      for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU + now * 0.08, r0 = 62, r1 = 84 + 14 * Math.sin(now * 1.7 + n * 2); seg(200 + Math.cos(t) * r0, 178 + Math.sin(t) * r0 * 0.8, 200 + Math.cos(t) * r1, 178 + Math.sin(t) * r1 * 0.8, GOLD, 0.6 * ramp(turn, 0.7, 1), 1); }
      g.beginPath(); g.rect(126, 206, 148, 20); fill(WALL); ink(PALE, 0.85, 1.2); for (let x = 134; x < 270; x += 9) seg(x, 210, x - 4, 224, PALE, 0.18, 0.5);
      path(LUMP); g.closePath(); fill('#24263a'); g.save(); path(LUMP); g.closePath(); g.clip();
      for (let n = 0; n < 16; n++) seg(150 + n * 8, 206, 162 + n * 8, 150, PALE, 0.25, 0.6); for (const [x, y, r] of [[180, 190, 4], [214, 180, 5], [228, 196, 3], [196, 168, 3], [168, 178, 2.5]]) { ell(x, y, r, r * 0.7); fill('#151726'); ink(PALE, 0.4, 0.5); }
      const yy = lerp(148, 208, turn); if (turn > 0.005) { const q = g.createLinearGradient(0, 150, 0, 206); q.addColorStop(0, 'rgba(255,232,170,0.98)'); q.addColorStop(1, `rgba(${GOLD},0.95)`); g.fillStyle = q; g.fillRect(140, 140, 120, yy - 140); for (const [a, b] of [[[193, 150], [180, 206]], [[215, 154], [226, 206]], [[163, 170], [226, 167]], [[180, 164], [150, 189]], [[226, 167], [250, 193]]]) seg(a[0], a[1], b[0], b[1], '126,92,40', 0.6, 0.7); g.fillStyle = LAND; g.globalAlpha = 0; g.globalAlpha = 1; g.beginPath(); g.rect(140, yy, 120, 70); g.save(); g.clip(); path(LUMP); g.closePath(); fill('#24263a'); for (let n = 0; n < 16; n++) seg(150 + n * 8, 206, 162 + n * 8, 150, PALE, 0.25, 0.6); g.restore(); seg(140, yy, 260, yy, WHITE, 0.9 * (1 - ramp(turn, 0.92, 1)), 1.4); }
      g.restore(); path(LUMP); g.closePath(); ink(PALE, 0.85 * (1 - turn), 1.4); path(LUMP); g.closePath(); ink(GOLD, turn, 1.6);
      // 架子上吊着的小瓶
      seg(268, 206, 268, 74, PALE, 0.9, 2); seg(268, 76, 214, 82, PALE, 0.9, 1.6); seg(268, 100, 252, 78, PALE, 0.5, 0.9); seg(220, 82, 220, 90, GOLD, 0.8, 0.8);
      at(221, 92, -2.25, () => jar(0, 0, 26, 0.95));
      const dx = 200.5, dy = lerp(114, 150, fall * fall); if (fall < 1) { g.beginPath(); g.moveTo(dx, dy - 6); g.quadraticCurveTo(dx + 3.6, dy, dx, dy + 2.6); g.quadraticCurveTo(dx - 3.6, dy, dx, dy - 6); fill('rgba(255,232,170,0.98)'); glow(dx, dy, 9, 9, GOLD, 0.7); } else { ell(200.5, 113, 1.5, 2.2); fill('rgba(255,232,170,0.9)'); }
    },
    // 9：一个个市镇之间来回走的旅人；头上一件验过的珍宝，他们停下来抓住它
    caravan({ s, now }) {
      const hold = ramp(s, 2.2, 5.2), w = adv(now, 1 - hold);
      sky(1); hills(202, L, R, 0.8); ground(204);
      const Y = (x) => 238 + 8 * Math.sin(x * 0.012 + 1);
      for (const d of [-6, 6]) { const pts = []; for (let x = L; x <= R; x += 12) pts.push([x, Y(x) + d]); path(pts); ink(PALE, 0.45, 0.9); }
      const town = (x, k, t) => at(x, 206, 0, () => { g.scale(k, k); for (const [bx, bw, bh] of [[-34, 22, 26], [-10, 26, 36], [18, 20, 22], [40, 18, 30]]) { g.beginPath(); g.rect(bx - bw / 2, -bh, bw, bh); fill(WALL); ink(PALE, 0.8, 1); seg(bx - bw / 2 - 2, -bh, bx + bw / 2 + 2, -bh, PALE, 0.9, 1.4); g.beginPath(); g.rect(bx - 3, -11, 6, 11); fill(`rgba(${ORA},${0.7 + 0.15 * Math.sin(now * 1.6 + bx + t)})`); g.beginPath(); g.rect(bx - 2, -bh + 5, 4, 4); fill(`rgba(${ORA},0.6)`); path([[bx - bw / 2, -15], [bx - bw / 2 - 8, -11], [bx + bw / 2 + 8, -11], [bx + bw / 2, -15]]); ink(PALE, 0.5, 0.7); } });
      for (const [x, k] of [[-300, 1], [-96, 0.95], [58, 0.9], [342, 0.9], [540, 0.95], [730, 1]]) town(x, k, x);
      high(200, 34, 4.2, 1, now); for (let n = -3; n <= 3; n++) seg(200 + n * 3, 46, 200 + n * 6.5, 86, WHITE, 0.4, 0.6);
      for (let n = 0; n < 12; n++) { const x = L + mod(40 + n * 103 + RND[n][0] * 30 + w * 15 * (n % 3 ? 1 : -1), 1240), y = Y(x) + (n % 2 ? 3 : -3), near = cl(1 - (Math.abs(x - 200) - 250) / 100); thread(x, y - 8, 200, 124, hold * near, GOLD, 0.5, 0.8, 10); bale(x - 6 * (n % 3 ? 1 : -1), y + 1, 6, 5, 0.7); pt(x, y - 5, 3.1, LAMP, 0.95, now); }
      at(200, 106, 0, () => gem(1, 0.55 + 0.45 * hold, now));
    },
    // 10–11：芭蕉结一次果就枯了；另一棵树的金果越结越多
    trees({ now, p }) {
      const fruit = ramp(p.k, 0, 0.45), dry = ramp(p.k, 0.55, 1), side = ramp(p.gold, 0, 0.45), gold = ramp(p.gold, 0.25, 1);
      sky(1); hills(220, L, R, 0.6); ground(222);
      for (let n = 0; n < 26; n++) { const x = L + 20 + n * 48 + RND[n][0] * 20, y = 228 + RND[n][1] * 30; for (const e of [-1, 0, 1]) seg(x, y, x + e * 3, y - 6, LEAF, 0.45, 0.7); }
      at(lerp(200, 108, side), 222, 0, () => { g.scale(1.12, 1.12); plantain(fruit, dry, now); });
      if (side > 0.01) at(288, 222, 0, () => { g.scale(1.02, 1.02); g.globalAlpha = side; bodhi(1, gold, now); g.globalAlpha = 1; });
    },
    // 12：红色的危险从右边冲过来，小光靠到金色的勇士身后，都被挡下
    hero({ s, now }) {
      const come = ramp(s, 0.9, 2.4), gd = ramp(s, 2, 4.2), hx = lerp(96, 214, come), px = lerp(168, 188, gd);
      sky(0.6); glow(560, 170, 330, 240, RED, 0.3); ground(226);
      for (let n = 0; n < 30; n++) { const S = [540 + RND[n][1] * 200, 196 + (n - 14.5) * 17], T = [px, 204], u0 = (252 - S[0]) / (T[0] - S[0]), stop = lerp(1, u0, gd), t = mod(now * 0.42 + RND[n][0], 1) * stop, x = lerp(S[0], T[0], t), y = lerp(S[1], T[1], t), d = Math.hypot(T[0] - S[0], T[1] - S[1]), ux = (T[0] - S[0]) / d, uy = (T[1] - S[1]) / d, a = cl(t * 6) * (gd > 0.5 ? cl((stop - t) * 14 + 0.25) : 1); seg(x - ux * 30, y - uy * 30, x, y, RED, 0.9 * a, 1.8); path([[x - ux * 7 - uy * 3, y - uy * 7 + ux * 3], [x, y], [x - ux * 7 + uy * 3, y - uy * 7 - ux * 3]]); ink(RED, a, 1.4); }
      if (gd > 0.05) for (let n = 0; n < 12; n++) { const x = 256 + RND[n + 40][0] * 46, y = 228 + RND[n + 40][1] * 20; seg(x, y, x + 9, y + (RND[n + 40][2] - 0.5) * 5, RED, 0.65 * gd, 1.2); }
      thread(px, 204, hx, 196, gd, GOLD, 0.6, 0.9, 6);
      mix(px + (1 - gd) * Math.sin(now * 19) * 1.3, 204, 3.5, LAMP, RED, 0.25 * (1 - gd) * ramp(s, 0.4, 1.4), 0.95, now);
      glow(hx, 196, 46, 46, GOLD, 0.4 * come); pt(hx, 196, 6.2, GOLD, come, now);
      if (gd > 0.01) { for (const [r, w, a] of [[36, 3, 1], [31, 1, 0.6], [26, 0.8, 0.4]]) { g.beginPath(); g.arc(hx, 196, r, -1.15 * gd, 1.15 * gd); ink(GOLD, a * gd, w); } for (let n = -3; n <= 3; n++) mote(hx + Math.cos(n * 0.34) * 33.5, 196 + Math.sin(n * 0.34) * 33.5, 1.3, '255,236,180', gd); for (let n = 0; n < 5; n++) { const t = mod(now * 1.3 + n * 0.21, 1), an = (RND[n][3] - 0.5) * 2; mote(hx + Math.cos(an) * (38 + t * 12), 196 + Math.sin(an) * (38 + t * 12), 1.2 * (1 - t), WHITE, gd * (1 - t)); } }
    },
    // 13：一大堆暗红的罪恶，被漫天的火一下烧光，只剩一小撮灰
    fire({ s, now }) {
      const lit = ramp(s, 0.7, 2), burn = ramp(s, 1.8, 5.6), fa = lit, big = Math.sin(Math.PI * cl(burn * 0.85 + 0.08));
      sky(0.5 + 0.4 * burn); glow(200, 150, 640, 260, ORA, 0.22 * fa); ground(228);
      const H = 132 * (1 - 0.93 * burn), W = 150 * (1 - 0.55 * burn), mound = (k) => { const pts = []; for (let t = -1; t <= 1.001; t += 0.05) pts.push([200 + t * W * k, 228 - H * k * cl(1 - t * t) ** 0.8 * (0.86 + 0.14 * Math.sin(t * 23 + k * 9))]); return pts; };
      path(mound(1)); g.closePath(); fill('#2a1016'); ink(RED, 0.9, 1.4); for (const k of [0.8, 0.6, 0.4, 0.2]) { path(mound(k)); ink(RED, 0.35, 0.8); }
      for (let n = 0; n < 14 && burn < 0.9; n++) { const t = (n / 13) * 2 - 1, x = 200 + t * W * 0.86, y = 228 - H * cl(1 - t * t) ** 0.8 * 0.6; seg(x - 4, y, x + 3, y - 9 * (1 - burn), RED, 0.5, 0.8); }
      for (let n = 0; n < 13; n++) { const t = (n / 12) * 2 - 1; flame(200 + t * 150, 229, 26, (150 - 60 * t * t + 30 * RND[n + 70][0]) * big * fa, n % 2 ? ORA : RED, 0.9 * fa, now * 0.8, n + 50); }
      let i = 0; for (let x = L + 8; x < R; x += 19, i++) { const near = cl(1 - Math.abs(x - 200) / 190), h = (26 + 40 * RND[i][0] + 100 * near * big) * fa; flame(x + RND[i][1] * 8, 229, 12, h, i % 3 ? ORA : GOLD, fa, now, i); }
      for (let n = 0; n < 9; n++) { const t = (n / 8) * 2 - 1; flame(200 + t * 120, 229, 14, (90 - 30 * t * t) * big * fa, GOLD, fa, now * 1.2, n + 90); }
      for (let n = 0; n < 36; n++) { const t = mod(now * (0.22 + RND[n][0] * 0.2) + RND[n][1], 1); mote(200 + (RND[n][2] - 0.5) * (360 + 500 * RND[n][3]) + Math.sin(now + n) * 8, 226 - t * 230, 1.3 * (1 - t) + 0.3, n % 2 ? ORA : '255,236,180', fa * (1 - t)); }
      if (burn > 0.8) { ell(200, 228, 30, 5, 0, Math.PI, TAU); fill('rgba(150,150,160,0.55)'); ink(PALE, 0.7, 0.8); }
    },
    // 14–15：一个站在门口望着远处的光（想去），一个已经在路上（正在去）；愿心结一个果，行心身后一条不断的金流
    road({ now, p }) {
      sky(1); hills(196, L, R, 0.9); ground(198);
      path([[250, 198], [292, 164], [318, 148], [340, 162], [384, 198]]); g.closePath(); fill('#182548'); ink(PALE, 0.7, 1); for (let n = 1; n < 5; n++) seg(318 - n * 12, 150 + n * 10, 318 - n * 12 + 16, 198, PALE, 0.16, 0.5);
      glow(318, 142, 62, 62, GOLD, 0.6); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1; seg(318 + Math.cos(t) * 10, 142 + Math.sin(t) * 10, 318 + Math.cos(t) * (17 + 3 * Math.sin(now * 2 + n)), 142 + Math.sin(t) * (17 + 3 * Math.sin(now * 2 + n)), GOLD, 0.7, 0.9); } pt(318, 142, 4.6, GOLD, 1, now);
      const P = (u) => [lerp(98, 306, u) + Math.sin(u * 5.2) * 26 * (1 - u), lerp(256, 199, u ** 0.75)], wd = (u) => lerp(11, 1.6, u);
      for (const e of [-1, 1]) { const pts = []; for (let u = 0; u <= 1.001; u += 0.04) { const [x, y] = P(u); pts.push([x + e * wd(u), y]); } path(pts); ink(PALE, 0.55, 0.9); }
      hut(52, 250, 1.05, ORA, now); palm(18, 250, 52); palm(-80, 240, 40); hut(-200, 236, 0.8, ORA, now + 1); palm(470, 224, 44); palm(600, 236, 50); hut(540, 232, 0.8, ORA, now + 2);
      // 想去的那个：站着，眼睛一直望到那边
      const gaze = curve(108, 236, 200, 150, 312, 146, 26); gaze.forEach(([x, y], n) => { if (n % 2 && n > 1) mote(x, y, 1.3, GOLD, 0.6 + 0.3 * Math.sin(now * 2 - n * 0.5)); });
      pt(104, 240, 4.2, GOLD, 1, now); ring(104, 240, 8, GOLD, 0.5, 0.8);
      if (p.fruit > 0.01) { glow(104, 212, 20 * p.fruit, 20 * p.fruit, GOLD, 0.5 * p.fruit); ell(104, 212, 6.5 * p.fruit, 7 * p.fruit); fill(`rgba(${GOLD},0.95)`); ink('255,236,180', p.fruit, 0.9); seg(104, 205 * p.fruit + 212 * (1 - p.fruit), 104, 201, LEAF, 0.9 * p.fruit, 1); ell(108, 201, 4, 1.7, -0.5); ink(LEAF, 0.9 * p.fruit, 0.9); }
      // 正在去的那个
      const u = 0.07 + 0.55 * p.go, [bx, by] = P(u);
      for (let q = 0.07, n = 0; q < u - 0.02; q += 0.035, n++) { const [x, y] = P(q); seg(x + (n % 2 ? 2.5 : -2.5) * wd(q) * 0.3, y, x + (n % 2 ? 2.5 : -2.5) * wd(q) * 0.3 + 2.4, y - 1.2, PALE, 0.7 * (1 - p.fruit * 0.6), 1.1); }
      if (p.fruit > 0.01) { const pts = []; for (let q = 0.02; q <= u; q += 0.02) pts.push(P(q)); for (const [w, a] of [[7, 0.2], [3.4, 0.4], [1.2, 0.9]]) { path(part(pts.slice().reverse(), p.fruit)); ink(GOLD, a * p.fruit, w); } flowing(pts.slice().reverse(), now, '255,240,196', p.fruit, 1.7, 6, 0.3); const [x0, y0] = pts[0]; glow(x0, y0, 30 * p.fruit, 12 * p.fruit, GOLD, 0.4 * p.fruit); }
      pt(bx, by - 3, lerp(4.4, 3.2, u), GOLD, 1, now);
    },
    // 16：立下了心的人睡着了，光暗下去，福德的水流照样涌出来，满到天上
    stream({ s, now }) {
      const vow = ramp(s, 0.4, 1.8), sleep = ramp(s, 2.6, 4.6), fl = ramp(s, 1.4, 5.6);
      sky(1); moon(92, 34, 0.9); hills(210, L, R, 0.7); ground(212);
      crowd(218, 264, (x, y, r) => pt(x, y, r, LAMP, 0.7, now), (x, y) => Math.abs(x - 200) < 44 && y < 244);
      glow(200, 60, 520 * fl, 150 * fl, GOLD, 0.2 * fl);
      for (let n = 0; n < 11; n++) { const tx = lerp(L + 40, R - 40, n / 10), ty = -60 + Math.abs(n - 5) * 16, pts = curve(200, 216, lerp(200, tx, 0.28), 120 - Math.abs(n - 5) * 4, tx, ty, 34).map(([x, y], m) => [x + Math.sin(m * 0.42 + n * 1.9) * 9 * Math.min(1, m / 8), y]), q = part(pts, fl * 1.15 - Math.abs(n - 5) * 0.03); for (const [w, a] of [[6, 0.14], [2.4, 0.3], [0.9, 0.75]]) { path(q); ink(GOLD, a, w); } flowing(q, now, '255,240,196', fl, 1.5, 5, 0.16, n * 0.13); }
      // 睡的地方：一张席，一条盖着的弧
      ell(200, 228, 30, 5.4); fill('#1a2747'); ink(PALE, 0.8, 0.9); for (let n = -3; n <= 3; n++) seg(200 + n * 8, 224, 200 + n * 8, 232, PALE, 0.25, 0.5);
      const y = 214 + 8 * sleep, a = 1 - 0.5 * sleep;
      ring(200, y, 9, GOLD, vow * 0.8 * a, 1.3); ring(200, y, 13, GOLD, vow * 0.45 * a, 0.8);
      pt(200, y, 4.8, GOLD, a * (0.9 + 0.1 * Math.sin(now * 0.8)), now * (1 - 0.8 * sleep));
      if (sleep > 0.01) { g.beginPath(); g.moveTo(180, 228); g.quadraticCurveTo(200, 228 - 20 * sleep, 220, 228); ink(PALE, 0.9 * sleep, 1.4); g.beginPath(); g.moveTo(184, 228); g.quadraticCurveTo(200, 228 - 14 * sleep, 216, 228); ink(PALE, 0.4 * sleep, 0.7); }
    },
    // 17–18：先是想治好几个人的头痛；再是每一个众生的每一种痛，还要每一个都亮起来
    ache({ now, p }) {
      const W = [200, 240];
      sky(0.9); hills(150, L, R, 0.6); ground(152);
      crowd(160, 266, (x, y, r, n, q) => { const k = ramp(p.all * 1.5 - Math.abs(x - 200) / 500 - q * 0.25, 0.25, 0.95); glow(x, y, r * 4.5, r * 4.5, RED, 0.55 * (1 - k)); thread(W[0], W[1] - 4, x, y, k * 1.3, GOLD, 0.26, 0.6, 16); pt(x, y, r, LAMP, 0.45 + 0.5 * k, now); mote(x, y, r * 0.5, '255,236,180', k); if (k > 0.5) ring(x, y, r * 2.2, GOLD, 0.5 * (k - 0.5) * 2, 0.6); }, (x, y) => (x > 30 && x < 370 && y > 160 && y < 216) || Math.hypot(x - W[0], y - W[1]) < 34);
      for (let n = 0; n < 5; n++) { const x = 64 + n * 68, y = 196 - Math.sin((n / 4) * Math.PI) * 8, calm = ramp(p.wish * 1.5 - Math.abs(n - 2) * 0.12, 0.3, 0.8), a = 1 - calm;
        thread(W[0], W[1] - 6, x, y + 4, p.wish * 1.6 - Math.abs(n - 2) * 0.1, GOLD, 0.75, 1.1, 8);
        if (a > 0.01) { glow(x, y - 9, 24, 20, RED, 0.6 * a); const pts = []; for (let m = 0; m <= 10; m++) { const t = Math.PI * 1.08 + (m / 10) * Math.PI * 0.84, r = m % 2 ? 11 : 17.5 + 3 * Math.sin(now * 9 + m + n); pts.push([x + Math.cos(t) * r, y - 2 + Math.sin(t) * r]); } path(pts); ink(RED, a, 1.5); for (let m = 0; m < 3; m++) { const t = mod(now * 1.4 + m / 3 + n * 0.2, 1); g.beginPath(); g.arc(x, y - 5, 19 + t * 9, Math.PI * 1.2, Math.PI * 1.8); ink(RED, 0.6 * a * (1 - t), 0.9); } }
        pt(x, y, 5.2, LAMP, 0.95, now); if (calm > 0.01) { g.beginPath(); g.arc(x, y - 1, 11, Math.PI * 1.1, Math.PI * 1.9); ink(GOLD, 0.85 * calm, 1.2); } }
      glow(W[0], W[1], 34 + 30 * p.all, 28 + 20 * p.all, GOLD, 0.2 + 0.3 * p.wish); pt(W[0], W[1], 6, GOLD, 1, now);
    },
    // 19–20：父母的光只照到自己屋里，天神的光留在天上；人群里忽然有一点变成珍宝，线接到每一个
    kin({ now, p }) {
      const J = [276, 236], k0 = p.jewel;
      sky(1); for (let n = -4; n <= 4; n++) high(200 + n * 96, 30 + Math.abs(n) * 5, 3.4, 0.85, now, n);
      hills(210, L, R, 0.8); ground(212);
      crowd(218, 264, (x, y, r, n, q) => { const k = ramp(k0 * 1.7 - Math.hypot(x - J[0], y - J[1]) / 800 - q * 0.15, 0, 0.5); thread(J[0], J[1] - 4, x, y, k * 1.3, GOLD, 0.3, 0.6, 10); pt(x, y, r, LAMP, 0.45 + 0.5 * k, now); mote(x, y, r * 0.45, '255,236,180', k); }, (x, y) => (x > 76 && x < 204 && y < 250) || Math.hypot(x - J[0], y - J[1]) < 26);
      at(140, 232, 0, () => { g.scale(1.5, 1.5);
        g.beginPath(); g.rect(-34, -40, 68, 40); fill(WALL); ink(PALE, 0.85, 1.1); g.beginPath(); g.rect(-25, -32, 50, 32); fill('#0a1022'); g.save(); g.beginPath(); g.rect(-25, -32, 50, 32); g.clip(); glow(0, -12, 34 * (0.3 + 0.7 * p.home), 26 * (0.3 + 0.7 * p.home), ORA, 0.3 + 0.4 * p.home); g.restore(); g.beginPath(); g.rect(-25, -32, 50, 32); ink(ORA, 0.8, 1);
        g.beginPath(); g.moveTo(-44, -37); g.quadraticCurveTo(-24, -68, 0, -71); g.quadraticCurveTo(24, -68, 44, -37); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -6; n <= 6; n++) seg(n * 2.6, -69, n * 6.6, -38, PALE, 0.3, 0.6);
        for (const e of [-1, 1]) { path(part(curve(e * 13, -15, e * 7, -22, 0, -9, 10), p.home)); ink(ORA, 0.9, 1.1); } for (let n = 0; n < 2; n++) { const t = mod(now * 0.3 + n / 2, 1); g.beginPath(); g.rect(-25 * t, -16 - 16 * t, 50 * t, 32 * t); ink(ORA, 0.4 * p.home * (1 - t), 0.7); }
      });
      pt(120.5, 209.5, 4.2, ORA, 1, now); pt(159.5, 209.5, 4.2, ORA, 1, now + 1); pt(140, 219, 2.8, LAMP, 0.6 + 0.4 * p.home, now);
      thread(J[0], J[1] - 4, 140, 222, k0 * 1.2, GOLD, 0.5, 0.8, 16);
      mix(J[0], J[1], 3.4 + 1.8 * k0, LAMP, GOLD, k0, 0.6 + 0.4 * k0, now);
      if (k0 > 0.01) at(J[0], J[1] - 1, 0, () => { g.scale(0.9, 0.9); gem(1, k0, now); });
    },
    // 21：地下一粒金种子，根伸到一处处红（痛），芽长成花，地上一片片开过去
    seed({ s, now }) {
      const gr = ramp(s, 0.6, 4.6);
      sky(1); hills(198, L, R, 0.6); ground(200);
      for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (48 + (n >> 1) * 66 + RND[n][0] * 24), y = 212 + RND[n][1] * 44, heal = ramp(gr * 1.5 - Math.abs(x - 200) / 800, 0.25, 0.75);
        path(part(curve(200, 228, lerp(200, x, 0.5), 236 + RND[n][2] * 26, x, y + 3, 18), gr * 1.6 - Math.abs(x - 200) / 1600)); ink(GOLD, 0.6, 1);
        glow(x, y, 20, 13, RED, 0.6 * (1 - heal)); mix(x, y, 3, RED, LAMP, heal, 0.9, now); if (heal < 0.99) for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU + now * 0.4; seg(x + Math.cos(t) * 5, y + Math.sin(t) * 4, x + Math.cos(t) * 8.5, y + Math.sin(t) * 6.5, RED, 0.8 * (1 - heal), 0.9); } if (heal > 0.5) ring(x, y, 6, GOLD, (heal - 0.5) * 1.2, 0.7); }
      // 欢乐：一朵朵花开过去
      for (let n = 0; n < 60; n++) { const x = L + 12 + n * 20.6 + RND[n + 60][0] * 12, y = 204 + RND[n + 60][1] * 58, k = ramp(gr * 1.5 - Math.abs(x - 200) / 760 - RND[n + 60][2] * 0.2, 0.3, 0.7), h = (7 + RND[n + 60][3] * 7) * k; if (k <= 0.01 || Math.abs(x - 200) < 12) continue; seg(x, y, x, y - h, LEAF, 0.8, 0.8); for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + n; mote(x + Math.cos(t) * 2.3 * k, y - h + Math.sin(t) * 2.3 * k, 1.25 * k, n % 3 ? GOLD : WHITE, 0.95); } }
      const top = 200 - 92 * ramp(gr, 0.1, 0.8), sway = Math.sin(now * 0.9) * 2;
      glow(200, 228, 24, 18, GOLD, 0.6); ell(200, 228, 5, 7.4, 0.2); fill(`rgba(${GOLD},0.98)`); ink('255,236,180', 1, 1); seg(198, 222, 201, 234, '150,112,50', 0.8, 0.6);
      if (gr > 0.1) { path(curve(200, 221, 200 + sway, (221 + top) / 2, 200 + sway, top, 14)); ink(LEAF, 0.95, 1.8); for (let n = 0; n < 4; n++) { const y = 196 - n * 22; if (y < top + 8) break; for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200 + sway * 0.6, y); g.quadraticCurveTo(200 + e * 12, y - 14, 200 + e * 24, y - 7); g.quadraticCurveTo(200 + e * 11, y - 2, 200 + sway * 0.6, y); fill('#1b3440'); ink(LEAF, 0.9, 0.9); } } }
      const bl = ramp(gr, 0.75, 1); if (bl > 0.01) { glow(200 + sway, top, 70 * bl, 60 * bl, GOLD, 0.5 * bl); for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU + now * 0.1; ell(200 + sway + Math.cos(t) * 9 * bl, top + Math.sin(t) * 9 * bl, 6.4 * bl, 3 * bl, t); fill(`rgba(${GOLD},0.5)`); ink(GOLD, 0.95, 0.9); } pt(200 + sway, top, 3.6 * bl, GOLD, 1, now); }
    },
    // 22：左边是供桌、灯和香，对着莲座上的光；右边一个人只是愿大家好，光比供桌的灯亮得多
    offer({ s, now }) {
      const w = ramp(s, 1.8, 4.8), X = 286, Y = 204;
      sky(0.9); hills(220, L, R, 0.5); ground(222);
      crowd(228, 264, (x, y, r, n, q) => { if (x < 214) { pt(x, y, r, LAMP, 0.45, now); return; } const k = ramp(w * 1.6 - Math.abs(x - X) / 700 - q * 0.2, 0, 0.5) * cl((250 - Math.abs(x - X)) / 60 + 0.25); thread(X, Y, x, y, k * 1.3, GOLD, 0.4, 0.7, 30 + Math.abs(x - X) * 0.12); pt(x, y, r, LAMP, 0.5 + 0.45 * k, now); mote(x, y, r * 0.45, '255,236,180', k); }, (x, y) => (x > 56 && x < 196 && y < 250) || Math.hypot(x - X, y - Y) < 28);
      // 供桌
      g.beginPath(); g.rect(64, 206, 108, 16); fill(WALL); ink(PALE, 0.85, 1.1); g.beginPath(); g.rect(84, 184, 68, 22); fill(WALL); ink(PALE, 0.85, 1.1); for (let x = 90; x < 150; x += 8) seg(x, 188, x, 203, PALE, 0.18, 0.5);
      for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(118 + n * 7, 184); g.quadraticCurveTo(118 + n * 12, 170, 118 + n * 9.5, 164 + Math.abs(n) * 2.4); g.quadraticCurveTo(118 + n * 5, 174, 118 + n * 7, 184); fill('#22345c'); ink(LAMP, 0.8, 0.9); }
      glow(118, 138, 44, 52, WHITE, 0.6); glow(118, 142, 20, 24, GOLD, 0.7); pt(118, 146, 5.4, GOLD, 0.98, now);
      for (const x of [74, 92]) { ell(x, 205, 5, 2); fill('#1a2747'); ink(GOLD, 0.9, 0.8); flame(x, 203, 2.2, 8, ORA, 1, now, x); glow(x, 199, 11, 11, ORA, 0.4); }
      for (const x of [146, 160]) { ell(x, 205, 5, 2); fill('#1a2747'); ink(GOLD, 0.9, 0.8); flame(x, 203, 2.2, 8, ORA, 1, now, x); glow(x, 199, 11, 11, ORA, 0.4); }
      bowl(118, 202, 0.9, 0.9, FOOD); for (let m = -2; m <= 2; m++) mote(118 + m * 2.4, 197 - (2 - Math.abs(m)) * 1.2, 1.3, m % 2 ? '236,150,170' : WHITE, 0.95);
      for (const x of [104, 132]) { seg(x, 205, x, 192, PALE, 0.8, 0.7); const pts = []; for (let k = 0; k <= 12; k++) pts.push([x + Math.sin(k * 0.7 + now * 1.2 + x) * (1 + k * 0.35), 192 - k * 2.4]); path(pts); ink(PALE, 0.4, 0.7); mote(x, 192, 0.9, ORA, 1); }
      pt(186, 232, 3.8, ORA, 1, now); g.beginPath(); g.arc(186, 232, 7, Math.PI * 0.85, Math.PI * 1.3); ink(ORA, 0.7, 0.9);
      // 只是愿大家好的那一个
      glow(X, Y, 26 + 78 * w, 26 + 78 * w, GOLD, 0.3 + 0.35 * w); for (let n = 0; n < 3; n++) { const t = mod(now * 0.28 + n / 3, 1); ring(X, Y, 9 + t * 60 * w, GOLD, 0.6 * w * (1 - t), 1); }
      for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + now * 0.08; seg(X + Math.cos(t) * 11, Y + Math.sin(t) * 11, X + Math.cos(t) * (15 + 13 * w), Y + Math.sin(t) * (15 + 13 * w), GOLD, 0.75 * w, 0.9); }
      mix(X, Y, 4 + 2.2 * w, LAMP, GOLD, cl(w * 3), 1, now);
    },
    // 23：身后自己的小灯（快乐）被碰倒，一个个朝着右边那片红（痛苦）跑进去
    run({ s, now }) {
      const k = ramp(s, 0.6, 4.8);
      sky(0.6); glow(540, 190, 400, 240, RED, 0.55); ground(196);
      { const q = g.createLinearGradient(214, 0, 420, 0); q.addColorStop(0, `rgba(${RED},0)`); q.addColorStop(1, `rgba(${RED},0.34)`); g.fillStyle = q; g.fillRect(214, 196, R - 214, 200); }
      let i = 0; for (let x = 246; x < R; x += 15, i++) { const far = cl((x - 232) / 70); flame(x + RND[i][0] * 8, 199 + RND[i][1] * 62, 8.5, (12 + 30 * RND[i][2]) * far, RED, 0.85, now, i); }
      for (let n = 0; n < 20; n++) { const inn = n < 7, x0 = inn ? 26 + n * 27 + RND[n][0] * 6 : L + 20 + (n - 7) * 31, y = 212 + ((n * 3) % 7) * 7.4, kk = ramp(k * 1.35 - RND[n][2] * 0.35, 0, 1), x1 = 244 + RND[n][3] * 110 + (inn ? 0 : 70), x = lerp(x0, x1, kk), tip = ramp(kk, 0.02, 0.3);
        // 他的小灯
        at(x0 - 14, y + 6, tip * 1.45, () => { g.scale(1.7, 1.7); path([[-4, 0], [4, 0], [1.4, -1.6], [1.4, -6], [-1.4, -6], [-1.4, -1.6]]); g.closePath(); fill('#1a2747'); ink(ORA, 0.95, 0.8); g.beginPath(); g.ellipse(0, -6, 6, 2.6, 0, 0, Math.PI); g.closePath(); fill('#1a2747'); ink(ORA, 0.95, 0.9); flame(0, -6.5, 2.6, 10 * (1 - tip), ORA, 1 - tip, now, n); glow(0, -11, 14, 14, ORA, 0.6 * (1 - tip)); });
        if (tip > 0.3) { const pts = []; for (let m = 0; m <= 8; m++) pts.push([x0 - 30 + Math.sin(m * 0.9 + now + n) * 2.4, y + 2 - m * 2.6]); path(pts); ink(PALE, 0.45 * tip, 0.7); }
        const run_ = Math.sin(Math.PI * kk); for (let m = 0; m < 3; m++) seg(x - 8 - (18 + m * 10) * (0.4 + run_), y - 3 + m * 2.6, x - 6, y - 3 + m * 2.6, PALE, 0.55 * kk * (0.45 + 0.55 * run_), 0.9);
        mix(x, y - Math.abs(Math.sin(now * 9 + n)) * 2 * run_, 4.2, LAMP, RED, 0.6 * ramp(kk, 0.6, 1), 0.95, now);
      }
    },
    // 24：捧着空碗、被红刺围着、罩在雾里的人；一点金光来了，碗满了，刺断了，雾散了
    friend({ s, now }) {
      const come = ramp(s, 0.4, 2), k = ramp(s, 2, 5.6), F = [200, lerp(96, 172, come)];
      sky(0.3 + 0.7 * k); hills(210, L, R, 0.5); ground(212);
      for (let n = -7; n <= 7; n++) { const x = 200 + n * 66 + (RND[n + 9][0] - 0.5) * 10, y = 222 + (((n % 2) + 2) % 2) * 20, ki = ramp(k * 1.5 - Math.abs(n) * 0.08, 0, 0.55), a = 1 - ki;
        thread(F[0], F[1], x, y + 12, ki * 1.4, GOLD, 0.55, 0.9, 14);
        if (a > 0.01) for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU + now * 0.25 + n, r0 = 9 + 6 * (1 - a), r1 = 18 + 2.4 * Math.sin(now * 5 + m) + 14 * (1 - a); seg(x + Math.cos(t) * r1, y + Math.sin(t) * r1, x + Math.cos(t + 0.3) * r0, y + Math.sin(t + 0.3) * r0, RED, 0.95 * a, 1.5); }
        pt(x, y, 4.4, LAMP, 0.5 + 0.5 * ki, now); bowl(x, y + 14, 1.5, ki);
      }
      glow(F[0], F[1], 46, 46, GOLD, 0.45 * come); for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); ring(F[0], F[1], 8 + t * 34, GOLD, 0.5 * k * (1 - t), 0.9); } pt(F[0], F[1], 5.8, GOLD, come, now);
      // 糊涂：一层层雾
      for (let n = 0; n < 7; n++) glow(L + 120 + n * 180 + Math.sin(now * 0.2 + n) * 40, 196 + (n % 3) * 26, 230, 34, '160,168,190', 0.42 * (1 - k));
    },
    // 25：左边一来一回（受了好处去回报）；右边没人开口，金光自己一直往外给
    unasked({ s, now }) {
      const gv = ramp(s, 2.2, 4.8), A = [36, 228], B = [150, 228], C = [292, 184];
      sky(1); hills(204, L, R, 0.6); ground(206);
      const out = curve(A[0], A[1] - 8, 93, 120, B[0], B[1] - 8, 24), back = curve(B[0], B[1] - 5, 93, 184, A[0], A[1] - 5, 24);
      const head = (pts, c) => { const [x1, y1] = pts[24], [x0, y0] = pts[21], a = Math.atan2(y1 - y0, x1 - x0); path([[x1 - Math.cos(a - 0.5) * 9, y1 - Math.sin(a - 0.5) * 9], [x1, y1], [x1 - Math.cos(a + 0.5) * 9, y1 - Math.sin(a + 0.5) * 9]]); ink(c, 0.95, 1.3); };
      path(out); ink(ORA, 0.7, 1.1); head(out, ORA); path(back); ink(LAMP, 0.7, 1.1); head(back, LAMP);
      const t = mod(now * 0.22 + 0.2, 1); if (t < 0.5) { const [x, y] = out[Math.floor(t * 2 * 24)]; mote(x, y, 3, ORA, 1); glow(x, y, 11, 11, ORA, 0.6); } else { const [x, y] = back[Math.floor((t - 0.5) * 2 * 24)]; mote(x, y, 3, LAMP, 1); glow(x, y, 11, 11, LAMP, 0.6); }
      pt(A[0], A[1], 5, ORA, 1, now); pt(B[0], B[1], 5, LAMP, 1, now);
      for (const [x, y] of [[176, 250], [132, 256], [186, 226], [-30, 240], [-90, 226]]) { pt(x, y, 3, LAMP, 0.7, now); g.beginPath(); g.arc(x, y, 7, Math.atan2(B[1] - y, B[0] - x) - 0.6, Math.atan2(B[1] - y, B[0] - x) + 0.6); ink(LAMP, 0.65, 0.9); }
      // 没人请求
      glow(C[0], C[1], 44 + 40 * gv, 44 + 40 * gv, GOLD, 0.45);
      for (let n = 0; n < 34; n++) { const an = (n / 34) * TAU + RND[n][0] * 0.2, far = n % 3 === 0, d = 62 + RND[n][1] * 52 + (far ? 150 + RND[n][2] * 320 : 0), x = C[0] + Math.cos(an) * d * 1.2, y = 238 + Math.sin(an) * (far ? 20 : 24) + (RND[n][3] - 0.5) * 8; if (x < 204) continue; const pts = curve(C[0], C[1], (C[0] + x) / 2, C[1] - 34, x, y - 3, 20), k = ramp(gv * 1.4 - RND[n][2] * 0.3, 0, 0.6); path(part(pts, k)); ink(GOLD, 0.34, 0.8); flowing(pts, now, '255,240,196', k, 1.7, 2, 0.3, RND[n][0]); pt(x, y, 3.4, LAMP, 0.5 + 0.45 * k, now); mote(x, y, 1.5, '255,236,180', k); }
      for (let n = 0; n < 3; n++) { const tt = mod(now * 0.3 + n / 3, 1); ring(C[0], C[1], 9 + tt * 34, GOLD, 0.5 * gv * (1 - tt), 0.9); }
      pt(C[0], C[1], 6.4, GOLD, 1, now);
    },
    // 26：站在高处的人往几只碗里丢了一点吃的，大家朝他致敬；月亮走过半边天，碗又空了
    meal({ s, now }) {
      const serve = ramp(s, 0.5, 2.2), pass = ramp(s, 3.4, 6.6), A0 = Math.PI * 1.2, A = lerp(A0, Math.PI * 1.8, pass);
      sky(1);
      for (let a = A0; a < A - 0.04; a += 0.05) mote(200 + Math.cos(a) * 196, 170 + Math.sin(a) * 160, 1.1, GOLD, 0.65);
      for (let a = A + 0.12; a < Math.PI * 1.8; a += 0.05) mote(200 + Math.cos(a) * 196, 170 + Math.sin(a) * 160, 0.7, PALE, 0.35);
      moon(200 + Math.cos(A) * 196, 170 + Math.sin(A) * 160, 0.95); hills(194, L, R, 0.6); ground(196);
      g.beginPath(); g.rect(170, 170, 60, 26); fill(WALL); ink(PALE, 0.85, 1.2); for (let x = 177; x < 228; x += 8) seg(x, 174, x, 193, PALE, 0.18, 0.5); g.beginPath(); g.rect(160, 190, 80, 7); fill(WALL); ink(PALE, 0.75, 1);
      const full = serve * (1 - pass), honor = serve * (1 - ramp(pass, 0.5, 1)), G = [200, 160];
      for (let n = 0; n < 5; n++) { const x = 70 + n * 65, y = 236 - Math.abs(n - 2) * 7;
        if (serve > 0.01 && serve < 1) { const pts = curve(G[0], G[1], (G[0] + x) / 2, 150, x, y + 10, 16); for (let m = 0; m < 3; m++) { const [fx, fy] = pts[Math.min(16, Math.floor(mod(serve * 1.6 + m * 0.2, 1) * 17))]; mote(fx, fy, 1.7, FOOD, 0.95); } }
        g.beginPath(); g.arc(x, y, 10, Math.atan2(G[1] - y, G[0] - x) - 0.7, Math.atan2(G[1] - y, G[0] - x) + 0.7); ink(LAMP, 0.85 * honor, 1.1);
        pt(x, y, 4.6, LAMP, 0.5 + 0.45 * full, now); bowl(x, y + 14, 1.7, full * 0.6, FOOD);
      }
      for (let n = 0; n < 3; n++) ring(G[0], G[1], 12 + n * 7 + Math.sin(now * 1.5 + n) * 1.2, LAMP, 0.6 * honor * (1 - n * 0.3), 1);
      glow(G[0], G[1], 30, 30, ORA, 0.35); pt(G[0], G[1], 6, ORA, 1, now);
    },
    // 27：碗一直排到天边，天上也有；金光往每一只碗里流个不停
    endless({ s, now }) {
      const k = ramp(s, 0.4, 3.6), C = [200, 168];
      sky(1); glow(200, 120, 560, 200, GOLD, 0.16 * k);
      for (let n = 0; n < 40; n++) { const x = L + 16 + n * 31 + RND[n][0] * 20, y = -70 + RND[n][1] * 190; if (Math.hypot(x - 200, y - 150) < 60) continue; const pts = curve(C[0], C[1], lerp(C[0], x, 0.4), y + 40, x, y, 22), kk = ramp(k * 1.5 - Math.abs(x - 200) / 900, 0, 0.5); path(part(pts, kk)); ink(GOLD, 0.2, 0.6); flowing(pts, now, '255,240,196', kk, 1.1, 2, 0.2, RND[n][2]); pt(x, y, 1.9, LAMP, 0.7, now); mote(x, y, 0.9, '255,236,180', kk); }
      ground(186); glow(200, 190, 300, 40, GOLD, 0.3 * k);
      for (let r = 0; r < 6; r++) { const y = 196 + r * 8 + r * r * 2.6, gap = 30 + r * 13, z = 0.48 + r * 0.14; for (let x = 200 - Math.ceil(640 / gap) * gap + (r % 2) * gap * 0.5; x < R; x += gap) { const kk = ramp(k * 1.6 - Math.abs(x - 200) / 800 - r * 0.04, 0, 0.5), pts = curve(C[0], C[1], lerp(C[0], x, 0.5), C[1] - 6 + r * 4, x, y + 2, 18); if (kk > 0.01) { path(part(pts, kk)); ink(GOLD, 0.2 + r * 0.02, 0.6); flowing(pts, now, '255,240,196', kk * 0.9, 0.8 + r * 0.16, 2, 0.28, (x * 0.013 + r * 0.3) % 1); } pt(x, y - 6 * z, 1.5 + r * 0.36, LAMP, 0.6 + 0.35 * kk, now); bowl(x, y + 3 * z, z, kk); } }
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.25 + n / 4, 1); ring(C[0], C[1], 8 + t * 46, GOLD, 0.55 * k * (1 - t), 1); }
      glow(C[0], C[1], 44, 44, GOLD, 0.6); pt(C[0], C[1], 6, GOLD, 1, now);
    },
    // 28–30：左边起了三次恶念，脚下就是三层地狱；右边起了信心，毫不费力长出一树果；最后寂天行礼，连左边那个也接到了金线
    ill({ now, p }) {
      const C = [200, 138], X = 92, X2 = 308, soft = p.bow, bad = p.ill * (1 - 0.75 * soft);
      sky(0.9); hills(168, L, R, 0.6); ground(170);
      crowd(190, 264, (x, y, r) => pt(x, y, r, LAMP, 0.4, now), (x, y) => Math.abs(x - 200) < 150 || Math.abs(x - 200) > 380 && false);
      path([[146, 170], [172, 152], [228, 152], [254, 170]]); g.closePath(); fill('#182548'); ink(PALE, 0.8, 1.1); for (let n = 0; n < 9; n++) seg(160 + n * 10, 168, 172 + n * 7, 154, PALE, 0.16, 0.5);
      // 地狱：一层一层往下
      if (p.ill > 0.01) { const deep = 88 * p.ill, pit = () => { g.beginPath(); g.moveTo(X - 30, 171); for (let m = 0; m <= 12; m++) g.lineTo(X - 30 + (m % 2 ? 5 : 0) + m * 0.9, 171 + (deep * m) / 12); g.lineTo(X + 19, 171 + deep); for (let m = 12; m >= 0; m--) g.lineTo(X + 30 - (m % 2 ? 0 : 5) - m * 0.9, 171 + (deep * m) / 12); g.closePath(); }; pit(); fill('#07080f'); g.save(); pit(); g.clip(); for (let n = 0; n < 3; n++) { const yy = 199 + n * 28, a = cl(p.ill * 3 - n) * (1 - 0.7 * soft); glow(X, yy - 4, 40, 18, RED, 0.75 * a); for (let m = -3; m <= 3; m++) flame(X + m * 7.5, yy, 4.6, 13 + 5 * (m & 1) + 3 * RND[n * 7 + m + 3][0], m % 2 ? RED : ORA, a, now, m + n * 3); seg(X - 30, yy, X + 30, yy, RED, 0.5 * a, 0.8); } g.restore(); pit(); ink(RED, 0.75 * p.ill * (1 - 0.6 * soft), 1.1); }
      for (let n = 0; n < 3; n++) { const a = cl(p.ill * 3 - n) * (1 - soft), y0 = 158 - n * 9, pts = [[X + 6, y0], [X + 26, y0 - 6 - n * 3], [X + 34, y0 - 1 - n * 3], [X + 58, y0 - 9 - n * 5]]; path(part(pts.flatMap((q, m) => (m ? [[(pts[m - 1][0] + q[0]) / 2, (pts[m - 1][1] + q[1]) / 2], q] : [q])), cl(p.ill * 3 - n))); ink(RED, 0.95 * a, 1.5); const [ex, ey] = pts[3]; if (a > 0.6) { path([[ex - 7, ey - 1], [ex, ey], [ex - 5, ey + 5]]); ink(RED, a, 1.3); } }
      thread(C[0], C[1], X, 160, soft * 1.2, GOLD, 0.7, 1, 20);
      mix(X, 162, 3.8, LAMP, RED, bad, 0.95, now); if (soft > 0.5) ring(X, 162, 7, GOLD, (soft - 0.5) * 1.4, 0.9);
      // 信心：一树果
      thread(X2, 160, C[0], C[1], p.faith * 1.3, WHITE, 0.6, 0.9, 20);
      for (let n = 0; n < 9; n++) { const k = ramp(p.faith * 1.4 - n * 0.03, 0.15, 0.8), ang = -Math.PI / 2 + (n - 4) * 0.27, len = 58 + (n % 2) * 16 + (n % 3) * 7, pts = curve(X2, 156, X2 + Math.cos(ang) * len * 0.3, 156 - len * 0.6, X2 + Math.cos(ang) * len, 156 + Math.sin(ang) * len, 14); if (k <= 0.01) continue; path(part(pts, k)); ink(LEAF, 0.8, 0.9); const [fx, fy] = pts[14]; pt(fx, fy, 3 * ramp(k, 0.7, 1), GOLD, 0.95, now + n); }
      glow(X2, 110, 60 * p.faith, 60 * p.faith, GOLD, 0.25 * p.faith);
      mix(X2, 162, 3.8, LAMP, WHITE, p.faith, 0.95, now); if (p.faith > 0.3) ring(X2, 162, 7, WHITE, 0.6 * p.faith, 0.8);
      // 大施主
      glow(C[0], C[1], 50 + 26 * soft, 50 + 26 * soft, GOLD, 0.5 + 0.2 * soft);
      for (let n = 0; n < 12; n++) { const t = mod(now * 0.2 + RND[n][0], 1), an = (n / 12) * TAU; mote(C[0] + Math.cos(an) * (9 + t * 40), C[1] + Math.sin(an) * (9 + t * 30), 1.1, '255,240,196', 0.8 * (1 - t)); }
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.25 + n / 3, 1); ring(C[0], C[1], 9 + t * 60, GOLD, 0.5 * soft * (1 - t), 1); }
      pt(C[0], C[1], 6, GOLD, 1, now);
      // 寂天
      if (soft > 0.01) { const y = 226 + 10 * soft; thread(200, y - 5, C[0], C[1] + 10, soft * 1.2, GOLD, 0.55, 0.9, 0); for (const e of [-1, 1]) thread(200, y - 5, C[0] + e * 16, C[1] + 16, soft * 1.2, GOLD, 0.3, 0.7, 0); ell(200, 242, 20, 4); fill('#1a2747'); ink(GOLD, 0.6 * soft, 0.9); pt(200, y, 4.4, GOLD, soft, now); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
