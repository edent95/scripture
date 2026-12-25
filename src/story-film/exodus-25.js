// 《出埃及记》第 25 章故事版的画面：乐意献的人、约柜和柜盖、陈设饼的桌子、七枝金灯台。
// 摩西 金加一根杖，以色列人 蓝白。上帝没有样子：只有云和光。基路伯只画两对相对的翅膀，不画脸和身体。
//
// 约柜、桌子、灯台的样子以 exodus-26.js 的 tabernacle(K) 为准（全书只有一个样子）：造好的直接用 T.ark / T.table / T.lampstand。
// 这里的 crafts(K) 只画「怎么造出来」：同一个镜头 T.near、同一套肘数，每一项 0–1，全到 1 时正好就是上面那个样子。别的章不要从这里拿器物。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { covenantProps } from './legacy/exodus-24.js';
import { tabernacle } from './exodus-26.js';
import { props as stock } from './genesis-kit.js';

const RND = (() => { const r = seeded(2503); return Array.from({ length: 1000 }, () => r()); })();
const BLUE = '104,146,238', PURPLE = '178,122,222', SCARLET = '238,100,86', LINEN = '240,232,212', SILVER = '214,226,244', BRONZE = '226,148,90', ACACIA = '204,156,104', GOAT = '176,158,150', LIT = '255,232,170', DARK = '58,38,20';

const crafts = (K, A, T) => {
  const { g, at, ell, fill, ink, path, ring, seg } = K, { fade, glow, quad, shape, tablet } = A, { pole, slab, tone } = T;
  /** 金从左往右包过去 t 成：先画木头的，再在亮光走过的地方画金的 */
  const gild = (V, half, t, draw) => { if (t < 0.99) draw(0); if (t <= 0.01) return; if (t >= 0.99) { draw(1); return; } const k = V.k, [x, y] = V(lerp(-half, half, t), 0, 0); g.save(); g.beginPath(); g.moveTo(x - k * 9, y - k * 5); g.lineTo(x + k * 0.3, y - k * 5); g.lineTo(x - k * 0.2, y + k); g.lineTo(x - k * 9, y + k); g.clip(); draw(1); g.restore(); glow(x, y - k * 0.8, k * 0.9, 0.7 * Math.sin(Math.PI * t), CORE); };
  const grain = (a, b, c, d) => { for (let q = 1; q < 4; q++) seg(lerp(a[0], d[0], q / 4), lerp(a[1], d[1], q / 4), lerp(b[0], c[0], q / 4), lerp(b[1], c[1], q / 4), '40,26,20', 0.55, 1); };
  /** 量尺寸的绳子：一肘一个大结，半肘一个小结，拉开 t 成 */
  const cord = (P, Q, n, t = 1) => { if (t <= 0.01) return; const E = [lerp(P[0], Q[0], t), lerp(P[1], Q[1], t)]; seg(...P, ...E, '70,48,34', 1, 3.6); seg(...P, ...E, STRAW, 1, 2); for (let m = 0; m <= n * 2 + 0.01; m++) { const u = m / (n * 2); if (u > t + 0.01) break; const r = m % 2 ? 2.2 : 4; ell(lerp(P[0], Q[0], u), lerp(P[1], Q[1], u), r, r); fill('#c9a45c'); ink('90,60,36', 1, 1); } };
  const rings = (M, list, r, w, a, up) => fade(a, () => { for (const [l, d, h] of list) { const [x, y] = M(l, d, h + (1 - a) * up); ring(x, y, r, LIT, 1, w); } });

  /** 没有盖的柜：build 木板合起来几成，gold 包金几成，edge 金边，rings、poles 几成，tab 石版放下去几成 */
  const chest = (V, { build = 1, gold = 1, edge = 1, ring: r = 1, poles = 1, tab = 0 } = {}) => {
    const k = V.k, S = 1.5, off = (n) => (1 - ease(cl(build * 5 - n))) * 1.3, vis = (n) => cl((build * 5 - n) * 2.5), o = (1 - poles) * 5, P = (d) => pole(V, d, 0.35, -2.4 - o, 2.4 - o, Math.max(1, k * 0.13), tone(1));
    if (poles > 0.01) P(0.95);
    const F = (n, p, c, t, m) => fade(vis(n), () => { quad(p, c, t[3], 1, S); if (!m) grain(...p); });
    gild(V, 1.5, gold, (m) => { const t = tone(m), a = off(1), b = off(2); F(0, [V(-1.25, -0.75, 0.12), V(1.25, -0.75, 0.12), V(1.25, 0.75, 0.12), V(-1.25, 0.75, 0.12)], t[2], t, m); F(1, [V(-1.25, 0.75 + a, 0.12), V(1.25, 0.75 + a, 0.12), V(1.25, 0.75 + a, 1.5), V(-1.25, 0.75 + a, 1.5)], t[0], t, m); F(2, [V(-1.25 - b, 0.75, 0.12), V(-1.25 - b, -0.75, 0.12), V(-1.25 - b, -0.75, 1.5), V(-1.25 - b, 0.75, 1.5)], t[2], t, m); });
    if (tab > 0.01) fade(cl(tab * 5), () => { const h = lerp(2.3, 0.2, tab), a = V(-0.5, 0.1, h), b = V(0.5, 0.1, h); tablet(a[0], a[1], k * 0.021, 1, -0.05); tablet(b[0], b[1], k * 0.021, 1, 0.04); });
    gild(V, 1.5, gold, (m) => { const t = tone(m), a = off(3), b = off(4); F(3, [V(1.25 + a, -0.75, 0.12), V(1.25 + a, 0.75, 0.12), V(1.25 + a, 0.75, 1.5), V(1.25 + a, -0.75, 1.5)], t[2], t, m); F(4, [V(-1.25, -0.75 - b, 0.12), V(1.25, -0.75 - b, 0.12), V(1.25, -0.75 - b, 1.5), V(-1.25, -0.75 - b, 1.5)], t[0], t, m); if (m) for (const e of [-0.62, 0.62]) quad([V(e - 0.5, -0.75, 0.32), V(e + 0.5, -0.75, 0.32), V(e + 0.5, -0.75, 1.18), V(e - 0.5, -0.75, 1.18)], null, '255,226,158', 0.5, 1); });
    if (edge > 0.01) { const w = Math.max(1, k * 0.06), a = cl(edge * 1.6), b = cl((edge * 1.6 - 1) / 0.6); seg(...V(-1.25, -0.75, 1.42), ...V(lerp(-1.25, 1.25, a), -0.75, 1.42), LIT, 1, w); if (b > 0) seg(...V(1.25, -0.75, 1.42), ...V(1.25, lerp(-0.75, 0.75, b), 1.42), LIT, 0.9, w); if (edge < 0.99) glow(...(b > 0 ? V(1.25, lerp(-0.75, 0.75, b), 1.42) : V(lerp(-1.25, 1.25, a), -0.75, 1.42)), 26, 0.9, CORE); }
    if (poles > 0.01) P(-0.95); if (r > 0.01) rings(V, [[-0.98, -0.85, 0.36], [0.98, -0.85, 0.36]], k * 0.12, k * 0.045, r, 1);
  };
  /** 柜盖：一整块金板，底在 z 高的地方；wings 翅膀从两头打起来几成 */
  const lid = (V, z, wings = 0) => { const k = V.k, Q = (l, d, h) => V(l, d, h + z), t = tone(1); slab(Q, -1.28, 1.28, -0.78, 0.78, 0, 0.16, t, 1, 1.4); if (wings <= 0.01) return; for (const e of [-1, 1]) for (const [d, b] of [[0.3, 0.6], [-0.3, 1]]) { const P = (u, v) => Q(e * (1.12 - (1.12 - u) * lerp(0.3, 1, wings)), d, 0.16 + (v - 0.16) * wings), pts = [], low = []; for (let q = 0; q <= 10; q++) { const w = q / 10; pts.push(P(1.12 - 0.06 * Math.sin(w * Math.PI) - w * w * 0.98, 0.16 + 1.28 * Math.sin(w * Math.PI * 0.62))); } for (let q = 10; q >= 0; q--) { const w = q / 10; low.push(P(1.14 - w * 0.86, 0.16 + 0.62 * Math.sin(w * Math.PI * 0.55) + (q % 2 ? 0.05 : -0.03))); } fade(b, () => { path([...pts, ...low]); g.closePath(); fill(t[0]); ink(LIT, 1, 1.5); for (let q = 2; q < 10; q++) { path([pts[q], low[10 - q]]); ink(LIT, 0.75, k > 80 ? 1.3 : 1); } }); } };
  /** 桌子：build 桌脚立起来、桌面落下来；gold 包金；frame 一掌宽的框从下面贴上来；rings、poles */
  const desk = (V, { build = 1, gold = 1, frame = 1, ring: r = 1, poles = 1 } = {}) => {
    const k = V.k, legs = ease(cl(build * 2)), up = (1 - ease(cl(build * 2 - 1))) * 1.1, o = (1 - poles) * 4, P = (d) => pole(V, d, 1.12, -1.8 - o, 1.8 - o, Math.max(1, k * 0.1), tone(1)), t1 = tone(1); glow(...V(0, 0, 1.2), k * 2.6, 0.3 * gold); if (poles > 0.01) P(0.62);
    gild(V, 1.3, gold, (m) => { const t = tone(m); for (const [l, d] of [[-0.9, 0.4], [0.9, 0.4], [-0.9, -0.4], [0.9, -0.4]]) { const a = V(l, d, 0), b = V(l, d, 1.42 * legs); seg(...a, ...b, '46,28,20', 1, k * 0.15); seg(...a, ...b, m ? GOLD : ACACIA, 1, k * 0.09); } if (frame < 0.99 && build > 0.5) fade(cl(build * 4 - 2), () => { slab(V, -1, 1, -0.5, 0.5, 1.4 + up, 1.5 + up, t, 1, 1.4); if (!m) grain(V(-1, -0.5, 1.5 + up), V(1, -0.5, 1.5 + up), V(1, 0.5, 1.5 + up), V(-1, 0.5, 1.5 + up)); }); });
    if (frame > 0.01) { const h = (1 - frame) * -0.75; if (frame < 0.99) fade(cl(frame * 3), () => { quad([V(1, -0.5, 1.26 + h), V(1, 0.5, 1.26 + h), V(1, 0.5, 1.42 + h), V(1, -0.5, 1.42 + h)], t1[2], LIT, 1, 1.4); quad([V(-1, -0.5, 1.26 + h), V(1, -0.5, 1.26 + h), V(1, -0.5, 1.42 + h), V(-1, -0.5, 1.42 + h)], t1[0], LIT, 1, 1.4); }); else slab(V, -1, 1, -0.5, 0.5, 1.26, 1.5, t1, 1, 1.4); }
    if (gold > 0.99) { seg(...V(-1, -0.5, 1.5), ...V(1, -0.5, 1.5), LIT, 1, k * 0.05); seg(...V(1, -0.5, 1.5), ...V(1, 0.5, 1.5), LIT, 0.9, k * 0.05); }
    if (poles > 0.01) P(-0.62); if (r > 0.01) rings(V, [[-0.85, -0.56, 1.13], [0.85, -0.56, 1.13]], k * 0.09, k * 0.035, r, 0.9);
  };

  const lump = (x, y, k, flat = 0) => at(x, y, 0, () => { g.scale(k * (1 + flat * 0.25), k * (1 - flat * 0.35)); glow(0, -16, 80, 0.45, GOLD); shape([[-34, 0], [-40, -14, -30, -24], [-22, -36, -6, -33], [6, -42, 20, -32], [38, -28, 36, -12], [40, -2, 30, 0], [0, 4, -34, 0]]); g.closePath(); fill('#a87c34'); ink(LIT, 1, 1.6); for (const q of [[[-28, -20], [-14, -24, -8, -14]], [[2, -34], [10, -24, 24, -26]], [[-20, -6], [-4, -12, 10, -5]], [[14, -14], [24, -18, 32, -10]]]) { shape(q); ink(LIT, 0.6, 1.1); } });
  /** 灯台锤出来的过程：grow 一块金 → 底座和干 → 六根枝子；都长好了、杯和灯也有了就是 T.lampstand */
  const rise = (V, grow) => {
    const k = V.k, P = (l, h) => V(l, 0, h), w = k * 0.085, up = ramp(grow, 0.05, 0.4), H = 2.55, t = tone(1); glow(...P(0, 1.2), k * 2.4, 0.25, GOLD);
    if (grow < 0.4) fade(1 - ramp(grow, 0.3, 0.4), () => lump(...P(0, 0), (k / 62) * (1 - 0.4 * ramp(grow, 0.1, 0.4)), ramp(grow, 0, 0.3)));
    const tube = (p) => { path(p.map((q) => P(...q))); ink(DARK, 1, w + 1.8); path(p.map((q) => P(...q))); ink(GOLD, 1, w); };
    fade(cl(up * 3), () => { shape([P(-0.52, 0), [...P(-0.34, 0.2), ...P(-0.08, 0.34)], P(0.08, 0.34), [...P(0.34, 0.2), ...P(0.52, 0)]]); g.closePath(); fill(t[0]); ink(GOLD, 1, 1.5); });
    [1.35, 0.9, 0.45].forEach((r, n) => { const m = ramp(grow, 0.4 + n * 0.18, 0.64 + n * 0.18); if (m > 0.02) for (const e of [-1, 1]) tube(Array.from({ length: 15 }, (_, q) => { const u = (q / 14) * m, a = u * Math.PI * 0.5; return [e * r * Math.sin(a), H - r * 0.98 * Math.cos(a) - 0.12 * (1 - u)]; })); }); if (up > 0.02) tube([[0, 0.3], [0, lerp(0.35, H, up)]]);
  };
  /** 近看一个杏花形的金杯：下面花萼，上面三片花瓣。朝 a 那边开 */
  const cup = (x, y, r, a = 0) => at(x, y, a, () => { for (const e of [-1, 1, 0]) { ell(e * r * 0.62, -r * (0.5 - Math.abs(e) * 0.12), r * 0.42, r * 0.82, e * 0.6); fill(e ? '#b98a3c' : '#d9aa50'); ink('255,240,196', 1, 1.5); seg(e * r * 0.36, r * 0.02, e * r * 0.84, -r * 0.8, '255,240,196', 0.6, 1); } shape([[-r * 0.62, -r * 0.05], [0, r * 0.34, r * 0.62, -r * 0.05], [r * 0.5, r * 0.75, 0, r * 0.8], [-r * 0.5, r * 0.75, -r * 0.62, -r * 0.05]]); g.closePath(); fill('#8a6428'); ink('255,240,196', 1, 1.5); });
  /** 金器：盘、碟、壶、碗、灯芯剪子、灯花盘 */
  const ware = (kind, x, y, k) => at(x, y, 0, () => { g.scale(k, k); const w = 1.3 / Math.sqrt(k), F = (p, c = '#b48a3c') => { shape(p); g.closePath(); fill(c); ink(LIT, 1, w); }, top = (y0, rx, ry, c) => { ell(0, y0, rx, ry); fill(c); ink(LIT, 1, w); };
    if (kind === 'plate') { F([[-19, -4], [-12, 1, 0, 1], [12, 1, 19, -4]]); top(-4, 19, 5, '#d0993d'); ell(0, -4, 13, 3.2); ink('110,78,30', 0.8, 0.8); } else if (kind === 'dish') { F([[-11, -7], [-9, 0, 0, 0], [9, 0, 11, -7]]); top(-7, 11, 3, '#6f5120'); } else if (kind === 'jar') { F([[-4, -29], [-3, -23], [-13, -18, -12, -9], [-9, 0, 0, 0], [9, 0, 12, -9], [13, -18, 3, -23], [6, -28], [9, -31], [2, -30]]); for (const v of [-17, -14]) seg(-10, v, 10, v, '110,78,30', 0.8, 0.8); } else if (kind === 'bowl') { F([[-15, -9], [-13, 1, 0, 1], [13, 1, 15, -9]]); top(-9, 15, 4, '#6f5120'); } else if (kind === 'tray') { F([[-16, -4], [-13, 1, 0, 1], [13, 1, 16, -4]]); top(-4, 16, 4, '#8a6428'); seg(15, -4, 27, -7, LIT, 1, 2.6); } else { const S = () => shape([[-7, -28], [-9, -6, 0, -1], [9, -6, 7, -28]]); S(); ink('70,48,24', 1, 5); S(); ink(LIT, 1, 2.8); } });
  return { chest, cord, cup, desk, lid, lump, rise, ware };
};

export const BEATS = [
  { at: '凡是心里乐意献的人', set: 'gift', dur: 7.5, p: { on: 1 } },
  { at: '要收的礼物是这些', set: 'metal', dur: 7, p: { on: 1 } },
  { at: '还有染成蓝色、紫色、朱红色的线', set: 'yarn', dur: 7, p: { on: 1 } },
  { at: '染红的公羊皮', set: 'skins', dur: 7, p: { on: 1 } },
  { at: '点灯的油', set: 'oil', dur: 7, p: { on: 1 } },
  { at: '我就住在他们中间', set: 'dwell', dur: 7.5, p: { on: 1 } },
  { at: '我怎样指给你看', set: 'pattern', dur: 7.5, p: { on: 1 } },
  { at: '第一件是一个柜', set: 'wood', dur: 8, p: { on: 1 } },
  { at: '你要用纯金把它包起来', set: 'gilded', dur: 7.5, p: { on: 1 } },
  { at: '四只脚上安四个金环', set: 'poles', dur: 7.5, p: { on: 1 } },
  { at: '柜里放什么呢', set: 'inside', dur: 7, p: { on: 1 } },
  { at: '柜的上面要有一个盖', set: 'lid', dur: 7, p: { on: 1 } },
  { at: '柜盖的两头', set: 'wings', dur: 8, p: { on: 1 } },
  { at: '我要在那里同你相会', set: 'meet', dur: 7.5, p: { on: 1 } },
  { at: '第二件是一张桌子', set: 'table', dur: 8, p: { on: 1 } },
  { at: '桌子四围有一圈', set: 'frame', dur: 7.5, p: { on: 1 } },
  { at: '桌上的盘子、碟子', set: 'ware', dur: 7, p: { on: 1 } },
  { at: '你要在桌上摆陈设饼', set: 'bread', dur: 7.5, p: { on: 1 } },
  { at: '第三件是灯台', set: 'beat', dur: 7.5, p: { on: 1 } },
  { at: '灯台两边要伸出六根枝子', set: 'branch', dur: 7.5, p: { on: 1 } },
  { at: '每根枝子上有三个杯', set: 'almond', dur: 8, p: { on: 1 } },
  { at: '你要做灯台的七盏灯', set: 'lamps', dur: 8, p: { on: 1 } },
  { at: '灯芯剪子和盛灯花的盘子', set: 'talent', dur: 7, p: { on: 1 } },
  { at: '照着在山上指给你看的样式', set: 'match', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K, A = covenantProps(K), T = tabernacle(K), C = crafts(K, A, T), { haze } = stock(K);
  const { cloud, desert, earth, fade, far, folk, glow, longTent, moses, one, pot, quad, rock, shape, sinai } = A, near = (x, y, k, o) => T.near({ x, y, k, ...o });
  /** 做工的地方：夜里的营地，一块干净的地 */
  const shop = (hz = 176) => { sky(0.8); far(hz - 28, 0.5); for (const [x, z] of [[-90, 0.8], [18, 0.7], [390, 0.7], [500, 0.8]]) longTent(x, hz - 6, z, 0.3, 0.7); earth(hz, '#2a2333', SAND, 0.5); };
  const room = (c, f, y) => { g.fillStyle = c; g.fillRect(L - 300, -400, R - L + 600, 1100); g.fillStyle = f; g.fillRect(L - 300, y, R - L + 600, 700); seg(L, y, R, y, SAND, 0.4, 1); };
  const hammer = (x, y, k, a = 0, e = 1) => at(x, y, 0, () => { g.scale(k * e, k); g.rotate(a); shape([[-12, 0], [-16, -14, -8, -22], [6, -29, 16, -19], [21, -6, 9, 2], [-2, 5, -12, 0]]); g.closePath(); fill('#5a5470'); ink(PALE, 1, 1.4); for (const q of [0, 4, 8]) seg(-2 + q, -25 + q * 0.4, 3 + q, 1 - q * 0.4, STRAW, 0.9, 1.4); });
  const spark = (x, y, r, n = 7) => { for (let q = 0; q < n; q++) { const a = -Math.PI * ((q + 0.5) / n); seg(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, x + Math.cos(a) * r, y + Math.sin(a) * r, LIT, 0.95, 1.5); } };

  return {
    gift({ s, now }) {
      // 有的人心里亮起来，捧着东西从帐篷里走出来，放到中间的席子上
      sky(1); far(124, 0.6); sinai(200, 126, 150, 88, now, { cloud: 1, fire: 0.4 }); earth(128, '#2a2436', SAND, 0.6); for (const [x, y] of [[-110, 168], [-10, 162], [92, 158], [308, 158], [410, 162], [510, 168]]) longTent(x, y, 0.85, 0.5); quad([[132, 208], [268, 208], [290, 244], [110, 244]], '#5a4640', SAND, 0.9, 1.2); glow(200, 224, 130, 0.5 * ramp(s, 3, 6.5), GOLD);
      for (let n = 0; n < 15; n++) { const t = ramp(s, 0.1 + n * 0.22, 3 + n * 0.25), side = n % 2 ? 1 : -1, a = (n / 15) * TAU, x = lerp(200 + side * (110 + RND[n] * 190), 200 + Math.cos(a) * 112, t), y = lerp(172 + RND[n + 20] * 70, 226 + Math.sin(a) * 30, t), d = ramp(t, 0.85, 1), px = lerp(x + 9, 200 + Math.cos(a) * 52, d), py = lerp(y - 6, 228 + Math.sin(a) * 11, d); haze(x, y, 34, 30, 1.1, GOLD); one(x, y, '255,226,178', 6, 1, now); if (n % 5 === 0) C.ware('dish', px, py, 0.8); else if (n % 5 === 1) { ell(px, py, 7, 4.6); fill(`rgb(${[BLUE, PURPLE, SCARLET][n % 3]})`); ink(LINEN, 1, 0.9); } else if (n % 5 === 2) pot(px, py + 6, 17); else if (n % 5 === 3) ring(px, py, 5, LIT, 1, 2.4); else { seg(px - 11, py + 2, px + 11, py - 2, '60,40,28', 1, 6.4); seg(px - 11, py + 2, px + 11, py - 2, ACACIA, 1, 4.4); } }
    },
    metal({ s, now }) {
      // 三堆：金的镯子耳环，银的碎块，铜的块和铜镜
      sky(0.9); far(118, 0.6); earth(124, '#2a2436', SAND, 0.6); const HAND = [[[34, 184], [128, 178]], [[156, 184], [246, 184]], [[274, 178], [370, 184]]]; for (const q of HAND) for (const [x, y] of q) one(x, y, LAMP, 7, 1, now);
      [[84, 226, GOLD], [200, 238, SILVER], [318, 226, BRONZE]].forEach(([x, y, c], m) => { quad([[x - 46, y - 10], [x + 46, y - 10], [x + 56, y + 14], [x - 56, y + 14]], '#4a3c40', SAND, 0.8, 1); glow(x, y - 20, 80, 0.5 * ramp(s, m * 1.6, 1.6 + m * 1.6), c); for (let n = 0; n < 24; n++) { const t = ramp(s, m * 1.6 + n * 0.09, m * 1.6 + 0.7 + n * 0.09); if (t <= 0) continue; const r = Math.floor(n / 8), u = (n % 8) / 7 - 0.5, h = n % 2, px = lerp(HAND[m][h][0], x + u * (76 - r * 22) + (RND[n + m * 30] - 0.5) * 8, t), py = lerp(HAND[m][h][1], y - 2 - r * 11 - (1 - 4 * u * u) * 6, t) - Math.sin(Math.PI * t) * 16; if (m === 0) { if (n % 3 === 2) { ell(px, py, 5, 4); fill('#b48a3c'); ink(LIT, 1, 1); } else { ell(px, py, 8, 6, RND[n]); ink('90,62,24', 1, 4.6); ell(px, py, 8, 6, RND[n]); ink(LIT, 1, 2.6); } } else at(px, py, RND[n + m * 30 + 9] * 3, () => { quad([[-8, 4], [-7, -4], [1, -6], [8, -2], [6, 5]], m === 1 ? '#9aa6c0' : '#8e5434', c, 1, 1.2); seg(-3, -2, 3, 1, c, 0.6, 0.9); }); } });
    },
    yarn({ s, now }) {
      // 三口染缸：白线放下去，提出来是蓝的、紫的、朱红的；旁边挂着细麻，地上一堆山羊毛
      sky(0.8); far(120, 0.6); earth(126, '#2f2836', SAND, 0.6); seg(-40, 74, 440, 74, '60,40,28', 1, 6); seg(-40, 74, 440, 74, WOOD, 1, 3.6); for (const x of [-34, 434]) seg(x, 70, x, 196, WOOD, 1, 5);
      const hank = (x, y, h, c) => { for (let n = -4; n <= 4; n++) { shape([[x, y], [x + n * 6 + Math.sin(now + n) * 0.8, y + h * 0.5, x + n * 2.6, y + h]]); ink(c, 1, 3); } seg(x - 7, y + 9, x + 7, y + 9, c, 1, 3); };
      [[74, BLUE, '#2c4a94'], [168, PURPLE, '#5c3a86'], [262, SCARLET, '#96343a']].forEach(([x, c, d], m) => { const t = s - m * 1.2, up = ramp(t, 2, 3.6), dip = ramp(t, 0, 1.2) - up, y = 80 + dip * 66, V = () => { A.bowl(x, 214, 0.8, 0); ell(x, 216, 34, 8); fill(d); ink(c, 1, 1.3); }; seg(x, 74, x, y, STRAW, 1, 1.4); V(); g.save(); g.beginPath(); g.rect(x - 60, -100, 120, 318); g.clip(); hank(x, y, 76, t > 1.2 ? c : LINEN); g.restore(); if (up > 0.3) for (let n = 0; n < 3; n++) { const q = (now * 0.8 + n / 3) % 1; ell(x - 6 + n * 6, lerp(y + 80, 212, q * q), 1.6, 2.6); fill(`rgba(${c},${1 - q * 0.4})`); } one(x + 46, 196, LAMP, 6.4, 1, now); });
      hank(342, 80, 78, LINEN); for (let n = 0; n < 34; n++) { const a = RND[n] * TAU, r = Math.sqrt(RND[n + 40]); g.beginPath(); g.arc(350 + Math.cos(a) * r * 34, 236 + Math.sin(a) * r * 14 - (1 - r) * 12, 7, a, a + 3.6); ink(n % 3 ? GOAT : '120,102,98', 1, 1.6); }
    },
    skins({ s, now }) {
      // 旷野里一棵伞形的皂荚树；木头做成板，一块块码起来；架子上绷着染红的公羊皮
      sky(0.6); K.dawn(0.4); desert(150, { n: 14, c: '#352c38' }); at(66, 200, 0, () => { shape([[-6, 0], [-1, -30, -4, -48], [-18, -66, -40, -80]]); ink(ACACIA, 1, 5); for (const q of [[[-3, -44], [8, -68, 30, -82]], [[-2, -40], [0, -62, -6, -84]], [[14, -64], [34, -72, 52, -78]], [[-20, -66], [-38, -70, -58, -76]]]) { shape(q); ink(ACACIA, 1, 3); } for (const [a, b, rx, ry] of [[-42, -84, 32, 10], [36, -86, 34, 10], [-4, -92, 40, 12]]) { ell(a, b, rx, ry); fill('#38604a'); ink('168,206,150', 1, 1.2); for (let n = 0; n < 9; n++) { const u = (n - 4) / 4.6; seg(a + u * rx, b + 2, a + u * rx + 3, b - 5, '168,206,150', 0.6, 0.9); } } });
      for (let n = 0; n < 8; n++) { const t = ramp(s, 0.3 + n * 0.55, 1.5 + n * 0.55); if (t <= 0) continue; const x = lerp(60, 172 + (n % 2) * 6, t), y = lerp(206, 246 - n * 8, t) - Math.sin(Math.PI * t) * 24; quad([[x - 56, y], [x + 50, y - 3], [x + 58, y - 8], [x - 48, y - 5]], '#a0734b', ACACIA, 1, 1); quad([[x - 56, y], [x + 50, y - 3], [x + 50, y + 4], [x - 56, y + 7]], '#6e4b32', ACACIA, 1, 1); }
      const r = ramp(s, 1, 6); at(318, 236, 0, () => { for (const e of [-46, 46]) seg(e, 4, e * 0.96, -124, WOOD, 1, 4); for (const q of [-118, -8]) seg(-52, q, 52, q + 2, WOOD, 1, 3.6); const H = () => { shape([[-20, -110], [-14, -98], [-36, -94, -40, -104], [-38, -84, -24, -78], [-28, -52, -26, -40], [-38, -30, -42, -16], [-26, -18, -16, -26], [0, -18, 16, -26], [28, -18, 42, -16], [38, -30, 26, -40], [28, -52, 24, -78], [38, -84, 40, -104], [34, -94, 14, -98], [20, -110], [0, -102, -20, -110]]); g.closePath(); }; H(); fill('#8a7466'); g.save(); H(); g.clip(); g.fillStyle = '#a03a36'; g.fillRect(-60, -120, 120, 112 * r); for (let n = 0; n < 60; n++) { const a = -40 + RND[n + 100] * 80, b = -106 + RND[n + 170] * 92; seg(a, b, a + 2, b + 5, b < -120 + 112 * r ? '244,150,130' : SAND, 0.6, 0.9); } g.restore(); H(); ink(r > 0.6 ? SCARLET : SAND, 1, 1.5); for (const [a, b, c, d] of [[-40, -104, -46, -112], [40, -104, 46, -112], [-42, -16, -46, -10], [42, -16, 46, -10], [0, -103, 0, -117], [0, -23, 0, -8]]) seg(a, b, c, d, STRAW, 1, 1.3); }); one(258, 214, LAMP, 7.4, 1, now); one(382, 218, LAMP, 7, 1, now);
    },
    oil({ s, now }) {
      // 橄榄油倒进碗里；香料一堆堆；宝石一颗颗嵌进金托
      sky(0.9); far(112, 0.6); earth(118, '#2a2436', SAND, 0.6); const k = ramp(s, 0.4, 3.6); at(112, 142, 0.95, () => pot(0, 20, 54, 1, '#5a4038')); const F = () => shape([[142, 150], [160, 152, 162, 212]]); F(); ink('240,206,104', k, 5); F(); ink('255,240,170', 0.8 * k, 1.6); A.bowl(162, 214, 0.78, 0); ell(162, 216, 34 * Math.max(0.2, k), 8 * Math.max(0.2, k)); fill('#c9a040'); ink('255,236,160', k, 1.4); glow(162, 206, 60, 0.5 * k, GOLD);
      [[40, 240, '#8a4a2c', '236,150,96'], [92, 254, '#b0893c', '250,214,130'], [232, 254, '#6a5a3a', '200,190,120']].forEach(([x, y, c, l], m) => { const h = 24 * ramp(s, m * 0.6, 1.6 + m * 0.6) + 2; A.dish(x, y + 2, 30); shape([[x - 24, y - 1], [x - 8, y - h, x, y - h], [x + 10, y - h * 0.5, x + 24, y - 1], [x, y + 5, x - 24, y - 1]]); g.closePath(); fill(c); ink(l, 1, 1.2); for (let n = 0; n < 12; n++) { const a = x - 14 + RND[n + m * 12] * 28, b = y - 2 - RND[n + m * 12 + 40] * 6; seg(a, b, a + 2, b - 1, l, 0.9, 1.3); } });
      [['#9c3c34', '255,176,150'], ['#2f5a9c', '176,214,255'], ['#3c7a58', '180,240,200'], ['#7a4a96', '224,190,250'], ['#b08a3a', '255,236,170'], ['#8a4a30', '250,190,150']].forEach(([c, l], n) => { const t = ramp(s, 1 + n * 0.75, 2 + n * 0.75), [x, y] = [[272, 176], [326, 164], [376, 182], [300, 212], [348, 216], [384, 240]][n]; ell(x, y, 17, 13); fill('#6f5120'); ink(LIT, 1, 2); ell(x, y, 13, 9.4); fill('#2a1c16'); fade(cl(t * 3), () => { const z = y - lerp(70, 0, t); ell(x, z, 12, 8.8); fill(c); ink(l, 1, 1.2); shape([[x - 7, z - 2], [x - 3, z - 6, x + 4, z - 5]]); ink('255,255,255', 0.8, 1.2); }); });
    },
    dwell({ s, now }) {
      // 营地一圈圈帐篷，中间空着；山上的光下来，停在中间，把四面的帐篷都照暖
      const k = ramp(s, 0.6, 5), y = lerp(40, 196, k); sky(1); far(104, 0.6); sinai(200, 106, 170, 76, now, { cloud: 1, fire: 0.7 * (1 - k) }); earth(108, '#2a2436', SAND, 0.6);
      for (let r = 0; r < 3; r++) for (let n = 0; n < 12 + r * 4; n++) { const a = (n / (12 + r * 4)) * TAU + r * 0.2, px = 200 + Math.cos(a) * (120 + r * 84), py = 190 + Math.sin(a) * (44 + r * 26); if (py < 132 || py > 275) continue; const w = ramp(k, 0.55 + r * 0.12, 0.8 + r * 0.1); longTent(px, py + 6, 0.52 + (py - 130) * 0.0016, 0.2 + 0.8 * w); folk(px - 8, py + 13, 0.5 + 0.5 * w, 3); folk(px + 9, py + 14, 0.5 + 0.5 * w, 3); }
      glow(200, y, lerp(70, 200, k), 0.75, k > 0.5 ? '255,214,150' : CORE); glow(200, y, 44, 1, CORE); glow(200, y, 20, 1, '255,250,236');
    },
    pattern({ s, now }) {
      // 山上的云里，摩西抬头看：光里先后显出柜、桌子、灯台的样子
      sky(1); shape([[L, 262], [-60, 240, 60, 236], [130, 214, 220, 222], [330, 226, 420, 246], [600, 250, R, 262], [R, 400], [L, 400]]); g.closePath(); fill('#1a2446'); ink(PALE, 0.9, 1.4); glow(200, 90, 270, 0.75); for (const [x, y, w, sd] of [[-30, 96, 96, 0], [30, 160, 80, 60], [430, 96, 96, 120], [372, 164, 80, 180], [200, -10, 170, 240], [-160, 120, 120, 300], [560, 120, 120, 360]]) cloud(x, y, w, 34, now, 0.4, 1, 30, sd); glow(200, 96, 160, 0.7, CORE);
      fade(0.8 * ramp(s, 0.2, 1.8), () => T.ark(near(98, 140, 27), 0, 0, now, { shine: 0 })); fade(0.8 * ramp(s, 1.8, 3.4), () => T.table(near(212, 104, 27), 0, 0, now)); fade(0.8 * ramp(s, 3.4, 5.2), () => T.lampstand(near(316, 148, 29), 0, 0, now, { lit: 0 })); moses(200, lerp(228, 204, ramp(s, 0, 6)), 2.1);
    },
    wood({ s, now }) {
      // 皂荚木板一块块合成一个柜；一条打结的绳子量出两肘半长、一肘半高
      shop(); const V = near(196, 224, 60); C.chest(V, { build: ramp(s, 0, 2.5), gold: 0, edge: 0, ring: 0, poles: 0 }); C.cord(V(-1.25, -1.05, 0), V(1.25, -1.05, 0), 2.5, ramp(s, 3.8, 5.6)); C.cord(V(-1.5, -0.75, 0.1), V(-1.5, -0.75, 1.6), 1.5, ramp(s, 5.6, 7.2)); one(50, 226, LAMP, 8, 1, now); one(356, 214, LAMP, 8, 1, now);
    },
    gilded({ s, now }) {
      // 金一路包过去，里面外面都是；再压上一道金边
      const k = cl(s / 5); shop(); glow(200, 190, 190, 0.5 * k, GOLD); C.chest(near(196, 222, 66), { gold: k, edge: ramp(s, 5, 6.8), ring: 0, poles: 0 }); one(lerp(60, 330, k), 256, LAMP, 8, 1, now);
    },
    poles({ s, now }) {
      // 脚上落下金环，两根包金的长杠从左边穿进来；四个人把柜抬起来
      const u = ramp(s, 5, 6.6), y = 228 - u * 22, V = near(198, y, 52); shop(); ell(200, 234, 100, 12); fill('rgba(12,8,18,0.55)'); C.chest(V, { ring: ramp(s, 0.2, 1.6), poles: ramp(s, 1.6, 4.2) }); for (const [l, d] of [[-2.5, 0.95], [2.5, 0.95], [-2.5, -0.95], [2.5, -0.95]]) { const [a, b] = V(l, d, 0.35); one(lerp(a + (l < 0 ? -90 : 90), a, ramp(s, 3.6, 5)), b, LAMP, 8, 1, now); }
    },
    inside({ s, now }) {
      // 从高一点的地方看进柜里：两块石版慢慢放下去，停在柜里
      const k = ramp(s, 0.2, 5); sky(0.9); far(126, 0.4); earth(130, '#241f30', SAND, 0.4); glow(200, 30, 200, 0.6 * (1 - 0.5 * k), CORE); glow(200, 160, 170, 0.5 * k, CORE); C.chest(near(194, 206, 72, { by: 0.5 }), { tab: Math.max(0.02, k) });
    },
    lid({ s, now }) {
      // 一整块金板慢慢落下来，正好和柜一样大
      const k = ramp(s, 0.4, 5.4), V = near(196, 230, 56), z = 1.5 + (1 - k) * 1.5; shop(); C.chest(V, {}); C.lid(V, z, 0); glow(196, 150, 120, 0.5 * ramp(s, 5, 6.6), GOLD); for (const e of [-1, 1]) one(...V(e * 1.62, 0, z + 0.08), LAMP, 8, 1, now);
    },
    wings({ s, now }) {
      // 近看柜盖：两头的金被一锤一锤打起来，长成两对翅膀，弯向中间，相对着
      const k = cl(s / 7), V = near(196, 214, 98), b = Math.abs(Math.sin(now * 5)); room('#151428', '#2a2333', 176); glow(200, 130, 260, 0.35 + 0.2 * k); rock(100, 262, 90, 30, '#4a4662'); rock(306, 262, 90, 30, '#4a4662'); C.lid(V, 0, Math.max(0.06, ease(k))); if (k < 0.98) for (const e of [-1, 1]) { const [x, y] = V(e * 1.3, 0, 0.3 + 1.05 * k); hammer(x + e * 6, y - b * 16, 0.9, -0.3 * b, e); one(x + e * 36, y - 18 - b * 22, LAMP, 8, 1, now); if (b < 0.35) spark(x, y, 20, 5); }
    },
    meet({ s, now }) {
      // 柜盖好了，两对翅膀中间亮起光；摩西站在前面，光一点点传给他
      const k = ramp(s, 0.4, 3.6), mx = lerp(384, 336, ramp(s, 0, 3)); room('#12122a', '#241d2e', 200); glow(146, 116, 330, 0.5 * k); const V = near(140, 216, 52); T.ark(V, 0, 0, now, { shine: k }); const [cx, cy] = V(0, 0, 2.3); glow(cx, cy, 70, 0.95 * k, CORE); moses(mx, 214, 2.4); for (let n = 0; n < 34; n++) { const q = (now * 0.2 + RND[n + 500]) % 1; ell(lerp(cx, mx - 6, q), lerp(cy, 204, q) - Math.sin(Math.PI * q) * (26 + RND[n + 560] * 26), 2.6, 2.6); fill(`rgba(${CORE},${ramp(s, 2.6, 4.4) * Math.sin(Math.PI * q)})`); } glow(mx, 210, 60, 0.6 * ramp(s, 3.6, 5.6), GOLD);
    },
    table({ s, now }) {
      // 四条腿、一块桌面，先是木头，再包上金；绳子量出两肘长、一肘半高
      shop(); const V = near(200, 232, 70); C.desk(V, { build: ramp(s, 0, 2.6), gold: cl((s - 2.8) / 2.4), frame: 0, ring: 0, poles: 0 }); C.cord(V(-1, -0.72, 0), V(1, -0.72, 0), 2, ramp(s, 5.2, 6.4)); C.cord(V(-1.28, -0.5, 0), V(-1.28, -0.5, 1.5), 1.5, ramp(s, 6.2, 7.4)); one(52, 214, LAMP, 8, 1, now); one(352, 224, LAMP, 8, 1, now);
    },
    frame({ s, now }) {
      // 桌面底下贴上一掌宽的框，挨着框落下金环，杠从左边穿进来
      const p = ramp(s, 3.4, 6.4), V = near(200, 234, 76); shop(); if (p < 1) C.desk(V, { frame: ramp(s, 0.1, 1.8), ring: ramp(s, 2, 3.4), poles: p }); else T.table(V, 0, 0, now, { bread: 0 }); for (const d of [0.62, -0.62]) one(...V(-1.9 - (1 - p) * 4, d, 1.12), LAMP, 8, 1, now);
    },
    ware({ s, now }) {
      // 金的盘子、碟子、壶、碗一件件摆上桌
      const V = near(196, 244, 86); room('#151428', '#2a2333', 190); glow(200, 130, 260, 0.45); T.table(V, 0, 0, now, { bread: 0 }); ['plate', 'dish', 'jar', 'bowl'].forEach((w, n) => { const q = ease(cl(s / 1.4 - n)); if (q > 0) fade(q, () => C.ware(w, ...V([-0.68, -0.22, 0.2, 0.66][n], [-0.05, -0.2, 0.05, -0.1][n], 1.51 + (1 - q) * 0.7), 1.7)); });
    },
    bread({ s, now }) {
      // 十二个饼分成两摞，一个个摆上去
      const k = cl(s / 6.4) * 12, V = near(200, 238, 74); room('#14142c', '#2a2333', 190); glow(200, 20, 240, 0.3 + 0.5 * ramp(s, 4.6, 7), CORE); T.table(V, 0, 0, now, { bread: Math.floor(k) }); const e = Math.floor(k) % 2 ? 1 : -1, q = k % 1; if (k < 12) { const [x, y] = V(e * 0.45, 0, 1.56 + Math.floor(Math.floor(k) / 2) * 0.13 + (1 - ease(q)) * 0.7); fade(cl(q * 3), () => { ell(x, y, 25, 8.9); fill('#a8733c'); ink('246,208,140', 1, 1.1); }); } for (const m of [-1, 1]) one(200 + m * (128 - (m === e && k < 12 ? 40 * Math.sin(Math.PI * q) : 0)), 150, LAMP, 8, 1, now);
    },
    beat({ s, now }) {
      // 一整块金放在石头上，锤子一下下打；它变扁、往上长，长出底座和一根干
      const k = cl(s / 6.8), b = Math.abs(Math.sin(now * 4.4)), y = lerp(196, 96, ramp(k, 0.3, 1)); shop(150); rock(200, 256, 170, 32, '#4a4662'); C.rise(near(200, 230, 62), 0.4 * k); if (k < 0.98) { for (const e of [-1, 1]) { const x = 200 + e * lerp(38, 16, k), v = y - (e > 0 ? b : 1 - b) * 26; hammer(x, v, 0.95, 0, e); one(x + e * 34, v - 16, LAMP, 8, 1, now); } if (b < 0.3 || b > 0.8) spark(200, y, 34, 9); } else for (const e of [-1, 1]) one(200 + e * 118, 214 + e * 8, LAMP, 8, 1, now);
    },
    branch({ s, now }) {
      // 从干上一对一对伸出枝子：左三根，右三根
      const k = cl(s / 6.4); shop(150); glow(200, 120, 200, 0.4 * k, GOLD); C.rise(near(200, 250, 76), 0.4 + 0.6 * k); one(48, 232, LAMP, 8, 1, now); one(352, 232, LAMP, 8, 1, now);
    },
    almond({ s, now }) {
      // 左边一枝真的杏花开了；右边金枝子上，照着它一朵朵长出金的杯
      const k = ramp(s, 0, 2.6), c = ramp(s, 1.2, 6.6); sky(0.8); glow(290, 130, 200, 0.4, GOLD); const twig = (q, a, b) => { shape(q); ink('86,62,54', 1, a); shape(q); ink('150,116,100', 1, b); }; twig([[-60, 262], [30, 232, 66, 170], [84, 120, 70, 56]], 9, 4); for (const q of [[[62, 178], [98, 164, 124, 128]], [[74, 130], [44, 112, 30, 78]], [[36, 222], [66, 218, 96, 206]]]) twig(q, 5.6, 2.6);
      [[124, 128, 17], [30, 78, 16], [70, 56, 18], [96, 206, 15], [82, 152, 13], [54, 108, 12]].forEach(([x, y, r], n) => { const o = ramp(k * 1.5 - n * 0.09, 0, 0.9); at(x, y, Math.sin(now + n) * 0.06 + n, () => { for (let m = 0; m < 5; m++) at(0, 0, (m / 5) * TAU, () => { shape([[0, 0], [-r * 0.62 * o, -r * 0.5, -r * 0.2 * o, -r * (0.7 + 0.3 * o)], [0, -r * 0.86, r * 0.2 * o, -r * (0.7 + 0.3 * o)], [r * 0.62 * o, -r * 0.5, 0, 0]]); g.closePath(); fill('#f2dfe4'); ink('236,160,184', 1, 1.1); }); ell(0, 0, r * 0.22, r * 0.22); fill('#c2506e'); for (let m = 0; m < 7; m++) seg(0, 0, Math.cos(m * 0.9) * r * 0.42, Math.sin(m * 0.9) * r * 0.42, '250,206,120', o, 1); }); });
      const Q = (u) => { const t = u * Math.PI * 0.5; return [212 + 150 * Math.sin(t), 236 - 176 * (1 - Math.cos(t)) - 6 * u]; }, P = Array.from({ length: 25 }, (_, n) => Q(n / 24)); path(P); ink(DARK, 1, 14); path(P); ink('216,166,76', 1, 10.4); path(P); ink('255,240,196', 0.7, 2.6); seg(212, 330, 212, -90, DARK, 1, 18); seg(212, 330, 212, -90, '216,166,76', 1, 14); seg(208, 330, 208, -90, '255,240,196', 0.7, 3);
      [0.36, 0.63, 0.88].forEach((u, n) => { const z = ramp(c, n * 0.22, 0.3 + n * 0.22); if (z <= 0.02) return; const a = Q(u - 0.03), b = Q(u + 0.03); C.cup(...Q(u), 23 * z, Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2); }); [[212, 172], [212, 76]].forEach(([x, y], n) => { const z = ramp(c, 0.5 + n * 0.2, 0.8 + n * 0.2); if (z > 0.02) C.cup(x, y, 27 * z); });
    },
    lamps({ s, now }) {
      // 夜里，七盏油灯一盏盏点着，光照亮灯台前面的地
      const k = cl(s / 5.6) * 7, f = k / 7; room('#0d1022', '#1c1728', 186); haze(200, 246, 270, 70, 1.7 * f, '255,206,130'); glow(200, 60, 280, 0.35 * f); T.lampstand(near(200, 236, 76), 0, 0, now, { lit: k });
    },
    talent({ s, now }) {
      // 左边一大块金越来越小，右边的灯台、灯芯剪子、灯花盘一件件出来：都是这一块金
      const k = ramp(s, 0.4, 5.4); shop(150); glow(292, 150, 150, 0.45 * k, GOLD); fade(1 - 0.75 * k, () => C.lump(76, 244, lerp(1.35, 0.6, k), 0)); for (let n = 0; n < 40; n++) { const q = (now * 0.35 + RND[n + 300]) % 1; ell(lerp(92, 280, q), 214 - Math.sin(Math.PI * q) * (40 + RND[n + 340] * 50) + (RND[n + 380] - 0.5) * 30, 2.8, 2.2); fill(`rgba(${LIT},${Math.sin(Math.PI * q) * Math.sin(Math.PI * k)})`); } fade(ramp(k, 0.02, 0.4), () => T.lampstand(near(284, 226, 56), 0, 0, now, { lit: 0 })); [['snuffer', 172, 250, 1.3], ['tray', 212, 252, 1.05], ['tray', 326, 254, 1.05], ['snuffer', 374, 250, 1.3]].forEach(([w, x, y, z], n) => fade(ramp(k, 0.45 + n * 0.12, 0.65 + n * 0.11), () => C.ware(w, x, y, z)));
    },
    match({ s, now }) {
      // 上面是山上看见的样式，下面照着做出来的柜、桌子、灯台一件件对上
      sky(1); far(150, 0.5); earth(156, '#241f32', SAND, 0.5); glow(200, 40, 250, 0.7); for (const [x, y, w, sd] of [[-60, 30, 120, 0], [460, 30, 120, 90], [200, -34, 200, 180], [-200, 60, 120, 260], [610, 60, 120, 330]]) cloud(x, y, w, 32, now, 0.4, 1, 30, sd); glow(200, 56, 150, 0.6, CORE);
      [[(V, o) => T.ark(V, 0, 0, now, { shine: o }), 76], [(V) => T.table(V, 0, 0, now), 206], [(V, o) => T.lampstand(V, 0, 0, now, { lit: 7 * o }), 328]].forEach(([f, x], n) => { fade(0.55, () => f(near(x, 90, 23), 0)); const t = ramp(s, 0.4 + n * 1.7, 2.6 + n * 1.7); fade(t, () => f(near(x, lerp(196, 222, t), 33), n === 2 ? ramp(s, 5.6, 7.4) : t)); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
