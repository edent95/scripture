// 《路加福音》第 14 章故事版的画面：安息日的饭桌、首位末位、客人都不来的宴席、先算一算、失了味的盐。
// 光的说法照第 12、13、15 章：耶稣 = 金，众人与仆人 = 蓝白，法利赛人与律法专家 = 淡紫，比喻里的主人 = 橙，王 = 紫加冠，来攻打的 = 红。
// 患水肿病的人 = 水蓝。人不画，拐杖、讨饭碗、探路棍放在光旁边，看得出是谁。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ELDER, GRAIN, LEAF, PHAR, RED, RND, SEEK, WALL, lib } from './luke-12.js';
import { more } from './luke-13.js';

const WATER = '130,206,236', STONE = '#2b3658', BRIDE = '246,190,206', POLE = '206,160,110';

export const BEATS = [
  { at: '首领家里去吃饭', set: 'dine', dur: 6, p: { sick: 0, ask: 0, well: 0 } },
  { at: '患水肿病的人', set: 'dine', dur: 5.5, p: { sick: 1, ask: 0, well: 0 } },
  { at: '在安息日治病，可以不可以', set: 'dine', dur: 6, p: { sick: 1, ask: 1, well: 0 } },
  { at: '治好了他', set: 'dine', dur: 6.5, p: { sick: 1, ask: 0, well: 1 } },
  { at: '掉进井里', set: 'pit', dur: 7, p: {} },
  { at: '都在挑首位坐', set: 'seats', dur: 6, p: {}, m: 0 },
  { at: '羞愧地退到末位去', set: 'seats', dur: 7, p: {}, m: 1 },
  { at: '朋友，请往上坐', set: 'seats', dur: 7, p: {}, m: 2 },
  { at: '免得他们也回请', set: 'swap', dur: 6.5, p: {} },
  { at: '倒要请贫穷的', set: 'poor', dur: 7, p: {} },
  { at: '里吃饭的人有福了', set: 'bless', dur: 6, p: {} },
  { at: '有一个人摆了大宴席', set: 'hall', dur: 6.5, p: {}, m: 0 },
  { at: '我买了一块地', set: 'land', dur: 6, p: {} },
  { at: '我买了五对牛', set: 'yokes', dur: 6, p: {} },
  { at: '我刚娶了妻子', set: 'bride', dur: 6, p: {} },
  { at: '到城里的大街小巷', set: 'lanes', dur: 7, p: {} },
  { at: '还有空位', set: 'hall', dur: 6.5, p: {}, m: 1 },
  { at: '到大路上和篱笆边去', set: 'hedge', dur: 7, p: {} },
  { at: '没有一个能尝到我的宴席', set: 'hall', dur: 6.5, p: {}, m: 2 },
  { at: '要是不恨自己的父亲', set: 'leave', dur: 7, p: {} },
  { at: '背着自己的十字架', set: 'cross', dur: 7, p: {} },
  { at: '先坐下来计算花费', set: 'count', dur: 7, p: {} },
  { at: '打了地基却盖不成', set: 'half', dur: 6.5, p: {} },
  { at: '自己这一万人', set: 'war', dur: 6.5, p: { go: 0 } },
  { at: '派使者去求和', set: 'war', dur: 7, p: { go: 1 } },
  { at: '不舍弃自己一切所有的', set: 'all', dur: 7, p: {} },
  { at: '盐本来是好的', set: 'salt', dur: 7, p: {} },
  { at: '用在地里不合适', set: 'tossed', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, Object.fromEntries(Object.keys(b.p).map((k) => [k, 0]))]));

const sets = (K0) => {
  const K = { ...lib(K0) }; Object.assign(K, more(K));
  const { g, alpha, at, bale, box, bricks, crown, curve, doorway, ell, day, far, field, fill, folk, grass, ground, haze, house, ink, jar, jesus, king, lamp, light, loaf, mat, ox, path, phar, poly, prints, purse, ring, rings, road, room, sack, seek, seg, shape, sky, spear, stack, table, wheat } = K;
  /** 说话：一把小光点往那边飘，不画弧 */
  const say = (x, y, dir, c, a, now, reach = 34, n = 4) => { if (a > 0.01) for (let m = 0; m < n * 3; m++) { const q = (now * 0.3 + m * 0.618) % 1, t = dir + (((m * 0.755) % 1) - 0.5) * 2 * 0.46, d = 11 + q * reach, r = 2.1 - q * 0.6; ell(x + Math.cos(t) * d, y + Math.sin(t) * d, r, r); fill(`rgba(${c},${0.95 * Math.min(1, a) * Math.sin(Math.PI * q)})`); } };
  const crutch = (x, y, rot = 0.12, k = 1) => at(x, y, rot, () => { g.scale(k, k); seg(0, 0, 0, -34, POLE, 1, 2.6); seg(-6, -35, 6, -35, POLE, 1, 3); }), bowl = (x, y, k = 1) => { shape([[x - 8 * k, y - 5 * k], [x - 6 * k, y + 4 * k, x, y + 4 * k], [x + 6 * k, y + 4 * k, x + 8 * k, y - 5 * k]]); g.closePath(); fill('#5a4028'); ink(GRAIN, 1, 1.2); }, cane = (x, y, rot = 0.6, k = 1) => at(x, y, rot, () => { g.scale(k, k); seg(0, 0, 0, -38, '232,214,180', 1, 2.2); });
  /** 贫穷的、残废的、瘸腿的、瞎眼的：一点光，旁边一件东西 */
  const needy = (x, y, n, r = 4.6, k = 1) => { folk(x, y, 1, r); if (n % 4 === 0) bowl(x + 13 * k, y + 5, k); else if (n % 4 === 1) crutch(x + 10 * k, y + 14 * k, 0.1, k); else if (n % 4 === 2) for (const e of [-10, 10]) crutch(x + e * k, y + 14 * k, e * 0.012, k); else cane(x + 24 * k, y + 15 * k, -0.62, k); };
  const SEATS = [[64, 214], [104, 206], [148, 202], [252, 202], [296, 206], [336, 214], [40, 248], [92, 266], [146, 272], [200, 274], [254, 272], [308, 266], [360, 248]];
  const dish = (x, y, w) => { ell(x, y, w, w * 0.4); fill('#8a5a3a'); ink('255,206,150', 1, 1.1); };
  const shelfLamp = (x, y, now) => { lamp(x, y, 1.1, now + x); box(x - 16, y + 5, 42, 4, '#4a3828', GRAIN, 1, 1); };
  return {
    dine({ s, now, p }) {
      room(200); doorway(354, 200, 54, 110, p.well > 0.05 ? 1 : 0, 1); shelfLamp(62, 100, now); shelfLamp(238, 100, now); const P = [[34, 210], [66, 196], [100, 190], [136, 188], [30, 238], [54, 262], [90, 274]]; P.forEach(([x, y]) => mat(x, y + 9, 15)); table(118, 232, 62, 1); mat(172, 206, 17); const jx = lerp(lerp(172, 208, p.ask), 230, p.well), jy = lerp(lerp(196, 240, p.ask), 222, p.well);
      P.forEach(([x, y], n) => { phar(x, y, 1, 5); say(x, y, Math.atan2(jy - y, jx - x), PHAR, (1 - p.ask) * 0.95, now + n * 0.5, 22, 2); }); // 一个个都盯着他
      if (p.sick > 0.01) { const w = p.well, x = lerp(lerp(420, 278, p.sick), 352, ramp(w, 0.55, 1)), y = lerp(232, 190, ramp(w, 0.55, 1)), z = lerp(1, 0.3, ramp(w, 0.1, 0.6)); const sw = 1 - ramp(w, 0.1, 0.6); alpha(p.sick, () => { if (sw > 0.02) { for (let m = 0; m < 3; m++) { const pts = []; for (let n = 0; n <= 30; n++) { const a = (n / 30) * TAU, q = (31 - m * 7) * sw * (1 + 0.07 * Math.sin(a * 3 + now * 1.2 + m)); pts.push([x + Math.cos(a) * q * 1.1, y + 4 + Math.sin(a) * q * 0.8]); } path(pts); g.closePath(); fill(`rgba(70,130,180,${0.22 * sw})`); ink(WATER, (0.9 - m * 0.25) * sw, 1.4); } } at(lerp(316, 306, 1 - sw), lerp(256, 262, 1 - sw), lerp(-0.1, 1.5, 1 - sw), () => crutch(0, 0, 0, 1.6)); light(x, y, 7, w > 0.6 ? LAMP : WATER, 1); if (w > 0.6) rings(x, y, (w - 0.6) * 2, GOLD, 2, 12, now); }); if (w > 0.1) for (let n = 0; n < 14; n++) { const [a, b] = RND[n], q = ramp(w, 0.1 + a * 0.3, 0.6 + a * 0.3); if (q > 0) { ell(278 + (b - 0.5) * 70, lerp(232, 272 + a * 8, q), 3, 3.8 - q * 2); fill(`rgba(${WATER},0.85)`); } } } // 身上的水退了，自己走出门去
      jesus(jx, jy, now, 1, 7.4); if (p.ask > 0.01) { say(jx - 4, jy, Math.PI * 1.03, GOLD, p.ask, now, 120, 6); say(jx + 6, jy, 0.5, GOLD, p.ask * 0.7, now, 26, 2); } // 问了，没有人作声
    },
    pit({ s, now }) {
      day(0.5); far(120, 0.8); ground(126, '#1c2542'); const k = ramp(s, 1.6, 6.4), OX = lerp(262, 158, k); // 剖开看得见的井
      g.fillStyle = '#2a2230'; g.fillRect(L, 158, R - L, 400); seg(L, 158, R, 158, GRAIN, 0.9, 1.5); for (const [a, b, c] of RND.slice(0, 80)) { ell(L + a * (R - L), 168 + b * 120, 1.6 + c * 2, 1.2); fill('rgba(196,150,110,0.4)'); } box(140, 150, 120, 200, '#060a16', null, 0); for (const x of [128, 260]) for (let y = 146; y < 300; y += 13) box(x, y, 13, 12, STONE, PALE, 0.9, 1); g.fillStyle = '#1d4a7a'; g.fillRect(141, 264, 118, 100); for (let n = 0; n < 4; n++) { const pts = []; for (let x = 142; x < 259; x += 5) pts.push([x, 266 + n * 7 + Math.sin(x * 0.1 + now * 2 + n) * 1.5]); path(pts); ink(LAMP, 0.8 - n * 0.15, 1.1); }
      for (const e of [-1, 1]) seg(200 + e * 90, 156, 200 + e * 66, 54, '190,150,110', 1, 4); seg(122, 56, 278, 56, '190,150,110', 1, 5); g.save(); g.beginPath(); g.rect(60, -80, 280, 345); g.clip(); seg(200, 56, 200, OX - 52, '226,196,140', 1, 2.6); ox(190, OX, 0.92, now * (k < 0.98 ? 4 : 0)); for (const e of [-1, 1]) { shape([[200, OX - 56], [200 + e * 16, OX - 44, 200 + e * 18, OX - 22], [200 + e * 18, OX - 10, 200, OX - 10]]); ink('226,196,140', 1, 3.4); } g.restore(); seg(200, 56, 320, 134, '226,196,140', 1, 2.6); for (const [x, y] of [[318, 136], [338, 146], [358, 142]]) phar(x + Math.sin(now * 3) * 2 * (1 - k), y, 1, 6); for (let n = 0; n < 2; n++) lamp(34 + n * 30, 148, 1, now + n, 1); // 安息日的灯点着，照样立刻往上拉
    },
    seats({ s, now, B }) {
      room(196); const X = (n) => 70 + n * 46, Y = (n) => 184 + n * 9; for (let n = 0; n < 7; n++) { box(X(n) - 22, Y(n) + 8, 44, 120, '#22304f', PALE, 0.9, 1.2); mat(X(n), Y(n) + 4, 17, n === 0 ? '#8a3a4a' : n === 6 ? '#33405e' : '#5e3a52'); } // 从首位到末位，一级一级低下去
      for (const e of [-24, 24]) seg(70 + e, 188, 70 + e, 108, POLE, 1, 3); seg(40, 108, 100, 108, POLE, 1, 3); shape([[42, 108], [98, 108], [99, 122], [84, 128, 70, 122], [56, 128, 41, 122]]); g.closePath(); fill('#8a3a4a'); ink(GOLD, 1, 1.3); for (let n = 0; n < 11; n++) seg(43 + n * 5.4, 123, 43 + n * 5.4, 129, GOLD, 0.8, 1); haze(70, 170, 60, 60, 0.9);
      if (B.m === 0) { const t = ramp(s, 0, 5); [0, 0, 0, 1, 1, 2, 3].forEach((q, n) => { const x1 = X(q) + [-12, 4, 18, -8, 9, 0, 0][n], y1 = Y(q) - 8 - [0, 9, 0, 0, 6, 0, 0][n], v = cl(t * 1.5 - n * 0.06); light(lerp(430 + n * 22, x1, v) + Math.sin(now * 4 + n) * 1.2, lerp(258, y1, v), 5.4, n % 2 ? PHAR : LAMP, 1); }); jesus(374, 206, now, 1, 6.4); } else {
        for (const n of [1, 2, 3, 4, 5]) folk(X(n), Y(n) - 8, 0.8, 5); const t = ramp(s, 2.4, 6), arc = (q) => [lerp(X(0), X(6), q), lerp(Y(0), Y(6), q) - 10 - Math.sin(q * Math.PI) * 46], Q = B.m === 1 ? t : 1 - t, [x, y] = arc(Q), c = B.m === 1 ? RED : GOLD;
        for (let n = 0; n < 16; n++) { const q = B.m === 1 ? n / 16 : 1 - n / 16; if (B.m === 1 ? q < Q : q > Q) { const [a, b] = arc(q); ell(a, b + 7, 2.4, 1.4); fill(`rgba(${c},0.75)`); } }
        if (B.m === 1) { const u = ramp(s, 0.2, 2.6), v = ramp(s, 3.6, 5.6); light(lerp(-30, lerp(24, 70, v), u), lerp(178, 176, v), 9, '255,240,206', 1); rings(lerp(-30, lerp(24, 70, v), u), lerp(178, 176, v), 0.8, '255,240,206', 2, 16, now); seek(lerp(-60, 18, u), 216, 1, 7); say(22, 210, -0.7, SEEK, u * (1 - v), now, 40, 3); light(x, y, lerp(6.4, 4.4, t), LAMP, lerp(1, 0.6, t)); if (t > 0.3) ring(x, y, 11, RED, t * 0.8, 1.3); } // 更尊贵的来了，要让位
        else { const sx = lerp(110, 330, ramp(s, 0, 1.8)) - 190 * t; seek(sx, 146, 1, 7); say(sx, 150, 0.7, SEEK, 1 - t, now, 40, 3); light(x, y, lerp(5, 7.6, t), t > 0.4 ? GOLD : LAMP, 1); rings(x, y, t, GOLD, 3, 13, now); } } // 主人亲自来请他往上坐
    },
    swap({ s, now }) {
      field(0.5, 160); house(84, 196, 1.05, now); house(316, 196, 1.05, now + 2); seek(84, 214, 1, 7); light(316, 214, 7, ELDER, 1); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) light((e < 0 ? 72 : 328) + (n - 1.5) * 24, 246 + (n % 2) * 9, 4, e < 0 ? SEEK : ELDER, 0.85); // 我请你，你请我，一盘来一盘去
      const A = (q) => [lerp(104, 296, q), 208 - Math.sin(q * Math.PI) * 78], C = (q) => [lerp(296, 104, q), 222 + Math.sin(q * Math.PI) * 40]; for (const [F, c, d] of [[A, SEEK, 0], [C, ELDER, 1.6]]) { const v = ramp(s, d, d + 2.4), pts = []; for (let q = 0; q <= v; q += 0.05) pts.push(F(q)); if (pts.length > 1) { path(pts); ink(c, 0.75, 1.4); } for (let n = 0; n < 3; n++) { const q = (now * 0.12 + n / 3) % 1; if (q < v) { const [x, y] = F(q); dish(x, y, 15); for (const m of [-6, 0, 6]) loaf(x + m, y - 4, 5); } } }
    },
    poor({ s, now }) {
      day(0.35); far(150, 0.8); ground(156, '#1b2342'); house(200, 170, 1.15, now); haze(200, 226, 220, 80, 1); table(200, 218, 76, 1); const k = ramp(s, 0, 4); [[70, 216], [84, 252], [132, 272], [200, 276], [266, 272], [320, 250], [326, 214], [26, 240], [370, 236]].forEach(([x, y], n) => needy(lerp(x + (x < 200 ? -150 : 150), x, cl(k * 1.3 - (n % 3) * 0.1)), y, n, 5.4, 1.05)); seek(200, 186, 1, 7.4); rings(200, 186, 1, SEEK, 2, 14, now);
      const u = ramp(s, 4.2, 6.8); haze(200, -20, 300, 160, u); for (let n = 0; n < 15; n++) { const q = (now * 0.18 + n / 15) % 1; light(200 + Math.sin(n * 2.3) * 40 * (1 - q), lerp(0, 178, q), 1.9, GOLD, u * Math.sin(Math.PI * q)); } // 他们还不起，回报从上面来
    },
    bless({ s, now }) {
      room(208); g.fillStyle = 'rgba(6,10,24,0.45)'; g.fillRect(L, -400, R - L, 1100); table(200, 246, 74, 1); for (const [x, y] of [[106, 236], [122, 264], [276, 266], [294, 238], [168, 274], [234, 274]]) phar(x, y, 0.8, 4.4); jesus(236, 222, now, 1, 6.4); light(150, 222, 6.4, LAMP, 1); const k = ramp(s, 0.6, 4); for (let n = 0; n < 6; n++) if (n / 6 < k) light(lerp(152, 178, n / 6), lerp(208, 160, n / 6), 2 + n * 0.5, LAMP, 0.9);
      alpha(k, () => { haze(200, 98, 230, 100, 1.4); ell(200, 104, 116, 24); fill('#6b4f2c'); ink('255,226,158', 1, 2); ell(200, 104, 102, 20); ink('255,226,158', 0.5, 1); for (let n = 0; n < 9; n++) loaf(116 + n * 21, 103 + (n % 2) * 6 - 3, 9); jar(170, 106, 26, 1); jar(228, 106, 26, 1); for (let n = 0; n < 13; n++) { const a = (n / 13) * TAU + 0.2, X = 200 + Math.cos(a) * 138, Y = 104 + Math.sin(a) * 42; mat(X, Y + 9, 13, '#8a5a3a'); light(X, Y, 5, GOLD, 1); } }); // 他说的那一席
    },
    hall({ s, now, B }) {
      const m = B.m; room(190); doorway(m === 2 ? 40 : 356, 190, 52, 104, 1, 1); for (const x of [110, 200, 290]) shelfLamp(x - 4, 92, now); haze(200, 230, 240, 80, 0.8); SEATS.forEach(([x, y]) => mat(x, y + 7, 17)); ell(200, 238, 128, 22); fill('#141d38'); ell(200, 234, 128, 22); fill('#2b3558'); ink(GOLD, 1, 1.6); for (let n = 0; n < 9; n++) { const x = 98 + n * 25; if (n % 3 === 1) jar(x, 238, 24, 1); else { dish(x, 235, 11); loaf(x - 3, 231, 6); loaf(x + 4, 232, 6); } }
      seek(200, 188, 1, 8); rings(200, 188, 0.8, SEEK, 2, 14, now);
      if (m === 0) { const t = ramp(s, 1, 4.6), x = lerp(222, 354, t), y = lerp(196, 176, t); folk(x, y, 1, 5.4); prints((q) => [lerp(226, x, q), lerp(204, y + 8, q)], t, LAMP, 1, 0.12); say(358, 168, -0.3, LAMP, ramp(s, 4, 5.4), now, 36, 3); }
      else { const full = m === 2 ? 13 : 8; SEATS.forEach(([x, y], n) => { const j = [7, 1, 9, 4, 11, 0, 10, 5, 2, 8, 3, 6, 12][n]; if (j < full) alpha(m === 2 ? 1 : ramp(s, j * 0.2, 0.8 + j * 0.2), () => needy(x - 4, y, n, 5, 0.8)); else { g.setLineDash([3, 3.4]); ell(x, y, 8, 8); ink(GOLD, 0.6 + 0.4 * Math.sin(now * 3 + n), 1.6); g.setLineDash([]); } }); if (m === 1) { folk(228, 188, 1, 5); say(226, 186, Math.PI, LAMP, 1, now, 16, 2); } else { const t = ramp(s, 1, 4); for (let n = 0; n < 3; n++) { const X = lerp(52, 22 + n * 9, t), Y = 120 + n * 22; light(X, Y, 4.4, PALE, 0.5); prints((q) => [lerp(66, X + 8, q), Y + 6], 1, PALE, 0.7, 0.2); } } } // 1 还有空位；2 坐满了，门外那几个圈是请了不来的
    },
    land({ s, now }) {
      day(0.65); far(140, 0.9); ground(146, '#2a2a3a'); path([[82, 180], [200, 172], [322, 178], [372, 224], [384, 284], [190, 294], [14, 280], [44, 226]]); g.closePath(); fill('#4a3a34'); ink(GRAIN, 0.8, 1.6); for (let n = 0; n < 9; n++) { const y = 186 + n * 10, w = 112 + n * 7; g.beginPath(); for (let m = 0; m <= 20; m++) g.lineTo(200 - w + (m / 20) * w * 2, y + Math.sin(m * 0.8 + n) * 1.8); ink(GRAIN, 0.4, 1.2); } for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 60], y = 184 + b * 90; ell(200 + (a - 0.5) * (220 + b * 110), y, 2 + c * 3, 1.4 + c); fill(n % 3 ? '#6e5444' : '#7d8098'); } for (const [x, y, k] of [[82, 182, 0.7], [322, 180, 0.7], [380, 282, 1.1], [18, 280, 1.1]]) for (const [dx, dy, q] of [[-7, 0, 8], [7, 1, 7], [0, -9, 7], [1, -17, 5]]) { ell(x + dx * k, y + dy * k, q * k, q * 0.75 * k, dx); fill('#5a668c'); ink(LAMP, 1, 1.1); } // 四角堆着石头作界的一块新地
      const t = ramp(s, 0.4, 6), P = (q) => { const u = q * 4 * 0.86, C = [[100, 198], [304, 196], [340, 258], [62, 260], [100, 198]], n = Math.min(3, Math.floor(u)); return [lerp(C[n][0], C[n + 1][0], u - n), lerp(C[n][1], C[n + 1][1], u - n)]; }; prints(P, t, LAMP, 1.1, 0.025); const [x, y] = P(t); light(x, y - 6, 6.6, LAMP, 1); rings(x, y - 6, 0.7, LAMP, 2, 12, now); house(200, 152, 0.4, now); haze(200, 142, 44, 28, 0.9); // 远处那家还亮着灯在等
    },
    yokes({ s, now }) {
      day(0.6); far(130, 0.9); ground(136, '#2a2834'); for (let n = 0; n < 10; n++) seg(L, 160 + n * 13, R, 160 + n * 13, GRAIN, 0.3, 1); const t = ramp(s, 0, 6), d = lerp(-60, 0, t), go = t < 0.99 ? s * 4 : 0; [[100, 178, 0.56], [252, 182, 0.58], [50, 226, 0.7], [226, 230, 0.74], [110, 280, 0.88]].forEach(([x, y, k], n) => { const X = x + d; ox(X + 18 * k, y - 16 * k, k, go + n); ox(X, y, k, go + n + 1); seg(X + 26 * k, y - 50 * k, X + 50 * k, y - 76 * k, POLE, 1, 5 * k); seg(X + 38 * k, y - 62 * k, X - 72 * k, y - 28 * k, POLE, 1, 3 * k); }); light(336, 206, 7, LAMP, 1); rings(336, 206, 0.8, LAMP, 2, 13, now); seg(346, 220, 362, 162, POLE, 1, 2.4);
    },
    bride({ s, now }) {
      sky(0.9); far(166, 0.8); ground(172, '#1b2342'); house(200, 206, 1.7, now); for (let n = 0; n < 9; n++) { const x = 98 + n * 25.5, h = 3 + (n % 3 === 0 ? 1 : 0); for (let m = 0; m < h; m++) for (const e of [-1, 1]) at(x + e * 3.4, 117 + m * 6, e * 0.7, () => { ell(0, 0, 2.2, 4.6); fill('#2d5c54'); ink(LEAF, 0.9, 0.8); }); } // 屋檐下垂着一枝枝青叶
      const k = ramp(s, 0.4, 3); light(lerp(120, 190, k), 222, 7, LAMP, 1); light(lerp(280, 211, k), 222, 7, BRIDE, 1); haze(200, 222, 70, 44, k, BRIDE); for (let n = 0; n < 3; n++) { ell(200, 222, 28 + n * 9 + Math.sin(now * 1.4 + n), 16 + n * 5); ink(n % 2 ? BRIDE : GOLD, k * (0.85 - n * 0.22), 1.3); } for (const [x, y] of [[62, 244], [104, 262], [286, 266], [330, 236]]) lamp(x, y, 1.1, now + x); jar(36, 226, 38, 1); jar(364, 226, 38, 1);
      const u = ramp(s, 3, 5); folk(lerp(270, 372, u), 254, 0.9, 4.6); prints((q) => [lerp(266, 364, q), 262], u, LAMP, 1, 0.1); // 来请的仆人只好回去
    },
    lanes({ s, now }) {
      sky(0.8); g.fillStyle = '#10182f'; g.fillRect(L, 104, R - L, 500); for (const [x, y, w] of [[-420, 150, 280], [-120, 150, 150], [50, 150, 116], [186, 150, 100], [306, 150, 150], [476, 150, 340], [-420, 216, 280], [-120, 216, 110], [10, 216, 130], [160, 216, 120], [300, 216, 180], [500, 216, 320], [-420, 290, 280], [-120, 290, 180], [80, 290, 100], [200, 290, 130], [350, 290, 180], [550, 290, 270]]) { box(x, y - 44, w, 44, WALL, PALE, 0.95, 1.4); bricks(x, y - 44, w, 44, 16, 8, 0.22); seg(x - 3, y - 44, x + w + 3, y - 44, GOLD, 0.9, 2); for (let e = 14; e < w - 14; e += 36) box(x + e, y - 32, 9, 11, `rgba(${GOLD},0.75)`, GOLD, 0.9, 0.9); } // 一排排房子中间的巷子
      const t = ramp(s, 0, 7); for (let r = 0; r < 2; r++) { for (let n = 0; n < 6; n++) needy(lerp(-30, 26, t) + n * 54 + r * 20, [163, 229][r], n + r, 4.6, 0.62); const x = lerp(312, 368, t) + r * 8; prints((q) => [lerp(-40, x - 8, q), [173, 239][r]], 1, GOLD, 0.8, 0.03); light(x, [163, 229][r], 5.8, GOLD, 1); say(x - 4, [163, 229][r], Math.PI, GOLD, 1, now, 26, 3); } // 仆人在前头叫，把他们都领来
    },
    hedge({ s, now }) {
      day(0.35); far(140, 0.9); ground(146, '#1b2342'); house(330, 170, 0.85, now); haze(330, 150, 90, 60, 0.9); const Q = curve([-30, 268], [140, 282], [180, 196], [324, 178]); road(Q, 34, 10); for (let n = 0; n < 34; n++) { const x = L + n * 22 + RND[n][0] * 9; if (x > 200) continue; for (let m = 0; m < 6; m++) { const [a, b] = RND[n * 6 + m]; ell(x + a * 22, 196 - b * 24, 7, 5, a * 3); fill(m % 2 ? '#234a48' : '#2d5c54'); ink(LEAF, 0.7, 0.8); } seg(x + 8, 198, x + 8, 176, '190,150,110', 0.9, 1.8); } // 路边的篱笆
      const t = ramp(s, 0.2, 7); for (let n = 0; n < 7; n++) { const q = 0.1 + t * 0.78 - n * 0.085; if (q <= 0.1) continue; const [x, y] = Q(q); light(x, y - 5, lerp(5.4, 3.6, q), LAMP, 1); } const [x, y] = Q(0.1 + t * 0.86); light(x, y - 6, 5.6, GOLD, 1); for (const [a, b, d] of [[24, 208, 1.4], [70, 212, 2.6], [120, 208, 3.8]]) { const q = ramp(s, d, d + 2), [c, e] = Q(cl((a + 60) / 420)), hx = lerp(a, c + 20, q), hy = lerp(b, e - 5, q); light(hx, hy, 5, LAMP, 1); if (q < 0.95 && q > 0) { light(c + 40, e - 6, 5, GOLD, 1 - q); seg(hx, hy, c + 36, e - 6, '226,196,140', 1 - q, 1.8); } } // 躲在篱笆边的也拉进来
    },
    leave({ s, now }) {
      field(0.45, 156); grass(180, 90, now); house(66, 190, 0.95, now); const Q = curve([92, 206], [160, 244], [230, 250], [318, 216]), t = ramp(s, 1.4, 6.6) * 0.8, [x, y] = Q(t); [[34, 212, 6.4, SEEK], [58, 220, 6, BRIDE], [24, 240, 5, ELDER], [50, 246, 4.6, BRIDE], [80, 242, 3.6, LAMP], [100, 250, 3.2, LAMP]].forEach(([a, b, r, c]) => light(a, b, r, c, 0.95)); for (let n = 0; n < 2; n++) { ell(62, 232, 56 + n * 6, 30 + n * 4); ink(SEEK, 0.6 - n * 0.25, 1.2); } prints(Q, t, LAMP, 1.1); light(x, y - 5, 6.4, LAMP, 1); // 离开最亲的一家，跟他走
      jesus(332, 206, now, 1, 7.6); say(326, 208, Math.PI * 0.93, GOLD, 1, now, 70, 5); for (let n = 0; n < 18; n++) { const [a, b] = RND[n]; folk(340 + a * 130, 234 + b * 40, 0.8, 3.4); }
    },
    cross({ s, now }) {
      sky(0.7); far(150, 0.7); path([[L, 268], [60, 258], [180, 222], [290, 160], [340, 146], [400, 152], [R, 176], [R, 600], [L, 600]]); g.closePath(); fill('#1a2038'); ink(PALE, 0.95, 1.5); for (const [a, b] of RND.slice(0, 30)) { ell(-100 + a * 560, 272 + b * 20, 4, 2); fill('rgba(120,130,170,0.4)'); } for (const [x, h] of [[344, 70], [378, 58]]) seg(x, 150, x, 150 - h, '150,112,80', 1, 4.4); // 山头立着的木柱
      const Q = curve([-60, 262], [120, 262], [180, 214], [330, 146]), t = ramp(s, 0, 7) * 0.2; for (let n = 0; n < 5; n++) { const q = 0.62 + t - n * 0.15, [x, y] = Q(q), k = 1.1 - q * 0.35, X = x, Y = y - 12 * k; at(X, Y, -0.5, () => { g.scale(k, k); box(-32, -10, 64, 9, '#6b4a30', '232,186,134', 1, 1.4); for (const e of [-18, 14]) seg(e, -11, e + 3, 0, '240,226,190', 1, 1.8); }); if (n) light(X, Y, 6 * k, LAMP, 1); else jesus(X, Y, now, 1, 6.6); for (let m = 1; m < 4; m++) { ell(x - m * 9, y + 1 + m * 2.4, 2, 1.2); fill(`rgba(${n ? LAMP : GOLD},0.6)`); } } // 各人扛着各人的横木，跟在后面
    },
    count({ s, now }) {
      day(0.4); far(160, 0.8); ground(166, '#1b2342'); box(236, 206, 128, 7, '#3a3248', PALE, 0.7, 1); { const a = ramp(s, 0.2, 2); g.setLineDash([5, 4]); g.beginPath(); g.rect(258, 62, 84, 144); ink(GOLD, a, 1.6); for (const x of [256, 280, 304, 328]) { g.beginPath(); g.rect(x, 50, 14, 12); ink(GOLD, a, 1.3); } g.beginPath(); g.rect(289, 172, 22, 34); ink(GOLD, a, 1.4); g.beginPath(); g.rect(294, 92, 12, 18); ink(GOLD, a, 1.3); g.setLineDash([]); bricks(258, 62, 84, 144, 20, 12, 0.22 * a); } // 想盖的塔楼，还只是个样子
      seek(116, 190, 1, 8); rings(116, 190, 0.8, SEEK, 2, 15, now); mat(116, 206, 26); poly([[54, 224], [216, 224], [232, 270], [38, 270]], '#5a4a3a', GRAIN, 1, 1.5); const k = Math.floor(ramp(s, 0.6, 6) * 21); for (let n = 0; n < 21; n++) { const c = n % 7, r = Math.floor(n / 7), x = 63 + c * 24 - r * 2, y = 234 + r * 13; if (n < k) { ell(x, y, 6, 3.8); fill(['#c9d5f2', '#d89a6a', '#e0c070'][r]); ink('255,248,230', 1, 1); } else { ell(x, y, 5, 2.4); ink('30,22,20', 0.8, 1); } } stack(18, 256, 6, 10); stack(20, 276, 3, 10); // 坐在地上用石子一格一格地算
    },
    half({ s, now }) {
      day(0.5); far(160, 0.8); ground(166, '#1b2342'); for (let n = 0; n < 9; n++) { ell(130 + n * 17.6, 216 + (n % 2), 10.5, 8, 0); fill(STONE); ink(PALE, 1, 1.2); } for (let r = 0; r < 3; r++) for (let c = 0; c < 8 - r * 2; c++) if (r < 2 || c < 2) box(136 + c * 16.4, 194 - r * 14, 16.4, 14, '#3a4870', LAMP, 1, 1.2); g.setLineDash([3, 6]); g.beginPath(); g.rect(158, 34, 84, 132); for (const x of [156, 180, 204, 228]) g.rect(x, 22, 14, 12); ink(PALE, 0.55, 1.2); g.setLineDash([]); for (const [x, h] of [[126, 92], [276, 70]]) seg(x, 210, x + 3, 210 - h, '190,150,110', 1, 3); seg(122, 158, 156, 154, '190,150,110', 1, 2.6); // 只剩地基和两三层砖
      for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 12]; at(302 + a * 60, 222 + b * 12, c * 2, () => box(-8, -6, 16, 12, '#3a4870', LAMP, 0.9, 1)); } purse(66, 226, 1.1, 0); seek(98, 214, 0.75, 5.6); const k = ramp(s, 1.4, 3.6); for (let n = 0; n < 15; n++) { const x = 30 + n * 24.5, y = 254 + (n % 3) * 9 - Math.abs(Math.sin(now * 5 + n * 1.3)) * 5 * k; folk(x, y, 1, 4.4); if (n % 3 === 0) say(x, y, -Math.PI / 2, LAMP, k, now + n * 0.3, 22, 2); } // 看热闹的人笑
    },
    war({ s, now, p }) {
      day(0.35); far(150, 0.7); ground(156, '#1c2036'); path([[L, 190], [-20, 186], [110, 196], [150, 232], [120, 320], [L, 320]]); g.closePath(); fill('#1f2947'); ink(PALE, 0.9, 1.4); path([[R, 172], [420, 170], [290, 182], [246, 222], [270, 320], [R, 320]]); g.closePath(); fill('#2a2036'); ink(RED, 0.9, 1.4);
      const army = (N, x0, dx, y0, c, d, a) => { for (let n = 0; n < N; n++) { const r = Math.floor(n / 5), x = x0 + (n % 5) * dx + (r % 2) * dx * 0.5, y = y0 + r * 17, v = p.go > 0.01 ? 1 : ramp(s, a + n * 0.05, a + 0.6 + n * 0.05); light(x, y, 3.8, c, v); alpha(v, () => spear(x + d * 5, y + 6, 0, 26)); } }; army(10, 14, 21, 222, LAMP, 1, 0); army(20, 272, 23, 212, RED, -1, 1.6); king(62, 186, 1, 7.6); light(342, 178, 8, RED, 1); crown(342, 166, 1.2, '255,206,150'); // 一万对两万
      const g0 = p.go; if (g0 > 0.02) { const Q = curve([92, 200], [150, 170], [200, 176], [306, 186]); road(Q, 8, 8, g0); prints(Q, g0 * 0.6, GOLD, 0.9); for (let n = 0; n < 3; n++) { const [x, y] = Q(g0 * (0.8 - n * 0.09)); light(x, y - 4, 5.4, GOLD, g0); } const [x, y] = Q(g0 * 0.8); say(x + 4, y - 4, 0, GOLD, g0, now, 30, 3); } // 对方还远，先派人去谈
    },
    all({ s, now }) {
      day(0.5); far(142, 0.9); ground(148, '#1c2542'); grass(170, 100, now, LEAF, 0.4); const Q = curve([24, 264], [170, 276], [210, 190], [336, 170]); road(Q, 32, 9); haze(352, 150, 90, 70, 1); jesus(352, 158, now, 1, 7); const t = 0.05 + ramp(s, 0, 7) * 0.76, [x, y] = Q(t); prints(Q, t, LAMP, 1.1); const off = [[0.12, () => { sack(30, 232, 1.2); sack(54, 236, 1.1); }], [0.26, () => { jar(98, 234, 40, 1); jar(122, 238, 28, 1); }], [0.4, () => bale(152, 224, 30, 24, 1)], [0.54, () => { purse(206, 262, 1.3, 1); stack(236, 266, 4, 9); }]]; let left = 0; for (const [q, f] of off) if (t > q) f(); else left++; // 一样一样放在路边，越走越轻
      const k = lerp(1.15, 0.8, t); if (left) at(x, y - 12, Math.sin(s * 5) * 0.05, () => { g.scale(k, k); if (left > 3) sack(-14, 6, 0.9); if (left > 2) jar(14, 5, 24, 1); if (left > 1) bale(0, -7, 26, 15, 1); purse(3, 19, 0.6, 1); }); light(x, y - 10, 6.6 * k, LAMP, 1);
    },
    salt({ s, now }) {
      room(196); box(16, 238, 368, 9, '#4a3828', GRAIN, 1, 1.5); for (const x of [40, 348]) box(x, 247, 10, 50, '#3a2c22', GRAIN, 0.8, 1); const k = ramp(s, 2.6, 6.4); // 左边是好盐，右边是失了味的
      const heap = (x, good) => { shape([[x - 52, 214], [x - 26, 208, x, 150], [x + 26, 208, x + 52, 214]]); g.closePath(); fill(good ? '#eef3ff' : `rgb(${Math.round(lerp(238, 104, k))},${Math.round(lerp(243, 100, k))},${Math.round(lerp(255, 104, k))})`); ink(good ? '255,255,255' : '190,186,190', 1, 1.5); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + (good ? 0 : 50)], v = Math.sqrt(b), X = x + (a - 0.5) * 80 * v, Y = 154 + v * 58; at(X, Y, c * 3, () => box(-1.8, -1.8, 3.6, 3.6, null, good ? '120,146,206' : '70,66,72', 0.8, 0.8)); if (good && n % 6 === 0) { const q = 3 + 3 * Math.abs(Math.sin(now * 2 + n)); seg(X - q, Y, X + q, Y, '255,255,255', 1, 1); seg(X, Y - q, X, Y + q, '255,255,255', 1, 1); } } poly([[x - 60, 212], [x + 60, 212], [x + 40, 238], [x - 40, 238]], '#5a4028', GRAIN, 1, 1.7); seg(x - 54, 221, x + 54, 221, GRAIN, 0.45, 1); }; haze(112, 180, 120, 90, 0.9, '220,232,255'); heap(112, 1); heap(290, 0); loaf(194, 233, 13); loaf(206, 227, 12);
    },
    tossed({ s, now }) {
      day(0.5); far(140, 0.9); ground(146, '#1c2542'); wheat(-420, 104, 172, 3, now, LEAF, 0.95, 1.2); for (let n = 0; n < 5; n++) seg(-420, 196 + n * 9, 100 - n * 4, 196 + n * 9, GRAIN, 0.4, 1); shape([[286, 206], [300, 160, 342, 152], [392, 160, 408, 206]]); g.closePath(); fill('#4a3628'); ink('196,150,104', 1, 1.6); for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 70], x = 304 + a * 86, y = 172 + b * 30; seg(x, y, x + 8 - c * 16, y - 4, GRAIN, 0.8, 1.2); } for (let n = 0; n < 3; n++) { const q = (now * 0.2 + n / 3) % 1; g.beginPath(); for (let m = 0; m < 9; m++) g.lineTo(326 + n * 20 + Math.sin(m * 0.8 + now) * 3, 150 - q * 24 - m * 3); ink('196,176,140', 0.5 * (1 - q), 1.2); } // 左边是田，右边是粪堆，都用不上
      road(curve([L, 262], [110, 250], [250, 262], [R, 246]), 44, 44); at(200, 178, lerp(0, 2.3, ramp(s, 0.2, 1.8)), () => { shape([[-34, -10], [-30, 18, 0, 18], [30, 18, 34, -10]]); g.closePath(); fill('#5a4028'); ink(GRAIN, 1, 1.6); ell(0, -10, 34, 8); fill('#2a1c14'); ink(GRAIN, 1, 1.6); }); for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 20], q = cl((s - 0.9 - c * 2.6) / 1.1); if (q <= 0) continue; at(lerp(210, 200 + (a - 0.5) * 190, q), lerp(188, 252 + (b - 0.5) * 30, q * q), c * 3, () => box(-2.4, -2.2, 4.8, 4.4, '#8a868c', '220,216,222', 1, 0.7)); } // 倒在外面的路上，人踩过去
      for (let n = 0; n < 5; n++) { const q = (now * 0.07 + n * 0.21) % 1; folk(lerp(-60, 460, q), 242 + (n % 2) * 14, 0.95 * Math.min(1, q * 8, (1 - q) * 8), 4.6); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
