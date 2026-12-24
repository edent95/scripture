// 《道德经》第 70 章的画面：挪开一块石头水就流进田里；平平的路没有人走，大家都去爬陡山；一树金果子连着同一条根；拉一根大绳就张开的渔网；各看各手上那一颗果子的人；一大群人走过去，只有一个人跟着脚印上坡；粗布衣服里发光的玉。没有情节，只画经文说的关系。
// 和第 1 到 29、66 到 69 章同一套说法：说话的「我」和圣人 = 金光点，别人 = 蓝白光点；话 = 金色的珠子（第 17 章），这一章长在树上；往哪里看 = 从光点照出去的一小片光（第 17 章）；玉 = 青白色带孔的圆玉（第 67 章）。
// 这一章自己的说法：宗旨 = 土里的那一条根；根据 = 渔网最上面的大绳。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, LEAF, STRAW, WARM } from './tao-te-ching-30.js';
import { props } from './tao-te-ching-66.js';
import { treasures } from './tao-te-ching-67.js';

export const BEATS = [
  { at: '我的话很容易懂', set: 'ditch', dur: 7.5, p: {} },
  { at: '可天下没有人能懂', set: 'fork', dur: 7.5, p: {} },
  { at: '说话有宗旨', set: 'root', dur: 7.5, p: {} },
  { at: '做事有根据', set: 'net', dur: 7, p: {} },
  { at: '不懂这些', set: 'fruit', dur: 7, p: {} },
  { at: '了解我的人很少', set: 'few', dur: 8, p: {} },
  { at: '圣人穿着粗布衣服', set: 'robe', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const SEED = (() => { const q = seeded(7001), out = []; for (let x = 226; x < R; x += 13) for (const y of [232, 250, 270]) out.push([x + q() * 6 + (y % 3) * 3, y, q() * 6.28]); return out; })();
// 陡山上来回拐的小路
const CLIMB = [[70, 240], [104, 214], [150, 190], [118, 166], [172, 142], [146, 118], [196, 92], [182, 74], [214, 54]];
const upto = (list, u) => { const v = cl(u) * (list.length - 1), n = Math.min(list.length - 2, Math.floor(v)); return [lerp(list[n][0], list[n + 1][0], v - n), lerp(list[n][1], list[n + 1][1], v - n)]; };
// 果树：主枝与果子。果子 [第几根枝, 枝上哪里]
const LIMBS = [[[200, 206], [196, 150], [140, 128], [112, 96]], [[200, 206], [198, 140], [168, 96], [150, 58]], [[200, 206], [202, 130], [204, 84], [208, 40]], [[200, 206], [204, 142], [238, 100], [254, 62]], [[200, 206], [206, 152], [262, 130], [292, 100]]];
const bez = ([a, b, c, d], u) => { const v = 1 - u, f = (i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]; return [f(0), f(1)]; };
const FRUIT = [[0, 0.99, 0, 9], [0, 0.78, 4, 10], [1, 0.98, -8, 6], [1, 0.76, -2, 11], [2, 0.97, 9, 8], [2, 0.72, -4, 10], [3, 0.98, 8, 8], [3, 0.77, 4, 11], [4, 0.99, 2, 9], [4, 0.78, -2, 11]];
const LEAVES = (() => { const q = seeded(7013); return Array.from({ length: 150 }, (_, n) => { const [x, y] = bez(LIMBS[n % 5], 0.58 + q() * 0.46); return [x + (q() - 0.5) * 46, y + (q() - 0.5) * 34, q() * 3.1, q()]; }); })();
const WALKERS = (() => { const q = seeded(7019); return Array.from({ length: 18 }, (_, n) => [n * 22 + q() * 8, 246 + (n % 3) * 13 + q() * 4]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, moon, path, seg, sky } = K, P = props(K), { jade } = treasures(P);
  const { earth, foot, gaze, ground, haze, house, lamp, man, sage, shade, shape, sides, step, tufts } = P;
  /** 一颗果子：有柄有叶，和光点（人）分得开 */
  const fruitlet = (x, y) => { haze(x, y, 13, 0.4); seg(x, y - 5, x + 1, y - 10, '150,120,116', 1, 1.5); ell(x + 4.6, y - 9, 4, 1.9, -0.4); fill(`rgb(${LEAF})`); ell(x, y, 5.6, 6); fill('#d99a3e'); ink('255,226,158', 1, 1.2); ell(x - 1.8, y - 2, 1.3, 1.8, 0.5); fill('rgba(255,244,214,0.9)'); };
  /** 果树。shine(n) 第 n 颗果子多亮；has(n) 还在不在树上；trace 顺着枝子往下亮了多少 */
  const orchard = (now, { has = () => 1, trace = 0 } = {}) => {
    haze(200, 96, 120, 0.22); LIMBS.forEach((l, n) => { for (let u = 0; u < 1; u += 0.1) seg(...bez(l, u), ...bez(l, Math.min(1, u + 0.1)), '150,120,116', 1, lerp(9, 2.2, u)); }); for (const [x, y, t, o] of LEAVES) { ell(x + Math.sin(now + o * 9) * 1.2, y, 7, 4, t); fill(`rgba(70,132,120,${0.45 + 0.4 * o})`); }
    if (trace > 0) LIMBS.forEach((l) => { const pts = []; for (let u = 1; u >= 1 - trace - 0.001; u -= 0.05) pts.push(bez(l, cl(u))); if (pts.length > 1) { path(pts); ink('255,214,130', 0.95, 2.6); } });
    FRUIT.forEach(([b, u, dx, dy], n) => { if (!has(n)) return; const [x, y] = bez(LIMBS[b], u); seg(x, y, x + dx, y + dy - 4, STRAW, 1, 1.1); fruitlet(x + dx, y + dy + Math.sin(now * 1.2 + n) * 0.8); });
  };
  const roots = (k, a = 1) => { for (const [e, y, l] of [[-1, 222, 74], [1, 226, 82], [-1, 240, 52], [1, 246, 56]]) { g.beginPath(); g.moveTo(200, y - 8); g.quadraticCurveTo(200 + e * l * 0.4, y - 2, 200 + e * l, y + 16); ink('150,120,116', 0.8 * a, 2.4); } const pts = []; for (let u = 0; u <= 1.001; u += 0.1) pts.push([200 + Math.sin(u * 5) * 5, lerp(200, 284, u)]); path(pts); ink('150,120,116', a, 11); const lit = pts.slice(0, Math.max(0, Math.round(k * 10)) + 1); if (k > 0.05) { path(lit); ink('255,214,130', a, 6); haze(202, lerp(206, 262, k), 60 * k + 8, 0.95 * k * a); } };
  return {
    // 挪开一块石头，水自己流进田里
    ditch: ({ s, now, half }) => {
      sky(); hills(192, L, R, 0.8); ground(192); tufts(206, 224, half, 0.3); for (const x of [-250, -90]) house(x, 208, 1.2); { g.fillStyle = '#2d2830'; g.fillRect(214, 222, R, 300); seg(214, 222, R, 222, CLAY, 0.9, 1.4); } const mv = ramp(s, 1, 2.6), w = ramp(s, 1.8, 5.2), x1 = lerp(140, half + 220, w);
      path([[L, 224], [214, 224], [214, 250], [L, 250]]); g.closePath(); fill('#17131f'); seg(L, 224, 214, 224, CLAY, 0.9, 1.4); seg(L, 250, 214, 250, CLAY, 0.9, 1.4); g.fillStyle = '#3f6fb4'; g.fillRect(L, 228, Math.min(x1, 214) - L, 19); if (x1 > 214) { g.fillStyle = 'rgba(63,111,180,0.55)'; g.fillRect(214, 226, x1 - 214, 60); } seg(L, 228, Math.min(x1, 214), 228, LAMP, 1, 1.3); for (let n = 0; n < 30; n++) { const x = L + ((n * 53 + now * (6 + 30 * w)) % 634); if (x + 16 < Math.min(x1, 214)) seg(x, 234 + (n % 3) * 4, x + 15, 234 + (n % 3) * 4, LAMP, 0.65, 1.1); }
      for (const [x, y, t] of SEED) { if (x > 200 + half + 10) continue; const up = cl((x1 - x) / 40) * ramp(s, 2.4, 5.6), v = Math.sin(now * 1.2 + t) * 1.2; for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 3, y - 9 - 5 * up, x + d * 5 + (1 - up) * 11 + v, y - lerp(5, 20, up) * (1 - Math.abs(d) * 0.2)); ink(up > 0.5 ? '164,222,170' : '150,136,104', 1, 1.8); } }
      const sx = lerp(148, 128, mv), sy = lerp(238, 208, mv) - Math.sin(Math.PI * mv) * 16; shape([[-14, 11], [-16, -3], [-7, -13], [8, -12], [16, -1], [13, 11]].map(([x, y]) => [x + sx, y + sy]), '#3a4872', LAMP, 1, 1.6); sage(lerp(152, 104, mv), lerp(206, 206, mv), 8, now); for (const [x, y] of [[262, 206], [296, 210], [340, 206]]) man(x, y, 5.4, 0.5 + 0.5 * w);
    },
    // 平平的路没有人走
    fork: ({ s, now, half }) => {
      sky(); hills(212, L, R, 0.7); ground(212); const M = [[62, 222], [84, 176], [112, 130], [150, 96], [176, 60], [214, 40], [240, 74], [264, 120], [290, 160], [318, 222]]; path(M); g.closePath(); fill('#28325e'); path(M); ink(LAMP, 1, 1.8); for (let n = 0; n < 26; n++) { const x = 110 + ((n * 43) % 170), y = 214 - ((n * 31) % 90); if (y > 60 + Math.abs(x - 210) * 1.1) seg(x, y, x - 7, y + 15, PALE, 0.32, 0.9); } path(CLIMB); ink(CLAY, 0.9, 5); path(CLIMB); ink('60,48,60', 1, 2.6);
      path([[L, 236], [R, 236], [R, 266], [L, 266]]); g.closePath(); fill('#3a3448'); seg(L, 236, R, 236, CLAY, 0.8, 1.3); seg(L, 266, R, 266, CLAY, 0.8, 1.3); house(364, 232, 1.3); haze(372, 214, 46, 0.6); for (const x of [-250, 560]) P.bush(x, 226, 1.2);
      for (let n = 0; n < 5; n++) lamp(92 + n * 52, 238, 0.62, now, ramp(s, 0.2 + n * 0.3, 0.8 + n * 0.3)); sage(40, 250, 8, now); if (s > 1) gaze(40, 250, 0, 90, 0.5, GOLD, 0.12);
      for (let n = 0; n < 11; n++) { const u = lerp(-0.12 + n * 0.02, 0.92 - n * 0.082, ramp(s, 0.3, 7.2)); const slip = 0.02 * Math.max(0, Math.sin(now * 1.7 + n * 2)); const q = u < 0 ? [70 + u * 260, 246] : upto(CLIMB, u - slip); man(q[0], q[1] - 6, 5.2); }
    },
    // 一树的果子，同一条根
    root: ({ s, now, half }) => {
      sky(); hills(204, L, R, 0.7); earth(206); tufts(204, 206, half, 0.5); for (let n = 0; n < 70; n++) { const x = L + ((n * 83) % (R - L)), y = 220 + ((n * 37) % 66); if (Math.abs(x - 200) > 24) { ell(x, y, 3.6, 2); ink(CLAY, 0.3, 0.8); } }
      roots(ramp(s, 3.8, 6.4)); orchard(now, { trace: ramp(s, 1, 4) }); sage(86, 196, 8, now); for (const [x, n] of [[-250, 1], [-120, 0], [500, 0], [640, 1]]) (n ? house : P.bush)(x, 206, 1.2);
    },
    // 拉对那一根大绳，整张网就张开
    net: ({ s, now, half }) => {
      sky(); moon(60, 34, 1); hills(204, L, R, 0.8); ground(204); tufts(222, 294, half); sides(214); const k = ramp(s, 1.2, 5.2), ax = 180, ay = lerp(222, 78, k), W = lerp(66, 104, k), by = 254;
      for (const x of [76, 288]) seg(x, 262, x, 50, CLAY, 1, 4); seg(66, 54, 298, 54, CLAY, 1, 4.4); shade(180, 258, 112, 8); const P0 = (m, r) => { const u = m / 12, v = r / 7, x = ax + (u * 2 - 1) * W * (0.08 + 0.92 * v), droop = Math.sin(u * Math.PI) * 10 * v; return [x + (1 - k) * Math.sin(m * 2.1 + r * 1.7) * 8 * v, lerp(ay, by, v ** 0.9) + droop + (1 - k) * Math.cos(m * 1.7 + r * 2.3) * 7 * v]; };
      for (let r = 0; r < 7; r++) for (let m = 0; m < 12; m++) { const a = P0(m, r), b = P0(m + 1, r + 1), c = P0(m + 1, r), d = P0(m, r + 1); seg(...a, ...b, LAMP, 0.75, 1); seg(...c, ...d, LAMP, 0.75, 1); } for (let m = 0; m <= 12; m++) { const [x, y] = P0(m, 7); ell(x, y + 2, 2.8, 3.4); fill('#8a6450'); ink(CLAY, 1, 1); } { const e = []; for (let m = 0; m <= 12; m++) e.push(P0(m, 7)); path(e); ink(STRAW, 1, 1.8); }
      const X = lerp(306, 352, k); path([[ax, ay], [ax, 54], [288, 54], [X, 226]]); ink('70,48,30', 1, 5.4); path([[ax, ay], [ax, 54], [288, 54], [X, 226]]); ink(GOLD, 1, 3.4); haze(ax, ay, 22, 0.8); ell(ax, ay, 5, 5); fill(`rgb(${WARM})`); sage(X, 226 + step(now, 0, k > 0 && k < 1 ? 1 : 0), 8.5, now);
    },
    // 每个人只看手上那一颗
    fruit: ({ s, now, half }) => {
      sky(); hills(204, L, R, 0.7); earth(206); tufts(204, 206, half, 0.5); for (let n = 0; n < 70; n++) { const x = L + ((n * 83) % (R - L)), y = 220 + ((n * 37) % 66); if (Math.abs(x - 200) > 24) { ell(x, y, 3.6, 2); ink(CLAY, 0.3, 0.8); } }
      const got = [[0, 44, 0.2], [2, 86, 0.6], [3, 128, 1], [7, 270, 0.4], [8, 316, 0.8], [6, 358, 1.2]]; roots(0.85, 1 - 0.45 * ramp(s, 3, 6)); orchard(now, { has: (n) => !got.some(([f, , d]) => f === n && s > d + 0.8) }); sage(200, 192, 8, now, 0.75);
      got.forEach(([f, x, d], n) => { const e = x < 200 ? -1 : 1, t = ramp(s, d + 0.8, d + 2.2), o = ramp(s, d + 2.2, d + 4), [b, u, dx, dy] = FRUIT[f], [fx, fy] = bez(LIMBS[b], u), X = lerp(200 + (x - 200) * 0.72, x, o); man(X, 194 + step(now, n, o > 0 && o < 1 ? 1 : 0), 6); if (t > 0) { fruitlet(lerp(fx + dx, X + e * 15, t), lerp(fy + dy, 199, t)); gaze(X, 193, e > 0 ? 0.4 : Math.PI - 0.4, 22, 0.9 * t, LAMP, 0.4); } });
    },
    // 一大群人走过去，只有一个人跟上脚印
    few: ({ s, now, half }) => {
      sky(); moon(66, 32, 1); hills(196, L, R, 0.7); ground(214); tufts(232, 294, half); const hill = (x) => 226 - 108 * cl((x - 214) / 170) ** 1.2 * (x < 392 ? 1 : 1); { const pts = []; for (let x = 206; x <= R; x += 8) pts.push([x, x < 400 ? hill(x) : 118 + (x - 400) * 0.16]); path([...pts, [R, 232], [206, 232]]); g.closePath(); fill('#26305a'); path(pts); ink(LAMP, 1, 1.7); for (let n = 0; n < 26; n++) { const x = 286 + n * 19, y = (x < 400 ? hill(x) : 124) + 14 + (n % 3) * 18; if (y < 218) seg(x, y, x - 7, y + 14, PALE, 0.28, 0.9); } }
      const go = ramp(s, 0, 7.8), up = ramp(s, 3, 7.4); for (let x = 224; x < 356; x += 17) foot(x, hill(x) + 7, 0.72, -0.45, 1); sage(372, hill(372) - 9, 8.5, now); haze(372, hill(372) - 9, 60, 0.4);
      WALKERS.forEach(([d, y], n) => { if (n === 9) return; const x = -190 + d + go * 330; man(x, y + step(now, n, go < 1 ? 1 : 0), 5.4, 0.85); if (half > 300) man(x - 400, y, 5.4, 0.85); }); const x0 = lerp(-20, 214, ramp(s, 0, 3)), x = lerp(x0, 330, up); man(x, (up > 0 ? hill(x) - 6 : lerp(250, 220, ramp(s, 1.4, 3))) + step(now, 9, s < 7.4 ? 1 : 0), 6.4); if (up > 0) haze(x, hill(x) - 6, 26, 0.7 * up);
    },
    // 粗布衣服，衣襟里有一块玉
    robe: ({ s, now, half }) => {
      sky(); hills(214, L, R, 0.7); ground(214); tufts(262, 296, half); sides(224); const k = ramp(s, 2.6, 5.2), C = '206,184,148', X = 200, w = Math.sin(now * 0.8) * 1.4; shade(X, 256, 92, 7); for (const e of [-1, 1]) { seg(X + e * 104, 256, X + e * 104, 44, CLAY, 1, 4.2); seg(X + e * 104 - 13, 257, X + e * 104 + 13, 257, CLAY, 1, 4.2); } seg(X - 116, 50, X + 116, 50, CLAY, 1, 4.4); haze(X, 122, 120, 0.4 * k, '200,240,214');
      // 两只大袖、衣身
      for (const e of [-1, 1]) { path([[X + e * 28, 46], [X + e * 92, 48], [X + e * 92 + w, 118], [X + e * 78 + w, 122], [X + e * 42, 92]]); g.closePath(); fill('#5a4c42'); ink(C, 1, 1.7); } const body = () => { g.beginPath(); g.moveTo(X - 46, 46); g.lineTo(X - 14, 46); g.lineTo(X, 58); g.lineTo(X + 14, 46); g.lineTo(X + 46, 46); g.lineTo(X + 48, 150); g.quadraticCurveTo(X + 58 + w, 200, X + 62 + w, 236); g.lineTo(X - 62 + w, 236); g.quadraticCurveTo(X - 58 + w, 200, X - 48, 150); g.closePath(); }; body(); fill('#6a5a4c'); ink(C, 1, 1.9);
      g.save(); body(); g.clip(); for (let y = 50; y < 240; y += 6) seg(X - 70, y, X + 70, y + 2, C, 0.24, 0.9); for (let x = -66; x < 70; x += 6) seg(X + x, 44, X + x * 1.1 + w, 240, C, 0.18, 0.9); shape([[X + 14, 196], [X + 38, 192], [X + 40, 218], [X + 17, 220]], '#7c6852', C, 0.9, 1.2); shape([[X - 44, 166], [X - 26, 168], [X - 28, 186], [X - 46, 184]], '#54483e', C, 0.9, 1.2); g.restore(); for (const [a, b, c, d] of [[14, 196, 38, 192], [38, 192, 40, 218], [40, 218, 17, 220], [17, 220, 14, 196], [-44, 166, -26, 168], [-28, 186, -46, 184]]) for (let u = 0.12; u < 1; u += 0.25) { const sx = X + lerp(a, c, u), sy = lerp(b, d, u), f = Math.abs(c - a) > Math.abs(d - b); seg(sx - (f ? 0 : 2.6), sy - (f ? 2.6 : 0), sx + (f ? 0 : 2.6), sy + (f ? 2.6 : 0), WARM, 0.75, 1.1); }
      // 衣襟：右边压着左边；打开时往两边让，露出里面
      const o = 26 * k; if (k > 0.02) { g.save(); path([[X, 56], [X + 4 + o, 96], [X + 12, 146], [X - 12, 146], [X - 4 - o, 96]]); g.closePath(); fill('#1b1a26'); g.clip(); haze(X, 112, 60, 0.9 * k, '190,240,210'); g.restore(); jade(X, 114, 19 * ramp(k, 0.15, 1), 1, cl(k * 1.6)); }
      for (const e of [-1, 1]) { g.beginPath(); g.moveTo(X + e * 14, 45); g.quadraticCurveTo(X + e * (7 + o * 1.25), 90, X + (e < 0 ? lerp(3, -13, k) : lerp(-26, 13, k)), e < 0 ? lerp(84, 147, k) : 147); ink(C, 1, 8.6); ink('112,92,74', 1, 6); } /* 右衽：从看的人右边斜到左边的那一片压在上面 */ g.beginPath(); g.rect(X - 50, 146, 100, 10); fill('#4a3b38'); ink(C, 1, 1.4); for (const e of [-3, 5]) seg(X + e, 156, X + e * 1.8 + w, 188, C, 1, 2.6);
      for (let n = 0; n < 6; n++) { const x = lerp(-30 - n * 34, 420 - n * 34 + 40, ramp(s, 0, 7.8)); man(x, 262 + (n % 2) * 9 + step(now, n, s < 7.8 ? 1 : 0), 5.6, 0.9); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
