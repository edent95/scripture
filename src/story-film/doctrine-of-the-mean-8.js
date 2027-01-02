// 《中庸》第 8 章的画面：颜回选了中间那条路，学到一点好的就收进心里，再也不丢。
// 颜回 = 蓝白的光，心里那点金一点一点多起来；道 = 金线；「一点好的」= 小金点；日子久用月亮的圆缺和树的四季说。
// more 是第 8 到 13 章共用的布景：颜回这样的学生、月亮的圆缺、剑、戈、皮甲、斧。器物只用先秦有的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BROWN, LEAF, ORA, PINK, tools } from './doctrine-of-the-mean-2.js';

export function more(K) {
  const { at, ell, fill, g, ink, light, path, ring, seg } = K, T = tools(K), { dim, glow } = T;
  /** 学生：蓝白的光，心里的金随着收进来的好 n（0 到 7）变大 */
  const pupil = (x, y, r, now, n = 0, a = 1) => { const k = cl(n / 7), q = lerp(0.45, 1.05, k); glow(x, y, r * 6, r * 6, LAMP, 0.32 * a); if (n > 0) glow(x, y, r * (3 + n * 0.8), r * (3 + n * 0.8), GOLD, (0.15 + 0.4 * k) * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), LAMP, 0.8 * a); if (n > 0) { const h = g.createRadialGradient(x, y, 0, x, y, r * q); h.addColorStop(0, `rgba(255,206,110,${a})`); h.addColorStop(0.55, `rgba(244,186,84,${0.9 * a})`); h.addColorStop(1, `rgba(244,186,84,0)`); g.fillStyle = h; ell(x, y, r * q, r * q); g.fill(); } };
  /** 月亮：ph 从 0 新月、0.5 满月到 1 又是新月 */
  const phase = (x, y, r, ph) => { const lit = (1 - Math.cos(ph * TAU)) / 2, e = Math.cos(ph * TAU), side = ph < 0.5 ? 1 : -1; glow(x, y, r * 4.5, r * 4.5, GOLD, 0.34 * lit); ell(x, y, r, r); fill('#141f3c'); ink(PALE, 0.5, 0.9); if (lit > 0.015) { g.beginPath(); for (let n = 0; n <= 20; n++) { const t = -Math.PI / 2 + (n / 20) * Math.PI; g.lineTo(x + side * Math.cos(t) * r, y + Math.sin(t) * r); } for (let n = 20; n >= 0; n--) { const t = -Math.PI / 2 + (n / 20) * Math.PI; g.lineTo(x + side * Math.cos(t) * r * e, y + Math.sin(t) * r); } g.closePath(); fill('#e9d7a6'); } };
  /** 青铜剑：柄在原点，剑尖朝右，长 len。身窄、格薄、柄有箍，剑身有菱形暗纹 */
  const sword = (len, a = 1) => dim(a, () => { const w = len * 0.048; path([[len * 0.2, -w], [len * 0.62, -w * 0.94], [len * 0.74, -w * 0.72], [len * 0.9, -w * 0.72], [len, 0], [len * 0.9, w * 0.72], [len * 0.74, w * 0.72], [len * 0.62, w * 0.94], [len * 0.2, w]]); g.closePath(); fill('#6e6a38'); ink('226,214,150', 0.95, 1); for (let n = 0; n < 7; n++) { const x = len * (0.25 + n * 0.085), d = w * 0.62; path([[x, 0], [x + len * 0.036, -d], [x + len * 0.072, 0], [x + len * 0.036, d]]); g.closePath(); ink('226,214,150', 0.5, 0.6); } g.beginPath(); g.rect(len * 0.18, -w * 1.25, len * 0.026, w * 2.5); fill('#3d5a4a'); ink('226,214,150', 0.95, 0.9); g.beginPath(); g.rect(0, -len * 0.018, len * 0.18, len * 0.036); fill('#4a4330'); ink(GOLD, 0.9, 0.9); for (const q of [0.06, 0.12]) { g.beginPath(); g.rect(len * q - 1.2, -len * 0.026, 2.4, len * 0.052); fill('#6e6a38'); ink(GOLD, 0.9, 0.7); } ell(-len * 0.008, 0, len * 0.012, len * 0.036); fill('#6e6a38'); ink(GOLD, 0.95, 1); });
  /** 戈：木柄朝上，横着一条窄窄的铜刃，靠柄的一边垂下来，用皮绳捆住。柄脚在原点，长 h */
  const ge = (h, a = 1) => dim(a, () => { seg(0, 0, 0, -h, '196,160,112', 0.95, 2); seg(0, 0, 0, -5, GOLD, 0.95, 3); const y = -h + 7, w = h * 0.25; g.beginPath(); g.moveTo(-2, y - 1); g.quadraticCurveTo(w * 0.5, y - 4, w, y + 3); g.quadraticCurveTo(w * 0.5, y + 1.6, 6, y + 4); g.quadraticCurveTo(2.6, y + 8, 2.4, y + 19); g.lineTo(-1, y + 19); g.closePath(); fill('#6e6a38'); ink('226,214,150', 0.95, 0.9); path([[-1, y], [-9, y + 0.6], [-9, y + 5], [-1, y + 4.6]]); g.closePath(); fill('#6e6a38'); ink('226,214,150', 0.9, 0.8); for (const q of [4, 8, 12, 16]) seg(-1.8, y + q, 2.6, y + q + 1.4, ORA, 0.9, 0.9); });
  /** 甲片：上平下圆的皮片，一排压一排。左上角 (x, y) */
  const plate = (x, y, w, h, a = 1, c = '#5a3230') => { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x + w, y + h * 0.6); g.quadraticCurveTo(x + w * 0.5, y + h * 1.35, x, y + h * 0.6); g.closePath(); g.globalAlpha *= cl(a); fill(c); ink('214,140,96', 0.75, 0.8); for (const q of [0.3, 0.7]) { ell(x + w * q, y + h * 0.28, 0.7, 0.7); fill(`rgba(${GOLD},0.9)`); } g.globalAlpha /= Math.max(0.001, cl(a)); };
  /** 一件皮甲：两肩、胸身、下摆，底边中点在 (x, y)，宽 w */
  const armor = (x, y, w, a = 1) => at(x, y, 0, () => dim(a, () => { g.scale(w / 60, w / 60); for (let r = 5; r >= 0; r--) { const half = [15, 19, 18, 18, 22, 26][r], n = r < 1 ? 4 : 5; for (let c = 0; c < n; c++) { if (r === 0 && (c === 1 || c === 2)) continue; plate(-half + (c * half * 2) / n, -62 + r * 10, (half * 2) / n, 11); } } for (const e of [-1, 1]) for (let n = 2; n >= 0; n--) plate(e * 25 - 7 + e * n * 3, -58 + n * 8, 14, 9, 1, '#64392f'); }));
  /** 旧木头：一截柄，中点在原点 */
  const stick = (len, w, c = BROWN, ln = GOLD, a = 1) => dim(a, () => { path([[-len / 2, -w * 0.42], [len / 2, -w * 0.5], [len / 2, w * 0.5], [-len / 2, w * 0.42]]); g.closePath(); fill(c); ink(ln, 0.95, 1.1); seg(-len * 0.42, 0, len * 0.4, w * 0.08, ln, 0.4, 0.7); });
  /** 宫室：夯土台、粗木柱、平直的大草顶。底边中点 (x, y)，宽 168 */
  const hall = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => {
    for (const [w, y0, h] of [[84, 0, 9], [72, -9, 9]]) { g.beginPath(); g.rect(-w, y0 - h, w * 2, h); fill('#2a2c46'); ink(PALE, 0.8, 1.1); for (const q of [3, 6]) seg(-w + 1, y0 - q, w - 1, y0 - q, PALE, 0.2, 0.5); } for (let n = 0; n < 4; n++) seg(-13, -3 - n * 4.4, 13, -3 - n * 4.4, GOLD, 0.6, 0.9);
    g.beginPath(); g.rect(-62, -58, 124, 40); fill('#0c1327'); for (const q of [-59, -34, 34, 59]) { g.beginPath(); g.rect(q - 4, -58, 8, 40); fill('#4a4330'); ink('214,184,128', 0.85, 0.9); g.beginPath(); g.rect(q - 8, -58, 16, 4); fill('#4a4330'); ink('214,184,128', 0.85, 0.8); }
    path([[-84, -57], [-44, -92], [44, -92], [84, -57]]); g.closePath(); fill('#3d3629'); ink('214,184,128', 0.95, 1.4); for (let n = 0; n <= 34; n++) { const q = n / 34; seg(lerp(-43, 43, q), -91, lerp(-83, 83, q), -55 - (n % 3), '214,184,128', 0.34, 0.6); } seg(-46, -93, 46, -93, '214,184,128', 1, 2.8);
  }); });
  return { ...T, hall, pupil, phase, sword, ge, armor, plate, stick };
}

export const BEATS = [
  { at: '颜回的为人是这样', set: 'lane', dur: 7, p: {} },
  { at: '他选定了中庸', set: 'fork', dur: 8, p: {} },
  { at: '学到一点好的', set: 'gain', dur: 8, p: {} },
  { at: '再也不丢掉', set: 'keep', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

// 三条路，从眼前往远处：左边爬上高崖，右边陷进低沼，中间平平地通到天边。t 从近 0 到远 1
const WAYS = [
  (t) => [lerp(200, 40, t) + Math.sin(t * 15) * 24 * Math.min(1, t * 2.5) * (1.1 - t), lerp(262, 74, t ** 1.1), lerp(17, 1.8, t ** 0.45)],
  (t) => [200, lerp(262, 143, t ** 0.72), lerp(17, 2.2, t ** 0.7)],
  (t) => [lerp(200, 330, t ** 0.85), lerp(262, 208, t) + Math.sin(t * 8) * 4, lerp(17, 5, t ** 0.7)],
];
const TUFTS = (() => { const r = seeded(71), out = []; for (let t = 0; t < 3000 && out.length < 120; t++) { const x = L + r() * (R - L), y = 152 + r() * 140, k = (y - 130) / 130; if (Math.abs(x - 200) < 34 + (y - 150) * 0.2 || (x > 200 && x < 420 && y > 178 && y < 246) || (x > -70 && x < 205 && y < 268)) continue; if (out.every((o) => Math.hypot(o.x - x, (o.y - y) * 2) > 24)) out.push({ x, y, k }); } return out.sort((a, b) => a.y - b.y); })();

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, ring, seg, sky } = K;
  const { basket, bowl, dim, glow, ground, home, hut, lamp, land, line, mat, one, phase, pupil, slip, tree, tuft, village, way } = more(K);
  return {
    /** 穷巷子里的一间小屋：邻家的灯一盏盏熄了，他还在读，竹简一片片亮起来 */
    lane({ s, now }) {
      const F = 222, k = ramp(s, 0.8, 6); land(F);
      for (const [x, q, t] of [[28, 1.25, 0.8], [-62, 1.1, 0.2], [-160, 1.3, 0.5], [-262, 1.1, 0.1], [-366, 1.2, 0.7], [372, 1.25, 0.4], [462, 1.1, 0.9], [560, 1.3, 0.2], [664, 1.1, 0.6], [768, 1.2, 0.3]]) hut(x, F + 2, q, 1 - 0.95 * ramp(k, t * 0.6, t * 0.6 + 0.3));
      home(200, F, 82, 82); mat(188, F - 5, 26); lamp(264, F, 24, 1, now); bowl(142, F, 8, 0.4); glow(200, F - 34, 110, 80, GOLD, 0.1 + 0.5 * k);
      { const N = 3 + Math.round(7 * k), y = F + 17; for (let n = 0; n < N; n++) slip(206 + n * 7, y, 6, 30, ramp(k, n / 11, n / 11 + 0.12)); for (const q of [-8, 8]) seg(203, y + q, 203 + N * 7, y + q, PALE, 0.8, 0.8); const e = 206 + N * 7 + 5 * (1 - k); if (k < 0.99) { ell(e, y, 3 + 7 * (1 - k), 15); fill('#4a4330'); ink(GOLD, 0.9, 1); } }
      pupil(188, F - 21, 8, now, 0.4 + 1.2 * k);
    },
    /** 三条路：他往高崖那边看看，往低沼那边看看，走了中间那条；走过的地方变金 */
    fork({ s, now }) {
      const H = 142; sky(1); hills(H, L, R, 0.9); ground(H);
      // 左边的高崖
      { const M = [[-190, 268], [-150, 216], [-116, 196], [-84, 150], [-58, 158], [-26, 104], [-8, 112], [26, 58], [44, 76], [58, 66], [78, 112], [92, 118], [108, 166], [126, 180], [142, 226], [166, 268]]; path(M); g.closePath(); fill('#1d2a4c'); path(M); ink(PALE, 0.95, 1.4); for (const [a, b, c, d] of [[26, 58, 8, 150], [8, 150, 22, 230], [58, 66, 66, 130], [66, 130, 50, 190], [-26, 104, -46, 180], [-46, 180, -34, 250], [92, 118, 84, 170], [-84, 150, -100, 230]]) { seg(a, b, c, d, PALE, 0.5, 0.9); for (let n = 1; n < 6; n++) { const x = lerp(a, c, n / 6), y = lerp(b, d, n / 6); seg(x, y, x - 9, y + 13, PALE, 0.25, 0.7); } } }
      // 右边的低沼
      ell(332, 214, 82, 27); fill('#1a3352'); ink(LAMP, 0.75, 1.2); for (let n = 0; n < 5; n++) { ell(332 + Math.sin(now * 0.5 + n) * 2, 214, 70 - n * 14, 22 - n * 4.6); ink(LAMP, 0.22, 0.7); } for (const [x, y, q] of [[272, 200, 1], [292, 232, 1.1], [330, 238, 1.2], [372, 232, 1.1], [398, 208, 1], [312, 196, 0.8], [368, 196, 0.8]]) for (let n = -1; n <= 1; n++) { const w = Math.sin(now + x + n) * 1.2, h = (17 + (n ? 0 : 6)) * q; seg(x + n * 4, y, x + n * 5 + w, y - h, '150,206,186', 0.85, 1); if (n) { ell(x + n * 5 + w, y - h - 1, 1.6, 4); fill('#7a5a3a'); } }
      for (const o of TUFTS) tuft(o.x, o.y, 0.35 + o.k * 0.7, now, 0.6);
      const go = ramp(s, 3.6, 7.6), pts = (f, a = 0, b = 1) => { const o = []; for (let t = a; t <= b + 0.001; t += 0.04) o.push(f(Math.min(1, t))); return o; };
      for (const n of [0, 2]) { const P = pts(WAYS[n], 0.06); path([...P.map(([x, y, w]) => [x - w * 0.7, y]), ...P.reverse().map(([x, y, w]) => [x + w * 0.7, y])]); g.closePath(); fill('rgba(120,130,168,0.42)'); ink(PALE, 0.55, 0.9); }
      way(pts(WAYS[1]), 0.15); way([[200, 292, 23], [200, 262, 17]], 0.5); if (go > 0.02) way(pts(WAYS[1], 0, go), 1);
      // 先看两边，再走中间
      const l = ramp(s, 0.4, 1.3) - ramp(s, 1.5, 2.1), r = ramp(s, 2, 2.8) - ramp(s, 3, 3.6), a = WAYS[0](0.16 * l), b = WAYS[2](0.18 * r), c = WAYS[1](go * 0.72), x = go > 0 ? c[0] : 200 + (a[0] - 200) + (b[0] - 200), y = go > 0 ? c[1] : 262 + (a[1] - 262) + (b[1] - 262), z = lerp(8, 4.6, go);
      if (go > 0.02) glow(200, 178, 120 * go, 60 * go, GOLD, 0.32 * go); pupil(x, y - z, z, now, 1);
    },
    /** 路边，一个人伸手帮老人抬起重筐。这一点好，他看见了，收进心里 */
    gain({ s, now }) {
      const F = 226, help = ramp(s, 1, 2.6), fly = ramp(s, 3, 5.4), in_ = ramp(s, 5.3, 6.4); land(F); village(F, now, 215, 0.7); hut(40, F + 2, 1.1, 0.7); tree(-14, F + 2, 1.1, now); line((x) => F + 26 + Math.sin(x * 0.02) * 3, L, R, 0.95);
      // 两个人和一只装满谷子的筐，抬起来，穿过一根扁担
      const lift = help * 20, ax = lerp(60, 92, help); seg(94, F - 27 - lift * 0.6, 178, F - 27 - lift * 0.6, '196,160,112', help, 2.6); for (const e of [-1, 1]) seg(136, F - 27 - lift * 0.6, 136 + e * 13, F - 15 - lift, GOLD, 0.9 * help, 1.1); for (let n = -3; n <= 3; n++) { ell(136 + n * 4, F - 17 - lift - (3 - Math.abs(n)) * 1.6, 4, 3.4); fill('rgb(236,196,112)'); } basket(136, F - lift, 16);
      one(178, F - 16 - lift * 0.5, 7, 0.35); one(ax, F - 16 - lift * 0.5, 7, 0.35 + 0.65 * help); if (help > 0.5) glow(136, F - 30, 70, 50, GOLD, 0.5 * (help - 0.5));
      const X = lerp(330, 292, ramp(s, 0.2, 2)), Y = F + 10; if (fly > 0 && in_ < 1) { const pt = (t) => [lerp(100, X, t), lerp(F - 34, Y, t) - Math.sin(Math.PI * t) * 74]; for (let n = 1; n < 9; n++) { const [x, y] = pt(Math.max(0, fly - n * 0.035)); ell(x, y, 2.4 - n * 0.22, 2.4 - n * 0.22); fill(`rgba(${GOLD},${0.7 - n * 0.07})`); } light(...pt(fly), 3.4, GOLD, 1 - in_); }
      if (in_ > 0 && in_ < 1) ring(X, Y, 11 + in_ * 26, GOLD, 1 - in_, 1.4); pupil(X, Y, 11, now, 1 + in_); if (in_ > 0) for (let n = 0; n < 2; n++) ring(X, Y, 19 + n * 9, GOLD, in_ * (0.8 - n * 0.35), 1.2);
    },
    /** 月亮圆了又缺，树开花、长叶、变红、落雪、又开花，他收着的一点也没少，还越来越多 */
    keep({ s, now }) {
      const F = 230, k = cl(s / 7.4), m = k * 3, done = k >= 0.999; land(F); village(F, now, 205, 0.5); phase(200, 52, 21, done ? 0.5 : (m + 0.5) % 1);
      // 树从开花到绿叶、红叶、落雪，又开花：一年过去了
      const Q = k * 4, season = (n) => cl(1 - Math.abs(Q - n) * 1.25); for (const [x, q] of [[84, 2.1], [316, 2.1], [-120, 1.9], [520, 1.9]]) at(x, F + 4, 0, () => { g.scale(q, q); seg(0, 0, 0, -26, PALE, 0.95, 2.4); for (const [a, b] of [[-11, -36], [10, -37], [0, -46]]) { seg(0, -20, a, b, PALE, 0.9, 1.3); seg(a / 2, (b - 20) / 2, a / 2 + (a > 0 ? 8 : -8), b + 7, PALE, 0.8, 0.9); } for (const [c, f, a] of [[PINK, '#5a3350', season(0) + season(4)], [LEAF, '#1f4a48', season(1)], [ORA, '#6a3c26', season(2)]]) dim(a, () => { for (const [dx, dy, r] of [[-11, -31, 10], [11, -32, 10.5], [0, -43, 13]]) { ell(dx + Math.sin(now + x), dy, r, r * 0.92); fill(f); ink(c, 0.95, 0.9); for (let d = 0; d < 7; d++) { const t = d * 2.4; ell(dx + Math.cos(t) * r * 0.6, dy + Math.sin(t) * r * 0.5, 1.3, 1.3); fill(`rgba(${c},0.9)`); } } }); dim(season(3), () => { for (const [a, b] of [[-11, -37], [10, -38], [0, -47], [-13, -29], [13, -30]]) { ell(a, b, 5, 1.7); fill('#eef3ff'); } }); });
      dim(season(3), () => { ell(200, F + 5, 420, 7); fill('#dfe7f8'); });
      const X = 200, Y = 168, r = 26, n = 2 + 5 * k, hold = ramp(s, 0.2, 1.6); glow(X, Y, 150, 90, GOLD, 0.15 + 0.3 * k); for (let q = 0; q < 6; q++) { const t = cl((k - 0.08 - q * 0.14) / 0.13); if (t > 0 && t < 1) { const e = q % 2 ? 1 : -1, x = lerp(X + e * (120 + q * 9), X, t), y = lerp(F + 8, Y, t) - Math.sin(Math.PI * t) * 34; light(x, y, 3, GOLD, 1); seg(x, y, x + e * 14 * (1 - t), y + 8 * (1 - t), GOLD, 0.6, 1.2); } } pupil(X, Y, r, now, n);
      // 一只敞口的陶碗从底下接住它，好好放着
      const by = Y + lerp(26, 0, hold); dim(hold, () => { g.beginPath(); g.moveTo(X - 50, by + 13); g.bezierCurveTo(X - 46, by + 42, X - 26, by + 54, X - 15, by + 56); g.lineTo(X - 18, by + 64); g.lineTo(X + 18, by + 64); g.lineTo(X + 15, by + 56); g.bezierCurveTo(X + 26, by + 54, X + 46, by + 42, X + 50, by + 13); g.quadraticCurveTo(X, by + 25, X - 50, by + 13); g.closePath(); fill('#6a4630'); ink('236,190,140', 0.95, 1.5); for (const d of [9, 14]) { g.beginPath(); g.moveTo(X - 47 + d * 0.3, by + 13 + d); g.quadraticCurveTo(X, by + 25 + d, X + 47 - d * 0.3, by + 13 + d); ink('236,190,140', 0.6, 1); } });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
