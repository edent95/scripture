// 《提摩太前书》第 5 章的画面：像对家里人那样对人、真正的寡妇、名册、踹谷的牛、证人、一点酒。
// 光色照第 1 章：提摩太 淡绿，众人 蓝白，长老 稍大的暖白，女人 淡粉（寡妇 淡一点的紫灰粉 WIDOW），耶稣与上帝给的 金光，敌对的 红。
import { BRONZE, CLAY, DIM, FAIR, IRON, PINK, RED, TIM, WARM, pastor, rnd, step } from './1timothy-1.js';
import { more } from './1timothy-4.js';
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';

export const WIDOW = '206,184,214';
export const BEATS = [
  { at: '要像劝父亲那样劝他', set: 'family', dur: 8, p: {} },
  { at: '报答长辈', set: 'repay', dur: 7.5, p: {} },
  { at: '孤身一人的', set: 'alone', dur: 8.5, p: {} },
  { at: '虽然活着，却已经死了', set: 'feast', dur: 7.5, p: {} },
  { at: '不照顾自己的亲属', set: 'shut', dur: 7.5, p: {} },
  { at: '必须不少于六十岁', set: 'list', dur: 7, p: {} },
  { at: '有行善的名声', set: 'works', dur: 8, p: {} },
  { at: '废弃了起初的誓约', set: 'pledge', dur: 7.5, p: {} },
  { at: '挨家挨户地串门', set: 'doors', dur: 8, p: {} },
  { at: '管理家务', set: 'home', dur: 7.5, p: {} },
  { at: '不要让教会', set: 'load', dur: 8, p: {} },
  { at: '加倍的敬奉', set: 'double', dur: 7, p: {} },
  { at: '牛踹谷的时候', set: 'ox', dur: 9, p: {} },
  { at: '除非有两三个证人', set: 'witness', dur: 7.5, p: {} },
  { at: '要在众人面前责备', set: 'rebuke', dur: 7, p: {} },
  { at: '做什么都不偏心', set: 'scales', dur: 8, p: {} },
  { at: '不要急着给任何人按手', set: 'slow', dur: 8, p: {} },
  { at: '要用一点酒', set: 'wine', dur: 7.5, p: {} },
  { at: '有些人的罪是明摆着的', set: 'ahead', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const sets = (K0) => {
  const K1 = pastor(K0), K = { ...K1, ...more(K1) }, { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, dawn, haze, ground, scene, fade, poly, box, bowl, cup, basket, loaf, lamp, table, people, glory, rays, wheat, grapes, leaf, sheep, ox, door, papyrus, letter, road, flow, tileHouse, house, column, sack, coins, tim, hall, shelf, bench, chest, cloths, smoke, tree, pink, turn, arcF, trail, speak, elder } = K;
  const old = (x, y, r, now, a = 1) => { haze(x, y, r * 5, 0.3 * a, WIDOW); light(x, y, r, WIDOW, a); };
  const garland = (x0, x1, y, dip = 12) => { for (let n = 0; n < 15; n++) { const t = n / 14, X = lerp(x0, x1, t), Y = y + Math.sin(t * Math.PI) * dip; leaf(X, Y, 1 + n, 0.62); if (n % 3 === 1) { ell(X, Y + 3, 2.8, 2.8); fill('#d88aa0'); } } };
  /** 一架吊着的天平，横梁中心 (x, y)；t 斜多少 */
  const scales = (x, y, w, t, A, B) => { at(x, y, t, () => { seg(-w, 0, w, 0, BRONZE, 1, 4); }); ell(x, y, 4.4, 4.4); fill('#7a5230'); ink(FAIR, 1, 1.2); [[-1, A], [1, B]].forEach(([e, f]) => { const X = x + e * w * Math.cos(t), Y = y + e * w * Math.sin(t); for (const d of [-20, 0, 20]) seg(X, Y, X + d, Y + 50, BRONZE, 0.9, 1); g.beginPath(); g.moveTo(X - 24, Y + 50); g.quadraticCurveTo(X, Y + 68, X + 24, Y + 50); g.closePath(); fill('#6b4a30'); ink(BRONZE, 1, 1.4); f(X, Y + 51); }); };
  return {
    family({ s, now }) {
      const H = 210; scene(H, 1, 0.8); house(56, H, 100, 74, 0.8); tree(322, H + 4, 134, now); table(200, 226, 150, 24); jar(200, 223, 24); loaf(168, 223, 1.1); loaf(232, 223, 1.1); lamp(200, 262, 0.7, now); const P = [[108, 222, '220,214,240', 9], [134, 262, LAMP, 6.4], [292, 222, WIDOW, 8.6], [266, 262, PINK, 6.2]], q = cl((s - 0.2) / 7) * 3.999, m = Math.floor(q), t = ramp(q - m, 0, 0.6), S = [[126, 232], [154, 270], [246, 270], [274, 232]], A = m ? S[m - 1] : [60, 250], B = S[m];
      P.forEach(([x, y, c, r], n) => { const on = cl((q - n - 0.5) * 3); haze(x, y, 46, 0.7 * on); light(x, y, r, c, 1); }); tim(lerp(A[0], B[0], t), lerp(A[1], B[1], t) - step(now, t < 1), 7, now);
    },
    repay({ s, now }) {
      const H = 224; hall(H); shelf(70, 92, 84); lamp(74, 91, 1, now); table(208, 190, 116, 34); old(208, 172 + 42, 9, now); const k = ramp(s, 4.6, 6.4); haze(208, 206, 100, 0.6 * k); [[0, 170, '#'], [1, 208], [2, 244]].forEach(([n, x]) => { const q = ramp(s, 0.4 + n * 1.2, 2.6 + n * 1.2), X = lerp(396, x + 24, q) + (n === 0 ? -2 : 0), Y = lerp(214, 187, q); if (q > 0) { const a = lerp(384, x, q), b = lerp(206, 187, q); n === 0 ? loaf(a, b, 1.3) : n === 1 ? bowl(a, b, 13, '226,190,120') : jar(a, b, 26); } const lx = lerp(400, [286, 314, 344][n], q); light(lx, [212, 226, 212][n] - step(now + n, q > 0 && q < 1), [6.6, 5, 5][n], WARM, ramp(s, 0.2 + n * 1.2, 0.6 + n * 1.2)); }); cloths(130, H, 46, 2); bench(108, H, 90, 12);
    },
    alone({ s, now }) {
      const H = 228, c = s / 8.5 * 2, day = 0.5 - 0.5 * Math.cos(c * TAU); hall(H, { warm: 0.4 }); box(218, 46, 104, 76, '#0a1228', CLAY, 1, 3); g.save(); g.beginPath(); g.rect(220, 48, 100, 72); g.clip(); g.fillStyle = `rgba(214,150,86,${0.6 * day})`; g.fillRect(220, 48, 100, 72); g.fillStyle = `rgba(96,140,200,${0.35 * day})`; g.fillRect(220, 48, 100, 40); for (let n = 0; n < 9; n++) { ell(226 + rnd(n) * 90, 52 + rnd(n * 3) * 50, 1, 1); fill(`rgba(220,230,250,${1 - day})`); } const u = (c + 0.5) % 1; day > 0.5 ? light(lerp(212, 328, u), 104 - Math.sin(u * Math.PI) * 40, 9, GOLD, 1) : (ell(lerp(212, 328, (c % 1)), 104 - Math.sin((c % 1) * Math.PI) * 40, 8, 8), fill('#e9d7a6')); K.hills(120, 200, 340, 0.8); g.restore(); seg(214, 124, 326, 124, CLAY, 1, 4); for (const e of [0, 1]) { const X = e ? 322 : 192; box(X, 44, 26, 80, '#4a3428', CLAY, 1, 1.3); for (let n = 1; n < 4; n++) seg(X + n * 6.5, 46, X + n * 6.5, 122, CLAY, 0.5, 0.9); for (const y of [56, 110]) seg(X, y, X + 26, y, CLAY, 0.9, 2.4); } for (const x of [245, 270, 295]) seg(x, 48, x, 121, CLAY, 0.8, 2);
      haze(270, 150, 130, 0.35 * day); box(40, H - 7, 86, 7, '#4a4038', CLAY, 0.9, 1.1); cloths(116, H - 7, 26, 2); lamp(76, 150, 0.95, now, 1); shelf(72, 151, 56); old(180, 212, 8.6, now); flow((t) => [180 + Math.sin(t * 7) * 6 + t * 14, lerp(200, -40, t)], now, { n: 11, k: ramp(s, 0.4, 2.6), sp: 0.12, r: 2 }); 
    },
    feast({ s, now }) {
      const H = 224, k = ramp(s, 2.4, 5.8); hall(H, { warm: 1 - 0.7 * k }); garland(90, 200, 62, 18); garland(200, 310, 62, 18); haze(200, 150, 180, 0.6 * (1 - k), '244,176,96'); lamp(84, 106, 0.9, now, 1 - ramp(s, 2.4, 3.6)); shelf(80, 107, 62); lamp(324, 106, 0.9, now, 1 - ramp(s, 3.4, 4.6)); shelf(320, 107, 62); table(200, 188, 200, 36); K.jar(130, 185, 40); cup(162, 185, 15); cup(236, 185, 15); grapes(200, 166, 1.1); loaf(262, 185, 1.2); loaf(284, 185, 1.1); for (const [x, c] of [[70, '#7a3a5a'], [330, '#5a3a7a']]) { g.beginPath(); g.roundRect(x - 44, H - 15, 88, 15, 7); fill(c); ink(FAIR, 0.8, 1.1); for (let n = -3; n < 4; n++) seg(x + n * 11, H - 13, x + n * 11, H - 2, GOLD, 0.6, 1); }
      const x = 200 + Math.sin(now * 1.6) * 16 * (1 - k); haze(x, 212, 60, 0.6 * (1 - k), PINK); light(x, 212, 9.4, PINK, 1 - k); ring(x, 212, 9.4, WIDOW, k, 1.8); people([[132, 214, 1], [268, 214, 2], [300, 210, 3]], now * 2, 1 - 0.6 * k, 6, '255,196,170');
    },
    shut({ s, now }) {
      const H = 218, k = ramp(s, 1.4, 3); scene(H, 0.7, 0.5); K.room(120, H, 188, 136, { now }); door(222, H, 40, 90, { open: 1 - k, glow: 1 - 0.7 * k }); for (const [x, h] of [[48, 40], [76, 34]]) jar(x, H, h); sack(102, H, 1.1); sack(128, H, 1); table(168, 196, 52, 20); loaf(158, 193, 1); loaf(178, 193, 1); light(190, 208, 7.4, '236,176,120', 1); for (let n = 0; n < 9; n++) { const t = (now * 0.35 + n / 9) % 1, y = 150 + n * 14; path([0, 1, 2, 3, 4].map((m) => [440 - t * 180 + m * 11, y + Math.sin(m * 0.9 + n) * 3])); ink(PALE, 0.5 * Math.sin(Math.PI * t), 1); }
      old(300, 236, 8, now, 1 - 0.35 * k); old(326, 246, 7, now, 1 - 0.35 * k); light(280, 250, 4.6, LAMP, 1 - 0.4 * k); bowl(306, 262, 11, null); lamp(346, 266, 0.75, now, 1 - ramp(s, 3.6, 5.4));
    },
    list({ s, now }) {
      const H = 226, w = cl((s - 0.6) / 5.6); hall(H); shelf(330, 90, 76); lamp(334, 89, 1, now); table(180, 184, 220, 40); papyrus(180, 136, 190, 88, { open: 1, write: w, cols: 2 }); K.inkpot(284, 181, 0.9); tim(300, 160, 7.4, now); [[84, 214], [118, 222], [152, 214], [186, 222], [220, 214]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 1.1, 1.5 + n * 1.1); haze(x, y, 40, 0.7 * q); light(x, y, 7.4, DIM, 0.8 * (1 - q)); light(x, y, 8, WIDOW, q); });
    },
    works({ s, now }) {
      const H = 220; hall(H); const q = (n) => ramp(s, 0.4 + n * 1.5, 1.8 + n * 1.5), X = [62, 152, 244, 336]; X.forEach((x, n) => { g.beginPath(); g.moveTo(x - 36, 176); g.lineTo(x - 36, 126); g.arc(x, 126, 36, Math.PI, 0); g.lineTo(x + 36, 176); g.closePath(); fill('#120f1c'); ink(CLAY, 0.9, 1.4); haze(x, 142, 60, 0.7 * q(n)); box(x - 42, 176, 84, 6, '#5a4030', CLAY, 1, 1.2); });
      const f = (n, d) => fade(0.4 + 0.6 * q(n), d); f(0, () => { bowl(48, 175, 11, '226,190,120'); light(72, 166, 4, WARM, 1); light(86, 168, 3.6, WARM, 1); }); f(1, () => { loaf(136, 175, 1.2); cup(156, 175, 14); K.staff(178, 176, 62, 0.08); }); f(2, () => { bowl(236, 175, 21, '96,150,214'); cloths(268, 176, 22, 3, ['#c8c0b4', '#b8b0a8', '#c8c0b4']); }); f(3, () => { jar(320, 175, 28); for (const [a, r] of [[342, 7], [356, 6]]) { ell(a, 175 - r * 0.7, r, r * 0.75); fill('#c8c0b4'); ink(FAIR, 1, 1); ell(a, 175 - r * 0.7, r * 0.45, r * 0.35); ink('120,110,100', 1, 0.9); } });
      const u = cl(s / 7) * 3.2, x = lerp(X[0], X[3], cl(u / 3.2)); old(x, 208 - step(now, s < 7), 8.4, now);
    },
    pledge({ s, now }) {
      const H = 210, k = ramp(s, 1.6, 6.4); scene(H, 0.9, 0.7); K.room(70, H + 8, 130, 100, { now }); table(86, 196, 60, 20); const b = ramp(s, 1.2, 2.4); [[-1, [[-30, -20], [-24, -30], [-4, -33], [2, -18], [-7, -8], [1, 4], [-9, 16], [-26, 11], [-33, -4]]], [1, [[-4, -33], [16, -31], [29, -22], [32, -2], [14, 0], [6, -5], [1, 4], [-7, -8], [2, -18]]], [0.4, [[1, 4], [6, -5], [14, 0], [32, -2], [27, 13], [8, 18], [-9, 16]]]].forEach(([e, P], m) => at(172 + e * b * 11, 250 + b * (m === 2 ? 12 : 2), e * b * 0.3, () => { poly(P, '#8a6446', CLAY, 1, 1.6); g.save(); path(P); g.closePath(); g.clip(); g.beginPath(); for (let r = 0; r < 6; r++) for (let n = 0; n < 9; n++) { const u = -24 + n * 6, v = -23 + r * 7; g.moveTo(u, v); g.quadraticCurveTo(u + 2, v + (rnd(n + r * 9) - 0.5) * 7, u + 3.6, v + 0.6); } ink('58,36,26', 1, 1.2); g.restore(); }));
      house(336, H, 96, 72, 1); garland(296, 376, H - 66, 9); for (const [x, y] of [[286, 226], [306, 234], [366, 230], [390, 236]]) K.torch(x, y + 10, 0.7, now, 1, x); light(322, 228, 7, LAMP, 1); old(22, 203, 7.6, now); old(42, 212, 5.6, now); const x = lerp(124, 300, k), y = lerp(222, 232, k); K.feet(126, 300, 238, k, 0.45, PINK); pink(x, y - step(now, k > 0 && k < 1), 8, now);
    },
    doors({ s, now }) {
      const H = 200; sky(0.9); hills(H, L, R, 0.5); ground(H); const X = [50, 138, 226, 314]; [[-120, 80, 60], [420, 82, 62], [510, 80, 54]].forEach(([x, w, h]) => tileHouse(x, H, w, h, 0.6)); X.forEach((x, n) => tileHouse(x, H, 74, [58, 66, 54, 62][n], n ? 0.9 : 1 - ramp(s, 2, 5))); X.forEach((x, n) => { if (n) light(x - 24, H + 10, 5.8, LAMP, 1); }); const q = cl((s - 0.4) / 6.8) * 3, m = Math.min(2, Math.floor(q)), t = ease(cl((q - m) * 1.7)), x = lerp(X[m], X[m + 1], t) - (m + t > 0 ? 6 : 0), y = H + 22 + Math.sin(t * Math.PI) * 14; K.feet(X[0], x, H + 38, 1, 0.4, PINK);
      X.forEach((a, n) => { if (n) { const on = ramp(s, 0.4 + (n - 0.4) * 2.27, 1 + (n - 0.4) * 2.27); speak(a - 16, H + 14, now + n, on, '236,176,190', -0.5, 40); speak(a - 16, H + 14, now + n * 2, on * 0.8, '236,176,190', 3.6, 32); } }); pink(x, y - step(now, t < 1), 8, now); jar(76, H + 4, 26); 
    },
    home({ s, now }) {
      const H = 222, k = ramp(s, 0.4, 3); scene(H, 0.9, 0.5); K.room(164, H, 240, 150, { now, lit: 0.3 + 0.7 * k, hang: false }); lamp(164, 118, 1.05, now, 0.3 + 0.7 * k); shelf(162, 119, 60); garland(60, 268, 88, 10); for (const x of [226, 270]) seg(x, H, x + 2, 116, CLAY, 1, 3); seg(222, 118, 278, 118, CLAY, 1, 3.4); for (let n = 0; n < 11; n++) seg(232 + n * 3.7, 120, 232 + n * 3.7, H - 16, FAIR, 0.5, 0.8); box(231, 120, 39, 14 + 26 * ramp(s, 2, 6.6), '#7a4a56', FAIR, 0.8, 1); table(94, 192, 62, 26); loaf(84, 189, 1); bowl(108, 189, 9, '226,190,120'); light(128, 206, 7.4, LAMP, 1); pink(208, 206, 7.6, now); [[150, 212, 2.6], [168, 208, 3.6], [186, 213, 4.6]].forEach(([x, y, d]) => light(x, y, 4.4, WARM, ramp(s, d, d + 1)));
      const r = 1 - ramp(s, 4, 6.4); [[324, 226], [350, 240], [372, 224]].forEach(([x, y], n) => { light(x + (1 - r) * 60, y, 6, RED, 0.35 + 0.65 * r); speak(x, y, now + n, r, RED, Math.PI, 40); });
    },
    load({ s, now }) {
      const H = 214, a = ramp(s, 1, 4), b = ramp(s, 4.4, 7); scene(H, 0.9, 0.6); K.room(74, H, 122, 96, { now, lit: 0.4 + 0.6 * a }); pink(50, 200, 7, now); K.room(314, H, 150, 118, { now }); [[270, 198], [292, 204]].forEach(([x, y], n) => { const q = ramp(s, 0.8 + n * 0.8, 3.4 + n * 0.8); old(lerp(x, [84, 108][n], q), lerp(y, [200, 206][n], q) + Math.sin(q * Math.PI) * 42 - step(now + n, q > 0 && q < 1), 7, now); }); people([[330, 200, 1], [352, 204, 2], [372, 199, 3]], now, 1, 5.8, WARM); 
      old(200, 268, 7.6, now); haze(200, 268, 60, 0.7 * b); const B = arcF(312, 226, 224, 274, 10); basket(...B(b), 13); for (const d of [-5, 5]) loaf(B(b)[0] + d, B(b)[1] - 8, 0.8); light(B(b)[0] + 22, B(b)[1] - 7 - step(now, b > 0 && b < 1), 6, WARM, 1); bowl(178, 279, 9, null);
    },
    double({ s, now }) {
      const H = 224, k = ramp(s, 3.4, 5.4); hall(H); shelf(66, 92, 78); lamp(70, 91, 1, now); K.capsa(56, H, 1); papyrus(192, 120, 140, 62, { cols: 2 }); table(192, 186, 190, 38); elder(296, 138, 9.4, now); speak(296, 142, now, 1, WARM, 1.8, 36); haze(192, 172, 120, 0.7 * k); const put = (d, x, f) => { const q = ramp(s, d, d + 1.4); if (q > 0) f(x, lerp(150, 183, q * q), q); }; put(0.4, 122, (x, y, q) => fade(q, () => loaf(x, y, 1.6))); put(1, 156, (x, y, q) => fade(q, () => jar(x, y, 28))); put(2.4, 226, (x, y, q) => fade(q, () => loaf(x, y, 1.6))); put(3, 260, (x, y, q) => fade(q, () => jar(x, y, 28))); [[120, 212], [156, 224], [192, 212], [228, 224], [264, 212]].forEach(([x, y], n) => turn(x, y, 6, ramp(s, 1 + n * 0.5, 2.4 + n * 0.5)));
    },
    ox({ s, now }) {
      const H = 178; scene(H, 1, 0.9); dawn(0.25); ell(200, 238, 176, 48); fill('#4a4032'); ink(CLAY, 0.95, 1.6); for (let n = 0; n < 150; n++) { const a = rnd(n) * TAU, r = Math.sqrt(rnd(n * 3 + 1)), x = 200 + Math.cos(a) * 160 * r, y = 238 + Math.sin(a) * 42 * r, t = rnd(n * 7) * 3; seg(x, y, x + Math.cos(t) * 11, y + Math.sin(t) * 4, n % 4 ? '222,180,100' : FAIR, 0.8, 1.2); } for (let n = 0; n < 7; n++) wheat(354 + n * 7, 196 + (n % 2) * 6, 40, now); const eat = ramp(s, 4, 5) - ramp(s, 6.6, 7.4), w = Math.min(s, 4.2) + Math.max(0, s - 7), x = lerp(60, 226, cl(w / 6)), mv = s < 4 || s > 7.2;
      ox(x, 238, 1.55, mv ? s * 4 : 0, { graze: 0.75 * eat }); if (eat > 0.3) for (let n = 0; n < 4; n++) seg(x + 70 + n * 3, 250, x + 74 + n * 5, 238 - n * 2, '236,196,110', eat, 1.4); at(96, 274, 0.3, () => { g.beginPath(); g.moveTo(-14, -8); g.quadraticCurveTo(-13, 10, 0, 11); g.quadraticCurveTo(13, 10, 14, -8); g.closePath(); fill('#3a2f26'); ink(CLAY, 1, 1.4); for (let n = -2; n < 3; n++) { seg(n * 5, -8, n * 4, 9, CLAY, 0.7, 1); } seg(-14, -2, 14, -2, CLAY, 0.7, 1); g.beginPath(); g.moveTo(-14, -8); g.quadraticCurveTo(0, -26, 14, -8); ink('170,92,64', 1, 1.8); });
      for (let n = 0; n < 16; n++) { const q = ramp(s, 0.6 + n * 0.35, 1.4 + n * 0.35); ell(270 + rnd(n) * 60, 262 + rnd(n * 5) * 10, 2, 1.4); fill(`rgba(255,220,140,${q})`); } light(328, 226, 7, LAMP, 1); const c = ramp(s, 6.8, 8); if (c > 0) { fade(c, () => coins(346, 244, 3)); haze(338, 234, 40, 0.6 * c); }
    },
    witness({ s, now }) {
      const H = 224, a = ramp(s, 0.2, 1.6), back = ramp(s, 2.4, 3.6), b = ramp(s, 3.6, 5.4); hall(H); bench(40, H, 84, 22); elder(118, 200, 9.4, now); tim(196, 206, 8, now); shelf(200, 88, 70); lamp(204, 87, 1, now); const x1 = lerp(lerp(400, 262, a), 372, back), tab = (x, y) => K.letter(x, y + 4, 30, -0.08, 0.95); light(x1, 210 - step(now, (a > 0 && a < 1) || (back > 0 && back < 1)), 7, RED, 1 - b); if (b < 0.5) tab(x1 - 22, 214, 1); speak(x1 - 6, 206, now, a * (1 - back), RED, Math.PI, 40);
      [[258, 204, 0], [280, 220, 0.5], [304, 206, 1]].forEach(([x, y, d], n) => { const q = ramp(s, 3.8 + d, 5.4 + d); light(lerp(420, x, q), y - step(now + n, q > 0 && q < 1), 7, LAMP, 1); speak(x - 8, y, now + n, ramp(s, 5.4 + d * 0.5, 6.2 + d * 0.5), WARM, Math.PI, 36); if (n === 0 && q > 0) tab(lerp(400, 232, q), 214, 1); }); 
    },
    rebuke({ s, now }) {
      const H = 220, k = ramp(s, 1, 2.6), d = ramp(s, 2.8, 5); hall(H, { warm: 0.6 }); shelf(200, 74, 76); lamp(204, 73, 1.05, now); const P = [[60, 206], [92, 226], [128, 238], [168, 246], [232, 246], [272, 238], [308, 226], [340, 206], [46, 236], [354, 236]]; P.forEach(([x, y], n) => { const e = Math.sign(x - 200); light(x + e * 14 * d, y + 7 * d, 6, LAMP, 1 - 0.3 * d); }); haze(200, 214, 60, 0.5 + 0.3 * k, RED); light(200, 214, lerp(8, 6.4, d), RED, 1); haze(200, 100, 120, 0.4 * k, '244,176,96'); tim(132, 192, 8.6, now); speak(140, 194, now, k, TIM, 0.35, 44);
    },
    scales({ s, now }) {
      const H = 228, w = Math.exp(-s * 0.45) * Math.sin(s * 2.4) * 0.3; scene(H, 0.9, 0.7); haze(200, -10, 200, 0.75); glory(200, 6, 11, now); for (const [x, y] of [[138, 22], [262, 22], [98, 48], [302, 48]]) { haze(x, y, 34, 0.6, '255,246,224'); light(x, y, 5, '255,248,230', 1); } for (const x of [66, 334]) { seg(x, H + 6, x, 78, CLAY, 1, 5); seg(x - 12, H + 6, x, H - 18, CLAY, 0.9, 2.6); seg(x + 12, H + 6, x, H - 18, CLAY, 0.9, 2.6); } seg(56, 80, 344, 80, CLAY, 1, 5.4); seg(200, 82, 200, 108, BRONZE, 1, 2); scales(200, 110, 86, w, (x, y) => { sack(x, y + 5, 0.72); coins(x + 13, y + 3, 3); }, (x, y) => { cloths(x, y + 4, 26, 2, ['#5a5048', '#4e463e']); }); light(72, 240, 8, '176,140,236', 1); ell(72, 256, 10, 2.8); ink(GOLD, 0.9, 1.8); light(328, 240, 7, LAMP, 0.9); tim(200, 252, 8, now);
    },
    slow({ s, now }) {
      const H = 212, k = ramp(s, 0.4, 2.4), d = ramp(s, 3, 6.2), b = ramp(s, 6, 7.4); scene(H, 0.9, 0.5); K.room(96, H, 170, 118, { now }); elder(56, 196, 7, now); elder(84, 200, 7, now); tim(150 - 20 * b, 206, 8.4, now); door(182, H, 34, 80, { open: 1 - b, glow: 0.9 - 0.4 * b }); const x = lerp(420, 224, k); K.feet(x + 8, 420, 236, 1, 0.55 * k, LAMP); light(x, 226 - step(now, k > 0 && k < 1), 7.6, LAMP, 1);
      for (let n = 0; n < 6; n++) { const u = ramp(s, 3 + n * 0.45, 4.2 + n * 0.45); haze(400 - n * 27, 238 + (n % 2) * 6, 25, 1.2 * u, '20,10,16'); haze(400 - n * 27, 238 + (n % 2) * 6, 13, 0.8 * u, '176,44,44'); } haze(x, 226, 30, 0.7 * ramp(s, 5.6, 6.8), RED);
    },
    wine({ s, now }) {
      const H = 226, p = ramp(s, 1.6, 2.4) - ramp(s, 4, 4.8), f = ramp(s, 2.2, 4.2), k = ramp(s, 4.6, 6.6); hall(H); shelf(330, 92, 74); lamp(334, 91, 0.95, now); table(196, 190, 210, 34); at(120, 187, 0, () => jar(0, 0, 58)); at(lerp(262, 226, p), 187 - p * 38, -1.05 * p, () => jar(0, 0, 40)); if (p > 0.5) { path([[193, 122], [186, 134], [184, 164]]); ink('176,52,76', 1, 3); } cup(184, 187, 25, f > 0.5 ? '150,40,62' : '70,110,160'); tim(184, 214, lerp(6, 10, k), now, lerp(0.55, 1, k)); haze(184, 212, 90 * k, 0.6 * k); bowl(152, 187, 10, '96,150,214');
    },
    ahead({ s, now }) {
      const H = 196, f = (t) => [lerp(-30, 330, t), 230 - 8 * t]; scene(H, 0.9, 0.7); for (let n = 0; n < 4; n++) box(318 + n * 9, 236 - (n + 1) * 10, 200, 11, '#25345e', GOLD, 0.95, 1.2); haze(384, 160, 120, 0.8); K.stoa(420, 196, 150, 76, 5, 0.9); glory(380, 176, 9, now); road((t) => [lerp(-440, 320, t), 230 - 6 * t], () => 17, { n: 50 }); const pack = (x, y, a, z = 1) => { haze(x, y, 22 * z, 1.4 * a, '16,8,14'); haze(x, y, 12 * z, 0.9 * a, '190,50,44'); }; const q = cl(s / 7.6);
      const A = f(lerp(0.3, 0.6, q)); for (let n = 0; n < 3; n++) { const B = f(lerp(0.42, 0.9, ease(cl(q * 1.3))) - n * 0.055); pack(B[0], B[1] - 9, 1); } light(A[0], A[1] - 10 - step(now, q < 1), 7, LAMP, 1); const C = f(lerp(0.12, 0.4, q)); light(C[0], C[1] - 10 - step(now + 1, q < 1), 7, LAMP, 1); for (let n = 0; n < 3; n++) { const B = f(lerp(-0.2, 0.29, ease(q)) - n * 0.055); pack(B[0], B[1] - 9, ramp(s, 1.6, 3)); }
      const o = ramp(s, 5, 7); haze(118, 276, 60, 0.35 + 0.6 * o); at(118, 260, Math.PI, () => basket(0, 0, 22)); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) seg(118 + e * 26, 272 - n * 5, 118 + e * (44 + n * 3), 276 - n * 11, GOLD, 0.85 * o, 1.5); lamp(212, 278, 0.95, now, 1); 
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
