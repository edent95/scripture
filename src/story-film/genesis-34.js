// 《创世记》第 34 章故事版的画面：底拿出门、示剑玷污了她又来求娶、兄弟们带诡诈的条件、全城受割礼、第三天的刀、抢掠、父亲和两个儿子各说了一句话。
// 光的说法照前几章：雅各 金，众兄弟 蓝白（西缅、利未稍大，带一道光圈），底拿 淡粉（和第 46 章同色），示剑 翠绿一道光圈，他父亲哈抹 翠绿两道光圈，城里的人 青绿。
// 克制：受辱只画她的光忽然暗下、门关上；屠城只画一盏盏灭掉的灯和地上的刀影，不画过程、不画血。她的光从那以后一直是暗的，到章末也没有亮回来。
// 割礼照第 17 章只画一把火石刀。假想的事（两家来往、合成一族、被围攻）画成半透明。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { HIV, shechemLand } from './genesis-33.js';

export const DINAH = '255,214,228', BRO = '196,214,255';
const HAM = '112,224,150', RED = '232,96,82';
const RND = (() => { const q = seeded(3434); return Array.from({ length: 900 }, q); })();
/** 十个哥哥站的位置，不排成直线；0、1 是西缅、利未 */
const TEN = [[0, 4], [22, -7], [44, 8], [-20, -10], [64, -5], [-36, 7], [84, 9], [10, 22], [52, 24], [-14, 26]];
/** 城里的房子 [x, 底, 宽, 高, 随机]，从远到近，中间空出一条街 */
const STREET = (() => { const q = seeded(341), out = []; for (let r = 0; r < 3; r++) { const z = 0.72 + r * 0.3, y = 172 + r * 29; for (let x = -430 + r * 17; x < 830; ) { const w = (44 + q() * 20) * z; if (Math.abs(x + w / 2 - 200) > 10 + r * 22) out.push([x + w / 2, y + q() * 4, w, (34 + q() * 14) * z, q()]); x += w + (5 + q() * 12) * z; } } return out; })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const S = shechemLand(K), { air, arcs, camp, donkey, drove, ground, haze, house, jac, lamp, longTent, mat, plant, robe, room, see, shape, shechem, sheep, silver, slab, sword, tent, town, urn, veil, walk, who } = S;
  const dinah = (x, y, now, b = 1, r = 6) => { haze(x, y, r * 6 * lerp(0.6, 1, b), r * 5 * lerp(0.6, 1, b), lerp(0.25, 0.8, b), DINAH); light(x, y, r * lerp(0.72, 1, b), DINAH, lerp(0.42, 1, b)); if (b > 0.5) ring(x, y, r * 1.95, DINAH, (b - 0.5) * 1.6, 1.2); };
  const prince = (x, y, now, a = 1, r = 7) => who(HAM, x, y, now, a, r, 1), hamor = (x, y, now, a = 1, r = 7.6) => who(HAM, x, y, now, a, r, 2);
  const bro = (n, x, y, now, a = 1, z = 1) => who(BRO, x, y, now, a, (n < 2 ? 6 : 4.8) * z, n < 2 ? 1 : 0);
  const ten = (x, y, now, z = 1, a = 1) => TEN.map((q, n) => [...q, n]).sort((p, q) => p[1] - q[1]).forEach(([dx, dy, n]) => bro(n, x + dx * z, y + dy * z, now + n, a, z));
  /** 说出来的话：一粒粒小光飘过去 */
  const words = (x0, y0, x1, y1, now, c, a = 1, n = 18) => { if (a > 0.01) for (let m = 0; m < n; m++) { const t = (now * 0.22 + m / n) % 1, w = Math.sin(m * 2.4) * (3 + 9 * t); ell(lerp(x0, x1, t) + w * 0.3, lerp(y0, y1, t) + w - Math.sin(Math.PI * t) * 10, 1.7, 1.5); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * t)})`); } };
  /** 近看的一间泥砖屋，一扇木板门：shut 关上几成；c、b 门里的光色和亮度 */
  const doorHouse = (x, y, w, h, shut, c = DINAH, b = 1, mid = null) => {
    path([[x - w / 2, y], [x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]]); g.closePath(); fill('#54412f'); ink(CLAY, 1, 1.6); for (let r = 0; r * 11 < h; r++) { seg(x - w / 2, y - r * 11, x + w / 2, y - r * 11, CLAY, 0.18, 0.8); for (let q = (r % 2) * 11; q < w; q += 22) seg(x - w / 2 + q, y - r * 11, x - w / 2 + q, y - Math.min(h, r * 11 + 11), CLAY, 0.15, 0.8); } for (let q = 12; q < w - 6; q += 21) { ell(x - w / 2 + q, y - h + 11, 4, 3.6); fill('#2c2018'); ink(WOODC, 0.9, 1); }
    const dw = 28, dh = 82; g.beginPath(); g.rect(x - dw, y - dh, dw * 2, dh); fill('#0c0a10'); g.save(); g.beginPath(); g.rect(x - dw, y - dh, dw * 2, dh); g.clip(); if (b > 0.01) haze(x, y - 34, 60, 66, 1.5 * b, c); mid?.(); g.restore(); g.beginPath(); g.rect(x - dw - 9, y - dh - 9, dw * 2 + 18, 9); fill('#5a3f28'); ink(WOODC, 1, 1.4); for (const e of [-1, 1]) { g.beginPath(); g.rect(x + e * (dw + 3) - 3, y - dh, 6, dh); fill('#4a3422'); ink(WOODC, 0.9, 1); }
    if (shut > 0.01) { const W = dw * 2 * lerp(0.16, 1, shut), t = 7 * (1 - shut); path([[x - dw, y - dh], [x - dw + W, y - dh + t], [x - dw + W, y + t], [x - dw, y]]); g.closePath(); fill('#6a4a30'); ink(WOODC, 1, 1.5); for (let n = 1; n < 4; n++) seg(x - dw + (W * n) / 4, y - dh + (t * n) / 4, x - dw + (W * n) / 4, y + (t * n) / 4, '40,26,20', 0.7, 1.4); for (const v of [0.22, 0.72]) seg(x - dw + 1, y - dh * v, x - dw + W - 1, y - dh * v + t, WOODC, 0.95, 3.4); }
  };
  /** 城门：两边厚土墙，中间方的过道，平梁 */
  const gate = (x, y, z = 1, lit = 0.4) => at(x, y, 0, () => { g.scale(z, z); for (const e of [-1, 1]) { path([[e * 34, 0], [e * 34, -98], [e * 92, -98], [e * 92, -72], [e * 700, -66], [e * 700, 0]]); g.closePath(); fill('#54412f'); ink(CLAY, 1, 1.6); for (let r = 1; r < 9; r++) seg(e * 34, -r * 11, e * (r > 6 ? 92 : 700), -r * 11, CLAY, 0.2, 0.8); for (let r = 0; r < 6; r++) for (let q = 0; q < 14; q++) seg(e * (40 + q * 24 + (r % 2) * 12), -r * 11, e * (40 + q * 24 + (r % 2) * 12), -r * 11 - 11, CLAY, 0.16, 0.8); } g.beginPath(); g.rect(-34, -84, 68, 84); fill(`rgb(${Math.round(lerp(12, 150, lit))},${Math.round(lerp(10, 104, lit))},${Math.round(lerp(16, 62, lit))})`); g.beginPath(); g.rect(-44, -98, 88, 15); fill('#5a3f28'); ink(WOODC, 1, 1.6); });
  /** 夜里城里的街：lampOf(n) 第 n 家的灯亮几成 */
  const street = (now, lampOf) => { sky(1); hills(150, L, R, 0.7); ground(146, '#5c5866', 0.3); STREET.forEach(([x, Y, w, h], n) => { const q = lampOf(n); if (q > 0.02) haze(x, Y - h * 0.3, w * 0.9, h * 0.8, 0.8 * q, '255,196,112'); house(x, Y, w, h, q * 0.95, '#4c3d33'); }); };
  /** 刀的影子，斜斜落在地上 */
  const bladeShade = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k * 0.42); g.transform(1, 0, -0.5, 1, 0, 0); path([[-58, -7], [-20, -7], [-18, -17], [-8, -17], [118, 0], [-8, 17], [-18, 17], [-20, 7], [-58, 7]]); g.closePath(); fill(`rgba(4,5,12,${0.85 * a})`); });

  /** 火石刀：一片打出来的灰褐色石刃，绑在木柄上，刃口不齐。尖朝右 */
  const knife = (x, y, k) => at(x, y, -0.08, () => { g.scale(k, k); path([[2, -9], [24, -13], [44, -12], [60, -8], [76, 3], [66, 6], [59, 10], [52, 8], [45, 12], [37, 9], [29, 13], [21, 9], [12, 12], [2, 8]]); g.closePath(); fill('#8a7f72'); ink('240,228,208', 1, 1.4); path([[2, -1], [26, -3], [50, -1], [76, 3]]); ink('60,50,46', 0.8, 1.3); for (const [a, b, c, d] of [[14, -11, 19, -3], [36, -12, 33, -3], [54, -9, 50, -1], [20, 9, 24, -2], [45, 11, 41, -1]]) seg(a, b, c, d, '60,50,46', 0.55, 1.1); g.beginPath(); g.roundRect(-46, -5.5, 52, 11, 4); fill('#5a3f28'); ink(WOODC, 1, 1.5); for (let q = -8; q <= 5; q += 3) seg(q, -8, q + 1.6, 8, '226,204,160', 1, 1.8); });

  return {
    out({ now, s }) {
      // 底拿从帐篷里出来，一路走到城边，那里有几点当地女子的光
      const k = ease(s / 6); shechem(now, { x: 100, day: 0.66 }); longTent(330, 240, 140, { door: -0.2 }); who('204,178,246', 352, 258, now, 1, 6, 1); for (const [x, y, r] of [[56, 214, 4.6], [78, 224, 5], [40, 230, 4.4], [104, 212, 4.4]]) who(HIV, x, y, now, 1, r, 0); walk(306, 266, 138, 242, k, DINAH); dinah(lerp(300, 138, k), lerp(252, 228, k), now, 1, 7);
    },
    taken({ now, s }) {
      // 她走在城里。翠绿的光过来，把她带进一扇门；她的光忽然暗了，门关上，天也黑下来
      const c = ramp(s, 0.2, 1.8), d = ramp(s, 1.8, 3.2), b = 1 - ramp(s, 3.3, 3.8), q = ramp(s, 3.6, 4.6), n = ramp(s, 3.8, 6); air(lerp(0.5, 0.04, n), 200); hills(170, L, R, 0.8); ground(172, '#3d3a3c'); for (const [x, y, w, h] of [[-70, 214, 120, 80], [34, 222, 90, 62], [350, 220, 100, 70], [470, 214, 120, 84]]) house(x, y, w, h, 0.4 * (1 - n)); doorHouse(196, 244, 190, 128, q, DINAH, d * b, () => { if (d >= 1) dinah(200, 214, now, b, 7); });
      if (d < 1) { dinah(lerp(300, 200, d), lerp(262, 214, d), now, 1, 7); prince(lerp(lerp(392, 330, c), 224, d), lerp(252, 212, d), now, 1 - ramp(d, 0.8, 1), 7.4); } veil('6,7,16', 0.42 * n); if (q > 0.9) { haze(196, 246, 44, 9, 0.8 * (q - 0.9) * 10, DINAH); seg(170, 245, 222, 245, DINAH, 0.5 * (q - 0.9) * 10, 1.6); }
    },
    tender({ now, s }) {
      // 屋里。翠绿的光慢慢靠近，轻轻的话一粒粒飘过去；她在最远的墙角，光一直是暗的
      const k = ramp(s, 0.4, 5.6), x = lerp(100, 216, k); room(now, { door: 40, day: 0, win: 0, warm: 0.35 }); mat(210, 262, 120, 14); lamp(150, 256, 1.3, now, 0.8); prince(x, 218, now, 1, 9); dinah(356, 232, now, 0.06, 8); words(x + 16, 214, 332, 228, now, HAM, k, 22);
    },
    ask({ now, s }) {
      // 他走到父亲面前去求；隔着门看得见里屋那一点暗粉的光
      const k = ramp(s, 0.2, 4), x = lerp(300, 176, k); room(now, { door: 330, day: 0.1, win: 0, warm: 0.8 }); mat(110, 258, 80, 13); hamor(96, 212, now, 1, 10); prince(x, 226, now, 1, 8.4); walk(306, 254, 190, 254, k, HAM, 0.8); dinah(330, 188, now, 0.06, 8); words(x - 14, 222, 116, 214, now, HAM, ramp(s, 3.4, 5), 16);
    },
    silent({ now, s }) {
      // 消息从城里传到帐篷前；金光缩小，暗下来，一句话也没有。儿子们还在远处的坡上看羊
      const k = ramp(s, 0.2, 2.8), d = ramp(s, 2.8, 5.4); shechem(now, { x: 40, z: 0.4, day: lerp(0.55, 0.2, d) }); drove([['sheep', 0, 0, 0.36], ['sheep', 24, 6, 0.36], ['sheep', 46, -2, 0.34], ['sheep', 70, 5, 0.36]], 308, 192, now, 1, 0); for (const [x, y] of [[300, 182], [334, 178], [366, 184], [386, 178]]) light(x, y, 2.6, BRO, 1); longTent(140, 246, 170, { door: 0.2, lit: 1 }); for (let n = 0; n < 9; n++) { const u = k * 1.3 - n * 0.03; if (u > 0 && u < 1.02) { ell(lerp(56, 212, u), lerp(188, 240, u) - Math.sin(Math.PI * u) * 16, 2.4 - n * 0.2, 2.4 - n * 0.2); fill(`rgba(${DINAH},${0.95 - n * 0.09})`); } } veil('7,8,18', 0.34 * d); haze(236, 250, 60, 40, 0.8 * (1 - 0.6 * d)); light(236, 250, lerp(9.4, 5.4, d), GOLD, lerp(1, 0.55, d)); ring(236, 250, lerp(18, 10.6, d), GOLD, lerp(0.8, 0.3, d), 1.2);
    },
    hamorOut({ now, s }) {
      // 哈抹从城门口出来，往雅各的帐篷走
      const k = ease(s / 6.2); shechem(now, { x: 100, day: 0.5, z: 0.6 }); longTent(334, 246, 140, { door: -0.3 }); light(318, 262, 7, GOLD, 0.72); ring(318, 262, 13.6, GOLD, 0.5, 1.2); walk(104, 222, 262, 270, k, HAM); hamor(lerp(102, 262, k), lerp(204, 252, k), now, 1, lerp(4.6, 8.4, k));
    },
    back({ now, s }) {
      // 儿子们丢下羊群从田野跑回来，聚到父亲跟前；光发颤，底下泛起红
      const k = ease(s / 4.8), r = ramp(s, 4.2, 6.6); camp(now, { day: lerp(0.5, 0.26, r) }); longTent(74, 226, 140, { door: 0.1 }); drove([['sheep', 0, 0, 0.42], ['sheep', 30, 8, 0.44], ['sheep', 58, 0, 0.42]], 330, 186, now, 1, 0); jac(118, 246, now, 0.8, 7.6); hamor(36, 256, now, 1, 7); haze(222, 244, 150 * r, 60 * r, 1.6 * r, RED); TEN.forEach(([dx, dy], n) => { const a = ease(cl(k * 1.3 - n * 0.03)), x = lerp(372 + n * 6, 200 + dx * 1.25, a) + Math.sin(now * 23 + n) * 1.6 * r, y = lerp(186 + (n % 3) * 4, 236 + dy, a); if (a > 0.05 && a < 0.96) for (let m = 1; m < 4; m++) light(x + m * 8, y - m * 2, 3 - m * 0.6, BRO, 0.4); bro(n, x, y, now, 1, 1.1); });
    },
    plead({ now, s }) {
      // 哈抹对兄弟们说话。左边城里一间屋的窗口：他儿子的光一直往那点暗粉的光靠
      const k = ramp(s, 0.6, 5); camp(now, { day: 0.36, far: 0 }); house(70, 230, 128, 92, 0); g.beginPath(); g.rect(18, 156, 104, 46); fill('#17111a'); ink(WOODC, 1, 1.8); prince(lerp(30, 74, k), 180, now, 1, 7); dinah(104, 184, now, 0.06, 7); for (let n = 0; n < 5; n++) { const u = (n + ((now * 0.6) % 1)) / 5; ell(lerp(lerp(50, 84, k), 98, u), 182, 1.5, 1.5); fill(`rgba(${HAM},${Math.sin(Math.PI * u)})`); } walk(96, 268, lerp(110, 208, k), 266, 1, HAM, 0.7); hamor(lerp(112, 208, k), 246, now, 1, 9); words(222, 242, 280, 232, now, HAM, ramp(s, 4.6, 5.8), 14); ten(300, 224, now, 1.1); jac(250, 272, now, 0.8, 7);
    },
    trade({ now, s }) {
      // 他说的将来（半透明）：路两边长出房子、帐篷和麦子，两边的人赶着驮货的驴来来往往
      const k = ramp(s, 0.3, 6.6), go = k < 0.98 ? now * 5 : 0; shechem(now, { x: 60, day: 0.7, lit: 0.9, z: 0.42 }); see(0.82, () => { for (const [x, y, q] of [[190, 200, 0], [246, 206, 1], [306, 202, 2], [366, 216, 3], [40, 240, 5]]) { const a = ease(cl(k * 2.4 - q * 0.3)); if (a > 0.02) (q % 2 ? tent(x, y, 1.05 * a, a) : see(a, () => house(x, y, 46, 34 * a, 0.8))); } for (let n = 0; n < 9; n++) plant('wheat', 196 + n * 14, 232 + (n % 2) * 5, 1.1 * ease(cl(k * 2 - n * 0.08)), now, n); donkey(lerp(60, 280, k), 256, 0.8, go, 1, 1); who(HIV, lerp(28, 248, k), 236, now, 1, 5.4, 0); donkey(lerp(380, 130, k), 286, 0.86, go && go + 2, 1, -1); who(BRO, lerp(414, 164, k), 262, now, 1, 5.4, 0); });
    },
    price({ now, s }) {
      // 示剑把东西一样一样搬到兄弟们面前：银子、罐子、织的布、羊，越堆越多
      const k = s / 7.5, q = (n) => ramp(k, 0.08 + n * 0.12, 0.26 + n * 0.12); camp(now, { day: 0.42 }); ten(300, 208, now, 1.05); jac(262, 190, now, 0.8, 6.6); prince(58, 226, now, 1, 9); hamor(26, 254, now, 1, 7); silver(124, 268, 54, ramp(k, 0.05, 0.6), 1.2); for (const [n, x, h] of [[1, 180, 46], [2, 204, 36], [3, 162, 38]]) see(q(n), () => urn(x, 262 - (n === 3 ? 6 : 0) - (1 - q(n)) * 20, h)); see(q(3.4), () => robe(244, 256, 0.62, 0.05, ['#7a3a34', '240,200,160'])); for (const [n, x] of [[4, 290], [4.6, 328], [5.2, 364]]) see(q(n), () => sheep(x, 280, 0.86, q(n) < 0.98 ? now * 5 : 0));
    },
    deceit({ now, s }) {
      // 兄弟们说着好听的话；他们背后的暗处，两把刀慢慢露出光来
      const k = ramp(s, 1.6, 6); camp(now, { day: 0.26, far: 0 }); hamor(66, 212, now, 1, 8.4); prince(38, 242, now, 1, 7.4); ten(196, 212, now, 1.05); words(170, 210, 84, 214, now, '255,244,214', 1, 26); haze(290, 266, 170, 46, 2, '3,4,10'); see(0.1 + 0.9 * k, () => { sword(256, 258, 0.94, -0.06); sword(286, 280, 0.94, 0.05); }); if (k > 0.05) for (const [y, m] of [[257, 0], [281, 0.4]]) { const u = (now * 0.28 + m) % 1; haze(lerp(262, 344, u), y, 16, 8, 1.6 * k * Math.sin(Math.PI * u), LAMP); }
    },
    sign({ now, s }) {
      // 平石头上一把火石刀（照第 17 章）。左边兄弟们脚下有一道金线，右边城里的人脚下没有；刀从兄弟们这边移到他们面前
      const k = ramp(s, 1.4, 5.8); camp(now, { day: 0.32, far: 0 }); ten(66, 210, now, 0.9); shape([[14, 250], [76, 260, 150, 248]]); ink(GOLD, 0.95, 3); for (let n = 0; n < 11; n++) light(278 + (n % 4) * 30 + RND[n] * 13, 196 + Math.floor(n / 4) * 22 + RND[n + 20] * 11, 4.6, HIV, 1); hamor(256, 206, now, 1, 7); slab(lerp(140, 276, k), 280, 0.8); knife(lerp(128, 264, k), 262, 1); haze(lerp(136, 272, k), 260, 90, 40, 0.7, '232,240,255');
    },
    oneFolk({ now, s }) {
      // 他们说的（半透明）：两边的光走到一起，混成一群，分不出谁是谁
      const k = ramp(s, 0.4, 6.4); camp(now, { day: 0.34, far: 0 }); tent(54, 194, 1.3); tent(112, 188, 1.1); house(300, 200, 46, 32, 0.7); house(350, 206, 42, 28, 0.7); see(0.8, () => { haze(200, 236, 190 * k, 56 * k, 0.8 * k, '226,236,214'); for (let n = 0; n < 40; n++) { const b = n % 2, x0 = b ? 24 + RND[n] * 90 : 286 + RND[n] * 90, y0 = 214 + RND[n + 50] * 56, a = n * 2.39996, q = Math.sqrt((n + 0.5) / 40); light(lerp(x0, 200 + Math.cos(a) * q * 104, k), lerp(y0, 238 + Math.sin(a) * q * 34, k), 3.6, b ? BRO : HIV, 1); } });
    },
    hurry({ now, s }) {
      // 示剑一刻也不等，飞快地往城里跑；路边城里人的光一个个低下去敬他
      const k = ease(s / 6); shechem(now, { x: 90, day: 0.46, z: 0.6 }); const F = (u) => [lerp(352, 104, u), lerp(262, 212, u)], [x, y] = F(k); walk(356, 276, 104, 222, k, HAM); for (let n = 1; n < 9; n++) light(x + n * 9, y + n * 1.8, 6 - n * 0.55, HAM, (0.55 - n * 0.055) * (1 - ramp(k, 0.9, 1))); prince(x, y, now, 1, lerp(9.4, 6, k)); for (let n = 0; n < 6; n++) { const u = 0.3 + n * 0.12, [a, b] = F(u), e = n % 2 ? -30 : 28, d = ramp(k, u - 0.14, u); light(a, b + e + 9 * d, 4.4, HIV, 1); if (d > 0.1) { shape([[a - 9, b + e + 14], [a, b + e + 19, a + 9, b + e + 14]]); ink(HIV, d, 1.3); } } hamor(378, 250, now, 1, 7.4);
    },
    atGate({ now, s }) {
      // 近看城门口：父子两个站在门前，城里的人从两边聚过来听
      const k = ease(s / 5.6), t = ramp(s, 3.4, 5); air(0.5, 200); hills(120, L, R, 0.7); ground(196, '#46423e'); gate(200, 212, 1.05, 0.1); haze(200, 236, 60, 30, 1, HAM); hamor(188, 232, now, 1, 8.4); prince(216, 240, now, 1, 7.6); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, a = ease(cl(k * 1.4 - (n % 6) * 0.07)), tx = 200 + e * (50 + RND[n] * 118), ty = 226 + RND[n + 40] * 50; light(lerp(200 + e * 330, tx, a), lerp(ty - 6, ty, a), 4.4, HIV, 1); } words(176, 230, 70, 246, now, HAM, t, 14); words(228, 238, 330, 246, now, HAM, t, 14);
    },
    ours({ now, s }) {
      // 从城门里往外看：雅各的帐篷和一群群牲口。说到「都是我们的」，牲口一只只染上翠绿的光
      const k = ramp(s, 0.8, 6.8); camp(now, { day: 0.6 }); tent(300, 196, 1.3); tent(350, 202, 1.1); jac(326, 212, now, 1, 5.4); const G = [[60, 226, 0.8], [112, 214, 0.72], [150, 238, 0.86], [206, 220, 0.76], [92, 256, 0.92], [246, 246, 0.86], [184, 268, 0.96], [300, 262, 0.92]]; G.forEach(([x, y, z], n) => { const a = ramp(k, n / 9, n / 9 + 0.14); haze(x, y - 16 * z, 44 * z, 32 * z, 1.7 * a, HAM); drove([[['sheep', 'goat', 'ox', 'sheep', 'donkey', 'goat', 'sheep', 'ox'][n], 0, 0, z]], x, y, now, n % 3 ? 1 : -1, 0); haze(x, y - 16 * z, 34 * z, 26 * z, 1.1 * a, HAM); }); for (const e of [-1, 1]) { const X = e < 0 ? 14 : 386, F = e < 0 ? L - 300 : R + 300; path([[F, -300], [X, -300], [X, 320], [F, 320]]); g.closePath(); fill('#3a2d26'); seg(X, -300, X, 320, CLAY, 1, 2); for (let r = 0; r < 40; r++) seg(X, 300 - r * 13, F, 300 - r * 13, CLAY, 0.16, 0.8); } g.fillStyle = '#4a3422'; g.fillRect(14, 28, 372, 16); seg(14, 44, 386, 44, WOODC, 1, 1.6); seg(14, 28, 386, 28, WOODC, 0.8, 1.2); g.fillStyle = '#3a2d26'; g.fillRect(13, -300, 374, 328); for (const [x, y, r] of [[34, 282, 7], [366, 284, 6], [60, 290, 5]]) who(HAM, x, y, now, 1, r, 1);
    },
    every({ now, s }) {
      // 火石刀放在中间的平石头上，城里的人一个接一个从它旁边过；过去的光暗了一半，坐下
      const k = s / 7.8; air(0.4, 200); hills(150, L, R, 0.7); ground(176, '#46423e', 0.4); for (const [x, y, w, h] of [[36, 204, 66, 48], [102, 198, 54, 38], [300, 200, 60, 42], [364, 206, 64, 50], [-60, 206, 80, 54], [470, 206, 90, 56]]) house(x, y, w, h, 0.7); slab(200, 236, 0.9); knife(190, 216, 1.05); haze(200, 214, 90, 36, 0.8, '232,240,255'); for (let n = 0; n < 18; n++) { const u = k * 1.75 - n * 0.055, a = cl(u * 2.6), t = cl((u - 0.38) / 0.35), sx = 30 + (n % 6) * 24 + RND[n] * 11, sy = 246 + Math.floor(n / 6) * 14 + RND[n + 9] * 7, x0 = 236 + (n % 6) * 25 + RND[n + 30] * 10, y0 = 250 + Math.floor(n / 6) * 13 + RND[n + 60] * 6, x = t > 0 ? lerp(200, sx, ease(t)) : lerp(x0, 200, ease(a)), y = t > 0 ? lerp(252, sy, ease(t)) : lerp(y0, 252, ease(a)); light(x, y, 4.6, HIV, lerp(1, 0.45, t)); if (t > 0.9) seg(x - 6, y + 6, x + 6, y + 6, HIV, 0.5, 1.3); }
    },
    third({ now, s }) {
      // 第三天天没亮，城里灯底下的人都躺着；城外，两点蓝白的光各拿起一把刀
      const k = ramp(s, 1, 5); sky(1); moon(330, 44, 0.9); hills(160, L, R, 0.8); ground(164, '#2b2c36'); town(84, 192, 0.5, now, { lit: 0.75 }); for (let n = 0; n < 7; n++) { const x = 30 + n * 18, y = 216 + (n % 3) * 7; light(x, y, 2.8, HIV, 0.42 + 0.2 * Math.sin(now * 3 + n)); seg(x - 6, y + 4, x + 6, y + 4, HIV, 0.4, 1.2); } longTent(368, 206, 96, { door: 0, lit: 0.3 }); for (const [n, x, y] of [[0, 240, 222], [1, 320, 246]]) { sword(x - lerp(20, 10, k), y + lerp(36, 4, k), 0.86, -Math.PI + lerp(0, 0.42, k)); bro(n, x + 18, y, now, 1, 1.5); }
    },
    dark({ now, s }) {
      // 夜里的城，家家门口亮着灯。地上两道刀影从街这头滑过去，经过的地方灯一盏一盏灭了，最后全黑
      const k = s / 7.4, X = lerp(-60, 560, cl(k)); street(now, (n) => { const [x, , , , q] = STREET[n]; const v = x > 380 ? 380 + (x - 380) * 0.28 : Math.max(-130, x); return 1 - ramp(X, v - 10 + q * 40, v + 26 + q * 40); }); const a = 1 - ramp(k, 0.9, 1); bladeShade(X * 0.8 + 70, 250, 1.35, a); bladeShade(X * 0.8 - 40, 282, 1.6, a); veil('5,6,14', 0.42 * ramp(k, 0.3, 1));
    },
    bringOut({ now, s }) {
      // 示剑家里两盏灯先后灭了；门开了，她那点暗粉的光走出来，两边是两个哥哥，往城外走
      const a = 1 - ramp(s, 0.5, 0.9), b = 1 - ramp(s, 1.3, 1.7), o = ramp(s, 2, 2.8), k = ramp(s, 2.9, 7.4); sky(1); hills(170, L, R, 0.8); ground(172, '#2e2c34'); for (const [x, y, w, h] of [[-90, 214, 120, 80], [10, 222, 70, 58], [340, 220, 100, 70], [470, 214, 120, 84]]) house(x, y, w, h, 0); doorHouse(140, 244, 190, 128, 1 - 0.99 * o, DINAH, 0.25 * o); for (const [x, q] of [[64, a], [90, b]]) { g.beginPath(); g.rect(x - 9, 176, 18, 18); fill('#0c0a10'); ink(CLAY, 1, 1.2); if (q > 0.01) { haze(x, 186, 40, 30, 1.3 * q, '255,196,112'); shape([[x - 3, 192], [x - 4, 186, x, 180], [x + 4, 186, x + 3, 192]]); g.closePath(); fill(`rgba(255,214,130,${q})`); } else for (let m = 0; m < 3; m++) seg(x + Math.sin(s + m) * 2, 184 - m * 7, x + Math.sin(s + m + 1) * 3, 178 - m * 7, PALE, 0.35 * (1 - ramp(s, 3, 5)), 1.2); }
      if (o > 0.4) { const x = lerp(140, 306, k), y = lerp(216, 254, k); see(ramp(o, 0.4, 1), () => { walk(146, 268, x, 270, k, DINAH, 0.5); dinah(x, y, now, 0.1, 8.4); bro(0, x + lerp(8, 36, k), y - 14, now, 1, 1.3); bro(1, x - lerp(8, 36, k), y + 4, now, 1, 1.3); }); }
    },
    plunder({ now, s }) {
      // 天刚亮，城黑着，没有一盏灯。别的兄弟从帐篷那边过来，一个一个进了城门
      const k = s / 7.4; air(0.26, 200); hills(120, L, R, 0.7); ground(196, '#3a3738'); gate(150, 212, 1.05, 0); walk(400, 286, 166, 224, cl(k * 1.4), BRO, 0.7); for (let n = 0; n < 9; n++) { const u = ease(cl(k * 1.55 - n * 0.095)), x = lerp(400 + (n % 3) * 16 - n * 9, 150, u), y = lerp(248 + (n % 4) * 9, 200, u); bro(n + 2, x, y, now, cl((1 - u) * 9), lerp(1.3, 0.8, u)); }
    },
    herds({ now, s }) {
      // 羊群、牛群、驴，从黑着的城和田野里被赶出来，往帐篷那边去
      const k = ease(s / 7.6), go = k < 0.98; shechem(now, { x: 76, day: 0.42, lit: 0 }); longTent(352, 206, 100, { door: -0.2 }); const x = lerp(20, 330, k); drove([['sheep', 0, 0, 0.8], ['sheep', -30, 12, 0.86], ['sheep', -56, -2, 0.78], ['ox', -98, 10, 0.76], ['ox', -140, 0, 0.72], ['donkey', -186, 12, 0.84], ['donkey', -222, 0, 0.78], ['goat', -256, 14, 0.9], ['sheep', -284, 2, 0.8]], x, 254, now, 1, go); for (const [d, y] of [[24, 228], [-78, 218], [-166, 216]]) bro(3, x + d, y, now, 1, 1.2);
    },
    captives({ now, s }) {
      // 一长队青绿的光，大的小的，从黑着的城里被带出来，旁边是蓝白的光；罐子和包裹驮在驴上
      const k = ease(s / 7.8), T = k * 1.05; shechem(now, { x: 84, day: 0.3, lit: 0, z: 0.56 }); longTent(346, 206, 96, { door: 0 }); const F = (u) => [lerp(84, 380, u), lerp(204, 262, u) + Math.sin(u * 7) * 4]; for (let n = 0; n < 22; n++) { const u = T - n * 0.034; if (u > 0.01) { const [x, y] = F(u); light(x, y + (n % 2) * 6, (n % 3 ? 4.2 : 2.8) * lerp(0.6, 1, cl(u)), HIV, 0.72); } } for (const d of [-0.05, 0.27, 0.56]) { const u = T - d; if (u > 0.02) { const [x, y] = F(u); bro(3, x, y - 18, now, 1, 1.1 * lerp(0.6, 1, cl(u))); } } for (const [d, z] of [[0, 0.8], [56, 0.76]]) donkey(lerp(30, 250, k) - d, 286 - (d ? 5 : 0), z, k < 0.98 ? now * 5 + d : 0, 1, 1);
    },
    stench({ now, s }) {
      // 雅各对两个儿子说话。一股浊气从他们的帐篷往四面飘，飘到哪个村子，哪里的灯就转成红的
      const k = ramp(s, 1.2, 6.8); air(0.26, 190); hills(140, L, R, 1); ground(142, '#33343a'); const V = [[44, 164, 1], [130, 156, 0.8], [270, 156, 0.8], [360, 166, 1], [-80, 170, 1.1], [490, 168, 1.1]]; for (const [x, y, z] of V) { const a = ramp(k, 0.55, 1); haze(x, y - 8, 60 * z, 34 * z, 1.3 * a, RED); for (const [dx, w, h] of [[-15, 24, 17], [10, 26, 20], [32, 18, 13]]) { house(x + dx * z, y, w * z, h * z, 0.7 * (1 - a)); light(x + dx * z, y + 5, 2.4 * z, a > 0.5 ? RED : HIV, 1); } } for (let n = 0; n < 46; n++) { const [vx, vy] = V[n % 6], t = cl(k * 1.4 - RND[n] * 0.4), x = lerp(200, vx, t) + Math.sin(n * 3 + now * 0.4) * 12, y = lerp(216, vy, t) + Math.cos(n * 2) * 7; haze(x, y, 34, 15, 0.75 * cl(k * 4) * (0.5 + 0.5 * RND[n + 60]), '150,132,72'); } longTent(200, 226, 150, { door: 0 }); jac(120, 258, now, 1, 9.4); words(136, 256, 254, 256, now, GOLD, 1, 20); bro(0, 270, 250, now, 1, 1.5); bro(1, 300, 268, now, 1, 1.5);
    },
    ringed({ now, s }) {
      // 他怕的事（半透明）：四面八方的红点围过来，中间只有几顶帐篷、几点小光，越来越暗
      const k = ramp(s, 0.5, 7); air(0.12, 190); hills(140, L, R, 0.8); ground(142, '#2a2c35'); see(0.72, () => { for (let n = 0; n < 220; n++) { const a = 0.4 + (n % 5) * 1.257 + (RND[n + 300] + RND[n + 500] - 1) * 0.5, q = lerp(1.6, 0.6, k) + 0.75 * Math.sqrt(RND[n]), x = 200 + Math.cos(a) * q * 150, y = 220 + Math.sin(a) * q * 60; if (y > 148) { ell(x, y, 2.8, 2.8); fill(`rgba(${RED},0.95)`); if (n % 4 === 0) seg(x + 5, y - 9, x + 5.6, y + 6, WOODC, 0.9, 1.2); } } }); haze(200, 220, 100, 44, 0.9 * (1 - k)); tent(166, 214, 1.1); tent(236, 212, 1.1); for (const [x, y, c, r] of [[180, 236, '204,178,246', 4.6], [226, 238, BRO, 4], [240, 228, BRO, 4], [160, 230, BRO, 4], [212, 246, '255,184,206', 4.6]]) light(x, y, r, c, lerp(1, 0.42, k)); jac(200, 228, now, lerp(1, 0.6, k), 8);
    },
    question({ now, s }) {
      // 两个儿子移到她前面，对着父亲说了那一句。她的光在他们后面，还是暗的；父亲没有再说话
      const k = ramp(s, 0.3, 3), q = ramp(s, 2.8, 4), z = 1.22; g.save(); g.translate(200, 262); g.scale(z, z); g.translate(-200, -262); camp(now, { night: 1, far: 0, soil: '#2a2b34' }); longTent(302, 212, 124, { door: 0.1, lit: 0.5 }); dinah(308, 238, now, 0.1, 9); bro(0, lerp(300, 226, k), lerp(262, 224, k), now, 1, 1.6); bro(1, lerp(338, 244, k), lerp(258, 256, k), now, 1, 1.6); words(214, 224, 116, 236, now, BRO, q, 18); words(232, 254, 116, 242, now, BRO, q, 18); jac(94, 238, now, lerp(1, 0.6, ramp(s, 4, 6.8)), 9.4); g.restore();
    },
  };
};

export const BEATS = [
  { at: '要去看看当地的女子', set: 'out', dur: 7 },
  { at: '把她抓去，同她睡了', set: 'taken', dur: 7 },
  { at: '他的心紧紧恋着底拿', set: 'tender', dur: 7 },
  { at: '把这女孩娶来作妻子', set: 'ask', dur: 7 },
  { at: '他就没有作声', set: 'silent', dur: 7.5 },
  { at: '哈抹出城', set: 'hamorOut', dur: 7 },
  { at: '就从田野回来', set: 'back', dur: 7.5 },
  { at: '一心恋慕你们家的女儿', set: 'plead', dur: 7 },
  { at: '在这里来往做买卖，置产业', set: 'trade', dur: 7.5 },
  { at: '你们尽管多多地要', set: 'price', dur: 8 },
  { at: '话里藏着诡诈', set: 'deceit', dur: 7.5 },
  { at: '只有一个条件我们才答应', set: 'sign', dur: 7.5 },
  { at: '成为一族人', set: 'oneFolk', dur: 7.5 },
  { at: '没有耽搁就去办', set: 'hurry', dur: 7 },
  { at: '父子俩来到城门口', set: 'atGate', dur: 7 },
  { at: '不就都是我们的了吗', set: 'ours', dur: 7.5 },
  { at: '所有男子都受了割礼', set: 'every', dur: 8 },
  { at: '各拿着自己的刀', set: 'third', dur: 7 },
  { at: '把所有男子都杀了', set: 'dark', dur: 8 },
  { at: '从示剑家里带出来', set: 'bringOut', dur: 8 },
  { at: '抢掠了那城', set: 'plunder', dur: 7.5 },
  { at: '他们把羊群、牛群和驴', set: 'herds', dur: 8 },
  { at: '把所有的孩子和妻子都掳了去', set: 'captives', dur: 8 },
  { at: '你们给我惹了大祸', set: 'stench', dur: 7.5 },
  { at: '我和我全家就都完了', set: 'ringed', dur: 7.5 },
  { at: '当妓女对待吗', set: 'question', dur: 8 },
].map((b) => ({ ...b, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
