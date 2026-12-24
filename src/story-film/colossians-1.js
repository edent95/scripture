// 《歌罗西书》第 1 章的画面：写给没见过面的人；从黑暗里迁出来；万有都在他里面连在一起（全章的中心）；藏了很多世代的奥秘。
// 谁是哪种光（照腓立比书；歌罗西书与腓利门书一致，颜色都从这里 import）：
//   保罗 橙，提摩太 淡绿，众人 蓝白，基督与上帝给的 金光（不画样子），敌对的 红；
//   以巴弗 淡紫 EPH，推基古 天蓝 TYC，阿尼西母 青绿 ONE，腓利门 暖白稍大 PHM，亚腓亚 淡粉 APP，亚基布 稍大的蓝白。
// colProps(K) = letterProps(K) + 两封信共用的布景：
//   town(x, y, z, lit) 山脚的小城歌罗西；prison(x, y, w, h, now) 从外面看的石屋，窗里是保罗；chest(x, y, w, h, open, now) 木箱；
//   tree(x, y, h, k, fruit, now) 从小长到大的树；reed(x, y, w, h, write, cols, c) 在 papyrus 上写字的芦苇笔（c 有值才带一点光）；
//   gust(a, now, y0, y1) 横着吹的风；folded(x, y, w, h, c) 平着叠好的衣服；me(x, y, r, now) 保罗；far(now) 宽屏两边的人；step(now, on) 走路的起伏；wall(x, y, w, h, rows) 石墙
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { stoneWin } from './1corinthians-1.js';
import { CLAY, FAIR, IRON, LEAF, PAUL, RED, TIM, letterProps, scatter } from './philippians-1.js';

export const EPH = '192,164,250', TYC = '120,178,255', ONE = '104,222,190', PHM = '255,236,190', APP = '250,176,196';
export const BRIGHT = '255,232,176';
const FAR = scatter(20, L, R, 236, 262, 47, 30).filter(([x]) => x < -10 || x > 410);

export const colProps = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, ink, light, path, seg, haze, fade, poly, box, house, people, paul, rays } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2);
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  const wall = (x, y, w, h, { line = PALE, f = '#1c2849', a = 1, row = 14, col = 26 } = {}) => fade(a, () => { box(x, y - h, w, h, f, line, 0.95, 1.4); g.beginPath(); for (let r = 0; r * row < h; r++) { const v = y - r * row; if (r) { g.moveTo(x, v); g.lineTo(x + w, v); } for (let u = (r % 2 ? 0.5 : 1) * col; u < w; u += col) { g.moveTo(x + u, v); g.lineTo(x + u, Math.max(y - h, v - row)); } } ink(line, 0.24, 0.8); });
  /** 山脚下、河边的一座小城，全是平顶屋。底在 (x, y) */
  const town = (x, y, z = 1, lit = 1) => at(x, y, 0, () => {
    g.scale(z, z); poly([[-190, 0], [-150, -40], [-112, -58], [-70, -84], [-46, -92], [-14, -104], [22, -98], [54, -90], [92, -62], [134, -44], [190, 0]], '#16213f', PALE, 0.6, 1); g.beginPath(); for (let n = 0; n < 9; n++) { g.moveTo(-60 + n * 15, -80 + Math.abs(n - 4) * 3); g.lineTo(-56 + n * 17, -62 + Math.abs(n - 4) * 3); } ink(PALE, 0.28, 0.8);
    for (const [a, b, w, h] of [[-52, -38, 30, 22], [4, -44, 34, 24], [56, -36, 32, 22], [-104, -14, 32, 22], [-62, -12, 34, 26], [-20, -16, 32, 24], [22, -13, 34, 26], [62, -10, 32, 24], [102, -8, 30, 20], [-84, 6, 30, 22], [-2, 8, 34, 24], [84, 8, 32, 22]]) house(a, b, w, h, lit);
  });
  /** 从外面看关着保罗的石屋，底边左角 (x, y) */
  const prison = (x, y, w, h, now, a = 1) => fade(a, () => { wall(x, y, w, h, { row: h / 6, col: w / 4 }); box(x - 7, y - h - 9, w + 14, 9, '#2a3966', PALE, 0.95, 1.3); const X = x + w / 2, Y = y - h * 0.58, W = Math.min(w * 0.4, 40), H = W * 0.95; box(X - W / 2, Y - H / 2, W, H, '#0a1020', CLAY, 1, 1.5); haze(X, Y, W * 1.7, 0.7, PAUL); paul(X, Y, W * 0.22, now); stoneWin(K, X, Y, W, H); });
  const chest = (x, y, w, h, open, now) => {
    const t = y - h, up = h * 0.62 * open; if (open > 0.02) { haze(x, t, w * 1.2, 0.9 * open); poly([[x - w / 2, t], [x + w / 2, t], [x + w / 2, t - up], [x - w / 2, t - up]], '#452d1d', CLAY, 1, 1.4); seg(x - w / 2 + 6, t - up * 0.5, x + w / 2 - 6, t - up * 0.5, CLAY, 0.4, 0.9); ell(x, t + 1, w * 0.44, 5 + 6 * open); fill(`rgba(255,226,158,${open})`); }
    box(x - w / 2, t, w, h, '#5a3d26', CLAY, 1, 1.6); for (const v of [0.36, 0.7]) seg(x - w / 2, t + h * v, x + w / 2, t + h * v, CLAY, 0.45, 0.9); for (const e of [-1, 1]) box(x + e * (w / 2 - 4) - 4, t - 2, 8, h + 8, '#4a3222', CLAY, 1, 1.3); if (open < 0.98) box(x - w / 2 - 2, t - 6 * (1 - open), w + 4, 6 * (1 - open), '#6b4a30', CLAY, 1 - open, 1.4);
  };
  /** 一棵树：k 长到多大，fruit 果子熟了多少 */
  const tree = (x, y, h, k, fruit, now) => { if (k <= 0.03) return; at(x, y, 0, () => { const z = (h / 150) * k; g.scale(z, z); g.beginPath(); g.moveTo(-16, 4); g.bezierCurveTo(-6, -30, -13, -52, -7, -78); g.lineTo(8, -78); g.bezierCurveTo(13, -50, 5, -28, 20, 4); g.closePath(); fill('#4a3a34'); ink(CLAY, 1, 1.5); for (const [c, d] of [[-62, -112], [60, -116], [-24, -138], [28, -142], [-80, -86], [82, -88]]) { g.beginPath(); g.moveTo(0, -72); g.quadraticCurveTo(c / 2, -92, c, d); ink(CLAY, 0.95, 3); }
    for (let n = 0; n < 96; n++) { const a = n * 2.39996, q = Math.sqrt((n + 0.5) / 96); if (q > 0.25 + k) continue; K.leaf(Math.cos(a) * q * 100, -112 + Math.sin(a) * q * 50, a + Math.sin(now * 0.8 + n) * 0.08, 0.95, LEAF, 0.85); }
    for (let n = 0; n < 17; n++) { const a = n * 2.39996 + 0.7, q = Math.sqrt((n + 0.6) / 17), u = Math.cos(a) * q * 88, v = -106 + Math.sin(a) * q * 40, f = ramp(fruit * 17, n, n + 2.4); if (f < 0.03) continue; haze(u, v, 20 * f, 0.6 * f); ell(u, v, 7 * f, 7.4 * f); fill('#d9a045'); ink(FAIR, 1, 1.1); } }); };
  const reed = (x, y, w, h, write, cols = 3, c = null) => { const rows = Math.max(3, Math.floor((h - 18) / 8)), cw = (w - 24) / cols, all = rows * cols, d = cl(write) * all, i = Math.min(all - 1, Math.floor(d)), px = x - w / 2 + 16 + Math.floor(i / rows) * cw + (cw - 10) * 0.92 * cl(d - i), py = y - h / 2 + 13 + (i % rows) * 8; seg(px + 4, py - 8, px + 19, py - 38, CLAY, 1, 3); path([[px, py], [px + 2, py - 9], [px + 6, py - 7]]); g.closePath(); fill('#241a18'); ink(FAIR, 1, 1); if (c) { haze(px + 21, py - 42, 30, 0.7, c); light(px + 21, py - 42, 6, c, 1); } };
  const gust = (a, now, y0 = 60, y1 = 220) => { if (a <= 0.02) return; for (let n = 0; n < 34; n++) { const t = (now * 0.3 + n * 0.381) % 1, x = lerp(760, -460, t), y = lerp(y0, y1, (n * 0.618) % 1), P = []; for (let m = 0; m <= 8; m++) P.push([x + m * 9, y + Math.sin(m * 0.7 + n + now * 2) * 3]); path(P); ink(n % 3 ? PALE : LAMP, 0.6 * a * Math.sin(Math.PI * t), n % 2 ? 0.9 : 1.6); } };
  /** 羊毛或麻布的长袍，平着叠好：一叠布，看得见一层层的边。底边中点 (x, y) */
  const folded = (x, y, w, h, c, { n = 5, a = 1, line = FAIR, band = null } = {}) => fade(a, () => { for (let k = 0; k < n; k++) { const t = h / n, v = y - (k + 1) * t, d = (k % 2) * 2.4; g.beginPath(); g.roundRect(x - w / 2 + d, v, w - d * 2, t, Math.min(3, t / 2)); fill(c); ink(line, 0.9, 1.1); if (band) seg(x - w / 2 + d + 4, v + t * 0.5, x + w / 2 - d - 4, v + t * 0.5, band, 0.85, 1.2); } });
  /** 空的宝座：高背、坐板、四只脚、前面一块脚踏；底边中点 (x, y) */
  const throne = (x, y, z = 1, a = 1, c = '196,190,250') => fade(a, () => at(x, y, 0, () => { g.scale(z, z); box(-14, -58, 28, 32, '#2a2f58', c, 1, 1.4); for (const v of [-50, -42, -34]) seg(-9, v, 9, v, c, 0.5, 1); for (const e of [-1, 1]) { seg(e * 14, -60, e * 14, -24, c, 1, 2.6); ell(e * 14, -63, 3, 3.4); fill(`rgba(${c},1)`); poly([[e * 19, -20], [e * 14, -20], [e * 15.5, -10], [e * 14, 0], [e * 19, 0], [e * 17.5, -10]], '#2a2f58', c, 1, 1.2); } box(-22, -26, 44, 6, '#2a2f58', c, 1, 1.4); box(-11, -5, 22, 5, '#2a2f58', c, 1, 1.2); }));
  return { ...K, throne, me, far, step, wall, town, prison, chest, tree, reed, gust, folded };
};

export const BEATS = [
  { at: '身上有锁链', set: 'write', dur: 7.5, p: {} },
  { at: '西南部的一座小城', set: 'city', dur: 7.5, p: {} },
  { at: '我们为你们祷告的时候', set: 'thanks', dur: 8, p: {} },
  { at: '为你们存在天上的盼望', set: 'hope', dur: 8, p: {} },
  { at: '在全世界结果子', set: 'vine', dur: 8, p: {} },
  { at: '那里学到的', set: 'learn', dur: 8, p: {} },
  { at: '满有对他旨意的认识', set: 'jars', dur: 8, p: {} },
  { at: '在一切善事上结出果子来', set: 'grow', dur: 8, p: {} },
  { at: '好凡事坚忍', set: 'uphill', dur: 7.5, p: {} },
  { at: '在光明中的产业', set: 'plots', dur: 8, p: {} },
  { at: '脱离了黑暗的权势', set: 'rescue', dur: 8, p: {} },
  { at: '我们得了救赎', set: 'ransom', dur: 8, p: {} },
  { at: '他是那看不见的上帝的形像', set: 'image', dur: 8, p: {} },
  { at: '因为天上的、地上的', set: 'made', dur: 8, p: {} },
  { at: '也在他里面连在一起', set: 'hold', dur: 8, p: {} },
  { at: '他也是身体的头', set: 'lamps', dur: 8, p: {} },
  { at: '从死人中首先复生', set: 'tomb', dur: 8, p: {} },
  { at: '让一切的丰满住在他里面', set: 'lake', dur: 8, p: {} },
  { at: '上的血成就了和平', set: 'peace', dur: 8, p: {} },
  { at: '心思上与他为敌', set: 'apart', dur: 7, p: { open: 0 } },
  { at: '你们已经得以和好了', set: 'apart', dur: 8, p: { open: 1 } },
  { at: '根基稳固、坚定', set: 'base', dur: 8, p: {} },
  { at: '传给天下一切受造的', set: 'coast', dur: 8, p: {} },
  { at: '补满基督患难的缺欠', set: 'suffer', dur: 8, p: {} },
  { at: '交给我的管家职分', set: 'steward', dur: 8, p: {} },
  { at: '历世历代隐藏着的奥秘', set: 'secret', dur: 8, p: {} },
  { at: '就是基督在你们里面', set: 'inside', dur: 8, p: {} },
  { at: '教导每一个人', set: 'ripen', dur: 8, p: {} },
  { at: '我也为此劳苦', set: 'plough', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), apart: { open: 0 } };

const MOTES = scatter(70, 10, 390, 10, 230, 37, 26);
const AGES = scatter(80, -520, 820, 96, 150, 67, 20);

const sets = (K0) => {
  const K = colProps(K0), { g, at, ell, fill, hills, ink, jar, light, moon, palm, path, ring, seg, sky, water, dawn, wheat, haze, ground, scene, fade, poly, box, lamp, table, people, glory, rays, chain, wallRing, cell, papyrus, inkpot, road, flow, voyage, tileHouse, arch, room, cross, openJar, ox, sheep, rock, shade, house, me, far, step, wall, town, prison, chest, tree, reed, gust, roll, letter } = K;
  const lit = (x, y, r, k, c = LAMP) => { light(x, y, r, c, 1 - k); light(x, y, r * 1.08, BRIGHT, k); };
  return {
    write({ s, now, half }) {
      const H = 224, w = cl((s - 0.6) / 6.4) * 0.86; cell(H, { half, slit: [58, 62] }); wallRing(36, 128); haze(236, 160, 170, 0.45, '244,176,96'); papyrus(236, 144, 208, 92, { open: ramp(s, 0, 1), write: w }); if (s > 0.6) reed(236, 144, 208, 92, w); table(236, 204, 214, 40); lamp(322, 202, 0.9, now); inkpot(158, 202, 0.9);
      chain(36, 140, 88, 210, 12); me(94, 204, 9, now); light(74, 238, 6.8, TIM, 1);
    },
    city({ s, now }) {
      sky(1); hills(196, L, R, 0.7); ground(196, 0.4); const k = ramp(s, 0.6, 5.4); haze(200, 6, 200, 0.75 * k); town(200, 210, 1.2, 0.12 + 0.88 * k);
      for (let n = 0; n < 11; n++) { const x = 84 + n * 23.2, e = 128 + ((n * 37) % 80); flow((t) => [lerp(200 + (x - 200) * 0.5, x, t) + Math.sin(t * 6 + n) * 4, lerp(-44, e, t)], now, { n: 5, k, sp: 0.2, ph: n * 0.17, r: 1.7 }); }
      { const A = [], B = []; for (let x = L; x <= R; x += 10) { const y = 240 + Math.sin(x * 0.02) * 7; A.push([x, y]); B.push([x, y + 17]); } path([...A, ...B.reverse()]); g.closePath(); fill('#22386a'); for (let n = 0; n < 4; n++) { path(A.map(([x, y]) => [x, y + n * 5.6])); ink(PALE, n % 3 ? 0.4 : 0.8, n % 3 ? 0.7 : 1.1); } for (let n = 0; n < 30; n++) { const x = L + (((n * 0.618 + now * 0.012) % 1) * (R - L)); seg(x, 246 + Math.sin(x * 0.02) * 7 + (n % 3) * 4, x + 14, 246 + Math.sin((x + 14) * 0.02) * 7 + (n % 3) * 4, LAMP, 0.55, 1); } }
    },
    thanks({ s, now, half }) {
      // 窗外白天黑夜换了好几回，祷告一直没有停
      const H = 226, d = cl(s / 7.4) * 2.72, day = d % 1, up = Math.max(0, Math.sin(day * TAU)); cell(H, { half, slit: null }); wallRing(40, 132); const X = 248, Y = 90, W = 46, V = 40; box(X - W, Y - V, W * 2, V * 2, '#070d20', PALE, 1, 2.2);
      g.save(); g.beginPath(); g.rect(X - W + 1, Y - V + 1, W * 2 - 2, V * 2 - 2); g.clip(); g.fillStyle = `rgba(214,160,96,${0.75 * up})`; g.fillRect(X - W, Y - V, W * 2, V * 2); for (const [a, b] of [[-44, -30], [-14, -38], [24, -26], [48, -36], [-30, 6], [38, 12], [6, 20]]) { ell(X + a, Y + b, 1.4, 1.4); fill(`rgba(${LAMP},${0.9 * (1 - up)})`); } { const t = (day * 2) % 1, x = X - W - 14 + t * (W * 2 + 28), y = Y + 30 - Math.sin(Math.PI * t) * 48; if (day < 0.5) { haze(x, y, 60, 0.8); light(x, y, 12, GOLD, 1); } else { ell(x, y, 11, 11); fill('#e9d7a6'); ell(x + 5, y - 3, 10, 10); fill('#070d20'); } } g.restore(); stoneWin(K, X, Y, W * 2, V * 2);
      const k = ramp(s, 0.4, 2.4); chain(40, 144, 92, 214, 12); me(98, 208, 9.5, now); light(146, 222, 7.4, TIM, 1); for (const [x, y, p] of [[98, 196, 0], [146, 212, 0.4]]) flow((t) => [lerp(x, 228 + p * 40, t), lerp(y, 60, t) - Math.sin(Math.PI * t) * 12 + Math.sin(t * 9 + p) * 4], now, { n: 9, k, sp: 0.18, ph: p });
    },
    hope({ s, now }) {
      const H = 234, k = ramp(s, 0.3, 2.4), q = ramp(s, 2, 5); scene(H, 1, 0.5); chest(200, 100, 124, 36, k, now); for (const [x, y, w] of [[118, 112, 40], [282, 112, 42], [158, 118, 46], [240, 118, 48], [200, 122, 52]]) { ell(x, y, w, w * 0.32); fill('#1a2648'); for (let n = 0; n < 3; n++) { ell(x, y + n * 2, w * (1 - n * 0.16), w * 0.32 * (1 - n * 0.16), 0, 0.15, Math.PI - 0.15); ink(PALE, n ? 0.3 : 0.7, n ? 0.7 : 1.1); } }
      for (const [x, w, h] of [[-110, 60, 46], [-36, 62, 50], [36, 64, 50], [364, 64, 50], [440, 62, 46], [510, 60, 44]]) house(x, H, w, h, 0.4 + 0.6 * q);
      const P = [[92, 236], [136, 244], [180, 236], [224, 245], [268, 236], [312, 244]]; P.forEach(([x, y], n) => { flow((t) => [lerp(200 + (x - 200) * 0.45, x, t), lerp(124, y - 8, t)], now, { n: 5, k: q, sp: 0.24, ph: n * 0.17, r: 1.8 }); lit(x, y, 7, q); if (n && q > 0.6) { const [a, b] = P[n - 1]; fade((q - 0.6) * 2.5, () => { path([[a + 9, b], [(a + x) / 2, (b + y) / 2 + 5], [x - 9, y]]); ink(GOLD, 0.95, 2); }); } }); far(now);
    },
    vine({ s, now }) {
      const H = 238, k = ramp(s, 0.2, 7), reach = 30 + k * 600, f = (x) => 128 + Math.sin(x * 0.021) * 17 + Math.sin(x * 0.051) * 5; scene(H, 1, 0.8); for (const x of [-330, -190, -50, 70, 330, 450, 590, 730]) { seg(x, H + 2, x, f(x) - 6, CLAY, 0.85, 3); }
      for (const [x, w, h] of [[24, 46, 34], [122, 50, 36], [280, 50, 36], [378, 46, 34], [-90, 50, 36], [-250, 50, 36], [500, 50, 36], [650, 50, 36]]) house(x, H, w, h, ramp(reach, Math.abs(x - 200) - 10, Math.abs(x - 200) + 60));
      g.beginPath(); g.moveTo(190, H + 6); g.bezierCurveTo(204, 206, 184, 170, 200, f(200)); ink(CLAY, 1, 8); g.beginPath(); g.moveTo(190, H + 6); g.bezierCurveTo(204, 206, 184, 170, 200, f(200)); ink('96,70,52', 1, 5); const P = []; for (let x = Math.max(L, 200 - reach); x <= Math.min(R, 200 + reach); x += 7) P.push([x, f(x)]); path(P); ink(CLAY, 1, 4.6); path(P); ink('110,80,58', 1, 2.4);
      for (let n = -26; n <= 26; n++) { const x = 200 + n * 23 + 6, d = Math.abs(x - 200), q = ramp(reach, d, d + 36); if (q <= 0) continue; const y = f(x); for (const e of [-1, 1]) K.leaf(x, y, e * (0.9 + 0.3 * Math.sin(n * 2)) + (n % 2 ? Math.PI : 0) + Math.sin(now * 0.8 + n) * 0.07, 1.25 * q, LEAF, 0.95); if (n % 2 === 0) { const j = ramp(reach, d + 26, d + 90); if (j > 0.05) { haze(x + 9, y + 22, 26 * j, 0.5 * j); K.grapes(x + 9, y + 11, 1.05 * j); } } }
      people([[70, 252, 1], [170, 256, 2], [232, 252, 3], [336, 256, 4]], now, 1, 6); far(now);
    },
    learn({ s, now }) {
      const H = 216, k = ramp(s, 2.2, 5), q = ramp(s, 5, 6.4), a = ramp(s, 0.2, 1.8); sky(1); hills(200, L, R, 0.7); ground(200, 0.4); town(72, 214, 0.78, 0.4 + 0.6 * a); road((t) => [lerp(84, 420, t), 240 + Math.sin(t * 4) * 5], () => 12, { n: 22 }); prison(292, 236, 92, 98, now);
      [[24, 246], [50, 236], [104, 250], [128, 238], [70, 258]].forEach(([x, y], n) => { if (k <= 0) flow((t) => [lerp(78, x, t), lerp(240, y, t)], now, { n: 3, k: a, sp: 0.6, ph: n * 0.2 }); lit(x, y, 6, a); }); const x = lerp(78, 268, k); haze(x, 240, 52, 0.6, EPH); light(x, 240 - step(now, k > 0 && k < 1), 9, EPH, 1);
      flow((t) => [lerp(270, 334, t), lerp(230, 180, t) - Math.sin(Math.PI * t) * 26], now, { n: 6, k: q, sp: 0.4, r: 2.2 }); haze(338, 180, 60, 0.6 * q);
    },
    jars({ s, now }) {
      const H = 228; scene(H, 0.9, 0.6); haze(200, -10, 190, 0.8); table(200, 214, 372, 36); [56, 128, 200, 272, 344].forEach((x, n) => { const k = ramp(s, 0.5 + n * 1.1, 2.4 + n * 1.1), p = ramp(s, 0.1 + n * 1.1, 0.8 + n * 1.1); if (p > 0 && k < 1) { seg(x, lerp(-60, 134, 0), x, lerp(-60, 138 + (1 - k) * 60, p), GOLD, 0.35, 8); seg(x, -60, x, lerp(-60, 138 + (1 - k) * 60, p), '255,226,158', 0.95, 2.4); } openJar(x, 212, 80, k, now, n); lit(x, 250, 6.8, k); }); far(now);
    },
    grow({ s, now }) {
      const H = 236, k = ramp(s, 0, 4.4); sky(1 - 0.4 * k); dawn(0.35 * k); hills(H - 2, L, R, 0.8); ground(H); haze(200, 110, 190, 0.5 * k); tree(200, H, 178, lerp(0.16, 1, k), ramp(s, 3.6, 7.4), now); [[52, 246], [84, 238], [116, 250], [284, 250], [316, 238], [348, 246]].forEach(([x, y], n) => lit(x, y, 6.8, ramp(s, 4.4 + n * 0.3, 5.6 + n * 0.3))); far(now);
    },
    uphill({ s, now }) {
      const Y = (x) => 244 - 0.24 * (x + 40), k = ramp(s, 0, 7), p = ramp(s, 1.4, 4.4); sky(0.7); hills(214, L, R, 0.8); poly([[L, 340], [L, Y(L) > 270 ? 270 : Y(L)], [-40, 252], [R, Y(R)], [R, 700], [L, 700]], '#1a2546', LAMP, 0.95, 1.6); g.beginPath(); for (let n = 1; n < 6; n++) { g.moveTo(-60, Y(-60) + n * 13); g.lineTo(R, Y(R) + n * 13); } ink(PALE, 0.18, 0.8);
      for (const x of [-120, 60, 330, 480, 640]) { const y = Y(x) + 2; at(x, y, -0.34 - 0.05 * Math.sin(now * 3 + x), () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(4, -30, 0, -62); ink(CLAY, 1, 3); for (let n = 0; n < 11; n++) K.leaf(0, -26 - n * 4, Math.PI + (n % 2 ? 0.5 : -0.5) + Math.sin(now * 5 + n) * 0.12, 1.4, LEAF, 0.9); }); }
      gust(1, now, 40, 250); haze(210 + 40 * k, 0, 190, 0.8 * p); for (let n = 0; n < 6; n++) { const x = lerp(10, 86, k) + n * 34, y = Y(x) - 10 - step(now + n, k < 1); flow((t) => [lerp(230 + n * 8, x, t), lerp(-50, y - 8, t)], now, { n: 6, k: p, sp: 0.3, ph: n * 0.21, r: 1.9 }); lit(x, y, 7, p); }
    },
    plots({ s, now }) {
      const H = 138, k = ramp(s, 0.2, 2.4); sky(1 - 0.6 * k); dawn(0.8 * k); hills(H, L, R, 0.7); ground(H, 0.6); haze(200, 70, 220, k); rays(200, 74, 26, 52, now, k); light(200, 74, 18, GOLD, k); const X = (u, v) => 200 + (u - 2) * lerp(66, 118, v), Y = (v) => lerp(148, 262, v);
      poly([[X(0, 0), Y(0)], [X(4, 0), Y(0)], [X(4, 1), Y(1)], [X(0, 1), Y(1)]], '#33405c', GOLD, 0.9, 1.4);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + ((c * 3) % 4), q = ramp(s, 1.4 + i * 0.55, 2.8 + i * 0.55), v0 = r / 2, v1 = (r + 1) / 2; poly([[X(c, v0), Y(v0)], [X(c + 1, v0), Y(v0)], [X(c + 1, v1), Y(v1)], [X(c, v1), Y(v1)]], `rgba(214,160,84,${0.12 + 0.4 * q})`, FAIR, 0.8, 1.2); for (let m = 0; m < 6; m++) wheat(X(c + 0.14 + m * 0.145, v0 + 0.16), Y(v0 + 0.2), lerp(11, 24 + r * 7, q), now, 0.95, q > 0.5 ? '238,196,104' : LEAF); const ex = X(c + 0.5, v0 + 0.36), ey = Y(v0 + 0.36); lit(lerp(ex + (c < 2 ? -150 : 150), ex, q), lerp(290, ey, q), 6.4 + r, q); }
      for (let r = 0; r <= 2; r++) for (let c = 0; c <= 4; c++) rock(X(c, r / 2), Y(r / 2) + 4, 11 + r * 2, 10 + r * 2, FAIR, '#3a4570');
    },
    rescue({ s, now }) {
      const H = 230; sky(1); hills(H - 6, L, R, 0.6); ground(H - 4); { const q = g.createLinearGradient(60, 0, 214, 0); q.addColorStop(0, 'rgba(3,4,10,0.92)'); q.addColorStop(1, 'rgba(3,4,10,0)'); g.fillStyle = q; g.fillRect(L, -400, 214 - L, 1100); } haze(330, 130, 210, 0.85); for (let n = 0; n < 9; n++) { const y = 92 + n * 17, P = [], Q = [], e = 150 - (n % 3) * 26; for (let x = L; x <= e; x += 10) { const w = 7 * Math.min(1, (e - x) / 90), v = y + Math.sin(x * 0.022 + n * 1.9 + now * 0.5) * 8; P.push([x, v - w]); Q.push([x, v + w]); } path([...P, ...Q.reverse()]); g.closePath(); fill('rgba(10,4,8,0.8)'); path(P); ink(RED, 0.55, 1.2); }
      for (const [x, w, h] of [[300, 54, 42], [366, 58, 48], [440, 60, 46], [520, 60, 46]]) house(x, H - 4, w, h, 1); K.palm(334, H - 2, 74, 1); arch(212, H, 92, 128, { inside: 'rgba(255,214,140,0.6)' });
      for (let n = 0; n < 8; n++) { const t = ease(cl((s - 0.2 - n * 0.42) / 4)), x = lerp(-10 + (n % 4) * 32, 262 + ((n * 5) % 8) * 17, t), y = lerp(214 + (n % 3) * 18, 236 + (n % 3) * 9, t) - step(now + n, t > 0 && t < 1); lit(x, lerp(y, 226, Math.sin(Math.PI * t) ** 2 * 0.6), 6.6, ramp(x, 190, 250)); }
    },
    ransom({ s, now }) {
      const H = 224; scene(H, 0.7, 0.5); wall(L, H, R - L, 96, { f: '#151e39' }); haze(200, 0, 180, 0.8); glory(200, 34, 15, now); [48, 124, 200, 276, 352].forEach((x, n) => { const o = ramp(s, 0.8 + n * 0.9, 1.8 + n * 0.9), f = ramp(s, 1.6 + n * 0.9, 3.4 + n * 0.9); flow((t) => [lerp(200, x, t), lerp(50, 156, t)], now, { n: 6, k: o, sp: 0.4, ph: n * 0.21, r: 2 }); wallRing(x, 156, 1); haze(x, 158, 26, 0.8 * o); const X = lerp(x + 22, x + 2, f), Y = lerp(206, 246, f); if (o < 1) chain(x, 168, x + 16, 206, 6); else { chain(x, 168, x + 2, 220, 0); chain(x + 2, 222, x + 20, 224, 0); } at(lerp(x + 20, x + 24, o), lerp(206, 222, o), 0, () => { g.beginPath(); g.arc(0, 0, 12, -1.2 + o * 0.45, 4.4 - o * 0.35); ink(IRON, 1, 3); }); lit(X, Y, 7.4, f, '150,166,206'); }); for (const x of [-60, -150, 460, 550]) wallRing(x, 156);
    },
    image({ s, now }) {
      const H = 232, k = ramp(s, 1, 6.6); sky(0.35 + 0.6 * k); fade(0.15 + 0.85 * k, () => { hills(H - 2, L, R, 1); }); ground(H, 0.2 + 0.6 * k); // 看不见的地方，一点一点聚成看得见的一团光；有了它，别的才看得见
      MOTES.forEach(([x, y, t], n) => { const q = ease(cl(k * 1.5 - (n % 10) * 0.05)), a = q * 2.2, dx = (x - 200) * (1 - q), dy = (y - 106) * (1 - q); if (q > 0.97) return; ell(200 + dx * Math.cos(a) - dy * Math.sin(a) * 0.6, 106 + dy * Math.cos(a) + dx * Math.sin(a) * 0.4, 1.7, 1.7); fill(`rgba(255,226,158,${0.16 + 0.75 * q})`); }); haze(200, 106, 40 + 180 * k, 0.95 * k); rays(200, 106, 34, 66, now, ramp(s, 4, 6.8), GOLD, 32); light(200, 106, 4 + 20 * k, GOLD, k);
      const q = ramp(s, 4.6, 7); fade(q, () => { palm(60, H + 2, 84, 1); palm(350, H, 70, 1); house(108, H, 46, 36, 1); house(300, H, 48, 38, 1); }); far(now, 0.4 * q);
    },
    made({ s, now }) {
      const H = 214, O = [200, 118], e = (n) => ramp(s, 0.3 + n * 0.55, 1.7 + n * 0.55), out = (n, x, y, f) => { const q = e(n); if (q > 0.02) { flow((t) => [lerp(O[0], x, t), lerp(O[1], y - 10, t)], now, { n: 5, k: q, sp: 0.35, ph: n * 0.2, r: 1.6, a: 0.8 }); at(lerp(O[0], x, q), lerp(O[1], y, q), 0, () => { g.scale(q, q); f(); }); } };
      sky(ramp(s, 0, 1.4)); fade(ramp(s, 0.2, 2), () => { hills(H, L, R, 1); ground(H, 0.8); }); haze(...O, 170, 0.85); rays(...O, 24, 46, now, 0.9); glory(...O, 15, now); const seat = (x, y) => (n) => out(n, x, y, () => K.throne(0, 0, 0.85, 0.9));
      out(0, 48, 48, () => moon(0, 0, 1, 0)); [[116, 66], [168, 52], [234, 52], [286, 66]].forEach(([x, y], n) => seat(x, y + 4)(1 + n * 0.5)); out(3.6, 60, 222, () => palm(0, 0, 76, 1)); out(4.6, 122, 232, () => house(0, 0, 50, 38, 1)); out(5.4, 208, 238, () => sheep(0, 0, 1.15, now)); out(6.2, 284, 234, () => rock(0, 0, 60, 40, LAMP)); out(7, 346, 236, () => { for (let n = 0; n < 6; n++) wheat(-22 + n * 9, 0, 44, now, 1, '238,196,104'); }); out(7.6, 344, 50, () => { for (const [a, b] of [[-14, -4], [2, -14], [14, 2], [-2, 10], [24, -14]]) light(a, b, 2.6, LAMP, 1); });
    },
    hold({ s, now }) {
      sky(1); const k = ramp(s, 0.6, 5.4), O = [200, 132]; hills(300, L, R, 0.6); haze(...O, 190, 0.5 + 0.4 * k); const T = [() => rock(0, 18, 58, 38, LAMP), () => palm(0, 30, 66, 1), () => house(0, 18, 48, 38, 1), () => jar(0, 22, 46, 1), () => at(0, 10, 0, () => { g.scale(0.5, 0.5); K.ship({ sail: 1 }); }), () => sheep(0, 14, 1.3, now)];
      T.forEach((f, n) => { const a = -Math.PI / 2 + (n + 0.5) * (TAU / 6), d = lerp(1.38, 1, k), x = O[0] + Math.cos(a + (1 - k) * 0.35) * 128 * d, y = O[1] + Math.sin(a + (1 - k) * 0.35) * 88 * d + Math.sin(now * 1.4 + n) * 5 * (1 - k), q = ramp(s, 0.4 + n * 0.5, 2.2 + n * 0.5), sag = 16 * (1 - k); if (q > 0) { const P = []; for (let m = 0; m <= 12 * q; m++) { const t = m / 12; P.push([lerp(O[0], x, t), lerp(O[1], y, t) + Math.sin(Math.PI * t) * sag]); } if (P.length > 1) { path(P); ink(GOLD, 0.3, 6); path(P); ink(BRIGHT, 1, 1.8); } } at(x, y, (1 - k) * (n % 2 ? 0.5 : -0.45), f); }); rays(...O, 22, 38, now, 0.8); glory(...O, 15, now);
    },
    lamps({ s, now }) {
      const H = 246; scene(H, 0.8, 0.5); tileHouse(-90, H, 100, 74, 0.4); tileHouse(490, H, 100, 74, 0.4); room(200, H, 330, 176, { lit: 0, now, hang: false }); const a = ramp(s, 0.1, 1.4), P = [[84, 156], [142, 172], [204, 180], [266, 172], [324, 156], [98, 222], [168, 230], [240, 230], [310, 222]]; haze(200, 110, 200, 0.9 * a);
      P.forEach(([x, y], n) => { const q = ramp(s, 1.2 + n * 0.5, 2.4 + n * 0.5); if (q > 0) { path([[190, 104], [lerp(190, x - 10, q), lerp(104, y - 14, q)]]); ink(GOLD, 0.65, 1.4); } const j = q > 0.95 ? 1 : 0; box(x - 21, y, 42, 5, '#5a4030', CLAY, 1, 1.1); lamp(x + 2, y, 0.72, now, j); }); box(150, 122, 100, 6, '#5a4030', CLAY, 1, 1.3); lamp(206, 122, 1.75, now, Math.max(0.1, a));
    },
    tomb({ s, now }) {
      const H = 232, d = ramp(s, 3.2, 7); sky(1 - 0.7 * d); dawn(0.85 * d); hills(H, L, R, 0.6); poly([[L, H], [L, 150], [-200, 120], [-60, 96], [60, 74], [160, 62], [260, 66], [360, 84], [480, 110], [620, 128], [R, 150], [R, H]], '#1d294b', LAMP, 0.9, 1.5); g.beginPath(); for (let n = 0; n < 44; n++) { const x = L + n * 28.5, y = 150 + ((n * 47) % 70); g.moveTo(x, y); g.lineTo(x + 13, y - 4); g.lineTo(x + 20, y + 3); } ink(PALE, 0.28, 0.9); ground(H);
      const o = ramp(s, 0.4, 3.2), stone = (x, y, r, roll) => at(x, y, roll, () => { poly(Array.from({ length: 30 }, (_, n) => { const t = (n / 30) * TAU, q = r * (0.98 + 0.02 * Math.sin(n * 2.7)); return [Math.cos(t) * q, Math.sin(t) * q]; }), '#36446f', LAMP, 1, 1.6); path([[-r * 0.6, -r * 0.3], [-r * 0.1, -r * 0.1], [r * 0.2, -r * 0.6]]); ink(LAMP, 0.45, 1); path([[-r * 0.1, -r * 0.1], [r * 0.1, r * 0.5]]); ink(LAMP, 0.45, 1); });
      [[62, 0.8], [200, 1], [338, 0.8], [-80, 0.8], [480, 0.8]].forEach(([x, z], n) => { const w = 58 * z, h = 78 * z; box(x - w / 2 - 7, H - h - 8, w + 14, h + 8, '#26335a', LAMP, 0.95, 1.4); box(x - w / 2, H - h, w, h, '#04060d', LAMP, 0.9, 1.2); if (n === 1) { haze(x, H - 38, 90, 0.95 * o); g.fillStyle = `rgba(255,220,150,${0.75 * o})`; g.fillRect(x - w / 2 + 1, H - h + 1, w - 2, h - 2); stone(x + 78 * o, H - 34, 38, o * 2.2); } else { const q = ramp(s, 5.2 + n * 0.2, 7.4); haze(x, H - 32, 60, 0.6 * q); stone(x, H - 31, 34, 0.4 * n); path([[x - 31, H - 56], [x - 20, H - 66], [x, H - 71], [x + 20, H - 66], [x + 31, H - 56]]); ink(BRIGHT, q, 2.6); } });
      const m = ramp(s, 3, 6.2); if (m > 0) { const x = 200 - 46 * m, y = lerp(194, 236, m); haze(x, y, 110, 0.9 * m); light(x, y, 13, GOLD, m); }
    },
    lake({ s, now }) {
      const k = ramp(s, 1.4, 6.8), H = 150; sky(1); hills(H, L, R, 1); poly([[L, H], [-240, 96], [-120, 118], [-30, 58], [40, 100], [104, 38], [168, 92], [216, 60], [276, 100], [330, 44], [404, 104], [500, 66], [620, 118], [R, 92], [R, 700], [L, 700]], '#1a2546', LAMP, 0.85, 1.4); ground(H + 8, 0.2); haze(200, 216, 230, 0.9 * k);
      const E = [200, 214, 158, 40]; ell(...E); fill('#0a1022'); ink(CLAY, 0.95, 1.6); g.save(); ell(E[0], E[1], E[2] - 1, E[3] - 1); g.clip(); { const y = lerp(E[1] + E[3] - 6, E[1] - E[3], k); g.fillStyle = '#d6a64e'; g.fillRect(0, y, 400, 120); seg(20, y, 380, y, BRIGHT, 1 - k, 1.6); for (let n = 0; n < 7; n++) { const v = 252 - n * 11, u = Math.sin(now * 0.5 + n) * 9; if (v > y + 4) for (const [a, b] of [[90, 140], [170, 240], [262, 312]]) seg(a + u + (n % 2) * 18, v, b + u + (n % 2) * 18, v, '255,246,214', 0.7, 1); } } g.restore(); ell(...E); ink(BRIGHT, 0.4 + 0.6 * k, 1.6);
      const F = [[-32, 62, 70, 196], [104, 42, 130, 184], [216, 64, 204, 176], [330, 48, 282, 186], [404, 106, 342, 200]]; F.forEach(([a, b, c, d], n) => { const f = (t) => [lerp(a, c, t) + Math.sin(t * 7 + n) * 3.5 * Math.sin(Math.PI * t), lerp(b, d, t)], j = ramp(s, n * 0.2, 1.8 + n * 0.25), A = [], B = []; for (let m = 0; m <= 22 * j; m++) { const t = m / 22, [x, y] = f(t), w = lerp(1.5, 5, t); A.push([x - w, y]); B.push([x + w, y]); } if (A.length > 1) { path([...A, ...B.slice().reverse()]); g.closePath(); fill('#d6a64e'); path(A); ink(BRIGHT, 0.8, 1.1); path(B); ink(BRIGHT, 0.8, 1.1); } flow(f, now, { n: 7, k: j, sp: 0.35, ph: n * 0.13, r: 1.6, c: '255,248,224' }); }); people([[30, 250, 1], [66, 262, 2], [342, 260, 3], [374, 248, 4]], now, 1, 6);
    },
    peace({ s, now }) {
      const k = ramp(s, 1.8, 5.4), H = 216, G = 40 * (1 - k); sky(1); hills(H, L, R, 0.7); poly([[60, H], [110, 178], [160, 160], [240, 160], [290, 178], [340, H]], '#1d294b', LAMP, 0.85, 1.4); cross(200, 162, 134, { lit: 0.55 * ramp(s, 0.4, 3), now }); g.fillStyle = '#03050b'; g.fillRect(L, H, R - L, 500);
      for (const e of [-1, 1]) { const x = 200 + e * G, j = [0, 7, -5, 8, -3, 5, 0].map((d, n) => [x + d * (e < 0 ? 1 : 1), H + n * 14]); poly([[e < 0 ? L : R, H], ...j, [e < 0 ? L : R, 320]], '#18233f', LAMP, 0.9, 1.5); g.beginPath(); for (let n = 1; n < 6; n++) { g.moveTo(e < 0 ? L : R, H + n * 13); g.lineTo(x + e * 14, H + n * 13); } ink(PALE, 0.16, 0.8); } haze(200, 230, 90, 0.7 * k);
      for (const [x, w, h] of [[30, 54, 40], [96, 48, 34], [304, 48, 34], [370, 54, 40], [-60, 56, 42], [460, 56, 42]]) house(x, H, w, h, 0.15 + 0.85 * k); [[56, 236, 172, 236], [92, 250, 186, 246], [344, 236, 228, 236], [308, 250, 214, 246]].forEach(([a, b, c, d]) => lit(lerp(a, c, k), lerp(b, d, k), 7, k)); const q = ramp(s, 4, 6.6); for (const [x, y] of [[40, 40], [92, 14], [308, 16], [362, 42], [136, -20], [264, -20]]) { flow((t) => [lerp(200, x, t), lerp(62, y, t)], now, { n: 5, k: q, sp: 0.3, ph: x * 0.01, r: 1.6 }); light(x, y, 3 + 1.6 * q, q > 0.5 ? GOLD : LAMP, 0.7 + 0.3 * q); }
    },
    apart({ s, now, p, B }) {
      const H = 234, k = p.open; scene(H, 0.6, 0.5); haze(334, 150, 190, 0.8); rays(334, 150, 26, 50, now, 0.8); glory(334, 150, 17, now); { const q = g.createLinearGradient(100, 0, 214, 0); q.addColorStop(0, `rgba(4,5,12,${0.72 * (1 - k)})`); q.addColorStop(1, 'rgba(4,5,12,0)'); g.fillStyle = q; g.fillRect(L, -400, 214 - L, 1100); }
      const h = 160; wall(196, H + 2, 44, h * (1 - k) * (B.p.open ? 1 : lerp(0.12, 1, ramp(s, 0.3, 5.4))) + 14, { line: LAMP, row: 16, col: 22 }); if (k > 0.05) for (const [x, y] of [[184, 246], [252, 250], [174, 256], [262, 238]]) box(x - 11 * k, y - 12 * k, 22 * k, 12 * k, '#1c2849', LAMP, 0.95, 1.3); [[24, 210], [56, 236], [88, 214], [120, 240], [146, 216], [44, 254], [-40, 220], [-90, 244]].forEach(([x, y], n) => { const q = ease(cl(k * 1.7 - n * 0.09)), X = lerp(B.p.open ? x : x + 58 * (1 - ramp(s, 0.3, 5.4)), 268 + ((n * 3) % 8) * 15, q), Y = lerp(y, 206 + ((n * 5) % 4) * 14, q) - Math.sin(Math.PI * q) * 22; light(X, Y, 7, RED, 1 - q); light(X, Y, 7.4, BRIGHT, q); });
    },
    base({ s, now }) {
      const H = 148, k = ramp(s, 0.1, 3.4), w = ramp(s, 3, 4.6); sky(1 - 0.5 * w); hills(H, L, R, 0.7); g.fillStyle = '#111a33'; g.fillRect(L, H, R - L, 500); seg(L, H, R, H, PALE, 0.9, 1.4); for (let n = 0; n < 50; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = H + 10 + ((n * 41) % 130); if (Math.abs(x - 200) > 100) { ell(x, y, 5, 2.6); ink(PALE, 0.3, 0.9); } } // 房子底下一层层大石头，一直砌到岩石上；风来了，房子不动
      poly([[L, 330], [L, 252], [-100, 246], [60, 250], [340, 248], [500, 254], [R, 248], [R, 330]], '#2c3a68', LAMP, 0.9, 1.5); for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const q = ease(cl(k * 21 - (r * 4 + c))); if (q <= 0) continue; const u = 44, x = 200 - 2 * u - 6 + c * u + (r % 2) * 12, y = 249 - r * 20; haze(x + u / 2, y - 10, 30, 0.6 * (1 - q)); box(x, y - 20 - 30 * (1 - q), u, 20, '#5a4a34', BRIGHT, 1, 1.5); }
      tileHouse(200, H, 156, 86 , ramp(s, 2.6, 4)); for (const [x, z] of [[40, 1], [356, 1], [-70, 1.1], [480, 1.1]]) at(x, H + 2, -0.75 * w - 0.07 * w * Math.sin(now * 5 + x), () => { g.scale(z, z); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(3, -26, 0, -54); ink(CLAY, 1, 2.6); for (let n = 0; n < 10; n++) K.leaf(0, -22 - n * 4, -Math.PI / 2 + (n % 2 ? 0.9 : -0.9) * (1 - w * 0.4) + w * (n % 2 ? -1.4 : 0), 1.3, LEAF, 0.9); }); gust(w, now, 10, 140);
    },
    coast({ s, now }) {
      sky(1); hills(170, L, R, 1); water(1, 6, 0.05, 176); const k = ramp(s, 0.2, 7), x = lerp(14, 330, k); [[44, 178, 0.52, 0], [182, 174, 0.46, 0.34], [326, 178, 0.54, 0.76], [-110, 176, 0.5, 0], [-270, 174, 0.5, 0], [480, 176, 0.5, 0.95], [640, 174, 0.5, 0.95]].forEach(([a, b, z, t], n) => { const q = ramp(k, t, t + 0.14); haze(a, b - 14, 70, 0.8 * q); town(a, b, z, q); flow((u) => [lerp(x, a, u), lerp(196, b - 14, u) - Math.sin(Math.PI * u) * 22], now, { n: 4, k: q * (1 - ramp(k, t + 0.2, t + 0.36)), sp: 0.5 }); });
      voyage(x, 216, 0.95, now, 1); haze(x + 14, 200, 40, 0.8, PAUL); light(x + 14, 200 + Math.sin(now * 1.1) * 1.6, 7, PAUL, 1);
    },
    suffer({ s, now, half }) {
      const H = 228, k = ramp(s, 1, 4.6), q = ramp(s, 4.8, 6.8); cell(H, { half, slit: [52, 58] }); wallRing(26, 130); chain(26, 142, 72, 212, 12); me(82, 206, 10, now); openJar(196, 236, 128, lerp(0.7, 1, k), now, 1); for (let n = 0; n < 6; n++) { const t = (now * 0.55 + n / 6) % 1; if (s < 0.4 || k >= 1) continue; const x = lerp(92, 192, t), y = lerp(196, 106, t) - Math.sin(Math.PI * t) * 46; ell(x, y, 3.4, 4.4); fill(`rgba(${PAUL},${Math.min(1, t * 6)})`); }
      box(272, 112, 540, H - 112, '#1c2646', PALE, 0.9, 1.4); arch(330, H, 100, 116, { inside: `rgba(250,196,110,${0.1 + 0.5 * q})` }); [[300, 246], [326, 238], [352, 250], [378, 240]].forEach(([x, y], n) => { flow((t) => [lerp(204, x, t), lerp(108, y - 8, t) - Math.sin(Math.PI * t) * 34], now, { n: 5, k: q, sp: 0.35, ph: n * 0.21 }); lit(x, y, 7, q); });
    },
    steward({ s, now }) {
      const H = 234; scene(H, 0.7, 0.5); wall(-12, H, 136, 162, { f: '#17213f' }); box(-20, 64, 152, 10, '#2a3966', PALE, 1, 1.3); for (const y of [118, 160, 202]) box(0, y, 112, 6, '#5a4030', CLAY, 1, 1.2); for (let n = 0; n < 4; n++) jar(16 + n * 27, 118, 30, 1); const G = (n) => ramp(s, 0.4 + n * 1.25, 1.7 + n * 1.25); for (let n = 0; n < 6; n++) if (n > 4 || G(n) <= 0) letter(20 + (n % 3) * 36, (n > 2 ? 195 : 153), 30, 0, 0.95);
      let px = 150; for (let n = 0; n < 5; n++) { const x = 186 + n * 46, y = 226 + (n % 2) * 18, q = G(n), t = s - 0.4 - n * 1.25; if (t > 0 && t < 1.25) px = lerp(140, x - 20, Math.sin((t / 1.25) * Math.PI)); if (q > 0) { const X = lerp(116, x, q), Y = lerp(150, y + 15, q) - Math.sin(Math.PI * q) * 24; haze(X, Y, 34, 0.8); letter(X, Y, 30, 0, 0.95); } lit(x, y, 7.4, ramp(q, 0.7, 1)); } me(px, 212, 9.5, now); far(now);
    },
    secret({ s, now }) {
      const H = 236, k = ramp(s, 4, 6.8), a = cl(s / 4.4); scene(H, 0.7, 0.8); // 一代又一代的人从旁边走过去，都不知道那卷起来的是什么；最后它摊开了
      AGES.forEach(([x, y, t], n) => { const X = x + 250 * a + now * 2 * (1 - k), v = 0.75 * (1 - ramp(a, ((n % 7) / 7) * 0.8, ((n % 7) / 7) * 0.8 + 0.25)) + 0.1; ell(X, y - 34, 3, 3); fill(`rgba(${PALE},${v})`); }); haze(200, 186, 60 + 160 * k, 0.25 + 0.75 * k); rays(200, 178, 100, 128, now, k, GOLD, 40); box(104, 210, 192, 12, '#2d3c6a', LAMP, 1, 1.3); box(116, 222, 168, 22, '#26335a', LAMP, 1, 1.3); if (k < 0.05) { letter(200, 199, 84, 0, 1.75); } else papyrus(200, 168, 176, 78, { open: k, write: k }); const q = ramp(s, 5.8, 7.4); [[42, 246], [70, 236], [96, 252], [304, 252], [330, 236], [358, 246]].forEach(([x, y]) => lit(x, y, 7, q)); far(now);
    },
    inside({ s, now }) {
      const H = 212; scene(H, 1, 0.8); const q = (n) => ramp(s, 0.4 + n * 1.2, 2.2 + n * 1.2); [-1, 0, 1, 2, 3, 4].forEach((n) => { const x = 52 + n * 98, k = n < 0 ? 0.6 : n > 3 ? 0.6 : q(n); haze(x, H - 26, 74, 0.8 * k); if (n % 4 === 0) { poly([[x - 44, H], [x - 27, H - 44], [x - 2, H - 62], [x + 26, H - 44], [x + 44, H]], '#3a2f3e', CLAY, 1, 1.5); for (const d of [-18, 18]) seg(x - 2 + d * 0.3, H - 58, x + d * 1.3, H, CLAY, 0.4, 0.9); poly([[x - 12, H], [x - 2, H - 40], [x + 9, H]], k > 0.3 ? `rgba(255,214,140,${k})` : '#0a1020', CLAY, 1, 1.2); } else if (n === 1 || n === -1) house(x, H, 66, 58, k); else if (n === 2) { box(x - 38, H - 66, 76, 66, '#1f2c52', LAMP, 1, 1.3); poly([[x - 45, H - 66], [x, H - 88], [x + 45, H - 66]], '#1f2c52', LAMP, 1, 1.3); for (const d of [-26, 26]) K.column(x + d, H, 12, 54); box(x - 10, H - 40, 20, 40, `rgba(255,214,140,${0.05 + 0.9 * k})`, LAMP, 1, 1.2); } else tileHouse(x, H, 70, 52, k); });
      [[34, 240, 0], [70, 250, 0], [132, 240, 1], [168, 251, 1], [228, 241, 2], [264, 250, 2], [326, 240, 3], [362, 251, 3]].forEach(([x, y, n]) => { const k = q(n); haze(x, y, 40, 0.7 * k); light(x, y, 9.6, LAMP, 0.95); light(x, y, 5.6 * k + 0.1, GOLD, k); }); far(now);
    },
    ripen({ s, now }) {
      const H = 244, k = cl((s - 0.2) / 7), x = lerp(14, 388, k); sky(1 - 0.4 * k); dawn(0.35 * k); hills(210, L, R, 0.8); ground(210, 0.5); for (const [y, h, o] of [[218, 70, 12], [H, 96, 0]]) for (let n = 0; n < 9; n++) { const X = 26 + n * 44 + o, q = ramp(x, X - 6, X + 70), c = q > 0.6 ? '238,196,104' : '150,196,128'; if (q > 0.6) haze(X, y - h * 0.8, 34, 0.55 * q); wheat(X, y, lerp(16, h, q), now, 1, c); wheat(X + 6, y + 1, lerp(12, h * 0.88, q), now + 1, 1, c); if (q < 0.95) for (const e of [-1, 1]) K.leaf(X, y - 4, e > 0 ? -0.6 : Math.PI + 0.6, 1, LEAF, 1 - q); } for (let n = 0; n < 10; n++) for (const [a, b] of [[-410, 0], [430, 1]]) wheat(a + n * 40, H - 6, 70, now, 0.8, b ? '150,196,128' : '238,196,104'); me(x, 262 - step(now, k < 1), 9, now);
    },
    plough({ s, now }) {
      const H = 232, k = ramp(s, 0.2, 7.4), x = lerp(120, 262, k), go = k < 1; sky(0.9); hills(190, L, R, 0.8); ground(190, 0.4); haze(x - 78, 0, 150, 0.9); for (let r = 0; r < 5; r++) { const y = 202 + r * 13, e = r < 2 ? R : r === 2 ? x - 70 : L; if (e <= L) continue; const P = []; for (let u = L; u <= e; u += 10) P.push([u, y + Math.sin(u * 0.3) * 1.6]); path(P); ink(CLAY, 0.8, 5); path(P); ink('52,38,34', 1, 3); }
      ox(x + 40, H, 1.25, go ? now * 4 : 0, {}); seg(x + 6, 196, x - 66, 214, CLAY, 1, 3.4); path([[x - 92, 178], [x - 72, 214], [x - 54, 232]]); ink(CLAY, 1, 4); poly([[x - 66, 220], [x - 46, 234], [x - 62, 235]], '#6a7596', LAMP, 1, 1.2); flow((t) => [lerp(x - 78, x - 96, t) + Math.sin(t * 8) * 6, lerp(-50, 164, t)], now, { n: 16, k: ramp(s, 0.2, 1.8), sp: 0.4, r: 2.4 }); haze(x - 98, 174, 70, 0.7); me(x - 98, 176 - step(now, go), 11, now); far(now, 0.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
