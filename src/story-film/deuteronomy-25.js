// 《申命记》第 25 章故事版的画面：四十下为止、踩谷的牛、替兄弟留名、一只鞋、两样的砝码、亚玛力人。
// 光色照第 1、23 章：百姓 蓝白，长老与审判官 大一点的蓝白，亚玛力人 暗红。死了的 = 灭了只剩一圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CREAM, FOE, MUD, SAND, STRAW, WOOD, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(2521); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '两个人起了争执', set: 'court', dur: 7.5, p: {} },
  { at: '可以打他四十下', set: 'forty', dur: 8, p: {} },
  { at: '牛在打谷场上来回踩庄稼', set: 'ox', dur: 8, p: {} },
  { at: '其中一个死了，没有留下儿子', set: 'brother', dur: 7.5, p: {} },
  { at: '她生的头一个儿子', set: 'name', dur: 7.5, p: {} },
  { at: '她就到城门口去', set: 'gate', dur: 7.5, p: {} },
  { at: '她就当着长老的面', set: 'sandal', dur: 8, p: {} },
  { at: '两个人打架', set: 'fight', dur: 7.5, p: {} },
  { at: '你的袋子里不可有两样的砝码', set: 'weights', dur: 8, p: {} },
  { at: '也不可一大一小', set: 'ephah', dur: 7.5, p: {} },
  { at: '他们从背后袭击', set: 'amalek', dur: 8, p: {} },
  { at: '等上帝使你们安顿下来', set: 'blot', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg } = K, W = late(K), { M, J, X, bend, dusk, fade, field, front, glow, one, quad, sandal, scale, shape, weight } = W;
  /** 城门口：左右两段泥砖城墙，中间开着的门洞，里面看得见几间屋子；墙前一条石凳，长老坐在前面 */
  const gate = (now, { n = 3, cx = 200 } = {}) => {
    dusk(now, 0.38, 176, '#3a3340', 7); M.hamlet(cx + 2, 172, 0.7, '255,206,122', 0.7); for (const [a, b] of [[L, cx - 44], [cx + 44, R]]) { X.box(a, 92, b - a, 96, '#40364a', SAND, 1, 1.4); for (let r = 1; r < 8; r++) for (let x = a + 8 + (r % 2) * 12; x < b - 14; x += 26) seg(x, 92 + r * 12, x + 15, 92 + r * 12, MUD, 0.4, 1); }
    for (const e of [-1, 1]) { X.box(cx + e * 58 - 15, 70, 30, 120, '#4a3f54', SAND, 1, 1.5); for (let r = 1; r < 10; r++) seg(cx + e * 58 - 10, 68 + r * 12, cx + e * 58 + 10, 68 + r * 12, MUD, 0.4, 1); } X.box(cx - 44, 70, 88, 30, '#4a3f54', SAND, 1, 1.5); for (const v of [80, 90]) seg(cx - 36, v, cx + 38, v, MUD, 0.4, 1); seg(cx - 48, 102, cx + 48, 102, WOOD, 1, 6);
    quad([[250, 206], [396, 206], [390, 192], [256, 192]], '#565069', PALE, 0.9, 1.2); for (let m = 0; m < n; m++) one(278 + m * 38, 224 + (m % 2) * 4, LAMP, 8.4, 1, now);
  };
  /** 量粮食的编筐，口上看得见里面的粮食 */
  const bin = (x, y, k, full = 1) => W.basket(x, y, k * 0.9, () => { ell(0, -41, 38 * full, 7.4 * full); fill('#dcb768'); for (let n = 0; n < 40 * full; n++) { ell((RND[n] - 0.5) * 62, -41 + (RND[n + 50] - 0.5) * 9, 1.6, 1.2); fill('rgb(255,234,170)'); } });
  return {
    court({ s, now }) {
      // 城门口，两点光站在长老面前；判下来，一点亮起来，一点暗下去
      const k = ramp(s, 0, 2), v = ramp(s, 3.4, 5.6); gate(now); one(lerp(-20, 96, k), 226, LAMP, 7, 1, now); one(lerp(60, 164, k), 240, LAMP, 7, 1 - 0.65 * v, now); glow(96, 226, 60, 0.7 * v, GOLD); M.words(270, 224, 100, 220, now, GOLD, ramp(s, 2.4, 3.2), 14, 8);
    },
    forty({ s, now }) {
      // 软泥板上一道一道刻数：四行，每行十道；刻满四十，木棍放到地上，不再动
      const n = Math.round(40 * cl((s - 0.4) / 4.8)), d = ramp(s, 5.4, 6.8); X.room(now, { door: 0 }); glow(180, 140, 130, 0.35, '255,206,126'); shape([[96, 70], [180, 62, 266, 70], [274, 130, 268, 190], [180, 198, 94, 190], [86, 130, 96, 70]]); g.closePath(); fill('#9a7458'); ink(CREAM, 1, 1.6); for (let m = 0; m < n; m++) { const x = 110 + (m % 10) * 15.6 + (RND[m] - 0.5) * 2, y = 84 + Math.floor(m / 10) * 26; seg(x, y, x + 1.5, y + 16, '52,30,22', 1, 3.2); }
      at(lerp(318, 200, d), lerp(150, 250, d), lerp(0.6 + Math.sin(s * 9) * (d > 0 ? 0 : 0.1), 0, d), () => { seg(-66, 0, 66, 0, WOOD, 1, 5); for (const u of [-34, 4, 38]) seg(u, -2, u + 5, 2, MUD, 1, 1.2); }); one(340, 232, LAMP, 9, 1, now); one(56, 238, LAMP, 6.6, 1, now);
    },
    ox({ s, now }) {
      // 圆圆的打谷场，牛走过来踩，脚下的谷粒越来越多；面前那捆麦子它也吃了几口
      field(now, { gy: 146, k: 0.6, c: '#4a4632' }); ell(200, 222, 168, 40); fill('#7a6238'); ink(STRAW, 1, 1.6); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU; J.boulder(200 + Math.cos(t) * 170, 226 + Math.sin(t) * 41, 0.32, n); } for (let n = 0; n < 230; n++) { const t = RND[n] * TAU, d = Math.sqrt(RND[n + 240]), x = 200 + Math.cos(t) * 158 * d, y = 222 + Math.sin(t) * 35 * d, q = RND[n + 480]; seg(x, y, x + 9 * Math.cos(q * 6), y + 3 * Math.sin(q * 6), '232,200,126', 0.85, 1.3); if (q < ramp(s, 0, 7)) { ell(x + 4, y + 2, 1.8, 1.4); fill('rgb(255,228,150)'); } }
      const k = ramp(s, 0.2, 5); X.ox(lerp(-10, 168, k), 232, 1.5, s < 5 ? now * 3 : 0.6); W.sheaf(292, 240, 1.1 * lerp(1, 0.76, ramp(s, 5, 7))); one(lerp(-90, 76, k), 246, LAMP, 7.6, 1, now);
    },
    brother({ s, now }) {
      // 相邻的两间屋，左边那点光灭了，只剩她一点；隔壁的兄弟走过来，站到她旁边
      const o = ramp(s, 0.8, 2.4), k = ramp(s, 3, 6.4); dusk(now, 0.24, 150); front(108, 204, 138, 84, { lit: 1 - 0.55 * o }); front(296, 204, 138, 84, { lit: 0.8 }); if (o < 0.6) one(72, 232, LAMP, 8.4, 1 - o, now); else M.gone(72, 232, 7, 1); one(120, 238, LAMP, 7, 1, now); const P = bend([[300, 232], [250, 244], [190, 242], [160, 236]]), [x, y] = P(k); M.prints(P, k, LAMP, 1, 0.07); one(x, y, LAMP, 8, 1, now);
    },
    name({ s, now }) {
      // 灭掉的那一圈还在；新生的一点小光走进那一圈里，把它接着点亮
      const a = ramp(s, 0.4, 2.2), k = ramp(s, 2.6, 5.8), v = ramp(s, 5.4, 7); dusk(now, 0.24, 150); front(108, 204, 138, 84, { lit: 0.45 + 0.55 * v }); front(296, 204, 138, 84, { lit: 0.5 }); one(212, 238, LAMP, 7, 1, now); one(248, 232, LAMP, 8, 1, now); K.ring(86, 238, 10 + v * 3, v > 0.4 ? GOLD : LAMP, 0.9, 1.4); glow(86, 238, 70, 0.7 * v, GOLD); one(lerp(228, 86, k), lerp(250, 238, k), LAMP, lerp(3.4, 6, k), a, now);
    },
    gate({ s, now }) {
      // 一点光走到城门口，向坐着的长老说话；那个兄弟也被叫来了
      const k = ramp(s, 0, 2.6), b = ramp(s, 3.8, 6.8); gate(now); one(lerp(20, 196, k), lerp(246, 238, k), LAMP, 7, 1, now); J.say(206, 236, -0.1, now, LAMP, ramp(s, 2.4, 3.2) * (1 - ramp(s, 5, 6)), 56, 12, 0.5); one(lerp(-60, 92, b), 232, LAMP, 8, 1, now);
    },
    sandal({ s, now }) {
      // 一只鞋从他那边被拿过来，平平放在地上；他一个人退到一边
      const k = ramp(s, 0.6, 3.4), b = ramp(s, 3.8, 6.4); gate(now, { n: 3 }); ell(136, 248, 70, 14); fill('rgba(20,16,28,0.55)'); sandal(lerp(84, 136, k), 248 - Math.sin(Math.PI * k) * 14, 1.2, lerp(0.5, -0.12, k)); one(lerp(34, 14, b), lerp(206, 226, b), LAMP, 8, 1 - 0.55 * b, now); one(224, 238, LAMP, 7.4, 1, now);
    },
    fight({ s, now }) {
      // 两点光撞在一起，尘土飞起来；第三点光冲上前；长老走到中间，几点光分开
      const b = ramp(s, 4, 6.4), h = (1 - b) * Math.sin(s * 6), k = ramp(s, 1.4, 3.2); dusk(now, 0.32, 150); for (const x of [40, 356]) front(x, 190, 100, 58, { lit: 0.6, dw: 22, dh: 40 }); for (let n = 0; n < 50; n++) { const t = (now * 0.6 + RND[n]) % 1, u = RND[n + 60] * TAU; ell(200 + Math.cos(u) * (14 + t * 60), 236 - t * 34 * RND[n + 120], 2 + t * 5, 1.6 + t * 4); fill(`rgba(222,190,140,${0.4 * (1 - t) * (1 - b)})`); } K.rage(200, 226, 0.95 * (1 - b)); one(lerp(186 + h * 9, 116, b), 226, LAMP, 8, 1, now); one(lerp(214 + h * 9, 284, b), 226, LAMP, 8, 1, now); one(lerp(lerp(60, 172, k), 88, b), lerp(246, 244, b), LAMP, 6.6, 1, now); one(200, lerp(186, 222, b), LAMP, 10, b, now);
    },
    weights({ s, now }) {
      // 天平：同一堆粮食，先放大石头，再换小石头，横梁跟着歪过去；最后换一块正好的，横梁平了
      const m = s < 2.2 ? 0 : s < 4.4 ? 1 : 2, t = s < 2.2 ? -0.24 * ramp(s, 0.2, 1.4) : s < 4.4 ? lerp(-0.24, 0.24, ramp(s, 2.2, 3.6)) : lerp(0.24, 0, ramp(s, 4.6, 6.4)); X.room(now, { door: 0 }); if (m > 0) J.sack(34, 250, 1.2); glow(200, 130, 150, 0.35, '255,206,126'); seg(150, 52, 250, 52, WOOD, 1, 6); scale(200, 100, 1.2, t, (x, y) => weight(x, y + 3, [16, 8, 12][m], m === 2 ? '#b08a4a' : '#8a7f9a'), (x, y) => { shape([[x - 18, y + 2], [x - 6, y - 16, x, y - 17], [x + 6, y - 16, x + 18, y + 2]]); g.closePath(); fill('#dcb768'); ink(CREAM, 1, 1.1); });
      if (m > 0) weight(68, 252, 15); if (m === 2) { weight(94, 253, 8); glow(200, 200, 90, 0.4 * ramp(s, 5, 6.6), GOLD); } one(340, 236, LAMP, 8, 1, now);
    },
    ephah({ s, now }) {
      // 一大一小两只量斗推到一边，中间留下一只正好的，粮食倒进去，满到口
      const k = ramp(s, 0.4, 3), f = ramp(s, 3, 6.4); X.room(now, { door: 0 }); glow(200, 190, 130, 0.35, '255,206,126'); bin(lerp(130, 44, k), 240, 1.35, 0); bin(lerp(250, 348, k), 240, 0.66, 0); if (k > 0.3) { if (f > 0 && f < 1) for (let n = 0; n < 60; n++) { const t = (now * 1.4 + RND[n]) % 1; ell(200 + (RND[n + 70] - 0.5) * 18, lerp(74, 170, t * t), 2, 2.6); fill('rgb(240,206,124)'); } fade(ramp(k, 0.3, 1), () => bin(200, 248, 1.5, f)); } one(286, 248, LAMP, 7.4, 1, now); glow(200, 170, 70, 0.4 * f, GOLD);
    },
    amalek({ s, now }) {
      // 旷野里长长一队人往右走，队尾越落越远；暗红的光从左边扑上来，落在后头的一点点灭掉
      const k = ramp(s, 0, 7.4), a = ramp(s, 1.4, 5.6); M.wild(150, now, { k: 0.3 }); const P = bend([[-40, 236], [90, 226], [230, 236], [380, 222], [560, 230]]); M.queue(P, 44, now, { r: 4.2, t0: 0.42 + k * 0.1, t1: 0.86 + k * 0.14 }); for (let n = 0; n < 11; n++) { const [x, y] = P(0.13 + n * 0.027 + k * 0.03), q = cl(a * 14 - n), yy = y + (RND[n] - 0.5) * 26; if (q > 0.5) M.gone(x, yy, 4.4, 0.95); else light(x, yy, 4, LAMP, 1); } for (let n = 0; n < 16; n++) { const x = lerp(-150, 0, a) + RND[n + 20] * 60 + n * 3, y = 206 + RND[n + 40] * 52; light(x, y, 5, FOE, 1); if (n % 3 === 0) J.spear(x + 8, y + 8, 32, 1, 0.5); } M.recall(s, now);
    },
    blot({ s, now }) {
      // 田地安稳，村子亮着；泥板上一行暗红的字被风一点点抹平，只留下看着它的几点光
      const k = ramp(s, 1, 6.6); field(now, { gy: 150, k: 0.5 }); M.hamlet(70, 186, 0.9, '255,206,122', 1); M.hamlet(330, 188, 0.9, '255,206,122', 1); J.olive(200, 186, 1.1, now); shape([[58, 210], [200, 204, 342, 210], [350, 236, 340, 260], [200, 266, 62, 260], [50, 236, 58, 210]]); g.closePath(); fill('#8d6c54'); ink(SAND, 1, 1.4); for (let m = 0; m < 7; m++) { const x = 304 - m * 31, q = 1 - 0.88 * cl(k * 7 - m); fade(q, () => { path([[x, 226], [x - 12, 226 + RND[m] * 6], [x - 10, 244]]); ink('130,26,30', 1, 3.4); path([[x - 2, 234 + RND[m + 9] * 6], [x - 18, 238 - RND[m + 19] * 10]]); ink('130,26,30', 1, 3.4); }); } if (k > 0 && k < 1) for (let n = 0; n < 60; n++) { const t = (now * 0.3 + RND[n + 60]) % 1; ell(lerp(330, 80, t), 220 + RND[n + 100] * 30, 1.8, 1.2); fill(`rgba(240,214,170,${Math.sin(Math.PI * t)})`); } for (const [x, y] of [[28, 226], [32, 252], [382, 226], [374, 252], [12, 242]]) one(x, y, LAMP, 5.6, 1, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
