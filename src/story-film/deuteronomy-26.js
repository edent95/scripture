// 《申命记》第 26 章故事版的画面：初熟的果子装进筐、一个流浪的亚兰人、从埃及到流奶与蜜的地、第三年的十分之一、两边都说定了。
// 光色照第 1、23 章：百姓 蓝白，祭司与利未人 米白，寄居的人 浅陶色，雅各 金，埃及监工 暗红。上帝没有样子，只有从上面来的光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CREAM, FOE, GUEST, PRIEST, SAND, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(2609); return Array.from({ length: 900 }, () => r()); })();

/** 初熟的果子：麦穗、葡萄、无花果、石榴、橄榄。画在 W.basket 的筐口里；n 放了几样（0–7） */
export const firsts = (K, W) => { const { at, ell, fill, ink, seg } = K, { M } = W; return (n = 7) => { const T = [[-26, () => { for (let m = 0; m < 6; m++) at(-24 + m * 3, -40, -0.5 + m * 0.13, () => { seg(0, 0, 0, -30, '214,180,104', 1, 1.4); for (let q = 0; q < 5; q++) for (const e of [-1, 1]) { ell(e * 2.2, -28 - q * 3.6, 1.9, 3, e * 0.5); fill('rgb(246,214,132)'); } }); }], [0, () => M.pome(20, -56, 1.05)], [0, () => M.pome(-2, -58, 1)], [0, () => M.fig(-14, -48, 1.1)], [0, () => M.fig(30, -46, 1.1)], [0, () => { for (let m = 0; m < 12; m++) { ell(2 + (m % 5) * 6 + (m > 4 ? 3 : 0), -44 - Math.floor(m / 5) * 5, 4, 4.2); fill('#7f4c98'); ink('222,186,240', 1, 0.9); } }], [0, () => { for (let m = 0; m < 7; m++) { ell(-30 + m * 4.6, -42 + (m % 2) * 2, 3, 3.8, m); fill('#9ab05c'); ink('236,246,190', 1, 0.9); } }]]; T.slice(0, Math.floor(n + 1e-6)).forEach(([, f]) => f()); }; };

export const BEATS = [
  { at: '放在筐子里', set: 'basket', dur: 8, p: {} },
  { at: '然后提着筐子上路', set: 'climb', dur: 7.5, p: {} },
  { at: '祭司接过筐子', set: 'altar', dur: 7.5, p: {} },
  { at: '我的祖先是一个流浪的亚兰人', set: 'aramean', dur: 8, p: {} },
  { at: '埃及人就欺压他们', set: 'bricks', dur: 7.5, p: {} },
  { at: '耶和华听见了我们的声音', set: 'out', dur: 8, p: {} },
  { at: '他把我们领到这地方', set: 'land', dur: 7.5, p: {} },
  { at: '说完，就把筐子放在上帝面前', set: 'bow', dur: 7.5, p: {} },
  { at: '然后大家一起欢乐', set: 'feast', dur: 7.5, p: {} },
  { at: '每到第三年', set: 'tithe', dur: 8, p: {} },
  { at: '从天上往下看', set: 'look', dur: 8, p: {} },
  { at: '认耶和华作你们的上帝', set: 'declare', dur: 7.5, p: {} },
  { at: '耶和华今天也宣告', set: 'treasure', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = late(K), { M, J, X, basket, beam, bend, dusk, fade, field, front, glow, one, shape } = W, fruit = firsts(K, W);
  const holy = (x, y, k, now) => { X.meet(x, y, k); J.stoneAltar(x + 96 * k, y + 14 * k, 0.8 * k, now, { fire: 1 }); };
  return {
    basket({ s, now }) {
      // 田里各样果子一样一样飞进大筐，筐口慢慢满起来
      const n = cl(s / 5.6) * 7; field(now, { gy: 150, k: 0.6 }); M.wheat(60, 188, 110, now); J.olive(350, 196, 1.6, now); M.trellis(262, 190, 1.4, now); M.trellis(-70, 190, 1.4, now); M.wheat(480, 190, 120, now); glow(196, 190, 90, 0.35, GOLD); basket(196, 256, 1.75, () => fruit(n)); const f = n % 1; if (n < 7 && f > 0.05) { const m = Math.floor(n), [x, y] = [[80, 170], [330, 160], [340, 170], [60, 200], [330, 150], [262, 160], [350, 160]][m], X1 = lerp(x, 196, f), Y1 = lerp(y, 172, f) - Math.sin(Math.PI * f) * 40; glow(X1, Y1, 20, 0.6, GOLD); if (m === 0) W.sheaf(X1, Y1 + 20, 0.6); else if (m < 3) M.pome(X1, Y1, 1.4); else if (m < 5) M.fig(X1, Y1, 1.4); else if (m === 5) M.cluster(X1, Y1 - 10, 0.5); else { ell(X1, Y1, 5, 6.4); fill('#9ab05c'); ink('236,246,190', 1, 1); } } one(330, 246, LAMP, 8, 1, now);
    },
    climb({ s, now }) {
      // 一点光带着筐，沿着弯弯的路往山上发光的帐幕走；后面还有别人家的
      const k = ramp(s, 0.2, 7), P = bend([[20, 254], [110, 240], [200, 222], [170, 190], [230, 160], [280, 132]]); field(now, { gy: 170, k: 0.35 }); J.knoll(282, 112, 230, 190, { c: '#2c5040' }); J.ground(196, '#2b4438'); beam(292, 120, now, 0.8, 26); glow(292, 104, 70, 0.6, GOLD); X.longTent(292, 122, 0.62, 1); J.stoneAltar(340, 126, 0.4, now, { fire: 1 }); M.prints(P, 1, GOLD, 1, 0.045); for (const [d, r] of [[0, 1], [0.26, 0.9], [0.5, 0.8]]) { const t = lerp(-0.1, 0.92, k) - d; if (t <= 0) continue; const [x, y] = P(t), z = lerp(0.62, 0.3, t); basket(x + 26 * z * 1.7, y + 6, z, () => fruit(7)); one(x - 6, y, LAMP, lerp(8, 4, t) * r, 1, now); }
    },
    altar({ s, now }) {
      // 坛前面：筐从百姓那边移到祭司那边，再稳稳放在坛脚下
      const a = ramp(s, 0.4, 2.6), b = ramp(s, 3.2, 5.6); dusk(now, 0.3, 160); J.stoneAltar(292, 218, 1.7, now, { fire: 1 }); glow(292, 160, 110, 0.4, GOLD); one(lerp(20, 60, a), 222, LAMP, 8.4, 1, now); one(142, 214, PRIEST, 9, 1, now); basket(lerp(lerp(60, 110, a), 206, b), 256, 1.1, () => fruit(7)); glow(206, 230, 70, 0.4 * b, GOLD);
    },
    aramean({ s, now }) {
      // 一点金光赶着几只羊，一顶帐棚搬来搬去；最后停在尼罗河边，身边只有几点光
      const k = ramp(s, 0, 7), P = bend([[-20, 236], [90, 214], [190, 234], [290, 222]]), [x, y] = P(k); J.day(0.35); J.ridge(150, 40, { c: '#3a2f3c', seed: 7 }); X.earth(150, '#4a3a34', SAND, 0.6); X.pyramid(352, 151, 0.42); for (const [u, v, z] of [[50, 196, 0.6], [170, 188, 0.6]]) X.longTent(u, v, z, 0.15); M.prints(P, k, GOLD, 1, 0.045); for (let n = 0; n < 5; n++) J.sheep(x - 44 - n * 19, y + 14 + (n % 2) * 9, 0.6, k < 1 ? now * 5 + n : 0); one(x, y, GOLD, 9, 1, now); for (let n = 0; n < 6; n++) light(x + 16 + RND[n + 300] * 34, y - 8 + n * 6.4, 4.4, LAMP, 1); { path([[340, 270], [364, 210], [392, 180], [440, 166], [900, 166], [900, 270]]); g.closePath(); fill('#28508a'); ink(LAMP, 0.9, 1.4); for (let n = 0; n < 16; n++) { const u = 380 + RND[n] * 300, v = 184 + RND[n + 20] * 74; seg(u, v, u + 16, v, LAMP, 0.5, 1); } } M.recall(s, now);
    },
    bricks({ s, now }) {
      // 光越来越多，铺满河边；暗红的监工站上来，砖一层层垒高
      const a = ramp(s, 0, 3), b = ramp(s, 2.6, 6.8); J.day(0.35); X.earth(150, '#4a3a34', SAND, 0.6); X.pyramid(330, 151, 0.5); X.pyramid(396, 151, 0.34); const rows = 1 + Math.round(b * 7); for (const [x, y] of [[92, 218], [150, 218], [290, 222]]) X.stack(x, y, 3, rows, 17, 8.5); for (let n = 0; n < 110; n++) if (RND[n] < 0.06 + a) light(-60 + RND[n + 120] * 520, 226 + RND[n + 240] * 32, 4.2, LAMP, 1 - 0.35 * b); for (const x of [30, 214, 366]) { one(x, 206, FOE, 8.4, b, now); } 
    },
    out({ s, now }) {
      // 呼求的声音往上升，光从上面落下来；海水往两边立起，众人从中间走出去
      const a = ramp(s, 0, 2), k = ramp(s, 0.4, 3), m = ramp(s, 1.8, 7.4); sky(1); X.earth(150, '#4f4036', SAND, 0.5); beam(200, 200, now, 0.4 + 0.6 * a, 70); for (const e of [-1, 1]) { const w = (y) => lerp(0, 24 + (y - 150) * 0.62, k), P = []; for (let y = 150; y <= 290; y += 10) P.push([200 + e * w(y), y]); const H = lerp(0, 62, k); path([[200 + e * w(150), 150 - H * 0.5], ...P.map(([x, y]) => [x + e * Math.sin(now * 2 + y) * 1.4, y]), [e > 0 ? R : L, 290], [e > 0 ? R : L, 150 - H * 0.5]]); g.closePath(); fill('#28508a'); ink(LAMP, 0.95, 1.6); for (let n = 0; n < 40; n++) { const y = 156 + RND[n] * 110 - H * 0.4 * RND[n + 50], x = 200 + e * (w(Math.max(150, y)) + 14 + RND[n + 90] * 400); shape([[x, y], [x + 6, y - 3, x + 13, y]]); ink(LAMP, 0.5, 1.1); } }
      for (let n = 0; n < 60; n++) { const t = cl(m * 1.4 - RND[n] * 0.5), y = lerp(160, 196 + RND[n + 140] * 62, t), u = (RND[n + 70] - 0.5) * (30 + (y - 150) * 0.9) * k; if (m > 0.02) light(200 + u, y, lerp(2.4, 4.8, t), LAMP, 1); } if (m <= 0.02) M.mass(200, 168, 60, 8, 30, { r: 3, now }); M.words(200, 170, 200, 40, now, LAMP, 1 - k, 16, 26);
    },
    land({ s, now }) {
      // 山、葡萄、麦田一片片亮起来；山羊吃草，树上滴下蜜，一罐奶、一罐蜜
      const k = ramp(s, 0, 3.4), m = ramp(s, 1.6, 5.6); J.day(0.2 + 0.4 * k); M.good(now, { k: 0.25 + 0.75 * k, vines: 1 }); M.mass(lerp(-160, 60, m), 236, 80, 14, 30, { r: 4.4, now, go: 1 - m }); for (const [x, y, d] of [[262, 238, 1], [306, 246, -1], [352, 236, -1]]) J.goat(x, y, 1, d, now, 0); const jar = (x, c) => { X.pot(x, 256, 36); ell(x, 221, 6, 2.4); fill(c); ink(CREAM, 1, 1); }; jar(178, '#fbf4e2'); jar(210, '#e8a83c');
    },
    bow({ s, now }) {
      // 筐放在坛前，光从上面落在它上面；那点光往后退，低低地伏下来
      const k = ramp(s, 0.6, 3.4); dusk(now, 0.2, 160); J.stoneAltar(322, 206, 1.2, now, { fire: 1 }); beam(190, 214, now, ramp(s, 0, 2.4), 40); glow(190, 206, 100, 0.6 * k, GOLD); basket(190, 246, 1.3, () => fruit(7)); one(lerp(118, 66, k), lerp(206, 252, k), LAMP, 8.4, 1, now);
    },
    feast({ s, now }) {
      // 席子上摆开饼、果子和酒，一家人先坐下，利未人和寄居的人也一个个来了
      const k = (d) => ramp(s, d, d + 2.2); dusk(now, 0.35, 150); holy(120, 150, 0.7, now); J.mat(200, 236, 190); for (const [x, y] of [[150, 226], [172, 229], [160, 220]]) J.loaf(x, y, 10); basket(210, 234, 0.55, () => fruit(7)); J.bowl(252, 228, 1.1); K.jar(280, 230, 28); for (const [x, y, r, c, d] of [[78, 224, 8, LAMP, 0], [100, 250, 7, LAMP, 0], [138, 260, 4.4, LAMP, 0], [166, 258, 4, LAMP, 0], [318, 224, 7.6, PRIEST, 1.4], [306, 250, 7.6, GUEST, 2.8], [268, 260, 6.4, GUEST, 3.2]]) { const q = d ? k(d) : 1; one(x + (1 - q) * 130, y, c, r, 1, now); }
    },
    tithe({ s, now }) {
      // 十袋粮食排成一排，挑出一袋，搬到利未人、寄居的人、孤儿和寡妇那里，打开来成了饼
      const k = ramp(s, 1.4, 4.2), o = ramp(s, 4.8, 6.8); field(now, { gy: 146, k: 0.45 }); front(70, 186, 120, 62, { lit: 0.8, dw: 24, dh: 42 }); for (let n = 0; n < 9; n++) J.sack(20 + n * 24, 216 + (n % 2) * 6, 1.05); const x = lerp(236, 292, k), y = lerp(216, 252, k) - Math.sin(Math.PI * k) * 26; glow(x, y - 10, 34, 0.7 * ramp(s, 0.3, 1.4), GOLD); J.sack(x, y, 1.15); for (let n = 0; n < 5; n++) if (o > 0) J.loaf(322 + (n % 3) * 17, 254 - Math.floor(n / 3) * 7, 8 * cl(o * 5 - n)); one(210, 246, LAMP, 8, 1, now); for (const [a, b, r, c] of [[312, 212, 7.4, PRIEST], [340, 222, 7, GUEST], [362, 214, 4.2, LAMP], [376, 224, 3.8, LAMP], [388, 210, 6.4, LAMP]]) one(a, b, c, r, 1, now);
    },
    look({ s, now }) {
      // 夜里的天开了一处，柔和的光慢慢落下来，照到的田一块块变绿，人家一盏盏亮
      const k = ramp(s, 0.6, 6.6); J.day(0.08 + 0.12 * k); glow(200, -40, 260, 0.6 * k, GOLD); beam(200, 200, now, k, 150); J.knoll(60, 122, 200, 190, { c: '#20382f' }); J.knoll(340, 128, 200, 190, { c: '#20382f' }); J.ground(180, '#22382f'); for (const [x, y, z, d] of [[90, 196, 0.8, 0], [300, 198, 0.85, 0.2], [196, 216, 0.95, 0.35]]) M.hamlet(x, y, z, '255,206,122', cl(k * 1.6 - d)); fade(k, () => { M.wheat(60, 246, 130, now, Math.max(0.1, k)); M.wheat(340, 246, 130, now, Math.max(0.1, k)); }); one(200, 246, LAMP, 8, 1, now);
    },
    declare({ s, now }) {
      // 摩押平原上，众人的光一点点亮起来，一起往上说话，细细的光点升到上面
      const k = ramp(s, 0.4, 5); M.plains(now, { k: 0.22 }); glow(200, 200, 70, 0.4, GOLD); M.moses(200, 200, 1.6); M.mass(200, 240, 330, 20, 120, { r: 4, now, a: 0.55 + 0.45 * k, seed: 60 }); for (let n = 0; n < 90; n++) { const t = (now * 0.12 + RND[n]) % 1, x = -80 + RND[n + 100] * 560; if (RND[n + 200] < k) { ell(lerp(x, lerp(x, 200, 0.4), t), lerp(232, 6, t), 2, 2); fill(`rgba(${LAMP},${Math.sin(Math.PI * t)})`); } }
    },
    treasure({ s, now }) {
      // 光从上面落到众人身上，他们脚下的地慢慢升高，高过四周远处一处处的小灯
      const k = ramp(s, 0.4, 6.4), top = lerp(224, 138, k); J.day(0.1); J.ridge(196, 30, { seed: 3 }); X.earth(196, '#2c2a3c', SAND, 0.4); for (let n = 0; n < 26; n++) { const x = L + ((n + RND[n]) / 26) * (R - L); if (Math.abs(x - 200) < 150) continue; const y = 212 + RND[n + 40] * 40; glow(x, y, 14, 0.5, FOE); light(x, y, 3, '222,170,150', 0.9); } beam(200, top, now, 0.4 + 0.6 * k, 90); W.J.knoll(200, top, 250, 252, { c: '#2c5040' }); glow(200, top - 6, 130, 0.6 * k, GOLD); for (let n = 0; n < 70; n++) { const u = (RND[n + 80] - 0.5) * 150, v = RND[n + 160]; light(200 + u, top + 6 + u * u * 0.0022 + v * 26, 4.2, n % 2 ? LAMP : '255,232,178', 1); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
