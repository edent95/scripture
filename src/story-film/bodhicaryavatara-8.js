// 《入菩萨行论》第 8 品（禅定）的画面。前一半劝自己离开人群、看破情欲（獠牙、坟场、面纱、拉车的牛），
// 后一半是自他平等和自他交换（草顶盖住所有人、脚和手、换座位），最后把心从岔路上拉回来。
// 光的说法和前几品一样，写在 bodhicaryavatara-kit.js 开头：寂天 = 小金光，众生 = 蓝白，喜欢的人 = 橙，讨厌的人 = 淡紫，
// 苦与烦恼 = 红，他的心 = 金线的圆（第 4 品起），正知 = 青白的光（第 5 品起；这一品的「探子」也是它）。
// 这一品新加的：一盏油灯 = 一生；身体 = 地上的一副肋骨和长骨（不画头），不画人形；
// 第 141–154 颂里「我」是别人：看的那个人是带一圈金线的蓝白光，被看的「他」（作者自己）还是小金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LAND, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '獠牙中间', set: 'fangs', dur: 7, p: {} },
  { at: '身体离开人群', set: 'leave', dur: 7, p: {} },
  { at: '千生万世', set: 'lives', dur: 7.5, p: {} },
  { at: '白白过去', set: 'lamp', dur: 7.5, p: {} },
  { at: '一转眼成了朋友', set: 'fickle', dur: 7, p: {} },
  { at: '像蜜蜂', set: 'bee', dur: 7.5, p: {} },
  { at: '都不知去了哪里', set: 'fame', dur: 7.5, p: {} },
  { at: '树不会说人坏话', set: 'trees', dur: 7.5, p: {} },
  { at: '骨架比一比', set: 'bones', dur: 7.5, p: {} },
  { at: '落脚的地方', set: 'inn', dur: 8, p: {} },
  { at: '四个人', set: 'bier', dur: 7.5, p: {} },
  { at: '合掌求告', set: 'plea', dur: 7.5, p: {} },
  { at: '秃鹫好像不忍心', set: 'veil', dur: 7.5, p: {} },
  { at: '骨头笼子', set: 'cage', dur: 7.5, p: {} },
  { at: '鲜嫩莲花', set: 'lotusSun', dur: 7, p: {} },
  { at: '会走动的骨架', set: 'village', dur: 7.5, p: {} },
  { at: '跟着军队', set: 'army', dur: 7.5, p: {} },
  { at: '拉车的牲口', set: 'ox', dur: 7.5, p: {} },
  { at: '月光把石板', set: 'moonrock', dur: 7.5, p: {} },
  { at: '不保护别人', set: 'roof', dur: 7.5, p: {} },
  { at: '脚疼并不是手', set: 'foot', dur: 7.5, p: {} },
  { at: '并不真有那么一个东西', set: 'ranks', dur: 7.5, p: {} },
  { at: '天鹅飞进', set: 'swans', dur: 7.5, p: {} },
  { at: '位置对调', set: 'swap', dur: 7.5, p: {} },
  { at: '天神之王', set: 'eat', dur: 7.5, p: {} },
  { at: '不放开火', set: 'brand', dur: 7, p: {} },
  { at: '舒舒服服待着', set: 'below', dur: 7.5, p: {} },
  { at: '受供养的是我', set: 'equal', dur: 7.5, p: {} },
  { at: '拉下来', set: 'above', dur: 7.5, p: {} },
  { at: '当探子', set: 'spy', dur: 7.5, p: {} },
  { at: '你往哪里跑', set: 'hunt', dur: 7.5, p: {} },
  { at: '填不满', set: 'jarful', dur: 7.5, p: {} },
  { at: '一截木头', set: 'log', dur: 7.5, p: {} },
  { at: '干活的工具', set: 'tool', dur: 8, p: {} },
  { at: '岔路', set: 'paths', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const RND = (() => { const r = seeded(811); return Array.from({ length: 700 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的一大片点：[x, 远近 0–1, 先后] */
const FIELD = (() => { const r = seeded(457), out = []; for (let t = 0; t < 9000 && out.length < 90; t++) { const u = r(), x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - u) * 200) > 34)) out.push([x, u, r()]); } return out.sort((a, b) => a[1] - b[1]); })();
const DARK = '27,38,70', BONE = '232,222,190';

const sets = (K) => {
  const { g, at, bale, clouds, dawn, ell, fill, hills, horse, ink, jar, moon, palm, path, rage, ring, seg, shout, sky, spokes } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, lotus, bloom } = tools(K);
  const dash = (d, f) => { g.setLineDash?.(d); f(); g.setLineDash?.([]); };
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha ?? 1; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const me = (x, y, now, a = 1, r = 4.6) => { ell(x, y + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6 * a, 0.8); pt(x, y, r, GOLD, a, now); };
  const orb = (X, Y, r, now, a = 1) => { if (a <= 0.01 || r <= 0.5) return; glow(X, Y, r * 1.5, r * 1.5, GOLD, 0.18 * a); ell(X, Y, r, r); fill(`rgba(11,17,36,${cl(a)})`); ink(GOLD, 0.9 * a, 1.4); ring(X, Y, r - 3, GOLD, 0.35 * a, 0.7); const n = Math.max(10, Math.round(r * 0.8)); for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.03; seg(X + Math.cos(t) * (r + 2.5), Y + Math.sin(t) * (r + 2.5), X + Math.cos(t) * (r + 6), Y + Math.sin(t) * (r + 6), GOLD, 0.4 * a, 0.8); } };
  const blob = (x, y, r, a = 1) => { if (a <= 0.01 || r <= 0.3) return; glow(x, y, r * 2.3, r * 2.3, RED, 0.4 * a); ell(x, y, r, r * 0.86); fill(`rgba(58,18,26,${cl(a)})`); ink(RED, 0.95 * a, 1.2); g.beginPath(); g.ellipse(x, y, r * 0.55, r * 0.45, 0, Math.PI * 1.1, Math.PI * 1.8); ink(RED, 0.55 * a, 0.7); };
  /** 阔叶树：树干底在 (x, y)，高 h */
  const tree = (x, y, h, a = 1, now = 0) => fade(a, () => {
    const w = h * 0.05, sw = Math.sin(now * 0.7 + x) * h * 0.008;
    g.beginPath(); g.moveTo(x - w * 1.7, y); g.quadraticCurveTo(x - w * 0.6, y - h * 0.2, x - w * 0.7, y - h * 0.55); g.lineTo(x + w * 0.7, y - h * 0.55); g.quadraticCurveTo(x + w * 0.6, y - h * 0.2, x + w * 1.9, y); g.closePath(); fill('#1d2948'); ink(PALE, 0.8, 1);
    seg(x, y - 2, x - w * 0.1, y - h * 0.5, PALE, 0.3, 0.6);
    for (const [dx, dy, r] of [[-0.24, 0.56, 0.17], [0.25, 0.57, 0.17], [-0.14, 0.76, 0.18], [0.15, 0.77, 0.18], [0, 0.64, 0.21], [0.01, 0.88, 0.13]]) { const cx = x + dx * h + sw, cy = y - dy * h; ell(cx, cy, r * h, r * h * 0.82); fill('#14304a'); ink(LEAF, 0.75, 0.9); for (let m = 0; m < 3; m++) { ell(cx, cy + m * 2, r * h * (0.75 - m * 0.2), r * h * (0.6 - m * 0.16), 0, Math.PI * 1.1, Math.PI * 1.8); ink(LEAF, 0.35, 0.6); } }
  });
  /** 一排树，避开 [a, b] */
  const wood = (y, a, b, now, al = 0.6) => { for (let x = L + 10, n = 0; x < R; x += 46, n++) { const q = RND[n + 300], X = x + q[0] * 20; if (X > a && X < b) continue; tree(X, y + q[1] * 5, 62 + q[2] * 34, al, now); } };
  /** 一根骨头：中心、长、角度 */
  const bone = (x, y, len, r, a = 1) => at(x, y, r, () => { seg(-len / 2, 0, len / 2, 0, BONE, 0.95 * a, 2.2); for (const e of [-1, 1]) for (const o of [-1.5, 1.5]) mote(e * len / 2, o, 1.7, BONE, 0.95 * a); });
  /** 一副骨架（没有头）：侧躺着，脊骨一节节、肋骨往上拱、四根长骨。open 各自散开多远 */
  const frame = (x, y, k, open = 0, a = 1) => at(x, y, 0, () => {
    g.scale(k, k);
    for (let m = 0; m < 11; m++) { const u = m - 5; ell(u * (5.4 + open * 4.5), -3 + open * (m % 3) * 3, 2.4, 1.9); fill(`rgba(${BONE},${0.85 * a})`); }
    for (let m = 0; m < 6; m++) { const u = m - 3.4, ox = u * open * 7, oy = -open * (m % 2) * 3; g.beginPath(); g.moveTo(-6 + u * 6 + ox, -4 + oy); g.quadraticCurveTo(-12 + u * 6 + ox, -23 + oy + Math.abs(u) * 1.4, 1 + u * 6 + ox, -21 + oy + Math.abs(u) * 1.6); ink(BONE, 0.95 * a, 1.5); }
    bone(40 + open * 30, -7 + open * 6, 24, -0.32, a); bone(58 + open * 44, -2 + open * 8, 22, 0.24, a); bone(36 + open * 20, 1 + open * 10, 23, 0.1, a); bone(-40 - open * 34, -4 + open * 7, 20, 0.35, a);
  });
  /** 立着走的一副骨架：灯一样的光点下面挂着脊骨和肋骨，没有头、没有手 */
  const walker = (x, y, k, c, now, t, a = 1) => { const X = x, Y = y - Math.abs(Math.sin(t)) * 2; seg(X, Y - 22 * k, X, Y - 7 * k, BONE, 0.9 * a, 1.4); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X, Y - (21 - m * 3) * k); g.quadraticCurveTo(X + e * 7 * k, Y - (21 - m * 3) * k, X + e * (5.4 - m * 0.6) * k, Y - (16.4 - m * 3) * k); ink(BONE, 0.85 * a, 0.9); } for (const e of [-1, 1]) { const w = Math.sin(t + (e > 0 ? Math.PI : 0)) * 3.6 * k; seg(X, Y - 7 * k, X + w, y, BONE, 0.9 * a, 1.3); } pt(X, Y - 29 * k, 3 * k, c, 0.95 * a, now); };
  /** 秃鹫（和第 5 品一样）：站着，头朝右，脚在 y=0。peck 低头去扯 */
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
  /** 豺狼：头朝右，脚在 y=0 */
  const jackal = (x, y, k, flip, t) => at(x, y, 0, () => {
    g.scale(k * flip, k);
    for (const lx of [-13, -8, 8, 13]) { const w = Math.sin(t + lx) * 3; path([[lx, -13], [lx + w * 0.4, -6], [lx + w, 0]]); ink(PALE, 0.95, 1.7); }
    path(curve(-15, -17, -25, -17, -27, -6, 8)); ink(PALE, 0.95, 3);
    ell(0, -16, 16, 6); fill(`rgb(${DARK})`); ink(PALE, 0.95, 1.2);
    path([[12, -20], [19, -27], [21, -34], [24, -28], [27, -33], [28, -26], [38, -20], [36, -18], [26, -19], [17, -13]]); g.closePath(); fill(`rgb(${DARK})`); ink(PALE, 0.95, 1.2);
  });
  /** 牛：头朝右，有肩峰，蹄在 y=0。dip 低头 */
  const ox = (x, y, k, t, dip) => at(x, y, 0, () => {
    g.scale(k, k);
    const leg = (lx, ph) => { const w = Math.sin(t + ph) * 5; path([[lx, -24], [lx + w * 0.3, -12], [lx + w, 0]]); ink(PALE, 0.95, 5.4); path([[lx, -24], [lx + w * 0.3, -12], [lx + w, 0]]); ink(DARK, 1, 3.4); seg(lx + w - 2.6, 0, lx + w + 3, 0, GOLD, 0.95, 1.8); };
    leg(-22, 0); leg(18, 2.4);
    path(curve(-31, -40, -40, -34, -38, -14 + Math.sin(t) * 2, 8)); ink(PALE, 0.95, 1.4); mote(-38, -12 + Math.sin(t) * 2, 2.4, PALE, 0.95);
    g.beginPath(); g.moveTo(-31, -42); g.quadraticCurveTo(-8, -47, 6, -45); g.quadraticCurveTo(15, -60, 23, -46); g.lineTo(34, -42); g.quadraticCurveTo(35, -28, 25, -22); g.quadraticCurveTo(0, -15, -27, -22); g.quadraticCurveTo(-37, -31, -31, -42); g.closePath(); fill(`rgb(${DARK})`); ink(PALE, 0.95, 1.4);
    for (let n = 0; n < 5; n++) path(curve(-18 + n * 8, -40, -14 + n * 8, -32, -18 + n * 8, -24, 5)), ink(PALE, 0.25, 0.6);
    leg(-15, 3.4); leg(25, 5.4);
    const hx = lerp(47, 54, dip), hy = lerp(-48, -13, dip);
    path([[25, -46], [hx - 5, hy - 5], [hx - 2, hy + 6], [31, -27]]); g.closePath(); fill(`rgb(${DARK})`); seg(25, -46, hx - 5, hy - 5, PALE, 0.95, 1.4); path(curve(31, -26, lerp(38, 40, dip), lerp(-28, -10, dip), hx - 2, hy + 6, 6)); ink(PALE, 0.95, 1.4);
    at(hx, hy, lerp(0.35, 1.0, dip), () => { path([[-7, -5], [2, -7], [15, -3], [16, 3], [13, 5], [0, 6], [-7, 4]]); g.closePath(); fill(`rgb(${DARK})`); ink(PALE, 0.95, 1.3); path(curve(-3, -6, -7, -17, 2, -21, 8)); ink(GOLD, 0.95, 2); path(curve(1, -7, 0, -16, 9, -18, 8)); ink(GOLD, 0.95, 2); seg(-6, -2, -13, 1, PALE, 0.95, 2.2); mote(3, -2, 1.1, PALE, 1); });
  });
  /** 天鹅：头朝右。fly 1 在飞，0 浮在水上 */
  const swan = (x, y, k, fly, now, n = 0, flip = 1, rot = 0) => at(x, y, rot * fly, () => {
    g.scale(k * flip, k); const f = Math.sin(now * 6 + n) * 0.9;
    glow(0, -4, 30, 22, WHITE, 0.25);
    if (fly > 0.5) { g.beginPath(); g.moveTo(6, -3); g.quadraticCurveTo(-4, -16 - 14 * f, -22, -22 - 20 * f); g.quadraticCurveTo(-18, -8 - 6 * f, -10, -1); g.closePath(); fill('#3a4a74'); ink(WHITE, 0.8, 1); }
    path(curve(14, -2, lerp(26, 24, fly), lerp(-2, -5, fly), lerp(17, 36, fly), lerp(-20, -7, fly), 10)); ink(WHITE, 0.95, 3.4);
    const hx = lerp(19, 38, fly), hy = lerp(-22, -7, fly); ell(hx, hy, 3.4, 2.6); fill(`rgba(${WHITE},1)`); seg(hx + 3, hy + 0.5, hx + 8, hy + 1.6, SAFF, 1, 1.8);
    g.beginPath(); g.moveTo(16, -3); g.quadraticCurveTo(4, -12, -14, -7); g.lineTo(-22, -10); g.quadraticCurveTo(-14, 6, 2, 5); g.quadraticCurveTo(14, 5, 16, -3); g.closePath(); fill('#4a5a84'); ink(WHITE, 0.95, 1.2);
    if (fly > 0.5) { g.beginPath(); g.moveTo(7, -3); g.quadraticCurveTo(0, -20 - 18 * f, -14, -30 - 24 * f); g.quadraticCurveTo(-16, -10 - 8 * f, -8, 1); g.closePath(); fill('#4a5a84'); ink(WHITE, 0.95, 1.1); } else { path(curve(9, -4, 0, -13, -15, -8, 8)); ink(WHITE, 0.8, 0.9); path(curve(8, 0, -2, -7, -14, -4, 8)); ink(WHITE, 0.6, 0.8); }
  });
  /** 泥灯：灯碗的口沿中点在 (x, y)。lit 火有多大，oil 油有多少 */
  const diya = (x, y, k, c, lit, oil, now, n = 0, a = 1) => { g.beginPath(); g.moveTo(x - 11 * k, y); g.quadraticCurveTo(x - 7 * k, y + 8 * k, x, y + 8 * k); g.quadraticCurveTo(x + 8 * k, y + 8 * k, x + 15 * k, y - 1.5 * k); g.closePath(); fill('#2a2438'); ink(c, 0.9 * a, 1); if (oil > 0.02) { ell(x + 0.5 * k, y + 0.5 * k, 9 * k * cl(0.4 + oil), 1.8 * k); fill(`rgba(${SAFF},${0.8 * a})`); } if (lit > 0.02) { glow(x + 13 * k, y - 5 * k, 22 * k * lit, 22 * k * lit, c, 0.5 * a); flame(x + 13 * k, y - k, 2.8 * k * cl(0.4 + lit), 11 * k * lit, c, a, now, n); } else for (let m = 0; m < 2; m++) { path(curve(x + 13 * k, y - 2 * k, x + (9 + m * 8) * k, y - 9 * k, x + (12 + m * 2 + Math.sin(now + n)) * k, y - 16 * k, 8)); ink(PALE, 0.4 * a, 0.7); } };
  /** 花环：从 a 垂到 b */
  const garland = (x0, y0, x1, y1, sag, n = 9, a = 1) => { const P = curve(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1, n); path(P); ink(LEAF, 0.7 * a, 0.8); P.forEach(([x, y], m) => mote(x, y, 2.4, m % 2 ? ORA : PINK, 0.95 * a)); };
  /** 垫子座：上面的面在 y */
  const stool = (x, y, w, base, c = PALE) => { g.beginPath(); g.rect(x - w / 2, y, w, 7); fill(WALL); ink(c, 0.9, 1.1); for (const e of [-1, 1]) seg(x + e * (w / 2 - 4), y + 7, x + e * (w / 2 - 2), base, c, 0.9, 2); g.beginPath(); g.roundRect(x - w / 2 + 4, y - 6, w - 8, 6, 3); fill('#3a2a4a'); ink(PINK, 0.85, 0.9); };
  /** 布伞：伞顶在 (x, y)，柄落到 base */
  const parasol = (x, y, w, base) => { seg(x, y, x, base, GOLD, 0.9, 1.5); g.beginPath(); g.moveTo(x - w, y + 13); g.quadraticCurveTo(x - w * 0.5, y - 5, x, y - 6); g.quadraticCurveTo(x + w * 0.5, y - 5, x + w, y + 13); g.closePath(); fill('#2f2850'); ink(GOLD, 0.95, 1.2); for (let m = -3; m <= 3; m++) { seg(x, y - 6, x + (m * w) / 3.4, y + 12, GOLD, 0.35, 0.6); mote(x + (m * w) / 3.2, y + 16, 1.4, GOLD, 0.9); } };
  /** 「我」是别人：带一圈金线的蓝白光 */
  const other = (x, y, now, r = 4) => { ell(x, y + 9, 13, 3); fill('#1a2747'); ink(PALE, 0.6, 0.8); pt(x, y, r, LAMP, 1, now); ring(x, y, r * 2.1, GOLD, 0.95, 1.3); };
  const look = (x0, y0, x1, y1, now, q = 1) => { dash([2, 5], () => { const P = part(curve(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - 10, x1, y1, 18), q); path(P); ink(AQUA, 0.55, 0.9); }); };
  const village = (gy, now) => { hut(-190, gy + 2, 0.72, ORA, now); palm(-108, gy + 1, 36); palm(-330, gy + 1, 32); hut(602, gy + 2, 0.72, ORA, now + 1); palm(518, gy + 1, 36); palm(726, gy + 1, 34); };

  return {
    // 0：一张大口慢慢合拢，上下都是獠牙。他在中间，他的心散成好几个小圆往四面飘
    fangs({ s, now }) {
      const X = 200, Y = 148, shut = ramp(s, 0.4, 5.5), gap = lerp(104, 64, shut), br = 2 * Math.sin(now * 1.1), W = 176;
      sky(0.55); glow(X, Y, 330, 190, RED, 0.16 + 0.1 * shut);
      for (let m = 5; m >= 0; m--) { ell(X, Y, W + 14 + m * 19, gap + 34 + m * 13); if (m === 5) fill('#160f20'); ink(RED, 0.4 - m * 0.06, 1); }
      ell(X, Y, W, gap + 22 + br); fill('#0a0610'); ink(RED, 0.95, 2.2); ell(X, Y, W - 8, gap + 15 + br); ink(RED, 0.4, 0.8);
      for (const e of [-1, 1]) for (let m = -5; m <= 5; m++) {
        const x = X + m * 29, u = (m * 29) / W, edge = Y + e * (gap + 21 + br) * Math.sqrt(Math.max(0, 1 - u * u)), big = Math.abs(m) === 3, len = big ? 62 : 25 + (m & 1) * 7, w = big ? 13 : 9;
       
        const l = e > 0 && big ? 46 : len, tip = x + (big ? -Math.sign(m) * 9 : 0);
        g.beginPath(); g.moveTo(x - w, edge - e * 2); g.quadraticCurveTo(x - w * 0.6, edge - e * l * 0.55, tip, edge - e * l); g.quadraticCurveTo(x + w * 0.6, edge - e * l * 0.55, x + w, edge - e * 2); g.closePath(); fill('#4b4a5c'); ink(BONE, 0.95, 1.2); seg(x - w * 0.3, edge - e * 4, lerp(x, tip, 0.6) - 1, edge - e * l * 0.6, BONE, 0.4, 0.7);
      }
      for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU + 0.4, d = 22 + 28 * shut + 4 * Math.sin(now * 1.7 + m * 2), x = X + Math.cos(t) * d * 1.8, y = Y + Math.sin(t) * d * 0.55; dash([2, 3], () => seg(X, Y, x, y, GOLD, 0.4, 0.8)); ring(x, y, 5.4, GOLD, 0.9, 1.1); mote(x, y, 1.5, GOLD, 0.9); }
      pt(X, Y, 5, GOLD, 1, now);
    },
    // 1：村口人挤人，一根根线牵着他，他头上那个圆里全是乱线。他一路走到树底下，线一根根断开，圆里的乱线也散了
    leave({ s, now }) {
      const go = ramp(s, 0.8, 5.4), gy = 214, X = lerp(120, 292, go), Y = gy + 6, oy = Y - 44;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy);
      for (let x = 356, n = 0; x < R; x += 44, n++) tree(x, gy + 3 + RND[n][0] * 6, 76 + RND[n][1] * 36, 0.8, now);
      tree(316, gy + 2, 118, 1, now); for (const [x, k] of [[-300, 0.9], [-196, 0.8], [-96, 0.95], [22, 1]]) hut(x, gy + 2, k, ORA, now + x);
      for (let n = 0; n < 34; n++) { const a = RND[n + 40], x = 152 - n * 17 - a[0] * 12, y = gy + 10 + a[1] * 36, c = n % 5 === 0 ? ORA : LAMP; if (x > 40 && n % 2) { const q = ramp(go * 1.6 - a[2] * 0.7, 0, 0.35); if (q < 1) { const P = curve(x, y, (x + X) / 2, Math.min(y, Y) - 22, X, Y, 16); path(part(P, 1 - q * 0.75)); ink(c, 0.6 * (1 - q), 0.9); } } pt(x, y, 2.7, c, 0.85, now + n); }
      seg(X, Y - 6, X, oy + 17, GOLD, 0.6, 0.9); orb(X, oy, 16, now); { const a = 1 - ramp(go, 0.45, 1); if (a > 0.01) { const P = []; for (let m = 0; m <= 60; m++) { const t = m * 0.63 + now * 0.4; P.push([X + Math.cos(t * 1.7) * 11 * Math.sin(t * 0.9), oy + Math.sin(t * 2.3) * 11]); } path(P); ink(RED, 0.85 * a, 0.9); } mote(X, oy, 2.6, GOLD, 1 - a); }
      me(X, Y, now);
    },
    // 2：一盏灯是一生。金的和橙的在同一盏里挨在一起，熄了以后各投各的：金光跳向上面一排灯，橙光跳向下面一排，越走越远
    lives({ s, now }) {
      const f = ramp(s, 0.8, 7) * 5, leg = Math.min(4, Math.floor(f)), t = ease(f - leg);
      const A = (n) => (n ? [84 + n * 54, 166 - n * 20] : [84, 172]), B = (n) => (n ? [84 + n * 52, 176 + n * 13] : [84, 172]);
      sky(1);
      for (const [F, c] of [[A, GOLD], [B, ORA]]) for (let n = 1; n < 13; n++) { const [x0, y0] = F(n - 1), [x, y] = F(n), on = n <= leg ? 1 : n === leg + 1 ? t : 0; dash([3, 4], () => { path(curve(x0 + 10, y0 - 9, (x0 + x) / 2 + 8, Math.min(y0, y) - 36, x + 10, y - 9, 14)); ink(c, 0.22 + 0.55 * on, 1); }); }
      for (const [F, c] of [[A, GOLD], [B, ORA]]) for (let n = 1; n < 13; n++) { const [x, y] = F(n); diya(x, y, 1, c, n === leg + (t > 0.95 ? 1 : 0) ? 1 : 0, n > leg ? 1 : 0, now, n, n <= leg + 1 ? 1 : 0.5); }
      diya(78, 176, 1.7, GOLD, 1 - ramp(s, 0.6, 1.2), 0, now, 0);
      const P = (F) => { const [x0, y0] = F(leg), [x1, y1] = F(leg + 1); return [lerp(x0, x1, t) + 10, lerp(y0, y1, t) - 11 - Math.sin(Math.PI * t) * 20]; };
      const [ax, ay] = P(A), [bx, by] = P(B); dash([1, 6], () => seg(ax, ay + 8, bx, by - 8, PINK, 0.5, 0.9)); pt(ax, ay, 4.6, GOLD, 1, now); pt(bx, by, 4.6, ORA, 1, now);
    },
    // 3：他这盏灯的油一点点烧完，火越来越小；他的心只连着远处那个橙色的人，身后的经书没人看，暗下去了
    lamp({ s, now }) {
      const burn = ramp(s, 0.5, 6.6), gy = 226, X = 206, Y = gy - 7;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      // 灯架和大灯
      seg(94, gy + 4, 94, gy - 60, PALE, 0.95, 3); seg(80, gy + 5, 108, gy + 5, PALE, 0.95, 2.4); for (let m = 0; m < 3; m++) { ell(94, gy - 16 - m * 15, 4.4, 2.2); fill('#22345c'); ink(PALE, 0.8, 0.8); }
      const bx = 94, by = gy - 78, lvl = 1 - burn; g.beginPath(); g.moveTo(bx - 36, by); g.quadraticCurveTo(bx - 25, by + 20, bx, by + 20); g.quadraticCurveTo(bx + 27, by + 20, bx + 46, by - 5); g.closePath(); fill('#1a2747'); g.save(); g.clip(); g.fillStyle = `rgba(${SAFF},0.75)`; g.fillRect(bx - 50, by + 20 - 19 * lvl, 110, 40); g.restore(); ink(GOLD, 0.95, 1.4);
      glow(bx + 42, by - 14, 74 * (0.18 + lvl), 74 * (0.18 + lvl), GOLD, 0.55); flame(bx + 42, by - 4, 3 + 6 * lvl, 6 + 34 * lvl, GOLD, 1, now); for (let m = 0; m < 3; m++) { const q = mod(now * 0.2 + m / 3, 1); path(curve(bx + 42, by - 14 - 28 * lvl - q * 20, bx + 48, by - 26 - 28 * lvl - q * 24, bx + 42 + Math.sin(now + m) * 4, by - 40 - 28 * lvl - q * 26, 8)); ink(PALE, 0.35 * burn * (1 - q), 0.8); }
      // 没人看的经书
      fade(1 - 0.68 * burn, () => { g.beginPath(); g.rect(142, gy - 5, 40, 3); fill(WALL); ink(PALE, 0.9, 1); for (let n = 0; n < 4; n++) { g.beginPath(); g.roundRect(145, gy - 9 - n * 3.2, 34, 2.9, 1.4); fill('#4a4636'); ink(FOOD, 0.95, 0.8); } glow(162, gy - 14, 26, 18, GOLD, 0.6 * (1 - burn)); });
      // 他老想着的那个人
      const ox = 330, oy = gy - 40; dash([3, 4], () => ring(ox, oy, 17, ORA, 0.7, 1)); glow(ox, oy, 34, 34, ORA, 0.4); pt(ox, oy, 5, ORA, 0.65 + 0.15 * Math.sin(now * 1.4), now); { const P = curve(X, Y - 4, 264, oy - 34, ox - 18, oy, 20); path(P); ink(ORA, 0.8, 1.2); flowing(P, now, ORA, 1, 1.6, 4, 0.3); }
      me(X, Y, now);
    },
    // 4：围着他的一圈人，刚才还是橙的（朋友），一转眼变成淡紫、长出刺来（仇人），再一转眼又变回去
    fickle({ s, now }) {
      const X = 200, Y = 172, gy = 128; sky(0.95); hills(gy - 2, L, R, 0.45); ground(gy);
      const P = [[92, 166], [132, 220], [200, 238], [268, 220], [308, 166], [262, 134], [138, 134]]; for (let n = 0; n < 12; n++) P.push(n % 2 ? [-30 - n * 33, 160 + RND[n][0] * 70] : [430 + n * 33, 160 + RND[n][1] * 70]);
      P.forEach(([x, y], n) => { const u = mod(now * 0.3 + n * 0.37, 1), foe = ramp(u, 0.46, 0.52) * (1 - ramp(u, 0.95, 1)), hop = Math.sin(Math.PI * cl((u - 0.42) / 0.16)) * 6, near = n < 7; if (near) { thread(x, y, X, Y, 1, ORA, 0.65 * (1 - foe), 1.2, 16); if (foe > 0.02) { const dx = X - x, dy = Y - y, q = 0.34 + 0.16 * Math.sin(now * 5 + n); path([[x, y], [x + dx * q * 0.5 + 5, y + dy * q * 0.5 - 5], [x + dx * q * 0.55 - 3, y + dy * q * 0.55 + 5], [x + dx * q, y + dy * q]]); ink(RED, 0.95 * foe, 1.5); } } rage(x, y - hop, foe); if (foe < 0.5) bloom(x, y - 13 - hop, 2.2, PINK, 1 - foe * 2, n); mix(x, y - hop, 4.4, ORA, VIO, foe, 1, now + n); });
      me(X, Y, now);
    },
    // 5：一只蜜蜂从这朵花飞到那朵花，每朵只取一滴蜜，花一点没少；带着几滴蜜就飞走，哪一朵也不留下
    bee({ s, now }) {
      const FL = [[92, 176, PINK], [198, 154, AQUA], [302, 180, VIO]], gy = 244, f = ramp(s, 0.2, 7) * 3.35, leg = Math.min(3, Math.floor(f)), t = f - leg, move = ramp(t, 0.35, 1), STOP = [...FL.map(([x, y]) => [x, y - 20]), [372, 92]], a = STOP[leg], b = STOP[Math.min(3, leg + 1)], x = lerp(a[0], b[0], move), y = lerp(a[1], b[1], move) - Math.sin(Math.PI * move) * 38 + Math.sin(now * 5) * 1.6;
      sky(1); ground(gy);
      const flower = (fx, fy, c, k, got) => { path(curve(fx, fy, fx + 6, (fy + gy) / 2, fx - 3, gy + 8, 12)); ink(LEAF, 0.9, 2); for (const [e, h] of [[-1, 0.5], [1, 0.66]]) { const ly = lerp(gy, fy, h); g.beginPath(); g.moveTo(fx + 1, ly); g.quadraticCurveTo(fx + e * 12, ly - 14, fx + e * 27, ly - 7); g.quadraticCurveTo(fx + e * 12, ly + 3, fx + 1, ly); fill('#14304a'); ink(LEAF, 0.9, 1); } for (let m = 0; m < 9; m++) { const r = (m / 9) * TAU + 0.2; at(fx, fy, r, () => { ell(15 * k, 0, 13 * k, 5.6 * k); fill('#2a2c50'); ink(c, 0.95, 1.2); seg(6 * k, 0, 20 * k, 0, c, 0.4, 0.6); }); } ell(fx, fy, 8 * k, 7.4 * k); fill('#4a3c1a'); ink(GOLD, 0.95, 1.2); for (let m = 0; m < 7; m++) mote(fx + Math.cos(m * 0.9) * 4.6 * k, fy + Math.sin(m * 0.9) * 4.2 * k, 1.1, GOLD, 0.95); glow(fx, fy, 28, 28, c, 0.25 + 0.1 * got); };
      for (let n = 0; n < 14; n++) { const X = n < 6 ? 20 - n * 74 : 384 + (n - 6) * 60; flower(X, 186 + RND[n][0] * 30, [PINK, AQUA, VIO][n % 3], 0.8, 0); }
      FL.forEach(([fx, fy, c], n) => flower(fx, fy, c, 1.25, leg >= n ? 1 : 0));
      for (let n = 0; n <= leg; n++) { const p0 = STOP[n], p1 = STOP[Math.min(3, n + 1)], P = Array.from({ length: 22 }, (_, m) => { const q = m / 21; return [lerp(p0[0], p1[0], q), lerp(p0[1], p1[1], q) - Math.sin(Math.PI * q) * 38]; }); if (n < 3) dash([2, 4], () => { path(n < leg ? P : part(P, move)); ink(GOLD, 0.7, 1); }); }
      at(x, y, -0.12, () => { const w = Math.sin(now * 38) * 0.35; glow(0, 0, 26, 22, GOLD, 0.4); for (const e of [0, 1]) { ell(-2 - e * 6, -12, 5, 11, -0.5 - e * 0.5 + w); fill('rgba(206,222,255,0.28)'); ink(LAMP, 0.9, 0.9); } ell(-4, 0, 12, 7.4); fill('#4a3c1a'); ink(GOLD, 1, 1.4); for (const o of [-9, -4, 1]) seg(o, -6, o - 1, 6, GOLD, 0.95, 2); ell(10, -1, 5, 4.6); fill('#4a3c1a'); ink(GOLD, 1, 1.2); path(curve(12, -5, 15, -12, 20, -11, 5)); ink(GOLD, 0.9, 0.9); path(curve(10, -5, 11, -13, 16, -14, 5)); ink(GOLD, 0.9, 0.9); for (let m = 0; m < Math.min(3, leg + (t > 0.3 ? 1 : 0)); m++) mote(-8 + m * 6, 10, 2.8, '255,214,120', 1); });
    },
    // 6：台子上坐着一个名声很大的人，礼物堆成山，头上撑着伞，四周围满了人。一阵风，人、礼物、伞全成了灰，只剩空空的虚线
    fame({ s, now }) {
      const gone = ramp(s, 2.6, 6.8), gy = 224, X = 200, col = (n) => ramp(gone * 1.5 - (n % 9) * 0.055, 0, 0.5);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy);
      const thing = (n, x, y, w, h, draw) => { const q = col(n); fade(Math.max(0.3, 1 - q), draw); for (let m = 0; m < 5; m++) { const u = ramp(q, m * 0.1, 0.6 + m * 0.1); if (u > 0 && u < 1) mote(x + (RND[n * 5 + m][0] - 0.5) * w + u * 70, y - RND[n * 5 + m][1] * h - u * 34, 1.6, GOLD, 1 - u); } };
      g.beginPath(); g.rect(X - 34, gy - 26, 68, 26); fill(WALL); ink(PALE, 0.9, 1.2); for (let m = 1; m < 4; m++) seg(X - 33, gy - 26 + m * 6.5, X + 33, gy - 26 + m * 6.5, PALE, 0.2, 0.6);
      thing(3, X + 22, gy - 26, 60, 92, () => parasol(X + 20, gy - 118, 40, gy - 26));
      thing(0, X - 64, gy, 42, 50, () => { bale(X - 74, gy, 30, 20); bale(X - 50, gy, 24, 18); bale(X - 62, gy - 19, 26, 16); });
      thing(1, X - 106, gy, 34, 38, () => { jar(X - 114, gy, 36); jar(X - 94, gy, 28); });
      thing(2, X + 62, gy, 40, 44, () => { jar(X + 52, gy, 34); jar(X + 76, gy, 40); });
      thing(4, X + 112, gy, 40, 30, () => { bowl(X + 102, gy - 9, 1.6, 1); bowl(X + 126, gy - 9, 1.6, 1); jewel(X + 114, gy - 26, 9, AQUA); jewel(X + 98, gy - 24, 6, PINK); });
      { const q = col(5); fade(1 - q, () => { glow(X - 4, gy - 40, 40, 40, GOLD, 0.35); garland(X - 24, gy - 50, X + 14, gy - 50, 26); pt(X - 5, gy - 40, 5, LAMP, 1, now); }); if (q > 0.1) dash([2, 3], () => ring(X - 5, gy - 40, 6, PALE, 0.7 * q, 1)); }
      for (let n = 0; n < 34; n++) { const a = RND[n + 60], x = L + 20 + n * 36 + a[0] * 14, y = gy + 13 + a[1] * 26, q = col(n + 2); pt(x, y + q * 3, 2.8, n % 4 ? LAMP : ORA, 0.95 * (1 - q), now + n); if (q > 0.1) dash([1.5, 2.5], () => ring(x, y, 4, PALE, 0.5 * q, 0.8)); if (q < 0.4) thread(x, y - 3, X - 5, gy - 40, 1, GOLD, 0.16 * (1 - q * 2.5), 0.6, 20); }
      for (let n = 0; n < 9; n++) { const u = mod(now * 0.14 + n / 9, 1), y = 80 + n * 15, x = L + u * (R - L); path(curve(x - 60, y, x, y - 9, x + 60, y + 3, 10)); ink(PALE, 0.35 * gone * Math.sin(Math.PI * u), 0.8); }
    },
    // 7：树林里，大树底下一点金光、一只泥钵，破衣挂在树枝上；旁边是没人的神庙和山洞。贼从这里走过，看了一眼，什么也没拿就走了
    trees({ s, now }) {
      const gy = 216, X = 214, go = ramp(s, 0.6, 7), tx = lerp(400, 26, go), pause = Math.abs(tx - 262) < 40;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); wood(gy + 1, 30, 350, now, 0.6);
      // 神庙：方石柱、平顶
      g.beginPath(); g.rect(40, gy - 52, 78, 52); fill(WALL); ink(PALE, 0.85, 1.1); g.beginPath(); g.rect(34, gy - 60, 90, 8); fill('#1f2c4d'); ink(PALE, 0.9, 1.1); g.beginPath(); g.rect(66, gy - 40, 26, 40); fill('#080c18'); ink(PALE, 0.8, 1); for (const e of [48, 58, 100, 110]) seg(e, gy - 51, e, gy, PALE, 0.4, 0.8); for (let m = 0; m < 3; m++) seg(60 - m * 3, gy + 2 + m * 3, 98 + m * 3, gy + 2 + m * 3, PALE, 0.6, 0.9);
      // 山洞
      path([[296, gy], [302, gy - 34], [320, gy - 58], [348, gy - 72], [384, gy - 60], [412, gy - 30], [420, gy]]); g.closePath(); fill('#18233f'); ink(PALE, 0.85, 1.2); for (const [a, b, c, d] of [[312, 44, 322, 26], [350, 68, 344, 52], [388, 52, 396, 30]]) seg(a, gy - b, c, gy - d, PALE, 0.3, 0.7); g.beginPath(); g.moveTo(336, gy); g.quadraticCurveTo(336, gy - 38, 356, gy - 38); g.quadraticCurveTo(378, gy - 38, 378, gy); g.closePath(); fill('#080c18'); ink(PALE, 0.7, 1);
      tree(200, gy + 3, 150, 1, now);
      // 破衣：一块长布搭在枝上
      seg(206, gy - 72, 250, gy - 80, PALE, 0.9, 2.2); { const w = Math.sin(now * 1.2) * 2; path([[222, gy - 75], [244, gy - 79], [246 + w, gy - 46], [240 + w, gy - 51], [235 + w, gy - 43], [229 + w, gy - 50], [224 + w, gy - 44]]); g.closePath(); fill('#4a3a28'); ink(SAFF, 0.95, 1.1); g.beginPath(); g.rect(228, gy - 66, 6, 6); ink(SAFF, 0.8, 0.8); seg(238, gy - 62, 243, gy - 57, SAFF, 0.7, 0.8); }
      bowl(X + 24, gy + 7, 1.5, 0); me(X, gy + 2, now, 1, 5); glow(X, gy, 34, 24, GOLD, 0.3);
      dash([2, 5], () => seg(tx + 8, gy + 34, 420, gy + 34, VIO, 0.6, 1)); pt(tx, gy + 27 - Math.abs(Math.sin(now * 5)) * 1.5, 4.2, VIO, 0.9, now); ell(tx, gy + 36, 12, 2.6); ink(VIO, 0.5, 0.8); if (pause) look(tx, gy + 25, X + 24, gy + 4, now);
    },
    // 8：坟场，地上一副骨架。他站在旁边，用虚线把自己的身体照着比了比，一模一样。豺狼凑过来，掉头走了；骨头一块一块各自散开
    bones({ s, now }) {
      const gy = 214, same = ramp(s, 0.6, 2.4), open = ramp(s, 3.6, 7), j = ramp(s, 0.4, 2.8), back = ramp(s, 3, 6.4), jx = lerp(lerp(-30, 52, j), -40, back);
      sky(0.8); hills(gy - 2, L, R, 0.4); ground(gy);
      for (let n = 0; n < 9; n++) { const x = n < 4 ? -70 - n * 92 : 420 + (n - 4) * 88; frame(x, gy + 14 + RND[n][0] * 18, 0.75, RND[n][1] * 0.8, 0.55); }
      for (const [x, h] of [[24, 40], [388, 46]]) { seg(x, gy, x + 3, gy - h, PALE, 0.7, 1.6); seg(x + 2, gy - h * 0.55, x + 15, gy - h * 0.85, PALE, 0.7, 1); seg(x + 3, gy - h * 0.7, x - 10, gy - h * 0.95, PALE, 0.7, 1); }
      frame(180, gy + 20, 1.25, open); for (let n = 0; n < 3; n++) { path(curve(96 + n * 9, gy + 4, 90 + n * 9 + 5 * Math.sin(now + n), gy - 9, 97 + n * 9, gy - 24, 8)); ink('150,170,110', 0.45 * (1 - 0.4 * open), 1); }
      jackal(jx, gy + 22, 1.05, back > 0.02 ? -1 : 1, now * 6 * (j < 1 || back > 0.02 ? 1 : 0));
      // 他自己的身体：虚线的同一副
      dash([3, 3], () => { at(180, gy - 52, 0, () => { g.scale(1.25, 1.25); for (let m = 0; m < 11; m++) { ell((m - 5) * 5.4, -3, 2.4, 1.9); ink(GOLD, 0.95 * same, 1.1); } for (let m = 0; m < 6; m++) { const u = m - 3.4, o = 0; g.beginPath(); g.moveTo(-6 + u * 6 + o, -4); g.quadraticCurveTo(-12 + u * 6 + o, -23 + Math.abs(u) * 1.4, 1 + u * 6 + o, -21 + Math.abs(u) * 1.6); ink(GOLD, 0.95 * same, 1.3); } seg(29, -5, 51, -11, GOLD, 0.95 * same, 1.6); seg(48, -5, 68, 1, GOLD, 0.95 * same, 1.6); }); });
      thread(330, gy - 2, 270, gy - 58, same, GOLD, 0.8, 1.1, 10); for (const e of [-40, 0, 40]) dash([2, 4], () => seg(180 + e, gy - 44, 180 + e, gy - 14, GOLD, 0.55 * same * (1 - open), 0.9)); me(334, gy + 8, now);
    },
    // 9：一条长路，隔一段一间过夜的草屋。他傍晚走进一间，月亮过去，天亮又上路，往下一间去；走过的那间灯灭了
    inn({ s, now }) {
      const gy = 206, H = (n) => 70 + n * 140, inn1 = ramp(s, 0.2, 2.2), leave = ramp(s, 5, 7.8), night = ramp(s, 1.6, 2.8), day = ramp(s, 4.4, 6), X = lerp(lerp(96, 210, inn1), 286, leave), Y = gy + 27 - 20 * ramp(s, 1.4, 2.2) * (1 - ramp(s, 5, 5.6));
      sky(1); { const t = ramp(s, 2, 5.4); if (night > 0.02 && day < 0.98) moon(lerp(90, 316, t), 96 - Math.sin(Math.PI * t) * 46, night * (1 - day)); } dawn(day * 0.8); hills(gy - 2, L, R, 0.6);
      ground(gy); glow(560, gy, 330 * day, 60 * day, '255,226,158', 0.5 * day);
      g.fillStyle = '#26345c'; g.fillRect(L, gy + 24, R - L, 22); seg(L, gy + 24, R, gy + 24, PALE, 0.7, 0.9); seg(L, gy + 46, R, gy + 46, PALE, 0.7, 0.9); for (let n = 0; n < 90; n++) mote(L + n * 13.8 + RND[n][0] * 9, gy + 27 + RND[n][1] * 16, 0.7 + RND[n][2] * 0.8, PALE, 0.45);
      for (let n = -3; n < 6; n++) { const past = n < 1 || (n === 1 && leave > 0.2); hut(H(n), gy + 14, 1.05, past ? '70,84,124' : ORA, now + n); palm(H(n) + 58, gy + 8, 46 + (n & 1) * 8); path([[H(n) - 6, gy + 14], [H(n) - 9, gy + 24], [H(n) + 9, gy + 24], [H(n) + 6, gy + 14]]); g.closePath(); fill('#26345c'); }
      dash([3, 5], () => { seg(L, gy + 30, H(1) - 4, gy + 30, GOLD, 0.6, 1.2); if (leave > 0.05) seg(H(1) + 4, gy + 30, X, gy + 30, GOLD, 0.6, 1.2); }); glow(X, Y, 24, 24, GOLD, 0.5); pt(X, Y, 5, GOLD, 1, now);
    },
    // 10：四个人用竹架把盖着布、放着花的身体抬出家门，后面跟着哭的人；右边树林里，他早就坐在树下了
    bier({ s, now }) {
      const gy = 214, go = ramp(s, 0.4, 7), bx = lerp(34, 158, go), by = gy - 8, st = (n) => Math.abs(Math.sin(now * 3 + n)) * 1.5;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); hut(-14, gy + 2, 1.3, ORA, now); hut(-150, gy + 2, 0.9, ORA, now); palm(-90, gy, 50); hut(-300, gy + 2, 0.9, ORA, now + 2);
      for (let x = 366, n = 0; x < R; x += 44, n++) tree(x, gy + 3 + RND[n][0] * 6, 76 + RND[n][1] * 36, 0.8, now); tree(322, gy + 2, 132, 1, now);
      for (const e of [-1, 1]) for (const o of [0, 1]) { const x = bx + e * 45 + o * 5, y = gy + 15 + o * 11 - st(e + o * 2); seg(x, y - 3, x, by - 2 + o * 4, LAMP, 0.85, 1.3); }
      for (const o of [0, 5]) seg(bx - 56, by + o - 1, bx + 58, by + o - 1, BONE, 0.95, 2.2); for (let m = -4; m <= 4; m++) seg(bx + m * 11, by - 1, bx + m * 11 + 2, by + 4, BONE, 0.8, 1);
      g.beginPath(); g.moveTo(bx - 42, by - 1); g.quadraticCurveTo(bx - 40, by - 13, bx - 22, by - 12); g.quadraticCurveTo(bx - 4, by - 20, bx + 16, by - 13); g.quadraticCurveTo(bx + 34, by - 17, bx + 43, by - 1); g.closePath(); fill('#3a4468'); ink(LAMP, 0.95, 1.2); for (let m = 0; m < 6; m++) path(curve(bx - 32 + m * 12, by - 11, bx - 29 + m * 12, by - 6, bx - 33 + m * 12, by - 2, 5)), ink(LAMP, 0.35, 0.7); for (let m = 0; m < 6; m++) bloom(bx - 30 + m * 12, by - 14 - (m % 2) * 2, 1.8, m % 2 ? ORA : PINK, 1, m);
      for (const e of [-1, 1]) for (const o of [0, 1]) pt(bx + e * 45 + o * 5, gy + 15 + o * 11 - st(e + o * 2), 4, LAMP, 1, now + e + o);
      for (let n = 0; n < 7; n++) { const x = bx - 78 - n * 21 + RND[n][0] * 8, y = gy + 14 + RND[n][1] * 20; pt(x, y, 3, n % 3 ? LAMP : ORA, 0.9, now + n); for (let m = 0; m < 2; m++) { const u = mod(now * 0.5 + n * 0.3 + m / 2, 1); mote(x + (m ? 3 : -3), y + 4 + u * 9, 1.1, AQUA, 1 - u); } }
      glow(312, gy, 36, 26, GOLD, 0.35); me(312, gy + 4, now, 1, 5);
    },
    // 11：他（发红的光）在断崖这边，传话的人来回跑，把他的首饰一件件送到对面那扇窗前；他自己越走越靠近崖边，身边的钱堆空了
    plea({ s, now }) {
      const gy = 202, X = lerp(66, 128, ramp(s, 1, 6.4)), n0 = 7, sent = ramp(s, 0.6, 6.4) * n0;
      sky(0.9); hills(gy - 2, L, R, 0.45); ground(gy); hut(-190, gy + 2, 0.8, ORA, now); palm(-90, gy, 44); palm(-300, gy, 38);
      // 断崖
      path([[144, gy], [150, gy + 26], [143, gy + 52], [152, gy + 90], [152, 500], [214, 500], [214, gy + 90], [222, gy + 58], [214, gy + 28], [220, gy]]); g.closePath(); fill('#050812'); path([[144, gy], [150, gy + 26], [143, gy + 52], [152, gy + 90]]); ink(PALE, 0.95, 1.4); path([[220, gy], [214, gy + 28], [222, gy + 58], [214, gy + 90]]); ink(PALE, 0.95, 1.4); glow(182, gy + 74, 32, 44, RED, 0.35); seg(145, gy, 219, gy, '5,8,18', 1, 2.4);
      // 对面的房子和窗里的人：一块面纱
      g.beginPath(); g.rect(262, gy - 86, 104, 86); fill(WALL); ink(PALE, 0.9, 1.2); g.beginPath(); g.rect(254, gy - 95, 120, 9); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let m = 1; m < 7; m++) seg(263, gy - 86 + m * 12, 365, gy - 86 + m * 12, PALE, 0.12, 0.6); g.beginPath(); g.rect(290, gy - 70, 34, 38); fill('#0b0f20'); ink(GOLD, 0.95, 1.3); glow(307, gy - 52, 30, 30, ORA, 0.5); pt(307, gy - 54, 4.4, ORA, 0.9, now); { const w = Math.sin(now * 1.3) * 1.5; path([[292, gy - 69], [322, gy - 69], [320 + w, gy - 35], [312 + w, gy - 39], [303 + w, gy - 34], [294 + w, gy - 38]]); g.closePath(); fill('rgba(236,150,170,0.32)'); ink(PINK, 0.85, 1); for (let m = 1; m < 4; m++) seg(292 + m * 7.5, gy - 68, 292 + m * 7 + w, gy - 38, PINK, 0.4, 0.6); }
      // 钱堆：送走一件少一件
      for (let m = 0; m < n0; m++) { const here = m >= sent, x = 22 + (m % 4) * 13 + (m > 3 ? 7 : 0), y = gy - 7 - (m > 3 ? 13 : 0); if (here) jewel(x, y, 6.4, [GOLD, AQUA, PINK][m % 3]); else if (m < Math.floor(sent) || sent >= n0) jewel(258 + m * 13, gy - 6, 5, [GOLD, AQUA, PINK][m % 3], 0.9); }
      const path1 = curve(100, gy - 22, 182, gy - 94, 270, gy - 50, 24); dash([3, 4], () => { path(path1); ink(ORA, 0.55, 1); });
      for (let n = 0; n < 2; n++) { const u = mod(now * 0.16 + n / 2, 1), out = u < 0.5, t = ease(out ? u * 2 : 2 - u * 2), [x, y] = path1[Math.min(24, Math.floor(t * 24.9))]; pt(x, y, 3.8, LAMP, 1, now + n); if (out) jewel(x + 7, y - 6, 4, GOLD); }
      glow(X, gy - 7, 22, 22, RED, 0.55); shout(X, gy - 7, 0.4, 34, SAFF); me(X, gy - 7, now); 
    },
    // 12：坟场上，两只秃鹫从两边扯开那块面纱，底下是一堆骨头。他掉头往后逃
    veil({ s, now }) {
      const gy = 224, up = ramp(s, 1, 4.4), run = ramp(s, 3.6, 6.8), X = 172, mx = lerp(262, 356, run), tug = Math.sin(now * 3) * 2;
      sky(0.8); hills(gy - 2, L, R, 0.4); ground(gy); for (let n = 0; n < 8; n++) frame(n < 4 ? -90 - n * 92 : 450 + (n - 4) * 92, gy + 14 + RND[n][0] * 14, 0.7, RND[n][1] * 0.8, 0.5);
      glow(X, gy - 14, 100, 46, PINK, 0.3 * (1 - up)); frame(X - 6, gy + 6, 1.35, 0, 1);
      const lx = lerp(X - 66, X - 84, up), rx = lerp(X + 72, X + 78, up), edge = (e) => { const T = e < 0 ? lx : rx, m = lerp(X + 3, T - e * 17, up); g.beginPath(); g.moveTo(m, lerp(gy - 46, gy - 34, up)); g.quadraticCurveTo(lerp((m + T) / 2, T, 0.5), lerp(gy - 48, gy - 42, up) + tug * e * up, T + e * 4 * up, lerp(gy + 8, gy - 20, up)); g.lineTo(T - e * 2, gy + 10); g.quadraticCurveTo((T + m) / 2, gy + 5, m, gy + 9); g.closePath(); fill(`rgba(120,70,100,${0.96 - 0.3 * up})`); ink(PINK, 0.95, 1.3); for (let q = 1; q < 4; q++) path(curve(lerp(m, T, q / 4), lerp(gy - 40, gy - 30, up), lerp(m, T, q / 4) + 4, gy - 16, lerp(m, T, q / 4), gy + 6, 6)), ink(PINK, 0.5, 0.7); };
      edge(-1); edge(1); garland(lerp(X - 50, X - 78, up), lerp(gy - 22, gy + 9, up), lerp(X + 54, X - 34, up), lerp(gy - 22, gy + 14, up), lerp(24, 6, up), 12);
      vulture(X - 112, gy + 8, 1.35, 1, 0.35 + 0.1 * Math.sin(now * 3)); vulture(X + 112, gy + 8, 1.35, -1, 0.35 + 0.1 * Math.cos(now * 3));
      dash([3, 5], () => seg(262, gy + 32, mx, gy + 32, GOLD, 0.7, 1.2)); for (let m = 0; m < 3; m++) seg(mx - 14 - m * 7, gy + 18 + m * 5, mx - 26 - m * 7, gy + 18 + m * 5, GOLD, 0.6 * Math.sin(Math.PI * run), 1); me(mx, gy + 23, now);
    },
    // 13：一只抹得光滑、挂着花环的身子，外面那层泥一块块掉下来，里面是用筋捆起来的骨头笼子，空的
    cage({ s, now }) {
      const X = 200, gy = 234, H = 142, off = ramp(s, 1, 6.6), w = (u) => 20 + 36 * Math.sin(Math.PI * cl(0.12 + u * 0.8)) ** 1.2;
      sky(0.8); hills(gy - 2, L, R, 0.4); ground(gy); for (let n = 0; n < 8; n++) frame(n < 4 ? -60 - n * 100 : 460 + (n - 4) * 92, gy + 12 + RND[n][0] * 10, 0.7, RND[n][1] * 0.8, 0.45);
      glow(X, gy - 70, 120, 110, GOLD, 0.14); ell(X, gy + 3, 52, 8); fill('rgba(5,8,18,0.7)');
      for (const e of [-1, 1]) for (let m = 0; m < 4; m++) { const P = Array.from({ length: 17 }, (_, q) => { const u = q / 16; return [X + e * w(u) * [0.2, 0.55, 0.83, 1][m], gy - u * H]; }); path(P); ink(BONE, 0.95 - m * 0.07, 3); for (const y of [P[0], P[16]]) mote(y[0], y[1], 2.8, BONE, 0.95); }
      for (const u of [0.12, 0.34, 0.56, 0.78, 0.93]) { const y = gy - u * H; for (const o of [0, 3]) { g.beginPath(); g.ellipse(X, y + o, w(u) + 2, 5, 0, 0, Math.PI); ink(RED, 0.95, 1.5); } mote(X + 12, y + 5, 2.8, RED, 0.95); seg(X + 12, y + 6, X + 17, y + 13, RED, 0.9, 1.2); }
      // 外面那层泥：一格一格掉
      for (let r = 0; r < 9; r++) for (let c = 0; c < 6; c++) { const a = RND[r * 6 + c + 120], q = ramp(off * 1.75 - a[0] * 0.8, 0, 0.5), u0 = r / 9, u1 = (r + 1) / 9; const drop = q * q * (gy - (gy - u0 * H) + 6), x0 = (u, k) => X + w(u) * 1.1 * Math.sin(lerp(-Math.PI / 2, Math.PI / 2, k)); const P = [[x0(u0, c / 6), gy - u0 * H], [x0(u0, (c + 1) / 6), gy - u0 * H], [x0(u1, (c + 1) / 6), gy - u1 * H], [x0(u1, c / 6), gy - u1 * H]].map(([x, y]) => [x + (a[1] - 0.5) * 50 * q, y + drop]); const land = q > 0.97; if (land) { path([[P[0][0], gy + 6 + a[2] * 6], [P[1][0], gy + 7 + a[2] * 6], [(P[0][0] + P[1][0]) / 2, gy + 1 + a[2] * 6]]); } else path(P); g.closePath(); fill(q > 0.02 ? '#5a3f48' : '#6a4a52'); if (q > 0.02) ink(PINK, 0.8, 0.8); }
      fade(1 - ramp(off, 0.1, 0.35), () => { const P = (e) => Array.from({ length: 17 }, (_, q) => [X + e * w(q / 16) * 1.1, gy - (q / 16) * H]); path([...P(-1), ...P(1).reverse()]); g.closePath(); ink(PINK, 0.95, 1.6); garland(X - 40, gy - 108, X + 40, gy - 108, 74, 16); });
    },
    // 14：太阳底下，池里一朵莲花慢慢开了。那颗入迷的心背对着它，贴在一只封着口、往外漏脏水的旧笼子上
    lotusSun({ s, now }) {
      const gy = 216, open = ramp(s, 0.5, 4.6), X = 134;
      sky(0.4); dawn(0.9); glow(X, 62, 90, 90, '255,226,158', 0.7); ell(X, 62, 17, 17); fill('#f4dfa6'); for (let m = 0; m < 16; m++) { const t = (m / 16) * TAU + now * 0.05; seg(X + Math.cos(t) * 24, 62 + Math.sin(t) * 24, X + Math.cos(t) * (32 + (m % 2) * 6), 62 + Math.sin(t) * (32 + (m % 2) * 6), '255,232,170', 0.8, 1.2); }
      hills(gy - 2, L, R, 0.5); ground(gy); ell(X - 70, gy + 36, 230, 34); fill('#24507a'); ink(AQUA, 0.9, 1.2); for (let m = 0; m < 9; m++) seg(-60 + m * 30 + Math.sin(now + m) * 4, gy + 14 + (m % 4) * 11, -34 + m * 30 + Math.sin(now + m) * 4, gy + 14 + (m % 4) * 11, AQUA, 0.4, 0.8);
      for (const [x, y, k] of [[-90, 30, 0.7], [-20, 46, 0.7], [40, 26, 0.6], [212, 30, 0.6]]) { ell(x, gy + y, 22 * k, 6 * k); fill('#1d4a4a'); ink(LEAF, 0.9, 0.9); lotus(x + 5, gy + y - 1, 0.7, PINK, '#5a3560'); }
      for (const [dx, r] of [[-34, 24], [36, 26]]) { ell(X + dx, gy + 26, r, 7); fill('#1d4a4a'); ink(LEAF, 0.95, 1); }
      glow(X, gy - 6, 70 * open, 60 * open, PINK, 0.5 * open); for (const n of [-3, 3, -2, 2, -1, 1, 0]) { const bx = X + n * 3, r = n * lerp(0.05, 0.36, open), l = 58 - Math.abs(n) * 4; at(bx, gy + 22, r, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-17, -l * 0.35, -12, -l * 0.8, 0, -l); g.bezierCurveTo(12, -l * 0.8, 17, -l * 0.35, 0, 0); g.closePath(); fill(n % 2 ? '#7c4a78' : '#8a567f'); ink(PINK, 1, 1.3); seg(0, -4, 0, -l * 0.75, PINK, 0.45, 0.7); }); }
      // 脏笼子和贴着它的心
      const cx = 308, cy = gy + 6; g.beginPath(); g.moveTo(cx - 13, cy - 62); g.bezierCurveTo(cx - 40, cy - 50, cx - 34, cy - 6, cx - 15, cy); g.lineTo(cx + 15, cy); g.bezierCurveTo(cx + 34, cy - 6, cx + 40, cy - 50, cx + 13, cy - 62); g.closePath(); fill('#2c2620'); ink(BONE, 0.95, 1.4); for (let m = -2; m <= 2; m++) path(curve(cx + m * 5.5, cy - 61, cx + m * 16, cy - 32, cx + m * 7, cy - 1, 10)), ink(BONE, 0.7, 1.6); for (const y of [-46, -30, -14]) { g.beginPath(); g.ellipse(cx, cy + y, 29 - Math.abs(y + 30) * 0.2, 4, 0, 0, Math.PI); ink(RED, 0.85, 1.1); } ell(cx, cy - 62, 14, 4); fill('#4a3a30'); ink(BONE, 0.9, 1);
      for (const [a, b, c, d] of [[-0.95, -0.35, 8, 25], [0.05, 0.6, 20, 40], [-0.5, 0.1, 40, 56], [0.55, 0.98, 38, 55]]) { const w = (h) => 34 - Math.abs(h - 32) * 0.45; path([[cx + a * w(c), cy - c], [cx + b * w(c), cy - c + 2], [cx + b * w(d), cy - d], [cx + (a + 0.12) * w(d), cy - d + 2]]); g.closePath(); fill('#6a4a52'); ink(PINK, 0.9, 1); } garland(cx - 24, cy - 52, cx + 24, cy - 52, 30, 11); ell(cx + 2, cy + 5, 37, 6); fill('rgba(110,94,50,0.95)'); ink('176,160,90', 0.8, 1); for (let m = 0; m < 3; m++) { const q = mod(now * 0.25 + m / 3, 1); path(curve(cx - 14 + m * 14, cy - 66 - q * 14, cx - 8 + m * 14, cy - 78 - q * 14, cx - 14 + m * 14, cy - 88 - q * 14, 6)); ink('176,160,90', 0.7 * (1 - q), 1.1); }
      glow(cx - 40, cy - 32, 22, 22, RED, 0.7); orb(cx - 41, cy - 32, 11, now); pt(cx - 41, cy - 32, 3.4, RED, 1, now);
    },
    // 15：左边坟场，几副骨架躺着不动，他躲开；右边村子里的人来来往往，每点光底下也都是一副会走的骨架，他高高兴兴走进去
    village({ s, now }) {
      const gy = 212, go = ramp(s, 1.4, 6), X = lerp(116, 236, go);
      sky(0.95); hills(gy - 2, L, R, 0.45); ground(gy); for (let n = 0; n < 5; n++) frame(44 - n * 96, gy + 22 + (n % 2) * 8, 0.85, 0.15, 0.95);
      for (const y of [4, 24, 44]) { seg(140, gy + y, 140, gy + y - 17, PALE, 0.9, 2.4); } for (const y of [10, 16]) seg(140, gy + 4 - y, 140, gy + 44 - y, PALE, 0.7, 1);
      for (const [x, k] of [[196, 0.95], [286, 1.1], [382, 0.95], [480, 1], [590, 0.9], [700, 1]]) hut(x, gy + 1, k, ORA, now + x);
      for (let n = 0; n < 13; n++) { const a = RND[n + 200], base = 186 + n * 48 + a[0] * 10, x = base + Math.sin(now * 0.35 + n * 2) * 15, y = gy + 26 + (n % 2) * 19; if (base > R) continue; walker(x, y, 1.05, n % 4 === 1 ? ORA : LAMP, now + n, now * 4 + n * 2); }
      glow(X, gy + 22, 22, 22, GOLD, 0.4 * go); dash([2, 4], () => seg(112, gy + 32, X, gy + 32, GOLD, 0.6, 1)); me(X, gy + 23, now); if (go < 0.4) for (let m = 0; m < 3; m++) seg(100 - m * 3, gy + 14 + m * 6, 92 - m * 3, gy + 14 + m * 6, RED, 0.8 * (1 - go * 2.5), 1.2);
    },
    // 16：大军扛着矛和旗往右走，越走越远；其中一个人身上一根线一直连着左边家里的两点光。月亮圆了又圆，线越拉越细
    army({ s, now }) {
      const gy = 208, go = ramp(s, 0.3, 7), off = go * 96, yr = mod(ramp(s, 0.6, 6.8) * 3.35, 1);
      sky(1); moon(60 + yr * 280, 96 - Math.sin(Math.PI * yr) * 40, Math.sin(Math.PI * yr) ** 0.5); hills(gy - 2, L, R, 0.5); ground(gy); hut(36, gy + 4, 1.05, ORA, now); palm(-12, gy, 46); palm(-140, gy, 40); hut(-230, gy + 2, 0.7, ORA, now);
      const F = [178 + off, gy + 18]; for (let row = 0; row < 3; row++) for (let n = 0; n < 24; n++) { const x = 160 + off + n * 21 + row * 7, y = gy + 8 + row * 13 - Math.abs(Math.sin(now * 4 + n + row)) * 1.6; if (row === 1 && n === 0) continue; if (x > R) continue; seg(x + 4, y + 5, x + 4, y - 24, PALE, 0.8, 1); path([[x + 1.6, y - 24], [x + 4, y - 31], [x + 6.4, y - 24]]); g.closePath(); fill(`rgba(${LAMP},0.95)`); pt(x, y, 2.6, LAMP, 0.9, now + n); }
      for (const n of [0, 1, 2]) { const x = 226 + off + n * 150; seg(x, gy + 6, x, gy - 58, GOLD, 0.95, 1.6); const w = Math.sin(now * 3 + n) * 3; path([[x, gy - 58], [x - 30, gy - 50 + w], [x, gy - 40]]); g.closePath(); fill('rgba(226,104,80,0.6)'); ink(RED, 1, 1); }
      horse(258 + off, gy + 6, 0.62, now * 6); pt(F[0], F[1], 4.4, ORA, 1, now); seg(F[0] + 5, F[1] + 5, F[0] + 5, F[1] - 24, PALE, 0.9, 1);
      { const P = curve(66, gy + 18, (66 + F[0]) / 2, gy + 42, F[0], F[1], 24); dash([4, 2 + go * 5], () => { path(P); ink(ORA, 0.95 - 0.3 * go, 1.8 - go); }); }
      pt(62, gy + 16, 4, PINK, 1, now); pt(50, gy + 22, 2.8, ORA, 1, now + 1); glow(57, gy + 18, 26, 20, ORA, 0.35);
    },
    // 17：一头牛拉着堆得高高的车，路边有一丛草；它低头叼到一小口，车还压在后面，马上又被拖着往前走
    ox({ s, now }) {
      const gy = 222, dip = ramp(s, 1.6, 3) * (1 - ramp(s, 4.2, 5.4)), roll = s < 1.6 ? s : s < 4.6 ? 1.6 : 1.6 + (s - 4.6), sc = roll * 20, t = roll * 6, by = Math.sin(t * 1.3) * 0.8;
      sky(1); hills(gy - 2, L, R, 0.5); for (let n = -2; n < 7; n++) palm(mod(n * 150 - sc * 0.4 + 400, 1240) + L, gy - 1, 40 + (n & 1) * 8, 0.5); ground(gy);
      g.fillStyle = '#26345c'; g.fillRect(L, gy + 2, R - L, 17); seg(L, gy + 19, R, gy + 19, PALE, 0.6, 0.9);
      const tuft = (x, y, k, q = 1) => { for (let m = -4; m <= 4; m++) path(curve(x + m * 1.8 * k, y, x + m * 2.4 * k, y - 8 * k, x + m * 4 * k + Math.sin(now + m) * 1, y - (15 - Math.abs(m) * 1.6) * k * q, 6)), ink(LEAF, 0.95, 1.4); };
      for (let n = 0; n < 9; n++) { const x = mod(n * 141 + 60 - sc, 1240) + L; if (Math.abs(x - 340) > 80) tuft(x, gy + 34, 0.7); }
      // 车
      const cx = 116; g.beginPath(); g.rect(cx - 54, gy - 40 + by, 108, 8); fill(WALL); ink(PALE, 0.95, 1.3); for (let m = -3; m <= 3; m++) seg(cx + m * 16, gy - 40 + by, cx + m * 16, gy - 54 + by, PALE, 0.8, 1.3); bale(cx - 32, gy - 40 + by, 36, 26); bale(cx + 6, gy - 40 + by, 36, 28); bale(cx + 38, gy - 40 + by, 26, 22); bale(cx - 14, gy - 67 + by, 38, 24); bale(cx + 22, gy - 66 + by, 30, 20); bale(cx + 2, gy - 90 + by, 32, 18); jar(cx - 36, gy - 66 + by, 24);
      spokes(cx, gy - 16, 25, t * 0.32, GOLD, 1); seg(cx + 50, gy - 36 + by, 268, gy - 43, PALE, 0.95, 2.6);
      ox(246, gy + 8, 1.35, t, dip); seg(272, gy - 62, 280, gy - 38, GOLD, 0.95, 3);
      const eat = ramp(s, 3, 4); tuft(330 - Math.max(0, sc - 32), gy + 21, 0.95, 1 - 0.25 * eat); if (eat > 0.3) { const hx = lerp(318, 329, dip), hy = lerp(-46, 7, dip); for (let m = 0; m < 3; m++) seg(hx, gy + hy, hx + 6 + m, gy + hy + 6 - m * 4, LEAF, 1, 1.5); }
    },
    // 18：月光照着一块宫殿那么宽的平石板，四面是树，风没有声音。他在石板上来回走，心里的线一根根伸向远处的人家
    moonrock({ s, now }) {
      const gy = 196, X = 200 + Math.sin(now * 0.45) * 74, q = ramp(s, 1.6, 6);
      sky(1); moon(292, 58, 1); hills(gy - 6, L, R, 0.5); for (let n = 0; n < 18; n++) { const x = L + 30 + n * 72, y = gy - 5; hut(x, y + 2, 0.36, ORA, now + n); }
      ground(gy); for (const x of [-360, -290, -215, -150, -84, -20, 34, 372, 430, 492, 560, 630, 700, 770]) tree(x, gy + 6, 100 + (Math.abs(x) % 34), 0.9, now);
      glow(214, 226, 190, 30, LAMP, 0.3);
      path([[82, 208], [330, 208], [372, 246], [36, 246]]); g.closePath(); fill('#6a7eb2'); ink(LAMP, 0.95, 1.4); path([[36, 246], [372, 246], [368, 256], [42, 256]]); g.closePath(); fill('#22305a'); ink(LAMP, 0.7, 1); for (const [a, b, c, d] of [[120, 216, 176, 216], [220, 224, 300, 224], [80, 236, 150, 236], [250, 239, 330, 239]]) seg(a, b, c, d, LAMP, 0.45, 0.8);
      for (let n = 6; n < 11; n++) { const x = L + 30 + n * 72, P = curve(X, 220, (X + x) / 2, 190, x, gy - 8, 20); glow(x, gy - 10, 26 * q, 22 * q, GOLD, 0.6 * q); path(part(P, ramp(q * 1.4 - (n - 6) * 0.07, 0, 0.9))); ink(GOLD, 0.6 * cl(q * 3), 0.9); if (q > 0.9) flowing(P, now, '255,240,196', 0.9, 1.3, 2, 0.22, n * 0.2); }
      for (let n = 0; n < 5; n++) { const u = mod(now * 0.09 + n / 5, 1), x = lerp(-60, 460, u), y = 120 + n * 21; path(curve(x - 34, y, x, y - 7, x + 34, y + 2, 10)); ink(PALE, 0.5 * Math.sin(Math.PI * u), 0.8); }
      dash([2, 5], () => seg(126, 236, 274, 236, GOLD, 0.6, 1)); me(X, 226, now, 1, 5);
    },
    // 19：苦像红雨落在所有人身上，他只给自己撑了一小片草顶。后来他把草顶往两边铺开，把所有人都遮在底下
    roof({ s, now }) {
      const gy = 176, X = 200, wide = ramp(s, 2.8, 6), W = lerp(27, 640, wide), top = lerp(152, 112, wide);
      sky(0.8); hills(gy - 2, L, R, 0.45); ground(gy);
      const PPL = [[X, 214]]; for (let n = 0; n < 42; n++) { const a = RND[n + 260], x = L + 10 + n * 29.5 + a[0] * 12, y = 194 + a[1] * 58; if (Math.abs(x - X) > 34) PPL.push([x, y]); }
      PPL.slice(1).forEach(([x, y], n) => { const safe = ramp(wide * 1.05, Math.min(0.9, Math.abs(x - X) / 640), Math.min(0.95, Math.abs(x - X) / 640 + 0.1)); glow(x, y, 12, 12, RED, 0.6 * (1 - safe)); rage(x, y, 0.5 * (1 - safe)); pt(x, y, 3.2, LAMP, 0.7 + 0.3 * safe, now + n); ring(x, y, 7, GOLD, 0.7 * safe, 0.9); });
      const eave = (x) => top + 16 + ((x - X) / W) ** 2 * lerp(8, 26, wide);
      for (let n = 0; n < 130; n++) { const x = L + n * 9.6 + RND[n][0] * 6, v = mod(now * (0.5 + RND[n][1] * 0.25) + RND[n][2], 1), under = Math.abs(x - X) < W, end = under ? eave(x) - 12 : 262, y = -90 + v * 360; if (y > end) { if (under && y < end + 30) for (const e of [-1, 1]) seg(x, end, x + e * 5, end - 5, RED, 0.8, 1); continue; } seg(x + 2, y - 12, x, y, RED, 0.85, 1.4); }
      const P = []; for (let m = 0; m <= 24; m++) { const x = X - W + (m / 12) * W; P.push([x, top + ((x - X) / W) ** 2 * lerp(14, 34, wide)]); } path([...P, ...P.map(([x]) => [x, eave(x) + 3]).reverse()]); g.closePath(); fill('#4a3c1a'); ink(GOLD, 0.98, 1.6); const st = Math.max(5, W / 40); for (let x = X - W + 3; x < X + W; x += st) seg(x, top + ((x - X) / W) ** 2 * lerp(14, 34, wide) + 2, x + 1, eave(x) + 7, GOLD, 0.5, 0.8);
      for (let x = X - Math.floor(W / 74) * 74; x <= X + W; x += 74) { const e = W < 74 ? 0 : 1; if (e) seg(x + 37, eave(x + 37), x + 37, gy + 82, GOLD, 0.5 * wide, 1.4); } if (wide < 0.4) for (const e of [-1, 1]) seg(X + e * 20, eave(X + 20), X + e * 20, 224, GOLD, 0.95 * (1 - wide * 2.5), 1.6);
      me(X, 214, now, 1, 5);
    },
    // 20：星星连成的一只脚，踩着一根刺，红了一片；星星连成的一只手从旁边伸过来护住它。手和脚连着同一个心
    foot({ s, now }) {
      const FT = [[58, 2], [18, -3], [-16, 1], [-46, 1], [-64, -3], [-66, -11], [-52, -17], [-30, -23], [-6, -38], [14, -58], [18, -92], [56, -94], [57, -56], [68, -26], [70, -8]], HD = [[-52, -15], [-8, -18], [30, -26], [62, -26], [84, -20], [86, -14], [58, -13], [94, -9], [97, -2], [62, -1], [90, 6], [90, 13], [58, 11], [76, 19], [73, 25], [44, 22], [26, 26], [34, 42], [28, 48], [8, 38], [-10, 20], [-52, 17]];
      const come = ramp(s, 1.6, 4.6), calm = ramp(s, 4.4, 6.6), fx = 252, fy = 222, hx = lerp(40, 122, come), hy = lerp(120, 188, come), r = lerp(0.1, 0.42, come), OX = 176, OY = 52;
      sky(0.9); glow(fx - 18, fy, lerp(70, 26, calm), lerp(50, 20, calm), RED, 0.75 - 0.45 * calm); seg(L, fy + 24, R, fy + 24, PALE, 0.35, 0.8); path([[fx - 24, fy + 24], [fx - 17, fy - 9], [fx - 11, fy + 24]]); g.closePath(); fill('#3a1a20'); ink(RED, 1, 1.4);
      const wire = (P, c, a) => { path(P); g.closePath(); fill('rgba(20,32,62,0.82)'); ink(c, a, 1.5); P.forEach(([x, y], n) => { mote(x, y, n % 3 ? 1.7 : 2.5, '255,244,214', 0.95); if (n % 3 === 0) { seg(x - 5, y, x + 5, y, LAMP, 0.5, 0.5); seg(x, y - 5, x, y + 5, LAMP, 0.5, 0.5); } }); };
      const F = FT.map(([x, y]) => [fx + x, fy + y]), H = HD.map(([x, y]) => [hx + x * Math.cos(r) - y * Math.sin(r), hy + x * Math.sin(r) + y * Math.cos(r)]);
      const link = (x, y, c) => { const P = curve(x, y, (x + OX) / 2, (y + OY) / 2 - 6, OX, OY + 17, 18); dash([3, 4], () => { path(P); ink(GOLD, 0.75, 1.1); }); flowing(P, now, c, 1, 1.7, 3, 0.35); };
      link(fx + 37, fy - 94, calm < 0.6 ? RED : '255,240,196'); link((H[0][0] + H[21][0]) / 2, (H[0][1] + H[21][1]) / 2, '255,240,196'); orb(OX, OY, 16, now); mote(OX, OY, 3, GOLD, 1);
      wire(F, GOLD, 0.95); for (let m = 0; m < 4; m++) seg(fx - 52 + m * 6, fy - 14 - m * 1.6, fx - 55 + m * 6, fy - 5 - m * 1.4, GOLD, 0.6, 0.8);
      for (let m = 0; m < 6; m++) { const t = -2.6 + m * 0.42; seg(fx - 17 + Math.cos(t) * 14, fy - 2 + Math.sin(t) * 10, fx - 17 + Math.cos(t) * (23 + 3 * Math.sin(now * 4)), fy - 2 + Math.sin(t) * 18, RED, 0.95 * (1 - calm), 1.4); }
      wire(H, GOLD, 0.95); if (calm > 0) glow(fx - 24, fy - 6, 54 * calm, 36 * calm, GOLD, 0.5 * calm);
    },
    // 21：一个方方正正的队伍，外面一圈框、一面旗。他们各自走开，框里什么也没剩下：没有一个叫「军队」的东西。人人身上的那点红都一样，一起消掉
    ranks({ s, now }) {
      const gy = 142, part1 = ramp(s, 1.4, 4.6), heal = ramp(s, 4.8, 6.8), box = 1 - 0.55 * ramp(s, 3, 4.6), X = 200;
      sky(0.95); hills(gy - 2, L, R, 0.45); ground(gy); path([[116, 158], [284, 158], [304, 238], [96, 238]]); g.closePath(); fill('rgba(34,52,92,0.55)'); dash(part1 > 0.3 ? [4, 5] : [], () => { path([[116, 158], [284, 158], [304, 238], [96, 238]]); g.closePath(); ink(GOLD, 0.95 * box, 1.4); });
      const fall = ramp(s, 2.6, 4.2); at(X - 46, 234, fall * 1.42, () => { seg(0, 0, 0, -96, GOLD, 0.95, 2); path([[0, -96], [34, -87 + Math.sin(now * 3) * 2], [0, -76]]); g.closePath(); fill('rgba(231,191,106,0.4)'); ink(GOLD, 0.95, 1.1); });
      for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const n = r * 8 + c, k = 1 + r * 0.05, x0 = X + (c - 3.5) * 21 * k, y0 = 167 + r * 15.5, side = c < 4 ? -1 : 1, x1 = X + side * (122 + (side < 0 ? 3 - c : c - 4) * (r === 2 ? 60 : 27) + RND[n][0] * 18), y1 = 154 + r * 20 + RND[n][1] * 18, x = lerp(x0, x1, part1), y = lerp(y0, y1, part1) - Math.abs(Math.sin(now * 3 + n)) * part1 * (1 - part1) * 6; glow(x, y, 13, 13, RED, 0.6 * (1 - heal)); mote(x + 5, y - 5, 2.2, RED, 1 - heal); pt(x, y, 3.2, LAMP, 0.95, now + n); if (part1 < 0.6) { seg(x + 5, y + 5, x + 5, y - 15, PALE, 0.8 * (1 - part1 * 1.6), 1); } ring(x, y, 6.5, GOLD, 0.6 * heal, 0.9); }
    },
    // 22：底下是地狱的火海。一只只白天鹅从高处飞下来扎进去，落到哪里，哪里的火就变成水和莲花
    swans({ s, now }) {
      const gy = 194, T = [[196, 222, 1.4], [92, 232, 2.6], [306, 230, 3.4], [-60, 226, 4], [470, 224, 4.4], [-220, 232, 5], [630, 232, 5.2]], land = (n) => ramp(s, T[n][2] - 1.8, T[n][2] + 0.8), cool = (x) => { let q = 0; T.forEach(([tx, , t0]) => { q = Math.max(q, ramp(s, t0 + 0.4, t0 + 2) * cl(1.5 - Math.abs(x - tx) / 78)); }); return cl(q); };
      sky(0.6); g.fillStyle = '#1a0c14'; g.fillRect(L, gy, R - L, 500); glow(200, gy + 34, 640, 80, RED, 0.5);
      for (let x = L; x < R; x += 10) { const q = cool(x + 5); if (q > 0.02) { g.fillStyle = `rgba(30,74,118,${0.96 * q})`; g.fillRect(x, gy, 10.6, 400); } }
      for (let x = L + 8, n = 0; x < R; x += 16, n++) { const q = 1 - cool(x), a = RND[n + 80]; flame(x, gy + 10 + a[0] * 48, 8, (30 + a[1] * 40) * q, n % 3 ? RED : SAFF, q, now, n); }
      for (let n = 0; n < 60; n++) { const a = RND[n + 400], x = L + a[0] * (R - L), y = gy + 10 + a[1] * 80, q = cool(x); seg(x - 10 + Math.sin(now + n) * 3, y, x + 10 + Math.sin(now + n) * 3, y, AQUA, 0.45 * q, 0.9); }
      for (let n = 0; n < 24; n++) { const a = RND[n + 460], x = L + 20 + n * 52 + a[0] * 14, y = gy + 20 + (n % 3) * 20, q = ramp(cool(x), 0.35, 0.95); if (q < 0.02 || T.some(([tx, ty]) => Math.hypot(tx - x, ty - y) < 32)) continue; ell(x, y + 1, 17 * q, 4 * q); fill('#1d4a4a'); lotus(x, y, 0.95 * q, n % 2 ? PINK : LAMP, '#5a3560'); }
      T.forEach(([tx, ty], n) => { const q = land(n), fly = q < 0.96 ? 1 : 0, x = tx - (1 - q) * 190, y = ty - (1 - q) ** 1.4 * 190; if (q <= 0) { swan(tx - 190, ty - 190 - 10 * Math.sin(now + n), 1.05, 1, now, n, 1, 0.35); return; } swan(x, y, n ? 1.1 : 1.35, fly, now, n, 1, 0.6 * (1 - q) + 0.12); });
    },
    // 23：伞下的高座上坐着他，对面冷地上一张破草席，坐着别人。两点光起身对调：别人坐上高座，他坐到草席上
    swap({ s, now }) {
      const gy = 226, t = ramp(s, 1.6, 5.4), A = [116, gy - 62], B = [292, gy - 2], up = Math.sin(Math.PI * t);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      parasol(142, gy - 138, 48, gy); stool(116, gy - 49, 66, gy, GOLD); garland(88, gy - 42, 144, gy - 42, 20, 10); jar(66, gy, 30); bowl(170, gy - 9, 1.6, 1); glow(116, gy - 56, 52, 36, GOLD, 0.3);
      path([[258, gy + 4], [322, gy + 4], [330, gy + 13], [250, gy + 13]]); g.closePath(); fill('#3a3626'); ink(FOOD, 0.9, 1); for (let m = 1; m < 9; m++) seg(258 + m * 7, gy + 5, 251 + m * 8.6, gy + 12, FOOD, 0.4, 0.7); bowl(342, gy + 5, 1.2, 0); for (let n = 0; n < 7; n++) { const u = mod(now * 0.3 + n / 7, 1), x = 246 + n * 15 - u * 26; seg(x, gy - 62 + u * 46, x - 9, gy - 55 + u * 46, AQUA, 0.6 * Math.sin(Math.PI * u), 1); }
      const p0 = curve(...A, 204, gy - 168, ...B, 26), p1 = curve(...B, 204, gy + 36, ...A, 26);
      dash([3, 4], () => { path(part(p0, t)); ink(GOLD, 0.8, 1.3); path(part(p1, t)); ink(LAMP, 0.8, 1.3); });
      const pos = (P) => { const f = t * 26, i = Math.min(25, Math.floor(f)); return [lerp(P[i][0], P[i + 1][0], f - i), lerp(P[i][1], P[i + 1][1], f - i)]; }, [ax, ay] = pos(p0), [bx, by] = pos(p1); glow(ax, ay, 20 + 8 * up, 20 + 8 * up, GOLD, 0.4); pt(ax, ay, 5.4, GOLD, 1, now); pt(bx, by, 5.4, LAMP, 1, now);
    },
    // 24：左边一个抱着满碗不放，身子越来越红，伸手的人碗都空着；右边一个把碗里的饭分给每个人，他坐的地方升起来，成了天上的宝座
    eat({ s, now }) {
      const gy = 220, bad = ramp(s, 0.4, 2.6), give = ramp(s, 2.4, 5), lift = ramp(s, 4.2, 7), X = 86, Y2 = gy - 8 - 66 * lift, X2 = 292;
      sky(0.95); clouds(0.35); hills(gy - 2, L, R, 0.45); ground(gy); seg(196, gy - 80, 196, gy + 40, PALE, 0.25, 0.8);
      glow(X, gy - 10, 46, 40, RED, 0.7 * bad); rage(X, gy - 12, bad); mix(X, gy - 12, 5, LAMP, RED, bad, 1, now); bowl(X, gy + 6, 2.4, 1); for (const e of [-1, 1]) path(curve(X + e * 3, gy - 7, X + e * 27, gy - 4, X + e * 15, gy + 10, 10)), ink(RED, 0.5 + 0.45 * bad, 2.2);
      for (const [dx, dy] of [[-56, 8], [-46, 32], [46, 32], [58, 8], [0, 40], [-150, 20], [-240, 30], [-330, 14]]) { pt(X + dx, gy + dy, 3, LAMP, 0.7, now + dx); bowl(X + dx + (dx < 0 ? -11 : 11), gy + dy + 5, 0.9, 0); if (Math.abs(dx) < 70) dash([2, 3], () => seg(X + dx * 0.88, gy + dy - 2, X + dx * 0.6, gy + dy * 0.6 - 2, LAMP, 0.55 + 0.2 * Math.sin(now * 3), 1)); }
      // 会升起来的宝座
      if (lift > 0.02) { high(X2, Y2 - 32, 4 * lift, 0.5 * lift, now); path([[X2 - 24, Y2 + 12], [X2 - 28, Y2 - 26], [X2 - 18, Y2 - 34], [X2, Y2 - 42], [X2 + 18, Y2 - 34], [X2 + 28, Y2 - 26], [X2 + 24, Y2 + 12]]); g.closePath(); fill(`rgba(58,46,20,${lift})`); ink(GOLD, lift, 1.5); jewel(X2, Y2 - 31, 5 * lift, AQUA); g.beginPath(); g.rect(X2 - 31, Y2 + 9, 62, 8); fill(`rgba(74,60,26,${lift})`); ink(GOLD, lift, 1.3); for (let m = -2; m <= 2; m++) { ell(X2 + m * 17, Y2 + 24, 14, 7); fill(`rgba(34,52,92,${lift})`); ink(LAMP, 0.8 * lift, 1); } }
      for (const [n, dx, dy] of [[0, -56, 10], [1, -34, 34], [2, 6, 40], [3, 40, 32], [4, 60, 8], [5, 150, 20], [6, 250, 30], [7, 350, 16], [8, 440, 26]]) { const q = ramp(give * 1.5 - n * 0.07, 0, 0.5), x = X2 + dx, y = gy + dy; thread(X2, Y2 + 2, x + 10, y + 3, q, GOLD, 0.7, 1.1, 22); pt(x, y, 3.2, LAMP, 0.75 + 0.25 * q, now + n); bowl(x + 11, y + 5, 1, q); }
      glow(X2, Y2, 36, 36, GOLD, 0.35 + 0.2 * lift); pt(X2, Y2, 5.2, GOLD, 1, now); bowl(X2, Y2 + 9, 1.5, 0.5);
    },
    // 25：他死抓着一根烧着的木头，火一直烧到他身上；手一松，木头掉到地上，火离开他，身上的红褪掉
    brand({ s, now }) {
      const gy = 228, X = 170, Y = 150, let1 = ramp(s, 3, 4.4), hurt = ramp(s, 0.2, 1.6) * (1 - ramp(s, 3.6, 5.6)), bx = lerp(X + 48, X + 96, let1), by = lerp(Y - 10, gy - 2, let1 * let1), r = lerp(-0.62, 0.06, let1), die = ramp(s, 4.8, 7);
      sky(0.9); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now);
      glow(bx + 8, by - 20, 110, 90, RED, 0.5 * (1 - 0.6 * die)); at(bx, by, r, () => { g.beginPath(); g.roundRect(-52, -7, 104, 14, 6); fill('#33261a'); ink(SAFF, 0.95, 1.5); for (let m = 0; m < 5; m++) seg(-44 + m * 18, -3 + (m % 2) * 5, -32 + m * 18, -3 + (m % 2) * 5, SAFF, 0.5, 0.8); ell(52, 0, 3, 7); fill('#4a3420'); ink(SAFF, 0.9, 1); });
      for (let m = 0; m < 12; m++) { const u = -46 + m * 8.6, x = bx + Math.cos(r) * u, y = by + Math.sin(r) * u - 5; flame(x, y + 2, 8, (34 + (m % 3) * 14) * (1 - 0.75 * die), m % 3 ? RED : SAFF, 1 - 0.4 * die, now, m); }
      ell(X, Y + 74, 26, 5); ink(GOLD, 0.5, 1); glow(X, Y, 48, 48, RED, 0.9 * hurt); rage(X, Y, hurt); for (let m = 0; m < 5; m++) flame(X - 10 + m * 5, Y - 6, 4, 22 * hurt, SAFF, hurt, now, m + 20);
      const grip = 1 - ramp(s, 2.8, 3.6); for (let m = 0; m < 3; m++) path(curve(X, Y, X + 16 + m * 3, Y + 16 - m * 13, bx - 42 + m * 7, by + 25 - m * 6, 10)), ink(GOLD, 0.95 * grip, 2); for (let m = 0; m < 3; m++) { const t = -0.7 + m * 0.6; seg(X + Math.cos(t) * 11, Y + Math.sin(t) * 11, X + Math.cos(t) * 23, Y + Math.sin(t) * 23, GOLD, 0.95 * (1 - grip), 1.8); }
      ring(X, Y, 22 + 2 * Math.sin(now), GOLD, 0.8 * die, 1.2); ring(X, Y, 32 + 2 * Math.sin(now), GOLD, 0.4 * die, 0.9); glow(X, Y, 40, 40, GOLD, 0.35 * die); pt(X, Y, 7, GOLD, 1, now);
    },
    // 26：从比自己差的人那里看。「我」（带金圈的蓝白光）在底下一趟趟背货，抬头看见「他」坐在高台的软垫上，有伞、有花环、有人供养
    below({ s, now }) {
      const gy = 236, top = 150, hx = 284, u = mod(now * 0.17, 1), out = u < 0.5, t = ease(out ? u * 2 : 2 - u * 2), X = lerp(20, 146, t), done = Math.min(5, Math.floor(ramp(s, 0, 7) * 5.4));
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now); g.beginPath(); g.rect(208, top, 154, gy - top); fill(WALL); ink(PALE, 0.95, 1.3); for (let m = 1; m < 7; m++) { seg(209, top + m * 12, 361, top + m * 12, PALE, 0.2, 0.6); for (let x = 216 + (m % 2) * 10; x < 360; x += 21) seg(x, top + m * 12, x, top + m * 12 - 12, PALE, 0.13, 0.5); }
      parasol(hx + 32, top - 96, 46, top); g.beginPath(); g.roundRect(hx - 36, top - 13, 72, 13, 6); fill('#4a2f4e'); ink(PINK, 0.95, 1.2); g.beginPath(); g.roundRect(hx + 14, top - 28, 22, 16, 6); fill('#4a2f4e'); ink(PINK, 0.95, 1.1); garland(hx - 24, top - 30, hx + 18, top - 30, 26, 11); glow(hx - 4, top - 22, 40, 34, GOLD, 0.45); pt(hx - 4, top - 22, 5, GOLD, 1, now); bowl(226, top - 9, 1.7, 1); jar(350, top, 26);
      for (let m = 0; m < 3; m++) { const q = mod(now * 0.25 + m / 3, 1); jewel(lerp(194, 232, q), lerp(gy - 24, top - 18, q) - Math.sin(Math.PI * q) * 34, 5, [GOLD, AQUA, PINK][m], Math.sin(Math.PI * q)); }
      for (let m = 0; m < 3 + done; m++) bale(170 + (m % 2) * 17, gy - Math.floor(m / 2) * 17, 19, 16); for (let m = 0; m < 6 - done; m++) bale(-26 + (m % 3) * 22 - 40, gy - Math.floor(m / 3) * 17, 20, 16);
      if (out) { bale(X, gy - 8, 40, 26); for (const e of [-9, 9]) mote(X + e, gy - 2 + mod(now * 2, 1) * 8, 1.3, AQUA, 0.9); } look(X, gy - (out ? 36 : 6), hx - 14, top - 24, now); other(X, gy + 6, now);
    },
    // 27：从差不多的人那里看。两个一样高的台子，中间一大堆供品，「我」用绳子一把把往自己这边拖，还扯块布把「他」的灯盖住
    equal({ s, now }) {
      const gy = 230, pull = ramp(s, 0.8, 4.6), hide = ramp(s, 4, 6.4), A = 82, B = 318, ty = gy - 34, cx = lerp(200, 132, pull), tug = Math.sin(now * 5) * 2 * (1 - pull);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now); for (const x of [A, B]) { g.beginPath(); g.rect(x - 32, ty, 64, 34); fill(WALL); ink(PALE, 0.95, 1.2); for (let m = 1; m < 4; m++) seg(x - 31, ty + m * 8.5, x + 31, ty + m * 8.5, PALE, 0.22, 0.6); }
      ell(cx + tug, gy + 3, 50, 6); fill('#2b3f6c'); ink(LAMP, 0.9, 1); at(cx + tug, gy, 0, () => { bale(-27, 0, 28, 22); bale(4, 0, 30, 24); jar(33, 0, 30); jar(-12, -22, 24); bowl(11, -31, 1.5, 1); jewel(29, -36, 6, AQUA); jewel(-30, -29, 6, PINK); });
      path(curve(A + 8, ty - 12, (A + cx) / 2 + 4, gy - 30 + 12 * (1 - pull), cx - 42 + tug, gy - 10, 12)); ink(GOLD, 0.95, 2.2); path(curve(B - 8, ty - 12, (B + cx) / 2, gy - 28 + 26 * pull, lerp(cx + 42 + tug, B - 52, ramp(pull, 0.35, 0.6)), lerp(gy - 10, gy + 6, ramp(pull, 0.35, 0.6)), 12)); ink(PALE, 0.8, 1.8);
      // 两盏灯：各人的优点
      for (const [x, e] of [[A, -1], [B, 1]]) { const lx = x + e * 20; seg(lx, ty, lx, ty - 40, PALE, 0.95, 1.8); const lit = e < 0 ? 1 + 0.5 * hide : 1 - 0.9 * hide; diya(lx - 4, ty - 44, 1.2, GOLD, lit, 1, now, e + 3); }
      const kx = B + 19, ky = lerp(ty - 128, ty - 60, hide); if (hide > 0.01) { path([[kx - 27, ky], [kx - 10, ky - 7], [kx + 9, ky - 7], [kx + 27, ky + 1], [kx + 31, ky + 37], [kx + 20, ky + 31], [kx + 10, ky + 39], [kx - 1, ky + 32], [kx - 12, ky + 40], [kx - 22, ky + 32], [kx - 32, ky + 38]]); g.closePath(); fill(`rgba(46,38,68,${0.9 * hide})`); ink(VIO, 0.95 * hide, 1.5); path(curve(kx - 15, ky + 16, kx - 4, ky + 31, kx + 14, ky + 14, 10)); ink(GOLD, 0.35 * hide, 1); seg(kx - 15, ky + 16, kx + 14, ky + 14, GOLD, 0.35 * hide, 1); for (const m of [-2, -1, 1, 2]) seg(kx + m * 9, ky + 3, kx + m * 11, ky + 30, VIO, 0.35 * hide, 0.8); }
      other(A, ty - 9, now, 4.6); shout(A - 20, ty - 52, 0.6 * hide, 70, GOLD); me(B - 6, ty - 9, now, 1 - 0.35 * hide, 4.4);
    },
    // 28：从比自己强的人那里看。「我」和一群人在高台上办宴席，绳子一拉，把「他」从软座上拽下来，再把大家的重担压到他身上
    above({ s, now }) {
      const gy = 236, top = 132, d = ramp(s, 1.4, 3.8), load = ramp(s, 4, 6.4), sx = 330, x = lerp(sx, 232, d), y = lerp(gy - 66, gy - 4, d * d);
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); for (let m = 0; m < 5; m++) { g.beginPath(); g.rect(L, top + m * 21, 420 + 142 + m * 14, 21); fill(m % 2 ? '#15203c' : WALL); ink(PALE, 0.75, 1); } palm(518, gy, 46); palm(640, gy, 40); hut(730, gy + 2, 0.7, ORA, now);
      for (let n = 0; n < 11; n++) { const px = 28 - n * 40, py = top - 9 - (n % 2) * 2; pt(px, py, 3.6, LAMP, 0.9, now + n); bowl(px + 14, top - 7, 1, 1); } garland(-40, top - 58, 60, top - 58, 24, 16); garland(60, top - 58, 130, top - 58, 18, 12); for (const e of [-40, 60, 130]) seg(e, top, e, top - 60, PALE, 0.8, 1.6); jar(66, top, 28); jar(84, top, 22);
      stool(sx, gy - 52, 58, gy, GOLD); glow(sx, gy - 58, 40, 30, GOLD, 0.3 * (1 - d));
      { const P = curve(112, top - 10, (112 + x) / 2, (top + y) / 2 - 24 + 16 * d, x, y, 18); path(P); ink(GOLD, 0.95, 2.2); } other(112, top - 9, now, 5); shout(112, top - 9, 0.3, 40, GOLD); ring(x, y, 9, GOLD, 0.9, 1.6);
      // 重担
      const ly = lerp(gy - 150, gy - 14, load * load); fade(cl(load * 4), () => { seg(x - 56, ly + 2, x + 56, ly + 2, PALE, 1, 3); bale(x - 14, ly, 32, 20); bale(x + 18, ly, 30, 22); bale(x + 1, ly - 21, 34, 18); jar(x - 38, ly, 24); jar(x + 42, ly, 24); });
      for (let m = 0; m < 4; m++) seg(x - 18 + m * 12, gy + 14, x - 22 + m * 14, gy + 19, RED, 0.8 * load, 1.3); glow(x, y, 26, 20, RED, 0.6 * load); pt(x, y, 4.8, GOLD, 1, now);
    },
    // 29：一点青白的光（探子）躲在树后盯着他，照到什么就取下什么：布、饭、首饰、花，一件件送到旁边的人手里
    spy({ s, now }) {
      const gy = 216, X = 176, Y = gy + 4, q = ramp(s, 0.8, 6.8) * 4, wx = 72, wy = gy - 60;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); village(gy, now); tree(50, gy + 4, 140, 1, now);
      glow(X, Y - 34, 62, 58, AQUA, 0.22); glow(wx, wy, 22, 22, AQUA, 0.6); pt(wx, wy, 4.6, AQUA, 1, now); ring(wx, wy, 9, AQUA, 0.8, 1);
      const IT = [[(x, y) => { path([[x - 12, y - 9], [x + 12, y - 9], [x + 10, y + 9], [x + 3, y + 5], [x - 4, y + 10], [x - 11, y + 6]]); g.closePath(); fill('#5a3a24'); ink(SAFF, 1, 1.3); }, X - 6, Y - 60, 258, gy + 8], [(x, y) => bowl(x, y, 1.8, 1), X + 24, Y - 38, 300, gy + 30], [(x, y) => jewel(x, y, 8, GOLD), X - 20, Y - 34, 340, gy + 8], [(x, y) => garland(x - 13, y - 5, x + 13, y - 5, 20, 8), X + 14, Y - 76, 372, gy + 32]];
      IT.forEach(([d, x0, y0, x1, y1], n) => { dash([2, 4], () => seg(wx + 9, wy, x0 - 9, y0, AQUA, q > n && q < n + 1 ? 0.95 : 0.4, 1)); const t = ramp(q - n, 0, 1), px = x1, py = y1; thread(x0, y0, x1, y1 - 20, t, GOLD, 0.45, 0.9, 34); pt(px, py, 4, LAMP, 0.65 + 0.35 * t, now + n); ring(px, py, 8, GOLD, 0.85 * ramp(t, 0.85, 1), 1.1); if (t > 0.05) dash([2, 3], () => ring(x0, y0, 9, AQUA, 0.7, 0.9)); else thread(X, Y - 4, x0, y0 + 9, 1, GOLD, 0.5, 0.8, 2); d(lerp(x0, x1, t), lerp(y0, y1 - 20, t) - Math.sin(Math.PI * t) * 34); });
      me(X, Y, now, 1, 5);
    },
    // 30：屋里一排大罐子，他的心变成一个带红火苗的圆，在罐子之间乱窜、躲藏；他端着油灯一路追，最后在墙角把它圈住，火苗给打灭了
    hunt({ s, now }) {
      const gy = 226, J = [58, 142, 226], hop = ramp(s, 0.4, 4.4) * 3, i = Math.min(2, Math.floor(hop)), t = ease(hop - i), P = [16, 100, 184, 300], bx = lerp(P[i], P[i + 1], t) + Math.sin(now * 21) * 1.6 * (1 - ramp(s, 5, 6)), by = gy - 12 - Math.sin(Math.PI * t) * 58, got = ramp(s, 4.4, 5.4), out = ramp(s, 5.2, 6.8), lag = ramp(s, 0.6, 4.7) * 3, li = Math.min(2, Math.floor(lag)), lx = lerp(P[li], P[li + 1], ease(lag - li));
      sky(0.35); g.fillStyle = '#121b34'; g.fillRect(L, -400, R - L, 400 + gy); for (let y = 20, m = 0; y < gy; y += 18, m++) { seg(L, y, R, y, PALE, 0.13, 0.6); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, y, x, y + 18, PALE, 0.1, 0.6); } ground(gy); seg(L, 14, R, 14, PALE, 0.8, 3); seg(L, 20, R, 20, PALE, 0.4, 0.8);
      glow(lx, gy - 18, 105, 82, GOLD, 0.42);
      const imp = () => { const h = 36 * (1 - out); for (let m = 0; m < 3; m++) flame(bx - 7 + m * 7, by - 8, 5, h * (m === 1 ? 1.2 : 0.8), RED, 1 - out, now, m); orb(bx, by, 14, now); blob(bx, by, 9 - 5 * out); if (out > 0.5) for (let m = 0; m < 2; m++) path(curve(bx - 3 + m * 6, by - 11, bx - 8 + m * 12, by - 20, bx - 2 + m * 5, by - 30, 6)), ink(PALE, 0.55, 1); };
      if (t < 0.12 || t > 0.88) imp(); for (const x of [-360, -270, -180, -95, ...J, 470, 560, 650, 740]) jar(x, gy + 6, 74, 0.95); if (!(t < 0.12 || t > 0.88) || i === 2) imp();
      ring(bx, by - 1, 21, GOLD, 0.95 * got, 2); ring(bx, by - 1, 25, GOLD, 0.5 * got, 0.9); { const X = lx - 34 * got, Y = gy + 26 - Math.abs(Math.sin(now * 7)) * 2 * (1 - got); diya(X + 14, Y - 4, 0.95, GOLD, 1, 1, now); me(X - 4, Y, now, 1, 5.6); }
    },
    // 31：一口大缸，山、树、房子、河水一样样倒进去；缸越撑越大，里面还是只有一点底。旁边那个什么也不要的人，一只小碗满满的
    jarful({ s, now }) {
      const gy = 236, X = 226, grow = ramp(s, 0.6, 7), k = lerp(0.72, 1.3, grow), H = 118 * k, W = 47 * k, my = gy - H;
      sky(1); hills(gy - 2, L, R, 0.45); ground(gy); 
      const body = () => { g.beginPath(); g.moveTo(X - W * 0.5, my); g.bezierCurveTo(X - W * 1.35, my + H * 0.25, X - W * 1.15, gy - H * 0.12, X - W * 0.42, gy); g.lineTo(X + W * 0.42, gy); g.bezierCurveTo(X + W * 1.15, gy - H * 0.12, X + W * 1.35, my + H * 0.25, X + W * 0.5, my); g.closePath(); };
      body(); fill('#0c1226'); g.save(); body(); g.clip(); g.fillStyle = '#5a4a22'; g.fillRect(X - 90, gy - 15, 180, 20); for (let m = 0; m < 12; m++) mote(X - 40 + m * 7, gy - 15 - (m % 3) * 2, 2.6, [GOLD, LEAF, PALE][m % 3], 0.95); g.restore();
      const IT = [(x, y) => { path([[x - 25, y + 13], [x - 9, y - 13], [x, y - 3], [x + 10, y - 19], [x + 26, y + 13]]); g.closePath(); fill('#22345c'); ink(LAMP, 1, 1.3); seg(x + 10, y - 17, x + 5, y + 8, LAMP, 0.4, 0.7); }, (x, y) => tree(x, y + 16, 38, 1, now), (x, y) => hut(x, y + 13, 0.55, ORA, now), (x, y) => { for (let m = 0; m < 3; m++) path(curve(x - 20, y - 5 + m * 5, x, y - 13 + m * 5, x + 20, y - 3 + m * 5, 10)), ink(AQUA, 1, 1.8); }, (x, y) => { jewel(x - 9, y, 7, GOLD); jewel(x + 8, y + 2, 7, PINK); }, (x, y) => bale(x, y + 10, 28, 20)];
      for (let n = 0; n < 6; n++) { const u = mod(now * 0.13 + n / 6, 1), from = n % 2 ? 1 : -1, x = lerp(X + from * 172, X, ease(u * 1.25)), y = u < 0.8 ? lerp(116, my - 12, u / 0.8) - Math.sin(Math.PI * u / 0.8) * 78 : lerp(my - 12, gy - 20, (u - 0.8) / 0.2), sc = u < 0.72 ? 1 : lerp(1, 0.12, (u - 0.72) / 0.28); fade(cl(u * 8), () => at(x, y, 0, () => { g.scale(sc, sc); IT[n](0, 0); })); }
      body(); ink(RED, 0.95, 2); for (const u of [0.22, 0.3]) { g.beginPath(); g.ellipse(X, my + H * u, W * (u > 0.25 ? 0.93 : 0.86), 6 * k, 0, 0.15, Math.PI - 0.15); ink(GOLD, 0.7, 1); } ell(X, my, W * 0.56, 7 * k); fill('#070a16'); ink(RED, 1, 2.2); glow(X, my, W, 20, RED, 0.45); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) seg(X + e * (W * 1.12 + 6 + m * 5), gy - H * 0.55 - 8, X + e * (W * 1.12 + 10 + m * 5), gy - H * 0.55 + 8, RED, (0.8 - m * 0.22) * grow, 1.2);
      glow(74, gy - 2, 44, 30, GOLD, 0.4); me(66, gy + 4, now, 1, 5); bowl(98, gy + 4, 2, 1);
    },
    // 32：一截大木头横在地上。左边给它挂花环、供上饭，右边秃鹫来啄它，中间一把灰；木头一动不动，什么也不知道
    log({ s, now }) {
      const gy = 220, X = 200, a = ramp(s, 0.5, 2.8), b = ramp(s, 2.6, 5);
      sky(0.95); hills(gy - 2, L, R, 0.45); ground(gy); wood(gy, -30, 440, now, 0.5);
      g.beginPath(); g.roundRect(X - 88, gy - 34, 170, 44, 12); fill('#3b3014'); ink(GOLD, 0.95, 1.6); for (let m = 0; m < 6; m++) { const y = gy - 28 + m * 7; path(curve(X - 80, y, X, y + (m % 2 ? 4 : -4), X + 74, y, 14)); ink(GOLD, 0.32, 0.8); } ell(X + 20, gy - 12, 8, 5); ink(GOLD, 0.55, 1); ell(X + 20, gy - 12, 4, 2.4); ink(GOLD, 0.5, 0.8); ell(X + 82, gy - 12, 11, 22); fill('#5a4a22'); ink(GOLD, 0.95, 1.5); for (const q of [0.7, 0.42, 0.18]) { ell(X + 82, gy - 12, 11 * q, 22 * q); ink(GOLD, 0.7, 0.8); } path([[X - 50, gy - 33], [X - 58, gy - 52], [X - 50, gy - 50], [X - 38, gy - 33]]); g.closePath(); fill('#3b3014'); ink(GOLD, 0.95, 1.3);
      // 宠它：花环、饭、伞。恨它：啄
      fade(a, () => { garland(X - 78, gy - 32, X - 18, gy - 32, lerp(10, 46, a), 13); bowl(X - 96, gy + 14, 1.8, 1); bowl(X - 66, gy + 22, 1.6, 1); }); pt(X - 122, gy + 6, 4, ORA, a, now); thread(X - 118, gy + 2, X - 78, gy - 28, a, ORA, 0.8, 1.2, 14);
      const vx = lerp(X + 230, X + 22, b), vy = lerp(gy - 130, gy - 33, b); if (b < 0.98) { const w = Math.sin(now * 9) * 14; at(vx, vy - 20, 0, () => { path(curve(0, 0, 22, -14 - w, 52, -4 - w * 1.4, 8)); ink(PALE, 1, 3); path(curve(0, 0, -22, -14 - w, -52, -4 - w * 1.4, 8)); ink(PALE, 1, 3); ell(0, 2, 11, 6); fill('#17233f'); ink(PALE, 1, 1.2); }); } else vulture(vx, vy, 1.3, 1, 1.2 + 0.25 * Math.sin(now * 3)); 
      if (b > 0.98) for (let m = 0; m < 3; m++) { const u = mod(now * 0.8 + m / 3, 1); mote(X + 54 + u * 18, gy - 36 - Math.sin(Math.PI * u) * 12, 1.5, GOLD, 1 - u); }
      path([[X + 112, gy + 26], [X + 126, gy + 15], [X + 138, gy + 12], [X + 152, gy + 17], [X + 166, gy + 26]]); g.closePath(); fill('#4a5068'); ink(PALE, 0.9, 1.1); for (let m = 0; m < 9; m++) mote(X + 122 + m * 4.4, gy + 22 - (m % 3) * 2.4, 1.1, PALE, 0.8); for (let m = 0; m < 2; m++) path(curve(X + 136 + m * 6, gy + 10, X + 130 + m * 12 + Math.sin(now) * 3, gy - 2, X + 137 + m * 5, gy - 14, 8)), ink(PALE, 0.4, 0.9);
      me(X, gy + 32, now);
    },
    // 33：他把身体当一把锄头用：一下一下挖出一条水沟，池水顺着流进大家的田里，苗长起来，一家家的光亮了
    tool({ s, now }) {
      const gy = 196, dig = ramp(s, 0.4, 5.4), grow = ramp(s, 3, 7.6), x0 = 74, x1 = 222, X = lerp(x0 + 8, x1, dig), work = dig < 0.99 ? 1 : 0, sw = work * Math.abs(Math.sin(s * 4.2)), W = 236;
      sky(0.8); dawn(0.35 * grow); hills(gy - 2, L, R, 0.5); ground(gy); palm(-130, gy, 44); palm(-250, gy, 38);
      ell(6, W, 74, 21); fill('#24507a'); ink(AQUA, 0.95, 1.4); for (let m = 0; m < 5; m++) seg(-42 + m * 16, W - 8 + (m % 3) * 8, -22 + m * 16, W - 8 + (m % 3) * 8, AQUA, 0.45, 0.9);
      seg(x0, W, X, W, '58,46,26', 1, 15); seg(x0 - 4, W, Math.max(x0 - 3, X - 4), W, '44,104,152', 1, 9); for (const o of [-7.5, 7.5]) seg(x0, W + o, X, W + o, GOLD, 0.7, 1); if (X > x0 + 14) flowing(Array.from({ length: 24 }, (_, m) => [lerp(x0 - 10, X, m / 23), W + Math.sin(m) * 1.5]), now, AQUA, 1, 2, 6, 0.4);
      // 田
      for (let r = 0; r < 4; r++) { const y = 212 + r * 15, a = r * 6; const wet = ramp(grow, 0, 0.35); seg(268 - a, y, R, y, '92,70,40', 1, 6); seg(268 - a, y + 2, lerp(268 - a, R, wet), y + 2, '44,104,152', 0.95, 2.6); for (let x = 274 - a, n = 0; x < R; x += 15, n++) { const q = ramp(grow * 1.6 - (x - 240) / 1100, 0.15, 0.8), h = 3 + 15 * q; seg(x, y, x, y - h, LEAF, 0.95, 1.4); for (const e of [-1, 1]) path(curve(x, y - h * 0.4, x + e * 4, y - h * 0.8, x + e * 5, y - h, 4)), ink(LEAF, 0.95 * q, 1.2); if (q > 0.8) mote(x, y - h - 1, 1.8, GOLD, q); } }
      for (const [hx, n] of [[290, 0], [360, 1], [450, 2], [560, 3], [690, 4]]) { hut(hx, gy + 1, 0.8, grow > 0.5 + n * 0.08 ? GOLD : '70,84,124', now); pt(hx + 26, gy - 4, 3.2, LAMP, 0.45 + 0.55 * ramp(grow, 0.3 + n * 0.08, 0.7 + n * 0.05), now + n); }
      // 锄头和他
      const hoe = () => { seg(0, 0, 0, -72, FOOD, 1, 3); path([[-2, -1], [22, -4], [27, 4], [20, 6], [-3, 5]]); g.closePath(); fill('#3b4d7c'); ink(LAMP, 1, 1.5); }; at(X + 6, W - 3 - 26 * sw, lerp(-0.5, 0.3, sw), hoe); if (work && sw < 0.35) for (let m = 0; m < 5; m++) mote(X + 10 + m * 5, W - 8 - RND[m][0] * 14, 1.7, FOOD, 0.9);
      pt(X - 20, W - 30 - 12 * sw, 5.4, GOLD, 1, now); glow(X - 20, W - 30, 28, 28, GOLD, 0.4);
    },
    // 34：一条直路通向一点稳稳的光，两边岔出好多条弯路。他的心溜上了岔路，被一根金线拉回来，沿着直路走到底，停在那点光前不动了
    paths({ s, now }) {
      const HY = 124, X = 200, stray = ramp(s, 0.4, 2), back = ramp(s, 2.4, 4), go = ramp(s, 4, 7), still = ramp(s, 6.6, 7.8);
      sky(1); hills(HY - 2, L, R, 0.55); ground(HY);
      const lane = (P, w0, w1, a) => { const n = P.length - 1, l = P.map(([x, y], m) => [x - lerp(w0, w1, m / n), y]), r = P.map(([x, y], m) => [x + lerp(w0, w1, m / n), y]).reverse(); path([...l, ...r]); g.closePath(); fill(`rgba(56,72,116,${a})`); path(l); ink(PALE, a, 1); path([...r]); ink(PALE, a, 1); };
      const S = [curve(200, 214, 262, 190, 352, 206, 16), curve(200, 186, 130, 170, 60, 178, 16), curve(200, 164, 262, 152, 318, 160, 14), curve(200, 226, 110, 214, 26, 236, 16)]; S.forEach((P, n) => { const [ex, ey] = P.at(-1), sd = ex > 200 ? 1 : -1; lane([...P, ...curve(ex, ey, ex + sd * 60, ey + 8, ex + sd * 90, ey - 14, 8).slice(1), ...curve(ex + sd * 90, ey - 14, ex + sd * 130, ey - 30, ex + sd * 420, ey - 22, 10).slice(1)], 9 - n, 3, 0.55); });
      lane([[X, 300], [X, HY + 8]], 34, 5, 1); for (let m = 0; m < 46; m++) { const v = RND[m][0] ** 1.6, y = 136 + v * 150; mote(X + (RND[m][1] - 0.5) * 2 * lerp(5, 29, v), y, 0.5 + v * 1.3, PALE, 0.5); }
      // 昏沉：两边的雾
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, x = X + e * (lerp(60, 128, go) + n * 26), y = 140 + (n % 5) * 24 + Math.sin(now * 0.4 + n) * 3; glow(x, y, 62, 17, '120,130,170', 0.35); }
      glow(X, HY - 16, 60 + 22 * still, 60 + 22 * still, WHITE, 0.6); seg(X, HY + 8, X, HY - 8, PALE, 0.95, 2); seg(X - 8, HY + 9, X + 8, HY + 9, PALE, 0.95, 1.8); flame(X, HY - 8, 5, 25, GOLD, 1, 0, 0.92); mote(X, HY - 15, 3, WHITE, 1);
      const P = S[0], k = stray * (1 - back), [px, py] = P[Math.min(16, Math.floor(k * 16.9))], ox = back >= 1 ? X : px, oy = back >= 1 ? lerp(214, 158, go) : lerp(py, 214, back >= 0.999 ? 1 : 0), r = lerp(17, 11, go), wob = (1 - go) * Math.sin(now * 8) * 1.5 * stray;
      const hy = lerp(252, 178, go); dash([3, 4], () => { path(S[0].slice(0, 15)); ink(RED, 0.7 * stray * (1 - go), 1.2); }); thread(X, hy, ox, oy - 8, ramp(s, 1.6, 2.6), GOLD, 0.95, 1.8, -6); orb(ox + wob, oy - 12, r, now); mote(ox + wob, oy - 12, 3, GOLD, 1); for (let m = 0; m < 3; m++) ring(X, oy - 12, r + 9 + m * 8, GOLD, still * (0.6 - m * 0.17), 1); me(X, hy, now, 1, lerp(5.4, 4, go));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
