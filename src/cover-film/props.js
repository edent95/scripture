// 封面常用的道具：地、火、灯、书卷、冠、殿、帐篷、树、莲花、光芒、砖墙、号角……原点都在底部中间，k 是大小。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp } from '../story-film/kit.js';
export function props({ g, at, ell, fill, ink, light, path, ring, seg }) {
  let now = 0;
  const NIGHT = '#17233f', DEEP = '#0e1730';
  const box = (x, y, w, h, c = NIGHT, a = 0.9, line = GOLD, lw = 1.2) => { g.beginPath(); g.rect(x, y, w, h); fill(c); ink(line, a, lw); };
  /** 地面：一条地平线，下面越来越疏的横线 */
  const ground = (y = 232) => { g.fillStyle = DEEP; g.fillRect(L, y, R - L, 600); for (let n = 0; n < 8; n++) seg(L, y + n * (5 + n), R, y + n * (5 + n), PALE, n ? 0.15 : 0.7, n ? 0.6 : 1.1); };
  /** 火苗：底在 (x, y)，高 h */
  const flame = (x, y, h, a = 1) => {
    if (h < 1 || a <= 0.01) return;
    const q = Math.sin(now * 3 + x) * h * 0.09, j = h * (1 + 0.07 * Math.sin(now * 8 + x * 2)), w = h * 0.34;
    light(x, y - h * 0.42, h * 0.24, GOLD, 0.75 * a);
    for (const [m, c] of [[1, `rgba(231,150,80,${0.5 * a})`], [0.62, `rgba(255,226,158,${a})`]]) { g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x - w * 1.5 * m, y - j * 0.3 * m, x - w * 0.3 + q, y - j * 0.6 * m, x + q, y - j * m); g.bezierCurveTo(x + w * 0.4 + q, y - j * 0.55 * m, x + w * 1.5 * m, y - j * 0.3 * m, x, y); fill(c); if (m === 1) ink(GOLD, a, 1.1); }
  };
  /** 油灯：lit 0 没点、1 点着 */
  const lamp = (x, y, k = 1, lit = 1) => {
    flame(x, y - 8 * k, 17 * k * lit, lit);
    g.beginPath(); g.moveTo(x - 14 * k, y - 10 * k); g.quadraticCurveTo(x, y + 8 * k, x + 14 * k, y - 10 * k); g.closePath(); fill(NIGHT); ink(GOLD, 0.95, 1.2);
    ell(x, y - 10 * k, 14 * k, 3 * k); fill(DEEP); ink(GOLD, 0.9, 1); seg(x - 6 * k, y, x + 6 * k, y, GOLD, 0.95, 1.6);
  };
  /** 纸：左上角 (x, y)。rows 行「字」（只是短线），k 写到哪；最后一行可以是金的 */
  const page = (x, y, w, h, rows = 6, k = 1, sign = false) => {
    g.beginPath(); g.rect(x, y, w, h); fill('#1f2d52'); ink(GOLD, 0.95, 1.4);
    for (let n = 0; n < rows; n++) { const t = cl(k * rows - n), len = (w - 20) * (n === rows - 1 ? 0.55 : 0.82 + ((n * 37) % 18) / 100), yy = y + ((n + 1) * h) / (rows + 1); if (t > 0) for (let q = 0; q < len * t; q += 13) seg(x + 10 + q, yy, x + 10 + Math.min(q + 4 + ((q * 7 + n * 5) % 6), len * t), yy, sign && n === rows - 1 ? GOLD : LAMP, sign && n === rows - 1 ? 1 : 0.65, 1.3); }
  };
  /** 展开的书卷：中心 (x, y)，open 0 卷着、1 全开 */
  const scroll = (x, y, w, h, open = 1, rows = 6, k = 1) => {
    const m = (w * open) / 2;
    if (open > 0.04) { g.save(); g.beginPath(); g.rect(x - m, y - h, m * 2, h * 2); g.clip(); page(x - w / 2, y - h / 2, w, h, rows, k); g.restore(); }
    for (const d of [-1, 1]) { const X = x + d * (m + 5); g.beginPath(); g.roundRect(X - 6, y - h / 2 - 5, 12, h + 10, 5); fill('#22345c'); ink(GOLD, 1, 1.4); for (const e of [-1, 1]) { seg(X, y + e * (h / 2 + 5), X, y + e * (h / 2 + 13), GOLD, 1, 2.4); ell(X, y + e * (h / 2 + 14), 3, 2); fill(`rgb(${GOLD})`); } for (let q = -1; q < 2; q++) seg(X + q * 3, y - h / 2, X + q * 3, y + h / 2, PALE, 0.35, 0.6); }
  };
  const crown = (x, y, k = 1, a = 1) => {
    g.globalAlpha = a; g.beginPath(); g.moveTo(x - 24 * k, y); g.lineTo(x - 29 * k, y - 27 * k); g.lineTo(x - 13 * k, y - 13 * k); g.lineTo(x, y - 34 * k); g.lineTo(x + 13 * k, y - 13 * k); g.lineTo(x + 29 * k, y - 27 * k); g.lineTo(x + 24 * k, y); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.8);
    seg(x - 24 * k, y - 6 * k, x + 24 * k, y - 6 * k, GOLD, 0.8, 1); for (const [q, h] of [[-29, 27], [0, 34], [29, 27]]) light(x + q * k, y - h * k, 2.4 * k, GOLD, a); for (let n = -2; n < 3; n++) { ell(x + n * 9 * k, y - 3 * k, 1.5 * k, 1.5 * k); fill(`rgb(${GOLD})`); } g.globalAlpha = 1;
  };
  /** 殿：两根柱子、台阶、三角顶。up 盖到多高 */
  const temple = (x, y, k = 1, up = 1) => {
    const h = 74 * k * cl(up * 1.6), w = 62 * k;
    for (let n = 0; n < 3; n++) box(x - w - (14 - n * 5) * k, y - (n + 1) * 5 * k, (w + (14 - n * 5) * k) * 2, 5 * k, NIGHT, 0.9, GOLD, 1);
    const b = y - 15 * k; box(x - w * 0.62, b - h * 0.96, w * 1.24, h * 0.96, DEEP, 0.55, PALE, 0.9);
    for (const q of [-0.86, -0.44, 0.44, 0.86]) { box(x + q * w - 6 * k, b - h, 12 * k, h, '#22345c', 1, GOLD, 1.2); for (let n = -1; n < 2; n++) seg(x + q * w + n * 3 * k, b, x + q * w + n * 3 * k, b - h, PALE, 0.4, 0.6); box(x + q * w - 8 * k, b - h, 16 * k, 4 * k, '#22345c', 1, GOLD, 1); }
    if (up > 0.62) { const t = cl((up - 0.62) / 0.38); g.globalAlpha = t; const ty = b - h - (1 - t) * 12 * k; box(x - w - 6 * k, ty - 9 * k, (w + 6 * k) * 2, 9 * k, '#22345c'); path([[x - w - 9 * k, ty - 9 * k], [x, ty - 36 * k], [x + w + 9 * k, ty - 9 * k]]); g.closePath(); fill(NIGHT); ink(GOLD, 1, 1.6); path([[x - w + 14 * k, ty - 13 * k], [x, ty - 30 * k], [x + w - 14 * k, ty - 13 * k]]); g.closePath(); ink(PALE, 0.5, 0.8); g.globalAlpha = 1; }
    g.beginPath(); g.moveTo(x - 13 * k, b); g.lineTo(x - 13 * k, b - 36 * k * cl(up * 1.6)); g.lineTo(x + 13 * k, b - 36 * k * cl(up * 1.6)); g.lineTo(x + 13 * k, b); fill('rgba(231,191,106,0.35)'); ink(GOLD, 0.9, 1);
  };
  const tent = (x, y, k = 1, a = 1) => { g.globalAlpha = a; path([[x - 16 * k, y], [x, y - 20 * k], [x + 16 * k, y]]); g.closePath(); fill(NIGHT); ink(GOLD, 0.95, 1.2); path([[x - 4 * k, y], [x, y - 12 * k], [x + 4 * k, y]]); g.closePath(); fill('rgba(231,191,106,0.6)'); seg(x, y - 20 * k, x + 2 * k, y - 25 * k, GOLD, 0.9, 1); for (let n = 1; n < 4; n++) seg(x + n * 1.6 * k, y - (20 - n * 4) * k, x + n * 4 * k, y, PALE, 0.3, 0.6); g.globalAlpha = 1; };
  /** 树：一次次分叉，grow 长到哪；leaf(x, y, 第几个) 在枝头画 */
  const tree = (x, y, h, grow = 1, deep = 6, leaf) => { let id = 0; const limb = (x0, y0, a, len, d) => { const t = cl(grow * (deep + 1) - (deep - d)); if (t <= 0) return; const w = Math.sin(now * 0.8 + d + x0 * 0.05) * 0.02 * (deep - d), x1 = x0 + Math.cos(a + w) * len * t, y1 = y0 + Math.sin(a + w) * len * t; seg(x0, y0, x1, y1, GOLD, 0.55 + 0.45 * (d / deep), 0.6 + d * 0.55); if (d === 0) { if (leaf && t > 0.9) leaf(x1, y1, id); id++; return; } if (t < 1) return; limb(x1, y1, a - 0.42, len * 0.76, d - 1); limb(x1, y1, a + 0.42, len * 0.76, d - 1); }; limb(x, y, -Math.PI / 2, h * 0.27, deep); };
  /** 莲花（侧面）：open 0 花苞、1 全开 */
  const lotus = (x, y, r, open = 1, c = GOLD) => { for (const [m, len, w] of [[3, 1, 0.3], [2, 0.98, 0.32], [1, 0.95, 0.3]]) for (let n = -m; n <= m; n++) at(x, y, n * (0.09 + 0.33 * open), () => { const l = r * len * (1 - Math.abs(n) * 0.05); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * w, -l * 0.35, -r * w * 0.75, -l * 0.8, 0, -l); g.bezierCurveTo(r * w * 0.75, -l * 0.8, r * w, -l * 0.35, 0, 0); g.closePath(); fill('#22345c'); ink(c, 0.95, 1.2); seg(0, -l * 0.12, 0, -l * 0.8, c, 0.35, 0.6); }); };
  /** 一圈光芒，从 r0 到 r1；a0–a1 画哪一段弧 */
  const rays = (x, y, r0, r1, n, a = 1, a0 = 0, a1 = TAU, lw = 1.1) => { if (a <= 0.01) return; for (let q = 0; q < n; q++) { const t = a0 + ((a1 - a0) * q) / (a1 - a0 >= TAU - 0.01 ? n : n - 1), far = q % 2 ? lerp(r0, r1, 0.62) : r1; seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * far, y + Math.sin(t) * far, GOLD, a, lw); } };
  /** 砖墙：每块砖问一次 f(列, 行) → [dx, dy, 转, 透明]，返回 null 就不画 */
  const bricks = (x, y, cols, rows, w, h, f) => { for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const o = f(c, r); if (!o) continue; const [dx = 0, dy = 0, t = 0, a = 1] = o; at(x + (c + (r % 2) * 0.5) * w + w / 2 + dx, y - (r + 0.5) * h + dy, t, () => { g.globalAlpha = a; g.beginPath(); g.rect(-w / 2 + 0.8, -h / 2 + 0.8, w - 1.6, h - 1.6); fill((c * 3 + r) % 4 ? '#1c294a' : '#22345c'); ink(GOLD, 0.8, 1); g.globalAlpha = 1; }); } };
  /** 羊角号：吹口在 (x, y)，号口朝右上 */
  const horn = (x, y, k = 1, r = 0) => at(x, y, r, () => { g.scale(k, k); g.beginPath(); g.moveTo(0, -2); g.bezierCurveTo(30, 6, 62, -2, 78, -44); g.lineTo(104, -30); g.bezierCurveTo(86, 16, 40, 24, 0, 3); g.closePath(); fill('#22345c'); ink(GOLD, 1, 1.7); at(91, -37, 0.48, () => { ell(0, 0, 15, 5); fill(DEEP); ink(GOLD, 1, 1.4); }); for (let n = 0; n < 7; n++) { const t = 0.2 + n * 0.1, X = 84 * t, Y = 6 * Math.sin(t * 3.1) - 34 * t ** 5; g.beginPath(); g.moveTo(X, Y - 2 - t * 2); g.quadraticCurveTo(X + 6, Y + 5, X + 3, Y + 7 + t * 5); ink(GOLD, 0.5, 0.8); } });
  /** 折线上走到 k：返回那一点；画出走过的路 */
  const along = (pts, k) => { const q = cl(k) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(q)), t = q - i; return [lerp(pts[i][0], pts[i + 1][0], t), lerp(pts[i][1], pts[i + 1][1], t)]; };
  const curve = (f, k0, k1, c = GOLD, a = 0.9, w = 1.3, dash) => { const pts = []; for (let k = k0; k <= k1 + 0.0001; k += 0.02) pts.push(f(k)); if (pts.length < 2) return; if (dash) { for (let n = 0; n < pts.length - 1; n += 2) seg(...pts[n], ...pts[n + 1], c, a, w); } else { path(pts); ink(c, a, w); } };
  /** 山：一座尖顶的山，带排线 */
  const mount = (x, y, w, h, a = 1, c = '#152140', line = GOLD) => { const pts = []; for (let q = -1; q <= 1.001; q += 0.05) pts.push([x + q * w, y - h * (1 - Math.abs(q)) ** 1.25 * (1 + 0.07 * Math.sin(q * 17 + x))]); path(pts); g.closePath(); g.globalAlpha = a; fill(c); path(pts); ink(line, 0.95, 1.5); for (let n = 1; n < 6; n++) { path(pts.map(([X, Y]) => [X, Math.min(y, Y + n * h * 0.09)])); ink(PALE, 0.24, 0.7); } g.globalAlpha = 1; };
  const house = (x, y, w, h, lit = 1) => { box(x - w / 2, y - h, w, h, NIGHT, 0.8, PALE, 1); path([[x - w / 2 - 3, y - h], [x, y - h - w * 0.42], [x + w / 2 + 3, y - h]]); g.closePath(); fill('#1d2b4c'); ink(GOLD, 0.9, 1.1); g.beginPath(); g.rect(x - w * 0.13, y - h * 0.68, w * 0.26, h * 0.34); fill(`rgba(255,214,130,${0.12 + 0.85 * lit})`); ink(GOLD, 0.8, 0.8); if (lit > 0.5) light(x, y - h * 0.5, 2, GOLD, 0.5 * lit); };
  const crowd = (n, f, c = LAMP, r = 2.4, a = 0.9) => { for (let q = 0; q < n; q++) { const o = f(q); if (o) light(o[0], o[1], r, o[3] ?? c, a * (o[2] ?? 1)); } };
  return { tick: (t) => { now = t; }, box, ground, flame, lamp, page, scroll, crown, temple, tent, tree, lotus, rays, bricks, horn, along, curve, mount, house, crowd };
}
