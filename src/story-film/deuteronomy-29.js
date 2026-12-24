// 《申命记》第 29 章故事版的画面：旷野四十年没穿坏的鞋、今天站在这里的每一个人、还没出生的人、一条苦的根、焦土、隐藏的和显明的。
// 光色照第 1、23 章：摩西 金加杖，百姓 蓝白，外族人 浅陶色，敌人 暗红；流便、迦得、玛拿西 用 TRIBE。上帝没有样子，只有光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, GUEST, LEAF, SAND, STRAW, TRIBE, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(2903); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '从埃及说起', set: 'egypt', dur: 7.5, p: {} },
  { at: '旷野里的四十年', set: 'sandal', dur: 8, p: {} },
  { at: '他们的地，分给了流便', set: 'east', dur: 8, p: {} },
  { at: '从替你砍柴的到替你打水的', set: 'stand', dur: 8, p: {} },
  { at: '这约不单是和你们立的', set: 'future', dur: 8, p: {} },
  { at: '你们见过各国的偶像', set: 'idols', dur: 7, p: {} },
  { at: '恐怕你们中间有一条根', set: 'root', dur: 8, p: {} },
  { at: '心里还对自己说', set: 'alone', dur: 8, p: {} },
  { at: '会看见这片地', set: 'salt', dur: 8, p: {} },
  { at: '各国的人都要问', set: 'why', dur: 7.5, p: {} },
  { at: '从自己的土地上拔出来', set: 'uproot', dur: 7.5, p: {} },
  { at: '隐藏的事属于', set: 'hidden', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = late(K), { M, J, X, beam, bend, cloak, dusk, fade, glow, one, quad, sandal, shape, sheet } = W;
  return {
    egypt({ s, now }) {
      // 埃及的天黑下来，冰雹夹着火往下砸；暗红的灯一盏盏灭，另一边众人的灯还亮着
      const k = ramp(s, 0.4, 5); J.day(0.35 * (1 - k)); X.earth(156, '#4a3a34', SAND, 0.6); X.pyramid(286, 158, 0.72); X.pyramid(372, 158, 0.46); X.cloud(280, 34, 230, 46, now, 0.5 * k, k); for (let n = 0; n < 60; n++) { const t = (now * 0.8 + RND[n]) % 1, x = 190 + RND[n + 70] * 360, y = lerp(60, 238, t); if (n % 3) { ell(x, y, 2.6, 2.6); fill(`rgba(226,236,255,${0.9 * k})`); } else { seg(x + 5, y - 14, x, y, '255,170,90', 0.9 * k, 2.4); } } for (let n = 0; n < 34; n++) { const x = 196 + RND[n + 150] * 340, y = 196 + RND[n + 200] * 52, q = cl(k * 40 - n); if (q < 0.6) light(x, y, 4.6, FOE, 1 - q); else M.gone(x, y, 4, 0.5); } M.mass(48, 226, 96, 22, 46, { r: 4.3, now, seed: 14 }); M.recall(s, now);
    },
    sandal({ s, now }) {
      // 旷野里一条绕来绕去、长长的脚印；近处地上平放着一双鞋、一叠外衣，日头升落多少回，还是好好的
      const c = cl(s / 7) * 5, h = c % 1, a = Math.sin(Math.PI * h); M.wild(142, now, { k: 0.15 + 0.4 * (s < 7 ? a : 0.7) }); if (s < 7) X.sun(400 - h * 400, 120 - a * 90, 10, now, 0.9); const P = bend([[-60, 176], [70, 164], [180, 178], [120, 196], [40, 190], [150, 210], [300, 186], [380, 200], [330, 224], [440, 232]]); M.prints(P, cl(s / 6.6), SAND, 1.2, 0.018); glow(170, 242, 100, 0.5, GOLD); sandal(108, 236, 0.95, 0.1); sandal(116, 262, 0.95, 0.06); cloak(250, 260, 82);
    },
    east({ s, now }) {
      // 河东的地上，两群暗红的灯退走熄灭；三片地亮起三种颜色
      const k = ramp(s, 0, 2.6); dusk(now, 0.35, 120, '#3a3440', 6); J.river(now, 126, 146); [[78, TRIBE.reuben, 0], [204, TRIBE.gad, 1], [330, TRIBE.manasseh, 2]].forEach(([x, c, n]) => { const q = ramp(s, 2.4 + n * 1.1, 4.4 + n * 1.1); const D = (f, a) => { shape([[n ? x - 63 : L, 172], [x - 58 + n * 4, 200, x - 66, 224], [x - 60, 250, n ? x - 66 : L, 300], [n < 2 ? x + 60 : R, 300], [x + 66, 250, x + 60, 224], [x + 68 - n * 4, 200, n < 2 ? x + 63 : R, 172]]); g.closePath(); g.globalAlpha = a; fill(f); g.globalAlpha = 1; }; D('#39423a', 1); if (n) M.marks((t) => [x - 63 + Math.sin(t * 7) * 3, 176 + t * 84], 6, q, 0.55); if (q > 0) fade(q, () => { D(`rgb(${c})`, 0.24 * q); M.hamlet(x, 200, 0.62, c, 1); for (let m = 0; m < 7; m++) one(x - 34 + m * 11, 222 + (m % 3) * 11, c, 4.6, 1, now); }); }); for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (40 + RND[n] * 130), y = 186 + RND[n + 40] * 60, q = cl(k * 44 - n); if (q < 0.6) light(x, y, 4.6, FOE, 1 - q); else M.gone(x, y, 4, 0.7 * (1 - ramp(s, 2.6, 3.6))); }
    },
    stand({ s, now }) {
      // 众人一个个站进来，站成一大片；左边是砍柴的和一捆柴，右边是打水的和水罐；一道光落在他们中间
      const k = ramp(s, 0, 5); M.plains(now, { k: 0.3 }); beam(200, 226, now, 0.4 + 0.6 * k, 90); glow(200, 204, 90, 0.5, GOLD); M.moses(200, 200, 1.7); for (let n = 0; n < 120; n++) { const e = n % 2 ? 1 : -1, d = 24 + RND[n] * 340, y = 222 + RND[n + 130] * 34, r = [6, 4.4, 4.4, 2.8][n % 4], q = cl(k * 1.6 - RND[n + 260] * 0.6); if (Math.abs(e * d) > 118 && Math.abs(e * d) < 196 && y > 226) continue; light(200 + e * (d + (1 - q) * 200), y, r, n % 9 === 4 ? GUEST : LAMP, q); } for (let m = 0; m < 7; m++) { seg(26 + (m % 4) * 2, 256 - Math.floor(m / 4) * 6 - (m % 4) * 1.4, 74 + (m % 3) * 3, 254 - Math.floor(m / 4) * 6 - (m % 4) * 1.4, ['150,108,70', '180,134,90'][m % 2], 1, 4.4); } seg(46, 260, 46, 240, STRAW, 1, 2); one(90, 240, GUEST, 6.6, 1, now); X.pot(352, 258, 32); ell(352, 228, 6, 2); fill('#6fb0ee'); one(320, 242, GUEST, 6.6, 1, now);
    },
    future({ s, now }) {
      // 站着的这一群后面，一排又一排淡淡的光从地平线那边亮起来，一直排到看不见的地方
      const k = ramp(s, 0.6, 7); J.day(0.12); X.earth(110, '#262338', PALE, 0.3); glow(200, 108, 180, 0.6 * k, GOLD); for (let r = 11; r >= 0; r--) { const z = 1 - r / 12, y = lerp(114, 214, z * z), q = cl(k * 13 - r); if (q <= 0) continue; const N = Math.round(lerp(90, 34, z)); for (let n = 0; n < N; n++) { const x = L + ((n + 0.2 + RND[n + r * 37] * 0.6) / N) * (R - L); light(x, y + (RND[n + r * 37 + 400] - 0.5) * 9 * z, lerp(1.2, 3.2, z), '232,222,255', 0.62 * q); } } M.mass(200, 242, 360, 15, 110, { r: 4.6, now, seed: 70 }); M.moses(200, 232, 1.4);
    },
    idols({ s, now }) {
      // 路边一样样立着：木柱、石柱、银的、金的；一队光从旁边走过去，有一点停下来看
      const k = ramp(s, 0, 6.6); dusk(now, 0.22, 156, '#3a3032', 5); [[60, 'w', 0], [150, 's', 1], [262, '#a9b4cc', 2], [342, '#c8983e', 3]].forEach(([x, c, n]) => { for (let m = 0; m < 9; m++) light(x - 30 + RND[m + n * 9] * 60, 204 + RND[m + n * 9 + 50] * 12, 3.8, FOE, 0.9); if (c === 'w') J.asherah(x, 194, 0.95); else if (c === 's') J.baal(x, 196, 0.8, now, { fire: 1 }); else { glow(x, 160, 40, 0.4, n === 2 ? LAMP : GOLD); path([[x - 5, 196], [x - 4, 132 + n * 5], [x + 4, 132 + n * 5], [x + 5, 196]]); g.closePath(); fill(c); ink('255,250,226', 1, 1.4); for (const v of [146, 156, 184]) seg(x - 7, v + n * 2, x + 7, v + n * 2, '255,250,226', 0.9, 2.4); } }); const P = bend([[-140, 240], [60, 244], [220, 238], [380, 246], [560, 240]]); M.queue(P, 30, now, { r: 4.4, t0: 0.02 + k * 0.2, t1: 0.6 + k * 0.4 }); M.prints(bend([[180, 238], [250, 234], [300, 228]]), ramp(s, 3, 6.4), LAMP, 1, 0.08); one(lerp(180, 306, ramp(s, 3, 6.4)), lerp(238, 226, ramp(s, 3, 6.4)), LAMP, 7.4, 1, now);
    },
    root({ s, now }) {
      // 地底下一条暗色的根慢慢爬开，伸到好苗的脚下；上面长出一丛灰紫的苦草，两边的麦子蔫了
      const k = ramp(s, 0.2, 5), u = ramp(s, 3, 7); J.day(0.35); J.ridge(130, 36, { c: '#2a3c4c', seed: 3 }); g.fillStyle = '#4a372e'; g.fillRect(L, 150, R - L, 500); for (let n = 0; n < 90; n++) { ell(L + RND[n] * (R - L), 162 + RND[n + 100] * 120, 2 + RND[n + 200] * 3, 1.4 + RND[n + 200] * 2); fill('rgba(110,84,66,0.8)'); } seg(L, 150, R, 150, LEAF, 1, 2.4); M.wheat(70, 152, 150, now, 1.2 - 0.45 * u); M.wheat(330, 152, 150, now, 1.2 - 0.45 * u); const B = [[[200, 152], [202, 190], [190, 220], [196, 252]], [[201, 176], [170, 196], [130, 196], [84, 214]], [[200, 184], [236, 200], [280, 196], [326, 216]], [[196, 214], [160, 230], [128, 238], [104, 256]], [[196, 222], [232, 234], [264, 236], [300, 254]], [[140, 196], [120, 184], [96, 186], [60, 180]], [[268, 198], [290, 186], [320, 186], [356, 178]]]; B.forEach((p, i) => { const P = bend(p), Q = [], t1 = cl(k * 1.6 - (i ? 0.25 + i * 0.05 : 0)); if (t1 <= 0) return; for (let t = 0; t <= t1 + 0.001; t += 0.05) Q.push(P(t)); path(Q); ink('26,18,18', 1, i ? 6 : 9); path(Q); ink('136,122,92', 1, i ? 3 : 5); }); if (u > 0) for (let n = -3; n <= 3; n++) { const h = 56 * u * (1 - Math.abs(n) * 0.1), x = 200 + n * 9 * u, tx = 200 + n * 22 * u + Math.sin(now + n) * 2; shape([[200 + n * 2, 152], [x, 152 - h * 0.6, tx, 152 - h]]); ink('128,142,120', 1, 2.2); for (let m = 1; m < 5; m++) { const f = m / 5, px = lerp(200 + n * 2, tx, f), py = 152 - h * f; for (const e of [-1, 1]) { shape([[px, py], [px + e * 7, py - 6, px + e * 12, py - 2]]); ink('168,176,160', 1, 1.6); } } for (let m = 0; m < 4; m++) { ell(tx + (m % 2 ? 2 : -2), 150 - h - m * 3, 2, 2); fill('#a87ab8'); } }
    },
    alone({ s, now }) {
      // 一点光自己往岔路上走，觉得没事；天上的浓烟慢慢压到他头上，他的光熄成一圈
      const k = ramp(s, 0, 3.4), c = ramp(s, 2, 5.4), o = ramp(s, 5, 6.6); dusk(now, 0.24, 150); M.mass(40, 214, 70, 20, 34, { r: 4.3, now, seed: 33 }); const P = bend([[90, 220], [170, 234], [236, 222], [292, 214]]), [x, y] = P(k); M.prints(P, k, LAMP, 1, 0.07); X.cloud(300, lerp(-40, 116, c), 130, 44, now, 0.3, 1); for (let n = 0; n < 24; n++) { const t = (now * 0.3 + RND[n]) % 1; seg(236 + RND[n + 30] * 128, lerp(130, 196, t), 238 + RND[n + 30] * 128, lerp(138, 204, t), '196,90,76', 0.7 * c * Math.sin(Math.PI * t), 1.6); } if (o < 0.6) one(x, y, LAMP, 8, 1 - o, now); else M.gone(x, y, 7, 1);
    },
    salt({ s, now }) {
      // 青绿的地从中间往外变成灰白，盐和硫磺的壳裂开，冒着烟；远处来的几点光停在边上看
      const k = ramp(s, 0.2, 4.6); J.day(0.35); J.ridge(140, 44, { c: '#3a3440', seed: 8 }); J.ground(140, '#2b4438'); fade(1 - k, () => { J.tufts(150, 100, now, 100, LEAF); J.olive(80, 200, 1.4, now); J.olive(316, 196, 1.3, now); }); g.fillStyle = `rgba(146,138,134,${k})`; g.fillRect(L, 141, R - L, 500); fade(k, () => { for (let n = 0; n < 70; n++) { const x = L + RND[n] * (R - L), y = 152 + RND[n + 80] * 100; path([[x, y], [x + 14, y + 4], [x + 24, y - 2], [x + 38, y + 5]]); ink('70,62,66', 0.9, 1.4); ell(x + 10, y - 3, 7, 2.4); fill(n % 4 ? 'rgba(244,242,236,0.9)' : 'rgba(226,206,96,0.95)'); } for (const x of [80, 316]) { shape([[x, 200], [x - 2, 180, x + 2, 162]]); ink('40,32,34', 1, 5); seg(x, 178, x + 15, 164, '40,32,34', 1, 3); seg(x, 172, x - 13, 160, '40,32,34', 1, 3); } for (const x of [140, 230, 370]) J.smoke(x, 190, 90, now, 0.9); }); const m = ramp(s, 3.6, 6.8); [[24, 238, GUEST], [46, 250, GUEST], [76, 244, LAMP], [100, 254, LAMP]].forEach(([x, y, c]) => one(x - 150 * (1 - m), y, c, 6.6, 1, now));
    },
    why({ s, now }) {
      // 各种颜色的光从四面围过来，围着地上两块裂开的石板
      const k = ramp(s, 0, 4), b = ramp(s, 2.6, 4.4); dusk(now, 0.2, 150, '#57504f', 8); glow(200, 214, 80, 0.4, GOLD); for (const e of [-1, 1]) { at(200 + e * (30 + 5 * b), 224, e * 0.06 * b, () => { const D = () => { path([[-24, 26], [-25, -24], [-14, -32], [14, -33], [25, -22], [24, 26]]); g.closePath(); }; D(); fill('#6d6680'); ink('236,232,246', 1, 1.6); g.save(); D(); g.clip(); for (let r = 0; r < 5; r++) for (let m = 0; m < 5; m++) seg(-17 + m * 7, -20 + r * 9, -14 + m * 7, -17 + r * 9 + RND[m + r * 5] * 3, '246,240,226', 0.8, 1.3); path([[-4, -36], [4, -14], [-6, 2], [5, 14], [-2, 30]].map(([x, y]) => [x + e * 3, y])); ink('14,12,22', b, 4); g.restore(); }); } const C = [GUEST, '180,220,190', '214,190,240', FOE, '240,214,150', '170,210,240']; for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, x = 200 + Math.cos(t) * lerp(420, 132, k) * (1 + RND[n] * 0.35), y = 220 + Math.sin(t) * lerp(90, 34, k) + (RND[n + 30] - 0.5) * 8; if (y < 262) one(x, y, C[n % 6], 5.6, 1, now); }
    },
    uproot({ s, now }) {
      // 一棵橄榄树连根被拔起来，土往下掉；它飞过去，落在远处一片陌生的沙地上
      const a = ramp(s, 0.6, 2.8), b = ramp(s, 2.8, 6); J.day(0.25); J.ridge(156, 40, { seed: 4 }); X.earth(156, '#3f3a36', SAND, 0.5); path([[250, 300], [262, 214], [300, 190], [R, 186], [R, 300]]); g.closePath(); fill('#6a5440'); ink(SAND, 0.9, 1.3); J.city(362, 190, 0.34, now, { lit: 0.6 }); fade(a, () => { shape([[74, 238], [84, 226, 104, 230], [126, 224, 144, 236], [140, 250, 116, 247], [90, 252, 74, 238]]); g.closePath(); fill('#241a1a'); for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU; ell(110 + Math.cos(t) * (40 + RND[n] * 8), 238 + Math.sin(t) * (13 + RND[n + 9] * 4), 4 + RND[n + 40] * 4, 3 + RND[n + 40] * 2); fill(n % 2 ? '#7a5a44' : '#5f4636'); } }); for (let n = 0; n < 30; n++) { const t = n / 30; if (t < b) { ell(lerp(116, 300, t) + RND[n] * 6, 232 + RND[n + 60] * 14, 2.4, 1.7); fill('rgba(170,128,96,0.95)'); } } const x = lerp(110, 304, b), y = lerp(lerp(236, 186, a), 236, b) - Math.sin(Math.PI * b) * 40, r = Math.sin(Math.PI * b) * 0.5 + 0.5 * b; at(x, y, r, () => { for (let n = -4; n <= 4; n++) { shape([[n * 1.4, -4], [n * 5, 8, n * 6 + (n % 2) * 4, 22 + (n % 3) * 4]]); ink('150,108,76', a, 2.2); } J.olive(0, 0, 1.9, now); }); for (let n = 0; n < 26; n++) { const t = (now * 0.8 + RND[n]) % 1; if (b < 1) { ell(x + (RND[n + 30] - 0.5) * 40, y + 20 + t * 40, 2, 1.6); fill(`rgba(170,128,96,${a * (1 - t)})`); } } for (let n = 0; n < 8; n++) one(lerp(50 + RND[n + 300] * 110, 322 + RND[n + 310] * 74, b), lerp(246 + RND[n + 320] * 14, 216 + RND[n + 330] * 42, b), LAMP, 4.4, 1 - 0.4 * b, now);
    },
    hidden({ s, now }) {
      // 天上一层云后面透着光，看不清是什么；地上一张摊开的皮卷亮着，大人小孩都围着看
      const k = ramp(s, 1, 4.6); sky(1); glow(200, 26, 190, 0.8, GOLD); for (const [x, y, w] of [[60, 34, 130], [200, 44, 170], [340, 34, 130], [-120, 34, 150], [520, 34, 150]]) X.cloud(x, y, w, 34, now, 0.55); X.earth(160, '#2c2a3c', SAND, 0.4); glow(200, 206, 130, 0.7 * k, GOLD); fade(0.35 + 0.65 * k, () => sheet(200, 200, 132, 66, { done: 1, cols: 3, rows: 5 })); [[94, 214, 7], [112, 240, 4], [140, 250, 6.4], [168, 254, 3.6], [196, 250, 4], [226, 254, 6.4], [256, 248, 3.8], [284, 240, 7], [306, 216, 4.2], [74, 240, 6]].forEach(([x, y, r], n) => { const q = ramp(s, 1 + n * 0.25, 3 + n * 0.25); one(x + (x < 200 ? -1 : 1) * 160 * (1 - q), y, LAMP, r, 1, now); });
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
