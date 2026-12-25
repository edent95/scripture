// 《哥林多前书》第 1 章的画面：写信、分成四派、十字架的道理、被挑中的是谁。和第 13 章同一套说法：
// 保罗 = 橙光；哥林多的众人 = 蓝白光；基督、上帝给的 = 金光，不画样子；纷争 = 红。亚波罗 = 青，矶法（彼得）= 淡紫。
// 十字架只画两根木头，上面没有人。第 2 到 4 章共用这里的 tools（海港、房子、十字架、卷轴……）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const PAUL = '246,146,74', APOL = '112,208,200', CEPH = '188,164,238', RED = '226,104,80', BRONZE = '222,156,96', FAIR = '255,240,212', CLAY = '240,196,140';
export const LAND = '#111a33', BODY = '#1a2748', WOOD = '#4a3428', PAPER = '#3a3650';

const LINES = (() => { const q = seeded(29); return Array.from({ length: 12 }, () => { const out = []; let x = 0; while (x < 1) { const w = 0.03 + q() * 0.07; out.push([x, Math.min(1, x + w), q()]); x += w + 0.025; } return out; }); })();
/** 随手站着的人：在 y0 到 y1 之间散开，彼此隔开 gap 那么远 */
export const scatter = (seed, count, x0, x1, y0, y1, gap = 24, ok = () => true) => { const q = seeded(seed), out = []; for (let t = 0; t < 6000 && out.length < count; t++) { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0); if (!ok(x, y) || out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 1.6) < gap)) continue; out.push([x, y, q()]); } return out; };

/** 各封书信共用的假字：连着写的短笔画，不成任何字母。只加进当前路径，由外面描线。从 (x, y) 起、长 len，z 放大几倍，m 换一种排法 */
const INKS = (() => { const q = seeded(1907); return Array.from({ length: 211 }, () => q()); })();
export const cursive = (g, x, y, len, m = 0, z = 1) => {
  let u = 0, n = Math.abs(Math.round(m * 37)); const rnd = (k) => INKS[(n * 7 + k * 61) % 211];
  while (u < len - 0.8) {
    const v = Math.min(len - u, (1.7 + rnd(0) * 2) * z), X = x + u, k = Math.floor(rnd(1) * 6), h = (2 + rnd(2) * 1.1) * z;
    if (k === 0) { g.moveTo(X, y - h * 0.3); g.quadraticCurveTo(X + v * 0.35, y - h * 1.25, X + v, y - h * 0.1); }
    else if (k === 1) { g.moveTo(X, y - h * 0.8); g.quadraticCurveTo(X + v * 0.4, y + h * 0.5, X + v, y - h * 0.5); }
    else if (k === 2) { g.moveTo(X, y - h * 0.45); g.quadraticCurveTo(X + v * 0.5, y - h * 0.7, X + v, y - h * 0.5); }
    else if (k === 3) { g.moveTo(X + v * 0.7, y - h * 0.9); g.quadraticCurveTo(X + v * 0.45, y, X + v * 0.1, y + h * 0.5); }
    else if (k === 4) { g.moveTo(X, y - h * 0.2); g.bezierCurveTo(X + v * 0.3, y - h * 1.2, X + v * 0.6, y + h * 0.7, X + v, y - h * 0.4); }
    else { g.moveTo(X + v * 0.6, y - h * 0.8); g.quadraticCurveTo(X, y - h * 0.6, X + v * 0.25, y - h * 0.15); g.quadraticCurveTo(X + v * 0.5, y + h * 0.1, X + v, y - h * 0.3); }
    u += v + (0.5 + rnd(3) * 0.5) * z; n++;
  }
};
/** 纸草卷还没展开的那一头：一卷纸，没有木轴；中心 (x, y)，纸高 h，卷的半径 r */
export const rollEnd = ({ g, ell, fill, ink, seg }, x, y, h, r, c = '#75664f') => {
  const t = y - h / 2 - 1.5, b = y + h / 2 + 1.5; g.beginPath(); g.moveTo(x - r, t); g.lineTo(x - r, b); g.ellipse(x, b, r, r * 0.4, 0, Math.PI, 0, true); g.lineTo(x + r, t); g.closePath(); fill(c); ink(FAIR, 0.95, 1.2);
  for (const q of [-0.4, 0.3]) seg(x + q * r, t + 3, x + q * r, b + 1, FAIR, 0.25, 0.7); ell(x, t, r, r * 0.4); fill('#4a4036'); ink(FAIR, 0.95, 1); g.beginPath(); for (let q = 0; q < 11; q += 0.5) g.lineTo(x + Math.cos(q) * r * (0.8 - q * 0.065), t + Math.sin(q) * r * 0.4 * (0.8 - q * 0.065)); ink(FAIR, 0.65, 0.7);
};
/** 石版上的刻痕，照出埃及记第 24 章的石版：三种很短的刻笔。只加进当前路径。中心 (x, y)，宽 w，rows 行，行距 dy；k 刻到几成，z 放大几倍 */
export const carve = (g, x, y, w, rows, dy, { k = 1, z = 1, m = 0 } = {}) => {
  for (let r = 0; r < rows; r++) { let u = -w / 2 + INKS[(m + r * 5) % 211] * 2 * z, n = m + r * 23; const y0 = y + (r - (rows - 1) / 2) * dy - 2.2 * z, end = w / 2 - INKS[(m + r * 11) % 211] * w * 0.12;
    while (u < end - 1.5 * z) { const v = (2 + INKS[n % 211] * 3.4) * z, t = Math.floor(INKS[(n * 3 + 60) % 211] * 3), X = x + u; if ((r + (u + w / 2) / w) / rows > k) return;
      if (t === 0) { g.moveTo(X, y0); g.lineTo(X + v * 0.6, y0 + 4.4 * z); } else if (t === 1) { g.moveTo(X, y0 + 4 * z); g.lineTo(X + v * 0.5, y0 + 0.6 * z); g.lineTo(X + v, y0 + 3 * z); } else { g.moveTo(X, y0); g.lineTo(X, y0 + 4.6 * z); g.moveTo(X, y0 + 2 * z); g.lineTo(X + v * 0.7, y0 + 1.4 * z); }
      u += v + 2 * z; n++; } }
};

/** 罗马石墙上的窗洞：石过梁、石窗台，两边往里收，没有铁条。中心 (x, y)，洞宽 w 高 h；洞里的东西先画好 */
export const stoneWin = ({ g, path, fill, ink }, x, y, w, h, { sill = 1 } = {}) => {
  const t = Math.min(9, w * 0.17), u = Math.min(8, h * 0.17), X = w / 2, Y = h / 2, B = (p, c, a, l) => { path(p); g.closePath(); fill(c); ink(PALE, a, l); };
  for (const e of [-1, 1]) B([[x + e * (X + 1), y - Y - 1], [x + e * (X - t), y - Y + u * 0.6], [x + e * (X - t), y + Y - u * 0.6], [x + e * (X + 1), y + Y + 1]], '#232f55', 0.6, 0.9);
  B([[x - X - t * 0.9, y - Y - u], [x + X + t * 0.8, y - Y - u - 0.8], [x + X + t * 0.9, y - Y + 1], [x - X - t * 0.8, y - Y + 1]], '#2f3c66', 0.9, 1.2);
  if (sill) B([[x - X - t * 0.7, y + Y - 1], [x + X + t * 0.8, y + Y - 1], [x + X + t * 0.7, y + Y + u * 0.8], [x - X - t * 0.8, y + Y + u * 0.8]], '#2f3c66', 0.9, 1.2);
};
/** 亲笔写的大字：一笔连着一笔的粗线，不成任何字母。从 (x, y) 起、长 len、上下 amp；写到 q。回传笔尖在哪里 */
export const bigHand = ({ path, ink }, x, y, len, { q = 1, amp = 8, c = '255,206,150', w = 3, m = 0 } = {}) => {
  const f = (t) => [x + t * len + Math.sin(t * len * 0.27 + m) * amp * 0.42, y + Math.sin(t * len * 0.21 + m * 2) * amp * (0.72 + 0.28 * Math.sin(t * 13 + m)) + Math.sin(t * len * 0.47) * amp * 0.16]; let Q = [];
  const put = () => { if (Q.length > 1) { path(Q); ink(c, 1, w); } Q = []; }; for (let n = 0; n <= 260 * cl(q); n++) { const t = n / 260; if (Math.sin(t * len * 0.125 + m) > 0.93) put(); else Q.push(f(t)); } put(); return f(cl(q));
};

/** 这本书几章共用的画法 */
export const tools = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg } = K;
  const T = {};
  T.haze = (x, y, r, a, c = GOLD) => { if (a <= 0.01 || r <= 0.5) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(0.75 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.3 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  T.ground = (y, a = 0.8) => { g.fillStyle = LAND; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 7; n++) seg(L, y + n * n * 2.8, R, y + n * n * 2.8, PALE, n ? 0.2 - n * 0.024 : a, n ? 0.6 : 1.2); };
  T.fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  T.poly = (pts, c, line = PALE, a = 0.9, w = 1.2) => { path(pts); g.closePath(); fill(c); ink(line, a, w); };
  /** 基督、上帝给的：一团金光，不画样子 */
  T.glory = (x, y, r, now, a = 1) => { T.haze(x, y, r * 7, 0.5 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 2)), GOLD, a); };
  T.rays = (x, y, r0, r1, now, a = 1, c = GOLD, n = 28) => { for (let k = 0; k < n; k++) { const t = (k / n) * TAU + now * 0.04, q = k % 2 ? 0.7 : 1; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * lerp(r0, r1, q), y + Math.sin(t) * lerp(r0, r1, q), c, 0.7 * a, 1.2); } };
  T.flame = (x, y, h, w, t, c, a) => { if (h <= 0.5) return; const d = Math.sin(t) * w * 0.35; g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.3, y - h * 0.45, x - w * 0.2 + d, y - h * 0.5, x + d * 1.6, y - h); g.bezierCurveTo(x + w * 0.5 + d, y - h * 0.55, x + w * 1.3, y - h * 0.4, x + w, y); g.closePath(); fill(`rgba(${c},${cl(a)})`); };
  /** 陶油灯，底在 (x, y) */
  T.lamp = (x, y, z, now, lit = 1) => at(x, y, 0, () => { g.scale(z, z); if (lit) T.haze(-24, -20, 60, 0.5 * lit, '244,176,96'); g.beginPath(); g.moveTo(-26, -10); g.quadraticCurveTo(-20, 0, 0, 0); g.quadraticCurveTo(20, 0, 24, -9); g.quadraticCurveTo(12, -16, -4, -15); g.quadraticCurveTo(-18, -16, -26, -10); g.closePath(); fill('#5b4334'); ink(CLAY, 0.95, 1.3); g.beginPath(); g.arc(25, -10, 6, -2, 2); ink(CLAY, 0.95, 1.4); T.flame(-24, -10, 20 * lit, 4, now * 5, '244,164,80', 0.95); T.flame(-24, -10, 11 * lit, 2.2, now * 5 + 1, '255,236,190', 1); });
  /** 横着摊开的纸草卷：中心 (x, y)，open 摊开多少，write 写了多少；wipe 字掉了多少 */
  T.scroll = (x, y, w, h, { open = 1, a = 1, write = 1, wipe = 0 } = {}) => T.fade(a, () => {
    const k = Math.max(0.04, open), W = (w / 2) * k;
    g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); fill(PAPER); ink(FAIR, 0.85, 1.1);
    for (let n = 0; n < 9; n++) seg(x - W, y - h / 2 + (n + 0.5) * (h / 9), x + W, y - h / 2 + (n + 0.5) * (h / 9), FAIR, 0.07, 0.5);
    const rows = Math.max(2, Math.floor((h - 12) / 11)), pad = w * 0.12;
    for (let n = 0; n < rows; n++) for (const [a1, b1, t] of LINES[n % 12]) {
      if ((n + a1) / rows > write) continue;
      const q = ease(cl(wipe * 2.2 - t - 0.1 * n)), x0 = x - w / 2 + pad + a1 * (w - pad * 2), x1 = x - w / 2 + pad + b1 * (w - pad * 2), yy = y - h / 2 + 12 + n * 11 + q * q * (h * 0.9 + t * 40);
      if (x0 < x - W || x1 > x + W) continue;
      g.beginPath(); cursive(g, x0, yy + 1, x1 - x0, n * 3 + a1 * 11, 1.35); ink(LAMP, 0.9 * (1 - q), 1);
    }
    rollEnd(K, x + W, y, h, lerp(7.5, 5.5, k), '#5a5070');
  });
  /** 卷起来的一卷，横放，中心 (x, y) */
  T.roll = (x, y, w, r = 6, a = 1) => T.fade(a, () => { g.beginPath(); g.roundRect(x - w / 2, y - r, w, r * 2, 2); fill(PAPER); ink(FAIR, 0.9, 1.1); seg(x - w / 2 + 4, y - r * 0.3, x + w / 2 - 4, y - r * 0.3, FAIR, 0.3, 0.7); seg(x - 3, y - r, x - 3, y + r, RED, 0.8, 1.2); for (const e of [-1, 1]) { ell(x + (e * w) / 2, y, r * 0.42, r); fill('#4a4460'); ink(FAIR, 0.9, 1); ell(x + (e * w) / 2, y, r * 0.18, r * 0.45); ink(FAIR, 0.7, 0.7); } });
  /** 木头的十字架，底在 (x, y)；上面没有人 */
  T.cross = (x, y, h, { lit = 1, now = 0, a = 1 } = {}) => T.fade(a, () => {
    const w = h * 0.075, ay = y - h * 0.74, aw = h * 0.31;
    T.haze(x, ay, h * 0.95, 0.7 * lit); if (lit > 0.6) T.haze(x, ay, h * 0.6, (lit - 0.6) * 1.1);
    g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill(WOOD); ink(lit > 0.3 ? GOLD : BRONZE, 0.95, 1.5);
    g.beginPath(); g.rect(x - aw, ay - w / 2, aw * 2, w); fill(WOOD); ink(lit > 0.3 ? GOLD : BRONZE, 0.95, 1.5);
    for (const d of [-0.2, 0.22]) { seg(x + d * w, y - h + 3, x + d * w * 0.6, ay - w / 2 - 2, BRONZE, 0.45, 0.7); seg(x + d * w, ay + w / 2 + 2, x + d * w * 0.4, y - 4, BRONZE, 0.45, 0.7); seg(x - aw + 3, ay + d * w, x + aw - 3, ay + d * w * 0.5, BRONZE, 0.45, 0.7); }
    for (const [dx, r] of [[-w * 1.1, 0.8], [w * 1.1, 0.75], [0, 0.95]]) { ell(x + dx, y, w * r, w * r * 0.6); fill(BODY); ink(PALE, 0.8, 1); }
  });
  /** 平顶泥灰房子，底在 (x, y) */
  T.house = (x, y, w, h, lit = 1, a = 1) => T.fade(a, () => { g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill('#182444'); ink(PALE, 0.8, 1.1); g.beginPath(); g.rect(x - w / 2 - 1.5, y - h - 3.5, w + 3, 3.5); fill('#22315a'); ink(PALE, 0.8, 0.9); for (let n = 1; n < h / 7; n++) seg(x - w / 2 + 2, y - n * 7, x + w / 2 - 2, y - n * 7, PALE, 0.13, 0.5); g.beginPath(); g.rect(x - w * 0.32, y - h * 0.52, w * 0.24, h * 0.52); fill('#070b18'); ink(PALE, 0.7, 0.9); g.beginPath(); g.rect(x + w * 0.1, y - h * 0.72, w * 0.2, h * 0.24); fill(`rgba(255,214,140,${0.12 + 0.85 * lit})`); ink(PALE, 0.7, 0.8); });
  /** 希腊的石柱，底在 (x, y) */
  T.column = (x, y, w, h, a = 1) => T.fade(a, () => { T.poly([[x - w / 2, y], [x - w * 0.4, y - h], [x + w * 0.4, y - h], [x + w / 2, y]], '#25345e', LAMP, 0.85, 1); for (const d of [-0.25, 0, 0.25]) seg(x + d * w, y - 1, x + d * w * 0.8, y - h, LAMP, 0.3, 0.6); T.poly([[x - w * 0.4, y - h], [x - w * 0.72, y - h - w * 0.35], [x + w * 0.72, y - h - w * 0.35], [x + w * 0.4, y - h]], '#25345e', LAMP, 0.85, 0.9); });
  /** 希腊城里的柱廊：三级台阶、一排石柱、一道横梁 */
  T.stoa = (x, y, w, h, n = 6, a = 1) => T.fade(a, () => { for (let k = 0; k < 3; k++) { g.beginPath(); g.rect(x - w / 2 - 8 + k * 3, y - 3 - k * 3, w + 16 - k * 6, 3); fill(BODY); ink(LAMP, 0.7, 0.8); } for (let k = 0; k < n; k++) T.column(x - w / 2 + (w * (k + 0.5)) / n, y - 9, (w / n) * 0.42, h * 0.72); const top = y - 9 - h * 0.72 - (w / n) * 0.15; g.beginPath(); g.rect(x - w / 2, top - h * 0.14, w, h * 0.14); fill('#25345e'); ink(LAMP, 0.9, 1); seg(x - w / 2, top - h * 0.07, x + w / 2, top - h * 0.07, LAMP, 0.4, 0.6); T.poly([[x - w / 2 - 4, top - h * 0.14], [x, top - h * 0.36], [x + w / 2 + 4, top - h * 0.14]], '#1f2c52', LAMP, 0.9, 1); });
  /** 哥林多：一片平顶房，后面一座石山，山脚的柱廊 */
  T.city = (x, y, lit = 1) => { T.poly([[x - 150, y], [x - 110, y - 40], [x - 84, y - 46], [x - 44, y - 104], [x - 14, y - 98], [x + 6, y - 112], [x + 40, y - 70], [x + 78, y - 52], [x + 130, y]], '#16213f', PALE, 0.6, 1); for (let n = 0; n < 9; n++) seg(x - 40 + n * 9, y - 92 + Math.abs(n - 5) * 7, x - 30 + n * 12, y - 58 + Math.abs(n - 5) * 5, PALE, 0.22, 0.7); T.stoa(x + 18, y - 28, 78, 38, 6); for (const [dx, w, h, dy] of [[-98, 28, 24, -6], [-62, 30, 30, -10], [-30, 22, 22, -9], [92, 30, 28, -7], [66, 22, 20, -4], [-82, 30, 20, 4], [-44, 28, 24, 5], [-10, 32, 26, 6], [28, 26, 20, 5], [62, 32, 26, 7], [100, 26, 20, 6]]) T.house(x + dx, y + dy, w, h, lit); };
  T.crowd = (list, a = 1, c = LAMP, r = 4.4) => list.forEach(([x, y, t]) => light(x, y, r * (0.88 + 0.28 * t), c, a));
  /** 一块不规则的石头，底在 (x, y) */
  T.rock = (x, y, w, h, a = 1, line = PALE) => T.fade(a, () => { T.poly([[x - w * 0.5, y], [x - w * 0.46, y - h * 0.5], [x - w * 0.22, y - h * 0.94], [x + w * 0.14, y - h], [x + w * 0.42, y - h * 0.62], [x + w * 0.5, y]], '#26335a', line, 0.95, 1.5); path([[x - w * 0.22, y - h * 0.94], [x - w * 0.08, y - h * 0.5], [x - w * 0.16, y]]); ink(line, 0.5, 0.9); path([[x - w * 0.08, y - h * 0.5], [x + w * 0.42, y - h * 0.62]]); ink(line, 0.5, 0.9); for (let n = 0; n < 6; n++) seg(x + w * (0.02 + n * 0.07), y - h * 0.44, x + w * (0.05 + n * 0.07), y - h * 0.1, line, 0.28, 0.7); });
  T.feet = (x0, x1, y, k, a = 0.6, c = LAMP) => { const n = Math.abs(x1 - x0) / 13; for (let m = 0; m < n * k; m++) { ell(lerp(x0, x1, m / n), y + (m % 2 ? 2.2 : -2.2), 2.4, 1.2); fill(`rgba(${c},${a})`); } };
  T.openJar = (x, y, h, full, now, n) => { const W = h * 0.24; if (full > 0.02) T.haze(x, y - h, h * 0.95, 0.75 * full); g.beginPath(); g.moveTo(x - W * 0.6, y - h); g.bezierCurveTo(x - W * 1.5, y - h * 0.72, x - W * 1.2, y - h * 0.2, x - W * 0.45, y); g.lineTo(x + W * 0.45, y); g.bezierCurveTo(x + W * 1.2, y - h * 0.2, x + W * 1.5, y - h * 0.72, x + W * 0.6, y - h); g.closePath(); fill('#5b4334'); g.save(); g.clip(); if (full > 0.02) { g.fillStyle = 'rgba(255,214,130,0.42)'; g.fillRect(x - W * 1.4, y - h * full, W * 2.8, h * full); } g.restore(); ink(CLAY, 0.95, 1.4); for (const k of [0.7, 0.64]) seg(x - W * 1.12, y - h * k, x + W * 1.12, y - h * k, CLAY, 0.55, 0.8); ell(x, y - h, W * 0.66, W * 0.2); fill(full > 0.9 ? 'rgba(255,232,170,1)' : '#070b18'); ink(CLAY, 1, 1.3); if (full > 0.95) for (let m = 0; m < 6; m++) { const t = (now * 0.4 + m / 6 + n * 0.13) % 1; ell(x + Math.sin(m * 2.1 + n) * W * 0.6, y - h - 3 - t * 24, 1.4, 1.4); fill(`rgba(255,232,170,${1 - t})`); } };
  return T;
};

export const BEATS = [
  { at: '这是一封信的开头', set: 'letter', dur: 6.5, p: {} },
  { at: '希腊南部的港口大城', set: 'port', dur: 6.5, p: {} },
  { at: '所有在各处呼求', set: 'places', dur: 6.5, p: { call: 1 } },
  { at: '白白给的好意）和平安', set: 'places', dur: 6, p: { call: 1, grace: 1 } },
  { at: '我常常为你们感谢', set: 'thanks', dur: 6, p: {} },
  { at: '样样都富足', set: 'jars', dur: 7, p: {} },
  { at: '你们正等候着', set: 'wait', dur: 6, p: { glow: 0.35 } },
  { at: '他也要坚固你们到底', set: 'wait', dur: 6.5, p: { glow: 1, firm: 1 } },
  { at: '完全合在一起', set: 'hearth', dur: 6.5, p: {} },
  { at: '革来氏', set: 'news', dur: 7, p: {} },
  { at: '我是属保罗的', set: 'split', dur: 7.5, p: {} },
  { at: '基督是分开的吗', set: 'tug', dur: 6.5, p: {} },
  { at: '难道保罗为你们钉了十字架', set: 'hill', dur: 6.5, p: {} },
  { at: '还是你们受洗', set: 'water', dur: 7.5, p: {} },
  { at: '而是为了传福音', set: 'road', dur: 7.5, p: {} },
  { at: '那些正在灭亡的人是愚蠢', set: 'twoways', dur: 7.5, p: {} },
  { at: '我要毁灭智慧人的智慧', set: 'erase', dur: 6.5, p: {} },
  { at: '智慧人在哪里', set: 'seats', dur: 7, p: {} },
  { at: '世界既然没有凭着智慧认识上帝', set: 'stack', dur: 8, p: {} },
  { at: '犹太人要的是神迹', set: 'seek', dur: 6.5, p: {} },
  { at: '绊脚石', set: 'stone', dur: 6.5, p: {} },
  { at: '不管是犹太人还是希腊人', set: 'stone', dur: 6.5, p: { open: 1 } },
  { at: '上帝的愚蠢比人更有智慧', set: 'weigh', dur: 7, p: {} },
  { at: '想想你们蒙召时的情形', set: 'chosen', dur: 6, p: { high: 1 } },
  { at: '上帝却拣选了世上愚蠢的', set: 'chosen', dur: 6.5, p: { high: 1, pick: 1 } },
  { at: '他还拣选了出身低微的', set: 'chosen', dur: 6.5, p: { high: 0, pick: 1 } },
  { at: '圣洁和救赎', set: 'four', dur: 7.5, p: {} },
  { at: '夸口的，要以主来夸口', set: 'boast', dur: 6.5, p: {} },
];
const START = { letter: {}, port: {}, places: { call: 0, grace: 0 }, thanks: {}, jars: {}, wait: { glow: 0.1, firm: 0 }, hearth: {}, news: {}, split: {}, tug: {}, hill: {}, water: {}, road: {}, twoways: {}, erase: {}, seats: {}, stack: {}, seek: {}, stone: { open: 0 }, weigh: {}, chosen: { high: 0, pick: 0 }, four: {}, boast: {} };

const DOTS = scatter(47, 34, L, R, 220, 250, 26);
const RIDGE = scatter(83, 26, L, R, 0, 12, 26, (x) => Math.abs(x - 290) > 10);
const MANY = scatter(31, 60, L, R, 216, 252, 21, (x) => ![90, 200, 310].some((c) => Math.abs(x - c) < 30));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, rage, ring, seg, ship, shout, sky, water } = K;
  const T = tools(K), { haze, ground, fade, poly, glory, rays, flame, lamp, scroll, roll, cross, house, column, stoa, city, crowd, rock, feet, openJar } = T;
  return {
    letter({ s, now }) {
      sky(0.7); const H = 218; ground(H); const k = ramp(s, 0, 1.6), w = cl((s - 1.2) / 4.8), wW = 176;
      haze(330, 176, 130, 0.4, '244,176,96'); scroll(206, 142, wW, 134, { open: k, write: w * 0.6 });
      // 信才写了个开头：芦苇笔跟着写到哪里
      const rows = 11, r = Math.min(5.98, w * 0.6 * rows), x = 206 - wW / 2 + 21 + (r % 1) * (wW - 42), y = 142 - 67 + 12 + Math.floor(r) * 11;
      if (k > 0.98) { seg(x, y, x + 17, y - 30, GOLD, 1, 2.6); seg(x, y, x + 3, y - 5, FAIR, 1, 1.2); }
      lamp(338, H + 6, 1, now); jar(368, H + 16, 26, 0.9); jar(-60, H + 8, 50, 0.7); jar(-96, H + 14, 36, 0.7); jar(470, H + 10, 54, 0.7); jar(512, H + 16, 38, 0.7);
      light(66, 172, 9, PAUL, 1); ring(66, 172, 15, PAUL, 0.5, 1); light(34, 194, 5.5, LAMP, 0.9);
    },
    port({ s, now }) {
      sky(1); moon(334, 44, 1, 0); hills(188, L, R, 0.6); g.fillStyle = LAND; g.fillRect(L, 186, R - L, 40);
      city(150, 192, 0.55 + 0.35 * ramp(s, 1, 4));
      water(3, 7, 0.05, 178);
      seg(224, 206, 270, 206, CLAY, 0.9, 3); for (const x of [230, 248, 264]) seg(x, 206, x, 222, CLAY, 0.7, 2); jar(242, 205, 15); jar(254, 205, 12);
      at(lerp(410, 322, ramp(s, 0, 5)), 226 + Math.sin(now) * 1.5, Math.sin(now * 0.8) * 0.02, () => { g.scale(-0.72, 0.72); ship({ sail: 1 }); });
      // 城里信的人，聚在一处
      const k = ramp(s, 2, 4.5); haze(140, 190, 70, 0.55 * k, LAMP); [[120, 206], [133, 200], [146, 207], [158, 200], [170, 207], [108, 200]].forEach(([x, y]) => light(x, y, 4, LAMP, k));
    },
    places({ s, now, p, B }) {
      sky(1); hills(150, L, R, 0.9); ground(148, 0.4);
      // 各处：远远近近的小村镇，路把它们连起来
      const P = [[62, 176, 0.8], [176, 164, 0.66], [306, 178, 0.82], [118, 226, 1.1], [262, 232, 1.15], [-60, 200, 0.95], [-190, 222, 1.1], [-320, 190, 0.9], [440, 206, 1], [566, 226, 1.1], [690, 190, 0.9]];
      g.beginPath(); g.moveTo(L, 214); g.bezierCurveTo(-120, 250, -20, 178, 70, 190); g.bezierCurveTo(160, 200, 90, 250, 200, 236); g.bezierCurveTo(330, 220, 250, 190, 400, 214); g.bezierCurveTo(520, 236, 640, 220, R, 206); ink(PALE, 0.35, 1.6);
      P.forEach(([x, y, z], n) => {
        const k = (B.p.grace ? 1 : ramp(s, 0.3 + (n % 5) * 0.55, 1.6 + (n % 5) * 0.55)) * p.call; at(x, y, 0, () => { g.scale(z, z); house(-20, 0, 22, 17, k); house(20, 1, 24, 18, k); house(1, 4, 24, 22, k); palm(37, 3, 26, 0.6); });
        light(x - 4 * z, y + 10 * z, 4.6, LAMP, 0.35 + 0.65 * k); light(x + 9 * z, y + 12 * z, 3.8, LAMP, 0.35 + 0.65 * k);
        for (let m = 0; m < 8; m++) { const t = (now * 0.16 + m / 8 + n * 0.17) % 1; ell(x + Math.sin(m * 2.4 + n) * (5 + t * 12) * z, y - 24 * z - t * 50, 1.6, 1.6); fill(`rgba(${LAMP},${0.95 * k * (1 - t) * (1 - p.grace)})`); }
        const c = p.grace; if (c > 0.01) { haze(x, y - 8, 48 * z, 0.8 * c); for (let m = 0; m < 8; m++) { const t = (now * 0.2 + m / 8 + n * 0.09) % 1; ell(x + Math.sin(m * 2.4 + n) * 20 * z, lerp(y - 110, y, t), 1.7, 1.7); fill(`rgba(255,226,158,${c * Math.sin(Math.PI * t)})`); } }
      });
      if (p.grace > 0.01) { haze(200, 20, 330, 0.5 * p.grace); }
    },
    thanks({ s, now }) {
      sky(1); const H = 214; hills(H - 6, L, R, 0.7); ground(H - 4);
      // 保罗在远处的屋顶上，为他们说感谢的话；金光落在海那边的城里
      house(76, H + 18, 86, 58, 0.9); palm(16, H + 12, 60, 0.7); seg(118, H + 18, 134, H - 38, CLAY, 0.8, 1.4); seg(127, H + 18, 143, H - 38, CLAY, 0.8, 1.4); for (let n = 0; n < 7; n++) seg(119.5 + n * 2.2, H + 11 - n * 7.5, 128.5 + n * 2.2, H + 11 - n * 7.5, CLAY, 0.8, 1.2);
      light(76, H - 52, 8, PAUL, 1); const k = ramp(s, 0.4, 2);
      for (let n = 0; n < 18; n++) { const t = (now * 0.12 + n / 18) % 1; ell(76 + Math.sin(n * 2.4) * (3 + t * 16), H - 64 - t * 104, 1.9, 1.9); fill(`rgba(${PAUL},${k * Math.min(1, 1.7 * (1 - t))})`); }
      at(300, H + 8, 0, () => { g.scale(0.72, 0.72); city(0, 0, ramp(s, 2, 4)); });
      const q = ramp(s, 1.6, 4); haze(300, 60, 130, 0.6 * q); haze(300, H - 10, 100, 0.55 * q);
      for (let n = 0; n < 34; n++) { const t = (now * 0.16 + n * 0.381) % 1; ell(300 + Math.sin(n * 3.7) * (18 + t * 62), lerp(50, H + 4, t), 1.9, 1.9); fill(`rgba(255,226,158,${q * Math.sin(Math.PI * t)})`); }
      [[262, H + 20], [284, H + 25], [306, H + 19], [330, H + 25], [350, H + 19]].forEach(([x, y]) => light(x, y, 4.4, LAMP, 0.9));
    },
    jars({ s, now }) {
      sky(0.8); const H = 212; ground(H);
      // 一长排敞口的罐子，一只接一只满到冒出来，没有一只空着
      for (let n = -10; n < 16; n++) { const x = 24 + n * 58.7, k = ramp(s, 0.3 + (((n % 7) + 7) % 7) * 0.62, 1.7 + (((n % 7) + 7) % 7) * 0.62), h = 74 + (((n * 37) % 5 + 5) % 5) * 7; if (k > 0 && k < 1) { for (let m = 0; m < 10; m++) { const t = (now * 0.9 + m / 10) % 1; ell(x + Math.sin(m * 2 + n) * 4, lerp(20, H + 4 - h, t), 2.1, 2.1); fill(`rgba(255,226,158,${0.95 * Math.sin(Math.PI * cl(k)) * t})`); } } openJar(x, H + 14, h, k, now, n); }
      DOTS.slice(0, 20).forEach(([x, , t]) => light(x, 240 + t * 8, 4.2, LAMP, 0.9));
    },
    wait({ s, now, p }) {
      sky(1 - 0.3 * p.glow); const H = 200;
      // 等着：大家在屋顶和山坡上，朝同一边看，天边一点点亮起来
      haze(290, H - 4, 90 + 190 * p.glow, 0.35 + 0.65 * p.glow); if (p.glow > 0.4) rays(290, H - 8, 34, 60 + 90 * p.glow, now, (p.glow - 0.4) * 1.4);
      light(290, H - 8 * p.glow, 5 + 14 * p.glow, GOLD, 0.4 + 0.6 * p.glow);
      hills(H + 6, L, R, 1); ground(H + 4, 0.6);
      house(48, H + 34, 60, 46, 1); house(118, H + 40, 52, 34, 1); house(-70, H + 34, 64, 44, 1); house(470, H + 36, 60, 40, 1);
      const roof = [[34, H - 20], [58, H - 20], [112, H - 2], [-80, H - 18], [-58, H - 18], [470, H - 12]], sway = (1 - p.firm) * Math.sin(now * 1.7) * 2.5;
      [...roof.map(([x, y], n) => [x, y, n / 7]), ...RIDGE.map(([x, y, t]) => [x, y + H + 28, t])].forEach(([x, y], n) => { const go = p.firm > 0 ? 1 : ramp(s, 0.2 + (n % 6) * 0.35, 3 + (n % 6) * 0.35); light(x + sway * Math.sin(n) - (1 - go) * 46, y, 4.6 + 1.4 * p.firm, LAMP, 0.75 + 0.25 * p.firm); if (p.firm > 0.02) { seg(x - 10, y + 10, x + 10, y + 10, GOLD, p.firm, 3); } });
    },
    hearth({ s, now }) {
      sky(0.9); const H = 196; hills(H - 8, L, R, 0.7); ground(H - 6); const k = ramp(s, 0.4, 4.5);
      // 散着的人，走到一盏灯周围，围成一个完整的圈
      haze(200, 204, 60 + 110 * k, 0.45 + 0.35 * k); ell(200, 212, 92 * k, 30 * k); ink(GOLD, 0.85 * k, 1.5);
      lamp(214, 216, 1.1, now);
      const n0 = 18; const list = Array.from({ length: n0 }, (_, n) => { const a = (n / n0) * TAU, [x, y] = DOTS[n]; return [lerp(x, 200 + Math.cos(a) * 92, k), lerp(y, 212 + Math.sin(a) * 30, k)]; }).sort((a, b) => a[1] - b[1]);
      list.forEach(([x, y]) => light(x, y, 5.4, LAMP, 1)); jar(470, H + 26, 50, 0.7); jar(-60, H + 30, 56, 0.7); house(-160, H + 14, 60, 44); house(570, H + 14, 70, 48);
    },
    news({ s, now }) {
      sky(0.8); const H = 210; hills(H - 6, L, R, 0.8); ground(H - 4);
      at(82, H + 4, 0, () => { g.scale(0.76, 0.76); city(0, 0, 0.8); });
      // 城里吵起来的红光；送信的几个人一路走到保罗的门口
      const q = ramp(s, 0.2, 1.6); [[44, 214], [72, 208], [104, 215], [126, 207]].forEach(([x, y], n) => { light(x, y, 4.4, RED, q); at(x, y, 0, () => { g.scale(0.75, 0.75); rage(0, 0, 0.9 * q); }); });
      house(346, H + 20, 74, 58, 1); palm(398, H + 16, 66, 0.7); light(302, H + 10, 8, PAUL, 1);
      const w = ramp(s, 0.8, 5.4), x = lerp(150, 272, w); feet(150, 272, H + 22, w, 0.75);
      for (const [d, e, r] of [[0, 0, 5.4], [-15, -5, 4.8], [-28, 2, 4.6]]) light(x + d, H + 14 + e - Math.abs(Math.sin(now * 5 + d)) * 1.6 * (w < 1 ? 1 : 0), r, LAMP, 1);
      if (w > 0.96) for (let n = 0; n < 3; n++) { const t = (now * 0.5 + n / 3) % 1; g.beginPath(); g.arc(272, H + 12, 7 + t * 20, -0.7, 0.7); ink(LAMP, 0.95 * (1 - t), 1.4); }
    },
    split({ s, now }) {
      sky(0.6); const H = 176; hills(H - 4, L, R, 0.5); { const q = g.createLinearGradient(0, H, 0, H + 70); q.addColorStop(0, '#15203f'); q.addColorStop(1, '#0a1022'); g.fillStyle = q; g.fillRect(L, H, R - L, 400); }
      // 同一块地裂成四块，各围着一种颜色
      const k = ramp(s, 0.6, 3.2), C = [PAUL, APOL, CEPH, GOLD], X = [62, 156, 246, 338], cut = (n) => 14 + n * 93;
      for (let n = 0; n < 4; n++) {
        const o = (n - 1.5) * 9 * k, y = H + 6 + (n % 2 ? 9 : -2) * k, a = n ? cut(n) : L, b = n < 3 ? cut(n + 1) : R;
        const lft = n ? [0, 1, 2, 3, 4].map((m) => [a + o + (m % 2 ? 5 : -4) * k, y + m * 26]) : [[L, y], [L, y + 104]], rgt = n < 3 ? [0, 1, 2, 3, 4].map((m) => [b + o + (m % 2 ? 5 : -4) * k, y + m * 26]) : [[R, y], [R, y + 104]];
        path([...lft, ...rgt.reverse()]); g.closePath(); fill('#182445'); ink(C[n], 0.35 + 0.6 * k, 1.5);
        const cx = X[n] + o, cy = y + 34; haze(cx, cy, 62, 0.6 * k, C[n]);
        // 每一派竖起自己的一根杆子，挂一条自己颜色的长布
        const f = ramp(s, 1.6, 3.6); seg(cx, cy, cx, cy - 92 * f, CLAY, 0.95 * cl(f * 5), 2); if (f > 0.4) { const v = Math.sin(now * 2 + n) * 3; g.beginPath(); g.moveTo(cx, cy - 92 * f); g.quadraticCurveTo(cx + 14, cy - 96 * f + v, cx + 28, cy - 88 * f); g.lineTo(cx + 26 + v, cy - 52 * f); g.quadraticCurveTo(cx + 14, cy - 60 * f - v, cx, cy - 54 * f); g.closePath(); fill(`rgba(${C[n]},0.42)`); ink(C[n], 1, 1.3); }
        [[-26, 16], [-12, 26], [6, 18], [22, 27], [30, 8], [-30, 34]].forEach(([dx, dy], m) => { light(cx + dx, cy + dy, 4.8, LAMP, 1 - k); light(cx + dx, cy + dy, 4.8, C[n], k); });
        if (n < 3) { const jx = b + o + 4; for (let m = 0; m < 4; m++) seg(jx - 5 + (m % 2) * 9, y + 8 + m * 15, jx + 4 - (m % 2) * 9, y + 16 + m * 15, RED, 0.95 * k * (0.6 + 0.4 * Math.sin(now * 7 + m + n)), 1.8); }
      }
    },
    tug({ s, now }) {
      sky(0.8); const H = 214; hills(H - 6, L, R, 0.6); ground(H - 4); const X = 200, Y = 112, k = ramp(s, 0.4, 1.8), pull = Math.sin(now * 3) * 2.4 * k;
      const C = [PAUL, APOL, CEPH, FAIR], E = [[34, H + 2], [118, H + 24], [282, H + 24], [366, H + 2]];
      // 四边都用绳子往自己这边拉，中间的光还是圆圆的一整个
      E.forEach(([x, y], n) => { const a = Math.atan2(y - Y, x - X), sx = X + Math.cos(a) * 34, sy = Y + Math.sin(a) * 34, ex = lerp(sx, x, k), ey = lerp(sy, y, k); g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); ink(CLAY, 0.95, 2.4); for (let m = 1; m < 24 * k; m++) { const t = m / 24, q = [lerp(sx, x, t), lerp(sy, y, t)]; seg(q[0] - 1.6, q[1] - 1.6, q[0] + 1.6, q[1] + 1.6, '92,64,44', 0.9, 0.9); }
        [[0, 0], [-14, 8], [13, 9], [2, 17]].forEach(([dx, dy]) => light(x + dx + Math.cos(a) * (pull * 2 + 10 * k - 10), y + dy + pull, 5, C[n], 1)); });
      haze(X, Y, 160, 0.8); rays(X, Y, 46, 78, now, 0.8); light(X, Y, 38, GOLD, 1);
    },
    hill({ s, now }) {
      sky(0.6); const H = 214; hills(H - 6, L, R, 0.7); ground(H - 4);
      g.beginPath(); g.moveTo(96, H); g.quadraticCurveTo(170, H - 52, 244, H - 48); g.quadraticCurveTo(320, H - 44, 372, H); g.closePath(); fill('#182445'); ink(PALE, 0.8, 1.2); for (let n = 0; n < 8; n++) seg(150 + n * 24, H - 30 + Math.abs(n - 4) * 4, 142 + n * 26, H - 8, PALE, 0.25, 0.8);
      cross(236, H - 44, 142, { lit: ramp(s, 0.6, 3), now });
      // 保罗不在那上面：他和大家一样，站在底下
      light(70, H + 14, 7.5, PAUL, 1); DOTS.filter(([x]) => Math.abs(x - 70) > 22).slice(0, 22).forEach(([x, y, t]) => light(x, y + 4, 4 + t, LAMP, 0.85));
    },
    water({ s, now }) {
      sky(1); hills(166, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, 164, R - L, 60); palm(24, 176, 62, 0.8); palm(-90, 180, 70, 0.7); palm(462, 178, 68, 0.7); palm(388, 176, 50, 0.7);
      water(1, 7, 0.03, 176);
      // 水边：一个一个下到水里，又上来。只有这几个，数得出来；从水里照出来的是金光
      light(96, 172, 8, PAUL, 1);
      [[150, 0], [196, 1], [244, 2], [264, 2.25], [282, 2.45], [298, 2.7]].forEach(([x, d], n) => { const t = s - 0.5 - d * 1.5, dip = Math.sin(Math.PI * cl(t / 2)), y = 188 + dip * 24, wet = ramp(t, 0.9, 2); if (t > 0.2) for (let m = 0; m < 3; m++) { const q = (now * 0.4 + m / 3) % 1; ell(x, 206, 8 + q * 26, 2.4 + q * 7); ink(LAMP, 0.8 * (1 - q), 1.1); } haze(x, 198, 34, 0.9 * wet); light(x, y, n < 2 ? 6.4 : 5.2, LAMP, 1 - 0.65 * dip); ring(x, y, n < 2 ? 11 : 9, GOLD, wet, 1.4); });
    },
    road({ s, now }) {
      sky(1); hills(166, L, R, 0.9); ground(164, 0.5); const w = ramp(s, 0.2, 6.4), rx = (t) => lerp(-6, 330, t), ry = (t) => 232 - 34 * t + Math.sin(t * 7) * 9;
      const pts = []; for (let m = -30; m <= 44; m++) pts.push([rx(m / 24), ry(cl(m / 24, -0.4, 1.7))]); path(pts); ink('84,70,66', 0.95, 15); path(pts.map(([x, y]) => [x, y - 7.5])); ink(PALE, 0.5, 1); path(pts.map(([x, y]) => [x, y + 7.5])); ink(PALE, 0.5, 1);
      // 他走过哪里，哪里的窗就亮起来。话很平常，十字架一直在远处的山上
      cross(200, 154, 66, { lit: 0.8, now });
      [[44, 206, 0.12], [104, 196, 0.3], [262, 186, 0.72], [322, 178, 0.88], [140, 254, 0.46], [226, 250, 0.62], [-70, 212, 0], [-150, 224, 0], [430, 190, 1.2], [520, 206, 1.4], [620, 196, 1.5]].forEach(([x, y, t], n) => { const k = cl((w - t) * 8); if (k > 0) haze(x, y - 14, 46, 0.6 * k); house(x, y, 34, 26, k); house(x + 24, y + 3, 22, 18, k); light(x - 14, y + 7, 4.2, LAMP, 0.35 + 0.65 * k); });
      for (let m = 0; m < 24 * w; m++) { const t = m / 24; ell(rx(t), ry(t) + (m % 2 ? 2.5 : -2.5), 2.3, 1.2); fill(`rgba(${PAUL},0.7)`); }
      const x = rx(w), y = ry(w) - 6 - Math.abs(Math.sin(now * 5)) * 1.8 * (w < 1 ? 1 : 0); light(x, y, 8, PAUL, 1); shout(x, y, 0.8, 34, PAUL);
    },
    twoways({ s, now }) {
      sky(0.7); const H = 210; hills(H - 6, L, R, 0.5); ground(H - 4); const k = ramp(s, 0.6, 5.5);
      cross(200, H + 6, 164, { lit: 0.6 + 0.4 * k, now }); haze(300, H, 190, 0.5 * k);
      // 左边的人转身走进黑里，一个个暗下去；右边的人走过来，变成金色
      const q = g.createLinearGradient(L, 0, 150, 0); q.addColorStop(0, `rgba(3,5,12,${0.95 * k})`); q.addColorStop(0.7, `rgba(3,5,12,${0.8 * k})`); q.addColorStop(1, 'rgba(3,5,12,0)'); g.fillStyle = q; g.fillRect(L, H - 3, 150 - L, 500);
      [[164, 226, 0], [150, 243, 0.2], [132, 224, 0.4], [112, 240, 0.3], [90, 226, 0.6], [140, 252, 0.1]].forEach(([x, y, d], n) => { const X = x - k * (62 + d * 40); feet(x, X, y + 6, 1, 0.4); light(X, y, 5, LAMP, lerp(0.9, 0.16, k)); ring(X, y, 5.5, LAMP, 0.6 * k, 1); });
      [[250, 226, 0], [268, 244, 0.2], [290, 224, 0.4], [312, 242, 0.3], [334, 226, 0.6], [360, 243, 0.8], [400, 226, 0.9], [450, 240, 1], [520, 228, 1], [600, 244, 1]].forEach(([x, y, d]) => { const X = x + 40 * (1 - k) * (1 + d); light(X, y, 5.4, LAMP, 1 - k); light(X, y, 6, GOLD, k); });
    },
    erase({ s, now }) {
      sky(0.7); const H = 222; ground(H); const w = ramp(s, 0.8, 5.6);
      // 满满的字从卷子上掉下来，成了灰
      for (const [x, y, ww, h, d] of [[200, 116, 168, 142, 0], [32, 132, 96, 100, 0.1], [368, 132, 96, 100, 0.15], [-120, 126, 130, 112, 0], [520, 126, 130, 112, 0.1], [-280, 130, 120, 104, 0], [680, 130, 120, 104, 0]]) scroll(x, y, ww, h, { wipe: cl(w * 1.15 - d) * 1 });
      const q = seeded(91); for (let n = 0; n < 150; n++) { const x = L + q() * (R - L), h = q(); const k = cl(w * 1.6 - h * 0.6); ell(x, H + 4 + h * 20, 2 + q() * 2, 1); fill(`rgba(${LAMP},${0.55 * k})`); }
     
    },
    seats({ s, now }) {
      sky(0.6); const H = 214; hills(H - 8, L, R, 0.4); for (const x of [-330, -230, -130, 530, 630, 730]) column(x, H, 26, 130, 0.8); for (const x of [6, 394]) column(x, H, 20, 128, 0.6); ground(H - 2);
      // 三个有学问的人的位子：一个个空了，只剩座位和他们的东西
      [[78, 0], [200, 1], [322, 2]].forEach(([x, n]) => {
        const k = ramp(s, 1 + n * 1.4, 2.6 + n * 1.4), y = H + 14;
        poly([[x - 40, y + 8], [x - 40, y], [x + 40, y], [x + 40, y + 8]], '#25345e', LAMP, 0.8, 1.1);
        if (n === 0) { poly([[x - 25, y], [x - 25, y - 32], [x + 25, y - 32], [x + 25, y]], '#25345e', LAMP, 0.85, 1.2); poly([[x - 21, y - 30], [x - 21, y - 80], [x + 21, y - 80], [x + 21, y - 30]], '#1f2c52', LAMP, 0.85, 1.2); for (const e of [-1, 1]) poly([[x + e * 28, y], [x + e * 28, y - 50], [x + e * 19, y - 50], [x + e * 19, y]], '#2b3b68', LAMP, 0.9, 1.2); roll(x, y - 36, 30, 4.5); }
        if (n === 1) { for (const e of [-1, 1]) seg(x + e * 28, y, x + e * 24, y - 34, CLAY, 0.95, 2.6); poly([[x - 34, y - 34], [x - 34, y - 39], [x + 34, y - 39], [x + 34, y - 34]], WOOD, CLAY, 0.95, 1.2); scroll(x, y - 56, 54, 32); jar(x + 28, y - 39, 13); seg(x + 27, y - 50, x + 34, y - 66, GOLD, 0.95, 1.8); }
        if (n === 2) { for (let m = 0; m < 3; m++) poly([[x - 32 + m * 7, y - m * 12], [x - 32 + m * 7, y - 12 - m * 12], [x + 32, y - 12 - m * 12], [x + 32, y - m * 12]], '#25345e', LAMP, 0.85, 1.1); fade(1 - k, () => shout(x + 8, y - 54, 1, 46, LAMP)); }
        const ly = [y - 58, y - 96, y - 52][n], lx = x + [-2, 0, 9][n]; light(lx, ly, 8.5, LAMP, 1 - k); ring(lx, ly, 8.5 + 10 * k, LAMP, 0.75 * (1 - k), 1.1);
        for (let m = 0; m < 12; m++) { const t = cl(k * 1.3 - m * 0.02); if (t > 0 && t < 1) { ell(lx + Math.cos(m * 2.4) * t * 26, ly + Math.sin(m * 2.4) * t * 18 - t * 22, 1.6, 1.6); fill(`rgba(${LAMP},${1 - t})`); } }
      });
    },
    stack({ s, now }) {
      sky(1); const H = 222; hills(H - 6, L, R, 0.6); ground(H - 4);
      // 书卷一层层往上叠，够不着；金光自己下来，落到地上的人中间
      const up = cl(s / 3.4) * 10.9, dn = ramp(s, 3.8, 7);
      haze(200, 8, 170, 0.75, FAIR); rays(200, 2, 26, 62, now, 0.8, FAIR); light(200, 2, 15, FAIR, 1);
      for (let n = 0; n < Math.floor(up); n++) roll(104 + ((n * 31) % 7 - 3) * 1.6, H - 4 - n * 10.5, 62 - n * 1.7, 5.2);
      const ty = H - 4 - Math.floor(up) * 10.5 - 4; light(104, ty, 6, LAMP, 1); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(104, ty - 4, 8 + t * 18, Math.PI * 1.25, Math.PI * 1.75); ink(LAMP, 0.8 * (1 - t) * (1 - dn), 1.2); }
      const gx = lerp(200, 286, dn), gy = lerp(10, H - 6, dn);
      if (dn > 0.01) { for (let n = 0; n < 22; n++) { const t = n / 22; if (t > dn) break; ell(lerp(200, 286, t) + Math.sin(n * 3) * 3, lerp(10, H - 6, t), 1.8, 1.8); fill(`rgba(255,226,158,${0.75})`); } glory(gx, gy, 9, now); }
      const near = ramp(s, 6, 7.6); [[236, 236], [252, 222], [272, 243], [302, 240], [322, 224], [342, 238], [-60, 236], [-120, 226], [440, 238], [520, 226]].forEach(([x, y], n) => { const c = n < 6 ? near : 0; light(x, y, 4.8, LAMP, 1 - c); light(x, y, 5.6, GOLD, c); });
    },
    seek({ s, now }) {
      sky(1); const H = 212; hills(H - 4, L, 196, 1); ground(H - 4);
      // 左边的人仰头等天上出一个记号，天上没有；右边的人在柱廊下翻一卷又一卷
      g.beginPath(); g.moveTo(-40, H + 6); g.quadraticCurveTo(20, H - 40, 58, H - 62); g.quadraticCurveTo(92, H - 72, 128, H - 62); g.quadraticCurveTo(150, H - 34, 196, H + 6); g.closePath(); fill('#182445'); ink(PALE, 0.8, 1.2); for (let n = 0; n < 7; n++) seg(40 + n * 17, H - 44 + Math.abs(n - 3) * 4, 34 + n * 19, H - 16, PALE, 0.24, 0.8);
      const k = ramp(s, 0.3, 1.8); [[62, H - 68], [82, H - 74], [102, H - 74], [122, H - 69], [42, H - 52], [142, H - 54]].forEach(([x, y], n) => { light(x, y, 5, LAMP, 1); for (let m = 0; m < 3; m++) { const t = (now * 0.28 + m / 3 + n * 0.21) % 1; ell(x, y - 8 - t * 90, 1.5, 1.5); fill(`rgba(${LAMP},${0.95 * k * (1 - t)})`); } });
            stoa(306, H + 4, 150, 150, 5); [[258, 0], [352, 1]].forEach(([x, n]) => { const q = ramp(s, 0.6 + n * 1.2, 2.8 + n * 1.2); scroll(x, H + 27, 62, 32, { open: q }); light(x, H - 1, 6, LAMP, 1); }); light(306, H + 22, 6, LAMP, 1);
      stoa(560, H + 4, 180, 120, 6, 0.7);
    },
    stone({ s, now, p, B }) {
      sky(0.8); const H = 210, k = p.open; hills(H - 6, L, R, 0.6); ground(H - 4); const X = 200, late = !!B.p.open;
      path([[L, H + 14], [R, H + 14]]); ink('46,60,100', 1, 30); seg(L, H - 1, R, H - 1, PALE, 0.5, 1); seg(L, H + 29, R, H + 29, PALE, 0.5, 1);
      haze(X, H - 40, 170, 0.15 + 0.75 * k); cross(X, H - 34, 104, { lit: 0.35 + 0.65 * k, now }); rock(X, H + 20, 124, 58, 1, k > 0.5 ? GOLD : PALE);
      // 一边的人走到这里被绊倒；另一边的人看一眼，扭头走了。后来两边都有人走过来，石头亮了
      if (!late) {
        const a = cl(s / 2.2), hit = cl((s - 2.2) / 0.9), x = s < 2.2 ? lerp(10, 124, ease(a)) : lerp(124, 92, ease(hit)); feet(4, 124, H + 24, a, 0.7); light(x, s < 2.2 ? H + 8 : H + 8 - Math.sin(Math.PI * hit) * 22 + 12 * hit, 7, LAMP, 1); if (s > 2.1) for (let n = 0; n < 7; n++) { const t = -2.4 + n * 0.45; seg(136 + Math.cos(t) * 9, H + 6 + Math.sin(t) * 9, 136 + Math.cos(t) * 18, H + 6 + Math.sin(t) * 18, RED, 0.95, 1.8); }
        const b = ramp(s, 1, 2.8), c = ramp(s, 3.2, 5.8), y = lerp(388, 282, b) + 96 * c; feet(388, 282, H + 24, b, 0.5); light(y, H + 8, 7, LAMP, 1 - 0.55 * c); light(y + 18, H + 2, 5.4, LAMP, 1 - 0.55 * c); light(60, H + 16, 5.4, LAMP, 0.9);
      } else {
        const w = ramp(s, 0.4, 3.6); [[40, 118, 12], [14, 96, 24], [62, 142, 28], [-8, 74, 10]].forEach(([a, b, d]) => { light(lerp(a, b, w), H + d, 6, LAMP, 1 - w); light(lerp(a, b, w), H + d, 6.6, GOLD, w); }); [[360, 282, 12], [386, 304, 24], [338, 260, 29], [408, 326, 10]].forEach(([a, b, d]) => { light(lerp(a, b, w), H + d, 6, LAMP, 1 - w); light(lerp(a, b, w), H + d, 6.6, GOLD, w); });
      }
    },
    weigh({ s, now }) {
      sky(0.8); const H = 226; hills(H - 6, L, R, 0.6); ground(H - 4);
      const k = ramp(s, 1.6, 4), a = lerp(0.24, -0.24, k) + Math.sin(now * 2.1) * 0.01, top = 62;
      seg(200, top, 200, H, PALE, 0.95, 3.8); poly([[162, H + 6], [178, H - 4], [222, H - 4], [238, H + 6]], BODY, PALE, 0.95, 1.5);
      const e = (d) => [200 + d * 104 * Math.cos(a), top + d * 104 * Math.sin(a)]; seg(...e(-1), ...e(1), LAMP, 1, 3.6); ell(200, top, 5, 5); fill(BODY); ink(LAMP, 1, 1.5);
      const pan = (d) => { const [x, y] = e(d), py = y + 92; for (const q of [-44, 0, 44]) seg(x, y, x + q, py, PALE, 0.7, 0.9); return [x, py]; }, rim = (x, y) => { g.beginPath(); g.ellipse(x, y, 48, 13, 0, 0, Math.PI); g.closePath(); fill('#26365f'); ink(LAMP, 1, 1.6); };
      // 右边堆满人的学问和力气：书卷、盾牌、刀；左边只有一粒小小的金光，却更重
      { const [x, y] = pan(1); roll(x - 14, y - 6, 46, 5.5); roll(x + 16, y - 7, 40, 5.5); roll(x - 2, y - 18, 48, 5.5); seg(x + 6, y - 24, x + 40, y - 56, LAMP, 1, 3.4); seg(x + 6, y - 32, x + 16, y - 22, BRONZE, 1, 2.6); ell(x - 14, y - 38, 19, 19); fill('#4a3428'); ink(BRONZE, 1, 1.8); ring(x - 14, y - 38, 13, BRONZE, 0.6, 1); ell(x - 14, y - 38, 4, 4); fill('#7a5638'); ink(BRONZE, 1, 1); rim(x, y); }
      { const [x, y] = pan(-1), on = ramp(s, 0.2, 1.6), gy = lerp(30, y - 8, on); glory(x, gy, 6, now); rim(x, y); }
    },
    chosen({ s, now, p }) {
      sky(1); const H = 214; hills(H - 6, L, R, 0.7); ground(H - 4);
      const hi = p.high, pk = p.pick, X = [90, 200, 310];
      // 人群里只有三个站得高的：有学问的、有权的、出身好的
      X.forEach((x, n) => {
        const h = 78 * hi, y = H + 22, top = y - h; if (h > 1) { poly([[x - 21, y], [x - 21, top], [x + 21, top], [x + 21, y]], '#25345e', LAMP, 0.85, 1.2); poly([[x - 26, top], [x - 26, top - 6], [x + 26, top - 6], [x + 26, top]], '#2b3b68', LAMP, 0.85, 1.2); for (let m = 1; m < h / 13; m++) seg(x - 21, top + m * 13, x + 21, top + m * 13, LAMP, 0.25, 0.6); }
        const a = hi * (1 - 0.45 * pk); fade(a, () => { const yy = top + 64; if (n === 0) scroll(x, yy - 24, 32, 24); if (n === 1) at(x, yy - 20, 0, () => { g.beginPath(); g.moveTo(-14, -8); g.lineTo(-14, 0); g.ellipse(0, 0, 14, 4.2, 0, Math.PI, 0, true); g.lineTo(14, -8); g.closePath(); fill('#5a4a30'); ink(GOLD, 1, 1.5); ell(0, -8, 14, 4.2); fill('#1a1a30'); ink(GOLD, 1, 1.4); }); if (n === 2) { for (const e of [-1, 1]) for (let m = 0; m < 5; m++) { const t = Math.PI / 2 + e * (0.35 + m * 0.5); ell(x + Math.cos(t) * 15, yy - 24 + Math.sin(t) * 15, 5, 2.2, t + e * 1.2); fill('#3c5a44'); ink('170,212,140', 0.95, 1); } } });
        light(x, lerp(H + 8, top - 18, hi), lerp(5, 10, hi), LAMP, lerp(0.95, 0.42, hi * pk));
      });
      // 金光落在底下最小、最暗的那些人身上
      if (pk > 0.01) haze(200, H + 26, 260, 0.4 * pk);
      MANY.forEach(([x, y, t], n) => { light(x, y, 3.2 + t, LAMP, (0.5) * (1 - pk)); light(x, y, 3.2 + t + 1.8 * pk, GOLD, pk); if (pk > 0.02) for (let m = 0; m < 2; m++) { const q = (now * 0.22 + m / 2 + n * 0.137) % 1; ell(x, lerp(y - 90, y - 4, q), 1.3, 1.3); fill(`rgba(255,226,158,${0.8 * pk * Math.sin(Math.PI * q)})`); } });
    },
    four({ s, now }) {
      sky(0.9); const H = 224; hills(H - 6, L, R, 0.5); ground(H - 4);
      glory(200, 70, 17, now); rays(200, 70, 28, 52, now, 0.8);
      const P = [[56, 184], [152, 184], [248, 184], [344, 184]]; P.forEach(([x]) => { poly([[x - 30, H + 14], [x - 30, 208], [x + 30, 208], [x + 30, H + 14]], '#1f2c52', PALE, 0.8, 1.1); poly([[x - 38, 208], [x - 38, 201], [x + 38, 201], [x + 38, 208]], '#2b3b68', LAMP, 0.9, 1.2); });
      P.forEach(([x, y], n) => { const k = ramp(s, 0.5 + n * 1.3, 1.9 + n * 1.3); haze(x, y - 12, 64, 0.5 * k);
        fade(k, () => {
          if (n === 0) lamp(x + 2, y + 17, 1.15, now); // 智慧：点亮的灯
          if (n === 1) { seg(x, y - 36, x, y + 14, LAMP, 1, 2.6); seg(x - 34, y - 34, x + 34, y - 34, LAMP, 1, 2.6); seg(x - 13, y + 15, x + 13, y + 15, LAMP, 1, 2.6); for (const e of [-1, 1]) { for (const q of [-9, 9]) seg(x + e * 34, y - 34, x + e * 34 + q, y - 8, PALE, 0.8, 0.9); g.beginPath(); g.ellipse(x + e * 34, y - 8, 12, 5, 0, 0, Math.PI); g.closePath(); fill('#26365f'); ink(LAMP, 1, 1.3); } } // 义：两边平的秤
          if (n === 2) { ell(x, y - 6, 38, 11); fill('#2c5078'); ink(LAMP, 1, 1.5); g.beginPath(); g.ellipse(x, y - 6, 38, 11, 0, 0, Math.PI); g.quadraticCurveTo(x - 32, y + 22, x, y + 22); g.quadraticCurveTo(x + 32, y + 22, x + 38, y - 6); fill('#33416e'); ink(LAMP, 1, 1.5); for (let m = 0; m < 3; m++) { const t = (now * 0.4 + m / 3) % 1; ell(x, y - 6, 6 + t * 28, 2 + t * 7.5); ink(FAIR, 1 - t, 1); } } // 圣洁：一盆干净的水
          if (n === 3) { const o = ramp(s, 5.2, 7) * 9; for (const e of [-1, 1]) for (let m = 0; m < 4; m++) { ell(x + e * (6 + o * 0.7 + m * 8), y + 2 + m * m * 1.2, 7.4, m % 2 ? 2.6 : 5, e * 0.15 * m); ink(LAMP, 1, 2.2); } for (let m = 0; m < 5; m++) { const t = -2.6 + m * 0.52; seg(x + Math.cos(t) * 8, y - 8 + Math.sin(t) * 8, x + Math.cos(t) * 19, y - 8 + Math.sin(t) * 19, GOLD, o / 9, 1.5); } } // 救赎：断开的锁链
        }); });
      DOTS.slice(0, 24).forEach(([x, , t]) => { light(x, 246 + t * 8, 4.4, LAMP, 0.9); });
    },
    boast({ s, now }) {
      sky(0.9); const H = 220; hills(H - 8, L, R, 0.7); ground(H - 6); const k = ramp(s, 0.5, 4), X = 200, Y = 82;
      // 没有人指着自己；每个人的光都往上，到同一处
      haze(X, Y, 120 + 120 * k, 0.6 + 0.4 * k); rays(X, Y, 34, 58 + 24 * k, now, 0.9);
      DOTS.forEach(([x, y, t], n) => { for (let m = 0; m < 4; m++) { const q = ((now * 0.2 + m / 4 + n * 0.17) % 1) * k, px = lerp(x, X, q * 0.9), py = lerp(y - 6, Y, ease(q) * 0.9); ell(px, py, 1.7, 1.7); fill(`rgba(255,226,158,${0.9 * k * (1 - q * 0.6)})`); } light(x, y, 4.6 + t, LAMP, 1); });
      light(X, Y, 20, GOLD, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
