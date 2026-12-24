// 《腓立比书》第 1 章的画面：保罗在监里写信。锁链锁得住他，锁不住消息；活着还是离开；叫他们站稳。
// 谁是哪种光（全书一致，照哥林多前书）：保罗 橙，众人 蓝白，耶稣与上帝给的 金光（不画样子），纷争、敌对 红；提摩太 淡绿 TIM，以巴弗提 青 EPA。
//
// ── letterProps(K)：保罗书信的公用零件，别的书信可以直接 import ──
// 用法：从 philippians-1.js import { letterProps, PAUL, TIM, ... }；  const sets = (K0) => { const K = letterProps(K0), { cell, chain, ... } = K; … }
// 返回值 = kit 的画笔 + 哥林多前书第 1 章的 tools（cross 十字架、openJar、city、stoa、glory、rays、feet…）+ 第 9 章的 props（haze、scene、fade、house、temple、altar、fire、lamp、loaf、sack、table、people、paul…）+ 下面这些：
//   监里  cell(H, { half, dawn, slit }) 石墙、地面、高处一道小窗；door(x, y, w, h, { open, glow }) 木板门，底在 (x, y)，门缝透光；
//         chain(x0, y0, x1, y1, sag, { a, c }) 一环套一环的铁链；wallRing(x, y) 墙上的铁环；guard(x, y, z, { c, a }) 看守：一点光加一根矛、一面椭圆盾
//   写信  papyrus(x, y, w, h, { open, write, pen, cols }) 横着摊开、分栏写的蒲草纸，pen 时画芦苇笔和握笔的橙光；letter(x, y, len, rot, z) 卷起来用绳子捆好的信；ink pot = inkpot(x, y, z)
//   路上  road(f, w, { n, a }) 石板铺的罗马大路，f(t) 给中线、w(t) 给宽；milestone(x, y, h) 路边的里程石；flow(f, now, { n, k, c, r, a, sp }) 一颗颗走的光（传话、送信），torch(x, y, z, now) 火把，voyage(x, y, z, now, sail) 海上的船
//   城里  tileHouse(x, y, w, h, lit) 瓦顶小屋；arch(x, y, w, h) 圆拱石门；colony(x, y, z, lit) 罗马殖民城；room(x, y, w, h, { lit, now }) 剖开的小屋，聚会用，人自己画
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { cursive, rollEnd, stoneWin } from './1corinthians-1.js';
import { tools } from './1corinthians-1.js';
import { ORANGE, props, scatter } from './1corinthians-9.js';

export const PAUL = ORANGE, TIM = '170,212,140', EPA = '112,208,200', RED = '226,104,80', BRONZE = '222,156,96', FAIR = '255,240,212', CLAY = '240,196,140', IRON = '176,186,212', TILE = '#5e382c', LEAF = '150,196,128';
export { scatter };

const JIT = (() => { const q = seeded(61); return Array.from({ length: 97 }, () => q()); })();
const jit = (n) => JIT[((Math.round(n) % 97) + 97) % 97];

export const letterProps = (K0) => {
  const K = { ...tools(K0), ...props(K0) }, { g, at, ell, fill, ink, light, path, ring, seg, ship, haze, fade, poly, box, lamp, scroll } = K;
  const T0 = tools(K0), cross = T0.cross;
  /** 一环套一环的铁链，中间垂下 sag */
  const chain = (x0, y0, x1, y1, sag = 20, { a = 1, c = IRON, w = 1 } = {}) => {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + sag * 2, P = (t) => [(1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1];
    let len = 0, b = P(0); for (let m = 1; m <= 12; m++) { const q = P(m / 12); len += Math.hypot(q[0] - b[0], q[1] - b[1]); b = q; }
    const n = Math.max(2, Math.round(len / (6.4 * w)));
    for (let m = 0; m < n; m++) { const [x, y] = P((m + 0.5) / n), [u, v] = P(m / n), [p, q] = P((m + 1) / n), r = Math.atan2(q - v, p - u); ell(x, y, 5 * w, (m % 2 ? 1.1 : 2.9) * w, r); ink(c, 0.95 * a, 1.5 * w); }
  };
  const wallRing = (x, y, a = 1) => { box(x - 6, y - 12, 12, 12, '#2b3658', IRON, 0.9 * a, 1.2); ring(x, y + 5, 7, IRON, a, 2); };
  /** 监里：大石块砌的墙，地上铺石板，高处一个小石窗洞 slit = [x, y]，越往里越窄，没有铁条；dawn 窗外多亮 */
  const cell = (H, { half = 420, dawn = 0, slit = [92, 62], tone = '#121a33' } = {}) => {
    g.fillStyle = tone; g.fillRect(L, -400, R - L, H + 400); const x0 = Math.max(L, 170 - half), x1 = Math.min(R, 230 + half);
    g.beginPath(); for (let r = 0; r * 25 < H + 110; r++) { const y = H - r * 25; g.moveTo(x0, y - 25); g.lineTo(x1, y - 25); for (let x = L + (r % 2) * 27 + jit(r) * 8; x < x1; x += 54) if (x > x0 - 54) { g.moveTo(x, y); g.lineTo(x + (jit(r * 7 + x) - 0.5) * 3, y - 25); } } ink(PALE, 0.17, 1);
    g.beginPath(); for (let n = 0; n < 40; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = H - 8 - jit(n * 3) * (H + 60); g.moveTo(x, y); g.lineTo(x + 5 + jit(n) * 6, y + 2); } ink(PALE, 0.2, 0.8);
    g.fillStyle = '#0c1226'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, PALE, 0.55, 1.2); g.beginPath(); for (let n = 1; n < 5; n++) { g.moveTo(L, H + n * n * 3.4); g.lineTo(R, H + n * n * 3.4); } for (let n = -14; n < 15; n++) { g.moveTo(200 + n * 44, H); g.lineTo(200 + n * 66, H + 60); } ink(PALE, 0.13, 0.8);
    if (slit) { const [x, y] = slit; poly([[x - 12, y - 21], [x + 12, y - 21], [x + 13, y + 21], [x - 13, y + 21]], '#1d2848', PALE, 0.45, 1); poly([[x - 21, y - 31], [x + 20, y - 32], [x + 21, y - 21], [x - 20, y - 21]], '#2b3658', PALE, 0.75, 1.2); poly([[x - 19, y + 21], [x + 21, y + 21], [x + 20, y + 28], [x - 20, y + 29]], '#2b3658', PALE, 0.75, 1.2); const hole = [[x - 6.5, y - 16], [x + 6.5, y - 16], [x + 6.5, y + 15], [x - 6.5, y + 15]]; poly(hole, '#060b1c', PALE, 0.8, 1.2); for (const [a, b] of [[-12, -21], [12, -21], [13, 21], [-13, 21]]) seg(x + a, y + b, x + Math.sign(a) * 6.5, y + (b < 0 ? -16 : 15), PALE, 0.5, 0.9); ell(x + 2, y - 7, 0.9, 0.9); fill(`rgba(${LAMP},${0.9 * (1 - dawn)})`); if (dawn > 0.01) { poly(hole, `rgba(255,214,140,${0.95 * dawn})`, FAIR, 0.8 * dawn, 1); haze(x, y, 80, 0.7 * dawn); } }
  };
  /** 木板门，底在 (x, y)。open 打开多少，glow 门后面有多亮（关着时从门缝透出来） */
  const door = (x, y, w, h, { open = 0, glow = 0, a = 1, c = '255,214,140' } = {}) => fade(a, () => {
    if (glow > 0.01) { haze(x, y - h * 0.4 * open, lerp(w * 0.7, w * 2.1, open), 0.8 * glow); }
    box(x - w / 2 - 8, y - h - 9, w + 16, h + 9, '#26335a', PALE, 0.9, 1.4); for (let n = 1; n < h / 20; n++) for (const e of [-1, 1]) seg(x + e * (w / 2), y - n * 20, x + e * (w / 2 + 8), y - n * 20, PALE, 0.45, 0.8);
    box(x - w / 2, y - h, w, h, '#070b18', PALE, 0.8, 1); if (glow > 0.01) { g.fillStyle = `rgba(${c},${0.85 * glow})`; g.fillRect(x - w / 2 + 1, y - h + 1, w - 2, h - 1); }
    const W = w * lerp(1, 0.2, open) - 3, x0 = x - w / 2 + 1.5, d = 9 * open; poly([[x0, y - h + 2.5], [x0 + W, y - h + 2.5 - d * 0.4], [x0 + W, y - 3 + d], [x0, y - 3]], '#5a3d26', CLAY, 1, 1.5); for (const [a, b] of [[0.06, 0.36], [0.4, 0.64], [0.68, 0.95]]) for (const c of [0, 1]) { const u0 = x0 + W * (0.09 + c * 0.45), u1 = u0 + W * 0.37; poly([[u0, y - h + h * a], [u1, y - h + h * a], [u1, y - h + h * b], [u0, y - h + h * b]], '#452d1d', CLAY, 0.75, 1); } if (open < 0.6) for (const v of [0.38, 0.66]) for (let n = 0; n < 5; n++) { ell(x0 + W * (0.1 + n * 0.2), y - h + h * v, 1.3, 1.3); fill(`rgba(${BRONZE},1)`); }
  });
  /** 看守：一点光，身边一根矛、一面椭圆的盾。脚下是 y */
  const guard = (x, y, z = 1, { c = LAMP, a = 1, r = 6 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); seg(14, 2, 14, -62, CLAY, 1, 2.2); poly([[14, -76], [18, -65], [14, -59], [10, -65]], '#3c4870', LAMP, 1, 1.2); light(0, -22, r, c, 1); ell(-17, -20, 13, 24); fill('#5c2a2c'); ink(BRONZE, 1, 1.8); ell(-17, -20, 9, 18.5); ink(BRONZE, 0.5, 0.9); ell(-17, -20, 3.4, 4); fill('#b07a3e'); ink(FAIR, 0.9, 0.9); }));
  /** 横着摊开的蒲草纸，中心 (x, y)。pen 1 = 芦苇笔跟着写到哪里 */
  const papyrus = (x, y, w, h, { open = 1, write = 1, pen = 0, a = 1, cols = 3 } = {}) => fade(a, () => {
    const W = (w / 2) * Math.max(0.06, open), rows = Math.max(3, Math.floor((h - 18) / 8)), cw = (w - 24) / cols, all = rows * cols, done = cl(write) * all; box(x - W, y - h / 2, W * 2, h, '#54483f', FAIR, 0.95, 1.3);
    g.beginPath(); for (let n = 1; n < h / 5; n++) { g.moveTo(x - W, y - h / 2 + n * 5); g.lineTo(x + W, y - h / 2 + n * 5); } for (let n = 1; n < w / 7; n++) if (Math.abs(n * 7 - w / 2) < W) { g.moveTo(x - w / 2 + n * 7, y - h / 2); g.lineTo(x - w / 2 + n * 7, y + h / 2); } ink(FAIR, 0.07, 0.6);
    let px = x - w / 2 + 16, py = y - h / 2 + 13; g.save(); g.beginPath(); g.rect(x - W, y - h / 2, W * 2, h); g.clip(); g.beginPath();
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const q = cl(done - (c * rows + r)); if (q <= 0) continue; const x0 = x - w / 2 + 16 + c * cw, len = (cw - 10) * (r === rows - 1 ? 0.7 : 0.9 + 0.1 * jit(c * 9 + r)), yy = y - h / 2 + 13 + r * 8; cursive(g, x0, yy, len * q, c * 17 + r * 5, 1.3); px = x0 + len * q; py = yy; }
    ink(FAIR, 0.92, 0.95); g.restore(); rollEnd(K, x + W, y, h, lerp(8.5, 6, open), '#776653');
    if (pen > 0.01 && open > 0.9) fade(pen, () => { seg(px + 4, py - 8, px + 19, py - 38, CLAY, 1, 3); path([[px, py], [px + 2, py - 9], [px + 6, py - 7]]); g.closePath(); fill('#241a18'); ink(FAIR, 1, 1); haze(px + 21, py - 42, 26, 0.6, PAUL); light(px + 21, py - 42, 5, PAUL, 1); });
  });
  /** 卷起来、用绳子捆好的信 */
  const letter = (x, y, len = 34, rot = 0, z = 1) => at(x, y, rot, () => { g.scale(z, z); g.beginPath(); g.roundRect(-len / 2, -5.5, len, 11, 2.5); fill('#6b5c4c'); ink(FAIR, 1, 1.3); for (const d of [-2.4, 0.6, 3]) seg(-len / 2 + 2, d, len / 2 - 2, d, FAIR, 0.22, 0.6); for (const e of [-1, 1]) { ell((e * len) / 2, 0, 2.4, 5.5); fill('#4a4036'); ink(FAIR, 1, 1); } for (const d of [-2, 2]) seg(d, -5.8, d, 5.8, '170,92,64', 1, 1.6); g.beginPath(); g.moveTo(2, 5); g.quadraticCurveTo(6, 11, 11, 9); g.moveTo(-2, 5); g.quadraticCurveTo(-4, 11, 0, 12); ink('170,92,64', 1, 1.3); });
  const inkpot = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-7, -13); g.bezierCurveTo(-14, -9, -12, 0, -8, 0); g.lineTo(8, 0); g.bezierCurveTo(12, 0, 14, -9, 7, -13); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 1.3); ell(0, -13, 7, 2.2); fill('#07070c'); ink(CLAY, 1, 1.1); });
  /** 石板大路：f(t) 中线，w(t) 半宽 */
  const road = (f, w, { n = 26, a = 1 } = {}) => fade(a, () => {
    const A = [], B = []; for (let m = 0; m <= n; m++) { const t = m / n, [x, y] = f(t), [u, v] = f(t + 0.01), r = Math.atan2(v - y, u - x) + Math.PI / 2, W = w(t); A.push([x + Math.cos(r) * W, y + Math.sin(r) * W]); B.push([x - Math.cos(r) * W, y - Math.sin(r) * W]); }
    path([...A, ...B.slice().reverse()]); g.closePath(); fill('#2b3452'); path(A); ink(PALE, 0.8, 1.2); path(B); ink(PALE, 0.8, 1.2);
    g.beginPath(); for (let m = 1; m < n; m++) { const k = 0.35 + 0.3 * jit(m * 5), q = jit(m * 3) * 0.6 - 0.3, mid = [lerp(A[m][0], B[m][0], k), lerp(A[m][1], B[m][1], k)], nx = m + 1; g.moveTo(...A[m]); g.lineTo(lerp(mid[0], A[nx][0], q * 0.4), lerp(mid[1], A[nx][1], q * 0.4)); g.lineTo(lerp(B[m][0], B[nx][0], 0.4 + q), lerp(B[m][1], B[nx][1], 0.4 + q)); g.moveTo(...mid); g.lineTo(lerp(A[nx][0], B[nx][0], 0.35 + 0.3 * jit(nx * 5)), lerp(A[nx][1], B[nx][1], 0.35 + 0.3 * jit(nx * 5))); } ink(PALE, 0.3, 0.9);
  });
  /** 里程石：矮方座上一根圆石柱 */
  const milestone = (x, y, h, a = 1) => fade(a, () => { const w = h * 0.3; box(x - w * 0.75, y - h * 0.16, w * 1.5, h * 0.16, '#26335a', PALE, 0.9, 1); g.beginPath(); g.moveTo(x - w / 2, y - h * 0.16); g.lineTo(x - w / 2, y - h); g.ellipse(x, y - h, w / 2, w * 0.16, 0, Math.PI, 0); g.lineTo(x + w / 2, y - h * 0.16); g.closePath(); fill('#33416b'); ink(PALE, 1, 1.2); for (let n = 0; n < 3; n++) seg(x - w * 0.3, y - h * (0.82 - n * 0.13), x + w * (0.3 - n * 0.1), y - h * (0.82 - n * 0.13), PALE, 0.6, 0.9); });
  /** 一颗颗沿着 f(t) 走的光。k 走到多远 */
  const flow = (f, now, { n = 9, k = 1, c = '255,226,158', r = 2, a = 1, sp = 0.2, ph = 0 } = {}) => { for (let m = 0; m < n; m++) { const t = (((now * sp + m / n + ph) % 1) + 1) % 1; if (t > k) continue; const [x, y] = f(t); ell(x, y, r, r); fill(`rgba(${c},${cl(a * Math.min(1, t * 9, (1.02 - t) * 9))})`); } };
  /** 火把，握的地方在 (x, y) */
  const torch = (x, y, z, now, a = 1, ph = 0) => { if (a <= 0.02) return; haze(x, y - 34 * z, 34 * z, 0.7 * a, '244,150,70'); fade(a, () => at(x, y, 0.1, () => { g.scale(z, z); seg(0, 2, 0, -24, CLAY, 1, 2.6); box(-3.4, -30, 6.8, 8, '#4a3428', CLAY, 1, 1); for (const [dx, h, w, c] of [[-3, 13, 3.4, '236,112,58'], [3, 12, 3.4, '236,112,58'], [0, 21, 5, '244,150,70'], [0, 11, 2.8, '255,234,180']]) K.flame(dx, -29, h * (0.9 + 0.1 * Math.sin(now * 7 + ph + dx)), w, now * 5 + ph + dx, c, 0.95); })); };
  const voyage = (x, y, z, now, sail = 1, flip = 1) => at(x, y + Math.sin(now * 1.1) * 1.6, Math.sin(now * 0.8) * 0.025, () => { g.scale(z * flip, z); ship({ sail }); });
  /** 瓦顶小屋：低低的斜屋顶，门脚在 (x, y) */
  const tileHouse = (x, y, w, h, lit = 1, a = 1) => fade(a, () => {
    if (lit > 0.02) haze(x, y - h * 0.3, w * 0.9, 0.4 * lit, '244,176,96'); const t = y - h, e = w * 0.035, p = w * 0.11; box(x - w / 2, t, w, h, '#1c2849', PALE, 0.85, 1.1);
    poly([[x - w / 2 - e, t + 1], [x - w / 2 + p * 0.5, t - p], [x + w / 2 - p * 0.5, t - p], [x + w / 2 + e, t + 1]], TILE, CLAY, 0.95, 1.2); const m = Math.max(4, Math.round(w / 6)); g.beginPath(); for (let n = 1; n < m; n++) { g.moveTo(lerp(x - w / 2 + p * 0.5, x + w / 2 - p * 0.5, n / m), t - p); g.lineTo(lerp(x - w / 2 - e, x + w / 2 + e, n / m), t + 1); } ink(CLAY, 0.45, 0.8);
    const dh = Math.min(h * 0.66, 34), dw = dh * 0.52, X = x - w * 0.16; box(X - dw / 2, y - dh, dw, dh, '#0a1020', CLAY, 0.9, 1); if (lit > 0.02) { g.fillStyle = `rgba(250,196,110,${0.8 * lit})`; g.fillRect(X - dw / 2 + 1, y - dh + 1, dw - 2, dh - 1); } const s = Math.min(8, h * 0.22); box(x + w * 0.22 - s / 2, y - h * 0.72, s, s, lit > 0.02 ? `rgba(250,196,110,${0.15 + 0.7 * lit})` : '#0a1020', CLAY, 0.85, 0.9);
  });
  /** 圆拱石门，底边中点 (x, y)，外宽 w 高 h */
  const arch = (x, y, w, h, { a = 1, inside = null } = {}) => fade(a, () => { const r = w * 0.27, s = y - h * 0.44; g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill('#25325a'); ink(LAMP, 0.95, 1.4); g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - r, s); g.arc(x, s, r, Math.PI, TAU); g.lineTo(x + r, y); g.closePath(); fill('#080d1c'); if (inside) fill(inside); ink(LAMP, 1, 1.3); for (let n = 0; n <= 8; n++) { const t = Math.PI + (n / 8) * Math.PI; seg(x + Math.cos(t) * r, s + Math.sin(t) * r, x + Math.cos(t) * r * 1.32, s + Math.sin(t) * r * 1.32, LAMP, 0.75, 1); } g.beginPath(); g.arc(x, s, r * 1.32, Math.PI, TAU); ink(LAMP, 0.7, 1); for (const e of [-1, 1]) for (let n = 1; n < 5; n++) seg(x + e * r, y - (n * h * 0.44) / 5, x + (e * w) / 2, y - (n * h * 0.44) / 5, LAMP, 0.35, 0.8); box(x - w / 2 - 4, y - h - 6, w + 8, 7, '#2d3c6a', LAMP, 0.95, 1.1); });
  /** 罗马殖民城：山坡、城墙、拱门、广场的柱廊、一片瓦顶 */
  const colony = (x, y, z = 1, lit = 1) => at(x, y, 0, () => {
    g.scale(z, z); poly([[-176, 0], [-140, -42], [-96, -64], [-52, -112], [-18, -120], [24, -96], [70, -58], [128, -40], [176, 0]], '#16213f', PALE, 0.6, 1); g.beginPath(); for (let n = 0; n < 9; n++) { g.moveTo(-60 + n * 13, -100 + Math.abs(n - 3) * 8); g.lineTo(-52 + n * 15, -76 + Math.abs(n - 3) * 6); } ink(PALE, 0.25, 0.8);
    K.temple(8, -44, 74, 52, 0.95); for (const [a, b, w, h] of [[-104, -40, 34, 20], [-66, -46, 32, 20], [88, -38, 34, 20], [-128, -22, 34, 20], [-86, -22, 34, 22], [-44, -24, 34, 22], [62, -24, 34, 22], [104, -20, 36, 22], [134, -14, 30, 18]]) tileHouse(a, b, w, h, lit);
    box(-160, -20, 320, 20, '#1b274a', LAMP, 0.9, 1.3); g.beginPath(); for (let r = 1; r < 3; r++) { g.moveTo(-160, -r * 7); g.lineTo(160, -r * 7); } for (let n = 0; n < 32; n++) { g.moveTo(-154 + n * 10, -20 + (n % 2) * 7); g.lineTo(-154 + n * 10, -13 + (n % 2) * 7); } ink(LAMP, 0.24, 0.7); for (const e of [-160, -92, 92, 160]) box(e - 8, -32, 16, 32, '#22305a', LAMP, 0.95, 1.2); arch(0, 0, 44, 42);
  });
  /** 剖开的小屋：瓦顶、土墙、墙上木架一盏油灯；地板在 y，人自己画 */
  const room = (x, y, w, h, { lit = 1, now = 0, hang = true, a = 1 } = {}) => fade(a, () => {
    box(x - w / 2, y - h, w, h, '#241f33', CLAY, 1, 2); const t = y - h, p = Math.min(15, w * 0.065); poly([[x - w / 2 - 6, t + 2], [x - w / 2 + p * 0.5, t - p], [x + w / 2 - p * 0.5, t - p], [x + w / 2 + 6, t + 2]], TILE, CLAY, 1, 1.6); g.beginPath(); const m = Math.round(w / 13); for (let n = 1; n < m; n++) { g.moveTo(lerp(x - w / 2 + p * 0.5, x + w / 2 - p * 0.5, n / m), t - p); g.lineTo(lerp(x - w / 2 - 6, x + w / 2 + 6, n / m), t + 2); } ink(CLAY, 0.5, 1);
    g.beginPath(); for (let n = 0; n < 16; n++) { const u = x - w / 2 + 8 + ((n * 0.618) % 1) * (w - 24), v = t + 12 + jit(n * 11) * (h - 30); g.moveTo(u, v); g.lineTo(u + 8, v); } ink(CLAY, 0.14, 0.9); if (hang) { if (lit > 0.02) haze(x, t + h * 0.36, w * 0.62, 0.65 * lit, '244,176,96'); const sy = t + h * 0.24 + 14; lamp(x + 2, sy, 0.95, now, lit); box(x - 30, sy, 60, 5, '#5a4030', CLAY, 1, 1.1); for (const e of [-20, 20]) path([[x + e, sy + 5], [x + e, sy + 13], [x + e * 0.6, sy + 5]]), ink(CLAY, 0.9, 1.1); }
  });
  return { ...K, cross, chain, wallRing, cell, door, guard, papyrus, letter, inkpot, road, milestone, flow, torch, voyage, tileHouse, arch, colony, room };
};

export const BEATS = [
  { at: '旁边有兵看守', set: 'cell1', dur: 7, p: {} },
  { at: '腓立比在马其顿', set: 'town', dur: 7, p: {} },
  { at: '白白给的好意）和平安', set: 'grace', dur: 7, p: {} },
  { at: '我每次想起你们', set: 'recall', dur: 7, p: {} },
  { at: '从第一天直到现在', set: 'days', dur: 8, p: {} },
  { at: '开始了美好工作的', set: 'build', dur: 8, p: {} },
  { at: '我把你们放在心上', set: 'heart', dur: 7, p: {} },
  { at: '上帝可以为我作证', set: 'long', dur: 7.5, p: {} },
  { at: '愿你们的爱多而又多', set: 'spill', dur: 8, p: {} },
  { at: '分辨什么是要紧的', set: 'sort', dur: 7.5, p: {} },
  { at: '结满了借着耶稣基督而来的', set: 'fruit', dur: 7.5, p: {} },
  { at: '反而使福音更往前推进', set: 'ahead', dur: 8, p: {} },
  { at: '以致全体禁卫军', set: 'guards', dur: 8, p: {} },
  { at: '更加放胆', set: 'bold', dur: 7.5, p: {} },
  { at: '出于嫉妒和争竞', set: 'two', dur: 7.5, p: {} },
  { at: '动机不纯', set: 'press', dur: 7.5, p: {} },
  { at: '那又怎样呢', set: 'merge', dur: 7.5, p: {} },
  { at: '借着你们的祈求', set: 'pray', dur: 7.5, p: {} },
  { at: '显为大', set: 'large', dur: 7.5, p: {} },
  { at: '死了就是得益', set: 'wick', dur: 8, p: {} },
  { at: '我说不上来', set: 'field', dur: 8, p: {} },
  { at: '我被两头拉着', set: 'shore', dur: 7, p: { side: 1 } },
  { at: '留在肉身里更有必要', set: 'shore', dur: 7, p: { side: -1 } },
  { at: '因为我再到你们那里去', set: 'back', dur: 7.5, p: {} },
  { at: '只是你们的生活要配得上', set: 'forum', dur: 7.5, p: {} },
  { at: '为福音的信一起奋斗', set: 'haul', dur: 8, p: {} },
  { at: '被反对你们的人吓倒', set: 'stand', dur: 7.5, p: {} },
  { at: '也得以为他受苦', set: 'given', dur: 7.5, p: {} },
  { at: '你们经历的争战', set: 'same', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), shore: { side: 0 } };

const FAR = scatter(20, L, R, 236, 262, 47, 30).filter(([x]) => x < -10 || x > 410);
const PEBBLES = scatter(17, 112, 288, 176, 204, 23, 19);
const TRUE = [2, 6, 11, 14];

const sets = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, wheat, haze, ground, scene, fade, paul, poly, box, bowl, lamp, loaf, table, people, glory, rays, feet, rock, chain, wallRing, cell, door, guard, papyrus, letter, inkpot, road, milestone, flow, torch, voyage, tileHouse, arch, colony, room } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2);
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  return {
    cell1({ s, now, half }) {
      const H = 224; cell(H, { half, slit: [62, 64] }); wallRing(34, 128); door(352, H, 56, 122); lamp(262, 200, 0.95, now); haze(230, 170, 150, 0.4, '244,176,96');
      papyrus(196, 146, 176, 84, { open: ramp(s, 0, 1.2), write: cl((s - 1) / 6) * 0.72, pen: ramp(s, 1, 1.4) }); table(196, 202, 176, 40); inkpot(134, 200, 0.95);
      chain(34, 140, 92, 214, 12); me(98, 206, 9, now); light(66, 236, 6.4, TIM, 1); guard(316, 248, 1.05);
    },
    town({ s, now }) {
      sky(1); hills(196, L, R, 0.8); ground(200, 0.4); const f = (t) => [lerp(470, 200, ease(t)) + Math.sin(t * 5) * 14, lerp(290, 202, t)];
      colony(200, 202, 1.14, 0.25 + 0.75 * ramp(s, 0.5, 4)); road(f, (t) => lerp(24, 11, t)); milestone(268, 252, 26); milestone(400, 262, 34);
      const k = ramp(s, 0.2, 6.4); [[0, 6], [0.12, 5.6], [0.22, 5.4]].forEach(([d, r]) => { const [x, y] = f(cl(k * 0.98 - d + 0.02)); light(x, y - 7 - step(now + d * 9, k < 0.98), r, LAMP, k > d ? 1 : 0); }); haze(200, 176, 150, 0.35 * ramp(s, 3, 6)); people([[60, 236, 1], [92, 246, 3], [132, 232, 2], [30, 252, 4], [-60, 240, 2], [-120, 250, 5]], now, 0.8);
    },
    grace({ s, now }) {
      scene(236, 0.9, 0.5); tileHouse(-70, 236, 90, 60, 0.5); tileHouse(474, 236, 90, 60, 0.5); const k = ramp(s, 0.8, 4.6); room(200, 238, 296, 142, { now }); jar(76, 238, 38, 0.8); jar(326, 238, 32, 0.8);
      haze(200, 30, 190, 0.7 * k); haze(200, 200, 170, 0.55 * k); const P = [[92, 224, 1], [122, 208, 2], [152, 222, 3], [178, 206, 4], [222, 206, 5], [250, 222, 6], [280, 208, 7], [308, 224, 8]];
      P.forEach(([x, y, t], n) => { const q = ramp(s, 1.4 + n * 0.3, 3 + n * 0.3); flow((u) => [lerp(200 + (x - 200) * 0.3, x, u) + Math.sin(u * 6 + n) * 5, lerp(34, y - 6, u)], now, { n: 6, k: q, sp: 0.24, ph: n * 0.13, r: 1.9 }); light(x, y, 6, LAMP, 1 - q * 0.9); light(x, y, 6.6, '255,232,184', q); }); letter(200, 226, 40, -0.06, 1.1);
    },
    recall({ s, now, half }) {
      const H = 226; cell(H, { half, slit: [48, 62] }); wallRing(30, 132); chain(30, 144, 104, 212, 14); door(362, H, 48, 112);
      // 他想起来的：那间小屋，一个一个人亮起来；感谢往上走
      haze(238, 116, 130, 0.5 * ramp(s, 0.2, 1.6), PAUL); fade(ramp(s, 0.2, 1.8), () => { lamp(244, 118, 0.85, now); poly([[196, 134], [280, 134], [288, 142], [188, 142]], '#5a4030', CLAY, 0.9, 1.2); loaf(222, 134, 0.8); loaf(250, 134, 0.8); }); [[174, 142], [184, 122], [206, 112], [276, 112], [296, 124], [304, 144], [262, 154], [214, 155]].forEach(([x, y], n) => { const q = ramp(s, 1 + n * 0.5, 1.9 + n * 0.5); light(x, y, 5, LAMP, q); if (q > 0 && q < 1) ring(x, y, 5 + q * 12, FAIR, 1 - q, 1.2); });
      haze(168, 176, 70, 0.45 * ramp(s, 0.2, 1.6), PAUL); me(106, 212, 10, now); flow((t) => [106 + Math.sin(t * 7) * 7, lerp(196, -50, t)], now, { n: 12, k: ramp(s, 0.6, 3), sp: 0.16 });
    },
    days({ s, now }) {
      const H = 196, k = ramp(s, 0.2, 7.2), day = (k * 3) % 1, up = k >= 1 ? 0.9 : Math.max(0, Math.sin(Math.PI * day)); sky(1 - 0.5 * up); dawn(0.4 * up); hills(H - 2, L, R, 0.9);
      { const t = k >= 1 ? 0.62 : day, x = lerp(20, 380, t), y = H - 6 - Math.sin(Math.PI * t) * 150; haze(x, y, 80, 0.6 * up); light(x, y, 12, GOLD, cl(up * 3)); } ground(H, 0.5); road((t) => [lerp(L, R, t), 236 + Math.sin(t * 9) * 3], () => 17, { n: 44 }); milestone(70, 214, 30); milestone(230, 214, 30); milestone(390, 214, 30);
      // 太阳升落了几回，走在他旁边的人越来越多，没有一个走开
      const x = lerp(56, 318, k); me(x, 230 - step(now, k < 1), 9, now); [[-22, 3], [-40, -3], [-60, 5], [-78, -2], [-98, 4], [-118, 0], [-138, 5]].forEach(([d, e], n) => { const j = ramp(k, n * 0.12, n * 0.12 + 0.14); if (j <= 0) return; light(x + d, lerp(290, 232 + e, j) - step(now + n, k < 1), 5.8, LAMP, j); });
    },
    build({ s, now }) {
      const H = 232, k = lerp(0.36, 1, cl((s - 0.2) / 6.8)), d = ramp(s, 5.4, 7.6); sky(1 - 0.4 * d); dawn(0.6 * d); hills(H - 4, L, R, 0.8); if (d > 0) { haze(200, 172, 190, 0.9 * d); light(200, 186, 20, GOLD, d); rays(200, 186, 28, 66, now, d); } ground(H);
      // 一座石拱门，石头一块一块放上去，最后一块在正中合上
      const S = []; for (let r = 0; r < 5; r++) for (const e of [-1, 1]) S.push([0, 200 + e * 86, H - 12 - r * 24, 0]); for (let n = 0; n < 5; n++) { for (const e of n < 4 ? [-1, 1] : [1]) S.push([1, 200, H - 120, Math.PI / 2 + e * (4 - n) * (Math.PI / 9) + Math.PI]); }
      S.forEach(([type, x, y, a], n) => { const t = ease(cl(k * (S.length + 1) - n)); if (t <= 0) return; const lift = (1 - t) * 60; if (t < 1) haze(type ? 200 + Math.cos(a) * 86 : x, (type ? y + Math.sin(a) * 86 : y) - lift, 44, 0.8); const c = t < 1 || n === S.length - 1 ? GOLD : LAMP; if (!type) box(x - 21, y - 12 - lift, 42, 23, '#2b3a68', c, 1, 1.5); else at(200, y - lift, a, () => { g.beginPath(); g.arc(0, 0, 108, -Math.PI / 18 + 0.01, Math.PI / 18 - 0.01); g.arc(0, 0, 65, Math.PI / 18 - 0.02, -Math.PI / 18 + 0.02, true); g.closePath(); fill(n === S.length - 1 ? '#7a5c2e' : '#2b3a68'); ink(c, 1, 1.5); }); });
      [[2, -3], [330, 0], [362, 6], [44, 6]].forEach(([x, y]) => light(x, 250 + y, 6, LAMP, 1)); far(now);
    },
    heart({ s, now, half }) {
      const H = 228; cell(H, { half, slit: [62, 62] }); wallRing(66, 126); door(352, H, 52, 118, { glow: 0.75 }); const k = ramp(s, 1.6, 5); haze(196, 150, lerp(70, 150, k), 0.95, PAUL); chain(66, 138, 186, 158, 24);
      ring(196, 150, 62, PAUL, 0.35 * k, 1.4); [[168, 128], [198, 116], [228, 130], [236, 158], [214, 182], [182, 184], [160, 158]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 0.45, 2.8 + n * 0.45); light(lerp(352, x, q), lerp(222, y, q) - Math.sin(Math.PI * q) * 26, 6, LAMP, q > 0 ? 1 : 0); if (q > 0.95) seg(lerp(196, x, 0.3), lerp(150, y, 0.3), lerp(196, x, 0.78), lerp(150, y, 0.78), GOLD, 0.8, 1.3); }); paul(196, 150, 13, now);
    },
    long({ s, now }) {
      sky(1); K.moon(330, 40, 0.9, 0); hills(178, 190, R, 0.7); g.fillStyle = '#111a33'; g.fillRect(200, 176, R - 200, 30); colony(330, 186, 0.62, 0.8); water(1, 6, 0.05, 178);
      // 海这一边是关着他的石屋，海那一边是他们的城
      poly([[L, 330], [L, 196], [60, 196], [118, 204], [132, 226], [146, 330]], '#18233f', PALE, 0.9, 1.4); box(-20, 92, 112, 106, '#1c2849', PALE, 0.95, 1.6); box(-26, 84, 124, 9, '#2a3966', PALE, 0.95, 1.3); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(-20, 92 + r * 18); g.lineTo(92, 92 + r * 18); for (let n = 0; n < 5; n++) { g.moveTo(-8 + n * 24 + (r % 2) * 10, 92 + r * 18); g.lineTo(-8 + n * 24 + (r % 2) * 10, 74 + r * 18); } } ink(PALE, 0.25, 0.9);
      box(40, 116, 36, 42, '#0a1020', CLAY, 1, 1.5); haze(58, 138, 70, 0.7, PAUL); paul(58, 138, 10, now); stoneWin(K, 58, 137, 36, 42);
      const k = ramp(s, 0.6, 4.6), f = (t) => [lerp(84, 318, t), lerp(134, 168, t) - Math.sin(Math.PI * t) * 66], pts = []; for (let n = 0; n <= 40 * k; n++) pts.push(f(n / 40)); if (pts.length > 1) { path(pts); ink(GOLD, 0.22, 7); path(pts); ink(GOLD, 0.85, 1.6); } flow(f, now, { k, n: 9, sp: 0.14 }); haze(330, 168, 90, 0.7 * ramp(s, 4, 6)); [[292, 194], [314, 199], [340, 196], [366, 199]].forEach(([x, y]) => light(x, y, 4.6, LAMP, 1));
    },
    spill({ s, now }) {
      const H = 226; scene(H, 0.8, 0.5); haze(70, 10, 110, 0.7); const B = [[70, 96, 34], [150, 146, 38], [238, 196, 44]];
      // 金光倒进第一只盆，满了溢到第二只，再溢到第三只，最后漫到地上每一个人脚边
      const lev = (n) => ramp(s, 0.4 + n * 1.5, 1.9 + n * 1.5), fall = (x0, y0, x1, y1, k, w) => { if (k <= 0.01) return; const q = (t) => [lerp(x0, x1, t ** 0.7), lerp(y0, y1, t * t)], P = []; for (let m = 0; m <= 14; m++) if (m / 14 <= k) P.push(q(m / 14)); if (P.length > 1) { path(P); ink(GOLD, 0.35, w + 6); path(P); ink('255,226,158', 0.95, w); } flow(q, now, { n: 6, k, sp: 0.7, r: 1.6, c: '255,248,224' }); };
      fall(70, -60, 70, 74, ramp(s, 0, 0.9), 5); B.forEach(([x, y, w], n) => { const k = lev(n); box(x - 7, y - 2, 14, H + 12 - y, '#26335a', PALE, 0.95, 1.3); box(x - 15, H + 6, 30, 7, '#2d3c6a', PALE, 0.95, 1.1); haze(x, y - 24, w * 1.9, 0.75 * k); bowl(x, y, w, '255,220,140', k); }); fall(98, 73, 146, 122, ramp(s, 1.7, 2.6), 5); fall(184, 122, 234, 168, ramp(s, 3.2, 4.1), 5); fall(280, 167, 316, 236, ramp(s, 4.7, 5.6), 5);
      const p = ramp(s, 5.2, 7.6); ell(300, 246, 170 * p, 17 * p); fill('rgba(240,196,104,0.75)'); if (p > 0.02) ink('255,232,180', 0.9, 1.3); haze(300, 244, 150, 0.7 * p); [[326, 236], [352, 248], [380, 238], [290, 252], [412, 250], [464, 240]].forEach(([x, y], n) => { light(x, y, 6, LAMP, 1 - 0.8 * p); light(x, y, 6.4, '255,236,196', p); });
    },
    sort({ s, now }) {
      const H = 232; scene(H, 0.6, 0.3); const x = lerp(40, 262, ease(cl(s / 4.4))), up = ramp(s, 5, 7); table(200, 206, 330, 44); // 灯从一堆石子上照过去，真金的那几块亮出来，被拣到一边
      g.beginPath(); g.ellipse(144, 192, 100, 22, 0, 0, TAU); fill('#33261f'); ink(CLAY, 1, 1.7); g.beginPath(); g.ellipse(144, 190, 92, 18, 0, 0, TAU); ink(CLAY, 0.4, 0.9); bowl(314, 203, 34, null); haze(314, 176, 80, 0.85 * up);
      PEBBLES.forEach(([px0, py, t], n) => { const px = px0 - 56, real = TRUE.includes(n), i = TRUE.indexOf(n), seen = real ? cl((x - px + 10) / 30) : 0, u = real ? ease(cl((s - 3.6 - i * 0.6) / 1.4)) : 0, X = lerp(px, 296 + i * 12, u), Y = lerp(py, 176 - (i % 2) * 5, u) - Math.sin(Math.PI * u) * 40, w = 7.4 + (t % 1) * 2; if (seen) haze(X, Y, 34, 0.85 * seen); poly([[-1, 0.1], [-0.6, -0.72], [0.1, -0.86], [0.8, -0.5], [1, 0.2], [0.4, 0.75], [-0.5, 0.7]].map(([a, b]) => [X + a * w, Y + b * w * 0.8]), seen > 0.5 ? '#c08f3c' : '#4a4a5c', seen > 0.5 ? FAIR : PALE, 0.95, 1.2); });
      const lx = lerp(x, 250, up), ly = 140; haze(lx - 14, ly + 12, 80, 0.65, '244,176,96'); lamp(lx + 6, ly, 0.95, now); light(lx + 34, ly - 4, 8, LAMP, 1); jar(-40, H + 14, 44, 0.8); far(now, 0.5);
    },
    fruit({ s, now }) {
      const H = 230; scene(H, 1, 0.7); haze(200, 104, 170, 0.5 * ramp(s, 1, 6)); // 一棵树，果子一颗一颗熟，直到结满
      g.beginPath(); g.moveTo(180, H + 8); g.bezierCurveTo(194, 200, 182, 176, 190, 150); g.lineTo(210, 150); g.bezierCurveTo(216, 178, 204, 202, 224, H + 8); g.closePath(); fill('#4a3a34'); ink(CLAY, 1, 1.5); for (const [a, b, c, d] of [[194, 158, 126, 104], [206, 156, 276, 100], [198, 154, 176, 62], [203, 154, 230, 58], [192, 164, 104, 142], [208, 164, 298, 140]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, b - 12, c, d); ink(CLAY, 0.95, 3.4); }
      for (let n = 0; n < 130; n++) { const a = n * 2.39996, q = Math.sqrt((n + 0.5) / 130), x = 200 + Math.cos(a) * q * 122, y = 104 + Math.sin(a) * q * 62; K.leaf(x, y, a + Math.sin(now * 0.8 + n) * 0.08, 0.92, LEAF, 0.85); }
      for (let n = 0; n < 22; n++) { const a = n * 2.39996 + 0.7, q = Math.sqrt((n + 0.6) / 22), x = 200 + Math.cos(a) * q * 106, y = 110 + Math.sin(a) * q * 52, k = ramp(s, 0.4 + ((n * 0.618) % 1) * 5, 1.6 + ((n * 0.618) % 1) * 5); if (k < 0.02) continue; haze(x, y, 20 * k, 0.6 * k); ell(x, y, 7.4 * k, 7.8 * k); fill('#d9a045'); ink(FAIR, 1, 1.1); seg(x, y - 8 * k, x + 1, y - 11 * k, CLAY, k, 1.5); ell(x - 2.2 * k, y - 2.4 * k, 1.6 * k, 2 * k); fill('rgba(255,244,210,0.9)'); }
      const up = ramp(s, 4.6, 6.6); [[92, 246], [130, 236], [262, 238], [300, 248], [338, 236], [52, 238]].forEach(([x, y], n) => { light(x, y, 6, LAMP, 1); flow((t) => [lerp(x, 200, t * 0.4), lerp(y - 10, -50, t)], now, { n: 4, k: up, sp: 0.17, ph: n * 0.21 }); }); far(now);
    },
    ahead({ s, now }) {
      sky(1); hills(186, L, R, 0.9); ground(188, 0.4); const f = (t) => [lerp(96, 470, t), 238 - 46 * ease(t * 0.92) + Math.sin(t * 7) * 5], k = cl((s - 0.8) / 6.2); road((t) => f(t), (t) => lerp(15, 6, t));
      [[182, 206, 38, 28, 0.2], [232, 262, 44, 32, 0.34], [272, 192, 34, 24, 0.5], [336, 246, 42, 30, 0.62], [326, 184, 30, 20, 0.7], [380, 184, 28, 20, 0.84], [440, 238, 40, 28, 0.95], [540, 200, 40, 28, 1], [620, 224, 46, 32, 1]].forEach(([x, y, w, h, t]) => tileHouse(x, y, w, h, ramp(k, t - 0.04, t + 0.06)));
      // 门关着，人锁着；光从门缝里跑出去，沿着大路一家一家点亮
      box(-46, 116, 136, 124, '#151e39', PALE, 0.95, 1.7); box(-54, 107, 152, 10, '#2a3966', PALE, 0.95, 1.3); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(-46, 116 + r * 25); g.lineTo(90, 116 + r * 25); } ink(PALE, 0.18, 0.9); wallRing(4, 152); chain(4, 164, 34, 216, 9); me(40, 210, 10, now); door(84, 240, 26, 74, { glow: 0.95 }); haze(98, 238, 40, 0.8);
      const P = []; for (let n = 0; n <= 40; n++) if (n / 40 <= k) P.push(f(n / 40)); if (P.length > 1) { path(P); ink(GOLD, 0.3, 10); path(P); ink('255,226,158', 0.95, 2.6); const e = P.at(-1); haze(...e, 40, 0.9); light(...e, 5, GOLD, 1); } flow(f, now, { k, n: 12, sp: 0.2, c: '255,248,224', r: 1.8 });
    },
    guards({ s, now, half }) {
      const H = 232; cell(H, { half, slit: [44, 66] }); wallRing(24, 136); me(68, 214, 10, now); chain(24, 148, 62, 214, 10); // 兵一个个轮到他身边看守，走的时候都带着光回营
      box(300, 96, 540, H - 96, '#1c2646', PALE, 0.9, 1.4); arch(338, H, 96, 132, { inside: `rgba(250,196,110,${0.2 + 0.6 * ramp(s, 3, 7)})` });
      for (let n = 0; n < 5; n++) { const t = s - 0.1 - n * 1.25, come = ramp(t, -1.4, 0.2), go = n === 4 ? 0 : ramp(t, 1, 2.8), slot = [366, 334, 302, 268][n] ?? 0, x = go > 0 ? lerp(118, slot, go) : lerp(268, 118, come), y = 250 + (n % 2) * 5 * go - step(now + n, (come < 1 && come > 0) || (go > 0 && go < 1)), g1 = ramp(t, 0.3, 1.1); if (come <= 0) continue; if (g1 > 0) haze(x, y - 22, 52, 0.8 * g1); guard(x, y, 1, { c: g1 > 0.5 ? GOLD : LAMP, a: come }); if (go === 0 && come > 0.95) chain(76, 216, x - 6, y - 22, 6, { w: 0.8 }); }
    },
    bold({ s, now }) {
      const H = 210; scene(H, 1, 0.6); [[-150, 80, 60], [-40, 84, 66], [66, 90, 74], [200, 96, 82], [334, 90, 72], [450, 84, 66], [560, 80, 60]].forEach(([x, w, h], n) => { const m = n - 2, k = m >= 0 && m < 3 ? ramp(s, 0.3 + m * 1.1, 1.5 + m * 1.1) : 0.3; tileHouse(x, H, w, h, k); });
      // 本来关着门的人，一个个走到街上，开口讲
      [[52, 0], [185, 1], [320, 2]].forEach(([x, m]) => { const k = ramp(s, 0.7 + m * 1.1, 2.4 + m * 1.1), y = lerp(H - 12, 228, k), X = x + 14 * k, sp = ramp(s, 2.2 + m * 1.1, 4 + m * 1.1); if (k > 0) { haze(X, y, 46, 0.7 * k); light(X, y, lerp(4.5, 8, k), k > 0.6 ? GOLD : LAMP, k); } [[-38, 24], [-14, 32], [14, 31], [38, 22]].forEach(([dx, dy], j) => { light(X + dx, y + dy - 2, 5, LAMP, lerp(0.45, 1, sp)); flow((t) => [X + dx * t, y + (dy - 6) * t - Math.sin(Math.PI * t) * 7], now, { n: 3, k: sp, sp: 0.45, ph: j * 0.27, r: 1.7 }); }); }); far(now);
    },
    two({ s, now }) {
      const H = 212; scene(H, 0.9, 0.5); K.stoa(200, H, 200, 118, 7, 0.75); [[-90, 88, 64], [-190, 80, 58], [490, 88, 64], [590, 80, 58]].forEach(([x, w, h]) => tileHouse(x, H, w, h, 0.5));
      // 两个人都在讲同一件事，传出去的都是金光；左边的心里是红的，还一直往旁边瞄
      const k = ramp(s, 0.8, 3.4); [[78, RED, -1], [322, GOLD, 1]].forEach(([x, c, e]) => { box(x - 24, 214, 48, 12, '#2d3c6a', LAMP, 0.95, 1.2); box(x - 32, 226, 64, 10, '#26335a', LAMP, 0.95, 1.2); haze(x, 198, 62, 0.75, c); light(x, 198, 10, c, 1); if (c === RED) { light(x, 198, 4.4, GOLD, 0.9); } [[-48, 40], [-20, 52], [16, 50], [46, 40]].forEach(([dx, dy], j) => { light(x + dx, 200 + dy, 5.4, LAMP, lerp(0.5, 1, k)); flow((t) => [x + dx * t, 198 + dy * t - Math.sin(Math.PI * t) * 12], now, { n: 4, k, sp: 0.35, ph: j * 0.23, r: 1.9 }); }); });
      const q = ramp(s, 3, 5.5); for (let n = 0; n < 9 * q; n++) { ell(94 + n * 15, 176 - Math.sin((n / 13) * Math.PI) * 12, 2.6, 1.3); fill(`rgba(${RED},${0.95 - n * 0.09})`); }
    },
    press({ s, now, half }) {
      sky(0.8); ground(232, 0.5); const k = ramp(s, 0.6, 4), b = ramp(s, 2.6, 5.4); g.save(); g.beginPath(); g.rect(110, 88, 180, 146); g.clip(); cell(232, { half: Math.min(half, 200), slit: null }); g.restore(); box(110, 88, 180, 144, null, PALE, 1, 2.4); box(100, 78, 200, 11, '#2a3966', PALE, 1, 1.5);
      wallRing(142, 136); chain(142, 148, 194, 204, 12); me(202, 198, 11, now); // 左边那些人抬着更多的锁链过来；右边的人提着灯、带着饼守在门口
      const dx = lerp(-60, 0, k); chain(dx + 2, 190, dx + 52, 192, 14, { w: 1.3 }); chain(dx + 52, 192, dx + 96, 206, 12, { w: 1.3 }); chain(dx - 34, 214, dx + 28, 222, 10, { w: 1.3 }); chain(dx + 28, 222, dx + 84, 226, 9, { w: 1.3 }); for (const [x, y] of [[2, 184], [52, 184], [94, 200], [-36, 208], [28, 214], [82, 222]]) { haze(dx + x, y, 34, 0.5, RED); light(dx + x, y - step(now + x, k < 1), 7, RED, 1); }
      const X = (n) => lerp(420, 326 + n * 22, b); door(290, 232, 24, 70, { open: 0.2, glow: 0.7 * b }); [[0, 226], [1, 238], [2, 224], [3, 240]].forEach(([n, y]) => { light(X(n), y, 6.6, n % 2 ? LAMP : '255,232,184', b > 0 ? 1 : 0); }); if (b > 0) { lamp(X(0) + 8, 208, 0.8, now); loaf(X(1) - 10, 262, 1.7); loaf(X(1) + 14, 262, 1.7); haze(X(1), 226, 70, 0.6 * b); } for (const x of [-120, 500]) tileHouse(x, 232, 90, 62, 0.4);
    },
    merge({ s, now }) {
      sky(1); hills(150, L, R, 0.8); ground(150, 0.3); const k = ramp(s, 0.4, 3.4), q = ramp(s, 2.6, 6.4); // 两股不同的水，流到一处都是同一条金色的河，经过每一家
      const A = (t) => [lerp(-30, 200, t), lerp(158, 184, t) + Math.sin(t * 6) * 5], B = (t) => [lerp(430, 200, t), lerp(158, 184, t) - Math.sin(t * 6) * 5], M = (t) => [200 + Math.sin(t * 5) * 26 * t, lerp(184, 330, t)], band = (f, kk, w0, w1, edge) => { if (kk <= 0.02) return; const l = [], r = []; for (let n = 0; n <= 24; n++) { const t = (n / 24) * kk, [x, y] = f(t), w = lerp(w0, w1, t) * (kk < 0.99 ? Math.sqrt(cl((24 - n) / 5)) : 1); l.push(f === M ? [x - w, y] : [x, y - w]); r.push(f === M ? [x + w, y] : [x, y + w]); } path([...l, ...r.slice().reverse()]); g.closePath(); fill('#c79a48'); path(l); ink(edge, 1, 2.2); path(r); ink(edge, 1, 2.2); };
      haze(200, 220, 190, 0.8 * q); band(M, q, 15, 62, FAIR); band(A, k, 4, 9, RED); band(B, k, 4, 9, FAIR); if (k > 0.97) { const j = ramp(k, 0.97, 1); ell(200, 186, 17 * j, 11 * j); fill('#c79a48'); } for (const f of [A, B]) flow(f, now, { k, n: 8, sp: 0.25, c: '255,248,224' }); for (const e of [-1, 0, 1]) flow((t) => { const [x, y] = M(t); return [x + e * lerp(5, 36, t), y]; }, now, { k: q, n: 6, sp: 0.2, ph: e * 0.17, c: '255,248,224' });
      light(-6, 142, 7, RED, 1); light(20, 146, 6, RED, 1); light(404, 142, 7, GOLD, 1); light(380, 146, 6, GOLD, 1); [[60, 226, 50, 36, 0], [118, 254, 46, 34, 1], [292, 226, 50, 36, 0], [340, 256, 50, 36, 1], [-60, 236, 60, 42, 1], [466, 236, 60, 42, 1]].forEach(([x, y, w, h, d]) => tileHouse(x, y, w, h, ramp(s, 3.2 + d, 5 + d)));
      // 他在石屋的窗里看着，欢喜
      box(166, 82, 68, 62, '#1c2849', PALE, 1, 1.6); box(160, 74, 80, 9, '#2a3966', PALE, 1, 1.3); box(182, 94, 36, 34, '#0a1020', CLAY, 1, 1.4); const j = Math.abs(Math.sin(now * 2.4)) * 5 * ramp(s, 2, 4); me(200, 116 - j, 9, now); stoneWin(K, 200, 111, 36, 34);
    },
    pray({ s, now }) {
      const H = 232; scene(H, 0.9, 0.5); room(90, H, 144, 104, { now }); const k = ramp(s, 0.6, 3.4), d = ramp(s, 2.6, 5.6); [[36, 220], [62, 208], [88, 221], [116, 208], [142, 220]].forEach(([x, y], n) => { light(x, y, 6, LAMP, 1); flow((t) => [lerp(x, 322, t), lerp(y - 8, 196, t) - Math.sin(Math.PI * t) * (92 + n * 13)], now, { n: 7, k, sp: 0.17, ph: n * 0.19, r: 2 }); });
      box(256, 120, 132, H - 118, '#151e39', PALE, 1, 1.8); box(248, 111, 148, 10, '#2a3966', PALE, 1, 1.3); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(256, 120 + r * 23); g.lineTo(388, 120 + r * 23); } ink(PALE, 0.18, 0.9); // 他们的祈求过来，上面的光也落下来；锁着他的门，缝里亮了
      haze(322, 10, 130, 0.7 * d); flow((t) => [322 + Math.sin(t * 8) * 9, lerp(-40, 190, t)], now, { n: 14, k: d, sp: 0.22 }); haze(322, 200, 70, 0.8 * d); wallRing(282, 160); chain(282, 172, 314, 208, 9, { c: d > 0.6 ? GOLD : IRON }); me(322, 204, 10, now); door(372, H, 24, 72, { open: 0.45 * ramp(s, 4.6, 7), glow: d }); tileHouse(-70, H, 90, 62, 0.4); tileHouse(480, H, 90, 62, 0.4); K.palm(-10, H, 60, 0.6);
    },
    large({ s, now }) {
      const H = 234; scene(H, 0.7, 0.4); const k = ramp(s, 0.6, 6), r = lerp(4, 74, k); // 他身上那一点金光越来越大，大过了他；一边的灯点着，一边的灯灭了，照的都是这同一个光
      haze(200, 142, lerp(40, 250, k), 0.9); rays(200, 142, r * 1.1 + 14, r * 1.1 + 36, now, k * 0.8, GOLD, 34); { const q = g.createRadialGradient(200, 142, 0, 200, 142, r * 1.5 + 6); q.addColorStop(0, 'rgba(255,232,176,1)'); q.addColorStop(0.45, 'rgba(255,220,140,0.85)'); q.addColorStop(1, 'rgba(255,214,130,0)'); g.fillStyle = q; g.fillRect(60, 0, 280, 290); } light(200, 142, lerp(10, 9, k), PAUL, 1);
      for (const e of [-1, 1]) { box(200 + e * 142 - 24, 204, 48, 34, '#26335a', PALE, 1, 1.3); box(200 + e * 142 - 30, 198, 60, 7, '#2d3c6a', PALE, 1, 1.2); } lamp(60, 198, 1.1, now, 1); lamp(344, 198, 1.1, now, 0); for (let n = 0; n < 5; n++) { const t = (now * 0.2 + n / 5) % 1; ell(322 + Math.sin(t * 6) * 4, 186 - t * 40, 1.5 + t * 3, 1.5 + t * 2.4); fill(`rgba(${PALE},${0.4 * (1 - t)})`); } people([[104, 252, 1], [140, 246, 2], [262, 247, 3], [300, 253, 4]], now, 1, 5.4); far(now);
    },
    wick({ s, now, half }) {
      const H = 224, out = ramp(s, 2.6, 3.4), d = ramp(s, 3.2, 7); cell(H, { half, slit: null }); // 灯点着的时候，火里就是金光；灯熄了，窗外的天全亮了
      const X = 250, Y = 92; box(X - 64, Y - 58, 128, 116, '#070d20', PALE, 1, 2.4); g.save(); g.beginPath(); g.rect(X - 63, Y - 57, 126, 114); g.clip(); { const q = g.createLinearGradient(0, Y - 58, 0, Y + 58); q.addColorStop(0, `rgba(120,120,150,${0.75 * d})`); q.addColorStop(1, `rgba(255,206,130,${d})`); g.fillStyle = q; g.fillRect(X - 64, Y - 58, 128, 116); } for (const [a, b] of [[-40, -34], [-12, -44], [22, -30], [46, -46], [-30, 4], [36, 10]]) { ell(X + a, Y + b, 1.2, 1.2); fill(`rgba(${LAMP},${0.9 * (1 - d)})`); } haze(X, Y + 58 - 40 * d, 110, d); rays(X, Y + 58 - 44 * d, 30, 60, now, d); light(X, Y + 60 - 46 * d, 22, GOLD, d); g.restore(); box(X - 64, Y - 58, 128, 116, null, PALE, 1, 2.4); for (const e of [-1, 1]) { const u = X + e * 66, v = X + e * 100; poly([[u, Y - 58], [v, Y - 64], [v, Y + 66], [u, Y + 58]], '#5a3d26', CLAY, 1, 1.5); for (const m of [0.33, 0.66]) seg(lerp(u, v, m), Y - 58 - 6 * m, lerp(u, v, m), Y + 58 + 8 * m, CLAY, 0.5, 1); }
      if (d > 0.02) { g.beginPath(); g.moveTo(X - 62, Y + 62); g.lineTo(X + 62, Y + 62); g.lineTo(X + 30, 300); g.lineTo(X - 190, 300); g.closePath(); fill(`rgba(255,214,140,${0.2 * d})`); }
      box(60, 202, 92, 34, '#26335a', PALE, 1, 1.4); box(54, 194, 104, 9, '#2d3c6a', PALE, 1, 1.2); haze(76, 152, 100, 0.8 * (1 - out), PAUL); lamp(112, 194, 1.9, now, 1 - out); if (out < 1) light(74, 164, 5 * (1 - out) + 0.1, GOLD, 1 - out); if (out > 0) for (let n = 0; n < 7; n++) { const t = (now * 0.18 + n / 7) % 1; ell(74 + Math.sin(t * 6 + 1) * 6 + t * 40, 168 - t * 80, 2 + t * 4, 2 + t * 3); fill(`rgba(${PALE},${0.38 * out * (1 - t)})`); }
    },
    field({ s, now }) {
      sky(1); hills(166, L, R, 0.8); ground(168, 0.4); const k = ramp(s, 0, 4.4), F = (t) => [lerp(-60, 210, t), 238]; poly([[196, 214], [236, 176], [268, 134], [306, 104], [342, 92], [376, 100], [420, 140], [480, 180], [560, 214]], '#1a2546', PALE, 0.85, 1.4); g.beginPath(); for (let n = 0; n < 8; n++) { g.moveTo(318 + n * 14, 114 + n * 7); g.lineTo(330 + n * 18, 136 + n * 8); } ink(PALE, 0.25, 0.9); haze(344, 70, 120, 0.85); glory(344, 72, 12, now, 1); // 路走到分岔：一条下到还没收完的田，一条绕着山往上通到金光
      const up = (t) => [lerp(210, 344, t) + Math.sin(t * 8.5) * 20 * (1 - t) * Math.min(1, t * 5), lerp(238, 90, t)], dn = (t) => [lerp(210, 330, t), 238 + Math.sin(t * 3) * 8]; road(up, (t) => lerp(9, 3, t), { n: 22 }); road(dn, (t) => lerp(10, 8, t), { n: 10 }); road(F, () => 10, { n: 14 });
      for (let r = 0; r < 3; r++) for (let n = 0; n < 13; n++) { const x = 304 + n * 15 + r * 6, y = 238 + r * 13; if (x > 306 + r * 4) wheat(x, y, lerp(8, 38, ramp(s, 0.4 + n * 0.12, 3.4 + n * 0.12)), now, 1, '238,196,104'); } for (let r = 0; r < 2; r++) for (let n = 0; n < 18; n++) wheat(-120 + n * 17, 196 + r * 14, lerp(26, 38, k), now, 0.95, '238,196,104');
      const w = s > 4.4 ? Math.sin((s - 4.4) * 2.4) * 9 : 0, x = lerp(20, 206, k) + w; feet(20, x - 12, 240, 1, 0.7, PAUL); me(x, 229 - Math.abs(w) * 0.4 - step(now, s < 4.4), 10, now); people([[352, 262, 1], [386, 256, 2]], now, 1, 5);
    },
    shore({ s, now, p, B }) {
      const e = p.side, a = cl(e), b = cl(-e); sky(1); hills(170, L, 230, 0.7); haze(356, 158, 60 + 90 * a, 0.5 + 0.5 * a); water(1, 7, 0.04, 176); light(356, 160, 13, GOLD, 0.7 + 0.3 * a); rays(356, 160, 20, 32 + 18 * a, now, 0.4 + 0.6 * a, GOLD, 22);
      const sx = 286; voyage(sx, 206, 0.72, now, 0.15 + 0.85 * a); g.beginPath(); g.moveTo(208, 210); g.quadraticCurveTo(230, lerp(226, 212, a), 246, 196); ink(CLAY, 1, 2);
      poly([[L, 380], [L, 200], [120, 200], [196, 206], [214, 222], [220, 380]], '#18233f', PALE, 0.9, 1.4); box(203, 202, 9, 18, '#4a3428', CLAY, 1, 1.3); tileHouse(20, 204, 56, 42, 0.5 + 0.5 * b); tileHouse(84, 202, 48, 36, 0.5 + 0.5 * b); tileHouse(-60, 204, 60, 46, 0.5 + 0.5 * b); haze(60, 214, 110, 0.5 * b);
      // 往右是船和海尽头的金光，往左是等着他的人
      const x = B.p.side > 0 ? lerp(128, 184, a) : lerp(184, 82, cl((1 - e) / 2)); [[20, 226, 1], [42, 240, 2], [64, 228, 3], [30, 254, 4], [58, 256, 5], [-20, 236, 6], [-70, 244, 2]].forEach(([px, py, t]) => light(px + 6 * b, py + Math.sin(now + t) * 0.8, 6, LAMP, 0.7 + 0.3 * b)); for (const [px, py] of [[64, 228], [58, 256]]) { const f = (t) => [lerp(px + 8, x - 10, t), lerp(py, 226, t) + Math.sin(Math.PI * t) * 7], P = []; for (let n = 0; n <= 12; n++) P.push(f(n / 12)); path(P); ink(LAMP, 0.75, 1.4); } { const P = []; for (let n = 0; n <= 14; n++) { const t = n / 14; P.push([lerp(x + 10, 346, t), lerp(224, 164, t) + Math.sin(Math.PI * t) * 9]); } path(P); ink(GOLD, 0.35 + 0.55 * a, 1.6); } me(x, 226 + Math.sin(now * 1.6), 10, now);
    },
    back({ s, now }) {
      const H = 226; scene(H, 1, 0.7); const k = ramp(s, 0.2, 4), j = ramp(s, 2.8, 5.8); road((t) => [lerp(R, 250, t), lerp(262, 246, t)], () => 11, { n: 34 }); milestone(384, 240, 32); tileHouse(-90, H, 92, 66, 0.6); tileHouse(120, H, 180, 104, lerp(0.35, 1, j)); haze(150, 206, 170, 0.6 * j); jar(30, H + 6, 34); // 门开着，他沿大路回来，屋里的人迎出来，个个都亮了
      const x = lerp(420, 230, k); feet(x + 14, 420, 256, 1, 0.6, PAUL); [[178, 244], [194, 228], [200, 258], [222, 222], [262, 260], [252, 224]].forEach(([px, py], n) => { const q = ramp(s, 1.6 + n * 0.25, 3.8 + n * 0.25), X = lerp(92, px, q), Y = lerp(208, py, q) - step(now + n, q > 0 && q < 1); light(X, Y, 6.4, LAMP, 1 - 0.85 * j); light(X, Y, 7, '255,232,176', j); }); me(x, 242 - step(now, k < 1), 10, now); tileHouse(480, H, 84, 60, 0.5); far(now, 0.4);
    },
    forum({ s, now }) {
      const H = 206; sky(1); hills(H - 4, L, R, 0.8); ground(H - 2, 0.6); for (const x of [-180, 580]) K.stoa(x, H, 210, 108, 8, 0.7); K.stoa(200, H, 330, 120, 9, 0.95); const k = cl((s - 0.4) / 6);
      // 广场上立着一块刻满名字的铜板；底下的人一个接一个站直，亮成金色
      haze(200, 158, 110, 0.7 * k); for (const e of [-1, 1]) poly([[200 + e * 62, 154], [200 + e * 84, 134], [200 + e * 84, 174]], '#4a3222', BRONZE, 1, 2); box(140, 108, 120, 92, '#4a3222', BRONZE, 1, 2.6); box(146, 114, 108, 80, null, BRONZE, 0.6, 1); for (let r = 0; r < 6; r++) for (const e of [0, 1]) { const q = ramp(k, (r + e * 0.5) / 7, (r + e * 0.5) / 7 + 0.12); const w = [44, 38, 41, 35, 43, 37][(r + e * 2) % 6]; g.beginPath(); cursive(g, 153 + e * 51, 125 + r * 12, w, 50 + r * 2 + e, 1.5); ink(q > 0.5 ? '255,226,158' : BRONZE, q > 0.5 ? 1 : 0.6, 1.2); }
      [44, 76, 108, 140, 172, 228, 260, 292, 324, 356, -10, -60, 410, 460].forEach((x, n) => { const q = ramp(k, (n % 10) / 13, (n % 10) / 13 + 0.2), y = lerp(250, 230, q); light(x, y, 6.2, LAMP, 1 - q); light(x, y, 7, GOLD, q); ell(x, 254, 8, 2.4); fill(`rgba(255,226,158,${0.35 * q})`); });
    },
    haul({ s, now }) {
      const H = 240; sky(1); hills(H - 30, L, R, 0.7); ground(H - 30, 0.4); const k = ramp(s, 0.3, 7), Y = (x) => 252 - 70 * cl((x - 40) / 300); // 一根粗绳，大家同时用力，把大石头拉上坡
      box(26, 92, 62, 50, '#1c2849', PALE, 1, 1.4); box(20, 85, 74, 8, '#2a3966', PALE, 1, 1.2); box(42, 102, 30, 26, '#0a1020', CLAY, 1, 1.2); poly([[-20, 210], [6, 150], [22, 142], [94, 142], [112, 156], [140, 210]], '#1a2647', PALE, 0.8, 1.2); me(57, 116, 7.5, now); stoneWin(K, 57, 115, 30, 26);
      poly([[L, 252], [40, 252], [340, 182], [R, 182], [R, 420], [L, 420]], '#1b2747', LAMP, 0.95, 1.7); g.beginPath(); for (let n = 1; n < 5; n++) { g.moveTo(L, 252 + n * 11); g.lineTo(40, 252 + n * 11); g.lineTo(340, 182 + n * 13); g.lineTo(R, 182 + n * 13); } ink(PALE, 0.18, 0.8);
      const bx = lerp(84, 172, k), th = -Math.atan2(70, 300); at(bx, Y(bx), th, () => { for (let n = -2; n < 3; n++) { ell(n * 13, -4, 4.4, 4.4); fill('#4a3428'); ink(CLAY, 1, 1.1); } box(-33, -52, 66, 43, '#2e3b66', LAMP, 1, 1.7); for (const v of [-38, -24]) seg(-33, v, 33, v, LAMP, 0.25, 0.8); seg(-33, -30, 33, -30, CLAY, 1, 3); });
      const rope = []; for (let n = 0; n <= 20; n++) { const x = lerp(bx + 34, bx + 190, n / 20); rope.push([x, Y(x) - 27 + Math.sin((n / 20) * Math.PI) * 2]); } path(rope); ink('92,64,44', 1, 5); path(rope); ink(CLAY, 1, 2.6); for (let n = 0; n < 7; n++) { const x = bx + 58 + n * 21, y = Y(x) - 28 + (n % 2 ? 8 : -8) + Math.abs(Math.sin(now * 3)) * 1.6; haze(x, y, 26, 0.5 * k); light(x, y, 6.6, k > 0.35 ? '255,232,176' : LAMP, 1); }
      // 远处那间石屋里，他听见了
      flow((t) => [lerp(bx + 120, 70, t), lerp(170, 114, t) - Math.sin(Math.PI * t) * 34], now, { k: ramp(s, 2.6, 5.4), n: 8, sp: 0.18 });
    },
    stand({ s, now }) {
      const H = 226; scene(H, 0.6, 0.5); const k = ramp(s, 0.2, 2.4), out = ramp(s, 4, 6.6), G = ramp(s, 3.6, 6.4); // 红的人举着火把冲过来喊；他们站在一起，一步没退
      rock(272, H + 26, 190, 62, G > 0.5 ? GOLD : PALE); haze(272, 170, 130, 0.8 * G); [[206, 184], [232, 166], [258, 158], [286, 158], [312, 166], [336, 184], [246, 188], [296, 188], [270, 180]].forEach(([x, y], n) => { light(x, y + Math.sin(now + n) * 0.5, 7, LAMP, 1 - G); light(x, y, 7.6, GOLD, G); });
      [[60, 196], [36, 222], [84, 226], [14, 200], [66, 250], [110, 246], [-20, 232], [-60, 214], [-90, 242]].forEach(([x, y], n) => { const X = x + lerp(-70, 26, k) - 30 * out + Math.sin(now * 5 + n) * 3 * (1 - out), a = 1 - out; if (a > 0.02) { haze(X, y, 40, 0.5 * a, RED); if (n % 2 === 0) { torch(X + 11, y + 4, 0.95, now, a, n); } } light(X, y, 7, RED, a); ring(X, y, 6.4, RED, 0.8 * out, 1.3); });
      const c = (1 - out) * k; for (let n = 0; n < 9; n++) { const t = (now * 0.7 + n / 9) % 1, y = 176 + (n * 23) % 66, x = lerp(116, 196, t); seg(x, y, x + 9, y + (n % 2 ? 2 : -2), RED, c * Math.sin(Math.PI * t), 2); } far(now, 0.4);
    },
    given({ s, now }) {
      const H = 232; scene(H, 0.9, 0.5); const a = ramp(s, 0.6, 3), b = ramp(s, 3.2, 5.8); haze(200, 26, 170, 0.9); rays(200, 30, 24, 46, now, 0.7); glory(200, 30, 14, now); // 同一处光里递下来两样：一盏灯，一条锁链
      const ax = lerp(200, 118, a), ay = lerp(48, 170, a), bx = lerp(200, 288, b), by = lerp(48, 158, b); for (const [x, y, k] of [[118, 176, a], [288, 160, b]]) if (k > 0) { for (let m = 0; m < 14; m++) { const t = m / 14; if (t > k) break; ell(lerp(200, x, t), lerp(52, y, t), 1.8, 1.8); fill('rgba(255,226,158,0.7)'); } }
      for (const [x, h] of [[118, 46], [288, 46]]) { box(x - 40, H - h, 80, h, '#26335a', PALE, 1, 1.3); box(x - 46, H - h - 6, 92, 7, '#2d3c6a', PALE, 1, 1.2); }
      if (a > 0) { haze(ax, ay, 66, 0.7 * a); lamp(ax + 4, ay + 10, 1.5, now, a); } if (b > 0) { haze(bx, by + 10, 70, 0.7 * b); fade(b, () => { chain(bx - 6, by + 14, bx + 47, by + 40, -14, { c: '255,214,140', w: 1.2 }); for (const [dx, dy] of [[-17, 9], [51, 50]]) ring(bx + dx, by + dy, 10, '255,214,140', 1, 3.4); }); }
      [[58, 240], [88, 246], [126, 242], [158, 248], [246, 246], [276, 240], [310, 247], [342, 240]].forEach(([x, y], n) => { const k = n < 4 ? ramp(s, 2.6, 3.8) : ramp(s, 5.2, 6.6); light(x, y + 6 - 4 * k, 6.4, LAMP, 1 - k); light(x, y + 6 - 4 * k, 7, '255,232,176', k); }); far(now);
    },
    same({ s, now }) {
      const H = 230; scene(H, 0.6, 0.4); box(14, 108, 112, H - 106, '#151e39', PALE, 1, 1.8); box(6, 99, 128, 10, '#2a3966', PALE, 1, 1.3); g.beginPath(); for (let r = 1; r < 5; r++) { g.moveTo(14, 108 + r * 24); g.lineTo(126, 108 + r * 24); } ink(PALE, 0.18, 0.9); room(310, H, 150, 104, { now, lit: 0.8 });
      // 红的人同时围着两边；拴着他的那条锁链，另一头也在他们那里；两边的光都没有灭
      const k = ramp(s, 0.4, 4), w = ramp(s, 0, 2.6); [[-22, 214, -1], [-46, 236, -1], [-8, 246, -1], [-70, 216, -1], [150, 222, -1], [176, 240, 1], [204, 224, 1], [404, 216, 1], [424, 240, 1], [396, 252, 1], [452, 218, 1], [160, 256, 1]].forEach(([x, y, e], n) => { const X = x + (x < 20 ? -1 : x > 390 ? 1 : 0) * 40 * (1 - w), Y = y + (x > 100 && x < 300 ? 40 * (1 - w) : 0); haze(X, Y, 34, 0.55, RED); if (n % 2 === 0) { torch(X + 10, Y + 3, 0.95, now, 1, n); } light(X, Y, 6.6, RED, 1); });
      chain(78, 214, 78 + 164 * k, lerp(214, 216, k), 16 * k, { c: '255,214,140', w: 1.15 }); me(70, 204, 11, now); [[258, 216], [284, 204], [310, 218], [338, 204], [364, 216]].forEach(([x, y], n) => { const q = ramp(s, 3.6 + n * 0.25, 5 + n * 0.25); haze(x, y, 34, 0.7 * q); light(x, y, 6.6, LAMP, 1 - q); light(x, y, 7, '255,224,160', q); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
