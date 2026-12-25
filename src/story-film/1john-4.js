// 《约翰一书》第 4 章的画面：察验各样的灵、上帝就是爱、从来没有人见过上帝、爱里没有惧怕、看得见的弟兄。
// 光色与布景照第 1 章（johnKit）和第 2 章（things）。
import { L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD } from './legacy/luke-1.js';
import { CLAY, EVIL, GREY, LEAF, RND, WARM, WRITER, flock, johnKit } from './1john-1.js';
import { things } from './1john-2.js';

export const BEATS = [
  { at: '要察验那些灵', set: 'test', dur: 8, p: {} },
  { at: '有许多假先知', set: 'roads', dur: 7.5, p: {} },
  { at: '是在肉身里来的灵', set: 'well', dur: 7.5, p: {} },
  { at: '凡不承认耶稣的灵', set: 'wipe', dur: 7.5, p: {} },
  { at: '在你们里面的那一位', set: 'bigger', dur: 7, p: {} },
  { at: '世界也听他们', set: 'square', dur: 7, p: {} },
  { at: '认识上帝的听我们', set: 'part', dur: 7.5, p: {} },
  { at: '爱是出于上帝的', set: 'flow', dur: 7.5, p: {} },
  { at: '不爱的人不认识上帝', set: 'warm', dur: 7.5, p: {} },
  { at: '差遣他的独生子', set: 'sent', dur: 8, p: {} },
  { at: '而是他爱了我们', set: 'after', dur: 7.5, p: {} },
  { at: '作了赎罪祭', set: 'offer', dur: 7.5, p: {} },
  { at: '我们也应该彼此相爱', set: 'cloak', dur: 7.5, p: {} },
  { at: '从来没有人见过上帝', set: 'unseen', dur: 7, p: {} },
  { at: '我们如果彼此相爱', set: 'among', dur: 7.5, p: {} },
  { at: '把他的灵分赐', set: 'share', dur: 7.5, p: {} },
  { at: '作世界的救主', set: 'harbour', dur: 7.5, p: {} },
  { at: '谁承认耶稣是上帝的儿子', set: 'say', dur: 7.5, p: {} },
  { at: '也已经相信', set: 'home', dur: 7.5, p: {} },
  { at: '在审判的日子', set: 'judge', dur: 7.5, p: {} },
  { at: '把惧怕赶出去', set: 'fear', dur: 7.5, p: {} },
  { at: '惧怕带着刑罚', set: 'pit', dur: 7, p: {} },
  { at: '他先爱了我们', set: 'lamps', dur: 7.5, p: {} },
  { at: '「我爱上帝」', set: 'crack', dur: 7.5, p: {} },
  { at: '也要爱自己的弟兄', set: 'both', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const SIDE = flock(29, 20, L, R, 224, 266, 36, (x) => x < 10 || x > 390), CROWD = flock(71, 44, L, R, 214, 268, 22, (x, y) => Math.hypot(x - 200, (y - 206) * 1.6) > 44);

const sets = (K) => {
  const { g, at, clouds, ell, fill, ink, jar, light, path, ring, seg, sky, water } = K, J = johnKit(K), { cloth, sheep, staff, stoneAltar } = things(K);
  const { boat, bowl, core, dark, fade, far, gloom, god, ground, haze, house, jesus, lamp, land, liar, loaf, mat, olive, one, prints, rock, room, shade, shape, stains, tufts, village, words } = J;
  const person = (x, y, r, now, c = 1, a = 1) => { one(x, y, LAMP, r, a, now); core(x, y, r, c); };
  const flame = (x, y, h, now, a = 1) => { for (const [z, c] of [[1, `rgba(244,176,84,${a})`], [0.58, `rgba(255,240,200,${a})`]]) { const w = h * 0.3 * z, d = Math.sin(now * 5 + x) * h * 0.06; shape([[x - w, y], [x - w * 1.4, y - h * 0.45 * z, x + d, y - h * z], [x + w * 1.4, y - h * 0.45 * z, x + w, y], [x, y + w * 0.7, x - w, y]]); g.closePath(); fill(c); } };
  /** 圆顶的小山头，顶在 (200, y) */
  const knoll = (y, c = '#1b2443') => { shape([[L, y + 76], [40, y + 66, 120, y + 14], [200, y - 12, 280, y + 14], [360, y + 66, R, y + 76], [R, 700], [L, 700]]); g.closePath(); fill(c); ink(STONE, 0.9, 1.4); };

  return {
    test({ s, now }) {
      room(now, { FY: 200 }); const X = [84, 200, 316], lx = lerp(34, 344, cl((s - 0.3) / 6.4)); X.forEach((x, n) => { const k = ramp(lx, x - 34, x + 6), c = n === 1 ? WARM : EVIL; words(x, 196, x + (n - 1) * 26, 96, 1, now + n * 0.4, k > 0.5 ? c : PALE, { n: 13, bend: 0, loose: 15, r: 2.2 }); if (n === 1) { haze(x, 206, 70 * k + 1, 54 * k + 1, 1.2 * k); person(x, 206, 10, now, k); } else liar(x, 206, 10, now, k); });
      one(lx, 236, LAMP, 8, 1, now); haze(lx + 4, 216, 60, 46, 0.9); lamp(lx + 12, 222, now, 1, 1.1); [[60, 258], [110, 266], [160, 262], [240, 266], [290, 260], [346, 264]].forEach(([x, y], n) => one(x, y, LAMP, 5, 0.6, now + n)); // 提着灯，一个一个照过去，看他是哪里来的
    },
    roads({ s, now }) {
      const H = 168; land(H, 0.6, '#1c2444'); const T = [[-70, 196, 0.34], [70, 178, 0.24], [330, 180, 0.24], [470, 200, 0.34]], O = [200, 226]; T.forEach(([x, y]) => { for (const [w, c] of [[9, 'rgba(120,108,116,0.55)'], [6, 'rgba(70,66,84,0.9)']]) { g.beginPath(); g.moveTo(...O); g.quadraticCurveTo((x + 200) / 2, (y + 226) / 2 + 10, x, y); g.strokeStyle = c; g.lineWidth = w; g.stroke(); } });
      T.forEach(([x, y, z], n) => { const k = cl((s - n * 0.45) / 4.4), P = (t) => { const i = 1 - t; return [i * i * 200 + i * t * (x + 200) + t * t * x, i * i * 226 + 2 * i * t * ((y + 226) / 2 + 10) + t * t * y]; }; village(x, y, z, 0.8 - 0.5 * ramp(k, 0.8, 1), now, n * 0.17); prints((t) => P(t), k * 0.94, GREY, 1, 0.09); const [a, b] = P(k * 0.94); haze(x, y - 14, 70 * ramp(k, 0.8, 1) + 1, 44, 1.1 * ramp(k, 0.8, 1), EVIL); liar(a, b - 6, 7.5, now, 1); }); [[176, 250], [202, 240], [216, 260]].forEach(([x, y], n) => person(x, y, 6, now + n, 1));
    },
    well({ s, now }) {
      const H = 196; land(H, 0.8, '#232b4a'); tufts(H + 8, 70, now, 60); olive(352, H + 18, 1.5, now); const k = ramp(s, 0, 4.6), d = ramp(s, 4.8, 6.6), P = (t) => [lerp(-40, 232, t), 238 + Math.sin(t * 6) * 7];
      for (let t = 0, n = 0; t < k; t += 0.05, n++) { const [x, y] = P(t); ell(x, y + 12 + (n % 2 ? 4 : -3), 5.4, 2.7, -0.1); fill('rgba(12,14,30,0.85)'); ink(WARM, 0.6, 0.9); } // 路上一步一个脚印：他真的在地上走过
      for (let n = 0; n < 9; n++) rock(262 + (n - 4) * 11, 250 - Math.sin((n / 8) * Math.PI) * -5, 9, n, '#46506e'); ell(262, 238, 40, 9); fill('#070b18'); ink(STONE, 1, 1.5); jar(302, 252, 28, 1); const [x, y] = P(k); jesus(x, y - 6, now, 1, 11); bowl(lerp(296, x + 18, d), lerp(250, y + 10, d), 0.9, 1);
      one(60, 212, LAMP, 8, 1, now); words(66, 204, x - 6, y - 16, ramp(s, 1.4, 3.6), now, WARM, { n: 13, bend: -40, r: 2 }); core(60, 212, 8, 1); one(330, 226, LAMP, 6, 0.8, now);
    },
    wipe({ s, now }) {
      const H = 196; land(H, 0.5, '#1f2643'); olive(352, H + 18, 1.5, now); const f = lerp(440, -40, ramp(s, 0.2, 7)); for (let t = 0, n = 0; t < 1; t += 0.05, n++) { const x = lerp(-40, 400, t), y = 238 + Math.sin(t * 6) * 7; fade(1 - ramp(x, f - 20, f + 50), () => { haze(x, y + 12, 16, 10, 0.8); ell(x, y + 12 + (n % 2 ? 4 : -3), 5.4, 2.7, -0.1); fill('rgba(12,14,30,0.85)'); ink(WARM, 0.9, 1.1); }); }
      shade(f + 90, 262, 120, 130, now, 1, 2); shade(f + 260, 264, 150, 150, now, 1, 5); shade(f + 460, 264, 170, 140, now, 1, 8); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 11], t = (now * (0.5 + w * 0.4) + u) % 1; ell(f + 60 - t * 90, 200 + v * 66, 1.6 + w, 1.2); fill(`rgba(170,150,140,${0.8 * Math.sin(Math.PI * t)})`); } // 红黑的风扫过来，要把那一行脚印抹掉
      [[34, 224], [66, 214]].forEach(([x, y], n) => person(x, y, 7.5, now + n, 1));
    },
    bigger({ s, now }) {
      const H = 208, k = ramp(s, 0.6, 6.4); land(H, 0.6); shade(300 + 40 * k, 262, 130 * (1 - 0.35 * k), 190 * (1 - 0.55 * k), now, 1, 4); god(136, 214, 40 + 330 * k, now, 0.35 + 0.65 * k); person(136, 236, 9, now, 1); person(104, 250, 7, now + 1, 1); person(76, 238, 7, now + 2, 1); // 人还是那么小，里面的那一位比外面的大
    },
    square({ s, now }) {
      const H = 196; land(H, 0.5, '#20274a'); house(40, H + 4, 1.1, now, { lit: 0.5, up: 1 }); house(360, H + 4, 1.1, now, { lit: 0.5 }); house(-100, H + 4, 1.1, now, { lit: 0.5 }); house(500, H + 4, 1.1, now, { lit: 0.5, up: 1 }); for (const [w, y] of [[54, 222], [40, 212]]) { shape([[200 - w, y + 12], [200 - w + 3, y], [200 + w - 2, y + 1], [200 + w, y + 12]]); g.closePath(); fill('#46506e'); ink(STONE, 1, 1.3); }
      CROWD.forEach(([x, y, t], n) => { const k = ramp(s, (n % 9) * 0.3, 3.6 + (n % 9) * 0.4), d = Math.hypot(x - 200, y - 212), q = lerp(1, Math.max(0.3, 62 / d), k * 0.7), a = 200 + (x - 200) * q, b = Math.max(232, y + 4); one(a, b, '168,172,196', 5, 0.9, now + t); if (n % 4) { ell(a, b, 5.2, 5.2); fill(`rgba(${EVIL},${0.85 * ramp(k, 0.35, 0.95)})`); } }); liar(200, 198, 11, now, 1); for (const e of [-1, 0, 1]) words(200 + e * 8, 190, 200 + e * 120, 226, 1, now + e, EVIL, { n: 11, bend: -52, r: 2 });
    },
    part({ s, now }) {
      const H = 200, k = ramp(s, 0.6, 6); land(H, 0.7); haze(70, 220, 130, 90, 1.1 * k); gloom(230, 420, 0.7 * k); one(46, 214, WRITER, 10, 1, now); liar(354, 214, 10, now, 1); words(54, 208, 190, 226, 1, now, WARM, { n: 14, bend: -30, r: 2 }); words(346, 208, 210, 226, 1, now, EVIL, { n: 14, bend: -30, r: 2 });
      [[180, 232, 84, 236], [206, 246, 110, 256], [192, 222, 64, 250], [222, 234, 322, 238], [170, 256, 140, 236], [234, 254, 296, 256], [212, 226, 334, 258], [246, 238, 366, 244]].forEach(([a, b, c, d], n) => { const t = ramp(s, 0.6 + (n % 4) * 0.4, 5 + (n % 4) * 0.4), x = lerp(a, c, t), y = lerp(b, d, t); prints((q) => [lerp(a, x, q), lerp(b, y, q) + 10], t, c < 200 ? WARM : GREY, 1, 0.14); if (c < 200) person(x, y, 7.5, now + n, t); else { one(x, y, LAMP, 7.5, 1 - t, now + n); liar(x, y, 7.5, now, t); } });
    },
    flow({ s, now }) {
      const H = 178; land(H, 0.8); god(20, 60, 250, now, 1); const Y = (x) => 206 + (x - 60) * 0.19; path([[L, 200], [40, 214], [390, 280], [R, 300]]); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1b2443'); ink(STONE, 0.8, 1.3); const A = [[74, Y(74)], [134, Y(134)], [196, Y(196)], [258, Y(258)], [320, Y(320)]]; let px = 26, py = 70; A.forEach(([x, y], n) => { const a = ramp(s, n * 1.15, 1.2 + n * 1.15), h = ramp(s, 0.9 + n * 1.15, 2.2 + n * 1.15); words(px, py, x, y - 4, a, now + n * 0.2, WARM, { n: 11, bend: n ? -40 : -10, r: 2.3, loose: 3 }); haze(x, y, 56 * h + 1, 44 * h + 1, 1.1 * h); px = x; py = y - 4; }); A.forEach(([x, y], n) => person(x, y, 9, now + n, ramp(s, 0.9 + n * 1.15, 2.2 + n * 1.15), 0.4 + 0.6 * ramp(s, 0.9 + n * 1.15, 2.2 + n * 1.15))); // 从上帝那里来，一个传一个
    },
    warm({ s, now }) {
      const H = 200, k = ramp(s, 0, 5.6); land(H, 0.9, '#262c4a'); god(140, 150, 160 + 420 * k, now, 1); haze(140, 200, 420 * k + 1, 150 * k + 1, k); village(62, H + 6, 0.5, 1, now, 0.4); olive(190, H + 12, 1.2, now); tufts(H + 10, 60, now, 70); [[96, 252], [128, 262], [160, 250]].forEach(([x, y], n) => sheep(x, y, 0.95, now, n % 2 ? 1 : -1)); [[50, 236], [196, 240], [222, 256], [30, 254]].forEach(([x, y], n) => person(x, y, 7.5, now + n, k));
      shape([[276, 280], [282, 210], [334, 176, 384, 206], [400, 240, 398, 280]]); g.closePath(); fill('#262b42'); ink(STONE, 1, 1.5); shape([[304, 274], [306, 216, 340, 212], [372, 218, 374, 274]]); g.closePath(); fill('#04060e'); ink(STONE, 0.9, 1.3); one(342, 252, GREY, 8, 0.8 - 0.35 * k, now); // 遍地都是暖的，有一个人缩在洞里，背着光
    },
    sent({ s, now }) {
      sky(0.8); far(150, 0.6); ground(152, '#151d3a'); god(330, 16, 220, now, 1); const V = [[336, 182, 0.2], [210, 186, 0.22], [72, 200, 0.26], [150, 244, 0.32], [318, 250, 0.34]], k = cl((s - 0.2) / 7) * 5, W = [[330, 24], ...V.map(([x, y]) => [x, y + 6])], n = Math.min(4, Math.floor(k)), t = cl(k - n), a = W[n], b = W[n + 1], x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t);
      V.forEach(([a1, b1, z], m) => village(a1, b1, z, ramp(k, m + 0.8, m + 1.3), now, m * 0.21)); village(-90, 214, 0.3, 0.7 * ramp(k, 3, 4), now); village(500, 214, 0.3, 0.7 * ramp(k, 1, 2), now); for (let m = 0; m <= n; m++) prints((q) => [lerp(W[m][0], W[m + 1][0], q), lerp(W[m][1], W[m + 1][1], q) + 6], m === n ? t : 1, WARM, 1, m ? 0.12 : 0.05); jesus(x, y, now, 1, 9); // 一个村子一个村子走过去，灯跟着活过来
    },
    after({ s, now }) {
      const H = 200; land(H, 0.6); const k = ramp(s, 1.8, 6.8), w = cl(s / 7.5); god(lerp(20, 150, k), lerp(120, 170, k), lerp(170, 420, k), now, 1); haze(lerp(20, 240, k), 226, 60 + 200 * k, 70, 1.2 * k); gloom(300, 460, 0.8 * (1 - k)); [[110, 232], [146, 250], [172, 226], [204, 246], [90, 256]].forEach(([a, b], n) => { const x = a + 96 * ramp(w, 0, 0.75), h = ramp(s, 4 + n * 0.3, 6.2 + n * 0.3); prints((t) => [lerp(a - 40, x - 8, t), b + 11], 1, GREY, 1, 0.08); person(x, b, 8.5, now + n, h, 0.55 + 0.45 * h); }); // 人都背着光往外走，是他追上来的
    },
    offer({ s, now }) {
      const H = 190, k = ramp(s, 0.2, 3), m = ramp(s, 3, 6.8); land(H, 0.6); haze(200, 200, 320 * m + 1, 150 * m + 1, 1.2 * m); stoneAltar(now, 0.4 + 1.1 * m); if (k < 0.98) jesus(lerp(60, 200, k), lerp(150, 190, k) - Math.sin(Math.PI * k) * 26, now, 1 - ramp(k, 0.8, 1), 12); else haze(200, 184, 90, 80, 1.6); [[24, 246], [58, 262], [96, 270], [304, 270], [342, 262], [376, 246]].forEach(([x, y], n) => { const h = ramp(s, 3.6 + n * 0.3, 5.8 + n * 0.3); person(x, y, 9, now + n, h, 0.8 + 0.2 * h); stains(x, y, 9, 1 - h, n); });
    },
    cloak({ s, now }) {
      const H = 198; land(H, 0.7); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 9], q = (now * 0.25 + u) % 1, x = L + q * (R - L); seg(x, 110 + v * 140, x + 18, 112 + v * 140, PALE, 0.4 * Math.sin(Math.PI * q), 1); } const k = ramp(s, 0.2, 3.4), d = ramp(s, 3.4, 5), m = ramp(s, 4.6, 7); for (let n = 0; n < 5; n++) seg(136 + n * 10, 262 - (n % 2) * 4, 156 + n * 7, 254 + (n % 3) * 4, WOOD, 1, 4); haze(160, 244, 110, 74, 1.2); flame(152, 256, 26, now); flame(163, 257, 32, now); flame(174, 256, 22, now);
      person(108, 242, 9, now, 1); person(128, 226, 7, now + 1, 1); person(196, 232 - 0 * k, 9, now + 2, 1); const x = lerp(372, 236, k), y = 244; prints((t) => [lerp(400, x + 9, t), y + 11], k, GREY, 1.1, 0.12); haze(x, y, 60 * m + 1, 46 * m + 1, m); one(x, y, LAMP, 8, 0.4 + 0.6 * m, now); core(x, y, 8, m); cloth(lerp(198, 256, d), lerp(250, 268, d) - Math.sin(Math.PI * d) * 14, 0.75, '#7a4a34', '244,196,150'); loaf(lerp(112, 216, ramp(s, 4.2, 5.8)), lerp(262, 258, ramp(s, 4.2, 5.8)) - Math.sin(Math.PI * ramp(s, 4.2, 5.8)) * 22, 10); // 冷夜里有人从黑地里走来，火边的人把毯子和饼让给他
    },
    unseen({ s, now }) {
      sky(1); clouds(0.8, 0); far(236, 0.6); knoll(196); [[138, 206], [168, 196], [200, 190], [232, 196], [262, 206]].forEach(([x, y], n) => { const k = ramp(s, n * 0.25, 4 + n * 0.25); one(x, y, LAMP, 8, 0.8, now + n); for (let m = 0; m < 13; m++) { const t = (m + 0.5) / 13; if (t > k) continue; ell(x + Math.sin(m * 2.1 + n * 1.7) * 7, y - 14 - t * 150, 1.7, 1.7); fill(`rgba(${LAMP},${0.95 * (1 - t * 0.9)})`); } }); // 都抬头望，天上只有云和星，什么也没看见
    },
    among({ s, now }) {
      const k = ramp(s, 1.6, 7); sky(1); clouds(0.5, 60 * k); far(236, 0.6); knoll(196); god(200, 196, 340 * k + 1, now, k); const A = [[138, 212], [160, 192], [200, 184], [240, 192], [262, 212], [200, 222]]; A.forEach(([x, y], n) => { const [c, d] = A[(n + 1) % 6], h = ramp(s, n * 0.2, 2 + n * 0.2); words(x, y, c, d, h, now + n * 0.2, WARM, { n: 7, bend: 0, r: 2, loose: 4 }); person(x, y, 8.5, now + n, h, 0.8 + 0.2 * h); }); // 转过来彼此相爱，那光就在他们当中了
    },
    share({ s, now }) {
      const H = 206; land(H, 0.8); god(200, 40, 240, now, 1); const X = [62, 108, 154, 200, 246, 292, 338], k = ramp(s, 0, 1.8); X.forEach((x, n) => { const o = Math.abs(n - 3), t = ramp(s, 1.6 + o * 0.35, 4.4 + o * 0.35), y = 242 + (n % 2) * 9, a = lerp(200, x, t), b = lerp(lerp(50, 104, k), y - 10, t); haze(x, y, 50 * t + 1, 40 * t + 1, t); one(x, y, LAMP, 9, 0.5 + 0.5 * t, now + n); haze(a, b - 8, 26, 24, 1); flame(a, b, lerp(26, 12, t), now + n); });
    },
    harbour({ s, now }) {
      const k = cl(s / 7.5); sky(0.9); far(172, 0.6); water(0, 6, 0, 176); boat(lerp(226, 330, k), 214, 1.25, now, ramp(s, 0, 2.4)); shape([[L, 214], [60, 206, 150, 218], [186, 226, 176, 250], [160, 280, 170, 700], [L, 700]]); g.closePath(); fill('#262d4a'); ink(STONE, 1, 1.5); house(22, 216, 0.95, now); house(-100, 218, 1, now, { up: 1 }); one(130, 226, WRITER, 9.5, 1, now); [[96, 240], [70, 252], [118, 258], [146, 248], [44, 246]].forEach(([x, y], n) => { const h = ramp(s, 0.5 + n * 0.3, 2.6 + n * 0.3); words(130, 218, x, y, h, now + n * 0.3, WARM, { n: 5, bend: -18 }); person(x, y, 6.5, now + n, h, 0.5 + 0.5 * h); });
      words(136, 218, lerp(226, 330, k), 176, ramp(s, 2, 4), now, WARM, { n: 14, bend: -40, r: 2 }); [0, 1, 2].forEach((n) => { const x = lerp(226, 330, k) + (n - 1) * 15; person(x, 193, 4.5, now + n, 1); }); // 亲眼见过的人说出来，船把话带到海那边去
    },
    say({ s, now }) {
      const H = 200; land(H, 0.6, '#20274a'); house(34, H + 4, 1, now, { lit: 0.4 }); house(366, H + 4, 1, now, { lit: 0.4, up: 1 }); house(-90, H + 4, 1, now, { lit: 0.4 }); house(490, H + 4, 1, now, { lit: 0.4 }); const k = ramp(s, 0.2, 2.2), m = ramp(s, 2.6, 7); CROWD.forEach(([x, y, t]) => { if (Math.hypot(x - 200, y - 232) > 40) one(x, y, '168,172,196', 5, 0.7, now + t); }); god(200, 220, 230 * m + 1, now, m); person(200, 228, 11, now, m, 1); words(200, 214, 200, 112, k, now, WARM, { n: 15, bend: 0, loose: 14, r: 2.4 }); // 四周都不作声，他一个人开口承认
    },
    home({ s, now }) {
      const H = 220; land(H, 0.6); const k = ramp(s, 0, 6); shape([[44, H + 14], [50, 104], [350, 102], [358, H + 14]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.8); shape([[84, H + 8], [86, 120], [314, 118], [318, H + 8]]); g.closePath(); fill('#241f34'); g.save(); shape([[84, H + 8], [86, 120], [314, 118], [318, H + 8]]); g.closePath(); g.clip(); god(200, 180, 120 + 160 * k, now, 0.4 + 0.6 * k); haze(200, 190, 200, 110, 0.6 + 0.8 * k); g.restore(); for (let x = 74; x < 330; x += 13) seg(x, 104, x + 1, 117, WOOD, 0.8, 2); seg(38, 102, 364, 100, WOOD, 1, 5.5); shape([[42, H + 14], [46, 156], [86, 156], [86, H + 14]]); g.closePath(); fill('#7a6a4c'); seg(42, 155, 92, 155, WOOD, 1, 4); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 70], e = n % 2; seg((e ? 324 : 52) + u * 18, (e ? 120 : 114) + v * (e ? 100 : 34), (e ? 332 : 60) + u * 18, (e ? 121 : 115) + v * (e ? 100 : 34), STONE, 0.4, 0.9); } mat(204, 234, 84); jar(296, 226, 34, 1);
      [[150, 214], [186, 226], [222, 208], [254, 224], [204, 196]].forEach(([c, d], n) => { const t = ramp(s, n * 0.8 - 1, 2.8 + n * 0.8), x = lerp(-30 - n * 14, c, t), y = lerp(238, d, t); if (t < 1) prints((q) => [lerp(-120, x - 8, q), y + 11], 1, WARM, 1, 0.09); person(x, y, 8.5, now + n, 0.3 + 0.7 * t); }); // 走进这一屋子光里住下；人在光里，光也在人里
    },
    judge({ s, now }) {
      const H = 206; land(H, 0.7); god(200, 92, 280, now, 1); for (let n = 0; n < 4; n++) { shape([[60 + n * 13, 222], [60 + n * 13, 214 - n * 9], [120, 214 - n * 9], [120, 222]]); g.closePath(); fill('#3f4866'); ink(STONE, 0.9, 1.2); } shape([[108, 222], [110, 178], [330, 177], [332, 222]]); g.closePath(); fill('#46506e'); ink(STONE, 1, 1.5); seg(104, 178, 336, 177, STONE, 1, 3); for (let c = 0; c < 2; c++) for (let n = 0; n < 6; n++) seg(130 + n * 36 + c * 16, 181 + c * 20, 130 + n * 36 + c * 16, 199 + c * 20, STONE, 0.4, 0.9); seg(110, 200, 331, 200, STONE, 0.4, 0.9); shape([[178, 177], [177, 146], [223, 145], [222, 177]]); g.closePath(); fill('#525c7c'); ink(STONE, 1, 1.5); shape([[172, 177], [173, 160], [183, 160], [184, 167], [216, 167], [217, 160], [227, 160], [228, 177]]); g.closePath(); fill('#5d6788'); ink(STONE, 1, 1.3); haze(200, 146, 80, 60, 1.6); jesus(200, 148, now, 1, 11); // 审判官坐的石台；人走到跟前站着，不躲
      [[70, 268, 120, 236], [40, 256, 148, 246], [110, 280, 178, 250], [330, 272, 236, 246], [300, 280, 210, 252]].forEach(([a, b, c, d], n) => { const t = ramp(s, n * 0.3, 4.6 + n * 0.3), m = ramp(s, 4.2, 7), x = lerp(a, c, t), y = lerp(b, d, t); prints((q) => [lerp(a, x, q), lerp(b, y, q) + 11], t, WARM, 1, 0.16); person(x, y, 8, now + n, 1, 1 - m); if (m > 0) jesus(x, y, now + n, m, 8.5); });
    },
    fear({ s, now }) {
      room(now, { FY: 204, door: 340 }); const k = ramp(s, 0.8, 6.6), sh = 1 - k; [[70, 0, 3], [150, 1, 5], [240, 2, 8]].forEach(([x, , n]) => shade(lerp(x, 352, k), lerp(256, 200, k), lerp(110, 16, k), lerp(170, 60, k), now, 1 - ramp(k, 0.86, 1), n)); god(150, 220, 330 * k + 1, now, k); [[118, 238], [148, 252], [180, 240], [150, 226]].forEach(([x, y], n) => { const j = Math.sin(now * 23 + n * 2) * 1.6 * sh; person(x + j, y, 8, now + n, k, 0.55 + 0.45 * k); }); // 缩成一团发抖；光一满，黑影全从门口退了出去
    },
    pit({ s, now }) {
      sky(0.9); const H = 122, k = ramp(s, 0.4, 5.4); far(H, 0.8); god(200, 74, 190, now, 0.5 + 0.5 * k); ground(H, '#1f2643'); shape([[166, H], [164, 160, 132, 182], [96, 206, 100, 256], [112, 278, 200, 278], [288, 278, 300, 256], [304, 206, 268, 182], [236, 160, 234, H]]); g.closePath(); fill('#060914'); ink(STONE, 1, 1.8);
      for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 40], x = u < 0.5 ? L + u * 2 * 505 : 312 + (u - 0.5) * 2 * 500, y = 136 + v * 120; seg(x, y, x + 8 + w * 12, y + 2, STONE, 0.35, 1); } for (const [x, y] of [[158, 118], [242, 118], [146, 121], [254, 121]]) rock(x, y + 6, 8, x, '#46506e');
      for (let n = 0; n < 4; n++) haze(200, H + 6 + n * 14, 44 - n * 5, 26, (0.6 - n * 0.13) * k); for (let n = 0; n < 15; n++) { const t = (now * 0.1 + n / 15) % 1; if (t > k) continue; ell(lerp(200, 140, t ** 1.8), lerp(H + 6, 242, t), 2, 2); fill(`rgba(${WARM},${1 - 0.5 * t})`); } // 关人的石坑：光一点一点落下来，坑底的人还缩在边上发抖
      const x = lerp(206, 128, k), j = Math.sin(now * 25) * 1.5; prints((t) => [lerp(206, x + 9, t), 262], k, GREY, 1, 0.14); one(x + j, 250, LAMP, lerp(9, 7, k), 0.9 - 0.4 * k, now);
    },
    lamps({ s, now }) {
      room(now, { FY: 206 }); const X = [96, 152, 208, 264, 320]; X.forEach((x, n) => { const h = ramp(s, 0.8 + n * 1.1, 2 + n * 1.1), y = 238 + (n % 2) * 10; haze(x, y - 8, 80 * h + 1, 60 * h + 1, 1.1 * h); person(x - 8, y - 4, 8.5, now + n, h, 0.4 + 0.6 * h); lamp(x + 10, y + 10, now + n, h > 0.05 ? h : 0, 1.3); }); // 他的那盏先亮着，一盏一盏点过去
      const k = cl((s - 0.5) / 5.6) * 5, n = Math.min(4, Math.floor(k)), t = cl(k - n), a = n ? X[n - 1] + 20 : 46, b = X[n] + 20; jesus(34, 210, now, 1, 12); if (k < 5) flame(lerp(a, b, t), lerp(n ? 236 : 210, 238, t) - Math.sin(Math.PI * t) * 26, 15, now);
    },
    crack({ s, now }) {
      const H = 196; land(H, 0.5); const k = ramp(s, 0.8, 6); one(286, 250, LAMP, 7, 0.7 - 0.35 * k, now); bowl(264, 270, 1, 0); const E = [[214, H, 2], [206, 206, 5], [217, 216, 9], [203, 230, 15], [216, 244, 22], [198, 260, 31], [212, 280, 42], [200, 330, 60]]; path([...E.map(([a, b, w]) => [a - w * k, b]), ...E.slice().reverse().map(([a, b, w], n) => [a + w * k + (n % 2 ? 3 : -2) * k, b])]); g.closePath(); fill('#02040a'); ink(STONE, 0.9, 1.3); const x = lerp(160, 104, k); prints((t) => [lerp(160, x + 8, t), 250], k, GREY, 1.1, 0.16); words(x, 226, x + 10, 60, 1, now, WARM, { n: 17, bend: 0, loose: 12, r: 2.3 }); liar(x, 238, 10.5, now, 0.4 + 0.6 * k); for (let n = 0; n < 8; n++) { const q = (now * 0.35 + n / 8) % 1; ell(lerp(x + 12, 272, q), 236 - Math.sin(Math.PI * q) * 20 + Math.sin(n * 3) * 4, 2, 2); fill(`rgba(${EVIL},${k * Math.sin(Math.PI * q)})`); } // 嘴里的话往天上去；跟前的弟兄倒在那边，他只越离越远
    },
    both({ s, now }) {
      const H = 196; land(H, 0.8); const k = ramp(s, 0.4, 3.8), m = ramp(s, 3.6, 7); god(200, 110, 160 + 220 * m, now, 0.4 + 0.6 * m); haze(262, 236, 170 * m + 1, 80 * m + 1, 1.2 * m); const x = lerp(104, 250, k), y = 238; prints((t) => [lerp(104, x - 8, t), y + 12], k, WARM, 1.1, 0.09); words(x, y - 12, 200, 118, 1, now, WARM, { n: 12, bend: 0, loose: 8, r: 2 }); person(x, y, 10.5, now, 1); const up = ramp(s, 3.8, 6); person(lerp(286, 278, up), lerp(250, 236, up), 7 + 2 * up, now + 1, m, 0.4 + 0.6 * up); if (up > 0.5) fade(ramp(up, 0.5, 0.8), () => jar(316, 268, 26, 1)); bowl(230, 272, 1.1, up); if (up > 0.5) loaf(292, 266, 10);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
