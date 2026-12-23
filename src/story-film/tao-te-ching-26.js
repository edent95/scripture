// 《道德经》第 26 章的画面：根埋在土里的树和断了根的草；乱撞的光点跟上中间不动的那一点；从早走到晚的人和牛车；掀开车篷的辎重；挂满灯的高楼；两颗心，一颗乱一颗平；灯火留在后面；排到天边的兵车；丢下粮车往前冲的君主；没了根倒下的树；中间空了又撞成一团的光点；天亮了接着走。没有情节，只画经文说的关系。
// 和第 1 到 25 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；王 = 紫光，在高台的伞盖下（第 17、23、25 章）；急躁、心被搅动 = 橙色（第 3、12、13 章）；心 = 一个圆圈（第 3、20 章）；虚线 = 已经没有的、本来的样子（第 14、15 章）。
// 这一章自己的说法：重 = 土里的根、装满东西的牛车；失去根本、失去主宰，用开头那两幅画再演一次，这次少了底下的根、中间的那一点。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';

export const BEATS = [
  { at: '重是轻的根本', set: 'root', dur: 7.5, p: {} },
  { at: '静是躁的主宰', set: 'still', dur: 8, p: {} },
  { at: '所以圣人整天走路', set: 'day', dur: 8, p: {} },
  { at: '都不离开装载行李的车', set: 'cart', dur: 7.5, p: {} },
  { at: '即使有华丽的景观', set: 'sights', dur: 7.5, p: {} },
  { at: '也安然处之', set: 'hearts', dur: 7, p: {} },
  { at: '超脱在外', set: 'beyond', dur: 8, p: {} },
  { at: '为什么拥有万辆兵车', set: 'army', dur: 7.5, p: {} },
  { at: '却以自身的轻率', set: 'rush', dur: 7.5, p: {} },
  { at: '轻率就失去根本', set: 'fall', dur: 7, p: {} },
  { at: '急躁就失去主宰', set: 'lost', dur: 8, p: {} },
  { at: '最后回到路上', set: 'morning', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const LAND = '#111a33', SOIL = '#1c1a2c', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', KING = '204,160,246', GREY = '176,188,220', PINK = '236,190,214', GRAIN = '226,196,130';

const TUFTS = (() => { const q = seeded(2601); return Array.from({ length: 160 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const STONES = (() => { const q = seeded(2603); return Array.from({ length: 90 }, () => [L + q() * (R - L), q(), 1.4 + q() * 3.4, q() * 3]); })();
// 树：高约 100，原点在地面。枝 [x0,y0,x1,y1,粗]，叶 [x,y,角度,先后]
const TREE = (() => { const q = seeded(2543), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();
// 根：往下、往两边长，越长越细；每条是一串点 [x, y, 粗]
const ROOTS = (() => {
  const q = seeded(2617), out = [];
  const grow = (x, y, t, len, w, d) => { const pts = [[x, y, w]], N = 10; for (let n = 1; n <= N; n++) { t += (q() - 0.5) * 0.32; x += Math.sin(t) * (len / N); y += Math.max(0.3, Math.cos(t)) * (len / N); pts.push([x, y, w * (1 - 0.72 * (n / N))]); if (d && (n === 4 || n === 7)) grow(x, y, t + (n === 4 ? 1 : -1) * (0.5 + q() * 0.35), len * 0.52, w * 0.46, d - 1); } out.push(pts); };
  for (const [t, len, w] of [[-1.2, 104, 8], [-0.62, 92, 9], [0.03, 84, 11], [0.6, 94, 9], [1.2, 106, 8]]) grow(t * 5, 2, t, len, w, 2);
  return out;
})();
// 绕着中间走的光点：[第几圈的半径, 角度, 快慢, 三个随机]
const RINGS = [36, 60, 86, 114, 150, 194, 246, 306, 374, 450];
const SPARKS = (() => { const q = seeded(2621), out = []; RINGS.forEach((r, m) => { const N = Math.round(6 + r / 9); for (let n = 0; n < N; n++) out.push([r, (n / N) * TAU + m, 0.5 / (1 + m * 0.35), q(), q(), q()]); }); return out; })();
const CROWD = (() => { const q = seeded(2633); return Array.from({ length: 30 }, (_, n) => [n % 2 ? 1 : -1, ((n >> 1) + 0.2 + q() * 0.6) / 15, q(), q()]); })();
const FLECKS = (() => { const q = seeded(2639); return Array.from({ length: 34 }, () => [q(), q(), q(), q()]); })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, horse, ink, jar, light, moon, path, ring, seg, sky, spokes } = K;
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5]) => { g.save(); g.setLineDash(d); f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now) => { haze(x, y, r * 5, 0.55); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.rect(-22, -28, 44, 28); fill('#26335a'); ink(PALE, 0.95, 1.3); shape([[-31, -27], [-17, -47], [17, -47], [31, -27]], '#17223f', PALE); for (let n = -5; n <= 5; n++) seg(n * 3.2, -46, n * 5.6, -28, PALE, 0.35, 0.6); for (const [wx, w, h, b] of [[-10, 10, 9, -20], [9, 11, 20, -20]]) { g.beginPath(); g.rect(wx - w / 2, b, w, h); fill(`rgba(255,220,146,${0.2 + 0.65 * lit})`); ink(GOLD, 0.9, 0.9); } });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); seg(0, 0, 0, -26, LEAF, 0.9, 3); for (const [cx, cy, r] of [[-11, -34, 13], [11, -34, 13], [0, -48, 14]]) { ell(cx, cy, r, r * 0.9); fill('#1c3a4a'); ink(LEAF, 0.9, 1.1); g.beginPath(); g.arc(cx, cy, r * 0.6, 0.4, 2.4); ink(LEAF, 0.5, 0.7); } });
  const flower = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now + x) * 1.4; for (const [fx, h] of [[-9, 20], [0, 29], [9, 22]]) { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(fx * 0.3, -h * 0.7, fx + w, -h); ink(LEAF, 0.95, 1.4); for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; ell(fx + w + Math.cos(t) * 4.2, -h + Math.sin(t) * 4.2, 3.2, 2.3, t); fill(`rgba(${PINK},0.95)`); } ell(fx + w, -h, 2.3, 2.3); fill(`rgba(${GOLD},1)`); } });

  /** 树，底在 (x, y)。blow 风多大，tilt 倒了多少 */
  const tree = (x, y, z, now, blow = 0.3, tilt = 0) => at(x, y, tilt, () => {
    g.scale(z, z); const S = Math.sin(tilt), C = Math.cos(tilt), lay = (px, py, up = 0) => { const d = tilt > 0.1 ? Math.max(0, px * S + py * C + 2 + up) : 0; return [px - d * S, py - d * C]; }, b = (px, py) => px + (3 + Math.sin(now * 2.4 + py * 0.02) * 2.2) * blow * (Math.max(0, -py) / 60) ** 1.6;
    for (const [x0, y0, x1, y1, w] of TREE.limbs) seg(...lay(b(x0, y0), y0), ...lay(b(x1, y1), y1), BARK, 1, w);
    for (const [lx, ly, t, o] of TREE.leaves) { const j = blow * 2.6; const [X, Y] = lay(b(lx, ly), ly, o * 15); ell(X + Math.sin(now * 7 + o * 40) * j, Y + Math.cos(now * 6 + o * 30) * j * 0.6, 6.4, 3.8, t * (1 - 0.6 * blow) + Math.sin(now * 8 + o * 20) * 0.35 * blow); fill(`rgba(${LEAF},${0.5 + 0.45 * o})`); }
  });
  const roots = (x, y, z, ghost = 0) => at(x, y, 0, () => { g.scale(z, z);
    if (ghost) { dashed(() => ROOTS.forEach((pts) => { path(pts); ink(GREY, 0.85 * ghost, pts[0][2] > 6 ? 1.6 : 1); }), [3.4, 3.6]); return; }
    for (const [c, a, e] of [[BARK, 1, 1.6], ['92,72,76', 1, 0]]) for (const pts of ROOTS) for (let n = 1; n < pts.length; n++) seg(pts[n - 1][0], pts[n - 1][1], pts[n][0], pts[n][1], c, a, Math.max(0.7, pts[n][2] + e));
  });
  /** 剖开的土：地面以上是夜色，地面以下看得见石子 */
  const earth = (H, half) => { ground(H, 0.95, SOIL); for (const d of [7, 13]) seg(L, H + d, R, H + d, CLAY, 0.16, 0.8); for (const [x, v, r, t] of STONES) if (Math.abs(x - 200) < half + 10) { ell(x, H + 18 + v * 118, r * 1.3, r, t); ink(CLAY, 0.3, 0.8); } };
  /** 从左往右的风：几条带卷的长线 */
  const gust = (y0, y1, now, a, half) => { for (let n = 0; n < 8; n++) { const w = half * 2 + 260, t = (now * 0.42 + n * 0.377) % 1, x = 200 - half - 200 + t * w, y = lerp(y0, y1, ((n * 5) % 8) / 7), pts = []; for (let k = 0; k <= 20; k++) pts.push([x + k * 6, y + Math.sin(k * 0.28 + n) * 5]); for (let k = 1; k <= 11; k++) { const u = k * 0.42, r = 9 - k * 0.55; pts.push([x + 120 + Math.sin(u) * r, y + Math.sin(5.6 + n) * 5 - 9 + Math.cos(u) * r]); } path(pts); ink(LAMP, a * 0.75 * Math.sin(Math.PI * t), 1.3); } };
  /** 断了根的一团草，滚着走 */
  const weed = (x, y, r, t) => at(x, y - r, t, () => { for (let n = 0; n < 22; n++) { const a = (n / 22) * TAU, b = a + 1.7 + (n % 3) * 0.4; g.beginPath(); g.moveTo(Math.cos(a) * r, Math.sin(a) * r); g.quadraticCurveTo(Math.cos(a + 0.9) * r * 0.2, Math.sin(a + 0.9) * r * 0.2, Math.cos(b) * r * 0.96, Math.sin(b) * r * 0.96); ink(n % 2 ? LEAF : GRAIN, 0.9, 1.1); } });

  /** 牛，头朝右，蹄在 y=0。step 走路的步子 */
  const ox = (x, y, k, step) => at(x, y, 0, () => {
    g.scale(k, k); const C = '#5b4a4c', E = CLAY;
    for (const [lx, ph] of [[-30, 0], [-22, 2.2], [16, 1.1], [24, 3.3]]) { const w = Math.sin(step + ph) * 7; for (const [c, d, e] of [[E, 5.4, 0], ['91,74,76', 3, 2]]) { g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, -e); ink(c, 1, d); } }
    g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-20, -54, 4, -52); g.quadraticCurveTo(14, -62, 26, -54); g.quadraticCurveTo(38, -56, 45, -62); g.quadraticCurveTo(55, -66, 60, -56); g.lineTo(65, -44); g.quadraticCurveTo(61, -38, 54, -41); g.quadraticCurveTo(46, -42, 42, -36); g.quadraticCurveTo(36, -21, 20, -22); g.quadraticCurveTo(-8, -16, -30, -24); g.quadraticCurveTo(-42, -30, -38, -46); g.closePath(); fill(C); ink(E, 1, 1.7);
    for (let n = 0; n < 8; n++) { g.beginPath(); g.moveTo(-31 + n * 7, -45); g.quadraticCurveTo(-27 + n * 7, -34, -32 + n * 7, -26); ink(E, 0.28, 0.8); }
    g.beginPath(); g.moveTo(47, -62); g.quadraticCurveTo(42, -76, 53, -80); ink(LAMP, 1, 2.4); g.beginPath(); g.moveTo(52, -63); g.quadraticCurveTo(54, -76, 63, -76); ink(LAMP, 1, 2.4); ell(45, -57, 5.4, 2.4, 2.6); fill(C); ink(E, 1, 1.1); ell(55, -54, 1.4, 1.4); fill(`rgba(${LAMP},1)`);
    g.beginPath(); g.moveTo(-38, -44); g.quadraticCurveTo(-48, -32, -43 + Math.sin(step) * 2, -16); ink(E, 1, 1.5); ell(-43 + Math.sin(step) * 2, -13, 2.2, 4); fill(`rgb(${E})`);
  });
  const sack = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-9, 0); g.bezierCurveTo(-15, -6, -12, -18, -4, -20); g.lineTo(-7, -26); g.lineTo(7, -26); g.lineTo(4, -20); g.bezierCurveTo(12, -18, 15, -6, 9, 0); g.closePath(); fill('#6a5636'); ink(GRAIN, 1, 1.4); seg(-5, -20, 5, -20, GOLD, 1, 2); for (const e of [-4, 1, 5]) seg(e, -15, e - 1.4, -4, GRAIN, 0.4, 0.8); });
  /** 牛车：原点在车轮着地的地方，车头朝右，牛在 x=104。open 车篷掀开几分 */
  const oxcart = (x, y, z, step, roll, open = 0) => at(x, y, 0, () => {
    g.scale(z, z); ox(106, 0, 0.8, step);
    seg(40, -34, 132, -40, CLAY, 1, 3); seg(130, -48, 134, -28, CLAY, 1, 2.6); // 车辕和牛轭
    const hood = () => { g.beginPath(); g.moveTo(-54, -36); g.bezierCurveTo(-60, -72, -44, -92, -4, -92); g.bezierCurveTo(36, -92, 52, -72, 46, -36); g.closePath(); };
    hood(); fill('#1b2038');
    if (open > 0.01) { g.save(); g.globalAlpha *= open; haze(-4, -58, 46, 0.45);
      for (const [q, c] of [[0, '#7a4258'], [1, '#3f5a86'], [2, '#7a4258']]) { g.beginPath(); g.roundRect(-51, -44 - q * 8, 26, 8, 3.6); fill(c); ink(LAMP, 0.95, 1); }
      sack(-13, -36, 1.05); sack(7, -36, 1.05); sack(-3, -51, 0.95); jar(26, -36, 30, 1);
      g.beginPath(); g.moveTo(-47, -72); g.bezierCurveTo(-51, -58, -25, -58, -29, -72); g.closePath(); fill('#39415f'); ink(LAMP, 1, 1.2); seg(-50, -72, -26, -72, LAMP, 1, 1.8); g.beginPath(); g.arc(-38, -72, 7, Math.PI, TAU); ink(LAMP, 1, 1.2); g.restore(); }
    if (open < 0.99) { g.save(); g.globalAlpha *= 1 - open; hood(); fill('#4b4358'); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(-54 + n * 16.6, -36); g.bezierCurveTo(-58 + n * 18, -60, -46 + n * 15, -84, -34 + n * 11, -90); ink(CLAY, 0.6, 1); } for (const h of [-50, -64, -78]) seg(-52 + (h + 50) * -0.35, h, 45 + (h + 50) * 0.4, h, CLAY, 0.35, 0.8); g.restore(); }
    hood(); ink(CLAY, 1, 1.8);
    g.beginPath(); g.rect(-58, -37, 108, 8); fill('#4a3a3c'); ink(CLAY, 1, 1.5);
    ell(0, -19, 19, 19); fill('rgba(17,24,48,0.75)'); spokes(0, -19, 19, roll, CLAY, 1); for (let n = 0; n < 6; n++) { const t = ((n + 0.5) / 6) * TAU + roll; seg(0, -19, Math.cos(t) * 17, -19 + Math.sin(t) * 17, CLAY, 0.8, 1); }
  });
  /** 兵车：两匹看得见的马（四匹里的外边两匹叠着画），车厢里一面旗。原点在轮子着地处 */
  const chariot = (x, y, z, t, roll, { king = 0, tilt = 0, now = 0, a = 1 } = {}) => {
    horse(x + 66 * z, y - 5 * z, z * 0.72, t + 1.1, a, ['#1c2947', PALE, '226,104,80']); horse(x + 58 * z, y, z * 0.74, t, a);
    at(x, y, tilt, () => { g.scale(z, z); seg(8, -20, 62, -27, GOLD, 1, 2);
      if (king) { seg(-2, -30, -2, -92, GOLD, 1, 1.8); g.beginPath(); g.moveTo(-34, -80); g.quadraticCurveTo(-18, -98, -2, -100); g.quadraticCurveTo(14, -98, 30, -80); g.closePath(); fill('#4a3a72'); ink(KING, 1, 1.6); for (let n = -3; n <= 3; n++) seg(-2 + n * 9.4, -80, -2 + n * 9.4 - 4 - Math.sin(now * 6 + n), -72, KING, 0.9, 1.1); haze(0, -56, 34, 0.7, KING); light(0, -56, 8, KING, 1); } else { light(-2, -45, 6, LAMP, 1); { seg(-15, -30, -15, -78, PALE, 1, 1.4); g.beginPath(); g.moveTo(-15, -78); g.quadraticCurveTo(-26, -82, -36, -76); g.lineTo(-33, -69); g.quadraticCurveTo(-25, -72, -15, -65); g.closePath(); fill('#7a3a44'); ink('226,120,104', 1, 1.1); } }
      path([[-21, -20], [19, -20], [21, -40], [15, -40], [12, -32], [-19, -32]]); g.closePath(); fill('#4a3f58'); ink(GOLD, 1, 1.5); for (let q = -15; q < 13; q += 6) seg(q, -31, q, -21, GOLD, 0.45, 0.8);
      ell(0, -14, 14, 14); fill('rgba(17,24,48,0.6)'); spokes(0, -14, 14, roll, GOLD, 1); });
  };
  /** 高楼：一层比一层小，檐下挂灯。lit 亮了多少，wob 晃多少 */
  const tower = (x, y, z, floors, lit, now, wob = 0) => at(x, y, 0, () => {
    g.scale(z, z); let Y = 0; for (let f = 0; f < floors; f++) { const w = 42 - f * 7, h = 26 - f * 1.6, d = wob * Math.sin(now * 5 + f * 1.4 + x) * (3 + f * 2.4);
      g.beginPath(); g.rect(d - w, Y - h, w * 2, h); fill('#3a2f4c'); ink(GOLD, 0.95, 1.2); const N = 5 - (f >> 1); for (let n = 0; n < N; n++) { const wx = d - w + ((n + 0.5) * w * 2) / N; g.beginPath(); g.rect(wx - 4, Y - h * 0.72, 8, h * 0.6); fill(`rgba(255,214,130,${0.12 + 0.85 * lit})`); ink(GOLD, 0.8, 0.7); }
      Y -= h; g.beginPath(); g.moveTo(d - w - 15, Y + 3); g.quadraticCurveTo(d - w - 2, Y - 2, d - w + 5, Y - 11); g.lineTo(d + w - 5, Y - 11); g.quadraticCurveTo(d + w + 2, Y - 2, d + w + 15, Y + 3); g.closePath(); fill('#6a3038'); ink('240,150,120', 1, 1.3); for (let n = -4; n <= 4; n++) seg(d + n * w * 0.18, Y - 10, d + n * w * 0.25, Y + 1, '240,150,120', 0.4, 0.7);
      for (const e of [-1, 1]) { const lx = d + e * (w + 13), ly = Y + 12 + Math.sin(now * 1.4 + f + e) * 0.8; seg(lx, Y + 3, lx, ly - 4, GOLD, 0.9, 0.8); haze(lx, ly, 15, 0.7 * lit, HOT); ell(lx, ly, 4, 5); fill(`rgba(${lit > 0.3 ? '255,170,100' : '90,60,60'},1)`); ink(WARM, 0.4 + 0.6 * lit, 0.8); }
      Y -= 11; }
    seg(0, Y, 0, Y - 12, GOLD, 1, 1.4);
  });
  const palace = (x, y, z, lit, now, wob = 0) => at(x, y, 0, () => { g.scale(z, z); haze(0, -60, 150, 0.45 * lit, HOT, 1.3); tower(-88, 0, 0.8, 3, lit, now, wob); tower(88, 0, 0.8, 3, lit, now + 2, wob); tower(0, 0, 1.05, 4, lit, now + 1, wob); });
  const sun = (x, y, r, a = 1) => { haze(x, y, r * 6, 0.75 * a, HOT); haze(x, y, r * 3, 0.7 * a); ell(x, y, r, r); fill(`rgba(255,216,140,${a})`); ink(WARM, a, 1.4); };
  /** 白天的天色 */
  const daylight = (a) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, -100, 0, 220); q.addColorStop(0, `rgba(58,92,150,${0.85 * a})`); q.addColorStop(1, `rgba(128,164,204,${0.75 * a})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); };
  /** 路：上下两条边，中间两道车辙 */
  const road = (y0, y1) => { g.fillStyle = '#28294a'; g.fillRect(L, y0, R - L, y1 - y0); for (const y of [y0, y1]) seg(L, y, R, y, CLAY, 0.75, 1.2); };

  /** 一群光点：order 从 0 乱撞到 1 绕着 (200,146) 走 */
  const swarm = (now, order, half) => {
    const X = 200, Y = 146; RINGS.forEach((r) => { if (r < half * 1.2 + 60) { ell(X, Y, r, r * 0.8); ink(PALE, 0.42 * order, 0.9); } });
    for (const [r, a, v, u, w, q] of SPARKS) {
      const pos = (t) => { const o = ease(order * 1.5 - u * 0.5), th = a + t * v, ox1 = X + Math.cos(th) * r, oy1 = Y + Math.sin(th) * r * 0.8, wr = r * 0.9 + 14; // 乱撞：几个快慢不同的来回叠在一起
        const cx = X + Math.cos(a) * wr + Math.sin(t * (2.1 + u * 2.4) + w * 9) * 34 + Math.sin(t * (4.3 + q * 3) + u * 7) * 15, cy = Y + Math.sin(a) * wr * 0.8 + Math.cos(t * (2.6 + w * 2.2) + q * 9) * 28 + Math.sin(t * (5 + u * 2) + w * 5) * 12; return [lerp(cx, ox1, o), lerp(cy, oy1, o), o]; };
      const [x, y, o] = pos(now); if (Math.abs(x - 200) > half + 20) continue; const pts = []; for (let n = 0; n < 9; n++) { const p = pos(now - n * lerp(0.035, 0.07, o)); pts.push([p[0], p[1]]); }
      path(pts); ink(o > 0.5 ? LAMP : HOT, 0.75, 1.3); light(x, y, 3.6, HOT, 1 - o); light(x, y, 3.6, LAMP, o);
    }
  };

  return {
    // 风吹着叶子，根不动；断了根的草滚走了
    root({ s, now, half }) {
      const H = 164; sky(0.8); hills(H, L, R, 0.6); earth(H, half); for (const x of [-290, 690]) { roots(x, H, 0.8); tree(x, H, 0.9, now, 0.7 * ramp(s, 0.6, 2)); }
      const b = ramp(s, 0.6, 2.2); roots(160, H, 1); haze(160, H + 44, 90, 0.5 * ramp(s, 2.6, 5)); roots(160, H, 1); tree(160, H, 1.28, now, 0.15 + 0.75 * b);
      for (let n = 0; n < 14; n++) { const [u, v, w] = FLECKS[n], t = (now * 0.3 + u) % 1; ell(210 + t * 260, 40 + v * 90 + Math.sin(now * 3 + n) * 7, 4.2, 2.3, now * 3 + w * 6); fill(`rgba(${LEAF},${0.9 * b * Math.sin(Math.PI * t)})`); }
      const X = lerp(268, 356, ramp(s, 1, 6.6)); for (let n = 0; n < 3; n++) { const w = 268 + n * 27; if (w < X - 16) { g.beginPath(); g.arc(w + 12, H - 3, 10, Math.PI * 1.15, Math.PI * 1.85); ink(GREY, 0.7, 1); } } weed(X, H - 2 - Math.abs(Math.sin(X * 0.11)) * 7 * (1 - ramp(s, 6, 7)), 15, X * 0.07);
      gust(24, 140, now, b, half);
    },
    // 乱撞的光点，慢慢跟上中间不动的那一点
    still({ s, now, half }) {
      sky(0.55); const o = ramp(s, 1.2, 6.4); swarm(now, o, half); haze(200, 146, 40 + 34 * o, 0.5 + 0.3 * o); sage(200, 146, 9.5, now);
    },
    // 太阳从左走到右，他也从早走到晚
    day({ s, now, half }) {
      const H = 176, t = cl(s / 7.6), th = lerp(Math.PI * 1.04, Math.PI * 1.9, t), SX = 200 + Math.cos(th) * 166, SY = H - 2 + Math.sin(th) * 146, noon = Math.sin(Math.PI * t);
      sky(1 - noon); daylight(noon * 0.8); dawn(cl(1 - noon * 1.25) * 0.85);
      dashed(() => { ell(200, H - 2, 166, 146, 0, Math.PI, TAU); ink(WARM, 0.75, 1.3); }); sun(SX, SY, 13);
      hills(H, L, R, 1); ground(H); tufts(H + 10, 212, half); road(216, 262);
      const go = t * 330, wrap = (x) => { const w = 1240; return ((((x - go) - L) % w) + w) % w + L; }; for (const [x, z, k] of [[-330, 1.1, 0], [-160, 0.9, 1], [48, 0.9, 0], [210, 0.9, 1], [356, 0.9, 0], [570, 0.9, 1], [745, 1, 0]]) { const X = wrap(x); (k ? house : bush)(X, 206, z, 1 - noon); }
      const x = lerp(74, 146, t), step = t < 1 ? s * 5 : 38; oxcart(x, 250, 0.72, step, (go + x) / 13.7); sage(x + 150, 236 - Math.abs(Math.sin(step * 0.8)) * 2, 7, now);
    },
    // 掀开车篷：粮食、水罐、被子、锅
    cart({ s, now, half }) {
      const H = 170; sky(0.9); hills(H, L, R, 0.8); ground(H); tufts(H + 10, 204, half); for (const [x, z] of [[-110, 1.3], [-270, 1.5], [500, 1.3], [660, 1.5]]) bush(x, 200, z); road(204, 268);
      const t = ramp(s, 0, 7), x = lerp(84, 104, t), open = ramp(s, 1, 2.8), step = s * 3.4; oxcart(x, 248, 1.42, step, (x / 27) * 1.4, open);
      const X = x + 77; sage(X, 256, 8, now); haze(x - 6, 166, 92, 0.42 * ramp(s, 3, 5.6));
    },
    // 路边的高楼一层层亮起来，过路人都挤过去
    sights({ s, now, half }) {
      const H = 178; sky(0.8); hills(H, L, R, 0.6); ground(H); const lit = ramp(s, 0.3, 3); palace(200, H + 4, 1.02, lit, now);
      for (const x of [-60, 460]) tower(x, H + 4, 0.8, 3, lit, now); for (const x of [-200, 600]) tower(x, H + 4, 0.7, 2, lit, now); for (const x of [-330, 730]) house(x, H + 4, 1.2);
      for (let x = -400; x < 820; x += 29) if (Math.abs(x - 200) < half + 20) flower(x + Math.sin(x) * 6, H + 17 + Math.sin(x * 3) * 3, 0.62, now);
      CROWD.forEach(([e, u, v, w], n) => { const X = 200 + e * (6 + u * 128), Y = 201 + v * 20, k = ramp(s, 0.8 + w * 1.6, 3.4 + w * 2), x = lerp(200 + e * (230 + u * 260), X, k); man(x, Y - Math.abs(Math.sin(now * 3.4 + n)) * 3.4, 4); if (n % 3 === 0) { const t = (now * 0.5 + w) % 1; ring(x, Y - 2, 6 + t * 10, HOT, 0.8 * k * (1 - t), 1.1); } });
      road(230, 274); const x = lerp(30, 118, ramp(s, 0, 7.4)); oxcart(x, 264, 0.5, s * 4, x / 9.5); sage(x + 107, 252, 6.4, now);
    },
    // 两颗心：同样的灯和楼，一颗晃乱了，一颗平平的
    hearts({ s, now, half }) {
      const H = 236; sky(0.7); hills(H, L, R, 0.7); ground(H); tufts(H + 8, 298, half); for (const [x, z] of [[-90, 1.4], [-250, 1.2], [500, 1.4], [660, 1.2]]) house(x, H + 4, z);
      const k = ramp(s, 0.2, 1.4), up = ramp(s, 0.8, 2.6), r = 82 * k; for (const [x, wild] of [[106, 1], [294, 0]]) {
        for (const q of [0.3, 0.65]) ell(x, lerp(252, 112 + 84, q), 2 + q * 3, 2 + q * 3), ink(wild ? LAMP : GOLD, k, 1.2);
        if (r < 2) continue; g.save(); ell(x, 112, r, r); fill(wild ? '#241c30' : '#101d3c'); g.clip(); const m = wild * ramp(s, 1.4, 3.6), W = 116; // W 水面
        if (wild) { at(x + Math.sin(now * 4.4) * 6 * m, W + 32 + Math.cos(now * 5.2) * 4 * m, Math.sin(now * 3.1) * 0.13 * m, () => palace(0, 0, 0.62, up, now, m * 1.6));
          for (let n = 0; n < 4; n++) { const pts = []; for (let q = 0; q <= 60; q++) { const t = q * 0.32 + n * 1.7, R1 = 66 * Math.sin(t * 0.61 + n + now * 0.5); pts.push([x + Math.cos(t + now * 0.7) * R1, 112 + Math.sin(t * 1.27 + now * 0.9 + n) * 66]); } path(pts); ink(HOT, 0.85 * m, 1.5); }
          for (let n = 0; n < 12; n++) { const [a, b, c] = FLECKS[n]; light(x + Math.sin(now * (2 + a * 2) + b * 9) * 66, 112 + Math.cos(now * (2.4 + c * 2) + a * 9) * 62, 3, HOT, m); }
        } else { palace(x, W, 0.42, up, 0.3); g.save(); g.beginPath(); g.rect(x - 90, W, 180, 90); g.clip(); g.fillStyle = '#152a52'; g.fillRect(x - 90, W, 180, 90); g.globalAlpha = 0.42; g.translate(x, W); g.scale(1, -1); palace(0, 0, 0.42, up, 0.3); g.restore(); for (let n = 0; n < 8; n++) seg(x - 90, W + n * n * 1.35, x + 90, W + n * n * 1.35, LAMP, 0.55 - n * 0.045, 0.8); haze(x, W + 38, 40, 0.5 * k); }
        g.restore(); ring(x, 112, r, wild ? HOT : GOLD, 1, 2.2); if (wild && m > 0.1) for (const e of [1.07, 1.14]) { g.beginPath(); for (const q of [0.15, 1.15]) { g.moveTo(x + Math.cos(q * Math.PI - 0.5) * r * e, 112 + Math.sin(q * Math.PI - 0.5) * r * e); g.arc(x, 112, r * e, q * Math.PI - 0.5, q * Math.PI + 0.2); } ink(HOT, 0.8 * m, 1.4); }
      }
      man(106 + Math.sin(now * 16) * 0.9, 258, 7); sage(294, 258, 7.5, now);
    },
    // 灯火留在后面，越来越小；头顶一整片星星
    beyond({ s, now, half }) {
      const H = 190, t = ramp(s, 0, 7.6), z = lerp(0.8, 0.3, t), px = lerp(150, 52, t); sky(1); moon(326, 44, 1); hills(H, L, R, 0.9); ground(H); palace(px, H + 3, z, 1, now); tufts(H + 10, 222, half);
      CROWD.forEach(([e, u, v], n) => man(px + e * (6 + u * 130) * z, H + (6 + v * 14) * z, Math.max(1.5, 4.6 * z)));
      const go = t * 260; for (const [x, k, n] of [[-300, 1.3, 0], [-120, 1.1, 0], [222, 1.2, 0], [582, 1.1, 1], [720, 1.1, 0], [860, 1.4, 1], [1020, 1.2, 0]]) (n ? house : bush)(x - go, 220, k);
      road(222, 268); const x = lerp(84, 146, t); for (const d of [-4, 5]) seg(L, 252 + d, x - 6, 252 + d, CLAY, 0.4, 1); oxcart(x, 254, 0.92, s < 8 ? s * 3.6 : 28.8, (go + x) / 17.5); sage(x + 188, 240, 8.5, now);
    },
    // 兵车一排接一排，直到天边
    army({ s, now, half }) {
      const H = 110; sky(0.85); hills(H, L, R, 0.8); ground(H); const k = ramp(s, 0.2, 5.6);
      // 天边：小得只看得见旗子和光
      for (let m = 0; m < 5; m++) { const y = H + 6 + m * 5.6, q = ramp(k, 0.98 - m * 0.05 - 0.2, 1 - m * 0.05), gap = 13 + m * 3; if (q > 0.01) for (let x = L + (m % 2) * 5; x < R; x += gap) { if (Math.abs(x - 200) > half + 10 || (Math.abs(x - 200) < 52)) continue; const h = 8 + m * 1.2; seg(x, y, x, y - h, PALE, 0.8 * q, 0.8); path([[x, y - h], [x - 4 - m * 0.4, y - h + 1.6], [x, y - h + 3.4]]); g.closePath(); fill(`rgba(226,120,104,${q})`); ell(x + 2, y - 1, 1.1 + m * 0.15, 1.1 + m * 0.15); fill(`rgba(${LAMP},${0.95 * q})`); } }
      for (let n = 0; n < 4; n++) { const w = 104 - n * 18; g.beginPath(); g.rect(200 - w / 2, H + 26 - n * 9, w, 9); fill('#2c3963'); ink(LAMP, 0.95, 1.2); } const Y = H - 1; seg(200, Y, 200, Y - 66, LAMP, 1, 2); g.beginPath(); g.moveTo(154, Y - 54); g.quadraticCurveTo(176, Y - 80, 200, Y - 82); g.quadraticCurveTo(224, Y - 80, 246, Y - 54); g.closePath(); fill('#4a3a72'); ink(KING, 1, 1.7); for (let n = -7; n <= 7; n++) seg(200 + n * 6.2, Y - 54, 200 + n * 6.2 + Math.sin(now * 2 + n), Y - 46, KING, 0.9, 1); haze(200, Y - 18, 50, 0.75, KING); light(200, Y - 18, 9.5, KING, 1);
      [[162, 0.3], [186, 0.42], [218, 0.58], [262, 0.8]].forEach(([y, z], m) => { const q = ramp(k, (3 - m) * 0.2, (3 - m) * 0.2 + 0.22), gap = 122 * z; if (q <= 0.01) return; g.save(); g.globalAlpha = q; for (let x = 200 - gap * 0.75 - Math.ceil(620 / gap) * gap + (m % 2) * gap * 0.4; x < R; x += gap) if (Math.abs(x + 30 * z - 200) < half + 60 * z) chariot(x, y, z, 1.57, 0.3 + m, { a: q }); g.restore(); });
    },
    // 坐上车就往前冲；牛车丢在后面，路边的人赶紧躲开
    rush({ s, now, half }) {
      const H = 126, t = cl(s / 7), u = 1 - (1 - t) ** 1.6, go = u * 760; sky(0.85); hills(H, L, R, 0.8); ground(H);
      for (let n = 0; n < 4; n++) seg(L, H + 16 + n * 13, R, H + 16 + n * 13, PALE, 0.25, 0.8); for (let x = -900; x < 1700; x += 23) { const X = x - go; if (Math.abs(X - 200) > half + 20) continue; for (let n = 0; n < 4; n++) { const y = H + 16 + n * 13; for (const e of [-1, 0, 1]) seg(X + n * 5, y, X + n * 5 + e * 3.4, y - 8 + Math.abs(e) * 2, LEAF, 0.85, 1.1); } }
      for (const [x, z] of [[-560, 1], [-330, 1.1], [-120, 1], [60, 1.1], [250, 1], [470, 1.1], [640, 1], [810, 1.1], [1030, 1], [1230, 1.1], [1420, 1]]) if (Math.abs(x - go - 200) < half + 50) house(x - go, H + 46, z);
      road(190, 262); const x = lerp(146, 206, ramp(s, 0, 6)), bump = Math.abs(Math.sin(go * 0.06)) * 6;
      const back = ramp(s, 1, 5); oxcart(lerp(4, 22, back), lerp(222, 208, back), lerp(0.52, 0.36, back), s * 3, 0.3);
      for (let n = 0; n < 9; n++) { const [a, b, c] = FLECKS[n], q = (now * 0.8 + a) % 1; ell(x - 26 - q * 74, 242 - q * 20 * b - 2, 5 + q * 11, 4 + q * 8); ink(CLAY, 0.85 * (1 - q), 1.2); }
      for (let n = 0; n < 6; n++) { const y = 176 + n * 13; seg(x - 118 - ((n * 37) % 44), y, x - 52 - ((n * 23) % 20), y, LAMP, 0.7, 1.4); }
      chariot(x, 252 - bump, 1.2, s < 7.5 ? s * 11 : 82.5, go / 17, { king: 1, tilt: -0.09 - 0.03 * Math.sin(go * 0.06), now });
      [[-1, 178], [1, 276]].forEach(([e, y]) => [0, 1, 2, 3, 4].forEach((n) => { const X = x + 14 + n * 36 + (FLECKS[n + (e > 0 ? 9 : 2)][1] - 0.5) * 24, q = ramp(s, 2.6 + n * 0.55, 3.5 + n * 0.55), Y = lerp(e < 0 ? 200 : 250, y + (FLECKS[n + (e > 0 ? 4 : 15)][2] - 0.5) * 13, q) - Math.sin(Math.PI * q) * 12; const w = ramp(s, 1.6 + n * 0.3, 2.4 + n * 0.3); if (w < 0.02) return; man(X, Y, 5, w); const y0 = e < 0 ? 202 : 250; dashed(() => seg(X - 9 * q, lerp(y0, Y, 0.1), X - 2, Y - e * 7, LAMP, 0.85 * q, 1.4), [3, 3]); }));
    },
    // 同一棵树，根没有了，一吹就倒
    fall({ s, now, half }) {
      const H = 164; sky(0.7); hills(H, L, R, 0.6); earth(H, half); for (const x of [-290, 690]) { roots(x, H, 0.8); tree(x, H, 0.9, now, 0.7); }
      const gone = ramp(s, 0.4, 2), f = cl((s - 2.4) / 2.2), tilt = f * f * 1.16; if (gone < 1) { g.save(); g.globalAlpha = 1 - gone; roots(130, H, 1); g.restore(); } roots(130, H, 1, gone);
      ell(130, H + 3, 15 * gone, 5 * gone); fill('#0b0f1e'); ink(CLAY, gone, 1.2); tree(130, H - 4 * f, 1.28, now, lerp(0.5, 0.12, f), tilt + 0.05 * gone * (1 - f) * Math.sin(now * 5));
      for (let n = 0; n < 20; n++) { const [u, v, w] = FLECKS[n], q = (now * 0.3 + u) % 1; ell(190 + q * 260, 60 + v * 90 + Math.sin(now * 3 + n) * 7, 4.2, 2.3, now * 3 + w * 6); fill(`rgba(${LEAF},${0.9 * Math.sin(Math.PI * q)})`); }
      gust(24, 140, now, 1, half);
    },
    // 中间做主的自己先乱跑，大家又撞成一团
    lost({ s, now, half }) {
      sky(0.55); const o = 1 - ramp(s, 2.4, 5.6), k = ramp(s, 1, 2.8); swarm(now, o, half);
      dashed(() => ring(200, 146, 17, KING, k, 2.2), [4, 4]); const pos = (t) => { const th = t * 1.5 + Math.sin(t * 2.3) * 1.3, rr = k * (76 + Math.sin(t * 3.7) * 24); return [200 + Math.cos(th) * rr * 1.2, 146 + Math.sin(th) * rr * 0.85]; }, [x, y] = pos(now), pts = []; for (let n = 0; n < 16; n++) pts.push(pos(now - n * 0.045)); if (k > 0.02) { path(pts); ink(KING, 0.9 * k, 2.4); }
      haze(x, y, 46, 0.7, KING); light(x, y, 9.5, KING, 1);
    },
    // 天亮了，不快不慢，接着走
    morning({ s, now, half }) {
      const H = 158, d = ramp(s, 0.4, 5.6); sky(1 - 0.7 * d); dawn(0.25 + 0.7 * d); sun(44, lerp(H + 16, H - 26, d), 14); hills(H, L, R, 1); ground(H); tufts(H + 12, 214, half);
      const A = [], B = []; for (let n = 0; n <= 40; n++) { const v = n / 40, y = lerp(264, H, 1 - (1 - v) ** 1.7), w = (y - H) / (264 - H), x = lerp(330, 372, v) + Math.sin(v * 7) * 52 * w + (1 - v) ** 5 * 40; A.push([x - 30 * w - 0.8, y]); B.unshift([x + 34 * w + 0.8, y]); }
      road(214, 264); path([...A, ...B].filter(([, y]) => y < 218)); g.closePath(); fill('#28294a'); path(A.filter(([, y]) => y < 215)); ink(CLAY, 0.85, 1.2); path(B.filter(([, y]) => y < 215)); ink(CLAY, 0.85, 1.2);
      for (const [x, z, n] of [[-300, 1.3, 0], [-130, 1.2, 1], [292, 0.7, 0], [214, 0.75, 1], [500, 1.2, 0], [650, 1.2, 1], [770, 1.3, 0]]) (n ? house : bush)(x, x > 80 && x < 240 ? 190 : 206, z, 1 - d);
      const t = ramp(s, 0, 7.8), x = lerp(66, 116, t); for (const e of [-4, 5]) seg(L, 250 + e, x - 6, 250 + e, CLAY, 0.4, 1); oxcart(x, 252, 0.98, s * 3.6, x / 18.6, 0); sage(x + 202, 238 - Math.abs(Math.sin(s * 2.6)) * 1.6, 9, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
