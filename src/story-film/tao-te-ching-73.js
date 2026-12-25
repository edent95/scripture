// 《道德经》第 73 章的画面：大步走上薄冰、掉下去的人；用棍子试过冰、退回来走木桥的人；从天上往下看的两行脚印；飞进云里、没有回音的问话；走到头还是空白的竹简；用棒子砸不开、太阳一出来就化了的冰；种下去就长出来的苗；没有人叫、自己飞回来的大雁；星星慢慢转，一棵树的四季；盖住整片天的网，和怎么跑都在网里的人。没有情节，只画经文说的关系。
// 和前面各章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；逞强、硬来的人 = 橙色；争 = 红色；死了的 = 只剩一圈（第 31、50 章）；话 = 金色的珠子（第 17 章）；天道 = 金光。
// 这一章自己的说法：敢和不敢 = 同一条结了薄冰的河；天网 = 天上的金线网，人跑到哪里，哪里就亮。共用的布景在第 72 章的 way(K)。
import { L, LAMP, PALE, GOLD, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { TREE } from './tao-te-ching-48.js';
import { START0, folk, way } from './tao-te-ching-72.js';

export const BEATS = [
  { at: '用在敢（逞强）上就会被杀', set: 'ice', dur: 7, p: {} },
  { at: '用在不敢上就能活下来', set: 'ice', dur: 8.5, p: { next: 1 } },
  { at: '一种有利，一种有害', set: 'above', dur: 7.5, p: {} },
  { at: '谁知道是什么缘故', set: 'ask', dur: 7, p: {} },
  { at: '连圣人也觉得这很难', set: 'blank', dur: 7.5, p: {} },
  { at: '不争，却善于取胜', set: 'thaw', dur: 8, p: {} },
  { at: '不说话，却善于回应', set: 'sow', dur: 8, p: {} },
  { at: '自己就来', set: 'geese', dur: 8, p: {} },
  { at: '却善于谋划', set: 'seasons', dur: 8.5, p: {} },
  { at: '却什么都不漏掉', set: 'net', dur: 8.5, p: {} },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = START0(BEATS);
const CRACKS = (() => { const q = seeded(7301); return Array.from({ length: 13 }, (_, n) => { const t = (n / 13) * TAU + q() * 0.3, pts = [[0, 0]]; let r = 0; for (let m = 0; m < 5; m++) { r += 9 + q() * 11; pts.push([Math.cos(t + (q() - 0.5) * 0.5) * r * 1.35, Math.sin(t + (q() - 0.5) * 0.5) * r * 0.5]); } return pts; }); })();
const FLOES = (() => { const q = seeded(7307), out = []; for (let r = 0; r < 4; r++) for (let n = 0; n < 17; n++) { const x = L + 40 + n * 74 + (r % 2) * 36 + q() * 10, y = 184 + r * 17; out.push([x, y, Array.from({ length: 8 }, (_, m) => { const t = (m / 8) * TAU; return [Math.cos(t) * (33 + q() * 9), Math.sin(t) * (7.5 + q() * 2.6)]; }), q()]); } return out; })();
const ASKERS = [...folk(7311, 13, 40, 360, 216, 268, 30), ...folk(7313, 9, -400, 0, 216, 268, 40), ...folk(7317, 9, 410, 800, 216, 268, 40)];
const FLOWERS = folk(7321, 74, -410, 810, 238, 276, 14);
const GEESE = [[150, 188, 0], [204, 198, 0.1], [252, 186, 0.2], [104, 200, 0.24], [296, 200, 0.32], [58, 190, 0.4], [338, 190, 0.46]];
const WHEEL = (() => { const q = seeded(7331); return Array.from({ length: 90 }, () => [30 + q() * 420, q() * TAU, 0.7 + q() * 1.1]); })();

const sets = (K0) => {
  const K = way(K0);
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky, haze, fade, man, shape, box, shade, mix, house, gaze, field, ground, tufts, foot, bead, bird, daylight, sun, soil, calm, bush, sage, tread, desk } = K;
  /** 冰裂开的地方：k 裂多大，hole 洞开多大 */
  const crack = (x, y, k, hole = 0) => at(x, y, 0, () => { CRACKS.forEach((c, n) => { const m = Math.ceil(c.length * cl(k * 1.2 - (n % 3) * 0.1)); if (m > 1) { path(c.slice(0, m)); ink('232,242,255', 0.95, 1.3); } }); if (hole > 0.01) { path(CRACKS.map((c) => [c[2][0] * hole, c[2][1] * hole])); g.closePath(); fill('#081226'); ink('232,242,255', 1, 1.6); for (const [a, b, z] of [[-17, -3, 1], [15, 4, 0.8], [3, -6, 0.6]]) { path([[a - 6 * z, b + 2], [a - 1, b - 3 * z], [a + 7 * z, b - 1], [a + 2, b + 3 * z]].map(([u, v]) => [u * hole, v * hole])); g.closePath(); fill('#9fb8dc'); ink('232,242,255', 1, 0.8); } } });
  const iceTop = (y0, y1, a = 1) => { g.globalAlpha = cl(a); const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, '#54719f'); q.addColorStop(1, '#7f9cc6'); g.fillStyle = q; g.fillRect(L, y0, R - L, y1 - y0); g.globalAlpha = 1; for (let n = 0; n < 46; n++) { const x = L + n * 27 + (n % 4) * 5, y = lerp(y0 + 6, y1 - 6, ((n * 0.618) % 1)); seg(x, y, x + 18 + (n % 3) * 6, y - 2, '222,234,255', 0.45 * a, 1); } };
  /** 木桥：从近处伸到远处 */
  const deck = (x0, y0, x1, y1, w0, w1) => { shape([[x0 - w0, y0], [x0 + w0, y0], [x1 + w1, y1], [x1 - w1, y1]], '#5b4538', CLAY, 1, 1.5); for (let n = 1; n < 15; n++) { const u = 1 - (1 - n / 15) ** 1.3, y = lerp(y0, y1, u), x = lerp(x0, x1, u), w = lerp(w0, w1, u); seg(x - w, y, x + w, y, CLAY, 0.6, 1); } for (const e of [-1, 1]) seg(x0 + e * w0, y0, x1 + e * w1, y1, CLAY, 1, 2.6); };
  /** 浮在水上的雁 */
  const goose = (x, y, z, now) => at(x, y + Math.sin(now * 1.5 + x), 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(16, -5); g.quadraticCurveTo(4, -13, -6, -9); g.quadraticCurveTo(-10, -13, -9, -21); g.quadraticCurveTo(-9, -26, -14, -25); g.quadraticCurveTo(-18, -24, -14, -21); g.quadraticCurveTo(-17, -8, -10, -2); g.quadraticCurveTo(-2, 3, 8, 1); g.closePath(); fill('#8f8a94'); ink('240,236,230', 1, 1.2); path([[-16, -24], [-22, -22], [-16, -21.4]]); g.closePath(); fill('#e6a653'); g.beginPath(); g.moveTo(-6, -7); g.quadraticCurveTo(4, -3, 13, -5); ink('60,60,80', 0.9, 1.2); for (let n = 0; n < 2; n++) seg(-14 + n * 4, 4 + n * 3, 14 - n * 4, 4 + n * 3, LAMP, 0.5, 1); });
  /** 一季的树：grow 叶子长多大，c 什么颜色，fall 掉了几成 */
  const yearTree = (x, y, z, now, { grow = 1, c = LEAF, fall = 0, a = 1 }) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); const w = Math.sin(now * 0.9 + x) * 1.4; for (const [x0, y0, x1, y1, d] of TREE.limbs) seg(x0 + (w * -y0) / 90, y0, x1 + (w * -y1) / 90, y1, '196,170,160', 1, d); TREE.leaves.forEach(([lx, ly, t, o], n) => { const v = (n * 0.618) % 1, f = ramp(fall, v * 0.7, v * 0.7 + 0.3); if (grow < 0.5 && n % 3) return; ell(lerp(lx + (w * -ly) / 90, lx + (v - 0.5) * 30, f), lerp(ly, 2 + o * 10, f), 6.6 * grow, 4 * grow, t + f * 2); fill(`rgba(${c},${0.55 + 0.4 * o})`); }); }));

  return {
    // 薄冰的河：橙色的人大步走上去，掉进洞里；next：另一个人先试冰，退回来，绕路走桥
    ice({ s, now, B, half }) { g.save(); push(g, B.p.next ? ramp(s, 4.8, 8) : 0, 1.6, 276, 196);
      const k = B.p.next, a = k ? 99 : s, t = k ? s : 0; sky(); hills(152, L, R, 0.8); ground(152); for (const [x, z] of [[-280, 0.9], [-120, 0.8], [520, 0.9], [680, 0.8]]) house(x, 164, z); house(246, 166, 0.72); haze(246, 156, 34, 0.5); iceTop(170, 238); g.fillStyle = '#131c37'; g.fillRect(L, 238, R - L, 500); seg(L, 238, R, 238, PALE, 0.9, 1.6); seg(L, 170, R, 170, PALE, 0.7, 1.2); tufts(250, 292, half);
      deck(334, 246, 302, 164, 21, 11);
      const go = ramp(a, 0.4, 2.6), sink = ramp(a, 3.2, 4.3), hx = 158, hy = 200, X = lerp(84, hx, go), Y = lerp(262, hy, go); crack(hx, hy, ramp(a, 1.9, 3.4), ramp(a, 2.9, 3.8));
      if (!k) tread(84, 262, hx, hy, go * 0.85); if (sink < 1) fade(1 - sink, () => light(X, Y - Math.abs(Math.sin(now * 8)) * 4 * (go < 1 ? 1 : 0) + sink * 9, 7.5 * (1 - 0.4 * sink), HOT, 1)); if (sink > 0) { if (!k) for (let n = 0; n < 2; n++) { const u = cl(sink * 1.3 - n * 0.3); ell(hx, hy, 10 + u * 34, 4 + u * 11); ink(LAMP, 1 - u, 1.5); } }
      if (!k) { man(60, 254, 6.4); g.restore(); return; }
      const P = [[60, 254], [96, 244], [74, 262], [200, 270], [326, 262], [334, 244], [302, 166], [262, 166]], T = [0, 1, 3, 4.4, 5.6, 6, 7.2, 7.8]; let x = P[0][0], y = P[0][1];
      for (let n = 1; n < P.length; n++) { const u = ramp(t, n === 2 ? 2.3 : T[n - 1], T[n]); x = lerp(x, P[n][0], u); y = lerp(y, P[n][1], u); if (n > 2) tread(...P[n - 1], ...P[n], u); }
      const test = ramp(t, 0.9, 1.5) * (1 - ramp(t, 2.1, 2.7)); crack(130, 224, 0.5 * ramp(t, 1.5, 2)); const z = lerp(1, 0.6, ramp(t, 6, 7.2)); seg(x + 5 * z, y - lerp(20, 6, test) * z, x + lerp(8, 36, test) * z, y + lerp(12, -20, test) * z, CLAY, 1, 2.8 * z); man(x, y, 6.4 * z + 1); g.restore();
    },
    // 从天上往下看：直的脚印到冰洞为止，弯的脚印过桥到家
    above({ s, now, half }) {
      g.fillStyle = '#16223f'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 150; n++) { const x = L + ((n * 0.618) % 1) * (R - L), y = -120 + ((n * 0.381) % 1) * 420; if (Math.abs(x - 200) < half + 8) for (const d of [-0.5, 0, 0.5]) seg(x, y, x + d * 6, y - 5, PALE, 0.3, 0.8); }
      const edge = (y, d) => { const o = []; for (let x = L; x <= R; x += 14) o.push([x, y + Math.sin(x * 0.03 + d) * 5]); return o; }, a = edge(104, 0), b = edge(180, 2); path([...a, ...[...b].reverse()]); g.closePath(); fill('#6684b2'); for (const e of [a, b]) { path(e); ink('232,242,255', 0.95, 1.6); } for (let n = 0; n < 40; n++) { const x = L + n * 31, y = 116 + ((n * 0.618) % 1) * 52; seg(x, y, x + 20, y - 3, '222,234,255', 0.4, 1); }
      const X = 128, Y = 142; crack(X, Y, 1); at(X, Y, 0, () => { g.scale(1, 1.7); crack(0, 0, 0, 0.92); });
      box(284, 92, 36, 100, '#5b4538', CLAY, 1, 1.6); for (let y = 99; y < 190; y += 8) seg(284, y, 320, y, CLAY, 0.65, 1.1); for (const x of [284, 320]) seg(x, 90, x, 194, CLAY, 1, 2.6);
      const home = ramp(s, 5.4, 6.4); house(210, 76, 1.05, home); haze(210, 60, 60, 0.65 * home); for (const [x, y] of [[60, 60], [352, 52], [40, 236], [-90, 60], [-200, 230], [480, 50], [560, 240], [700, 70], [-330, 70]]) bush(x, y + 16, 0.6);
      const walk = (pts, k) => { const D = pts.slice(1).map((p, n) => Math.hypot(p[0] - pts[n][0], p[1] - pts[n][1])), stop = D.reduce((u, v) => u + v, 0) * k; let len = 0, pos = pts[0]; D.forEach((d, n) => { const [ax, ay] = pts[n], [bx, by] = pts[n + 1], r = Math.atan2(by - ay, bx - ax); for (let v = 6, m = 0; v < d; v += 12, m++) if (len + v < stop - 8) foot(lerp(ax, bx, v / d) - Math.sin(r) * (m % 2 ? 4 : -4), lerp(ay, by, v / d) + Math.cos(r) * (m % 2 ? 4 : -4), 1, r); if (stop > len) { const u = Math.min(1, (stop - len) / d); pos = [lerp(ax, bx, u), lerp(ay, by, u)]; } len += d; }); return pos; };
      const S = [176, 254], p = walk([S, [130, 162]], ramp(s, 0.4, 3)); light(...p, 7, HOT, 1 - ramp(s, 2.7, 3.2)); { const q = ramp(s, 2.8, 3.3); for (const [a, b] of [[-9, 6], [2, 11], [8, -4], [-3, -9]]) { ell(X + a, Y + b, 1.6, 1.6); fill(`rgba(${HOT},${0.8 * q})`); } } man(...walk([S, [262, 240], [302, 200], [302, 92], [240, 80]], ramp(s, 0.4, 5.8)), 7);
    },
    // 问话飞上去，进了云里，没有回音
    ask({ s, now, half }) {
      field(196, half); const shut = ramp(s, 0.6, 5.4); for (const [n, [x, y, o]] of ASKERS.entries()) { if (Math.abs(x - 200) > half + 20) continue; gaze(x, y, -Math.PI / 2, 60, 0.5); for (let m = 0; m < 2; m++) { if (m && s > 5 && n % 2) continue; const u = (now * 0.16 + o + m / 2) % 1; bead(x + Math.sin(u * 5 + n) * 7, lerp(y - 12, 92, u), 3.4, Math.min(1, u * 8) * (1 - ramp(u, 0.74, 0.98))); } man(x, y, 5.6); }
      g.save(); g.translate(0, 84); K.clouds(1, 150 * (1 - shut)); g.restore();
    },
    // 竹简摊开，从这头走到那头，还是空的；笔放下了
    blank({ s, now }) {
      sky(); g.fillStyle = '#1c2345'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, PALE, 0.7, 1.3); const go = ramp(s, 0.6, 5), back = ramp(s, 5.2, 6.8); desk(200, 190, 336, 34);
      const N = Math.floor((330 - lerp(300, 62, go)) / 9), end = 326 - N * 9, rr = lerp(17, 4, go); for (let n = 0; n < N; n++) box(318 - n * 9, 130 + (n % 2), 7.6, 56, '#a08c58', WARM, 0.95, 1); for (const y of [146, 169]) seg(328, y, end, y, '120,60,50', 1, 1.7); for (let n = 4; n > 0; n--) { ell(end - 4, 158, (rr * n) / 4, 22 + (rr * n) / 5); fill('#7a6a42'); ink(WARM, 0.95, 1); }
      K.lamp(350, 180, 1, now, 1); const x = lerp(lerp(310, 82, go), 196, back), y = lerp(112, 102, back);
      fade(1 - back, () => at(x - 3, y + 6, 0.3 + 0.16 * Math.sin(now * 2), () => { seg(0, 0, 0, 22, STRAW, 1, 2.6); shape([[-2.4, 21], [2.4, 21], [0, 31]], '#141a30', PALE, 1, 0.9); })); fade(back, () => { seg(40, 183, 66, 186, STRAW, 1, 2.8); shape([[66, 184], [75, 187], [66, 188.6]], '#141a30', PALE, 1, 0.9); });
      gaze(x, y, Math.PI / 2, 46, 0.7, GOLD, 0.5); sage(x, y, 9, now); [[84, 252], [126, 264], [172, 254], [222, 264], [272, 254], [318, 264]].forEach(([u, v]) => { gaze(u, v, -Math.PI / 2, 44, 0.45); man(u, v, 5.6); });
    },
    // 用棒子砸不开的冰，太阳一出来就化了
    thaw({ s, now, half }) {
      const up = ramp(s, 2.6, 6), melt = ramp(s, 3.8, 7.2), hit = 1 - ramp(s, 2.6, 3.6); sky(1 - up * 0.8); daylight(0.75 * up); sun(292, lerp(182, 84, up), 19, ramp(s, 2.6, 3.4)); hills(166, L, R, 0.95); ground(166); for (const [x, z] of [[-280, 0.9], [-120, 0.8], [470, 0.8], [640, 0.9]]) bush(x, 176, z); calm(176, now * 3.2, half); if (melt > 0.05) for (let n = 0; n < 16; n++) { const x = L + ((n * 83 + now * 46) % (R - L)), y = 184 + ((n * 0.618) % 1) * 54; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 16, y - 4, x + 34, y); ink(LAMP, 0.9 * melt, 1.6); }
      if (melt < 0.6) iceTop(177, 243, 1 - melt / 0.6);
      if (melt > 0.02 && melt < 0.99) for (const [x, y, pts, o] of FLOES) { const z = cl(1.25 - melt * 1.25 - o * 0.25 * melt); if (z < 0.05 || Math.abs(x - 200) > half + 60) continue; path(pts.map(([a, b]) => [x + a * z + melt * 46, y + b * z])); g.closePath(); fill(`rgba(150,178,214,${cl(melt * 6)})`); ink('236,244,255', cl(melt * 6), 1.3); }
      g.fillStyle = '#131c37'; g.fillRect(L, 242, R - L, 500); seg(L, 242, R, 242, PALE, 0.9, 1.6); tufts(254, 292, half);
      const sw = (0.5 + 0.5 * Math.sin(now * 6)) * hit, x = lerp(118, 176, ramp(s, 0.2, 2.4)); if (melt < 0.3) for (let n = 0; n < 4; n++) for (const d of [-1, 0, 1]) seg(144 + n * 19, 230 - (n % 2) * 9, 144 + n * 19 + d * 8, 224 - (n % 2) * 9 + Math.abs(d) * 4, '255,255,255', 0.95 * ramp(s, 0.3 + n * 0.5, 0.5 + n * 0.5), 1.8);
      at(lerp(x + 4, 214, 1 - hit), lerp(248, 262, 1 - hit), lerp(-0.75, 0.95, sw) * hit + 1.5 * (1 - hit), () => { seg(0, 0, 0, -40, CLAY, 1, 3.6); g.beginPath(); g.roundRect(-13, -50, 27, 15, 5); fill('#5a6078'); ink(PALE, 1, 1.6); seg(-6, -46, 5, -45, PALE, 0.5, 1); }); if (hit > 0.5) for (let n = 0; n < 6; n++) { const u = (now * 0.955 + 0.75) % 1, t = -2.7 + n * 0.42; if (u < 0.5) { ell(x + 42 + Math.cos(t) * (6 + u * 46), 224 + Math.sin(t) * (5 + u * 40) + u * u * 50, 2.4, 1.8); fill(`rgba(255,255,255,${1 - u * 2})`); } } light(x, 252, 8, RED, 1);
    },
    // 种子一颗一颗种下去，天不说话，苗都长出来
    sow({ s, now, half }) {
      sky(); K.moon(312, 44, 1); hills(196, L, R, 0.7); soil(196, half); const go = ramp(s, 0.2, 4.2); for (let n = -14; n < 24; n++) { const near = n >= 0 && n < 9, x = 46 + n * 38.5, d = near ? 0.2 + (n / 9) * 3.8 : 0, sown = near ? ramp(s, d, d + 0.6) : 1, h = near ? ramp(s, 3.4 + n * 0.22, 5.6 + n * 0.22) : 0.85; if (Math.abs(x - 200) > half + 20) continue; const y = lerp(176, 222, sown); if (sown > 0.02) { haze(x, y, 15, 0.5 * sown); ell(x, y, 4, 5.4, 0.3); fill(`rgba(${WARM},${sown})`); ink(CLAY, sown, 1); } if (h > 0.02) { for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y + 4); g.quadraticCurveTo(x + e * 5, y + 10, x + e * 9, y + 4 + 16 * h); ink(STRAW, 0.8 * h, 1); } const T = 196 - 34 * h; g.beginPath(); g.moveTo(x, y - 4); g.quadraticCurveTo(x - 2, 200, x + Math.sin(now * 1.3 + n) * 1.5, T); ink(LEAF, 1, 2.6); if (h > 0.35) for (const e of [-1, 1]) at(x, T + 2, e * (0.95 - 0.1 * Math.sin(now * 1.2 + n)), () => { ell(0, -10 * h, 4.6 * h, 11 * h); fill('#4f8f76'); ink(LEAF, 1, 1.2); }); } }
      const x = lerp(30, 372, go); if (go < 1) for (let n = 0; n < 3; n++) { const u = (now * 1.6 + n / 3) % 1; ell(x - 8 - u * 4, 182 + u * 16, 1.8, 2.4); fill(`rgba(${WARM},${1 - u})`); } gaze(x, 182, lerp(Math.PI * 0.6, -Math.PI * 0.62, ramp(s, 4.6, 5.8)), 46, 0.7); man(x, 182, 7);
    },
    // 没有人叫，大雁自己回来，花自己开
    geese({ s, now, half }) {
      sky(0.9); daylight(0.28); hills(158, L, R, 1); calm(158, now, half); for (const [x, d] of [[-70, 0], [-160, 1], [-270, 2], [470, 3], [560, 1], [680, 2]]) goose(x, 186 + d * 8, 0.95, now);
      GEESE.forEach(([x, y, d], n) => { const u = ramp(s, 0.4 + d * 3, 4.8 + d * 4), row = Math.ceil(n / 2), e = n % 2 ? 1 : -1, X = lerp(190 + row * 52, x, u), Y = lerp(66 + e * row * 24, y, u * u); if (u < 0.985) bird(X, Y, 0.8, now * 7 + n, -1); else goose(x, y, 1.1, now); if (u > 0.96) { const v = ramp(s, 4.6 + d * 4, 6.1 + d * 4); ell(x, y + 2, 12 + v * 26, 3 + v * 7); ink(LAMP, 0.8 * (1 - v), 1.4); } });
      const shore = []; for (let x = L; x <= R; x += 20) shore.push([x, 228 + Math.sin(x * 0.02) * 5]); path([...shore, [R, 700], [L, 700]]); g.closePath(); fill('#17263f'); path(shore); ink(LEAF, 0.9, 1.5);
      for (const [x, y, o] of FLOWERS) { if (Math.abs(x - 200) > half + 12) continue; const b = ramp(s, 1.6 + o * 3.4, 3.6 + o * 3.4), w = Math.sin(now * 1.2 + x) * 1.5; g.beginPath(); g.moveTo(x, y + 12); g.quadraticCurveTo(x, y + 4, x + w, y); ink(LEAF, 0.95, 1.3); if (b < 0.1) { ell(x + w, y, 1.8, 2.8); fill(`rgb(${LEAF})`); } else { for (let m = 0; m < 5; m++) { const t = (m / 5) * TAU + o * 6; ell(x + w + Math.cos(t) * 3.7 * b, y + Math.sin(t) * 3.4 * b, 2.9 * b, 2.3 * b, t); fill(o > 0.5 ? '#eab0bc' : '#f0e2b8'); } ell(x + w, y, 1.6, 1.6); fill('#d8904a'); } }
    },
    // 星星慢慢转；同一棵树的四季，从左到右
    seasons({ s, now, half }) {
      const q = g.createLinearGradient(0, -100, 0, 250); q.addColorStop(0, '#070c1c'); q.addColorStop(1, '#1c2c50'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); const turn = 0.05 * s + now * 0.012; for (const [r, t, z] of WHEEL) { const a = t + turn; g.beginPath(); g.arc(200, 46, r, a - 0.06 - 0.055 * s, a); ink(LAMP, 0.34 * z, 0.9); ell(200 + Math.cos(a) * r, 46 + Math.sin(a) * r, z, z); fill(`rgba(${LAMP},0.95)`); }
      hills(208, L, R, 0.8); ground(208); tufts(222, 290, half); for (const x of [-60, -190, -310, 460, 590, 710]) bush(x, 236, 0.9);
      const X = (n) => 56 + n * 96; haze(lerp(X(0), X(3), ramp(s, 0.6, 6.4)), 196, 70, 0.3, GOLD, 1.1); [[{ grow: 0.42 * ramp(s, 0.2, 1.6), c: '190,226,150' }, 0], [{ grow: ramp(s, 1.6, 3.4) }, 1.5], [{ c: mix(LEAF, '232,176,84', ramp(s, 3.8, 5.2)) }, 3.4], [{ c: '214,150,84', fall: ramp(s, 5.4, 8) }, 5]].forEach(([o, b], n) => { const a = n ? ramp(s, b, b + 0.7) : 1; fade(a, () => shade(X(n), 244, 34, 4)); yearTree(X(n), 242, 0.94, now, { ...o, a }); });
    },
    // 金色的网盖住整片天，橙色的人跑到哪里，哪里就亮
    net({ s, now, half }) {
      field(206, half); for (const [x, y, z] of [[70, 212, 0.62], [128, 208, 0.5], [262, 210, 0.56], [-90, 214, 0.9], [-240, 212, 0.8], [520, 214, 0.9], [680, 212, 0.8]]) house(x, y, z);
      const run = ramp(s, 1, 7), x = lerp(48, 352, run), y = 240 - Math.abs(Math.sin(now * 7)) * 4 * (run > 0 && run < 1 ? 1 : 0), D = 74, H = 52, on = ramp(s, 0, 1.4), sw = (X, Y) => Math.sin(X * 0.02 + Y * 0.03 + now * 0.7) * 2, pt = (i, j) => { const X = L - 60 + i * D + (j % 2 ? D / 2 : 0), Y = -152 + j * H; return [X + sw(X, Y), Y + sw(Y, X)]; };
      for (let j = 0; j < 8; j++) for (let i = 0; i < 19; i++) { const [ax, ay] = pt(i, j); if (Math.abs(ax - 200) > half + D) continue; if (j < 7) for (const e of [0, 1]) { const [bx, by] = pt(i + (j % 2 ? e : e - 1), j + 1), near = cl(1 - Math.hypot(((ax + bx) / 2 - x) / 74, ((ay + by) / 2 - 178) / 74)) * on; seg(ax, ay, bx, by, mix(GOLD, WARM, near), (0.62 + 0.38 * near) * on, 1.3 + 2.2 * near); } const near = cl(1 - Math.hypot((ax - x) / 80, (ay - 178) / 84)) * on; haze(ax, ay, 30, 0.8 * near); ell(ax, ay, 2.4 + 1.8 * near, 2.4 + 1.8 * near); fill(`rgba(${WARM},${on})`); if (j === 7) seg(ax, ay, ax, 226, GOLD, 0.6 * on, 1.2); }
      haze(x, 226, 70, 0.55 * on * ramp(s, 1, 2)); tread(48, 240, 352, 240, run); gaze(x, y, -0.5 + Math.sin(now * 2) * 0.3, 40, 0.8, HOT); light(x, y, 7.5, HOT, 1); for (const [u, v] of [[94, 226], [150, 224], [286, 224], [232, 222]]) man(u, v, 4.6);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
