// 《道德经》第 42 章的画面：地底下的金光里冒出一根芽，张开两片叶，中间再长出一枝，长成大树、长出万物；一面朝着太阳、一面背着太阳的山；背阴坡的凉气和向阳坡的暖气在山谷里合到一起；没人理的孤单人和从高台上走下来的王；剪了枝反而结大桃的树，装太多反而沉了的船；一段传一段的话；横冲直撞、把崖边踩塌的人；放在竹简最前面的那一根。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：看得见的东西 = 蓝白线；道 = 没有边的金光；照着道做事的人（和说话的「我」）= 金光点，别人 = 蓝白光点；硬来的、争的 = 橙到红；王 = 紫光，在高台的伞盖下（第 17、25 章）；话 = 金色的珠子（第 17 章）；死了的光只剩一圈虚线。
// 这一章自己的说法：一、二、三 = 同一棵芽长出来的样子（不画太极图，那是后代的）；阴 = 青蓝，阳 = 金。
// 第 43 到 47 章共用的布景（房子、草、树、牛、母鸡、水、竹简……）放在下面的 taoProps(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '道生出一', set: 'sprout', dur: 6, p: { one: 1 } },
  { at: '一生出二', set: 'sprout', dur: 5.5, p: { one: 1, two: 1 } },
  { at: '二生出三', set: 'sprout', dur: 6, p: { one: 1, two: 1, three: 1 } },
  { at: '三生出万物', set: 'world', dur: 7.5, p: {} },
  { at: '万物背着阴', set: 'sun', dur: 7.5, p: {} },
  { at: '二气相互激荡', set: 'blend', dur: 8, p: {} },
  { at: '人们所厌恶的', set: 'alone', dur: 7, p: {} },
  { at: '王公却用来称呼自己', set: 'king', dur: 7.5, p: {} },
  { at: '有时减损它', set: 'prune', dur: 8, p: {} },
  { at: '有时增加它', set: 'boat', dur: 8, p: {} },
  { at: '别人用来教人的', set: 'teach', dur: 8, p: {} },
  { at: '强横的人不得好死', set: 'brute', dur: 8, p: {} },
  { at: '当作教导的开头', set: 'slips', dur: 7.5, p: {} },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
START.sprout = { one: 0, two: 0, three: 0 };

export const INK = { LAND: '#111a33', LEAF: '150,206,186', FRESH: '178,226,150', BARK: '196,170,160', CLAY: '226,182,140', WARM: '255,226,158', HOT: '240,150,90', RED: '226,104,88', STRAW: '222,190,120', GRAIN: '214,176,140', KING: '190,150,240', BLUE: '120,164,226' };
const { LAND, LEAF, FRESH, BARK, CLAY, WARM, HOT, RED, STRAW, GRAIN, KING, BLUE } = INK, WET = '#5b8fd0';

const TUFTS = (() => { const q = seeded(2801); return Array.from({ length: 160 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const TREE = (() => { const q = seeded(2543), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();

/** 第 42 到 47 章共用的布景 */
export const taoProps = (K) => {
  const { g, at, ell, fill, horse, ink, jar, light, path, ring, seg, spokes } = K;
  const { cottage, shrub, thatch, pavilion } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5], off = 0) => { g.save(); g.setLineDash(d); g.lineDashOffset = off; f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.55 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); cottage(lit); });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shrub(x / 7); });
  const sides = (y, z = 1.2) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house : bush)(x, y, z); };
  const tree = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 0.9 + x) * 1.6; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(x0 + (w * -y0) / 90, y0, x1 + (w * -y1) / 90, y1, BARK, 1, d); for (const [lx, ly, t, o] of TREE.leaves) { ell(lx + (w * -ly) / 90, ly, 6.4, 3.8, t + Math.sin(now + o * 20) * 0.1); fill(`rgba(${LEAF},${0.5 + 0.45 * o})`); } });
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.6 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  const foot = (x, y, z, rot, a = 1) => at(x, y, rot, () => { for (const [dx, rx, ry] of [[2, 4 * z, 2.1 * z], [-4.6 * z, 2.1 * z, 1.7 * z]]) { ell(dx, 0, rx, ry); fill(`rgba(8,11,26,${a})`); ink(CLAY, 0.85 * a, 0.9); } });
  const hen = (x, y, z, now, warm) => at(x, y, 0, () => {
    g.scale(z, z); const b = Math.sin(now * 1.4) * 0.8; ell(0, 0, 54, 7); fill('rgba(4,8,20,0.55)');
    ell(0, -14, 48, 11); fill('#4a3b2c'); ink(STRAW, 0.9, 1.3);
    g.beginPath(); g.moveTo(20, -58 - b); g.quadraticCurveTo(29, -61 - b, 32, -53 - b); g.quadraticCurveTo(32, -46, 29, -42); g.bezierCurveTo(40, -28, 34, -8, 12, -8); g.lineTo(-18, -8); g.bezierCurveTo(-34, -10, -38, -28, -46, -46); g.bezierCurveTo(-32, -44, -20, -40 - b, -6, -40 - b); g.bezierCurveTo(6, -40, 12, -56, 20, -58 - b); g.closePath(); fill('#6d5560'); ink('240,214,200', 1, 1.6);
    g.beginPath(); g.moveTo(12, -31); g.bezierCurveTo(-2, -38, -20, -34, -30, -24); g.bezierCurveTo(-16, -12, 6, -14, 12, -31); g.closePath(); fill('#59454f'); ink('240,214,200', 0.9, 1.1); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(6 - n * 5, -30 + n); g.quadraticCurveTo(-6 - n * 4, -22, -20 - n * 2, -23 + n); ink('240,214,200', 0.55, 0.8); }
    g.beginPath(); g.moveTo(20, -58 - b); for (const [cx, cy] of [[20, -63], [23, -60], [26, -64], [28, -58]]) g.lineTo(cx, cy - b); g.closePath(); fill(`rgb(${RED})`); shape([[31, -54 - b], [39, -51 - b], [31, -48 - b]], '#e8c46c', WARM, 1, 0.8); ell(26, -53 - b, 1.5, 1.5); fill('#10131f');
    haze(0, -12, 60, 0.75 * warm, GOLD, 1.1); for (const ex of [-22, -2, 18]) { ell(ex, -11, 8.6, 6.6, 0.1); fill('#f3e6cc'); ink(WARM, 1, 1.1); }
    g.beginPath(); g.moveTo(-50, -14); g.quadraticCurveTo(-44, 0, -26, 1); g.lineTo(26, 1); g.quadraticCurveTo(44, 0, 50, -14); g.quadraticCurveTo(0, -1, -50, -14); g.closePath(); fill('#5b482f'); ink(STRAW, 1, 1.3);
    for (let n = 0; n < 15; n++) { const sx = -46 + n * 6.4; g.beginPath(); g.moveTo(sx, -10 + 7 * (1 - (sx / 50) ** 2)); g.quadraticCurveTo(sx + 7, -3, sx + (n % 2 ? 13 : 5), 1 - (n % 3) * 2); ink(STRAW, 0.75, 1); } for (const [a, c] of [[-50, -9], [-47, -5], [50, 9], [47, 5]]) seg(a, -13, a + c, -19 + Math.abs(c) * 0.5, STRAW, 0.9, 1.1);
  });
  const ox = (x, y, k, step) => at(x, y, 0, () => {
    g.scale(k, k); const C = '#5b4a4c', E = CLAY;
    for (const [lx, ph] of [[-30, 0], [-22, 2.2], [16, 1.1], [24, 3.3]]) { const w = Math.sin(step + ph) * 7; for (const [c, d, e] of [[E, 5.4, 0], ['91,74,76', 3, 2]]) { g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, -e); ink(c, 1, d); } }
    g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-20, -54, 4, -52); g.quadraticCurveTo(14, -62, 26, -54); g.quadraticCurveTo(38, -56, 45, -62); g.quadraticCurveTo(55, -66, 60, -56); g.lineTo(65, -44); g.quadraticCurveTo(61, -38, 54, -41); g.quadraticCurveTo(46, -42, 42, -36); g.quadraticCurveTo(36, -21, 20, -22); g.quadraticCurveTo(-8, -16, -30, -24); g.quadraticCurveTo(-42, -30, -38, -46); g.closePath(); fill(C); ink(E, 1, 1.7);
    for (let n = 0; n < 8; n++) { g.beginPath(); g.moveTo(-31 + n * 7, -45); g.quadraticCurveTo(-27 + n * 7, -34, -32 + n * 7, -26); ink(E, 0.28, 0.8); }
    g.beginPath(); g.moveTo(47, -62); g.quadraticCurveTo(42, -76, 53, -80); ink(LAMP, 1, 2.4); g.beginPath(); g.moveTo(52, -63); g.quadraticCurveTo(54, -76, 63, -76); ink(LAMP, 1, 2.4); ell(45, -57, 5.4, 2.4, 2.6); fill(C); ink(E, 1, 1.1); ell(55, -54, 1.4, 1.4); fill(`rgba(${LAMP},1)`);
    g.beginPath(); g.moveTo(-38, -44); g.quadraticCurveTo(-48, -32, -43 + Math.sin(step) * 2, -16); ink(E, 1, 1.5); ell(-43 + Math.sin(step) * 2, -13, 2.2, 4); fill(`rgb(${E})`);
  });
  const sack = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-9, 0); g.bezierCurveTo(-15, -6, -12, -18, -4, -20); g.lineTo(-7, -26); g.lineTo(7, -26); g.lineTo(4, -20); g.bezierCurveTo(12, -18, 15, -6, 9, 0); g.closePath(); fill('#6a5636'); ink(GRAIN, 1, 1.4); seg(-5, -20, 5, -20, GOLD, 1, 2); for (const e of [-4, 1, 5]) seg(e, -15, e - 1.4, -4, GRAIN, 0.4, 0.8); });
  const chariot = (x, y, z, t, roll, { king = 0, tilt = 0, now = 0, a = 1 } = {}) => {
    horse(x + 66 * z, y - 5 * z, z * 0.72, t + 1.1, a, ['#1c2947', PALE, '226,104,80']); horse(x + 58 * z, y, z * 0.74, t, a);
    at(x, y, tilt, () => { g.scale(z, z); seg(8, -20, 62, -27, GOLD, 1, 2);
      if (king) { seg(-2, -30, -2, -92, GOLD, 1, 1.8); g.beginPath(); g.moveTo(-34, -80); g.quadraticCurveTo(-18, -98, -2, -100); g.quadraticCurveTo(14, -98, 30, -80); g.closePath(); fill('#4a3a72'); ink(KING, 1, 1.6); seg(-34, -80, 30, -80, KING, 1, 1.8); haze(0, -56, 34, 0.7, KING); light(0, -56, 8, KING, 1); } else { light(-2, -45, 6, LAMP, 1); { seg(-15, -30, -15, -78, PALE, 1, 1.4); g.beginPath(); g.moveTo(-15, -78); g.quadraticCurveTo(-26, -82, -36, -76); g.lineTo(-33, -69); g.quadraticCurveTo(-25, -72, -15, -65); g.closePath(); fill('#7a3a44'); ink('226,120,104', 1, 1.1); } }
      path([[-21, -20], [19, -20], [21, -40], [15, -40], [12, -32], [-19, -32]]); g.closePath(); fill('#4a3f58'); ink(GOLD, 1, 1.5); for (let q = -15; q < 13; q += 6) seg(q, -31, q, -21, GOLD, 0.45, 0.8);
      ell(0, -14, 14, 14); fill('rgba(17,24,48,0.6)'); spokes(0, -14, 14, roll, GOLD, 1); });
  };
  const well = (x, y, up, now) => {
    haze(x, y - 34, 50, 0.4); for (const e of [-1, 1]) seg(x + e * 36, y - 6, x + e * 30, y - 98, CLAY, 1, 3.4); seg(x - 38, y - 98, x + 38, y - 98, CLAY, 1, 4); ring(x, y - 98, 6, CLAY, 1, 2);
    ell(x, y - 34, 40, 11); fill('#0a1124'); const by = y - 34 - up * 40; seg(x, y - 92, x, by - 14, LAMP, 0.9, 1.3); if (up > 0.12) { path([[x - 9, by - 13], [x + 9, by - 13], [x + 7, by + 4], [x - 7, by + 4]]); g.closePath(); fill('#33406c'); ink(LAMP, 1, 1.2); ell(x, by - 13, 9, 2.6); fill(WET); ink(WARM, 0.9, 1); }
    g.beginPath(); g.moveTo(x - 40, y - 34); g.lineTo(x - 38, y); g.quadraticCurveTo(x, y + 14, x + 38, y); g.lineTo(x + 40, y - 34); g.ellipse(x, y - 34, 40, 11, 0, 0, Math.PI); g.closePath(); fill('#222d4a'); ink(LAMP, 0.95, 1.4);
    for (const q of [10, 21]) { g.beginPath(); g.ellipse(x, y - 34 + q, 39, 11, 0, 0.05, Math.PI - 0.05); ink(PALE, 0.55, 0.9); } for (let n = -3; n <= 3; n++) { const c = Math.sqrt(1 - (n / 4) ** 2) * 11; for (const m of [0, 1, 2]) seg(x + n * 10 + (m % 2) * 5, y - 34 + m * 11 + c, x + n * 10 + (m % 2) * 5, y - 23 + m * 11 + c, PALE, 0.4, 0.8); }
    ell(x, y - 34, 40, 11); ink(LAMP, 1, 1.5);
  };
  const bird = (x, y, z, flap, dir) => at(x, y, 0, () => { g.scale(z * dir, z); const w = 0.62 + 0.38 * Math.sin(flap); const wing = (dx, c) => { g.beginPath(); g.moveTo(-9 + dx, -2); g.quadraticCurveTo(-16 + dx, -16 * w, -20 + dx, -30 * w); g.quadraticCurveTo(-2 + dx, -24 * w, 7 + dx, -3); g.closePath(); fill(c); ink(LAMP, 1, 1.5); }; wing(7, '#1b2748'); g.beginPath(); g.moveTo(-34, 4); g.lineTo(-31, -3); g.quadraticCurveTo(-8, -7, 8, -5); g.quadraticCurveTo(16, -11, 23, -5); g.lineTo(31, -3); g.lineTo(23, -1); g.quadraticCurveTo(10, 10, -12, 5); g.closePath(); fill('#33406c'); ink(LAMP, 1, 1.5); wing(0, '#46568a'); ell(19, -5, 1, 1); fill(`rgba(${LAMP},1)`); });
  /** 把 (cx, cy) 附近拉近 z 倍 */
  const zoom = (cx, cy, z, f) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); f(); g.restore(); };
  /** 平平的水面，横线随水轻动 */
  const calm = (y, now, half, sp = 1) => { const q = g.createLinearGradient(0, y, 0, y + 150); q.addColorStop(0, '#1a2f59'); q.addColorStop(1, '#0d1730'); g.fillStyle = q; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, 0.7, 1.1); for (let n = 1; n < 13; n++) { const yy = y + n * 7 + n * n * 0.35; for (let m = 0; m < 16; m++) { const x = L + ((m * 80 + n * 47 + now * sp * (4 + n * 0.5)) % (R - L)); if (Math.abs(x - 200) < half + 40) seg(x, yy, x + 22 + n * 1.6, yy, PALE, 0.28, 0.8); } } };
  /** 太阳：一团暖光，外面一圈淡淡的晕 */
  const sun = (x, y, r = 16, a = 1) => { haze(x, y, r * 7, 0.7 * a); ell(x, y, r, r); fill(`rgba(255,232,176,${a})`); ink(GOLD, a, 1.4); };
  /** 小火堆或灯火 */
  const fire = (x, y, h, now, a = 1) => { if (h < 1) return; haze(x, y - h * 0.4, h * 2 + 8, 0.6 * a, HOT); for (const [k, c, o] of [[1, '217,116,60', 0], [0.66, '242,171,85', 1.3], [0.34, '255,230,166', 2.4]]) { const t = Math.sin(now * 5 + o + x) * h * 0.08, hh = h * k, w = h * 0.55 * k; g.beginPath(); g.moveTo(x - w * 0.5, y); g.bezierCurveTo(x - w, y - hh * 0.42, x - w * 0.2 + t, y - hh * 0.55, x + t, y - hh); g.bezierCurveTo(x + w * 0.3 + t, y - hh * 0.6, x + w, y - hh * 0.4, x + w * 0.5, y); g.closePath(); fill(`rgba(${c},${a})`); } };
  /** 当时的灯：一只高脚的豆形陶灯，灯底在 (x, y)，高约 34 */
  const lamp = (x, y, z, now, k = 1) => at(x, y, 0, () => { g.scale(z, z); shape([[-10, 0], [10, 0], [4, -5], [2.6, -20], [-2.6, -20], [-4, -5]], '#5b4534', CLAY, 1, 1.3); g.beginPath(); g.moveTo(-13, -27); g.quadraticCurveTo(-10, -18, 0, -18); g.quadraticCurveTo(10, -18, 13, -27); g.closePath(); fill('#6b5240'); ink(CLAY, 1, 1.4); ell(0, -27, 13, 3.2); fill('#241a18'); ink(WARM, 0.9, 1.1); haze(0, -36, 46 * k + 4, 0.8 * k); fire(0, -26, 4 + 16 * k, now, 1); });
  /** 夯土的高台：两层，左边有坡道。原点在台底中间；台面高 54，上面的亭子用 canopy */
  const dais = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shape([[-112, 0], [-52, -54], [-44, -54], [-44, 0]], '#5d4a48', CLAY, 0.95, 1.3); for (let n = 1; n < 9; n++) seg(-112 + n * 6.7, -n * 6, -104 + n * 6.7, -n * 6, LAMP, 0.7, 1.1); shape([[-50, 0], [-46, -54], [78, -54], [84, 0]], '#4d3d40', CLAY, 0.95, 1.4); for (let m = 1; m < 9; m++) seg(-49 + m * 0.4, -m * 6, 83 - m * 0.6, -m * 6, CLAY, 0.28, 0.8); });
  /** 台上的木亭子：四根柱子撑着一片缓坡的顶，前面卷起布帘。原点在台面 */
  const canopy = (x, y, z, now) => at(x, y, 0, () => { g.scale(z, z); for (const d of [-40, -16, 16, 40]) seg(d, 0, d, -46, d * d > 900 ? KING : PALE, 1, 3); for (let n = 0; n < 4; n++) { const X = -28 + n * 18.6; g.beginPath(); g.moveTo(X - 9, -46); g.quadraticCurveTo(X, -34 + Math.sin(now + n), X + 9, -46); fill('#4a3a72'); ink(KING, 0.9, 1); } thatch(-60, 60, -40, 40, -43, -62); });
  /** 一串话：金珠子从 (x0,y0) 走到 (x1,y1)，中间拱起 up。k 走到哪 */
  const beads = (x0, y0, x1, y1, up, now, a = 1, N = 6, c = GOLD, speed = 0.3) => { for (let n = 0; n < N; n++) { const t = (now * speed + n / N) % 1; light(lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(Math.PI * t) * up, 2.3, c, a * Math.min(1, t * 7, (1 - t) * 7)); } };
  /** 一卷摊开的竹简，中心在 (x, y)：N 根，间隔 d，高 h。lit(n) 第 n 根（从右边数）多亮 */
  const slips = (x, y, N, d, h, lit = () => 0, open = 1) => { for (let n = 0; n < N; n++) { if (n > N * open) break; const X = x + ((N - 1) / 2 - n) * d, k = cl(lit(n)); if (k > 0.02) haze(X, y, h * 0.75, 0.5 * k); g.beginPath(); g.roundRect(X - d * 0.42, y - h / 2, d * 0.84, h, 1.6); fill(k > 0.5 ? '#d8b468' : '#6d5a3a'); ink(k > 0.3 ? WARM : STRAW, 1, 1.1); const q = seeded(91 + n * 7); for (let m = 0; m < 9; m++) { const yy = y - h * 0.34 + (m * h * 0.7) / 9, w = d * (0.14 + q() * 0.12); seg(X - w, yy, X + w, yy + (q() - 0.5) * 2, '34,24,20', 0.85, 1.2); if (q() > 0.5) seg(X - w, yy + 2.6, X - w + d * 0.16, yy + 5.4, '34,24,20', 0.8, 1.1); } } const w = (N * d) / 2; const L0 = x + w - N * d * open; for (const e of [-0.4, 0.4]) seg(L0, y + h * e, x + w, y + h * e, '236,214,170', 0.95, 1.6); };
  /** 桃子 */
  const peach = (x, y, r) => { if (r < 0.6) return; ell(x, y, r, r * 0.96); fill('#e8926e'); ink('255,214,190', 1, 1); g.beginPath(); g.moveTo(x, y - r * 0.9); g.quadraticCurveTo(x + r * 0.5, y, x + r * 0.1, y + r * 0.9); ink('150,70,60', 0.8, 0.9); if (r > 4) { ell(x + r * 0.6, y - r * 1.05, r * 0.55, r * 0.24, -0.5); fill(`rgb(${LEAF})`); } };
  return { zoom, haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, gaze, foot, hen, ox, sack, chariot, well, bird, calm, sun, fire, lamp, dais, canopy, beads, slips, peach };
};

// 万物：[哪一种, x, y, 大小, 先后]，从中间那棵树往两边长出来
const THINGS = [['house', 92, 222, 0.8], ['house', 318, 220, 0.76], ['bush', 48, 226, 0.8], ['bush', 364, 226, 0.84], ['hen', 262, 252, 0.5], ['ox', 118, 256, 0.62], ['house', -60, 222, 1], ['bush', -130, 224, 1.2], ['house', 470, 222, 1], ['bush', 545, 224, 1.2], ['ox', -210, 250, 0.9], ['house', -300, 222, 1.1], ['house', 660, 222, 1.1], ['bush', 740, 224, 1.2], ['hen', 520, 254, 0.7]].map((t) => [...t, Math.abs(t[1] - 200) / 640]);
const FLOWERS = (() => { const q = seeded(4207); return Array.from({ length: 34 }, () => [104 + q() * 192, 232 + q() * 40, 3 + q() * 2.4, q()]); })();
const PEOPLE = [[250, 226], [272, 240], [304, 246], [338, 240], [356, 224], [286, 220], [326, 218]];
// 桃树：留下的五根枝、剪掉的九根枝 [从主干哪里 x,y → 到哪里]
const KEEP = [[0, -58, -66, -96], [0, -66, -34, -128], [2, -72, 8, -140], [2, -64, 46, -122], [2, -56, 72, -90]];
const CUTS = [[-20, -72, -30, -50], [-30, -78, -58, -122], [-14, -92, -56, -140], [2, -92, -14, -138], [6, -104, 30, -146], [22, -92, 24, -134], [30, -100, 68, -126], [40, -76, 42, -54], [-46, -86, -78, -76], [54, -80, 88, -112]];
const FRUIT = [[-60, -90], [-40, -78], [-30, -118], [-14, -94], [8, -132], [5, -106], [42, -114], [26, -90], [68, -86], [46, -72]];
const SMALL = (() => { const q = seeded(4219); return CUTS.flatMap(([, , x, y]) => [[x + q() * 8 - 4, y + q() * 8], [x + q() * 14 - 7, y + 8 + q() * 8]]); })();
const LEAVES = (() => { const q = seeded(4229), f = (list, m) => list.flatMap(([a, b, c, d], n) => Array.from({ length: m }, () => { const k = 0.3 + q() * 0.72; return [n, lerp(a, c, k) + (q() - 0.5) * 14, lerp(b, d, k) + (q() - 0.5) * 12, q() * 3]; })); return { keep: f(KEEP, 9), cut: f(CUTS, 9) }; })();
const SACKS = [[-40, 0], [-16, 0], [8, 0], [32, 0], [-28, 1], [-4, 1], [20, 1], [-16, 2], [8, 2], [-4, 3]];
const SHOVED = [[118, 0.9, 80, 214], [166, 1.7, 128, 196], [212, 2.5, 176, 210]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, dawn, moon } = K, P = taoProps(K);
  const { thatch } = taoFolk(K);
  const { zoom, haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, gaze, hen, ox, sack, bird, calm, sun, fire, dais, canopy, beads, slips, peach } = P;
  const leaf = (x, y, rot, len, k, c, line) => { if (k <= 0.01) return; at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.3, -len * 0.34, len * 0.75, -len * 0.3, len, 0); g.bezierCurveTo(len * 0.75, len * 0.16, len * 0.3, len * 0.2, 0, 0); g.closePath(); fill(c); ink(line, 1, 1.8); seg(4, 0, len * 0.9, 0, line, 0.7, 1); for (let n = 1; n < 6; n++) { const x = (len * n) / 6.5; seg(x, 0, x + len * 0.1, -len * 0.15 * Math.sin((n / 6) * 3), line, 0.5, 0.8); seg(x, 0, x + len * 0.1, len * 0.09 * Math.sin((n / 6) * 3), line, 0.5, 0.8); } }); };
  return {
    // 道 → 一 → 二 → 三：同一棵芽
    sprout: ({ now, p, half }) => { g.save(); push(g, p.three, 1.45, 200, 104);
      sky(); hills(206, L, R, 0.6 * p.one); const G = 206, X = 200;
      { const q = g.createLinearGradient(0, G, 0, 300); q.addColorStop(0, '#2b2632'); q.addColorStop(1, '#151423'); g.fillStyle = q; g.fillRect(L, G, R - L, 600); seg(L, G, R, G, CLAY, 0.7, 1.4); } tufts(214, 300, half, 0.16);
      haze(X, 262, 118 + 8 * Math.sin(now * 0.9), 0.95, GOLD, 1.7); haze(X, 262, 60, 0.7, GOLD, 1.4);
      const h = 84 * p.one, w = Math.sin(now * 1.1) * 2 * p.one, tip = [X + w, G - h];
      g.beginPath(); g.moveTo(X, 254); g.quadraticCurveTo(X - 4, G - h * 0.4, ...tip); ink(GOLD, cl(p.one * 3), 4.4); g.beginPath(); g.moveTo(X, 254); g.quadraticCurveTo(X - 4, G - h * 0.4, ...tip); ink(FRESH, cl(p.one * 3), 2);
      for (const [d, l] of [[-1, 26], [0.3, 30], [1, 24]]) { g.beginPath(); g.moveTo(X, 254); g.quadraticCurveTo(X + d * 14, 260, X + d * l * p.one, 254 + 22 * p.one); ink(GOLD, 0.8 * p.one, 1.5); }
      if (p.two < 0.5) { ell(tip[0], tip[1] - 5, 5 * p.one * (1 - p.two), 10 * p.one * (1 - p.two)); fill('#4f8a62'); ink(FRESH, p.one, 1.6); }
      haze(tip[0] + 44, tip[1] - 22, 62, 0.4 * p.two); leaf(...tip, Math.PI + 0.42, 74, p.two, '#254a72', BLUE); g.save(); g.translate(tip[0], 0); g.scale(-1, 1); g.translate(-tip[0], 0); leaf(tip[0], tip[1], Math.PI + 0.42, 74, p.two, '#8a8f3e', WARM); g.restore();
      if (p.three > 0.01) { const y = tip[1] - 62 * p.three; g.beginPath(); g.moveTo(...tip); g.quadraticCurveTo(tip[0] + 3, tip[1] - 30 * p.three, tip[0] + w, y); ink(FRESH, 1, 3); leaf(tip[0] + w, y + 2, -Math.PI / 2, 46, p.three, '#3f7a56', FRESH); } g.restore();
    },
    world: ({ s, now, half }) => {
      sky(); dawn(0.35 * ramp(s, 1, 6)); hills(206, L, R, ramp(s, 0, 3)); ground(206); tufts(222, 296, half); haze(200, 236, 170, 0.6, GOLD, 1.8);
      const T = ramp(s, 0, 4); for (const [k, x, y, z, d] of THINGS) { const u = ramp(s, 1.4 + d * 5, 3 + d * 5) * z; if (u < 0.02) continue; if (k === 'house') house(x, y, u, ramp(s, 4, 6)); else if (k === 'bush') bush(x, y, u * 1.2); else if (k === 'hen') hen(x, y, u, now, 0.5); else ox(x, y, u, Math.sin(now * 0.6)); }
      ell(200, 236, 60 * T, 7 * T); fill('rgba(4,8,20,0.5)'); tree(200, 236, 0.18 + 1.5 * T, now); for (const [x, y, z, d, k] of [[108, 60, 0.62, 1, 2.6], [312, 46, 0.7, -1, 3.2], [344, 84, 0.5, -1, 3.8], [-60, 60, 0.8, 1, 3.6], [500, 70, 0.8, -1, 4]]) { const u = ramp(s, k, k + 2); if (u > 0.02) bird(lerp(200, x, u), lerp(120, y, u) + Math.sin(now + x) * 3, z * u, now * 4 + x, d); }
      for (const [x, y, d] of [[70, 250, 3.4], [164, 264, 4], [232, 268, 4.3], [330, 252, 3.7], [-100, 256, 4], [440, 254, 4]]) man(x, y, 5, ramp(s, d, d + 1));
    },
    // 太阳从右边升起来：朝着它的一面亮，背着它的一面暗
    sun: ({ s, now, half }) => {
      sky(0.6); const k = ramp(s, 0.4, 5.4), G = 212, sy = lerp(216, 64, k); dawn(0.55 * k); sun(346, sy, 15); ground(G, 0.8, '#141d38');
      const lit = (a) => `rgba(255,214,140,${a * k})`, shade = (x, y, w, len) => { path([[x + w, y], [x - w, y], [x - w - len, y + 13], [x - w * 0.2 - len, y + 15]]); g.closePath(); fill(`rgba(3,6,18,${0.72 * k})`); };
      for (const [x, w, h] of [[-260, 120, 110], [560, 130, 100], [148, 104, 140]]) { const T = [x + 6, G - h], l = [[x - w * 1.1, G], [x - w * 0.86, G - h * 0.3], [x - w * 0.66, G - h * 0.36], [x - w * 0.5, G - h * 0.66], [x - w * 0.34, G - h * 0.6], [x - w * 0.1, G - h * 0.93], T, [x + 1, G - h * 0.72], [x - 10, G - h * 0.5], [x + 4, G - h * 0.26], [x - 4, G]], r = [T, [x + w * 0.2, G - h * 0.84], [x + w * 0.36, G - h * 0.58], [x + w * 0.52, G - h * 0.62], [x + w * 0.74, G - h * 0.24], [x + w * 1.05, G], [x - 4, G], [x + 4, G - h * 0.26], [x - 10, G - h * 0.5], [x + 1, G - h * 0.72]]; path([[x - w * 0.5, G], [x + 10, G], [x - w * 1.2, G + 40], [x - w * 2, G + 36]]); g.closePath(); fill(`rgba(3,6,18,${0.6 * k})`); path(l); g.closePath(); fill('#14214a'); ink(BLUE, 0.9, 1.4); path(r); g.closePath(); fill('#2a3a66'); fill(lit(0.62)); ink(k > 0.4 ? WARM : PALE, 0.95, 1.5); for (let n = 1; n < 8; n++) { const u = n / 8; seg(lerp(T[0], x - w, u), Math.min(G, lerp(T[1], G, u) + 20), lerp(T[0], x - w, u) + 8, Math.min(G, lerp(T[1], G, u) + 40), BLUE, 0.35, 0.9); seg(lerp(T[0], x + w, u) - 6, Math.min(G, lerp(T[1], G, u) + 24), lerp(T[0], x + w, u) - 12, Math.min(G, lerp(T[1], G, u) + 36), WARM, 0.5 * k, 0.9); } }
      shade(262, 240, 14, 70); shade(330, 256, 34, 96); tufts(226, 296, half, 0.25); tree(262, 240, 0.86, now); haze(286, 186, 40, 0.6 * k); ox(326, 262, 0.9, Math.sin(now * 0.5) * 0.3); haze(384, 222, 46, 0.6 * k); shade(66, 254, 20, 80); house(66, 254, 0.95, 0.2); { g.fillStyle = lit(0.5); g.fillRect(74, 228, 13, 26); }
    },
    // 背阴坡的凉气、向阳坡的暖气，在山谷里合到一起
    blend: ({ s, now, half }) => {
      sky(0.6); dawn(0.4); sun(372, 34, 13); const k = ramp(s, 0.3, 5), bloom = ramp(s, 4, 7.4); ground(222, 0.6, '#16233f');
      for (const e of [-1, 1]) { const X = (d) => 200 + e * d, pts = [[90, 224], [112, 196], [134, 150], [160, 112], [186, 84], [230, 92], [300, 66], [420, 88], [640, 60]]; path([...pts.map(([d, y]) => [X(d), y]), [X(640), 300], [X(90), 300]]); g.closePath(); fill(e < 0 ? '#13204a' : '#4a4152'); if (e > 0) fill('rgba(255,206,130,0.28)'); path(pts.map(([d, y]) => [X(d), y])); ink(e < 0 ? BLUE : WARM, 1, 1.6); for (let n = 0; n < 34; n++) { const d = 112 + n * 15, y = 110 + ((n * 53) % 96) + (n < 4 ? 76 - n * 14 : 0); seg(X(d), y, X(d - 7), y + 22, e < 0 ? BLUE : WARM, 0.32, 0.9); } }
      for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, y0 = 116 + n * 8.4, reach = lerp(0.1, 1, k), pts = []; for (let u = 0; u <= reach; u += 0.03) { const x = 200 + e * lerp(176, -92, u); pts.push([x, y0 + Math.sin(u * 7 + n * 1.3 - now * 1.4) * (3 + 9 * Math.sin(Math.PI * cl(u)))]); } if (pts.length > 1) { const c = e < 0 ? '130,178,240' : '246,200,116'; path(pts); ink(c, 0.16, 11); path(pts); ink(c, n % 3 ? 0.4 : 0.85, n % 3 ? 1.2 : 2.6); } }
      haze(200, 176, 100, 0.55 * bloom, '214,226,190', 1.2); g.beginPath(); g.moveTo(L, 268); g.bezierCurveTo(20, 262, 80, 224, 200, 224); g.bezierCurveTo(320, 224, 380, 262, R, 268); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); fill('#1d3a48'); ink(LEAF, 0.7, 1.2); for (const [x, y, r, o] of FLOWERS) { const u = ramp(s, 3.6 + o * 2, 5.4 + o * 2), w = Math.sin(now * 1.4 + o * 9) * 1.6; seg(x, y, x + w, y - 15 * (0.4 + 0.6 * u), LEAF, 0.95, 1.3); for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + o; ell(x + w + Math.cos(t) * r * 0.8 * u, y - 15 + Math.sin(t) * r * 0.7 * u, r * 0.62 * u, r * 0.5 * u); fill(o > 0.5 ? '#ffe2a6' : '#cfe0ff'); } }
    },
    // 孤单、没有依靠的人：大家都走开，围到火边去
    alone: ({ s, now, half }) => {
      sky(); zoom(206, 262, 1.2, () => { hills(200, L, R, 0.8); ground(200); tufts(214, 296, half); const k = ramp(s, 0.6, 5);
      for (const [x, z] of [[-320, 1.1], [-190, 1.2], [470, 1.2], [600, 1.1], [720, 1.2]]) house(x, 212, z, x > 200 ? 1 : 0.05); house(262, 206, 0.8, 1); house(356, 206, 0.86, 1); bush(312, 204, 0.6);
      // 他的矮棚子：破了的草顶，灶是冷的
      at(76, 224, 0, () => { g.beginPath(); g.rect(-24, -26, 48, 26); fill('#3f3336'); ink(CLAY, 0.6, 1.2); thatch(-36, 36, -8, 9, -24, -48, { a: 0.7, body: '#463b2c' }); shape([[10, -44], [22, -33], [8, -34]], '#070c1c', STRAW, 0.6, 0.8); g.beginPath(); g.rect(-8, -19, 14, 19); fill('#060a18'); ink(PALE, 0.6, 1); });
      ell(306, 246, 30, 5); fill('rgba(4,8,20,0.5)'); fire(306, 240, 24 + 4 * Math.sin(now * 3), now); for (const e of [-1, 1]) seg(306 - e * 13, 244, 306 + e * 13, 238, CLAY, 1, 4);
      PEOPLE.forEach(([x, y], n) => { const u = ramp(s, 0.5 + n * 0.35, 3 + n * 0.4), X = lerp(150 + (n % 4) * 13, x, u), Y = lerp(226 + (n % 3) * 11, y, u); gaze(X, Y, Math.atan2(240 - Y, 306 - X), 30, 0.7 * k); man(X, Y, 5.2); });
      gaze(118, 236, 0, 74, 0.4 * k); man(118, 236, 5.4, lerp(1, 0.62, k), '170,186,220'); shape([[92, 246], [108, 246], [105, 253], [95, 253]], '#2a2f46', PALE, 0.8, 1); ell(100, 246, 8, 2); fill('#070c1c'); ink(PALE, 0.8, 0.9); });
    },
    // 王从高台上走下来，走到那个孤单的人旁边
    king: ({ s, now, half }) => {
      sky(); zoom(222, 262, 1.12, () => { hills(200, L, R, 0.8); ground(200); tufts(232, 296, half); sides(212); const k = ramp(s, 1.4, 6), X = 268, Z = 1.18, step = Math.min(3, k * 3.4); dais(X, 228, Z); canopy(X + 18, 228 - 54 * Z, 1.06, now);
      for (const [x, y] of [[352, 244], [374, 236], [368, 256], [336, 258], [312, 252]]) { man(x, y, 5); gaze(x, y, Math.atan2(lerp(150, 236, k) - y, lerp(250, 130, k) - x), 30, 0.55); }
      const spots = [[X + 18, 228 - 54 * Z - 10], [X - 56, 228 - 54 * Z - 10], [X - 112, 214], [134, 236]], a = Math.floor(step), b = Math.min(3, a + 1), u = ease(step - a), kx = lerp(spots[a][0], spots[b][0], u), ky = lerp(spots[a][1], spots[b][1], u) - Math.sin(Math.PI * u) * 5; haze(X + 18, 146, 60, 0.35 * (1 - k), WARM);
      man(104, 240, 5.4, lerp(0.62, 1, k)); if (k > 0.98) beads(136, 232, 112, 236, 14, now, 0.9, 3, KING, 0.35); haze(kx, ky, 40, 0.7, KING); light(kx, ky, 8, KING, 1); });
    },
    prune: ({ s, now, half }) => {
      sky(); hills(214, L, R, 0.8); ground(214); tufts(232, 296, half); sides(224); const X = 206, Y = 244, Z = 1.32, grow = ramp(s, 4.6, 7.4);
      ell(X, Y + 2, 74, 8); fill('rgba(4,8,20,0.5)');
      at(X, Y, 0, () => { g.scale(Z, Z); g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(-4, -20, -5, -58); g.lineTo(-2, -76); g.lineTo(6, -76); g.lineTo(6, -56); g.quadraticCurveTo(5, -18, 11, 0); g.closePath(); fill(`rgb(${BARK})`); for (const [a, b, c, d] of KEEP) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(lerp(a, c, 0.5), lerp(b, d, 0.35), c, d); ink(BARK, 1, 4); } });
      const drop = (n) => ramp(s, 0.7 + n * 0.32, 1.7 + n * 0.34);
      CUTS.forEach(([a, b, c, d], n) => { const f = drop(n), mx = (a + c) / 2, my = (b + d) / 2, side = n % 2 ? 1 : -1, rot = f * (1.2 + n * 0.3) * side; at(X + lerp(mx * Z, side * (62 + n * 7), f), Y + lerp(my * Z, 8 + (n % 3) * 6, f * f), rot, () => { g.scale(Z * lerp(1, 0.72, f), Z * lerp(1, 0.72, f)); seg(a - mx, b - my, c - mx, d - my, BARK, 1, 2.6); for (const [m, lx, ly, t] of LEAVES.cut) if (m === n) { ell(lx - mx, ly - my, 5.6, 2.6, t); fill(f > 0.5 ? '#5f7a5c' : `rgba(${LEAF},0.85)`); } for (const [m, [x, y]] of SMALL.entries()) if (m >> 1 === n) peach(x - mx, y - my, 2.3 * (1 - 0.4 * f)); }); });
      at(X, Y, 0, () => { g.scale(Z, Z); for (const [, x, y, t] of LEAVES.keep) { ell(x, y, 6, 2.8, t + Math.sin(now + x) * 0.08); fill(`rgba(${LEAF},0.92)`); } FRUIT.forEach(([x, y], n) => { haze(x, y + 5, 13 * grow, 0.4 * grow, '240,160,120'); peach(x, y + 5 * grow + Math.sin(now * 1.1 + n) * 0.5, lerp(2.4, 9.4, grow)); }); });
      const m = Math.min(9.99, Math.max(0, (s - 0.5) / 0.33)), t = CUTS[Math.floor(m)], end = ramp(s, 4, 5), sx = lerp(X + t[0] * Z + (t[0] < 0 ? -14 : 14), 330, end), sy = lerp(Y + t[1] * Z + 6, 238, end); sage(sx, sy, 6, now);
    },
    boat: ({ s, now, half }) => {
      sky(); moon(70, 40, 1); hills(148, L, R, 0.9); calm(148, now, half); const load = s < 5 ? cl((s - 0.3) / 4) * 10 : 10, sunk = ramp(s, 4.4, 7), X = 196, dip = load * 1.7 + sunk * 34, tilt = sunk * 0.3 + Math.sin(now * 1.2) * 0.012, Y = 186 + dip;
      at(X, Y, tilt, () => { const hull = () => { g.beginPath(); g.moveTo(-94, -26); g.lineTo(-74, 6); g.quadraticCurveTo(-70, 10, -62, 10); g.lineTo(62, 10); g.quadraticCurveTo(70, 10, 74, 6); g.lineTo(94, -26); g.quadraticCurveTo(0, -10, -94, -26); g.closePath(); };
        SACKS.forEach(([x, r], n) => { const u = cl(load - n); if (u <= 0) return; const slide = sunk * (r ? 1 : 0.3) * (n % 2 ? 1 : 0.6); sack(x * 1.2 + slide * 34, -10 - r * 25 - (1 - ease(u)) * 46 + slide * 22, 1.18); });
        hull(); fill('#54403a'); ink(CLAY, 1, 1.8); g.save(); hull(); g.clip(); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-96, -17 + n * 8); g.quadraticCurveTo(0, -3 + n * 8, 96, -17 + n * 8); ink(CLAY, 0.55, 1); } g.restore(); });
      { const wl = 192; g.save(); g.beginPath(); g.rect(L, wl, R - L, 400); g.clip(); g.fillStyle = 'rgba(26,52,98,0.72)'; g.fillRect(L, wl, R - L, 400); for (let n = 0; n < 9; n++) { const w = 104 + n * 9 + Math.sin(now * 1.4 + n) * 6, y = wl + 3 + n * 9; seg(X - w, y, X - w + 34, y, LAMP, 0.4, 1); seg(X + w - 34, y, X + w, y, LAMP, 0.4, 1); } g.restore(); for (let n = 0; n < 5; n++) { const t = (now * 0.5 + n * 0.2) % 1; if (sunk > 0.1) { ell(X - 50 + n * 27, wl + 3, 6 + t * 18, 1.5 + t * 3.6); ink(LAMP, (1 - t) * sunk, 1.3); } } seg(X - 112, wl, X + 112, wl, LAMP, 0.7, 1.3); }
      // 岸：一直往船上添的人
      shape([[286, 400], [304, 226], [316, 206], [334, 193], [400, 188], [R, 182], [R, 400]], '#1a2546', PALE, 0.9, 1.4); for (const [x, y, z] of [[366, 196, 1.2], [392, 196, 1.2], [379, 170, 1.1], [470, 196, 1.4], [500, 196, 1.4], [486, 164, 1.3]]) sack(x, y, z); const toss = s < 4.4 ? (s * 2.5) % 1 : 1; haze(336, 180, 30, 0.5, HOT); light(336 - Math.sin(Math.PI * toss) * 9, 180, 6.5, HOT, 1); if (sunk > 0.4) for (const [x, y, r] of [[96, 204, 0.3], [306, 226, -0.4]]) at(x, y + Math.sin(now * 1.3 + x) * 1.5, r, () => { g.globalAlpha = ramp(sunk, 0.4, 1); g.save(); g.beginPath(); g.rect(-40, -40, 80, 34); g.clip(); sack(0, 6, 1.1); g.restore(); g.globalAlpha = 1; });
    },
    teach: ({ s, now, half }) => {
      sky(); zoom(216, 262, 1.24, () => { hills(204, L, R, 0.8); ground(204); tufts(222, 296, half); sides(214); const a = ramp(s, 0.2, 1.4), b = ramp(s, 2.6, 4.2), c = ramp(s, 4.4, 6); tree(52, 226, 1.25, now);
      for (const [x, y, r] of [[84, 226, 1], [282, 224, 1]]) { shape([[x - 21, y + 6], [x - 14, y - 5], [x + 21, y - 5], [x + 15, y + 6]], '#6a5636', STRAW, 0.95, 1.2); for (let n = 1; n < 6; n++) seg(x - 20 + n * 6, y + 5, x - 14 + n * 6, y - 4, STRAW, 0.4, 0.7); }
      beads(92, 208, 140, 224, 20, now, a, 4); beads(92, 208, 170, 240, 26, now + 1, a, 5); beads(92, 208, 196, 218, 34, now + 2, a, 6);
      man(84, 212, 7); man(140, 228, 5); man(168, 246, 5); const X = lerp(200, 282, b), Y = lerp(224, 209, b) - Math.sin(Math.PI * b) * 12; for (const [x, y] of [[330, 224], [352, 242], [316, 252], [380, 230]]) { beads(X + 6, Y - 2, x, y - 4, 24, now + x, c, 4); if (c > 0.02) haze(x, y, 26 * c, 0.55 * c); man(x, y, 5); } sage(X, Y, 6.6, now); });
    },
    // 横冲直撞的人：把别人撞开，一个人冲上崖边，脚下塌了
    brute: ({ s, now, half }) => {
      sky(); const run = ramp(s, 0.5, 3.6), fall = ramp(s, 4, 6.2), G = 132, E = 306; hills(262, L, R, 0.5); ground(262, 0.5);
      const cliff = [[L, G], [E - 44, G], [E - 50, G + 24], [E - 40, G + 50], [E - 58, G + 86], [E - 46, G + 130], [E - 60, 500], [L, 500]]; path(cliff); g.closePath(); fill('#1a2546'); path(cliff.slice(0, -2)); ink(LAMP, 0.95, 1.6); for (let n = 0; n < 34; n++) { const x = E - 62 - n * 19; seg(x, G + 14 + (n % 4) * 9, x - 7, G + 46 + (n % 3) * 15, PALE, 0.3, 0.9); } tufts(G + 2, G + 6, half, 0.4);
      // 崖边那一块：先裂，再掉下去
      const crack = ramp(s, 3.2, 4.1); at(E - 20 + fall * 14, G + 20 + fall * fall * 116, fall * 0.9, () => { shape([[-26, -20], [34, -20], [30, -4], [12, 8], [2, 22], [-14, 14], [-30, 6]], '#22305a', LAMP, 0.95, 1.5); for (let n = 0; n < 4; n++) seg(-14 + n * 10, -12, -18 + n * 9, 4, PALE, 0.35, 0.8); }); if (crack > 0 && fall < 0.3) { path([[E - 44, G], [E - 40, G + 9], [E - 50, G + 18], [E - 48, G + 28]].slice(0, 2 + Math.round(crack * 2))); ink('4,7,18', 1, 5); }
      for (const [x, y, d] of [[E - 30, 20, 0.2], [E + 6, 30, 0.5], [E + 22, 12, 0.8]]) if (fall > 0) { const f = ramp(s, 4 + d, 5.6 + d); at(x, G + y + f * f * 122, f * 3, () => shape([[-6, -4], [5, -6], [7, 4], [-3, 6]], '#2a3966', PALE, 0.9 * (1 - f * 0.4), 1)); }
      for (const [x, t, bx, by] of SHOVED) { const u = ramp(s, t, t + 0.7), v = ramp(s, 5.6, 7.4), X = lerp(lerp(x, bx, u), x, v), Y = lerp(G - 8, by - 30, u * (1 - v)); if (u > 0 && u < 1) for (const e of [-0.6, 0, 0.6]) seg(x + 6 + Math.cos(e) * 8, G - 8 + Math.sin(e) * 8, x + 6 + Math.cos(e) * 17, G - 8 + Math.sin(e) * 17, WARM, 1 - u, 1.6); if (u > 0 && v < 0.5) { g.save(); g.globalAlpha = 1; ell(X, Y + 7, 13, 3); fill('rgba(3,6,18,0.8)'); g.restore(); } man(X, Y, 7); }
      const rx = lerp(30, E - 10, run) + fall * 26, ry = G - 11 + fall * fall * 110; if (fall < 0.96) { for (let n = 1; n < 6; n++) if (run < 0.98) seg(rx - 12 - n * 9, ry - 6 + n * 2.4, rx - 24 - n * 12, ry - 6 + n * 2.4, RED, 0.8 - n * 0.12, 2); haze(rx, ry, 44, 0.75, RED); light(rx, ry, 11, RED, 1 - 0.6 * fall); } else dashed(() => ring(rx + 12, 238, 11, RED, 1, 2.2), [3, 4]);
      if (fall > 0.9) for (const [x, y, r] of [[E - 18, 262, 13], [E + 66, 264, 15], [E + 24, 270, 12], [E + 44, 274, 9]]) shape([[x - r, y], [x - r * 0.4, y - r], [x + r * 0.6, y - r * 0.8], [x + r, y]], '#22305a', PALE, 0.8, 1.1);
    },
    // 竹简从右边读起：把这句话放在第一根
    slips: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.7); ground(196); const k = ramp(s, 0.3, 3.4), put = ramp(s, 3.4, 5.6); for (const x of [-190, 590]) house(x, 214, 1.4, 1); for (const x of [-60, 460]) bush(x, 212, 1.4);
      ell(200, 262, 190, 10); fill('rgba(4,8,20,0.5)'); for (const x of [38, 352]) { g.beginPath(); g.rect(x, 222, 11, 40); fill('#4b3831'); ink(CLAY, 1, 1.3); } g.beginPath(); g.rect(16, 209, 368, 14); fill('#5b4534'); ink(CLAY, 1, 1.6); for (let n = 0; n < 3; n++) seg(22, 212.5 + n * 3.4, 378, 212.5 + n * 3.4, CLAY, 0.35, 0.8);
      const N = 24, d = 10.4, w = (N * d) / 2; slips(200, 146, N, d, 122, (n) => (n === 0 ? put : 0), k); const lx = 200 + w - N * d * k; if (k < 1.01) { for (const [r, c] of [[13 - 7 * k, '#6d5a3a'], [8 - 4 * k, '#4c3e28']]) { g.beginPath(); g.roundRect(lx - r, 83, r * 2, 126, 4); fill(c); ink(STRAW, 1, 1.2); } }
      const X = lerp(352, 200 + w - d / 2, put), Y = lerp(226, 74, put) - Math.sin(Math.PI * put) * 0; haze(200 + w - d / 2, 146, 80, 0.55 * put); sage(lerp(368, 344, put), lerp(216, 120, put), 7, now); beads(338, 118, 200 + w - d / 2 + 4, 110, 10, now, put * (1 - ramp(s, 6.6, 7.4)), 3);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
