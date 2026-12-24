// 《道德经》第 63 章的画面：自己裂开的蛋和被剥坏的蛋；一群没有被惊动的大雁；一桌好菜旁边的一碗清水；捡起来的一粒谷子；扔过来的石头和送过去的粮食；从最小的一块开始搬的石堆；用棍子划出来、后来变成大水渠的一条沟；一个结一个结织成的渔网；一天种一棵种成的树林；说出去就散掉的话；没看清楚就跑上去的山路；一步一步先试再走的河。没有情节，只画经文说的比喻和关系。
// 和前面各章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点，硬来的人 = 橙色光点（第 29、60 章），怀着怨恨来打人的 = 红色（第 30 章），话 = 金色的珠子（第 17、30、62 章），虚线 = 没有真的、心里看见的（第 14、29 章）。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, RED, STRAW, WARM, taoMore } from './tao-te-ching-60.js';

export const BEATS = [
  { at: '以无为（不硬来', set: 'nest', dur: 8, p: {} },
  { at: '以不生事的方式去办事', set: 'geese', dur: 8, p: {} },
  { at: '把没有味道当作味道', set: 'table', dur: 7, p: {} },
  { at: '把小的看作大的', set: 'grain', dur: 8, p: {} },
  { at: '来回报怨恨', set: 'grudge', dur: 8, p: {} },
  { at: '从它容易的地方着手', set: 'rocks', dur: 8, p: {} },
  { at: '从它细小的地方做起', set: 'ditch', dur: 8, p: {} },
  { at: '天下的难事一定', set: 'net', dur: 8, p: {} },
  { at: '因此能成就大事', set: 'grove', dur: 8, p: {} },
  { at: '轻易许诺的', set: 'promise', dur: 8, p: {} },
  { at: '把事情看得太容易', set: 'rush', dur: 8, p: {} },
  { at: '最后反而没有难事了', set: 'ford', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const STONE = '170,180,206', EGG = '240,226,200';
// 石堆：[x, y, 半径]，从右边最小的开始搬
const PILE = [[262, 254, 9], [246, 256, 11], [230, 250, 13], [212, 256, 15], [236, 232, 15], [214, 232, 17], [190, 252, 19], [160, 252, 21], [186, 224, 20], [206, 208, 18], [158, 218, 22], [180, 196, 19]];
const GRAINS = (() => { const q = seeded(6301); return Array.from({ length: 130 }, () => { const v = q(); return [(q() - 0.5) * 2 * v, v]; }); })();
const SP = [[56, 222, 0.62], [104, 208, 0.52], [146, 226, 0.66], [84, 250, 0.8], [190, 206, 0.54], [130, 262, 0.86], [184, 246, 0.78], [30, 262, 0.84]];
const ST = [[92, 246], [122, 240], [152, 250], [182, 238], [212, 248], [242, 238], [272, 246], [330, 240]];

const sets = (K0) => {
  const K = taoMore(K0);
  const { g, at, ell, fill, hills, ink, path, seg, sky, haze, ground, tufts, dashed, man, sage, shape, box, shade, mix, house, sides, tree, field, bead, river, sprout, mat, bowl, folk, foot, jar, pot } = K;
  const stone = (x, y, r, rot = 0) => at(x, y, rot, () => { shape([[-r, r * 0.35], [-r * 0.8, -r * 0.5], [-r * 0.2, -r * 0.9], [r * 0.6, -r * 0.72], [r, 0], [r * 0.74, r * 0.62], [-r * 0.4, r * 0.7]], '#3c4568', STONE, 1, 1.4); seg(-r * 0.4, -r * 0.4, -r * 0.1, r * 0.2, STONE, 0.5, 0.9); seg(r * 0.3, -r * 0.4, r * 0.5, r * 0.2, STONE, 0.5, 0.9); });
  /** 蛋：k 裂开几成，spoil 坏了几成 */
  const egg = (x, y, k, spoil = 0) => { ell(x, y, 13, 17); fill(`rgb(${mix('190,176,150', '140,110,104', spoil)})`); ink(mix(EGG, '200,170,150', spoil), 1, 1.6); if (k > 0.02) { const pts = []; for (let n = 0; n <= 6; n++) pts.push([x - 13 + (n * 26) / 6, y - 2 + (n % 2 ? -4 : 3)]); path(pts.slice(0, 1 + Math.ceil(6 * Math.min(1, k * 1.6)))); ink('60,44,50', 1, 1.6); } };
  const chick = (x, y, z, t) => at(x, y - Math.abs(Math.sin(t)) * 2, 0, () => { g.scale(z, z); ell(0, 0, 10, 8); fill('#c9a04a'); ink(WARM, 1, 1.3); ell(8, -9, 6, 6); fill('#d8b058'); ink(WARM, 1, 1.3); shape([[13, -10], [19, -8], [13, -6]], '#d9743c', HOT, 1, 0.8); ell(9.6, -10, 1.1, 1.1); fill('#1a1420'); for (const e of [-3, 3]) seg(e, 7, e, 13, HOT, 1, 1.3); });
  const goose = (x, y, z, dir, t) => at(x, y, 0, () => { g.scale(z * dir, z); g.beginPath(); g.moveTo(-22, -6); g.quadraticCurveTo(-8, -16, 8, -10); g.quadraticCurveTo(14, -14, 13, -24); g.quadraticCurveTo(14, -32, 21, -30 + Math.sin(t) * 0.8); g.lineTo(28, -27); g.lineTo(20, -25); g.quadraticCurveTo(19, -10, 14, -3); g.quadraticCurveTo(4, 5, -10, 2); g.closePath(); fill('#5d6a94'); ink(LAMP, 1, 1.4); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(-14 + n * 5, -8 + n); g.quadraticCurveTo(-4 + n * 5, -4, 2 + n * 3, -7); ink(LAMP, 0.6, 1); } });
  const nestAt = (x, y) => { for (let n = 0; n < 34; n++) { const u = n / 33 - 0.5, dy = (n % 4) * 4; seg(x + u * 100 - 12, y + 10 + dy - Math.abs(u) * 16, x + u * 100 + 13, y + 13 + dy - Math.abs(u) * 14 + ((n * 7) % 5) - 2, STRAW, 0.95, 1.7); } };
  /** 扎了口的布袋，底在 (x, y) */
  const sack = (x, y, h) => at(x, y, 0, () => { g.beginPath(); g.moveTo(-h * 0.16, -h * 0.82); g.bezierCurveTo(-h * 0.62, -h * 0.6, -h * 0.56, 0, -h * 0.3, 0); g.lineTo(h * 0.3, 0); g.bezierCurveTo(h * 0.56, 0, h * 0.62, -h * 0.6, h * 0.16, -h * 0.82); g.lineTo(h * 0.26, -h); g.lineTo(-h * 0.24, -h * 0.98); g.closePath(); fill('#7a6748'); ink(STRAW, 1, 1.4); seg(-h * 0.18, -h * 0.82, h * 0.18, -h * 0.82, CLAY, 1, 2); for (const e of [-0.2, 0.12]) seg(h * e, -h * 0.7, h * e * 1.5, -h * 0.2, STRAW, 0.5, 0.9); });
  const track = (y0, y1) => { g.beginPath(); g.rect(L, y0, R - L, y1 - y0); fill('#29283f'); ink(CLAY, 0.5, 1.1); };

  return {
    // 左边一窝蛋：金光只坐着等，小鸡自己出来；右边一窝：橙光动手剥，蛋坏了
    nest({ s, now, half }) {
      field(196, half); sides(206, 1.2); shade(110, 262, 66, 8); shade(296, 262, 60, 8); const bad = ramp(s, 1, 4.6);
      haze(110, 226, 76, 0.55); [84, 111, 138].forEach((x, n) => { const k = ramp(s, 2.6 + n * 1.1, 4.2 + n * 1.1); if (k < 0.98) egg(x + (k > 0 ? Math.sin(now * 9 + n) * 1.2 : 0), 232, k); else { ell(x, 246, 12, 5); ink(EGG, 1, 1.8); } if (k > 0.5) chick(x, lerp(238, 222, ramp(k, 0.5, 1)), lerp(0.5, 1.1, ramp(k, 0.5, 1)), now * 2 + n); }); nestAt(110, 244);
      [274, 302].forEach((x, n) => { const k = cl(bad * 2 - n); egg(x, 232, k * 0.95, k); if (k > 0.6) { ell(x + 4, 256, 14 * k, 4); fill('rgba(214,166,80,0.85)'); } for (let j = 0; j < 3; j++) if (k > 0.3) at(x - 16 + j * 17, 264 + j * 3, j, () => { g.beginPath(); g.arc(0, 0, 6, 0.2, 2.8); ink(EGG, k, 2); }); }); nestAt(290, 244); const m = bad < 1 ? Math.sin(s * 8) * 7 : 0; seg(338, 192, lerp(286, 314, ramp(bad, 0.45, 0.55)) + m, 222, CLAY, 1, 2.4); man(342, 188, 8.5, 1, HOT); sage(38, 236, 9.5, now);
    },
    // 一群大雁在水边歇着；金光背着东西从旁边轻轻走过去，一只也没有飞起来
    geese({ s, now, half }) {
      field(168, half); sides(180, 1.1); house(356, 196, 1.05, lerp(0.35, 1, ramp(s, 6, 7.4))); ell(150, 226, 120, 32); fill('#28518c'); ink(LAMP, 1, 1.4); for (let n = 0; n < 7; n++) { const x = 66 + ((n * 53) % 150); seg(x, 208 + (n % 4) * 10, x + 22, 208 + (n % 4) * 10, LAMP, 0.55, 1.1); }
      [[80, 222, 0.95, 1], [128, 212, 0.8, -1], [166, 236, 1.05, 1], [214, 216, 0.85, -1], [112, 250, 1.05, -1], [240, 246, 1, 1]].forEach(([x, y, z, d], n) => goose(x, y, z, d, now + n));
      const k = ramp(s, 0.3, 6.6), f = (u) => [lerp(24, 336, u), 274 - (Math.max(0, u - 0.72) / 0.28) ** 2 * 50]; for (let n = 0; n < 20; n++) { const u = n / 20; if (u > k - 0.03) break; const [x, y] = f(u); foot(x, y + (n % 2 ? 4 : -4), 0.8, u > 0.72 ? -0.5 : 0, 0.9); } const [x, y] = f(k); sack(x - 15, y + 1, 24); sage(x, y - 10, 9, now);
    },
    // 一张矮案摆满好菜，大家围着；金光走到旁边，端起一碗清水
    table({ s, now, half }) {
      field(178, half); sides(190, 1.2); shade(150, 246, 112, 7); box(56, 224, 190, 9, '#6a4c38', CLAY, 1, 1.5); for (const x of [68, 226]) box(x, 233, 12, 11, '#5b4538', CLAY, 1, 1.3); pot(88, 224, 34, 0.7, CLAY, '#b06a3c'); bowl(126, 224, 30, '#b06a3c'); bowl(166, 224, 34, '#a8854a'); for (let n = 0; n < 5; n++) { ell(156 + n * 5, 209 - (n % 2) * 3, 5, 4); fill('#8a6242'); ink(CLAY, 1, 0.8); } jar(210, 224, 34); for (let n = 0; n < 4; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([92 + n * 26 + Math.sin(u * 6 - now * 1.5 + n) * 5 * u, 190 - u * 44]); path(pts); ink(HOT, 0.55, 1.6); }
      [[48, 202], [76, 176], [112, 170], [152, 172], [196, 174]].forEach(([x, y], n) => man(x, y + Math.sin(now * 2 + n) * 1.2, 6.8)); const go = ramp(s, 0.4, 2.4), up = ramp(s, 3, 5); mat(334, 266, 74); haze(300, 224, 70 * up, 0.75 * up); bowl(294, lerp(268, 236, up), 34, '#4a86d0'); sage(lerp(222, 334, go), lerp(196, 246, go), 9.5, now);
    },
    // 地上掉了一粒谷子，别人走过去；金光停下来捡，在他眼里它是一整堆
    grain({ s, now, half }) {
      field(172, half); sides(184, 1.2); track(214, 278); for (let n = 0; n < 5; n++) man(lerp(60 + n * 34, 420 + n * 60, ramp(s, 0, 4.4)), 226 + (n % 2) * 10 - Math.abs(Math.sin(s * 5 + n)) * 2, 6.4);
      const go = ramp(s, 0.8, 3), up = ramp(s, 3.2, 4.4), big = ramp(s, 4.4, 7), gx = 206, gy = lerp(262, 236, up); if (big > 0) { dashed(() => { g.beginPath(); g.moveTo(112, 256); g.bezierCurveTo(150, 246, 166, 166, 206, 164); g.bezierCurveTo(246, 166, 262, 246, 300, 256); g.closePath(); ink(GOLD, big, 1.8); }, [6, 5]); GRAINS.forEach(([u, v], n) => { if (n / 130 > big) return; ell(206 + u * 72, 170 + v * 82, 4.2, 2.8, n); fill(`rgba(${STRAW},0.62)`); }); } haze(gx, gy, 30 + 40 * big, 0.8); ell(gx, gy, 7, 4.6, -0.5); fill(`rgb(${WARM})`); ink(CLAY, 1, 1.2); seg(gx - 4, gy + 1.6, gx + 4, gy - 2, CLAY, 0.8, 0.9); sage(lerp(20, 168, go), 250, 9.5, now);
    },
    // 红光隔着篱笆扔石头；金光把一袋粮食送过去，红光的颜色慢慢淡了
    grudge({ s, now, half }) {
      field(182, half); sides(194, 1.1); house(56, 206, 1.15); house(348, 206, 1.05, lerp(0.05, 0.9, ramp(s, 5.4, 7))); for (let n = 0; n < 8; n++) { const y = 200 + n * 11; if (n === 4 || n === 5) continue; for (const d of [-7, 0, 7]) box(194 + d, y - 17 + Math.abs(d) * 0.4, 5, 26, '#4b3831', CLAY, 1, 1); seg(184, y - 6, 208, y - 6, STRAW, 1, 1.6); }
      for (let n = 0; n < 4; n++) { const u = cl(s - n * 0.75); if (s > n * 0.75) stone(lerp(296, 112 - n * 12, u), lerp(232, 268 - (n % 2) * 7, u) - Math.sin(u * Math.PI) * 74, 7.5, u * 7); } const go = ramp(s, 3.4, 6), ch = ramp(s, 5.6, 7.6), x = lerp(92, 262, go); if (ch > 0) haze(286, 244, 60 * ch, 0.6 * ch); man(306, 238, 9, 1, mix(RED, '232,206,214', ch)); sage(x, 240, 9.5, now); sack(x + 20, 268, 32);
    },
    // 大石堆堵住了路；从边上最小的一块开始搬，最后路通了
    rocks({ s, now, half }) {
      field(172, half); sides(184, 1.2); track(238, 278); for (const [x0, x1] of [[60, 134], [292, 380]]) shape([[x0 - 30, 238], [x0, 160], [(x0 + x1) / 2, 124], [x1 - 6, 172], [x1, 238]], '#222d50', PALE, 0.95, 1.4);
      let cur = 278; PILE.forEach(([x, y, r], n) => { const u = ramp(s, 0.4 + n * 0.5, 1.3 + n * 0.5), tx = 302 + (n % 4) * 24, ty = 224 - Math.floor(n / 4) * 19 + (n % 2) * 3; if (u > 0 && u < 1) cur = lerp(x, tx, u); stone(lerp(x, tx, u), lerp(y, ty, u) - Math.sin(u * Math.PI) * 26, r * lerp(1, 0.8, u), u * 2); }); const end = ramp(s, 6.8, 7.8); if (end > 0) { haze(200, 256, 110 * end, 0.4 * end, GOLD, 1.6); [[60, 254], [90, 262], [118, 252]].forEach(([x, y], n) => man(lerp(x - 60, x + 30, end), y + Math.sin(now * 1.7 + n), 6, end)); } sage(lerp(Math.max(204, cur - 16), 200, end), 262, 9.5, now);
    },
    // 用一根棍子在土里划一条细沟，水跟着来，越冲越宽，两边的苗都绿了
    ditch({ s, now, half }) {
      sky(); hills(150, L, R, 0.9); ground(150); tufts(160, 200, half, 0.3); ell(46, 168, 84, 20); fill('#28518c'); ink(LAMP, 1, 1.4); const k = ramp(s, 0.4, 4), w = ramp(s, 3.2, 7.4), pts = [[74, 176], [130, 194], [186, 196], [240, 222], [300, 232], [360, 262], [430, 280]];
      for (let r = 0; r < 4; r++) for (let n = 0; n < 34; n++) { const x = L + n * 36 + r * 9, y = 190 + r * 26, c = 176 + (x - 74) * 0.29; if (Math.abs(y - 8 - c) < 32 || Math.abs(x - 200) > half + 20 || (x < 140 && y < 200)) continue; sprout(x, y, 20, lerp(0.3, 1, ramp(w, 0.2, 1)), mix('130,124,130', LEAF, w)); }
      river(pts, lerp(3, 14, w), lerp(3, 34, w), now, k); const m = Math.min(5.99, k * 6), j = Math.floor(m), u = m - j, off = ramp(s, 4, 5.4), X = lerp(Math.min(lerp(pts[j][0], pts[j + 1][0], u), 356), 330, off), Y = lerp(lerp(pts[j][1], pts[j + 1][1], u) - 12, 206, off); seg(X + 6, Y - 24, X + 1, Y + 13, CLAY, 1, 2.4); sage(X, Y, 9, now);
    },
    // 渔网：从一个小结开始，一格一格织成一张大网
    net({ s, now, half }) {
      field(206, half); sides(216, 1.2); for (const x of [62, 338]) seg(x, 270, x, 78, CLAY, 1, 4); seg(62, 86, 338, 86, CLAY, 1, 2.6); const C = 14, N = 8, k = ramp(s, 0.2, 7.2) ** 1.7 * C * N + 1, f = (a, b) => [72 + a * 18.3 + Math.sin(b * 0.8 + now * 0.7) * b * 0.3, 88 + b * 18 + Math.sin((a / C) * Math.PI) * b * 2.2]; let lx = 72, ly = 92;
      for (let r = 0; r < N; r++) for (let c = 0; c < C; c++) { const q = cl(k - r * C - c); if (q <= 0) continue; const a = f(c, r), b = f(c + 0.5, r + 0.5), d = f(c + 1, r), e = f(c + 0.5, r - 0.5); path(r ? [e, a, b, d, e] : [a, b, d]); ink(STRAW, q, 1.5); ell(b[0], b[1], 2.3, 2.3); fill(`rgba(${WARM},${q})`); [lx, ly] = b; }
      haze(lx, ly, 34, 0.8); const X = Math.min(lx + 30, 352); seg(lx, ly, X - 4, 250, STRAW, 0.8, 1.3); sage(X, 256, 9.5, now);
    },
    // 橙光憋着劲推一块大石头，推不动；金光一天种一棵，太阳起落，成了一片树林
    grove({ s, now, half }) {
      field(186, half); const q = (s * 0.75) % 1; if (s < 7.6) { const a = Math.PI * (1 - q), x = 200 + Math.cos(a) * 170, y = 176 - Math.sin(a) * 120, v = Math.sin(q * Math.PI); haze(x, y, 34, 0.9 * v); ell(x, y, 11, 11); fill(`rgba(${WARM},${v})`); } sides(198, 1.2);
      let px = 56, py = 222; SP.forEach(([x, y, z], n) => { const t = 0.3 + n * 0.72, u = ramp(s, t, 3 + n * 0.68); if (s > t) { px = x; py = y; } if (u > 0.3) tree(x, y, z * u, now); else if (u > 0) sprout(x, y, 26, 0.3 + u * 2); }); const e = ramp(s, 6.6, 7.6); haze(120, 206, 120 * e, 0.4 * e, GOLD, 1.3); sage(lerp(px + 20, 226, e), lerp(py + 4, 256, e), 9, now);
      stone(322, 224, 42); const push = Math.sin(now * 5) * 2; man(270 + push, 230, 9, 1, HOT); for (let n = 0; n < 4; n++) seg(256 - n * 4, 216 + n * 9, 246 - n * 4 + push, 216 + n * 9, HOT, 0.8, 1.5);
    },
    // 橙光一口气答应了每个人；人家提着空篮子来拿，他的珠子都散了
    promise({ s, now, half }) {
      field(180, half); sides(192, 1.2); mat(112, 252, 92); const gone = ramp(s, 4, 6.2), away = ramp(s, 6, 7.6);
      [[256, 188], [308, 194], [276, 222], [332, 228], [300, 254]].forEach(([x, y], n) => { const t = 0.3 + n * 0.45, u = ramp(s, t, t + 1.5), X = x + away * 40; if (s > t) { const bx = lerp(130, x, u), by = lerp(224, y + 15, u) - Math.sin(u * Math.PI) * 56; if (gone < 1) bead(bx, by, 6, 1 - gone); if (gone > 0) for (let j = 0; j < 5; j++) { ell(bx + (j - 2) * 8 * gone, by + gone * gone * (12 + (j % 2) * 6), 1.6, 1.6); fill(`rgba(${GOLD},${0.9 * (1 - gone * 0.8)})`); } } g.beginPath(); g.moveTo(X - 15, y + 12); g.quadraticCurveTo(X - 13, y + 28, X, y + 28); g.quadraticCurveTo(X + 13, y + 28, X + 15, y + 12); ink(STRAW, 1, 1.8); ell(X, y + 12, 15, 3.6); ink(STRAW, 1, 1.4); for (const d of [17, 22]) seg(X - 13, y + d, X + 13, y + d, STRAW, 0.8, 1); man(X, y - 4 + Math.sin(now * 1.7 + n) * 0.7, 6.8, 1 - 0.35 * gone); }); man(112, 232, 10, 1, HOT); for (const x of [40, 62]) at(x, 268 + (x % 4), 1.45, () => jar(0, 0, 28));
    },
    // 橙光一路小跑冲上山路；越往上路越断，石头滚下来，只好退回来
    rush({ s, now, half }) {
      field(238, half); sides(244, 1.2); shape([[30, 262], [110, 226], [190, 196], [236, 150], [282, 116], [318, 60], [352, 44], [396, 90], [430, 170], [470, 262]], '#222d50', PALE, 1, 1.6); const P = [[-20, 262], [60, 254], [120, 232], [180, 210], [216, 190], [250, 156], [282, 130], [318, 84], [346, 60]]; path(P.slice(0, 5)); ink(CLAY, 1, 5); for (const [n, k] of [[4, 0.4], [6, 0.35]]) { const [a, b] = P[n], [c, d] = P[n + 1]; seg(lerp(a, c, 0.5), lerp(b, d, 0.5), lerp(a, c, 0.5 + k), lerp(b, d, 0.5 + k), CLAY, 0.9, 4); }
      const k = ramp(s, 0, 2.6), m = k * 4, j = Math.min(3, Math.floor(m)), x = lerp(P[j][0], P[j + 1][0], m - j), y = lerp(P[j][1], P[j + 1][1], m - j), back = ramp(s, 4, 6.4);
      [[300, 104, 12, 168, 212], [328, 70, 15, 196, 196], [270, 140, 10, 226, 184], [342, 58, 13, 150, 224], [288, 122, 17, 232, 160]].forEach(([a, b, r, c, d], n) => { const u = ramp(s, 2 + n * 0.55, 3.8 + n * 0.55); stone(lerp(a, c, u), lerp(b, d, u) - r * 0.4 - Math.abs(Math.sin(u * 9)) * 9 * (1 - u), r, u * 9); });
      for (let n = 0; n < 11; n++) { const u = n / 11 * 4, i = Math.floor(u), a = P[i], b = P[i + 1], t = Math.atan2(b[1] - a[1], b[0] - a[0]); if (u < m) foot(lerp(a[0], b[0], u - i), lerp(a[1], b[1], u - i) + (n % 2 ? 9 : 15), 0.85, t, 0.9); } const X = lerp(x, 74, back), Y = lerp(y, 246, back) - 12; if (k < 1) for (let n = 1; n < 5; n++) seg(X - 12 - n * 6, Y + 4 + (n % 2) * 4, X - 20 - n * 6, Y + 6 + (n % 2) * 4, HOT, 0.8, 1.4); man(X, Y, 9.5, 1, HOT); if (back > 0.6) for (let n = 0; n < 3; n++) seg(X - 12 + n * 12, Y - 18, X - 16 + n * 16, Y - 27, HOT, 0.9, 1.6);
    },
    // 过河：金光拿棍子先试一下，再走一步；到了对岸，前面是平平的路
    ford({ s, now, half }) {
      field(168, half); sides(180, 1.1); K.stream((y) => 126 - (y - 168) * 0.24 + Math.sin(y * 0.05) * 5, (y) => 262 + (y - 168) * 0.34 + Math.sin(y * 0.05) * 5, 168, 330, now); ST.slice(1, 7).forEach(([x, y]) => { ell(x, y + 5, 14, 6); fill('#3c4568'); ink(STONE, 1, 1.4); });
      g.beginPath(); g.moveTo(320, 244); g.quadraticCurveTo(380, 236, R, 240); ink(CLAY, 0.8, 9); house(372, 200, 0.9, 1); folk([[30, 236], [48, 252], [22, 258]], now, 6);
      const m = Math.min(6.999, s), j = Math.floor(m), u = ramp(m - j, 0.5, 1), test = m - j < 0.5 ? Math.sin(((m - j) / 0.5) * Math.PI) : 0, x = lerp(ST[j][0], ST[j + 1][0], u), y = lerp(ST[j][1], ST[j + 1][1], u) - 9 - Math.sin(u * Math.PI) * 8, tx = x + 14 + test * 16, ty = y + 8 + test * 9, e = ramp(s, 6.8, 7.8); haze(350, 236, 70 * e, 0.6 * e, GOLD, 1.5); seg(x + 6, y - 24, tx, ty, CLAY, 1, 2.6); if (test > 0.3) { ell(tx, ty + 1, 7 * test, 2.4 * test); ink(LAMP, 0.9, 1.1); } sage(x, y, 9.5, now);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
