// 《中论颂》第 4 品的画面。形色 = 一个陶罐，它的原因 = 泥、轮子和做的人；布和线、稻子和种子也拿来换着演。
// 另外四类：感受 = 花和刺，心 = 一盏灯，认知 = 一眼认得出的芒果，行（意志活动）= 转着的陶轮。问的人青光，答的人橙光。
import { BODHI, GOLD, JADE, L, OCHRE, PALE, PINK, R, TAU, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '找不到形色」', set: 'clay', dur: 7.5, p: {} },
  { at: '也看不到形色的原因', set: 'weave', dur: 7, p: {} },
  { at: '它就成了没有原因的东西', set: 'adrift', dur: 7.5, p: {} },
  { at: '没有结果的原因是不存在的', set: 'barren', dur: 8, p: {} },
  { at: '形色已经存在', set: 'sides', dur: 7.5, p: {} },
  { at: '没有原因的形色', set: 'settle', dur: 8, p: {} },
  { at: '说结果像原因', set: 'match', dur: 8, p: {} },
  { at: '是另外四类', set: 'five', dur: 8, p: {} },
  { at: '谁要提出反驳', set: 'reply', dur: 8, p: {} },
  { at: '谁要提出指责', set: 'fault', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, seg, sky, water } = K;
  const M = mula(K), { T, faint, lean, motes, near, plain, pot, clod, disc, wheel, lump, bowl, cloth, bough, who, ask, ans, bank } = M;
  const { veil, hills, flood, glow, tree, blossom } = T;
  /** 一堆湿泥 */
  const heap = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-44, 0); g.bezierCurveTo(-34, -22, -20, -36, 0, -34); g.bezierCurveTo(22, -36, 34, -18, 46, 0); g.closePath(); M.fill('#7a4e34'); ink(OCHRE, 1, 1.4); for (const [a, b, c, d] of [[-24, -10, -8, -18], [2, -24, 16, -18], [8, -8, 28, -9]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, d - 3, c, d); ink(OCHRE, 0.5, 1); } });
  const shed = (y = 192) => plain(y, '#2a2a30');
  return M.stage({
    // 把泥从罐子里抽走，罐子就只剩轮廓
    clay: (t) => { shed(); const k = t(0.2, 0.85); disc(124, 232, 1.1, 0); faint(k, () => pot(124, 222, 92)); heap(294, 236, lerp(0.15, 1.15, k)); for (let n = 0; n < 34; n++) { const v = (T.now * 0.34 + n / 34) % 1, a = Math.sin(Math.PI * v) * cl(Math.sin(Math.PI * cl(k)) * 1.6); ell(lerp(150, 288, v), 180 + (n % 5) * 7 - Math.sin(Math.PI * v) * 38 + v * 20, 3, 2.3); K.fill(`rgba(190,120,76,${a})`); } },
    // 把布拿开，那一堆叫做「原因」的线也不成样子了
    weave: (t) => { sky(1); hills(214); flood('#20262c', 218); seg(L, 218, R, 218, PALE, 0.5, 1); bough(36); const k = t(0.12, 0.5), j = t(0.5, 0.92); veil(1 - k, () => cloth(200 - 130 * k, 44 - 10 * k, 150, 142, 0)); faint(j, () => cloth(200, 44, 150, 142, 1), 0.9); motes(200, 190, 70, 120, j, 40); },
    // 半空里一个罐子：没有泥、没有轮子、没有人。到处看，都没有这样的东西
    adrift: (t) => { shed(200); const P = [[200, 150, 80, 0], [74, 116, 46, 0.12], [330, 104, 50, 0.2], [-90, 130, 56, 0.1], [500, 126, 60, 0.18], [-250, 100, 46, 0.24], [660, 110, 48, 0.28]]; for (const [x, y, h, d] of P) { const u = t(d, d + 0.16), v = t(0.42 + d, 0.72 + d); veil(u, () => faint(v, () => pot(x, y + Math.sin(T.now * 0.9 + x) * 3, h))); motes(x, y, h * 0.45, h, v, 14); } },
    // 轮子一直转，泥升起来又塌下去，什么也没做成
    barren: (t, s) => { shed(); const e = t(0.68, 0.95), up = Math.abs(Math.sin(s * 1.15)) * 0.62 * (1 - e); wheel(200, 232, 1.45, 5 * (1 - e), -1); faint(e, () => at(200, 219, 0, () => { g.scale(1.45, 1.45); lump(up); })); who(106, 206, 1, 5.6); lean(116, 206, 176, 200, 1 - e, 9, 8); motes(200, 190, 34, 50, e, 26); },
    // 左边：罐子早就好了，泥添不进去；右边：罐子还没有，泥没有地方放
    sides: (t) => { shed(); const a = t(0.06, 0.24), b = t(0.26, 0.44), c = t(0.5, 0.68), d = t(0.7, 0.9); disc(110, 236, 1, 0); disc(290, 236, 1, 0); pot(110, 227, 78); veil(0.95, () => faint(1, () => pot(290, 227, 78))); at(lerp(36, 82, a) - 34 * b, lerp(130, 150, a) + 84 * b * b, b * 2, () => clod(0.8)); at(lerp(220, 290, c), lerp(110, 150, c) + 82 * d * d, d, () => clod(0.8)); who(lerp(24, 62, a) - 14 * b, 128, 1, 5); veil(t(0.45, 0.52), () => who(lerp(214, 306, c), 118, 1, 5)); },
    // 各种想法像一圈虚的罐子绕着转，慢慢落定；罐子在水边，好好的
    settle: (t) => { sky(1); hills(150); water(0, 5, lerp(0.16, 0.012, t(0.2, 0.8)), 160); bank([[L, 226], [60, 214], [200, 210], [330, 214], [R, 226]], '#23282c'); pot(200, 226, 70); const k = t(0.25, 0.9); for (let n = 0; n < 7; n++) { const q = T.now * 0.35 + (n / 7) * TAU, r = lerp(1, 0.2, k); veil((1 - k) * (0.5 + 0.5 * t(0, 0.1)), () => faint(1, () => pot(200 + Math.cos(q) * 148 * r, 168 + Math.sin(q) * 70 * r, 50), 0.95)); } glow(200, 194, 90, GOLD, 0.3 * k); bowl(290, 244, 0.7); },
    // 拿罐子的轮廓去比泥团，对不上；拿泥的颜色去比罐子，又一样
    match: (t) => { shed(); disc(106, 236, 1.05, 0); disc(294, 236, 1.05, 0); at(106, 227, 0, () => { g.scale(1.5, 1.5); lump(0); }); pot(294, 227, 86); const a = t(0.1, 0.42), b = t(0.55, 0.9); faint(1, () => pot(lerp(294, 106, a), 227 - Math.sin(Math.PI * a) * 40, 86), 1); glow(106, 212, 60, OCHRE, 0.5 * b); glow(294, 190, 80, OCHRE, 0.4 * b); for (let n = 0; n < 16; n++) { const v = cl(b * 1.5 - n * 0.03), X = lerp(106, 294, v), y = 206 - Math.sin(Math.PI * v) * 74 + (n % 4) * 5 - 8; if (v > 0) { ell(X + ((n * 7) % 30) - 15, y, 3.4, 2.6); K.fill(`rgba(206,132,84,${v < 1 ? 0.95 : 0})`); } } },
    // 五样：罐子先松开，花和刺、灯、芒果、陶轮，一样样照着来
    five: (t) => { plain(172); const q = [0, 1, 2, 3, 4].map((n) => t(0.16 + n * 0.14, 0.32 + n * 0.14)), X = [46, 122, 200, 278, 352];
      faint(q[0], () => pot(46, 226, 56)); faint(q[1], () => { seg(110, 226, 110, 196, JADE, 1, 2); blossom(110, 190, 11, 0.2, PINK); M.thorn(140, 226, 0.85); });
      M.boulder(200, 230, 0.62); M.lamp(200, 212, 1.1, 1 - 0.7 * q[2]); M.unlit(210, 206, 26, q[2]);
      faint(q[3], () => { M.mango(278, 210, 15); });
      faint(q[4], () => wheel(352, 230, 0.62, 5 * (1 - q[4]), 0.6)); for (let n = 0; n < 4; n++) lean(X[n] + 14, 200, X[n + 1] - 14, 200, q[n + 1], 9, 16); },
    // 对方搬出自己的罐子来反驳，那个罐子也一样
    reply: (t) => { near(1.2, 200, 210, () => { plain(178, '#262a2e'); ask(78, 236); ans(322, 236); M.mat(236, 246, 24); faint(1, () => pot(236, 244, 56), 0.95); const a = t(0.1, 0.4), b = t(0.55, 0.92), x = lerp(104, 168, a); M.mat(168, 246, 24); faint(b, () => pot(x, 244 - Math.sin(Math.PI * a) * 40, 56)); lean(186, 224, 220, 224, b, 9, 10); }); },
    // 对方提着灯来找毛病，灯火自己也站不住；两个人还在树下坐着
    fault: (t) => { near(1.15, 200, 206, () => { plain(176, '#262a2e'); tree(214, 214, 1.05); ans(306, 238); const a = t(0.12, 0.62), b = t(0.66, 0.95), x = lerp(48, 184, a); M.mat(48, 246, 15); M.lamp(x + 16, 226, 1.1, 1 - 0.75 * b); M.unlit(x + 26, 220, 28, b); who(x, 218, 1, 5.4, '116,212,214'); M.mat(246, 248, 20); faint(1, () => pot(246, 246, 44), 0.95); lean(x + 28, 222, 240, 226, b, 10, 14); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
