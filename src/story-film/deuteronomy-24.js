// 《申命记》第 24 章故事版的画面：休书、新婚的一年、磨石、外衣、当天的工钱、留在田里的麦捆和橄榄。
// 光色照第 1、23 章：百姓 蓝白，寄居的人 浅陶色，祭司 米白，米利暗 淡粉。孤儿是小一点的光，寡妇是单独一点蓝白。
import { GOLD, LAMP, PALE, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { MIRIAM } from './legacy/exodus-1.js';
import { FOE, GUEST, PRIEST, SAND, STRAW, WOOD, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(2417); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '就写一份休书', set: 'letter', dur: 8, p: {} },
  { at: '头一个丈夫不可以再把她娶回来', set: 'again', dur: 7.5, p: {} },
  { at: '刚娶了妻的人', set: 'newly', dur: 7.5, p: {} },
  { at: '但不可拿人家的磨', set: 'mill', dur: 7.5, p: {} },
  { at: '有人拐走一个以色列人', set: 'steal', dur: 7.5, p: {} },
  { at: '遇到严重的皮肤病', set: 'miriam', dur: 8, p: {} },
  { at: '不可闯进他家里去拿抵押品', set: 'outside', dur: 7, p: {} },
  { at: '日落的时候就要还给他', set: 'cloak', dur: 8, p: {} },
  { at: '你要当天给他工钱', set: 'wage', dur: 8, p: {} },
  { at: '各人只因自己的罪', set: 'own', dur: 7.5, p: {} },
  { at: '也不可拿寡妇的衣服作抵押', set: 'widow', dur: 7.5, p: {} },
  { at: '你在埃及作过奴隶', set: 'egypt', dur: 7.5, p: {} },
  { at: '如果忘了一捆在田里', set: 'sheaf', dur: 8, p: {} },
  { at: '用竿子打过橄榄树', set: 'olive', dur: 7.5, p: {} },
  { at: '葡萄园摘过一遍', set: 'glean', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg } = K, W = late(K), { M, J, X, basket, bend, cloak, dusk, fade, field, front, glow, one, quern, shape, sheaf, sheet, silver } = W;
  /** 寄居的人、寡妇和两个孤儿：四点光从右边走到 (x, y) 附近 */
  const poor = (x, y, now, k = 1, dx = 160) => { for (const [u, v, r, c] of [[-26, 0, 6.6, GUEST], [-8, 8, 4, LAMP], [8, 3, 3.6, LAMP], [26, -2, 6, LAMP]]) one(x + u + dx * (1 - k), y + v, c, r, 1, now); };
  return {
    letter({ s, now }) {
      // 屋门前，一小张写好的皮子从一点光递到另一点光旁边；那点光带着它沿路走远
      const a = ramp(s, 0.2, 1.8), k = ramp(s, 2.6, 7); dusk(now, 0.35, 150); front(92, 200, 150, 88, { lit: 0.8 }); const P = bend([[176, 236], [230, 244], [300, 232], [364, 214]]), [x, y] = P(k); M.prints(P, k, LAMP, 1, 0.06); one(66, 234, LAMP, 8, 1, now); one(x, y, LAMP, 7, 1, now); sheet(lerp(lerp(98, 144, a), x - 36, k), lerp(236, y - 4, k), 30, 36, { cols: 1, rows: 5, curl: 0 });
    },
    again({ s, now }) {
      // 两座屋子：右边那座的灯灭了，她走出来，往左走到半路停住；左边那扇门关上
      const o = ramp(s, 0.4, 1.8), k = ramp(s, 1.2, 4.6), c = ramp(s, 3.6, 5.8); dusk(now, 0.28, 150, '#322d3c', 5); front(60, 200, 116, 78, { lit: 0.9, open: 1 - c }); front(344, 200, 116, 78, { lit: 1 - o }); const P = bend([[330, 230], [280, 238], [236, 236], [206, 232]]), [x, y] = P(k); M.prints(P, k, LAMP, 1, 0.07); one(92, 226, LAMP, 8, 1, now); if (o < 0.5) one(376, 226, LAMP, 8, 1 - o, now); else M.gone(376, 226, 6, 0.9); one(x, y, LAMP, 7, 1, now); M.marks((t) => [140 + t * 44, 214 + t * 36], 3, c, 0.9);
    },
    newly({ s, now }) {
      // 一队长矛从屋后的路上过去；屋门口两点光留在家里，没有跟着走
      const k = ramp(s, 0, 7); field(now, { gy: 150, k: 0.4 }); for (let n = 0; n < 16; n++) { const x = lerp(-150, 210, k) + n * 22 + RND[n] * 8; J.spear(x, 166, 46); light(x + 7, 160, 3.6, LAMP, 1); } front(200, 214, 172, 74, { lit: 1, dw: 42, dh: 56 }); one(184, 238, LAMP, 8, 1, now); one(lerp(250, 210, ramp(s, 1, 4)), 240, LAMP, 6.8, 1, now); J.olive(332, 236, 1.3, now); K.jar(66, 236, 32);
    },
    mill({ s, now }) {
      // 上面那块磨石被提起来，刚要拿走，又放回去；磨一来一回，面粉落下来，饼也有了
      const up = Math.sin(Math.PI * cl(s / 3)), m = ramp(s, 3, 3.6), f = ramp(s, 3.4, 7); X.room(now, { door: 0 }); glow(200, 180, 130, 0.35, '255,206,126'); at(200, 236, 0, () => { g.scale(1.55, 1.55); quern(0, 0, 1, 0, 0); at(up * 46, -up * 40, 0, () => { const p = m * (1 - ramp(s, 6.8, 7.4)) * Math.sin(s * 4.4) * 16; shape([[-20 + p, -14], [-24 + p, -26, -8 + p, -29], [10 + p, -31, 20 + p, -25], [24 + p, -18, 19 + p, -13]]); g.closePath(); fill('#8d86a2'); ink('236,238,250', 1, 1.3); }); }); if (f > 0) for (let n = 0; n < 90; n++) if (RND[n] < f) { ell(62 + RND[n + 80] * 46, 250 - RND[n + 160] * 9, 3, 1.9); fill('rgba(250,240,214,0.95)'); } one(340, 214, LAMP, 8, 1, now); for (const [x, y, r, d] of [[326, 250, 12, 5.4], [352, 251, 11, 5.8]]) if (s > d) J.loaf(x, y, r * ramp(s, d, d + 1));
    },
    steal({ s, now }) {
      // 夜里，一点暗红的光拉着一点蓝白的光走；走到一圈石头那里，蓝白的脱开回家，暗红的灭了
      const k = ramp(s, 0, 3), b = ramp(s, 3.6, 7), o = ramp(s, 4, 5.6); J.day(0.06); J.ridge(150, 46, { seed: 6 }); X.earth(150, '#2c2636', SAND, 0.5); M.hamlet(70, 196, 0.95, '255,206,122', 0.7); const x = lerp(120, 296, k), y = lerp(214, 226, k); [[262, 206], [286, 200], [312, 200], [336, 206], [348, 222], [336, 240], [308, 248]].forEach(([u, v], i) => J.boulder(u, v + 6, 0.5, i)); if (o < 0.6) one(x + 8, y, FOE, 8, 1 - o, now); else M.gone(x + 8, y, 7, 1); if (b < 0.02) M.prints((t) => [lerp(112, x, t), lerp(238, y + 14, t)], 1, FOE, 1, 0.12); one(lerp(x - 42, 112, b), lerp(y + 2, 222, b), LAMP, 6.6, 1, now);
    },
    miriam({ s, now }) {
      // 营外孤零零一顶帐棚，旁边一点淡粉；日头升起落下七回，她走回营里，等着的众人都在
      const d = ramp(s, 0, 4.6) * 7, h = d % 1, b = ramp(s, 4.8, 7), lit = s < 4.6 ? Math.sin(Math.PI * h) : 0.7; J.day(0.12 + 0.5 * lit); if (s < 4.6) X.sun(400 - h * 400, 134 - Math.sin(Math.PI * h) * 84, 10, now, 0.95); J.ridge(140, 34, { seed: 4 }); X.earth(140, '#3a3038', SAND, 0.6); for (const [x, y, z] of [[10, 176, 0.62], [82, 170, 0.6], [150, 176, 0.62], [-60, 172, 0.6], [44, 204, 0.8], [130, 206, 0.8], [-50, 206, 0.8]]) X.longTent(x, y, z, 0.7); M.marks((t) => [200 + t * 24, 166 + t * 90], 7, 1, 0.8); X.longTent(328, 200, 0.95, 0.5); M.mass(84, 238, 96, 14, 40, { r: 4, now, seed: 30 }); one(lerp(306, 186, b), lerp(228, 238, b), MIRIAM, 7.6, 1, now); one(lerp(346, 372, ramp(s, 0, 1.4)), 236, PRIEST, 6, 1, now);
    },
    outside({ s, now }) {
      // 债主停在门外；屋里的人自己把一件叠好的外衣送到门口
      const k = ramp(s, 0, 2), o = ramp(s, 2.6, 5.6); field(now, { gy: 150, k: 0.5, c: '#2f3f3c' }); front(130, 210, 196, 112, { lit: 0.9, dw: 52, dh: 78 }); one(lerp(420, 300, k), 236, LAMP, 8, 1, now); one(lerp(130, 100, o), lerp(200, 236, o), LAMP, 7, 1, now); cloak(lerp(146, 188, o), lerp(208, 246, o), 50, ramp(s, 1.6, 2.4));
    },
    cloak({ s, now }) {
      // 太阳往山后落；叠着的外衣送回门口，放在他过夜的席子上，天黑了，那盏灯安稳地亮着
      const d = ramp(s, 0, 4.4), k = ramp(s, 0.3, 3.4), o = ramp(s, 4.2, 6.4); J.day(0.8 * (1 - d) + 0.05); X.sun(322, lerp(80, 172, d), 15, now, 1 - ramp(s, 3.4, 4.4)); J.ridge(156, 40, { seed: 5 }); X.earth(154, '#332c3a', SAND, 0.5); front(96, 208, 150, 86, { lit: 0.85, dw: 36, dh: 60 }); J.mat(182, 250, 130); cloak(lerp(330, 182, k), lerp(238, 246, k), 60); glow(182, 236, 60, 0.45 * o, GOLD); one(lerp(382, 262, k) + 90 * ramp(s, 3.6, 6), 230, LAMP, 8, 1, now); one(64, 238, LAMP, 7, 1, now);
    },
    wage({ s, now }) {
      // 收工的傍晚，太阳还没碰到山，几块碎银已经送到三个雇工脚边
      const d = ramp(s, 0, 7.4); J.day(0.75 - 0.3 * d); X.sun(200, lerp(60, 104, d), 16, now, 1); J.ridge(152, 34, { c: '#2a3c4c', seed: 3 }); J.ground(150, '#33453a'); for (const x of [-90, -30, 30, 372, 430, 490]) sheaf(x, 196, 0.8); one(62, 232, LAMP, 8.6, 1, now); for (let n = 0; n < 3; n++) { const q = ramp(s, 0.6 + n * 0.8, 3 + n * 0.9), x = 226 + n * 60; silver(lerp(98, x + 24, q), lerp(238, 248, q) - Math.sin(Math.PI * q) * 16, 3, 1.15); one(x, 230, n === 1 ? GUEST : LAMP, 6.4, 1, now); }
    },
    own({ s, now }) {
      // 父亲和儿子各站各的地；写着罪名的陶片从父亲那边推过来，推到中间的界石就停住，退回去，只灭了左边那一点
      const a = ramp(s, 0.2, 1.6), b = ramp(s, 2.6, 4.6), o = ramp(s, 5, 6.6); dusk(now, 0.3, 146); for (const x of [100, 300]) { ell(x, 238, 62, 15); fill('#3f3848'); ink(PALE, 0.7, 1.1); } const w = lerp(lerp(30, 96, a), 44, b); at(100 + w * 0.95 - 10, 246, 0.04, () => { path([[-17, -9], [-6, -13], [14, -11], [19, 1], [9, 11], [-13, 9]]); g.closePath(); fill('#8a4438'); ink('255,190,160', 1, 1.3); for (let n = 0; n < 3; n++) seg(-10, -6 + n * 5, 10 - n * 3, -7 + n * 5, '40,16,16', 1, 1.8); }); M.marks((t) => [190 + t * 20, 206 + t * 60], 3, 1, 1.1); if (o < 0.6) one(100, 222, LAMP, 9.6, 1 - o, now); else M.gone(100, 222, 8, 1); one(300, 224, LAMP, 6.6, 1, now); glow(300, 224, 60, 0.4 * b, GOLD);
    },
    widow({ s, now }) {
      // 寡妇的屋里：一件外衣搭在横杆上；有人进了门，又退出去，衣服还在
      const k = Math.sin(Math.PI * cl(s / 4.6)); X.room(now, { door: 0 }); X.box(318, 104, 58, 106, '#0d1326', SAND, 1, 1.4); seg(312, 102, 382, 102, WOOD, 1, 6); one(lerp(372, 286, k), 226, LAMP, 8, 1 - 0.5 * ramp(s, 4, 6), now); for (const x of [60, 176]) seg(x, 214, x, 116, WOOD, 1, 4); seg(50, 116, 186, 116, WOOD, 1, 5); const D = () => { path([[78, 114], [158, 114], [160, 186], [150, 184], [140, 187], [118, 184], [98, 187], [84, 184], [76, 186]]); g.closePath(); }; at(Math.sin(now * 0.9) * 0.6, 0, 0, () => { D(); fill('#7a5a42'); ink('250,226,180', 1, 1.4); for (const v of [168, 175]) seg(77, v, 159, v, STRAW, 0.95, 2); for (const u of [92, 108, 128, 144]) seg(u, 120, u - 1, 182, '250,226,180', 0.4, 1); }); one(222, 238, LAMP, 7.6, 1, now); one(200, 248, LAMP, 4, 1, now);
    },
    egypt({ s, now }) {
      // 埃及的往事：一排排泥砖和暗红的监工；一道光落下来，众人从砖堆里走出去
      const k = ramp(s, 1.2, 7); J.day(0.35); X.earth(150, '#4a3a34', SAND, 0.6); X.pyramid(330, 151, 0.62); X.pyramid(254, 151, 0.4); for (const [x, y] of [[250, 196], [312, 202], [276, 230], [346, 232]]) X.stack(x, y, 3, 3, 15, 7.5); W.beam(110, 220, now, ramp(s, 0.6, 2.4), 60); one(384, 196, FOE, 7.6, 1, now); one(390, 246, FOE, 7, 1, now); for (let n = 0; n < 30; n++) { const t = cl(k * 1.3 - RND[n] * 0.3), x = lerp(236 + RND[n + 40] * 120, 0 + RND[n + 40] * 200, t), y = 212 + RND[n + 80] * 42; light(x, y, 4.4, LAMP, 1); } M.recall(s, now);
    },
    sheaf({ s, now }) {
      // 收割过的田，麦捆都拉走了，剩下一捆；主人往回走了两步又停住，寄居的人、孤儿和寡妇走过来
      const k = ramp(s, 2.4, 6.8), a = Math.sin(Math.PI * cl(s / 3.6)), m = 70 * ramp(s, 0, 5); field(now, { gy: 146, k: 0.6, c: '#5a4f34' }); for (let n = 0; n < 150; n++) { const x = -420 + RND[n] * 1240, y = 158 + RND[n + 160] * 100; seg(x, y, x + 1, y - 7, '222,186,110', 0.75, 1.4); } for (const [x, y] of [[52, 200], [22, 204], [38, 192]]) sheaf(x - m * 0.6, y, 0.7); one(lerp(82, 146, a) - 40 * ramp(s, 4, 6), 226, LAMP, 8, 1, now); glow(216, 200, 70, 0.4 * k, GOLD); sheaf(216, 238, 1.35); poor(310, 240, now, k, 170);
    },
    olive({ s, now }) {
      // 竿子敲几下，橄榄落一地；竿子放下，枝上剩的几颗亮着，留给走过来的几点光
      const h = s < 3 ? Math.sin(s * 5) : 0, d = ramp(s, 3, 4.2), k = ramp(s, 3.6, 6.8); field(now, { gy: 150, k: 0.55 }); J.olive(170, 236, 3.4, now); for (let n = 0; n < 30; n++) { const t = ramp(s, 0.2 + n * 0.08, 0.9 + n * 0.08), x = 122 + RND[n] * 98, y0 = 104 + RND[n + 30] * 48; if (n % 4 === 0) { glow(x, y0, 12, 0.8 * k, GOLD); ell(x, y0, 3.8, 4.8); fill('#c2d67a'); ink('244,250,200', 1, 1); continue; } ell(x, lerp(y0, 240 + RND[n + 60] * 14, t * t), 3.4, 4.2); fill('#7c9450'); ink('220,236,170', 1, 0.9); } seg(lerp(70, 40, d), lerp(236, 256, d), lerp(128 + h * 6, 150, d), lerp(112 + h * 6, 260, d), WOOD, 1, 3.6); one(44, 234, LAMP, 8, 1, now); poor(310, 236, now, k, 150);
    },
    glean({ s, now }) {
      // 摘过的葡萄架只剩几串；满筐往左边搬走，剩下的几串亮起来，几点光走到架子下
      const b = ramp(s, 0, 3.6), k = ramp(s, 2.6, 6.6); field(now, { gy: 146, k: 0.5 }); for (const x of [-120, 540]) M.trellis(x, 188, 1.6, now); for (const e of [96, 210, 330]) seg(e, 218, e, 128, WOOD, 1, 4.4); shape([[80, 130], [210, 116, 346, 130]]); ink('150,120,90', 1, 4); for (let n = 0; n < 22; n++) { const x = 86 + n * 12, y = 124 + Math.sin(n * 1.7) * 6 + Math.sin(now + n) * 0.7; ell(x, y, 12, 8.4, n); fill('#2c5244'); ink('168,206,178', 0.95, 1); } for (const [x, v] of [[140, 0], [262, 4], [306, 0]]) { glow(x, 160 + v, 26, 0.6 * k, GOLD); M.cluster(x, 138 + v, 0.5); } basket(lerp(92, -70, b), 252, 0.8, () => { for (let n = 0; n < 24; n++) { ell(-32 + (n % 8) * 9, -44 - Math.floor(n / 8) * 6, 5.4, 5.4); fill('#7f4c98'); ink('222,186,240', 1, 1); } }); one(lerp(146, 0, b), 236, LAMP, 8, 1, now); poor(240, 236, now, k, 190);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
