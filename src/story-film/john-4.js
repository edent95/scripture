// 《约翰福音》第 4 章故事版的画面：中午的雅各井、打水的撒玛利亚女人、活水、发白的庄稼、大臣的儿子。
// 光的说法照第 1 章：耶稣 金，撒玛利亚女人 橙 WOMAN（比众人大一点），撒玛利亚人 浅橙 SAM，门徒 稍大的蓝白，大臣 紫（不戴冠），他的儿子 小的浅蓝，奴仆 蓝白。
// 雅各井：地上一圈矮石头，井身很深（剖开看得见水面）；打水用皮桶和绳子，没有轱辘和木架。布景从 john-1.js 的 johnProps(K) 拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, PHAR, RND, STONE, WOOD, johnProps } from './john-1.js';

const WOMAN = '240,160,92', SAM = '244,192,140', CHIEF = '178,132,232', BOY = '170,206,248', LEAF = '150,206,186', CLAY = '236,176,120';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('就离开犹太，又回加利利去', 'leave', 6.5),
  b('他必须经过撒玛利亚', 'samaria', 7),
  b('就这样坐在井边', 'noon', 7),
  b('有一个撒玛利亚女人来打水', 'comes', 7),
  b('「请给我水喝。」', 'ask', 6),
  b('怎么向我一个撒玛利亚女人要水喝呢', 'apart', 6.5),
  b('他也早就给了你活水', 'living', 7),
  b('你没有打水的器具，井又深', 'deep', 7.5),
  b('把这口井留给我们', 'jacob', 7),
  b('凡是喝这水的，还会再渴', 'thirst', 8),
  b('要在他里面成为泉源', 'spring', 7.5),
  b('也不用再到这里来打水', 'path', 7),
  b('你有过五个丈夫', 'five', 7),
  b('我们的祖先在这座山上敬拜', 'mounts', 7),
  b('既不在这座山上，也不在耶路撒冷', 'neither', 7),
  b('真正敬拜的人要在灵和真理里敬拜父', 'spirit', 7.5),
  b('会把一切都告诉我们', 'wait', 6.5),
  b('我就是，正在和你说话的这一个', 'iam', 7),
  b('门徒回来了', 'back', 6.5),
  b('那女人丢下水罐', 'jar', 7),
  b('他们就出城，往耶稣那里去', 'out', 7),
  b('拉比，请吃吧', 'eat', 6.5),
  b('照派我来的那一位的意思去做', 'will', 7),
  b('庄稼都发白了，可以收割了', 'fields', 8),
  b('一个人撒种，另一个人收割', 'sow', 8.5),
  b('享受他们劳苦的成果', 'reap', 7),
  b('因为那女人作见证说', 'witness', 6.5),
  b('他便在那里住了两天', 'days', 8),
  b('我们亲自听见了', 'heard', 7),
  b('先知在自己的家乡不受尊敬', 'home', 7),
  b('加利利人都接待他', 'welcome', 6.5),
  b('他的儿子在迦百农病着', 'sick', 7),
  b('他求耶稣下去医治', 'beg', 7),
  b('回去吧，你的儿子活着', 'word', 7),
  b('那人信了耶稣对他说的话', 'trust', 7),
  b('昨天第七时，烧就退了', 'meet', 7.5),
  b('那正是耶稣对他说', 'hour', 8),
  b('行的第二件神迹', 'second', 7),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, seg, sky } = K;
  const J = johnProps(K), { bowl, box, curve, day, fade, far, folk, glow, ground, haze, house, jerusalem, jesus, lake, lamp, loaf, mat, olive, one, plant, prints, quad, rings, road, say, scroll, shape, sheep, ox, stone, stoneJar, sun, tufts, village } = J;
  /** 女人的水罐：肚子圆、口小、一个耳朵 */
  const crock = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-7, -40], [-6, -32, -9, -29], [-23, -20, -19, -6], [-15, 0, -7, 1], [7, 1], [15, 0, 19, -6], [23, -20, 9, -29], [6, -32, 7, -40]]); g.closePath(); fill('#8a5a3c'); ink(CLAY, 1, 1.6); for (const q of [-22, -17]) { shape([[-20, q], [0, q + 4, 20, q]]); ink(CLAY, 0.55, 1); } shape([[7, -37], [22, -38, 18, -20]]); ink(CLAY, 1, 3); ell(0, -40, 7, 2.2); fill('#241820'); ink(CLAY, 1, 1.2); });
  /** 皮桶：口上撑着两根木条，绳子系在中间 */
  const bucket = (x, y, k, wet = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-12, -18], [-16, -4, -8, 1], [0, 4, 8, 1], [16, -4, 12, -18]]); g.closePath(); fill('#5a4030'); ink(CLAY, 1, 1.4); ell(0, -18, 12, 3.4); fill(wet ? '#5a8fd0' : '#1c1620'); ink(CLAY, 1, 1.2); seg(-12, -18, 0, -29, WOOD, 1, 1.4); seg(12, -18, 0, -29, WOOD, 1, 1.4); });
  /** 雅各井的井口：一圈矮石头，中间是黑的井口；(x, y) 是井口中间 */
  const well = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-52, 0], [-54, 16, -44, 24], [0, 38, 44, 24], [54, 16, 52, 0]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.6); for (let n = 0; n < 7; n++) { const e = -42 + n * 14; seg(e, 5 + Math.sqrt(1 - (e / 54) ** 2) * 10, e * 0.95, 18 + Math.sqrt(1 - (e / 54) ** 2) * 13, STONE, 0.55, 1); } ell(0, 0, 52, 17); fill('#626c8c'); ink(STONE, 1, 1.6); for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + 0.2; seg(Math.cos(t) * 33, Math.sin(t) * 10, Math.cos(t) * 51, Math.sin(t) * 16.4, STONE, 0.6, 1); } ell(0, 0, 32, 9.6); fill('#04060d'); ink(STONE, 1, 1.4); for (const e of [-9, 2, 12]) seg(e, 9.6, e, 13, '30,34,54', 1, 2); });
  /** 两座圆的山中间的谷地：基利心山在左边；叙加城在右边山脚 */
  const vale = (now, { d = 0.75, town = 1, GY = 168 } = {}) => { day(d); for (const [x, w, h, c] of [[40, 210, 84, '#2a3656'], [390, 220, 72, '#263252']]) { shape([[x - w, GY], [x - w * 0.55, GY - h * 0.3, x - w * 0.35, GY - h * 0.75], [x - w * 0.1, GY - h * 1.1, x + w * 0.16, GY - h * 0.92], [x + w * 0.5, GY - h * 0.45, x + w, GY]]); g.closePath(); fill(c); ink(STONE, 0.75, 1.3); for (let n = 0; n < 9; n++) { const [a, e] = RND[(n + x) % 200]; seg(x - w * 0.4 + a * w * 0.8, GY - 10 - e * h * 0.45, x - w * 0.4 + a * w * 0.8 + 16, GY - 13 - e * h * 0.45, STONE, 0.25, 1); } } ground(GY, '#2b3450'); if (town) village(344, GY + 6, 0.46, 0.35, now); tufts(GY + 12, 110, now, 70, '176,190,140'); };
  const woman = (x, y, now, r = 7) => one(x, y, WOMAN, r, 1, now);
  /** 井的近景：左边耶稣，右边女人和水罐 */
  const atWell = (now, { jx = 104, wx = 300, d = 0.7 } = {}) => { vale(now, { d, town: 0, GY: 140 }); village(372, 146, 0.4, 0.35, now); well(200, 222, 1.25); jesus(jx, 210, now, 9.6, 1, 3); if (wx) { woman(wx, 208, now, 8); crock(wx + 32, 250, 1); } };
  /** 生病的孩子：席边正中稍上方的一点光。ill 1 = 发红、发颤、弱；0 = 又亮又稳 */
  const boy = (x, y, ill, now, r = 9) => { const j = ill * 1.6, X = x + Math.sin(now * 19) * j, Y = y + Math.cos(now * 23) * j * 0.6, f = 1 - ill * (0.42 + 0.16 * Math.sin(now * 9)); haze(x, y, 52, 40, 0.9 * ill, '230,84,60'); one(X, Y, '236,120,96', r * (1 - ill * 0.25), f * ill, now); one(X, Y, BOY, r, 1 - ill, now); };
  const sickroom = (now, a) => { J.room(now, { FY: 206 }); lamp(70, 128, now, 1, 1.3); haze(200, 214, 190, 80, 0.5); J.pallet(196, 242, 1.3); };

  return {
    leave({ s, now }) {
      day(0.6); shape([[L, 210], [-60, 178, 60, 140], [130, 118, 210, 150], [300, 190, R, 176], [R, 700], [L, 700]]); g.closePath(); fill('#2a3352'); ink(STONE, 0.7, 1.3); jerusalem(64, 140, 0.4, now, { lit: 0.5 }); tufts(200, 80, now, 60); const k = ramp(s, 0.2, 6.2), Q = curve([92, 150], [130, 220], [230, 200], [430, 246]); road(Q, 8, 30); for (const [x, y] of [[40, 176], [62, 188], [20, 194]]) { one(x, y, PHAR, 5.4, 1, now); } say(62, 188, 0.1, now, PHAR, 1, 26, 10, 0.4); [0, 0.08, 0.14, 0.2, 0.26].forEach((d, n) => { const q = Math.max(0.02, lerp(0.12, 0.86, k) - d), [x, y] = Q(q), z = 0.55 + q * 0.6; if (n) one(x, y - 5 + (n % 2) * 7, LAMP, 5.6 * z, 1, now); else { prints(Q, q, GOLD, z, 0.05, 0); jesus(x, y - 5, now, 9 * z); } });
    },
    samaria({ s, now }) {
      // 从高处看：路从两座山中间穿过去，山脚有一座城，城外的地里有一口井
      const k = ramp(s, 0.2, 6.4); vale(now, { d: 0.65, GY: 150 }); const Q = curve([-30, 292], [80, 260], [90, 190], [196, 190]); road(Q, 34, 12); quad([[150, 176], [292, 176], [318, 222], [150, 222]], 'rgba(120,130,84,0.35)', '176,190,140', 0.7, 1); for (let n = 0; n < 7; n++) seg(150 + n * 21, 178, 150 + n * 25, 221, '176,190,140', 0.3, 1); well(214, 194, 0.42); haze(214, 194, 60 * k, 34 * k, k); [0, 0.1, 0.17, 0.24, 0.31].forEach((d, n) => { const q = Math.max(0.03, k * 0.97 - d), [x, y] = Q(q), z = 1.15 - q * 0.4; if (n) one(x, y - 5 + (n % 2) * 7, LAMP, 5.4 * z, 1, now); else { prints(Q, q, GOLD, z, 0.06, 0); jesus(x, y - 6, now, 9 * z); } });
    },
    noon({ s, now }) {
      // 日头正中，影子缩在脚下；他一步比一步慢，在井边坐下
      const k = ramp(s, 0, 4.2), w = ramp(s, 4, 6); vale(now, { d: 1, town: 0, GY: 150 }); sun(200, 34, 17, now); for (let n = 0; n < 6; n++) { const pts = []; for (let q = 0; q <= 1; q += 0.1) pts.push([24 + n * 72 + Math.sin(q * 9 + now * 1.6 + n) * 3, 156 - q * 26]); path(pts); ink('255,226,158', 0.4, 1.2); } well(222, 214, 1.2); const x = lerp(-10, 134, 1 - (1 - k) ** 1.7), y = lerp(214, 226, w) - Math.abs(Math.sin(k * 16)) * 3; prints((q) => [lerp(-20, x - 10, q), 240], 1, GOLD, 1, 0.09); ell(x, 246, 15, 4); fill('rgba(8,12,28,0.7)'); jesus(x, y, now, 9.6 - w * 0.6, 1, 3);
    },
    comes({ s, now }) {
      const k = ramp(s, 0.2, 6); vale(now, { d: 0.9, GY: 150 }); well(140, 226, 1.1); jesus(62, 224, now, 9, 1, 3); const Q = curve([350, 160], [390, 214], [300, 250], [226, 222]), [x, y] = Q(k), z = 0.55 + k * 0.5; road(Q, 9, 26, 0.8); prints(Q, k, WOMAN, z, 0.05, 0); haze(x, y, 60 * z, 40 * z, 0.8, WOMAN); woman(x, y - 8, now, 7.4 * z); crock(x + 14 * z, y - 12 * z, 0.72 * z, 0.15 + Math.sin(k * 30) * 0.05); [[0.02, 0], [0.06, 1], [0.1, 0]].forEach(([d, e]) => { const q = cl(k * 1.2 - d); folk(lerp(280, 330, q), lerp(182, 160, q) + e * 4, 1 - ramp(k, 0.75, 0.9), 3.4); });
    },
    ask({ s, now }) {
      const k = ramp(s, 0.6, 5.4); J.zoom(k, 180, 222, 1.35); atWell(now, { jx: 104 }); say(104, 210, 0, now, GOLD, 1, 70, 18, 0.34); haze(104, 236, 60 * k, 34 * k, k); bowl(lerp(104, 150, k), lerp(262, 246, k), 1.05, 0); haze(300, 208, 60 * k, 44 * k, k, WOMAN); g.restore();
    },
    apart({ s, now }) {
      // 两边的人各走各的，中间空出一条谁也不过去的地
      const k = ramp(s, 0.4, 5.2); day(0.5); far(112, 0.8); g.fillStyle = '#26314f'; g.fillRect(L, 118, R - L, 500); shape([[214, 118], [204, 140, 212, 158], [182, 176, 186, 204], [160, 224, 170, 250], [140, 280, 146, 320], [250, 320], [236, 284, 248, 256], [226, 232, 234, 208], [222, 180, 236, 158], [228, 136, 232, 118]]); g.closePath(); fill('#0c1122'); ink(STONE, 0.9, 1.5); for (let n = 0; n < 8; n++) stone(n % 2 ? 196 - n * 8 : 254, 134 + n * 20, 0.6, n); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 70], e = n % 2, x = e ? 262 + a * 250 : 140 - a * 250, y = 140 + c * 124, u = (e ? 1 : -1) * (k * 74 - 34); one(x + u, y, e ? SAM : LAMP, 3.8 + d * 1.4, 1, now); } jesus(134, 214, now, 8.8, 1, 3); woman(268, 210, now, 7.6); crock(296, 244, 0.8); say(268, 210, Math.PI, now, WOMAN, 1, 60, 14, 0.4);
    },
    living({ s, now }) {
      // 他说的活水：不是井底那一汪，是会流、会发亮的
      const k = ramp(s, 0.6, 6); atWell(now, { jx: 90, wx: 316, d: 0.4 }); haze(200, 150, 200 * k + 1, 110 * k + 1, 1.1 * k); for (let n = 0; n < 7; n++) { const F = (t) => { return [lerp(100, 304, t), 172 - Math.sin(Math.PI * t) * 26 + Math.sin(t * 11 - now * 2 + n * 0.35) * 15 * Math.sin(Math.PI * t) + (n - 3) * 7 * Math.sin(Math.PI * Math.min(1, t * 1.4 + 0.08)) + 26 * (Math.abs(t - 0.5) * 2) ** 3]; }; let was = F(0); for (let m = 1; m <= 30; m++) { const t = m / 30; if (t > k * 1.05) break; const q = F(t); seg(...was, ...q, ['120,190,250', HOLY, '170,220,255'][n % 3], 0.9, 2.4); was = q; } } for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 14], t = (now * 0.12 + a) % 1; if (t > k) continue; const x = lerp(100, 304, t), y = 150; light(x, y + (c - 0.5) * 70 * Math.sin(Math.PI * t), 1.8, HOLY, 1); } haze(316, 208, 60 * ramp(k, 0.8, 1) + 1, 46 * ramp(k, 0.8, 1) + 1, 1.2);
    },
    deep({ s, now }) {
      // 剖开看：井口在上面，水在很深的下面；空绳子垂下去够不着
      const k = ramp(s, 0.4, 6); day(0.7); far(56, 0.7); g.fillStyle = '#2a2f48'; g.fillRect(L, 64, R - L, 600); seg(L, 64, R, 64, STONE, 0.9, 1.6); for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 9], x = L + a * (R - L), y = 78 + c * 230; if (Math.abs(x - 200) > 58) { shape([[x, y], [x + 7 + d * 8, y - 5, x + 16 + d * 14, y + 1]]); ink(STONE, 0.28, 1); } } box(152, 64, 96, 260, '#070a15'); for (const e of [-1, 1]) { shape([[200 + e * 40, 126], [200 + e * 47, 140, 200 + e * 38, 156], [200 + e * 33, 176, 200 + e * 44, 194], [200 + e * 48, 214, 200 + e * 37, 232], [200 + e * 34, 256, 200 + e * 42, 320], [200 + e * 58, 320], [200 + e * 58, 126]]); g.closePath(); fill('#2a2f48'); shape([[200 + e * 40, 126], [200 + e * 47, 140, 200 + e * 38, 156], [200 + e * 33, 176, 200 + e * 44, 194], [200 + e * 48, 214, 200 + e * 37, 232], [200 + e * 34, 256, 200 + e * 42, 320]]); ink(STONE, 0.9, 1.6); for (let y = 66, m = 0; y < 126; y += 12, m++) box(e < 0 ? 148 - (m % 2) * 5 : 240, y, 12 + (m % 2) * 5, 11, m % 2 ? '#4a5270' : '#3c4462', STONE, 0.8, 1); } { const q = g.createLinearGradient(0, 64, 0, 190); q.addColorStop(0, 'rgba(255,226,158,0.26)'); q.addColorStop(1, 'rgba(255,226,158,0)'); g.fillStyle = q; g.fillRect(161, 64, 78, 150); } box(161, 262, 78, 50, '#24508a'); for (let n = 0; n < 4; n++) seg(166, 264 + n * 8, 234, 264 + n * 8, LAMP, 0.7 - n * 0.14, 1); haze(200, 266, 46, 20, 0.9, '120,170,240'); for (const [e, w] of [[128, 34], [238, 34]]) box(e, 48, w, 17, '#5a6484', STONE, 1, 1.5); const y = lerp(60, 176, k), sw = Math.sin(now * 1.3) * 5; shape([[232, 44], [214, 36, 204, 52], [200 + sw * 0.4, (y + 60) / 2, 200 + sw, y]]); ink('226,200,150', 1, 2); ell(200 + sw, y + 3, 3, 4); ink('226,200,150', 1, 1.6); jesus(104, 40, now, 8.6, 1, 2); woman(262, 36, now, 7.2);
    },
    jacob({ s, now }) {
      // 很久以前：雅各和他的儿子们、羊和牛，都到这口井来喝
      const k = ramp(s, 0.2, 5.6); vale(now, { d: 0.35, town: 0, GY: 142 }); haze(200, 210, 260, 110, 0.9); well(200, 216, 1.15); one(150, 194, '255,226,170', 8, 1, now); seg(136, 170, 138, 216, WOOD, 1, 2.6); for (let n = 0; n < 12; n++) { const t = Math.PI * (1.12 + n * 0.07); one(200 + Math.cos(t) * 128, 214 + Math.sin(t) * 42, SAM, 4.4, 1, now); } quad([[262, 246], [268, 232], [356, 232], [362, 246], [356, 256], [268, 256]], '#4a5270', STONE, 1, 1.4); quad([[270, 236], [354, 236], [350, 246], [274, 246]], '#3a6cae'); [[330, 0, 0.72], [296, 1, 0.68], [362, 2, 0.7]].forEach(([x, m, z]) => sheep(lerp(x + 170, x, k), 238 + m * 9, z, k < 0.97 ? now * 8 + m : 0, k > 0.95 ? 1 : 0)); [[70, 258, 0.7, 0], [24, 236, 0.6, 1]].forEach(([x, y, z, m]) => ox(lerp(x - 190, x, k), y, z, k < 0.97 ? now * 7 + m : m)); const q = (now * 0.3) % 1, by = lerp(214, 196, q); seg(200, 178, 200, by - 24, '226,200,150', 1, 1.6); if (q > 0.3) bucket(200, by + 6, 0.62, 1);
    },
    thirst({ s, now }) {
      // 左边：碗喝干了又得装，一遍又一遍；右边：里面有了那水，一直是满的
      const T = cl(s / 7.2) * 3, u = T % 1, full = T >= 3 ? 0 : 1 - u; sky(0.75); far(140, 0.7); ground(146, '#232c49'); for (let n = 0; n < 9; n++) { const x = L + n * 60; shape([[x, 200 + (n % 3) * 20], [x + 14, 206, x + 24, 196 + (n % 2) * 14], [x + 40, 210, x + 54, 204]]); ink('10,14,30', 0.9, 1.6); } haze(96, 206, 80, 60, 0.4 + full * 0.5, '120,170,240'); bowl(96, 256, 1.9, full, '96,150,214'); one(96, 190, LAMP, 7, lerp(0.5, 1, full), now); if (full > 0.02) for (let n = 0; n < 3; n++) { const q = (now * 0.9 + n / 3) % 1; ell(90 + n * 5, lerp(232, 200, q), 1.5, 2.2); fill(`rgba(150,196,244,${full * (1 - q)})`); } for (let n = 0; n < Math.min(3, Math.floor(T + 0.02)); n++) bowl(38 + n * 9, 284 - n * 7, 0.6, 0); const k = ramp(s, 1, 5); haze(300, 200, 120 * k + 10, 90 * k + 10, 1.2); one(300, 190, LAMP, 8.6, 1 - k, now); light(300, 190, 9, GOLD, k); bowl(300, 256, 1.9, 1, '120,190,250'); for (let n = 0; n < 22; n++) { const [a, c] = RND[n + 5], q = (now * 0.5 + a) % 1, e = (c - 0.5) * 2; ell(300 + e * 52 * q, 228 - Math.sin(Math.PI * q) * 30 + q * q * 34, 1.7, 2.4); fill(`rgba(170,220,255,${k * Math.sin(Math.PI * q)})`); }
    },
    spring({ s, now }) {
      // 一个人里面冒出泉来，流成一道河，一直流到天边的亮处
      const k = ramp(s, 0.4, 6.6); sky(0.85); haze(200, 118, 300 * k, 90 * k + 10, 1.2); hills(126, L, R, 0.7); ground(132, '#1e2946'); const half = (q) => lerp(24, 3, q), cx = (q) => 200 + Math.sin(q * 6.5) * lerp(34, 16, q), yy = (q) => lerp(216, 133, q), A = [], B = []; for (let q = 0; q <= k; q += 0.03) { A.push([cx(q) - half(q), yy(q)]); B.unshift([cx(q) + half(q), yy(q)]); } if (A.length > 1) { path([...A, ...B]); g.closePath(); fill('#3a78c0'); ink(HOLY, 0.8, 1.3); for (let n = 0; n < 16; n++) { const q = (now * 0.13 + n / 16) % 1; if (q < k) seg(cx(q) - half(q) * 0.5, yy(q), cx(q) + half(q) * 0.5, yy(q), '220,240,255', 0.8 * Math.sin(Math.PI * q), 1.3); } } for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, q = (n / 14) * 0.9; plant(n % 3 ? 'grass' : 'flower', cx(q) + e * (half(q) + 14 - q * 6), yy(q) + 3, (0.9 - q * 0.5) * ramp(k, q, q + 0.2), now, n); } haze(200, 226, 110, 70, 1.2); ell(200, 232, 42 * k + 1, 14 * k + 0.3); fill('#3a78c0'); ink(HOLY, 0.9, 1.3); woman(200, 220, now, 11); for (let n = 0; n < 30; n++) { const [a, c] = RND[n + 5], q = (now * 0.55 + a) % 1, e = (c - 0.5) * 2; ell(200 + e * 40 * q, 214 - Math.sin(Math.PI * q) * (30 + 24 * (1 - Math.abs(e))) + q * q * 18, 2, 2.9); fill(`rgba(190,228,255,${ramp(k, 0, 0.25) * Math.sin(Math.PI * q)})`); }
    },
    path({ s, now }) {
      // 每天走这一条：下来、打水、扛回去，来来回回踩出来的路
      const T = cl(s / 6.8) * 1.86, u = T % 1; vale(now, { d: 0.9, GY: 134 }); const Q = curve([346, 150], [430, 220], [260, 260], [150, 214]); road(Q, 8, 30); for (let m = 0; m < 3; m++) for (let q = 0.04; q < 0.96; q += 0.045) { const [x, y] = Q(q), z = 0.5 + q * 0.6; ell(x + (m - 1) * 5 * z, y + (m - 1) * 3 * z, 2.2 * z, 1.3 * z); fill(`rgba(${WOMAN},${0.28 + m * 0.12})`); } well(110, 218, 1.05); jesus(44, 206, now, 8.4, 1, 2); const q = Math.sin(Math.PI * u), [x, y] = Q(cl(q)), z = 0.55 + q * 0.5; haze(x, y, 50 * z, 34 * z, 0.8, WOMAN); woman(x, y - 7, now, 7.4 * z); crock(x + 13 * z, y - 10 * z, 0.74 * z, 0.12);
    },
    five({ s, now }) {
      // 她身后五盏灭了的灯；第六盏亮着，离她隔了一段
      const k = ramp(s, 0.2, 5); sky(1); far(130, 0.6); ground(136, '#1a2340'); quad([[L, 196], [L, 186], [R, 186], [R, 196]], '#4a5270', STONE, 0.9, 1.3); for (let n = 0; n < 5; n++) { const x = 40 + n * 46, on = 1 - ramp(s, 0.3 + n * 0.8, 1.1 + n * 0.8); lamp(x, 180, now + n, on, 1.4); if (on < 0.6) for (let m = 0; m < 2; m++) { const q = (now * 0.2 + m / 2 + n * 0.17) % 1; ell(x + 12 + Math.sin(q * 6 + n) * 4, 170 - q * 30, 2 + q * 4, 2 + q * 3); fill(`rgba(170,176,200,${0.35 * (1 - q) * (1 - on)})`); } } lamp(338, 180, now, k, 1.4); woman(236, 236, now, 8.6); jesus(122, 240, now, 9.4, 1, 3); say(122, 240, 0, now, GOLD, 1, 56, 18, 0.36);
    },
    mounts({ s, now }) {
      // 一边是这座山上祖先的石头祭坛，一边是耶路撒冷的殿，中间隔着谷
      const k = ramp(s, 0.2, 5); day(0.35); far(170, 0.6); shape([[L, 214], [-90, 200, 0, 130], [40, 104, 96, 112], [150, 124, 178, 214], [200, 244, 226, 214], [256, 150, 292, 134], [360, 124, 430, 150], [560, 196, R, 200], [R, 700], [L, 700]]); g.closePath(); fill('#232d4c'); ink(STONE, 0.9, 1.5); jerusalem(336, 142, 0.5, now, { lit: 1 }); for (const [x, y] of [[52, 112], [70, 110], [88, 111], [60, 101], [78, 100]]) stone(x, y, 1.05, x); J.fire(70, 92, 12, 26 * k + 1, now, k); haze(70, 90, 90 * k, 60 * k, k, WOMAN); haze(336, 100, 90 * k, 60 * k, k); for (let n = 0; n < 9; n++) { const q = ramp(s, n * 0.2, 3 + n * 0.2); one(lerp(-60, 14 + n * 13, q), lerp(210, 134 + (n % 3) * 9, q), SAM, 4, 1, now); one(lerp(470, 270 + n * 15, q), lerp(214, 164 + (n % 3) * 9, q), LAMP, 4, 1, now); } woman(172, 254, now, 7.4); jesus(232, 254, now, 8.6, 1, 2); say(172, 254, 0, now, WOMAN, 1, 24, 11, 0.4);
    },
    neither({ s, now }) {
      // 山上的火和城里的灯都淡下去，光从两座山顶散开，落到整片地上
      const k = ramp(s, 0.6, 6); day(0.35 - 0.2 * k); far(170, 0.6); haze(200, 236, 420 * k, 90 * k, 1.1 * k); shape([[L, 214], [-90, 200, 0, 130], [40, 104, 96, 112], [150, 124, 178, 214], [200, 244, 226, 214], [256, 150, 292, 134], [360, 124, 430, 150], [560, 196, R, 200], [R, 700], [L, 700]]); g.closePath(); fill('#232d4c'); ink(STONE, 0.9, 1.5); jerusalem(336, 142, 0.5, now, { lit: 1 - k }); for (const [x, y] of [[52, 112], [70, 110], [88, 111], [60, 101], [78, 100]]) stone(x, y, 1.05, x); J.fire(70, 92, 12, 26 * (1 - k) + 0.5, now, 1 - k); for (let n = 0; n < 70; n++) { const [a, c, d] = RND[n + 30], q = ramp(s, 0.6 + d * 2, 3.4 + d * 2.4), f = n % 2 ? [336, 100] : [70, 92], x = lerp(f[0], -130 + a * 660, q), y = lerp(f[1], 226 + c * 52, q) - Math.sin(Math.PI * q) * 26; if (q > 0) light(x, y, 1.8 + d * 1.6, n % 3 ? GOLD : HOLY, 0.95); } woman(172, 254, now, 7.4); jesus(232, 254, now, 8.6, 1, 2);
    },
    spirit({ s, now }) {
      // 田里、船上、屋里、路上，每一个人站的地方都亮了；风一样的光穿过他们
      const k = ramp(s, 0.4, 6.6); sky(0.9); haze(200, 10, 400, 150, 1.1 * k); hills(118, L, R, 0.7); ground(124, '#1c2643'); shape([[276, 124], [262, 170, 300, 190], [350, 214, R, 214], [R, 124]]); g.closePath(); fill('#1f4474'); ink(LAMP, 0.8, 1.2); J.boat(356, 172, 0.62, now); house(64, 176, 0.8, now, { stair: 0, lit: k }); for (let n = 0; n < 9; n++) plant('wheat', 132 + n * 13, 184 + (n % 2) * 8, 0.8, now, n); road(curve([-40, 284], [90, 236], [240, 280], [440, 240]), 24, 22, 0.8); for (let n = 0; n < 6; n++) { const F = (t) => [L + 180 + t * 720, 92 + n * 28 + Math.sin(t * 9 + n * 1.3 - now * 0.8) * 15]; let was = F(0); for (let m = 1; m <= 60; m++) { const t = m / 60; const q = F(t), a = Math.max(0, Math.sin((t * 3 - now * 0.35 + n * 0.37) * Math.PI)); if (t < k * 1.2) seg(...was, ...q, n % 2 ? HOLY : GOLD, 0.7 * a, 1.5); was = q; } } [[64, 166, 0], [186, 172, 1], [340, 158, 2], [372, 160, 2.4], [110, 256, 3], [210, 262, 3.4], [300, 254, 4], [24, 222, 1.6], [-60, 230, 2.6], [460, 190, 3.2], [240, 214, 4.4], [148, 218, 4.8]].forEach(([x, y, d]) => { const q = ramp(s, 0.5 + d, 1.9 + d); haze(x, y, 46 * q, 34 * q, 1.2 * q); folk(x, y, 1 - q, 5); light(x, y, 5.8, GOLD, q); });
    },
    wait({ s, now }) {
      // 她望着远处：路空着，天边慢慢亮；说好的那一位还没看见
      const k = ramp(s, 0.4, 5.6); day(0.35); haze(300, 126, 220 * k, 80 * k, 1.1 * k); far(130, 0.9); ground(136, '#222c49'); tufts(150, 110, now, 60); const Q = curve([130, 262], [220, 250], [230, 180], [300, 138]); road(Q, 34, 3); woman(118, 224, now, 9); crock(84, 262, 1); for (let n = 0; n < 9; n++) { const q = cl(k * 1.4 - n * 0.12), [x, y] = Q(0.12 + n * 0.1); fade(q, () => { seg(x + 20 - n * 1.6, y + 2, x + 20 - n * 1.6, y - 10 + n * 0.7, '226,200,150', 0.7, 1.4); lamp(x + 20 - n * 1.6, y - 11 + n * 0.8, now + n, 1, 0.62 - n * 0.055); }); } say(118, 224, -0.5, now, WOMAN, k, 54, 14, 0.36); jesus(40, 222, now, 8.6, 1, 2);
    },
    iam({ s, now }) {
      // 「我就是」：坐在井边的这一个，光一下子铺满了
      const k = ramp(s, 0.8, 5); sky(1 - 0.6 * k); K.dawn(0.5 * k); hills(150, L, R, 0.8); ground(156, '#222b48'); haze(150, 186, 420 * k + 50, 230 * k + 40, 1.3); glow(150, 190, 0.2 + 0.75 * k, now, 230); well(214, 244, 0.95); jesus(150, 190, now, lerp(9, 15, k), 1, 3); woman(296, 222, now, lerp(6.4, 8.6, k)); haze(296, 222, 70 * k, 50 * k, k, WOMAN); crock(330, 258, 0.9);
    },
    back({ s, now }) {
      const k = ramp(s, 0.2, 4); atWell(now, { jx: 130, wx: 262, d: 0.8 }); say(130, 210, 0, now, GOLD, 1 - k, 40, 16, 0.4); [0, 1, 2, 3, 4, 5].forEach((n) => { const x = lerp(-90, 62 - n * 17, k) - (n > 3 ? -30 : 0), y = 226 + (n % 3) * 17; one(x, y, LAMP, 6, 1, now); if (n % 2 === 0) { loaf(x - 3, y + 14, 7); } }); if (k > 0.96) for (let n = 0; n < 3; n++) for (let m = 0; m < 3; m++) light(62 - n * 17 - 6 + m * 6, 204 + n * 3, 1.3, LAMP, ramp(s, 4.2 + m * 0.3, 4.8 + m * 0.3));
    },
    jar({ s, now }) {
      // 水罐留在井边，还空着；她一路跑回城里去说
      const k = ramp(s, 0.4, 6.2); vale(now, { d: 0.85, GY: 140 }); const Q = curve([150, 246], [270, 270], [380, 210], [348, 156]); road(Q, 30, 8); haze(116, 236, 90, 60, 1.1, WOMAN); crock(118, 268, 1.75); well(36, 236, 0.95); const [x, y] = Q(lerp(0.12, 1, k)), z = 1 - k * 0.5; prints(Q, lerp(0.12, 1, k), WOMAN, z, 0.045, 0.1); haze(x, y, 54 * z, 38 * z, 0.9, WOMAN); woman(x, y - 7 - Math.abs(Math.sin(k * 34)) * 5 * z, now, 8 * z); const w = ramp(s, 5, 6.6); if (w > 0) { say(x, y - 8, 0.3, now, WOMAN, w, 24, 6, 0.6); for (let n = 0; n < 7; n++) one(362 + (n % 4) * 11, 160 + (n % 2) * 9, SAM, 3 * w + 0.1, w, now); } 
    },
    out({ s, now }) {
      // 一城的人出来，沿着路往井边来
      const k = ramp(s, 0.2, 6.6); vale(now, { d: 0.85, GY: 132 }); well(92, 236, 1.05); haze(92, 220, 130, 80, 1); jesus(92, 194, now, 9.4, 1, 3); const Q = curve([352, 144], [420, 220], [290, 262], [150, 232]); road(Q, 12, 44); for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 120], q = cl(k * 1.35 - (n / 40) * 0.62); if (q <= 0) continue; const [x, y] = Q(q * (1 - n * 0.006)), z = 0.5 + q * 0.6; one(x + (a - 0.5) * 26 * z, y - 6 + (c - 0.5) * 24 * z - Math.abs(Math.sin(q * 30 + n)) * 2, SAM, (3.8 + d) * z, 1, now); } const [x, y] = Q(cl(k * 1.38)); woman(x, y - 8, now, 7.8);
    },
    eat({ s, now }) {
      const k = ramp(s, 0.4, 3.4); vale(now, { d: 0.8, town: 0, GY: 140 }); jesus(200, 186, now, 10.4, 1, 3); mat(200, 256, 84); [[150, 246, 12], [184, 252, 13], [222, 250, 12], [254, 246, 11], [204, 240, 11]].forEach(([x, y, w], n) => { const q = ramp(s, 0.4 + n * 0.9, 1.8 + n * 0.9); fade(q, () => loaf(lerp(n % 2 ? 380 : 20, x, q), y, w)); }); [[92, 226], [78, 250], [112, 206], [308, 226], [322, 250], [288, 206]].forEach(([x, y], n) => { const e = x < 200 ? 1 : -1; one(x + e * k * 10, y, LAMP, 6, 1, now); if (n % 3 === 0) say(x + e * 10, y, e > 0 ? -0.2 : Math.PI + 0.2, now, LAMP, k, 44, 12, 0.4); });
    },
    will({ s, now }) {
      // 他的粮不是地上那几个饼：从高处接下来的光，一路交到他手里，再从他这里做出去
      const k = ramp(s, 0.4, 5.8); sky(0.9); haze(200, -10, 330, 150, 1.1); hills(166, L, R, 0.7); ground(172, '#1f2946'); mat(330, 262, 34, 0.7); loaf(318, 258, 9); loaf(342, 258, 9); for (const [x, y] of [[300, 236], [330, 232], [360, 238]]) one(x, y, LAMP, 5.2, 1, now); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 210], q = (now * 0.2 + c) % 1, w = (1 - q) * 46; light(200 + (a - 0.5) * w, lerp(-30, 178, q), 1.4 + d * 1.6, n % 2 ? HOLY : GOLD, Math.min(1, k * 2.5) * Math.sin(Math.PI * Math.min(1, q + 0.08))); } haze(200, 186, 150 * k + 20, 90 * k + 20, 1.2); jesus(200, 186, now, lerp(9, 12, k), 1, 3); for (let n = 0; n < 13; n++) { const x = 34 + n * 19, y = 236 + (n % 3) * 13, q = ramp(s, 2 + Math.abs(x - 180) * 0.016, 3.6 + Math.abs(x - 180) * 0.016); if (x < 280) plant('wheat', x, y, 1.05 * q, now, n); }
    },
    fields({ s, now }) {
      // 抬起眼睛看：青的田一片一片发白，一直到山脚
      const k = cl(s / 7), GY = 112; day(0.75); hills(GY - 4, L, R, 0.9); village(352, GY, 0.36, 0.35, now); g.fillStyle = '#26344a'; g.fillRect(L, GY, R - L, 500); for (let r = 0; r < 11; r++) { const z = 0.32 + r * 0.1, y = GY + 9 + r * r * 1.05 + r * 5.6, q = ramp(k, 0.04 + (10 - r) * 0.06, 0.3 + (10 - r) * 0.06), mix = (a, c) => Math.round(lerp(a, c, q)), c = `${mix(104, 255)},${mix(160, 246)},${mix(130, 216)}`; if (q > 0) { const h = g.createLinearGradient(0, y - 20 * z, 0, y + 6); h.addColorStop(0, 'rgba(255,240,200,0)'); h.addColorStop(1, `rgba(255,240,200,${0.2 * q})`); g.fillStyle = h; g.fillRect(L, y - 20 * z, R - L, 20 * z + 6); } g.beginPath(); const st = 12 * z + 3; for (let x = L + (r % 2) * st * 0.5; x < R; x += st) { const j = RND[Math.abs(Math.round(x * 1.7 + r * 31)) % 300], X = x + (j[0] - 0.5) * st * 0.9, Y = y + (j[2] - 0.5) * 7 * z, w = Math.sin(now * 1.2 + x * 0.03 + r) * 4 * z + (j[1] - 0.5) * 5 * z, t = (18 + j[1] * 13) * z; g.moveTo(X, Y); g.lineTo(X + w, Y - t); for (let m = 0; m < 3; m++) { const f = Y - t + m * 3.4 * z; g.moveTo(X + w - 3 * z, f - 2.4 * z); g.lineTo(X + w, f + 1.4 * z); g.lineTo(X + w + 3 * z, f - 2.4 * z); } } ink(c, 0.95, 0.7 + z * 0.7); } const x0 = 70; haze(x0, 236, 90, 50, 1.1); jesus(x0, 236, now, 9.6, 1, 3); for (const [x, y] of [[120, 254], [146, 238], [172, 256]]) one(x, y, LAMP, 6, 1, now); say(x0, 236, -0.7, now, GOLD, 1, 60, 18, 0.36);
    },
    sow({ s, now }) {
      // 左边有人撒种，中间长起来，右边有人收；两边一同欢乐
      const k = ramp(s, 0, 7.4); day(0.65); far(112, 0.8); g.fillStyle = '#32304a'; g.fillRect(L, 118, R - L, 500); for (let n = 0; n < 9; n++) { shape([[L, 150 + n * 17], [200, 140 + n * 18, R, 150 + n * 17]]); ink(WOOD, 0.24, 1.3); } const sx = lerp(20, 120, k); for (let n = 0; n < 46; n++) { const [a, c] = RND[n + 60], x = -40 + a * 180, y = 196 + c * 62; if (x < sx + 4) { ell(x, y, 1.6, 1.1); fill('rgba(244,214,140,0.95)'); } } for (let n = 0; n < 9; n++) { const q = (now * 0.8 + n / 9) % 1; ell(sx + 8 + q * 28, 196 - Math.sin(q * 3) * 14 + q * 40, 1.7, 1.3); fill(`rgba(255,226,158,${1 - q * 0.4})`); } one(sx, 196, SAM, 7.4, 1, now); at(sx - 13, 212, 0, () => { shape([[-9, -9], [-12, 6, 0, 9], [12, 6, 9, -9]]); g.closePath(); fill('#6a4a36'); ink(CLAY, 1, 1.3); }); const rx = lerp(390, 268, k); for (let r = 0; r < 4; r++) for (let n = 0; n < 17; n++) { const x = 158 + n * 14 + r * 4, y = 196 + r * 20, h = x < 238 ? ramp(s, 0.4 + (n % 5) * 0.3, 4 + (n % 5) * 0.3) * lerp(0.4, 1, (x - 150) / 88) : 1; if (x > rx + 6) { seg(x, y, x + 1, y - 5, '232,206,150', 0.7, 1.2); continue; } plant('wheat', x, y, 0.95 * h, now, n); } for (let n = 0; n < 3; n++) { const x = 392 - n * 38; if (rx < x - 14) at(x, 244 + (n % 2) * 14, 0, () => { for (let m = -5; m <= 5; m++) { seg(m * 1.2, 0, m * 3.4, -26 - (m % 2) * 3, '244,214,140', 1, 1.5); seg(m * 1.2, 0, m * 2, 8, '244,214,140', 1, 1.4); } seg(-6, -3, 6, -3, WOOD, 1, 2.6); }); } one(rx + 10, 204, LAMP, 7.4, 1, now); shape([[rx + 2, 214], [rx - 16, 214, rx - 13, 228], [rx - 8, 220, rx + 4, 219]]); ink('200,210,236', 1, 2); const w = ramp(s, 5.6, 7.8); haze(sx, 196, 60 * w, 44 * w, 1.1 * w); haze(rx + 10, 204, 60 * w, 44 * w, 1.1 * w);
    },
    reap({ s, now }) {
      // 地是别人开的、种的，汗是别人流的；门徒进去，把成捆的庄稼抱出来
      const k = ramp(s, 0.2, 5.8); day(0.6); far(112, 0.8); g.fillStyle = '#32304a'; g.fillRect(L, 118, R - L, 500); haze(200, 190, 300, 90, 0.8); fade(1 - k * 0.72, () => { for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 33]; one(30 + n * 42, 150 + c * 22, SAM, 5, 1, now); seg(30 + n * 42 + 9, 142 + c * 22, 30 + n * 42 + 5, 168 + c * 22, WOOD, 1, 2); } }); for (let r = 0; r < 3; r++) for (let n = 0; n < 26; n++) plant('wheat', -40 + n * 19 + r * 7, 192 + r * 14, 0.82, now, n); for (let n = 0; n < 5; n++) { const q = ramp(s, 0.4 + n * 0.5, 3.6 + n * 0.55), x = 48 + n * 76, y = lerp(192, 244 + (n % 2) * 12, q); at(x + 17, y + 13, 0.1, () => { g.scale(0.4 + q * 0.75, 0.4 + q * 0.75); for (let m = -5; m <= 5; m++) { seg(m * 1.2, 0, m * 3.4, -26 - (m % 2) * 3, '244,214,140', 1, 1.6); seg(m * 1.2, 0, m * 2, 8, '244,214,140', 1, 1.4); } seg(-6, -3, 6, -3, WOOD, 1, 2.8); }); haze(x, y, 40, 28, 0.8); one(x, y, LAMP, 6.4, 1, now); }
    },
    witness({ s, now }) {
      // 城里：她在街上说，听的人一个个亮起来
      const k = ramp(s, 0.4, 5.6); day(0.55); far(110, 0.7); ground(150, '#28314f'); for (const [x, z] of [[-150, 1.1], [-20, 1.2], [120, 1.05], [290, 1.1], [420, 1.2], [560, 1.1]]) house(x, 174, z, now, { stair: 0, lit: 0.5 }); haze(200, 210, 120, 70, 1, WOMAN); woman(200, 208, now, 9); for (const d of [-0.3, Math.PI + 0.3]) say(200, 208, d, now, WOMAN, 1, 60, 15, 0.4); [[122, 222], [96, 204], [104, 246], [142, 254], [66, 232], [276, 222], [304, 204], [298, 246], [256, 256], [336, 232], [176, 262], [226, 262], [30, 212], [370, 212]].forEach(([x, y]) => { const q = ramp(s, 0.6 + Math.abs(x - 200) * 0.018, 2 + Math.abs(x - 200) * 0.018); one(x, y, SAM, 5, 1 - q * 0.9, now); if (q > 0) { haze(x, y, 32 * q, 22 * q, q); light(x, y, 5.4, GOLD, q); } });
    },
    days({ s, now }) {
      // 住了两天：日头两回升、两回落，围着他的人越来越多
      const T = cl(s / 7.4) * 2, u = T >= 2 ? 1 : T % 1, d = Math.sin(Math.PI * u); sky(1 - d * 0.8); K.dawn(d * 0.8); hills(146, L, R, 0.8); if (u > 0.02 && u < 0.98) { const t = Math.PI * (1.04 + u * 0.92); sun(200 + Math.cos(t) * 190, 168 + Math.sin(t) * 132, 12, now); } hills(152, L, R, 1); ground(156, '#232c49'); for (const [x, z] of [[-60, 1], [60, 1.15], [340, 1.15], [470, 1]]) house(x, 182, z, now, { stair: 0, lit: 1 - d }); for (let n = 0; n < 2; n++) if (cl(T - n) >= 0.99) seg(388 + n * 7, 152, 390 + n * 7, 166, GOLD, 1, 2.6); // 墙上划一道是一天
      haze(200, 214, 130, 70, 1 - d * 0.4); jesus(200, 210, now, 9.6, 1, 3); for (let n = 0; n < 34; n++) { const [a, c, e] = RND[n + 77], q = ramp(T, (n / 34) * 1.7, (n / 34) * 1.7 + 0.25), t = a * TAU, r = 46 + c * 96, x = 200 + Math.cos(t) * r, y = 222 + Math.sin(t) * r * 0.3; if (q > 0.01) one(lerp(x < 200 ? -30 : 430, x, q), y, SAM, 4 + e * 1.4, 1, now); }
    },
    heard({ s, now }) {
      // 先是隔着她听；现在他的声音直接到每个人那里
      const k = ramp(s, 1.6, 5); sky(0.75); far(130, 0.7); ground(136, '#222b48'); haze(92, 196, 170, 110, 1.2); jesus(92, 196, now, 11, 1, 3); const wx = lerp(176, 196, k), wy = lerp(198, 256, k); woman(wx, wy, now, 7.6); if (k < 1) say(wx, wy, 0, now, WOMAN, 1 - k, 40, 12, 0.45); [[264, 172], [290, 194], [262, 214], [312, 172], [330, 206], [298, 232], [350, 184], [254, 240], [372, 218], [346, 240], [410, 196], [440, 228]].forEach(([x, y], n) => { const q = ramp(s, 1.8 + n * 0.22, 3 + n * 0.22); if (q > 0) { shape([[106, 194], [(106 + x) / 2, (194 + y) / 2 - 34, 106 + (x - 116) * q, 194 + (y - 194) * q]]); ink(GOLD, 0.6 * q, 1.4); const u = (now * 0.4 + n * 0.13) % 1; if (q > 0.98) light(lerp(110, x - 8, u), lerp(194, y, u) - Math.sin(Math.PI * u) * 17, 2, HOLY, Math.sin(Math.PI * u)); haze(x, y, 32 * q, 24 * q, q); } one(x, y, SAM, 5.2, 1 - q * 0.9, now); light(x, y, 5.6, GOLD, q); });
    },
    home({ s, now }) {
      // 自己的家乡：他走过去，一扇扇门在他旁边关上
      const k = ramp(s, 0.2, 6.4), x = lerp(-10, 350, k); day(0.4); far(96, 0.8); ground(150, '#262f4c'); haze(x, 226, 90, 54, 1.1); [-150, -30, 90, 210, 330, 450].forEach((hx, n) => { const o = 1 - ramp(x, hx - 70, hx - 14); house(hx, 190, 1.35, now, { stair: 0, lit: 0.1 + o * 0.9 }); if (o > 0.1) folk(hx, 182, o, 5); if (o < 0.95) box(hx - 11.5, 190 - 41, 23 * (1 - o), 41, '#6a4c34', WOOD, 1, 1.4); }); road((t) => [L + t * (R - L), 238], 30, 30, 0.7); prints((q) => [lerp(-20, x - 10, q), 242], 1, GOLD, 1, 0.06); jesus(x, 226, now, 9.6, 1, 3);
    },
    welcome({ s, now }) {
      const k = ramp(s, 0.2, 5.2); day(0.65); lake(112, 146, now); g.fillStyle = '#2a3a50'; g.fillRect(L, 142, R - L, 500); seg(L, 142, R, 142, STONE, 0.8, 1.3); tufts(156, 100, now, 60); village(330, 160, 0.62, 0.7, now); olive(56, 178, 1.05, now); const x = lerp(20, 188, k); haze(x, 218, 100, 60, 1); prints((q) => [lerp(-20, x - 12, q), 236], 1, GOLD, 1, 0.09); jesus(x, 218, now, 9.6, 1, 3); for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 41], t = -1.35 + a * 2.7, r = 40 + c * 90, tx = 192 + Math.cos(t) * r, ty = 220 + Math.sin(t) * r * 0.36, q = ramp(s, 0.2 + d * 1.6, 3 + d * 2), fx = lerp(320 + a * 40, tx, q), fy = lerp(168, ty, q); folk(fx, fy - Math.abs(Math.sin(now * 3 + n)) * 4 * (q > 0.95 ? 1 : 0.4), 1, 4.6 + d); }
    },
    sick({ s, now }) {
      // 迦百农：孩子躺着，烧得厉害，光一点点弱下去；父亲出门去找耶稣
      const k = ramp(s, 0.6, 6); sickroom(now, 1); box(344, 126, 50, 80, '#0d1428', WOOD, 1, 2.2); haze(369, 176, 50, 50, 0.8); boy(196, 198, lerp(0.8, 1, k), now, 10); one(92, 214, LAMP, 5.6, 1, now); const x = lerp(256, 368, k), y = lerp(272, 206, k); prints((q) => [lerp(246, x - 10, q), lerp(284, y + 16, q)], 1, CHIEF, 1, 0.12); one(x, y, CHIEF, 9, 1, now);
    },
    beg({ s, now }) {
      // 他一路往上赶到迦拿，伏在耶稣面前；想的是家里那一点快灭的光
      const k = ramp(s, 0.2, 3.4), w = ramp(s, 3.2, 5.6); day(0.55); far(118, 0.8); ground(124, '#28324f'); village(60, 132, 0.4, 0.5, now); tufts(140, 120, now, 60); const Q = curve([-20, 288], [40, 220], [110, 250], [196, 236]); road(Q, 34, 24, 0.8); const [x, y] = Q(lerp(0.1, 0.96, k)); prints(Q, lerp(0.1, 0.96, k), CHIEF, 1, 0.055, 0); jesus(270, 208, now, 10, 1, 3); one(x, y - 10 + w * 10, CHIEF, 8.8, 1, now); say(x, y - 6, -0.3, now, CHIEF, w, 46, 14, 0.4); if (w > 0) fade(w, () => { haze(132, 128, 84, 56, 1, '200,84,64'); at(140, 150, 0, () => { g.scale(0.62, 0.62); J.pallet(0, 0, 1); boy(0, -36, 1, now, 10); }); for (const [a, c, r] of [[168, 186, 4], [180, 204, 2.6]]) { ell(a, c, r, r); fill('rgba(220,150,150,0.6)'); } });
    },
    word({ s, now }) {
      // 一句话从迦拿出去，越过山，落到湖边那间屋里；那一点光亮了
      const k = ramp(s, 0.8, 4.4), w = ramp(s, 4.2, 6.2); day(0.45); lake(150, 178, now); shape([[L, 150], [-60, 116, 40, 120], [130, 126, 190, 160], [230, 182, 300, 184], [R, 184], [R, 700], [L, 700]]); g.closePath(); fill('#26304e'); ink(STONE, 0.8, 1.3); village(-20, 126, 0.42, 0.5, now); house(320, 232, 1.25, now, { stair: 0, lit: 0.25 + 0.75 * w }); haze(320, 214, 40 + 100 * w, 34 + 66 * w, 1.2, w > 0.3 ? GOLD : '200,84,64'); one(320, 220, BOY, lerp(4.6, 7.6, w), lerp(0.45, 1, w), now); jesus(92, 208, now, 10.4, 1, 3); one(134, 226, CHIEF, 7.6, 1, now); const P = curve([98, 200], [140, 60], [270, 60], [318, 206]); for (let m = 0; m < 34; m++) { const q = k - m * 0.013; if (q > 0 && k < 0.999) { const [x, y] = P(q); light(x, y, 4.4 - m * 0.12, m ? GOLD : HOLY, 1 - m / 36); } }
    },
    trust({ s, now }) {
      // 他没看见什么，就凭这句话转身回去；那句话像一盏灯照着他的路
      const k = ramp(s, 0.2, 6.4); sky(0.95); moon(330, 40, 0.8); lake(120, 160, now); shape([[L, 128], [-40, 118, 60, 150], [150, 186, 230, 190], [320, 194, R, 190], [R, 700], [L, 700]]); g.closePath(); fill('#1d2643'); ink(STONE, 0.7, 1.2); village(-20, 134, 0.4, 0.6, now); house(366, 200, 0.62, now, { stair: 0, lit: 1 }); const Q = curve([30, 164], [80, 250], [220, 210], [330, 236]); road(Q, 12, 30); jesus(6, 160, now, 6.6, 1, 2); const t = lerp(0.06, 0.88, k), [x, y] = Q(t), z = 0.6 + t * 0.5; prints(Q, t, CHIEF, z, 0.05, 0); haze(x + 16, y, 90 * z, 50 * z, 1.2); one(x, y - 7, CHIEF, 9 * z, 1, now); light(x + 20 * z, y - 12, 4 * z, HOLY, 1);
    },
    meet({ s, now }) {
      // 第二天，奴仆们从下面迎上来，隔老远就喊
      const k = ramp(s, 0.2, 4.6), w = ramp(s, 4.4, 6.4); day(0.7); lake(112, 150, now); g.fillStyle = '#2a3650'; g.fillRect(L, 146, R - L, 500); seg(L, 146, R, 146, STONE, 0.8, 1.3); village(348, 164, 0.5, 0.6, now); tufts(160, 100, now, 60); road((t) => [L + t * (R - L), 238 - t * 18], 34, 30, 0.8); const x = lerp(0, 158, k); one(x, 222, CHIEF, 9, 1, now); prints((q) => [lerp(-20, x - 12, q), 242], 1, CHIEF, 1, 0.09); for (let n = 0; n < 4; n++) { const sx = lerp(380 + n * 26, 216 + n * 21, k), sy = 214 + (n % 2) * 14; one(sx, sy - Math.abs(Math.sin(now * 5 + n)) * 5, LAMP, 5.8, 1, now); if (n < 2) say(sx, sy, Math.PI, now + n, LAMP, 1, 38, 11, 0.42); } haze(x, 222, 110 * w, 70 * w, 1.2 * w); if (w > 0) fade(w, () => { sun(112, 62, 12, now); for (let n = 0; n < 7; n++) { const t = Math.PI * (1.08 + n * 0.105); light(200 + Math.cos(t) * 150, 126 + Math.sin(t) * 88, n === 6 ? 5.4 : 2.6, n === 6 ? GOLD : LAMP, 1); } });
    },
    hour({ s, now }) {
      // 两边对上了：同一个日头，左边他说「活着」，右边烧退了
      const k = ramp(s, 1.4, 4.4), w = ramp(s, 4.4, 7); g.fillStyle = '#1d2643'; g.fillRect(L, -400, R - L, 1100); day(0.8); far(128, 0.8); ground(134, '#28324f'); const sx = 200 + Math.sin(-0.5 + ramp(s, 0, 2.4) * 0.72) * 70; sun(sx, 44, 15, now); for (const [x, r] of [[92, 128], [310, 128]]) { shape([[sx, 60], [(sx + x) / 2, 88, x, 146]]); ink(GOLD, 0.65, 1.6); } jesus(74, 200, now, 9.6, 1, 3); one(124, 214, CHIEF, 7.4, 1, now); say(74, 200, 0.1, now, GOLD, 1, 26, 14, 0.5); box(196, 146, 240, 122, '#141b34', STONE, 1, 2.2); seg(190, 146, 442, 146, STONE, 1, 3.4); for (let n = 0; n < 12; n++) { ell(206 + n * 20, 152, 3, 3); fill('#7a5a3a'); } lamp(222, 184, now, 1, 0.8); at(312, 250, 0, () => { J.pallet(0, 0, 0.8); }); haze(312, 214, 40 + 70 * k, 34 + 40 * k, 1.1 * k); boy(312, 214, 1 - k, now, 9); [[252, 192], [274, 178], [352, 178], [376, 194]].forEach(([x, y], n) => { const q = ramp(s, 4.6 + n * 0.4, 5.8 + n * 0.4); haze(x, y, 34 * q, 24 * q, q); folk(x, y, 1 - q, 5); light(x, y, 5.6, GOLD, q); });
    },
    second({ s, now }) {
      // 头一件是水变成酒，第二件是孩子活过来；他的光离开席子，到父亲旁边
      const k = ramp(s, 0.4, 3), w = ramp(s, 2, 6); sky(0.85); far(104, 0.7); ground(110, '#222c49'); g.save(); g.translate(-66, -72); g.scale(1.3, 1.3); haze(96, 214, 110 * k, 70 * k, 0.9 * k, '214,100,120'); haze(286, 208, 130 * w + 30, 80 * w + 20, 1.2); stoneJar(92, 236, 0.62, 1, '186,62,98', 0); stoneJar(128, 242, 0.66, 1, '186,62,98', 0); jesus(196, 178, now, 11, 1, 3); J.pallet(297, 262, 0.56); one(236, 226, CHIEF, 9, 1, now); one(lerp(297, 258, w), lerp(240, 224, w) - Math.abs(Math.sin(w * 12)) * 6, BOY, 7.4, 1, now); for (const [x, y] of [[188, 246], [212, 256], [238, 254]]) { haze(x, y, 26 * w, 18 * w, w); one(x, y, LAMP, 4.8, 1, now); } g.restore();
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
