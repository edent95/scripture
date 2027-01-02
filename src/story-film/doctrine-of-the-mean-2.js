// 《中庸》第 2 章的画面：君子守着中间那条路，小人恰恰相反。没有情节，只画经文说的，不加人、不加事。
// 沿用第 1 章：天给的「性」= 心里那一小点金；道 = 脚下的金线；君子 = 金光；别的人 = 蓝白光。小人 = 红光；圣王 = 紫光加小冠。
// tools 是后面几章共用的布景：金线的路、谷子、鼎、豆、罐、篱笆、一群人。器物只用先秦有的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, mod, props } from './analects-kit.js';

export { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, mod };
export const RIPE = '236,196,112', WATER = '#27497c', THATCH = '214,184,128';

export function tools(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const P = props(K), { bez, dim, glow, ground, tree } = P;
  /** 民居：矮土台、土墙、厚厚的茅草顶、一扇门、一个小窗。底边中点在 (x, y) */
  const hut = (x, y, k, lit = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    g.beginPath(); g.rect(-29, -4, 58, 4); fill('#1d2848'); ink(PALE, 0.7, 0.9); g.beginPath(); g.rect(-24, -26, 48, 22); fill('#2c3352'); ink(PALE, 0.85, 1.1); for (const [q, w] of [[-19, -14], [-15, -20], [-9, 8], [-11, 17]]) seg(w, q, w + 4, q + 0.6, PALE, 0.3, 0.6);
    for (const [hx, hy, w, h] of [[-6, -20, 10, 16], [12, -17, 5, 5]]) { g.beginPath(); g.rect(hx, hy, w, h); fill(lit > 0.02 ? `rgba(255,214,136,${0.12 + 0.8 * lit})` : '#080d1c'); ink(GOLD, 0.35 + 0.45 * lit, 0.8); }
    path([[-35, -21], [-17, -44], [17, -44], [35, -21]]); g.closePath(); fill('#463d2c'); ink(THATCH, 0.9, 1.1); for (let n = 0; n <= 20; n++) { const q = n / 20; seg(lerp(-16, 16, q), -44, lerp(-34, 34, q), -18.5 - (n % 3), THATCH, 0.4, 0.6); } seg(-19, -44.5, 19, -44.5, THATCH, 1, 2.4);
  }); });
  /** 一个人：蓝白的光，heart 是心里天给的那一点金有多亮 */
  const one = (x, y, r, heart = 0.5, a = 1) => { light(x, y, r, LAMP, a * lerp(0.6, 0.85, heart)); if (heart > 0.02) { light(x, y, r * 0.5, GOLD, a * heart); ring(x, y, r * 1.75, GOLD, a * heart * 0.55, 0.8); } };
  /** 敞开一面的堂：矮土台、粗木柱、柱头的横木、草顶 */
  const home = (x, y, w, h) => { P.home(x, y, w, h); path([[x - w - 20, y - h + 4], [x - w * 0.72, y - h - 35], [x + w * 0.72, y - h - 35], [x + w + 20, y - h + 4]]); g.closePath(); fill('#3d3629'); ink(THATCH, 0.95, 1.4); for (let n = 0; n <= 44; n++) { const q = n / 44; seg(lerp(x - w * 0.72, x + w * 0.72, q), y - h - 34, lerp(x - w - 18, x + w + 18, q), y - h + 6 - (n % 3) * 1.5, THATCH, 0.34, 0.7); } seg(x - w * 0.74, y - h - 36, x + w * 0.74, y - h - 36, THATCH, 1, 3.4); for (const e of [-1, 1]) { g.beginPath(); g.rect(x + e * w - 5, y - h + 14, 10, h - 14); fill('#4a4330'); ink(THATCH, 0.85, 1.1); g.beginPath(); g.rect(x + e * w - 12, y - h + 8, 24, 6); fill('#4a4330'); ink(THATCH, 0.95, 1.1); } };
  /** 小人：红光 */
  const petty = (x, y, r, now, a = 1) => { glow(x, y, r * 6, r * 6, RED, 0.35 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 3)), RED, a); };
  /** 圣王：紫光，上面一顶小冠 */
  const king = (x, y, r, now, a = 1) => { glow(x, y, r * 8, r * 8, KING, 0.4 * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), KING, a); dim(a, () => { path([[x - r * 1.1, y - r * 1.35], [x - r * 1.1, y - r * 2.2], [x + r * 1.1, y - r * 2.2], [x + r * 1.1, y - r * 1.35]]); g.closePath(); fill('#3a2c62'); ink(GOLD, 0.95, 1.1); seg(x - r * 1.7, y - r * 2.3, x + r * 1.7, y - r * 2.3, GOLD, 1, 1.8); }); };
  /** 一条带子一样的金路：pts 是 [x, y, 半宽]；lit 亮不亮，a 浓淡 */
  const way = (pts, lit = 1, a = 1) => { if (pts.length < 2 || a <= 0.01) return; path([...pts.map(([x, y, w]) => [x - w, y]), ...[...pts].reverse().map(([x, y, w]) => [x + w, y])]); g.closePath(); fill(`rgba(${GOLD},${a * lerp(0.13, 0.4, lit)})`); for (const e of [-1, 1]) { path(pts.map(([x, y, w]) => [x + e * w, y])); ink(GOLD, a * lerp(0.4, 0.95, lit), lerp(0.8, 1.5, lit)); } };
  /** 横着走的金线：f(x) 是高低 */
  const line = (f, x0, x1, a = 1, w = 2.6) => { if (x1 <= x0 || a <= 0.01) return; const q = []; for (let x = x0; x < x1; x += 6) q.push([x, f(x)]); q.push([x1, f(x1)]); path(q); ink(GOLD, a * 0.22, w * 3.4); path(q); ink(GOLD, a * 0.95, w); };
  const tuft = (x, y, k, now, a = 0.75, c = LEAF) => { for (const e of [-1, -0.4, 0.3, 1]) { const w = Math.sin(now * 1.2 + x + e) * 1.2 * k; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2 * k, y - 6 * k, x + e * 6 * k + w, y - 11 * k); ink(c, a, 0.9); } };
  /** 一株谷子，穗子垂下来。flat 被踩倒了多少（带方向） */
  const millet = (x, y, k, now, flat = 0, a = 1) => at(x, y, flat * 1.35, () => { g.scale(k, k); for (const [q, h] of [[-3.4, 15], [0, 19], [3.4, 16]]) { const w = Math.sin(now * 1.1 + x + q) * (1 - Math.abs(flat)), d = q < 0 ? -1 : 1; g.beginPath(); g.moveTo(q * 0.4, 0); g.quadraticCurveTo(q * 0.7, -h * 0.6, q + w, -h); g.quadraticCurveTo(q + w + d * 3, -h - 5, q + w + d * 6, -h + 3); ink(LEAF, 0.75 * a, 0.7); g.beginPath(); g.moveTo(q + w + d * 1.4, -h - 1.8); g.quadraticCurveTo(q + w + d * 4, -h - 3.4, q + w + d * 6, -h + 4); ink(RIPE, 0.9 * a, 1.7); } for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(e * 3, -8, e * 7, -9); ink(LEAF, 0.55 * a, 0.7); } });
  const stone = (x, y, r) => { path([[x - r, y], [x - r * 0.75, y - r * 0.8], [x - r * 0.1, y - r * 1.15], [x + r * 0.7, y - r * 0.8], [x + r, y]]); g.closePath(); fill('#2b3a62'); ink(PALE, 0.95, 1.2); seg(x - r * 0.1, y - r * 1.1, x + r * 0.15, y - r * 0.4, PALE, 0.5, 0.8); };
  /** 青铜鼎：三足两耳，底在 (x, y)，高 h */
  const ding = (x, y, h, a = 1) => at(x, y, 0, () => { g.scale(h / 40, h / 40); dim(a, () => { for (const q of [-13, 0, 13]) { path([[q - 2.6, -15], [q - 1.8, 0], [q + 1.8, 0], [q + 2.6, -15]]); g.closePath(); fill('#2d4a4a'); ink(GOLD, 0.9, 1); } for (const e of [-1, 1]) { path([[e * 15 - 3, -31], [e * 15 - 3, -40], [e * 15 + 3, -40], [e * 15 + 3, -31]]); ink(GOLD, 0.95, 2); } g.beginPath(); g.moveTo(-20, -31); g.bezierCurveTo(-20, -10, 20, -10, 20, -31); g.closePath(); fill('#2d4a4a'); ink(GOLD, 0.95, 1.3); g.beginPath(); g.rect(-22, -33, 44, 3.5); fill('#36595a'); ink(GOLD, 0.95, 1); for (let q = -14; q <= 14; q += 7) { path([[q - 2.4, -26], [q + 2.4, -26], [q + 2.4, -22], [q - 1, -22]]); ink(GOLD, 0.6, 0.8); } }); });
  /** 陶豆：高脚的盘子，底在 (x, y)；food 盛了多少 */
  const dou = (x, y, h, food = 0.6, a = 1, c = '#e6d3a0') => at(x, y, 0, () => { g.scale(h / 30, h / 30); dim(a, () => { if (food > 0.02) { ell(0, -25, 13, 9 * food, 0, Math.PI, TAU); fill(c); } g.beginPath(); g.moveTo(-15, -26); g.quadraticCurveTo(-11, -14, -3, -14); g.quadraticCurveTo(-2, -6, -9, 0); g.lineTo(9, 0); g.quadraticCurveTo(2, -6, 3, -14); g.quadraticCurveTo(11, -14, 15, -26); g.closePath(); fill('#4a3a30'); ink(ORA, 0.95, 1.2); seg(-12.5, -21, 12.5, -21, ORA, 0.5, 0.8); }); });
  /** 陶罐：圆肚小口，底在 (x, y)；lid 有没有盖上 */
  const pot = (x, y, h, lid = 0, a = 1) => at(x, y, 0, () => { g.scale(h / 30, h / 30); dim(a, () => { g.beginPath(); g.moveTo(-7, -28); g.lineTo(-6, -24); g.bezierCurveTo(-19, -20, -15, -4, -7, 0); g.lineTo(7, 0); g.bezierCurveTo(15, -4, 19, -20, 6, -24); g.lineTo(7, -28); g.closePath(); fill('#4a3a30'); ink(ORA, 0.95, 1.2); for (const q of [-17, -14]) seg(-13.4, q, 13.4, q, ORA, 0.5, 0.8); if (lid > 0.02) dim(lid, () => { ell(0, -29, 9, 2.6); fill('#5a463a'); ink(ORA, 1, 1.1); ell(0, -32.5, 2, 1.6); fill('#5a463a'); ink(ORA, 1, 1); }); }); });
  /** 竹筐，底在 (x, y) */
  const basket = (x, y, w, a = 1) => { path([[x - w, y - w * 1.1], [x - w * 0.78, y], [x + w * 0.78, y], [x + w, y - w * 1.1]]); g.closePath(); fill(BROWN); ink(GOLD, a, 1.1); for (let n = 1; n < 4; n++) seg(x - w * lerp(0.78, 1, n / 4), y - w * 0.275 * n, x + w * lerp(0.78, 1, n / 4), y - w * 0.275 * n, GOLD, a * 0.45, 0.7); for (let n = -2; n <= 2; n++) seg(x + n * w * 0.3, y, x + n * w * 0.4, y - w * 1.1, GOLD, a * 0.35, 0.7); };
  /** 底子：天、远山、地 */
  const land = (F, clear = 1) => { sky(clear); hills(F, L, R, 0.85); ground(F); };
  /** 两边的村子和树，中间 gap 空出来 */
  const village = (F, now, gap = 150, lit = 0.7) => { for (const [x, k] of [[-20, 0.85], [-118, 0.95], [-232, 0.8], [-350, 1], [416, 0.9], [522, 0.8], [640, 1], [768, 0.85]]) if (Math.abs(x - 200) > gap) hut(x, F + 2, k, lit); for (const [x, k] of [[-66, 0.9], [-176, 1.05], [-290, 0.85], [466, 1], [580, 0.9], [702, 1.05]]) if (Math.abs(x - 200) > gap) tree(x, F + 2, k, now); };
  return { ...P, home, hut, one, petty, king, way, line, tuft, millet, stone, ding, dou, pot, basket, land, village, bez };
}

export const BEATS = [
  { at: '君子做得到中庸', set: 'field', dur: 7, p: {} },
  { at: '恰恰违反中庸', set: 'field', dur: 7, p: { off: 1 } },
  { at: '因为他有君子的德行', set: 'home', dur: 6.5, p: {} },
  { at: '能随时随地做到恰如其分', set: 'seasons', dur: 8, p: {} },
  { at: '小人也有他自以为的', set: 'basin', dur: 7, p: {} },
  { at: '什么都不怕、毫无顾忌', set: 'smash', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.field = { off: 0 };

// ── 从眼前通到远处的一条直路，两边是谷田。u 从远 0 到近 1 ──
const F0 = 116, roadY = (u) => F0 + 186 * u ** 1.3, roadW = (u) => 2.5 + 30 * u ** 1.15;
const OFF = Array.from({ length: 25 }, (_, n) => { const t = n / 24; return [200 + 148 * t + Math.sin(t * 9) * 10 * t, lerp(roadY(0.34), 240, t) + Math.sin(t * 7.5) * 9 * Math.sin(Math.PI * t)]; }); // 小人走的：离开路，往田里踩
const FIELD = (() => { const r = seeded(97), out = []; for (let i = 0; i < 16; i++) { const u = 0.08 + i * 0.062, y = roadY(u), gap = 8 + 15 * u; for (let x = 200 + roadW(u) + 10 + 10 * u; x < R; x += gap) for (const e of [-1, 1]) { const X = 200 + e * (x - 200) + (r() - 0.5) * gap * 0.5, Y = y + (r() - 0.5) * 7 * u; let hit = 9, d = 99; OFF.forEach(([ax, ay], m) => { if (!m) return; const [bx, by] = OFF[m - 1], t = cl(((X - bx) * (ax - bx) + (Y - by) * (ay - by)) / ((ax - bx) ** 2 + (ay - by) ** 2)), q = Math.hypot(X - lerp(bx, ax, t), (Y - lerp(by, ay, t)) * 1.5); if (q < d) { d = q; hit = (m - 1 + t) / (OFF.length - 1); } }); out.push({ x: X, y: Y, k: 0.5 + 0.8 * u, hit: d < 19 ? hit : 9, e: r() > 0.5 ? 1 : -1 }); } } return out.sort((a, b) => a.y - b.y); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { along, basket, desk, dim, glow, ground, home, hut, land, line, mat, millet, one, part, petty, pot, sage, slips, tree, tuft, village, way } = tools(K);
  return {
    /** 不偏不倚，平常而长久：月亮从东走到西，他一直走在路中间。小人往反方向，踩进田里 */
    field({ s, now, p, B }) {
      const off = B.p.off ? ramp(s, 0.6, 5) : 0, walk = B.p.off ? 1 : ramp(s, 0.3, 6), sky0 = B.p.off ? 1 : ramp(s, 0, 6.8);
      sky(1); hills(F0, L, R, 0.9); moon(lerp(70, 318, sky0), 74 - Math.sin(Math.PI * sky0) * 40, 1); ground(F0);
      const pts = []; for (let u = 0; u <= 1.02; u += 0.05) pts.push([200, roadY(u), roadW(u)]); way(pts, 0.75);
      const u = lerp(0.9, 0.42, walk) - 0.17 * p.off, red = along(OFF, off);
      for (let q = 0.94; q > u + 0.05; q -= 0.07) for (const e of [-1, 1]) { ell(200 + e * 3.5 * q, roadY(q + e * 0.012), 2.4 * q, 3.4 * q); fill(`rgba(${GOLD},0.75)`); }
      if (B.p.off) { const T = part(OFF, 1).slice(0, Math.floor(off * (OFF.length - 1)) + 1); path([...T, red]); ink('24,28,46', 0.95, 18); T.forEach(([x, y], n) => { ell(x + 2, y + (n % 2 ? 3 : -3), 2.6, 1.7); fill(`rgba(${RED},0.8)`); }); }
      for (const m of FIELD) { const f = ramp(off, m.hit - 0.02, m.hit + 0.06); millet(m.x, m.y, m.k, now, f * m.e, 1 - 0.35 * f); }
      sage(200, roadY(u) - 5, 4 + 5 * u, now); if (B.p.off) petty(red[0], red[1] - 5, 5.4, now, ramp(s, 0.2, 0.9));
    },
    /** 德行在心里：那一小点金长满了，屋里屋外都亮 */
    home({ s, now }) {
      const F = 226, k = ramp(s, 1, 5.4); land(F); village(F, now, 200, 0.15 + 0.6 * k); for (const [x, q] of [[30, 1], [372, 0.9]]) { glow(x, F - 30, 60, 60, GOLD, 0.3 * k); tree(x, F + 2, q, now); }
      home(200, F, 116, 116); glow(200, F - 40, lerp(20, 210, k), lerp(16, 130, k), GOLD, 0.75 * k); mat(200, F - 7, 42); desk(278, F - 17, 28, 13); slips(258, F - 17, 34, 22, 0.3 * k); pot(118, F - 2, 30); pot(142, F - 2, 22);
      light(200, F - 26, 9, LAMP, 0.85 * (1 - k)); light(200, F - 26, lerp(3, 9.5, k), GOLD, 1); for (let n = 0; n < 3; n++) ring(200, F - 26, lerp(8, 24 + n * 17, k) + Math.sin(now * 1.4 + n), GOLD, k * (0.8 - n * 0.22), 1.2);
    },
    /** 随时随地：春天下种，夏天浇水，秋天收割，冬天生火，走到哪里都做那时候该做的 */
    seasons({ s, now }) {
      const F = 212, X = lerp(8, 352, ramp(s, 0.3, 7)), f = (x) => F + 26 + Math.sin(x * 0.02) * 4; sky(1); hills(F, L, R, 0.6); ground(F);
      for (let m = -1; m <= 1; m++) for (let n = 0; n < 4; n++) {
        const x = m * 400 + n * 100 + 50, on = m ? 0.5 : ramp(X, x - 46, x + 6), C = [PINK, LEAF, ORA, LAMP][n]; glow(x, F - 40, 62, 90, C, 0.1 + 0.22 * on); if (n || m > -1) seg(x - 50, 96, x - 50, F, PALE, 0.13, 0.8);
        // 树
        at(x - 16, F + 2, 0, () => { g.scale(1.3, 1.3); g.translate(16 - x, -F - 2); seg(x - 16, F + 2, x - 16, F - 40, PALE, 0.95, 3); for (const [ax, ay] of [[-32, -62], [-16, -72], [1, -60]]) { seg(x - 16, F - 36, x + ax, F + ay, PALE, 0.9, 1.6); seg(x + (ax - 16) / 2, F + (ay - 36) / 2, x + (ax - 16) / 2 + (ax > -10 ? 8 : -8), F + ay + 4, PALE, 0.7, 1); }
        if (n < 3) for (const [ax, ay, r] of [[-31, -60, 13], [0, -58, 13], [-16, -74, 16]]) { const w = Math.sin(now * 0.8 + x) * 0.8; if (n) { ell(x + ax + w, F + ay, r, r * 0.9); fill(n === 1 ? '#1f4a48' : '#5a3a2a'); ink(C, 0.95, 1.2); g.beginPath(); g.arc(x + ax + w, F + ay, r * 0.6, 0.2, 1.9); ink(C, 0.5, 0.8); } else for (let q = 0; q < 9; q++) { const t = q * 2.4, d = r * Math.sqrt(q / 9); ell(x + ax + w + Math.cos(t) * d, F + ay + Math.sin(t) * d, 2.2, 2.2); fill(`rgba(${PINK},0.95)`); } }
        else for (const [ax, ay] of [[-32, -63], [-16, -73], [1, -61]]) { ell(x + ax, F + ay, 6, 2); fill('#e8eefc'); } });
        // 那时候该做的事
        const Y = F + 2;
        if (n === 0) { for (let q = 0; q < 5; q++) { const h = ramp(on, 0.3 + q * 0.1, 0.6 + q * 0.1); ell(x + 6 + q * 9, Y + 1, 4, 2); fill('#3a2f28'); ell(x + 6 + q * 9, lerp(F - 34, Y - 1, h), 1.7, 1.7); fill(`rgba(${RIPE},${on > 0.05 ? 1 : 0})`); if (on > 0.9) tuft(x + 6 + q * 9, Y, 0.45, now); } }
        if (n === 1) { for (let q = 0; q < 4; q++) millet(x + 10 + q * 10, Y, 0.62 + 0.3 * on, now); if (on > 0.05) { g.beginPath(); g.rect(x + 4, Y + 1, 42 * on, 4); fill('#4c86cc'); seg(x + 4, Y + 1, x + 4 + 42 * on, Y + 1, LAMP, 0.95, 1); } }
        if (n === 2) { for (let q = 0; q < 4; q++) { const h = ramp(on, 0.2 + q * 0.12, 0.6 + q * 0.12); if (h < 0.5) millet(x + 10 + q * 10, Y, 1, now); else { seg(x + 10 + q * 10, Y, x + 10 + q * 10, Y - 5, RIPE, 0.8, 1.2); } } if (on > 0.4) dim(ramp(on, 0.4, 0.8), () => { basket(x + 26, Y, 13); for (let q = -3; q <= 3; q++) { ell(x + 26 + q * 3.4, Y - 16 - (3 - Math.abs(q)) * 1.3, 3, 3); fill(`rgb(${RIPE})`); } }); }
        if (n === 3) { g.beginPath(); g.moveTo(x - 50, F + 1); g.quadraticCurveTo(x, F - 7, x + 50, F + 1); g.closePath(); fill('#dfe7f8'); hut(x + 24, F + 1, 0.72, 0.08 + 0.85 * on); path([[x + 12, F - 30], [x + 36, F - 30]]); ink('240,245,255', 0.95, 3); }
      }
      line(f, L, X, 0.95); line(f, X, R, 0.3, 1.6); sage(X, f(X) - 8, 7, now);
    },
    /** 自以为的「中庸」：他对着铜盆里的水照，看见的自己是金的；真的路在另一边 */
    basin({ s, now }) {
      const F = 214, k = ramp(s, 1.6, 4.6), y = lerp(66, 100, ramp(s, 0, 2.4)); land(F); village(F, now, 200, 0.5); line((x) => F - 1 + Math.sin(x * 0.02) * 2 - (x - 290) * 0.05, 330, R, 0.75); tree(352, F, 0.8, now); tree(38, F, 0.95, now);
      // 青铜的水盆（鉴）
      for (const e of [-1, 1]) { path([[200 + e * 91, 180], [200 + e * 102, 178], [200 + e * 102, 194], [200 + e * 88, 194]]); ink(GOLD, 0.95, 3); } g.beginPath(); g.moveTo(108, 166); g.bezierCurveTo(112, 214, 140, 232, 164, 234); g.lineTo(236, 234); g.bezierCurveTo(260, 232, 288, 214, 292, 166); g.closePath(); fill('#2d4a4a'); ink(GOLD, 0.95, 1.6); g.save(); g.clip(); for (const q of [196, 212]) { g.beginPath(); g.moveTo(100, q - 6); g.quadraticCurveTo(200, q + 18, 300, q - 6); ink(GOLD, 0.6, 1); } for (let n = 0; n < 19; n++) { const x = 110 + n * 10, q = 200 + 9 * (1 - ((x - 200) / 92) ** 2); g.beginPath(); g.arc(x, q, 5, 0, Math.PI); ink(GOLD, 0.55, 0.8); } g.restore();
      ell(200, 166, 93, 25); fill('#36595a'); ink(GOLD, 1, 1.6); ell(200, 167, 84, 20); fill(WATER); ink(LAMP, 0.7, 0.9);
      g.save(); ell(200, 167, 84, 20); g.clip(); for (let n = 0; n < 4; n++) { ell(200, 167, 22 + n * 18 + Math.sin(now + n) * 2, 5 + n * 4.4); ink(LAMP, 0.22, 0.8); } light(200, 168, 7, RED, 0.8 * (1 - k)); glow(200, 168, 78, 26, GOLD, 0.9 * k); light(200, 168, 8, GOLD, k); ell(200, 168, 17, 7); ink(GOLD, k, 1.3); g.restore();
      petty(200, y, 9, now); for (let n = 0; n < 3; n++) { const q = 118 + n * 12; seg(200, q, 200, q + 6, RED, 0.5 * ramp(s, 1.2, 2.4), 1.2); }
    },
    /** 毫无顾忌：篱笆、关着的门、界石，一路撞过去 */
    smash({ s, now }) {
      const F = 214, X = lerp(-40, 372, ramp(s, 0.2, 5)), Y = F - 15; land(F); village(F, now, 190); tree(388, F + 2, 0.8, now);
      /** 一块东西：没撞到时在原位；撞到以后飞出去，落在地上 */
      const bit = (x, y, w, h, hit, n, c = BROWN, ln = GOLD) => { const [a, b, c1] = RND[n], t = cl((X - hit) / 82), fx = x + t * (18 + a * 44), fy = lerp(y, F + 6 + b * 26, t) - Math.sin(Math.PI * t) * (24 + b * 34); at(fx, fy, t * (c1 - 0.5) * 7 + (t > 0.5 ? 0.4 : 0), () => { g.beginPath(); g.rect(-w / 2, -h / 2, w, h); fill(c); ink(ln, 0.95, 1.1); }); };
      for (const [x0, base] of [[70, 0], [-90, 60], [-210, 90]]) { for (let n = 0; n < 6; n++) bit(x0 - 25 + n * 10, F - 17, 4, 36, x0 - 20 + n * 6, base + n); for (const q of [-26, -10]) for (let n = 0; n < 3; n++) bit(x0 - 16 + n * 17, F + q, 17, 3, x0 - 14 + n * 10, base + 8 + n + q + 26); }
      // 关着的门：两根柱子、横梁、两扇门板、门闩
      for (const [a, b] of [[112, 154], [218, 256]]) { g.beginPath(); g.rect(a, F - 50, b - a, 50); fill('#222d4a'); ink(PALE, 0.85, 1.2); for (let y = F - 41; y < F; y += 9) seg(a + 1, y, b - 1, y, PALE, 0.18, 0.6); path([[a - 4, F - 50], [a + 2, F - 57], [b - 2, F - 57], [b + 4, F - 50]]); g.closePath(); fill('#1b2747'); ink(PALE, 0.9, 1.1); }
      for (const e of [-1, 1]) { g.beginPath(); g.rect(186 + e * 30 - 4, F - 78, 8, 78); fill('#26345a'); ink(PALE, 0.9, 1.2); } g.beginPath(); g.rect(144, F - 86, 84, 9); fill('#26345a'); ink(PALE, 0.95, 1.3); for (let n = 0; n < 4; n++) bit(166 + n * 13, F - 39, 12, 74, 178, 30 + n, '#33436c', PALE); bit(186, F - 40, 40, 5, 176, 36);
      // 界石
      { const t = cl((X - 282) / 60); at(294 + t * 14, F + 1 + t * 16, t * 1.25, () => { path([[-13, 0], [-15, -30], [-8, -52], [5, -56], [13, -38], [14, 0]]); g.closePath(); fill('#2b3a62'); ink(PALE, 0.95, 1.4); seg(-6, -46, -2, -22, PALE, 0.4, 0.8); seg(6, -40, 4, -14, PALE, 0.3, 0.8); }); }
      for (let n = 0; n < 5; n++) seg(X - 14 - n * 17, Y + Math.sin(n * 2.1) * 6, X - 28 - n * 17, Y + Math.sin(n * 2.1) * 6, RED, 0.8 - n * 0.14, 1.8); petty(X, Y, 8.5, now); if (s < 5) for (const h of [70, 178, 282]) { const q = cl((X - h) / 40); if (q > 0 && q < 1) for (let n = 0; n < 7; n++) { const t = -1.4 + n * 0.45; seg(h + Math.cos(t) * (10 + q * 20), Y + Math.sin(t) * (10 + q * 20), h + Math.cos(t) * (18 + q * 30), Y + Math.sin(t) * (18 + q * 30), RED, 1 - q, 1.6); } }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
