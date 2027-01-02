// 《中论颂》第 5 品的画面。虚空 = 两块山岩中间让鸟和风过得去的那道空隙；特征 = 认得出那棵树的花（花是特征，树是被标示的东西）。
// 六种元素：地 土块，水 一碗水，火 柴上的火，风 吹弯的草，虚空 岩石间的空隙，识 蓝白光。虚线的意思照第 1 品。
import { BODHI, GOLD, JADE, L, LAMP, PALE, PINK, R, RND, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '认出虚空的特征', set: 'gap', dur: 8, p: {} },
  { at: '如果虚空比它的特征还早', set: 'closed', dur: 7, p: {} },
  { at: '特征又落到哪里去', set: 'petals', dur: 7, p: {} },
  { at: '也不落在已经有特征的东西上', set: 'land', dur: 9, p: {} },
  { at: '特征落不下来', set: 'loosen', dur: 7.5, p: {} },
  { at: '被标示的东西不存在', set: 'jar', dur: 7.5, p: {} },
  { at: '又是什么东西的', set: 'absent', dur: 7, p: {} },
  { at: '这样的人又是谁', set: 'knower', dur: 7.5, p: {} },
  { at: '其余五种元素', set: 'six', dur: 8, p: {} },
  { at: '见识浅的人', set: 'lake', dur: 8.5, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, moon, path, ring, seg, sky, water } = K;
  const M = mula(K), { T, faint, lean, motes, near, plain, pot, clod, bowl, logs, fire, breeze, boulder, bank, who, mat } = M;
  const { veil, hills, flood, glow, tree, blossom, grass } = T;
  const ROCK = [[0, -210], [10, -168], [-4, -120], [8, -72], [-6, -30], [4, 0]];
  /** 半边山岩：d=-1 左边，1 右边。x 是朝空隙那一面的位置 */
  const cliff = (x, y, d, w = 340) => { const face = ROCK.map(([a, b]) => [x + d * (a + 8), y + b]); g.beginPath(); face.forEach(([a, b], n) => (n ? g.lineTo(a, b) : g.moveTo(a, b))); g.lineTo(x + d * w, y); g.lineTo(x + d * w, y - 96); g.quadraticCurveTo(x + d * w * 0.72, y - 128, x + d * w * 0.5, y - 134); g.quadraticCurveTo(x + d * w * 0.3, y - 196, x + d * 60, y - 200); g.closePath(); K.fill('#3a3640'); ink(PALE, 0.9, 1.3); for (const [a, b, c, e] of [[24, -176, 52, -120], [70, -150, 44, -84], [96, -110, 120, -40], [30, -64, 60, -20], [150, -104, 176, -30], [200, -84, 226, -26]]) { g.beginPath(); g.moveTo(x + d * a, y + b); g.lineTo(x + d * ((a + c) / 2 + 8), y + (b + e) / 2); g.lineTo(x + d * c, y + e); ink(PALE, 0.32, 0.9); } };
  /** 一只飞鸟：两边翅膀一上一下 */
  const bird = (x, y, k, a = 1) => { if (a <= 0.02) return; const f = Math.sin(T.now * 7 + x * 0.02) * 7; at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-9, 1); g.quadraticCurveTo(0, -4, 9, -1); g.lineTo(14, -2); g.lineTo(9, 2); g.quadraticCurveTo(0, 5, -9, 1); g.closePath(); K.fill(`rgba(222,232,250,${a})`); for (const [d, v] of [[-1, 0.8], [1, 1]]) { g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(d * 2 - 4, -9 * v - f * 0.6, -13 + d * 3, -13 * v - f); g.quadraticCurveTo(0, -7 - f * 0.4, 5, -1); g.closePath(); K.fill(`rgba(196,210,240,${a})`); } }); };
  /** 一阵花瓣：f(n, u) 给位置 */
  const swarm = (f, a = 1, n = 30) => { for (let k = 0; k < n; k++) { const [x, y] = f(k); blossom(x, y, 5.5 + RND[k + 20] * 3, k + T.now * 0.4, k % 3 ? PINK : BODHI, a); } };
  const cloudOf = (cx, cy, w, h) => (k) => [cx + (RND[k] * 2 - 1) * w + Math.sin(T.now + k) * 4, cy + (RND[k + 60] * 2 - 1) * h + Math.cos(T.now * 0.8 + k) * 3];
  return M.stage({
    // 山岩分开，鸟和风过得去：这就是「不阻碍」
    gap: (t) => { sky(1); hills(214); const o = t(0.05, 0.45), w = lerp(2, 62, o); glow(200, 130, 120, LAMP, 0.22 * o); flood('#23262c', 226); cliff(200 - w, 230, -1, 420); cliff(200 + w, 230, 1, 420); seg(L, 230, R, 230, PALE, 0.6, 1.1); g.save(); g.beginPath(); g.rect(0, 0, 400, 300); g.clip(); breeze(200, 196, 90, o * 0.9); g.restore(); const b = t(0.5, 1); for (let n = 0; n < 3; n++) { const v = cl(b * 1.35 - n * 0.16); bird(lerp(196, 214, v) + (n - 1) * 24, lerp(214, 66 + n * 22, v), lerp(0.7, 1.25, v), cl(v * 5)); } },
    // 山岩还没分开：里面先有的一道「虚空」，只是一圈说不出样子的虚线
    closed: (t) => { sky(1); hills(214); const u = t(0.4, 0.62), v = t(0.72, 0.96); flood('#23262c', 226); cliff(200, 230, -1, 420); cliff(200, 230, 1, 420); path([[136, 31], [168, 17], [200, 19], [236, 16], [264, 31], [264, 229], [136, 229]]); g.closePath(); K.fill('#3a3640'); path([[134, 30.5], [168, 17], [200, 19], [236, 16], [266, 30.5]]); ink(PALE, 0.9, 1.3); seg(150, 60, 158, 96, PALE, 0.32, 0.9); seg(246, 80, 238, 130, PALE, 0.32, 0.9); seg(L, 230, R, 230, PALE, 0.6, 1.1); veil(u * (1 - v * 0.65), () => { g.setLineDash([3, 4]); path([[168, 66], [176, 110], [164, 158], [172, 226], [232, 226], [226, 170], [238, 120], [228, 66]]); g.closePath(); ink(BODHI, 0.95, 1.7); g.setLineDash([]); }); motes(200, 190, 34, 120, v, 30); const f = t(0.03, 0.42), h = t(0.45, 0.9); bird(lerp(-10, 176, f) - 96 * h, 150 + 40 * f - 92 * h, 1.4); },
    // 花（认得出一棵树的特征）在空地上飘，没有树可以落
    petals: (t) => { plain(206); const k = t(0.1, 0.9); swarm((n) => { const v = cl(k * 1.5 - RND[n + 10] * 0.5), [x, y] = cloudOf(200, 96, 92, 44)(n); return [x + v * (RND[n + 30] - 0.5) * 60, lerp(y, 218 + RND[n + 90] * 46, v * v)]; }, 1, 36); veil(t(0.05, 0.3) * (1 - t(0.5, 0.8)), () => { g.setLineDash([2, 4]); seg(196, 206, 196, 130, PALE, 0.6, 1.5); seg(196, 150, 160, 116, PALE, 0.6, 1.5); seg(196, 142, 236, 108, PALE, 0.6, 1.5); g.setLineDash([]); }); },
    // 空地上落不下；开满花的树上落不下；水上也落不下
    land: (t) => { sky(1); hills(186); flood('#1c2a30', 190); seg(L, 190, R, 190, PALE, 0.5, 1); grass(200, 290, 90); g.beginPath(); g.moveTo(236, 700); g.bezierCurveTo(230, 270, 290, 262, 270, 236); g.bezierCurveTo(262, 214, 330, 208, 420, 210); g.lineTo(R, 206); g.lineTo(R, 700); g.closePath(); K.fill('#1f4a78'); ink(LAMP, 0.7, 1); for (let n = 0; n < 5; n++) seg(300 + n * 13, 224 + n * 12, 360 + n * 20, 224 + n * 12, LAMP, 0.4, 0.9);
      path([[44, 230], [52, 218], [53, 200], [75, 197], [77, 217], [86, 231]]); g.closePath(); K.fill('#5c4838'); ink(PALE, 0.6, 1.1); ell(64, 198.5, 11.5, 3.6); K.fill('#8a6c4c'); ink(PALE, 0.7, 1); tree(190, 226, 1.05, { bloom: 1 }); const S = [[64, 192, 0.06], [190, 86, 0.36], [334, 212, 0.66]], a = t(0.28, 0.4), b = t(0.58, 0.7), end = t(0.9, 1); swarm((n) => { const cx = b > 0 ? lerp(190, 334, b) : lerp(64, 190, a), i = b > 0.5 ? 2 : a > 0.5 ? 1 : 0, d = t(S[i][2], S[i][2] + 0.13), bump = Math.sin(Math.PI * d), top = i === 1 ? 34 : 96, [x, y] = cloudOf(cx, top, 32, 18)(n); return [x, y + bump * (S[i][1] - top - 26) - end * 14]; }, 1, 20); },
    // 花离开树，树松开；树松开，花也松开
    loosen: (t) => { plain(196); const a = t(0.12, 0.5), k = t(0.35, 0.68), j = t(0.66, 0.95); glow(200, 120, 130, PINK, 0.12 * (1 - k)); faint(k, () => tree(186, 236, 1.45)); swarm((n) => { const q = n * 2.4, r = Math.sqrt(n / 40), [x, y] = [186 + Math.cos(q) * r * 72, 96 + Math.sin(q) * r * 52]; return [lerp(x, x + 60 + RND[n] * 70, a), lerp(y, y + 10 + RND[n + 50] * 70, a)]; }, 1 - 0.8 * j, 40); motes(262, 180, 70, 90, j, 44); },
    // 罐子和罐子里的空处：罐子一片片打开，里面没有另外一样东西跑出来
    jar: (t) => near(1.25, 200, 190, () => { plain(196, '#2a2a30'); const k = t(0.25, 0.8), P = [[-1, -1], [1, -1], [-1, 1], [1, 1]]; ell(200, 240, 60, 14); K.fill('#1e1a1e'); mat(200, 240, 44); const u = 1 - k; g.save(); for (const [a, b] of P) { g.save(); at(200 + a * k * 62, 186 + b * k * 20 + k * k * 34, a * k * (b < 0 ? 0.9 : 0.4), () => { g.beginPath(); g.rect(a < 0 ? -80 : 0, b < 0 ? -80 : 0, 80, 80); g.clip(); pot(0, 52, 100); }); g.restore(); } g.restore(); veil(k, () => faint(1, () => pot(200, 238, 100), 0.65 * (1 - 0.35 * t(0.85, 1)))); glow(200, 190, 60, GOLD, 0.25 * u); }),
    // 罐子变虚线，连虚线也松开：没有它，也就说不上「它不在」
    absent: (t) => near(1.3, 200, 190, () => { plain(186, '#262a2e'); mat(200, 236, 40); const a = t(0.08, 0.4), b = t(0.55, 0.95); veil(1 - 0.85 * b, () => faint(a, () => pot(200, 234, 88))); motes(200, 220, 36, 70, b, 36); who(100, 226, 1, 5.4); mat(100, 237, 14); lean(112, 222, 166, 204, 1 - b, 10, 10); glow(200, 220, 110, GOLD, 0.16 * b); }),
    // 一边是实的，一边是虚的；在中间认来认去的那个人，自己也找不着边
    knower: (t) => { plain(188, '#262a2e'); mat(82, 236, 34); pot(82, 234, 74); mat(318, 236, 34); faint(1, () => pot(318, 234, 74)); const a = t(0.05, 0.3), b = t(0.36, 0.56), c = t(0.68, 0.95), x = 200 - 62 * a + 124 * b - 62 * t(0.58, 0.72), y = 206; who(x, y, 1 - c, 6.4); if (c > 0) { glow(x, y, 34, LAMP, 0.35 * c); g.setLineDash([2, 3]); ring(x, y, 7.5, LAMP, c, 1.8); g.setLineDash([]); } lean(100, 200, x - 8, y, a * (1 - b), 9, 10); lean(300, 200, x + 8, y, b * (1 - c), 9, 10); },
    // 六种元素，一样一样来，互相依着
    six: (t) => { plain(168); const o = [0, 1, 2, 3, 4, 5].map((n) => t(0.03 + n * 0.12, 0.16 + n * 0.12)), e = t(0.78, 1), P = [[52, 232], [116, 204], [180, 240], [240, 198], [306, 230], [366, 200]]; veil(o[0], () => at(52, 236, 0, () => clod(1.35))); veil(o[1], () => bowl(116, 210, 1)); veil(o[2], () => { logs(180, 250, 0.7); fire(180, 248, 0.95); }); veil(o[3], () => { for (let n = 0; n < 12; n++) { const s = Math.sin(T.now * 2 + n * 0.5) * 4; g.beginPath(); g.moveTo(222 + n * 2.6, 208); g.quadraticCurveTo(224 + n * 2.6, 184 - (n % 3) * 5, 246 + n * 2.6 + s, 176 - (n % 4) * 5); ink(JADE, 1, 1.7); } breeze(240, 176, 44, 1); });
      veil(o[4], () => { boulder(280, 244, 0.72); boulder(338, 244, 0.72); }); veil(o[5], () => mat(366, 210, 15)); who(366, 199, o[5], 6); for (let n = 0; n < 5; n++) lean(P[n][0], P[n][1] - 10, P[n + 1][0], P[n + 1][1] - 10, e, 11, 16); glow(200, 210, 200, GOLD, 0.14 * e); },
    // 盯着实的石头、虚的石头看来看去；身后的湖早就静了，月亮映在水里
    lake: (t) => { sky(1); moon(270, 58, 1); hills(148); water(0, 6, lerp(0.42, 0.006, t(0.1, 0.75)), 158); const k = t(0.45, 0.95); veil(k, () => { glow(270, 200, 46, GOLD, 0.45); ell(270, 202, 16, 7); K.fill('rgba(236,218,166,0.8)'); for (let n = 0; n < 5; n++) seg(270 - 12 + n * 2, 213 + n * 5, 270 + 12 - n * 2, 213 + n * 5, GOLD, 0.6 - n * 0.09, 1.2); }); bank([[L, 236], [40, 222], [128, 226], [196, 262], [230, 300]], '#1f2c2c'); boulder(34, 240, 0.72); faint(1, () => boulder(116, 246, 0.72)); const s = Math.sin(T.now * 1.5); who(76 + s * 5, 214, 1, 5.6); lean(76, 218, s > 0 ? 112 : 38, 230, Math.abs(s), 7, 5); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
