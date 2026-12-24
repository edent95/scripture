// 《无我相经》全经的画面。没有情节：只画经文自己说的五样东西、叫它听话它不听、它会变、把它当成「我」的那根绳子松开，不加人、不加事。
// 从头到尾同一套说法，跟《转法轮经》《燃烧经》一致：佛 = 带一圈光芒的金光（不画样子）；五位比丘、随便哪一个人 = 蓝白光，解脱了变成金光；
// 五样东西跟《转法轮经》同一套小图：身体 = 陶罐，感受 = 三条线（顺的金、刺的红、平的白），认知 = 圆方角三个形，意志活动 = 一圈圈的旋线，意识 = 带短芒的一点光；
// 心里想要的样子（「让它这样」）= 金色点线圈里的那一个；受折磨 = 红色的裂纹和锯齿线；把它当成「我的、我、我的自我」= 红绳；看清了 = 红绳变成点线。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, ramp, seeded, makeFilm } from './kit.js';
import { ORA, PINK, RED, brushes } from './mangala-sutta-kit.js';

export const BEATS = [
  { at: '有一次，世尊', set: 'park', dur: 6, p: { come: 1 } },
  { at: '世尊招呼五位比丘', set: 'park', dur: 6.5, p: { come: 1, five: 1 } },
  { at: '这里说的我', set: 'body', dur: 5.5, p: { on: 1 } },
  { at: '假如身体是我', set: 'body', dur: 6.5, p: { on: 1, wish: 1 } },
  { at: '正因为身体不是我', set: 'body', dur: 7, p: { on: 1, wish: 1, real: 1 } },
  { at: '苦、乐这类感觉', set: 'feel', dur: 7, p: {} },
  { at: '认出这是什么', set: 'will', dur: 7, p: {} },
  { at: '知道、觉察的那一面', set: 'row', dur: 7, p: { on: 1 } },
  { at: '你们怎么想', set: 'hold', dur: 6.5, p: { age: 1 } },
  { at: '是苦，还是乐', set: 'hold', dur: 6.5, p: { age: 1, grab: 1 } },
  { at: '合适吗', set: 'hold', dur: 7, p: { age: 1, grab: 1, three: 1 } },
  { at: '也照样问了一遍', set: 'row', dur: 7.5, p: { on: 1, age: 1 }, was: { on: 1 } },
  { at: '所以，比丘们', set: 'all', dur: 7, p: { on: 1 } },
  { at: '用正确的智慧', set: 'all', dur: 7.5, p: { on: 1, see: 1 } },
  { at: '任何感受、任何认知', set: 'row', dur: 7.5, p: { on: 1, rope: 1, see: 1 }, was: { on: 1, rope: 1 } },
  { at: '这样看清以后', set: 'free', dur: 6.5, p: { cool: 1 } },
  { at: '贪爱就褪去了', set: 'free', dur: 6, p: { cool: 1, fade: 1 } },
  { at: '心就解脱了', set: 'free', dur: 6.5, p: { cool: 1, fade: 1, loose: 1 } },
  { at: '出生已经了结，', set: 'lives', dur: 7, p: { go: 1 } },
  { at: '心里欢喜', set: 'park', dur: 5.5, p: { come: 1, five: 1, glad: 1 }, was: { come: 1, five: 1 } },
  { at: '不再抓着任何东西', set: 'park', dur: 7.5, p: { come: 1, five: 1, glad: 1, free: 1 } },
];
const START = {
  park: { come: 0, five: 0, glad: 0, free: 0 }, body: { on: 0, wish: 0, real: 0 }, feel: {}, will: {}, row: { on: 0, age: 0, rope: 0, see: 0 },
  hold: { age: 0, grab: 0, three: 0 }, all: { on: 0, see: 0 }, free: { cool: 0, fade: 0, loose: 0 }, lives: { go: 0 },
};

/** 五位比丘坐的位置，和《转法轮经》同一处 */
const FIVE = [[232, 232], [262, 214], [292, 236], [322, 212], [346, 236]];
const TREES = [[-350, 204, 0.95], [-250, 196, 1.05], [-150, 204, 0.95], [-62, 190, 0.9], [18, 192, 1.02], [96, 176, 0.62], [250, 174, 0.56], [372, 190, 1], [312, 176, 0.62], [470, 200, 0.95], [560, 194, 1.05], [660, 204, 0.95], [760, 196, 1.05]];
/** 各种各样的陶罐：[x, 底 y, 高, 样子]。plain 粗的，fine 细的好的，chip 差的，past 过去的（碎了），next 未来的（还没有）。近的大，远的小 */
const JARS = (() => {
  const out = [[52, 266, 62, 'plain'], [344, 268, 68, 'fine'], [124, 232, 34, 'chip'], [282, 230, 32, 'plain'], [22, 222, 26, 'past'], [378, 222, 26, 'next'], [70, 202, 15, 'fine'], [150, 199, 12, 'plain'], [252, 199, 12, 'chip'], [326, 202, 15, 'plain'], [200, 250, 40, 'fine']];
  const r = seeded(53), kinds = ['plain', 'fine', 'chip', 'past', 'next', 'plain'];
  for (let n = 0; n < 26; n++) { const side = n % 2 ? 1 : -1, x = 200 + side * (236 + r() * 380), v = r(); out.push([x, lerp(200, 268, v), lerp(12, 62, v), kinds[n % 6]]); }
  return out.sort((a, b) => a[1] - b[1]);
})();

/** 换布景回来的那几刻：先是上一回停住的样子（was），再变到这一刻 */
const since = (B, p, s) => { if (!B.was) return p; const k = ramp(s, 0.7, Math.min(4.4, B.dur - 1)), o = { ...p }; for (const key of Object.keys(p)) o[key] = lerp(B.was[key] ?? 0, B.p[key] ?? 0, k); return o; };

const sets = (K0) => {
  const K = brushes(K0);
  const { g, at, buddha, curve, dash, deer, dim, ell, fill, glow, grass, ground, hills, ink, jar, light, part, path, ring, say, seat, seg, shape, sky, tangle, tree } = K;
  const woods = (now, half, lit = 0.9) => TREES.forEach(([x, y, k], n) => { if (Math.abs(x - 200) < half + 70) tree(x, y, k, now, lit, n); });
  /** 宽屏两边：几棵树和草，中间留给正事 */
  const sides = (now, half, y) => { if (half < 240) return; for (const [x, k, m] of [[-330, 1, 0], [-196, 0.8, 1], [-86, 1.05, 2], [488, 1.05, 3], [600, 0.8, 4], [724, 1, 5]]) tree(x, y, k, now, 0.7, m); };
  const one = (x, y, r = 5, a = 1, c = LAMP) => { light(x, y, r, c, a); ring(x, y, r * 2, c, 0.75 * a, 1); };
  /** 随便哪一个人：一点蓝白光，外面一圈；gold 变成金光多少 */
  const me = (x, y, now, { gold = 0, k = 1, shake = 0 } = {}) => { const X = x + Math.sin(now * 11) * 1.4 * shake, Y = y + Math.cos(now * 13) * 1.1 * shake; light(X, Y, 6.4 * k, LAMP, 1 - gold); light(X, Y, 7 * k, GOLD, gold); ring(X, Y, 16 * k, gold > 0.5 ? GOLD : LAMP, 0.95, 1.5); };
  /** 红绳：把那样东西当成「我的」。d 看清了多少（变成点线），q 画到哪 */
  const rope = (x0, y0, x1, y1, { sag = 10, q = 1, d = 0, c = RED, a = 1, w = 2 } = {}) => {
    const pts = part(curve(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1, 24), q); if (pts.length < 2 || a <= 0.01) return;
    if (d < 0.99) { path(pts); ink(c, a * (1 - d), w); path(pts); ink('255,190,160', 0.6 * a * (1 - d), w * 0.3); }
    if (d > 0.01) dash(() => { path(pts); ink(c, a * d * 0.9, w * 0.7); }, [4, 4]);
  };
  /** 心里想要的样子：从那点光冒出几个小圈，连到一个金色点线圈，里面是 f 画的东西 */
  const bubble = (x0, y0, x, y, rx, ry, a, f) => dim(a, () => {
    const ex = x + (x0 - x) * 0.0, ey = y + ry; for (let q = 1; q < 4; q++) ring(lerp(x0, ex, 0.16 + q * 0.2), lerp(y0 - 16, ey, 0.16 + q * 0.2), 1 + q * 0.9, GOLD, 0.85, 1);
    glow(x, y, rx * 1.15, ry * 1.15, GOLD, 0.2); ell(x, y, rx, ry); fill('rgba(16,26,52,0.72)'); dash(() => { ell(x, y, rx, ry); ink(GOLD, 0.9, 1.2); }, [3, 4]); f();
  });
  /** 叫它听话：从那点光往那样东西去的一道道金弧 */
  const order = (x, y, a0, a, now, far = 70) => say(x, y, a0, a, far, GOLD, now, 0.42);
  /** 折磨：一道红色的锯齿线，从那样东西刺到那点光 */
  const pang = (x0, y0, x1, y1, a, now, q = 1) => { if (a <= 0.01) return; const pts = [], m = 13; for (let n = 0; n <= m; n++) { const t = n / m; pts.push([lerp(x0, x1, t), lerp(y0, y1, t) + (n % 2 ? 7 : -7) * Math.sin(Math.PI * t) * (0.85 + 0.15 * Math.sin(now * 6 + n))]); } path(part(pts, q)); ink(RED, 0.95 * a, 1.6); };

  /** 陶罐碎了：一堆瓦片 */
  const shards = (x, y, h) => { for (const [dx, w, rot] of [[-0.42, 0.2, -0.3], [0.38, 0.22, 0.5], [-0.12, 0.26, 0.1], [0.14, 0.17, -0.8], [0.6, 0.12, 0.2], [-0.66, 0.11, 0.7]]) at(x + dx * h, y, rot, () => { const q = w * h; shape([[-q, 0], [-q * 0.8, -q * 1.25, q * 0.3, -q * 0.95], [q, 0], [q * 0.2, -q * 0.45, -q, 0]]); fill('#1a2747'); ink(GOLD, 0.9, 0.9); }); for (let n = 0; n < 9; n++) { ell(x + (((n * 37) % 17) / 17 - 0.5) * h * 1.5, y - 1 - (n % 3), 1, 0.8); fill(`rgba(${GOLD},0.8)`); } };
  /** 陶罐，底在 (x, y)，高 h。age 0 完好 → 裂 → 歪 → 1 碎成一堆 */
  const pot = (x, y, h, age = 0, fine = 0) => {
    const fall = ramp(age, 0.62, 1), crack = ramp(age, 0.04, 0.5);
    if (fall < 1) dim(1 - fall, () => at(x, y, 0.3 * ramp(age, 0.3, 0.9), () => {
      jar(0, 0, h, 1);
      if (fine) { for (const k of [0.36, 0.3]) seg(-h * 0.25, -h * k, h * 0.25, -h * k, GOLD, 0.9, 0.9); for (let n = -2; n <= 2; n++) { ell(n * h * 0.1, -h * 0.44, h * 0.03, h * 0.03); fill('rgba(255,226,158,0.95)'); } }
      if (crack > 0) { for (const pts of [[[-0.04, -0.82], [0.1, -0.64], [-0.07, -0.5], [0.11, -0.34], [-0.02, -0.16], [0.06, 0]], [[-0.07, -0.5], [-0.24, -0.42], [-0.2, -0.28]], [[0.11, -0.34], [0.27, -0.3]]]) { path(part(pts.map(([a, b]) => [a * h, b * h]), crack)); ink(RED, 0.95, Math.max(0.9, h * 0.016)); } }
    }));
    if (fall > 0) dim(fall, () => shards(x, y, h * 0.8));
  };
  // ── 五样东西的小图，画在原点四周 ±20 以内。age 变了样多少 ──
  const things = [
    (now, age) => pot(0, 17, 36, age),
    (now, age) => { [[GOLD, -10, (q) => Math.sin(q * 0.5 + now * 2) * 2.8], [RED, 0, (q, m) => (m % 2 ? 2.8 : -2.8)], [LAMP, 10, () => 0]].forEach(([c, dy, f], n) => { const pts = []; let m = 0; for (let q = -16; q <= 16; q += 2.5) pts.push([q, dy + f(q, m++) * (1 - age * 0.85) + age * (n - 1) * -6 + age * Math.abs(q) * 0.3]); path(pts); ink(c, lerp(1, 0.55, age), 1.7); }); },
    (now, age) => { ring(-12 - age * 3, -1 + age * 6, 5.6, GOLD, lerp(1, 0.5, age), 1.5); at(1, -2, age * 0.5, () => { g.beginPath(); g.rect(-4.6, -4.6, 9.2, 9.2); ink(LAMP, lerp(1, 0.5, age), 1.5); }); at(14 + age * 2, 0 + age * 5, age * -0.9, () => { path([[-5.5, 5], [0, -6], [5.5, 5]]); g.closePath(); ink(PINK, lerp(1, 0.5, age), 1.5); }); },
    (now, age) => { const pts = []; for (let q = 0; q < 16; q += 0.2) pts.push([Math.cos(q + now * (1 - age)) * q * (0.95 + age * 0.35 * Math.sin(q * 2.3)), Math.sin(q + now * (1 - age)) * q * 0.72 + age * q * 0.35]); path(pts); ink(ORA, lerp(1, 0.55, age), 1.5); },
    (now, age) => { light(0, 0, lerp(4.6, 2.6, age), LAMP, lerp(1, 0.5, age)); for (let m = 0; m < 8; m++) { const t = (m / 8) * TAU, q = lerp(14, 9.5, age * (m % 2 ? 1 : 0.4)); seg(Math.cos(t) * 8, Math.sin(t) * 8, Math.cos(t) * q, Math.sin(t) * q, LAMP, lerp(0.95, 0.45, age), 1.2); } },
  ];
  const thing = (n, x, y, k, now, age = 0, a = 1) => dim(a, () => at(x, y, 0, () => { g.scale(k, k); if (age > 0.6 && n) g.setLineDash([3, 2.5]); things[n](now, age); g.setLineDash([]); }));
  /** 想要它是的样子：同一个小图，金色点线 */
  const ghost = (n, x, y, k, now, a = 1) => dim(a * 0.8, () => at(x, y, 0, () => { g.scale(k, k); g.setLineDash([2.5, 2.5]); things[n](now, 0); g.setLineDash([]); }));
  const disc = (x, y, r, c, a = 1) => { ell(x, y, r, r); fill('#101a34'); ring(x, y, r, c, 0.95 * a, 1.4); };

  // 五样东西排一排：[x, y]，上面那点光是「人」
  const ROW = [[52, 206], [126, 222], [200, 206], [274, 222], [348, 206]], HEAD = [200, 84];
  const AROUND = [0, 1, 2, 3, 4].map((n) => { const t = Math.PI * (0.94 - n * 0.22) ; return [200 + Math.cos(t) * 150, 122 + Math.sin(t) * 112]; });

  /** 推近：k 从 0 到 1，把 (x, y) 推到画面的 (X, Y)，放大到 z 倍（paint 收尾时会还原） */
  const near = (k, x, y, z, X = 200, Y = 165) => { const m = lerp(1, z, k); g.translate(lerp(x, X, k), lerp(y, Y, k)); g.scale(m, m); g.translate(-x, -y); };
  return {
    // 鹿野苑：树、鹿；佛的光在石座上，五个人坐过来。一叫一应
    park({ s, now, p: p0, B, half }) {
      const p = since(B, p0, s), call = p.five * (1 - p.glad);
      sky(1); hills(176, 0.8); ground(178); woods(now, half); grass(196, 262, 80);
      deer(304, 192, 0.5, 0, 1); deer(66, 212, 0.8, 0, lerp(1, 0, ramp(p.come + p.five, 0.5, 1))); deer(-120, 226, 0.84, 0, 1); deer(520, 222, 0.84, 0, 0, -1); deer(640, 236, 0.9, 0, 1);
      if (p.free > 0.01) glow(290, 226, 150, 70, GOLD, 0.4 * p.free);
      seat(156, 228); buddha(156, 206, now, lerp(0.62, 1.15, p.come), lerp(0.45, 1, p.come));
      FIVE.forEach(([fx, fy], n) => {
        const k = ramp(p.five, n * 0.1, 0.6 + n * 0.1); if (k <= 0.01) return;
        const f = ramp(p.free, n * 0.16, 0.36 + n * 0.16), x = lerp(fx + 210, fx, k), y = fy - Math.abs(Math.sin(now * 4 + n)) * 2 * (1 - k) - Math.abs(Math.sin(now * 2.2 + n * 1.3)) * 3.4 * p.glad * (1 - f);
        if (f < 1) one(x, y, 4.8 + p.glad * 0.8, 1 - f); if (f > 0) { light(x, y, 6, GOLD, f); for (let m = 0; m < 2; m++) ring(x, y, 11 + m * 6 + Math.sin(now * 1.2 + m + n), GOLD, f * (0.95 - m * 0.4), 1.3); }
        if (p.glad > 0.02 && f < 1) for (let m = 0; m < 5; m++) { const t = -Math.PI / 2 + (m - 2) * 0.5, q = 15 + 6 * Math.abs(Math.sin(now * 2.6 + m + n)); seg(x + Math.cos(t) * 11, y + Math.sin(t) * 11, x + Math.cos(t) * q, y + Math.sin(t) * q, LAMP, 0.9 * p.glad * (1 - f), 1.1); }
      });
      // 「比丘们！」「尊者！」：金弧过去，蓝白弧回来
      if (call > 0.5) { const a = ramp(call, 0.5, 1); order(170, 206, 0.12, a * (1 - ramp(s, 3.2, 4.2) * 0.75), now, 62); say(246, 224, Math.PI + 0.12, a * ramp(s, 3, 4.4), 52, LAMP, now + 0.5, 0.42); }
      if (p.glad > 0.5 && p.free < 0.5) order(170, 206, 0.12, 0.7 * (1 - p.free * 2), now, 62);
    },

    // 身体（陶罐）和那一点光。假如它是我：心里想要它怎样，它就怎样。其实：想要的样子还在心里，罐子自己裂了、歪了
    body({ s, now, p, half }) {
      const X = 292, Y = 238, w = p.wish, r = p.real, hyp = w * (1 - r);
      sky(0.9); hills(234, 0.7); ground(236); sides(now, half, 240); grass(244, 268, 30);
      glow(X, Y - 50, 110, 96, RED, 0.34 * r);
      for (let n = 0; n < 5; n++) seg(108, 176, X - 46, 150 + n * 14, LAMP, 0.26 * p.on * (1 - hyp), 0.7);
      // 真的那一个
      dim(p.on * (1 - hyp), () => pot(X, Y, 96, r * 0.56));
      // 想要的那一个：先是大大地罩在罐子上（照着变），后来缩回头顶上
      const bx = lerp(X, 196, r), by = lerp(Y - 62, 66, r), rx = lerp(76, 33, r), ry = lerp(96, 40, r);
      bubble(92, 176, bx, by, rx, ry, w, () => { const h = ry * 1.12 * (1 + 0.1 * Math.sin(now * 1.5) * (1 - r)), wd = 1 - 0.12 * Math.sin(now * 1.5) * (1 - r); at(bx, by + ry * 0.62, 0, () => { g.scale(wd, 1); glow(0, -h * 0.5, h * 0.6, h * 0.7, GOLD, 0.4); jar(0, 0, h, 1); }); });
      if (w > 0.3) order(110, 176, 0, 0.9 * ramp(w, 0.3, 1), now, 84);
      pang(X - 50, 184, 112, 176, r, now, ramp(r, 0.35, 1));
      me(92, 176, now, { k: 1.15, shake: r });
    },

    // 感受：三条线。想要的只有顺的那一条；来的偏偏是刺的那一条，一直刺到那点光上
    feel({ s, now, half }) {
      const on = ramp(s, 0.3, 1.6), w = ramp(s, 1.6, 2.9), r = ramp(s, 3.1, 5.4);
      sky(0.9); hills(254, 0.6); ground(256); sides(now, half, 260);
      const line = (y, c, f, amp, a, wd) => { const pts = []; let m = 0; for (let x = 176; x <= 176 + 176 * on; x += 4) pts.push([x, y + f(x, m++) * amp]); if (pts.length > 1) { path(pts); ink(c, a, wd); } };
      glow(264, 172, 130, 60, RED, 0.4 * r);
      line(112, GOLD, (x) => Math.sin(x * 0.09 - now * 1.6), lerp(9, 2.5, r), lerp(1, 0.5, r), 2);
      line(172, RED, (x, m) => (m % 2 ? 1 : -1), lerp(7, 22, r), 1, lerp(1.8, 2.4, r));
      line(230, LAMP, () => 0, 0, 0.85, 1.8);
      bubble(92, 176, 150, 62, 58, 30, w, () => { const pts = []; for (let x = -40; x <= 40; x += 3) pts.push([150 + x, 62 + Math.sin(x * 0.16 - now * 1.6) * 9]); path(pts); ink(GOLD, 1, 2); });
      if (w > 0.3) order(110, 176, 0, 0.9 * w, now, 56);
      pang(176, 172, 110, 176, r, now, 1);
      me(92, 176, now, { k: 1.15, shake: r });
    },

    // 认知、意志活动：想要它们清清楚楚、规规矩矩；它们自己歪了、乱了
    will({ s, now, half }) {
      const on = ramp(s, 0.3, 1.5), w = ramp(s, 1.5, 2.8), r = ramp(s, 3, 5.4);
      sky(0.9); hills(254, 0.6); ground(256); sides(now, half, 260);
      for (const [n, x] of [[2, 86], [3, 314]]) {
        glow(x, 206, 70, 56, RED, 0.34 * r); disc(x, 206, 44, r > 0.5 ? RED : LAMP, on); thing(n, x, 206, 1.75, now, r * 0.58, on);
        bubble(200, 150, x, 84, 46, 38, w, () => ghost(n, x, 84, 1.45, now, 1.25));
        pang(x + (x < 200 ? 40 : -40), 196, 200 + (x < 200 ? -16 : 16), 152, r, now, 1);
        if (w > 0.3) order(200, 150, x < 200 ? Math.PI - 0.5 : 0.5, 0.85 * w, now, 50);
      }
      me(200, 150, now, { k: 1.1, shake: r });
    },

    // 五样东西排成一排，上面是那一点光。on 一样样摆出来；age 一样样变了样；rope 红绳；see 看清了，红绳变成点线
    row({ s, now, p: p0, B, half }) {
      const p = since(B, p0, s), [hx, hy] = HEAD, tell = p.on * (1 - p.rope) * (1 - cl(p.age * 3));
      sky(0.95); hills(258, 0.6); ground(260); sides(now, half, 262);
      if (p.see > 0.01) { glow(hx, hy + 50, 330 * p.see, 220 * p.see, GOLD, 0.14 * p.see); for (let n = 0; n < 3; n++) ring(hx, hy, Math.max(0, 360 * p.see - n * 26), GOLD, 0.55 * Math.sin(Math.PI * cl(p.see)), 1.2); }
      ROW.forEach(([x, y], n) => {
        const a = ramp(p.on * 5, n * 0.9, n * 0.9 + 1.2), old = ramp(p.age * 5, n * 0.85, n * 0.85 + 1.5), d = ramp(p.see * 5, n * 0.8 + 0.4, n * 0.8 + 1.6), last = n === 4 && !B.was;
        if (a <= 0.01) return;
        // 叫它听话的金弧到了跟前就散了，它们各动各的
        if (tell > 0.02) dash(() => seg(hx + (x - hx) * 0.12, hy + 16, lerp(hx, x, 0.72), lerp(hy, y - 34, 0.72), GOLD, 0.7 * a * tell, 1.1), [2, 5]);
        if (p.rope > 0.01) rope(hx, hy + 8, x, y - 30, { sag: 16 + 10 * d, d, a: p.rope * a });
        dim(a, () => { glow(x, y, 50, 46, old > 0.3 ? RED : LAMP, 0.16 + 0.14 * old * (1 - p.rope)); disc(x, y, 31, d > 0.5 ? GOLD : old > 0.5 ? PALE : LAMP, 1); if (last) ring(x, y, 35, GOLD, 0.8, 1); });
        if (old > 0.05) ghost(n, x, y - 62, 0.72, now, old * 0.9);
        const wob = tell * Math.sin(now * (1.7 + n * 0.4) + n * 2) * 0.2; at(x, y, wob, () => thing(n, 0, 0, 1.3, now, old, a));
        if (old > 0.05) dash(() => seg(x, y - 44, x, y - 33, GOLD, 0.6 * old, 1), [2, 3]);
      });
      if (tell > 0.3) for (let n = 0; n < 3; n++) { const t = (now * 0.3 + n / 3) % 1; g.beginPath(); g.arc(hx, hy, 16 + t * 40, 0.35, Math.PI - 0.35); ink(GOLD, 0.8 * tell * Math.sin(Math.PI * t), 1.2); }
      me(hx, hy, now, { k: 1.05 });
    },

    // 罐子会变：裂了、歪了、碎了，原来的样子只剩点线。靠着它 = 苦：绳子拴在已经没有的东西上。三根绳：我的、我、我的自我
    hold({ s, now, p, half }) {
      const X = 290, Y = 238, old = p.age, gr = p.grab, th = p.three, mx = lerp(96, 168, th), my = lerp(170, 204, th);
      sky(0.9); hills(234, 0.7); ground(236); sides(now, half, 240); grass(244, 268, 30);
      // 一天天过去：天上的月亮从缺到圆再到缺，画成一排小弧
      for (let n = 0; n < 7; n++) { const a = ramp(old * 7, n, n + 1), x = 110 + n * 30, y = 52 - Math.sin((n / 6) * Math.PI) * 22; if (a > 0.01) { g.beginPath(); g.arc(x, y, 5, 0, TAU); fill(`rgba(16,26,52,${a})`); ring(x, y, 5, PALE, 0.7 * a, 0.9); g.beginPath(); g.arc(x, y, 5, -Math.PI / 2, Math.PI / 2); g.ellipse(x, y, 5 * Math.abs(1 - n / 3), 5, 0, Math.PI / 2, -Math.PI / 2, n < 3); fill(`rgba(233,215,166,${0.9 * a})`); } }
      const gone = ramp(old, 0.55, 1); if (gone > 0.01) dim(0.75 * gone, () => { g.save(); g.setLineDash([3, 3.5]); jar(X, Y, 96, 1); g.setLineDash([]); g.restore(); });
      pot(X, Y, 96, old);
      // 绳子：拴在原来罐颈的地方，那里已经空了
      if (gr > 0.01) { rope(mx + 12, my, X - 12, Y - 80, { sag: lerp(8, 40, gr * (1 - th)), q: gr, w: 2.2 }); dash(() => ring(X, Y - 80, 15, RED, 0.9 * gr, 1.4), [3, 3]); tangle(mx, my, 34, gr * 0.9, now); }
      if (th > 0.01) { rope(mx + 12, my + 4, X - 30, Y - 8, { sag: 12, q: ramp(th, 0, 0.6), w: 2.2 }); rope(mx + 10, my + 9, X + 30, Y - 6, { sag: 30, q: ramp(th, 0.3, 1), w: 2.2 }); }
      me(mx, my, now, { k: 1.15, shake: gr });
    },

    // 所有的罐子：近的远的、粗的细的、好的差的、过去的（碎了）、未来的（还没有）。每一个都拴着红绳；看清了，绳子一根根变成点线
    all({ s, now, p, half }) {
      const X = 200, Y = 118;
      sky(1); hills(196, 0.8); ground(198);
      if (p.see > 0.01) { glow(X, Y + 60, 420 * p.see, 240 * p.see, GOLD, 0.13 * p.see); for (let n = 0; n < 3; n++) ring(X, Y, Math.max(0, 420 * p.see - n * 30), GOLD, 0.55 * Math.sin(Math.PI * cl(p.see)), 1.2); }
      JARS.forEach(([x, y, h, kind], n) => {
        if (Math.abs(x - 200) > half + 60) return;
        const d = Math.hypot(x - X, y - h - Y), a = ramp(p.on * 1.5, d / 520, d / 520 + 0.4), seen = ramp(p.see * 1.5, d / 420, d / 420 + 0.35); if (a <= 0.01) return;
        rope(X, Y + 6, x, y - h * 0.92, { sag: 10 + h * 0.2 + 12 * seen, q: a, d: seen, w: h > 40 ? 1.9 : 1.2 });
        dim(a, () => {
          if (kind === 'next') { g.save(); g.setLineDash([2, 3]); jar(x, y, h, 0.9); g.setLineDash([]); g.restore(); }
          else if (kind === 'past') { dim(0.5, () => { g.save(); g.setLineDash([3, 3.5]); jar(x, y, h, 1); g.setLineDash([]); g.restore(); }); shards(x, y, h); }
          else pot(x, y, h, kind === 'chip' ? 0.5 : 0, kind === 'fine');
        });
      });
      me(X, Y, now, { k: 1 });
    },

    // 五样东西围着那一点光，绳子都已经是点线。cool 不再着迷：绳子松了垂下来；fade 贪爱褪色；loose 绳子掉了，光变成金的
    free({ now, p, half }) {
      const X = 200, Y = 122, c = p.cool, f = p.fade, o = ease(p.loose);
      near(f * (1 - o), 200, 165, 1.12); sky(1); hills(262, 0.7); ground(264); sides(now, half, 266);
      const off = Math.max(o, 0.62 * f); // 贪爱褪去：线从光这一头松脱，缩回去一半
      if (o > 0.01) { glow(X, Y, 160, 130, GOLD, 0.36 * o); for (let n = 0; n < 32; n++) { const t = (n / 32) * TAU + now * 0.03, q = 24 + o * (n % 2 ? 22 : 38) * (0.94 + 0.06 * Math.sin(now * 1.4 + n)); seg(X + Math.cos(t) * 22, Y + Math.sin(t) * 22, X + Math.cos(t) * q, Y + Math.sin(t) * q, GOLD, 0.75 * o, 1); } }
      const col = [226, 104, 80].map((v, n) => Math.round(lerp(v, [112, 124, 156][n], f))).join(',');
      AROUND.forEach(([x, y], n) => {
        // 线：没松的时候绷得直直的，把光往外拉；松了就垂下来；掉了就从光这一头缩回去，落在地上
        for (const e of [0]) { const pts = []; for (let m = 0; m <= 18; m++) { const q = (m / 18) * (1 - off * 0.8), u = 1 - q; pts.push([lerp(x, X, q) + e * Math.sin(q * Math.PI) * 5, lerp(y - 26, Y, q) + Math.sin(q * Math.PI) * 44 * c + Math.sin(q * 8 + now * 1.5 + n + e) * 1.5 * c + off * q * q * 170 * (0.4 + u)]); } dash(() => { path(pts); ink(col, lerp(0.9, 0.7, f) * (1 - o * 0.6), lerp(1.4, 1, f)); }, [4, 4]); }
        glow(x, y, 46, 42, LAMP, 0.14); disc(x, y, 29, LAMP, 1); thing(n, x, y, 1.2, now, 0);
      });
      
      me(X + Math.sin(now * 9) * 1.2 * (1 - c), Y, now, { gold: o, k: 1.15 });
    },

    // 一生接着一生：每一道弧是一回；最后一道落下来，后面不再有。和《燃烧经》同一幅
    lives({ s, now, p }) {
      sky(1); hills(214, 0.7); ground(216);
      const w = 92, end = 268, H = 78, arc = (n) => end - (n + 1) * w, go = ease(p.go);
      for (let n = 0; n < 8; n++) {
        const x = arc(n), k = n ? 1 : go, a = n ? Math.max(0.35, 0.85 - n * 0.1) : 1, c = n ? PALE : GOLD;
        for (const d of [0, 5]) { g.beginPath(); g.ellipse(x + w / 2, 214, w / 2 - d, H - d, 0, Math.PI, Math.PI + Math.PI * k); ink(c, a * (d ? 0.35 : 0.95), d ? 0.7 : 1.7); }
        light(x, 214, 3.2, LAMP, a); ring(x, 214, 8, PALE, a * 0.8, 1);
      }
      // 本来还会有的下一回：点线，散掉
      const next = 1 - ramp(s, 3.4, 5.8); if (next > 0.01) dash(() => { for (let n = 0; n < 5; n++) { g.beginPath(); g.ellipse(end + w * (n + 0.5), 214, w / 2, H, 0, Math.PI, TAU); ink(PALE, 0.6 * next, 1.1); } }, [2, 5]);
      const t = Math.PI + Math.PI * go, x = arc(0) + w / 2 + (Math.cos(t) * w) / 2, y = 214 + Math.sin(t) * H, still = ramp(s, 3.2, 5.5);
      glow(end, 206, 130, 100, GOLD, 0.42 * still); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(end, 214, 26 + n * 15 + Math.sin(now * 1.1 + n), Math.PI, TAU); ink(GOLD, still * (0.7 - n * 0.15), 1); }
      seg(end, 216, R, 216, GOLD, 0.8 * still, 1.4); light(x, y - 2, lerp(4.4, 7.5, still), GOLD, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
