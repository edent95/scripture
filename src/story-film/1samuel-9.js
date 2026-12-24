// 《撒母耳记上》第 9 章故事版的画面：扫罗为找驴遇见撒母耳。
// 光：扫罗 紫（这时还不是王，所以没有冠；上帝说选定他的几刻，头上只有一顶没落下来的空冠），父亲基士 橙黄，仆人 天青，
// 撒母耳 暖白带一根杖，打水的女孩 淡粉，百姓与客人 蓝白，非利士人 红。上帝不画样子，只有从上面来的金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { HANNAH, SAMUEL } from './1samuel-1.js';
import { STONE, WOOD } from './1samuel-5.js';
import { hill } from './1samuel-7.js';

const SAUL = '190,166,232', KISH = '240,178,96', SERVANT = '120,204,220', GIRL = HANNAH, FOE = '226,104,80', HAIR = '206,196,206';
const RND = (() => { const r = seeded(1909); return Array.from({ length: 500 }, () => r()); })();

export const BEATS = [
  { at: '名叫基士', set: 'kish', dur: 6, p: {} },
  { at: '比所有的人都高', set: 'tall', dur: 6.5, p: {} },
  { at: '起来去找那几头驴', set: 'lost', dur: 7, p: {} },
  { at: '他们走过以法莲山地', set: 'search', dur: 8, p: {} },
  { at: '反而为我们担忧', set: 'worry', dur: 6.5, p: {} },
  { at: '这城里有一位上帝的人', set: 'told', dur: 6.5, p: {} },
  { at: '袋子里的饼已经吃完了', set: 'bag', dur: 6, p: {} },
  { at: '一舍客勒银子的四分之一', set: 'silver', dur: 6.5, p: {} },
  { at: '他们就往那座城去了', set: 'go', dur: 6.5, p: {} },
  { at: '遇见几个出来打水的女孩', set: 'girls', dur: 6.5, p: {} },
  { at: '他没有到，百姓不吃', set: 'wait', dur: 6.5, p: {} },
  { at: '撒母耳迎面出来', set: 'meet', dur: 6.5, p: {} },
  { at: '明天这个时候', set: 'eve', dur: 7.5, p: {} },
  { at: '他们的呼求已经到了我这里', set: 'heard', dur: 7, p: {} },
  { at: '这就是我对你说的那个人', set: 'him', dur: 6.5, p: {} },
  { at: '先见的家在哪里', set: 'where', dur: 6, p: {} },
  { at: '已经找到了', set: 'found', dur: 6.5, p: {} },
  { at: '以色列一切所渴望的', set: 'desire', dur: 7, p: {} },
  { at: '是以色列最小的支派之一', set: 'least', dur: 7, p: {} },
  { at: '让他们坐在客人的首位', set: 'hall', dur: 7, p: {} },
  { at: '我对你说过要放在你那里的', set: 'cook', dur: 6.5, p: {} },
  { at: '把大腿和上面连着的拿起来', set: 'serve', dur: 6, p: {} },
  { at: '扫罗就和撒母耳一起吃了饭', set: 'eat', dur: 6.5, p: {} },
  { at: '撒母耳在房顶上和扫罗说话', set: 'roof', dur: 7, p: {} },
  { at: '起来吧，我送你上路', set: 'rise', dur: 6.5, p: {} },
  { at: '仆人就先走了', set: 'ahead', dur: 7, p: {} },
  { at: '要让你听见上帝的话', set: 'word', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, jar, moon, path, ring, seg, sky } = K;
  const H = hill(K), { circlet, above, bowl, box, crown, curve, day, fade, fire, haze, house, lamp, land, loaf, mat, olive, one, prints, quad, rings, road, room, say, seat, shape, samuel, smoke, stoneAltar, tears, tufts, village } = H;
  const folk = (x, y, r = 5, a = 1, now = 0) => one(x, y, LAMP, r, a, now);
  const saul = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, SAUL); one(x, y, SAUL, r, a, now); };
  const man = (x, y, r, now, a = 1) => one(x, y, SERVANT, r, a, now);
  const oldSam = (x, y, now, r = 9, a = 1) => { fade(a, () => { shape([[x + r * 1.9, y + r * 2.1], [x + r * 2.1, y - r * 0.4, x + r * 1.7, y - r * 2]]); ink(WOOD, 1, 2.6); seg(x + r * 1.3, y - r * 1.9, x + r * 2.2, y - r * 2.1, WOOD, 1, 2.6); }); samuel(x, y, now, r, a); };
  /** 驴，头朝右 */
  const donkey = (x, y, k, step = 0, dir = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k * dir, k); for (const [lx, ph] of [[-22, 0], [-16, 2.2], [14, 1.1], [20, 3.3]]) { const w = Math.sin(step + ph) * 6 * (step ? 1 : 0); seg(lx, -24, lx + w, 0, HAIR, 1, 4.4); seg(lx, -24, lx + w, -1, '92,84,104', 1, 2.4); } shape([[-28, -40], [-6, -46, 18, -41], [28, -52, 34, -60], [44, -60, 54, -44], [52, -38, 44, -42], [38, -42, 32, -30], [24, -20, 10, -20], [-14, -18, -26, -24], [-32, -30, -28, -40]]); g.closePath(); fill('#5c5468'); ink(HAIR, 1, 1.5); shape([[18, -41], [25, -48, 32, -59]]); ink('60,52,70', 1, 3); for (const e of [0, 6]) { shape([[33 + e, -58], [27 + e, -74, 31 + e, -81], [38 + e, -71, 38 + e, -58]]); g.closePath(); fill('#5c5468'); ink(HAIR, 1, 1.3); } ell(43, -51, 1.4, 1.4); fill('#141020'); shape([[-28, -38], [-38, -30, -36, -18]]); ink(HAIR, 1, 2); ell(-36, -15, 2, 4); fill('#3c3448'); }));
  /** 石头垒的矮墙：驴圈 */
  const stones = (x0, x1, y, h = 22) => { for (let m = 0; m * 10 < h; m++) for (let x = x0 + (m % 2) * 7, n = 0; x < x1; x += 14, n++) { ell(x, y - m * 9 - 5, 7.6, 5.4); fill('#4a5472'); ink(STONE, 0.9, 1); } };
  /** 驴蹄印 */
  const hooves = (P, t0, t1, a = 1) => { for (let q = t0, n = 0; q < t1; q += 0.035, n++) { const [x, y] = P(q); for (const d of [-1.7, 1.7]) { ell(x + d, y + (n % 2 ? 3.4 : -2), 1.1, 2); fill(`rgba(${HAIR},${0.85 * a})`); } } };
  /** 城门：两座石墩子、一根横木。门脚下的中间在 (x, y) */
  const gateway = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (let q = -92, m = 0; q < 0; q += 13, m++) for (const [a, b] of [[L - 200, -44], [44, R + 200]]) { seg(a, q, b, q, STONE, 0.22, 0.7); } for (const e of [-1, 1]) { box(e < 0 ? -84 : 44, -128, 40, 128, '#3a4468', STONE, 1, 1.7); for (let q = -116, m = 0; q < 0; q += 12, m++) { seg(e < 0 ? -84 : 44, q, e < 0 ? -44 : 84, q, STONE, 0.35, 0.8); seg((e < 0 ? -64 : 64) + (m % 2) * 9 - 4, q, (e < 0 ? -64 : 64) + (m % 2) * 9 - 4, q + 12, STONE, 0.3, 0.8); } seg(e < 0 ? -90 : 38, -129, e < 0 ? -38 : 90, -129, STONE, 1, 3); } box(-46, -128, 92, 30, '#3a4468', STONE, 1, 1.4); for (const q of [-118, -108]) seg(-46, q, 46, q, STONE, 0.35, 0.8); seg(-50, -129, 50, -129, STONE, 1, 3); box(-50, -100, 100, 9, '#7a5a34', WOOD, 1, 1.6); });
  const wall = (y, h) => { g.fillStyle = '#28335a'; g.fillRect(L, y - h, R - L, h); seg(L, y - h, R, y - h, STONE, 1, 2.4); };
  /** 祭肉：一条后腿，骨头露在一头 */
  const leg = (x, y, k, a = 0) => at(x, y, a, () => { g.scale(k, k); shape([[-44, -2], [-46, -18, -26, -20], [-4, -20, 12, -11], [28, -8, 46, -12], [50, -8, 46, -5], [28, -1, 12, 1], [-10, 6, -28, 6], [-42, 6, -44, -2]]); g.closePath(); fill('#8e4f3c'); ink('255,206,164', 1, 1.6); seg(44, -8, 53, -10, '244,236,214', 1, 4); ell(54, -10.5, 2.6, 2.4); fill('rgb(244,236,214)'); for (const d of [-30, -16, -2]) { shape([[d, -17], [d + 5, -8, d + 2, 2]]); ink('70,30,24', 0.8, 1.5); } });
  const dish = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); ell(0, 0, 50, 11); fill('#7a5236'); ink('240,196,140', 1, 1.8); ell(0, -2, 40, 7); ink('240,196,140', 0.5, 1); });
  const noKing = (x, y, r, a = 1) => circlet(x, y - r * 1.05, r / 9, a);
  return {
    kish({ now, s }) {
      const t = ramp(s, 0.6, 3); day(0.45); land(166); house(128, 224, 1.35, now, { stair: -1 }); olive(20, 206, 0.8, now); donkey(262, 240, 0.62); donkey(318, 244, 0.64, 0, -1); donkey(352, 240, 0.6); stones(228, 390, 254, 14); one(128, 236, KISH, 10, 1, now); rings(128, 236, 1 - t, KISH, 2, 16, now); saul(lerp(128, 186, t), lerp(214, 244, t), 9 * t, now, t); tufts(250, 20, now, 40);
    },
    tall({ now, s }) {
      const t = ramp(s, 0.4, 3.2); day(0.45); land(150); g.fillStyle = '#28335a'; g.fillRect(L, 158, R - L, 82); for (let y = 158, m = 0; y < 238; y += 13, m++) { seg(L, y, R, y, STONE, m ? 0.2 : 1, m ? 0.7 : 3); for (let x = L + (m % 2) * 14; x < R; x += 28) seg(x, y, x, y + 13, STONE, 0.16, 0.7); } H.ground(240, '#1b2745'); for (let n = 0; n < 15; n++) { if (n === 7) continue; const x = 18 + n * 26 + RND[n] * 6, y = 184 + RND[n + 9] * 14; folk(x, y, 6.6, 1, now); ell(x, 246 + (n % 3) * 4, 9, 2.4); fill('rgba(10,14,30,0.7)'); } saul(200, lerp(190, 134, t), 11.5, now); ell(200, 250, 14, 3.4); fill('rgba(10,14,30,0.8)'); // 别人都在院墙的影子里，只有他高出墙头
    },
    lost({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 3, 6.6); day(0.45); land(150, 1); house(66, 204, 0.86, now, { stair: -1 }); const P = curve([190, 226], [240, 220], [310, 190], [440, 166]); stones(112, 176, 244, 24); for (const [x, y] of [[186, 242], [196, 248], [210, 243], [204, 254]]) { ell(x, y, 7, 5); fill('#4a5472'); ink(STONE, 0.9, 1); } hooves(P, 0, 0.92); for (let n = 0; n < 3; n++) { const q = cl(t * 1.3 - n * 0.14), [x, y] = P(q); donkey(x, y + 6, lerp(0.6, 0.32, q), now * 5, 1, 1 - ramp(t, 0.8, 1)); } one(76, 220, KISH, 9, 1, now); say(76, 220, -0.05, now, KISH, 1 - k, 40, 14); const x = lerp(112, 258, k), y = lerp(232, 218, k); prints((q) => [lerp(106, x - 8, q), lerp(246, y + 12, q)], 1, SAUL, 1, 0.1); saul(x, y, 9, now); man(x - 26, y + 6, 6.6, now);
    },
    search({ now, s }) {
      const t = ramp(s, 0.2, 7.4); day(0.4); land(86, 1.1); g.fillStyle = '#1b2745'; g.fillRect(L, 122, R - L, 500); const S = [[70, 146], [268, 138], [326, 206], [120, 226]], Z = [[-30, 176], ...S, [40, 268]], P = (q) => { const m = Math.min(Z.length - 2, Math.floor(q * (Z.length - 1))), f = q * (Z.length - 1) - m, a = Z[m], b = Z[m + 1], u = f * f * (3 - 2 * f); return [lerp(a[0], b[0], f), lerp(a[1], b[1], u) + 14]; }; // 四处地方：山地、村子、树林、田野，都没有驴
      for (const [x, w, h] of [[36, 46, 38], [84, 54, 50], [122, 40, 30]]) { shape([[x - w, 150], [x - w * 0.3, 150 - h, x, 150 - h], [x + w * 0.3, 150 - h, x + w, 150]]); g.closePath(); fill('#22305a'); ink(PALE, 0.9, 1.2); } village(270, 142, 0.3, 0.7, now, 4); for (const [x, y, k] of [[296, 196, 0.55], [330, 190, 0.6], [364, 198, 0.55], [348, 214, 0.6]]) olive(x, y, k, now); ell(124, 222, 52, 10); fill('#4a4030'); H.wheat(216, 12, now, { n: 50, x0: 86, x1: 162, k: 0.5 }); prints(P, t, SAUL, 1, 0.014); S.forEach(([x, y], n) => { const q = ramp(t, (n + 0.85) / 5, (n + 1.15) / 5); ell(x, y + 10, 32, 9); ink(HAIR, 0.95 * q, 1.4); }); const [x, y] = P(Math.min(0.999, t)); saul(x, y - 5, 7.5, now); const [a, b] = P(Math.max(0, t - 0.03)); man(a, b - 3, 5.4, now);
    },
    worry({ now, s }) {
      const t = ramp(s, 1.4, 4.4); day(0.25); land(160); house(300, 214, 1, now, { stair: 1 }); one(300, 152, KISH, 9, 1, now); saul(78, 232, 9.5, now); man(48, 240, 7, now); say(78, 232, Math.PI, now, SAUL, 0.8, 26, 13); fade(1 - t, () => { donkey(338, 124, 0.44); donkey(372, 130, 0.42); for (let n = 1; n < 6; n++) { ell(lerp(300, 346, n / 6), lerp(148, 112, n / 6), 1.6, 1.6); fill(`rgb(${KISH})`); } }); for (let n = 1; n < 18; n++) if (n / 18 < t) { const q = n / 18; ell(lerp(300, 86, q), lerp(150, 222, q) - Math.sin(Math.PI * q) * 40, 1.9, 1.9); fill(`rgba(${KISH},1)`); } rings(300, 152, t, KISH, 3, 15, now); ring(78, 232, 17, KISH, t, 1.4); // 父亲心里记挂的，从驴换成了人
    },
    told({ now, s }) {
      const t = ramp(s, 1.4, 4.6); day(0.4); land(150, 1.2); village(296, 176, 0.84, 0.7, now, 5); saul(74, 226, 9.5, now); man(116, 234, 8, now); say(116, 234, -0.35, now, SERVANT, 1, 70, 14, 0.4); for (let n = 1; n < 12; n++) if (n / 12 < t) { ell(lerp(130, 288, n / 12), lerp(222, 118, n / 12), 1.8, 1.8); fill(`rgb(${GOLD})`); } samuel(296, 106, now, 8 * t, t); rings(296, 106, t, GOLD, 3, 15, now);
    },
    bag({ now, s }) {
      const t = ramp(s, 0.4, 2.2); day(0.35); land(170); saul(92, 218, 10, now); man(318, 224, 8, now); say(92, 218, 0, now, SAUL, 0.8, 34, 14); at(200, 160, lerp(0, Math.PI * 0.86, t), () => { shape([[-26, 34], [-38, -4, -16, -24], [-20, -36], [20, -36], [16, -24], [38, -4, 26, 34]]); g.closePath(); fill('#8d8064'); ink('244,232,200', 1, 1.8); ell(0, -36, 20, 5); fill('#3a3228'); ink('244,232,200', 1, 1.4); for (const e of [-14, 0, 14]) seg(e, -20, e * 1.4, 28, '244,232,200', 0.35, 0.9); }); for (let n = 0; n < 9; n++) { const q = ramp(s, 1.6 + n * 0.16, 2.8 + n * 0.16); fade(q * 3, () => { ell(176 + n * 9 + RND[n] * 7, lerp(200, 252 + (n % 3) * 4, q * q), 2.6, 1.8); fill('rgb(232,196,130)'); }); } mat(206, 262, 62, 1); // 口袋倒过来，只剩几粒饼屑
      for (let n = 0; n < 7; n++) { ell(170 + n * 11, 254 + (n % 2) * 4, 2.4, 1.6); fill(`rgba(232,196,130,${ramp(s, 2.6, 3.4)})`); }
    },
    silver({ now, s }) {
      const t = ramp(s, 0.6, 3); sky(0.7); land(206); haze(200, 128, 130, 100, 0.8, '222,230,244'); for (let n = 0; n < 4; n++) { const mine = n === 0, d = 3 + (mine ? 16 : 7) * t, c = n * Math.PI / 2 + Math.PI / 4, x = 200 + Math.cos(c) * d, y = 122 + Math.sin(c) * d; fade(mine ? 1 : 1 - 0.8 * t, () => { const P = [[x, y]]; for (let m = 0; m <= 8; m++) { const a = n * Math.PI / 2 + (m / 8) * Math.PI / 2, q = 46 + (RND[n * 9 + m] - 0.5) * 6; P.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } path(P); g.closePath(); fill('#a9b4cf'); ink('244,248,255', 1, 1.8); for (let m = 0; m < 4; m++) { ell(x + Math.cos(c) * (16 + m * 7) + (m % 2) * 7 - 3, y + Math.sin(c) * (16 + m * 7) - (m % 2) * 6 + 3, 2.4, 1.6); fill(m % 2 ? 'rgba(255,255,255,0.9)' : 'rgba(96,108,140,0.9)'); } }); } // 一舍客勒的银块切成四份，手里只有其中一份
      const k = ramp(s, 3, 4.6); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU, q = 34 + 3 * Math.sin(now * 2 + n); seg(232 + Math.cos(a) * q, 154 + Math.sin(a) * q, 232 + Math.cos(a) * (q + 10), 154 + Math.sin(a) * (q + 10), '244,248,255', 0.9 * k, 1.4); } man(142, 240, 9.5, now); saul(270, 236, 10, now); say(142, 240, 0, now, SERVANT, 1, 40, 15);
    },
    go({ now, s }) {
      const t = ramp(s, 0, 6); day(0.5); land(150, 1.2); village(318, 158, 0.76, 0.8, now, 5); const P = curve([-40, 262], [120, 268], [170, 210], [300, 168]); road(P, 34, 10); tufts(196, 66, now, 60); olive(60, 196, 0.8, now); olive(130, 184, 0.6, now); const q = lerp(0.12, 0.72, t), [x, y] = P(q), [a, b] = P(q - 0.07); prints(P, q, SAUL, 1, 0.04); saul(x, y - 7, lerp(9, 6.4, t), now); man(a, b - 4, lerp(7, 5, t), now); samuel(318, 92, now, 4.5, 0.6 + 0.4 * t);
    },
    girls({ now, s }) {
      const t = ramp(s, 0.2, 2.8); day(0.5); land(130, 1); shape([[L, 290], [L, 262], [60, 262], [230, 236, 330, 178], [R, 150], [R, 290]]); g.closePath(); fill('#1d2947'); ink(PALE, 0.8, 1.3); const Y = (x) => (x < 60 ? 262 : lerp(262, 178, ((x - 60) / 270) ** 1.35)); village(372, 172, 0.5, 0.9, now, 5); for (const [n, x1] of [[0, 190], [1, 226], [2, 262]]) { const x = lerp(x1 + 90, x1, t), y = Y(x) - 16; one(x, y, GIRL, 7.4, 1, now); jar(x, y - 9, 25, 1); if (n === 1) say(x, y, Math.PI, now + 1.5, GIRL, ramp(s, 3.4, 4.4), 36, 13); } const x = lerp(-20, 118, t); prints((q) => [lerp(-60, x, q), Y(lerp(-60, x, q)) - 4], 1, SAUL, 1, 0.09); saul(x, Y(x) - 17, 9.5, now); man(x - 30, Y(x - 30) - 13, 7, now); say(x, Y(x) - 17, -0.2, now, SAUL, ramp(s, 2.6, 3.4) * (1 - ramp(s, 4, 5)), 34, 14); { ell(52, 264, 30, 8); fill('#0c1122'); ink(STONE, 1, 1.4); for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU; ell(52 + Math.cos(a) * 30, 264 + Math.sin(a) * 8, 7, 4.4); fill('#59607c'); ink(STONE, 1, 1); } }
    },
    wait({ now, s }) {
      day(0.45); land(186); shape([[-60, 290], [20, 196, 90, 176], [310, 176], [380, 196, 460, 290]]); g.closePath(); fill('#1d2947'); ink(PALE, 0.9, 1.4); stoneAltar(84, 200, 0.9, now, { fire: 1, smoke: 0.9 }); mat(200, 256, 142); for (let n = 0; n < 7; n++) { bowl(86 + n * 38, 244 + (n % 2) * 6, 0.86, 1); } for (let n = 0; n < 7; n++) if (n !== 3) folk(80 + n * 40, 214 + Math.abs(n - 3) * 2, 6.2, 1, now); for (let n = 0; n < 5; n++) folk(110 + n * 45, 270, 5.8, 1, now); const k = 0.5 + 0.5 * Math.sin(now * 1.6); ell(200, 226, 22, 6); fill('#6e3a34'); ink('226,150,120', 1, 1.5); ring(200, 200, 10, SAMUEL, 0.6 + 0.4 * k, 1.6); ring(200, 200, 16, SAMUEL, 0.35 * k, 1); const t = ramp(s, 1, 5.6); samuel(lerp(470, 352, t), lerp(262, 214, t), now, 8); prints((q) => [lerp(460, lerp(470, 362, t), q), lerp(268, lerp(272, 226, t), q)], 1, SAMUEL, 1, 0.12); // 位子空着，碗都满着，等他上来
    },
    meet({ now, s }) {
      const t = ramp(s, 0.2, 4.4); day(0.5); village(200, 172, 0.8, 0.9, now, 5); wall(206, 60); gateway(200, 206); H.ground(206, '#1d2440'); quad([[156, 206], [244, 206], [300, 290], [100, 290]], 'rgba(78,72,88,0.9)', GOLD, 0.4, 1); oldSam(200, lerp(178, 212, t), now, lerp(6, 10, t)); saul(lerp(120, 182, t), lerp(290, 254, t), 10, now); man(lerp(90, 148, t), lerp(300, 262, t), 7.4, now); rings(200, 212, ramp(s, 4.4, 5.8), GOLD, 2, 17, now);
    },
    eve({ now, s }) {
      const t = ramp(s, 1.6, 4), k = ramp(s, 3.6, 6.4); sky(1); land(176); above(116, 0.35 + 0.65 * ramp(s, 0.2, 1.8), now); house(116, 240, 1.35, now, { stair: -1, lit: 0.5 }); samuel(116, 158, now, 9.5); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(116, 158, 18 + n * 6, e > 0 ? -0.5 : Math.PI - 0.5, e > 0 ? 0.5 : Math.PI + 0.5); ink(GOLD, 0.8 - n * 0.22, 1.3); } haze(300, 116, 120, 84, 1.1 * t); fade(t, () => { village(338, 128, 0.2, 0.8, now, 2); saul(lerp(338, 270, k), lerp(128, 134, k), 8.5, now); prints((q) => [lerp(336, lerp(338, 276, k), q), 148], 1, SAUL, 0.9, 0.16); at(254, 84, lerp(0, 2.1, k), () => { g.scale(1.5, 1.5); shape([[-6, 14], [-12, -8, 2, -22], [10, -28, 20, -28], [12, -18, 9, -4], [8, 6, 7, 14]]); g.closePath(); fill('#7d5c30'); ink('255,226,158', 1, 1.4); ell(0.5, 14, 6.6, 2.4); fill('#2a1c10'); ink('255,226,158', 1, 1.2); }); for (let n = 0; n < 4; n++) { const u = (now * 0.6 + n / 4) % 1; ell(270, lerp(98, 124, u), 1.6, 2.6); fill(`rgba(${GOLD},${k * Math.sin(Math.PI * u)})`); } }); // 他看见明天：一个人从便雅悯地来，角里的油倒在他头上
    },
    heard({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 3.4, 6); day(0.2); land(186); above(200, 0.3 + 0.8 * k, now); for (let n = 0; n < 15; n++) { const x = 106 + (n % 5) * 44 + RND[n] * 14, y = 218 + Math.floor(n / 5) * 17; folk(x, y, 5.8, 0.6 + 0.4 * k, now); for (let q = 0; q < 1; q += 0.05) { if (q > t) break; const X = (v) => lerp(x, 200 + (x - 200) * 0.45, v) + Math.sin(v * 7 - now * 1.6 + n) * (2 + v * 5), h = 200; seg(X(q), y - 9 - q * h, X(q + 0.05), y - 9 - (q + 0.05) * h, LAMP, 0.7 * (0.4 + 0.6 * Math.max(0, Math.sin(q * 10 - now * 2.4 + n))), 1.5); } } for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, y = 208 + Math.floor(n / 2) * 11, x = 200 + e * (lerp(170, 134, t) + lerp(0, 22, k) + (n % 4 < 2 ? 0 : 26)); H.spear(x + e * 9, y + 8, 30); one(x, y, FOE, 5.4, 1, now); }
    },
    him({ now, s }) {
      const t = ramp(s, 1, 3.6); day(0.35); wall(206, 60); village(200, 170, 0.8, 0.4, now, 5); gateway(200, 206); H.ground(206, '#1d2440'); for (let n = 0; n < 12; n++) folk(n < 6 ? n * 11 - 6 : 292 + (n - 6) * 19, 220 + (n % 3) * 14, 5.4, 1 - 0.35 * t, now); above(200, t, now); haze(200, 160, 60, 130, 0.8 * t); saul(200, 236, lerp(9, 11.5, t), now); noKing(200, lerp(120, 196, t), 11, t); rings(200, 236, t, GOLD, 3, 18, now); oldSam(96, 232, now, 10); for (let n = 1; n < 8; n++) if (n / 8 < ramp(s, 0.2, 1.4)) { ell(lerp(118, 184, n / 8), 233, 1.7, 1.7); fill(`rgb(${SAMUEL})`); } man(246, 254, 6.4, now, 0.8);
    },
    where({ now, s }) {
      const t = ramp(s, 0.2, 2.2), k = ramp(s, 3.2, 4.8); day(0.45); wall(206, 60); gateway(200, 206); H.ground(206, '#1d2440'); [[36, 1], [106, 0], [300, 1], [368, 0]].forEach(([x, u]) => house(x, 146, 0.42, now, { stair: u ? 1 : 0 })); const x = lerp(330, 244, t); saul(x, 236, 10.5, now); man(x + 30, 246, 7, now); say(x, 236, Math.PI, now, SAUL, t * (1 - k), 44, 15); fade(t * (1 - k), () => { for (const [a, b] of [[36, 132], [106, 132], [300, 132], [368, 132]]) for (let n = 1; n < 7; n++) { ell(lerp(x, a, n / 7), lerp(226, b, n / 7), 1.4, 1.4); fill(`rgba(${SAUL},0.9)`); } }); oldSam(154, 232, now, lerp(9.5, 12, k)); say(154, 232, 0, now, SAMUEL, k, 34, 17); rings(154, 232, k, GOLD, 3, 20, now); // 他问的那个人，就站在面前
    },
    found({ now, s }) {
      const t = ramp(s, 0.4, 3.8); day(0.55); land(150, 1); house(66, 206, 0.9, now, { stair: -1 }); const P = curve([460, 170], [400, 200], [330, 220], [270, 244]); for (let n = 0; n < 3; n++) donkey(lerp(450 + n * 30, 200 + n * 62, t), lerp(200, 246, t), 0.74, t < 0.99 ? now * 5 : 0, -1); fade(1 - t * 0.6, () => hooves(P, 0, 0.8)); stones(166, 376, 264, 18); one(118, 232, KISH, 10, 1, now); rings(118, 232, ramp(s, 3.8, 5.2), KISH, 3, 16, now); haze(270, 220, 130, 60, 0.7 * t);
    },
    desire({ now, s }) {
      const t = ramp(s, 0.6, 4.2); day(0.3); land(166); above(200, 0.4, now); saul(200, 196, lerp(9, 12, t), now); noKing(200, lerp(96, 142, t), 12, t); for (let n = 0; n < 26; n++) { const a = Math.PI * (0.02 + (n / 25) * 0.96), r = n % 2 ? 1 : 0.76, x = 200 + Math.cos(a) * 184 * r, y = 200 + Math.sin(a) * 66 * r; for (let m = 1; m < 11; m++) { const q = m / 11; if (q > t) break; ell(lerp(x, 200, q), lerp(y, 198, q), 1.4, 1.4); fill(`rgba(${GOLD},${0.35 + 0.65 * Math.max(0, Math.sin(q * 9 - now * 3))})`); } folk(x, y, 5.6, 1, now); } oldSam(318, 184, now, 8); man(96, 186, 6, now);
    },
    least({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 3, 5.6); day(0.3); land(150); for (let n = 0; n < 12; n++) { const x = 28 + n * 31.4, me = n === 10, q = cl(t * 13 - n); fade(me ? 1 : 1 - 0.4 * k, () => { { const w = me ? 8 : 14 + RND[n + 60] * 3, H2 = (me ? 13 : 26 + RND[n + 4] * 16) * q, j = (RND[n + 80] - 0.5) * 8; path([[x - w, 206], [x - w - 1, 206 - H2 * 0.55], [x - w * 0.45 + j * 0.4, 206 - H2], [x + w * 0.5 + j * 0.5, 206 - H2 * 0.9], [x + w + 1, 206 - H2 * 0.42], [x + w - 2, 206]]); } g.closePath(); fill(me ? '#7a6aa0' : '#46506c'); ink(me ? SAUL : STONE, 1, me ? 2 : 1.2); if (!me && q > 0.9) path([[x - 6, 188], [x - 1, 196], [x + 7, 193]]), ink(STONE, 0.5, 1); }); } // 十二块石头是十二个支派，便雅悯那块最小
      haze(342, 196, 50, 40, 1.1 * k, SAUL); for (let n = 1; n < 8; n++) if (n / 8 < k) { ell(lerp(272, 340, n / 8), lerp(230, 212, n / 8), 1.6, 1.6); fill(`rgb(${SAUL})`); } saul(262, 240, lerp(11, 6.5, k), now); oldSam(150, 236, now, 10); say(262, 240, Math.PI, now, SAUL, 1, 40, 14);
    },
    hall({ now, s }) {
      const t = ramp(s, 0.4, 4); room(now, { FY: 170, door: 340, open: 0.8 }); lamp(110, 104, now, 1, 1.1); lamp(230, 104, now, 1, 1.1); quad([[70, 262], [96, 200], [318, 200], [346, 262]], '#5a4a34', '226,190,132', 1, 1.3); for (let n = 0; n < 15; n++) folk(112 + n * 14, 190 - (n % 2) * 5, 5, 1, now); for (let n = 0; n < 13; n++) folk(100 + n * 19, 270 - (n % 2) * 4, 5.4, 1, now); for (let n = 0; n < 5; n++) bowl(134 + n * 42, 234 + (n % 2) * 8, 0.7, 0.6); for (const y of [222, 246]) { ell(56, y + 10, 19, 6); fill('#6e3a34'); ink('226,150,120', 1, 1.4); } haze(54, 234, 60, 60, 0.9 * ramp(s, 4, 5.6)); const X = (q) => lerp(340, 54, q); for (const [f, y1, d] of [[saul, 220, 0], [man, 246, 0.12]]) { const q = cl(t * 1.12 - d); f(X(q), lerp(164, y1, q) - Math.sin(Math.PI * q) * (d ? 8 : 14), d ? 7.4 : 10, now); } const q = cl(t * 1.1 - 0.02); oldSam(lerp(330, 24, Math.min(1, q * 1.05)), lerp(166, 190, q), now, 8.5);
    },
    cook({ now, s }) {
      const t = ramp(s, 1.4, 4); room(now, { FY: 176 }); fire(96, 250, 0.9, now); shape([[60, 200], [50, 232, 74, 246], [118, 246], [142, 232, 132, 200]]); g.closePath(); fill('#8a4f3c'); ink('240,176,130', 1, 1.8); ell(96, 200, 36, 8); fill('#8a5a44'); ink('255,222,170', 1, 1.5); smoke(96, 196, 70, now, 0.7, 1); mat(286, 252, 92); dish(286, 222, 1.1); leg(280, 216, 1.15); fade(1 - t, () => { shape([[222, 236], [228, 208, 240, 200], [262, 190, 284, 199], [310, 196, 344, 206], [352, 220, 350, 242], [336, 230, 322, 240], [306, 230, 290, 241], [272, 231, 254, 240], [238, 230, 222, 236]]); g.closePath(); fill('#a89c84'); ink('244,232,200', 1, 1.6); for (const [d, e] of [[242, 236], [262, 256], [290, 292], [318, 324], [336, 344]]) { shape([[d, 206], [d + 2, 218, e, 232]]); ink('96,84,66', 0.8, 1.3); } }); fade(t, () => { shape([[344, 250], [350, 236, 364, 238], [380, 236, 384, 250], [366, 256, 344, 250]]); g.closePath(); fill('#a89c84'); ink('244,232,200', 1, 1.3); }); haze(286, 204, 90, 60, t); folk(172, 214, 9, 1, now); oldSam(lerp(20, 22, t), 226, now, 9.5); say(22, 226, -0.1, now, SAMUEL, 1 - t, 30, 15); // 盖着布、特别留下来的一份
    },
    serve({ now, s }) {
      const t = ramp(s, 0.3, 3.2); room(now, { FY: 166 }); lamp(200, 96, now, 1, 1.2); mat(200, 262, 150); const x = lerp(330, 200, t), y = lerp(196, 238, t); dish(x, y + 6, 1.25); leg(x - 4, y, 1.4); haze(x, y - 14, 110, 70, 0.8); folk(lerp(376, 262, t), lerp(188, 218, t), 8.5, 1, now); saul(200, 190, 11.5, now); rings(200, 190, ramp(s, 3.4, 5), GOLD, 2, 19, now); oldSam(112, 200, now, 10); man(60, 216, 7.4, now); for (const [a, b] of [[320, 228], [346, 240], [30, 244], [370, 226]]) folk(a, b, 5.6, 0.9, now);
    },
    eat({ now, s }) {
      const t = ramp(s, 0.6, 5.4); day(0.45 - 0.25 * t); land(170); mat(200, 256, 140); dish(200, 240, 1.15); fade(1 - t * 0.85, () => leg(196, 234, lerp(1.25, 0.8, t))); if (t > 0.5) fade(t, () => { seg(180, 236, 218, 232, '244,236,214', 1, 5); }); saul(146, 206, 11, now); oldSam(250, 206, now, 11); say(146, 206, 0, now, SAUL, 0.7, 26, 15); say(250, 206, Math.PI, now + 1.6, SAMUEL, 0.7, 26, 15); for (const [x, y, n] of [[92, 244, 0], [306, 246, 1], [122, 252, 2], [276, 254, 3]]) loaf(x, y, 10 * (n / 4 < 1 - t * 0.7 ? 1 : 0.55)); jar(336, 252, 34); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2); folk(200 + e * (124 + m * 13), 196 + (m % 3) * 13, 5.4, 0.9, now); }
    },
    roof({ now, s }) {
      const t = ramp(s, 0.2, 3); sky(1); moon(334, 34, 1); land(150); village(40, 178, 0.6, 0.6, now, 5); village(382, 180, 0.5, 0.5, now, 1); box(96, 178, 208, 122, '#22304f', PALE, 1, 1.6); for (let y = 190, m = 0; y < 290; y += 12, m++) { seg(96, y, 304, y, PALE, 0.16, 0.7); for (let x = 96 + (m % 2) * 13; x < 304; x += 26) seg(x, y, x, y + 12, PALE, 0.13, 0.7); } box(182, 224, 36, 76, 'rgba(255,206,122,0.85)', GOLD, 1, 1.6); seg(88, 178, 312, 178, STONE, 1, 4); for (let n = 0; n < 7; n++) box(304, 178 + n * 17, 14 + n * 15, 17, '#2a3856', PALE, 0.8, 1); mat(200, 176, 76); lamp(200, 164, now, 1, 0.8); saul(lerp(320, 154, t), 154, 10.5, now); oldSam(lerp(340, 246, t), 154, now, 10); say(246, 154, Math.PI, now, SAMUEL, ramp(s, 3, 4), 36, 15); say(154, 154, 0, now + 1.7, SAUL, ramp(s, 3.6, 4.6), 30, 15);
    },
    rise({ now, s }) {
      const t = ramp(s, 0.2, 5), k = ramp(s, 2.8, 5); sky(1 - 0.8 * t); dawn(0.15 + 0.75 * t); haze(200, 150, 330, 80, 1.1 * t, '255,206,140'); land(150); village(40, 178, 0.6, 0.3, now, 5); village(382, 180, 0.5, 0.3, now, 1); box(96, 178, 208, 122, '#2a3658', PALE, 1, 1.6); for (let y = 190, m = 0; y < 290; y += 12, m++) { seg(96, y, 304, y, PALE, 0.16, 0.7); for (let x = 96 + (m % 2) * 13; x < 304; x += 26) seg(x, y, x, y + 12, PALE, 0.13, 0.7); } box(182, 224, 36, 76, '#0a1022', GOLD, 1, 1.6); seg(88, 178, 312, 178, STONE, 1, 4); for (let n = 0; n < 7; n++) box(304, 178 + n * 17, 14 + n * 15, 17, '#34446a', PALE, 0.8, 1); mat(150, 176, 44); fade(1, () => { shape([[120, 172], [130, 164, 160, 166], [190, 166, 188, 174]]); g.closePath(); fill('#6e3a34'); ink('226,150,120', 1, 1.4); }); saul(lerp(122, 150, k), lerp(168, 146, k), 10.5, now, 0.6 + 0.4 * k); oldSam(250, 154, now, 10); say(250, 154, Math.PI, now, SAMUEL, 1 - 0.5 * k, 60, 15);
    },
    ahead({ now, s }) {
      const t = ramp(s, 1, 6.4); sky(0.2); dawn(0.75); land(150, 1.2); village(54, 178, 0.74, 0.3, now, 5); const P = curve([90, 196], [150, 262], [250, 250], [450, 186]); road(P, 18, 26); tufts(200, 62, now, 60); olive(300, 188, 0.7, now); olive(372, 176, 0.6, now); const [a, b] = P(0.3); saul(a + 14, b - 8, 10.5, now); oldSam(a - 28, b - 12, now, 9.5); say(a - 28, b - 12, 0, now, SAMUEL, 1 - ramp(s, 1.4, 2.4), 26, 13); const [x, y] = P(lerp(0.42, 0.84, t)); prints(P, lerp(0.42, 0.84, t), SERVANT, 1, 0.045, 0.4); man(x, y - 8, lerp(8, 5.6, t), now);
    },
    word({ now, s }) {
      const t = ramp(s, 0.6, 5); sky(0.35); dawn(0.6); land(170); village(40, 190, 0.6, 0.25, now, 5); road((q) => [lerp(L, R, q), 250], 40, 40); above(200, 0.3 + 0.7 * t, now); one(388, 226, SERVANT, 3.6, 0.9, now); saul(238, 236, 11.5, now); oldSam(148, 232, now, 11); say(148, 232, 0, now, SAMUEL, 1, 60, 18, 0.45); for (let n = 0; n < 24; n++) { const q = (now * 0.12 + RND[n]) % 1; if (q > t) continue; const x = lerp(200 + (RND[n + 30] - 0.5) * 200, q < 0.5 ? 190 : 238, q); ell(x, lerp(-20, 226, q), 1.6, 3); fill(`rgba(${GOLD},${Math.sin(Math.PI * q)})`); } haze(238, 230, 100, 60, 0.9 * t); rings(238, 236, t, GOLD, 3, 19, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
