// 《入菩萨行论》第 10 品（回向）的画面。整品是一连串的「愿」，每一刻都演「原来是这样 → 愿它变成那样」，停住的是变好以后的样子。
// 画的都是颂文自己写的东西：刀叶林、木棉树、湖和水鸟、炭堆、合拢的山、火河和天河、花雨、乳汁、木栅、船、财库、琉璃地、僧房。
// 光的说法和前几品一样（bodhicaryavatara-kit.js 开头）：寂天 = 小金光，众生 = 蓝白，苦、地狱的火、阎魔的差役 = 红，亲人 = 橙，
// 心 = 金线的圆，佛与天神 = 没有样子的白光。这一品新加的：大菩萨也不画样子，
// 金刚手、观音、普贤 = 高处的白光，旁边只放颂文写的那样东西（金刚杵、一枝莲花、云）；文殊（那位发光的少年）= 一团带光芒的大金光；
// 饿鬼 = 又小又暗的灰光；地狱里只剩骨架的 = 一圈骨白色的虚线；天女 = 淡粉。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LAND, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '积下了一份善', set: 'gift', dur: 7, p: {} },
  { at: '冻得受不了', set: 'coldhot', dur: 7.5, p: {} },
  { at: '叶子全是刀剑', set: 'grove', dur: 7, p: {} },
  { at: '一片片湖', set: 'lakes', dur: 7, p: {} },
  { at: '烧红的炭', set: 'jewels', dur: 7.5, p: {} },
  { at: '扔花玩', set: 'flowerRain', dur: 7, p: {} },
  { at: '毗多罗尼河', set: 'river', dur: 7.5, p: {} },
  { at: '是谁的光', set: 'vajra', dur: 7.5, p: {} },
  { at: '浇灭', set: 'lotusRain', dur: 7, p: {} },
  { at: '兄弟们', set: 'youth', dur: 7.5, p: {} },
  { at: '戴着宝冠', set: 'manju', dur: 7, p: {} },
  { at: '像一片片云', set: 'bodhiClouds', dur: 7.5, p: {} },
  { at: '被别的畜生吃掉', set: 'animals', dur: 7.5, p: {} },
  { at: '一道道乳汁', set: 'ghosts', dur: 7, p: {} },
  { at: '看得见东西', set: 'senses', dur: 7, p: {} },
  { at: '被捆着', set: 'freed', dur: 7.5, p: {} },
  { at: '坐船出远门', set: 'travel', dur: 7.5, p: {} },
  { at: '睡着的', set: 'guard', dur: 7, p: {} },
  { at: '虚空藏', set: 'treasury', dur: 7, p: {} },
  { at: '没法计算', set: 'lamps', dur: 7, p: {} },
  { at: '平得像手掌', set: 'pure', dur: 7, p: {} },
  { at: '从每一棵树那里', set: 'dharma', dur: 7, p: {} },
  { at: '按时降雨', set: 'rain', dur: 7, p: {} },
  { at: '读经', set: 'vihara', dur: 7, p: {} },
  { at: '天神的身体里成佛', set: 'buddhahood', dur: 7, p: {} },
  { at: '至于我自己', set: 'self', dur: 7.5, p: {} },
  { at: '有什么想问', set: 'ask', dur: 7.5, p: {} },
  { at: '只要天空还在', set: 'stay', dur: 8, p: {} },
  { at: '全都落到我身上', set: 'take', dur: 7.5, p: {} },
  { at: '我向文殊顶礼', set: 'bow', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const RND = (() => { const r = seeded(1010); return Array.from({ length: 640 }, () => [r(), r(), r(), r()]); })();
const V = (n) => RND[((n % 640) + 640) % 640];
const BONE = '232,222,190', DULL = '112,118,142', ROPE = '168,96,78', TEAL = '#143a4a';
const HUES = [PINK, WHITE, GOLD, AQUA];

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, moon, palm, path, ring, sea, seg, ship, shout, sky, water } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, lotus, seat, book, stupa, knot, bloom } = tools(K);
  const dash = (d, f) => { g.setLineDash?.(d); f(); g.setLineDash?.([]); };
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha ?? 1; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const land = (gy, a = 0.45) => { sky(1); hills(gy - 2, L, R, a); ground(gy); };
  /** 地狱的地：heat 1 是烧红的，0 是平常的地 */
  const hell = (gy, heat) => {
    const h = cl(heat);
    sky(lerp(1, 0.3, h)); if (h < 0.6) hills(gy - 2, L, R, 0.4 * (1 - h / 0.6));
    g.fillStyle = LAND; g.fillRect(L, gy, R - L, 500); g.fillStyle = `rgba(78,20,24,${h})`; g.fillRect(L, gy, R - L, 500);
    seg(L, gy, R, gy, PALE, 0.7 * (1 - h), 1.1); seg(L, gy, R, gy, RED, 0.85 * h, 1.1);
    for (let n = 1; n < 6; n++) { seg(L, gy + n * n * 2.6, R, gy + n * n * 2.6, PALE, (0.2 - n * 0.025) * (1 - h), 0.6); seg(L, gy + n * n * 2.6, R, gy + n * n * 2.6, RED, (0.3 - n * 0.04) * h, 0.6); }
  };
  /** 一地的火。heat 0 就全灭 */
  const fires = (gy, heat, now, off = 0, step = 22, deep = 46) => { if (heat <= 0.02) return; for (let x = L + 10, n = 0; x < R; x += step, n++) { const v = V(n + off); flame(x + v[0] * 8, gy + 6 + v[1] * deep, 6, (16 + v[2] * 26) * heat, n % 3 ? RED : SAFF, heat, now, n); } };
  /** 地狱里的一个众生：苦的时候带红，好了是蓝白 */
  const soul = (x, y, k, now, r = 3.1) => mix(x, y, r, RED, LAMP, k, 1, now);
  /** 寂天：小金光，脚下一小片影子 */
  const me = (x, y, now, a = 1, r = 4.4) => { ell(x, y + r * 2, r * 3.2, r * 0.72); fill('#1a2747'); ink(GOLD, 0.6 * a, 0.8); pt(x, y, r, GOLD, a, now); };
  /** 文殊：一团带光芒的大金光，不画样子 */
  const youthLight = (x, y, r, now, a = 1) => { if (a <= 0.01) return; glow(x, y, r * 8, r * 8, GOLD, 0.34 * a); for (let m = 0; m < 16; m++) { const t = (m / 16) * TAU + now * 0.05, r0 = r * 1.9, r1 = r0 + (m % 2 ? r * 0.9 : r * 1.9); seg(x + Math.cos(t) * r0, y + Math.sin(t) * r0, x + Math.cos(t) * r1, y + Math.sin(t) * r1, GOLD, 0.6 * a, 1); } pt(x, y, r, GOLD, a, now); mote(x, y, r * 0.5, WHITE, 0.9 * a); };
  /** 心：金线的圆（和前几品一样） */
  const orb = (X, Y, r, now, a = 1) => { if (a <= 0.01 || r <= 0.5) return; glow(X, Y, r * 1.6, r * 1.6, GOLD, 0.22 * a); ell(X, Y, r, r); fill(`rgba(11,17,36,${cl(a)})`); ink(GOLD, 0.9 * a, 1.4); const n = Math.max(10, Math.round(r * 0.8)); for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.03; seg(X + Math.cos(t) * (r + 2.5), Y + Math.sin(t) * (r + 2.5), X + Math.cos(t) * (r + 6), Y + Math.sin(t) * (r + 6), GOLD, 0.4 * a, 0.8); } };
  /** 不在了的、只剩骨架的：一圈虚线 */
  const hollow = (x, y, r, c, a) => { if (a > 0.01) dash([2, 3], () => ring(x, y, r, c, a, 1.1)); };
  /** 看过去的一道虚线 */
  const sight = (x0, y0, x1, y1, c, q = 1, a = 0.6, lift = 10) => { if (q > 0.02 && a > 0.01) dash([2, 5], () => { path(part(curve(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - lift, x1, y1, 18), q)); ink(c, a, 0.9); }); };
  /** 一道飘着的声音：从 (x0, y0) 到 (x1, y1) 的波浪线 */
  const ribbon = (x0, y0, x1, y1, q, now, n = 0, c = GOLD, a = 0.75) => {
    if (q <= 0.02 || a <= 0.01) return;
    const d = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / d, ny = (x1 - x0) / d, N = Math.max(8, Math.round(d / 5)), pts = [];
    for (let m = 0; m <= N * cl(q); m++) { const t = m / N, w = Math.sin(t * d * 0.16 - now * 3 + n) * 3.4 * Math.sin(Math.PI * t); pts.push([lerp(x0, x1, t) + nx * w, lerp(y0, y1, t) + ny * w]); }
    if (pts.length > 1) { path(pts); ink(c, a, 1); }
  };
  /** 阔叶树 */
  const tree = (x, y, h, a = 1, now = 0) => fade(a, () => {
    const w = h * 0.05, sw = Math.sin(now * 0.7 + x) * h * 0.008;
    g.beginPath(); g.moveTo(x - w * 1.7, y); g.quadraticCurveTo(x - w * 0.6, y - h * 0.2, x - w * 0.7, y - h * 0.55); g.lineTo(x + w * 0.7, y - h * 0.55); g.quadraticCurveTo(x + w * 0.6, y - h * 0.2, x + w * 1.9, y); g.closePath(); fill('#1d2948'); ink(PALE, 0.8, 1);
    for (const [dx, dy, r] of [[-0.24, 0.56, 0.17], [0.25, 0.57, 0.17], [-0.14, 0.76, 0.18], [0.15, 0.77, 0.18], [0, 0.64, 0.21], [0.01, 0.88, 0.13]]) { const cx = x + dx * h + sw, cy = y - dy * h; ell(cx, cy, r * h, r * h * 0.82); fill('#14304a'); ink(LEAF, 0.75, 0.9); for (let m = 0; m < 3; m++) { ell(cx, cy + m * 2, r * h * (0.75 - m * 0.2), r * h * (0.6 - m * 0.16), 0, Math.PI * 1.1, Math.PI * 1.8); ink(LEAF, 0.35, 0.6); } }
  });
  /** 如意树：枝上挂着宝石和花 */
  const wish = (x, y, h, a = 1, now = 0) => { tree(x, y, h, a, now); fade(a, () => { for (let m = 0; m < 7; m++) { const v = V(Math.round(Math.abs(x)) + m * 7), jx = x + (v[0] - 0.5) * h * 0.62, jy = y - h * (0.5 + v[1] * 0.2); seg(jx, jy - 7, jx, jy, GOLD, 0.7, 0.6); if (m % 2) jewel(jx, jy + 3, 2.8, HUES[m % 4]); else bloom(jx, jy + 2, 2, HUES[m % 4], 1, now * 0.3 + m); } }); };
  /** 刀叶树：叶子全是往下垂的刀 */
  const blade = (x, y, h, a, now) => fade(a, () => {
    const w = h * 0.045; g.beginPath(); g.moveTo(x - w * 1.6, y); g.lineTo(x - w * 0.6, y - h * 0.62); g.lineTo(x + w * 0.6, y - h * 0.62); g.lineTo(x + w * 1.7, y); g.closePath(); fill('#241a26'); ink(RED, 0.75, 1);
    for (let m = 0; m < 17; m++) { const v = V(Math.round(Math.abs(x)) + m * 5), bx = x + (v[0] - 0.5) * h * 0.64, by = y - h * (0.52 + v[1] * 0.42), len = 13 + v[2] * 9; seg(x, y - h * 0.6, bx, by, RED, 0.4, 0.8); at(bx, by, Math.sin(now * 1.3 + m) * 0.1 + (v[3] - 0.5) * 0.5, () => { path([[0, 0], [2.4, len * 0.25], [0, len], [-2.4, len * 0.25]]); g.closePath(); fill('rgba(214,222,240,0.3)'); ink(RED, 0.95, 0.9); seg(0, 2, 0, len - 2, LAMP, 0.55, 0.5); }); }
  });
  /** 长满铁刺的木棉树 */
  const thorn = (x, y, h, a) => fade(a, () => {
    const w = h * 0.06; g.beginPath(); g.moveTo(x - w * 1.5, y); g.lineTo(x - w * 0.7, y - h * 0.86); g.lineTo(x + w * 0.7, y - h * 0.86); g.lineTo(x + w * 1.5, y); g.closePath(); fill('#241a26'); ink(RED, 0.8, 1);
    for (let m = 0; m < 13; m++) { const d = m % 2 ? 1 : -1, yy = y - h * 0.06 - m * h * 0.062, e = x + d * w * (1.4 - m * 0.05); path([[e, yy + 3], [e + d * 9, yy], [e, yy - 3]]); g.closePath(); fill('rgba(214,222,240,0.3)'); ink(RED, 0.95, 0.9); }
    for (const d of [-1, 0.2, 1]) { g.beginPath(); g.moveTo(x, y - h * 0.84); g.quadraticCurveTo(x + d * h * 0.1, y - h * 0.95, x + d * h * 0.24, y - h * (1 - Math.abs(d) * 0.04)); ink(RED, 0.8, 1.2); }
  });
  /** 镶金边的云（菩萨的云） */
  const cloudG = (x, y, r, a = 1, f = '#2c2a34', c = GOLD) => { if (r < 1) return; fade(a, () => { for (const [dx, dy, q] of [[-r * 0.9, 6, 0.6], [r * 0.9, 7, 0.55], [0, 0, 0.9]]) { ell(x + dx, y + dy, r * q, r * q * 0.56); fill(f); for (let m = 0; m < 3; m++) { ell(x + dx, y + dy + m * 1.6, r * q * (1 - m * 0.2), r * q * 0.56 * (1 - m * 0.2), 0, Math.PI * 1.05, Math.PI * 1.95); ink(c, m ? 0.3 : 0.85, m ? 0.6 : 1.1); } } }); };
  /** 一阵雨：斜着的短线 */
  const shower = (xa, xb, ya, yb, a, now, c, n = 60, off = 0) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const v = V(m + off), t = mod(now * 0.85 + v[0], 1), x = xa + v[1] * (xb - xa), y = ya + t * (yb - ya + v[2] * 30); seg(x, y, x - 1.6, y + 8, c, 0.75 * a * Math.sin(Math.PI * t), 1); } };
  /** 飞着的鸟：两道翅膀 */
  const fly = (x, y, k, now, c = PALE, a = 1, n = 0) => { const f = Math.sin(now * 6 + n * 1.7) * 5 * k; g.beginPath(); g.moveTo(x - 9 * k, y - 3 * k - f); g.quadraticCurveTo(x - 4 * k, y - 5 * k - f * 0.3, x, y); g.quadraticCurveTo(x + 4 * k, y - 5 * k - f * 0.3, x + 9 * k, y - 3 * k - f); ink(c, a, 1.2); mote(x, y, 1.3 * k, c, a); };
  /** 停着的鸟，脚在 (x, y) */
  const perch = (x, y, k, flip, c, a = 1) => fade(a, () => at(x, y - 7 * k, 0, () => { g.scale(k * flip, k); g.beginPath(); g.moveTo(-9, 3); g.quadraticCurveTo(-4, -8, 5, -9); g.quadraticCurveTo(10, -9, 9, -4); g.quadraticCurveTo(6, 3, -9, 3); g.closePath(); fill('#181a2c'); ink(c, 1, 1); path([[9, -7.4], [14.5, -5.6], [9, -4.4]]); g.closePath(); fill(`rgba(${c},1)`); path([[-8, 2], [-15, 6]]); ink(c, 1, 1.4); seg(-1, 3, -1, 7, c, 1, 0.8); seg(2, 3, 2, 7, c, 1, 0.8); }));
  /** 水上的鸟：neck 1 是天鹅的长脖子，小一点是鸭 */
  const swan = (x, y, k, flip, neck = 1, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k * flip, k);
    g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(-15, -9, -2, -9); g.quadraticCurveTo(9, -9, 10, 0); g.closePath(); fill('rgba(226,234,250,0.92)'); ink(LAMP, 1, 0.9);
    g.beginPath(); g.moveTo(8, -4); g.bezierCurveTo(15, -4 - 4 * neck, 7, -4 - 13 * neck, 13, -4 - 17 * neck); ink(LAMP, 1, 2.2);
    ell(14.5, -4.5 - 17 * neck, 2.3, 1.9); fill('rgba(226,234,250,1)'); path([[16.2, -5.4 - 17 * neck], [20.5, -3.8 - 17 * neck], [16.2, -3.2 - 17 * neck]]); g.closePath(); fill(`rgba(${SAFF},1)`);
    g.beginPath(); g.moveTo(-9, -3); g.quadraticCurveTo(0, -8, 6, -2); ink(PALE, 0.8, 0.7); seg(-13, 2.4, 11, 2.4, LAMP, 0.35, 0.6); seg(-8, 5, 7, 5, LAMP, 0.2, 0.6);
  }));
  /** 鹿，蹄子在 y。t 不是 0 就在跑 */
  const deer = (x, y, k, flip, t, c, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k * flip, k);
    for (const [lx, ph] of [[-11, 0], [-8, 1.4], [9, 2.8], [12, 4.2]]) { const w = Math.sin(t + ph) * 7 * (t ? 1 : 0); path([[lx, -16], [lx + w * 0.5, -8], [lx + w, 0]]); ink(c, 0.95, 1.5); }
    ell(0, -19, 15, 6.4); fill('#1c2440'); ink(c, 1, 1.3); path([[-15, -21], [-19, -25]]); ink(c, 1, 1.6);
    path([[11, -22], [18, -36], [23, -36], [17, -18]]); g.closePath(); fill('#1c2440'); ink(c, 1, 1.2); ell(22, -37, 6, 3.4, 0.35); fill('#1c2440'); ink(c, 1, 1.2);
    for (const d of [0, 4]) { path([[18 - d, -40], [15 - d, -50], [18 - d, -57]]); ink(c, 1, 1.2); seg(15 - d, -49, 10 - d, -54, c, 1, 1.1); }
    for (let m = 0; m < 4; m++) mote(-8 + m * 5, -21 + (m % 2) * 3, 0.9, c, 0.8);
  }));
  /** 老虎，脚在 y。lie 1 是趴下了 */
  const tiger = (x, y, k, flip, lie, now) => at(x, y, 0, () => {
    g.scale(k * flip, k); const by = lerp(-19, -8, lie), c = ORA;
    if (lie < 0.85) for (const lx of [-13, -8, 9, 14]) { path([[lx, by + 4], [lx + 1, lerp(0, by + 6, lie)]]); ink(c, 0.95, 2.4); } else { seg(-17, -1.6, -6, -1.6, c, 0.95, 2.4); seg(8, -1.6, 21, -1.6, c, 0.95, 2.4); }
    g.beginPath(); g.moveTo(-18, by - 2); g.quadraticCurveTo(-31, by - 3, -30, by - 13 + Math.sin(now * 1.4) * 2); ink(c, 1, 1.8);
    ell(0, by, 19, 7.5); fill('#2a2028'); ink(c, 1, 1.3);
    for (let m = -3; m <= 3; m++) { path([[m * 4.6, by - 7], [m * 4.6 + 1.8, by - 2], [m * 4.6, by + 3]]); ink(c, 0.6, 1.1); }
    ell(21, by - 5, 7, 6); fill('#2a2028'); ink(c, 1, 1.3); path([[16, by - 10], [17, by - 15], [20.5, by - 11]]); ink(c, 1, 1.1); path([[23, by - 11], [26, by - 15], [27.5, by - 9]]); ink(c, 1, 1.1); seg(26, by - 3, 29, by - 3, c, 0.8, 0.9);
  });
  /** 方柱加横梁的楼阁，台基中点在 (x, y) */
  const pavilion = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k);
    g.beginPath(); g.rect(-34, -6, 68, 6); fill(WALL); ink(PALE, 0.8, 1);
    g.beginPath(); g.rect(-30, -44, 60, 38); fill('#0b1124');
    for (const px of [-28, -10, 10, 28]) { g.beginPath(); g.rect(px - 2.5, -44, 5, 38); fill('#1c2a4e'); ink(GOLD, 0.8, 0.9); }
    g.beginPath(); g.rect(-36, -50, 72, 6); fill(WALL); ink(GOLD, 0.9, 1);
    g.beginPath(); g.rect(-28, -60, 56, 10); fill('#1c2a4e'); ink(PALE, 0.8, 1); for (let q = -24; q < 26; q += 6) seg(q, -58, q, -52, PALE, 0.3, 0.5);
    g.beginPath(); g.rect(-18, -68, 36, 8); fill(WALL); ink(PALE, 0.8, 1);
    g.beginPath(); g.moveTo(-8, -68); g.quadraticCurveTo(0, -82, 8, -68); g.closePath(); fill('#1c2a4e'); ink(GOLD, 0.9, 1); seg(0, -75, 0, -86, GOLD, 0.9, 1.1);
  }));
  /** 立着的灯：灯座的脚在 (x, y)，火在灯碗正中 */
  const diya = (x, y, k, lit, now, n = 0) => {
    const top = y - 13 * k;
    seg(x - 5 * k, y, x + 5 * k, y, GOLD, 0.9, 1.4); seg(x, y, x, top + 5 * k, GOLD, 0.9, 1.6);
    g.beginPath(); g.ellipse(x, top, 8.5 * k, 6 * k, 0, 0, Math.PI); g.closePath(); fill('#2a2438'); ink(GOLD, 0.95, 1); ell(x, top, 6.4 * k, 1.4 * k * cl(0.3 + lit)); fill(`rgba(${SAFF},0.85)`);
    if (lit > 0.06) { glow(x, top - 6 * k, 20 * k * lit, 20 * k * lit, GOLD, 0.5); flame(x, top, 2.8 * k * cl(0.4 + lit), 13 * k * lit, GOLD, 1, now, n); } else { path(curve(x, top - 1, x - 4 * k, top - 8 * k, x + Math.sin(now + n) * k, top - 15 * k, 8)); ink(PALE, 0.45, 0.7); }
  };
  /** 平铺的席子，中点在 (x, y) */
  const mat = (x, y, w) => { path([[x - w / 2, y + 4], [x - w / 2 + 7, y - 4], [x + w / 2 + 7, y - 4], [x + w / 2, y + 4]]); g.closePath(); fill('#1f2c4d'); ink(FOOD, 0.8, 0.9); for (let m = 1; m < 6; m++) seg(x - w / 2 + (w * m) / 6 + 1, y + 4, x - w / 2 + (w * m) / 6 + 7, y - 4, FOOD, 0.3, 0.5); };
  /** 叠好的袈裟 */
  const robe = (x, y, k = 1, a = 1) => fade(a, () => { for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect(x - 7 * k, y - 3 * k - m * 2.6 * k, 14 * k, 2.6 * k, 1.2 * k); fill('rgba(232,150,72,0.5)'); ink(SAFF, 0.95, 0.8); } });
  /** 金刚杵，竖着，中点在 (x, y) */
  const vajraOf = (x, y, k, a) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); glow(0, 0, 16, 22, GOLD, 0.35); for (const d of [-1, 1]) { seg(0, d * 2.4, 0, d * 14, GOLD, 1, 1.3); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(0, d * 4.4); g.quadraticCurveTo(e * 6.4, d * 8.4, 0, d * 14); ink(GOLD, 1, 1.1); } ell(0, d * 4.4, 3.4, 1.3); ink(GOLD, 1, 1); } ell(0, 0, 2.6, 2.6); fill(`rgba(${GOLD},1)`); }));

  const GIFT = [[30, 24], [84, 8], [112, 38], [296, 32], [326, 10], [372, 28], [-40, 14], [-126, 30], [-214, 10], [-306, 26], [446, 16], [528, 32], [618, 12], [712, 26]];
  const LIVES = [[30, 30], [86, 24], [142, 14], [200, -6], [258, -26], [312, -44]];

  return {
    // 0：写完的书放在架子上发着金光；金线从书里伸向四面八方的人，谁接到了，身上就多了一串金珠（「像戴着饰物一样」）
    gift({ s, now }) {
      const gy = 212;
      land(gy); palm(-150, gy + 1, 36); palm(560, gy + 1, 34);
      GIFT.forEach(([x, dy], n) => {
        const y = gy + dy, q = ramp(s, 0.8 + n * 0.2, 2.4 + n * 0.2), w = ramp(s, 2.2 + n * 0.2, 3.4 + n * 0.2), P = curve(200, gy - 14, (200 + x) / 2, y - 76 - Math.abs(x - 200) * 0.1, x, y - 5, 22);
        if (q > 0.01) { path(part(P, q)); ink(GOLD, 0.55, 0.9); } if (q > 0.95) flowing(P, now, '255,240,196', 0.9, 1.3, 2, 0.25, n * 0.13);
        pt(x, y, 3.2, LAMP, 1, now); glow(x, y, 12, 12, GOLD, 0.3 * w);
        for (let m = 0; m < 7; m++) { const e = m - 3; mote(x + e * 2.3, y + 13 - Math.abs(e) * 3, m === 3 ? 2.3 : 1.15, GOLD, cl(w * 7 - m)); }
      });
      book(200, gy + 18, 1.7); me(146, gy + 12, now);
    },
    // 1：左边是冰地（冻着的），右边是火地（烧着的）。上面来了一大片镶金边的云：左边的人身边暖起来、冰化了，右边下雨、火灭了
    coldhot({ s, now }) {
      const gy = 208, c = ramp(s, 0.4, 2), warm = ramp(s, 1.8, 5), wet = ramp(s, 1.6, 3), cool = ramp(s, 2.4, 5.4);
      sky(0.55);
      g.fillStyle = '#16233f'; g.fillRect(L, gy, 200 - L, 500); g.fillStyle = `rgba(78,20,24,${1 - cool})`; g.fillRect(200, gy, R - 200, 500); g.fillStyle = '#16233f'; g.fillRect(L, gy, R - L, 500); g.fillStyle = `rgba(78,20,24,${1 - cool})`; g.fillRect(200, gy, R - 200, 500);
      seg(L, gy, 200, gy, AQUA, 0.8, 1.1); seg(200, gy, R, gy, RED, 0.85 * (1 - cool), 1.1); seg(200, gy, R, gy, PALE, 0.7 * cool, 1.1);
      for (let x = L + 6, n = 0; x < 194; x += 16, n++) { const v = V(n + 20), h = (15 + v[0] * 32) * (1 - 0.8 * warm), bx = x + v[1] * 8, by = gy + 2 + v[2] * 42, tip = (v[3] - 0.5) * 5; path([[bx - 4.4, by], [bx + tip, by - h], [bx + 4.4, by]]); g.closePath(); fill('rgba(150,220,230,0.16)'); ink(AQUA, 0.85, 0.9); seg(bx, by - 1, bx + tip * 0.6, by - h * 0.6, LAMP, 0.4, 0.5); if (warm > 0.3) seg(bx - 9, by + 1, bx + 9, by + 1, AQUA, 0.4 * warm, 0.8); }
      for (let m = 0; m < 56; m++) { const v = V(m + 80), t = mod(now * 0.22 + v[0], 1); mote(L + v[1] * (196 - L) + Math.sin(now + m) * 4, -20 + t * (gy + 30), 1.1, LAMP, 0.75 * (1 - warm)); }
      for (let x = 208, n = 0; x < R; x += 19, n++) { const v = V(n + 140); flame(x + v[0] * 8, gy + 6 + v[1] * 44, 6.5, (18 + v[2] * 28) * (1 - cool), n % 3 ? RED : SAFF, 1 - cool, now, n); }
      for (let n = 0; n < 16; n++) { const v = V(n + 200), x = 215 + v[0] * (R - 215), y = gy + 10 + v[1] * 40; seg(x - 12, y, x + 12, y, AQUA, 0.5 * cool, 0.9); }
      glow(200, 44, 320 * c, 50 * c, GOLD, 0.26 * c);
      for (let n = 0; n < 13; n++) { const v = V(n + 230); cloudG(-330 + n * 88 + v[0] * 26, 40 + v[1] * 20, (30 + v[2] * 14) * c, c); }
      shower(205, R, 66, gy - 10, wet, now, AQUA, 76, 300);
      [[36, 18], [98, 32], [152, 12], [-70, 22], [-190, 14], [-310, 30]].forEach(([x, dy], n) => { const y = gy + dy, sh = Math.sin(now * 31 + n * 2) * 1 * (1 - warm); glow(x, y, 6 + 16 * warm, 6 + 14 * warm, ORA, 0.55 * warm); mix(x + sh, y, 3.1, AQUA, LAMP, warm, 1, now); });
      [[246, 16], [304, 32], [362, 12], [450, 24], [560, 14], [680, 30]].forEach(([x, dy]) => soul(x, gy + dy, cool, now));
    },
    // 2：刀叶林和长满铁刺的木棉树，从中间往两边，一棵棵变成开花的树和挂着宝石的如意树；树下的人身上的红也退了
    grove({ s, now }) {
      const gy = 214, K2 = (x) => ramp(s, 1 + Math.abs(x - 200) * 0.006, 3.4 + Math.abs(x - 200) * 0.006), all = ramp(s, 1.2, 5);
      hell(gy, 1 - all); fires(gy, 1 - all, now, 0, 34, 40);
      [-330, -215, -100, 30, 116, 200, 286, 372, 490, 600, 715].forEach((x, n) => {
        const k = K2(x), h = 100 + (n % 3) * 14;
        if (n % 2) { thorn(x, gy + 2, h, 1 - k); wish(x, gy + 2, h, k, now); } else { blade(x, gy + 2, h, 1 - k, now); tree(x, gy + 2, h, k, now); for (let m = 0; m < 6; m++) { const v = V(n * 9 + m + 40); bloom(x + (v[0] - 0.5) * h * 0.6, gy - h * (0.52 + v[1] * 0.36), 2.2, HUES[m % 2], k, now * 0.3 + m); } }
      });
      for (let n = 0; n < 46; n++) { const v = V(n + 330), x = -380 + v[0] * 1160; bloom(x, gy + 8 + v[1] * 40, 1.8, HUES[n % 3], K2(x), n); }
      [[62, 20], [158, 32], [244, 16], [330, 30], [-60, 24], [-170, 16], [440, 22], [560, 30]].forEach(([x, dy]) => soul(x, gy + dy, K2(x), now));
    },
    // 3：火地上漫出一片片湖；莲花开了，香气往上飘；天鹅和鸭在水上，水鸟飞过
    lakes({ s, now }) {
      const gy = 188, q = ramp(s, 0.5, 3.2), b = ramp(s, 2.4, 5);
      hell(gy, 1 - q); fires(gy, 1 - q, now, 40, 24, 56);
      [[200, gy + 36, 158, 24], [-190, gy + 28, 130, 17], [590, gy + 30, 140, 18]].forEach(([x, y, rx, ry], n) => {
        if (q < 0.03) return;
        ell(x, y, rx * q, ry * q); fill(TEAL); ink(AQUA, 0.8, 1);
        for (let m = 0; m < 16; m++) { const v = V(m + n * 20 + 60), dx = (v[0] - 0.5) * 1.3 * rx * q, dy = (v[1] - 0.5) * 1.1 * ry * q, w = 5 + v[2] * 6; seg(x + dx - w + Math.sin(now + m) * 2, y + dy, x + dx + w + Math.sin(now + m) * 2, y + dy, AQUA, 0.4 * q, 0.7); }
        for (let m = 0; m < 6; m++) { const v = V(m + n * 20 + 100), lx = x + (m - 2.5) * rx * 0.3 + v[0] * 10, ly = y - ry * 0.3 + (m % 2) * ry * 0.75 + v[1] * 3; if (b < 0.03) continue; ell(lx, ly + 1, 9 * b, 2.6 * b); fill('#1d4a4a'); fade(b, () => lotus(lx, ly, 0.5 * b + 0.05, PINK, '#5a3560')); const pts = []; for (let t = 0; t <= 1.001; t += 0.1) pts.push([lx + Math.sin(t * 6 + now * 0.8 + m) * 3.4, ly - 12 - t * 34 * b]); path(pts); ink(PINK, 0.32 * b, 0.7); }
        for (const d of [-1, 1]) for (let m = 0; m < 4; m++) seg(x + d * rx * q * 0.97 + m * 3 * d, y + 2, x + d * rx * q * 0.97 + m * 3 * d + Math.sin(now + m) * 1.5, y - 12 - m * 2, LEAF, 0.7 * q, 0.8);
      });
      swan(146 + Math.sin(now * 0.25) * 16, gy + 34, 1.05, 1, 1, b); swan(268 - Math.sin(now * 0.2) * 12, gy + 46, 1.2, -1, 1, b); swan(206 + Math.sin(now * 0.3) * 8, gy + 28, 0.62, 1, 0.42, b); swan(226 + Math.sin(now * 0.3) * 8, gy + 30, 0.56, 1, 0.42, b);
      swan(-190, gy + 30, 0.9, -1, 1, b); swan(600, gy + 32, 0.95, 1, 1, b);
      for (let n = 0; n < 5; n++) fly(mod(now * 16 + n * 190, 1200) - 400, 58 + n * 13 + Math.sin(now + n) * 4, 0.9, now, LAMP, b, n);
      [[62, 12], [344, 10], [-60, 14], [470, 12]].forEach(([x, dy]) => soul(x, gy + dy, q, now));
    },
    // 4：左边那堆烧红的炭变成一堆宝石，滚烫的地变成水晶铺的地；右边两座合拢来夹人的山，变成两座里面有光的宫殿
    jewels({ s, now }) {
      const gy = 212, k = ramp(s, 0.8, 3.2), fl = ramp(s, 1.8, 4.4), m2 = ramp(s, 3, 5.6), press = ramp(s, 0, 1.4), cx = 292;
      hell(gy, 1 - fl);
      for (let n = 0; n < 9; n++) seg(L, gy + 3 + n * n * 1.3, R, gy + 3 + n * n * 1.3, AQUA, 0.32 * fl, 0.6);
      for (let n = -14; n <= 14; n++) seg(200 + n * 30, gy, 200 + n * 92, gy + 110, AQUA, 0.26 * fl, 0.6);
      for (let n = 0; n < 18; n++) { const v = V(n + 20), x = -300 + v[0] * 1000, y = gy + 8 + v[1] * 44, q = 2.6 * fl * (0.6 + 0.4 * Math.sin(now * 2 + n)); seg(x - q, y, x + q, y, WHITE, 0.8 * fl, 0.7); seg(x, y - q, x, y + q, WHITE, 0.8 * fl, 0.7); }
      for (const [c0, far] of [[cx, 0], [-150, 1], [690, 1]]) for (const d of [-1, 1]) {
        const mx = c0 + d * (52 - 20 * press), w = 78, h = 128;
        fade(1 - m2, () => { path([[mx - w / 2, gy], [mx - w * 0.22 - d * 6, gy - h * 0.62], [mx - d * 10, gy - h], [mx + w * 0.26 - d * 6, gy - h * 0.55], [mx + w / 2, gy]]); g.closePath(); fill('#1a1220'); ink(RED, 0.85, 1.1); for (let n = 1; n < 5; n++) seg(mx - w * 0.3 + n * 8, gy - 6, mx - d * 8 + n * 3, gy - h * 0.8 + n * 14, RED, 0.25, 0.6); });
        const px = c0 + d * 62; pavilion(px, gy, far ? 0.9 : 1, m2);
        for (const e of [-19, 0, 19]) { glow(px + e, gy - 22, 9 * m2, 12 * m2, WHITE, 0.6 * m2); pt(px + e, gy - 22, 2.6, WHITE, m2, now + e); }
      }
      soul(cx, gy + 16, m2, now); soul(160, gy + 30, k, now);
      glow(96, gy - 8, 56, 34, RED, 0.4 * (1 - k)); glow(96, gy - 8, 56, 34, GOLD, 0.34 * k);
      let n = 0; for (let row = 0; row < 4; row++) for (let i = 0; i < 5 - row; i++, n++) {
        const x = 96 + (i - (4 - row) / 2) * 15 + V(n + 60)[0] * 3, y = gy + 8 - row * 10.5;
        fade(1 - k, () => { ell(x, y, 7, 5.6); fill('#3a1218'); ink(RED, 0.9, 1); mote(x + 1, y - 1, 2.2 + Math.sin(now * 3 + n), SAFF, 0.7); });
        jewel(x, y + 1, 6.4, HUES[n % 4], k); if (k > 0.6 && n % 3 === 0) { const q = 3 * (0.6 + 0.4 * Math.sin(now * 2.4 + n)); seg(x - q, y - 5, x + q, y - 5, WHITE, k, 0.7); seg(x, y - 5 - q, x, y - 5 + q, WHITE, k, 0.7); }
      }
    },
    // 5：天上往下落的火炭和刀，落着落着变成了花；地上两群人本来举着刀对砍，现在互相扔花玩
    flowerRain({ s, now }) {
      const gy = 214, k = ramp(s, 1.4, 4.2);
      hell(gy, 1 - k); fires(gy, (1 - k) * 0.7, now, 90, 44, 40);
      for (let n = 0; n < 34; n++) { const v = V(n + 360); mote(-330 + v[0] * 1060, gy + 8 + v[1] * 44, 1.4, n % 2 ? PINK : WHITE, 0.75 * k); }
      for (let n = 0; n < 48; n++) {
        const v = V(n + 100), t = mod(now * (0.16 + v[2] * 0.1) + v[0], 1), x = -320 + v[1] * 1040 + Math.sin(now * 0.8 + n) * 6 * k, y = -30 + t * (gy + 30), a = Math.sin(Math.PI * t) ** 0.5, kk = cl(k * 1.6 - v[3] * 0.6);
        if (kk < 1) { if (n % 3 === 0) at(x, y, 0.5 + n, () => { path([[0, -8], [2, 0], [0, 8], [-2, 0]]); g.closePath(); fill('rgba(214,222,240,0.3)'); ink(RED, a * (1 - kk), 0.9); }); else { mote(x, y, 2.5, RED, a * (1 - kk)); seg(x, y - 4, x + 1, y - 13, SAFF, 0.5 * a * (1 - kk), 0.8); } }
        if (kk > 0) bloom(x, y, 2.7, HUES[n % 3], a * kk, now * 0.6 + n);
      }
      const A = [[70, 20], [100, 36], [124, 12], [146, 30]], B = [[330, 20], [300, 36], [276, 12], [254, 30]];
      for (const [T, d] of [[A, 1], [B, -1]]) T.forEach(([x, dy], n) => { const y = gy + dy, sw = Math.sin(now * 5 + n * 2) * 0.5; at(x + d * 5, y - 3, d * (0.9 + sw), () => { seg(0, 0, 0, -15, RED, 1 - k, 1.6); seg(-3, -3, 3, -3, RED, 1 - k, 1.2); }); soul(x, y, k, now); });
      for (const [x, d] of [[-150, 1], [-90, -1], [520, 1], [590, -1]]) soul(x, gy + 22, k, now);
      for (let m = 0; m < 8; m++) { const t = mod(now * 0.34 + m / 8, 1), [x0, y0] = (m % 2 ? B : A)[m % 4], [x1, y1] = (m % 2 ? A : B)[(m + 1) % 4], P = curve(x0, gy + y0 - 6, (x0 + x1) / 2, gy - 54 - (m % 3) * 12, x1, gy + y1 - 6, 20), [px, py] = P[Math.floor(t * 20)]; bloom(px, py, 2.9, HUES[m % 3], k * Math.sin(Math.PI * t) ** 0.4, now * 2 + m); }
    },
    // 6：下面是火一样烫的河，里面的人只剩骨架（一圈骨白色的虚线）。他们一个个升上去，到了天上那条蓝色的河里，成了亮的光，旁边是天女（淡粉）
    river({ s, now, half }) {
      const y0 = 202, up = 72;
      sky(0.95); hills(y0, L, R, 0.35);
      glow(200, up + 12, 440, 30, AQUA, 0.2);
      for (let n = 0; n < 7; n++) { const pts = []; for (let x = Math.max(L, 180 - half); x <= Math.min(R, 220 + half); x += 12) pts.push([x, up + n * 4.6 + Math.sin(x * 0.02 + now * 0.8 + n) * 3 - (x - 200) * 0.025]); path(pts); ink(n % 2 ? LAMP : AQUA, 0.55, 0.9); }
      for (let n = 0; n < 9; n++) { const x = -300 + n * 118, y = up + 14 - (x - 200) * 0.025; ell(x, y + 1, 8, 2.2); fill('#1d4a4a'); lotus(x, y, 0.42, PINK, '#5a3560'); }
      g.fillStyle = '#3a1216'; g.fillRect(L, y0, R - L, 500);
      for (let n = 0; n < 8; n++) { const pts = []; for (let x = Math.max(L, 180 - half); x <= Math.min(R, 220 + half); x += 12) pts.push([x, y0 + n * 9 + Math.sin(x * 0.03 - now * 1.4 + n * 1.7) * 3]); path(pts); ink(n % 2 ? SAFF : RED, n ? 0.5 : 0.9, n ? 0.8 : 1.2); }
      for (let x = L + 12, n = 0; x < R; x += 27, n++) { const v = V(n + 30); flame(x + v[0] * 9, y0 + 8 + v[1] * 50, 5, 10 + v[2] * 12, n % 2 ? RED : SAFF, 0.9, now, n); }
      for (let n = -5; n < 12; n++) {
        const v = V(n + 80), bx = 40 + n * 54 + v[0] * 14, by = y0 + 18 + ((n + 6) % 3) * 11, tx = 58 + n * 47, ty = up + 9 + ((n + 6) % 2) * 8 - (tx - 200) * 0.025, d = Math.min(6, Math.abs(n - 3)), k = ramp(s, 1 + d * 0.42, 3.4 + d * 0.42);
        const x = lerp(bx, tx, k), y = lerp(by, ty, k) - Math.sin(Math.PI * k) * 12;
        if (k > 0.02) dash([1.5, 4], () => seg(bx, by, x, y + 5, GOLD, 0.3, 0.8));
        hollow(x, y, 4.4, BONE, 1 - k); if (k < 0.5) { seg(x - 2.4, y, x + 2.4, y, BONE, 0.6 * (1 - 2 * k), 0.7); }
        glow(x, y, 12 * k, 12 * k, WHITE, 0.4 * k); pt(x, y, 3.5, WHITE, k, now);
        pt(tx + 13, ty - 4, 2.7, PINK, ramp(k, 0.75, 1), now);
      }
    },
    // 7：一片黑里，阎魔的差役（红，拿着棍）和乌鸦、秃鹫忽然抬头：半空亮起一团光，旁边一支金刚杵。黑暗散了，他们放下棍子，红变成蓝白，跟着往上走
    vajra({ s, now }) {
      const gy = 216, k = ramp(s, 0.6, 2.8), free = ramp(s, 3, 5), go = ramp(s, 4, 6.4), X = 200, Y = 68;
      hell(gy, 0.85 - 0.6 * free); fires(gy, 0.75 * (1 - free * 0.8), now, 10, 38, 40);
      for (const [x, d] of [[62, 1], [-170, 1], [560, -1]]) { g.beginPath(); g.moveTo(x - 5, gy + 2); g.lineTo(x - 2, gy - 84); g.lineTo(x + 2, gy - 84); g.lineTo(x + 6, gy + 2); g.closePath(); fill('#1a1622'); ink(PALE, 0.6, 1); seg(x, gy - 60, x + d * 30, gy - 78, PALE, 0.7, 1.4); seg(x, gy - 78, x - d * 22, gy - 96, PALE, 0.7, 1.2); seg(x, gy - 84, x + d * 8, gy - 108, PALE, 0.7, 1.1); }
      g.beginPath(); path([[322, gy + 2], [330, gy - 22], [346, gy - 28], [362, gy - 20], [370, gy + 2]]); g.closePath(); fill('#1a1622'); ink(PALE, 0.6, 1);
      g.fillStyle = `rgba(3,5,12,${0.74 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100);
      glow(X, Y, 170 * k, 130 * k, WHITE, 0.4 * k);
      for (let m = 0; m < 14; m++) { const t = (m / 14) * TAU + now * 0.04; seg(X + Math.cos(t) * 15, Y + Math.sin(t) * 15, X + Math.cos(t) * (25 + (m % 2) * 11), Y + Math.sin(t) * (25 + (m % 2) * 11), WHITE, 0.5 * k, 1); }
      high(X, Y, 6, k, now); vajraOf(X + 34, Y + 6, 1.25, k);
      const up = (x, y, n) => [lerp(x, X + (x - X) * 0.5, go), lerp(y, Y + 58 + (n % 2) * 14, go)];
      [[92, gy - 78, 0.95, 1], [42, gy - 96, 0.85, 1], [346, gy - 28, 1.25, -1]].forEach(([x, y, kk, f], n) => { const [bx, by] = up(x, y, n); if (go > 0.05) { fly(bx, by, kk, now, LAMP, 1, n); } else { perch(x, y, kk, f, RED, 1 - free); perch(x, y, kk, f, LAMP, free); } });
      [[116, 10], [250, 24], [300, 6], [-90, 14], [500, 12]].forEach(([x, dy], n) => {
        const y = gy + dy, [gx, g2] = up(x, y, n);
        at(x + 9, lerp(y - 1, y + 9, free), lerp(-0.5, 1.45, free), () => { seg(0, 0, 0, -20, RED, lerp(1, 0.55, free), 2.6); ell(0, -21, 3, 3); fill(`rgba(${RED},${lerp(1, 0.55, free)})`); });
        sight(gx, g2 - 4, X, Y + 10, WHITE, ramp(s, 1.6, 2.8), 0.5 * (1 - go)); thread(gx, g2 - 3, X, Y + 9, go, WHITE, 0.4, 0.8, 4);
        mix(gx, g2, 4, RED, LAMP, free, 1, now);
      });
      soul(160, gy + 32, free, now); soul(214, gy + 38, free, now);
    },
    // 8：莲花带着香水像雨一样落下来，落到哪里，哪里的火「嗤」地灭了、冒起白汽；地狱里的人抬头，看见高处一团光，旁边一枝莲花
    lotusRain({ s, now }) {
      const gy = 212, k = ramp(s, 1, 4.6), X = 304, Y = 64, see = ramp(s, 3.4, 5.2), fall = ramp(s, 0.1, 1.2);
      hell(gy, 1 - 0.85 * k);
      for (let x = L + 8, n = 0; x < R; x += 20, n++) {
        const v = V(n + 60), q = cl((1 - k) * 1.5 - v[3] * 0.5), fx = x + v[0] * 8, fy = gy + 6 + v[1] * 44;
        flame(fx, fy, 6.5, (18 + v[2] * 26) * q, n % 3 ? RED : SAFF, q, now, n);
        if (q < 0.9) { const pts = []; for (let t = 0; t <= 1.001; t += 0.125) pts.push([fx + Math.sin(t * 5 + now * 1.2 + n) * 3.6, fy - 3 - t * 30]); path(pts); ink(PALE, 0.42 * (1 - q) * (0.6 + 0.4 * Math.sin(now * 0.9 + n)), 0.8); seg(fx - 10, fy + 1, fx + 10, fy + 1, AQUA, 0.45 * (1 - q), 0.9); }
      }
      for (let n = 0; n < 13; n++) { const v = V(n + 420), x = -300 + n * 82 + v[0] * 30, y = gy + 12 + v[1] * 36; fade(ramp(k, 0.3 + v[2] * 0.4, 0.8 + v[2] * 0.2), () => { ell(x, y + 1, 9, 2.6); fill('#1d4a4a'); lotus(x, y, 0.5, PINK, '#5a3560'); }); }
      for (let n = 0; n < 26; n++) { const v = V(n + 160), t = mod(now * (0.13 + v[2] * 0.06) + v[0], 1), x = -280 + v[1] * 960, y = -24 + t * (gy + 16), a = Math.sin(Math.PI * t) ** 0.5 * fall; fade(a, () => lotus(x, y, 0.44, PINK, '#5a3560')); seg(x - 9, y - 16, x - 9.6, y - 9, AQUA, 0.7 * a, 0.9); seg(x + 8, y - 22, x + 7.4, y - 15, AQUA, 0.7 * a, 0.9); }
      glow(X, Y, 90 * see, 70 * see, WHITE, 0.3 * see); high(X, Y, 5.5, see, now);
      if (see > 0.02) { path(curve(X + 13, Y + 26, X + 30, Y + 10, X + 27, Y - 8, 12)); ink(LEAF, 0.9 * see, 1.3); fade(see, () => lotus(X + 27, Y - 8, 0.75, PINK, '#5a3560')); }
      [[78, 18], [146, 34], [212, 14], [258, 32], [-80, 20], [-200, 30], [470, 18], [600, 30]].forEach(([x, dy]) => { const y = gy + dy; soul(x, y, k, now); if (x > 0 && x < 400) sight(x, y - 4, X - 6, Y + 10, WHITE, see, 0.4, 16); });
    },
    // 9：火灭了的地上，中间来了一团发光的金光（那位少年）。两边的人喊着跑过来围住它，身上的红退了，每个人心里也亮起一点金（菩提心）
    youth({ s, now }) {
      const gy = 200, X = 200, Y = gy - 14, a = ramp(s, 0.2, 1.6);
      land(gy, 0.4);
      for (let n = 0; n < 24; n++) { const v = V(n + 500); mote(-320 + v[0] * 1040, gy + 8 + v[1] * 46, 1.3, RED, 0.5 * (1 - ramp(s, 2, 5)) * (0.6 + 0.4 * Math.sin(now * 2 + n))); }
      ell(X, gy + 6, 34, 6); fill('#1a2747'); ink(GOLD, 0.5 * a, 0.8);
      youthLight(X, Y, 8, now, a);
      for (let n = 0; n < 20; n++) {
        const v = V(n + 260), side = n % 2 ? 1 : -1, fx = X + side * (250 + v[0] * 250), fy = gy + 12 + v[1] * 40, ang = (n / 20) * TAU + 0.2, tx = X + Math.cos(ang) * (96 + v[2] * 50), ty = gy + 24 + Math.sin(ang) * 15;
        const k = ramp(s, 0.8 + v[3] * 2, 3 + v[3] * 2.4), x = lerp(fx, tx, k), y = lerp(fy, ty, k) - Math.abs(Math.sin(k * Math.PI * 4)) * 5 * (k < 1 ? 1 : 0), b = ramp(s, 4.2 + v[3], 5.4 + v[3]);
        thread(X, Y + 4, x, y - 3, b, GOLD, 0.3, 0.7, 12);
        mix(x, y, 3.1, RED, LAMP, ramp(k, 0.3, 1), 1, now); mote(x, y, 1.5, GOLD, b); glow(x, y, 9, 9, GOLD, 0.3 * b);
      }
    },
    // 10：近看：莲座上那团金光。一位位天神（白光，头上浮着一圈窄金圈）从高处低到莲座脚下；花落在金光上面；两边楼阁里是唱歌的天女（淡粉）
    manju({ s, now }) {
      const gy = 204, X = 200, base = gy - 4;
      sky(1); hills(gy - 2, L, R, 0.3); ground(gy);
      [[46, 0.95], [354, 0.95], [-108, 0.9], [-262, 0.95], [508, 0.9], [664, 0.95]].forEach(([x, kk], n) => {
        pavilion(x, gy - 1, kk);
        for (const e of [-19, 0, 19]) pt(x + e * kk, gy - 22 * kk, 2.6, PINK, 1, now + e);
        for (let m = 0; m < 3; m++) ribbon(x + (m - 1) * 16, gy - 88 * kk, x + (m - 1) * 26 + (x < 200 ? 14 : -14), gy - 134 * kk, ramp(s, 1 + m * 0.5, 3 + m * 0.5), now, m + n, GOLD, 0.6);
      });
      for (let n = 0; n < 18; n++) { const v = V(n + 44), t = mod(now * 0.2 + v[0], 1), x = X + (v[1] - 0.5) * 96 * (1 - t * 0.45), y = 4 + t * (base - 70); bloom(x, y, 2.5, HUES[n % 2], Math.sin(Math.PI * t) ** 0.5 * ramp(s, 0.8, 2.2), now + n); }
      lotus(X, base, 1.7, GOLD, '#3a3040'); youthLight(X, base - 44, 8.5, now);
      for (let n = 0; n < 12; n++) {
        const side = n % 2 ? 1 : -1, i = n >> 1, k = ramp(s, 0.6 + i * 0.38, 3 + i * 0.38), x = lerp(X + side * (26 + i * 24), X + side * (44 + i * 17), k), y = lerp(22 + (i % 2) * 16, base + 10 + (i % 3) * 7, k);
        glow(x, y, 9, 9, WHITE, 0.35); pt(x, y, 3, WHITE, 1, now + n);
        at(x - side * 2.5 * k, y - 7 + 1.5 * k, -side * 0.6 * k, () => { ell(0, 0, 4.6, 1.5); ink(GOLD, 1, 1.2); });
      }
      for (let n = 0; n < 15; n++) { const v = V(n + 70), x = -70 + n * 38 + v[0] * 12, y = gy + 30 + (n % 2) * 8 - Math.abs(Math.sin(now * 3 + n)) * 4 * ramp(s, 3, 5); pt(x, y, 3, LAMP, 1, now); }
    },
    // 11：一片片镶金边的云，每片云里一团白光（菩萨们），中间最大的一片领头；云里降下雨、清凉的风和香气，地上最后的火灭了，长出花草
    bodhiClouds({ s, now }) {
      const gy = 212, c = ramp(s, 0.3, 2.2), wet = ramp(s, 1.6, 3.2), cool = ramp(s, 2.6, 5.6);
      hell(gy, 1 - cool); fires(gy, 1 - cool, now, 200, 22, 46);
      glow(200, 52, 320 * c, 60 * c, GOLD, 0.3 * c);
      for (let n = 0; n < 13; n++) { const v = V(n + 230), big = n === 6, x = -330 + n * 88 + (big ? 2 : v[0] * 26), y = (big ? 50 : 42 + v[1] * 24), r = (30 + v[2] * 12) * (big ? 1.45 : 1) * c; cloudG(x, y, r, c); glow(x, y + 2, r * 1.1, r * 0.62, WHITE, 0.55 * c); }
      shower(-400, 800, 74, gy - 14, wet, now, GOLD, 110, 240);
      for (let m = 0; m < 7; m++) { const x0 = mod(now * 34 + m * 190, 1300) - 450, y = 104 + m * 13, pts = []; for (let t = 0; t <= 1.001; t += 0.08) pts.push([x0 + t * 74, y + Math.sin(t * 5 + m) * 4]); for (let q = 0; q < 4.6; q += 0.4) pts.push([x0 + 74 + Math.sin(q) * (6 - q), y - 7 + Math.cos(q) * (6 - q) + Math.sin(5 + m) * 4]); path(pts); ink(AQUA, 0.5 * wet, 0.9); }
      for (let m = 0; m < 26; m++) { const v = V(m + 380), t = mod(now * 0.1 + v[0], 1); mote(-350 + v[1] * 1100 + t * 60, 96 + v[2] * 100 + Math.sin(now + m) * 5, 1.2, PINK, 0.6 * wet * Math.sin(Math.PI * t)); }
      for (let n = 0; n < 50; n++) { const v = V(n + 440), x = -390 + v[0] * 1190, y = gy + 8 + v[1] * 44, q = ramp(cool, 0.3 + v[2] * 0.4, 0.8 + v[2] * 0.2); if (q < 0.02) continue; for (const d of [-2.4, 0, 2.4]) seg(x + d, y, x + d * 1.8, y - 7 * q, LEAF, 0.8, 0.8); if (n % 2) bloom(x, y - 8 * q, 1.9 * q, HUES[n % 3], q, n); }
      for (let n = 0; n < 16; n++) { const v = V(n + 520), x = -340 + n * 70 + v[0] * 22, y = gy + 14 + v[1] * 30 - Math.abs(Math.sin(now * 2.6 + n)) * 4 * cool; soul(x, y, cool, now); }
    },
    // 12：鹿被老虎追着跑；老虎停下、趴下了，鹿转身走回来，站在它旁边，一只小鸟落在老虎背上。树上，鹰和小鸟也并排停着
    animals({ s, now }) {
      const gy = 194, chase = ramp(s, 0, 2.2), run = 1 - ramp(s, 1.6, 2.6), lie = ramp(s, 2.2, 3.6), back = ramp(s, 3.4, 5.6), land2 = ramp(s, 4.8, 6.2);
      land(gy, 0.5); tree(52, gy + 2, 128, 1, now); tree(-150, gy + 2, 110, 0.9, now); tree(560, gy + 2, 120, 0.9, now); palm(388, gy + 1, 40); palm(700, gy + 1, 36);
      for (let n = 0; n < 30; n++) { const v = V(n + 300), x = -380 + v[0] * 1170, y = gy + 8 + v[1] * 46; for (const d of [-2, 0, 2]) seg(x + d, y, x + d * 1.8, y - 6, LEAF, 0.6, 0.7); }
      // 树上：鹰先在天上盘旋，然后落到小鸟旁边
      seg(52, gy - 70, 108, gy - 84, PALE, 0.8, 1.6);
      perch(84, gy - 79, 0.6, 1, LAMP); perch(70, gy - 75, 0.55, 1, LAMP);
      { const hx = lerp(210 + Math.cos(now * 1.1) * 60, 101, back), hy = lerp(50 + Math.sin(now * 1.1) * 14, gy - 96, back); if (back < 0.97) { fly(hx, hy, 1.5, now, RED, 1 - back); fly(hx, hy, 1.5, now, LAMP, back); } else perch(101, gy - 83, 0.95, -1, LAMP); }
      const dx = lerp(lerp(196, 112, chase), 214, back), flip = back > 0.03 ? 1 : -1, moving = (chase < 1 || (back > 0.03 && back < 0.99)) ? now * 10 : 0, tx = lerp(336, 290, chase);
      if (run > 0.02) for (let m = 0; m < 3; m++) seg(dx + 26 + m * 7, gy + 8 + m * 5, dx + 38 + m * 7, gy + 8 + m * 5, RED, 0.6 * run, 0.9);
      deer(dx, gy + 30, 1.2, flip, moving, RED, run); deer(dx, gy + 30, 1.2, flip, moving, LAMP, 1 - run);
      tiger(tx, gy + 34, 1.3, -1, lie, now);
      if (land2 > 0.02) { const by = lerp(gy - 60, gy + 34 - 15.5 * 1.3, land2); if (land2 < 0.97) fly(tx + 4, by - 6, 0.8, now, LAMP, 1); else perch(tx + 4, by, 0.62, -1, LAMP); }
    },
    // 13：裂开的干地上，饿鬼（又小又暗的灰光）守着空碗。高处一团白光，一道道白色的乳汁流下来，碗满了，他们亮起来，脚下汇成一池
    ghosts({ s, now }) {
      const gy = 202, X = 200, Y = 50, wash = ramp(s, 3.4, 5.8);
      sky(0.85); hills(gy - 2, L, R, 0.35); ground(gy);
      for (let n = 0; n < 34; n++) { const v = V(n + 20), x = -380 + v[0] * 1170, y = gy + 8 + v[1] * 44; path([[x - 9, y - 2], [x - 3, y + 2], [x + 3, y - 1], [x + 10, y + 3]]); ink(ROPE, 0.6 * (1 - wash), 0.8); }
      for (const x of [362, -120, 640]) { seg(x, gy + 2, x - 2, gy - 60, PALE, 0.6, 1.6); seg(x - 1, gy - 36, x + 18, gy - 58, PALE, 0.6, 1); seg(x - 2, gy - 48, x - 16, gy - 70, PALE, 0.6, 1); }
      if (wash > 0.02) { ell(X, gy + 36, 190 * wash, 13 * wash); fill('rgba(230,236,250,0.16)'); ink(WHITE, 0.5 * wash, 0.8); for (let m = 0; m < 12; m++) { const v = V(m + 90), w = 6 + v[2] * 6; seg(X + (v[0] - 0.5) * 300 * wash - w, gy + 36 + (v[1] - 0.5) * 16 * wash, X + (v[0] - 0.5) * 300 * wash + w, gy + 36 + (v[1] - 0.5) * 16 * wash, WHITE, 0.4 * wash, 0.7); } }
      glow(X, Y, 80, 60, WHITE, 0.3); high(X, Y, 5.5, 1, now);
      for (let n = -3; n < 11; n++) {
        const x = 44 + n * 52, y = gy + 14 + ((n + 4) % 2) * 18, d = Math.abs(n - 3), q = ramp(s, 0.8 + d * 0.3, 2.6 + d * 0.3), full = ramp(s, 2.2 + d * 0.3, 3.8 + d * 0.3), P = curve(X + (n - 3) * 4, Y + 9, lerp(X, x, 0.55), Y + 36, x + 9, y - 2, 24);
        if (q > 0.01) { path(part(P, q)); ink(WHITE, 0.8, 1.3); } if (q > 0.95) flowing(P, now, WHITE, 0.95, 1.5, 3, 0.5, n * 0.17);
        bowl(x + 9, y + 3, 0.95, full, WHITE);
        mix(x - 3, y, lerp(2.1, 3.3, full), DULL, LAMP, full, 1, now);
      }
    },
    // 14：左边那点光被一圈黑蒙着，面前的树和花只有影子；黑散开，树和花亮了。右边那点光外面隔着一圈虚线，鸟的叫声传不进来；虚线没了，声音一圈圈到了它身上
    senses({ s, now }) {
      const gy = 204, see = ramp(s, 1, 3.4), hear = ramp(s, 2.6, 5), A = [104, gy + 20], B = [286, gy + 20], bird = [334, gy - 62];
      land(gy, 0.45);
      fade(0.1 + 0.9 * see, () => { wish(34, gy + 2, 116, 1, now); for (let m = 0; m < 7; m++) bloom(132 + m * 9 + (m % 2) * 3, gy + 12 + (m % 3) * 9, 2.5, HUES[m % 3], 1, now * 0.4 + m); });
      sight(A[0], A[1] - 4, 44, gy - 70, GOLD, ramp(s, 2.4, 3.8), 0.5, 4);
      ell(A[0], A[1], 15, 15); fill(`rgba(3,5,12,${0.9 * (1 - see)})`); hollow(A[0], A[1], 13 + 18 * see, PALE, 0.9 * (1 - see));
      pt(A[0], A[1], 3.7, LAMP, 0.4 + 0.6 * see, now); glow(A[0], A[1], 12, 12, GOLD, 0.3 * see);
      tree(-170, gy + 2, 118, 0.9, now); tree(570, gy + 2, 122, 0.9, now); tree(372, gy + 2, 112, 1, now); seg(372, gy - 60, 322, gy - 62, PALE, 0.8, 1.5); perch(bird[0], bird[1] + 1, 0.9, -1, GOLD);
      for (let m = 0; m < 2; m++) ribbon(bird[0] - 12, bird[1] - 8 + m * 7, B[0] + 6 + m * 5, B[1] - 8 - (1 - m) * 9, lerp(0.62, 1, hear), now, m, GOLD, 0.8);
      hollow(B[0], B[1], 16, PALE, 0.95 * (1 - hear)); hollow(B[0], B[1], 19, PALE, 0.5 * (1 - hear));
      pt(B[0], B[1], 3.7, LAMP, 0.4 + 0.6 * hear, now); glow(B[0], B[1], 13, 13, GOLD, 0.4 * hear);
    },
    // 15：木栅里关着两个，外面一个被绳子捆着，席子边躺着一个病的。栅门开了，绳子掉在地上，病的站起来；四点光走到一起，金线连上
    freed({ s, now }) {
      const gy = 204, open = ramp(s, 0.8, 2.6), out = ramp(s, 2, 4), loose = ramp(s, 1.4, 3.2), well = ramp(s, 2.4, 4.4), join = ramp(s, 4.2, 6.2);
      land(gy, 0.4); hut(-150, gy + 2, 0.7, ORA, now); palm(-60, gy + 1, 34); hut(560, gy + 2, 0.7, ORA, now + 1); palm(480, gy + 1, 36);
      g.beginPath(); g.rect(36, gy - 58, 92, 62); fill('#131c36'); for (let m = 0; m < 5; m++) seg(40, gy - 48 + m * 11, 126, gy - 48 + m * 11, PALE, 0.12, 0.6); seg(34, gy - 58, 130, gy - 58, PALE, 0.9, 2.2); seg(34, gy + 4, 130, gy + 4, PALE, 0.9, 2);
      const T = [[158, gy + 20], [194, gy + 32], [232, gy + 18], [268, gy + 30]], P = [];
      const place = (S, M, k, n) => { const x = lerp(lerp(S[0], M[0], k), T[n][0], join), y = lerp(lerp(S[1], M[1], k), T[n][1], join); P[n] = [x, y]; return [x, y]; };
      const a = place([64, gy - 16], [150, gy + 18], out, 0), b = place([92, gy - 26], [178, gy + 34], out, 1), c = place([232, gy + 14], [232, gy + 16], loose, 2), d = place([318, gy + 22], [300, gy + 8], well, 3);
      mat(338, gy + 30, 40);
      seg(252, gy + 24, 252, gy - 26, PALE, 0.9, 2.6); seg(248, gy - 26, 256, gy - 26, PALE, 0.9, 1.6);
      for (let m = 0; m < 3; m++) { path(curve(252, gy - 14 + m * 9, lerp(240, 246, loose), lerp(gy + 22, gy + 30, loose), lerp(232 + (m - 1) * 4, 238 + m * 7, loose), lerp(gy + 12 + m * 3, gy + 31, loose), 12)); ink(ROPE, 0.95, 1.4); }
      for (let n = 0; n < 3; n++) if (join > 0.02) thread(P[n][0], P[n][1], P[n + 1][0], P[n + 1][1], join, GOLD, 0.7, 1, 12);
      soul(a[0], a[1], out, now); soul(b[0], b[1], out, now); soul(c[0], c[1], loose, now); mix(d[0], d[1], lerp(2.6, 3.2, well), DULL, LAMP, well, 1, now);
      for (let i = 0; i < 8; i++) { const door = i >= 4, x = 42 + i * 11.4 + (door ? open * 46 : 0); seg(x, gy - 58, x, gy + 4, PALE, door ? lerp(0.9, 0.5, open) : 0.9, 1.6); }
      seg(84 + open * 46, gy - 30, 126 + open * 46, gy - 30, PALE, lerp(0.9, 0.5, open), 1.4);
    },
    // 16：一条船从海上过来，靠了岸，收了帆；船上的人（蓝白）下船，和岸上等着的亲人（橙）走到一起
    travel({ s, now }) {
      const sail = ramp(s, 0.2, 4.8), off = ramp(s, 4.4, 6.4), base = 178;
      sky(1); moon(64, 54, 0.9, base);
      water(0, 4, 0.06, base);
      path([[236, 500], [246, 204], [262, 192], [300, 184], [R, 180], [R, 500]]); g.closePath(); fill(LAND); path([[246, 204], [262, 192], [300, 184], [R, 180]]); ink(PALE, 0.8, 1.1);
      for (let n = 1; n < 5; n++) seg(262 + n * 4, 192 + n * n * 2.4, R, 180 + n * n * 2.6, PALE, 0.18, 0.6);
      hut(352, 184, 0.62, ORA, now); palm(308, 185, 44); palm(392, 182, 36); hut(520, 182, 0.6, ORA, now + 1); palm(600, 181, 40);
      for (const x of [232, 244, 256]) seg(x, 190, x, 214, PALE, 0.8, 1.6); seg(226, 192, 264, 190, PALE, 0.9, 2);
      const sx = lerp(-80, 168, sail), sy = sea(sx, 1, 0.06, base);
      for (let m = 0; m < 5; m++) seg(sx - 60 - m * 16, sy + 4 + (m % 2) * 3, sx - 50 - m * 16, sy + 4 + (m % 2) * 3, LAMP, 0.4 * (1 - sail * 0.7), 0.8);
      at(sx, sy + 2, Math.sin(now * 1.2) * 0.02, () => { g.scale(0.8, 0.8); ship({ sail: lerp(1, 0.12, ramp(s, 3.4, 5)), oars: 0 }); });
      [[-12, 284, 202], [3, 306, 210], [18, 330, 200]].forEach(([dx, tx, ty], n) => {
        const k = ramp(off, n * 0.15, 0.7 + n * 0.15), x = lerp(sx + dx, tx, k), y = lerp(sy - 13, ty, k) - Math.sin(Math.PI * k) * 8, hop = Math.abs(Math.sin(now * 3 + n)) * 3 * ramp(off, 0.85, 1);
        pt(tx + 11, ty - 2 - hop, 3.2, ORA, 1, now + n); pt(x, y - hop, 3.2, LAMP, 1, now);
        if (k > 0.97) thread(x, y - 3, tx + 11, ty - 5, 1, GOLD, 0.6, 0.9, 7);
      });
    },
    // 17：夜里的林子：席子边睡着一个，倒了的酒罐边一个，还有一个孩子和一个老人。红的东西从两边摸过来；天神（白光）降到他们上方，罩住他们，红的退走了
    guard({ s, now }) {
      const gy = 204, near = ramp(s, 0.4, 2.4), come = ramp(s, 1.6, 3.8), away = ramp(s, 3.4, 6);
      sky(0.8); ground(gy);
      [-330, -210, -96, 14, 168, 250, 386, 500, 610, 730].forEach((x, n) => tree(x, gy + 2, 128 + (n % 3) * 16, 0.85, now));
      [[-70, 44, 12], [470, 352, 20], [-110, 20, 34], [500, 380, 40]].forEach(([x0, x1, dy], n) => { const x = lerp(lerp(x0, x1, near), x0 - (x1 > 200 ? -80 : 80), away); glow(x, gy + dy - 4, 12, 12, RED, 0.4 * (1 - 0.6 * away)); pt(x, gy + dy - 4, 3.4, RED, 1 - 0.6 * away, now + n); });
      const G = [[104, 22], [204, 26], [300, 20], [-140, 22], [560, 22]];
      G.forEach(([x, dy], n) => { const y = gy + dy; if (come > 0.02) { glow(x, y - 6, 50 * come, 44 * come, WHITE, 0.26 * come); for (const e of [-1, 0, 1]) seg(x + e * 4, y - 46, x + e * 22, y + 6, WHITE, 0.3 * come, 0.8); } high(x, lerp(-30, y - 56, ramp(s, 1.2 + (n % 3) * 0.3, 3.4 + (n % 3) * 0.3)), 3.6, 1, now, n); });
      mat(116, gy + 30, 38); pt(84, gy + 20, 3, LAMP, 0.55 + 0.15 * Math.sin(now * 0.8), 0);
      at(214, gy + 32, 1.45, () => jar(0, 0, 18)); seg(226, gy + 31, 240, gy + 33, SAFF, 0.6, 1.2); pt(190 + Math.sin(now * 1.3) * 3, gy + 20, 3.1, LAMP, 0.85, now);
      pt(290, gy + 24, 2.1, LAMP, 1, now); pt(308, gy + 17, 3.1, PALE, 0.7, now); seg(314, gy + 12, 316, gy + 30, PALE, 0.7, 1.1);
      pt(-140, gy + 22, 2.4, LAMP, 0.8, now); pt(560, gy + 22, 2.8, LAMP, 0.8, now);
    },
    // 18：天上开了一道口子，宝石不停地落进一只敞着盖的大箱子，怎么分都还是满的；两边的人一人接到一颗，没有人抢
    treasury({ s, now }) {
      const gy = 206, open = ramp(s, 0.4, 2), full = ramp(s, 1.2, 3.4), X = 200;
      land(gy, 0.4);
      glow(X, 30, 130 * open, 38 * open, GOLD, 0.5 * open); if (open > 0.03) { ell(X, 30, 72 * open, 10 * open); ink(GOLD, 0.7 * open, 1); ell(X, 31, 52 * open, 6 * open); ink(GOLD, 0.35 * open, 0.7); }
      for (let m = 0; m < 20; m++) { const v = V(m + 30), t = mod(now * 0.3 + v[0], 1); jewel(X + (v[1] - 0.5) * lerp(110, 34, t), 36 + t * (gy - 74), 2.7, HUES[m % 4], open * Math.sin(Math.PI * t) ** 0.4); }
      path([[X - 40, gy - 6], [X - 32, gy - 30], [X + 48, gy - 30], [X + 40, gy - 6]]); g.closePath(); fill('#1c2a4e'); ink(GOLD, 0.9, 1);
      glow(X, gy - 6, 60, 34, GOLD, 0.34 * full);
      for (let m = 0; m < 18; m++) { const v = V(m + 60), e = v[0] - 0.5; jewel(X + e * 66, gy - 3 - (v[1] * 16 + (1 - Math.abs(e) * 2) * 9) * full, 3.5, HUES[m % 4], full); }
      g.beginPath(); g.rect(X - 40, gy - 4, 80, 32); fill(WALL); ink(GOLD, 0.95, 1.2); for (const e of [-24, 0, 24]) seg(X + e, gy - 4, X + e, gy + 28, GOLD, 0.6, 0.9); seg(X - 40, gy + 10, X + 40, gy + 10, PALE, 0.3, 0.6);
      for (let n = 0; n < 16; n++) {
        const side = n % 2 ? 1 : -1, i = n >> 1, x = X + side * (72 + i * 40 + V(n + 90)[0] * 10), y = gy + 14 + (i % 2) * 16, k = ramp(s, 3 + i * 0.3, 4.6 + i * 0.3), P = curve(X + side * 20, gy - 12, lerp(X, x, 0.5), gy - 50 - i * 5, x, y - 9, 20), [jx, jy] = P[Math.min(20, Math.floor(k * 20))];
        mix(x, y, 3.1, DULL, LAMP, 0.35 + 0.65 * k, 1, now); if (k > 0.02) jewel(jx, jy, 3, HUES[n % 4], 1);
      }
    },
    // 19：一条灯路通到天边。本来灯火又小又抖，有几盏只剩一缕烟；从近到远，一盏盏都添满了油，火又高又稳，不再灭
    lamps({ s, now }) {
      const gy = 190, N = 9;
      land(gy, 0.4);
      for (const d of [-1, 1]) seg(200 + d * 120, gy + 80, 200 + d * 3, gy + 1, PALE, 0.3, 0.8);
      for (let i = N - 1; i >= 0; i--) for (const d of [-1, 1]) {
        const t = i / (N - 1), u = 1 - cl(1 - t) ** 1.7, x = 200 + d * lerp(158, 9, u), y = lerp(gy + 62, gy + 4, u), sc = lerp(1.9, 0.3, u), v = V(i * 2 + (d > 0 ? 1 : 0) + 50), k = ramp(s, 1 + t * 2.6, 2.4 + t * 2.6);
        const weak = v[0] < 0.36 ? 0 : (0.22 + v[1] * 0.22) * (0.65 + 0.35 * Math.sin(now * 11 + i * 3 + d));
        diya(x, y + 4 * sc, sc * 0.9, lerp(weak, 1, k), now, i + d);
      }
      [[150, 58], [262, 66], [204, 34]].forEach(([x, dy], n) => { pt(x, gy + dy, 3.1, LAMP, 0.6 + 0.4 * ramp(s, 1.4, 3.4), now + n); });
    },
    // 20：坑坑洼洼的砂石地慢慢平了，平得像手掌，变成青色的琉璃地；地上长出如意树的园子，树下莲座上是一团团光，讲法的声音飘出来
    pure({ s, now, half }) {
      const gy = 198, k = ramp(s, 0.8, 3.6), gr = ramp(s, 2.6, 5.4), pts = [];
      sky(1);
      for (let x = Math.max(L, 180 - half); x <= Math.min(R, 228 + half); x += 8) pts.push([x, gy - (1 - k) * (9 * Math.sin(x * 0.05) + 6 * Math.sin(x * 0.13 + 1) + 6 * Math.abs(Math.sin(x * 0.31)))]);
      path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(`rgba(36,118,138,${0.5 * k})`);
      path(pts); ink(PALE, 0.8 * (1 - k), 1.1); path(pts); ink(AQUA, 0.9 * k, 1.2);
      for (let n = 0; n < 60; n++) { const v = V(n + 20), x = -390 + v[0] * 1190; ell(x, gy + 8 + v[1] * 48, 2 + v[2] * 3.4, 1.4 + v[2] * 1.6); ink(PALE, 0.65 * (1 - k), 0.7); }
      for (let n = 1; n < 7; n++) seg(L, gy + n * n * 2.2, R, gy + n * n * 2.2, AQUA, 0.32 * k, 0.6);
      [-300, -150, 16, 196, 374, 540, 700].forEach((x, n) => {
        if (gr < 0.03) return;
        seg(x - 26, gy + 6, x + 26, gy + 6, AQUA, 0.3 * gr, 4); wish(x, gy + 2, Math.max(6, (118 + (n % 2) * 12) * gr), gr, now);
        fade(gr, () => seat(x + 88, gy + 34, 0.82, now));
      });
      for (let n = 0; n < 14; n++) { const v = V(n + 100), x = -300 + v[0] * 1000, y = gy + 10 + v[1] * 40, q = 2.4 * k * (0.6 + 0.4 * Math.sin(now * 2 + n)); seg(x - q, y, x + q, y, WHITE, 0.7 * k, 0.7); seg(x, y - q, x, y + q, WHITE, 0.7 * k, 0.7); }
    },
    // 21：四个听的人站在地上。讲法的声音（金色的波浪线）先后从鸟那里、从树那里、从一道道光里、从天上传到他们身上
    dharma({ s, now }) {
      const gy = 206, Q = [0, 1, 2, 3].map((n) => ramp(s, 0.6 + n * 1.1, 2.2 + n * 1.1)), P = [[150, 26], [196, 36], [246, 22], [300, 34]];
      land(gy, 0.4); tree(58, gy + 2, 140, 1, now); tree(-180, gy + 2, 120, 0.9, now); tree(600, gy + 2, 126, 0.9, now);
      seg(58, gy - 78, 122, gy - 92, PALE, 0.8, 1.6); perch(112, gy - 89, 0.95, 1, GOLD);
      for (let m = 0; m < 6; m++) { path([[452 - m * 6, -30], [468 - m * 6, -30], [300 + m * 26 - 150, gy + 30], [280 + m * 26 - 150, gy + 30]]); g.closePath(); fill(`rgba(${GOLD},${0.05 + 0.05 * Q[2] * (0.7 + 0.3 * Math.sin(now + m))})`); }
      glow(200, -6, 200, 30, GOLD, 0.4 * Q[3]);
      ribbon(122, gy - 100, P[0][0], gy + P[0][1] - 8, Q[0], now, 0); ribbon(80, gy - 46, P[1][0] - 4, gy + P[1][1] - 8, Q[1], now, 1); ribbon(340, 40, P[2][0] + 3, gy + P[2][1] - 8, Q[2], now, 2); ribbon(P[3][0], -6, P[3][0], gy + P[3][1] - 8, Q[3], now, 3);
      P.forEach(([x, dy], n) => { glow(x, gy + dy, 13, 13, GOLD, 0.45 * ramp(Q[n], 0.8, 1)); pt(x, gy + dy, 3.3, LAMP, 1, now + n); });
      for (const x of [-90, -20, 440, 520]) pt(x, gy + 28, 3, LAMP, 1, now + x);
    },
    // 22：云来了，雨落在一垄垄田里，庄稼长高、结穗；屋边的粮罐满了，远处国王的殿里亮着光
    rain({ s, now, half }) {
      const gy = 184, wet = ramp(s, 0.3, 1.8), grow = ramp(s, 1.6, 5);
      sky(0.8); hills(gy - 2, L, R, 0.4); ground(gy);
      pavilion(338, gy + 1, 0.8); pt(338, gy - 18, 3.2, VIO, 1, now); ell(338, gy - 26, 4.4, 1.4); ink(GOLD, 1, 1.1);
      hut(54, gy + 3, 0.72, ORA, now); hut(-150, gy + 3, 0.7, ORA, now + 1); hut(600, gy + 3, 0.7, ORA, now + 2); palm(108, gy + 1, 38); palm(-80, gy + 1, 34); palm(520, gy + 1, 36);
      for (const [x, n] of [[136, 0], [152, 1], [168, 2]]) { jar(x, gy + 8, 20); ell(x, gy - 12, 3.2, 1.6 * ramp(grow, 0.5 + n * 0.12, 0.8 + n * 0.1)); fill(`rgba(${FOOD},0.95)`); }
      clouds(0.95 * wet);
      shower(-400, 800, 20, gy + 10, wet * (1 - 0.45 * ramp(s, 5, 7)), now, PALE, 120, 300);
      for (let r = 0; r < 6; r++) {
        const y = gy + 12 + r * 6 + r * r * 2.2, sc = 0.5 + r * 0.17, step = 15 * sc;
        seg(L, y, R, y, PALE, 0.25, 0.6);
        for (let x = 200 - Math.ceil((half + 20) / step) * step + (r % 2) * step * 0.5, n = 0; x < 220 + half; x += step, n++) {
          const v = V(n * 7 + r * 31), h = (9 + v[0] * 5) * sc * (0.15 + 1.75 * grow), sw = Math.sin(now * 1.1 + n + r) * 1.4 * sc;
          seg(x, y, x + sw, y - h, LEAF, 0.85, 0.9); seg(x, y - h * 0.5, x + 3 * sc + sw, y - h * 0.7, LEAF, 0.6, 0.7);
          const e = ramp(grow, 0.55, 1); if (e > 0.02) { ell(x + sw, y - h - 2.4 * sc, 1.3 * sc, 3.2 * sc * e); fill(`rgba(${GOLD},${e})`); }
        }
      }
      for (const [x, dy] of [[84, 8], [20, 12], [-120, 10]]) pt(x, gy + dy - 2, 3, LAMP, 1, now + x);
    },
    // 23：一排僧房，方柱、横梁、平顶。一间间亮起来，每间里一个出家人对着经书；念诵的声音一道道升上去，合到一处。旁边一座塔，院子里三个人走在一起
    vihara({ s, now }) {
      const gy = 204;
      land(gy, 0.4); stupa(352, gy + 3, 0.86); tree(-70, gy + 2, 120, 0.9, now); tree(480, gy + 2, 116, 0.9, now); stupa(-250, gy + 3, 0.8); stupa(640, gy + 3, 0.8);
      g.beginPath(); g.rect(28, gy - 4, 268, 8); fill(WALL); ink(PALE, 0.8, 1);
      for (let i = 0; i < 5; i++) {
        const x0 = 36 + i * 50, lit = ramp(s, 0.4 + i * 0.55, 1.6 + i * 0.55), mx = x0 + 26;
        g.beginPath(); g.rect(x0, gy - 56, 52, 52); fill(WALL); ink(PALE, 0.8, 1);
        g.beginPath(); g.rect(x0 + 9, gy - 44, 34, 40); fill('#0b1124'); ink(GOLD, 0.6, 0.8);
        glow(mx, gy - 20, 20 * lit, 22 * lit, GOLD, 0.45 * lit);
        seg(mx + 4, gy - 8, mx + 15, gy - 8, FOOD, 0.9, 1.6); seg(mx + 5, gy - 10.4, mx + 14, gy - 10.4, FOOD, 0.9, 1.2); seg(mx + 6, gy - 8, mx + 5, gy - 4, PALE, 0.8, 0.8); seg(mx + 13, gy - 8, mx + 14, gy - 4, PALE, 0.8, 0.8);
        pt(mx - 6, gy - 14, 2.8, LAMP, 0.45 + 0.55 * lit, now + i);
        ribbon(mx, gy - 78, 166 + (i - 2) * 12, 44, ramp(s, 1.2 + i * 0.55, 3.4 + i * 0.55), now, i);
      }
      for (let i = 0; i <= 5; i++) { g.beginPath(); g.rect(33 + i * 50, gy - 58, 6, 54); fill('#1c2a4e'); ink(GOLD, 0.8, 0.9); }
      g.beginPath(); g.rect(26, gy - 66, 272, 9); fill(WALL); ink(GOLD, 0.9, 1); g.beginPath(); g.rect(44, gy - 76, 236, 10); fill('#1c2a4e'); ink(PALE, 0.8, 1); for (let q = 50; q < 278; q += 8) seg(q, gy - 74, q, gy - 68, PALE, 0.3, 0.5);
      glow(166, 40, 40, 26, GOLD, 0.4 * ramp(s, 3.6, 5.6));
      const w = 120 + ramp(s, 3, 6) * 50;
      [[0, 30], [18, 30], [36, 30]].forEach(([dx, dy], n) => { pt(w + dx, gy + dy, 3, LAMP, 1, now + n); if (n) seg(w + dx - 14, gy + dy, w + dx - 4, gy + dy, GOLD, 0.6, 0.9); });
    },
    // 24：一地的蓝白光。从中间往两边，每一点脚下开出一座莲花，它升到莲座上，变成一团白光：都成了佛
    buddhahood({ s, now }) {
      const gy = 190, all = ramp(s, 2, 6);
      sky(1); hills(gy - 2, L, R, 0.3); ground(gy);
      glow(200, 70, 300, 90, GOLD, 0.2 * all);
      for (let row = 0; row < 3; row++) for (let n = 0; n < 17; n++) {
        const v = V(n * 3 + row + 330), x = -330 + n * 66 + row * 22 + v[0] * 14, y = gy + 16 + row * 22, sc = 0.5 + row * 0.13, k = ramp(s, 0.8 + Math.abs(x - 200) * 0.006 + row * 0.25, 2.6 + Math.abs(x - 200) * 0.006 + row * 0.25);
        if (k > 0.03) fade(k, () => lotus(x, y + 6, sc * (0.3 + 0.7 * k), LAMP, '#22345c'));
        const ly = y - 15 * sc * k;
        glow(x, ly - 2, 15 * sc * k, 17 * sc * k, WHITE, 0.5 * k); ring(x, ly, 9 * sc + 1, WHITE, 0.35 * k, 0.7);
        mix(x, ly, 3 + 1.4 * sc * k, LAMP, WHITE, k, 1, now + n);
      }
    },
    // 25：一生接一生：一条路上六站，每一站旁边都放着叠好的袈裟和钵（出家），一根金线把走过的每一站串起来（记得前世）；文殊的光在高处照着，路的尽头是一座发光的台子（欢喜地）
    self({ s, now }) {
      const gy = 214, prog = ramp(s, 0.8, 5.8) * 5, i0 = Math.min(4, Math.floor(prog)), f = prog - i0, M = [112, 54];
      sky(1); hills(gy - 2, L, R, 0.35); ground(gy);
      path([[120, gy], [190, gy - 12], [262, gy - 36], [330, gy - 54], [420, gy - 58], [R, gy - 58], [R, gy]]); g.closePath(); fill('#16213f'); path([[120, gy], [190, gy - 12], [262, gy - 36], [330, gy - 54], [420, gy - 58], [R, gy - 58]]); ink(PALE, 0.7, 1);
      for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(338 + n * 5, gy - 60 - n * 6, 52 - n * 10, 6); fill(WALL); ink(GOLD, 0.8, 0.9); }
      glow(364, gy - 96, 46, 34, GOLD, 0.3 + 0.3 * ramp(s, 5, 7)); for (let m = 0; m < 9; m++) { const t = Math.PI * (1.08 + (0.84 * m) / 8); seg(364 + Math.cos(t) * 12, gy - 84 + Math.sin(t) * 12, 364 + Math.cos(t) * (22 + (m % 2) * 7), gy - 84 + Math.sin(t) * (22 + (m % 2) * 7), GOLD, 0.6, 1); }
      const pos = LIVES.map(([x, dy]) => [x, gy + dy]), mx = lerp(pos[i0][0], pos[i0 + 1][0], f), my = lerp(pos[i0][1], pos[i0 + 1][1], f);
      dash([2, 5], () => { path([[-400, gy + 44], [-120, gy + 38], ...pos, [352, gy - 58]]); ink(PALE, 0.5, 0.9); });
      path([[-400, gy + 43], [-120, gy + 37], ...pos.slice(0, i0 + 1).map(([x, y]) => [x, y - 1]), [mx, my - 1]]); ink(GOLD, 0.75, 1.1);
      youthLight(M[0], M[1], 7, now);
      pos.forEach(([x, y], i) => { const got = cl(prog - i + 1); robe(x - 15, y - 9, 1.1, got); if (got > 0.5) bowl(x + 14, y - 14, 0.8, 0); if (i < prog - 0.5) { pt(x, y - 9, 2.2, GOLD, 0.4, now); sight(M[0] + 4, M[1] + 8, x, y - 14, GOLD, 1, 0.22, -6); } });
      for (const x of [-120, -260]) { robe(x - 13, gy + 30, 0.8, 1); bowl(x + 12, gy + 26, 0.55, 0); pt(x, gy + 29, 2.2, GOLD, 0.4, now); }
      sight(M[0] + 4, M[1] + 8, mx, my - 16, GOLD, 1, 0.6, -6);
      me(mx, my - 10, now);
    },
    // 26：林边的小屋前，他抬头想见文殊。挡着的云让到两边，那团金光毫无遮挡地来到他面前；然后两团光一起把金线送向十个方向，地上的人亮起来
    ask({ s, now }) {
      const gy = 208, want = ramp(s, 0.4, 1.6), open = ramp(s, 1.2, 3.2), near = ramp(s, 2.6, 4.6), out = ramp(s, 4.2, 6.6), mx = lerp(252, 226, near), my = lerp(62, gy - 22, near), A = [150, gy + 14];
      sky(1); hills(gy - 2, L, R, 0.35); ground(gy);
      tree(22, gy + 2, 130, 1, now); hut(84, gy + 3, 0.78, ORA, now); tree(-140, gy + 2, 116, 0.9, now); tree(560, gy + 2, 120, 0.9, now); mat(128, gy + 30, 30);
      for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU + 0.3, c = Math.cos(t), q = Math.sin(t) * 0.62; seg(mx + c * 16, my + q * 16, mx + c * (16 + 420 * out), my + q * (16 + 420 * out), GOLD, 0.38 * out, 0.8); seg(A[0] + c * 9, A[1] + q * 9, A[0] + c * (9 + 46 * out), A[1] + q * (9 + 46 * out), GOLD, 0.7 * out, 0.9); }
      for (let n = 0; n < 12; n++) { const v = V(n + 200), x = -300 + n * 84 + v[0] * 30, y = gy + 20 + v[1] * 26; if (Math.abs(x - 170) < 70) continue; mix(x, y, 3, DULL, LAMP, ramp(out, 0.3, 0.9), 1, now + n); glow(x, y, 10, 10, GOLD, 0.3 * ramp(out, 0.5, 1)); }
      youthLight(mx, my, 7.5, now);
      [[196, 58, 34], [246, 66, 40], [294, 58, 36], [338, 68, 30], [150, 70, 28]].forEach(([x, y, r], n) => cloudG(x + (x < 250 ? -1 : 1) * open * (150 + n * 20), y, r, 1 - 0.85 * open, '#141c34', PALE));
      sight(A[0], A[1] - 5, mx - 4, my + 6, GOLD, want, 0.6 * (1 - 0.5 * near), 8);
      thread(mx - 6, my + 4, A[0] + 4, A[1] - 3, ramp(s, 4, 5.2), GOLD, 0.7, 1, 6);
      me(A[0], A[1], now);
    },
    // 27：很大的天，月亮慢慢走过去。一条路上一个个带着红的人，一直排到天边。他沿路一个个走过去，走过的都变成蓝白；前面还有，他还在走
    stay({ s, now }) {
      const gy = 194, w = ramp(s, 0.6, 6.6) * 0.66, N = 17, tm = ramp(s, 0, 8);
      sky(1); moon(lerp(54, 330, tm), 54 - Math.sin(Math.PI * tm) * 20, 0.85); hills(gy - 2, L, R, 0.4); ground(gy);
      const at2 = (t0) => { const q = cl(1 - t0), u = 1 - q ** 1.8; return [28 + 346 * u, gy + 3 + 46 * q ** 1.6, 0.34 + 0.66 * q ** 1.2]; };
      const road = []; for (let t = 0; t <= 1.001; t += 0.04) road.push(at2(t));
      for (const d of [-1, 1]) { path([[-420, gy + 76 + d * 22], [-40, gy + 54 + d * 13], ...road.map(([x, y, sc]) => [x, y + d * 11 * sc])]); ink(PALE, 0.35, 0.8); }
      path([[-420, gy + 76], [-40, gy + 54], ...road.filter((_, n) => n * 0.04 <= w).map(([x, y]) => [x, y]), at2(w).slice(0, 2)]); ink(GOLD, 0.7, 1.1);
      for (const x of [-330, -220, -110]) pt(x, gy + 58 + (x + 330) * -0.03, 3.4, LAMP, 1, now + x);
      for (let n = N - 1; n >= 0; n--) { const t = (n + 0.6) / N, [x, y, sc] = at2(t), k = ramp(w, t - 0.012, t + 0.03), side = n % 2 ? 1 : -1; mix(x + side * 15 * sc, y - 4 * sc, 3.3 * sc + 0.5, RED, LAMP, k, 1, now + n); glow(x + side * 15 * sc, y - 4 * sc, 11 * sc * k, 11 * sc * k, GOLD, 0.3 * k); }
      for (let n = 0; n < 18; n++) mote(400 + n * 24, gy + 2.5 - (n % 2), 1, RED, 0.7);
      const [x, y, sc] = at2(w); me(x, y - 7 * sc, now, 1, 2 + 3.2 * sc);
    },
    // 28：四周的人身上的红，沿着线全流到中间他那里；他们亮了，高处菩萨们的白光把金线接到每个人身上。他还是金的，外面裹了一圈红
    take({ s, now }) {
      const gy = 204, X = 200, Y = gy - 4, pull = ramp(s, 0.8, 4.6), joy = ramp(s, 3, 6);
      sky(1); hills(gy - 2, L, R, 0.35); ground(gy);
      const B = [-250, -100, 52, 126, 200, 274, 348, 500, 650].map((x, m) => [x, 44 + (m % 2) * 12]);
      B.forEach(([x, y], m) => { glow(x, y, 16, 16, WHITE, 0.4); pt(x, y, 3.4, WHITE, 1, now + m); });
      for (let n = 0; n < 22; n++) {
        const v = V(n + 150), side = n % 2 ? 1 : -1, i = n >> 1, x = X + side * (62 + i * 36 + v[0] * 12), y = gy + 12 + v[1] * 34, P = curve(x, y, lerp(x, X, 0.5), y - 44 - i * 3, X, Y, 20), b = B.reduce((q, c) => (Math.abs(c[0] - x) < Math.abs(q[0] - x) ? c : q));
        if (pull > 0.01) { path(part(P, pull)); ink(RED, 0.4 * (1 - joy * 0.55), 0.8); flowing(P, now, RED, (1 - joy * 0.6) * Math.min(1, pull * 3), 1.7, 3, 0.35, n * 0.13); }
        thread(b[0], b[1] + 5, x, y - 5, joy, GOLD, 0.4, 0.7, -10);
        glow(x, y, 12, 12, GOLD, 0.4 * joy); mix(x, y, 3.2, RED, LAMP, pull, 1, now + n);
      }
      glow(X, Y, 26 + 20 * pull, 26 + 20 * pull, RED, 0.45 * pull);
      ring(X, Y, 17, RED, 0.8 * pull, 3.2); ring(X, Y, 22, RED, 0.35 * pull, 1.4);
      me(X, Y, now, 1, 5.6);
    },
    // 29：写完的书放在架子上。他向高处文殊的金光拜下去；金线从那团光落下来，他的心（金线的圆）转亮；旁边的善知识（橙）也牵来一根线，那个圆一圈圈长大
    bow({ s, now }) {
      const gy = 208, b = ramp(s, 0.8, 2.6), th = ramp(s, 2, 3.8), fr = ramp(s, 3.2, 4.8), gw = ramp(s, 3.6, 6.6), M = [196, 52], O = [226, gy - 52], r = 10 + 16 * gw;
      land(gy, 0.4); tree(-90, gy + 2, 120, 0.9, now); tree(520, gy + 2, 120, 0.9, now); palm(388, gy + 1, 38);
      youthLight(M[0], M[1], 7.5, now);
      thread(M[0] + 4, M[1] + 12, O[0], O[1] - r, th, GOLD, 0.85, 1.2, 0); if (th > 0.95) flowing(curve(M[0] + 4, M[1] + 12, (M[0] + 4 + O[0]) / 2, (M[1] + 12 + O[1] - r) / 2, O[0], O[1] - r, 20), now, '255,240,196', 1, 1.5, 3, 0.4);
      thread(88, gy + 6, O[0] - r, O[1] + 4, fr, ORA, 0.8, 1.1, 26); thread(160, gy + 12, O[0] - r * 0.6, O[1] + r * 0.8, th, GOLD, 0.5, 0.8, -6);
      orb(O[0], O[1], r, now, 0.35 + 0.65 * th); glow(O[0], O[1] + r * 0.1, r * 0.9, r * 0.9, GOLD, 0.5 * th); fade(th, () => lotus(O[0], O[1] + r * 0.5, (0.45 + 0.55 * gw) * r * 0.03 + 0.05, GOLD, '#3a3040'));
      book(312, gy + 30, 1.45);
      ell(84, gy + 21, 14, 3.2); fill('#1a2747'); ink(ORA, 0.6, 0.8); pt(84, gy + 12, 4.2, ORA, 1, now);
      me(160, gy + 14 + 7 * b, now); for (let m = 0; m < 2; m++) { g.beginPath(); g.arc(160, gy + 4 + 7 * b, 9 + m * 4, Math.PI * 1.2, Math.PI * 1.8); ink(GOLD, 0.45 * b * (1 - m * 0.4), 0.8); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
