// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 17 章故事版的画面：玛拿西两边的地、西罗非哈的五个女儿、赶不走的城、约瑟家去砍树林。
// 光的颜色全照 joshua-1.js；西罗非哈的女儿们 DAUGHTER 淡粉。约瑟家 = 以法莲、玛拿西两色（TRIBE）。
//
// ── landProps(K)：第 17–24 章共用（在 joshuaProps(K) 上面加）──
//   terrain(now, view, { lit, tint, sub, marks, houses, sea, haze })  从高处斜看整片地：一道道山梁、左右的海和约旦河，分到的地一块块亮起来。
//       view = VIEWS.south（站在南边朝北）| east（站在河东朝西）| sea（从海上朝东）| north（从北边朝南），也可以自己给 { az, l: [a, b], d: [a, b], top, amp }
//       lit = { 支派: 0–1 }（TRIBE 的名字，另有 reuben gad emanasseh judah simeon joshua leshem），返回 P(x, y, 高) → [X, Y, 大小]；x 0 西 1 东，y 0 南 1 北
//   shiloh(now, { k, open, dim })     示罗：山地里的会幕，从门口看；返回镜头 V；yard(now, …) 从高处看带院子的
//   lots(x, y, k, c, t, now)          抽签的陶罐，t 0–1 一颗带颜色的石子出来，落在罐前
//   sheet(x, y, k, done)              摊平的一张皮卷，没有木轴，写了几成
//   wood(x, y, h, i, a)               树林里的一棵树（橡树一类，树冠不圆）；stump(x, y, k)；log(x, y, k, rot)
//   hamlet(x, y, k, now, lit, c)      几间泥砖平顶屋；vines(x, y, k, a) 葡萄架；plot(x, y, k, now, a, c, i) 一小块地：屋、田、树
//   mob(cx, cy, rx, ry, n, c, { to: [x, y], go })  散开的一群人，可以走过去；帐棚用 camp(now, list, { lit })
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { ELEAZAR, FOE, MUD, STONE, TRIBE, WOOD, joshuaProps } from './joshua-1.js';

export const DAUGHTER = '250,196,220', LEAF = '150,206,160', EARTHY = '226,186,112';
const RND = (() => { const r = seeded(1717); return Array.from({ length: 2000 }, () => r()); })();
const G = (v, m, w) => Math.exp(-(((v - m) / w) ** 2)), SS = (v, a, b) => { const q = cl((v - a) / (b - a)); return q * q * (3 - 2 * q); };

// ── 这片地大概的样子（不是测量图）：西边是海，中间一道山脊，东边是约旦河的低谷，再过去又是高地 ──
const coast = (y) => 0.04 + 0.24 * y - 0.055 * G(y, 0.71, 0.022);
const RIVER = (y) => 0.665 + 0.008 * Math.sin(y * 40);
const inSalt = (x, y) => ((x - 0.67) / 0.034) ** 2 + ((y - 0.23) / 0.12) ** 2 < 1, inLake = (x, y) => ((x - 0.668) / 0.03) ** 2 + ((y - 0.8) / 0.034) ** 2 < 1;
const height = (x, y) => {
  const c = coast(y); if (x < c || inSalt(x, y) || inLake(x, y)) return 0;
  const gap = 1 - 0.97 * G(y - (x - 0.45) * -0.16, 0.685, 0.032) * (x < 0.7 ? 1 : 0), spine = G(x, 0.46, 0.125) * (0.82 + 0.13 * Math.sin(y * 21) + 0.06 * Math.sin(y * 47 + x * 9)), carmel = 0.42 * G(x - (y - 0.7) * -0.6, 0.29, 0.06) * G(y, 0.665, 0.03), tabor = 0.34 * G(x, 0.52, 0.018) * G(y, 0.735, 0.014), hermon = 1.1 * G(x, 0.76, 0.06) * G(y, 1.03, 0.06), out = SS(x, 0.72, 0.8) * (0.6 + 0.08 * Math.sin(y * 26));
  const south = 1 - 0.65 * SS(0.12 - y, 0, 0.14), v = Math.max(spine * gap * south * (y > 0.7 ? 0.62 : 1), out, 0.03) + carmel + tabor + hermon + 0.035 * Math.sin(x * 61 + y * 23) * Math.sin(y * 71) * SS(x, c, c + 0.2);
  return Math.max(0.015, v * SS(x, c, c + 0.16));
};
export const regionAt = (x, y) => {
  if (x < coast(y)) return 'sea'; if (inSalt(x, y) || inLake(x, y)) return 'lake'; const w = 0.012 * Math.sin(x * 38 + y * 11);
  if (y < -0.06 || y > 1.04) return null; if (x > RIVER(y)) { if (x > 0.93) return null; return y + w < 0.2 ? null : y + w < 0.37 ? 'reuben' : y + w < 0.6 ? 'gad' : 'emanasseh'; }
  const v = y + w; if (y > 0.955 && x > 0.55) return 'leshem'; if (v < 0.39) return v < 0.17 && x > 0.24 && x < 0.52 ? 'simeon' : 'judah'; if (v < 0.455) return x > 0.43 ? 'benjamin' : v < 0.45 ? 'dan' : 'ephraim'; if (v < 0.54) return ((x - 0.46) / 0.026) ** 2 + ((y - 0.5) / 0.02) ** 2 < 1 ? 'joshua' : 'ephraim'; if (v < 0.655) return 'manasseh';
  if (x < 0.325 + (y - 0.7) * 0.25) return v < 0.99 ? 'asher' : null; if (v < 0.735 && x > 0.47) return 'issachar'; if (v < 0.79 && x < 0.52) return 'zebulun'; return 'naphtali';
};
export const LANDS = { ...TRIBE, emanasseh: TRIBE.manasseh, joshua: GOLD, leshem: TRIBE.dan };
export const VIEWS = {
  south: { az: 'S', l: [-0.12, 1.12], d: [-0.1, 1.12], top: 92, amp: 58, c: 1.5 },
  east: { az: 'E', l: [0.02, 1.02], d: [0.02, 1.02], top: 100, amp: 58, c: 1.1 },
  sea: { az: 'W', l: [0.12, 1.0], d: [0.06, 1.0], top: 96, amp: 60, c: 1.2 },
  north: { az: 'N', l: [-0.1, 1.1], d: [-0.12, 1.02], top: 96, amp: 58, c: 1.4 },
};
const MESH = new Map(), rgb = (c) => c.split(',').map(Number);

export function landProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, J = joshuaProps(K), { T, box, fade, fire, haze, one, quad, shape } = J;

  const to = { S: (l, d) => [l, d], N: (l, d) => [1 - l, 1 - d], E: (l, d) => [1 - d, l], W: (l, d) => [d, 1 - l] }, from = { S: (x, y) => [x, y], N: (x, y) => [1 - x, 1 - y], E: (x, y) => [y, 1 - x], W: (x, y) => [1 - y, x] };
  function mesh(view, sub) {
    const key = JSON.stringify(view) + (sub ? sub.name : ''); if (MESH.has(key)) return MESH.get(key);
    const { az, l: [l0, l1], d: [d0, d1], top, amp, c = 1.4, bottom = 296 } = view, qf = 1 / (1 + c), lm = (l0 + l1) / 2, wid = 400 / (l1 - l0) / (1 / (1 + c * 0.42));
    const proj = (l, d, h) => { const q = 1 / (1 + (c * (d - d0)) / (d1 - d0)), y = lerp(top, bottom, (q - qf) / (1 - qf)); return [200 + (l - lm) * wid * q, y - h * amp * q * (1.05 + c * 0.35), q]; };
    const ROWS = 40, COLS = 168, half = 640 / (wid * qf), rows = [], reg = (x, y) => (sub && sub(x, y)) || regionAt(x, y);
    for (let j = 0; j <= ROWS; j++) { const u = j / ROWS, d = d0 + (d1 - d0) * u ** 1.25, r = []; for (let i = 0; i <= COLS; i++) { const l = lm + ((i / COLS) * 2 - 1) * half, [x, y] = to[az](l, d); r.push([...proj(l, d, height(x, y)), x, y]); } rows.push(r); }
    const cut = (r) => { const q = []; r.forEach((p, i) => { const n = reg(p[3], p[4]); if (!q.length || q.at(-1).n !== n) q.push({ n, i0: i, i1: i }); else q.at(-1).i1 = i; }); return q; };
    const cuts = rows.map(cut), out = []; for (let j = ROWS - 1; j >= 0; j--) {
      const a = rows[j], b = rows[j + 1], A = cuts[j], B = cuts[j + 1], runs = [];
      // 上下两排按次序对上同一块地，边界就斜着连过去；只有一排才有的地收成一个尖，不会一格一格像楼梯
      const n = A.length, m = B.length, D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0)); for (let p = n - 1; p >= 0; p--) for (let q = m - 1; q >= 0; q--) D[p][q] = A[p].n === B[q].n ? D[p + 1][q + 1] + 1 : Math.max(D[p + 1][q], D[p][q + 1]);
      // 两排都有对不上的地：那一小截照格子一段段画
      const cells = (i0, i1) => { let cur = null; for (let i = i0; i < i1; i++) { const r = reg((a[i][3] + b[i + 1][3]) / 2, (a[i][4] + b[i + 1][4]) / 2); if (!cur || cur.n !== r) { cur = { n: r, i0: i, i1: i + 1, cell: 1 }; runs.push(cur); } else cur.i1 = i + 1; } for (const r of runs) if (r.cell) { r.near = a.slice(r.i0, r.i1 + 1); r.far = b.slice(r.i0, r.i1 + 1); r.cell = 0; } };
      let p = 0, q = 0, ap = [], bq = []; const flush = () => { if (ap.length && bq.length) cells(Math.min(ap[0].i0, bq[0].i0), Math.min(COLS, Math.max(ap.at(-1).i1, bq.at(-1).i1) + 1)); else { for (const r of ap) runs.push({ n: r.n, near: a.slice(r.i0, r.i1 + 2), far: [b[q < m ? B[q].i0 : COLS]] }); for (const r of bq) runs.push({ n: r.n, near: [a[p < n ? A[p].i0 : COLS]], far: b.slice(r.i0, r.i1 + 2) }); } ap = []; bq = []; };
      while (p < n || q < m) { if (p < n && q < m && A[p].n === B[q].n && D[p][q] === D[p + 1][q + 1] + 1) { flush(); runs.push({ n: A[p].n, near: a.slice(A[p].i0, A[p].i1 + 2), far: b.slice(B[q].i0, B[q].i1 + 2) }); p++; q++; } else if (p < n && (q >= m || D[p + 1][q] >= D[p][q + 1])) ap.push(A[p++]); else bq.push(B[q++]); } flush();
      out.push({ j, d0: d0 + (d1 - d0) * (j / ROWS) ** 1.25, d1: d0 + (d1 - d0) * ((j + 1) / ROWS) ** 1.25, runs, fade: j / ROWS });
    }
    const deco = []; for (let n = 0; n < 420; n++) { const x = 0.05 + RND[n] * 0.86, y = RND[n + 500] * 1.0, r = reg(x, y); if (!r || r === 'sea' || r === 'lake') continue; const [l, d] = from[az](x, y), [X, Y, q] = proj(l, d, height(x, y)); deco.push({ n, r, d, X, Y, q }); }
    const m = { out, proj, deco, P: (x, y, h = 0) => { const [l, d] = from[az](x, y); return proj(l, d, height(x, y) + h); }, depth: (x, y) => from[az](x, y)[1] }; MESH.set(key, m); return m;
  }
  const mixC = (a, b, k) => a.map((v, n) => Math.round(lerp(v, b[n], k)));
  const terrain = (now, view, { lit = {}, tint = {}, sub = null, marks = [], houses = 1, dark = 1 } = {}) => {
    const M = mesh(view, sub), base = [36, 48, 60], half = (n) => cl(lit[n] ?? 0);
    for (const row of M.out) {
      for (const run of row.runs) {
        const { n, near, far } = run; path(far.map((p) => [p[0], p[1]])); for (let i = near.length - 1; i >= 0; i--) g.lineTo(near[i][0], near[i][1] + 1.2); g.closePath();
        if (n === 'sea' || n === 'lake') { const c = mixC([28, 66, 116], [22, 40, 78], row.fade * 0.6); fill(`rgb(${c})`); path(near.map((p, i) => [p[0], p[1] + Math.sin(i * 1.3 + now * 1.1 + row.j) * 0.8])); ink('170,200,244', 0.34, 0.9); continue; }
        const k = half(n), C = rgb(tint[n] ?? LANDS[n] ?? '120,130,140'), sh = 0.86 + 0.14 * Math.sin(row.j * 1.7), c = mixC(mixC(base, [26, 34, 58], row.fade * 0.55).map((v) => v * sh * dark), C, 0.56 * k * (0.92 + 0.08 * Math.sin(row.j * 2.3))); fill(`rgb(${c})`);
        path(far.map((p) => [p[0], p[1]])); ink(k > 0.02 ? mixC([150, 170, 206], C.map((v) => Math.min(255, v + 24)), k).join(',') : '150,170,206', 0.2 + 0.4 * k, 0.9);
      }
      if (view.az === 'E' || view.az === 'W') { const dR = view.az === 'E' ? 1 - 0.665 : 0.665; if (dR >= row.d0 && dR < row.d1) { const P = []; for (let y = -0.02; y <= 1.02; y += 0.02) if (!(y > 0.12 && y < 0.34) || 1) P.push(M.P(RIVER(y), y, 0)); path(P); ink('40,96,168', 1, 5); path(P); ink(LAMP, 0.75, 1.1); } }
      else { const P = [], y0 = view.az === 'S' ? row.d0 : 1 - row.d1, y1 = view.az === 'S' ? row.d1 : 1 - row.d0; if (y1 > 0.33 && y0 < 1) { for (let m = 0; m <= 4; m++) { const y = lerp(y0, y1, m / 4); P.push(M.P(RIVER(y), y, 0)); } path(P); ink('40,96,168', 1, 5 * P[0][2] + 1); path(P); ink(LAMP, 0.75, 1); } }
      if (houses) for (const o of M.deco) if (o.d >= row.d0 && o.d < row.d1) { const k = half(o.r); if (k < 0.05) continue; const z = 5.2 * o.q + 1.2, v = cl(k * 2.2 - RND[o.n + 900] * 1.2); if (v <= 0) continue; if (o.n % 3) { box(o.X - z * 0.6, o.Y - z, z * 1.2, z, '#3a3246', MUD, 0.9 * v, 0.8); box(o.X - z * 0.2, o.Y - z * 0.66, z * 0.42, z * 0.5, `rgba(255,214,136,${(0.75 + 0.2 * Math.sin(now * 1.4 + o.n)) * v})`); } else { seg(o.X, o.Y, o.X, o.Y - z * 0.6, WOOD, 0.9 * v, 1); ell(o.X, o.Y - z * 0.9, z * 0.62, z * 0.46); fill(`rgba(58,112,86,${v})`); ink(LEAF, 0.7 * v, 0.7); } }
      for (const m of marks) { const d = M.depth(m.x, m.y); if (d >= row.d0 && d < row.d1) { const [X, Y, q] = M.P(m.x, m.y); m.draw(X, Y, q); } }
    }
    { const P = M.out.at(-1).runs.flatMap((r) => r.near.map((p) => [p[0], p[1]])); path(P); g.lineTo(P.at(-1)[0], 700); g.lineTo(P[0][0], 700); g.closePath(); fill(view.az === 'W' ? '#1a3e70' : '#222d3a'); }
    return M.P;
  };

  // ── 示罗 ──
  const front = { x: 200, y: 226, k: 9.6 };
  const shiloh = (now, { day: k = 0.35, at: [x, y] = [front.x, front.y], z = front.k, screen = 1, altar = 1, tops = [110, 126, 104] } = {}) => { J.day(k); J.highland(now, 176, { tops, near: 0 }); const V = T.frontView({ x, y, k: z }); T.shrine(V, now, { screen }); if (altar) T.altar(T.near({ x: x + 128, y: y + 14, k: z * 1.5 }), 0, 0, now, { poles: 0, fire: 0.6 }); return V; };
  const yard = (now, { x = 200, y = 206, k = 3, set = 1, day: d = 0.4 } = {}) => { J.day(d); J.highland(now, 168, { tops: [100, 118, 96], near: 0 }); const V = T.courtView({ x, y, k }), q = set * 4, so = (n) => (q - n < 0.06 ? 0 : cl(q - n)); T.court(V, now, { north: so(0), west: so(0.6), south: so(1.4), east: so(2.2), gate: so(3), inner: () => { T.altar(V, 78, 25, now, { fire: ramp(set, 0.9, 1) }); T.shrine(V.shift(18, 20), now, { screen: 1 }); } }); return V; };
  /** 抽签：一只陶罐，一颗石子跳出来落在罐前 */
  const lots = (x, y, k, c = GOLD, t = 0, now = 0) => { J.lots(x, y, k); if (t > 0) { const q = ease(cl(t)), X = x + 38 * k * q, Y = lerp(y - 46 * k, y - 1, q) - Math.sin(Math.PI * q) * 26 * k; haze(X, Y, 30 * k, 22 * k, 1.1 * cl(t * 2), c); ell(X, Y, 7 * k, 5 * k); stoneOf(X, Y, k, c); } };
  /** 抽签的石子：整颗是那一支的颜色 */
  const stoneOf = (X, Y, k, c, a = 1) => { shape([[X - 7 * k, Y + 1 * k], [X - 7 * k, Y - 5 * k, X - 1 * k, Y - 5.4 * k], [X + 7 * k, Y - 5 * k, X + 7.4 * k, Y + 0.6 * k], [X + 5 * k, Y + 5 * k, X - 1 * k, Y + 4.6 * k], [X - 6 * k, Y + 4.6 * k, X - 7 * k, Y + 1 * k]]); g.closePath(); fill(`rgba(${c},${0.9 * a})`); ink('255,248,232', 0.9 * a, 1); };

  // ── 帐棚 ──
  /** 黑山羊毛织的长帐棚：低、长、顶平缓下垂，两边斜到地，前面掀开，几根木杆撑着，绳子拉到地上的木桩 */
  const longTent = (x, y, k, lit = 0.6, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const lw = Math.max(1, 0.8 / k), GT = '188,164,150'; haze(0, -10, 74, 26, 0.7 * lit); for (const [p, q, u, v] of [[-46, -17, -74, 2], [48, -17, 76, 3]]) { seg(p, q, u, v, GT, 0.75, lw * 0.8); seg(u * 0.988, v - 4, u * 1.006, v + 1.5, WOOD, 1, lw * 1.5); }
    shape([[-66, 1], [-54.6, -11.1, -40.5, -22.1], [-19.1, -22.7, 1, -27], [21.1, -22.7, 42.5, -22.1], [56.6, -11.1, 68, 1]]); g.closePath(); fill('#4a3c46'); ink(GT, 1, lw * 1.2);
    { const D = () => { shape([[-17, 1], [-15, -16], [-2, -18, 10, -16], [15, -17, 21, -15], [23, 1]]); g.closePath(); }, q = g.createLinearGradient(0, -20, 0, 2); D(); fill('#120f1a'); q.addColorStop(0, `rgba(170,108,62,${0.7 * lit})`); q.addColorStop(1, `rgba(255,210,134,${0.95 * lit})`); D(); g.fillStyle = q; g.fill(); } for (const p of [-15, 3, 21]) seg(p, 1, p, -20, WOOD, 1, lw * 1.5);
    for (const e of [-1, 1]) for (let n = 0; n < 5; n++) seg(e * (26 + n * 7), -19 + n * 2.4, e * (28 + n * 8), 0, GT, 0.32, lw * 0.7); for (let n = -3; n <= 3; n++) seg(n * 9 + 2, -22.4, n * 10 + 2, -18.6, GT, 0.35, lw * 0.7);
  }));
  const tents = (now, list, { lit = 0.6 } = {}) => list.forEach(([x, y, k], n) => longTent(x, y, k, typeof lit === 'function' ? lit(n) : lit));
  J.T = T; T.longTent = longTent;

  // ── 城：歪歪斜斜的土丘上一圈泥砖墙，里面高高低低的平顶屋，城门偏在一边。用法同 joshua-1 的 city / tell（塌的城照旧用原来的）──
  const tell0 = J.tell, HS2 = [[-92, 24, 16], [-70, 30, 30], [-44, 24, 20], [-22, 30, 40], [6, 24, 26], [28, 32, 46], [58, 24, 24], [80, 26, 34]];
  const wallCity = (x, y, k, now, { lit = 0.7, open = 0, ruin = 0, windows = ['255,206,122'] } = {}) => { if (ruin) return tell0(x, y, k, now, { ruin, lit }); at(x, y, 0, () => {
    g.scale(k, k); const lw = Math.max(1, 0.75 / k), sd = Math.abs(Math.round(x * 7 + y * 3)); shape([[-168, 8], [-140, -4, -124, -16], [-114, -30, -96, -30], [100, -30], [120, -26, 132, -12], [150, 4, 178, 9], [40, 16, -168, 8]]); g.closePath(); fill('#34303c'); for (let n = 0; n < 26; n++) { const u = RND[n + sd % 300] * 2 - 1, v = RND[n + 40 + sd % 300], px = u * (108 + v * 40), py = -26 + v * 32; ell(px, py, 3 + RND[n + 90] * 4, 2 + RND[n + 120] * 2, u); fill(n % 2 ? '#453d48' : '#3e4354'); }
    HS2.forEach(([q, w, h], n) => { const H = h + 26 + RND[(sd + n) % 1500] * 10; box(q - w / 2, -30 - H, w, H, ['#3c3346', '#443848', '#362f42'][n % 3], MUD, 0.8, lw * 0.9); seg(q - w / 2 - 1, -30 - H, q + w / 2 + 1, -30 - H, MUD, 1, lw * 1.5); const c = windows[n % windows.length], v = cl(lit * 1.6 - RND[(sd + n + 20) % 1500] * 0.6), wx = q + (RND[(sd + n + 50) % 1500] - 0.5) * w * 0.4; box(wx - 2.6, -30 - H + 8, 5.2, 6.4, v > 0.02 ? `rgba(${c},${v * (0.84 + 0.14 * Math.sin(now * 1.3 + n))})` : '#0c1022'); haze(wx, -30 - H + 11, 19, 14, 0.7 * v, c); });
    const P = [[-106, -30], [-108, -58], [-74, -60], [-73, -56], [-40, -57], [-39, -62], [-8, -61], [-7, -57], [38, -58], [39, -63], [72, -61], [73, -57], [108, -59], [106, -30]]; path(P); g.closePath(); fill('#4a3b4a'); ink(MUD, 1, lw * 1.4); for (let r = 1; r < 4; r++) { seg(-106, -30 - r * 7, 106, -30 - r * 7, MUD, 0.22, lw * 0.6); for (let e = -100 + (r % 2) * 10; e < 104; e += 20) seg(e, -30 - r * 7, e, -23 - r * 7, MUD, 0.18, lw * 0.6); }
    box(-40, -64, 14, 38, '#574656', MUD, 1, lw * 1.2); box(-8, -65, 14, 39, '#574656', MUD, 1, lw * 1.2); box(-26, -54, 18, 28, '#0a0d1a', MUD, 1, lw); if (open > 0) box(-26, -53, 18, 27, `rgba(255,206,122,${0.75 * open})`); for (const e of [0, 1]) { const w = lerp(9, 2.6, open); box(e ? -8 - w : -26, -52, w, 26, '#5c4028', WOOD, 1, lw * 0.9); } box(-29, -57, 24, 4.5, '#6a4a2e', WOOD, 1, lw * 0.9); shape([[-26, -26], [-8, -26], [2, -10, 12, 10], [-26, 11], [-30, -6, -26, -26]]); g.closePath(); fill('#544a54');
  }); };
  /** 城门口（门槛下面路的尽头） */
  const gateOf = (x, y, k) => [x - 14 * k, y + 8 * k];
  J.city = J.tell = wallCity;

  // ── 树林、屋、田 ──
  const wood = (x, y, h, i = 0, a = 1) => fade(a, () => { const r = (m) => RND[(i * 7 + m) % 2000], w = h * (0.34 + r(0) * 0.12); seg(x, y, x + h * 0.02, y - h * 0.5, '104,74,52', 1, h * 0.1); seg(x, y - h * 0.34, x - w * 0.5, y - h * 0.56, '104,74,52', 1, h * 0.05); seg(x, y - h * 0.38, x + w * 0.55, y - h * 0.6, '104,74,52', 1, h * 0.05); const S = [[x - w, y - h * 0.46], [x - w * 1.24, y - h * 0.68, x - w * 0.72, y - h * 0.78], [x - w * 0.6, y - h * (0.98 + r(1) * 0.06), x - w * 0.05, y - h * 0.97], [x + w * 0.62, y - h * (1.0 + r(2) * 0.05), x + w * 0.76, y - h * 0.76], [x + w * 1.26, y - h * 0.64, x + w * 0.94, y - h * 0.44], [x + w * 0.4, y - h * 0.34, x, y - h * 0.42], [x - w * 0.5, y - h * 0.34, x - w, y - h * 0.46]]; shape(S); g.closePath(); fill(['#1f4238', '#25483a', '#1c3c3a'][i % 3]); ink(LEAF, 0.7, 1); for (let m = 0; m < 4; m++) { const px = x + (r(m + 3) - 0.5) * w * 1.4, py = y - h * (0.52 + r(m + 4) * 0.34); shape([[px - w * 0.22, py], [px, py - h * 0.07, px + w * 0.22, py + 1]]); ink(LEAF, 0.45, 0.8); } });
  /** 摊平的一张皮卷：没有木轴，四角微微翘；done 写了几成（不可读的墨痕）。(x, y) 是底边中间，k=1 宽 150 */
  const sheet = (x, y, k, done = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-78, 0], [-74, -10, -66, -44], [-64, -52], [-20, -49, 64, -52], [68, -44], [76, -10, 79, 1], [40, -3, 0, -1], [-40, 1, -78, 0]]); g.closePath(); fill('#a88a5a'); ink('250,222,160', 1, 1.4 / k); for (const e of [-1, 1]) { shape([[e * 66, -44], [e * 60, -46, e * 58, -51.5]]); ink('120,86,50', 0.8, 1 / k); } const N = 7; for (let r = 0; r < N; r++) { const v = cl(done * N - r), y0 = -44 + r * 6, w = 56 + r * 1.7; for (let m = 0; m < 26; m++) { const u = m / 26; if (u > v || RND[r * 26 + m + 1500] < 0.13) continue; const X = w - u * 2 * w, h = 1.6 + RND[r * 26 + m + 1700] * 1.6; seg(X, y0 - h / 2, X - 1 - RND[r * 26 + m + 1600] * 2, y0 + h / 2, '74,46,26', 0.95, 1.2); } } });
  const stump = (x, y, k = 1) => { quad([[x - 6 * k, y], [x - 4.6 * k, y - 8 * k], [x + 4.6 * k, y - 8 * k], [x + 6.4 * k, y]], '#4c382c', WOOD, 1, 1); ell(x, y - 8 * k, 4.7 * k, 1.9 * k); fill('#c29a68'); ink('240,206,150', 1, 0.9); ell(x, y - 8 * k, 2.2 * k, 0.9 * k); ink(WOOD, 0.8, 0.7); };
  const log = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { box(-24 * k, -7 * k, 46 * k, 8 * k, '#5a4230', WOOD, 1, 1); for (const v of [-4.6, -2]) seg(-20 * k, v * k, 18 * k, v * k, WOOD, 0.45, 0.8); ell(22 * k, -3 * k, 2.6 * k, 4.2 * k); fill('#c29a68'); ink('240,206,150', 1, 1); });
  const vines = (x, y, k, a = 1) => fade(a, () => { for (let m = 0; m < 4; m++) { const X = x + (m - 1.5) * 15 * k; seg(X, y, X, y - 15 * k, WOOD, 1, 1.5); shape([[X - 8 * k, y - 11 * k], [X, y - 21 * k, X + 8 * k, y - 11 * k]]); ink(LEAF, 1, 2); for (let q = 0; q < 5; q++) { ell(X - 3 * k + (q % 3) * 2.8 * k, y - 8 * k + Math.floor(q / 3) * 3 * k, 1.6 * k, 1.6 * k); fill('rgba(186,130,220,0.95)'); } } });
  const field = (x, y, k, a = 1) => fade(a, () => { quad([[x - 34 * k, y + 8 * k], [x - 26 * k, y - 8 * k], [x + 26 * k, y - 8 * k], [x + 34 * k, y + 8 * k]], '#5c5334', EARTHY, 0.8, 1); for (let m = 0; m < 9; m++) { const u = -1 + m / 4; seg(x + u * 32 * k, y + 7 * k, x + u * 24 * k, y - 7 * k, EARTHY, 0.75, 1.1); } });
  const hamlet = (x, y, k, now, lit = 1, n = 3) => { for (const [dx, dy, q] of [[-26, -9, 0.42], [20, -11, 0.4], [-2, 0, 0.5], [40, 0, 0.44], [-46, 2, 0.4]].slice(0, n)) T.home(x + dx * k, y + dy * k, q * k, { lit }); };
  /** 一小块地：屋、田、葡萄或橄榄 */
  const plot = (x, y, k, now, a = 1, c = GOLD, i = 0) => { if (a <= 0.01) return; haze(x, y, 66 * k, 26 * k, 0.9 * a, c); field(x + (i % 2 ? -22 : 22) * k, y + 4 * k, 0.72 * k, a); fade(a, () => { T.home(x + (i % 2 ? 24 : -24) * k, y + 4 * k, 0.5 * k, { lit: a }); if (i % 3 === 1) J.olive(x + (i % 2 ? 48 : -50) * k, y + 8 * k, 0.5 * k, now); }); if (i % 3 !== 1) vines(x + (i % 2 ? -16 : 16) * k, y + 24 * k, 0.6 * k, a); };
  /** 散开的一群人；to 从 (cx, cy) 走到哪里、go 走了几成，每个人快慢不同 */
  const mob = (cx, cy, rx, ry, n, c = LAMP, { seed = 0, r = 4, a = 1, to = null, go = 0, arms = 0 } = {}) => { for (let m = 0; m < n; m++) { const t = m * 2.39996 + RND[m + seed] * 0.7, q = Math.sqrt((m + 0.5) / n), dx = Math.cos(t) * q * rx, dy = Math.sin(t) * q * ry, v = to ? ease(cl(go * 1.4 - RND[m + seed + 60] * 0.4)) : 0, x = lerp(cx, to ? to[0] : cx, v) + dx, y = lerp(cy, to ? to[1] : cy, v) + dy * lerp(1, to?.[2] ?? 1, v); if (m < arms) J.spear(x + 6, y + 8, 26, a, 0.04, PALE); light(x, y, r * (0.85 + RND[m + seed + 90] * 0.3), Array.isArray(c) ? c[m % c.length] : c, a); } };
  return { ...J, camp: tents, field, front, gateOf, hamlet, log, lots, mesh, mob, plot, sheet, shiloh, stoneOf, stump, terrain, vines, wood, yard };
}

export const BEATS = [
  { at: '玛拿西支派也抽到了签', set: 'lot', dur: 6.5, p: {} },
  { at: '约旦河东边的基列和巴珊归了他', set: 'east', dur: 7, p: {} },
  { at: '其余的家族也各有分', set: 'six', dur: 7, p: {} },
  { at: '没有儿子，只有女儿', set: 'five', dur: 7, p: {} },
  { at: '五姐妹来到祭司以利亚撒', set: 'ask', dur: 7, p: {} },
  { at: '她们也得了一份地', set: 'given', dur: 7.5, p: {} },
  { at: '玛拿西在河西还分到十份地', set: 'ten', dur: 7.5, p: {} },
  { at: '他普亚周围的地归玛拿西', set: 'tappuah', dur: 7, p: {} },
  { at: '边界又往下，到加拿河', set: 'wadi', dur: 7, p: {} },
  { at: '玛拿西还有几座城', set: 'towns', dur: 7, p: {} },
  { at: '偏要住在这里', set: 'stay', dur: 7, p: {} },
  { at: '就叫迦南人服劳役', set: 'labor', dur: 7, p: {} },
  { at: '你为什么只给我一个签', set: 'crowded', dur: 7, p: {} },
  { at: '就上到树林那边去', set: 'forest', dur: 7, p: {} },
  { at: '都有铁车', set: 'chariots', dur: 7, p: {} },
  { at: '那山地也要归你们', set: 'clear', dur: 8, p: {} },
  { at: '即使他们有铁车', set: 'promise', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, ell, fill, ink, light, path, seg } = K, J = landProps(K), { T, above, camp, chariot, city, day, elder, fade, foe, folk, haze, highland, joshua, knoll, mob, motes, one, out, prints, quad, shape, spear, terrain, tufts } = J;
  const M = TRIBE.manasseh, E = TRIBE.ephraim;
  /** 从山上看下去的一片平原：远处矮山，中间是平的 */
  const valley = (now, y = 150, c = '#2f3b3a') => { J.far(y, 0.7); J.ground(y, c, 0.5); };
  return {
    lot({ s, now }) {
      // 帐棚前，罐里跳出一颗石子，亮成玛拿西的颜色；围着看的人里，那一群也跟着亮
      const t = ramp(s, 0.6, 3.2), k = ramp(s, 3, 5.4); day(0.35); highland(now, 168, { tops: [96, 118, 90], near: 0 }); camp(now, [[-90, 188, 0.66], [30, 184, 0.6], [360, 186, 0.62], [470, 190, 0.66]], { lit: 0.7 }); J.lots(178, 256, 1.5, M, t, now); one(110, 228, ELEAZAR, 7, 1, now); joshua(288, 226, 8.6, now); mob(76, 196, 52, 9, 14, LAMP, { seed: 5 }); mob(312, 194, 56, 8, 14, LAMP, { seed: 25 }); mob(330, 250, 34, 16, 14, M, { seed: 40, a: 0.35 + 0.65 * k, r: 4.4 }); haze(330, 250, 60, 30, 0.9 * k, M); mob(64, 256, 34, 14, 12, LAMP, { seed: 90 });
    },
    east({ s, now }) {
      // 从河东往西看：河这一边、北头的高地先亮起来；一队拿矛的人走上去
      const t = ramp(s, 0.4, 5); day(0.4); const P = terrain(now, VIEWS.east, { lit: { emanasseh: t } }), [x, y] = P(lerp(0.88, 0.8, t), lerp(0.5, 0.78, t)); haze(x, y, 90, 40, t, M); mob(x, y, 34, 9, 13, M, { seed: 3, r: 4, arms: 7 }); one(x, y - 8, M, 7, 1, now);
    },
    six({ s, now }) {
      // 六家人各带着帐棚和羊，从渡口那边往西边的山地走，散到六处
      const t = ramp(s, 0, 5.8); day(0.42); highland(now, 172, { tops: [88, 104, 92], near: 0 }); [[-24, 236], [44, 206], [118, 246], [178, 206], [254, 250], [312, 208]].forEach(([x, y], n) => { const v = ramp(s, n * 0.45, 3 + n * 0.45), X = lerp(430 + n * 12, x, v), Y = lerp(226, y, v); fade(ramp(s, 2.6 + n * 0.4, 3.6 + n * 0.4), () => T.longTent(x + 6, y - 6, 0.56, 0.9)); prints((q) => [lerp(440, X + 16, q), lerp(228, Y + 6, q)], v, M, 1, 0.08); mob(X, Y + 8, 22, 7, 7, M, { seed: n * 20, r: 4 }); if (n % 2 === 0) J.sheep(X + 32, Y + 14, 0.62, now * 3 * (1 - v), v); });
    },
    five({ s, now }) {
      // 帐棚前一点光灭了，只剩一圈；旁边五点淡粉的光挨在一起，帐棚外的地还是暗的
      const d = ramp(s, 0.4, 2.2), k = ramp(s, 2, 5); day(0.18); highland(now, 172, { tops: [90, 108, 96], near: 0 }); T.longTent(150, 226, 1.15, 0.75); J.mat(76, 252, 40); if (d < 1) one(76, 246, '236,206,160', 6.6, 1 - d, now); out(76, 246, 6.4, '236,206,160', d); [[214, 240], [240, 226], [262, 246], [288, 232], [306, 250]].forEach(([x, y], n) => { const v = ramp(s, 1.6 + n * 0.45, 2.8 + n * 0.45); haze(x, y, 34, 26, v, DAUGHTER); light(lerp(180, x, v), lerp(226, y, v), 5.6, DAUGHTER, 0.25 + 0.75 * v); }); haze(260, 240, 90, 40, 0.6 * k, DAUGHTER); J.jar(340, 262, 30); J.sack(364, 262, 0.8);
    },
    ask({ s, now }) {
      // 五点光从左边一起走到会场中间，停在以利亚撒、约书亚和首领们面前，话往上飘
      const t = ramp(s, 0, 4); day(0.36); highland(now, 166, { tops: [92, 112, 90], near: 0 }); camp(now, [[-60, 186, 0.62], [340, 184, 0.6], [440, 190, 0.66]], { lit: 0.6 }); J.mat(292, 238, 120); one(262, 222, ELEAZAR, 7.4, 1, now); joshua(300, 216, 9, now); for (let n = 0; n < 9; n++) elder(334 + (n % 3) * 20 + RND[n] * 8, 208 + Math.floor(n / 3) * 16 + RND[n + 9] * 5, 5.4); mob(60, 196, 90, 8, 18, LAMP, { seed: 11 }); const X = lerp(-20, 168, t); prints((q) => [lerp(-90, X - 14, q), 250], 1, DAUGHTER, 1.1, 0.06); [[0, 0], [22, -14], [26, 14], [48, 0], [2, -26]].forEach(([dx, dy], n) => { light(X + dx, 236 + dy + Math.sin(now * 5 + n) * (1 - t), 5.8, DAUGHTER, 1); }); motes(X + 40, 224, 12, 60, -0.9, 0.2, now, ramp(s, 3.6, 5), { n: 20, flow: 0.16, c: DAUGHTER });
    },
    given({ s, now }) {
      // 弟兄们的地中间，五块地一块接一块亮成淡粉，有屋、有田、有葡萄
      day(0.48); highland(now, 160, { tops: [84, 98, 86], near: 0 }); above(200, 0.5, now); [[-60, 200], [456, 204], [-70, 256], [470, 262]].forEach(([x, y], n) => J.plot(x, y, 0.9, now, 1, M, n)); [[52, 196], [196, 188], [340, 198], [112, 246], [278, 248]].forEach(([x, y], n) => { const v = ramp(s, 0.3 + n * 1.1, 1.8 + n * 1.1); quad([[x - 62, y + 24], [x - 50, y - 22], [x + 50, y - 22], [x + 62, y + 24]], `rgba(${DAUGHTER},${0.06 + 0.1 * v})`, DAUGHTER, 0.2 + 0.6 * v, 1.1); J.plot(x, y, 0.94, now, v, DAUGHTER, n); light(lerp(200, x + 4, v), lerp(300, y - 12, v), 5.8, DAUGHTER, cl(v * 4)); });
    },
    ten({ s, now }) {
      // 从南边的山上看：河西的山地从大海到约旦河分成十份，一份一份亮起来，五份弟兄的，五份姐妹的
      const n = cl(s / 6.4) * 10, lit = { emanasseh: 0.7 }; for (let i = 0; i < 10; i++) lit['m' + i] = cl(n - i); const tint = Object.fromEntries(Array.from({ length: 10 }, (_, i) => ['m' + i, i % 2 ? DAUGHTER : '196,150,226'])); day(0.45); const P = terrain(now, { az: 'S', l: [0.14, 0.86], d: [0.5, 0.72], top: 120, amp: 44, c: 0.7 }, { lit, tint, sub: tenParts });
      for (let i = 0; i < 10; i++) { const v = cl(n - i); if (v > 0) { const [x, y] = P(0.25 + (i % 5) * 0.093, i < 5 ? 0.562 : 0.622, 0.03); light(x, y, 4.4, tint['m' + i], v); } }
    },
    tappuah({ s, now }) {
      // 一座小城在山上，亮的是以法莲的颜色；城外四周的田，一块块亮成玛拿西的颜色
      const a = ramp(s, 0.2, 2), b = ramp(s, 2, 5.6); day(0.42); J.far(140, 0.7); J.ground(142, '#25353a', 0.5); knoll(200, 122, 190, 214, { c: '#2b3f48', terr: 3 }); [[20, 176, 0.66], [380, 176, 0.66], [-70, 214, 0.9], [66, 236, 0.95], [204, 252, 1], [340, 236, 0.95], [470, 216, 0.9]].forEach(([x, y, k], n) => { const v = cl(b * 7 - n); J.field(x, y, k, 0.25 + 0.75 * v); haze(x, y, 60 * k, 24 * k, 1.1 * v, M); if (n % 2) J.olive(x + 38 * k, y + 2, 0.55 * k, now); light(x - 6, y - 6, 4.4, M, v); }); haze(200, 128, 110, 50, 1.2 * a, E); city(200, 166, 0.62, now, { lit: a, open: a }); for (let n = 0; n < 7; n++) light(168 + n * 10.5, 168 + (n % 2) * 5, 3.4, E, a);
    },
    wadi({ s, now }) {
      // 一条河谷从山里弯到海边，边界的金光顺着水走；左岸（南）亮成以法莲，右岸（北）亮成玛拿西
      const t = ramp(s, 0.2, 5.8); day(0.46); K.g.fillStyle = '#1c4474'; K.g.fillRect(L, 118, R - L, 60); for (let n = 0; n < 30; n++) { const x = L + RND[n] * (R - L), y = 122 + RND[n + 30] * 24; seg(x, y, x + 24, y + Math.sin(now + n), LAMP, 0.35, 1); } const C = (q) => [lerp(196, 214, q) + Math.sin(q * 5.6) * 58 * (0.25 + q), lerp(146, 330, q)], S = []; for (let q = 0; q <= 1.001; q += 0.04) S.push(C(q));
      for (const e of [-1, 1]) { const c = e < 0 ? E : M, X = e < 0 ? L : R; path([[X, 146], ...S.map(([x, y]) => [x, y]), [X, 330]]); K.g.closePath(); fill(e < 0 ? '#33363a' : '#343244'); K.g.save(); K.g.clip(); haze(200 + e * 150, 226, 330, 120, 1.5 * t, c); K.g.restore(); }
      for (const [x, y, w, e] of [[20, 118, 120, -1], [110, 130, 80, -1], [320, 124, 90, 1], [404, 112, 130, 1]]) knoll(x, y, w, 200, { c: e < 0 ? '#3f3a3a' : '#403950', terr: 3 }); path(S.map(([x, y], i) => [x, y])); ink('44,104,176', 1, 9); path(S); ink(LAMP, 0.7, 1.1); const N = Math.floor((1 - t) * 25), G2 = S.slice(N); for (const e of [-1, 1]) { path(G2.map(([x, y]) => [x + e * 8, y])); ink(GOLD, 0.3, 7); path(G2.map(([x, y]) => [x + e * 8, y])); ink(GOLD, 1, 1.6); } for (const [x, y, k, e] of [[60, 226, 0.6, -1], [2, 262, 0.7, -1], [340, 214, 0.56, 1], [360, 258, 0.7, 1]]) { fade(cl(t * 2 - 0.4), () => T.home(x, y, k, { lit: t })); mob(x + 34 * -e, y + 10, 20, 6, 6, e < 0 ? E : M, { seed: x + 80, r: 4, a: t }); }
    },
    towns({ s, now }) {
      // 平原上一座座土丘城，窗里是暗红的灯；灯从近到远一座座亮，大城四周跟着亮起小镇
      day(0.32); valley(now, 146); knoll(-60, 92, 170, 162, { terr: 2 }); knoll(470, 88, 190, 162, { terr: 2 }); [[300, 262, 0.6], [80, 250, 0.54], [200, 206, 0.36], [352, 196, 0.34], [32, 190, 0.3], [180, 172, 0.22]].map((c, n) => [...c, n]).reverse().forEach(([x, y, k, n]) => { const v = ramp(s, 0.2 + n * 1.05, 1.5 + n * 1.05); for (let m = 0; m < 5; m++) { const e = m < 3 ? -1 : 1, X = x + e * (130 + (m % 3) * 34) * k, Y = y + 2 + (m % 2) * 18 * k; T.home(X, Y, 0.34 * k + 0.05, { lit: v }); haze(X, Y - 6, 22 * k + 8, 14 * k + 6, 0.7 * v, FOE); } J.tell(x, y, k, now, { lit: v, windows: ['236,104,84', '255,150,104'] }); haze(x, y - 50 * k, 140 * k, 60 * k, 0.7 * v, FOE); });
    },
    stay({ s, now }) {
      // 玛拿西的人拿着矛走到城门口，门关得紧紧的，墙头满是暗红的光；他们又退回来
      const go = ramp(s, 0, 2.4), back = ramp(s, 3.2, 6.2), x = lerp(-30, 84, go) - 86 * back; day(0.3); valley(now, 158); J.tell(256, 238, 1.05, now, { lit: 1, windows: ['236,104,84', '255,150,104'] }); for (let n = 0; n < 16; n++) foe(152 + n * 13.8, 164 + (n % 2) * 3, 4, 0.5 + 0.5 * ramp(s, 1.2 + (n % 5) * 0.2, 2.4 + (n % 5) * 0.2)); for (let n = 0; n < 6; n++) spear(160 + n * 38, 172, 26, 1, 0, '214,130,100'); prints((q) => [lerp(-60, 84, q), 262], go, M, 1.2, 0.06); mob(x, 250, 56, 18, 24, M, { seed: 7, r: 4.6, arms: 12 }); haze(256, 176, 150, 40, 0.8 * go, FOE);
    },
    labor({ s, now }) {
      // 暗红的光背着石头和柴，一趟趟走上坡去垒墙；墙越来越高，他们的城还在后面亮着
      const t = ramp(s, 0.2, 6); day(0.46); valley(now, 150); J.tell(70, 176, 0.36, now, { lit: 0.9, windows: ['236,104,84', '255,150,104'] }); const H = 1 + t * 5, W = 9; for (let r = 0; r < Math.ceil(H); r++) for (let m = 0; m < W; m++) { const v = cl((H - r) * W - m); if (v > 0) { const j = (e) => (RND[r * 31 + m * 5 + e] - 0.5), x = 238 + m * 19 + (r % 2) * 7 + j(0) * 5, y = 248 - r * 12 - (1 - v) * 12, w = 9.5 + j(1) * 5; shape([[x - w, y + 1], [x - w - 1, y - 8 + j(2) * 4, x - w * 0.5, y - 12 + j(3) * 3], [x + w * 0.5, y - 13 + j(4) * 3], [x + w + 2, y - 7, x + w, y + 1]]); K.g.closePath(); fill(['#575368', '#4c4a60', '#62586a'][(r + m) % 3]); ink(STONE, v, 1); } } const P = J.curve([-60, 268], [40, 232], [130, 282], [222, 252]); { const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push(P(q)); path(A); ink('86,78,74', 0.35, 26); } for (let n = 0; n < 8; n++) { const q = ((n / 8 + s * 0.045) % 1), [x, y] = P(q); foe(x, y - 4, 4.8); if (n % 2) quad([[x + 7, y + 3], [x + 8, y - 8], [x + 21, y - 8], [x + 22, y + 3]], '#575368', STONE, 1, 1); else for (let m = 0; m < 4; m++) seg(x + 6, y - 6 + m * 2.6, x + 25, y - 7 + m * 2.6, WOOD, 1, 1.6); } for (const [x, y] of [[214, 214], [252, 268], [330, 268]]) { light(x, y, 5.2, M, 1); spear(x + 9, y + 8, 30, 1, 0, PALE); }
    },
    crowded({ s, now }) {
      // 一座不大的山头，帐棚一顶挤一顶，两色的人越来越多，挤到山脚；话冲着山下的约书亚飞去
      const t = ramp(s, 0, 5); day(0.38); J.far(150, 0.7); J.ground(156, '#24353c', 0.5); knoll(236, 84, 210, 236, { c: '#2a4148', terr: 0 }); const T0 = [[236, 112, 0.36], [186, 128, 0.4], [282, 130, 0.4], [226, 148, 0.44], [148, 158, 0.44], [320, 160, 0.46], [270, 172, 0.48], [192, 182, 0.5], [118, 196, 0.5], [350, 198, 0.52], [246, 206, 0.54], [306, 214, 0.54]]; T0.forEach(([x, y, k], n) => { const v = ramp(s, n * 0.32, 0.7 + n * 0.32); if (v > 0) fade(v, () => T.longTent(x, y, k, 0.85)); }); for (let n = 0; n < 66 * (0.25 + 0.75 * t); n++) { const u = RND[n + 200] * 2 - 1, d = RND[n + 260], y = lerp(118, 240, d), w = 24 + (y - 100) * 1.0; light(236 + u * w, y + RND[n + 330] * 6, 3.6, n % 2 ? M : E, 1); } joshua(64, 256, 9, now); mob(120, 244, 14, 8, 5, [M, E], { seed: 77, r: 5 }); motes(116, 242, 8, 46, Math.PI * 0.85, Math.PI * 1.2, now, ramp(s, 2, 4), { n: 16, flow: 0.18, c: E });
    },
    forest({ s, now }) {
      // 约书亚的光从山脚沿着小路走到树林边上，林子从暗里一片一片显出来
      const t = ramp(s, 0.2, 5.6); day(0.34); J.far(120, 0.8); J.ground(126, '#1c2f34', 0.5); const F = []; for (let r = 0; r < 6; r++) for (let m = 0; m < 26; m++) { const x = -150 + m * 28 + (r % 2) * 13 + RND[r * 26 + m] * 14, y = 134 + r * 15 + RND[r * 26 + m + 300] * 6; if (r > 3 && x < 118 + r * 6) continue; F.push([x, y, 36 + r * 6, r * 26 + m]); } F.forEach(([x, y, h, i]) => J.wood(x, y, h, i, 0.3 + 0.7 * cl(t * 2.2 - Math.abs(x - 150) / 330))); J.ground(226, '#24343a', 0.4); const P = J.curve([-30, 272], [40, 262], [80, 236], [128, 226]), [x, y] = P(t); prints(P, t, GOLD, 1.3, 0.05); joshua(x, y - 6, 9, now); haze(200, 190, 190, 60, 0.7 * t); mob(lerp(-90, 40, t), 270, 40, 10, 16, [M, E], { seed: 30, r: 4.6 });
    },
    chariots({ s, now }) {
      // 平原上三辆铁车跑过，尘土扬起来；山脚下步行的人往后退
      const t = ramp(s, 0, 6); day(0.36); valley(now, 150, '#3a3836'); knoll(-20, 88, 150, 236, { terr: 4 }); J.tell(330, 164, 0.24, now, { lit: 1, windows: ['236,104,84'] }); for (const [y, k, d, z] of [[180, 0.5, 0.1], [212, 0.75, 1.0], [270, 1.1, 0.42]]) { const x = lerp(400 + d * 120, 210 + d * 120, t); for (let n = 0; n < 12; n++) { const q = (now * 0.7 + n / 12) % 1; ell(x + 46 * k + q * 90 * k, y - 4 - q * 18 * k, (5 + q * 13) * k, (3 + q * 9) * k); fill(`rgba(206,176,140,${0.28 * (1 - q)})`); } at(x, y, 0, () => { K.g.scale(-1, 1); chariot(0, 0, k, now, { run: 1 }); }); foe(x + 6 * k, y - 42 * k, 5 * k); } mob(lerp(136, 46, t), 246, 40, 18, 16, [M, E], { seed: 60, r: 4.6, arms: 5 });
    },
    clear({ s, now }) {
      // 同一片林子：树一棵棵倒下成了木头和树桩，空出来的地上起了屋，有了田
      day(0.5); J.far(120, 0.8); J.ground(126, '#22383a', 0.5); const F = []; for (let r = 0; r < 7; r++) for (let m = 0; m < 24; m++) { const x = -190 + m * 32 + (r % 2) * 15 + RND[r * 24 + m] * 14, y = 136 + r * 20 + RND[r * 24 + m + 300] * 6; F.push([x, y, 38 + r * 6, r * 24 + m]); } const front = lerp(-0.1, 1.15, ramp(s, 0, 6.6)); const H = [[70, 200, 0.8], [300, 204, 0.8], [186, 236, 0.95], [-70, 220, 0.9], [440, 226, 0.9], [60, 270, 1], [330, 272, 1]]; F.forEach(([x, y, h, i]) => { const e = Math.abs(x - 200) / 380 + (1 - (y - 136) / 120) * 0.5, v = r01((front - e) / 0.12); if (y < 158 && Math.abs(x - 200) > 0) return J.wood(x, y, h, i); if (v <= 0) J.wood(x, y, h, i); else if (v < 1) at(x, y, (i % 2 ? 1 : -1) * 1.35 * v * v, () => J.wood(0, 0, h, i, 1 - v * 0.5)); else if (!H.some(([a, b, k]) => Math.abs(a - x) < 58 * k && Math.abs(b - y) < 24)) { if (i % 5 === 0) J.log(x, y + 4, 0.7, 0.05); else J.stump(x, y, 0.75); } }); H.forEach(([x, y, k], n) => { const v = ramp(front, 0.5 + n * 0.08, 0.72 + n * 0.08); J.plot(x, y, k, now, v, n % 2 ? E : M, n); light(x, y - 4, 4.6, n % 2 ? E : M, v); light(x + 14, y + 6, 4.2, n % 2 ? E : M, v); });
    },
    promise({ s, now }) {
      // 天慢慢亮，两色的人走到山边上，下面平原的铁车停着，城里的红灯暗下去
      const t = ramp(s, 0.2, 6); day(0.25 + 0.5 * t); valley(now, 140, '#38383a'); J.tell(300, 170, 0.34, now, { lit: 1 - t * 0.8, windows: ['236,104,84'] }); [[180, 176, 0.42], [246, 192, 0.5], [366, 192, 0.5]].forEach(([x, y, k]) => { at(x + 0, y, 0, () => { K.g.scale(-1, 1); chariot(0, 0, k, now, { a: 1 - 0.35 * t }); }); foe(x, y - 42 * k, 4, 1 - 0.6 * t); }); shape([[L, 214], [-60, 192, 60, 204], [170, 218, 250, 262], [290, 290, 300, 340], [L, 340]]); K.g.closePath(); fill('#2b4148'); ink(PALE, 0.8, 1.3); for (let n = 0; n < 6; n++) { shape([[L, 226 + n * 14], [-60, 206 + n * 14, 50, 218 + n * 14], [130, 230 + n * 13, 190 + n * 6, 262 + n * 8]]); ink(STONE, 0.3, 1.4); } mob(lerp(-120, 84, t), lerp(226, 226, t), 90, 14, 40, [M, E], { seed: 12, r: 4.8, arms: 20 }); above(120, t, now); joshua(lerp(-60, 156, t), 214, 9.4, now); haze(140, 220, 150, 50, 0.8 * t);
    },
  };
};
const r01 = (v) => cl(v);
/** 河西玛拿西的十份：东西切五段，南北切两半 */
function tenParts(x, y) { if (regionAt(x, y) !== 'manasseh') return null; const u = Math.min(4, Math.max(0, Math.floor((x - 0.18 - 0.02 * Math.sin(y * 50)) / 0.095))); return 'm' + (u + (y + 0.006 * Math.sin(x * 30) > 0.596 ? 5 : 0)); }

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
