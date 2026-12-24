// 《启示录》第 10 章的画面：大有力量的天使，一根火柱落在海上，一根落在地上；七个雷；不再耽延；约翰把小书卷吃下去，先甜后苦。
// 光色照第 1 章开头那张表。这位天使只画光、云、虹、两根火柱，不拼成人形；小书卷是蒲草纸，没有木轴（第 8 章 papyrus）。
// 左边是海、右边是地（天使面对我们，他的右边在画面左边）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD } from './luke-1.js';
import { ANGEL, FIRE, LEAF, NATIONS, PURPLE, RND, SEER, WARM } from './revelation-1.js';
import { WORM, trumpets } from './revelation-8.js';

export const BEATS = [
  { at: '从天上降下来', set: 'giant', dur: 7.5, p: { down: 1 } },
  { at: '两脚像火柱', set: 'giant', dur: 7, p: { down: 1, fire: 1 } },
  { at: '把右脚踏在海上', set: 'giant', dur: 7.5, p: { down: 1, fire: 1, step: 1 } },
  { at: '七个雷就各自发出声音说话', set: 'thunder', dur: 8, p: {} },
  { at: '我正要写下来', set: 'pen', dur: 6.5, p: {} },
  { at: '你要封起来', set: 'sealed', dur: 7.5, p: {} },
  { at: '向天举起右手', set: 'oath', dur: 7, p: {} },
  { at: '创造了天和天上的一切', set: 'made', dur: 8, p: {} },
  { at: '不再耽延了', set: 'delay', dur: 7, p: {} },
  { at: '上帝的奥秘就成就了', set: 'mystery', dur: 8, p: {} },
  { at: '那个从天上来的声音又对我说话', set: 'go', dur: 7, p: { call: 1 } },
  { at: '我就走到天使那里', set: 'go', dur: 7.5, p: { call: 0, walk: 1 } },
  { at: '拿去，把它吃下去', set: 'taste', dur: 7.5, p: {} },
  { at: '把它吃了下去', set: 'eat', dur: 7, p: { sweet: 1 } },
  { at: '我的肚子就发苦了', set: 'eat', dur: 7, p: { sweet: 0.15, bitter: 1 } },
  { at: '再一次指着许多民', set: 'again', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { giant: { down: 0, fire: 0, step: 0 }, go: { call: 0, walk: 0 }, eat: { sweet: 0, bitter: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K, V = trumpets(K);
  const { G, angel, bolt, box, cloud, fade, fields, flame, god, haze, homes, john, papyrus, poly, shape, shofar, bell, smoke, sound, star, words } = V;
  const IRIS = ['214,84,92', '240,146,84', '250,212,110', '120,204,146', '96,164,236', '156,124,224'];
  /** 虹：六色，两头化开 */
  const iris = (x, y, r, a = 1) => { if (a <= 0.01) return; IRIS.forEach((c, n) => { const q = g.createLinearGradient(0, y - r * 0.2, 0, y + r * 0.5); q.addColorStop(0, `rgba(${c},${0.85 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.beginPath(); g.arc(x, y, r - n * r * 0.034, Math.PI * 0.9, Math.PI * 2.1); g.strokeStyle = q; g.lineWidth = r * 0.038; g.lineCap = 'butt'; g.stroke(); }); };
  /** 火柱：底在 (x, y)，高 h；一层层往上的火 */
  const pillar = (x, y, h, w, now, a = 1) => fade(a, () => { if (h < 4) return; haze(x, y - h / 2, w * 4, h * 0.8, 1.1, FIRE); const q = g.createLinearGradient(x - w, 0, x + w, 0); for (const [t, c] of [[0, 'rgba(214,84,40,0)'], [0.25, 'rgba(232,110,50,0.9)'], [0.5, 'rgba(255,236,176,1)'], [0.75, 'rgba(232,110,50,0.9)'], [1, 'rgba(214,84,40,0)']]) q.addColorStop(t, c); g.fillStyle = q; g.fillRect(x - w, y - h, w * 2, h); const N = Math.ceil(h / 13); for (let n = 0; n < N; n++) for (const e of [-1, 1]) flame(x + e * w * (0.36 + 0.2 * Math.sin(n * 2.3)), y - h + ((n * 13 - now * 16 + 1300) % (N * 13)) * (h / (N * 13)) + 10, w * 0.42, 34, now, 0.8, n * 1.7 + e); });
  /** 那位天使：云上一团像太阳的光，头上有虹；两根火柱从云里下来，踩在 (l, ly)、(r, ry) */
  const mighty = (now, { y = 92, x = 200, k = 1, fire = 1, l = [112, 236], r = [290, 214], scroll = 1, a = 1 } = {}) => fade(a, () => {
    iris(x, y - 6 * k, 96 * k, 1); haze(x, y, 250 * k, 190 * k, 1, GOLD); if (fire > 0.01) for (const [p, q] of [l, r]) { const top = y + 34 * k; pillar(p, lerp(top, q, fire), (q - top) * fire, 13 * k, now); haze(p, q, 60, 26, 1.2 * cl(fire * 3 - 2), '255,220,160'); }
    for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU + now * 0.03, q = (n % 2 ? 66 : 84) * k; poly([[x + Math.cos(t - 0.035) * 30 * k, y + Math.sin(t - 0.035) * 30 * k], [x + Math.cos(t) * q, y + Math.sin(t) * q], [x + Math.cos(t + 0.035) * 30 * k, y + Math.sin(t + 0.035) * 30 * k]], 'rgba(255,226,150,0.6)'); } haze(x, y, 84 * k, 80 * k, 1.9, '255,238,190'); haze(x, y, 50 * k, 48 * k, 2, '255,252,238');
    for (let n = 0; n < 9; n++) cloud(x + (n - 4) * 27 * k, y + (52 - Math.abs(n - 4) * 2 + (n % 2) * 6) * k, 44 * k, n + 2, 1, ANGEL); if (scroll) papyrus(x + 92 * k, y + 44 * k, 0.46 * k, { open: 1, glow: 1.4 }); });
  /** 海在左、地在右 */
  const coast = (now, { lit = 1, day = 0.9 } = {}) => { sky(day); hills(196, L, R, 0.8); water(0, 6, 0.1, 196); const C = [[214, 700], [206, 262], [186, 246, 214, 236], [240, 226, 226, 214], [216, 204, 244, 200], [420, 188, 620, 200], [840, 196], [840, 700]]; shape(C); g.closePath(); fill('#26303c'); ink(STONE, 0.95, 1.6); for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 80], x = 250 + u * 540, y = 212 + v * 72; if (n % 3) for (const d of [-1, 0, 1]) seg(x, y, x + d * 3, y - 7, LEAF, 0.8, 1.1); else { shape([[x, y], [x + 5, y - 5 - w * 3, x + 13, y + 1]]); ink(STONE, 0.5, 1); } } if (lit) { homes(344, 226, 0.62, now, 1); homes(500, 230, 0.7, now, 1, 2); } shape([[206, 262], [186, 246, 214, 236], [240, 226, 226, 214]]); g.save(); g.translate(-5 + Math.sin(now) * 1.5, 1); ink(LAMP, 0.6, 1.6); g.restore(); };
  const stage = (now, o = {}) => { coast(now, o); mighty(now, o.m); };
  /** 一块蜂巢 */
  const comb = (x, y, k, now) => at(x, y, -0.12, () => { g.scale(k, k); haze(0, 0, 80, 60, 1, GOLD); const W = 7.2, H = 12.5; for (let r = -2; r <= 2; r++) for (let n = -3; n <= 3; n++) { const X = n * H + (r & 1 ? H / 2 : 0), Y = r * W * 1.5; if ((X / 41) ** 2 + (Y / 27) ** 2 > 1.05) continue; g.beginPath(); for (let q = 0; q < 6; q++) g.lineTo(X + Math.cos((q / 6) * TAU + 0.5236) * W, Y + Math.sin((q / 6) * TAU + 0.5236) * W); g.closePath(); fill((n * 3 + r * 5) % 4 ? '#f2ae38' : '#ffd878'); ink('122,74,20', 1, 2.6); ink('255,232,170', 0.9, 0.9); ell(X - 1.6, Y - 2, 2.2, 1.3); fill('rgba(255,250,224,0.85)'); } for (const [X, l, t] of [[-16, 26, 0], [8, 34, 1.6], [22, 22, 3]]) { const q = l * (0.75 + 0.25 * Math.sin(now * 0.8 + t)); shape([[X - 3, 16], [X - 2, 20 + q * 0.7, X - 3.4, 18 + q], [X, 24 + q, X + 3.4, 18 + q], [X + 2, 20 + q * 0.7, X + 3, 16]]); g.closePath(); fill('#ffc85a'); ink('255,244,206', 1, 1); } });
  /** 一把苦艾 */
  const sprig = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); haze(0, -30, 60, 56, 1, WORM); for (let n = -3; n <= 3; n++) { const P = (t) => [n * 11 * t + Math.sin(now + n) * 2 * t * t, -62 * t + Math.abs(n) * 7 * t * t]; path([0, 0.25, 0.5, 0.75, 1].map(P)); ink('124,140,112', 1, 2); for (let m = 2; m < 9; m++) { const [X, Y] = P(m / 8.6), e = m % 2 ? 1 : -1, l = 14 - m; seg(X, Y, X + e * l, Y - l * 0.35, '176,200,168', 1, 1.8); seg(X + e * l * 0.6, Y - l * 0.2, X + e * l * 0.9, Y - l * 0.8, '176,200,168', 1, 1.5); if (m > 5) { ell(X - e * 3.5, Y + 2, 2, 2); fill('#d8c868'); } } } });
  return {
    giant({ s, now, p, B }) {
      const d = p.down, f = p.fire, t = p.step; coast(now); const y = lerp(-70, 92, d), lift = (1 - t) * f; mighty(now, { y, fire: f * lerp(0.62, 1, t), scroll: t > 0.02 ? 1 : 0 }); if (t > 0.6) { const q = (t - 0.6) * 2.5; for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 40], w = (now * 0.5 + v) % 1; ell(112 + (u - 0.5) * 100 * (0.4 + w), 238 - Math.sin(Math.PI * w) * 26, 1.9, 1.9); fill(`rgba(236,244,255,${q * (1 - w)})`); } smoke(112, 232, 60, now, 0.6 * q, { w: 14, n: 10 }); } john(368, 268, now, 1, 6.5); if (d < 0.98 && !B.p.fire) for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 5]; ell(200 + (u - 0.5) * 120, y - 30 - v * 110, 1.6, 1.6); fill(`rgba(${WARM},${0.8 * (1 - d)})`); } void s; void lift;
    },
    thunder({ s, now }) {
      // 他一喊，七团云各自打一道雷：一道接一道
      coast(now, { day: 0.5 }); const C = [[24, 74], [66, 34], [118, 8], [200, -8], [282, 8], [334, 34], [376, 74]]; mighty(now, { y: 118, k: 0.72, l: [140, 238], r: [262, 216] }); sound(200, 118, -Math.PI / 2, now, ramp(s, 0, 1), { reach: 150, wide: 3.4, n: 110, c: '255,214,140' }); C.forEach(([x, y], n) => { const q = ramp(s, 1 + n * 0.8, 1.7 + n * 0.8), e = x < 200 ? 1 : -1; for (let m = 0; m < 2; m++) cloud(x + (m - 0.5) * 34, y + m * 3, 40, n + m * 7, 1, q > 0.3 ? '255,244,214' : LAMP, '44,54,92'); haze(x, y + 8, 60, 44, 0.9 * q, LAMP); bolt(x + e * 4, y + 12, 1.57 - e * 0.12, 82 + (n % 3) * 12, 2.6, n * 5 + 3, q * (0.8 + 0.2 * Math.sin(now * 1.3 + n))); }); john(368, 268, now, 1, 6.5);
    },
    pen({ s, now }) {
      // 约翰面前一张空白的纸，芦苇笔蘸了墨，笔尖刚要落下
      sky(0.7); for (let n = 0; n < 7; n++) { const x = 44 + n * 52, y = 26 + (n % 2) * 14; for (const m of [0, 1]) cloud(x + m * 20 - 10, y, 34, n + m * 5, 0.9, LAMP, '44,54,92'); words(x, y + 14, 186, 130, 1, now + n * 0.5, [WARM, LAMP][n % 2], { bend: 0, n: 7, sp: 0.2, r: 1.9 }); } g.fillStyle = '#33304a'; g.fillRect(L, 142, R - L, 700); seg(L, 142, R, 142, STONE, 0.95, 1.5); for (let n = 0; n < 50; n++) { const [u, v, w] = RND[n + 40], x = L + u * (R - L), y = 152 + v * 130; shape([[x, y], [x + 12, y - 4 * w, x + 20 + w * 16, y + 3]]); ink(STONE, 0.28, 1); } papyrus(176, 216, 2.05, { open: 1, done: 0 });
      const k = ramp(s, 0.6, 4), X = lerp(312, 118, k), Y = lerp(214, 178, k) - Math.sin(Math.PI * k) * 40; poly([[X, Y], [X + 4, Y - 9], [X + 56, Y - 62], [X + 62, Y - 57], [X + 9, Y - 3]], '#d8b878', '92,64,36', 1, 1.3); poly([[X, Y], [X + 4, Y - 9], [X + 9, Y - 3]], '#2a1a14'); poly([[300, 252], [296, 226, 304, 222], [330, 222], [338, 226, 334, 252], [317, 257, 300, 252]], '#8a5a3a', '255,220,180', 1, 1.4); ell(317, 222, 13, 3.6); fill('#0d0a10'); ink('255,220,180', 1, 1.1); john(X + 84, Y - 44, now, 1, 9);
    },
    sealed({ s, now }) {
      // 七个雷的光收进一卷小书里，合起来，捆上，封住；笔搁下，纸还是空白的
      sky(0.8); god(200, -20, 210, now, ramp(s, 0, 1.4)); const k = ramp(s, 1, 4), c = ramp(s, 3.6, 5), z = ramp(s, 5, 6.2); g.fillStyle = '#33304a'; g.fillRect(L, 206, R - L, 700); seg(L, 206, R, 206, STONE, 0.95, 1.5); for (let n = 0; n < 7; n++) { const t = ease(k * 1.5 - n * 0.08), a = (n / 7) * TAU + now * 0.1, x = lerp(200 + (n - 3) * 58, 200, t), y = lerp(46 + Math.abs(n - 3) * 14, 132, t); void a; if (t < 0.99) { haze(x, y, 44, 40, 1.4 * (1 - t * 0.5), LAMP); bolt(x - 5, y - 18, 1.5, 44 * (1 - t * 0.6), 2, n * 7 + 1, 1); } } papyrus(200, 128, 1.55, { open: 1 - 0.99 * c, done: 0, glow: 0.8 + k * (1 - z * 0.6) }); if (z > 0) at(200, 128, 0, () => { g.scale(1.55, 1.55); for (const e of [-10, 10]) seg(-11, e, 11, e, '90,50,36', z, 2.4); ell(0, 0, 7 * z, 5.4 * z); fill('#b4483a'); ink('255,206,170', z, 1.2); }); papyrus(104, 262, 0.95, { open: 1, done: 0, glow: 0.3 }); at(232, 262, 0.1, () => { poly([[0, 0], [8, -4], [70, -4], [70, 3], [8, 3]], '#d8b878', '92,64,36', 1, 1.2); poly([[0, 0], [8, -4], [8, 3]], '#2a1a14'); }); john(332, 246, now, 1, 8);
    },
    oath({ s, now }) {
      // 一道光从云里直升到天顶，碰到上头没有边的光
      coast(now); const k = ramp(s, 0.6, 4); god(200, -30, 190 + 40 * k, now, 0.5 + 0.5 * k); const T = lerp(130, -30, k), q = g.createLinearGradient(148, 0, 176, 0); for (const [t, c] of [[0, 'rgba(255,226,150,0)'], [0.5, 'rgba(255,248,220,0.95)'], [1, 'rgba(255,226,150,0)']]) q.addColorStop(t, c); g.fillStyle = q; g.fillRect(146, T, 32, 196 - T); haze(162, T, 60, 60, 1.6, BRIGHTER); mighty(now, { y: 158, k: 0.66, l: [146, 246], r: [258, 222] }); for (let n = 0; n < 26; n++) { const [u, , w] = RND[n + 5], t = (now * 0.3 + w) % 1, y = lerp(146, -40, t); if (y < T) continue; ell(162 + (u - 0.5) * 34, y, 1.8, 1.8); fill(`rgba(255,240,196,${Math.sin(Math.PI * t)})`); } john(368, 268, now, 1, 6.5);
    },
    made({ s, now }) {
      // 天和天上的、地和地上的、海和海里的，一样一样亮出来
      const a = ramp(s, 0.2, 2.2), b = ramp(s, 2, 4.4), c = ramp(s, 4.2, 6.4); coast(now, { lit: 0 }); god(200, 0, 200, now, 0.9); G.sun(52, 60, 15, now, a); moon(344, 58, a); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 70], x = 96 + u * 210, y = 18 + v * 100; star(x, y, 3.4, now, cl(a * 2 - n / 12)); } for (const [x, y, z] of [[96, 132, 0.9], [142, 118, 0.7], [276, 126, 0.85], [320, 144, 0.65]]) G.bird(x + Math.sin(now * 0.5 + x) * 8, y, z * a, now * 5 + x);
      [['fruit', 256, 240, 1.2], ['palm', 306, 232, 1.2], ['round', 366, 236, 1.2], ['wheat', 238, 274, 1.2], ['flower', 300, 280, 1.3], ['round', 460, 236, 1.3], ['fruit', 540, 240, 1.3]].forEach(([q, x, y, z], n) => G.plant(q, x, y, z * cl(b * 2 - n * 0.12), now, n)); fade(cl(b * 2 - 1), () => { G.deer(344, 278, 0.66, 0); G.sheep(270, 282, 0.66, 0); G.lion(500, 280, 0.6, now); }); fade(c, () => { G.fish(64 + Math.sin(now * 0.6) * 8, 250, 1, now); G.fish(134 - Math.sin(now * 0.5) * 8, 274, 0.78, now + 2); G.fish(24, 280, 0.7, now + 4); G.fish(-70, 262, 1, now + 1); G.jelly(172, 236, 0.6, now); });
    },
    delay({ s, now }) {
      // 前六支号角放低了；第七支一直等着，这时候举到最高
      const k = ramp(s, 1, 5); sky(0.8); V.rank(now, -1, 0, 0); for (let n = 0; n < 6; n++) { const e = n < 3 ? -1 : 1, x = 200 + e * (62 + (n % 3) * 50), y = 96 + (n % 3) * 34; angel(x, y, now + n, 0.42, 0.34); shofar(x - 16, y + 30, 0.42, { rot: 0.75, a: 0.6, glow: 0.2 }); } for (let n = 0; n < 11; n++) cloud(200 + (n - 5) * 80, 266 - (n % 3) * 9, 66, n, 1, ANGEL); haze(200, 120, 220, 170, 1.2 * k, WARM); angel(200, lerp(120, 78, k), now, 0.6 + 0.4 * k, lerp(0.7, 1.05, k)); shofar(lerp(166, 134, k), lerp(226, 172, k), lerp(0.9, 1.75, k), { rot: lerp(0.8, -0.05, k), glow: 0.5 + k });
    },
    mystery({ s, now }) {
      // 第七支响了；封着的一卷打开，里面的光照到先知们从前写下的那些纸上
      sky(0.8); const k = ramp(s, 1.6, 5); god(200, 30, 150 + 120 * k, now, 0.4 + 0.6 * k); angel(56, 44, now, 1, 0.7); shofar(28, 92, 0.95, { rot: 0.1, glow: 1 }); const [bx, by] = bell(28, 92, 0.95, 0.1); sound(bx, by, 0, now, ramp(s, 0, 1.2), { reach: 120, wide: 0.9, n: 60 }); papyrus(228, 98, 1.45, { open: lerp(0, 1, k), done: 1, seals: k < 0.12 ? 7 : 0, glow: 1 + k }); hills(196, L, R, 0.6); g.fillStyle = '#26283e'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, STONE, 0.9, 1.4); [[36, 246], [104, 262], [172, 244], [240, 264], [308, 246], [376, 262], [-50, 254], [462, 254]].forEach(([x, y], n) => { const q = ramp(s, 3 + n * 0.3, 4.8 + n * 0.3); haze(x, y, 50, 36, 1.3 * q, WARM); papyrus(x, y, 0.42, { open: 1, glow: 0.3 + q }); light(x + (n % 2 ? 30 : -30), y - 10, 5.4, ELD, 0.55 + 0.45 * q); words(228, 120, x, y - 8, q, now + n, WARM, { bend: 10, n: 6 }); });
    },
    go({ s, now, p, B }) {
      const w = p.walk; const cc = Math.max(w, p.call); V.cam(cc, lerp(312, 288, w), lerp(212, 166, w), lerp(1.7, 1.75, w), () => { stage(now, { lit: 0, m: { y: 88, k: 0.9, l: [112, 238], r: [272, 216] } }); const X = lerp(374, 306, w); if (p.call > 0.02) { for (let n = 0; n < 60; n++) { const [u, v, z] = RND[n + 20], t = (now * 0.28 + u) % 1; ell(lerp(352, 374, t) + (z - 0.5) * (24 + 60 * (1 - t)), lerp(-60, 264, t), 1.9, 1.9); fill(`rgba(${WARM},${p.call * Math.sin(Math.PI * t)})`); } haze(374, 262, 70, 56, 1.2 * p.call, WARM); } if (w > 0.02) for (let n = 0; n < 12; n++) { const t = n / 12; if (t > w) break; ell(lerp(374, 306, t) + (n % 2 ? 3 : -3), Math.max(216, lerp(276, 166, t)) + 6, 2.4, 1.5); fill(`rgba(${SEER},0.75)`); } john(X, lerp(270, 206, w), now, 1, 7.5); if (w > 0.7) words(X, lerp(270, 206, w) - 8, 290, 134, (w - 0.7) * 3.3, now, SEER, { bend: -6, n: 8 }); }); void s; void B;
    },
    taste({ s, now }) {
      // 书卷在中间；一边是蜂巢，一边是苦艾
      sky(0.8); haze(200, 70, 260, 150, 1, WARM); const a = ramp(s, 1.4, 3.2), b = ramp(s, 3.4, 5.2); g.fillStyle = '#33304a'; g.fillRect(L, 232, R - L, 700); seg(L, 232, R, 232, STONE, 0.95, 1.5); papyrus(200, lerp(20, 104, ramp(s, 0, 1.6)), 1.35, { open: 1, glow: 1.4 }); fade(a, () => { comb(92, 192, 1.35, now); }); fade(b, () => sprig(308, 236, 1.5, now)); words(170, 134, 104, 170, a, now, '255,204,96', { bend: -10, n: 10, r: 2.2 }); words(232, 134, 300, 164, b, now, WORM, { bend: -10, n: 10, r: 2.2 }); john(200, 214, now, 1, 9);
    },
    eat({ s, now, p, B }) {
      // 纸一片片进到约翰的光里：先整个变成蜜色；再从底下泛出苦的青黑
      const a = p.sweet, b = p.bitter, first = !B.p.bitter, k = first ? ramp(s, 0.4, 4.6) : 1; sky(0.8 - 0.35 * b); haze(200, 160, 200, 150, 1.4 * a, '255,190,80'); haze(200, 180, 190, 140, 1.3 * b, '96,120,60'); hills(222, L, R, 0.5); g.fillStyle = '#2b2a42'; g.fillRect(L, 236, R - L, 500); seg(L, 236, R, 236, STONE, 0.9, 1.4); if (k < 1) { fade(1 - k * 1.1, () => papyrus(200, 48, 1.1, { open: 1, glow: 1 })); } for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 7], t = first ? cl(k * 1.7 - w * 0.7) : 1; if (t <= 0 || t >= 1) continue; at(lerp(150 + u * 100, 200, t), lerp(28 + v * 42, 150, t), n + t * 3, () => { box(-5, -3, 10, 6, '#dcc894', '120,90,50', 1 - t * 0.6, 0.8); seg(-3, 0, 3, 0, '88,60,36', 1, 0.9); }); }
      const r = 22; haze(200, 154, 110, 100, 1.2, first ? '255,204,110' : SEER); ell(200, 154, r, r); const q = g.createLinearGradient(0, 154 - r, 0, 154 + r); q.addColorStop(0, `rgb(${SEER})`); const mx = (c, d, t) => c.map((v, n) => Math.round(lerp(v, d[n], t))).join(','); const hue = [255, 168, 134], honey = [255, 206, 92], gall = [58, 74, 40]; q.addColorStop(0, `rgb(${mx(hue, honey, a)})`); q.addColorStop(0.5, `rgb(${mx(mx(hue, honey, a).split(',').map(Number), gall, b * 0.35)})`); q.addColorStop(1, `rgb(${mx(mx(hue, honey, a).split(',').map(Number), gall, b)})`); g.fillStyle = q; g.fill(); if (a > 0.3) for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 61], t = (now * 0.16 + w) % 1; ell(200 + (u - 0.5) * 170, lerp(214, 70, t), 2.2, 2.6); fill(`rgba(255,206,100,${a * Math.sin(Math.PI * t)})`); } if (b > 0.1) for (let n = 0; n < 34; n++) { const [u, , w] = RND[n + 161], t = (now * 0.14 + w) % 1; ell(200 + (u - 0.5) * 60 * (1 + t * 2), lerp(170, 232, t), 2.4, 2.4); fill(`rgba(120,140,70,${b * Math.sin(Math.PI * t)})`); }
      fade(a > b ? a : 0.3 * (1 - b), () => { comb(72, 224, 0.95, now); comb(334, 226, 0.8, now + 2); }); fade(b, () => { sprig(78, 246, 1.15, now); sprig(326, 246, 1.25, now + 1); sprig(130, 250, 0.7, now + 2); sprig(272, 250, 0.7, now + 3); });
    },
    again({ s, now }) {
      // 约翰站在中间说话，话传到各处的人、各处的城、戴金额带的王
      const k = ramp(s, 0.4, 5.6); sky(1); hills(120, L, R, 0.8); fields(now, 130, '#1c2440'); [[44, 162, 0.8], [130, 150, 0.6], [272, 150, 0.6], [360, 164, 0.8], [-80, 172, 0.9], [490, 172, 0.9]].forEach(([x, y, z], n) => { homes(x, y, z, now, 0.3 + 0.7 * k, n); G.plant('palm', x + 52 * z, y + 2, z, now, n); }); for (let m = 0; m < 6; m++) { const x = [30, 92, 58, 316, 372, 344][m], y = [204, 232, 268, 204, 236, 270][m], q = ramp(s, 1 + m * 0.6, 3 + m * 0.6); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + m * 9 + 20]; light(x + (u - 0.5) * 50, y + (v - 0.5) * 24, 4.2, NATIONS[m], 0.6 + 0.4 * q); } words(200, 218, x, y, q, now + m, SEER, { bend: -26, n: 10 }); } for (const [x, y, n] of [[136, 188, 0], [264, 188, 1], [-30, 210, 2], [440, 210, 3]]) { light(x, y, 6.4, PURPLE, 1); V.crown(x + 17, y + 8, 0.9); words(200, 214, x, y, ramp(s, 3 + n * 0.4, 5 + n * 0.4), now, SEER, { bend: -14, n: 7 }); } haze(200, 222, 80, 66, 1, '255,206,120'); john(200, 222, now, 1, 9.5);
    },
  };
};
const BRIGHTER = '255,250,230', ELD = '255,232,188';

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
