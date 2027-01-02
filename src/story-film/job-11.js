// 《约伯记》第 11 章的画面：琐法第一次说话。灰堆那一场只在开头；其余画他说的：比天高、比阴间深、比大地长、比海宽；野驴的驹子；丢得远远的石头；流走的水；比正午还亮的日子。
// 谁是哪种光见 job-kit.js：约伯 = 金，琐法 = 淡紫，恶人与罪恶 = 红，别的人 = 蓝白；上帝只是上面来的光。共用画法在 job-8.js 的 art()。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ELIPHAZ, HOLY, RED, ZOPHAR } from './job-kit.js';
import { CLAY, GREEN, RND, STRAW, WATER, art, mod } from './job-8.js';

export const BEATS = [
  { at: '现在轮到第三个朋友', set: 'sit', dur: 6, p: {} },
  { at: '这么多话', set: 'words', dur: 7.5, p: {} },
  { at: '我的道理是纯净的', set: 'pure', dur: 7, p: {} },
  { at: '但愿上帝肯说话', set: 'speak', dur: 7.5, p: {} },
  { at: '因为真智慧有两面', set: 'sides', dur: 7.5, p: {} },
  { at: '上帝还替你忘掉了一部分', set: 'forgot', dur: 7.5, p: {} },
  { at: '像天一样高', set: 'high', dur: 8, p: {} },
  { at: '比阴间还深', set: 'deep', dur: 8, p: {} },
  { at: '它的尺度比大地还长', set: 'wide', dur: 8, p: {} },
  { at: '把人关起来', set: 'shut', dur: 8, p: {} },
  { at: '他认得虚假的人', set: 'know', dur: 7.5, p: {} },
  { at: '得等到野驴的驹子', set: 'foal', dur: 8, p: {} },
  { at: '向他伸开双手', set: 'open', dur: 7, p: {} },
  { at: '把它丢得远远的', set: 'throw', dur: 7.5, p: {} },
  { at: '你会站得稳稳的', set: 'firm', dur: 7.5, p: {} },
  { at: '已经流走的水', set: 'stream', dur: 8, p: {} },
  { at: '比正午还亮', set: 'noon', dur: 8, p: {} },
  { at: '四处看一看', set: 'rest', dur: 8, p: {} },
  { at: '许多人来讨你的欢心', set: 'favor', dur: 8, p: {} },
  { at: '他们没有地方可逃', set: 'wicked', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K;
  const { above, along, bez, body, circle, dim, field, glow, ground, gust, heap, house, part, plain, rock, shape, sheep, soul, tent, tree, tuft } = art(K);
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  /** 野驴，头朝右；foal 是驹子（腿长、身子短、耳朵大） */
  const onager = (x, y, k, now, { f = 1, foal = 0, low = 0, legs = 1 } = {}) => at(x, y, 0, () => { g.scale(k * f, k); const B = foal ? '#a5825c' : '#8f6c4a', B2 = '#e6d3b0', E = '240,208,160', h = foal ? 34 : 30, w = foal ? 20 : 29; at(0, 0, 0, () => { g.scale(1, legs); for (const [u, c] of [[-w * 0.72, '#6d5038'], [w * 0.62, '#6d5038'], [-w * 0.52, B], [w * 0.82, B]]) { path([[u, -h + 4], [u + (u < 0 ? -2.4 : 0.6), -h * 0.48], [u + 0.6, -2]]); ink(E, 1, 6.4); path([[u, -h + 4], [u + (u < 0 ? -2.4 : 0.6), -h * 0.48], [u + 0.6, -2]]); ink(c === B ? '143,108,74' : '109,80,56', 1, 4.4); seg(u - 1, -1, u + 3.4, -1, '40,28,30', 1, 3.4); } });
    at(0, h * (1 - legs), 0, () => { g.beginPath(); g.moveTo(-w, -h - 12); g.quadraticCurveTo(-w - 9, -h - 4, -w - 7 + Math.sin(now * 1.8) * 2, -h + 12); ink(E, 1, 1.8); ell(-w - 7 + Math.sin(now * 1.8) * 2, -h + 15, 2.4, 5); fill('#3a2a26'); body([[-w, -h - 10], [-w * 0.4, -h - 21, w * 0.5, -h - 17], [w * 0.9, -h - 16, w * 1.02, -h - 8], [w * 1.04, -h + 4, w * 0.7, -h + 6], [0, -h + 11, -w * 0.7, -h + 6], [-w * 1.15, -h + 2, -w, -h - 10]], B, E, 1, 1.4); body([[-w * 0.66, -h + 4], [0, -h - 1, w * 0.66, -h + 4], [0, -h + 12, -w * 0.66, -h + 4]], B2, E, 0.3, 0.6);
      at(w * 0.86, -h - 12, low, () => { body([[-8, 7], [2, -14, 9, -26], [16, -34, 24, -28], [32, -22, 37, -13], [38, -7, 32, -7], [24, -9, 18, -13], [13, -2, 8, 9]], B, E, 1, 1.4); body([[29, -19], [36, -14, 37, -10], [35, -6, 30, -8], [27, -13, 29, -19]], B2, E, 0.7, 0.8); for (const [a, q] of [[12, -0.16], [18, 0.2]]) at(a, -30, q + Math.sin(now * 1.3 + a) * 0.05, () => { body([[-3, 1], [-6, -11, 0, foal ? -21 : -18], [6, -11, 3, 1]], B, E, 1, 1.2); }); ell(23.5, -21.5, 1.5, 1.5); fill('#160e12'); for (let n = 0; n < 6; n++) seg(8 - n * 2.6, -27 + n * 5.4, 3 - n * 2.8, -30 + n * 5.2, '74,52,42', 1, 2.4); }); seg(-w * 0.8, -h - 15, w * 0.6, -h - 16.6, '74,52,42', 0.9, 1.6); }); });
  return {
    sit({ s, now }) { plain(214, now); circle(now, { who: s > 1.6 ? 4 : 0, talk: ramp(s, 1.6, 3) }); },

    words({ s, now }) {
      // 约伯的话一句接一句堆过来，在琐法面前堆成一堵；琐法顶着它回话
      const F = 214, k = ramp(s, 0.2, 5), ans = ramp(s, 4.8, 6.4); plain(F, now); heap(322, 188, 66, 26); soul(322, 179, 6.2, GOLD, now, { talk: 1 - 0.4 * ans }); soul(66, F - 7, 6.6, ZOPHAR, now, { talk: ans });
      for (let n = 0; n < 150; n++) { const [u, v, w] = RND[n], t = cl(k * 1.9 - (n / 150) * 0.95), X = 106 + u * 66 + (n % 3) * 7, layer = Math.floor(n / 14), Y = F + 5 - layer * 9.6 - v * 4, x = lerp(312, X, t), y = lerp(176, Y, t) - Math.sin(Math.PI * t) * (54 + w * 40); if (t <= 0) continue; const lx = 12 + w * 14; at(x, y, (1 - t) * 0.4 + (v - 0.5) * 0.12, () => { path(Array.from({ length: 12 }, (_, m) => [(m / 11 - 0.5) * lx * 1.5, Math.sin(m * 1.25 + n + (t < 1 ? now * 5 : now * 0.8)) * 2.6])); ink(n % 4 ? GOLD : '255,232,180', 0.95, 1.7); }); }
      if (ans > 0.02) for (let n = 0; n < 3; n++) { const t = mod(now * 0.35 + n / 3, 1); path(Array.from({ length: 13 }, (_, m) => [80 + t * 16, F - 36 + m * 4.6])); ink(ZOPHAR, ans * (1 - t), 1.8); }
    },

    pure({ s, now }) {
      // 一盆清水，一点杂质也没有，看得见盆底；金光映在水里，一样清
      const F = 218, k = ramp(s, 0.6, 5); plain(F, now); above(0.35, 200, F); body([[108, F - 50], [116, F + 2, 166, F + 12], [234, F + 12], [284, F + 2, 292, F - 50]], '#39435f', PALE, 1, 1.8); ell(200, F - 50, 92, 25); fill('#1c2640'); ink(PALE, 1, 1.8); g.save(); ell(200, F - 47, 86, 21); g.clip(); g.fillStyle = `rgb(${lerp(62, 74, k)},${lerp(82, 128, k)},${lerp(104, 188, k)})`; g.fillRect(100, 100, 200, 120);
      for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 50], q = 1 - cl(k * 1.4 - w * 0.4); if (q > 0.02) { ell(118 + u * 164, F - 64 + v * 36 + (1 - q) * 12, 2.4, 1.6); fill(`rgba(84,66,58,${q})`); } } for (let n = 0; n < 3; n++) { const t = mod(now * 0.2 + n / 3, 1); ell(200, F - 46, 80 * t, 19 * t); ink(LAMP, 0.75 * (1 - t), 1.2); } glow(200, F - 42, 40, 15, GOLD, k); ell(200, F - 42, 7, 4.4); fill(`rgba(255,226,158,${0.9 * k})`); g.restore(); soul(200, F - 92, 7.6, GOLD, now); if (k > 0.5) for (const [x, y] of [[132, F - 60], [262, F - 58], [240, F - 36]]) { const q = 5 * (0.7 + 0.3 * Math.sin(now * 2 + x)) * (k * 2 - 1); seg(x - q, y, x + q, y, HOLY, 1, 1.1); seg(x, y - q, x, y + q, HOLY, 1, 1.1); }
    },

    speak({ s, now }) {
      // 厚云从中间让开，光从上面下来，声音一层层落到他面前
      const F = 218, k = ramp(s, 0.8, 4); plain(F, now, { clear: 0.6 }); above(k, 200, F); g.save(); g.translate(0, 30); clouds(1, 74 * k); g.restore(); g.save(); g.translate(-46, 60); clouds(0.95, 92 * k); g.restore(); heap(200, 193, 76, 26); soul(200, 184, 6.4, GOLD, now);
      for (let n = 0; n < 7; n++) { const t = mod(now * 0.16 + n / 7, 1), y = lerp(-10, 172, t), w = 26 + t * 66; path(Array.from({ length: 25 }, (_, m) => { const u = m / 24 * 2 - 1; return [200 + u * w, y + Math.sin(m * 1.1 + now * 3 + n) * 2.6 * (1 - Math.abs(u))]; })); ink(HOLY, k * Math.sin(Math.PI * t), 1.8); }
    },

    sides({ s, now }) {
      // 一幅厚布挂在横杆上：先只看得见素的一面；慢慢翻过去，背面织满了花样
      const F = 224, k = ramp(s, 1.8, 5), c = Math.cos(Math.PI * k), W = 78 * Math.abs(c) + 2, back = c < 0; plain(F, now); above(0.55, 200, F); soul(56, F - 6, 6, GOLD, now); light(28, F - 2, 5, ZOPHAR, 0.9); for (const x of [104, 296]) seg(x, F + 8, x, 36, CLAY, 1, 4.4); seg(94, 42, 306, 42, CLAY, 1, 5.4);
      const x0 = 200 - W, x1 = 200 + W, y0 = 48, y1 = 188 + Math.sin(now) * 1.4; body([[x0, y0], [x1, y0], [x1 + 3, y1], [200, y1 + 5, x0 - 3, y1]], back ? '#6a3040' : '#4c5168', back ? GOLD : PALE, 1, 1.6); for (let n = 0; n < 7; n++) seg(lerp(x0, x1, (n + 0.5) / 7), 42, lerp(x0, x1, (n + 0.5) / 7), 50, STRAW, 1, 2.4);
      if (!back) for (let n = 1; n < 18; n++) seg(x0 + 2, y0 + n * 7.8, x1 - 2, y0 + n * 7.8, PALE, 0.2, 0.7); else { for (let r = 0; r < 7; r++) { const y = 60 + r * 18.5; seg(x0, y + 9, x1, y + 9, GOLD, 0.8, 1.2); for (let n = 0; n < 8; n++) { const X = lerp(x0, x1, (n + 0.5) / 8), z = W / 78, C = ['#e0a94e', '#5fa8a0', '#d8745a', '#e8dcc0'][(n + r) % 4]; path(r % 2 ? [[X, y - 5], [X + 7 * z, y + 1], [X, y + 6], [X - 7 * z, y + 1]] : [[X - 7 * z, y + 5], [X, y - 5], [X + 7 * z, y + 5]]); g.closePath(); fill(C); } } glow(200, 118, 116, 90, GOLD, 0.4 * ramp(k, 0.6, 1)); } for (let n = 0; n < 15; n++) { const X = lerp(x0, x1, n / 14); seg(X, y1 + 1, X + Math.sin(now * 1.4 + n) * 1.4, y1 + 11, back ? GOLD : PALE, 0.9, 1.4); }
    },

    forgot({ s, now }) {
      // 一堆红石子（罪孽的数目）；上面的光拿走一部分，剩下的还在
      const F = 214, k = ramp(s, 1.6, 6); plain(F, now); above(0.35 + 0.6 * k, 214, F); soul(84, F - 6, 7, GOLD, now); let n = 0; const S = []; for (let r = 0; r < 6; r++) for (let m = 0; m < 10 - r * 1.6; m++) { S.push([214 - (9.6 - r * 1.6) * 8.2 + m * 16.6 + (RND[n][0] - 0.5) * 5, F + 7 - r * 12 + (RND[n][1] - 0.5) * 3, n]); n++; }
      S.forEach(([x, y, m]) => { const take = m > S.length - 15, t = take ? cl(k * 1.7 - (S.length - m) * 0.045) : 0, Y = y - t * 190, X = x + Math.sin(t * 5 + m) * 13; dim(1 - ramp(t, 0.35, 0.95), () => body([[X - 8.6, Y], [X - 8, Y - 9, X, Y - 9.6], [X + 8, Y - 9, X + 8.6, Y - 1], [X + 5, Y + 4, X - 8.6, Y]], '#7a3830', RED, 1, 1.3)); if (t > 0.05 && t < 1) light(X, Y - 4, 2.6, HOLY, 0.8 * Math.sin(Math.PI * t)); }); for (let m = 0; m < 9; m++) { const t = mod(now * 0.12 + m / 9, 1); ell(214 + Math.sin(m * 2.1) * 34, 150 - t * 130, 1.8, 1.8); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * t)})`); }
    },

    high({ s, now }) {
      // 一直往上：越过屋顶、山顶、云、星星，线还在往上走，看不到头
      const k = cl(s / 7), e = ease(k), D = e * 560; g.save(); g.fillStyle = '#060a18'; g.fillRect(L, -420, R - L, 1200); const q = g.createLinearGradient(0, -420, 0, 300); q.addColorStop(0, '#050814'); q.addColorStop(1, `rgb(${lerp(28, 9, e)},${lerp(44, 14, e)},${lerp(80, 34, e)})`); g.fillStyle = q; g.fillRect(L, -420, R - L, 1100);
      for (let n = 0; n < 230; n++) { const [u, v, w] = RND[n % 400], y = mod(v * 420 + D * (0.18 + w * 0.3) * 1.4, 420) - 120, x = L + ((u + n * 0.137) % 1) * (R - L), r = 0.6 + w * 1.5; light(x, y, r, n % 7 ? LAMP : HOLY, 0.35 + 0.65 * e); } g.translate(0, D); hills(222, L, R, 1); ground(222); for (const [x, z] of [[90, 0.9], [306, 0.8], [-70, 0.9], [470, 0.9]]) house(x, 228, z, 1); tree(350, 226, 1.3, now); tree(40, 228, 1.2, now);
      body([[210, 224], [252, 130], [276, 104], [300, 46], [318, 84], [342, 118], [404, 224]], '#1c2748', PALE, 0.95, 1.4); body([[284, 84], [300, 46], [318, 84], [306, 78], [298, 90]], '#c4d0ee', LAMP, 1, 1); g.translate(0, -150); clouds(1); g.translate(60, -44); clouds(0.9); g.restore();
      const y = lerp(196, 92, ramp(k, 0, 0.35)); seg(150, 222 + D, 150, y, GOLD, 0.95, 1.8); light(150, y, 6.8, GOLD, 1); for (let n = 1; n < 5; n++) light(150, y + n * 11, 4 - n * 0.6, GOLD, 0.45 - n * 0.08); for (let n = 0; n < 9; n++) { const t = mod(n / 9 - now * 0.16, 1); seg(150, y - 14 - t * 120, 150, y - 20 - t * 120, HOLY, 0.85 * (1 - t), 1.6); }
    },

    deep({ s, now }) {
      // 从地面放一根绳子下去：过了土、过了石头、过了阴间那些暗的圈，绳子放完了，底下还是黑的
      const k = cl(s / 6.8), D = ease(cl(k * 1.12 - 0.08)) * 430; g.save(); g.translate(0, -D); sky(1); hills(120, L, R, 1); g.fillStyle = '#1c1722'; g.fillRect(L, 120, R - L, 900); seg(L, 120, R, 120, CLAY, 1, 1.6); for (let n = 0; n < 160; n++) { const [u, v, w] = RND[n]; ell(L + u * (R - L), 128 + v * 170, 1.4, 1); fill(`rgba(${CLAY},0.35)`); } for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 30], x = L + ((u + n * 0.09) % 1) * (R - L); if (Math.abs(x - 200) > 32) rock(x, 190 + v * 110, 12 + w * 14, 12 + w * 12, PALE, '#2a3048'); }
      g.fillStyle = '#080a14'; g.fillRect(L, 312, R - L, 800); path(Array.from({ length: 63 }, (_, n) => [L + n * 20, 312 + Math.sin(n * 0.9) * 5])); ink(PALE, 0.8, 1.6); for (let n = 0; n < 70; n++) { const [u, v, w] = RND[n + 120]; const x = L + ((u + n * 0.031) % 1) * (R - L); ring(x + Math.sin(now * 0.4 + n) * 2, 336 + v * 150, 3.4 + w * 2.2, LAMP, 0.55, 1.2); } path(Array.from({ length: 63 }, (_, n) => [L + n * 20, 512 + Math.sin(n * 0.8 + 2) * 5])); ink(PALE, 0.55, 1.3); const q = g.createLinearGradient(0, 512, 0, 660); q.addColorStop(0, '#05070e'); q.addColorStop(1, '#000'); g.fillStyle = q; g.fillRect(L, 516, R - L, 600);
      const y = lerp(140, 604, ease(k)); body([[178, 120], [184, 104], [216, 104], [222, 120]], '#3a2c30', CLAY, 1, 1.3); path(Array.from({ length: 80 }, (_, n) => [200 + Math.sin(n * 0.2 + now) * 2.4, 108 + n / 79 * (y - 108)])); ink(STRAW, 1, 2.2); body([[193, y], [189, y + 14], [200, y + 23], [211, y + 14], [207, y]], '#4b5472', LAMP, 1, 1.4); soul(236, 112, 6, GOLD, now); g.restore(); glow(200, y - D + 6, 46, 40, STRAW, 0.35);
    },

    wide({ s, now }) {
      // 一根量地的绳子拉过平原、拉过海，到了绳头，外面还有
      const F = 108, k = ramp(s, 0.4, 5.6), out = ramp(s, 5.2, 7); sky(0.9); hills(F, L, R, 0.9); g.fillStyle = '#131b34'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, PALE, 0.7, 1.2); const sh = (x) => F + 58 + Math.sin(x * 0.017) * 9 + Math.sin(x * 0.05) * 3; for (const [x, y, z] of [[74, 146, 0.5], [120, 138, 0.42], [330, 144, 0.5], [-80, 146, 0.55], [520, 146, 0.55]]) house(x, y, z, 1); for (const [x, y] of [[36, 142], [200, 138], [266, 146], [382, 140], [-190, 144], [640, 142]]) tree(x, y, 0.62, now);
      path([[L, 500], ...Array.from({ length: 63 }, (_, n) => [L + n * 20, sh(L + n * 20)]), [R, 500]]); g.closePath(); fill('#1d3a63'); for (let r = 0; r < 7; r++) { path(Array.from({ length: 125 }, (_, n) => { const x = L + n * 10; return [x, sh(x) + r * 12 + r * r * 0.6 + Math.sin(x * 0.07 + now * 1.2 + r) * 1.8]; })); ink(WATER, r ? 0.5 : 1, r ? 1 : 1.6); }
      const P = bez(20, 128, 96, 260, 338, 206, 60); line(P, k, STRAW, 1, 2.6); P.forEach(([x, y], n) => { if (n % 5 === 0 && n / 60 <= k) { seg(x - 1, y - 5, x + 1, y + 5, GOLD, 1, 2); } }); seg(20, 134, 20, 114, CLAY, 1, 3.6); const [x, y] = along(P, k); light(x, y, 5.6, GOLD, 1); for (let n = 0; n < 12; n++) { const u = n / 12; if (u < out) light(lerp(352, 480, u), lerp(203, 180, u), 1.8, HOLY, 0.9 - u * 0.5); } glow(400, 190, 130, 90, HOLY, 0.5 * out); glow(0, 118, 130, 80, HOLY, 0.35 * out);
    },

    shut({ s, now }) {
      // 光落到石头垒的羊圈上，圈口的石头合上，人都在里面；外面的几点光推不动
      const F = 116, k = ramp(s, 1.4, 3.6), push = ramp(s, 4.2, 5.6) * (0.5 + 0.5 * Math.sin(now * 3)); sky(0.8); field(F); above(0.4 + 0.5 * k, 200, 200); const N = 34, W = (a) => [200 + Math.cos(a) * 118, 180 + Math.sin(a) * 42]; const wall = (lo, hi) => { for (let n = 0; n < N; n++) { const a = n / N * TAU, [x, y] = W(a), gate = Math.abs(a - Math.PI / 2) < 0.24; if (gate || Math.sin(a) < lo || Math.sin(a) >= hi) continue; rock(x, y + 6, 13, 13, PALE, '#3a4464'); rock(x + 4, y - 5, 11.5, 12, PALE, '#445074'); rock(x - 1, y - 15, 10, 10, PALE, '#3a4464'); } }; wall(-2, 0.02);
      for (const [n, [x, y]] of [[146, 176], [170, 164], [196, 178], [222, 166], [250, 180], [180, 194], [230, 194]].entries()) light(x + Math.sin(now + n) * 2 * (1 - k), y, 5.6, n % 3 === 1 ? RED : LAMP, 1); wall(0.02, 2); at(lerp(290, 200, k), 236, (1 - k) * 1.4, () => rock(0, 0, 33, 36, GOLD, '#56526a')); for (const [x, y] of [[164, 252], [200, 260], [238, 252]]) light(x, y - push * 6 * k, 5.6, LAMP, 1);
    },

    know({ s, now }) {
      // 一样亮着的一排灯；光从上面扫过去，扫到哪一盏，里头是红的就显出来
      const F = 196, k = ramp(s, 0.6, 6), X = lerp(-10, 410, k); plain(F, now, { clear: 0.7 }); const q = g.createLinearGradient(0, -80, 0, F); q.addColorStop(0, `rgba(${HOLY},0.6)`); q.addColorStop(1, `rgba(${HOLY},0.12)`); path([[X * 0.5 + 92, -420], [X * 0.5 + 108, -420], [X + 34, F + 20], [X - 34, F + 20]]); g.closePath(); g.fillStyle = q; g.fill();
      for (let n = -12; n < 22; n++) { const x = 34 + n * 37, y = F + (mod(n, 2)) * 20, bad = [1, 4, 5, 8, -3, -7, 13, 17].includes(n), on = bad ? ramp(X - x, -16, 14) : 0; body([[x - 11, y + 12], [x - 12, y + 3, x - 7, y + 2], [x + 6, y + 2], [x + 15, y - 1], [x + 12, y + 10, x + 5, y + 12]], '#5a4038', CLAY, 0.9, 1); light(x, y - 6, 5.6, LAMP, 1 - on); light(x, y - 6, 5.6, RED, on); if (on > 0.1) for (let m = 0; m < 3; m++) { const t = mod(now * 0.3 + m / 3, 1); shape([[x + (m - 1) * 3, y - 13 - t * 20], [x + 5, y - 18 - t * 20, x + (m - 1) * 5, y - 24 - t * 20]]); ink(RED, on * 0.7 * (1 - t), 1.3); } }
    },

    foal({ s, now }) {
      // 母野驴旁边，刚生的驹子自己撑着站起来，是一头驴，不是人；右边那点空心的光还是空的
      const F = 212, k = ramp(s, 0.8, 4.4); plain(F, now); for (let n = 0; n < 70; n++) { const [u, v] = RND[n + 10]; tuft(L + n * 18 + u * 10, F + 5 + v * 5, 9 + v * 8, now, STRAW, 0.8); } onager(98, F + 16, 1.32, now, { low: 0.42 }); const wb = Math.sin(now * 4) * 0.035 * (1 - ramp(s, 4, 6)); at(240, F + 22, wb, () => onager(0, 0, 0.94, now, { foal: 1, f: -1, legs: lerp(0.42, 1, k), low: 0.1 }));
      const x = 336, y = F - 8; ring(x, y, 12, LAMP, 0.95, 1.8); ring(x, y, 8.4, LAMP, 0.35, 1); glow(x, y, 36, 36, LAMP, 0.28); for (let n = 0; n < 6; n++) { const t = mod(now * 0.25 + n / 6, 1), a = n * 1.05; ell(x + Math.cos(a) * (34 - t * 20), y + Math.sin(a) * (34 - t * 20), 1.3, 1.3); fill(`rgba(${LAMP},${0.7 * Math.sin(Math.PI * t)})`); } for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 90]; tuft(L + n * 31 + u * 16, F + 30 + v * 8, 9 + v * 6, now, STRAW, 0.9); }
    },

    open({ s, now }) {
      // 他把心收拾平（地上散乱的石子排开），两道光朝上张开，等着上面来的光
      const F = 214, k = ramp(s, 0.4, 3), h = ramp(s, 2.6, 5.4); plain(F, now); above(0.35 + 0.6 * h, 200, F); for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 20], side = u < 0.5 ? -1 : 1, x = lerp(200 + (u - 0.5) * 130, 200 + side * (70 + w * 96), k), y = F + 8 + v * 30; body([[x - 5 - w * 3, y], [x - 3, y - 6 - w * 3], [x + 4, y - 6], [x + 6 + w * 2, y]], '#3a4260', PALE, 0.8, 1); }
      glow(200, F - 8, 60, 46, GOLD, 0.7); for (let n = -6; n <= 6; n++) { const a = n * 0.175, l = 112 - Math.abs(n) * 5, P = bez(200 + n * 1.2, F - 15, 200 + Math.sin(a) * l * 0.42, F - 15 - l * 0.62, 200 + Math.sin(a) * l, F - 14 - Math.cos(a) * l, 22), q = cl(h * 1.3 - Math.abs(n) * 0.04); line(P, q, GOLD, 0.85 - Math.abs(n) * 0.05, n % 2 ? 1.1 : 1.9); if (h > 0.4) light(...along(P, mod(now * 0.22 + n * 0.37, 1) * q), 1.8, HOLY, 0.85); } soul(200, F - 9, 8, GOLD, now);
    },

    throw({ s, now }) {
      // 一块红的石头从帐篷里丢出去，飞过山头，越来越小；帐篷里干净了，灯亮起来
      const F = 206, k = ramp(s, 1.2, 4.6), lit = ramp(s, 3.8, 6); plain(F, now); tent(104, F + 8, 74, 0.12 + 0.88 * lit); glow(104, F - 14, 60, 44, RED, 0.6 * (1 - ramp(s, 1, 2))); soul(196, F - 2, 7, GOLD, now); const P = bez(120, F - 8, 236, -46, 372, 128, 44), [x, y] = along(P, k), z = lerp(1, 0.32, k); for (let n = 0; n < 22; n++) { const u = n / 22; if (u < k - 0.03) { const [a, b] = along(P, u); ell(a, b, 1.9, 1.9); fill(`rgba(${RED},${0.75 - 0.3 * (k - u)})`); } } glow(x, y, 32 * z, 32 * z, RED, 0.8); at(x, y, k * 7, () => { g.scale(z, z); body([[-13, 5], [-14, -7], [-3, -14], [11, -9], [14, 4], [2, 13]], '#7a3830', RED, 1, 1.8 / z); path([[-3, -14], [0, -2], [14, 4]]); ink(RED, 0.6, 1 / z); });
    },

    firm({ s, now }) {
      // 他升到大石上，站住；风和水从两边冲过来，石头一动不动
      const F = 212, k = ramp(s, 0.4, 2.8), y = lerp(F - 8, 118, k); sky(0.7); hills(F - 10, L, R, 0.9); above(0.75 * k, 200, 130); gust(40, 170, now, 0.6); water(0, 1, 0.5, F); body([[108, 260], [116, 212], [138, 176], [150, 142], [176, 128], [226, 126], [250, 146], [264, 182], [288, 216], [296, 260]], '#39436a', PALE, 1, 1.9); for (const Q of [[[176, 128], [184, 158], [166, 190], [178, 250]], [[226, 126], [220, 160], [240, 196], [232, 250]], [[184, 158], [220, 160]], [[138, 176], [166, 190]], [[264, 182], [240, 196]]]) { path(Q); ink(PALE, 0.45, 1.2); } for (let n = 0; n < 8; n++) seg(232 + n * 4, 150 + n * 9, 242 + n * 4, 166 + n * 9, PALE, 0.25, 0.8);
      water(2, 6, 0.5, F); for (let n = 0; n < 22; n++) { const t = mod(now * 0.6 + n / 22, 1), e = n % 2 ? 1 : -1; ell(200 + e * (92 + t * 26 + (n % 5) * 3), 222 - Math.sin(Math.PI * t) * (20 + (n % 4) * 7), 2, 2); fill(`rgba(${LAMP},${0.85 * (1 - t)})`); } glow(200, y, 76 * k, 64 * k, GOLD, 0.75 * k); soul(200, y, lerp(5.4, 8.4, k), GOLD, now); ring(200, y, 16, HOLY, 0.8 * k, 1.4);
    },

    stream({ s, now }) {
      // 一条水从他身边流过去；水里那团暗的东西越漂越远，拐过弯就不见了
      const F = 104, k = ramp(s, 0.4, 6.8); sky(0.95); field(F); const C = Array.from({ length: 50 }, (_, n) => { const u = n / 49; return [lerp(-60, 330, u ** 0.8) - Math.sin(u * 5.2) * 54 * (1 - u * 0.6), lerp(270, F + 2, u ** 0.62)]; }), W = (u) => lerp(54, 3, u ** 0.55); const A = C.map(([x, y], n) => [x + W(n / 49) * 0.8, y + W(n / 49) * 0.42]), B = C.map(([x, y], n) => [x - W(n / 49) * 0.8, y - W(n / 49) * 0.42]); path([...A, ...[...B].reverse()]); g.closePath(); fill('#224a7c'); path(A); ink(WATER, 1, 1.7); path(B); ink(WATER, 1, 1.7);
      for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 40], t = mod(now * 0.09 + u, 0.94), a = along(C, t), b = along(C, t + 0.04), q = (v - 0.5) * 1.3 * W(t); seg(a[0] + q * 0.8, a[1] + q * 0.42, b[0] + q * 0.8, b[1] + q * 0.42, LAMP, 0.75 * Math.sin(Math.PI * t / 0.94), 1.3); }
      const t = lerp(0.12, 0.93, k), [x, y] = along(C, t), z = lerp(1.25, 0.14, t ** 0.5); at(x, y, 0.1, () => { g.scale(z, z); body([[-34, 2], [-36, -16, -14, -16], [-2, -30, 14, -17], [36, -16, 33, 3], [10, 13, -34, 2]], '#3a2230', RED, 0.95, 1.5 / Math.max(0.4, z)); }); for (const [a, b, h] of [[206, 236, 15], [236, 222, 13], [288, 212, 13], [332, 238, 16], [70, 148, 10], [118, 138, 9], [360, 190, 12], [470, 220, 16], [600, 190, 13]]) tuft(a, b, h, now, GREEN, 1); soul(262, 200, 8, GOLD, now); glow(262, 200, 80 * k, 60 * k, GOLD, 0.6 * k);
    },

    noon({ s, now }) {
      // 天从黑到早晨到正午；他这点光也跟着升起来，比天上的太阳还亮
      const F = 212, k = ramp(s, 0.4, 6.4); sky(1 - k); const q = g.createLinearGradient(0, -120, 0, F); q.addColorStop(0, `rgba(52,96,160,${0.95 * k})`); q.addColorStop(0.7, `rgba(140,166,196,${0.9 * k})`); q.addColorStop(1, `rgba(244,214,160,${0.95 * Math.min(1, k * 1.6)})`); g.fillStyle = q; g.fillRect(L, -420, R - L, 420 + F); const sx = 318, sy = lerp(230, 60, k); g.save(); g.beginPath(); g.rect(L, -420, R - L, 420 + F); g.clip(); glow(sx, sy, 90, 90, '255,232,180', 0.75); ell(sx, sy, 13, 13); fill('#fff0c4'); g.restore(); hills(F, L, R, 0.9); g.fillStyle = `rgb(${lerp(17, 84, k)},${lerp(26, 92, k)},${lerp(51, 92, k)})`; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, PALE, 0.7, 1.2); for (const [x, z] of [[62, 1.3], [350, 1.2], [-90, 1.5], [-260, 1.3], [500, 1.4], [680, 1.4]]) tree(x, F + 6, z, now); tent(272, F + 8, 30, 1 - k); for (let n = 0; n < 5; n++) sheep(96 + n * 17, F + 16 + (n % 2) * 8, 0.75, now, n % 2 ? 1 : -1);
      const y = lerp(F - 6, 116, k); glow(172, y, 190 * k + 20, 170 * k + 20, '255,240,196', 0.95); for (let n = 0; n < 20; n++) { const a = n / 20 * TAU + now * 0.05, l = (n % 2 ? 62 : 88) * k; seg(172 + Math.cos(a) * 23, y + Math.sin(a) * 23, 172 + Math.cos(a) * (23 + l), y + Math.sin(a) * (23 + l), '255,246,214', 0.75 * k, n % 2 ? 1.3 : 2.2); } light(172, y, lerp(6, 14, k), GOLD, 1);
    },

    rest({ s, now }) {
      // 夜里他绕营地看一圈，四面都好好的，回到帐篷前停下；羊都卧着，灯稳稳地亮
      const F = 118, k = ramp(s, 0.4, 5), set = ramp(s, 5, 7); sky(1); field(F); K.moon(76, 44, 1); const E = Array.from({ length: 60 }, (_, n) => { const a = Math.PI / 2 + n / 59 * TAU; return [200 + Math.cos(a) * 138, 190 + Math.sin(a) * 44]; }); for (let n = 0; n < 48; n++) { const u = n / 48; if (u < k - 0.01) { const [x, y] = along(E, u); ell(x, y + (n % 2 ? 2 : -2), 2, 1.3); fill(`rgba(${GOLD},${0.7 - 0.3 * set})`); } }
      const [px, py] = along(E, k), back = py < 190; if (back) light(px, py - 5, 6, GOLD, 1); tent(200, 196, 56, 0.75 + 0.25 * set); for (const [x, y, f] of [[118, 188, 1], [138, 202, 1], [112, 210, -1], [276, 192, -1], [296, 206, 1], [266, 212, -1], [94, 198, 1]]) at(x, y + 5, 0, () => { g.save(); g.beginPath(); g.rect(-40, -40, 80, 37); g.clip(); sheep(0, 0, 0.95, 0, f); g.restore(); }); if (!back) light(lerp(px, 226, set), lerp(py - 5, 206, set), 6.4, GOLD, 1); glow(210, 198, 100, 48, ELIPHAZ, 0.35 * set); for (const [x, y] of [[40, 166], [360, 164], [-110, 186], [520, 190]]) tree(x, y, 1.2, now);
    },

    favor({ s, now }) {
      // 他在帐篷前歇着；许多人从四面来，带着陶罐、布包、小羊，放在他跟前
      const F = 114, k = ramp(s, 0.3, 5.6); sky(1); field(F); tent(200, 170, 48, 1); glow(200, 184, 110, 56, GOLD, 0.6); soul(200, 184, 7.6, GOLD, now); const T = []; for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 77], a = Math.PI * (-0.2 + (n + 0.5) / 40 * 1.4), ro = u, rx = 74 + ro * 104 + (n % 3) * 9, ry = 26 + ro * 36 + v * 8, x1 = 200 + Math.cos(a) * rx, y1 = 192 + Math.sin(a) * ry, x0 = 200 + Math.cos(a) * 470, y0 = 176 + Math.sin(a) * 130, t = cl(k * 1.35 - RND[n][0] * 0.35); T.push([lerp(x0, x1, t), lerp(y0, y1, t), n]); } T.sort((a, b) => a[1] - b[1]).forEach(([x, y, n]) => { const e = x < 200 ? 1 : -1; if (n % 4 === 0) K.jar(x + e * 13, y + 5, 16, 1); else if (n % 4 === 1) K.bale(x + e * 13, y + 5, 13, 9, 1); else if (n % 8 === 2) sheep(x + e * 16, y + 5, 0.62, now, e); light(x, y - Math.abs(Math.sin(now * 5 + n)) * 2 * (1 - k), 5, LAMP, 1); });
    },

    wicked({ s, now }) {
      // 几点红光在绝壁围着的谷底转来转去，条条路都到石壁为止；光一点点暗，剩下圈和一口散掉的气
      const k = ramp(s, 1, 4.6), out = ramp(s, 4, 7); sky(0.5); g.fillStyle = '#0c1122'; g.fillRect(L, 150, R - L, 400); const cliff = (P, c) => { path(P); g.closePath(); fill(c); ink(PALE, 0.9, 1.5); }; cliff([[L, 160], [L, 34], [-200, 48], [-60, 30], [40, 52], [90, 40], [150, 58], [210, 44], [270, 60], [330, 38], [420, 52], [560, 32], [R, 46], [R, 160]], '#1d2644'); for (let n = 0; n < 60; n++) { const x = L + n * 21 + RND[n][0] * 9; path([[x, 62 + RND[n][1] * 12], [x + 3, 96], [x - 3, 122], [x + 1, 154]]); ink(PALE, 0.26, 1); } cliff([[L, 400], [L, 70], [-90, 66], [10, 82], [38, 120], [30, 160], [56, 196], [44, 236], [70, 300], [70, 400]], '#232e52'); cliff([[R, 400], [R, 74], [480, 64], [388, 84], [364, 122], [372, 166], [346, 200], [358, 240], [330, 300], [330, 400]], '#232e52'); for (let n = 0; n < 9; n++) { seg(4 - n * 12, 110 + n * 14, 30 - n * 10, 124 + n * 15, PALE, 0.25, 1); seg(396 + n * 12, 110 + n * 14, 372 + n * 10, 126 + n * 15, PALE, 0.25, 1); }
      const S = [[200, 206], [160, 214], [236, 216], [186, 230], [216, 194]], E = [[70, 206], [120, 166], [332, 208], [150, 164], [262, 166]]; S.forEach(([x, y], n) => { const P = bez(x, y, (x + E[n][0]) / 2 + (n % 2 ? 26 : -20), (y + E[n][1]) / 2 + 10, ...E[n], 18); line(P, k, RED, 0.6 * (1 - out * 0.4), 1.3); const [u, v] = along(P, k < 0.98 ? k : 1); light(u, v, 6, RED, 1 - 0.92 * out); ring(u, v, 5.6, RED, out * 0.75, 1.4); if (out > 0.1) for (let m = 0; m < 3; m++) { const t = mod(now * 0.16 + m / 3 + n * 0.2, 1); shape([[u + (m - 1) * 3, v - 10 - t * 34], [u + 7, v - 16 - t * 34, u + (m - 1) * 5, v - 24 - t * 34]]); ink('206,196,210', 0.6 * out * Math.sin(Math.PI * t), 1.2); } });
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
