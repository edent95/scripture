// 《提摩太前书》第 1 章的画面：写给提摩太的信、留在以弗所、律法是给谁设的、头一个罪人、触礁的船。
// 谁是哪种光（提摩太前书、后书、提多书一致，照腓立比书）：保罗 橙，提摩太 淡绿，提多 天蓝 TITUS，众人 蓝白，耶稣与上帝给的 金光（不画样子），敌对的、教别样东西的 红。
//
// ── pastor(K)：这三卷共用的零件（在腓立比书 letterProps 上面加），后面的章从这里 import ──
//   屋里  hall(H, { warm }) 整面抹灰的墙加木梁、地板；shelf(x, y, w) 木架；bench(x, y, w) 长凳；chest(x, y, w, h, { open, glow }) 木箱；cloths(x, y, w, n) 叠好的布
//   城里  ephesus(x, y, z, { lit }) 以弗所：山坡上半圆的剧场、柱廊、瓦顶屋、码头
//   东西  tablets(x, y, h, { lit }) 两块石板；spear、shield、sword（放在地上或靠着墙）；staff(x, y, h) 直木杖；smoke(x, y, r, now, a, c) 散开的软烟
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { carve, cursive, rollEnd } from './1corinthians-1.js';
import { eden } from './legacy/genesis-2.js';
import { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, TIM, letterProps, scatter } from './philippians-1.js';

export { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, TIM, scatter };
export const TITUS = '126,190,250', WARM = '255,232,184', LILAC = '188,164,238', WOODY = '#4a3428', DIM = '120,132,166', PINK = '244,178,200';
const RND = (() => { const q = seeded(83); return Array.from({ length: 211 }, () => q()); })();
export const rnd = (n) => RND[((Math.round(n) % 211) + 211) % 211];

export const pastor = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, ink, light, path, ring, seg, haze, fade, poly, box, column, tileHouse, stoa } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); K.paul(x, y, r, now, a); };
  const tim = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.35 * a, TIM); light(x, y, r * (1 + 0.05 * Math.sin(now * 2.1)), TIM, a); };
  const titus = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.35 * a, TITUS); light(x, y, r * (1 + 0.05 * Math.sin(now * 2.1)), TITUS, a); };
  /** 一屋子的墙：抹灰、几处露出泥砖、上面两根木梁、下面一道暗红的墙裙 */
  const hall = (H, { warm = 1 } = {}) => {
    g.fillStyle = '#1d1a2e'; g.fillRect(L, -400, R - L, H + 400); g.fillStyle = `rgba(150,84,60,${0.13 * warm})`; g.fillRect(L, -400, R - L, H + 400);
    g.beginPath(); for (let n = 0; n < 26; n++) { const x = L + rnd(n * 3) * (R - L), y = 28 + rnd(n * 5 + 1) * (H - 92); for (let r = 0; r < 2; r++) { g.moveTo(x + r * 7, y + r * 7); g.lineTo(x + 22 + r * 7, y + r * 7); g.moveTo(x + 11 + r * 5, y + r * 7); g.lineTo(x + 11 + r * 5, y + 7 + r * 7); } } ink(CLAY, 0.16, 0.9);
    g.fillStyle = 'rgba(112,44,38,0.5)'; g.fillRect(L, H - 34, R - L, 34); seg(L, H - 34, R, H - 34, CLAY, 0.55, 1.2); seg(L, H - 30, R, H - 30, CLAY, 0.25, 0.7);
    for (const y of [-64, 6]) { g.fillStyle = '#3a2a24'; g.fillRect(L, y, R - L, 11); seg(L, y, R, y, CLAY, 0.6, 1); seg(L, y + 11, R, y + 11, CLAY, 0.6, 1); g.beginPath(); for (let n = 0; n < 24; n++) { const x = L + n * 53 + rnd(n) * 20; g.moveTo(x, y + 4); g.lineTo(x + 24, y + 5); } ink(CLAY, 0.25, 0.7); }
    g.fillStyle = '#151122'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, CLAY, 0.7, 1.3); g.beginPath(); for (let n = 1; n < 5; n++) { g.moveTo(L, H + n * n * 3.6); g.lineTo(R, H + n * n * 3.6); } ink(CLAY, 0.16, 0.8);
  };
  const shelf = (x, y, w) => { box(x - w / 2, y, w, 5, '#5a4030', CLAY, 1, 1.1); for (const e of [-0.38, 0.38]) { path([[x + e * w, y + 5], [x + e * w, y + 15], [x + e * w * 0.76, y + 5]]); ink(CLAY, 0.9, 1.1); } };
  const bench = (x, y, w, h = 14) => { for (const e of [-0.4, 0.4]) box(x + e * w - 3, y - h + 4, 6, h - 4, '#3a2a24', CLAY, 0.9, 1); box(x - w / 2, y - h, w, 5, '#5a4030', CLAY, 1, 1.2); };
  /** 木箱：底边中点 (x, y)，open 盖子掀开多少，glow 里面的光 */
  const chest = (x, y, w, h, { open = 0, glow = 0 } = {}) => {
    if (glow > 0.01) haze(x, y - h, w * 1.3, 0.8 * glow * Math.max(0.2, open));
    const d = h * 0.62 * open; poly([[x - w / 2, y - h], [x - w / 2 + 5 * open, y - h - 6 - d], [x + w / 2 - 5 * open, y - h - 6 - d], [x + w / 2, y - h]], open > 0.3 ? '#33231c' : '#5a4030', CLAY, 1, 1.3);
    if (open > 0.05 && glow > 0.01) { ell(x, y - h, w * 0.44, 4 + 3 * open); fill(`rgba(255,226,158,${glow * open})`); }
    box(x - w / 2, y - h, w, h, '#4a3428', CLAY, 1, 1.4); for (const v of [0.36, 0.68]) seg(x - w / 2 + 2, y - h * v, x + w / 2 - 2, y - h * v, CLAY, 0.7, 1); g.beginPath(); for (let n = 0; n < 9; n++) { const u = x - w * 0.42 + rnd(n * 3) * w * 0.7, v = y - h * (0.1 + 0.27 * (n % 3) + 0.14 * rnd(n)); g.moveTo(u, v); g.lineTo(u + w * 0.12, v - 0.6); } ink(CLAY, 0.35, 0.8); for (const e of [-0.42, 0.42]) box(x + e * w - 3, y - h, 6, h, '#5c4232', CLAY, 0.8, 1); for (const o of [0, 2.6]) { g.beginPath(); g.ellipse(x, y - h * 0.62, w * 0.09 + o, h * 0.16 + o, 0, 0, Math.PI); ink('170,120,80', 1, 1.2); } for (const e of [-1, 1]) box(x + e * (w / 2 - 5) - 4, y, 8, 5, '#4a3428', CLAY, 1, 1);
  };
  /** 叠好的布，底在 (x, y) */
  const cloths = (x, y, w, n = 3, C = ['#7d6656', '#56628a', '#8a5648', '#66755c']) => { const h = Math.min(8, w * 0.17); for (let k = 0; k < n; k++) { const q = w * (0.96 + 0.05 * ((k * 7) % 3) - k * 0.03), X = x + ((k * 5) % 3) - 1, Y = y - k * h, e = k % 2 ? 1 : -1, P = (s0, u) => X + e * s0 * q / 2 + e * u; g.beginPath(); g.moveTo(P(-1, 0), Y - 0.5); g.quadraticCurveTo(X, Y + 1.4, P(0.92, 0), Y); g.bezierCurveTo(P(1.1, 0), Y - h * 0.1, P(1.1, 0), Y - h * 1.02, P(0.92, 0), Y - h * 1.04); g.quadraticCurveTo(X, Y - h * 1.3 + 1.6, P(-0.98, 0), Y - h * 0.92); g.closePath(); fill(C[k % C.length]); ink(FAIR, 0.8, 1); g.beginPath(); g.moveTo(P(-0.96, 0), Y - h * 0.46); g.quadraticCurveTo(X, Y - h * 0.4, P(0.8, 0), Y - h * 0.52); ink(FAIR, 0.4, 0.7); g.beginPath(); for (let m = 0; m < 3; m++) { g.moveTo(P(-1, 0), Y - h * (0.2 + m * 0.3)); g.lineTo(P(-1, -3.4), Y - h * (0.12 + m * 0.3)); } ink(FAIR, 0.8, 0.8); seg(P(-0.62, 0), Y, P(-0.62, 0), Y - h * 0.95, GOLD, 0.6, 1.4); } };
  /** 两块刻了字的石板，直角、不圆顶。lit 字有多亮 */
  const tablets = (x, y, h, { lit = 0, a = 1 } = {}) => fade(a, () => {
    const w = h * 0.6, c = lit > 0.4 ? GOLD : PALE; if (lit > 0.02) haze(x, y - h * 0.55, h * 1.5, 0.6 * lit);
    for (const e of [-1, 1]) { const X = x + e * w * 0.62, P = e < 0 ? [[-0.5, 0], [-0.49, -0.5], [-0.46, -0.96], [-0.2, -1], [0.18, -0.97], [0.47, -0.99], [0.49, -0.4], [0.5, 0]] : [[-0.5, 0], [-0.48, -0.46], [-0.49, -0.9], [-0.12, -0.93], [0.24, -0.9], [0.46, -0.93], [0.48, -0.5], [0.5, 0]]; poly(P.map(([u, v]) => [X + u * w, y + v * h]), '#3a4468', c, 0.95, 1.6);
      g.beginPath(); for (let n = 0; n < 9; n++) { const u = X + (rnd(n * 9 + e) - 0.5) * w * 0.9, v = y - h * (0.06 + 0.8 * rnd(n * 4 + e * 3)); g.moveTo(u, v); g.lineTo(u + 4, v + 2.5); } ink(PALE, 0.4, 0.9);
      g.beginPath(); carve(g, X, y - h * 0.47, w * 0.8, 7, h * 0.115, { z: h / 74, m: 20 + e * 9 }); ink(lit > 0.4 ? WARM : PALE, 0.35 + 0.65 * lit, 1.2); }
  });
  const spear = (x, y, len, rot = 0) => at(x, y, rot, () => { seg(0, 0, 0, -len, CLAY, 1, 2.4); poly([[0, -len - 15], [4.6, -len - 3], [0, -len + 3], [-4.6, -len - 3]], '#3c4870', LAMP, 1, 1.2); });
  const shield = (x, y, z = 1, rot = 0) => at(x, y, rot, () => { g.scale(z, z); ell(0, 0, 17, 29); fill('#5c2a2c'); ink(BRONZE, 1, 2); ell(0, 0, 12.5, 23); ink(BRONZE, 0.55, 1); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, e * 6); g.quadraticCurveTo(e * 7, e * 13, 0, e * 21); ink(BRONZE, 0.6, 1); } ell(0, 0, 4.4, 5.4); fill('#b07a3e'); ink(FAIR, 0.9, 1); });
  /** 短剑：柄在 (x, y)，剑尖朝 rot（0 = 朝右） */
  const sword = (x, y, len, rot = 0) => at(x, y, rot, () => { poly([[0, -3.4], [len * 0.82, -3.4], [len, 0], [len * 0.82, 3.4], [0, 3.4]], '#46527c', LAMP, 1, 1.2); seg(3, 0, len * 0.85, 0, LAMP, 0.5, 0.8); ell(-1, 0, 2.6, 5.6); fill('#7a5230'); ink(BRONZE, 1, 1.1); box(-16, -2.6, 13, 5.2, '#5a4030', BRONZE, 1, 1); ell(-18, 0, 3.6, 3.6); fill('#7a5230'); ink(BRONZE, 1, 1.1); });
  const staff = (x, y, h, rot = 0.06) => at(x, y, rot, () => { seg(0, 0, 0, -h, CLAY, 1, 2.8); for (const k of [0.3, 0.62]) seg(-1.6, -h * k, 1.6, -h * k - 2, '74,52,40', 1, 1); });
  /** 散开的软烟：没有边，也没有形状 */
  const smoke = (x, y, r, now, a = 1, c = '60,34,48') => { for (let n = 0; n < 9; n++) { const t = (now * 0.05 + rnd(n * 7)) % 1; haze(x + (rnd(n * 3) - 0.5) * r * 2.4 + Math.sin(now * 0.4 + n) * 6, y + (rnd(n * 5 + 2) - 0.5) * r - t * r * 0.5, r * (0.5 + 0.5 * rnd(n * 11)), 0.75 * a * Math.sin(Math.PI * t), c); } };
  /** 以弗所：山坡上半圆的大剧场、通到码头的柱廊街、瓦顶屋；(x, y) 是码头正中 */
  const ephesus = (x, y, z = 1, { lit = 1 } = {}) => at(x, y, 0, () => {
    g.scale(z, z); poly([[-196, 0], [-150, -46], [-104, -84], [-58, -104], [-6, -124], [52, -112], [96, -74], [146, -48], [196, 0]], '#16213f', PALE, 0.65, 1.1);
    for (let n = 7; n >= 0; n--) { const r = 17 + n * 6.4; g.beginPath(); g.ellipse(0, -48, r * 1.12, r * 0.58, 0, Math.PI, TAU); g.closePath(); fill(n % 2 ? '#222f58' : '#1b274a'); ink(LAMP, 0.7, 1); } for (let n = 1; n < 8; n++) { const t = Math.PI + (n / 8) * Math.PI; seg(Math.cos(t) * 20, -48 + Math.sin(t) * 10.4, Math.cos(t) * 69, -48 + Math.sin(t) * 36, LAMP, 0.4, 0.8); } ell(0, -48, 14, 4.4); fill('#0c1326'); ink(LAMP, 0.8, 1); box(-26, -46, 52, 8, '#25345e', LAMP, 0.9, 1);
    for (const [a, b, w, h] of [[-128, -34, 32, 19], [-94, -46, 32, 20], [94, -42, 32, 20], [128, -30, 32, 18], [-152, -16, 34, 20], [-114, -17, 34, 21], [152, -14, 32, 18], [114, -17, 34, 21]]) tileHouse(a, b, w, h, lit);
    stoa(-52, -14, 72, 30, 6); stoa(52, -14, 72, 30, 6); box(-186, -14, 372, 15, '#1b274a', LAMP, 0.9, 1.3); g.beginPath(); for (let n = 0; n < 24; n++) { const X = -180 + n * 15.5; g.moveTo(X, -14 + (n % 2) * 7); g.lineTo(X, -7 + (n % 2) * 7); } g.moveTo(-186, -7); g.lineTo(186, -7); ink(LAMP, 0.26, 0.8);
  });
  const E = eden(K0), tree = (x, y, h, now) => E.tree('know', x, y, h, now, { fruit: 0, glow: 0 });
  const pink = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.3 * a, PINK); light(x, y, r, PINK, a); };
  /** 换颜色的一点光：k 从 0 到 1，c0 变成 c1 */
  const turn = (x, y, r, k, c0 = LAMP, c1 = WARM) => { light(x, y, r, c0, 1 - k); light(x, y, r * 1.06, c1, k); };
  const arcF = (x0, y0, x1, y1, h) => (t) => [lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * h];
  const trail = (f, k, a = 0.5, c = GOLD) => { const P = []; for (let m = 0; m <= 30 * k; m++) P.push(f(m / 30)); if (P.length > 1) { path(P); ink(c, 0.28 * a, 8); path(P); ink(c, a, 1.6); } };
  /** 往一边说话的短声弧：rot 0 朝右 */
  const speak = (x, y, now, a = 1, c = WARM, rot = 0, far = 60) => { for (let n = 0; n < 5; n++) { const t = (now * 0.22 + n / 5) % 1, o = [0.3, -0.34, 0.05, 0.42, -0.2][n]; g.beginPath(); g.arc(x, y, 12 + t * far, rot + o - 0.2, rot + o + 0.2); ink(c, 0.9 * a * (1 - t) * Math.min(1, t * 5), 1.7); } };
  /** 罗马的圆饼：扁圆，压成几瓣 */
  const loaf = (x, y, z = 1, a = 1) => at(x, y, 0, () => { g.scale(z, z); fade(a, () => { ell(0, -3.6, 9.4, 4.4); fill('#7a5230'); ink(CLAY, 0.95, 1.1); ell(0, -5, 8.4, 3.2); fill('#8d6238'); ink(CLAY, 0.8, 0.8); for (let n = 0; n < 3; n++) { const t = 0.3 + n * 1.05; seg(-Math.cos(t) * 8, -5 - Math.sin(t) * 3, Math.cos(t) * 8, -5 + Math.sin(t) * 3, CLAY, 0.75, 0.8); } }); });
  /** 陶杯：没有脚的矮杯子，底在 (x, y) */
  const cup = (x, y, h, wine = '150,40,62') => { poly([[x - h * 0.42, y - h], [x - h * 0.3, y - 1], [x - h * 0.2, y], [x + h * 0.2, y], [x + h * 0.3, y - 1], [x + h * 0.42, y - h]], '#6b4634', CLAY, 1, 1.3); seg(x - h * 0.37, y - h * 0.62, x + h * 0.37, y - h * 0.62, CLAY, 0.5, 0.8); ell(x, y - h, h * 0.42, h * 0.13); fill(`rgb(${wine})`); ink(CLAY, 1, 1.2); };
  /** 摊开的蒲草纸卷：中间微微下垂，右边留着还没展开的一卷，没有木轴；字是一栏栏细小的手写笔画。参数同 letterProps 的 papyrus */
  const papyrus = (x, y, w, h, { open = 1, write = 1, pen = 0, a = 1, cols = 3 } = {}) => fade(a, () => {
    const W = (w / 2) * Math.max(0.08, open), sag = Math.min(5, h * 0.07), Y = (u, e) => y + (e * h) / 2 + sag * (1 - ((u - x) / W) ** 2), edge = (e) => { const P = []; for (let m = 0; m <= 16; m++) { const u = x - W + (m / 16) * 2 * W; P.push([u, Y(u, e) + (rnd(m * 3 + e) - 0.5) * 1.2]); } return P; };
    path([...edge(-1), ...edge(1).reverse()]); g.closePath(); fill('#5d5042'); ink(FAIR, 0.8, 1.1); g.save(); path([...edge(-1), ...edge(1).reverse()]); g.closePath(); g.clip(); g.beginPath(); for (let n = 1; n < h / 4; n++) { g.moveTo(x - W, y - h / 2 + n * 4); g.quadraticCurveTo(x, y - h / 2 + n * 4 + sag * 2, x + W, y - h / 2 + n * 4); } ink(FAIR, 0.07, 0.6);
    const rows = Math.max(2, Math.floor((h - 16) / 6)), cw = (w - 26) / cols, all = rows * cols, done = cl(write) * all; let px = x - w / 2 + 16, py = y - h / 2 + 11; g.beginPath();
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const q = cl(done - (c * rows + r)); if (q <= 0) continue; const x0 = x - w / 2 + 15 + c * cw, len = (cw - 9) * (0.86 + 0.14 * rnd(c * 9 + r)); cursive(g, x0, Y(x0 + len / 2, -1) + 9 + r * 6, len * q, c * 17 + r * 5, 0.95); px = x0 + len * q; py = Y(px, -1) + 9 + r * 6; }
    ink(WARM, 0.85, 0.8); g.restore();
    rollEnd(K, x + W, y, h, lerp(9, 6, open), '#776653');
    if (pen > 0.01 && open > 0.9) fade(pen, () => { seg(px + 3, py - 6, px + 17, py - 34, CLAY, 1, 2.4); path([[px, py], [px + 1, py - 7], [px + 5, py - 5]]); g.closePath(); fill('#241a18'); ink(FAIR, 1, 0.9); haze(px + 26, py - 30, 26, 0.6, PAUL); light(px + 26, py - 30, 5, PAUL, 1); });
  });
  return { ...K, E, papyrus, cup, loaf, tree, pink, turn, arcF, trail, speak, me, tim, titus, hall, shelf, bench, chest, cloths, tablets, spear, shield, sword, staff, smoke, ephesus };
};
export const step = (now, on = true) => (on ? Math.abs(Math.sin(now * 5)) * 1.8 : 0);

export const BEATS = [
  { at: '这是一封信的开头', set: 'write', dur: 7.5, p: {} },
  { at: '我在信（信靠）里的真孩子', set: 'child', dur: 7, p: {} },
  { at: '怜悯、平安从父上帝', set: 'grace', dur: 7, p: {} },
  { at: '曾劝你留在以弗所', set: 'stay', dur: 8, p: {} },
  { at: '没完没了的家谱', set: 'tales', dur: 7.5, p: {} },
  { at: '这吩咐的目的是爱', set: 'springs', dur: 7.5, p: {} },
  { at: '转去讲空话', set: 'wander', dur: 7.5, p: {} },
  { at: '却不明白自己说的是什么', set: 'podium', dur: 7, p: {} },
  { at: '照着它本来的用处去用', set: 'good', dur: 7, p: {} },
  { at: '律法不是为义人', set: 'whom', dur: 8, p: {} },
  { at: '这福音已经托付给我', set: 'trust', dur: 7, p: {} },
  { at: '我感谢那给我力量的', set: 'strong', dur: 7.5, p: {} },
  { at: '迫害人的、凌辱人的', set: 'hunt', dur: 7.5, p: {} },
  { at: '格外地满溢出来', set: 'flood', dur: 7.5, p: {} },
  { at: '基督耶稣到世上来', set: 'gorge', dur: 8, p: {} },
  { at: '作一个样本', set: 'line', dur: 7.5, p: {} },
  { at: '那万世的君王', set: 'king', dur: 7.5, p: {} },
  { at: '打那美好的仗', set: 'arms', dur: 7.5, p: {} },
  { at: '像船触礁沉了一样', set: 'wreck', dur: 8.5, p: {} },
  { at: '其中有许米乃和亚力山大', set: 'outside', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const PLAIN = scatter(44, L, R, 232, 286, 91, 26);

const sets = (K0) => {
  const K = pastor(K0), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, sea, ship, water, dawn, haze, ground, scene, fade, poly, box, bowl, lamp, table, people, glory, rays, rock, openJar, chain, cell, door, papyrus, letter, inkpot, road, milestone, flow, torch, voyage, tileHouse, arch, sack, coins, me, tim, hall, shelf, chest, cloths, tablets, spear, shield, sword, staff, smoke, ephesus } = K;
  return {
    write({ s, now }) {
      const H = 226; hall(H); haze(200, 120, 190, 0.45, '244,176,96'); shelf(84, 94, 78); lamp(92, 93, 0.95, now); jar(58, 93, 24); staff(358, H, 118, 0.1); sack(330, H + 8, 1.15);
      papyrus(206, 148, 176, 86, { open: ramp(s, 0, 1.2), write: cl((s - 1) / 6.2) * 0.8, pen: ramp(s, 1, 1.4) }); table(206, 204, 190, 26); inkpot(130, 201, 0.95); letter(286, 194, 30, 0.1, 0.8);
    },
    child({ s, now }) {
      const H = 220, k = ramp(s, 2.6, 4); hall(H, { warm: 0.6 + 0.4 * k }); table(200, 186, 250, 38); lamp(132, 183, 1.7, now); lamp(276, 183, 1.05, now, k); me(66, 204, 9, now); tim(342, 208, 6.4, now, 0.5 + 0.5 * k);
      const u = ramp(s, 0.8, 2.7); if (u > 0 && u < 1) { const x = lerp(98, 256, u), y = lerp(158, 172, u) - Math.sin(u * Math.PI) * 46; haze(x, y, 26, 0.9, '250,190,100'); ell(x, y, 2.8, 2.8); fill('rgba(255,236,190,1)'); } haze(258, 166, 80, 0.4 * k, TIM);
    },
    grace({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 4.4); scene(H, 0.9, 0.5); for (const [x, w, h] of [[-120, 86, 58], [-24, 80, 50], [424, 84, 56], [520, 92, 62]]) tileHouse(x, H, w, h, 0.3 + 0.6 * k); tileHouse(92, H, 116, 84, 0.3 + 0.7 * k); jar(158, H, 30); 
      for (const [d, x1, x0] of [[0, 214, 120], [0.6, 236, 236], [1.2, 258, 350]]) { const q = ramp(s, 0.4 + d, 3 + d), f = (t) => [lerp(x0, x1, ease(t)) + Math.sin(t * 5 + d * 4) * 7, lerp(-70, 208, t)], P = []; for (let m = 0; m <= 24 * q; m++) P.push(f(m / 24)); if (P.length > 1) { path(P); ink(GOLD, 0.16, 11); path(P); ink(GOLD, 0.5, 2.2); } flow(f, now, { n: 7, k: q, sp: 0.2, ph: d }); }
      haze(236, 200, 120, 0.7 * k); tim(236, 212, 8, now); papyrus(300, 236, 60, 34, { open: ramp(s, 0, 1.6), cols: 2 });
    },
    stay({ s, now }) {
      sky(1); moon(60, 44, 0.9, 206); hills(202, L, 170, 0.5); water(0, 9, 0.02, 200); ephesus(306, 208, 0.98, { lit: 0.9 }); poly([[484, 208], [484, 194], [560, 192], [660, 196], [R, 193], [R, 238], [740, 230], [660, 224], [590, 214], [530, 211]], '#1b274a', LAMP, 0.8, 1.2); // 码头右边的岸，斜斜地伸进水里
      box(190, 204, 74, 9, '#4a3428', CLAY, 1, 1.2); for (const x of [196, 218, 240, 258]) seg(x, 213, x, 236, CLAY, 0.9, 3); tim(236, 196, 7, now);
      const x = lerp(176, 46, ramp(s, 0.4, 7.4)), z = lerp(0.98, 0.74, ramp(s, 0.4, 7.4)); voyage(x, 228, z, now, 1, -1); me(x + 12, 208, 6, now); water(4, 9, 0.02, 200); 
    },
    tales({ s, now }) {
      const H = 232; hall(H, { warm: 0.4 }); const k = cl((s - 0.3) / 6.6) * 6, rows = [1, 2, 4, 7, 12, 19];
      papyrus(200, 38, 74, 26, { cols: 2 }); const X = (r, n) => 200 + ((n + 0.5) / rows[r] - 0.5) * [0, 130, 220, 330, 470, 640][r] + (rnd(r * 9 + n) - 0.5) * 9, Y = (r) => 56 + r * 24;
      for (let r = 0; r < 6; r++) for (let n = 0; n < rows[r]; n++) { const q = cl(k - r), x = X(r, n), y = Y(r); if (q <= 0) continue; if (r) { const u = Math.min(rows[r - 1] - 1, Math.floor((n / rows[r]) * rows[r - 1])), a = X(r - 1, u), b = Y(r - 1) + 5; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(lerp(a, x, q * 0.2), lerp(b, y - 5, q * 0.7), lerp(a, x, q), lerp(b, y - 5, q)); ink(CLAY, 0.8, 1.1); } fade(q, () => { g.beginPath(); for (let m = 0; m < 4; m++) { const u = x - 8 + m * 4.4; g.moveTo(u, y - 3 + rnd(n + m) * 2); g.quadraticCurveTo(u + 3.4, y - 4, u + 1 + rnd(m * 3 + n) * 2, y + 3); } ink(LAMP, 0.95, 1.2); }); }
      for (const [e, x0] of [[1, 110], [-1, 290]]) for (let n = 0; n < 4; n++) { const x = x0 + e * [0, -20, -36, -58][n], y = 214 + (n % 2) * 14; light(x, y, 5.4, n ? LAMP : RED, 1); } const w = ramp(s, 1.5, 3); for (let n = 0; n < 6; n++) { const t = (now * 0.5 + n / 6) % 1, e = n % 2 ? 1 : -1, x = 200 - e * lerp(74, 8, t); g.beginPath(); g.arc(x - e * 9, 212, 9, e > 0 ? -0.7 : Math.PI - 0.7, e > 0 ? 0.7 : Math.PI + 0.7); ink(RED, 0.9 * w * Math.sin(Math.PI * t), 1.5); }
    },
    springs({ s, now }) {
      const H = 214; scene(H, 0.9, 0.8); const S = [[70, 104], [200, 74], [330, 104]], k = ramp(s, 1.5, 6); poly([[L, 190], [-120, 150], [-10, 92], [60, 62], [120, 66], [190, 34], [262, 48], [330, 60], [420, 100], [540, 152], [R, 186], [R, H], [L, H]], '#16213f', PALE, 0.7, 1.3); for (let n = 0; n < 22; n++) { const x = -40 + n * 23, y = 118 + rnd(n) * 62; seg(x, y, x + 9, y + 15, PALE, 0.22, 0.9); }
      S.forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 0.5, 2.6 + n * 0.5), f = (t) => [lerp(x, 200 + (x - 200) * 0.3, ease(t)) + Math.sin(t * 7 + n) * 5 * (1 - t), lerp(y + 6, 236, t)]; poly([[x - 4, y - 24], [x + 3, y - 14], [x + 9, y + 2], [x + 5, y + 14], [x - 6, y + 13], [x - 9, y + 1], [x - 3, y - 9]], '#060a16', PALE, 0.85, 1.2); path([[x - 30, y - 8], [x - 18, y + 4], [x - 22, y + 18]]); ink(PALE, 0.5, 1); path([[x + 20, y - 12], [x + 24, y + 2], [x + 36, y + 10]]); ink(PALE, 0.5, 1); const P = []; for (let m = 0; m <= 26 * q; m++) P.push(f(m / 26)); if (P.length > 1) { path(P); ink('255,210,120', 0.32, 13); path(P); ink('255,226,158', 0.9, 4.4); } flow(f, now, { n: 6, k: q, sp: 0.3, ph: n * 0.3, r: 1.7, c: '255,250,226' }); });
      haze(200, 240, 170 * k, 0.75 * k); ell(200, 244, 128 * k, 21 * k); fill('rgba(236,186,96,0.9)'); ink(GOLD, 1, 1.5); for (let n = 0; n < 4; n++) { const t = (now * 0.2 + n / 4) % 1; ell(200, 244, 118 * k * t, 18 * k * t); ink(FAIR, 0.6 * (1 - t), 1); }
      [[42, 246], [64, 262], [104, 276], [300, 276], [342, 260], [366, 244]].forEach(([x, y], n) => { light(x, y, 6, LAMP, 1 - k); light(x, y, 6.6, WARM, k); });
    },
    wander({ s, now }) {
      const H = 188; scene(H, 0.7, 0.7); const main = (t) => [lerp(20, 300, t) + Math.sin(t * 3) * 8, lerp(292, 192, t)], off = (t) => [lerp(118, 372, t), 246 + Math.sin(t * 4) * 15 + t * 12];
      road(off, (t) => lerp(9, 7, t)); road(main, (t) => lerp(19, 7, t)); haze(308, 168, 110, 0.7); tileHouse(308, 194, 74, 46, 1); 
      smoke(366, 246, 76, now + 6, 0.9, '96,104,134'); for (let n = 0; n < 5; n++) { const q = cl(s / 6.4 - n * 0.09), [x, y] = off(0.06 + 0.86 * ease(q)); light(x, y - 6 - step(now + n, q > 0 && q < 0.88), 5.6, q > 0.55 ? DIM : LAMP, 1 - 0.35 * ramp(q, 0.5, 0.95)); }
      for (let n = 0; n < 3; n++) { const [x, y] = main(cl(0.3 + n * 0.14 + 0.32 * cl(s / 7.5))); light(x, y - 7 - step(now + n * 2, s < 7.5), 5.4 - n * 0.4, WARM, 1); } flow(main, now, { n: 9, k: 1, sp: 0.1, r: 1.3, a: 0.7 }); smoke(400, 250, 60, now + 2, 0.7, '96,104,134');
    },
    podium({ s, now }) {
      const H = 224; scene(H, 0.8, 0.4); K.stoa(200, H, 330, 150, 7); tablets(284, H - 9, 78, { lit: 0 }); box(104, H - 30, 74, 30, '#25345e', LAMP, 0.95, 1.3); box(96, H - 9, 90, 9, '#1f2c52', LAMP, 0.9, 1.1);
      haze(141, 178, 40, 0.5, LILAC); light(141, 178, 7.5, LILAC, 1); for (let n = 0; n < 7; n++) { const t = (now * 0.13 + n / 7) % 1, q = cl(s * 0.7 - n * 0.3); for (const e of [-1, 1]) { g.beginPath(); g.arc(141, 172, 12 + t * 74, (e < 0 ? Math.PI : 0) - 0.42, (e < 0 ? Math.PI : 0) + 0.42); ink(LILAC, 0.8 * q * (1 - t) * Math.min(1, t * 6), 1.5); } haze(141 + (rnd(n) - 0.5) * 190, 128 - t * 60, 30, 0.5 * q * Math.sin(Math.PI * t), '120,116,150'); } [[44, 252], [78, 262], [116, 254], [152, 268], [196, 256], [232, 266], [270, 254]].forEach(([x, y], n) => light(x, y, 5.6, LAMP, 1 - 0.62 * ramp(s, 1.5 + n * 0.4, 3.5 + n * 0.4)));
    },
    good({ s, now }) {
      const H = 206, k = ramp(s, 1.6, 4.6); scene(H, 0.85, 0.5); const f = (t) => [lerp(200, 184, t) + Math.sin(t * 3) * 10, lerp(208, 306, t)]; road(f, (t) => lerp(20, 44, t)); box(128, H - 14, 144, 18, '#25345e', LAMP, 0.95, 1.3); tablets(196, H - 14, 106, { lit: 0.12 + 0.88 * k }); if (k > 0.3) rays(196, 136, 96, 122, now, (k - 0.3) * 1.2);
      const x = lerp(-10, 98, ramp(s, 0, 2)); light(x, 224 - step(now, s < 2), 6.4, LAMP, 1); lamp(x + 34, 230, 0.8, now); flow(f, now, { n: 9, k: ramp(s, 3, 6), sp: 0.14, r: 2 }); haze(230, 260, 120, 0.4 * k); [[306, 232], [336, 246], [58, 262]].forEach(([a, b], n) => { light(a, b, 5.6, LAMP, 1 - k); light(a, b, 6, WARM, k); });
    },
    whom({ s, now }) {
      const H = 178; sky(0.5); for (const [x, w, h] of [[-300, 90, 70], [-200, 80, 84], [-104, 84, 66], [-14, 80, 78], [70, 72, 62], [334, 74, 66], [414, 82, 80], [510, 88, 68], [610, 84, 82], [720, 100, 70]]) tileHouse(x, H, w, h, 0.05); ground(H, 0.6); tablets(200, H, 92, { lit: 1 }); haze(200, 190, 230, 0.4);
      const Q = (n) => ramp(s, 0.6 + n * 0.75, 2 + n * 0.75), on = (n, x, y, f) => { const q = Q(n); haze(x, y, 38, 0.4 * q, RED); fade(0.12 + 0.88 * q, f); light(x + [-30, 34, -34, 36, 34][n], y + [8, 9, 8, 6, 8][n], 5.4, RED, 0.25 + 0.75 * q); };
      on(0, 64, 216, () => sword(46, 216, 54, 0.18)); on(1, 262, 214, () => { ell(256, 214, 17, 6); ink(CLAY, 1, 3); ell(256, 210, 13, 4.6); ink(CLAY, 1, 3); path([[272, 215], [282, 220], [280, 226]]); ink(CLAY, 1, 2.6); coins(234, 222, 4); });
      on(2, 142, 252, () => { poly([[122, 262], [124, 240], [144, 238], [140, 250], [146, 262]], '#6b4a34', CLAY, 1, 1.3); poly([[152, 262], [147, 250], [151, 240], [168, 243], [170, 262]], '#6b4a34', CLAY, 1, 1.3); for (const [a, b] of [[128, 246], [128, 252], [154, 249], [156, 255]]) seg(a, b, a + 10, b, FAIR, 0.8, 1); });
      on(3, 316, 240, () => { at(314, 246, 1.35, () => jar(0, 0, 34)); path([[330, 250], [346, 254], [358, 252]]); ink('120,40,58', 1, 5); });
      const x = lerp(-20, 420, cl(s / 8)); light(x, 194 - step(now, s < 8), 6.4, WARM, x > 144 && x < 256 ? 0.95 : 1);
    },
    trust({ s, now }) {
      const H = 226, k = ramp(s, 1, 3.6), x = lerp(238, 200, ramp(s, 3, 5.4)); hall(H, { warm: 0.4 + 0.6 * k }); shelf(320, 92, 70); jar(302, 91, 26); jar(334, 91, 20); table(x, 192, 120, 34); chest(x, 189, 82, 44, { open: k, glow: 1 }); fade(k, () => { rays(x, 128, 18, 60, now, 0.8 * k); glory(x, 128, 9, now, k); }); me(lerp(40, 104, ramp(s, 2, 5)), 206 - step(now, s > 2 && s < 5), 9, now); 
    },
    strong({ s, now }) {
      const f = (t) => [lerp(-60, 380, t), 246 - 128 * ease(t) + Math.sin(t * 8) * 5], k = ramp(s, 0.8, 4), u = lerp(0.24, 0.62, ramp(s, 1.4, 7.2)); sky(1); hills(214, L, R, 0.7); poly([[L, 292], [-60, 250], [80, 236], [180, 184], [300, 124], [390, 116], [R, 108], [R, 500], [L, 500]], '#111a33', PALE, 0.6, 1.1); road(f, (t) => lerp(18, 8, t)); milestone(120, 262, 34); tileHouse(366, 116, 54, 34, 0.7 + 0.3 * k); tileHouse(424, 112, 48, 30, 0.8); tileHouse(486, 110, 54, 34, 0.7);
      const [x, y] = f(u); haze(x, y - 20, 130, 0.8 * k); flow((t) => [lerp(x - 40, x, t) + Math.sin(t * 5) * 20, lerp(-60, y - 12, t)], now, { n: 9, k, sp: 0.35 }); staff(x + 16, y + 2, 38, 0.1); me(x, y - 12 - step(now, s > 1.4 && s < 7.2), lerp(4.6, 10, k), now, lerp(0.55, 1, k));
    },
    hunt({ s, now }) {
      const H = 212; sky(0.6); ground(H, 0.6); [[-150, 0], [-50, 0], [44, 1], [128, 1.6], [212, 2.2]].forEach(([x, d], n) => { const o = ramp(s, d, d + 0.8); tileHouse(x, H, 74, 58, n < 2 ? 0.2 : 1 - o); if (n > 1) { const X = x - 12; poly([[X - 9, H], [X - 9, H - 34], [X - 20, H - 30], [X - 20, H + 5]], '#5a3d26', CLAY, o, 1.2); } }); box(292, H - 92, 500, 92, '#1b2747', PALE, 0.9, 1.5); box(286, H - 99, 512, 8, '#24325a', PALE, 0.9, 1.2); box(312, H - 62, 52, 62, '#060913', IRON, 1, 1.4); 
      const J = [0, 1, 2, 3].map((n) => { const q = ramp(s, 1.2 + n * 0.7, 5.6 + n * 0.35); return [lerp([32, 60, 116, 200][n], [354, 338, 324, 318][n] , q) , lerp(238, [200, 186, 204, 176][n], q)]; }); J.forEach(([x, y]) => light(x, y, 5.6, LAMP, 1)); for (let n = 0; n < 3; n++) if (Math.hypot(J[n][0] - J[n + 1][0], J[n][1] - J[n + 1][1]) > 12) chain(J[n][0], J[n][1] + 9, J[n + 1][0], J[n + 1][1] + 9, 6, { w: 0.6 });
      g.save(); g.beginPath(); g.rect(312, H - 62, 52, 62); g.clip(); for (let n = -5; n < 5; n++) for (const e of [-1, 1]) seg(338 + n * 13 - e * 31, H - 62, 338 + n * 13 + e * 31, H, CLAY, 0.8, 2); g.restore(); box(312, H - 62, 52, 62, null, CLAY, 1, 2.6); // 木条钉的格栅门
      const x = lerp(16, 262, ramp(s, 0.3, 6)); torch(x + 20, 248, 0.95, now); haze(x, 244, 60, 0.7, RED); light(x, 244 - step(now, s < 6), 9, '240,112,66', 1); 
    },
    flood({ s, now }) {
      const H = 214, k = ramp(s, 1.2, 5.6); scene(H, 0.9, 0.5); poly([[L, H + 4], [L, 150], [-90, 132], [40, 124], [150, 128], [176, 152], [170, 186], [186, H + 4]], '#1c2850', PALE, 0.85, 1.4); for (let n = 0; n < 9; n++) seg(30 + n * 15, 142 + (n % 3) * 10, 42 + n * 15, 158 + (n % 3) * 12, PALE, 0.3, 0.9);
      { const q = ramp(s, 0.3, 2.4), D = [[178, 104], [214, 112], [222, 160], [226, lerp(130, H + 34, q)]]; for (const [o, c, a, W] of [[0, '236,186,96', 0.55, 17], [2, '255,220,140', 0.85, 10], [-2, '255,244,206', 0.9, 5]]) { g.beginPath(); g.moveTo(D[0][0], D[0][1] + o); g.bezierCurveTo(D[1][0], D[1][1] + o, D[2][0] + o, D[2][1], D[3][0] + o, D[3][1]); ink(c, a, W); } } haze(180, 100, 120, 0.7); at(96, 122, 1.25, () => { for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 13, -92); g.bezierCurveTo(e * 40, -96, e * 42, -66, e * 25, -58); ink('91,67,52', 1, 6.5); ink(CLAY, 1, 1.3); } openJar(0, 0, 96, 1, now, 1); for (const v of [-46, -30]) { g.beginPath(); for (let n = 0; n <= 12; n++) g.lineTo(-21 + n * 3.5, v + (n % 2) * 6); ink(CLAY, 0.9, 1.3); } poly([[-10, 0], [10, 0], [14, 7], [-14, 7]], '#4a3428', CLAY, 1, 1.3); }); const w = lerp(20, 460, k); ell(226, H + 34, w, lerp(6, 30, k)); fill('rgba(238,186,92,0.92)'); ink(GOLD, 1, 1.4); for (let n = 0; n < 5; n++) { const t = (now * 0.12 + n / 5) % 1; ell(226, H + 34, w * t, 28 * k * t); ink(FAIR, 0.55 * (1 - t), 1.1); } haze(200, H + 20, 260 * k, 0.6 * k);
      fade(1 - 0.75 * k, () => at(74, H + 46, 1.35, () => torch(0, 0, 0.8, now, 1 - k))); chain(300, H + 44, 372, H + 40, 6, { a: 1 - 0.8 * k }); light(112, H + 8, 9, '214,80,62', 1 - k); me(112, H + 8, 9.4, now, k);
    },
    gorge({ s, now }) {
      sky(0.8); const y = lerp(-30, 176, ramp(s, 0.2, 4)); poly([[L, 120], [20, 92], [58, 100], [66, 128], [96, 134], [88, 168], [112, 180], [118, 214], [140, 224], [138, 262], [L, 500]], '#1c2850', PALE, 0.8, 1.4); poly([[R, 60], [380, 62], [352, 84], [356, 122], [316, 130], [322, 158], [288, 172], [290, 206], [264, 216], [264, 262], [R, 500]], '#1c2850', PALE, 0.8, 1.4); for (let n = 0; n < 8; n++) { seg(20 + n * 9, 132 + n * 9, 46 + n * 9, 140 + n * 13, PALE, 0.3, 0.9); seg(384 - n * 9, 128 + n * 9, 352 - n * 9, 140 + n * 13, PALE, 0.3, 0.9); } poly([[138, 246], [264, 246], [300, 500], [100, 500]], '#0a1022', PALE, 0.4, 1); smoke(200, 250, 60, now, 0.5);
      const seen = ramp(s, 2, 4.6); haze(200, y, 190, 0.55); rays(200, y, 16, 46, now, 0.9); glory(200, y, 10, now); const up = ramp(s, 4.4, 7.6), P = [[182, 262, 0], [220, 270, 1], [160, 276, 2], [240, 262, 3], [200, 284, 4]]; P.forEach(([a, b, n]) => { const q = ramp(s, 4.4 + n * 0.35, 7.2 + n * 0.2), X = lerp(a, [170, 236, 152, 250, 200][n], q), Y = lerp(b, [186, 196, 214, 222, 232][n], q); if (n) { light(X, Y, 5.8, DIM, 1 - seen * 0.9); light(X, Y, 6, WARM, seen); } else me(X, Y, 8.4, now, 0.45 + 0.55 * seen); }); 
    },
    line({ s, now }) {
      const f = (t) => [lerp(118, 350, t) + Math.sin(t * 3.4) * 62, lerp(268, 150, ease(t) * 0.4 + t * 0.6)], w = (t) => lerp(26, 3, t); scene(148, 1, 0.8); road(f, w); haze(118, 236, 120, 0.7); glory(128, 178, 10, now); rays(128, 178, 15, 38, now, 0.8); me(118, 252, 10, now); 
      for (let n = 1; n < 12; n++) { const t = Math.pow(n / 12, 0.92), [x, y] = f(t), q = ramp(s, 0.8 + n * 0.42, 1.8 + n * 0.42), r = lerp(7.6, 2.2, t); light(x, y - r, r, DIM, 0.8 * (1 - q)); light(x, y - r, r * 1.08, WARM, q); } haze(350, 148, 110, 0.5 * ramp(s, 4, 7)); 
    },
    king({ s, now }) {
      const k = ramp(s, 0.4, 5.5); sky(1); dawn(0.25 * k); const q = g.createLinearGradient(0, -120, 0, 190); q.addColorStop(0, `rgba(255,222,150,${0.85 * k})`); q.addColorStop(0.5, `rgba(240,184,96,${0.32 * k})`); q.addColorStop(1, 'rgba(240,184,96,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 600);
      for (let n = 0; n < 19; n++) { const x = 200 + (n - 9) * 34; seg(200 + (n - 9) * 9, -90, x + (n - 9) * 12, lerp(-60, 150 - Math.abs(n - 9) * 4, k), GOLD, 0.35 * k * (0.7 + 0.3 * Math.sin(now * 0.8 + n * 1.7)), n % 2 ? 1 : 2.2); } hills(206, L, R, 1); hills(222, L - 120, R + 90, 0.9); ground(222, 0.6);
      PLAIN.forEach(([x, y, t], n) => { const u = ramp(s, 1.2 + (y - 232) * 0.05, 3.4 + (y - 232) * 0.05), r = lerp(3.4, 5.6, (y - 232) / 54); light(x, y, r, LAMP, 1 - u); light(x, y, r, WARM, u); });
    },
    arms({ s, now }) {
      const H = 224, k = ramp(s, 2.6, 5); scene(H, 1, 0.7); dawn(0.35 * k); box(212, H - 104, 128, 104, '#1b2747', PALE, 0.9, 1.4); box(206, H - 111, 140, 8, '#24325a', PALE, 0.9, 1.1); for (let r = 1; r < 9; r++) { seg(212, H - r * 11.5, 340, H - r * 11.5, PALE, 0.2, 0.7); for (let n = 0; n < 5; n++) seg(222 + n * 26 + (r % 2) * 12, H - r * 11.5, 222 + n * 26 + (r % 2) * 12, H - r * 11.5 + 11.5, PALE, 0.17, 0.7); }
      haze(278, 170, 110, 0.6 * k); spear(240, H, 116, 0.05); shield(278, H - 32, 1.08); seg(306, H - 78, 326, H - 78, CLAY, 1, 3); sword(316, H - 62, 46, 1.57); for (const x of [420, 470, 540, 610]) torch(x, H + 8, 0.8, now, 0.8, x); people([[436, H + 12, 1], [490, H + 14, 2], [560, H + 12, 3]], now, 1, 5, RED);
      me(42, 236, 9, now); const u = ramp(s, 0.4, 2.6), tx = lerp(118, 178, ramp(s, 3.4, 6)); for (let n = 0; n < 7; n++) { const t = (now * 0.16 + n / 7) % 1; ell(lerp(-30 + n * 26, tx, t), lerp(110 + (n % 3) * 18, 234, t), 1.9, 1.9); fill(`rgba(255,226,158,${0.9 * Math.sin(Math.PI * t)})`); } letter(lerp(70, tx - 6, u), 268 - Math.sin(u * Math.PI) * 14, 44, -0.06, 1.3); tim(tx, 238 - step(now, s > 3.4 && s < 6), lerp(7, 8.6, k), now);
    },
    wreck({ s, now }) {
      sky(0.35); K.clouds(0.9); const st = 0.42, b = 184, hit = ramp(s, 1.6, 3.8), sink = ramp(s, 4, 8), x = lerp(92, 204, hit), y = sea(x, 2, st * (1 - 0.4 * hit), b) + 6 + sink * 44; water(0, 2, st, b);
      poly([[214, 320], [232, 214], [250, 172], [268, 160], [282, 182], [300, 170], [322, 214], [344, 320]], '#2b3658', LAMP, 0.95, 1.6); path([[250, 172], [262, 204], [254, 240]]); ink(PALE, 0.5, 1); path([[282, 182], [290, 214], [306, 240]]); ink(PALE, 0.5, 1); for (let n = 0; n < 6; n++) seg(270 + n * 7, 196 + n * 6, 276 + n * 7, 216 + n * 8, PALE, 0.35, 0.9);
      at(x, y, -0.05 - 0.5 * sink + Math.sin(now * 1.6) * 0.04 * (1 - sink), () => { g.scale(1.12, 1.12); ship({ sail: 0.75 * (1 - hit) + 0.12 }); if (sink > 0.05) { poly([[30, 16], [38, 2], [34, -6], [46, -9], [50, 4], [44, 12]], '#050810', RED, 1, 1.5); } });
      if (hit > 0.9) for (let n = 0; n < 9; n++) { const t = cl((s - 3.7 - n * 0.05) / 1.2); if (t > 0 && t < 1) { ell(246 + (n - 4) * 13 * t, 186 - Math.sin(t * 3.1) * (40 + n * 4), 2.2, 2.2); fill(`rgba(${LAMP},${1 - t})`); } }
      water(3, 9, st, b); K.foam(3, 0.5); const q = ramp(s, 0.3, 1.9), lx = lerp(48, 26, q), ly = lerp(148, 226, q * q); if (q < 0.98) { lamp(lx, ly, 0.8, now, 1); } else { lamp(26 + Math.sin(now) * 2, 224, 0.8, now, Math.max(0, 1 - (s - 1.9) * 1.6)); water(6, 9, st, b); }
      [[96, 236, 0.2, 40], [140, 254, -0.3, 34], [330, 244, 0.35, 38], [366, 228, -0.12, 30]].forEach(([a, c, r, w], n) => fade(ramp(s, 4.6 + n * 0.4, 5.6 + n * 0.4), () => at(a, c + Math.sin(now * 1.4 + n) * 3, r, () => box(-w / 2, -3, w, 6, '#4a3428', CLAY, 1, 1.2))));
    },
    outside({ s, now }) {
      const H = 230; sky(0.5); ground(H, 0.5); { const q = g.createLinearGradient(130, 0, 330, 0); q.addColorStop(0, 'rgba(4,6,14,0)'); q.addColorStop(1, 'rgba(4,6,14,0.6)'); g.fillStyle = q; g.fillRect(130, -400, R, 1000); } haze(56, 190, 180, 0.5, '244,176,96'); K.room(44, H, 158, 128, { now }); people([[-10, 214, 1], [16, 218, 2], [44, 212, 3], [72, 218, 4]], now, 1, 5.6, WARM); door(126, H, 38, 82, { open: 0.75, glow: 0.8 }); haze(134, H + 14, 54, 0.45, '244,176,96');
      smoke(330, 200, 92, now + 5, 1, '88,28,40'); smoke(290, 236, 70, now + 9, 0.8, '30,20,36'); [[0, 292, 232, 0], [0.9, 334, 250, 1]].forEach(([d, x1, y1, n]) => { const q = ramp(s, 0.4 + d, 5.6 + d), x = lerp(140, x1, q), y = lerp(236, y1, q) - step(now + n, q > 0 && q < 1); haze(x, y, 34, 0.4, RED); light(x, y, 6.6, RED, lerp(1, 0.75, q)); }); K.feet(150, 280, 246, ramp(s, 1, 6), 0.4, RED);
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
