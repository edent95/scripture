// 《尼希米记》第 6 章故事版的画面：四次邀约、没封口的信、被收买的先知，和第五十二天合拢的城墙（全卷最高的一刻）。人物颜色与布景见 nehemiah-1.js。
import { GOLD, LAMP, PALE, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, NOBLE, RND, SANB, TOB, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '只差城门的门扇', set: 'nogap', dur: 7, p: {} },
  { at: '我们在阿挪平原上', set: 'ono', dur: 7.5, p: {} },
  { at: '我正在做一件大工程', set: 'four', dur: 8, p: {} },
  { at: '第五次，参巴拉的随从', set: 'letter', dur: 7.5, p: {} },
  { at: '你和犹大人打算造反', set: 'rumour', dur: 7.5, p: {} },
  { at: '是你自己心里编出来的', set: 'made', dur: 7, p: {} },
  { at: '求你使我的手有力量', set: 'hands', dur: 7.5, p: {} },
  { at: '是夜里来杀你', set: 'shutin', dur: 7, p: {} },
  { at: '像我这样的人会逃跑吗', set: 'notin', dur: 7, p: {} },
  { at: '花钱收买的', set: 'hired', dur: 7.5, p: {} },
  { at: '也记得女先知挪亚底', set: 'seers', dur: 7, p: {} },
  { at: '城墙修完了，一共用了', set: 'done', dur: 8, p: {} },
  { at: '他们大大泄了气', set: 'nations', dur: 8, p: {} },
  { at: '常常寄信给多比雅', set: 'post', dur: 7.5, p: {} },
  { at: '对多比雅起过誓', set: 'kin', dur: 7, p: {} },
  { at: '多比雅也寄信来，要吓我', set: 'fright', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, seg, sky } = K;
  const W = walls(K), { U, above, box, circuit, curve, day, fade, folks, gesh, haze, land, motes, neh, one, portal, prints, pts, run, san, say, shape, tob } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200];
  /** 打开的皮纸信：没有封泥，绳子散着；open 0–1 展开 */
  const sheet = (x, y, w, h, open = 1, rot = 0) => at(x, y, rot, () => { const H = h * open; shape([[-w / 2, -H / 2], [-w / 4, -H / 2 + 3, w / 4, -H / 2 - 3, w / 2, -H / 2], [w / 2 - 2, 0, w / 2, H / 2], [w / 4, H / 2 + 4, -w / 4, H / 2 - 3, -w / 2, H / 2], [-w / 2 + 2, 0, -w / 2, -H / 2]]); g.closePath(); fill('#b89c6c'); ink('255,230,180', 1, 1.4); for (let r = 0; r < Math.floor(H / 9) - 1; r++) for (let n = 0; n < Math.floor(w / 9) - 2; n++) if (rnd(r * 17 + n) > 0.2) { const u = -w / 2 + 11 + n * 9, v = -H / 2 + 11 + r * 9; seg(u, v, u + 2 + 4 * rnd(n + r * 5), v + 1.4 * (rnd(n * 3 + r) - 0.5), '64,44,34', 0.85, 1.5); } for (const e of [-1, 1]) { g.beginPath(); g.moveTo(-w / 2, e * H / 2 - 4); g.quadraticCurveTo(0, e * H / 2 - 7, w / 2, e * H / 2 - 4); g.quadraticCurveTo(w / 2 + 1.5, e * H / 2, w / 2, e * H / 2 + 4); g.quadraticCurveTo(0, e * H / 2 + 1, -w / 2, e * H / 2 + 4); g.quadraticCurveTo(-w / 2 - 1.5, e * H / 2, -w / 2, e * H / 2 - 4); g.closePath(); fill('#a08458'); ink('255,230,180', 1, 1.4); g.beginPath(); g.moveTo(-w / 2 + 2, e * H / 2 + 0.5); g.quadraticCurveTo(0, e * H / 2 - 2.5, w / 2 - 2, e * H / 2 + 0.5); ink('104,72,44', 0.6, 0.9); } });
  /** 小信卷，路上带着的 */
  const roll = (x, y, k = 1, rot = 0.2) => at(x, y, rot, () => { g.scale(k, k); shape([[-15, -2.6], [-5, -3.6, 5, -3.6], [15, -2.6], [16.4, 0, 15, 2.6], [5, 3.6, -5, 3.6], [-15, 2.6], [-16.4, 0, -15, -2.6]]); g.closePath(); fill('#c2a672'); ink('255,232,184', 1, 1); seg(-13, 0.8, 13, 0.4, '120,84,50', 0.7, 0.8); seg(1, -4, 1, 4, '120,60,44', 1, 1.1); ell(1, 3.4, 2.2, 2); fill('#8a5a48'); });
  const wallRun = (y, h, p, seed) => run(-420, 820, y, h, p, { seed });
  
  return {
    nogap({ now, s }) {
      const t = ramp(s, 0.4, 6); sky(1); land(130); const X = lerp(250, 200, t); wallRun(214, 118, 1, 6); portal(X, 216, 1.5, { built: 1, doors: 0, lit: 0.9 }); haze(X, 190, 60, 60, 0.7 * t); neh(X - 92, 244, 11, now); folks([[X + 74, 246], [X + 98, 252], [X + 124, 244]], now, { r: 5.6 }); fade(t, () => { for (const [x, y] of [[X - 34, 262], [X + 34, 262]]) at(x, y, 0, () => { for (let n = 0; n < 5; n++) box(-28, -4 - n * 4, 56, 3.6, '#7a5232', '236,190,130', 0.9, 0.8); }); }); [san, gesh].forEach((f, n) => f(26 + n * 26, 120, 7, now, t));
    },
    ono({ now, s }) {
      // 平原上几间小屋，屋后的暗处藏着刀
      const t = ramp(s, 0.4, 6.4); sky(1); moon(70, 44, 0.8, 0); land(150); circuit(now, { cx: 326, cy: 124, rx: 58, ry: 26, H: 12, houses: 0.6, lit: 0.8 }); for (const [x, y] of [[60, 206], [130, 194], [196, 210]]) U.house(x, y, 58, 40, 0.8); for (let n = 0; n < 5; n++) W.palm(-20 + n * 62 + 14 * rnd(n), 178 + 6 * rnd(n + 3), 34, now); san(96, 234, 11, now); gesh(130, 240, 10, now); const P = curve([150, 234], [230, 250], [300, 220], [322, 158]); prints(P, t, SANB, 0.9, 0.05); one(...P(t), '236,150,130', 5.6, 1, now); for (let n = 0; n < 6; n++) { const a = ramp(t, 0.3 + n * 0.08, 0.6 + n * 0.08), x = 20 + n * 38; one(x, 262 + 6 * (n % 2), FOE, 5, 0.75 * a, now); fade(a, () => W.sword(x + 9, 266 + 6 * (n % 2), 0.5, 0.4)); }
    },
    four({ now, s }) {
      // 四次来，四次回；墙一直在长
      const t = cl(s / 7.4); day(0.3); land(140); wallRun(200, 110, (x) => lerp(0.7, 1, cl(t * 1.3 - 0.3 + 0.1 * Math.sin(x))), 8); neh(250, 150, 11, now); above(250, 0.3 * t, now); folks(pts(8, 330, 236, 60, 12, 4), now, { r: 5 }); for (let n = 0; n < 4; n++) { const q = cl(t * 4.4 - n), k = q < 0.5 ? q * 2 : 2 - q * 2, A = [[-30, 214], [-40, 246], [20, 296], [110, 300]][n], P = curve(A, [A[0] + 60, A[1] + 14 - n * 14], [150 - n * 6, 236 + n * 9], [212 + n * 8, 218 + n * 3]), [x, y] = P(k); if (q <= 0) continue; prints(P, q < 0.5 ? k : 1, SANB, 0.75, 0.075); if (q < 1) { one(x, y - 4, '236,150,130', 6, 1, now); if (q < 0.5) roll(x + 14, y - 6, 0.7); else say(250, 150, 2.4, now, GOLD, 1, 44, 16, 0.5); } }
    },
    letter({ now, s }) {
      const t = ramp(s, 0.6, 5.4); sky(0.9); land(180); one(66, 232, '236,150,130', 11, 1, now); haze(210, 142, 140, 100, 0.55 * t, SANB); sheet(210, 140, 190, 168, lerp(0.2, 1, t)); g.beginPath(); for (let n = 0; n <= 20; n++) g.lineTo(296 + n * 3, lerp(214, 236, n / 20) + 6 * Math.sin(n * 0.7 + now * 1.4)); ink('190,96,70', t, 2.4); for (let n = 0; n < 9; n++) { const a = ramp(s, 2.4 + n * 0.3, 3.4 + n * 0.3); one(104 + n * 25 + 20 * rnd(n), 250 + 26 * rnd(n + 7), LAMP, 5, a, now); }
    },
    rumour({ now, s }) {
      // 一句话从一处传到许多处，一路传向远方的王宫
      const t = cl(s / 7); sky(1); land(110); U.palaceFar(330, 112, 0.66, now); fade(ramp(s, 5.4, 7), () => U.king(330, 84, 6, now)); const N = [[40, 238], [92, 206], [104, 254], [156, 228], [160, 182], [212, 250], [222, 204], [264, 170], [276, 226], [318, 190], [330, 150]]; N.forEach(([x, y], n) => { const a = cl(t * 13 - n); U.house(x, y, 34, 24, 0.3 + 0.7 * a); one(x - 20, y + 4, a > 0 ? '236,150,130' : LAMP, 5, 0.5 + 0.5 * a, now); if (a > 0 && n < 10) { const [u, v] = N[n + 1], b = Math.atan2(v - y, u - x); haze(x, y - 8, 40, 26, 0.7 * a, SANB); say(x - 14, y, b, now + n * 0.3, '236,150,130', a, 40, 8, 0.4); } });
    },
    made({ now, s }) {
      // 信上的话是空的：一条条从皮纸上飘起来，散成烟
      const t = ramp(s, 0.6, 6.4); sky(0.9); land(180); above(80, 0.5 * t, now); neh(80, 222, 14, now); say(80, 222, -0.4, now, GOLD, ramp(s, 0.8, 2.2), 70, 20, 0.5); fade(lerp(1, 0.45, t), () => sheet(256, 176, 150, 120, 1, -0.05)); for (let n = 0; n < 34; n++) { const q = cl(t * 1.6 - rnd(n) * 0.6), x = 256 + (rnd(n + 40) - 0.5) * 130 + 34 * q * Math.sin(n + now * 0.7), y = 176 + (rnd(n + 80) - 0.5) * 96 - 130 * q; if (q > 0) at(x, y, q * (rnd(n) - 0.5) * 3, () => seg(-4, 0, 4, 0, '236,150,130', 0.9 * (1 - q * 0.75), 1.8)); }
    },
    hands({ now, s }) {
      // 放在地上的工具，一件件又被拿起来
      const t = ramp(s, 2.2, 6); day(0.3 + 0.2 * t); above(200, t, now); land(140); wallRun(200, 110, (x) => lerp(0.76, 0.98, cl(t * 1.3 - Math.abs(x - 200) / 700)), 15); neh(200, 238, 13, now); motes(200, 226, 10, lerp(20, 170, t), -1.9, -1.24, now, 1, { n: 24, flow: 0.12, k: 1.3 }); for (let n = 0; n < 10; n++) { const x = [-60, -2, 34, 92, 134, 258, 318, 350, 408, 452][n], dy = 14 * rnd(n + 61) - 7, a = ramp(t, rnd(n) * 0.4, rnd(n) * 0.4 + 0.6), hit = Math.sin(now * 3 + n) * 0.4 * a; one(x, dy + lerp(262, 232, a), LAMP, 6, lerp(0.35, 1, a), now); n % 2 ? W.pickBasket(x + 20, dy + lerp(272, 244, a), 0.7, a) : W.hammer(x + 30, dy + lerp(272, 226, a), 0.8, -0.5 * a + hit); }
    },
    shutin({ now, s }) {
      // 门关着的屋子，只有一点灯；远处的殿门开着等人进去
      const t = ramp(s, 0.4, 6); sky(1); land(140); W.shrine(322, 186, 0.9, now, { fire: 0.6 }); {  box(30, 96, 156, 116, '#1a2140', PALE, 0.8, 1.4); seg(22, 96, 194, 96, '236,214,170', 1, 3.4); box(150, 150, 30, 62, '#6a452c', '236,190,130', 1, 1.4); seg(146, 182, 184, 182, '236,190,130', 1, 3.4); } W.lamp(54, 160, now, 1, 0.8); one(82, 190, '186,172,140', 9, 1, now); neh(122, 190, 11, now); say(82, 190, 0, now, '186,172,140', t, 26, 11, 0.4); for (let n = 0; n < 7; n++) { const a = ramp(t, n * 0.09, n * 0.09 + 0.4), x = lerp(-60 + (n % 2) * 520, n % 2 ? 214 + n * 9 : -6 + n * 5, a), y = 236 + (n % 3) * 12; one(x, y, FOE, 5, 0.7 * a, now); fade(0.8 * a, () => W.sword(x + 10, y + 4, 0.44, 0.4)); }
    },
    notin({ now, s }) {
      // 他走到殿门前，停住，转身走回墙边
      const t = ramp(s, 0.2, 6.4); sky(0.9); land(140); above(200, 0.4 * t, now); wallRun(182, 56, 0.96, 3); W.shrine(296, 214, 1.5, now, { fire: 0 }); const k = t < 0.4 ? t / 0.4 : 1 - (t - 0.4) / 0.6, x = lerp(96, 226, k); prints((u) => [lerp(96, 226, u), 252], t < 0.4 ? k : 1, GOLD, 0.9, 0.09); neh(x, 236, 13, now); one(262, 238, '186,172,140', 8, lerp(1, 0.6, t), now); folks([[30, 236], [48, 248], [70, 238]], now, { r: 5.6 });
    },
    hired({ now, s }) {
      const t = ramp(s, 0.6, 6.4); sky(0.7); land(150); U.house(330, 196, 100, 74, 0.3); one(286, 222, '186,172,140', 10, 1, now); tob(96, 214, 11, now); san(70, 242, 12, now); for (let n = 0; n < 16; n++) { const q = cl(t * 1.6 - n * 0.045), P = curve([110, 232], [160, 200], [220, 206], [258 + (n % 5) * 8, 254 - (n % 3) * 4]), [x, y] = P(q); at(x, y, n, () => { shape([[-5, 0], [-2, -4], [4, -3], [5, 2], [0, 4]]); g.closePath(); fill('#9aa6c4'); ink('240,246,255', 1, 1); }); } haze(270, 240, 70, 40, 0.8 * t, '200,214,246'); neh(200, 130, 9, now, ramp(s, 4, 6)); 
    },
    seers({ now, s }) {
      const t = ramp(s, 0.4, 5.6); sky(1); above(200, 0.9 * t, now); land(150); neh(200, 236, 13, now); motes(200, 224, 10, lerp(20, 176, t), -1.9, -1.24, now, 1, { n: 26, flow: 0.12, k: 1.3 }); [[62, 204, TOB, 10], [92, 226, SANB, 11], [310, 206, '214,168,190', 10], [340, 228, '186,172,140', 7], [364, 212, '186,172,140', 7], [384, 236, '186,172,140', 7]].forEach(([x, y, c, r], n) => { one(x, y, c, r, lerp(1, 0.55, t), now); say(x, y, x < 200 ? 0.4 : Math.PI - 0.4, now + n, c, 1 - t, 50, 14, 0.4); });
    },
    done({ now, s }) {
      // 最后一块石头落下，光从那里沿着整圈城墙跑一遍，十座门楼一座座亮起来
      const o = { cy: 148, rx: 168, ry: 74, H: 30 }, fall = ramp(s, 0.3, 1.8) ** 2, t = ramp(s, 1.9, 6.2), U0 = 0.62, [hx, hy] = W.P(U0, o), near = (u) => { const d = Math.abs(u - U0); return Math.min(d, 1 - d) * 2; }; day(0.55 * t); above(200, t, now); land(62); circuit(now, { ...o, h: (u) => (near(u) < 0.03 ? lerp(0.72, 1, fall) : 1), gate: () => 1, houses: 0.8, lit: lerp(0.35, 1, t) }); for (let n = 0; n < 72; n++) { const u = n / 72, a = ramp(t, near(u) * 0.8, near(u) * 0.8 + 0.12), [x, y] = W.P(u, o); if (a > 0) { haze(x, y - o.H * 0.6, 20, 22, 0.55 * a); one(x, y - o.H - 2, n % 9 ? '255,240,204' : GOLD, 3.4, a, now); } } if (fall < 1) at(hx, lerp(hy - 130, hy - 24, fall), 0.4 * (1 - fall), () => { g.scale(2, 2); W.stones(0, 0, 8, 1, 3); }); neh(200, 172, 9, now); pts(46, 200, 262, 230, 14, 5).forEach(([x, y], n) => one(x, y - 5 * ramp(t, 0.4, 1) * Math.abs(Math.sin(now * 2.4 + n)), LAMP, 4.8, lerp(0.45, 1, t), now));
    },
    nations({ now, s }) {
      const t = ramp(s, 0.4, 7), o = { cy: 142, rx: 100, ry: 42, H: 18 }; sky(1); above(200, 0.95, now); land(70); haze(200, 136, 170, 90, 0.9); circuit(now, { ...o, h: () => 1, gate: () => 1, houses: 0.7, lit: 1 }); for (let n = 0; n < 42; n++) { const a = rnd(n) * TAU, d = lerp(1, 1.36, t * (0.6 + 0.4 * rnd(n + 9))), x = 200 + Math.cos(a) * 168 * d * (0.9 + 0.3 * rnd(n + 50)), y = 156 + Math.sin(a) * 84 * d * (0.9 + 0.2 * rnd(n + 70)), c = [SANB, TOB, '204,168,116', FOE][Math.floor(rnd(n + 90) * 4)]; if (y < 80) continue; one(x, y, c, lerp(5.6, 4.4, t), lerp(1, 0.4, t), now); if (n % 3 === 0) W.spear(x + 7, y + 8, 30, lerp(1, 0.6, t), lerp(0.03, 1.35, t)); }
    },
    post({ now, s }) {
      const t = cl(s / 7.4); sky(1); land(120); run(-420, 210, 196, 100, 1, { seed: 4 }); portal(96, 198, 1.1, { built: 1, doors: 0, lit: 0.8 }); U.house(350, 176, 74, 54, 1); tob(326, 196, 11, now); for (const [x, y] of [[40, 226], [66, 240], [26, 250]]) { haze(x, y, 40, 30, 0.6, NOBLE); one(x, y, NOBLE, 8, 1, now); } for (let n = 0; n < 6; n++) { const q = cl(t * 2.1 - n * 0.22), out = n % 2 === 0, y = 216 + n * 9, X = (k) => (out ? lerp(96, 306, k) : lerp(306, 96, k)), Y = (k) => lerp(out ? y : 208, out ? 208 : y, k) + 22 * Math.sin(Math.PI * k); prints((k) => [X(k), Y(k)], q, out ? NOBLE : TOB, 0.6, 0.09); roll(X(q), Y(q) - 5, 0.95); }
    },
    kin({ now, s }) {
      // 两场婚事把两家系在一起：两边的屋子之间，新娘的光走过去，丝带连着
      const t = ramp(s, 0.4, 6); sky(0.9); land(150); for (const [x, y] of [[70, 184], [100, 238]]) U.house(x, y, 72, 48, 1); U.house(322, 212, 100, 70, 1); tob(292, 232, 11, now); one(270, 252, TOB, 8, 1, now); for (const [x, y] of [[36, 204], [60, 206], [66, 256], [88, 258]]) one(x, y, NOBLE, 6.6, 1, now); [[106, 206, 268, 226, 0], [138, 254, 246, 256, 0.3]].forEach(([a, b, c, d, w]) => { const q = ramp(t, w, w + 0.65), P = curve([a, b], [a + 50, b + 16], [c - 50, d + 16], [c, d]); g.beginPath(); for (let n = 0; n <= 30; n++) { const [x, y] = P((n / 30) * q); g.lineTo(x, y + 2 * Math.sin(n * 0.7 + now * 1.6)); } ink('250,190,206', 0.9, 2); one(...P(q), '250,206,218', 7, 1, now); });
    },
    fright({ now, s }) {
      const t = ramp(s, 0.4, 6.4); sky(0.9); land(150); wallRun(200, 104, 1, 17); neh(200, 236, lerp(12, 14, t), now); above(200, 0.6 * t, now); for (const [x, y] of [[96, 232], [74, 248], [306, 234], [330, 250]]) { one(x, y, NOBLE, 7.5, 1, now); say(x, y, x < 200 ? 0 : Math.PI, now + x, NOBLE, 0.8, 60, 10, 0.35); } for (let n = 0; n < 9; n++) { const q = ramp(t, n * 0.07, n * 0.07 + 0.4), x = 200 + [-84, 58, -40, 92, 6, -62, 34, -12, 74][n], y = [262, 270, 274, 260, 264, 276, 256, 280, 280][n]; roll(lerp(420, x, q), lerp(90 + n * 8, y, q), 1.1, lerp(2, 1.6 * (rnd(n) - 0.5), q)); } tob(372, 128, 8, now); haze(372, 128, 70, 44, 0.8 * (1 - 0.5 * t), TOB);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
