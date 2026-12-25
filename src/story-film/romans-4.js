// 《罗马书》第 4 章的画面：亚伯拉罕数星星，信就算作他的义；工钱与白白给的；先有信，后有记号；没有指望仍然存着指望。
// 亚伯拉罕、撒拉、长帐、橡树照《创世记》第 17 章；众人 蓝白，外族人 淡绿，上帝与基督 金光，罪 暗红的烟。十字架上没有人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { abraham } from './legacy/genesis-17.js';
import { CLAY, FAIR, KING, RED, SIN, SOFT, TEAL, roman } from './romans-1.js';
import { NATION, inner } from './romans-2.js';

export const BEATS = [
  { at: '只是在上帝面前没有', set: 'found', dur: 7.5, p: {} },
  { at: '亚伯拉罕信上帝', set: 'stars', dur: 8.5, p: {} },
  { at: '做工的人得工钱', set: 'wage', dur: 7.5, p: {} },
  { at: '但那不做工', set: 'gift', dur: 8, p: {} },
  { at: '上帝不看行为就算他为义的人', set: 'david', dur: 7.5, p: {} },
  { at: '罪被遮盖的人有福了', set: 'covered', dur: 7.5, p: {} },
  { at: '主不算他有罪的人', set: 'uncounted', dur: 7.5, p: {} },
  { at: '不是在受了割礼的时候', set: 'when', dur: 8, p: {} },
  { at: '像一个印证', set: 'seal', dur: 7.5, p: {} },
  { at: '那信的脚踪去走的人', set: 'steps', dur: 8, p: {} },
  { at: '他要承受世界', set: 'heir', dur: 8, p: {} },
  { at: '信就落空了', set: 'void', dur: 7.5, p: {} },
  { at: '确定地归给所有的后裔', set: 'allseed', dur: 8, p: {} },
  { at: '我已经立你作许多民族的父', set: 'nations', dur: 8, p: {} },
  { at: '使死人活过来', set: 'alive', dur: 8, p: {} },
  { at: '在没有指望的时候', set: 'hope', dur: 8, p: {} },
  { at: '他快一百岁了', set: 'old', dur: 7.5, p: {} },
  { at: '没有因不信而动摇', set: 'strong', dur: 7.5, p: {} },
  { at: '上帝所应许的，他也能做成', set: 'able', dur: 8, p: {} },
  { at: '也是为我们写的', set: 'written', dur: 8, p: {} },
  { at: '耶稣为我们的过犯被交出去', set: 'given', dur: 8, p: {} },
  { at: '又为我们被称为义而复活', set: 'raised', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const Q = seeded(4181), RND = Array.from({ length: 400 }, () => Q());
/** 夜里的星：横着铺满宽屏，越往上越多 */
const STARS = Array.from({ length: 210 }, (_, n) => [lerp(L + 6, R - 6, (n * 0.618034) % 1), 8 + Math.pow(RND[n], 1.15) * 150, 1.1 + RND[n + 150] * 1.7, RND[n + 190]]);

const sets = (K0) => {
  const K = roman(K0), A = abraham(K0), { g, at, ell, fill, hills, ink, light, path, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, table, coins, sheep, papyrus, road, flow, tileHouse, tomb, tree, house, cross, both, far, gloom, ledge, one, slab, step, sun, water, loaf, cup, moon, temple } = K, { abe, sarah, longTent, oak, cradle, tent } = A;
  const { flint, thatch } = inner(K);
  /** 满天的星，k 出来几成 */
  const starry = (k, now, a = 1, max = R) => STARS.forEach(([x, y, r, t], n) => { if (x > max) return; const q = cl((k - (n / STARS.length) * 0.85) * 7) * a; if (q <= 0) return; const b = q * (0.72 + 0.28 * Math.sin(now * 1.6 + t * 9)); if (n % 5 === 0) haze(x, y, r * 8, 0.6 * b); light(x, y, r, n % 3 ? SOFT : LAMP, b); });
  const night = (H) => { sky(1); hills(H - 14, L, R, 0.8); ground(H - 2); };
  /** 小竖琴（两臂一横木，拨弦处是木箱），(x, y) 底边正中 */
  const harp = (x, y, z, now, k) => at(x, y, 0.1, () => { g.scale(z, z); poly([[-26, 0], [-30, -22], [30, -22], [26, 0]], '#6a4428', CLAY, 1, 1.8); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(e * 26, -20); g.bezierCurveTo(e * 36, -44, e * 24, -58, e * 32, -84); ink('106,68,40', 1, 7); g.beginPath(); g.moveTo(e * 26, -20); g.bezierCurveTo(e * 36, -44, e * 24, -58, e * 32, -84); ink(CLAY, 1, 1.4); } box(-40, -86, 80, 7, '#7a5232', CLAY, 1, 1.5); for (let n = 0; n < 8; n++) { const u = -17 + n * 4.9, w = Math.sin(now * 14 + n * 2) * 2.2 * cl(Math.sin(now * 2.2 - n * 0.5)) * k; g.beginPath(); g.moveTo(u * 1.2, -79); g.quadraticCurveTo(u + w, -48, u * 0.9, -14); ink('255,232,176', 0.95, 1.1); } });
  return {
    found({ s, now }) {
      const H = 214, k = ramp(s, 2.6, 6); scene(H, 1, 0.8); haze(240, 210, 220, 0.55 * (1 - k)); longTent(286, H, 150, { lit: 1 - 0.8 * k }); tent(410, H - 2, 1.2); // 他有帐棚、有羊群，在人看是一大片；大光一来，这些都暗下去，只剩他一个人站在光前
      for (let n = 0; n < 9; n++) sheep(170 + (n % 5) * 48 + (n > 4 ? 20 : 0), 238 + (n > 4 ? 18 : 0), 0.8, now, n * 1.3, n % 2); if (k > 0) { g.fillStyle = `rgba(6,9,22,${0.6 * k})`; g.fillRect(L, -400, R - L, 1100); } sun(84, 66, 24 * k + 0.01, now, k, 1.5); haze(84, 130, 170, 0.9 * k); flow((t) => [lerp(84, 92, t), lerp(92, 210, t)], now, { n: 9, k, sp: 0.25 }); abe(lerp(140, 92, ramp(s, 2, 4)), 226, now, 1, 9);
    },
    stars({ s, now }) {
      const H = 222, k = ramp(s, 0, 7.4); night(H); starry(k, now); longTent(316, H, 128, { lit: 0.8 }); oak(-120, H + 4, 90, now); tent(470, H, 1.2); // 他走出帐棚抬头看：星一颗一颗多起来，数也数不完；他自己也亮了
      const x = lerp(262, 128, ramp(s, 0.2, 2.6)); haze(x, 216, 60 + 110 * ramp(s, 4.4, 7.4), 0.9); flow((t) => [lerp(x, 60 + 180 * t, t), lerp(206, 60, t)], now, { n: 7, k: ramp(s, 2.6, 4), sp: 0.22, c: GOLD }); abe(x, 224 - step(now, s < 2.6), now, 1, 10);
    },
    wage({ s, now }) {
      const H = 226, k = cl(s / 5) * 5; scene(H, 0.9, 0.5); for (let n = 0; n < 15; n++) { const c = n % 5, r = Math.floor(n / 5); if (n < 5 + k * 2) box(8 + c * 26 + (r % 2) * 6, H - 17 - r * 17, 26, 17, '#2b3a68', PALE, 1, 1.4); } table(316, 180, 128, 46); const X = 200 + Math.cos(k * TAU) * 60; if (k < 5) box(X - 24, 218 - 8, 18, 13, '#33457a', PALE, Math.sin(k * TAU) < 0 ? 0.3 : 1, 1.2); light(X, 224 - step(now, k < 5), 8.6, LAMP, 1); // 搬一块石头，桌上就多一枚钱：搬几块，给几枚
      for (let n = 0; n < 5; n++) { const q = cl(k - n), x = 274 + n * 20; fade(q, () => { ell(x, 175 - 26 * (1 - ease(q)), 8.4, 3.6); fill('#a8843e'); ink('255,226,158', 1, 1.4); ell(x, 173.6 - 26 * (1 - ease(q)), 5, 2); ink('255,226,158', 0.8, 0.9); }); } light(388, 226, 8.6, TEAL, 1); far(now, 0.4);
    },
    gift({ s, now }) {
      const H = 230, k = ramp(s, 0.6, 3.6), d = ramp(s, 3.2, 6.6); scene(H, 0.85, 0.5); box(196, 74, 280, H - 74, '#2a2136', CLAY, 1, 2); box(186, 64, 300, 11, '#5e382c', CLAY, 1, 1.6); haze(320, 150, 170, 0.95); box(204, 146, 32, H - 146, '#0a1020', CLAY, 1, 1.6); // 他两手空空、满身暗红的烟，什么也没做；门开着，桌上已经替他摆好了
      table(334, 186, 124, 44); for (const [x, y] of [[292, 180], [318, 182]]) { ell(x, y, 14, 5.6); fill('#8a5e36'); ink(CLAY, 1, 1.4); } cup(350, 186, 24); K.bowl(378, 186, 14, '150,60,66', 0.8); const x = lerp(20, 244, ramp(s, 0.4, 5)); gloom(x, 224, 56, 0.95 * (1 - d), now); haze(x, 222, 90, 0.8 * d); both(x, 222 - step(now, s > 0.4 && s < 5), 9, d, SOFT, '150,140,160'); sun(330, 104, 14, now, 1); flow((t) => [lerp(320, x + 10, t), lerp(116, 214, t) - Math.sin(Math.PI * t) * 12], now, { n: 8, k, sp: 0.3 });
    },
    david({ s, now }) {
      const H = 228, k = ramp(s, 0.6, 5); scene(H, 1, 0.6); poly([[L, 178], [R, 178], [R, H], [L, H]], '#1b2240', PALE, 0.7, 1.3); for (let x = L; x < R; x += 44) box(x, 170, 26, 9, '#26335a', PALE, 0.8, 1.1); moon(330, 60, 0.9, 0); ledge(196, H, 90, 26); haze(200, 160, 150, 0.8); harp(196, H - 27, 1, now, 1); // 王在屋顶上弹琴唱诗，声音化成光传到城里，一家一家亮了
      A.king(120, 218, now, 1, 10); for (const [x, y, n] of [[40, 158, 0], [330, 160, 1], [90, 162, 2], [280, 156, 3], [-60, 158, 4], [450, 160, 5]]) { { const q = ramp(k, n * 0.12, n * 0.12 + 0.3); haze(x, 158, 44, 0.9 * q); house(x, 170, 44, 30 + (n % 3) * 7, q); } flow((t) => [lerp(200, x, t) + Math.sin(t * 9) * 6, lerp(150, y - 8, t) - Math.sin(Math.PI * t) * 60], now, { n: 7, k: ramp(k, n * 0.1, n * 0.1 + 0.2), sp: 0.2, ph: n * 0.17 }); }
    },
    covered({ s, now }) {
      const H = 226, k = ramp(s, 1.2, 5.4), d = ramp(s, 4.6, 7); scene(H, 0.9, 0.5); sun(200, 36, 15, now, 1); const T = (u) => 52 * Math.pow(Math.max(0, 1 - u * u), 0.7); // 一堆冒着暗红烟的碎块；清水涨上来，一层层没过去，整堆都看不见了，水面上只有光
      gloom(200, 196, 100, 0.95 * (1 - k), now); for (let n = 0; n < 26; n++) { const u = (n - 12.5) / 13, h = T(u) * RND[n]; at(200 + u * 92, H - h, RND[n + 30] * 3, () => poly([[-12, -7], [4, -11], [13, 0], [5, 10], [-9, 8]], '#4a2230', RED, 1, 1.3)); } const Y = lerp(262, 142, k), wave = (y, a, w, p) => { g.beginPath(); for (let x = L; x <= R; x += 10) g[x === L ? 'moveTo' : 'lineTo'](x, y + Math.sin(x * 0.045 + now * 1.3 + p) * 3.4 + Math.sin(x * 0.017 - now + p) * 3); if (a) ink(w, a, 1.5); }; wave(Y, 0, PALE, 0); g.lineTo(R, 500); g.lineTo(L, 500); g.closePath(); fill(`rgba(28,74,124,${0.72 + 0.28 * k})`); wave(Y, 1, '190,226,255', 0); for (let n = 1; n < 9; n++) wave(Y + n * 13, 0.42 - n * 0.03, '150,204,250', n * 1.7); for (let n = 0; n < 34; n++) { const x = 200 + (RND[n] - 0.5) * (60 + 260 * RND[n + 40]), y = Y + 6 + RND[n + 80] * 96; seg(x, y, x + 13, y, GOLD, 0.85 * d * (0.5 + 0.5 * Math.sin(now * 2 + n)), 1.8); } haze(200, Y, 190, 0.7 * d); for (const e of [-1, 1]) { const x = 200 + e * 146, b = Y - 3 + Math.sin(now * 1.3 + e) * 2.5; both(x, b - 8, 8.6, d); }
    },
    uncounted({ s, now }) {
      const k = ramp(s, 1.2, 6); sky(0.6); ground(236, 0.4); haze(200, 130, 240, 0.3 + 0.6 * k); box(84, 40, 232, 176, '#5a3d26', CLAY, 1, 2.2); box(98, 54, 204, 148, '#2a1c20', CLAY, 1, 1.4); // 记账的蜡板上一道一道刻满了；一片光从左抹到右，一道也不剩
      const X = lerp(98, 302, k); { const G = g.createLinearGradient(98, 0, 302, 0); G.addColorStop(0, '#8a6a3a'); G.addColorStop(1, '#9a7840'); g.fillStyle = G; g.fillRect(98, 54, X - 98, 148); } for (let r = 0; r < 5; r++) for (let n = 0; n < 16; n++) { const x = 112 + n * 12, y = 68 + r * 27; if (x < X) continue; if (n % 8 === 7) { seg(x - 5, y, x + 5, y + 18, RED, 1, 2.2); seg(x + 5, y, x - 5, y + 18, RED, 1, 2.2); } else seg(x, y, x - 1, y + 18, RED, 1, 2.2); } haze(X, 128, 70, 0.95 * Math.sin(Math.PI * cl(k * 1.02)) + 0.02); if (k > 0 && k < 1) for (let n = 0; n < 14; n++) light(X + Math.sin(n * 3 + now * 3) * 9, 58 + n * 10.4, 2.6, GOLD, 1); both(54, 232, 9.4, k); far(now, 0.4);
    },
    when({ s, now }) {
      const H = 222, a = ramp(s, 0.2, 2), b = ramp(s, 4, 6.4); night(H); starry(a, now, 1, 190); haze(84, 200, 130, 0.95 * a); longTent(20, H, 90, { lit: 0.6 }); road((t) => [lerp(100, 330, t), 244 + Math.sin(t * 6) * 4], () => 8, { n: 14 }); // 左边那一夜，他已经亮了；走了好长一段路以后，右边才摆出石刀和布
      for (let n = 0; n < 9; n++) { const q = ramp(s, 2 + n * 0.22, 2.4 + n * 0.22); ell(126 + n * 17, 242 + (n % 2) * 5, 4, 2); fill(`rgba(${GOLD},${0.95 * q})`); } abe(96, 218, now, a, 10); ledge(320, H + 4, 110, 34); haze(320, 170, 80, 0.7 * b, LAMP); fade(b, () => { const y = H - 34 - 40 * (1 - b); for (let n = 0; n < 2; n++) { g.beginPath(); g.roundRect(268, y - 9 - n * 9, 32, 9, 2); fill('#8f95b4'); ink('236,240,255', 1, 1); } A.flint(312, y - 30, 0.95, 0.5); }); tent(420, H, 1);
    },
    seal({ s, now }) {
      const k = ramp(s, 0.2, 2.6), p = ramp(s, 3, 4.6), up = ramp(s, 5, 6.4); sky(0.6); ground(232, 0.4); haze(180, 120, 230, 0.75); papyrus(186, 110, 210, 118, { write: k, cols: 2 }); seg(186, 170, 186, 184, '196,150,96', 1, 3); // 字早就写好了，印是后来才盖上去的
      if (p > 0) { ell(186, 196, 26 * p, 19 * p); fill('#8a4a34'); ink(CLAY, p, 1.8); if (up > 0) fade(up, () => { ell(186, 196, 19, 13.5); ink(FAIR, 1, 1.3); seg(186, 205, 186, 187, FAIR, 1, 1.6); for (let n = 0; n < 3; n++) for (const e of [-1, 1]) seg(186, 203 - n * 5, 186 + e * (9 - n * 2), 197 - n * 5, FAIR, 1, 1.4); }); } const y = p < 1 ? lerp(60, 186, p) : lerp(186, 110, up), x = p < 1 ? lerp(350, 186, p) : lerp(186, 340, up); fade(1 - ramp(s, 5.6, 6.4), () => at(x, y, 0.1, () => { poly([[-15, 6], [-13, -8], [-7, -20], [-9, -36], [9, -36], [7, -20], [13, -8], [15, 6]], '#5c6684', PALE, 1, 1.6); })); [[36, 226], [62, 240], [328, 240], [356, 226], [-40, 236], [440, 236]].forEach(([X, Y]) => both(X, Y, 7.4, up, SOFT, NATION));
    },
    steps({ s, now }) {
      sky(1); hills(150, L, R, 0.8); ground(152, 0.4); const F = (t) => [lerp(-70, 356, t), lerp(262, 172, t) + Math.sin(t * 8) * 16], k = ramp(s, 0, 7); road(F, (t) => lerp(18, 8, t), { n: 30 }); sun(376, 96, 14, now, 1); // 他走过的脚印一个个还在；后面两种颜色的人，踩着同一行脚印走来
      const T = lerp(0.66, 0.96, k); for (let n = 0; n < 44; n++) { const t = n / 44, [x, y] = F(t); if (t < T - 0.02) { ell(x, y + (n % 2 ? 4 : -3), 4.4 - 2 * t, 2.2 - t, -0.2); fill(`rgba(${GOLD},1)`); } } { const [x, y] = F(T); abe(x, y - 11, now, 1, 8); } for (let n = 0; n < 9; n++) { const t = lerp(-0.12, 0.72, k) - n * 0.065; if (t < 0) continue; const [x, y] = F(t); one(x, y - 11 - step(now + n, k < 1), n % 2 ? NATION : LAMP, 7.4 - 2 * t, 1, 0.5); }
    },
    heir({ s, now }) {
      const k = ramp(s, 0.4, 6.6), D = Math.hypot; sky(1 - 0.5 * k); dawn(0.55 * k); hills(120, L, R, 0.8); g.fillStyle = '#151f3c'; g.fillRect(L, 122, R - L, 400); ell(20, 214, 168, 34); fill('#1b3a66'); ink('150,196,240', 0.9, 1.4); for (let n = 0; n < 9; n++) seg(-90 + n * 24, 200 + (n % 4) * 10, -70 + n * 24, 200 + (n % 4) * 10, '150,196,240', 0.5, 1.1); const lit = (x, y) => ramp(k * 520, D(x - 300, (y - 150) * 1.4) * 0.9, D(x - 300, (y - 150) * 1.4) * 0.9 + 90); // 他站在高处，光从他那里往四面八方铺开，山、海、城、村一处接一处亮起来
      for (const [x, y, t] of [[40, 160, 0], [100, 148, 1], [170, 160, 2], [226, 204, 1], [372, 168, 0], [340, 226, 2], [250, 246, 0], [120, 284, 1], [-60, 150, 2], [450, 200, 1], [520, 160, 0], [-150, 156, 1], [600, 220, 2], [-250, 150, 0], [700, 170, 1]]) { const q = lit(x, y); haze(x, y - 10, 46, 0.85 * q); if (t === 0) { house(x - 12, y, 24, 18, q); house(x + 13, y + 3, 26, 21, q); } else if (t === 1) { tileHouse(x - 12, y, 24, 17, q); tileHouse(x + 14, y + 3, 26, 18, q); } else { thatch(x - 12, y, 0.5, q); thatch(x + 14, y + 3, 0.55, q); } } poly([[246, 210], [276, 176], [300, 164], [324, 176], [352, 212]], '#22305a', PALE, 1, 1.5); haze(300, 150, 60 + 120 * k, 0.95); abe(300, 152, now, 1, 9);
    },
    void({ s, now }) {
      const H = 228, k = ramp(s, 1, 3.4), d = ramp(s, 3, 6.6); night(H); starry(1 - d, now, 0.95); for (const e of [-1, 1]) slab(200 + e * lerp(200, 47, k), 164, 1.95, { tilt: 0, glow: 0.3 * k }); // 两块石版合拢，把路堵住；外面的人过不去，天上的星一颗颗灭了
      for (const [x, y] of [[36, 240], [66, 252], [100, 240], [128, 254]]) light(lerp(x, x - 8, k), y, 7, NATION, 1 - 0.55 * d); light(330, 240, 7, LAMP, 1); light(360, 250, 7, LAMP, 1); gloom(200, 60, 170, 0.8 * d, now); gloom(345, 240, 60, 0.7 * d, now + 3);
    },
    allseed({ s, now }) {
      const H = 230, k = ramp(s, 0.6, 5.6); scene(H, 1, 0.5); ledge(200, H, 60, 62); haze(200, 140, 170, 0.95); lamp(208, 164, 1.45, now, 1); abe(200, 214, now, 0, 1); // 中间一盏灯，火分给两边：左边有石版的，右边没有的，一盏一盏都点着
      slab(20, 180, 0.72, {}); ledge(20, 214, 44, 10); thatch(388, 214, 0.9, k); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { const x = 200 + e * (58 + n * 36), y = 236 + (n % 2) * 14, q = ramp(k, n * 0.2, n * 0.2 + 0.3), px = n ? 200 + e * (58 + (n - 1) * 36) : 200 + e * 16; lamp(x + 8, y - 24, 0.62, now + n, q); one(x, y, e < 0 ? LAMP : NATION, 7, 0.6 + 0.4 * q, 0.5); if (q > 0 && q < 1) flow((t) => [lerp(px, x, t), lerp(n ? 212 : 160, y - 26, t) - Math.sin(Math.PI * t) * 18], now, { n: 6, sp: 0.6 }); }
    },
    nations({ s, now }) {
      const k = cl(s / 6.2); sky(1); hills(128, L, R, 0.7); ground(130, 0.4); const cx = 200, cy = 190, C = [LAMP, NATION, SOFT, '236,176,120', '196,172,240', '240,160,170']; haze(cx, cy, 90 + 160 * k, 0.8); // 从他一个人，一圈一圈走出六种颜色的人，铺满整片地
      for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU + 0.5, F = (u) => [cx + Math.cos(t + u * 0.7) * u * 210, cy + Math.sin(t + u * 0.7) * u * 60]; for (let m = 1; m < 34; m++) { const u = m / 33; if (u > k) break; const [x, y] = F(u); ell(x, y, 1.7, 1.1); fill(`rgba(${C[n]},0.7)`); } for (let m = 0; m < 9; m++) { const u = k * (1 - m * 0.105); if (u < 0.12) continue; const [x, y] = F(u); one(x + Math.sin(m * 9) * 9 * u, y + Math.cos(m * 7) * 6 * u, C[n], 4.6 + u * 2, 1, 0.35); } } for (const [x, y, t] of [[-90, 176, 0], [-170, 220, 2], [500, 180, 1], [580, 226, 2], [-280, 190, 1], [690, 190, 0]]) { const f = [house, tileHouse, (a, b) => thatch(a, b, 1.1, k)][t]; f(x, y, 50, 36, k); } abe(cx, cy, now, 1, 10);
    },
    alive({ s, now }) {
      const H = 226, k = ramp(s, 0.5, 4), c = ramp(s, 4, 7.4); sky(1); hills(H - 14, L, R, 0.5); ground(H); tomb(96, H, 0.86, k, k); haze(96, 200, 110, 0.9 * k); flow((t) => [lerp(96, 40 + 100 * t, t), lerp(200, 90, t)], now, { n: 8, k, sp: 0.24 }); light(lerp(96, 176, ramp(s, 3, 5.4)), 232, 8.6, SOFT, k); // 封住的坟开了，里面有光走出来；右边本来什么也没有的地方，长出树、房子、人
      haze(312, 190, 130, 0.8 * c); if (c > 0.02) { fade(cl(c * 2), () => { K.wheat(262, H + 6, 46 * c, now); K.wheat(274, H + 8, 40 * c, now); K.wheat(286, H + 6, 48 * c, now); }); tree(330, H + 4, 118 * c, now); [[238, 240], [300, 250], [356, 244], [378, 236]].forEach(([x, y], n) => light(x, y, 7, SOFT, ramp(c, 0.3 + n * 0.12, 0.6 + n * 0.12))); } for (let n = 0; n < 26; n++) { const t = (now * 0.12 + RND[n]) % 1; ell(240 + RND[n + 40] * 150, 230 - t * 120, 1.6, 1.6); fill(`rgba(${GOLD},${Math.sin(Math.PI * t) * ramp(s, 3, 5)})`); }
    },
    hope({ s, now }) {
      const H = 226, k = ramp(s, 3, 7.2); sky(0.1 + 0.9 * k); hills(H - 14, L, R, 0.4 + 0.4 * k); ground(H - 2); g.fillStyle = '#0a1024'; g.fillRect(L, -400, R - L, (H + 386) * (1 - k)); starry(k, now); for (let n = 0; n < 9; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (20 + n * 26) + e * 330 * k, y = 34 + (n * 37) % 100; for (const [a, b, r] of [[-38, 6, 34], [0, 0, 46], [42, 8, 36]]) haze(x + a, y + b, r * 1.7, 0.5 * (1 - k * 0.6), '120,132,176'); } // 满天厚云，一颗星也看不见，他还是在那里抬头望；云慢慢开了
      longTent(330, H, 110, { lit: 0.3 + 0.4 * k }); haze(150, 212, 70 + 80 * k, 0.8); flow((t) => [lerp(150, 176, t) + Math.sin(t * 8) * 6, lerp(202, 60, t)], now, { n: 7, k: ramp(s, 0.4, 1.6), sp: 0.2 }); abe(150, 216, now, 1, 10);
    },
    old({ s, now }) {
      const H = 224, k = ramp(s, 0.4, 5.4); scene(H, 0.8 - 0.3 * k, 0.6); haze(200, 200, 180, 0.5); longTent(320, H, 130, { lit: 0.5 }); tree(76, H + 4, 150, now, { leaf: 0 }); for (let n = 0; n < 34; n++) { const q = cl(k * 1.6 - RND[n] * 0.6), a = RND[n + 40] * TAU, r = Math.sqrt(RND[n + 80]) * 46, x = 76 + Math.cos(a) * r + Math.sin(q * 6 + n) * 9 * q, y = lerp(118 + Math.sin(a) * r * 0.7, H + 6 + RND[n + 120] * 16, ease(q)); K.leaf(x, y, a + q * 4, 0.8, q > 0.02 ? '206,150,90' : '150,180,110', 1); } // 树上最后的叶子都落光了，剩下枯枝；树下两点老人的光，小小的，还亮着
      abe(170, 232, now, 1, 8.4 - 2 * k); sarah(212, 238, now, 1, 7.6 - 2 * k); haze(170, 230, 60, 0.8); cradle(268, 252, 0.95, 0); far(now, 0.3);
    },
    strong({ s, now }) {
      const H = 226, w = 1 - ramp(s, 5.4, 7), k = ramp(s, 2.4, 6.6), u = Math.sin(now * 3) * w; sky(0.5 + 0.5 * k); hills(H - 14, L, R, 0.5); ground(H - 2); for (let n = 0; n < 34; n++) { const t = (now * (0.5 + RND[n] * 0.4) + RND[n + 40]) % 1, x = lerp(L, R, t), y = 20 + RND[n + 80] * 200; seg(x, y, x + 46 + RND[n] * 40, y + 5, PALE, 0.55 * w * Math.sin(Math.PI * t), 1.4); } // 大风吹得树都弯了，他的光一点也没歪，反倒越来越高、越亮
      for (const [x, h] of [[40, 86], [340, 96], [-60, 90], [470, 92]]) at(x, H, 0.3 * w + 0.05 * u, () => tree(0, 0, h, now)); longTent(-10, H, 90, { lit: 0.7 }); haze(200, 170, 90 + 130 * k, 0.95); sun(200, 48, 18 * k + 0.01, now, k); flow((t) => [200, lerp(208, 72, t)], now, { n: 12, k: ramp(s, 0.8, 2), sp: 0.3, r: 2.6 }); abe(200, 226, now, 1, 9 + 6 * k);
    },
    able({ s, now }) {
      const H = 224, k = ramp(s, 0.6, 4.6), b = ramp(s, 3.6, 6.6); sky(1 - 0.5 * k); dawn(0.7 * k); hills(H - 14, L, R, 0.8); ground(H - 2); haze(76, 130, 130, 0.7 * k); tree(76, H + 4, 150, now, { leaf: 0 }); for (let n = 0; n < 60; n++) { const q = ramp(k, RND[n] * 0.6, RND[n] * 0.6 + 0.35), a = RND[n + 40] * TAU, r = Math.sqrt(RND[n + 80]) * 58; if (q > 0.02) K.leaf(76 + Math.cos(a) * r, 112 + Math.sin(a) * r * 0.72, a, q, '150,214,150', 1); } longTent(330, H, 130, { lit: 1 }); cradle(226, 254, 1.5, b); haze(226, 226, 100, 0.95 * b); if (b > 0) one(226, 226, SOFT, 8 * b, 1); abe(166, 232, now, 1, 9); sarah(286, 234, now, 1, 8.4); flow((t) => [lerp(200, 226, t) + Math.sin(t * 7) * 8, lerp(-10, 216, t)], now, { n: 9, k: ramp(s, 2.6, 4), sp: 0.22 }); // 枯树整棵发了芽，空着的摇篮里有了一点小光
    },
    written({ s, now }) {
      const H = 236, k = ramp(s, 1, 6); scene(H, 0.9, 0.5); haze(200, 100, 190, 0.8); papyrus(200, 92, 190, 92, { cols: 3 }); for (let n = 0; n < 12; n++) { const x = 6 + n * 35.3, y = 224 + (n % 3) * 14, q = ramp(k, (n * 0.618) % 1 * 0.6, (n * 0.618) % 1 * 0.6 + 0.4); flow((t) => [lerp(140 + (n % 4) * 40, x, t), lerp(130, y - 6, t) - Math.sin(Math.PI * t) * 8], now, { n: 4, k: cl(q * 3), sp: 0.3, ph: n * 0.13 }); both(x, y, 7, q, SOFT, n % 2 ? LAMP : NATION); } for (const [x, f] of [[-70, house], [470, tileHouse], [-170, tileHouse], [570, house]]) f(x, H - 6, 80, 60, k); // 经卷上的光点落下来，落到今天听的每一个人身上
    },
    given({ s, now }) {
      const H = 236, k = ramp(s, 1, 4.4), d = ramp(s, 4.6, 7.2); sky(0.9 - 0.6 * d); hills(H - 16, L, R, 0.5); ground(H - 8); poly([[50, H], [116, 204], [168, 190], [232, 190], [286, 206], [350, H]], '#1a2444', PALE, 0.9, 1.5); haze(200, 100, 170, 0.8 * (1 - d)); cross(200, 196, 160, { lit: 0.4 * (1 - d), now }); // 人身上暗红的烟全归到那里；十字架后面的大光，慢慢熄成一个空圈
      const r = lerp(17, 0, ramp(s, 4.6, 6.6)); if (r > 0.5) sun(290, 66, r, now, 1 - d); g.beginPath(); g.arc(290, 66, 17, 0, TAU); ink(GOLD, 0.75 * d, 1.6); [[34, 246], [68, 254], [104, 246], [300, 252], [336, 246], [370, 254]].forEach(([x, y], n) => { gloom(x, y - 5, 34, 0.95 * (1 - k), now + n); for (let m = 0; m < 3; m++) { const t = (now * 0.2 + m / 3 + n * 0.13) % 1; gloom(lerp(x, 200, t), lerp(y, 90, t), 20, 0.85 * Math.sin(Math.PI * t) * ramp(s, 0.6, 1.6) * (1 - d), now + m); } light(x, y, 7.4, LAMP, 1); }); gloom(200, 84, 100, 0.95 * k, now + 2);
    },
    raised({ s, now }) {
      const H = 226, k = ramp(s, 0.6, 3.6), d = ramp(s, 3, 7.6); sky(1 - 0.7 * d); dawn(0.95 * d); haze(176, 150, 300, 0.95 * d); hills(H - 14, L, R, 0.8); ground(H); tomb(126, H, 1.06, k, k); const x = lerp(126, 236, ramp(s, 2.4, 5.4)), y = lerp(206, 96, ramp(s, 3, 7)); sun(x, y, 19 * ramp(s, 1.2, 3) + 0.01, now, ramp(s, 1.2, 3), 1.4); [[258, 238], [288, 250], [318, 238], [348, 250], [376, 238], [460, 244], [-50, 244]].forEach(([X, Y], n) => { both(X, Y, 7.6, ramp(d, n * 0.08, n * 0.08 + 0.4)); flow((t) => [lerp(x, X, t), lerp(y + 18, Y - 8, t)], now, { n: 4, k: d, sp: 0.28, ph: n * 0.16 }); }); // 石头滚开，光从坟里出来，升到高处，底下的人一个个都亮了
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
