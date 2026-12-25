// 《中论颂》第 1 品的画面，也是全书公用的零件（mula）。第 2–27 品从这里 import。
//
// 全书统一的说法：
// ・答的人（龙树）= 橙光 ANS，坐草垫；问的人（对方、大家平常的想法）= 青光 ASK，坐草垫。佛 = 莲花座上的金光（T.enthroned，照法华经）。
//   走的人、看的人、做事的人、贪恋的人……这些被检查的「人」= 蓝白光 LAMP（M.who）。
// ・实线、实心 = 大家以为它自己就立得住。M.faint(k, 画法)：k 从 0 到 1，把它变成虚线轮廓 = 「找不到能独立的它」。
//   虚线不是没有了：东西的样子还在，后面的山、地、灯火也都照旧亮着。不要把画面收成全黑、全空，会被看成虚无。
// ・依着另一样才有 = 两样东西中间一串来回走的小金点，M.lean(x0, y0, x1, y1, a)。拿掉一头，金点断掉，另一头跟着变虚线。
// ・种子和芽、田 = M.soil(y) 地的断面，M.grain 稻种，M.rice 稻子（st 0–9：芽、叶、茎……谷子）；M.plain(y) 平地，M.furrows 田垄。
// ・路 = M.road(y)：一条土路，M.feet 留下的脚印 = 已经走过的；没有脚印 = 还没走的；光脚下那一小段金色 = 正在走的。
// ・灯 = M.lamp 浅碟油灯，M.stand 灯放在石头上；火 = M.fire，柴 = M.logs。
// ・陶轮 = M.wheel(x, y, k, 转多快, 做到哪一步 0–1)，陶罐 M.pot，倒水的罐子 M.pour，一碗水 M.bowl，土块 M.clod。
// ・布 = M.cloth(x, y, w, h, 拆开多少)：由线织成的；房子 = M.house(x, y, k, [六个门窗各开多少])。
// ・M.stage(scenes)：每个布景写成 (t, s, B) => 画，t(a, b) 是这一刻从 a 到 b（0–1）走了多少。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, FIRE, JADE, OCHRE, PINK, RED, RND, tools } from './legacy/lotus-sutra-2.js';

export { BODHI, FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RED, RND, TAU, cl, lerp, ramp, makeFilm };
export const ASK = '116,212,214', ANS = '246,168,92', WATER = '126,184,236', CLAY = '#8a5434', EARTH = '#3a2a24';
/** 每个布景的起始样子：这本书的动作都照秒数演，不用参数 */
export const starts = (beats) => Object.fromEntries(beats.map((b) => [b.set, {}]));

export const mula = (K) => {
  const { g, at, ell, light, moon, path, ring, seg, sky } = K;
  const T = tools(K), { sh, veil, flood, hills, glow, flame, blossom } = T;
  const M = { T, dot: 0 };
  /** 填色。虚线状态时只留一层很淡的底 */
  const fill = (c) => { if (!M.dot) return K.fill(c); const q = g.globalAlpha; g.globalAlpha = q * 0.13; K.fill(c); g.globalAlpha = q; };
  /** 描线。虚线状态时描粗一点，手机小图上才看得见 */
  const ink = (c, a, w = 1) => (M.dot ? K.ink(c, Math.max(a, 0.9), Math.max(w, 1.5)) : K.ink(c, a, w));
  /** 实的样子（k=0）慢慢变成虚线轮廓（k=1） */
  const faint = (k, f, a = 0.8) => { const q = cl(k); if (q < 0.99) veil(1 - q, f); if (q > 0.01) veil(a * q, () => { const was = M.dot; M.dot = 1; g.setLineDash([1.7, 3.3]); f(); g.setLineDash([]); M.dot = was; }); };
  /** 互相依着：一串来回走的小金点，中间微微拱起 */
  const lean = (x0, y0, x1, y1, a = 1, n = 12, up = 16) => { if (a <= 0.02) return; for (let k = 0; k < n; k++) { const v = (T.now * 0.16 + k / n) % 1, u = k % 2 ? v : 1 - v, e = Math.sin(Math.PI * u); ell(lerp(x0, x1, u), lerp(y0, y1, u) - e * up + Math.sin(k * 2.7) * 2.6, 1.5, 1.5); K.fill(`rgba(${k % 3 ? GOLD : BODHI},${cl(a * Math.min(1, e * 2.4) * 0.95)})`); } };
  /** 散成的小金点，慢慢往上飘 */
  const motes = (x, y, w, h, a, n = 26) => { if (a <= 0.02) return; for (let k = 0; k < n; k++) { const v = (T.now * (0.06 + RND[k] * 0.06) + RND[k + 40]) % 1; ell(x + (RND[k + 80] * 2 - 1) * w + Math.sin(T.now * 0.7 + k) * 2, y - RND[k + 120] * h - v * 16, 1.1, 1.1); K.fill(`rgba(${GOLD},${cl(0.8 * a * Math.sin(Math.PI * v))})`); } };
  const near = (z, cx, cy, f) => { g.save(); g.translate(200, 150); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  const mat = (x, y, w) => { ell(x, y, w, w * 0.28); fill('#6a5a38'); ink(GOLD, 0.9, 1); for (let n = -3; n <= 3; n++) seg(x + n * w * 0.24, y - w * 0.16, x + n * w * 0.26, y + w * 0.16, GOLD, 0.45, 0.7); };
  /** 泥土的断面：y 是地面 */
  const soil = (y, c = '#3a2a24', wet = 0) => { flood(c, y); if (wet > 0) { g.fillStyle = `rgba(28,40,66,${0.45 * wet})`; g.fillRect(L, y, R - L, 400); } g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, y + Math.sin(x * 0.07) * 1.6); ink(OCHRE, 0.85, 1.6); for (let n = 0; n < 170; n++) { const x = lerp(L, R, RND[n]), v = y + 7 + RND[n + 200] * 150, r = 0.8 + RND[n + 400] * 2.6; ell(x, v, r * 1.5, r, RND[n + 50] * 3); if (n % 4) fill('rgba(190,140,96,0.22)'); else ink('190,140,96', 0.4, 0.7); } };
  /** 一粒稻种。fade 化开多少，ghost 只画轮廓 */
  const grain = (x, y, k, { rot = -0.5, fade = 0, ghost = 0, c = '#c79a48' } = {}) => at(x, y, rot, () => { g.scale(k, k); const o = () => sh('M-10 0 C-8 -6 4 -7 11 -1 C5 6 -7 6 -10 0 Z'); if (ghost) { g.setLineDash([1.6, 1.6]); o(); ink(BODHI, ghost, 0.7); g.setLineDash([]); return; } veil(1 - fade, () => { o(); fill(c); ink(BODHI, 0.95, 0.8); for (const d of [-2.4, 0, 2.4]) { g.beginPath(); g.moveTo(-8, d * 0.5); g.quadraticCurveTo(0, d * 1.5, 9, d * 0.2 - 0.8); ink('110,74,30', 0.7, 0.5); } }); if (fade > 0) for (let n = 0; n < 16; n++) { const a = RND[n] * TAU, q = 5 + fade * (4 + RND[n + 30] * 10); ell(Math.cos(a) * q * 1.3, Math.sin(a) * q * 0.7, 0.8, 0.8); fill(`rgba(${GOLD},${0.8 * Math.sin(Math.PI * cl(fade * 0.8 + 0.1))})`); } });
  const roots = (x, y, k, t) => { if (t <= 0.02) return; for (let n = 0; n < 7; n++) { const d = (n - 3) / 3, len = (34 - Math.abs(d) * 8) * k * t; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * len * 0.5, y + len * 0.4, x + d * len * 0.9 + Math.sin(n * 3) * 3, y + len); ink('226,206,170', 0.85, 1.1); } };
  const HS = [6, 24, 58, 88, 126, 140, 150, 156, 160, 160];
  /** 稻叶：又窄又长，先直直往上再弯下来 */
  const reedy = (x, y, d, len, c) => { const s = Math.sin(T.now * 0.9 + x * 0.1 + y * 0.1) * 1.4, X = x + d * len * 0.72, Y = y - len * 0.78 + s; g.beginPath(); g.moveTo(x - d, y + 3); g.bezierCurveTo(x + d * len * 0.04, y - len * 0.6, x + d * len * 0.34, y - len * 1.12, X, Y); g.bezierCurveTo(x + d * len * 0.36, y - len * 1.02, x + d * len * 0.12, y - len * 0.5, x + d, y + 3); g.closePath(); fill(c); ink(JADE, 0.95, 0.8); };
  /** 一株稻子，根在 (x, y)，st 长到哪一步（0–9：种子、芽、叶、茎、秆、节、穗胎、谷芒、花、稻谷），k 大小；dry 枯黄 */
  const rice = (x, y, k, st, { a = 1, dry = 0, tilt = 0 } = {}) => { if (st <= 0.03 || a <= 0.01) return; veil(a, () => at(x, y, tilt, () => {
    g.scale(k, k); const i = Math.min(8, Math.floor(st)), H = lerp(HS[i], HS[i + 1], cl(st - i)), sw = Math.sin(T.now * 0.8 + x * 0.05), P = (u) => [sw * u * u * 3, -H * u], green = dry > 0.5 ? '#6a5a34' : '#2f6a4a', line = dry > 0.5 ? '190,160,104' : JADE;
    if (st < 1.4) { const q = cl(st); g.beginPath(); g.moveTo(-1.6, 0); g.quadraticCurveTo(-5 * q, -H * 0.6, 3 * q, -H); g.quadraticCurveTo(3, -H * 0.5, 2, 0); g.closePath(); fill('#8fd0a0'); ink('214,244,214', 1, 0.9); }
    const lf = [[0.1, 1, 34, 1], [0.2, -1, 40, 1.4], [0.34, 1, 46, 2.2], [0.5, -1, 48, 2.9], [0.66, 1, 44, 3.6], [0.8, -1, 34, 4.4]];
    for (const [u, d, len, s0] of lf) { const q = ramp(st, s0, s0 + 1); if (q > 0.02) { const [px, py] = P(u); reedy(px, py, d, len * q * 1.15, green); } }
    if (st > 1) { g.beginPath(); for (let u = 0; u <= 1.001; u += 0.1) g.lineTo(...P(u)); ink(line, 1, lerp(2, 3, ramp(st, 1.5, 4))); g.beginPath(); for (let u = 0; u <= 1.001; u += 0.1) g.lineTo(...P(u)); ink(dry > 0.5 ? '120,96,56' : '58,124,84', 1, lerp(0.8, 1.5, ramp(st, 1.5, 4))); }
    const nd = ramp(st, 4, 5); if (nd > 0) for (const u of [0.18, 0.38, 0.6]) { const [px, py] = P(u); ell(px, py, 1.5 + 0.7 * nd, 1 + 0.5 * nd); fill('#b89a50'); ink(BODHI, 0.6 * nd, 0.6); }
    const [tx, ty] = P(1), sh0 = ramp(st, 5, 6), op = ramp(st, 6, 6.8), fl = ramp(st, 7, 7.7) * (1 - ramp(st, 8.2, 8.9)), fr = ramp(st, 8, 9), aw = ramp(st, 6.1, 7);
    if (op > 0.02) { const N = 14, bend = lerp(0.3, 1.9, fr), pts = [[tx, ty]]; let A = -Math.PI / 2 + 0.08; for (let n = 0; n < N; n++) { A += (bend / N) * (0.5 + n / N); const [X, Y] = pts.at(-1); pts.push([X + Math.cos(A) * 4.2 * op, Y + Math.sin(A) * 4.2 * op]); } path(pts); ink(line, 1, 1.3);
      const small = k < 0.45; for (let b = 1; b <= N; b += small ? 3 : 2) { const [X, Y] = pts[b], e = (b >> 1) % 2 ? 1 : -1, m = b === N ? 3 : small ? 3 : 5, dr = lerp(0.55, 1.5, fr), dir = -Math.PI / 2 + e * lerp(0.35, 0.8, fr) + bend * 0.35 * (b / N); let x1 = X, y1 = Y, q = dir; for (let n = 0; n < m; n++) { const to = Math.PI / 2, x0 = x1, y0 = y1; q += (e > 0 ? to - q : -to - Math.PI - q) * 0.16 * dr; x1 += Math.cos(q) * 6 * op; y1 += Math.sin(q) * 6 * op; seg(x0, y0, x1, y1, line, 0.9, 0.8); at(x1, y1, q + (n % 2 ? 0.5 : -0.5), () => { if (aw > 0 && !small) seg(4, 0, 4 + 9 * aw, 0, BODHI, 0.7, 0.5); ell(2.6, 0, 3.6, lerp(1.2, 2, fr)); fill(fr > 0.4 ? '#e0b04e' : '#6aa66c'); ink(fr > 0.4 ? BODHI : '190,230,180', 0.95, 0.5); if (fl > 0) { ell(4, n % 2 ? 2.8 : -2.8, 1.8, 1.8); fill(`rgba(255,250,232,${fl})`); } }); } } }
    if (sh0 > 0 && op < 1) { const q = 1 - op; g.beginPath(); g.moveTo(tx - 2, ty + 34); g.quadraticCurveTo(tx - 9 * sh0, ty + 8, tx, ty - 16 * sh0 * q); g.quadraticCurveTo(tx + 9 * sh0, ty + 8, tx + 2, ty + 34); g.closePath(); fill('#4c8a5c'); ink('200,240,200', 1, 1); for (const d of [-0.4, 0.4]) { g.beginPath(); g.moveTo(tx, ty + 30); g.quadraticCurveTo(tx + d * 11 * sh0, ty + 6, tx, ty - 12 * sh0 * q); ink(JADE, 0.6, 0.6); } } })); };
  const drop = (x, y, r, a = 1) => { g.beginPath(); g.moveTo(x, y - r * 1.9); g.quadraticCurveTo(x - r * 1.5, y, x, y + r); g.quadraticCurveTo(x + r * 1.5, y, x, y - r * 1.9); g.closePath(); fill(`rgba(${WATER},${0.85 * a})`); ink(LAMP, a, 0.8); };
  /** 一阵风：几条长短不一的弯线 */
  const breeze = (x, y, w, a, dir = 1) => { if (a <= 0.02) return; for (let n = 0; n < 5; n++) { const v = (T.now * 0.35 + n * 0.23) % 1, pts = []; for (let q = 0; q <= 1; q += 0.1) pts.push([x + dir * (lerp(-w, w * 0.5, v) + q * w * 0.5), y + n * 7 - 14 + Math.sin(q * 5 + n + T.now) * 3]); path(pts); ink(LAMP, a * Math.sin(Math.PI * v) * 0.8, 1.2); } };
  const smoke = (x, y, h, a) => { if (a <= 0.02) return; for (let n = 0; n < 12; n++) { const v = (T.now * 0.16 + n / 12) % 1; ell(x + Math.sin(v * 5 + n) * (2 + v * 6), y - v * h, 2 + v * 6, 2 + v * 5); fill(`rgba(${PALE},${0.2 * a * Math.sin(Math.PI * v)})`); } };
  /** 一捆芦苇，底在 (0,0)，往 tilt 歪 */
  const sheaf = (x, y, h, tilt, c, line) => at(x, y, tilt, () => { for (let n = 0; n < 11; n++) { const d = n - 5, X = d * h * 0.032, q = h * (0.9 + RND[n + 33] * 0.16); g.beginPath(); g.moveTo(X * 0.9, 0); g.quadraticCurveTo(X * 0.5, -h * 0.5, X * 1.7, -q); ink(line, 0.95, 2); g.beginPath(); g.moveTo(X * 0.9, 0); g.quadraticCurveTo(X * 0.5, -h * 0.5, X * 1.7, -q); ink(c, 1, 0.9); at(X * 1.7, -q, d * 0.05, () => { ell(0, -h * 0.05, h * 0.018, h * 0.07); fill(`rgb(${line})`); }); } for (const u of [0.42, 0.5]) seg(-h * 0.1, -h * u, h * 0.1, -h * u, OCHRE, 1, 2.4); });
  const pot = (x, y, h, c = '#8a5434') => at(x, y, 0, () => { g.scale(h / 40, h / 40); sh('M-9 -40 L9 -40 L7 -34 C24 -28 24 -6 10 0 L-10 0 C-24 -6 -24 -28 -7 -34 Z'); fill(c); ink(GOLD, 1, 1.2); for (const v of [-26, -21]) { g.beginPath(); g.moveTo(-17, v); g.quadraticCurveTo(0, v + 5, 17, v); ink(GOLD, 0.7, 0.8); } });
  const lamp = (x, y, k, lit = 1) => { if (lit > 0.02) { glow(x, y - 10 * k, 60 * k, GOLD, 0.4 * lit); flame(x + 9 * k, y - 7 * k, 20 * k * lit, lit, GOLD); } at(x, y, 0, () => { g.scale(k, k); sh('M-15 -9 C-13 3 9 3 13 -9 C6 -5 -8 -5 -15 -9 Z'); fill('#8a5434'); ink(GOLD, 1, 1.1); }); };
  const stand = (x, y, h, lit = 1, k = 1.3) => { path([[x - 17 * k, y], [x - 14 * k, y - h * 0.55], [x - 11 * k, y - h], [x + 10 * k, y - h - 1], [x + 14 * k, y - h * 0.6], [x + 18 * k, y]]); g.closePath(); fill('#5e4738'); ink(OCHRE, 0.95, 1.2); seg(x - 6 * k, y - h * 0.8, x - 9 * k, y - h * 0.3, PALE, 0.35, 1); seg(x + 6 * k, y - h * 0.6, x + 8 * k, y - h * 0.15, PALE, 0.35, 1); lamp(x, y - h, k, lit); };
  const mango = (x, y, r, a = 1) => { if (a <= 0.02) return; veil(a, () => at(x, y, 0.2, () => { g.beginPath(); g.moveTo(0, -r); g.bezierCurveTo(r * 1.1, -r, r * 1.1, r * 0.7, r * 0.1, r * 1.15); g.bezierCurveTo(-r * 0.9, r * 0.9, -r * 1.1, -r * 0.8, 0, -r); g.closePath(); fill('#d8903c'); ink(BODHI, 1, 1); g.beginPath(); g.arc(-r * 0.2, 0, r * 0.62, 2.4, 3.9); ink('255,232,170', 0.8, 1); seg(0, -r, 0, -r * 1.5, JADE, 1, 1.4); g.beginPath(); g.moveTo(0, -r * 1.3); g.quadraticCurveTo(r * 0.9, -r * 2, r * 1.5, -r * 1.2); g.quadraticCurveTo(r * 0.8, -r * 1.1, 0, -r * 1.3); fill('#2f6a4a'); ink(JADE, 1, 0.8); })); };
  /** 藤：沿 f(0..1) 走到 t，两边带小叶 */
  const vine = (f, t, { leaf = 9, a = 1, w = 2, c = JADE } = {}) => { if (t <= 0.02) return; path(Array.from({ length: 41 }, (_, n) => f((n / 40) * t))); ink(c, a, w); for (let n = 1; n < leaf; n++) { const u = n / leaf; if (u > t) break; const [x, y] = f(u), [X, Y] = f(Math.min(1, u + 0.02)), d = Math.atan2(Y - y, X - x) + (n % 2 ? 1 : -1) * 1.1; at(x, y, d, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(5, -4, 11, 0); g.quadraticCurveTo(5, 4, 0, 0); fill(c === JADE ? '#2f6a4a' : '#6a5a34'); ink(c, a, 0.8); }); } };
  /** 六样东西：地 水 火 风 空 识（或季节）。画在原点，大小约 40 */
  const clod = (k = 1) => { g.save(); g.scale(k, k); path([[-20, 6], [-17, -8], [-6, -15], [8, -13], [19, -3], [17, 9], [2, 13], [-12, 12]]); g.closePath(); fill('#7a5236'); ink(OCHRE, 1, 1.3); for (const [a, b, u, v] of [[-13, -5, -4, -9], [3, -7, 13, -2], [-9, 5, 3, 2], [6, 7, 14, 5]]) seg(a, b, u, v, '60,38,26', 0.9, 1.1); g.restore(); };
  /** 一碗水、一堆柴、一堆火 */
  const bowl = (x, y, k = 1, full = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-24, -14); g.bezierCurveTo(-20, 6, 20, 6, 24, -14); g.closePath(); fill('#7a4e34'); ink(GOLD, 1, 1.2); ell(0, -14, 24, 7); fill(full > 0.3 ? '#2a5c94' : '#3a261e'); ink(LAMP, 1, 1.1); });
  const logs = (x, y, k = 1, c = '#5a4030') => at(x, y, 0, () => { g.scale(k, k); for (const [a, b, u, v] of [[-34, -4, 30, -9], [-30, -10, 34, -3], [-22, -15, 24, -17]]) { const d = Math.atan2(v - b, u - a), n = Math.hypot(u - a, v - b); at(a, b, d, () => { g.beginPath(); g.moveTo(0, -4.5); g.quadraticCurveTo(n / 2, -6, n, -4); g.lineTo(n, 4); g.quadraticCurveTo(n / 2, 5.6, 0, 4.5); g.closePath(); fill(c); ink(OCHRE, 0.9, 1.1); ell(n, 0, 2.2, 4.2); fill('#a07a54'); ink(OCHRE, 1, 0.8); for (const w of [-1.4, 1.6]) seg(6, w, n - 8, w + 0.6, OCHRE, 0.35, 0.7); }); } });
  const fire = (x, y, k = 1, a = 1) => { if (a <= 0.02) return; glow(x, y - 20 * k, 90 * k, FIRE, 0.42 * a); flame(x - 13 * k, y - 8 * k, 36 * k * a, a); flame(x + 12 * k, y - 8 * k, 32 * k * a, a); flame(x, y - 9 * k, 56 * k * a, a); };
  /** 没点着的火：只有虚线的火苗 */
  const unlit = (x, y, h, a = 1) => { if (a <= 0.02) return; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - h * 0.42, y - h * 0.3, x - h * 0.1, y - h * 0.6, x, y - h); g.bezierCurveTo(x + h * 0.12, y - h * 0.6, x + h * 0.4, y - h * 0.3, x, y); ink('255,196,120', 0.95 * a, 1.5); if (h > 40) for (const d of [-1, 1]) { g.beginPath(); g.moveTo(x + d * h * 0.16, y); g.bezierCurveTo(x + d * h * 0.52, y - h * 0.16, x + d * h * 0.28, y - h * 0.4, x + d * h * 0.44, y - h * 0.62); g.bezierCurveTo(x + d * h * 0.34, y - h * 0.5, x + d * h * 0.12, y - h * 0.4, x + d * h * 0.14, y - h * 0.24); ink('255,196,120', 0.9 * a, 1.4); } g.beginPath(); g.moveTo(x - h * 0.05, y - 1); g.quadraticCurveTo(x + h * 0.16, y - h * 0.24, x + h * 0.02, y - h * 0.5); ink(FIRE, 0.95 * a, 1.3); g.setLineDash([]); };
  /** 带刺的枝：代表苦的感受。底在 (x, y) */
  const thorn = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b, c, d] of [[-2, -20, -13, -36], [2, -18, 14, -33], [0, -24, 2, -44]]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(a, b, c, d); ink('168,84,70', 1, 2.4); for (const u of [0.4, 0.62, 0.84]) { const X = 2 * u * (1 - u) * a + u * u * c, Y = 2 * u * (1 - u) * b + u * u * d, e = u === 0.62 ? 1 : -1; seg(X, Y, X + e * 7, Y - 4, RED, 1, 1.6); } } });
  /** 圆滑的岸：pts 是上沿，下面填满 */
  const bank = (pts, c = '#1f2c2c') => { g.beginPath(); g.moveTo(...pts[0]); for (let n = 1; n < pts.length - 1; n++) g.quadraticCurveTo(...pts[n], (pts[n][0] + pts[n + 1][0]) / 2, (pts[n][1] + pts[n + 1][1]) / 2); g.lineTo(...pts.at(-1)); g.lineTo(pts.at(-1)[0], 700); g.lineTo(pts[0][0], 700); g.closePath(); K.fill(c); ink(PALE, 0.7, 1.1); };
  const boulder = (x, y, k = 1, c = '#57504e') => at(x, y, 0, () => { g.scale(k, k); sh('M26 3 C24 -8 32 -14 40 -12 C50 -12 52 -2 48 3 Z'); fill(c); ink(PALE, 0.8, 1); sh('M-34 0 C-40 -12 -32 -26 -18 -29 C-8 -38 14 -36 22 -26 C36 -22 40 -8 34 0 C20 4 -18 4 -34 0 Z'); fill(c); ink(PALE, 0.95, 1.2); g.beginPath(); g.moveTo(-16, -26); g.quadraticCurveTo(-10, -16, -16, -8); ink(PALE, 0.45, 0.9); g.beginPath(); g.moveTo(10, -30); g.quadraticCurveTo(18, -18, 12, -10); g.lineTo(18, -3); ink(PALE, 0.45, 0.9); });
  /** 倒水的罐子：tilt 斜多少，水落到 y1；run 水流多大 */
  const pour = (x, y, h, tilt, y1, run = 1) => { const mx = x - Math.sin(tilt) * h * 0.98, my = y - Math.cos(tilt) * h * 0.98; if (run > 0.02) for (let n = -1; n <= 1; n++) { g.beginPath(); g.moveTo(mx + n * 1.6, my); g.quadraticCurveTo(mx - 8 + n * 2, my + 4, mx - 11 + n * 2.2, y1); ink(WATER, 0.85 * run, 1.6); } at(x, y, -tilt, () => pot(0, 0, h)); if (run > 0.02) for (let n = 0; n < 6; n++) { const v = (T.now * 1.4 + n / 6) % 1; ell(mx - 11 + (n - 2.5) * 5 * v, y1 - Math.sin(Math.PI * v) * 8, 1.3, 1.3); K.fill(`rgba(${LAMP},${0.8 * (1 - v) * run})`); } };
  /** 陶轮：贴地的厚圆盘，用手拨着转。spin 转多快，stage 泥做到哪一步（0 一团，1 成罐，-1 没有泥） */
  const lump = (s) => { const w = lerp(19, 17, s), h = lerp(17, 44, s), m = lerp(4, 9, s); g.beginPath(); g.moveTo(-m, -h); g.quadraticCurveTo(0, -h + lerp(-4, 2, s), m, -h); g.bezierCurveTo(m * lerp(2, 0.8, s), -h * 0.86, w * 1.35, -h * 0.6, w * 0.7, 0); g.lineTo(-w * 0.7, 0); g.bezierCurveTo(-w * 1.35, -h * 0.6, -m * lerp(2, 0.8, s), -h * 0.86, -m, -h); g.closePath(); fill(CLAY); ink(OCHRE, 1, 1.3); for (let n = 1; n < 5; n++) { const v = -h * (n / 5.4); g.beginPath(); g.moveTo(-w * 0.72, v); g.quadraticCurveTo(0, v + 4, w * 0.72, v); ink(OCHRE, 0.4, 0.8); } };
  const disc = (x, y, k, spin = 0) => at(x, y, 0, () => { g.scale(k, k); ell(0, 6, 17, 6); fill('#2c211c'); ell(0, 0, 50, 13); fill('#3e2c22'); ink(OCHRE, 0.8, 1.1); g.beginPath(); g.moveTo(-50, -9); g.lineTo(-50, 0); g.moveTo(50, -9); g.lineTo(50, 0); ink(OCHRE, 0.8, 1.1); ell(0, -9, 50, 13); fill('#66503c'); ink(OCHRE, 1, 1.2); const a = T.now * spin; for (let n = 0; n < 5; n++) { const q = a + (n / 5) * TAU; seg(Math.cos(q) * 20, -9 + Math.sin(q) * 5, Math.cos(q) * 44, -9 + Math.sin(q) * 11, OCHRE, 0.4, 0.9); } });
  const wheel = (x, y, k, spin = 0, stage = 0) => { disc(x, y, k, spin); if (stage >= 0) at(x, y - 9 * k, 0, () => { g.scale(k, k); lump(stage); }); };
  /** 转动：只有绕着走的弧，没有轮子 */
  const turning = (x, y, k, a = 1, sp = 3) => { for (let n = 0; n < 3; n++) { const q = T.now * sp + n * 2.1; ell(x, y - 9 * k, (30 + n * 11) * k, (8 + n * 2.9) * k, 0, q, q + 1.5); ink(BODHI, a * 0.95, 1.6); } };
  /** 一幅由线织成的布，挂在横枝上。un 拆开多少（横线一根根抽走，只剩直线），dye 颜色 */
  const cloth = (x, y, w, h, un = 0, { c = '#c8b48a', line = BODHI, a = 1 } = {}) => veil(a, () => { const nx = 17, ny = 22, S = (u, v) => [x + (u - 0.5) * w * (1 - 0.05 * v) + Math.sin(T.now * 0.8 + u * 5) * v * 2.2 * (1 + un * 2), y + v * h + Math.sin(u * 9) * 3 * v + Math.sin(u * Math.PI) * 5], solid = 1 - un; if (solid > 0.02) { g.beginPath(); for (let n = 0; n <= 20; n++) g.lineTo(...S(n / 20, 0)); for (let n = 20; n >= 0; n--) g.lineTo(...S(n / 20, solid)); g.closePath(); fill(c); } for (let n = 0; n <= nx; n++) { g.beginPath(); for (let m = 0; m <= 8; m++) g.lineTo(...S(n / nx, m / 8)); ink(line, 0.75, 0.9); } for (let m = 0; m <= ny; m++) { if (m / ny > solid) break; g.beginPath(); for (let n = 0; n <= 12; n++) g.lineTo(...S(n / 12, m / ny)); ink(line, m > ny - 3 ? 0.9 : 0.4, m > ny - 3 ? 1.3 : 0.8); } });
  const bough = (y, c = '104,82,64') => { g.beginPath(); g.moveTo(L, y + 20); g.bezierCurveTo(60, y - 6, 180, y + 6, 330, y - 6); g.quadraticCurveTo(520, y - 20, R, y - 6); ink(c, 1, 8); g.beginPath(); g.moveTo(L, y + 18); g.bezierCurveTo(60, y - 8, 180, y + 4, 330, y - 8); g.quadraticCurveTo(520, y - 22, R, y - 8); ink('150,122,92', 0.8, 1.2); for (let n = 0; n < 15; n++) { const X = L + 40 + n * 84; reedy(X, y + (X < 60 ? 14 : 0), n % 2 ? 1 : -1, 20, '#2f6a4a'); } };
  /** 平地：远山、草、散石；tone 地的颜色 */
  const plain = (y, tone = '#1c2a30') => { sky(1); hills(y); flood(tone, y); seg(L, y, R, y, PALE, 0.55, 1); for (let n = 0; n < 90; n++) { const v = RND[n + 300], X = lerp(L, R, RND[n]), Y = y + 5 + v * v * 110, q = 3 + v * 6; g.beginPath(); g.moveTo(X - 2, Y); g.quadraticCurveTo(X - 2, Y - q * 0.6, X - 4, Y - q); g.moveTo(X, Y); g.lineTo(X + 0.6, Y - q * 1.2); g.moveTo(X + 2, Y); g.quadraticCurveTo(X + 2, Y - q * 0.6, X + 5, Y - q); ink(JADE, 0.32, 0.8); } };
  /** 田垄：从远到近一道道 */
  const furrows = (y, c = '#33302a') => { sky(1); hills(y); flood(c, y); for (let n = 0; n < 9; n++) { const v = y + 4 + n * n * 1.7 + n * 3; g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, v + Math.sin(x * 0.03 + n) * (1 + n * 0.3)); ink(OCHRE, 0.5 - n * 0.02, 1 + n * 0.12); g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, v + 3 + n * 0.6 + Math.sin(x * 0.03 + n) * (1 + n * 0.3)); ink('24,20,20', 0.7, 1.4 + n * 0.3); } };
  /** 土路，横着穿过画面。y 路中间，w 半宽 */
  const road = (y, w = 17, c = '#5a4736') => { const e = (x, d) => y + d * w + Math.sin(x * 0.017 + d) * 3; g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, e(x, -1)); for (let x = R; x >= L; x -= 14) g.lineTo(x, e(x, 1)); g.closePath(); fill(c); for (const d of [-1, 1]) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, e(x, d)); ink(OCHRE, 0.55, 1); } for (let n = 0; n < 90; n++) { const x = lerp(L, R, RND[n + 500]), v = y + (RND[n + 600] * 1.7 - 0.85) * w; ell(x, v, 1 + RND[n + 700] * 1.8, 0.8 + RND[n + 700]); K.fill('rgba(206,170,124,0.3)'); } };
  /** 脚印：从 x0 到 x1，一左一右。光脚的样子 */
  const feet = (x0, x1, y, a = 1, step = 15, c = '34,24,20', z = 1) => { const d = Math.sign(x1 - x0) || 1, n = Math.floor(Math.abs(x1 - x0) / step); for (let k = 0; k <= n; k++) { const X = x0 + d * k * step, Y = y + (k % 2 ? 4 : -4); ell(X, Y, 4 * z, 2.1 * z); K.fill(`rgba(${c},${0.85 * a})`); ell(X + d * 4.4 * z, Y - 0.2, 1.9 * z, 2.3 * z); K.fill(`rgba(${c},${0.85 * a})`); } };
  /** 被检查的那个人：蓝白光；问的人、答的人：坐在草垫上的青光、橙光 */
  const who = (x, y, a = 1, r = 5, c = LAMP) => light(x, y, r * (1 + 0.05 * Math.sin(T.now * 2.1 + x)), c, a);
  const seat = (x, y, c, a = 1) => { if (a <= 0.02) return; veil(a, () => mat(x, y + 8, 15)); light(x, y - 2, 5.4 * (1 + 0.05 * Math.sin(T.now * 1.9 + x)), c, a); };
  const ask = (x, y, a = 1) => seat(x, y, ASK, a), ans = (x, y, a = 1) => seat(x, y, ANS, a);
  /** 草顶泥屋，六个门窗。open 各开多少，lit 里面多亮 */
  const house = (x, y, k, open, lit = 1) => at(x, y, 0, () => { g.scale(k, k); sh('M-60 0 C-64 -18 -60 -38 -54 -46 L54 -46 C61 -38 64 -18 60 0 Z'); fill('#5a4238'); ink(GOLD, 0.95, 1.2); [[-45, -12, 8, 12], [-27, -20, 8, 11], [-3, 0, 15, 31], [18, -17, 9, 12], [34, -24, 7, 9], [47, -10, 8, 12]].forEach(([X, v, w, h], n) => { const o = () => { g.beginPath(); g.rect(X - w / 2, v - h, w, h); }; o(); fill('#0c0c1c'); if (open[n] > 0 && lit > 0) { o(); fill(`rgba(224,156,84,${0.94 * open[n] * lit})`); } if (open[n] < 0.97) { const q = g.globalAlpha; g.globalAlpha = q * (1 - open[n]); o(); fill('#4a3228'); g.globalAlpha = q; } o(); ink(GOLD, 0.95, 1); }); sh('M-76 -38 C-62 -58 -40 -82 0 -84 C40 -82 62 -58 76 -38 C60 -44 48 -36 34 -42 C20 -36 8 -43 -6 -38 C-20 -43 -34 -36 -48 -42 C-58 -38 -66 -42 -76 -38 Z'); fill('#7a6034'); ink(GOLD, 1, 1.3); for (let n = -8; n <= 8; n++) { g.beginPath(); g.moveTo(n * 2.4, -82 + Math.abs(n) * 0.9); g.quadraticCurveTo(n * 6, -64, n * 8.2, -44); ink(GOLD, 0.4, 0.8); } });
  /** 一朵荷花，长在水里。h 茎高 */
  const waterlily = (x, y, h, k = 1) => { ell(x + 16 * k, y + 2, 17 * k, 4.4 * k); fill('#2f6a4a'); ink(JADE, 0.9, 0.9); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 5, y - h / 2, x, y - h); ink(JADE, 1, 2 * k); for (const d of [-2, 2, -1, 1, 0]) at(x, y - h, d * 0.42, () => { g.beginPath(); g.moveTo(0, 2); g.quadraticCurveTo(-9 * k, -11 * k, 0, -25 * k); g.quadraticCurveTo(9 * k, -11 * k, 0, 2); g.closePath(); fill(d ? '#c0708c' : '#e09ab2'); ink('255,214,226', 1, 0.9); }); };
  /** 包成放映员要的样子：t(a, b) 是这一刻演到哪 */
  const stage = (scenes) => Object.fromEntries(Object.entries(scenes).map(([k, f]) => [k, ({ s, now, B }) => { T.now = now; f((a, b) => ramp(s / B.dur, a, b), s, B); }]));
  return Object.assign(M, { fill, faint, lean, motes, near, mat, soil, grain, roots, reedy, rice, drop, breeze, smoke, sheaf, pot, lamp, stand, mango, clod, vine, bowl, logs, fire, unlit, thorn, bank, boulder, pour, lump, disc, wheel, turning, cloth, bough, plain, furrows, road, feet, who, ask, ans, house, waterlily, stage });
};

export const BEATS = [
  { at: '他从缘起说起', set: 'neither', dur: 7, p: {} },
  { at: '不是同一个，也不是各不相同', set: 'coming', dur: 7, p: {} },
  { at: '讲出缘起的是佛', set: 'bow', dur: 7, p: {} },
  { at: '从它自己生出来的东西', set: 'self', dur: 6.5, p: {} },
  { at: '从别的东西生出来的', set: 'other', dur: 7, p: {} },
  { at: '没有原因就生出来的', set: 'none', dur: 7, p: {} },
  { at: '条件一共四种', set: 'four', dur: 8, p: {} },
  { at: '并不在这些条件里面', set: 'inside', dur: 7, p: {} },
  { at: '专门把东西生出来', set: 'act', dur: 7.5, p: {} },
  { at: '那样东西才生出来', set: 'yet', dur: 7, p: {} },
  { at: '条件是谁的条件？」', set: 'whose', dur: 6.5, p: {} },
  { at: '还要条件做什么', set: 'full', dur: 6.5, p: {} },
  { at: '不是作为存在的东西产生', set: 'three', dur: 7.5, p: {} },
  { at: '再看「所缘」', set: 'object', dur: 7, p: {} },
  { at: '再看「前一刻」', set: 'before', dur: 7.5, p: {} },
  { at: '这个有了，那个就出现', set: 'shadow', dur: 7, p: {} },
  { at: '把条件一样样分开来找', set: 'gather', dur: 8, p: {} },
  { at: '却还是从这些条件里出来', set: 'stones', dur: 7, p: {} },
  { at: '也不是由它们自己构成', set: 'thread', dur: 7.5, p: {} },
  { at: '也不是由非条件构成', set: 'field', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, light, moon, path, seg, sky, water } = K;
  const M = mula(K), { T, faint, lean, motes, near, soil, grain, roots, rice, smoke, pot, lamp, stand, clod, bowl, boulder, pour, wheel, disc, turning, cloth, bough, unlit, bank, plain, furrows, fill, who, ask, ans, waterlily } = M;
  const { veil, hills, flood, glow, enthroned, tree, sh } = T;
  /** 一棵苗连着它的种子：g0 种子化开多少，st 长到哪 */
  const plant = (x, y, k, st, fade = 0) => { M.roots(x, y + 26 * k, k, cl(st)); grain(x, y + 26 * k, 1.5 * k, { fade }); g.beginPath(); g.moveTo(x, y + 24 * k); g.lineTo(x, y); if (st > 0.1) ink(JADE, 0.9, 2.4 * k); rice(x, y, k, st); };
  const scenes = {
    // 种子、芽、长高的苗，一样接着一样：没有断掉，也没有哪一样一直不变
    neither: (t) => {
      sky(1); hills(150); soil(170);
      const a = t(0.05, 0.3), b = t(0.3, 0.6), c = t(0.6, 0.95);
      grain(80, 206, 2.6, { fade: 0.5 * b }); 
      veil(b, () => plant(200, 170, 1.15, 1.1 * b, 0.45 * c)); veil(c, () => plant(318, 170, 1.05, 3.2 * c, 0.8));
      lean(98, 204, 184, 200, a * (1 - 0.3 * c), 14, 8); lean(216, 200, 304, 198, c, 14, 8);
    },
    // 芽没有从哪里来，也没有往哪里去
    coming: (t) => {
      sky(1); hills(150); soil(170);
      const come = t(0.08, 0.42), go = t(0.5, 0.95), st = lerp(1.2, 1.9, t(0, 1));
      veil(1 - 0.75 * t(0.4, 0.55), () => faint(1, () => rice(lerp(-10, 118, come), 150 - 34 * Math.sin(Math.PI * come), 1.5, 1.6), 0.75));
      veil(cl(go * 3), () => faint(1, () => rice(lerp(240, 345, go), 164 - 26 * go, 1.5, 1.7), 0.8 * (1 - 0.45 * go)));
      plant(200, 170, 1.7, st, 0.5); 
    },
    // 佛：缠在一起的藤和不停的浪平下来；龙树在岸边行礼
    bow: (t) => {
      sky(1); hills(160); const k = t(0.24, 0.9); water(0, 5, lerp(0.6, 0.015, k), 172);
      glow(200, 90, 150, GOLD, 0.25 * k); enthroned(200, 168, 104, 1);
      bank([[L, 254], [60, 244], [130, 250], [210, 264], [300, 256], [R, 250]], '#1b2a2c');
      const q = t(0.3, 0.7); ans(lerp(96, 112, q), lerp(244, 252, q));
      for (let n = 0; n < 6; n++) { const w = 34 - n * 4; seg(200 - w * k, 178 + n * 9, 200 + w * k, 178 + n * 9, GOLD, 0.5 * k, 1.2); }
    },
    // 从自己：要从自己生出来，它就得先在那里
    self: (t) => {
      sky(1); hills(150); soil(170); const a = t(0.08, 0.5), b = t(0.6, 0.98);
      plant(150, 170, 1.7, 1.5, 0.4);
      veil(cl(a * 2), () => faint(1, () => rice(lerp(150, 258, a), 170 - Math.sin(Math.PI * a) * 40, 1.7, lerp(0.6, 1.6, a)), 0.95 - 0.45 * b));
      motes(258, 170, 24, 70, b, 40); lean(160, 120, 250, 130, a * (1 - b), 12, 24);
    },
    // 从别的：石头里生不出芽；两样并在一起，中间也没有
    other: (t) => {
      plain(186, '#26282c'); const a = t(0.08, 0.35), b = t(0.45, 0.8);
      boulder(96, 210, 1.5); veil(a, () => faint(1, () => rice(96, 166, 1.2, 1.7 * a), 0.9));
      veil(b, () => { at(lerp(330, 262, b), 208, 0, () => rice(0, 0, 1.25, 1.8)); }); boulder(lerp(400, 334, b), 214, 1.25, '#5e4a44');
      veil(t(0.72, 0.95), () => faint(1, () => rice(298, 208, 1.1, 1.6), 0.9)); motes(298, 200, 16, 60, t(0.8, 1), 20);
    },
    // 没有原因：没有土、没有种子，空中、水上、石头上都冒不出来
    none: (t) => {
      sky(1); hills(176); water(0, 5, 0.02, 184); bank([[204, 300], [214, 200], [340, 188], [460, 194], [R, 188]], '#26282c');
      boulder(352, 204, 1.1);
      [[72, 96, 0], [168, 60, 0.12], [262, 108, 0.24], [110, 210, 0.36], [330, 74, 0.44], [296, 222, 0.54], [-90, 120, 0.2], [500, 110, 0.3], [-240, 90, 0.4], [650, 80, 0.5]].forEach(([x, y, d], n) => { const u = t(0.03 + d, 0.2 + d), v = t(0.3 + d * 0.9, 0.52 + d * 0.9); veil(u, () => faint(1, () => { M.roots(x, y, 0.7, u); rice(x, y, 0.95, 1.7 * u); }, 0.95 - 0.55 * v)); motes(x, y, 14, 46, v, 14); });
    },
    // 四种条件：种子；心对着的一朵花；刚灭的灯接着点亮的灯；引到田里的水
    four: (t) => {
      sky(1); hills(140); flood('#26302e', 142); seg(L, 142, R, 142, PALE, 0.5, 1);
      const [a, b, c, d] = [0, 0.22, 0.44, 0.66].map((n) => t(0.02 + n, 0.22 + n));
      g.save(); veil(d, () => { for (const [w, c0] of [[26, '#5a4736'], [19, '#1f4a78']]) { g.beginPath(); g.moveTo(R, 156); g.bezierCurveTo(420, 150, 350, 176, 316, 214); g.bezierCurveTo(296, 240, 250, 246, 226, 276); g.strokeStyle = c0; g.lineWidth = w; g.stroke(); } for (let n = 0; n < 9; n++) { const v = (T.now * 0.12 + n / 9) % 1, x = lerp(420, 250, v), y = 152 + v * v * 98; g.beginPath(); g.ellipse(x, y, 7, 2.6, -0.5, 0.3, 2.6); ink('110,160,214', Math.sin(Math.PI * v) * 0.8, 1); } }); g.restore();
      veil(a, () => { ell(66, 222, 42, 12); K.fill('#4a3428'); ink(OCHRE, 0.8, 1); grain(66, 214, 2.6); });
      veil(b, () => { waterlily(150, 172, 26, 0.9); who(92, 160, 1, 5); }); lean(100, 158, 138, 144, b, 8, 4);
      veil(c, () => { stand(234, 206, 22, 0, 0.85); smoke(244, 176, 34, 1); stand(288, 196, 22, c, 0.85); });
    },
    // 切开来看：种子里、土块里都没有芽
    inside: (t) => {
      sky(1); hills(196); flood('#22282e', 200); seg(L, 200, R, 200, PALE, 0.5, 1); const o = t(0.1, 0.4), gone = t(0.55, 0.92);
      // 横着的一粒大种子、一块土，从中间切成两段，断面朝外
      const half = (x, y, w, h, c, inner, line, d) => { const X = x + d * o * 24; g.beginPath(); g.moveTo(X, y - h); g.bezierCurveTo(X + d * w * 0.6, y - h, X + d * w, y - h * 0.5, X + d * w, y + h * 0.15); g.bezierCurveTo(X + d * w * 0.9, y + h * 0.8, X + d * w * 0.5, y + h, X, y + h); g.closePath(); K.fill(c); ink(line, 1, 1.6); for (const q of [-0.45, 0, 0.45]) { g.beginPath(); g.moveTo(X, y + q * h); g.quadraticCurveTo(X + d * w * 0.6, y + q * h * 1.1, X + d * w * 0.94, y + h * 0.12); ink('60,38,20', 0.5, 1); } if (o > 0.05) { ell(X, y, h * 0.3 * o, h); K.fill(inner); ink(line, 0.9, 1.1); } };
      for (const d of [-1, 1]) { half(120, 186, 62, 27, '#c79a48', '#efe2bc', BODHI, d); half(300, 188, 46, 32, '#6a4632', '#4e3224', OCHRE, d); }
      veil(o, () => { for (const [x, y, k] of [[120, 196, 1.5], [300, 200, 1.4]]) faint(1, () => rice(x, y, k, 1.6), 0.95 - 0.6 * gone); }); motes(120, 180, 16, 70, gone, 26); motes(300, 180, 16, 60, gone, 20);
    },
    // 「作用」：只有转动，没有轮子；只有轮子和泥，没有转动
    act: (t) => {
      plain(196, '#2a2a30'); const a = t(0.1, 0.45), b = t(0.5, 0.9), x = lerp(200, 292, a);
      pot(40, 200, 34); pot(66, 206, 28); pot(12, 212, 34); bowl(200, 270, 0.7); wheel(x, 222, 1.15, 6 * (1 - a), 0.8 - 0.7 * a); who(lerp(262, 356, a), 196, 1); 
      turning(lerp(200, 104, a), 222, 1.15, 1 - 0.55 * b, 4); veil(a, () => faint(1, () => disc(104, 222, 1.15), 0.8));
      if (b > 0.01) motes(104, 206, 40, 40, b, 24);
    },
    // 种子、水、土都摆好了，芽还没有出来
    yet: (t) => {
      furrows(168); const k = t(0.35, 0.9);
      ell(200, 226, 46, 13); K.fill('#1e1816'); ink(OCHRE, 0.9, 1.2);
      const four = () => { grain(92, 200, 2.4); bowl(134, 262, 0.95); at(302, 196, 0, () => clod(1.1)); M.pot(286, 268, 40); };
      faint(0.75 * k, four, 0.9); for (const [x, y] of [[92, 196], [134, 246], [302, 192], [286, 246]]) lean(x, y, 200, 222, (1 - k) * t(0, 0.15), 9, 12);
      ask(40, 236, t(0, 0.2));
    },
    // 还没有的东西：水往空空的坑里浇
    whose: (t) => {
      sky(1); hills(150); soil(180); const k = t(0.15, 0.4); path([[166, 180], [180, 198], [222, 200], [236, 180]]); g.closePath(); K.fill('#141a2c'); ink(OCHRE, 1, 1.3);
      veil(1, () => faint(1, () => rice(200, 196, 1.05, 3.4), 0.7 * (1 - 0.35 * t(0.5, 1)))); who(326, 106, 1);
      pour(300, 118, 54, lerp(0.2, 1.65, k), 192, t(0.32, 0.45)); g.globalAlpha = t(0.45, 0.95); ell(200, 197, 24, 4.5); K.fill('#2a5c94'); ink(LAMP, 0.9, 1); g.globalAlpha = 1;
      for (let n = 0; n < 7; n++) { const v = t(0.5 + n * 0.03, 0.9); seg(178 + n * 7, 202, 176 + n * 7.6, 202 + 34 * v, WATER, 0.6 * v, 1.2); }
    },
    // 已经有了的东西：稻子早就结了谷，水还在浇，漫出去了
    full: (t) => {
      sky(1); hills(150); soil(180); const k = t(0.1, 0.35), f = t(0.35, 1);
      for (const x of [-200, -110, 30, 480, 580]) rice(x, 182, 0.8, 9); g.globalAlpha = f; ell(200, 184, 60 + 190 * f, 5 + 3 * f); K.fill('#2a5c94'); ink(LAMP, 0.9, 1); g.globalAlpha = 1;
      rice(188, 184, 1, 9); rice(160, 186, 0.9, 9); rice(214, 188, 0.88, 9); who(356, 116, 1); pour(330, 128, 54, lerp(0.2, 1.65, k), 184, t(0.28, 0.4));
      for (let n = 0; n < 9; n++) { const v = (T.now * 0.3 + n / 9) % 1; seg(200 + (n % 2 ? 1 : -1) * (40 + v * 160), 184, 200 + (n % 2 ? 1 : -1) * (52 + v * 160), 184, LAMP, f * Math.sin(Math.PI * v), 1.1); }
    },
    // 三样都摆出来：做好的罐子、空的轮子、一半实一半虚的；泥往哪里加都不对
    three: (t) => {
      plain(190, '#2a2a30'); for (const x of [84, 200, 316]) disc(x, 220, 0.9, 0);
      at(84, 212, 0, () => { g.scale(0.95, 0.95); M.lump(1); }); veil(t(0.05, 0.2), () => faint(1, () => at(200, 212, 0, () => { g.scale(0.95, 0.95); M.lump(1); }), 0.75));
      for (const d of [0, 1]) { g.save(); g.beginPath(); g.rect(d ? 316 : 240, 100, 76, 130); g.clip(); (d ? (f) => faint(1, f, 0.8) : (f) => f())(() => at(316, 212, 0, () => { g.scale(0.95, 0.95); M.lump(1); })); g.restore(); }
      const u = t(0.1, 0.35) + t(0.42, 0.62) + t(0.7, 0.92), x = 28 + (u <= 1 ? u * 56 : 56 + (u - 1) * 116), y = 128 - 20 * Math.abs(Math.sin(u * Math.PI)); at(x, y, 0, () => clod(0.75)); who(x, y - 20, 1, 4.6);
    },
    // 心和它所对的花：花不在，对着花的那一头也落了空
    object: (t) => {
      sky(1); hills(160); water(0, 6, 0.02, 168); const k = t(0.3, 0.85);
      bank([[L, 224], [70, 210], [150, 208], [164, 300]]);
      M.mat(84, 214, 18); who(84, 200, 1, 6.5); faint(k, () => waterlily(286, 214, 74, 1.7)); lean(100, 194, 268, 130, 1 - k, 18, 18); motes(286, 170, 30, 70, k, 30);
      veil(k, () => faint(1, () => { path([[100, 194], [150, 172], [196, 158]]); ink(LAMP, 0.6, 1.2); }));
    },
    // 前一刻：没点过的灯谈不上灭；灭了的灯点不着下一盏
    before: (t) => {
      sky(1); hills(186); flood('#20232e', 190); seg(L, 190, R, 190, PALE, 0.5, 1); const a = t(0.05, 0.35), b = t(0.42, 0.9);
      stand(96, 226, 30, 0, 1.7); unlit(112, 184, 38, a * (1 - 0.4 * b));
      const lit = 1 - t(0.45, 0.6); stand(222, 226, 30, lit, 1.7); smoke(238, 184, 70, t(0.5, 0.65)); stand(334, 232, 26, 0, 1.6); lean(240, 172, 346, 192, lit * a, 10, 14);
      unlit(349, 195, 36, t(0.6, 0.85));
    },
    // 「这个有了，那个就出现」：树和树影。树没有自己站得住的本质，影子也跟着松开
    shadow: (t) => {
      sky(1); moon(78, 58, 1); plain2(); const k = t(0.35, 0.92), e = t(0.02, 0.3);
      const shade = () => { path([[196, 208], [236, 216], [300, 226], [384, 236], [372, 250], [290, 246], [226, 230], [190, 214]]); g.closePath(); fill('rgba(8,12,24,0.75)'); ell(340, 240, 64 * e, 17 * e, 0.12); fill('rgba(8,12,24,0.75)'); if (M.dot) ink(LAMP, 0.9, 1); };
      veil(e, () => faint(k, shade)); faint(k, () => tree(190, 212, 1.15)); lean(214, 204, 330, 232, e * (1 - k), 14, 6);
    },
    // 分开看，没有芽；合到一堆，里面也没有
    gather: (t) => {
      furrows(150); const k = t(0.4, 0.72), a = t(0.76, 0.98), P = [[58, 196, 170, 214], [140, 188, 196, 200], [262, 188, 214, 218], [346, 200, 236, 204]];
      const X = P.map(([x, y, u, v]) => [lerp(x, u, k), lerp(y, v, k)]);
      if (k > 0) { ell(202, 226, 60 * k, 15 * k); K.fill('#4a3428'); ink(OCHRE, 0.9, 1.1); }
      at(...X[1], 0, () => clod(1.15)); bowl(X[3][0], X[3][1] + 6, 0.85); at(X[2][0], X[2][1], 0, () => clod(0.95)); grain(X[0][0], X[0][1], 2.4);
      for (const [n, [x, y]] of P.entries()) { const u = t(0.02 + n * 0.08, 0.16 + n * 0.08) * (1 - t(0.36, 0.46)); veil(u, () => faint(1, () => rice(x, y - 18, 0.8, 1.7), 0.9)); }
      veil(a, () => faint(1, () => rice(202, 194, 1.5, 1.8), 0.9)); motes(202, 196, 26, 80, a, 30);
    },
    // 不是条件的东西：石头、炭、贝壳、沙，凭什么不也冒出芽来
    stones: (t) => {
      sky(1); hills(166); flood('#4a4238', 172); seg(L, 172, R, 172, OCHRE, 0.7, 1.1); for (let n = 0; n < 120; n++) { ell(lerp(L, R, RND[n]), 178 + RND[n + 90] * 110, 1.4, 0.9); K.fill('rgba(236,210,160,0.35)'); }
      const Q = [[74, 214, 1.1], [196, 206, 1.35], [322, 216, 1.15], [-120, 210, 1.3], [520, 212, 1.2]]; boulder(74, 226, 1.05); M.logs(196, 232, 1.4, '#1c1a1e'); at(322, 230, 0.12, () => pot(0, 0, 46));
      boulder(-120, 224, 1.3); boulder(520, 226, 1.2);
      Q.forEach(([x, y, k], n) => { const u = t(0.08 + (n % 3) * 0.2, 0.4 + (n % 3) * 0.2); veil(u, () => faint(1, () => rice(x, y - 14 * k, k, 2.3 * u), 0.95)); });
    },
    // 布由线织成；线又由棉絮捻成：哪里都没有「自己做成自己」的东西
    thread: (t) => {
      sky(1); hills(214); flood('#20262c', 218); seg(L, 218, R, 218, PALE, 0.5, 1); const u = t(0.08, 0.5), v = t(0.55, 0.92); bough(38);
      veil(1 - 0.35 * v, () => cloth(lerp(200, 130, t(0.5, 0.75)), 44, 170, 138, u));
      veil(v, () => { const X = 316, Y = 196; for (let n = 0; n < 15; n++) { const a = n * 2.4, q = Math.sqrt(n) * 9; ell(X + Math.cos(a) * q, Y - 6 + Math.sin(a) * q * 0.5, 11, 9); K.fill('rgba(236,232,220,0.75)'); ink('255,252,240', 0.5, 0.7); } g.beginPath(); g.moveTo(X, Y - 16); for (let n = 1; n <= 20; n++) g.lineTo(lerp(X, 206, n / 20), lerp(Y - 16, 176, n / 20) + Math.sin(n * 1.5 + T.now) * 2.4); ink(BODHI, 1, 1.6); });
    },
    // 整片田还是长着：样样东西互相依着。问的人和答的人坐在田边
    field: (t) => {
      furrows(136, '#2c322a'); const k = t(0.05, 0.75), lean1 = t(0.5, 0.95); glow(200, 150, 240, GOLD, 0.16 * lean1);
      for (let r = 0; r < 4; r++) for (let n = 0; n < 17; n++) { const x = L + 30 + n * 72 + r * 31 + RND[n + r * 20] * 16, y = 154 + r * r * 7 + r * 9; if (r === 3 && x > 20 && x < 110) continue; rice(x, y, 0.3 + r * 0.13, lerp(0.8, RND[n + r * 9] < 0.35 ? 3.7 : 8 + RND[n + r * 9], k)); }
      const P = [[118, 246], [196, 214], [270, 250], [340, 220]]; for (let n = 0; n < 3; n++) lean(P[n][0], P[n][1], P[n + 1][0], P[n + 1][1], lean1, 14, 12);
      ask(44, 244); ans(86, 256);
    },
  };
  function plain2() { hills(180); flood('#25323a', 184); seg(L, 184, R, 184, PALE, 0.5, 1); T.grass(196, 280, 90); }
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
