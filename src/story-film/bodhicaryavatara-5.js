// 《入菩萨行论》第 5 品（看住自己的心）的画面。没有情节，是一条条讲怎么守：前一半讲为什么只要看住心（大象和绳子、鞋底的皮、漏罐子和贼、
// 门口的守卫），后一半讲怎么待着（像一截木头、像须弥山）、别贪恋身体（一堆东西、一条船）、日常举止和读经。
// 光的说法和前四品一样，写在 bodhicaryavatara-kit.js 开头：寂天 = 小金光，众生 = 蓝白，烦恼 = 没有手脚的圆红团，狱卒 = 带尖刺的红光，
// 讨厌的人 = 淡紫，佛菩萨 = 高处没有样子的白光，他的心 = 金线的圆（第 4 品起）。
// 这一品新加的：心这头大象 = 金线画的象（颂里自己这样比）；心也是一间屋（颂里说「心的门口」），屋顶上挂着那个金圆；
// 正念 = 拿着杖、带着一卷绳子站在门口的金光；正知 = 青白的光，它进了屋，窗就亮；身体 = 一堆东西（颂里的说法），不画人形。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LAND, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '摇摆不定', set: 'guard', dur: 7, p: {} },
  { at: '发狂大象', set: 'loose', dur: 7, p: {} },
  { at: '从四面拴牢', set: 'loose', dur: 7.5, p: { tied: 1 } },
  { at: '老虎、狮子', set: 'beasts', dur: 7.5, p: {} },
  { at: '烧红的铁地板', set: 'forge', dur: 7.5, p: {} },
  { at: '世上还有穷人', set: 'give', dur: 7.5, p: {} },
  { at: '发怒的心', set: 'anger', dur: 7.5, p: {} },
  { at: '鞋底那么大', set: 'leather', dur: 7.5, p: {} },
  { at: '全都是白做', set: 'away', dur: 7, p: {} },
  { at: '安顿好', set: 'away', dur: 7, p: { home: 1 } },
  { at: '乱挤乱撞', set: 'wound', dur: 7, p: {} },
  { at: '山压碎', set: 'crush', dur: 7, p: {} },
  { at: '合起双掌', set: 'door', dur: 7, p: {} },
  { at: '漏罐子', set: 'leak', dur: 7.5, p: {} },
  { at: '一伙强盗', set: 'thief', dur: 7.5, p: {} },
  { at: '什么也挡不住', set: 'seen', dur: 7, p: {} },
  { at: '也不会再走开', set: 'watch', dur: 7.5, p: {} },
  { at: '稳稳待着', set: 'wood', dur: 7, p: {} },
  { at: '目光要一直朝下', set: 'gaze', dur: 7.5, p: {} },
  { at: '大柱子', set: 'post', dur: 7, p: {} },
  { at: '起了贪恋', set: 'still', dur: 7.5, p: {} },
  { at: '须弥山', set: 'sumeru', dur: 7, p: {} },
  { at: '秃鹫拖过来', set: 'vulture', dur: 7.5, p: {} },
  { at: '智慧这把刀', set: 'peel', dur: 7.5, p: {} },
  { at: '一条船', set: 'boat', dur: 7, p: {} },
  { at: '鹭鸟', set: 'heron', dur: 7.5, p: {} },
  { at: '喝进去', set: 'drink', dur: 7.5, p: {} },
  { at: '利落地起来', set: 'sleep', dur: 7.5, p: {} },
  { at: '一遍又一遍地看', set: 'books', dur: 7.5, p: {} },
  { at: '药方', set: 'recite', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { loose: { tied: 0 }, away: { home: 0 } });

const RND = (() => { const r = seeded(613); return Array.from({ length: 700 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的一大片点：[x, 远近 0–1, 先后] */
const FIELD = (() => { const r = seeded(947), out = []; for (let t = 0; t < 9000 && out.length < 110; t++) { const u = r(), x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - u) * 200) > 30)) out.push([x, u, r()]); } return out.sort((a, b) => a[1] - b[1]); })();
const DARK = '27,38,70';

const sets = (K) => {
  const { g, at, clouds, dawn, ell, fill, hills, ink, jar, moon, palm, path, rage, ring, sea, seg, sky, water } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, book, bloom } = tools(K);
  const dash = (d, f) => { g.setLineDash?.(d); f(); g.setLineDash?.([]); };
  /** 寂天：一点小金光，脚下一小片地 */
  const me = (x, y, now, a = 1, r = 4.4) => { ell(x, y + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6 * a, 0.8); pt(x, y, r, GOLD, a, now); };
  /** 烦恼：一团没有手脚的红（和第 4 品一样） */
  const blob = (x, y, r, a = 1) => { if (a <= 0.01 || r <= 0.3) return; glow(x, y, r * 2.3, r * 2.3, RED, 0.4 * a); ell(x, y, r, r * 0.86); fill(`rgba(58,18,26,${cl(a)})`); ink(RED, 0.95 * a, 1.2); g.beginPath(); g.ellipse(x, y, r * 0.55, r * 0.45, 0, Math.PI * 1.1, Math.PI * 1.8); ink(RED, 0.55 * a, 0.7); };
  /** 狱卒、罗刹：不画样子，一团带尖刺的红光 */
  const fiend = (x, y, r, a, now, n) => { if (a <= 0.01 || r <= 0.3) return; glow(x, y, r * 2.6, r * 2.6, RED, 0.5 * a); const pts = []; for (let m = 0; m < 14; m++) { const t = (m / 14) * TAU + now * 0.5 + n, q = m % 2 ? r * 0.62 : r * (1.15 + 0.14 * Math.sin(now * 4 + m + n)); pts.push([x + Math.cos(t) * q, y + Math.sin(t) * q]); } path(pts); g.closePath(); fill(`rgba(46,12,18,${cl(a)})`); ink(RED, a, 1.1); mote(x, y, r * 0.3, RED, a); };
  /** 往上的台阶（学处）：第 i 级的左边在 sx(i)，面在 sy(i + 1)，脚在 base */
  const stairs = (sx, sy, n, base) => { const P = [[sx(0), base]]; for (let i = 0; i < n; i++) P.push([sx(i), sy(i + 1)], [sx(i + 1), sy(i + 1)]); P.push([R, sy(n)], [R, base]); path(P); g.closePath(); fill(WALL); path(P.slice(0, 2 * n + 1)); ink(PALE, 0.8, 1.1); for (let i = 0; i < n; i++) { seg(sx(i + 1) + 6, sy(i) + 4, R, sy(i) + 4, PALE, 0.09, 0.6); for (let m = 1; m < 3; m++) seg(sx(i) + 2, sy(i + 1) + m * 6, sx(i + 1), sy(i + 1) + m * 6, PALE, 0.16, 0.5); } };
  /** 他的心：一个金线的圆 */
  const orb = (X, Y, r, now, a = 1) => { if (a <= 0.01 || r <= 0.5) return; glow(X, Y, r * 1.5, r * 1.5, GOLD, 0.18 * a); ell(X, Y, r, r); fill(`rgba(11,17,36,${cl(a)})`); ink(GOLD, 0.9 * a, 1.4); ring(X, Y, r - 3, GOLD, 0.35 * a, 0.7); const n = Math.max(10, Math.round(r * 0.8)); for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.03; seg(X + Math.cos(t) * (r + 2.5), Y + Math.sin(t) * (r + 2.5), X + Math.cos(t) * (r + 6), Y + Math.sin(t) * (r + 6), GOLD, 0.4 * a, 0.8); } };
  /** 矛：从 (x, y) 朝 t 方向伸出去 len */
  const spear = (x, y, t, len, c, a = 1) => { if (a <= 0.01) return; const ex = x + Math.cos(t) * len, ey = y + Math.sin(t) * len; seg(x, y, ex, ey, c, 0.9 * a, 1.1); path([[ex + Math.cos(t) * 5, ey + Math.sin(t) * 5], [ex + Math.cos(t + 2.4) * 3, ey + Math.sin(t + 2.4) * 3], [ex + Math.cos(t - 2.4) * 3, ey + Math.sin(t - 2.4) * 3]]); g.closePath(); fill(`rgba(${c},${cl(a)})`); };
  /** 粗的一笔，带描边（腿、鼻子、脖子） */
  const thick = (pts, c, w, a = 0.95) => { path(pts); ink(c, a, w + 2.2); path(pts); ink(DARK, 1, w); };
  /** 心这头大象：头朝右，脚在 y=0。mad 发狂（鼻子扬起、腿乱蹬），t 腿的摆动 */
  const elephant = (x, y, k, { c = GOLD, mad = 0, t = 0, flip = 1, a = 1 } = {}) => { if (a <= 0.01) return; at(x, y, 0, () => {
    g.scale(k * flip, k); g.globalAlpha = cl(a);
    const leg = (lx, ph) => { const w = Math.sin(t + ph) * mad, fx = lx + w * 9, fy = -Math.max(0, Math.cos(t + ph)) * 6 * mad; thick([[lx, -26], [lx + w * 3, -12], [fx, fy]], c, 7.5); seg(fx - 3.5, fy, fx + 3.5, fy, c, 0.9, 1.2); };
    leg(-15, 0.6); leg(21, 3.7);
    path(curve(-29, -44, -38, -38, -35 - 4 * mad, -22 + 6 * mad * Math.sin(t), 8)); ink(c, 0.9, 1.4);
    ell(0, -38, 31, 19); fill(`rgb(${DARK})`); ink(c, 0.95, 1.4);
    for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(-16 + n * 9, -38, 4, 15, 0, -0.9, 0.9); ink(c, 0.22, 0.6); }
    leg(-22, 2.2); leg(14, 5.3);
    { const P = curve(42, -46, lerp(52, 66, mad), lerp(-28, -50, mad), lerp(45, 58, mad), lerp(-9, -78, mad), 12); thick(P, c, 5.4); const [ex, ey] = P.at(-1); path(curve(ex, ey, ex + 5, ey + lerp(1, -3, mad), ex + 6, ey - 4, 4)); ink(c, 0.9, 1.2); }
    ell(31, -48, 14, 15); fill(`rgb(${DARK})`); ink(c, 0.95, 1.4);
    path(curve(38, -39, 46, -33, 53, -38 - 3 * mad, 8)); ink(WHITE, 1, 2);
    ell(22, -48, 9 + 3 * mad, 13, -0.15); fill('#243257'); ink(c, 0.95, 1.2); g.beginPath(); g.ellipse(22, -48, 5 + 2 * mad, 8, -0.15, 1.2, 4.6); ink(c, 0.35, 0.6);
    ell(36, -52, 1.2, 1.2); fill(`rgba(${c},1)`);
  }); };
  /** 别的猛兽：0 老虎，1 狮子，2 熊，3 蛇。头朝右，脚在 y=0 */
  const beast = (x, y, k, kind, c, a = 1, flip = 1, t = 0) => { if (a <= 0.01) return; at(x, y, 0, () => {
    g.scale(k * flip, k); g.globalAlpha = cl(a);
    if (kind === 3) { const P = []; for (let m = 0; m <= 14; m++) P.push([-22 + m * 2.4, -2 + Math.sin(m * 0.9 + t) * 3]); P.push([14, -8], [15, -15]); path(P); ink(c, 0.95, 2.4); ell(17, -17, 4, 2.6, -0.4); fill(`rgb(${DARK})`); ink(c, 0.95, 1.1); seg(20, -18, 25, -20, c, 0.9, 0.7); seg(20, -18, 25, -16.5, c, 0.9, 0.7); return; }
    const bear = kind === 2, by = bear ? -14 : -12, hx = bear ? 13 : 16, hy = bear ? -22 : -17;
    for (const lx of [-10, -5, 6, 11]) seg(lx, by + 4, lx + Math.sin(t + lx) * 1.5, 0, c, 0.95, bear ? 3.6 : 2.4);
    if (!bear) { path(curve(-14, by - 2, -24, by - 2, -26, by - 12, 8)); ink(c, 0.95, 1.4); if (kind === 1) { ell(-26, by - 13, 2, 2); fill(`rgba(${c},1)`); } }
    ell(0, by, bear ? 14 : 15, bear ? 9.5 : 6.5); fill(`rgb(${DARK})`); ink(c, 0.95, 1.2);
    if (kind === 0) for (let m = 0; m < 5; m++) seg(-9 + m * 4.4, by - 5.4, -8 + m * 4.4, by + 1, c, 0.8, 1);
    if (kind === 1) for (let m = 0; m < 12; m++) { const q = (m / 12) * TAU; seg(hx + Math.cos(q) * 5, hy + Math.sin(q) * 5, hx + Math.cos(q) * 10, hy + Math.sin(q) * 10, c, 0.9, 1.2); }
    ell(hx, hy, 6, 5.6); fill(`rgb(${DARK})`); ink(c, 0.95, 1.2);
    for (const e of [-1, 1]) { if (bear) { ell(hx + e * 4.4, hy - 5, 2, 2); ink(c, 0.95, 1); } else { path([[hx + e * 4.6 - 1.6, hy - 4], [hx + e * 4.6, hy - 9], [hx + e * 4.6 + 1.6, hy - 4]]); ink(c, 0.95, 1); } }
    seg(hx + 5, hy + 1, hx + 9, hy + 2, c, 0.9, 1.6);
  }); };
  /** 心这间屋：墙脚中点在 (x, y)。win 窗里有多亮（正知在不在） */
  const home = (x, y, k, win) => at(x, y, 0, () => {
    g.scale(k, k);
    g.beginPath(); g.rect(-34, -38, 68, 38); fill(WALL); ink(PALE, 0.85, 1.1);
    for (let m = 1; m < 5; m++) seg(-33, -38 + m * 8, 33, -38 + m * 8, PALE, 0.12, 0.5);
    g.beginPath(); g.moveTo(-44, -35); g.quadraticCurveTo(-24, -66, 0, -70); g.quadraticCurveTo(24, -66, 44, -35); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2);
    for (let n = -6; n <= 6; n++) seg(n * 2.4, -68, n * 6.6, -36, PALE, 0.28, 0.6);
    g.beginPath(); g.moveTo(-9, 0); g.lineTo(-9, -22); g.arc(0, -22, 9, Math.PI, TAU); g.lineTo(9, 0); fill('#060a16'); ink(GOLD, 0.9, 1.1);
    g.beginPath(); g.rect(17, -29, 12, 12); fill('#060a16'); if (win > 0.01) { g.beginPath(); g.rect(17, -29, 12, 12); fill(`rgba(${AQUA},${0.9 * cl(win)})`); } g.beginPath(); g.rect(17, -29, 12, 12); ink(PALE, 0.9, 0.9); seg(23, -29, 23, -17, PALE, 0.6, 0.6);
    seg(-14, 0, 14, 0, GOLD, 0.8, 1.4);
  });
  /** 正念：拿着杖、带着一卷绳子的金光 */
  const keeper = (x, y, now, a = 1) => { if (a <= 0.01) return; seg(x + 7, y + 10, x + 7, y - 19, GOLD, 0.95 * a, 1.5); for (let m = 0; m < 3; m++) { ell(x - 8, y + 8 - m * 2, 5 - m * 0.6, 1.8); ink(GOLD, 0.85 * a, 0.9); } glow(x, y, 15, 15, GOLD, 0.3 * a); pt(x, y, 3.8, GOLD, a, now); };
  /** 一截木头：立着，底边中点在 (x, y) */
  const stump = (x, y, w, h) => { g.beginPath(); g.rect(x - w / 2, y - h, w, h); fill('#3b3014'); ink(GOLD, 0.9, 1.2); for (let m = 0; m < 4; m++) { const lx = x - w / 2 + (w * (m + 0.7)) / 4.4; path([[lx, y - h + 7], [lx + (m % 2 ? 1.5 : -1.5), y - h * 0.5], [lx, y - 3]]); ink(GOLD, 0.3, 0.6); } g.beginPath(); g.ellipse(x, y, w / 2, w * 0.17, 0, 0, Math.PI); fill('#3b3014'); ink(GOLD, 0.9, 1.2); ell(x, y - h, w / 2, w * 0.17); fill('#4a3c1a'); ink(GOLD, 0.95, 1.1); ell(x, y - h, w * 0.3, w * 0.1); ink(GOLD, 0.5, 0.6); ell(x, y - h, w * 0.12, w * 0.04); ink(GOLD, 0.5, 0.6); };
  /** 身体：一堆东西。底边中点在原点 */
  const heapPath = () => { g.beginPath(); g.moveTo(-28, 0); g.bezierCurveTo(-30, -9, -24, -17, -12, -19); g.bezierCurveTo(-4, -25, 10, -24, 16, -17); g.bezierCurveTo(26, -14, 30, -7, 28, 0); g.closePath(); };
  const heap = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); heapPath(); fill('#1c2748'); ink(PALE, 0.9 * a, 1.1); for (const [x0, y0, x1, y1] of [[-20, -3, -14, -16], [18, -2, 20, -13]]) { path(curve(x0, y0, (x0 + x1) / 2 - 3, (y0 + y1) / 2, x1, y1, 6)); ink(PALE, 0.35 * a, 0.6); } for (const [x0, y0, x1, y1] of [[-17, -6, -2, -15], [2, -19, 15, -8], [-6, -4, 14, -3], [-22, -14, -34, -24], [20, -12, 33, -21]]) { seg(x0, y0, x1, y1, FOOD, 0.9 * a, 2); for (const [ex, ey] of [[x0, y0], [x1, y1]]) for (const o of [-1.3, 1.3]) { ell(ex + o * (y1 - y0) / 14, ey - o * (x1 - x0) / 14, 1.5, 1.5); fill(`rgba(${FOOD},${0.9 * a})`); } } });
  /** 秃鹫：站着，头朝右，脚在 y=0。peck 低头去扯 */
  const vulture = (x, y, k, flip, peck) => at(x, y, 0, () => {
    g.scale(k * flip, k);
    for (const e of [-3, 3]) { seg(e, -9, e, 0, PALE, 0.9, 1.2); seg(e, 0, e + 4, 0, PALE, 0.9, 1); }
    ell(-1, -20, 9, 14, 0.5); fill('#17233f'); ink(PALE, 0.95, 1.2);
    path(curve(-3, -31, -13, -18, -6, -7, 8)); ink(PALE, 0.6, 0.8); path(curve(1, -30, -8, -17, -2, -8, 8)); ink(PALE, 0.4, 0.7);
    path([[-8, -9], [-14, -3], [-9, -6], [-11, 0]]); ink(PALE, 0.8, 0.9);
    const hx = 17 + 5 * peck, hy = -34 + 22 * peck, N = curve(5, -30, 14 + 4 * peck, -40 + 12 * peck, hx, hy, 10);
    path(N); ink(PALE, 0.95, 4.4); path(N); ink('46,34,44', 1, 2.6);
    for (let m = 0; m < 5; m++) seg(3 + m * 1.2, -33 + m * 1.6, 7 + m * 0.4, -28 + m * 1.2, LAMP, 0.8, 0.8);
    ell(hx, hy, 3.6, 3.2); fill('#2e222c'); ink(PALE, 0.95, 1); path([[hx + 3, hy - 0.5], [hx + 8.5, hy + 0.5], [hx + 7.5, hy + 4.4]]); ink(GOLD, 0.95, 1.5);
  });
  /** 这一品常见的村边：远处的草屋和椰枣树，宽屏两边不空 */
  const village = (gy, now) => { hut(-190, gy + 2, 0.72, ORA, now); palm(-108, gy + 1, 36); palm(-330, gy + 1, 32); hut(602, gy + 2, 0.72, ORA, now + 1); palm(518, gy + 1, 36); palm(726, gy + 1, 34); };

  return {
    // 0：学处是一级级台阶。他的心（头上那个金圆）左右乱晃，台阶就发暗、成了虚线；他伸一根线把它看住，不晃了，台阶一级级亮起来
    guard({ s, now }) {
      const hold = ramp(s, 2.8, 5.4), sx = (i) => 92 + i * 30, sy = (i) => 236 - i * 17, X = sx(3) + 15, Y = sy(4) - 9, sw = Math.sin(now * 1.4) * lerp(70, 4, hold), mx = X + sw, my = 84 + (sw * sw) / 190;
      sky(1); hills(234, L, 120, 0.5); ground(236); stairs(sx, sy, 18, 236);
      for (let n = 0; n < 16; n++) pt(60 - n * 30 + RND[n][0] * 12, 246 + RND[n][1] * 18, 2.6, LAMP, 0.75, now + n);
      for (let i = 0; i < 12; i++) { const a = i <= 3 ? lerp(0.45, 0.95, hold) : 0.85 * ramp(hold * 1.5 - (i - 4) * 0.08, 0, 0.5); dash(hold < 0.6 ? [3, 3] : [], () => seg(sx(i), sy(i + 1), sx(i + 1), sy(i + 1), GOLD, a, 1.8)); glow(sx(i) + 15, sy(i + 1), 18, 5, GOLD, 0.35 * a * hold); }
      dash([2, 4], () => { const P = []; for (let q = -70; q <= 70; q += 7) P.push([X + q, 84 + (q * q) / 190]); path(P); ink(GOLD, 0.5 * (1 - hold), 0.9); });
      seg(X, Y - 7, mx, my + 21, GOLD, 0.2 + 0.65 * hold, 1.1);
      orb(mx, my, 19, now); pt(mx, my, 2.4, GOLD, 0.55 + 0.45 * hold, now);
      for (const e of [-1, 1]) for (let m = 0; m < 2; m++) seg(mx + e * (27 + m * 5), my - 4 + m * 8, mx + e * (33 + m * 5 + 3 * Math.sin(now * 5)), my - 4 + m * 8, GOLD, 0.55 * (1 - hold), 0.8);
      me(X, Y, now);
    },
    // 1–2：心这头大象挣断了绳子乱冲，它踩过的地方地底的火冒上来（无间地狱）。然后正念这条绳子从四面把它拴牢：火灭了，它站定，地上开出花
    loose({ s, now, p, B }) {
      const tie = p.tied, run = B.p.tied ? 1 : ramp(s, 0.5, 3.4), mad = 1 - tie, gy = 226, X0 = 196, X = X0 + mad * 6 * Math.sin(now * 1.3), k = 1.3;
      sky(0.9); hills(gy - 2, L, R, 0.45); ground(gy);
      glow(X0 - 190, gy + 30, 560 * run * mad, 90 * run * mad, RED, 0.4 * run * mad);
      for (let x = L + 12, n = 0; x < R; x += 22, n++) { const a = RND[n + 40], d = X0 - 30 - x, on = (x < X0 - 20 ? ramp(run * 1.3 - d / 900, 0, 0.3) : ramp(run, 0.85, 1) * 0.5) * mad; flame(x, gy + 6 + a[1] * 26, 8, (22 + a[0] * 34) * on, RED, on, now, n); if (n % 3 === 0) flame(x + 7, gy + 12 + a[2] * 20, 4.5, 16 * on, SAFF, on, now, n + 2); }
      for (let n = 0; n < 16; n++) { const x = X0 - 46 - n * 34, a = ramp(run * 1.4 - n * 0.06, 0, 0.3); path([[x, gy + 3], [x - 6, gy + 9], [x - 1, gy + 15], [x - 9, gy + 24]]); ink(RED, a * (0.15 + 0.6 * mad), 0.9); }
      // 好事到来：地上开出花
      for (let n = 0; n < 26; n++) { const a = RND[n + 90], x = L + 30 + n * 47 + a[0] * 20, y = gy + 8 + a[1] * 30, q = ramp(tie * 1.4 - a[2] * 0.4, 0.5, 1); if (q <= 0.01 || Math.abs(x - X0) < 70 && y < gy + 20) continue; seg(x, y, x, y - 7 * q, LEAF, 0.8 * q, 0.8); bloom(x, y - 8 * q, 2.4 * q, n % 2 ? PINK : AQUA, q, n); }
      const ST = [[X0 - 112, gy + 2], [X0 + 118, gy + 2], [X0 - 84, gy + 24], [X0 + 92, gy + 24]], AN = [[-15, 0], [21, 0], [-22, 1], [14, 1]];
      const rope = (n) => { const [px, py] = ST[n], q = ramp(tie, 0.1 + n * 0.08, 0.6 + n * 0.08); seg(px, py + 4, px, py - 15, GOLD, 0.95 * cl(q * 3), 2); seg(px - 3, py - 15, px + 3, py - 15, GOLD, 0.9 * cl(q * 3), 1.4); thread(px, py - 11, X + AN[n][0] * k, gy - 5, q, GOLD, 0.95, 1.5, -5); if (q > 0.95) ring(X + AN[n][0] * k, gy - 6, 4.6, GOLD, 0.9, 1.3); };
      rope(0); rope(1);
      elephant(X, gy, k, { mad, t: now * 7 });
      // 挣断的那一截
      dash([3, 2], () => { path(curve(X - 22 * k, gy - 5, X - 52, gy + 2 + 3 * Math.sin(now * 6), X - 74, gy - 2 + 4 * Math.sin(now * 5), 8)); ink(PALE, 0.8 * mad, 1.3); });
      rope(2); rope(3);
      for (let n = 0; n < 12; n++) { const a = RND[n + 20], t = mod(now * 0.12 + a[2], 1); mote(X0 - 150 + a[0] * 300, 96 + t * 90, 1.2, '255,240,196', 0.8 * tie * Math.sin(Math.PI * t)); }
      me(X0 + 136, gy - 6, now, tie); thread(X0 + 132, gy - 8, X0 + 118, gy - 10, tie, GOLD, 0.8, 1, 3);
    },
    // 3：老虎、狮子、熊、蛇、大象、仇敌（淡紫）、狱卒和罗刹（带刺的红光）围着他。一根金绳只绕住中间他的心，它们就一个个都被拴住、伏下来了
    beasts({ s, now }) {
      const X = 200, Y = 208, bind = ramp(s, 1.8, 3.2), tame = ramp(s, 3, 6), gy = 168, sh = (1 - bind) * Math.sin(now * 9) * 1.5;
      sky(0.9); hills(gy - 2, L, R, 0.45); ground(gy);
      const LIST = [[100, 190, 0, 1], [302, 188, 1, -1], [46, 226, 2, 1], [352, 228, 3, -1], [120, 254, 4, 1], [286, 254, 5, -1], [-70, 204, 1, 1], [472, 206, 2, -1], [-190, 236, 3, 1], [592, 232, 0, -1], [-310, 208, 5, 1], [716, 212, 4, -1]];
      const AIR = [[112, 110], [290, 106], [200, 70], [-90, 118], [492, 114], [-262, 98], [662, 102]];
      const leash = (x, y, n) => { const q = ramp(tame * 1.5 - n * 0.05, 0, 0.5); if (q > 0.01 && Math.abs(x - X) < 320) { const pts = curve(X, Y, (X + x) / 2, (Y + y) / 2 - 12, x, y, 16); path(part(pts, q)); ink(GOLD, 0.7, 1); } return q; };
      AIR.forEach(([x, y0], n) => { const y = y0 + Math.sin(now * 1.6 + n) * 3 * (1 - tame), q = leash(x, y + 12 * tame, n + 6); fiend(x, y + 12 * tame, 7.5 - 2.5 * q, 1 - 0.4 * q, now * (1 - 0.8 * q), n); rage(x, y, 0.45 * (1 - q)); ring(x, y + 12 * tame, 9, GOLD, 0.85 * ramp(q, 0.8, 1), 1.2); });
      LIST.forEach(([x0, y, kind, flip], n) => {
        const x = x0 + flip * 12 * (1 - tame), nx = x + flip * 12, ny = y - 15, q = leash(nx, ny, n), t = now * 5 * (1 - q);
        if (kind === 4) { const aim = Math.atan2(Y - y, X - x); spear(x + Math.cos(aim) * 6, y - 8 + Math.sin(aim) * 6, aim, 20, VIO, 1 - q); rage(x, y - 8, 0.5 * (1 - q)); pt(x, y - 8, 3.6, VIO, 0.95, now + n); ring(x, y - 8, 7.5, GOLD, 0.85 * ramp(q, 0.8, 1), 1.2); return; }
        if (kind === 5) { elephant(x, y, 0.42, { c: RED, mad: 1 - q, t, flip, a: 1 - q }); elephant(x, y + 2 * q, 0.42, { c: PALE, flip, a: q }); ring(x + flip * 10, y - 18, 6, GOLD, 0.85 * ramp(q, 0.8, 1), 1.2); return; }
        rage(nx + flip * 4, ny - 2, 0.4 * (1 - q)); beast(x, y, 1.05, kind, RED, 1 - q, flip, t); beast(x, y + 2 * q, 1.05, kind, PALE, q, flip, 0); ring(nx, ny + (kind === 3 ? 6 : 0), 6.5, GOLD, 0.85 * ramp(q, 0.8, 1), 1.2);
      });
      orb(X + sh, Y, 22, now); pt(X + sh, Y, 4.4, GOLD, 1, now);
      g.beginPath(); g.arc(X, Y, 28, -Math.PI / 2, -Math.PI / 2 + TAU * bind); ink(GOLD, 0.95, 2.4); g.beginPath(); g.arc(X, Y, 31, -Math.PI / 2, -Math.PI / 2 + TAU * bind); ink(GOLD, 0.5, 0.9);
      if (bind > 0.95) { ell(X, Y - 29.5, 4.4, 3.2); fill(`rgba(${GOLD},1)`); seg(X - 3, Y - 31, X - 9, Y - 40, GOLD, 0.95, 1.5); seg(X + 3, Y - 31, X + 9, Y - 40, GOLD, 0.95, 1.5); }
    },
    // 4：地狱里的刀剑、烧红的铁地板，是谁造的？铁砧边没有人。上面那个圆是造恶的心，里面一团红；红线从它里面伸下来，刀一把把从地板上长出来，地板烧红
    forge({ s, now }) {
      const X = 200, Y = 74, out = ramp(s, 0.5, 2.6), rise = ramp(s, 1.8, 4.4), heat = ramp(s, 3.2, 6.2), fy = 228;
      sky(0.7);
      g.fillStyle = '#0b0d18'; g.fillRect(L, fy, R - L, 400);
      { const q = g.createLinearGradient(0, fy, 0, fy + 64); q.addColorStop(0, `rgba(${RED},${0.8 * heat})`); q.addColorStop(1, `rgba(${RED},0)`); g.fillStyle = q; g.fillRect(L, fy, R - L, 64); }
      glow(X, fy + 8, 640 * heat, 44 * heat, SAFF, 0.4 * heat);
      seg(L, fy, R, fy, PALE, 0.8, 1.2); seg(L, fy, R, fy, SAFF, 0.9 * heat, 1.6); for (const o of [13, 34]) seg(L, fy + o, R, fy + o, PALE, 0.3, 0.7);
      for (let x = L + 10; x < R; x += 42) { seg(x, fy, x + (x - 200) * 0.3, fy + 60, PALE, 0.3, 0.7); ell(x + 6, fy + 5, 1, 1); fill(`rgba(${PALE},0.6)`); }
      // 没有人的铁砧
      for (const ax of [62, -270, 656]) { path([[ax - 16, fy - 16], [ax + 20, fy - 16], [ax + 12, fy - 10], [ax + 5, fy - 9], [ax + 8, fy], [ax - 8, fy], [ax - 5, fy - 9], [ax - 22, fy - 12]]); g.closePath(); fill('#17233f'); ink(PALE, 0.9, 1.1); seg(ax - 6, fy - 18, ax + 12, fy - 22, PALE, 0.9, 1.6); g.beginPath(); g.rect(ax + 9, fy - 27, 8, 9); fill('#17233f'); ink(PALE, 0.9, 1); dash([2, 3], () => ring(ax - 20, fy - 34, 7, PALE, 0.7, 0.9)); }
      for (let x = L + 30, n = 0; x < R; x += 44, n++) {
        const a = RND[n + 160], d = Math.abs(x - X), h = (48 + a[0] * 26) * ramp(rise * 1.4 - d / 700, 0, 0.4), bx = x + a[1] * 10;
        if (Math.abs(bx - 62) < 34) continue;
        if (d < 250) { const pts = curve(X + (bx - X) * 0.1, Y + 28, (X + bx) / 2, 128, bx, fy - (48 + a[0] * 26), 18); path(part(pts, out)); ink(RED, 0.6, 0.9); flowing(pts, now, RED, out, 1.4, 2, 0.4, n * 0.17); }
        if (h < 1) continue;
        { const lean = n % 3 === 1 ? 5 : 0; g.beginPath(); g.moveTo(bx - 3, fy - 4); g.quadraticCurveTo(bx - 2.6 + lean * 0.3, fy - h * 0.6, bx + lean, fy - h); g.quadraticCurveTo(bx + 2.6 + lean * 0.6, fy - h * 0.6, bx + 3, fy - 4); g.closePath(); fill('#22304f'); ink(LAMP, 0.95, 1.1); seg(bx, fy - 5, bx + lean * 0.7, fy - h + 7, LAMP, 0.4, 0.6); seg(bx - 7.5, fy - 4, bx + 7.5, fy - 4, GOLD, 0.9 * cl(h / 20), 1.6); seg(bx, fy - 4, bx, fy, GOLD, 0.9 * cl(h / 20), 2.4); }
        flame(bx + 14, fy, 4, 12 * heat, SAFF, heat, now, n);
      }
      for (const [x, n] of [[338, 0], [356, 1]]) { const q = ramp(rise, 0.5, 1); thread(X + 20, Y + 22, x, fy - 14, out, RED, 0.5, 0.8, -10); pt(x, fy - 9, 3, PINK, 0.95 * q, now + n); }
      orb(X, Y, 30, now); blob(X, Y, 13 + Math.sin(now * 2.2), 1);
    },
    // 5：一排穷人，面前的碗都空着，他手上只递得出几碗。可是从他的心里，有金线伸到每一个人身上：愿意把一切都舍给所有人
    give({ s, now }) {
      const X = 200, Y = 184, hand = ramp(s, 0.4, 2.6), heart = ramp(s, 3, 4.2), all = ramp(s, 3.8, 6.6), gy = 170;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      for (let n = 0; n < 34; n++) {
        const a = RND[n + 200], x = L + 24 + n * 37 + a[0] * 14, row = n % 2, y = 206 + row * 26 + a[1] * 6, d = Math.abs(x - X);
        if (d < 30) continue;
        const fed = d < 76 && row === 0 ? ramp(hand * 1.4 - d / 200, 0, 0.5) : 0, q = ramp(all * 1.5 - d / 900, 0, 0.4);
        if (fed > 0.01) thread(X, Y, x + 9, y + 4, fed, GOLD, 0.6, 0.9, 12);
        if (q > 0.01) { const pts = curve(X, Y - 6, (X + x) / 2, Math.min(130, 176 - d * 0.2), x, y - 6, 18); path(part(pts, q)); ink(GOLD, 0.45, 0.8); flowing(pts, now, '255,240,196', q, 1.2, 2, 0.25, n * 0.13); }
        glow(x, y, 9, 9, RED, 0.4 * (1 - fed) * (1 - 0.7 * q)); pt(x, y, 2.8, LAMP, 0.6 + 0.35 * Math.max(fed, q), now + n); bowl(x + 9, y + 7, 0.85, fed, GOLD); ring(x, y, 6, GOLD, 0.7 * q, 0.8);
      }
      orb(X, Y, 15, now, heart); glow(X, Y, 20 + 18 * all, 20 + 18 * all, GOLD, 0.3 * heart);
      me(X, Y, now);
    },
    // 6：仇敌（淡紫）多得望不到边，矛都指着他；他举矛打倒了两三个，还有那么多。然后他头上那团发怒的红熄了，所有的矛和怒气一起不见了
    anger({ s, now }) {
      const X = 200, Y = 208, hit = ramp(s, 0.4, 2.4), calm = ramp(s, 3, 4.4), free = ramp(s, 4.2, 6.6), gy = 150;
      sky(0.9); hills(gy - 2, L, R, 0.4); ground(gy);
      FIELD.forEach(([x, u, w], n) => {
        const y = lerp(164, 260, u), d = Math.hypot(x - X, (y - Y) * 1.6); if (d < 32) return;
        const dead = d < 78 && n % 2 ? ramp(hit * 1.3 - w * 0.5, 0, 0.4) : 0, al = 1 - dead, aim = Math.atan2(Y - y, X - x), q = ramp(free * 1.4 - d / 1000, 0, 0.4);
        spear(x + Math.cos(aim) * 6, y + Math.sin(aim) * 6, aim, 13, VIO, 0.9 * al * (1 - q)); rage(x, y, 0.45 * al * (1 - q));
        mix(x, y + 3 * dead, 3, VIO, LAMP, q, 0.95 * al, now + n); ring(x, y + 3 * dead, 4.2, VIO, 0.75 * dead, 1.1);
      });
      spear(X + 5, Y - 4, -0.5 + 0.5 * Math.sin(hit * 9), 24, GOLD, 1 - calm);
      glow(X, Y, 26, 26, RED, 0.6 * (1 - calm)); rage(X, Y, 0.8 * (1 - calm));
      seg(X, Y - 7, X, Y - 20, RED, 0.7 * (1 - free), 0.9); blob(X, Y - 28, 9 * (1 - 0.7 * calm), 1 - calm); dash([2, 2.5], () => ring(X, Y - 28, 9 + 5 * calm, RED, 0.8 * calm * (1 - free), 1));
      glow(X, Y, 20 + 18 * free, 20 + 18 * free, GOLD, 0.4 * free);
      me(X, Y, now);
    },
    // 7：满地都是刺。一卷皮铺过去，只盖住一小块就用完了。他脚下垫一块鞋底那么大的皮，走到哪里，哪里就等于盖住了
    leather({ s, now }) {
      const roll = ramp(s, 0.4, 3), shoe = ramp(s, 3, 3.6), walk = ramp(s, 3.6, 6.8), gy = 204, x0 = 56, x1 = x0 + 142 * roll, X = lerp(206, 322, walk), Y = gy + 20 - Math.abs(Math.sin(walk * Math.PI * 4)) * 5;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy);
      for (let n = 0; n < 190; n++) { const a = RND[n + 240], x = L + a[0] * (R - L), y = gy + 5 + a[1] * 54, h = 4 + a[1] * 6; if (x > x0 - 10 && x < x1 + 6 && y > gy + 8 && y < gy + 40) continue; seg(x, y, x - 2, y - h, RED, 0.6, 0.9); seg(x, y, x + 2.6, y - h * 0.8, RED, 0.6, 0.9); seg(x, y, x + 0.4, y - h * 1.25, RED, 0.75, 0.9); }
      // 铺开的皮
      if (roll > 0.01) { const P = [[x0 + 8, gy + 10], [x1 + 8, gy + 10], [x1 - 6, gy + 38], [x0 - 6, gy + 38]]; path(P); g.closePath(); fill('#3b3014'); ink(GOLD, 0.95, 1.2); for (let x = x0 + 12; x < x1 - 4; x += 12) seg(x + 6, gy + 13, x - 4, gy + 35, GOLD, 0.2, 0.6); dash([2, 3], () => { seg(x0 + 6, gy + 14, x1 + 4, gy + 14, GOLD, 0.5, 0.7); seg(x0 - 2, gy + 34, x1 - 4, gy + 34, GOLD, 0.5, 0.7); });
        const r = 2 + 9 * (1 - roll); for (let m = 0; m < 3; m++) { ell(x1 + 1, gy + 24 - r * 0.3, Math.max(0.6, r - m * 2.6), Math.max(2, 14 - m * 2)); fill('#4a3c1a'); ink(GOLD, 0.9, 1); } }
      // 走过的脚印
      for (let m = 0; m < 9; m++) { const fx = lerp(214, 322, m / 8); if (fx < X - 8) { ell(fx, gy + 31 + (m % 2) * 4, 5, 1.8); ink(GOLD, 0.75, 0.9); } }
      glow(X, gy + 32, 24, 8, GOLD, 0.4 * shoe);
      ell(X, Y + 12, 16, 4.6); fill('#4a3c1a'); ink(GOLD, 0.95 * shoe + 0.01, 1.4); seg(X - 9, Y + 11, X, Y + 4, GOLD, 0.9 * shoe, 1.1); seg(X + 9, Y + 11, X, Y + 4, GOLD, 0.9 * shoe, 1.1);
      pt(X, Y, 4.4, GOLD, 1, now);
    },
    // 8–9：他坐在经书前念，一圈圈声音往外走，可他的心（那个金圆）自己飘到别处去了，念的成了空圈；半空里还有人白白地绕圈。后来心回到他身上安顿好，声音变实了
    away({ s, now, p, B }) {
      const home = p.home, far = (B.p.home ? 1 : ramp(s, 0.6, 3.4)) * (1 - home), X = 138, Y = 206, gy = 216, ox = lerp(X, 314 + Math.sin(now * 1.1) * 6, far), oy = lerp(Y, 138 + Math.cos(now * 0.8) * 5, far) - Math.sin(Math.PI * far) * 30, hollow = far > 0.4;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      // 在半空里白白乱转的人
      for (let n = -4; n < 10; n++) { const cx = 30 + n * 76 + RND[n + 10][0] * 20, cy = 58 + RND[n + 10][1] * 34, t = now * (0.7 + RND[n + 10][2] * 0.5) * (n % 2 ? 1 : -1) + n; dash([2, 3], () => { g.beginPath(); g.ellipse(cx, cy, 15, 9, 0, 0, TAU); ink(PALE, 0.4, 0.7); }); pt(cx + Math.cos(t) * 15, cy + Math.sin(t) * 9, 2.4, LAMP, 0.85, now + n); }
      book(196, gy, 1.05);
      thread(196, gy - 21, X + 5, Y - 4, 1, hollow ? PALE : GOLD, 0.35 + 0.5 * home, 0.9, 8);
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.28 + n / 4, 1); dash(hollow ? [2, 4] : [], () => ring(X, Y, 9 + t * 56, hollow ? PALE : GOLD, 0.7 * (1 - t), hollow ? 0.8 : 1.2)); }
      dash([2, 4], () => { path(curve(X, Y, lerp(X, 230, far), lerp(Y, 110, far), ox, oy, 16)); ink(GOLD, 0.55 * cl(far * 3), 0.9); });
      glow(X, Y, 18 + 16 * home, 18 + 16 * home, GOLD, 0.4 * home);
      orb(ox, oy, 14, now); pt(ox, oy, 2.2, GOLD, 0.7 * cl(far * 3), now);
      me(X, Y, now, 1 - 0.4 * far);
    },
    // 10：人群乱挤乱撞（里面淡紫带刺的是恶人）。他身上有一道伤口，起先被撞了一下；后来他用一道金弧护着它，人群从他两边过去
    wound({ s, now }) {
      const X = 200, Y = 216, guard = ramp(s, 1.6, 3.6), bump = ramp(s, 0.3, 0.8) * (1 - ramp(s, 1.2, 2.2)), gy = 176;
      sky(0.9); hills(gy - 2, L, R, 0.4); ground(gy);
      for (let n = 0; n < 64; n++) {
        const a = RND[n + 440], row = n % 4, dir = row % 2 ? 1 : -1, x0 = L + mod(a[0] * (R - L) + dir * now * (16 + a[2] * 22), R - L), y0 = 192 + row * 19 + a[1] * 9 + Math.sin(now * 2.3 + n) * 2.5, bad = n % 3 === 0, keep = 20 + 22 * guard;
        const dx = x0 - X, dy = (y0 - Y) * 1.5, d = Math.hypot(dx, dy), f = d < keep ? keep / Math.max(d, 0.5) : 1, x = X + dx * f, y = Y + (dy * f) / 1.5;
        seg(x - dir * 5, y, x - dir * 12, y, bad ? VIO : LAMP, 0.35, 0.7); if (bad) rage(x, y, 0.4); pt(x, y, 2.9, bad ? VIO : LAMP, 0.9, now + n);
      }
      dash([2, 4], () => { g.beginPath(); g.ellipse(X, Y, 20 + 22 * guard, (20 + 22 * guard) / 1.5, 0, 0, TAU); ink(GOLD, 0.45 * guard, 0.8); });
      glow(X + 9, Y, 11 + 5 * bump, 11 + 5 * bump, RED, 0.4 + 0.3 * bump); ring(X + 9, Y, 7 + 9 * bump, RED, 0.9 * bump, 1.2);
      me(X, Y, now);
      seg(X + 5, Y - 4, X + 10, Y + 3, RED, 0.95, 1.8); seg(X + 9, Y - 3, X + 6, Y + 2, RED, 0.7, 0.9);
      g.beginPath(); g.arc(X + 6, Y, 12, -1.25, 1.25); ink(GOLD, 0.95 * guard, 2.2); g.beginPath(); g.arc(X + 6, Y, 15.5, -1.05, 1.05); ink(GOLD, 0.5 * guard, 0.9);
    },
    // 11：众合地狱：两座山从两边合过来，要把中间的夹碎。他站在当中，用那个金圆把心这个伤口护在里面
    crush({ s, now }) {
      const X = 200, Y = 224, close = ramp(s, 0.5, 5), gap = lerp(176, 42, close), sh = Math.sin(now * 23) * 1.2 * close * (1 - ramp(s, 5, 5.6)), guard = ramp(s, 2.2, 5);
      sky(0.6); hills(238, L, R, 0.3);
      g.fillStyle = '#080a14'; g.fillRect(L, 238, R - L, 400); seg(L, 238, R, 238, PALE, 0.5, 1); glow(X, 246, 280, 56, RED, 0.5);
      for (const e of [-1, 1]) {
        const bx = X + e * (gap + sh), P = [[bx, 238], [bx + e * 10, 196], [bx + e * 4, 168], [bx + e * 24, 132], [bx + e * 20, 108], [bx + e * 52, 66], [bx + e * 64, 76], [bx + e * 96, 22], [bx + e * 118, 48], [bx + e * 132, 40], [bx + e * 176, 118], [bx + e * 200, 108], [bx + e * 268, 238]];
        path(P); g.closePath(); fill('#141d38'); ink(PALE, 0.7, 1.1); path(P.slice(0, 8)); ink(RED, 0.85, 1.5);
        for (const [x0, y0, x1, y1] of [[96, 22, 84, 120], [96, 22, 120, 130], [52, 66, 44, 150], [176, 118, 180, 200], [24, 132, 40, 210], [132, 40, 150, 150]]) seg(bx + e * x0, y0, bx + e * x1, y1, PALE, 0.3, 0.7);
        for (let m = 0; m < 5; m++) seg(bx - e * (5 + (m % 2) * 4), 98 + m * 28, bx - e * (15 + (m % 2) * 4 + 8 * (1 - close)), 98 + m * 28, RED, 0.6 * (1 - ramp(s, 5, 5.8)), 0.9);
        for (let m = 0; m < 6; m++) { const a = RND[m + 520 + (e > 0 ? 6 : 0)], t = mod(now * 0.5 + a[2], 1); mote(bx - e * a[0] * 8, 130 + t * 104, 1.3, PALE, 0.8 * close * (1 - t)); }
      }
      orb(X, Y - 1, 17 * guard, now, guard); glow(X, Y, 20 + 12 * guard, 20 + 12 * guard, GOLD, 0.35 * guard);
      glow(X + 6, Y, 10, 10, RED, 0.5 * (1 - 0.6 * guard)); pt(X, Y, 4.4, GOLD, 1, now); seg(X + 4, Y - 3, X + 8, Y + 3, RED, 0.9, 1.5);
    },
    // 12：这间屋是心（屋顶上挂着那个金圆）。他合起双掌请求大家守住两样：正念，是拿着杖走到门口站住的金光；正知，是进了屋的青白光，窗就亮了
    door({ s, now }) {
      const hands = ramp(s, 0.3, 1.2), come = ramp(s, 1.2, 3.2), walk = ramp(s, 3.2, 4.6), inside = ramp(s, 4.5, 5), win = ramp(s, 4.7, 5.6), gy = 220, hx = 214, X = 104, Y = 232;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now); palm(322, gy, 40);
      home(hx, gy, 1.5, win); orb(hx, gy - 80, 9, now); glow(hx + 34, gy - 34, 30, 30, AQUA, 0.4 * win); glow(hx, gy - 14, 16, 22, AQUA, 0.3 * win);
      for (let n = 0; n < 22; n++) { const a = RND[n + 350], right = n % 2, x = right ? 276 + (n >> 1) * 52 + a[0] * 16 : 56 - (n >> 1) * 50 - a[0] * 16, y = 240 + a[1] * 16; pt(x, y, 2.6, GOLD, 0.85, now + n); ring(x, y, 6, GOLD, 0.45, 0.7); }
      keeper(lerp(-36, hx - 34, come), gy - 6, now);
      pt(lerp(440, hx, walk), gy - 9 - Math.sin(Math.PI * walk) * 6, 3.4, AQUA, 1 - inside, now); ring(lerp(440, hx, walk), gy - 9 - Math.sin(Math.PI * walk) * 6, 7, AQUA, 0.6 * (1 - inside), 0.8);
      glow(X, Y, 18, 18, GOLD, 0.35 * hands); seg(X + 2, Y - 4, X + 9, Y - 15, GOLD, 0.95 * hands, 1.4); seg(X + 6, Y - 2, X + 9, Y - 15, GOLD, 0.95 * hands, 1.4);
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); g.beginPath(); g.arc(X, Y, 12 + t * 40, -0.9, 0.5); ink(GOLD, 0.5 * hands * (1 - t), 0.9); }
      me(X, Y, now);
    },
    // 13：听来的、想过的、修习过的，像一碗水往罐子里倒；罐子上有洞，水从洞里一道道漏出去，渗进地里，里面留不住
    leak({ s, now }) {
      const X = 200, gy = 236, h = 116, w = h * 0.42, pour = ramp(s, 0.4, 1.4) * (1 - ramp(s, 3.2, 4.4)), lvl = ramp(s, 0.7, 2.6) * (1 - 0.78 * ramp(s, 2.8, 6.6)), top = gy - h * 0.84 * lvl;
      const pot = () => { g.beginPath(); g.moveTo(X - w * 0.42, gy - h); g.lineTo(X + w * 0.42, gy - h); g.lineTo(X + w * 0.34, gy - h * 0.86); g.bezierCurveTo(X + w * 1.3, gy - h * 0.7, X + w * 0.95, gy - h * 0.14, X + w * 0.3, gy); g.lineTo(X - w * 0.3, gy); g.bezierCurveTo(X - w * 0.95, gy - h * 0.14, X - w * 1.3, gy - h * 0.7, X - w * 0.34, gy - h * 0.86); g.closePath(); };
      sky(1); hills(gy - 6, L, R, 0.45); ground(gy - 4);
      jar(-120, gy, 40); jar(-168, gy + 2, 28); jar(540, gy, 40); jar(594, gy + 2, 30); palm(-250, gy - 2, 40); palm(680, gy - 2, 38); jar(64, gy - 2, 30, 0.6); jar(338, gy - 2, 34, 0.6);
      { const full = 1 - ramp(s, 1.4, 3.6), bx = X - 52, y = 70, lx = bx + 17, ly = y + 15 * pour, pts = curve(lx, ly, X, ly, X, gy - h + 3, 14);
        if (pour > 0.02 && full > 0.02) { path(pts); ink(AQUA, 0.85 * pour, 4.4); path(pts); ink('226,244,250', 0.7 * pour, 1.2); flowing(pts, now, '255,255,255', pour, 1.5, 4, 1.1); }
        at(bx, y, 0.8 * pour, () => bowl(0, 0, 2.7, full, AQUA)); }
      pot(); fill('#1a2747');
      g.save(); pot(); g.clip(); g.fillStyle = `rgba(${AQUA},0.42)`; g.fillRect(X - 70, top, 140, h); for (let m = 0; m < 3; m++) seg(X - 60, top + m * 5 + Math.sin(now * 2 + m) * 0.8, X + 60, top + m * 5 - Math.sin(now * 2 + m) * 0.8, '226,244,250', m ? 0.25 : 0.8, m ? 0.6 : 1.1); g.restore();
      pot(); ink(GOLD, 0.95, 1.4); for (const q of [0.8, 0.74]) seg(X - w * 0.7, gy - h * q, X + w * 0.7, gy - h * q, GOLD, 0.4, 0.6);
      // 洞和漏出去的水
      [[-36, -50, -1], [34, -62, 1], [-40, -24, -1], [38, -34, 1], [18, -13, 1], [-14, -72, -1]].forEach(([dx, hy, e], n) => {
        const x = X + dx, y = gy + hy, run = cl((gy - top + hy) / 7), ex = x + e * (20 + -hy * 0.34), ey = gy + 3 + (n % 2) * 6;
        if (run > 0.02) { const pts = curve(x, y, x + e * (16 + -hy * 0.2), y - 3, ex, ey, 14); dash(run < 0.99 ? [3, 3] : [], () => { path(pts); ink(AQUA, 0.9 * run, 1.5); }); flowing(pts, now, '226,244,250', run, 1.2, 2, 0.9, n * 0.2);
          for (let m = 0; m < 2; m++) { const t = mod(now * 0.5 + m / 2 + n * 0.3, 1); ell(ex, ey, 4 + t * 12, 1.4 + t * 3); ink(AQUA, 0.6 * run * (1 - t), 0.8); } }
        ell(x, y, 3, 3.4); fill('#04060c'); ink(GOLD, 0.9, 0.9);
      });
      dash([2, 3], () => { for (const [ex, rw] of [[120, 26], [282, 30], [206, 20]]) { ell(ex, gy + 9, rw * ramp(s, 2, 6), 4); ink(AQUA, 0.5 * ramp(s, 2.4, 5), 0.8); } });
    },
    // 14：正念拿着杖走开了，窗里的光跟着灭了。一个贼（一团红）跟在后面溜进门，把屋里攒下的宝石（福德）一颗颗带走；别的强盗从两边找着空子围上来
    thief({ s, now }) {
      const leave = ramp(s, 0.4, 2.4), dark = ramp(s, 1.6, 2.8), sneak = ramp(s, 2.4, 3.8), loot = ramp(s, 3.9, 5.8), gang = ramp(s, 3, 6.6), gy = 220, hx = 214;
      sky(0.85); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now); palm(322, gy, 40);
      home(hx, gy, 1.5, 1 - dark); orb(hx, gy - 80, 9, now, 1 - 0.55 * dark); glow(hx + 34, gy - 34, 30, 30, AQUA, 0.4 * (1 - dark));
      glow(hx, gy - 16, 15, 22, RED, 0.6 * ramp(s, 3.6, 4.4));
      dash([2, 4], () => seg(hx - 34, gy + 5, lerp(hx - 34, 30, leave), gy + 5, GOLD, 0.45, 0.8));
      keeper(lerp(hx - 34, 26, leave), gy - 6, now, 1 - 0.55 * ramp(leave, 0.6, 1));
      [[hx - 48, gy + 16, -1], [hx + 58, gy + 8, 1], [hx - 84, gy + 28, -1], [hx + 96, gy + 26, 1], [hx + 22, gy + 32, 1], [-150, gy + 20, -1], [540, gy + 18, 1], [-300, gy + 26, -1], [700, gy + 24, 1]].forEach(([tx, ty, e], n) => { const q = n > 4 ? 1 : ramp(gang * 1.4 - n * 0.1, 0, 0.6); blob(lerp(tx + e * 250, tx, q) + Math.sin(now * 1.3 + n) * 2, ty, 7.5, 1); });
      // 掉在路上的、被带走的宝石
      { const tx = sneak < 1 ? lerp(350, hx + 3, sneak) : lerp(hx + 3, 330, loot), ty = sneak < 1 ? lerp(gy + 12, gy - 8, sneak) : lerp(gy - 8, gy + 14, loot), hid = sneak >= 1 && loot <= 0.02;
        for (let m = 0; m < 4; m++) { const q = ramp(loot, 0.1 + m * 0.2, 0.3 + m * 0.2); jewel(lerp(hx + 3, hx + 26 + m * 21, q), lerp(gy - 8, gy + 9 + (m % 2) * 5, q) - Math.sin(Math.PI * q) * 6, 3.6, GOLD, q > 0.01 ? 0.95 : 0); }
        if (!hid) { blob(tx, ty, 8, 1); if (loot > 0.05) { jewel(tx - 8, ty - 12, 4.4, GOLD, 1); jewel(tx + 5, ty - 14, 3.6, GOLD, 1); glow(tx, ty - 12, 14, 10, GOLD, 0.35); } }
      }
    },
    // 15：高处一位位没有样子的白光是佛和菩萨。他待在墙里、屋顶下，他们的眼光穿过云、穿过屋顶，一根根都落在他身上；他合起掌，低了低身
    seen({ s, now }) {
      const X = 200, gy = 228, bow = ramp(s, 3.8, 5.8), Y = 214 + 3 * bow;
      sky(1); clouds(0.75); hills(gy - 2, L, R, 0.4); ground(gy); village(gy, now);
      for (const e of [-1, 1]) { g.beginPath(); g.rect(X + e * 70 - 8, 154, 16, gy - 154); fill(WALL); ink(PALE, 0.85, 1.1); for (let m = 1; m < 8; m++) seg(X + e * 70 - 7, 154 + m * 9, X + e * 70 + 7, 154 + m * 9, PALE, 0.16, 0.5); }
      path([[X - 96, 158], [X, 120], [X + 96, 158]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -7; n <= 7; n++) seg(X + n * 3, 124, X + n * 12, 156, PALE, 0.25, 0.6);
      for (let n = -6; n <= 6; n++) { const hx = X + n * 66, hy = 40 + n * n * 1.2, q = ramp(s * 0.9 - Math.abs(n) * 0.28, 0.4, 1.6), tx = lerp(hx, X, q), ty = lerp(hy + 8, Y - 7, q); seg(hx, hy + 8, tx, ty, WHITE, 0.6, 0.9); seg(hx, hy + 8, tx, ty, WHITE, 0.16, 3.4); if (q > 0.02 && q < 0.98) mote(tx, ty, 1.6, WHITE, 0.9); high(hx, hy, 4.4, 1, now, n); }
      glow(X, Y, 20 + 14 * bow, 20 + 14 * bow, WHITE, 0.3 * ramp(s, 1.6, 3)); ring(X, Y, 10, WHITE, 0.6 * ramp(s, 1.6, 3), 0.8);
      seg(X - 3, Y - 4, X, Y - 15, GOLD, 0.95 * bow, 1.4); seg(X + 3, Y - 4, X, Y - 15, GOLD, 0.95 * bow, 1.4);
      me(X, Y, now);
    },
    // 16：正念回到门口站住，围着的那几团红退远了；正知（青白的光）就来了，进了屋，窗亮了，来了就不再走开
    watch({ s, now }) {
      const back = ramp(s, 0.4, 2.2), flee = ramp(s, 1.8, 4.2), come = ramp(s, 2.4, 3.9), inside = ramp(s, 3.8, 4.3), stay = ramp(s, 4.3, 5.6), gy = 220, hx = 214, win = inside;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now); palm(322, gy, 40);
      home(hx, gy, 1.5, win); orb(hx, gy - 80, 9, now); glow(hx + 34, gy - 34, 30, 30, AQUA, 0.4 * win); glow(hx, gy - 14, 16, 22, AQUA, 0.3 * win);
      [[hx - 52, gy + 18, -1], [hx + 58, gy + 10, 1], [hx - 86, gy + 30, -1], [hx + 96, gy + 26, 1], [hx + 18, gy + 32, 1]].forEach(([tx, ty, e], n) => { const q = ramp(flee * 1.3 - n * 0.06, 0, 1), x = tx + e * (150 + n * 30) * q + (n === 4 ? 150 * q : 0); dash([2, 3], () => seg(tx, ty, x, ty, RED, 0.3 * q, 0.7)); blob(x, ty, 7.5 * (1 - 0.3 * q), 1 - 0.45 * q); });
      keeper(lerp(-36, hx - 34, back), gy - 6, now); g.beginPath(); g.arc(hx - 34, gy - 6, 13, -1, 1); ink(GOLD, 0.7 * ramp(back, 0.9, 1), 1);
      // 它来的脚印只有进门的，没有出门的；它停在窗里，一直亮着
      dash([2, 3], () => seg(lerp(440, hx + 12, come), gy + 4, 440, gy + 4, AQUA, 0.6, 0.9));
      { const x = lerp(lerp(440, hx, come), hx + 34, stay), y = lerp(gy - 9 - Math.sin(Math.PI * come) * 6, gy - 34, stay); glow(x, y, 20 + 50 * stay, 20 + 50 * stay, AQUA, 0.45 * stay); pt(x, y, 3.4 + 1.2 * stay, stay > 0.5 ? '240,252,255' : AQUA, 1, now); ring(x, y, 7, AQUA, 0.6 * (1 - stay), 0.8); }
    },
    // 17：好看的花、吃的、宝石、远处的声音，都在招他；他的五种感官（围着他的五个小点）先伸出线去，又一根根收回来。他像旁边那截木头一样立着不动
    wood({ s, now }) {
      const X = 178, Y = 204, gy = 214, reach = ramp(s, 0.4, 2) * (1 - ramp(s, 2.6, 4.4)), still = ramp(s, 2.6, 5);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      stump(244, gy + 8, 28, 66);
      const OBJ = [[70, 174], [112, 222], [318, 208], [330, 138], [40, 120]];
      jar(70, gy + 2, 26); for (const [dx, hh, c] of [[-3, 14, PINK], [5, 19, AQUA], [0, 24, PINK]]) { path(curve(70 + dx * 0.4, gy - 24, 70 + dx * 1.6, gy - 24 - hh * 0.6, 70 + dx * 2.6, gy - 24 - hh, 8)); ink(LEAF, 0.9, 1); bloom(70 + dx * 2.6, gy - 24 - hh, 3.4, c, 1, now * 0.2 + dx); }
      bowl(112, 226, 1.3, 1, FOOD); glow(318, 208, 16, 16, GOLD, 0.4); jewel(318, 210, 8, GOLD, 1);
      for (const [cx, cy] of [[330, 138], [40, 120], [-200, 130], [620, 126]]) for (let n = 0; n < 3; n++) { const t = mod(now * 0.35 + n / 3, 1); ring(cx, cy, 5 + t * 26, PALE, 0.6 * (1 - t), 0.9); }
      for (let n = 0; n < 14; n++) { const a = RND[n + 560], t = mod(now * 0.1 + a[2], 1), x = L + mod(a[0] * (R - L) + now * 24, R - L); mote(x, 110 + a[1] * 110 + Math.sin(now + n) * 6, 1.3, LEAF, 0.7 * Math.sin(Math.PI * t)); }
      glow(X, Y, 22, 22, GOLD, 0.3 * still);
      for (let m = 0; m < 5; m++) { const [tx, ty] = OBJ[m], t = Math.atan2(ty - Y, tx - X), r = lerp(15, 8, still), sx0 = X + Math.cos(t) * r, sy0 = Y + Math.sin(t) * r * 0.9; thread(sx0, sy0, tx, ty, reach * 0.95, LAMP, 0.9, 1.3, 8); seg(X + Math.cos(t) * 5, Y + Math.sin(t) * 5, sx0, sy0, LAMP, 0.4 * (1 - still), 0.6); mote(sx0, sy0, 1.9, LAMP, 0.95 - 0.55 * still); }
      for (let m = 0; m < 2; m++) ring(X, Y, 11 + m * 5, GOLD, (0.6 - m * 0.25) * still, 0.9);
      me(X, Y, now);
    },
    // 18：他在路上走，目光（一道金色的扇形）一直朝下，落在前面几步；路两边的花和屋他不看。有人迎面来了，他才抬眼看过去，一根金线打了招呼
    gaze({ s, now }) {
      const go = ramp(s, 0.3, 4.2), meet = ramp(s, 3.6, 5), lift = ramp(s, 4.8, 5.8), hi = ramp(s, 5.6, 6.8), gy = 206, X = lerp(92, 190, go), Y = gy + 10 - Math.abs(Math.sin(go * Math.PI * 5)) * 3, ang = lerp(0.66, 0.03, lift), len = lerp(48, 92, lift), fx = lerp(440, 296, meet);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      seg(L, gy + 26, R, gy + 26, PALE, 0.5, 0.9); dash([10, 14], () => seg(L, gy + 38, R, gy + 38, PALE, 0.3, 0.7));
      hut(330, gy + 2, 0.7, ORA, now + 2); palm(268, gy + 1, 40); palm(20, gy + 1, 36);
      for (const jx of [54, 150, 238]) { jar(jx, gy + 4, 18); for (const [dx, hh, c] of [[-3, 12, PINK], [4, 17, AQUA]]) { seg(jx + dx * 0.4, gy - 13, jx + dx * 1.8, gy - 13 - hh, LEAF, 0.9, 0.9); bloom(jx + dx * 1.8, gy - 13 - hh, 3, c, 1, now * 0.2 + jx); } }
      { const x0 = X + 4, y0 = Y - 2, q = g.createLinearGradient(x0, y0, x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len); q.addColorStop(0, `rgba(${GOLD},0.6)`); q.addColorStop(1, `rgba(${GOLD},0.05)`); g.fillStyle = q; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(ang - 0.24) * len, y0 + Math.sin(ang - 0.24) * len); g.lineTo(x0 + Math.cos(ang + 0.24) * len, y0 + Math.sin(ang + 0.24) * len); g.closePath(); g.fill(); for (const e of [-0.24, 0.24]) seg(x0 + Math.cos(ang + e) * 8, y0 + Math.sin(ang + e) * 8, x0 + Math.cos(ang + e) * len * 0.8, y0 + Math.sin(ang + e) * len * 0.8, GOLD, 0.6, 0.8); }
      ell(fx, gy + 19, 13, 3); fill('#1a2747'); ink(LAMP, 0.5 * meet, 0.7); pt(fx, gy + 10, 3.6, LAMP, 0.95 * meet, now + 2);
      { const pts = curve(X + 7, Y - 5, (X + fx) / 2, Y - 34, fx - 6, gy + 5, 16); path(part(pts, hi * 1.2)); ink(GOLD, 0.85, 1.1); flowing(pts, now, '255,240,196', hi, 1.4, 2, 0.4); } ring(fx, gy + 10, 8, GOLD, 0.8 * hi, 0.9);
      me(X, Y, now);
    },
    // 19：心这头大象拴在一根大柱子上（柱顶是经书：思考教法）。它使劲往外挣，绳子绷直了也挣不脱，慢慢站定；他在旁边一直盯着它
    post({ s, now }) {
      const pull = ramp(s, 0.2, 1.2) * (1 - ramp(s, 2.8, 5)), mad = 1 - ramp(s, 2.8, 5.2), gy = 232, px = 112, k = 1.2, ex = 218 + 28 * pull + 2 * Math.sin(now * 9) * pull, look = ramp(s, 1.2, 2.6);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      g.beginPath(); g.rect(px - 9, 98, 18, gy - 98); fill('#3b3014'); ink(GOLD, 0.95, 1.3); for (let m = 0; m < 6; m++) seg(px - 9, 112 + m * 21, px + 9, 112 + m * 21, GOLD, 0.45, 0.8); for (const o of [-4, 3]) seg(px + o, 100, px + o, gy - 8, GOLD, 0.2, 0.6);
      g.beginPath(); g.rect(px - 15, 92, 30, 7); fill('#4a3c1a'); ink(GOLD, 0.95, 1.1); g.beginPath(); g.rect(px - 16, gy - 8, 32, 8); fill('#4a3c1a'); ink(GOLD, 0.95, 1.1);
      book(px, 92, 0.85);
      for (let m = 0; m < 3; m++) { ell(px, gy - 54 + m * 4, 10.5, 2.6); ink(GOLD, 0.95, 1.5); }
      thread(px + 9, gy - 50, ex - 22 * k, gy - 6, 1, GOLD, 0.95, 1.6, -22 * (1 - pull));
      elephant(ex, gy, k, { mad, t: now * 7 }); ring(ex - 22 * k, gy - 6, 4.6, GOLD, 0.95, 1.4);
      for (let m = 0; m < 3; m++) seg(ex + 76 + m * 8, gy - 40 - m * 16, ex + 88 + m * 8, gy - 44 - m * 16, GOLD, 0.6 * pull, 0.9);
      dash([2, 3], () => thread(50, gy - 18, ex - 6, gy - 62, look, GOLD, 0.7, 0.9, 30)); ring(ex + 4, gy - 46, 46, GOLD, 0.22 * look * (1 - mad), 0.8);
      me(44, gy - 12, now);
    },
    // 20：左边是招他喜欢的宝石，右边是惹他反感的人（淡紫）。他心里冒出两团红，各伸出一根线要过去；他不做、不说，线停在半路缩回去，他像旁边那截木头一样待着
    still({ s, now }) {
      const X = 186, Y = 204, gy = 214, want = ramp(s, 0.4, 1.8), hate = ramp(s, 1, 2.4), stop = ramp(s, 2.6, 3.8), cool = ramp(s, 4, 6.8);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      stump(252, gy + 8, 28, 66);
      glow(84, 200, 20, 20, GOLD, 0.45); jewel(84, 202, 9, GOLD, 1); jewel(66, 208, 5, AQUA, 0.9); jewel(100, 209, 4.4, PINK, 0.9); seg(52, gy + 2, 116, gy + 2, PALE, 0.6, 0.9);
      rage(330, 204, 0.6); pt(330, 204, 3.8, VIO, 0.95, now + 3); ell(330, 213, 13, 3); ink(VIO, 0.5, 0.7); spear(322, 200, Math.PI + 0.25, 16, VIO, 0.8);
      { const P = curve(X - 6, Y - 3, 140, 166, 96, 196, 20), q = want * (1 - cool) * 0.66; dash(stop > 0.5 ? [3, 3] : [], () => { path(part(P, q)); ink(RED, 0.9, 1.2); }); if (q > 0.06) { const [ex, ey] = P[Math.min(20, Math.ceil(q * 21) - 1)]; mote(ex, ey, 2.2, RED, 1); } }
      { const P = curve(X + 6, Y - 3, 250, 120, 322, 196, 20), q = hate * (1 - cool) * 0.6; dash(stop > 0.5 ? [3, 3] : [], () => { path(part(P, q)); ink(RED, 0.9, 1.2); }); if (q > 0.06) { const [ex, ey] = P[Math.min(20, Math.ceil(q * 21) - 1)]; rage(ex, ey, 0.9); } }
      glow(X, Y, 22, 22, RED, 0.5 * Math.max(want, hate) * (1 - cool)); glow(X, Y, 22 + 10 * cool, 22 + 10 * cool, GOLD, 0.35 * cool);
      blob(X - 8, Y - 15, 5.4 * want * (1 - 0.8 * cool), 1 - cool); blob(X + 8, Y - 15, 5.4 * hate * (1 - 0.8 * cool), 1 - cool);
      dash([3, 2], () => { seg(X - 14, Y - 24, X - 14, Y + 14, GOLD, 0.75 * stop, 1.1); seg(X + 14, Y - 24, X + 14, Y + 14, GOLD, 0.75 * stop, 1.1); ell(X, Y - 24, 14, 4.6); ink(GOLD, 0.75 * stop, 1.1); g.beginPath(); g.ellipse(X, Y + 14, 14, 4.6, 0, 0, Math.PI); ink(GOLD, 0.75 * stop, 1.1); }); ell(X, Y - 24, 7, 2.3); ink(GOLD, 0.4 * stop, 0.7);
      for (let m = 0; m < 2; m++) ring(X, Y, 9 + m * 4, GOLD, (0.6 - m * 0.25) * stop, 0.9);
      me(X, Y, now);
    },
    // 21：两边的人各往各的方向拉，风也两头吹，他的心在一根细杆上晃。一座大山从底下升起来把它托住，风照样吹，它不动了
    sumeru({ s, now }) {
      const up = ramp(s, 0.8, 4.4), X = 200, base = 258, H = 164, ox = X + (1 - up) * Math.sin(now * 2.6) * 18, oy = base - H - 22;
      sky(1); clouds(0.5); hills(base - 2, L, R, 0.4); ground(base);
      for (let n = 0; n < 12; n++) { const y = 54 + n * 15, dir = n % 2 ? 1 : -1, x0 = L + mod(dir * now * 70 + n * 173, R - L), pts = []; for (let m = 0; m <= 12; m++) pts.push([x0 + dir * m * 8, y + Math.sin(m * 0.6 + n) * 3]); path(pts); ink(PALE, 0.5 * cl(Math.min(x0 - L, R - x0) / 80), 0.9); }
      seg(X, base, ox, oy + 18, GOLD, 0.6 * (1 - up), 1);
      g.save(); g.beginPath(); g.rect(L, base - (H + 4) * up, R - L, 500); g.clip();
      { const M = [[-156, 0], [-118, -40], [-100, -36], [-78, -82], [-60, -76], [-42, -124], [-28, -116], [0, -H], [26, -118], [40, -126], [60, -78], [76, -84], [100, -38], [116, -42], [156, 0]].map(([x, y]) => [X + x, base + y]); path(M); g.closePath(); fill('#1c2a4e'); ink(PALE, 0.95, 1.3);
        for (const [x0, y0, x1, y1] of [[0, -H, -12, -70], [0, -H, 14, -60], [-42, -124, -50, -30], [40, -126, 52, -34], [-78, -82, -84, -14], [76, -84, 84, -16], [-118, -40, -120, -8], [116, -42, 120, -8], [0, -90, -4, -10], [-20, -60, -26, -8], [24, -66, 30, -8]]) seg(X + x0, base + y0, X + x1, base + y1, PALE, 0.32, 0.7);
        path([[X - 12, base - H + 30], [X - 5, base - H + 22], [X + 2, base - H + 31], [X + 9, base - H + 24], [X + 15, base - H + 32]]); ink(WHITE, 0.8, 0.9); for (let m = 1; m < 6; m++) seg(X - 150 + m * 22, base - m * 4, X + 150 - m * 22, base - m * 4, PALE, 0.1, 0.5); }
      g.restore();
      for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, x = X + e * (176 + (n >> 1) * 74 + RND[n + 600][0] * 20), y = base - 8 + RND[n + 600][1] * 6; if (n < 6) seg(x, y - 3, ox + e * 14, oy + 4, LAMP, 0.3, 0.7); pt(x + e * 3 * Math.sin(now * 3 + n), y, 2.8, LAMP, 0.9, now + n); seg(x + e * 6, y, x + e * 12, y, LAMP, 0.5, 0.8); }
      glow(ox, oy, 34, 34, GOLD, 0.35 * up); orb(ox, oy, 17, now); pt(ox, oy, 4.2, GOLD, 1, now);
    },
    // 22：左边：人死以后，身体只是一堆东西，秃鹫把它拖过来拖过去，它一点也不还手。右边：现在，心（金圆）把这一堆当成自己的护着，别人的矛才碰到它，心就红了，替它打回去
    vulture({ s, now }) {
      const gy = 226, tug = Math.sin(now * 2.2), poke = ramp(s, 1, 2.6), flare = ramp(s, 2.6, 4.6), hx = 104 + tug * 5, bx = 286, ex = lerp(430, 352, poke);
      sky(0.9); hills(gy - 2, L, R, 0.4); ground(gy); palm(-110, gy, 36); palm(520, gy, 36); palm(-300, gy, 32); palm(710, gy, 34);
      for (let n = 0; n < 4; n++) { const t = now * 0.5 + n * 1.7, x = 96 + Math.cos(t) * (44 + n * 9), y = 78 + Math.sin(t) * 13 + n * 5; path([[x - 8, y - 3], [x - 3, y], [x, y + 1.5], [x + 3, y], [x + 8, y - 3]]); ink(PALE, 0.8, 1); }
      heap(hx, gy + 10, 1.15, 0.7); dash([2, 3], () => ring(hx, gy - 8, 5, PALE, 0.5, 0.8));
      vulture(hx - 44, gy + 12, 1.2, 1, 0.55 + 0.4 * tug); vulture(hx + 46, gy + 12, 1.1, -1, 0.55 - 0.4 * tug);
      heap(bx, gy + 10, 1.15);
      dash([2, 3], () => { seg(bx - 9, gy - 44, bx - 26, gy + 4, GOLD, 0.7, 0.9); seg(bx + 9, gy - 44, bx + 26, gy + 4, GOLD, 0.7, 0.9); });
      spear(ex - 6, gy - 4, Math.PI + 0.1, 8 + 22 * poke, VIO, 0.95); rage(ex, gy - 4, 0.5); ell(ex, gy + 5, 12, 2.8); ink(VIO, 0.5, 0.7); pt(ex, gy - 4, 3.6, VIO, 0.95, now + 1);
      ring(bx + 30, gy - 4, 4 + 10 * mod(now * 0.8, 1), VIO, 0.7 * ramp(poke, 0.9, 1) * (1 - mod(now * 0.8, 1)), 0.9);
      { const pts = curve(bx + 12, gy - 52, 330, gy - 66, ex - 3, gy - 12, 16); path(part(pts, flare * 1.3)); ink(RED, 0.9, 1.3); flowing(pts, now, RED, flare, 1.6, 3, 0.7); }
      glow(bx, gy - 56, 28, 28, RED, 0.6 * flare); orb(bx, gy - 56, 14, now); rage(bx, gy - 56, 0.9 * flare); mix(bx, gy - 56, 3.8, GOLD, RED, 0.7 * flare, 1, now);
    },
    // 23：把这一堆一层层分开：皮整层揭到左边，一把金色的刀（智慧）把肉剔到右边，骨头一根根拆开排在地上。最中间只剩一个空圈，什么也没有
    peel({ s, now }) {
      const X = 200, gy = 226, skin = ramp(s, 0.5, 2), cut = ramp(s, 1.4, 3.4), flesh = ramp(s, 2, 3.8), bone = ramp(s, 3.4, 5), look = ramp(s, 4.8, 6.6);
      sky(1); hills(gy - 2, L, R, 0.4); ground(gy); palm(-110, gy, 36); palm(520, gy, 36); palm(-300, gy, 32); palm(710, gy, 34);
      // 中间：找过了，没有
      dash([3, 3], () => ring(X, gy - 30, 17, GOLD, 0.85 * look, 1.2)); glow(X, gy - 30, 26, 26, GOLD, 0.18 * look); for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU + now * 0.2; seg(X + Math.cos(t) * 21, gy - 30 + Math.sin(t) * 21, X + Math.cos(t) * 25, gy - 30 + Math.sin(t) * 25, GOLD, 0.6 * look, 0.8); }
      // 骨头
      for (let m = 0; m < 7; m++) { const q = ramp(bone * 1.4 - m * 0.06, 0, 1), a0 = -1.2 + m * 0.4, cx = lerp(X + (m - 3) * 5, X - 72 + m * 24, q), cy = lerp(gy - 24, gy + 14, q), t = lerp(a0, Math.PI / 2 + (m % 2 ? 0.2 : -0.2), q), l = 13, al = ramp(s, 1.8, 3), ux = Math.cos(t), uy = Math.sin(t) * 0.6; seg(cx - ux * l, cy - uy * l, cx + ux * l, cy + uy * l, FOOD, 0.95 * al, 3); for (const e of [-1, 1]) for (const o of [-1, 1]) { ell(cx + e * ux * l - o * uy * 2.6, cy + e * uy * l + o * ux * 2.6, 2.3, 2.3); fill(`rgba(${FOOD},${al})`); } }
      // 肉
      at(X + 96 * flesh, gy + 2 - 6 * Math.sin(Math.PI * flesh), 0.22 * flesh, () => { g.scale(2, 2); heapPath(); fill(`rgba(120,60,76,${0.5 - 0.2 * flesh})`); dash(flesh > 0.6 ? [3, 2] : [], () => { heapPath(); ink(PINK, 0.95, 0.7); }); for (let m = 0; m < 4; m++) { g.beginPath(); g.ellipse(-14 + m * 9, -8, 3, 7, 0, -1, 1); ink(PINK, 0.4, 0.5); } });
      // 皮
      at(X - 100 * skin, gy + 4 - 24 * Math.sin(Math.PI * skin) - 2 * skin, -0.3 * skin, () => { g.scale(2.5, 2.5); if (skin < 0.5) { heapPath(); fill('#1c2748'); } dash(skin > 0.6 ? [3, 2] : [], () => { heapPath(); ink(PALE, 0.95, 0.6); }); g.save(); g.scale(0.86, 0.84); heapPath(); ink(PALE, 0.4, 0.4); g.restore(); });
      // 智慧这把刀
      { const kx = lerp(96, 246, cut), ky = lerp(110, gy - 52, Math.sin(Math.PI * cut * 0.5)) - 20 * ramp(s, 3.6, 4.6), t = lerp(0.9, 0.5, cut), a = ramp(s, 1.2, 1.7); at(kx, ky, t, () => { g.globalAlpha = a; glow(8, 0, 30, 12, GOLD, 0.45); path([[-4, -2.4], [24, -2.4], [32, 1], [24, 2.6], [-4, 2.6]]); g.closePath(); fill('rgba(255,236,180,0.9)'); ink(GOLD, 1, 1); seg(-4, -4.4, -4, 4.4, GOLD, 1, 1.6); seg(-4, 0, -16, 0, GOLD, 1, 3); }); }
    },
    // 24：把身体看成一条船。他坐在船上掌着桨，想去哪里船就去哪里：朝着对岸等着的众生划过去
    boat({ s, now }) {
      const top = 172, go = ramp(s, 0.5, 5.8), bx = lerp(40, 222, go), wy = sea(bx, 2, 0.08, top), by = wy + 6, tilt = Math.sin(now * 1.2) * 0.035;
      sky(1);
      hills(top + 2, 236, R, 0.6); hills(top + 2, L, -40, 0.5);
      for (const [x0, x1] of [[244, R], [L, -34]]) { path([[x0, top + 6], [x0 + (x1 > x0 ? 22 : -22), top - 4], [x1, top - 6], [x1, top + 8]]); g.closePath(); fill(LAND); ink(PALE, 0.7, 1); }
      for (let n = 0; n < 26; n++) { const a = RND[n + 630], x = n < 16 ? 272 + n * 34 + a[0] * 14 : -60 - (n - 16) * 36 - a[0] * 14, y = top - 10 + a[1] * 5; pt(x, y, 2.6, LAMP, 0.9, now + n); ring(x, y, 5.6, GOLD, 0.7 * ramp(go, 0.6, 1) * (x < 420 && x > 250 ? 1 : 0), 0.8); }
      water(0, 2, 0.08, top);
      dash([3, 4], () => { path(curve(bx + 54, by - 12, 280, by - 26, 310, top + 2, 14)); ink(GOLD, 0.65, 1); path(curve(40, sea(40, 2, 0.08, top) + 2, (40 + bx) / 2, by + 10, bx - 56, by, 14)); ink(GOLD, 0.35, 0.8); });
      for (let m = 0; m < 4; m++) seg(bx - 62 - m * 22, by + 2 + (m % 2) * 3, bx - 74 - m * 22, by + 2 + (m % 2) * 3, LAMP, 0.5 - m * 0.1, 0.9);
      at(bx, by, tilt, () => {
        g.scale(1.3, 1.3);
        seg(-26, -15, -46, 12, GOLD, 0.95, 1.6); path([[-44, 6], [-51, 16], [-45, 18], [-41, 8]]); g.closePath(); fill('#3b3014'); ink(GOLD, 0.9, 1);
        g.beginPath(); g.moveTo(-40, -11); g.quadraticCurveTo(-30, 12, 0, 12); g.quadraticCurveTo(30, 12, 42, -13); g.quadraticCurveTo(46, -19, 44, -24); g.quadraticCurveTo(38, -10, 0, -6); g.quadraticCurveTo(-30, -6, -40, -11); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.4);
        for (let m = -3; m <= 3; m++) seg(m * 9, -5 + Math.abs(m) * 0.3, m * 8, 9 - Math.abs(m) * 1.6, GOLD, 0.4, 0.6); path(curve(-36, -2, 0, 9, 38, -5, 10)); ink(GOLD, 0.45, 0.6);
        seg(-4, -16, -26, -15, GOLD, 0.8, 1); glow(-2, -18, 18, 18, GOLD, 0.45); pt(-2, -18, 4, GOLD, 1, now);
      });
      water(3, 5, 0.08, top);
    },
    // 25：一只鹭鸟站在浅水里，抬腿、落脚，水面没有一圈波纹；它收起脖子等着，一下子啄下去，鱼已经在嘴里了。岸上一只猫也压低了身子往前挪
    heron({ s, now }) {
      const gy = 202, wl = 214, bed = 248, k = 1.4, step = ramp(s, 0.5, 2.6), coil = ramp(s, 2.6, 4.2), strike = ramp(s, 4.4, 4.9), lift = ramp(s, 5.2, 6.6), X = 146 + 16 * step, hit = strike * (1 - lift);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy);
      g.fillStyle = '#0d1a38'; g.fillRect(L, wl, R - L, 300); seg(L, wl, R, wl, PALE, 0.8, 1.1);
      for (let n = 0; n < 40; n++) { const a = RND[n + 660], x = L + a[0] * (R - L), y = wl + 6 + a[1] * 40, w = 8 + a[2] * 12; if (Math.abs(x - X) < 46 && y < wl + 14) continue; seg(x, y, x + w, y, LAMP, 0.28, 0.7); }
      for (const [rx, n0] of [[40, 0], [70, 1], [372, 2], [-150, 3], [-260, 4], [520, 5], [640, 6]]) for (let m = 0; m < 5; m++) { const sw = Math.sin(now * 0.9 + m + n0) * 2; path(curve(rx + m * 5, wl + 6, rx + m * 5 + sw, wl - 20, rx + m * 6 - 6 + (m % 3) * 5 + sw * 2, wl - 36 - (m % 2) * 10, 8)); ink(LEAF, 0.7, 0.9); }
      // 猫
      at(330 - 14 * ramp(s, 0.5, 5), gy + 4, 0, () => { g.scale(1.25, 1.25); for (const lx of [-9, -5, 7, 11]) seg(lx, -5, lx - 2, 0, PALE, 0.95, 2); path(curve(13, -8, 24, -8, 28, -3 + Math.sin(now * 2) * 1.5, 8)); ink(PALE, 0.95, 1.6); ell(0, -7.5, 14, 5.2); fill('#1b2646'); ink(PALE, 0.95, 1.1); ell(-15, -10, 5.6, 5); fill('#1b2646'); ink(PALE, 0.95, 1.1); for (const e of [-1, 1]) { path([[-15 + e * 4.6 - 1.8, -13.4], [-15 + e * 4.6, -18.4], [-15 + e * 4.6 + 1.8, -13.4]]); ink(PALE, 0.95, 1); } for (const e of [-1, 1]) seg(-19, -9, -26, -9 + e * 1.6, PALE, 0.6, 0.5); ell(-17, -11, 0.9, 0.9); fill(`rgba(${GOLD},1)`); });
      // 鹭
      const hx = lerp(lerp(15, 7, coil), 34, hit), hy = lerp(lerp(-82, -72, coil), -27, hit), ba = lerp(lerp(0.2, 0.42, coil), 1.0, hit), tx = hx + Math.cos(ba) * 21, ty = hy + Math.sin(ba) * 21;
      const wx = (lx) => X + lx * k, wyy = (ly) => bed + ly * k, caught = strike > 0.9;
      if (!caught) at(227 + Math.sin(now * 1.1) * 4, 232, 0, () => { g.beginPath(); g.ellipse(0, 0, 8, 3.2, 0, 0, TAU); fill('#22345c'); ink(LAMP, 0.9, 1); path([[7, 0], [13, -3.4], [13, 3.4]]); g.closePath(); ink(LAMP, 0.9, 1); ell(-4.4, -0.6, 0.8, 0.8); fill(`rgba(${GOLD},1)`); });
      at(X, bed, 0, () => {
        g.scale(k, k);
        seg(-3, -38, -4, -18, LAMP, 0.95, 1.3); seg(-4, -18, -3, 0, LAMP, 0.95, 1.3); seg(-3, 0, 3, 0, LAMP, 0.8, 1);
        { const up = Math.sin(Math.PI * step) * 12, fxx = 4 + 6 * step; seg(3, -38, fxx + 5 * Math.sin(Math.PI * step), -19 - up * 0.6, LAMP, 0.95, 1.3); seg(fxx + 5 * Math.sin(Math.PI * step), -19 - up * 0.6, fxx, -up, LAMP, 0.95, 1.3); seg(fxx, -up, fxx + 6, -up + 0.5, LAMP, 0.8, 1); }
        for (let m = 0; m < 4; m++) seg(-14, -44 + m, -30 - m * 2, -36 + m * 3, LAMP, 0.8, 0.9);
        ell(-3, -46, 17, 9, -0.25); fill('#22345c'); ink(LAMP, 0.95, 1.2); path(curve(-16, -44, -4, -38, 8, -46, 8)); ink(LAMP, 0.5, 0.7); path(curve(-14, -48, -2, -43, 9, -49, 8)); ink(LAMP, 0.35, 0.6);
        { const mx = (9 + hx) / 2 + 9 * (1 - hit) + 4 * coil, my = (-50 + hy) / 2, N = curve(9, -50, mx + 6, -50, mx, my, 8).concat(curve(mx, my, mx - 7 * (1 - hit), hy + 8, hx, hy, 8)); path(N); ink(LAMP, 0.95, 4.6); path(N); ink('34,52,92', 1, 2.8); }
        ell(hx, hy, 4.6, 3.6, ba * 0.5); fill('#22345c'); ink(LAMP, 0.95, 1.1); path(curve(hx - 3, hy - 2, hx - 12, hy - 6, hx - 17, hy - 1, 6)); ink(LAMP, 0.8, 0.8);
        path([[hx + Math.cos(ba - 0.5) * 4, hy + Math.sin(ba - 0.5) * 4], [tx, ty], [hx + Math.cos(ba + 0.5) * 4, hy + Math.sin(ba + 0.5) * 4]]); g.closePath(); fill(`rgba(${GOLD},0.9)`); ink(GOLD, 1, 0.9);
        ell(hx + 1, hy - 0.8, 0.8, 0.8); fill(`rgba(${GOLD},1)`);
      });
      if (caught) at(wx(tx - Math.cos(ba) * 3), wyy(ty - Math.sin(ba) * 3), ba + Math.PI / 2 + Math.sin(now * 9) * 0.15 * (1 - lift), () => { g.beginPath(); g.ellipse(0, 0, 8, 3.2, 0, 0, TAU); fill('#22345c'); ink(LAMP, 0.95, 1); path([[7, 0], [13, -3.4], [13, 3.4]]); g.closePath(); ink(LAMP, 0.9, 1); });
      if (strike > 0.5 && lift < 1) for (let m = 0; m < 2; m++) { const t = mod(now * 0.9 + m / 2, 1); ell(227, wl + 1, 6 + t * 18, 1.4 + t * 3); ink(LAMP, 0.6 * (1 - lift) * (1 - t), 0.8); }
      seg(wx(-4) - 5, wl, wx(-4) + 5, wl, LAMP, 0.5, 0.7);
    },
    // 26：他看着每一个众生，目光一根根伸过去，像把他们喝进来：他们的光顺着线流到他这里。他头上亮起一团没有样子的光：将来成佛，靠的正是他们
    drink({ s, now }) {
      const X = 200, Y = 214, gy = 152, see = ramp(s, 0.5, 3.6), bud = ramp(s, 3.8, 6.6);
      sky(1); hills(gy - 2, L, R, 0.4); ground(gy);
      FIELD.forEach(([x, u, w], n) => {
        const y = lerp(166, 260, u), d = Math.hypot(x - X, (y - Y) * 1.6), r = lerp(2.2, 3.2, u); if (d < 34) return;
        const q = ramp(see * 1.6 - d / 700 - w * 0.2, 0, 0.4);
        if (d < 300 && q > 0.01) { const pts = curve(X, Y - 5, (X + x) / 2, Math.min(y, Y) - 20 - d * 0.1, x, y - 4, 16); path(part(pts, q)); ink(GOLD, 0.5, 0.8); flowing(pts, now, '255,240,196', ramp(q, 0.8, 1), 1.3, 2, -0.3, n * 0.13); }
        pt(x, y, r, LAMP, 0.9, now + n); ring(x, y, r + 3.4, GOLD, 0.75 * q, 0.9);
      });
      seg(X, Y - 8, X, 102, GOLD, 0.7 * bud, 1.2); for (let m = 0; m < 3; m++) { const t = mod(now * 0.4 + m / 3, 1); mote(X, lerp(Y - 8, 102, t), 1.4, '255,240,196', bud * Math.sin(Math.PI * t)); }
      glow(X, 84, 70 * bud, 60 * bud, WHITE, 0.4 * bud); high(X, 84, 5.4, bud, now, 2);
      glow(X, Y, 20 + 16 * see, 20 + 16 * see, GOLD, 0.25 + 0.25 * see);
      me(X, Y, now);
    },
    // 27：夜里他在草棚下躺下，光暗下去、贴着席子，旁边那点青白的光（正知）一直亮着。天一亮，他一下子就起来了
    sleep({ s, now }) {
      const down = ramp(s, 0.2, 1.3), day = ramp(s, 3.6, 5.8), rise = ramp(s, 4.6, 5.6), gy = 222, lie = down * (1 - rise), X = lerp(190, 226, lie), Y = lerp(gy - 8, gy + 5, lie);
      sky(1); moon(318, 62, 1 - day); dawn(day * 0.85); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      glow(-30, gy - 2, 260 * day, 70 * day, '255,226,158', 0.5 * day);
      for (const px of [112, 288]) { seg(px, gy + 12, px, 150, PALE, 0.9, 2); seg(px - 3, 152, px + 3, 152, PALE, 0.9, 1); }
      path([[92, 156], [200, 112], [308, 156]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -8; n <= 8; n++) seg(200 + n * 3, 116, 200 + n * 12.5, 154, PALE, 0.25, 0.6);
      path([[140, gy + 2], [268, gy + 2], [260, gy + 17], [130, gy + 17]]); g.closePath(); fill('#22345c'); ink(PALE, 0.85, 1); for (let m = 1; m < 9; m++) seg(140 + m * 14, gy + 3, 131 + m * 14, gy + 16, PALE, 0.2, 0.5);
      ell(248, gy + 6, 12, 4); fill('#2b3f6c'); ink(PALE, 0.9, 0.9);
      // 正知：睡着也亮着
      glow(156, gy - 4, 14 + 2 * Math.sin(now * 1.4), 14 + 2 * Math.sin(now * 1.4), AQUA, 0.45); pt(156, gy - 4, 3, AQUA, 0.95, now); ring(156, gy - 4, 7, AQUA, 0.6, 0.8);
      glow(X - 22 * lie, gy + 7, 46 * lie, 7 * lie, GOLD, 0.4 * lie);
      for (let m = 0; m < 3; m++) { const t = mod(now * 0.25 + m / 3, 1); ring(X, Y, 6 + t * 10, GOLD, 0.35 * lie * (1 - t), 0.7); }
      for (let m = -2; m <= 2; m++) seg(X + m * 5, Y - 12, X + m * 7, Y - 19 - (2 - Math.abs(m)) * 3, GOLD, 0.8 * rise, 1);
      glow(X, Y, 22 * rise, 22 * rise, GOLD, 0.4 * rise);
      pt(X, Y, 4.4 - 1.2 * lie, GOLD, 1 - 0.5 * lie, now);
    },
    // 28：一架架都是经书，往两边排开去。他从这一部看到那一部，又回头再看，走过的路一道叠一道；看过的那几部越来越亮
    books({ s, now }) {
      const gy = 216, BX = [96, 200, 304], ROUTE = [1, 0, 1, 2, 1], f = ramp(s, 0.5, 6.6) * 4, leg = Math.min(3, Math.floor(f)), t = ease(f - leg), X = lerp(BX[ROUTE[leg]], BX[ROUTE[leg + 1]], t), Y = gy + 18 - Math.sin(Math.PI * t) * 5;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy);
      for (let n = -5; n <= 7; n++) { if (n >= 0 && n < 3) continue; g.globalAlpha = 0.55; book(96 + n * 104, gy, 0.95); g.globalAlpha = 1; }
      BX.forEach((x, n) => { const seen = ROUTE.slice(0, leg + 1).filter((r) => r === n).length + (ROUTE[leg + 1] === n && t > 0.95 ? 1 : 0); glow(x, gy - 18, 30 + seen * 9, 20 + seen * 6, GOLD, 0.16 * seen); book(x, gy, 1.15); for (let m = 0; m < seen; m++) { g.beginPath(); g.arc(x, gy - 30, 12 + m * 5, Math.PI * 1.2, Math.PI * 1.8); ink(GOLD, 0.85, 1.1); } });
      for (let m = 0; m <= leg; m++) { const a = BX[ROUTE[m]], b = BX[ROUTE[m + 1]], pts = curve(a, gy - 40, (a + b) / 2, gy - 84 - m * 13, b, gy - 40, 14); dash([4, 3], () => { path(m < leg ? pts : part(pts, t)); ink(GOLD, 0.75, 1.2); }); }
      { const n = ROUTE[t > 0.5 ? leg + 1 : leg], near = 1 - Math.sin(Math.PI * t), pts = curve(BX[n], gy - 22, (BX[n] + X) / 2 + 12, gy - 8, X + 3, Y - 5, 12); path(pts); ink(GOLD, 0.8 * near, 1); flowing(pts, now, '255,240,196', near, 1.3, 2, 0.5); }
      me(X, Y, now);
    },
    // 29：左边病床上的人只把药方念了一遍又一遍，桌上那碗药没动，他身上的红一点没退。右边，他从经书那里起步，一级一级真的往上走，走过的台阶亮起来
    recite({ s, now }) {
      const gy = 228, climb = ramp(s, 1.4, 6.2) * 3, i0 = Math.min(2, Math.floor(climb)), t = ease(climb - i0), sx = (i) => 256 + i * 30, sy = (i) => gy - i * 18, px = 60, py = gy - 25;
      sky(0.9); hills(gy - 2, L, 250, 0.45); ground(gy); stairs(sx, sy, 14, gy); palm(-110, gy, 38); hut(-240, gy + 2, 0.75, ORA, now); palm(-350, gy, 34);
      // 病人和药方
      seg(52, gy - 14, 162, gy - 14, PALE, 0.95, 1.8); seg(52, gy - 17, 162, gy - 17, PALE, 0.5, 0.7); for (const e of [56, 158]) seg(e, gy - 14, e, gy, PALE, 0.95, 1.6); seg(52, gy - 14, 52, gy - 34, PALE, 0.95, 1.8); ell(64, gy - 19, 9, 3); fill('#22345c'); ink(PALE, 0.8, 0.8);
      path(curve(px + 10, py + 5, 110, py - 2, 156, py + 9, 14)); ink(LAMP, 0.6, 1);
      glow(px, py, 20 + 3 * Math.sin(now * 2), 20 + 3 * Math.sin(now * 2), RED, 0.6); rage(px, py, 0.65);
      at(px + 34, py - 26, -0.18, () => { glow(0, 0, 26, 12, FOOD, 0.3); g.beginPath(); g.roundRect(-19, -6, 38, 12, 2); fill('#2c2e40'); ink(FOOD, 0.95, 1); for (let m = 0; m < 3; m++) dash([3, 2], () => seg(-15, -3 + m * 3, 15 - (m === 2 ? 9 : 0), -3 + m * 3, GOLD, 0.9, 0.7)); ell(-12, 0, 1, 1); fill(`rgba(${FOOD},1)`); });
      thread(px + 4, py - 4, px + 22, py - 20, 1, LAMP, 0.7, 0.8, 2);
      for (let n = 0; n < 3; n++) { const q = mod(now * 0.35 + n / 3, 1); dash([2, 3], () => { g.beginPath(); g.arc(px, py, 10 + q * 34, -1.9, -0.3); ink(PALE, 0.6 * (1 - q), 0.9); }); }
      pt(px, py, 3.8, LAMP, 0.8, now + 2);
      seg(176, gy - 22, 214, gy - 22, PALE, 0.9, 1.4); seg(180, gy - 22, 178, gy, PALE, 0.8, 1.1); seg(210, gy - 22, 212, gy, PALE, 0.8, 1.1); jar(183, gy - 22, 13, 0.8); bowl(199, gy - 27, 1.3, 1, GOLD);
      // 他：用身体去读
      const X = lerp(sx(i0) + 15, sx(i0 + 1) + 15, t), Y = lerp(sy(i0 + 1) - 9, sy(i0 + 2) - 9, t) - Math.sin(Math.PI * t) * 8;
      for (let i = 0; i <= i0 + (t > 0.97 ? 1 : 0); i++) { seg(sx(i), sy(i + 1), sx(i + 1), sy(i + 1), GOLD, 0.95, 2); glow(sx(i) + 15, sy(i + 1), 18, 6, GOLD, 0.4); }
      dash([3, 4], () => { const P = [[X, Y + 7]]; for (let i = i0 + 2; i < 9; i++) P.push([sx(i) + 15, sy(i + 1) - 2]); if (P.length > 1) { path(P); ink(GOLD, 0.55, 1); } });
      glow(X, Y, 22, 22, GOLD, 0.4); me(X, Y, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
