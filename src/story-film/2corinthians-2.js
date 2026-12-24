// 《哥林多后书》第 2 章的画面：不愿带着忧愁去；流泪写的信；饶恕那个人；在特罗亚找不到提多；凯旋队伍与香气。
// 谁是哪种光照第 1 章；叫大家忧愁的那个人也是蓝白光，只是暗；撒旦只画从门缝钻进来的黑烟。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, BRONZE, CLAY, FAIR, PAUL, RED, TILE, TIM, TITUS, kor } from './2corinthians-1.js';

export const BEATS = [
  { at: '不再带着忧愁到你们那里去', set: 'turn', dur: 7.5, p: {} },
  { at: '我的喜乐就是你们大家的喜乐', set: 'fire', dur: 7, p: {} },
  { at: '流着许多眼泪写给你们的', set: 'tears', dur: 8, p: {} },
  { at: '叫你们大家忧愁', set: 'ripple', dur: 7, p: {} },
  { at: '受了多数人的这个责罚', set: 'outside', dur: 7, p: {} },
  { at: '被过度的忧愁吞没', set: 'drown', dur: 8, p: {} },
  { at: '向他确实表明你们的爱', set: 'home', dur: 7.5, p: {} },
  { at: '你们饶恕谁什么，我也饶恕', set: 'knot', dur: 7.5, p: {} },
  { at: '占了便宜', set: 'smoke', dur: 7.5, p: {} },
  { at: '有一扇门为我开了', set: 'troas', dur: 7, p: {} },
  { at: '没有找到我的弟兄提多', set: 'seek', dur: 8, p: {} },
  { at: '带着我们走在凯旋的行列中', set: 'triumph', dur: 8, p: {} },
  { at: '在各处散发出认识他的香气', set: 'scent', dur: 8, p: {} },
  { at: '从生命到生命的气味', set: 'two', dur: 8, p: {} },
  { at: '谁担当得起呢', set: 'who', dur: 7, p: {} },
  { at: '拿上帝的道（上帝的话）做买卖', set: 'stall', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

/** 青铜香炉：三只脚，底在 (x, y)，高 h；第 14 节起几刻是同一只 */
export const censer = (K, x, y, h, now, lit = 1) => { const { ell, fill, ink, seg, haze, g } = K, w = h * 0.42; for (const e of [-1, 0, 1]) seg(x + e * w * 0.7, y, x + e * w * 0.34, y - h * 0.5, BRONZE, 1, 2.6); g.beginPath(); g.moveTo(x - w, y - h * 0.86); g.quadraticCurveTo(x - w * 0.8, y - h * 0.42, x, y - h * 0.42); g.quadraticCurveTo(x + w * 0.8, y - h * 0.42, x + w, y - h * 0.86); g.closePath(); fill('#6b4a2c'); ink(BRONZE, 1, 1.7); ell(x, y - h * 0.86, w, w * 0.24); fill('#2a1712'); ink(FAIR, 1, 1.4); if (lit > 0.02) { ell(x, y - h * 0.87, w * 0.72, w * 0.15); fill(`rgba(244,140,70,${0.9 * lit})`); haze(x, y - h, h * 0.9, 0.7 * lit, '244,176,96'); } };
/** 一缕香：从 (x0, y0) 飘到 (x1, y1)，k 飘出多远 */
export const wisp = (K, x0, y0, x1, y1, now, k = 1, { c = '255,222,150', ph = 0, amp = 9, a = 1, w = 2 } = {}) => { if (k <= 0.02) return; const P = []; for (let m = 0; m <= 40 * k; m++) { const t = m / 40; P.push([lerp(x0, x1, t) + Math.sin(t * 8 - now * 1.1 + ph) * amp * t, lerp(y0, y1, 1 - (1 - t) ** 1.7) + Math.cos(t * 6 - now + ph) * amp * 0.4 * t]); } if (P.length < 2) return; K.path(P); K.ink(c, 0.16 * a, w * 6); K.path(P); K.ink(c, 0.6 * a, w); };

const sets = (K0) => {
  const K = kor(K0), { g, at, bowl, ell, fill, hills, horse, ink, light, moon, path, ring, seg, sky, spokes, water, wheat, haze, ground, scene, fade, poly, box, fire, lamp, loaf, table, papyrus, inkpot, road, feet, flow, tileHouse, colony, door, temple, torch, me, one, far, step, wallRoom, boat, town, pile, quay } = K;
  return {
    turn({ s, now }) {
      // 走到离城不远的地方，停住，掉头回去；脚印去了又回
      sky(0.9); hills(180, L, R, 0.7); ground(190, 0.4); const f = (t) => [lerp(-60, 286, t), 248 - 40 * ease(t)]; road(f, (t) => lerp(17, 8, t)); colony(326, 208, 0.62, 0.7); haze(300, 170, 120, 0.5, '120,130,170'); const go = ramp(s, 0, 2.8), bk = ramp(s, 3.8, 7), far0 = lerp(0.15, 0.72, go), t = lerp(far0, 0.2, bk); for (let m = 0; m < 24; m++) { const u = 0.15 + (m / 24) * 0.57; if (u < far0) { const [x, y] = f(u); ell(x, y - 4 + (m % 2) * 4, 2.6, 1.3); fill(`rgba(${PAUL},0.6)`); } if (bk > 0 && u > t) { const [x, y] = f(u); ell(x - 5, y + 5 + (m % 2) * 4, 2.6, 1.3); fill('rgba(255,214,170,0.75)'); } } const [x, y] = f(t); me(x, y - 7 - step(now, (go < 1 && go > 0) || (bk > 0 && bk < 1)), 9, now);
    },
    fire({ s, now }) {
      // 他拿来一支火把，大家围着的火一下子旺起来，每个人都照亮
      const H = 214, k = ramp(s, 2, 4.4); scene(H, 0.9, 0.7); town(H, 0.4); box(164, 210, 72, 22, '#2b3a68', PALE, 1, 1.4); for (const x of [178, 200, 222]) seg(x - 14, 208, x + 14, 203, CLAY, 1, 5); fire(200, 206, lerp(0.35, 2.1, k), now); haze(200, 210, 190, 0.7 * k, '244,176,96'); const x = lerp(-20, 138, ramp(s, 0, 2)); torch(x + 14, 226, 0.9, now); me(x, 238 - step(now, s < 2), 9, now);
      [[92, 232], [112, 252], [156, 258], [204, 260], [250, 256], [292, 246], [306, 226]].forEach(([a, b]) => { one(a, b, 6, LAMP, 0.35 + 0.65 * k); if (k > 0) haze(a, b, 34, 0.55 * k); }); far(now, 0.5);
    },
    tears({ s, now, half }) {
      const H = 228; wallRoom(H, { half, warm: 0.15 }); lamp(330, 118, 0.9, now); box(304, 119, 52, 5, '#5a4030', CLAY, 1, 1.1); haze(196, 146, 170, 0.8 * ramp(s, 5, 7.4)); papyrus(196, 146, 208, 104, { write: 0.2 + 0.7 * cl(s / 7), pen: 1 }); table(196, 214, 220, 40); inkpot(118, 212, 0.95); me(66, 214, 10, now);
      // 眼泪一滴一滴落在纸上，晕开一小片
      [[142, 126, 0.6], [214, 158, 1.7], [168, 174, 2.8], [246, 120, 3.7], [198, 136, 4.6]].forEach(([x, y, t]) => { const q = cl((s - t) / 0.7), w = ramp(s, t + 0.7, t + 1.8); if (q > 0 && q < 1) { const yy = lerp(24, y, q * q); g.beginPath(); g.moveTo(x, yy - 9); g.quadraticCurveTo(x + 5, yy, x, yy + 3); g.quadraticCurveTo(x - 5, yy, x, yy - 9); fill('rgba(170,206,255,0.95)'); } if (w > 0) { ell(x, y, 11 * w, 6.4 * w); fill('rgba(110,132,186,0.34)'); ell(x + 4, y + 2, 7 * w, 4.6 * w); fill('rgba(110,132,186,0.3)'); } });
    },
    ripple({ s, now }) {
      // 一颗石子丢进水里，浪一圈圈推开，岸边一圈灯都跟着暗了
      scene(160, 0.8, 0.7); ell(200, 208, 176, 46); fill('#0d1938'); ink(PALE, 0.9, 1.8); for (let n = 0; n < 4; n++) { ell(200, 208, 168 - n * 22, 43 - n * 6, 0, 0.3, 2.8); ink(PALE, 0.16, 0.9); } for (const [x, y, w] of [[36, 236, 26], [90, 168, 18], [318, 170, 20], [372, 232, 24], [252, 262, 20]]) K.rock(x, y, w, w * 0.6); const q = cl(s / 1.2), y = lerp(20, 206, q * q); if (q < 1) { ell(200, y, 8, 7); fill('#6a4048'); ink(RED, 1, 1.5); } const k = ramp(s, 1.2, 5.6); g.save(); ell(200, 208, 174, 45); g.clip(); for (let n = 0; n < 5; n++) { const r = k * 190 - n * 26; if (r > 0) { ell(200, 208, r, r * 0.26); ink('168,178,216', 0.9 - n * 0.16, 2.6 - n * 0.3); } } g.restore();
      for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU + 0.2, d = ramp(k, 0.5 + 0.03 * (n % 5), 0.95); one(200 + Math.cos(t) * 188, 204 + Math.sin(t) * 52, 6.2, LAMP, 1 - 0.68 * d); }
    },
    outside({ s, now }) {
      // 门关上了，众人都在屋里；他一个人在外面，风从身边刮过去
      const H = 226, k = ramp(s, 0.6, 2.4); scene(H, 0.8, 0.6); box(-30, 82, 240, H - 82, '#241f33', CLAY, 1, 1.9); poly([[-37, 84], [-23, 67], [203, 67], [217, 84]], TILE, CLAY, 1, 1.6); lamp(90, 128, 0.9, now); box(64, 129, 52, 5, '#5a4030', CLAY, 1, 1); [[6, 206], [34, 214], [62, 202], [92, 214], [120, 204], [146, 214]].forEach(([x, y]) => one(x, y, 6)); door(204, H, 34, 96, { open: 1 - k, glow: 0.8 * (1 - k) }); const x = lerp(170, 318, ramp(s, 0, 3)); feet(222, 306, 246, ramp(s, 0.6, 3), 0.45); one(x, 240, 7, LAMP, lerp(1, 0.55, k)); for (let n = 0; n < 7; n++) { const t = (now * 0.28 + n * 0.37) % 1, u = lerp(470, 220, t), y = 150 + n * 13; g.beginPath(); g.moveTo(u, y); g.quadraticCurveTo(u - 24, y - 7, u - 50, y + 2); ink(PALE, 0.6 * k * Math.sin(Math.PI * t), 1.3); }
    },
    drown({ s, now }) {
      // 快要被浪吞没的一点光；众人抛下绳子，把它拉到岸上来
      sky(0.7); const sink = ramp(s, 0, 2.4), t = ramp(s, 2.2, 3.4), up = ramp(s, 3.8, 6.8), st = lerp(0.42, 0.1, up); water(0, 3, st, 172); const x = lerp(262, 118, up), y = up > 0.7 ? lerp(212, 196, (up - 0.7) / 0.3) : lerp(lerp(184, 214, sink), 212, up); one(x, y, 8, LAMP, lerp(1, 0.5, sink) + 0.5 * up); haze(x, y, 60, 0.6 * up); fade(1 - 0.6 * up, () => water(5, 7, st, 176)); poly([[L, 330], [L, 206], [104, 206], [128, 214], [140, 236], [150, 330]], '#1c2849', PALE, 0.95, 1.6);
      if (t > 0) { const e = [lerp(90, x, t), lerp(190, y, t) - Math.sin(Math.PI * t) * 34]; g.beginPath(); g.moveTo(84, 192); g.quadraticCurveTo((84 + e[0]) / 2, (192 + e[1]) / 2 - 22 * (1 - up), ...e); ink(CLAY, 1, 2.8); } me(76, 192, 8.6, now); [[50, 194], [26, 190], [2, 195], [-26, 191]].forEach(([a, b]) => one(a, b, 6));
    },
    home({ s, now }) {
      // 门重新打开，他走进来，桌边空着的那个位子就是留给他的
      const H = 226, o = ramp(s, 0.4, 2), w = ramp(s, 1.8, 5.2), k = ramp(s, 5, 6.6); wallRoom(H, { warm: 0.6 }); door(334, H, 62, 128, { open: o, glow: 0.25 }); lamp(176, 84, 1, now); box(144, 85, 64, 5, '#5a4030', CLAY, 1, 1.1); table(168, 196, 216, 42); for (const x of [96, 140, 196, 240]) loaf(x, 193, 1.2); bowl(168, 193, 15, '150,50,70'); [[50, 206], [72, 236], [118, 246], [168, 250], [40, 232]].forEach(([x, y]) => one(x, y, 6.6)); const x = lerp(336, 220, w), y = lerp(214, 244, w); haze(220, 244, 60, 0.25 + 0.6 * k); ell(220, 246, 14, 4.4); ink(GOLD, 0.8 * (1 - w), 1.4); one(x, y - step(now, w > 0 && w < 1), 7.4, LAMP, 0.5 + 0.5 * k); haze(x, y, 44, 0.6 * k);
    },
    knot({ s, now }) {
      // 两头拉紧的死结：他们先松手，他也松手，结开了，绳子落下来
      const H = 222, a = ramp(s, 1.4, 3), b = ramp(s, 2.4, 4), k = ramp(s, 3.4, 5.6), ya = lerp(150, 236, k); scene(H, 0.85, 0.6); haze(200, 60, 150, 0.7 * k); const rope = (x0, xe, e) => { g.beginPath(); g.moveTo(x0, lerp(196, 240, k)); g.bezierCurveTo(200 + e * 90, lerp(168, 226, k), 200 + e * 60, lerp(152, 256, k), xe, ya); }; for (const [x0, xe, e] of [[lerp(66, 92, a), lerp(190, 170, k), -1], [lerp(334, 308, b), lerp(210, 230, k), 1]]) { rope(x0, xe, e); ink('90,60,40', 1, 7); rope(x0, xe, e); ink(CLAY, 1, 4.4); }
      const q = 1 - k; if (q > 0.03) { const z = lerp(1.7, 1, q); fade(cl(q * 2), () => at(200, lerp(152, 214, k), 0, () => { g.scale(z, z); for (const [cx, cy, rx, ry, rot] of [[-8, 0, 13, 8, 0.6], [8, 0, 13, 8, -0.6], [0, -5, 11, 7, 0], [0, 6, 10, 6, 0.2]]) { ell(cx, cy, rx, ry, rot); ink('90,60,40', 1, 6.6); ell(cx, cy, rx, ry, rot); ink(CLAY, 1, 4); } })); } me(52, 212, 10, now); one(348, 212, 7.4); one(370, 226, 6); one(328, 234, 6); far(now);
    },
    smoke({ s, now }) {
      // 黑烟从门缝底下钻进来；屋里的人看见了，把缝堵上，点亮了灯
      const H = 226, sm = ramp(s, 0.2, 2.8), w = ramp(s, 2.6, 5), k = ramp(s, 5, 6.8), Q = sm * (1 - k); wallRoom(H, { warm: 0.1 + 0.5 * k }); door(310, H, 66, 134); for (let n = 0; n < 16; n++) { const t = (now * 0.12 + n * 0.381) % 1, x = lerp(312, 150, t * sm), y = 226 - Math.abs(Math.sin(t * 2.4 + n)) * 9 - t * 13 * ((n % 3) + 1), v = Q * Math.sin(Math.PI * Math.min(1, t * 1.3 + 0.1)); haze(x, y - 6, 40 + t * 30, 0.62 * cl(v), '92,84,104'); haze(x, y, 26 + t * 16, 1.3 * cl(v), '6,5,10'); haze(x + 8, y + 4, 26, 0.34 * cl(v), RED); } seg(276, 226, 344, 226, RED, 0.6 * Q, 2.4);
      const bx = lerp(212, 310, w); box(bx - 38, H - 14, 76, 15, '#5a4030', CLAY, 1, 1.6); seg(bx - 34, H - 6, bx + 34, H - 6, CLAY, 0.4, 0.9); one(bx - 50, 238, 7); one(bx - 72, 246, 6.4); lamp(130, 120, 1, now, 0.35 + 0.65 * k); box(98, 121, 64, 5, '#5a4030', CLAY, 1, 1.1); haze(130, 110, 130, 0.7 * k, '244,176,96'); [[60, 236], [88, 248], [122, 240]].forEach(([x, y]) => one(x, y, 6, LAMP, 0.5 + 0.5 * k)); me(36, 220, 9, now);
    },
    troas({ s, now }) {
      // 特罗亚的港口：城门大开，听的人往他这边来
      sky(1); moon(48, 38, 1, 0); hills(178, 90, R, 0.8); water(2, 7, 0.04, 190); quay(110, R, 214); [[330, 60, 44], [392, 54, 38], [480, 70, 50], [580, 64, 44], [690, 70, 50]].forEach(([x, w, h]) => tileHouse(x, 214, w, h, 0.7)); const o = ramp(s, 0.6, 3); haze(222, 160, 130, 0.9 * o); box(158, 84, 128, 130, '#25325a', PALE, 1, 1.8); box(150, 76, 144, 9, '#2d3c6a', PALE, 1, 1.4); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(158, 84 + r * 21); g.lineTo(286, 84 + r * 21); } ink(PALE, 0.22, 0.9); box(182, 112, 80, 102, '#070b18', CLAY, 1, 1.8); g.fillStyle = `rgba(255,220,150,${0.95 * o})`; g.fillRect(183, 113, 78, 101); for (const e of [-1, 1]) { const x0 = 222 + e * 40, x1 = x0 - e * 40 * Math.cos(o * 1.9), d = 9 * Math.sin(o * 1.6); poly([[x0, 112], [x1, 112 - d], [x1, 214 + d], [x0, 214]], '#5a3d26', CLAY, 1, 1.6); }
      boat(24, 246, 0.72, now, 0.15); me(140, 204, 9, now); [[204, 0], [226, 0.3], [246, 0.15], [216, 0.5]].forEach(([, d], n) => { const q = ramp(s, 2.4 + d * 3, 5 + d * 3); one(lerp(222, 162 + n * 17, q), 206 + (n % 2) * 4, 6, LAMP, ramp(s, 2 + d * 3, 2.8 + d * 3)); });
    },
    seek({ s, now }) {
      // 他提着灯在码头上来回找，一个个都不是提多；最后上了船，往对岸去
      sky(0.9); hills(176, L, 40, 0.8); water(2, 7, 0.12, 188); const b = ramp(s, 5, 8), bx = lerp(118, 46, b), T = cl(s / 4.4), on = ramp(s, 4.6, 5.4); boat(bx, 236, 0.86, now, 0.25 + 0.75 * b, -1); quay(186, R, 214); [[330, 66, 50], [420, 60, 42], [520, 74, 54], [640, 70, 46]].forEach(([x, w, h]) => tileHouse(x, 214, w, h, 0.7)); const px = lerp(206, 350, 0.5 - 0.5 * Math.cos(T * Math.PI * 4)), x = lerp(px, bx - 4, on), y = lerp(203, 222, on); [[238, 206], [272, 205], [312, 207], [366, 205]].forEach(([a, c]) => one(a, c, 6, LAMP, 0.6 + 0.4 * cl(1 - Math.abs(a - x) / 26))); haze(x, y - 6, 60, 0.6, '244,176,96'); lamp(x + 14, y - 12, 0.6, now); me(x, y - step(now, s < 5.4), 8.4, now);
    },
    triumph({ s, now }) {
      // 凯旋的队伍：前头是马拉的车，车上只有一团金光；后面的人捧着香
      const H = 214; sky(0.9); [[-300, 90, 70], [-190, 84, 60], [-90, 90, 74], [470, 90, 70], [580, 84, 60], [690, 90, 74]].forEach(([x, w, h]) => tileHouse(x, H - 6, w, h, 1)); temple(66, H - 6, 116, 90, 0.8); K.stoa(364, H - 6, 120, 80, 6, 0.8); ground(H - 4, 0.6); road((t) => [lerp(L, R, t), 238], () => 22, { n: 44 }); const X = lerp(150, 262, cl(s / 7.4)); haze(X + 76, 104, 170, 1); for (const [d, y] of [[34, -7], [0, 0]]) horse(X + d + 4, 236 + y, 0.86, now * 5 + d, 1, ['#5a4a6a', FAIR, '226,180,90']); seg(X - 62, 214, X - 14, 208, CLAY, 1, 2.6); g.beginPath(); g.moveTo(X - 98, 190); g.quadraticCurveTo(X - 92, 224, X - 72, 226); g.lineTo(X - 56, 226); g.lineTo(X - 52, 184); g.quadraticCurveTo(X - 62, 196, X - 98, 190); g.closePath(); fill('#7a5a2c'); ink(GOLD, 1, 1.7); for (let n = 0; n < 4; n++) ring(X - 86 + n * 10, 208, 3.2, GOLD, 0.8, 1.1); spokes(X - 74, 230, 13, now * 2.4, GOLD, 1); light(X + 76, 104, 18, GOLD, 1); // 车是空的，领路的是最前面那团光
      [[-124, 0], [-150, 1], [-176, 0], [-202, 1], [-228, 0], [-254, 1]].forEach(([d, e], n) => { const x = X + d, y = 238 + e * 9 - step(now + n, true); if (n === 0) me(x, y, 8.6, now); else one(x, y, 6.4, n === 1 ? TIM : LAMP); if (n % 2 === 0) { bowl(x + 14, y + 3, 7, '244,150,80'); wisp(K, x + 14, y - 4, x - 14, 110, now, 1, { ph: n, amp: 12 }); } });
    },
    scent({ s, now }) {
      // 一只香炉，香气飘过山，飘进各处的村子，窗子一扇扇亮
      sky(0.9); hills(166, L, R, 0.9); ground(168, 0.35); [[54, 176, 0.62], [128, 164, 0.5], [282, 166, 0.52], [352, 180, 0.66], [-70, 190, 0.8], [-190, 178, 0.7], [470, 190, 0.8], [600, 178, 0.7]].forEach(([x, y, z], n) => { const e = Math.min(1.8, Math.abs(x - 200) / 100) * 0.8, q = ramp(s, 2.6 + e, 4.4 + e); haze(x, y - 14, 60 * z, 0.7 * q); tileHouse(x - 18 * z, y, 44 * z, 32 * z, q); tileHouse(x + 30 * z, y + 6 * z, 44 * z, 30 * z, q); one(x + 4 * z, y + 13 * z, 4.8, LAMP, 0.4 + 0.6 * q); wisp(K, 200, 178, x, y - 34 * z - 8, now, ramp(s, 0.4 + n * 0.1, 4.2 + (n > 3 ? 1.6 : 0)), { ph: n * 1.7, amp: 11, w: 2.4 }); }); censer(K, 200, 252, 78, now); me(146, 244, 9, now); one(258, 246, 6, TIM);
    },
    two({ s, now }) {
      // 同一只香炉，香气分到两边：右边的灯一盏盏亮起来，草发了芽；左边的灯一盏盏灭了，草枯了
      const H = 210; scene(H, 0.8, 0.5); const k = ramp(s, 1.2, 6.4); haze(330, 170, 150, 0.75 * k); { const q = g.createLinearGradient(40, 0, 210, 0); q.addColorStop(0, `rgba(4,5,12,${0.6 * k})`); q.addColorStop(1, 'rgba(4,5,12,0)'); g.fillStyle = q; g.fillRect(L, -400, 210 - L, 1100); } for (let n = 0; n < 5; n++) { const r = ramp(s, 1.8 + n * 0.8, 3 + n * 0.8), xr = 254 + n * 32, xl = 146 - n * 32; lamp(xr + 2, H + 6 + (n % 2) * 8, 0.8, now + n, r); wheat(xr - 14, H + 44, 6 + 34 * r, now, 1, '170,212,140'); lamp(xl - 2, H + 6 + (n % 2) * 8, 0.8, now + n, 1 - r); at(xl + 14, H + 44, -1.15 * r, () => wheat(0, 0, 40, now, 1 - 0.45 * r, r > 0.5 ? ASH : '170,212,140')); } for (let n = 0; n < 4; n++) { const q = ramp(s, 0.3, 3.4); const am = 20 + n * 5; wisp(K, 200, 168, 396 - n * 22, [150, 96, 40, 122][n], now, q, { ph: n * 2.3, w: 2, amp: am }); wisp(K, 200, 168, 10 + n * 30, [112, 60, 148, 86][n], now, q, { ph: n * 1.7 + 2, w: 2, amp: am, c: '150,140,160' }); } censer(K, 200, 248, 88, now); me(158, 250, 7, now);
    },
    who({ s, now }) {
      // 一座大得看不到顶的山压在前面，他只是山脚下小小一点光，手边一只小香炉
      const k = ramp(s, 0.4, 5.6); sky(1); poly([[L, 270], [-120, 210], [-40, 150], [40, 120], [96, 40], [150, 6], [196, -86], [238, -120], [276, -60], [318, 10], [360, 50], [420, 130], [520, 180], [R, 260], [R, 400], [L, 400]], '#16213f', PALE, 0.95, 1.7); g.beginPath(); for (const [a, b, c, d] of [[196, -80, 170, 10], [170, 10, 190, 70], [190, 70, 150, 130], [238, -112, 262, -20], [262, -20, 250, 60], [250, 60, 300, 130], [96, 44, 84, 110], [318, 14, 340, 90], [150, 130, 170, 190], [300, 130, 280, 196], [60, 130, 80, 190]]) { g.moveTo(a, b); g.lineTo(c, d); for (let n = 1; n < 4; n++) { const x = lerp(a, c, n / 4), y = lerp(b, d, n / 4); g.moveTo(x, y); g.lineTo(x + 16, y + 20); } } ink(PALE, 0.32, 1.1); ground(236, 0.7); haze(236, -60, 190, 0.8 * k); const P = [[176, 236], [214, 212], [166, 184], [232, 152], [186, 112], [240, 70], [206, 28], [236, -20]], all = P.length - 1; for (let m = 0; m < 44 * k; m++) { const u = (m / 44) * all, i = Math.floor(u), t = u - i; ell(lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t), 1.9, 1.3); fill('rgba(255,226,158,0.75)'); } me(144, 246, 6.4, now); censer(K, 176, 256, 26, now); wisp(K, 176, 234, 190, 170, now, 1, { amp: 5, w: 1.5 });
    },
    stall({ s, now }) {
      // 左边的摊子上，书卷一手交钱一手交货；右边他白白地讲，光照着每一个听的人
      const H = 214, k = ramp(s, 2.6, 6), c = Math.floor(cl(s / 5) * 6); scene(H, 0.9, 0.6); town(H, 0.5); for (const x of [18, 142]) seg(x, 222, x, 110, CLAY, 1, 3.4); poly([[11, 117], [21, 104], [139, 104], [149, 117]], '#6a3838', CLAY, 1, 1.5); box(14, 182, 132, 40, '#4e3628', CLAY, 1, 1.6); for (let n = 0; n < 3; n++) seg(14, 192 + n * 10, 146, 192 + n * 10, CLAY, 0.3, 0.9); for (const [x, y] of [[36, 176], [36, 166], [68, 176]]) K.letter(x, y, 30, 0, 0.9); pile(114, 178, 3 + c * 2, 7); one(168, 212, 7, '232,176,120'); const p = (now * 0.35) % 1; if (s < 5) K.coin(lerp(70, 112, p), lerp(238, 172, p) - Math.sin(Math.PI * p) * 14, 6); one(58, 246, 6); one(100, 250, 6); haze(304, 200, 150, 0.8 * k); me(304, 200, 10.5, now); [[244, 236], [272, 250], [306, 254], [340, 248], [366, 232]].forEach(([x, y], n) => { one(x, y, 6.4, LAMP, 0.45 + 0.55 * k); flow((t) => [lerp(304, x, t), lerp(200, y - 6, t) - Math.sin(Math.PI * t) * 14], now, { n: 4, k, sp: 0.35, ph: n * 0.21, r: 2 }); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
