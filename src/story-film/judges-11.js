// 《士师记》第 11 章故事版的画面：耶弗他和他的誓愿，他的女儿。
// 光照第 9 章开头：耶弗他 = 青绿，他的女儿 = 玫粉（她的同伴 = 淡粉白），以色列人 蓝白，亚扪人与西宏 红，耶和华 = 没有轮廓的金光加散点。
// 女儿的事只画她的光、手鼓、山上的两个月、回来以后光灭；不画坛，不画火。
// 地图那几刻：上北下南，左边是约旦河和死海，上面横着雅博河，下面横着亚嫩河。
import { L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { GIRL, JEPH, WOOD } from './judges-9.js';
import { gilead } from './judges-10.js';

const ELDER = '214,226,255', FRIEND = '255,222,232', IDLE = '176,196,190';
const RND = (() => { const r = seeded(1111); return Array.from({ length: 900 }, () => r()); })();

/** 手鼓、月相、布：第 14 章的婚宴也用 */
export function mizpah(K) {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = gilead(K), { haze, shape } = S;
  /** 手鼓：一圈木框绷一张皮，没有铃片 */
  const drum = (x, y, k, rot = 0, flat = 0) => at(x, y, rot, () => { g.scale(k, k); const ry = 15 * (1 - flat * 0.6), d = 3 + flat * 6; ell(flat ? 0 : 3, d, 15, ry); fill('#5c4028'); ink(WOOD, 1, 1.2); if (flat) { g.fillStyle = '#5c4028'; g.fillRect(-15, 0, 30, d); seg(-15, 0, -15, d, WOOD, 1, 1.2); seg(15, 0, 15, d, WOOD, 1, 1.2); for (let n = 0; n < 9; n++) { const u = -13 + n * 3.25, v = Math.sqrt(1 - (u / 15) ** 2) * ry; seg(u, v + 0.5, u + (n % 2 ? 2 : -2), v + d - 0.5, '232,206,160', 0.8, 0.9); } } ell(0, 0, 15, ry); fill('#d8bd90'); ink(WOOD, 1, 2.4); ell(0, 0, 13, ry * 0.86); ink('150,112,72', 0.7, 0.8); ell(2, ry * 0.12, 5.5, ry * 0.36); fill('rgba(150,112,72,0.28)'); });
  /** 月相：p 从 0 新月到 0.5 满月到 1 又是新月 */
  const phase = (x, y, r, p, a = 1) => { haze(x, y, r * 4, r * 4, 0.7 * a * Math.sin(Math.PI * p)); ell(x, y, r, r); fill(`rgba(40,52,88,${a})`); const wax = p < 0.5, k = Math.cos(TAU * p); g.beginPath(); g.arc(x, y, r, -Math.PI / 2, Math.PI / 2, !wax); g.ellipse(x, y, Math.max(0.01, Math.abs(k) * r), r, 0, Math.PI / 2, -Math.PI / 2, wax ? k > 0 : k < 0); g.closePath(); fill(`rgba(233,215,166,${a})`); };
  /** 地上摊着的一块长布，从中间撕开；tear 撕开几成 */
  const cloth = (x, y, k, tear = 1) => at(x, y, 0, () => { g.scale(k, k); const J = [[0, -15], [6, -9], [-4, -4], [4, 1], [-3, 6], [3, 13]]; for (const e of [-1, 1]) at(e * tear * 14, e * tear * 3, e * tear * 0.16, () => { shape([[J[0][0], J[0][1]], [e * 14, -22, e * 26, -13], [e * 40, -19, e * 58, -8], [e * 52, 0, e * 62, 9], [e * 46, 13, e * 36, 18], [e * 20, 11, J[5][0], J[5][1]]]); for (const [u, v] of [...J].reverse()) g.lineTo(u, v); g.closePath(); fill('#3c6a66'); ink('150,226,206', 1, 1.2); for (const [a, b, c, d] of [[8, -10, 34, -11], [6, 0, 46, -2], [10, 8, 40, 8]]) { shape([[e * a, b], [e * (a + c) / 2, b + 5, e * c, d]]); ink('24,50,56', 0.8, 2); } shape([[e * 53, -9], [e * 47, 0, e * 56, 11]]); ink('232,214,160', 0.9, 2); }); }); // 布边软，有褶，一头一道浅色的边
  return { ...S, cloth, drum, phase };
}

export const BEATS = [
  { at: '基列人耶弗他是个大勇士', set: 'born', dur: 6.5, p: {} },
  { at: '就把耶弗他赶出去', set: 'out', dur: 7, p: {} },
  { at: '住在陀伯地', set: 'tob', dur: 7, p: {} },
  { at: '来，作我们的统帅', set: 'elders', dur: 7, p: {} },
  { at: '你们不是恨我', set: 'hate', dur: 7, p: {} },
  { at: '愿耶和华在我们中间听着', set: 'hear', dur: 7, p: {} },
  { at: '百姓立他作他们的头和统帅', set: 'head', dur: 7, p: {} },
  { at: '你和我有什么相干', set: 'send', dur: 7, p: {} },
  { at: '从亚嫩河到雅博河，直到约旦河', set: 'claim', dur: 7, p: {} },
  { at: '绕过这两国的地', set: 'round', dur: 8, p: {} },
  { at: '耶和华把西宏交在以色列手里', set: 'sihon', dur: 7.5, p: {} },
  { at: '已经三百年了', set: 'years', dur: 7.5, p: {} },
  { at: '愿作审判者的耶和华', set: 'judge', dur: 7, p: {} },
  { at: '耶和华的灵临到耶弗他身上', set: 'spirit', dur: 7, p: {} },
  { at: '凡从我家门里出来迎接我的', set: 'vow', dur: 7.5, p: {} },
  { at: '有二十座城，把他们杀得大败', set: 'towns', dur: 7, p: {} },
  { at: '他的女儿拿着手鼓', set: 'dance', dur: 7.5, p: {} },
  { at: '他一看见她，就撕裂衣服', set: 'tear', dur: 7, p: {} },
  { at: '就照你口里说出来的待我吧', set: 'say', dur: 7, p: {} },
  { at: '放我两个月', set: 'go', dur: 7.5, p: {} },
  { at: '在山上为她的童贞哭泣，一共两个月', set: 'moons', dur: 9, p: {} },
  { at: '两个月满了，她回到她父亲那里', set: 'back', dur: 8, p: {} },
  { at: '一年四天', set: 'mourn', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, ell, fill, ink, path, seg, sky } = K;
  const S = mizpah(K), { blade, booth, cloth, curve, dot, drum, fade, fire, gone, haze, hill, house, motes, oliveT, one, phase, prints, road, scene, shape, spear, spots, tufts, village, words } = S;
  const jeph = (x, y, r = 9, now = 0, a = 1) => one(x, y, JEPH, r, a, now);
  /** 他在米斯巴的家：右边一座石头房子，门朝着路 */
  const home = (now, lit = 1, x = 300, y = 212, k = 1.35) => house(x, y, k, now, { lit });
  /** 折线上按 u 取点 */
  const along = (Q) => (u) => { const N = Q.length - 1, v = cl(u) * N, n = Math.min(N - 1, Math.floor(v)), f = v - n; return [lerp(Q[n][0], Q[n + 1][0], f), lerp(Q[n][1], Q[n + 1][1], f)]; };
  /** 山：几道近的山脊，给女儿和同伴走 */
  const peaks = () => { shape([[L, 210], [-60, 130, 40, 150], [90, 96, 130, 84], [170, 60, 210, 96], [250, 128, 280, 104], [320, 66, 366, 92], [440, 130, R, 120], [R, 420], [L, 420]]); g.closePath(); fill('#22305a'); path([[-60, 146], [40, 146], [100, 104], [150, 72], [200, 92], [250, 118], [290, 98], [330, 78], [380, 100], [450, 120]]); ink(PALE, 0.25, 0.8); shape([[L, 262], [60, 190, 160, 208], [260, 236, 330, 196], [420, 170, R, 220], [R, 420], [L, 420]]); g.closePath(); fill('#1a2648'); ink(PALE, 0.6, 1.1); };
  /** 地图：约旦河、死海、雅博河、亚嫩河 */
  const JAB = (t) => [lerp(400, 112, t), 74 + Math.sin(t * 7) * 6], ARN = (t) => [lerp(400, 122, t), 166 + Math.sin(t * 6 + 1) * 6];
  const chart = (now, { hot = null, a = 0 } = {}) => {
    g.fillStyle = '#141d3a'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 70; n++) { const x = -160 + RND[n] * 720, y = -40 + RND[n + 90] * 320; if (x < 130 && x > 80) continue; shape([[x - 11, y + 4], [x - 4, y - 5, x, y - 5], [x + 5, y - 4, x + 11, y + 4]]); ink(PALE, 0.26, 0.9); }
    if (hot && a > 0) { const P = []; for (let t = 0; t <= 1.001; t += 0.05) P.push(JAB(t)); for (let t = 1; t >= -0.001; t -= 0.05) P.push(ARN(t)); path(P); g.closePath(); fill(`rgba(${hot},${0.3 * a})`); haze(250, 120, 150, 60, 0.5 * a, hot); }
    const water = (P, w) => { path(P); ink('58,110,180', 1, w); path(P); ink(LAMP, 0.4, 0.9); }; for (const F of [JAB, ARN]) water(Array.from({ length: 50 }, (_, m) => F(m / 29 - 0.7)), 5); water(Array.from({ length: 30 }, (_, m) => [106 + Math.sin(m * 0.8) * 3 + Math.sin(m * 0.37 + 2) * 6, -80 + m * 7.2]), 7);
    shape([[100, 126], [84, 142, 88, 172], [90, 204, 106, 214], [124, 204, 122, 172], [126, 140, 112, 126]]); g.closePath(); fill('#2b5a9c'); ink(LAMP, 0.8, 1.2); for (const [x, y, w] of [[96, 146, 12], [104, 160, 14], [94, 176, 10], [103, 190, 11]]) seg(x, y, x + w, y, LAMP, 0.4, 0.9);
  };
  /** 地图上的一座小城 */
  const tiny = (x, y, k, now, lit = 1, c = 0) => village(x, y, 0.13 * k, lit, now, c);
  return {
    born({ now, s }) {
      sky(0.9); S.land(192); house(120, 210, 1.25, now, { lit: 0.9 }); const t = ramp(s, 0.3, 4.6), x = lerp(150, 262, t); for (const [u, v] of [[96, 226], [118, 232], [142, 228]]) dot(u, v, 4.6, LAMP); haze(x, 228, 70, 54, 0.9 * t, JEPH); jeph(x, 228, lerp(5, 11, t), now); const k = ramp(s, 2.6, 4.6); fade(k, () => { spear(300, 254, 78, 1, 0.08); S.shield(322, 236, 1.35, 0.15); blade(346, 254, 0.8, 0.25); }); tufts(236, 40, now, 30);
    },
    out({ now, s }) {
      sky(1); S.land(192); const t = ramp(s, 0.3, 5.8), shut = ramp(s, 4.8, 6); house(92, 214, 1.5, now, { lit: 1 - 0.85 * shut }); if (shut > 0) { g.fillStyle = `rgba(92,64,40,${shut})`; g.fillRect(77, 166, 30 * shut, 48); } const P = curve([92, 226], [170, 232], [240, 262], [360, 250]); prints(P, t, JEPH, 1.2, 0.07); const [x, y] = P(t); jeph(x, y - 6, 9, now); [[98, 224], [120, 230], [76, 232], [138, 222]].forEach(([u, v]) => dot(u + t * 14, v, 5.4, LAMP)); words(134, 224, lerp(150, 300, t), 238, now, LAMP, 1 - shut, 10, 14);
    },
    tob({ now, s }) {
      sky(1); S.land(190); booth(118, 214, 1.5, 0.8); booth(300, 210, 1.2, 0.6); fire(204, 240, 0.8, now); jeph(168, 230, 9.5, now); const t = ramp(s, 0.2, 5.6); spots(204, 246, 78, 14, 15, 3).filter(([x]) => Math.abs(x - 168) > 16 && Math.abs(x - 204) > 13).forEach(([x, y], n) => { const q = cl(t * 1.6 - n * 0.05), e = n % 2 ? 1 : -1; dot(lerp(x + e * 210, x, q), lerp(y + 6, y, q), 5, IDLE); if (q < 1) for (let m = 1; m < 4; m++) { ell(lerp(x + e * 210, x, q) + e * m * 9, y + 9, 1.8, 1); fill(`rgba(${IDLE},0.5)`); } });
    },
    elders({ now, s }) {
      scene(0.3, 190); booth(92, 212, 1.4, 0.7); jeph(130, 230, 10, now); for (const [x, y] of [[62, 238], [82, 246], [104, 250], [42, 230]]) dot(x, y, 4.6, IDLE); const P = curve([460, 226], [340, 270], [260, 236], [186, 238]); road(P, 12, 18); const t = ramp(s, 0, 5.4); for (let n = 0; n < 5; n++) { const [x, y] = P(cl(t - n * 0.07)); one(x, y - 6 + (n % 2) * 5, ELDER, 7, 1, now); } haze(420, 170, 90, 50, 0.8 * (0.8 + 0.2 * Math.sin(now * 2)), FOE); if (t > 0.9) words(178, 230, 142, 226, now, ELDER, (t - 0.9) * 10, 7, 6);
    },
    hate({ now, s }) {
      scene(0.25, 200); jeph(110, 238, 11, now); const b = ramp(s, 2, 5); [[266, 236], [288, 246], [302, 230], [324, 242], [346, 234]].forEach(([x, y]) => one(x + b * 8, y, ELDER, 7, 1 - 0.25 * b, now)); const t = ramp(s, 0.2, 1.6), q = ramp(s, 1.4, 6); words(124, 230, 256, 232, now, JEPH, 1, 16, 14);
      fade(0.62 * t, () => { haze(196, 130, 150, 70, 0.7, '150,170,220'); house(156, 166, 1.05, now, { lit: 0.1 }); g.fillStyle = 'rgb(92,64,40)'; g.fillRect(146, 133, 21, 33); const x = lerp(172, 262, q); prints((u) => [lerp(168, x, u), 172], 1, JEPH, 0.8, 0.12); jeph(x, 166, 6, now); for (const [u, v] of [[122, 172], [138, 176], [184, 176]]) dot(u, v, 3.6, LAMP); }); // 半透明的：他想起的那一天
    },
    hear({ now, s }) {
      scene(0.2, 196); const t = ramp(s, 0.4, 5.4); S.glow(206, lerp(-20, 150, t), now, t, 1.1); haze(206, 226, 110, 40, t); jeph(136, 238, 11, now); [[268, 236], [290, 246], [302, 228], [324, 240], [344, 232]].forEach(([x, y]) => one(x, y, ELDER, 7.2, 1, now)); words(148, 232, 200, 190, now, JEPH, 1 - t * 0.5, 7, 6); words(262, 232, 212, 190, now, ELDER, 1 - t * 0.5, 7, 6);
    },
    head({ now, s }) {
      scene(0.4, 196); hill(200, 150, 150, 216, '#22305a'); village(330, 200, 0.4, 0.8, now, 0.3); village(66, 204, 0.36, 0.7, now, 0.6); const t = ramp(s, 0.2, 4.6), y = lerp(236, 136, t); S.glow(200, 40, now, 0.9 * ramp(s, 2.6, 5.6)); spots(200, 240, 170, 20, 70, 5).forEach(([x, v]) => dot(lerp(x, 200 + (x - 200) * 0.82, t), v, 3.8, LAMP)); haze(200, y, 90, 70, 0.8 * t, JEPH); jeph(200, y, lerp(8, 11, t), now); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) spear(200 + e * (40 + n * 16), 172 + n * 12, 34, t, e * 0.06);
    },
    send({ now, s }) {
      scene(0.25, 192); hill(46, 146, 130, 212, '#22305a'); village(46, 172, 0.42, 0.8, now, 0.3); jeph(78, 228, 9, now); for (let n = 0; n < 6; n++) booth(302 + n * 30 + (n % 2) * 6, 212 + (n % 2) * 14, 0.85 + (n % 3) * 0.1, 0.6, FOE); one(306, 238, FOE, 10, 1, now); S.crown(306, 226, 1.2); spots(364, 250, 40, 8, 12, 2).forEach(([x, y]) => dot(x, y, 3.8, FOE)); const P = curve([92, 238], [150, 274], [226, 268], [282, 246]); road(P, 12, 12); const t = ramp(s, 0.1, 5.2); for (const d of [0, 0.09]) { const [x, y] = P(cl(t - d)); dot(x, y - 5, 5.2, ELDER); } prints(P, t, ELDER, 1, 0.08); if (t > 0.92) words(286, 238, 300, 230, now, JEPH, 1, 5, 4);
    },
    claim({ now, s }) {
      const t = ramp(s, 0.4, 4); chart(now, { hot: FOE, a: t }); one(352, 120, FOE, 10, 1, now); S.crown(352, 108, 1.2); spots(364, 136, 26, 9, 10, 1).forEach(([x, y]) => dot(x, y, 3.4, FOE)); [[172, 104], [214, 128], [262, 100], [240, 148], [156, 142], [300, 134]].forEach(([x, y], n) => { tiny(x, y, 1, now, 0.8, n * 0.15); for (const d of [-7, 1, 9]) dot(x + d, y + 6, 2.6, LAMP); }); for (let n = 0; n < 16; n++) { const q = cl(t * 1.4 - n * 0.02), F = n % 2 ? JAB : ARN, [x, y] = F(q * (n / 16)); if (q > 0.02) dot(x, y + (n % 2 ? 7 : -7), 2.4, FOE, 0.9); } // 他沿着两条河指过去：这一片都是我的
    },
    round({ now, s }) {
      chart(now); const P = along([[-20, 252], [52, 236], [120, 256], [212, 262], [300, 244], [326, 206], [300, 184], [268, 184]]); const area = (x, y, w, h, n) => { S.blob(x, y, w, h, n, 'rgba(196,96,74,0.2)', FOE, 0.75); for (const [u, v] of [[-0.4, 0], [0.2, -0.25], [0.35, 0.4]]) tiny(x + w * u, y + h * v, 0.9, now, 0.7, n * 0.1); }; area(200, 194, 52, 16, 3); area(178, 229, 56, 16, 9); // 摩押、以东：两块不让进的地
      const t = ramp(s, 0.1, 7), back = Math.max(Math.sin(Math.PI * cl((t - 0.18) / 0.14)), 0); for (let n = 0; n < 30; n++) { const [x, y] = P(t * 1.18 - 0.006 * n); dot(x + (RND[n] - 0.5) * lerp(8, 40, cl(t * 6 - 5)), y + (RND[n + 40] - 0.5) * lerp(7, 16, cl(t * 6 - 5)), 3, LAMP); } prints(P, Math.max(0, t - 0.2), LAMP, 0.8, 0.03); if (back > 0.02) dot(lerp(96, 124, back), lerp(244, 236, back), 3.2, ELDER); for (let n = 0; n < 7; n++) { dot(126 + n * 17, 244 - (n % 2) * 2, 2.6, FOE); dot(150 + n * 16, 211, 2.6, FOE); }
    },
    sihon({ now, s }) {
      const t = ramp(s, 1.6, 6); chart(now, { hot: t < 0.5 ? FOE : LAMP, a: Math.abs(t - 0.5) * 2 }); haze(230, 60, 220, 90, 0.7 * Math.sin(Math.PI * cl(t * 0.9))); motes(230, 30, 20, 120, 0.3, 2.84, now, t, { n: 26 }); const m = ramp(s, 0.2, 2.4); spots(0, 0, 40, 18, 34, 4).forEach(([u, v]) => dot(lerp(260, 232, m) + u * lerp(0.7, 2.2, t), lerp(196, 154, m) - t * 30 + v * lerp(0.8, 1.7, t), 3.2, LAMP)); spots(0, 0, 40, 15, 28, 8).forEach(([u, v], n) => { const o = ramp(s, 2.6 + n * 0.08, 3.2 + n * 0.08), x = 226 + u, y = lerp(92, 116, m) + v; dot(x, y, 3.3, FOE, 1 - o); gone(x, y, 3, FOE, o * (1 - ramp(s, 5.4, 7) * 0.6)); });
    },
    years({ now, s }) {
      scene(0.5, 176); const t = ramp(s, 0.1, 6.6); hill(300, 112, 150, 198, '#22305a'); hill(70, 126, 130, 198, '#22305a'); S.ground(198, '#1b2546'); g.fillStyle = '#1d3660'; g.fillRect(L, 236, R - L, 300); seg(L, 236, R, 236, LAMP, 0.6, 1); for (let n = 0; n < 70; n++) { const x = L + (((RND[n] * (R - L) + now * 9) % (R - L)) + (R - L)) % (R - L), y = 241 + RND[n + 90] * 46; seg(x, y, x + 10 + RND[n + 200] * 16, y, LAMP, 0.4, 1); } // 亚嫩河边：树长大，村子一座座多起来
      const V = [[292, 146, 0.4], [70, 160, 0.36], [180, 196, 0.32], [350, 200, 0.34]]; V.forEach(([x, y, k], n) => { const q = cl(t * 4.4 - n); if (q > 0) fade(q, () => village(x, y, k * (0.7 + 0.3 * q), 0.8, now, n * 0.2)); }); [[30, 226], [116, 230], [232, 224], [292, 230], [392, 226]].forEach(([x, y], n) => oliveT(x, y, lerp(0.2, 0.78, cl(t * 1.5 - n * 0.1)), now)); for (let n = 0; n < 20; n++) dot(40 + n * 18, 230 + (n % 3) * 3, 3, LAMP, cl(t * 20 - n));
    },
    judge({ now, s }) {
      sky(0.8); S.land(194); const t = ramp(s, 0.4, 4.6), w = ramp(s, 3.6, 6.2); S.glow(200, 46, now, t, 1.4); haze(200, 236, 90, 30, 0.8 * t); jeph(72, 236, 10, now); spots(46, 248, 50, 12, 20, 1).filter(([x]) => x < 54).forEach(([x, y]) => dot(x, y, 3.8, LAMP)); words(86, 230, lerp(300, 262, w), 230, now, JEPH, 1, 18, 10); one(326 + w * 34, 236, FOE, 10, 1, now); S.crown(326 + w * 34, 224, 1.2); spots(364, 248, 44, 12, 20, 6).forEach(([x, y]) => dot(x + w * 26, y, 3.8, FOE)); for (let n = 0; n < 9; n++) { ell(258 + RND[n] * 30, lerp(232, 262 + RND[n + 9] * 5, w), 1.7, 1.7); fill(`rgba(${JEPH},${0.8 * w})`); } // 话到那边就落在地上
    },
    spirit({ now, s }) {
      scene(0.3, 178); hill(80, 118, 120, 208, '#22305a'); hill(210, 128, 110, 208, '#1f2c54'); hill(336, 112, 120, 208, '#22305a'); village(80, 150, 0.3, 0.7, now, 0.2); village(210, 156, 0.28, 0.7, now, 0.5); village(336, 144, 0.3, 0.7, now, 0.7); S.ground(208, '#172241'); const P = curve([-10, 252], [110, 226], [230, 270], [372, 234]); road(P, 18, 14); const t = ramp(s, 0.2, 6.2), [x, y] = P(t); haze(x, y - 30, 120, 90, 1.2); motes(x, y - 8, 4, 90, Math.PI, TAU, now, 1, { n: 36 }); for (let n = 1; n < 9; n++) { const q = t - n * 0.045; if (q > 0) { const [u, v] = P(q); dot(u, v - 2 + (n % 2) * 6, 3.8, LAMP); } } prints(P, t, JEPH, 1.2, 0.05); jeph(x, y - 8, 10, now); haze(400, 200, 70, 40, 0.8, FOE);
    },
    vow({ now, s }) {
      sky(1); S.land(204); for (const [x, k] of [[-14, 0.8], [30, 0.7], [66, 0.85], [150, 0.7]]) booth(x, 214, k, 0.3); const t = ramp(s, 0.2, 2.2), q = ramp(s, 2, 6); jeph(92, 244, 11, now); haze(92, 0, 160, 90, 0.8 * t); motes(92, -10, 20, 110, 0.3, 2.84, now, 0.8 * t); for (let n = 0; n < 14; n++) { const k = (((now * 0.2 + n / 14) % 1) + 1) % 1; ell(92 + (RND[n] - 0.5) * 26, lerp(226, 30, k), 1.8, 2.6); fill(`rgba(${JEPH},${Math.sin(Math.PI * k) * t})`); }
      fade(0.85 * q, () => { haze(286, 176, 140, 90, 0.8 * q, '246,206,128'); house(286, 214, 1.55, now, { lit: 0.3 + 0.7 * q }); }); if (q > 0) { path([[270, 215], [303, 215], [330, 250], [236, 250]]); g.closePath(); fill(`rgba(255,226,158,${0.26 * q})`); } // 半透明的：他家的门，门里的光照出来，还没有人
    },
    towns({ now, s }) {
      sky(0.6); S.dawn(0.25); S.land(170); const t = ramp(s, 0.2, 6.4), X = lerp(-20, 400, t); for (let n = 0; n < 20; n++) { const r = n % 4, x = 6 + Math.floor(n / 4) * 88 + (r % 2) * 44 + (RND[n] - 0.5) * 22, y = 172 + r * 22 + (RND[n + 30] - 0.5) * 8, k = 0.14 + r * 0.02, off = cl((X - x) / 26); if (off < 1) haze(x, y - 8, 200 * k, 130 * k, 0.5 * (1 - off), FOE); village(x, y, k, 0.9 * (1 - off), now, n * 0.07); for (let m = 0; m < 4; m++) { const u = x - 13 + m * 8.5; dot(u, y + 6, 2.8, FOE, 1 - off); gone(u, y + 6, 2.6, FOE, off * 0.8); } } jeph(X, 252, 10, now); for (let n = 0; n < 16; n++) { const u = X - 16 - n * 7; dot(u, 250 + (n % 3) * 5, 3.8, LAMP); if (n % 4 === 1) spear(u + 4, 256, 28, 1, 0.3); }
    },
    dance({ now, s }) {
      scene(0.45, 192); const op = ramp(s, 0.1, 1), t = ramp(s, 0.6, 6.2); tufts(222, 50, now, 40); home(now, 0.5 + 0.5 * op); const Q = curve([-40, 252], [20, 260], [60, 252], [96, 246]), [jx, jy] = Q(ramp(s, 0, 3.6)); prints(Q, ramp(s, 0, 3.6), JEPH, 1.1, 0.12); jeph(jx, jy - 5, 10, now); const P = (q) => [lerp(300, 178, q) + Math.sin(q * 15) * 14, 226 + q * 14 - Math.abs(Math.sin(q * 17)) * 17], [x, y] = P(t); // 一路跳着出来
      for (let n = 1; n < 26; n++) { const q = t - n * 0.028; if (q < 0) break; const [u, v] = P(q); ell(u, v, 2.6 * (1 - n / 30), 2.6 * (1 - n / 30)); fill(`rgba(${GIRL},${0.75 * (1 - n / 26)})`); } haze(x, y, 80, 64, 1, GIRL); drum(x + 24, y - 14 + Math.sin(now * 6) * 3, 0.95, Math.sin(now * 3) * 0.3); one(x, y, GIRL, 9, 1, now); motes(x + 24, y - 14, 14, 46, 0, TAU, now, t, { c: '255,226,180', n: 16, flow: 0.12 });
    },
    tear({ now, s }) {
      scene(lerp(0.4, 0.12, ramp(s, 0, 5)), 192); tufts(222, 50, now, 40); home(now, 0.7); const t = ramp(s, 0.8, 3.4), d = ramp(s, 2, 4.4); cloth(98, 256, 0.85, t); jeph(98, 226 + d * 6, 10, now, 1 - 0.45 * d); words(110, 224, 176, 230, now, JEPH, 1 - 0.3 * d, 9, 14); const x = 200, f = ramp(s, 1.4, 2.6); one(x, 238, GIRL, 9, 1 - 0.2 * d, now); drum(lerp(x + 24, x + 34, f), lerp(224, 256, f * f), 0.95, f * (1 - f) * 3 + 0.12, f); // 鼓掉在地上，不响了
    },
    say({ now, s }) {
      sky(0.9); S.land(192); home(now, 0.6); const t = ramp(s, 0.4, 5.4); jeph(112, 236, 9.5, now, 0.62); const x = lerp(200, 146, t); prints((u) => [lerp(204, x + 6, u), 248], 1, GIRL, 1, 0.14); haze(x, 236, 70, 56, 0.8, GIRL); one(x, 236, GIRL, 9, 1, now); drum(234, 256, 0.95, 0.12, 1); cloth(80, 260, 0.7, 1); for (let n = 0; n < 10; n++) { const q = (((now * 0.16 + n / 10) % 1) + 1) % 1; ell(lerp(x - 6, 116, q), 230 - Math.sin(Math.PI * q) * 14, 1.7, 1.7); fill(`rgba(${GIRL},${Math.sin(Math.PI * q)})`); }
    },
    go({ now, s }) {
      sky(0.9); S.dawn(0.2); peaks(); home(now, 0.6, 52, 262, 0.72); jeph(92, 260, 8, now, 0.7); const P = along([[112, 262], [170, 236], [250, 246], [300, 200], [250, 160], [226, 122], [176, 84]]), t = ramp(s, 0.1, 6.8); prints(P, t, GIRL, 0.9, 0.035); for (let n = 6; n >= 0; n--) { const [x, y] = P(cl(t * 1.05 - n * 0.04)); if (n) dot(x + (n % 2 ? 5 : -5), y - 3, 4.4, FRIEND); else { haze(x, y - 4, 60, 50, 0.9, GIRL); one(x, y - 5, GIRL, 8, 1, now); } }
    },
    moons({ now, s }) {
      sky(1); peaks(); const t = cl(s / 8.4), u = t * 2, m = Math.floor(Math.min(1.999, u)), f = u - m, X = lerp(40, 360, f); phase(X, 84 - Math.sin(Math.PI * f) * 50, 17, lerp(0.09, 0.91, f), cl(Math.min(f, 1 - f) * 8 + (t >= 1 ? 1 : 0))); // 同一个月亮走两趟，从弯到圆再到弯
      const G = [[198, 222], [168, 214], [228, 218], [142, 228], [252, 230], [180, 240], [218, 242]], wander = lerp(-60, 40, t); G.forEach(([x, y], n) => { const px = x + wander; if (!n) { haze(px, y, 60, 50, 0.9, GIRL); one(px, y, GIRL, 8.5, 1, now); } else dot(px, y, 4.8, FRIEND); if (n % 2 === 0) { const q = (((now * 0.32 + n * 0.21) % 1) + 1) % 1; ell(px + 6, lerp(y + 6, y + 26, q * q), 1.4, 2.4); fill(`rgba(${LAMP},${Math.sin(Math.PI * q)})`); } });
    },
    back({ now, s }) {
      sky(0.95); S.land(196); house(110, 214, 1.4, now, { lit: 0.9 - 0.8 * ramp(s, 4.4, 6.4) }); const t = ramp(s, 0.1, 3.8), o = ramp(s, 4.6, 6.4), P = curve([420, 212], [330, 258], [250, 230], [190, 240]); prints(P, t, GIRL, 1, 0.06); [[356, 226], [372, 236], [392, 228], [386, 244]].forEach(([x, y]) => dot(x, y, 4.4, FRIEND, 0.85 * t)); const [x, y] = P(t); if (o < 1) { haze(x, y - 5, 70, 56, 0.9 * (1 - o), GIRL); one(x, y - 5, GIRL, 8.5, 1 - o, now); } if (o > 0) gone(x, y - 5, 8.5, GIRL, o); jeph(140, 238, 9, now, lerp(0.6, 0.4, o)); drum(164, 260, 0.95, 0.12, 1);
    },
    mourn({ now, s }) {
      const f = cl(s / 7.4) * 4, d = Math.min(3, Math.floor(f)), q = s >= 7.4 ? 0.45 : f - d, day = Math.sin(Math.PI * q); sky(1 - day * 0.5); S.dawn(day * 0.55); peaks(); const N = 6 + d * 5; // 天黑天亮四回，来的人一天比一天多
      spots(200, 222, 92, 22, 24, 6).slice(0, N).forEach(([x, y]) => { if (Math.hypot((x - 200) / 26, (y - 222) / 13) > 1) dot(x, y, 4.6, FRIEND); }); drum(200, 226, 1.1, 0.2, 0.7); gone(200, 204, 8, GIRL, 0.9); haze(200, 214, 60, 44, 0.45, GIRL);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
