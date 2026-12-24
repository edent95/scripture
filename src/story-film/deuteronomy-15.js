// 《申命记》第 15 章故事版的画面：第七年免债、向穷弟兄松开手、放奴仆自由、头生的牛羊。
// 光色照第 1、12 章：百姓、主人 蓝白；穷人 小一点、暗一点的蓝白，得了帮助就亮起来；奴仆 天青 SERVE；外族 灰绿 GUEST。上帝没有样子，只有光。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, MUD, SAND, STRAW, WOOD, lawland } from './deuteronomy-12.js';
import { GUEST } from './deuteronomy-14.js';

const RND = (() => { const r = seeded(1511); return Array.from({ length: 900 }, () => r()); })();
const SERVE = '120,204,220';

export const BEATS = [
  { at: '每满七年，要施行一次豁免', set: 'release', dur: 8, p: {} },
  { at: '你要借给许多国', set: 'lend', dur: 7, p: {} },
  { at: '哪一座城里有一个穷兄弟', set: 'open', dur: 7.5, p: {} },
  { at: '也不可在心里起一个卑鄙的念头', set: 'shut', dur: 7.5, p: {} },
  { at: '因为那地上的穷人不会断绝', set: 'many', dur: 7.5, p: {} },
  { at: '一个希伯来男人或女人被卖给你', set: 'free', dur: 8, p: {} },
  { at: '不可让他空着手走', set: 'gifts', dur: 7.5, p: {} },
  { at: '你要记住，你在埃及地做过奴隶', set: 'egypt', dur: 7.5, p: {} },
  { at: '我不离开你', set: 'door', dur: 7.5, p: {} },
  { at: '不要觉得为难', set: 'wage', dur: 7.5, p: {} },
  { at: '牛群羊群里头一个生的', set: 'first', dur: 7, p: {} },
  { at: '每一年，一家人把它带到', set: 'yearly', dur: 7.5, p: {} },
  { at: '要是瘸了腿、瞎了眼', set: 'lame', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = lawland(K), { M, J, O, S, F, bend, fade, field, glow, hands, holy, kin, one, patch, quad, shape } = W;
  /** 记债的陶片，q 裂成两半几成 */
  const sherd = (x, y, k, q = 0, n = 0) => { for (const e of [-1, 1]) at(x + e * q * 13 * k, y + q * 5 * k, e * q * 0.7, () => { g.scale(k, k); path(e < 0 ? [[-24, -15], [-3, -19], [2, -8], [-4, 2], [1, 17], [-18, 16], [-26, 3]] : [[-3, -19], [20, -14], [26, 2], [15, 18], [1, 17], [-4, 2], [2, -8]]); g.closePath(); fill(n % 2 ? '#8a5f46' : '#7a5240'); ink('246,206,164', 1, 1.3); for (let m = 0; m < 4; m++) { const X = e < 0 ? -19 : 5, Y = -9 + m * 6.4; seg(X, Y, X + 7 + ((m * 5 + n) % 4) * 1.6, Y + 1 - (m % 2) * 2, '36,20,16', 1, 1.7); } }); };
  /** 房门的近景：门框、门板往里开几成。门槛中间在 (x, y)，约 80 宽 120 高 */
  const door = (x, y, open, lit = 1) => { quad([[x - 40, y], [x - 40, y - 112], [x + 40, y - 112], [x + 40, y]], '#0c0f1c'); const q = g.createLinearGradient(0, y - 112, 0, y); q.addColorStop(0, `rgba(170,110,60,${0.7 * lit * open})`); q.addColorStop(1, `rgba(255,216,140,${0.95 * lit * open})`); g.fillStyle = q; g.fillRect(x - 40, y - 112, 80, 112); const w = lerp(80, 16, open); quad([[x - 40, y], [x - 40, y - 112], [x - 40 + w, y - 112 + open * 6], [x - 40 + w, y + open * 5]], '#5c4028', WOOD, 1, 1.4); for (let n = 1; n < 5; n++) seg(x - 40 + (w * n) / 5, y - 110, x - 40 + (w * n) / 5, y, WOOD, 0.4, 1); for (const v of [-88, -26]) seg(x - 40, y + v, x - 40 + w, y + v + open * 2, WOOD, 1, 3); for (const e of [-1, 1]) quad([[x + e * 40, y + 2], [x + e * 40, y - 114], [x + e * 51, y - 114], [x + e * 51, y + 2]], '#6a4a2e', WOOD, 1, 1.4); quad([[x - 58, y - 112], [x - 58, y - 126], [x + 58, y - 126], [x + 58, y - 112]], '#6a4a2e', WOOD, 1, 1.4); };
  const wall = (y = 214, c = '#372f3e') => { J.day(0.2); g.fillStyle = c; g.fillRect(L - 300, 34, R - L + 600, y - 34); for (let n = 0; n < 110; n++) { const x = L + RND[n] * (R - L), v = 44 + RND[n + 110] * (y - 54); shape([[x, v], [x + 9, v + 2, x + 18 + RND[n] * 14, v]]); ink(MUD, 0.4, 1); } seg(L - 300, 34, R + 300, 34, MUD, 1, 4); M.earth(y, '#33303a', SAND, 0.6); };
  return {
    release({ s, now }) {
      // 太阳走过七回，债主手里牵着的绳子一根根松开，记债的陶片都裂成两半；欠债的光亮起来
      const n7 = Math.min(6.999, ramp(s, 0, 4.2) * 7), d = n7 % 1, k = ramp(s, 3.8, 6.6); field(now, { gy: 150, k: 0.4 }); if (s < 4.2) J.sun(lerp(30, 370, d), 92 - Math.sin(Math.PI * d) * 56, 11, now); for (let n = 0; n < 7; n++) { const a = ramp(n7, n + 0.3, n + 0.9); if (a > 0) F.sheaf(88 + n * 37, 180, 0.72, a); } one(70, 214, LAMP, 8, 1, now); [[210, 226], [270, 214], [334, 230]].forEach(([x, y], n) => { const q = ramp(k, n * 0.2, 0.55 + n * 0.2); if (q < 1) S.rope([78, 216], [lerp(x - 26, 150, q), lerp(y - 4, 250, q)], 10 + 14 * q, 1 - ramp(q, 0.6, 1)); one(x, y - 6, LAMP, 5.6, lerp(0.45, 1, q), now); sherd(lerp(110, 104 + n * 58, 1), 252, 0.72, q, n); });
    },
    lend({ s, now }) {
      // 从一间亮着的屋子，一袋袋粮食、银子往四面的外邦人家送去，没有一样往回要
      const k = ramp(s, 0.2, 5.8); sky(0.8); J.ridge(136, 40, { seed: 2 }); M.earth(138, '#26383a', LEAF, 0.4); J.tufts(144, 100, now, 60, LEAF); O.home(200, 214, 0.95); glow(200, 194, 110, 0.5, GOLD); [[50, 166, '236,150,120'], [350, 164, '180,150,230'], [36, 244, '120,200,170'], [366, 244, '214,190,120'], [-90, 204, '226,140,170'], [500, 200, '150,200,150']].forEach(([x, y, c], n) => { const t = cl(k * 1.3 - n * 0.04), X = lerp(200, x, t), Y = lerp(226, y + 6, t); M.prints((q) => [lerp(200, x, q), lerp(226, y + 8, q)], t, GOLD, 0.7, 0.09); M.hamlet(x, y, 0.6, c, 0.3 + 0.7 * ramp(t, 0.8, 1)); if (t < 0.97) { n % 2 ? J.sack(X, Y, 0.6) : W.silver(X, Y, 7, 0.8); one(X + 12, Y - 8, LAMP, 4, 1, now); } }); kin(200, 250, now, 0.6);
    },
    open({ s, now }) {
      // 门关着，门外一点暗暗的光，空篮子；门打开了，粮食倒进他的篮子
      const o = ramp(s, 0.8, 2.4), q = ramp(s, 2.6, 5.8); wall(214); door(150, 214, o); if (o > 0) glow(170, 190, 110, 0.6 * o, GOLD); one(158, 194, LAMP, 7.6, o, now); if (o > 0.6) J.sack(192, 226, 1.1); X0(270, 238, q); one(312, 222, LAMP, 6, lerp(0.42, 1, q), now); if (q > 0 && q < 1) for (let n = 0; n < 26; n++) { const t = (now * 0.9 + RND[n]) % 1; ell(lerp(204, 268, t) + RND[n + 30] * 6, lerp(206, 226, t) - Math.sin(Math.PI * t) * 26, 1.8, 1.3); fill(`rgb(${STRAW})`); }
    },
    shut({ s, now }) {
      // 第六年的太阳落下去，门闩上了；屋里粮食堆着，门外那点暗光喊出来的话一直往天上升
      const d = ramp(s, 0, 2.4), k = ramp(s, 2, 6); J.day(0.35 * (1 - d)); if (d < 1) J.sun(lerp(300, 352, d), lerp(90, 170, d), 13, now, 1 - ramp(d, 0.7, 1)); J.ridge(170, 40, { seed: 4 }); M.earth(172, '#292838', SAND, 0.4); quad([[20, 226], [20, 96], [190, 96], [190, 226]], '#2c2634', MUD, 1, 1.6); seg(14, 96, 196, 96, MUD, 1, 4); quad([[28, 218], [28, 106], [182, 106], [182, 218]], '#3a2c2c', SAND, 0.5, 1); glow(86, 170, 90, 0.35, GOLD); for (const [x, y, c] of [[50, 216, 0], [76, 216, 1], [102, 216, 0], [62, 192, 0], [90, 192, 1], [76, 168, 0]]) c ? O.pot(x, y, 27) : J.sack(x, y, 0.92); one(142, 196, LAMP, 7, 0.8, now); quad([[182, 224], [182, 128], [193, 128], [193, 224]], '#5c4028', WOOD, 1, 1.4); for (const v of [150, 200]) seg(178, v, 197, v, WOOD, 1, 4); O.basket(262, 246, 1.2, '#171522'); one(300, 230, LAMP, 5.4, 0.5, now); for (let n = 0; n < 24; n++) { const t = (now * 0.16 + RND[n]) % 1; ell(300 + (RND[n + 30] - 0.5) * 30 * t, lerp(222, 10, t), 2, 2); fill(`rgba(${LAMP},${k * Math.sin(Math.PI * t)})`); } glow(300, 8, 90, 0.5 * k, GOLD);
    },
    many({ s, now }) {
      // 夜里，一间间屋前坐着暗暗的光；有人提着篮子一家家走过去，走到哪里，哪里亮起来
      const k = ramp(s, 0, 7); sky(0.9); J.ridge(134, 40, { seed: 8 }); M.earth(136, '#26303a', PALE, 0.4); const H = [[60, 176], [152, 166], [250, 172], [342, 178], [330, 240], [226, 236], [122, 242], [30, 246]]; H.forEach(([x, y], n) => { const a = ramp(k * 8, n + 0.5, n + 1.1); O.home(x, y, 0.42, { lit: 0.12 + 0.88 * a }); if (a > 0) glow(x + 34, y + 8, 40, 0.5 * a, GOLD); one(x + 32, y + 6, LAMP, 4.6, lerp(0.35, 1, a), now); if (a > 0.5) O.basket(x + 46, y + 14, 0.5, '#c8a45c'); }); for (const [x, y] of [[-70, 200], [480, 190], [-170, 226], [560, 230]]) { O.home(x, y, 0.42, { lit: 0.2 }); one(x + 32, y + 6, LAMP, 4.6, 0.4, now); } const [x, y] = bend(H.map(([a, b]) => [a + 26, b + 18]))(k); one(x, y, LAMP, 6.4, 1, now); O.basket(x - 12, y + 6, 0.62, '#c8a45c'); O.basket(x + 12, y + 8, 0.6, '#c8a45c');
    },
    free({ s, now }) {
      // 六块地一块块犁好、长出麦子；第七块空着，他放下犁，走出院门，往亮处去
      const k = ramp(s, 0, 4.2) * 6, v = ramp(s, 4.4, 7.4); field(now, { gy: 146, k: lerp(0.3, 0.6, v) }); glow(410, 150, 200, 0.8 * v, GOLD); for (let n = 0; n < 7; n++) { const x = 34 + (n % 4) * 74 + (n > 3 ? 30 : 0), y = n < 4 ? 190 : 230; patch(x, y, 66, 26, n < 6 ? '#5a5030' : '#3c4638', 4); const a = n < 6 ? ramp(k, n, n + 1) : 0; if (a > 0) M.wheat(x, y - 8, 40, now, 0.62 * a); } const i = Math.min(5, Math.floor(k)), f = k - i, X = 34 + (i % 4) * 74 + (i > 3 ? 30 : 0), Y = i < 4 ? 190 : 230; F.plough(v > 0 ? 206 : X - 14 + f * 30, v > 0 ? 246 : Y, 0.62); const px = v > 0 ? lerp(196, 372, v) : X - 26 + f * 30, py = v > 0 ? lerp(222, 218, v) : Y - 12; one(px, py, v > 0.4 ? '255,240,206' : SERVE, 7, 1, now); if (v > 0) M.prints((t) => [lerp(200, px - 8, t), 234], 1, GOLD, 1, 0.1); for (const e of [0, 1]) seg(318, 250 - e * 74, 318, 224 - e * 74, WOOD, 1, 5); one(60, 250, LAMP, 6, 1, now);
    },
    gifts({ s, now }) {
      // 他往外走，身后羊、一袋袋麦子、一罐罐酒跟着装上驴背
      const a = ramp(s, 0, 2), b = ramp(s, 1.2, 3.4), k = ramp(s, 3.6, 7.2), dx = 40 * k; field(now, { gy: 146, k: 0.5 }); J.floor(80, 190, 0.56, { heap: 1 - 0.4 * b }); J.press(340, 168, 0.42, { juice: 1 }); J.donkey(196 + dx, 238, 1.05, 1, now, k > 0 && k < 1 ? 1 : 0); for (const [x0, y0, x1, y1, d, c] of [[90, 190, 178, 206, 0, 0], [70, 194, 202, 206, 0.4, 0], [340, 180, 190, 190, 0.8, 1]]) { const t = ramp(s, 1 + d, 2.6 + d), x = lerp(x0, x1, t) + dx * (t >= 1 ? 1 : 0), y = lerp(y0, y1, t) - Math.sin(Math.PI * t) * 30; c ? J.jar(x, y, 30) : J.sack(x, y, 0.8); } for (const [x0, x1, y] of [[-20, 104, 246], [-60, 132, 254], [-40, 76, 252]]) S.beast('sheep', lerp(x0, x1, a) + dx * 0.9, y, 0.66, a < 1 || (k > 0 && k < 1) ? now * 5 : 0); one(300 + dx, 236, SERVE, 7.4, 1, now); one(40, 226, LAMP, 7, 1, now); glow(236 + dx, 220, 100, 0.35, GOLD);
    },
    egypt({ s, now }) {
      // 从前：河边、烈日，一排排刚打好的泥砖，蓝白的光搬着；一道光照下来，他们离开砖堆往外走
      const k = ramp(s, 2, 6.8); J.day(0.6 - 0.2 * k); J.sun(70, 52, 14, now, 1 - k * 0.6); O.pyramid(306, 152, 0.7); O.pyramid(378, 152, 0.46); O.nile(152, 172, now); M.earth(172, '#5a4636', SAND, 0.7); O.stack(70, 214, 5, 5, 16, 8); O.stack(172, 210, 5, 4, 16, 8); O.mudpit(96, 246, 48, 9, now); for (const [x, y] of [[196, 236], [226, 240], [256, 234]]) O.mould(x, y, 0.7); W.beam(250, 200, now, ramp(s, 1.4, 3), 24); for (let n = 0; n < 24; n++) { const x0 = 40 + RND[n] * 230, y0 = 196 + RND[n + 40] * 56, d = RND[n + 80] * 0.25, t = cl(k * 1.3 - d), x = lerp(x0, 330 + RND[n + 120] * 170, t), y = lerp(y0, 226 + RND[n + 160] * 30, t); light(x, y, 4.2, LAMP, lerp(0.6, 1, t)); if (t < 0.02 && n % 3 === 0) O.quad([[x - 7, y + 9], [x + 7, y + 9], [x + 7, y + 4], [x - 7, y + 4]], '#7a5a44', MUD, 1, 1); } M.recall(s, now);
    },
    door({ s, now }) {
      // 门开着，外面是路；他走到门口又转回来，挨着门站住。门板上扎着一把锥子
      const a = ramp(s, 0, 1.8), b = ramp(s, 2, 4), c = ramp(s, 4, 5.2); wall(214); quad([[162, 214], [162, 92], [238, 92], [238, 214]], '#1c2c4c'); g.save(); g.beginPath(); g.rect(162, 92, 76, 122); g.clip(); K.hills(176, 100, 320, 1); g.fillStyle = '#2b4438'; g.fillRect(150, 176, 110, 50); M.prints((t) => [200 + Math.sin(t * 5) * 8, lerp(212, 180, t)], 1, SAND, 0.8, 0.12); g.restore(); for (const x of [156, 244]) quad([[x - 6, 216], [x - 6, 88], [x + 6, 88], [x + 6, 216]], '#6a4a2e', WOOD, 1, 1.4); quad([[142, 90], [142, 76], [258, 76], [258, 90]], '#6a4a2e', WOOD, 1, 1.4); quad([[250, 217], [250, 92], [322, 86], [322, 224]], '#5c4028', WOOD, 1, 1.6); for (const u of [268, 286, 304]) seg(u, 90, u, 220, WOOD, 0.45, 1); for (const v of [112, 196]) seg(250, v, 322, v, WOOD, 1, 3.4); const x = b > 0 ? lerp(214, 290, b) : lerp(110, 214, a); glow(92, 170, 110, 0.4, GOLD); O.lamp(60, 156, 0.8, now); quad([[42, 166], [80, 166], [76, 173], [46, 173]], '#5a4038', SAND, 1, 1.1); kin(92, 236, now, 0.9); one(x, lerp(226, 238, b), SERVE, 7.4, 1, now); if (c > 0) { const q = lerp(44, 0, c), X = 276 + q, Y = 160 - q * 0.35; ell(277, 161, 3, 3); fill('rgba(20,14,14,0.8)'); seg(X, Y, X + 26, Y - 9, '40,30,30', c, 5); seg(X, Y, X + 26, Y - 9, '236,240,255', c, 3); seg(X + 25, Y - 9, X + 48, Y - 17, '40,26,20', c, 12); seg(X + 25, Y - 9, X + 48, Y - 17, WOOD, c, 9); }
    },
    wage({ s, now }) {
      // 左边是雇工六年的工钱，一堆银子；右边一样的两堆，是他做的工。主人看过，让开门口，他走了
      const a = ramp(s, 0, 2.2), b = ramp(s, 1.4, 3.6), k = ramp(s, 4, 7); field(now, { gy: 150, k: 0.42 }); O.home(200, 194, 0.95); for (const [x, q] of [[70, a], [252, b], [326, b]]) { O.mat(x, 242, 32, 9); W.silver(x, 244, Math.max(0, Math.floor(17 * q)), 1.45, 3); } one(70, 212, GUEST, 6, 1, now); const X = lerp(290, 420, k); one(X, 212, SERVE, 7.4, 1, now); one(lerp(210, 168, k), 214, LAMP, 7, 1, now); if (k > 0) M.prints((t) => [lerp(292, X - 8, t), 224], 1, SERVE, 1, 0.14);
    },
    first({ s, now }) {
      // 一头小公牛、一只小公羊，亮着，在草地上走；犁和轭放在一边，割毛的刀放下了
      const k = ramp(s, 1, 6.2); field(now, { gy: 146, k: 0.5 }); F.plough(66, 238, 0.95); S.beast('ox', 90, 190, 0.8); glow(lerp(112, 238, k), 200, 80, 0.7, GOLD); S.beast('ox', lerp(112, 238, k), 226, 0.86, k < 1 ? now * 5 : 0); glow(lerp(230, 330, k), 236, 60, 0.6, GOLD); S.beast('sheep', lerp(230, 330, k), 246, 0.9, k < 1 ? now * 6 : 0); W.level(352, 206, 56, 0.8); W.knife(330, 188, 0.8, 1.62); one(lerp(120, 178, k), 246, LAMP, 6, 1, now); W.beam(lerp(112, 238, k), 190, now, 0.5 * k, 20);
    },
    yearly({ s, now }) {
      // 一家人领着头生的羊羔上山；树从开花到结果又一轮，他们又来了
      const c = Math.min(2.999, ramp(s, 0, 7.4) * 3), d = c === 2.999 || s >= 7.4 ? 0.74 : c % 1, yr = Math.floor(c); field(now, { gy: 150, k: 0.42 }); holy(262, 74, 180, 176, now, { k: 0.46 }); J.ground(174, '#2f4a3a'); F.olive(46, 238, 0.95, now, yr >= 1 ? 1 : 0); const P = bend([[-30, 252], [70, 250], [170, 240], [250, 206], [262, 160], [250, 104]]); M.prints(P, 1, SAND, 1, 0.028); const [x, y] = P(d), z = lerp(1, 0.42, d); S.beast('sheep', x + 20 * z, y, 0.72 * z, now * 5); glow(x + 20 * z, y - 10 * z, 40 * z, 0.6, GOLD); [[-6, -6, 6], [-22, 2, 5.6], [-36, -5, 3.8], [-50, 3, 4.4]].forEach(([u, v, r]) => one(x + u * z, y + v * z - 4, LAMP, r * z, 1, now)); for (let n = 0; n <= yr; n++) F.sheaf(330 + n * 24, 252, 0.8);
    },
    lame({ s, now }) {
      // 一只瘸腿的羊没有上山，慢慢走回家门；院里锅架着，盆里的水一样倒在地上
      const k = ramp(s, 0, 4), q = ramp(s, 3.6, 6.6); field(now, { gy: 140, k: 0.4 }); holy(342, 100, 70, 152, now, { k: 0.2 }); J.ground(158, '#33483a'); O.home(82, 208, 1); O.cauldron(196, 226, 0.6, now, { heat: q }); const x = lerp(330, 256, k), h = Math.abs(Math.sin(now * 3)) * 4 * (k < 1 ? 1 : 0); S.beast('sheep', x, 232 - h, 1, k < 1 ? now * 3 : 0, -1); seg(x - 9, 224 - h, x - 9, 233 - h, STRAW, 1, 5); seg(x - 9, 221 - h, x - 6, 234, WOOD, 1, 2); one(x + 40, 222, LAMP, 6.4, 1, now); hands([[150, 240, 5], [172, 252, 4]], now); if (q > 0) { ell(112, 250, 26 * ramp(q, 0.2, 1), 5 * ramp(q, 0.2, 1)); fill('rgba(92,46,52,0.95)'); W.flow(100, 226, 110, lerp(226, 250, cl(q * 4)), '150,58,74', now, 4); } at(92, 222, 0.9 * ramp(s, 3, 3.8), () => O.bowl(0, 0, 0.36, 0.01));
    },
  };
  /** 篮子，q 装了几成粮食 */
  function X0(x, y, q) { if (q > 0.02) { shape([[x - 22, y - 20], [x - 10, y - 22 - 22 * q, x, y - 22 - 20 * q], [x + 12, y - 22 - 20 * q, x + 22, y - 20]]); g.closePath(); fill('#c89a4c'); ink(STRAW, 1, 1.1); } O.weave(x, y, 1.9); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
