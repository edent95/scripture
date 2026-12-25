// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《马太福音》第 8 章故事版的画面：山脚下的病人、亲自来的百夫长、彼得家的傍晚、湖上的风暴、加大拉的两个人。
// 光的说法全照路加福音：耶稣 金，门徒 稍大的蓝白，彼得 橙，众人 蓝白，文士 淡紫，百夫长和兵 红（百夫长外面多一圈金），彼得的岳母 淡粉，被鬼附的两个人 淡黄绿；鬼只画成红黑的影。
// 有病的人只是一盏带斑的灰光，或席子边上一盏弱光。第 9 到 11 章共用的布景在 mattProps(K)，后面几章从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, HOLY, JOHN, MARY, PHAR, PRIEST, RND, STONE, WOOD } from './luke-3.js';
import { LEAF, SICK, markProps } from './mark-1.js';
import { tools } from './mark-5.js';
import { DISC, EARTH, GRAIN, MAN, RED } from './luke-8.js';
import { stock } from './luke-10.js';

export const DARK = '#2b2c44', SOIL = '#332f3c';

/** 马太福音第 8–11 章共用的布景 */
export function mattProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, M = markProps(K), T = tools(K), S = stock(K);
  const { fade, haze, one, prints, quad, rings, shape } = M;
  /** 地：y0 以下填满，撒一点石子 */
  const plain = (y0, c = SOIL, n = 50) => { g.fillStyle = c; g.fillRect(L, y0, R - L, 700); seg(L, y0, R, y0, EARTH, 0.85, 1.2); for (let m = 0; m < n; m++) { const [a, b, q] = RND[m + 20]; ell(L + a * (R - L), y0 + 10 + b * (292 - y0), 1.6 + q * 2.4, 0.9 + q * 0.8); fill('rgba(222,204,170,0.26)'); } };
  /** 一群人，撒开在 (x, y) 四周 */
  const mob = (x, y, rx, ry, n, now, { a = 1, r = 4, c = LAMP, off = 0 } = {}) => { for (let m = 0; m < n; m++) { const [u, v, w] = DISC[(m + off) % 150]; one(x + u * rx, y + v * ry + Math.sin(now * 1.5 + m) * 0.6, c, r * (0.85 + w * 0.35), a, now); } };
  /** 门徒跟在后面走：P 是路，t 是带头的走到哪 */
  const train = (P, t, now, { n = 12, gap = 0.028, r = 4.6, wide = 9, up = 5 } = {}) => { for (let m = n - 1; m >= 0; m--) { const q = t - 0.07 - m * gap; const [x, y] = P(Math.max(0, q)); one(x + (RND[m + 5][0] - 0.5) * wide - Math.max(0, -q) * 120, y - up + (RND[m + 5][1] - 0.5) * wide, m === 1 ? JOHN : LAMP, r, 1, now); } };
  /** 百夫长：红光，外面多一圈金 */
  const cent = (x, y, now, r = 7, a = 1) => fade(a, () => { haze(x, y, r * 4, r * 3.4, 0.5, FOE); one(x, y, FOE, r, 1, now); K.ring(x, y, r + 4.5, GOLD, 0.95, 1.6); });
  /** 两个被鬼附的人之一：a 影子还在几成 */
  const wild2 = (x, y, r, now, a, t = 0) => { for (let n = 0; n < 4; n++) M.shade(x + Math.cos(n * 1.6 + t) * r * 2.6, y - r * 0.8 + Math.sin(n * 2.4 + now * 1.4 + t) * r * 1.1, 0.42 * r / 6, now + n + t, 0.95 * a); one(x, y, MAN, r, lerp(1, 0.9, a), now); };
  /** 朝一个方向传出去的话，走成一串光粒：从 (x0, y0) 到 (x1, y1) */
  const word = (x0, y0, x1, y1, now, a = 1, c = GOLD, lift = 24, n = 9) => { if (a <= 0.02) return; for (let m = 0; m < n; m++) { const q = (now * 0.3 + m / n) % 1; ell(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(q * Math.PI) * lift, 2.5, 2.5); fill(`rgba(${c},${a * Math.min(1, Math.sin(Math.PI * q) * 1.8)})`); } };
  /** 天色：k 1 白天，0 黑夜 */
  const sky2 = (k) => M.day(k);
  /** 一条盘子边长席：吃饭的席面，摆饼、碗、葡萄 */
  const spread = (x, y, w, h) => { quad([[x - w, y + h], [x - w * 0.9, y - h], [x + w * 0.9, y - h], [x + w, y + h]], '#4a3830', WOOD, 1, 1.8); seg(x - w * 0.95, y + h * 0.7, x + w * 0.95, y + h * 0.7, WOOD, 0.5, 1); const N = Math.floor(w / 18); for (let n = -N; n <= N; n++) { const a = x + n * 17, b = y + (n % 2 ? 4 : -3), q = Math.abs(n) % 4; if (q === 0) { M.loaf(a, b, 7.6); M.loaf(a + 5, b - 4, 6.6); } else if (q === 2) K.jar(a, b + 5, 17, 1); else { ell(a, b, 7, 3.2); fill('#6a4a36'); ink(WOOD, 1, 1); for (let m = 0; m < 5; m++) { ell(a - 4 + m * 2, b - 2 - (m % 2) * 2.4, 2.2, 2.2); fill(q === 1 ? (m % 2 ? '#8a5a86' : '#a06a98') : '#c98a4e'); } } } };
  /** 狼：低着头往前逼，头朝 dir */
  const wolf = (x, y, k, dir, now) => at(x, y, 0, () => {
    g.scale(k * dir, k); const E = '226,140,116', w = Math.sin(now * 1.6 + x) * 1.2; for (const [lx, q] of [[-22, -4], [-15, 2], [13, 5], [20, -1]]) { path([[lx, -22], [lx - 2 + q * 0.4, -11], [lx + q, 0]]); ink(E, 1, 4); path([[lx, -22], [lx - 2 + q * 0.4, -11], [lx + q, -1]]); ink('58,40,56', 1, 2); }
    shape([[-27, -30], [-40, -28, -48, -12 + w], [-38, -14, -26, -22]]); g.closePath(); fill('#3a2838'); ink(E, 1, 1.3);
    shape([[-28, -30], [-12, -36, 6, -34], [10, -42, 16, -36], [24, -38, 30, -36 + w]]); g.lineTo(31, -44 + w); g.lineTo(36, -36 + w); g.lineTo(50, -27 + w); g.lineTo(49, -23 + w); g.lineTo(37, -23 + w); g.quadraticCurveTo(29, -16, 22, -17); g.quadraticCurveTo(4, -16, -14, -20); g.quadraticCurveTo(-30, -20, -28, -30); g.closePath(); fill('#3a2838'); ink(E, 1, 1.5); path([[-4, -34], [0, -39], [3, -34], [7, -40], [10, -35]]); ink(E, 1, 1.2); ell(38, -31 + w, 1.8, 1.3); fill('rgb(255,214,120)');
  });
  /** 狐狸：尖耳、大尾巴尖是白的，头朝 dir，脚在 y=0 */
  const fox = (x, y, k, dir, t) => at(x, y, 0, () => {
    g.scale(k * dir, k); const E = '255,206,150', B = '#a85c30'; for (const [lx, ph] of [[-17, 0], [-11, 2.4], [11, 3.3], [16, 0.9]]) { const w = Math.sin(t + ph) * 5; path([[lx, -14], [lx + w * 0.4, -7], [lx + w, 0]]); ink('90,48,32', 1, 3); path([[lx, -14], [lx + w * 0.4, -7], [lx + w, 0]]); ink(E, 0.6, 0.9); }
    shape([[-19, -20], [-34, -30, -48, -20], [-58, -12, -62, -15], [-54, -3, -40, -6], [-28, -8, -18, -14]]); g.closePath(); fill(B); ink(E, 1, 1.3); shape([[-49, -19], [-58, -12, -62, -15], [-56, -5, -46, -5], [-52, -11, -49, -19]]); g.closePath(); fill('#f2e6d0');
    shape([[-20, -20], [-8, -26, 8, -23], [15, -23, 19, -29]]); g.lineTo(21, -39); g.lineTo(26, -32); g.lineTo(30, -32); g.lineTo(34, -39); g.lineTo(35, -28); g.lineTo(47, -19); g.lineTo(45, -16.6); g.lineTo(33, -17); g.quadraticCurveTo(26, -11, 16, -11); g.quadraticCurveTo(-4, -10, -20, -13); g.closePath(); fill(B); ink(E, 1, 1.4); ell(34, -25, 1.3, 1.3); fill('#1a1420'); ell(46.5, -18.4, 1.5, 1.3); fill('#1a1420');
  });
  const sail2 = (gx, up, now, { sleep = 0, r = 4.4, shake = 0 } = {}) => () => { for (let n = 0; n < 12; n++) one(-26 + n * 8 + shake * Math.sin(now * 6 + n * 2) * 2, -20 - (n % 2) * 8 - shake * Math.abs(Math.sin(now * 4 + n)) * 3, n === 3 ? JOHN : LAMP, r, 1, now); one(gx, lerp(-24, -40, up), GOLD, 7, lerp(1, 0.75, sleep), now); if (!sleep) rings(gx, lerp(-24, -40, up), 0.7, GOLD, 2, 12, now); };
  return { ...M, T, S, plain, mob, train, cent, wild2, word, sky2, spread, wolf, fox, sail2, slope: T.slope, tomb: T.tomb, piglet: T.piglet, boat: T.boat, town: T.town, tufts: M.tufts, hearth: S.hearth };
}

export const BEATS = [
  { at: '耶稣下了山', set: 'down', dur: 7, p: {} },
  { at: '有一个患麻风的人上前来', set: 'leper', dur: 7, p: {} },
  { at: '我肯，你洁净了吧', set: 'clean', dur: 6, p: { touch: 1 } },
  { at: '他的麻风立刻就洁净了', set: 'clean', dur: 6, p: { touch: 1, well: 1 } },
  { at: '让祭司检查你的身体', set: 'offer', dur: 7, p: {} },
  { at: '耶稣进了迦百农', set: 'cap', dur: 7, p: {} },
  { at: '我的仆人瘫痪了', set: 'servant', dur: 7, p: {} },
  { at: '我去治好他', set: 'roof', dur: 5.5, p: { go: 1 } },
  { at: '我不配让你进到我的屋檐下', set: 'roof', dur: 7, p: { go: 1, stop: 1, z: 1.55, cx: 238, cy: 206 } },
  { at: '我手下也有兵', set: 'orders', dur: 8.5, p: {} },
  { at: '这么大的信心', set: 'faith', dur: 6.5, p: {} },
  { at: '会有许多人从东方、西方来', set: 'feast', dur: 7.5, p: {} },
  { at: '赶到外面的黑暗里去', set: 'outer', dur: 7, p: {} },
  { at: '照你所信的，给你成就', set: 'home', dur: 7, p: {} },
  { at: '他的仆人好了', set: 'servant', dur: 7, p: { well: 1 } },
  { at: '彼得的岳母发着烧', set: 'fever', dur: 6.5, p: {} },
  { at: '她便起来招待他', set: 'fever', dur: 8, p: { up: 1 } },
  { at: '到了傍晚，人们把许多', set: 'eve', dur: 7.5, p: { cast: 1 } },
  { at: '治好了所有生病的人', set: 'eve', dur: 6.5, p: { cast: 1, well: 1, z: 1.55, cx: 122, cy: 216 } },
  { at: '担当了我们的疾病', set: 'isaiah', dur: 7.5, p: {} },
  { at: '吩咐渡到湖对岸去', set: 'order', dur: 6.5, p: {} },
  { at: '你无论到哪里去', set: 'follow', dur: 7, p: {} },
  { at: '狐狸有洞，天上的飞鸟有窝', set: 'dens', dur: 8.5, p: {} },
  { at: '先回去埋葬我的父亲', set: 'bury', dur: 6.5, p: {} },
  { at: '让死人去埋葬他们自己的死人', set: 'bury', dur: 7, p: { follow: 1 } },
  { at: '他的门徒跟着他', set: 'embark', dur: 6.5, p: {} },
  { at: '湖上起了大风暴', set: 'gale', dur: 7.5, p: { st: 1 } },
  { at: '主啊，救命', set: 'gale', dur: 6, p: { st: 1, wake: 1 } },
  { at: '你们为什么胆小', set: 'gale', dur: 6, p: { st: 1, wake: 1, up: 1 } },
  { at: '斥责风和湖', set: 'gale', dur: 7.5, p: { st: 0, wake: 1, up: 1, still: 1 } },
  { at: '这是个什么样的人', set: 'calm', dur: 6.5, p: {} },
  { at: '船到了对岸', set: 'gad', dur: 6.5, p: {} },
  { at: '有两个被鬼附的人', set: 'two', dur: 8, p: {} },
  { at: '我们跟你有什么相干', set: 'cry', dur: 6.5, p: {} },
  { at: '有一大群猪在吃食', set: 'herd', dur: 6, p: {} },
  { at: '就打发我们进猪群吧', set: 'herd', dur: 6, p: { ask: 1 } },
  { at: '它们就出来，进了猪里面', set: 'herd', dur: 6.5, p: { ask: 1, go: 1 } },
  { at: '整群猪冲下山崖', set: 'herd', dur: 8.5, p: { ask: 1, go: 1, rush: 1 }, run: 1 },
  { at: '放猪的人逃走了', set: 'report', dur: 7.5, p: {} },
  { at: '全城的人都出来迎见耶稣', set: 'beg', dur: 7.5, p: {} },
];
const CAM = { z: 1, cx: 200, cy: 145 };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { clean: { touch: 0, well: 0 }, servant: { well: 0 }, roof: { go: 0, stop: 0, ...CAM }, fever: { up: 0 }, eve: { cast: 0, well: 0, ...CAM }, bury: { follow: 0 }, gale: { st: 0.35, wake: 0, up: 0, still: 0 }, herd: { ask: 0, go: 0, rush: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, foam, hills, ink, jar, moon, path, ring, sea, seg, sky, water, wind } = K, M = mattProps(K);
  const aim = (p) => { g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); }; // 镜头：几倍、对着哪里；画完要 g.restore()
  const { T, S, X, altar, beach, boat, box, cent, curve, day, fade, far, fire, fox, gate, gold, ground, haze, hearth, house, ill, lamp, loaf, mat, mob, olive, one, piglet, plain, prints, quad, rings, road, room, sail2, say, scroll, shade, shape, slope, spread, stone, stones, stream, temple, tomb, town, train, tufts, village, wild2, word } = M;
  // 猪：台地在左边，悬崖在 EDGE，右边是湖
  const EDGE = 206, HERD = Array.from({ length: 130 }, (_, n) => { const [a, b] = RND[n + 60]; return [-400 + ((a + n * 0.618) % 1) * 590, b]; }).sort((a, b) => a[1] - b[1]);
  const rail = (x) => 108 + Math.sin(x * 0.012) * 6 + (x - 100) * 0.02;

  return {
    down({ s, now }) {
      day(0.55); far(150, 0.9); g.fillStyle = '#1d3a66'; g.fillRect(L, 156, 330, 40); seg(L, 156, -90, 156, LAMP, 0.6, 1);
      slope([[L, 236], [-60, 232], [50, 222], [120, 196], [180, 150], [236, 112], [300, 66], [372, 48], [460, 62], [620, 40], [R, 70]], '#2c3148', STONE, 70, 90, 190);
      const P = curve([330, 78], [250, 120], [190, 190], [70, 252]), t = lerp(0.16, 1, ramp(s, 0, 6.4)); road(curve([360, 56], [250, 120], [190, 190], [-10, 268]), 10, 26, 0.7);
      for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 90], q = t - 0.32 - a * 0.6; if (q < -0.24) continue; const [x, y] = P(Math.max(0, q)), w = lerp(12, 40, cl(q)); one(x + (b - 0.5) * w * 1.6 + Math.max(0, -q) * 110, y - 4 + (c - 0.5) * w - Math.max(0, -q) * 50, LAMP, lerp(2.4, 4, cl(q)), 1, now); }
      train(P, t, now, { r: lerp(3.4, 5, t), gap: 0.018, wide: 13 }); prints(P, t, GOLD, 1, 0.06); const [x, y] = P(t); haze(x, y - 6, 90, 60, 0.8); gold(x, y - 6, now, lerp(6, 10, t), 3);
    },
    leper({ s, now }) {
      day(0.5); far(120, 0.8); slope([[L, 150], [-200, 120], [-60, 96], [40, 130], [120, 158], [260, 166], [R, 160]], '#2a2e46', STONE, 40, 120, 60); plain(170); stones(180, 100, 40, 16, 0.7);
      const c = ramp(s, 1.4, 4), t = ramp(s, 0.2, 4.2), b = ramp(s, 4.2, 5.8), x = lerp(372, 206, t), y = 214 + b * 26; for (let n = 0; n < 46; n++) { const [u, v] = DISC[n]; one(lerp(66 + u * 100, 6 + u * 74, c), lerp(222 + v * 44, 226 + v * 46, c), LAMP, 4.2, 1, now); }
      haze(136, 210, 110, 70, 0.8); gold(136, 212, now, 11, 3); prints((q) => [lerp(384, 206, q), 226 + Math.sin(q * 7) * 3], t, SICK, 1.2, 0.08); ill(x, y, 9, now, 0); if (b > 0.05) { ell(x, 254, 26 * b, 5 * b); ink(SICK, b, 1.3); say(x - 4, y - 2, Math.PI * 1.12, now, LAMP, b, 34, 14); }
    },
    clean({ s, now, p, B }) {
      day(0.5); far(120, 0.7); plain(160); stones(190, 80, 10, 9, 0.8); const t = p.touch, w = p.well, gx = lerp(110, 204, t), kx = 240; haze(gx, 196, lerp(110, 170, w), lerp(80, 120, w), 0.9);
      ill(kx, 200, 15, now, w); if (w > 0.03) { for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 9], q = cl((B.p.well ? s : 0) / 3.4 - a * 0.4); if (q > 0 && q < 1) { ell(kx + (a - 0.5) * 34 + (b - 0.5) * 60 * q, 200 + q * q * 66, 4.4 * (1 - q * 0.5), 3.2 * (1 - q * 0.5)); fill(`rgba(120,104,118,${1 - q * 0.8})`); } } rings(kx, 200, w, LAMP, 3, 28, now); }
      gold(gx, 194, now, 16, 3); if (t > 0.5) { const a = (t - 0.5) * 2 * (1 - w * 0.5); haze(219, 197, 40, 34, a, HOLY); for (let n = 0; n < 7; n++) { const q = (now * 0.5 + n / 7) % 1; ell(lerp(gx + 12, kx + 10, q), 197 + Math.sin(n * 2.4) * 9, 2.6, 2.6); fill(`rgba(${HOLY},${a * Math.sin(Math.PI * q)})`); } } mob(20, 236, 60, 26, 12, now, { a: 0.7, r: 6 }); mob(398, 232, 46, 26, 9, now, { a: 0.7, r: 6, off: 30 });
    },
    offer({ s, now }) {
      day(0.6); far(130, 0.8); plain(150); temple(262, 206, 0.82, now, { glow: 0.6 }); altar(196, 246, 0.72, now, 1); const t = ramp(s, 0.2, 5), P = curve([-30, 268], [40, 276], [80, 236], [130, 248]); road(P, 24, 18, 0.7); prints(P, t, LAMP, 1.1, 0.09); const [x, y] = P(t); X.sheep(x + 8, y + 14, 0.62, t < 0.98 ? s * 7 : 0, 0); one(x - 18, y - 10, LAMP, 8, 1, now); rings(x - 18, y - 10, 0.7, LAMP, 2, 13, now);
      const c = ramp(s, 3.4, 5.6); one(lerp(238, 166, c), lerp(200, 226, c), PRIEST, 8, 1, now); haze(lerp(238, 166, c), 220, 40, 30, 0.5, PRIEST);
    },
    cap({ s, now }) {
      day(0.6); far(104, 0.8); stream(110, 150, now); plain(150); for (const [x, y, k] of [[-190, 184, 0.9], [-70, 176, 0.8], [30, 172, 0.62], [116, 168, 0.54], [310, 170, 0.6], [396, 180, 0.76], [520, 184, 0.9]]) house(x, y, k, now, { lit: 0.7 });
      const t = ramp(s, 0, 4), P = (q) => [lerp(-60, 134, q), 242 + Math.sin(q * 5) * 4]; train(P, t, now, { wide: 20 }); const [x, y] = P(t); haze(x, y, 80, 54, 0.8); gold(x, y - 6, now, 10, 3); const u = ramp(s, 1, 5), cx = lerp(390, 212, u), cy = lerp(200, 236, u); prints((q) => [lerp(390, 212, q), lerp(212, 248, q)], u, FOE, 1.2, 0.08); cent(cx, cy, now, 9); if (u > 0.9) say(cx, cy, Math.PI, now, FOE, 1, 34, 16);
    },
    servant({ s, now, p }) {
      const w = p.well; room(now, { FY: 204, door: 352, open: 0.3 + 0.6 * w }); haze(200, 214, 150, 70, 0.4 + 0.5 * w); mat(196, 238, 96); jar(60, 222, 40, 1); jar(88, 226, 28, 1); lamp(262, 178, now, 0.5 + 0.5 * w); box(236, 182, 50, 6, '#5a422c', WOOD, 1, 1.2); for (const e of [240, 276]) seg(e + 3, 188, e + 3, 206, WOOD, 1, 3);
      // 想起来，起不来；好了以后，起来走到门口
      const tr = (1 - w) * (s < 4.4 ? Math.max(0, Math.sin((s - 1.4) * 1.05)) * 34 : 0), k = w > 0.02 ? ramp(s, 1.2, 6.2) : 0, x = lerp(196, 326, k), y = lerp(214 - tr, 216, w) + Math.sin(now * 23) * 0.9 * (1 - w); if (w < 0.98) { for (let n = 0; n < 4; n++) { const q = (now * 0.4 + n / 4) % 1; haze(196 + (RND[n][0] - 0.5) * 70, 222, 50 * (1 - q) + 10, 26 * (1 - q) + 6, 0.45 * (1 - w) * Math.sin(Math.PI * q), SICK); } }
      if (k > 0) prints((q) => [lerp(196, 326, q), 246 - q * 14], k, LAMP, 1.2, 0.1); one(x, y, LAMP, lerp(6, 9.5, w), lerp(s < 4.4 ? 0.75 : 0.42, 1, w), now); if (w > 0.1) rings(x, y, w, LAMP, 3, 15, now);
    },
    roof({ s, now, p }) { aim(p);
      day(0.4); far(122, 0.7); plain(150); village(-170, 178, 0.7, 0.6, now, 1); house(312, 226, 1.36, now, { lit: 0.5 }); road((q) => [lerp(-60, 300, q), 254], 26, 26, 0.7); const x = lerp(36, 128, p.go), a = p.stop; train((q) => [lerp(-160, x, q), 256], 1, now, { gap: 0.026, wide: 22 }); prints((q) => [lerp(36, x, q), 260], p.go, GOLD, 1.2, 0.14); haze(x, 246, 90, 60, 0.9); gold(x, 246, now, 11, 3);
      const cx = lerp(104, 232, a > 0.01 ? a : 0) + (a < 0.01 ? 36 * p.go + 14 : 14 * (1 - a) + 36 * (1 - a)), cy = 246 + a * 8; cent(cx, cy, now, 9); if (a > 0.3) { word(x + 16, 236, 312, 200, now, 0, GOLD); say(cx, cy, Math.PI, now, FOE, a, 40, 16); ell(cx, 266, 26 * a, 4 * a); ink(FOE, a, 1.3); word(x + 14, 238, 306, 206, now, ramp(s, 3, 5), GOLD, 74, 12); }
      g.restore();
    },
    orders({ s, now }) {
      day(0.35); far(110, 0.7); plain(128); for (const x of [-250, -120, 430, 560]) { quad([[x - 50, 150], [x - 32, 104], [x + 32, 104], [x + 50, 150]], '#4c3a40', STONE, 0.9, 1.3); seg(x, 104, x, 150, STONE, 0.5, 1); }
      // 上面有人对他说话；他再对下面三个说：去、来、做这件事
      one(64, 98, FOE, 11, 1, now); haze(64, 98, 60, 44, 0.6, FOE); rings(64, 98, 0.6, FOE, 2, 17, now); say(64, 98, Math.PI / 2, now, FOE, 1, 60, 20, 0.45); cent(66, 202, now, 10);
      const soldier = (x, y) => at(x, y, 0, () => { g.scale(1.25, 1.25); g.translate(-x, -y); seg(x + 13, y + 14, x + 13, y - 30, STONE, 1, 1.8); path([[x + 10, y - 28], [x + 13, y - 39], [x + 16, y - 28]]); g.closePath(); fill('#a8b2cc'); quad([[x - 20, y - 12], [x - 8, y - 14], [x - 8, y + 14], [x - 20, y + 12]], '#7a2e2c', GOLD, 1, 1.4); ell(x - 14, y, 2.6, 4); fill(`rgb(${GOLD})`); one(x + 2, y, FOE, 7, 1, now); });
      const a = ramp(s, 0.4, 2.8), b = ramp(s, 2.8, 5.2), c = ramp(s, 5, 7.6); say(66, 202, -0.4, now, FOE, s < 2.8 ? 1 : 0.2, 40, 18, 0.35); say(66, 202, 0.04, now, FOE, s > 2.6 && s < 5.2 ? 1 : 0.2, 40, 18, 0.3); say(66, 202, 0.42, now, FOE, s > 5 ? 1 : 0.2, 40, 18, 0.3);
      prints((q) => [lerp(140, 356, q), 178], a, FOE, 1.1, 0.07); soldier(lerp(140, 356, a), 160); prints((q) => [lerp(372, 134, q), 222], b, FOE, 1.1, 0.07); soldier(lerp(372, 134, b), 204);
      house(330, 268, 0.72, now, { lit: 0.7 }); const jx = lerp(130, 318, c); prints((q) => [lerp(130, 318, q), 274], c, LAMP, 1.1, 0.08); jar(jx + 17, 268, 28, 1); one(jx, 258, LAMP, 7, 1, now);
    },
    faith({ s, now }) {
      day(0.45); far(116, 0.8); stream(120, 146, now); plain(146); for (const [x, k] of [[-160, 0.8], [-40, 0.7], [440, 0.8], [570, 0.9]]) house(x, 176, k, now, { lit: 0.5 }); const k = ramp(s, 0.8, 5); mob(190, 262, 210, 20, 40, now, { r: 4.6 }); mob(-190, 256, 190, 26, 30, now, { r: 4.4, off: 40 }); mob(600, 256, 190, 26, 30, now, { r: 4.4, off: 70 });
      haze(280, 188, 150 * k + 20, 100 * k + 14, 1.1 * k, '255,190,130'); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 8], q = (now * 0.16 + a) % 1, d = b * TAU; ell(280 + Math.cos(d) * (18 + q * 96 * k), 188 + Math.sin(d) * (16 + q * 58 * k), 2.2, 2.2); fill(`rgba(255,206,150,${0.95 * k * Math.sin(Math.PI * q)})`); } cent(280, 188, now, lerp(8, 16, k)); gold(130, 192, now, 12, 3); say(130, 196, 1.3, now, GOLD, 1, 46, 18, 0.7);
    },
    feast({ s, now }) {
      sky(0.6); haze(R, 170, 520, 190, 1, '246,190,120'); haze(L, 170, 520, 190, 0.8, '190,130,180'); far(150, 0.7); plain(168, '#2b2c40'); gate(200, 168, 0.78, 1, now); spread(200, 214, 118, 15); for (const x of [158, 200, 242]) { haze(x, 184, 34, 26, 0.8, HOLY); one(x, 186, '255,220,150', 9, 1, now); }
      const k = ramp(s, 0, 7); for (let n = 0; n < 76; n++) { const e = n % 2 ? 1 : -1, [a, b, c] = RND[n + 30], m = n >> 1, q = ramp(s, a * 3, 3 + a * 3.6), seat = m < 14; const tx = seat ? 200 + e * (10 + (m % 7) * 17 + a * 8) : 200 + e * (150 + b * 150), ty = seat ? (m < 7 ? 238 : 256) + (c - 0.5) * 11 : 200 + c * 70; one(lerp(200 + e * (430 + b * 160), tx, q), lerp(200 + c * 70, ty, q), LAMP, 4.8, 1, now); } for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { ell(200 + e * (150 + n * 34 - k * 10), 278 - (n % 2) * 4, 4, 2); fill(`rgba(${GOLD},${0.5 * k})`); }
    },
    outer({ s, now }) {
      sky(1); g.fillStyle = 'rgba(4,7,16,0.62)'; g.fillRect(L, -400, R - L, 1100); g.fillStyle = '#0c1122'; g.fillRect(L, 170, R - L, 500); const k = ramp(s, 0, 5.6), sh = 1 - ramp(s, 1.6, 4.6) * 0.88; haze(70, 130, 120 * sh + 20, 90 * sh + 14, 0.9 * sh); gate(70, 172, 0.72, sh, now);
      if (sh > 0.1) { path([[42, 174], [98, 174], [170, 250], [60, 250]]); g.closePath(); fill(`rgba(240,196,120,${0.24 * sh})`); }
      for (let n = 0; n < 22; n++) { const [a, b, c] = RND[n + 70], q = ramp(s, a * 1.4, 3.6 + a * 2), x = lerp(76 + b * 16, 186 + a * 190 + (n % 5) * 5, q) + Math.sin(now * 17 + n * 3) * 1.3 * q, y = lerp(178, 186 + c * 84, q); one(x, y, LAMP, 5.2, lerp(1, 0.42, q), now); if (q > 0.7) for (let m = 0; m < 2; m++) { const u = (now * 0.5 + m / 2 + a) % 1; ell(x + (m ? 3 : -3), y + 8 + u * 14, 1.3, 2.2); fill(`rgba(150,190,240,${0.9 * (1 - u)})`); } }
    },
    home({ s, now }) {
      day(0.4 - 0.1 * ramp(s, 0, 6)); far(110, 0.7); plain(134); for (const [x, y, k] of [[-240, 190, 0.8], [-130, 180, 0.7], [420, 196, 0.8], [540, 206, 0.9], [150, 160, 0.4], [204, 156, 0.36]]) house(x, y, k, now, { lit: 0.5 }); const P = curve([106, 250], [180, 262], [220, 206], [312, 190]); road(P, 24, 12, 0.8); const k = ramp(s, 1.6, 3.6); house(322, 190, 0.8, now, { lit: 0.35 + 0.65 * k }); haze(322, 170, 80 * k + 1, 60 * k + 1, k); mob(16, 256, 50, 20, 14, now); gold(72, 238, now, 11, 3);
      word(84, 228, 320, 172, now, 1, GOLD, 70, 13); const t = ramp(s, 0.6, 6.8) * 0.86, [x, y] = P(t); prints(P, t, FOE, 1.1, 0.06); cent(x, y - 8, now, lerp(9, 6.4, t));
    },
    fever({ s, now, p }) {
      const u = p.up, k = u > 0.02 ? ramp(s, 1.4, 6.8) : 0; room(now, { FY: 198, door: 34, open: 0.6 }); hearth(334, 226, now, 1); mat(212, 232, 78); jar(384, 224, 36, 1); const Q = curve([212, 208], [300, 190], [310, 250], [150, 254]), [x, y] = Q(k);
      if (u < 0.98) fade(1 - u, () => { haze(212, 206, 74, 52, 0.95, '236,96,64'); for (let n = 0; n < 5; n++) { const pts = []; for (let q = 0; q <= 1; q += 0.1) pts.push([184 + n * 14 + Math.sin(q * 6 + now * 2 + n) * 3.4, 194 - q * 40]); path(pts); ink('246,140,96', 0.65, 1.6); } });
      const gx = u > 0.02 ? 116 : lerp(44, 116, ramp(s, 0.8, 6)), gy = 218; prints((q) => [lerp(40, 116, q), 236], cl((gx - 44) / 72), GOLD, 1.2, 0.16); if (k > 0) prints(Q, k, MARY, 1.1, 0.07); haze(gx, gy, 70, 50, 0.8); gold(gx, gy, now, 11, 3); if (u < 0.5) haze(168, 212, 50, 30, 0.6 * ramp(s, 4.6, 6.2)); for (const [a, b] of [[58, 250], [84, 262]]) one(a, b, a === 58 ? JOHN : LAMP, 7, 1, now);
      one(x, y + Math.sin(now * 9) * (1 - u) * 0.8, MARY, lerp(7, 9, u), lerp(0.75, 1, u), now); if (u > 0.4) rings(x, y, u, MARY, 2, 14, now); if (k > 0.45) { S.bowl(x + 20 * -1, y - 2, 11); for (let n = 0; n < 2; n++) { const q = (now * 0.5 + n / 2) % 1; ell(x - 22 + n * 5, y - 6 - q * 16, 2, 3); fill(`rgba(214,226,250,${0.6 * (1 - q)})`); } }
    },
    eve({ s, now, p, B }) { aim(p);
      sky(0.7); K.dawn(0.6); haze(-80, 150, 330, 90, 1, '240,150,90'); X.sun(-60, 146, 16, now, 0.8); far(150, 0.8); plain(158, '#292a40'); house(306, 226, 1.4, now, { up: 1 }); house(480, 214, 1, now, {}); const c = p.cast, w = p.well; gold(242, 232, now, 11, 3); haze(242, 232, 100, 66, 0.9); one(262, 246, JOHN, 7, 1, now);
      const N = 13; for (let n = 0; n < N; n++) { const [a, b] = RND[n + 14], x1 = 194 - n * 17 - a * 8, y = 214 + (n % 4) * 17, x = lerp(x1 - 230, x1, w > 0.01 ? 1 : ramp(s, 0, 2.6 + a)), sick = n % 2; if (sick) { mat(x, y + 8, 15); const h = B.p.well ? ramp(s, 0.2 + n * 0.36, 1.4 + n * 0.36) : w; ill(x - 6 * h, y - 8 * h, 5.6, now, h); haze(x - 6 * h, y - 8 * h, 24, 20, h); } else { one(x, y, LAMP, 5.6, 1, now); const f = w > 0.01 ? 1 : ramp(s, 3 + n * 0.18, 5 + n * 0.18); if (f < 0.99) shade(x - f * 160 + 6, y - 12 - f * 130 - f * f * 30, 0.62 * (1 - f * 0.4), now + n, 1 - f); } }
      if (c > 0.1 && w < 0.5) for (let n = 0; n < 3; n++) say(242, 232, Math.PI + 0.1, now + n * 0.24, GOLD, ramp(s, 2.2, 3.4), 110, 16, 0.42); mob(-150, 236, 100, 40, 24, now, { r: 4.6 });
      g.restore();
    },
    isaiah({ s, now }) {
      sky(0.8); K.dawn(0.25); far(150, 0.7); plain(166); scroll(200, 86, 190, 66, ramp(s, 0, 3.6), 1, 3); const k = ramp(s, 1.4, 6.6), gx = lerp(206, 276, k); haze(gx, 216, 110, 70, 0.9); let got = 0; for (let n = 0; n < 14; n++) { const [a, b, c] = RND[n + 44], x = 24 + (n % 7) * 23 + a * 8, y = 212 + Math.floor(n / 7) * 36 + b * 10, q = ramp(s, 1.2 + n * 0.22, 3 + n * 0.22), u = q; got += q; one(x, y, LAMP, 5.6, lerp(0.5, 1, q), now); const bx = lerp(x + 2, gx - 18 - b * 24, u), by = lerp(y - 9, 204 + a * 34, u) - Math.sin(u * Math.PI) * 34; ell(bx, by, 6.4, 5); fill('#5d5668'); ink(SICK, 1, 1.2); ell(bx - 1.6, by - 1, 1.5, 1.2); fill('#36303f'); } gold(gx, 226, now, 13, 3); prints((q) => [lerp(206, 276, q), 250], k, GOLD, 1.3, 0.14);
    },
    order({ s, now }) {
      day(0.5); far(104, 0.95); stream(110, 206, now); haze(330, 108, 120, 40, ramp(s, 2, 5.4)); path([[L, 214], [120, 208], [250, 204], [R, 212], [R, 700], [L, 700]]); g.closePath(); fill(SOIL); ink(EARTH, 1, 1.4); boat(306, 200, 0.82, Math.sin(now) * 0.014, { sail: 0 }); for (let n = 0; n < 64; n++) { const [u, v] = DISC[n], d = lerp(1.9, 1, ramp(s, 0, 3)), x = 130 + u * 128 * d, y = 246 + v * 32 * Math.min(1.1, d); if (Math.hypot((x - 130) / 2, y - 244) < 13) continue; one(x, y, LAMP, 4.4, 1, now); } mob(-170, 252, 180, 24, 30, now, { off: 60 }); haze(130, 244, 70, 40, 0.9); gold(130, 244, now, 11, 2);
      const k = ramp(s, 1.8, 5.4), P = (q) => [lerp(146, 346, q), lerp(228, 112, q) - Math.sin(q * Math.PI) * 26]; for (let q = 0; q < k; q += 0.05) { const [x, y] = P(q); ell(x, y, 2.6 - q, 2.6 - q); fill(`rgba(${GOLD},${0.95 - ((q * 3 - now * 0.6) % 1 + 1) % 1 * 0.55})`); }
    },
    follow({ s, now }) {
      day(0.5); far(100, 0.9); plain(110, '#26304a', 60); for (const [x, y, k] of [[60, 152, 0.4], [330, 176, 0.5], [-100, 200, 0.8], [500, 200, 0.8]]) olive(x, y, k * 1.6, now); const P = curve([-30, 268], [250, 290], [390, 206], [196, 176]), Q = curve([196, 176], [80, 156], [190, 124], [330, 118]), W = (t) => (t < 0.62 ? P(t / 0.62) : Q((t - 0.62) / 0.38)); road(P, 28, 13, 0.85); road(Q, 13, 4, 0.85); const t = lerp(0.1, 0.8, ramp(s, 0, 6.8)), z = lerp(1.1, 0.5, t), [x, y] = W(t), [a, b] = W(t - 0.075); prints(W, t, GOLD, z, 0.05); prints(W, t - 0.075, PHAR, z, 0.05); haze(x, y, 70 * z, 48 * z, 0.9); gold(x, y - 8 * z, now, 11 * z, 3); one(a, b - 8 * z, PHAR, 9 * z, 1, now); say(a, b - 8 * z, Math.atan2(y - b, x - a), now, PHAR, 1, 26 * z, 12 * z);
    },
    dens({ s, now }) {
      const k = ramp(s, 0, 6); sky(0.4 + 0.6 * k); K.dawn(0.5 * (1 - k)); moon(214, 46, 0.9 * k); far(148, 0.8); plain(170, '#23293f'); path([[262, 262], [276, 206], [320, 182], [370, 178], [440, 196], [520, 262]]); g.closePath(); fill('#3a3448'); ink(EARTH, 1, 1.5); shape([[316, 256], [312, 226, 334, 222], [360, 222, 358, 256]]); g.closePath(); fill('#070912'); ink(STONE, 1, 1.4);
      const f = ramp(s, 0.6, 4.2); g.save(); if (f > 0.9) { shape([[290, 262], [312, 220, 334, 222], [360, 222, 358, 262]]); g.closePath(); g.clip(); } fox(lerp(214, 336, f), 256, lerp(0.95, 0.74, f), 1, f < 0.98 ? s * 9 : 0); g.restore(); tufts(262, 26, now, 40);
      olive(62, 240, 2.5, now); shape([[34, 160], [40, 178, 62, 178], [84, 178, 90, 160]]); g.closePath(); fill('#6a4a30'); ink(GRAIN, 1, 1.5); for (let n = 0; n < 9; n++) seg(36 + n * 5, 162 + (n % 3) * 3, 48 + n * 4.6, 172 - (n % 2) * 6, GRAIN, 0.8, 1.1); for (const [d, x0, y0, x] of [[0, 210, 70, 52], [1.2, 260, 90, 74]]) { const q = ramp(s, 1 + d, 4.6 + d); X.bird(lerp(x0, x, q), lerp(y0, 157, q) - Math.sin(q * 3.1) * 14, 0.92, q < 0.98 ? now * 9 : 0, 1, LAMP); }
      const w = ramp(s, 3.4, 8), gx = lerp(140, 222, w); prints((q) => [lerp(126, 222, q), 266], cl((gx - 126) / 96), GOLD, 1.2, 0.12); haze(gx, 240, 60, 44, 0.8); gold(gx, 246, now, 9, 2);
    },
    bury({ s, now, p }) {
      day(0.4); far(112, 0.8); plain(128, '#2a2c40'); path([[200, 178], [222, 120], [270, 96], [330, 88], [400, 104], [520, 92], [R, 120], [R, 200], [200, 200]]); g.closePath(); fill('#363a56'); ink(STONE, 1, 1.4); tomb(286, 184, 1, 1); house(-60, 188, 1, now, { lit: 0.3 }); house(38, 178, 0.6, now, { lit: 0.25 }); boat(-0, 700, 0.1, 0, {}); const f = p.follow, t = ramp(s, 0, 6.4); road((q) => [lerp(60, 280, q), 196 + Math.sin(q * 3) * 5], 14, 14, 0.7); road(curve([170, 292], [150, 262], [40, 250], [-200, 256]), 30, 18, 0.7);
      // 灭了的光只剩一圈；旁边送他去坟地的，光也暗着
      const base = f > 0.01 ? lerp(0.52, 0.86, t) : lerp(0.05, 0.52, t); for (let n = 0; n < 9; n++) { const q = Math.max(0, base - n * 0.055), x = lerp(60, 280, q), y = 188 + Math.sin(q * 3) * 5 + (n % 2) * 9; if (n === 3) { ring(x, y - 6, 6.4, SICK, 1, 1.6); ring(x, y - 6, 3, SICK, 0.35, 1); } else one(x, y, LAMP, 4.6, 0.42, now); }
      const G = f > 0.01 ? lerp(150, 70, t) : 150, gy = 252; haze(G, gy, 90, 50, 0.9); gold(G, gy, now, 11, 3); const dx = f > 0.01 ? lerp(212, 112, ramp(s, 0.8, 5.6)) : lerp(182, 212, ramp(s, 0.6, 3)), dy = lerp(236, 250, f); if (f > 0.01) prints((q) => [lerp(212, 112, q), lerp(250, 266, q)], ramp(s, 0.8, 5.6), LAMP, 1.2, 0.12); one(dx, dy, LAMP, 8, 1, now); if (f < 0.5) say(dx, dy, Math.PI * 0.86, now, LAMP, ramp(s, 1, 2.4), 24, 12); else say(G, gy, 0, now, GOLD, 1, 34, 18);
    },
    embark({ s, now }) {
      day(0.35); far(98, 0.9); stream(104, 230, now); const t = ramp(s, 0.4, 6), go = ramp(s, 5, 6.5); path([[L, 236], [-20, 232], [90, 236], [170, 256], [240, 292], [260, 700], [L, 700]]); g.closePath(); fill(SOIL); ink(EARTH, 1, 1.5); boat(262 + go * 14, 222 - go * 8, 1.22, Math.sin(now) * 0.012, { sail: go * 0.8, people: () => { gold(-44, -34, now, 8, 2); for (let n = 0; n < 12; n++) { const q = cl(t * 14 - n - 1); if (q >= 1) one(-24 + n * 7.4, -21 - (n % 2) * 8, n === 0 ? JOHN : LAMP, 4.4, 1, now); } } });
      for (let n = 11; n >= 0; n--) { const q = cl(t * 14 - n - 1); if (q >= 1) continue; one(lerp(166 - n * 17, 232, q) + Math.min(1, t * 6) * 10, lerp(244 + (n % 2) * 9, 196, q) - Math.sin(q * 3.1) * 10, n === 0 ? JOHN : LAMP, 5.6, 1, now); } mob(-190, 256, 170, 22, 26, now);
    },
    gale({ s, now, p, B }) {
      const st = p.st, k = p.still, up = p.up, w = p.wake; sky(1 - st * 0.7); clouds(st); if (st > 0.15) wind(st); if (k > 0.05) { moon(320, 56, k); hills(172, L, R, 0.8 * k); } g.save(); { const z = 1 + 0.4 * w * (1 - k); g.translate(170, 214); g.scale(z, z); g.translate(-170, -214); } water(0, 2, st, 172); if (st > 0.1) foam(1, st); const y = lerp(206, sea(196, 2, st, 172) + 12, st); boat(190, y, 1.3, st * 0.2 * Math.sin(now * 1.6), { sail: 0, people: () => { const z = w * st; for (let n = 0; n < 12; n++) { const tx = lerp(-16 + n * 7.6, -26 + (n % 6) * 6.6, w * (1 - k) * (1 - up)), ty = -20 - (n % 2) * 8 - (n > 5 ? 6 * w * (1 - up) : 0) - st * Math.abs(Math.sin(now * 5 + n * 1.9)) * 4; one(tx, ty, n === 3 ? JOHN : LAMP, 4.2, 1, now); } const gy = lerp(-21, -44, up); one(-52, gy, GOLD, 8, lerp(0.7, 1, w), now); if (up > 0.4) rings(-52, gy, up, GOLD, 3, 13, now); if (w > 0.4 && up < 0.5) for (let n = 0; n < 2; n++) say(-28, -28 - n * 9, Math.PI, now + n * 0.4, LAMP, w, 16, 6); if (up > 0.4 && B.p.st) say(-46, gy, 0.15, now, GOLD, 1, 50, 14, 0.5); } });
      // 浪一道一道盖过船
      if (st > 0.12) for (let m = 0; m < 2; m++) { const q = (now * 0.17 + m / 2) % 1, cx = lerp(470, lerp(-120, 296, up), q), h = 58 * st * Math.sin(Math.PI * q) * (1 - 0.4 * w); const W = () => shape([[cx + 170, 262], [cx + 130, 232, cx + 74, 214 - h * 0.55], [cx + 30, 200 - h * 1.05, cx - 22, 204 - h], [cx - 62, 206 - h * 0.86, cx - 72, 218 - h * 0.3], [cx - 50, 206 - h * 0.42, cx - 26, 216 - h * 0.2], [cx - 50, 244, cx - 130, 262]]); W(); g.closePath(); fill(`rgba(34,76,132,${0.62 * st})`); W(); ink('222,234,255', st * 0.95, 1.8); for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 30 * m]; ell(cx - 70 - a * 30, 214 - h * 0.6 + b * 34, 2.4, 2.2); fill(`rgba(226,238,255,${st * 0.9})`); } }
      if (B.p.still) { for (let n = 0; n < 4; n++) { const q = cl((s - 0.4 - n * 0.6) / 2.6); if (q > 0 && q < 1) { ell(122, y - 58, 20 + q * 400, 12 + q * 160); ink(HOLY, 0.9 * (1 - q), 2.2); } } } water(3, 9, st, 172); if (st > 0.1) foam(4, st); g.restore(); if (k > 0.4) for (let n = 0; n < 10; n++) { seg(318 - 8 - n * 2.4, 186 + n * 9, 318 + 8 + n * 2.4, 186 + n * 9, '226,234,252', (k - 0.4) * 1.5 * (0.8 - n * 0.06), 1.5); seg(122 - 10 - n, 226 + n * 6, 122 + 10 + n, 226 + n * 6, GOLD, (k - 0.4) * 1.4 * (0.8 - n * 0.07), 1.5); }
    },
    calm({ s, now }) {
      sky(1); hills(110, L, R, 0.8); g.fillStyle = '#152c52'; g.fillRect(L, 114, R - L, 600); seg(L, 114, R, 114, LAMP, 0.8, 1.2); moon(70, 48, 1); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 5]; ell(L + ((a + n * 0.618) % 1) * 1240, 126 + b * 150, 1.2 + c, 0.8); fill(`rgba(${LAMP},${0.35 + 0.4 * Math.abs(Math.sin(now + n))})`); } for (let n = 0; n < 9; n++) seg(70 - 6 - n * 2.6, 124 + n * 11, 70 + 6 + n * 2.6, 124 + n * 11, '230,236,252', 0.75 - n * 0.06, 1.5);
      const x = lerp(196, 236, ramp(s, 0, 6.5)), k = ramp(s, 1, 4); boat(x, 208, 1.3, 0, { sail: 0, people: () => { for (let n = 0; n < 12; n++) { const lean = Math.sin(now * 0.9 + (n >> 1) * 2) > 0 ? 1 : 0; one(-14 + n * 7 + (n % 2 ? -1.4 : 1.4) * k * lean, -20 - (n % 3) * 7, n === 2 ? JOHN : LAMP, 4.4, 1, now); if (n % 4 === 1) say(-14 + n * 7, -20 - (n % 3) * 7, -Math.PI / 2, now + n, LAMP, k, 15, 7, 0.55); } gold(-50, -38, now, 8.4, 3); } }); for (let n = 0; n < 9; n++) seg(x - 70 + n * 1.5, 232 + n * 6, x + 80 - n * 5, 232 + n * 6, n % 2 ? GOLD : LAMP, 0.5 - n * 0.045, 1.2);
    },
    gad({ s, now }) {
      day(0.45); far(120, 0.6); stream(128, 340, now); const t = ramp(s, 0, 5.4), x = lerp(-10, 150, t), y = lerp(166, 224, t); path([[190, 292], [210, 238], [236, 210], [262, 150], [300, 112], [356, 96], [440, 74], [600, 60], [R, 40], [R, 700], [186, 700]]); g.closePath(); fill('#34344c'); ink(STONE, 1, 1.6); for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 50], q = 280 + a * 520, r = 130 + b * 140; path([[q, r], [q + 9, r - 6 - c * 6], [q + 26, r + 2]]); ink(STONE, 0.35, 1); } road(curve([214, 268], [270, 262], [300, 232], [R, 250]), 22, 26, 0.8);
      for (const [a, b, k] of [[312, 168, 0.62], [374, 158, 0.66], [342, 220, 0.86], [470, 190, 0.8], [600, 180, 0.9]]) tomb(a, b, k); for (let n = 0; n < 6; n++) seg(x - 70 * t - n * 9, y + 6 + n * 3, x - 30 - n * 14, y + 7 + n * 3, LAMP, 0.55 - n * 0.08, 1.1); boat(x, y, lerp(0.42, 0.98, t), Math.sin(now) * 0.02, { sail: 1 - ramp(s, 3.6, 6), people: sail2(-50, 0.7, now, {}) });
    },
    two({ s, now }) {
      sky(0.75); K.dawn(0.15); slope([[L, 88], [-180, 70], [-40, 92], [80, 66], [160, 98], [200, 110], [250, 96], [330, 62], [470, 84], [640, 60], [R, 80]], '#2c2e46', STONE, 60, 100, 70); plain(186, '#2b2836'); tomb(78, 190, 1.35, 1); tomb(330, 158, 0.78, 1); tomb(-90, 190, 1, 1); tomb(478, 190, 1, 1); road(curve([204, 188], [160, 214], [250, 236], [196, 312]), 14, 56, 0.95);
      // 路上的人走到这里，掉头就跑
      const a = ramp(s, 1.2, 4), b = ramp(s, 3, 6.4); for (let n = 0; n < 4; n++) { const q = ramp(s, 0, 2.2), y = lerp(300 + n * 5, 236 + n * 9, q) + b * 90, x = 188 + n * 9; one(x, y, LAMP, 6, y < 292 ? 1 : 0, now); } const hop = Math.abs(Math.sin(s * 6)) * 5; wild2(lerp(78, 142, a), lerp(172, 208, a) - hop * a, 9, now, 1, 0); wild2(lerp(330, 254, a), lerp(148, 236, a) - (5 - hop) * a, 9, now, 1, 3); if (a > 0.6) for (const [x, y, d] of [[142, 208, 1.1], [254, 236, 2]]) say(x, y, d, now, FOE, 1, 44, 18, 0.5);
    },
    cry({ s, now }) {
      day(0.32); far(112, 0.6); plain(140, '#2d2a3a'); for (const [x, k] of [[330, 0.8], [406, 0.5], [510, 1], [650, 0.9]]) tomb(x, 156, k); stones(170, 110, 80, 12, 0.8); const k = ramp(s, 0, 3), b = Math.sin(now * 7) * 2; haze(98, 212, 130, 84, 1); mob(26, 240, 40, 26, 10, now, { r: 6 }); gold(98, 212, now, 14, 4); wild2(lerp(350, 226, k) + b, 190, 11, now, 1, 0); wild2(lerp(390, 262, k) - b, 246, 11, now, 1, 3); for (const [x, y, d] of [[218, 188, Math.PI - 0.16], [250, 244, Math.PI + 0.2]]) for (let n = 0; n < 2; n++) say(x, y, d, now + n * 0.4, FOE, k, 84, 24, 0.5);
    },
    herd({ s, now, p, B }) {
      day(0.5); far(94, 0.6); stream(104, 292, now); const run = B.run ? s : -1, wet = run > 0 ? ramp(run, 1, 6) : 0;
      path([[L, rail(L)], ...Array.from({ length: 32 }, (_, n) => [L + (n + 1) * 19, rail(L + (n + 1) * 19)]), [EDGE, 112], [EDGE + 8, 130], [EDGE - 4, 152], [EDGE + 6, 176], [EDGE - 6, 206], [EDGE + 2, 240], [L, 244]]); g.closePath(); fill('#3b3a4e'); ink(STONE, 0.9, 1.5); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 120], x = L + a * 610, y = 196 + b * 30; path([[x, y], [x + 5 + c * 6, y + 10], [x + 2, y + 22]]); ink(STONE, 0.35, 1); } path([[L, rail(L)], ...Array.from({ length: 32 }, (_, n) => [L + (n + 1) * 19, rail(L + (n + 1) * 19)]), [EDGE, 112], [EDGE + 6, 130], [EDGE - 3, 152], [EDGE - 4, 176], [150, 188], [60, 184], [-60, 192], [-200, 186], [L, 194]]); g.closePath(); fill('#2f4a40'); ink(LEAF, 0.9, 1.5); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 90], x = L + a * 600, y = 118 + b * 58; seg(x, y, x - 2, y - 6, LEAF, 0.4, 0.9); seg(x, y, x + 3, y - 5, LEAF, 0.4, 0.9); } for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 33]; path([[EDGE - 20 + a * 8, 126 + b * 84], [EDGE - 10, 134 + b * 84 + c * 6], [EDGE - 14 + a * 6, 148 + b * 84]]); ink(STONE, 0.55, 1); }
      const hot = p.go; for (const [hx, v] of HERD) { const y0 = 120 + v * 52, k = 1.1 + v * 0.5, col = hot > 0.4 ? '206,96,88' : '196,146,140'; if (run < 0) { const come = p.ask > 0.01 ? 0 : -150 * (1 - ramp(s, 0, 5.6)); if (hx + come > L) piglet(hx + come + Math.sin(now * 0.7 + hx) * 2 + Math.sin(now * 16 + hx) * hot * 1.6, y0 - Math.max(0, Math.sin(now * 2 + hx)) * 0.8, k, 1, (hx * 7) % 2 > 0 ? 1 : -1, col); continue; } const x = hx + Math.max(0, run - 0.3) * 40 + Math.max(0, run - 0.3) ** 2 * 11; if (x < EDGE - 2) piglet(x, y0 - Math.abs(Math.sin(now * 13 + hx)) * 3, k, 1, 1, col); else { const f = (x - EDGE + 2) / 120; if (f < 0.62) { const q = f / 0.62; at(EDGE - 2 + q * 52 * (0.5 + v), lerp(y0, 226 + v * 12, q * q), q * 1.7, () => piglet(0, 0, k, 1, 1, col)); } } }
      if (wet) for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n + 20], x = EDGE + 14 + a * 110, y = 208 + b * 36, q = (now * 0.6 + c) % 1; ell(x, y, 4 + q * 16, 1.4 + q * 5); ink(LAMP, 0.95 * wet * (1 - q), 1.5); if (n % 3 === 0) { seg(x, y - 2, x - 4, y - 10 - 14 * q, LAMP, wet * (1 - q), 1.5); seg(x + 2, y - 2, x + 7, y - 9 - 12 * q, LAMP, wet * (1 - q), 1.5); } if (n % 4 === 1) { ell(x, y, 6.4, 4.4, 0, Math.PI, TAU); fill(`rgba(186,104,98,${wet * (1 - ramp(run, 6, 8.2) * 0.8)})`); } }
      path([[L, 250], [40, 246], [150, 252], [270, 248], [R, 244], [R, 700], [L, 700]]); g.closePath(); fill('#34303e'); ink(EARTH, 1, 1.6); haze(330, 262, 90, 40, 0.9); gold(334, 266, now, 10, 2); const z = 1 - hot; for (const [x, t] of [[258, 0], [290, 3]]) wild2(x, 268, 7, now, z, t); if (z < 0.5) for (const x of [258, 290]) rings(x, 268, 1 - z, MAN, 1, 12, now);
      if (p.ask > 0.02 && hot < 0.98) { const q = hot > 0.01 ? hot : 0; for (let n = 0; n < 14; n++) { const [a, b] = RND[n + 7], x0 = 226 + a * 92, y0 = 250 - b * 62 * (1 - Math.abs(a - 0.5)), tx = -40 + a * 210, ty = 128 + b * 44, u = cl(q * 1.5 - a * 0.5); shade(lerp(x0, tx, u), lerp(y0, ty, u) - Math.sin(u * 3.1) * 40, 0.46, now + n, p.ask * (1 - ramp(u, 0.8, 1))); } if (q < 0.2) for (let n = 0; n < 2; n++) say(250, 232, Math.PI + 0.55, now + n * 0.4, FOE, p.ask * (1 - q * 5), 70, 14, 0.4); } if (hot > 0.01 && run < 0) say(334, 266, Math.PI, now, GOLD, 1 - ramp(s, 2, 4), 60, 16);
    },
    report({ s, now }) {
      day(0.5); far(116, 0.9); plain(126, '#262c40'); const k = ramp(s, 3.6, 6.8), P = curve([-20, 278], [120, 290], [160, 214], [262, 196]); S.town(286, 184, 1.5, 0.25 + 0.75 * k, now, { wall: 1 }); road(P, 30, 13, 0.85); for (let n = 0; n < 3; n++) { const t = cl(ramp(s, n * 0.25, 4 + n * 0.25) - n * 0.09), [x, y] = P(t); prints(P, t, LAMP, 1, 0.07); one(x, y - 8 - Math.abs(Math.sin(s * 8 + n)) * 5 * (t < 0.88 ? 1 : 0), LAMP, lerp(8, 5.4, t), 1, now); if (s < 4.2) seg(x - 8, y - 6, x - 20, y - 5, LAMP, 0.6, 1.4); }
      if (k > 0.02) { for (const [a, b] of [[210, 208], [330, 206], [262, 214]]) say(a, b - 4, a < 262 ? Math.PI : 0, now + a, LAMP, k, 26, 9); mob(280, 214, 100 * k, 13, 20, now, { a: k, r: 4 }); }
    },
    beg({ s, now }) {
      day(0.55); far(104, 0.8); stream(112, 292, now); path([[30, 292], [60, 236], [110, 210], [180, 184], [270, 172], [R, 160], [R, 700], [20, 700]]); g.closePath(); fill('#302e3e'); ink(EARTH, 1, 1.5); S.town(344, 180, 0.8, 1, now, { wall: 1 }); boat(18, 214, 0.86, Math.sin(now) * 0.014, { sail: 0.2 }); for (let n = 0; n < 44; n++) { const [a] = RND[n + 100], [u, v] = DISC[n], q = ramp(s, a * 2.6, 3 + a * 2.6), tx = 320 + u * 84, ty = 238 + v * 38; one(lerp(344, tx, q), lerp(182, ty, q), LAMP, lerp(2.6, 4.4, q), 1, now); } mob(590, 230, 170, 36, 24, now); const k = ramp(s, 4, 7.2), gx = lerp(170, 132, k); for (let n = 0; n < 3; n++) say(232, 222 + n * 18, Math.PI, now + n * 0.3, LAMP, ramp(s, 3.4, 4.6), 44, 10); haze(gx, 240, 80, 50, 0.9); gold(gx, 240, now, 11, 3); mob(gx - 40, 258, 26, 14, 8, now, { r: 5 }); for (const [a, b] of [[gx + 6, 268], [gx + 26, 262]]) one(a, b, MAN, 7, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
