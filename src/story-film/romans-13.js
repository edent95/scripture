// 《罗马书》第 13 章的画面：罗马城与掌权的；罗马钱币与纳税；只有一样债还不完；黑夜已深，白天近了。
// 光色照第 9 章：众人 蓝白，官长 紫，作恶的 红，上帝 金光。信写在公元 57 年前后，城里还没有大圆场，不画。
// romeProps(K)：rome(x, y, z, lit) 罗马城（几座矮山、瓦顶、神庙、引水桥），第 15、16 章也用；coin 罗马银币（一面桂叶，一面小船，不画人头）；gladius 短剑
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, DOTS, FAIR, INK, LEAF, POTS, RED, TILE, WARM, romanProps, scatter } from './romans-9.js';

export const PURP = '184,150,240';

export const BEATS = [
  { at: '人人都要顺服在上掌权的', set: 'city', dur: 7.5, p: {} },
  { at: '抗拒掌权者的，就是', set: 'push', dur: 7, p: {} },
  { at: '官长不是叫行善的人惧怕', set: 'patrol', dur: 8, p: {} },
  { at: '白白地佩着剑', set: 'sword', dur: 6.5, p: {} },
  { at: '也是因为良心', set: 'inner', dur: 7, p: {} },
  { at: '你们纳税也是为了', set: 'tax', dur: 7.5, p: {} },
  { at: '各人所当得的都要给他', set: 'dues', dur: 8, p: {} },
  { at: '只有彼此相爱是例外', set: 'debt', dur: 8, p: {} },
  { at: '都总括在这一句话里', set: 'sum', dur: 7.5, p: {} },
  { at: '爱不加害邻人', set: 'share', dur: 7, p: {} },
  { at: '从睡梦中醒来', set: 'wake', dur: 7.5, p: {} },
  { at: '黑夜已深，白天近了', set: 'dawn', dur: 7.5, p: {} },
  { at: '穿上光明的兵器', set: 'arms', dur: 7.5, p: {} },
  { at: '不可狂欢醉酒', set: 'revel', dur: 7.5, p: {} },
  { at: '倒要穿上主耶稣基督', set: 'clothe', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const FAR = scatter(18, L, R, 234, 262, 87, 30).filter(([x]) => x < -10 || x > 410);

export const romeProps = (K) => {
  const { g, at, ell, fill, ink, seg, path, haze, fade, poly, box, tileHouse, temple } = K;
  /** 引水桥：一排圆拱托着水渠 */
  const aqueduct = (x0, x1, y, h, a = 1) => fade(a, () => { const n = Math.round((x1 - x0) / 20); for (let m = 0; m < n; m++) { const x = x0 + (m + 0.5) * 20; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x - 10, y - h); g.lineTo(x + 10, y - h); g.lineTo(x + 10, y); g.lineTo(x + 6.5, y); g.lineTo(x + 6.5, y - h + 13); g.arc(x, y - h + 13, 6.5, 0, Math.PI, true); g.lineTo(x - 6.5, y); g.closePath(); fill('#22305a'); ink(PALE, 0.8, 0.9); } box(x0, y - h - 5, x1 - x0, 6, '#2d3c6a', PALE, 0.9, 1); });
  const rome = (x, y, z = 1, lit = 1) => at(x, y, 0, () => { g.scale(z, z); poly([[-300, 0], [-250, -34], [-190, -52], [-150, -40], [-110, -66], [-60, -78], [-20, -60], [30, -88], [84, -92], [126, -62], [170, -70], [220, -46], [300, 0]], '#141e3b', PALE, 0.6, 1); aqueduct(124, 304, -34, 34, 0.75); temple(56, -84, 74, 46, 0.95); temple(-84, -66, 52, 34, 0.8);
    for (const [a, b, w, h] of [[-210, -40, 30, 22], [-172, -34, 32, 26], [-134, -44, 30, 22], [-44, -56, 30, 26], [-8, -52, 28, 22], [112, -56, 30, 22], [150, -52, 32, 28], [-238, -14, 34, 26], [-196, -10, 34, 30], [-154, -14, 34, 26], [-112, -16, 34, 34], [-70, -20, 34, 28], [-28, -18, 36, 36], [14, -22, 34, 28], [56, -26, 36, 34], [98, -20, 34, 28], [140, -14, 34, 32], [184, -12, 34, 24], [-216, 10, 38, 28], [-168, 14, 40, 32], [-118, 12, 38, 30], [-66, 14, 40, 34], [-14, 12, 40, 30], [40, 14, 40, 34], [92, 12, 40, 30], [142, 14, 40, 32], [194, 10, 38, 26]]) tileHouse(a, b, w, h, lit); });
  /** 罗马银币，中心 (x, y)，半径 r；side 0 桂叶环，1 小船；flip 转到侧面多少 */
  const coin = (x, y, r, { side = 0, flip = 0, rot = 0, a = 1 } = {}) => fade(a, () => at(x, y, rot, () => { g.scale(1, Math.max(0.12, 1 - flip)); ell(1.5, 2.5, r, r); fill('#3a3644'); g.beginPath(); for (let n = 0; n <= 40; n++) { const t = (n / 40) * TAU, q = r * (1 + 0.02 * Math.sin((n / 40) * TAU * 3 + 1) + 0.014 * Math.cos((n / 40) * TAU * 5)); n ? g.lineTo(Math.cos(t) * q, Math.sin(t) * q) : g.moveTo(Math.cos(t) * q, Math.sin(t) * q); } g.closePath(); fill('#8f94ac'); ink('232,236,250', 1, Math.max(0.9, r * 0.05)); if (r > 14) { for (let n = 0; n < 34; n++) { const t = (n / 34) * TAU; ell(Math.cos(t) * r * 0.9, Math.sin(t) * r * 0.9, r * 0.025, r * 0.025); fill('#4a4e66'); }
    if (side === 0) { for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const t = Math.PI / 2 + e * (0.25 + n * 0.29); at(Math.cos(t) * r * 0.62, Math.sin(t) * r * 0.62, t + e * (Math.PI / 2 - 0.5), () => { ell(r * 0.09, 0, r * 0.14, r * 0.055); fill('#e4e8f6'); ink('74,78,102', 1, 0.9); }); } seg(-r * 0.1, r * 0.66, r * 0.1, r * 0.56, '74,78,102', 1, 1.4); for (let m = 0; m < 4; m++) seg(-r * 0.24 + m * r * 0.16, -r * 0.14, -r * 0.24 + m * r * 0.16, r * 0.14, '74,78,102', 1, 1.6); }
    else { g.beginPath(); g.moveTo(-r * 0.6, 0); g.quadraticCurveTo(-r * 0.5, r * 0.32, 0, r * 0.32); g.quadraticCurveTo(r * 0.5, r * 0.32, r * 0.64, -r * 0.14); g.quadraticCurveTo(r * 0.3, r * 0.08, -r * 0.6, 0); g.closePath(); fill('#e4e8f6'); ink('74,78,102', 1, 1); for (let m = -3; m < 4; m++) seg(m * r * 0.13, r * 0.2, m * r * 0.13 - r * 0.1, r * 0.52, '74,78,102', 1, 1.1); seg(0, 0, 0, -r * 0.6, '74,78,102', 1, 1.5); poly([[-r * 0.3, -r * 0.54], [r * 0.3, -r * 0.54], [r * 0.24, -r * 0.14], [-r * 0.24, -r * 0.14]], '#e4e8f6', '74,78,102', 1, 1); } } }));
  /** 罗马短剑，护手在 (x, y)，尖朝 rot */
  const gladius = (x, y, rot, z = 1) => at(x, y, rot, () => { g.scale(z, z); poly([[0, -5.5], [16, -4.6], [40, -6], [50, -4], [62, 0], [50, 4], [40, 6], [16, 4.6], [0, 5.5]], '#6b7496', LAMP, 1, 1.4); seg(4, 0, 54, 0, LAMP, 0.6, 1); g.beginPath(); g.roundRect(-7, -6.5, 7, 13, 5); fill('#6a4a30'); ink(CLAY, 1, 1.1); g.beginPath(); g.roundRect(-28, -4, 22, 8, 3); fill('#5a3d26'); ink(CLAY, 1, 1.2); ell(-31, 0, 5, 5); fill('#8a6a3a'); ink(GOLD, 1, 1.1); });
  /** 官长坐的折凳：两条弯腿交叉 */
  const curule = (x, y, z = 1) => at(x, y, 0, () => { g.scale(z, z); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 18, 0); g.quadraticCurveTo(e * -4, -12, e * -18, -28); ink(CLAY, 1, 4.6); g.beginPath(); g.moveTo(e * 18, 0); g.quadraticCurveTo(e * -4, -12, e * -18, -28); ink('58,38,24', 1, 2.4); } poly([[-23, -34], [23, -34], [21, -27], [-21, -27]], '#5c3f7e', GOLD, 1, 1.3); });
  return { aqueduct, rome, coin, gladius, curule };
};

const sets = (K0) => {
  const K1 = romanProps(K0), K = { ...K1, ...romeProps(K1) }, { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, dawn, haze, ground, scene, fade, poly, box, bowl, lamp, table, rays, flow, house, tileHouse, walk, turned, round, crowd, slab, bundle, torch, sack, jar, rome, coin, gladius, curule } = K;
  const far = (now, a = 0.5) => crowd(FAR, now, { a, r: 4.2 });
  const turn = (x, y, q, r = 6.6, c = LAMP, to = WARM) => { if (q > 0) haze(x, y, r * 5.5, 0.8 * q); light(x, y, r, c, 1 - q); light(x, y, r * 1.08, to, q); };
  const print = (x0, y0, x1, y1, k, c = LAMP, a = 0.6) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 12)); for (let m = 0; m < n * k; m++) { ell(lerp(x0, x1, m / n), lerp(y0, y1, m / n) + (m % 2) * 4, 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  const night = (H) => { g.fillStyle = '#17172a'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); };
  return {
    city({ s, now }) {
      const k = ramp(s, 0.4, 3), d = ramp(s, 2.6, 6.4); sky(1); ground(196, 0.4); rome(200, 184, 0.92, 0.3 + 0.5 * k); haze(252, 96, 70, 0.6 * k, PURP); light(252, 116, 5, PURP, k); haze(252, -10, 210, 0.95 * d); flow((t) => [252 + Math.sin(t * 7) * 7, lerp(-40, 100, t)], now, { k: d, n: 12, sp: 0.18 }); K.road((t) => [lerp(200, 170, t), lerp(200, 320, t)], (t) => lerp(12, 34, t), { n: 9 }); // 山上是掌权的，权柄的来处还在它上头；山下是收信的这些人
      [[70, 228, 1], [104, 240, 2], [128, 226, 3], [250, 232, 4], [286, 242, 5], [322, 228, 6]].forEach(([x, y, t]) => light(x, y, 6, LAMP, 0.9)); far(now);
    },
    push({ s, now }) {
      const H = 220, k = ramp(s, 0.4, 2.4), b = ramp(s, 3.4, 5.4); scene(H, 0.9, 0.5); box(206, 206, 104, 16, '#26335a', LAMP, 1, 1.4); box(218, 60, 80, 146, '#2b3a68', LAMP, 1, 1.7); box(208, 50, 100, 12, '#33447a', LAMP, 1, 1.4); g.beginPath(); for (let r = 1; r < 8; r++) { g.moveTo(218, 60 + r * 18); g.lineTo(298, 60 + r * 18); for (const x of r % 2 ? [244, 272] : [232, 258, 286]) { g.moveTo(x, 60 + r * 18); g.lineTo(x, 42 + r * 18); } } ink(LAMP, 0.3, 1); haze(258, 40, 120, 0.4); // 一伙人冲上来推那根石柱；柱子没动，他们自己跌了回去
      const push = Math.sin(s * 7) * 2.4 * k * (1 - b); [[0, 214, 40, 238], [20, 232, 84, 250], [18, 198, 118, 244], [40, 220, 14, 246], [42, 242, 146, 252]].forEach(([d, y, fx, fy], n) => { const x = lerp(20 - d, 196 - d, k) + push, X = lerp(x, fx, b), Y = lerp(y, fy, b) - Math.sin(Math.PI * b) * 30; haze(X, Y, 34, 0.6 * (1 - 0.5 * b), RED); light(X, Y, 7, RED, 1 - 0.45 * b); }); if (k > 0.95) for (let n = 0; n < 5; n++) { const t = (((now * 0.7 + n / 5) % 1) + 1) % 1; ell(212 - t * 16, 176 + n * 9 - t * 10, 1.8, 1.8); fill(`rgba(${FAIR},${(1 - t) * (1 - b)})`); } far(now);
    },
    patrol({ s, now }) {
      const H = 206, k = cl(s / 7.2), x = lerp(-20, 330, k); sky(0.7); hills(H - 4, L, R, 0.4); ground(H, 0.4); [[34, 60, 46], [110, 64, 56], [196, 62, 48], [282, 64, 58], [370, 60, 46], [-50, 60, 50], [452, 60, 50]].forEach(([a, w, h], n) => tileHouse(a, H, w, h, n === 1 || n === 2 ? 0.9 : 0.15)); // 巡夜的提着火把走过：安分的人家照旧亮着灯坐在门口；搬赃物的一见火光就往暗处躲
      [[96, 220], [128, 224], [190, 220], [216, 226]].forEach(([a, b], n) => { const q = 1 - cl(Math.abs(x - a) / 70); haze(a, b, 34, 0.35 + 0.6 * q); light(a, b, 6.4, WARM, 1); }); const f = ramp(x, 150, 290), rx = lerp(292, 414, f); sack(292, 236, 0.75, 1); haze(rx, 226, 40, 0.7, RED); light(rx, 226 - walk(now * 1.6, f > 0 && f < 1), 7, RED, 1 - 0.55 * f); print(300, 238, rx, 238, f, RED); haze(x, 226, 120, 0.8, '244,170,90'); torch(x + 12, 236, 1, now); light(x, 234 - walk(now, k < 1), 8, PURP, 1); K.guard(x - 26, 252, 0.7, { c: LAMP });
    },
    sword({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 2.6), b = ramp(s, 2.6, 5.4); night(H); box(L, 60, R - L, 5, '#2b2b44', PALE, 0.25, 0.8); haze(150, 116, 130, 0.35 + 0.5 * k, '176,190,240'); for (const x of [106, 166]) { seg(x, 92, x, 100, BRONZE, 1, 4); ell(x, 92, 3.4, 3.4); fill('#8a6a3a'); ink(GOLD, 1, 1.1); } gladius(118, 112, 0, 1.55); for (let n = 0; n < 5; n++) { const t = (n / 4) * k; ell(150 + n * 14, 108, 1.4, 1.4); fill(`rgba(255,255,255,${0.9 * k * Math.abs(Math.sin(now * 2 + n))})`); } // 剑挂在墙上，不是摆着好看的；作恶的见了往后退
      box(96, 180, 110, 46, '#33284a', GOLD, 0.9, 1.4); box(86, 172, 130, 9, '#463866', GOLD, 1, 1.3); curule(56, 226, 1); haze(238, 200, 40, 0.5, PURP); light(238, 204, 8.4, PURP, 1); const x = lerp(286, 366, b); haze(x, 212, 50, 0.7, RED); light(x, 214 + 6 * b, lerp(9, 6, b), RED, 1 - 0.3 * b); print(288, 230, x - 8, 230, b, RED);
    },
    inner({ s, now }) {
      const H = 214, k = ramp(s, 0.3, 6), q = ramp(s, 0.6, 3); sky(1); hills(H - 6, L, R, 0.5); ground(H, 0.4); for (const [x, w, h] of [[20, 60, 46], [96, 56, 40], [300, 60, 48], [378, 56, 42]]) tileHouse(x, H, w, h, 0); K.road((t) => [lerp(L, R, t), 238], () => 13, { n: 46 }); // 街上没有巡夜的，也没有人看着；他还是走在正路上，因为心里有一盏灯。地上有别人掉的钱袋，他没有碰
      const px = 214; at(px, 246, 0, () => { g.scale(1.6, 1.6); ell(0, -4, 9, 6); fill('#5a3d26'); ink(CLAY, 1, 1.2); path([[-3, -9], [0, -13], [4, -9]]); ink(CLAY, 1, 1.4); }); for (const [a, b] of [[-14, 1], [13, 0], [18, 3]]) { ell(px + a * 1.6, 246 + b, 6, 2.6); fill('#8f94ac'); ink('232,236,250', 1, 0.8); } const x = lerp(20, 330, k); print(10, 242, x - 4, 242, 1, '255,226,158', 0.6); haze(x, 226, 60, 0.75 * q); light(x, 228 - walk(now, k < 1), 9.5, LAMP, 1); light(x, 228 - walk(now, k < 1), 5.4 * q + 0.1, GOLD, q);
    },
    tax({ s, now }) {
      const H = 224, k = ramp(s, 0.4, 6); night(H); haze(200, 150, 190, 0.4, '244,176,96'); lamp(330, 176, 1, now); K.table(200, 180, 320, 48); // 银币一枚一枚数过去，推到收税的那一边
      for (let n = 0; n < 7; n++) { const t = ramp(s, 0.3 + n * 0.8, 1.5 + n * 0.8), x0 = 58 + DOTS[n + 9][0] * 78, y0 = 163 + DOTS[n + 9][1] * 10, x1 = 226 + DOTS[n][0] * 66, y1 = 164 + DOTS[n][1] * 9, x = lerp(x0, x1, t), y = lerp(y0, y1, t) - Math.sin(Math.PI * t) * 34; coin(x, y, 13, { flip: 0.62 - Math.sin(Math.PI * t) * 0.5, side: n % 2 }); } { const c = Math.cos(now * 0.9); coin(150, 80, 46, { side: c > 0 ? 1 : 0, flip: 1 - Math.min(1, Math.abs(c) * 1.6), rot: 0.06 }); } haze(160, 80, 130, 0.3 + 0.3 * k, '200,210,250'); light(46, 206, 7.4, LAMP, 1); light(80, 214, 6.4, LAMP, 0.9); haze(352, 206, 46, 0.5, PURP); light(352, 208, 8.4, PURP, 1); K.papyrus(292, 62, 74, 62, { write: k, cols: 1 });
    },
    dues({ s, now }) {
      const H = 200; scene(H, 0.9, 0.5); K.arch(324, H + 4, 96, 116, { inside: 'rgba(250,196,110,0.35)' }); K.road((t) => [lerp(-80, 324, t), lerp(250, H + 6, t)], (t) => lerp(22, 14, t), { n: 24 }); const V = [[60, 0], [124, 1.6], [188, 3.2], [252, 4.8]]; // 路口的关卡：贡税、关税、敬畏、尊敬，该给谁的就放到谁的面前
      V.forEach(([x, t0], n) => { const q = ramp(s, t0 + 0.3, t0 + 1.8), y = 188 - n * 5; box(x - 24, y - 22, 48, 26, '#2b3658', PALE, 1, 1.4); box(x - 28, y - 28, 56, 7, '#33447a', PALE, 1, 1.2); haze(x, y - 40, 44, 0.75 * q); const Y = lerp(238, y - 29, q) - Math.sin(Math.PI * q) * 20; fade(0.25 + 0.75 * q, () => { if (n === 0) { for (const [a, b] of [[-9, 0], [6, -1], [-2, -5]]) coin(x + a, Y + b - 2, 9, { flip: 0.6 }); } else if (n === 1) { K.jar(x - 8, Y, 24, 1); bundle(x + 11, Y - 7, 0.55); } else if (n === 2) { gladius(x - 14, Y - 6, 0, 0.55); } else { for (let m = 0; m < 15; m++) { const a = Math.PI * (0.08 + (m / 14) * 0.84); K.leaf(x + Math.cos(a) * 16, Y - 2 - Math.sin(a) * 13, -a - Math.PI / 2 + (m % 2 ? 0.5 : -0.5), 0.62, LEAF); } } }); }); const x = lerp(30, 268, cl(s / 6.6)); light(x, 236 - (x - 30) * 0.05 - walk(now, s < 6.6), 8, LAMP, 1); haze(362, 214, 40, 0.5, PURP); light(364, 216, 7.6, PURP, 1); far(now);
    },
    debt({ s, now }) {
      const H = 220, k = ramp(s, 0.3, 3.2), q = ramp(s, 3, 5.4); scene(H, 0.8, 0.4); // 蜡版上的账一笔笔抹平；剩下一样还不完：你倒给我，我倒给你，两只罐子总是满的
      [[70, 96], [140, 84], [210, 90]].forEach(([x, y], n) => { const c = ramp(s, 0.3 + n * 0.8, 1.2 + n * 0.8), f = 1 - 0.75 * ramp(s, 2.6, 4); fade(f, () => { for (const e of [-1, 1]) { box(x + e * 15 - 14, y - 30, 28, 58, '#5a3d26', CLAY, 1, 1.5); box(x + e * 15 - 10, y - 26, 20, 50, '#2a2026', CLAY, 0.7, 1); for (let r = 0; r < 6; r++) { const q = 1 - ramp(c, r / 7, r / 7 + 0.15); if (q > 0) { path([[x + e * 15 - 7, y - 19 + r * 8], [x + e * 15 - 1, y - 21 + r * 8], [x + e * 15 + 7 - (r % 3) * 2, y - 18 + r * 8]]); ink(FAIR, 0.9 * q, 1.2); } } } for (const f of [-16, 12]) seg(x - 3, y + f, x + 3, y + f, FAIR, 1, 1.6); }); });
      haze(200, 190, 180, 0.7 * q); const A = (t) => [lerp(140, 262, t), lerp(158, 164, t) - Math.sin(Math.PI * t) * 46], B = (t) => [lerp(262, 140, t), lerp(158, 164, t) - Math.sin(Math.PI * t) * 84]; flow(A, now, { k: ramp(s, 2.6, 4.2), n: 11, sp: 0.3, r: 2.4 }); flow(B, now, { k: ramp(s, 3.8, 5.6), n: 13, sp: 0.3, r: 2.4 }); turned(136, H + 14, 66, POTS.jar, { full: lerp(0.45, 1, q), glow: 0.5 * q }); turned(266, H + 14, 66, POTS.jug, { full: q, glow: 0.5 * q }); turn(88, 226, q, 7.6); turn(316, 226, q, 7.6); far(now);
    },
    sum({ s, now }) {
      const H = 220, k = ramp(s, 2.6, 5.2); scene(H, 1, 0.5); const X = [62, 126, 274, 338]; X.forEach((x, n) => { const a = ramp(s, 0.1 + n * 0.45, 0.9 + n * 0.45), q = ramp(s, 2.4 + n * 0.25, 4.6 + n * 0.2); if (q < 1) slab(lerp(x, 200, q), H, 46, 84, a * (1 - ramp(q, 0.7, 1))); }); [[-20, 60], [420, 60], [-70, 50], [470, 50]].forEach(([x, h]) => { const q = ramp(s, 3.2, 5); if (q < 1) slab(lerp(x, 200, q), H, 36, h, 0.7 * (1 - q)); }); // 一条一条的诫命走到一处，合成一块
      haze(200, H - 60, 170, 0.95 * k); fade(k, () => { slab(200, H, 78, 128, 1, GOLD); }); rays(200, H - 66, 84, 112, now, 0.8 * k); [[140, 240], [264, 240], [110, 250], [296, 250]].forEach(([x, y], n) => turn(x, y, ramp(s, 4.4 + n * 0.3, 6 + n * 0.3), 6.4)); far(now);
    },
    share({ s, now }) {
      const H = 212, k = ramp(s, 0.6, 3), q = ramp(s, 2.8, 5); scene(H, 1, 0.5); for (const [x, on] of [[106, 1], [294, q]]) { box(x - 74, 96, 148, H - 96, '#1e2440', CLAY, 1, 1.7); poly([[x - 81, 98], [x - 68, 83], [x + 68, 83], [x + 81, 98]], TILE, CLAY, 1, 1.6); g.beginPath(); for (let n = 1; n < 12; n++) { g.moveTo(lerp(x - 68, x + 68, n / 12), 83); g.lineTo(lerp(x - 81, x + 81, n / 12), 98); } ink(CLAY, 0.45, 1); haze(x, 150, 110, 0.75 * on, '244,176,96'); } box(74, 172, 44, 40, '#2d3558', PALE, 0.9, 1.2); lamp(98, 172, 0.85, now, 1); box(290, 172, 44, 40, '#2d3558', PALE, 0.9, 1.2); lamp(314, 172, 0.85, now, q); // 拿自己灯上的火，去点邻居的灯；自己的那一盏一点没少
      const back = ramp(s, 5, 6.4), x = lerp(lerp(130, 272, k), 250, back), y = 196 + Math.sin(Math.PI * cl((x - 140) / 120)) * 34; haze(x, y, 46, 0.8); light(x, y - walk(now, k < 1), 8, WARM, 1); if (q < 1) { K.flame(x + 14, y - 4, 13, 3, now * 5, '244,164,80', 0.95); seg(x + 14, y - 3, x + 10, y + 8, CLAY, 1, 2.4); } turn(346, 200, q, 7); light(52, 200, 6, WARM, 1); far(now);
    },
    wake({ s, now }) {
      const H = 200, d = ramp(s, 1.6, 6); g.fillStyle = '#191a30'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); box(142, 40, 116, 78, '#0a1024', CLAY, 1, 2.2); g.save(); g.beginPath(); g.rect(143, 41, 114, 76); g.clip(); { const q = g.createLinearGradient(0, 40, 0, 118); q.addColorStop(0, `rgba(70,84,132,${d})`); q.addColorStop(1, `rgba(244,180,110,${d})`); g.fillStyle = q; g.fillRect(142, 40, 116, 78); } for (const [u, v] of DOTS.slice(0, 12)) { ell(148 + u * 104, 46 + v * 50, 1.1, 1.1); fill(`rgba(${LAMP},${0.9 * (1 - d)})`); } haze(200, 122, 70, d); light(200, lerp(130, 108, d), 13, GOLD, d); g.restore(); for (const x of [171, 200, 229]) seg(x, 40, x, 118, CLAY, 1, 3); box(134, 118, 132, 7, '#4a3428', CLAY, 1, 1.4); box(142, 40, 116, 78, null, CLAY, 1, 2.6); if (d > 0.02) { haze(200, 236, 170, 0.55 * d, '255,206,130'); } // 天光从窗口进来，睡着的一个个醒了，离开席子
      [[60, 218], [150, 232], [250, 218], [338, 232]].forEach(([x, y], n) => { const q = ramp(s, 2.2 + n * 0.8, 3.6 + n * 0.8); poly([[x - 40, y], [x + 36, y], [x + 42, y + 12], [x - 34, y + 12]], '#54412e', '150,116,76', 0.8, 1); for (const m of [4, 8]) seg(x - 40 + m / 2, y + m, x + 36 + m / 2, y + m, '150,116,76', 0.5, 1); poly([[x - 6, y - 1], [x + 30, y - 2], [x + 38, y + 11], [x - 2, y + 11]], '#3e4668', LAMP, 0.7, 1); g.beginPath(); g.ellipse(x - 29, y + 3, 8, 5, 0, 0, TAU); fill('#6a5a48'); ink('190,160,120', 0.8, 1); const Y = lerp(y + 2, y - 26, q); turn(x + lerp(0, 24, q), Y, q, lerp(5, 7.4, q)); });
    },
    dawn({ s, now }) {
      const d = ramp(s, 0.6, 6.6); sky(1 - 0.6 * d); dawn(d); g.save(); haze(330, 170, 80 + 180 * d, 0.95 * d); light(330, lerp(214, 128, d), 20, GOLD, d); rays(330, lerp(214, 128, d), 28, 54, now, d); g.restore(); ground(200, 0.3); rome(176, 190, 0.9, 0.85 * (1 - d) + 0.1); { const q = g.createLinearGradient(0, 100, 0, 300); q.addColorStop(0, `rgba(255,190,110,${0.12 * d})`); q.addColorStop(1, `rgba(255,190,110,${0.02 * d})`); g.fillStyle = q; g.fillRect(L, 100, R - L, 300); } K.moon(lerp(70, 30, d), lerp(30, 96, d), 0.85 * (1 - d), 0); // 罗马城的黑夜快过完了，东边亮起来
      crowd([[60, 236, 1], [104, 246, 2], [150, 234, 3], [250, 240, 4], [292, 248, 5]], now, { c: d > 0.7 ? WARM : LAMP }); far(now);
    },
    arms({ s, now }) {
      const H = 226, k = ramp(s, 0.4, 2.6), q = ramp(s, 2.4, 6); night(H); // 又暗又沉的旧衣脱下来丢在一边；墙上那一套，盾、带、鞋、短剑，一件件亮起来
       poly([[24, 246], [34, 234], [58, 230], [86, 234], [112, 230], [124, 240], [112, 250], [70, 253], [36, 252]], '#23263a', '120,126,156', 0.95, 1.4); for (const [a, b, c, d] of [[40, 240, 66, 246], [62, 234, 90, 243], [88, 238, 114, 241]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, b + 8, c, d); ink('120,126,156', 0.6, 1.1); }
      const T = (n) => ramp(s, 2.2 + n * 0.8, 3.4 + n * 0.8); haze(250, 104, 180, 0.7 * q); for (const [x, y] of [[176, 62], [338, 78], [214, 158]]) { ell(x, y, 3, 3); fill('#8a6a3a'); ink(GOLD, 1, 1); } haze(176, 104, 60, 0.7 * T(0)); g.beginPath(); g.roundRect(148, 64, 56, 86, 12); fill(T(0) > 0.5 ? '#8a6a34' : '#33384e'); ink(T(0) > 0.5 ? FAIR : PALE, 1, 1.9); g.beginPath(); g.roundRect(154, 70, 44, 74, 9); ink(T(0) > 0.5 ? FAIR : PALE, 0.6, 1.1); for (let n = -2; n < 3; n++) seg(176 + n * 9, 72, 176 + n * 9, 142, FAIR, 0.22, 1); seg(176, 70, 176, 144, T(0) > 0.5 ? FAIR : PALE, 0.9, 3.6); box(150, 100, 52, 13, T(0) > 0.5 ? '#c89a4c' : '#454c68', FAIR, 0.9, 1.2);
      haze(338, 110, 60, 0.7 * T(1)); gladius(338, 84, Math.PI / 2, 1.1); haze(258, 74, 60, 0.7 * T(2)); for (let m = 0; m < 4; m++) { box(246 + m * 9, 70, 6, 46, '#4a3224', CLAY, 1, 1); for (let n = 0; n < 4; n++) { ell(249 + m * 9, 78 + n * 10, 1.7, 1.7); fill(T(2) > 0.5 ? `rgba(${FAIR},1)` : `rgba(${PALE},0.9)`); } } box(218, 60, 90, 11, '#5a3d26', T(2) > 0.5 ? FAIR : CLAY, 1, 1.4); for (let n = 0; n < 6; n++) box(222 + n * 14, 62, 10, 7, T(2) > 0.5 ? '#c89a4c' : '#454c68', FAIR, 0.8, 0.8); box(306, 58, 10, 15, null, T(2) > 0.5 ? FAIR : PALE, 1, 2); const x = lerp(84, 232, k); print(90, 248, x - 4, 248, k); turn(x, 226 - walk(now, k < 1), q, 8.6);
    },
    revel({ s, now }) {
      const H = 206, k = ramp(s, 1.6, 6), d = ramp(s, 3, 6.6); sky(1 - 0.35 * d); { const q = g.createLinearGradient(140, 0, 520, 0); q.addColorStop(0, 'rgba(255,190,110,0)'); q.addColorStop(1, `rgba(255,190,110,${0.6 * d})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1000); } ground(H, 0.4); haze(390, 176, 170, 0.8 * d); tileHouse(66, H, 130, 92, 0.6); haze(60, 200, 130, 0.5, '226,90,80'); for (const [x, y] of [[8, 216], [128, 212]]) torch(x, y, 0.8, now); // 倒了的酒罐、撒了一地的骰子、打翻的杯子留在夜里；他们往天亮的那一头走
      at(60, 236, 1.45, () => turned(0, 26, 52, POTS.jug, {})); at(28, 244, -1.2, () => turned(0, 8, 16, POTS.cook, {})); for (const [x, y, r] of [[128, 226, 0.3], [142, 234, -0.4], [118, 218, 0.9]]) at(x, y, r, () => { box(-4, -4, 8, 8, '#d8cdb4', CLAY, 1, 1); for (const [a, b] of [[-1.6, -1.6], [1.6, 1.6]]) { ell(a, b, 0.8, 0.8); fill('#3a2a20'); } }); for (const [x, y] of [[34, 214], [92, 212]]) { haze(x, y, 30, 0.6, RED); light(x + Math.sin(now * 3 + x) * 4, y, 6.4, RED, 0.8); }
      [[166, 226, 0], [150, 244, 1], [184, 240, 2]].forEach(([x, y, n]) => { const X = lerp(x, x + 156, k); print(x, y + 9, X - 6, y + 9, k); turn(X, y - walk(now + n, k > 0 && k < 1), ramp(k, 0.3, 0.8), 7); });
    },
    clothe({ s, now }) {
      const H = 220, k = ramp(s, 0.4, 3), q = ramp(s, 2.6, 6.4); scene(H, 0.9, 0.5); haze(252, 140, 90 + 130 * q, 0.95); const x = lerp(70, 252, k), y = lerp(230, 196, ramp(k, 0.5, 1)); if (q < 1) { for (let n = 0; n < 46; n++) { const [u, v, z] = DOTS[n], a = u * TAU + now * 0.25, r = lerp(30 + v * 66, 14 + v * 30, q), X = 252 + Math.cos(a) * r * 1.2, Y = lerp(150, 196, q) + Math.sin(a) * r * 0.8; ell(X, Y, 1.6 + z * 1.4, 1.6 + z * 1.4); fill(`rgba(255,226,158,${0.9 * (1 - q * 0.6)})`); } } print(60, 244, Math.min(x, 224), 240, k); // 他走进那团光里，光把他整个裹住了
      haze(x, y, 70, 0.9 * q); light(x, y - walk(now, k < 1), lerp(8, 17, q), LAMP, 1 - q); light(x, y - walk(now, k < 1), lerp(8, 17, q), GOLD, q); rays(252, 196, 26, 54, now, ramp(s, 4.6, 6.8)); bowl(60, 250, 14, '196,120,70', 1, 1 - 0.5 * q); round(92, 250, 0.9, 1 - 0.5 * q); tileHouse(-70, H, 80, 56, 0.3); tileHouse(476, H, 80, 56, 0.3); far(now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
