// 《瑜伽经》第 4 章（独存品）的画面。说法照前三章：心 = 一汪水，观者 = 不动的金光，烦恼 = 红，修行的人 = 蓝白光加草垫，三德 = 白、橙、灰紫。
// 开头是农夫开田埂放水；中间讲心照不见自己；末尾回到第 1 章开头的那片湖边，最后只剩那一点光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part } from './dhammapada-2.js';
import { STRAND } from './yoga-sutras-1.js';
import { more } from './yoga-sutras-2.js';

export const BEATS = [
  { at: '神通有五个来处', set: 'fivefold', dur: 7.5 },
  { at: '一种生命会变成另一种', set: 'fillup', dur: 7 },
  { at: '农夫在田埂上开个口子', set: 'field', dur: 8 },
  { at: '能变化出许多个心来', set: 'many', dur: 7.5 },
  { at: '由冥想生出来的那一个', set: 'store', dur: 7 },
  { at: '别人做的事有白的', set: 'white', dur: 7 },
  { at: '做过的事成熟的时候', set: 'rain', dur: 7.5 },
  { at: '隔着几世，隔着地方', set: 'under', dur: 7.5 },
  { at: '往回找，找不到它们的开头', set: 'upstream', dur: 7.5 },
  { at: '习气靠四样东西撑着', set: 'props', dur: 7.5 },
  { at: '过去的和未来的', set: 'bud', dur: 7 },
  { at: '都是三德做成的', set: 'coil', dur: 7.5 },
  { at: '东西是同一个', set: 'views', dur: 7.5 },
  { at: '不靠哪一个心才存在', set: 'still', dur: 7.5 },
  { at: '心要被东西染上颜色', set: 'dye', dur: 7.5 },
  { at: '心怎样波动，原人总是知道', set: 'known', dur: 7.5 },
  { at: '心不能自己照亮自己', set: 'dark', dur: 7 },
  { at: '又看清自己，又看清外面', set: 'either', dur: 7.5 },
  { at: '这个心由另一个心来看', set: 'chain', dur: 7.5 },
  { at: '觉知自己并不走来走去', set: 'bowlful', dur: 7 },
  { at: '心夹在中间', set: 'between', dur: 7 },
  { at: '数不清的习气把心染得五颜六色', set: 'house', dur: 8.5 },
  { at: '看清了心和原人的差别', set: 'lookup', dur: 7 },
  { at: '心就朝着分辨', set: 'slope', dur: 7.5 },
  { at: '中间有空隙的时候', set: 'gaps', dur: 7.5 },
  { at: '连最高的洞察也不想从中得到什么', set: 'cloudrain', dur: 7.5 },
  { at: '烦恼和业都止息了', set: 'washed', dur: 7 },
  { at: '盖着的、脏着的都去掉了', set: 'vast', dur: 7.5 },
  { at: '三德该做的都做完了', set: 'spun', dur: 7.5 },
  { at: '走到最后回头看', set: 'lookback', dur: 7.5 },
  { at: '三德对原人已经没有用处', set: 'return', dur: 7.5 },
  { at: '这就是独存', set: 'alone', dur: 9 },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, seg, sky } = K;
  const Y = more(K), { bank, bee, boat, bowl, cloud, crystal, cut, dash, deer, dim, fire, flame, flower, glow, ground, hut, lake, lamp, leaves, lion, lotus, mat, mind, mirror, night, open, ox, pad, peak, pot, prints, reeds, rope, roots, seed, seer, shape, shore, sit, smoke, soil, stem, thorn, tree, tufts, words, bird } = Y;
  const block = (P, c, l = PALE, a = 0.9, w = 1.4) => { path(P); g.closePath(); fill(c); ink(l, a, w); };

  return {
    // 五个来处：巢里刚破壳的鸟、一株药草、念出的一串话、火边的苦行、静水边坐着的人
    fivefold({ s, now }) {
      sky(1); hills(112, L, R, 0.7); ground(120, '#17213c'); ground(186, '#1c2743'); const T = (n) => ramp(s, n * 1.15 - 0.5, 0.7 + n * 1.15), X = [62, 128, 268, 200, 336], Z = [262, 170, 170, 262, 262], O = (n, f) => { glow(X[n], Z[n] - 34, 70, 60, n === 3 ? ORA : GOLD, 0.45 * T(n)); dim(0.16 + 0.84 * T(n), () => at(X[n], Z[n], 0, () => { g.scale(1.55, 1.55); f(); })); };
      O(1, () => { for (const [a, h] of [[-0.55, 40], [0, 54], [0.55, 42]]) at(0, 0, a, () => { path([[0, 0], [0, -h]]); ink(LEAF, 1, 2); for (let n = 1; n < 5; n++) for (const e of [-1, 1]) { ell(e * 7, -h * n * 0.2, 7, 3, -e * 0.5); fill('#3b7a66'); ink(LEAF, 1, 0.9); } }); });
      O(2, () => sit(0, 0, now, { k: 0.95 })); if (T(2) > 0.1) words(276, 140, 330, 44, T(2), now, GOLD, 4, 14);
      O(0, () => { path([[-16, -8], [-14, -26], [-8, -34], [0, -37], [8, -34], [14, -26], [16, -8]]); g.closePath(); fill('#cfd8ee'); ink('255,255,255', 1, 1.2); const c = T(0); path([[4, -36], [1, -30], [5, -26], [1, -20], [4, -16]]); ink('60,70,110', c, 1.6); path([[5, -26], [10, -24], [12, -20]]); ink('60,70,110', c, 1.2); light(4, -26, 2.2, GOLD, c); shape([[-32, -14], [-26, 4, 0, 4], [26, 4, 32, -14], [0, -4, -32, -14]]); g.closePath(); fill('#5d4d2e'); ink(STRAW, 1, 1.4); for (let n = 0; n < 15; n++) { const [u, v] = RND[n + 5]; seg(-28 + u * 40, -10 + v * 9, -14 + u * 42, -8 + (1 - v) * 9, STRAW, 0.9, 1.1); } });
      O(3, () => { fire(12, 0, 17, 40, now); sit(-24, 0, now, { k: 0.75 }); });
      O(4, () => { ell(0, 1, 36, 7); fill('#2a62a8'); ink(LAMP, 1, 1.1); sit(0, -8, now, { k: 0.95, gold: T(4) }); });
    },
    // 金光从地里流进来，把一个空空的牛形一点点灌满
    fillup({ s, now }) {
      soil(216); sky(0.6); ground(216, '#33262e'); const k = ramp(s, 0.6, 6); dim(1 - 0.8 * k, () => bird(70, 190, 1.7, now * 5 * (1 - k))); dim(0.2, () => ox(238, 214, 1.5, 0)); g.save(); g.beginPath(); g.rect(100, 224 - 150 * k, 300, 160 * k); g.clip(); ox(238, 214, 1.5, 0); g.restore(); glow(238, 170, 60 + 70 * k, 40 + 40 * k, GOLD, 0.5 * k); for (let m = 0; m < 5; m++) { const P = curve(-60 + m * 40, 280 - m * 3, 120 + m * 20, 270 - m * 6, 194 + m * 22, 214, 26); path(P); ink(GOLD, 0.4, 2); for (let n = 0; n < 4; n++) { const [x, y] = P[Math.floor(mod(now * 0.35 + n / 4 + m * 0.13, 1) * 26)]; light(x, y, 2.6, GOLD, 0.95); } }
    },
    // 从上往下看的水田：田埂挖开一个口子，沟里的水自己流进来，漫过秧苗
    field({ s, now }) {
      sky(1); hills(74, L, R, 0.7); const o = ramp(s, 1.6, 2.6), k = ramp(s, 2.4, 7); g.fillStyle = '#3a2e2c'; g.fillRect(L, 84, R - L, 600); block([[L, 92], [R, 92], [R, 130], [L, 130]], '#2a62a8', LAMP); for (let n = 0; n < 26; n++) { const x = L + mod(n * 49 + now * 26, 1240); seg(x, 100 + (n % 4) * 7, x + 24, 100 + (n % 4) * 7, LAMP, 0.6, 1.2); } const G = 176;
      g.save(); g.beginPath(); g.rect(L, 146, R - L, 500); g.clip(); if (k > 0) { ell(G, 146, 560 * k, 150 * k); fill('#235596'); ink(LAMP, 0.9, 1.6); for (let n = 0; n < 5; n++) { const t = mod(now * 0.25 + n / 5, 1); g.beginPath(); g.ellipse(G, 146, 560 * k * t, 150 * k * t, 0, 0.3 + n * 0.1, Math.PI - 0.4); ink(LAMP, 0.5 * (1 - t), 1.2); } } g.restore();
      for (let r = 0; r < 5; r++) for (let n = -14; n < 26; n++) { const x = n * 32 + r * 9, y = 172 + r * 21, wet = Math.hypot((x - G) / 560, (y - 146) / 150) < k; for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 2, y - 7, x + e * (wet ? 4 : 7), y - (wet ? 14 : 7)); ink(wet ? LEAF : STRAW, wet ? 1 : 0.6, 1.5); } }
      for (const [a, b] of [[L, G - 17], [G + 17, R]]) block([[a, 146], [a, 132], [b, 131], [b + (b < G ? 4 : 0), 147]], '#6a4c3a', ORA); dim(1 - o, () => block([[G - 18, 147], [G - 18, 131], [G + 18, 131], [G + 18, 147]], '#6a4c3a', ORA)); if (o > 0.02) { g.fillStyle = `rgba(42,98,168,${o})`; g.fillRect(G - 14, 128, 28, 22); for (let n = 0; n < 4; n++) { const y = 128 + mod(now * 24 + n * 7, 24); seg(G - 9 + n * 6, y, G - 9 + n * 6, y + 7, LAMP, 0.9 * o, 1.6); } for (const [x, y] of [[214, 136], [226, 139], [220, 131]]) { ell(x, y, 8 * o, 5 * o); fill('#7a5a46'); ink(ORA, 1, 1); } } glow(136, 134, 44, 36, LAMP, 0.5); mind(136, 122, 9, now, { gold: k });
    },
    // 许多点小光各做各的：划船、汲水、看花、放牛；几条细光都从同一个人那里来
    many({ s, now }) {
      sky(1); hills(110, L, R, 0.7); lake(118, now, 0.1); bank(170); const k = ramp(s, 0.4, 3.6), P = [[52, 118], [354, 112], [48, 238], [352, 232]]; boat(52, 134, 0.8, 0); lotus(354, 140, 1); pot(74, 252, 46); g.save(); g.translate(388, 0); g.scale(-1, 1); g.restore(); deer(330, 248, 0.75, now, 0); P.forEach(([x, y], n) => { const t = ramp(k, n * 0.16, 0.5 + n * 0.16), Q = curve(200, 218, (200 + x) / 2, (218 + y) / 2 - 22, x, y, 24); path(part(Q, t)); if (t > 0.01) ink(GOLD, 0.22, 1.2); const m = Q[Math.floor(mod(now * 0.4 + n * 0.2, 1) * 24 * t)]; if (t > 0.05) light(m[0], m[1], 2, GOLD, 1); const e = ramp(t, 0.7, 1); if (e > 0) { glow(x, y, 32, 28, LAMP, 0.5 * e); mind(x + Math.sin(now * (1 + n * 0.3) + n) * 5 * e, y, 7, now + n, { a: e }); } }); glow(200, 220, 60 + 30 * k, 50 + 24 * k, GOLD, 0.6 * k); sit(200, 244, now, { k: 1.45, gold: k });
    },
    // 四个罐子越积越满；中间那一个，下面的罐子一直是空的
    store({ s, now }) {
      night(200); const k = ramp(s, 0.4, 6.2); [40, 120, 200, 280, 360].forEach((x, n) => { const me = n === 2, f = (0.55 + 0.4 * RND[n + 3][0]) * k; if (me) glow(x, 160, 80, 90, GOLD, 0.5 * k); open(x, 254, 66, 70, () => { for (let m = 0; m < 46; m++) { const [u, v] = RND[m + n * 40], y = -4 - (m / 46) * 58; if (me || m / 46 > f) break; ell(-28 + u * 56, y - v * 3, 5, 3.6, u * 3); fill(['#8f6c3c', '#7a3a30', '#5f5a80'][m % 3]); ink([STRAW, RED, '176,166,220'][m % 3], 1, 1); } }); if (!me) for (let m = 0; m < 3; m++) { const u = mod(now * 0.7 + m / 3 + n * 0.21, 1); ell(x, lerp(156, 214, u * u), 3.6, 2.8); fill(`rgba(${[STRAW, RED, '176,166,220'][m]},${1 - ramp(u, 0.85, 1)})`); } mat(x, 158, 0.9); mind(x, me ? 143 : 143 + Math.sin(now * 3 + n) * 3, 8, now + n, { gold: me ? 0.4 + 0.6 * k : 0, red: n === 1 || n === 4 ? 0.4 : 0 }); });
    },
    // 三堆石子：白的、黑的、白黑混着的；瑜伽士面前只有一碗清水
    white({ s, now }) {
      night(196); const T = (n) => ramp(s, 0.2 + n * 1.2, 1.7 + n * 1.2); [[52, 0], [146, 1], [240, 2]].forEach(([x, c], i) => { mind(x, 156, 8, now + i); glow(x, 156, 36, 30, LAMP, 0.4); let m = 0; for (let r = 0; r < 5; r++) for (let n = 0; n < 6 - r; n++, m++) { const t = cl(T(i) * 21 - m), w = c === 0 || (c === 2 && (m * 7) % 3 !== 0 && m % 2 === 0); if (!t) continue; const X = x + (n - (5 - r) / 2) * 13 + (RND[m][0] - 0.5) * 4, Z = lerp(176, 252 - r * 10, t); ell(X, Z, 7.6, 5.8, RND[m][1]); fill(w ? '#e4eaf8' : '#11131f'); ink(w ? '255,255,255' : '150,150,176', 1, 1.2); } }); const k = T(3); glow(346, 210, 70, 60, GOLD, 0.6 * k); sit(346, 200, now, { k: 1.2, gold: k }); shape([[310, 232], [314, 256, 330, 258], [362, 258], [378, 256, 382, 232]]); g.closePath(); fill('#5a3a2c'); ink(ORA, 1, 1.5); ell(346, 232, 36, 7); fill('#3a7ccc'); ink('220,238,255', 1, 1.4); seg(326, 232, 352, 231, '255,255,255', 0.8 * k, 1.2);
    },
    // 同一块地埋着好几样种子；雨下来，只有一样发芽
    rain({ s, now }) {
      sky(0.8); hills(160, L, R, 0.5); soil(186); const k = ramp(s, 0.4, 1.8), z = ramp(s, 2.2, 6.6); cloud(120, 50, 170, 0.98); cloud(290, 58, 190, 0.98); for (let n = 0; n < 60; n++) { const [u, v] = RND[n], x = L + (u * 7 % 1) * (R - L); const y = 80 + mod(v + now * 0.9, 1) * 104; seg(x, y, x - 1.5, y + 11, LAMP, 0.8 * k, 1.5); } for (let n = -9; n < 20; n++) { const x = 30 + n * 42, q = mod(n, 3), y = 214 + (mod(n * 5, 4)) * 8; if (q === 1) { glow(x, y, 26, 22, GOLD, 0.5 * z); at(x, y, 0, () => { if (z > 0.02) { const h = (y - 186 + 44) * z; path(curve(0, -3, -4, -h * 0.5, 2, -h, 10)); ink(LEAF, 1, 2.6); for (const e of [-1, 1]) { ell(2 + e * 10 * z, -h - 2, 10 * z, 4.4 * z, -e * 0.45); fill('#3b7a66'); ink(LEAF, 1, 1.1); } roots(0, 3, 24 * z, z * 0.7, STRAW); } ell(0, 0, 8, 6, 0.5); fill('#8f6c3c'); ink(STRAW, 1, 1.5); }); } else if (q === 0) { ell(x, y, 6, 6); fill('#6e3440'); ink(PINK, 1, 1.4); } else { block([[x - 9, y], [x, y - 5], [x + 9, y], [x, y + 5]], '#3c3a5c', '176,166,220', 1); } }
    },
    // 三座隔得很远的屋子，隔着雾；地底下同一条根连着，开出同一种花
    under({ s, now }) {
      sky(1); soil(196); const k = ramp(s, 0.4, 6), X = [58, 200, 342]; X.forEach((x, n) => hut(x - 14, 198, [0.8, 0.9, 0.75][n], now, 0.5)); for (const [x, h] of [[128, 104], [272, 86], [-20, 90], [414, 100], [560, 90], [-170, 100]]) peak(x, 198, 44, h); const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, 236 + Math.sin(x * 0.045) * 9]); const m = pts.filter(([x]) => x <= lerp(-40, 460, k)); path(m); ink('60,40,40', 1, 9); path(m); ink(STRAW, 1, 5); const [hx, hy] = m[m.length - 1]; glow(hx, hy, 44, 34, GOLD, 0.6); light(hx, hy, 4.4, GOLD, 1); X.forEach((x, n) => { const t = ramp(k, (x + 46) / 500, (x + 46) / 500 + 0.16), y0 = 236 + Math.sin((x + 22) * 0.045) * 9; if (t < 0.02) return; path(part(curve(x + 22, y0, x + 14, 190, x + 24, 152, 16), t)); ink(LEAF, 1, 2.6); if (t > 0.6) { flower(x + 24, 150, 17 * ramp(t, 0.6, 1), PINK, 7); glow(x + 24, 150, 30, 26, PINK, 0.4); } });
    },
    // 沿河往上走，转过一个弯又一个弯，河还是从更远的地方来
    upstream({ s, now }) {
      sky(1); ground(96, '#17213c'); peak(70, 98, 80, 46); peak(330, 98, 90, 56, '#1c2a50'); const k = ramp(s, 0.3, 6.8), C = (u) => [200 + Math.sin(u * 11 + 0.4) * lerp(100, 9, u ** 0.55), lerp(276, 97, u ** 0.6)], W = (u) => lerp(46, 2, u ** 0.5); const A = [], B = []; for (let n = 0; n <= 70; n++) { const u = n / 70, [x, y] = C(u); A.push([x - W(u), y]); B.unshift([x + W(u), y]); } path([[60, 700], ...A, ...B, [300, 700]]); g.closePath(); fill('#235596'); path(A); ink(LAMP, 1, 1.5); path(B); ink(LAMP, 1, 1.5); for (let n = 0; n < 18; n++) { const u = 1 - mod(n / 18 + now * 0.05, 1), [x, y] = C(u), w = W(u); seg(x - w * 0.5, y, x + w * 0.3, y, LAMP, 0.6, 1.2); } const S = (u) => { const [x, y] = C(u); return [x + W(u) + lerp(20, 3, u ** 0.5), y]; }; for (let n = 0; n < 24; n++) { const u = n / 24 * 0.95; if (u > k * 0.95) break; const [x, y] = S(u), r = lerp(3, 0.9, u ** 0.5); ell(x, y, r, r * 0.6); fill(`rgba(${LAMP},0.8)`); } const [x, y] = S(k * 0.95), r = lerp(10, 4.4, k ** 0.6); glow(x, y - r, r * 5, r * 4, LAMP, 0.5); mind(x, y - r, r, now); tufts(200, 262, 14); const f = ramp(s, 5.6, 7.4); path(curve(200 + 6, 98, 196, 78, 214, 60, 10)); dash(() => ink(LAMP, 0.8 * f, 1.4), [2, 5]);
    },
    // 四根柱子撑着一座草仓；柱子一根根抽掉，整座仓塌了、散了
    props({ s, now }) {
      sky(1); hills(214, L, R, 0.6); ground(224); const T = (n) => ramp(s, 0.8 + n * 0.8, 1.4 + n * 0.8), f = ramp(s, 3.7, 4.5), z = ramp(s, 4.5, 6.6); [118, 172, 228, 282].forEach((x, n) => at(x, 246, (n < 2 ? -1 : 1) * T(n) * 1.45, () => { dim(1 - 0.85 * z, () => { block([[-6, 0], [-5, -78], [5, -78], [6, 0]], '#5a4034', ORA, 1, 1.6); ell(0, 0, 11, 3); fill('#4a4458'); }); })); const y = lerp(0, 78, f * f); dim(1 - 0.8 * z, () => at(200, 168 + y, f * 0.05, () => { block([[-104, 0], [-104, -8], [104, -8], [104, 0]], '#6a4c3a', ORA, 1, 1.6); path([[-84, -8], [-90, -44], [90, -44], [84, -8]]); g.closePath(); fill('#4a3b28'); ink(STRAW, 1, 1.5); for (let n = -8; n <= 8; n++) seg(n * 10, -8, n * 10.8, -44, STRAW, 0.5, 1); g.beginPath(); g.moveTo(-106, -40); g.quadraticCurveTo(-60, -92, 0, -98); g.quadraticCurveTo(60, -92, 106, -40); g.closePath(); fill('#5d4d2e'); ink(STRAW, 1, 1.8); for (let n = -7; n <= 7; n++) seg(n * 5, -96, n * 14, -42, STRAW, 0.45, 1); })); if (f > 0.5) { Y.dust(200, lerp(236, 170, z), 60 + 170 * z, 20 + 70 * z, (1 - z * 0.6), now, STRAW, 120, 1.8); } sit(38, 256, now, { gold: z });
    },
    // 水里的花苞、水面上正开的、沉下去的残花：一点光顺着时间照过去
    bud({ s, now }) {
      sky(1); hills(70, L, R, 0.6); cut(118, 246, now, 0.12, 0.5); const q = cl(s / 6.2), x = lerp(48, 356, ease(q)), a = (X) => 0.14 + 0.86 * cl(1.5 - Math.abs(x - X) / 60); const near = [[66, 206, 0], [200, 118, 1], [334, 236, 2]]; for (const [X] of near) glow(X, X === 200 ? 100 : 214, 60, 50, GOLD, 0.7 * (a(X) - 0.14)); path(curve(66, 246, 60, 224, 66, 206, 10)); ink(LEAF, 1, 2.4); dim(a(66), () => lotus(66, 206, 1.15, { open: 0.02 })); path(curve(200, 246, 192, 180, 200, 122, 14)); ink(LEAF, 1, 2.4); pad(146, 124, 30); pad(262, 124, 34); dim(a(200), () => lotus(200, 118, 1.7)); path(curve(334, 246, 350, 200, 322, 214, 12)); ink('150,130,110', 1, 2.2); dim(a(334), () => { for (const [X, Z, r] of [[300, 240, 0.3], [318, 244, -0.4], [352, 242, 0.5], [372, 240, -0.2]]) { ell(X, Z, 13, 5, r); fill('#5a4450'); ink('176,140,150', 1, 1.2); } at(322, 218, 2.5, () => { for (const e of [-0.7, 0, 0.7]) { ell(e * 12, -10, 5, 12, e); fill('#5a4450'); ink('176,140,150', 1, 1.2); } }); }); light(x, 44, 6, GOLD, 1); glow(x, 44, 44, 36, GOLD, 0.5); path([[x, 54], [x, 104]]); dash(() => ink(GOLD, 0.7, 1.4), [3, 5]);
    },
    // 白、橙、灰紫三股草绳盘在一起，盘成一只结实的篮子
    coil({ s, now }) {
      night(222); const k = ramp(s, 0.3, 6.2), m = 13, q = k * m; for (let n = 0; n < m; n++) { const t = cl(q - n); if (!t) break; const y = 246 - n * 10, w = 58 + 34 * Math.sin((n / m) * 2.5 + 0.35), c = STRAND[n % 3]; if (n === m - 1 || n >= Math.floor(q)) { ell(200, y - 5, w, 9); fill('#0f1730'); ink(c, 0.7, 2); } const e = lerp(-w, w, t); path(curve(200 - w, y, 200 - w + (e + w) / 2, y + 13 * t, 200 + e, y, 14)); ink('14,20,38', 1, 13); path(curve(200 - w, y, 200 - w + (e + w) / 2, y + 13 * t, 200 + e, y, 14)); ink(c, 1, 9); for (let d = -w + 6; d < e - 4; d += 11) { const Z = y + 6.5 * (1 - (d / w) ** 2); seg(200 + d - 2, Z - 3.6, 200 + d + 3, Z + 3.6, '24,30,56', 0.8, 1.4); } } const top = 246 - Math.min(m - 1, Math.floor(q)) * 10, l = 1 - ramp(k, 0.92, 1); [[20, 150, 0], [390, 110, 1], [30, 60, 2]].forEach(([x, y, i]) => { path(curve(x, y, (x + 200) / 2, y - 40 + Math.sin(now + i) * 6, i === 1 ? 262 : 140, top, 26)); ink(STRAND[i], l, 7); }); glow(200, 190, 150, 100, GOLD, 0.5 * ramp(k, 0.9, 1));
    },
    // 同一头鹿：狮子看见的是吃的，另一头鹿看见的是伴，坐着的人只是看着
    views({ s, now }) {
      sky(1); hills(120, L, R, 0.7); ground(130, '#17213c'); tufts(150, 262, 26); const T = (n) => ramp(s, 0.3 + n * 1.9, 1.8 + n * 1.9), c = [RED, PINK, LAMP], a = [T(0) * (1 - T(1)), T(1) * (1 - T(2)), T(2)]; [[200, 160]].forEach(([x, y]) => a.forEach((v, n) => glow(x, y, 80, 60, c[n], 0.75 * v))); deer(200, 190, 1.05, now, 0); at(56, 206, 0, () => lion(0, 0, 0.9, now)); g.save(); g.translate(358, 184); g.scale(-1, 1); deer(0, 0, 0.8, now); g.restore(); sit(200, 262, now, { k: 1.1 }); [[94, 176, 158, 166], [322, 146, 240, 150], [200, 228, 200, 198]].forEach(([x, y, X, Z], n) => { const t = T(n); path([[x, y], [lerp(x, X, t), lerp(y, Z, t)]]); if (t > 0.02) dash(() => ink(c[n], 0.5 + 0.5 * a[n], 2.2), [4, 6]); });
    },
    // 看花的人走进屋里去了，那朵莲花还在月亮底下开着
    still({ s, now }) {
      sky(1); moon(262, 48, 0.75); hills(120, L, R, 0.8); lake(130, now, 0.06); pad(226, 188, 32); pad(334, 190, 34); glow(280, 160, 90, 70, PINK, 0.4); lotus(280, 182, 1.9); path([[L, 176], [110, 178], [170, 214], [190, 270], [190, 700], [L, 700]]); g.closePath(); fill('#15203b'); path([[L, 176], [110, 178], [170, 214], [190, 270]]); ink(PALE, 0.9, 1.4); const k = ramp(s, 2.4, 5.6); hut(46, 222, 1.35, now, 0.3 + 0.7 * k); mat(142, 246, 1); const x = lerp(142, 46, k), y = lerp(230, 210, k); if (k < 0.98) { glow(x, y, 50, 42, LAMP, 0.5); mind(x, y, 9, now); } prints(Array.from({ length: Math.floor(k * 6) }, (_, n) => [128 - n * 15, 246 - n * 4]), LAMP, 0.7, 0.8); path([[152, 224], [248, 172]]); dash(() => ink(LAMP, 0.95 * ramp(s, 0.4, 1.2) * (1 - ramp(s, 2, 2.6)), 1.7), [3, 5]);
    },
    // 两块白布：一块浸进染缸再提起来，成了红的；另一块没浸，还是白的
    dye({ s, now }) {
      night(206); const d = ramp(s, 0.5, 2.2) - ramp(s, 3.2, 5.8), k = ramp(s, 2, 3); for (const x of [40, 226, 372]) { path([[x, 250], [x + 1, 40]]); ink('110,80,64', 1, 6); } path(curve(40, 50, 210, 58, 372, 50, 24)); ink('206,170,116', 1, 2.6); const cloth = (x, y, c, l, h) => { const P = [], Q = []; for (let n = 0; n <= 8; n++) { P.push([x - 38 + n * 9.5, y + 54]); Q.unshift([x - 38 + n * 9.5, y + 54 + h + Math.sin(now * 1.6 + n * 0.9) * 3]); } block([...P, ...Q], c, l, 1, 1.5); for (let n = 0; n <= 16; n++) { const w = Math.sin(now * 1.6 + n * 0.45) * 3; seg(x - 38 + n * 4.75, y + 54 + h + w, x - 38 + n * 4.75, y + 63 + h + w, l, 0.9, 1.2); } for (let n = 1; n < 8; n += 2) seg(x - 38 + n * 9.5, y + 60, x - 38 + n * 9.5 + Math.sin(now * 1.6 + n) * 2, y + 48 + h, l, 0.35, 1.1); }; cloth(302, 0, '#dbe3f4', '255,255,255', 96); const y = d * 84; g.save(); g.beginPath(); g.rect(L, -200, R - L, 412); g.clip(); cloth(132, y, k > 0.5 ? '#a8455c' : '#dbe3f4', k > 0.5 ? PINK : '255,255,255', 96); g.restore(); for (const e of [-30, 30]) seg(132 + e, 53, 132 + e, 54 + y, '206,170,116', 1, 1.8); ell(132, 212, 62, 10); fill('#c04a66'); ink(PINK, 1, 1.5); if (y > 60) { g.save(); g.beginPath(); g.rect(94, 180, 76, 33); g.clip(); g.restore(); } shape([[70, 212], [72, 262, 104, 264], [160, 264], [192, 262, 194, 212], [184, 226, 132, 226], [80, 226, 70, 212]]); g.closePath(); fill('#5a3a2c'); ink(ORA, 1, 1.6); if (k > 0.5) for (let n = 0; n < 4; n++) { const u = mod(now * 0.8 + n * 0.27, 1); const y0 = 152 + y; ell(108 + n * 16, lerp(y0, 210, u * u), 2, 3.4); fill(`rgba(${PINK},${y > 50 ? 0 : 1})`); }
    },
    // 水面平、乱、发红、又乱：上面那点光一动不动，每一样都照见
    known({ s, now }) {
      const w = 0.04 + 1.15 * ramp(s, 1.6, 3.2) - 0.15 * ramp(s, 4, 5), r = ramp(s, 4, 5.4); shore(140, now, w, { red: r > 0.4 ? 1 : 0 }); seer(200, 58, 14); for (let n = 0; n < 9; n++) { const x = 40 + n * 40, y = 164 + (n % 3) * 26, t = ramp(s, 0.2 + n * 0.1, 1.2 + n * 0.1); path([[200 + (x - 200) * 0.12, 76], [lerp(200, x, t), lerp(76, y, t)]]); dash(() => ink(GOLD, 0.5, 1.2), [2, 6]); ell(x, y + Math.sin(now * 3 + n) * 5 * w, 7, 2.4); fill(`rgba(${GOLD},${0.9 * t})`); }
    },
    // 山洞里一潭水，全黑，自己照不亮自己；金光到了，才看见它
    dark({ s, now }) {
      const k = ramp(s, 2.6, 6); g.fillStyle = '#070b18'; g.fillRect(L, -400, R - L, 1200); g.save(); g.beginPath(); g.moveTo(L, 300); g.lineTo(L, 60); g.quadraticCurveTo(60, 10, 200, 8); g.quadraticCurveTo(340, 10, R, 60); g.lineTo(R, 300); g.closePath(); dim(0.1 + 0.9 * k, () => { fill('#232d50'); ink(PALE, 0.9, 1.6); }); g.restore(); dim(0.1 + 0.9 * k, () => { for (const [x, h] of [[30, 44], [84, 28], [320, 36], [372, 52], [-90, 60], [500, 54]]) block([[x - 34, 0], [x - 26, 14 + h * 0.3], [x - 12, 18 + h * 0.5], [x - 4, 24 + h], [x + 5, 20 + h * 0.8], [x + 12, 16 + h * 0.4], [x + 36, 8 + h * 0.2], [x + 44, 0]], '#1a2342', PALE, 0.5); shape([[46, 206], [60, 172, 128, 180], [190, 160, 262, 170], [350, 168, 366, 204], [352, 240, 276, 236], [220, 252, 150, 240], [66, 244, 46, 206]]); g.closePath(); fill('#2a62a8'); ink(LAMP, 1, 1.8); for (let n = 0; n < 5; n++) seg(110 + n * 12, 184 + n * 10, 290 - n * 8, 184 + n * 10, LAMP, 0.55, 1.1); }); for (let n = 0; n < 4; n++) seg(90 + n * 50, 196 + (n % 2) * 16, 124 + n * 50, 197 + (n % 2) * 16, LAMP, 0.45 * (1 - k), 1.2); shape([[46, 206], [60, 172, 128, 180], [190, 160, 262, 170], [350, 168, 366, 204], [352, 240, 276, 236], [220, 252, 150, 240], [66, 244, 46, 206]]); g.closePath(); ink(LAMP, 0.3, 1.2); const y = lerp(-20, 78, k); glow(284, y, 190 * k + 1, 150 * k + 1, GOLD, 0.5 * k); seer(284, y, 13, k); if (k > 0.4) mirror(284, 206, 10, 0, now, ramp(k, 0.4, 1));
    },
    // 船上的光低头看自己的影子，花就暗了；抬头看花，影子就没了
    either({ s, now }) {
      const f = ramp(s, 3.4, 4.8), a = ramp(s, 0.3, 1.2) * (1 - f); shore(120, now, 0.05); boat(112, 158, 1.25, 0); glow(112, 138, 56, 46, LAMP, 0.45); mind(112, 138, 10, now); glow(112, 216, 70, 40, LAMP, 0.6 * a); dim(0.12 + 0.88 * a, () => { mind(112, 216, 10, now, { m: 0 }); path(curve(56, 186, 112, 170, 168, 186, 12)); ink(ORA, 0.8, 1.6); path(curve(60, 188, 112, 206, 164, 188, 12)); ink(ORA, 0.8, 1.4); }); path([[112, 150], [112, 204]]); dash(() => ink(LAMP, 0.95 * a, 1.8), [3, 5]); bank(246); glow(306, 120, 90, 80, PINK, 0.65 * f); path(curve(306, 250, 298, 190, 306, 128, 14)); ink(LEAF, 0.25 + 0.75 * f, 3); dim(0.15 + 0.85 * f, () => flower(306, 122, 38, PINK, 7, 0.1)); path([[126, 136], [262, 124]]); dash(() => ink(PINK, 0.95 * f, 1.8), [3, 5]);
    },
    // 一个看一个，后面又要一个，排到山那边还没完；最后的记忆乱成一团
    chain({ s, now }) {
      night(120); const m = 11, k = ramp(s, 0.2, 4.6) * m, z = ramp(s, 4.6, 6.8), P = (n) => { const u = 1 - 0.8 ** n; return [lerp(48, 392, u), lerp(248, 128, u), lerp(1.4, 0.12, u)]; }; for (let n = m - 1; n >= 0; n--) { const t = cl(k - n), [x, y, q] = P(n); if (!t) continue; if (n) { const [X, Z, Q] = P(n - 1); path(curve(x, y - 16 * q, (x + X) / 2, (y + Z) / 2 - 46 * q, X, Z - 22 * Q, 16)); dash(() => ink(ORA, 0.9 * t, 1.7), [3, 4]); } dim(t, () => sit(x, y, now + n, { k: q })); } for (let n = 0; n < 7; n++) { const c = [LAMP, ORA, PINK, LEAF, STRAW, '176,166,220', RED][n], P = []; for (let m = 0; m <= 60; m++) { const t = m / 60; P.push([200 + Math.sin(t * (5 + n) + n * 2 + now * 0.2) * (120 - n * 9) + Math.sin(t * 17 + n) * 18, 66 + Math.cos(t * (7 + n * 1.3) + n * 3 + now * 0.3) * 32 + Math.sin(t * 21 + n * 2) * 9]); } path(part(P, z)); ink(c, 0.9, 2.2); }
    },
    // 金光没有走动；碗里的水一静，它的样子就在碗里了
    bowlful({ s, now }) {
      sky(1); ground(222); const k = ramp(s, 1.4, 5.4); seer(244, 52, 14); shape([[92, 172], [100, 246, 160, 254], [240, 254], [300, 246, 308, 172]]); g.closePath(); fill('#5a3a2c'); ink(ORA, 1, 2); for (const y of [208, 214]) { path(curve(104, y - 6, 200, y + 14, 296, y - 6, 16)); ink(ORA, 0.55, 1.2); } ell(200, 172, 108, 30); fill('#235596'); g.save(); ell(200, 172, 108, 30); g.clip(); for (let n = 0; n < 9; n++) { const p = []; for (let x = 90; x <= 310; x += 5) p.push([x, 146 + n * 7 + Math.sin(x * 0.09 + now * 3 + n) * 4.6 * (1 - k)]); path(p); ink(LAMP, 0.75 - 0.35 * k, 1.3); } mirror(244, 172, lerp(9, 14, k), 1 - k, now); g.restore(); ell(200, 172, 108, 30); ink('255,214,150', 1, 2.2); glow(200, 172, 120, 50, GOLD, 0.4 * k);
    },
    // 一块水晶夹在金光和红花中间：左边染成金的，右边染成红的
    between({ s, now }) {
      night(214); const a = ramp(s, 0.4, 2.8), b = ramp(s, 2.6, 5.4); seer(52, 130, 13); path(curve(348, 250, 342, 190, 348, 140, 12)); ink(LEAF, 1, 3); flower(348, 132, 34, RED, 7, 0.2); glow(348, 132, 70, 60, RED, 0.45); for (let n = -1; n < 2; n++) { path([[72, 134 + n * 8], [lerp(72, 148, a), 164 + n * 26]]); ink(GOLD, 0.7 * a, 1.8); path([[316, 138 + n * 8], [lerp(316, 256, b), 166 + n * 26]]); ink(RED, 0.8 * b, 1.8); } glow(160, 180, 70, 80, GOLD, 0.45 * a); glow(240, 180, 70, 80, RED, 0.4 * b); g.save(); g.beginPath(); g.rect(L, -300, 200 - L, 900); g.clip(); crystal(200, 248, 2.2, '255,206,110', a); g.restore(); g.save(); g.beginPath(); g.rect(200, -300, 700, 900); g.clip(); crystal(200, 248, 2.2, RED, b); g.restore();
    },
    // 柱、梁、椽、草顶一样样凑起来，挂上各色的布；屋子好了，金光在里面
    house({ s, now }) {
      sky(1); hills(200, L, R, 0.6); ground(220); const T = (n) => ramp(s, 0.2 + n * 1, 1.2 + n * 1), D = (n, f) => { const t = T(n); if (t) at(0, -60 * (1 - t), 0, () => dim(t, f)); }, wood = (a, b, c, d, w = 8) => { seg(a, b, c, d, ORA, 1, w + 2.4); seg(a, b, c, d, '90,64,52', 1, w); }; const k = T(6); glow(200, 190, 130, 90, GOLD, 0.7 * k); D(0, () => { for (const x of [92, 164, 236, 308]) wood(x, 248, x, 138); }); D(1, () => { wood(82, 138, 318, 138); wood(92, 244, 308, 244, 6); }); D(2, () => { for (const [a, b] of [[74, 146], [326, 146]]) wood(a, b, 200, 56, 6); wood(200, 138, 200, 60, 6); }); D(3, () => { block([[60, 148], [128, 88], [200, 42], [272, 88], [340, 148], [318, 144], [200, 66], [82, 144]], '#5d4d2e', STRAW, 1, 1.8); block([[82, 144], [200, 66], [318, 144]], '#4c4028', STRAW, 0.9, 1.4); for (let n = -9; n <= 9; n++) seg(200 + n * 5, 68 + Math.abs(n) * 4, 200 + n * 12, 142, STRAW, 0.5, 1); }); D(4, () => { [[92, 164], [164, 236], [236, 308]].forEach(([a, b], i) => { const P = curve(a, 146, (a + b) / 2, 184, b, 146, 10); path(P); ink(LEAF, 1, 1.8); P.forEach(([x, y], n) => flower(x, y, 7.5, [RED, LAMP, ORA, PINK, STRAW, LEAF, '176,166,220'][(n + i * 3) % 7], 5, n)); }); }); const y = lerp(20, 200, k); if (k > 0) { light(200, y, 11, GOLD, k); glow(200, y, 60, 60, GOLD, 0.5 * k); } if (k < 1) seer(200, 20, 9, 1 - k);
    },
    // 起先一直盯着水里那团影子；后来抬头，看见上面的才是
    lookup({ s, now }) {
      shore(140, now, 0.4); const k = ramp(s, 2, 4.4), f = ramp(s, 4, 6.4); seer(252, 56, lerp(9, 17, f), 0.55 + 0.45 * f); mirror(252, 196, 13, 0.5, now, 1 - 0.65 * f); bank(232); reeds(238); const e = [lerp(236, 238, k), lerp(200, 72, k)]; path([[118, 226], [lerp(118, e[0], 0.98), lerp(226, e[1], 0.98)]]); dash(() => ink(k > 0.6 ? GOLD : LAMP, 0.95, 1.9), [4, 6]); sit(108, 256, now, { k: 1.35, gold: f });
    },
    // 山坡上的水顺着坡往下流，流进低处一大片静水，金光就在那里
    slope({ s, now }) {
      sky(1); hills(150, L, R, 0.6); const f = (x) => (x < 60 ? 92 + (x - 60) * 0.12 : x < 250 ? 92 + ((x - 60) / 190) ** 1.25 * 112 : 204), k = ramp(s, 0.3, 5); g.fillStyle = '#1d4a86'; g.fillRect(238, 200, 700, 500); for (let n = 0; n < 5; n++) seg(250, 200 + n * 9, R, 200 + n * 9, LAMP, 0.9 - n * 0.17, 1.4); const T = []; for (let x = L; x <= 262; x += 6) T.push([x, f(x)]); path([...T, [262, 216], [284, 236], [290, 700], [L, 700]]); g.closePath(); fill('#2a2438'); path(T); ink(PALE, 0.95, 1.6); const W = T.filter(([x]) => x >= -200 && x <= lerp(20, 262, k)); path(W.map(([x, y]) => [x, y - 3])); ink('58,124,204', 1, 9); path(W.map(([x, y]) => [x, y - 6])); ink(LAMP, 1, 1.7); for (let n = 0; n < 12; n++) { const x = mod(n * 34 + now * 60, 400) - 160; if (x < lerp(20, 262, k)) seg(x, f(x) - 4, x + 12, f(x + 12) - 4, '255,255,255', 0.8, 1.4); } const z = ramp(s, 4, 7); seer(330, 90, 11 + 4 * z); mirror(330, 238, 11, 0.5 * (1 - z), now, 0.3 + 0.7 * z); const x = lerp(20, 290, k); glow(x, f(x) - 16, 44, 38, LAMP, 0.5); mind(x, f(x) - 16, 9, now, { gold: z }); tree(-60, 90, 0.8, now); tree(8, 88, 0.6, now);
    },
    // 石板路的缝里又冒出红色的刺草；火把它们一丛丛烧掉
    gaps({ s, now }) {
      sky(1); hills(150, L, R, 0.7); ground(176, '#1a2440'); const E = [-150, -60, 24, 116, 196, 292, 376, 470, 560, 660]; const u = ramp(s, 0.1, 1.7), b = (x) => ramp(s, 3 + (x + 20) * 0.008, 3.9 + (x + 20) * 0.008); block([[L, 214], [R, 214], [R, 700], [L, 700]], '#33262e', ORA, 0.6); E.forEach((x, n) => { const X = E[n + 1] ?? R; { const [q, w, z] = RND[n + 33]; block([[x + 9, 224], [x + 16 + q * 8, 210 + w * 8], [(x + X) / 2, 208 + z * 8], [X - 16 - w * 8, 212 + q * 6], [X - 7, 226], [X - 12, 246], [(x + X) / 2, 252 - q * 6], [x + 12, 244]], '#4a5684', PALE, 1, 1.6); } for (let m = 0; m < 3; m++) seg(x + 20 + m * 20, 222 + m * 5, x + 34 + m * 20, 223 + m * 5, PALE, 0.4, 1); const t = b(x); dim(1 - ramp(t, 0.3, 0.9), () => { for (const e of [-1, 0, 1]) thorn(curve(x, 236, x + e * 9, 196, x + e * 24, 158 - (e ? 0 : 26), 18), u, RED, 2.6); }); if (t > 0 && t < 1) flame(x, 232, 60 * Math.sin(Math.PI * t), now, 1, n); if (t > 0.6) smoke(x, 204, 36, now + n, 0.6 * (1 - ramp(s, 6.4, 7.4))); }); const x = lerp(-20, 340, ramp(s, 3, 6.6)); glow(x, 192, 50, 42, GOLD, 0.5); mind(x, 194, 9.6, now, { gold: 0.6 });
    },
    // 一片大云，下起金色的雨，落遍山、树和水；坐着的人什么也不要
    cloudrain({ s, now }) {
      sky(1); peak(60, 200, 110, 70); peak(344, 200, 110, 60, '#1c2a50'); ground(200); tree(34, 214, 0.75, now); tree(366, 214, 0.75, now); const k = ramp(s, 0.3, 3), r = ramp(s, 2.4, 5); glow(200, 70, 300 * k + 1, 90 * k + 1, GOLD, 0.45 * k); for (const [x, y, w] of [[-90, 70, 220], [70, 58, 200], [330, 58, 200], [500, 72, 220], [200, 70, 260]]) cloud(x + (x < 200 ? -1 : 1) * 140 * (1 - k) * (x === 200 ? 0 : 1), y, w, 0.98); for (let n = 0; n < 130; n++) { const [u, v] = RND[n + 9], x = L + ((n + u) / 130) * (R - L), y = 98 + mod(v + now * 0.6, 1) * 168; seg(x, y, x, y + 11, GOLD, 0.85 * r, 1.6); } glow(200, 232, 90, 60, GOLD, 0.5 * r); sit(200, 256, now, { k: 1.35, gold: r });
    },
    // 雨过的地方，红火一处处灭了，乱脚印也冲平了
    washed({ s, now }) {
      sky(1); hills(140, L, R, 0.7); ground(170, '#1a2440'); const k = ramp(s, 0.6, 5.4), r = 1 - ramp(s, 5.4, 6.8); for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 31]; ell(L + ((n + u) / 46) * (R - L), 200 + v * 58, 4.6, 2.6, w * 3); fill(`rgba(${RED},${0.75 * (1 - k)})`); } [[-120, 210], [50, 216], [140, 196], [262, 200], [350, 222], [500, 208], [620, 220]].forEach(([x, y], n) => { const t = ramp(k, (n % 5) * 0.13, 0.4 + (n % 5) * 0.13); glow(x, y - 16, 50, 40, RED, 0.5 * (1 - t)); if (t < 0.97) fire(x, y, 18, 50 * (1 - t) + 2, now, 1 - t); smoke(x, y, 44, now + n, Math.sin(Math.PI * t)); }); for (let n = 0; n < 100; n++) { const [u, v] = RND[n + 9], x = L + ((n + u) / 100) * (R - L), y = mod(v + now * 0.7, 1) * 260; seg(x, y, x, y + 11, GOLD, 0.75 * r, 1.5); } g.save(); g.globalAlpha = k; for (let n = 0; n < 22; n++) { const [u, v] = RND[n + 61]; Y.tuft(L + ((n + u) / 22) * (R - L), 196 + v * 62, 1.1); } g.restore(); glow(200, 226, 70, 56, GOLD, 0.55 * k); sit(200, 252, now, { k: 1.35, red: 0.4 * (1 - k), gold: k });
    },
    // 云都散了，天大得没有边；剩下没知道的，只有一只萤火虫那么一点
    vast({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 5); for (let n = 0; n < 420; n++) { const [u, v, w] = RND[n % 400], x = L + mod(u * 1.7 + n * 0.0137, 1) * (R - L), band = n % 2, y = band ? 90 + (x - 200) * -0.12 + (v - 0.5) * 76 : v * 220; ell(x, y, 0.6 + w * 1.3, 0.6 + w * 1.3); fill(`rgba(${n % 5 ? LAMP : GOLD},${k * (0.4 + 0.6 * w)})`); } for (let n = 0; n < 9; n++) glow(-240 + n * 110, 142 - n * 13, 110, 46, '150,170,230', 0.3 * k); for (const [x, y, w, e] of [[60, 60, 230, -1], [210, 104, 260, -1], [330, 52, 230, 1], [-120, 90, 260, -1], [520, 90, 260, 1], [340, 140, 220, 1]]) cloud(x + e * 620 * k, y, w, 0.98); lake(206, now, 0.03); path([[L, 240], [R, 240]]); bank(244); glow(120, 226, 70, 56, GOLD, 0.6 * k); sit(120, 260, now, { k: 1.25, gold: k }); const f = ramp(s, 5, 6.4), x = 306 + Math.sin(now * 0.9) * 9, y = 232 + Math.sin(now * 1.6) * 4; at(x, y, 0, () => dim(f, () => { glow(0, 0, 16, 14, LEAF, 0.9); ell(-3, -2, 4, 1.8, 0.2); fill('#20283e'); ink(PALE, 1, 0.9); light(2.4, 0, 1.8, '220,255,150', 1); }));
    },
    // 陶轮带着三道颜色转，越转越慢；罐子做好了，轮子就停了
    spun({ s, now }) {
      night(200); const k = ramp(s, 0.2, 5), v = 1 - ramp(s, 3.6, 6.6), a = s < 6.6 ? s * 3 - (Math.max(0, s - 3.6) ** 2) * 0.5 : 15.3; block([[190, 262], [193, 226], [207, 226], [210, 262]], '#5a4034', ORA); ell(200, 222, 112, 24); fill('#3a3040'); ink(ORA, 1, 1.8); [[104, 21], [80, 16.5], [56, 12]].forEach(([w, h], i) => { for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(200, 221, w, h, 0, a + n * 2.09, a + n * 2.09 + 1.5); ink(STRAND[i], 1, 5); } g.beginPath(); g.ellipse(200, 221, w, h, 0, 0, TAU); ink(STRAND[i], 0.3, 1.2); }); ell(200, 232, 114, 24); ink(LAMP, 0.35 * v, 1.2); const h = lerp(24, 84, k), w = lerp(46, 40, k); shape([[200 - w * 0.6, 219], [200 - w * 1.25, 219 - h * 0.45, 200 - w * 0.5, 219 - h * 0.8], [200 - w * 0.62, 219 - h], [200, 222 - h, 200 + w * 0.62, 219 - h], [200 + w * 0.5, 219 - h * 0.8], [200 + w * 1.25, 219 - h * 0.45, 200 + w * 0.6, 219]]); g.closePath(); fill('#7a5240'); ink(ORA, 1, 1.8); ell(200, 219 - h, w * 0.6, 5); fill('#2a1c1c'); ink(ORA, 1, 1.4); for (let n = 1; n < 5; n++) { path(curve(200 - w * 0.7, 219 - h * n * 0.16, 200, 226 - h * n * 0.16, 200 + w * 0.7, 219 - h * n * 0.16, 10)); ink(ORA, 0.45, 1); } glow(200, 170, 110, 90, GOLD, 0.5 * (1 - v)); seer(330, 60, 11);
    },
    // 一步步走上山顶，回头一望，来时的脚印一个接一个全看清了
    lookback({ s, now }) {
      sky(1); hills(196, L, R, 0.6); ground(236); const P = [[L, 700], [L, 250], [-20, 250], [60, 232], [120, 200], [180, 176], [230, 136], [290, 104], [330, 92], [372, 100], [440, 170], [560, 240], [R, 262], [R, 700]]; block(P, '#22305a', PALE, 0.95, 1.6); const Q = [[-10, 249], [60, 232], [120, 200], [180, 176], [230, 136], [290, 104], [330, 92]], F = (u) => { const q = cl(u) * 5.999, n = Math.floor(q); return [lerp(Q[n][0], Q[n + 1][0], q - n), lerp(Q[n][1], Q[n + 1][1], q - n)]; }; const k = ramp(s, 0.2, 4.4), b = ramp(s, 4.6, 7) * 18; for (let n = 0; n < 18; n++) { const u = (n + 0.4) / 18, [x, y] = F(u); if (u > k) break; const t = cl(b - (17 - n)); glow(x, y + 7, 22, 18, GOLD, 0.7 * t); ell(x, y + 8 + (n % 2) * 4, 5 + t * 1.6, 3 + t); fill(t > 0.5 ? `rgb(${GOLD})` : `rgba(${LAMP},0.4)`); } const [x, y] = F(k); glow(x, y - 14, 60, 50, b > 1 ? GOLD : LAMP, 0.5); mind(x, y - 14, 10.4, now, { gold: ramp(s, 4.4, 6) });
    },
    // 白、橙、灰紫三股水往回流，流进远处的大海；金光还在原处
    return({ s, now }) {
      sky(1); lake(120, now, 0.06); bank(154, 0); const k = ramp(s, 1.4, 6.6); [[60, 0.1], [200, 0], [340, -0.1]].forEach(([x0, e], i) => { const C = (u) => [lerp(x0, 200 + (i - 1) * 46, u) + Math.sin(u * 7 + i * 2) * 20 * (1 - u), lerp(300, 150, u ** 0.8)], A = [], B = []; for (let n = 0; n <= 40; n++) { const u = lerp(k * 0.985, 1, n / 40), [x, y] = C(u), w = lerp(19, 4, u); A.push([x - w, y]); B.unshift([x + w, y]); } if (k < 0.98) { path([...A, ...B]); g.closePath(); fill(`rgba(${STRAND[i]},0.75)`); ink(STRAND[i], 1, 1.4); for (let n = 0; n < 6; n++) { const u = lerp(k, 1, mod(now * 0.25 + n / 6, 1)), [x, y] = C(u), w = lerp(12, 2, u); seg(x - w, y, x + w, y, '20,28,54', 0.6, 1.3); } } const D = []; for (let n = 0; n <= 40; n++) D.push(C(n / 40)); path(D); dash(() => ink(PALE, 0.3 * k, 1.1), [2, 6]); glow(200 + (i - 1) * 60, 140, 70 * k + 1, 16 * k + 1, STRAND[i], 0.6 * Math.sin(Math.PI * k)); }); seer(200, 58, lerp(11, 16, k));
    },
    // 回到第 1 章开头的湖边：水静了，草垫空着，树、湖、岸都慢慢退去，只剩那一点光
    alone({ s, now }) {
      const a = 1 - ramp(s, 3.4, 7.4), k = ramp(s, 3, 8), w = 0.5 * (1 - ramp(s, 0.2, 2.6)); sky(1); dim(a, () => { hills(150, L, R, 0.8); lake(150, now, w); mirror(284, 192, 9 + 2 * (1 - w * 2), w * 1.2, now, 0.9); bank(226); reeds(232); tree(-60, 236, 1.2, now); tree(420, 236, 1.1, now); mat(120, 250, 1.25); dim(1 - ramp(s, 1.8, 4), () => { glow(120, 230, 54, 44, GOLD, 0.45); mind(120, 231, 9, now, { gold: 0.9 }); }); }); seer(lerp(284, 200, k), lerp(62, 130, k), lerp(8, 22, k));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS.map((b) => ({ p: {}, ...b })), start: START, sets }, opt);
