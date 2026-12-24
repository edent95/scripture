// 《约翰福音》第 16 章故事版的画面：要走的人、过不多久、不再打比方。
// 妇人生产那一刻只画一户人家从黑夜到天亮，窗里多出一点小小的光。
// 光的说法照第 1、13 章：耶稣 金，彼得 橙，别的门徒 蓝白；世界上的众人 灰蓝，害他们的 红；圣灵 一只鸽子的光影；这世界的王 一团红黑的影。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, JOHN, RND, STONE, WOOD } from './john-1.js';
import { RED, talk } from './john-13.js';

const GREY = '132,146,184';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('是为了让你们不至于跌倒', 'stumble', 7.5),
  b('人要把他们赶出会堂', 'synagogue', 7.5),
  b('都以为自己是在事奉上帝', 'offer', 7.5),
  b('想得起他说过', 'recall', 7),
  b('却没有人问我', 'sorrow', 7),
  b('我要是去了，就派他到你们这里来', 'swap', 8.5),
  b('因为他们不信他', 'sin', 7.5),
  b('在义这件事上', 'right', 7.5),
  b('已经被审判了', 'judged', 7.5),
  b('可是你们现在承受不了', 'load', 7),
  b('他要在全部的真理上引导你们', 'guide', 8.5),
  b('而是听到什么就说什么', 'hear', 7.5),
  b('因为他要从耶稣这里领受', 'take', 8),
  b('过不多久，你们就看不见我了', 'while', 9),
  b('我们不明白他在说什么', 'murmur', 7),
  b('就问他们，是不是在为这句话', 'knows', 6.5),
  b('你们要痛哭、哀号', 'weep', 9),
  b('女人生孩子的时候忧愁', 'birth', 10),
  b('你们的喜乐没有人能夺走', 'again', 8),
  b('求吧，就会得到', 'bowls', 7.5),
  b('而要把父的事明明白白地告诉他们', 'veil', 7.5),
  b('因为父自己爱你们', 'loves', 7),
  b('到了世界上；我又要离开世界', 'arch', 8.5),
  b('一句比方也不打了', 'plain', 7),
  b('你们要被驱散', 'scatter', 8, { go: 1 }),
  b('其实我不是独自一人', 'scatter', 7, { go: 1, with: 1 }),
  b('在世界上你们有苦难', 'gale', 8),
  b('我已经胜了世界', 'won', 8.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { scatter: { go: 0, with: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const T = talk(K), { altar, arc, bowl, box, curve, day, dove, fade, far, friend, glow, ground, haze, high, house, jesus, lamp, land, one, prints, rings, road, rolled, say, seat, shade, shape, stone, tufts, village } = T;
  const dim = (x, y, r = 4, a = 1) => { ell(x, y, r, r); fill(`rgba(84,96,132,${a})`); ink(GREY, 0.85 * a, 1); };
  /** 卷起来、系着绳的一卷书：一头看得见一圈一圈的卷口 */
  const scrollUp = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.roundRect(-20, -8, 40, 16, 4); fill('#c8b083'); ink('250,232,190', 1, 1.2); for (const e of [-9, 7]) seg(e, -8, e, 8, '150,60,50', 1, 2); ell(20, 0, 5, 8); fill('#a88f62'); ink('250,232,190', 1, 1.1); ell(20, 0, 3, 5); ink('96,74,48', 1, 1); ell(20, 0, 1.2, 2.2); ink('96,74,48', 1, 1); });
  /** 一束光沿着 P(t) 过去 */
  const beam = (P, k, now, c, n0 = 7, w = 9, a = 0.8) => { for (let n = 0; n < n0; n++) { const e = n - (n0 - 1) / 2, F = (t) => { const [x, y] = P(t); return [x + e * w * 0.35 * (0.4 + t), y + e * w * 0.35 * (0.4 + t) + Math.sin(t * 8 + now * 2 + n) * 2.4]; }; let was = F(0); for (let m = 1; m <= 16; m++) { const q = F((m / 16) * k); seg(...was, ...q, n % 2 ? GOLD : c, a, 1.4); was = q; } } };
  const drop = (x, y, now, n, a) => { const q = (((now * 0.55 + n * 0.37) % 1) + 1) % 1; ell(x, y + 8 + q * 20, 1.7, 2.8); fill(`rgba(150,190,240,${a * (1 - q)})`); };
  const team = (Q, now, k = 1, pet = 3, r = 5.4) => Q.forEach(([x, y], n) => { haze(x, y, 28 * k, 20 * k, 0.7 * k); friend(n === pet ? 0 : 1, x, y, now, r); });

  return {
    stumble({ s, now }) {
      // 夜路上有石头和一个坑，他先走过去，把灯放在旁边；后面的人看见了，绕过去
      const P = curve([-20, 268], [120, 262], [210, 190], [420, 178]), a = ramp(s, 0.1, 3), c = ramp(s, 2.8, 7.2); sky(0.7); far(146, 0.6); ground(152, '#151d38'); tufts(166, 90, now, 40); road(P, 40, 14); const O = [[0.3, 0], [0.55, 1], [0.78, 2]]; O.forEach(([t, n]) => { const [x, y] = P(t), k = ramp(a, t - 0.06, t + 0.06), z = 1.5 - t * 0.7; haze(x, y, 70 * k, 46 * k, 1.3 * k); if (n === 1) { ell(x, y + 3, 17 * z, 6 * z); fill('#04060e'); ink(STONE, 0.9, 1.3); } else stone(x, y + 2, z * 1.1, n + 3); lamp(x + 24 * z, y - 9 * z, now, k, 0.8 * z); }); const G = (t) => { const [x, y] = P(t); let d = 0; for (const [o] of O) d = Math.max(d, Math.exp(-(((t - o) / 0.06) ** 2))); return [x, y - 6 - d * 20 * (1.3 - t * 0.5)]; }; const [x, y] = G(lerp(0.12, 0.97, a)); jesus(x, y, now, 9 - a * 2.4, 1, 3); prints((t) => G(t * c * 0.9), 1, LAMP, 0.8, 0.05); for (let n = 7; n >= 0; n--) { const [u, v] = G(Math.max(0.02, c * 0.92 - n * 0.045 + 0.04)); friend(n === 2 ? 0 : 1, u, v, now, 5.6 - c); }
    },
    synagogue({ s, now }) {
      // 一世纪的会堂：石头厅，靠墙的石凳，当中一张读经的石桌。几个人被赶到门外，门关上
      const k = ramp(s, 1.2, 5.4), D = ramp(s, 5.2, 6.4); sky(0.9); ground(222, '#171f3a'); box(20, 70, 250, 152, '#2b3554', STONE, 1, 1.8); box(12, 62, 266, 10, '#4a4a56', STONE, 1, 1.4); { const q = g.createLinearGradient(0, 80, 0, 216); q.addColorStop(0, 'rgba(110,84,66,0.9)'); q.addColorStop(1, 'rgba(178,132,82,0.9)'); box(32, 82, 226, 134, q); } for (let y = 94, m = 0; y < 180; y += 12, m++) { seg(32, y, 258, y, STONE, 0.2, 0.6); for (let x = 32 + (m % 2) * 14; x < 258; x += 28) seg(x, y, x, y + 12, STONE, 0.14, 0.6); } for (const x of [76, 206]) { box(x - 7, 92, 14, 110, '#565a72', STONE, 1, 1.2); box(x - 11, 86, 22, 7, '#6a6e86', STONE, 1, 1.1); } for (let n = 0; n < 3; n++) box(32, 186 + n * 10, 226, 10, ['#525670', '#484c66', '#3e425c'][n], STONE, 0.9, 1); box(122, 176, 38, 26, '#6a6e86', STONE, 1, 1.3); rolled(141, 171, 0.7, 0); lamp(141, 112, now, 1, 0.8); box(250, 150, 26, 72, '#0a1022', STONE, 1, 1.6); fade(1 - D, () => box(252, 152, 22, 70, 'rgba(230,176,104,0.55)')); if (D > 0) box(252, 152, 22 * D, 70, '#6a4a30', WOOD, D, 1.3);
      for (const [x, y] of [[46, 176], [62, 188], [94, 178], [112, 190], [172, 188], [188, 177], [222, 188]]) one(x, y, RED, 5, 0.95, now); say(188, 177, 0.1, now, RED, k * (1 - D), 60, 14, 0.4); const S0 = [[150, 206], [176, 208], [200, 206], [226, 208]], S1 = [[372, 246], [346, 236], [326, 252], [302, 240]]; S0.forEach(([x, y], n) => { const q = cl(k * 1.5 - (3 - n) * 0.15), u = lerp(x, S1[n][0], q), v = lerp(y, S1[n][1], q ** 2) - Math.sin(q * Math.PI) * 8; friend(n === 2 ? 0 : 1, u, v, now, 6); });
    },
    offer({ s, now }) {
      // 他们在祭坛前烧祭，自以为在事奉；旁边却有一点光被他们围住，灭了
      const k = ramp(s, 1.8, 5.8); sky(0.7); ground(200, '#1a1c36'); haze(278, 150, 150, 110, 1); altar(278, 214, 1.15, now, 1); for (let n = 0; n < 12; n++) { const q = (now * 0.16 + n / 12) % 1; haze(278 + Math.sin(q * 5 + n) * 16, 130 - q * 170, 24 + q * 34, 16 + q * 18, 0.6 * (1 - q), '176,168,170'); } for (const [x, y] of [[214, 210], [228, 230], [342, 212], [328, 232]]) one(x, y, RED, 6, 1, now); [-2.6, -1.2, 2.5, 1, 0].forEach((a, n) => { const r = lerp(76, 27, k); one(108 + Math.cos(a) * r, 222 + Math.sin(a) * r * 0.62, RED, 6, 1, now); if (n === 0 || n === 3) T.club(108 + Math.cos(a) * r + 6, 218 + Math.sin(a) * r * 0.62, 0.5, 0.8); }); const d = ramp(s, 5, 6.6); haze(108, 222, 50 * (1 - d) + 1, 36 * (1 - d) + 1, 1 - d); friend(1, 108, 222, now, 7, 1 - d); if (d > 0) { ell(108, 222, 6, 6); fill(`rgba(40,48,76,${d})`); ink(LAMP, 0.5 * d, 1); }
    },
    recall({ s, now }) {
      // 下面是以后：一个人在黑墙边；他想起来今晚的样子，心里就亮了
      const k = ramp(s, 1.4, 4.8), x = 262, y = 222; sky(0.6); g.fillStyle = '#161c36'; g.fillRect(L, 130, R - L, 600); box(-500, 130, 1400, 76, '#222a46', STONE, 0.8, 1.3); for (let v = 142, m = 0; v < 206; v += 13, m++) { seg(L, v, R, v, STONE, 0.2, 0.7); for (let u = L + (m % 2) * 18; u < R; u += 36) seg(u, v, u, v + 13, STONE, 0.15, 0.7); } fade(0.06 + 0.94 * k, () => { haze(130, 62, 170, 74, 1.2); jesus(130, 48, now, 10, 1, 3); arc(130, 62, 78, 24, 11, 0, 1).forEach(([u, v], n) => friend(n === 3 ? 0 : 1, u, v, now, 4)); }); for (let n = 0; n < 5; n++) { const q = 0.15 + n * 0.17; haze(lerp(x, 176, q), lerp(y - 12, 100, q), 8 + n * 5, 6 + n * 3.4, 1.4 * k, '220,206,170'); } haze(x, y, 100 * k, 70 * k, 1.2 * k); one(x, y, LAMP, lerp(5, 9, k), lerp(0.5, 1, k), now); light(x, y, 4, GOLD, k); for (const u of [336, 362, 392]) one(u, 230, RED, 4.4, 0.6, now);
    },
    sorrow({ s, now }) {
      // 他已经走到门边要走了；没有一个人问，每个人都低下去，被一层蓝灰压着
      const k = ramp(s, 0.6, 4.6); T.room(now, { FY: 172, door: 344, open: k, win: 0 }); lamp(56, 92, now, 1 - 0.6 * k, 0.8); g.fillStyle = `rgba(16,24,58,${0.5 * k})`; g.fillRect(L * 2, -400, 3000, 1200); [[40, 196], [74, 222], [108, 198], [140, 226], [172, 200], [206, 224], [238, 200], [62, 246], [120, 250], [180, 248], [244, 244]].forEach(([x, y], n) => { const v = y + 8 * k; haze(x, v - 4, 36, 28, 1.1 * k, '60,84,150'); friend(n === 4 ? 0 : 1, x, v, now, lerp(6, 4.8, k), lerp(1, 0.6, k)); if (k > 0.5) drop(x + 4, v, now, n, k); }); jesus(lerp(282, 344, k), lerp(198, 186, k), now, 9.4, 1, 3);
    },
    swap({ s, now }) {
      // 他上去了，帮助者就从那里下来；一上一下
      const a = ramp(s, 0.2, 3.4), c = ramp(s, 3.6, 7.8); sky(1); high(0.9); ground(200, '#18213e'); jesus(116, lerp(186, 10, a), now, lerp(10, 7, a), 1, 3); for (let n = 1; n < 14; n++) { const y = lerp(186, 10, a) + n * 13; if (y < 190) { ell(116, y, 2, 3); fill(`rgba(${GOLD},${0.9 - n * 0.06})`); } } if (c > 0) { const x = 236, y = lerp(0, 146, c); haze(x, y, 180, 120, 1.2, HOLY); dove(x, y, lerp(0.6, 1.2, c), now * 0.6, ramp(c, 0, 0.1)); for (let n = 1; n < 10; n++) { const v = y - 26 - n * 13; if (v > -20) { ell(x, v, 2, 3); fill(`rgba(${HOLY},${0.8 - n * 0.08})`); } } } const Q = arc(220, 206, 150, 34, 11); team(Q, now, c); if (c > 0.8) Q.forEach(([x, y]) => light(x, y, 2.6, HOLY, ramp(c, 0.8, 1)));
    },
    sin({ s, now }) {
      // 帮助者的光照到一片人身上：他站在跟前，他们却全都背着他走开
      const k = ramp(s, 0.2, 3), w = ramp(s, 2.6, 7); sky(0.7); ground(168, '#171e3a'); dove(200, 56, 0.95, now * 0.6, 1); haze(200, 60, 150, 90, 1, HOLY); haze(230, 210, 260 * k, 100 * k, 1.1 * k, HOLY); jesus(74, 208, now, 11, 1, 3); say(74, 208, 0, now, GOLD, 1, 60, 18, 0.5); for (let m = 0; m < 3; m++) ring(74, 208, 30 + ((now * 10 + m * 9) % 27), GOLD, 0.5 * w, 1.1); for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 222], x = 116 + a * 80 + w * (130 + d * 90), y = 184 + c * 60; for (let m = 1; m < 5; m++) { ell(x - m * 8, y + 5, 2, 1.2); fill(`rgba(${GREY},${(0.7 - m * 0.13) * w})`); } dim(x, y, 5); }
    },
    right({ s, now }) {
      // 照到第二处：他顺着坡上去，走进父的光里；下面的人看不见他了，那里却更亮
      const k = ramp(s, 0.4, 5), H = (x) => 214 - 60 / (1 + Math.exp(-(x - 250) / 22)); sky(1); haze(300, 40, 330, 230, 0.8 + 0.5 * k); haze(300, 40, 160, 120, 0.8 + 0.6 * k, HOLY); glow(300, 44, 0.4 + 0.6 * k, now, 150); land(H, L, R, '#1a2543', LAMP); dove(74, 72, 0.9, now * 0.6, 1); beam((t) => [lerp(98, 272, t), lerp(74, 54, t)], ramp(s, 0.2, 2), now, HOLY, 5, 8, 0.6); const P = (t) => { const x = lerp(190, 300, cl(t * 1.6)), f = ramp(t, 0.6, 1); return [x, lerp(H(x) - 9, 44, f)]; }; for (let n = 0; n < 20; n++) { const t = n / 20; if (t < k) { const [x, y] = P(t); ell(x, y + 6, 2, 1.6); fill(`rgba(${GOLD},0.8)`); } } const [x, y] = P(k); jesus(x, y, now, lerp(9.4, 6, k), 1 - 0.75 * ramp(k, 0.8, 1), k > 0.8 ? 0 : 3); team([[42, 220], [70, 232], [98, 218], [124, 234], [150, 222], [60, 248], [106, 250]], now, 0.6);
    },
    judged({ s, now }) {
      // 照到第三处：那团红黑的影坐在高处的座位上；光照下来，座位翻了，它掉下来，缩成一点
      const k = ramp(s, 1.8, 4.4), w = ramp(s, 4, 6.8); sky(0.6); ground(214, '#171a34'); dove(74, 62, 0.95, now * 0.6, 1); haze(74, 62, 150, 90, 1, HOLY); beam((t) => [lerp(98, 262, t), lerp(66, 126, t)], ramp(s, 0.4, 2), now, HOLY, 9, 9, 0.75); haze(276, 140, 150 * ramp(s, 1, 2.4), 110 * ramp(s, 1, 2.4), 1, HOLY); for (let n = 0; n < 4; n++) box(226 + n * 12, 200 - n * 13, 104 - n * 24, 14, '#343c5c', STONE, 1, 1.2); at(lerp(278, 324, k), lerp(160, 210, k * k), 1.75 * k, () => seat(0, 0, 1.8, '#4a3038', '220,140,130')); shade(lerp(278, 366, k), lerp(130, 214, k * k) - Math.sin(k * Math.PI) * 14, lerp(1.2, 0.28, w), now, 1); if (w > 0) rings(366, 214, w, RED, 2, 10, now);
    },
    load({ s, now }) {
      // 他身边还有一大堆没有打开的话（书卷）；递过一捆，接的人就沉了下去，他又收回来，先不说
      const k = ramp(s, 0.6, 3), w = ramp(s, 4, 6.4); sky(0.8); high(0.5, 90, -10); ground(188, '#1a2240'); haze(100, 186, 150, 100, 1.1); for (const [x, y] of [[-44, 0], [0, 0], [44, 0], [-22, -19], [22, -19], [0, -38]]) scrollUp(96 + x, 238 + y, 1); jesus(98, 166, now, 10.5, 1, 3); const m = k * (1 - w), x = lerp(120, 262, m), y = lerp(180, 192 + 30 * k, m) - Math.sin(m * Math.PI) * 24, D = 24 * m; [[236, 212], [268, 206], [300, 212], [330, 204], [360, 214], [252, 236], [286, 238], [320, 236], [350, 240]].forEach(([u, v], n) => { const h = Math.max(0, 1 - Math.abs(u - 262) / 74) * D; if (h > 6) { ell(u, v + h * 0.4 + 9, 11, 2.6); fill('rgba(5,8,18,0.7)'); } friend(n === 3 ? 0 : 1, u, v + h * 0.4, now, 6 - h * 0.05, 1 - h * 0.018); }); for (const [e, f] of [[0, -9], [-20, 7], [20, 7]]) scrollUp(x + e, y + f - 8, 0.9);
    },
    guide({ s, now }) {
      // 他在前面领路：黑的地方一段一段亮开，山、水、村子都看得见了
      const k = ramp(s, 0.2, 7.6), X = lerp(20, 356, k); day(0.3); far(136, 1); ground(142, '#26345a'); K.dawn(0.25); village(120, 152, 0.5, 1, now); village(330, 150, 0.62, 1, now, 3); T.olive(62, 178, 0.9, now); T.olive(236, 172, 0.8, now); shape([[L, 206], [80, 196, 180, 214], [280, 232, 420, 204], [600, 190, R, 210], [R, 222], [600, 206, 420, 220], [280, 250, 180, 230], [80, 212, L, 222]]); g.closePath(); fill('#24507c'); ink('150,196,244', 0.8, 1); tufts(232, 40, now, 40); { const q = g.createLinearGradient(X - 30, 0, X + 110, 0); q.addColorStop(0, 'rgba(4,6,16,0)'); q.addColorStop(1, 'rgba(4,6,16,0.96)'); g.fillStyle = q; g.fillRect(X - 30, -500, 2600, 1400); } haze(X, 116, 150, 110, 1.1, HOLY); dove(X, 104, 1, now, 1); for (let n = 0; n < 10; n++) friend(n === 3 ? 0 : 1, X - 26 - n * 15, 244 + (n % 2 ? 7 : -3), now, 5.6); prints((t) => [lerp(-60, X - 40, t), 258], 1, LAMP, 0.7, 0.05);
    },
    hear({ s, now }) {
      // 高处来的声音先到他那里，他一样地传给他们；前面路上还没到的事，也一处一处点出来
      const a = ramp(s, 0.3, 2.4), c = ramp(s, 2.4, 4.6), d = ramp(s, 4.4, 7); sky(0.9); high(1, 200, -20); ground(196, '#18213e'); beam((u) => [200, lerp(-10, 72, u)], a, now, HOLY, 7, 9, 0.8); for (let n = 0; n < 9; n++) { const [x1, y1] = arc(160, 206, 110, 30, 9)[n]; beam((u) => [lerp(200, x1, u), lerp(112, y1 - 8, u)], c, now + n, HOLY, 3, 5, 0.6); } dove(200, 92, 1.05, now * 0.5, 1); haze(200, 92, 130, 80, 1, HOLY); team(arc(160, 206, 110, 30, 9), now, c, 3); for (const [n, x, y] of [[0, 312, 176], [1, 346, 168], [2, 380, 162]]) { const k = ramp(d, n * 0.3, n * 0.3 + 0.4); haze(x, y, 34 * k, 26 * k, 1.2 * k, HOLY); stone(x, y, 0.9 - n * 0.12, n); lamp(x, y - 15 + n * 2, now, k, 0.72 - n * 0.08); } prints((t) => [lerp(282, 392, t), lerp(192, 162, t)], d, HOLY, 0.7, 0.12);
    },
    take({ s, now }) {
      // 父的光到他那里；鸽子一趟一趟从他那里取一点金光，送到每个人那里
      const Q = arc(256, 208, 112, 32, 9), F = cl((s - 0.5) / 6.8) * 9, done = F >= 9, i = Math.min(8, Math.floor(F)), e = F - i, out = e < 0.55 ? e / 0.55 : 1 - (e - 0.55) / 0.45, v2 = Q[i], x = done ? 238 : lerp(128, v2[0] - 16, out), y = done ? 128 : lerp(112, v2[1] - 32, out) - Math.sin(out * Math.PI) * 14; sky(1); haze(76, 16, 240, 150, 1.2); haze(76, 16, 110, 74, 1.2, HOLY); ground(206, '#18213e'); beam((t) => [76, lerp(-10, 98, t)], 1, now, HOLY, 5, 7, 0.6); jesus(76, 114, now, 13, 1, 3); glow(76, 114, 0.4, now, 90);
      Q.forEach(([u, v], n) => { const q = ramp(F, n + 0.5, n + 0.7); for (let m = 0; m < 9; m++) { const t = m / 9; if (q > 0) { ell(lerp(98, u, t), lerp(118, v, t) - Math.sin(t * Math.PI) * 20, 1.4, 1.4); fill(`rgba(${GOLD},${0.4 * q})`); } } haze(u, v, 34 * q, 26 * q, 1.1 * q); friend(n === 3 ? 0 : 1, u, v, now, 5.8); light(u, v, 3.2, GOLD, q); }); haze(x, y, 90, 60, 0.9, HOLY); dove(x, y, 0.8, now, 1); if (!done && e < 0.55) light(x, y + 17, 4, GOLD, 1);
    },
    while({ s, now }) {
      // 他走到山后面，看不见了，天黑下来；过不多久，从山的另一边又出来，天也亮了
      const k = s < 5.4 ? 0.5 * ramp(s, 0.2, 2.8) : 0.5 + 0.5 * ramp(s, 5.4, 8.2), D = ramp(s, 1.8, 3.4) * (1 - ramp(s, 5, 7)), up = ramp(k, 0.66, 1), H = (x) => 206 - 84 * Math.exp(-(((x - 188) / 62) ** 4)) - 34 * Math.exp(-(((x - 262) / 44) ** 2)) - Math.sin(x * 0.09) * 3 * Math.exp(-(((x - 200) / 80) ** 4)), x = lerp(60, 346, k), y = 198 - Math.sin(k * Math.PI) * 12; day(0.35 * (1 - D) + 0.3 * up); K.dawn(0.7 * up); far(176, 0.6); ground(206, '#1a2442'); jesus(x, y, now, 11, 1, 3); land(H, 40, 360, '#1a2644', LAMP); ground(207, '#1a2442', 0); g.fillStyle = `rgba(4,6,18,${0.6 * D})`; g.fillRect(L * 2, -500, 3000, 1300); if (k > 0.82 || k < 0.18) jesus(x, y, now, 11, 1, 3); team(arc(200, 216, 130, 28, 11), now, 1 - D);
    },
    murmur({ s, now }) {
      // 他们凑成三堆，你看我我看你，话在中间乱绕，谁也说不清；他坐在远一点的地方
      const k = ramp(s, 0.2, 3.6); sky(0.8); ground(150, '#1a2240'); jesus(200, 116, now, 9, 1, 3); [[86, 214, [0, 1, 1, 1]], [204, 230, [1, 1, 1]], [320, 212, [1, 1, 1, 1]]].forEach(([x, y, Q], m) => { const r = lerp(46, 25, k); haze(x, y, 70, 46, 0.7, LAMP); const P = Q.map((c, n) => { const a = (n / Q.length) * TAU + 0.6 + m; return [x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 0.7, c]; }); P.forEach(([u, v, c], n) => { const [p, q] = P[(n + 1) % P.length], pts = []; for (let t = 0.2; t <= 0.8; t += 0.06) pts.push([lerp(u, p, t) + Math.sin(t * 20 + now * 4 + n) * 3, lerp(v, q, t) + Math.cos(t * 17 + now * 3 + n) * 3]); path(pts); ink(c ? LAMP : JOHN, 0.75 * k * (0.5 + 0.5 * Math.sin(now * 3 + n * 2 + m)), 1.3); friend(c, u, v, now, 6.4); }); for (let n = 0; n < 3; n++) { const q = (now * 0.35 + n / 3) % 1; haze(x + Math.sin(n * 4 + q * 4) * 12, y - 24 - q * 34, 16 + q * 10, 9 + q * 5, 1.4 * k * (1 - q), '150,164,204'); } });
    },
    knows({ s, now }) {
      // 他走过来；他们不再一堆一堆，都转过来围着他
      const k = ramp(s, 0.3, 4.6), y = lerp(116, 178, k); sky(0.9); high(0.3 + 0.3 * k); ground(150, '#1a2240'); haze(200, y, 220 * k + 60, 110 * k + 40, 1.1); const F = [[60, 200], [110, 196], [84, 228], [118, 230], [184, 226], [224, 226], [204, 246], [292, 202], [340, 198], [350, 226], [306, 232]]; arc(200, 190, 118, 48, 11, -0.08, 1.08).forEach(([u, v], n) => friend(n === 2 ? 0 : 1, lerp(F[n][0], u, k), lerp(F[n][1], v, k), now, 6)); jesus(200, y, now, lerp(9, 13, k), 1, 3); for (let m = 0; m < 3; m++) { const q = (now * 0.25 + m / 3) % 1; ell(200, y, 30 + q * 90, 12 + q * 40); ink(GOLD, 0.6 * k * (1 - q), 1.3); }
    },
    weep({ s, now }) {
      // 左边他们在哭，右边的人围着火庆祝；后来左边亮起来，盖过了右边
      const k = ramp(s, 0.2, 2.4), w = ramp(s, 4.4, 8); sky(0.7); ground(176, '#171f3b'); haze(320, 200, 150 * (1 - w * 0.7), 90 * (1 - w * 0.7), 1.1 * k, '232,150,96'); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + now * 0.9, x = 318 + Math.cos(t) * 58, y = 210 + Math.sin(t) * 26 - Math.abs(Math.sin(now * 4 + n)) * 9 * (1 - w); dim(x, y, 5, 1); if (w < 1) light(x, y, 4.4, '240,176,120', (1 - w) * 0.9); } T.fire(318, 222, 18, 34 * (1 - w * 0.7), now, 1 - w * 0.6); [[44, 200], [76, 192], [108, 202], [140, 194], [58, 224], [92, 220], [126, 226], [156, 218], [40, 246], [80, 246], [122, 248]].forEach(([x, y], n) => { const u = y + 6 * (1 - w) - Math.abs(Math.sin(now * 3.4 + n)) * 12 * w; if (w < 0.5) { haze(x, u, 34, 26, 1 - w * 2, '52,78,150'); drop(x - 4, u, now, n, k * (1 - w * 2)); drop(x + 4, u, now, n + 0.5, k * (1 - w * 2)); } haze(x, u, 40 * w, 32 * w, 1.2 * w); friend(n === 5 ? 0 : 1, x, u, now, lerp(4.8, 6.4, w), lerp(0.6, 1, w)); light(x, u, 3, GOLD, w); }); haze(98, 190, 220 * w, 130 * w, w);
    },
    birth({ s, now }) {
      // 只画一户人家：窗里的灯一夜不灭，云压着；天亮了，窗里多出一点小小的光，邻家也一家一家亮起来
      const k = ramp(s, 3.6, 7), w = ramp(s, 6, 8.6); day(0.04 + 0.7 * k); fade(1 - k, () => { g.save(); g.translate(Math.sin(now * 0.3) * 10, -10); K.clouds(1, 0); g.restore(); }); K.dawn(k); if (k > 0) { const y = lerp(180, 110, ramp(s, 4.6, 9.4)), a = ramp(s, 4.6, 6); haze(332, y, 120 * a, 90 * a, 1.2); light(332, y, 13, '255,236,190', a); } far(160, 0.7 + 0.3 * k); ground(172, '#141a34'); fade(k, () => ground(172, '#3a4060')); for (const [x, z] of [[20, 0.8], [372, 0.82], [-120, 0.9], [500, 0.9]]) house(x, 196, z, now, { stair: 0, lit: w * 0.9 }); T.olive(300, 226, 1.1, now); haze(170, 170, lerp(80, 230, w), lerp(56, 150, w), 1.1); box(92, 106, 156, 122, '#2b3554', STONE, 1, 1.7); fade(k, () => box(92, 106, 156, 122, '#48507a', STONE, 1, 1.7)); box(82, 98, 176, 9, '#4a4a56', STONE, 1, 1.3); for (let y = 120, m = 0; y < 228; y += 14, m++) { seg(92, y, 248, y, STONE, 0.2, 0.7); for (let x = 92 + (m % 2) * 16; x < 248; x += 32) seg(x, y, x, Math.min(228, y + 14), STONE, 0.15, 0.7); } box(208, 174, 26, 54, '#0c1226', STONE, 1, 1.3); box(203, 167, 36, 7, '#6a4a30', WOOD, 1, 1.1); fade(w, () => box(209, 175, 24, 53, 'rgba(250,206,130,0.7)')); box(122, 134, 44, 6, '#6a4a30', WOOD, 1, 1); for (let x = 98; x < 246; x += 15) { ell(x, 111, 2.8, 2.8); fill('#6a4a30'); ink(WOOD, 0.9, 0.8); } const f = 0.75 + 0.25 * Math.sin(now * 7), t = lerp(Math.sin(now * 8) * 2.2, 0, k); box(126, 142, 36, 32, `rgba(${Math.round(lerp(150, 255, w))},${Math.round(lerp(92, 224, w))},${Math.round(lerp(58, 150, w))},${lerp(0.55 * f + 0.2, 1, w)})`, STONE, 1, 1.8); one(138 + t, 162, LAMP, lerp(5, 7, w), lerp(0.75, 1, w), now); if (w > 0) { haze(153, 167, 34 * w, 26 * w, 1.2 * w, '255,252,240'); light(153, 167, 3.8 * w, '255,250,232', w); rings(153, 167, ramp(s, 7, 9), HOLY, 2, 8, now); }
    },
    again({ s, now }) {
      // 他回到他们中间；两边几团红伸过来想夺走他们的喜乐，碰到边就缩回去
      const k = ramp(s, 0.2, 3), w = ramp(s, 3, 4.6), D = 0.5 + 0.5 * Math.sin(now * 1.6); sky(1); K.dawn(0.35 * k); ground(188, '#1c2646'); haze(200, 196, 220 * k + 20, 100 * k + 10, 1.3 * k); jesus(200, lerp(30, 176, k), now, 11, 1, 3); arc(200, 194, 88, 40, 11, -0.1, 1.1).forEach(([x, y], n) => { const v = y - Math.abs(Math.sin(now * 3 + n)) * 5 * k; friend(n === 4 ? 0 : 1, x, v, now, 6); light(x, v, 3.2, GOLD, k); }); for (const e of [-1, 1]) for (const [n, y] of [[0, 164], [1, 200], [2, 234]]) { const x0 = 200 + e * 184, x1 = 200 + e * lerp(168, 122 + 14 * D, w); light(x0, y, 6, RED, w); const pts = []; for (let t = 0; t <= 1.001; t += 0.1) pts.push([lerp(x0, x1, t), y + Math.sin(t * 9 + now * 3 + n) * 4 * t]); path(pts); ink('206,74,66', 0.9 * w, 2.4); } if (w > 0) { ell(200, 204, 116, 62); ink(GOLD, 0.35 * w + 0.3 * w * (1 - D), 2); }
    },
    bowls({ s, now }) {
      // 他们端着空碗；高处落下来，一只只满了，满到溢出来
      sky(1); high(0.9); ground(180, '#1a2341'); [[52, 206], [106, 224], [164, 208], [222, 226], [280, 208], [340, 222]].forEach(([x, y], n) => { const k = ramp(s, 0.6 + n * 0.8, 2.4 + n * 0.8), v = ramp(k, 0.8, 1); for (let m = 0; m < 9; m++) { const q = (now * 0.5 + m / 9 + n * 0.17) % 1; ell(x + Math.sin(m * 3 + n) * 5, lerp(10, y - 6, q), 1.9, 3.2); fill(`rgba(${GOLD},${k * Math.sin(q * Math.PI)})`); } haze(x, y, 54 * k, 36 * k, 1.1 * k); bowl(x, y, 1.75, k, GOLD); if (v > 0) for (const e of [-1, 1]) { const q = (now * 0.7 + n * 0.2) % 1; ell(x + e * (21 + q * 4), y - 4 + q * 20, 1.8, 3); fill(`rgba(${GOLD},${v * (1 - q)})`); } friend(n === 2 ? 0 : 1, x - 27, y + 12, now, 5.6); });
    },
    veil({ s, now }) {
      // 高处的光前面本来隔着一层布，只看得见影影绰绰；布拉开，清清楚楚
      const k = ramp(s, 1.6, 6); sky(0.7); haze(200, 80, 300 * (0.5 + 0.5 * k), 190 * (0.5 + 0.5 * k), 1.3); haze(200, 80, 130, 90, 0.5 + k, HOLY); glow(200, 80, 0.2 + 0.8 * k, now, 160); light(200, 80, 24, HOLY, 0.35 + 0.65 * k); ground(196, '#18213e'); { const yb = lerp(180, 34, k), E = (x) => yb + Math.sin(x * 0.045 + now * 0.8) * 3 * (1 - k * 0.6) + Math.sin(x * 0.011) * 7; for (const x of [34, 366]) seg(x, 0, x + (x < 200 ? -5 : 5), 206, WOOD, 1, 4); shape([[30, 8], [200, 22, 370, 8]]); ink(WOOD, 1, 2); const A = [], T0 = (x) => 8 + Math.sin(((x - 30) / 340) * Math.PI) * 7; for (let x = 44; x <= 356; x += 12) A.push([x, T0(x)]); for (let x = 356; x >= 44; x -= 12) A.push([x, E(x)]); path(A); g.closePath(); fill('rgba(98,86,72,0.9)'); ink('214,200,176', 0.9, 1.3); for (let y = 26; y < yb - 6; y += 9) { const B1 = []; for (let x = 44; x <= 356; x += 12) B1.push([x, y + Math.sin(x * 0.045 + now * 0.8) * 2 + Math.sin(((x - 30) / 340) * Math.PI) * 5]); path(B1); ink('214,200,176', 0.2, 0.9); } const C = []; for (let x = 40; x <= 360; x += 10) C.push([x, E(x)]); path(C); ink('214,200,176', 1, 5 + 9 * k); path(C); ink('112,96,78', 1, 3 + 8 * k); } haze(200, 214, 240 * k, 60 * k, k); jesus(200, 204, now, 9.6, 1, 3); team([[60, 222], [90, 236], [122, 220], [152, 238], [248, 238], [280, 220], [310, 236], [342, 222]], now, k);
    },
    loves({ s, now }) {
      // 高处的光直接落到每一个人身上
      const Q = [[44, 204], [78, 228], [112, 202], [146, 230], [178, 206], [216, 232], [250, 204], [284, 230], [318, 204], [350, 228], [212, 184]]; sky(1); high(1.2); haze(200, -10, 260, 130, 1, HOLY); ground(182, '#18213e'); Q.forEach(([x, y], n) => { const t0 = ((n * 5) % 11) * 0.38, k = ramp(s, 0.4 + t0, 2.2 + t0), x0 = lerp(200, x, 0.5), P = (t) => [lerp(x0, x, t) + Math.sin(t * 5 + n) * 5 * (1 - t), lerp(-10, y, t)]; for (let e = -1; e <= 1; e++) { let was = P(0); for (let m = 1; m <= 14; m++) { const q = P((m / 14) * k); seg(was[0] + e * 2.4, was[1], q[0] + e * 2.4, q[1], e ? GOLD : HOLY, 0.6, 1.4); was = q; } } const h = ramp(k, 0.7, 1); haze(x, y, 44 * h, 34 * h, 1.2); friend(n === 3 ? 0 : 1, x, y, now, 6.2); light(x, y, 3.4, GOLD, h); });
    },
    arch({ s, now }) {
      // 从大光里下来，走过一段地上的路，又回到那片大光里
      const k = cl((s - 0.3) / 7.2), P = (t) => t < 0.34 ? [lerp(168, 56, Math.sin((t / 0.34) * 1.57)), lerp(-4, 234, (t / 0.34) ** 1.3)] : t < 0.66 ? [lerp(56, 344, (t - 0.34) / 0.32), 234 + Math.sin(((t - 0.34) / 0.32) * Math.PI) * 10] : [lerp(344, 232, 1 - Math.cos(((t - 0.66) / 0.34) * 1.57)), lerp(234, -4, 1 - Math.max(0, 1 - (t - 0.66) / 0.34) ** 1.3)]; sky(1); high(1); far(204, 0.5); ground(208, '#1a2442'); for (const [x, z] of [[120, 0.42], [282, 0.42], [200, 0.36]]) village(x, 212, z, 0.7, now, x); const A = []; for (let t = 0; t <= k; t += 0.01) A.push(P(t)); A.forEach(([u, v], n) => { if (n % 3) return; const a = Math.max(0.16, 1 - (A.length - n) / 34); ell(u, v, 2.1, 2.1); fill(`rgba(${GOLD},${a})`); }); prints((t) => { const [x, y] = P(0.34 + t * 0.32); return [x, y + 6]; }, cl((k - 0.34) / 0.32), GOLD, 1, 0.08); const [x, y] = P(k); jesus(x, y, now, 9.4, 1, 3); for (const [u, v] of [[128, 260], [160, 266], [236, 266], [270, 260]]) friend(u === 236 ? 0 : 1, u, v, now, 4.8);
    },
    plain({ s, now }) {
      // 雾散了，他们看清了他；一个个站近，高处的光和他连着
      const k = ramp(s, 0.3, 4.4); sky(1); high(0.4 + 0.6 * k); ground(190, '#1a2341'); jesus(200, 150, now, 14, 1, 3); glow(200, 150, 0.7 * k, now, 150); for (let n = 0; n < 12; n++) { const q = (now * 0.25 + n / 12) % 1; ell(200 + Math.sin(n * 4) * 8, lerp(-6, 136, q), 1.9, 2.8); fill(`rgba(${HOLY},${k * Math.sin(q * Math.PI)})`); } arc(200, 178, 132, 60, 11, -0.04, 1.04).forEach(([x, y], n) => { const u = lerp(x + (x - 200) * 0.3, x, k), v = lerp(y + 10, y, k); haze(u, v, 34 * k, 26 * k, k); friend(n === 5 ? 0 : 1, u, v, now, 6); if (n % 2 === 0) say(u, v, Math.atan2(150 - v, 200 - u), now + n, n === 5 ? JOHN : LAMP, k, 34, 10, 0.5); }); for (let n = 0; n < 18; n++) { const [a, c, d] = RND[n + 8]; haze(a * 460 - 30 + (a - 0.5) * 200 * k, 110 + c * 110, 80 + d * 50, 26 + d * 14, 0.9 * (1 - k), '128,142,180'); }
    },
    scatter({ s, now, p, B }) {
      // 一夜之间，他们往各处散了，每人躲回自己的屋里，留下他一个；后来看见，那片大光一直和他在一起
      const k = B.p.with ? 1 : ramp(s, 1.4, 6.6), w = p.with; sky(0.5 + 0.4 * w); high(1.2 * w); ground(150, '#121932'); const H = [[34, 172], [88, 160], [312, 160], [366, 172], [-60, 176], [460, 176], [30, 240], [96, 252], [304, 252], [370, 240], [200, 160]]; H.forEach(([x, y], n) => house(x, y, n < 4 || n === 10 ? 0.42 : 0.62, now, { stair: 0, lit: 0.1 + 0.3 * ramp(k, 0.8, 1) })); haze(200, 212, 100 + 180 * w, 60 + 90 * w, 1 + 0.3 * w); if (w > 0.01) { haze(200, 120, 160 * w, 260 * w, 1.1 * w, HOLY); glow(200, 208, 0.75 * w, now, 130); for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1; ell(200 + Math.sin(n * 3) * 26 * (1 - q * 0.6), lerp(-10, 196, q), 2, 3); fill(`rgba(${HOLY},${w * Math.sin(q * Math.PI)})`); } } H.forEach(([x, y], n) => { const a = (n / 11) * TAU, x0 = 200 + Math.cos(a) * 44, y0 = 212 + Math.sin(a) * 24, q = cl(k * 1.5 - ((n * 4) % 11) * 0.045); if (q > 0 && q < 1) prints((t) => [lerp(x0, x, t * q), lerp(y0, y - 3, t * q)], 1, LAMP, 0.7, 0.1); friend(n === 3 ? 0 : 1, lerp(x0, x, q), lerp(y0, y - 5, q), now, lerp(6, 3.6, q), lerp(1, 0.6, q)); }); jesus(200, 210, now, 11, 1, 3);
    },
    gale({ s, now }) {
      // 外面狂风卷着沙，树都弯了；他在的那一圈里，火苗一动不动
      const k = ramp(s, 0.4, 4); sky(0.5); ground(200, '#1a1e38'); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 40], x = ((a * 900 + now * (240 + d * 260)) % 900) - 300, y = 10 + c * 250; if (Math.hypot((x - 200) / 118, (y - 176) / 74) < 1.08) continue; seg(x, y, x + 34 + d * 40, y + Math.sin(now * 2 + n) * 5, n % 4 ? '150,140,150' : RED, 0.55, 1 + d); } for (const x of [26, 340]) at(x, 232, 0.34 + 0.08 * Math.sin(now * 6), () => { shape([[0, 0], [4, -40, 14, -76]]); ink(WOOD, 1, 5); for (let n = 0; n < 9; n++) { const y = -36 - n * 5, h = 18 + (n % 3) * 7; shape([[4 + n, y], [10 + h * 0.6, y - 10, 12 + h, y - 6 + Math.sin(now * 9 + n) * 4]]); ink(WOOD, 0.9, 1.4); for (let m = 1; m < 5; m++) { ell(6 + n + h * m * 0.22, y - 7 + (m % 2) * 5, 4, 2, 0.3); fill('#4a6e58'); } } }); haze(200, 176, 180 * (0.6 + 0.4 * k), 116 * (0.6 + 0.4 * k), 1.5); for (let n = 0; n < 3; n++) { ell(200, 178, (122 - n * 12) * (0.7 + 0.3 * k), (76 - n * 8) * (0.7 + 0.3 * k)); ink(GOLD, 0.55 - n * 0.15, 1.5); } jesus(200, 160, now * 0.3, 12, 1, 3); arc(200, 174, 84, 38, 11, -0.06, 1.06).forEach(([x, y], n) => friend(n === 4 ? 0 : 1, x + Math.sin(now * 14 + n) * 3 * (1 - k), y, now * 0.3, 5.6)); lamp(200, 206, now * 0.2, 1, 1);
    },
    won({ s, now }) {
      // 头上压着的一整片黑往上升、散掉，天大亮；底下一座座村子都在光里
      const k = ramp(s, 0.6, 6.4); day(0.05 + 0.85 * k); K.dawn(k); haze(200, 120, 460 * k, 300 * k, 1.2 * k); far(158, 1); ground(166, '#1a2140'); fade(k, () => ground(166, '#4a4c66')); for (const [x, y, z] of [[36, 182, 0.42], [364, 182, 0.42], [110, 176, 0.32], [290, 176, 0.32], [-70, 190, 0.5], [470, 190, 0.5]]) village(x, y, z, k, now, Math.abs(x)); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 60 + (e > 0 ? 20 : 0)]; haze(200 + e * a * 420, 10 + c * 120 - k * 260, 170, 60, 1.5 * (1 - k * 0.75), '10,6,18'); } if (k < 0.95) [[-130, 84], [-30, 62], [70, 92], [160, 66], [256, 90], [350, 64], [450, 88], [550, 66]].forEach(([x, y], n) => shade(x, y - 250 * k, 1.5, now + n, 0.8 * (1 - ramp(k, 0.4, 0.9)))); jesus(200, 196, now, 13, 1, 3); glow(200, 196, 0.6 * k, now, 140); arc(200, 206, 144, 36, 11).forEach(([x, y], n) => friend(n === 4 ? 0 : 1, x, y, now, 6));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
