// 《申命记》第 20 章故事版的画面：上阵之前谁可以回家，先讲和，围城，那地上各族的城，果树不可砍。
// 光色照第 1、12、16 章：百姓 蓝白，祭司 米白，官长、将领 大一点、带一圈，敌人 暗红，聘定的妻子 淡粉。死 = 光灭了只剩一圈，不画伤、不画血。
import { GOLD, L, LAMP, PALE, R, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, LEAF, PRIEST, SAND, WOOD, lawland } from './deuteronomy-12.js';
import { ROSE } from './deuteronomy-16.js';

const RND = (() => { const r = seeded(2003); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '看见敌人有马、有战车', set: 'chariots', dur: 7.5, p: {} },
  { at: '快要上阵的时候，祭司', set: 'priest', dur: 7.5, p: {} },
  { at: '官长接着问众人', set: 'house', dur: 7, p: {} },
  { at: '种了葡萄园', set: 'vine', dur: 7, p: {} },
  { at: '谁聘定了妻子', set: 'bride', dur: 7, p: {} },
  { at: '还有，「谁害怕', set: 'fear', dur: 7.5, p: {} },
  { at: '这些都说完了', set: 'lead', dur: 7, p: {} },
  { at: '走近一座城，要攻打它', set: 'offer', dur: 7.5, p: {} },
  { at: '它要是答应', set: 'open', dur: 7.5, p: {} },
  { at: '它要是不肯', set: 'siege', dur: 7.5, p: {} },
  { at: '城破以后', set: 'taken', dur: 8, p: {} },
  { at: '至于赐给他们的那地上', set: 'six', dur: 8, p: {} },
  { at: '围一座城围了很多天', set: 'fruit', dur: 8, p: {} },
  { at: '只有不结果子的树', set: 'works', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, seg } = K, W = lawland(K), { M, J, O, S, F, bend, fade, field, glow, hands, one, quad, shape } = W;
  const spears = (x, y, n, w) => { for (let i = 0; i < n; i++) { const X = x + (i - (n - 1) / 2) * w; seg(X, y, X + 3, y - 38, WOOD, 1, 1.8); shape([[X + 1, y - 37], [X + 4, y - 47], [X + 6, y - 37]]); g.closePath(); fill('#c8cce0'); } };
  /** 队伍：一排排蓝白光站在左边 */
  const ranks = (now, a = 1, skip = -1) => { for (let n = 0; n < 24; n++) if (n !== skip) one(16 + (n % 8) * 20 + (n > 7 && n < 16 ? 9 : 0), 214 + Math.floor(n / 8) * 17, LAMP, 4.6, a, now); };
  /** 官长问话，一点光离开队伍 */
  const asks = (s, now) => { ranks(now, 0.8, 7); M.elder(186, 196, 1, 7.4); M.words(180, 198, 60, 212, now, '236,226,200', ramp(s, 0.2, 1) * (1 - ramp(s, 2.4, 3.2)), 9, 8); };
  return {
    chariots({ s, now }) {
      // 对面一长排马拉的战车和枪；这边小小一群，暗暗的，后面一道火光的柱子立起来，他们站稳了，亮了
      const k = ramp(s, 1.6, 5.6), a = ramp(s, 0, 2.6); field(now, { gy: 150, k: 0.32 }); for (let n = 0; n < 6; n++) { const x = lerp(520, 236 + (n % 3) * 72, a) + (n > 2 ? 20 : 0), y = n > 2 ? 238 : 198, z = n > 2 ? 0.62 : 0.5; at(x, y, 0, () => { g.scale(-1, 1); J.chariot(0, 0, z, now, { run: a < 1 ? 1 : 0 }); }); one(x + 12 * z, y - 34 * z, FOE, 5.4, 1, now); } spears(lerp(620, 330, a), 184, 9, 14); M.X.pillar(48, 196, 150, 34, now, 0.9, k); glow(54, 180, 120, 0.6 * k, GOLD); for (let n = 0; n < 12; n++) { const sh = (1 - k) * Math.sin(now * 14 + n * 3) * 1.6; one(24 + (n % 4) * 24 + sh, 216 + Math.floor(n / 4) * 16, LAMP, 5, lerp(0.45, 1, k), now); }
    },
    priest({ s, now }) {
      // 祭司从队伍里走到前头，话一串串送进一排排光里；先前抖着的光一排一排稳下来
      const p = ramp(s, 0, 1.8), k = ramp(s, 1.8, 6.4); J.day(0.3); J.ridge(142, 46, { seed: 5 }); M.earth(144, '#3a3a38', SAND, 0.4); O.rock(200, 196, 84, 26, '#4a4660'); const x = lerp(120, 200, p), y = lerp(236, 162, p); for (let n = 0; n < 30; n++) { const c = n % 10, r = Math.floor(n / 10), q = ramp(k * 3.4, r, r + 0.9), sh = (1 - q) * Math.sin(now * 15 + n * 2.3) * 2.4; one(30 + c * 38 + (r % 2) * 12 + sh, 216 + r * 18, LAMP, 5, lerp(0.42, 1, q), now); } for (let n = 0; n < 9; n++) M.words(200, 166, 40 + n * 40, 212, now, '255,236,190', k > 0 ? Math.min(1, k * 4) * 0.9 : 0, 8, 6); one(x, y, PRIEST, 9, 1, now); glow(x, y, 60, 0.5, GOLD);
    },
    house({ s, now }) {
      // 队伍里一点光离开，走到坡上一座刚盖好的房子；门开了，灯亮起来
      const k = ramp(s, 1.6, 5), z = ramp(s, 4.8, 6.4); field(now, { gy: 146, k: 0.42 }); asks(s, now); glow(322, 184, 110, 0.6 * z, GOLD); O.home(322, 206, 1.3, { lit: 0.08 + 0.92 * z }); for (let n = 0; n < 5; n++) S.stone(382 + (n % 3) * 11, 212 - Math.floor(n / 3) * 8, 7, n); quad([[256, 214], [258, 209], [290, 209], [292, 214]], '#7a5a38', WOOD, 1, 1); const P = bend([[156, 214], [210, 240], [280, 240], [322, 212]]), [x, y] = P(k); M.prints(P, k, LAMP, 0.8, 0.08); one(x, y, LAMP, 6, 1, now);
    },
    vine({ s, now }) {
      // 又一点光离开，走进自己的葡萄园；架上一串串葡萄变紫、熟了
      const k = ramp(s, 1.4, 4.6), z = ramp(s, 3.6, 6.4); field(now, { gy: 146, k: 0.45 }); asks(s, now); glow(316, 190, 110, 0.45 * z, GOLD); for (let n = 0; n < 3; n++) F.vine(256 + n * 58, 214, 1.05, now, z); F.vine(300, 254, 1.05, now, z); F.vine(366, 254, 1.05, now, z); const P = bend([[156, 214], [200, 244], [240, 240], [330, 232]]), [x, y] = P(k); M.prints(P, k, LAMP, 0.8, 0.08); one(x, y, LAMP, 6, 1, now);
    },
    bride({ s, now }) {
      // 又一点光离开；远处一扇亮着的门前，一点淡粉的光等着，两点光走到一起
      const k = ramp(s, 1.4, 5), z = ramp(s, 4.8, 6.4); field(now, { gy: 146, k: 0.42 }); asks(s, now); O.home(352, 200, 1.05, { lit: 1 }); glow(318, 214, 90, 0.35 + 0.5 * z, GOLD); O.basket(384, 222, 0.8, '#c8a45c'); J.jar(294, 206, 26); const P = bend([[156, 214], [210, 242], [270, 236], [318, 224]]), [x, y] = P(k); M.prints(P, k, LAMP, 0.8, 0.08); one(x, y, LAMP, 6.4, 1, now); one(lerp(352, 334, z), lerp(206, 222, z), ROSE, 6.4, 1, now);
    },
    fear({ s, now }) {
      // 一点光抖着，越来越暗，旁边几点也跟着暗下来；他转身走了，留下的一点点又亮起来
      const d = ramp(s, 0, 2.4), k = ramp(s, 3, 6.4), b = ramp(s, 3.8, 6.6); J.day(0.2); J.ridge(142, 46, { seed: 8 }); M.earth(144, '#363840', SAND, 0.4); spears(74, 198, 10, 15); for (let n = 0; n < 28; n++) { const c = n % 7, r = Math.floor(n / 7), x = 150 + c * 28 + (r % 2) * 12, y = 200 + r * 17; if (n === 10) continue; const near = Math.max(0, 1 - Math.hypot(c - 3.4, (r - 1) * 1.2) / 2.7), a = 1 - 0.7 * near * d * (1 - b); one(x + near * (1 - b) * d * Math.sin(now * 15 + n) * 1.4, y, LAMP, 5, a, now); } const x = lerp(246, 392, k), y = lerp(217, 246, Math.sin(k * 1.57)); one(x + Math.sin(now * 17) * 2.2, y, LAMP, 5.6, 0.42, now); if (k > 0) M.prints((t) => [lerp(252, x - 10, t), lerp(219, y + 8, t)], 1, LAMP, 0.6, 0.12); O.home(404, 200, 0.6, { lit: 0.7 }); M.elder(120, 232, 1, 7);
    },
    lead({ s, now }) {
      // 三个带圈的光从人群里走到最前面，各自的队伍跟在后面排好，一起往前走
      const p = ramp(s, 0, 2.4), k = ramp(s, 2.8, 6.8); field(now, { gy: 142, k: 0.36 }); for (let u = 0; u < 3; u++) { const y = 176 + u * 34; for (let n = 0; n < 12; n++) { const x0 = 60 + RND[n + u * 12] * 130, y0 = 180 + RND[n + u * 12 + 50] * 70, x1 = 30 + (n % 6) * 20, y1 = y + (n > 5 ? 9 : -3); one(lerp(x0, x1, p) + k * 130, lerp(y0, y1, p), LAMP, 4.6, 1, now); } const X = lerp(110, 168, p) + k * 118 + [0, 34, 8][u] * p; M.elder(X, lerp(214, y + 3, p), 1, 7.6); fade(p, () => { seg(X + 16, y + 12, X + 16, y - 34, WOOD, 1, 2.4); quad([[X + 16, y - 33], [X + 17, y - 18], [X + 38 + Math.sin(now * 3 + u) * 2, y - 19], [X + 38 + Math.sin(now * 3 + u) * 2, y - 32]], ['#7a3a42', '#3a5a82', '#7a6a34'][u], PALE, 0.8, 1.1); }); }
    },
    offer({ s, now }) {
      // 大队停在远处，枪都插在地上；只有一点光，不带兵器，走到城门前，把话一句句送上城墙
      const k = ramp(s, 0.2, 3.4), q = ramp(s, 3.4, 4.8); field(now, { gy: 146, k: 0.36 }); J.tell(290, 204, 0.84, now, { lit: 0.6, open: 0 }); spears(46, 220, 7, 16); M.mass(46, 236, 60, 12, 20, { r: 4.4, seed: 2, now }); const x = lerp(104, 222, k); M.prints((t) => [lerp(104, x - 8, t), 244], k, LAMP, 0.8, 0.1); glow(x, 230, 60, 0.4, GOLD); one(x, 230, LAMP, 7.4, 1, now); for (const e of [-1, 0, 1]) M.words(x + 6, 226, 290 + e * 34, 146, now, '255,236,190', q, 11, 6); hands([[260, 142, 5, FOE], [290, 140, 5.4, FOE], [320, 142, 5, FOE]], now);
    },
    open({ s, now }) {
      // 城门打开，城里的人走出来，背水、搬石头，一队队从军营和城之间走过；墙没有倒，灯还亮着
      const o = ramp(s, 0, 2), k = ramp(s, 1.6, 6.8); field(now, { gy: 146, k: 0.42 }); J.tell(290, 202, 0.84, now, { lit: 1, open: o }); W.cairn(52, 238, 0.7, Math.floor(3 + 12 * k), 1); const P = bend([[290, 208], [244, 232], [170, 228], [92, 236]]); for (let n = 0; n < 5; n++) { const t = k * 1.7 - n * 0.17; if (t <= 0) continue; const [x, y] = P(Math.min(0.97 - n * 0.2, t)); one(x, y + 2, '226,176,150', 5.2, 1, now); n % 2 ? S.stone(x + 16, y + 4, 8, n) : J.jar(x + 16, y + 7, 18); } hands([[30, 250, 6], [118, 254, 6], [200, 256, 5]], now); for (const [x, y] of [[-60, 214], [4, 200]]) M.longTent(x, y, 0.5, 0.7);
    },
    siege({ s, now }) {
      // 城门关得紧紧的；帐棚和火一处处围上来，绕城一圈，路都断了
      const k = ramp(s, 0.4, 6.4); J.day(0.12); J.ridge(140, 46, { seed: 7 }); M.earth(142, '#33323a', SAND, 0.4); J.tell(200, 200, 1.05, now, { lit: 0.7, open: 0 }); hands([[150, 122, 5, FOE], [200, 118, 5.4, FOE], [250, 122, 5, FOE]], now); [[10, 190], [390, 190], [26, 224], [374, 224], [84, 250], [316, 250], [160, 260], [240, 260], [-70, 216], [470, 216]].forEach(([x, y], n) => { const a = ramp(k * 10, n, n + 1); if (a <= 0) return; fade(a, () => M.longTent(x, y, 0.5, 0.8)); if (n % 2 === 0) fade(a, () => S.torch(x + 30, y + 2, 0.6, now)); hands([[x - 24, y + 4, 4.6 * a + 0.01], [x + 18, y + 7, 4.2 * a + 0.01]], now); });
    },
    taken({ s, now }) {
      // 城门破开，暗红的光一点点灭了，剩下一圈圈；另一些小光、牛羊、一袋袋东西从门里被领出来
      const o = ramp(s, 0, 1.4), z = ramp(s, 1.4, 5), k = ramp(s, 3.4, 7.4); field(now, { gy: 146, k: 0.26 }); J.tell(130, 204, 1.05, now, { lit: 1 - 0.8 * z, open: o }); for (let n = 0; n < 14; n++) { const x = 24 + (n % 7) * 26 + (n > 6 ? 12 : 0), y = 226 + (n > 6 ? 18 : 0), a = ramp(z * 14, n, n + 1); if (a < 1) one(x, y, FOE, 5.4, 1 - a, now); if (a > 0) M.gone(x, y, 5.4, a); } const P = bend([[132, 206], [210, 212], [290, 226], [380, 236]]); for (let n = 0; n < 9; n++) { const t = Math.min(0.97 - n * 0.085, k * 1.4 - n * 0.09); if (t <= 0.02) continue; const [x, y] = P(t); n % 4 === 1 ? S.beast('sheep', x, y + 4, 0.55, k < 1 ? now * 5 : 0) : n % 4 === 3 ? J.sack(x, y + 4, 0.6) : one(x, y - 4, n % 4 === 0 ? ROSE : LAMP, n % 4 === 0 ? 5.4 : 3.8, 1, now); } hands([[392, 214, 6], [388, 254, 6]], now);
    },
    six({ s, now }) {
      // 从高处看：六族的六座城，原来都亮着，一座接一座灯灭了，城外的光成了圈，再没有一点亮
      const k = ramp(s, 1.2, 7) * 6; J.day(0.08); M.earth(-60, '#24303a', PALE, 0); for (let n = 0; n < 26; n++) { const x = L + RND[n] * (R - L), y = 10 + RND[n + 40] * 256; shape([[x - 16, y], [x - 7, y - 13, x, y - 14], [x + 7, y - 13, x + 16, y]]); ink(LEAF, 0.3, 1.1); } [[70, 82], [200, 66], [330, 84], [66, 196], [200, 184], [334, 198]].forEach(([x, y], n) => { const a = ramp(k, n, n + 0.9); if (a < 1) glow(x, y - 16, 70, 0.4 * (1 - a), '255,190,120'); J.tell(x, y, 0.42, now, { lit: 1 - a }); for (let m = 0; m < 7; m++) { const X = x - 42 + m * 14, Y = y + 16 + (m % 2) * 9; if (a < 1) one(X, Y, FOE, 4.2, 1 - a, now); if (a > 0) M.gone(X, Y, 4.2, a); } });
    },
    fruit({ s, now }) {
      // 城外一片果树；斧头举起来，又放下，靠在石头上；有人伸手摘果子，放进篮子，树都还站着
      const k = ramp(s, 1.4, 3.6), q = ramp(s, 3.4, 7); field(now, { gy: 146, k: 0.45 }); J.tell(330, 182, 0.62, now, { lit: 0.5 }); for (const [x, y, z] of [[-60, 220, 1], [120, 218, 1.15], [222, 208, 0.95]]) F.olive(x, y, z, now, 1); F.olive(30, 236, 1.05, now, 1); glow(150, 200, 130, 0.4 * k, GOLD); W.level(292, 246, 60, 1); const X = lerp(172, 270, k), Y = lerp(218, 240, k), r = lerp(-0.7, 1.25, k); at(X, Y, r, () => { seg(0, 0, 0, -58, '50,34,24', 1, 6.4); seg(0, 0, 0, -58, WOOD, 1, 4.2); at(0, -52, 0, () => { shape([[-8, -6], [7, -6], [16, -9, 24, -13], [28, 0, 24, 13], [16, 8, 7, 6], [-8, 6]]); g.closePath(); fill('#6c7286'); ink('226,232,250', 1, 1.3); }); }); one(lerp(156, 176, k), 230, LAMP, 6.6, 1, now); O.basket(150, 252, 1.1, '#171522'); for (let n = 0; n < 9; n++) { const p = ramp(q * 9, n, n + 1); if (p > 0) { ell(lerp(96 + (n % 5) * 13, 141 + (n % 5) * 5, p), lerp(170 + (n % 3) * 8, 238 - Math.floor(n / 5) * 4, p), 3.2, 3.8); fill('#5a4a7a'); ink('200,190,236', 0.9, 0.9); } } hands([[116, 238, 5]], now);
    },
    works({ s, now }) {
      // 两棵不结果的树倒下，变成一根根木头，靠着城墙搭起一道木土斜坡和木栅
      const a = ramp(s, 0.4, 2.4), k = ramp(s, 2.4, 6.8); field(now, { gy: 146, k: 0.34 }); J.tell(308, 208, 1.05, now, { lit: 0.6, open: 0 }); for (const [x, y, d] of [[34, 226, 0], [92, 214, 0.4]]) { const f = ramp(a, d, d + 0.6); if (f < 1) at(x, y, f * 1.4, () => { g.globalAlpha *= 1 - ramp(f, 0.75, 1); J.oak(0, 0, 0.9, now); }); shape([[x - 9, y], [x - 7, y - 11], [x + 7, y - 13], [x + 9, y]]); if (f > 0) { g.closePath(); fill('#8a6238'); ink(WOOD, 1, 1.2); } } F.olive(-60, 236, 1, now, 1); if (a >= 1) for (let n = 0; n < Math.floor(9 * (1 - k)); n++) { quad([[30 + (n % 5) * 3, 246 - (n % 3) * 7], [30 + (n % 5) * 3, 240 - (n % 3) * 7], [104 + (n % 5) * 3, 240 - (n % 3) * 7], [104 + (n % 5) * 3, 246 - (n % 3) * 7]], '#7a5430', WOOD, 1, 1); } if (k > 0) { const P = bend([[70, 250], [130, 214], [190, 172], [228, 148]]), T1 = [], q = 0.06 + 0.94 * k; for (let i = 0; i <= 14; i++) T1.push(P((i / 14) * q)); const e = T1[14]; shape([...T1, [e[0] + 16, e[1] + 2], [e[0] + 34, 250]]); g.closePath(); fill('#5a4636'); ink(SAND, 1, 1.3); for (let r = 0; r < 26; r++) { const u = RND[r + 200] * q, [x, y] = P(u); S.stone(x + RND[r + 280] * 20, lerp(y + 8, 246, RND[r + 240]), 3.4, r); } for (let n = 0; n < Math.floor(13 * k); n++) { const [x, y] = P(((n + 0.5) / 13) * q); seg(x - 9, y + 7, x + 8, y - 4, '50,34,24', 1, 5); seg(x - 9, y + 7, x + 8, y - 4, WOOD, 1, 3); } } hands([[40, 218, 6], [58, 226, 5], [lerp(96, 200, k), lerp(230, 156, k), 5.6]], now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
