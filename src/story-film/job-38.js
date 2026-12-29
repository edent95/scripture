// 《约伯记》第 38 章的画面：耶和华从旋风里问约伯天地是怎么来的。画的都是问话里说到的东西：根基、量绳、海的门、印章、雪库、星、狮子、乌鸦。
// 上帝只用旋风和上面来的光。谁是哪种光见 job-kit.js。下面 wild 里的画法（顺滑的轮廓、四条腿的兽、飞鸟）第 39 到 41 章也用。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ASH, HOLY, RED, jobProps } from './job-kit.js';

export const RND = (() => { const r = seeded(4138); return Array.from({ length: 500 }, () => [r(), r(), r(), r()]); })();
export const mod = (a, m) => ((a % m) + m) % m;
const DEG = Math.PI / 180, CORD = '206,170,120';

export function wild(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K;
  const J = jobProps(K), { dim, glow } = J;
  /** 过这几个点的顺滑曲线；每个点可以带半宽 */
  const spline = (P, m = 6, closed = false) => { const n = P.length, out = [], q = (i) => (closed ? P[mod(i, n)] : P[Math.max(0, Math.min(n - 1, i))]); for (let i = 0; i < (closed ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); for (let j = 0; j < m; j++) { const t = j / m, u = t * t, v = u * t; out.push(b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * v))); } } if (!closed) out.push(P[n - 1]); return out; };
  /** 一条有粗细的肢体：中线 [x, y, 半宽]，返回外形 */
  const tube = (C, m = 5) => { const S = spline(C, m), A = [], B = [], dir = (i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); }; S.forEach(([x, y, w], i) => { const t = dir(i), e = Math.max(0.1, w); A.push([x + Math.sin(t) * e, y - Math.cos(t) * e]); B.push([x - Math.sin(t) * e, y + Math.cos(t) * e]); }); const cap = ([x, y, w], t) => [-60, -30, 0, 30, 60].map((d) => [x + Math.cos(t + d * DEG) * Math.max(0.1, w), y + Math.sin(t + d * DEG) * Math.max(0.1, w)]); return [...A, ...cap(S.at(-1), dir(S.length - 1)), ...B.reverse(), ...cap(S[0], dir(0) + Math.PI)]; };
  /** 几块外形并成一个：只描最外面的边 */
  const union = (polys, { f, c = LAMP, a = 1, w = 1.1 }) => { for (const p of polys) { path(p); g.closePath(); ink(c, a, w * 2); } for (const p of polys) { path(p); g.closePath(); fill(f); } };
  const area = (p) => p.reduce((s, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * y; }, 0);
  const inside = (polys, f) => { g.save(); g.beginPath(); for (const p of polys) { const q = area(p) < 0 ? [...p].reverse() : p; q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); } g.clip(); f(); g.restore(); };
  const shade = (y0, y1, a, b) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); q.addColorStop(1, b); return q; };

  const LEGS = { hind: [[0, 0, 0.19], [0.1, 0.32, 0.12], [-0.11, 0.62, 0.052], [-0.05, 0.92, 0.042], [0.05, 0.985, 0.05]], fore: [[0, 0, 0.14], [-0.04, 0.28, 0.085], [0.02, 0.56, 0.05], [0, 0.92, 0.038], [0.07, 0.985, 0.05]] };
  const leg = (kind, x, y, len, th, fx, thick = 1) => { const rot = ([u, v], [a, b], t) => [a + (u - a) * Math.cos(t) - (v - b) * Math.sin(t), b + (u - a) * Math.sin(t) + (v - b) * Math.cos(t)]; const P = LEGS[kind].map(([u, v]) => rot([u, v], [0, 0], th)), J2 = P[2]; return P.map((p, i) => { const q = i > 2 ? rot(p, J2, fx) : p; return [x + q[0] * len, y + q[1] * len, LEGS[kind][i][2] * len * thick]; }); };
  /** 四条腿的兽，各样的身量（头朝右，蹄子在 y = 0） */
  const KIND = {
    ibex: { H: 37, S: 38, len: 42, d: [9, 9.8, 10.6], nl: 16, na: 62, nw: [7.5, 4.8], hl: 13, hw: 4.6, hm: 2.4, thick: 1.12, bow: 1 },
    ass: { H: 45, S: 44, len: 46, d: [9.4, 9.2, 10.2], nl: 20, na: 48, nw: [7.4, 4.6], hl: 17, hw: 5, hm: 3.2, thick: 0.84, bow: 1 },
    ox: { H: 45, S: 53, len: 60, d: [12.5, 15, 18], nl: 15, na: 8, nw: [14, 8.5], hl: 19, hw: 7.6, hm: 4.8, thick: 1.12, bow: 0 },
    horse: { H: 50, S: 50, len: 50, d: [12, 11.5, 13], nl: 27, na: 54, nw: [11.5, 6], hl: 19, hw: 6, hm: 3.5, thick: 0.95, bow: 5 },
  };
  /** o：kind 哪一种，t 步子走到哪，run 迈多大步，na 脖子抬多高（度），ha 头往下倾多少（度），horn 角多大，male 有没有胡子，paw 前蹄刨地 */
  const beast = (x, y, k, o, now = 0) => at(x, y, o.tilt ?? 0, () => {
    const s = KIND[o.kind], run = o.run ?? 0, t = o.t ?? 0, c = o.c ?? LAMP, na = (o.na ?? s.na) * DEG, ha = (o.ha ?? 38) * DEG, ph = o.gallop ? [0, 0.7, 2.9, 3.6] : [0, 3.14, 1.7, 4.84];
    g.scale((o.face ?? 1) * k, k); g.translate(0, o.gallop ? -Math.abs(Math.sin(t)) * 5 * run : 0);
    const w = (o.w ?? 1.1) / Math.max(1, k * 0.72), hx = -s.len / 2 + 3, sx = s.len / 2 - 5, swing = (p, amp) => [run * amp * Math.sin(t + p), run * amp * 1.7 * Math.max(0, -Math.cos(t + p))];
    const f = shade(-s.S - 24, 0, o.top ?? '#40558a', o.low ?? '#16203c'), far = o.far ?? '#111a32';
    const L4 = [['hind', hx - 1, -s.H + 5, s.H - 5, 0], ['hind', hx + 2, -s.H + 5, s.H - 5, 1], ['fore', sx - 1, -s.S + 7, s.S - 7, 2], ['fore', sx + 3, -s.S + 7, s.S - 7, 3]].map(([kind, a, b, len, n]) => { let [th, fx] = swing(ph[n], o.gallop ? 0.72 : 0.36); if (o.paw && n === 3) { const q = 0.5 + 0.5 * Math.sin(now * 4.4); th = -0.5 * q * o.paw; fx = 1.5 * q * o.paw; } return tube(leg(kind, a, b, len, th, fx, s.thick), 4); });
    // 尾巴
    const sw = Math.sin(now * 1.7 + x) * 2, rump = [-s.len / 2 - 5, -s.H - 1];
    if (o.kind === 'ibex') union([tube([[...rump, 2], [rump[0] - 5, rump[1] - 3, 1.8], [rump[0] - 7, rump[1] - 1, 0.6]])], { f, c, w });
    else if (o.kind === 'horse') for (let n = 0; n < 9; n++) { const q = run * 13, z = n * 1.5; g.beginPath(); g.moveTo(rump[0] + 3, rump[1] + 1 + n * 0.3); g.bezierCurveTo(rump[0] - 7 - q * 0.6, rump[1] - 5 + z * 0.5, rump[0] - 10 - q, rump[1] + 9 + z, rump[0] - 11 - q * 1.7 + n * 0.8 + sw, rump[1] + 32 - q * 1.2 + n * 1.2 + Math.sin(now * 5 + n) * run * 2); ink(n % 3 ? c : GOLD, 0.95, 1.5 * w); }
    else { const e = [rump[0] - 7 - run * 7 + sw * 0.6, rump[1] + 25 - run * 11]; g.beginPath(); g.moveTo(rump[0] + 3, rump[1] + 1); g.quadraticCurveTo(rump[0] - 6 - run * 4, rump[1] + 3, ...e); ink(c, 1, 2.2 * w); union([tube([[...e, 1], [e[0] - 0.6, e[1] + 4, 2.1], [e[0] - 0.6 - run * 2, e[1] + 9, 0.4]])], { f: '#0e1730', c, w: w * 0.9 }); }
    union([L4[0], L4[2]], { f: far, c, a: 0.55, w: w * 0.8 });
    // 身子、脖子、头
    const B = [s.len / 2 - 5, -s.S - 1], T = [B[0] + Math.cos(na) * s.nl, B[1] - Math.sin(na) * s.nl], M = [T[0] + Math.cos(ha) * s.hl, T[1] + Math.sin(ha) * s.hl], up = [Math.sin(ha), -Math.cos(ha)];
    const torso = tube([[-s.len / 2 - 1, -s.H + 4, s.d[0] * 0.72], [-s.len / 2 + 7, -s.H + 2, s.d[0]], [0, -(s.H + s.S) / 2 + 3, s.d[1]], [s.len / 2 - 8, -s.S + 3.5, s.d[2]], [s.len / 2 + 2, -s.S + 3, s.d[2] * 0.7]]);
    const neck = tube([[B[0] - 2, B[1] + 5, s.nw[0]], [lerp(B[0], T[0], 0.55) - s.bow * 0.5, lerp(B[1], T[1], 0.55) - s.bow * 0.7, lerp(s.nw[0], s.nw[1], 0.55)], [...T, s.nw[1]]]);
    const head = tube([[T[0], T[1], s.hw], [lerp(T[0], M[0], 0.35), lerp(T[1], M[1], 0.35), s.hw * 0.92], [lerp(T[0], M[0], 0.72), lerp(T[1], M[1], 0.72), s.hm * 1.08], [...M, s.hm]]);
    const horn = (list, col = GOLD, ridges = 0) => { const p = tube(list, 7); union([p], { f: '#4a4027', c: col, w: w * 0.95 }); if (ridges) { const S2 = spline(list, 5); S2.forEach(([a, b, r], i) => { if (i % 2 && i < S2.length - 4) { const n2 = S2[i + 1], d = Math.atan2(n2[1] - b, n2[0] - a); seg(a + Math.sin(d) * r, b - Math.cos(d) * r, a - Math.sin(d) * r, b + Math.cos(d) * r, col, 0.8, 0.7 * w); } }); } };
    const crown = [T[0] + up[0] * s.hw * 0.75 + Math.cos(ha) * 1.5, T[1] + up[1] * s.hw * 0.75 + Math.sin(ha) * 1.5], hz = o.horn ?? 1;
    if (o.kind === 'ibex') horn([[crown[0] + 1.5, crown[1] + 1, 1.7 * Math.sqrt(hz)], [crown[0] - 1, crown[1] - 11 * hz, 1.6 * Math.sqrt(hz)], [crown[0] - 10 * hz, crown[1] - 19 * hz, 1.3], [crown[0] - 21 * hz, crown[1] - 17 * hz, 0.9], [crown[0] - 26 * hz, crown[1] - 8 * hz, 0.4]], '196,166,100', 1);
    if (o.kind === 'ox') horn([[crown[0], crown[1] + 1, 2.3], [crown[0] + 2, crown[1] - 9, 2.1], [crown[0] + 13, crown[1] - 13, 1.5], [crown[0] + 21, crown[1] - 20, 0.5]], '196,166,100');
    const ear = (dx, dy, r, a) => { const e = [crown[0] - Math.cos(ha) * 2.6, crown[1] - Math.sin(ha) * 2.6 + 1.4]; union([tube([[...e, 1], [e[0] + dx * 0.5, e[1] + dy * 0.5, r], [e[0] + dx, e[1] + dy, 0.3]])], { f: a ? o.top ?? '#4a5f94' : far, c, a: a ? 1 : 0.7, w: w * 0.9 }); };
    if (o.kind === 'ass') ear(2.5, -13, 1.9, 0); if (o.kind === 'horse') ear(3.5, -7, 1.5, 0);
    const all = [L4[1], L4[3], torso, neck, head]; if (o.male) all.push(tube([[lerp(T[0], M[0], 0.62), lerp(T[1], M[1], 0.62) + 2, 1.6], [lerp(T[0], M[0], 0.55), lerp(T[1], M[1], 0.55) + 9, 0.4]]));
    if (o.kind === 'ox') all.push(tube([[B[0] - 5, B[1] - 7, 9], [B[0] - 14, B[1] - 5, 8]]), tube([[M[0] - 12, M[1] - 1, 4], [B[0] + 4, B[1] + 20, 5], [B[0] - 4, B[1] + 24, 3]])); // 肩上隆起的一块、脖子底下垂的皮
    if (o.kind === 'horse') for (let n = 0; n < 13; n++) { const u = n / 12, a = lerp(T[0], B[0] - 4, u) - 4 - 3 * Math.sin(u * 3), b = lerp(T[1], B[1], u) - 4 - s.bow * 0.4, q = Math.sin(now * 3.4 + n * 0.8) * 2; g.beginPath(); g.moveTo(a + 5, b + 1); g.bezierCurveTo(a - 3, b - 5 + q, a - 12 - run * 7, b - 3 + q, a - 14 - run * 10, b + 6 - q - run * 5); ink(n % 3 ? c : GOLD, 0.95, 1.4 * w); }
    union(all, { f, c, w });
    inside(all, () => {
      for (let n = 0; n < 15; n++) { const u = -s.len / 2 + (n / 14) * (s.len + 4), top = -lerp(s.H, s.S, n / 14); g.beginPath(); g.moveTo(u + 2, top + 5); g.quadraticCurveTo(u + 5, top + 13, u - 1, top + 21); ink(c, 0.2, 0.6); }
      glow(4, -s.H + s.d[1] + 7, s.len * 0.62, 8, '6,10,22', 0.75); // 肚子底下暗
      if (o.kind === 'ass') { path(spline([[-s.len / 2 - 6, -s.H - 5], [0, -(s.H + s.S) / 2 - 5.6], [B[0] - 3, B[1] - 6], [T[0] - 5, T[1] - 4]], 6)); ink('14,20,40', 0.9, 2.6); glow(2, -s.H + 12, 24, 6, LAMP, 0.35); }
      g.beginPath(); g.moveTo(B[0] - 9, B[1] - 2); g.quadraticCurveTo(B[0] - 2, B[1] + 8, B[0] - 8, B[1] + 19); ink(c, 0.45, 0.8); g.beginPath(); g.moveTo(hx + 9, -s.H - 3); g.quadraticCurveTo(hx + 13, -s.H + 8, hx + 5, -s.H + 17); ink(c, 0.42, 0.8);
      seg(lerp(T[0], M[0], 0.32), lerp(T[1], M[1], 0.32) + s.hw * 0.9, lerp(T[0], M[0], 0.12), lerp(T[1], M[1], 0.12) + s.hw * 0.2, c, 0.35, 0.7);
      for (const p of [L4[1], L4[3]]) { const yb = Math.max(...p.map((q) => q[1])); const q = p.filter(([, v]) => v > yb - 3.2); if (q.length) { const xs = q.map((z) => z[0]); g.beginPath(); g.rect(Math.min(...xs) - 1, yb - 2.8, Math.max(...xs) - Math.min(...xs) + 2, 4); fill(`rgba(${GOLD},0.85)`); } }
    });
    if (o.kind === 'ass') { ear(-1.5, -14, 2.1, 1); for (let n = 0; n < 12; n++) { const u = n / 11, a = lerp(T[0] - 2, B[0] - 5, u) - 3, b = lerp(T[1] - 3, B[1] - 6, u) - 1; seg(a + 1, b + 1.5, a - 2.4, b - 2.8, c, 0.95, 1.2 * w); } } if (o.kind === 'horse') ear(0.5, -8, 1.7, 1); if (o.kind === 'ibex') ear(-8, 1, 1.6, 1); if (o.kind === 'ox') ear(-9, 2, 2, 1);
    { const e = [lerp(T[0], M[0], 0.34) + up[0] * s.hw * 0.28, lerp(T[1], M[1], 0.34) + up[1] * s.hw * 0.28]; ell(e[0], e[1], 0.9, 0.9); fill(`rgba(${GOLD},1)`); ell(M[0] - Math.cos(ha) * 0.6 + up[0], M[1] - Math.sin(ha) * 0.6 + up[1], 0.6, 0.6); fill('#080d1c'); }
    o.after?.({ T, M, B, s, w, c, inside, all });
  });
  /** 从上面看的飞鸟，头朝上（rot 转方向）。kind：eagle 宽翅膀、翅尖像张开的手指；hawk 尖翅膀、长尾；raven 全黑 */
  const bird = (x, y, k, { kind = 'eagle', rot = 0, flap = 0, c = LAMP, a = 1 } = {}) => at(x, y, rot, () => dim(a, () => {
    g.scale(k, k); const E = kind === 'eagle', H = kind === 'hawk', w = 1 / Math.max(1, k * 0.8), f1 = kind === 'raven' ? '#0c1226' : '#2a3a64', f2 = kind === 'raven' ? '#141c36' : '#3b4f82', tail = H ? 25 : 18;
    const feather = (x0, y0, t, len, r) => { const p = tube([[x0, y0, r * 0.8], [x0 + Math.cos(t) * len * 0.6, y0 + Math.sin(t) * len * 0.6, r], [x0 + Math.cos(t) * len, y0 + Math.sin(t) * len, r * 0.3]], 4); path(p); g.closePath(); fill(f1); ink(c, 0.85, 0.7 * w); };
    for (let n = -3; n <= 3; n++) feather(n * 0.7, 13, Math.PI / 2 - n * (H ? 0.05 : 0.13), tail, 2.1);
    for (const e of [-1, 1]) { g.save(); g.scale(e * (1 - 0.32 * Math.max(0, flap)), 1); g.rotate(-flap * 0.22);
      const S = [3, -5], El = [20, -14], W = H ? [38, -13] : [40, -12];
      for (let n = 0; n < 9; n++) { const u = n / 8; feather(lerp(S[0] + 2, W[0], u), lerp(-3, W[1] + 2, u) - Math.sin(u * Math.PI) * 4, (92 - u * 24) * DEG, H ? 15 + u * 3 : 20 + u * 2, 2.5); }
      const N = E ? 7 : 8; for (let n = 0; n < N; n++) { const u = n / (N - 1); if (H) feather(W[0] - 1 + u * 3, W[1] + 1 - u * 2, lerp(66, 6, u) * DEG, lerp(18, 41, u ** 0.8), 2); else feather(W[0] - 1 + u * 3, W[1] + 1 - u * 3, lerp(64, -24, u) * DEG, lerp(24, E ? 33 : 30, Math.sin(u * 2.6)), E ? 1.9 : 2.2); }
      const cov = tube([[...S, 6], [...El, 5], [W[0] - 2, W[1], 4], [W[0] + (H ? 14 : 5), W[1] + (H ? 1 : -1), 1]]); union([cov], { f: f2, c, w: 0.8 * w }); for (let n = 1; n < 8; n++) { const u = n / 8, p = [lerp(4, W[0], u), lerp(-2, W[1] + 3, u) - Math.sin(u * Math.PI) * 5]; g.beginPath(); g.arc(p[0], p[1], 2.2, 0.2, 2.6); ink(c, 0.45, 0.6 * w); } g.restore(); }
    union([tube([[0, -13, 4], [0, -3, 6.2], [0, 9, 5], [0, 17, 2.4]]), tube([[0, -14, 3.8], [0, -19, 3.4], [0, -22, 1.6]])], { f: f2, c, w: 0.9 * w }); path([[-1.4, -22.4], [0, -26.6], [1.4, -22.4]]); g.closePath(); fill(`rgba(${GOLD},1)`); for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(0, -8 + n * 5, 3, 0.4, 2.7); ink(c, 0.4, 0.6 * w); }
  }));
  /** 一丛草：根在 (x, y) */
  const grass = (x, y, h, n, c = '150,206,186', a = 0.9, now = 0) => { if (h < 0.6) return; for (let m = 0; m < n; m++) { const u = (m / Math.max(1, n - 1) - 0.5) * 2, q = Math.sin(now * 1.1 + x + m) * h * 0.06; g.beginPath(); g.moveTo(x + u * n * 0.7, y); g.quadraticCurveTo(x + u * n * 0.8, y - h * 0.6, x + u * n * 0.9 + u * h * 0.45 + q, y - h * (1 - Math.abs(u) * 0.3)); ink(c, a, 1.1); } };
  /** 有棱角的山崖：P 是上沿的折线（从左到右），往下铺到 yb，带竖着的岩缝 */
  const crag = (P, yb, { f = '#1a2544', c = PALE, a = 1, seed = 0 } = {}) => dim(a, () => { path(P); g.lineTo(P.at(-1)[0], yb); g.lineTo(P[0][0], yb); g.closePath(); fill(f); path(P); ink(c, 0.95, 1.4); g.save(); path(P); g.lineTo(P.at(-1)[0], yb); g.lineTo(P[0][0], yb); g.closePath(); g.clip(); P.forEach(([x, y], i) => { const [r1, r2, r3] = RND[(i * 7 + seed) % 480]; for (let n = 0; n < 3; n++) { const q = RND[(i * 5 + n + seed) % 480], x0 = x + (q[0] - 0.4) * 34, y0 = y + 6 + q[1] * 60; path([[x0, y0], [x0 + (q[2] - 0.5) * 12, y0 + 14 + q[3] * 14], [x0 + (r1 - 0.5) * 20, y0 + 34 + r2 * 26], [x0 + (r3 - 0.5) * 24, y0 + 74 + r1 * 40]]); ink(c, 0.3, 0.8); } if (i) { const [u, v] = P[i - 1]; for (let n = 1; n < 5; n++) seg(lerp(u, x, 0.12), lerp(v, y, 0.12) + n * n * 2.4, lerp(u, x, 0.88), lerp(v, y, 0.88) + n * n * 2.6, c, 0.24 - n * 0.04, 0.6); } }); g.restore(); });
  /** 一只皮水袋（口扎着绳，背带拴在云里）：口在 (x, y)，高 h */
  const skin = (x, y, h, rot = 0, a = 1) => at(x, y, rot, () => dim(a, () => { const c = '226,182,140', C = [[0, 0, h * 0.06], [0, h * 0.14, h * 0.065], [h * 0.03, h * 0.3, h * 0.15], [h * 0.09, h * 0.54, h * 0.26], [h * 0.07, h * 0.8, h * 0.21], [0, h * 0.99, h * 0.05]], P = [tube(C, 8)]; seg(-h * 0.02, h * 0.22, -h * 0.55, h * 0.36, CORD, 1, 1.6); seg(0, h * 0.95, -h * 0.55, h * 0.36, CORD, 1, 1.6); union(P, { f: shade(h * 0.1, h, '#9a7250', '#4a342a'), c, w: 1.3 }); inside(P, () => { glow(h * 0.26, h * 0.6, h * 0.2, h * 0.5, '20,14,14', 0.7); for (const q of [-0.1, 0.02, 0.13]) { path(spline([[h * q * 0.3, h * 0.2], [h * (q + 0.02), h * 0.5], [h * q * 0.6, h * 0.94]], 8)); ink(c, 0.32, 0.9); } }); for (const q of [0.15, 0.19]) seg(-h * 0.08, h * q, h * 0.08, h * q, GOLD, 1, 2); ell(0, 0, h * 0.06, h * 0.025); fill('#1a1210'); ink(c, 1, 1); }));
  return { ...J, spline, tube, union, inside, shade, beast, bird, grass, crag, skin, leg };
}

export const BEATS = [
  { at: '从旋风里回答约伯', set: 'open', dur: 7, p: { a: 1 } },
  { at: '弄得昏暗不明', set: 'words', dur: 7.5, p: {} },
  { at: '给大地立根基', set: 'earth', dur: 7, p: { up: 1 } },
  { at: '定了大地的尺寸', set: 'earth', dur: 6.5, p: { up: 1, cord: 1 } },
  { at: '安放了它的角石', set: 'earth', dur: 6.5, p: { up: 1, cord: 1, corner: 1 } },
  { at: '晨星一同歌唱', set: 'sing', dur: 7.5, p: { a: 1 } },
  { at: '从母胎里冲出来', set: 'gate', dur: 7, p: { burst: 1 } },
  { at: '云作它的衣服', set: 'swaddle', dur: 7.5, p: {} },
  { at: '安上门闩和两扇门', set: 'gate', dur: 7.5, p: { burst: 1, shut: 1 } },
  { at: '抓住大地的四边', set: 'shake', dur: 8, p: {} },
  { at: '像泥土在印章底下', set: 'seal', dur: 7.5, p: {} },
  { at: '高举的胳膊被折断', set: 'arm', dur: 7, p: {} },
  { at: '走到海的源头', set: 'springs', dur: 7, p: {} },
  { at: '死亡的大门可曾', set: 'death', dur: 7, p: {} },
  { at: '通往光的住处', set: 'homes', dur: 7.5, p: {} },
  { at: '存雪的库房', set: 'snow', dur: 7.5, p: {} },
  { at: '东风从哪条路', set: 'ways', dur: 7, p: {} },
  { at: '使青草发芽生长', set: 'rain', dur: 9, p: {} },
  { at: '露珠是谁生的', set: 'dew', dur: 7, p: {} },
  { at: '深渊的水面也冻结', set: 'ice', dur: 8, p: {} },
  { at: '系住昴星团', set: 'bind', dur: 7.5, p: {} },
  { at: '引导大熊座', set: 'bear', dur: 7.5, p: {} },
  { at: '我们在这里', set: 'bolts', dur: 8, p: {} },
  { at: '天上的水袋', set: 'skins', dur: 8, p: {} },
  { at: '替母狮子捕捉', set: 'lion', dur: 7.5, p: {} },
  { at: '给乌鸦预备食物', set: 'raven', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), open: { a: 0 }, earth: { up: 0, cord: 0, corner: 0 }, sing: { a: 0 }, gate: { burst: 0, shut: 0 } };

const SEA = '#17305a', DEEP = '#081226', CLAYLINE = '226,182,140', GREEN = '150,206,186', ICE = '214,236,255';

const sets = (K) => {
  const { g, at, clouds, dawn, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K;
  const W = wild(K), { glow, dim, ground, bez, part, along, heap, soul, circle, above, whirl, stars, tent, below, beast, bird, grass, crag, skin, spline, tube, union, inside, shade } = W;
  const wash = (a, b, y0 = -120, y1 = 300) => { g.fillStyle = shade(y0, y1, a, b); g.fillRect(L, -420, R - L, 1120); };
  const star = (x, y, r, a, c = HOLY) => { light(x, y, r, c, a); seg(x - r * 5, y, x + r * 5, y, c, a * 0.8, 0.9); seg(x, y - r * 6, x, y + r * 6, c, a * 0.8, 0.9); };
  /** 一道道浪：从 y0 铺到 y1，amp 浪高 */
  const swell = (y0, y1, n, amp, now, x0 = L, x1 = R, c = PALE, f = true) => { for (let m = 0; m < n; m++) { const u = m / Math.max(1, n - 1), y = lerp(y0, y1, u ** 1.3), P = []; for (let x = x0; x <= x1; x += 8) P.push([x, y - amp * (0.5 + u) * (1 - 2 * Math.abs(Math.sin(x * (0.024 - u * 0.008) + now * 0.8 + m * 1.7))) * 0.6]); if (f) { path(P); g.lineTo(x1, 700); g.lineTo(x0, 700); g.closePath(); fill(`rgb(${16 + u * 8},${36 + u * 18},${72 + u * 26})`); } for (let q = 0; q < 3; q++) { path(P.map(([x, z]) => [x, z + q * 3.2])); ink(c, (q ? 0.3 - q * 0.08 : 0.75), q ? 0.6 : 1.1); } } };
  /** 岩石的断面：横的层理 */
  const wood = (x, y, w, h) => { g.beginPath(); g.rect(x, y, w, h); fill('#4b3626'); ink(CLAYLINE, 1, 1.5); for (let n = 1; n < 5; n++) seg(x + (w * n) / 5, y + 1, x + (w * n) / 5, y + h - 1, CLAYLINE, 0.5, 0.8); for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 40]; seg(x + a * w * 0.95, y + b * h * 0.8, x + a * w * 0.95, y + b * h * 0.8 + 10 + c * 18, CLAYLINE, 0.22, 0.6); } for (const q of [0.16, 0.5, 0.84]) { g.beginPath(); g.rect(x, y + h * q - 5, w, 10); fill('#7a6434'); ink(GOLD, 0.95, 1); for (let n = 0; n < 6; n++) { ell(x + (w * (n + 0.5)) / 6, y + h * q, 1.3, 1.3); fill(`rgba(${GOLD},1)`); } } };
  const bolt = (x0, y0, x1, y1, a, seed = 0, w = 2) => { if (a <= 0.02) return; const P = Array.from({ length: 9 }, (_, n) => { const u = n / 8, q = n && n < 8 ? (RND[seed + n][0] - 0.5) * 26 : 0; return [lerp(x0, x1, u) + q, lerp(y0, y1, u) + (RND[seed + n][1] - 0.5) * 8]; }); path(P); ink(HOLY, 0.25 * a, w * 4); path(P); ink(HOLY, a, w); for (const m of [3, 5]) { const [u, v] = P[m], q = RND[seed + m][2] > 0.5 ? 1 : -1; path([[u, v], [u + q * 13, v + 11], [u + q * 17, v + 24]]); ink(HOLY, 0.7 * a, w * 0.5); } };
  const veil = (y, h, a, now, seed = 0, c = PALE, f = '#1a2546') => dim(a, () => { for (let n = 0; n < 17; n++) { const [q, r, s2] = RND[n + seed], x = L + n * 78 + q * 40 + Math.sin(now * 0.14 + n) * 8, w = 46 + r * 34, z = y + (s2 - 0.5) * h; for (const [dx, dy, k] of [[-w * 0.7, 6, 0.6], [w * 0.72, 7, 0.55], [0, 0, 0.92]]) { ell(x + dx, z + dy, w * k, w * k * 0.46); fill(f); for (let m = 0; m < 4; m++) { ell(x + dx, z + dy + m * 1.6, w * k * (1 - m * 0.16), w * k * 0.46 * (1 - m * 0.16), 0, Math.PI + 0.1, TAU - 0.1); ink(c, m ? 0.25 : 0.7, m ? 0.6 : 1); } } } });

  return {
    open({ now, p }) { sky(1 - 0.55 * p.a); hills(208, L, R, 0.7); circle(now, { job: 1 }); whirl(292, 212, 250, p.a, now); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n], u = mod(a + now * (0.05 + b * 0.05), 1), x = L + u * (R - L); if (p.a > 0.05) seg(x, 216 + b * 50, x + 18 + c * 30, 215 + b * 50, ASH, 0.5 * p.a * Math.sin(Math.PI * u), 1); } glow(200, 176, 46, 40, HOLY, 0.35 * p.a); },
    /** 旨意 = 从上面直直垂下来、排得整齐的金线；没有知识的话 = 从约伯那里升上去、把金线遮暗的烟 */
    words({ s, now }) {
      sky(0.7); hills(222, L, R, 0.7); ground(224); above(0.75, 214, 224); const k = ramp(s, 1, 6);
      for (let n = 0; n < 13; n++) { const x = 146 + n * 11.5; seg(x, -420, x, 222, GOLD, 0.95, 1.5); for (let m = 0; m < 9; m++) { const y = -60 + m * 31 + (n % 2) * 15; ell(x, y, 2.3, 3.4); fill(`rgba(${GOLD},1)`); } }
      for (let n = 0; n < 12; n++) { const y = -60 + n * 25; path(Array.from({ length: 24 }, (_, m) => [146 + m * 6, y + Math.sin(m * 0.55 + n) * 5])); ink(HOLY, 0.45, 0.8); }
      for (let n = 0; n < 34; n++) { const [a, b, c, d] = RND[n + 100], q = cl(k * 1.7 - a * 0.7); if (q <= 0) continue; const x = lerp(66, 128 + b * 172, ease(q)) + Math.sin(now * 0.5 + n) * 7, y = lerp(206, 36 + c * 150, ease(q)); glow(x, y, 26 + d * 34, 20 + d * 20, '7,10,20', 0.95 * q); }
      for (let n = 0; n < 9; n++) { const y = 52 + n * 17, P = Array.from({ length: 40 }, (_, m) => { const u = m / 39; return [lerp(66, 318, u), lerp(208, y, ease(u * 1.6)) + Math.sin(u * 9 + now * 0.9 + n * 1.3) * 7 * u]; }); path(part(P, cl(k * 1.2 - n * 0.02))); ink(ASH, 0.5, 1.2); }
      heap(66, 214, 56, 20); soul(66, 204, 4.6, GOLD, now, { talk: 1 });
    },
    /** 大地：一整块，底下是柱子一样的基座，沉在幽暗里 */
    earth({ now, p }) {
      wash('#070b18', '#0c1730'); for (let n = 0; n < 26; n++) { const [a, b] = RND[n], y = 206 + n * 5; seg(L, y, R, y, PALE, 0.09, 0.6); ell(L + a * 1240, 210 + b * 80, 14 + a * 24, 1); fill('rgba(120,140,190,0.13)'); } above(0.5 + 0.2 * p.corner, 200, 170);
      const X = [66, 134, 204, 274, 336];
      X.forEach((x, n) => { const k = ease(p.up * 2.4 - n * 0.22), h = 116 * k; if (k <= 0) return; const y = 300 - h; g.beginPath(); g.rect(x - 13, y, 26, h); fill(shade(180, 288, '#3a4a78', '#0a1226')); ink(PALE, 0.85, 1.3); for (let q = y + 13; q < 290; q += 15) seg(x - 12, q, x + 12, q, PALE, 0.32 * (1 - (q - 180) / 120), 0.8); for (const e of [-6, 0, 6]) seg(x + e, y + 6, x + e, 286, PALE, 0.13, 0.6); g.beginPath(); g.rect(x - 18, y - 5, 36, 8); fill('#4a5c8e'); ink(LAMP, 0.9, 1.2); });
      const dy = lerp(-250, 0, ease(p.up * 2 - 0.85)), A = [104, 116 + dy], B = [306, 116 + dy], C = [372, 156 + dy], D = [30, 156 + dy];
      path([D, C, [C[0], C[1] + 23], [D[0], D[1] + 23]]); g.closePath(); fill('#2b3558'); ink(PALE, 1, 1.4); for (let n = 1; n < 4; n++) { path(Array.from({ length: 40 }, (_, m) => [lerp(D[0], C[0], m / 39), D[1] + n * 6 + Math.sin(m * 0.7 + n * 2) * 1.6])); ink(CLAYLINE, 0.4, 0.8); } for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 200]; ell(lerp(D[0] + 5, C[0] - 5, a), D[1] + 4 + b * 16, 1.6 + c * 2, 1); fill(`rgba(${CLAYLINE},0.3)`); }
      path([A, B, C, D]); g.closePath(); fill('#203258'); ink(LAMP, 1, 1.5); g.save(); path([A, B, C, D]); g.closePath(); g.clip(); for (let n = 1; n < 9; n++) { const y = lerp(A[1], D[1], (n / 9) ** 1.3); seg(20, y, 380, y, PALE, 0.13, 0.6); } const river = spline([[214, A[1] - 2], [196, A[1] + 9], [222, A[1] + 18], [186, A[1] + 30], [206, A[1] + 44]], 8); path(river); ink('70,112,168', 1, 5); path(river); ink(LAMP, 0.7, 1); g.restore();
      for (const [x, h, w] of [[128, 17, 21], [150, 25, 25], [172, 14, 18], [256, 13, 16], [276, 19, 21]]) { const y = A[1] + 9 + (x % 7); path([[x - w, y], [x - w * 0.35, y - h * 0.7], [x, y - h], [x + w * 0.4, y - h * 0.55], [x + w, y]]); g.closePath(); fill('#2c3f6c'); ink(LAMP, 0.9, 1.1); path([[x, y - h], [x + 2, y - h * 0.5], [x - 3, y]]); ink(PALE, 0.4, 0.7); }
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 60], y = A[1] + 20 + b * 16, x = lerp(60, 340, a); if (Math.abs(x - 204) > 22) grass(x, y, 4.5, 3, GREEN, 0.8, now); }
      if (p.cord > 0.01) { const Q = [D, C, B, A, D], P = []; for (let n = 0; n < 4; n++) for (let m = 0; m < 30; m++) { const u = m / 30; P.push([lerp(Q[n][0], Q[n + 1][0], u), lerp(Q[n][1], Q[n + 1][1], u) - 7]); } P.push([D[0], D[1] - 7]); const S = part(P, p.cord); path(S); ink(GOLD, 0.35, 5); path(S); ink(GOLD, 1, 1.7); S.forEach(([x, y], n) => { if (n % 5 === 0) seg(x, y - 3.4, x, y + 3.4, HOLY, 1, 1.4); }); [D, C, B, A].forEach(([x, y], n) => { if (p.cord * 4 >= n - 0.1) { seg(x, y + 2, x, y - 13, GOLD, 1, 2.6); light(x, y - 14, 1.8, GOLD, 0.9); } }); light(...S.at(-1), 2.6, HOLY, 1 - ease(p.cord * 20 - 19)); }
      if (p.corner > 0.01) { const y = lerp(-110, 156, ease(p.corner * 1.25)), x = 24; if (p.corner < 0.98) seg(x + 20, -420, x + 20, y - 8, HOLY, 0.4, 1); path([[x, y], [x + 10, y - 9], [x + 52, y - 9], [x + 42, y]]); g.closePath(); fill('#c8a860'); ink(HOLY, 1, 1.3); g.beginPath(); g.rect(x, y, 42, 27); fill('#8a7038'); ink(HOLY, 1, 1.7); path([[x + 42, y], [x + 52, y - 9], [x + 52, y + 17], [x + 42, y + 27]]); g.closePath(); fill('#5e4b28'); ink(HOLY, 1, 1.4); for (const q of [8, 17]) seg(x + 5, y + q, x + 36, y + q + 0.6, HOLY, 0.35, 0.8); glow(x + 24, y + 9, 66, 48, GOLD, 0.6 * ramp(p.corner, 0.75, 1)); }
    },
    /** 晨星唱歌：一颗接一颗亮起，亮光像波浪一样传过整个天空 */
    sing({ s, now, p }) {
      sky(0.6); above(0.6, 200, 230); glow(200, 300, 420, 120, '112,140,210', 0.5);
      // 大地在底下，一道弯弯的边
      const E = Array.from({ length: 80 }, (_, n) => { const x = L + (n / 79) * (R - L); return [x, 262 + ((x - 200) / 620) ** 2 * 60 - 6 * Math.sin(x * 0.03) * Math.sin(x * 0.011)]; });
      for (let n = 0; n < 7; n++) { const P = Array.from({ length: 70 }, (_, m) => { const x = L + (m / 69) * (R - L), u = (x - 200) / 420; return [x, 46 + n * 24 + u * u * 44 + 6 * Math.sin(x * 0.02 - now * 1.5 + n * 0.8)]; }); path(P); ink(n % 2 ? LAMP : GOLD, p.a * 0.34, 1); }
      for (let n = 0; n < 62; n++) { const row = n % 7, [a, b, c] = RND[n + 20], x = L + 20 + ((n * 0.7548777 + a * 0.05) % 1) * 1200, u = (x - 200) / 420, y = 46 + row * 24 + u * u * 44 + 6 * Math.sin(x * 0.02 - now * 1.5 + row * 0.8), k = ramp(s, 0.2 + Math.abs(x - 200) / 260, 1.4 + Math.abs(x - 200) / 260) * p.a, q = 0.62 + 0.38 * Math.sin(now * 2.2 - Math.abs(x - 200) * 0.016 - row * 0.5); star(x, y - 2, (1.5 + a * 1.9) * (0.75 + 0.4 * q), k * q, b > 0.62 ? GOLD : HOLY); }
      for (const [x, y, r, d] of [[200, 62, 4.6, 0], [112, 96, 3.6, 0.5], [292, 104, 3.8, 0.8], [60, 158, 2.8, 1.2], [340, 176, 2.9, 1.5]]) { const k = ramp(s, d, d + 1.2) * p.a; star(x, y, r * (1 + 0.12 * Math.sin(now * 3 + x)), k); for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3 + d, 1); g.beginPath(); g.arc(x, y, 12 + t * 42, 0.35, Math.PI - 0.35); ink(HOLY, k * 0.55 * (1 - t), 1.1); } }
      path(E); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#16264a'); path(E); ink(LAMP, 1, 1.8); for (let n = 1; n < 6; n++) { path(E.map(([x, y]) => [x, y + n * n * 1.6])); ink(PALE, 0.3 - n * 0.045, 0.7); }
    },
    /** 海从山崖的裂口里冲出来；两扇门合上，门闩落下，浪停在门后 */
    gate({ now, p }) {
      const c = ease(p.shut * 1.35), out = p.burst * (1 - c); sky(0.55); above(0.45 * p.shut, 200, 210);
      const back = 1 - 0.1 * p.burst; g.save(); g.beginPath(); g.rect(88, -400, 224, 700); g.clip(); g.fillStyle = SEA; g.fillRect(88, lerp(230, 60, p.burst), 224, 400); swell(lerp(232, 58, p.burst), 250, 9, 9 + 10 * p.burst, now * (1 + p.burst)); for (let n = 0; n < 26; n++) { const [a, b, d] = RND[n + 10], t = mod(now * 0.6 + a, 1); ell(92 + b * 216, 62 - Math.sin(Math.PI * t) * (14 + d * 26) * p.burst, 1.6, 1.6); fill(`rgba(${LAMP},${0.8 * p.burst * (1 - t)})`); } g.restore();
      if (c > 0.01) for (const e of [-1, 1]) { const w = 112 * c; g.save(); at(200 + e * 112, 0, 0, () => { g.scale(e * c, 1); wood(-112, 78, 112, 152); }); g.restore(); }
      for (const e of [-1, 1]) crag(e < 0 ? [[L, 24], [-330, 40], [-262, 18], [-190, 44], [-130, 26], [-70, 40], [-20, 20], [22, 38], [58, 30], [82, 46], [88, 60]] : [[312, 58], [320, 42], [346, 32], [384, 44], [430, 22], [500, 42], [570, 26], [640, 44], [720, 20], [R, 36]], 700, { seed: e < 0 ? 5 : 90, f: '#1c2848' });
      for (const x of [88, 312]) { seg(x, 60, x, 232, LAMP, 0.9, 1.6); if (p.shut > 0.02) for (const y of [96, 212]) { g.beginPath(); g.rect(x - 7, y - 7, 14, 14); fill('#7a6434'); ink(GOLD, p.shut, 1.2); } }
      g.fillStyle = '#121c38'; g.fillRect(L, 230, R - L, 400); seg(L, 230, R, 230, PALE, 0.8, 1.2);
      if (out > 0.02) { // 冲到门外来的水
        const P = [...Array.from({ length: 24 }, (_, n) => { const u = n / 23; return [88 - ease(u) * 330 * out, 206 + u * 110]; }), ...Array.from({ length: 24 }, (_, n) => { const u = 1 - n / 23; return [312 + ease(u) * 330 * out, 206 + u * 110]; })]; dim(cl(out * 3), () => { path(P); g.closePath(); fill('#1b3a6c'); });
        for (let n = 0; n < 23; n++) { const e = (n - 11) / 11, Q = Array.from({ length: 22 }, (_, m) => { const u = m / 21; return [200 + e * (108 + ease(u) * 320 * out), 168 + u * 135 + Math.sin(u * 14 - now * 6 + n) * (3 + 4 * u)]; }); path(Q); ink(n % 3 ? PALE : LAMP, 0.75 * out, n % 3 ? 0.9 : 1.6); } for (let n = 0; n < 46; n++) { const [a, b, d] = RND[n + 60], t = mod(now * 0.7 + a, 1), e = b * 2 - 1; ell(200 + e * (100 + t * 260 * out), 214 + t * 60 - Math.sin(Math.PI * t) * (24 + d * 44), 2 * (1 - t) + 0.6, 2 * (1 - t) + 0.6); fill(`rgba(${LAMP},${out * 0.9 * (1 - t)})`); }
      }
      const bar = ramp(p.shut, 0.72, 1); if (p.shut > 0.6) { const y = lerp(40, 160, bar); dim(ramp(p.shut, 0.6, 0.72), () => { g.beginPath(); g.rect(104, y - 8, 192, 16); fill('#a88a48'); ink(HOLY, 1, 1.6); for (let n = 0; n < 12; n++) seg(112 + n * 16, y - 6, 118 + n * 16, y + 6, HOLY, 0.35, 0.8); for (const x of [130, 200, 270]) { path([[x - 9, y - 11], [x - 9, y + 12], [x + 9, y + 12], [x + 9, y - 11]]); ink(GOLD, 1, 3); } }); glow(200, 160, 150, 40, GOLD, 0.35 * bar); }
      if (c > 0.5) for (let n = 0; n < 9; n++) { const x = 100 + n * 25, h = 8 + 9 * Math.abs(Math.sin(now * 1.5 + n * 1.3)); g.beginPath(); g.arc(x, 80 - h * 0.35, 9, Math.PI * 1.02, Math.PI * 1.9); ink(LAMP, (c - 0.5) * 2, 1.5); }
    },
    /** 云作衣服、幽暗作襁褓：云一层层盖到海面上，暗色的带子左右交叠缠过来 */
    swaddle({ s, now }) {
      wash('#081024', '#13244a'); above(0.65, 200, 190); const k = ramp(s, 0.3, 4), b = ramp(s, 2.4, 6.8);
      swell(134, 290, 12, lerp(17, 6, b), now * lerp(1.5, 0.6, b));
      for (let n = 0; n < 5; n++) { const u = cl(b * 5 - n), e = n % 2 ? 1 : -1, y0 = 172 + n * 24; if (u <= 0) continue; const X = e < 0 ? [L, lerp(L, R, ease(u))] : [lerp(R, L, ease(u)), R], T = [], B = []; for (let x = X[0]; x <= X[1] + 1; x += 10) { const y = y0 + (x - 200) * 0.045 * e + 5 * Math.sin(x * 0.014 + n * 2 + now * 0.5); T.push([x, y - 9]); B.push([x, y + 10]); } if (T.length < 2) continue; path([...T, ...[...B].reverse()]); g.closePath(); fill('#0a1022'); path(T); ink(GOLD, 0.85, 1.2); path(B); ink(PALE, 0.6, 0.9); for (const q of [5, 10, 14]) { path(T.map(([x, y]) => [x, y + q])); ink(PALE, 0.22, 0.6); } }
      veil(lerp(-90, 132, k), 24, 1, now, 0); veil(lerp(-150, 106, k), 30, 1, now * 0.8, 31, LAMP, '#24325c'); veil(lerp(-190, 74, k), 26, 0.95, now * 0.6, 57, HOLY, '#33446f');
    },
    /** 大地像一块铺开的布，晨光抓住四边一抖，红的光点掉下去 */
    shake({ s, now }) {
      const k = ramp(s, 0.4, 3), q = ramp(s, 2.6, 4) * (1 - ramp(s, 6.4, 8)); wash('#0a1022', '#182648'); g.fillStyle = shade(20, 114, 'rgba(206,150,86,0)', `rgba(226,164,96,${0.7 * k})`); g.fillRect(L, 0, R - L, 114); g.fillStyle = shade(114, 210, `rgba(226,164,96,${0.7 * k})`, 'rgba(206,150,86,0)'); g.fillRect(L, 114, R - L, 100);
      hills(112, L, R, 0.5); glow(200, 112, 520, 80, '244,176,104', 0.75 * k); const F = (u, v) => { const x = lerp(lerp(92, 26, v), lerp(308, 374, v), u), edge = Math.min(u, 1 - u) * 2; return [x, lerp(104, 208, v ** 1.15) - (0.25 + 0.75 * edge) * (4 + 15 * q) * Math.sin(u * 8 + v * 4 - now * (1.2 + 5 * q)) * (0.4 + 0.6 * v)]; };
      const edge = [...Array.from({ length: 50 }, (_, n) => F(n / 49, 0)), ...Array.from({ length: 16 }, (_, n) => F(1, n / 15)), ...Array.from({ length: 50 }, (_, n) => F(1 - n / 49, 1)), ...Array.from({ length: 16 }, (_, n) => F(0, 1 - n / 15))];
      path(edge.map(([x, y]) => [x, y + 9])); g.closePath(); fill('#0b1226'); path(edge); g.closePath(); fill(shade(100, 240, lerp(0, 1, k) > 0.5 ? '#5a5570' : '#26345a', '#22305a'));
      for (let n = 1; n < 14; n++) { path(Array.from({ length: 50 }, (_, m) => F(m / 49, n / 14))); ink(n % 3 ? PALE : GOLD, n % 3 ? 0.26 : 0.4, 0.8); } for (let n = 1; n < 20; n++) { path(Array.from({ length: 16 }, (_, m) => F(n / 20, m / 15))); ink(PALE, 0.14, 0.6); }
      for (const [u, v, h] of [[0.3, 0.24, 13], [0.42, 0.18, 19], [0.7, 0.26, 15]]) { const [x, y] = F(u, v); path([[x - h * 1.2, y + 2], [x - h * 0.3, y - h * 0.8], [x, y - h], [x + h * 0.5, y - h * 0.5], [x + h * 1.2, y + 2]]); g.closePath(); fill('#3a4670'); ink(LAMP, 0.85, 1); }
      path(edge); g.closePath(); ink('255,206,140', k * 0.4, 7); path(edge); g.closePath(); ink('255,226,170', 0.3 + 0.7 * k, 2.2);
      edge.forEach(([x, y], n) => { if (n % 6 === 0) glow(x, y, 22, 16, '255,226,170', 0.8 * k); }); for (let n = 0; n < edge.length; n += 3) { const [x, y] = edge[n], d = Math.hypot(x - 200, (y - 150) * 2) || 1, far = (16 + 8 * Math.sin(now * 2 + n)) * k; seg(x, y, x + ((x - 200) / d) * far, y + (((y - 150) * 2) / d) * far * 0.7, '255,226,170', 0.55 * k, 1.1); }
      for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + 140], t0 = 3 + a * 2.6, u = 0.1 + ((n * 0.618) % 1) * 0.8, v = 0.35 + b * 0.5, P = F(u, v), t = Math.max(0, s - t0), z = t * t * 34; const x = P[0] + (c - 0.5) * 60 * t, y = P[1] - 5 - 58 * t + z; light(x, t > 0 ? Math.min(y, 236 + b * 34) : P[1] - 5, 2.7 + c, RED, t > 1.2 ? cl(1.75 - t * 0.35, 0.35, 1) : 1); }
    },
    /** 滚筒印在湿泥上滚过去，后面显出山、树、羊、水 */
    seal({ s, now }) {
      sky(0.35); g.fillStyle = shade(-100, 230, 'rgba(60,64,110,0.2)', 'rgba(216,150,90,0.55)'); g.fillRect(L, -400, R - L, 700); const k = ramp(s, 0.2, 7), X = lerp(-90, 344, k), T = 118, B = 196;
      path([[L, T], [R, T], [R, 238], [L, 238]]); g.closePath(); fill('#6a4e3c'); g.beginPath(); g.rect(L, B, R - L, 90); fill('#4a3529'); seg(L, B, R, B, CLAYLINE, 0.9, 1.4); seg(L, T, R, T, CLAYLINE, 1, 1.6); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n]; seg(L + a * 1240, B + 5 + b * 60, L + a * 1240 + 8 + c * 14, B + 5.6 + b * 60, CLAYLINE, 0.25, 0.8); ell(X + 14 + a * (R - X), T + 6 + b * 68, 2 + c * 3, 1); fill(`rgba(${CLAYLINE},0.16)`); }
      g.save(); g.beginPath(); g.rect(L, T, X - L, B - T); g.clip(); g.fillStyle = '#7e5e44'; g.fillRect(L, T, R - L, B - T); seg(L, T + 5, R, T + 5, HOLY, 0.6, 1); seg(L, B - 5, R, B - 5, HOLY, 0.6, 1);
      for (let r = -4; r < 6; r++) { const x = r * 142 + 6; const O = (P, w = 1.5) => { path(P.map(([u, v]) => [u + 1.4, v + 1.6])); ink('44,28,22', 0.8, w + 0.8); path(P); ink('255,226,180', 1, w); };
        O([[x, 176], [x + 14, 148], [x + 22, 156], [x + 36, 132], [x + 52, 160], [x + 60, 150], [x + 74, 176]], 1.9); O([[x + 30, 142], [x + 34, 150], [x + 30, 160]]); O([[x + 11, 155], [x + 13, 166]]);
        O(Array.from({ length: 28 }, (_, m) => [x + m * 5.2, 184 + Math.sin(m * 1.2) * 2.4]), 1.6);
        O([[x + 88, 178], [x + 88, 152]], 2.2); for (const [d, h] of [[-13, 150], [-9, 139], [0, 133], [9, 139], [13, 150]]) O(bez(x + 88, 154, x + 88 + d * 0.5, h - 6, x + 88 + d, h + 4, 8), 1.6);
        at(x + 119, 177, 0, () => beast(0, 0, 0.6, { kind: 'ibex', horn: 0.9, c: '255,226,180', top: '#a07a56', low: '#8a6648', far: '#7a5a40', w: 1.2 }, 0)); }
      g.restore();
      // 印：一根小石柱，跟着滚
      const ro = k * 21; glow(X, 156, 70, 70, HOLY, 0.4); g.beginPath(); g.rect(X - 15, T - 7, 30, B - T + 14); const q = g.createLinearGradient(X - 15, 0, X + 15, 0); q.addColorStop(0, '#22365e'); q.addColorStop(0.45, '#7f9bd0'); q.addColorStop(1, '#1a2848'); fill(q); ink(LAMP, 1, 1.6); g.save(); g.beginPath(); g.rect(X - 15, T - 7, 30, B - T + 14); g.clip(); for (let n = 0; n < 7; n++) { const t = mod(ro + n * 0.9, Math.PI * 2); if (t > Math.PI) continue; const x = X - Math.cos(t) * 15; path([[x, 126], [x + 3, 142], [x - 2, 158], [x + 3, 176], [x, 190]]); ink('10,18,38', 0.7 * Math.sin(t), 2); } g.restore(); for (const y of [T - 7, B + 7]) { ell(X, y, 15, 4.4); fill('#4a6296'); ink(LAMP, 1, 1.3); } ell(X, T - 7, 4, 1.4); fill('#0a1022'); seg(X, T - 8, X, T - 30, GOLD, 1, 3); seg(X, B + 11, X, B + 26, GOLD, 1, 3);
    },
    /** 恶人的光灭了，举起来的杖断成两截 */
    arm({ s, now }) {
      const k = ramp(s, 0.6, 4), b = ramp(s, 3.2, 5); sky(1 - 0.8 * k); dim(k, () => dawn(0.62)); hills(218, L, R, 0.9); glow(-40, 214, 420, 130, '255,196,120', 0.7 * k); ground(220);
      const X = 206, Y = 190; light(X, Y, 8, RED, 1 - k); ring(X, Y, 8, ASH, 0.25 + 0.6 * k, 1.4);
      const bx = X + 34, top = [[bx, 118, 4.4], [bx - 1, 60, 4]]; at(bx, 218, 0.2, () => { g.translate(-bx, -218); const stick = (P) => union([tube(P, 4)], { f: '#4a3428', c: CLAYLINE, w: 1.2 });
      stick([[bx, 216, 4.6], [bx + 0.5, 166, 4.4], [bx, 124, 4.4]]); path([[bx - 5, 126], [bx - 2, 115], [bx, 121], [bx + 3, 111], [bx + 5, 125]]); g.closePath(); fill('#8a6448'); ink(CLAYLINE, b, 1);
      const fall = ease(b) * 1; at(lerp(bx, bx + 58, fall), lerp(122, 192, fall ** 1.7), fall * 1.3, () => { stick([[0, 0, 4.4], [-1, -40, 4], [0, -82, 5.4]]); path([[-5, 0], [-2, 8], [0, 2], [3, 9], [5, 0]]); g.closePath(); fill('#8a6448'); ink(CLAYLINE, b, 1); }); });
      if (b > 0 && b < 1) for (let n = 0; n < 10; n++) { const [a, c] = RND[n]; seg(bx + (a - 0.5) * 60 * b, 120 + (c - 0.6) * 60 * b, bx + (a - 0.5) * 68 * b, 122 + (c - 0.6) * 60 * b, CLAYLINE, 1 - b, 1.4); }
      for (const [x, y, r] of [[92, 206, 3.4], [120, 214, 3], [330, 210, 3.2]]) { light(x, y, r, RED, (1 - k) * 0.8); ring(x, y, r, ASH, 0.2 + 0.5 * k, 1); }
    },
    /** 深渊的底：水从石缝里涌出来 */
    springs({ s, now }) {
      wash('#14305c', '#040a18', -60, 260); for (let n = 0; n < 7; n++) { const x = -260 + n * 150; path([[x, -420], [x + 40, -420], [x + 110 + Math.sin(now * 0.3 + n) * 10, 150], [x + 20, 150]]); g.closePath(); g.fillStyle = shade(-200, 150, `rgba(${LAMP},0.13)`, `rgba(${LAMP},0)`); g.fill(); }
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 9], y = -20 + n * 9; path(Array.from({ length: 12 }, (_, m) => [L + a * 1100 + m * 9, y + Math.sin(m * 0.7 + now + b * 9) * 2])); ink(PALE, 0.16, 0.8); }
      crag([[L, 150], [-350, 170], [-280, 140], [-210, 186], [-120, 160], [-50, 196], [20, 184], [70, 206], [128, 212], [150, 204], [176, 216], [226, 218], [250, 206], [290, 212], [330, 188], [380, 200], [440, 164], [520, 190], [600, 150], [700, 178], [R, 146]], 700, { f: '#0f1a34', seed: 33 });
      const vent = (x, y, h, w, d) => { const k = ramp(s, d, d + 3); glow(x, y - 6, 40, 26, LAMP, 0.7 * k); for (let n = 0; n < 15; n++) { const e = (n - 7) / 7, P = Array.from({ length: 26 }, (_, m) => { const u = m / 25; return [x + e * w * (0.2 + u * 0.85) + Math.sin(u * 9 - now * 3 + n * 0.4) * 3 * u, y - u * h * k * (1 - Math.abs(e) * 0.3)]; }); g.strokeStyle = shade(y - h * k * 0.95, y, 'rgba(170,205,250,0)', n % 4 ? 'rgba(170,205,250,0.75)' : 'rgba(255,246,222,1)'); path(P); g.lineWidth = n % 4 ? 1 : 1.7; g.stroke(); } for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 440], t = mod(now * 0.16 + n / 9, 1); glow(x + (a - 0.5) * w * 1.3 * (0.2 + t), y - t * h * k, w * (0.35 + t * 0.7), w * (0.3 + t * 0.5), LAMP, 0.42 * (1 - t) * k); }  for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 70], t = mod(now * 0.32 + a, 1); ring(x + (b - 0.5) * w * 2 * (0.2 + t * 0.85), y - t * h * k * 1.15, 1.2 + c * 3.2 * t, LAMP, 0.85 * (1 - t) * k, 0.9); } path([[x - 12, y + 3], [x - 5, y - 4], [x, y + 2], [x + 6, y - 5], [x + 13, y + 3]]); g.closePath(); fill('#02060f'); ink(LAMP, 0.9, 1.3); };
      vent(200, 218, 190, 40, 0.2); vent(92, 210, 104, 22, 1.1); vent(312, 202, 130, 26, 1.7); vent(-160, 178, 110, 36, 0.8); vent(560, 172, 110, 34, 1.4);
      for (let n = 0; n < 7; n++) { const [a, b] = RND[n + 80], x = mod(a * 900 + now * 6, 900) - 220, y = 70 + b * 90; at(x, y, 0, () => { path(tube([[-7, 0, 0.5], [0, 0, 2.6], [8, 0, 0.6]], 4)); g.closePath(); fill('#1c3868'); ink(LAMP, 0.6, 0.8); path([[-7, 0], [-12, -3], [-12, 3]]); g.closePath(); ink(LAMP, 0.6, 0.8); }); }
    },
    /** 地底下的门：方石门框，两扇闭着的门，外面停着暗掉的光圈 */
    death({ s, now }) {
      sky(0.7); hills(48, L, R, 0.6); below(50, now, 1, 0); tent(118, 49, 20, 1); tent(292, 49, 15, 0.8, 0.9); const k = ramp(s, 0.4, 4);
      for (let n = 0; n < 9; n++) { const y = 62 + n * 9.6, w = 13 + n * 5.4; g.beginPath(); g.rect(200 - w, y, w * 2, 9.6); fill(`rgb(${30 - n * 2},${38 - n * 2.4},${64 - n * 4})`); seg(200 - w, y, 200 + w, y, PALE, 0.75 - n * 0.05, 1.1); }
      for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 120], x = L + a * 1240, y = 66 + b * 200; if (Math.abs(x - 200) < 92) continue; path([[x, y], [x + 10 + c * 18, y + 2], [x + 16 + c * 22, y + 9]]); ink(PALE, 0.22, 0.8); }
      g.beginPath(); g.rect(118, 140, 164, 100); fill('#141c36'); ink(PALE, 1, 1.6); for (const [x, y, w, h] of [[106, 132, 188, 16], [116, 148, 22, 92], [262, 148, 22, 92]]) { g.beginPath(); g.rect(x, y, w, h); fill('#2a3354'); ink(LAMP, 0.95, 1.5); } for (const x of [116, 262]) for (let n = 1; n < 4; n++) seg(x, 148 + n * 23, x + 22, 148 + n * 23, PALE, 0.5, 0.9); seg(200, 132, 200, 148, PALE, 0.45, 0.9);
      g.fillStyle = '#010206'; g.fillRect(138, 148, 124, 92); for (const e of [-1, 1]) { const w = 61; g.beginPath(); g.rect(e < 0 ? 138 : 201, 149, w, 91); fill('#0c1124'); ink(ASH, 0.95, 1.3); for (const y of [164, 194, 224]) { g.beginPath(); g.rect(e < 0 ? 138 : 201, y - 4, w, 8); fill('#252b45'); ink(ASH, 0.85, 0.9); for (let n = 0; n < 5; n++) { ell((e < 0 ? 146 : 209) + n * 11, y, 1.1, 1.1); fill(`rgba(${LAMP},0.6)`); } } }
      glow(200, 240, 120, 26, '4,6,14', 0.9); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 160], e = n % 2 ? 1 : -1, x = 200 + e * (100 + a * 480), y = 246 - b * 60 - Math.sin(now * 0.5 + n) * 2; ring(x, y, 3 + c * 1.8, LAMP, (0.2 + 0.35 * c) * k, 1.1); } for (let n = 0; n < 7; n++) { const [a, b, c] = RND[n + 210]; ring(140 + n * 19 + a * 6, 252 + b * 14, 3.4 + c, LAMP, 0.6 * k, 1.1); }
    },
    /** 两条路：左边通到光的家，右边通到黑暗的家 */
    homes({ s, now }) {
      sky(0.5); const k = ramp(s, 0.3, 5); g.save(); g.fillStyle = (() => { const q = g.createLinearGradient(-200, 0, 620, 0); q.addColorStop(0, `rgba(255,206,130,${0.5 * k})`); q.addColorStop(0.5, 'rgba(255,206,130,0)'); q.addColorStop(1, `rgba(1,2,8,${0.92 * k})`); return q; })(); g.fillRect(L, -400, R - L, 1000); g.restore(); hills(140, L, 150, 0.8); hills(140, 250, R, 0.6); g.fillStyle = shade(140, 300, '#1d2a4c', '#0e1630'); g.fillRect(L, 140, R - L, 500); seg(L, 140, R, 140, PALE, 0.5, 1);
      const road = (P, c, w) => { const S = spline(P, 10); path([...S.map(([x, y, q]) => [x - q, y]), ...S.map(([x, y, q]) => [x + q, y]).reverse()]); g.closePath(); fill(c); path(S.map(([x, y, q]) => [x - q, y])); ink(w, 0.9, 1.2); path(S.map(([x, y, q]) => [x + q, y])); ink(w, 0.9, 1.2); };
      road([[158, 310, 42], [160, 246, 24], [128, 206, 14], [112, 176, 8], [90, 158, 6]], '#8a6c3c', GOLD); road([[244, 310, 42], [242, 246, 24], [274, 206, 14], [288, 176, 8], [308, 158, 6]], '#070b18', ASH);
      const house = (x, lit) => { path([[x - 46, 158], [x - 43, 92], [x + 43, 92], [x + 46, 158]]); g.closePath(); fill(lit ? '#6a5236' : '#0a0e1c'); ink(lit ? HOLY : ASH, 1, 1.7); g.beginPath(); g.rect(x - 47, 86, 94, 8); fill(lit ? '#8a6c40' : '#11162a'); ink(lit ? HOLY : ASH, 1, 1.3); for (let n = 1; n < 6; n++) seg(x - 44, 94 + n * 10.5, x + 44, 94 + n * 10.5, lit ? GOLD : ASH, 0.25, 0.7); for (let n = 0; n < 5; n++) { ell(x - 34 + n * 17, 97, 2, 2); fill(lit ? '#3a2c1c' : '#02040a'); ink(lit ? GOLD : ASH, 0.8, 0.8); } g.beginPath(); g.rect(x - 13, 114, 26, 44); fill(lit ? '#fff0c4' : '#000104'); ink(lit ? HOLY : ASH, 1, 1.5); };
      glow(90, 128, 210 * k + 30, 130 * k + 20, HOLY, 0.85); for (let n = 0; n < 22; n++) { const t = Math.PI + (n / 21) * Math.PI, r = 62 + 10 * Math.sin(now * 1.4 + n); seg(90 + Math.cos(t) * r, 134 + Math.sin(t) * r, 90 + Math.cos(t) * (r + 60 + (n % 3) * 34) , 134 + Math.sin(t) * (r + 60 + (n % 3) * 34), HOLY, 0.55 * k, 1.3); } house(90, true); glow(90, 146, 50, 40, HOLY, 0.9); path([[78, 158], [102, 158], [132, 206], [84, 206]]); g.closePath(); g.fillStyle = shade(158, 206, 'rgba(255,240,200,0.75)', 'rgba(255,240,200,0)'); g.fill();
      house(312, false); for (let n = 0; n < 18; n++) { const [a, b, c] = RND[n + 40], t = mod(now * 0.08 + a, 1); glow(312 + (b - 0.5) * 60 + Math.sin(t * 6 + n) * 20 + t * 40, 134 - t * 130, 24 + t * 50, 18 + t * 30, '0,1,6', 0.85 * k * (1 - t)); }
    },
    /** 雪库：云里一间间方方的仓，堆着雪和冰雹 */
    snow({ s, now }) {
      wash('#0a1228', '#22345e'); const k = ramp(s, 0.3, 4.5); above(0.4, 200, 200);
      for (let r = 0; r < 2; r++) for (let n = -4; n < 6; n++) { const w = 96, x = n * 104 + (r ? 52 : 0) + 100 - 48 - 52, y = r ? 140 : 36, h = 88; const X = x + 52; g.beginPath(); g.rect(X - 6, y - 8, w + 12, h + 16); fill('#33456f'); ink(PALE, 0.9, 1.2); for (let q = 0; q < 3; q++) seg(X - 6, y + 20 + q * 28, X, y + 20 + q * 28, PALE, 0.5, 0.8); g.beginPath(); g.rect(X, y, w, h); fill('#0b1428'); ink(ICE, 0.95, 1.4); g.save(); g.beginPath(); g.rect(X, y, w, h); g.clip(); const hail = mod(n + r * 2, 3) === 1, top = (u) => y + h - (30 + 34 * k * Math.sin(Math.PI * cl(u * 0.86 + 0.07)) + 3 * Math.sin(u * 9 + n)); 
        if (hail) { for (let m = 0; m < 58; m++) { const [a, b, c] = RND[(m + n * 13 + 120) % 480], u = a, yb = lerp(top(u), y + h - 2, b); ell(X + u * w, yb, 4 + c * 2.2, 4 + c * 2.2); fill('#6f8cc0'); ink(ICE, 0.95, 0.8); g.beginPath(); g.arc(X + u * w - 1, yb - 1, 2, 3, 4.8); ink('255,255,255', 0.9, 0.9); } } else { const P = Array.from({ length: 25 }, (_, m) => [X + (m / 24) * w, top(m / 24)]); path([...P, [X + w, y + h], [X, y + h]]); g.closePath(); fill(shade(y + 20, y + h, '#eef6ff', '#7d9ccc')); path(P); ink('255,255,255', 1, 1.4); for (let m = 1; m < 4; m++) { path(P.map(([a, b]) => [a, b + m * 9])); ink('70,100,160', 0.3, 0.8); } } glow(X + w / 2, y + h, w * 0.7, h * 0.7, ICE, 0.3); g.restore(); }
      for (let n = 0; n < 64; n++) { const [a, b, c, d] = RND[n], t = mod(b + now * (0.025 + c * 0.03), 1), x = L + a * 1240 + Math.sin(now * 0.6 + n) * 9, y = -60 + t * 330, r = 1.4 + d * 2.6; if (r > 2.7) for (let m = 0; m < 3; m++) { const q = (m * Math.PI) / 3 + now * 0.3; seg(x - Math.cos(q) * r * 1.5, y - Math.sin(q) * r * 1.5, x + Math.cos(q) * r * 1.5, y + Math.sin(q) * r * 1.5, '255,255,255', 0.85, 0.9); } else { ell(x, y, r * 0.7, r * 0.7); fill('rgba(240,248,255,0.8)'); } }
      veil(246, 10, 1, now, 12, ICE, '#2c3d6a');
    },
    /** 光从东边（右边）一处分成许多条路；东风从那里吹过来 */
    ways({ s, now }) {
      wash('#0b1430', '#3a3a5c'); const k = ramp(s, 0.2, 5), X = 344, Y = 176; hills(186, L, R, 0.9); g.fillStyle = shade(186, 300, '#2c3152', '#0f1730'); g.fillRect(L, 186, R - L, 500);
      glow(X, Y, 330, 200, '255,196,120', 0.85 * ramp(s, 0, 2)); for (let n = 0; n < 17; n++) { const t = Math.PI * (0.86 + (n / 16) * 0.72), far = 900 * k, P = Array.from({ length: 30 }, (_, m) => { const u = m / 29, r = 22 + u * far; return [X + Math.cos(t) * r, Y + Math.sin(t) * r * (1 - 0.12 * u) + Math.sin(u * 5 + n) * 5 * u]; }); path(P); ink(HOLY, 0.13, 7 - (n % 3)); path(P); ink(n % 2 ? GOLD : HOLY, 0.85, 1.5); const q = along(P, mod(now * 0.16 + n * 0.29, 1)); if (k > 0.3) light(...q, 1.7, HOLY, 0.9); }
      g.save(); g.beginPath(); g.rect(L, -400, R - L, 586); g.clip(); light(X, 186, 21, GOLD, 1); g.restore(); seg(L, 186, R, 186, HOLY, 0.7, 1.2);
      for (let n = 0; n < 72; n++) { const [a, b, c] = RND[n + 50], t = mod(now * (0.1 + c * 0.06) + a, 1), x = lerp(R, L, t), y = 178 + b * 84, len = 60 + c * 90; path(Array.from({ length: 14 }, (_, m) => [x + (m / 13) * len, y + Math.sin(m * 0.5 + n + now) * 3])); ink(PALE, 0.8 * k * Math.sin(Math.PI * t), 1 + c * 0.8); if (n % 4 === 0) { g.beginPath(); for (let q = 0; q < 5; q += 0.35) g.lineTo(x - Math.sin(q) * (8 - q * 1.2), y - 8 + Math.cos(q) * (8 - q * 1.2)); ink(PALE, 0.8 * k * Math.sin(Math.PI * t), 1.1); } }
      for (const x of [40, 96, 150, 236, -80, -190, 470, 600]) for (let m = 0; m < 7; m++) { const h = 18 + (m % 3) * 6; g.beginPath(); g.moveTo(x + m * 3, 236); g.quadraticCurveTo(x + m * 3 - 2, 236 - h * 0.7, x + m * 3 - h * (0.6 + 0.12 * Math.sin(now * 3 + m)) * (0.4 + 0.6 * k), 236 - h * 0.72); ink(GOLD, 0.9, 1.2); }
    },
    /** 没有人的旷野：云里开出一条水道，雷电走自己的路，雨落下来，裂开的地长出草 */
    rain({ s, now }) {
      const k = ramp(s, 0.2, 2.4), r = ramp(s, 1.6, 3.4), gr = ramp(s, 4, 8.6); wash('#0a1022', '#26345c'); hills(186, L, R, 0.9); g.fillStyle = shade(186, 300, lerp(0, 1, gr) > 0.6 ? '#2a4048' : '#4a3a34', '#1a2030'); g.fillRect(L, 186, R - L, 500); seg(L, 186, R, 186, CLAYLINE, 0.7, 1.2);
      for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n + 220], x = L + a * 1240, y = 192 + b * 70; path([[x, y], [x + 12, y + 5 * (c - 0.5)], [x + 22 + c * 14, y + 6], [x + 30 + c * 20, y + 1]]); ink('14,12,20', 0.95 * (1 - gr * 0.75), 1.6); path([[x + 12, y + 5 * (c - 0.5)], [x + 9, y + 12]]); ink('14,12,20', 0.9 * (1 - gr * 0.75), 1.3); }
      const on = r * cl(0.35 + 0.65 * (1 - ramp(s, 8, 9))); for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n], t = mod(now * (1.1 + c * 0.5) + b, 1), x = L + a * 1240, y = 34 + t * (166 + c * 60); seg(x, y, x - 2.4, y + 13, LAMP, 0.6 * on, 1); if (t > 0.95) { ell(x, 200 + c * 56, 4, 1.4); ink(LAMP, 0.6 * on, 0.8); } }
      // 天上的水道
      const ch = [[60, -60, 16], [120, -20, 17], [166, 8, 18], [196, 44, 16]]; veil(16, 40, 1, now, 0); veil(-26, 34, 1, now, 40, LAMP, '#223058');
      dim(k, () => { const S = spline(ch, 8); path([...S.map(([x, y, w]) => [x - w, y + 4]), ...S.map(([x, y, w]) => [x + w, y - 4]).reverse()]); g.closePath(); fill('#3f6cab'); ink(HOLY, 1, 1.8); for (let n = -2; n <= 2; n++) { path(part(S.map(([x, y]) => [x + n * 5, y - n * 1.4 + Math.sin(y * 0.2 - now * 6 + n) * 1.4]), k)); ink(LAMP, 0.9, 1); } for (let n = -5; n <= 5; n++) { const P = Array.from({ length: 16 }, (_, m) => { const u = m / 15; return [196 + n * 3 * (1 + u * 1.7), 44 + u * 158 * cl(k * 1.4 - 0.3)]; }); path(P); ink(n % 2 ? LAMP : PALE, 0.8, 1.5); } });
      const fl = cl(Math.sin(now * 1.3) * 4 - 2.6); bolt(296, 34, 328, 186, Math.max(s > 2.4 ? 0.55 : 0, fl), 300, 2.4); glow(300, 40, 150, 80, HOLY, 0.5 * fl);
      for (let n = 0; n < 74; n++) { const [a, b, c] = RND[n + 300], x = L + a * 1240, y = 192 + b * 68; grass(x, y, (9 + c * 10 + b * 10) * cl(gr * 1.4 - c * 0.4), 5, c > 0.8 ? '206,226,140' : GREEN, 1, now); }
    },
    /** 露珠：清晨的草叶上一颗颗凝出来 */
    dew({ s, now }) {
      wash('#101a38', '#40506e'); glow(300, 120, 380, 170, '255,210,150', 0.35); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 15]; glow(L + a * 1240, 60 + b * 160, 18 + c * 26, 18 + c * 26, c > 0.5 ? GREEN : LAMP, 0.16); }
      const blade = (P, f, c) => { const p = tube(P, 9); path(p); g.closePath(); fill(f); ink(c, 0.95, 1.4); const S = spline(P, 9); path(S); ink(c, 0.6, 1); for (const e of [-0.5, 0.5]) { path(S.map(([x, y, w]) => [x + w * e * 0.4, y + w * e * 0.8])); ink(c, 0.25, 0.7); } return S; };
      for (const [x, h, e] of [[-380, 150, 1], [-300, 190, 1], [-210, 140, -1], [-120, 180, 1], [480, 170, -1], [560, 140, 1], [650, 190, -1], [740, 150, -1], [10, 120, 1], [386, 130, -1]]) blade([[x, 310, 9], [x + e * 8, 310 - h * 0.6, 8], [x + e * 34, 310 - h, 4], [x + e * 66, 310 - h * 0.92, 0.6]], '#1d3a44', '104,160,150');
      const sway = Math.sin(now * 0.8) * 2, S1 = blade([[96, 320, 14], [104, 210, 13], [150, 128, 11], [226, 96 + sway, 8], [304, 118 + sway * 2, 1]], '#2c5a58', GREEN), S2 = blade([[318, 320, 12], [306, 230, 11], [270, 178, 9], [214, 166 - sway, 6], [160, 184 - sway, 0.8]], '#244c50', GREEN);
      const drop = (S, u, r, d) => { const k = ramp(s, d, d + 2.4), [x, y, w] = along3(S, u), R1 = r * k; if (k < 0.03) return; const yy = y + w * 0.7 + R1 * 0.7; glow(x, yy, R1 * 3.6, R1 * 3.6, HOLY, 0.5 * k); g.beginPath(); g.moveTo(x, yy - R1 * 1.5); g.bezierCurveTo(x + R1 * 0.5, yy - R1 * 0.8, x + R1, yy - R1 * 0.3, x + R1, yy + R1 * 0.2); g.arc(x, yy + R1 * 0.2, R1, 0, Math.PI); g.bezierCurveTo(x - R1, yy - R1 * 0.3, x - R1 * 0.5, yy - R1 * 0.8, x, yy - R1 * 1.5); g.closePath(); fill(shade(yy - R1, yy + R1, '#7ea4d8', '#e8f4ff')); ink('255,255,255', 0.95, 1.3); g.beginPath(); g.arc(x, yy + R1 * 0.15, R1 * 0.68, 3.4, 4.5); ink('255,255,255', 1, 1.8); star(x + R1 * 0.4, yy + R1 * 0.5, 0.9 + 0.3 * Math.sin(now * 2 + x), k); };
      const along3 = (S, u) => { const m = cl(u) * (S.length - 1), i = Math.min(S.length - 2, Math.floor(m)); return S[i].map((v, q) => lerp(v, S[i + 1][q], m - i)); };
      drop(S1, 0.62, 10, 0.3); drop(S1, 0.8, 8, 1.2); drop(S1, 0.97, 13, 2); drop(S2, 0.98, 10, 2.6); drop(S2, 0.72, 7, 1.6); drop(S1, 0.42, 6, 2.2);
    },
    /** 水面从两岸往中间冻住，浪停了，变得像石头 */
    ice({ s, now }) {
      sky(0.9); hills(96, L, R, 0.9); const k = ramp(s, 0.4, 6.6), Y = 104; g.fillStyle = shade(Y, 270, '#1b3c70', '#050c1c'); g.fillRect(L, Y, R - L, 500); 
      const half = lerp(0, 640, 1) * (1 - k); // 中间还没冻住的一段
      for (let n = 0; n < 9; n++) { const y = Y + n * n * 1.9 + 4, amp = 3 + n * 0.7; path(Array.from({ length: 80 }, (_, m) => { const x = L + (m / 79) * (R - L); return [x, y + amp * Math.sin(x * 0.05 + now * 1.6 + n) * cl((half - Math.abs(x - 200)) / 60)]; })); ink(LAMP, 0.4 - n * 0.02, 1); }
      for (const e of [-1, 1]) { const edge = Array.from({ length: 15 }, (_, n) => { const u = n / 14; return [200 + e * Math.max(0, half * (0.62 + 0.4 * u) + (RND[n + 30][0] - 0.5) * 46 * cl(half / 40)), lerp(Y, 300, u ** 1.4)]; }), F = [...edge, [e < 0 ? L : R, 300], [e < 0 ? L : R, Y]]; path(F); g.closePath(); fill(shade(Y, 280, 'rgba(188,214,240,0.92)', 'rgba(84,122,178,0.9)')); path(edge); ink('255,255,255', 1 - ramp(k, 0.94, 1), 2); g.save(); path(F); g.closePath(); g.clip();
        for (let n = 0; n < 46; n++) { const [a, b, c, d] = RND[n + 90], y = Y + 6 + b * b * 180, x = 200 + e * a * 620, q = 0.5 + (y - Y) / 90; path([[x, y], [x + (14 + c * 20) * q, y + (d - 0.5) * 12 * q], [x + (24 + d * 30) * q, y + 8 * q], [x + (40 + c * 32) * q, y + (c - 0.2) * 14 * q]]); ink('255,255,255', 0.8, 1); path([[x + (14 + c * 20) * q, y + (d - 0.5) * 12 * q], [x + (8 + c * 16) * q, y + 15 * q]]); ink('60,96,150', 0.6, 0.9); } g.restore(); }
      for (const [x, y, z] of [[70, 226, 1], [318, 218, 0.85], [-90, 236, 1.1], [500, 232, 1]]) at(x, y, 0, () => { const q = ramp(s, 3, 7); g.scale(z, z); for (let m = -3; m <= 3; m++) { const t = -Math.PI / 2 + m * 0.2, len = 52 - Math.abs(m) * 6, ex = Math.cos(t) * len, ey = Math.sin(t) * len; seg(0, 0, ex, ey, ICE, 0.95, 1.6); for (let n = 2; n < 9; n++) { const u = n / 9; if (u > q) break; for (const d of [-0.8, 0.8]) seg(ex * u, ey * u, ex * u + Math.cos(t + d) * 7, ey * u + Math.sin(t + d) * 7, '255,255,255', 0.95, 1); } } });
      for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 77], q = cl(Math.sin(now * 1.4 + n * 2)); star(L + a * 1240, Y + 10 + b * 140, 0.7 + c * 0.6, k * q, ICE); }
    },
    bind({ s, now }) {
      sky(1.1); hills(236, L, R, 1); ground(238); const k = ramp(s, 0.4, 4), u = ramp(s, 2.6, 6.6); above(0.28, 200, 230);
      at(108, 104, 0, () => { g.scale(3, 3); const j = (1 - k) * 0.9; const P = [[-10, 3], [-3, -5], [3, 3], [9, -3], [-5, 9], [14, 4], [2, 11]].map(([a, b], n) => [a * (1 + j * 0.5), b * (1 + j * 0.5) + Math.sin(now * 0.7 + n) * j * 1.6]); const seq = [0, 1, 3, 5, 6, 4, 0], C = []; for (let n = 0; n < 6; n++) for (let m = 0; m < 9; m++) { const t = m / 9, a = P[seq[n]], b = P[seq[n + 1]], z = Math.sin(Math.PI * t) * 1.2; C.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t) + z, Math.atan2(b[1] - a[1], b[0] - a[0])]); } C.slice(0, Math.floor(C.length * k)).forEach(([a, b, t], n) => at(a, b, t, () => { ell(0, 0, 1.45, n % 2 ? 0.45 : 0.85); ink(GOLD, 1, 0.42); })); P.forEach(([a, b], n) => star(a, b, [0.9, 1, 0.8, 1.25, 0.8, 0.95, 0.75][n], 1, LAMP)); });
      at(294, 112, 0, () => { g.scale(2.1, 2.1); const N = [[-17, -30], [15, -26], [-6, 1], [0, -2], [6, -5], [-13, 30], [18, 26]]; for (const [a, b] of [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [5, 6]]) { const A = N[a], B = N[b], m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + u * (12 + Math.sin(now + a) * 2)], q = cl(1 - u * 0.45); const S = bez(...A, ...m, lerp(B[0], A[0], u * 0.35) + u * 2, B[1] + u * (22 - Math.abs(B[1] - A[1]) * 0.1), 18); path(S); ink(CLAYLINE, 1, 1.5); path(S); ink('60,40,30', 0.6, 0.5); if (u < 0.3) seg(B[0] - 1.6, B[1] - 1.6, B[0] + 1.6, B[1] + 1.6, GOLD, 1, 1); } N.forEach(([a, b], n) => star(a, b, [1.7, 1.3, 1.3, 1.4, 1.3, 1.2, 1.8][n], 1, n === 0 ? '255,176,130' : LAMP)); });
    },
    bear({ s, now }) {
      sky(1.15); const t = -0.55 + ramp(s, 0, 7) * 0.72 + Math.sin(now * 0.2) * 0.02, C = [200, 236];
      for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 260], r = 70 + a * 420, q = -Math.PI * (0.05 + b * 0.9) + t * 0.6; g.beginPath(); g.arc(C[0], C[1], r, q - 0.1 - c * 0.16, q); ink(LAMP, 0.34, 0.9); ell(C[0] + Math.cos(q) * r, C[1] + Math.sin(q) * r, 1.1, 1.1); fill(`rgba(${LAMP},0.9)`); }
      const put = (r, th, k, a) => at(C[0] + Math.cos(th) * r, C[1] + Math.sin(th) * r, th + Math.PI / 2, () => { // 星连成的熊：淡淡的身形，头朝前
        const B = [tube([[-30, 0, 10], [-16, -5, 13.5], [4, -4, 13], [19, -9, 13], [27, -8, 9]]), tube([[24, -9, 10], [35, -5, 8.5], [42, -2, 6.4], [52, 2, 3.6]]), tube([[-31, 4, 8], [-35, 17, 5], [-33, 30, 4.4], [-28, 32, 3.6]]), tube([[-22, 5, 7.6], [-19, 18, 5], [-20, 31, 4.4], [-14, 33, 3.6]]), tube([[14, 4, 7], [10, 18, 5], [8, 30, 4.4], [14, 32, 3.6]]), tube([[24, 0, 7.6], [28, 16, 5], [28, 30, 4.4], [34, 32, 3.6]]), tube([[32, -13, 3], [31, -16, 2.6]])]; g.scale(k, k); union(B, { f: '#1b2a52', c: LAMP, a: 0.6 * a, w: 0.8 }); inside(B, () => glow(0, 2, 50, 26, LAMP, 0.25)); const P = [[-34, -5], [-33, 30], [-14, -16], [6, -15], [24, -20], [10, 30], [51, 2], [30, 30]]; for (const [m, n] of [[1, 0], [0, 2], [2, 3], [3, 4], [4, 6], [3, 5], [4, 7]]) seg(...P[m], ...P[n], GOLD, 0.85 * a, 1.1); P.forEach(([x, y], n) => star(x, y, n % 3 ? 1.5 : 2, a, HOLY)); });
      put(140, -Math.PI / 2 + t + 0.34, 1.35, 1); put(136, -Math.PI / 2 + t - 0.42, 0.52, 0.95); put(148, -Math.PI / 2 + t - 0.72, 0.42, 0.95); put(134, -Math.PI / 2 + t - 0.98, 0.36, 0.9);
      hills(238, L, R, 1); ground(240); above(0.22, 200, 230);
    },
    /** 约伯的声音升向云；闪电出去，又一道道回到上面，排着应声 */
    bolts({ s, now }) {
      wash('#080d1e', '#1c2a4e'); const k = ramp(s, 1.4, 3.2), h = ramp(s, 4.6, 7); above(0.45, 200, 200); hills(224, L, R, 0.9); ground(226);
      const X = [-330, -210, -96, 40, 118, 200, 282, 360, 470, 590, 720]; X.forEach((x, n) => { const d = 1.4 + mod(n * 0.37, 1) * 1.8, a = ramp(s, d, d + 0.25), fly = 1 - ramp(s, d + 1.4, d + 2.6), q = 0.75 + 0.25 * Math.sin(now * 9 + n * 2); if (a * fly > 0.02) { bolt(x, 40, x + (RND[n][0] - 0.5) * 70, 222, a * fly * q, n * 9, 2.4); glow(x, 220, 60, 22, HOLY, 0.7 * a * fly); }
        if (h > 0.01) { bolt(x, 52, x + (n % 2 ? 7 : -7), 130, h * (0.8 + 0.2 * Math.sin(now * 3 + n)), n * 9 + 100, 2.6); glow(x, 60, 40, 40, HOLY, 0.6 * h); const t = mod(now * 0.4 + n * 0.13, 1); g.beginPath(); g.arc(x, 134, 6 + t * 20, 0.5, Math.PI - 0.5); ink(HOLY, 0.75 * h * (1 - t), 1.3); } });
      veil(34, 26, 1, now, 0, LAMP, '#1f2c52'); veil(-6, 34, 1, now, 40, PALE, '#182344'); heap(200, 206, 60, 20); const sh = 1 - ramp(s, 2, 3.4); soul(200, 196, 4.6, GOLD, now); for (let n = 0; n < 5; n++) { const t = mod(now * 0.35 + n / 5, 1); g.beginPath(); g.arc(200, 196, 10 + t * 130, -Math.PI * 0.68, -Math.PI * 0.32); ink(GOLD, 0.9 * (1 - t) * cl(sh + 0.25), 1.4); }
    },
    /** 天上的皮水袋一只只放倒，雨倒出来，底下的土粘成块 */
    skins({ s, now }) {
      wash('#0b1329', '#2a3a62'); above(0.35, 200, 200); const X = [[-300, 52, 60], [-190, 40, 66], [-90, 58, 58], [14, 44, 62], [104, 34, 74], [208, 46, 82], [306, 38, 72], [404, 54, 62], [500, 42, 66], [610, 56, 60], [710, 44, 64]];
      g.fillStyle = shade(206, 300, '#5a4434', '#241c22'); g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, CLAYLINE, 0.8, 1.3); const wet = ramp(s, 3.4, 7.4);
      X.forEach(([x, y, h], n) => { const d = 0.4 + mod(n * 0.41, 1) * 2, k = ramp(s, d, d + 1.8), rot = lerp(0, 2.45, k), top = [x, y + h * 0.1], c = [x + h * 0.02, y + h * 0.55]; const mx = c[0] + Math.sin(rot) * h * 0.52, my = c[1] - Math.cos(rot) * h * 0.52; if (k > 0.55) { const f = ramp(k, 0.55, 1); for (let m = -4; m <= 4; m++) { const P = Array.from({ length: 18 }, (_, q) => { const u = q / 17; return [mx + Math.sqrt(u) * 26 + m * (1.6 + u * 4.4) + Math.sin(u * 12 - now * 8 + m) * 0.9, my + u * u * (212 - my) * f + u * 6]; }); path(P); ink(m % 2 ? LAMP : PALE, 0.88, 1.5); } for (let m = 0; m < 6; m++) { const t = mod(now * 1.4 + m / 6, 1); ell(mx + 26 + (m - 2.5) * 9, 212 - Math.sin(Math.PI * t) * 9, 1.3, 1.3); fill(`rgba(${LAMP},${f * (1 - t)})`); } } at(...c, rot, () => skin(0, -h * 0.5, h)); });
      veil(18, 14, 0.95, now, 0, LAMP, '#26355f');
      for (let n = 0; n < 120; n++) { const [a, b, c, d] = RND[n + 180], gx = L + 30 + Math.floor(a * 26) * 47 + (Math.floor(b * 3) % 2) * 22, gy = 218 + Math.floor(b * 3) * 17, x = lerp(L + a * 1240, gx + (c - 0.5) * 20, wet), y = lerp(212 + b * 54, gy + (d - 0.5) * 8, wet), r = lerp(1.2, 6, wet) * (0.6 + c * 0.6); ell(x, y, r * 1.25, r * 0.8); fill(wet > 0.4 ? '#6e4f38' : '#8a6a4e'); ink(CLAYLINE, 0.4 + 0.35 * wet, 0.8); }
    },
    /** 树丛里蹲着的母狮，后面洞口露出幼狮；不画猎物 */
    lion({ s, now }) {
      sky(0.9); K.moon(338, 72, 0.9); hills(178, L, R, 0.9); ground(214); crag([[L, 60], [-330, 44], [-250, 70], [-170, 52], [-90, 76], [-30, 66], [18, 88], [58, 104], [92, 132], [116, 176], [128, 216]], 216, { seed: 61, f: '#1c2744' });
      path(spline([[-10, 217], [-8, 176], [14, 150], [48, 146], [78, 168], [88, 217]], 7)); g.closePath(); fill('#050812'); ink(LAMP, 0.75, 1.4);
      const cub = (x, y, k, e) => at(x, y, 0, () => { g.scale(k * e, k); const P = [tube([[-20, -5, 5], [-6, -8, 7], [10, -9, 6.4]]), tube([[14, -14, 6.6], [21, -12, 3.4]]), tube([[8, -4, 3], [20, -2, 2.4]]), tube([[9, -20, 2.2], [10, -21, 2]])]; union(P, { f: '#8a6c46', c: '236,200,140', w: 1 }); ell(18, -15, 0.8, 0.8); fill('#120c08'); g.beginPath(); g.moveTo(-23, -5); g.quadraticCurveTo(-32, -4, -33, -10 + Math.sin(now * 2 + x) * 2); ink('236,200,140', 1, 1.6); }); cub(34, 215, 1, 1); cub(58, 217, 0.86, -1);
      const br = Math.sin(now * 1.8) * 0.5, tw = Math.sin(now * 2.6) * 4, creep = ramp(s, 0.5, 5) * 14;
      at(212 + creep, 218, 0, () => { g.scale(1.36, 1.36); const c = '244,208,146', f = shade(-52, 0, '#b48a56', '#5a4230');
        g.beginPath(); g.moveTo(-46, -21); g.bezierCurveTo(-60, -22, -68, -8, -82, -7 + tw * 0.3); ink(c, 1, 4.4); g.beginPath(); g.moveTo(-46, -21); g.bezierCurveTo(-60, -22, -68, -8, -82, -7 + tw * 0.3); ink('110,82,54', 1, 2.4); ell(-83, -7 + tw * 0.3, 4, 2.6); fill('#3a281c'); ink(c, 1, 1);
        union([tube([[20, -18, 6], [36, -9, 4.4], [50, -4, 3.6], [58, -3, 3.4]])], { f: '#4a3626', c, a: 0.7, w: 1 });
        const P = [tube([[-42, -20, 11], [-24, -21, 12], [0, -21, 10.5 + br * 0.4], [22, -25, 11.5], [32, -26, 8]]), tube([[-38, -17, 11], [-26, -10, 8], [-38, -4, 3.6], [-22, -3, 3.4]]), tube([[13, -29, 7.5], [22, -31, 7]]), tube([[14, -24, 9], [18, -10, 5], [28, -4, 3.8], [40, -3, 3.6]]), tube([[30, -29, 9.4], [42, -32, 10.4], [48, -32, 9.6]]), tube([[48, -29.5, 7.4], [57, -27, 6], [60, -26.4, 5]]), tube([[38, -41, 4], [36.6, -43, 3.6]])]; union(P, { f, c, w: 1.1 });
        inside(P, () => { for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 50], u = -48 + a * 84, v = -31 + b * 20; seg(u, v, u - 4, v + 1.2, '60,40,26', 0.3, 0.7); } glow(-2, -9, 46, 7, '26,16,14', 0.8); }); g.beginPath(); g.arc(14, -28, 11, 0.4, 2.2); ink('60,40,26', 0.7, 1.1); g.beginPath(); g.arc(-27, -15, 12, -1.4, 0.9); ink('60,40,26', 0.7, 1.1);
        path([[48.6, -34.4], [52.6, -33.4], [50, -32.4]]); g.closePath(); fill('#ffe9a0'); ink('60,40,26', 1, 0.7); ell(51, -33.4, 0.7, 0.8); fill('#120c08'); path([[60, -31], [65, -30], [62.6, -27]]); g.closePath(); fill('#2a1a14'); g.beginPath(); g.moveTo(62.8, -27); g.quadraticCurveTo(61, -23.4, 53, -24.6); ink('60,40,26', 0.95, 1.1); ell(37.6, -42, 2, 2.4); fill('#5a4030'); for (const q of [0, 2, 4]) seg(56, -25.4 + q * 0.6, 67, -26 + q * 1.8, c, 0.6, 0.5); });
      for (let n = 0; n < 66; n++) { const [a, b, c] = RND[n + 330], x = L + a * 1240; if (x < 118 && x > -20) continue; const h = 18 + b * 26; grass(x, 224 + c * 16, x > 132 && x < 330 ? h * 0.62 : h, 6, c > 0.55 ? GREEN : '104,150,150', 0.95, now); }
      for (const [x, h] of [[132, 92], [352, 108], [376, 80], [470, 96], [560, 84], [690, 100]]) { for (let m = -3; m <= 3; m++) { const S = bez(x + m * 3, 232, x + m * 6, 232 - h * 0.6, x + m * 13 + Math.sin(now * 0.7 + m) * 2, 232 - h * (1 - Math.abs(m) * 0.09), 9); path(S); ink('104,150,150', 0.95, 1.5); S.forEach(([u, v], q) => { if (q > 2) for (const e of [-1, 1]) { ell(u + e * 4, v - 1.5, 4, 1.7, e * -0.6); fill('#2a5a56'); ink(GREEN, 0.75, 0.7); } }); } }
    },
    /** 乌鸦的雏鸟张着嘴朝上叫，跌跌撞撞地走；食物从上面来 */
    raven({ s, now }) {
      sky(0.8); hills(206, L, R, 0.9); above(0.75, 206, 224); ground(222); const k = ramp(s, 3.2, 7);
      for (const [x, w] of [[-250, 60], [-90, 44], [30, 30], [420, 50], [600, 66]]) crag([[x - w, 224], [x - w * 0.5, 206], [x, 200], [x + w * 0.6, 208], [x + w, 224]], 226, { seed: Math.abs(x) % 90, f: '#222e52' });
      const chick = (x, y, z, e, ph) => { const st = Math.sin(now * 3.2 + ph), cry = 0.6 + 0.4 * Math.sin(now * 5 + ph), wob = Math.sin(now * 1.6 + ph) * 0.13; at(x + Math.sin(now * 0.8 + ph) * 5, y, wob, () => { g.scale(z * e, z); const c = '168,186,232'; for (const q of [-1, 1]) { path([[q * 3 - 1, -11], [q * 3 + q * st * 3, -5], [q * 3 + q * st * 5, 0]]); ink(GOLD, 1, 1.6); seg(q * 3 + q * st * 5, 0, q * 3 + q * st * 5 + 5, 0, GOLD, 1, 1.4); }
        const P = [tube([[-13, -14, 3], [-4, -18, 9], [5, -23, 8]]), tube([[6, -26, 6.4], [8, -34, 6.6]])]; for (let n = 0; n < 9; n++) { const t = 2.4 + n * 0.34; seg(-3 + Math.cos(t) * 9, -19 + Math.sin(t) * 8, -3 + Math.cos(t) * 14, -19 + Math.sin(t) * 12, c, 0.7, 0.9); } union(P, { f: '#0d142a', c, w: 1.1 }); for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(-6 + n * 3, -19 + (n % 2) * 4, 2.6, 0.2, 2.4); ink(c, 0.5, 0.7); } union([tube([[-9, -20, 3], [-6, -14, 4.4], [-12, -9 - Math.abs(st) * 3, 1]])], { f: '#1a2446', c, w: 0.9 });
        // 朝上张开的嘴
        at(9, -39, -0.95, () => { path([[-1, -2.6], [10, -2.6 - cry * 3.4], [2, 0]]); g.closePath(); fill('#5a6a9c'); ink(c, 1, 0.9); path([[-1, 3], [9, 2.4 + cry * 2.6], [2, 0]]); g.closePath(); fill('#46558a'); ink(c, 1, 0.9); path([[1, -1.4], [5.4, 0], [1, 2]]); g.closePath(); fill('#c85c50'); }); ell(10.4, -32.4, 1, 1); fill('#fff0c0'); }); for (let n = 0; n < 3; n++) { const t = mod(now * 0.45 + n / 3 + ph, 1); g.beginPath(); g.arc(x + e * z * 14, y - z * 46, 5 + t * 34, -Math.PI * 0.72, -Math.PI * 0.28); ink(LAMP, 0.75 * (1 - t), 1.2); } };
      chick(112, 226, 1.25, 1, 0); chick(206, 238, 1.6, 1, 2.1); chick(292, 228, 1.2, -1, 4.2);
      const bx = lerp(430, 226, k), by = lerp(-60, 78, k) + Math.sin(now * 2) * 3; bird(bx, by, 0.98, { kind: 'raven', rot: lerp(-2.4, -2.75, k), flap: Math.sin(now * 5.4) * 0.8, c: '176,194,240' });
      for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 400], t = mod(now * 0.2 + a, 1), q = k * Math.sin(Math.PI * t); ell(lerp(206, 118 + b * 180, t), lerp(104, 220, t), 2.4, 1.8); fill(`rgba(${GOLD},${q})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
