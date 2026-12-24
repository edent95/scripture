// 《撒母耳记下》第 5 章故事版的画面：大卫作全以色列的王，取了耶路撒冷，两次打败非利士人。
// 光：大卫 = 金加窄金额带，以色列各支派与大卫的人 = 蓝白，耶布斯人 = 灰绿，推罗来的使者和工匠 = 海蓝，妻子们 = 淡粉，非利士人 = 红，扫罗 = 紫（只在回忆里）。
// 上帝不画样子，只有从上面来的金光；树梢上的脚步声画成一步一步走过树顶的金光。耶路撒冷用第 1 章的 zion：窄山脊上的小城，不是后代的圣殿和城楼。
import { GOLD, L, LAMP, PALE, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, FOE, SAUL, WOMEN, kingdom } from './2samuel-1.js';

const JEBUS = '164,188,150', TYRE = '110,176,226';
const RND = (() => { const r = seeded(20505); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '以色列各支派都来到希伯仑', set: 'tribes', dur: 7, p: {} },
  { at: '你要牧养我的子民以色列', set: 'shepherd', dur: 7.5, p: {} },
  { at: '在耶和华面前和他们立约', set: 'anoint', dur: 7.5, p: {} },
  { at: '作王四十年', set: 'forty', dur: 7.5, p: {} },
  { at: '去攻打住在那里的耶布斯人', set: 'jebus', dur: 7, p: {} },
  { at: '你就进不了这里', set: 'taunt', dur: 7, p: {} },
  { at: '大卫却攻占了锡安', set: 'captured', dur: 7, p: {} },
  { at: '就要碰到那水道', set: 'shaft', dur: 8, p: {} },
  { at: '给它起名叫大卫城', set: 'millo', dur: 7, p: {} },
  { at: '大卫越来越强大', set: 'greater', dur: 6.5, p: {} },
  { at: '推罗（地中海边的一座城）王希兰', set: 'hiram', dur: 7.5, p: {} },
  { at: '给大卫建造了一座房子', set: 'house', dur: 6.5, p: {} },
  { at: '又为了自己的子民以色列', set: 'knew', dur: 7, p: {} },
  { at: '在耶路撒冷生的儿子是', set: 'children', dur: 8, p: {} },
  { at: '就全都上来寻索他', set: 'seek', dur: 7.5, p: {} },
  { at: '我一定把非利士人交在你手里', set: 'inquire', dur: 8, p: {} },
  { at: '像水冲破堤岸一样', set: 'flood', dur: 7.5, p: {} },
  { at: '把他们的偶像丢在那里', set: 'idols', dur: 7, p: {} },
  { at: '非利士人又上来', set: 'again', dur: 6.5, p: {} },
  { at: '要绕到他们后面', set: 'around', dur: 7.5, p: {} },
  { at: '桑树梢上有脚步的声音', set: 'treetops', dur: 8, p: {} },
  { at: '从迦巴到基色', set: 'geba', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, ring, seg, sky } = K;
  const S = kingdom(K), { above, bough, box, curve, dav, day, fade, folks, haze, hebron, horn, land, one, prints, pts, road, shape, spear, village, vision, who, wisp, zion } = S;
  const words = (x0, y0, x1, y1, c, now, a = 1, n = 12, up = 20) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (now * 0.16 + m / n) % 1; ell(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * up, 2.1, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  /** 一根香柏木，横着，(x, y) 是左头 */
  const log = (x, y, w, k = 1) => { box(x, y - 8 * k, w, 8 * k, '#7a4e30', '232,172,112', 1, 1.1); seg(x + 6, y - 5 * k, x + w * 0.6, y - 5 * k, '232,172,112', 0.45, 0.8); ell(x + w, y - 4 * k, 3 * k, 4 * k); fill('#a87448'); ink('255,214,160', 1, 1); ell(x + w, y - 4 * k, 1.2 * k, 1.8 * k); ink('120,76,44', 0.9, 0.7); };
  /** 丢在地上的偶像：粗凿的方石柱，底宽顶窄，断成两截。(x, y) 是柱底，rot 倒下多少，gap 两截分开多少 */
  const pillar = (x, y, k, rot, gap) => at(x, y, rot, () => { g.scale(k, k); const P = (q) => { K.path(q); g.closePath(); fill('#4b5572'); ink('196,206,230', 1, 1.4); }; P([[-14, 0], [-12, -25], [1, -23], [12, -28], [14, 0]]); seg(-8, -8, -1, -11, '196,206,230', 0.45, 1); seg(3, -16, 9, -18, '196,206,230', 0.45, 1); at(gap * 13, -gap * 13, gap * 0.5, () => { P([[-12, -26], [1, -24], [12, -29], [10, -60], [-10, -58]]); seg(-4, -42, 3, -45, '196,206,230', 0.45, 1); }); });
  /** 利乏音谷：两边低山，中间散开的营 */
  const rephaim = (gy = 150) => { land(gy); for (const [x, w] of [[-60, 260], [470, 250]]) S.mount(x, gy - 34, w, gy + 26, '#232c50'); };
  const foes = (P, now, a = 1, r = 4.8) => P.forEach(([x, y], n) => { one(x, y, FOE, r, a, now); if (n % 4 === 0) spear(x + 7, y + 7, 28, 0.9 * a); });
  return {
    tribes({ now, s }) {
      const t = ramp(s, 0.2, 6); day(0.4); land(138); hebron(200, 170, 0.6, now, { lit: 0.8, gate: 0.9 }); for (let b = 0; b < 12; b++) { const a = Math.PI * (0.04 + (b / 11) * 0.92), x1 = 200 + Math.cos(a) * 116, y1 = 192 + Math.sin(a) * 52, x0 = 200 + Math.cos(a) * 330, y0 = 200 + Math.sin(a) * 150, q = cl(t * 1.3 - (b % 4) * 0.08); for (let m = 0; m < 5; m++) one(lerp(x0, x1, q) + (m - 2) * 7, lerp(y0, y1, q) + (m % 2) * 6, LAMP, 4.6, 1, now); } dav(200, 200, 15, now, { crown: 1 });
    },
    shepherd({ now, s }) {
      const t = ramp(s, 0.4, 2.4), k = ramp(s, 3.6, 6.2); sky(1); land(176); above(200, 0.9 * k, now); dav(116, 224, 14, now, { crown: 1 }); folks(pts(12, 296, 238, 76, 18, 4), now, { r: 5.8 }); wisp(278, 220, 262, 152, t, LAMP, 6); vision(212, 100, 146, 60, t, () => { box(40, 112, 340, 70, '#1f2b4c'); who(312, 104, 8, now, SAUL, 0.7); const u = ramp(s, 1.4, 5); for (let n = 0; n < 9; n++) S.sheep(120 + u * 60 + (n % 5) * 20 + (n > 4 ? 10 : 0), 124 + (n > 4 ? 14 : 0), 0.62, now, s * 5 + n, 1, 1); dav(lerp(214, 274, u), 118, 8, now); });
    },
    anoint({ now, s }) {
      const t = ramp(s, 1.6, 3), k = ramp(s, 3.8, 5.6), P = pts(24, 200, 240, 170, 20, 3).filter(([x, y]) => Math.abs(x - 200) > 30 || y > 244); sky(0.9); land(150); hebron(200, 154, 0.56, now, { lit: 0.8 }); above(200, lerp(0.4, 1, k), now); dav(200, 206, 16, now, { crown: 1 }); one(300, 152, '236,226,206', 8, 1, now); horn(284, 140, 0.66, lerp(-0.4, -1.7, t), lerp(1, 0.35, t)); if (t > 0.7) { shape([[217, 131], [204, 146, 200, 184]]); ink('255,226,150', 0.8 * ramp(t, 0.7, 0.95), 2.2); for (let n = 0; n < 6; n++) { const q = (now * 0.7 + n / 6) % 1; ell(lerp(214, 200, q), lerp(134, 186, q), 2.4, 3.4); fill(`rgba(255,240,196,${ramp(t, 0.7, 0.95)})`); } } folks(P, now, { r: 6, c: '236,226,206', a: lerp(0.6, 1, k) }); P.forEach(([x, y]) => { for (let m = 0; m < 5; m++) { const q = (m + 1) / 6; ell(lerp(x, 200, q), lerp(y, 214, q), 1.2, 1.2); fill(`rgba(255,226,158,${0.6 * k})`); } });
    },
    forty({ now, s }) {
      // 一年一盏：希伯仑七盏半，耶路撒冷三十三盏
      const k = cl((s - 0.4) / 6.4) * 40.5; sky(1); land(150); hebron(92, 178, 0.42, now, { lit: 0.8 }); zion(278, 180, 0.62, now, { lit: ramp(k, 7, 14), wall: 0.6 }); const lampAt = (x, y, a, half) => { if (a <= 0) return; haze(x, y, 15, 14, a); g.save(); if (half) { g.beginPath(); g.rect(x - 9, y - 9, 9, 18); g.clip(); } one(x, y, GOLD, 4.4, a, now); g.restore(); }; for (let n = 0; n < 8; n++) lampAt(46 + (n % 4) * 26, 206 + ((n / 4) | 0) * 19, cl(k - n), n === 7); for (let n = 0; n < 33; n++) lampAt(182 + (n % 11) * 19.4, 204 + ((n / 11) | 0) * 19, cl(k - 7.5 - n), 0); const u = ramp(k, 6.5, 9); dav(lerp(92, 278, u), lerp(190, 172, u) - Math.sin(Math.PI * u) * 24, 10, now, { crown: 1 });
    },
    jebus({ now, s }) {
      const t = ramp(s, 0.2, 5.8), P = curve([-60, 250], [30, 260], [110, 250], [176, 226]); day(0.4); land(156); zion(262, 200, 0.86, now, { lit: 0.7, gate: 0.2 }); for (const x of [196, 214, 296, 318, 334]) one(x, 122, JEBUS, 5, 1, now); prints(P, t, GOLD, 1.1, 0.05); for (let n = 0; n < 30; n++) { const [x, y] = P(cl(t - 0.06 - RND[n] * 0.44)); one(x, y + (RND[n + 40] - 0.5) * 28, LAMP, 4.8, 1, now); if (n % 5 === 0) spear(x + 7, y + 10, 30, 1); } const [x, y] = P(t); dav(x, y - 5, 12, now, { crown: 1 });
    },
    taunt({ now, s }) {
      const t = ramp(s, 0.4, 2), k = ramp(s, 2.6, 5.6); day(0.3); land(170); zion(236, 296, 1.55, now, { lit: 0.7, gate: 0.25 * (1 - k) }); for (let n = 0; n < 9; n++) { const x = 112 + n * 31; if (Math.abs(x - 236) < 20) continue; one(x, 146, JEBUS, 8, n % 3 === 1 ? 1 - 0.65 * k : 1, now); } dav(48, 230, 14, now, { crown: 1 }); words(112, 146, 58, 214, JEBUS, now, t, 12, 10); // 城头上：几个暗下去的光，旁边是拄的拐杖
      fade(k, () => { for (const x of [143, 236, 329]) { if (x === 236) one(x, 134, JEBUS, 8, 0.35, now); const y = x === 236 ? 148 : 160; for (const [c, w] of [['70,50,34', 5.4], ['236,186,128', 3.2]]) { shape([[x + 13, y], [x + 16, y - 20, x + 15, y - 34], [x + 16, y - 45, x + 27, y - 41]]); ink(c, 1, w); } } });
    },
    captured({ now, s }) {
      const t = ramp(s, 0.4, 3.8), k = ramp(s, 3.6, 5.8); day(0.3 * (1 - k)); land(170); haze(210, 150, 220, 120, k); zion(210, 226, 1.02, now, { lit: lerp(0.4, 1, k), gate: 0.9 }); for (let n = 0; n < 30; n++) { const q = cl(t * 1.4 - RND[n] * 0.4), x = lerp(40 + RND[n + 40] * 320, 126 + RND[n + 80] * 168, q); one(x, lerp(256, 146, q) - RND[n + 120] * 14 + (q > 0.95 ? 0 : Math.sin(q * 9) * 3), LAMP, 4.6, 1, now); } for (let n = 0; n < 7; n++) one(134 + n * 25, 128, JEBUS, 4.6, 1 - ramp(s, 2.4, 4), now); dav(210, lerp(246, 128, ramp(s, 1.4, 5)), 12, now, { crown: 1 });
    },
    shaft({ now, s }) {
      // 山的剖面：城里往下打的井道，通到山脚的泉水
      const t = ramp(s, 1.4, 6.2); sky(0.9); land(236); shape([[40, 240], [70, 196, 96, 132], [110, 106, 140, 100], [300, 100], [330, 108, 344, 140], [366, 200, 392, 240]]); g.closePath(); fill('#2a2b45'); ink(EARTH, 1, 1.5); for (let n = 0; n < 16; n++) { const x = 250 + RND[n] * 80, y = 124 + RND[n + 20] * 100; seg(x, y, x + 12, y - 3, EARTH, 0.3, 0.9); } for (const [x, w, h] of [[160, 24, 20], [192, 26, 24], [226, 24, 18], [258, 24, 22], [290, 20, 16]]) { box(x - w / 2, 100 - h, w, h, '#26345a', PALE, 0.8, 1); box(x - 3, 100 - h + 6, 6, 8, 'rgba(255,206,122,0.9)'); }
      const Q = (w) => { const A = [[50, 226, 13], [88, 224, 15], [126, 226, 13], [160, 225, 15], [171, 210, 11], [168, 186, 9], [174, 160, 10], [167, 138, 9], [184, 124, 11], [208, 114, 10], [220, 98, 9]], U = [], V = []; A.forEach(([x, y, r], n) => { const [a, b] = A[Math.max(0, n - 1)], [c, d] = A[Math.min(10, n + 1)], h = Math.hypot(c - a, d - b), e = (r + w) * 0.8; U.push([x - (d - b) / h * e, y + (c - a) / h * e]); V.unshift([x + (d - b) / h * e * 0.85, y - (c - a) / h * e * 0.85]); }); K.path([...U, ...V]); g.closePath(); }; Q(0); fill('#090e20'); ink(EARTH, 1, 1.5); g.save(); g.beginPath(); g.rect(L, 225, 580, 40); g.clip(); Q(-1); fill('#30709f'); g.restore(); S.pool(34, 236, 26, 9, now); for (let n = 0; n < 6; n++) seg(44 + n * 20 + Math.sin(now + n) * 4, 227 + (n % 2) * 4, 56 + n * 20 + Math.sin(now + n) * 4, 227 + (n % 2) * 4, '170,214,246', 0.8, 1); const V = [[26, 220], [130, 218], [168, 204], [176, 176], [174, 146], [180, 126], [212, 112], [222, 92]], P = (q) => { const u = cl(q) * 6.999, i = u | 0; return [lerp(V[i][0], V[i + 1][0], u - i), lerp(V[i][1], V[i + 1][1], u - i)]; }; for (let n = 6; n >= 0; n--) { const q = t - n * 0.075, [x, y] = P(q); if (q > 0) one(x, y, LAMP, 5, 1, now); } dav(40, 176, 11, now, { crown: 1 });
    },
    millo({ now, s }) {
      const t = ramp(s, 2, 6.6); day(0.5); land(170); zion(210, 226, 1.02, now, { lit: 0.8, wall: lerp(-0.5, 1.15, t), gate: 0.9 }); dav(210, 128, 12, now, { crown: 1 }); for (let n = 0; n < 14; n++) { const q = (s * 0.13 + n / 14) % 1; if (RND[n] < t * 0.85) continue; const e = n % 2 ? 1 : -1, x = 210 + e * lerp(196, 70, q), y = lerp(244, 160, q); one(x, y, LAMP, 4.6, 1, now); box(x - 4, y - 13, 9, 6, '#5a6484', '196,206,230', 1, 0.9); }
    },
    greater({ now, s }) {
      const t = ramp(s, 0.4, 5.6); sky(1); land(170); above(210, t, now); zion(210, 226, 1.02, now, { lit: 1, wall: 1, gate: 0.9 }); dav(210, 124, lerp(9, 17, t), now, { crown: 1 }); haze(210, 124, 200 * t + 1, 120 * t + 1, 0.7 * t); for (let n = 0; n < 60; n++) { const a = ramp(t, RND[n] * 0.7, RND[n] * 0.7 + 0.2), x = L * 0.4 + RND[n + 70] * 560, y = 14 + RND[n + 140] * 74; ell(x, y, 1.7, 1.7); fill(`rgba(255,246,220,${a * (0.75 + 0.25 * Math.sin(now * 2 + n))})`); }
    },
    hiram({ now, s }) {
      const t = ramp(s, 0, 6.6); day(0.6); land(150); g.save(); shape([[L, 150], [-60, 152, 40, 150], [72, 176, 44, 210], [30, 240, 60, 300]]); g.lineTo(L, 300); g.closePath(); fill('#1f5280'); ink('150,206,246', 0.8, 1.2); g.clip(); for (let n = 0; n < 16; n++) { const y = 158 + n * 8, x = -140 + (n * 47) % 180 + Math.sin(now + n) * 5; seg(x, y, x + 26, y, '170,214,246', 0.5, 1); } g.restore(); S.town(90, 164, 0.36, now, 0.8); zion(344, 172, 0.42, now, { lit: 0.7, wall: 1 }); for (let b = 0; b < 3; b++) { const x = lerp(-90, 236, t) - b * 78, y = 222 + (b % 2) * 18; log(x - 2, y - 11, 70, 1); log(x - 6, y - 2, 78, 1.1); for (const e of [6, 26, 46, 62]) one(x + e, y + 5, TYRE, 5, 1, now); } who(lerp(-20, 322, t), 210, 9, now, TYRE);
    },
    house({ now, s }) {
      const t = ramp(s, 0.2, 6); day(0.5); land(196); dav(64, 216, 13, now, { crown: 1 }); S.cedarHouse(216, 222, 1.35, now, { built: t, lit: 0.4 + 0.5 * t, win: 0.8 * t }); for (let n = 0; n < 8; n++) { const x = 118 + n * 26, y = 240 + (n % 2) * 9; one(x + Math.sin(s * 2 + n) * 5, y, TYRE, 5.4, 1, now); if (n % 2) box(x - 5, y - 16, 11, 7, '#5a6484', '196,206,230', 1, 1); } fade(1 - 0.9 * t, () => { log(330, 230, 54); log(326, 240, 62); log(334, 250, 58); });
    },
    knew({ now, s }) {
      const t = ramp(s, 0.6, 5.8); sky(1); land(120); above(200, t, now); zion(200, 206, 0.72, now, { lit: 0.9, wall: 1, house: 1 }); dav(200, 132, 12, now, { crown: 1 }); [[60, 150, 0.22], [340, 150, 0.22], [40, 206, 0.27], [362, 208, 0.27], [90, 250, 0.3], [310, 252, 0.3], [200, 256, 0.3]].forEach(([x, y, k], n) => { const a = ramp(t, 0.1 + n * 0.09, 0.4 + n * 0.09); village(x, y, k, 0.15 + 0.85 * a, now, n * 0.17); haze(x, y - 12, 60, 36, 1.1 * a); });
    },
    children({ now, s }) {
      sky(1); moon(338, 40, 0.8, 0); land(176); S.cedarHouse(200, 196, 1.15, now, { lit: 0.9 }); dav(66, 208, 13, now, { crown: 1 }); for (const [x, y, n] of [[106, 216, 0], [306, 212, 1], [340, 218, 2], [374, 212, 3]]) who(x, y, 8, now, WOMEN, ramp(s, 0.2 + n * 0.3, 1.2 + n * 0.3)); for (let n = 0; n < 11; n++) { const a = ramp(s, 1.6 + n * 0.45, 2.3 + n * 0.45), x = 60 + n * 28 + Math.sin(s * 1.6 + n) * 2, y = 242 + (n % 2) * 9; haze(x, y, 24 * a + 1, 20 * a + 1, 0.7 * a); one(x, y, '255,240,204', 5.6 * a, a, now); } for (let n = 0; n < 5; n++) one(140 + n * 34, 224, '250,204,214', 4.8, 0.9 * ramp(s, 4 + n * 0.4, 5 + n * 0.4), now);
    },
    seek({ now, s }) {
      const t = ramp(s, 0.2, 6); day(0.24); haze(-40, 170, 200, 120, 0.9 * t, FOE); land(150); zion(288, 206, 0.76, now, { lit: 0.7, wall: 1, house: 1, gate: 0.5 }); foes(Array.from({ length: 54 }, (_, n) => [lerp(-300, 0, cl(t * 1.2 - RND[n] * 0.2)) + RND[n + 60] * 170, 176 + RND[n + 120] * 82]), now); const k = ramp(s, 3.4, 6.4), P = curve([288, 138], [250, 150], [200, 190], [214, 226]); prints(P, k, GOLD, 1.1, 0.07); const [x, y] = P(k); dav(x, y, 11, now, { crown: 1 });
    },
    inquire({ now, s }) {
      const t = ramp(s, 3.2, 5.8); sky(1); rephaim(134); foes(pts(52, 214, 176, 176, 22, 7), now, 1, 4.2); dav(200, 238, 14, now, { crown: 1 }); above(200, t, now); S.motes(200, 224, 12, 120, -2.1, -1.04, now, 1 - 0.8 * t, { n: 22, flow: 0.16, k: 1.3 });
    },
    flood({ now, s }) {
      // 水冲破土堤，红点跟着散开、灭掉
      const t = ramp(s, 1.2, 5.6); day(0.3); land(150); const X = lerp(60, 430, t); g.save(); g.beginPath(); g.moveTo(L, 172); g.lineTo(56, 172); if (t > 0.01) { const W = lerp(24, 62, t); g.lineTo(84, 172); g.lineTo(84, 198); g.bezierCurveTo(110, 194, X * 0.7, 214 - W, X, 208 - W); for (let m = 0; m <= 12; m++) g.lineTo(X + 14 * Math.sin(m * 1.7 + s * 3) + 18 * Math.sin((m / 12) * Math.PI), 208 - W + (m / 12) * W * 2); g.bezierCurveTo(X * 0.7, 214 + W, 110, 234, 84, 229); g.lineTo(84, 256); g.lineTo(56, 256); } else g.lineTo(56, 256); g.lineTo(L, 256); g.closePath(); fill('#1f5a8e'); ink('170,220,250', 1, 1.6); g.clip(); for (let n = 0; n < 60; n++) { const q = (RND[n] + now * (0.1 + 0.3 * t)) % 1, x = lerp(-140, X, q), y = 180 + RND[n + 70] * 70; shape([[x - 13, y], [x, y - 3, x + 13, y]]); ink('190,230,252', 0.7, 1.2); } g.restore(); for (const [y0, y1] of [[164, 196], [230, 262]]) for (let y = y0; y < y1; y += 8) for (let m = 0; m < 3; m++) { ell(54 + m * 9 + (y % 16 ? 4 : 0), y, 7, 5); fill('#4a4152'); ink(EARTH, 0.9, 1); } for (let y = 196; y < 230; y += 8) for (let m = 0; m < 3; m++) { const u = ramp(t, 0, 0.35), k = 1 - ramp(t, 0.35, 0.6); if (k > 0.02) { ell(54 + m * 9 + u * (70 + RND[y + m] * 110), y + (y - 213) * u * 1.4, 7 * k, 5 * k, u * 4); fill('#4a4152'); ink(EARTH, 0.9, 1); } } for (let n = 0; n < 40; n++) { const x = 170 + RND[n + 200] * 210, y = 170 + RND[n + 260] * 84, h = cl((X - x) / 60); one(x + h * 60, y + (y - 212) * h * 0.4, FOE, 4.8, 1 - h * 0.95, now); } dav(120, 140, 12, now, { crown: 1 });
    },
    idols({ now, s }) {
      const t = ramp(s, 0.4, 2.4), k = ramp(s, 3, 6.6); day(0.3); land(156); foes(pts(18, 330, 182, 60, 14, 3).map(([x, y]) => [x + 160 * t, y - 10 * t]), now, 1 - 0.8 * t, 4.4); for (const [x, y, z] of [[206, 226, 1], [274, 250, 0.95], [340, 228, 1]]) { const u = x - 130 * k; pillar(u, y, z, lerp(lerp(0.05, 1.3, t), 1.45, k), ramp(t, 0.6, 1)); if (k > 0) for (const e of [2, 40]) one(u + e, y + 22, LAMP, 5.4, ramp(k, 0, 0.1), now); } dav(lerp(84, 30, k), 200, 13, now, { crown: 1 }); const h = ramp(s, 1.6, 3); if (k <= 0) folks([[60, 244], [92, 252], [118, 240]].map(([x, y]) => [x + 110 * h, y]), now, { r: 5.4 });
    },
    again({ now, s }) {
      const t = ramp(s, 0, 5.4); sky(0.8); haze(-20, 160, 220, 120, 0.8, FOE); rephaim(146); foes(Array.from({ length: 64 }, (_, n) => { const q = cl(t * 1.3 - RND[n] * 0.3); return [lerp(-240 + RND[n + 70] * 60, 40 + RND[n + 140] * 330, q), 184 + RND[n + 210] * 72]; }), now, 1, 4.6); zion(290, 150, 0.36, now, { lit: 0.7, wall: 1, house: 1 });
    },
    around({ now, s }) {
      const t = ramp(s, 1.8, 7), P = curve([60, 236], [-10, 110], [240, 92], [346, 164]); sky(1); above(60, 0.7 * ramp(s, 0.2, 1.8), now); land(118); foes(pts(40, 176, 206, 74, 26, 5), now, 1, 4.4); for (let n = 0; n < 6; n++) bough(272 + (n % 3) * 36 + (n > 2 ? 16 : 0), 204 + (n > 2 ? 44 : 0), 0.52, now, 0); prints(P, t, GOLD, 1.2, 0.035); for (let n = 0; n < 14; n++) { const [x, y] = P(cl(t - 0.03 - RND[n] * 0.12)); one(x + (RND[n + 20] - 0.5) * 16, y + (RND[n + 50] - 0.5) * 16, LAMP, 4.2, 1, now); } const [x, y] = P(t); dav(x, y, 11, now, { crown: 1 });
    },
    treetops({ now, s }) {
      const t = ramp(s, 1.2, 6.4); sky(1); land(196); for (let n = 0; n < 7; n++) bough(-10 + n * 70, 212 + (n % 2) * 8, 1, now, Math.exp(-((((-10 + n * 70) - lerp(420, -20, t)) / 90) ** 2)) * (t > 0 && t < 1 ? 1 : 0.15)); above(200, 0.8 * t, now); // 一步一步走过树顶的金光，从右往左
      for (let n = 0; n < 12; n++) { const a = ramp(t, n / 13, n / 13 + 0.08), x = 396 - n * 36, y = 100 + (n % 2) * 9; if (a <= 0) continue; haze(x, y, 40, 26, 1.1 * a); for (let m = 0; m < 7; m++) { ell(x + (RND[n * 7 + m] - 0.5) * 24, y + (RND[n * 7 + m + 90] - 0.5) * 12, 1.8, 1.8); fill(`rgba(255,240,196,${a})`); } } dav(320, 236, lerp(11, 14, t), now, { crown: 1 }); folks([[350, 250], [374, 238], [292, 252]], now, { r: 5.4 }); foes(pts(16, 70, 244, 56, 10, 2), now, 1, 4.2);
    },
    geba({ now, s }) {
      const t = ramp(s, 0.2, 6.2); day(0.3); land(130); S.town(346, 146, 0.4, now, 0.7); S.town(48, 146, 0.4, now, 0.7); const P = curve([350, 200], [250, 236], [150, 236], [52, 196]); road(P, 40, 40, 0.5); prints(P, t, GOLD, 1.2, 0.04); for (let n = 0; n < 44; n++) { const q = 0.12 + RND[n] * 0.86, [x, y] = P(q), h = ramp(t, q - 0.06, q + 0.04), v = y + (RND[n + 50] - 0.5) * 58; one(x, v, FOE, 4.6, 1 - h, now); ring(x, v, 4.4, FOE, 0.55 * h, 1); } for (let n = 0; n < 22; n++) { const [x, y] = P(cl(t - 0.03 - RND[n + 100] * 0.2)); one(x, y + (RND[n + 130] - 0.5) * 50, LAMP, 4.8, 1, now); if (n % 5 === 0) spear(x + 6, y + 8, 28, 1, -0.4); } const [x, y] = P(t); dav(x, y, 12, now, { crown: 1 }); above(200, 0.4, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
