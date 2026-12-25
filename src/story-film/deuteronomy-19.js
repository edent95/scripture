// 《申命记》第 19 章故事版的画面：逃城和路，松脱的斧头，报血仇的人，埋伏杀人的，地界石，证人。
// 光色照第 1、12、14 章：百姓 蓝白，长老、审判官 大一点、带一圈，祭司 米白，存心害人的 暗红 FOE，报血仇的人 橙红 HEAT。死 = 光灭了只剩一圈。
// 「以眼还眼」那一条只画天平上一样重的两块石头，不画身体的任何部分。
import { GOLD, L, LAMP, PALE, R, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, LEAF, PRIEST, SAND, WOOD, lawland } from './deuteronomy-12.js';
import { courtProps } from './deuteronomy-16.js';
import { kingProps } from './deuteronomy-17.js';

const RND = (() => { const r = seeded(1907); return Array.from({ length: 900 }, () => r()); })();
const HEAT = '255,150,84';

export const BEATS = [
  { at: '住进那地以后，要在当中分出三座城', set: 'three', dur: 8, p: {} },
  { at: '说的是无意中杀了人的', set: 'axe', dur: 8, p: {} },
  { at: '死者的亲人正在气头上', set: 'chase', dur: 8, p: {} },
  { at: '以后地界扩大了', set: 'more', dur: 7, p: {} },
  { at: '要是有人恨他的邻舍', set: 'ambush', dur: 7.5, p: {} },
  { at: '他本城的长老要派人去', set: 'fetch', dur: 7.5, p: {} },
  { at: '邻舍的地界不可挪动', set: 'marker', dur: 7.5, p: {} },
  { at: '不论什么罪，只有一个证人', set: 'one', dur: 7.5, p: {} },
  { at: '要是有人存心害人', set: 'stand', dur: 7.5, p: {} },
  { at: '查出是假的', set: 'back', dur: 7.5, p: {} },
  { at: '你的眼睛不可怜惜', set: 'even', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K, W = lawland(K), C = courtProps(K), Q = kingProps(K), { M, J, O, S, bend, fade, field, glow, hands, one, quad, shape } = W;
  /** 从高处看的地：左边是海，几条山脊；路 q 修好几成 */
  const land = (now) => { J.day(0.12); M.earth(-60, '#26383a', PALE, 0); shape([[L - 300, -80], [-20, -80], [24, 40, 0, 120], [-24, 200, -70, 400], [L - 300, 400]]); g.closePath(); fill('#163a66'); ink(LAMP, 0.8, 1.4); for (let n = 0; n < 16; n++) { const x = L + RND[n] * (-60 - L), y = 10 + RND[n + 20] * 250; seg(x, y, x + 20, y + Math.sin(now + n) * 1.4, LAMP, 0.4, 1); } for (let n = 0; n < 30; n++) { const x = 40 + RND[n + 50] * (R - 50), y = 16 + RND[n + 90] * 240; shape([[x - 14, y], [x - 6, y - 12, x, y - 13], [x + 6, y - 12, x + 14, y]]); ink(LEAF, 0.35, 1.1); } };
  const road = (P, q, w = 5) => { if (q <= 0) return; for (const [c, z] of [['60,48,40', w + 2.4], [SAND, w]]) { g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 24; i++) g.lineTo(...P((i / 24) * q)); ink(c, 0.95, z); } };
  const haven = (x, y, k, now, a) => { if (a <= 0) return; glow(x, y - 10, 60 * k, 0.6 * a, GOLD); fade(a, () => J.town(x, y, 0.42 * k, now, 1)); };
  /** 斧头：柄和头分开画。head(x, y, r) 铁头，带一个穿柄的孔 */
  const head = (x, y, k, r = 0) => at(x, y, r, () => { g.scale(k, k); shape([[-10, -7], [8, -7], [18, -10, 27, -15], [32, 0, 27, 15], [18, 9, 8, 7], [-10, 7]]); g.closePath(); fill('#6c7286'); ink('226,232,250', 1, 1.4); ell(-2, 0, 4, 3.2); fill('#16121a'); seg(24, -11, 24, 11, '240,244,255', 0.7, 1); });
  const haft = (x, y, k, r) => at(x, y, r, () => { g.scale(k, k); seg(0, 0, 0, -62, '50,34,24', 1, 7); seg(0, 0, 0, -62, WOOD, 1, 4.6); });
  return {
    three({ s, now }) {
      // 从高处看全地：两条界线把地分成三区，每区亮起一座城，路从四面修过去，路上有光走进城
      const q = ramp(s, 0, 1), k = ramp(s, 0.6, 3), z = ramp(s, 2.4, 6.4); land(now); for (const y of [92, 180]) M.marks((t) => [lerp(20, 420, t), y + Math.sin(t * 8) * 5], 12, q, 0.8); [[200, 58], [210, 146], [190, 240]].forEach(([x, y], n) => { for (const e of [-1, 1]) road(bend([[x + e * lerp(150, 170, n / 2), y + (e > 0 ? 16 : -14)], [x + e * 100, y - 8 * e], [x + e * 54, y + 8], [x + e * 18, y + 2]]), z); haven(x, y, 1, now, ramp(k, n * 0.2, 0.6 + n * 0.2)); if (z > 0.6) { const [u, v] = bend([[x - 160, y - 14], [x - 100, y + 8], [x - 54, y + 8], [x - 18, y + 2]])(((now * 0.12 + n * 0.3) % 1)); one(u, v - 4, LAMP, 4.6, 1, now); } });
    },
    axe({ s, now }) {
      // 树林里砍树：斧头一下一下砍；铁头从柄上脱开，飞出去落在草里；旁边那点光灭了，剩一个圈
      const h = ramp(s, 3.2, 4.4), z = ramp(s, 4.3, 5.2), sw = s < 3.2 ? Math.max(0, Math.sin(s * 3.93)) : 0; field(now, { gy: 150, k: 0.38 }); J.oak(16, 196, 1, now); J.oak(388, 190, 0.95, now); J.oak(300, 178, 0.7, now); S.tree(206, 236, 1.5, now, 1); shape([[192, 208], [203, 202], [193, 196]]); g.closePath(); fill('#e8c898'); const r = lerp(-0.5, 0.95, 1 - sw), bx = 134, by = 232, tx = bx + Math.sin(r) * 62 * 0.9, ty = by - Math.cos(r) * 62 * 0.9; haft(bx, by, 0.9, r); if (h <= 0) head(tx, ty, 0.72, r); else head(lerp(tx, 314, h), lerp(ty, 240, h) - Math.sin(Math.PI * h) * 74, 0.72, r + h * 7.6); one(116, 224, LAMP, 7.4, 1, now); if (z < 1) one(296, 224, LAMP, 7.4, 1 - z, now); if (z > 0) M.gone(296, 224, 7.4, z);
    },
    chase({ s, now }) {
      // 一条修好的长路；一点光在前面跑，橙红的光在后面追，越追越近；城门开着，他进去了，门里亮起来，追的人停在门外
      const k = ramp(s, 0, 5.4), z = ramp(s, 5.2, 6.6); field(now, { gy: 146, k: 0.4 }); const P = bend([[-60, 250], [60, 236], [160, 246], [250, 220], [334, 212]]); road(P, 1, 9); glow(338, 180, 110, 0.35 + 0.5 * z, GOLD); J.town(338, 206, 1.15, now, 0.5 + 0.5 * z); const a = P(lerp(0.2, 1, k)), b = P(lerp(0, 0.74, k)); if (z < 1) one(a[0], a[1] - 8, LAMP, 7, 1 - z * 0.5, now); one(b[0], b[1] - 8, HEAT, 8, lerp(1, 0.75, z), now); for (let n = 1; n < 6; n++) { const [x, y] = P(Math.max(0, lerp(0, 0.74, k) - n * 0.022)); ell(x, y - 8, 4 - n * 0.6, 3 - n * 0.4); fill(`rgba(${HEAT},${(0.4 - n * 0.06) * (1 - z)})`); } if (z > 0) one(338, 192, LAMP, 6.4, z, now); hands([[312, 226, 5], [366, 226, 5]], now);
    },
    more({ s, now }) {
      // 地界往外推开，原来三座城的外面又亮起三座
      const k = ramp(s, 0.4, 3.4), q = ramp(s, 2.6, 6); land(now); const X = lerp(236, 414, k); g.fillStyle = 'rgba(8,12,24,0.5)'; g.fillRect(X, -400, R - X + 600, 1200); M.marks((t) => [X + Math.sin(t * 9) * 5, lerp(6, 262, t)], 11, 1, 0.9); [[132, 62], [150, 150], [128, 240]].forEach(([x, y]) => { road(bend([[x - 90, y + 4], [x - 50, y - 6], [x - 18, y + 2]]), 1); haven(x, y, 0.9, now, 1); }); [[322, 58], [340, 148], [318, 238]].forEach(([x, y], n) => { const a = ramp(q, n * 0.2, 0.55 + n * 0.2); road(bend([[150, y + 3], [220, y - 6], [x - 18, y + 2]]), a); haven(x, y, 0.9, now, ramp(a, 0.4, 1)); });
    },
    ambush({ s, now }) {
      // 夜里，暗红的光伏在大石头后面不动；另一点光提着灯沿路走来；红光冲出来，灯灭了，剩一个圈；红光往城的方向逃
      const k = ramp(s, 0, 3.4), a = ramp(s, 3.4, 4), z = ramp(s, 3.9, 4.6), f = ramp(s, 4.8, 7.2); sky(0.8); J.ridge(146, 50, { seed: 4 }); M.earth(148, '#23262f', PALE, 0.4); J.town(366, 176, 0.5, now, 0.6); const x = lerp(20, 176, k); road(bend([[-420, 236], [-60, 234], [180, 238], [320, 214], [366, 182]]), 1, 8); if (z < 1) { fade(1 - z, () => O.lamp(x + 14, 226, 0.6, now)); one(x, 226, LAMP, 7, 1 - z, now); } if (z > 0) { M.gone(176, 226, 7, z); O.bowl(194, 238, 0.2, 0.01); } const [u, v] = f > 0 ? bend([[190, 222], [260, 222], [320, 206], [360, 184]])(f) : [lerp(250, 190, a), lerp(214, 222, a)]; one(u, v, FOE, lerp(7.4, 5, f), a > 0 ? 1 : 0.7, now); for (const [c, ...pts] of [['#322f48', [250, 240], [256, 212], [272, 204], [284, 218], [292, 240]], ['#3a3650', [198, 241], [204, 212], [218, 204], [226, 186], [246, 182], [252, 204], [264, 214], [268, 241]], ['#44405c', [206, 246], [212, 230], [230, 226], [242, 246]]]) { quad(pts, c); ink(PALE, 0.9, 1.2); } path([[226, 186], [234, 208], [228, 224]]); ink(PALE, 0.4, 1); path([[252, 204], [244, 216], [250, 238]]); ink(PALE, 0.4, 1); J.oak(284, 200, 0.62, now);
    },
    fetch({ s, now }) {
      // 几点带圈的长老走到那座城，把红光从门里带出来，一路带回；路口橙红的光等着；交到他手里，红光灭了
      const a = ramp(s, 0, 1.8), k = ramp(s, 2, 5), z = ramp(s, 5.4, 6.6); field(now, { gy: 146, k: 0.36 }); J.town(330, 202, 1, now, 0.7); J.town(16, 176, 0.5, now, 0.5); const x = k > 0 ? lerp(300, 172, k) : lerp(130, 296, a); road(bend([[-300, 244], [60, 240], [220, 242], [330, 212]]), 1, 8); for (const [u, v] of [[-36, 2], [-2, 18], [38, 4]]) M.elder(x + u, 230 + v, 1, 6.6); if (k > 0 || a > 0.95) { const X = k > 0 ? x + 2 : 326; if (z < 1) one(lerp(X, 96, ramp(s, 5, 5.6)), 220, FOE, 8, 1 - z, now); if (z > 0) M.gone(96, 226, 7, z); } one(68, 226, HEAT, 8, lerp(1, 0.7, z), now);
    },
    marker({ s, now }) {
      // 两家的麦田中间一排石头；夜里有人把一块推过去一步，留下一个空坑；天亮，石头又放回原来的坑里
      const cairn = (x, y, w, n) => { const e = n % 2 ? -1 : 1; for (const [d, h, z] of [[0, 0, 1], [2 * e, 0.42, 0.78], [-2 * e, 0.76, 0.5]]) { const v = y - h * w; quad([[x + d - w * z, v], [x + d - w * z * 0.9, v - w * 0.34], [x + d + e * w * z * 0.2, v - w * 0.44], [x + d + w * z * 0.94, v - w * 0.32], [x + d + w * z, v - w * 0.04]], h ? '#6a6680' : '#565270'); ink(PALE, 1, 1.1); } }; // 三块有棱角的扁石叠成一堆
      const a = ramp(s, 0.4, 2.4), b = ramp(s, 3.6, 5.8), d = ramp(s, 2.6, 4.4); J.day(0.05 + 0.6 * d); if (d > 0) J.sun(330, lerp(168, 84, d), 13, now); J.ridge(140, 40, { seed: 9 }); M.earth(142, '#33483a', LEAF, 0.4); quad([[L - 300, 300], [L - 200, 152], [196, 152], [186, 300]], '#5c5a2e'); quad([[214, 300], [204, 152], [R + 200, 152], [R + 300, 300]], '#4a5c34'); for (let r = 0; r < 4; r++) for (let n = 0; n < 16; n++) { const y = 176 + r * 26, u = n < 8 ? 176 - n * 26 - r * 2 : 224 + (n - 8) * 26 + r * 2; M.wheat(u, y, 16, now, 0.62); } for (let n = 0; n < 4; n++) { const y = 166 + n * 27; if (n === 2) { ell(200, y + 3, 15, 5.4); fill('#120e12'); ink(SAND, 0.8, 1.2); const x = 200 + 46 * (a - b); cairn(x, y + 3, 17, n); } else cairn(200, y + 3, 9 + n * 2.4, n); } if (a < 1 || d < 0.3) one(200 + 46 * a - 28, 214, FOE, 6.4, 1 - ramp(s, 2.4, 3.2), now); if (b > 0) hands([[200 + 46 * (1 - b) + 26, 214, 6.4]], now); hands([[60, 160, 5], [340, 160, 5]], now);
    },
    one({ s, now }) {
      // 一块石板搁在一根柱子上，歪下去，立不住；第二根、第三根柱子立起来，石板平稳了，上面的灯亮了
      const b = ramp(s, 2.6, 4), c = ramp(s, 3.6, 5), t = ramp(s, 0.4, 1.8) * (1 - ramp(s, 3.2, 4.6)), z = ramp(s, 5, 6.4); field(now, { gy: 170, k: 0.4 }); glow(200, 130, 150, 0.6 * z, GOLD); for (const [x, p] of [[200, 1], [108, b], [292, c]]) { const h = 84 * p; if (p > 0) { quad([[x - 13, 232], [x - 11, 232 - h], [x + 11, 232 - h], [x + 13, 232]], '#544e6e', PALE, 0.9, 1.3); one(x + 26, 226, LAMP, 7, p, now); } } at(200, 146, t * 0.28, () => { quad([[-128, 0], [-124, -14], [124, -14], [128, 0]], '#6a6484', PALE, 1, 1.4); for (let n = 0; n < 4; n++) seg(-90 + n * 54, -11, -84 + n * 54, -3, PALE, 0.4, 1); at(0, -16, 0, () => O.lamp(0, 0, 0.8, now, 0.15 + 0.85 * z)); });
    },
    stand({ s, now }) {
      // 帐幕前，长老和祭司坐着；争讼的两个人站在两边，各说各的；长老走下来，提灯照着地上的话，一个个查
      const k = ramp(s, 1.6, 6.6); field(now, { gy: 146, k: 0.36, hill: 0 }); glow(200, 100, 200, 0.45, GOLD); J.tabernacle(204, 168, 0.8, now, { fence: 0, glow: 0.8 }); W.level(200, 208, 150, 1.1); one(172, 184, PRIEST, 7, 1, now); one(200, 184, PRIEST, 7, 1, now); M.elder(228, 184, 1, 7); one(42, 236, LAMP, 7.4, 1, now); one(358, 236, k > 0.75 ? FOE : LAMP, 7.4, 1, now); for (let n = 0; n < 9; n++) { const X = 66 + n * 13; ell(X, 240, 2.6, 2.6); fill(`rgba(${LAMP},${ramp(s, 0.2 + n * 0.1, 0.6 + n * 0.1)})`); const Y = 334 - n * 13, seen = ramp(k, 0.42 + n * 0.05, 0.5 + n * 0.05); ell(Y, 240 + seen * ((n * 5) % 9), 2.6, 2.6); fill(`rgba(${seen > 0.5 ? FOE : LAMP},${ramp(s, 0.6 + n * 0.1, 1 + n * 0.1)})`); } const x = lerp(60, 340, k), y = 222; M.elder(x, y, 1, 7); O.lamp(x + 15, y + 4, 0.55, now);
    },
    back({ s, now }) {
      // 他堆在弟兄面前的一堆石头，一块一块移回来，堆到了他自己面前；弟兄那边空了，亮起来
      const k = ramp(s, 1, 6) * 12.7; Q.gate(200, 176, now, 0.6); M.earth(192, '#36323c', SAND, 0.4); W.level(200, 226, 110, 1); for (const e of [-1, 0, 1]) M.elder(200 + e * 30, 203, 1, 6.4); const at1 = (n, X) => { const r = n < 5 ? 0 : n < 9 ? 1 : 2, i = r === 0 ? n - 2 : r === 1 ? n - 6.5 : n - 10; return [X + i * 15, 246 - r * 11]; }; for (let n = 0; n < 12; n++) { const p = ramp(k, 11 - n, 12.6 - n), a = at1(n, 88), b = at1(11 - n, 312); S.stone(lerp(a[0], b[0], p), lerp(a[1], b[1], p) - Math.sin(Math.PI * p) * 34, 8.6, n); } one(36, 238, LAMP, 7.4, lerp(0.5, 1, ramp(s, 3, 6)), now); one(366, 238, FOE, 7.4, lerp(1, 0.6, ramp(s, 3, 6)), now);
    },
    even({ s, now }) {
      // 一架天平：一边放着一块石头，另一边放上一块一样大的，两边平了；再要加一块，拿开了
      const a = ramp(s, 0.6, 3), b = ramp(s, 3.6, 4.6) * (1 - ramp(s, 4.8, 6)); field(now, { gy: 184, k: 0.36 }); const t = lerp(-0.9, 0, ramp(s, 1.8, 3.4)) + 0.35 * b; glow(200, 90, 150, 0.4 * a, GOLD); const [A, B] = C.scales(200, 70, 1.5, t); S.stone(A[0], A[1] + 1, 13, 2); if (a > 0) S.stone(lerp(388, B[0], a), lerp(220, B[1] + 1, a) - Math.sin(Math.PI * a) * 40, 13, 2); if (b > 0) S.stone(lerp(388, B[0] + 6, b), lerp(230, B[1] - 14, b), 9, 5); W.level(200, 252, 120, 1); for (const e of [-1, 0, 1]) M.elder(200 + e * 32, 229, 1, 6.4); hands([[64, 240, 6], [336, 240, 6]], now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
