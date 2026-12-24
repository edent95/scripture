// 《法句经》第 15 章（安乐品）十二首偈的画面。一点光 = 一颗心：未定蓝白，恨与贪 红，清净 金；生病的灰青。
// 开头四首「我们活得真快乐」：同一点金光，走过吵架的人、病人、赶路的人，再走出装满东西的屋子。小件都从第 14 章拿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FOOD, LEAF, ORA, RED, RND, WHITE, dp, mod } from './dhammapada-14.js';
import { props } from './genesis-kit.js';

const ILL = '126,150,150';
export const BEATS = [
  { at: '过着不怀仇恨的日子', set: 'hate', dur: 7, p: {} },
  { at: '过着没有病的日子', set: 'ill', dur: 7, p: {} },
  { at: '过着不急不躁的日子', set: 'rush', dur: 7, p: {} },
  { at: '我们什么都不占有', set: 'own', dur: 7, p: {} },
  { at: '以喜悦为食', set: 'shine', dur: 7, p: {} },
  { at: '赢了会招来仇恨', set: 'war', dur: 7, p: {} },
  { at: '把输赢都放下', set: 'calm', dur: 7, p: {} },
  { at: '没有火比得上贪欲', set: 'fire', dur: 7, p: {} },
  { at: '没有苦比得上五蕴', set: 'load', dur: 7.5, p: {} },
  { at: '饥饿是最重的病', set: 'hunger', dur: 7, p: {} },
  { at: '由条件凑合而成', set: 'made', dur: 7.5, p: {} },
  { at: '知足是最大的财富', set: 'scale', dur: 7, p: {} },
  { at: '可信赖的人是最好的亲人', set: 'trust', dur: 7, p: {} },
  { at: '尝过独处的滋味', set: 'spring', dur: 7.5, p: {} },
  { at: '见到圣者是好事', set: 'meet', dur: 7, p: {} },
  { at: '跟愚人结伴走的人', set: 'fool', dur: 7, p: {} },
  { at: '和智者同住是快乐的', set: 'kin', dur: 6.5, p: {} },
  { at: '就像月亮跟着星宿的轨道走', set: 'moon', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const D = dp(K), { g, along, at, bowl, coin, cord, cot, curve, dash, deva, dim, ell, field, fill, flag, flame, flames, glow, grass, ground, hills, hut, ink, jar, lane, light, mat, mind, moon, mote, murk, part, path, pool, ring, sack, say, seg, shape, sky, steps, thorns, tree } = D;
  const { ox } = props(K);

  return {
    hate({ s, now }) {
      field(168, { tufts: 20 }); const q = ramp(s, 0.2, 5.6);
      for (const [x, w] of [[40, 60], [330, 66], [-100, 70], [-260, 64], [480, 70], [640, 62]]) hut(x, 178, w, w, 0.6, now, x);
      const P = []; for (let n = 0; n < 18; n++) { const [a, b] = RND[n + 12]; P.push([L + 40 + n * 68 + a * 20, n % 2 ? 188 + b * 8 : 248 + b * 8]); }
      // 一对一对地互相骂
      P.forEach(([x, y], n) => { flames(x, y, 5.5, 11, 1, now + n, RED, 11); light(x, y, 5.2, RED, 1); say(x, y, n % 4 < 2 ? 0 : Math.PI, 0.9, 44, RED, now + n * 0.3, 0.45); });
      const x = lerp(20, 236, q), y = 220; steps([[x - 220, 230], [x - 8, 230]], 1, GOLD, 0.85, 12); glow(x, y, 86, 52, GOLD, 0.55); mind(x, y, 8.6, now, { gold: 1 }); ring(x, y, 15, GOLD, 0.75, 1.1);
    },
    ill({ s, now }) {
      sky(1); hills(196, 0.8); ground(198); const q = ramp(s, 0.2, 5.6);
      // 村边树下躺着一地病人：有的在绳床上，有的在草垫上；火上煎着药
      hut(352, 206, 84, 84, 0.15, now); hut(-90, 206, 80, 80, 0.15, now, 1); hut(520, 206, 84, 84, 0.15, now, 2); tree(70, 204, 1.35, now, 1); tree(238, 200, 1, now, 1, 1); tree(-220, 206, 1.3, now, 1); tree(640, 204, 1.2, now, 1);
      for (const e of [-0.4, 0.4]) at(196, 176, e, () => { g.beginPath(); g.roundRect(-13, -2.4, 26, 5, 2); fill('#4a3630'); ink(ORA, 0.9, 0.9); }); D.flame(192, 174, 16, now, 1); D.flame(201, 174, 13, now, 2); jar(196, 166, 24, 1); D.smoke(196, 142, 0.9, now, 0, 40);
      for (const [x, y, n, c] of [[108, 176, 0, 1], [292, 180, 1, 0], [58, 246, 2, 0], [168, 252, 3, 1], [296, 248, 4, 1], [-60, 244, 5, 1], [-190, 250, 6, 0], [420, 250, 7, 0], [540, 246, 8, 1]]) { if (c) cot(x, y, 76); else { path([[x - 40, y + 3], [x - 32, y - 6], [x + 40, y - 6], [x + 34, y + 3]]); g.closePath(); fill('#3a4236'); ink('176,170,120', 0.9, 1.1); } for (let m = 0; m < 2; m++) { g.beginPath(); g.rect(x + 14, y - 8 - m * 4, 17, 4); fill('#3a4660'); ink(ILL, 0.9, 1); } light(x - 8, y - 12, 5, ILL, 0.7 + 0.2 * Math.sin(now * 1.6 + n)); }
      const x = lerp(-10, 246, q), y = 214; glow(x, y, 80, 46, GOLD, 0.55); steps([[x - 200, 224], [x - 8, 224]], 1, GOLD, 0.85, 12); mind(x, y, 8.4, now, { gold: 1 }); ring(x, y, 15, GOLD, 0.7, 1.1);
    },
    rush({ s, now }) {
      field(170, { tufts: 30 }); const q = ramp(s, 0.3, 4.6); lane(180, 24); lane(226, 30); tree(206, 178, 1.35, now, 1);
      for (let n = 0; n < 20; n++) { const [a, b] = RND[n + 60], e = n % 2 ? 1 : -1, y = n % 2 ? 190 + b * 6 : 236 + b * 14, v = 95 + a * 70, x = L + mod(n * 67 + e * now * v, R - L); for (let m = 1; m < 6; m++) seg(x - e * m * 9, y - 2 + (m % 2) * 3, x - e * (m * 9 + 6), y - 2 + (m % 2) * 3, n % 3 ? LAMP : ORA, 0.8 - m * 0.13, 1.5); if (n % 3 === 0) sack(x - e * 2, y - 3, 0.7, ORA); light(x + e * 8, y - 2, 4.4, n % 3 ? LAMP : ORA, 1); for (let m = 0; m < 3; m++) mote(x - e * (20 + m * 12), y + 6 - m * 2, 2.4 - m * 0.5, FOOD, 0.35); }
      // 树下那一位慢慢走来，坐下
      const x = lerp(120, 206, q), y = 212; mat(206, 221, 24); glow(x, y, 78, 46, GOLD, 0.6); mind(x, y, 8.6, now, { gold: 1 }); for (let n = 0; n < 2; n++) ring(x, y, 15 + n * 8 + Math.sin(now) * 1.4, GOLD, (0.75 - n * 0.3) * q, 1.1);
    },
    own({ s, now }) {
      field(206); const q = ramp(s, 0.6, 6);
      // 满满一屋子东西，留在后面
      hut(74, 222, 104, 104, 0.9, now); for (const [x, y, h] of [[128, 230, 32], [148, 236, 26], [10, 232, 30]]) jar(x, y, h, 0.95); sack(28, 244, 1.05); sack(56, 250, 0.9, ORA); ox(-36, 236, 0.85, 0.5); for (let n = 0; n < 16; n++) coin(98 + (n % 6) * 8 + Math.floor(n / 6) * 3 + RND[n][0] * 4, 251 - Math.floor(n / 6) * 6 - RND[n][1] * 4, 5, 0.6 + 0.4 * RND[n][2], 1, n * 2);
      for (const [x, w] of [[-170, 70], [-290, 80]]) hut(x, 222, w, w, 0.4, now, x);
      const x = lerp(96, 306, q); steps([[96, 246], [x, 246]], 1, GOLD, 0.9, 13); glow(x, 230, 60 + 60 * q, 50 + 40 * q, GOLD, 0.35 + 0.2 * q); mind(x, 230, lerp(6.5, 9.5, q), now, { gold: 1 });
      for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU; seg(x + Math.cos(t) * 15, 230 + Math.sin(t) * 15, x + Math.cos(t) * (20 + 7 * q), 230 + Math.sin(t) * (20 + 7 * q), GOLD, 0.8 * q, 1.1); }
    },
    shine({ s, now }) {
      sky(1); hills(262, 0.7); ground(264); const q = ramp(s, 0.3, 5), y0 = 150;
      for (let n = -9; n <= 11; n++) { ell(200 + n * 46 + Math.sin(now * 0.2 + n) * 3, y0 + 30 + (n % 2) * 6, 40, 14); fill('#26365f'); ink(WHITE, 0.6, 1); }
      [[60, 118], [126, 88], [276, 84], [342, 116], [-60, 100], [-190, 118], [470, 96], [600, 120]].forEach(([x, y], n) => { deva(x, y + Math.sin(now * 0.9 + n) * 3, now + n, 1.25); if (n < 4) cord(x, y, (x + 200) / 2, y - 26, 200, 120, ramp(s, 3.6, 5.8), GOLD, 0.35, 1); });
      const x = 200, y = lerp(258, 122, q); if (q < 0.99) for (let n = 1; n < 9; n++) mote(x + Math.sin(n + now) * 4, y + n * 9, 2.2 - n * 0.2, '255,226,158', 0.8); const j = ramp(s, 3.6, 6);
      glow(x, y, 70 + 60 * j, 60 + 50 * j, GOLD, 0.4 + 0.25 * j); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU + now * 0.05, k = 15 + 20 * j * (0.8 + 0.2 * Math.sin(now * 2 + n)); seg(x + Math.cos(t) * 14, y + Math.sin(t) * 14, x + Math.cos(t) * k, y + Math.sin(t) * k, GOLD, 0.85 * j, 1.2); } mind(x, y, 8 + 2 * j, now, { gold: 1 });
    },
    war({ s, now }) {
      field(206, { clear: 0.8 }); const q = ramp(s, 0.2, 2.2), hate = ramp(s, 2, 5.8);
      // 左边是赢的：插着旗，堆着抢来的东西。右边是输的：床上翻来覆去，恨意一条条伸过去
      flag(76, 222, lerp(60, 138, q), '236,190,110', now); sack(122, 230, 1.2); sack(146, 234, 1); jar(44, 234, 30, 1); for (let n = 0; n < 9; n++) coin(98 + n * 7, 240 - (n % 2) * 3, 4.4, 0.9, 1, n);
      glow(100, 196, 60, 46, ORA, 0.4); light(100, 198, 7.6, ORA, 1);
      const w = Math.sin(now * 2.6) * 15; cot(310, 226, 108); for (let m = 0; m < 3; m++) { g.beginPath(); g.rect(332, 216 - m * 5, 26, 5); fill('#33426b'); ink(PALE, 0.9, 1.1); } flames(296 + w, 210, 6, 10, 0.5 + 0.5 * hate, now); light(296 + w, 210, 5.6, RED, 1);
      for (let n = 0; n < 5; n++) { const k = cl(hate * 1.7 - n * 0.1), y = 196 - n * 15, ty = 184 + (n - 2) * 9; cord(290 + w, 206, 200, y - 34 + Math.sin(now * 2 + n) * 5, 122, ty, k, RED, 0.85, 1.6); if (k > 0.97) { seg(122, ty, 129, ty - 5, RED, 1, 1.6); seg(122, ty, 130, ty + 2, RED, 1, 1.6); } }
    },
    calm({ s, now }) {
      field(200); const q = ramp(s, 0.3, 3.4); moon(lerp(290, 322, ramp(s, 0, 7)), 56, 1);
      
      tree(118, 208, 1.35, now, 1); flag(26, 250, 84, '176,158,120', now, q); pool(330, 238, 74, 12, 0.3); cot(212, 226, 118, LAMP);
      const x = lerp(140, 176, q), y = lerp(222, 210, q); shape([[186, 220], [210, 206 - Math.sin(now) * 1.6, 236, 209 - Math.sin(now) * 1.6], [262, 211, 268, 221]]); g.closePath(); fill('#4b4a40'); ink(GOLD, 0.8 * q + 0.1, 1.2); glow(x, y, 80, 46, GOLD, 0.5); mind(x, y, 7.8 + Math.sin(now) * 0.5, now * 0.4, { gold: 1 });
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.12 + n / 3, 1); g.beginPath(); g.ellipse(x, y, 14 + t * 60, 9 + t * 34, 0, 0, TAU); ink(GOLD, 0.6 * Math.sin(Math.PI * t) * q, 1); }
    },
    fire({ s, now }) {
      field(222, { clear: 0.7 }); const q = ramp(s, 0.6, 5.6);
      // 左边是真的火：一堆柴。右边是心里的火，越烧越高，把它比下去
      for (const [x, a] of [[70, 0.3], [90, -0.35], [80, 0.05]]) at(x, 236, a, () => { g.beginPath(); g.roundRect(-32, -4, 64, 8, 4); fill('#4a3630'); ink(ORA, 0.9, 1.1); }); glow(80, 210, 80, 66, ORA, 0.4); for (const [x, h] of [[62, 34], [80, 52], [98, 36]]) flame(x, 234, h, now, x);
      const X = 262, Y = 206; glow(X, Y - 50 * q, 60 + 120 * q, 60 + 110 * q, RED, 0.35 + 0.35 * q); for (let n = 0; n < 11; n++) { const u = n / 10 - 0.5, h = lerp(18, 178, q) * (1 - Math.abs(u) * 1.25) * (0.9 + 0.1 * RND[n][0]); flame(X + u * lerp(34, 128, q), 238, Math.max(8, h), now * 1.1, n * 1.7, 0.9, RED, ORA); }
      for (let n = 0; n < 14; n++) { const t = mod(now * 0.35 + RND[n][0], 1); mote(X + (RND[n][1] - 0.5) * 120 + Math.sin(now * 2 + n) * 6, lerp(200, 40, t * q), 1.6, '255,190,130', (1 - t) * q); } mind(X, Y + 12, 8.4, now, { red: 1 });
    },
    load({ s, now }) {
      field(214); const walk = ramp(s, 0, 2.6), down = ramp(s, 2.8, 4.8), rest = ramp(s, 4.6, 6.8), x = lerp(26, 170, walk), y = 224 - 5 * Math.abs(Math.sin(walk * 22)) * (1 - down);
      pool(300, 238, 116, 18, rest); steps([[-10, 246], [x, 246]], 1, LAMP, 0.6, 9);
      // 五个包袱压在身上，放下来
      const C = ['214,150,120', '150,176,226', '222,196,120', '176,150,206', '150,206,186']; C.forEach((c, n) => { const px = lerp(x + (n % 2 ? 9 : -9) * (n < 4 ? 1 : 0), 44 + n * 25, down), py = lerp(y - 6 - Math.floor(n / 2) * 25, 252, down ** 2); sack(px, py, 1.15, c); });
      const fx = lerp(x, 250, rest); glow(fx, y, 60 + 70 * rest, 46 + 30 * rest, GOLD, 0.5 * rest); mind(fx, y - 2 * rest, lerp(5, 8.6, rest), now, { gold: rest, a: lerp(0.8, 1, rest) }); for (let n = 0; n < 3; n++) ell(300, 238, 30 + n * 28, 4 + n * 4), ink(GOLD, 0.55 * rest, 1);
    },
    hunger({ s, now }) {
      field(196, { tufts: 14 }); hut(330, 208, 96, 96, 0, now); const q = ramp(s, 0.3, 5.2), way = [...curve(120, 236, 90, 214, 60, 222, 12), ...curve(60, 222, 130, 212, 196, 224, 16), ...curve(196, 224, 236, 214, 262, 236, 12)], [x, y] = along(way, q);
      // 罐子是倒的，灶是冷的，碗是空的
      at(30, 246, 1.35 * ramp(q, 0.3, 0.4), () => jar(0, 0, 44, 0.95)); at(98, 250, -1.4 * ramp(q, 0.42, 0.52), () => jar(0, 0, 36, 0.95)); for (const e of [-14, 0, 14]) { ell(196 + e, 246 - (e ? 0 : 7), 9, 7); fill('#2c3148'); ink(PALE, 0.85, 1.1); } ell(196, 250, 15, 4); fill('#0a1022'); bowl(286, 252, 1.7, 0);
      const k = lerp(8.6, 3.2, q); for (let n = 0; n < 3; n++) { const t = mod(now * 0.8 + n / 3, 1); ring(x, y, lerp(26, 6, t), RED, 0.9 * t * (0.4 + 0.6 * q), 1.4); } mind(x, y, k, now, { a: lerp(1, 0.6, q), red: 0.25 * q });
    },
    made({ s, now }) {
      sky(1); hills(224, 0.8); ground(226); grass(234, 270, 40); const b = ramp(s, 0, 2), f = ramp(s, 2.8, 5), rise = ramp(s, 4.6, 7);
      // 柱子、横梁、绳子、草，一件一件凑起来是房子；条件散了，又变回一堆
      const bit = (n, x0, y0, x1, y1, w, c) => { const on = ramp(b, n * 0.08, n * 0.08 + 0.28), k = ease(f * 1.6 - RND[n][0] * 0.55), mx = (x0 + x1) / 2, my = (y0 + y1) / 2, len = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), sx = lerp(-60 + n * 44, mx, on), sy = lerp(-30, my, on); at(lerp(sx, mx + (RND[n][1] - 0.5) * 60, k), lerp(sy, 236 + RND[n][2] * 12, k * k), lerp(a, (RND[n][3] - 0.5) * 0.5, k), () => { g.beginPath(); g.roundRect(-len / 2, -w / 2, len, w, 2); fill(c); ink(n > 5 ? '236,206,150' : PALE, 0.95, 1.2); if (w > 9) for (let m = 1; m < 6; m++) seg(-len / 2 + (len * m) / 6, -w / 2, -len / 2 + (len * m) / 6 - 3, w / 2, '236,206,150', 0.4, 0.7); }); };
      bit(0, 84, 228, 84, 146, 8, '#2c3a60'); bit(1, 212, 228, 212, 146, 8, '#2c3a60'); bit(2, 148, 228, 148, 112, 8, '#2c3a60'); bit(3, 72, 146, 224, 146, 7, '#2c3a60'); bit(4, 66, 158, 148, 100, 6, '#33426b'); bit(5, 230, 158, 148, 100, 6, '#33426b'); bit(6, 58, 156, 104, 122, 16, '#5a4a30'); bit(7, 100, 126, 148, 92, 16, '#5a4a30'); bit(8, 238, 156, 192, 122, 16, '#5a4a30'); bit(9, 196, 126, 148, 92, 16, '#5a4a30');
      const x = lerp(170, 300, rise), y = lerp(212, 112, rise); if (rise > 0.02) for (let n = 1; n < 10; n++) { const [px, py] = along(curve(170, 212, 280, 220, 300, 112), rise - n * 0.07); mote(px, py, 2.2 - n * 0.15, '255,226,158', 1 - n / 10); } glow(x, y, 40 + 120 * rise, 36 + 100 * rise, GOLD, 0.55 * rise); mind(x, y, lerp(6, 10, rise), now, { gold: rise }); for (let n = 0; n < 3; n++) { const t = mod(now * 0.12 + n / 3, 1); ring(x, y, 16 + t * 90, GOLD, 0.6 * Math.sin(Math.PI * t) * rise, 1.1); }
    },
    scale({ s, now }) {
      field(232); const q = ramp(s, 1, 5), a = lerp(-0.2, 0.2, q) + 0.012 * Math.sin(now * 1.4), X = 200, Y = 72; for (const [x0, e] of [[158, -1], [242, 1]]) seg(x0, 240, X - e * 3, Y - 16, GOLD, 1, 3.6); seg(X, Y - 16, X, Y, '226,206,150', 1, 2); const W = 112, end = (e) => [X + e * Math.cos(a) * W, Y + e * Math.sin(a) * W];
      // 三根竿子吊起来的一杆秤：一头是一堆金币，一头是一个身体好、一碗就够的人
      seg(X, Y - 16, X + 4, 236, GOLD, 0.7, 3); seg(...end(-1), ...end(1), GOLD, 1, 3.8);
      for (const e of [-1, 1]) { const [x, y] = end(e), py = y + 88; for (const m of [-36, 0, 36]) seg(x, y, x + m, py, PALE, 0.8, 1); shape([[x - 40, py], [x, py + 26, x + 40, py]]); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.6);
        if (e < 0) for (let r = 0; r < 5; r++) for (let n = 0; n < 8 - r * 1.4; n++) coin(x - 28 + r * 5 + n * 8 + RND[n + r * 9][0] * 5, py - 3 - r * 6 - RND[n + r * 9][1] * 5, 6, 0.6 + 0.4 * RND[n + r * 9][2], 1, n * 2 + r); else { glow(x, py - 16, 66, 50, GOLD, 0.6); bowl(x + 17, py - 5, 0.95, 0.7); mind(x - 8, py - 14, 9, now, { gold: 1 }); ring(x - 8, py - 14, 16, GOLD, 0.7, 1); } }
    },
    trust({ s, now }) {
      sky(1); hills(150, 0.9); const q = ramp(s, 1.4, 5.8), slip = ramp(s, 0, 1.1), A = [[176, 152], [190, 176], [184, 214], [196, 260], [190, 300]], B = [[336, 300], [330, 240], [346, 196], [340, 152]], rock = (pts, line) => { path(pts); g.closePath(); fill('#1a2747'); path(line); ink(LAMP, 0.95, 1.5); };
      path([...A, ...B]); g.closePath(); fill('#070b18'); rock([[L, 152], ...A, [190, 500], [L, 500]], [[L, 152], ...A]); rock([[336, 500], ...B, [R, 152], [R, 500]], [...B, [R, 152]]); for (let n = 0; n < 50; n++) { const [a, b] = RND[n], x = n % 3 ? L + a * 580 : 356 + a * 440, y = 166 + b * 110; seg(x, y, x + 12, y + 5, PALE, 0.3, 0.8); }
      tree(40, 156, 1.1, now, 1); tree(440, 156, 1.1, now, 1, 1); // 一个掉在沟里，一个在上面拉着绳子
      const over = ramp(q, 0.72, 1), hx = lerp(150, 92, q), hy = 142, vx = lerp(228, 146, over), vy = q < 0.72 ? lerp(lerp(150, 240, slip), 146, q / 0.72) : lerp(146, 142, over), on = ramp(s, 1, 1.8);
      if (on > 0) { const pts = q < 0.72 ? [[hx, hy], [176, 150], [vx, vy]] : [...curve(hx + 6 * over, lerp(hy, 158, over), lerp(140, 130, over), lerp(140, 176, over), lerp(176, 184, over), lerp(150, 154, over), 14), ...curve(lerp(176, 184, over), lerp(150, 154, over), 192, 170, lerp(vx, 192, over), lerp(vy, 208, over), 8)]; path(pts); ink('226,206,150', on, 2.8); path(pts); ink('110,86,50', on, 0.8); ring(vx, vy, 9, '226,206,150', on * (1 - over), 1.6); }
      steps([[150, 154], [hx, 154]], 1, GOLD, 0.8, 9); glow(hx, hy, 70, 56, GOLD, 0.45); mind(hx, hy, 8.4, now, { gold: 1 }); mind(vx, vy, 7, now, { gold: ramp(q, 0.6, 1) });
    },
    spring({ s, now }) {
      field(186); const q = ramp(s, 0.4, 3.4), dr = ramp(s, 3.4, 6.6);
      for (const [x, k, m] of [[24, 1.3, 0], [376, 1.4, 1], [96, 1, 1], [-110, 1.4, 1], [-250, 1.2, 0], [510, 1.3, 0], [650, 1.3, 1]]) tree(x, 198, k, now, 1, m);
      // 石缝里流出来的泉水
      path([[250, 214], [256, 176], [282, 158], [316, 168], [330, 214]]); g.closePath(); fill('#26345a'); ink(LAMP, 0.95, 1.4); seg(282, 158, 288, 190, PALE, 0.5, 1); seg(316, 168, 306, 200, PALE, 0.5, 1); pool(236, 236, 104, 16, dr); for (let n = 0; n < 4; n++) { const pts = []; for (let i = 0; i <= 12; i++) pts.push([268 - i * 1.6 + n * 2 + Math.sin(now * 5 + i + n) * 0.8, 186 + i * 3.8]); path(pts); ink(n % 2 ? LAMP : WHITE, 0.9, 1.3); }
      const x = lerp(60, 170, q), y = 218; murk(90 - 170 * dr, 96, 230, 130, 0.6 * (1 - dr), now, 14); steps([[20, 240], [x, 238]], 1, GOLD, 0.6, 11);
      // 叶子折的杯子
      const cx = x + 26, cy = y - 2 + 5 * Math.sin(now * 0.8); dim(q, () => { shape([[cx - 13, cy - 9], [cx - 9, cy + 9, cx, cy + 11], [cx + 9, cy + 9, cx + 13, cy - 9]]); g.closePath(); fill('#2f5a48'); ink(LEAF, 1, 1.3); ell(cx, cy - 9, 13, 3); fill('#bcd4ff'); ink(LEAF, 1, 1); seg(cx, cy - 5, cx, cy + 10, LEAF, 0.6, 0.8); });
      glow(x, y, 60 + 90 * dr, 50 + 60 * dr, GOLD, 0.3 + 0.35 * dr); mind(x, y, lerp(7, 9.4, dr), now, { gold: 0.4 + 0.6 * dr });
    },
    meet({ s, now }) {
      field(200); const q = ramp(s, 0.2, 5); tree(240, 212, 1.7, now, 1); for (const [x, k, m] of [[-60, 1.2, 1], [-220, 1.3, 0], [500, 1.3, 1], [640, 1.2, 0]]) tree(x, 212, k, now, 1, m);
      [[178, 232], [214, 246], [256, 248], [296, 234], [238, 222]].forEach(([x, y], n) => { mat(x, y + 9, 15); glow(x, y, 46, 34, GOLD, 0.45); mind(x, y, 7, now + n, { gold: 1 }); ring(x, y, 12, GOLD, 0.6, 1); });
      const x = lerp(-10, 136, q), y = 240 - Math.abs(Math.sin(q * 20)) * 4; steps([[-60, 252], [x, 252]], 1, q > 0.6 ? GOLD : LAMP, 0.8, 11); glow(x, y, 50, 36, GOLD, 0.45 * q); mind(x, y, 6.8, now, { gold: ramp(q, 0.5, 1) }); say(178, 230, Math.PI, 0.8 * q, 34, GOLD, now, 0.5);
    },
    fool({ s, now }) {
      field(186, { tufts: 20 }); const way = [...curve(20, 246, 90, 236, 110, 214, 12), ...curve(110, 214, 130, 196, 170, 232, 12), ...curve(170, 232, 206, 262, 232, 224, 12), ...curve(232, 224, 246, 204, 286, 222, 12)], q = ramp(s, 0.2, 4.8), stuck = ramp(s, 4.4, 6.4);
      path([[L, 238], [20, 238], [R, 208], [R, 232], [20, 260], [L, 260]]); g.closePath(); fill('rgba(74,66,56,0.55)'); path([[L, 238], [20, 238], [R, 208]]); ink(GOLD, 0.35, 1); path([[L, 260], [20, 260], [R, 232]]); ink(GOLD, 0.35, 1);
      for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 90], x0 = 246 + n * 13, y0 = 262 - (n % 3) * 9, pts = []; for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push([x0 + Math.sin(u * 3 + n) * (24 + a * 20) + (b - 0.5) * 60 * u, y0 - u * (76 + c * 46)]); } thorns(pts, '168,140,104', 0.95, 1.25); }
      const F = along(way, q), M = along(way, Math.max(0, q - 0.16)), sh = stuck * Math.sin(now * 9) * 1.4; steps(way, q, RED, 0.8, 9);
      flames(F[0], F[1] - 10, 7, 8, 0.9, now); mind(F[0] + sh, F[1] - 10, 7.4, now, { red: 1 }); mind(M[0] - sh, M[1] - 10, lerp(7.4, 5, stuck), now, { a: lerp(1, 0.65, stuck), red: 0.2 * stuck });
    },
    kin({ s, now }) {
      field(186); for (const [x, w] of [[-90, 80], [-230, 74], [500, 84], [640, 76]]) hut(x, 198, w, w, 0.6, now, x); hut(76, 204, 104, 104, 1, now); hut(330, 202, 92, 92, 1, now, 2); tree(204, 196, 1.2, now, 1);
      // 院子里围着火，一家人都在；最后一个从路上回来
      for (const e of [-0.35, 0.35]) at(204, 240, e, () => { g.beginPath(); g.roundRect(-17, -3, 34, 6, 3); fill('#4a3630'); ink(ORA, 0.9, 1); }); glow(204, 228, 120, 60, ORA, 0.4); flame(196, 238, 22, now, 1); flame(205, 238, 32, now, 2); flame(214, 238, 20, now, 3); const q = ramp(s, 0.3, 4.4);
      [[134, 232, 8], [160, 250, 6], [196, 258, 4.6], [246, 252, 4.6], [276, 234, 7.4]].forEach(([x, y, r], n) => { mind(x, y - Math.abs(Math.sin(now * 1.5 + n)) * 2.4 * q, r * 0.95, now, { gold: 1 }); if (n % 2 === 0) bowl(x + (x < 204 ? 14 : -14), y + 9, 0.6, 1); });
      const x = lerp(410, 306, q), y = lerp(250, 244, q); steps([[430, 258], [x, 256]], 1, GOLD, 0.8, 11); mind(x, y, 6.6, now, { gold: 1 }); for (const [a, b] of [[276, 234], [246, 252]]) cord(a, b, (a + x) / 2, b - 14, x, y, ramp(s, 3.4, 5.4), GOLD, 0.7, 1.3);
    },
    moon({ s, now }) {
      sky(1); hills(212, 0.9); ground(214); grass(224, 270, 50); const q = ramp(s, 0.2, 7.2), arc = (u) => [lerp(-120, 520, u), 172 - 128 * Math.sin(Math.PI * lerp(0.08, 0.92, u))];
      // 一组一组的星宿排成一条道，月亮一站一站地走
      const G = [[[0, 0], [9, -6], [16, 3]], [[0, 0], [7, 8], [15, 4], [21, 11]], [[0, 0], [11, 2]], [[0, 0], [8, -8], [15, 0], [8, 7]], [[0, 0], [6, -9], [13, -5], [19, -13]], [[0, 0], [10, 5], [19, 0]]];
      { const pts = []; for (let i = 0; i <= 80; i++) pts.push(arc(i / 80)); dash(() => { path(pts); ink(LAMP, 0.45, 1); }, [2, 6]); }
      const mu = lerp(0.3, 0.64, q); for (let n = 0; n < 13; n++) { const u = (n + 0.5) / 13, [x, y] = arc(u), pts = G[n % 6].map(([a, b]) => [x - 9 + a, y + b]), k = cl((Math.abs(u - mu) - 0.035) * 30); for (const [a, b] of pts) light(a, b, 1.9, LAMP, k); }
      moon(...arc(mu), 1);
      // 地上也是：跟着那点明亮的光走
      const x = lerp(96, 268, q); lane(228, 24); steps([[x - 180, 242], [x + 46, 242]], 1, GOLD, 0.8, 11); glow(x + 54, 228, 70, 48, GOLD, 0.55); mind(x + 54, 228, 9, now, { gold: 1 }); ring(x + 54, 228, 16, GOLD, 0.7, 1.1); mind(x, 231, 6, now, { gold: 0.3 + 0.6 * q });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
