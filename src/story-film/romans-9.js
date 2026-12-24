// 《罗马书》第 9 章的画面：保罗为同胞伤痛；以撒、雅各、法老；陶匠和泥；绊脚的石头。
// 谁是哪种光（照腓立比书、哥林多前书）：保罗 橙，众人 蓝白，上帝与基督 金光（不画样子）；替他写字的德丢 稍大的蓝白。
// 旧约的人照创世记、出埃及记：亚伯拉罕 金，撒拉与利百加 淡粉，以实玛利 橙，以撒 蓝白，以扫 红，雅各 金，摩西 金加杖，法老 大的红加金额带。
//
// ── romanProps(K)：第 9 到 16 章共用的零件 ──
//   turned(x, y, h, 轮廓, …) 拉坯做的陶器，轮廓在 POTS；wheel(x, y, z, now) 陶轮；desk(now, s, …) 口述写信的屋子；
//   tent(x, y, w, h, lit) 山羊毛的长帐篷；round(x, y, z) 罗马人的圆饼（一瓣一瓣）；crowd / walk 一群光、走路的起伏；band(x, y, r) 金额带；slab 刻字的石版
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BRONZE, CLAY, FAIR, LEAF, PAUL, RED, TILE, letterProps, scatter } from './philippians-1.js';

export { BRONZE, CLAY, FAIR, LEAF, PAUL, RED, TILE, scatter };
export const WARM = '255,232,184', PINK = '244,178,200', INK = '#0a1020';
/** 陶器的轮廓：从底到口，每一层的半径（占高的几分之几） */
export const POTS = {
  lump: [0.5, 0.62, 0.68, 0.7, 0.68, 0.6, 0.46, 0.26, 0.06],
  jar: [0.16, 0.3, 0.4, 0.45, 0.44, 0.36, 0.2, 0.15, 0.2],
  fine: [0.2, 0.12, 0.26, 0.38, 0.42, 0.36, 0.17, 0.14, 0.24],
  plain: [0.5, 0.62, 0.7, 0.75, 0.78, 0.8, 0.8, 0.82, 0.88],
  jug: [0.24, 0.36, 0.42, 0.42, 0.34, 0.2, 0.14, 0.14, 0.18],
  cook: [0.3, 0.5, 0.6, 0.62, 0.58, 0.48, 0.42, 0.42, 0.48],
};
export const mix = (a, b, k) => a.map((v, n) => lerp(v, b[n], k));

export const romanProps = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, ink, light, path, seg, haze, fade, poly, box, paul, house, tileHouse, papyrus, inkpot, table, lamp, jar } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const walk = (now, on = true, w = 1.8) => Math.abs(Math.sin(now * 5)) * w * (on ? 1 : 0);
  /** 一只转出来的陶器，底在 (x, y) */
  const turned = (x, y, h, P, { f = '#6a4a34', c = CLAY, bands = [], full = 0, glow = 0, a = 1, ears = 0, crack = 0, rot = 0, lid = 0 } = {}) => fade(a, () => at(x, y, rot, () => {
    if (glow > 0.01) haze(0, -h * 0.5, h * 1.5, glow); const p = (n, e) => [e * P[n] * h, (-n / 8) * h];
    for (const e of ears ? [-1, 1] : []) { g.beginPath(); g.moveTo(...p(7, e)); g.bezierCurveTo(e * h * 0.42, -h * 0.98, e * h * 0.52, -h * 0.68, ...p(5, e)); ink(c, 1, 2.6); }
    const shape = () => { g.beginPath(); g.moveTo(...p(0, -1)); for (const e of [-1, 1]) { const seq = e < 0 ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1, 0]; if (e > 0) g.lineTo(...p(8, 1)); for (let m = 1; m < 8; m++) { const [x1, y1] = p(seq[m], e), [x2, y2] = p(seq[m + 1], e); g.quadraticCurveTo(x1, y1, m < 7 ? (x1 + x2) / 2 : x2, m < 7 ? (y1 + y2) / 2 : y2); } } g.closePath(); };
    shape(); fill(f); g.save(); g.clip(); if (full > 0.01) { g.fillStyle = `rgba(255,214,130,${0.5 * full})`; g.fillRect(-h, -h * full, h * 2, h * full); }
    for (let n = 1; n < 12; n++) { ell(0, (-n / 12) * h, h, h * 0.05, 0, 0.1, Math.PI - 0.1); ink(c, 0.16, 0.7); } for (const [t, w] of bands) { ell(0, -t * h, h, h * 0.05, 0, 0.05, Math.PI - 0.05); ink(FAIR, 0.95, w); }
    g.fillStyle = 'rgba(8,10,22,0.28)'; g.beginPath(); g.ellipse(h * 0.42, -h * 0.4, h * 0.3, h * 0.7, 0, 0, TAU); g.fill();
    g.restore(); shape(); ink(c, 1, 1.5); if (!lid) { ell(0, -h, P[8] * h, P[8] * h * 0.24); fill(full > 0.85 ? 'rgba(255,232,170,1)' : '#1a1218'); ink(c, 1, 1.2); }
    if (crack > 0.01) { for (const pts of [[[-0.05, -0.9], [0.06, -0.72], [-0.04, -0.55], [0.1, -0.36], [0.02, -0.14]], [[0.06, -0.72], [0.22, -0.62]], [[-0.04, -0.55], [-0.24, -0.42], [-0.2, -0.26]]]) { path(pts.map(([u, v]) => [u * h, v * h])); ink('24,10,12', crack, 2.6); path(pts.map(([u, v]) => [u * h, v * h])); ink(RED, crack, 1); } }
  }));
  /** 陶轮：上面的转盘在 (x, y)，下面一块沉的石盘用来蹬 */
  const wheel = (x, y, z, now, a = 1) => fade(a, () => { box(x - 8 * z, y, 16 * z, 62 * z, '#3a2c28', CLAY, 0.95, 1.3); for (const [yy, w, h, f] of [[62, 52, 9, '#2b3658'], [2, 42, 6, '#4a3428']]) { ell(x, y + (yy + h) * z, w * z, w * 0.24 * z); fill(f); ink(CLAY, 0.9, 1.2); ell(x, y + yy * z, w * z, w * 0.24 * z); fill(f); ink(CLAY, 1, 1.4); for (let n = 0; n < 3; n++) { const t = now * 2.6 + (n * TAU) / 3; ell(x, y + yy * z, w * 0.8 * z, w * 0.18 * z, 0, t, t + 0.9); ink(CLAY, 0.55, 1); } } });
  /** 山羊毛织的长帐篷：几根柱子撑起来，中间一道门帘 */
  const tent = (x, y, w, h, lit = 0.6, a = 1) => fade(a, () => { if (lit > 0.02) haze(x, y - h * 0.3, w * 0.7, 0.5 * lit, '244,176,96'); g.beginPath(); g.moveTo(x - w * 0.56, y); g.quadraticCurveTo(x - w * 0.465, y - h * 0.38, x - w * 0.35, y - h * 0.75); g.quadraticCurveTo(x - w * 0.17, y - h * 0.77, x, y - h * 0.92); g.quadraticCurveTo(x + w * 0.17, y - h * 0.77, x + w * 0.35, y - h * 0.75); g.quadraticCurveTo(x + w * 0.465, y - h * 0.38, x + w * 0.56, y); g.closePath(); fill('#33283a'); ink(CLAY, 0.95, 1.4); for (const e of [-0.36, -0.13, 0.13, 0.36]) { g.beginPath(); g.moveTo(x + e * w * 0.9, y - h * 0.72); g.quadraticCurveTo(x + e * w, y - h * 0.3, x + e * w * 1.06, y); ink(CLAY, 0.35, 0.9); } poly([[x - w * 0.1, y], [x - w * 0.05, y - h * 0.6], [x + w * 0.05, y - h * 0.6], [x + w * 0.1, y]], lit > 0.02 ? `rgba(250,196,110,${0.2 + 0.7 * lit})` : INK, CLAY, 1, 1.1); for (const e of [-1, 1]) { seg(x + e * w * 0.39, y - h * 0.6, x + e * w * 0.7, y + 2, PALE, 0.6, 0.8); seg(x + e * w * 0.697, y - 2, x + e * w * 0.704, y + 4, CLAY, 1, 1.8); } });
  /** 罗马人的圆饼：中间压过、分成八瓣 */
  const round = (x, y, z = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); ell(0, -4, 12, 6.6); fill('#6a4527'); ink(CLAY, 1, 1.2); ell(0, -6, 11, 5); fill('#8a5e36'); ink(CLAY, 0.9, 0.9); for (let n = 0; n < 4; n++) { const t = (n / 4) * Math.PI + 0.3; seg(Math.cos(t) * 10.4, -6 + Math.sin(t) * 4.7, -Math.cos(t) * 10.4, -6 - Math.sin(t) * 4.7, '52,30,16', 0.9, 1.1); } }));
  const crowd = (P, now, { a = 1, r = 5.6, c = LAMP, on = false } = {}) => P.forEach(([x, y, t = 0]) => light(x, y - (on ? walk(now + t) : 0) + Math.sin(now * 1.1 + t) * 0.7, r, c, a));
  /** 王的金额带：贴在光的上沿 */
  const band = (x, y, r, a = 1) => poly([[x - r * 0.95, y - r * 0.62], [x - r * 0.95, y - r * 1.05], [x, y - r * 1.25], [x + r * 0.95, y - r * 1.05], [x + r * 0.95, y - r * 0.62], [x, y - r * 0.82]], '#8a6426', '255,220,140', a, 1.3);
  /** 刻了字的石版，底边中点 (x, y) */
  const slab = (x, y, w, h, a = 1, c = LAMP) => fade(a, () => { path([[x - w * 0.48, y], [x - w / 2, y - h * 0.94], [x - w * 0.36, y - h], [x + w * 0.1, y - h * 0.97], [x + w * 0.44, y - h], [x + w / 2, y - h * 0.9], [x + w * 0.5, y]]); g.closePath(); fill('#33416b'); ink(c, 1, 1.4); for (let r = 0; r < Math.floor((h - w * 0.3) / 7); r++) for (let m = 0; m < 4; m++) { const u = x - w * 0.36 + m * w * 0.19, v = y - h + w * 0.3 + r * 7; path([[u, v], [u + w * 0.1, v - 2 + ((m + r) % 3) * 2]]); ink(c, 0.75, 1); } });
  /** 一捆柴，中心 (x, y)；open 散开多少 */
  const bundle = (x, y, z = 1, { rot = 0, open = 0, a = 1 } = {}) => fade(a, () => at(x, y, rot, () => { g.scale(z, z); [[-3, 5, 0.05], [2, 5.5, -0.06], [0, 0, 0.03], [-2, -5, -0.05], [3, -4.6, 0.07]].forEach(([dx, dy, r], n) => at(dx + open * [-52, -18, 22, 48, 4][n], dy * (1 - open) + open * [4, -6, 7, -3, 16][n], r + open * [0.3, -0.5, 0.25, 0.7, -0.2][n], () => { g.beginPath(); g.roundRect(-17, -2.6, 34, 5.2, 2.4); fill('#5a3f2c'); ink(CLAY, 1, 1); seg(-12, -0.6, 8, -0.6, CLAY, 0.4, 0.7); ell(17, 0, 1.6, 2.6); fill('#a8794e'); ink(CLAY, 1, 0.8); })); if (open < 0.3) for (const d of [-8, 7]) { g.beginPath(); g.moveTo(d, -8); g.quadraticCurveTo(d + 3, 0, d, 8.4); ink(FAIR, 1, 1.5); } }));
  /** 口述写信的屋子：保罗边走边说，德丢坐着写 */
  const desk = (now, s, { write = 0.6, x = 92, ink0 = 0.15, dur = 7, stop = 9 } = {}) => {
    const H = 226, q = cl(s / dur); g.fillStyle = '#1a1a2c'; g.fillRect(L, -400, R - L, H + 400); g.beginPath(); for (let r = 0; r < 14; r++) for (let n = 0; n < 24; n++) { const u = L + n * 52 + ((r * 31) % 47), v = H - 14 - r * 22 - ((n * 7) % 9); g.moveTo(u, v); g.lineTo(u + 7, v + 1); } ink(CLAY, 0.16, 0.9); g.fillStyle = '#10142a'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, CLAY, 0.7, 1.4); g.beginPath(); for (let n = 1; n < 5; n++) { g.moveTo(L, H + n * n * 3.4); g.lineTo(R, H + n * n * 3.4); } ink(CLAY, 0.18, 0.8);
    for (const u of [-150, 480]) { box(u - 42, 82, 84, 70, '#0c1430', CLAY, 0.9, 1.6); for (let n = 0; n < 6; n++) { ell(u - 30 + n * 12, 96 + ((n * 17) % 40), 1, 1); fill(`rgba(${LAMP},0.8)`); } }
    for (const u of [-60, -90]) jar(u, H, 44, 0.7); jar(410, H, 50, 0.7); haze(236, 130, 190, 0.5, '244,176,96'); const w = 168, h = 74, X = 254, Y = 158, done = lerp(ink0, write, Math.min(q, stop)); papyrus(X, Y, w, h, { write: done }); table(X, 200, 190, 30); inkpot(174, 198, 0.9); lamp(344, 198, 0.95, now);
    { const rows = Math.max(3, Math.floor((h - 18) / 8)), cw = (w - 24) / 3, d = done * rows * 3, col = Math.min(2, Math.floor(d / rows)), rr = Math.min(rows - 1, Math.floor(d - col * rows)), pz = d - Math.floor(d), px = X - w / 2 + 16 + col * cw + (cw - 12) * pz, py = Y - h / 2 + 13 + rr * 8, up = s > stop * dur ? 14 : 0; seg(px + 3, py - 3 - up, px + 18, py - 32 - up, CLAY, 1, 3); path([[px, py - up], [px + 3, py - 7 - up]]); ink(FAIR, 1, 1.8); light(px + 20, py - 38 - up, 7, LAMP, 1); }
    return { H, X, Y };
  };
  return { ...K, me, walk, bundle, turned, wheel, tent, round, crowd, band, slab, desk, house, tileHouse };
};

export const BEATS = [
  { at: '有不住的伤痛', set: 'grief', dur: 7, p: {} },
  { at: '自己受咒诅', set: 'cut', dur: 7, p: {} },
  { at: '儿子的名分', set: 'gifts', dur: 8, p: {} },
  { at: '列祖也是他们的', set: 'fathers', dur: 7.5, p: {} },
  { at: '不都是以色列', set: 'camp', dur: 6.5, p: {} },
  { at: '以实玛利是使女生的', set: 'sons', dur: 7, p: {} },
  { at: '撒拉必有一个儿子', set: 'sarah', dur: 7.5, p: {} },
  { at: '还有利百加', set: 'twins', dur: 6, p: { word: 0 } },
  { at: '大的要服事小的', set: 'twins', dur: 7, p: { word: 1 } },
  { at: '雅各我爱了', set: 'apart', dur: 7, p: {} },
  { at: '我要怜悯谁', set: 'cleft', dur: 7, p: {} },
  { at: '也不在于那奔跑的人', set: 'run', dur: 8, p: {} },
  { at: '我把你兴起来', set: 'pharaoh', dur: 8, p: {} },
  { at: '他为什么还责怪人呢', set: 'object', dur: 6.5, p: {} },
  { at: '你为什么把我造成这样', set: 'wheel', dur: 7.5, p: {} },
  { at: '从同一团泥里', set: 'lump', dur: 8, p: {} },
  { at: '极其忍耐地容忍', set: 'patience', dur: 8, p: {} },
  { at: '蒙怜悯的器皿', set: 'mercy', dur: 7.5, p: {} },
  { at: '那不是我子民的', set: 'outside', dur: 6.5, p: { open: 0 } },
  { at: '永生上帝的儿子', set: 'outside', dur: 7, p: { open: 1 } },
  { at: '多得像海沙', set: 'sand', dur: 8, p: {} },
  { at: '给我们留下后裔', set: 'sodom', dur: 7, p: {} },
  { at: '外族人本来不追求义', set: 'found', dur: 7, p: {} },
  { at: '以色列一直追求', set: 'chase', dur: 7, p: {} },
  { at: '绊在那块绊脚石上', set: 'trip', dur: 6.5, p: {} },
  { at: '我在锡安放一块', set: 'zion', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), twins: { word: 0 }, outside: { open: 0 } };

const FAR = scatter(18, L, R, 234, 262, 47, 30).filter(([x]) => x < -10 || x > 410);
const CAMP = scatter(22, 24, 376, 196, 246, 31, 24), TRUE = [1, 5, 8, 12, 15, 19];
const GRAINS = (() => { const q = seeded(83); return Array.from({ length: 620 }, () => { const t = q(); return [lerp(L, R, q()), 176 + t * t * 118, 0.7 + t * 1.5, q()]; }); })();
const KEEP = [[64, 214], [118, 236], [164, 206], [206, 228], [252, 210], [300, 238], [342, 216], [-60, 226], [470, 230]];
/** 随手撒开的点：[横, 竖, 大小]，都在 0 到 1 */
export const DOTS = (() => { const q = seeded(131); return Array.from({ length: 90 }, () => [q(), q(), q()]); })();
const RUINS = scatter(26, -380, 780, 0, 1, 53, 0.1);

const sets = (K0) => {
  const K = romanProps(K0), { bundle, g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, altar, rays, rock, flow, road, tileHouse, house, me, walk, turned, wheel, tent, round, crowd, band, slab, desk, feet, scroll, jar, temple } = K;
  const far = (now, a = 0.55) => crowd(FAR, now, { a, r: 4.2 });
  const smoke = (x, y, n, now, h, a = 0.4, c = '120,104,120') => { for (let m = 0; m < n; m++) { const t = (((now * 0.1 + m * 0.618) % 1) + 1) % 1; haze(x + Math.sin(m * 2.4 + t * 5) * (8 + t * 26), y - t * h, 14 + t * 30, a * (1 - t) * Math.min(1, t * 6), c); } };
  return {
    grief({ s, now }) {
      desk(now, s, { write: 0.62, ink0: 0.3, dur: 7, stop: 0.45 }); // 他停住了，笔也停在半空；一滴一滴落在地上
      const k = ramp(s, 2.6, 4.4), y = lerp(196, 210, k); haze(94, y, 90, 0.3 * k, '120,130,190'); me(lerp(120, 94, ramp(s, 0, 2.6)), y - walk(now, s < 2.6), lerp(11, 9, k), now); for (let n = 0; n < 4; n++) { const t = (((now * 0.35 + n / 4) % 1) + 1) % 1; ell(94 + (n - 1.5) * 7, y + 8 + t * 24, 1.3, 2.4); fill(`rgba(176,206,250,${0.95 * k * (1 - t * 0.6)})`); } ell(94, 238, 24 * k, 4 * k); fill('rgba(150,184,240,0.35)'); if (k > 0.05) ink('176,206,250', 0.7 * k, 1);
    },
    cut({ s, now }) {
      scene(204, 0.9, 0.5); haze(318, 120, 190, 0.85); light(318, 118, 17, GOLD, 1); rays(318, 118, 24, 46, now, 0.9); poly([[190, 330], [196, 262], [184, 232], [192, 204], [214, 204], [208, 232], [222, 262], [218, 330]], '#04060e', PALE, 0.8, 1.4); g.fillStyle = 'rgba(4,6,14,0.45)'; g.fillRect(L, 204, 190 - L, 140); // 一道裂口：金光在这边，同胞在那边；他宁愿自己过去
      crowd([[36, 226, 1], [62, 242, 2], [84, 222, 3], [18, 248, 4], [112, 240, 5], [-24, 230, 2], [-70, 244, 3]], now, { a: 0.5 }); const k = ramp(s, 1.2, 5.6), x = lerp(296, 138, k), y = lerp(224, 228, k) - Math.sin(Math.PI * cl((k - 0.35) / 0.35)) * 22, out = ramp(s, 4, 6.4); if (k < 0.97) feet(296, x + 8, 236, 1, 0.5, PAUL); haze(x, y, 54, 0.5 * (1 - 0.6 * out), PAUL); light(x, y, 10, PAUL, 1 - 0.42 * out); [[270, 240], [330, 232], [368, 244]].forEach(([a, b]) => light(a, b, 6, WARM, 1));
    },
    gifts({ s, now }) {
      const H = 226; scene(H, 1, 0.5); const T = [0.3, 1.5, 2.7, 3.9, 5.1].map((t) => ramp(s, t, t + 1)); // 列祖得到的东西，一样一样亮起来
      for (const [x, n] of [[54, 0], [146, 1], [238, 2], [326, 3]]) haze(x, H - 34, 70, 0.7 * T[n]); fade(0.35 + 0.65 * T[0], () => { slab(42, H, 30, 48); slab(74, H, 30, 48); }); // 律法
      fade(0.35 + 0.65 * T[1], () => { box(112, H - 48, 68, 48, '#4a2f3c', CLAY, 1, 1.5); for (let n = 1; n < 6; n++) seg(112 + n * 11.3, H - 48, 112 + n * 11.3, H, CLAY, 0.45, 1); poly([[106, H - 46], [116, H - 60], [176, H - 60], [186, H - 46]], '#3a2a36', CLAY, 1, 1.4); box(138, H - 34, 16, 34, INK, GOLD, 1, 1.2); }); for (let n = 0; n < 9; n++) haze(146 + Math.sin(n * 2.1 + now * 0.3) * 16, H - 74 - n * 9, 24, 0.35 * T[1]); // 荣耀停在会幕上
      fade(0.35 + 0.65 * T[2], () => altar(238, H, 56, 46, now, T[2])); fade(0.35 + 0.65 * T[3], () => { scroll(330, H - 34, 62, 48, 1, 1); }); for (let n = 0; n < 34; n++) { const [u, v, z] = DOTS[n]; light(20 + u * 360, 8 + v * 100, 1.4 + z * 1.4, WARM, T[4]); } // 应许：后裔像天上的星
      crowd([[92, 244, 1], [192, 246, 2], [284, 244, 3], [20, 246, 4], [372, 246, 5]], now, { r: 5 }); far(now);
    },
    fathers({ s, now }) {
      sky(1); hills(166, L, R, 0.8); ground(168, 0.4); const f = (t) => [lerp(20, 344, t), 226 - Math.sin(t * Math.PI) * 14 - t * 20], k = ramp(s, 0.3, 5), d = ramp(s, 4.6, 7); // 一代一代，帐篷接着帐篷，最后那一盏大过前面所有的
      [[36, 208, 0.05], [106, 196, 0.27], [176, 190, 0.48], [246, 186, 0.69]].forEach(([x, y, t], n) => tent(x, y, 62 - n * 3, 36 - n * 2, 0.15 + 0.85 * ramp(k, t - 0.05, t + 0.06))); for (let n = 0; n < 9; n++) { const t = 0.04 + n * 0.105, q = ramp(k, t - 0.04, t + 0.03), [x, y] = f(t); light(x, y + 12, 5.4, LAMP, 0.35 + 0.65 * q); } flow((t) => { const [x, y] = f(t); return [x, y + 12]; }, now, { k, n: 10, sp: 0.2 });
      haze(340, 142, 60 + 150 * d, 0.95 * d); light(340, 142, 4 + 16 * d, GOLD, d); rays(340, 142, 28, 58, now, d); far(now, 0.4);
    },
    camp({ s, now }) {
      sky(1); hills(172, L, R, 0.8); ground(174, 0.4); [[-150, 186, 80, 44], [-50, 180, 70, 38], [46, 186, 76, 42], [138, 180, 66, 38], [232, 184, 76, 42], [330, 180, 72, 40], [430, 186, 78, 42], [540, 180, 74, 40]].forEach(([x, y, w, h]) => tent(x, y, w, h, 0.5));
      CAMP.forEach(([x, y, t], n) => { const i = TRUE.indexOf(n), q = i >= 0 ? ramp(s, 1 + i * 0.6, 2 + i * 0.6) : 0; if (q) haze(x, y, 36, 0.8 * q); light(x, y, 6, LAMP, (i >= 0 ? 1 : lerp(1, 0.5, ramp(s, 1, 5))) - q * 0.9); light(x, y, 7, GOLD, q); }); far(now, 0.45);
    },
    sons({ s, now }) {
      sky(1); hills(190, L, R, 0.8); ground(192, 0.4); tent(196, 200, 150, 76, 0.8); const o = ramp(s, 0.8, 5), d = ramp(s, 3, 5.6); // 两个孩子：一个往旷野走远，一个留在帐篷前，名字落在他身上
      light(166, 214, 9, GOLD, 1); light(226, 214, 7.5, PINK, 1); const x = lerp(128, 344, 0) - o * 150; feet(120, x + 10, 240, 1, 0.6, '246,166,90'); light(x, lerp(230, 224, o) - walk(now, o < 1), 6.5, '246,166,90', 1 - 0.25 * o); haze(196, 20, 130, 0.7 * d); flow((t) => [196 + Math.sin(t * 7) * 8, lerp(6, 228, t)], now, { k: d, n: 14, sp: 0.22 }); haze(196, 236, 50, 0.8 * d); light(196, 236, 6, LAMP, 1); for (let n = 0; n < 5; n++) K.palm(300 + n * 36, 206 + (n % 2) * 8, 30 + (n % 3) * 8, 0.5);
    },
    sarah({ s, now }) {
      const H = 206; sky(1); const y = ramp(s, 2.6, 4.2); hills(H - 10, L, R, 0.8); ground(H, 0.4); tent(240, H + 6, 190, 98, 0.4 + 0.5 * y); // 空着的帐篷，季节一转，多了一点小光
      { g.beginPath(); g.moveTo(58, H + 16); g.bezierCurveTo(70, 180, 56, 160, 66, 130); g.lineTo(82, 130); g.bezierCurveTo(88, 160, 78, 184, 96, H + 16); g.closePath(); fill('#4a3a34'); ink(CLAY, 1, 1.4); for (const [a, b] of [[24, 96], [48, 80], [92, 76], [124, 98]]) { g.beginPath(); g.moveTo(74, 140); g.quadraticCurveTo((74 + a) / 2, 112, a, b); ink(CLAY, 1, 2.6); } for (let n = 0; n < 90; n++) { const a = n * 2.39996, q = Math.sqrt((n + 0.5) / 90); K.leaf(74 + Math.cos(a) * q * 74, 88 + Math.sin(a) * q * 34, a, 0.9, LEAF, 0.35 + 0.6 * Math.abs(Math.cos(Math.PI * cl(s / 4.4)))); } }
      const v = ramp(s, 0.4, 2) * (1 - ramp(s, 3.4, 4.4)); haze(150, 10, 150, 0.8 * v); flow((t) => [lerp(150, 214, t), lerp(0, 196, t)], now, { k: v, n: 14, sp: 0.25, a: v }); light(150, 230, 9.5, GOLD, 1); light(222, 228, 8, PINK, 1); haze(186, 238, 60, 0.9 * y); light(186, 240, 5 * y + 0.01, LAMP, y); if (y > 0.05) ring(186, 240, 10, '255,240,212', 0.7 * y, 1); far(now, 0.35);
    },
    twins({ s, now, p, B }) {
      const H = 220; scene(H, 1, 0.6); const w = p.word; // 剖开的帐篷：还没有出生，只有两点小小的光挨着
      g.beginPath(); g.moveTo(60, H); g.lineTo(84, 146); g.quadraticCurveTo(120, 128, 136, 84); g.quadraticCurveTo(168, 104, 200, 74); g.quadraticCurveTo(232, 104, 264, 84); g.quadraticCurveTo(280, 128, 316, 146); g.lineTo(340, H); g.closePath(); fill('#2a2032'); ink(CLAY, 1, 2); for (const x of [136, 200, 264]) seg(x, 90, x, H, CLAY, 0.4, 2); box(66, H - 2, 268, 6, '#5a3448', CLAY, 0.9, 1.1); haze(160, 190, 130, 0.5, PINK); jar(86, H, 26, 0.8); K.lamp(306, H, 0.7, now);
      light(128, 194, 9, PINK, 1); const sw = B.p.word ? ramp(s, 2, 5) : 0; light(lerp(170, 164, sw), lerp(200, 208, sw), lerp(6.5, 9, w), RED, 1); light(lerp(196, 214, sw), lerp(204, 186, sw), lerp(4.6, 5, w), GOLD, 1); // 小的升到上头，大的在下头
      if (B.p.word) { const v = ramp(s, 0.2, 2); haze(200, -10, 170, 0.7 * v); flow((t) => [200 + Math.sin(t * 6) * 10, lerp(-20, 176, t)], now, { k: v, n: 14, sp: 0.24 }); haze(214, 186, 46, 0.8 * sw); } far(now, 0.35);
    },
    apart({ s, now }) {
      sky(1); hills(184, L, 200, 0.6); ground(186, 0.4); poly([[250, 190], [286, 140], [312, 152], [344, 104], [384, 148], [420, 120], [470, 160], [560, 190]], '#2a1c2c', RED, 0.65, 1.3); poly([[300, 192], [330, 162], [356, 172], [396, 150], [440, 192]], '#221828', RED, 0.5, 1); const k = ramp(s, 0.6, 5.2); // 小的留在光里，大的往红色的山地走去
      tent(92, 200, 110, 60, 0.7); haze(108, 40, 170, 0.8 * k); flow((t) => [108 + Math.sin(t * 8) * 9, lerp(-10, 214, t)], now, { k, n: 16, sp: 0.2 }); haze(108, 226, 80, 0.85 * k); light(108, 226, 7, GOLD, 1); const x = lerp(160, 322, k), y = lerp(230, 206, k); for (let n = 0; n < 11 * k; n++) { ell(lerp(160, 322, n / 11), lerp(238, 212, n / 11) + (n % 2) * 3, 2.4, 1.2); fill(`rgba(${RED},0.65)`); } light(x, y - walk(now, k < 1), lerp(10, 7, k), RED, 1 - 0.35 * k);
    },
    cleft({ s, now }) {
      sky(1); ground(230, 0.4); poly([[L, 240], [L, 210], [-60, 190], [30, 150], [70, 90], [116, 70], [150, 20], [196, 34], [206, 96], [198, 150], [212, 196], [240, 240]], '#1b2547', PALE, 0.9, 1.6); poly([[232, 240], [222, 190], [232, 150], [240, 80], [286, 46], [330, 90], [372, 130], [440, 180], [R, 214], [R, 240]], '#1b2547', PALE, 0.9, 1.6); for (let n = 0; n < 9; n++) { seg(150 - n * 12, 34 + n * 14, 160 - n * 9, 58 + n * 16, PALE, 0.3, 1); seg(282 + n * 13, 60 + n * 12, 274 + n * 15, 86 + n * 13, PALE, 0.3, 1); }
      const t = cl(s / 6.4), x = lerp(-80, 300, ease(t)), y = lerp(20, 24, t); haze(x, y, 170, 1); haze(x, y, 80, 0.8); for (let n = 0; n < 30; n++) { const u = DOTS[n][0] * 130 - 65, v = (((now * 0.25 + DOTS[n][1]) % 1) + 1) % 1; ell(x + u, y + 20 + v * 180, 1.6, 1.6); fill(`rgba(255,226,158,${0.9 * (1 - v)})`); } const q = ramp(s, 2.4, 4.6); haze(216, 214, 70, 0.8 * q); light(216, 216, 8.5, GOLD, 1); seg(230, 232, 230, 188, CLAY, 1, 2.4); // 摩西在磐石的裂缝里，光从面前经过
    },
    run({ s, now }) {
      const H = 200; sky(1); hills(H - 2, L, R, 0.7); ground(H, 0.4); for (let n = 0; n < 4; n++) seg(L, 212 + n * 11, R, 212 + n * 11, FAIR, 0.55, 1.1); for (let r = 0; r < 4; r++) { const yy = H - 6 - r * 13; g.fillStyle = r % 2 ? '#1a2645' : '#202d52'; g.fillRect(L, yy - 13, R - L, 14); seg(L, yy - 13, R, yy - 13, PALE, 0.5, 1); for (let n = 0; n < 62; n++) { const [u, v, z] = DOTS[(n * 7 + r * 23) % 90]; if (u > 0.2) light(L + n * 20 + u * 17, yy - 4 - v * 6, 1.4 + z, LAMP, 0.3 + z * 0.35); } } K.milestone(376, 210, 40); const k = 1 - (1 - cl(s / 4.6)) ** 2, X = [lerp(-20, 236, k), lerp(-50, 190, k), lerp(-90, 128, k)], done = ramp(s, 4.4, 5.2), m = ramp(s, 5, 7.6); // 跑的人跑到没有力气，离终点还差一段；光是自己落下来的
      X.forEach((x, n) => { const y = [217, 228, 239][n]; for (let j = 1; j < 7; j++) seg(x - 8 - j * 9, y - 3 + (j % 3) * 3, x - 14 - j * 9, y - 3 + (j % 3) * 3, LAMP, (1 - done) * (0.6 - j * 0.08), 1.2); light(x, y - walk(now * 1.8 + n, done < 1, 4) + 2 * done, 7, LAMP, lerp(1, 0.6, done) * (1 - m * 0.4)); if (m > 0) { haze(x, y, 40, 0.8 * m); light(x, y, 7, WARM, m); } }); haze(190, -10, 220, 0.9 * m); for (let n = 0; n < 40; n++) { const t = (((now * 0.2 + DOTS[n][0]) % 1) + 1) % 1; ell(90 + DOTS[n][1] * 200 + Math.sin(t * 6 + n) * 5, -20 + t * 240, 1.7, 1.7); fill(`rgba(255,226,158,${m * 0.95 * Math.min(1, (1 - t) * 6)})`); }
    },
    pharaoh({ s, now }) {
      const k = ramp(s, 0.2, 2.6), w = ramp(s, 2.6, 5), far1 = ramp(s, 4.2, 7.6); sky(1); poly([[L, 260], [L, 96], [-60, 84], [60, 70], [180, 78], [300, 66], [420, 80], [R, 96], [R, 260]], '#141d3a', PALE, 0.7, 1.2); ground(196, 0.4); // 一个王被抬到最高；水在他面前分开；消息传到四方
      const ph = lerp(26, 104, k); for (const e of [-1, 1]) { poly([[84 + e * 18, 212], [84 + e * 18, 212 - ph], [84 + e * 60, 212 - ph], [84 + e * 72, 212]], '#3a2c44', CLAY, 0.95, 1.5); box(84 + e * 39 - 24, 212 - ph - 6, 48, 7, '#4a3854', CLAY, 1, 1.2); for (let n = 1; n < 6; n++) seg(84 + e * 18, 212 - (ph * n) / 6, 84 + e * (72 - 2 * n), 212 - (ph * n) / 6, CLAY, 0.3, 0.8); } box(66, 212 - ph * 0.7, 36, ph * 0.7, '#120d1c', CLAY, 1, 1.3); box(62, 212 - ph * 0.7 - 7, 44, 8, '#4a3854', CLAY, 1, 1.2); haze(84, 222, 60, 0.7, RED); light(84, 222, 11, RED, 1); band(84, 222, 11);
      for (const e of [-1, 1]) { const x0 = 262 + e * 26 * w, x1 = 262 + e * 200, P = [[x0, 330]]; for (let m = 0; m <= 8; m++) P.push([x0 + e * Math.sin(m * 1.1 + now) * 3, 300 - m * 23 * lerp(0.62, 1, w)]); P.push([x0 + e * 24, 112 + 60 * (1 - w)], [x1, 150 + 30 * (1 - w)], [x1, 330]); g.save(); g.beginPath(); g.rect(170, -100, R, 500); g.clip(); path(P); g.closePath(); fill('#1c3a66'); ink(LAMP, 0.95, 1.6); for (let m = 1; m < 6; m++) { g.beginPath(); for (let q = 0; q < 10; q++) g.lineTo(x0 + e * (m * 14 + Math.sin(q * 1.2 + now * 1.3 + m) * 4), 300 - q * 20 * lerp(0.6, 1, w)); ink(LAMP, 0.28, 1); } g.restore(); }
      if (w > 0.02) { g.fillStyle = `rgba(255,214,130,${0.4 * w})`; poly([[262 - 24 * w, 300], [262 - 8 * w, 180], [262 + 8 * w, 180], [262 + 24 * w, 300]], `rgba(255,214,130,${0.35 * w})`); haze(262, 170, 110, 0.9 * w); flow((t) => [262 + Math.sin(t * 9) * 5, lerp(286, 176, t)], now, { k: w, n: 9, c: LAMP, r: 2.8, sp: 0.16 }); }
      for (const [x, y, t] of [[262, 72, 0], [206, 78, 0.15], [322, 70, 0.15], [150, 76, 0.4], [378, 78, 0.4], [22, 76, 0.65], [440, 84, 0.65], [-50, 84, 0.85], [540, 88, 0.85]]) { const q = ramp(far1, t, t + 0.14); haze(x, y - 8, 46, 0.8 * q); for (const [d, w, h] of [[-13, 13, 13], [0, 14, 18], [14, 12, 12]]) { box(x + d - w / 2, y - h, w, h + 3, '#1b2747', PALE, 0.9, 1); box(x + d - 2, y - h + 4, 4, 5, `rgba(255,214,130,${0.12 + 0.88 * q})`); } }
    },
    object({ s, now }) {
      sky(1); poly([[L, 330], [L, 240], [60, 232], [130, 206], [200, 194], [270, 206], [340, 232], [R, 240], [R, 330]], '#141d38', PALE, 0.8, 1.4); const k = ramp(s, 0.5, 2.5), f = ramp(s, 3.6, 6); // 一点小光朝整片星空喊；喊声散了，天还是那么大
      haze(200, 20, 300, 0.3 + 0.5 * f); for (let n = 0; n < 5; n++) { const t = (((now * 0.24 + n / 5) % 1) + 1) % 1; g.beginPath(); g.arc(200, 184, 16 + t * 120, -Math.PI * 0.78, -Math.PI * 0.22); ink(RED, 0.95 * (1 - t) * k * (1 - 0.75 * f), 1.8); } haze(200, 184, 42, 0.6, RED); light(200, 184, lerp(9, 6, f), LAMP, 1); for (let n = 0; n < 60; n++) { const [u, v, z] = DOTS[n]; light(lerp(-120, 520, u), -60 + v * 200, 1 + z * 1.6, WARM, f * (0.5 + 0.4 * Math.sin(now + n))); }
    },
    wheel({ s, now }) {
      const H = 236; g.fillStyle = '#1a1a2c'; g.fillRect(L, -400, R - L, H + 400); K.hills(H, L, R, 0.15); ground(H, 0.6); for (const [x, y] of [[-10, 110], [300, 96]]) { box(x, y, 110, 6, '#4a3428', CLAY, 1, 1.2); } turned(20, 110, 40, POTS.jar); turned(58, 110, 34, POTS.cook); turned(86, 110, 26, POTS.jug); turned(326, 96, 34, POTS.fine, { ears: 1 }); turned(362, 96, 28, POTS.cook); turned(392, 96, 40, POTS.jug);
      haze(262, 116, 150, 0.8); light(276, 112, 13, GOLD, 1); haze(200, 130, 110, 0.35); wheel(200, 170, 1, now); const k = ramp(s, 0.4, 5), wob = Math.sin(now * 5) * 0.03 * (1 - k); turned(200, 168, lerp(52, 88, k), mix(POTS.lump, POTS.jar, k), { rot: wob, f: '#7a5238' }); // 泥在光的旁边转，慢慢有了形状；罐子不会回嘴
      for (let n = 0; n < 7; n++) { const t = now * 3 + n; ell(200, 168 - 12 - n * 9 * lerp(0.6, 1, k), 30 - n * 1.6, 4, 0, t, t + 0.7); ink(FAIR, 0.5, 1); } ell(120, 238, 26, 7); fill('#5b4334'); ink(CLAY, 1, 1.3);
    },
    lump({ s, now }) {
      const H = 218; g.fillStyle = '#1a1a2c'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); K.table(200, H - 20, 330, 40); haze(200, 40, 160, 0.75); light(200, 44, 13, GOLD, 1); const y = H - 24, a = ramp(s, 0.6, 2.4), k = ramp(s, 2.4, 6.6); // 同一团泥掰成两半，一半做成待客的细颈瓶，一半做成装脏水的盆
      if (a < 1) turned(200, y, lerp(66, 50, a), POTS.lump, { f: '#7a5238', a: 1 - a }); if (a > 0) for (const [e, P, h, o] of [[-1, POTS.fine, 104, { ears: k > 0.7 ? 1 : 0, bands: k > 0.75 ? [[0.32, 2], [0.52, 4], [0.6, 1.4]] : [] }], [1, POTS.plain, 40, {}]]) turned(200 + e * lerp(18, 86, a), y, lerp(48, h, k), mix(POTS.lump, P, k), { f: '#7a5238', a, ...o }); if (k > 0.8) { haze(114, y - 60, 80, 0.5 * ramp(k, 0.8, 1)); K.fade(ramp(k, 0.8, 1), () => { for (let n = 0; n < 5; n++) K.leaf(112 + n, y - 104, -Math.PI / 2 + (n - 2) * 0.45, 1.8, LEAF); }); box(332, y + 28, 0, 0, null); }
    },
    patience({ s, now }) {
      const H = 222, k = cl(s / 7.4); g.fillStyle = '#1a1a2c'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); box(130, 20, 140, 74, '#0c1430', CLAY, 1, 2); g.save(); g.beginPath(); g.rect(131, 21, 138, 72); g.clip(); const day = (k * 3 + 0.45) % 1, sun = k >= 1 ? 0.5 : day; { const v = Math.sin(Math.PI * sun); g.fillStyle = `rgba(206,150,86,${0.55 * v})`; g.fillRect(130, 20, 140, 74); for (const [u, v] of DOTS.slice(0, 16)) { ell(134 + u * 132, 24 + v * 64, 1, 1); fill(`rgba(${LAMP},${0.9 * (1 - Math.sin(Math.PI * sun))})`); } light(lerp(120, 280, sun), 96 - Math.sin(Math.PI * sun) * 52, 9, GOLD, 1); } g.restore(); box(130, 20, 140, 74, null, CLAY, 1, 2); // 窗外太阳起落了几回，架上开裂的器皿还没有被砸
      box(20, 180, 360, 8, '#4a3428', CLAY, 1, 1.5); for (const x of [40, 360]) seg(x, 188, x, H, CLAY, 1, 4); const gl = 0.35 + 0.3 * Math.sin(now * 1.6); [[62, 60, POTS.jar], [128, 48, POTS.cook], [196, 66, POTS.jug], [262, 50, POTS.cook], [330, 62, POTS.jar]].forEach(([x, h, P], n) => { haze(x, 156, 54, gl, RED); turned(x, 180, h, P, { f: '#4a2c2c', c: '226,130,104', crack: 1 }); }); // 旁边搁着一把锤，一直没有拿起来
      seg(176, 238, 226, 238, CLAY, 1, 4); box(222, 228, 14, 20, '#5b6484', PALE, 1, 1.4);
    },
    mercy({ s, now }) {
      const H = 214; scene(H, 0.7, 0.3); K.table(200, H, 380, 34); haze(200, -10, 230, 0.8); const V = [[40, 58, 'jar', '#6a4a34', 0, []], [96, 72, 'fine', '#2c2430', 1, [[0.45, 4], [0.6, 1.6]]], [152, 50, 'cook', '#6a4a34', 0, []], [208, 78, 'jug', '#8a5a3a', 0, [[0.4, 1.6]]], [262, 64, 'fine', '#8a4a34', 1, [[0.3, 1.6], [0.52, 3]]], [314, 48, 'cook', '#4a4450', 0, [[0.5, 2]]], [364, 70, 'jar', '#7a6248', 0, [[0.6, 2]]]]; // 两种来历的器皿摆在一起，都盛满了光
      V.forEach(([x, h, P, f, ears, bands], n) => { const q = ramp(s, 0.4 + n * 0.55, 2 + n * 0.55); flow((t) => [lerp(200, x, t), lerp(-20, H - h - 4, t * t)], now, { k: q, n: 9, sp: 0.35, ph: n * 0.13 }); turned(x, H - 3, h, POTS[P], { f, ears, bands, full: q, glow: 0.8 * q }); if (q > 0.9) haze(x, H - h - 4, 26, 0.9); }); far(now);
    },
    outside({ s, now, p }) {
      const H = 214, o = p.open; scene(H, 1, 0.6); haze(262, 140, 180, 0.35 + 0.6 * o); box(170, 96, 230, H - 96, '#1b2747', PALE, 1, 1.7); box(162, 87, 246, 10, '#2a3966', PALE, 1, 1.3); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(170, 96 + r * 20); g.lineTo(400, 96 + r * 20); for (let n = 0; n < 8; n++) { g.moveTo(184 + n * 28 + (r % 2) * 12, 96 + r * 20); g.lineTo(184 + n * 28 + (r % 2) * 12, 76 + r * 20); } } ink(PALE, 0.18, 0.9);
      K.door(262, H, 60, 92, { open: o, glow: 0.12 + 0.88 * o }); for (const x of [352]) box(x - 7, 116, 14, 18, `rgba(250,196,110,${0.4 + 0.5 * o})`, CLAY, 1, 1.2); [[30, 236, 1], [62, 222, 2], [92, 242, 3], [122, 226, 4], [8, 220, 5], [150, 244, 6], [-60, 232, 1], [-120, 240, 2]].forEach(([x, y, t], n) => { const q = ramp(o, 0.1 + (5 - (n % 6)) * 0.08, 0.6 + (5 - (n % 6)) * 0.08), X = lerp(x, 196 + (n % 6) * 26, q), Y = lerp(y, 226 + (n % 3) * 9, q); if (q > 0) haze(X, Y, 36, 0.8 * q); light(X, Y - walk(now + t, q > 0 && q < 1), 6.4, LAMP, 0.6 * (1 - q)); light(X, Y - walk(now + t, q > 0 && q < 1), 7, WARM, q); });
    },
    sand({ s, now }) {
      const w = ramp(s, 1.4, 4.4), back = ramp(s, 4.6, 7); sky(1); water(0, 3, 0.05, 132); g.fillStyle = '#3a3244'; g.fillRect(L, 172, R - L, 300); seg(L, 172, R, 172, LAMP, 0.7, 1.6); // 沙粒数不完；潮水盖过又退去，留下来亮着的只有几颗
      for (const [x, y, r, t] of GRAINS) { ell(x, y, r, r * 0.8); fill(`rgba(${t > 0.5 ? CLAY : FAIR},${lerp(0.85, 0.22, w)})`); } const yy = 172 + 96 * w * (1 - back); if (yy > 174) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, yy + Math.sin(x * 0.03 + now) * 5]); path([[L, 168], ...P, [R, 168]]); g.closePath(); fill('rgba(30,54,98,0.9)'); path(P); ink(LAMP, 0.95, 2.4); path(P.map(([a, b]) => [a, b - 7])); ink(LAMP, 0.4, 1); } KEEP.forEach(([x, y], n) => { const q = ramp(s, 4.8 + n * 0.12, 6 + n * 0.12); haze(x, y, 34, 0.9 * q); light(x, y, 4.6, GOLD, q); });
    },
    sodom({ s, now }) {
      sky(0.5); const k = ramp(s, 0.4, 3); haze(120, 190, 190, 0.45, '190,84,54'); haze(330, 190, 190, 0.4, '190,84,54'); ground(202, 0.3); // 两座烧光的城只剩断墙和烟；近处还有一间屋子点着灯
      for (const [cx, m] of [[104, 0], [316, 1]]) for (let n = 0; n < 8; n++) { const x = cx - 84 + n * 22, h = 14 + RUINS[n + m * 8][1] * 34; poly([[x, 204], [x, 204 - h], [x + 6, 204 - h - 7], [x + 11, 204 - h + 5], [x + 18, 204 - h * 0.6], [x + 18, 204]], '#1c1722', '190,120,100', 0.8, 1.1); } for (const x of [60, 120, 170, 280, 330, 380]) smoke(x, 190, 7, now, 130, 0.5); for (const x of [-90, 480]) smoke(x, 196, 6, now, 110, 0.4);
      house(212, 250, 44, 38, k); haze(212, 236, 70 * k, 0.8 * k); [[184, 246], [240, 248], [252, 238]].forEach(([x, y], n) => light(x, y, 5.4, WARM, ramp(s, 2 + n * 0.7, 3 + n * 0.7)));
    },
    found({ s, now }) {
      const H = 196; sky(1); hills(H, L, R, 0.8); ground(H, 0.4); const k = ramp(s, 1.4, 5.4); for (let r = 0; r < 3; r++) for (let n = 0; n < 40; n++) K.wheat(-160 + n * 19 + r * 7, H + 14 + r * 13, 20, now, 0.45, '196,176,130'); // 在田里做自己的事，没有去找；光自己来到他们跟前
      K.ox(306, 240, 0.8, now * 0.8); seg(268, 222, 226, 234, CLAY, 1, 3); seg(226, 234, 212, 246, PALE, 1, 3); const x = lerp(-60, 150, k); haze(x, lerp(40, 190, k), 130, 1); light(x, lerp(40, 190, k), 12, GOLD, 1); [[186, 232], [96, 236], [130, 224], [54, 228], [222, 218]].forEach(([a, b], n) => { const q = ramp(s, 4 + n * 0.35, 5.2 + n * 0.35); if (q) haze(a, b, 40, 0.8 * q); light(a, b, 7, LAMP, 1 - q); light(a, b, 7.4, WARM, q); });
    },
    chase({ s, now }) {
      sky(1); const k = ramp(s, 0.2, 6.4), top = (x) => 236 - Math.max(0, x - 40) * 0.38 + Math.sin(x * 0.05) * 4, P = []; for (let x = L; x <= R; x += 10) P.push([x, top(x)]); path([...P, [R, 400], [L, 400]]); g.closePath(); fill('#16203e'); path(P); ink(PALE, 0.95, 1.7); for (let n = 1; n < 7; n++) { path(P.map(([a, b]) => [a, b + n * 11])); ink(PALE, 0.14, 0.9); } const gx = lerp(244, 356, k), gy = top(gx) - 22; haze(gx, gy, 100, 0.7); slab(gx - 13, top(gx) - 4, 24, 40); slab(gx + 13, top(gx) - 4, 24, 40); // 背着东西爬坡追那两块石版，追一步，它远一步
      [0, 46, 88, 126].forEach((d, n) => { const x = lerp(70, 268, k) - d * 0.86, y = top(x) - 9; light(x, y - walk(now + n, true), 7, LAMP, 1); bundle(x - 22, y + 3, 0.72, { rot: -0.3 }); });
    },
    trip({ s, now }) {
      const H = 226; scene(H, 1, 0.6); haze(400, 150, 130, 0.5); slab(372, H, 28, 46); const k = cl(s / 2.4), hit = ramp(s, 2.2, 2.9), r = ramp(s, 2.6, 4); // 眼睛只望着前头，没看见脚下那块石头
      poly([[186, H + 4], [190, H - 26], [216, H - 34], [252, H - 28], [262, H + 4]], '#33416b', LAMP, 1, 1.8); path([[190, H - 26], [206, H - 18], [248, H - 20]]); ink(LAMP, 0.5, 1); if (hit > 0) { haze(196, H - 20, 60, 0.7 * hit * (1 - 0.5 * r)); for (let n = 0; n < 9; n++) { const a = -Math.PI * (0.55 + n * 0.09), d = 14 + 26 * r; ell(186 + Math.cos(a) * d, H - 14 + Math.sin(a) * d, 1.8, 1.8); fill(`rgba(${FAIR},${1 - r * 0.6})`); } }
      [[0, 0, 150, 238], [40, 3, 104, 246], [78, 6, 172, 250]].forEach(([d, t, fx, fy], n) => { const x = lerp(20 - d, 178 - d * 0.4, k), q = ramp(s, 2.3 + n * 0.35, 3.3 + n * 0.35), X = lerp(x, fx, q), Y = lerp(H - 10, fy, q) - Math.sin(Math.PI * q) * 28; light(X, Y - walk(now * 1.6 + n, q === 0, 3), 7, LAMP, 1 - 0.45 * q); bundle(lerp(X - 20, [208, 58, 250][n], q), lerp(Y + 3, [250, 252, 240][n], q), 0.72, { rot: -0.1, open: 0.62 * q }); }); far(now);
    },
    zion({ s, now }) {
      const H = 224, k = ramp(s, 0.2, 2.4), q = ramp(s, 3, 6.4); sky(1 - 0.3 * q); dawn(0.35 * q); poly([[L, 260], [L, 216], [-40, 196], [40, 168], [110, 150], [290, 150], [360, 168], [440, 196], [R, 216], [R, 260]], '#18233f', PALE, 0.8, 1.4); for (const [x, yy, w, h] of [[60, 166, 34, 26], [98, 156, 36, 32], [138, 152, 38, 40], [182, 152, 40, 30], [226, 152, 40, 44], [270, 152, 38, 34], [310, 158, 36, 30], [348, 168, 34, 24]]) house(x, yy, w, h, 0.5); box(20, 160, 360, 18, '#22305a', PALE, 0.9, 1.3); g.beginPath(); for (let n = 0; n < 24; n++) { g.moveTo(28 + n * 15, 160 + (n % 2) * 9); g.lineTo(28 + n * 15, 169 + (n % 2) * 9); } g.moveTo(20, 169); g.lineTo(380, 169); ink(PALE, 0.3, 0.9); g.fillStyle = '#121b36'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, PALE, 0.7, 1.3); // 同一块石头：放在锡安，有人在它跟前绊倒，有人靠着它站稳
      const y = lerp(H - 90, H, k); haze(200, y - 26, 150, 0.35 + 0.5 * q); poly([[126, y + 6], [132, y - 40], [168, y - 52], [240, y - 48], [272, y - 36], [276, y + 6]], '#4a4a62', q > 0.5 ? GOLD : LAMP, 1, 2); path([[132, y - 40], [160, y - 30], [270, y - 32]]); ink(LAMP, 0.5, 1.1); path([[160, y - 30], [164, y + 4]]); ink(LAMP, 0.4, 1); [[294, 212, 1], [314, 222, 2], [340, 214, 3], [298, 234, 4]].forEach(([x, yy], n) => { const j = ramp(s, 2 + n * 0.5, 3.6 + n * 0.5), X = lerp(x + 130, x, j); light(X, yy - walk(now + n, j < 1), 7, LAMP, j * (1 - q)); haze(X, yy, 34, 0.8 * q); light(X, yy, 7.4, WARM, q); }); const t = ramp(s, 2.4, 3.6); light(lerp(20, 104, ramp(s, 0.6, 2.6)) - 18 * t, 214 + 26 * t, 6.6, LAMP, 1 - 0.55 * t); for (let n = 0; n < 5; n++) { ell(116 - n * 3, 216 - n * 5 * t, 1.6, 1.6); fill(`rgba(${FAIR},${t * 0.8})`); } far(now, 0.4);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
