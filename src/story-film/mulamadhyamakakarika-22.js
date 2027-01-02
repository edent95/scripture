// 《中论颂》第 22 品（观如来品）的画面。零件照第 1 品的 mula。
// 如来 = 莲花座上的金光。五蕴 = 五堆谷子（「蕴」的原文就是「堆」）：身体 赭，感受 粉，认知 绿，意志 橙，意识 蓝白。
// 找不到能独立的他 = 莲花座变虚线，光散进整片山水，不是熄灭。概念的纠缠 = 缠在一起的藤。
import { FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RND, TAU, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const HUES = [OCHRE, PINK, JADE, FIRE, LAMP];
export const BEATS = [
  { at: '如来就是这五堆东西吗', set: 'five', dur: 7.5, p: {} },
  { at: '离开它们另外有一个', set: 'ways', dur: 8, p: {} },
  { at: '他就不是凭自性存在', set: 'pull', dur: 7.5, p: {} },
  { at: '靠别的东西给他一个本质', set: 'lent', dur: 7.5, p: {} },
  { at: '会不会是先有一个如来', set: 'first', dur: 7.5, p: {} },
  { at: '没有被依靠的东西', set: 'hold', dur: 7, p: {} },
  { at: '都找不到如来', set: 'search', dur: 8, p: {} },
  { at: '再看被依靠的五蕴', set: 'grains', dur: 7.5, p: {} },
  { at: '为了让人能称呼它', set: 'marks', dur: 8, p: {} },
  { at: '他是寂静的', set: 'calm', dur: 7.5, p: {} },
  { at: '有人死死抓着', set: 'grip', dur: 7.5, p: {} },
  { at: '可是他本来就是空的', set: 'after', dur: 7.5, p: {} },
  { at: '佛已经超出了一切概念的纠缠', set: 'thicket', dur: 8, p: {} },
  { at: '这个世界的本性就是什么', set: 'world', dur: 8.5, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, light, moon, seg, sky } = K;
  const M = mula(K), { T, faint, lean, motes, lamp, vine, bank, boulder, plain, road, who, rice } = M, { veil, hills, flood, glow, lotus, buddha, tree, hut } = T;
  /** 一堆谷子。flat 摊开多少 */
  const heap = (x, y, k, n, flat = 0) => at(x, y, 0, () => { g.scale(k, k); const c = HUES[n];
    if (flat < 0.98) { g.beginPath(); g.moveTo(-26 - flat * 24, 6); g.quadraticCurveTo(-12, -6 * (1 - flat), -4, lerp(-27, 2, flat)); g.quadraticCurveTo(0, lerp(-33, 0, flat), 5, lerp(-26, 2, flat)); g.quadraticCurveTo(14, -6 * (1 - flat), 27 + flat * 24, 6); g.quadraticCurveTo(0, 13, -26 - flat * 24, 6); g.closePath(); veil(1 - flat, () => { M.fill(`rgb(${c.split(',').map((v) => Math.round(v * 0.55)).join(',')})`); ink(c, 1, M.dot ? 1.6 : 1.2); }); }
    if (M.dot) return; for (let q = 0; q < 34; q++) { const v = Math.sqrt(RND[q + n * 20]), e = RND[q + 60 + n * 20] * 2 - 1, X = lerp(e * 24 * v, e * 52, flat), Y = lerp(-26 + v * 32, 2 + (RND[q + 130] - 0.5) * 22, flat); ell(X, Y, 2.6, 1.3, e * 1.4 + q); K.fill(`rgba(${c},0.95)`); } });
  const XH = [44, 122, 200, 278, 356];
  /** 五堆排成一弯 */
  const heaps = (y = 238, k = 1, f = () => 0) => XH.forEach((x, n) => heap(x, y + [0, 12, 18, 12, 0][n], k, n, f(n)));
  /** 莲花座；f 变虚多少。光散开去，不是熄掉 */
  const seat = (x, y, w, f = 0) => { glow(x, y - w * 0.5, w * (1.1 + f * 1.8), GOLD, 0.3); faint(f, () => { if (!M.dot) return lotus(x, y, w); for (let n = -4; n <= 4; n++) at(x + n * w * 0.05, y - 2, n * 0.33, () => { const q = w * (0.44 + Math.abs(n) * 0.03); g.beginPath(); g.moveTo(-3, 0); g.quadraticCurveTo(-w * 0.15, -q * 0.5, 0, -q); g.quadraticCurveTo(w * 0.15, -q * 0.5, 3, 0); ink(GOLD, 1, 1.5); }); }, 0.95); };
  const buddhaAt = (x, y, w, f = 0) => { seat(x, y, w, f); if (f < 1) buddha(x, y - w * 0.62, w / 116, 1 - f); };
  const night = (y, c = '#22263a') => { sky(1); hills(y); flood(c, y); seg(L, y, R, y, PALE, 0.55, 1); for (let n = 0; n < 60; n++) { const v = RND[n + 60]; ell(lerp(L, R, RND[n]), y + 8 + v * v * 100, 1.6 + v * 2, 0.8 + v); K.fill('rgba(170,170,190,0.2)'); } };
  const lake = (y, wave = 0) => { flood('#143050', y); for (let n = 0; n < 11; n++) { g.beginPath(); const v = y + 6 + n * 10 + n * n * 0.7; for (let x = L; x <= R; x += 8) g.lineTo(x, v + Math.sin(x * 0.045 + n * 1.9 + T.now * 1.6) * (0.4 + wave * 7) + Math.sin(x * 0.11 - T.now * 2 + n) * wave * 3); ink(PALE, 0.28 + 0.3 * wave, 0.9); } };
  /** 一团缠住的藤 */
  const tangle = (x, y, r, t, seedN = 0, c = JADE) => { for (let n = 0; n < 6; n++) vine((u) => { const a = u * TAU * 1.35 + n * 1.13 + seedN, q = r * (0.62 + 0.38 * Math.sin(u * 7.3 + n * 2.1 + seedN)); return [x + Math.cos(a) * q * 1.25, y + Math.sin(a) * q * 0.85]; }, cl(t * 1.4 - n * 0.07), { leaf: 10, w: 1.8, c }); };
  return M.stage({
    // 莲花座上的光，前面五堆谷子一堆堆摆出来
    five: (t) => { night(176); buddhaAt(200, 176, 100); XH.forEach((x, n) => veil(t(0.05 + n * 0.12, 0.2 + n * 0.12), () => heap(x, 240 + [0, 12, 18, 12, 0][n], 1.15, n))); },
    // 光从一堆走到另一堆，绕在外面，停到当中，都对不上；最后莲花座只剩虚线
    ways: (t) => { night(176); const u = t(0.02, 0.72) * 5, i = Math.min(4, Math.floor(u)), v = u - i, xs = [...XH, 200], x = lerp(xs[i], xs[i + 1], cl(v * 2 - 1)), y = 190 - Math.sin(Math.PI * cl(v * 2 - 1)) * 30; heaps(240, 1.15); seat(200, 172, 100, 1); if (u < 5) { glow(x, y + 34, 60, GOLD, 0.5); light(x, y, 8, GOLD, 1); } else { light(200, 190, 8, GOLD, 1 - t(0.72, 0.85)); motes(200, 180, 120, 70, t(0.74, 0.95), 50); } },
    // 五堆托着莲花座；中间一堆抽走，座也站不住了
    pull: (t) => { night(176); const k = t(0.2, 0.5), f = t(0.5, 0.9); buddhaAt(200, 150, 96, f); XH.forEach((x, n) => { const y = 236 + [0, 12, 18, 12, 0][n]; if (n === 2) heap(x, y, 1.15, n, k); else heap(x, y, 1.15, n); lean(x, y - 30, lerp(x, 200, 0.7), 152, n === 2 ? 1 - k : 1 - f, 9, 4); }); },
    // 两只座：一只说是他自己的，一只说是借来的；这只一虚，那只也跟着虚
    lent: (t) => { sky(1); hills(158); lake(162, 0.1); const a = t(0.15, 0.45), b = t(0.5, 0.85); seat(104, 214, 104, a); seat(296, 214, 104, b); lean(140, 172, 262, 172, 1 - b, 14, 22); motes(104, 200, 50, 60, a, 24); motes(296, 200, 50, 60, b, 24); },
    // 右边天上先有一只空座，朝五堆谷子落过来；没有落到，就只剩虚线
    first: (t) => { night(186); [0, 1, 2, 3, 4].forEach((n) => heap(46 + n * 44, 244 + (n % 2) * 14, 0.95, n)); const k = t(0.05, 0.55), f = t(0.3, 0.7), x = lerp(346, 256, k), y = lerp(92, 146, k); seat(x, y, 96, f); for (let n = 0; n < 8; n++) { const v = (T.now * 0.2 + n / 8) % 1, e = cl(t(0.4, 0.6)); ell(lerp(x - 24, 190, v * 0.5), lerp(y + 8, 220, v * 0.5), 1.8, 1.8); K.fill(`rgba(${GOLD},${e * (1 - v)})`); } },
    // 五堆一堆堆变虚，托上去的金点断了，座也变虚
    hold: (t) => { night(176); XH.forEach((x, n) => { const y = 240 + [0, 12, 18, 12, 0][n], f = t(0.08 + n * 0.09, 0.2 + n * 0.09); faint(f, () => heap(x, y, 1.15, n), 1); lean(x, y - 30, lerp(x, 200, 0.7), 158, 1 - f, 9, 4); }); buddhaAt(200, 156, 96, t(0.6, 0.92)); motes(200, 150, 90, 60, t(0.7, 1), 40); },
    // 提着灯的人在五堆中间来回找：照到哪里，哪里只有谷子
    search: (t) => { night(166); const u = t(0.03, 0.95), x = lerp(20, 372, u), n0 = Math.round((x - 44) / 78); glow(x, 200, 96, GOLD, 0.55); XH.forEach((X, n) => heap(X, 246 + [0, 8, 12, 8, 0][n], 1.3, n, n < n0 ? 0.45 : n === n0 ? 0.25 : 0)); at(x, 0, 0, () => lamp(0, 196 + Math.sin(u * 20) * 4, 1.5, 1)); who(x - 34, 184 + Math.sin(u * 20) * 4, 1, 6.5); },
    // 五堆都摊开，成了满地一粒一粒；座也化开，光照着满地的谷粒
    grains: (t) => { night(166, '#2a2632'); heaps(232, 1.3, () => t(0.08, 0.6)); const a = t(0.4, 0.8); veil(a, () => { for (let n = 0; n < 150; n++) { ell(lerp(L, R, (RND[n] + n * 0.013) % 1), 206 + RND[n + 150] * 70, 2.8, 1.4, n); K.fill(`rgba(${HUES[n % 5]},0.9)`); } }); seat(200, 152, 84, t(0.55, 0.9)); glow(200, 230, 260, GOLD, 0.22 * a); },
    // 路边四块石头，走过一块就放下一块（变虚）；人往亮的地方走
    marks: (t) => { plain(176); road(236, 22); glow(430, 190, 190, GOLD, 0.5); const u = t(0.03, 0.95), x = lerp(4, 372, u); [66, 148, 230, 312].forEach((X, n) => { const f = cl((x - X - 10) / 26); faint(f, () => boulder(X, 212, 0.95, ['#4a4a66', '#5a4a5e', '#46585e', '#5e5446'][n]), 1); }); for (let q = 6; q < x - 14; q += 25) { { const Y = 236 + ((q / 25) | 0) % 2 * 15 - 7; ell(q, Y, 5.5, 3); K.fill('rgba(30,20,16,0.85)'); ell(q + 7, Y - 0.4, 3, 3.6); K.fill('rgba(30,20,16,0.85)'); } } glow(x, 232, 40, GOLD, 0.35); who(x, 218, 1, 6.5); },
    // 湖上的波纹一道道平下去，金光倒映得清清楚楚
    calm: (t) => { sky(1); hills(158); const w = 1 - t(0.1, 0.75); lake(162, w); buddhaAt(200, 162, 104); const k = 1 - w; veil(0.55 * k, () => { g.save(); g.translate(0, 326); g.scale(1, -1); g.beginPath(); g.rect(L, 0, R - L, 164); g.clip(); lotus(200, 162, 104); light(200, 98, 9, GOLD, 1); g.restore(); }); for (let n = 0; n < 8; n++) seg(200 - 40 + n * 3, 172 + n * 10, 240 - n * 3, 172 + n * 10, GOLD, 0.45 * k, 1.1); },
    // 人抓住一根藤不放：抓得越紧，藤把他缠得越密；光在上面没有动
    grip: (t) => { night(186); const k = t(0.05, 0.9); buddhaAt(290, 150, 84); vine((u) => [lerp(120, 262, u), 214 - Math.sin(u * 3) * 46], t(0, 0.2), { leaf: 7, w: 2.4 }); who(118, 212, 1, 7); tangle(118, 208, 50, k); },
    // 左边一只座、右边一块空地：在、不在；两边一起变虚，天水之间的光照旧
    after: (t) => { sky(1); hills(150); moon(200, 62, 1); lake(154, 0.12); bank([[L, 214], [40, 206], [200, 214], [360, 206], [R, 214]], '#22263a'); const f = t(0.35, 0.8); seat(98, 236, 100, f); faint(f, () => M.mat(302, 236, 44), 1); const x = lerp(98, 302, t(0.05, 0.3)) - 102 * t(0.7, 1); lean(110, 178, 292, 206, 1 - f, 14, 20); who(x, 262, 1, 6); for (let n = 0; n < 6; n++) seg(188 - n % 3 * 4, 160 + n * 8, 212 + n % 4 * 4, 160 + n * 8, GOLD, 0.45, 1); },
    // 底下的人用藤去缠天上的光，藤够不着，全缠在自己头上，挡住了眼前
    thicket: (t) => { night(190); buddhaAt(200, 112, 92); const k = t(0.05, 0.85); for (const [x, r, s] of [[52, 34, 0], [128, 40, 2], [206, 36, 4], [282, 42, 1], [358, 34, 3], [-60, 40, 5], [-170, 36, 2.4], [470, 40, 0.6], [580, 36, 3.3]]) { who(x, 238, 1 - 0.5 * k, 5.5); vine((u) => [x + Math.sin(u * 6 + s) * 13, 222 - u * 78 * (1 - 0.7 * t(0.45, 0.8))], t(0.02, 0.35), { leaf: 7, w: 2 }); tangle(x, 232, r, k, s); } },
    // 莲花座变虚，它的光散到山、水、树、人家、稻子上，全是一样的光
    world: (t) => { sky(1); const k = t(0.08, 0.55); hills(150); flood('#24302e', 154); g.beginPath(); g.moveTo(R, 176); g.bezierCurveTo(420, 168, 300, 204, 190, 196); g.bezierCurveTo(60, 190, 40, 236, L, 232); g.lineTo(L, 262); g.bezierCurveTo(60, 262, 80, 214, 200, 222); g.bezierCurveTo(330, 230, 430, 192, R, 204); g.closePath(); K.fill('#1c4a70'); ink(LAMP, 0.8, 1); seat(200, 152, 96, k); glow(200, 160, 420, GOLD, 0.3 * k); const P = [[56, 206, 0.95], [330, 176, 0.75], [-90, 214, 1], [480, 184, 0.9], [620, 200, 1]]; P.forEach(([x, y, s]) => tree(x, y, s)); for (const [x, y, s] of [[112, 180, 0.85], [262, 176, 0.75], [294, 184, 0.9], [-180, 200, 1], [550, 190, 0.95]]) hut(x, y, s, 1, 0.4 + 0.6 * k); for (let n = 0; n < 24; n++) { const x = L + n * 52 + RND[n] * 20; for (const d of [-9, 0, 8]) rice(x + d, 262 + (n % 3) * 8 + (d ? 0 : 4), 0.5, 9, { tilt: d * 0.02 }); } const a = t(0.5, 0.85); for (const [x0, y0, x1, y1] of [[56, 150, 112, 160], [112, 160, 200, 208], [200, 208, 294, 160], [294, 160, 330, 134], [200, 208, 130, 250], [200, 208, 280, 250], [-90, 150, 56, 150], [330, 134, 480, 130]]) lean(x0, y0, x1, y1, a, 10, 12); motes(200, 200, 190, 90, a, 40); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
