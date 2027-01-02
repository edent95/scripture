// 《约伯记》第 37 章的画面：以利户最后一段话，全在天上：雷、雪、野兽进洞、冰、旋转的云、铸镜一样的天、北方来的金光。
// 光色见 job-kit.js。天色从头到尾越来越动，最后一刻云和风都在往一处转，但旋风（第 38 章）还没有来，这里不画 whirl。
// 北 = 画面正前方的地平线；南风从背后（画面下方）来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIHU, ELIPHAZ, FRIENDS, HOLY, RED } from './job-kit.js';
import { EA, eli, emod, solo } from './job-32.js';

export const BEATS = [
  { at: '这是他最后一段', set: 'gather', dur: 7, p: {} },
  { at: '我的心也发抖', set: 'leap', dur: 6, p: {} },
  { at: '直到大地的边缘', set: 'edges', dur: 7, p: {} },
  { at: '他用威严的声音打雷', set: 'roar', dur: 7, p: {} },
  { at: '落到地上去', set: 'snow', dur: 8, p: {} },
  { at: '他封住每个人的手', set: 'sealed', dur: 7, p: {} },
  { at: '野兽进到藏身的地方', set: 'den', dur: 7.5, p: {} },
  { at: '暴风从它的内室出来', set: 'chamber', dur: 7.5, p: {} },
  { at: '宽阔的水面冻得结结实实', set: 'ice', dur: 8, p: {} },
  { at: '他又使密云载满水气', set: 'load', dur: 7, p: {} },
  { at: '云照他的引导来回旋转', set: 'turn', dur: 8, p: {} },
  { at: '或是作责罚的杖', set: 'three', dur: 8.5, p: {} },
  { at: '站住，想一想上帝奇妙的作为', set: 'stand', dur: 7, p: {} },
  { at: '怎样使他云里的光闪出来吗', set: 'inside', dur: 7, p: {} },
  { at: '你知道云怎样平稳地悬在空中吗', set: 'hang', dur: 7, p: {} },
  { at: '南风吹来、大地静下来的时候', set: 'south', dur: 7, p: {} },
  { at: '那天空坚硬得像铸成的镜子', set: 'mirror', dur: 7.5, p: {} },
  { at: '因为黑暗，我们没法把话摆出来', set: 'dark', dur: 7, p: {} },
  { at: '有人说过自己愿意被吞灭吗', set: 'swallow', dur: 7, p: {} },
  { at: '就把天空扫净了', set: 'swept', dur: 7.5, p: {} },
  { at: '从北方来；上帝有可畏的威严', set: 'north', dur: 8, p: {} },
  { at: '全能者，我们找不着他', set: 'seek', dur: 7.5, p: {} },
  { at: '以利户的话到这里结束', set: 'end', dur: 8.5, p: {} },
];
const START = solo(BEATS);

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const E = eli(K), { J, T, N, field, line, cloud, bank, bolt, rain, rock, house, man, glow, dim, ground, bez, along } = E;
  const flash = (now, t0, gap = 3.2, len = 0.55) => { const u = emod(now - t0, gap); return u < len ? 1 - u / len : 0; };
  /** 贴着地面刮过去的风 */
  const gust = (F, now, a, { v = 0.3, deep = 54, up = 0 } = {}) => { for (let n = 0; n < 26; n++) { const [p, q, z] = EA[n + 350 - 26 + 40], u = emod(q + now * v * (0.7 + z * 0.5), 1), x = L + u * (R - L), y = F - up + p * (deep + up), P = []; for (let m = 0; m <= 10; m++) P.push([x + m * 7, y + Math.sin(m * 0.6 + now * 2 + n) * 2]); path(P); ink(PALE, a * 0.6 * Math.sin(Math.PI * u), 1); } };
  /** 压得低低的一片黑云，layers 层 */
  const roof = (y, now, { v = 12, layers = 3, a = 1, lit = () => 0, w = 80 } = {}) => { for (let r = 0; r < layers; r++) bank(y - r * w * 0.34, w * (1 - r * 0.08), now, { a, v: v * (1 + r * 0.4), seed: r * 37, lit: (n, x) => lit(n + r * 5, x), dark: ['#141c37', '#10172e', '#0c1226'][r % 3] }); };
  const group = (now, x, F, z = 0.8, a = 1) => { at(x, F, 0, () => { g.scale(z, z); dim(a, () => J.heap(0, -26, 64, 28)); }); FRIENDS.forEach((c, n) => man(x + (-108 + n * 22) * z, F + (n % 2) * 4 - 4 * z, 5 * z, c, now, 0, a)); man(x, F - 35 * z, 6.4 * z, GOLD, now, 0, a); man(x + 96 * z, F - 4 * z, 5.4 * z, ELIHU, now, 0, a); };

  return E.watch({
    gather({ s, now }) {
      // 黑云从天边压过来；底下一群人都小
      const F = 222, k = ramp(s, 0.2, 6), t = flash(now, 2, 3.4); sky(0.8 - 0.45 * k); K.hills(F - 3, L, R, 0.7); ground(F); group(now, 190, F, 0.72); for (let r = 0; r < 3; r++) for (let m = 0; m < 14; m++) { const x = lerp(900, 60, k) + m * 68 + r * 26, y = 92 - r * 28; if (x < R + 90) cloud(x, y + (m % 3) * 6, 66, { lit: t * (m % 4 === 1 ? 1 : 0.3), dark: ['#141c37', '#10172e', '#0c1226'][r] }); } gust(F, now, k * 0.8);
    },

    leap({ s, now }) {
      // 雷一响，胸口那一点光从原处跳起来，落下去又跳
      const F = 214, b = Math.abs(Math.sin(now * 2.6)) ** 0.8, h = ramp(s, 0.8, 1.6) * (s >= 5.9 ? 0.8 : b), t = flash(now, 1, 2.4); sky(0.4); glow(200, 0, 520, 90, HOLY, 0.5 * t); K.hills(F - 3, L, R, 0.6); ground(F); roof(24, now, { v: 9, lit: (n) => (n % 4 === 0 ? t : 0) }); ring(200, F - 14, 15, ELIHU, 0.65, 1.4); ell(200, F + 4, 20 - 7 * h, 4); ink(ELIHU, 0.7, 1.2); const x = 200 + Math.sin(now * 23) * 1.6, y = F - 14 - 66 * h; for (let m = 1; m < 5; m++) light(200, lerp(y, F - 14, m / 5), 6 - m, ELIHU, 0.3 * h); man(x, y, 12, ELIHU, now);
    },

    edges({ s, now }) {
      // 从高处看：闪电从中间一路亮到天边两头，大地的边都照见了
      const F = 176, k = ramp(s, 0.5, 3), t = Math.max(flash(now, 0.6, 2.8, 0.8), 0.6 * ramp(s, 4.6, 6.6)); sky(0.3); const X = 200 - 640 * k, Y = 200 + 640 * k; glow(200, 90, 700 * k, 120, HOLY, 0.35 * t); const E1 = (x) => F + ((x - 200) / 620) ** 2 * 60; const P = []; for (let x = L; x <= R; x += 10) P.push([x, E1(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#111a33'); for (let n = 0; n < 6; n++) { path(P.map(([x, y]) => [x, y + n * n * 3.2])); ink(n ? PALE : HOLY, n ? 0.2 : 0.55 + 0.45 * t, n ? 0.6 : 2); } for (const e of [-1, 1]) { const Q = []; for (let m = 0; m <= 26; m++) { const u = m / 26; Q.push([200 + e * u * 620, 92 + (EA[m + (e > 0 ? 60 : 0)][0] - 0.5) * 40 + u * u * 44]); } const q = Q.slice(0, Math.max(2, Math.round(27 * k))); path(q); ink(HOLY, 0.3 * t, 11); path(q); ink('255,250,232', 0.35 + 0.65 * t, 2.6); for (let m = 3; m < q.length; m += 4) bolt(...q[m], q[m][0] + e * 16, E1(q[m][0]) - 3, m + (e > 0 ? 40 : 0), 1, 0.3 + 0.6 * t, 1.4); } bank(26, 80, now, { v: 10, dark: '#10172e', lit: (n) => t * (n % 3 ? 0.4 : 0.9) }); for (let n = 0; n < 9; n++) man(60 + n * 34, F + 22 + (n % 3) * 12, 3, LAMP, now);
    },

    roar({ s, now }) {
      // 闪电先到，雷声跟在后面：一层层厚重的声浪从云里推下来，地上的东西都在抖
      const F = 212, t = Math.max(flash(now, 0.5, 3.2), 0.4 * ramp(s, 5, 6.8)), q = Math.sin(now * 38) * 1.8 * ramp(s, 1.4, 2.2); sky(0.25); glow(200, 36, 300, 90, HOLY, 0.3 + 0.55 * t); at(q * 0.6, 0, 0, () => { K.hills(F - 3, L, R, 0.6); ground(F); for (const [x, w, h] of [[-240, 30, 36], [-110, 26, 32], [58, 26, 34], [116, 30, 44], [330, 28, 38], [470, 30, 42], [620, 28, 34]]) house(x + q, F + 1, w, h, 0.7); }); for (let n = 0; n < 6; n++) { const u = emod(now * 0.2 + n / 6, 1), y = lerp(78, F - 4, u), P = []; for (let x = L; x <= R; x += 10) P.push([x, y - ((x - 200) / 330) ** 2 * 18 + Math.sin(x * 0.07 + n * 2 + now * 5) * 3]); path(P); ink(HOLY, 0.75 * ramp(s, 0.8, 2) * Math.sin(Math.PI * u), 5 * (1 - u) + 1); } roof(48, now, { v: 10, lit: (n, x) => t * cl(1.2 - Math.abs(x - 200) / 260) }); bolt(204, 70, 224, F - 4, 9, 1, t, 2.8);
    },

    snow({ s, now }) {
      // 雪先落，屋顶、田地慢慢白了；右边接着是大雨
      const F = 200, k = ramp(s, 0.6, 7), HS = [[-330, 28, 34], [-200, 32, 44], [-80, 28, 36], [70, 28, 38], [142, 32, 50], [300, 28, 38], [420, 32, 44], [560, 28, 36], [690, 32, 44]]; sky(0.4); K.hills(F - 3, L, R, 0.7); ground(F); const white = (x) => cl((300 - x) / 120); for (const [x, w, h] of HS) { house(x, F + 1, w, h, 0.8); const a = k * white(x); if (a > 0.02) { g.beginPath(); g.ellipse(x, F - h - 4, w + 4, 9 * a, 0, Math.PI, TAU); fill('#dbe5fa'); } } const q = g.createLinearGradient(180, 0, 330, 0); q.addColorStop(0, `rgba(206,220,248,${0.85 * k})`); q.addColorStop(1, 'rgba(206,220,248,0)'); path([[L, F + 2], [60, F + 4 - 3 * k], [200, F + 2], [330, F + 3], [330, 500], [L, 500]]); g.closePath(); g.fillStyle = q; g.fill(); for (let n = 0; n < 5; n++) seg(L, F + 12 + n * 13, 250 - n * 6, F + 12 + n * 13, '120,140,186', 0.35 * k, 0.8);
      for (let n = 0; n < 240; n++) { const [a, b, c] = EA[n % 400], u = emod(b + n * 0.017 + now * (0.09 + c * 0.05), 1), x = L + emod(a + n * 0.0617, 1) * (300 - L) + Math.sin(now * 0.9 + n) * 7; ell(x, lerp(50, F + 60, u), 1.2 + c * 1.3, 1.2 + c * 1.3); fill(`rgba(240,246,255,${0.9 * cl((330 - x) / 90)})`); } rain(50, F + 60, now, ramp(s, 2.6, 4.6), { n: 130, x0: 270, x1: R, tilt: -8 }); roof(30, now, { v: 9 });
    },

    sealed({ s, now }) {
      // 雨雪里田间没有人了：犁停在沟里，筐放着；人都回到屋里，门窗亮着
      const F = 164, k = ramp(s, 0.4, 3.6); sky(0.4); K.hills(F - 3, L, R, 0.7); g.fillStyle = '#2b2531'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, '206,160,130', 0.8, 1.2); for (let n = 0; n < 9; n++) { const y = F + 9 + n * n * 1.4; seg(L, y, R, y, '206,160,130', 0.4, 1); seg(L, y + 2, R, y + 2, '16,12,20', 0.7, 1.6); } for (const [x, w, h] of [[-230, 32, 40], [-90, 28, 36], [318, 34, 48], [450, 28, 36], [600, 32, 42]]) house(x, F + 1, w, h, 0.25 + 0.75 * k); // 木犁：长辕、弯木、铁尖
      at(134, 210, 0, () => { path([[-82, -20], [-20, -12], [22, -6], [30, 8]]); ink('214,170,122', 1, 5); path([[22, -6], [44, -44], [56, -46]]); ink('214,170,122', 1, 4.4); path([[14, 0], [40, 8], [30, 16], [-8, 14]]); g.closePath(); fill('#5a4030'); ink('214,170,122', 1, 1.4); path([[-8, 14], [30, 16], [-24, 20]]); g.closePath(); fill('#8b96b4'); ink(LAMP, 1, 1.2); path([[-82, -30], [-82, -10]]); ink('214,170,122', 1, 4); }); at(246, 226, 0, () => { path([[-16, -15], [-12, 0], [12, 0], [16, -15]]); g.closePath(); fill('#5a4a2a'); ink(GOLD, 1, 1.3); for (const q of [-5, -10]) seg(-14, q, 14, q, GOLD, 0.6, 0.8); ell(0, -15, 16, 4); fill('#2a2114'); ink(GOLD, 1, 1.1); });
      for (const [n, [x0, y0]] of [[70, 222], [190, 230], [226, 200]].entries()) { const [x, y] = along(bez(x0, y0, 250, 196, 306, F - 6), ramp(s, 0.3 + n * 0.4, 2.8 + n * 0.4)); man(x, y, 5.6, LAMP, now, 0, 1 - ramp(s, 2.4 + n * 0.4, 3.2 + n * 0.4)); } rain(40, F + 100, now, 0.7, { n: 190 }); roof(24, now, { v: 10 });
    },

    den({ s, now }) {
      // 狮子、狐洞和鹿都进了石头里的洞，外面只剩风雪
      const F = 206, k = ramp(s, 0.4, 4.6); sky(0.4); K.hills(F - 3, L, R, 0.6); ground(F); path([[96, F + 1], [108, 124], [148, 78], [214, 58], [290, 66], [346, 92], [420, 86], [520, 110], [620, 92], [R, 108], [R, F + 1]]); g.closePath(); fill('#1c2644'); ink(PALE, 0.95, 1.5); for (const [a, b, c, d] of [[128, 116, 118, 160], [196, 72, 176, 104], [338, 104, 356, 160], [450, 108, 440, 170], [560, 116, 580, 180]]) seg(a, b, c, d, PALE, 0.28, 0.9); const cave = () => { path([[150, F + 1], [156, 146], [186, 118], [252, 110], [304, 132], [318, F + 1]]); g.closePath(); }; cave(); fill('#04070f'); ink(ASH, 1, 1.5);
      g.save(); g.beginPath(); g.rect(L, -100, 318 - L, 400); g.clip(); N.lion(lerp(40, 236, k), F + 2, 0.62, now); g.restore(); path([[366, F + 1], [370, 172], [392, 158], [414, 172], [420, F + 1]]); g.closePath(); fill('#04070f'); ink(ASH, 1, 1.3); for (let n = 0; n < 10; n++) { const q = 20 + n * 15; if (q < lerp(30, 160, k)) { ell(q, F + 9 + (n % 2) * 4, 3, 1.7); fill(`rgba(${PALE},0.6)`); } } rain(30, F + 70, now, 0.75, { n: 170, x1: R, tilt: -12 }); gust(F, now, 0.9, { v: 0.4, up: 80 }); for (let n = 0; n < 90; n++) { const [a, b, c] = EA[n + 200], u = emod(b + now * 0.13, 1), x = L + emod(a * 1240 + now * 50, 1240); if (x > 158 && x < 314 && u > 0.45) continue; ell(x, lerp(-10, F + 50, u), 1.2 + c, 1.2 + c); fill('rgba(240,246,255,0.8)'); }
    },

    chamber({ s, now }) {
      // 天边黑云里开了一间屋子，暴风从里面出来，贴着地往这边刮，寒气跟着
      const F = 176, k = ramp(s, 0.5, 5); sky(0.3); K.hills(F - 3, L, R, 0.6); ground(F); roof(56, now, { v: 6, layers: 4 }); { const P = [], o = 0.35 + 0.65 * k; for (let m = 0; m <= 28; m++) { const u = m / 28; P.push([200 + (u - 0.5) * 250 * o, 122 - Math.sin(u * Math.PI) * (26 + EA[m][0] * 9) * o]); } for (let m = 28; m >= 0; m--) { const u = m / 28; P.push([200 + (u - 0.5) * 250 * o, 128 + Math.sin(u * Math.PI) * (17 + EA[m + 30][0] * 9) * o]); } path(P); g.closePath(); fill('#03050c'); ink(PALE, 0.6, 1.3); for (const [x, y, w] of [[92, 112, 40], [308, 114, 42], [150, 90, 40], [250, 88, 44]]) cloud(200 + (x - 200) * o, y, w, { dark: '#141c37' }); }
      for (let n = 0; n < 34; n++) { const [a, b, c] = EA[n + 90], e = (n / 33 - 0.5) * 2, u0 = emod(b + now * 0.22, 1), P = []; for (let m = 0; m <= 16; m++) { const u = cl(u0 - 0.24 + m * 0.015); P.push([200 + e * (74 + u * u * 540) + Math.sin(u * 9 + n + now) * 9 * u, 126 + u * u * 150 * (0.35 + a * 0.75) + Math.sin(u * 7 + n) * 4]); } path(P); ink(n % 4 ? PALE : LAMP, k * 0.9 * Math.sin(Math.PI * u0), 1 + u0 * 1.6); } for (let n = 0; n < 60; n++) { const [a, b, c] = EA[n + 150], u = emod(b + now * 0.25, 1), e = (a - 0.5) * 2; ell(200 + e * (74 + u * u * 520), 126 + u * u * 130 * (0.3 + c), 0.8 + u * 1.6, 0.8 + u * 1.4); fill(`rgba(240,246,255,${k * 0.85 * Math.sin(Math.PI * u)})`); } for (const x of [66, 352]) at(x, F + 26, (x < 200 ? -1 : 1) * 0.3 * k + Math.sin(now * 6 + x) * 0.03, () => J.tree(0, 0, 1.1, now)); man(200, 236, 7, GOLD, now);
    },

    ice({ s, now }) {
      // 一口气从上面吹到水面；冰从吹到的地方往外结，水波一道道停住，结成大块
      const F = 128, k = ramp(s, 1, 6.4); sky(0.5); K.hills(F - 2, L, R, 0.9); N.pool(F, now); J.above(0.45, 200, 180); for (let n = 0; n < 34; n++) { const [a, b, c] = EA[n + 210], u = emod(b + now * 0.24, 1); ell(200 + (a - 0.5) * lerp(24, 150, u), lerp(-40, 184, u), 1.2, 3.2); fill(`rgba(${LAMP},${0.8 * Math.sin(Math.PI * u) * (1 - 0.6 * k)})`); } const Rr = k * 700, edge = () => { g.beginPath(); for (let m = 0; m <= 60; m++) { const t = (m / 60) * TAU, r = Rr * (0.92 + EA[m % 60][0] * 0.16); g.lineTo(200 + Math.cos(t) * r, 190 + Math.sin(t) * r * 0.34); } g.closePath(); }; g.save(); g.beginPath(); g.rect(L, F, R - L, 400); g.clip(); edge(); g.save(); g.clip(); const q = g.createLinearGradient(0, F, 0, 290); q.addColorStop(0, '#8fa9d6'); q.addColorStop(1, '#4b6699'); g.fillStyle = q; g.fillRect(L, F, R - L, 400); const V = (i, j) => { const [a, b] = EA[emod(i * 7 + j * 31, 400)], y = F + ((j + (j ? (b - 0.5) * 0.5 : 0)) / 6) ** 1.5 * 150, z = 0.4 + (y - F) / 130; return [200 + (i + (a - 0.5) * 0.6) * 74 * z, y]; }; for (let j = 0; j < 7; j++) for (let i = -22; i <= 22; i++) { seg(...V(i, j), ...V(i + 1, j), '236,244,255', 0.8, 1.2); seg(...V(i, j), ...V(i + (j % 2), j + 1), '236,244,255', 0.8, 1.2); } for (let n = 0; n < 50; n++) { const [a, b, c] = EA[n + 300], x = L + a * (R - L), y = F + 8 + b * 130; seg(x, y, x + 14 + c * 26, y - 4 - c * 5, '255,255,255', 0.4, 1); } g.restore(); if (k < 0.98) { edge(); ink('255,255,255', 0.9, 2); } g.restore();
    },

    load({ s, now }) {
      // 水气一缕缕升进云里，云越来越沉，坠下来；带闪电的云往两边散
      const F = 216, k = ramp(s, 0.4, 5.6), t = Math.max(flash(now, 1.2, 2.6), 0.55 * ramp(s, 5.4, 6.8)); sky(0.35); K.hills(F - 8, L, R, 0.6); N.pool(F - 6, now); for (let n = 0; n < 34; n++) { const [a, b, c] = EA[n + 66], u = emod(b + now * 0.1, 1), x0 = -40 + a * 480; glow(lerp(x0, 200 + (x0 - 200) * 0.45, u) + Math.sin(u * 7 + n) * 6, lerp(F - 8, 118, u), 14 + c * 16, 9 + c * 8, LAMP, 0.42 * Math.sin(Math.PI * u)); } for (const [x, y, w] of [[118, 62, 66], [288, 58, 68], [200, 48, 84], [150, 90, 62], [256, 92, 64], [204, 104, 74]]) cloud(x, y + 16 * k, w * (0.62 + 0.42 * k), { lit: 0.12, dark: `rgb(${Math.round(lerp(46, 18, k))},${Math.round(lerp(62, 26, k))},${Math.round(lerp(104, 52, k))})` }); for (const e of [-1, 1]) for (let m = 0; m < 5; m++) cloud(200 + e * (150 + 60 * k + m * 96), 44 + (m % 2) * 22, 58, { lit: t * (m % 2 ? 0.5 : 1), dark: '#10172e' }); for (const e of [-1, 1]) bolt(200 + e * (236 + 0), 62, 200 + e * 156, 176, e > 0 ? 17 : 23, 1, t, 1.8); rain(134, F - 4, now, ramp(k, 0.8, 1) * 0.5, { n: 26, x0: 140, x1: 270, tilt: 0, len: 9 });
    },

    turn({ s, now }) {
      // 从高处往下看：云一圈圈绕着大地转，一会儿往这边、一会儿往那边
      const k = ramp(s, 0.4, 3), a0 = now * 0.16; sky(0.5); const cy = 158; ell(200, cy, 330, 96); fill('#172444'); ink(PALE, 0.7, 1.4); for (const [x, y, w] of [[90, 140, 60], [180, 178, 74], [290, 142, 66], [330, 178, 44], [60, 176, 38]]) { path([[x - w * 0.5, y], [x - w * 0.2, y - 9], [x, y - 3], [x + w * 0.22, y - 14], [x + w * 0.5, y]]); ink(PALE, 0.5, 1); } path(bez(200, 100, 160, 150, 246, 246)); ink('80,128,190', 0.9, 3); for (const [x, y] of [[120, 152], [150, 188], [246, 160], [280, 186], [230, 206], [90, 192]]) { g.beginPath(); g.rect(x - 4, y - 5, 8, 5); fill('#2a2f48'); ink(PALE, 0.8, 0.8); light(x, y - 2, 1.4, ELIPHAZ, 1); }
      const O = []; for (const [r, n, d, z] of [[300, 13, 1, 46], [196, 9, -1, 36], [96, 5, 1, 26]]) for (let m = 0; m < n; m++) { const t = (m / n) * TAU + a0 * d * (1.4 - r / 500); O.push([200 + Math.cos(t) * r, cy - 26 + Math.sin(t) * r * 0.29, z * (0.8 + EA[m + r][0] * 0.4), t, r]); } O.sort((a, b) => a[1] - b[1]); for (const [r, d] of [[300, 1], [196, -1], [96, 1]]) for (let m = 0; m < 4; m++) { const t = (m / 4) * TAU + a0 * 2 * d; ell(200, cy - 26, r, r * 0.29, 0, t, t + 0.9); ink(LAMP, 0.5 * k, 1.3); } for (const [x, y, w] of O) cloud(x, y, w, { a: k * 0.97, lit: 0.16, dark: '#1c2849' });
    },

    three({ s, now }) {
      // 三朵云，三样用处：左边落闪电打下来，中间给没人住的地下雨，右边的雨落在人家的田里
      const F = 204, K1 = [ramp(s, 0.3, 2), ramp(s, 2.4, 4.4), ramp(s, 4.8, 7)], t = Math.max(flash(now, 0.8, 2.6), 0.6); sky(0.45); K.hills(F - 3, L, R, 0.6); ground(F); for (const [n, x] of [72, 200, 328].entries()) cloud(x, 64 + (n === 1 ? -10 : 0), 60, { lit: n === 0 ? t * K1[0] * 0.8 : 0.15, dark: n === 0 ? '#10172e' : '#1b2748' }); bolt(72, 84, 66, F - 34, 6, K1[0], t, 2.6); path([[42, F + 2], [48, F - 30], [60, F - 36 + 8 * K1[0]], [68, F - 20], [76, F - 34 + 6 * K1[0]], [92, F - 28], [96, F + 2]]); g.closePath(); fill('#3a2f42'); ink(RED, 0.9, 1.4); for (let n = 0; n < 5; n++) { const u = emod(now * 0.5 + n / 5, 1); ell(66 + (EA[n][0] - 0.5) * 30, F - 34 - u * 26, 1.5, 1.5); fill(`rgba(${RED},${K1[0] * (1 - u)})`); }
      rain(82, F + 6, now, K1[1], { n: 30, x0: 160, x1: 240, tilt: -2, len: 11 }); for (let n = 0; n < 9; n++) { N.plant(n % 2 ? 'grass' : 'flower', 158 + n * 10.5, F + 6 + (n % 3) * 7, 0.95 * K1[1], now, n); } rain(92, F + 6, now, K1[2], { n: 30, x0: 288, x1: 368, tilt: -2, len: 11 }); house(346, F + 2, 22, 30, 1); man(306, F - 4, 6, LAMP, now); for (let n = 0; n < 8; n++) N.plant('wheat', 286 + n * 11, F + 22 + (n % 2) * 9, 0.75 * (0.25 + 0.75 * K1[2]), now, n); for (const [n, x] of [[0, -150], [1, -290], [2, 520], [3, 680]]) cloud(x, 58 + n * 5, 66, { dark: '#141c37' });
    },

    stand({ s, now }) {
      // 约伯停住不动，整片天在他头上走
      const F = 226, k = ramp(s, 0.3, 2.4); sky(0.35); for (let r = 4; r >= 0; r--) bank(178 - r * 38, 44 + r * 12, now, { a: 0.95, v: 14 + r * 9, seed: r * 41, dark: ['#1f2b4e', '#1a2445', '#151e3a', '#111930', '#0d1328'][r], lit: (n) => (n % 7 === r ? 0.55 * flash(now, r * 0.6, 3.4) + 0.15 : 0) }); K.hills(F - 3, L, R, 0.5); ground(F); glow(200, F - 10, 90, 50, GOLD, 0.4 * k); man(200, F - 9, 10.5, GOLD, now); ell(200, F + 6, 24, 5); ink(GOLD, 0.75 * k, 1.3); gust(F, now, 0.7);
    },

    inside({ s, now }) {
      // 剖开一朵云看里面：光在里头攒着，一处一处点着，最后闪出来
      const k = ramp(s, 0.4, 3.4), t = Math.max(flash(now, 3.6, 2.8, 0.8), 0.75 * ramp(s, 5, 6.6)); sky(0.3); roof(6, now, { v: 6, layers: 2 }); cloud(200, 122, 168, { lit: 0.2 + 0.7 * t, dark: '#1a2546' }); g.save(); g.beginPath(); g.ellipse(200, 118, 132, 60, 0, 0, TAU); g.clip(); for (let n = 0; n < 9; n++) { const [a, b, c] = EA[n + 14], on = ramp(k, n / 11, n / 11 + 0.3), x = 96 + a * 208, y = 82 + b * 66; glow(x, y, 44 + c * 20, 30 + c * 12, HOLY, on * (0.4 + 0.3 * Math.sin(now * 5 + n * 2)) + 0.4 * t); } for (let n = 0; n < 5; n++) { const [a, b] = EA[n + 14], [c, d] = EA[n + 15]; bolt(96 + a * 208, 82 + b * 66, 96 + c * 208, 82 + d * 66, n + 50, k, 0.45 + 0.5 * t, 1.3); } g.restore(); bolt(150, 158, 118, 262, 61, 1, t, 2.6); bolt(262, 156, 300, 262, 63, 1, t * 0.9, 2.2); ground(256);
    },

    hang({ s, now }) {
      // 载满水的云停在空中，底下什么也没有托着；旁边一块石头往上抛，立刻掉下来
      const F = 214; sky(0.45); K.hills(F - 3, L, R, 0.7); ground(F); roof(4, now, { v: 6, layers: 1 }); const y = 104 + Math.sin(now * 0.7) * 2.6; cloud(196, y, 128, { lit: 0.22, dark: '#17213f' }); cloud(196, y + 14, 96, { lit: 0.1, dark: '#121a34' }); for (let n = 0; n < 7; n++) { const x = 116 + n * 27; for (let m = 0; m < 3; m++) seg(x, y + 52 + m * 6, x, y + 55 + m * 6, LAMP, 0.4 - m * 0.1, 1); } ell(196, F + 12, 116, 11); fill('rgba(3,6,14,0.6)'); const u = s >= 6.9 ? 1 : emod(s / 2.3, 1), h = Math.sin(Math.PI * u) * 74; at(338, F - 5 - h, u * 3, () => { path([[-9, 6], [-7, -5], [3, -8], [10, 0], [6, 7]]); g.closePath(); fill('#3a4468'); ink(PALE, 1, 1.4); }); for (let m = 1; m < 5; m++) if (h > m * 14) seg(338, F - h + m * 11, 338, F - h + m * 11 + 5, PALE, 0.5, 1); man(70, F - 6, 7.5, GOLD, now);
    },

    south({ s, now }) {
      // 南风：地上静得没有动静，热气往上浮；挂在杆上的衣服一动不动，烫得发红
      const F = 198, k = ramp(s, 0.4, 4.4); sky(0.6); K.hills(F - 3, L, R, 0.8); const q = g.createLinearGradient(0, 40, 0, F); q.addColorStop(0, 'rgba(206,120,70,0)'); q.addColorStop(1, `rgba(206,120,70,${0.5 * k})`); g.fillStyle = q; g.fillRect(L, 40, R - L, F - 40); ground(F); for (let n = 0; n < 30; n++) { const x = L + 20 + n * 42, P = []; for (let m = 0; m <= 20; m++) P.push([x + Math.sin(m * 0.7 - now * 2 + n) * 3.6, F + 40 - m * 6.4]); path(P); ink(ELIPHAZ, 0.42 * k, 1.2); } for (const x of [128, 272]) seg(x, F + 12, x, 84, '214,170,122', 1, 4); seg(116, 88, 284, 88, '214,170,122', 1, 3.6); const C = [[142, 88], [258, 88], [256, 178], [222, 182], [180, 179], [144, 181]]; path(C); g.closePath(); const c = Math.round(lerp(54, 146, k)); fill(`rgb(${c},${Math.round(lerp(66, 78, k))},${Math.round(lerp(106, 66, k))})`); ink(k > 0.5 ? ELIPHAZ : PALE, 1, 1.6); for (let n = 1; n < 6; n++) seg(142 + n * 19, 90, 143 + n * 18.6, 178, '255,214,170', 0.35, 1); for (const v of [160, 167]) seg(144, v, 256, v, GOLD, 0.8, 1.3); glow(200, 136, 110, 80, ELIPHAZ, 0.4 * k); man(330, F - 2, 8.5, GOLD, now);
    },

    mirror({ s, now }) {
      // 天空铺开，是一整片磨亮的金属，照得出底下的大地
      const F = 206, k = ramp(s, 0.4, 4.4), X = 660 * k; sky(0.4); K.hills(F - 3, L, R, 0.8); ground(F); g.save(); ell(200, -20, X * 1.15, X * 0.9); g.clip(); const D = (x) => 128 + ((x - 200) / 420) ** 2 * 46, P = []; for (let x = L; x <= R; x += 10) P.push([x, D(x)]); path(P); g.lineTo(R, -400); g.lineTo(L, -400); g.closePath(); const q = g.createLinearGradient(0, -60, 0, 140); q.addColorStop(0, '#5d482c'); q.addColorStop(0.55, '#a68450'); q.addColorStop(1, '#dcc08a'); g.fillStyle = q; g.fill(); path(P); ink('255,240,206', 1, 2.6); path(P.map(([x, y]) => [x, y - 6])); ink('255,240,206', 0.5, 1); g.save(); path(P); g.lineTo(R, -400); g.lineTo(L, -400); g.closePath(); g.clip(); // 倒过来的山影与光
      const H = []; for (let x = L; x <= R; x += 8) H.push([x, D(x) - 14 - 16 * Math.abs(Math.sin(x * 0.011 + 1)) - 8 * Math.sin(x * 0.027)]); path(H); ink('70,48,28', 0.6, 1.6); glow(200, 92, 70, 40, HOLY, 0.7); ell(200, 98, 8, 8); fill('rgba(255,244,214,0.9)'); const w = emod(now * 0.12, 1); for (const [d, a] of [[0, 0.45], [34, 0.25]]) { path([[L + w * 1300 + d, -120], [L + w * 1300 + 40 + d, -120], [L + w * 1300 - 60 + d, 200], [L + w * 1300 - 100 + d, 200]]); g.closePath(); fill(`rgba(255,250,232,${a})`); } g.restore(); g.restore(); man(200, F - 6, 8.5, GOLD, now); man(240, F - 3, 5.6, ELIHU, now);
    },

    dark({ s, now }) {
      // 黑下来，话摆出去就看不见了：一块块泥板摆到手边那一小圈光外面，就没进黑里
      const F = 188, k = ramp(s, 0.3, 3); sky(1 - 0.85 * k); ground(F); roof(60, now, { v: 12, layers: 4, a: 0.9 }); g.fillStyle = `rgba(2,4,10,${0.62 * k})`; g.fillRect(L, -400, R - L, 1100); glow(126, 210, 120, 46, ELIHU, 0.4); man(100, 204, 9.5, ELIHU, now); man(66, 220, 6, GOLD, now); for (let n = 0; n < 7; n++) { const on = ramp(s, 0.6 + n * 0.55, 1.4 + n * 0.55), a = on * cl(1.12 - n * 0.2); at(134 + n * 30, 222 - (n % 2) * 5, 0, () => dim(a, () => { path([[-10, 6], [-8, -9], [10, -10], [11, 5]]); g.closePath(); fill('#8a6a56'); ink('255,226,190', 1, 1.2); for (const v of [-5, -1, 3]) seg(-5, v, 7, v - 0.4, '58,38,34', 1, 1.2); })); }
    },

    swallow({ s, now }) {
      // 一点光走到大黑云张开的口前面，停住，退回来
      const F = 214, k = ramp(s, 0.4, 3), b = ramp(s, 4, 6.4); sky(0.3); K.hills(F - 3, L, R, 0.5); ground(F); for (let r = 0; r < 4; r++) for (let m = 0; m < 9; m++) { const t = -1.9 + m * 0.52, d = 96 + r * 40; cloud(330 + Math.cos(t + Math.PI) * d + Math.sin(now * 0.8 + m) * 3, 128 + Math.sin(t + Math.PI) * d * 0.72, 40 + r * 9, { dark: ['#18213e', '#131b35', '#0f162c', '#0c1226'][r] }); } { path([[252, 150], [270, 118], [300, 98], [352, 86], [420, 78], [520, 92], [540, 180], [430, 200], [350, 192], [296, 182]]); g.closePath(); fill('#020309'); for (const [x, y, w] of [[286, 92, 38], [334, 74, 46], [400, 66, 50], [292, 192, 38], [350, 204, 46], [420, 206, 50], [262, 116, 22], [264, 172, 22]]) cloud(x + Math.sin(now * 0.8 + x) * 2, y, w, { dark: '#18213e' }); } for (let n = 0; n < 14; n++) { const u = emod(now * 0.35 + n / 14, 1), [a] = EA[n + 9], P = bez(120 - a * 80, 90 + a * 120, 220, 130 + a * 40, 318, 136, 20), i = Math.floor(u * 16); path(P.slice(i, i + 4)); ink(PALE, 0.75 * Math.sin(Math.PI * u), 1.3); } man(lerp(lerp(40, 220, k), 108, b), F - 8, lerp(9, 7, b), ELIHU, now); ring(220, F - 8, 9, ELIHU, 0.6 * b, 1.1);
    },

    swept({ s, now }) {
      // 风从左到右扫过，云一片片推走，后面的天是亮的
      const F = 214, k = ramp(s, 1, 6), X = lerp(-380, 470, k); sky(1); { const q = g.createLinearGradient(0, -80, 0, F); q.addColorStop(0, `rgba(120,150,214,${0.35 * k})`); q.addColorStop(1, `rgba(${HOLY},${0.55 * k})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 400 + F); } glow(170, 60, 240 * k, 110 * k, HOLY, 0.9 * k); K.hills(F - 3, L, R, 0.8); ground(F); for (let r = 0; r < 4; r++) for (let m = 0; m < 17; m++) { const x0 = L - 40 + m * 80 + r * 24, x = Math.max(x0, X + (m + r) * 9 + EA[m + r * 17][0] * 60); if (x < R + 90) cloud(x, 128 - r * 36 + (m % 2) * 8, 62, { lit: cl(1 - (x - X) / 130) * 0.7, dark: ['#18213e', '#131b35', '#0f162c', '#0c1226'][r] }); } for (let n = 0; n < 14; n++) { const [a, b, c] = EA[n + 44], P = [], y = 6 + a * 160, e = X - 10 + b * 40; for (let m = 0; m <= 20; m++) P.push([e - 190 + m * 9.5, y + Math.sin(m * 0.32 + now * 3 + n) * 5]); path(P); ink('255,255,255', 0.65 * Math.sin(Math.PI * cl(k * 0.94 + 0.03)) + 0.1, 1.4); } group(now, 170, F + 6, 0.62);
    },

    north({ s, now }) {
      // 金光从北边的地平线后面起来，山成了黑影，地也染金了；底下的人光都小了
      const F = 176, k = ramp(s, 0.4, 6), p = 0.94 + 0.06 * Math.sin(now * 1.7); sky(1 - 0.4 * k); const q = g.createLinearGradient(0, -120, 0, F); q.addColorStop(0, 'rgba(231,191,106,0)'); q.addColorStop(0.55, `rgba(231,170,84,${0.38 * k})`); q.addColorStop(1, `rgba(255,218,140,${0.95 * k * p})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 400 + F); for (let n = 0; n < 15; n++) { const t = -Math.PI * (0.06 + n * 0.063), w = 0.026 + EA[n][0] * 0.03, r = 260 + EA[n][1] * 260; path([[200, F], [200 + Math.cos(t - w) * r * 1.5, F + Math.sin(t - w) * r * 0.8], [200 + Math.cos(t + w) * r * 1.5, F + Math.sin(t + w) * r * 0.8]]); g.closePath(); fill(`rgba(255,226,158,${k * (0.12 + 0.08 * Math.sin(now * 0.9 + n * 1.7))})`); } glow(200, F, 330 * k, 120 * k, HOLY, 0.95 * p); bank(8, 70, now, { v: 14, a: 0.95, dark: '#2a2436', lit: () => 0.35 * k }); g.save(); g.globalAlpha = 1; const H = []; for (let x = L; x <= R; x += 7) H.push([x, F - 6 - 15 * Math.abs(Math.sin(x * 0.012 + 0.6)) - 6 * Math.sin(x * 0.034)]); path(H); g.lineTo(R, F + 2); g.lineTo(L, F + 2); g.closePath(); fill('#0f1428'); path(H); ink('255,226,158', k, 1.8); g.restore(); g.fillStyle = '#111a33'; g.fillRect(L, F, R - L, 500); for (let n = 0; n < 9; n++) { const y = F + 3 + n * n * 1.5; seg(200 - (150 + n * 70) * k, y, 200 + (150 + n * 70) * k, y, GOLD, k * (0.85 - n * 0.08), 1.5); } group(now, 200, 228, 0.62);
    },

    seek({ s, now }) {
      // 一点点小光在大地上各处找，走到哪里都没找着；上面的光一直在，看不到边。天平是平的
      const F = 138, k = ramp(s, 0.3, 6.4); sky(0.7); { const q = g.createLinearGradient(0, -120, 0, F); q.addColorStop(0, `rgba(${HOLY},0.6)`); q.addColorStop(1, `rgba(${GOLD},0.22)`); g.fillStyle = q; g.fillRect(L, -400, R - L, 400 + F); } bank(20, 76, now, { v: 18, a: 0.9, dark: '#241f34', lit: () => 0.3 }); K.hills(F, L, R, 1); ground(F); for (let n = 0; n < 16; n++) { const [a, b, c] = EA[n + 122], x0 = -260 + n * 58, y0 = F + 16 + b * 76, P = []; for (let m = 0; m <= 30; m++) { const u = m / 30; P.push([x0 + Math.sin(u * 7 + n) * 34 + (a - 0.5) * 60 * u, y0 + Math.sin(u * 11 + n * 2) * 9]); } for (let m = 0; m < 30; m += 2) if (m / 30 < k) { ell(P[m][0], P[m][1] + 5, 1.7, 1); fill(`rgba(${LAMP},0.5)`); } man(...along(P, k), 3.6 + c * 2, LAMP, now); } J.scale(200, 128, 52, Math.sin(now * 0.8) * 0.012); glow(200, 150, 90, 60, HOLY, 0.35);
    },

    end({ s, now }) {
      // 人的光都低下来；天上的云和风开始往一处转，北边透着金光。旋风还没有来
      const F = 214, k = ramp(s, 0.4, 7), a0 = now * 0.34; sky(0.35); glow(200, F - 20, 460, 110, GOLD, 0.5); { const O = []; for (const [r, n, z] of [[430, 16, 74], [290, 13, 60], [170, 9, 46]]) for (let m = 0; m < n; m++) { const t = (m / n) * TAU + a0 * (1.5 - r / 460) * (0.4 + 0.6 * k); O.push([200 + Math.cos(t) * r, 66 + Math.sin(t) * r * 0.2, z * (0.8 + EA[(m + r) % 400][0] * 0.4), Math.sin(t)]); } O.sort((a, b) => a[1] - b[1]); glow(200, 62, 150, 34, HOLY, 0.85 * k); for (const [x, y, w, d] of O) cloud(x, y, w, { lit: 0.12 + 0.3 * k * cl(1 - Math.abs(x - 200) / 260), dark: d > 0 ? '#1a2240' : '#10172e' }); for (let n = 0; n < 9; n++) { const r = 120 + n * 34, t = a0 * 2.4 + n * 1.3; ell(200, 78, r, r * 0.2, 0, t, t + 1.3); ink(LAMP, 0.6 * k, 1.4); } }
      K.hills(F - 3, L, R, 0.8); ground(F); gust(F, now, k, { v: 0.5, up: 60 }); FRIENDS.forEach((c, n) => man(82 + n * 24, F + 4 + (n % 2) * 5, 5.4, c, now, 0, 1 - 0.3 * k)); at(200, F, 0, () => { g.scale(0.8, 0.8); J.heap(0, -26, 70, 28); }); man(200, F - 28, 6.6, GOLD, now); man(300, F + 3, lerp(7, 5, k), ELIHU, now, 1 - ramp(s, 1, 3.4), 1 - 0.3 * k);
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
