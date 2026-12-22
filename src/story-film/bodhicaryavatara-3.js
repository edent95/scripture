// 《入菩萨行论》第 3 品（受持菩提心）的画面。没有情节：前一半画他一样样许的愿（药、食物的雨、宝藏、船和桥、灯和床、如意牛……），
// 「愿我做……」的画法从头到尾一样：金光变成那件东西，蓝白的众生拿它来用。后一半画他发愿（台阶）和他数菩提心是什么（宝石、大树、桥、月、日、酥油、盛宴）。
// 光的说法和前两品一样，写在 bodhicaryavatara-kit.js 开头：寂天 = 小金光，菩提心 = 金色的宝石，如来 = 高处没有样子的白光，菩萨 = 小金光，
// 众生 = 蓝白，痛苦、饥渴、怒气 = 红，讨厌他的人 = 淡紫，天神 = 白，阿修罗 = 橘黄。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LAND, LEAF, ORA, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '满心欢喜地为这些善事高兴', set: 'joy', dur: 7, p: {} },
  { at: '发的心像大海一样', set: 'ocean', dur: 7, p: {} },
  { at: '点亮法的明灯', set: 'lamp', dur: 7, p: {} },
  { at: '请留住无数劫', set: 'stay', dur: 7, p: {} },
  { at: '愿我做病人的药', set: 'sick', dur: 7, p: {} },
  { at: '食物和饮料的雨', set: 'famine', dur: 7, p: {} },
  { at: '摆在他们面前', set: 'treasure', dur: 7, p: {} },
  { at: '毫不顾惜地舍出去', set: 'give', dur: 7, p: { give: 1 } },
  { at: '那不如把这一切送给众生', set: 'give', dur: 7, p: { give: 1, empty: 1 } },
  { at: '撒土', set: 'foes', dur: 7, p: { dust: 1 } },
  { at: '愿这个念头本身', set: 'foes', dur: 7, p: { dust: 1, turn: 1 } },
  { at: '全都有份得到觉悟', set: 'foes', dur: 7, p: { dust: 1, turn: 1, share: 1 } },
  { at: '是船，是堤，是桥', set: 'river', dur: 7.5, p: {} },
  { at: '需要灯的', set: 'house', dur: 7, p: {} },
  { at: '如意宝珠', set: 'wish', dur: 7.5, p: {} },
  { at: '这几大元素', set: 'elem', dur: 7, p: { show: 1 } },
  { at: '赖以为生的东西', set: 'elem', dur: 7, p: { show: 1, gold: 1 } },
  { at: '从前的善逝', set: 'vow', dur: 7, p: { old: 1 } },
  { at: '我也照样为了世间的利益', set: 'vow', dur: 7.5, p: { old: 1, me: 1 } },
  { at: '佛的孩子了', set: 'family', dur: 7, p: {} },
  { at: '从垃圾堆里捡到了宝石', set: 'heap', dur: 7.5, p: {} },
  { at: '它是一棵大树', set: 'road', dur: 7, p: { tree: 1 } },
  { at: '一轮心月', set: 'road', dur: 7, p: { tree: 1, moon: 1 } },
  { at: '大太阳', set: 'road', dur: 7, p: { tree: 1, moon: 1, sun: 1 } },
  { at: '浮上来的酥油', set: 'churn', dur: 7, p: {} },
  { at: '安乐的盛宴', set: 'feast', dur: 7.5, p: { come: 1 } },
  { at: '请全世界来做客', set: 'feast', dur: 7.5, p: { come: 1, all: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { give: { give: 0, empty: 0 }, foes: { dust: 0, turn: 0, share: 0 }, elem: { show: 0, gold: 0 }, vow: { old: 0, me: 0 }, road: { tree: 0, moon: 0, sun: 0 }, feast: { come: 0, all: 0 } });

const RND = (() => { const r = seeded(331); return Array.from({ length: 700 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的一大片点：[x, 远近 0–1, 先后] */
const FIELD = (() => { const r = seeded(613), out = []; for (let t = 0; t < 9000 && out.length < 150; t++) { const u = r(), x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - u) * 200) > 26)) out.push([x, u, r()]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 他舍出去的东西：一生又一生的身体（一圈圈）、享用的东西、三世的善（金点）；每一样去到一个众生跟前 */
const TAKERS = [[40, 232], [84, 246], [128, 236], [282, 238], [322, 248], [362, 232], [8, 250], [396, 246], [-40, 238], [444, 238], [-96, 246], [500, 248], [-160, 236], [560, 236], [-230, 246], [628, 246], [-300, 236], [700, 238], [160, 250], [244, 252], [-360, 246]];
const GIFTS = (() => { const out = [];
  for (let n = 0; n < 6; n++) out.push({ kind: 'body', x: 166 - n * 20, y: 196 - (n % 2) * 4 });
  for (let n = 0; n < 6; n++) out.push({ kind: ['jar', 'bale', 'bowl'][n % 3], x: 236 + n * 20, y: 202 - (n % 2) * 3 });
  for (let n = 0; n < 9; n++) out.push({ kind: 'good', x: 170 + (n % 3) * 30 + (RND[n + 40][0] - 0.5) * 14, y: 150 - (n % 3 === 1 ? 12 : 0) + (Math.floor(n / 3) - 1) * 8 });
  out.forEach((o, n) => { o.to = (n * 5) % TAKERS.length; o.o = RND[n + 60][0]; });
  return out; })();
const FOES = [[96, 196, VIO, 'hit'], [132, 238, LAMP, 'dust'], [312, 200, VIO, 'hit'], [272, 240, LAMP, 'dust'], [52, 234, LAMP, 'play'], [354, 236, LAMP, 'play'], [-70, 214, LAMP, 'play'], [470, 216, LAMP, 'dust'], [-190, 236, VIO, 'hit'], [590, 236, LAMP, 'play'], [-320, 216, LAMP, 'dust'], [710, 218, VIO, 'hit']];
const CANOPY = [[-38, -74, 17], [36, -76, 18], [-18, -98, 19], [20, -100, 18], [0, -78, 20], [-52, -58, 12], [52, -60, 12], [0, -112, 14]];
const DUSTC = '196,170,136';
const JUNK = (() => { const r = seeded(91); return Array.from({ length: 46 }, () => [r(), r(), r(), r()]); })();

const sets = (K) => {
  const { g, at, bale, dawn, ell, fill, hills, ink, jar, moon, palm, path, rage, ring, sea, seg, shout, sky, water } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel } = tools(K);
  const bz = (x0, y0, cx, cy, x1, y1, t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
  const crowd = (y0, y1, f, skip = () => false) => FIELD.forEach(([x, u, q], n) => { const y = lerp(y0, y1, u); if (!skip(x, y)) f(x, y, lerp(1.7, 3.2, u), n, q); });
  /** 寂天：一点小金光，脚下一小片地 */
  const me = (x, y, now, a = 1, r = 4.4) => { ell(x, y + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6 * a, 0.8); pt(x, y, r, GOLD, a, now); };
  /** 合掌：光上面一个收拢的尖 */
  const palms = (x, y, a = 1) => { seg(x - 3, y - 7, x, y - 15, GOLD, 0.95 * a, 1.2); seg(x + 3, y - 7, x, y - 15, GOLD, 0.95 * a, 1.2); };
  /** 高处一排如来的光；kids：下面一排小金光是他们的孩子（菩萨） */
  const host = (now, y = 46, a = 1, kids = 0) => { if (a <= 0.01) return; for (let n = -6; n <= 6; n++) high(200 + n * 62, y + n * n * 1.5, 4.2, a, now, n); if (kids > 0.01) for (let n = -6; n <= 5; n++) pt(231 + n * 62, y + 40 + (n + 0.5) ** 2 * 1.3, 2.7, GOLD, 0.92 * a * kids, now + n); };
  /** 床：脚在 (x, y)，床头在左 */
  const bed = (x, y, w, c, a = 1) => { seg(x - w / 2, y - 12, x + w / 2, y - 12, c, a, 1.8); seg(x - w / 2, y - 15, x + w / 2, y - 15, c, 0.5 * a, 0.7); for (const e of [-1, 1]) seg(x + e * (w / 2 - 4), y - 12, x + e * (w / 2 - 4), y, c, a, 1.6); seg(x - w / 2, y - 12, x - w / 2, y - 30, c, a, 1.8); seg(x + w / 2, y - 12, x + w / 2, y - 20, c, a, 1.6); ell(x - w / 2 + 13, y - 18, 9, 3); fill('#22345c'); ink(c, 0.8 * a, 0.8); };
  /** 大树：树脚在 (x, y)，k=1 时高约 126 */
  const bigTree = (x, y, k, c, a, now, gems = false) => { if (a <= 0.01 || k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = cl(a);
    g.beginPath(); g.moveTo(-7, 0); g.quadraticCurveTo(-3, -30, -5, -58); g.lineTo(5, -58); g.quadraticCurveTo(3, -30, 8, 0); g.closePath(); fill('#3b3014'); ink(c, 0.9, 1.1);
    for (const [bx, by] of [[-30, -78], [30, -80], [-14, -92], [16, -94], [0, -84]]) { g.beginPath(); g.moveTo(0, -56); g.quadraticCurveTo(bx * 0.3, by * 0.8, bx, by); ink(c, 0.7, 1); }
    CANOPY.forEach(([cx, cy, r], n) => { ell(cx, cy, r, r * 0.8); fill('#1c2a3e'); ink(c, 0.85, 1); g.beginPath(); g.ellipse(cx, cy + 1, r * 0.6, r * 0.45, 0, Math.PI * 1.1, Math.PI * 1.9); ink(c, 0.4, 0.6); for (let m = 0; m < 3; m++) { const mx = cx + Math.cos(n * 2.1 + m * 2) * r * 0.5, my = cy + Math.sin(n * 1.3 + m * 2.4) * r * 0.4; if (gems) jewel(mx, my, 2.6, m % 2 ? AQUA : GOLD, 1); else mote(mx, my + Math.sin(now * 0.9 + n + m) * 0.6, 1, c, 0.8); } }); }); };
  /** 宝瓶：底在 (x, y)，肚子上镶一颗宝石 */
  const vase = (x, y, k) => at(x, y, 0, () => { g.beginPath(); g.moveTo(-4.4 * k, -22 * k); g.lineTo(4.4 * k, -22 * k); g.lineTo(2 * k, -19.5 * k); g.lineTo(2 * k, -15 * k); g.bezierCurveTo(11 * k, -14 * k, 10 * k, -3 * k, 3 * k, -2 * k); g.lineTo(5 * k, 0); g.lineTo(-5 * k, 0); g.lineTo(-3 * k, -2 * k); g.bezierCurveTo(-10 * k, -3 * k, -11 * k, -14 * k, -2 * k, -15 * k); g.lineTo(-2 * k, -19.5 * k); g.closePath(); fill('#2c3160'); ink(GOLD, 0.95, 1.1); seg(-2 * k, -15 * k, 2 * k, -15 * k, GOLD, 0.8, 0.7); seg(-7.4 * k, -11 * k, 7.4 * k, -11 * k, GOLD, 0.5, 0.6); jewel(0, -6.4 * k, 2.8 * k, AQUA, 1); });
  /** 牛：头朝右，蹄子在 y=0，肩上有峰 */
  const cow = (x, y, k, a) => { if (a <= 0.01) return; at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = cl(a);
    for (const lx of [-15, -9, 10, 16]) seg(lx, -14, lx + (lx < 0 ? -1 : 1), 0, GOLD, 0.95, 2);
    g.beginPath(); g.moveTo(-21, -30); g.quadraticCurveTo(-4, -35, 8, -32); g.quadraticCurveTo(12, -43, 18, -33); g.quadraticCurveTo(24, -34, 28, -38); g.lineTo(36, -36); g.quadraticCurveTo(41, -30, 38, -26); g.lineTo(30, -25); g.quadraticCurveTo(24, -20, 21, -12); g.quadraticCurveTo(0, -8, -19, -12); g.quadraticCurveTo(-25, -20, -21, -30); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.2);
    g.beginPath(); g.moveTo(29, -38); g.quadraticCurveTo(26, -46, 31, -49); ink(GOLD, 1, 1.3); g.beginPath(); g.moveTo(33, -37); g.quadraticCurveTo(38, -44, 36, -50); ink(GOLD, 1, 1.3);
    g.beginPath(); g.moveTo(-21, -29); g.quadraticCurveTo(-29, -22, -27, -9); ink(GOLD, 0.9, 1); mote(-27, -7, 1.7, GOLD, 1);
    g.beginPath(); g.arc(-6, -11, 5, 0.1, Math.PI - 0.1); ink(GOLD, 0.9, 1); for (const q of [-8, -4]) seg(q, -6.4, q, -3.4, GOLD, 0.9, 0.9); mote(35, -32, 0.8, GOLD, 1); }); };
  /** 油灯：灯碗的口在 (x, y) */
  const oil = (x, y, k, lit, now, n = 0) => { flame(x, y - 1, 2.6 * k, 11 * k * lit, GOLD, lit, now, n); glow(x, y - 6 * k, 16 * k * lit, 16 * k * lit, GOLD, 0.6 * lit); g.beginPath(); g.ellipse(x, y, 6 * k, 3.6 * k, 0, 0, Math.PI); g.closePath(); fill('#3b3014'); ink(GOLD, 0.95, 1); seg(x - 7.5 * k, y, x + 7.5 * k, y, GOLD, 0.95, 1); seg(x, y + 3.6 * k, x, y + 6 * k, GOLD, 0.9, 1.2); seg(x - 3.4 * k, y + 6 * k, x + 3.4 * k, y + 6 * k, GOLD, 0.9, 1.2); };
  /** 路过的东西小件：罐、包、碗 */
  const thing = (kind, x, y, a) => { g.globalAlpha = cl(a); if (kind === 'jar') jar(x, y + 6, 12); else if (kind === 'bale') bale(x, y + 6, 11, 8); else bowl(x, y, 0.8, 1, FOOD); g.globalAlpha = 1; };

  return {
    // 1：地上一件件善事亮起来（众生头上的小金焰），每亮一件，中间那点金光就高兴一分
    joy({ s, now }) {
      const X = 200, Y = 200; let lit = 0;
      sky(1); hills(210, L, R, 0.55); ground(212);
      crowd(224, 262, (x, y, r, n, q) => {
        const good = n % 3 === 0, k = good ? ramp(s, 0.5 + q * 3.4, 1.5 + q * 3.4) : 0;
        pt(x, y, r, LAMP, 0.6 + 0.35 * k, now + n);
        if (!good) return; lit += k;
        flame(x, y - r - 2, 2.2, 8 * k, GOLD, k, now, n); glow(x, y - r - 5, 9 * k, 9 * k, GOLD, 0.5 * k);
        if (Math.abs(x - X) < 250) { const pts = curve(x, y - r - 10, (x + X) / 2, 128, X, Y - 8, 18); path(part(pts, k * 1.2)); ink(GOLD, 0.32, 0.7); flowing(pts, now, '255,240,196', k, 1.2, 2, 0.28, q); }
      }, (x, y) => Math.hypot(x - X, (y - 222) * 2.4) < 30);
      const j = cl(lit / 14);
      glow(X, Y, 18 + 30 * j, 18 + 30 * j, GOLD, 0.4 * j); shout(X, Y, 0.25 + 0.75 * j, 46 + 30 * j);
      me(X, Y, now, 1, 4.2 + 1.4 * j);
    },
    // 2：高处的导师们发的心流下来，成了一片海；浪一层层变成金色，岸上的众生都接到
    ocean({ s, now }) {
      const k = ramp(s, 0.5, 4), X = 200, top = 130;
      sky(1); host(now, 26, 1, 1);
      for (let n = -6; n <= 6; n++) { const x = 200 + n * 62, pts = curve(x, 34 + n * n * 1.5, x + 9 * Math.sin(n * 1.7), 92, x + 4 * Math.sin(n), top + 2, 14); path(part(pts, k * 1.5)); ink(GOLD, 0.5, 0.9); flowing(pts, now, '255,240,196', cl(k * 1.5), 1.3, 2, 0.3, n * 0.17); }
      water(0, 5, 0.05, top);
      for (let q = 0; q <= 5; q++) { const a = ramp(k * 1.6 - q * 0.13, 0, 0.5); if (a > 0.01) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, sea(x, q, 0.05, top)]); path(pts); ink(GOLD, 0.8 * a, 1.3); } }
      glow(X, top + 34, 260 * k, 40 * k, GOLD, 0.2 * k);
      const shore = []; for (let x = L; x <= R; x += 20) shore.push([x, 224 + Math.sin(x * 0.021) * 3]);
      path(shore); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(LAND); path(shore); ink(PALE, 0.75, 1.1);
      for (let n = 0; n < 52; n++) { const x = L + 12 + n * 23.7 + RND[n][0] * 9, y = 234 + RND[n][1] * 20, a = ramp(k * 1.5 - RND[n][2] * 0.5, 0.4, 1); if (Math.abs(x - X) < 16) continue; seg(x, 223, x, y - 5, GOLD, 0.35 * a, 0.6); pt(x, y, 2.7, LAMP, 0.6 + 0.35 * a, now + n); ring(x, y, 5.4, GOLD, 0.7 * a, 0.8); }
      shout(X, 230, 0.3 + 0.6 * k, 40); me(X, 230, now);
    },
    // 3：糊涂掉进坑里的众生；他在坑边合掌，四面八方的佛里有一位点起灯，光照进坑底
    lamp({ s, now }) {
      const k = ramp(s, 1, 2.8), f = ramp(s, 2.4, 5.2), gy = 142;
      sky(0.5);
      for (const [x, y] of [[200, 34], [84, 52], [316, 52], [-30, 86], [430, 86], [-170, 56], [570, 56], [-310, 96], [710, 96]]) high(x, y, 3.8, 1, now, x);
      hills(gy - 2, L, R, 0.35); ground(gy);
      path([[92, gy], [110, 248], [290, 248], [308, gy]]); g.closePath(); fill('#060913');
      path([[92, gy], [110, 248], [290, 248], [308, gy]]); ink(PALE, 0.6, 1);
      for (let n = 1; n < 6; n++) { const y = gy + n * 17, d = n * 3; seg(92 + d, y, 104 + d, y + 2, PALE, 0.3, 0.6); seg(308 - d, y, 296 - d, y + 2, PALE, 0.3, 0.6); }
      if (f > 0.01) { path([[195, 84], [205, 84], [274, 248], [126, 248]]); g.closePath(); const q = g.createLinearGradient(0, 84, 0, 248); q.addColorStop(0, `rgba(${GOLD},${0.08 * f})`); q.addColorStop(1, `rgba(${GOLD},${0.34 * f})`); g.fillStyle = q; g.fill(); seg(197, 84, 126, 248, GOLD, 0.35 * f, 0.6); seg(203, 84, 274, 248, GOLD, 0.35 * f, 0.6); }
      for (let n = 0; n < 13; n++) { const x = 122 + n * 12.6 + RND[n + 20][0] * 5, y = 214 + RND[n + 20][1] * 26, a = f * (Math.abs(x - 200) < 62 ? 1 : 0.5); glow(x, y, 9, 9, RED, 0.5 * (1 - a)); pt(x, y, 2.8, LAMP, 0.3 + 0.65 * a, now + n); seg(x, y - 5, x + (200 - x) * 0.06, y - 5 - 8 * a, GOLD, 0.7 * a, 0.8); }
      thread(64, gy - 24, 196, 40, ramp(s, 0.3, 1.6), GOLD, 0.45, 0.8, 30);
      oil(200, 78, 1.5, k, now);
      me(64, gy - 9, now); palms(64, gy - 9);
    },
    // 4：想走的光一开始往上升、暗下去，地上跟着黑；他合掌请求，光留下来，村子又亮了
    stay({ s, now }) {
      const lv = ramp(s, 1.7, 4.8), X = 200, Y = 210;
      sky(0.5 + 0.5 * lv);
      for (let n = -6; n <= 6; n++) { const x = 200 + n * 62, y = 48 + n * n * 1.5 - 30 * (1 - lv); for (const o of [-3, 0, 3]) seg(x + o, y + 9, x + o, y + 9 + 26 * (1 - lv), WHITE, 0.45 * (1 - lv), 0.7); high(x, y, 4.2, 0.28 + 0.72 * lv, now, n); }
      hills(204, L, R, 0.5); ground(206);
      hut(92, 238, 0.62, ORA, now); hut(312, 242, 0.7, ORA, now + 1); hut(-150, 240, 0.7, ORA, now + 2); hut(540, 238, 0.7, ORA, now + 3); hut(-330, 236, 0.6, ORA, now + 4); hut(720, 240, 0.65, ORA, now + 5);
      palm(134, 236, 34); palm(266, 240, 30); palm(-90, 238, 38); palm(470, 240, 36); palm(-260, 238, 32); palm(640, 238, 34);
      for (let n = 0; n < 26; n++) { const x = L + 30 + n * 47 + RND[n + 80][0] * 22, y = 226 + RND[n + 80][1] * 28; if (Math.abs(x - X) < 22) continue; pt(x, y, 2.8, LAMP, 0.85, now + n); }
      { const q = g.createLinearGradient(0, 150, 0, 214); q.addColorStop(0, 'rgba(4,6,14,0)'); q.addColorStop(1, `rgba(4,6,14,${0.8 * (1 - lv)})`); g.fillStyle = q; g.fillRect(L, 150, R - L, 700); }
      for (let n = -2; n <= 2; n++) thread(X + n * 3, Y - 16, 200 + n * 62, 58 + n * n * 1.5 - 30 * (1 - lv), ramp(s, 0.3, 1.8), GOLD, 0.5, 0.8, -6);
      me(X, Y, now); palms(X, Y);
    },
    // 5：病床上发红的光；床边一碗金色的药，一点金光守在床头（医生），一点在床尾端水（看护）；红退了
    sick({ s, now }) {
      const m = ramp(s, 0.5, 2.2), heal = ramp(s, 2.2, 5.2), px = 170, py = 196;
      sky(0.85); hills(224, L, R, 0.4); ground(226);
      palm(-110, 228, 42); hut(-250, 232, 0.85, ORA, now); hut(610, 232, 0.85, ORA, now + 2); palm(490, 228, 44); palm(-370, 230, 36); palm(740, 230, 38);
      path([[62, 122], [200, 76], [338, 122]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -6; n <= 6; n++) seg(200 + n * 4, 80, 200 + n * 20, 120, PALE, 0.25, 0.6);
      g.beginPath(); g.rect(80, 122, 240, 104); fill('#101930'); ink(PALE, 0.75, 1.1);
      bed(204, 224, 124, PALE);
      path(curve(px + 10, py + 1, 220, py - 7, 262, py + 6, 14)); ink(LAMP, 0.6, 1); path(curve(px + 10, py + 5, 220, py - 1, 262, py + 9, 14)); ink(LAMP, 0.3, 0.7);
      glow(px, py, 18, 18, RED, 0.55 * (1 - heal)); rage(px, py, 0.7 * (1 - heal));
      mix(px, py, 4, '196,150,150', LAMP, heal, 0.6 + 0.4 * heal, now);
      // 药：小几上的一碗
      seg(104, 206, 128, 206, PALE, 0.9, 1.4); seg(108, 206, 106, 226, PALE, 0.8, 1.1); seg(124, 206, 126, 226, PALE, 0.8, 1.1);
      bowl(116, 198, 1.25, m, GOLD); for (let n = 0; n < 3; n++) { const pts = []; for (let q = 0; q <= 8; q++) pts.push([112 + n * 4 + Math.sin(q * 0.8 + now * 1.4 + n) * 1.6, 194 - q * 2.4]); path(pts); ink(GOLD, 0.45 * m, 0.7); }
      { const pts = curve(118, 192, 140, 170, px - 2, py - 5, 14); path(part(pts, heal * 1.5)); ink(GOLD, 0.6, 0.9); flowing(pts, now, '255,240,196', cl(heal * 1.5) * (1 - 0.6 * ramp(s, 5, 6.5)), 1.3, 2, 0.4); }
      ring(px, py, 8 + 3 * Math.sin(now * 1.2), GOLD, 0.5 * heal, 0.8);
      // 医生在床头，看护在床尾
      pt(148, 176, 4.4, GOLD, m, now); thread(150, 180, px - 3, py - 4, m, GOLD, 0.5, 0.8, 2);
      jar(292, 226, 20); pt(278, 200, 3.4, GOLD, m, now + 2); bowl(268, 208, 0.7, m, AQUA);
    },
    // 6：裂开的地、枯树、空碗；高处那点金光化开成一片，落下吃的和喝的，碗满了
    famine({ s, now }) {
      const k = ramp(s, 1.3, 4.8), X = 200, Y = 58, wide = 50 + 600 * k;
      sky(0.9); hills(202, L, R, 0.4); ground(204);
      for (let n = 0; n < 44; n++) { const x = L + n * 28.4 + RND[n + 120][0] * 18, y = 210 + RND[n + 120][1] * 56, d = 5 + RND[n + 120][2] * 7; path([[x, y], [x + d, y + 3], [x + d * 0.6, y + 8], [x + d * 1.7, y + 11]]); ink(PALE, 0.4, 0.7); }
      for (const [x, h] of [[58, 54], [352, 44], [-170, 50], [560, 52], [-340, 42], [730, 46]]) { seg(x, 206, x + 2, 206 - h, PALE, 0.7, 1.6); for (let n = 0; n < 5; n++) { const y = 206 - h * (0.45 + n * 0.12), e = n % 2 ? 1 : -1; path([[x + 1, y], [x + e * h * 0.22, y - h * 0.12], [x + e * h * 0.34, y - h * 0.3]]); ink(PALE, 0.6, 0.9); } }
      for (let n = 0; n < 22; n++) { const a = RND[n + 180], x = X + (a[0] * 2 - 1) * wide * 0.95; glow(x, Y + (a[1] - 0.5) * 14, 50 + a[2] * 40, 15 + a[1] * 8, GOLD, 0.4 * k); }
      for (let n = 0; n < 230; n++) { const a = RND[n + 200], x = X + (a[0] * 2 - 1) * wide * 0.95, t = mod(now * 0.45 + a[1], 1), y = Y + 8 + t * (150 + a[2] * 40); seg(x, y, x - 1, y + 7, n % 3 ? FOOD : AQUA, 0.9 * k * (1 - t * 0.3), 1.2); }
      for (let n = 0; n < 20; n++) { const x = L + 34 + n * 61 + RND[n + 320][0] * 26, y = 222 + RND[n + 320][1] * 26, a = ramp(k, 0.35 + RND[n + 320][2] * 0.3, 0.9); glow(x, y, 10, 10, RED, 0.5 * (1 - a)); pt(x, y, 3, LAMP, 0.4 + 0.55 * a, now + n); bowl(x + 10, y + 5, 0.85, a, GOLD); }
      pt(X, Y, 4.6, GOLD, 1 - 0.8 * k, now);
    },
    // 7：埋在地里的宝瓶，怎么取都是满的；一件件用品从里面出来，摆到每个人面前
    treasure({ s, now }) {
      const k = ramp(s, 0.4, 2), out = ramp(s, 1.4, 5.4), X = 200;
      sky(1); hills(206, L, R, 0.5); ground(208);
      ell(X, 222, 50, 9); fill('#080c18'); ink(PALE, 0.6, 0.9); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { ell(X + e * (58 + n * 9), 222 - n * 2, 8 - n * 2, 3 - n * 0.6); fill('#182442'); ink(PALE, 0.5, 0.7); }
      glow(X, 176, 54 * k, 46 * k, GOLD, 0.5 * k);
      vase(X, 228, 2.7);
      for (let n = 0; n < 14; n++) { const a = RND[n + 350], x = X + (a[0] - 0.5) * 26, y = 168 - a[1] * 13 * (1 - Math.abs(a[0] - 0.5) * 1.6); jewel(x, y, 3.2, n % 3 ? (n % 2 ? GOLD : AQUA) : '236,150,170', k); }
      pt(X, 160, 3.6, GOLD, k, now);
      [[108, 228, 'jar'], [146, 244, 'bowl'], [258, 244, 'bale'], [296, 228, 'jar'], [56, 242, 'bale'], [348, 242, 'bowl'], [12, 228, 'bowl'], [392, 228, 'bale'], [-60, 240, 'jar'], [462, 240, 'jar'], [-140, 230, 'bale'], [540, 230, 'bowl'], [-230, 242, 'bowl'], [626, 242, 'bale'], [-320, 232, 'jar'], [712, 232, 'jar']].forEach(([x, y, kind], n) => {
        const q = ramp(out * 1.6 - n * 0.05, 0, 0.6), pts = curve(X, 162, (X + x) / 2, 96 - Math.abs(x - X) * 0.05, x, y + 4, 22);
        path(part(pts, q * 1.2)); ink(GOLD, 0.3, 0.7); flowing(pts, now, '255,240,196', q, 1.4, 2, 0.26, n * 0.13);
        glow(x, y - 12, 10, 10, RED, 0.35 * (1 - q)); pt(x, y - 12, 3, LAMP, 0.45 + 0.5 * q, now + n); thing(kind, x, y + 2, q); ring(x, y + 3, 9, GOLD, 0.45 * q, 0.7);
      });
    },
    // 8–9：他身后一串身影、身边一堆东西、头上三团善，全都往外飞到众生那里；最后他身边什么也没有，安安静静
    give({ now, p }) {
      const t = p.give, X = 200, Y = 194, em = p.empty, got = TAKERS.map(() => 0);
      sky(1); hills(210, L, R, 0.5); ground(212);
      const fly = GIFTS.map((o) => { const [tx, ty] = TAKERS[o.to], tt = ramp(t * 1.35 - o.o * 0.3, 0, 1); got[o.to] = ramp(tt, 0.8, 1); return [o, tt, tx + 10, ty - 4]; });
      TAKERS.forEach(([x, y], n) => { pt(x, y, 3, LAMP, 0.6 + 0.38 * got[n], now + n); ring(x, y, 6.5, GOLD, 0.75 * got[n], 0.9); });
      for (const [o, tt, tx, ty] of fly) {
        const cy = Math.min(o.y, ty) - 64, [x, y] = bz(o.x, o.y, (o.x + tx) / 2, cy, tx, ty, tt), sz = lerp(1.35, 0.95, tt);
        if (tt > 0.01) { const pts = curve(o.x, o.y, (o.x + tx) / 2, cy, tx, ty, 20).slice(0, Math.max(2, Math.ceil(tt * 21))); path(pts); ink(GOLD, 0.36 * (1 - 0.85 * em), 0.7); }
        if (o.kind === 'body') { ring(x, y, 5.6 * sz, GOLD, 0.9, 1.2); mote(x, y, 1.4, GOLD, 0.5); } else if (o.kind === 'good') { glow(x, y, 11, 11, GOLD, 0.55); mote(x, y, 2.4 * sz, '255,232,170', 1); } else at(x, y, 0, () => { g.scale(sz, sz); thing(o.kind, 0, 0, 1); });
      }
      ring(X, Y, 15 + 2 * Math.sin(now * 0.9), GOLD, 0.7 * em, 1); ring(X, Y, 29 + 3 * Math.sin(now * 0.9 + 1), GOLD, 0.4 * em, 0.8); ring(X, Y, 45 + 3 * Math.sin(now * 0.9 + 2), GOLD, 0.2 * em, 0.7); glow(X, Y, 60 * em, 60 * em, GOLD, 0.35 * em);
      me(X, Y, now);
    },
    // 10–12：四周的人朝他打、骂、撒土、拿他取笑，他的光不动；生他气的那道红线从他这头起变成金色；最后每个人心里都有了一点金
    foes({ now, p }) {
      const X = 200, Y = 190, d = p.dust * (1 - 0.85 * p.share), tn = p.turn, sh = p.share;
      sky(0.9); hills(208, L, R, 0.45); ground(210);
      // 落在他脚边的土
      for (let n = 0; n < 44; n++) { const a = RND[n + 400]; mote(X + (a[0] - 0.5) * 54, 203 + a[1] * 4 - 13 * a[3] * (1 - Math.abs(a[0] - 0.5) * 2) * p.dust, 1.7, DUSTC, 0.95 * ramp(p.dust * 1.4 - a[2] * 0.5, 0, 0.5)); }
      FOES.forEach(([x, y0, c, act], n) => {
        const y = y0 - (act === 'play' ? Math.abs(Math.sin(now * 3 + n)) * 5 * d : 0), pts = curve(x, y - 4, (x + X) / 2, Math.min(y, Y) - 34 - (n % 3) * 8, X, Y - 2, 20);
        if (n > 5) { if (act === 'hit') rage(x, y, 0.75 * p.dust * (1 - sh)); } else if (act === 'hit') { // 生气的人：红刺，一道红线打过来；后来这道线从他那头起变金
          rage(x, y, 0.8 * p.dust * (1 - 0.6 * tn) * (1 - sh)); path(pts); ink(RED, 0.8 * p.dust * (1 - tn), 1.3); flowing(pts, now, RED, p.dust * (1 - tn), 1.5, 3, 0.5, n * 0.2);
          const back = pts.slice().reverse(); path(part(back, tn)); ink(GOLD, 0.25 * tn, 5); path(part(back, tn)); ink(GOLD, 0.95 * tn, 1.8); glow(x, y, 20 * tn, 20 * tn, GOLD, 0.45 * tn * (1 - sh)); flowing(back, now, '255,240,196', tn, 1.4, 2, 0.3, n * 0.2);
        } else if (act === 'dust') { for (let m = 0; m < 12; m++) { const t = mod(now * 0.5 + m / 12 + n * 0.1, 1), [dx, dy] = pts[Math.min(20, Math.floor(t * 21))]; mote(dx + Math.sin(m * 3) * 4 * t, dy + Math.cos(m * 2) * 4 * t, 1 + 2 * t, DUSTC, 0.95 * d * Math.sin(Math.PI * t) ** 0.5); } g.setLineDash?.([1.5, 3]); path(pts); ink(DUSTC, 0.5 * d, 0.9); g.setLineDash?.([]); }
        else for (const e of [-1, 1]) { g.beginPath(); g.arc(x + e * 7, y - 7, 4, e > 0 ? -1.9 : -2.9, e > 0 ? -0.2 : -1.2); ink(LAMP, 0.7 * d, 0.9); } // 取笑：一蹦一蹦，头上两道弯
        if (sh > 0.01 && act !== 'hit' && n < 6) thread(X, Y - 2, x, y - 4, sh * 1.3, GOLD, 0.5 * sh, 0.8, 30 + (n % 3) * 8);
        mix(x, y, 4.2, c, GOLD, sh * 0.85, 0.95, now + n); ring(x, y, 8, GOLD, 0.7 * sh, 0.9);
      });
      for (let n = 0; n < 9; n++) mote(X + Math.sin(n * 2.4) * 7, Y + Math.cos(n * 1.7) * 6 - 1, 1.4, DUSTC, 0.9 * d);
      ring(X, Y, 11, GOLD, 0.5, 0.8); glow(X, Y, 30 + 20 * sh, 30 + 20 * sh, GOLD, 0.25 + 0.2 * sh);
      me(X, Y, now);
    },
    // 13：一条河。金色的桥长过去，金色的小船、金色的石堤；一队赶路的光跟着领头的金光过到对岸
    river({ s, now }) {
      const b = ramp(s, 0.4, 2.6), u = ramp(s, 1.8, 6.6), deck = (x) => { const t = cl((x - 100) / 202); return 196 - 96 * t * (1 - t); };
      sky(1); hills(194, L, 96, 0.5); hills(194, 306, R, 0.5);
      water(0, 4, 0.04, 204); g.fillStyle = 'rgba(40,86,150,0.3)'; g.fillRect(96, 200, 210, 140); for (let n = 0; n < 14; n++) { const a = RND[n + 660], x = 124 + a[0] * 140, y = 206 + a[1] * 56, w = 8 + a[2] * 10 + Math.sin(now * 1.2 + n) * 2; seg(x, y, x + w, y, LAMP, 0.45, 0.8); }
      for (const e of [0, 1]) { const m = (x) => (e ? 400 - x : x), P = [[e ? R : L, 196], [m(100), 196], [m(114), 210], [m(102), 244], [m(116), 330], [e ? R : L, 330]]; path(P); g.closePath(); fill(LAND); path(P.slice(0, 5)); ink(PALE, 0.75, 1.1); for (let n = 1; n < 5; n++) seg(e ? R : L, 196 + n * n * 3, m(104 - n * 2), 196 + n * n * 3, PALE, 0.2, 0.6); }
      palm(40, 196, 40); palm(-70, 198, 34); hut(356, 196, 0.6, ORA, now); palm(322, 196, 30); hut(520, 198, 0.7, ORA, now + 2); palm(600, 198, 38); palm(-220, 198, 40); hut(-330, 198, 0.7, ORA, now + 3);
      // 堤：一排石头
      { const x1 = lerp(106, 296, cl(b * 1.2)); g.beginPath(); g.rect(106, 236, x1 - 106, 8); fill('#3b3014'); ink(GOLD, 0.95, 1.2); for (let x = 116, n = 0; x < x1; x += 10, n++) seg(x, n % 2 ? 236 : 240, x, n % 2 ? 240 : 244, GOLD, 0.6, 0.7); seg(106, 240, x1, 240, GOLD, 0.5, 0.6); for (const q of [0.3, 0.62]) pt(lerp(104, 296, cl(q + 0.3 * u)), 232, 2.4, LAMP, 0.9 * b, now + q); }
      // 船
      { const x = lerp(132, 268, u), y = 222 + Math.sin(now * 1.3) * 1; g.globalAlpha = b; g.beginPath(); g.moveTo(x - 17, y - 5); g.quadraticCurveTo(x, y + 7, x + 17, y - 5); g.quadraticCurveTo(x, y - 1, x - 17, y - 5); g.closePath(); fill('#3b3014'); ink(GOLD, 1, 1.3); seg(x, y - 3, x, y - 26, GOLD, 0.95, 1.2); path([[x + 1, y - 25], [x + 12, y - 9], [x + 1, y - 9]]); g.closePath(); ink(GOLD, 0.9, 0.9); g.globalAlpha = 1; pt(x - 8, y - 7, 2.4, LAMP, 0.9 * b, now); pt(x + 8, y - 7, 2.4, LAMP, 0.9 * b, now + 1); }
      // 桥
      { const pts = []; for (let x = 100; x <= 302; x += 6) pts.push([x, deck(x)]); const sh = part(pts, b * 1.1); path(sh); ink(GOLD, 1, 2); path(sh.map(([x, y]) => [x, y - 8])); ink(GOLD, 0.8, 0.9); sh.forEach(([x, y], n) => { if (n % 3 === 0) seg(x, y, x, y - 8, GOLD, 0.8, 0.8); }); for (const x of [150, 252]) if (x < 100 + 202 * b * 1.1) { seg(x, deck(x), x, 212, GOLD, 0.9, 1.6); seg(x - 4, 212, x + 4, 212, GOLD, 0.7, 1); } }
      // 商队：领头的是金光
      for (let n = 9; n >= 0; n--) { const t = lerp(0.3, 0.97, u) - n * 0.072, x = -40 + 480 * t, y = (x > 100 && x < 302 ? deck(x) : 196) - 5; if (n) { pt(x, y, 2.6, LAMP, 0.9, now + n); if (n % 3 === 0) bale(x - 6, y + 3, 6, 5, 0.7); } else { glow(x, y, 16, 16, GOLD, 0.4); pt(x, y, 4, GOLD, 1, now); } }
    },
    // 14：一间夜里的屋子。灯点起来是金的；床是金的，有人睡下了；低处一点金光端着碗侍候
    house({ s, now }) {
      const a = ramp(s, 0.5, 2), b = ramp(s, 1.9, 3.5), c = ramp(s, 3.3, 5);
      sky(0.85); hills(224, L, R, 0.4); ground(226);
      palm(-100, 228, 42); palm(480, 228, 40); hut(-240, 232, 0.8, ORA, now); hut(600, 232, 0.8, ORA, now + 2); palm(-360, 230, 36); palm(730, 230, 38);
      path([[46, 112], [200, 64], [354, 112]]); g.closePath(); fill('#1f2c4d'); ink(PALE, 0.9, 1.2); for (let n = -7; n <= 7; n++) seg(200 + n * 4, 68, 200 + n * 20, 110, PALE, 0.25, 0.6);
      g.beginPath(); g.rect(62, 112, 276, 114); fill('#0a1022'); ink(PALE, 0.75, 1.1);
      g.save(); g.beginPath(); g.rect(63, 113, 274, 112); g.clip(); glow(108, 160, 190 * a, 130 * a, GOLD, 0.42 * a); g.restore();
      // 灯
      seg(108, 226, 108, 176, GOLD, 0.9, 1.4); seg(98, 226, 118, 226, GOLD, 0.9, 1.6); oil(108, 168, 1.3, a, now);
      pt(140, 206, 3.4, LAMP, 0.4 + 0.55 * a, now); g.beginPath(); g.rect(126, 214, 12, 3); fill(`rgba(${FOOD},${0.3 + 0.6 * a})`);
      // 床
      bed(278, 224, 96, PALE, 1 - b); bed(278, 224, 96, GOLD, b); glow(278, 206, 56 * b, 20 * b, GOLD, 0.3 * b);
      path(curve(250, 199, 286, 193, 318, 206, 12)); ink(LAMP, 0.55 * b, 1); pt(244, 199, 3.2, LAMP, 0.3 + 0.5 * b, now + 3); ring(244, 199, 7 + 2 * Math.sin(now * 0.8), LAMP, 0.35 * b, 0.6);
      // 仆人
      pt(176, 200, 3.6, LAMP, 0.9, now + 5); g.globalAlpha = c; jar(214, 226, 17); g.globalAlpha = 1;
      pt(200, 214, 3.4, GOLD, c, now + 1); g.beginPath(); g.arc(200, 216, 8, Math.PI * 1.15, Math.PI * 1.85); ink(GOLD, 0.8 * c, 1); bowl(187, 211, 0.75, c, AQUA); thread(200, 212, 178, 203, c, GOLD, 0.5, 0.7, 6);
    },
    // 15：六样要什么给什么的东西一件件亮起来：如意宝珠、宝瓶、咒语（一圈圈声音）、药草、如意树、如意牛
    wish({ s, now }) {
      const q = (n) => ramp(s, 0.4 + n * 0.75, 1.4 + n * 0.75);
      sky(1); hills(222, L, R, 0.45); ground(224);
      // 众生
      const folk = []; for (let n = 0; n < 30; n++) { const x = L + 24 + n * 41 + RND[n + 440][0] * 16, y = 236 + RND[n + 440][1] * 24; if ([84, 200, 318].some((c) => Math.abs(x - c) < 30)) continue; folk.push([x, y]); }
      const near = (x0, k) => folk.filter(([x]) => Math.abs(x - x0) < 150).forEach(([x, y], n) => { thread(x0, 112, x, y - 5, k * 1.2, GOLD, 0.26, 0.6, -10); });
      near(92, q(0)); near(200, q(1)); near(308, q(2));
      folk.forEach(([x, y], n) => { const a = Math.max(...[0, 1, 2, 3, 4, 5].map((m) => q(m) * (Math.abs(x - [92, 200, 308, 200, 84, 318][m]) < 150 ? 1 : 0.4))); pt(x, y, 2.8, LAMP, 0.5 + 0.45 * a, now + n); });
      // 如意宝珠
      { const a = q(0), x = 92, y = 86; glow(x, y, 40 * a, 40 * a, GOLD, 0.5 * a); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.1, r = 22 + 4 * Math.sin(now * 2 + n); seg(x + Math.cos(t) * 17, y + Math.sin(t) * 17, x + Math.cos(t) * r, y + Math.sin(t) * r, GOLD, 0.6 * a, 0.9); } jewel(x, y, 12, GOLD, a); seg(x - 6, y - 13, x - 3, y - 5, GOLD, 0.6 * a, 0.6); seg(x + 6, y - 13, x + 3, y - 5, GOLD, 0.6 * a, 0.6); seg(x - 3, y - 5, x, y + 11, GOLD, 0.5 * a, 0.6); seg(x + 3, y - 5, x, y + 11, GOLD, 0.5 * a, 0.6); }
      // 宝瓶：口上满出来
      { const a = q(1), x = 200, y = 104; glow(x, y - 22, 36 * a, 40 * a, GOLD, 0.45 * a); g.globalAlpha = a; vase(x, y, 1.7); g.globalAlpha = 1; for (let n = 0; n < 7; n++) jewel(x + (n - 3) * 3.4, y - 41 - (3 - Math.abs(n - 3)) * 2.6, 2.4, n % 2 ? AQUA : GOLD, a); for (let n = 0; n < 5; n++) { const t = mod(now * 0.35 + n / 5, 1), e = n % 2 ? 1 : -1; mote(x + e * (6 + t * 16), y - 40 + t * t * 44, 1.3, GOLD, a * (1 - t)); } }
      // 咒语：念出来的声音，一圈圈
      { const a = q(2), x = 308, y = 86; glow(x, y, 36 * a, 36 * a, GOLD, 0.35 * a); for (let n = 0; n < 4; n++) { const t = mod(now * 0.25 + n / 4, 1); ring(x, y, 5 + t * 24, GOLD, 0.8 * a * (1 - t), 1.1); } for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU - now * 0.3; mote(x + Math.cos(t) * 13, y + Math.sin(t) * 13, 1.5, '255,232,170', a); } pt(x, y, 2.6, GOLD, a, now); }
      // 药草
      { const a = q(3), x = 200, y = 226; glow(x, y - 16, 30 * a, 26 * a, GOLD, 0.4 * a); g.globalAlpha = a; for (let n = -2; n <= 2; n++) { const pts = curve(x, y, x + n * 5, y - 16, x + n * 11, y - 30 + Math.abs(n) * 5, 10); path(pts); ink(GOLD, 0.95, 1.1); for (const m of [4, 7]) { const [lx, ly] = pts[m]; ell(lx + 3, ly - 1, 4, 1.7, -0.6); ink(LEAF, 0.9, 0.8); ell(lx - 3, ly - 1, 4, 1.7, 0.6); ink(LEAF, 0.9, 0.8); } mote(pts[10][0], pts[10][1], 1.8, '255,232,170', 1); } g.globalAlpha = 1; }
      // 如意树
      { const a = q(4); glow(84, 180, 44 * a, 44 * a, GOLD, 0.35 * a); bigTree(84, 226, 0.6, GOLD, a, now, true); }
      // 如意牛
      { const a = q(5); glow(318, 204, 44 * a, 30 * a, GOLD, 0.35 * a); cow(318, 226, 1.05, a); bowl(310, 229, 0.8, a, WHITE); }
    },
    // 16–17：地、水、火、风，到处的众生都在用；然后他那点金光化开，地的线、水、火、风都透出金色
    elem({ now, p }) {
      const sh = p.show, gd = p.gold, X = 200, Y = 196, two = (pts, c, a, w) => { path(pts); ink(c, a * sh * (1 - 0.7 * gd), w); if (gd > 0.01) { path(pts); ink(GOLD, a * gd, w + 0.3); } };
      sky(1);
      // 风：天上一道道带卷的线，托着飞着的众生
      for (let n = 0; n < 11; n++) { const y = 40 + (n % 4) * 27 + (n > 3 ? 12 : 0) + (n > 7 ? -8 : 0), x0 = L + n * 118 + mod(now * 14, 118), pts = []; for (let m = 0; m <= 30; m++) pts.push([x0 + m * 7 - 105, y + Math.sin(m * 0.42 + n) * 5]); for (let t = 0; t < 5; t += 0.4) pts.push([x0 + 105 - 7 + Math.cos(t - 1.2) * (8 - t * 1.4), y + Math.sin(30 * 0.42 + n) * 5 - 7 + Math.sin(t - 1.2) * (8 - t * 1.4)]); two(pts, PALE, 0.7, 0.9); }
      for (let n = 0; n < 16; n++) { const x = L + 40 + n * 78 + RND[n + 480][0] * 30, y = 40 + RND[n + 480][1] * 90; pt(x, y + Math.sin(now * 0.8 + n) * 2, 2, LAMP, 0.75 * sh, now + n); }
      // 地
      hills(204, L, R, 0.5); ground(206); seg(L, 206, R, 206, GOLD, gd, 1.6); glow(X, 208, 40 + 700 * gd, 10 + 26 * gd, GOLD, 0.3 * gd);
      // 水：一条弯弯的溪
      for (const x0 of [292, -150, 660]) { const A = curve(x0, 207, x0 - 50, 226, x0 - 8, 242, 16).concat(curve(x0 - 8, 242, x0 + 20, 252, x0 - 12, 280, 10)), B = A.map(([x, y], n) => [x + 9 + n * 0.9, y]); path(A.concat(B.slice().reverse())); g.closePath(); g.globalAlpha = sh; fill('#17335f'); g.globalAlpha = 1; two(A, AQUA, 0.85, 1); two(B, AQUA, 0.85, 1); for (let n = 3; n < A.length - 2; n += 4) { const t = mod(now * 0.3 + n * 0.13, 1); seg(A[n][0] + 3 + t * 4, A[n][1], A[n][0] + 7 + t * 4, A[n][1] + 1, gd > 0.5 ? GOLD : LAMP, 0.6 * sh, 0.7); } pt(x0 - 44, 230, 2.8, LAMP, 0.9, now); bowl(x0 - 36, 236, 0.6, sh, gd > 0.5 ? GOLD : AQUA); pt(x0 + 30, 244, 2.8, LAMP, 0.9, now + 1); }
      // 火：一堆柴火，围着取暖
      for (const x0 of [104, -300, 500]) { seg(x0 - 12, 241, x0 + 12, 236, PALE, 0.8 * sh, 1.8); seg(x0 - 12, 236, x0 + 12, 241, PALE, 0.8 * sh, 1.8); flame(x0, 238, 9, 32 * sh, ORA, sh * (1 - gd), now, 1); flame(x0, 238, 9, 32 * sh, GOLD, gd, now, 1); flame(x0, 238, 4.5, 17 * sh, gd > 0.5 ? '255,232,170' : FOOD, sh, now, 2); glow(x0, 228, 34 * sh, 28 * sh, gd > 0.5 ? GOLD : ORA, 0.4 * sh); for (const [dx, dy] of [[-24, 2], [22, 4], [-12, 14], [14, 15]]) pt(x0 + dx, 238 + dy, 2.8, LAMP, 0.9, now + dx); }
      // 地上其余的众生
      for (let n = 0; n < 30; n++) { const x = L + 20 + n * 41 + RND[n + 500][0] * 20, y = 216 + RND[n + 500][1] * 44; if ([104, -300, 500].some((c) => Math.abs(x - c) < 34) || [292, -150, 660].some((c) => Math.abs(x - c + 10) < 56) || Math.abs(x - X) < 26) continue; pt(x, y, 2.6, LAMP, 0.85, now + n); ring(x, y, 5.4, GOLD, 0.55 * gd, 0.7); }
      for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU, r = 14 + 60 * gd; seg(X + Math.cos(t) * 9, Y + Math.sin(t) * 6, X + Math.cos(t) * r, Y + Math.sin(t) * r * 0.5, GOLD, 0.5 * gd * (1 - 0.5 * gd), 0.8); }
      ell(X, Y + 9, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6, 0.8); pt(X, Y, 4.4, GOLD, 1 - 0.8 * gd, now); ring(X, Y, 5, GOLD, 0.8 * gd, 0.9);
    },
    // 18–19：一道往上的台阶，从前的善逝一位一位在上面，每位心里一颗金色的宝石；他在下面，宝石先是虚线，发了愿成了真的，他踏上第一级
    vow({ now, p }) {
      const o = p.old, m = p.me, sx = (i) => 122 + i * 27, sy = (i) => 226 - i * 19;
      sky(1); hills(224, L, 150, 0.5); ground(226);
      { const P = [[sx(0), 226]]; for (let i = 0; i < 18; i++) P.push([sx(i), sy(i + 1)], [sx(i + 1), sy(i + 1)]); P.push([R, sy(18)], [R, 226]); path(P); g.closePath(); fill(WALL); path(P.slice(0, 37)); ink(PALE, 0.8, 1.1); for (let i = 0; i < 18; i++) seg(sx(i + 1) + 6, sy(i) + 4, R, sy(i) + 4, PALE, 0.09, 0.6); }
      for (let i = 0; i < 18; i++) { const a = ramp(o * 1.5 - i * 0.05, 0, 0.4); for (let n = 1; n < 3; n++) seg(sx(i) + 2, sy(i + 1) + n * 6, sx(i + 1), sy(i + 1) + n * 6, PALE, 0.16, 0.5); seg(sx(i), sy(i + 1), sx(i + 1), sy(i + 1), WHITE, 0.85 * a, 1.6); }
      for (const i of [3, 5, 7, 9, 11, 13, 15]) { const a = ramp(o * 1.5 - i * 0.05, 0.1, 0.5), x = sx(i) + 13, y = sy(i + 1) - 17; high(x, y, 3.6, a, now, i); glow(x, y + 1, 8, 8, GOLD, 0.6 * a); jewel(x, y + 1, 3.6, GOLD, a); }
      // 世间：他为了谁
      for (let n = 0; n < 22; n++) { const x = 78 - n * 23 + RND[n + 540][0] * 10, y = 234 + RND[n + 540][1] * 26; pt(x, y, 2.7, LAMP, 0.8, now + n); if (n < 9) thread(lerp(96, 135, m), 186, x, y - 4, m * 1.3 - 0.2, GOLD, 0.3, 0.6, 8); }
      // 他要照着走的那条路
      { const P = [[sx(0) + 13, sy(1) - 2]]; for (let i = 1; i < 16; i++) P.push([sx(i) + 13, sy(i + 1) - 2]); g.setLineDash?.([3, 4]); path(part(P, m * 1.1 - 0.1)); ink(GOLD, 0.9 * m, 1.1); g.setLineDash?.([]); }
      const X = lerp(96, sx(0) + 13, m), Y = lerp(216, sy(1) - 9, m), jy = Y - 19;
      // 宝石：没得到时只是虚线
      { const P = [[-8, -5], [-4, -10], [4, -10], [8, -5], [0, 8]].map(([x, y]) => [X + x, jy + y]); glow(X, jy, 8 + 16 * m, 8 + 16 * m, GOLD, 0.2 + 0.4 * m); g.setLineDash?.(m > 0.6 ? [] : [2.5, 2.5]); path(P); g.closePath(); fill(`rgba(${GOLD},${0.4 * m})`); ink(GOLD, 0.9, 1.1); g.setLineDash?.([]); seg(X - 8, jy - 5, X + 8, jy - 5, GOLD, 0.6 * m, 0.6); }
      ell(X, Y + 9, 13, 3); fill('#1a2747'); ink(GOLD, 0.6, 0.8); pt(X, Y, 4.4, GOLD, 1, now); palms(X, Y, 1 - m);
    },
    // 20：高处一排光和他们的孩子（小金光）；孩子那一排中间空着一个位子，他从地上升上去，坐进这一家
    family({ s, now }) {
      const up = ramp(s, 0.8, 3.8), jn = ramp(s, 3.4, 5.2), kx = (m) => 200 + m * 44, ky = (m) => 108 + m * m * 0.5, y = lerp(206, ky(0), up);
      sky(1); hills(218, L, R, 0.5); ground(220);
      for (let n = -6; n <= 6; n++) high(200 + n * 62, 48 + n * n * 1.5, 4.4, 1, now, n);
      { const P = []; for (let m = -9; m <= 9; m++) P.push([kx(m), ky(m)]); path(P); ink(GOLD, 0.35 + 0.3 * jn, 0.8); }
      for (let m = -9; m <= 9; m++) { if (!m) continue; pt(kx(m), ky(m), 2.9, GOLD, 0.95, now + m); thread(kx(m), ky(m) - 4, 200 + Math.round((kx(m) - 200) / 62) * 62, 54 + Math.round((kx(m) - 200) / 62) ** 2 * 1.5, 1, WHITE, 0.22, 0.6, 0); }
      g.setLineDash?.([2.5, 2.5]); ring(kx(0), ky(0), 7, GOLD, 0.9 * (1 - jn), 1); g.setLineDash?.([]);
      g.setLineDash?.([2, 4]); seg(200, 206, 200, y + 8, GOLD, 0.5 * up, 0.9); g.setLineDash?.([]);
      ell(200, 215, 15, 3.4); fill('#1a2747'); ink(GOLD, 0.6, 0.8); ring(200, 206, 4.4, GOLD, 0.5 * up, 0.8);
      for (const n of [-1, 0, 1]) thread(200 + n * 62, 56 + n * n * 1.5, 200, y - 5, jn * 1.2, WHITE, 0.6, 0.9, n ? -6 : 0);
      glow(200, y, 26 * jn, 26 * jn, GOLD, 0.45 * jn); shout(200, y, jn, 40);
      pt(200, y, lerp(4.4, 3.4, up), GOLD, 1, now);
    },
    // 21：一个看不见的人（一圈没有光晕的暗光）在垃圾堆上摸，摸到一颗宝石；宝石亮了，他也成了金色
    heap({ s, now }) {
      const u = ramp(s, 0.4, 3.4), find = ramp(s, 3.2, 5), top = (x) => 226 - 80 * Math.sin(Math.PI * cl((x - 96) / 240)) ** 0.75 - 3 * Math.sin(x * 0.21);
      sky(0.9); hills(224, L, R, 0.4); ground(226);
      const mound = (x0, w, h) => { const P = []; for (let x = x0; x <= x0 + w; x += 6) P.push([x, 226 - h * Math.sin(Math.PI * cl((x - x0) / w)) ** 0.75 - 3 * Math.sin(x * 0.21) * (h / 80)]); path(P); g.lineTo(x0 + w, 226); g.lineTo(x0, 226); g.closePath(); fill('#141a2c'); path(P); ink(PALE, 0.7, 1.1); };
      mound(-250, 150, 44); mound(520, 170, 50); mound(96, 240, 80);
      // 堆里的破烂：碎罐片、断棍、烂布
      JUNK.forEach(([a, b, c, d], n) => { const x = 110 + a * 212, y = lerp(top(x) + 6, 222, b); if (Math.hypot(x - 226, y - top(226)) < 13) return; if (n % 3 === 0) { g.beginPath(); g.arc(x, y, 3 + c * 4, d * TAU, d * TAU + 1.4 + c); ink(PALE, 0.55, 1); } else if (n % 3 === 1) seg(x - 5 - c * 4, y + d * 4 - 2, x + 5 + c * 4, y - d * 4 + 2, PALE, 0.45, 0.9); else { path([[x - 5, y], [x - 2, y - 3 - c * 2], [x + 2, y], [x + 6, y - 3]]); ink(PALE, 0.4, 0.8); } });
      g.globalAlpha = 0.8; jar(150, 222, 15, 0.5); g.globalAlpha = 1; seg(142, 208, 157, 213, PALE, 0.7, 1);
      const jx = 226, jy0 = top(226) + 2, X = lerp(112, 212, u), Y = top(X) - 8 - 2 * Math.abs(Math.sin(u * 9)), jy = lerp(jy0, Y - 17, ramp(s, 4.2, 5.6)), jxx = lerp(jx, X, ramp(s, 4.2, 5.6));
      // 宝石
      glow(jxx, jy, 34 * find, 34 * find, GOLD, 0.55 * find); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU + now * 0.1, r = 15 + 3 * Math.sin(now * 2 + n); seg(jxx + Math.cos(t) * 11, jy + Math.sin(t) * 11, jxx + Math.cos(t) * r, jy + Math.sin(t) * r, GOLD, 0.6 * find, 0.9); }
      jewel(jxx, jy, 7.5, GOLD, 0.22 + 0.78 * find);
      // 摸索：朝前、朝下伸出去的几道虚线
      g.setLineDash?.([2, 2.5]); for (let n = 0; n < 4; n++) { const t = 0.2 + n * 0.42 + Math.sin(now * 2.6 + n * 2) * 0.22; seg(X + Math.cos(t) * 9, Y + Math.sin(t) * 9, X + Math.cos(t) * 22, Y + Math.sin(t) * 22, LAMP, 0.85 * (1 - find), 1.1); } g.setLineDash?.([]);
      mote(X, Y, 4.6, '130,142,172', 1 - find); ring(X, Y, 7.4, '176,188,214', 0.95 * (1 - find), 1.2); pt(X, Y, 4.6, GOLD, find, now);
    },
    // 22–24：长路上累了、热得发红的赶路人。先是一棵金色的大树，树下有药和宝瓶，人歇下来；再是沟上的桥和升起的月亮，红热退了；最后太阳出来
    road({ now, p }) {
      const tr = p.tree, mn = p.moon, sn = p.sun, hot = (1 - mn) * (1 - sn), ry = (x) => 236 + Math.sin(x * 0.012) * 3;
      sky(1); dawn(0.8 * sn);
      if (sn > 0.01) { const x = 256, y = lerp(210, 142, sn); glow(x, y, 120 * sn, 120 * sn, GOLD, 0.5 * sn); for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU + now * 0.04, r = (n % 2 ? 44 : 62) + 4 * Math.sin(now * 1.5 + n); seg(x + Math.cos(t) * 27, y + Math.sin(t) * 27, x + Math.cos(t) * r, y + Math.sin(t) * r, '255,226,158', 0.8 * sn, 1.1); } ell(x, y, 22, 22); fill(`rgba(255,226,158,${sn})`); ink(GOLD, sn, 1.2); }
      moon(336, lerp(150, 54, mn), mn * (1 - sn));
      hills(206, L, R, 0.5); ground(208);
      // 路
      { const A = [], B = []; for (let x = L; x <= R; x += 14) { A.push([x, ry(x) - 7]); B.push([x, ry(x) + 7]); } path(A.concat(B.slice().reverse())); g.closePath(); fill('#0c1226'); path(A); ink(PALE, 0.6, 0.9); path(B); ink(PALE, 0.6, 0.9); }
      // 沟（恶道）：路在这里断了，底下发红
      { const A = [[250, 226], [256, 238], [252, 252], [259, 270], [254, 320]], B = [[316, 226], [311, 240], [315, 254], [308, 272], [313, 320]]; path(A.concat(B.slice().reverse())); g.closePath(); fill('#04060c'); glow(283, 296, 34, 26, RED, 0.4); path(A); ink(PALE, 0.75, 1.1); path(B); ink(PALE, 0.75, 1.1); for (let n = 0; n < 4; n++) { seg(A[n][0] + 2, A[n][1] + 7, A[n][0] + 9, A[n][1] + 9, PALE, 0.3, 0.6); seg(B[n][0] - 2, B[n][1] + 7, B[n][0] - 9, B[n][1] + 9, PALE, 0.3, 0.6); } }
      if (mn > 0.01) { const q = cl(mn * 1.3), by = (x) => ry(x) - 5 * Math.sin(Math.PI * cl((x - 248) / 70)), D = []; for (let x = 248; x <= 248 + 70 * q; x += 5) D.push([x, by(x)]); if (D.length > 1) { for (const o of [-7, 7]) { path(D.map(([x, y]) => [x, y + o])); ink(GOLD, 1, 2); } D.forEach(([x, y]) => seg(x, y - 7, x, y + 7, GOLD, 0.7, 0.9)); path(D.map(([x, y]) => [x, y - 13])); ink(GOLD, 0.85, 1); D.forEach(([x, y], n) => { if (n % 2 === 0) seg(x, y - 13, x, y - 7, GOLD, 0.8, 0.8); }); } }
      // 热：路上往上冒的红气
      for (let n = 0; n < 16; n++) { const x = L + 50 + n * 78; if (Math.abs(x - 110) < 60 * tr || Math.abs(x - 283) < 40) continue; for (const o of [-5, 0, 5]) { const pts = []; for (let m = 0; m <= 5; m++) pts.push([x + o + Math.sin(m * 1.3 + now * 2 + n + o) * 1.6, ry(x) - 11 - m * 2.6 - Math.abs(o) * 0.4]); path(pts); ink(RED, 0.55 * hot, 0.8); } }
      bigTree(110, 232, 0.25 + 0.75 * tr, GOLD, tr, now); glow(110, 150, 70 * tr, 60 * tr, GOLD, 0.22 * tr);
      bowl(84, 226, 1, tr, GOLD); g.globalAlpha = tr; vase(138, 232, 0.8); g.globalAlpha = 1;
      // 赶路的人
      for (let n = 0; n < 30; n++) { const x0 = L + 30 + n * 41 + RND[n + 580][0] * 18, shade = Math.abs(x0 - 110) < 58, rest = shade ? tr : 0, x = x0, y = ry(x0) + (RND[n + 580][1] - 0.5) * 8 - (shade ? 6 * tr : 0), cool = Math.max(rest, 1 - hot); if (x0 > 250 && x0 < 316 && !(mn > 0.9 && Math.abs(x0 - 283) < 20)) continue; glow(x, y, 9, 9, RED, 0.5 * (1 - cool)); pt(x, y, 2.8, LAMP, 0.45 + 0.5 * cool, now + n); }
      if (mn > 0.5) pt(283, ry(283) - 6, 2.8, LAMP, 0.95 * ramp(mn, 0.5, 1), now);
    },
    // 25：搅牛奶的大罐：搅棍来回转，奶花溅起来；慢下来以后，一团金色的酥油浮到上面
    churn({ s, now }) {
      const spin = 1 - ramp(s, 3.4, 5.2), k = ramp(s, 2, 5), X = 200, w = Math.sin(now * 7) * spin;
      sky(0.9); hills(224, L, R, 0.4); ground(226);
      jar(74, 226, 30); jar(102, 226, 22); jar(330, 226, 26); jar(-120, 228, 30); jar(-150, 228, 22); jar(520, 228, 30); jar(-300, 228, 26); jar(680, 228, 28);
      const pot = () => { g.beginPath(); g.moveTo(X - 30, 136); g.lineTo(X + 30, 136); g.lineTo(X + 26, 146); g.bezierCurveTo(X + 66, 160, X + 56, 214, X + 22, 226); g.lineTo(X - 22, 226); g.bezierCurveTo(X - 56, 214, X - 66, 160, X - 26, 146); g.closePath(); };
      pot(); fill('#16213f');
      g.save(); pot(); g.clip(); g.fillStyle = 'rgba(226,234,250,0.3)'; g.fillRect(X - 70, 166, 140, 70); for (let n = 0; n < 4; n++) { ell(X + w * 5, 190 + n * 9, 30 - n * 4, 3.4, 0, 0.3 + w, Math.PI + 0.3 + w); ink(LAMP, 0.4 * spin + 0.12, 0.7); } g.restore();
      // 搅棍和棍脚的叶片
      seg(X + w * 1.5, 70, X, 212, PALE, 0.95, 2.6); for (const e of [-1, 1]) seg(X, 208, X + e * 15 * Math.cos(now * 7 * spin + (spin ? 0 : 0.6)), 208 + e * 2, PALE, 0.9, 2);
      ell(X, 166, 43, 6); ink(LAMP, 0.9, 1.1);
      for (let n = 0; n < 9; n++) { const t = mod(now * 1.3 + n / 9, 1), e = n % 2 ? 1 : -1; mote(X + e * (8 + n * 3 + t * 8), 164 - Math.sin(Math.PI * t) * (10 + (n % 3) * 6), 1.3, LAMP, 0.9 * spin * (1 - t)); }
      pot(); ink(GOLD, 0.95, 1.4); for (const y of [152, 158]) { g.beginPath(); g.ellipse(X, y, y === 152 ? 33 : 40, 3, 0, 0, Math.PI); ink(GOLD, 0.5, 0.7); }
      // 绳子：绕在棍上，两头一拉一放
      for (let n = 0; n < 4; n++) { ell(X + w, 100 + n * 5, 4.4, 1.8); ink(GOLD, 0.95, 1.1); }
      for (const e of [-1, 1]) { const ex = X + e * 58, ey = 150 + e * w * 9; path(curve(X + e * 4, 108, X + e * 56, 100, ex, ey, 12)); ink(GOLD, 0.9, 1.3); ring(ex, ey + 4, 4, GOLD, 0.95, 1.4); }
      // 酥油
      { const y = lerp(204, 160, k), x = X + 17; glow(x, y - 2, 34 * k, 26 * k, GOLD, 0.6 * k); ell(x, y, 13 * (0.4 + 0.6 * k), 8 * (0.4 + 0.6 * k)); fill(`rgba(255,226,158,${k})`); ink(GOLD, k, 1.1); ell(x - 3, y - 2, 5 * k, 2.4 * k, 0, Math.PI, TAU); ink('255,248,220', 0.8 * k, 0.8); for (let n = 0; n < 9; n++) { const t = Math.PI + (n / 8) * Math.PI, r = 24 + 3 * Math.sin(now * 2 + n); seg(x + Math.cos(t) * 17, y + Math.sin(t) * 12, x + Math.cos(t) * r, y + Math.sin(t) * r * 0.8, GOLD, 0.6 * ramp(k, 0.8, 1), 0.9); } }
    },
    // 26–27：一长排摆好的吃的。又饿又累的一队人从左边走来，一个个坐下；最后高处的光在场，天神（白）、阿修罗（橘黄）和四面的人都来了
    feast({ now, p }) {
      const cm = p.come, al = p.all, X = 200, Y = 208;
      sky(1); host(now, 30, al, 0);
      hills(198, L, R, 0.5); ground(200);
      // 路：从左边远处过来
      { const P = curve(L, 204, -160, 206, 60, 216, 24); g.setLineDash?.([5, 4]); path(P); ink(PALE, 0.5, 0.9); path(P.map(([x, y]) => [x, y + 7 + (x - L) * 0.012])); ink(PALE, 0.5, 0.9); g.setLineDash?.([]); }
      // 席：一长条垫子，上面一碗碗满的
      seg(L, 236, R, 236, GOLD, 0.8, 1.2); seg(L, 250, R, 250, GOLD, 0.6, 1); for (let x = L + 6; x < R; x += 22) seg(x, 236, x - 3, 250, GOLD, 0.18, 0.6);
      for (let n = 0; n < 50; n++) { const x = L + 16 + n * 25; if (n % 4 === 2) { g.globalAlpha = 0.95; jar(x, 248, 14); g.globalAlpha = 1; } else if (n % 4 === 0) { ell(x, 246, 8, 5.5, 0, Math.PI, TAU); fill(`rgba(${FOOD},0.9)`); ink(GOLD, 0.8, 0.8); seg(x - 10, 246, x + 10, 246, GOLD, 0.9, 1.1); } else bowl(x, 243, 0.95, 1, GOLD); }
      // 走生死路的一大队人
      for (let n = 0; n < 22; n++) { const seat = n < 16 ? 200 + (n % 2 ? 1 : -1) * (26 + Math.floor(n / 2) * 25) : (n % 2 ? 420 + (n - 16) * 22 : -20 - (n - 16) * 22), q = ramp(cm * 1.5 - n * 0.022, 0, 1), x = lerp(-70 - n * 27, seat, q), y = lerp(210 + (n % 3) * 3, 226, q); glow(x, y, 9, 9, RED, 0.5 * (1 - q)); pt(x, y, 3, LAMP, 0.5 + 0.45 * q, now + n); ring(x, y, 6, GOLD, 0.6 * q * al, 0.8); }
      // 请来的全世界：天神从上面下来，阿修罗和别的人从两边来
      if (al > 0.01) for (let n = 0; n < 26; n++) { const a = RND[n + 620], god = n % 3 === 0, asura = n % 3 === 1, sx = L + 20 + n * 47 + a[0] * 20, q = ramp(al * 1.5 - a[1] * 0.5, 0, 1), x0 = god ? sx : sx < 200 ? sx - 120 : sx + 120, y0 = god ? 70 + a[2] * 30 : 214, x = lerp(x0, sx, q), y = lerp(y0, 221 - (n % 2) * 9, q), c = god ? WHITE : asura ? SAFF : LAMP; if (god) seg(x, y - 6, x, y - 6 - 30 * q * (1 - q) * 4, WHITE, 0.4 * al, 0.7); pt(x, y, god ? 3.2 : 2.9, c, 0.95 * cl(al * 2), now + n); ring(x, y, 6, GOLD, 0.6 * q, 0.8); }
      for (let n = -3; n <= 3; n++) thread(200 + n * 62, 38 + n * n * 1.5, X + n * 4, Y - 8, al * 1.2, WHITE, 0.4, 0.8, -8);
      shout(X, Y, 0.5 + 0.5 * al, 60 + 60 * al); glow(X, Y, 24 + 16 * al, 24 + 16 * al, GOLD, 0.35);
      me(X, Y, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
