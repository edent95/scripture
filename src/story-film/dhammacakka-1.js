// 《转法轮经》全经的画面。经文讲四个真理，每个三步，一共十二步：画成一只轮子的十二根辐条，一根一根亮起来，最后轮子转出去。
// 从头到尾同一套说法：佛 = 带一圈光芒的金光（不画样子）；五位比丘 = 蓝白光，其中憍陈如 = 橙光，听懂了才变成金光；
// 天神 = 白光；还没走上这条路的随便哪一个人 = 小一点的蓝白光；苦 = 一团红绳缠着暗光；渴爱 = 带钩的红藤；八支道 = 一条路。
// 轮子画成当时普通的木车轮，不用后代的八辐法轮标志。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';
import { LEAF, ORA, PINK, RED, WHITE, brushes } from './mangala-sutta-kit.js';

const GREY = '132,142,172';
export const BEATS = [
  { at: '有一次，世尊', set: 'park', dur: 6, p: { come: 1 } },
  { at: '那里有五位比丘', set: 'park', dur: 6.5, p: { come: 1, five: 1 } },
  { at: '沉溺在欲乐里', set: 'two', dur: 7, p: { a: 1 } },
  { at: '折磨自己', set: 'two', dur: 7, p: { a: 1, b: 1 } },
  { at: '避开了这两个极端', set: 'two', dur: 7, p: { a: 1, b: 1, mid: 1 } },
  { at: '能让人看清', set: 'clear', dur: 7.5, p: {} },
  { at: '圣者的八支道', set: 'eight', dur: 8, p: {} },
  { at: '出生是苦', set: 'life', dur: 7.5, p: {} },
  { at: '和不喜欢的在一起是苦', set: 'three', dur: 7.5, p: {} },
  { at: '五样东西就是苦', set: 'heaps', dur: 7.5, p: {} },
  { at: '到处寻找乐趣', set: 'thirst', dur: 8, p: {} },
  { at: '渴爱有三种', set: 'crave', dur: 7.5, p: {} },
  { at: '就是这同一份渴爱', set: 'letgo', dur: 8, p: {} },
  { at: '是通向苦的止息的路', set: 'way', dur: 8, p: {} },
  { at: '我心中生起了眼', set: 'arise', dur: 7.5, p: {} },
  { at: '应当被彻底了知', set: 'turn', dur: 7, p: { n: 1 } },
  { at: '应当被舍断', set: 'turn', dur: 7, p: { n: 2 } },
  { at: '应当被亲证', set: 'turn', dur: 7, p: { n: 3 } },
  { at: '应当被修习', set: 'turn', dur: 7, p: { n: 4 } },
  { at: '只要这十二步还有一点', set: 'claim', dur: 6.5, p: {} },
  { at: '等到「完全清净了」', set: 'claim', dur: 7, p: { ok: 1 } },
  { at: '我的解脱不可动摇', set: 'last', dur: 8, p: {} },
  { at: '五位比丘听了很欢喜', set: 'glad', dur: 6, p: {} },
  { at: '凡是会生起的', set: 'pass', dur: 8, p: {} },
  { at: '世尊转动了法轮', set: 'wheel', dur: 7, p: { roll: 1 } },
  { at: '地上的天神们高声宣告', set: 'wheel', dur: 7.5, p: { roll: 1, cry: 1 } },
  { at: '四大天王天（', set: 'heavens', dur: 6, p: { up: 1 } },
  { at: '再上去，三十三天', set: 'heavens', dur: 8, p: { up: 8 } },
  { at: '声音一直传到了梵天界', set: 'worlds', dur: 7, p: {} },
  { at: '世间出现了', set: 'worlds', dur: 7.5, p: { shine: 1 } },
  { at: '憍陈如真的懂了', set: 'know', dur: 7, p: {} },
  { at: '从此，他就有了', set: 'onward', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { park: { come: 0, five: 0 }, two: { a: 0, b: 0, mid: 0 }, turn: { n: 0 }, claim: { ok: 0 }, wheel: { roll: 0, cry: 0 }, heavens: { up: 0 }, worlds: { shine: 0 } });

const RND = (() => { const r = seeded(71); return Array.from({ length: 240 }, () => [r(), r(), r(), r()]); })();
/** 五位比丘坐的位置，第三个是憍陈如 */
const FIVE = [[232, 232], [262, 214], [292, 236], [322, 212], [346, 236]];
/** 一个个小世界：[x, y, 半径, 随机数]，离中间越远越小 */
const WORLDS = (() => { const r = seeded(37), out = [[200, 140, 44, 0.5]]; for (let t = 0; t < 9000 && out.length < 120; t++) { const x = L + r() * (R - L), y = -60 + r() * 350, d = Math.hypot((x - 200) / 1.3, y - 140), q = Math.max(7, 25 - d * 0.07) * (0.75 + r() * 0.4); if (out.every(([a, b, c]) => Math.hypot(a - x, b - y) > c + q + 4)) out.push([x, y, q, r()]); } return out; })();
const TREES = [[-350, 204, 0.95], [-250, 196, 1.05], [-150, 204, 0.95], [-62, 190, 0.9], [18, 192, 1.02], [96, 176, 0.62], [250, 174, 0.56], [372, 190, 1], [312, 176, 0.62], [470, 200, 0.95], [560, 194, 1.05], [660, 204, 0.95], [760, 196, 1.05]];

const sets = (K0) => {
  const K = brushes(K0);
  const { g, along, at, bird, bowl, buddha, curve, dash, deer, deva, dim, ell, fill, flame, flower, glow, grass, ground, hills, hooks, hut, ink, jar, lamp, light, part, path, pool, ring, road, seat, seg, shape, shout, sky, smoke, steps, tangle, thorns, tree } = K;
  const one = (x, y, r = 5, a = 1, c = LAMP) => { light(x, y, r, c, a); ring(x, y, r * 2, c, 0.75 * a, 1); };
  const disc = (x, y, r, c, a = 1) => { ell(x, y, r, r); fill('#101a34'); ring(x, y, r, c, 0.95 * a, 1.4); };
  const inside = (x, y, r, f) => { g.save(); ell(x, y, r - 1, r - 1); g.clip(); f(); g.restore(); };
  const fruit = (x, y, k = 1) => { for (const [dx, dy] of [[-6, 0], [6, 0], [0, -8]]) { ell(x + dx * k, y + dy * k, 5.4 * k, 6 * k); fill('#7c5a34'); ink(GOLD, 1, 1); } };
  const woods = (now, half, lit = 0.9) => TREES.forEach(([x, y, k], n) => { if (Math.abs(x - 200) < half + 70) tree(x, y, k, now, lit, n); });
  /** 木车轮：on[n] 第 n 根辐条亮了多少（没有就全亮），rim 轮圈合上多少 */
  const wheel = (x, y, r, roll, { on, rim = 1, from = 0, a = 1 } = {}) => dim(a, () => {
    if (!on) glow(x, y, r * 1.7, r * 1.7, GOLD, 0.35);
    for (let n = 0; n < 12; n++) { const k = on ? on[n] : 1, t = -Math.PI + (n + 0.5) * (TAU / 12) + roll, c = Math.cos(t), z = Math.sin(t); dash(() => seg(x + c * r * 0.2, y + z * r * 0.2, x + c * r * 0.88, y + z * r * 0.88, PALE, 0.45 * (1 - k), 1), [2, 4]); if (k > 0.01) { seg(x + c * r * 0.2, y + z * r * 0.2, x + c * r * lerp(0.2, 0.88, k), y + z * r * lerp(0.2, 0.88, k), GOLD, 1, Math.max(2, r * 0.055)); const m = lerp(0.2, 0.6, k); ell(x + c * r * m, y + z * r * m, Math.max(1.4, r * 0.045), Math.max(1.4, r * 0.045)); fill('#ffe29e'); } }
    for (const [q, w] of [[1, 2.2], [0.88, 1.3]]) { ring(x, y, r * q, PALE, 0.4, 1); g.beginPath(); g.arc(x, y, r * q, -Math.PI + roll + from * TAU, -Math.PI + roll + (from + rim) * TAU); ink(GOLD, 1, w); }
    for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + roll - Math.PI; if (((n / 12 - from) % 1 + 1) % 1 <= rim + 0.001) seg(x + Math.cos(t) * r * 0.88, y + Math.sin(t) * r * 0.88, x + Math.cos(t) * r, y + Math.sin(t) * r, GOLD, 0.7, 1); }
    ell(x, y, r * 0.2, r * 0.2); fill('#3a3222'); ink(GOLD, 1, 1.6); light(x, y, r * 0.08, GOLD, 1);
  });

  /** 高声宣告：头顶上一束短线，一长一短地跳 */
  const cry = (x, y, r, c, a, t, h) => { for (let n = 0; n < 5; n++) { const w = -Math.PI / 2 + (n - 2) * 0.42, q = r + h * (0.55 + 0.45 * Math.abs(Math.sin(t * 2.6 + n))); seg(x + Math.cos(w) * r, y + Math.sin(w) * r, x + Math.cos(w) * q, y + Math.sin(w) * q, c, 0.95 * a, 1.4); } };

  /** 四个真理的四个小图。k 走到第几步：1 认出它，2 知道该做什么，3 做到了 */
  const truth = (n, x, y, r, k, now) => {
    const done = cl(k - 2); disc(x, y, r, n < 2 ? RED : GOLD, Math.max(0.25, cl(k))); if (done > 0) { ring(x, y, r + 4, GOLD, done, 1.8); glow(x, y, r * 1.8, r * 1.7, GOLD, 0.35 * done); }
    dim(Math.max(0.1, cl(k)), () => inside(x, y, r, () => {
      if (n === 0) { tangle(x, y, r * 0.82, 1, now); if (done > 0) { glow(x, y, r, r, GOLD, 0.7 * done); light(x, y, r * 0.17, GOLD, done); } } // 苦：里里外外都照清楚了
      if (n === 1) { hooks(x, y, r * 0.9, 1 - done, now, 9); light(x, y, r * 0.12, LAMP, 1); if (done > 0) for (let m = 0; m < 4; m++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([x + (m - 1.5) * r * 0.2 + (q - 0.5) * r * 0.75, y + r * 0.66 + Math.sin(q * 6 + m * 1.7) * r * 0.07]); path(pts); ink(GREY, 0.9 * done, 1.2); } } // 渴爱：断了，掉在底下
      if (n === 2) { pool(x, y + r * 0.42, r * 0.72, r * 0.2, cl(k)); one(x, lerp(y - r * 0.62, y + r * 0.34, ease(done)), r * 0.13, 1, done > 0.5 ? GOLD : LAMP); for (let m = 0; m < 3; m++) { ell(x, y + r * 0.42, r * (0.2 + m * 0.2), r * (0.05 + m * 0.055)); ink(GOLD, done, 1); } } // 止息：自己到了那池静水
      if (n === 3) { const w = road(x + 2, y - r * 0.6, x, y + r, 1.4, r * 0.5, { bend: r * 0.12, edge: GOLD }); glow(x + 2, y - r * 0.6, r * 0.7, r * 0.4, GOLD, 0.8); const u = lerp(0.95, 0.12, ease(done)); for (let q = 0.95; q > u; q -= 0.09) { const [a, b] = w(q); ell(a, b, 1 + q * 2, 0.6 + q); fill(`rgba(${GOLD},0.95)`); } const [a, b] = w(u); light(a, b - 3, lerp(2.4, 4, u), done > 0.5 ? GOLD : LAMP, 1); } // 路：走到头了
    }));
  };

  return {
    // 鹿野苑：树、鹿；佛一路走来，五个人后来坐到旁边
    park({ s, now, p, half }) {
      sky(1); hills(176, 0.8); ground(178); woods(now, half); grass(196, 262, 80);
      deer(304, 192, 0.5, 0, 1); deer(66, 212, 0.8, 0, lerp(1, 0, ramp(s + p.five * 9, 1.5, 3))); deer(-120, 226, 0.84, 0, 1); deer(520, 222, 0.84, 0, 0, -1); deer(640, 236, 0.9, 0, 1);
      const w = curve(-60, 262, 60, 262, 156, 226), q = Math.max(p.come, 0); steps(w, q, GOLD, 0.7); const [x, y] = along(w, q); if (q > 0.97) seat(156, 228); buddha(x, y - 22, now, 1.15);
      FIVE.forEach(([fx, fy], n) => { const k = ramp(p.five, n * 0.1, 0.6 + n * 0.1); if (k > 0.01) one(lerp(fx + 210, fx, k), fy - Math.abs(Math.sin(now * 4 + n)) * 2 * (1 - k), 4.8, 1, n === 2 ? ORA : LAMP); });
      if (p.five > 0.6) shout(156, 204, 0.75 * ramp(p.five, 0.6, 1), 130);
    },

    // 左边陷在享乐里，越陷越深；右边在刺和火里熬自己，越熬越暗；中间一条路，从两边当中过去
    two({ s, now, p }) {
      const m = p.mid; sky(1); hills(140, 0.8); ground(142);
      if (m > 0.01) { glow(200, 140, 120, 46, GOLD, 0.6 * m); road(200, 142, 200, 330, 2, 46, { edge: m > 0.5 ? GOLD : PALE, a: 0.5 + 0.45 * m }); }
      // 左：花、果、酒罐、鼓，底下是陷人的泥
      const a = p.a, sink = ramp(a, 0.2, 1); glow(78, 210, 110, 60, PINK, 0.28 * a); ell(76, 222, 78, 26); fill('#2c1f3a'); ink(PINK, 0.8 * Math.max(0.3, a), 1.2); for (let n = 1; n < 4; n++) { ell(76, 222 + n * 1.5, 78 - n * 17 + Math.sin(now * 0.9 + n) * 2, 26 - n * 6); ink(PINK, 0.32, 0.8); }
      dim(Math.max(0.25, a), () => { jar(28, 206, 44, 1); fruit(54, 194, 0.85); at(122, 190, 0, () => { shape([[-16, -14], [0, -20, 16, -14], [16, 8], [0, 14, -16, 8], [-16, -14]]); g.closePath(); fill('#22304f'); ink(GOLD, 0.95, 1.2); for (const d of [-1, 1]) { ell(d * 16, -3, 4, 11); fill('#2b3a5e'); ink(GOLD, 0.95, 1.1); } }); for (const [x, y, r] of [[136, 222, 8], [18, 222, 8], [108, 241, 8], [42, 240, 7]]) flower(x, y, r); });
      { const y = lerp(190, 212, sink) - Math.max(0, Math.sin(now * 1.7)) * 2.5 * sink; glow(76, y, 26, 22, LAMP, 0.3); g.beginPath(); g.arc(76, y, lerp(5.6, 9, sink), 0, TAU); fill(`rgba(${LAMP},${lerp(1, 0.8, sink)})`); ring(76, y, lerp(11, 16, sink), LAMP, 0.9, 1.4);
        // 下半身陷在里面，泥面一圈圈；刚往上挣一点就被两边的黏条扯回去
        if (sink > 0.02) dim(sink, () => { ell(76, 226, 36, 13); fill('#3a2848'); for (let n = 0; n < 3; n++) { ell(76, 219 + n * 2, 20 + n * 13 + Math.sin(now * 1.4 + n), 4 + n * 3.4, 0, 0, Math.PI); ink(PINK, 0.95 - n * 0.25, 1.4); } for (const d of [-1, 1]) { path(curve(76 + d * 58, 216, 76 + d * 34, 200, 76 + d * 7, y - 1, 12)); ink(PINK, 0.95, 2); } }); }
      // 右：荆棘、炭火
      const b = p.b, X = 324; if (b > 0.01) { glow(X, 206, 100, 66, RED, 0.34 * b); dim(b, () => { for (let n = 0; n < 7; n++) { const x = X - 66 + n * 22; thorns(curve(x, 244, x + (n % 2 ? 16 : -16), 214, x + (n % 2 ? -5 : 7), 180 - (n % 3) * 9, 14), '190,110,96', 1, 1); } }); for (let n = 0; n < 5; n++) flame(X - 48 + n * 24, 246, (30 + (n % 2) * 12) * b, now, n); }
      if (b > 0.01) one(X, lerp(196, 208, b), lerp(5.4, 3.4, b), Math.min(b * 4, lerp(1, 0.6, b))); if (b > 0.5) smoke(X, 204, b, now, 3, 40);
      // 中间：佛自己走过来的路
      if (m > 0.01) { const y = lerp(268, 176, ramp(m, 0.1, 1)); dash(() => {}, []); for (let q = 270; q > y + 16; q -= 11) { ell(200 + (Math.round(q / 11) % 2 ? 4 : -4), q, 3.2, 1.8); fill(`rgba(${GOLD},0.9)`); } buddha(200, y, now, 0.8 * ramp(m, 0, 0.15) + 0.01); }
    },

    // 路往前走，雾一层层让开，走到一池静水
    clear({ s, now }) {
      const k = ramp(s, 0.4, 6.4), H = 130; sky(lerp(0.7, 1, k)); hills(H, 0.9); ground(H + 1); pool(200, H + 7, 58, 6, ramp(s, 3.6, 6)); glow(200, H, 150, 70, GOLD, 0.55 * ramp(s, 3.6, 6.4));
      const w = road(200, H + 12, 200, 320, 3, 44, { bend: 34, edge: GOLD }), u = lerp(0.86, 0.2, k); for (let q = 0.9; q > u + 0.05; q -= 0.05) { const [a, b] = w(q); ell(a, b, 1 + q * 3, 0.6 + q * 1.6); fill(`rgba(${GOLD},0.85)`); }
      grass(H + 34, 262, 50); const [x, y] = w(u); one(x, y - 6, lerp(4.4, 7, u), 1); ring(x, y - 6, lerp(12, 20, u), GOLD, 0.9 * k, 1.2);
      for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n], d = a < 0.5 ? -1 : 1, gone = ramp(s, 4.6 - b * 3.4, 6.4 - b * 2.6), X = 200 + d * (10 + Math.abs(a - 0.5) * 760) + d * gone * 190, Y = 122 + b * 112; dim((1 - 0.75 * gone) * 0.92, () => { const W = 60 + c * 40, Z = 11 + b * 8; ell(X + Math.sin(now * 0.4 + n) * 3, Y, W, Z); fill('#2a3555'); for (let m = 0; m < 3; m++) { ell(X + Math.sin(now * 0.4 + n) * 3, Y + m * 2, W * (1 - m * 0.2), Z * (1 - m * 0.2), 0, 3, 6.2); ink(PALE, 0.55 - m * 0.15, 0.9); } }); }
    },

    // 八样，一样一根线，合成同一条路
    eight({ s, now }) {
      sky(0.9); hills(262, 0.6); 
      const pic = [
        (x, y) => { lamp(x - 2, y + 10, 0.95, now); }, // 见解：看得见
        (x, y) => { path(curve(x - 17, y + 7, x, y + 20, x + 18, y + 6, 12)); g.closePath(); fill('#5a4630'); ink(GOLD, 1, 1.5); seg(x, y + 11, x, y - 19, GOLD, 1, 1.6); shape([[x + 2, y - 17], [x + 19, y - 8, x + 14, y + 4], [x + 8, y + 2, x + 2, y + 4]]); g.closePath(); fill('#8f9cc4'); ink(LAMP, 1, 1.1); for (const m of [0, 1]) seg(x - 20 + m * 6, y + 17 + m * 2, x + 4 + m * 12, y + 17 + m * 2, PALE, 0.7, 1); }, // 意向：扬起帆，朝着一个方向
        (x, y) => { light(x - 15, y + 8, 4, LAMP, 1); light(x + 16, y + 3, 3.4, LAMP, 0.9); for (let m = 0; m < 9; m++) { const t = (now * 0.2 + m / 9) % 1; ell(lerp(x - 9, x + 11, t), y + lerp(6, 2, t) - Math.sin(Math.PI * t) * (7 + (m % 3) * 3), 1.4, 1.4); fill(`rgba(${GOLD},${0.35 + 0.65 * Math.sin(Math.PI * t)})`); } }, // 言语：一粒一粒的话，从一个人到另一个人
        (x, y) => { light(x - 14, y - 12, 3.4, LAMP, 1); path(curve(x - 9, y - 12, x + 6, y - 14, x + 7, y - 4, 10)); ink(GOLD, 0.95, 1.4); bowl(x + 5, y + 6, 0.62, 1); light(x + 18, y + 9, 3.2, LAMP, 1); }, // 行为：给
        (x, y) => { jar(x - 7, y + 15, 26, 1); for (let m = 0; m < 3; m++) { shape([[x + 7 + m * 4, y + 15], [x + 7 + m * 4, y, x + 9 + m * 5, y - 10 + m * 3]]); ink(GOLD, 1, 1.4); } }, // 谋生：做活、种田
        (x, y) => { for (let m = 0; m < 4; m++) path([[x - 18 + m * 9, y + 14 - m * 8], [x - 9 + m * 9, y + 14 - m * 8], [x - 9 + m * 9, y + 6 - m * 8]]), ink(PALE, 1, 1.5); const m = (now * 0.6) % 3.4, q = Math.floor(m), f = ease(cl((m - q) * 2)); light(x - 14 + Math.min(3, q + f) * 9, y + 8 - Math.min(3, q + f) * 8, 3.2, LAMP, 1); }, // 努力：一级一级上去
        (x, y) => { light(x + 6, y - 5, 3.6, LAMP, 1); for (let m = 0; m < 4; m++) { ell(x - 17 + m * 7.5, y + 11 + (m % 2) * 3, 2.6, 1.5); fill(`rgba(${GOLD},1)`); } }, // 念：每一步都清楚
        (x, y) => { ell(x, y + 13, 23, 6); fill('#27508c'); ink(LAMP, 0.9, 1.2); seg(x - 13, y + 12, x - 4, y + 12, LAMP, 0.7, 1); seg(x + 3, y + 15, x + 12, y + 15, LAMP, 0.7, 1); light(x, y - 5, 5, GOLD, 1); }, // 定：水不动，光也不摇
      ];
      // 上排的线从下排中间穿下去；八根并排合拢，合成一条路
      const w = ramp(s, 5, 7), at0 = (n) => [74 + (n % 4) * 84, n < 4 ? 14 : 88], M = 166, order = [1, 3, 4, 6, 0, 2, 5, 7]; glow(200, 236, 150, 60, GOLD, 0.5 * w);
      dim(w, () => { path([[180, M], [220, M], [262, 330], [138, 330]]); g.closePath(); fill('#2b3c69'); for (const d of [-1, 1]) seg(200 + d * 20, M, 200 + d * 62, 330, GOLD, 1, 2); });
      pic.forEach((f, n) => { const [x, y] = at0(n), q = ramp(s, 0.7 + n * 0.45, 2.3 + n * 0.45), X = 200 + (order[n] - 3.5) * 5, x0 = n < 4 ? [116, 197, 203, 284][n] : x; const c = [...(n < 4 ? curve(x + (n < 2 ? 18 : -18), y + 26, x0, y + 32, x0, y + 56, 12) : [[x, y + 27]]), [x0, 118], ...curve(x0, 120, x0, 146, lerp(x0, X, 0.6), 153, 10), ...curve(lerp(x0, X, 0.6), 153, X, 158, X, M, 10)]; path(part(c, q)); ink(GOLD, 0.95, 1.8); const e = (order[n] - 3.5) * 15.5; if (w > 0.01) seg(X, M, lerp(X, 200 + e, w), lerp(M, 330, w), GOLD, 0.4 * w, 1.1); });
      pic.forEach((f, n) => { const [x, y] = at0(n), a = ramp(s, 0.1 + n * 0.45, 0.9 + n * 0.45); dim(lerp(0.15, 1, a), () => { glow(x, y, 34, 28, GOLD, 0.22); f(x, y); path([[x - 24, y + 20], [x + 24, y + 20], [x + 21, y + 26], [x - 21, y + 26]]); g.closePath(); fill('#3a3a4c'); ink(GOLD, 0.95, 1.3); }); });
      dim(w, () => { for (let n = 0; n < 5; n++) { ell(200 + (n % 2 ? 5 : -5), 184 + n * 9, 2.4 + n * 0.25, 1.4); fill(`rgba(${GOLD},1)`); } one(200, 230, 6, 1); });
    },

    // 生、老、病、死
    life({ s, now }) {
      sky(0.8); hills(204, 0.7); ground(206); const k = (n) => ramp(s, 0.2 + n * 1.4, 1.4 + n * 1.4), X = [52, 150, 248, 346];
      X.forEach((x, n) => { if (n) { dash(() => seg(X[n - 1] + 26, 166, lerp(X[n - 1] + 26, x - 26, k(n)), 166, RED, 0.85, 1.4), [3, 4]); } });
      // 生：布兜里一点小光，哭着
      dim(k(0), () => { seg(28, 206, 40, 116, PALE, 0.9, 2); seg(76, 206, 64, 116, PALE, 0.9, 2); seg(36, 120, 68, 120, PALE, 0.9, 2); shape([[41, 122], [34, 172, 52, 176], [70, 172, 63, 122]]); ink(LAMP, 0.95, 1.4); shape([[38, 156], [40, 176, 52, 177], [64, 176, 66, 156], [52, 164, 38, 156]]); g.closePath(); fill('#3a4a78'); ink(LAMP, 1, 1.2); light(52, 154, 5, LAMP, 1); for (let n = 0; n < 7; n++) { const t = Math.PI * (1.1 + n * 0.133), q = 17 + Math.sin(now * 9 + n) * 2; seg(52 + Math.cos(t) * 11, 154 + Math.sin(t) * 11, 52 + Math.cos(t) * q, 154 + Math.sin(t) * q, RED, 0.95, 1.4); } });
      // 老：光弱了，拄着一根杖
      dim(k(1), () => { const w = Math.sin(now * 2.4) * 1.6; light(146 + w, 176, 4.6, LAMP, 0.5 + 0.08 * Math.sin(now * 6)); ring(146 + w, 176, 10, PALE, 0.5, 1); shape([[162, 206], [160 + w, 180, 160 + w, 162], [160 + w, 154, 152 + w, 156]]); ink(ORA, 0.95, 2.2); });
      // 病：躺在席子上，忽明忽暗，热得发红
      dim(k(2), () => { ell(248, 200, 34, 6.5); fill('#2a3150'); ink(PALE, 0.95, 1.1); glow(244, 186, 40, 30, RED, 0.6); light(244, 189, 4.8, LAMP, 0.6 + 0.35 * Math.sin(now * 7)); for (let n = 0; n < 3; n++) { const pts = []; for (let q = 0; q < 26; q += 2) pts.push([232 + n * 12 + Math.sin(q * 0.4 + now * 3 + n) * 2.4, 176 - q]); path(pts); ink(RED, 0.9, 1.3); } jar(286, 206, 22, 0.95); });
      // 死：只剩一圈，放在柴堆上，盖着花
      dim(k(3), () => { for (let r = 0; r < 3; r++) for (let n = 0; n < 5 - r; n++) { ell(322 + n * 12 + r * 6, 200 - r * 9, 6, 4.6); fill('#3a3a4c'); ink(PALE, 0.95, 1); ell(322 + n * 12 + r * 6, 200 - r * 9, 2.4, 1.8); ink(PALE, 0.6, 0.7); } ring(346, 162, 10, PALE, 1, 1.8); for (const d of [-22, -11, 11, 22]) flower(346 + d, 174, 5, GREY); });
    },

    // 挤在讨厌的旁边；被隔开；够不着
    three({ s, now }) {
      sky(0.8); hills(262, 0.6); const k = (n) => ramp(s, 0.2 + n * 1.9, 1.8 + n * 1.9), P = [[82, 104], [318, 104], [200, 200]]; P.forEach(([x, y], n) => { glow(x, y, 100, 90, RED, 0.24 * k(n)); disc(x, y, 62, RED, lerp(0.3, 1, k(n))); });
      const spiky = (x, y, z) => { glow(x, y, z * 3, z * 3, RED, 0.6); for (let m = 0; m < 12; m++) { const t = (m / 12) * TAU, q = z * (1.7 + 0.35 * Math.sin(now * 6 + m * 2)); seg(x + Math.cos(t) * z * 0.9, y + Math.sin(t) * z * 0.9, x + Math.cos(t) * q, y + Math.sin(t) * q, RED, 1, 1.6); } light(x, y, z * 0.7, RED, 1); };
      dim(lerp(0.15, 1, k(0)), () => inside(...P[0], 62, () => { const [x, y] = P[0], d = lerp(46, 17, k(0)), j = Math.sin(now * 11) * 1.4; spiky(x + d, y, 13); one(x - 14 + j, y, 5, 1); for (const q of [-1, 1]) { shape([[x - 52, y + q * 28], [x, y + q * 24, x + 52, y + q * 28]]); ink(PALE, 0.95, 2.2); for (let m = -4; m <= 4; m++) seg(x + m * 11, y + q * 26, x + m * 11, y + q * 60, PALE, 0.35, 0.9); } }));
      dim(lerp(0.15, 1, k(1)), () => inside(...P[1], 62, () => { const [x, y] = P[1], d = lerp(9, 40, k(1)); path([[x - 13, y - 64], [x - 7, y - 30], [x - 15, y], [x - 8, y + 30], [x - 14, y + 64], [x + 14, y + 64], [x + 7, y + 30], [x + 15, y], [x + 8, y - 30], [x + 14, y - 64]]); g.closePath(); dim(k(1), () => { fill('#27477a'); ink(LAMP, 0.95, 1.2); }); one(x - d, y, 5, 1); one(x + d, y, 5, 1, PINK); dash(() => { path(curve(x - d + 10, y - 3, x, y - 22, x + d - 10, y - 3)); ink(PINK, 0.9, 1.2); }, [2, 5]); for (const q of [-1, 1]) for (let m = 0; m < 2; m++) { const t = (now * 0.5 + m / 2 + (q > 0 ? 0.2 : 0)) % 1; ell(x + q * d + (m ? 4 : -4), y + 12 + t * 24, 1.5, 2.6); fill(`rgba(${LAMP},${Math.sin(Math.PI * t)})`); } }));
      dim(lerp(0.15, 1, k(2)), () => inside(...P[2], 62, () => { const [x, y] = P[2], hop = Math.abs(Math.sin(now * 2.6)) * 13; seg(x - 64, y + 44, x + 64, y + 44, PALE, 0.8, 1.2); shape([[x + 64, y - 40], [x + 30, y - 46, x - 6, y - 38]]); ink(PALE, 1, 3); for (const [a, b, r] of [[34, -48, 0.4], [18, -40, -0.6], [48, -36, 1]]) { ell(x + a, y + b, 9, 4, r); fill('#1c3340'); ink(LEAF, 0.95, 1); } seg(x - 4, y - 38, x - 4, y - 32, PALE, 1, 1.2); fruit(x - 4, y - 22, 0.95); one(x - 4, y + 33 - hop, 5, 1); for (let m = -1; m <= 1; m++) { dash(() => seg(x - 4 + m * 7, y + 20 - hop, x - 4 + m * 4, y + 6 - hop * 0.6, RED, 0.95, 1.4), [3, 3]); } }));
    },

    // 五堆东西，人用红绳紧紧抓住，当成「我」；可是每一堆都在漏
    heaps({ s, now }) {
      sky(0.8); hills(228, 0.6); ground(230); const C = [200, 92], P = [[48, 206], [124, 206], [200, 206], [276, 206], [352, 206]], k = (n) => ramp(s, 0.3 + n * 0.7, 1.4 + n * 0.7), leak = ramp(s, 4.4, 7);
      P.forEach(([x, y], n) => { const q = k(n), w = curve(C[0] + (n - 2) * 3, C[1] + 8, lerp(C[0], x, 0.75), 128, x, y - 20 + 8 * leak, 20); path(part(w, q)); ink(RED, 1, 2.4); path(part(w, q)); ink('255,190,160', 0.7, 0.7); });
      const pic = [(x, y) => jar(x, y + 2, 22, 1), (x, y) => { flame(x - 9, y + 2, 19, now, 1); ell(x + 11, y - 1, 11, 4); fill('#27508c'); ink(LAMP, 1, 1.2); seg(x + 5, y - 1, x + 13, y - 1, LAMP, 0.8, 1); } /* 感受：烫的火，凉的水 */, (x, y) => { for (const [d, h, e, c, k] of [[-13, 1, 0.94, '#8a6238', 'g'], [2, -5, 0.8, '#6f7ca6', 'p'], [15, 2, 0.6, '#8a4a5a', 'r']]) { path([[-9, 0], [-10, -6], [-4, -13], [5, -11], [10, -4], [8, 0]].map(([a, b]) => [x + d + a * e, y + h + b * e * (k === 'r' ? 0.8 : 1.15)])); g.closePath(); fill(c); ink(k === 'g' ? GOLD : k === 'p' ? LAMP : PINK, 1, 1.2); } } /* 认出东西：颜色大小不同的石子 */, (x, y) => { for (const [d, h, e] of [[-13, 11, -5], [-5, 19, -3], [4, 15, 5], [13, 22, 4]]) { const w = Math.sin(now * 1.2 + d) * 1.5; shape([[x + d, y + 4], [x + d, y - h * 0.5, x + d + e + w, y - h]]); ink(LEAF, 1, 1.6); for (const z of [-1, 1]) { ell(x + d + e + w + z * 3.4, y - h - 1, 3.6, 1.7, z * -0.5); fill(`rgba(${LEAF},0.95)`); } } } /* 起心动念：冒出来的芽 */, (x, y) => { light(x, y - 8, 4.4, LAMP, 1); for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU; seg(x + Math.cos(t) * 8, y - 8 + Math.sin(t) * 8, x + Math.cos(t) * 13, y - 8 + Math.sin(t) * 13, LAMP, 0.9, 1.1); } }];
      P.forEach(([x, y], n) => dim(lerp(0.2, 1, k(n)), () => { const h = lerp(24, 14, leak); shape([[x - 32, y + 24], [x - 12, y + 24 - h * 1.3, x, y + 24 - h * 1.3], [x + 12, y + 24 - h * 1.3, x + 32, y + 24]]); g.closePath(); fill('#3a3a4c'); ink(GOLD, 0.95, 1.2); for (let m = 0; m < 12; m++) { const [a, b] = RND[n * 12 + m]; ell(x - 20 + a * 40, y + 22 - b * h * 0.5, 1, 0.8); fill(`rgba(${GOLD},0.8)`); } for (const o of [0, 5]) { ell(x, y + 11 + o, 20 + o * 1.3, 4, 0, 0, Math.PI); ink(RED, ramp(k(n), 0.9, 1), 1.8); } pic[n](x, y + (24 - h) * 0.8 - 4); for (const [o, h1] of [[-1, 5], [1, 4]]) { shape([[x + o * 40 - 13, y + 24 + 14 * leak], [x + o * 40, y + 24 + (14 - h1 * 2) * leak, x + o * 40 + 13, y + 24 + 14 * leak]]); fill(`rgba(${GOLD},${0.35 * leak})`); } for (let m = 0; m < 10; m++) { const t = (now * 0.35 + m / 10) % 1, e = m % 2 ? 1 : -1; ell(x + e * (22 + t * 16 + (m % 3) * 2), y + 16 + t * 20, 1.4, 1.5); fill(`rgba(${GOLD},${leak * (1 - t)})`); } }));
      one(C[0] + Math.sin(now * 5) * 1.2, C[1], 7, 1); ring(C[0], C[1], 19, RED, 0.9 * k(4), 1.6);
    },

    // 口渴的人一池一池跑过去：到了一池，水就干了，又看见前面还有一池
    thirst({ s, now }) {
      sky(0.8); hills(172, 0.7); ground(174); const P = [[48, 206], [120, 238], [196, 204], [268, 238], [352, 202]], k = Math.min(3.94, cl(s / 7.2) * 3.95), i = Math.min(3, Math.floor(k)), f = ease(cl((k - i) * 1.15));
      P.forEach(([x, y], n) => { const dry = n < 4 ? ramp(k, n - 0.05, n + 0.45) : 0; dim(1 - dry, () => { pool(x, y, 30, 9, n === 4 || n > k ? 1 : 0.3); if (n > k) for (let m = 0; m < 3; m++) { const t = (now * 0.5 + m / 3) % 1; seg(x - 12 + m * 12, y - 12 - t * 8, x - 12 + m * 12, y - 17 - t * 8, GOLD, Math.sin(Math.PI * t), 1.4); } }); if (dry > 0.02) dim(dry, () => { ell(x, y, 30, 9); fill('#2a2734'); ink(GREY, 0.9, 1.1); for (const [a, b, c, d] of [[-20, 0, -6, -3], [-6, -3, 2, 4], [2, 4, 18, 1], [-6, -3, -2, -8], [2, 4, 0, 8]]) seg(x + a, y + b, x + c, y + d, GREY, 0.9, 1); }); });
      const pts = [[-30, 214], ...P.slice(0, i + 1).map(([x, y]) => [x, y - 10])]; const a = P[i], b = P[i + 1], x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f) - 10 - Math.sin(Math.PI * f) * 14; pts.push([x, y]); path(pts); ink(RED, 0.95, 1.8); hooks(x, y, 30, 0.95, now, 9); one(x, y, 5.6, 1);
      dash(() => seg(382, 192, R, 182, RED, 0.6, 1.2), [3, 5]); for (const q of [470, 560, 650, 740]) pool(q, 204 + (q % 4) * 8, 30, 9, 1);
    },

    // 想要享受；想要一直在；想要消失
    crave({ s, now }) {
      sky(0.8); hills(262, 0.6); const k = (n) => ramp(s, 0.2 + n * 1.7, 1.9 + n * 1.7), P = [[74, 140], [200, 140], [326, 140]], r = 58;
      P.forEach(([x, y], n) => { const a = k(n); glow(x, y, 96, 92, RED, 0.26 * a); disc(x, y, r, RED, lerp(0.3, 1, a)); dim(lerp(0.15, 1, a), () => inside(x, y, r, () => {
        if (n === 0) { const Q = [[-34, -22], [30, -34], [38, 18], [-22, 36]]; Q.forEach(([a1, b1], m) => { const c = curve(x, y, x + a1 * 0.5 + (m % 2 ? 10 : -10), y + b1 * 0.5, x + a1 * 0.76, y + b1 * 0.76); path(part(c, a)); ink(RED, 1, 1.7); const [ex, ey] = along(c, a); g.beginPath(); g.arc(ex, ey, 4, 0.4, 4); ink(RED, 1, 1.6); }); flower(x - 34, y - 22, 10); fruit(x + 30, y - 32, 0.9); jar(x - 22, y + 50, 27, 1); flower(x + 38, y + 18, 10, GOLD); one(x, y, 5, 1); }
        // 一直在：自己这盏灯怕它灭，抓着一罐又一罐油往里倒，满得溢出来还要倒
        // 不想在了：同一盏灯，拿一只黑罩子往下扣，要把它闷掉
        if (n > 0) {
          const Y = y + 14, big = n === 1 ? a : 0, low = n === 2 ? a : 0; seg(x, Y + 16, x, y + 44, PALE, 0.95, 2.4); ell(x, y + 45, 14, 3.4); fill('#22304f'); ink(PALE, 0.95, 1.1);
          glow(x, Y - 8, 34 + 8 * big, 34 + 8 * big, ORA, lerp(0.3, 0.42, big) * (1 - 0.6 * low)); shape([[x - 19, Y + 4], [x - 15, Y + 17, x, Y + 17], [x + 15, Y + 17, x + 19, Y + 4]]); g.closePath(); fill('#1a2747'); ink(GOLD, 1, 1.5); flame(x + 6, Y + 5, 24 + 18 * big - 8 * low, now, n, 1, ORA, GOLD);
          if (n === 1) {
            const jx = x - 27, jy = y - 27; path(curve(x - 62, y + 26, x - 58, y - 20, jx - 9, jy - 3, 14)); ink(RED, a, 2.4); g.beginPath(); g.arc(jx - 3, jy - 5, 9, 1.4, 5); ink(RED, a, 2.4);
            at(jx, jy, 1.95 * a, () => jar(0, 15, 33, 1)); path(curve(x - 13, y - 19, x - 9, y - 14, x - 10, Y + 4, 10)); ink('255,214,130', ramp(a, 0.7, 1), 2.6);
            for (const d of [-1, 1]) for (let v = 0; v < 3; v++) { const t = (now * 0.5 + v / 3 + (d > 0 ? 0.2 : 0)) % 1; ell(x + d * 20, Y + 6 + t * 26, 1.7, 2.8); fill(`rgba(255,214,130,${a * (1 - t)})`); } for (const [q, b] of [[22, 46], [33, 40], [44, 32]]) jar(x + q, y + b, 23, 1);
          }
          if (n === 2) {
            // 一只宽口的黑盆倒过来往下扣，还没盖严，底下的火苗已经缩得很小
            const top = lerp(y - 70, y - 35, a) + Math.sin(now * 1.5) * 1.2; dim(ramp(a, 0, 0.2), () => { shape([[x - 35, top + 21], [x - 31, top - 1, x - 12, top - 1], [x + 12, top - 1], [x + 31, top - 1, x + 35, top + 21]]); g.closePath(); fill('#05070f'); ink(PALE, 1, 1.6); seg(x - 36, top + 21, x + 36, top + 21, PALE, 1, 2.4); shape([[x - 28, top + 16], [x - 25, top + 5, x - 12, top + 4]]); ink(PALE, 0.5, 1);
              path(curve(x + 60, y + 24, x + 60, top + 6, x + 38, top + 13, 14)); ink(RED, 1, 2.4); g.beginPath(); g.arc(x + 36, top + 20, 7, -1.5, 2.6); ink(RED, 1, 2.4); });
            smoke(x + 7, Y - 13, 2 * a, now, 1, 10); at(x - 36, y + 45, 1.5, () => jar(0, 6, 19, 0.8));
          }
        }
      })); });
    },

    // 同一份渴爱：红藤褪成灰，松开，掉到地上；中间的人静下来，成了金光
    letgo({ s, now }) {
      const X = 200, Y = 132, f = ramp(s, 1.2, 3.4), o = ramp(s, 3.2, 5.4), end = ramp(s, 5, 7.4); sky(lerp(0.75, 1, end)); hills(222, 0.7); ground(224);
      glow(X, Y, 170 * end + 1, 130 * end + 1, GOLD, 0.5 * end); glow(X, Y, 110, 100, RED, 0.45 * (1 - f)); const c = [226, 104, 80].map((v, n) => Math.round(lerp(v, [132, 142, 172][n], f))).join(',');
      for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.2, len = n % 2 ? 84 : 66, pts = [], gx = 66 + n * 24 + RND[n][0] * 8, gy = 236 + RND[n][1] * 20; for (let m = 0; m <= 16; m++) { const q = m / 16, w = t + Math.sin(q * 4 + now * 1.1 * (1 - f) + n) * 0.16 * q, x0 = X + Math.cos(w) * len * q, y0 = Y + Math.sin(w) * len * q; pts.push([lerp(x0, gx + (q - 0.5) * 40, o), lerp(y0, gy + Math.sin(q * 5 + n) * 4, o * o)]); } path(pts); ink(c, lerp(1, 0.8, o), 1.7); const [ex, ey] = pts.at(-1), z = 6; g.beginPath(); g.arc(ex + Math.cos(t + 1.57) * z * (1 - o), ey + (Math.sin(t + 1.57) * z) * (1 - o) - z * o, z, t - 1.57, t + 2.2); ink(c, lerp(1, 0.8, o), 1.6); }
      for (let n = 0; n < 4; n++) ring(X, Y, 22 + n * 15 + Math.sin(now * 0.9 + n), GOLD, end * (0.8 - n * 0.17), 1.2); light(X, Y, 7, LAMP, 1 - end); light(X, Y, 8.4, GOLD, end); ring(X, Y, 13.5, end > 0.5 ? GOLD : LAMP, 0.95, 1.4);
    },

    // 从缠成一团的苦，一路八盏灯，走到静水
    way({ s, now }) {
      sky(1); hills(166, 0.8); ground(168); const k = ramp(s, 0.6, 7), w = Array.from({ length: 81 }, (_, m) => { const t = m / 80; return [lerp(46, 336, t), 236 - 52 * t + Math.sin(t * 7) * 9]; });
      path([...w.map(([x, y], m) => [x, y - 9 + m * 0.05]), ...[...w].reverse().map(([x, y]) => [x, y + 11])]); g.closePath(); fill('#2b3c69'); path(w.map(([x, y], m) => [x, y - 9 + m * 0.05])); ink(PALE, 0.8, 1); path(w.map(([x, y]) => [x, y + 11])); ink(PALE, 0.8, 1); steps(w, k); 
      tangle(42, 214, 40, 1, now); pool(350, 184, 44, 9, ramp(s, 5.4, 7.4)); glow(350, 176, 110, 70, GOLD, 0.5 * ramp(s, 5.4, 7.4)); pool(-160, 210, 1, 1, 0);
      for (let n = 0; n < 8; n++) { const [x, y] = w[Math.round(((n + 1) / 9) * 80)], a = ramp(k, (n + 0.7) / 9, (n + 1.3) / 9); seg(x, y - 11, x, y - 44, PALE, 0.95, 1.8); lamp(x - 3, y - 44, 0.72, now, lerp(0.02, 1, a)); }
      const [x, y] = along(w, k); one(x, y - 5, 5.6, 1, k > 0.93 ? GOLD : LAMP); if (k > 0.9) for (let n = 0; n < 3; n++) { ell(350, 184, 16 + n * 11, 3.4 + n * 2.3); ink(GOLD, ramp(k, 0.9, 1) * 0.9, 1.1); }
    },

    // 一片漆黑里，光一层一层亮起来，五次；山、树、水、鹿本来就在那里
    arise({ s, now, half }) {
      const v = Array.from({ length: 5 }, (_, n) => ramp(s, 0.4 + n * 1.15, 1.7 + n * 1.15)), all = v.reduce((a, b) => a + b, 0) / 5; sky(lerp(0.25, 1, all)); const lit = lerp(0.03, 1, all);
      dim(lit, () => { hills(170, 1); }); ground(172); dim(lit, () => { woods(now, half, lit); pool(96, 226, 52, 9, all); deer(300, 222, 0.8, 0, 0, -1); grass(196, 262, 70); });
      const X = 200, Y = 168; for (let n = 0; n < 5; n++) { const r = 34 + n * 34; ring(X, Y, r * lerp(0.6, 1, v[n]), GOLD, v[n] * (0.95 - n * 0.1), 2 - n * 0.2); for (let m = 0; m < 12 + n * 4; m++) { const t = (m / (12 + n * 4)) * TAU + n * 0.2, a = r - 10, b = r - 3; seg(X + Math.cos(t) * a, Y + Math.sin(t) * a, X + Math.cos(t) * b, Y + Math.sin(t) * b, GOLD, 0.8 * v[n], 1.1); } } glow(X, Y, 60 + 260 * all, 50 + 170 * all, GOLD, 0.2 + 0.35 * all); buddha(X, Y, now, 0.9);
    },

    // 轮子的十二根辐条：一个真理三根，认出、该做、做到
    turn({ s, now, B }) {
      const cur = B.p.n - 1, step = ramp(s, 0.2, 1.6) + ramp(s, 1.9, 3.4) + ramp(s, 3.7, 5.6), K1 = (n) => (n < cur ? 3 : n === cur ? step : 0); sky(0.95); hills(276, 0.6); const on = Array.from({ length: 12 }, (_, m) => cl(K1([0, 1, 2, 3][Math.floor(m / 3)]) - (m % 3)));
      const P = [[64, 78], [336, 78], [336, 212], [64, 212]]; glow(200, 145, 150, 140, GOLD, 0.12 + 0.07 * cur);
      P.forEach(([x, y], n) => { const k = K1(n); if (k > 0) { const d = Math.hypot(200 - x, 145 - y); path(part([[x + ((200 - x) / d) * 48, y + ((145 - y) / d) * 48], [x + ((200 - x) / d) * (d - 82), y + ((145 - y) / d) * (d - 82)]], cl(k))); ink(GOLD, 0.8, 1.4); } truth(n, x, y, 44, k, now); });
      // 辐条按左上、右上、右下、左下，跟四个小图对着
      wheel(200, 145, 78, 0, { on, rim: (cur + cl(step - 2)) / 4 });
    },

    // 还差一根没有全亮：他不说。全亮了，轮圈合上，他才对天上地下说
    claim({ s, now, p }) {
      const ok = p.ok, k = ramp(ok, 0.1, 0.6), out = ramp(ok, 0.6, 1); sky(0.95); hills(232, 0.7); ground(234); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = -20 + b * 56; light(x, y, 1.8 + c * 1.4, WHITE, lerp(0.4, 1, out)); if (out > 0) ring(x, y, 6, GOLD, 0.8 * out, 1); } for (let n = 0; n < 48; n++) { const [a, b, c] = RND[n + 60], x = L + a * (R - L), y = 246 + b * 22; light(x, y, 1.8 + c * 1.3, LAMP, lerp(0.4, 1, out)); if (out > 0) ring(x, y, 6, GOLD, 0.8 * out, 1); }
      if (out > 0) for (let n = 0; n < 4; n++) { const t = (now * 0.2 + n / 4) % 1; ring(200, 138, 78 + t * 260, GOLD, 0.7 * (1 - t) * out, 1.4); }
      glow(200, 138, 180, 160, GOLD, 0.4 * out); const on = Array.from({ length: 12 }, (_, n) => (n === 5 ? lerp(0.32, 1, k) : 1)); wheel(200, 138, 74, 0, { on, rim: lerp(0.83, 1, k), from: 0.5 });
      // 没看清的那一点：一小团雾挡在那里
      dim(1 - k, () => { for (let n = 0; n < 6; n++) { const x = 254 + Math.cos(n * 1.9) * 15 + Math.sin(now * 0.7 + n) * 2, y = 108 + Math.sin(n * 1.9) * 12; ell(x, y, 21, 10); fill('#2a3555'); for (let m = 0; m < 3; m++) { ell(x, y + m * 2, 21 * (1 - m * 0.24), 10 * (1 - m * 0.24), 0, 3, 6.2); ink(PALE, 0.75 - m * 0.18, 0.9); } } });
    },

    // 一生一生像翻一座座山：每一座生起来、落下去。最后一座过了，是一片平的静水；风吹过来也不动
    last({ s, now }) {
      const end = 236, W = 74, f = (x) => (x >= end ? 0 : Math.sin((((end - x) % W) / W) * Math.PI) * 66), k = ramp(s, 0.3, 4.6), done = ramp(s, 4.4, 6.6); sky(1); g.fillStyle = '#1d3a68'; g.fillRect(L, 214, R - L, 500); for (let n = 0; n < 7; n++) seg(end, 214 + n * n * 1.8, R, 214 + n * n * 1.8, n ? LAMP : GOLD, n ? 0.4 - n * 0.045 : 0.95, n ? 0.8 : 1.6);
      const pts = []; for (let x = L; x <= end; x += 2) pts.push([x, 214 - f(x)]); path([...pts, [end, 600], [L, 600]]); g.closePath(); fill('#141f3c'); path(pts); ink(PALE, 0.95, 1.5); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, Math.min(300, y + n * 10)])); ink(PALE, 0.17, 0.7); }
      for (let n = 1; n < 9; n++) { const x = end - n * W; ring(x, 209, 5.6, PALE, 0.95, 1.5); }
      const x = lerp(end - W * 1.5, end + 62, k), y = 206 - f(x); const tr = []; for (let q = end - W * 1.5; q <= x; q += 3) tr.push([q, 210 - f(q)]); if (tr.length > 1) { path(tr); ink(GOLD, 0.95, 1.8); }
      // 风从右边一阵阵过来
      for (let n = 0; n < 7; n++) { const t = (now * 0.35 + n / 7) % 1, a = lerp(420, 150, t), b = 128 + n * 13, w = []; for (let q = 0; q <= 70; q += 5) w.push([a + q, b + Math.sin(q * 0.09 + n) * 4]); path(w); ink(PALE, 0.55 * done * Math.sin(Math.PI * t), 1.1); }
      glow(x, y - 6, 100 * done + 40, 80 * done + 30, GOLD, 0.45); buddha(x, y - 6, now, 0.85); if (done > 0.01) { glow(x, 240, 50, 18, GOLD, 0.6 * done); for (let n = 0; n < 3; n++) { ell(x, 222, 18 + n * 16, 3 + n * 3); ink(GOLD, done * (0.85 - n * 0.22), 1.1); } }
    },

    // 五个人都亮起来
    glad({ s, now, half }) {
      sky(1); hills(176, 0.8); ground(178); woods(now, half); grass(200, 262, 60); seat(108, 222, 38); buddha(108, 198, now, 1.4); shout(108, 198, 0.55, 90); FIVE.forEach(([x, y], n) => { const X = x - 14, k = ramp(s, 0.5 + n * 0.55, 1.8 + n * 0.55), c = n === 2 ? ORA : LAMP, Y = y - Math.abs(Math.sin(now * 3.2 + n * 1.1)) * 6 * k; glow(X, Y, 48, 42, c, 0.5 * k); light(X, Y, lerp(4, 6, k), c, lerp(0.55, 1, k)); for (let m = 0; m < 9; m++) { const t = Math.PI + (m / 8) * Math.PI, q = 14 + (m % 2 ? 3 : 7) * k; seg(X + Math.cos(t) * 11, Y + Math.sin(t) * 11, X + Math.cos(t) * q, Y + Math.sin(t) * q, c, 0.95 * k, 1.3); } });
    },

    // 憍陈如看见：水泡、花、火、浪，生起来的，都落下去
    pass({ s, now }) {
      sky(1); hills(186, 0.7); g.fillStyle = '#1d3a68'; g.fillRect(L, 188, R - L, 500); for (let n = 0; n < 6; n++) { const pts = []; for (let x = L; x <= R; x += 7) pts.push([x, 188 + n * n * 2.4 + Math.sin(x * 0.05 + now * 1.1 + n) * 1.6]); path(pts); ink(LAMP, n ? 0.36 - n * 0.05 : 0.95, n ? 0.8 : 1.4); }
      const k = ramp(s, 3.6, 6.6), X = 78, Y = 160;
      // 四样，各有四个时候排成一道弧：刚起来、最盛、往下、没了
      const kinds = [(x, y, a, u) => { ell(x, y, 5 + 6 * a, 5 + 6 * a); ink(LAMP, 1, 1.4); g.beginPath(); g.arc(x, y, 3 + 5 * a, 3.4, 4.6); ink(LAMP, 0.95, 1.2); }, (x, y, a, u) => flower(x, y, 3 + 9 * a, PINK, 1), (x, y, a, u) => flame(x, y + 9, 10 + 22 * a, now, x)];
      kinds.forEach((f, r) => { const bx = 236 + r * 30 - (r === 1 ? 0 : 0), y0 = [228, 172, 116][r], w = 210 - r * 8, h = 40, arc = (u) => [168 + u * w, y0 - Math.sin(Math.PI * u) * h]; const line = Array.from({ length: 31 }, (_, m) => arc(m / 30)); const q = ramp(s, 0.3 + r * 0.8, 2.6 + r * 0.8); dash(() => { path(part(line, q)); ink(PALE, 0.55, 1); }, [2, 4]); for (let m = 0; m < 5; m++) { const u = ((m / 5 + now * 0.05) % 1), a = Math.sin(Math.PI * u), [x, y] = arc(u); if (u > q) continue; dim(u < 0.12 ? u / 0.12 : u > 0.72 ? Math.max(0.12, (1 - u) / 0.28) : 1, () => f(x, y, a, u)); } const [ex, ey] = arc(1); ring(ex, ey, 5, GREY, 0.9 * ramp(q, 0.9, 1), 1.3); });
      // 尘垢从他身上落下
      for (let n = 0; n < 20; n++) { const t = RND[n][0] * TAU, d = 9 + RND[n][1] * 13, f = ramp(s, 2.6 + RND[n][2] * 2, 4.4 + RND[n][2] * 2), y0 = Y + Math.sin(t) * d; ell(X + Math.cos(t) * d, lerp(y0, 196, f * f), 2, 1.8); fill(`rgba(166,150,150,${0.95 * (1 - f)})`); }
      glow(X, Y, 90 * k + 30, 80 * k + 30, k > 0.5 ? GOLD : ORA, 0.3 + 0.25 * k); light(X, Y, 7.4, ORA, 1); ring(X, Y, 15, GOLD, k, 1.8); ring(X, Y, 21 + Math.sin(now), GOLD, 0.6 * k, 1); if (k > 0.02) { ell(X, 206, 22, 4); ink(GOLD, 0.7 * k, 1); }
    },

    // 轮子从佛这里转出去；谁也推不回来
    wheel({ s, now, p, half }) {
      const c = p.cry, X = lerp(64, 208, p.roll) + 22 * c, r = 62, Y = 236 - r, spin = X / r; sky(1); hills(196, 0.8); ground(198); dim(0.75, () => woods(now, half)); glow(X, Y, 150, 130, GOLD, 0.35);
      for (const d of [-3, 3]) { seg(L, 238 + d, X, 238 + d, GOLD, 0.9, 1.4); } for (let x = L; x < X - 6; x += 9) seg(x, 235, x + 4, 241, GOLD, 0.55, 1); seat(38, 224, 26); buddha(38, 204, now, 0.95); shout(38, 204, 0.5 * (1 - c), 70);
      wheel(X, Y, r, spin); if (p.roll > 0.6) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(X - 6, Y, r + 9 + n * 7, 2.5 + n * 0.06, 3.7 - n * 0.06); ink(GOLD, 0.75 - n * 0.2, 1.3); }
      if (c > 0.01) {
        // 从右边往回推的力：一根根顶上来，顶弯了，滑开
        for (let n = 0; n < 7; n++) { const y = Y - 46 + n * 15, dx = Math.sqrt(Math.max(0, r * r - (y - Y) ** 2)), hit = X + dx + 3, q = c, up = n < 3 ? -1 : 1, pts = curve(lerp(430, 390, q), y, hit + 34, y, hit + 5, y, 10), slip = curve(hit + 5, y, hit + 9, y + up * 9, hit + 24, y + up * 16, 8); path([...pts, ...part(slip, ramp(c, 0.5, 1))]); ink(GREY, 0.95 * q, 2); const e = slip.at(-1); if (c > 0.9) { path([[e[0] - 1, e[1] - up * 7], e, [e[0] - 8, e[1] - up * 1]]); ink(GREY, 0.95, 2); } }
        for (let n = 0; n < 15; n++) { const x = -330 + n * 74 + RND[n][0] * 20, y = 262 - RND[n][1] * 8, k = ramp(c, RND[n][2] * 0.4, 0.5 + RND[n][2] * 0.4); light(x, lerp(290, y, k), 4.4, WHITE, k); cry(x, y, 9, WHITE, k, now + n, 13); }
      }
    },

    // 八层：最底下是地上的天神，一层一层往上传
    heavens({ s, now, p }) {
      const u = p.up; sky(1); for (let n = 7; n >= 0; n--) {
        const y = 244 - n * 36, a = ramp(u, n - 0.6, n + 0.1), w = 26; glow(200, y - 6, 420, 34, WHITE, 0.2 * a);
        // 云边
        g.beginPath(); for (let x = L + (n % 2) * 13; x < R; x += w) g.arc(x + w / 2, y + 7, w / 2, Math.PI, TAU); g.lineTo(R, y + 22); g.lineTo(L, y + 22); g.closePath(); g.globalAlpha = 0.5; fill('#1c2a4e'); g.globalAlpha = 1; g.beginPath(); for (let x = L + (n % 2) * 13; x < R; x += w) { g.moveTo(x, y + 7); g.arc(x + w / 2, y + 7, w / 2, Math.PI, TAU); } ink(a > 0.4 ? WHITE : PALE, lerp(0.25, 0.75, a), 1);
        for (let m = 0; m < 13; m++) { const x = 200 + (m - 6) * 62 + (n % 2) * 31 - 15 + (RND[n * 13 + m][0] - 0.5) * 16, big = n === 1 ? 1.35 : 1; light(x, y - 8, 3 * big, WHITE, lerp(0.28, 1, a)); if (a > 0.3) cry(x, y - 8, 6, GOLD, a, now + m, 9); }
      }
      // 声音一缕一缕往上升，升到哪一层，哪一层就亮
      const y = 244 - Math.min(7, u) * 36 - 14; for (let m = 0; m < 9; m++) { const x = 200 + (m - 4) * 92 + (RND[m][0] - 0.5) * 34, top = Math.max(y + RND[m][1] * 10, -110), pts = []; for (let q = 268; q >= top; q -= 5) pts.push([x + Math.sin(q * 0.045 + now * 1.3 + m) * 7, q]); if (pts.length < 2) continue; path(pts); ink(GOLD, 0.28, 5); path(pts); ink('255,226,158', 0.95, 1.6); const [ex, ey] = pts.at(-1); light(ex, ey, 3.2, GOLD, 1); }
    },

    // 一万个世界一起摇；然后一道光，比天神们自己的光还亮
    worlds({ s, now, p, half }) {
      const f = p.shine, q = 1 - f; sky(lerp(0.6, 1, f)); glow(200, 140, 120 + 560 * f, 100 + 260 * f, '255,232,176', 0.85 * f);
      WORLDS.forEach(([x0, y0, r, t], n) => { if (Math.abs(x0 - 200) > half + 40) return; const j = q * Math.min(3.4, r * 0.16) + 0.0001, x = x0 + Math.sin(now * 23 + t * 40) * j, y = y0 + Math.cos(now * 27 + t * 50) * j; ell(x, y, r, r); fill(f > 0.5 ? '#2c3a5c' : '#121d3a'); ring(x, y, r, f > 0.4 ? GOLD : LAMP, 0.95, 1.2);
        // 每个世界：一座山、一片水、天上几位天神
        inside(x, y, r, () => { glow(x, y - r * 0.2, r, r, '255,232,176', 0.75 * f); path([[x - r, y + r * 0.3], [x - r * 0.45, y - r * 0.05], [x - r * 0.15, y - r * 0.42], [x + r * 0.15, y - r * 0.02], [x + r * 0.5, y - r * 0.2], [x + r, y + r * 0.3]]); g.closePath(); fill('#24335a'); ink(PALE, 0.95, 1); g.beginPath(); g.rect(x - r, y + r * 0.3, r * 2, r); fill('#27477a'); seg(x - r, y + r * 0.3, x + r, y + r * 0.3, LAMP, 0.9, 1); if (r > 14) for (let m = 0; m < 3; m++) light(x + (m - 1) * r * 0.42, y - r * (m === 1 ? 0.72 : 0.6), r * 0.05 + 0.5, WHITE, lerp(1, 0.4, f)); });
        if (q > 0.05 && r > 11) for (const d of [-1, 1]) for (let m = 0; m < 2; m++) { g.beginPath(); g.arc(x0, y0, r + 4 + m * 3.5, (d > 0 ? 0 : Math.PI) - 0.42, (d > 0 ? 0 : Math.PI) + 0.42); ink(LAMP, q * (0.85 - m * 0.3), 1.2); } });
      if (f > 0.01) for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU, a = 54, b = 54 + f * (n % 2 ? 120 : 190); seg(200 + Math.cos(t) * a, 140 + Math.sin(t) * a, 200 + Math.cos(t) * b, 140 + Math.sin(t) * b, '255,232,176', 0.32 * f, 1.2); }
    },

    // 天地都静了，只剩两点光：一点橙的，在他说话的时候变成金的
    know({ s, now }) {
      const k = ramp(s, 1.8, 4.6); sky(1); hills(208, 0.8); ground(210); grass(222, 262, 40); glow(200, 180, 260, 110, GOLD, 0.25 * k); seat(112, 206, 40); buddha(112, 178, now, 1.55);
      for (let n = 0; n < 5; n++) { const t = (now * 0.24 + n / 5) % 1; g.beginPath(); g.arc(112, 178, 52 + t * 118, -0.42, 0.42); ink(GOLD, 0.95 * Math.sin(Math.PI * cl(t + 0.1)), 1.7); }
      glow(296, 180, 70, 62, k > 0.5 ? GOLD : ORA, 0.4 + 0.2 * k); light(296, 180, 8, ORA, 1 - k); light(296, 180, 8.6, GOLD, k); for (let n = 0; n < 3; n++) ring(296, 180, 16 + n * 9 + Math.sin(now * 1.2 + n), k > 0.4 ? GOLD : ORA, (n ? k : 1) * (0.95 - n * 0.25), 1.6); for (const [x, y] of [[352, 232], [322, 244], [276, 244], [246, 232]]) one(x, y, 4, 0.9);
    },

    // 五个人里，一个已经是金光。轮子一路转出去，越走越远，印子留在地上，两边的人一处处亮起来
    onward({ s, now }) {
      const H = 128, k = ramp(s, 0.3, 6.8); sky(1); hills(H, 0.95); ground(H + 1); glow(256, H, 200, 60, GOLD, 0.5 * k); const w = road(256, H + 2, 150, 330, 2.4, 40, { bend: 66, edge: PALE, a: 0.55 }), u = lerp(0.72, 0.06, k);
      for (let q = 1, m = 0; q > u; q *= 0.93, m++) { const [x, y, r] = w(q); ell(x + (m % 2 ? 0.16 : -0.16) * r, y, 1 + q * 4.4, 0.6 + q * 2); fill(`rgba(${GOLD},0.95)`); } // 一左一右的脚印，不画成马路中线
      for (let n = 0; n < 22; n++) { const q = 0.05 + RND[n][0] * 0.6, [x, y, r] = w(q), d = n % 2 ? 1 : -1, X = x + d * (r + 14 + RND[n][1] * 120 * (0.35 + q)), a = ramp(1 - u, 1 - q - 0.02, 1 - q + 0.12); light(X, y, 1.4 + q * 4, LAMP, lerp(0.25, 1, a)); ring(X, y, 4 + q * 9, GOLD, 0.95 * a, 1.1); if (n % 4 === 0) hut(X + d * (12 + q * 26), y + 2, 14 + q * 34, 16 + q * 40, a, now, n); }
      const [x, y, r] = w(u), z = lerp(4.5, 30, u / 0.72); wheel(x, y - z, z, -k * 14); 
      // 近处的五个人
      [[58, 228], [92, 247], [322, 226], [286, 248], [362, 247]].forEach(([a, b], n) => { if (n === 2) { glow(a, b, 66, 54, GOLD, 0.55); light(a, b, 7.6, GOLD, 1); for (let m = 0; m < 3; m++) ring(a, b, 14 + m * 7 + Math.sin(now * 1.2 + m), GOLD, 0.95 - m * 0.27, 1.4); } else one(a, b, 5, 1); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
