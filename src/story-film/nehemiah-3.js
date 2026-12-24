// 《尼希米记》第 3 章故事版的画面：沿着城墙走一圈，一段一段接起来，十座门各有各的样子。人物颜色与布景见 nehemiah-1.js。
// 走法照经文的次序：从北边的羊门往西、往南、再从东边绕回来；人在城外看墙，所以画面一路往右走。
// 参加的人：祭司 暖白，利未人 天青，金匠 亮黄，香料匠 淡粉紫，沙龙的女儿们 淡粉，提哥亚的贵族 淡紫，别的人 蓝白。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, LEVI, NOBLE, PRIEST, QUEEN, RND, STONE, walls } from './nehemiah-1.js';

export const BEATS = [
  { at: '建造羊门，安上门扇', set: 'sheepgate', dur: 7.5, p: {} },
  { at: '挨着他们的是耶利哥人', set: 'jericho', dur: 7, p: {} },
  { at: '哈西拿的子孙建造鱼门', set: 'fishgate', dur: 7.5, p: {} },
  { at: '一家接一家，墙一段接一段', set: 'next', dur: 8, p: {} },
  { at: '没有把脖子低下来', set: 'tekoa', dur: 7, p: {} },
  { at: '修补古门', set: 'oldgate', dur: 7.5, p: {} },
  { at: '从基遍和米斯巴来的人', set: 'afar', dur: 7, p: {} },
  { at: '乌薛是金匠', set: 'smiths', dur: 7.5, p: {} },
  { at: '耶大雅修的', set: 'home', dur: 7, p: {} },
  { at: '还有炉楼', set: 'ovens', dur: 7, p: {} },
  { at: '他和他的女儿们一起修', set: 'daughters', dur: 7.5, p: {} },
  { at: '又接着修了一千肘城墙', set: 'thousand', dur: 7.5, p: {} },
  { at: '粪厂门由玛基雅修补', set: 'dung', dur: 7, p: {} },
  { at: '沙仑修补泉门', set: 'fountain', dur: 7.5, p: {} },
  { at: '对着武库上坡处', set: 'angle', dur: 7, p: {} },
  { at: '热心地修补另一段', set: 'zeal', dur: 7, p: {} },
  { at: '一直到东面水门的对面', set: 'watergate', dur: 7.5, p: {} },
  { at: '从马门往上', set: 'horsegate', dur: 7.5, p: {} },
  { at: '对着自己房间的那一段', set: 'chamber', dur: 6.5, p: {} },
  { at: '一圈绕完', set: 'around', dur: 8, p: {} },
  { at: '在撒玛利亚的军队面前', set: 'samaria', dur: 7, p: {} },
  { at: '这些石头都烧过了', set: 'burned', dur: 7.5, p: {} },
  { at: '就是一只狐狸跳上去', set: 'fox', dur: 7.5, p: {} },
  { at: '我们正被人轻看', set: 'hear', dur: 7, p: {} },
  { at: '整道城墙都接合起来', set: 'half', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, horse, ink, jar, palm, path, seg, sky } = K;
  const W = walls(K), { U, above, beam, box, circuit, curve, day, fade, folks, haze, land, motes, neh, one, portal, pts, road, run, san, say, shape, tob } = W;
  const rnd = (n) => RND[((Math.round(n) % 1200) + 1200) % 1200];
  const rough = (x) => { const q = rnd(Math.floor(x / 46) * 3 + 300); return q < 0.35 ? 0.06 : q < 0.7 ? 0.24 : 0.42; };
  const HALF = 0.56, GY = 198, FOLK2 = '176,226,206';
  /** 狐狸，头朝右，脚在 (x, y)；t 腿的动作 */
  const fox = (x, y, k, t) => at(x, y, 0, () => { const q = '255,206,150'; g.scale(k, k); for (const [e, p] of [[-13, 0], [-9, 1.6], [10, 0.8], [14, 2.4]]) { const w = Math.sin(t + p) * 5; shape([[e, -12], [e + w * 0.4, -6], [e + w, 0]]); ink(q, 1, 3); } shape([[-16, -20], [-30, -30, -44, -20], [-52, -12, -40, -12], [-28, -12, -17, -14]]); g.closePath(); fill('#b0602e'); ink(q, 1, 1.2); shape([[-52, -14], [-46, -19, -42, -16], [-44, -11, -52, -14]]); g.closePath(); fill('#f4e8d4'); shape([[-18, -20], [0, -25, 14, -22], [18, -28, 21, -33], [23, -40], [27, -34], [31, -40], [33, -32], [38, -26, 45, -23], [40, -19, 32, -20], [24, -14, 17, -10], [0, -8, -16, -11], [-21, -15, -18, -20]]); g.closePath(); fill('#c06a34'); ink(q, 1, 1.3); shape([[33, -20], [26, -17, 19, -11]]); ink('244,232,212', 0.9, 2.4); ell(33, -28, 1.1, 1.1); fill('#1a1420'); ell(44.5, -23, 1.4, 1.2); fill('#1a1420'); });
  /** 走到这一段：东西从右边进来，走过的在左边出去 */
  const along = (s, f, d = 250) => { g.save(); g.translate(d * (1 - ramp(s, 0, 2.6)), 0); f(); g.restore(); };
  /** 中间 a–b 这一段墙从塌的修到一半；左边已经接上，右边还塌着 */
  const wall = (a, b, t, seed = 3) => run(-700, 820, GY, 96, (x) => (x < a ? HALF : x > b ? rough(x) : Math.max(rough(x), HALF * cl(t * 1.6 - ((x - a) / Math.max(1, b - a)) * 0.6))), { seed });
  const scene = (dk = 0.4, gy = 136) => { day(dk); land(gy); };
  /** 搬石头：一点光带着一块石头走到墙根，再空着回来 */
  const carry = (now, x0, y0, x1, y1, c, n, a = 1, sp = 0.16) => { const q = (now * sp + n * 0.37) % 1, k = q < 0.62 ? q / 0.62 : 1 - (q - 0.62) / 0.38, x = lerp(x0, x1, k), y = lerp(y0, y1, k); one(x, y, c, 5.6, a, now); if (q < 0.62) fade(a, () => W.stones(x + 18, y + 9, 6, 1, n * 9 + 3)); };
  const crew = (now, c, n, x0, x1, seed = 0) => { for (let m = 0; m < n; m++) { const u = lerp(x0, x1, (m + 0.5) / n); carry(now, u + 20 * (rnd(m + seed) - 0.5) - 16, 250 - 10 * rnd(m + seed + 9), u + 6, 216 + 6 * rnd(m + seed + 20), c, m + seed); } };
  return {
    sheepgate({ now, s }) {
      scene(); const t = ramp(s, 0.4, 6); along(s, () => { wall(260, 820, 0); run(-700, 120, GY, 96, (x) => Math.max(rough(x), HALF * t), { seed: 4 }); portal(190, GY + 2, 1.05, { built: lerp(0.4, 1, cl(t * 1.5)), doors: ramp(t, 0.6, 1), open: 0.2, lit: 0.7 }); for (const [x, y, z] of [[300, 236, 0.62], [340, 250, 0.7], [70, 244, 0.66]]) W.sheep(x, y, z, now, 1); crew(now, PRIEST, 5, 90, 290); one(190, 226, PRIEST, 9, 1, now); }, 160); above(190, 0.75 * ramp(s, 4, 7), now);
    },
    jericho({ now, s }) {
      scene(); const t = ramp(s, 1, 6.4); along(s, () => { for (const x of [292, 330, 372, -40]) palm(x, 150, 46); wall(60, 330, t); crew(now, LAMP, 6, 60, 210); crew(now, FOLK2, 3, 250, 350, 40); W.pickBasket(38, 264, 0.8); });
    },
    fishgate({ now, s }) {
      scene(); const t = ramp(s, 1, 6.4); along(s, () => { wall(300, 820, 0); portal(150, GY + 2, 1.05, { built: 1, doors: ramp(t, 0.45, 0.85), open: 0, lit: 0.6 }); beam(150, lerp(60, 118, ramp(t, 0, 0.35)), 74, 1.1, lerp(0.2, 0, ramp(t, 0, 0.35))); // 晾鱼的绳子
        for (const x of [254, 352]) seg(x, 256, x + 2, 196, '196,150,100', 1, 3); shape([[255, 200], [303, 208, 353, 200]]); ink('226,206,170', 1, 1.2); for (let n = 0; n < 6; n++) { const x = 268 + n * 15, y = 205 + 3 * Math.sin((n / 5) * Math.PI); at(x, y, 0.08 * Math.sin(now * 1.3 + n), () => { shape([[0, 0], [-7, 9, -5, 22], [0, 32], [5, 22], [7, 9, 0, 0]]); g.closePath(); fill('#5f86ac'); ink('206,232,250', 1, 1.1); path([[0, 30], [-5, 39], [5, 39]]); g.closePath(); fill('#5f86ac'); ink('206,232,250', 1, 1); for (const v of [10, 16, 22]) shape([[-3.4, v], [0, v + 3, 3.4, v]]), ink('206,232,250', 0.6, 0.7); }); } crew(now, LAMP, 4, 70, 230); });
    },
    next({ now, s }) {
      // 一家一段：几段墙各自往上长，一段接上一段
      const t = ramp(s, 0.4, 7.4); scene(0.45, 128); const C = [LAMP, FOLK2, '244,206,168', '196,186,250', '250,206,218', '214,226,160']; run(-420, 820, GY, 96, (x) => { const n = Math.floor((x + 420) / 82), q = cl(t * 1.7 - 0.12 * Math.abs(n - 7) - 0.1), edge = Math.abs((((x + 420) % 82) + 82) % 82 - 41) / 41; return Math.max(rough(x) * 0.7, HALF * cl(q * (1.5 - edge * 0.5 * (1 - q)))); }, { seed: 8 }); for (let n = 0; n < 15; n++) { const x = -379 + n * 82, c = C[n % 6]; for (let m = 0; m < 3; m++) carry(now, x - 20 + m * 20, 252 - 6 * (m % 2), x - 14 + m * 16, 216, c, n * 3 + m, 1, 0.13 + 0.02 * m); }
    },
    tekoa({ now, s }) {
      const t = ramp(s, 1, 6); scene(); along(s, () => { wall(-60, 250, t); crew(now, LAMP, 7, 20, 230); for (const [x, y] of [[292, 212], [318, 222], [344, 210]]) { const X = x + 30 * ramp(s, 3, 6.4); haze(X, y, 34, 28, 0.6, NOBLE); one(X, y, NOBLE, 7.5, 1, now); } W.stones(286, 262, 40, 5, 77); W.pickBasket(328, 262, 0.9); W.hammer(364, 262, 0.8, 0.1); });
    },
    oldgate({ now, s }) {
      // 走近看门：两扇门合上，门闩横着推过去
      const t = ramp(s, 0.4, 2.8), b = ramp(s, 3.2, 5.8); scene(0.3); W.cam(1.95, 200, 160, 158, () => { run(-420, 141, GY, 96, HALF, { seed: 5 }); run(259, 820, GY, 96, HALF, { seed: 15 }); portal(200, GY, 1, { built: 1, doors: 1, open: 1 - t, lit: 0.8 * (1 - t) + 0.1 }); for (const e of [-1, 1]) box(200 + e * 14 - 3, 146, 6, 15, '#4a3a30', '255,214,160', 1, 1.1); const x = lerp(268, 200, b); box(x - 27, 150, 54, 7, '#9a6a40', '255,226,170', 1, 1.4); for (let n = 0; n < 4; n++) seg(x - 20 + n * 12, 153, x - 13 + n * 12, 153.4, '255,226,170', 0.5, 0.7); one(x + 34, 158, LAMP, 4.6, 1, now); one(lerp(150, 172, t), 186, LAMP, 4.6, 1, now); });
    },
    afar({ now, s }) {
      const t = ramp(s, 0.2, 6.4); scene(0.4, 112); for (const [x, y, k, m] of [[66, 118, 0.34, 0.1], [186, 110, 0.3, 0.5]]) W.village(x, y, k, 0.8, now, m); run(250, 820, 190, 88, (x) => Math.max(rough(x), HALF * cl(t * 1.4 - 0.4)), { seed: 6 }); [curve([66, 122], [70, 180], [150, 226], [270, 222]), curve([186, 114], [180, 160], [240, 190], [306, 212])].forEach((P, i) => { road(P, 3, 13, 0.6); for (let n = 0; n < 7; n++) { const q = cl(t * 1.25 - n * 0.06); one(...P(q), i ? FOLK2 : LAMP, lerp(3.4, 6, q), 1, now); } });
    },
    smiths({ now, s }) {
      // 细活放在一边：金匠的炭火、小锤、金环，香料匠的油瓶；人搬石头去了
      const t = ramp(s, 1.4, 6.4), Y = '255,226,130', V = '226,170,236'; scene(); wall(-60, 420, t); W.bench(108, 264, 132, 30); W.bench(300, 264, 118, 30); W.fire(66, 232, 0.36, now, lerp(1, 0.25, t)); for (const [x, r] of [[96, 5], [112, 6.5], [130, 4.5]]) { ell(x, 229, r, r * 0.6); ink('255,226,150', 1, 2); } at(154, 230, -0.3, () => { seg(-12, 0, 8, 0, '196,150,100', 1, 2.6); box(6, -5, 7, 10, '#8390b4', '236,242,255', 1, 1); }); for (const [x, h] of [[262, 20], [280, 15], [300, 23], [320, 16], [338, 19]]) jar(x, 234, h); for (let n = 0; n < 9; n++) { const q = (now * 0.12 + n / 9) % 1; ell(300 + Math.sin(q * 6 + n) * 10, 212 - q * 40, 1.4, 1.4); fill(`rgba(${V},${0.7 * Math.sin(Math.PI * q) * (1 - t * 0.6)})`); } const go = (x0, x1, c) => { const q = ramp(s, 0.6, 4), x = lerp(x0, x1, q), y = lerp(222, 210, q); haze(x, y, 40, 30, 0.6, c); one(x, y, c, 8.5, 1, now); W.stones(x + 24, y + 12, 8, 1, 31); }; go(96, 178, Y); go(318, 226, V);
    },
    home({ now, s }) {
      // 对着自己房子的那一段：房子在墙里面，门正对着缺口；缺口一层层补上
      const t = ramp(s, 0.6, 6.4); scene(0.3); for (const [x, w, h] of [[-150, 80, 50], [-40, 76, 46], [336, 80, 48], [450, 76, 46]]) U.house(x, 168, w, h, 0.3); haze(196, 130, 90, 60, 0.9); U.house(196, 176, 120, 78, 1); run(-420, 820, 212, 84, (x) => (x > 120 && x < 276 ? lerp(0.04, HALF, t) : x < 120 ? HALF : rough(x) * 0.8), { seed: 12 }); one(170, 240, LAMP, 9, 1, now); for (let n = 0; n < 3; n++) carry(now, 236 + n * 24, 258, 204 + n * 22, 226, LAMP, n + 50); W.mortar(120, 262, 0.9);
    },
    ovens({ now, s }) {
      const t = ramp(s, 1, 6.2); scene(0.3); along(s, () => { wall(-60, 100, 1); run(196, 820, GY, 96, (x) => Math.max(rough(x), HALF * cl(t * 1.5 - 0.5)), { seed: 9 }); const h = lerp(0.35, 1, t); run(108, 196, GY + 4, 138, h, { seed: 22 }); if (h > 0.97) box(103, GY - 141, 98, 7, '#5a6484', STONE, 1, 1.2); box(140, GY - 28, 22, 32, '#0a1022', STONE, 0.9, 1.1); for (const [x, y, k] of [[244, 244, 1], [300, 252, 1.15], [354, 242, 0.95]]) at(x, y, 0, () => { g.scale(k, k); haze(0, -20, 40, 34, 0.7, '255,160,90'); W.smoke(0, -38, 70, now, 0.7, 0.6); shape([[-20, 0], [-22, -22, -11, -34], [11, -34], [22, -22, 20, 0]]); g.closePath(); fill('#7a4a34'); ink('236,170,120', 1, 1.4); ell(0, -34, 11, 3.6); fill('#ffb45a'); ink('255,220,160', 1, 1.2); for (const v of [-10, -21]) shape([[-20, v], [0, v + 5, 20, v]]), ink('236,170,120', 0.45, 0.9); shape([[-6, 0], [-6, -9, 0, -9], [6, -9, 6, 0]]); g.closePath(); fill('#ff9a4a'); }); crew(now, LAMP, 3, 70, 210); });
    },
    daughters({ now, s }) {
      const t = ramp(s, 0.8, 6.6); scene(0.45); along(s, () => { wall(30, 380, t); haze(92, 226, 50, 40, 0.6, LAMP); carry(now, 70, 246, 96, 218, LAMP, 1, 1, 0.13); for (let n = 0; n < 4; n++) { const x = 150 + n * 52; haze(x, 230, 40, 34, 0.6, QUEEN); carry(now, x - 12, 252, x + 10, 218, QUEEN, n + 2, 1, 0.14); } W.mortar(42, 264, 0.9); W.hammer(352, 262, 0.9, -0.1); W.pickBasket(300, 268, 0.8); });
    },
    thousand({ now, s }) {
      const t = ramp(s, 0.6, 7); sky(1); land(74); const a = W.UG[3], b = W.UG[4], o = { cy: 140, rx: 152, ry: 66 }; W.cam(1.2, 188, 150, 150, () => { circuit(now, { ...o, h: (u) => (u < a ? HALF : u < b ? HALF * cl((lerp(a, b, t * 1.05) - u) * 40) : 0), gate: (i) => (i < 3 ? 1 : i === 3 ? ramp(s, 0, 1.4) : 0), houses: 0.62, lit: 0.4 }); for (let n = 0; n < 9; n++) { const u = lerp(a, b, cl(t - n * 0.045)), [x, y] = W.P(u, o); one(x + (x - 200) * 0.09, y + 10 + (n % 3) * 4, LAMP, 4, 1, now); } });
    },
    dung({ now, s }) {
      const t = ramp(s, 0.8, 6); scene(0.25); along(s, () => { wall(-60, 60, 1); run(209, 820, GY, 96, (x) => rough(x), { seed: 9 }); portal(150, GY + 2, 1.02, { built: lerp(0.6, 1, t), doors: ramp(t, 0.6, 1), open: 0.75, lit: 0.6 }); shape([[232, 262], [262, 226, 300, 218], [330, 206, 356, 226], [392, 244, 420, 262]]); g.closePath(); fill('#3a3436'); ink('176,160,156', 1, 1.3); for (let n = 0; n < 46; n++) { const x = 250 + rnd(n) * 150, y = 258 - rnd(n + 60) * 34 * Math.sin(((x - 236) / 180) * Math.PI); seg(x - 4, y, x + 4, y - 2 + 4 * rnd(n + 90), n % 3 ? '176,160,156' : '206,150,110', 0.75, 1.3); } W.smoke(320, 214, 60, now, 0.4, 0.8); haze(150, 226, 60, 44, 0.6, FOLK2); for (let n = 0; n < 4; n++) { const q = (now * 0.11 + n / 4) % 1, x = lerp(156, 262, q), y = 226 + 16 * q; one(x, y, n ? LAMP : FOLK2, n ? 5.4 : 8, 1, now); W.pickBasket(x + 13, y + 12, 0.45, 0); } });
    },
    fountain({ now, s }) {
      const t = ramp(s, 0.8, 6); scene(0.4); along(s, () => { run(-700, 40, GY, 96, HALF, { seed: 4 }); run(170, 820, GY, 96, (x) => Math.max(rough(x), HALF * cl(t * 1.5 - (x - 170) / 500)), { seed: 9 }); portal(104, GY + 2, 1.02, { built: 1, doors: ramp(t, 0.3, 0.7), open: 0.6, lit: 0.7 }); fade(ramp(t, 0.1, 0.3), () => { const y = lerp(40, 86, ramp(t, 0.1, 0.45)); for (let n = 0; n < 6; n++) { ell(54 + n * 20, y + 5, 4, 4); fill('#7a5232'); ink('236,190,130', 1, 1); } box(42, y - 7, 124, 8, '#5a6484', STONE, 1, 1.3); }); for (let n = 0; n < 7; n++) box(212 + n * 11, 136 + n * 9, 60, 9, n % 2 ? '#48526f' : '#5a6484', STONE, 1, 1); W.pool(286, 238, 78, 20, now); for (const x of [366, 392]) W.olive(x, 232, 0.6, now); crew(now, LAMP, 3, 60, 180); });
    },
    angle({ now, s }) {
      // 城墙转角：墙面往里折过去，角上一座楼；坡上是存兵器的屋子
      const t = ramp(s, 0.8, 6); scene(0.35, 128); box(262, 74, 104, 54, '#2c3a62', STONE, 1, 1.3); seg(256, 74, 372, 74, STONE, 1, 2.6); box(304, 98, 18, 30, 'rgba(255,206,122,0.6)', GOLD, 0.9, 1); for (let n = 0; n < 7; n++) W.spear(270 + n * 11 + (n > 2 ? 20 : 0), 130, 42, 1, 0.02 * (n - 3)); run(-420, 176, GY + 4, 96, (x) => Math.max(rough(x), HALF * cl(t * 1.5)), { seed: 5 }); g.save(); g.transform(1, -0.16, 0, 1, 0, 38); run(222, 900, GY + 4, 96, (x) => Math.max(rough(x), HALF * cl(t * 1.6 - 0.5)), { seed: 15 }); g.restore(); run(170, 228, GY + 10, 118, lerp(0.3, 1, t), { seed: 31 }); for (let n = 0; n < 5; n++) carry(now, 40 + n * 26, 256, 60 + n * 24, 220, LEVI, n + 12); haze(262, 238, 40, 32, 0.6, LAMP); one(262, 238, LAMP, 8.5, 1, now); carry(now, 310, 256, 280, 224, LAMP, 3);
    },
    zeal({ now, s }) {
      // 巴录那一段长得最快
      const t = ramp(s, 0.4, 6), C = '255,176,96'; scene(0.4); U.house(336, 160, 86, 54, 0.9); run(-420, 820, GY, 96, (x) => (x > 130 && x < 270 ? lerp(0.08, HALF + 0.3, cl(t * 1.3)) : Math.max(rough(x) * 0.8, 0.3 * t)), { seed: 3 }); haze(200, 196, 110, 60, 0.9, C); for (let n = 0; n < 2; n++) carry(now, 176 + n * 34, 256, 184 + n * 30, 214, C, n * 2, 1, 0.55); for (const x of [40, 90, 310, 362]) carry(now, x, 256, x + 8, 220, LAMP, x, 1, 0.09); W.mortar(244, 266, 0.9); W.hammer(146, 264, 0.9, 0.05);
    },
    watergate({ now, s }) {
      const t = ramp(s, 0.8, 6); scene(0.42); along(s, () => { run(-700, 56, GY, 96, HALF, { seed: 4 }); portal(116, GY + 2, 1.02, { built: 1, doors: 1, open: 1, lit: 0.9 }); run(176, 262, GY + 6, 128, lerp(0.6, 1, t), { seed: 40 }); if (t > 0.96) box(171, GY - 129, 96, 7, '#5a6484', STONE, 1, 1.2); run(262, 820, GY, 96, (x) => Math.max(rough(x), HALF * cl(t * 1.5 - (x - 262) / 400)), { seed: 9 }); for (let n = 0; n < 4; n++) { const q = (now * 0.09 + n / 4) % 1, x = lerp(330, 116, q), y = 252 - 34 * q; one(x, y, PRIEST, 5.4, 1, now); jar(x + 13, y + 9, 15); } crew(now, LAMP, 4, 250, 380, 70); });
    },
    horsegate({ now, s }) {
      const t = ramp(s, 0.8, 6.4); scene(0.4); along(s, () => { for (const x of [201, 271, 341, 411, 481]) U.house(x, 160, 56, 52, 0.9); portal(92, GY + 2, 1.02, { built: 1, doors: 1, open: 0.8, lit: 0.8 }); run(-700, 33, GY, 96, HALF, { seed: 4 }); run(151, 820, GY, 96, (x) => { const e = Math.abs((((x - 201 + 35) % 70) + 70) % 70 - 35) / 35; return HALF * cl(t * 1.6 - 0.45 * e); }, { seed: 9 }); horse(56, 252, 0.72, 0.6 + Math.sin(now * 0.8) * 0.1, 1, ['#4a4668', '222,214,240', '196,150,110']); for (let n = 0; n < 4; n++) carry(now, 191 + n * 70, 250, 201 + n * 70, 218, PRIEST, n + 5, 1, 0.13); });
    },
    chamber({ now, s }) {
      const t = ramp(s, 0.6, 5.6); scene(0.22); haze(200, 128, 70, 60, 0.9); U.house(200, 150, 46, 40, 1); run(-420, 820, 202, 84, (x) => (x > 160 && x < 240 ? lerp(0.05, HALF, t) : HALF), { seed: 14 }); carry(now, 176, 252, 194, 214, LAMP, 1, 1, 0.2); haze(190, 232, 44, 34, 0.5, LAMP); W.hammer(250, 256, 0.9, 0.06);
    },
    around({ now, s }) {
      const t = ramp(s, 0.4, 5), q = ramp(s, 4.6, 7.6); sky(1); land(74); const o = { cy: 144, rx: 154, ry: 66 }; circuit(now, { ...o, h: (u) => HALF * cl((lerp(0.86, 1.03, t) - u) * 24), gate: () => 1, houses: 0.62, lit: 0.6 }); for (let n = 0; n < 8; n++) { const u = lerp(0.86, 1, cl(t - n * 0.05)), [x, y] = W.P(u, o); one(x + (x - 200) * 0.06, y - 14 - (n % 3) * 4, n % 2 ? '255,226,130' : FOLK2, 4.4, 1, now); } for (let n = 0; n < 40; n++) { const [x, y] = W.P(n / 40, o); haze(x, y - 6, 16, 12, 0.9 * cl((q * 1.1 - n / 40) * 12)); }
    },
    samaria({ now, s }) {
      const t = ramp(s, 0.2, 5); day(0.2); haze(160, 190, 260, 120, 0.7 * t, FOE); land(130); W.zion(312, 150, 0.34, now, { lit: 0.5 }); for (let n = 0; n < 46; n++) { const x = -330 + (n % 23) * 36 + rnd(n) * 16, y = 224 + Math.floor(n / 23) * 24 + rnd(n + 50) * 9; if (Math.abs(x - 200) < 46) continue; one(x, y, FOE, 4.8, 0.95, now); if (n % 2) W.spear(x + 6, y + 8, 38, 1, 0.03); } san(lerp(120, 188, t), 196, lerp(10, 15, t), now); tob(228, 206, 10, now); say(188, 196, -2.5, now, '244,120,96', t, 90, 20, 0.5);
    },
    burned({ now, s }) {
      // 一堆烧裂的石头和灰；有人从灰里把石头一块块翻出来，码回墙上
      const t = ramp(s, 0.8, 7); day(0.25); land(136); shape([[-20, 262], [40, 214, 110, 208], [160, 196, 196, 222], [232, 242, 262, 262]]); g.closePath(); fill('#2e2a30'); ink('150,136,140', 1, 1.2); for (let n = 0; n < 30; n++) { const x = 4 + rnd(n) * 230, h = 48 * Math.sin(cl((x + 20) / 280) * Math.PI), y = 260 - rnd(n + 40) * h, r = 7 + 5 * rnd(n + 80); fade(n < 20 ? 1 - 0.9 * cl(t * 24 - n) : 1, () => { path([[x - r, y], [x - r * 0.8, y - r * 0.8], [x + r * 0.2, y - r], [x + r, y - r * 0.6], [x + r * 0.9, y]]); g.closePath(); fill('#241d22'); ink('186,110,84', 0.9, 1.1); seg(x - r * 0.3, y - r * 0.9, x + r * 0.1, y - 1, '226,120,80', 0.7, 0.9); }); } run(262, 820, 214, 100, (x) => lerp(0.08, HALF, cl(t * 1.6 - (x - 262) / 700)), { seed: 13 }); for (let n = 0; n < 5; n++) { const q = (now * 0.15 + n / 5) % 1, x = lerp(150, 290, q), y = lerp(240, 248, q); one(x, y, LAMP, 5.6, 1, now); W.stones(x + 18, y + 8, 6, 1, n * 9 + 5); }
    },
    fox({ now, s }) {
      // 他嘴里那只狐狸：跳上去，在墙头走过去，墙没有塌
      const t = ramp(s, 0.4, 2), q = ramp(s, 1.9, 7), top = 214 - 5 * 11.5; day(0.25); land(130); run(-420, 820, 214, 96, 0.625, { seed: 17 }); fox(q > 0 ? lerp(70, 300, q) : lerp(-16, 70, t), lerp(262, top - 1, t) - 34 * Math.sin(Math.PI * t), 1.12, now * (q > 0 && q < 1 ? 7 : 0)); tob(362, 246, 10, now); san(386, 234, 9, now); say(356, 244, -2.5, now, '244,160,96', 1, 70, 16, 0.4); folks(pts(9, 150, 246, 90, 12, 4), now, { r: 5 });
    },
    hear({ now, s }) {
      const t = ramp(s, 0.6, 5.6); sky(1); above(170, t, now); land(150); run(-420, 820, 206, 96, 0.5, { seed: 7 }); neh(170, 234, 13, now); motes(170, 222, 10, lerp(30, 170, t), -1.85, -1.3, now, 1, { n: 32, flow: 0.13, k: 1.4 }); san(372, 242, 9, now, 0.8); tob(394, 252, 8, now, 0.8); for (let n = 0; n < 9; n++) { const q = cl(t * 1.3 - n * 0.04), k = q < 0.5 ? q * 2 : 2 - q * 2, x = lerp(360, 236, k) + rnd(n) * 14, y = lerp(238, 222, k) + rnd(n + 9) * 20 - 10; seg(x - 6, y, x + 6, y - 2, '244,120,96', 0.8, 1.8); } folks([[96, 244], [124, 254], [226, 256], [66, 254]], now, { r: 5.4, a: 0.8 });
    },
    half({ now, s }) {
      const t = ramp(s, 0.4, 7), o = { cy: 146, rx: 158, ry: 68 }; day(0.5 * t); land(74); circuit(now, { ...o, H: 22, h: () => HALF * lerp(0.4, 1.05, t), gate: () => 1, houses: 0.62, lit: 0.8 }); for (let n = 0; n < 60; n++) { const [x, y] = W.P(n / 60 + 0.02 * Math.sin(now * 0.4 + n), o), k = 1.07 + 0.05 * rnd(n); one(200 + (x - 200) * k, 146 + (y - 146) * k + 5 + 1.5 * Math.sin(now * 3 + n), LAMP, 4, ramp(t, rnd(n) * 0.5, rnd(n) * 0.5 + 0.3), now); } neh(300, 252, 10, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
