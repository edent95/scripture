// 《罗马书》第 1 章的画面：从哥林多写给罗马的信；上帝的大能；受造的万物本来看得见；上帝把他们交了出去。
// 谁是哪种光（第 1 到 8 章一致，照哥林多前书、腓立比书）：保罗 橙，众人 蓝白，上帝与基督 金光（不画样子），罪、死、愤怒 暗红的烟。
//
// ── roman(K0)：第 2 到 8 章也用的零件，从这里 import ──
//   letterProps 的全部，加上：me 保罗；one(x, y, c, r, a) 一个人；both(x, y, r, k, c) 从蓝白变成金；far(now) 两边远处的人；step(now, on) 走路的起伏
//   gloom(x, y, r, a, now) 暗红的软烟；sun(x, y, r, now, a) 上帝给的金光；slab(x, y, k, { tilt, lit, a, c }) 刻着律法的石版；tomb(x, y, z, roll, lit) 凿在岩石里的墓
//   rome(x, y, z, lit) 山丘上的罗马城；tree(x, y, h, now, { leaf, fruit, c }) 一棵树；ledge(x, y, w, h) 石台；log(x, y, z) 一捆柴
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { carve, tools } from './1corinthians-1.js';
import { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, letterProps, scatter } from './philippians-1.js';

export const SIN = '206,58,62', SOFT = '255,232,176', KING = '184,140,236', TEAL = '112,208,200';
export { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, scatter };

export const BEATS = [
  { at: '城哥林多', set: 'letter', dur: 7.5, p: {} },
  { at: '被分别出来', set: 'call', dur: 7.5, p: {} },
  { at: '借着他的众先知', set: 'scrolls', dur: 7.5, p: {} },
  { at: '大卫（古代', set: 'line', dur: 8, p: {} },
  { at: '从死人中复活', set: 'rise', dur: 8, p: {} },
  { at: '在所有外族人', set: 'coasts', dur: 8, p: {} },
  { at: '所有在罗马', set: 'rome', dur: 8, p: {} },
  { at: '传遍了全世界', set: 'world', dur: 7.5, p: {} },
  { at: '不停地提到', set: 'nights', dur: 8, p: {} },
  { at: '彼此的信，一同得到鼓励', set: 'share', dur: 7.5, p: {} },
  { at: '到现在还受着阻拦', set: 'blocked', dur: 8, p: {} },
  { at: '我都欠他们的债', set: 'debt', dur: 7.5, p: {} },
  { at: '我不以福音为耻', set: 'power', dur: 8, p: {} },
  { at: '从信到信', set: 'relay', dur: 8, p: {} },
  { at: '用不义压制真理', set: 'wrath', dur: 8, p: {} },
  { at: '借着所造的东西', set: 'made', dur: 9, p: {} },
  { at: '心就昏暗了', set: 'shut', dur: 7.5, p: {} },
  { at: '换成了必朽坏的', set: 'idols', dur: 8, p: {} },
  { at: '随着心里的欲望', set: 'letgo', dur: 8, p: {} },
  { at: '（信读到这里', set: 'hush', dur: 7, p: {} },
  { at: '不值得把上帝存在心里', set: 'lampout', dur: 7.5, p: {} },
  { at: '不义、邪恶、贪婪', set: 'street', dur: 8.5, p: {} },
  { at: '不听从父母', set: 'list', dur: 8.5, p: {} },
  { at: '还赞同别人去做', set: 'approve', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const RND = (() => { const q = seeded(4507); return Array.from({ length: 400 }, () => q()); })();
const FAR = scatter(20, L, R, 236, 262, 83, 30).filter(([x]) => x < -14 || x > 414);

export const roman = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, ink, light, path, ring, seg, haze, fade, poly, box, paul, people, rays, tileHouse, temple, leaf } = K;
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const one = (x, y, c = LAMP, r = 6.4, a = 1, h = 0.35) => { haze(x, y, r * 5.4, h * a, c); light(x, y, r, c, a); };
  const both = (x, y, r, k, c = SOFT, c0 = LAMP) => { haze(x, y, r * 5.4, 0.6 * k, c); light(x, y, r, c0, 1 - k); light(x, y, r * (1 + 0.1 * k), c, k); };
  const far = (now, a = 0.5) => people(FAR, now, a, 4.2);
  /** 暗红的软烟，没有轮廓 */
  const gloom = (x, y, r, a, now, c = SIN) => { if (a <= 0.01) return; for (let n = 0; n < 7; n++) { const t = n * 0.9 + now * 0.16 * (n % 2 ? 1 : -1), d = r * 0.5 * (0.5 + 0.5 * RND[n]); const X = x + Math.cos(t) * d * 1.5, Y = y + Math.sin(t) * d * 0.7, q = r * (0.5 + 0.35 * RND[n + 9]); haze(X, Y, q, 0.75 * a, '18,6,14'); haze(X, Y, q * 1.1, 0.5 * a, c); } };
  const sun = (x, y, r, now, a = 1, ry = 1) => { if (a <= 0.01) return; haze(x, y, r * 11, 0.72 * a); light(x, y, r * (1 + 0.03 * Math.sin(now * 2)), GOLD, a); if (ry) rays(x, y, r * 1.55, r * 3.3 * ry, now, a); };
  /** 刻着律法的石版：上边不齐，中心 (x, y)，k = 1 时约 46 宽 68 高 */
  const slab = (x, y, k, { tilt = 0, lit = 1, a = 1, c = '#6a6684', glow = 0 } = {}) => fade(a, () => { if (glow) haze(x, y, 80 * k, 0.8 * glow); at(x, y, tilt, () => { g.scale(k, k); const P = [[-22, 33], [-23, -20], [-19, -31], [-6, -34], [11, -32], [21, -27], [23, 0], [22, 32], [4, 35]]; poly(P.map(([u, v]) => [u + 4, v + 3]), '#39344e', PALE, 0.6, 1); poly(P, c, '232,226,248', 1, 1.4); g.beginPath(); carve(g, 0, 2, 37, 6, 9.2, { k: lit, m: 5 }); ink(FAIR, 1, 1.1); for (const [p, q, m, n] of [[-19, 20, -14, 27], [15, -28, 19, -21], [14, 24, 19, 17]]) seg(p, q, m, n, PALE, 0.5, 0.8); }); });
  /** 凿在山岩里的墓，方口；roll 圆石滚开几成 */
  const tomb = (x, y, z, roll, lit = 0) => at(x, y, 0, () => { g.scale(z, z); poly([[-104, 0], [-92, -46], [-70, -82], [-30, -98], [12, -92], [52, -106], [88, -72], [108, -30], [118, 0]], '#1c284a', PALE, 0.95, 1.6); for (let n = 0; n < 9; n++) seg(-76 + n * 19, -50 - ((n * 17) % 30), -82 + n * 20, -26 - ((n * 13) % 24), PALE, 0.3, 0.9); box(-24, -54, 48, 54, '#04070f', PALE, 1, 1.5); if (lit > 0.01) { g.fillStyle = `rgba(255,222,150,${0.85 * lit})`; g.fillRect(-23, -53, 46, 53); haze(0, -26, 110, 0.9 * lit); } const X = lerp(0, 60, roll); at(X, -29, roll * 2.1, () => { ell(0, 0, 31, 31); fill('#33426c'); ink(LAMP, 1, 1.7); for (const [a, b, c, d] of [[-14, -12, -4, -16], [6, 9, 16, 4], [-10, 12, -2, 16], [4, -8, 12, -12], [-19, 2, -12, 6]]) seg(a, b, c, d, PALE, 0.55, 1); }); });
  /** 山丘上的罗马：河、几座低丘、层层瓦顶，最高处一座神庙。城脚正中在 (x, y)，z = 1 时约 360 宽 */
  const rome = (x, y, z, lit = 1) => at(x, y, 0, () => { g.scale(z, z);
    poly([[-190, 0], [-168, -30], [-128, -44], [-96, -34], [-62, -66], [-22, -82], [16, -74], [40, -50], [78, -62], [118, -54], [150, -30], [190, 0]], '#17223f', PALE, 0.65, 1.1); temple(-20, -76, 58, 40, 1);
    for (const [a, b, w] of [[-138, -36, 26], [-112, -32, 26], [-78, -44, 26], [-54, -56, 24], [30, -52, 26], [66, -52, 26], [96, -48, 26], [128, -34, 24], [-94, -20, 30], [-60, -26, 30], [-24, -40, 28], [4, -34, 28], [40, -26, 30], [76, -28, 30], [112, -20, 30], [-126, -10, 32], [-80, -4, 34], [-38, -10, 34], [8, -8, 34], [54, -4, 34], [98, -2, 32], [142, -6, 28]]) tileHouse(a, b, w, 19, lit);
    poly([[-190, 5], [-150, 1], [-90, 8], [-20, 4], [60, 9], [130, 3], [190, 7], [190, 20], [120, 16], [40, 22], [-30, 17], [-110, 21], [-190, 17]], '#22407a', LAMP, 0.8, 1); for (const [a, b] of [[-150, 10], [-96, 13], [-30, 11], [30, 15], [96, 11], [140, 12]]) seg(a, b, a + 18, b - 0.6, LAMP, 0.5, 0.8); });
  const tree = (x, y, h, now, { leaf: lf = 1, fruit = 0, c = LEAF, fc = '#d9a045' } = {}) => { const w = h * 0.055; g.beginPath(); g.moveTo(x - w * 1.7, y); g.quadraticCurveTo(x - w * 0.6, y - h * 0.2, x - w * 0.9, y - h * 0.46); g.lineTo(x + w * 0.9, y - h * 0.46); g.quadraticCurveTo(x + w * 0.5, y - h * 0.2, x + w * 1.9, y); g.closePath(); fill('#4a3a34'); ink(CLAY, 1, 1.4); for (const [e, u, v] of [[-1, 0.34, 0.68], [1, 0.36, 0.7], [-1, 0.12, 0.88], [1, 0.14, 0.9], [-1, 0.42, 0.52], [1, 0.43, 0.53]]) { g.beginPath(); g.moveTo(x + e * w * 0.5, y - h * 0.42); g.quadraticCurveTo(x + e * u * h * 0.4, y - h * (v - 0.02), x + e * u * h, y - h * v); ink(CLAY, 0.95, h * 0.018); } for (let n = 0; n < 90 * lf; n++) { const a = n * 2.39996, q = Math.sqrt((n + 0.5) / 90); leaf(x + Math.cos(a) * q * h * 0.5, y - h * 0.7 + Math.sin(a) * q * h * 0.27, a + Math.sin(now * 0.8 + n) * 0.08, h / 190, c, 0.9); } for (let n = 0; n < 15; n++) { const a = n * 2.39996 + 0.7, q = Math.sqrt((n + 0.6) / 15), k = cl(fruit * 1.8 - ((n * 0.618) % 1) * 0.8); if (k < 0.03) continue; const X = x + Math.cos(a) * q * h * 0.43, Y = y - h * 0.66 + Math.sin(a) * q * h * 0.22; haze(X, Y, h * 0.09 * k, 0.5 * k); ell(X, Y, h * 0.034 * k, h * 0.036 * k); fill(fc); ink(FAIR, 1, 1); } };
  const ledge = (x, y, w, h) => { box(x - w / 2, y - h, w, h, '#26335a', PALE, 1, 1.3); box(x - w / 2 - 5, y - h - 6, w + 10, 7, '#2d3c6a', PALE, 1, 1.2); };
  const log = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); for (const [a, b, r] of [[-6, -4, 0.06], [5, -5, -0.08], [-2, -11, 0.04], [7, -12, -0.05], [1, -18, 0.02]]) at(a, b, r, () => { g.beginPath(); g.roundRect(-24, -3.6, 48, 7.2, 3); fill('#5a4030'); ink(CLAY, 1, 1.2); ell(24, 0, 2, 3.4); fill('#a07a50'); ink(CLAY, 1, 0.9); }); for (const e of [-9, 11]) seg(e, -23, e + 1, 0, '170,92,64', 1, 2); });
  return { ...K, corinth: tools(K0).city, both, far, gloom, ledge, log, me, one, rome, slab, step, sun, tomb, tree };
};

const COAST = [[-150, 128], [-40, 126], [66, 128], [168, 126], [262, 129], [350, 206], [240, 238], [110, 242], [0, 236], [470, 214], [560, 130], [-240, 232]];
const sets = (K0) => {
  const K = roman(K0), { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water, dawn, wheat, haze, ground, scene, fade, poly, box, lamp, table, people, rays, feet, sheep, ox, rock, papyrus, letter, inkpot, road, milestone, flow, voyage, tileHouse, arch, door, room, scroll, sack, corinth, stoa, palm, both, far, gloom, ledge, me, one, rome, slab, step, sun, tomb, grapes } = K;
  return {
    letter({ s, now }) {
      sky(1); water(0, 6, 0.04, 150); voyage(48, 162, 0.5, now, 1); corinth(322, 172, 0.9); g.fillStyle = '#18213f'; g.fillRect(L, 212, R - L, 200); seg(L, 212, R, 212, PALE, 0.8, 1.4); g.beginPath(); for (let n = 0; n < 5; n++) { g.moveTo(L, 222 + n * n * 5); g.lineTo(R, 222 + n * n * 5); } ink(PALE, 0.16, 0.9);
      // 哥林多海边的平台上，保罗口授，另一个人握笔写
      const k = cl((s - 0.8) / 6.4), w = 0.78 * k, X = 158, Y = 136, W = 186, H = 84, rows = Math.floor((H - 18) / 8), cw = (W - 24) / 3, d = w * rows * 3, c = Math.min(2, Math.floor(d / rows)), r = Math.floor(d - c * rows); papyrus(X, Y, W, H, { open: ramp(s, 0, 1), write: w }); const px = X - W / 2 + 16 + c * cw + (cw - 10) * 0.94 * (d % 1), py = Y - H / 2 + 13 + r * 8;
      table(158, 200, 216, 40); inkpot(258, 198, 0.95); lamp(70, 198, 0.8, now); if (k > 0) { seg(px + 3, py - 6, px + 18, py - 34, CLAY, 1, 3); one(px + 21, py - 40, LAMP, 6); } me(318, 224, 10, now); flow((t) => [lerp(306, px + 30, t), lerp(218, py - 34, t) - Math.sin(Math.PI * t) * 20], now, { n: 6, sp: 0.24, c: PAUL, k: ramp(s, 0.4, 1.6) });
    },
    call({ s, now }) {
      const k = ramp(s, 2, 7), c = ramp(s, 0.5, 2.6); sky(1); water(0, 4, 0.04, 150); corinth(-20, 172, 0.7); ground(176, 0.5); const f = (t) => [lerp(110, 470, t), 236 - 44 * t + Math.sin(t * 6) * 5]; road(f, (t) => lerp(14, 6, t)); milestone(232, 206, 26); tileHouse(420, 184, 40, 28, k); tileHouse(372, 182, 34, 24, k);
      // 一群人里，一点光被金光照到，变成橙色，自己走上了路
      const x = lerp(76, 306, k), y = lerp(222, f(0.55)[1] - 8, k); haze(76, 40, 130, 0.7 * c * (1 - 0.5 * k)); flow((t) => [76 + Math.sin(t * 7) * 6, lerp(-40, 214, t)], now, { n: 12, k: c, a: 1 - k, sp: 0.26 }); people([[22, 208, 1], [44, 232, 2], [104, 238, 3], [58, 250, 4], [116, 210, 5], [8, 242, 6], [-60, 236, 2], [-120, 226, 5]], now, 1, 6); feet(90, x, 238, k, 0.7, PAUL); light(x, y, 7, LAMP, 1 - c); if (c > 0) me(x, y - step(now, k > 0 && k < 1), 7 + 3 * c, now, c); flow((t) => [lerp(x + 14, 420, t), lerp(y - 4, 176, t) - Math.sin(Math.PI * t) * 26], now, { n: 6, k: ramp(s, 5, 7), sp: 0.24 });
    },
    scrolls({ s, now }) {
      const H = 236; scene(H, 1, 0.6); sun(200, 60, lerp(3, 14, ramp(s, 3.4, 6.8)), now, ramp(s, 2.6, 5)); // 从前的先知各写各的，一卷卷打开，光都往一处去
      [[60, 170, 0], [154, 178, 1], [246, 178, 2], [340, 170, 3]].forEach(([x, y, n]) => { const o = ramp(s, 0.2 + n * 0.8, 1.6 + n * 0.8), l = ramp(s, 1.2 + n * 0.8, 2.8 + n * 0.8); ledge(x, 224, 74, 14); haze(x, y, 70, 0.7 * l); papyrus(x, y, 80, 58, { open: o, cols: 2, write: ramp(s, 0.8 + n * 0.8, 2.6 + n * 0.8) }); one(x, 246, LAMP, 6.4); flow((t) => [lerp(x, 200, t), lerp(y - 30, 66, t) - Math.sin(Math.PI * t) * 14], now, { n: 8, k: l, sp: 0.2, ph: n * 0.21 }); }); far(now);
    },
    line({ s, now }) {
      sky(1); const k = cl((s - 0.5) / 6.4), f = (t) => [lerp(52, 336, t), 206 - 60 * Math.sin(t * 2.1) + 26 * t + Math.sin(t * 9) * 8]; hills(150, L, R, 0.9); poly([[L, 218], [-60, 214], [40, 214], [130, 172], [230, 164], [310, 184], [400, 196], [R, 200], [R, 420], [L, 420]], '#152041', PALE, 0.7, 1.3); sheep(150, 232, 0.8, now, 1); sheep(186, 240, 0.7, now, 2, -1); palm(-70, 218, 60, 0.7);
      // 从戴金额带的王开始，一代传一代，传到一间小屋
      K.house(20, 216, 46, 40, 0.5); K.house(352, 200, 50, 36, ramp(k, 0.9, 1)); const X = 70, Y = 200; haze(X, Y, 60, 0.6, KING); light(X, Y, 10, KING, 1); g.beginPath(); g.arc(X, Y, 13.5, -2.6, -0.54); ink('255,214,128', 1, 3);
      const P = []; for (let n = 0; n <= 40 * k; n++) P.push(f(0.09 + 0.91 * (n / 40))); if (P.length > 1) { path(P); ink(GOLD, 0.6, 1.5); } for (let n = 1; n < 13; n++) { const t = 0.09 + 0.91 * (n / 13), q = ramp(k, n / 13 - 0.04, n / 13 + 0.04), [x, y] = f(t); if (q > 0) { haze(x, y, 26, 0.5 * q, KING); light(x, y, 5.4, n % 3 ? LAMP : '204,190,250', q); } } const e = ramp(k, 0.94, 1); sun(...f(1), 11, now, e);
    },
    rise({ s, now }) {
      const H = 236, o = ramp(s, 1.2, 3.4), u = ramp(s, 2.8, 6.8); sky(1 - 0.5 * u); dawn(0.6 * u); hills(H - 10, L, R, 0.6); ground(H - 6); tomb(170, H, 1.4, o, o * (1 - 0.3 * u)); sun(170, lerp(200, 52, u), lerp(6, 17, u), now, ramp(s, 1.8, 3)); flow((t) => [170 + Math.sin(t * 9) * 8, lerp(210, 80, t)], now, { n: 10, k: u, sp: 0.3 }); palm(376, H + 4, 90, 0.7); palm(-60, H + 4, 80, 0.7); far(now, 0.4);
    },
    coasts({ s, now }) {
      sky(1); hills(126, L, R, 0.8); g.fillStyle = '#152041'; g.fillRect(L, 124, R - L, 20); water(0, 6, 0.03, 142); poly([[L, 400], [L, 216], [-120, 206], [-30, 214], [60, 226], [150, 222], [250, 224], [310, 196], [380, 182], [500, 188], [R, 180], [R, 400]], '#18233f', PALE, 0.85, 1.4);
      const k = cl((s - 0.4) / 6.8), x = lerp(-20, 300, k), y = 176 + Math.sin(k * 5) * 6; voyage(x, y, 0.55, now, 1); me(x - 2, y - 22, 6.5, now); // 船到一处，那一处的海边就亮起来；最后是画面右边的罗马
      COAST.forEach(([a, b], n) => { const q = n === 5 ? ramp(s, 5.8, 7.6) : ramp(x, a - 60, a - 10), z = b > 180 ? 1.25 : 0.72; haze(a + 6, b - 8, 56 * z, 0.75 * q); flow((t) => [lerp(x, a, t), lerp(y - 20, b - 8, t) - Math.sin(Math.PI * t) * 26], now, { n: 5, k: q, a: cl(1.6 - Math.abs(x - a) / 90), sp: 0.4 }); for (const [dx, dy] of [[-17, 0], [17, 1], [0, 6]]) tileHouse(a + dx * z, b + dy * z, 26 * z, 18 * z, q); });
    },
    rome({ s, now }) {
      const k = ramp(s, 0.2, 3.4), q = ramp(s, 3, 7); sky(1); hills(176, L, R, 0.7); ground(178, 0.4); haze(196, 130, 190, 0.45 * q); rome(200, 190, 1.06, 0.18 + 0.2 * q); const f = (t) => [lerp(-40, 176, t) + Math.sin(t * 4) * 10, lerp(270, 206, t)]; road(f, (t) => lerp(18, 8, t)); // 送信的人进了城，有几家的窗一户户亮成金色
      const [x, y] = f(k); one(x, y - 8 - step(now, k < 1), LAMP, 7); letter(x + 19, y - 14 - step(now, k < 1), 24, -0.2, 0.9); [[56, 170], [104, 156], [160, 150], [214, 158], [262, 170], [310, 166], [128, 186], [240, 186]].forEach(([a, b], n) => { const t = ramp(s, 3 + n * 0.4, 4 + n * 0.4); flow((u) => [lerp(x, a, u), lerp(y - 10, b, u) - Math.sin(Math.PI * u) * 26], now, { n: 4, k: t, a: 1 - 0.4 * t, sp: 0.4, ph: n * 0.17 }); haze(a, b, 32, 0.95 * t); light(a, b, 4.6, SOFT, t); });
    },
    world({ s, now }) {
      sky(1); hills(150, L, R, 0.8); ground(152, 0.4); const T = [[-150, 236, 1.1], [24, 246, 1.25], [70, 172, 0.7], [330, 172, 0.7], [376, 246, 1.25], [560, 230, 1.1], [-60, 180, 0.8], [470, 182, 0.8]]; T.forEach(([a, b], n) => road((t) => [lerp(200, a, t) + Math.sin(t * 5 + n) * 5 * t, lerp(206, b, t)], (t) => lerp(3, b > 200 ? 7 : 3.6, t), { n: 16, a: 0.9 })); // 他们的信从罗马沿着每一条路传出去
      T.forEach(([a, b, z], n) => { const q = ramp(s, 1 + (n % 4) * 0.7, 4.6 + (n % 4) * 0.7); flow((t) => [lerp(200, a, t) + Math.sin(t * 5 + n) * 5 * t, lerp(202, b - 6, t)], now, { n: 8, k: q, sp: 0.2, ph: n * 0.13, r: 2.3 }); const e = ramp(q, 0.8, 1); haze(a, b - 8, 60 * z, 0.75 * e); for (const [dx, dy] of [[-18, 0], [18, 2], [0, 8]]) tileHouse(a + dx * z, b + dy * z, 26 * z, 19 * z, e); });
      haze(200, 176, 110, 0.8); rome(200, 200, 0.56, 1);
    },
    nights({ s, now }) {
      const n3 = cl(s / 7.4) * 3, t = n3 >= 3 ? 0.62 : n3 % 1, H = 192; sky(1); moon(lerp(-10, 410, t), 76 - Math.sin(Math.PI * t) * 48, Math.min(1, t * 8, (1 - t) * 8), 0); hills(178, L, R, 0.8); ground(180, 0.4); // 一夜又一夜，他在屋顶上祷告；祷告里总有那座城
      const v = 0.02 + 0.98 * cl((s - 1) / 5); haze(292, 126, 110, 0.55 * v); fade(0.25 + 0.75 * v, () => rome(292, 160, 0.52, v)); box(-30, H, 176, 130, '#1b2747', PALE, 0.95, 1.6); box(-38, H - 8, 192, 9, '#26335a', PALE, 0.95, 1.4); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(-30, H + r * 14); g.lineTo(146, H + r * 14); for (let m = 0; m < 7; m++) { g.moveTo(-16 + m * 26 + (r % 2) * 12, H + r * 14); g.lineTo(-16 + m * 26 + (r % 2) * 12, H + r * 14 - 14); } } ink(PALE, 0.18, 0.9);
      lamp(36, H - 8, 0.85, now); me(88, 174, 10, now); flow((u) => [88 + Math.sin(u * 6) * 9, lerp(160, -60, u)], now, { n: 14, sp: 0.16 }); flow((u) => [lerp(100, 262, u), lerp(168, 128, u) - Math.sin(Math.PI * u) * 34], now, { n: 8, k: ramp(s, 0.6, 3), sp: 0.17, c: PAUL }); [[210, 236], [252, 242], [336, 236], [-90, 240]].forEach(([x, y]) => tileHouse(x, y, 44, 30, 0));
    },
    share({ s, now }) {
      const H = 236, a = ramp(s, 0, 2), b = ramp(s, 2, 3.6), c = ramp(s, 3.8, 6); scene(H, 0.9, 0.5); room(200, H, 330, 152, { now, hang: false }); const lit = Math.max(b, 0); haze(200, 170, 190, 0.3 + 0.3 * b + 0.4 * c, '244,176,96'); // 他带来的火点着他们的灯；他们的光又回过来照着他
      const x = lerp(44, 128, a), y = 212; [[214, 196], [262, 196], [310, 196]].forEach(([u, v], n) => { const q = ramp(s, 2 + n * 0.45, 3 + n * 0.45); ledge(u, H, 34, 34); lamp(u + 6, v, 0.9, now, q); both(u + 2, 224, 6.6, q); }); both(238, 220, 6.6, b); both(286, 222, 6.6, b); lamp(x + 30, 200, 0.95, now); me(x, y - step(now, a < 1 && a > 0), 9 + 4 * c, now); haze(x, y, 90, 0.7 * c);
      for (let n = 0; n < 3; n++) { flow((t) => [lerp(x + 20, 200 + n * 46, t), lerp(188, 180, t) - Math.sin(Math.PI * t) * (22 + n * 6)], now, { n: 6, k: b, sp: 0.26, ph: n * 0.3, c: '250,196,110' }); flow((t) => [lerp(214 + n * 40, x + 8, t), lerp(218, y, t) + Math.sin(Math.PI * t) * (18 + n * 3)], now, { n: 6, k: c, sp: 0.26, ph: n * 0.3 }); }
    },
    blocked({ s, now }) {
      sky(1); hills(172, L, R, 0.8); ground(174, 0.4); haze(320, 120, 110, 0.6); rome(326, 152, 0.62, 0.8); const T = cl(s / 7) * 3, n = Math.min(2, Math.floor(T)), t = T >= 3 ? 1 : T % 1, out = T >= 3 ? 0.24 : t < 0.5 ? t * 2 : (1 - t) * 2, X = (u, m) => lerp(18, 236, u), Y = (m) => 206 + m * 20; tileHouse(-10, 204, 60, 44, 0.7);
      // 三次往罗马走，三次都被关着的门挡回来；只留下脚印
      box(262, 156, 16, 160, '#22305a', PALE, 1, 1.5); poly([[262, 156], [278, 156], [R, 146], [R, 340], [278, 340]], '#1b274a', PALE, 0.9, 1.3); g.beginPath(); for (let r = 1; r < 7; r++) { g.moveTo(262, 156 + r * 18); g.lineTo(278, 156 + r * 18); g.lineTo(R, 146 + r * 24); } ink(PALE, 0.2, 0.9); door(262, 258, 44, 86, { open: 0 }); seg(238, 214, 286, 214, IRON, 1, 4);
      for (let m = 0; m <= n; m++) { const far0 = m < n || T >= 3 ? 1 : t < 0.5 ? out : 1, bk = m < n || T >= 3 ? 1 : t < 0.5 ? 0 : 1 - out; for (let q = 0; q < 10; q++) { const u = q / 9, e = q % 2 ? 2.4 : -2.4; if (u <= far0) { ell(X(u) - 2, Y(m) - 1 + e, 3.4, 1.7, 0.2); fill(`rgba(${PAUL},0.95)`); } if (1 - u <= bk) { ell(X(u) + 5, Y(m) + 7 + e, 3.4, 1.7, -0.2); fill(`rgba(${PALE},0.6)`); } } } me(X(out), Y(n) - 9 - step(now, T < 3), 9.5, now);
    },
    debt({ s, now }) {
      const H = 206, k = ramp(s, 0.6, 5.6); scene(H, 0.9, 0.6); stoa(52, H, 156, 92, 6, 1); scroll(52, 186, 40, 28, 1, 1); // 左边是说希腊话、读书的人；右边是草顶圆屋、耕田的人；他欠两边的
      for (const [x, z] of [[300, 1], [364, 1.15], [470, 1.1], [560, 1.2]]) { box(x - 24 * z, H - 24 * z, 48 * z, 24 * z, '#3a2f36', CLAY, 1, 1.3); poly([[x - 32 * z, H - 22 * z], [x - 5 * z, H - 56 * z], [x + 5 * z, H - 56 * z], [x + 32 * z, H - 22 * z]], '#5a4a30', '226,190,132', 1, 1.4); for (let n = -4; n <= 4; n++) seg(x + n * 1.2 * z, H - 54 * z, x + n * 7 * z, H - 22 * z, '226,190,132', 0.6, 0.9); box(x - 7 * z, H - 18 * z, 14 * z, 18 * z, '#0a1020', CLAY, 0.9, 1); } ox(330, 262, 0.55, 0); wheat(396, 260, 30, now); wheat(410, 262, 28, now);
      sack(226, 254, 1.15); me(182, 232, 11, now); [[14, 226], [46, 240], [80, 224], [108, 238], [268, 226], [292, 242], [372, 224], [392, 242]].forEach(([x, y], n) => { const q = ramp(s, 0.8 + n * 0.45, 2.4 + n * 0.45); flow((t) => [lerp(186, x, t), lerp(226, y, t) - Math.sin(Math.PI * t) * 46], now, { n: 5, k: q, sp: 0.3, ph: n * 0.17 }); both(x, y, 6.6, q); });
    },
    power({ s, now }) {
      sky(1); const H = 142, k = ramp(s, 0.4, 3); hills(H, L, R, 0.7); const D = [[70, H], [84, 176], [78, 214], [96, 250], [106, 300], [294, 300], [304, 252], [322, 214], [314, 178], [330, H]]; poly([[L, H], ...D, [R, H], [R, 420], [L, 420]], '#2a2430', CLAY, 0.8, 1.5); for (let n = 0; n < 34; n++) { const x = n % 2 ? lerp(L, 60, RND[n]) : lerp(340, R, RND[n]); seg(x, 160 + RND[n + 40] * 110, x + 10, 163 + RND[n + 40] * 110, CLAY, 0.35, 1); }
      // 深坑里的人出不来；金光涌进去，把他们一群一群托上地面
      haze(200, 30, 200, 0.6 + 0.4 * k); { const q = g.createLinearGradient(0, 40, 0, 300); q.addColorStop(0, `rgba(255,222,150,${0.75 * k})`); q.addColorStop(1, `rgba(255,206,120,${0.25 * k})`); g.save(); path([...D]); g.closePath(); g.clip(); g.fillStyle = q; g.fillRect(60, 40, 280, 260); g.restore(); } sun(200, 34, 15, now, 1); for (let m = 0; m < 5; m++) flow((t) => [200 + (m - 2) * 30 * t + Math.sin(t * 8 + m) * 5, lerp(54, 262, t)], now, { n: 7, k, sp: 0.3, ph: m * 0.19 });
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, w = n < 5 ? 0 : 1, q = ramp(s, 2 + w * 1.9 + (n % 5) * 0.2, 4.2 + w * 1.9 + (n % 5) * 0.2), x0 = 126 + ((n * 0.618) % 1) * 148, y0 = 240 + (n % 3) * 9, x1 = w ? 392 - (n - 5) * 13 : 8 + n * 13, u = cl(q * 1.8), v = cl(q * 2.2 - 1.2); both(lerp(lerp(x0, w ? 292 : 108, u), x1, v), lerp(lerp(y0, H - 22, u), H - 8 + (n % 2) * 12, v), 6.4, ramp(q, 0.1, 0.6), SOFT, w ? '176,214,240' : LAMP); }
    },
    relay({ s, now }) {
      sky(1); hills(176, L, R, 0.7); ground(180, 0.4); const N = 11, k = cl((s - 0.4) / 6.2) * N, P = (n) => [lerp(-20, 392, n / (N - 1)), 236 - 58 * Math.sin((n / (N - 1)) * 1.9) + (n % 2) * 6]; // 一个人点着下一个人的灯，一直传下去，天也亮了
      haze(200, 160, 240, 0.5 * cl(k / N)); for (let n = 0; n < N; n++) { const [x, y] = P(n), q = cl(k - n + 0.6), z = 0.86; ledge(x, y + 20, 26, 16); lamp(x + 6, y - 2, z, now, q); both(x + 1, y + 30, 5.8, q); if (n < N - 1) { const [u, v] = P(n + 1), m = cl(k - n - 0.2); if (m > 0 && m < 1) { haze(lerp(x, u, m) - 10, lerp(y, v, m) - 22 - Math.sin(Math.PI * m) * 16, 26, 0.9); light(lerp(x, u, m) - 10, lerp(y, v, m) - 22 - Math.sin(Math.PI * m) * 16, 3.6, GOLD, 1); } } }
      sun(330, 62, 12, now, ramp(s, 5.4, 7.6)); far(now);
    },
    wrath({ s, now }) {
      const H = 236, d = ramp(s, 0.4, 3), k = ramp(s, 1.6, 6); scene(H, 0.6, 0.5); gloom(200, lerp(-30, 26, k), 170, 0.9 * k, now); gloom(20, lerp(-40, 14, k), 130, 0.7 * k, now + 3); gloom(390, lerp(-40, 14, k), 130, 0.7 * k, now + 6); // 金光一样的真理，被他们合力用一块大石压住；边缝里还是漏出光来
      const y = lerp(164, 208, d); haze(200, 224, 170, 0.9 - 0.45 * d); light(200, 222, 15, GOLD, 1); for (const e of [-1, 1]) { haze(200 + e * 78, 226, 66, 0.9); haze(200 + e * 150, 232, 60, 0.6 * d); } poly([[104, y + 10], [100, y - 22], [116, y - 58], [150, y - 72], [206, y - 64], [262, y - 76], [296, y - 50], [304, y - 14], [294, y + 10], [240, y + 15], [160, y + 13]], '#3c4668', PALE, 1, 1.8); path([[150, y - 72], [164, y - 38], [146, y - 8]]); ink(PALE, 0.55, 1.2); path([[262, y - 76], [244, y - 42], [262, y - 6]]); ink(PALE, 0.55, 1.2); for (const [a, b, c, e] of [[118, -14, 150, -18], [180, -6, 226, -10], [250, -20, 284, -12], [128, 2, 160, 4]]) seg(a, y + b, c, y + e, PALE, 0.4, 1);
      [[118, -70], [150, -84], [192, -78], [232, -83], [272, -86]].forEach(([x, b], n) => one(x, y + b - (1 - d) * 12 + Math.abs(Math.sin(now * 3 + n)) * 2.4, RED, 7.4)); far(now, 0.35);
    },
    made({ s, now }) {
      const q = (a, b = a + 1.6) => ramp(s, a, b), D = q(0.8, 7.6); sky(q(0, 1.6)); dawn(0.42 * D); haze(200, 128, 300, 0.75 * D); hills(134, L, R, q(1)); water(0, 4, 0.03, 136); // 星、山、海、树、羊、田，一样一样显出来，后面都是同一片光
      poly([[L, 400], [L, 186], [-60, 182], [60, 190], [170, 200], [280, 188], [400, 180], [R, 184], [R, 400]], '#1c2c44', PALE, 0.8, 1.3); sun(200, 118, lerp(3, 14, D), now, 0.9 * D, 1.3); fade(q(2.2), () => { palm(40, 214, 96, 1); palm(74, 210, 66, 0.9); K.tree(352, 216, 108, now, { fruit: 1 }); palm(-90, 210, 90, 0.8); K.tree(500, 216, 110, now, { fruit: 1 }); }); fade(q(3.4), () => { sheep(128, 226, 1, now, 1); sheep(166, 236, 0.9, now, 2, -1); sheep(100, 242, 0.85, now, 3); ox(262, 236, 0.66, 0, { flip: -1 }); }); fade(q(4.4), () => { for (let n = 0; n < 13; n++) wheat(296 + n * 9, 250 + (n % 3) * 4, 32, now); for (let n = 0; n < 24; n++) wheat(420 + n * 15, 246 + (n % 3) * 5, 34, now); }); fade(q(5), () => { for (let n = 0; n < 6; n++) { const x = 118 + n * 22 + Math.sin(now * 0.4 + n) * 4, y = 60 + Math.abs(n - 2.5) * 9, w = 6 + Math.sin(now * 4 + n) * 2; g.beginPath(); g.moveTo(x - 9, y - w * 0.6); g.quadraticCurveTo(x - 3, y - w, x, y); g.quadraticCurveTo(x + 3, y - w, x + 9, y - w * 0.6); ink(LAMP, 1, 1.7); } }); people([[186, 254, 1], [208, 248, 2], [232, 256, 3], [20, 252, 4], [44, 246, 5], [-60, 240, 3], [440, 226, 2]], now, 1, 5.6);
    },
    shut({ s, now }) {
      const k = ramp(s, 1.4, 4.6), o = ramp(s, 4.2, 6.4); g.fillStyle = '#231e30'; g.fillRect(L, -400, R - L, 1100); g.beginPath(); for (let r = 0; r < 22; r++) { g.moveTo(L, -180 + r * 19); g.lineTo(R, -180 + r * 19); } ink(CLAY, 0.1, 1); // 窗外就是那片光；屋里的人自己把窗板关上，灯也一盏盏灭了
      const X = 200, Y = 92, W = 78, V = 58; box(X - W, Y - V, W * 2, V * 2, '#0a1226', CLAY, 1, 2); g.save(); g.beginPath(); g.rect(X - W, Y - V, W * 2, V * 2); g.clip(); haze(X, Y, 160, 1); sun(X, Y - 6, 15, now, 1); poly([[X - W, Y + 40], [X - 30, Y + 24], [X + 20, Y + 34], [X + W, Y + 22], [X + W, Y + V], [X - W, Y + V]], '#1c2c44', PALE, 0.9, 1.2); g.restore(); haze(X, Y + 20, 200, 0.7 * (1 - k));
      for (const e of [-1, 1]) { const u = X + e * W, v = X + e * lerp(W * 1.9, 1, k), dy = (1 - k) * 9; poly([[u, Y - V], [v, Y - V - dy], [v, Y + V + dy], [u, Y + V]], '#4a3324', CLAY, 1, 1.7); for (const m of [0.33, 0.66]) seg(lerp(u, v, m), Y - V - dy * m, lerp(u, v, m), Y + V + dy * m, CLAY, 0.55, 1); } g.fillStyle = '#17131f'; g.fillRect(L, 226, R - L, 200); seg(L, 226, R, 226, CLAY, 0.7, 1.3);
      [[56, 0], [344, 1]].forEach(([x, n]) => { ledge(x, 226, 50, 34); lamp(x + 8, 186, 1, now, 1 - ramp(s, 4 + n * 0.6, 5 + n * 0.6)); }); [[120, 208, 0], [280, 208, 0], [160, 240, 1], [204, 232, 2], [246, 242, 3], [90, 246, 4], [316, 246, 5]].forEach(([x, y, n]) => { const q = ramp(s, 4.2 + n * 0.25, 5.6 + n * 0.25); light(x, y, 7, LAMP, 1 - 0.86 * q); ring(x, y, 7, PALE, 0.7 * q, 1.2); }); g.fillStyle = `rgba(6,8,20,${0.4 * o})`; g.fillRect(L, -400, R - L, 1100);
    },
    idols({ s, now }) {
      const H = 224, k = ramp(s, 1.2, 5.6); scene(H, 0.7, 0.5); sun(200, 52, 17, now, 1 - 0.93 * k); // 天上的光淡下去；人转过来围着几座像
      const Q = [[44, 0], [148, 1], [252, 2], [356, 3]]; Q.forEach(([x, n]) => { const q = ramp(s, 0.6 + n * 0.8, 2 + n * 0.8), y = 176; ledge(x, H + 2, 62, 40); haze(x, y - 24, 74, 0.75 * q, '236,150,80'); fade(0.35 + 0.65 * q, () => {
        if (n === 0) { poly([[x - 25, y], [x - 24, y - 40], [x - 17, y - 50], [x + 10, y - 47], [x + 23, y - 38], [x + 25, y]], '#6a4a34', BRONZE, 1, 1.7); for (let m = 0; m < 5; m++) { g.beginPath(); g.moveTo(x - 17 + m * 3, y - 42 + m * 2); g.quadraticCurveTo(x + 2, y - 20 + m * 5, x + 19, y - 34 + m * 7); ink(BRONZE, 0.85, 1.3); } } // 立石：人像不画，只画刻了衣纹的石头
        if (n === 1) { poly([[x - 24, y - 12], [x - 10, y - 26], [x + 2, y - 44], [x + 12, y - 52], [x + 22, y - 46], [x + 14, y - 40], [x + 14, y - 22], [x + 2, y - 10], [x - 12, y - 8]], '#6a4a34', BRONZE, 1, 1.7); for (let m = 0; m < 3; m++) { g.beginPath(); g.moveTo(x - 18 + m * 5, y - 14 - m * 3); g.quadraticCurveTo(x - 4 + m * 4, y - 14 - m * 4, x + 8, y - 26 - m * 3); ink(BRONZE, 0.8, 1.1); } for (const e of [-2, 5]) seg(x + e, y - 9, x + e, y, BRONZE, 1, 2.2); ell(x + 13, y - 46, 1.4, 1.4); fill(`rgba(${FAIR},1)`); }
        if (n === 2) ox(x, y, 0.72, 0, { body: '#7a5530', line: BRONZE });
        if (n === 3) { const P = []; for (let m = 0; m <= 40; m++) { const t = m / 40; P.push([x + Math.sin(t * 9.4) * (20 - t * 12), y - 4 - t * 52]); } path(P); ink(BRONZE, 1, 9); path(P); ink('106,74,52', 1, 6); const [a, b] = P[40]; ell(a + 3, b - 2, 8, 5); fill('#6a4a34'); ink(BRONZE, 1, 1.6); ell(a + 6, b - 3, 1.3, 1.3); fill(`rgba(${FAIR},1)`); } }); });
      for (let n = 0; n < 12; n++) { const q = ramp(s, 1.4 + n * 0.22, 3.6 + n * 0.22), x0 = 134 + ((n * 0.618) % 1) * 132, y0 = 236 + (n % 3) * 8, [t] = Q[n % 4], x1 = t + [-20, 4, 24][Math.floor(n / 4)], y1 = 244 + (n % 3) * 5; light(lerp(x0, x1, q), lerp(y0, y1, q), 6.2, LAMP, 1); } far(now, 0.4);
    },
    letgo({ s, now }) {
      // 他们原在光里；光自己伸出去，把他们送到暗的那一边，在那里松开，光收尽，只留一道点痕
      sky(1); hills(166, L, R); ground(168); sun(76, 124, 13, now); haze(96, 206, 120, 0.4); gloom(326, 206, 104, 1, now); gloom(470, 200, 120, 1, now);
      const u = ramp(s, 1, 5), off = ramp(s, 5.2, 6.8), C = (q) => [lerp(84, 312, q), 128 + 90 * q * q - Math.sin(q * Math.PI) * 18], end = lerp(0.3, 1, u), beam = 1 - off;
      const W = (v) => 11 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.7)), 0.8) + 0.6, up = [], down = [];
      for (let m = 0; m <= 40; m++) { const v = m / 40, [x, y] = C(v * end), w = W(v) + Math.sin(v * 8 - now * 1.6) * 1.2 * Math.sin(Math.PI * v); if (m % 5 === 0) haze(x, y, 34, 0.4 * beam); up.push([x, y - w]); down.unshift([x, y + w]); }
      path([...up, ...down]); g.closePath(); fill(`rgba(255,222,140,${0.62 * beam})`); path(Array.from({ length: 41 }, (_, m) => C((m / 40) * end))); ink('255,246,214', 0.9 * beam, 2.6);
      for (let m = 2; m < 13; m++) { const [x, y] = C(m / 14); g.globalAlpha = 0.8 * off; g.beginPath(); g.arc(x, y, 1.7, 0, 7); g.fillStyle = 'rgb(255,222,140)'; g.fill(); g.globalAlpha = 1; } // 松开以后只留一道点痕：是从光这边交过去的
      const [X, Y] = C(lerp(0.3, 1, u)), k = ramp(u, 0.45, 0.95);
      [[-22, 6], [-6, -10], [12, 8], [26, -8], [-10, 24], [34, 18], [8, 32], [50, 2]].forEach(([a, b], n) => { const x = X + a * lerp(0.7, 1.15, u), y = Y + 8 + b * lerp(0.7, 1.15, u) + Math.sin(now * 1.3 + n * 2) * 1.2; one(x, y, LAMP, 5.6, 1 - k); one(x, y, RED, 5.6, 0.9 * k); });
    },
    hush({ s, now }) {
      const H = 236, k = ramp(s, 0.6, 5.6); sky(0.9); hills(H - 4, L, R, 0.5); ground(H); for (const x of [-120, 520]) tileHouse(x, H, 92, 62, 0.2); room(200, H, 300, 150, { now, lit: 0.75 - 0.2 * k }); // 罗马的一间屋里，信一直念下去；听的人都不出声
      papyrus(134, 158, 136, 52, { cols: 3, open: 0.12 + 0.88 * cl(s / 5.6), write: 1 }); one(94, 212, FAIR, 7.6); [[182, 222], [208, 208], [236, 224], [262, 210], [290, 222], [316, 206], [160, 230], [326, 230]].forEach(([x, y], n) => light(x, y + Math.sin(now * 0.8 + n) * 0.6, 6.4, LAMP, 1 - 0.65 * k));
    },
    lampout({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 3.4), c = ramp(s, 3.6, 5.2), d = ramp(s, 4.6, 6.8); scene(H, 0.9, 0.5); box(26, 92, 200, H - 92, '#241f33', CLAY, 1, 2); poly([[19, 94], [34, 78], [218, 78], [233, 94]], '#5e382c', CLAY, 1, 1.6); for (let n = 1; n < 14; n++) seg(34 + n * 13.14, 78, 19 + n * 15.29, 94, CLAY, 0.45, 1); const x = lerp(110, 326, k); // 屋里那盏金灯被捧出门，放在路边；门关上，屋里只剩暗红
      haze(126, 170, 130, 0.9 * (1 - k)); gloom(126, 186, 90, 0.95 * d, now); [[60, 214], [92, 220], [160, 218]].forEach(([a, b], n) => { light(a, b, 6.8, LAMP, 1 - 0.8 * d); light(a, b, 6.8, RED, 0.85 * d); }); box(214, 152, 22, H - 152, '#0a1020', CLAY, 1, 1.6); if (c < 1) { const e = 1 - c; poly([[236, 150], [236 + 34 * e, 156], [236 + 34 * e, H + 6], [236, H]], '#5a3d26', CLAY, 1, 1.5); } if (c > 0.5) { box(216, 153, 18, H - 154, '#5a3d26', CLAY, c, 1.4); for (const m of [172, 206]) seg(216, m, 234, m, CLAY, 0.8, 1.2); }
      ledge(330, H + 4, 62, 24); haze(326, 180, 110, 0.85 * k); lamp(x + 8, lerp(196, 206, k), 1.5, now, 1); if (k < 1) light(x - 26, 214 - step(now, k > 0), 6.8, LAMP, 1); else light(lerp(300, 196, cl(c * 1.4)), 216, 6.8, LAMP, 1 - 0.6 * d); tileHouse(-90, H, 88, 60, 0.3); tileHouse(480, H, 88, 60, 0.3);
    },
    street({ s, now }) {
      const H = 184; sky(0.7); hills(H - 6, L, R, 0.5); ground(H, 0.6); for (const [x, w, h] of [[-170, 84, 66], [-70, 88, 70], [34, 92, 78], [146, 88, 68], [258, 94, 80], [368, 88, 70], [474, 92, 76], [580, 86, 68]]) { tileHouse(x, H, w, h, 0); haze(x, H - h * 0.4, 66, 0.55, SIN); } // 左边两个人抢一堆钱，右边一把出了鞘的刀，暗红的烟在街上漫开
      const a = ramp(s, 0.2, 2), b = ramp(s, 2.2, 4.4), c = ramp(s, 4.2, 6.6), t = Math.sin(now * 2.4) * 5; gloom(110, 236, 110, 0.7 * a, now); gloom(300, 236, 110, 0.8 * b, now + 2); fade(a, () => { for (let n = 0; n < 26; n++) { const r = Math.floor(n / 9), x = 112 + ((n % 9) - 4) * (11 - r * 3) + t, y = 250 - r * 8 - RND[n] * 4; ell(x, y, 8, 4); fill('#a8843e'); ink(GOLD, 1, 1.1); } }); one(56 + t * 0.7, 234, RED, 9, a); one(172 + t * 0.7, 232, RED, 9, a);
      fade(b, () => at(296, 236, -0.16, () => { poly([[-26, -6], [34, -5], [54, 0], [34, 5], [-26, 6]], '#7f8bab', '232,240,255', 1, 1.6); seg(-24, 0, 48, 0, '232,240,255', 0.7, 1); box(-31, -11, 6, 22, '#8a6a3a', BRONZE, 1, 1.4); box(-52, -4.5, 21, 9, '#5a3d26', CLAY, 1, 1.4); ell(-57, 0, 6, 7); fill('#8a6a3a'); ink(BRONZE, 1, 1.4); })); one(246, 220, RED, 9, b); light(364, 222, 8, LAMP, b * (1 - c)); ring(364, 222, 8, PALE, b * c, 1.6);
    },
    list({ s, now }) {
      const H = 236, a = ramp(s, 0, 0.8), b = ramp(s, 0.4, 1.4), c = ramp(s, 1, 2.4); scene(H, 0.7, 0.4); // 靠在一起说闲话的；摔碎的约；被关在门外的老人
      gloom(70, 206, 80, 0.55 * a, now); one(48, 206, RED, 8, a); one(82, 212, RED, 8, a); flow((t) => [lerp(54, 78, t), lerp(200, 205, t) - Math.sin(Math.PI * t) * 9], now, { n: 4, k: a, c: RED, sp: 0.5 }); light(18, 232, 7, LAMP, a); flow((t) => [lerp(80, 24, t), lerp(222, 232, t) + Math.sin(Math.PI * t) * 14], now, { n: 5, k: a, c: RED, sp: 0.3, r: 1.8 });
      const d = ramp(s, 2.6, 5); one(186 - lerp(40, 58, d), 240, LAMP, 7, b); one(186 + lerp(40, 62, d), 240, RED, 7, b); fade(b, () => { for (const e of [-1, 1]) at(186 + e * 24 * d, lerp(170, 218, d), e * 0.4 * d, () => { poly(e < 0 ? [[-28, -26], [0, -28], [-5, -12], [3, 2], [-4, 14], [1, 28], [-26, 26]] : [[0, -28], [28, -25], [27, 26], [1, 28], [-4, 14], [3, 2], [-5, -12]], '#7a5a40', CLAY, 1, 1.7); for (let n = 0; n < 5; n++) for (let m = 0; m < 3; m++) { const x = e < 0 ? -23 + m * 7 : 6 + m * 7, y = -18 + n * 9; seg(x, y, x + 3, y + 3.4, FAIR, 0.95, 1.4); seg(x + 3, y, x + 3.6, y + 3, FAIR, 0.7, 1.1); } }); for (let n = 0; n < 9; n++) { ell(152 + n * 9, 244 + (n % 3) * 4, 2.6 * d, 1.8 * d); fill('#8a6a4c'); } });
      fade(c, () => { K.house(336, H, 104, 92, 0); haze(336, 176, 60, 0.6, SIN); box(322, 192, 28, 44, '#5a3d26', CLAY, 1, 1.6); for (const m of [206, 222]) seg(322, m, 350, m, CLAY, 0.8, 1.2); { const o = 1 - ramp(s, 3.4, 5.4); if (o > 0.02) { haze(336, 214, 60, 0.9 * o, '244,176,96'); g.fillStyle = `rgba(250,196,110,${0.9 * o})`; g.fillRect(323, 193, 26, 42); } } const u = ramp(s, 2.8, 5); light(lerp(332, 296, u), 240, 6.4, LAMP, 0.9); light(lerp(344, 312, u), 248, 6, '244,214,220', 0.85); }); far(now, 0.3);
    },
    approve({ s, now }) {
      const H = 218, k = cl((s - 0.8) / 5.8); scene(H, 0.7, 0.4); ledge(200, H, 110, 16); slab(162, 154, 1.1, { tilt: -0.04, a: 1 - 0.55 * k }); slab(236, 152, 1.1, { tilt: 0.05, a: 1 - 0.55 * k }); gloom(200, 240, lerp(50, 150, k), 0.95, now); // 判定明明立在那里；当中一个在作恶，围着的人一个个凑过去，也跟着红了
      one(200, 238, RED, 10); [[66, 226], [94, 252], [128, 220], [150, 256], [252, 256], [274, 220], [308, 252], [336, 226], [36, 248], [364, 248], [-40, 236], [440, 236]].forEach(([x, y], n) => { const q = ramp(k, n * 0.07, n * 0.07 + 0.22), X = lerp(x, 200 + (x - 200) * 0.72, q); light(X, y, 6.8, LAMP, 1 - q); if (q > 0) one(X, y, RED, 6.8, q, 0.4); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
