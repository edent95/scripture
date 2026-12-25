// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 13 章故事版的画面：一盆水和一条毛巾、蘸过的那块饼、犹大走进夜里、新命令。
// 光的说法照第 1 章：耶稣 金，西门彼得 橙，别的门徒 稍大的蓝白，耶稣所爱的那个门徒 蓝白外面多一圈，来抓人的 红，上帝 只有高处的光。
// 犹大 = 一整颗暗橙红，从头到尾同一个颜色（不画白圈红心，像眼睛）；撒旦进了他以后，变的是外面缠着的红黑的影。
// 洗脚只画水盆、毛巾、一盏盏光前面的水，不画脚和身体。
//
// ── 第 13–17 章（最后晚餐桌边的话）共用的布景：talk(K) ──
//   里面已经并好 johnProps(K) 和路加 22 的 passion(K)。另外有：
//   high(k, x)                 从高处来的光：上帝（父）只这样画
//   upper(now, { food, z })    楼上那间屋子和桌子；SEAT 十二个座位：0 耶稣所爱的门徒、1 犹大、2 彼得；耶稣坐 (200, 146)
//   crew(now, { a, r, warm, judas, shake }) 坐在桌边的人；judas 0 不在 1、2 平常 3 外面缠着影
//   basin(x, y, k, full, now)  洗脚的宽口陶盆；towel(x, y, k, now) 搭着的毛巾；robe(x, y, k) 挂着的外衣
//   friend(n, x, y, now, r, a) 十一个门徒里的第 n 个（0 是彼得）；arc(cx, cy, rx, ry, n, t0, t1) 排成一弯的位置
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, JOHN, RND, STONE, WOOD, johnProps } from './john-1.js';
import { passion } from './luke-22.js';

export const JUDAS = '204,82,56'; // 比彼得的橙暗，也比彼得红
export const RED = '226,92,80', CLAY = '236,186,130';
export const SEAT = [[164, 148], [240, 146], [94, 217], [64, 174], [100, 147], [276, 146], [338, 174], [311, 147], [132, 146], [158, 223], [242, 223], [306, 218]];

export function talk(K) {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, sky } = K;
  const S = { ...passion(K), ...johnProps(K) }, { box, fade, haze, lamp, one, quad, room, rings, shape } = S;
  const high = (k, x = 200, y = -10) => { if (k <= 0.01) return; haze(x, y, 400 * k, 210 * k, 1.25 * k); haze(x, y, 190 * k, 110 * k, 1.2 * k, HOLY); };
  const arc = (cx, cy, rx, ry, n, t0 = 0.06, t1 = 0.94) => Array.from({ length: n }, (_, m) => { const t = Math.PI * lerp(t0, t1, n > 1 ? m / (n - 1) : 0.5); return [cx - Math.cos(t) * rx, cy + Math.sin(t) * ry]; });
  const friend = (n, x, y, now, r = 5, a = 1) => one(x, y, n === 0 ? JOHN : LAMP, n === 0 ? r * 1.16 : r, a, now);
  /** 宽口浅陶盆，底在 (x, y)，k=1 时宽 84 */
  const basin = (x, y, k, full = 1, now = 0, c = '96,150,214') => at(x, y, 0, () => {
    g.scale(k, k); const w = 1 / Math.sqrt(k); shape([[-42, -21], [-37, -3, -20, 0], [20, 0], [37, -3, 42, -21]]); g.closePath(); fill('#6a4632'); ink(CLAY, 1, 1.5 * w); for (const q of [-13, -8]) { shape([[-39.5, q], [0, q + 10, 39.5, q]]); ink(CLAY, 0.45, 0.8 * w); }
    ell(0, -21, 42, 10.5); fill('#2a2028'); ink(CLAY, 1, 1.7 * w); if (full > 0.02) { g.save(); ell(0, -20.4, 38, 8.8); g.clip(); const f = Math.min(1, full); ell(0, lerp(-13, -20, f), 38 * f, 8.8 * f); fill(`rgb(${c})`); for (let n = 0; n < 3; n++) { const q = (now * 0.22 + n / 3) % 1; ell(0, -20, 38 * q, 8.8 * q); ink('232,242,255', 0.75 * (1 - q), 0.9 * w); } g.restore(); }
  });
  /** 搭着的长毛巾：素的亚麻布，(x, y) 是搭着的那条边的中间 */
  const towel = (x, y, k, now = 0, h = 56) => at(x, y, 0, () => { g.scale(k, k); const q = Math.sin(now * 1.1) * 1.2; shape([[-17, 0], [-19, h * 0.5, -17 + q, h], [0, h + 3, 17 + q, h], [19, h * 0.5, 17, 0], [0, -4, -17, 0]]); g.closePath(); fill('#cfc6b0'); ink('255,248,230', 1, 1.3); for (const e of [-8, 1, 9]) { shape([[e, 0], [e - 3, h * 0.5, e + q, h]]); ink('130,118,104', 0.5, 0.9); } seg(-17 + q, h - 4, 17 + q, h - 4, '130,118,104', 0.6, 0.9); });
  /** 挂着的外衣：一大块没染的羊毛长布，(x, y) 是横杆的中间 */
  const robe = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-34, 0], [-37, 46, -33, 84], [0, 90, 33, 84], [37, 46, 34, 0]]); g.closePath(); fill('#7a6a56'); ink('240,222,190', 1, 1.5); for (const e of [-24, 24]) seg(e, 2, e * 0.97, 85, '92,66,48', 0.9, 2.4); for (const e of [-8, 2, 10]) { shape([[e, 4], [e - 4, 46, e + 1, 86]]); ink('236,196,170', 0.35, 1); } }));
  const cushion = (x, y) => { ell(x, y + 7, 15, 5); fill('#5a3a48'); ink('220,170,150', 0.8, 0.9); };
  const upper = (now, { food = 1, lamps = 1 } = {}) => {
    room(now, { FY: 134, win: 300, view: () => sky(1) }); for (const x of [36, 364]) { seg(x, 190, x, 142, WOOD, 1, 3); seg(x - 9, 191, x + 9, 191, WOOD, 1, 3); lamp(x, 137, now, lamps, 1.1); } haze(200, 170, 250, 95, 0.7 * lamps); for (const [x, y] of SEAT) cushion(x, y); cushion(200, 146);
    for (const e of [96, 304]) box(e - 3, 200, 6, 11, '#4a3826', WOOD, 1, 1); quad([[104, 160], [296, 160], [326, 200], [74, 200]], '#4a3a30', GOLD, 1, 1.5); for (const q of [170, 184]) { const w = ((q - 160) / 40) * 30; seg(104 - w, q, 296 + w, q, WOOD, 0.35, 0.8); } quad([[74, 200], [326, 200], [326, 207], [74, 207]], '#382a24', GOLD, 0.9, 1.1);
    if (food) { for (const [a, b] of [[126, 186], [130, 182]]) S.flat(a, b, 15); S.flat(272, 186, 14); S.bowl(200, 188, 0.8, 0.9, '150,96,62'); S.cup(164, 194, 0.4); S.cup(238, 194, 0.4); S.cup(300, 194, 0.38); S.cup(100, 196, 0.38); jar(180, 172, 0.01, 0); }
  };
  const judas = (x, y, now, m = 1, r = 5, a = 1) => { if (m >= 3) { S.shade(x, y - 7, 0.62 * (r / 5), now, a); } light(x, y, r, JUDAS, a); };
  const crew = (now, { a = 1, r = 5, warm = 0, judas: jm = 1, shake = 0, lean = 0 } = {}) => SEAT.forEach(([x0, y0], n) => { const x = n ? x0 : lerp(x0, 173, lean), y = n ? y0 : lerp(y0, 157, lean); const X = x + Math.sin(now * 7 + n * 2) * shake, w = typeof warm === 'function' ? warm(n) : warm; if (w > 0.01) haze(x, y, 34 * w, 24 * w, w); if (n === 1) { if (jm) judas(X, y, now, jm, r, a); } else { one(X, y, n === 2 ? JOHN : LAMP, n === 2 ? r * 1.14 : r, a, now); if (n === 0) ring(X, y, r * 1.9, LAMP, 0.7 * a, 1.1); } });
  return { ...S, arc, basin, crew, cushion, friend, high, judas, robe, towel, upper };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('就爱他们到底', 'loved', 7),
  b('把交出耶稣的念头', 'thought', 7),
  b('一切都交在他手里', 'hands', 8),
  b('拿一条毛巾束在腰上', 'towel', 6.5),
  b('他把水倒进盆里', 'wash', 8),
  b('你洗我的脚吗', 'peter', 6, { near: 1 }),
  b('以后会明白', 'peter', 6.5, { near: 1, calm: 1 }),
  b('你永远不可以', 'peter', 5, { near: 1, back: 1 }),
  b('你就和我没有份了', 'peter', 6, { near: 1, back: 1, cut: 1 }),
  b('连手和头也洗吧', 'peter', 6.5, { near: 1, in: 1 }),
  b('洗过澡的人', 'clean', 7, { up: 1 }),
  b('他知道谁要把他交出去', 'clean', 6, { up: 1, z: 1 }),
  b('穿上外衣，又坐下来', 'again', 7),
  b('你们也应当彼此洗脚', 'each', 8),
  b('奴仆不比主人大', 'slave', 7.5),
  b('抬起脚跟踢我', 'heel', 7.5),
  b('我就先告诉你们', 'before', 7),
  b('谁接待他所派的人', 'receive', 7.5),
  b('你们当中有一个人要把我交出去', 'table', 6, { shake: 1 }),
  b('门徒互相看着', 'table', 6, { look: 1 }),
  b('向他点头示意', 'table', 6, { nod: 1, z: 1 }),
  b('靠到耶稣胸前', 'table', 5.5, { lean: 1, z: 1 }),
  b('我蘸一小块饼递给谁', 'dip', 6, { dip: 1 }),
  b('递给了加略人西门的儿子犹大', 'dip', 6, { dip: 1, give: 1, z: 1 }),
  b('撒旦就进了他里面', 'dip', 6.5, { dip: 1, give: 1, sat: 1 }),
  b('犹大管着钱袋', 'guess', 7.5),
  b('立刻就出去了', 'out', 6.5),
  b('那时是夜里', 'night', 8),
  b('现在人子得了荣耀', 'glory', 7),
  b('我和你们在一起的时候不多了', 'cannot', 7),
  b('你们要彼此相爱', 'love', 8),
  b('知道你们是我的门徒', 'known', 7),
  b('你到哪里去', 'where', 6.5, { go: 1 }),
  b('以后却会跟我去', 'where', 7, { go: 1, later: 1 }),
  b('我愿意为你舍弃我的性命', 'life', 6.5),
  b('你要三次不认我', 'rooster', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { peter: { near: 0, calm: 0, back: 0, cut: 0, in: 0 }, clean: { up: 0, z: 0 }, table: { shake: 0, look: 0, nod: 0, lean: 0, z: 0 }, dip: { dip: 0, give: 0, sat: 0, z: 0 }, where: { go: 0, later: 0 } });

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const T = talk(K), { arc, basin, bowl, box, coin, crew, curve, day, fade, far, flat, folk, friend, glow, ground, haze, high, house, jesus, judas, lamp, lake, loaf, mat, olive, one, prints, quad, rings, road, robe, room, rooster, say, scroll, shade, shape, sheep, towel, tufts, upper, village, zoom } = T;
  /** 屋里的矮墙角：洗脚这几幕的背景 */
  const chamber = (now) => { room(now, { FY: 176 }); for (const x of [-250, 24, 376, 640]) { shape([[x - 12, 124], [x - 13, 106, x, 103], [x + 13, 106, x + 12, 124]]); g.closePath(); fill('#141c34'); ink(STONE, 0.8, 1.2); lamp(x - 2, 120, now, 1, 0.9); } haze(200, 190, 280, 90, 0.7); };
  /** 甩出来、滴下来的水 */
  const drops = (x, y, now, n, w, h, a = 1) => { for (let m = 0; m < n; m++) { const [p, q] = RND[m + 40], u = (now * 0.8 + p) % 1; ell(x + (q - 0.5) * w, y + u * u * h, 1.7, 2.8); fill(`rgba(170,212,252,${a * (1 - u * 0.5)})`); } };

  return {
    loved({ s, now }) {
      // 十二个座位，他的光一个一个照过去，一个也不漏，连犹大也在内
      upper(now); high(0.5 * ramp(s, 0, 2)); const q = s / 6; for (let n = 0; n < 12; n++) { const [x, y] = SEAT[n], k = ramp(q, n * 0.06, n * 0.06 + 0.2); if (k > 0 && k < 1) light(lerp(200, x, k), lerp(146, y, k) - Math.sin(k * Math.PI) * 16, 2.6, GOLD, 1); } crew(now, { warm: (n) => ramp(q, n * 0.06 + 0.14, n * 0.06 + 0.3), r: 5.2 }); jesus(200, 142, now, 9, 1, 3);
    },
    thought({ s, now }) {
      // 一粒红的念头从暗处飘过来，落进他里面；旁边的人都没有发觉
      zoom(1, 246, 160, 1.9); upper(now); g.fillStyle = 'rgba(6,8,20,0.4)'; g.fillRect(L * 2, -500, 3000, 1300); const k = ramp(s, 0.6, 4.4), P = curve([350, 100], [300, 96], [288, 128], [240, 146]), [x, y] = P(k); crew(now, { judas: 1 + ramp(s, 4.2, 5.6), r: 5.4 }); jesus(200, 142, now, 8); if (k < 1) { shade(352 - k * 40, 96, 0.5, now, 1 - k * 0.7); for (let n = 1; n < 9; n++) { const [a, c] = P(Math.max(0, k - n * 0.03)); light(a, c, 2 - n * 0.16, RED, 0.7 - n * 0.07); } light(x, y, 2.8, RED, 1); } else { haze(240, 146, 34, 26, 0.9, RED); } g.restore();
    },
    hands({ s, now }) {
      // 山、湖、村子、羊群，每一样都有一道光连到他那里；他从高处来，又要回高处去
      const k = ramp(s, 0.2, 3.4), w = ramp(s, 3.4, 7.2); sky(1); high(0.7 + 0.3 * w); lake(132, 172, now); ground(172, '#1b2742'); village(56, 186, 0.42, 0.8, now); village(348, 188, 0.42, 0.8, now, 3); olive(22, 236, 1, now); olive(380, 240, 1.1, now); sheep(80, 244, 0.6, 0); sheep(108, 252, 0.6, 1); sheep(310, 250, 0.6, 0.4); T.boat(262, 154, 0.32, now); const J = [200, 214];
      for (const [x, y] of [[56, 168], [348, 170], [22, 208], [380, 210], [92, 232], [310, 236], [262, 144], [132, 142]]) for (let n = 0; n < 16; n++) { const q = n / 16; if (q > k) break; ell(lerp(x, J[0], q), lerp(y, J[1], q) - Math.sin(q * Math.PI) * 10, 1.4, 1.4); fill(`rgba(${GOLD},${0.35 + 0.5 * Math.abs(Math.sin(now * 1.6 - n * 0.4))})`); }
      for (const [e, t0] of [[-1, 0], [1, 0.5]]) for (let n = 0; n < 22; n++) { const u = n / 22, q = cl(w * 2 - t0 * 2); if ((e < 0 ? u : 1 - u) > q) continue; ell(200 + e * 26 + Math.sin(u * 7 + e) * 4, lerp(2, 200, u), 2, 2.3); fill(`rgba(${HOLY},0.9)`); } haze(...J, 80, 50, 1); jesus(...J, now, 9.4, 1, 3);
    },
    towel({ s, now }) {
      // 外衣脱下来搭在横杆上；毛巾拿过来，搭在盆沿（不系在光上）
      const k = ramp(s, 0.4, 2.8), w = ramp(s, 2.8, 5.4); chamber(now); for (const x of [58, 150]) seg(x, 226, x, 88, WOOD, 1, 3.4); seg(48, 90, 160, 90, WOOD, 1, 3.6); robe(104, 92, 1.12, k); basin(330, 246, 0.8, 0.02, now); jar(372, 248, 46, 1); const x = lerp(200, 238, k), y = 192; haze(x, y, 120, 84, 0.9); light(x, y, 15, GOLD, 1); ring(x, y, 24, GOLD, 0.6, 1.2); ring(x, y, 32, GOLD, 0.35, 1.1);
      if (w > 0.01) { const q = Math.sin(w * Math.PI); fade(cl(w * 3), () => towel(lerp(150, 308, w), lerp(120, 236, w) - q * 26, lerp(0.9, 0.56, w), now, 46)); }
    },
    wash({ s, now }) {
      // 倒水，然后端着盆，在一盏一盏光前面停下来
      const pour = 1 - ramp(s, 1.6, 2.2), f = ramp(s, 0.1, 1.8), X = [66, 132, 198, 264, 330], t = cl((s - 2) / 5.6) * 4.6, i = Math.min(4, Math.floor(t)), e = i < 4 ? ramp(t - i, 0.62, 1) : 0, bx = lerp(X[i], X[Math.min(4, i + 1)], e); zoom(1, 198, 196, 1.08); chamber(now); mat(200, 236, 190); X.forEach((x, n) => { const k = ramp(t, n + 0.2, n + 0.7); haze(x, 184, 40 * k, 30 * k, k, HOLY); friend(n === 4 ? 0 : 1, x, 184, now, 6.4); if (k > 0) for (let m = 0; m < 2; m++) { ell(x, 214 + m * 2, (13 + m * 7) * k, (3 + m * 2) * k); ink('176,214,252', 0.8 - m * 0.3, 1.2); } });
      basin(bx, 244, 1.05, f, now); if (pour > 0.02) { at(bx + 40, 158, -2.05, () => jar(0, 22, 46, 1)); shape([[bx + 20, 166], [bx + 3, 170, bx + 1, 222]]); ink('150,196,244', pour, 4); } else if (e < 0.1) drops(bx, 192, now, 6, 26, 28); jesus(bx - 44, 258, now, 8.4, 1, 2); towel(bx + 26, 235, 0.42, now, 44); g.restore();
    },
    peter({ s, now, p, B }) {
      const inn = p.in, bx = 196, by = 246; zoom(1, lerp(194, 214, p.calm * (1 - p.back) * (1 - inn)), lerp(196, 206, p.calm * (1 - p.back) * (1 - inn)), lerp(1.32, 1.95, p.calm * (1 - p.back) * (1 - inn))); const px = lerp(lerp(280, 318, p.back * (1 - inn)), bx + 2, inn), py = lerp(lerp(186, 172, p.back * (1 - inn)), 176, inn); chamber(now); mat(230, 252, 150); haze(px, py, 70, 50, 0.7, JOHN); if (p.cut > 0.01) { const a = p.cut * (1 - inn); g.save(); const q = g.createLinearGradient(208, 0, 330, 0); q.addColorStop(0, 'rgba(4,6,16,0)'); q.addColorStop(0.45, `rgba(4,6,16,${0.94 * a})`); q.addColorStop(1, `rgba(4,6,16,${0.72 * a})`); g.fillStyle = q; g.fillRect(208, -400, 122, 1100); g.fillStyle = `rgba(4,6,16,${0.72 * a})`; g.fillRect(330, -400, 900, 1100); g.restore(); }
      basin(bx, by, 1.7, 1, now * lerp(1.6, 0.5, p.calm)); const jx = lerp(20, 104, p.near); jesus(jx, 190, now, 10.5, 1, 3); towel(bx - 46, by - 20, 0.6, now, 44); one(px, py, JOHN, 9, lerp(1, 0.55, p.cut * (1 - inn)), now);
      if (p.calm > 0.01 && inn < 0.1) { say(jx, 190, 0.05, now, GOLD, p.calm * (1 - p.back), 80, 18, 0.36); fade(p.calm * 0.8 * (1 - p.back), () => light(bx + 20, by - 35, 8, JOHN, 1)); } else if (!p.back && inn < 0.1) say(px, py, Math.PI - 0.05, now, JOHN, p.near, 60, 16, 0.4); if (p.back > 0.3 && p.cut < 0.2 && inn < 0.1) for (let n = 0; n < 4; n++) seg(270 + n * 9, 186 - n * 2, 276 + n * 9, 184 - n * 2, JOHN, 0.75 * p.back, 1.6);
      if (inn > 0.4) { for (let n = 0; n < 7; n++) { const e = (n - 3) * 7; shape([[px + e, py - 34], [px + e * 1.5, py - 10, px + e * 1.7, by - 40]]); ink('160,206,250', 0.55 * inn, 1.8); } drops(px, py - 40, now, 26, 74, 84, inn); at(px + 34, py - 44, -2.1, () => jar(0, 18, 40, inn)); } g.restore();
    },
    clean({ s, now, p }) {
      // 十二点光映在水里，一点一点都清清楚楚；只有一点的倒影是黑的
      const X = [32, 63, 96, 128, 160, 192, 224, 256, 288, 318, 346, 372], bad = 8; zoom(p.z, 288, 196, 2.3); sky(0.7); g.fillStyle = '#1d2643'; g.fillRect(L, -400, R - L, 574); for (let y = 44, m = 0; y < 174; y += 15, m++) { seg(L, y, R, y, STONE, 0.15, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, Math.min(174, y + 15), STONE, 0.12, 0.6); } T.pool(174, now, '#25477a', 0.35); haze(200, 150, 260, 80, 0.9); jesus(lerp(200, 262, p.z), lerp(96, 134, p.z), now, 10, 1, 3);
      X.forEach((x, n) => { const y = 158 + (n % 3) * 7, k = ramp(s, 0.3 + n * 0.3, 1.4 + n * 0.3) * p.up || p.z, m = 226 + (n % 3) * 5; if (n === bad) { light(x, y, 5.4, JUDAS, 1); fade(k, () => { T.shade(x, m, 0.55, now); }); } else { haze(x, y, 26 * k, 22 * k, k, HOLY); one(x, y, n === 5 ? JOHN : LAMP, 5.4, 1, now); for (let q = 0; q < 7; q++) { const w = (5.4 - Math.abs(q - 3) * 1.1) * (0.8 + 0.2 * Math.sin(now * 2 + q + n)); seg(x - w, m - 10 + q * 3.4, x + w, m - 10 + q * 3.4, n === 5 ? JOHN : LAMP, 0.9 * k, 1.8); } } }); g.restore();
    },
    again({ s, now }) {
      // 盆和湿毛巾放到一边，他回到桌边坐下
      const k = ramp(s, 0.6, 5); upper(now); crew(now, { warm: 0.7 }); basin(40, 252, 0.9, 0.9, now); towel(92, 238, 0.5, now, 40); const P = curve([66, 224], [30, 180], [20, 130], [200, 138]), [x, y] = P(k); prints(P, k, GOLD, 1, 0.08); jesus(x, y, now, 9, 1, 3); say(200, 142, Math.PI / 2, now, GOLD, ramp(s, 5, 6.4), 52, 18, 0.9);
    },
    each({ s, now }) {
      // 他先端着盆到第一个人面前；那个人端给下一个，一个接一个，围成一圈
      zoom(1, 200, 188, 1.2); chamber(now); const N = 8, Q = Array.from({ length: N }, (_, n) => { const t = -Math.PI / 2 + ((n + 0.5) / N) * TAU; return [200 + Math.cos(t) * 142, 190 + Math.sin(t) * 46]; }); haze(200, 190, 220, 90, 0.8); Q.map((q, n) => [q, n]).sort((a, c) => a[0][1] - c[0][1]).forEach(([[x, y], n]) => { const k = ramp(s, 1 + n * 0.72, 1.9 + n * 0.72), [u, v] = Q[(n + 1) % N], bx = lerp(x, (x + u) / 2, k), by = lerp(y, (y + v) / 2, k) + 15; if (k > 0.02) fade(k, () => basin(bx, by, 0.5, 1, now)); haze(x, y, 34 * k, 26 * k, k); one(x, y, n === 3 ? JOHN : LAMP, 6.2, 1, now); if (k > 0.5) for (let m = 0; m < 3; m++) { const q = (now * 0.6 + m / 3 + n * 0.2) % 1; ell(lerp(u, bx, 0.6) + (m - 1) * 4, by - 18 + q * 10, 1.4, 2.2); fill(`rgba(170,212,252,${1 - q})`); } }); jesus(200, 186, now, 10, 1, 3); const a = ramp(s, 0, 1); fade(a, () => basin(200, 222, 0.62, 1, now)); fade(a, () => towel(216, 214, 0.32, now, 40)); g.restore();
    },
    slave({ s, now }) {
      // 左：主人坐着，奴仆端着罐子站在下面；右：派人的站在门口，被派的拿着书信上路
      const k = ramp(s, 0.6, 6.4); zoom(1, 200, 196, 1.12); day(0.35); far(140, 0.8); ground(148, '#20284a'); tufts(160, 100, now, 40); box(24, 178, 74, 12, '#4a5170', STONE, 1, 1.2); box(14, 190, 94, 12, '#39425f', STONE, 1, 1.2); haze(60, 160, 60, 50, 0.6); one(60, 164, LAMP, 9.4, 1, now); T.seat(60, 180, 0.8, '#4a4a56', STONE); one(60, 158, LAMP, 9, 1, now); const sx = lerp(150, 122, ramp(s, 0.4, 2.4)); one(sx, 222, LAMP, 5, 1, now); jar(sx - 20, 236, 36, 1); say(60, 164, 0.7, now, LAMP, 1, 34, 14, 0.4); house(246, 200, 1, now, { stair: 0 }); one(246, 190, LAMP, 9, 1, now); const P = curve([252, 214], [286, 250], [330, 226], [380, 190]); road(P, 20, 8); const [x, y] = P(k); prints(P, k, LAMP, 0.9, 0.08); one(x, y - 7, LAMP, lerp(5.2, 4.2, k), 1, now); T.rolled(x + 14, y - 4, 0.8, 0.2); say(238, 190, 0.5, now, LAMP, 1, 40, 14, 0.4); g.restore();
    },
    heel({ s, now }) {
      // 经上的话写在书卷里；同一张席上，一点光从他的饼里拿了一块，转身就走，扬起一路的土
      const k = ramp(s, 0.6, 2.4), w = ramp(s, 2.8, 6.8); sky(0.9); ground(150, '#242743'); scroll(82, 104, 112, 58, 1, 1, 3); haze(82, 104, 110, 60, 0.6); mat(150, 230, 92); jesus(116, 196, now, 10, 1, 3); flat(150, 222, 24); if (k > 0.1) { shape([[158, 212], [178, 214, 180, 226], [166, 224, 158, 212]]); g.closePath(); fill('#3a2e2c'); } const x = w > 0 ? lerp(196, 344, w) : lerp(230, 196, k), y = lerp(216, 206, w); if (k > 0.9) at(x + 9, y + 5, 0.3, () => { shape([[-7, -4], [3, -7, 8, 1], [2, 7, -6, 5]]); g.closePath(); fill('#d9b880'); ink('255,238,200', 1, 1); });
      for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 55], q = cl(w * 1.5 - a * 0.4), px = lerp(212, 330, a); if (px > x) continue; const u = 1 - Math.exp(-q * 3); ell(px - u * 46 * d, 226 - Math.sin(Math.PI * u * 0.62) * 34 * c, 4 + 5 * u * d, 3 + 4 * u * d); fill(`rgba(190,164,140,${0.42 * (1 - u * 0.4) * cl(w * 4)})`); } prints((q) => [lerp(206, x - 6, q), 232], w > 0.05 ? 1 : 0, LAMP, 1.2, 0.12); judas(x, y, now, 2, 6.4);
    },
    before({ s, now }) {
      // 事情还远远地藏在夜里；他的光先照到那里，让他们看见
      const k = ramp(s, 0.6, 5.6), P = curve([70, 262], [150, 220], [230, 240], [330, 158]); sky(0.8); far(142, 0.7); ground(148, '#161e39'); tufts(160, 100, now, 40); road(P, 34, 6); for (let n = 0; n < 9; n++) { const [a] = RND[n + 5], r = 84 + a * 30; haze(326 + (n % 3 - 1) * 46 + Math.sin(now * 0.4 + n) * 4 + k * (n % 3 - 1) * 60, 142 + Math.floor(n / 3) * 26 - k * 20, r, r * 0.56, 2 * (1 - k), '5,8,20'); }
      for (let n = 0; n < 30; n++) { const q = n / 30; if (q > k) break; const [x, y] = P(0.24 + q * 0.72); haze(x, y - 4, 26 * (1 - q * 0.4), 14, 0.6); } fade(k, () => { haze(326, 150, 60, 44, 1, RED); shade(330, 150, 0.7, now); for (const [x, y] of [[306, 166], [350, 168], [322, 174]]) light(x, y, 3, RED, 1); }); arc(82, 226, 62, 26, 7, 0.4, 1.4).forEach(([x, y], n) => friend(n, x - 14, y, now, 5)); jesus(132, 208, now, 9.6, 1, 3); say(132, 208, -0.24, now, GOLD, 1, 70, 16, 0.32);
    },
    receive({ s, now }) {
      // 开门让一个被派来的人进屋：进来的是他；再看，是那片更大的光
      const k = ramp(s, 0.2, 2.8), w = ramp(s, 2.8, 4.6), u = ramp(s, 4.6, 7); sky(1); high(0.9 * u, 200, 0); far(150, 0.7); ground(158, '#1a2342'); village(20, 166, 0.4, 0.4, now); village(394, 168, 0.4, 0.4, now, 2); haze(200, 170, 250 * u, 130 * u, 1.2 * u, HOLY); house(200, 236, 1.9, now, { stair: 0, lit: 0.35 + 0.65 * Math.max(w, u) }); const P = curve([20, 262], [80, 266], [150, 262], [200, 220]), [x, y] = P(k); prints(P, k, LAMP, 1.1, 0.08); one(238, 226, LAMP, 5.4, 1, now); light(x, y, 6.6, LAMP, 1 - w); light(x, y, lerp(6.6, 9, w), GOLD, w); rings(x, y, w, GOLD, 3, 15, now); haze(x, y, 90 * w, 60 * w, w);
    },
    table({ s, now, p, B }) {
      zoom(Math.max(p.z, p.shake), lerp(176, 200, p.shake) + 10 * p.lean, lerp(168, 152, p.shake) - 14 * p.lean, lerp(1.75, 2.3, p.shake) + 1.35 * p.lean); upper(now); if (p.shake > 0.02) { g.fillStyle = `rgba(6,8,20,${0.55 * p.shake})`; g.fillRect(L * 2, -500, 3000, 1300); } const pick = p.look; crew(now, { r: 5.2, judas: 2, shake: 1.4 * p.shake, lean: p.lean }); if (pick > 0.01) for (let n = 0; n < 12; n++) { const [x, y] = SEAT[n], [u, v] = SEAT[(n * 5 + 3 + Math.floor(now * 0.4)) % 12], q = Math.abs(Math.sin(now * 1.3 + n * 1.7)); say(x, y, Math.atan2(v - y, u - x), now + n * 0.6, n === 2 ? JOHN : LAMP, pick * (0.35 + 0.65 * q), 26, 9, 0.5); }
      const sh = p.shake; jesus(200 + Math.sin(now * 9) * 1.3 * sh, 142, now, 9, 1, sh > 0.3 ? 0 : 3); if (sh > 0.02) for (let m = 0; m < 4; m++) { g.beginPath(); for (let q = 0; q <= 40; q++) { const t = (q / 40) * TAU, r = 16 + m * 8 + Math.sin(t * 3 + now * 6 + m) * (0.8 + m * 0.3); g.lineTo(200 + Math.cos(t) * r, 142 + Math.sin(t) * r); } ink(GOLD, sh * (0.85 - m * 0.18), 1.3); } haze(200, 142, 60, 44, sh * (0.6 + 0.4 * Math.sin(now * 9)));
      if (p.nod > 0.01) { const [x, y] = SEAT[2], h = Math.abs(Math.sin(now * 2.4)) * 5 * p.nod; one(x, y - h, JOHN, 6.6, p.nod, now); for (let n = 0; n < 9; n++) { const q = ((now * 0.35 + n / 9) % 1); ell(lerp(x + 6, SEAT[0][0] - 8, q), lerp(y - 8, SEAT[0][1] + 6, q) - Math.sin(q * Math.PI) * 26, 1.7, 1.7); fill(`rgba(${JOHN},${p.nod * Math.sin(q * Math.PI)})`); } } if (p.lean > 0.01) { haze(184, 148, 50, 36, p.lean); say(173, 157, -0.4, now, LAMP, p.lean, 14, 6, 0.7); } g.restore();
    },
    dip({ s, now, p, B }) {
      // 近看：一碗蘸汁，一小块饼，递过去
      push(p.z, 222, 164, 1.5); room(now, { FY: 150 }); lamp(52, 122, now, 1, 1); haze(200, 190, 280, 120, 0.8); g.fillStyle = '#4a3428'; g.fillRect(L, 196, R - L, 400); seg(L, 196, R, 196, WOOD, 1, 2.4); for (let n = 1; n < 6; n++) seg(L, 196 + n * 14, R, 196 + n * 14, WOOD, 0.25, 0.8); flat(60, 222, 34); bowl(176, 246, 2.5, 0.96, '156,88,58'); const G = p.give, d = B.p.give ? 1 : ramp(s, 0.6, 2.6), up = B.p.give ? 1 : ramp(s, 3, 4.6), x0 = lerp(100, 176, d), y0 = lerp(176, 210, d) - up * 40, x = lerp(x0, 288, G), y = lerp(y0, 172, G) - Math.sin(G * Math.PI) * 18; jesus(lerp(74, 116, B.p.give ? 1 : d), 146, now, 11, 1, 3); const sat = p.sat; if (sat > 0.01) { shade(328, 138, 1.5 * sat, now, sat); haze(320, 150, 120 * sat, 90 * sat, 0.8 * sat, RED); } judas(322, 152, now, 2, 10);
      for (const [a, c, n] of [[236, 142, 0], [16, 156, 1], [380, 172, 1]]) friend(n ? 1 : 1, a, c, now, 5.4, 0.8); fade(1 - sat, () => at(x, y, 0.2 + G * 0.3, () => { shape([[-15, -8], [-2, -14, 13, -7], [18, 2, 9, 10], [-6, 13, -15, 6], [-20, 0, -15, -8]]); g.closePath(); fill('#d9b880'); ink('255,238,200', 1, 1.5); for (const [a, c] of [[-6, -4], [4, 3], [7, -4]]) { ell(a, c, 2, 1.5); fill('rgba(140,88,44,0.8)'); } if (up > 0.02) { shape([[-14, 5], [-4, 3, 8, 6], [12, 6], [2, 14, -10, 11], [-16, 8, -14, 5]]); g.closePath(); fill('rgb(156,72,48)'); } })); if (up > 0.5 && G < 0.3) for (let n = 0; n < 2; n++) { const q = (now * 0.6 + n / 2) % 1; ell(x0 - 2, y0 + 14 + q * 22, 2, 3); fill(`rgba(156,72,48,${1 - q * 0.5})`); }
      if (sat > 0.3) say(116, 146, 0, now, GOLD, sat, 90, 20, 0.28);
    },
    guess({ s, now }) {
      // 钱袋在中间；有人猜是去买过节的东西，有人猜是去给穷人
      const k = ramp(s, 0.6, 3), w = ramp(s, 3, 5.6); sky(0.8); ground(196, '#20243f'); T.purse(200, 236, 1.7, 1); haze(200, 220, 70, 46, 0.8); haze(92, 120, 120 * k, 84 * k, 0.9 * k); haze(308, 120, 120 * w, 84 * w, 0.9 * w);
      fade(k, () => { quad([[34, 130], [150, 130], [160, 148], [24, 148]], '#5a4230', WOOD, 1, 1.4); for (const e of [34, 150]) seg(e, 148, e, 157, WOOD, 1, 3); flat(52, 128, 15); flat(56, 122, 15); jar(88, 142, 34, 1); shape([[104, 132], [106, 143, 116, 143], [127, 143, 129, 132]]); g.closePath(); fill('#5a4434'); ink(CLAY, 1, 1.1); for (let n = 0; n < 7; n++) { shape([[116, 135], [104 + n * 4, 126, 105 + n * 4, 119 + (n % 3) * 2]]); ink('150,206,140', 1, 1.6); } sheep(126, 190, 0.62, 0); }); fade(w, () => { for (const [x, y] of [[268, 150], [300, 160], [336, 150]]) { one(x, y - 14, '150,166,206', 5, 1, now); bowl(x, y + 10, 0.62, 0); } for (let n = 0; n < 4; n++) { const q = cl(w * 1.4 - n * 0.12); coin(lerp(296, 268 + n * 22, q), lerp(92, n === 1 ? 160 : 150, q), 5); } });
      for (const [x, y, m] of [[60, 246, 0], [108, 234, 1], [292, 234, 1], [342, 246, 0]]) { friend(1, x, y, now, 5.6); say(x, y, x < 200 ? -1.5 : -1.65, now + m, LAMP, x < 200 ? k : w, 34, 11, 0.4); }
    },
    out({ s, now }) {
      // 门开着，外面漆黑；他穿过门出去
      const t = ramp(s, 0.8, 5), w = ramp(s, 5, 6.4); room(now, { FY: 196 }); haze(110, 170, 240, 120, 0.9); lamp(40, 132, now, 1, 1.1); seg(26, 138, 62, 138, WOOD, 1, 3); box(272, 70, 78, 126, '#02040b', STONE, 1, 2.4); box(262, 58, 98, 12, '#5a4430', WOOD, 1, 1.6); quad([[272, 70], [238, 60], [238, 214], [272, 196]], '#5a4430', WOOD, 1, 1.6); for (const q of [0.33, 0.66]) seg(272 - 34 * q, 70 - 10 * q, 272 - 34 * q, 196 + 18 * q, WOOD, 0.8, 1); quad([[272, 196], [350, 196], [372, 236], [262, 236]], 'rgba(4,6,14,0.6)'); quad([[36, 206], [170, 206], [186, 232], [18, 232]], '#4a3a30', GOLD, 1, 1.4); flat(76, 218, 15); T.cup(136, 226, 0.45); bowl(106, 226, 0.7, 0.9, '156,88,58'); for (const [x, y, n] of [[30, 196, 1], [58, 190, 1], [140, 190, 0], [170, 198, 1], [30, 244, 1], [172, 244, 1]]) friend(n, x, y, now, 5); jesus(98, 186, now, 9.4, 1, 3); const P = curve([206, 226], [250, 250], [306, 232], [312, 176]), [x, y] = P(t); prints(P, t, RED, 1.1, 0.09); judas(x, y - 5, now, 3, lerp(6.4, 5, t), 1 - w * 0.75);
    },
    night({ s, now }) {
      // 停住：一片黑，很远的一扇小窗亮着；出去的那一点红，走着走着就看不见了
      const t = ramp(s, 0, 5.4), w = ramp(s, 3.6, 6.8); sky(0.35); g.fillStyle = '#04060f'; g.globalAlpha = 0.62; g.fillRect(L, -400, R - L, 1100); g.globalAlpha = 1; const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, 196 - 16 * Math.sin(x * 0.012 + 1) - 6 * Math.sin(x * 0.031)]); path([...pts, [R, 700], [L, 700]]); g.closePath(); fill('#060914'); path(pts); ink(PALE, 0.35, 1); for (let n = 1; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * 11])); ink(PALE, 0.09, 0.7); }
      box(60, 146, 62, 44, '#0c1226', PALE, 0.5, 1.1); box(74, 118, 46, 28, '#0c1226', PALE, 0.5, 1.1); box(90, 126, 12, 12, 'rgba(255,214,130,0.95)', GOLD, 1, 1); haze(96, 132, 50, 36, 0.9); const P = curve([112, 198], [180, 236], [250, 222], [330, 238]); for (let q = 0.04, n = 0; q < t; q += 0.06, n++) { const [x, y] = P(q); ell(x, y + (n % 2 ? 3 : -1), 2.6, 1.5); fill(`rgba(150,96,104,${0.55 * (1 - q * 0.8)})`); } const [x, y] = P(t); light(x, y - 6, lerp(5, 3, t), JUDAS, (1 - w) * 0.95);
    },
    glory({ s, now }) {
      // 门关上了。他亮起来，高处的光也亮起来，两边互相照着
      const k = ramp(s, 0.4, 5.6); sky(1); high(0.35 + 0.75 * k); ground(222, '#161f3b'); haze(200, 168, lerp(80, 300, k), lerp(50, 150, k), 1.2); glow(200, 158, 0.72 * k, now, 140); for (let n = 0; n < 26; n++) { const up = n % 2, q = (now * 0.2 + n / 26) % 1, y = up ? lerp(146, 0, q) : lerp(0, 146, q); ell(200 + (up ? 1 : -1) * (9 + (n % 5) * 5), y, 1.8, 2.6); fill(`rgba(${up ? GOLD : HOLY},${k * Math.sin(q * Math.PI)})`); } jesus(200, 158, now, lerp(8, 13, k), 1, 3); arc(200, 214, 160, 34, 11).forEach(([x, y], n) => { haze(x, y, 26 * k, 18 * k, 0.8 * k); friend(n === 3 ? 0 : 1, x, y, now, 5.2); });
    },
    cannot({ s, now }) {
      // 他走的那条路往高处去；他们跟到路口就停下了
      const k = ramp(s, 0.4, 6.4), P = curve([150, 236], [260, 224], [210, 120], [318, 34]); sky(1); high(0.75, 330, 6); shape([[L, 210], [60, 206, 140, 224], [220, 200, 250, 150], [276, 90, 318, 34], [420, 60, 560, 130], [R, 180], [R, 700], [L, 700]]); g.closePath(); fill('#1a2442'); ink(STONE, 0.7, 1.2); for (let n = 0; n < 8; n++) { shape([[262 + n * 22, 128 + (n % 3) * 14], [270 + n * 24, 158 + n * 3, 258 + n * 28, 200]]); ink(STONE, 0.22, 0.9); } road(P, 26, 5); const t = lerp(0.12, 0.9, k), [x, y] = P(t); prints(P, t, GOLD, 1, 0.045); haze(x, y, 60, 44, 1); jesus(x, y - 6, now, lerp(10, 6, k)); const w = ramp(s, 1.4, 4.4); arc(66, 226, 58, 26, 11, 0, 1.82).forEach(([a, c], n) => friend(n === 4 ? 0 : 1, a + w * 30, c, now, 5)); 
    },
    love({ s, now }) {
      // 他的光先给了每一个人；然后他们一个一个转过去，把这光给旁边的人
      sky(0.9); ground(140, '#1a2140', 0.5); const N = 10, P = Array.from({ length: N }, (_, n) => { const t = (n / N) * TAU - 1.3; return [200 + Math.cos(t) * 146, 178 + Math.sin(t) * 58]; }), a = ramp(s, 0.4, 3), c = ramp(s, 3.4, 7.2); haze(200, 178, 230, 110, 0.8); P.forEach(([x, y], n) => { const k = cl(a * 2 - n / N), [u, v] = P[(n + 1) % N], q = cl(c * 2 - n / N); if (k > 0 && k < 1) light(lerp(200, x, k), lerp(172, y, k), 3, GOLD, 1); if (q > 0) for (let m = 0; m < 7; m++) { const e = (now * 0.3 + m / 7) % 1, w = Math.sin(e * Math.PI); haze(lerp(x, u, e), lerp(y, v, e) - w * 9, 12, 8, 0.9 * q * w); ell(lerp(x, u, e), lerp(y, v, e) - w * 9, 2, 2); fill(`rgba(${GOLD},${q * w})`); } haze(x, y, 40 * k, 30 * k, k); one(x, y, n === 2 ? JOHN : LAMP, 6, 1 - k * 0.45, now); light(x, y, 3.8, HOLY, k); }); jesus(200, 172, now, 11, 1, 3);
    },
    known({ s, now }) {
      // 山上那间屋里的光，山下的人都抬头看见了
      const k = ramp(s, 0.6, 5.6); sky(1); far(150, 0.7); shape([[L, 206], [60, 200, 120, 160], [160, 118, 208, 116], [262, 118, 300, 164], [360, 202, R, 206], [R, 700], [L, 700]]); g.closePath(); fill('#18223f'); ink(STONE, 0.7, 1.2); haze(206, 90, 280 * k + 60, 130 * k + 40, 1.2 * k + 0.2); house(206, 122, 1.05, now, { stair: 0, up: 1 }); arc(206, 128, 44, 12, 10, 0, 1).forEach(([x, y], n) => { haze(x, y, 20, 14, k); friend(n === 4 ? 0 : 1, x, y, now, 3.8); }); village(-40, 216, 0.5, 0.35, now); village(430, 218, 0.5, 0.35, now, 3); for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 60], x = -60 + a * 520, y = 212 + c * 44, q = ramp(s, 1 + c * 3, 2.4 + c * 3); folk(x + (1 - q) * (n % 2 ? 26 : -26), y, 1, 3 + d); if (q > 0.4) { const t = Math.atan2(118 - y, 206 - x); seg(x + Math.cos(t) * 7, y + Math.sin(t) * 7, x + Math.cos(t) * 13, y + Math.sin(t) * 13, GOLD, 0.8 * q, 1.2); } haze(x, y, 14 * q, 9 * q, 0.7 * q); }
    },
    where({ s, now, p, B }) {
      // 彼得站在路口望着他走远；以后，同一条路上会有橙色的脚印
      const l = p.later, P = curve([90, 240], [190, 262], [200, 170], [330, 152]); day(lerp(0.05, 0.6, l)); high(0.45, 350, 40); far(146, 0.8); ground(152, '#1d2643'); tufts(166, 100, now, 40); house(34, 214, 1.15, now, { stair: 0 }); road(P, 28, 7); olive(300, 236, 1.2, now); const t = B.p.later ? 0.98 : lerp(0.2, 0.92, ramp(s, 0.2, 6)), [x, y] = P(t); prints(P, t, GOLD, 1, 0.05); jesus(x, y - 6, now, lerp(9, 5.4, t), 1 - l * 0.7); const w = B.p.later ? ramp(s, 1.6, 6.4) * 0.84 : 0, [u, v] = P(0.06 + w); if (w > 0) prints((q) => { const [a, c] = P(q * (0.06 + w)); return [a, c + 5]; }, 1, JOHN, 1.1, 0.07); one(u, v - 6, JOHN, lerp(7.6, 5, w), 1, now); if (!B.p.later) say(u, v - 6, -0.3, now, JOHN, 1, 60, 14, 0.4);
    },
    life({ s, now }) {
      // 彼得一步跨到他前面，挡在一片红光跟前
      const k = ramp(s, 0.8, 3.2), w = ramp(s, 2.6, 5.4); sky(0.8); ground(170, '#1a2040'); haze(360, 180, 200, 130, 0.9, RED); for (let n = 0; n < 15; n++) { const [a, c, d] = RND[n + 22]; light(300 + a * 130 - k * 14, 176 + c * 76, 4 + d * 2, RED, 0.95); } jesus(110, 206, now, 10, 1, 3); const x = lerp(66, 206, k), y = lerp(238, 210, k) - Math.sin(k * Math.PI) * 18; haze(x, y, 60 + 60 * w, 50 + 34 * w, 1.1, JOHN); rings(x, y, w, JOHN, 3, 18, now); one(x, y, JOHN, lerp(7, 11, w), 1, now); prints((q) => [lerp(70, x - 8, q), lerp(250, 230, q)], k > 0.1 ? 1 : 0, JOHN, 1, 0.14);
    },
    rooster({ s, now }) {
      // 天还没有亮，公鸡缩在墙头睡着；墙下的橙光一次比一次暗，一次比一次远
      sky(0.9); haze(330, 176, 220, 60, 0.45, '206,150,110'); far(168, 0.7); ground(172, '#141d38'); box(196, 112, 900, 72, '#26304e', STONE, 0.95, 1.4); for (let y = 123, m = 0; y < 184; y += 12, m++) { seg(196, y, R, y, STONE, 0.2, 0.6); for (let x = 196 + (m % 2) * 15; x < R; x += 30) seg(x, y, x, Math.min(184, y + 12), STONE, 0.15, 0.6); } box(190, 105, 900, 8, '#39425f', STONE, 1, 1.2); rooster(276, 105, 1.5, 0.03 + 0.02 * Math.sin(now * 1.3), now); jesus(56, 200, now, 10, 1, 3); const t = cl((s - 0.8) / 5.8) * 3, i = Math.min(2, Math.floor(t)), e = ramp(t - i, 0, 0.72), X = [104, 178, 252, 326]; for (let n = 0; n < 3; n++) { const on = ramp(t, n, n + 0.4); g.setLineDash([3, 3]); ring(X[n], 226, 10, JOHN, on, 1.5); g.setLineDash([]); } one(lerp(X[i], X[i + 1], e), 226, JOHN, lerp(7.6, 4.4, t / 3), lerp(1, 0.4, t / 3), now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
