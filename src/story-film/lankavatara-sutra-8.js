// 《楞伽经》第 8 页（第七品「变化」）的画面。说法和零件照第 5 页（lankavatara-sutra-5.js 开头）。
// 根本的佛 = 天上的日轮（谁也够不着）；化身佛 = 地上的莲花座金光；金刚手 = 跟在后面的蓝白光，身边一支金刚杵。
import { BODHI, DEEP, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RED, RND, TAU, WATER, WHITE, cl, lanka, lerp, makeFilm, ramp, starts } from './lankavatara-sutra-5.js';

const B = (at, set, dur = 7) => ({ at, set, dur, p: {} });
export const BEATS = [
  B('攒了一连串的疑问', 'ask', 6.5),
  B('没有说过、也没有讲过一个字', 'silent', 8),
  B('托着洗净的空钵走了一趟', 'bowl', 8),
  B('走到半路，只想停在自己的安宁里', 'halfway', 8),
  B('因为解脱只有一种滋味', 'taste', 7.5),
  B('还有一层障碍', 'gauze', 7),
  B('过去诸佛早已用过的那些文字', 'words', 7.5),
  B('在生死里流转的是如来藏', 'under', 7.5),
  B('他时时跟着的是佛的化身', 'vajra', 8),
  B('就像陶工借助泥土', 'potter', 8),
  B('不明白的人会落到两边', 'sides', 7.5),
  B('他们只走这条路', 'road', 7.5),
  B('留在心的深处', 'four', 7.5),
];

/** 茅草屋：泥墙、木门框、厚茅草顶，不开窗。门脚在 (x, y)，lit 门里的灯。第 9、10 页也用 */
export const hutOf = (K, S) => (x, y, k, lit = 0) => { const { g, at, path, seg } = K, { sh } = S.T, F = S.M.fill, I = S.mink; at(x, y, 0, () => { g.scale(k, k); sh('M-34 0 L-32 -34 C-16 -37 16 -37 32 -34 L34 0 Z'); F('#6a4e3c'); I(OCHRE, 0.9, 1.1); for (const [a, b] of [[-26, -10], [-20, -22], [17, -8], [22, -20], [-24, -28], [20, -29]]) seg(a, b, a + 6, b + 0.6, OCHRE, 0.35, 0.9); path([[-8, 0], [-7, -23], [7, -23], [8, 0]]); g.closePath(); F('#17111a'); if (lit > 0.02) F(`rgba(255,206,130,${0.92 * lit})`); I(OCHRE, 1, 2); sh('M-47 -25 C-40 -34 -26 -52 -8 -57 C-3 -60 3 -60 8 -57 C26 -52 40 -34 47 -25 C30 -31 -30 -31 -47 -25 Z'); F('#8a6a34'); I(GOLD, 1, 1.3); for (let n = 0; n < 13; n++) { const u = n / 12; g.beginPath(); g.moveTo(lerp(-8, 8, u), -57); g.quadraticCurveTo(lerp(-28, 28, u), -46, lerp(-43, 43, u), -28 - Math.sin(u * Math.PI) * 2); I(GOLD, 0.4, 0.8); } }); };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, seg, sky } = K;
  const S = lanka(K), { T, M, deep, court, maha } = S, { veil, flood, glow, rays, tree, ground, hills, box, sh } = T;
  const hut = hutOf(K, S);
  /** 天上的日轮：根本的佛 */
  const sun = (x, y, a, r = 17) => { glow(x, y, r * 6, BODHI, 0.55 * a); rays(x, y, r + 7, r + 24, 28, BODHI, 0.7 * a, 1.2); veil(a, () => { ell(x, y, r, r); fill('#ffe2a0'); ink('255,246,220', 1, 1.2); }); };
  /** 一支金刚杵（印度早期的样子：束腰的一捆，两头张开） */
  const vajra = (x, y, k, a = 1) => veil(a, () => at(x, y, -0.9, () => { g.scale(k, k); path([[-38, 0], [-31, -8.5], [-17, -6.6], [-6, -3.6], [6, -3.6], [17, -6.6], [31, -8.5], [38, 0], [31, 8.5], [17, 6.6], [6, 3.6], [-6, 3.6], [-17, 6.6], [-31, 8.5]]); g.closePath(); fill('#a8842e'); ink('255,236,180', 1, 1.3); for (const e of [-1, 1]) for (const u of [-1, 0, 1]) seg(e * 7, u * 1.4, e * 31, u * 4.6, '255,236,180', 0.75, 1); seg(0, -4.4, 0, 4.4, '255,236,180', 1, 2.4); }));
  /** 弯路：f(u)→点，宽 w(u) */
  const lane = (f, w, c = '#5e4a40') => { const A = [], C = []; for (let n = 0; n <= 40; n++) { const u = n / 40, [x, y] = f(u), [p, q] = f(u + 0.01), d = Math.hypot(p - x, q - y) || 1, X = ((q - y) / d) * w(u), Y = (-(p - x) / d) * w(u); A.push([x + X, y + Y]); C.unshift([x - X, y - Y]); } path([...A, ...C]); g.closePath(); fill(c); for (const P of [A, C]) { path(P); ink(OCHRE, 0.75, 1); } };

  return M.stage({
    // 大慧那边一问接一问飘过去，佛的光稳稳听着
    ask: (t) => { court(1, t(0.05, 0.5)); for (let n = 0; n < 7; n++) { const a = t(0.06 + n * 0.1, 0.2 + n * 0.1), u = 0.16 + n * 0.11; light(lerp(296, 150, u), 172 - Math.sin(Math.PI * u) * (46 + n * 7), 4.2 * a, LAMP, a); } },
    // 左边菩提树下觉悟，右边两棵树之间涅槃；月亮走过一路，中间安安静静，一个字也没有
    silent: (t) => { sky(1); hills(168); ground(178, '#1f3036', 0.05); const k = t(0.04, 0.9); T.dotted((u) => [lerp(66, 332, u), 84 - Math.sin(Math.PI * u) * 44], 18, PALE, 0.4, 1.3, k); moon(lerp(66, 332, k), 84 - Math.sin(Math.PI * k) * 44, 1); tree(66, 228, 1.15); tree(288, 226, 0.72, { bloom: t(0.6, 0.9) }); tree(374, 226, 0.72, { bloom: t(0.6, 0.9) }); lane((u) => [lerp(20, 390, u), 252 + Math.sin(u * 6) * 5], () => 8); light(lerp(66, 334, k), 238 + Math.sin(k * 6) * 4, 8, BODHI, 1); glow(lerp(66, 334, k), 238, 54, BODHI, 0.6); },
    // 光带着一只空钵，沿着几户人家走一趟，又走回来；钵还是空的
    bowl: (t) => { sky(1); K.dawn(0.4); hills(150); ground(160, '#2a2c34', 0.05); for (const [x, k, d] of [[70, 1.5, 0], [180, 1.7, 1], [298, 1.6, 2]]) hut(x, 212, k * 0.95, 0.7 + 0.1 * d); M.road(246, 16); const u = t(0.04, 0.96), v = u < 0.5 ? u * 2 : 2 - u * 2, x = lerp(70, 350, v); glow(x, 230, 50, BODHI, 0.6); light(x, 226, 7.4, BODHI, 1); M.bowl(x + (u < 0.5 ? 26 : -26), 252, 0.95, 0); },
    // 长路半途树荫下，几点光坐着不走了；化身佛在前面点亮后半段路，他们又动身
    halfway: (t) => { sky(1); hills(136); ground(146, '#1f3034', 0.05); const f = (u) => [lerp(10, 330, u) + Math.sin(u * 6.5) * 34, lerp(282, 146, u ** 0.8)], k = t(0.42, 0.95), b = t(0.2, 0.45); lane(f, (u) => lerp(15, 4, u)); tree(120, 212, 1.05); glow(338, 132, 130, GOLD, 0.3 + 0.5 * b); T.dotted((u) => { const [x, y] = f(lerp(0.45, 1, u)); return [x, y]; }, 14, BODHI, 0.95, 2.2, b); T.enthroned(330, 142, 62, b); for (let n = 0; n < 5; n++) { const s = 0.36 + n * 0.025, [x, y] = f(lerp(s, 0.84 + n * 0.022, k)), q = ramp(k, 0, 0.15); light(lerp(96 + n * 14, x, q), lerp(224 + (n % 2) * 6, y - 4, q), lerp(5, 3.6, k), LAMP, 1); } },
    // 三条颜色不同的河流进同一片海，海水只有一种颜色
    taste: (t) => { sky(1); hills(92); flood('#24362f', 98); T.grass(106, 180, 50); const k = t(0.03, 0.55), f = [(u) => [lerp(40, 120, u) + Math.sin(u * 6) * 14, lerp(100, 206, u)], (u) => [200 + Math.sin(u * 7 + 1) * 16, lerp(100, 206, u)], (u) => [lerp(366, 286, u) + Math.sin(u * 6 + 2) * 14, lerp(100, 206, u)]]; f.forEach((q, n) => lane((u) => q(u * Math.max(0.03, k)), (u) => lerp(3, 14, u * k), ['#7a5a3e', '#2f7a68', '#4a5aa8'][n])); deep(202, { amp: 2, rows: 9, gold: 0.25 * t(0.5, 0.95) }); f.forEach((q, n) => { for (let m = 0; m < 9; m++) { const v = (m / 9 + T.now * 0.14) % 1; if (v < k) { const [x, y] = q(v); ell(x, y, 2.4, 1.2); fill(`rgba(${[OCHRE, JADE, LAMP][n]},0.9)`); } } const a = t(0.5, 0.6) * (1 - t(0.62, 0.95)); glow(120 + n * 82, 216, 56, [OCHRE, JADE, '130,150,240'][n], a); }); glow(200, 250, 200, GOLD, 0.4 * t(0.6, 0.95)); },
    // 月亮前面一层薄云；云撩开，山河清清楚楚
    gauze: (t) => { const k = t(0.25, 0.9); sky(1); moon(200, 76, 1); glow(200, 76, 100, GOLD, 0.3 + 0.4 * k); hills(158); g.beginPath(); g.moveTo(L, 190); for (let x = L; x <= R; x += 8) g.lineTo(x, 172 - 24 * Math.sin(x * 0.021 + 0.7) - 12 * Math.sin(x * 0.047)); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#2c3c66'); ink(k > 0.5 ? GOLD : PALE, 0.4 + 0.5 * k, 1.2); deep(204, { amp: 1, rows: 7 }); S.glint(200, 208, 278, k); for (let n = 0; n < 30; n++) { const x = lerp(-60, 460, (n * 0.618) % 1), e = x < 200 ? -1 : 1; glow(x + e * k * 330, 40 + RND[n] * 220, 74, '156,168,206', 0.5 * (1 - k * 0.8)); } },
    // 一排莲花座：过去的佛一朵接一朵亮起，光从头到尾是同一团，传到这一朵
    words: (t) => { sky(1); hills(120); deep(170, { amp: 1, rows: 10 }); const k = t(0.03, 0.85) * 5; for (let n = 0; n < 5; n++) { const x = 40 + n * 78, y = lerp(168, 240, n / 4), w = lerp(38, 84, n / 4), a = cl(k - n); T.lotus(x, y, w, { line: PINK, a: 0.35 + 0.65 * a }); glow(x, y - w * 0.42, w * 0.9, BODHI, 0.7 * a); light(x, y - w * 0.42, 3 + n * 1.2, BODHI, a); if (n < 4) { const X = x + 78, Y = lerp(168, 240, (n + 1) / 4) - lerp(38, 84, (n + 1) / 4) * 0.42; T.dotted((u) => [lerp(x, X, u), lerp(y - w * 0.42, Y, u) - Math.sin(Math.PI * u) * 34], 9, GOLD, 0.95, 1.6 + n * 0.15, cl((k - n - 0.35) * 1.5)); } } },
    // 海面上的泡沫一个个破掉；海底深处一团金光一直往前走，走到亮处
    under: (t) => { sky(1); hills(80); deep(98, { amp: 6, rows: 16 }); glow(400, 262, 130, GOLD, 0.6 * t(0.3, 0.95)); for (let n = 0; n < 34; n++) { const v = (T.now * 0.7 + RND[n]) % 1, x = L * 0.2 + RND[n + 40] * 640, r = 2 + v * 5; ell(x, 100 + RND[n + 80] * 16, r, r * 0.8); ink(LAMP, 0.9 * (1 - v), 1.1); } const k = t(0, 1), x = lerp(20, 330, k), y = 232 + Math.sin(k * 9) * 14; T.dotted((u) => [lerp(-20, x - 12, u), 232 + Math.sin(((lerp(-20, x - 12, u) - 20) / 310) * 9) * 14], 22, GOLD, 0.6, 1.6); glow(x, y, 80, GOLD, 0.8); light(x, y, 8.5, GOLD, 1); },
    // 化身佛走在路上，金刚手的光带着金刚杵跟在后面；天上的日轮，他够不着
    vajra: (t) => { sky(1); hills(166); ground(176, '#221f32', 0.05); sun(200, 62, t(0.02, 0.3)); M.road(238, 15); const k = t(0.05, 0.95), x = lerp(120, 330, k); T.dotted((u) => [lerp(x - 74, 200, u * 0.62), lerp(206, 62, u * 0.62)], 9, LAMP, 0.7 * t(0.55, 0.85), 1.5); T.lotus(x, 236, 46, { line: BODHI }); glow(x, 210, 50, BODHI, 0.7); light(x, 212, 7, BODHI, 1); light(x - 74, 220, 6.4, LAMP, 1); glow(x - 74, 220, 40, LAMP, 0.6); vajra(x - 108, 218, 0.95); },
    // 陶工的轮子转着，一团泥长成罐；旁边已经做好大大小小的器物，各有各的用处
    potter: (t) => { sky(1); hills(140); ground(150, '#2c2624', 0.05); T.hut(-60, 200, 1.6); tree(470, 210, 1); const k = t(0.06, 0.6); glow(200, 190, 130, GOLD, 0.35); M.wheel(200, 232, 1.45, T.now * 5, k); light(124, 214, 7.2, BODHI, 1); glow(124, 214, 46, BODHI, 0.5); at(58, 236, 0, () => M.clod(1.2)); [[296, 216, 40], [336, 238, 54], [376, 218, 34]].forEach(([x, y, h], n) => veil(t(0.3 + n * 0.2, 0.45 + n * 0.2), () => at(x, y, 0, () => M.pot(0, 0, h)))); veil(t(0.75, 0.9), () => M.lamp(290, 252, 1.2, 1)); veil(t(0.82, 0.96), () => M.bowl(246, 264, 0.8, 1)); },
    // 左边灯灭了，以为什么都没有；右边把一块大石拴得牢牢的，以为永远不变；中间一条路亮着
    sides: (t) => { sky(1); hills(146); ground(156, '#241f34', 0.05); const a = t(0.1, 0.3), b = t(0.35, 0.6), c = t(0.65, 0.95); lane((u) => [200 + Math.sin(u * 5) * 16, lerp(300, 158, u)], (u) => lerp(24, 5, u), c > 0.3 ? '#7a6448' : '#4a3e40'); glow(200, 166, 120, GOLD, 0.7 * c); light(200, 238, 7, c > 0.5 ? GOLD : LAMP, 1); M.lamp(74, 226, 1.7, 1 - a); M.smoke(88, 206, 74, a); light(108, 246, 5, LAMP, 1); path([[270, 236], [260, 210], [272, 180], [298, 162], [324, 170], [352, 156], [374, 188], [380, 236]]); g.closePath(); fill('#565a74'); ink(PALE, 1, 1.4); for (const [a, c] of [[312, 158], [326, 214], [316, 222]]) seg(a, c, a + 10, c + 5, PALE, 0.4, 1); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(267 - n * 2, 192 + n * 7); g.quadraticCurveTo(320, 204 + n * 7, lerp(267, 375, b), 192 + n * 7); ink(RED, b, 2.4); } light(272, 246, 5, LAMP, 1); },
    // 三条小路并成一条大路，大大小小的光都走在上面，通到日出的地方
    road: (t) => { const k = t(0.04, 0.9); sky(1 - 0.5 * k); K.dawn(0.8 * k); hills(120); flood('#26383a', 128); T.grass(138, 290, 60); glow(200, 122, 170, GOLD, 0.35 + 0.4 * k); const main = (u) => [200, lerp(214, 126, u)]; for (const x of [40, 200, 360]) lane((u) => [lerp(x, 200, u * u * (3 - 2 * u)), lerp(300, 208, u)], (u) => lerp(11, 9, u)); lane(main, (u) => lerp(15, 4, u), '#7a6448'); for (let n = 0; n < 21; n++) { const v = Math.min(cl(k * 1.35 - (n % 7) * 0.05), 0.97 - n * 0.022), x0 = [40, 200, 360][n % 3], p = v < 0.5 ? (() => { const u = v * 2; return [lerp(x0, 200, u * u * (3 - 2 * u)), lerp(300, 208, u)]; })() : [200, lerp(208, 128, (v - 0.5) * 2)], z = 1 - v * 0.6; light(p[0] + (RND[n] - 0.5) * 20 * z, p[1] + (RND[n + 30] - 0.5) * 8 * z, 4.6 * z, [LAMP, GOLD, WHITE][n % 3], 1); } },
    // 深海里沉着四团不同颜色的浑水，一团一团散掉，海透亮起来
    four: (t) => { sky(1); hills(84); const k = t(0.1, 0.95); deep(100, { amp: lerp(6, 0.4, k), rows: 15, gold: 0.5 * k }); [[70, 196, RED], [160, 238, PINK], [256, 204, '150,112,214'], [346, 242, '150,140,110']].forEach(([x, y, c], n) => { const q = t(0.12 + n * 0.17, 0.36 + n * 0.17); for (let m = 0; m < 9; m++) { const a = m * 2.4 + n, d = (14 + m * 2) * (1 + q * 1.6); glow(x + Math.cos(a + T.now * 0.3) * d, y + Math.sin(a + T.now * 0.3) * d * 0.55, 30, c, 0.55 * (1 - q)); } light(x, y, 5, GOLD, q); glow(x, y, 50, GOLD, 0.4 * q); }); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
