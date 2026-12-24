// 《罗马书》第 16 章的画面：非比带着信上路；一长串名字，一家一家的灯亮起来；要躲开的人；写信这一头的人问安。
// 光色照第 9 章：保罗 橙，非比 淡玫瑰 PHOEBE，提摩太 淡绿 TIM，众人 蓝白，被问安的 暖金，制造分裂的 红，上帝 金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { TIM } from './philippians-1.js';
import { BRONZE, CLAY, DOTS, FAIR, INK, LEAF, PAUL, POTS, RED, TILE, WARM, romanProps, scatter } from './romans-9.js';
import { GENT, oliveProps } from './romans-11.js';
import { romeProps } from './romans-13.js';
import { P, PLACES, mapProps } from './romans-15.js';

const PHOEBE = '244,176,196';

export const BEATS = [
  { at: '我们的姐妹非比', set: 'phoebe', dur: 8, p: {} },
  { at: '该有的样子接待她', set: 'host', dur: 8, p: {} },
  { at: '问百基拉和亚居拉安', set: 'tents', dur: 7.5, p: {} },
  { at: '把自己的脖子都豁出去', set: 'risk', dur: 7.5, p: {} },
  { at: '初熟果子', set: 'fruit', dur: 7.5, p: {} },
  { at: '问马利亚安', set: 'mary', dur: 7.5, p: {} },
  { at: '曾与我一同坐监', set: 'jail', dur: 7.5, p: {} },
  { at: '亲爱的暗伯利安', set: 'three', dur: 8, p: {} },
  { at: '问亚利多布家里的人安', set: 'great', dur: 8, p: {} },
  { at: '土非拿和土富撒', set: 'mill', dur: 7.5, p: {} },
  { at: '她也是我的母亲', set: 'mother', dur: 7.5, p: {} },
  { at: '问亚逊其土', set: 'streets', dur: 9, p: {} },
  { at: '彼此问安', set: 'greet', dur: 8, p: {} },
  { at: '制造分裂', set: 'split', dur: 7.5, p: {} },
  { at: '花言巧语', set: 'honey', dur: 8, p: {} },
  { at: '在善上聪明', set: 'wise', dur: 7.5, p: {} },
  { at: '践踏在你们脚下', set: 'tread', dur: 8, p: {} },
  { at: '我的同工提摩太', set: 'friends', dur: 7.5, p: {} },
  { at: '我德丢，就是代笔', set: 'scribe', dur: 8, p: {} },
  { at: '也接待全教会的该犹', set: 'gaius', dur: 8, p: {} },
  { at: '与你们所有的人同在。阿们', set: 'grace', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const FAR = scatter(18, L, R, 234, 262, 117, 30).filter(([x]) => x < -10 || x > 410);

const sets = (K0) => {
  const K1 = romanProps(K0), K = { ...K1, ...oliveProps(K1), ...romeProps(K1), ...mapProps(K1) }, { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, bowl, lamp, table, rays, flow, house, tileHouse, walk, turned, round, crowd, bundle, sack, letter, temple, me, tent, map, town, along, trail, voyage, rome, coin, room, door, basket } = K;
  const far = (now, a = 0.5) => crowd(FAR, now, { a, r: 4.2 });
  const turn = (x, y, q, r = 6.6, c = LAMP, to = WARM) => { if (q > 0) haze(x, y, r * 5.5, 0.8 * q); light(x, y, r, c, 1 - q); light(x, y, r * 1.08, to, q); };
  const print = (x0, y0, x1, y1, k, c = LAMP, a = 0.6) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 12)); for (let m = 0; m < n * k; m++) { ell(lerp(x0, x1, m / n), lerp(y0, y1, m / n) + (m % 2) * 4, 2.3, 1.2); fill(`rgba(${c},${a})`); } };
  const night = (H) => { g.fillStyle = '#17172a'; g.fillRect(L, -400, R - L, H + 400); ground(H, 0.5); };
  /** 她带着信走：一点玫瑰色的光，身边一卷信 */
  const she = (x, y, now, on = true) => { haze(x, y, 50, 0.45, PHOEBE); light(x, y - walk(now, on), 9, PHOEBE, 1); letter(x + 18, y - 8 - walk(now, on), 26, -0.5, 0.9); };
  /** 一栋开着正面的小屋，里头的灯 q */
  const open = (x, H, w, h, q, now) => { box(x - w / 2, H - h, w, h, '#1e2440', CLAY, 1, 1.6); poly([[x - w / 2 - 5, H - h + 2], [x - w / 2 + 5, H - h - 11], [x + w / 2 - 5, H - h - 11], [x + w / 2 + 5, H - h + 2]], TILE, CLAY, 1, 1.5); g.beginPath(); for (let n = 1; n < 10; n++) { g.moveTo(lerp(x - w / 2 + 5, x + w / 2 - 5, n / 10), H - h - 11); g.lineTo(lerp(x - w / 2 - 5, x + w / 2 + 5, n / 10), H - h + 2); } ink(CLAY, 0.45, 1); haze(x, H - h * 0.45, w * 0.75, 0.85 * q, '250,190,110'); };
  return {
    phoebe({ s, now }) {
      const k = ramp(s, 0.4, 3.2), q = ramp(s, 4, 7.8); sky(1); hills(150, L, 60, 0.8); g.fillStyle = '#0d1830'; g.fillRect(L, 186, R - L, 400); seg(L, 186, R, 186, PALE, 0.7, 1.3); for (let n = 0; n < 40; n++) { const [u, v] = DOTS[n], x = lerp(110, 800, u), y = 194 + v * 90; g.beginPath(); for (let m = -12; m <= 12; m += 3) { const w = y + Math.sin(m * 0.5 + now * 1.4 + n) * 1.6; m === -12 ? g.moveTo(x + m, w) : g.lineTo(x + m, w); } ink(LAMP, 0.4, 1.1); } poly([[L, 330], [L, 176], [30, 178], [96, 190], [128, 204], [118, 226], [92, 246], [100, 330]], '#182342', PALE, 0.9, 1.4); for (const [x, y, w, h] of [[-60, 176, 46, 38], [-8, 180, 44, 34], [36, 184, 42, 36]]) tileHouse(x, y, w, h, 0.8); box(96, 200, 84, 9, '#5a4030', CLAY, 1, 1.4); for (const x of [112, 140, 168]) seg(x, 208, x, 236, CLAY, 1, 3.4); // 坚革哩的码头：她接过一卷信，走上跳板，船开了
      const vx = lerp(238, 330, q); voyage(vx, 210, 0.95, now, 0.2 + 0.8 * q, 1); const x = k < 1 ? lerp(-10, 176, k) : lerp(176, vx, ramp(s, 3.2, 4)), y = lerp(180, 186, k); if (s < 4.05) she(x, y, now, k < 1); else { haze(vx, 176, 50, 0.6, PHOEBE); light(vx - 4, 180, 7.5, PHOEBE, 1); letter(vx + 14, 176, 22, -0.4, 0.8); } me(56, 200, 8.6, now); [[20, 206], [84, 212]].forEach(([a, b]) => light(a, b, 6, LAMP, 1));
    },
    host({ s, now }) {
      const H = 214, k = ramp(s, 0.4, 3.4), q = ramp(s, 3.2, 6.4); scene(H, 1, 0.3); rome(70, 170, 0.5, 0.7); room(272, H, 220, 146, { now, lit: 0.6 + 0.4 * q }); door(152, H, 44, 92, { open: ramp(s, 1.6, 3), glow: 0.9 }); table(290, H - 22, 100, 22); round(262, H - 25, 1); K.jar(318, H - 25, 28, 1); haze(152, H, 80, 0.6); const x = lerp(-40, 224, k); print(-60, 246, x, 244, 1, PHOEBE); she(x, 226, now, k < 1); [[236, 206], [330, 214], [356, 224], [304, 236]].forEach(([a, b], n) => turn(n ? a : lerp(a + 40, 264, k), n ? b : 232, q, 7)); fade(ramp(s, 4, 5), () => bowl(284, H - 25, 11, '230,180,110', 1)); fade(ramp(s, 5, 6), () => { box(330, H - 7, 44, 7, '#6a5668', FAIR, 1, 1); }); far(now); // 罗马的门开了，水、饼、铺盖都给她预备好
    },
    tents({ s, now }) {
      const H = 216, k = cl(s / 6.6); night(H); haze(200, 150, 180, 0.6, '244,176,96'); box(372, H - 46, 40, 46, '#2b3658', PALE, 0.9, 1.2); lamp(392, H - 48, 0.9, now, 1); seg(40, 78, 360, 78, CLAY, 1, 4); for (const x of [46, 354]) seg(x, 78, x, H, CLAY, 1, 4); poly([[62, 80], [190, 80], [194, 150], [186, 196], [58, 200], [66, 140]], '#5a4450', FAIR, 1, 1.5); poly([[204, 80], [310, 80], [314, 140], [308, 192], [200, 196], [208, 140]], '#4e4c62', FAIR, 1, 1.5); for (let m = 1; m < 6; m++) { seg(62, 80 + m * 20, 188, 80 + m * 19, FAIR, 0.16, 1); seg(206, 80 + m * 19, 310, 80 + m * 18, FAIR, 0.16, 1); } // 两块帐棚布，从上往下一针一针缝成一块；一人一边
      for (let n = 0; n < 15; n++) { const f = ramp(k, n / 15, n / 15 + 0.05); if (f > 0) seg(187, 86 + n * 7.6, 187 + 22 * f, 90 + n * 7.6, FAIR, 1, 2); } const y = 88 + 112 * k; turn(170 + Math.sin(s * 5) * 5, y + 6, 1, 7.6); turn(230 - Math.sin(s * 5) * 5, y + 10, 1, 7.6); K.basket(98, 236, 20); for (const x of [90, 104]) { ell(x, 226, 8, 5); fill('#a08a6a'); ink(CLAY, 1, 1); } me(290, 232, 8.6, now);
    },
    risk({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 2.4), q = ramp(s, 2.2, 3.8); scene(H, 0.7, 0.4); for (const [x, h] of [[-40, 50], [20, 60], [420, 56]]) tileHouse(x, H, 60, h, 0.2); const f = lerp(420, 244, k) + ramp(s, 5, 7) * 60; for (let n = 0; n < 12; n++) { const [u, v] = DOTS[n]; haze(f + u * 170 + Math.sin(now * 0.8 + n) * 8, 130 + v * 100, 44, 0.65, '160,54,44'); } [[20, 226], [44, 242], [74, 220], [100, 240]].forEach(([a, b]) => light(f + a + Math.sin(now * 5 + a) * 3, b, 7, RED, 1)); // 一伙红光朝保罗扑过来，那对夫妻两点光抢上去，挡在他前头
      me(92, 228, 10, now); for (const [y, n] of [[212, 0], [240, 1]]) { const x = lerp(40, 178, q); print(50, y + 10, x, y + 10, q); haze(x, y, 70, 0.95 * q); light(x, y, 9.4, WARM, 1); } for (let n = 0; n < 10; n++) { const y = lerp(150, 256, n / 9); const b = 0.6 + 0.4 * Math.sin(now * 3 + n); ell(204 - Math.pow((n - 4.5) / 4.5, 2) * 14, y, 2.2, 3); fill(`rgba(255,226,158,${q * b})`); }
    },
    fruit({ s, now }) {
      const H = 216, k = ramp(s, 0.4, 3), q = ramp(s, 2.8, 6); scene(H, 1, 0.5); open(104, H, 150, 88, 0.4 + 0.6 * k, now); lamp(104, 170, 0.8, now, 1); box(86, 172, 36, 44, '#2d3558', PALE, 0.9, 1.1); [[46, 206], [68, 196], [140, 196], [162, 206], [60, 232], [104, 236], [148, 232]].forEach(([x, y], n) => turn(x, y, ramp(k, n * 0.1, n * 0.1 + 0.3), 6.6)); g.beginPath(); g.moveTo(296, H + 8); g.bezierCurveTo(300, 180, 286, 160, 300, 120); g.lineTo(312, 120); g.bezierCurveTo(306, 160, 318, 182, 320, H + 8); g.closePath(); fill('#4a3428'); ink(CLAY, 1, 1.4); for (const [a, b] of [[250, 92], [282, 70], [330, 72], [362, 98]]) { g.beginPath(); g.moveTo(305, 132); g.quadraticCurveTo(lerp(305, a, 0.5), b + 14, a, b); ink(CLAY, 1, 4); } for (let n = 0; n < 46; n++) { const [u, v, z] = DOTS[n], t = u * TAU, r = Math.sqrt(v); K.leaf(306 + Math.cos(t) * r * 74, 92 + Math.sin(t) * r * 42, z * TAU, 2, LEAF); } // 夫妻俩家里坐满了人；外头那棵树上，最先熟的一颗果子亮了
      for (const [x, y] of [[262, 108], [296, 84], [346, 112], [322, 66]]) { ell(x, y, 5, 6); fill('#5a7a4a'); ink(LEAF, 1, 1); } haze(276, 128, 60, 0.95 * q); g.beginPath(); g.moveTo(276, 114); g.bezierCurveTo(262, 126, 262, 142, 276, 142); g.bezierCurveTo(290, 142, 290, 126, 276, 114); fill(q > 0.5 ? '#a8589a' : '#5a7a4a'); ink(q > 0.4 ? '255,220,160' : LEAF, 1, 1.6); turn(276, 234, q, 7.6, GENT); far(now, 0.35);
    },
    mary({ s, now }) {
      const H = 210, k = cl(s / 7); scene(H, 1, 0.4); poly([[34, 206], [40, 182], [92, 182], [98, 206]], '#33416b', LAMP, 1, 1.6); ell(66, 182, 27, 7); fill('#2a5a9c'); ink(LAMP, 1, 1.4); for (const x of [38, 94]) seg(x, 206, x, 132, CLAY, 1, 4); seg(30, 134, 102, 134, CLAY, 1, 5); seg(66, 136, 66, 162, FAIR, 1, 1.5); poly([[57, 160], [75, 160], [72, 176], [60, 176]], '#5a4030', CLAY, 1, 1.3); tileHouse(326, H, 110, 80, 0.85); // 从井边到屋门口，来来回回地提水；门口的水罐一只只添满
      const u = k * 3, i = Math.min(2, Math.floor(u)), v = u - i, x = v < 0.55 ? lerp(104, 262, v / 0.55) : lerp(262, 104, (v - 0.55) / 0.45), full = v < 0.55; for (let n = 0; n < 14; n++) { ell(110 + n * 11.4, 238 + (n % 2) * 5, 2.4, 1.3); fill(`rgba(${LAMP},${0.25 + 0.2 * i})`); } for (let n = 0; n < 3; n++) { const f = n < i || (n === i && v > 0.55) || k >= 1 ? 1 : 0; turned(274 + n * 27, 246, 32, POTS.jar, { f: '#5a4a5a', c: f ? LAMP : CLAY }); ell(274 + n * 27, 214, 7, 2.4); fill(f ? '#8ab8f4' : '#120e18'); if (f) haze(274 + n * 27, 228, 26, 0.5, LAMP); } if (k < 1) turned(x + 15, 232, 24, POTS.jug, {}); haze(x, 222, 46, 0.7); light(x, 222 - walk(now * 1.4, k < 1), 8, WARM, 1); [[356, 232], [382, 226]].forEach(([a, b]) => light(a, b, 6.2, LAMP, 0.9)); far(now, 0.35);
    },
    jail({ s, now }) {
      const H = 222, k = ramp(s, 0.6, 4.4), q = ramp(s, 3.6, 6.8); K.cell(H, { slit: [200, 52] }); haze(200, 200, 150, 0.35 + 0.55 * k); me(200, 222, 10, now); [[128, 226], [272, 226]].forEach(([x, y], n) => { const X = lerp(x + (n ? 56 : -56), x, k); haze(X, y, 60, 0.8 * k); light(X, y, 8, WARM, 1); K.chain(X, y + 12, n ? 372 : 28, 196, 18); }); K.chain(200, 234, 200, 262, 4); haze(200, 226, 150, 0.7 * q); flow((t) => [200 + Math.sin(t * 5) * 14, lerp(206, 84, t)], now, { k: q, n: 11, sp: 0.16 }); // 牢里一样锁着，三个人的光挨着
    },
    three({ s, now }) {
      const H = 214; scene(H, 1, 0.3); [[62, 0], [200, 1], [338, 2]].forEach(([x, n]) => { const q = ramp(s, 0.5 + n * 2, 2.2 + n * 2); open(x, H, 112, 92, 0.12 + 0.88 * q, now); lamp(x - 30, 176, 0.72, now, q); box(x - 46, 178, 32, 36, '#2d3558', PALE, 0.9, 1.1); turn(x + 14, 200, q, 8); if (n === 0) { K.grapes(x + 38, 156, 0.8); } else if (n === 1) { at(x + 40, 176, 0.1, () => { seg(0, -22, 0, 36, CLAY, 1, 3.4); poly([[-9, -26], [9, -26], [7, -14], [-7, -14]], '#6b7496', LAMP, 1, 1.2); }); } else for (let m = 0; m < 5; m++) K.wheat(x + 28 + m * 6, 214, 42, now, 0.9); }); const t = cl(s / 6), x = lerp(-60, 338, t); if (s < 7) letter(x, 238, 24, -0.2, 0.9); print(-60, 250, x, 250, 1, PHOEBE); light(x - 20, 238 - walk(now, t < 1), 7.6, PHOEBE, 1); haze(x - 20, 238, 40, 0.5, PHOEBE); far(now, 0.35); // 信带到一家，一家的灯就亮：一家挂着葡萄，一家靠着锄头，一家立着麦穗
    },
    great({ s, now }) {
      const H = 186; scene(H, 1, 0.3); for (const [x, n] of [[96, 0], [304, 1]]) { box(x - 88, 74, 176, H - 74, '#26304f', PALE, 1, 1.6); poly([[x - 94, 76], [x - 83, 62], [x + 83, 62], [x + 94, 76]], TILE, CLAY, 1, 1.5); if (n) for (let m = 0; m < 3; m++) { const u = x - 56 + m * 56; g.beginPath(); g.moveTo(u - 20, H); g.lineTo(u - 20, 130); g.arc(u, 130, 20, Math.PI, 0); g.lineTo(u + 20, H); g.closePath(); fill('#151d38'); ink(PALE, 0.9, 1.4); turned(u, H, 34, POTS.fine, {}); K.leaf(u, 150, -1.9, 2, LEAF); K.leaf(u, 150, -1.2, 2, LEAF); } else for (let m = 0; m < 5; m++) K.column(x - 64 + m * 32, H, 10, 92); haze(x, 120, 60, 0.18, '200,180,240'); box(x - 88, H, 176, 62, '#141a30', PALE, 0.9, 1.4); g.beginPath(); for (let r = 1; r < 4; r++) { g.moveTo(x - 88, H + r * 15); g.lineTo(x + 88, H + r * 15); } ink(PALE, 0.1, 1); const q = ramp(s, 0.8 + n * 2.6, 3.4 + n * 2.6); lamp(x - 62, H + 20, 0.6, now, q); turned(x + 66, H + 58, 30, POTS.jug, {}); turned(x + 44, H + 58, 22, POTS.cook, {}); bundle(x - 62, H + 52, 0.7); [[-34, 34], [-10, 44], [14, 32], [30, 46], [-20, 22]].forEach(([a, b], m) => turn(x + a, H + b, ramp(q, m * 0.15, m * 0.15 + 0.35), 6.4, '120,136,176')); } // 楼上是大户人家的柱廊，亮起来的却是楼下干活的那几间
    },
    mill({ s, now }) {
      const d = ramp(s, 3, 7), H = 212; sky(1 - 0.4 * d); dawn(0.75 * d); ground(H, 0.5); tileHouse(-40, H, 90, 64, 0.8); tileHouse(452, H, 90, 64, 0.8); haze(130, 200, 110, 0.6); const a = now * 0.9; poly([[88, 240], [172, 240], [166, 248], [94, 248]], '#c8b48c', CLAY, 0.7, 1); box(98, 218, 64, 24, '#5a5048', FAIR, 1, 1.4); box(98, 198, 64, 19, '#6e6258', FAIR, 1, 1.4); for (let n = 0; n < 12; n++) seg(103 + DOTS[n][0] * 54, 202 + DOTS[n][1] * 34, 105 + DOTS[n][0] * 54, 203 + DOTS[n][1] * 34, '30,24,20', 0.7, 1.4); ell(130, 199, 32, 8); fill('#83766a'); ink(FAIR, 1, 1.4); ell(130, 200, 6, 2.4); fill('#0a1020'); const hx = 130 + Math.cos(a * 2) * 24, hy = 199 + Math.sin(a * 2) * 6; seg(hx, hy, hx, hy - 16, CLAY, 1, 4); for (let n = 0; n < 14; n++) { const [u, v] = DOTS[n], t = (((now * 0.5 + v) % 1) + 1) % 1; ell(130 + Math.cos(u * TAU) * (44 + t * 16), 228 + Math.sin(u * TAU) * 12 + t * 8, 1.8, 1.4); fill(`rgba(250,236,206,${1 - t})`); } light(62 + Math.cos(a * 2) * 6, 214, 7.8, WARM, 1); light(198 + Math.cos(a * 2) * 6, 214, 7.8, WARM, 1); // 姐妹俩推磨，彼息安揉面做饼；从天黑做到天亮
      const k = cl(s / 6.4); box(258, 206, 100, 8, '#5a4030', CLAY, 1, 1.4); for (const x of [268, 348]) seg(x, 214, x, 240, CLAY, 1, 3.4); ell(282, 203 - Math.sin(s * 4), 15 + Math.sin(s * 4) * 2, 6); fill('#d8c8a4'); ink(CLAY, 1, 1.2); for (let n = 0; n < 6; n++) { const f = ramp(k, n / 6, n / 6 + 0.1); round(314 + (n % 2) * 22, 205 - Math.floor(n / 2) * 7, 0.9, f); } haze(284, 180, 50, 0.7); light(284 + Math.sin(s * 4) * 4, 182, 8, WARM, 1);
    },
    mother({ s, now }) {
      const H = 218, k = ramp(s, 0.4, 3), q = ramp(s, 2.6, 5.4); night(H); room(200, H, 330, 158, { now, lit: 0.8 }); table(200, H - 24, 130, 26); const c = '250,206,150'; bowl(174, H - 27, 13, '230,180,110', 1); haze(200, 180, 130, 0.5 + 0.4 * q); light(132, 200, 7.4, WARM, 1); me(268, 200, 8.8, now); const x = lerp(96, 236, k); haze(x, 226, 60, 0.8, c); light(x, 228 - walk(now, k < 1), 10, c, 1); const bx = lerp(x + 16, 238, q); bowl(bx, lerp(222, H - 27, q), 13, '230,180,110', 1); for (let n = 0; n < 4; n++) { const t = (((now * 0.25 + n / 4) % 1) + 1) % 1; haze(238 + Math.sin(t * 5 + n) * 4, H - 40 - t * 34, 8 + t * 8, 0.4 * q * (1 - t), FAIR); } fade(ramp(s, 4.6, 6.2), () => { g.beginPath(); g.moveTo(290, H + 4); g.quadraticCurveTo(300, H - 9, 322, H - 7); g.lineTo(356, H - 5); g.quadraticCurveTo(364, H, 360, H + 5); g.closePath(); fill('#6a5a48'); ink(CLAY, 1, 1.2); for (let n = 0; n < 5; n++) seg(312 + n * 9, H - 6, 308 + n * 9, H + 4, FAIR, 0.5, 1.6); }); far(now, 0.3); // 做母亲的端了一碗给自己的儿子，又端来一样的一碗给保罗，还替他铺了床
    },
    streets({ s, now }) {
      sky(1); ground(230, 0.3); rome(200, 206, 1.12, 0.12); const k = cl(s / 8); [[70, 200, 5, 0], [330, 204, 6, 1]].forEach(([x, y, m, n]) => { const q = ramp(s, 0.6 + n * 1.8, 2.6 + n * 1.8); haze(x, y, 80, 0.9 * q); for (let i = 0; i < m; i++) turn(x + (i - (m - 1) / 2) * 17, y + 36 + (i % 2) * 11, ramp(q, i / m * 0.7, i / m * 0.7 + 0.3), 7); }); for (let n = 0; n < 34; n++) { const [u, v] = DOTS[n], f = ramp(k, 0.35 + u * 0.55, 0.42 + u * 0.55), x = lerp(-30, 430, DOTS[(n * 7) % 90][0]), y = 150 + v * 66; haze(x, y, 24, 0.7 * f); light(x, y, 3.8, WARM, f); } for (const x of [168, 186, 206, 226]) turn(x, 246 + (x % 4) * 2, ramp(k, 0.7, 0.95), 5.6); far(now, 0.4); // 一串名字念下去，罗马城里这里一处，那里一处，都亮了
    },
    greet({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 3), q = ramp(s, 3, 7); g.fillStyle = '#121a33'; g.fillRect(L, -400, R - L, 700); sky(1); hills(98, L, R, 0.5); g.fillStyle = '#0d1830'; g.fillRect(L, 100, R - L, 90); seg(L, 100, R, 100, PALE, 0.6, 1.2); for (let n = 0; n < 44; n++) { const [u, v] = DOTS[n], x = lerp(L, R, u), y = 108 + v * 62; seg(x - 10, y + Math.sin(now + n), x + 10, y + Math.sin(now + n + 1), LAMP, 0.28, 1.1); } for (const [x, n] of [[20, 0], [104, 1], [200, 2], [292, 3], [380, 4]]) { house(x - 9, 100, 18, 13, ramp(q, n * 0.12, n * 0.12 + 0.2)); house(x + 9, 100, 16, 17, ramp(q, n * 0.12, n * 0.12 + 0.2)); haze(x, 92, 32, 0.8 * ramp(q, n * 0.12, n * 0.12 + 0.2)); flow((t) => [lerp(x, 60 + n * 70, t), lerp(100, 218, t) - Math.sin(Math.PI * t) * 14], now, { k: ramp(q, n * 0.12, n * 0.12 + 0.3), n: 9, sp: 0.2, ph: n * 0.23 }); } g.fillStyle = '#17213f'; g.fillRect(L, 176, R - L, 300); seg(L, 176, R, 176, PALE, 0.6, 1.3); // 近处的人一对一对走拢来问好；海那边的各教会也把问安送过来
      [[52, 216], [128, 240], [204, 214], [280, 240], [352, 216]].forEach(([x, y], n) => { const f = ramp(k, n * 0.1, n * 0.1 + 0.6), d = lerp(28, 8.5, f); haze(x, y, 50, 0.85 * f); light(x - d, y, 7, n % 2 ? LAMP : WARM, 1); light(x + d, y + 3, 7, n % 2 ? WARM : GENT, 1); });
    },
    split({ s, now }) {
      const H = 196, k = ramp(s, 0.4, 2.8), q = ramp(s, 3, 7); scene(H, 0.8, 0.5); K.road((t) => [lerp(L, R, t), 224], () => 22, { n: 40 }); haze(238, 214, 70, 0.7, RED); light(238, 202, 8, RED, 1); light(262, 206, 6.4, RED, 0.9); [[196, 224, 1], [222, 232, 0.8], [212, 214, 0.7]].forEach(([x, y, z], n) => { const f = ramp(s, 0.3 + n * 0.7, 1.1 + n * 0.7); at(lerp(238, x, f), lerp(204, y, f), f, () => { g.scale(z * f + 0.01, z * f + 0.01); poly([[-20, 8], [-18, -7], [-4, -14], [13, -11], [21, 2], [14, 11]], '#4a3440', RED, 1, 1.7); }); }); // 他把石头摆在路中间，想把一队人绊散；他们看见了，一起绕过去
      const G = (t) => [lerp(-60, 384, t), 224 + Math.sin(Math.PI * cl((t - 0.38) / 0.5)) * 30]; for (let n = 0; n < 5; n++) { const t = lerp(0.36, 1, q) - n * 0.055, [x, y] = G(t); haze(x, y, 34, 0.6); light(x, y - walk(now + n, q > 0 && q < 1), 7, WARM, 1); } if (q > 0) for (let m = 0; m < 30; m++) { const t = m / 30; if (t < lerp(0.36, 1, q)) { const [x, y] = G(t); ell(x, y + 9, 2.2, 1.2); fill('rgba(255,226,158,0.5)'); } } tileHouse(430, H, 90, 60, 0.8);
    },
    honey({ s, now }) {
      const H = 218, q = ramp(s, 3, 6.4); night(H); haze(290, 190, 120, 0.6, RED); table(300, H - 22, 128, 26); K.bowl(262, H - 25, 14, '230,180,110', 1); for (const [x, y] of [[292, 0], [306, 0], [299, -7]]) round(x, H - 25 + y, 0.9); K.grapes(332, H - 44, 0.9); turned(352, H - 25, 30, POTS.jug, {}); light(300, 158, 11, RED, 1); // 他面前的桌子越堆越满；从他那里飘来的话先是金的，飘到老实人跟前就发黑了
      for (let n = 0; n < 34; n++) { const t = (((now * 0.13 + n / 34) % 1) + 1) % 1, x = lerp(284, 92, t) + Math.sin(n * 2.3) * 9, y = 158 + Math.sin(t * 7) * 16 + t * 50 + Math.cos(n * 1.7) * 8, b = cl((t - 0.45) * 3) * q; ell(x, y, 3, 3); fill(b > 0.5 ? '#050409' : `rgb(${Math.round(lerp(255, 60, b))},${Math.round(lerp(214, 40, b))},${Math.round(lerp(130, 50, b))})`); if (b > 0.3) ink('150,90,110', b, 1); } [[40, 226], [66, 238], [84, 222], [106, 240]].forEach(([x, y]) => { light(x, y, 7, LAMP, 1 - 0.6 * q); haze(x, y, 32, 0.6 * q, '60,40,60'); }); fade(q, () => { round(276, H - 25, 0.9); round(284, H - 32, 0.9); K.basket(314, H + 20, 20); round(306, H + 8, 0.8); round(320, H + 8, 0.8); });
    },
    wise({ s, now }) {
      const k = cl(s / 7), H = 190; scene(H, 1, 0.6); const A = (t) => [lerp(200, 356, ease(t)), lerp(290, 176, t)], B = (t) => [lerp(200, 44, ease(t)), lerp(290, 176, t)]; K.road(B, (t) => lerp(18, 7, t), { n: 14, a: 0.55 }); K.road(A, (t) => lerp(18, 7, t), { n: 14 }); for (let n = 0; n < 9; n++) { const [u, v] = DOTS[n]; haze(20 + u * 90, 130 + v * 60, 40, 0.6, '110,44,44'); } haze(360, 160, 120, 0.9); tileHouse(364, 178, 60, 44, 1); // 岔路口：左边黑烟里那条，他们一步也没踩过；右边这条，灯一盏盏点上，越走越熟
      for (let n = 0; n < 6; n++) { const t = 0.3 + n * 0.12, [x, y] = A(t), f = ramp(k, n * 0.12, n * 0.12 + 0.12), z = lerp(0.8, 0.45, t); for (const e of [-1, 1]) lamp(x + e * lerp(34, 16, t), y - 2, z, now, f); } for (let n = 0; n < 5; n++) { const t = lerp(0.12, 0.92, k) - n * 0.07; if (t < 0) continue; const [x, y] = A(t); haze(x, y - 6, 30, 0.6); light(x + (n % 2) * 9 - 4, y - 6 - walk(now + n, k < 1), lerp(8, 5, t), WARM, 1); } for (let n = 0; n < 20 * k; n++) { const [x, y] = A(n / 22); ell(x + (n % 2) * 7 - 3, y, 2, 1.1); fill('rgba(255,226,158,0.7)'); }
    },
    tread({ s, now }) {
      const H = 176, k = ramp(s, 1.2, 5), q = ramp(s, 4, 7.4); scene(H, 0.9, 0.5); haze(200, -10, 230, 0.95 * k); const N = 40, a = 1 - q; const S = (t) => [lerp(96, 316, t), 226 + Math.sin(t * 13 - now * (1 - k) * 1.6) * 13 * (1 - 0.6 * k)]; g.beginPath(); for (let n = 0; n <= N; n++) { const [x, y] = S(n / N); n ? g.lineTo(x, y) : g.moveTo(x, y); } ink('150,60,60', a, 11); g.beginPath(); for (let n = 0; n <= N; n++) { const [x, y] = S(n / N); n ? g.lineTo(x, y) : g.moveTo(x, y); } ink('40,18,28', a, 7.4); if (q > 0) for (let n = 0; n < 9; n++) { const [x0, y0] = S(n / 9 + 0.01), [x1, y1] = S(n / 9 + 0.07), d = (DOTS[n][0] - 0.5) * 22 * q; seg(x0, y0 + d, x1, y1 + d * 0.4, '170,66,62', q, 9); seg(x0, y0 + d, x1, y1 + d * 0.4, '50,20,30', q, 6); } const [hx, hy] = S(1); fade(a, () => { poly([[hx - 4, hy - 7], [hx + 12, hy - 7], [hx + 24, hy], [hx + 12, hy + 7], [hx - 4, hy + 7]], '#3a1a26', '190,80,76', 1, 1.6); path([[hx + 24, hy], [hx + 34, hy - 3]]); ink(RED, 1 - k, 1.4); }); // 地上一条蛇；一双双脚印从它身上踏过去，它碎成了灰
      for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) { const f = ramp(k, n / 11 + r * 0.03, n / 11 + r * 0.03 + 0.08), x = 84 + n * 28 + (r % 2) * 9, y = 210 + r * 11; fade(f, () => { at(x, y, 0.1 * (r % 2 ? 1 : -1), () => { ell((DOTS[n + r * 9][0] - 0.5) * 8, (n % 2) * 4, 5.4, 2.5); fill('rgba(255,226,158,0.9)'); }); }); } for (let n = 0; n < 26; n++) { const [u, v] = DOTS[n], t = (((now * 0.2 + v) % 1) + 1) % 1; ell(lerp(96, 330, u) + t * 20, 222 - t * 50, 2, 2); fill(`rgba(150,130,140,${q * (1 - t) * 0.8})`); } for (let n = 0; n < 5; n++) { const x = lerp(-10, 350, k) - n * 24; haze(x, 190, 34, 0.7); light(x, 192 + (n % 2) * 6 - walk(now + n, k < 1), 7.4, WARM, 1); } light(200, 10, 14, GOLD, k);
    },
    friends({ s, now }) {
      const H = 214; night(H); room(200, H, 340, 160, { now, lit: 0.75, hang: false }); table(200, H - 22, 150, 24); lamp(256, H - 25, 0.8, now, 1); K.papyrus(162, 128, 76, 54, { write: 0.9, cols: 2 }); haze(200, 160, 130, 0.5); [[70, 218, TIM], [130, 240, LAMP], [270, 240, LAMP], [330, 218, LAMP]].forEach(([x, y, c], n) => { const q = ramp(s, 0.4 + n * 1.3, 1.8 + n * 1.3), X = lerp(x + (x < 200 ? -36 : 36), x, q); haze(X, y, 46, 0.8 * q, c); light(X, y - Math.sin(Math.PI * q) * 12, n ? 7.2 : 9, c, 0.5 + 0.5 * q); flow((t) => [lerp(X, 200, t), lerp(y - 10, 158, t) - Math.sin(Math.PI * t) * 24], now, { k: q, n: 8, sp: 0.24, c, ph: n * 0.24 }); }); me(200, 236, 8.8, now); // 写信这头，一个一个凑过来，都要在信上添一句问安
    },
    scribe({ s, now }) {
      const k = ramp(s, 0.6, 3.6); K.desk(now, s, { write: 0.94, ink0: 0.6, dur: 7 }); me(lerp(110, 44, k), 208 - walk(now, k < 1), lerp(10, 7.6, k), now, 1 - 0.35 * k); // 一直替人写字的那一位，这一行写的是自己
      haze(330, 110, 40 + 60 * k, 0.9 * k, LAMP); flow((t) => [330 + Math.sin(t * 6) * 10, lerp(96, -30, t)], now, { k, n: 11, sp: 0.2, c: LAMP });
    },
    gaius({ s, now }) {
      const H = 216, k = ramp(s, 0.4, 4), q = ramp(s, 3.8, 6.4); scene(H, 1, 0.3); open(118, H, 220, 112, 0.4 + 0.6 * k, now); lamp(118, 122, 0.8, now, 1); seg(118, 104, 118, 118, CLAY, 1, 1.4); table(118, H - 20, 130, 20); round(90, H - 23, 1); round(140, H - 23, 1); me(118, 178, 8, now); for (let n = 0; n < 9; n++) { const f = ramp(k, n * 0.08, n * 0.08 + 0.3), x = 36 + n * 21; turn(lerp(x + 160, x, f), 236 + (n % 2) * 10, f, 6.6); } // 该犹的屋子坐满了人；右边是管全城钱库的以拉都，和弟兄括土
      temple(330, H, 104, 92); box(306, 192, 48, 28, '#5a3d26', CLAY, 1, 1.6); box(302, 186, 56, 8, '#6a4a30', CLAY, 1, 1.4); box(326, 196, 8, 9, '#8a6a3a', FAIR, 1, 1); for (let n = 0; n < 5; n++) coin(292 - n * 6 + (n % 2) * 9, 224 + (n % 3) * 4, 5, { flip: 0.55 }); turn(314, 240, q, 8); turn(350, 238, ramp(s, 5, 7), 7); K.band(314, 240, 8, 0.9); far(now, 0.3);
    },
    grace({ s, now }) {
      map(now); const A = PLACES, r = [A.corinth, P(20.6, 37.4), P(16.8, 37.4), P(13.6, 39.2), P(12.2, 41.2), A.rome], k = ramp(s, 0.3, 5), q = ramp(s, 5, 8); trail(r, k, PHOEBE); [A.jerusalem, A.antioch, A.ephesus, A.philippi, A.corinth].forEach((p, n) => town(p, 0.4 + 0.6 * ramp(q, n * 0.1, n * 0.1 + 0.3))); town(A.rome, k > 0.95 ? 1 : 0.1, GOLD, 1.5); haze(A.rome[0], A.rome[1], lerp(30, 260, q), 0.95 * ramp(s, 4.6, 6)); town(A.spain, 0.5 * q); const [x, y] = along(r, k); if (k < 1) { haze(x, y, 34, 0.7, PHOEBE); light(x, y - 2, 6.4, PHOEBE, 1); letter(x + 13, y - 6, 18, -0.4, 0.7); } else { light(A.rome[0], A.rome[1] - 2, 5.4, PHOEBE, 1); for (let n = 0; n < 9; n++) { const [u, v] = DOTS[n + 40]; light(A.rome[0] - 34 + u * 62, A.rome[1] - 22 + v * 34, 3.2, WARM, q); } } // 信从哥林多过海，到了罗马；恩典从那里散开，照着所有的人
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
