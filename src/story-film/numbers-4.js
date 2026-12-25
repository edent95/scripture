// 《民数记》第 4 章故事版的画面：起营的时候，祭司先把圣物一件件包好，哥辖人才来抬；革顺人抬布，米拉利人抬木架子。
// 亚伦 橙，他的儿子 小一点的橙，利未人 淡紫，摩西 金加一根杖。会幕与器物从 numbers-2.js 的 camp12(K)（连同 exodus-26）来。
// 包好的东西都看得见抬杠，形状方正，不要画成鼓起的布包。数点三族那几刻一点淡紫小光 = 一百人。
//
// ── 后面讲拔营的章可以用 ──  从本文件 import { loadProps }；const Q = loadProps(K);
//   Q.wrap(V, w, d, h, c, q, o)  一块布从上面落下来盖住半长 w、半深 d、高 h 的东西（肘）；c 布的颜色，q 盖了几成
//   Q.rods(V, len, d, z, q, c, only)  两根抬杠穿进来几成，only 1 只画远的那根（在布盖之前画）、-1 只画近的；Q.bearers(V, len, d, z)  杠头四个利未人
//   Q.arkPack(V, now) Q.tablePack Q.lampPack Q.incensePack Q.altarPack  包好的约柜（外面蓝布）、桌子、灯台（在抬架上）、香坛、祭坛（外面都是皮罩）
//   Q.cloths(x, y, k, n)  叠好的幔子和皮；Q.timber(x, y, k, n)  一捆木板横闩；Q.sockets(x, y, k, n)  一堆底座
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { BLUE, BRONZE, LINEN, PURPLE, SCARLET, SILVER } from './exodus-26.js';
import { LEVI } from './numbers-1.js';
import { camp12 } from './numbers-2.js';

const RND = (() => { const r = seeded(404); return Array.from({ length: 900 }, () => r()); })(), HIDE = '190,176,214';
export function loadProps(K) {
  const { g, ell, fill, ink, path, seg } = K, C = camp12(K), { altar, ark, dark, fade, incense, lampstand, levite, quad, shape, table } = C;
  const wrap = (V, w, d, h, c, q, { skirt = 0.8, n = 0 } = {}) => { if (q <= 0.01) return; fade(cl(q * 3), () => {
    const e = 0.05 + n * 0.05, z = (1 - ease(q)) * 1.5, top = h + e + z, W = w + e, D = d + e, lo = top - h * skirt * (0.45 + 0.55 * ease(q)), big = V.k > 18, hem = (F, m) => Array.from({ length: m + 1 }, (_, i) => F(i / m, lo + (i % 2 ? 0.06 : -0.03) + (RND[i + n * 9] - 0.5) * 0.05)), front = (u, zz) => V(lerp(-W, W, u), -D, zz), side = (u, zz) => V(W, lerp(-D, D, u), zz), face = (F, k, m) => { path([F(0, top), F(1, top), ...hem(F, m).reverse()]); g.closePath(); fill(dark(c, k)); ink(c, 1, big ? 1.3 : 0.8); };
    face(side, 0.3, 5); face(front, 0.44, 12); quad([V(-W, -D, top), V(W, -D, top), V(W, D, top), V(-W, D, top)], dark(c, 0.62), c, 1, big ? 1.3 : 0.8);
    g.beginPath(); for (let i = 1; i < 6; i++) { const u = i / 6 + (RND[i + n * 7] - 0.5) * 0.08; g.moveTo(...front(u, top - h * 0.08)); g.lineTo(...front(u + (RND[i] - 0.5) * 0.05, lo + 0.1)); } ink(c, 0.45, big ? 1 : 0.6); }); };
  const rods = (V, len, d, z, q = 1, c = GOLD, only = 0) => { if (q <= 0.01) return; for (const e of [1, -1]) { if (only && e !== only) continue; const s = (1 - ease(q)) * -len * 1.6, a = V(-len + s, e * d, z), b = V(len + s, e * d, z); seg(...a, ...b, '46,28,20', q, V.k * 0.16 + 1.4); seg(...a, ...b, c, q, V.k * 0.13); } };
  const bearers = (V, len, d, z, r = 0.22, a = 1) => { for (const e of [1, -1]) for (const l of [-len, len]) { const [x, y] = V(l, e * d, z); levite(x, y, Math.max(2.4, V.k * r), a); } };
  const frame = (V, w, d, z) => { rods(V, w * 1.7, d * 0.8, z); for (const u of [-1, -0.33, 0.33, 1]) seg(...V(u * w, -d * 0.8, z), ...V(u * w, d * 0.8, z), WOOD, 1, V.k * 0.1 + 0.6); };
  const arkPack = (V, now) => { rods(V, 2.6, 0.95, 0.35, 1, GOLD, 1); wrap(V, 1.28, 0.78, 2.2, BLUE, 1, { n: 2 }); rods(V, 2.6, 0.95, 0.35, 1, GOLD, -1); };
  const tablePack = (V) => { rods(V, 2.1, 0.66, 0.9, 1, GOLD, 1); wrap(V, 1, 0.5, 2.1, HIDE, 1, { n: 2, skirt: 0.7 }); rods(V, 2.1, 0.66, 0.9, 1, GOLD, -1); };
  const lampPack = (V) => { frame(V, 1.5, 0.7, 0.4); wrap(V, 1.4, 0.45, 1.7, HIDE, 1, { n: 2, skirt: 0.66 }); };
  const incensePack = (V) => { rods(V, 1.6, 0.66, 1.1, 1, GOLD, 1); wrap(V, 0.55, 0.52, 2.1, HIDE, 1, { n: 2, skirt: 0.72 }); rods(V, 1.6, 0.66, 1.1, 1, GOLD, -1); };
  const altarPack = (V) => { rods(V, 4.6, 2.9, 1.5, 1, BRONZE, 1); wrap(V, 2.6, 2.6, 3.3, HIDE, 1, { n: 2, skirt: 0.62 }); rods(V, 4.6, 2.9, 1.5, 1, BRONZE, -1); };
  const CL = [['#a49d94', LINEN], ['#28448c', BLUE], ['#3a2f36', '176,158,150'], ['#8c332c', '240,134,108'], ['#544a68', '204,192,226']];
  const cloths = (x, y, k, n = 5) => { for (let m = 0; m < n; m++) { const [c, l] = CL[m % 5], w = (30 - m * 1.6) * k, h = 6.4 * k, Y = y - m * h, o = (RND[m + 60] - 0.5) * 6 * k; shape([[x - w + o, Y], [x - w - 2 * k + o, Y - h * 0.5, x - w + 2 * k + o, Y - h], [x + o, Y - h * 1.14, x + w - 3 * k + o, Y - h * 0.9], [x + w + 3 * k + o, Y - h * 0.4, x + w + o, Y + h * 0.1], [x + o, Y + h * 0.2, x - w + o, Y]]); g.closePath(); fill(c); ink(l, 1, 1.1); shape([[x - w * 0.9 + o, Y - h * 0.45], [x + o, Y - h * 0.6, x + w * 0.9 + o, Y - h * 0.36]]); ink(l, 0.5, 0.8); } for (const u of [-0.45, 0.45]) seg(x + u * 30 * k, y + 1.5 * k, x + u * 28 * k, y - n * 6.4 * k, STRAW, 0.95, 1.6 * k); };
  const timber = (x, y, k, n = 7) => { for (let m = 0; m < n; m++) { const r = m < 4 ? 0 : m < 7 ? 1 : 2, i = r ? (r > 1 ? m - 7 : m - 4) : m, o = (RND[m + 90] - 0.5) * 14 * k, X = x + o, Y = y - r * 7.4 * k + i * 2.6 * k, w = 58 * k; quad([[X - w, Y], [X + w, Y - 3 * k], [X + w, Y - 8 * k], [X - w, Y - 5 * k]], m % 3 ? '#9e742e' : '#b98a3a', '255,226,158', 0.9, 1); } for (const u of [-0.55, 0.5]) seg(x + u * 58 * k, y + 7 * k, x + u * 58 * k, y - 23 * k, STRAW, 1, 2 * k); };
  const sockets = (x, y, k, n = 9) => { for (let m = 0; m < n; m++) { const r = m < 5 ? 0 : 1, i = r ? m - 5 : m, X = x + (i - (r ? 1.5 : 2)) * 15 * k + (RND[m + 130] - 0.5) * 5 * k, Y = y - r * 9 * k, B = m % 3 === 0; quad([[X - 7 * k, Y], [X + 7 * k, Y], [X + 5 * k, Y - 9 * k], [X - 5 * k, Y - 9 * k]], B ? '#92502c' : '#707c96', B ? BRONZE : SILVER, 1, 1.1); ell(X, Y - 9 * k, 3 * k, 1.2 * k); fill('#1a1420'); } };
  /** 铜或金的小器具：0 盘 1 勺 2 叉 3 铲 4 碗。中间在 (x, y) */
  const ware = (n, x, y, k, c = GOLD, rot = 0) => K.at(x, y, rot, () => { g.scale(k, k); const d = dark(c, 0.5); if (n === 0) { ell(0, 0, 15, 5); fill(d); ink(c, 1, 1.3); ell(0, 0, 10, 3); ink(c, 0.7, 0.9); } else if (n === 1) { seg(4, 0, 22, -4, c, 1, 2.4); ell(-3, 1, 8, 4); fill(d); ink(c, 1, 1.3); } else if (n === 2) { seg(-20, 0, 8, 0, c, 1, 2.4); for (const e of [-4, 0, 4]) { shape([[8, 0], [10, e, 20, e]]); ink(c, 1, 1.8); } } else if (n === 3) { seg(-22, 0, 4, 0, c, 1, 2.4); quad([[4, -5], [19, -6], [19, 6], [4, 5]], d, c, 1, 1.3); } else { shape([[-12, -4], [-9, 7, 0, 7], [9, 7, 12, -4]]); g.closePath(); fill(d); ink(c, 1, 1.3); ell(0, -4, 12, 3.4); fill('#1c1420'); ink(c, 1, 1.1); } });
  return { ...C, altarPack, arkPack, bearers, cloths, frame, incensePack, lampPack, rods, sockets, tablePack, timber, ware, wrap };
}

export const BEATS = [
  ['从三十岁以上直到五十岁', 'age', 7.5], ['先数的是哥辖子孙', 'holy', 7],
  ['把遮挡的幔子摘下来', 'veil', 8], ['再加一层皮罩', 'ark', 8], ['摆供饼的桌子', 'table', 8], ['灯台和灯剪', 'lamp', 8], ['烧香的金坛', 'incense', 7], ['供职用的一切器具', 'wares', 7.5], ['先把坛上的灰清掉', 'altar', 8],
  ['哥辖的子孙才可以来抬', 'carry', 8], ['以利亚撒负责管的是', 'oils', 7.5], ['给他们每个人指派', 'assign', 7.5], ['哪怕只是一眨眼的工夫', 'peek', 7.5],
  ['革顺子孙抬的是布', 'gersh', 8], ['连院子的帷幔', 'yard', 7.5], ['米拉利的子孙抬架子', 'merari', 8], ['一件一件按名字指派', 'names', 7.5],
  ['哥辖人有二千七百五十人', 'n1', 7], ['革顺人有二千六百三十人', 'n2', 7], ['米拉利人有三千二百人', 'n3', 7],
  ['合起来一共八千五百八十人', 'sum', 7.5], ['各人扛起自己的那一份', 'go', 9],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, ink, light, path, seg, sky } = K, C = loadProps(K), { altar, altarPack, ark, arkPack, bearers, center, cloths, court, earth, fade, far, frame, frontView, glow, ground, hanging, heap, incense, incensePack, lampPack, lampstand, land, levite, moses, near, one, people, prints, quad, rods, shape, shrine, sockets, spot, table, tablePack, timber, view, ware, wrap } = C;
  const priest = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now);
  /** 一堆炉灰 */
  const ash = (x, y, w, h) => { if (w < 2) return; path(Array.from({ length: 23 }, (_, n) => { const u = n / 22, e = Math.sin(u * Math.PI); return [x - w + u * 2 * w, y - h * e * (0.8 + RND[n + 700] * 0.4)]; })); g.closePath(); fill('#77727c'); ink('206,200,206', 0.9, 1); for (let n = 0; n < 16; n++) { const u = RND[n + 730] * 1.6 - 0.8; ell(x + u * w, y - h * RND[n + 760] * 0.6 * (1 - Math.abs(u)), 1.5, 1); fill(n % 3 ? '#a8a2ac' : '#3a343e'); } };
  /** 帐幕里面：包金的板墙 */
  const room = (y, lit = 0.6) => { g.fillStyle = '#17121f'; g.fillRect(L - 300, -300, R - L + 600, 900); for (let n = -9; n < 17; n++) quad([[n * 52, y], [n * 52 + 50, y], [n * 52 + 50, -60], [n * 52, -60]], n % 2 ? '#5c4020' : '#694925', GOLD, 0.25 + 0.3 * lit, 1.1); for (const v of [50, 124]) { seg(L, y - v, R, y - v, '70,44,18', 1, 7); seg(L, y - v, R, y - v, GOLD, 0.4 + 0.3 * lit, 4); } g.fillStyle = `rgba(14,10,24,${0.55 * (1 - lit)})`; g.fillRect(L - 300, -300, R - L + 600, 900); quad([[L - 60, y], [R + 60, y], [R + 60, 420], [L - 60, 420]], '#2a2130', SAND, 0.5, 1.2); };
  /** 一件器物在屋里被一层层盖好：layers [[颜色, 高, 裙], …]，t0 每层几秒 */
  const pack = (s, now, V, dim, body, layers, rod, dt) => { const rq = ramp(s, 0.6 + layers.length * dt, 1.8 + layers.length * dt); if (rod) rods(V, rod[0], rod[1], rod[2], rq, GOLD, 1); body(); layers.forEach(([c, h, skirt], n) => wrap(V, dim[0], dim[1], h, c, ramp(s, 0.5 + n * dt, 0.5 + (n + 0.8) * dt), { n, skirt })); if (rod) rods(V, rod[0], rod[1], rod[2], rq, GOLD, -1); const i = Math.min(layers.length - 1, Math.max(0, Math.floor((s - 0.5) / dt))), q = ramp(s, 0.5 + i * dt, 0.5 + (i + 0.8) * dt), done = s > 0.6 + layers.length * dt, z = lerp(layers[i][1] + 1.5, layers[i][1], q); for (const e of [-1, 1]) { const [x, y] = V(e * (dim[0] + 0.25), -dim[1], done ? 0.3 : z); priest(x + e * (done ? 34 : 6), y, 7.6, now); } };
  const tally = (list, s, now) => { land(112, 0.36); const X = [[82, 206], [204, 188], [322, 212]], N = [27.5, 26.3, 32]; list.forEach((i, m) => { const last = m === list.length - 1, q = last ? ramp(s, 0.2, 5.4) : 1, [x, y] = X[i]; if (i === 0) arkPack(near({ x, y: y - 40, k: 13 }), now); if (i === 1) cloths(x, y - 34, 0.95); if (i === 2) timber(x, y - 40, 0.66); heap(x, y, i, q, { c: LEVI, n: N[i], k: 1.28, now, from: [x, 280] }); }); moses(200, 258, 1.5); priest(226, 260, 6.4, now); };

  return {
    age: ({ s, now }) => {
      // 大大小小一群利未人；年纪正合适的一个个走到右边，太小的、年长的留在左边
      land(112, 0.44); const N = 30; for (let n = 0; n < N; n++) { const [u, v] = spot(n, N, 5), kind = n % 5, r = kind === 0 ? 2.8 : kind === 1 ? 5 : 6.4, go = kind > 1 ? ramp(s, 0.4 + n * 0.13, 2.4 + n * 0.13) : 0, [a, b] = spot(n, N, 60); levite(lerp(104 + u * 72, 296 + a * 64, go), lerp(204 + v * 36, 206 + b * 34, go), r, kind === 1 ? 0.6 : 0.95); } moses(196, 162, 1.8); priest(224, 168, 7, now);
    },
    holy: ({ s, now }) => {
      // 哥辖人这一群从南边走近帐幕，帐里的圣物亮着
      land(108, 0.3); const V = view({ x: 210, y: 196, k: 8.8 }), q = ramp(s, 0.2, 5); glow(...V(15, 5, 4), 170, 0.4 * q, GOLD); shrine(V, now, { linen: 0, cut: 1, ark: 1, veil: 0.4, table: 1, lamps: 7, incense: 1 }); for (let n = 0; n < 24; n++) { const [u, v] = spot(n, 24, 9); levite(lerp(120, 176, q) + u * 110, lerp(320, 240, q) + v * 20, 4.8); }
    },
    veil: ({ s, now }) => {
      // 隔幔从横杆上放下来，移到约柜上方，落下去盖住它
      room(170, 0.55); const V = near({ x: 200, y: 246, k: 44 }), a = ramp(s, 0.4, 2.8), b = ramp(s, 3, 5.6); glow(200, 170, 160, 0.55 * (1 - 0.6 * b), CORE); ark(V, 0, 0, now, { poles: 0, cover: b > 0.8 ? 0 : 1, shine: 1 - 0.7 * b }); if (s < 3) { const y0 = lerp(-46, -20, a), h = lerp(196, 96, a), w = lerp(268, 170, a); fade(lerp(0.75, 1, a), () => hanging((u, v) => [200 - w / 2 + u * w / 10, y0 + v * h / 10], 10, 9.6, { wings: 1, now, line: 0.9 })); } else { wrap(V, 1.28, 0.78, 2.2, BLUE, b, { n: 0 }); if (b > 0.5) [[2.02, PURPLE], [1.86, SCARLET], [1.7, LINEN], [1.1, SCARLET], [0.94, PURPLE]].forEach(([z, c]) => { seg(...V(-1.31, -0.84, z), ...V(1.31, -0.84, z), c, b, 3); seg(...V(1.34, -0.8, z), ...V(1.34, 0.8, z), c, b * 0.7, 3); }); } for (const e of [-1, 1]) priest(200 + e * lerp(150, 92, b), lerp(lerp(-10, 40, a) + 40, 196, b), 8, now);
    },
    ark: ({ s, now }) => { room(170, 0.45); const V = near({ x: 200, y: 246, k: 44 }); pack(s, now, V, [1.28, 0.78], () => wrap(V, 1.28, 0.78, 2.15, BLUE, 1, { n: 0 }), [[HIDE, 2.24, 0.86], [BLUE, 2.34, 0.8]], [2.8, 0.98, 0.4], 2.4); },
    table: ({ s, now }) => {
      // 桌上铺蓝布，摆好盘、勺、碗和饼，再盖朱红的布，最外面是皮罩
      room(170, 0.55); const V = near({ x: 200, y: 246, k: 58 }), a = ramp(s, 0.3, 1.5), b = ramp(s, 3.4, 4.6), c = ramp(s, 5, 6.2); rods(V, 2.2, 0.68, 0.7, ramp(s, 6.2, 7.6), GOLD, 1); table(V, 0, 0, now, { bread: 0, poles: 0 }); wrap(V, 1, 0.5, 1.56, BLUE, a, { n: 0, skirt: 0.4 }); if (b < 0.95) { [[0, -0.7, 1.4], [4, -0.2, 1.9], [1, 0.35, 2.4], [4, 0.78, 2.8]].forEach(([n, x, t]) => { const q = ramp(s, t, t + 0.6); if (q > 0) ware(n, ...V(x, -0.25, 1.72 + (1 - q) * 0.8), 0.95); }); for (let m = 0; m < 4; m++) { const [x, y] = V(0.05, 0.2, 1.72 + m * 0.1); if (s > 1.2) { ell(x, y, 19, 6); fill('#a8733c'); ink('246,208,140', 1, 1); } } } wrap(V, 1, 0.5, 2.1, SCARLET, b, { n: 1, skirt: 0.46 }); wrap(V, 1, 0.5, 2.18, HIDE, c, { n: 2, skirt: 0.62 }); rods(V, 2.2, 0.68, 0.7, ramp(s, 6.2, 7.6), GOLD, -1); const q = s < 5 ? 0 : ramp(s, 6, 7); for (const e of [-1, 1]) priest(200 + e * lerp(94, 134, q), lerp(120, 190, q), 7.6, now);
    },
    lamp: ({ s, now }) => {
      // 七盏灯灭了，灯台放平在抬架上，蓝布盖住，再放进皮罩里
      const o = 1 - ramp(s, 0.2, 2.2), t = ramp(s, 2.2, 3.4), b = ramp(s, 3.6, 5), c = ramp(s, 5.4, 6.8); room(170, 0.15 + 0.6 * o); const V = near({ x: 200, y: 244, k: 54 }); if (o > 0) glow(200, 110, 180, 0.5 * o, GOLD); frame(V, 1.5, 0.7, 0.4); if (b < 0.95) lampstand(near({ x: 200, y: lerp(226, 222, t), k: 50 }), 0, 0, now, { lit: 7 * o }); wrap(V, 1.42, 0.45, 3, BLUE, b, { n: 0, skirt: 0.84 }); wrap(V, 1.42, 0.45, 3.06, HIDE, c, { n: 2, skirt: 0.7 }); if (s > 2) [[3, 74, 246], [1, 330, 250], [4, 348, 232]].forEach(([n, x, y]) => ware(n, lerp(x, 200, ramp(s, 5, 6)), lerp(y, 200, ramp(s, 5, 6)), 0.9 * (1 - 0.9 * ramp(s, 5.4, 6)))); for (const e of [-1, 1]) priest(200 + e * 112, s < 2.2 ? 78 : lerp(78, 176, t), 7.6, now);
    },
    incense: ({ s, now }) => { room(170, 0.4); const V = near({ x: 200, y: 250, k: 58 }); pack(s, now, V, [0.55, 0.55], () => incense(V, 0, 0, now, { poles: 0, smoke: Math.max(0.01, 1 - ramp(s, 0, 0.8)) }), [[BLUE, 2.25, 0.6], [HIDE, 2.32, 0.74]], [1.9, 0.72, 0.55], 2); },
    wares: ({ s, now }) => {
      // 一件件小器具放到蓝布上，布的四角收起来，盖上皮，放到抬架上
      room(150, 0.5); const V = near({ x: 200, y: 236, k: 46 }), c = ramp(s, 4.4, 5.8); frame(V, 1.9, 1, 0.3); quad([V(-1.9, -1, 0.4), V(1.9, -1, 0.4), V(1.9, 1, 0.4), V(-1.9, 1, 0.4)], C.dark(BLUE, 0.5), BLUE, 1, 1.3); [[0, -1.3, 0.3], [4, -0.6, -0.4], [1, 0, 0.4], [3, 0.3, -0.5], [4, 0.95, 0.35], [2, 1.3, -0.3], [0, 0.55, 0.1]].forEach(([n, x, y], i) => { const q = ramp(s, 0.2 + i * 0.5, 1 + i * 0.5); if (q > 0 && c < 0.95) { const [X, Y] = V(x, y, 0.55); ware(n, X, Y - (1 - q) * 70, 1.05); } }); wrap(V, 1.95, 1.05, 1.05, HIDE, c, { n: 2, skirt: 0.8 }); bearersIn(V, ramp(s, 5.8, 7.2)); if (c < 1) for (const e of [-1, 1]) priest(200 + e * 122, 176, 7.6, now); else for (const e of [-1, 1]) priest(200 + e * 60, 140, 7.6, now);
    },
    altar: ({ s, now }) => {
      // 院子里：灰一铲铲清走，铺紫布，摆上火盆叉铲，最后盖皮，穿上抬杠
      land(110, 0.44); shrine(frontView({ x: 60, y: 148, k: 5.8 }), now, { screen: 1 }); const V = near({ x: 214, y: 246, k: 22 }), a = ramp(s, 2.2, 3.6), c = ramp(s, 5, 6.2); rods(V, 4.6, 2.9, 1.5, ramp(s, 6.2, 7.6), BRONZE, 1); altar(V, 0, 0, now, { poles: 0, fire: 0 }); const left = 1 - ramp(s, 0, 2.2); if (left > 0) { const [x, y] = V(0, 0, 3.1); ash(x, y + 8, 46 * left, 16 * left); ware(3, lerp(330, x + 40, Math.abs(Math.sin(s * 2.2))), y - 10, 1.4, BRONZE, Math.PI); } ash(352, 256, 36 * (1 - left), 22 * (1 - left)); wrap(V, 2.6, 2.6, 3.2, PURPLE, a, { n: 0, skirt: 0.34 }); if (c < 0.95) [[4, -1.6, 0.6], [2, -0.4, -1], [3, 0.8, 0.8], [0, 1.6, -0.8]].forEach(([n, x, y], i) => { const q = ramp(s, 3.3 + i * 0.35, 3.9 + i * 0.35); if (q > 0) { const [X, Y] = V(x, y, 3.5 + (1 - q) * 2); ware(n, X, Y, 1.1, BRONZE); } }); wrap(V, 2.6, 2.6, 3.5, HIDE, c, { n: 2, skirt: 0.5 }); rods(V, 4.6, 2.9, 1.5, ramp(s, 6.2, 7.6), BRONZE, -1); priest(110, 220, 8.6, now); priest(330, 190, 7, now);
    },
    carry: ({ s, now }) => {
      // 都包好了，一字排开；哥辖人从下面走上来，到杠头那里停住，把它们抬起来
      land(104, 0.5); const q = ramp(s, 0.2, 3.6), up = ramp(s, 4.2, 5.8), I = [[64, 158, 15, incensePack, 1.6, 0.66, 1.1], [152, 156, 15, tablePack, 2.1, 0.66, 0.9], [262, 156, 15, lampPack, 2.5, 0.56, 0.4], [344, 172, 6, altarPack, 4.6, 2.9, 1.5], [186, 226, 27, arkPack, 2.6, 0.95, 0.35]]; glow(186, 200, 100, 0.3, GOLD); I.forEach(([x, y, k, f, l, d, z], n) => { const V = near({ x, y: y - up * k * 0.7, k }); f(V, now); for (const e of [1, -1]) for (const u of [-l, l]) { const [X, Y] = V(u, e * d, z); levite(lerp(X + (u > 0 ? 26 : -26), X, q), lerp(300, Y, q), n === 4 ? 6.4 : 4.4); } }); priest(330, 246, 8, now); priest(356, 236, 6.4, now);
    },
    oils: ({ s, now }) => {
      // 以利亚撒身边四样：灯油、香、面粉、膏油，一样样摆到面前
      land(116, 0.34); const q = (n) => ramp(s, 0.3 + n * 1.3, 1.6 + n * 1.3), put = (n, x, f) => { const a = q(n); if (a <= 0) return; glow(x, 214, 46, 0.35 * a, '255,226,150'); fade(a, () => f(x, 238 - (1 - a) * 40)); }; put(0, 84, (x, y) => { C.pot(x, y, 54); C.tongue(x + 40, y - 4, 16, 6, now * 3, 1); shape([[x + 28, y - 4], [x + 32, y + 5, x + 40, y + 5], [x + 50, y + 5, x + 54, y - 5]]); g.closePath(); fill('#7a5634'); ink(GOLD, 1, 1.1); }); put(1, 172, (x, y) => { C.bowl(x, y - 12, 0.6, 1, '214,150,96'); C.smoke(x, y - 26, 60, 12, now, 0.8); }); put(2, 256, (x, y) => C.bowl(x, y - 12, 0.66, 1, '240,230,206')); put(3, 330, (x, y) => C.oilHorn(x - 20, y - 6, 0.8, 0)); glow(206, 166, 60, 0.5, AARON); priest(206, 168, 10, now);
    },
    assign: ({ s, now }) => {
      // 亚伦走过一排利未人，走到谁面前，谁就走到自己要抬的那根杠边
      land(108, 0.4); const G = [[70, 162, 13, incensePack, 1.6, 0.66, 1.1], [170, 160, 13, tablePack, 2.1, 0.66, 0.9], [270, 160, 13, lampPack, 2.5, 0.56, 0.4], [362, 164, 5, altarPack, 4.6, 2.9, 1.5]]; G.forEach(([x, y, k, f, l, d, z], n) => { const V = near({ x, y, k }); f(V, now); [[-l, -d], [l, -d], [-l, d], [l, d]].forEach(([u, v], m) => { const [X, Y] = V(u, v, z), t = 0.4 + n * 1.4 + m * 0.2, q = ramp(s, t, t + 1.3); levite(lerp(x - 34 + m * 19, X, q), lerp(222 + (m % 2) * 7, Y, q), 5); }); }); const k = ramp(s, 0, 5.8); priest(lerp(24, 366, k), 252, 10, now); priest(lerp(-2, 340, k), 258, 6.6, now);
    },
    peek: ({ s, now }) => {
      // 门帘掀开一道缝，里面亮得刺眼；一点淡紫的光走近，马上停住退开，帘子合上
      const o = ramp(s, 0.4, 2) * (1 - ramp(s, 3.6, 5)); land(108, 0.14); const V = frontView({ x: 226, y: 226, k: 15 }), [x, y] = V(30, 2, 0), [, t] = V(30, 2, 9.4); shrine(V, now, { screen: 1 }); if (o > 0.02) { quad([[x - 3, y - 6], [x - 3 + 26 * o, y - 6], [x + 3 + 12 * o, t], [x - 3, t]], `rgb(${CORE})`); glow(x + 10, (y + t) / 2, 150 * o, 0.8 * o, CORE); } const q = ramp(s, 0.2, 2.4) - ramp(s, 3, 6.6) * 1.15; prints((u) => [lerp(20, 146, u), 258], ramp(s, 0.2, 2.4), LEVI, 1.2, 0.09); levite(lerp(20, 146, q), 246, 9); priest(330, 246, 9, now);
    },
    gersh: ({ s, now }) => {
      // 会幕上的皮、罩篷、幔子一层层揭下来，叠好，革顺人两个一组抬走
      land(108, 0.5); const V = view({ x: 268, y: 186, k: 7 }), u = (n) => 1 - ramp(s, 0.2 + n * 1.3, 1.5 + n * 1.3); shrine(V, now, { hide: u(0), ram: u(1), goat: u(2), linen: u(3) }); for (let n = 0; n < 4; n++) { const q = ramp(s, 1.4 + n * 1.3, 4.2 + n * 1.3), a = ramp(s, 1 + n * 1.3, 1.6 + n * 1.3), x = lerp(230, 66 + (n % 2) * 124 + (n > 1 ? 20 : 0), q), y = lerp(196, n > 1 ? 256 : 222, q); if (a <= 0) continue; fade(a, () => { const [c, l] = [['#544a68', '204,192,226'], ['#8c332c', '240,134,108'], ['#3a2f36', '176,158,150'], ['#28448c', BLUE]][n]; seg(x - 50, y - 14, x + 50, y - 14, '46,28,20', 1, 4); seg(x - 50, y - 14, x + 50, y - 14, WOOD, 1, 2.6); for (const [d, h] of [[2, 9], [0, 3], [-1, -3]]) { quad([[x - 28 - d, y - 14], [x + 28 + d, y - 14], [x + 28 + d, y + h], [x - 28 - d, y + h]], c, l, 1, 1.1); } for (const e of [-15, 15]) seg(x + e, y - 15, x + e, y + 9, STRAW, 0.95, 1.6); }); levite(x - 52, y - 14, 5.4, a); levite(x + 52, y - 14, 5.4, a); }
    },
    yard: ({ s, now }) => {
      // 院子的白帷幔一面面收下来，绳子盘好；以他玛在旁边看着
      land(78, 0.5); const V = C.courtView({ y: 176, k: 2.8 }), u = (n) => { const q = 1 - ramp(s, 0.3 + n * 1.2, 2 + n * 1.2); return q < 0.06 ? 0 : q; }; court(V, now, { south: u(0), gate: u(1), east: u(1), north: u(2), west: u(3), inner: () => shrine(V.shift(18, 20), now, { linen: 0, goat: 0, ram: 0, hide: 0 }) }); for (let n = 0; n < 4; n++) { const a = ramp(s, 1.4 + n * 1.2, 2.4 + n * 1.2); if (a > 0) fade(a, () => cloths(58 + n * 62, 250 + (n % 2) * 6, 0.62, 2)); levite(34 + n * 62, 238 + (n % 2) * 6, 5.4); } K.coil(318, 252, 15); priest(356, 236, 8, now);
    },
    merari: ({ s, now }) => {
      // 木板、横闩、柱子拆下来捆好，米拉利人抬着走；底座最重，一堆堆放着
      land(108, 0.46); const V = view({ x: 286, y: 178, k: 6.4 }), d = cl(s / 4.6); if (s < 4) fade(1 - ramp(s, 3, 4), () => shrine(V, now, { south: 20 * (1 - cl(d * 2.2)), bars: 2 * (1 - cl(d * 4)), west: 8 * (1 - cl(d * 2.4 - 1)), north: 20 * (1 - cl(d * 2 - 1)), linen: 0, goat: 0, ram: 0, hide: 0 })); for (let n = 0; n < 2; n++) { const q = ramp(s, 1.6 + n * 1.8, 4.6 + n * 1.8), a = ramp(s, 1.2 + n * 1.8, 1.8 + n * 1.8), x = lerp(270, 96 + n * 40, q), y = lerp(200, 200 + n * 46, q); if (a > 0) fade(a, () => timber(x, y, 0.95)); for (const e of [-1, 1]) { levite(x + e * 66, y - 4, 6, a); levite(x + e * 60, y + 10, 6, a); } } const c = ramp(s, 4, 6); fade(c, () => sockets(312, 244, 1.2)); levite(256, 246, 6, c); levite(366, 246, 6, c);
    },
    names: ({ s, now }) => {
      // 橛子、绳子、底座排在地上，一件配一个人
      land(112, 0.36); const I = [(x, y) => sockets(x, y, 1, 3), (x, y) => { for (let m = 0; m < 4; m++) K.at(x - 15 + m * 10, y, (RND[m] - 0.5) * 0.5, () => { path([[-2.6, -24], [2.6, -24], [1, 4], [0, 7], [-1, 4]]); g.closePath(); fill('#92502c'); ink(BRONZE, 1, 1.1); }); }, (x, y) => K.coil(x, y, 19), (x, y) => { for (let m = 0; m < 3; m++) { seg(x - 26, y - m * 6, x + 26, y - 4 - m * 6, '46,28,20', 1, 6); seg(x - 26, y - m * 6, x + 26, y - 4 - m * 6, m ? GOLD : SILVER, 1, 4); } }, (x, y) => cloths(x, y, 0.62, 2), (x, y) => timber(x, y, 0.44)]; I.forEach((f, n) => { const x = 74 + (n % 3) * 126, y = 168 + Math.floor(n / 3) * 68, q = ramp(s, 0.3 + n * 0.95, 1.7 + n * 0.95); if (q > 0) glow(x, y - 8, 46, 0.4 * q, LEVI); K.at(x, y, 0, () => { g.scale(1.45, 1.45); f(0, 0); }); levite(lerp(n % 2 ? 430 : -40, x + (n % 2 ? -44 : 44), q), lerp(y + 40, y + 12, q), 7); }); priest(352, 138, 8.4, now);
    },
    n1: ({ s, now }) => tally([0], s, now), n2: ({ s, now }) => tally([0, 1], s, now), n3: ({ s, now }) => tally([0, 1, 2], s, now),
    sum: ({ s, now }) => {
      // 三群合成一大片
      land(106, 0.36); const q = ramp(s, 0.8, 5.4); let m0 = 0; glow(200, 200, 180, 0.3 * q, LEVI); [[82, 206, 27], [204, 188, 26], [322, 212, 32]].forEach(([x, y, n], i) => { for (let m = 0; m < n; m++) { const [u, v] = spot(m, n, i * 60), [a, b] = spot(m0++, 86, 200); levite(lerp(x + u * 44, 200 + a * 150, q), lerp(y + v * 20, 196 + b * 48, q), 4.2); } }); moses(176, 258, 1.8); priest(208, 262, 7.4, now);
    },
    go: ({ s, now }) => {
      // 天亮，全都抬上肩：约柜、桌子、灯台、坛，后面是布和木架，排成长长一队往右走
      land(118, 0.62); glow(330, 110, 170, 0.5, '246,190,120'); const m = s * 17 - 50, b = Math.abs(Math.sin(s * 3)) * 1.6, I = [[336, 206, 17, arkPack, 2.6, 0.95, 0.35], [252, 210, 14, tablePack, 2.1, 0.66, 0.9], [170, 208, 14, lampPack, 2.5, 0.56, 0.4], [90, 210, 14, incensePack, 1.6, 0.66, 1.1], [0, 212, 6.4, altarPack, 4.6, 2.9, 1.5]]; I.forEach(([x, y, k, f, l, d, z]) => { const V = near({ x: x - 46 + m, y: y - b, k }); f(V, now); bearers(V, l, d, z, k > 10 ? 0.3 : 0.7); }); [[-90, 0], [-160, 1], [-240, 0]].forEach(([x, w]) => { w ? timber(x + m, 214 - b, 0.6) : cloths(x + m, 214 - b, 0.7, 4); levite(x - 30 + m, 216, 4.6); levite(x + 34 + m, 216, 4.6); }); for (let n = 0; n < 34; n++) levite(-330 + n * 21 + RND[n] * 12 + m, 240 + RND[n + 50] * 20 - Math.abs(Math.sin(s * 3 + n)) * 1.5, 3.8); priest(380, 246, 8, now); moses(356, 250, 1.6);
    },
  };
  function bearersIn(V, q) { for (const e of [1, -1]) for (const l of [-3.1, 3.1]) { const [x, y] = V(l, e * 0.8, 0.3); levite(x + (l > 0 ? 60 : -60) * (1 - q), y + 30 * (1 - q), 7, q); } }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
