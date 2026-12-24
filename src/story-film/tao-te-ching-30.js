// 《道德经》第 30 章的画面：军队走到半路又回来，把长矛插回架子；射出去的箭又射回自己的城墙；军营搬走以后长满荆棘；荒掉的田和空罐子；把来犯的人赶过河就停下，不去打对岸的城；从高车上下来走路，把大鼓盖起来，不坐高台；话说尽了才拿起长矛；兵器收进库房，人回去种田；长到顶就开始落叶的树；一下子烧完的干草和还亮着的小灯。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；王 = 紫光，在高台的伞盖下（第 17、23、25、26 章）；话 = 金色的珠子（第 17 章）；骄傲、夸功的声音 = 橙色（第 9、22、24 章）；虚线 = 没有去做的、已经没有的（第 14、15 章）；往哪里看 = 从光点照出去的一小片光（第 17 章）。
// 这一章自己的说法：拿着兵器去打人的 = 红光点，放下兵器就变回蓝白。兵器只画当时有的矛、戈、弓箭。
// 第 31 到 35 章共用的布景在 taoProps(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoFolk } from './tao-te-ching-1.js';

export const LAND = '#111a33', LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', RED = '226,104,88', STRAW = '222,190,120', KING = '190,150,240', BLUE = '120,164,226', GREY = '150,160,190', BRONZE = '196,206,170';

const TUFTS = (() => { const q = seeded(3001); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 3 + q() * 4]); })();
// 一棵树：高约 100，原点在地面。枝 [x0,y0,x1,y1,粗]，叶 [x,y,角度,深浅,先后]
const TREE = (() => { const q = seeded(3011), limbs = [], leaves = []; const grow = (x, y, t, len, w, d) => { const x1 = x + Math.sin(t) * len, y1 = y - Math.cos(t) * len; limbs.push([x, y, x1, y1, w]); if (d < 3) for (let n = 0; n < 5 - d; n++) { const k = 0.35 + 0.65 * ((n + q()) / (5 - d)); if (d) leaves.push([lerp(x, x1, k) + (q() - 0.5) * 13, lerp(y, y1, k) + (q() - 0.5) * 11, q() * 3, q(), q()]); } if (d === 0) { for (const e of [-0.5, 0.4]) leaves.push([x1 + e * 7, y1 - 1 + e * 4, t + e, q(), q()]); return; } for (const e of [-1, 1]) grow(x1, y1, t + e * (0.34 + q() * 0.3), len * (0.72 + q() * 0.1), w * 0.62, d - 1); }; grow(0, 0, 0.02, 31, 6.5, 4); return { limbs, leaves }; })();

/** 第 30 到 35 章共用的布景 */
export const taoProps = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K;
  const { cottage, shrub, dais, thatch, rammed, pavilion } = taoFolk(K);
  const haze = (x, y, r, a, c = GOLD, wide = 1) => { if (a <= 0.01 || r <= 0.5) return; g.save(); g.translate(x, y); g.scale(wide, 1); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, `rgba(${c === GOLD ? WARM : c},${cl(0.8 * a)})`); q.addColorStop(0.35, `rgba(${c},${cl(0.34 * a)})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const ground = (y, a = 0.8, c = LAND) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, PALE, a, 1.2); };
  const tufts = (y0, y1, half, a = 0.35) => { for (const [x, v, h] of TUFTS) { if (Math.abs(x - 200) > half + 10) continue; const y = lerp(y0, y1, v); for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * h, y - h * (1 - Math.abs(d) * 0.5), PALE, a, 0.7); } };
  const dashed = (f, d = [4, 5], off = 0) => { g.save(); g.setLineDash(d); g.lineDashOffset = off; f(); g.restore(); };
  const fade = (a, f) => { if (a <= 0.01) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const man = (x, y, r = 5.2, a = 1, c = LAMP) => light(x, y, r, c, a);
  const sage = (x, y, r = 7, now = 0, a = 1) => { haze(x, y, r * 5, 0.55 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 1.8)), GOLD, 1); };
  const shape = (pts, f, c, a = 1, w = 1.4) => { path(pts); g.closePath(); fill(f); ink(c, a, w); };
  const box = (x, y, w, h, f, c, a = 1, lw = 1.3) => { g.beginPath(); g.rect(x, y, w, h); fill(f); ink(c, a, lw); };
  const shade = (x, y, w, h = 7) => { ell(x, y, w, h); fill('rgba(4,8,20,0.5)'); };
  const mix = (a, b, k) => { const p = a.split(','), q = b.split(','); return p.map((v, n) => Math.round(lerp(+v, +q[n], cl(k)))).join(','); };
  const house = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z); cottage(lit); });
  const bush = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shrub(x / 7); });
  const sides = (y, z = 1.2, lit = 1) => { for (const [x, n] of [[-330, 0], [-210, 1], [-90, 0], [492, 0], [610, 1], [735, 0]]) (n ? house : bush)(x, y, z, lit); };
  /** 树。z 大小，leaf 叶子颜色，fall 叶子掉了几成（掉到地上） */
  const tree = (x, y, z, now, { leaf = LEAF, fall = 0, sway = 1.6, wood = BARK } = {}) => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 0.9 + x) * sway; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(x0 + (w * -y0) / 90, y0, x1 + (w * -y1) / 90, y1, wood, 1, d); for (const [lx, ly, t, o, n] of TREE.leaves) { const f = ease(cl((fall * 1.35 - n) / 0.35)); ell(lerp(lx + (w * -ly) / 90, lx * 0.95 + (n - 0.5) * 26 + Math.sin(f * 7 + o * 9) * 9, f), lerp(ly, 2 + o * 9, f), 6.4, 3.8, t + Math.sin(now + o * 20) * 0.1 * (1 - f) + f * 2); fill(`rgba(${leaf},${0.5 + 0.45 * o})`); } });
  /** 往哪里看：从光点照出去的一小片光 */
  const gaze = (x, y, rot, len, a, c = LAMP, wide = 0.24) => { if (a <= 0.01) return; at(x, y, rot, () => { const q = g.createLinearGradient(0, 0, len, 0); q.addColorStop(0, `rgba(${c},${0.55 * a})`); q.addColorStop(1, `rgba(${c},0)`); path([[4, 0], [len, -len * wide], [len, len * wide]]); g.closePath(); g.fillStyle = q; g.fill(); }); };
  /** 火苗：底在 (x, y)，高 h，宽 w */
  const flame = (x, y, h, w, now, a = 1) => { if (h < 1) return; haze(x, y - h * 0.4, h * 1.05 + 8, 0.6 * a, HOT); for (const [k, c, o] of [[1, '#d9743c', 0], [0.68, '#f2ab55', 1.3], [0.36, '#ffe6a6', 2.4]]) { const t = Math.sin(now * 5 + o + x) * w * 0.14, hh = h * k * (1 + 0.05 * Math.sin(now * 8 + o)); g.beginPath(); g.moveTo(x - w * k * 0.42, y); g.bezierCurveTo(x - w * k * 0.85, y - hh * 0.42, x - w * k * 0.12 + t * 0.4, y - hh * 0.55, x + t, y - hh); g.bezierCurveTo(x + w * k * 0.22 + t * 0.4, y - hh * 0.6, x + w * k * 0.85, y - hh * 0.4, x + w * k * 0.42, y); g.closePath(); fill(c); } };
  const campfire = (x, y, h, now, a = 1) => { for (const r of [-0.35, 0.35]) at(x, y, r, () => { g.beginPath(); g.roundRect(-13, -2.5, 26, 5, 2); fill('#4b3831'); ink(CLAY, 0.9, 0.9); }); flame(x, y - 1, h, h * 0.62, now, a); };
  /** 矛（kind 0）或戈（kind 1）：脚在 (x, y)，朝上；rot 歪多少 */
  const spear = (x, y, h = 44, rot = 0, kind = 0, a = 1) => at(x, y, rot, () => fade(a, () => { seg(0, 0, 0, -h, '150,116,96', 1, 1.9); if (kind) { shape([[-1, -h + 3], [-15, -h + 7], [-18, -h + 11], [-1, -h + 9]], '#8fa0a8', BRONZE, 1, 1); shape([[1, -h + 4], [7, -h + 4], [7, -h + 8], [1, -h + 8]], '#8fa0a8', BRONZE, 1, 0.9); seg(0, -h, 0, -h - 3, BRONZE, 1, 1.6); } else { shape([[0, -h - 13], [3.4, -h - 5], [1.3, -h + 2], [-1.3, -h + 2], [-3.4, -h - 5]], '#aebbc0', BRONZE, 1, 1); for (const d of [-1.6, 0, 1.6]) seg(d * 0.6, -h + 3, d * 1.7, -h + 9, RED, 0.9, 1); } }));
  /** 拿着兵器的人：红 = 去打人的 */
  const soldier = (x, y, c = RED, { r = 5, h = 40, kind = 0, rot = 0.06, a = 1, arm = 1 } = {}) => { if (arm > 0.01) spear(x + 7, y + 9, h, rot, kind, a * arm); man(x, y, r, a, c); };
  /** 旗：竖着挂的长幡，上面一根横杆，下面分成两条尾 */
  const banner = (x, y, h, now, c = '#8e3f4c', line = RED) => { seg(x, y, x, y - h, CLAY, 1, 2.2); const w = h * 0.24, len = h * 0.62, top = y - h + 4, sw = (u) => Math.sin(now * 1.8 + u * 4 + x) * 3 * u + u * u * h * 0.06; seg(x - 2, top, x + w + 4, top, CLAY, 1, 1.8); g.beginPath(); g.moveTo(x + 2, top); for (let u = 0; u <= 1.01; u += 0.1) g.lineTo(x + 2 + sw(u), top + u * len); g.lineTo(x + 2 + w * 0.5 + sw(0.8), top + len * 0.8); for (let u = 1; u >= -0.01; u -= 0.1) g.lineTo(x + 2 + w + sw(u), top + u * len); g.closePath(); fill(c); ink(line, 1, 1.2); for (const u of [0.22, 0.46]) seg(x + 3 + sw(u), top + u * len, x + 1 + w + sw(u), top + u * len, line, 0.8, 1); };
  /** 布帐篷：底中在 (x, y) */
  const tent = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); shade(0, 2, 46, 6); shape([[-38, 0], [-34, -24], [34, -24], [38, 0]], '#33304e', CLAY, 1, 1.4); shape([[-42, -23], [-8, -48], [8, -48], [42, -23]], '#473a58', CLAY, 1, 1.4); for (let n = -3; n <= 3; n++) { seg(n * 2, -47, n * 12, -24, CLAY, 0.4, 0.8); seg(n * 10, -22, n * 11, -1, CLAY, 0.28, 0.8); } shape([[-8, 0], [-3, -23], [3, -23], [8, 0]], '#140f1e', CLAY, 0.9, 1); seg(-41, -23, -54, 1, CLAY, 0.7, 0.9); seg(41, -23, 54, 1, CLAY, 0.7, 0.9); });
  /** 夯土的城：底中在 (x, y)，宽约 130。lit 城里的灯 */
  const town = (x, y, z, lit = 1, now = 0) => at(x, y, 0, () => { g.scale(z, z); for (const [hx, hz] of [[-44, 0.8], [40, 0.86], [-22, 0.7], [20, 0.7]]) at(hx, -26, 0, () => { house(0, 0, hz, lit); }); haze(0, -44, 60, 0.35 * lit, GOLD, 1.3); shape([[-70, 0], [-64, -36], [64, -36], [70, 0]], '#3a3345', CLAY, 1, 1.6); for (let n = 1; n < 6; n++) seg(-70 + n, -n * 6, 70 - n, -n * 6, CLAY, 0.28, 0.8); box(-19, -46, 38, 46, '#443a4c', CLAY); box(-8, -24, 16, 24, '#120f1c', CLAY, 0.9, 1.1); seg(-11, -25, 11, -25, CLAY, 1, 2.4); box(-15, -62, 30, 16, `rgba(${Math.round(lerp(38, 214, lit * 0.8))},${Math.round(lerp(40, 172, lit * 0.8))},${Math.round(lerp(70, 104, lit * 0.8))},1)`, CLAY, 1, 1.1); for (const d of [-7, 0, 7]) seg(d, -62, d, -46, '58,46,62', 1, 1.2); thatch(-25, 25, -14, 14, -61, -74); });
  /** 高台和伞盖：底中在 (x, y)，台顶在 y-54。返回台顶的高 */
  const terrace = (x, y, z = 1, now = 0, canopy = 1) => at(x, y, 0, () => { g.scale(z, z); dais(now, canopy); });
  const king = (x, y, r = 7, a = 1) => { haze(x, y, r * 4.4, 0.4 * a, KING); light(x, y, r, KING, a); };
  /** 一杆箭，箭头在 (x, y)，朝 rot 飞 */
  const arrow = (x, y, rot, len = 24, a = 1, c = RED) => at(x, y, rot, () => { seg(-len, 0, -3, 0, c, a, 1.6); shape([[0, 0], [-7, -3], [-5, 0], [-7, 3]], '#c8d2cc', BRONZE, a, 0.8); for (const d of [0, 3.4]) { seg(-len + d, 0, -len - 3 + d, -3, c, a, 1.1); seg(-len + d, 0, -len - 3 + d, 3, c, a, 1.1); } });
  /** 河：两条边线函数之间的水 */
  const stream = (lf, rf, y0, y1, now, k = 1) => { const a = [], b = [], end = lerp(y0, y1, k); for (let u = 0; u <= 1.001; u += 0.05) { const y = lerp(y0, end, u); a.push([lf(y), y]); b.unshift([rf(y), y]); } path([...a, ...b]); g.closePath(); fill('#28518c'); for (const e of [a, b]) { path(e); ink(LAMP, 0.95, 1.5); } for (let n = 0; n < 18; n++) { const v = (n / 18 + now * 0.05) % 1, y = lerp(y0, end, v), xa = lf(y), xb = rf(y), w = (xb - xa) * 0.16, x = lerp(xa + w, xb - w, (n * 0.618) % 1); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 3, x + w, y); ink(LAMP, 0.45 * Math.sin(Math.PI * v), 1); } };
  const foot = (x, y, z, rot, a = 1) => at(x, y, rot, () => { for (const [dx, rx, ry] of [[2, 4 * z, 2.1 * z], [-4.6 * z, 2.1 * z, 1.7 * z]]) { ell(dx, 0, rx, ry); fill(`rgba(8,11,26,${a})`); ink(CLAY, 0.85 * a, 0.9); } });
  const bead = (x, y, r = 4, a = 1) => { haze(x, y, r * 4, 0.5 * a); ell(x, y, r, r); fill(`rgba(${WARM},${a})`); ink(GOLD, a, 1); };
  /** 大口的陶罐，底在 (x, y)；fillTo 里面装到几成，像切开来看 */
  const pot = (x, y, h, full = 0, c = GOLD, stuff = '#caa765') => at(x, y, 0, () => { const body = () => { g.beginPath(); g.moveTo(-h * 0.26, -h); g.lineTo(h * 0.26, -h); g.lineTo(h * 0.22, -h * 0.86); g.bezierCurveTo(h * 0.56, -h * 0.7, h * 0.46, -h * 0.16, h * 0.2, 0); g.lineTo(-h * 0.2, 0); g.bezierCurveTo(-h * 0.46, -h * 0.16, -h * 0.56, -h * 0.7, -h * 0.22, -h * 0.86); g.closePath(); }; body(); fill('#141d38'); if (full > 0.01) { g.save(); body(); g.clip(); g.fillStyle = stuff; g.fillRect(-h, -h * 0.84 * full, h * 2, h); seg(-h, -h * 0.84 * full, h, -h * 0.84 * full, WARM, 1, 1.4); g.restore(); } body(); ink(c, 1, 1.5); ell(0, -h, h * 0.26, h * 0.06); ink(c, 1, 1.2); });
  const field = (y, half) => { sky(); hills(y, L, R, 0.8); ground(y); tufts(y + 12, 290, half); };
  return { ...K, haze, ground, tufts, dashed, fade, man, sage, shape, box, shade, mix, house, bush, sides, tree, gaze, flame, campfire, spear, soldier, banner, tent, town, terrace, king, arrow, stream, foot, bead, pot, field };
};

export const BEATS = [
  { at: '用道（万物的根本）辅佐君主', set: 'court', dur: 8, p: {} },
  { at: '容易回报到自己身上', set: 'volley', dur: 8, p: {} },
  { at: '军队驻扎过的地方', set: 'camp', dur: 8, p: {} },
  { at: '大战之后', set: 'famine', dur: 8, p: {} },
  { at: '只求达到目的就停', set: 'border', dur: 7, p: {} },
  { at: '不敢拿（兵力）来逞强', set: 'border', dur: 8, p: { next: 1 } },
  { at: '不要自大', set: 'chariot', dur: 7, p: {} },
  { at: '不要夸功', set: 'drum', dur: 7, p: {} },
  { at: '不要骄傲', set: 'seat', dur: 7, p: {} },
  { at: '是出于不得已', set: 'forced', dur: 8, p: {} },
  { at: '达到目的了不要逞强', set: 'store', dur: 8, p: {} },
  { at: '东西强壮到了顶', set: 'prime', dur: 8, p: {} },
  { at: '不合乎道的，很快就完了', set: 'straw', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const TROOP = (() => { const q = seeded(3021); return Array.from({ length: 9 }, (_, n) => [(n % 3) * 26 + q() * 8, Math.floor(n / 3) * 13 + q() * 4, q()]); })();
const SHOTS = (() => { const q = seeded(3031); return Array.from({ length: 24 }, (_, n) => [n < 9 ? 0 : 1, n < 9 ? n / 9 : (n - 9) / 15, (q() - 0.5) * 92, 8 + q() * 24, 78 + q() * 40]); })();
// 荆棘：一根根弯着的长刺条 [根 x, y, 往哪边, 多长, 多高, 先后]
const THORNS = (() => { const q = seeded(3041); return Array.from({ length: 74 }, (_, n) => [n < 34 ? 14 + (n / 34) * 372 + q() * 12 : L + q() * (R - L), 200 + q() * 62, q() < 0.5 ? -1 : 1, 34 + q() * 46, 26 + q() * 44, q()]).sort((a, b) => a[1] - b[1]); })();
const STALKS = (() => { const q = seeded(3051), out = []; for (let r = 0; r < 4; r++) for (let x = L; x < R; x += 13 + r * 3) out.push([x + q() * 6, 172 + r * 21 + q() * 5, 20 + r * 5 + q() * 20, q(), q() < 0.5 ? -1 : 1]); return out; })();
const CRACKS = (() => { const q = seeded(3053); return Array.from({ length: 60 }, () => { let x = L + q() * (R - L), y = 176 + q() * 110; const pts = [[x, y]]; for (let n = 0; n < 5; n++) pts.push([(x += 6 + q() * 12), (y += (q() - 0.5) * 16)]); return pts; }); })();

const sets = (K0) => {
  const K = taoProps(K0);
  const { g, at, ell, fill, hills, horse, ink, light, path, seg, sky, spokes, haze, ground, tufts, dashed, fade, man, sage, shape, box, shade, mix, house, sides, tree, gaze, flame, campfire, spear, soldier, banner, tent, town, terrace, king, arrow, stream, bead, pot, field } = K;
  const { thatch } = taoFolk(K);
  const rack = (x, y, n, w = 74, k = 1) => { for (const d of [-w / 2, w / 2]) seg(x + d, y, x + d, y - 27, CLAY, 1, 3); seg(x - w / 2 - 5, y - 25, x + w / 2 + 5, y - 25, CLAY, 1, 3); for (let i = 0; i < n; i++) { const q = cl(k * n - i); if (q > 0) spear(x - w / 2 + 8 + (i * (w - 16)) / (n - 1), y + 1 - (1 - q) * 20, 50, 0.05, i % 3 === 1 ? 1 : 0, q); } };
  const bramble = (x, y, e, len, h, k, now) => {
    if (k <= 0.02) return; const f = (u) => [x + e * len * u + Math.sin(now * 0.8 + x) * 1.2 * u, y - h * Math.sin(u * 2.35) * 1.05], pts = []; for (let u = 0; u <= k + 0.001; u += 0.06) pts.push(f(u)); if (pts.length < 2) return; path(pts); ink('168,130,120', 1, 2.3);
    for (let n = 1; n < pts.length; n++) { const [a, b] = pts[n - 1], [c, d] = pts[n], t = Math.atan2(d - b, c - a) + (n % 2 ? -1.2 : 1.2); seg(c, d, c + Math.cos(t) * 6.4, d + Math.sin(t) * 6.4, '236,204,180', 1, 1.3); if (n % 4 === 2) { ell(c - Math.cos(t) * 5, d - Math.sin(t) * 5, 4.2, 2.3, t); fill(`rgba(104,150,132,0.95)`); } }
  };
  const drumOn = (x, y, r) => { seg(x, y, x, y - 118, CLAY, 1, 4); shape([[x - 26, y + 2], [x - 5, y - 10], [x + 5, y - 10], [x + 26, y + 2]], '#4b3831', CLAY); g.beginPath(); g.moveTo(x - 24, y - 72 - r); g.quadraticCurveTo(x, y - 82 - r, x + 24, y - 72 - r); g.lineTo(x + 24, y - 72 + r); g.quadraticCurveTo(x, y - 62 + r, x - 24, y - 72 + r); g.closePath(); fill('#8e3f4c'); ink(RED, 1, 1.6); for (const e of [-1, 1]) { ell(x + e * 24, y - 72, 7, r); fill('#d9c39a'); ink(WARM, 1, 1.4); for (let n = 0; n < 7; n++) { ell(x + e * 15, y - 72 - r + 4 + n * (r / 3.4), 1.3, 1.3); fill(`rgb(${WARM})`); } } };

  return {
    // 军队已经走出去了，懂道的人走下来，军队回头，矛插回架子上，远处的城好好的
    court({ s, now, half }) {
      field(186, half); sides(196, 1.1); town(332, 196, 0.78, 1, now); terrace(78, 214, 1, now); king(78, 150, 7);
      const go = ramp(s, 0, 2), back = ramp(s, 3, 5.6), put = ramp(s, 5, 7); if (put > 0) rack(216, 236, 9, 84, put); g.beginPath(); g.moveTo(128, 236); g.quadraticCurveTo(230, 226, 318, 200); ink(CLAY, 0.4, 1.2); g.beginPath(); g.moveTo(140, 252); g.quadraticCurveTo(250, 240, 338, 200); ink(CLAY, 0.4, 1.2);
      TROOP.forEach(([dx, dy, o], n) => { const x = lerp(lerp(110, 196, go), 36, back) + dx * lerp(1, 1.9, back), y = lerp(lerp(226, 208, go), 246, back) + dy * lerp(0.9, 1.1, back) - Math.abs(Math.sin(now * 4 + o * 9)) * 1.6 * (1 - put); if (n === 4 && put < 0.5) banner(x - 6, y + 8, 48, now); soldier(x, y, mix(RED, LAMP, put), { h: 38, kind: n % 3 === 1 ? 1 : 0, rot: lerp(0.08, -0.05, back), arm: 1 - cl(put * 9 - n) }); });
      const d = ramp(s, 1.6, 3.2), gx = lerp(116, 288, d), gy = lerp(152, 222, d) - Math.sin(d * Math.PI) * 8; gaze(gx, gy, Math.PI, 60, d, GOLD); sage(gx, gy, 7.5, now);
    },
    // 左城把箭射向右城；一阵工夫，更多的箭射回左城
    volley({ s, now, half }) {
      field(214, half); sides(224, 1.2, 0.6); const burn = ramp(s, 5.6, 7.4); town(78, 224, 0.92, 1 - burn * 0.7, now); town(322, 224, 0.92, 1, now);
      for (const [side, o, tx, ty, arc] of SHOTS) { const u = cl((s - (side ? 3.3 + o * 1.8 : 0.3 + o * 1.1)) / 1.5); if (u <= 0) continue; const X0 = side ? 306 + tx * 0.3 : 94 + tx * 0.3, X1 = side ? 78 + tx : 322 + tx, Y0 = 176, Y1 = 224 - ty, f = (v) => [lerp(X0, X1, v), lerp(Y0, Y1, v) - arc * 4 * v * (1 - v)], [x, y] = f(u), [a, b] = f(Math.max(0, u - 0.03)), [c, e] = f(Math.min(1, u + 0.03)); arrow(x, y, Math.atan2(e - b, c - a), 23, 1); }
      for (const [x, y, h] of [[44, 178, 30], [84, 160, 40], [112, 180, 28]]) flame(x, y, h * burn, h * 0.6, now, 0.9);
    },
    // 营火、帐篷、旗子；人走了，荆棘长满
    camp({ s, now, half }) {
      field(176, half); const off = ramp(s, 1.9, 3.7), up = ramp(s, 2.9, 7.4);
      for (const [x, y] of [[92, 236], [208, 250], [306, 232]]) { ell(x, y, 20, 5); fill('#0a0e1c'); ink(GREY, 0.5, 0.9); for (let n = 0; n < 5; n++) { ell(x - 10 + n * 5, y - (n % 2) * 3, 3, 2); fill('#3a3d50'); } }
      for (const e of [0, 12]) { g.beginPath(); g.moveTo(L, 262 + e); g.quadraticCurveTo(200, 250 + e, R, 214 + e); ink('90,74,84', 1, 2.6); }
      fade(1 - off, () => { for (const [x, y, z] of [[70, 206, 0.95], [186, 198, 0.8], [318, 206, 1], [-90, 210, 1], [-230, 206, 0.9], [480, 210, 1], [630, 206, 0.9]]) tent(x, y, z); banner(130, 212, 66, now); banner(256, 210, 60, now); for (const [x, y] of [[92, 236], [208, 250], [306, 232]]) campfire(x, y, 22, now); });
      [[62, 240], [118, 246], [174, 250], [240, 246], [276, 240], [336, 244], [150, 226]].forEach(([x, y], n) => soldier(x + off * 300, y - 4 - off * 10, RED, { a: 1 - ramp(s, 2.9, 3.9), h: 34, kind: n % 2 }));
      THORNS.forEach(([x, y, e, len, h, o]) => { if (Math.abs(x - 200) < half + 60) bramble(x, y, e, len, h, cl((up * 1.6 - o * 0.6)), now); });
    },
    // 好好的庄稼枯断，地裂开，罐子空了，人背着包走了
    famine({ s, now, half }) {
      const k = ramp(s, 0.8, 5.2); sky(); hills(156, L, R, 0.8); ground(156, 0.8, k > 0.5 ? '#1d1a2a' : '#171d33'); house(86, 176, 0.92, 1 - k); house(-90, 176, 1, 1 - k); house(520, 176, 1, 1 - k); house(320, 168, 0.66, 1 - k);
      for (const c of CRACKS) { path(c); ink('8,8,18', k, 2.6); path(c.map(([x, y]) => [x, y + 1.8])); ink(CLAY, 0.45 * k, 0.8); }
      for (const [x, y, h, o, e] of STALKS) { if (Math.abs(x - 200) > half + 20 || (y > 186 && x > 124 && x < 290)) continue; const d = cl(k * 1.5 - o * 0.5), w = Math.sin(now * 1.1 + x) * 2 * (1 - d), c = mix('228,196,112', '176,156,142', d), hh = h * (o > 0.7 ? lerp(1, 0.4, d) : 1), mx = x + e * d * 2, my = y - hh * lerp(0.6, 0.72, d), tx = x + w + e * d * h * 0.36, ty = y - hh * (1 - d * 0.62); path([[x, y], [mx, my], [tx, ty]]); ink(c, 0.95, 1.8); if (d < 0.9) for (let n = 0; n < 4; n++) { ell(tx + (n % 2 ? 2 : -2), ty + n * 3, 2.2, 1.5, 0.6); fill(`rgba(${c},${1 - d})`); } }
      shade(206, 256, 86, 9); pot(160, 252, 62, 1 - ramp(s, 1.2, 4.6)); pot(214, 258, 50, 1 - ramp(s, 1.8, 5)); at(lerp(262, 278, ramp(s, 4.4, 5.4)), 254, 1.45 * ramp(s, 4.4, 5.4), () => pot(0, 0, 42, 0.9 * (1 - ramp(s, 1, 4))));
      for (let n = 0; n < 4; n++) { const u = ramp(s, 3 + n * 0.5, 8.6 + n * 0.4), x = lerp(104, 352, u) - n * 4, y = lerp(176, 160, u); ell(x + 1, y - 6.4, 4.4, 3.2); fill('#6b5a52'); ink(CLAY, 1, 0.8); man(x, y, 4.4, ramp(s, 2.6 + n * 0.5, 3.4 + n * 0.5)); }
    },
    // 来抢的红光被赶过河，金光在河边停住；next：不走通向对岸城的虚线，大家回家
    border({ s, now, B, half }) {
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0; field(158, half); for (const [x, y, z] of [[46, 182, 0.8], [96, 176, 0.7], [30, 226, 0.95], [-90, 196, 1.1], [-220, 190, 1]]) house(x, y, z); town(340, 176, 0.56, 1, now); town(620, 180, 0.7, 1, now); const lf = (y) => 222 + (y - 158) * 0.1 - Math.sin(y * 0.035) * 9, rf = (y) => lf(y) + 24 + (y - 158) * 0.2; stream(lf, rf, 158, 330, now);
      for (const y of [180, 206, 256]) for (const [dy, w, h] of [[3, 9, 5], [-4, 7, 4.4], [-10.5, 4.6, 3.4]]) { ell(lf(y) - 14, y + dy, w, h); fill('#46527c'); ink(LAMP, 1, 1.1); }
      { const y = 222, x0 = lf(y) - 5, x1 = rf(y) + 6; box(x0, y - 4, x1 - x0, 13, '#5b4538', CLAY, 1, 1.3); for (let x = x0 + 6; x < x1; x += 7) seg(x, y - 4, x, y + 9, CLAY, 0.6, 0.8); }
      const want = ramp(t, 0.3, 1.6) * (1 - ramp(t, 3, 5)); if (want > 0.01) dashed(() => { g.beginPath(); g.moveTo(212, 224); g.quadraticCurveTo(310, 236, 340, 182); ink(HOT, want, 2.6); }, [7, 6]);
      const push = ramp(a, 0.8, 4.8), away = ramp(a, 4.6, 7); [[108, 202], [126, 232], [92, 214], [140, 212], [116, 250], [150, 240]].forEach(([x, y], n) => { const u = cl(push * 1.15 - n * 0.02), X = lerp(x, 302 + (n % 3) * 17, u) + away * 16, Y = lerp(lerp(y, 224, Math.sin(u * Math.PI) * 0.9), 242, u * u) + (n - 2.5) * 5 * u; soldier(X, Y, RED, { h: 32, kind: n % 2, rot: lerp(-0.12, 0.5, u), a: 1 - ramp(t, 0, 2.4) }); });
      const home = ramp(t, 3, 6.6); [[20, 208], [34, 248], [8, 232], [54, 260], [60, 214]].forEach(([x, y], n) => { const X = lerp(lerp(x + 4, 168 + (n % 2) * 18, push), 60 + n * 21, home), Y = lerp(lerp(y, 192 + n * 14, push), 208 + (n % 2) * 18 + n * 5, home); soldier(X, Y, LAMP, { h: 34, kind: n % 2, rot: lerp(0.12, -0.7, home), arm: 1 - ramp(t, 5.6, 7) }); });
      const X = lerp(lerp(78, 200, push), 188, home); gaze(X, 214, home > 0.5 ? Math.PI : 0, 64, k ? 1 - 0.3 * home : ramp(a, 4.6, 6), GOLD); sage(X, 214, 7.5, now);
    },
    // 从有伞盖的高车上下来，和大家一起走
    chariot({ s, now, half }) {
      field(196, half); sides(206, 1.2); const mv = s * 9, down = ramp(s, 1.7, 4); seg(L, 238, R, 238, CLAY, 0.35, 1); for (let n = -14; n < 30; n++) { const x = n * 44 - (mv % 44); ell(x, 248 + (n % 3) * 7, 5, 2); ink(CLAY, 0.4, 0.8); }
      const cx = 96; shade(cx + 40, 239, 100, 6); horse(cx + 98, 230, 0.86, s * 3.4 + 1, 1, ['#1b2747', PALE, CLAY]); horse(cx + 88, 236, 0.92, s * 3.4, 1, ['#243257', LAMP, CLAY]); seg(cx + 16, 208, cx + 74, 206, CLAY, 1, 2.6); shape([[cx - 36, 214], [cx - 34, 188], [cx + 26, 188], [cx + 30, 214]], '#4b3646', CLAY, 1, 1.6); for (let n = 0; n < 5; n++) seg(cx - 28 + n * 12, 189, cx - 28 + n * 12, 213, CLAY, 0.45, 0.9); spokes(cx, 218, 20, now * 0.9, CLAY, 1); seg(cx - 6, 190, cx - 6, 118, CLAY, 1, 2.4); g.beginPath(); g.moveTo(cx - 48, 128); g.quadraticCurveTo(cx - 6, 96, cx + 36, 128); g.closePath(); fill('#7a4636'); ink(HOT, 1, 1.6); seg(cx - 48, 129, cx + 36, 129, HOT, 1, 2.2);
      if (down > 0.02) dashed(() => { ell(cx + 10, 172, 10, 10); ink(HOT, 0.9 * down, 1.5); }, [3.5, 3.5]);
      [[238, 226], [262, 246], [288, 230], [336, 246], [356, 226], [214, 252]].forEach(([x, y], n) => man(x, y - Math.abs(Math.sin(now * 3 + n * 1.4)) * 3, 6.2)); const X = lerp(cx + 10, 312, down), Y = lerp(172, 236, down) - Math.sin(down * Math.PI) * 22; haze(cx + 10, 160, 60, 0.6 * (1 - down), HOT); light(X, Y - Math.abs(Math.sin(now * 3)) * 2 * down, lerp(11, 6.4, down), GOLD, 1); haze(X, Y, 34, 0.5);
    },
    // 大鼓咚咚响，说自己立了功；他把布盖上去，声音停了
    drum({ s, now, half }) {
      field(206, half); sides(216, 1.2); const hush = ramp(s, 2.2, 4.4), X = 158; shade(X, 242, 54, 7); drumOn(X, 240, 32);
      for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const u = (now * 0.4 + n / 4) % 1; g.beginPath(); g.arc(X + e * 28, 168, 10 + u * 84, e > 0 ? -0.55 : Math.PI - 0.55, e > 0 ? 0.55 : Math.PI + 0.55); ink(HOT, 0.95 * Math.sin(Math.PI * u) * (1 - hush), 2.2); }
      if (hush > 0.01) { const b = lerp(126, 184, hush), pts = [[X - 36, 128]]; g.beginPath(); g.moveTo(X - 34, 130); g.quadraticCurveTo(X, 112, X + 34, 130); g.lineTo(X + 40, b); for (let n = 8; n >= 0; n--) g.quadraticCurveTo(X - 40 + n * 10 - 0, b + 7, X - 40 + n * 10 - 5, b); g.closePath(); fill('#39466f'); ink(LAMP, 1, 1.6); for (let n = -3; n <= 3; n++) seg(X + n * 8, 124 + Math.abs(n), X + n * 11, Math.max(126, b - 3), LAMP, 0.35, 1); void pts; }
      const hit = Math.max(0, Math.sin(now * 6)) * (1 - hush), sx = lerp(88, 70, hush), sy = lerp(176, 232, hush); seg(sx, sy, sx + 30 + hit * 8, sy - 10 + hit * 4 + 16 * hush, CLAY, 1, 2.6); man(sx, sy, 6.4, 1, mix(HOT, LAMP, hush));
      const leave = ramp(s, 4.6, 7); [[262, 226], [286, 244], [306, 224], [330, 242], [352, 226]].forEach(([x, y], n) => { man(x + leave * 22, y, 5.6); gaze(x + leave * 22, y, lerp(Math.PI + 0.3, 0, leave), 34, 0.8); }); const go = ramp(s, 1, 2.6), gx = lerp(260, 212, go), gy = lerp(232, lerp(136, 214, ramp(s, 2.8, 4.4)), go); sage(gx, gy, 7.5, now);
    },
    // 高台上给他留了位子；他走过去，坐到火边的人中间
    seat({ s, now, half }) {
      field(200, half); sides(210, 1.2); haze(312, 146, 78, 0.75, HOT);
      terrace(312, 222, 1.06, now); box(298, 153, 28, 11, '#5a4260', CLAY); dashed(() => { ell(312, 143, 9, 9); ink(HOT, 1, 1.6); }, [3.5, 3.5]);
      const up = ramp(s, 0.2, 1.8), dn = ramp(s, 2.4, 5.6), x = lerp(lerp(372, 356, up), 208, dn), y = lerp(lerp(246, 238, up), 222, dn) + Math.sin(dn * Math.PI) * 34; shade(142, 238, 78, 14); campfire(142, 238, 38, now); const ring = [[68, 226], [80, 246], [108, 258], [150, 262], [186, 254], [176, 207], [102, 210]]; ring.forEach(([a, b], n) => man(a, b + Math.sin(now * 1.6 + n) * 1, 5.8)); sage(x, y, lerp(8, 6.6, dn), now);
    },
    // 话一句一句说过去，都落在地上；红光一步步逼近，他才拿起长矛
    forced({ s, now, half }) {
      field(184, half); for (const [x, y, z] of [[34, 194, 0.95], [88, 188, 0.75], [-90, 200, 1.1], [-220, 196, 1]]) house(x, y, z); for (let n = 0; n < 7; n++) { const x = 122, y = 190 + n * 13; if (n === 3) continue; for (const d of [-9, 0, 9]) shape([[x + d - 4, y + 8], [x + d - 4, y - 14], [x + d, y - 20], [x + d + 4, y - 14], [x + d + 4, y + 8]], '#4b3831', CLAY, 1, 1); seg(x - 14, y - 4, x + 14, y - 4, CLAY, 1, 2); } [[60, 226], [82, 240], [56, 250], [88, 218]].forEach(([x, y]) => man(x, y, 4.8));
      const near = ramp(s, 0.6, 5.6), step = Math.sin(now * 5); [[0, 0], [22, 18], [18, -16], [46, 4], [50, 28], [70, -10], [78, 16]].forEach(([dx, dy], n) => soldier(lerp(306, 244, near) + dx, 224 + dy + step * (n % 2 ? 1 : -1) * (1 - ramp(s, 5.4, 6)), RED, { h: 38, kind: n % 2, rot: -0.2 }));
      for (let n = 0; n < 4; n++) { const u = cl((s - 0.3 - n * 1.05) / 1.1), v = cl((s - 1.4 - n * 1.05) / 0.5); if (u <= 0) continue; const tx = 206 - n * 6; bead(lerp(160, tx, u) - v * (10 + n * 3), lerp(222, 216, u) - Math.sin(u * Math.PI) * 28 + v * v * (32 + (n % 2) * 8), 4.4); }
      const take = ramp(s, 5.6, 7); spear(166 + (1 - take) * 6, 240 + (1 - take) * 14, 58, lerp(-1.5, 0.04, take), 0); sage(152, 222, 8, now);
    },
    // 长矛一根根收进库房，门关上，人去种田
    store({ s, now, half }) {
      field(178, half); sides(190, 1.1); for (let r = 0; r < 5; r++) { g.beginPath(); g.moveTo(216 - r * 6, 200 + r * 20); g.quadraticCurveTo(310, 194 + r * 20, R, 200 + r * 20); ink(CLAY, 0.7, 1.5); }
      const X = 112, Y = 238, shut = ramp(s, 3.6, 5.6), put = ramp(s, 0.4, 3.4); shade(X, Y + 2, 102, 8); box(X - 80, Y - 86, 160, 86, '#2c2f50', CLAY, 1, 1.6); thatch(X - 100, X + 100, X - 70, X + 70, Y - 84, Y - 122);
      box(X - 50, Y - 70, 100, 70, '#0c0f1e', CLAY); g.save(); g.beginPath(); g.rect(X - 50, Y - 70, 100, 70); g.clip(); rack(X, Y - 3, 9, 88, put); g.restore();
      for (const e of [-1, 1]) { const w = 50 * lerp(0.12, 1, shut), x = e < 0 ? X - 50 : X + 50 - w; box(x, Y - 70, w, 70, '#5b4538', CLAY, 1, 1.4); for (let n = 1; n < 4; n++) seg(x + (w * n) / 4, Y - 70, x + (w * n) / 4, Y, CLAY, 0.45, 0.8); }
      const work = ramp(s, 4, 7); [[0, 262, 214], [1, 300, 234], [2, 344, 216], [3, 366, 246], [4, 318, 262]].forEach(([n, tx, ty]) => { const f = cl(put * 5 - n), wx = lerp(lerp(228 + n * 24, 176, f), tx, work), wy = lerp(248 + (n % 2) * 8, ty, work); if (f < 0.9) spear(wx + 7, wy + 8, 38, 0.1, n % 2); if (work > 0.4) { const d = Math.max(0, Math.sin(now * 2.4 + n)) * 0.5; at(wx + 4, wy + 2, 0.7 - d, () => { seg(0, 6, 0, -26, CLAY, work, 2); shape([[-1, -27], [12, -25], [12, -21], [-1, -22]], '#8c98bc', LAMP, work, 1); }); } man(wx, wy, 5.6, 1, mix(RED, LAMP, f)); }); sage(lerp(192, 240, work), lerp(222, 244, work), 7.5, now);
      if (work > 0) for (let n = 0; n < 16; n++) { const x = 236 + (n % 6) * 28 + Math.floor(n / 6) * 9, y = 206 + Math.floor(n / 6) * 22, q = ramp(s, 5 + (n % 5) * 0.3, 7 + (n % 5) * 0.2); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2, y - 7 * q, x + e * 6 * q, y - 10 * q); ink(LEAF, q, 1.5); } }
    },
    // 树长到最高最密，叶子就黄了，掉了
    prime({ s, now, half }) {
      field(222, half); sides(230, 1.2); const up = ramp(s, 0, 2.8), old = ramp(s, 3, 4.8), fall = ramp(s, 4.4, 7.7), z = lerp(1.05, 1.86, up); shade(200, 240, 84, 9);
      if (fall > 0.3) dashed(() => { g.beginPath(); g.ellipse(200, 122, 100, 70, 0, 0, TAU); ink(LEAF, 0.75 * ramp(fall, 0.3, 1), 1.5); }, [6, 6]);
      tree(200, 238, z, now, { leaf: mix(LEAF, '222,170,92', old), fall, sway: 1.2, wood: mix(BARK, '130,126,140', fall) });
    },
    // 一大堆干草，轰的一下烧完；旁边的小油灯一直亮着
    straw({ s, now, half }) {
      field(214, half); sides(224, 1.2); const big = ramp(s, 0.3, 1.6) * (1 - ramp(s, 3, 5.6)), gone = ramp(s, 2, 5.4), X = 266; shade(X, 246, 80, 9);
      for (let n = 0; n < 80; n++) { const u = ((n * 37) % 80) / 80, v = ((n * 53) % 80) / 80, h = (1 - Math.abs(u - 0.5) * 2) * 74 * lerp(1, 0.1, gone), x = X - 66 + u * 132, y = 244 - v * h; seg(x - 9, y + 3, x + 9, y - 3 + (n % 3) * 2, mix(STRAW, '98,98,116', gone), 0.95, 1.5); }
      if (big > 0.02) for (const [d, h] of [[-38, 0.66], [38, 0.7], [-16, 0.92], [18, 1]]) flame(X + d, 238, 168 * h * big, 62 * lerp(0.6, 1, big), now + d); if (gone > 0.7) for (let n = 0; n < 3; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.08) pts.push([X - 18 + n * 18 + Math.sin(u * 6 - now + n) * 7 * u, 234 - u * 74]); path(pts); ink(GREY, 0.55 * ramp(gone, 0.7, 1), 1.4); } for (let n = 0; n < 6; n++) { ell(X - 34 + n * 13, 241 - (n % 2) * 3, 1.8, 1.4); fill(`rgba(${HOT},${gone * (0.4 + 0.4 * Math.sin(now * 2 + n))})`); }
      // 豆形的油灯：高脚的浅盘
      const x = 98; shade(x, 246, 30, 5); haze(x, 176, 74, 0.55); shape([[x - 20, 246], [x - 7, 238], [x - 4, 204], [x + 4, 204], [x + 7, 238], [x + 20, 246]], '#5b4a3c', GOLD, 1, 1.5); g.beginPath(); g.moveTo(x - 26, 192); g.quadraticCurveTo(x - 20, 207, x, 207); g.quadraticCurveTo(x + 20, 207, x + 26, 192); g.closePath(); fill('#6b5644'); ink(GOLD, 1, 1.5); ell(x, 192, 26, 5); fill('#2a2030'); ink(GOLD, 1, 1.3); flame(x, 191, 25, 13, now, 0.7);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
