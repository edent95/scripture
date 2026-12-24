// 《道德经》第 1 章的画面：说不出来的道、天地的开端、万物、奥妙和边界、往深处去的门。没有情节，只画经文说的关系。
// 和第 11 章同一套说法：看得见、叫得出名字的（有）= 蓝白线，没有名字的（无、道、奥妙）= 金光。「玄」= 越往里越暗的一圈圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '他叫它「道」', set: 'dao', dur: 5, p: { glow: 1 } },
  { at: '说得出来的道', set: 'dao', dur: 6, p: { glow: 1, said: 1 } },
  { at: '叫得出来的名字', set: 'dao', dur: 6, p: { glow: 1, said: 1, named: 1 } },
  { at: '还没有名字的时候', set: 'world', dur: 6, p: { split: 1 } },
  { at: '有了名字以后', set: 'world', dur: 7, p: { split: 1, things: 1 } },
  { at: '常常不带欲望', set: 'world', dur: 5.5, p: { split: 1, things: 1, inner: 1, edge: 0.3 } },
  { at: '常常带着欲望', set: 'world', dur: 5.5, p: { split: 1, things: 1, inner: 0, edge: 1 } },
  { at: '出自同一个源头', set: 'deep', dur: 6.5, p: { out: 1 } },
  { at: '幽深了又幽深', set: 'deep', dur: 8, p: { out: 1, down: 1 } },
];
const START = { dao: { glow: 0, said: 0, named: 0 }, world: { split: 0, things: 0, inner: 0, edge: 0.75 }, deep: { out: 0, down: 0 } };

const BODY = '#18233f', DARK = '#050914', DEEP = '124,120,200';
// 万物：[哪一种, x, y, 大小]。中间几样一定看得见，两边的给宽屏
const THINGS = [
  ['jar', 244, 190, 0.95], ['tree', 146, 190, 1], ['house', 300, 190, 1], ['hill', 50, 190, 1.1], ['bird', 112, 84, 1], ['moon', 322, 60, 1], ['tree', 364, 191, 0.8], ['bird', 158, 104, 0.7],
  ['hill', 472, 190, 1.1], ['tree', -42, 190, 1.1], ['tree', 566, 190, 1], ['bird', 470, 92, 0.9], ['hill', -160, 190, 1.4], ['bird', -84, 76, 1], ['hill', 650, 190, 1.4], ['house', -250, 190, 1], ['hill', -340, 190, 1.2],
];

const pin = (n) => { const v = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); }; // 0 到 1 的固定乱数
// 三棵不一样的小树，高约 62：枝 [x0,y0,x1,y1,粗]，叶丛的暗底是一圈圈歪的点，叶是短短的一划 [x0,y0,x1,y1]
const SHRUBS = [3, 11, 29].map((seed) => {
  const q = seeded(seed * 101), fork = [(q() - 0.5) * 4, -17 - q() * 4], limbs = [[0, 0, ...fork, 3.4]], clumps = [], leaves = [[], []];
  [[-16, -33, 9], [-7, -47, 9.5], [6, -52, 9], [16, -38, 10], [2, -34, 8]].forEach(([tx, ty, r], n) => {
    const x = tx + (q() - 0.5) * 7, y = ty + (q() - 0.5) * 7, mx = lerp(fork[0], x, 0.5) + (q() - 0.5) * 3, my = lerp(fork[1], y, 0.45); limbs.push([...fork, mx, my, 2.1], [mx, my, x, y, 1.3]);
    clumps.push(Array.from({ length: 9 }, (_, m) => { const t = (m / 9) * TAU, k = r * (0.68 + q() * 0.55); return [x + Math.cos(t) * k * 1.12, y + Math.sin(t) * k * 0.86]; }));
    for (let m = 0; m < 12; m++) { const t = q() * TAU, k = r * Math.sqrt(q()) * 1.15, a = -0.5 + (q() - 0.5) * 2.2, lx = x + Math.cos(t) * k * 1.1, ly = y + Math.sin(t) * k * 0.88; leaves[(m + n) % 2].push([lx, ly, lx + Math.cos(a) * 3, ly + Math.sin(a) * 3]); }
  });
  return { limbs, clumps, leaves };
});

/** 全书共用的房子、树、台子：春秋战国的平民住茅草顶、夯土墙的矮屋；高台是一两层又低又宽的夯土，上面一座平直草顶的亭 */
export const taoFolk = (K) => {
  const { ell, g, fill, ink, path, seg } = K, EARTH = '#4a3b3d', STRAW = '206,176,116', CLAY = '226,182,140', KING = '190,150,240', LEAF = '150,206,186';
  const strokes = (list) => { g.beginPath(); for (const [a, b, c, d] of list) { g.moveTo(a, b); g.lineTo(c, d); } };
  /** 茅草顶：屋檐从 e0 到 e1、高 ye，屋脊从 r0 到 r1、高 yr。u 一根草多粗（1 = 小屋） */
  const thatch = (e0, e1, r0, r1, ye, yr, { u = Math.min(1.9, (ye - yr) / 21), a = 1, body = '#5a4a30', line = STRAW } = {}) => {
    const N = Math.max(8, Math.min(70, Math.round((e1 - e0) / (4.4 * u)))), eave = Array.from({ length: N + 1 }, (_, n) => [lerp(e1, e0, n / N), ye + (n % N ? (pin(n + N) - 0.35) * 3.4 * u : 0)]);
    path([[r0, yr], [r1, yr], ...eave]); g.closePath(); fill(body); ink(line, 0.72 * a, 1.1 * Math.sqrt(u));
    for (let m = 0; m < 3; m++) { const list = []; for (let n = 0; n < N; n++) { const p = (n + 0.25 + pin(n * 3 + m) * 0.5) / N, t0 = m / 3 + pin(n + m * 7) * 0.07, t1 = Math.min(1, t0 + 0.3), X = (t) => lerp(lerp(r0, r1, p), lerp(e0, e1, p), t); list.push([X(t0), lerp(yr, ye, t0), X(t1), lerp(yr, ye, t1)]); } strokes(list); ink(line, (0.5 - m * 0.06) * a, 0.75 * Math.sqrt(u)); }
    for (const t of [0.36, 0.69]) { g.beginPath(); for (let n = 0; n <= N; n++) { const p = n / N, y = lerp(yr, ye, t) + (pin(n * 5 + t * 90) - 0.5) * 1.9 * u, x = lerp(lerp(r0, r1, p), lerp(e0, e1, p), t); n ? g.lineTo(x, y) : g.moveTo(x, y); } ink(line, 0.34 * a, 0.8 * Math.sqrt(u)); }
    seg(r0 - u, yr, r1 + u, yr, line, 0.8 * a, 2.3 * Math.sqrt(u));
  };
  /** 平民的屋：底在原点，墙宽 44、高 28，连草顶宽 64、高 48。门在 x=9，很矮；左边一个小窗洞。lit 屋里的灯 */
  const cottage = (lit = 1, a = 1) => {
    path([[-22.5, 0], [-21.5, -28], [21.5, -28], [22.5, 0]]); g.closePath(); fill(EARTH); ink(CLAY, 0.62 * a, 1.1);
    strokes([[-21, -5, 2, -5.6], [16, -5.2, 21, -5], [-21, -10.6, 3, -10], [16, -10.4, 21, -10.8], [-20.6, -15.6, -13, -15.4], [-4, -15.8, 3, -15.4], [-20.6, -21, 20.6, -20.4]]); ink(CLAY, 0.24 * a, 0.7);
    const door = () => { path([[3.6, 0], [4.2, -10.6], [6.4, -13], [9.6, -13.6], [12.6, -12.4], [14.4, -9.8], [14.8, 0]]); g.closePath(); }, hole = () => { path([[-10.6, -14.6], [-10.2, -16.9], [-8.4, -17.9], [-6.4, -16.8], [-6.5, -14.8], [-8.2, -13.7]]); g.closePath(); };
    for (const f of [door, hole]) { f(); fill('#0b0f1e'); if (lit > 0.02) { f(); fill(`rgba(255,214,136,${cl(0.9 * lit) * a})`); } ink(lit > 0.25 ? GOLD : CLAY, (0.5 + 0.4 * lit) * a, 0.85); }
    thatch(-32, 32, -15, 15, -25, -47, { a });
  };
  /** 小树：根在原点，高约 62。v 三种里的哪一种，a 多亮 */
  const shrub = (v = 0, a = 1, sway = 0, hue = LEAF) => {
    const t = SHRUBS[((Math.round(v) % 3) + 3) % 3]; for (const [x0, y0, x1, y1, w] of t.limbs) seg(x0, y0, x1 + sway * (y1 < -25 ? 1 : 0), y1, '150,136,140', 0.85 * a, w);
    g.save(); g.translate(sway, 0); for (const c of t.clumps) { path(c); g.closePath(); fill('#1c3843'); } t.leaves.forEach((l, n) => { strokes(l); ink(hue, (n ? 0.75 : 0.42) * a, 2.3); }); g.restore();
  };
  /** 一丛叶子：中心 (x, y)，大约 r 大，边上歪歪的，不描圈。seed 换一丛不一样的 */
  const clump = (x, y, r, seed = 0, { hue = LEAF, a = 1, body = '#1c3843' } = {}) => {
    const P = Array.from({ length: 11 }, (_, m) => { const t = (m / 11) * TAU, k = r * (0.78 + pin(seed * 13 + m) * 0.4); return [x + Math.cos(t) * k * 1.12, y + Math.sin(t) * k * 0.86]; });
    g.save(); g.globalAlpha *= a; path(P); g.closePath(); fill(body);
    const N = Math.round(14 + r * 0.9), s = 2 + r * 0.13; for (let m = 0; m < N; m++) { const t = pin(seed + m * 3) * TAU, k = r * Math.sqrt(pin(seed * 7 + m)) * 1.12; ell(x + Math.cos(t) * k * 1.1, y + Math.sin(t) * k * 0.88, s, s * 0.46, (pin(m + seed * 5) - 0.7) * 1.8); fill(`rgba(${hue},${0.4 + 0.45 * pin(m * 11 + seed)})`); }
    g.restore();
  };
  /** 夯土台：上沿 w1 宽、在 y1，下沿 w0 宽、在 y0，中心 x。一道道横线是一层层夯起来的土 */
  const rammed = (x, y0, y1, w0, w1, { body = '#4d3d40', a = 1, step = 6 } = {}) => {
    path([[x - w0 / 2, y0], [x - w1 / 2, y1], [x + w1 / 2, y1], [x + w0 / 2, y0]]); g.closePath(); fill(body); ink(CLAY, 0.9 * a, 1.4);
    const N = Math.max(1, Math.round((y0 - y1) / step)), list = []; for (let n = 1; n < N; n++) { const t = n / N, w = lerp(w0, w1, t) / 2 - 2, y = lerp(y0, y1, t), c = x + (pin(n * 9) - 0.5) * w; list.push([x - w, y, c - 4, y + 0.7], [c + 4, y + 0.3, x + w, y]); } strokes(list); ink(CLAY, 0.3 * a, 0.8);
  };
  /** 台上的亭：几根木柱，平直的草顶，檐下一条紫布（王的颜色）。柱脚在 y0，檐在 y1，w 屋檐多宽 */
  const pavilion = (x, y0, y1, w, { now = 0, posts = [-0.38, 0.38], cloth = 1, h = w * 0.16 } = {}) => {
    for (const p of posts) seg(x + p * w, y0, x + p * w, y1, '176,136,108', 1, Math.max(1.6, w * 0.03));
    if (cloth) { const c = w * 0.41, d = w * 0.07, N = 9; g.beginPath(); g.moveTo(x - c, y1); g.lineTo(x + c, y1); for (let n = N; n >= 0; n--) g.lineTo(x + lerp(-c, c, n / N), y1 + d + (n % 2) * d * 0.35 + Math.sin(now * 2 + n) * d * 0.12); g.closePath(); fill('#4a3a72'); ink(KING, 0.9, 1.1); }
    thatch(x - w / 2, x + w / 2, x - w * 0.36, x + w * 0.36, y1 + 1, y1 - h, { u: Math.max(0.7, w / 110) });
  };
  /** 高台：底中在原点，底宽 124，台面在 -54、宽 98，亭顶约 -120 */
  const dais = (now = 0, roof = 1) => { rammed(0, 0, -25, 128, 118); rammed(0, -25, -54, 108, 98); if (roof) pavilion(0, -54, -102, 112, { now }); };
  /** 单线的屋和树（第 1、4、5、21 章的「万物」）：只描一圈 */
  const hutLine = () => { path([[-21, 0], [-20, -22], [-31, -20], [-24, -30], [-14, -43], [14, -43], [24, -30], [31, -20], [27, -22], [23, -20], [20, -22], [21, 0], [6, 0], [5, -13], [-4, -13], [-5, 0]]); g.closePath(); };
  const hutMarks = () => { strokes([-3, -2, -1, 0, 1, 2, 3].flatMap((n) => [[n * 4, -42, n * 5.6, -34], [n * 6.3 + 1.5, -32, n * 7.6, -24]])); ink(PALE, 0.4, 0.7); seg(-22, -22, 22, -22, PALE, 0.45, 0.7); };
  const treeLine = () => { const C = [[-1, -20], [-13, -17], [-22, -25], [-17, -36], [-20, -45], [-7, -50], [3, -46], [13, -51], [17, -40], [23, -32], [15, -21], [6, -24]]; g.beginPath(); g.moveTo(-2.8, 0); g.lineTo(-1.8, -19.5); for (let n = 1; n < C.length; n++) { const [a, b] = C[n], [c, d] = C[n + 1] ?? [2, -20]; g.quadraticCurveTo(a, b, n + 1 < C.length ? (a + c) / 2 : c, n + 1 < C.length ? (b + d) / 2 : d); } g.lineTo(3, 0); g.closePath(); };
  const treeMarks = () => { strokes([[0, -15, 0, -37], [0, -22, -8, -32], [0, -26, 8, -34], [-11, -28, -13, -31], [10, -27, 13, -31], [-3, -40, -5, -43], [4, -40, 7, -43]]); ink(PALE, 0.45, 0.8); };
  return { thatch, cottage, shrub, clump, rammed, pavilion, dais, hutLine, hutMarks, treeLine, treeMarks };
};

const sets = (K) => {
  const { g, at, fill, ink, light, path, ring, seg, sky } = K;
  const { hutLine, treeLine } = taoFolk(K);
  /** 没有边的金光 */
  const haze = (x, y, r, a) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(255,226,158,${cl(0.9 * a)})`); q.addColorStop(0.3, `rgba(${GOLD},${cl(0.42 * a)})`); q.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const band = (x, y, r, a, wide = 4) => { g.save(); g.translate(x, y); g.scale(wide, 1); haze(0, 0, r, a); g.restore(); };
  /** 一条线画到 k 成 */
  const trace = (pts, k) => { const n = pts.length - 1, t = cl(k) * n; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= n; i++) { if (t >= i) g.lineTo(pts[i][0], pts[i][1]); else { const f = t - (i - 1); if (f > 0) g.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); break; } } };
  const FRAMES = {
    circle: Array.from({ length: 49 }, (_, n) => [Math.sin((n / 48) * TAU) * 36, -Math.cos((n / 48) * TAU) * 36]),
    square: [[-31, -31], [31, -31], [31, 31], [-31, 31], [-31, -31]],
    tri: [[0, -38], [37, 28], [-37, 28], [0, -38]],
  };
  /** 一个想框住它的线框：画到 k 成，画完里面是暗的、空的 */
  const frame = (kind, x, y, k) => { if (k <= 0.005) return; at(x, y, 0, () => { if (k > 0.85) { path(FRAMES[kind]); g.closePath(); g.globalAlpha = ramp(k, 0.85, 1); fill(DARK); g.globalAlpha = 1; } trace(FRAMES[kind], k); ink(LAMP, 0.95, 1.6); }); };

  const SHAPES = {
    hill: () => { path([[-62, 0], [-34, -30], [-22, -23], [0, -52], [20, -28], [32, -35], [62, 0]]); g.closePath(); },
    tree: treeLine,
    house: hutLine,
    jar: () => { const h = 34; g.beginPath(); g.moveTo(-h * 0.16, -h); g.lineTo(h * 0.16, -h); g.lineTo(h * 0.12, -h * 0.82); g.bezierCurveTo(h * 0.5, -h * 0.66, h * 0.36, -h * 0.2, h * 0.1, 0); g.lineTo(-h * 0.1, 0); g.bezierCurveTo(-h * 0.36, -h * 0.2, -h * 0.5, -h * 0.66, -h * 0.12, -h * 0.82); g.closePath(); },
    moon: () => { g.beginPath(); g.arc(0, 0, 11, 0, TAU); },
    bird: () => { g.beginPath(); g.moveTo(-13, 0); g.quadraticCurveTo(-6, -9, 0, -1); g.quadraticCurveTo(6, -9, 13, 0); g.quadraticCurveTo(6, -4, 0, 3); g.quadraticCurveTo(-6, -4, -13, 0); g.closePath(); },
  };
  const MID = { hill: -20, tree: -30, house: -18, jar: -17, moon: 0, bird: -1 };
  /** 一样东西：edge 边线多亮多硬，inner 里面的金光 */
  const thing = (kind, x, y, z, { edge = 0.75, inner = 0, a = 1, now = 0 }) => at(x, y, 0, () => {
    if (a <= 0.01 || z <= 0.02) return;
    g.scale(z, z); const hard = ramp(edge, 0.75, 1);
    if (inner > 0.01) haze(0, MID[kind], 46, 0.5 * inner * a);
    g.globalAlpha = a; SHAPES[kind](); fill(hard > 0.5 ? '#0b1226' : BODY);
    if (inner > 0.01) { SHAPES[kind](); fill(`rgba(255,226,158,${0.82 * inner * (0.88 + 0.12 * Math.sin(now * 1.6 + x))})`); }
    SHAPES[kind](); ink(LAMP, edge, lerp(1.2, 2.6, hard));
    if (kind === 'hill') for (let n = 1; n < 4; n++) seg(-n * 9, -52 + n * 13, -n * 9 - 8, -52 + n * 13 + 10, PALE, 0.35 * edge * (1 - inner), 0.6);
    g.globalAlpha = 1;
  });

  return {
    dao({ now, p }) {
      sky(0.55);
      const breath = 0.9 + 0.1 * Math.sin(now * 1.5), up = ease((p.said - 0.5) / 0.5), y = lerp(142, 52, up), big = lerp(1, 1.35, p.named);
      // 它没有边：光一直铺到看不见的地方
      band(200, y, 110 * big, 0.4 * p.glow * breath, 5);
      // 说出来的、叫出来的：一个个线框，框里是空的
      frame('circle', 200, 150, p.said / 0.6);
      frame('square', 92, 152, p.named / 0.6);
      frame('tri', 308, 154, (p.named - 0.25) / 0.6);
      haze(200, y, 96 * big * p.glow, p.glow * breath); light(200, y, 5 * p.glow, GOLD, p.glow);
      for (let n = 0; n < 3; n++) ring(200, y, (20 + n * 13) * big + Math.sin(now * 1.2 + n) * 2, GOLD, p.glow * (0.34 - n * 0.1), 0.8);
    },
    world({ now, p }) {
      const H = 190, sp = p.split, breath = 0.9 + 0.1 * Math.sin(now * 1.5);
      sky(0.9 * sp);
      // 还没有名字：只有光，没有线。然后一条线从中间往两边开出去，上面是天，下面是地
      band(200, lerp(140, H, sp), lerp(150, 70, sp), lerp(0.75, 0.3, sp) * breath, 4);
      const gnd = ramp(sp, 0.35, 1); if (gnd > 0.01) { g.globalAlpha = gnd; g.fillStyle = '#111a33'; g.fillRect(L, H, R - L, 500); g.globalAlpha = 1; for (let n = 1; n < 6; n++) seg(L, H + n * n * 2.8, R, H + n * n * 2.8, PALE, gnd * (0.2 - n * 0.025), 0.6); }
      const w = ease(sp / 0.8) * 640; if (w > 1) seg(200 - w, H, 200 + w, H, LAMP, 0.85, 1.3);
      const dim = 1 - 0.8 * ramp(p.edge, 0.75, 1);
      // 有了名字：一样一样从那一点出来
      THINGS.forEach(([kind, x, y, z], n) => {
        const k = ease(p.things * 9.4 - Math.min(n, 8) * 0.9 - Math.max(0, n - 8) * 0.15); if (k <= 0.005) return;
        const tx = lerp(200, x, k), ty = lerp(H, y, k);
        if (k < 0.995) seg(200, H, tx, ty + MID[kind] * z * k, GOLD, 0.6 * Math.sin(Math.PI * k), 0.8);
        thing(kind, tx, ty, z * k, { edge: p.edge, inner: p.inner, now });
      });
      haze(200, H, lerp(120, 44, sp) * (1 + 0.5 * p.inner), dim * breath); light(200, H, 4.5, GOLD, dim);
    },
    deep({ s, now, p }) {
      const cx = 200, cy = 146, o = p.out, d = p.down, breath = 0.9 + 0.1 * Math.sin(now * 1.5);
      sky(0.45 * (1 - d));
      g.save(); const z = lerp(1, 7, ease(d)); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
      // 两样从同一个源头出来：左边是没有名字的光，右边是有名字的东西
      for (const e of [-1, 1]) for (let n = -2; n <= 2; n++) {
        const k = ramp(o, 0.2, 0.75), c = e < 0 ? GOLD : LAMP, pt = (t) => [cx + e * (30 + 54 * t), cy + n * 2.6 + Math.sin(t * 7) * 6 * Math.sin(Math.PI * t)];
        if (k <= 0.01) continue;
        trace(Array.from({ length: 25 }, (_, m) => pt(m / 24)), k); ink(c, 0.8, 1);
        for (let m = 0; m < 3; m++) { const t = ((now * 0.28 + m / 3 + n * 0.13) % 1 + 1) % 1; if (t < k) { const [x, y] = pt(t); g.beginPath(); g.arc(x, y, 1.5, 0, TAU); fill(`rgba(${c},${0.9 * Math.sin(Math.PI * t)})`); } }
      }
      const end = ramp(o, 0.5, 1);
      band(40, cy, 70, 0.3 * end * breath, 4); haze(80, cy, 58 * end, end * breath); light(80, cy, 4.5 * end, GOLD, end);
      for (const [kind, x, y, q, a] of [['hill', 346, 138, 0.68, 1], ['tree', 314, 190, 0.72, 1], ['house', 356, 192, 0.7, 1], ['bird', 316, 92, 0.75, 1], ['hill', 440, 160, 0.6, 0.6], ['tree', 492, 170, 0.6, 0.5], ['house', 540, 166, 0.55, 0.4]]) thing(kind, x, y, q * lerp(0.6, 1, end), { edge: 0.85, a: a * end, now });
      // 源头：一口暗的、往里一圈比一圈深的地方（玄）
      const src = ramp(o, 0, 0.3); g.beginPath(); g.arc(cx, cy, 30 * src, 0, TAU); fill('#03050d');
      for (let n = 0; n < 4; n++) ring(cx, cy, (30 - n * 7) * src + Math.sin(now * 1.1 + n) * 0.6, DEEP, src * (0.85 - n * 0.17), n ? 0.8 : 1.5);
      if (src > 0.5) { g.beginPath(); g.arc(cx, cy, 33, Math.PI * 0.6, Math.PI * 1.4); ink(GOLD, 0.7 * end, 1.1); g.beginPath(); g.arc(cx, cy, 33, -Math.PI * 0.4, Math.PI * 0.4); ink(LAMP, 0.7 * end, 1.1); }
      g.restore();
      if (d <= 0.005) return;
      // 幽深了又幽深：掉进那口暗里，一圈一圈往里
      g.fillStyle = `rgba(4,6,15,${ramp(d, 0.1, 0.6)})`; g.fillRect(L, -400, R - L, 1100);
      const T = ramp(d, 0.12, 0.6), f = (now * 0.22) % 1;
      for (let n = 0; n < 12; n++) { const r = 9 * 1.42 ** (n + f); ring(cx, cy, r, DEEP, T * 0.85 * cl(1 - r / 430) * cl((n + f) / 1.5), 0.8 + r / 110); }
      // 最里面是一道门：门框是线，门里是光，奥妙从门里出来
      const gate = ramp(s, 2.6, 5.5) * d; if (gate <= 0.01) return;
      for (let n = 0; n < 64; n++) { const t = (now * 0.13 + ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1)) % 1, a = n * 2.399 + Math.sin(n * 7.1) * 0.8, x = cx + Math.cos(a) * (12 + t * 330) * 1.35, y = cy + 2 + Math.sin(a) * (12 + t * 250); g.beginPath(); g.arc(x, y, 0.8 + 1.7 * t, 0, TAU); fill(`rgba(255,226,158,${gate * 0.9 * Math.sin(Math.PI * t)})`); }
      at(cx, cy + 26, 0, () => {
        const q = lerp(0.55, 1.15, gate); g.scale(q, q);
        haze(0, -24, 74, gate * breath);
        g.beginPath(); g.rect(-13, -46, 26, 46); fill(`rgba(255,226,158,${0.92 * gate})`);
        path([[-13, 0], [13, 0], [34, 26], [-34, 26]]); g.closePath(); { const v = g.createLinearGradient(0, 0, 0, 26); v.addColorStop(0, `rgba(${GOLD},${0.5 * gate})`); v.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = v; g.fill(); }
        for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 16 - 3, -50, 6, 50); fill(BODY); ink(LAMP, gate, 1.3); }
        g.beginPath(); g.rect(-25, -57, 50, 7); fill(BODY); ink(LAMP, gate, 1.3);
      });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
