// 《中论颂》第 26 品（观十二因缘品）的画面。零件照第 1 品的 mula。
// 十二环节 = 十二个藤圈，一个扣一个，围成一圈；停下来时从头一个起，一个个变虚、松开。雾 = 无明。灭的是苦，山、月、田、屋子都还在。
import { FIRE, GOLD, JADE, L, LAMP, OCHRE, PALE, R, RND, TAU, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';
import { HUES } from './mulamadhyamakakarika-22.js';

export const BEATS = [
  { at: '第一环是无明', set: 'fog', dur: 7.5, p: {} },
  { at: '为了再次投生', set: 'acts', dur: 8.5, p: {} },
  { at: '名色就是心与身', set: 'form', dur: 8, p: {} },
  { at: '眼、耳、鼻、舌、身、意六种感官', set: 'six', dur: 7.5, p: {} },
  { at: '三样碰到一起', set: 'touch', dur: 8, p: {} },
  { at: '就有第八环渴爱', set: 'thirst', dur: 8, p: {} },
  { at: '渴求的人就伸手去抓', set: 'grip', dur: 8, p: {} },
  { at: '就开始运转', set: 'wheel', dur: 8.5, p: {} },
  { at: '又一个新的生命来到世上', set: 'birth', dur: 8, p: {} },
  { at: '就有第十二环老死', set: 'old', dur: 8.5, p: {} },
  { at: '从头看一遍', set: 'chain', dur: 9, p: {} },
  { at: '不明白的人造作行', set: 'push', dur: 8, p: {} },
  { at: '无明的灭', set: 'clear', dur: 8.5, p: {} },
  { at: '头一环停了', set: 'stop', dur: 9, p: {} },
  { at: '就这样彻底灭了', set: 'ease', dur: 9, p: {} },
];

const sets = (K) => {
  const { g, at, ell, ink, moon, path, seg, sky } = K;
  const M = mula(K), { T, fill, faint, lean, motes, rice, smoke, lamp, vine, boulder, plain, road, who, mat, mango, pot, clod, bowl, waterlily } = M, { veil, hills, flood, glow, tree, hut } = T;
  const heap = (x, y, k, n) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-30, 0); g.quadraticCurveTo(-14, -8, 0, -34); g.quadraticCurveTo(14, -8, 30, 0); g.quadraticCurveTo(0, 7, -30, 0); g.closePath(); fill(`rgba(${HUES[n]},0.5)`); ink(HUES[n], 1, 1.4); for (let q = 0; q < 30; q++) { const v = RND[q + n * 7], w = 26 * v; ell((RND[q + 50] * 2 - 1) * w, -30 + v * 30, 1.5, 1.1); K.fill(`rgba(${HUES[n]},0.95)`); } });
  /** 雾：一条条横着漂，k 多浓 */
  const mist = (k, y0 = 90, y1 = 280) => { if (k <= 0.01) return; for (let n = 0; n < 40; n++) { const x = L + ((RND[n] * (R - L) + T.now * (5 + RND[n + 40] * 6)) % (R - L)), y = lerp(y0, y1, RND[n + 80]); g.save(); g.translate(x, y); g.scale(1, 0.24); glow(0, 0, 130 + RND[n + 120] * 90, '176,184,206', 0.42 * k); g.restore(); } };
  const country = () => { plain(170); moon(306, 52, 1); hut(74, 192, 1.1, 1, 0.9); hut(118, 186, 0.9, 1, 0.9); tree(346, 200, 0.95, { bloom: 1 }); tree(-100, 200, 1.1, { bloom: 0 }); tree(520, 200, 1.1, { bloom: 0 }); hut(450, 190, 1, 1, 0.9); };
  /** 藤圈：f(n) = [出来多少, 变虚松开多少] */
  const hoops = (f) => { for (let n = 0; n < 12; n++) { const [k, off] = f(n), a = -Math.PI / 2 + (n / 12) * TAU, x = 200 + Math.cos(a) * 112, y = 150 + Math.sin(a) * 90; if (k <= 0.01) continue; at(x + Math.cos(a) * off * 10, y + off * off * (244 - y + (n % 3) * 7), a + Math.PI / 2 + off * (n % 2 ? 0.5 : -0.5), () => faint(off, () => { const b = n % 2 ? 11 : 17, f = (q) => (u) => { const v = -Math.PI + TAU * u; return [Math.cos(v) * (35 + Math.sin(v * 3 + n) * 1.6 + q * Math.sin(v * 9)), Math.sin(v) * (b + Math.sin(v * 2 + n * 2) * 1.6 + q * Math.cos(v * 9))]; }; vine(f(0), k, { leaf: 8, w: M.dot ? 1.4 : 3.6, c: '150,112,72' }); if (!M.dot) vine(f(1.8), k, { leaf: 0, w: 1.3, c: OCHRE }); }, 0.75 * (1 - 0.5 * off))); } };
  return M.stage({
    // 一个人在路上，雾合过来，屋子、树、路都看不清了
    fog: (t) => { country(); road(236, 17); who(200, 228, 1, 7); mist(1.5 * t(0.02, 0.8)); glow(200, 228, 34, LAMP, 0.5); who(200, 228, 1, 6); },
    // 雾里，他一步步踩出脚印，脚印带着他往其中一条路上去
    acts: (t) => { plain(150); const P = (d, u) => [200 + d * 150 * Math.pow(u, 1.2), lerp(276, 166, u)]; for (const d of [-1, 0, 1]) { g.beginPath(); for (let u = 0; u <= 1.01; u += 0.1) { const [x, y] = P(d, u); g.lineTo(x - lerp(20, 5, u), y); } for (let u = 1; u >= -0.01; u -= 0.1) { const [x, y] = P(d, u); g.lineTo(x + lerp(20, 5, u), y); } g.closePath(); K.fill('#4e3a2c'); } hut(50, 166, 1, 1, 0.8); tree(200, 170, 0.75, { bloom: 0 }); hut(350, 168, 1.3, 1, 1); hut(384, 164, 0.9, 1, 1); const u = t(0.04, 0.95); for (let n = 0; n < 15; n++) { const v = n / 16; if (v > u) break; const [x, y] = P(1, v); ell(x + (n % 2 ? 6 : -6) * (1 - v * 0.6), y, 4.6 * (1 - v * 0.6), 2.6 * (1 - v * 0.6)); K.fill('rgba(16,12,10,0.9)'); } mist(0.7, 100, 240); const [x, y] = P(1, u); who(x, y - 9, 1, 7 - 2 * u); },
    // 一点光落进泥里，泥一圈圈围上来，长成一个罐子的样子，光还在里头亮着
    form: (t) => { plain(180); const d = t(0.02, 0.25), k = t(0.25, 0.9), y = lerp(60, 212, d); glow(200, 212, 120, LAMP, 0.35 * d); ell(200, 252, 70, 13); K.fill('#6e4630'); ink(OCHRE, 1, 1.3); if (k > 0.01) { g.save(); g.beginPath(); g.rect(80, 252 - 124 * k, 240, 200); g.clip(); pot(200, 254, 112); g.restore(); for (let n = 0; n < 5; n++) if (n / 5 < k) { const v = 250 - n * 20; g.beginPath(); g.ellipse(200, v, [30, 48, 54, 50, 34][n], 6, 0, 0.2, Math.PI - 0.2); ink(GOLD, 0.35, 1); } } glow(200, y, 60, LAMP, 0.7); who(200, y, 1, 8); motes(200, 210, 90, 50, k * (1 - k) * 3, 30); },
    // 屋子的六扇门窗，一扇一扇打开
    six: (t) => { plain(196); moon(340, 50, 1); M.house(200, 244, 2.5, [0, 1, 2, 3, 4, 5].map((n) => t(0.05 + n * 0.13, 0.2 + n * 0.13)), 1); who(192, 224, 1, 8); },
    // 屋里的一点光、开着的窗、窗外的花，三样连上；一碰着，暖意漫开
    touch: (t) => { sky(1); moon(318, 96, 1); hills(176); flood('#26302c', 180); ell(268, 214, 60, 11); K.fill('#1c4a70'); ink(LAMP, 0.9, 1.1); waterlily(262, 214, 78, 1.7); g.beginPath(); g.rect(L - 50, -400, R - L + 100, 1200); g.moveTo(196, 226); g.bezierCurveTo(184, 170, 184, 110, 200, 78); g.bezierCurveTo(230, 62, 310, 60, 340, 80); g.bezierCurveTo(356, 120, 354, 180, 346, 226); g.closePath(); g.fillStyle = '#4a3a34'; g.fill('evenodd'); for (let n = 0; n < 90; n++) { const x = lerp(L, R, RND[n]), y = lerp(-20, 290, RND[n + 40]); if (x > 176 && x < 364 && y > 54 && y < 236) continue; ell(x, y, 6, 1.1); K.fill('rgba(220,190,150,0.18)'); } g.beginPath(); g.moveTo(196, 226); g.bezierCurveTo(184, 170, 184, 110, 200, 78); g.bezierCurveTo(230, 62, 310, 60, 340, 80); g.bezierCurveTo(356, 120, 354, 180, 346, 226); g.closePath(); ink('112,82,64', 1, 9); ink(OCHRE, 0.7, 1.2); const k = t(0.05, 0.45), b = t(0.5, 0.95); glow(188, 160, 230, FIRE, 0.5 * b); who(80, 190, 1, 8.5); lean(94, 188, 184, 164, k, 11, 12); lean(192, 162, 252, 146, k, 10, 10); motes(150, 180, 130, 60, b, 44); },
    // 罐里的水舀了一碗又一碗，空碗越摆越多，人还守在罐边
    thirst: (t) => { plain(190); pot(318, 246, 96); const N = 6; for (let n = 0; n < N; n++) { const k = t(0.02 + n * 0.15, 0.12 + n * 0.15), e = t(0.1 + n * 0.15, 0.18 + n * 0.15); if (k <= 0.01) continue; const X = 52 + (n % 3) * 50, Y = 262 - ((n / 3) | 0) * 34; at(lerp(262, X, e), lerp(192, Y, e) - 30 * Math.sin(Math.PI * e), 0, () => bowl(0, 0, 0.8, 1 - e)); } glow(236, 206, 70, FIRE, 0.25 + 0.5 * t(0.2, 1)); who(236, 206, 1, 7.5); },
    // 四根藤从人那里长出去，缠住果子、石头、罐子、和自己
    grip: (t) => { plain(116); const X = [[76, 150], [324, 150], [84, 246], [316, 246]]; M.mat(76, 172, 22); mango(76, 150, 17); boulder(324, 166, 0.9); pot(84, 262, 40); at(316, 254, 0, () => clod(1)); X.forEach(([x, y], n) => { const k = t(0.03 + n * 0.12, 0.35 + n * 0.12); vine((u) => { if (u < 0.6) { const v = u / 0.6; return [lerp(200, x, v), lerp(206, y, v) + Math.sin(v * 7) * 9 * (1 - v)]; } const a = (u - 0.6) / 0.4 * TAU * 1.6 + (x > 200 ? Math.PI : 0), q = 25 * Math.min(1, (u - 0.6) * 8); return [x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8]; }, k, { leaf: 15, w: 2.6 }); }); for (let n = 0; n < 2; n++) vine((u) => { const a = u * TAU * 1.2 + n * 2.6; return [200 + Math.cos(a) * (20 + n * 5), 206 + Math.sin(a) * (15 + n * 4)]; }, t(0.55, 0.95), { leaf: 9, w: 2.2 }); who(200, 206, 1, 8); },
    // 藤一牵，轮子就转；后来藤松了落在地上，轮子慢下来，人走开了
    wheel: (t) => { plain(186); moon(330, 48, 1); const a = t(0.02, 0.2), off = t(0.5, 0.68), c = t(0.66, 0.98), sp = 1 - t(0.55, 0.9); M.wheel(130, 238, 1.7, 6 * a * sp, 0.1 + 0.8 * t(0.05, 0.5)); veil(a * sp, () => M.turning(130, 238, 1.7, 1, 3)); vine((u) => [lerp(190, 268, u), lerp(216, 210, u) + Math.sin(u * 9) * 8 * (1 - off) + off * (46 + Math.sin(u * 11) * 4)], a, { leaf: 8, w: 2.6 }); const x = lerp(276, 366, c), y = lerp(208, 196, c); glow(x, y, 70, GOLD, 0.6 * off); who(x, y, 1, 7.5); },
    // 五堆谷子拢到一处，上头亮起一点新的光
    birth: (t) => { plain(184); const k = t(0.03, 0.45), b = t(0.5, 0.9); [-140, -72, 0, 72, 140].forEach((d, n) => heap(200 + d * lerp(1, 0.42, k), 246 + [0, 10, 16, 10, 0][n], 1.05, n)); glow(200, 190, 150, GOLD, 0.6 * b); motes(200, 210, 60, 40, b, 36); who(200, lerp(226, 178, b), b, 8.5); },
    // 花树的花落尽，灯烧完，雨下来，人还坐在树下
    old: (t) => { plain(196); const a = t(0.05, 0.6), r = t(0.45, 0.85); tree(136, 226, 1.6, { bloom: 1 - a }); for (let n = 0; n < 34; n++) { const f = cl(a * 1.5 - RND[n] * 0.5); if (f <= 0) continue; ell(70 + RND[n + 40] * 140 + Math.sin(f * 6 + n) * 7, lerp(110, 238 + RND[n + 80] * 26, f), 3.4, 2); K.fill('rgba(226,150,164,0.9)'); } boulder(300, 254, 1.1, '#3e4460'); lamp(296, 222, 1.7, 1 - t(0.4, 0.7)); smoke(311, 208, 74, t(0.65, 0.85)); for (let n = 0; n < 110; n++) { const v = (T.now * 0.8 + RND[n]) % 1, x = lerp(L, R, RND[(n * 3 + 7) % 200]), y = v * 290; seg(x, y, x - 2.5, y + 11, LAMP, 0.5 * r, 1); } mat(220, 252, 22); who(220, 242, 1 - 0.45 * a, 7); },
    // 十二个藤圈一个扣一个，围成一圈，把人围在当中
    chain: (t) => { plain(196); hoops((n) => [t(0.02 + n * 0.07, 0.11 + n * 0.07), 0]); glow(200, 150, 100, FIRE, 0.35 * t(0.8, 0.98)); who(200, 154, 1, 8); },
    // 左边雾里的人推着轮子转；右边看清了的人坐着，一样的轮子停在那里
    push: (t) => { plain(180); moon(322, 48, 1); const k = t(0.02, 0.2); M.wheel(98, 238, 1.4, 6 * k, 0.1 + 0.8 * t(0.05, 0.9)); M.turning(98, 238, 1.5, k, 3); const a = T.now * 1.4; who(98 + Math.cos(a) * 62, 222 + Math.sin(a) * 15, 1, 7); for (let n = 0; n < 22; n++) { g.save(); g.translate(lerp(L, 96, n / 21) + Math.sin(T.now * 0.2 + n) * 10, lerp(120, 262, RND[n + 80])); g.scale(1, 0.26); glow(0, 0, 100 , '176,184,206', 0.5); g.restore(); } M.wheel(272, 238, 1.4, 0, 0.1); const b = t(0.35, 0.8); glow(354, 206, 80, GOLD, 0.6 * b); mat(354, 218, 20); who(lerp(312, 354, b), lerp(200, 206, b), 1, 7); },
    // 同一条路，雾一层层散掉，屋子、树、月亮都露出来
    clear: (t) => { country(); road(236, 17); const k = 1 - t(0.1, 0.9); mist(1.5 * k); glow(200, 226, 60 + 130 * (1 - k), GOLD, 0.35 * (1 - k)); mat(200, 238, 20); who(200, 228, 1, 7); },
    // 十二个藤圈从头一个起，一个接一个变虚、松开、落下
    stop: (t) => { plain(196); hoops((n) => [1, t(0.03 + n * 0.07, 0.17 + n * 0.07)]); const k = t(0.5, 1); glow(200, 154, 110, GOLD, 0.5 * k); who(200, 154, 1, 8); },
    // 压在人四周的一大堆石头散成光点；月亮、田、屋子都还在，人安稳坐着
    ease: (t) => { country(); for (let n = 0; n < 14; n++) for (const d of [-7, 0, 8]) rice(-190 + n * 58 + d, 284, 0.3, 9, { tilt: d * 0.012 }); const P = [[150, 258, 1.2], [250, 258, 1.2], [200, 264, 1.3], [160, 224, 1.05], [240, 224, 1.05], [200, 200, 1]]; P.forEach(([x, y, k], n) => veil(1 - t(0.06 + n * 0.09, 0.3 + n * 0.09), () => boulder(x, y, k, '#54463e'))); const k = t(0.1, 0.85); motes(200, 220, 130, 60, Math.sin(Math.PI * k), 70); glow(200, 226, 170, GOLD, 0.45 * k); veil(k, () => mat(200, 244, 22)); who(200, 234, 0.35 + 0.65 * k, 8); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
