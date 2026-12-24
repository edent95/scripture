// 《申命记》第 34 章故事版的画面：摩西上尼波山，看见整片地，死在那里；没有人知道他的坟；约书亚接下去。全书最后一章，收得很安静。
// view() 是这一章的主景：站在尼波山上朝西看，右边是北（雪山，但），正前面是山地，再过去是大海，左边是南（黄褐的南地和死海），脚下近处是约旦河和耶利哥的棕树。
// dies 是重点：地一层层暗下去，山上那一点光留到最后，也慢慢淡了；地上只留下他的杖。不画坟，不画圈。
// 光色照第 1、23 章：摩西 金加杖，约书亚 天蓝（接过去以后外面带一层金）。上帝没有样子，只有光。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CREAM, JOSHUA, LEAF, SAND, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(3407); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '上了尼波山', set: 'climb', dur: 8, p: {} },
  { at: '上帝把整片地指给他看', set: 'land', dur: 10, p: {} },
  { at: '这就是我向亚伯拉罕', set: 'oath', dur: 9, p: {} },
  { at: '摩西就死在那里', set: 'dies', dur: 11, p: {} },
  { at: '没有人知道他的坟墓', set: 'valley', dur: 9, p: {} },
  { at: '为他哀哭了三十天', set: 'weep', dur: 9, p: {} },
  { at: '约书亚', set: 'joshua', dur: 8.5, p: {} },
  { at: '面对面认识的', set: 'face', dur: 9, p: {} },
  { at: '再也没有人像他', set: 'last', dur: 13, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = late(K), { M, J, X, beam, bend, fade, glow, one, shape } = W;
  const veil = (y0, y1, a, c = '11,13,28') => { if (a > 0.003) { const q = g.createLinearGradient(0, y0, 0, y0 + 26); q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(1, `rgba(${c},${a})`); g.fillStyle = q; g.fillRect(L, y0, R - L, y1 - y0); } };
  /** 山脊一层：从 y 往下填满 */
  const layer = (y, h, c, line, seed, a = 0.8) => { const P = []; for (let x = L; x <= R; x += 12) P.push([x, y - h * (0.5 + 0.28 * Math.sin(x * 0.017 + seed) + 0.16 * Math.sin(x * 0.043 + seed * 2.3) + 0.06 * Math.sin(x * 0.11 + seed))]); path([...P, [R, 700], [L, 700]]); g.closePath(); fill(c); path(P); ink(line, a, 1.4); };
  /** 从尼波山看过去的整片地。n 北、w 西边的海、t 南、j 近处的河与耶利哥：各亮起几成；d = 三层各暗下去几成 [远, 中, 近] */
  const view = (now, { n = 1, w = 1, t = 1, j = 1, d = [0, 0, 0], day = 1 } = {}) => {
    sky(1); { const q = g.createLinearGradient(0, -40, 0, 124); q.addColorStop(0, 'rgba(70,84,140,0)'); q.addColorStop(1, `rgba(255,186,120,${0.62 * day * (1 - d[0])})`); g.fillStyle = q; g.fillRect(L, -40, R - L, 164); }
    glow(190, 118, 230, 0.6 * w * day * (1 - d[0]), GOLD);
    g.fillStyle = '#28527e'; g.fillRect(L, 108, R - L, 60); if (w > 0) { for (let m = 0; m < 80; m++) { const x = 190 + (RND[m] - 0.5) * 620, y = 110 + RND[m + 80] * 14; seg(x, y, x + 8 + RND[m + 160] * 14, y, '255,226,170', 0.75 * w * (0.6 + 0.4 * Math.sin(now * 1.6 + m)), 1.1); } } seg(L, 108, R, 108, '255,226,180', 0.3 + 0.6 * w, 1.3); veil(96, 168, Math.max(0.62 * (1 - w), 0.9 * d[0]));
    layer(142, 34, '#3a5a58', LEAF, 2.1, 0.7); fade((0.12 + 0.88 * n) * (1 - 0.88 * d[0]), () => { for (const [x, y, u, v] of [[286, 134, 40, 44], [342, 136, 52, 64], [410, 136, 46, 50], [500, 138, 60, 54]]) { shape([[x - u, y], [x - u * 0.4, y - v * 0.5, x - 4, y - v], [x + u * 0.3, y - v * 0.55, x + u, y]]); g.closePath(); fill('#4a6076'); ink(CREAM, 0.9, 1.3); path([[x - u * 0.27, y - v * 0.62], [x - 4, y - v], [x + u * 0.22, y - v * 0.64], [x + 5, y - v * 0.56], [x - 5, y - v * 0.68]]); g.closePath(); fill('rgba(240,244,255,0.95)'); } }); layer(156, 30, '#33604c', LEAF, 4.4, 0.8); fade(n, () => { for (const [x, y, z] of [[270, 152, 0.36], [346, 154, 0.4], [430, 154, 0.4]]) M.hamlet(x, y, z, '255,214,130', 1 - d[0]); }); veil(104, 226, 0.6 * d[0]);
    layer(182, 30, '#3f5a44', '196,206,150', 0.9, 0.8); fade(t * (1 - 0.8 * d[1]), () => { const P = []; for (let x = L; x <= 170; x += 10) P.push([x, 172 - 5 * Math.sin(x * 0.02 + 1) + Math.max(0, x - 40) * 0.17]); path([...P, [170, 230], [L, 230]]); g.closePath(); fill('#8c6446'); path(P); ink('250,210,160', 0.7, 1.2); }); fade(t, () => { for (let m = 0; m < 26; m++) { const x = L + RND[m + 300] * 520, y = 178 + RND[m + 330] * 12; shape([[x, y], [x + 9, y - 4, x + 20, y]]); ink('250,210,160', 0.6, 1); } }); for (const [x, y, z, b] of [[190, 170, 0.4, w], [246, 176, 0.45, n], [330, 174, 0.45, n], [480, 176, 0.5, n], [116, 176, 0.4, t]]) fade(b * (1 - 0.8 * d[1]), () => { M.hamlet(x, y, z, '255,214,130', 1 - d[1]); J.olive(x + 24, y + 3, 0.5, now); }); veil(134, 226, 0.45 * (1 - Math.max(n, w, t)) + 0.84 * d[1]);
    g.fillStyle = '#36553f'; g.fillRect(L, 192, R - L, 200); fade((0.25 + 0.75 * j) * (1 - 0.85 * d[2]), () => { shape([[L, 212], [-60, 200, 20, 204], [70, 208, 74, 214], [60, 224, -20, 226], [-120, 230, L, 228]]); g.closePath(); fill('#3a78a8'); ink(LAMP, 0.9, 1.3); shape([[70, 214], [120, 206, 170, 213], [230, 222, 300, 212], [380, 202, 460, 212], [600, 222, R, 212]]); ink('96,164,230', 1, 6); shape([[70, 212], [120, 204, 170, 211], [230, 220, 300, 210], [380, 200, 460, 210], [600, 220, R, 210]]); ink(LAMP, 0.7, 1); J.city(208, 204, 0.3, now, { lit: j * (1 - d[2]) }); for (const [x, y, z] of [[152, 205, 0.4], [166, 207, 0.46], [250, 207, 0.44], [264, 204, 0.38], [280, 206, 0.42]]) J.datePalm(x, y, z, now); }); veil(166, 300, 0.4 * (1 - j) + 0.86 * d[2]);
  };
  /** 尼波山顶：近处一道宽宽的山肩，左边低右边高 */
  const crest = () => { path([[L, 300], [L, 272], [-120, 262], [0, 256], [70, 244], [150, 240], [250, 241], [320, 234], [420, 228], [R, 220], [R, 300]]); g.closePath(); fill('#3a2f3c'); ink(SAND, 0.9, 1.6); for (let n = 0; n < 22; n++) { const x = -100 + n * 28 + RND[n + 700] * 12, y = 256 + RND[n + 730] * 26; path([[x, y], [x + 11, y + 3], [x + 19, y - 1]]); ink('20,16,26', 0.7, 1.2); } J.tufts(262, 14, now0, 24); };
  let now0 = 0;
  const staff = (x, y, a = 1) => fade(a, () => { path([[x, y], [x + 18, y - 2.6], [x + 34, y - 2], [x + 52, y - 5]]); ink('46,30,24', 1, 6); path([[x, y], [x + 18, y - 2.6], [x + 34, y - 2], [x + 52, y - 5]]); ink('214,164,96', 1, 3.6); });
  return {
    climb({ s, now }) {
      // 山下是帐棚和众人；一点金光离开他们，独自沿着山坡一步步往上，走到山肩上
      const k = ramp(s, 0.2, 7), P = bend([[60, 248], [130, 236], [196, 214], [238, 190], [262, 158], [300, 128], [342, 104]]), [x, y] = P(k); J.day(0.3); J.ridge(196, 44, { seed: 6 }); X.earth(196, '#332c3a', SAND, 0.4); path([[70, 300], [120, 246], [176, 214], [214, 188], [238, 152], [274, 122], [306, 94], [350, 88], [400, 92], [452, 80], [520, 104], [600, 150], [R, 190], [R, 300]]); g.closePath(); fill('#443746'); ink(SAND, 1, 1.8); for (let n = 0; n < 34; n++) { const u = 230 + RND[n] * 330, v = 130 + RND[n + 40] * 130; if (v > 330 - u) { path([[u, v], [u + 8, v + 13]]); ink('24,18,30', 0.6, 1.4); } } for (const [a, b, z] of [[-60, 226, 0.8], [30, 220, 0.75], [-150, 230, 0.9]]) X.longTent(a, b, z, 0.8); M.mass(-20, 246, 110, 14, 50, { r: 4.2, now, seed: 20 }); M.prints(P, k, GOLD, 1, 0.035); glow(x, y, 80, 0.7, GOLD); M.moses(x, y - 4, 1.5);
    },
    land({ s, now }) {
      // 山顶上，整片地一处接一处亮起来：北边的雪山，西边的大海，南边黄褐的荒地，近处的河和棕树
      now0 = now; view(now, { n: ramp(s, 0.8, 2.8), w: ramp(s, 2.8, 4.8), t: ramp(s, 4.6, 6.4), j: ramp(s, 6.2, 8.4) }); crest(); glow(108, 236, 80, 0.7, GOLD); M.moses(108, 240, 1.8);
    },
    oath({ s, now }) {
      // 地上先走来三点年老的光，后面跟着一长串、越来越多的光，铺满那片地；摩西往前走到山边，停住了
      push(ramp(s, 0.4, 4), 172, 198, 1.5); now0 = now; view(now, {}); const k = ramp(s, 0.4, 6); for (const [i, x1] of [[0, 150], [1, 186], [2, 222]]) { const q = ramp(s, 0.2 + i * 0.5, 2.6 + i * 0.5); glow(lerp(440, x1, q), 188, 24, 0.9, GOLD); one(lerp(440, x1, q), 188 + (i % 2) * 3, '255,232,190', 6.4, 1, now); } for (let n = 0; n < 99; n++) { const H = [[190, 178], [246, 184], [330, 182], [270, 160], [346, 162], [116, 184], [480, 184], [430, 162], [30, 186]][n % 9], q = cl(k * 1.9 - 0.4 - RND[n] * 0.6), z = Math.sin(Math.PI * q) * 10; if (q > 0) light(lerp(520, H[0] + (RND[n + 140] - 0.5) * 36, q), lerp(178, H[1] + RND[n + 280] * 9, q) + z * Math.sin(n), 2.7, LAMP, 0.95); } crest(); const m = ramp(s, 1, 5), x = lerp(150, 96, m); M.prints((t) => [lerp(260, x, t), lerp(250, 249, t)], 1, GOLD, 1, 0.12); glow(x, 236, 80, 0.7, GOLD); M.moses(x, 239, 1.8);
    },
    dies({ s, now }) {
      // 光在山上看着整片地：远处的海先暗，山地再暗，近处的河和棕树最后暗；只剩他自己亮着，然后也慢慢淡了，地上留下一根杖
      now0 = now; const d = [ramp(s, 0.8, 4), ramp(s, 2.6, 5.8), ramp(s, 4.4, 7.2)], o = ramp(s, 7, 10.4), h = ramp(s, 6.2, 7.4); view(now, { d, day: 1 }); crest(); veil(219, 300, 0.45 * d[2]); const x = 96, y = 239; glow(x, y, lerp(90, 150, d[2]) * (1 - 0.4 * o), 0.75 * (1 - o), GOLD); if (o < 1) light(x, y, 9, GOLD, 1 - o); if (h < 1) at(x + 13, y + 14, 1.5 * h, () => { path([[0, 0], [-1, -18], [1, -32], [0, -52]]); ink('46,30,24', 1, 6); path([[0, 0], [-1, -18], [1, -32], [0, -52]]); ink('214,164,96', 1, 3.6); }); else staff(x + 13, y + 14, 1 - 0.35 * o); beam(x, y, now, 0.35 * ramp(s, 6, 8) * (1 - ramp(s, 9, 10.8)), 26);
    },
    valley({ s, now }) {
      // 夜里的山谷，一点很轻的光从山上落下来，落进谷里；雾合上，草还是草，什么记号也没有
      const k = ramp(s, 0.4, 4), v = ramp(s, 3.6, 7.6); sky(1); layer(120, 54, '#2a2838', SAND, 1.4, 0.5); path([[L, 60], [-60, 84], [40, 120], [110, 176], [160, 214], [L, 260]]); g.closePath(); fill('#332c3c'); ink(SAND, 0.7, 1.5); path([[R, 56], [470, 78], [360, 116], [290, 172], [240, 214], [R, 260]]); g.closePath(); fill('#352e3e'); ink(SAND, 0.7, 1.5); shape([[L, 236], [40, 214, 200, 210], [360, 212, R, 236], [R, 300], [L, 300]]); g.closePath(); fill('#2a3a38'); ink(LEAF, 0.5, 1.2); J.tufts(222, 34, now, 80, LEAF); const x = lerp(318, 206, k), y = lerp(92, 206, k) - Math.sin(Math.PI * k) * 14; glow(x, y, 54, 0.8 * (1 - v), GOLD); for (let n = 0; n < 24; n++) { const t = RND[n] * TAU, z = RND[n + 30] * 15; ell(x + Math.cos(t) * z, y + Math.sin(t) * z * 0.6, 1.8, 1.8); fill(`rgba(255,226,150,${1 - v})`); } for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, x0 = 200 + e * lerp(520, 40 + RND[n + 60] * 330, ramp(s, 2.4, 7.4)) + Math.sin(now * 0.3 + n) * 8, y0 = 186 + RND[n + 80] * 50, w = 130 + RND[n + 100] * 90; const q = g.createRadialGradient(0, 0, 4, 0, 0, w); q.addColorStop(0, `rgba(176,186,214,${0.26 * ramp(s, 2.4, 6)})`); q.addColorStop(1, 'rgba(176,186,214,0)'); g.save(); g.translate(x0, y0); g.scale(1, 0.2); g.fillStyle = q; g.fillRect(-w, -w, w * 2, w * 2); g.restore(); }
    },
    weep({ s, now }) {
      // 平原上帐棚前，众人的灯压得很低；月亮从东到西走了好几回，由缺到圆；他们一直没有走开
      const k = cl(s / 7.6), h = (k * 3) % 1, v = ramp(s, 7.2, 8.8); J.day(0.02 + 0.4 * v); { const x = lerp(400, 0, s < 7.6 ? h : 0.5), y = 96 - Math.sin(Math.PI * (s < 7.6 ? h : 0.5)) * 56; K.moon(x, y, s < 7.6 ? Math.min(1, Math.sin(Math.PI * h) * 3) : 1 - v, 120); } if (v > 0) { glow(250, 140, 220, 0.8 * v, '255,190,120'); X.sun(250, lerp(170, 116, v), 13, now, v); } path([[210, 156], [270, 124], [310, 104], [360, 100], [430, 92], [540, 126], [R, 156]]); g.closePath(); fill('#2c2636'); ink(SAND, 0.7, 1.5); X.earth(156, '#28222e', SAND, 0.4); for (const [a, b, z] of [[50, 190, 1], [150, 184, 0.9], [260, 186, 0.95], [362, 190, 1], [-70, 192, 1], [480, 190, 1]]) X.longTent(a, b, z, 0.3); for (let n = 0; n < 110; n++) { const x = L * 0.8 + RND[n + 200] * 1100, y = 212 + RND[n + 330] * 46; light(x, y + Math.sin(now * 0.9 + n) * 0.8, 4.4, LAMP, 0.42 + 0.12 * Math.sin(now * 1.3 + n * 2) + 0.4 * v); const t = (now * 0.35 + RND[n + 460]) % 1; if (n % 2) { ell(x + 2, y + 6 + t * 12, 1.1, 1.9); fill(`rgba(170,206,255,${0.9 * (1 - t) * (1 - v)})`); } }
    },
    joshua({ s, now }) {
      // 先是一点金光挨着天蓝的光上；金光退去，天蓝的外面留下一层金；众人转过来，跟着他朝河边走
      const h = ramp(s, 0.2, 1.8), o = ramp(s, 2.4, 3.8), k = ramp(s, 3.8, 8); M.plains(now, { k: 0.2 + 0.2 * k }); const x = 200, y = lerp(222, 190, k); glow(x, y, 90, 0.75 * h, GOLD); if (o < 1) { glow(x - 34, y - 6, 60, 0.7 * (1 - o), GOLD); one(x - 34, y - 6, GOLD, 10, 1 - o, now); for (let n = 0; n < 26; n++) { const t = (now * 0.5 + RND[n]) % 1; ell(lerp(x - 28, x, t), y - 6 - Math.sin(Math.PI * t) * 16 + (RND[n + 30] - 0.5) * 8, 2, 2); fill(`rgba(255,226,150,${h * (1 - o) * Math.sin(Math.PI * t)})`); } } light(x, y, 13, GOLD, 0.55 * h); one(x, y, JOSHUA, 9.4, 1, now); for (let n = 0; n < 120; n++) { const q = cl(k * 1.3 - RND[n + 90] * 0.3), x0 = L * 0.7 + RND[n + 200] * 1000, y0 = 238 + RND[n + 330] * 28; light(lerp(x0, 200 + (x0 - 200) * 0.62, q), lerp(y0, 210 + RND[n + 330] * 48 + 6, q), 4.4, LAMP, lerp(0.5, 1, q)); }
    },
    face({ s, now }) {
      // 一团极大的、没有样子的光；一点小小的金光走到它跟前，不躲开，自己也亮起来
      const k = ramp(s, 0.4, 5), v = ramp(s, 4, 7.4); J.day(0.02); X.earth(212, '#2c2636', SAND, 0.4); glow(272, 130, 250, 1, GOLD); glow(272, 130, 150, 0.9, '255,232,180'); glow(272, 130, 80, 1, '255,246,224'); for (let n = 0; n < 60; n++) { const t = (now * 0.12 + RND[n]) % 1, a = RND[n + 70] * TAU, d = 60 + t * 190; ell(272 + Math.cos(a) * d, 130 + Math.sin(a) * d * 0.8, 1.7, 1.7); fill(`rgba(255,240,200,${0.9 * Math.sin(Math.PI * t)})`); } const x = lerp(20, 158, k), y = lerp(232, 206, k); M.prints((t) => [lerp(-80, x, t), lerp(238, y + 12, t)], 1, GOLD, 1, 0.07); glow(x, y, 40 + 60 * v, 0.9, GOLD); M.moses(x, y, 1.9);
    },
    last({ s, now }) {
      // 他做过的事一件件在夜空里浮现又淡去：埃及的冰雹与火、分开的海、火柱、两块石板；最后只剩山，山上没有人，山下的灯还亮着，一盏盏暗成安静的夜
      const q = ramp(s, 8.2, 12.6); J.day(0.06 * (1 - q)); const S = (n, x, y, draw) => { const a = ramp(s, 0.1 + n * 0.8, 1 + n * 0.8) * (1 - ramp(s, 6.4 + n * 0.3, 8.2 + n * 0.3)); if (a > 0.004) { glow(x, y - 18, 62, 0.45 * a, GOLD); fade(a, () => at(x, y + 6, 0, () => { g.scale(0.92, 0.92); draw(); seg(-38, 0, 38, 0, SAND, 0.8, 1.2); })); } };
      S(0, 58, 92, () => { X.pyramid(0, 0, 0.42); for (let n = 0; n < 16; n++) { const t = (now * 0.6 + RND[n]) % 1, u = -36 + RND[n + 20] * 72, v = lerp(-66, 0, t); if (n % 3) { ell(u, v, 1.8, 1.8); fill('rgba(232,240,255,0.95)'); } else seg(u + 3, v - 9, u, v, '255,170,90', 1, 1.8); } });
      S(1, 158, 92, () => { for (const e of [-1, 1]) { shape([[e * 12, 0], [e * 9, -30, e * 17, -48], [e * 26, -58, e * 32, -46], [e * 40, -40, e * 46, -46], [e * 48, -20, e * 46, 0]]); g.closePath(); fill('#2f66a4'); ink(LAMP, 1, 1.4); for (let n = 0; n < 3; n++) { shape([[e * 16, -10 - n * 12], [e * 27, -14 - n * 12 + Math.sin(now * 2 + n) * 2, e * 42, -9 - n * 12]]); ink(LAMP, 0.6, 1); } } for (let n = 0; n < 9; n++) { ell((RND[n + 40] - 0.5) * 15, -2 - n * 3.4, 2.2 - n * 0.12, 2.2 - n * 0.12); fill(`rgba(${LAMP},1)`); } });
      S(2, 252, 92, () => { for (let n = 0; n < 16; n++) { const u = Math.sin(n * 1.7 + now * 1.4) * 5, v = -n * 4.4; ell(u, v, 9 + (n % 3) * 2, 5); fill(['rgba(255,150,64,0.75)', 'rgba(255,196,96,0.75)', 'rgba(255,232,170,0.7)'][n % 3]); } });
      S(3, 342, 92, () => { for (const e of [-1, 1]) { path([[e * 15 - 13, 0], [e * 15 - 13, -38], [e * 15 - 7, -44], [e * 15 + 8, -44], [e * 15 + 13, -38], [e * 15 + 13, 0]]); g.closePath(); fill('#6d6680'); ink(CREAM, 1, 1.4); for (let r = 0; r < 4; r++) for (let m = 0; m < 3; m++) seg(e * 15 - 8 + m * 6, -34 + r * 8, e * 15 - 5 + m * 6, -33 + r * 8 + RND[m + r * 3] * 2, CREAM, 0.9, 1.2); } });
      path([[L, 214], [-160, 204], [-60, 196], [40, 178], [120, 150], [168, 134], [214, 128], [262, 132], [318, 126], [380, 148], [470, 184], [600, 202], [R, 210], [R, 300], [L, 300]]); g.closePath(); fill('#2e2738'); ink(SAND, lerp(0.9, 0.55, q), 1.7); for (let n = 0; n < 30; n++) { const u = 60 + RND[n + 500] * 320, v = 168 + RND[n + 540] * 50; path([[u, v], [u + 7, v + 12]]); ink('18,14,24', 0.6, 1.3); } glow(238, 136, 110, 0.3 * ramp(s, 7.6, 9.4) * (1 - ramp(s, 10, 12.6)), GOLD); X.earth(226, '#241f2c', SAND, 0.3); for (const [a, b, z] of [[40, 238, 0.7], [130, 240, 0.75], [300, 238, 0.7], [380, 240, 0.75], [-80, 240, 0.8], [500, 240, 0.8]]) X.longTent(a, b, z, lerp(0.8, 0.35, q)); for (let n = 0; n < 60; n++) light(L * 0.8 + RND[n + 600] * 1100, 246 + RND[n + 680] * 18, 3.6, LAMP, lerp(0.85, RND[n + 760] < 0.6 ? 0.1 : 0.55, cl(q * 1.4 - RND[n + 820] * 0.4)));
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
