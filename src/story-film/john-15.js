// 《约翰福音》第 15 章故事版的画面：真葡萄树和枝子、不再叫奴仆、世界的恨。
// 前半章是一棵葡萄树：树干脚下的金光是耶稣，十一根枝子上的光是门徒（橙的是彼得），高处的大光是种葡萄的父。
// 光的说法照第 1、13 章；世界上的众人 灰蓝，恨他们的 红；真理的灵 一只鸽子的光影。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, JOHN, RND, STONE, WINE, WOOD } from './john-1.js';
import { RED, talk } from './john-13.js';

const GREY = '132,146,184', LEAF = '150,206,150', DRY = '176,146,104';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('我是真葡萄树', 'vine', 8, { grow: 1 }),
  b('他就剪掉', 'vine', 8.5, { grow: 1, prune: 1 }),
  b('他们已经是干净的了', 'vine', 7, { grow: 1, prune: 1, clean: 1 }),
  b('枝子要是不留在葡萄树上', 'stay', 8),
  b('你们是枝子', 'vine', 8, { grow: 1, prune: 1, clean: 1, full: 1 }),
  b('扔进火里烧掉', 'fire', 8),
  b('他们结很多果子', 'harvest', 7.5),
  b('父怎样爱了我', 'pour', 7.5),
  b('让他们的喜乐满足', 'joy', 8),
  b('像我爱了你们一样', 'each', 8),
  b('人为朋友舍弃自己的性命', 'lay', 8),
  b('我不再称你们为奴仆', 'friends', 8),
  b('而是我拣选了你们', 'chose', 8),
  b('让他们的果子长存', 'last', 8.5),
  b('它在恨你们以前已经恨了我', 'hate', 7),
  b('你们要是属于世界', 'out', 8),
  b('也会迫害他们', 'chase', 7.5),
  b('他们的罪没有借口了', 'excuse', 7.5),
  b('却又恨他，又恨他的父', 'seen', 8),
  b('他们无缘无故地恨我', 'cause', 7),
  b('要为我作见证', 'spirit', 8),
  b('你们也要作见证', 'tell', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { vine: { grow: 0, prune: 0, clean: 0, full: 0 } });

/** 十三根枝子：[从树干多高长出来, 弯处 x, 弯处 y, 梢 x, 梢 y]；第 3、10 根不结果子，会被剪掉 */
const BR = [[150, 120, 176, 26, 134], [140, 130, 120, 42, 84], [130, 150, 90, 84, 44], [126, 178, 70, 128, 22], [122, 186, 60, 172, 12], [122, 216, 60, 232, 14], [128, 236, 80, 286, 32], [134, 262, 100, 330, 56], [142, 276, 128, 366, 96], [150, 286, 176, 372, 146], [146, 128, 150, 88, 178], [156, 262, 190, 322, 186]], BAD = [3, 10];

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, sky } = K;
  const T = talk(K), { arc, basin, bowl, box, curve, day, dove, fade, far, flat, folk, friend, glow, ground, haze, high, house, jesus, lamp, land, loaf, mat, one, prints, rings, road, say, scroll, shade, shape, stone, stoneJar, strands, tufts, village, zoom } = T;
  const dim = (x, y, r = 4, a = 1) => { ell(x, y, r, r); fill(`rgba(84,96,132,${a})`); ink(GREY, 0.85 * a, 1); };
  /** 葡萄叶：五个尖 */
  const leafy = (x, y, r, a, dry = 0) => at(x, y, a, () => { shape([[0, r * 0.5], [-r, r * 0.6, -r * 0.95, -r * 0.35], [-r * 0.5, -r * 0.3, -r * 0.36, -r], [0, -r * 0.6, r * 0.36, -r], [r * 0.5, -r * 0.3, r * 0.95, -r * 0.35], [r, r * 0.6, 0, r * 0.5]]); g.closePath(); fill(dry > 0.5 ? '#5a4a34' : '#2f5a48'); ink(dry > 0.5 ? DRY : LEAF, 0.95, 1); seg(0, r * 0.4, 0, -r * 0.6, dry > 0.5 ? DRY : LEAF, 0.5, 0.7); });
  /** 一串葡萄，从 (x, y) 垂下来 */
  const grapes = (x, y, k) => { if (k <= 0.03) return; at(x, y, 0, () => { g.scale(k, k); seg(0, -3, 0, 3, WOOD, 1, 1.4); for (let r = 0; r < 5; r++) for (let q = 0; q < 5 - r; q++) { ell((q - (4 - r) / 2) * 5.6 + (r % 2) * 0.6, 5 + r * 5, 3.2, 3.2); fill('#7a3f8a'); ink('228,180,240', 0.9, 0.7); } }); };
  const twig = (P, t1, w0, w1, dry = 0) => { let was = P(0); for (let n = 1; n <= 18; n++) { const t = (n / 18) * t1, q = P(t), w = lerp(w0, w1, t); seg(...was, ...q, dry > 0.5 ? '150,120,84' : '196,150,100', 1, w + 1.6); seg(...was, ...q, dry > 0.5 ? '74,58,42' : '92,64,44', 1, w); was = q; } };
  const branch = (n) => { const [y0, cx, cy, x1, y1] = BR[n]; return (t) => { const u = 1 - t; return [u * u * 200 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; }; };
  /** 小棵的葡萄 */
  const vinelet = (x, y, k, now, fruit = 1) => { if (k <= 0.03) return; at(x, y, 0, () => { g.scale(k, k); twig((t) => [Math.sin(t * 5) * 4, -44 * t], 1, 5, 3); twig((t) => [-34 * t, -44 - Math.sin(t * 3) * 7], 1, 3, 1.6); twig((t) => [34 * t, -44 - Math.sin(t * 3) * 7], 1, 3, 1.6); for (const [a, c, r] of [[-32, -48, 9], [-19, -55, 10], [-5, -53, 10], [9, -56, 10], [21, -53, 10], [33, -47, 9]]) leafy(a, c + Math.sin(now + a) * 0.6, r, a * 0.02); for (const e of [-24, 0, 24]) grapes(e, -42, 0.72 * fruit); }); };
  const crate = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-15, 0, 15]) grapes(e, -34 - Math.abs(e) * -0.2, 0.9); shape([[-28, -18], [-22, 6, -8, 6], [8, 6], [22, 6, 28, -18]]); g.closePath(); fill('#6a4e34'); ink('236,196,140', 1, 1.4); for (const q of [-11, -4]) seg(-24, q, 24, q, '236,196,140', 0.6, 0.9); for (let n = -3; n <= 3; n++) seg(n * 7, -17, n * 5.4, 5, '236,196,140', 0.45, 0.9); });
  /** 修枝的弯刀，铁的，柄在 (x, y) */
  const hook = (x, y, r, k = 1) => at(x, y, r, () => { g.scale(k, k); box(-20, -3, 20, 6, '#5a4028', WOOD, 1, 1.1); shape([[0, -3.4], [16, -5, 24, 2], [30, 8, 26, 18], [22, 10, 14, 6], [8, 4, 0, 3.4]]); g.closePath(); fill('#a4aec6'); ink('240,244,255', 1, 1.4); });

  return {
    vine({ s, now, p, B }) {
      // 金光在树根；树从他那里长起来。大光来修剪：不结果的剪掉，结果的结得更多。后来每根枝子上都有一点光
      const G = p.grow, P1 = p.prune, C = p.clean, F = p.full; sky(1); high(0.55 + 0.3 * F, 200, -30); far(214, 0.6); ground(224, '#1b2740'); tufts(230, 40, now, 40); haze(200, 226, 150, 60, 1); const gr = B.p.prune ? 1 : ramp(s, 0.3, 6.6), th = 1 + 0.12 * F;
      twig((t) => [200 + Math.sin(t * 6) * 5, 246 - t * 124], cl(gr * 2.2), 17 * th, 11 * th); for (let n = 0; n < 5; n++) if (gr > 0.4) { shape([[194 + n * 3, 240], [196 + n * 3 + Math.sin(n * 2) * 5, 200, 194 + n * 3, 150]]); ink('226,180,120', 0.35, 0.8); }
      const cut = B.p.clean ? 1 : B.p.prune ? ramp(s, 1.2, 4.6) : 0; BR.forEach((q, n) => { const bad = BAD.indexOf(n), Q = branch(n), k = cl(gr * 1.7 - 0.55 - Math.abs(n - 5) * 0.02); if (k <= 0.01) return; let c = 0; if (bad >= 0) { c = cl(cut * 2.4 - bad * 1.1); if (c >= 1 && !B.p.prune) return; if (B.p.clean) return; } const draw = () => { twig(Q, k, 6, 2.4, bad >= 0 ? 0.6 : 0); for (let m = 1; m < 6; m++) { const t = 0.2 + m * 0.155; if (t > k) break; const [x, y] = Q(t), e = m % 2 ? 1 : -1; leafy(x + e * 5, y + e * 6 + Math.sin(now + n + m) * 0.7, 8.6 + (n % 3), e * 0.7 + n, bad >= 0 ? 1 : 0); } if (bad < 0) { const f = ramp(gr, 0.7, 1) * lerp(0.5, 0.78, Math.max(P1, C)) * (1 + 0.42 * F); for (const t of [0.5, 0.84]) { const [x, y] = Q(t); grapes(x, y + 5, f * ramp(k, t - 0.05, t + 0.1)); } } };
        if (c > 0) { const f = ramp(c, 0.2, 1); fade(1 - 0.25 * f, () => at(0, f * f * (232 - q[4]) * 0.8, 0, () => { g.translate(q[3], q[4]); g.rotate((bad ? -1 : 1) * f * 0.7); g.translate(-q[3], -q[4]); draw(); })); } else draw(); });
      if (B.p.prune && !B.p.clean) BAD.forEach((n, m) => { const c = cl(cut * 2.4 - m * 1.1), [x, y] = branch(n)(0.14), a = ramp(s, 0.2 + m * 1.7, 1 + m * 1.7) * (1 - ramp(c, 0.7, 1) * (m ? 0 : 1)); fade(a, () => { haze(x, y, 60, 50, 1.1, HOLY); hook(x + (m ? -14 : 12), y + (m ? 12 : -12), (m ? -0.7 : 2.3) + (1 - ramp(c, 0, 0.3)) * 0.8, 1.9); }); });
      if (C > 0.01 || F > 0.01) { const N = Array.from({ length: 12 }, (_, n) => n).filter((n) => !BAD.includes(n)); for (let m = 0; m < 34; m++) { const n = N[m % N.length], q = (now * 0.24 + m * 0.137) % 1, [x, y] = q < 0.4 ? [200 + Math.sin(q * 15) * 4, 240 - (q / 0.4) * 110] : branch(n)((q - 0.4) / 0.6); ell(x, y, 2.3, 2.3); fill(`rgba(${GOLD},${Math.max(C, F) * Math.sin(q * Math.PI)})`); } N.forEach((n, m) => { const [x, y] = branch(n)(0.97), k = B.p.full ? 1 : ramp(s, 0.6 + m * 0.4, 1.8 + m * 0.4); haze(x, y, 34 * k, 26 * k, 0.9 * k); friend(m === 6 ? 0 : 1, x, y, now, 5.6, k); }); friend(1, 184, 116, now, 5.6, B.p.full ? 1 : ramp(s, 4, 5)); }
      jesus(200, 236, now, 11, 1, 3); glow(200, 236, 0.28 * Math.max(C, F), now, 110);
    },
    stay({ s, now }) {
      // 近看两根枝子：连着树的，汁液流过去，葡萄一颗颗鼓起来；掉在地上的，叶子卷了，什么也没有
      const k = ramp(s, 0.6, 6.6), P = (t) => [92 + t * 262, 118 - Math.sin(t * 2.6) * 34]; sky(0.9); ground(206, '#1e2844'); tufts(212, 50, now, 40); haze(90, 170, 150, 140, 1); twig((t) => [84 + Math.sin(t * 5) * 7, 292 - t * 330], 1, 40, 30); for (let n = 0; n < 6; n++) { shape([[68 + n * 7, 280], [74 + n * 6, 180, 70 + n * 6, 90], [66 + n * 7, 40, 72 + n * 5, -30]]); ink('226,180,120', 0.35, 1); } twig(P, 1, 13, 4); for (let m = 0; m < 12; m++) { const q = (now * 0.22 + m / 12) % 1, [x, y] = P(q); light(x, y, 2.6, GOLD, Math.sin(q * Math.PI)); } for (let m = 0; m < 8; m++) { const t = 0.16 + m * 0.115, [x, y] = P(t), e = m % 2 ? -1 : 1; leafy(x, y - e * 13, 15 + (m % 3) * 2, e * 0.5 + m, 0); } for (const [t, d] of [[0.3, 0], [0.55, 0.16], [0.8, 0.3]]) { const [x, y] = P(t); grapes(x, y + 9, lerp(0.3, 1.75, ramp(k, d, d + 0.65))); }
      jesus(84, 206, now, 13, 1, 3); at(256, 238, -0.06, () => { twig((t) => [-76 + t * 170, Math.sin(t * 4) * -9], 1, 9, 3, 1); [[-40, -12, 0.6], [-10, 8, 2.4], [18, -16, 0.2], [48, 6, 2.8], [80, -10, 0.9]].forEach(([x, y, a], n) => leafy(x, y, lerp(13, 8.4, k), a + k * 0.5, k > 0.12 + n * 0.06 ? 1 : 0)); }); ell(256, 252, 104, 5); fill('rgba(6,9,20,0.5)');
    },
    fire({ s, now }) {
      // 地上散着的干枝子，一个人一趟一趟抱过来，扔进火里
      const k = cl(s / 6.4), F = ramp(s, 0.8, 5.5); sky(0.8); far(170, 0.6); ground(178, '#1e2440'); vinelet(-60, 206, 1, now); vinelet(18, 200, 1.05, now); vinelet(-150, 208, 1, now); T.fire(292, 236, 30 + 24 * F, 40 + 62 * F, now, 1); for (let n = 0; n < 12; n++) { const t = ramp(k, 0.08 + n * 0.07, 0.2 + n * 0.07), x0 = 70 + (n % 6) * 24, y0 = 214 + (n % 4) * 11, x = lerp(x0, 270 + (n % 5) * 11, t), y = lerp(y0, 230 - (n % 3) * 7, t) - Math.sin(t * Math.PI) * 40; if (t > 0.98 && n < 9) continue; at(x, y, n * 1.7 + t * 2, () => { twig((q) => [-17 + q * 34, Math.sin(q * 3) * -4], 1, 3, 1.4, 1); if (t < 0.7) leafy(6, -5, 5.4, n, 1); }); } for (let n = 0; n < 14; n++) { const q = (now * 0.35 + n / 14) % 1; ell(292 + Math.sin(n * 4 + q * 5) * 26, 190 - q * 130, 1.6, 1.6); fill(`rgba(255,180,96,${(1 - q) * F})`); } const c = (s * 0.42) % 1, wx = s > 6.6 ? 226 : lerp(100, 236, 0.5 - 0.5 * Math.cos(c * TAU)); one(wx, 210, LAMP, 6.4, 1, now);
    },
    harvest({ s, now }) {
      // 一筐一筐的葡萄；高处的大光也更亮了
      const k = ramp(s, 0.4, 5.6); sky(1); high(0.4 + 0.8 * k); ground(168, '#1f2a46'); for (const x of [-240, -150, -60, 28, 114, 200, 286, 372, 460, 550, 640]) vinelet(x, 184 + ((x * 7) % 5 + 5) % 5 * 3, 0.88 + (((x * 3) % 7 + 7) % 7) * 0.05, now); [[52, 236], [126, 250], [200, 238], [274, 250], [348, 236], [-30, 246], [430, 246]].forEach(([x, y], n) => { const q = ramp(s, 0.4 + n * 0.55, 1.8 + n * 0.55); fade(q, () => { haze(x, y - 20, 60, 36, 0.7); crate(x, y - (1 - q) * 14, 0.95); }); friend(n === 3 ? 0 : 1, x + 34, y - 8, now, 5.4); }); jesus(200, 122, now, 10, 1, 3); for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1; ell(60 + (n % 8) * 40, lerp(190, -10, q), 1.8, 2.4); fill(`rgba(${GOLD},${k * Math.sin(q * Math.PI)})`); }
    },
    pour({ s, now }) {
      // 从高处流到他那里，又从他那里流到他们那里：同样的光
      const a = ramp(s, 0.2, 2.8), c = ramp(s, 2.8, 5.8); sky(1); haze(84, 24, 300, 190, 1.2); haze(84, 24, 140, 96, 1.2, HOLY); ground(218, '#18213e'); const fall = (x0, y0, x1, y1, k, w, n0) => { for (let n = 0; n < n0; n++) { const e = n / (n0 - 1) - 0.5, F = (t) => [lerp(x0, x1, t) + e * w * (0.6 + t * 0.6), lerp(y0, y1, t) - Math.sin(t * Math.PI) * 34 + e * w * 0.5]; let was = F(0); for (let m = 1; m <= 18; m++) { const t = (m / 18) * k, q = F(t); seg(...was, ...q, n % 2 ? GOLD : HOLY, 0.75, 1.5); was = q; } const t = (now * 0.4 + n * 0.29) % 1; if (t < k) light(...F(t), 2, HOLY, 1); } }; fall(70, -34, 196, 122, a, 20, 9); fall(210, 132, 316, 208, c, 34, 9); jesus(200, 128, now, lerp(8, 14, a), 1, 3); haze(300, 224, 160 * c, 60 * c, 1.2 * c); arc(300, 214, 86, 22, 11, -0.1, 1.72).forEach(([x, y], n) => { haze(x, y, 30 * c, 22 * c, c); friend(n === 3 ? 0 : 1, x, y, now, 5.2); light(x, y, 2.8, GOLD, c); });
    },
    joy({ s, now }) {
      // 围着他转圈跳起来，越跳越亮
      const k = ramp(s, 0.4, 4.6); sky(1); high(0.6); far(150, 0.6); ground(158, '#1c2645'); haze(200, 200, 280 * k + 60, 110 * k + 30, 1.2); Array.from({ length: 11 }, (_, n) => (n / 11) * TAU + s * 0.42).map((t, n) => [t, n]).sort((a, c) => Math.sin(a[0]) - Math.sin(c[0])).forEach(([t, n]) => { const x = 200 + Math.cos(t) * 146, y = 206 + Math.sin(t) * 38, j = Math.abs(Math.sin(now * 3.6 + n * 0.9)) * 26 * k; ell(x, y + 10, 8 - j * 0.14, 2.4); fill('rgba(6,9,20,0.55)'); for (let m = 1; m < 5; m++) { const u = t - m * 0.055; ell(200 + Math.cos(u) * 146, 206 + Math.sin(u) * 38 - j * (1 - m * 0.16), 2.6 - m * 0.4, 2.6 - m * 0.4); fill(`rgba(${GOLD},${(0.7 - m * 0.13) * k})`); } haze(x, y - j, 34 * k, 28 * k, k); friend(n, x, y - j, now, 6); }); jesus(200, 196 - Math.abs(Math.sin(now * 3.6)) * 12 * k, now, 11, 1, 3);
    },
    each({ s, now }) {
      // 两对人，画近一点：一个把饼掰一半递过去，一个端水给渴了的人；接到的人就亮起来
      sky(0.9); far(130, 0.7); ground(136, '#1f2744'); tufts(150, 90, now, 40); haze(200, 44, 170, 80, 0.9); jesus(200, 50, now, 10, 1, 3); [104, 296].forEach((x, n) => { const k = ramp(s, 0.6 + n * 2.6, 3.6 + n * 2.6), y = 196 + n * 6; haze(x, y, 110 * k, 76 * k, 1.1 * k); mat(x, y + 38, 82); friend(n ? 0 : 1, x - 46, y, now, 10); one(x + 46, y, LAMP, 10, lerp(0.4, 1, k), now); light(x + 46, y, 5, GOLD, k); const u = lerp(x - 26, x + 28, k), v = y + 24 - Math.sin(k * Math.PI) * 26; if (n === 0) { flat(x - 34, y + 30, 19); at(u, v - 2, 0.3, () => { shape([[-15, -5], [-2, -14, 14, -5], [18, 6, 4, 10], [-6, 6, -9, 9], [-14, 6, -15, -5]]); g.closePath(); fill('#d9b880'); ink('255,238,200', 1, 1.4); for (const [a, c] of [[-4, -3], [5, 1], [8, -4]]) { ell(a, c, 1.6, 1.1); fill('#8a6238'); } }); } else bowl(u, v + 4, 1.8, 1, '120,176,236'); });
    },
    lay({ s, now }) {
      // 他把自己的光都给了他们：他们一个个亮起来，他只剩下一圈
      const k = ramp(s, 0.4, 6.2); sky(0.7); ground(196, '#141b36'); const Q = arc(200, 190, 128, 46, 9, -0.12, 1.12); Q.forEach(([x, y], n) => { const q = ramp(k, n * 0.08, 0.3 + n * 0.08); for (let m = 0; m < 9; m++) { const t = (now * 0.35 + m / 9) % 1, a = Math.sin(t * Math.PI) * (q > 0 && k < 0.99 ? 1 : 0); ell(lerp(200, x, t), lerp(150, y, t) - Math.sin(t * Math.PI) * 18, 2, 2); fill(`rgba(${GOLD},${a})`); } haze(x, y, 50 * q, 38 * q, 1.1 * q); friend(n === 5 ? 0 : 1, x, y, now, lerp(4, 7, q), lerp(0.5, 1, q)); light(x, y, 3.4, GOLD, q); }); const a = 1 - k; haze(200, 150, 120 * a + 1, 90 * a + 1, 1.2 * a); light(200, 150, lerp(4, 16, a), GOLD, a); g.setLineDash([4, 5]); ring(200, 150, 20, GOLD, 0.45 + 0.45 * k, 1.8); g.setLineDash([]);
    },
    friends({ s, now }) {
      // 仆人在门外提着罐子站着，不知道屋里的事；门里叫他们进来，一起坐下，听他说
      const k = ramp(s, 1.4, 4.8), w = ramp(s, 4.8, 7); sky(0.9); ground(210, '#1a2341'); box(146, 62, 700, 148, '#22304f', STONE, 1, 1.8); { const q = g.createRadialGradient(276, 160, 10, 276, 140, 210); q.addColorStop(0, 'rgba(236,184,112,0.8)'); q.addColorStop(1, 'rgba(70,54,64,0.75)'); box(158, 74, 700, 130, q); } for (let y = 86, m = 0; y < 176; y += 14, m++) { seg(158, y, R, y, STONE, 0.18, 0.7); for (let x = 158 + (m % 2) * 18; x < R; x += 36) seg(x, y, x, y + 14, STONE, 0.13, 0.7); } box(158, 176, 700, 28, '#3a3038', STONE, 0.6, 1); box(138, 54, 720, 9, '#4a4a56', STONE, 1, 1.3); box(140, 128, 20, 82, '#0a1022'); { box(140, 128, 20, 82, `rgba(255,226,158,${0.25 + 0.6 * k})`, WOOD, 1, 1.6); } lamp(230, 106, now, 1, 0.9); lamp(330, 106, now, 1, 0.9); mat(282, 200, 92); for (const [x, y] of [[262, 192], [304, 192]]) flat(x, y, 14); T.cup(283, 197, 0.45); jesus(282, 156, now, 10, 1, 3);
      const S0 = [[34, 226], [58, 238], [82, 224], [106, 238], [20, 244], [124, 226]], S1 = [[206, 172], [222, 190], [346, 190], [360, 172], [238, 162], [328, 162]]; S0.forEach(([x, y], n) => { const q = cl(k * 1.7 - (5 - n) * 0.13), t = ramp(q, 0, 1), u = t < 0.5 ? lerp(x, 150, t * 2) : lerp(150, S1[n][0], t * 2 - 1), v = t < 0.5 ? lerp(y, 200, t * 2) : lerp(200, S1[n][1], t * 2 - 1); if (n < 4) at(x + 11, y + 14, 0, () => jar(0, 0, 25, 1)); haze(u, v, 28 * w, 22 * w, w); friend(n === 2 ? 0 : 1, u, v, now, 5.6, lerp(0.65, 1, t)); }); if (w > 0) { say(282, 156, 0.55, now, GOLD, w, 56, 16, 0.4); say(282, 156, Math.PI - 0.55, now, GOLD, w, 56, 16, 0.4); }
    },
    chose({ s, now }) {
      // 灰蒙蒙一大片人里，他一个一个走到跟前；碰到谁，谁就亮了，跟着他
      const k = ramp(s, 0.2, 6.8); sky(0.7); far(140, 0.6); ground(146, '#1a2240'); const PICK = Array.from({ length: 11 }, (_, n) => [54 + n * 28, 206 + Math.sin(n * 1.5) * 32]), P = (t) => { const f = cl(t) * 10, i = Math.min(9, Math.floor(f)); return [lerp(PICK[i][0], PICK[i + 1][0], f - i), lerp(PICK[i][1], PICK[i + 1][1], f - i)]; }; for (let n = 0; n < 90; n++) { const [a, c, d] = RND[n + 20], x = -120 + a * 640, y = 160 + c * 96; if (PICK.some(([u, v]) => Math.hypot(u - x, v - y) < 14)) continue; dim(x, y, 3.4 + d * 1.2, 0.9); } prints(P, k, GOLD, 1, 0.03); PICK.forEach(([x, y], n) => { const q = ramp(k, n / 10 - 0.02, n / 10 + 0.06); if (q < 1) dim(x, y, 4.6, 1 - q); haze(x, y, 36 * q, 28 * q, q); friend(n === 3 ? 0 : 1, x, y, now, 5.8, q); }); const [x, y] = P(k); jesus(x + 4, y - 15, now, 9.4, 1, 3);
    },
    last({ s, now }) {
      // 他们往前走，走过的地方长出葡萄；天黑了又亮，果子还在
      const k = ramp(s, 0.2, 5), D = cl((s - 4) / 4), l = Math.abs(Math.sin(D * Math.PI * 1.5)); day(0.08 + 0.7 * l); far(144, 0.8); ground(150, '#22304a'); tufts(162, 100, now, 50); if (D > 0) { T.sun(lerp(-40, 440, cl(D * 1.6)), 110 - Math.sin(cl(D * 1.6) * Math.PI) * 70, 12, now, cl(l * 2) * (D < 0.62 ? 1 : 0)); } const X = (n, r) => 34 + n * 56 + r * 24; for (let r = 0; r < 2; r++) for (let n = -7; n < 13; n++) { const x = X(n, r), q = ramp(k, (x + 420) / 1240 * 0.0 + cl((x - 10) / 400) * 0.8, cl((x - 10) / 400) * 0.8 + 0.2); vinelet(x, 194 + r * 44 + ((n + 9) * 5 % 7) - 3, (0.68 + r * 0.24 + ((n + 9) * 3 % 5) * 0.06) * q, now, ramp(q, 0.4, 1)); haze(x, 172 + r * 44, 34 * q, 24 * q, 0.5 * q); } for (let n = 0; n < 6; n++) { const x = lerp(-20, 402, k) - n * 21, r = n % 2; friend(n === 1 ? 0 : 1, Math.min(x, 392 - n * 18), 204 + r * 44, now, 5.6); }
    },
    hate({ s, now }) {
      // 一片红光逼过来，石头先落在他身上；他站在最前面，他们在他后面
      const k = ramp(s, 0.4, 4); sky(0.6); ground(176, '#181c38'); haze(370, 170, 220, 140, 1.1, RED); for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 31]; light(300 + a * 190 - k * 30, 160 + c * 88, 4 + d * 2, RED, 1); } for (const [x, y, n] of [[42, 206, 1], [62, 228, 1], [28, 236, 0], [84, 210, 1], [92, 240, 1], [58, 250, 1], [110, 226, 1]]) friend(n, x, y, now, 5.2); haze(168, 204, 120, 80, 1.1); jesus(168, 204, now, 12, 1, 3); for (let n = 0; n < 15; n++) { const q = ramp(s, 1 + n * 0.36, 1.3 + n * 0.36), x = 132 + (n * 47 % 122), y = 238 + (n * 7 % 20); fade(q, () => { ell(x, y, 6.4, 4.8); fill('#8a8a9c'); ink(STONE, 1, 1.1); }); } for (let n = 0; n < 7; n++) { const q = (s * 0.42 + n * 0.143) % 1, a = k > 0.2 ? 1 : 0, y1 = 194 + (n % 4) * 9; if (q < 0.72) { const t = q / 0.72, x = lerp(300, 188, t), y = lerp(180 + (n % 3) * 14, y1, t) - Math.sin(t * Math.PI) * 44; ell(x, y, 6.6, 5.2); fill(`rgba(150,150,168,${a})`); ink(STONE, a, 1.1); } } for (let n = 0; n < 6; n++) { const t = -0.9 + n * 0.36, w = 0.5 + 0.5 * Math.sin(now * 5 + n * 2); seg(168 + Math.cos(t) * 34, 204 + Math.sin(t) * 34, 168 + Math.cos(t) * (40 + w * 8), 204 + Math.sin(t) * (40 + w * 8), RED, 0.9 * k, 2); }
    },
    out({ s, now }) {
      // 世界像一大群挤着打转的光；他从里面领出十一个，站到外面；那一群就变红了
      const k = ramp(s, 0.6, 4.6), w = ramp(s, 4.6, 7); sky(0.7); ground(150, '#171d38', 0.4); haze(286, 186, 190, 110, 0.9 * w + 0.2, w > 0.3 ? RED : GREY); for (let n = 0; n < 110; n++) { const [a, c, d] = RND[n + 90], r = 14 + Math.sqrt(c) * 96, t = a * TAU + now * (0.16 + 0.1 * (1 - c)), x = 292 + Math.cos(t) * r, y = 192 + Math.sin(t) * r * 0.56; if (w < 0.05) dim(x, y, 3.2 + d); else light(x, y, 3 + d, `${Math.round(lerp(132, 226, w))},${Math.round(lerp(146, 92, w))},${Math.round(lerp(184, 80, w))}`, 0.95); } const J = [lerp(210, 78, k), 172]; for (let n = 0; n < 11; n++) { const [a, c] = RND[n + 12], x0 = 236 + a * 110, y0 = 160 + c * 64, x1 = 78 + Math.cos(n * 0.571 + 0.3) * (n % 2 ? 58 : 44), y1 = 214 + Math.sin(n * 0.571 + 0.3) * (n % 2 ? 26 : 17), q = cl(k * 1.5 - n * 0.045), x = lerp(x0, x1, q), y = lerp(y0, y1, q); if (q > 0.05 && q < 1) for (let m = 1; m < 4; m++) { ell(x + m * 8, y, 2 - m * 0.4, 2 - m * 0.4); fill(`rgba(${LAMP},${0.6 - m * 0.15})`); } haze(x, y, 26 * q, 20 * q, q); friend(n === 4 ? 0 : 1, x, y, now, 5.4, lerp(0.6, 1, q)); } jesus(...J, now, 10, 1, 3);
    },
    chase({ s, now }) {
      // 上面那条路上他被人追赶；下面同样的一条路上，他们也被同样地追赶
      const k = ramp(s, 0.2, 6.6), P = curve([-10, 158], [110, 118], [230, 176], [410, 118]), Q = curve([-10, 246], [110, 206], [230, 264], [410, 206]); sky(0.8); far(96, 0.6); ground(104, '#1b2240'); tufts(114, 150, now, 60); road(P, 18, 18); road(Q, 22, 22); const go = (F, t, f) => { for (let n = 0; n < 6; n++) { const q = t - 0.13 - n * 0.035; if (q > 0.01) { const [x, y] = F(q); light(x, y - 5 + (n % 2 ? 7 : -5), 4.6, RED, 1); if (n % 3 === 1) T.club(x + 6, y + 2, 0.4, 0.7); } } f(); }; const a = lerp(0.24, 0.86, k), c = lerp(0.16, 0.72, ramp(s, 1.4, 7.2)); go(P, a, () => { const [x, y] = P(a); prints(P, a, GOLD, 0.9, 0.05); jesus(x, y - 5, now, 8.6, 1, 3); }); go(Q, c, () => { prints(Q, c, LAMP, 0.9, 0.05); for (let n = 0; n < 5; n++) { const [x, y] = Q(Math.min(0.97, c + n * 0.045)); friend(n === 3 ? 0 : 1, x, y - 5 + (n % 2 ? 6 : -5), now, 5.4); } });
    },
    excuse({ s, now }) {
      // 躲在墙影里的人；他走过来说话，影子一点点缩掉，再没有地方躲
      const k = ramp(s, 0.6, 5.6), x = lerp(20, 118, k); sky(0.7); g.fillStyle = '#242c4c'; g.fillRect(L, 176, R - L, 500); box(176, 84, 800, 100, '#2b3554', STONE, 1, 1.5); for (let y = 96, m = 0; y < 184; y += 12, m++) { seg(176, y, R, y, STONE, 0.18, 0.6); for (let e = 176 + (m % 2) * 15; e < R; e += 30) seg(e, y, e, Math.min(184, y + 12), STONE, 0.13, 0.6); } box(168, 77, 800, 8, '#4a4a56', STONE, 1, 1.2); haze(x, 206, lerp(120, 330, k), lerp(70, 150, k), 1.3); const Q = [[206, 204], [232, 222], [258, 200], [286, 224], [312, 204], [340, 226], [366, 206], [410, 220]]; Q.forEach(([a, c], n) => { const q = ramp(k, 0.1 + n * 0.09, 0.4 + n * 0.09); if (q > 0) { haze(a, c, 20 * q, 16 * q, 0.8 * q, RED); light(a, c, 5, '226,150,136', q); } dim(a, c, 5, (1 - q) * 0.8); }); { const x0 = lerp(178, 470, k), q = g.createLinearGradient(x0 - 40, 0, x0 + 50, 0); q.addColorStop(0, 'rgba(4,6,16,0)'); q.addColorStop(1, 'rgba(4,6,16,0.9)'); g.fillStyle = q; g.fillRect(x0 - 40, 86, 1400, 600); } jesus(x, 206, now, 11, 1, 3); say(x, 206, 0, now, GOLD, 1, 90, 18, 0.34);
    },
    seen({ s, now }) {
      // 他做过的事就摆在眼前，围着看的人都看见了；看完，却一个个红了，转身退开
      const k = ramp(s, 0.4, 2.8), w = ramp(s, 3.4, 6.8); sky(0.9); high(0.6, 120, 0); ground(160, '#1d2542'); haze(118, 200, 170, 90, 1); jesus(40, 168, now, 10, 1, 3); g.save(); g.translate(128, 244); g.scale(1.32, 1.32); g.translate(-134, -246); stoneJar(104, 238, 0.72, 1, WINE, 0); bowl(116, 246, 0.6, 1, WINE); shape([[122, 226], [128, 244, 146, 244], [164, 244, 170, 226]]); g.closePath(); fill('#6a4e34'); ink('236,196,140', 1, 1.2); for (const [a, c] of [[132, 222], [146, 220], [160, 222], [139, 214], [153, 214]]) loaf(a, c, 9); at(112, 252, 0.05, () => { g.beginPath(); g.roundRect(-20, -5, 40, 10, 5); fill('#6a5438'); ink('236,196,140', 1, 1.2); for (const e of [-9, 8]) seg(e, -5, e, 5, '236,196,140', 1, 1.6); }); g.restore(); for (let n = 0; n < 15; n++) { const [a, c, d] = RND[n + 143], t0 = lerp(300, 206, k) + (n % 5) * 24 + a * 22, y = 180 + Math.floor(n / 5) * 24 + c * 24, q = ramp(w, d * 0.4, d * 0.4 + 0.5), x = t0 + q * 44; if (q < 1) light(x, y, 5, LAMP, (1 - q) * 0.9); if (q > 0) { light(x, y, 5, RED, q); for (let m = 1; m < 4; m++) { ell(x - m * 8, y + 5, 2, 1.2); fill(`rgba(${RED},${(0.7 - m * 0.18) * q})`); } } } haze(330, 210, 160 * w, 90 * w, 0.8 * w, RED);
    },
    cause({ s, now }) {
      // 经书上早就写着这一句：四面都是红光围着他，他脚下什么也没有
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.4, 6); sky(0.8); ground(190, '#191d38'); haze(200, 92, 210, 110, 0.9); scroll(200, 90, 214, 92, k, 1, 4); haze(200, 226, 90, 34, 1.1); for (let n = 0; n < 24; n++) { const t = (n / 24) * TAU, r = lerp(240, 118 + (n % 3) * 16, w), x = 200 + Math.cos(t) * r, y = 226 + Math.sin(t) * r * 0.2; if (Math.abs(x - 200) < 40) continue; haze(x, y, 18 * w, 12 * w, 0.8 * w, RED); light(x, y, 4.6, RED, ramp(s, 2, 3.4)); } jesus(200, 224, now, 10, 1, 3);
    },
    spirit({ s, now }) {
      // 从高处的大光里出来的一位，到了他们这里，把他指给人看
      const k = ramp(s, 0.3, 4.4), w = ramp(s, 4.2, 6.8), x = lerp(60, 258, k), y = lerp(6, 112, k) - Math.sin(k * Math.PI) * 8; sky(1); haze(50, 0, 330, 200, 1.2); haze(50, 0, 170, 110, 1.2, HOLY); ground(204, '#18213e'); for (let n = 0; n < 14; n++) { const u = n / 14; if (u < k) { ell(lerp(60, 250, u), lerp(6, 104, u) - Math.sin(u * Math.PI) * 8, 1.9, 1.9); fill(`rgba(${HOLY},0.6)`); } } haze(x, y, 170, 120, 1, HOLY); dove(x, y, lerp(0.6, 1.1, k), now * 0.6, 1); haze(96, 178, 200 * w + 40, 100 * w + 30, 1.1 * w + 0.3); for (let n = 0; n < 7; n++) { const F = (t) => [lerp(x - 26, 112, t), lerp(y + 10, 176, t) + (n - 3) * (3 + t * 4) + Math.sin(t * 7 + now * 2 + n) * 3]; let was = F(0); for (let m = 1; m <= 16; m++) { const q = F((m / 16) * w); seg(...was, ...q, HOLY, 0.75 * w, 1.4); was = q; } } jesus(96, 180, now, lerp(8, 14, w), 1, 3); arc(292, 208, 84, 28, 11, 0, 1.0).forEach(([a, c], n) => { haze(a, c, 26 * k, 20 * k, 0.9 * k, HOLY); friend(n === 4 ? 0 : 1, a, c, now, 5.2); });
    },
    tell({ s, now }) {
      // 他们走到人群里去，一个一个开口说；听见的人亮起来
      const k = ramp(s, 0.4, 3.4); sky(1); high(0.5); far(130, 0.8); ground(136, '#1d2745'); village(30, 142, 0.34, 0.6, now); village(368, 144, 0.36, 0.6, now, 2); const Q = [[56, 178], [122, 166], [200, 176], [276, 166], [346, 180], [40, 226], [108, 238], [166, 218], [236, 224], [304, 240], [364, 226]]; for (let n = 0; n < 84; n++) { const [a, c, d] = RND[n + 60], x = -110 + a * 620, y = 158 + c * 96, m = Q.reduce((u, q, i) => { const e = Math.hypot(q[0] - x, (q[1] - y) * 1.4); return e < u ? e : u; }, 999); if (m < 14) continue; const q = ramp(s, 2.8 + m * 0.06, 3.8 + m * 0.06) * (d < 0.8 && m < 60 ? 1 : 0); if (q < 1) dim(x, y, 3.6 + d, 1 - q); haze(x, y, 16 * q, 12 * q, 0.8 * q); light(x, y, 3.8 + d, '255,232,184', q); } Q.forEach(([x, y], n) => { const u = lerp(200, x, k), v = lerp(210, y, k); haze(u, v, 40, 30, 0.8); friend(n === 7 ? 0 : 1, u, v, now, 6.2); say(u, v, n % 2 ? 0.2 : Math.PI - 0.2, now + n * 0.4, n === 7 ? JOHN : LAMP, k, 26, 10, 0.6); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
