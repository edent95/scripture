// 《道德经》第 36 章的画面：先撒开再收拢的渔网；烧到最高就烧完的一堆草；一层层盖高、后来塌掉的楼；先撒米再落下来的竹筐；圆了以后开始缺的月亮；把石头滴穿的水；游上浅滩又回到深水的鱼；亮出来又收进箱子的剑。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；王 = 紫光，在高台的伞盖下（第 17、26 章）；心被搅动 = 橙色（第 3 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）；虚线 = 已经没有的、本来的样子（第 14、15 章）。
// 这一章自己的说法：前四刻同一个转弯，先往大里去，再往小里收；虚线留着它最大时的样子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const BEATS = [
  { at: '想要收拢它', set: 'net', dur: 8, p: {} },
  { at: '想要削弱它', set: 'blaze', dur: 8, p: {} },
  { at: '想要废掉它', set: 'rise', dur: 8, p: {} },
  { at: '想要夺走它', set: 'trap', dur: 7.5, p: {} },
  { at: '这叫作微明', set: 'moon', dur: 8, p: {} },
  { at: '柔弱胜过刚强', set: 'drip', dur: 8, p: {} },
  { at: '鱼不能离开深水', set: 'deep', dur: 8, p: {} },
  { at: '国家的利器', set: 'sword', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const TUFTS = (() => { const q = seeded(2901); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
const TREE = (() => { const q = seeded(2917), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();

export const LAND = '#111a33', SOIL = '#241f30', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', STRAW = '222,190,120', BLUE = '120,164,226', GRAIN = '214,176,140', RED = '226,104,88', KING = '204,160,246', BRONZE = '150,204,180', JADE = '150,226,196';

/** 第 36 到 41 章共用的布景：照第 20、22、26 到 29 章的样子画，后面几章从这里拿 */
export const daoProps = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const { cottage, shrub, thatch, rammed } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5]) => { g.save(); g.setLineDash(d); f(); g.restore(); };
  const man = (x, y, r = 5, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.55 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); cottage(lit); });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shrub(x / 7); });
  const sides = (y, z = 1.2) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house : bush)(x, y, z); };
  const tree = (x, y, z, now, sway = 1.6) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 0.9 + x) * sway; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(x0 + (w * -y0) / 90, y0, x1 + (w * -y1) / 90, y1, BARK, 1, d); for (const [lx, ly, t, o] of TREE.leaves) { ell(lx + (w * -ly) / 90, ly, 6.4, 3.8, t + Math.sin(now + o * 20) * 0.1); fill(`rgba(${LEAF},${0.5 + 0.45 * o})`); } });
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  const rope = (x0, y0, x1, y1, sag, k = 1, a = 1, w = 2) => { if (k <= 0.01) return; const pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([lerp(x0, x1, u * k), lerp(y0, y1, u * k) + sag * 4 * u * k * (1 - u * k)]); path(pts); ink(HOT, a, w); return pts.at(-1); };
  const calm = (y, now, half) => { const q = g.createLinearGradient(0, y, 0, y + 150); q.addColorStop(0, '#16274c'); q.addColorStop(1, '#0d1730'); g.fillStyle = q; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, 0.6, 1); for (let n = 1; n < 15; n++) { const yy = y + n * 7 + n * n * 0.35; for (let m = 0; m < 16; m++) { const x = L + ((m * 80 + n * 47 + now * (4 + n * 0.5)) % (R - L)); if (Math.abs(x - 200) < half + 40) seg(x, yy, x + 22 + n * 1.6, yy, PALE, 0.26, 0.8); } } };
  const flame = (x, y, h, w, now, a = 1) => { if (h < 1) return; haze(x, y - h * 0.4, h * 1.05 + 8, 0.6 * a, HOT); for (const [k, c, o] of [[1, '#d9743c', 0], [0.68, '#f2ab55', 1.3], [0.36, '#ffe6a6', 2.4]]) { const t = Math.sin(now * 5 + o + x) * w * 0.14, hh = h * k * (1 + 0.05 * Math.sin(now * 8 + o)); g.beginPath(); g.moveTo(x - w * k * 0.42, y); g.bezierCurveTo(x - w * k * 0.85, y - hh * 0.42, x - w * k * 0.12 + t * 0.4, y - hh * 0.55, x + t, y - hh); g.bezierCurveTo(x + w * k * 0.22 + t * 0.4, y - hh * 0.6, x + w * k * 0.85, y - hh * 0.4, x + w * k * 0.42, y); g.closePath(); fill(c); } };
  const wood = (x, y, rot, len = 62) => at(x, y, rot, () => { g.beginPath(); g.roundRect(-len / 2, -5, len, 10, 4); fill('#4b3831'); ink(CLAY, 0.95, 1.2); for (const d of [-2, 1.6]) seg(-len / 2 + 6, d, len / 2 - 9, d + 0.6, CLAY, 0.45, 0.7); ell(len / 2 - 2, 0, 2.6, 4.6); fill('#a2806a'); ink(CLAY, 1, 0.8); });
  const bird = (x, y, z, flap, dir) => at(x, y, 0, () => { g.scale(z * dir, z); const w = 0.62 + 0.38 * Math.sin(flap); const wing = (dx, c) => { g.beginPath(); g.moveTo(-9 + dx, -2); g.quadraticCurveTo(-16 + dx, -16 * w, -20 + dx, -30 * w); g.quadraticCurveTo(-2 + dx, -24 * w, 7 + dx, -3); g.closePath(); fill(c); ink(LAMP, 1, 1.5); }; wing(7, '#1b2748'); g.beginPath(); g.moveTo(-34, 4); g.lineTo(-31, -3); g.quadraticCurveTo(-8, -7, 8, -5); g.quadraticCurveTo(16, -11, 23, -5); g.lineTo(31, -3); g.lineTo(23, -1); g.quadraticCurveTo(10, 10, -12, 5); g.closePath(); fill('#33406c'); ink(LAMP, 1, 1.5); wing(0, '#46568a'); ell(19, -5, 1, 1); fill(`rgba(${LAMP},1)`); });
  const fish = (x, y, z, rot, now) => at(x, y, rot, () => { g.scale(z, z); const w = Math.sin(now * 6) * 2; g.beginPath(); g.moveTo(14, 0); g.quadraticCurveTo(3, -9, -9, 0); g.lineTo(-17, -6 + w); g.lineTo(-15, w * 0.5); g.lineTo(-17, 6 + w); g.lineTo(-9, 0); g.quadraticCurveTo(3, 9, 14, 0); g.closePath(); fill('#4c6c96'); ink(LAMP, 1, 1.3); ell(8, -1.4, 1.1, 1.1); fill(`rgba(${LAMP},1)`); g.beginPath(); g.arc(1, 0, 4, -1, 1); ink(LAMP, 0.8, 0.8); });
  const ox = (x, y, k, step) => at(x, y, 0, () => {
    g.scale(k, k); const C = '#5b4a4c', E = CLAY;
    for (const [lx, ph] of [[-30, 0], [-22, 2.2], [16, 1.1], [24, 3.3]]) { const w = Math.sin(step + ph) * 7; for (const [c, d, e] of [[E, 5.4, 0], ['91,74,76', 3, 2]]) { g.beginPath(); g.moveTo(lx, -27); g.quadraticCurveTo(lx + w * 0.3 - 2, -13, lx + w, -e); ink(c, 1, d); } }
    g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-20, -54, 4, -52); g.quadraticCurveTo(14, -62, 26, -54); g.quadraticCurveTo(38, -56, 45, -62); g.quadraticCurveTo(55, -66, 60, -56); g.lineTo(65, -44); g.quadraticCurveTo(61, -38, 54, -41); g.quadraticCurveTo(46, -42, 42, -36); g.quadraticCurveTo(36, -21, 20, -22); g.quadraticCurveTo(-8, -16, -30, -24); g.quadraticCurveTo(-42, -30, -38, -46); g.closePath(); fill(C); ink(E, 1, 1.7);
    for (let n = 0; n < 8; n++) { g.beginPath(); g.moveTo(-31 + n * 7, -45); g.quadraticCurveTo(-27 + n * 7, -34, -32 + n * 7, -26); ink(E, 0.28, 0.8); }
    g.beginPath(); g.moveTo(47, -62); g.quadraticCurveTo(42, -76, 53, -80); ink(LAMP, 1, 2.4); g.beginPath(); g.moveTo(52, -63); g.quadraticCurveTo(54, -76, 63, -76); ink(LAMP, 1, 2.4); ell(45, -57, 5.4, 2.4, 2.6); fill(C); ink(E, 1, 1.1); ell(55, -54, 1.4, 1.4); fill(`rgba(${LAMP},1)`);
    g.beginPath(); g.moveTo(-38, -44); g.quadraticCurveTo(-48, -32, -43 + Math.sin(step) * 2, -16); ink(E, 1, 1.5); ell(-43 + Math.sin(step) * 2, -13, 2.2, 4); fill(`rgb(${E})`);
  });
  const ding = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (const d of [-22, 0, 22]) { path([[d - 4, -26], [d - 3, 0], [d + 3, 0], [d + 4, -26]]); g.closePath(); fill('#2c5a50'); ink(BRONZE, 1, 1.3); }
    for (const d of [-22, 22]) { g.beginPath(); g.roundRect(d - 5, -64, 10, 15, 3); ink(BRONZE, 1, 3); }
    ell(0, -50, 33, 7); fill('#8a5a3c'); for (let n = 0; n < 7; n++) { ell(-20 + n * 6.6, -51 - (n % 3) * 1.8, 5.4, 3.4, n); fill(n % 2 ? '#c98a5c' : '#e0a878'); }
    g.beginPath(); g.moveTo(-34, -50); g.bezierCurveTo(-34, -20, -20, -16, 0, -16); g.bezierCurveTo(20, -16, 34, -20, 34, -50); g.quadraticCurveTo(0, -38, -34, -50); g.closePath(); fill('#356a5e'); ink('206,244,226', 1, 1.6);
    for (const h of [-38, -30]) { g.beginPath(); g.moveTo(-32, h - 3); g.quadraticCurveTo(0, h + 7, 32, h - 3); ink(BRONZE, 0.8, 1); } for (let n = -4; n <= 4; n++) ring(n * 6.6, -30.5 - Math.abs(n) * 0.7, 2, BRONZE, 0.9, 1); });
  const logBody = (r = 48) => { g.beginPath(); g.moveTo(-94, -r); g.lineTo(94, -r); g.lineTo(94, r); g.lineTo(-94, r); g.ellipse(-94, 0, 19, r, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); };
  const logRim = (r = 48) => { g.beginPath(); g.moveTo(94, r); g.lineTo(-94, r); g.ellipse(-94, 0, 19, r, 0, Math.PI / 2, Math.PI * 1.5); g.lineTo(94, -r); };
  const logEnd = (c = '#a2806a') => { ell(94, 0, 23, 48); fill(c); ink('250,224,186', 1, 1.8); for (let n = 1; n < 8; n++) { ell(94 + n * 0.3, n * 0.4, 23 * (1 - n / 8), 48 * (1 - n / 8)); ink('90,62,48', 0.75, 1); } };
  const log = () => { logBody(); { const q = g.createLinearGradient(0, -48, 0, 48); q.addColorStop(0, '#8a6b57'); q.addColorStop(1, '#3b2d30'); g.fillStyle = q; g.fill(); } g.save(); g.clip(); for (let n = 0; n < 15; n++) { const u = -1 + (n + 0.5) / 7.5, yy = Math.sin(u * 1.5) * 48, pts = []; for (let x = -114; x <= 94; x += 6) pts.push([x, yy + Math.sin(x * 0.07 + n * 2.1) * 2.2 + Math.sin(x * 0.19 + n) * 0.9]); path(pts); ink(GRAIN, n % 3 ? 0.4 : 0.65, 0.9); } for (const [kx, ky] of [[-46, -14], [36, 18]]) for (let n = 1; n < 5; n++) { ell(kx, ky, n * 4.6, n * 2.7, 0.1); if (n === 1) fill('#2a2024'); ink(GRAIN, 0.8, 0.9); } g.restore(); logBody(); ink(GRAIN, 1, 1.8); logEnd(); };
  /** 王：紫光。hood > 0 时头上撑着伞盖 */
  const king = (x, y, r = 8.5, a = 1, hood = 0, now = 0) => {
    if (hood > 0.01) { g.save(); g.globalAlpha *= hood; seg(x, y + r, x, y - 38, LAMP, 1, 2); g.beginPath(); g.moveTo(x - 32, y - 32); g.quadraticCurveTo(x - 17, y - 50, x, y - 52); g.quadraticCurveTo(x + 17, y - 50, x + 32, y - 32); g.closePath(); fill('#4a3a72'); ink(KING, 1, 1.6); seg(x - 32, y - 32, x + 32, y - 32, KING, 1, 1.8); g.restore(); }
    haze(x, y, r * 5, 0.7 * a, KING); light(x, y, r, KING, a);
  };
  /** 先秦的台榭：一层夯土台，一层屋子，越往上越窄。n 层，底在 (x, y)，每层高 46。lit 灯多亮 */
  const tower = (x, y, z, n, lit = 1) => at(x, y, 0, () => {
    g.scale(z, z); for (let f = 0; f < Math.ceil(n); f++) { const q = cl(n - f), w = 128 - f * 36, b = -f * 46; g.save(); g.globalAlpha *= q; if (f) { g.beginPath(); g.rect(-w / 2 - 8, b - 14 * q, w + 16, 14 * q); fill('#5b4538'); ink(CLAY, 1, 1.2); } else rammed(0, b, b - 14 * q, w + 24, w + 16, { step: 5 });
      g.beginPath(); g.rect(-w / 2 + 6, b - 37 * q, w - 12, 23 * q); fill('#2b2030'); g.fillStyle = `rgba(255,214,136,${0.06 + 0.7 * lit})`; g.fillRect(-w / 2 + 6, b - 37 * q, w - 12, 23 * q); const c = 6 - f; for (let m = 0; m <= c; m++) { const px = -w / 2 + 6 + (m * (w - 12)) / c; seg(px, b - 14 * q, px, b - 37 * q, '170,92,76', 1, 3); }
      thatch(-w / 2 - 4, w / 2 + 4, -w / 2 + 12, w / 2 - 12, b - 35 * q, b - 46 * q, { u: 0.8 }); g.restore(); }
  });
  /** 流动的水：沿着一串点走，w 多宽，k 流到哪里 */
  const stream = (pts, w, now, k = 1, a = 1) => { const m = Math.max(2, Math.ceil(pts.length * k)); if (k <= 0.01) return; const q = pts.slice(0, m); path(q); ink('70,120,186', 0.95 * a, w); path(q); ink(LAMP, 0.4 * a, 1); g.save(); for (const [e, d, v] of [[-0.24, [16, 23, 7, 31], 30], [0.2, [9, 27, 20, 19], 24]]) { g.setLineDash(d); g.lineDashOffset = -now * v; path(q.map(([x, y], n) => { const [ax, ay] = q[Math.max(0, n - 1)], [bx, by] = q[Math.min(q.length - 1, n + 1)], l = Math.hypot(bx - ax, by - ay) || 1; return [x - ((by - ay) / l) * w * e, y + ((bx - ax) / l) * w * e]; })); ink('214,230,255', 0.8 * a, Math.min(1.1, w * 0.3)); } g.restore(); };
  /** 从上面照下来的一束暖白光：被捧起来 */
  const rays = (x, y, w, a) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, -60, 0, y); q.addColorStop(0, `rgba(255,244,214,${0.08 * a})`); q.addColorStop(1, `rgba(255,236,190,${0.55 * a})`); path([[x - w * 0.35, -100], [x + w * 0.35, -100], [x + w, y], [x - w, y]]); g.closePath(); g.fillStyle = q; g.fill(); };
  /** 石头、山崖：一圈点，里面加几道斜线 */
  const cliff = (pts, c = '#223056', a = 0.95) => { path(pts); g.closePath(); fill(c); g.save(); g.clip(); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); for (let n = 0; n < (x1 - x0) / 13; n++) for (let m = 0; m < (y1 - y0) / 44; m++) { const x = x0 + n * 13 + (m % 2) * 6, y = y0 + 8 + m * 44 + (n % 3) * 9; seg(x, y, x - 6, y + 24, PALE, 0.24, 0.8); } g.restore(); path(pts); g.closePath(); ink(LAMP, a, 1.5); };
  return { haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, tree, gaze, rope, calm, flame, wood, bird, fish, ox, ding, logBody, logRim, logEnd, log, king, tower, stream, rays, cliff };
};

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { rammed } = taoFolk(K);
  const { haze, ground, tufts, dashed, man, sage, shape, house, bush, sides, gaze, rope, calm, flame, fish, king, tower, stream, cliff } = daoProps(K);
  /** 小木船，水面在 y=0 */
  const skiff = (x, y, z, now) => at(x, y + Math.sin(now * 1.4) * 1.2, Math.sin(now * 1.1) * 0.02, () => { g.scale(z, z); g.beginPath(); g.moveTo(-54, -15); g.quadraticCurveTo(-40, 12, -20, 13); g.lineTo(24, 13); g.quadraticCurveTo(44, 10, 56, -15); g.quadraticCurveTo(0, -1, -54, -15); g.closePath(); fill('#4b3831'); ink(CLAY, 1, 1.6); for (const d of [0, 6]) { g.beginPath(); g.moveTo(-46 + d * 1.6, -5 + d); g.quadraticCurveTo(0, 6 + d, 48 - d * 1.6, -5 + d); ink(CLAY, 0.5, 0.9); } });
  /** 渔网：顶在 (ax, ay)，网口是一个扁圆 */
  const net = (ax, ay, cx, cy, rx, ry, bulge, a = 1) => {
    const p = (t, u) => { const w = Math.sin(u * Math.PI) * bulge; return [lerp(ax, cx + Math.cos(t) * rx, u) + Math.cos(t) * w, lerp(ay, cy + Math.sin(t) * ry, u) + Math.sin(t) * w * 0.3]; };
    for (let n = 0; n < 18; n++) { const t = (n / 18) * TAU, q = []; for (let u = 0; u <= 1.001; u += 0.125) q.push(p(t, u)); path(q); ink(LAMP, a * 0.75, 0.9); }
    for (let m = 1; m <= 8; m++) { const q = []; for (let n = 0; n <= 36; n++) q.push(p((n / 36) * TAU, m / 8)); path(q); ink(LAMP, a * (m === 8 ? 1 : 0.6), m === 8 ? 1.8 : 0.8); }
    for (let n = 0; n < 18; n++) { const [x, y] = p((n / 18) * TAU, 1); ell(x, y, 2, 2.4); fill(`rgba(${CLAY},${a})`); }
  };
  /** 麻雀，头朝右，脚在 y=0 */
  const sparrow = (x, y, z, dip = 0) => at(x, y, 0, () => { g.scale(z, Math.abs(z)); for (const d of [-1, 4]) seg(d, -6, d + 1, 0, CLAY, 1, 1.4); at(0, -10, dip * 0.6, () => { g.beginPath(); g.moveTo(-26, 0); g.lineTo(-24, -5); g.quadraticCurveTo(-8, -10, 2, -14); g.bezierCurveTo(4, -22, 16, -22, 17, -14); g.lineTo(23, -12); g.lineTo(17, -10); g.bezierCurveTo(16, 2, 4, 8, -8, 4); g.closePath(); fill('#7a5a48'); ink(CLAY, 1, 1.5); g.beginPath(); g.moveTo(5, -9); g.quadraticCurveTo(-4, -10, -19, -1); g.quadraticCurveTo(-2, 5, 5, -9); fill('#573f3b'); ink(CLAY, 0.9, 1); ell(12, -15, 1.3, 1.3); fill('#10131f'); }); });
  /** 青铜剑，剑尖朝上，手握的地方在原点 */
  const blade = (shine) => { haze(0, -44, 60, 0.5 * shine, LAMP, 0.5); g.beginPath(); g.moveTo(-4.6, -5); g.lineTo(-4.2, -44); g.lineTo(-3.4, -70); g.lineTo(0, -84); g.lineTo(3.4, -70); g.lineTo(4.2, -44); g.lineTo(4.6, -5); g.closePath(); fill('#a9b6d8'); ink('245,250,255', 1, 1.4); seg(0, -80, 0, -8, '70,86,128', 0.9, 1.3); for (let n = 0; n < 5; n++) { path([[-3.6, -16 - n * 10], [0, -20 - n * 10], [3.6, -16 - n * 10]]); ink('70,86,128', 0.6, 0.8); } g.beginPath(); g.rect(-6, -6, 12, 4); fill('#8a6b3c'); ink(BRONZE, 1, 1.2); g.beginPath(); g.rect(-2.6, -2, 5.2, 19); fill('#5c4040'); ink(BRONZE, 1, 1.1); for (const y of [4, 10]) seg(-3.6, y, 3.6, y, BRONZE, 1, 1.8); ell(0, 19, 6, 3.4); fill('#8a6b3c'); ink(BRONZE, 1, 1.2); };

  return {
    // 渔网先撒得大大的，沉下去，再收成一小束，里面有鱼
    net({ s, now, half }) {
      sky(); hills(128, L, R, 0.8); calm(128, now, half);
      const open = ramp(s, 0.4, 2.4), shut = ramp(s, 4, 7), sink = ramp(s, 2.6, 3.8) * (1 - shut);
      for (const [x, y, z, d] of [[230, 214, 0.9, 0], [282, 228, 0.8, 2], [312, 208, 0.7, 4], [252, 236, 0.75, 5]]) { const k = shut; fish(lerp(x + Math.sin(now * 0.7 + d) * 9, 170 + d * 4.4, k), lerp(y, 172 + ((d * 7) % 5) * 7, k), z * lerp(1.1, 1.3, k), lerp(0, -1.1 + d * 0.3, k), now + d); }
      const cx = lerp(lerp(122, 268, open), 184, shut), cy = lerp(lerp(136, 178, open) + sink * 14, 208, shut), ax = lerp(lerp(112, 262, open), 172, shut), ay = lerp(lerp(118, 92, open) + sink * 34, 138, shut);
      if (shut > 0.05) { dashed(() => { ell(268, 192, 112, 32); ink(LAMP, 0.7 * shut, 1.4); }); }
      net(ax, ay, cx, cy, lerp(lerp(8, 112, open), 9, shut), lerp(lerp(4, 32, open), 4, shut), lerp(0, 27, shut));
      skiff(84, 158, 1.1, now); rope(84, 132, ax, ay, 9 * (1 - shut), 1, 0, 1); { const q = []; for (let u = 0; u <= 1.001; u += 0.1) q.push([lerp(84, ax, u), lerp(134, ay, u) + Math.sin(u * Math.PI) * 9 * (1 - shut)]); path(q); ink(CLAY, 1, 1.8); } man(84 - 6 * shut, 132, 7.5);
    },
    // 草堆越添越旺，烧到最高，也就烧完了
    blaze({ s, now, half }) {
      sky(0.8); hills(212, L, R, 0.7); ground(212); tufts(232, 290, half); sides(220); const up = ramp(s, 0.2, 3.6), out = ramp(s, 4.4, 7.2), h = lerp(lerp(26, 146, up), 5, out);
      ell(216, 236, 62, 9); fill('rgba(4,8,20,0.55)'); if (out > 0.1) dashed(() => { g.beginPath(); g.moveTo(184, 230); g.bezierCurveTo(156, 168, 204, 144, 216, 84); g.bezierCurveTo(230, 142, 276, 170, 248, 230); ink(HOT, 0.75 * out, 1.6); });
      flame(216, 230, h, lerp(lerp(26, 84, up), 12, out), now);
      const heap = 1 - 0.78 * out; for (let n = 0; n < 40; n++) { const u = (n / 39) * 2 - 1; g.beginPath(); g.moveTo(216 + u * 54, 236); g.quadraticCurveTo(216 + u * 40, 236 - 16 * heap, 216 + u * 30 + ((n * 7) % 13) - 6, 236 - (32 - Math.abs(u) * 20) * heap * (0.7 + ((n * 5) % 7) / 18)); ink(out > 0.5 ? '120,112,122' : STRAW, 0.95, 1.5); }
      if (out > 0.4) { for (let n = 0; n < 9; n++) { ell(180 + n * 9, 234 + (n % 3) * 2, 2.6, 1.8); fill(`rgba(${HOT},${0.5 + 0.4 * Math.sin(now * 2 + n)})`); } for (let n = 0; n < 3; n++) { g.beginPath(); for (let u = 0; u <= 1; u += 0.1) g.lineTo(204 + n * 13 + Math.sin(u * 6 + now * 1.4 + n) * 5 * u, 224 - u * 62); ink(PALE, 0.5 * out, 1.3); } }
      // 旁边的人一把一把往里添草
      const t = up < 1 ? (s * 0.9) % 1 : 1, bx = lerp(88, 206, t), by = 214 - Math.sin(t * Math.PI) * 54; if (s < 3.4) at(bx, by, t * 3, () => { for (let n = -3; n <= 3; n++) seg(-14, n * 1.4, 14, n * 2.4, STRAW, 1, 1.5); seg(0, -5, 0, 5, CLAY, 1, 2); }); man(76, 224, 7.5); for (let n = 0; n < 12; n++) seg(24 + n * 3, 236, 28 + n * 2.4, 218 + (n % 3) * 3, STRAW, 0.95 * (1 - up * 0.9), 1.5);
    },
    // 楼一层层盖高，灯火通明；后来塌了，只剩虚线
    rise({ s, now, half }) {
      const H = 214; sky(0.8); hills(H, L, R, 0.7); ground(H); tufts(H + 14, 290, half); sides(H + 8); const up = lerp(0.6, 3, ramp(s, 0.3, 3.4)), off = ramp(s, 4, 5.2), fall = ramp(s, 4.8, 7);
      ell(200, 240, 100, 9); fill('rgba(4,8,20,0.5)'); path([[104, 240], [118, 216], [282, 216], [296, 240]]); g.closePath(); fill('#3c3258'); ink(CLAY, 1, 1.5); for (let n = 1; n < 4; n++) seg(118 - n * 3.6, 216 + n * 6, 282 + n * 3.6, 216 + n * 6, CLAY, 0.4, 0.8);
      haze(200, 140, 170, 0.45 * ramp(s, 1.4, 3.4) * (1 - off), GOLD);
      if (fall < 1) { g.save(); g.globalAlpha = 1 - ramp(fall, 0.5, 1); at(200, 217, fall * 0.12, () => { g.scale(1, 1 - fall * 0.6); tower(0, 0, 1.14, up, 1 - off); }); g.restore(); }
      if (fall > 0) { const a = ramp(fall, 0.4, 1); dashed(() => { for (let f = 0; f < 3; f++) { const w = (128 - f * 36) * 1.14, b = 217 - f * 52.4; path([[200 - w / 2 - 12, b], [200 - w / 2 - 8, b - 16], [200 - w / 2 + 7, b - 16], [200 - w / 2 + 7, b - 41], [200 - w / 2 - 2, b - 41], [200 - w / 2 + 12, b - 52], [200 + w / 2 - 12, b - 52], [200 + w / 2 + 2, b - 41], [200 + w / 2 - 7, b - 41], [200 + w / 2 - 7, b - 16], [200 + w / 2 + 8, b - 16], [200 + w / 2 + 12, b]]); ink(CLAY, 0.62 * a, 1.4); } });
        g.save(); g.globalAlpha = a; for (const [x, h, t] of [[146, 40, 0.06], [172, 26, -0.1], [236, 34, 0.12], [256, 18, -0.05]]) at(x, 217, t, () => { g.beginPath(); g.rect(-4, -h, 8, h); fill('#5a4654'); ink(CLAY, 1, 1.3); }); for (let n = 0; n < 15; n++) at(138 + n * 9.4, 214 - (n % 3) * 4, (n * 1.9) % 3, () => { g.beginPath(); g.rect(-11, -3, 22, 6); fill('#33305a'); ink(CLAY, 0.9, 1); }); for (let n = 0; n < 9; n++) for (const d of [-0.5, 0, 0.5]) seg(130 + n * 18, 218, 130 + n * 18 + d * 14, 200 - (n % 2) * 5, LEAF, 0.8, 1.2); g.restore(); }
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, q = ramp(s, 0.4 + n * 0.22, 2 + n * 0.22) * (1 - ramp(s, 4.4 + n * 0.1, 6.2 + n * 0.1)), x = 200 + e * lerp(330, 24 + n * 11, q); if (q > 0.01) man(x, 248 + (n % 3) * 5 - Math.abs(Math.sin(now * 3 + n)) * 2, 5); }
    },
    // 先撒米给麻雀吃，再拉倒小棍，竹筐落下来
    trap({ s, now, half }) {
      const H = 196; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 14, 290, half); sides(H + 12);
      const give = ramp(s, 0.3, 2), hop = ramp(s, 2, 4.2), drop = ramp(s, 5, 5.7), X = 246, Y = 238;
      ell(X, Y + 1, 70, 9); fill('rgba(4,8,20,0.5)'); for (let n = 0; n < 26; n++) { const k = cl(give * 1.7 - (n / 26) * 0.7), x = X - 128 + n * 6 + (n % 3) * 2, y = Y + 2 + ((n * 5) % 9) - 3; if (k > 0 && !(n < hop * 12)) { ell(lerp(88, x, k), lerp(206, y, k) - Math.sin(k * Math.PI) * 34, 2.6, 1.9); fill(`rgb(${WARM})`); } }
      const cage = (tilt) => at(X + 62, Y, tilt, () => { const p = (u, v) => { const w = lerp(62, 40, v * v); return [-62 + u * w, -Math.sin((v * Math.PI) / 2) * 62]; }; g.beginPath(); for (let v = 0; v <= 1.01; v += 0.1) g.lineTo(...p(-1, v)); for (let v = 1; v >= -0.01; v -= 0.1) g.lineTo(...p(1, v)); g.closePath(); fill('rgba(74,56,42,0.62)'); ink(STRAW, 1, 2); for (let u = -0.8; u < 0.9; u += 0.2) { g.beginPath(); for (let v = 0; v <= 1.01; v += 0.1) g.lineTo(...p(u, v)); ink(STRAW, 0.75, 1.2); } for (let v = 0.12; v < 1; v += 0.15) { const [a, y] = p(-1, v), [b] = p(1, v); seg(a, y, b, y, STRAW, 0.75, 1.2); } });
      const birds = [[X - 28, 0, 1.15, 0], [X + 24, 2, -1, 1.3]]; for (const [x, dy, z, o] of birds) { const k = ramp(s, 1.8 + o * 0.5, 3.6 + o * 0.5), fx = lerp(-60 + o * 20, x, k), fy = lerp(20, Y + dy, k); if (k < 0.98) K.g.save(), at(fx, fy - 10, 0.3 * (1 - k), () => { g.beginPath(); g.moveTo(-14, 0); g.quadraticCurveTo(0, -8, 14, -2); g.quadraticCurveTo(4, 6, -14, 0); g.closePath(); fill('#7a5a48'); ink(CLAY, 1, 1.4); const w = Math.sin(now * 14) * 14; path([[-4, -2], [-10, -8 - w], [6, -3]]); g.closePath(); fill('#573f3b'); ink(CLAY, 1, 1.2); }), K.g.restore(); else sparrow(x, Y + dy, z, drop > 0.5 ? 0 : Math.max(0, Math.sin(now * 5 + o * 2))); }
      const tilt = 0.52 * (1 - drop); cage(tilt); if (drop < 0.5) seg(X - 47, Y, X - 46, Y - 58, CLAY, 1, 3.4); else at(X - 82, Y + 6, 0.1, () => seg(-22, 0, 22, 0, CLAY, 1, 3.4));
      const pull = ramp(s, 4.6, 5.2); rope(70, 214, drop < 0.5 ? X - 47 : X - 104, drop < 0.5 ? Y - 20 : Y + 5, 12 * (1 - pull), 1, 0.95, 1.6); man(70 - 8 * pull, 212, 7.5, 1, HOT); bush(42, 238, 1.05);
    },
    // 一个月亮走过天空：圆到最满，就开始缺
    moon({ s, now, half }) {
      const H = 214; sky(); hills(H, L, R, 0.9); ground(H); tufts(H + 14, 290, half); sides(H + 8); house(312, 240, 0.9);
      const u = ramp(s, 0.2, 7), way = (v) => { const t = Math.PI * (1 - v); return [200 + Math.cos(t) * 128, 150 - Math.sin(t) * 92]; }, [x, y] = way(lerp(0.06, 0.82, u)), full = 1 - Math.abs(lerp(0.1, 1.5, u) - 1), r = 25;
      dashed(() => { const q = []; for (let v = 0; v <= 1.01; v += 0.03) q.push(way(v)); path(q); ink(GOLD, 0.45, 1.2); }, [3, 7]);
      // 走过的地方，留下一个个虚的圆缺
      for (const [v, f, e] of [[0.06, 0.16, 1], [0.26, 0.6, 1], [0.47, 1, 1]]) if (lerp(0.06, 0.82, u) > v + 0.13) { const [mx, my] = way(v); ring(mx, my, 13, LAMP, 0.8, 1); ell(mx, my, 13, 13); fill('rgba(12,20,42,0.8)'); g.beginPath(); g.arc(mx, my, 13, -Math.PI / 2, Math.PI / 2); g.ellipse(mx, my, 13 * Math.abs(2 * f - 1), 13, 0, Math.PI / 2, -Math.PI / 2, f < 0.5); g.closePath(); fill('rgba(222,206,160,0.85)'); }
      haze(x, y, 70, 0.5 * full + 0.15); ell(x, y, r, r); fill('#131e3c'); ink(LAMP, 0.8, 1); const wax = lerp(0.1, 1.5, u) < 1; g.beginPath(); if (wax) g.arc(x, y, r, -Math.PI / 2, Math.PI / 2); else g.arc(x, y, r, Math.PI / 2, -Math.PI / 2); const f = full, w = r * Math.abs(2 * f - 1); if (wax) g.ellipse(x, y, w, r, 0, Math.PI / 2, -Math.PI / 2, f < 0.5); else g.ellipse(x, y, w, r, 0, -Math.PI / 2, Math.PI / 2, f < 0.5); g.closePath(); fill('#ecdcae');
      sage(176, 238, 8.5, now); gaze(176, 238, Math.atan2(y - 238, x - 176), 70, 0.55, GOLD, 0.16);
    },
    // 水一滴一滴，把大石头滴穿
    drip({ s, now, half }) {
      const H = 224, k = ramp(s, 0.4, 5.6), through = ramp(s, 5.6, 7.4), X = 214, T = 138, B = 236; sky(); hills(H, L, R, 0.8); ground(H); tufts(H + 14, 290, half); sides(H + 6);
      cliff([[L, 500], [L, 40], [-120, 26], [40, 34], [118, 44], [176, 52], [214, 62], [206, 76], [150, 84], [104, 104], [92, 160], [74, 208], [64, 240], [56, 500]], '#1c2a4f');
      const rock = [[136, B], [142, 168], [160, T + 6], [186, T], [X + 32, T], [276, T + 8], [292, 176], [300, B]]; cliff(rock, '#3a4672');
      const d = lerp(5, B - T, k), w = lerp(5, 13, k); g.beginPath(); g.moveTo(X - w - 5, T - 1); g.bezierCurveTo(X - w, T + d * 0.3, X - w * 0.7, T + d * 0.7, X - (k > 0.98 ? 6 : 2), T + d); g.lineTo(X + (k > 0.98 ? 6 : 2), T + d); g.bezierCurveTo(X + w * 0.7, T + d * 0.7, X + w, T + d * 0.3, X + w + 5, T - 1); g.closePath(); fill('#0b1330'); ink(LAMP, 1, 1.5);
      const wet = Math.max(0, d * 0.4 * (1 - through)); if (wet > 2) { ell(X, T + d - wet, 4 + w * 0.3, 2.4); fill('#5b8fd0'); g.beginPath(); g.rect(X - 3, T + d - wet, 6, wet); fill('#3f6cab'); }
      if (through > 0) { ell(X, B + 5, 66 * through, 8 * through); fill('#3f6cab'); ink(LAMP, 0.9, 1.3); stream([[X, T + 6], [X, T + 50], [X, B + 3]], 3.4, now, through); }
      for (let n = 0; n < 3; n++) { const t = (now * 0.75 + n / 3) % 1, y = lerp(64, T + d * (1 - 0.4 * (1 - through)), t * t); at(X, y, 0, () => { g.beginPath(); g.moveTo(0, -9); g.bezierCurveTo(3, -3, 5.4, 0, 5.4, 3.4); g.arc(0, 3.4, 5.4, 0, Math.PI); g.bezierCurveTo(-5.4, 0, -3, -3, 0, -9); g.closePath(); fill('#8fbcf2'); ink('240,247,255', 1, 1.2); }); }
      sage(344, 236, 7.5, now, 0.9); gaze(344, 236, Math.PI + 0.55, 60, 0.7, GOLD, 0.2);
    },
    // 鱼游上浅滩，喘不过气；回到深水里，才自在
    deep({ s, now, half }) {
      const W = 112; sky(); hills(W, L, R, 0.9); const bed = [[L, 134], [-120, 150], [-10, 190], [60, 246], [170, 258], [230, 224], [272, 150], [300, 118], [340, 106], [430, 98], [R, 96]];
      { const q = g.createLinearGradient(0, W, 0, 262); q.addColorStop(0, '#3f74b4'); q.addColorStop(0.5, '#234a86'); q.addColorStop(1, '#122a58'); g.fillStyle = q; g.fillRect(L, W, R - L, 400); } seg(L, W, R, W, LAMP, 0.95, 1.6); for (let n = 0; n < 9; n++) for (let m = 0; m < 9; m++) { const x = L + ((m * 90 + n * 37 + now * 6) % 760), y = W + 12 + n * 14; if (x < 262 - n * 6) seg(x, y, x + 22, y, LAMP, 0.22, 0.9); }
      path([...bed, [R, 700], [L, 700]]); g.closePath(); fill('#2c2738'); path(bed); ink(CLAY, 1, 1.8); for (let n = 0; n < 60; n++) { const x = L + n * 21; ell(x, 268 + ((n * 7) % 5) * 5, 3, 1.8); ink(CLAY, 0.4, 0.8); }
      for (const [x, y, h] of [[36, 230, 50], [54, 244, 60], [196, 246, 54], [214, 236, 42], [-60, 172, 34]]) for (const d of [-6, 0, 6]) { g.beginPath(); g.moveTo(x + d * 0.5, y); g.quadraticCurveTo(x + d + Math.sin(now + x + d) * 6, y - h * 0.5, x + d + Math.sin(now * 0.8 + x) * 8, y - h); ink(LEAF, 0.8, 1.8); }
      const go = ramp(s, 0.2, 2.2), back = ramp(s, 4.4, 6.6), out = go * (1 - back), x = lerp(lerp(126, 330, go), 122, back) + (back > 0.99 ? Math.sin(now * 0.7) * 6 : 0), y = lerp(lerp(206, 98, go), 200, back) - Math.sin(go * Math.PI) * 14, flap = go > 0.98 && back < 0.02 ? Math.abs(Math.sin(now * 8)) : 0;
      haze(126, 200, 90, 0.5 * (1 - out)); fish(x, y - flap * 9, back > 0.02 && back < 0.98 ? -1.9 : 1.9, flap * 0.5 - (go < 1 ? 0.5 * Math.sin(go * Math.PI) : 0) - Math.sin(back * Math.PI) * 0.4, now * (1 + flap));
      if (flap) for (let n = 0; n < 5; n++) { const t = (now * 1.6 + n / 5) % 1; ell(x + (n - 2) * 11 * (0.4 + t), y - 12 - Math.sin(t * Math.PI) * 18, 1.8, 1.8); fill(`rgba(${LAMP},${1 - t})`); } for (const [a, b, z, o] of [[66, 176, 0.9, 0], [180, 218, 0.8, 2], [96, 236, 0.75, 4]]) fish(a + Math.sin(now * 0.6 + o) * 8, b, z, 0, now + o); if (back > 0.9) for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; ring(152 + Math.sin(t * 9) * 3, 194 - t * 76, 2 + t * 2, LAMP, 0.9 * (1 - t), 1); }
    },
    // 剑亮出来，大家的心都乱了；收进箱子，就安静了
    sword({ s, now, half }) {
      const H = 196; sky(0.8); hills(H, L, R, 0.7); ground(H); tufts(H + 22, 290, half); const up = ramp(s, 0.4, 2), hide = ramp(s, 4.2, 6), shut = ramp(s, 6, 7), wild = ramp(s, 1.6, 3) * (1 - ramp(s, 5.6, 7.2)), X = 200, Y = 150;
      rammed(X, 214, 190, 164, 156); rammed(X, 190, 166, 136, 128); for (const e of [-1, 1]) for (const [d, h] of [[150, 1.15]]) house(X + e * d * 1.15, 206, h);
      king(X - 32, Y, 9, 1, 1, now);
      const box = () => { g.beginPath(); g.rect(X + 2, 148, 68, 18); fill('#4a2630'); ink(CLAY, 1, 1.5); g.beginPath(); for (let x = 0; x <= 60; x += 2) g.lineTo(X + 6 + x, 157 + (Math.floor(x / 5) % 2 ? 3 : -3)); ink(RED, 0.9, 1.1); }; const sx = lerp(X - 10, X + 13, hide), sy = lerp(lerp(150, 122, up), 150, hide), rot = lerp(0.12, Math.PI / 2, ease(cl(hide * 1.4))); if (shut < 0.98) at(sx, sy, rot, () => { const z = lerp(1, 0.56, hide); g.scale(z, z); blade(up * (1 - hide)); });
      box(); at(X + 36 + 30 * (1 - shut), 148 + 12 * (1 - shut), 1.1 * (1 - shut), () => { g.beginPath(); g.rect(-36, -7, 72, 7); fill('#5c2f38'); ink(CLAY, 1, 1.5); }); if (shut > 0.95) for (const x of [X + 20, X + 52]) seg(x, 141, x, 166, STRAW, 1, 2.2);
      const F = [[52, 236], [82, 250], [116, 240], [150, 254], [250, 254], [284, 240], [318, 250], [350, 236], [-30, 244], [-90, 236], [-160, 248], [-240, 240], [430, 244], [500, 238], [570, 248], [650, 240]]; F.forEach(([x, y], n) => { const near = wild * 10, dx = x < X ? 1 : -1, jx = Math.sin(now * 9 + n * 2) * 2.4 * wild, px = x + dx * near + jx, py = y; gaze(px, py, Math.atan2(96 - py, X - px), 70, 0.7 * wild, HOT, 0.16); if (wild > 0.4) man(px, py, 6.4, 1, HOT); else man(px, py, 6.2); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
