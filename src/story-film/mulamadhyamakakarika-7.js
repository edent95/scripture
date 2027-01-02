// 《中论颂》第 7 品的画面。生起 = 芽，停留 = 长成的稻子，灭去 = 枯了的稻子；「生起的生起」和「根本的生起」= 两个互相倒水的罐子。
// 灯和黑暗：黑暗画成一团暗蓝的雾（gloom）。最后的海市蜃楼 = 平地尽头浮起来的一座城（古印度的木楼，筒形草顶）。虚线的意思照第 1 品。
import { BODHI, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RND, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';
import { way } from './mulamadhyamakakarika-2.js';

export const BEATS = [
  { at: '如果生起本身也是有为的', set: 'marks', dur: 8, p: {} },
  { at: '如果生起是无为的', set: 'float', dur: 7, p: {} },
  { at: '这三样，分开来', set: 'crowd', dur: 7.5, p: {} },
  { at: '如果这三样自己还另有特征', set: 'endless', dur: 7.5, p: {} },
  { at: '前一个再反过来', set: 'jars', dur: 7, p: {} },
  { at: '自己还没有被生出来', set: 'empty', dur: 7, p: {} },
  { at: '你说正在被生出来的', set: 'unborn', dur: 7, p: {} },
  { at: '就像灯，既照亮自己', set: 'lamp', dur: 6.5, p: {} },
  { at: '灯本身里面没有黑暗', set: 'within', dur: 7, p: {} },
  { at: '灯正在点起来的时候', set: 'spark', dur: 7, p: {} },
  { at: '就该除掉全世界的黑暗', set: 'world', dur: 8, p: {} },
  { at: '那么黑暗无疑也该遮住', set: 'gloom', dur: 7.5, p: {} },
  { at: '已经生了的，还要再生', set: 'again', dur: 7.5, p: {} },
  { at: '在生起这件事里也站不住脚', set: 'threes', dur: 8, p: {} },
  { at: '就其本性来说都是寂静的', set: 'still', dur: 8, p: {} },
  { at: '如果哪里有一样还没生起的东西', set: 'dig', dur: 7.5, p: {} },
  { at: '又是哪一个生起', set: 'falls', dur: 8, p: {} },
  { at: '既存在又不存在的东西生起', set: 'lilies', dur: 7, p: {} },
  { at: '谈不上生起；而不在灭去', set: 'leaves', dur: 7, p: {} },
  { at: '再看停留', set: 'river', dur: 7.5, p: {} },
  { at: '随时都在衰老和死去', set: 'age', dur: 8.5, p: {} },
  { at: '靠另一个停留来停留', set: 'prop', dur: 7.5, p: {} },
  { at: '再看灭去', set: 'flames', dur: 7.5, p: {} },
  { at: '不会在它自己这个状态里灭去', set: 'mango', dur: 7.5, p: {} },
  { at: '因为在同一样东西上', set: 'both', dur: 7, p: {} },
  { at: '就像第二个头不存在', set: 'axe', dur: 7, p: {} },
  { at: '无为的东西又怎么成立', set: 'slopes', dur: 8, p: {} },
  { at: '就像海市蜃楼的城', set: 'city', dur: 10, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, moon, path, seg, sky, water } = K;
  const M = mula(K), { T, faint, lean, motes, near, plain, soil, furrows, roots, rice, pot, bowl, stand, lamp, smoke, unlit, wheel, house, boulder, bank, sheaf, who, mat, waterlily, road, feet, bough } = M;
  const { veil, hills, flood, glow, tree, hall } = T, { Y, strip } = way(K, M);
  const trio = (x, y, k, gap, a = 1) => { rice(x - gap, y, k, 1.7, { a }); rice(x, y, k, 9, { a }); rice(x + gap, y, k, 7, { a, dry: 1, tilt: 0.5 }); };
  /** 一团黑暗：没有硬边的深色雾 */
  const gloom = (x, y, r, a = 1) => { if (a <= 0.01 || r < 1) return; for (let n = 0; n < 7; n++) { const q = n * 0.9 + T.now * 0.1, X = x + Math.cos(q) * r * 0.42, V = y + Math.sin(q) * r * 0.24, w = r * (0.62 + RND[n] * 0.2), c = g.createRadialGradient(X, V, 0, X, V, w); c.addColorStop(0, `rgba(5,6,16,${0.72 * a})`); c.addColorStop(1, 'rgba(5,6,16,0)'); g.fillStyle = c; g.fillRect(X - w, V - w, w * 2, w * 2); } };
  /** 夜里的泥屋里面：墙和地 */
  const room = (y = 204) => { g.fillStyle = '#231d2a'; g.fillRect(L, -300, R - L, 1000); for (let n = 0; n < 50; n++) { const x = L + n * 25, v = 14 + ((n * 53) % 170); seg(x, v, x + 14, v + 1.5, OCHRE, 0.13, 1); } flood('#17141f', y); seg(L, y, R, y, OCHRE, 0.5, 1.2); };
  const goods = () => { pot(70, 234, 60); pot(112, 242, 40); bowl(322, 240, 1.1); mat(262, 262, 30); };
  const pit = (x, y, k = 1) => { ell(x, y, 22 * k, 6.5 * k); K.fill('#14100f'); ink(OCHRE, 0.9, 1.2); ell(x + 27 * k, y + 2, 11 * k, 5 * k); K.fill('#4a3428'); ink(OCHRE, 0.6, 0.9); };
  return M.stage({
    // 芽、长成的稻子、枯了的稻子：三种特征。再看那棵芽，它自己又带着一套小的
    marks: (t) => { sky(1); hills(150); soil(196); const a = t(0, 0.12), b = t(0.12, 0.28), c = t(0.26, 0.42), d = t(0.55, 0.92); rice(84, 196, 1.25, 1.8, { a }); rice(206, 196, 0.9, 9, { a: b }); rice(316, 196, 0.86, 8, { a: c, dry: 1, tilt: 0.42 }); lean(98, 178, 196, 178, b, 9, 10); lean(220, 178, 306, 180, c, 9, 10); at(84, 252, 0, () => veil(d, () => { ell(0, 1, 46, 7); K.fill('#4a3428'); trio(0, 0, 0.26, 26); })); lean(84, 200, 84, 226, d, 7, 0); },
    // 不靠任何条件的「生起」悬在半空，挨不着地里的稻子
    float: (t) => { furrows(178); for (let n = 0; n < 9; n++) rice(-190 + n * 98, 222, 0.62, 3.2 + (n % 3) * 0.4); const k = t(0.05, 0.5), y = lerp(20, 104, k) - 14 * Math.sin(Math.PI * t(0.55, 0.9)); faint(1, () => { roots(200, y, 1.1, 1); rice(200, y, 1.35, 1.8); }, 1); glow(200, y - 20, 60, LAMP, 0.25); g.setLineDash([2, 4]); seg(200, y + 42, 200, 158, BODHI, 0.7 * t(0.35, 0.55) * (1 - t(0.75, 1)), 1.4); g.setLineDash([]); },
    // 三样分在三处，再挤到同一处，谁也站不下
    crowd: (t) => { furrows(176); const k = t(0.35, 0.72), s = Math.sin(T.now * 9) * 2 * t(0.7, 0.8) * (1 - t(0.92, 1)); const gap = lerp(118, 5, k); ell(200, 224, lerp(20, 34, k), 8); K.fill('#1e1816'); ink(OCHRE, 0.8 * k, 1); const j = t(0.72, 0.95); faint(0.75 * j, () => { rice(200 - gap + s, 224, 1.3, 1.8); rice(200 - s, 224, 0.92, 9); rice(200 + gap, 224, 0.9, 8, { dry: 1, tilt: 0.45 }); }); },
    // 一套三样底下又是三样，再底下还是三样
    endless: (t) => { sky(1); hills(74); flood('#33302a', 78); seg(L, 78, R, 78, OCHRE, 0.6, 1); const rows = [[1, 0.36, 128, 40], [3, 0.23, 178, 24], [9, 0.13, 218, 13.5], [27, 0.075, 246, 5]]; rows.forEach(([n, k, y, gap], r) => { const a = t(0.02 + r * 0.22, 0.2 + r * 0.22); if (a <= 0) return; for (let q = 0; q < n; q++) { const x = n === 1 ? 200 : n === 3 ? 72 + q * 128 : n === 9 ? 22 + q * 44.5 : 6 + q * 14.9; if (r < 3) trio(x, y, k, gap, a); else { seg(x, y, x + 1, y - 10, JADE, a, 1.2); } } }); },
    // 两个罐子，你倒给我，我倒给你
    jars: (t) => { plain(196, '#2a2a30'); const s = Math.sin(t(0, 1) * 9.2), a = cl(s * 2.4), b = cl(-s * 2.4), on = t(0, 0.15), j = (x, d, q) => { const r = d * (0.15 + 1.12 * q) * on; at(x, 188 - 30 * q, r, () => pot(0, 34, 76)); }; j(118, 1, a); j(282, -1, b); const flow = (x0, y0, x1, y1, q) => { if (q < 0.4) return; for (let n = -1; n <= 1; n++) { g.beginPath(); g.moveTo(x0, y0 + n * 2.4); g.quadraticCurveTo((x0 + x1) / 2 + 12 * Math.sign(x1 - x0), y0 - 6 + n * 2, x1 + n * 2, y1); ink('126,184,236', q, 2); } }; flow(164, 154, 268, 158, a); flow(236, 154, 132, 158, b); who(66, 210, 1, 4.6, '116,212,214'); mat(66, 222, 13); },
    // 两个罐子都是空的，等着对方先倒
    empty: (t) => { plain(196, '#2a2a30'); const a = t(0.1, 0.4), k = t(0.5, 0.92); faint(0.8 * k, () => { at(118, 170, 1.2 * a, () => pot(0, 34, 76)); at(282, 170, -1.2 * a, () => pot(0, 34, 76)); }); g.setLineDash([2, 4]); for (const [x0, x1] of [[166, 262], [234, 138]]) { g.beginPath(); g.moveTo(x0, 152); g.quadraticCurveTo((x0 + x1) / 2, 140, x1, 196); ink('126,184,236', 0.95 * t(0.35, 0.5) * (1 - 0.5 * k), 1.7); } g.setLineDash([]); ell(200, 234, 40, 9); K.fill('#1e1c22'); ink(PALE, 0.4, 1); },
    // 还在轮子上、没做成的罐子，就已经想往外倒水了
    unborn: (t) => { plain(196, '#2a2a30'); const k = t(0.05, 0.5), e = t(0.55, 0.9); wheel(128, 238, 1.1, 4, 0.5 * k); at(128, 228, 0.0, () => { g.scale(1.1, 1.1); g.save(); g.beginPath(); g.rect(-60, -90, 120, 90 - 26); g.clip(); faint(1, () => M.lump(1), 0.95 * k); g.restore(); }); g.setLineDash([2, 4]); for (const n of [-3, 3]) { g.beginPath(); g.moveTo(136, 182 + n); g.quadraticCurveTo(196, 150 + n, lerp(150, 282, e), lerp(180, 196, e)); ink('126,184,236', 0.95 * cl(e * 3), 1.7); } g.setLineDash([]); faint(1, () => pot(286, 240, 58), 0.9 * t(0.45, 0.65)); who(58, 206, 1, 5.4); },
    // 一盏灯，照出自己，也照出屋里的东西
    lamp: (t) => { room(); const k = t(0.12, 0.75); goods(); g.fillStyle = `rgba(8,8,20,${0.82 * (1 - k)})`; g.fillRect(L, -300, R - L, 1000); glow(200, 180, 260 * k + 10, GOLD, 0.42 * k); stand(196, 226, 34, 0.25 + 0.75 * k, 1.7); },
    // 灯火跟前没有黑暗，黑暗都在光圈外头
    within: (t) => { room(214); const k = t(0.1, 0.7); near(lerp(1, 1.5, k), 200, lerp(150, 170, k), () => { glow(204, 176, 170, GOLD, 0.6); stand(196, 226, 34, 1, 1.9); }); for (let n = 0; n < 9; n++) { const q = (n / 9) * 6.283 + 0.3, r = lerp(96, 192, k); gloom(200 + Math.cos(q) * r * 1.12, 150 + Math.sin(q) * r * 0.82, 84, 1); } },
    // 刚冒出来的一点火苗；黑暗还在远处，两边没有碰着
    spark: (t) => { room(214); const k = t(0.05, 0.9); stand(90, 232, 34, 0.04 + 0.3 * k, 1.7); for (let n = 0; n < 5; n++) gloom(300 + n * 34, 130 + (n % 3) * 44, 100, 1); g.setLineDash([2, 4]); g.beginPath(); g.moveTo(122, 184); g.quadraticCurveTo(160, 160, lerp(122, 206, t(0.3, 0.7)), lerp(184, 156, t(0.3, 0.7))); ink(BODHI, 0.85 * t(0.3, 0.45) * (1 - 0.4 * t(0.8, 1)), 1.6); g.setLineDash([]); motes(210, 164, 10, 24, t(0.68, 0.85), 16); },
    // 手边只有一盏灯，远处的山洞、村子、河边却一齐亮了
    world: (t) => { sky(1); hills(120); flood('#141c26', 124); const k = (n) => t(0.2 + n * 0.09, 0.36 + n * 0.09), H = [[330, 150, 0.4, 0], [286, 142, 0.3, 1], [120, 138, 0.28, 2], [62, 148, 0.36, 3], [-120, 156, 0.5, 2], [500, 156, 0.5, 4], [620, 146, 0.4, 1], [-260, 146, 0.4, 5]]; for (const [x, y, z, n] of H) { glow(x, y - 8, 90 * z * 2, GOLD, 0.55 * k(n)); house(x, y, z, [1, 1, 1, 1, 1, 1], k(n)); } path([[190, 128], [214, 92], [246, 84], [268, 128]]); g.closePath(); K.fill('#2a2c3e'); ink(PALE, 0.6, 1); ell(228, 124, 13, 13, 0, Math.PI, 0); K.fill('#0a0c16'); glow(228, 118, 34, GOLD, 0.8 * k(5)); g.fillStyle = `rgba(255,214,140,${0.13 * t(0.4, 0.95)})`; g.fillRect(L, -300, R - L, 1000); stand(200, 252, 28, 1, 1.5); },
    // 黑暗也该把自己遮住：雾遮了屋里的东西，又把自己也遮得看不见
    gloom: (t) => { room(); goods(); stand(196, 226, 34, 0.3, 1.5); const a = t(0.05, 0.42), b = t(0.6, 0.95); for (let n = 0; n < 10; n++) gloom(lerp(-80, 20 + n * 42, a), 190 + (n % 3) * 22 - 30, 96, 1 - b); motes(200, 186, 330, 110, t(0.5, 0.85), 60); },
    // 左边：还没有的芽，生不了自己；右边：早就长成了，又来生一次
    again: (t) => { sky(1); hills(150); soil(184); const a = t(0.08, 0.4), b = t(0.5, 0.85); const y = lerp(214, 184, Math.sin(Math.PI * a)); faint(1, () => { rice(96, y, 1.5, 1.7); }, 0.95 * t(0, 0.1)); motes(96, 200, 18, 40, t(0.36, 0.55), 20); rice(286, 184, 1, 9); roots(286, 186, 1.1, 1); veil(b, () => faint(1, () => rice(lerp(286, 322, b), 184, lerp(0.6, 1, b), 9), 0.95)); },
    // 一条田边的路：长成的、正在冒的、还没有的，三段都松开
    threes: (t) => { plain(172); road(Y + 14); const q = [t(0.3, 0.48), t(0.48, 0.66), t(0.66, 0.84)]; feet(-60, 124, Y + 14); veil(1 - q[1], () => strip(200, 26, 1, Y + 14)); faint(q[0], () => rice(76, 200, 0.9, 9)); faint(q[1], () => rice(200, 200, 1.4, lerp(1.1, 1.9, t(0, 0.5)))); pit(322, 200, 1); veil(0.9 * t(0.1, 0.25) * (1 - 0.5 * q[2]), () => faint(1, () => rice(322, 200, 1.1, 1.7))); motes(322, 196, 18, 40, q[2], 18); lean(92, 226, 186, 226, t(0, 0.2) * (1 - q[1]), 9, 8); },
    // 风停了，水平了，田里的苗映在水里
    still: (t) => { sky(1); moon(86, 56, 1); hills(140); const k = t(0.05, 0.7); water(0, 7, lerp(0.3, 0.004, k), 152); const P = [[-160, 196, 0.9], [-60, 214, 1], [146, 190, 0.8], [226, 206, 1], [300, 192, 0.8], [372, 214, 0.95], [500, 200, 0.95], [620, 210, 1]]; for (const [x, y, z] of P) { g.save(); g.translate(0, y * 2); g.scale(1, -1); veil(0.32 * k, () => rice(x, y, z * 0.8, 3)); g.restore(); rice(x, y, z, 3, { tilt: Math.sin(T.now * 2 + x) * 0.09 * (1 - k) }); } glow(86, 210, 44, GOLD, 0.4 * k); for (let n = 0; n < 6; n++) seg(86 - 15 + n * 2, 196 + n * 7, 86 + 15 - n * 2, 196 + n * 7, GOLD, (0.75 - n * 0.1) * k, 1.4); },
    // 到处挖开找，坑里都没有一样「还没生起的东西」
    dig: (t) => { sky(1); hills(140); flood('#3a3028', 146); seg(L, 146, R, 146, OCHRE, 0.7, 1.1); const P = [[70, 176, 0.75], [180, 194, 0.95], [300, 182, 0.85], [110, 238, 1.2], [250, 246, 1.25], [-90, 190, 1], [500, 196, 1]], u = t(0.02, 0.9) * 5; P.forEach(([x, y, k], n) => { if (n > 4 || u > n + 0.3) pit(x, y, k); }); const i = Math.min(3, Math.floor(u)), f = cl((u - i - 0.4) / 0.6), A = P[Math.min(4, i)], B = P[Math.min(4, i + 1)], x = lerp(A[0], B[0], f), y = lerp(A[1], B[1], f) - Math.sin(Math.PI * f) * 14; who(x - 8, y - 24, 1, 5.4); lamp(x + 10, y - 16, 0.8, 1); },
    // 一个罐子灌满下一个，上头永远还有一个罐子在倒
    falls: (t) => { sky(1); hills(226); flood('#1c2a30', 230); const s = lerp(-0.9, 1.1, t(0, 1)); for (let n = -2; n < 7; n++) { const u = n + s, x = 350 - u * 62, y = 16 + u * 52; boulder(x + 8, y + 33, 0.72); at(x, y + 12, -0.85, () => pot(0, 16, 40)); if (y < 214) { g.beginPath(); g.moveTo(x - 25, y + 2); g.quadraticCurveTo(x - 46, y + 6, x - 52, y + 42); ink('126,184,236', 0.9, 2.6); g.beginPath(); g.moveTo(x - 25, y + 4); g.quadraticCurveTo(x - 42, y + 10, x - 48, y + 42); ink(LAMP, 0.6, 1); } } },
    // 三朵荷花：实的、虚的、一半一半的，都开不出来
    lilies: (t) => { sky(1); hills(160); water(0, 7, 0.02, 168); const k = [t(0.08, 0.3), t(0.36, 0.58), t(0.64, 0.86)], P = [80, 200, 320]; waterlily(80, 226, 78, 1.5); faint(1, () => waterlily(200, 236, 78, 1.5), 0.95); for (const d of [0, 1]) { g.save(); g.beginPath(); g.rect(d ? 320 : 200, 60, 120, 230); g.clip(); (d ? (f) => faint(1, f, 0.95) : (f) => f())(() => waterlily(320, 226, 78, 1.5)); g.restore(); } P.forEach((x, n) => { const y = n === 1 ? 158 : 148, q = k[n]; if (q <= 0 || q >= 1) return; const v = Math.sin(Math.PI * q); who(x, y - 70 + v * 26, v, 5); lean(x, y - 40, x, y - 26, v, 6, 0); }); const m = t(0.86, 0.98); for (const [n, x] of P.entries()) motes(x, n === 1 ? 150 : 140, 26, 34, m, 14); },
    // 叶子一片片落下的树上，花苞只是虚的
    leaves: (t) => { plain(196); const k = t(0.05, 0.95); tree(190, 236, 1.4); const B = [[150, 104], [186, 78], [232, 112], [206, 130], [170, 138], [240, 88]]; g.setLineDash([2, 2.6]); for (const [x, y] of B) { for (let n = 0; n < 5; n++) { const q = (n / 5) * 6.283; ell(x + Math.cos(q) * 6, y + Math.sin(q) * 6, 4.4, 4.4); ink(PINK, 0.95 * (1 - 0.45 * t(0.75, 1)), 1.2); } } g.setLineDash([]); for (let n = 0; n < 34; n++) { const v = cl(k * 1.7 - RND[n] * 0.7), x = 116 + RND[n + 40] * 150 + v * (RND[n + 80] - 0.3) * 60 + Math.sin(v * 9 + n) * 7 * (1 - v), y = lerp(70 + RND[n + 120] * 80, 236 + RND[n + 160] * 34, v * v); if (v > 0) at(x, y, v * 5 + n, () => { g.beginPath(); g.moveTo(-6, 0); g.quadraticCurveTo(0, -4.4, 6, 0); g.quadraticCurveTo(0, 4.4, -6, 0); K.fill(n % 2 ? '#8a7038' : '#5a7a44'); ink(BODHI, 0.5, 0.6); }); } },
    // 叶子顺着溪水过三块石头，哪一块边上也停不住
    river: (t) => { sky(1); hills(126); flood('#1c2a30', 130); T.grass(138, 180, 60); bank([[L, 172], [60, 168], [200, 176], [340, 168], [R, 172]], '#1a3a60'); for (let n = 0; n < 26; n++) { const v = (T.now * 0.07 + n * 0.618) % 1, x = lerp(L, R, v), y = 184 + (n % 9) * 11; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 3, x + 30, y); ink(LAMP, 0.4, 1); } for (const [x, y] of [[96, 224], [212, 214], [326, 230]]) boulder(x, y, 0.66); for (let n = 0; n < 3; n++) { const v = cl(t(0, 1) * 1.02 + (n - 1) * 0.0), x = lerp([-20, -110, 60][n], [250, 140, 392][n], v), y = [204, 246, 196][n] + Math.sin(x * 0.05) * 6; at(x, y, Math.sin(x * 0.04) * 0.4, () => { g.scale(1.5, 1.5); g.beginPath(); g.moveTo(-9, 0); g.quadraticCurveTo(0, -7, 9, 0); g.quadraticCurveTo(0, 6, -9, 0); K.fill(['#c89a3c', '#7a9a4c', '#c06a3c'][n]); ink(BODHI, 0.9, 0.8); seg(-9, 0, 13, 0, BODHI, 0.6, 0.7); }); } },
    // 月亮走过天上，树落了花，稻子枯了，灯油浅了，罐子裂了
    age: (t) => { sky(1); const k = t(0.02, 0.95); moon(lerp(30, 372, k), 86 - Math.sin(Math.PI * k) * 48, 1); hills(178); flood('#1c2a30', 182); tree(86, 230, 1.05, { bloom: 1 - t(0.1, 0.6) }); for (let n = 0; n < 22; n++) { const v = cl(k * 1.8 - RND[n] * 0.8); if (v > 0) T.blossom(30 + RND[n + 30] * 118, lerp(150, 234 + RND[n + 60] * 26, v), 4, n, PINK, 0.95); } rice(214, 232, 0.82, 9, { dry: t(0.4, 0.42), tilt: 0.7 * t(0.42, 0.9) }); pot(284, 238, 62); const c = t(0.35, 0.8); path([[280, 190], [288, 202], [280, 212], [290, 224], [284, 236]].slice(0, 1 + Math.ceil(4 * c))); if (c > 0.05) ink('20,14,14', 1, 2.6); stand(352, 240, 24, 1 - 0.85 * t(0.3, 0.95), 1.3); smoke(364, 196, 40, t(0.85, 1)); },
    // 一捆靠一捆，还得再有一捆来撑；自己一捆，站不住
    prop: (t) => { plain(200, '#26282c'); const c = '214,224,250', l = '110,136,190', n1 = t(0.05, 0.2), n2 = t(0.18, 0.34), n3 = t(0.32, 0.48); sheaf(74, 236, 106, 0.36, c, l); veil(n1, () => sheaf(126, 238, 102, 0.36, '220,190,130', '136,104,64')); veil(n2, () => sheaf(176, 240, 98, 0.36, c, l)); veil(n3, () => faint(1, () => sheaf(224, 242, 94, 0.36, '220,190,130', '136,104,64'), 0.95)); const f = t(0.55, 0.85); sheaf(318, 240, 98, 1.32 * f * f, c, l); for (let n = 0; n < 6; n++) { const v = t(0.82, 0.95); ell(352 + n * 11, 242 - v * 8 - (n % 2) * 4, 5 * v * (1 - v * 0.4), 3 * v); K.fill('rgba(200,180,140,0.45)'); } },
    // 四盏灯：烧着的、灭了的、快灭的，还有从没点过的
    flames: (t) => { room(208); const f = 0.5 + 0.35 * Math.sin(T.now * 9) * Math.sin(T.now * 3.1), k = t(0.1, 0.5); const X = [56, 152, 248, 344]; stand(X[0], 236, 34, 1, 1.35); stand(X[1], 236, 34, 0.9 * (1 - k), 1.35); smoke(X[1] + 12, 188, 74, k); stand(X[2], 236, 34, cl(f * (1 - 0.35 * t(0.5, 1))), 1.35); stand(X[3], 236, 34, 0, 1.35); unlit(X[3] + 12, 196, 34, t(0.55, 0.8)); M.breeze(180, 130, 130, 1 - t(0.7, 1)); },
    // 青芒果的「青」：青的时候没有灭，黄的时候已经不在那里
    mango: (t) => { sky(1); hills(214); flood('#1c2a30', 218); bough(58); const green = (x, y, r) => at(x, y, 0.2, () => { g.beginPath(); g.moveTo(0, -r); g.bezierCurveTo(r * 1.1, -r, r * 1.1, r * 0.7, r * 0.1, r * 1.15); g.bezierCurveTo(-r * 0.9, r * 0.9, -r * 1.1, -r * 0.8, 0, -r); g.closePath(); M.fill('#5f8f46'); ink('200,236,170', 1, 1.5); g.beginPath(); g.arc(-r * 0.2, 0, r * 0.62, 2.4, 3.9); ink('220,246,190', 0.8, 1.2); }); for (const x of [116, 284]) { g.beginPath(); g.moveTo(x, 58); g.quadraticCurveTo(x + 4, 76, x, 92); ink('130,100,76', 1, 3); M.reedy(x, 74, x < 200 ? -1 : 1, 40, '#2f6a4a'); } green(116, 130, 34); M.mango(284, 130, 34); const k = t(0.2, 0.62), j = t(0.68, 0.95); g.save(); veil(1 - 0.55 * j, () => faint(1, () => green(lerp(116, 284, k), 130 + Math.sin(Math.PI * k) * 62, 34), cl(k * 5))); g.restore(); motes(284, 130, 40, 60, j, 26); },
    // 同一间屋子，实的和虚的叠不到一处
    both: (t) => { plain(188); const k = t(0.05, 0.4), j = t(0.5, 0.92), d = lerp(lerp(96, 0, k), 104, j); house(200 - d, 234, 1.05, [0, 1, 1, 0, 1, 1]); faint(1, () => house(200 + d, 234, 1.05, [0, 1, 1, 0, 1, 1]), 0.95); glow(200, 200, 90, GOLD, 0.3 * Math.sin(Math.PI * cl(k)) * (1 - j)); },
    // 一棵棕榈只有一个树头；石斧砍向那个虚的，什么也没砍着
    axe: (t) => { plain(206); g.beginPath(); g.moveTo(142, 246); g.quadraticCurveTo(152, 180, 146, 104); g.lineTo(156, 104); g.quadraticCurveTo(164, 180, 158, 246); g.closePath(); K.fill('#5e4636'); ink(PALE, 0.8, 1.1); for (let n = 0; n < 12; n++) seg(147, 236 - n * 11, 159, 233 - n * 11, PALE, 0.4, 0.9); for (let n = 0; n < 9; n++) { const a = Math.PI + (n / 8) * Math.PI, X = 151 + Math.cos(a) * 62, V = 104 + Math.sin(a) * 28 + 24, cx = 151 + Math.cos(a) * 36, cy = 104 + Math.sin(a) * 46; g.beginPath(); g.moveTo(151, 104); g.quadraticCurveTo(cx, cy - 5, X, V); g.quadraticCurveTo(cx, cy + 8, 151, 104); g.closePath(); K.fill('#2f6a4a'); ink(JADE, 1, 1); } faint(1, () => { const q = [226, 92]; for (let n = 0; n < 9; n++) { const a = Math.PI + (n / 8) * Math.PI; g.beginPath(); g.moveTo(...q); g.quadraticCurveTo(q[0] + Math.cos(a) * 36, q[1] + Math.sin(a) * 40, q[0] + Math.cos(a) * 62, q[1] + Math.sin(a) * 26 + 24); ink(BODHI, 1, 1.4); } g.beginPath(); g.moveTo(160, 176); g.quadraticCurveTo(206, 150, 226, 92); ink(BODHI, 1, 1.4); }, 0.95); const k = t(0.25, 0.6), r = lerp(-1.1, 0.9, k * k); at(306, 176, 0, () => { g.rotate(-r); seg(0, 0, -72, -36, '150,112,76', 1, 5); at(-72, -36, 0.46, () => { g.beginPath(); g.moveTo(-7, -11); g.quadraticCurveTo(0, -14, 8, -11); g.quadraticCurveTo(9, 8, 19, 25); g.quadraticCurveTo(0, 35, -19, 25); g.quadraticCurveTo(-9, 8, -7, -11); g.closePath(); K.fill('#6a6e84'); ink(LAMP, 1, 1.3); g.beginPath(); g.moveTo(-15, 23); g.quadraticCurveTo(0, 30, 15, 23); ink(LAMP, 0.6, 1); for (const q of [-6, -1, 4]) seg(-10, q + 2, 10, q - 2, '196,160,110', 1, 1.8); }); }); who(308, 178, 1, 5.6); motes(222, 118, 30, 40, t(0.55, 0.8), 24); },
    // 一座山两面坡：长着稻子的一面松开，光光的另一面也跟着松开
    slopes: (t) => { sky(1); hills(206); flood('#1c2a30', 210); const a = t(0.3, 0.62), b = t(0.6, 0.94), A = () => { path([[200, 74], [188, 80], [174, 104], [160, 112], [146, 138], [120, 148], [104, 172], [74, 184], [52, 210], [10, 236], [206, 236], [194, 200], [208, 160], [196, 118]]); g.closePath(); M.fill('#33422f'); ink(JADE, 0.95, 1.4); for (const [x, y, s, d] of [[150, 146, 1.7, 0], [110, 176, 3, 0], [160, 186, 9, 0], [66, 214, 1.7, 0], [116, 226, 8, 1], [172, 230, 3, 0]]) rice(x, y, 0.36, s, { dry: d, tilt: d * 0.5 }); }, B = () => { path([[200, 74], [214, 84], [224, 110], [246, 116], [262, 142], [288, 150], [304, 180], [336, 190], [354, 216], [394, 236], [206, 236], [194, 200], [208, 160], [196, 118]]); g.closePath(); M.fill('#3c4058'); ink(PALE, 0.95, 1.4); for (const [x, y, u, v] of [[222, 116, 244, 150], [262, 150, 282, 190], [230, 176, 246, 216], [310, 190, 326, 222]]) seg(x, y, u, v, PALE, 0.4, 1); }; faint(b, B); faint(a, A); lean(182, 200, 232, 200, 1 - a, 9, 10); glow(200, 150, 150, GOLD, 0.16 * t(0.8, 1)); },
    // 幻术变出来的芒果树，屋里人的梦，平地尽头浮起来的城
    city: (t) => { sky(1); hills(186, 0.7); flood('#3a342e', 192); for (let n = 0; n < 6; n++) seg(L, 196 + n * n * 3, R, 196 + n * n * 3, OCHRE, 0.25, 0.8); const a = t(0.02, 0.25), b = t(0.3, 0.5), c = t(0.52, 0.86), w = (n) => Math.sin(T.now * 1.1 + n) * 1.6;
      veil(c * (0.62 + 0.1 * Math.sin(T.now * 1.3)), () => { glow(290, 120, 120, LAMP, 0.4); for (const [n, [x, y, k, f]] of [[212, 152, 0.7, 1], [262, 150, 0.95, 2], [326, 152, 1.05, 2], [380, 152, 0.7, 1]].entries()) { hall(x + w(n), y, k, f, 1, '#4a4468'); g.save(); g.translate(0, y * 2 + 5); g.scale(1, -1); veil(0.22, () => hall(x - w(n), y, k, f, 1, '#4a4468')); g.restore(); } }); for (let n = 0; n < 7; n++) { const q = 160 + n * 5; g.fillStyle = `rgba(206,222,255,${0.1 * c})`; g.fillRect(190 + Math.sin(T.now + n) * 14, q, 200, 2.4); }
      ell(56, 262, 26, 7); K.fill('#5a3a30'); ink(GOLD, 0.8, 1); tree(56, 262, 0.72 * a, { fruit: 0.8 }); who(18, 256, 1, 4.6); house(164, 262, 0.56, [0, 0, 1, 0, 1, 0], 0.5); veil(b, () => { glow(150, 190, 74, LAMP, 0.34); waterlily(150, 200 - 5 * Math.sin(T.now), 40, 0.95); }); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
