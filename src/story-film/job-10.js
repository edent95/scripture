// 《约伯记》第 10 章的画面：约伯直接对上帝说话。灰堆那一场只在开头；其余画他说的：泥罐、倒出来的奶和凝住的奶酪、织机、狮子、一批批的军队、一去不回的黑地方。
// 谁是哪种光见 job-kit.js：约伯 = 金，恶人与来攻打的 = 红，别的人 = 蓝白；上帝只是上面来的光。「皮肉筋骨织成」画织机上的布，不画人体。共用画法在 job-8.js 的 art()。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ELIPHAZ, HOLY, RED } from './job-kit.js';
import { CLAY, GREEN, RND, STRAW, art, mod } from './job-8.js';

export const BEATS = [
  { at: '我的心厌倦了活着', set: 'sit', dur: 6, p: {} },
  { at: '尽情倒出我的苦情', set: 'pour', dur: 7, p: {} },
  { at: '你为什么跟我打官司', set: 'tablet', dur: 7, p: {} },
  { at: '丢弃你亲手辛苦造成的', set: 'reject', dur: 8, p: {} },
  { at: '你的眼睛是肉眼吗', set: 'see', dur: 7.5, p: {} },
  { at: '搜寻我的罪过', set: 'search', dur: 8, p: { stay: 0 } },
  { at: '其实你知道我不是恶人', set: 'search', dur: 7, p: { stay: 1 } },
  { at: '你的双手塑造了我', set: 'clay', dur: 8, p: { form: 1 } },
  { at: '你又要叫我回到尘土里去吗', set: 'clay', dur: 7.5, p: { form: 1, dust: 1 } },
  { at: '像奶一样倒出来', set: 'milk', dur: 8, p: {} },
  { at: '用骨头和筋把我编织起来', set: 'loom', dur: 8, p: {} },
  { at: '你的看顾保住了我的气息', set: 'breath', dur: 7.5, p: {} },
  { at: '你就盯住我', set: 'watch', dur: 8, p: {} },
  { at: '也不能抬头', set: 'head', dur: 7.5, p: {} },
  { at: '你就像狮子一样追猎我', set: 'lion', dur: 7.5, p: {} },
  { at: '像军队一批接一批地攻打我', set: 'army', dur: 8, p: {} },
  { at: '你为什么让我从母胎里出来', set: 'born', dur: 7, p: { go: 0 } },
  { at: '一出母腹就被抬进坟墓', set: 'born', dur: 7.5, p: { go: 1 } },
  { at: '我的日子不是很少吗', set: 'oil', dur: 7.5, p: {} },
  { at: '一去不回的地方', set: 'away', dur: 8, p: {} },
  { at: '连光也像浓黑', set: 'dark', dur: 7.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), search: { stay: 0 }, clay: { form: 0, dust: 0 }, born: { go: 0 } };
const MILK = '244,238,222';

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { above, along, bez, below, body, circle, dim, field, glow, ground, heap, house, part, plain, rock, shape, soul, tent, tree, tuft } = art(K);
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  /** 一道窄光照在 (x, y)，从正上方的 (sx, -60) 来 */
  const beam = (sx, x, y, w, a) => { if (a <= 0.01) return; const q = g.createLinearGradient(sx, -80, x, y); q.addColorStop(0, `rgba(${HOLY},${0.55 * a})`); q.addColorStop(1, `rgba(${HOLY},${0.16 * a})`); path([[sx - 9, -420], [sx + 9, -420], [x + w, y], [x - w, y]]); g.closePath(); g.fillStyle = q; g.fill(); ell(x, y, w, w * 0.24); fill(`rgba(${HOLY},${0.26 * a})`); ink(HOLY, 0.8 * a, 1.2); };
  /** 泥罐的半边轮廓：v 从底 0 到口 1，返回半宽 */
  const pot = (v) => 13 + 27 * Math.sin(Math.PI * cl(v * 0.86 + 0.05)) ** 0.9 - (v > 0.84 ? (v - 0.84) * 40 : 0) + (v > 0.93 ? (v - 0.93) * 120 : 0);
  const potAt = (x, y, k, form = 1, c = '#7a5540') => at(x, y, 0, () => { g.scale(k, k); const H = lerp(20, 92, form), w = (v) => lerp(34 * Math.sqrt(Math.max(0.02, 1 - v * v * 0.94)), pot(v), form), P = (e) => Array.from({ length: 25 }, (_, n) => [e * w(n / 24), -H * n / 24]); path([...P(-1), ...P(1).reverse()]); g.closePath(); fill(c); ink(CLAY, 1, 1.5 / k); for (let n = 1; n < 8; n++) { const v = n / 8; g.beginPath(); g.ellipse(0, -H * v, w(v), 3, 0, 0.1, Math.PI - 0.1); ink(CLAY, 0.32, 0.9 / k); } if (form > 0.5) { ell(0, -H, w(1), 3.6); fill('#1c1218'); ink(CLAY, form, 1.3 / k); for (let n = -3; n <= 3; n++) { path([[n * 10 - 4, -H * 0.6], [n * 10, -H * 0.68], [n * 10 + 4, -H * 0.6]]); ink(CLAY, (form - 0.5) * 1.2, 1); } } });
  /** 狮子，头朝右 */
  const lion = (x, y, k, t, crouch = 0) => at(x, y, 0, () => { g.scale(k, k); const D = '#7a5838', E = '232,190,130', M = '#4e3226', leg = (a, b, ph, c) => { const w = Math.sin(t + ph) * 11; body([[a - 7, b], [a - 9 + w * 0.3, b + 18, a - 5 + w, -3], [a + 9 + w, -3], [a + 5 + w * 0.3, b + 20, a + 8, b]], c, E, 0.95, 1.2); }; at(0, crouch * 8, 0, () => {
    shape([[-52, -44], [-80, -44, -92, -60 + Math.sin(t) * 4]]); ink(E, 1, 2.4); ell(-94, -62 + Math.sin(t) * 4, 5, 6); fill(M); ink(E, 0.9, 1); leg(-34, -34, 2.6, '#5c4230'); leg(28, -36, 0.4, '#5c4230');
    body([[-56, -38], [-58, -58, -38, -58], [-8, -54, 12, -62], [40, -66, 46, -46], [40, -28, 18, -28], [-10, -24, -30, -30], [-50, -26, -56, -38]], D, E, 1, 1.5); leg(-46, -36, 0, D); leg(16, -36, 3.3, D); for (const q of [-28, -14, 0]) { shape([[q, -51], [q - 4, -42, q + 2, -33]]); ink(E, 0.35, 1); }
    for (let n = 0; n < 19; n++) { const a = 1 + (n / 18) * 4.2, l = 30 * (0.86 + RND[n][0] * 0.3), cx = 46, cy = -60; body([[cx + Math.cos(a - 0.3) * 8, cy + Math.sin(a - 0.3) * 8], [cx + Math.cos(a) * l, cy + Math.sin(a) * l + 2], [cx + Math.cos(a + 0.34) * 8, cy + Math.sin(a + 0.34) * 8]], M, E, 0.7, 0.9); }
    ell(42, -76, 5, 5); fill(D); ink(E, 1, 1.1); body([[52, -54], [62, -50, 72, -51], [66, -44, 50, -46]], D, E, 1, 1.2); body([[38, -72], [50, -80, 60, -74], [72, -72, 77, -65], [77, -58, 70, -58], [60, -57, 50, -52], [38, -54, 38, -72]], D, E, 1, 1.4); body([[72, -71], [79, -70, 76, -64]], '#1a1014', E, 1, 0.8); seg(59, -69, 64, -67.6, '255,226,160', 1, 1.8); for (const a of [70, 64]) { path([[a - 1.6, -57.6], [a, -52.6], [a + 1.6, -57.6]]); g.closePath(); fill('#f0e8d8'); } }); });
  return {
    sit({ s, now }) { plain(214, now); above(0.2, 200, 190); circle(now, { who: s > 1.6 ? 1 : 0, talk: ramp(s, 1.6, 3), job: 0.85 }); },

    pour({ s, now }) {
      // 一个装满苦水的皮袋倾过来，全倒出来，流了一地
      const F = 208, k = ramp(s, 0.6, 2.4), fl = ramp(s, 1.8, 6.4), c = '150,124,180', d = '#4a3a62'; plain(F, now); heap(104, 184, 74, 25); soul(104, 175, 6.4, GOLD, now, { talk: 0.9 * fl });
      ell(262, F + 26, 128 * fl, 17 * fl); fill(d); ink(c, fl, 1.6); for (let n = 1; n < 5; n++) { const t = mod(now * 0.22 + n / 5, 1); ell(262, F + 26, 122 * fl * t, 15 * fl * t); ink(c, 0.6 * (1 - t) * fl, 1); } if (fl > 0.02) for (let m = -3; m <= 3; m++) { path(bez(196, 118, 226 + m * 3, 124, 236 + m * 4, F + 24, 20)); ink(m % 2 ? c : '186,162,214', 0.95, 2.4); }
      at(168, 100, lerp(-0.7, 0.42, k), () => { const w = lerp(1, 0.62, fl); body([[-54, -8], [-52, -8 - 28 * w, -14, -5 - 25 * w], [14, -3 - 22 * w, 24, -8], [32, -9], [32, 7], [24, 7], [10, 4 + 22 * w, -16, 5 + 26 * w], [-52, 6 + 28 * w, -54, 8]], '#5a3f3a', CLAY, 1, 1.5); for (const [u, v] of [[-44, -14 - 12 * w], [-44, 14 + 12 * w], [6, -10 - 14 * w], [6, 10 + 14 * w]]) { seg(u, v, u - 5, v * 1.35, CLAY, 1, 4.4); } shape([[-40, -4], [-18, 5, 8, -2]]); ink(CLAY, 0.5, 1); shape([[-34, 10], [-14, 16, 6, 8]]); ink(CLAY, 0.4, 1); seg(27, -10, 27, 8, STRAW, 1, 2.6); });
    },

    tablet({ s, now }) {
      // 一块封好的泥板悬在光里：告的是什么，封在里面看不见；他一声声问上去，问到跟前就停住
      const F = 220, k = ramp(s, 0.8, 4.4); plain(F, now); above(0.8, 200, F); heap(200, 195, 66, 26); soul(200, 186, 6, GOLD, now);
      at(200, 88 + Math.sin(now * 0.8) * 2, 0.03, () => { body([[-30, -40], [-36, 0, -30, 40], [0, 47, 30, 40], [37, 0, 30, -40], [0, -47, -30, -40]], '#7c5c46', CLAY, 1, 1.8); shape([[-24, -36], [-29, 0, -24, 36]]); ink(CLAY, 0.4, 1); path([[14, -40], [18, -30], [12, -22]]); ink(CLAY, 0.55, 1); path([[-22, 38], [-17, 29], [-21, 22]]); ink(CLAY, 0.55, 1); for (const v of [-17, -13, 13, 17]) { shape([[-33, v], [0, v + 5, 33.5, v]]); ink(STRAW, 1, 1.7); } for (const v of [-12, 18]) { body([[-11, v], [-10, v - 9, 0, v - 9], [11, v - 8, 11, v + 1], [9, v + 9, -1, v + 9], [-11, v + 8, -11, v]], '#a8553c', '240,170,130', 1, 1.4); for (const q of [-3, 1, 5]) seg(-6, v + q - 1, 6, v + q - 1, '240,170,130', 0.7, 1); } });
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.22 + n / 5, 1), y = lerp(176, 128, t); if (t < k) { g.beginPath(); g.ellipse(200, y, 9 + t * 20, 3 + t * 5, 0, Math.PI * 1.1, Math.PI * 1.9); ink(GOLD, 0.95 * Math.sin(Math.PI * t), 1.6); } }
    },

    reject({ s, now }) {
      // 光本来照着刚做好的罐子；罐子被推下去碎了，光移到另一边，照亮一伙凑在一起的红光
      const F = 200, fall = ramp(s, 1, 2.8), mv = ramp(s, 3, 6), hit = ramp(s, 2.7, 3.2); sky(0.55); hills(F, L, R, 0.8); ground(F); beam(200, lerp(116, 296, mv), F + 14, lerp(44, 66, mv), 1);
      body([[72, F + 10], [76, F - 14], [148, F - 14], [152, F + 10]], '#3a2c30', CLAY, 0.95, 1.3); if (hit < 0.6) at(lerp(112, 44, fall), F - 14 + fall * fall * 40 - Math.sin(Math.PI * fall) * 16, -fall * 2.2, () => potAt(0, 0, 0.62, 1)); else { for (const [x, y, r, z] of [[32, 226, 0.3, 1.2], [52, 230, -0.7, 1], [18, 234, 1.3, 0.9], [66, 222, 2.2, 0.8], [42, 238, -1.7, 1.1], [80, 236, 0.9, 0.7]]) at(x, y, r, () => { g.scale(z, z); body([[-11, 5], [-9, -7, 2, -9], [12, -5], [6, 0], [9, 6], [-2, 3]], '#7a5540', CLAY, 1, 1.2); }); soul(46, 222, 5.4, GOLD, now, { a: 0.85 }); }
      const Q = [[262, 208], [286, 200], [312, 202], [336, 210], [276, 224], [306, 228], [330, 226]]; Q.forEach(([x, y], n) => { light(x, y, 5.6, RED, 0.5 + 0.5 * mv); const [u, v] = Q[(n + 3) % 7]; path(bez(x, y, (x + u) / 2, (y + v) / 2 - 24, u, v, 12)); ink(RED, 0.65 * mv, 1.1); });
    },

    see({ s, now }) {
      // 人举着一盏陶灯，只照得见脚边一小圈；上面的光一下照亮整片地，远处的屋子、树、人都在
      const F = 116, k = ramp(s, 2.8, 6); sky(0.8); field(F, `rgb(${lerp(10, 40, k)},${lerp(14, 46, k)},${lerp(28, 74, k)})`); dim(k, () => { const q = g.createLinearGradient(0, -120, 0, 260); q.addColorStop(0, `rgba(${HOLY},0.5)`); q.addColorStop(1, `rgba(${HOLY},0.06)`); g.fillStyle = q; g.fillRect(L, -420, R - L, 760); });
      for (const [x, y, z] of [[64, 142, 0.6], [112, 134, 0.5], [300, 138, 0.6], [346, 150, 0.7], [-60, 150, 0.7], [-200, 140, 0.6], [470, 146, 0.7], [620, 138, 0.6]]) dim(0.1 + 0.9 * k, () => house(x, y, z, k)); for (const [x, y, z] of [[180, 136, 0.7], [240, 142, 0.8], [30, 196, 1.2], [364, 214, 1.3], [-130, 200, 1.2], [540, 206, 1.3]]) tree(x, y, z, now, 0.1 + 0.9 * k); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 14]; light(n < 16 ? 20 + u * 360 : L + u * (R - L), 156 + v * 76, 3.6, LAMP, 0.06 + 0.9 * k); }
      glow(170, 206, 64, 34, ELIPHAZ, 0.9); ell(170, 210, 44, 15); ink(ELIPHAZ, 0.6, 1.1); soul(156, 204, 6, GOLD, now); body([[172, 212], [170, 205, 182, 204], [194, 205], [200, 202], [196, 212, 184, 214]], '#8a5a3c', CLAY, 1, 1.2); { const h = 9 + Math.sin(now * 7) * 1.4; body([[196, 202], [193, 202 - h * 0.6, 198, 202 - h], [203, 202 - h * 0.5, 200, 202]], 'rgba(255,214,130,0.95)', GOLD, 1, 0.8); }
    },

    search({ s, now, p }) {
      // 一道窄光来来回回地搜：帐篷边、陶罐里、石头底下；最后停在他身上，照出来的还是一点干净的金光
      const F = 194, m = cl(p.stay), X = lerp(200 + Math.sin(s * 1.25) * 136, 200, m); plain(F, now, { clear: 0.55 }); beam(200, X, F + 20, lerp(30, 44, m), 0.9 + 0.1 * m);
      tent(84, F + 10, 40, Math.max(0, 1 - Math.abs(X - 84) / 46)); for (const [x, y, k] of [[266, F + 22, 0.4], [288, F + 26, 0.34]]) potAt(x, y, k, 1); for (const [x, z] of [[334, 17], [360, 12], [146, 11]]) { const up = cl(1 - Math.abs(X - x) / 34) * (1 - m); at(x + z, F + 24, -up * 0.7, () => rock(-z, 0, z, z * 0.95)); } for (const [x, z] of [[-60, 20], [-200, 24], [480, 22], [640, 20]]) rock(x, F + 22, z, z);
      soul(200, F + 14, lerp(6, 8.5, m), GOLD, now); ring(200, F + 14, 15 + Math.sin(now * 1.4), GOLD, 0.95 * m, 1.6); for (const e of [-1, 1]) for (let n = 0; n < 2; n++) { const x = 200 + e * (124 - n * 30), y = F + 34 + n * 16, P = bez(x, y - 5, 200 + e * 84, y - 62 - n * 8, 200 + e * 50, F - 2 + n * 12, 16); light(x, y, 5.4, LAMP, m); line(P, m, LAMP, 0.9, 1.6); if (m > 0.9) { const [u, v] = P.at(-1); path([[u + e * 1, v - 9], [u - e * 2, v], [u + e * 1, v + 9]]); ink(LAMP, 0.9, 1.6); } }
    },

    clay({ s, now, p }) {
      // 慢轮上一团泥，光落在上面，自己长成一个罐，里面一点金光；接着从口沿起一片片碎成土
      const F = 210, f = cl(p.form), d = cl(p.dust); plain(F, now); above(0.9 * (1 - d * 0.6), 200, F);
      seg(200, F + 24, 200, F - 2, '110,78,60', 1, 10); body([[158, F + 28], [164, F + 18], [236, F + 18], [242, F + 28]], '#4a3530', CLAY, 1, 1.3); ell(200, F - 4, 62, 12); fill('#5a4038'); ink(CLAY, 1, 1.5); for (let n = 0; n < 8; n++) { const a = n / 8 * TAU + now * (d > 0.5 ? 0.2 : 1.8); seg(200 + Math.cos(a) * 46, F - 4 + Math.sin(a) * 8.6, 200 + Math.cos(a) * 58, F - 4 + Math.sin(a) * 11, CLAY, 0.8, 1.2); }
      const H = lerp(20, 92, f) * 1.12, cutY = F - 6 - H * (1 - d * 0.94); g.save(); g.beginPath(); g.moveTo(60, 400); g.lineTo(60, cutY + (d > 0.02 ? 4 : -30)); for (let n = 0; n <= 14; n++) g.lineTo(130 + n * 10, cutY + (d > 0.02 ? (n % 2 ? 7 : -5) : -30)); g.lineTo(340, cutY + (d > 0.02 ? 4 : -30)); g.lineTo(340, 400); g.closePath(); g.clip(); potAt(200, F - 6, 1.12, f); g.restore(); glow(200, F - 38, 46 * f, 46 * f, GOLD, 0.6 * f * (1 - d * 0.5)); light(200, F - 34 * lerp(0.4, 1, f) + d * 14, 6.4, GOLD, (0.2 + 0.8 * f) * (1 - 0.35 * d));
      if (d > 0.01) { for (let n = 0; n < 110; n++) { const [u, v, w] = RND[n + 40], t = cl(d * 1.5 - v * 0.5); if (t <= 0) continue; const x0 = 200 + (u - 0.5) * 80, y0 = F - 6 - H * (1 - v), X = x0 + (u - 0.5) * 96 * t, G = F + 30 - Math.max(0, 1 - Math.abs(X - 200) / 92) * 24 * w; ell(X, lerp(y0, G, t * t), 2 + w * 1.4, 1.5); fill(`rgba(${n % 3 ? '150,108,82' : CLAY},0.95)`); } }
    },

    milk({ s, now }) {
      // 奶从皮袋里倒进陶盆；不倒了，盆里慢慢凝成一块块白的，中间留着一点金光
      const F = 216, k = ramp(s, 0.4, 3.4), stop = ramp(s, 3.2, 3.8), c = ramp(s, 4, 7); plain(F, now); above(0.5, 200, F); glow(200, F - 34, 130, 74, MILK, 0.35);
      at(96, 74, 0.5 - stop * 0.62, () => { body([[-50, -6], [-48, -34, -12, -30], [18, -26, 28, -8], [48, -8], [48, 6], [28, 7], [12, 26, -14, 28], [-48, 32, -50, 6]], '#6a4a3e', CLAY, 1, 1.5); seg(33, -9, 33, 7, STRAW, 1, 2.6); for (const [u, v] of [[-40, -22], [-40, 22], [8, -26], [8, 24]]) seg(u, v, u - 4, v * 1.35, CLAY, 1, 4.4); shape([[-36, 2], [-10, 10, 14, 0]]); ink(CLAY, 0.5, 1); }); seg(70, 47, 70, -60, STRAW, 0.8, 1.5);
      if (k > 0 && stop < 1) for (let m = -3; m <= 3; m++) { path(bez(139, 98, 190 + m, 104, 190 + m * 2.2, F - 30, 22)); ink(MILK, (1 - stop) * 0.95, 2.6); }
      body([[116, F - 46], [122, F + 6, 168, F + 14], [232, F + 14], [278, F + 6, 284, F - 46]], '#7a5540', CLAY, 1, 1.8); for (let n = 1; n < 4; n++) { shape([[121 + n * 5, F - 46 + n * 14], [200, F - 30 + n * 15, 279 - n * 5, F - 46 + n * 14]]); ink(CLAY, 0.4, 1); } ell(200, F - 46, 84, 21); fill('#2a1a1c'); ink(CLAY, 1, 1.8);
      g.save(); ell(200, F - 46, 80, 19); g.clip(); const y = lerp(F - 22, F - 43, k); ell(200, y, 78, 18); fill(`rgb(${MILK})`); for (let n = 0; n < 4; n++) { const t = mod(now * 0.4 + n / 4, 1); ell(192, y, 70 * t, 15 * t); ink('190,180,170', (1 - t) * (1 - c), 1.3); }
      if (c > 0.01) { g.fillStyle = `rgba(150,160,150,${0.75 * c})`; g.fillRect(100, 100, 200, 130); for (let n = 0; n < 17; n++) { const [u, v, w] = RND[n + 24], x = 134 + (n % 6) * 26 + (u - 0.5) * 8 + (n > 11 ? 14 : 0), q = y - 11 + Math.floor(n / 6) * 11 + (v - 0.5) * 4, r = (11 + w * 4) * c; body([[x - r, q], [x - r * 0.9, q - r * 0.62, x, q - r * 0.56], [x + r * 0.95, q - r * 0.5, x + r, q + 1], [x + r * 0.7, q + r * 0.52, x - r * 0.1, q + r * 0.5], [x - r * 0.9, q + r * 0.5, x - r, q]], '#f8f2e2', '196,182,156', 1, 1.2); } } g.restore(); glow(200, y - 4, 40, 24, GOLD, 0.95 * c); light(200, y - 5, 6.4, GOLD, 0.25 + 0.75 * c);
    },

    loom({ s, now }) {
      // 立着的织机，底下坠着泥锤：直的线是骨白的，横的线是筋的颜色，一行行织起来；布后面透出一点金光
      const F = 226, k = ramp(s, 0.6, 6.6), top = 40, H = 128; plain(F, now); above(0.45, 200, F); for (const x of [104, 296]) seg(x, F + 10, x + (x < 200 ? 6 : -6), 26, CLAY, 1, 5.4); seg(96, 34, 304, 34, CLAY, 1, 7); seg(108, 176, 292, 176, CLAY, 0.9, 3.6); glow(200, top + 58, 92, 82, GOLD, 0.75 * k + 0.25);
      for (let n = 0; n < 23; n++) { const x = 118 + n * 7.45, sw = Math.sin(now * 1.2 + n * 0.8) * 1.2; seg(x, 37, x + sw, F - 24, '240,234,216', 0.95, 1.8); if (n % 2 === 0) { body([[x + sw - 5, F - 25], [x + sw + 5, F - 25], [x + sw + 7, F - 12], [x + sw - 7, F - 12]], '#7a5540', CLAY, 1, 1.1); } }
      const rows = 23, m = Math.floor(k * rows), fr = k * rows - m; for (let r = 0; r <= m && r < rows; r++) { const y = top + 3 + r * 5.6, end = r === m ? fr : 1, C = r % 4 === 1 ? '#c9775e' : r % 4 === 3 ? '#e0a98a' : '#b4614e'; for (let n = 0; n < 22 * end; n++) { const a = 118 + ((r % 2 ? 21 - n : n)) * 7.45; if ((n + (r % 2 ? 1 : 0)) % 2) { seg(a, y, a + 7.45, y, '240,234,216', 0.5, 1.2); } g.beginPath(); g.roundRect(a - 0.6, y - 2.4, 8.4, 4.8, 2); g.globalAlpha = (n + r) % 2 ? 0.95 : 0.7; fill(C); g.globalAlpha = 1; } if (r === m && k < 0.99) { const X = 118 + (r % 2 ? 1 - end : end) * 164; body([[X - 14, y], [X, y - 5, X + 14, y], [X, y + 5, X - 14, y]], '#6a4c38', STRAW, 1, 1.2); } }
      light(200, top + 58, 7.5, GOLD, 0.85); glow(200, top + 58, 44, 40, GOLD, 0.6);
    },

    breath({ s, now }) {
      // 风从两边吹；上面的光像一顶罩子护着他，光里一呼一吸，稳稳的
      const F = 212, k = ramp(s, 0.8, 3.6), b = 0.5 + 0.5 * Math.sin(now * 1.5); plain(F, now); above(0.9 * k, 200, F); glow(200, F - 16, 88, 74, HOLY, 0.4 * k); for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 60], t = mod(now * (0.3 + w * 0.2) + u, 1), e = n % 2 ? 1 : -1, y = 90 + v * 116, h = Math.sqrt(Math.max(0, 1 - ((F - y) / 124) ** 2)) * 96 * k, x = 200 - e * (h + 14 + (1 - t) * 250); path(Array.from({ length: 9 }, (_, m) => [x - e * m * 6, y + Math.sin(m * 0.7 + n + now * 2) * 3 - Math.max(0, t - 0.7) * 40])); ink(PALE, 0.7 * Math.sin(Math.PI * t), 1.2); }
      for (const q of [0, 6]) { g.beginPath(); g.ellipse(200, F, 96 - q, 124 - q, 0, Math.PI, TAU); ink(HOLY, (q ? 0.4 : 0.9) * k, q ? 1 : 2); } for (let n = 0; n < 3; n++) ring(200, F - 14, 12 + n * 9 + b * 10, GOLD, (0.75 - n * 0.2) * k, 1.4); soul(200, F - 14, 7 + b * 1.4, GOLD, now); for (let n = 0; n < 9; n++) { const t = mod(now * 0.25 + n / 9, 1); ell(200 + Math.sin(n * 1.9 + t * 3) * (9 + t * 14), F - 24 - t * 58, 1.7, 1.7); fill(`rgba(${GOLD},${0.85 * k * Math.sin(Math.PI * t)})`); } for (const x of [112, 288, 140, 262]) tuft(x + 0, F + 6, 11, now, GREEN, 0.95);
    },

    watch({ s, now }) {
      // 他走到哪里，那道窄光就跟到哪里；躲到石头后、树后，也一样照着
      const F = 128, k = cl(s / 7.2); sky(0.6); field(F); const P = [...bez(40, 226, 110, 236, 128, 194, 12), ...bez(128, 194, 146, 152, 208, 170, 12), ...bez(208, 170, 262, 186, 246, 216, 12), ...bez(246, 216, 232, 246, 316, 236, 12), ...bez(316, 236, 368, 226, 330, 172, 12)], [x, y] = along(P, k); for (let n = 0; n < 40; n++) { const u = n / 40; if (u < k - 0.02) { const [a, b] = along(P, u); ell(a, b + (n % 2 ? 2.4 : -2.4), 2.2, 1.4); fill(`rgba(${GOLD},0.55)`); } }
      beam(200, x, y + 3, 26, 1.1); for (const [a, b, r, h] of [[156, 176, 21, 30], [276, 240, 22, 30], [86, 172, 14, 16], [-60, 200, 24, 28], [-220, 170, 20, 24], [480, 210, 24, 30], [660, 176, 20, 22]]) rock(a, b, r, h); for (const [a, b, z] of [[214, 214, 1.4], [354, 160, 1.1], [44, 160, 1], [-140, 230, 1.6], [560, 230, 1.6]]) tree(a, b, z, now); light(x, y - 3, 6.4, GOLD, 1); ring(x, y - 3, 13, HOLY, 0.8, 1.3);
    },

    head({ s, now }) {
      // 他想升起来，头顶是一层沉沉的石板似的黑云，刚起来就被压回去，压得更低
      const F = 220, up = ramp(s, 0.6, 2.4) * (1 - ramp(s, 2.8, 4.6)), dn = ramp(s, 2.8, 5.4), y = lerp(196, 132, up), b = lerp(118, 172, dn); plain(F, now, { clear: 0.5 }); for (let n = 0; n < 5; n++) light(286 + n * 21, F + (n % 2) * 9 + 4, 4.4, LAMP, 0.75);
      const top = -420, E = Array.from({ length: 64 }, (_, n) => { const x = L + n * 20, q = Math.exp(-(((x - 176) / 116) ** 2)); return [x, lerp(74, b, q) + Math.sin(n * 0.9) * 4 * (1 - q * 0.6) + Math.sin(now * 0.6 + n) * 1.2]; }); path([[L, top], ...E, [R, top]]); g.closePath(); const w = g.createLinearGradient(0, -60, 0, 180); w.addColorStop(0, '#070a16'); w.addColorStop(1, '#1b2036'); fill(w); path(E); ink('130,138,176', 0.95, 1.8); for (let m = 1; m < 6; m++) { path(E.map(([x, v]) => [x, v - m * m * 2.8 - m * 5])); ink('130,138,176', 0.42 - m * 0.06, 1); }
      soul(176, y, 6.4, GOLD, now, { a: lerp(1, 0.6, dn) }); for (let n = 0; n < 6; n++) { const t = n / 6; if (up > 0.1) ell(176 + (n % 2 ? 3 : -3), lerp(196, y + 8, t), 1.6, 1.6), fill(`rgba(${GOLD},${0.6 * up})`); }
    },

    lion({ s, now }) {
      // 他一抬起来，草丛里的狮子就追上来，离他只差一步
      const F = 204, k = cl(s / 6.2), run = s < 7.4 ? 1 : 0; plain(F, now, { clear: 0.8 }); for (let n = 0; n < 62; n++) { const x = L + n * 20 + RND[n][0] * 10; tuft(x, F + 6, 20 + RND[n][1] * 12, now, STRAW, 0.75); }
      const X = lerp(-90, 152, k), x = lerp(150, 296, Math.pow(k, 0.8)); lion(X, F + 20, 1.16, now * 6 * run + s * 1.5); for (let n = 0; n < 14; n++) { const [u, v] = RND[n + 40], t = mod(now * 0.9 + u, 1); ell(X - 60 - t * 50, F + 18 - v * 16 * t, 2.6 * (1 - t) + 0.6, 1.7); fill(`rgba(196,170,140,${0.7 * (1 - t)})`); } for (let n = 1; n < 6; n++) light(x - n * 9, F - 8 + n * 1.6, 5 - n * 0.7, GOLD, 0.4 - n * 0.06); soul(x, F - 10 - Math.abs(Math.sin(now * 7)) * 5, 6.8, GOLD, now); for (let n = 0; n < 62; n++) { const x2 = L + n * 20 + RND[n + 70][0] * 14; tuft(x2, F + 32, 14 + RND[n + 70][1] * 8, now, STRAW, 0.9); }
    },

    army({ s, now }) {
      // 一排长矛刚到跟前，后面又起一排，再一排；他只有一点光
      const F = 122, k = s / 7.6; sky(0.6); field(F); const row = (d, c, a) => { const y = lerp(F + 10, 224, d), z = lerp(0.42, 1.1, d), step = 30 * z; for (let n = 0; n < 60; n++) { const x = lerp(236, 118, d) + n * step + (n % 2) * 4 * z; if (x > R) break; const b = Math.abs(Math.sin(now * 3 + n)) * 1.6 * z, r = 5.4 * z; seg(x + 9 * z, y + 8 * z - b, x - 13 * z, y - 46 * z - b, '172,132,104', a, 1.7 * z); path([[x - 13 * z - 3.6 * z, y - 45 * z - b], [x - 17.4 * z, y - 58 * z - b], [x - 9 * z, y - 48 * z - b]]); g.closePath(); fill('#b8c4e4'); ink(LAMP, a, 0.8); light(x, y - b, r, c, a); at(x - 9 * z, y + 2 * z - b, 0, () => { body([[-6 * z, 10 * z], [-6 * z, -6 * z], [-5 * z, -12 * z, 0, -12 * z], [5 * z, -12 * z, 6 * z, -6 * z], [6 * z, 10 * z]], '#5a3230', '240,150,120', a, 1.1); for (const v of [-6, -1, 4]) seg(-5 * z, v * z, 5 * z, v * z, '240,150,120', 0.6 * a, 0.9); }); } }; for (let n = 0; n < 6; n++) { const d = cl(k * 1.55 - n * 0.2 + 0.04); if (d > 0.02) row(Math.min(d, 1 - n * 0.19), RED, cl(d * 6)); }
      heap(58, 208, 54, 22); soul(58, 199, 6.4, GOLD, now); for (let n = 0; n < 5; n++) { const [u, v] = [92 + n * 5, 240 + (n % 2) * 6]; seg(u - 10, v - 22 - n * 2, u - 16, v - 4, '172,132,104', ramp(k, 0.5 + n * 0.08, 0.6 + n * 0.08), 1.6); }
    },

    born({ s, now, p }) {
      // 一顶亮着的帐篷，一点小小的金光从门里出来；他宁愿一出门就直接进了旁边山脚的石洞，光灭了，路上一个脚印也没有
      const F = 206, m = cl(p.go), out = m > 0.01 ? 1 : ramp(s, 1.4, 5); plain(F, now); at(330, F + 8, 0, () => { body([[-74, 0], [-66, -40, -44, -56], [-14, -88, 18, -80], [54, -70, 72, -34], [90, -14, 100, 0]], '#232c4a', PALE, 0.95, 1.5); for (let n = 0; n < 5; n++) { shape([[-60 + n * 26, -30 - (n % 3) * 10], [-48 + n * 26, -38, -38 + n * 26, -22]]); ink(PALE, 0.3, 1); } body([[-32, 0], [-34, -26, -22, -34], [-4, -38, 4, -24], [8, -10, 6, 0]], '#04060c', PALE, 0.9, 1.4); }); at(262, F + 14, 0, () => rock(0, 0, 14, 18));
      tent(108, F + 8, 62, 1 - 0.6 * m); const P = bez(108, F, 200, F + 22, 316, F - 2, 30), u = m > 0.01 ? lerp(0.22, 1, ramp(m, 0.05, 0.85)) : 0.22 * out, [x, y] = along(P, u), a = 1 - ramp(m, 0.72, 0.98); for (const [n, q] of [[0, 40], [1, 22]]) light(q, F + 14 + n * 9, 5.4, n ? LAMP : ELIPHAZ, 0.9 - 0.45 * m); glow(x, y - 6, 40, 34, GOLD, 0.6 * out * a); light(x, y - 6, 4.8, GOLD, out * a); ring(316, F - 8, 4.8, GOLD, (1 - a) * 0.75, 1.3); path(P); ink(PALE, 0.35 * m, 1.1);
    },

    oil({ s, now }) {
      // 切开的陶灯：油只剩底下一点点。压着的光挪开一会儿，火苗高了一点
      const F = 222, k = ramp(s, 1.8, 4.6), Y = 178; plain(F, now); above(0.75 * (1 - k), lerp(200, 330, k), F); body([[110, F + 12], [118, F - 14], [282, F - 14], [290, F + 12]], '#2b3654', PALE, 0.95, 1.4); glow(286, Y - 48, 70 + 50 * k, 60 + 46 * k, ELIPHAZ, 0.6 + 0.25 * k);
      body([[108, Y - 26], [106, Y + 22, 160, Y + 30], [212, Y + 30], [250, Y + 26, 274, Y - 14], [292, Y - 24], [282, Y - 34], [250, Y - 26], [196, Y - 34, 108, Y - 26]], '#6a4838', CLAY, 1, 1.8); body([[122, Y - 18], [122, Y + 14, 164, Y + 20], [208, Y + 20], [238, Y + 16, 260, Y - 16], [196, Y - 23, 122, Y - 18]], '#170f16', CLAY, 0.7, 1.1); g.save(); shape([[122, Y - 18], [122, Y + 14, 164, Y + 20], [208, Y + 20], [238, Y + 16, 260, Y - 16], [196, Y - 23, 122, Y - 18]]); g.closePath(); g.clip(); g.fillStyle = '#c9983e'; g.fillRect(100, Y + 12 + Math.sin(now) * 0.5, 200, 30); seg(100, Y + 12, 300, Y + 12, '255,226,150', 1, 1.6); g.restore(); for (let n = 0; n < 6; n++) seg(126, Y - 12 + n * 5, 134, Y - 12 + n * 5, CLAY, 0.7, 1);
      path(bez(196, Y + 17, 244, Y + 14, 286, Y - 31, 16)); ink('226,214,190', 1, 3); const h = lerp(13, 32, k) * (1 + 0.07 * Math.sin(now * 6)), w = Math.sin(now * 3) * 2; body([[280, Y - 31], [273, Y - 31 - h * 0.6, 286 + w, Y - 31 - h], [298, Y - 31 - h * 0.5, 292, Y - 31]], 'rgba(255,206,110,0.95)', GOLD, 1, 1.2); light(286, Y - 38, lerp(4, 6, k), GOLD, 1);
    },

    away({ s, now }) {
      // 一条路往下走进黑地方：脚印全朝里，没有一个朝外；他站在边上，还没下去
      const F = 100, k = ramp(s, 0.6, 6); sky(0.7); hills(F, L, R, 0.8); g.fillStyle = '#131b34'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, PALE, 0.6, 1.1); const e = (x) => 172 + Math.sin(x * 0.021) * 7 + Math.sin(x * 0.05 + 1) * 3; path([[L, 400], ...Array.from({ length: 63 }, (_, n) => [L + n * 20, e(L + n * 20)]), [R, 400]]); g.closePath(); fill('#030409'); for (let m = 0; m < 5; m++) { path(Array.from({ length: 63 }, (_, n) => [L + n * 20, e(L + n * 20) + m * 5 + m * m])); ink('110,116,150', 0.85 - m * 0.18, m ? 0.9 : 1.6); }
      const W = (y) => 12 + (y - F) * 0.2, c = (y) => 200 + Math.sin((y - F) * 0.035) * 22, A = [], B = []; for (let y = F; y < 262; y += 6) { A.push([c(y) - W(y), y]); B.unshift([c(y) + W(y), y]); } path([...A, ...B]); g.closePath(); const q = g.createLinearGradient(0, F, 0, 258); q.addColorStop(0, '#2b3452'); q.addColorStop(0.45, '#232a44'); q.addColorStop(1, 'rgba(8,10,20,0)'); fill(q); for (let n = 0; n < 30; n++) { const y = F + 6 + n * 5, a = cl(k * 34 - n); for (const m of [0, 1]) { const x = c(y) + (m ? 1 : -1) * W(y) * 0.42 + Math.sin(n * 2.3 + m) * 2.6, z = 0.6 + (y - F) * 0.007, yy = y + m * 2.6; at(x, yy, 0, () => { ell(0, 0, 1.7 * z, 2.9 * z); fill(`rgba(${LAMP},${0.75 * a * (1 - n / 40)})`); ell(0, 4 * z, 1.4 * z, 1 * z); fill(`rgba(${LAMP},${0.75 * a * (1 - n / 40)})`); }); } }
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.09 + n / 5, 1), y = lerp(F + 6, 244, t); light(c(y), y, 2.6 + t * 1.8, LAMP, 0.85 * (1 - ramp(t, 0.42, 0.85)) * k); } soul(114, 150, 6.6, GOLD, now); for (let n = 0; n < 10; n++) { const [u, v] = RND[n + 100]; ring(20 + u * 360, 206 + v * 40, 3.4, LAMP, 0.24, 1); }
    },

    dark({ s, now }) {
      // 地底下：一圈圈暗的光乱七八糟，没有行列；点起一盏灯，散出来的也是黑
      const k = ramp(s, 1.4, 5.4); g.fillStyle = '#131726'; g.fillRect(L, -420, R - L, 1200); for (let n = 0; n < 12; n++) { const y = 6 + n * 24; path(Array.from({ length: 63 }, (_, m) => [L + m * 20, y + Math.sin(m * 0.7 + n * 1.7 + now * 0.18) * 7])); ink('86,94,130', 0.34, 1.2); } for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 130], x = n < 34 ? 16 + u * 368 : L + u * (R - L), y = 24 + v * 222, d = Math.hypot(x - 200, y - 136); if (d < 34) continue; ring(x + Math.sin(now * 0.4 + n) * 3, y + Math.cos(now * 0.3 + n * 2) * 2, 4 + w * 2.6, LAMP, 0.5 * (1 - 0.75 * k * cl(1.5 - d / 130)), 1.2); }
      const q = g.createRadialGradient(230, 126, 4, 230, 126, 60 + 130 * k); q.addColorStop(0, `rgba(0,0,0,${0.98 * k})`); q.addColorStop(0.55, `rgba(1,2,5,${0.86 * k})`); q.addColorStop(1, 'rgba(1,2,5,0)'); g.fillStyle = q; g.fillRect(L, -300, R - L, 900);
      body([[172, 150], [172, 166, 194, 168], [212, 168], [228, 164, 236, 150], [242, 144], [236, 140], [224, 146], [198, 142, 172, 150]], '#3a2c30', CLAY, 0.8, 1.5); const h = 26 * (0.4 + 0.6 * k) * (1 + 0.06 * Math.sin(now * 5)); body([[234, 141], [227, 141 - h * 0.6, 239 + Math.sin(now * 3) * 2, 141 - h], [250, 141 - h * 0.5, 243, 142]], '#000', '120,112,140', 1, 1.5);
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
