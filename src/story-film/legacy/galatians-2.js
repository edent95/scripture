// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《加拉太书》第 2 章的画面：耶路撒冷关起门来的会面；柱石们认了他；安提阿那张分开坐的饭桌；不再是我，而是基督。
// 光色照第 1 章：保罗 橙，矶法 淡紫，雅各 暖白，约翰 天蓝，巴拿巴 青，提多 草绿；外族来的众人 蓝白，犹太人 灰紫 JEW，溜进来的、敌对的 红，基督与上帝给的 金。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { BARN, CEPH, CLAY, FAIR, JAMES, JOHN, PAUL, RED, TITUS, WARM, galProps } from './galatians-1.js';

export const JEW = '206,196,226';
export const BEATS = [
  { at: '过了十四年', set: 'climb', dur: 8, p: {} },
  { at: '私下对那些有名望的人说', set: 'priv', dur: 7.5, p: {} },
  { at: '连他也没有被勉强受割礼', set: 'titus', dur: 7.5, p: {} },
  { at: '他们溜进来窥探', set: 'spy', dur: 8, p: {} },
  { at: '一刻也没有让步', set: 'firm', dur: 7.5, p: {} },
  { at: '上帝不看人的外表', set: 'level', dur: 8, p: {} },
  { at: '也在我身上做工', set: 'lands', dur: 8, p: {} },
  { at: '被看为柱石的人', set: 'pillars', dur: 8, p: {} },
  { at: '只要求我们记着穷人', set: 'poor', dur: 7.5, p: {} },
  { at: '和外族人一同吃饭', set: 'meal', dur: 7, p: {} },
  { at: '他就退缩', set: 'meal', dur: 7, p: { come: 1, gone: 1 } },
  { at: '连巴拿巴也被', set: 'meal', dur: 7, p: { come: 1, gone: 1, all: 1 } },
  { at: '当着众人对矶法说', set: 'meal', dur: 7.5, p: { come: 1, gone: 1, all: 1, say: 1 } },
  { at: '我们生来是犹太人', set: 'works', dur: 8, p: {} },
  { at: '所以连我们也信了', set: 'same', dur: 7.5, p: {} },
  { at: '那么基督是替罪', set: 'crack', dur: 7.5, p: {} },
  { at: '拆毁的东西重新建造', set: 'rebuild', dur: 8, p: {} },
  { at: '一同钉在十字架', set: 'cross', dur: 8, p: {} },
  { at: '而是基督活在我里面', set: 'lives', dur: 8, p: {} },
  { at: '我不废掉上帝的恩典', set: 'spring', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), meal: { come: 0, gone: 0, all: 0, say: 0 } };

// 饭桌边的座位：[x, y, 颜色（外族来的 = 蓝白，犹太人 = 灰紫）, 第几个走, 走到右边哪里]
const SEATS = [[44, 184, LAMP], [74, 180, JEW, 0, 300, 238], [104, 183, LAMP], [190, 182, LAMP], [220, 180, JEW, 1, 326, 248], [40, 240, JEW, 2, 356, 242], [72, 246, LAMP], [108, 241, LAMP], [146, 246, JEW, 3, 386, 238], [182, 241, LAMP], [214, 245, LAMP]];

const sets = (K0) => {
  const K = galProps(K0), { J, me, one, both, far, step, trail, smog, hamlet, cloth, g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, water, dawn, haze, ground, scene, fade, poly, box, lamp, loaf, bowl, table, people, glory, rays, road, flow, voyage, tileHouse, house, door, sack, cross, chain, scroll, temple } = K;
  return {
    climb({ s, now }) {
      sky(0.6); dawn(0.55); hills(190, L, R, 0.7); poly([[L, 360], [L, 262], [-40, 232], [70, 176], [140, 118], [330, 118], [400, 170], [520, 232], [R, 262], [R, 360]], '#1a2546', PALE, 0.8, 1.4); for (const [a, b, c] of [[60, 200, 90], [250, 160, 110], [30, 240, 70], [330, 220, 80], [180, 262, 90]]) seg(a, b, a + c, b + 4, PALE, 0.22, 0.9); J.jerusalem(236, 122, 0.52, now, { lit: 1 });
      const W = [[-60, 268], [90, 256], [240, 240], [330, 214], [250, 190], [150, 172], [170, 146], [236, 124]], f = (t) => { const m = cl(t) * (W.length - 1), i = Math.min(W.length - 2, Math.floor(m)), u = m - i; const P = (n) => W[Math.max(0, Math.min(W.length - 1, n))], c = (k) => { const [a, b, d, e] = [P(i - 1)[k], P(i)[k], P(i + 1)[k], P(i + 2)[k]]; return b + 0.5 * u * (d - a + u * (2 * a - 5 * b + 4 * d - e + u * (3 * (b - d) + e - a))); }; return [c(0), c(1)]; };
      { const P = [[L, 268]]; for (let n = 0; n <= 70; n++) P.push(f(n / 70)); path(P); ink('150,166,206', 0.8, 14); path(P); ink('58,66,104', 1, 11.5); } const k = cl(s / 7.4) * 0.92; [[0, PAUL, 9], [0.045, BARN, 7.4], [0.085, TITUS, 7]].forEach(([d, c, r], n) => { const [x, y] = f(Math.max(0, k + 0.08 - d)); one(x, y - 5 - step(now + n, k < 0.92), r, c, 1, 0.5); });
    },
    priv({ s, now }) {
      const H = 230, k = ramp(s, 0.2, 1.8), q = ramp(s, 1.6, 5); scene(H, 1, 0.4); [[-150, 90, 62], [-250, 80, 56], [560, 90, 62], [650, 80, 56]].forEach(([x, w, h]) => house(x, H, w, h, 0.5)); // 门关上，外面的人听不见；屋里他把自己传的一样一样说给他们听
      box(66, 70, 296, H - 70, '#241f33', CLAY, 1, 2); box(56, 60, 316, 11, '#4a3a34', CLAY, 1, 1.5); haze(214, 160, 150, 0.6, '244,176,96'); lamp(218, 116, 0.95, now); box(190, 116, 56, 5, '#5a4030', CLAY, 1, 1.1); door(62, H, 34, 92, { open: 1 - k, glow: 0.7 * (1 - k) });
      [[10, 240], [-12, 252], [30, 256], [-40, 242], [-70, 254]].forEach(([x, y]) => light(x, y, 5.4, LAMP, 0.8)); table(214, 206, 96, 22); J.rolled(200, 199, 0.8, 0.05); J.rolled(228, 199, 0.8, -0.05); one(120, 212, 9.5, PAUL, 1, 0.5); one(142, 226, 7.6, BARN); one(104, 230, 7.2, TITUS); [[296, 206, JAMES], [322, 220, CEPH], [292, 228, JOHN]].forEach(([x, y, c], n) => { haze(x, y, 60, 0.6 * q); one(x, y, 8.4, c, 1, 0.45); flow((t) => [lerp(130, x, t), lerp(206, y - 8, t) - Math.sin(Math.PI * t) * (52 - n * 8)], now, { n: 8, k: q, sp: 0.2, ph: n * 0.21 }); });
    },
    titus({ s, now }) {
      const H = 230, a = ramp(s, 0, 1.6), b = ramp(s, 3.2, 5.8); scene(H, 0.9, 0.5); J.colonnade(-420, 820, H, 128, 44, 0.8); haze(200, 190, 150, 0.35, '244,176,96'); const x = lerp(330, 206, a) + 116 * b; // 有人把割礼的刀和布推到他面前，又被推了回去
      table(x, 206, 92, 30); cloth(x, 201, 1); [[66, 0], [84, 20], [98, -4]].forEach(([d, e], n) => one(x + d, 214 + e + Math.sin(now * 4 + n) * 1.4 * (1 - b), 7, RED, 1, 0.5)); one(116, 208, 10, TITUS, 1, 0.55); haze(116, 208, 80, 0.6 * b); one(lerp(60, 148, ramp(s, 2.6, 4)), 230, 9.5, PAUL, 1, 0.5); one(74, 234, 7.6, BARN); people([[30, 246, 1], [12, 228, 2], [-24, 244, 3], [-60, 236, 1]], now, 0.8, 5.4);
    },
    spy({ s, now }) {
      const H = 230, k = cl((s - 0.2) / 6); scene(H, 0.5, 0.3); box(-10, 56, 420, H - 56, '#241f33', CLAY, 1, 2); box(-20, 46, 440, 11, '#4a3a34', CLAY, 1, 1.5); haze(270, 160, 150, 0.75); lamp(276, 118, 1, now); box(246, 118, 62, 5, '#5a4030', CLAY, 1, 1.1);
      // 屋里的人自由自在地走动；左边的门开了一条缝，红的人贴着墙根溜进来，手里拖着锁链
      [[236, 206], [262, 192], [292, 196], [318, 210], [300, 226], [256, 226], [342, 194]].forEach(([x, y], n) => light(x + Math.sin(now * 1.1 + n) * 7, y + Math.cos(now * 1.4 + n * 2) * 5, 6.6, WARM, 1)); door(22, H, 34, 96, { open: 0.8 }); smog(60, 214, 90, now, 0.5);
      [[0, 178], [0.12, 138], [0.24, 98], [0.36, 60]].forEach(([d, X], n) => { const q = ramp(k, d, d + 0.6), x = lerp(-60, X, q), y = 234 + (n % 2) * 10; if (n < 3) chain(x - 36, y + 9, x - 6, y + 4, 4, { w: 0.9, a: cl(q * 3) }); haze(x, y, 34, 0.5, RED); light(x, y, 6.4, RED, 1); });
    },
    firm({ s, now }) {
      const H = 232, hit = Math.max(0, Math.sin(now * 3.4)) ** 4 * 16 - 9, k = ramp(s, 0.2, 2.6), q = ramp(s, 3, 6.4); scene(H, 0.7, 0.5); // 红的人扛着木头撞门；门里的人一起顶住；门后面那条路通到加拉太，灯一直亮着
      for (const a of [104, 196]) { box(a - 22, 74, 44, H - 74, '#26335a', LAMP, 0.95, 1.5); for (let r = 1; r < 8; r++) seg(a - 22, 74 + r * 20, a + 22, 74 + r * 20, LAMP, 0.25, 0.8); } box(76, 62, 148, 14, '#2d3c6a', LAMP, 1, 1.4); box(126, 76, 48, H - 76, '#5a3d26', CLAY, 1, 1.8); for (let n = 1; n < 4; n++) seg(126 + n * 12, 78, 126 + n * 12, H - 2, CLAY, 0.6, 1); box(120, 146, 60, 11, '#7a5432', CLAY, 1, 1.5);
      const x = lerp(-70, 0, k) + hit; box(x + 10, 192, 112, 13, '#6a4a30', CLAY, 1, 1.4); for (const [d, y] of [[14, 180], [44, 218], [72, 180], [96, 216], [-10, 208]]) { haze(x + d, y, 34, 0.5, RED); light(x + d, y, 7, RED, 1); } if (hit > 4) for (let n = 0; n < 5; n++) seg(128 + n * 2, 180 + n * 7, 136 + n * 3, 176 + n * 9, FAIR, 0.7, 1.2);
      road((t) => [lerp(226, R, t), lerp(240, 226, t)], (t) => lerp(10, 7, t), { n: 30 }); one(198, 196, 10.5, PAUL, 1, 0.6); one(200, 222, 8.4, BARN); one(218, 182, 7.6, TITUS); hamlet(340, 218, 0.92, 0.3 + 0.7 * q); hamlet(500, 220, 0.9, 0.3 + 0.7 * q); flow((t) => [lerp(210, 330, t), 236 - t * 10], now, { n: 8, k: q, sp: 0.2 }); [[312, 240], [336, 248], [362, 240]].forEach(([a, b]) => both(a, b, 5.8, q));
    },
    level({ s, now }) {
      const H = 226, k = ramp(s, 2.2, 6); scene(H, 1, 0.5); haze(200, 16, 210, 0.9); rays(200, 34, 22, 48, now, 0.9); glory(200, 34, 14, now); [[112, 118, JAMES], [200, 62, CEPH], [288, 92, JOHN]].forEach(([x, h, c]) => { const q = lerp(h, 0, k); if (q > 3) { box(x - 26, H - q, 52, q, '#2b3a68', LAMP, 1, 1.5); for (let r = 1; r * 16 < q; r++) seg(x - 26, H - r * 16, x + 26, H - r * 16, LAMP, 0.3, 0.9); box(x - 32, H - q - 7, 64, 8, '#34457a', LAMP, 1, 1.3); } one(x, H - q - 17 + 28 * k, 9, c, 1, 0.5); });
      // 高台子慢慢沉下去，站在台上的和站在地上的一样高；光从上面落下来，一样多
      me(156, H + 14, 9, now); [[60, H + 12], [244, H + 14], [340, H + 12], [24, H + 26], [376, H + 24]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 1)); for (let n = 0; n < 9; n++) { const x = 24 + n * 44; flow((t) => [lerp(200 + (x - 200) * 0.2, x, t), lerp(52, H - 8, t)], now, { n: 4, k: ramp(s, 1, 6), sp: 0.16, ph: n * 0.11, a: 0.9 }); } far(now, 0.5);
    },
    lands({ s, now }) {
      sky(1); hills(172, L, 180, 1); const k = ramp(s, 0.4, 3.8); g.fillStyle = '#111a33'; g.fillRect(L, 172, 620, 200); water(1, 7, 0.04, 184); poly([[L, 360], [L, 190], [120, 186], [186, 200], [206, 230], [198, 360]], '#17223f', PALE, 0.8, 1.3); poly([[250, 360], [262, 226], [290, 202], [R, 196], [R, 360]], '#1b2749', PALE, 0.8, 1.3); haze(200, 20, 160, 0.9); rays(200, 34, 20, 42, now, 1); glory(200, 34, 13, now);
      hamlet(64, 200, 0.95, 0.2 + 0.8 * k, true); hamlet(-80, 200, 0.95, 0.4, true); temple(346, 206, 78, 58, 0.95); tileHouse(286, 214, 34, 26, 0.2 + 0.8 * k); tileHouse(404, 212, 36, 28, 0.2 + 0.8 * k); tileHouse(500, 210, 44, 32, 0.4); voyage(232, 206, 0.36, now);
      for (const [x, y, c, n] of [[96, 232, CEPH, 0], [316, 236, PAUL, 1]]) { flow((t) => [lerp(200, x, t) + Math.sin(Math.PI * t) * (n ? 26 : -26), lerp(48, y - 10, t)], now, { n: 11, k, sp: 0.2, ph: n * 0.04 }); haze(x, y, 70, 0.6 * k); one(x, y, 10, c, 1, 0.5); } [[40, 238], [66, 250], [20, 252], [130, 250], [284, 250], [348, 252], [376, 240], [400, 254]].forEach(([x, y]) => both(x, y, 5.6, ramp(s, 3.6, 6), 1)); // 同一个光，一份往山上的平顶村子，一份往海边有神庙的城
    },
    pillars({ s, now }) {
      const H = 224, k = ramp(s, 0.6, 3.6), q = ramp(s, 3.2, 5.6); scene(H, 1, 0.5); [[238, JAMES], [296, CEPH], [354, JOHN]].forEach(([x]) => { box(x - 21, H - 8, 42, 10, '#34457a', LAMP, 1, 1.3); poly([[x - 14, H - 8], [x - 12, 78], [x + 12, 78], [x + 14, H - 8]], '#2b3a68', LAMP, 1, 1.5); for (const d of [-6, 0, 6]) seg(x + d, H - 10, x + d * 0.9, 82, LAMP, 0.35, 0.8); box(x - 19, 66, 38, 12, '#34457a', LAMP, 1, 1.3); }); box(210, 54, 172, 12, '#2b3a68', LAMP, 1, 1.4);
      // 三根柱子前的三个人走出来，和他、巴拿巴碰在一处，中间亮成一片
      hamlet(20, H, 0.7, 0.6, false, 0.9); const W = [[238, JAMES, 226, 220], [296, CEPH, 220, 246], [354, JOHN, 248, 236]]; haze(196, 230, 130, 0.9 * q); W.forEach(([x, c, X, Y], n) => one(lerp(x, X, k), lerp(238, Y, k) - step(now + n, k > 0 && k < 1), 8.8, c, 1, 0.5)); me(lerp(20, 170, k), 226 - step(now, k < 1), 10, now); one(lerp(-14, 166, k), 250 - step(now + 1, k < 1), 8.4, BARN, 1, 0.5); rays(197, 234, 58, 84, now, q * 0.8); far(now, 0.5);
    },
    poor({ s, now }) {
      const H = 228, k = ramp(s, 0.2, 3.8), q = ramp(s, 3.8, 6); scene(H, 0.9, 0.5); haze(286, 196, 110, 0.8 * q, '244,176,96'); house(286, H, 116, 82, q); path([[318, 148], [312, 164], [320, 178], [314, 196]]); ink(PALE, 0.9, 1.6); poly([[232, 146], [250, 134], [262, 146]], '#0a1020', PALE, 0.7, 1); // 门里原来是黑的，空碗摆在门口；粮食和油送到，灯点起来了
      bowl(338, H + 14, 13, q > 0.3 ? '238,206,130' : null, q); [[258, 244], [286, 252], [312, 246]].forEach(([x, y]) => { light(x, y, 5.4, LAMP, 0.5 + 0.5 * q); }); const x = lerp(-60, 196, k); sack(x - 4, 256, 0.95); sack(x + 24, 254, 0.8); jar(x - 32, 256, 34, 1); loaf(x + 46, 254, 1.2); loaf(x + 48, 247, 1.1); me(x - 40, 212 - step(now, k < 1), 9.4, now); one(x + 48, 224 - step(now + 1, k < 1), 7.6, BARN); house(-120, H, 90, 64, 0.6); house(480, H, 90, 64, 0.6); K.palm(60, H, 62, 0.7);
    },
    meal({ s, now, p, B }) {
      const { come, gone, all, say } = p, first = !B.p.gone, sit = (n) => (first ? 1 - ramp(s, 0.2 + (n % 6) * 0.35, 1.8 + (n % 6) * 0.35) : 0); g.fillStyle = '#201c32'; g.fillRect(L, -400, R - L, 700); J.colonnade(-420, 820, 158, 150, 56, 0.95); g.fillStyle = '#1a1a34'; g.fillRect(L, 158, R - L, 300); seg(L, 158, R, 158, CLAY, 0.7, 1.4); for (let n = 1; n < 7; n++) seg(L, 158 + n * n * 3.4, R, 158 + n * n * 3.4, CLAY, 0.13, 0.8); haze(130, 200, 190, 0.7, '244,176,96'); haze(346, 210, 90, 0.4 * all, '244,176,96');
      const cx = 130; for (const e of [-96, 96]) box(cx + e - 4, 226, 8, 12, '#4a3426', CLAY, 1, 1.1); g.beginPath(); g.roundRect(cx - 112, 198, 224, 28, 5); fill('#5a4030'); ink(CLAY, 1, 1.8); seg(cx - 104, 206, cx + 104, 206, CLAY, 0.3, 0.8); lamp(134, 214, 0.85, now); for (const [x, y] of [[50, 212], [84, 216], [176, 214], [212, 217]]) loaf(x, y, 1.15); bowl(108, 219, 11, '170,120,80'); bowl(196, 220, 9, '120,150,90');
      // 右边另开的一张小桌
      fade(cl(come * 1.4), () => { for (const e of [306, 382]) box(e - 3, 224, 6, 10, '#4a3426', CLAY, 1, 1); g.beginPath(); g.roundRect(294, 204, 100, 20, 5); fill('#5a4030'); ink(CLAY, 1, 1.6); loaf(328, 216, 1); loaf(364, 216, 1); });
      const go = (k, x0, y0, x1, y1) => [lerp(x0, x1, k), lerp(y0, y1, k) + Math.sin(Math.PI * k) * 22]; SEATS.forEach(([x, y, c, o, X, Y], n) => { const k = o === undefined ? 0 : ease(cl(all * 1.7 - o * 0.2)), [a, b] = go(k, x, y, X ?? x, Y ?? y); if (o !== undefined && k > 0.5) ring(x, y, 5.5, JEW, 0.45, 1); light(a + (c === JEW ? -1 : 1) * 260 * sit(n), b + (y < 200 ? -10 : 14) * sit(n) + Math.sin(now * 1.1 + x) * 0.8, 6.6, c, 1); });
      { const [a, b] = go(ease(gone), 148, 180, 330, 190); if (gone > 0.4) ring(148, 180, 7.5, CEPH, 0.6 * gone, 1.2); one(a - 210 * sit(1), b, 9.6, CEPH, 1, 0.55); } { const [a, b] = go(ease(cl(all * 1.5 - 0.4)), 254, 226, 366, 192); if (all > 0.6) ring(254, 226, 7, BARN, 0.6, 1.2); one(a, b, 8.2, BARN, 1, 0.5); } [[372, 172], [398, 184], [350, 170]].forEach(([x, y], n) => one(lerp(470 + n * 16, x + 6, ease(come)), y, 7, JAMES, cl(come * 3), 0.4));
      const px = lerp(12, 274, ease(say)), py = lerp(258, 194, ease(say)) + Math.sin(Math.PI * say) * 34; haze(272, 196, 80, 0.5 * say); me(px, py, 10.4, now); if (say > 0.7) flow((t) => [lerp(284, 322, t), lerp(192, 190, t) - Math.sin(Math.PI * t) * 10], now, { n: 5, k: (say - 0.7) * 3.4, sp: 0.6, c: '255,206,160' });
      if (!B.p.gone) for (const [a, b] of [[74, 104], [148, 190], [220, 190]]) flow((t) => [lerp(a, b, t), 170 - Math.sin(Math.PI * t) * 14], now, { n: 3, k: ramp(s, 0.4, 2), sp: 0.35, r: 1.5, c: WARM });
    },
    works({ s, now }) {
      const H = 240, k = cl(s / 5.4), n = Math.floor(k * 9.99); scene(H, 1, 0.5); haze(200, 22, 180, 0.7); rays(200, 22, 20, 42, now, 0.9); glory(200, 22, 13, now); // 左边的人把刻着规矩的石板越垒越高，还是够不着；右边空着手的人，光自己来了
      for (let m = 0; m < 9; m++) { const q = ease(cl(k * 10 - m)); if (q <= 0) continue; const y = H - m * 14, x = 108 + (m % 2 ? 5 : -4) + (m > 6 ? (m - 6) * 3 * Math.sin(now * 1.6) : 0) - 40 * (1 - q), Y = y - 20 * (1 - q); box(x - 34, Y - 14, 68, 14, '#33416e', LAMP, q, 1.4); for (let w = 0; w < 6; w++) seg(x - 26 + w * 9, Y - 9, x - 22 + w * 9, Y - 5, LAMP, 0.5 * q, 1); }
      one(112, H - Math.min(9, n) * 14 - 9, 7.6, LAMP); [[56, 250], [80, 258], [150, 254]].forEach(([a, b], q) => light(a + Math.sin(now * 2 + q) * 5, b, 6, LAMP, 1)); const q = ramp(s, 1, 4.4); flow((t) => [lerp(212, 296, t) + Math.sin(t * 7) * 8, lerp(38, 220, t)], now, { n: 16, k: q, sp: 0.2 }); [[296, 232], [324, 246], [270, 248], [344, 232]].forEach(([a, b], m) => both(a, b, 7.4, ramp(s, 3.4 + m * 0.4, 5 + m * 0.4))); far(now, 0.5);
    },
    same({ s, now }) {
      const H = 216, k = ramp(s, 0.4, 4.6), q = ramp(s, 3.6, 6); scene(H, 1, 0.6); haze(200, 150, 200, 0.6 + 0.4 * q); rays(200, 146, 26, 58, now, 0.6 + 0.4 * q); glory(200, 146, 17, now); hamlet(40, H, 0.9, 0.8, true); tileHouse(338, H, 46, 34, 0.8); tileHouse(384, H + 2, 48, 36, 0.8); hamlet(-110, H, 0.9, 0.7, true); tileHouse(500, H, 52, 38, 0.8); road((t) => [lerp(L, 200, t), lerp(262, 244, t)], () => 12, { n: 34 }); road((t) => [lerp(R, 200, t), lerp(262, 244, t)], () => 12, { n: 34 }); // 从平顶屋来的、从瓦顶屋来的，走到同一个光底下，亮成一样的颜色
      [[-10, 140, 236, JEW], [-34, 164, 250, JEW], [-60, 176, 232, JEW], [-84, 150, 256, JEW], [410, 262, 236, LAMP], [436, 238, 250, LAMP], [458, 224, 232, LAMP], [484, 252, 256, LAMP]].forEach(([x0, x1, y, c], n) => { const x = lerp(x0 + (x0 < 200 ? 60 : -60), x1, k); haze(x, y, 34, 0.5 * q); light(x, y - step(now + n, k < 1), 6.6, c, 1 - q); light(x, y, 7, WARM, q); });
    },
    crack({ s, now }) {
      const H = 228, k = ramp(s, 0.4, 4.4); g.fillStyle = '#15182e'; g.fillRect(L, -400, R - L, 700); const X = lerp(-20, 200, k); haze(X, 128, lerp(120, 230, k), 0.95); // 光走进一间黑屋子，墙上的裂缝和污迹全照出来了；不是光把墙弄脏的
      const see = (x, y) => cl(1.15 - Math.hypot(x - X, y - 128) / 210); for (let r = 0; r < 12; r++) { const y = H - r * 24; for (let c = 0; c < 24; c++) { const x = L + c * 54 + (r % 2) * 27; seg(x, y, x, y - 24, CLAY, 0.05 + 0.2 * see(x, y), 0.9); seg(x, y, x + 54, y, CLAY, 0.05 + 0.2 * see(x + 27, y), 0.9); } }
      for (const P of [[[60, 40], [72, 66], [62, 88], [80, 118], [74, 150]], [[72, 66], [92, 78], [100, 98]], [[318, 60], [304, 88], [316, 112], [298, 146], [306, 180]], [[304, 88], [284, 98]], [[150, 226], [160, 200], [148, 180]], [[250, 20], [240, 44], [254, 62]]]) { path(P); ink('8,8,18', see(...P[1]), 4.6); path(P.map(([a, b]) => [a + 1.6, b])); ink(CLAY, see(...P[1]) * 0.8, 1); }
      g.fillStyle = '#10122a'; g.fillRect(L, H, R - L, 400); seg(L, H, R, H, CLAY, 0.5, 1.2); [[126, 244], [160, 254], [236, 246], [272, 256], [316, 246]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 0.4 + 0.6 * see(x, 200))); rays(X, 128, 24, 48, now, 1); glory(X, 128, 16, now);
    },
    rebuild({ s, now }) {
      const H = 234, k = cl((s - 0.3) / 6.4); scene(H, 0.9, 0.5); const S = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 2; c++) S.push([200 + (c - 0.5) * 38 + (r % 2 ? 10 : -10), H + 10 - r * 21]); haze(200, 180, 110, 0.5 * k, RED); // 拆掉了的墙，他要是再一块块垒回去，墙就红了，两边的人又看不见彼此
      S.forEach(([x, y], n) => { const q = ease(cl(k * 13 - n)), x0 = 120 + ((n * 47) % 170), y0 = 258 + (n % 3) * 8, X = lerp(x0, x, q), Y = lerp(y0, y, q) - Math.sin(Math.PI * q) * 40; at(X, Y, (1 - q) * (n % 2 ? 0.5 : -0.4), () => { const j = (n * 3) % 5; poly([[-20, -3], [-18, -16 - (j % 3)], [-8 + j, -22], [12, -21 + (j % 2) * 2], [20, -13], [18, 0], [-6, 1]], '#38446c', q > 0.9 ? '236,150,130' : LAMP, 1, 1.5); path([[-10, -15], [-4 + j, -11], [2, -13]]); ink(PALE, 0.5, 0.9); }); });
      [[60, 236], [88, 248], [40, 252], [112, 236]].forEach(([x, y]) => light(x + 16 * (1 - k), y, 6.6, JEW, 1)); [[300, 236], [328, 248], [352, 234], [282, 252]].forEach(([x, y]) => light(x - 16 * (1 - k), y, 6.6, LAMP, 1)); me(142 + Math.sin(now * 3) * 4, 214, 10, now);
    },
    cross({ s, now }) {
      const H = 236, k = ramp(s, 0.2, 3), o = ramp(s, 3.2, 5), b = ramp(s, 5, 7.2); sky(0.8); hills(H - 20, L, R, 0.6); poly([[L, 360], [L, 250], [90, 240], [170, 214], [250, 214], [330, 240], [R, 252], [R, 360]], '#1a2546', PALE, 0.8, 1.4); cross(212, 216, 150, { lit: 0.35 + 0.6 * b, now }); // 他走到十字架底下，自己的光熄成一个空圈；圈里亮起另一点金光
      const f = (t) => [lerp(16, 168, t), lerp(262, 236, t)], [x, y] = f(k); trail(f, k, PAUL, 14); me(x, y - step(now, k > 0 && k < 1), 10, now, 1 - o); ring(x, y, 11, PAUL, o, 2); if (b > 0) light(x, y, 10.5 * b, GOLD, b); haze(x, y, 60, 0.7 * b); flow((t) => [lerp(212, x + 6, t), lerp(118, y - 8, t) - Math.sin(Math.PI * t) * 12], now, { n: 8, k: ramp(s, 4.4, 6), sp: 0.26 });
    },
    lives({ s, now }) {
      sky(1); hills(180, L, R, 0.8); ground(182, 0.4); const f = (t) => [lerp(-20, 420, t), lerp(262, 206, t) + Math.sin(t * 7) * 6], k = lerp(0.16, 0.66, cl(s / 7)), g0 = ramp(s, 0.6, 4.6), [x, y] = f(k); road(f, (t) => lerp(16, 8, t), { n: 28 }); road((t) => [lerp(L, -20, t), 262], () => 16, { n: 18 }); road((t) => [lerp(420, R, t), 209], () => 8, { n: 22 }); cross(48, 184, 60, { lit: 0.7, now }); // 走路的还是他，里面亮着的是另一个光；走到哪一家，哪一家就亮
      [[150, 194, 0.8, 0.3], [262, 186, 0.75, 0.5], [366, 184, 0.7, 0.62], [520, 190, 0.8, 1]].forEach(([a, b, z, t]) => hamlet(a, b, z, 0.05 + 0.95 * ramp(k, t - 0.05, t + 0.03))); trail(f, k, GOLD, 40, 0.7); const Y = y - 14 - step(now, s < 7); haze(x, Y, lerp(60, 150, g0), 0.9 * g0); haze(x, Y, 80, 0.5, PAUL); light(x, Y, 15, PAUL, 1); light(x, Y, lerp(1, 11.5, g0), GOLD, g0); rays(x, Y, 21, 34, now, g0);
    },
    spring({ s, now }) {
      const H = 210, k = ramp(s, 1.6, 4.4), q = ramp(s, 3, 7.2); sky(1); hills(H - 24, L, R, 0.7); poly([[L, 360], [L, 230], [60, 214], [120, 186], [206, 186], [262, 214], [R, 226], [R, 360]], '#1a2546', PALE, 0.8, 1.4); cross(150, 188, 118, { lit: 0.5 + 0.5 * q, now }); // 一块刻满字的石板压着泉眼；他不让它盖住，把它推开，泉水就流到每一个人脚边
      const f = (t) => [lerp(196, 360, t) + Math.sin(t * 6) * 18, lerp(204, 312, t)], A = [], C = []; for (let n = 0; n <= 20; n++) { const t = (n / 20) * q, [x, y] = f(t), w = lerp(8, 42, t); A.push([x - w, y]); C.push([x + w, y]); } if (q > 0.02) { haze(250, 240, 150, 0.7 * q); path([...A, ...C.reverse()]); g.closePath(); fill('rgba(214,168,84,0.95)'); ink(FAIR, 0.8, 1.3); for (const e of [-0.6, 0, 0.6]) flow((t) => { const [x, y] = f(t); return [x + e * lerp(8, 42, t), y]; }, now, { n: 7, k: q, sp: 0.3, ph: e + 1, c: '255,248,224' }); } g.beginPath(); g.ellipse(196, 203, 17, 7, 0, 0, TAU); fill(q > 0.05 ? '#d8aa58' : '#070b18'); ink(FAIR, 0.9, 1.3); if (q > 0) haze(196, 200, 50, 0.9 * q);
      const x = lerp(196, 108, k); at(x, 206, lerp(0, -0.14, k), () => { box(-36, -13, 72, 18, '#3a4672', LAMP, 1, 1.6); for (let n = 0; n < 7; n++) seg(-28 + n * 9, -8, -25 + n * 9, -3, LAMP, 0.7, 1.1); }); me(x + 50, 200 - step(now, k > 0 && k < 1), 9.6, now); [[266, 236], [300, 226], [338, 236], [372, 250], [262, 262]].forEach(([a, b], n) => both(a + (n < 4 ? 14 : -14), b, 6.6, ramp(q, 0.3 + n * 0.12, 0.6 + n * 0.1)));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
