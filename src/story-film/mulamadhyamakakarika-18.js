// 《中论颂》第 18 品的画面：找「我」、松开手、浪平下来。零件与光色照第 1 品（mula）。
// 这一品的说法：五盏灯 = 五蕴；拴在东西上的红线 = 「我的」；一层推一层的浪 = 戏论（和第 1 品行礼那一刻相同）；种子和芽 = 不一也不异；独觉 = 林子里的淡绿金光。
import { BODHI, GOLD, L, LAMP, PALE, R, RED, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '它就会有生有灭', set: 'five', dur: 8, p: {} },
  { at: '它就不会有五蕴的特征', set: 'apart', dur: 7.5, p: {} },
  { at: '自我和属于我的东西都平息了', set: 'mine', dur: 8, p: {} },
  { at: '也是找不到的', set: 'none', dur: 7.5, p: {} },
  { at: '里里外外都消尽了', set: 'fire', dur: 8, p: {} },
  { at: '而戏论在空性里止息', set: 'waves', dur: 8, p: {} },
  { at: '也没有任何无我', set: 'three', dur: 8, p: {} },
  { at: '可说的东西停止了', set: 'lake', dur: 8, p: {} },
  { at: '诸佛的教导有四种说法', set: 'fourways', dur: 9, p: {} },
  { at: '真实有什么特征', set: 'still', dur: 8, p: {} },
  { at: '它就不就是那个东西', set: 'sprout', dur: 8, p: {} },
  { at: '诸佛教导里的甘露', set: 'nectar', dur: 8, p: {} },
  { at: '自己一个人觉悟的人', set: 'forest', dur: 9, p: {} },
];

const sets = (K) => {
  const { g, at, ell, light, moon, path, seg, sky, water, dawn } = K;
  const M = mula(K), { T, faint, lean, motes, soil, grain, rice, plain, feet, who, lamp, pot, house, bank, smoke, waterlily } = M;
  const { veil, hills, flood, glow, enthroned, tree, monk } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]], trees = (y, xs = sides) => { for (const [x, k] of xs) tree(x, y, k); };
  const ghost = (x, y, a) => { if (a <= 0.02) return; for (let n = 0; n < 18; n++) { const q = n * 2.4 + T.now * 0.15, r = 8 + RND[n] * 21; ell(x + Math.cos(q) * r, y + Math.sin(q) * r, 1.7, 1.7); K.fill(`rgba(${LAMP},${a * (0.4 + 0.5 * RND[n + 30])})`); } };
  const still = (y) => { sky(1); hills(y - 14); water(0, 7, 0.012, y); };
  const scenes = {
    // 五盏灯轮流灭了又亮、亮了又灭，坐在后面的那个人也跟着一明一暗
    five: (t) => {
      plain(178, '#2a2826'); trees(186); const u = t(0, 1), on = (n) => (u >= 0.995 ? [1, 0, 1, 0, 0][n] : cl(0.5 + 1.6 * Math.sin(u * 15 + n * 1.9))); let sum = 0; [[56, 242], [126, 258], [200, 274], [274, 258], [344, 242]].forEach(([x, y], n) => { const q = on(n); sum += q; lamp(x, y, 1.75, q); smoke(x + 16, y - 20, 40, (1 - q) * 0.9); }); M.mat(200, 210, 20); who(200, 195, 0.18 + 0.82 * sum / 5, 7.6);
    },
    // 屋子（身心）退到一边去，原来的地方找不出一个「我」
    apart: (t) => {
      plain(186, '#28282a'); trees(194, [[-280, 0.9], [650, 0.95]]); const k = t(0.1, 0.6); house(lerp(200, 306, k), 236, 1.12, [1, 1, 1, 1, 1, 1], 1); who(110, 226, t(0.35, 0.5) * (1 - t(0.62, 0.85)), 7); ghost(110, 220, t(0.6, 0.85)); motes(110, 220, 24, 50, t(0.7, 1) * 0.8, 16); feet(26, 86, 262, t(0.35, 0.5) * 0.6);
    },
    // 拴着屋子、罐子、稻子的红线，一根根松开落到地上；东西都还在
    mine: (t) => {
      plain(178, '#2a2826'); trees(186, [[-260, 0.9], [560, 0.9], [680, 0.8]]); tree(290, 200, 0.95); house(82, 210, 0.74, [1, 1, 1, 1, 1, 1], 0.9); pot(58, 268, 40); pot(100, 274, 32); for (const x of [352, 368, 384]) rice(x, 214, 0.5, 9); pot(318, 270, 46);
      const P = [[140, 196], [112, 254], [296, 250], [350, 200]], C = [204, 232]; P.forEach(([x, y], n) => { const k = t(0.12 + n * 0.17, 0.32 + n * 0.17); path(Array.from({ length: 21 }, (_, i) => { const q = i / 20; return [lerp(C[0], lerp(x, lerp(C[0], x, 0.55), k), q), lerp(lerp(C[1], 262, k), lerp(y, 266 + (n % 2) * 8, k), q) + Math.sin(q * 9 + n) * 5 * k]; })); K.ink(RED, lerp(1, 0.55, k), 2.4); }); glow(C[0], C[1], 60, GOLD, 0.35 * t(0.7, 1)); who(C[0], C[1], 1, 7);
    },
    // 脚印一路走过来，停在树下；那里没有人，只有月光
    none: (t) => {
      plain(172, '#24302c'); moon(108, 62, 1); trees(180, sides); tree(282, 228, 1.45); const u = t(0.02, 0.6); feet(-60, lerp(20, 244, u), 254, 0.95); who(lerp(20, 206, u) - 4, 238, 1 - t(0.45, 0.62), 6.4); M.mat(262, 248, 20); ghost(262, 226, t(0.5, 0.75) * (1 - 0.45 * t(0.8, 1))); glow(262, 244, 56, PALE, 0.5 * t(0.6, 1));
    },
    // 没有人再添柴：火一点点矮下去，歇了；草照样绿，天边有了一点亮
    fire: (t) => {
      sky(1); dawn(0.4 * t(0.5, 1)); hills(178); flood('#28302a', 184); seg(L, 184, R, 184, PALE, 0.4, 1); T.grass(194, 290, 100); trees(192); const k = t(0.1, 0.8); M.logs(200, 244, 1.5 - 0.35 * k, k > 0.5 ? '#3a3034' : '#5a4030'); M.fire(200, 236, 1.75 * (1 - k), 1 - 0.9 * k); smoke(200, 226, 90, t(0.55, 0.8) * (1 - 0.5 * t(0.9, 1))); for (let n = 0; n < 9; n++) { ell(160 + n * 10, 236 - (n % 3) * 4, 2.6, 1.7); K.fill(`rgba(240,140,74,${0.9 * t(0.45, 0.65) * (0.6 + 0.4 * Math.sin(T.now * 2 + n))})`); } who(302, 232, 1, 6.6); M.mat(302, 246, 17); M.logs(66, 254, 0.8);
    },
    // 大浪一层推一层，慢慢平成一面水，映出月亮
    waves: (t) => {
      sky(1); const k = t(0.1, 0.85); hills(150); water(0, 7, lerp(0.78, 0.012, k), 172); moon(252, 66, 1, k > 0.6 ? 178 : 0); if (k <= 0.6) M.breeze(200, 120, 150, 1 - k); bank([[L, 246], [40, 240], [120, 244], [170, 262], [176, 310]], '#24302e'); M.mat(96, 246, 18); who(96, 232, 1, 6.8);
    },
    // 佛光前坐着三个听的人：面前一只实的罐子、一只虚线的罐子、一片空空的草垫
    three: (t) => {
      sky(1); hills(150); flood('#24302c', 156); T.grass(166, 290, 90); trees(164, [[-260, 0.9], [-120, 0.8], [520, 0.8], [660, 0.9]]); enthroned(200, 164, 104, 1); const q = (n) => t(0.05 + n * 0.28, 0.28 + n * 0.28); [[62, 0], [200, 1], [338, 2]].forEach(([x, n]) => { const a = q(n); for (let i = 0; i < 8; i++) { const v = (T.now * 0.22 + i / 8) % 1; ell(lerp(200, x, v), lerp(120, 204, v) - Math.sin(Math.PI * v) * 8, 1.7, 1.7); K.fill(`rgba(${GOLD},${a * Math.sin(Math.PI * v)})`); } if (n === 0) veil(a, () => pot(x, 232, 46)); if (n === 1) veil(a, () => faint(1, () => pot(x, 240, 46), 1)); if (n === 2) motes(x, 226, 28, 34, a, 20); monk(x, 260, 5.6, 1); });
    },
    // 路下到水边就没有了，说话的弧线也停了，只有一面静静的水
    lake: (t) => {
      still(170); moon(250, 62, 1, 176); bank([[L, 236], [30, 226], [120, 226], [190, 240], [214, 262], [214, 320]], '#26342e'); path([[-420, 270], [0, 262], [110, 246], [198, 247], [208, 256], [130, 266], [0, 284], [-420, 294]]); g.closePath(); K.fill('#4a4034'); feet(-300, 150, 264, 0.9); trees(230, [[-250, 1], [-110, 0.8]]); const u = t(0.02, 0.55), x = lerp(14, 166, u), y = lerp(262, 240, u), s = 1 - t(0.45, 0.75); for (let n = 0; n < 3; n++) { const q = (T.now * 0.4 + n / 3) % 1; g.beginPath(); g.arc(x, y, 14 + q * 46, -0.7, 0.35); K.ink(BODHI, 0.85 * (1 - q) * s, 1.5); } who(x, y, 1, 7); for (const [X, Y, h] of [[300, 236, 30], [346, 214, 24], [276, 206, 18], [520, 230, 34], [640, 212, 28]]) waterlily(X, Y, h, 0.95);
    },
    // 同一棵树：先只有树，再只有水里的影子，再两样都有，再都在雾里
    fourways: (t) => {
      const a = 1 - t(0.2, 0.3) + t(0.45, 0.55), b = t(0.2, 0.3), c = t(0.72, 0.92); still(178); bank([[L, 182], [120, 178], [200, 174], [280, 178], [R, 182], [R, 190], [L, 190]], '#26342e'); g.save(); g.beginPath(); g.rect(L, 188, R - L, 400); g.clip(); water(0, 7, 0.012, 178); veil(0.8 * cl(b) * (1 - 0.7 * c), () => at(200 + Math.sin(T.now * 0.8) * 1.5, 192, 0, () => { g.scale(1, -0.6); tree(0, 0, 1.15); })); for (let n = 0; n < 9; n++) seg(140 + (n % 3) * 10, 198 + n * 9, 250 - (n % 4) * 8, 198 + n * 9, PALE, 0.35, 0.9); g.restore(); veil(cl(a) * (1 - 0.7 * c), () => tree(200, 180, 1.15)); if (cl(a) < 0.5) M.motes(200, 150, 50, 60, 0.6, 18);
      for (let n = 0; n < 30; n++) { const x = 200 + (RND[n] - 0.5) * 420 + Math.sin(T.now * 0.3 + n) * 9; ell(x, 80 + RND[n + 40] * 170, 58 + RND[n + 80] * 40, 9 + RND[n + 90] * 8); K.fill(`rgba(150,164,196,${0.17 * c})`); }
    },
    // 说话的人走开了；剩下的那个人在静静的水边，荷花一瓣瓣开了，天亮起来
    still: (t) => {
      sky(1); dawn(0.55 * t(0.2, 1)); hills(150); water(0, 7, 0.012, 164); bank([[L, 230], [40, 220], [150, 220], [184, 240], [186, 310]], '#26342e'); trees(222, [[-240, 1], [-120, 0.8]]); const k = t(0.05, 0.5); for (const [x, y, d] of [[62, 212, -1], [84, 244, -1]]) { const X = lerp(x, x - 150, k); who(X, y, 1, 5.4); for (let n = 0; n < 2; n++) { const q = (T.now * 0.5 + n / 2) % 1; g.beginPath(); g.arc(X, y, 10 + q * 24, -0.6, 0.4); K.ink(BODHI, 0.7 * (1 - q) * (1 - k), 1.2); } } M.mat(142, 226, 18); who(142, 212, 1, 7.2); const o = lerp(0.36, 1, t(0.35, 0.95)); g.save(); g.translate(290, 0); g.scale(o, 1); waterlily(0, 240, 96, 1.9); g.restore(); glow(290, 130, 90, GOLD, 0.4 * t(0.5, 1));
    },
    // 贴近看：一粒种子裂开，芽从里面出来。芽不是种子，也离不开种子
    sprout: (t) => {
      sky(1); hills(110); soil(150); const k = t(0.05, 0.9); M.roots(196, 226, 2.4, k); lean(150, 214, 184, 130, t(0.45, 0.9), 14, 34); grain(196, 222, 6.4, { rot: -0.95, fade: 0.35 * k }); path(Array.from({ length: 21 }, (_, n) => { const q = (n / 20) * k; return [206 + Math.sin(q * 4) * 9, 208 - q * 62]; })); K.ink('142,200,170', 1, 8); path(Array.from({ length: 21 }, (_, n) => { const q = (n / 20) * k; return [206 + Math.sin(q * 4) * 9, 208 - q * 62]; })); K.ink('214,244,214', 1, 3); const z = t(0.55, 1); if (z > 0.02) rice(199, 150, 1.5, 2.6 * z); 
    },
    // 甘露像细雨一样落下来，倒伏的苗一棵棵直起来，变绿、结穗
    nectar: (t) => {
      sky(1); hills(140); enthroned(200, 134, 88, 1); soil(198); const k = t(0.05, 0.4), b = t(0.3, 0.9); for (let n = 0; n < 90; n++) { const v = (RND[n] + T.now * 0.22) % 1, x = lerp(L, R, RND[n + 100]) * 0.8 + 40; ell(x, 40 + v * 156, 1.5, 3.6); K.fill(`rgba(${n % 3 ? GOLD : BODHI},${0.9 * k * Math.sin(Math.PI * v)})`); } for (let n = 0; n < 17; n++) { const x = -380 + n * 70 + RND[n] * 14, q = cl(b * 1.5 - RND[n + 9] * 0.5), d = (n % 2 ? 1 : -1) * 0.95 * (1 - q); rice(x, 199, 0.62, lerp(4.6, 9, q), { dry: q < 0.35 ? 1 : 0, tilt: d }); }
    },
    // 莲花座上的光隐去，弟子的光一点点没了；很深的林子里，另一点光自己亮起来
    forest: (t) => {
      sky(1); hills(150); flood('#1e2c28', 158); T.grass(170, 290, 110); const a = 1 - t(0.05, 0.3), b = 1 - t(0.2, 0.45), c = t(0.5, 0.95); for (const [x, y, k] of [[-300, 200, 1.3], [-190, 190, 1], [-80, 206, 1.35], [470, 206, 1.35], [580, 192, 1.05], [700, 206, 1.3]]) tree(x, y, k); veil(a, () => enthroned(196, 176, 80, 1)); [[90, 236], [134, 250], [180, 244], [226, 252], [270, 240], [310, 250]].forEach(([x, y], n) => monk(x, y, 4, cl(b * 2 - n * 0.16)));
      const f = t(0.28, 0.55); for (const [x, y, k, d] of [[122, 196, 0.9, -60], [262, 192, 0.85, 60], [36, 222, 1.4, -160], [356, 222, 1.4, 160]]) veil(cl(f * 1.4), () => tree(lerp(x + d, x, f), y, k)); glow(196, 226, 60 + 60 * c, '214,236,160', 0.55 * c); veil(c, () => M.mat(196, 246, 20)); light(196, 230, 7.6, '222,240,170', c); for (let n = 0; n < 8; n++) seg(150 + n * 13, 262 + (n % 3) * 4, 156 + n * 13, 258 + (n % 3) * 4, '142,200,170', 0.7 * c, 1);
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
