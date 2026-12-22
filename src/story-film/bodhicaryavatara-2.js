// 《入菩萨行论》第 2 品（供养与忏悔）的画面。没有情节：前一半画颂里一样样数出来的供品（宝山、莲湖、浴室、灯、宫殿、宝伞），
// 后一半画他坦白时自己举的东西（霹雳、花掉的寿命、病床、四方、金刚杵、医生、悬崖、独自上路）。
// 光的说法和第 1 品一样，写在 bodhicaryavatara-kit.js 开头：寂天 = 小金光，如来 = 高处或莲座上没有样子的白光，菩萨 = 小金光，
// 众生 = 蓝白，恶事和阎魔的差役 = 红，喜欢的人 = 橙，讨厌的人 = 淡紫。佛像只画成龛里的一团光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LAND, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '他现在供养三样', set: 'three', dur: 6.5, p: {} },
  { at: '宝石构成的山', set: 'world', dur: 7, p: { land: 1 } },
  { at: '装点着莲花的湖', set: 'world', dur: 6.5, p: { land: 1, lake: 1 } },
  { at: '他都用心', set: 'world', dur: 7, p: { land: 1, lake: 1, take: 1 } },
  { at: '毫无保留地献给', set: 'self', dur: 7, p: {} },
  { at: '柱子镶着宝石', set: 'bath', dur: 6.5, p: { hall: 1 } },
  { at: '大宝石做的瓶子', set: 'bath', dur: 6.5, p: { hall: 1, wash: 1 } },
  { at: '擦干身体', set: 'bath', dur: 6.5, p: { hall: 1, wash: 0, dress: 1 } },
  { at: '编得好看的花环', set: 'altar', dur: 7, p: {} },
  { at: '一排排安放在金莲花上', set: 'lamps', dur: 7, p: {} },
  { at: '多得像云一样的宫殿', set: 'palace', dur: 7.5, p: {} },
  { at: '像雨一样', set: 'rain', dur: 7.5, p: {} },
  { at: '那么多次的跪拜', set: 'bows', dur: 7, p: {} },
  { at: '坐上觉悟的座位为止', set: 'refuge', dur: 7, p: {} },
  { at: '合起双掌，向住在', set: 'heap', dur: 7, p: { tell: 1 } },
  { at: '一件不留', set: 'heap', dur: 7, p: { tell: 1, open: 1 } },
  { at: '大霹雳', set: 'bolt', dur: 6.5, p: {} },
  { at: '他喜欢的人和他讨厌的人', set: 'dear', dur: 7, p: { deed: 1 } },
  { at: '还可怕地摆在他面前', set: 'dear', dur: 7, p: { deed: 1, gone: 1 } },
  { at: '没有一点进账', set: 'spend', dur: 7.5, p: {} },
  { at: '身边围着亲人', set: 'bed', dur: 7, p: {} },
  { at: '向四面八方寻找救护', set: 'dark', dur: 6.5, p: { look: 1 } },
  { at: '就在今天，我皈依', set: 'dark', dur: 6.5, p: { look: 1, refuge: 1 } },
  { at: '把自己交给普贤', set: 'dark', dur: 6.5, p: { look: 1, refuge: 1, cry: 1 } },
  { at: '四散奔逃', set: 'dark', dur: 7, p: { look: 1, refuge: 1, cry: 1, vajra: 1 } },
  { at: '无所不知的医生', set: 'doctor', dur: 7.5, p: {} },
  { at: '站得格外小心', set: 'cliff', dur: 7.5, p: {} },
  { at: '独自一人不知去往哪里', set: 'alone', dur: 7.5, p: {} },
  { at: '一次又一次地跪拜', set: 'last', dur: 7, p: { bow: 1 } },
  { at: '我再也不做了', set: 'last', dur: 7.5, p: { bow: 1, vow: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { world: { land: 0, lake: 0, take: 0 }, bath: { hall: 0, wash: 0, dress: 0 }, heap: { tell: 0, open: 0 }, dear: { deed: 0, gone: 0 }, dark: { look: 0, refuge: 0, cry: 0, vajra: 0 }, last: { bow: 0, vow: 0 } });

const RND = (() => { const r = seeded(977); return Array.from({ length: 500 }, () => [r(), r(), r(), r()]); })();
/** 散在地上的一大片点：[x, 远近 0–1, 先后] */
const FIELD = (() => { const r = seeded(389), out = []; for (let t = 0; t < 9000 && out.length < 170; t++) { const u = r(), x = L + r() * (R - L); if (out.every(([a, b]) => Math.hypot(a - x, (b - u) * 200) > 24)) out.push([x, u, r()]); } return out.sort((a, b) => a[1] - b[1]); })();
/** 二十四件恶事：原先藏在左边那一堆里（hx, hy），说出来以后一件件摆到右边亮处（tx, ty） */
const PIECES = Array.from({ length: 24 }, (_, n) => { const a = RND[n + 200], t = a[0] * 2 - 1; return { hx: 92 + t * 44, hy: 219 - a[1] * 38 * (1 - t * t), tx: 236 + (n % 8) * 18 + Math.floor(n / 8) * 7, ty: 229 + Math.floor(n / 8) * 11 }; });
/** 一摞摞钱：[第几摞, 第几层]，排在前面的先花掉（先花最上面的） */
const COINS = (() => { const H = [6, 5, 7, 4, 6, 3, 3], out = []; H.forEach((h, i) => { for (let l = 0; l < h; l++) out.push([i, l, RND[i * 9 + l + 300][0]]); }); return out.sort((a, b) => b[1] - a[1] || a[2] - b[2]); })();
const FLOWERS = ['240,130,110', '120,150,240', WHITE]; // 曼陀罗、青莲、茉莉

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, moon, palm, path, rage, ring, seg, shout, sky } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, lotus, seat, book, stupa, knot, bloom } = tools(K);
  const bz = (x0, y0, cx, cy, x1, y1, t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
  /** 高处一排如来的光；kids：下面一排小金光是他们的孩子（菩萨） */
  const host = (now, y = 46, a = 1, kids = 1) => { if (a <= 0.01) return; for (let n = -6; n <= 6; n++) high(200 + n * 62, y + n * n * 1.5, 4.2, a, now, n); if (kids > 0.01) for (let n = -6; n <= 5; n++) pt(231 + n * 62, y + 44 + (n + 0.5) ** 2 * 1.3, 2.7, GOLD, 0.92 * a * kids, now + n); };
  const crowd = (y0, y1, f, skip = () => false) => FIELD.forEach(([x, u, q], n) => { const y = lerp(y0, y1, u); if (!skip(x, y)) f(x, y, lerp(1.6, 3.3, u), n, q); });
  /** 合掌：光上面一个收拢的尖 */
  const palms = (x, y, a = 1) => { seg(x - 3, y - 7, x, y - 15, GOLD, 0.95 * a, 1.2); seg(x + 3, y - 7, x, y - 15, GOLD, 0.95 * a, 1.2); };
  /** 弯下去的背：光上面一道弧 */
  const bent = (x, y, r, c, a) => { if (a <= 0.01) return; g.beginPath(); g.arc(x, y + r * 0.6, r * 2.4, Math.PI * 1.15, Math.PI * 1.85); ink(c, a, 0.5 + r * 0.14); };
  /** 结着果、压弯了枝的树；也用来画如意树（c 换成金色，果换成宝石） */
  const tree = (x, y, k, c, a, gems) => at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; g.beginPath(); g.moveTo(-3.4, 0); g.quadraticCurveTo(-2, -24, 0, -42); g.quadraticCurveTo(2, -24, 4, 0); g.closePath(); fill(gems ? '#3b3014' : '#1d3040'); ink(c, 0.85, 1); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, tier = n >> 1, len = 22 + tier * 8, y0 = -42 + tier * 8, pts = curve(0, y0, e * len * 0.7, y0 - 17, e * len, y0 + 11 + tier * 3, 10); path(pts); ink(c, 0.9, 1); for (const m of [4, 6, 8, 10]) { const [fx, fy] = pts[m]; if (gems) jewel(fx, fy + 4, 2.4, (m + n) % 4 ? GOLD : AQUA, 1); else { ell(fx - e * 1.5, fy - 2, 3.4, 1.6, e * 0.7); ink(LEAF, 0.6, 0.6); mote(fx, fy + 2.6, 1.9, FOOD, 0.95); } } } g.globalAlpha = 1; });
  /** 宝瓶：底在原点，口朝上；肚子上镶一颗宝石 */
  const vase = (k) => { g.beginPath(); g.moveTo(-4.4 * k, -22 * k); g.lineTo(4.4 * k, -22 * k); g.lineTo(2 * k, -19.5 * k); g.lineTo(2 * k, -15 * k); g.bezierCurveTo(11 * k, -14 * k, 10 * k, -3 * k, 3 * k, -2 * k); g.lineTo(5 * k, 0); g.lineTo(-5 * k, 0); g.lineTo(-3 * k, -2 * k); g.bezierCurveTo(-10 * k, -3 * k, -11 * k, -14 * k, -2 * k, -15 * k); g.lineTo(-2 * k, -19.5 * k); g.closePath(); fill('#2c3160'); ink(GOLD, 0.95, 1.1); seg(-2 * k, -15 * k, 2 * k, -15 * k, GOLD, 0.8, 0.7); seg(-7.4 * k, -11 * k, 7.4 * k, -11 * k, GOLD, 0.5, 0.6); jewel(0, -6.4 * k, 2.8 * k, AQUA, 1); };
  /** 水鸟：头朝 e 那一边 */
  const goose = (x, y, k, e, a) => at(x, y, 0, () => { g.scale(k * e, k); g.globalAlpha = a; ell(0, 0, 8, 3.4); fill('#cfd9f0'); ink(LAMP, 0.95, 0.8); g.beginPath(); g.moveTo(5.5, -1); g.quadraticCurveTo(12, -2, 9.6, -10); g.quadraticCurveTo(9.2, -13.4, 12.4, -13); ink('232,240,255', 1, 1.7); seg(12.4, -13, 15.4, -12.2, ORA, 1, 1.2); path([[-7.4, -1], [-12, -4.4], [-6, -3]]); ink(LAMP, 0.9, 0.8); g.globalAlpha = 1; });
  /** 金刚杵：中间一颗珠，两头各五股收成尖（看得见三股） */
  const vajra = (x, y, k, a, now) => { if (a <= 0.01) return; at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; glow(0, 0, 64, 74, GOLD, 0.55); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + now * 0.1, q = 4 * Math.sin(now * 2 + n); seg(Math.cos(t) * 22, Math.sin(t) * 38, Math.cos(t) * (31 + q), Math.sin(t) * (50 + q), GOLD, 0.6, 0.9); } for (const e of [-1, 1]) { for (const q of [-1, -0.5, 0, 0.5, 1]) { g.beginPath(); g.moveTo(q * 3, e * 6.4); g.bezierCurveTo(q * 19, e * 8, q * 15, e * 25, 0, e * 31); ink('255,232,170', 1, q ? 1.5 : 2.6); } seg(-6, e * 6.4, 6, e * 6.4, '255,232,170', 1, 1.6); seg(0, e * 31, 0, e * 35, '255,232,170', 1, 1.6); } ell(0, 0, 4.2, 4.2); fill(`rgba(${GOLD},1)`); ink('255,236,180', 1, 1); g.globalAlpha = 1; }); };
  /** 阎魔的差役：不画样子，一团带尖刺的红光。trail：逃的时候身后拖的线，朝 (cx, cy) */
  const fiend = (x, y, r, a, now, n, trail = 0, cx = 0, cy = 0) => { if (a <= 0.01) return; if (trail > 0.02) { const d = Math.hypot(cx - x, cy - y) || 1; for (const o of [-3, 0, 3]) seg(x + ((cx - x) / d) * 8, y + ((cy - y) / d) * 8 + o, x + ((cx - x) / d) * (8 + 26 * trail), y + ((cy - y) / d) * (8 + 26 * trail) + o, RED, 0.5 * a * trail, 0.9); } glow(x, y, r * 2.6, r * 2.6, RED, 0.5 * a); const pts = []; for (let m = 0; m < 14; m++) { const t = (m / 14) * TAU + now * 0.5 + n, q = m % 2 ? r * 0.62 : r * (1.15 + 0.14 * Math.sin(now * 4 + m + n)); pts.push([x + Math.cos(t) * q, y + Math.sin(t) * q]); } path(pts); g.closePath(); fill(`rgba(46,12,18,${cl(a)})`); ink(RED, a, 1.1); mote(x, y, r * 0.3, RED, a); };

  /** 最后的坦白用的一场：左边盖着的一堆恶事，一件件搬到右边、摆在上面照下来的光里。bow 一次次跪拜，vow 划一道线：再也不做 */
  const court = (now, { tell, open, bow = 0, vow = 0 }) => {
    const X = lerp(200, 172, vow), Y = 204 + 9 * bow * (1 - 0.6 * vow), q = (n) => (n < 9 ? ramp(tell * 1.9 - n * 0.1, 0, 1) : ramp(open * 2.5 - (n - 9) * 0.1, 0, 1));
    sky(0.75); host(now, 44); hills(220, L, R, 0.5); ground(222);
    // 上面照下来的光，落在摆出来的恶事上
    if (open > 0.01) { path([[194, 60], [206, 60], [392, 270], [218, 270]]); g.closePath(); const gr = g.createLinearGradient(0, 60, 0, 262); gr.addColorStop(0, `rgba(${WHITE},${0.05 * open})`); gr.addColorStop(1, `rgba(${WHITE},${0.26 * open})`); g.fillStyle = gr; g.fill(); seg(200, 60, 218, 262, WHITE, 0.3 * open, 0.6); seg(200, 60, 388, 262, WHITE, 0.3 * open, 0.6); }
    // 原先盖着的那一堆：搬走多少，矮多少
    const rem = 1 - PIECES.reduce((s0, _, n) => s0 + q(n), 0) / PIECES.length, mound = []; for (let t = -1; t <= 1.001; t += 0.08) mound.push([92 + t * 54, 222 - (8 + 40 * rem) * cl(1 - t * t) ** 0.7]);
    path(mound); g.closePath(); fill('#150f1c'); g.setLineDash?.([4, 3]); path(mound); ink(PALE, 0.55, 1); g.setLineDash?.([]);
    PIECES.forEach((pc, n) => { const k = q(n), [x, y] = bz(pc.hx, pc.hy, (pc.hx + pc.tx) / 2, 138, pc.tx, pc.ty, k); knot(x, y, 3.8, (0.4 + 0.6 * k) * (1 - 0.5 * vow), now, n); });
    if (vow > 0.01) { // 划在地上的一道线：这样的事留在那一边
      for (const [w, a] of [[8, 0.2], [2, 1]]) { seg(216, 223, lerp(216, 203, cl(vow * 1.3)), lerp(223, 262, cl(vow * 1.3)), GOLD, a * vow, w); } seg(221, 223, lerp(221, 210, cl(vow * 1.3)), lerp(223, 262, cl(vow * 1.3)), GOLD, 0.6 * vow, 0.8);
      for (let n = -2; n <= 2; n++) thread(200 + n * 62, 52 + n * n * 1.5, X + n * 5, Y - 16, vow * 1.2, WHITE, 0.5, 0.9, -8);
      ring(X, Y, 10, GOLD, 0.6 * vow, 1);
    }
    // 他：合着掌；被后悔煎熬（红刺），说完了才退下去
    ell(X, 218, 18, 3.6); fill('#1a2747'); ink(GOLD, 0.6, 0.8);
    rage(X, Y, 0.75 * tell * (1 - vow) * (1 - 0.5 * bow));
    for (let m = 1; m <= 3; m++) { pt(X, Y - m * 10 * bow, 4.2, GOLD, 0.62 * bow * (1 - m * 0.24) * (1 - 0.7 * vow), now); bent(X, Y - m * 10 * bow, 4.2, GOLD, 0.7 * bow * (1 - m * 0.24) * (1 - 0.7 * vow)); }
    for (let n = 0; n < 2; n++) { const t = mod(now * 0.4 + n / 2, 1); g.beginPath(); g.ellipse(X, 219, 10 + t * 22, 2 + t * 4, 0, 0, TAU); ink(GOLD, 0.5 * bow * (1 - t), 0.8); }
    thread(X, Y - 15, 200, 56, 1, GOLD, 0.28, 0.7, 0);
    pt(X, Y, 4.6, GOLD, 1, now); bent(X, Y, 4.6, GOLD, 0.9 * bow); palms(X, Y, 1 - 0.4 * bow);
  };

  return {
    // 1：他要供养的三样：高处的光（如来）、一叠贝叶（法）、像海一样排开的小金光（菩萨）；心宝还只是一个轮廓
    three({ s, now }) {
      const k = ramp(s, 0.8, 3.8), fl = ramp(s, 3, 5.4);
      sky(1); hills(222, L, R, 0.6); ground(224);
      host(now, 36, 1, 0);
      for (let r = 0; r < 3; r++) for (let x = L + 6 - r * 8; x < R; x += 17) { if (x > 40 && x < 228) continue; pt(x, 142 + r * 15 + Math.sin(x * 0.045 + r * 1.3 + now * 0.6) * 5, 2.5 - r * 0.2, GOLD, 0.9 - r * 0.13, now + x); }
      g.beginPath(); g.rect(72, 196, 48, 28); fill(WALL); ink(PALE, 0.85, 1.1); for (let x = 79; x < 118; x += 8) seg(x, 200, x, 221, PALE, 0.18, 0.5); seg(68, 196, 124, 196, PALE, 0.9, 1.4);
      book(96, 196, 1.3);
      // 心宝：还没得到，只是一个淡淡的轮廓
      { const P = [[-10, -11], [10, -11], [17, -2], [0, 17], [-17, -2]].map(([x, y]) => [200 + x, 126 + y]); g.setLineDash?.([3, 3]); path(P); g.closePath(); ink(GOLD, 0.85, 1.1); seg(183, 124, 217, 124, GOLD, 0.5, 0.7); g.setLineDash?.([]); glow(200, 128, 26, 26, GOLD, 0.16 + 0.1 * Math.sin(now * 1.4)); }
      const T = [curve(200, 206, 200, 160, 200, 146, 6), curve(200, 206, 150, 160, 104, 168, 18), curve(200, 206, 236, 166, 262, 150, 18), curve(200, 110, 200, 80, 200, 46, 10)];
      T.forEach((pts, n) => { path(part(pts, k * 1.2 - (n === 3 ? 0.2 : 0))); ink(GOLD, 0.55, 1); flowing(pts, now, '255,240,196', fl, 1.4, 2, 0.3, n * 0.2); });
      ell(200, 219, 20, 4); fill('#1a2747'); ink(GOLD, 0.6, 0.9);
      pt(200, 210, 4.6, GOLD, 1, now); palms(200, 210, k);
    },
    // 2–4：他在心里一样样数：宝山、树林、藤、果树、清水；再是如意树、莲湖和水鸟、不种自长的庄稼；最后全都用心拿来，往上献
    world({ now, p }) {
      const on = (i) => 0.26 + 0.74 * ramp(p.land * 1.5 - i * 0.12, 0, 0.35), lk = p.lake, tk = p.take;
      sky(1); host(now, 30, tk, 0); hills(190, L, R, 0.45);
      // 天界的香：从高处飘着的几缕
      if (lk > 0.01) for (let n = 0; n < 9; n++) { const x0 = L + 70 + n * 148, pts = []; for (let m = 0; m <= 16; m++) pts.push([x0 + Math.sin(m * 0.5 + now * 0.8 + n * 2) * (3 + m * 0.5), 112 - m * 5.4]); path(pts); ink(PALE, 0.34 * lk, 0.8); }
      // 宝石构成的山
      for (const [x0, k] of [[30, 1], [-350, 0.8], [566, 0.85]]) at(x0, 191, 0, () => { g.scale(k, k); g.globalAlpha = on(4); const M = [[0, 0], [38, -66], [60, -44], [98, -98], [134, -40], [154, -58], [192, 0]]; path(M); g.closePath(); fill('#1b2852'); ink(GOLD, 0.9, 1.2); for (const [a, bx, by] of [[1, 26, 0], [1, 54, 0], [3, 76, 0], [3, 98, -34], [3, 122, 0], [5, 146, 0], [5, 172, 0]]) seg(M[a][0], M[a][1], bx, by, GOLD, 0.4, 0.6); seg(60, -44, 98, -34, GOLD, 0.4, 0.6); seg(98, -34, 134, -40, GOLD, 0.4, 0.6); seg(38, -66, 44, -26, GOLD, 0.3, 0.5); seg(44, -26, 76, 0, GOLD, 0.3, 0.5); seg(98, -98, 84, -60, GOLD, 0.3, 0.5); seg(84, -60, 112, -62, GOLD, 0.3, 0.5); seg(112, -62, 98, -98, GOLD, 0.3, 0.5); seg(154, -58, 150, -24, GOLD, 0.3, 0.5); seg(150, -24, 122, 0, GOLD, 0.3, 0.5); for (let n = 0; n < 10; n++) { const x = 22 + RND[n][0] * 150, y = -6 - RND[n][1] * 44 * cl(1 - Math.abs(x - 96) / 110); mote(x, y, 1.2 + 0.5 * Math.sin(now * 2.4 + n * 2), n % 2 ? WHITE : AQUA, 0.9); } g.globalAlpha = 1; });
      // 僻静的树林
      g.globalAlpha = on(5); for (let n = 0; n < 40; n++) { const x = L + 14 + n * 31 + RND[n + 20][0] * 14, h = 22 + RND[n + 20][1] * 18; if (x > 14 && x < 240) continue; seg(x, 192, x, 192 - h * 0.5, PALE, 0.6, 0.9); ell(x, 192 - h * 0.78, h * 0.34, h * 0.44); fill('#16283f'); ink(LEAF, 0.75, 0.8); g.beginPath(); g.ellipse(x, 192 - h * 0.74, h * 0.2, h * 0.28, 0, Math.PI * 1.1, Math.PI * 1.9); ink(LEAF, 0.35, 0.6); } g.globalAlpha = 1;
      ground(192);
      // 地上的花、药草
      for (let n = 0; n < 60; n++) { const x = L + 10 + n * 20.6 + RND[n + 100][0] * 12, y = 204 + RND[n + 100][1] * 58, herb = n % 3 === 0; if (Math.hypot((x - 200) / 100, (y - 240) / 22) < 1 || Math.hypot(x - 200, y - 208) < 18) continue; g.globalAlpha = on(herb ? 1 : 0); if (herb) for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2, y - 6, x + e * 5.5, y - 9.5); ink(LEAF, 0.85, 0.8); } else { const h = 6 + RND[n + 100][2] * 6; seg(x, y, x, y - h, LEAF, 0.8, 0.8); bloom(x, y - h, 1.9, n % 2 ? PINK : WHITE, 1, n); } } g.globalAlpha = 1;
      // 珍宝
      [[290, 212], [306, 206], [356, 208], [372, 216], [-70, 212], [-210, 216], [486, 212], [628, 214], [28, 208]].forEach(([x, y], n) => jewel(x, y, 4.2, n % 3 ? (n % 2 ? AQUA : GOLD) : PINK, on(2)));
      // 结满果、压弯了枝的树；开满花的藤
      tree(68, 226, 1.1, LEAF, on(7)); tree(-250, 222, 0.9, LEAF, on(7)); tree(520, 224, 0.95, LEAF, on(7));
      for (const x0 of [332, -130, 690]) at(x0, 226, 0, () => { g.globalAlpha = on(6); path(curve(-24, 0, -28, -54, 0, -62, 12)); ink(PALE, 0.75, 1.4); path(curve(0, -62, 28, -54, 26, 0, 12)); ink(PALE, 0.75, 1.4); for (let n = 0; n < 8; n++) { const x = -21 + n * 6, top = -62 + Math.abs(n - 3.5) ** 1.7 * 2.6, len = 16 + RND[n + 60][0] * 18, sw = Math.sin(now * 0.9 + n) * 1.6; g.beginPath(); g.moveTo(x, top); g.quadraticCurveTo(x + 3, top + len * 0.5, x + sw, top + len); ink(LEAF, 0.8, 0.8); for (let m = 1; m <= 3; m++) bloom(x + sw * (m / 3) + (m % 2 ? 1.6 : -1.2), top + (len * m) / 3, 1.5, (n + m) % 2 ? PINK : WHITE, 1, n + m); } g.globalAlpha = 1; });
      // 清澈的水；后来是开着莲花、有水鸟叫的湖
      g.globalAlpha = on(3); ell(200, 240, 92, 14); fill('#17335f'); ink(LAMP, 0.85, 1.1); for (let n = 0; n < 4; n++) { const t = mod(now * 0.2 + n / 4, 1); g.beginPath(); g.ellipse(200 + (n - 1.5) * 34, 240 + (n % 2 ? 3 : -2), 8 + t * 16, 1.5 + t * 2.4, 0, 0, TAU); ink(LAMP, 0.5 * (1 - t), 0.6); } g.globalAlpha = 1;
      if (lk > 0.01) {
        for (let n = 0; n < 8; n++) { const x = 126 + n * 21 + (n % 2) * 4, y = 240 + (n % 3 - 1) * 5; if (n === 2 || n === 5) continue; ell(x + 6, y + 2, 5 * lk, 1.6 * lk); fill('#1d4038'); ink(LEAF, 0.7 * lk, 0.6); lotus(x, y + 1, 0.3 * lk, PINK, '#4a2a48'); mote(x, y - 3 * lk, 1 * lk, GOLD, lk); }
        goose(170, 238, 1.15, 1, lk); goose(238, 244, 1.3, -1, lk);
        for (const [x, y, e] of [[185, 222, 1], [221, 226, -1]]) for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); g.beginPath(); g.arc(x, y, 4 + t * 15, e > 0 ? -1.1 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 1.1); ink(LAMP, 0.75 * lk * (1 - t), 0.9); }
        // 如意树和宝石做的树
        glow(268, 150, 46 * lk, 50 * lk, GOLD, 0.3 * lk); tree(268, 204, 1.05, GOLD, lk, true); tree(-60, 204, 0.8, GOLD, lk, true); tree(610, 206, 0.85, GOLD, lk, true);
        // 不用耕种、自己长出来的庄稼
        for (const x0 of [120, -330, 420]) for (let n = 0; n < 11; n++) { const x = x0 + n * 5.4 + (n % 2) * 2, y = 216 + (n % 3) * 4, h = 16 + (n % 4) * 2, sw = Math.sin(now * 1.1 + n) * 1.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + sw * 0.4, y - h * 0.6, x + sw, y - h); g.quadraticCurveTo(x + 4 + sw, y - h - 3, x + 6 + sw, y - h + 4); ink(FOOD, 0.9 * lk, 0.9); for (let m = 0; m < 3; m++) mote(x + 3.4 + sw + m * 1.2, y - h - 1 + m * 1.7, 0.9, FOOD, lk); }
      }
      // 用心拿来：每一样都有一道光到他这里，再从他往上
      if (tk > 0.01) {
        [[68, 186], [332, 176], [268, 152], [128, 120], [146, 208], [160, 238], [240, 240], [298, 208], [364, 210], [34, 226], [378, 236], [316, 150], [86, 150]].forEach(([ax, ay], n) => { const pts = curve(ax, ay, (ax + 200) / 2, Math.min(ay, 204) - 20, 200, 203, 18), q = tk * 1.6 - n * 0.04; path(part(pts, q)); ink(GOLD, 0.42, 0.7); flowing(pts, now, '255,240,196', cl(q), 1.4, 2, 0.3, n * 0.13); });
        for (let n = -3; n <= 3; n++) { const pts = curve(200, 198, 200 + n * 26, 120, 200 + n * 62, 38 + n * n * 1.5, 18), q = tk * 1.6 - 0.5; path(part(pts, q)); ink(GOLD, 0.5, 0.9); flowing(pts, now, '255,240,196', cl(q), 1.5, 3, 0.26, n * 0.11 + 0.5); }
        glow(200, 204, 30 * tk, 30 * tk, GOLD, 0.4 * tk);
      }
      ell(200, 213, 15, 3.6); fill('#1a2747'); ink(GOLD, 0.6, 0.8); pt(200, 205, 4.4, GOLD, 1, now);
    },
    // 5：他把自己也献上：自己那点光升上去，上面垂下来的光把他托住；从前的恶留在地上
    self({ s, now }) {
      const rise = ramp(s, 0.8, 3.4), take = ramp(s, 2.4, 4.6), serve = ramp(s, 4.4, 6.4), y = lerp(208, 134, rise);
      sky(1); host(now, 44); hills(222, L, R, 0.6); ground(224);
      crowd(232, 266, (x, yy, r, n) => { const near = Math.abs(x - 200) < 200 && n % 2 === 0; if (near) thread(200, y + 5, x, yy - 3, serve * 1.4 - Math.abs(x - 200) / 500, GOLD, 0.34, 0.7, 8); pt(x, yy, r, LAMP, 0.55 + (near ? 0.35 * serve : 0), now); }, (x, yy) => Math.abs(x - 200) < 30 && yy < 246);
      ell(200, 220, 20, 4); fill('#1a2747'); ink(GOLD, 0.5, 0.8);
      for (let m = 0; m < 5; m++) seg(200, 206 - m * 5 * rise, 200, 204 - m * 5 * rise, RED, 0.5 * rise * (1 - m * 0.18), 0.8);
      knot(200, 214, 5, 0.9 * rise, now, 1);
      for (let n = -2; n <= 2; n++) thread(200 + n * 62, 52 + n * n * 1.5, 200 + n * 10, y + 13 - Math.abs(n) * 5, take * 1.2, WHITE, 0.6, 0.9, -8);
      g.beginPath(); g.ellipse(200, y + 3, 23, 13, 0, 0.12, Math.PI - 0.12); ink(WHITE, 0.9 * take, 1.7); g.beginPath(); g.ellipse(200, y + 5, 17, 9, 0, 0.3, Math.PI - 0.3); ink(WHITE, 0.4 * take, 0.8);
      ring(200, y, 11, WHITE, 0.55 * take, 0.9);
      glow(200, y, 30, 30, GOLD, 0.4); pt(200, y, 4.8, GOLD, 1, now);
    },
    // 6–8：浴室：宝石柱、缀珍珠的帷幔、水晶地面；宝瓶里的香水和花浇下来；擦干，献袈裟，给菩萨披上天衣和饰物
    bath({ now, p }) {
      const H = p.hall, up = ramp(H, 0, 0.6), can = ramp(H, 0.45, 1), w = p.wash, d = p.dress, TOP = 190 - 136 * up;
      sky(0.6);
      g.fillStyle = '#14254b'; g.fillRect(L, 190, R - L, 400); seg(L, 190, R, 190, LAMP, 0.75, 1.1);
      for (let n = 1; n < 7; n++) seg(L, 190 + n * n * 2.5, R, 190 + n * n * 2.5, LAMP, 0.28, 0.6);
      for (let n = -32; n <= 32; n++) seg(200 + n * 22, 190, 200 + n * 62, 292, LAMP, 0.2, 0.5);
      for (let n = 0; n < 46; n++) mote(L + RND[n][0] * (R - L), 196 + RND[n][1] * 70, 0.9 + 0.4 * Math.sin(now * 2 + n), WHITE, H * (0.45 + 0.4 * Math.sin(now * 1.7 + n * 2)));
      // 香气
      for (let n = 0; n < 8; n++) { const x0 = L + 90 + n * 160, pts = []; for (let m = 0; m <= 14; m++) pts.push([x0 + Math.sin(m * 0.55 + now * 0.9 + n * 2) * (2 + m * 0.5), 186 - m * 6]); path(pts); ink(PALE, 0.26 * H, 0.8); }
      // 帷幔和珍珠
      if (can > 0.01) for (let x0 = 200 - 88 * 8; x0 < R; x0 += 88) { for (const [sag, a] of [[30, 0.85], [17, 0.4]]) { const pts = curve(x0, TOP - 4, x0 + 44, TOP - 4 + sag * 1.7, x0 + 88, TOP - 4, 16); path(part(pts, can * 1.2)); ink(LAMP, a * can, 1); if (sag > 20) pts.forEach(([x, y], m) => { if (m % 2 === 0 && m / 16 < can * 1.2) mote(x, y + 2.2, 1.15, WHITE, 0.95 * can); }); } seg(x0 + 44, TOP + 22, x0 + 44, TOP + 30, WHITE, 0.7 * ramp(can, 0.6, 1), 0.7); mote(x0 + 44, TOP + 32, 1.9, WHITE, ramp(can, 0.6, 1)); }
      // 镶着宝石的柱子
      for (let m = 1; m <= 8; m++) for (const e of [-1, 1]) { const x = 200 + e * m * 88; g.beginPath(); g.rect(x - 6, TOP, 12, 190 - TOP + 0.01); fill('#1b2a52'); ink(GOLD, 0.85, 1); g.beginPath(); g.rect(x - 9, 186, 18, 6); fill('#22345c'); ink(GOLD, 0.9, 1); g.beginPath(); g.rect(x - 9, TOP - 6, 18, 6); fill('#22345c'); ink(GOLD, 0.9 * up, 1); for (let q = 1; q <= 4; q++) { const gy = lerp(190, TOP, q / 5) + 2, c = [AQUA, PINK, '255,232,170'][(q + m) % 3]; glow(x, gy, 9, 9, c, 0.5 * up * (0.7 + 0.3 * Math.sin(now * 2.2 + q + m))); jewel(x, gy, 3.4, c, up); } }
      seg(L, TOP - 6, R, TOP - 6, GOLD, 0.8 * up, 1.6);
      // 三位如来在莲座上，四位菩萨在两旁
      const T = [[156, 218, 1], [200, 210, 1.08], [244, 218, 1]], B = [[56, 214], [86, 230], [314, 230], [344, 214]];
      const pour = (x, ly, k, n) => { if (w <= 0.02) return; g.globalAlpha = cl(w * 2); at(x + 21 * k, ly - 41 * k, lerp(0, -1.9, cl(w * 1.6)), () => vase(k)); g.globalAlpha = 1; const a = ramp(w, 0.45, 1); if (a <= 0.01) return; for (const o of [-1.4, 0, 1.4]) seg(x + o * k, ly - 34 * k, x + o * k + Math.sin(now * 8 + o + n) * 0.6, ly - 9 * k, LAMP, 0.8 * a, 1.1); for (const e of [-1, 1]) { g.beginPath(); g.arc(x, ly, 9.5 * k, -Math.PI / 2, -Math.PI / 2 + e * 2.3, e < 0); ink(LAMP, 0.7 * a, 1.1); } for (let m = 0; m < 4; m++) { const t = mod(now * 0.9 + m / 4 + n * 0.3, 1); bloom(x + Math.sin(m * 2 + n) * 2 * k, ly - 34 * k + t * 44 * k, 1.1 * k, m % 2 ? PINK : WHITE, a * (1 - t * 0.5), m); } for (let m = 0; m < 2; m++) { const t = mod(now * 0.5 + m / 2 + n * 0.2, 1); g.beginPath(); g.ellipse(x, ly + 40 * k, (12 + t * 14) * k, (2 + t * 3) * k, 0, 0, TAU); ink(LAMP, 0.6 * a * (1 - t), 0.7); } };
      B.forEach(([x, y], n) => { lotus(x, y, 0.6); pt(x, y - 22, 3.2, GOLD, 0.95, now + n); pour(x, y - 22, 0.62, n);
        if (d > 0.01) { const c = [PINK, AQUA, '170,224,160', VIO][n]; for (const e of [-1, 1]) { const pts = []; for (let m = 0; m <= 14; m++) { const t = m / 14; pts.push([x + e * (6 + t * 24), y - 24 - t * 9 + Math.sin(t * 7 + now * 1.6 + n) * 3 * (0.3 + t)]); } path(part(pts, d * 1.2)); ink(c, 0.95 * d, 1.5); } for (let m = 0; m < 9; m++) { const t = (m / 9) * TAU; mote(x + Math.cos(t) * 7.4, y - 22 + Math.sin(t) * 7.4, 1, m % 3 ? WHITE : c, d); } jewel(x, y - 32, 2.6, '255,232,170', d); } });
      T.forEach(([x, y, k], n) => { seat(x, y, k, now); pour(x, y - 38 * k, 1, n + 4);
        if (d > 0.01) { // 擦干的白布（只在擦的时候看得见）；叠好的袈裟摆在座前
          const wipe = Math.sin(Math.PI * cl(d)) ** 0.7; if (wipe > 0.02) { const ly = y - 38 * k, sw = Math.sin(now * 5 + n) * 4; const top = [], bot = []; for (let m = 0; m <= 8; m++) { const xx = x - 14 + m * 3.5 + sw; top.push([xx, ly - 9 + Math.sin(m * 0.9) * 1.2]); bot.push([xx, ly + 8 + (m % 2 ? 3 : 0)]); } path([...top, ...bot.reverse()]); g.closePath(); fill(`rgba(232,240,255,${0.42 * wipe})`); ink(LAMP, wipe, 0.9); for (let m = 1; m < 8; m += 2) seg(top[m][0], top[m][1] + 2, top[m][0] - 0.6, ly + 8, LAMP, 0.5 * wipe, 0.5); }
          const ry = y + 9 - 12 * (1 - d); g.beginPath(); g.moveTo(x - 13, ry - 5); g.lineTo(x + 13, ry - 5); g.lineTo(x + 14, ry + 2); g.quadraticCurveTo(x + 7, ry + 8, x, ry + 4); g.quadraticCurveTo(x - 7, ry + 8, x - 14, ry + 2); g.closePath(); fill(`rgba(${SAFF},${0.9 * d})`); ink('255,214,150', d, 0.8); for (const q of [-7, 0, 7]) seg(x + q, ry - 4, x + q * 1.1, ry + 3, '150,84,30', 0.75 * d, 0.6); seg(x - 13, ry - 2.6, x + 13, ry - 2.6, '255,214,150', 0.7 * d, 0.5); } });
      // 歌声和乐器声：两边传来的一圈圈
      if (w > 0.01) for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); g.beginPath(); g.arc(200 + e * 168, 128, 6 + t * 24, e > 0 ? Math.PI * 0.75 : -Math.PI * 0.25, e > 0 ? Math.PI * 1.25 : Math.PI * 0.25); ink(GOLD, 0.8 * w * (1 - t), 1.1); }
    },
    // 9：花环一道道挂上去，熏香的云升起来，碗里盛上吃的喝的（涂过香，光里透出金色）
    altar({ s, now }) {
      const gar = ramp(s, 0.4, 2.8), inc = ramp(s, 2, 4.4), food = ramp(s, 3.4, 5.6);
      sky(0.9); hills(222, L, R, 0.5); ground(224);
      g.beginPath(); g.rect(92, 208, 216, 16); fill(WALL); ink(PALE, 0.85, 1.1); g.beginPath(); g.rect(116, 192, 168, 16); fill(WALL); ink(PALE, 0.85, 1.1); for (let x = 124; x < 282; x += 9) seg(x, 195, x, 206, PALE, 0.18, 0.5);
      // 花环
      for (let x0 = 84 - 232 * 3; x0 < R; x0 += 232) { seg(x0, 224, x0, 84, PALE, 0.8, 1.5); mote(x0, 82, 2.2, GOLD, 1); const n0 = Math.round(x0 / 116); for (const [sag, r] of [[62, 2.2], [30, 1.6]]) { const pts = curve(x0, 88, x0 + 116, 88 + sag, x0 + 232, 88, 36); path(part(pts, gar * 1.25)); ink(LEAF, 0.7 * gar, 0.9); pts.forEach(([x, y], m) => { if (m / 36 < gar * 1.25 && m > 0 && m < 36) bloom(x, y + 1.5, r, FLOWERS[(m + n0 + 30 + (sag > 40 ? 0 : 1)) % 3], 1, m); }); } for (let m = 1; m <= 4; m++) if (m / 5 < gar) bloom(x0 + (m % 2 ? 2.4 : -2.4), 92 + m * 10, 1.9, FLOWERS[(m + n0 + 31) % 3], 1, m); }
      // 熏香的云
      for (const bx of [58, 342, -180, 580]) { seg(bx - 6, 224, bx - 3, 212, PALE, 0.8, 1); seg(bx + 6, 224, bx + 3, 212, PALE, 0.8, 1); bowl(bx, 208, 1.15, 0.5, ORA); for (let n = 0; n < 6; n++) { const t = mod(now * 0.1 + n / 6, 1), x = bx + Math.sin(t * 5 + n * 2 + bx) * (5 + t * 14), y = 202 - t * 150, r = 5 + t * 13, a = inc * Math.sin(Math.PI * t) ** 0.6; if (a <= 0.01) continue; for (const [dx, dy, q] of [[-r * 0.8, 2, 0.6], [r * 0.8, 3, 0.55], [0, 0, 0.9]]) { ell(x + dx, y + dy, r * q, r * q * 0.6); fill(`rgba(190,204,240,${0.1 * a})`); g.beginPath(); g.ellipse(x + dx, y + dy, r * q, r * q * 0.6, 0, Math.PI * 1.05, Math.PI * 1.95); ink(PALE, 0.7 * a, 0.9); } } }
      seat(148, 192, 0.9, now, 1, 1); seat(200, 192, 1.02, now, 1, 1); seat(252, 192, 0.9, now, 1, 1);
      // 软的硬的吃的、各种喝的
      for (const [x, n] of [[108, 0], [130, 1], [270, 2], [292, 3]]) { bowl(x, 201, 1.15, ramp(food * 1.4 - n * 0.1, 0, 0.6), FOOD); if (food > 0.7) for (let m = -1; m <= 1; m++) mote(x + m * 2.6, 197.5 - (1 - Math.abs(m)) * 1.4, 1.2, n % 2 ? PINK : WHITE, ramp(food, 0.7, 1)); }
      g.globalAlpha = food; jar(170, 224, 17, 0.9); jar(230, 224, 17, 0.9); jar(200, 226, 13, 0.9); g.globalAlpha = 1;
      for (const x of [184, 216]) bloom(x, 221, 2.2, FLOWERS[x % 3], gar, x);
      pt(200, 248, 4, GOLD, 1, now); palms(200, 248);
    },
    // 10：宝石灯一排排放在金莲花上，由近到远点亮；地上一堆堆花
    lamps({ s, now }) {
      const k = ramp(s, 0.5, 4.8);
      sky(1); host(now, 36); ground(150); glow(200, 196, 440, 70, GOLD, 0.2 * k);
      for (let r = 0; r < 6; r++) { const y = 163 + r * 9 + r * r * 2.6, gap = 30 + r * 13, z = 0.42 + r * 0.14; let i = 0;
        for (let x = 200 - Math.ceil(640 / gap) * gap + (r % 2) * gap * 0.5; x < R; x += gap, i++) {
          if (r === 5 && Math.abs(x - 200) < 16) continue;
          if ((i + r * 2) % 5 === 4) { for (let m = 0; m < 10; m++) { const a = RND[(i * 7 + m + r * 31) % 500]; bloom(x + (a[0] - 0.5) * 20 * z, y - a[1] * 8 * z * (1 - Math.abs(a[0] - 0.5) * 1.7), 1.7 * z, m % 3 ? (m % 2 ? PINK : WHITE) : FLOWERS[0], 1, m); } continue; }
          const lit = ramp(k * 1.8 - (5 - r) * 0.16 - Math.abs(x - 200) / 900, 0, 0.3);
          lotus(x, y, 0.52 * z, GOLD, '#3a3220'); glow(x, y - 14 * z, 15 * z * lit, 15 * z * lit, ORA, 0.6 * lit);
          jewel(x, y - 8 * z, 3.6 * z, lit > 0.5 ? '255,236,180' : PALE, 0.95); flame(x, y - 12 * z, 2.2 * z, 10 * z * lit, ORA, lit, now, i + r);
        } }
      pt(200, 252, 4, GOLD, 1, now); palms(200, 252);
    },
    // 11：一座座宫殿浮在云上，垂着珠串，传出赞歌；再给莲座上的光撑起金柄的宝伞
    palace({ s, now }) {
      const pal = ramp(s, 0.4, 3.4), par = ramp(s, 3.2, 5.8);
      sky(1); hills(228, L, R, 0.5); ground(230);
      [[66, 92, 0.9], [200, 62, 1.05], [334, 94, 0.9], [-96, 66, 0.95], [-276, 92, 0.9], [496, 64, 0.95], [684, 94, 0.9]].forEach(([x, y0, k], n) => { const a = ramp(pal * 1.5 - (n % 4) * 0.13, 0, 0.6), y = y0 + 40 * (1 - a); if (a <= 0.01) return;
        for (let m = 0; m < 2; m++) { const t = mod(now * 0.3 + m / 2 + n * 0.3, 1); ring(x, y - 20 * k, 32 * k + t * 22, GOLD, 0.4 * a * (1 - t), 0.7); }
        at(x, y, 0, () => { g.scale(k, k); g.globalAlpha = a; glow(0, -16, 50, 38, GOLD, 0.34);
          for (const [dx, dy, r] of [[-28, 6, 13], [-9, 9, 17], [14, 8, 16], [31, 5, 11]]) { ell(dx, dy, r, r * 0.52); fill('#101a36'); g.beginPath(); g.ellipse(dx, dy, r, r * 0.52, 0, Math.PI * 1.05, Math.PI * 1.95); ink(PALE, 0.75, 0.9); g.beginPath(); g.ellipse(dx, dy + 2, r * 0.6, r * 0.3, 0, Math.PI * 1.1, Math.PI * 1.9); ink(PALE, 0.3, 0.6); }
          g.beginPath(); g.rect(-24, -4, 48, 5); fill(WALL); ink(GOLD, 0.9, 0.9); g.beginPath(); g.rect(-19, -22, 38, 18); fill('#1b2748'); ink(GOLD, 0.85, 0.9);
          for (const q of [-13, -4.4, 4.4, 13]) { g.beginPath(); g.rect(q - 2.4, -18, 4.8, 14); fill(`rgba(${GOLD},${0.7 + 0.2 * Math.sin(now * 1.6 + q + n)})`); }
          path([[-28, -21], [-17, -31], [17, -31], [28, -21]]); g.closePath(); fill('#22345c'); ink(GOLD, 0.95, 1); g.beginPath(); g.rect(-10, -38, 20, 7); fill('#1b2748'); ink(GOLD, 0.8, 0.8); path([[-16, -37], [-8, -45], [8, -45], [16, -37]]); g.closePath(); fill('#22345c'); ink(GOLD, 0.95, 1); seg(0, -45, 0, -53, GOLD, 1, 1.1); mote(0, -54.5, 1.6, '255,236,180', 1);
          // 珍珠宝石串成的长链
          [[-28, -21, 13], [28, -21, 13], [-16, -37, 7], [16, -37, 7], [-22, 12, 15], [22, 12, 15], [-8, 16, 19], [8, 16, 19], [0, 17, 24]].forEach(([cx, cy, len], m) => { const sw = Math.sin(now * 1.1 + m + n) * 1.5; for (let q = 1; q <= 5; q++) mote(cx + sw * (q / 5), cy + (len * q) / 5, q === 5 ? 1.7 : 0.8, q === 5 ? (m % 2 ? AQUA : '255,232,170') : WHITE, 0.95); });
          g.globalAlpha = 1; }); });
      g.beginPath(); g.rect(118, 216, 164, 14); fill(WALL); ink(PALE, 0.85, 1.1); for (let x = 126; x < 280; x += 9) seg(x, 219, x, 228, PALE, 0.18, 0.5);
      [[148, 216, 0.88], [200, 216, 1], [252, 216, 0.88]].forEach(([x, y, k], n) => { seat(x, y, k, now, 1, 1);
        if (par > 0.01) { const q = ramp(par * 1.3 - n * 0.1, 0, 1), ty = y - 38 * k - lerp(8, 30, q), hx = x + 13 * k; g.globalAlpha = cl(par * 2); // 宝伞：金柄、缀着珍珠
          seg(hx, y, hx, ty + 6, GOLD, 0.95, 1.4); g.beginPath(); g.moveTo(hx, ty + 6); g.quadraticCurveTo(hx, ty - 2, x, ty - 4); ink(GOLD, 0.95, 1.4);
          g.beginPath(); g.moveTo(x - 19 * k, ty); g.quadraticCurveTo(x - 14 * k, ty - 15 * k, x, ty - 17 * k); g.quadraticCurveTo(x + 14 * k, ty - 15 * k, x + 19 * k, ty); g.closePath(); fill('#3a2f5a'); ink(GOLD, 0.95, 1.2); for (const e of [-0.6, 0, 0.6]) { g.beginPath(); g.moveTo(x, ty - 17 * k); g.quadraticCurveTo(x + e * 14 * k, ty - 12 * k, x + e * 19 * k, ty); ink(GOLD, 0.5, 0.6); }
          for (let m = -4; m <= 4; m++) { seg(x + m * 4.4 * k, ty, x + m * 4.4 * k, ty + 3, WHITE, 0.7, 0.5); mote(x + m * 4.4 * k, ty + 4.2, 1.1, WHITE, 0.95); } jewel(x, ty - 19 * k, 2.8 * k, '255,232,170', 1); g.globalAlpha = 1; } });
      pt(200, 252, 4, GOLD, 1, now); palms(200, 252);
    },
    // 12：供品的云从地上升起来停在上面；花和宝石像雨一样不停地落在经书、佛塔和佛像（龛里的一团光）上
    rain({ s, now }) {
      const up = ramp(s, 0.3, 2.8), fall = ramp(s, 2.2, 4.2), heap = ramp(s, 3.2, 7), cy = 62 + 130 * (1 - up);
      sky(1); hills(214, L, R, 0.6); ground(216);
      glow(200, cy, 640, 60, GOLD, 0.16 * up);
      at(0, cy, 0, () => clouds(0.95 * cl(up * 3)));
      for (let n = 0; n < 44; n++) { const x = L + RND[n][0] * (R - L), y = cy - 30 + RND[n][1] * 56; if (n % 2) jewel(x, y, 2.4, n % 4 === 1 ? GOLD : AQUA, cl(up * 2) * (0.6 + 0.4 * Math.sin(now * 2 + n))); else bloom(x, y, 1.7, n % 4 ? PINK : WHITE, cl(up * 2), n); }
      for (let n = 0; n < 5; n++) for (let m = 0; m < 2; m++) { const t = mod(now * 0.3 + m / 2 + n * 0.2, 1); g.beginPath(); g.arc(L + 150 + n * 250, cy + 24, 8 + t * 22, Math.PI * 0.2, Math.PI * 0.8); ink(GOLD, 0.5 * up * (1 - t), 0.8); }
      stupa(200, 216, 1.2); stupa(-190, 216, 0.85); stupa(600, 216, 0.85);
      g.beginPath(); g.rect(72, 194, 44, 22); fill(WALL); ink(PALE, 0.85, 1.1); seg(68, 194, 120, 194, PALE, 0.9, 1.4); book(94, 194, 1.2);
      at(310, 216, 0, () => { g.beginPath(); g.rect(-24, -8, 48, 8); fill(WALL); ink(PALE, 0.85, 1); g.beginPath(); g.moveTo(-18, -8); g.lineTo(-18, -42); g.quadraticCurveTo(0, -70, 18, -42); g.lineTo(18, -8); g.closePath(); fill('#0c1428'); ink(GOLD, 0.9, 1.2); g.beginPath(); g.moveTo(-13, -10); g.lineTo(-13, -40); g.quadraticCurveTo(0, -60, 13, -40); g.lineTo(13, -10); ink(GOLD, 0.4, 0.6); lotus(0, -10, 0.5); glow(0, -32, 15, 22, WHITE, 0.7); pt(0, -29, 3.6, WHITE, 0.95, now); });
      // 落下来的
      for (let n = 0; n < 96; n++) { const a = RND[n + 50], t = mod(now * (0.11 + a[1] * 0.1) + a[2], 1), x = L + a[0] * (R - L) + Math.sin(now + n) * 3, y = lerp(cy + 20, 216, t), al = fall * cl(t * 6) * cl((1 - t) * 8); if (n % 3) bloom(x, y, 1.9, n % 2 ? PINK : n % 5 ? WHITE : FLOWERS[0], al, now * 2 + n); else jewel(x, y, 2.6, n % 2 ? GOLD : AQUA, al); }
      // 落到地上、台上积起来的
      for (let n = 0; n < 110; n++) { const a = RND[n + 160], al = ramp(heap * 1.3 - a[2] * 0.9, 0, 0.3), x = L + a[0] * (R - L), y = 219 + a[1] * 44; if (al <= 0.01) continue; if (n % 3) bloom(x, y, 1.8, n % 2 ? PINK : WHITE, al, n); else jewel(x, y, 2.4, n % 2 ? GOLD : AQUA, al); }
      [[176, 207], [224, 207], [186, 199], [214, 199], [80, 192], [110, 192], [292, 207], [328, 207], [200, 190]].forEach(([x, y], n) => bloom(x, y, 1.9, n % 2 ? PINK : WHITE, ramp(heap * 1.4 - n * 0.08, 0.2, 0.6), n));
      pt(146, 244, 4, GOLD, 1, now); palms(146, 244);
    },
    // 13：有多少微尘就跪拜多少次：他那一点光化成满地的小金光，一个个弯下去
    bows({ s, now }) {
      const m = ramp(s, 0.5, 4.8);
      sky(1); host(now, 38); hills(170, L, R, 0.5);
      stupa(322, 174, 0.66); stupa(-130, 174, 0.5); stupa(596, 174, 0.55);
      at(84, 174, 0, () => { seg(0, 0, 0, -22, PALE, 0.8, 1.6); for (const [dx, dy, r] of [[0, -32, 13], [-11, -26, 9], [11, -26, 9]]) { ell(dx, dy, r, r * 0.8); fill('#16283f'); ink(LEAF, 0.75, 0.8); } g.beginPath(); g.rect(-9, -4, 18, 4); fill(WALL); ink(GOLD, 0.8, 0.8); glow(0, -8, 16, 10, GOLD, 0.4); });
      ground(174);
      FIELD.forEach(([x, u, q], n) => { const y = lerp(182, 264, u), d = Math.hypot(x - 200, (y - 214) * 3), a = ramp(m * 1.6 - d / 640 - q * 0.25, 0, 0.3); if (a <= 0.01 || d < 34) return; const r = lerp(1.4, 2.8, u), dip = (0.5 + 0.5 * Math.sin(now * 1.7 + q * 20)) * 2.2 * r; seg(x, y - r * 5, x, y - r * 1.4 + dip, GOLD, 0.3 * a, 0.6); bent(x, y + dip, r, GOLD, 0.6 * a); pt(x, y + dip, r, GOLD, 0.8 * a, now + n); });
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.22 + n / 3, 1); g.beginPath(); g.ellipse(200, 216, 12 + t * 150 * m, 3 + t * 40 * m, 0, 0, TAU); ink(GOLD, 0.4 * m * (1 - t), 0.8); }
      thread(200, 196, 200, 50, 1, GOLD, 0.4, 0.8, 0);
      ell(200, 222, 20, 4); fill('#1a2747'); ink(GOLD, 0.6, 0.9);
      const dip = 4 + 4 * Math.sin(now * 1.7); pt(200, 208 + dip, 4.8, GOLD, 1, now); bent(200, 208 + dip, 4.8, GOLD, 0.95);
    },
    // 14：三处可以投靠的地方（佛的光、经书、菩萨们）合成一道拱罩在他头上，一直罩到远处树下那个空着的座位
    refuge({ s, now }) {
      const k = ramp(s, 0.6, 3.6), go = ramp(s, 3, 6), P = (u) => [lerp(98, 306, u) + Math.sin(u * 5.2) * 26 * (1 - u), lerp(256, 199, u ** 0.75)], wd = (u) => lerp(11, 1.6, u);
      sky(1); hills(196, L, R, 0.9); ground(198);
      path([[250, 198], [292, 166], [318, 152], [344, 166], [384, 198]]); g.closePath(); fill('#182548'); ink(PALE, 0.7, 1); for (let n = 1; n < 5; n++) seg(318 - n * 12, 154 + n * 10, 318 - n * 12 + 16, 198, PALE, 0.16, 0.5);
      // 觉悟的座位：树下一块空着的石座
      seg(330, 152, 332, 124, PALE, 0.85, 1.8); for (const [dx, dy, r] of [[0, -14, 15], [-13, -6, 10], [13, -7, 10], [-5, -22, 9], [8, -21, 9]]) { ell(332 + dx, 122 + dy, r, r * 0.78); fill('#16283f'); ink(LEAF, 0.75, 0.8); }
      glow(314, 144, 30, 22, GOLD, 0.55); g.beginPath(); g.rect(304, 148, 20, 5); fill('#3b3014'); ink(GOLD, 0.95, 1); seg(302, 148, 326, 148, GOLD, 0.95, 1.3); for (let n = 0; n < 8; n++) { const t = Math.PI + (n / 7) * Math.PI; seg(314 + Math.cos(t) * 12, 146 + Math.sin(t) * 9, 314 + Math.cos(t) * (17 + 2 * Math.sin(now * 2 + n)), 146 + Math.sin(t) * (13 + 2 * Math.sin(now * 2 + n)), GOLD, 0.6, 0.8); }
      for (const e of [-1, 1]) { const pts = []; for (let u = 0; u <= 1.001; u += 0.04) { const [x, y] = P(u); pts.push([x + e * wd(u), y]); } path(pts); ink(PALE, 0.55, 0.9); }
      hut(46, 250, 1.0, ORA, now); palm(12, 250, 52); palm(-84, 240, 40); hut(-204, 236, 0.8, ORA, now + 1); palm(470, 224, 44); palm(604, 236, 50); hut(544, 232, 0.8, ORA, now + 2);
      // 一道拱：左脚到右脚，顶上是佛
      for (const [rr, a, w] of [[0, 0.6, 1.3], [9, 0.25, 0.7]]) for (const e of [-1, 1]) { const pts = []; for (let m = 0; m <= 30; m++) { const an = -Math.PI / 2 + e * (m / 30) * (Math.PI / 2); pts.push([200 + Math.cos(an) * (184 - rr), 240 + Math.sin(an) * (208 - rr)]); } path(part(pts, k * 1.15)); ink(GOLD, a, w); }
      high(200, 34, 5.4, 1, now);
      book(84, 112, 1.25);
      for (let n = 0; n < 9; n++) { const t = (n / 8) * TAU; pt(292 + (n ? Math.cos(t) * 14 : 0), 68 + (n ? Math.sin(t) * 9 : 0), 2.6, GOLD, 0.95, now + n); }
      const u = lerp(0.07, 0.25, go), [hx, hy] = P(u);
      thread(200, 44, hx, hy - 10, k * 1.2, WHITE, 0.5, 0.9, 0); thread(90, 100, hx, hy - 10, k * 1.2, GOLD, 0.45, 0.8, -10); thread(288, 80, hx, hy - 10, k * 1.2, GOLD, 0.45, 0.8, -10);
      for (let q = u + 0.05, n = 0; q < 0.97; q += 0.05, n++) { const [x, y] = P(q); mote(x, y - 2, 1.2, GOLD, k * (0.5 + 0.4 * Math.sin(now * 2.4 - n * 0.6))); }
      pt(hx, hy - 3, 4.4, GOLD, 1, now); palms(hx, hy - 3, k);
    },
    // 15–16：合掌坦白：盖着的一堆恶事一件件搬出来；后来一件不留，全摆在照下来的光里
    heap({ now, p }) { court(now, p); },
    // 17：安心歇着的人，砌到一半的墙；晴空里一道霹雳打下来，那点光只剩一圈
    bolt({ s, now }) {
      const hit = ramp(s, 2.5, 2.62), after = ramp(s, 2.7, 4.4), fl = hit * (1 - 0.85 * after), X = 184, Y = 204;
      sky(1); moon(64, 34, 0.9); hills(214, L, R, 0.7); ground(216);
      if (fl > 0.01) { g.fillStyle = `rgba(255,232,220,${0.34 * fl})`; g.fillRect(L, -400, R - L, 1100); }
      hut(110, 218, 0.98, ORA, now); palm(52, 218, 50); palm(-84, 218, 44); hut(-224, 218, 0.8, ORA, now + 1); hut(566, 218, 0.8, ORA, now + 2); palm(646, 218, 46); palm(440, 218, 40);
      // 没做完的事：砌到一半的墙，砖堆在旁边，梯子还靠着
      for (let r = 0; r < 7; r++) { const n = Math.max(1, 9 - r - Math.max(0, r - 2)); for (let c = 0; c < n; c++) { g.beginPath(); g.rect(240 + c * 12 + (r % 2) * 6, 209 - r * 7, 12, 7); fill(WALL); ink(PALE, 0.75, 0.8); } }
      for (const [x, y, t] of [[362, 211, 0.1], [374, 212, -0.2], [366, 204, 0.5], [354, 213, 0]]) at(x, y, t, () => { g.beginPath(); g.rect(-6, -3, 12, 6); fill(WALL); ink(PALE, 0.75, 0.8); });
      seg(318, 216, 302, 168, PALE, 0.8, 1.2); seg(328, 216, 312, 168, PALE, 0.8, 1.2); for (let n = 1; n < 6; n++) seg(318 - n * 2.7, 216 - n * 8, 328 - n * 2.7, 216 - n * 8, PALE, 0.7, 0.9);
      ell(X, Y + 9, 17, 3.6); fill('#1a2747'); ink(PALE, 0.75, 0.9);
      pt(X, Y, 4.6, LAMP, 0.97 * (1 - hit), now); ring(X, Y, 5.2, LAMP, 0.9 * hit, 1.2);
      if (hit > 0.01) { const a = hit * (0.55 + 0.45 * (1 - after) + 0.1 * Math.sin(now * 9)), B = [[232, -100], [218, -34], [236, 4], [208, 58], [226, 92], [198, 138], [210, 162], [X, Y - 4]]; glow(X, Y, 50, 22, RED, 0.6 * a); for (const [w, c, al] of [[8, RED, 0.32], [3.4, '255,200,180', 0.6], [1.5, WHITE, 1]]) { path(B); ink(c, al * a, w); path([[208, 58], [180, 82], [188, 106]]); ink(c, al * a * 0.7, w * 0.6); path([[226, 92], [250, 112], [244, 130]]); ink(c, al * a * 0.7, w * 0.6); } for (let n = 0; n < 9; n++) { const t = Math.PI + (n / 8) * Math.PI; seg(X + Math.cos(t) * 10, Y + 7 + Math.sin(t) * 3, X + Math.cos(t) * (18 + 7 * after), Y + 7 + Math.sin(t) * 9, RED, 0.75 * hit, 1); } }
    },
    // 18–19：为了喜欢的人（橙）和讨厌的人（紫），恶事一件件堆在他面前；后来他们都只剩一圈，那一堆还在
    dear({ now, p }) {
      const d = p.deed, gn = p.gone, C = [200, 190];
      sky(0.85); hills(204, L, R, 0.6); ground(206);
      hut(44, 214, 0.95, ORA, now); g.fillStyle = `rgba(8,13,30,${0.88 * gn})`; g.fillRect(38, 193.5, 12, 20.5); palm(4, 214, 48); palm(-110, 212, 42); hut(-230, 212, 0.8, ORA, now + 1); palm(520, 212, 44);
      for (let n = 0; n < 8; n++) { g.beginPath(); g.rect(300 + n * 14, 196 - (n % 2) * 2, 13, 10 + (n % 2) * 2); fill(WALL); ink(PALE, 0.6, 0.8); }
      [[96, 216], [122, 232], [76, 238]].forEach(([x, y], n) => { const gi = ramp(gn * 1.6 - n * 0.2, 0, 0.5); thread(C[0], C[1], x, y, 1, ORA, 0.65 * (1 - gi), 1.1, 14); pt(x, y, 4.2, ORA, 0.95 * (1 - gi), now + n); ring(x, y, 4.6, ORA, 0.85 * gi, 1.1); });
      [[304, 216], [330, 232], [284, 238]].forEach(([x, y], n) => { const gi = ramp(gn * 1.6 - n * 0.2 - 0.1, 0, 0.5), pts = []; for (let m = 0; m <= 12; m++) pts.push([lerp(C[0], x, m / 12), lerp(C[1], y, m / 12) + (m > 0 && m < 12 ? (m % 2 ? -4 : 4) : 0)]); path(pts); ink(RED, 0.75 * (1 - gi), 1.1); pt(x, y, 4.2, VIO, 0.95 * (1 - gi), now + n); ring(x, y, 4.6, VIO, 0.85 * gi, 1.1); });
      glow(200, 228, 54, 26, RED, 0.22 * d + 0.34 * gn * (0.8 + 0.2 * Math.sin(now * 2)));
      for (let n = 0; n < 11; n++) { const q = ramp(d * 1.25 - n * 0.075, 0, 0.3); if (q <= 0.01) continue; const row = n < 5 ? 0 : n < 9 ? 1 : 2, i = n - [0, 5, 9][row], cnt = [5, 4, 2][row], tx = 200 + (i - (cnt - 1) / 2) * 12.5, ty = 240 - row * 9, sx = n % 2 ? 146 : 254, [x, y] = bz(sx, 208, (sx + tx) / 2, 196, tx, ty, q); knot(x, y, 5.2, q, now, n); }
      pt(C[0], C[1], 4.8, GOLD, 1, now);
    },
    // 20：日夜一轮轮过去，桌上的钱一个个花掉，左边进账的盘子一直是空的
    spend({ s, now }) {
      const k = ramp(s, 0.6, 6.4), gone = lerp(0, COINS.length - 5, k), A = now * 0.7 + 1.2;
      sky(1);
      for (let a = Math.PI * 1.06; a < Math.PI * 1.95; a += 0.05) mote(200 + Math.cos(a) * 196, 196 + Math.sin(a) * 156, 0.7, PALE, 0.4);
      { const a = Math.PI + mod(A, Math.PI), x = 200 + Math.cos(a) * 196, y = 196 + Math.sin(a) * 156, f = cl(Math.sin(mod(A, Math.PI)) * 5); if (mod(A, TAU) < Math.PI) moon(x, y, 0.95 * f); else { glow(x, y, 50, 50, ORA, 0.5 * f); ell(x, y, 11, 11); fill(`rgba(255,214,150,${0.95 * f})`); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + now * 0.2; seg(x + Math.cos(t) * 15, y + Math.sin(t) * 15, x + Math.cos(t) * 21, y + Math.sin(t) * 21, ORA, 0.8 * f, 1); } } }
      hills(208, L, R, 0.5); ground(210);
      g.beginPath(); g.rect(124, 200, 152, 7); fill(WALL); ink(PALE, 0.9, 1.1); for (const x of [134, 266]) { g.beginPath(); g.rect(x - 4, 207, 8, 20); fill(WALL); ink(PALE, 0.8, 0.9); }
      const coin = (x, y, a) => { if (a <= 0.01) return; g.globalAlpha = cl(a); ell(x, y + 1.6, 8.4, 2.8); fill('#3b3014'); ink(GOLD, 0.7, 0.8); ell(x, y, 8.4, 2.8); fill('#8f7430'); ink('255,232,170', 1, 1); g.globalAlpha = 1; };
      glow(200, 190, 90, 34, GOLD, 0.3 * (1 - 0.7 * k));
      const rest = COINS.map((c, j) => [c, j]).filter(([, j]) => j > Math.floor(gone)).sort((a, b) => a[0][1] - b[0][1]);
      for (const [[i, l]] of rest) coin(146 + i * 18, 197 - l * 3.5, 1);
      // 正花掉的那一个：飞出去，散了
      { const j = Math.min(COINS.length - 1, Math.floor(gone)), f = k >= 1 ? 1 : gone - j, [i, l] = COINS[j], x0 = 146 + i * 18, y0 = 197 - l * 3.5; glow(x0 + f * 70, y0 - Math.sin(f * Math.PI * 0.6) * 44, 14, 9, GOLD, 0.6 * (1 - f)); coin(x0 + f * 70, y0 - Math.sin(f * Math.PI * 0.6) * 44, 1 - f); for (let m = 0; m < 6; m++) mote(x0 + f * 70 + (RND[m][0] - 0.5) * 30 * f, y0 - Math.sin(f * Math.PI * 0.6) * 44 + (RND[m][1] - 0.5) * 24 * f, 1.2, GOLD, 0.8 * Math.sin(Math.PI * f)); }
      for (let n = 0; n < 7; n++) { const t = mod(now * 0.16 + n / 7, 1); mote(292 + t * 60 + RND[n][0] * 18, 168 - t * 46 + RND[n][1] * 22, 1.3 * (1 - t), GOLD, 0.6 * (1 - t) * (1 - k * 0.5)); }
      // 进账：一只空盘子，没有东西来
      seg(66, 227, 66, 206, PALE, 0.8, 1.2); g.beginPath(); g.ellipse(66, 204, 20, 4.6, 0, 0, TAU); fill('#1a2747'); ink(PALE, 0.9, 1); g.beginPath(); g.ellipse(66, 204, 13, 2.6, 0, 0, TAU); ink(PALE, 0.35, 0.6);
      g.setLineDash?.([3, 4]); path(curve(-10, 150, 30, 150, 60, 194, 14)); ink(PALE, 0.5, 0.9); ring(66, 190, 7, PALE, 0.5, 0.8); g.setLineDash?.([]);
      pt(200, 244, 4.2, GOLD, 1, now);
    },
    // 21：他躺在床上，亲人围了一圈，伸过来的线都够不着；割一样的痛只在他一个人身上
    bed({ s, now }) {
      const lean = ramp(s, 0.4, 2.6), pain = ramp(s, 1.4, 4.4), X = 164, Y = 187;
      sky(0.5); ground(218);
      path([[34, 218], [34, 98], [200, 48], [366, 98], [366, 218]]); ink(PALE, 0.55, 1.3); seg(34, 98, 366, 98, PALE, 0.4, 0.9); for (let n = 1; n < 8; n++) seg(200, 48, 34 + n * 41.5, 98, PALE, 0.2, 0.6);
      seg(338, 218, 338, 176, PALE, 0.8, 1.2); ell(338, 174, 7, 2.6); fill('#1a2747'); ink(GOLD, 0.9, 0.9); flame(338, 172, 2.6, 10, ORA, 1, now); glow(338, 166, 22, 22, ORA, 0.4);
      // 床
      path([[132, 198], [128, 172], [139, 172], [141, 198]]); g.closePath(); fill(WALL); ink(PALE, 0.85, 1); g.beginPath(); g.rect(132, 197, 138, 6); fill(WALL); ink(PALE, 0.9, 1.1); for (const x of [137, 265]) { g.beginPath(); g.rect(x - 3, 203, 6, 15); fill(WALL); ink(PALE, 0.8, 0.9); } for (let n = 0; n < 17; n++) seg(136 + n * 8, 198, 140 + n * 8, 202, PALE, 0.25, 0.5);
      g.beginPath(); g.rect(178, 191, 88, 6); fill('#1c2a4e'); ink(PALE, 0.85, 1); for (let n = 0; n < 8; n++) seg(186 + n * 10, 192, 184 + n * 10, 196, PALE, 0.3, 0.6);
      // 亲人
      [[86, 214, ORA], [100, 176, ORA], [150, 150, LAMP], [206, 140, LAMP], [262, 150, LAMP], [300, 178, VIO], [306, 214, LAMP]].forEach(([x, y, c], n) => { const pts = curve(x, y, (x + X) / 2, (y + Y) / 2 - 8, X, Y, 20), cut = part(pts, 0.6 * lean); g.setLineDash?.([3, 3]); path(cut); ink(c, 0.7, 0.9); g.setLineDash?.([]); const [ex, ey] = cut[cut.length - 1]; if (lean > 0.5) ring(ex, ey, 2, c, 0.8, 0.8); const an = Math.atan2(Y - y, X - x); g.beginPath(); g.arc(x, y, 8, an - 0.7, an + 0.7); ink(c, 0.8, 1); pt(x, y, 4, c, 0.95, now + n); });
      // 痛：只在他身上
      glow(X + 14, Y, 40, 22, RED, 0.5 * pain); g.setLineDash?.([2, 3]); g.beginPath(); g.ellipse(X + 16, Y - 2, 40, 21, 0, 0, TAU); ink(RED, 0.7 * pain, 1); g.setLineDash?.([]);
      for (let n = 0; n < 5; n++) { const x = 186 + n * 15, y = 186, q = 5 + 1.5 * Math.sin(now * 6 + n * 2); seg(x - q, y - q, x + q * 0.2, y + q * 0.4, RED, 0.95 * ramp(pain * 1.4 - n * 0.1, 0, 0.5), 1.5); seg(x + q * 0.6, y + q * 0.8, x + q * 1.1, y + q * 1.4, RED, 0.8 * ramp(pain * 1.4 - n * 0.1, 0, 0.5), 1.2); }
      rage(X, Y, pain); pt(X, Y, 4.6, GOLD, 0.95 - 0.3 * pain, now);
    },
    // 22–25：四下漆黑，红光围着；他往四面望去，哪一边都是空的。然后上面有了光；小金光下来围住他；金刚杵一现，红光四散
    dark({ now, p }) {
      const lk = p.look, rf = p.refuge, cr = p.cry, vj = p.vajra, C = [200 + Math.sin(now * 17) * 1.2 * (1 - rf), 206];
      sky(0.06 + 0.34 * rf + 0.3 * vj); host(now, 36, rf, 0);
      g.fillStyle = '#0b1226'; g.fillRect(L, 170, R - L, 500); seg(L, 170, R, 170, PALE, 0.25 + 0.35 * rf, 1); for (let n = 1; n < 6; n++) seg(L, 170 + n * n * 3.4, R, 170 + n * n * 3.4, PALE, 0.1 + 0.08 * rf, 0.6);
      if (rf > 0.01) { g.globalAlpha = rf; book(104, 126, 1.2); g.globalAlpha = 1; thread(C[0], C[1] - 6, 200, 46, rf * 1.2, GOLD, 0.45, 0.9, 0); thread(C[0], C[1] - 6, 110, 108, rf * 1.2, GOLD, 0.35, 0.7, 6); glow(200, 40, 620, 60, WHITE, 0.12 * rf); }
      // 往四面望：线伸出去，尽头是空的
      [[44, 206, 1], [356, 206, 1], [200, 96, 1 - rf], [200, 258, 1]].forEach(([x, y, keep], n) => { const a = lk * keep * (1 - vj); if (a <= 0.01) return; for (let m = 1; m <= 12; m++) { const t = (m / 12) * cl(lk * 1.3); mote(lerp(C[0], x, t), lerp(C[1], y, t), 1.1, '255,236,180', a * (0.45 + 0.4 * Math.sin(now * 3 - m * 0.7 + n))); } g.setLineDash?.([3, 3]); ring(x, y, 9, PALE, 0.7 * a * ramp(lk, 0.7, 1), 1); g.setLineDash?.([]); });
      // 阎魔的差役
      for (let n = 0; n < 7; n++) { const an = (n / 7) * TAU + 0.45, fl = ramp(vj * 1.45 - n * 0.05, 0.1, 1), F = 1 + 1.5 * fl + 0.05 * Math.sin(now * 2 + n * 2), x = 200 + Math.cos(an) * 76 * F, y = 204 + Math.sin(an) * 34 * F - 4; fiend(x, y, 7.5 - 2.5 * fl, 0.95 - 0.45 * fl, now, n, fl, 200, 204); }
      // 菩萨们：先在高处，听见他呼号就下来围住他
      if (rf > 0.01) for (let n = 0; n < 8; n++) { const q = ramp(cr * 1.5 - n * 0.06, 0, 1), an = (n / 8) * TAU + 0.2, hx = 296 + Math.cos(an) * 16 + (n === 7 ? -16 : 0), hy = 104 + Math.sin(an) * 10, tx = 200 + Math.cos(an) * 34, ty = 206 + Math.sin(an) * 15, [x, y] = bz(hx, hy, (hx + tx) / 2 + 20, 130, tx, ty, q); pt(x, y, 2.8 + 0.5 * q, GOLD, 0.95 * rf, now + n); if (q > 0.6) { const a2 = Math.atan2(206 - y, 200 - x); g.beginPath(); g.arc(x, y, 6, a2 - 0.7, a2 + 0.7); ink(GOLD, 0.8 * (q - 0.6) * 2.5, 0.9); } }
      if (cr > 0.01) { shout(C[0], C[1], cr * (1 - 0.7 * vj), 70, GOLD); g.beginPath(); g.ellipse(200, 206, 34, 15, 0, 0, TAU); ink(GOLD, 0.35 * ramp(cr, 0.7, 1) * (1 - vj), 0.8); }
      vajra(200, 122, 1, vj, now); if (vj > 0.01) for (let n = 0; n < 3; n++) { const t = mod(now * 0.3 + n / 3, 1); g.beginPath(); g.ellipse(200, 204, 40 + t * 150, 16 + t * 60, 0, 0, TAU); ink(GOLD, 0.5 * vj * (1 - t), 1); }
      glow(C[0], C[1], 20, 20, GOLD, 0.25 + 0.2 * rf); pt(C[0], C[1], 4.6, GOLD, 0.75 + 0.25 * rf, now); if (rf > 0.4) palms(C[0], C[1], (rf - 0.4) / 0.6);
    },
    // 26：医生（一团光）桌上有药，治好的人身边丢着拔出来的刺；药递过来了，他一身的刺，却背过去走开
    doctor({ s, now }) {
      const off = ramp(s, 0.6, 2.6), away = ramp(s, 2.2, 5.4), X = lerp(238, 322, away), Y = 208;
      sky(0.8); hills(220, L, R, 0.5); ground(222);
      high(96, 138, 5.2, 1, now); for (let n = -3; n <= 3; n++) seg(96 + n * 4, 154, 96 + n * 10, 190, WHITE, 0.3, 0.6);
      g.beginPath(); g.rect(50, 200, 100, 6); fill(WALL); ink(PALE, 0.9, 1.1); for (const x of [58, 142]) { g.beginPath(); g.rect(x - 3, 206, 6, 16); fill(WALL); ink(PALE, 0.8, 0.9); }
      jar(66, 200, 22, 0.95); jar(84, 200, 15, 0.9); bowl(110, 192, 1.4, 0); seg(108, 193, 119, 176, PALE, 0.95, 2); for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(136, 200); g.quadraticCurveTo(136 + e * 3, 190, 136 + e * 8, 184); ink(LEAF, 0.9, 1); ell(136 + e * 8, 183, 2.6, 1.3, e * 0.8); ink(LEAF, 0.8, 0.7); }
      // 治好了的人
      for (const [x, y] of [[36, 240], [128, 244], [-60, 238], [-170, 244]]) { pt(x, y, 4, LAMP, 0.97, now + x); g.beginPath(); g.arc(x, y - 1, 8.5, Math.PI * 1.1, Math.PI * 1.9); ink(GOLD, 0.85, 1.1); for (let m = 0; m < 4; m++) seg(x + 11 + m * 5, y + 7 + (m % 2) * 3, x + 17 + m * 5, y + 4 + (m % 2) * 4, RED, 0.6, 1.1); }
      // 递过来的药
      { const bx = lerp(118, 200, off), by = 198 - Math.sin(off * Math.PI) * 12; path(curve(104, 168, (104 + bx) / 2, 172, bx, by - 6, 14)); ink(WHITE, 0.55, 0.9); for (let n = 0; n < 2; n++) { const t = mod(now * 0.4 + n / 2, 1); ring(bx, by, 8 + t * 12, GOLD, 0.5 * (1 - t), 0.8); } bowl(bx, by, 1.5, 0.9, GOLD); }
      // 他
      for (let x = 240; x < X - 10; x += 10) seg(x, Y + 9, x + 5, Y + 9, PALE, 0.5, 0.9);
      glow(X, Y, 26, 22, RED, 0.3);
      for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.5 + RND[n][1] * 0.3, r1 = 15 + RND[n][0] * 6, a = 1, c = Math.cos(t), sn = Math.sin(t), ox = X + c * r1, oy = Y + sn * r1; seg(ox, oy, X + c * 3.4, Y + sn * 3.4, RED, a, 1.7); for (const e of [-1, 1]) seg(ox, oy, ox + (c * 0.5 - sn * e * 0.6) * 5, oy + (sn * 0.5 + c * e * 0.6) * 5, RED, a, 1.1); }
      pt(X, Y, 4.6, GOLD, 0.9 - 0.3 * away, now);
    },
    // 27：先只看见他小心地站在崖边；镜头拉开，才看出崖深得没有底，最下面是红的
    cliff({ s, now }) {
      const zo = ramp(s, 1.8, 5.4), z = lerp(2.3, 1, zo);
      sky(0.9);
      g.save(); g.translate(lerp(206, 150, zo), lerp(186, 84, zo)); g.scale(z, z); g.translate(-150, -84);
      const far = [[326, 106], [336, 150], [324, 206], [338, 262], [332, 330], [336, 460]], face = [[150, 84], [157, 108], [147, 146], [159, 196], [149, 244], [157, 300], [150, 460]];
      path([...far, [3000, 460], [3000, 106]]); g.closePath(); fill('#0f1830'); path([[3000, 106], ...far]); ink(PALE, 0.5, 1); for (let y = 118; y < 300; y += 12) seg(332 + ((y * 7) % 9), y, 360 + ((y * 13) % 40), y + 1, PALE, 0.13, 0.5);
      { const q = g.createLinearGradient(0, 96, 0, 290); q.addColorStop(0, 'rgba(4,6,14,0)'); q.addColorStop(0.75, 'rgba(4,6,14,0.9)'); q.addColorStop(1, 'rgba(4,6,14,0.9)'); g.fillStyle = q; g.fillRect(140, 96, 200, 380); }
      at(-60, 176, 0, () => { g.scale(0.5, 0.5); clouds(0.55); });
      glow(242, 250, 76, 24, RED, 0.8); for (let n = 0; n < 9; n++) flame(204 + n * 9.5, 256, 3.4, 7 + 5 * RND[n][0], n % 2 ? RED : ORA, 0.95, now, n);
      path([[-3000, 84], ...face, [-3000, 460]]); g.closePath(); fill('#141e3a'); path([[-3000, 84], ...face]); ink(PALE, 0.9, 1.2);
      for (let y = 94, n = 0; y < 300; y += 9, n++) seg(60 + RND[n][0] * 60, y, 146 + RND[n][1] * 6, y + 1.5, PALE, 0.16, 0.5);
      for (let y = 92; y < 240; y += 6) mote(178, y, 0.7, PALE, 0.5); for (let y = 100; y < 240; y += 30) seg(174, y, 182, y, PALE, 0.5, 0.6);
      for (let n = 0; n < 4; n++) { const t = mod(now * 0.2 + n / 4, 1); mote(153 + n * 2 + t * 7, 86 + t * t * 186, 1.1, PALE, 0.9 * (1 - t)); }
      hut(36, 84, 0.46, ORA, now); palm(74, 84, 24); palm(-40, 84, 28); hut(-150, 84, 0.5, ORA, now + 1); palm(-260, 84, 26);
      for (let n = 0; n < 6; n++) seg(96 + n * 8, 86 + (n % 2), 100 + n * 8, 86 + (n % 2), PALE, 0.4, 0.5);
      ell(131, 84.5, 7, 1.4); fill('#1a2747'); ink(GOLD, 0.6, 0.5); pt(131, 79.5, 2.5, GOLD, 1, now);
      g.restore();
    },
    // 28：亲人和熟人都留在亮着灯的村子里，他一个人顺着路走进黑里，前面的路看不清
    alone({ s, now }) {
      const go = ramp(s, 0.6, 5.6), u = lerp(0.05, 0.62, go), P = (t) => [lerp(104, 384, t), 246 - 44 * t ** 0.8 + Math.sin(t * 6) * 5 * (1 - t)];
      sky(0.9); hills(200, L, R, 0.7); ground(202);
      for (const e of [-1, 1]) for (let m = 0; m < 50; m++) { const t = m / 50, [x, y] = P(t), [x2, y2] = P(t + 0.02), w = lerp(8, 2, t) * e; if (t < 0.5 || m % 2) seg(x, y + w, x2, y2 + w, PALE, 0.55 * (1 - t * 0.85), 0.9); }
      hut(44, 224, 1, ORA, now); hut(98, 212, 0.62, ORA, now + 1); palm(10, 224, 52); palm(132, 210, 30); palm(-90, 220, 44); hut(-184, 218, 0.85, ORA, now + 2); hut(-320, 222, 0.9, ORA, now + 3); palm(-250, 220, 40);
      [[66, 238, ORA], [86, 250, ORA], [50, 252, LAMP], [108, 236, VIO], [34, 240, LAMP], [118, 254, VIO], [74, 262, LAMP]].forEach(([x, y, c], n) => { pt(x, y, 3.8, c, 0.95, now + n); const [hx, hy] = P(u), an = Math.atan2(hy - y, hx - x); g.setLineDash?.([2, 3]); seg(x + Math.cos(an) * 7, y + Math.sin(an) * 7, x + Math.cos(an) * (7 + 13 * go), y + Math.sin(an) * (7 + 13 * go), c, 0.6 * go, 0.8); g.setLineDash?.([]); });
      { const q = g.createLinearGradient(196, 0, 400, 0); q.addColorStop(0, 'rgba(5,8,18,0)'); q.addColorStop(1, 'rgba(5,8,18,0.93)'); g.fillStyle = q; g.fillRect(196, -400, R - 196, 1100); }
      for (let t = 0.05, n = 0; t < u - 0.02; t += 0.028, n++) { const [x, y] = P(t); seg(x + (n % 2 ? 2 : -2), y, x + (n % 2 ? 2 : -2) + 2.6, y - 1, PALE, 0.75, 1.1); }
      for (let t = u + 0.05, n = 0; t < 1; t += 0.045, n++) { const [x, y] = P(t); mote(x, y, 1, PALE, 0.5 * (1 - (t - u) / (1 - u))); }
      const [hx, hy] = P(u); glow(hx, hy - 3, 22, 22, GOLD, 0.3); pt(hx, hy - 3, lerp(4.8, 3.6, u), GOLD, 1, now);
    },
    // 29–30：站在怙主们面前，一次又一次跪拜，全说出来；最后在地上划一道线：这样的事再也不做
    last({ now, p }) { court(now, { tell: 1, open: 1, bow: p.bow, vow: p.vow }); },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
