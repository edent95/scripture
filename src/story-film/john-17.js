// 《约翰福音》第 17 章故事版的画面：耶稣的祷告。从他自己，到身边的门徒，到后来的人。
// 同一个夜空底下的同一个角度（pray）回来四次：先只有他一圈光，再多出十一个门徒的一圈，再多出后来的人一圈一圈往外，到最后每一点里面都有金光。
// 光的说法照第 1、13 章：耶稣 金，彼得 橙，别的门徒 蓝白；后来的人 暖白；世界上的众人 灰蓝，恨他们的 红；父 高处的大光；那恶者 一团红黑的影。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, RND, STONE, WINE } from './john-1.js';
import { RED, talk } from './john-13.js';

const WATER = '150,196,244', GREY = '132,146,184', LATE = '255,226,190';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('就抬头望天', 'pray', 7.5, { one: 1 }),
  b('管理所有人的权柄', 'given', 8),
  b('认识你这位独一的真上帝', 'know', 8),
  b('你交给我做的工作，我已经完成了', 'work', 8.5),
  b('就是世界还没有以前', 'before', 8.5),
  b('接着他为门徒求', 'pray', 7.5, { one: 1, two: 1 }),
  b('他们本来是父的', 'yours', 8),
  b('父赐给他的话', 'words', 7.5),
  b('你的也是我的', 'share', 8),
  b('他们却还在世界上', 'leave', 7.5),
  b('使他们合而为一，像我们一样', 'flame', 8),
  b('只有那灭亡之子', 'lost', 7.5),
  b('让他们心里充满他的喜乐', 'fill', 7),
  b('世界恨他们，因为', 'hated', 7.5),
  b('只求你保守他们脱离那恶者', 'keep', 8),
  b('求你用真理使他们成为圣洁', 'apart', 7.5),
  b('我也照样派他们到世界上去', 'sent', 8),
  b('他求的不只是眼前这些人', 'pray', 9, { one: 1, two: 1, three: 1 }),
  b('因他们的话而信我的人', 'pass', 8.5),
  b('正如你在我里面', 'inone', 8),
  b('使他们合而为一：他在他们里面', 'glory', 8.5),
  b('我愿我在哪里', 'where', 8),
  b('世界不认识你，我却认识你', 'behind', 7.5),
  b('还要再告诉他们', 'pray', 9.5, { one: 1, two: 1, three: 1, core: 1 }),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { pray: { one: 0, two: 0, three: 0, core: 0 } });

/** 后来的人：一圈比一圈远、一圈比一圈多 */
const LATER = []; for (let r = 0; r < 5; r++) for (let n = 0; n < 22 + r * 10; n++) LATER.push([r, (n / (22 + r * 10)) * TAU + r * 0.4 + RND[(n * 7 + r * 31) % 300][0] * 0.12, RND[(n * 3 + r * 17) % 300][1]]);

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const T = talk(K), { arc, basin, bowl, box, curve, dove, fade, far, flat, friend, glow, ground, haze, high, house, jesus, lamp, land, loaf, mat, one, prints, rings, road, say, seat, shade, shape, stoneJar, tufts, village } = T;
  const dim = (x, y, r = 4, a = 1) => { ell(x, y, r, r); fill(`rgba(84,96,132,${a})`); ink(GREY, 0.85 * a, 1); };

  return {
    pray({ s, now, p, B }) {
      // 他抬头：高处的大光和他连着。光圈一层一层往外：他自己 → 十一个门徒 → 后来的人，直到天边
      const A = p.one, k2 = p.two, k3 = p.three, c = p.core, X = 200, Y = 170, q3 = B.p.core ? 1 : B.p.three ? ramp(s, 1.2, 7.6) : 0, q2 = B.p.three ? 1 : B.p.two ? ramp(s, 0.8, 5) : 0; sky(1); high(0.7 + 0.5 * A); ground(124, '#121a34'); haze(X, Y, 90 + 90 * k2 + 330 * k3, 60 + 50 * k2 + 90 * k3, 1.2);
      for (let n = 0; n < 16; n++) { const q = (now * 0.2 + n / 16) % 1; ell(X + Math.sin(n * 3) * 9 * (1 - q), lerp(Y - 12, -10, q), 1.9, 2.8); fill(`rgba(${n % 2 ? GOLD : HOLY},${A * Math.sin(q * Math.PI)})`); }
      const oval = (rx, a, w) => { g.save(); g.beginPath(); g.rect(L * 2, 125, 4000, 900); g.clip(); ell(X, Y + rx * 0.05, rx, rx * 0.36); fill(`rgba(${GOLD},${0.09 * a})`); ink(GOLD, a, w); g.restore(); }; haze(X, Y, 60 * A + 1, 40 * A + 1, 1.3 * A); if (q2 > 0) oval(lerp(34, 92, q2), 0.75 * q2, 1.6);
      if (q3 > 0) for (let r = 0; r < 5; r++) { const o = ramp(q3, r * 0.16, r * 0.16 + 0.3); if (o > 0) oval(lerp(92 + r * 56, 148 + r * 62, o), 0.6 * o * (1 - r * 0.12), 1.3); }
      if (q3 > 0) LATER.forEach(([r, a, z], n) => { const o = ramp(q3, r * 0.16 + 0.08 + z * 0.08, r * 0.16 + 0.3 + z * 0.08), rx = 148 + r * 62 - 14 - z * 22, x = X + Math.cos(a) * rx, y = Y + rx * 0.05 + Math.sin(a) * rx * 0.36; if (o <= 0 || y < 128) return; if (c > 0.01) { haze(x, y, 13, 10, 0.9 * c); } light(x, y, 3.4 + z, LATE, 0.92 * o); if (c > 0.01) light(x, y, 2, GOLD, ramp(c, r * 0.14, r * 0.14 + 0.35)); void n; });
      if (q2 > 0) for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU + 0.3, x = X + Math.cos(a) * 70, y = Y + 4 + Math.sin(a) * 25, o = ramp(q2, n * 0.05, 0.4 + n * 0.05); haze(x, y, 24 * o, 18 * o, 0.8 * o); friend(n === 2 ? 0 : 1, x, y, now, 5.4, o); light(x, y, 2.8, GOLD, ramp(c, 0, 0.3)); } jesus(X, Y, now, 11, 1, 3); if (c > 0.01) glow(X, Y, 0.6 * c, now, 150);
    },
    given({ s, now }) {
      // 所有的人都在他下面；他把永远的生命给父所给他的每一个人，像一股活水，流到谁那里谁就亮起来
      const k = ramp(s, 0.4, 7); sky(1); high(1); ground(150, '#151d38'); haze(200, 96, 170, 90, 1.1); for (let n = 0; n < 70; n++) { const [a, c, d] = RND[n + 9]; dim(-120 + a * 640, 160 + c * 94, 3.4 + d, 0.9); } const Q = Array.from({ length: 14 }, (_, n) => [34 + ((n * 5) % 14) * 25.5, 180 + ((n * 37) % 66)]); Q.forEach(([x, y], n) => { const q = ramp(k, n * 0.045, n * 0.045 + 0.34), P = (t) => [lerp(200, x, t) + Math.sin(t * 6 + now + n) * 5 * Math.sin(t * Math.PI), lerp(104, y, t ** 1.15)]; const pts = []; for (let t = 0; t <= q + 0.001; t += 0.04) pts.push(P(t)); if (pts.length > 1) { path(pts); ink(WATER, 0.5, 3.4); path(pts); ink(HOLY, 0.7, 1.1); } const o = ramp(q, 0.85, 1); haze(x, y, 34 * o, 26 * o, 1.1 * o); light(x, y, 6, '255,240,206', o); }); jesus(200, 94, now, 13, 1, 3);
    },
    know({ s, now }) {
      // 一个人走近，站在他和高处的大光面前；走得越近，自己也越亮
      const k = ramp(s, 0.4, 6), P = curve([22, 262], [90, 236], [120, 224], [206, 192]), [x, y] = P(k); sky(1); haze(292, 60, 330, 230, 1.3); haze(292, 60, 180, 130, 1.3, HOLY); glow(292, 64, 0.8, now, 170); land((u) => 206 - 26 * Math.exp(-(((u - 290) / 110) ** 2)), L, R, '#18213e', LAMP); jesus(292, 160, now, 13, 1, 3); road(P, 30, 12); prints(P, k, LATE, 0.9, 0.08); haze(x, y - 8, 30 + 80 * k, 24 + 56 * k, 0.4 + 0.9 * k); one(x, y - 8, LATE, lerp(5, 10, k), lerp(0.55, 1, k), now); light(x, y - 8, 4.6, GOLD, ramp(k, 0.6, 1)); if (k > 0.7) for (let n = 0; n < 7; n++) { const q = (now * 0.4 + n / 7) % 1; ell(lerp(x + 10, 278, q), lerp(y - 10, 162, q) - Math.sin(q * Math.PI) * 9, 1.8, 1.8); fill(`rgba(${GOLD},${Math.sin(q * Math.PI)})`); }
    },
    work({ s, now }) {
      // 他走过的路上，一样一样做完的事（都是这卷书前面写过的）：石缸里的酒、饼和鱼、拿起来的褥子、洗脚的水盆
      const P = curve([-20, 252], [120, 268], [200, 190], [372, 176]), k = ramp(s, 0.3, 7), [x, y] = P(k * 0.93); sky(1); high(0.8, 340, 0); far(140, 0.7); ground(146, '#1a2341'); road(P, 40, 14); prints(P, k * 0.93, GOLD, 1, 0.05); const it = (t, dx, dy, z, f) => { const [u, v] = P(t), q = ramp(k * 0.93, t, t + 0.12); fade(q, () => { haze(u + dx, v + dy, 60 * z, 40 * z, 1.1 * q); at(u + dx, v + dy, 0, () => { g.scale(z, z); f(); }); }); };
      it(0.14, 4, -26, 1.05, () => { stoneJar(-10, 14, 0.85, 1, WINE, 0); bowl(20, 14, 0.8, 1, WINE); }); it(0.36, 2, -34, 0.95, () => { shape([[-30, -12], [-24, 12, -10, 14], [10, 14], [24, 12, 30, -12]]); g.closePath(); fill('#6a4e34'); ink('236,196,140', 1, 1.3); for (let m = -3; m < 4; m++) seg(m * 8, -10, m * 6, 13, '236,196,140', 0.5, 1); for (const [a, c] of [[-18, -15], [0, -17], [18, -14], [-9, -23], [9, -23]]) loaf(a, c, 10); }); it(0.56, 40, 34, 1, () => { path([[-52, 8], [6, 8], [18, -8], [-38, -8]]); g.closePath(); fill('#6a5438'); ink('236,196,140', 1, 1.3); for (let m = 1; m < 6; m++) seg(-52 + m * 10, 8, -38 + m * 9.6, -8, '236,196,140', 0.45, 0.9); g.beginPath(); g.roundRect(4, -15, 15, 26, 7); fill('#8a6c48'); ink('236,196,140', 1, 1.4); ell(11.5, 7, 4.4, 3.6); ink('236,196,140', 1, 1); }); it(0.74, -4, -44, 1, () => { basin(0, 20, 1.05, 1, now); T.towel(-20, 2, 0.5, now, 44); }); jesus(x, y - 8, now, lerp(10, 8, k), 1, 3);
    },
    before({ s, now }) {
      // 地、村子、星星一样一样退掉，剩下还什么都没有以前：两片光在一起
      const k = ramp(s, 0.4, 3.8), w = ramp(s, 3.6, 7.6); sky(1 - k); g.fillStyle = `rgba(4,6,16,${k})`; g.fillRect(L * 2, -600, 3000, 1500); fade(1 - k, () => { far(178, 1); ground(184, '#1a2341'); for (const [x, z] of [[60, 0.5], [330, 0.5], [200, 0.36]]) village(x, 192, z, 0.7, now, x); T.olive(130, 226, 1, now); T.olive(280, 232, 1, now); }); const D = lerp(92, 50, w), y = lerp(150, 132, w); haze(200, 132, 340 * (0.3 + 0.7 * w), 250 * (0.3 + 0.7 * w), 1.3); haze(200 + D * 0.4, y - 20, 190, 150, 1.2, HOLY); haze(200 - D, y + 10, 130, 104, 1.4); if (w > 0.1) glow(200, 128, w, now, 190); light(200 + D * 0.8, y - 12, lerp(18, 30, w), HOLY, 1); jesus(200 - D * 0.8, lerp(196, y + 8, w), now, lerp(10, 20, w), 1, 3); for (let n = 0; n < 9; n++) { const q = 196 + n * 9, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, q + Math.sin(x * 0.03 + now * 0.6 + n) * 2.6]); path(pts); ink(GOLD, 0.28 * w * (1 - n / 10), 1); }
    },
    yours({ s, now }) {
      // 他们先在父的光里；父把他们一个个从灰蒙蒙的人群上头交到他这里
      const k = ramp(s, 0.4, 7); sky(1); haze(96, 30, 280, 170, 1.3); haze(96, 30, 140, 90, 1.2, HOLY); ground(178, '#151d38'); for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 77]; dim(-120 + a * 340, 192 + c * 62, 3.4 + d, 0.8); } haze(306, 178, 160, 100, 1.1); jesus(306, 158, now, 12, 1, 3); for (let n = 0; n < 11; n++) { const q = ramp(k, n * 0.06, n * 0.06 + 0.36), a = Math.PI * (0.02 + n * 0.096), x0 = 96 + Math.cos(n * 2.4) * (12 + n * 4.6), y0 = 56 + Math.sin(n * 2.4) * (8 + n * 2.6), x1 = 306 + Math.cos(a) * 72, y1 = 176 + Math.sin(a) * 58, F = (t) => [lerp(x0, x1, t), lerp(y0, y1, t) - Math.sin(t * Math.PI) * 26]; if (q > 0 && q < 1) for (let m = 1; m < 6; m++) { const [u, v] = F(Math.max(0, q - m * 0.03)); ell(u, v, 2.6 - m * 0.35, 2.6 - m * 0.35); fill(`rgba(${HOLY},${0.7 - m * 0.11})`); } const [x, y] = F(q); haze(x, y, 28, 20, 0.7); friend(n === 4 ? 0 : 1, x, y, now, 5.8); }
    },
    words({ s, now }) {
      // 高处来的一样一样，落到他手里，他原样交到每个人手里
      const Q = arc(200, 206, 150, 34, 11), k = cl((s - 0.4) / 6.4); sky(1); high(1.1); haze(200, 0, 180, 90, 1, HOLY); ground(188, '#18213e'); jesus(200, 104, now, 12, 1, 3); glow(200, 104, 0.35, now, 90); Q.forEach(([x, y], n) => { const t = cl((k - ((n * 4) % 11) * 0.062) / 0.36), a = cl(t * 2), c = cl(t * 2 - 1), o = ramp(c, 0.9, 1); if (t > 0 && t < 1) { const u = c > 0 ? lerp(200, x, c) : 200, v = c > 0 ? lerp(104, y - 13, c) - Math.sin(c * Math.PI) * 22 : lerp(-8, 104, a); haze(u, v, 20, 16, 1); light(u, v, 4.4, HOLY, 1); } haze(x, y, 34 * o, 26 * o, 1.1 * o); friend(n === 4 ? 0 : 1, x, y, now, 5.8); if (o > 0) light(x, y - 13, 4, HOLY, o); });
    },
    share({ s, now }) {
      // 他和父当中，光来来回回，不分彼此；他们都在这两片光交在一起的地方，也亮了
      const k = ramp(s, 0.3, 4.6), D = lerp(128, 58, k); sky(1); ground(206, '#141c36', 0.6); const F = [200 + D * 0.9, 58], S = [200 - D * 0.9, 132]; haze(F[0], F[1] + 6, 190, 130, 1.3, HOLY); haze(S[0], S[1], 180, 120, 1.3); glow(F[0], F[1], 0.5, now, 100); light(F[0], F[1], 22, HOLY, 1); jesus(S[0], S[1], now, 14, 1, 1); for (let n = 0; n < 22; n++) { const q = (now * 0.24 + n / 22) % 1, e = n % 2 ? 1 : -1, b = Math.sin(q * Math.PI) * 16; ell(lerp(S[0], F[0], q) + e * b * 0.5, lerp(S[1], F[1], q) + e * b, 2.2, 2.2); fill(`rgba(${e > 0 ? GOLD : HOLY},${Math.sin(q * Math.PI)})`); } [[92, 232], [118, 250], [140, 222], [166, 244], [186, 260], [204, 226], [228, 248], [250, 218], [268, 254], [294, 236], [316, 250]].forEach(([x, y], n) => { const q = ramp(s, 3 + n * 0.22, 4.6 + n * 0.22); haze(x, y, 36 * q, 28 * q, 1.1 * q); friend(n === 4 ? 0 : 1, x, y, now, 5.8); light(x, y, 3.2, GOLD, q); });
    },
    leave({ s, now }) {
      // 他一级一级往高处的光里去；他们留在下面，四围都是夜里的村子和陌生人
      const k = ramp(s, 0.4, 6.4), y = lerp(196, 22, k); sky(0.8); high(1.1); far(166, 0.8); ground(172, '#131a34'); for (const [x, z] of [[24, 0.5], [376, 0.5], [118, 0.34], [282, 0.34]]) village(x, 180, z, 0.25, now, x); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 120], x = -80 + a * 560; if (Math.abs(x - 200) < 76) continue; dim(x, 198 + c * 54, 3.6 + d, 0.8); } for (let n = 1; n < 14; n++) { const v = y + n * 13; if (v < 200) { ell(200, v, 2.2, 3); fill(`rgba(${GOLD},${0.9 - n * 0.06})`); } } jesus(200, y, now, lerp(11, 7, k), 1, 3); for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU + 0.2, r = lerp(58, 40, k); friend(n === 3 ? 0 : 1, 200 + Math.cos(a) * r, 222 + Math.sin(a) * r * 0.5, now, 5.6, lerp(1, 0.8, k)); }
    },
    flame({ s, now }) {
      // 十一盏灯各点各的火；聚拢来，十一朵火合成一朵大的
      const k = ramp(s, 1.6, 5.4), w = ramp(s, 4.8, 7.2); sky(0.9); high(0.6 + 0.4 * w); ground(196, '#171e3a'); haze(200, 150, 240 * w + 60, 170 * w + 40, 1.2 * w + 0.2); const F = (x, y, z, a) => { shape([[x, y - 24 * z], [x + 11 * z + Math.sin(now * 6 + x) * z, y - 8 * z, x + 6 * z, y - 1 * z], [x, y + 3 * z, x - 6 * z, y - 1 * z], [x - 11 * z, y - 8 * z, x, y - 24 * z]]); g.closePath(); fill(`rgba(255,196,96,${a})`); shape([[x, y - 14 * z], [x + 5 * z, y - 5 * z, x, y], [x - 5 * z, y - 5 * z, x, y - 14 * z]]); g.closePath(); fill(`rgba(255,246,214,${a})`); }; const Q = arc(200, 190, 152, 40, 11, -0.04, 1.04); Q.forEach(([x, y], n) => { haze(x, y - 8, 28, 22, 0.8); shape([[x - 9, y], [x - 7, y + 7, x, y + 7], [x + 8, y + 7, x + 13, y - 1], [x + 4, y + 1, x - 9, y]]); g.closePath(); fill('#8a5a3a'); ink('236,180,130', 1, 1.1); const q = cl(k * 1.4 - Math.abs(n - 5) * 0.07), u = lerp(x + 11, 200 + (n - 5) * 7 * (1 - w), q), v = lerp(y - 1, 152, q) - Math.sin(q * Math.PI) * 12; if (w < 1) F(u, v, lerp(0.62, 1, q), 1 - w); }); if (w > 0) { haze(200, 140, 150 * w, 110 * w, 1.3 * w); T.fire(200, 170, 34 * w, 74 * w, now, w); }
    },
    lost({ s, now }) {
      // 他围着他们转了一圈，一个个护着：十一点光都在；只有一个垫子空着，暗的
      const Q = arc(200, 186, 128, 46, 12, -0.5, 1.4).map((_, n) => { const a = (n / 12) * TAU - 1.57; return [200 + Math.cos(a) * 126, 196 + Math.sin(a) * 44]; }), k = cl((s - 0.4) / 5.6), D = ramp(s, 4.6, 6.8), t = k * 12; sky(0.8); high(0.5); ground(140, '#161d39'); const a = (k * 12 / 12) * TAU - 1.57 - 0.2, jx = lerp(200 + Math.cos(a) * 94, 200, D), jy = lerp(190 + Math.sin(a) * 28, 186, D); Q.forEach(([x, y], n) => { ell(x, y + 9, 15, 5); fill(n === 5 ? '#0a0d1a' : '#4a3c2c'); ink(n === 5 ? '226,120,108' : '206,172,120', n === 5 ? 1 : 0.8, 1.1); if (n === 5) { haze(x, y, 44, 32, 1.2 * D, '4,5,14'); g.setLineDash([3, 4]); ring(x, y, 8, RED, 0.8 * D + 0.2, 1.8); g.setLineDash([]); return; } const o = ramp(t, n, n + 0.8); haze(x, y, 34 * o, 26 * o, 1.1 * o); friend(n === 7 ? 0 : 1, x, y, now, 6, lerp(0.55, 1, o)); }); for (let m = 1; m < 12; m++) { const e = a - m * 0.07; if (e < -1.6 || D > 0.6) break; ell(200 + Math.cos(e) * 94, 190 + Math.sin(e) * 28, 2, 2); fill(`rgba(${GOLD},${0.8 - m * 0.07})`); } jesus(jx, jy, now, 10.5, 1, 3);
    },
    fill({ s, now }) {
      // 他把喜乐倒给他们：一个一个从里面涨满，亮得漫出来
      const k = (n) => ramp(s, 0.4 + n * 0.42, 2 + n * 0.42), Q = [[72, 206], [122, 222], [176, 204], [232, 224], [284, 206], [336, 220], [98, 176], [152, 166], [208, 172], [262, 164], [312, 176]]; sky(1); high(0.8, 200, -20); ground(148, '#18213e'); jesus(200, 92, now, 11, 1, 3); Q.forEach(([x, y], n) => { const q = k(n), r = 14; haze(x, y, 54 * q, 42 * q, 1.2 * q); friend(n === 4 ? 0 : 1, x, y, now, lerp(4, 11.5, q), lerp(0.5, 1, q)); light(x, y, 8 * q, GOLD, q); if (q > 0.9) ring(x, y, 14 + Math.sin(now * 3 + n) * 1.4, GOLD, (q - 0.9) * 7, 1.4); if (q > 0 && q < 1) for (let m = 0; m < 7; m++) { const t = (now * 0.7 + m / 7) % 1; ell(lerp(200, x, t), lerp(100, y - 12, t) - Math.sin(t * Math.PI) * 10, 1.9, 2.4); fill(`rgba(${GOLD},${Math.sin(t * Math.PI)})`); } if (q >= 1) for (let m = 0; m < 5; m++) { const t = (now * 0.6 + m / 5) % 1, a = (m / 5) * TAU + n; ell(x + Math.cos(a) * (r + t * 12), y + Math.sin(a) * (r + t * 10), 1.7, 1.7); fill(`rgba(${GOLD},${1 - t})`); } });
    },
    hated({ s, now }) {
      // 人群往一边走，他们往另一边走；人群一个个红起来，朝他们压过来
      const k = cl(s / 7.5), w = ramp(s, 2.4, 6); sky(0.7); high(0.5, 40, 0); far(140, 0.5); ground(146, '#161c37'); haze(300, 200, 200 * w, 100 * w, w, RED); for (let n = 0; n < 54; n++) { const [a, c, d] = RND[n + 44], y = 162 + c * 94, x = lerp(20 + a * 420, 170 + a * 270, w) + Math.sin(now * 0.9 + n) * 4; if (x < lerp(30, 176, w)) continue; if (w < 1) dim(x, y, 4 + d, 1 - w); light(x, y, 4 + d, RED, w * 0.95); for (let m = 1; m < 3; m++) { ell(x - m * 7, y + 4, 1.7, 1); fill(`rgba(${w > 0.5 ? RED : GREY},${0.5 - m * 0.15})`); } } for (let n = 0; n < 11; n++) { const x = lerp(330, 118, ramp(k, 0, 0.8)) - 30 + Math.cos(n * 2.4) * (8 + n * 3.4), y = 206 + Math.sin(n * 2.4) * (6 + n * 2.6); haze(x, y, 28, 20, 1); friend(n === 6 ? 0 : 1, x, y, now, 5.8); for (let m = 1; m < 4; m++) { ell(x + m * 8, y + 5, 2, 1.2); fill(`rgba(${LAMP},${0.7 - m * 0.2})`); } } jesus(lerp(270, 30, ramp(k, 0, 0.8)), 170, now, 9.4, 1, 3);
    },
    keep({ s, now }) {
      // 他们还在原地，没有被带走；红黑的影绕着扑过来，光围成的一圈它进不去
      const k = ramp(s, 0.3, 2.8), a = s * 0.62 - 0.6, H = Math.abs(Math.sin(s * 1.5)), r = lerp(1.75, 1.34, H); sky(0.6); high(1); far(150, 0.6); ground(156, '#141a33'); village(40, 164, 0.4, 0.3, now); village(360, 164, 0.4, 0.3, now, 4); const x = 200 + Math.cos(a) * 118 * r, y = 196 + Math.sin(a) * 52 * r; const S = () => shade(x, y, 1.15, now, 1); if (Math.sin(a) < 0) S(); haze(200, 196, 180 * k, 90 * k, 1.3); for (let n = 0; n < 18; n++) { const q = (now * 0.2 + n / 18) % 1, u = 200 + Math.sin(n * 2.4) * 84; ell(u, lerp(-10, 190, q), 1.8, 2.8); fill(`rgba(${HOLY},${0.9 * k * Math.sin(q * Math.PI)})`); } ell(200, 196, 114, 50); fill(`rgba(${GOLD},${0.12 * k})`); ink(HOLY, 0.95 * k, 2.4); for (let n = 0; n < 11; n++) { const e = (n / 11) * TAU; friend(n === 2 ? 0 : 1, 200 + Math.cos(e) * 74, 198 + Math.sin(e) * 28, now, 6); } if (Math.sin(a) >= 0) S(); if (H > 0.7) { const bx = 200 + Math.cos(a) * 114, by = 196 + Math.sin(a) * 50; for (let n = 0; n < 7; n++) { const e = a + (n - 3) * 0.35; seg(bx + Math.cos(e) * 5, by + Math.sin(e) * 5, bx + Math.cos(e) * 15, by + Math.sin(e) * 15, HOLY, (H - 0.7) * 3.2, 1.8); } }
    },
    apart({ s, now }) {
      // 高处的话像清水一样落下来，把他们身上的灰洗掉，一个个分出来，归到光这一边
      const k = ramp(s, 0.4, 6.4), X = lerp(30, 330, k); sky(1); haze(320, 40, 260, 180, 1.2); haze(320, 40, 120, 90, 1, HOLY); ground(170, '#161d39'); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 201]; dim(-130 + a * 270, 182 + c * 72, 3.6 + d, 0.85); } for (let n = 0; n < 30; n++) { const [a, c] = RND[n + 5], q = (now * 0.6 + c) % 1; shape([[196 + a * 34 + (1 - q) * 40, lerp(20, 236, q)], [195 + a * 34 + (1 - q) * 38, lerp(20, 236, q) + 12]]); ink(n % 3 ? '176,214,250' : HOLY, 0.85 * Math.sin(q * Math.PI), 1.7); } haze(212, 150, 60, 130, 0.7, '176,214,250'); ell(212, 238, 40, 7); ink('176,214,250', 0.7, 1.2); jesus(334, 150, now, 11, 1, 3); for (let n = 10; n >= 0; n--) { const x = X - n * 22, t = lerp(x, 318 + Math.cos(n * 2.4) * (10 + n * 4.6), ramp(k, 0.55, 1)), y = lerp(214 + (n % 3) * 11, 212 + Math.sin(n * 2.4) * (6 + n * 2.6), ramp(k, 0.55, 1)), o = ramp(t, 196, 240); haze(t, y, 34 * o, 26 * o, 1.1 * o); friend(n === 3 ? 0 : 1, t, y, now, 6, lerp(0.5, 1, o)); light(t, y, 3, HOLY, o); }
    },
    sent({ s, now }) {
      // 从大光到他是一条路；从他那里，又分出十一条一样的路，往各处去
      const a = ramp(s, 0.2, 2.2), k = ramp(s, 2.2, 7.4), J = [200, 128]; sky(1); high(1); far(150, 0.6); ground(156, '#161e3a'); const RD = (P, t, w) => { const A = [], B2 = []; for (let q = 0; q <= t + 0.001; q += 0.04) { const [x, y] = P(q), z = w * (0.5 + q); A.push([x - z, y]); B2.unshift([x + z, y]); } if (A.length < 2) return; path([...A, ...B2]); g.closePath(); fill('rgba(214,176,112,0.5)'); path(A); ink(GOLD, 0.8, 1); path(B2); ink(GOLD, 0.8, 1); }; const P0 = (t) => [200, lerp(-10, J[1], t)]; RD(P0, a, 7); const E = [[-90, 196], [-40, 236], [30, 268], [96, 282], [156, 290], [212, 292], [262, 286], [320, 274], [382, 250], [440, 216], [496, 190]]; for (const [x, y, z, n] of [[26, 178, 0.42, 1], [374, 178, 0.42, 2], [-80, 184, 0.5, 3], [480, 184, 0.5, 4]]) village(x, y, z, 0.2 + 0.8 * k, now, n); E.forEach(([x, y], n) => { const P = (t) => [lerp(J[0], x, t) + Math.sin(t * 5 + n * 2) * 15 * t * (1 - t * 0.4), lerp(J[1] + 10, y, t ** 0.7)]; RD(P, k, 2.6 + (n % 2)); prints(P, k * 0.6, n === 6 ? '244,156,88' : LAMP, 0.8, 0.09); const [u, v] = P(k * (0.62 + (n % 3) * 0.08)); haze(u, v, 30, 22, 0.8); friend(n === 6 ? 0 : 1, u, v, now, 5.8); }); jesus(J[0], lerp(-10, J[1], a), now, 12, 1, 3);
    },
    pass({ s, now }) {
      // 一个门徒点亮一户，那一户又点亮下一户：一代一代，一座城一座城传到天边
      const k = ramp(s, 0.3, 7.8); sky(0.9); far(118, 0.8); ground(124, '#151d38'); const V = [[66, 248, 0.34], [206, 250, 0.35], [344, 246, 0.33], [392, 208, 0.25], [282, 210, 0.26], [148, 208, 0.26], [26, 206, 0.24], [64, 174, 0.17], [150, 172, 0.17], [236, 174, 0.17], [324, 172, 0.17], [372, 146, 0.11], [300, 146, 0.11], [230, 145, 0.11], [160, 146, 0.11], [92, 145, 0.11], [30, 146, 0.11]]; const t = k * (V.length - 1); [...V.keys()].sort((a, c) => V[a][1] - V[c][1]).forEach((n) => { const [x, y, z] = V[n], o = ramp(t, n - 0.3, n + 0.3); haze(x, y - 18 * z, 190 * z * o, 120 * z * o, 1.3 * o); village(x, y, z, 0.08 + 0.92 * o, now, n); }); for (let n = 0; n < V.length - 1; n++) { const q = cl(t - n), [x0, y0, z0] = V[n], [x1, y1, z1] = V[n + 1]; for (let m = 0; m <= 12; m++) { const e = m / 12; if (e > q) break; ell(lerp(x0, x1, e), lerp(y0 - 40 * z0, y1 - 40 * z1, e) - Math.sin(e * Math.PI) * 24 * z0, 1.5 + z0, 1.5 + z0); fill(`rgba(${LATE},0.75)`); } if (q > 0 && q < 1) light(lerp(x0, x1, q), lerp(y0 - 40 * z0, y1 - 40 * z1, q) - Math.sin(q * Math.PI) * 24 * z0, 5, LATE, 1); } friend(1, 14, 236, now, 7); say(14, 236, -0.7, now, LAMP, 1 - ramp(k, 0.3, 0.6), 30, 12, 0.5);
    },
    inone({ s, now }) {
      // 散在各处的光，从四面流进来，流成一片；高处的大光也在里面
      const k = ramp(s, 0.4, 6.6); sky(1); high(1.2 * (1 - k * 0.5)); haze(200, lerp(20, 146, k), 230 + 130 * k, 130 + 110 * k, 1.2, HOLY); haze(200, 146, 200 * k + 30, 150 * k + 26, 1.4); glow(200, 146, 0.7 * k, now, 170); for (let n = 0; n < 96; n++) { const [a, c, d] = RND[n + 3], t = (n / 96) * TAU * 5 + a * 2.6, r0 = 170 + a * 190, r1 = (26 + Math.sqrt((n + 1) / 96) * 82) * (0.84 + d * 0.32), q = ramp(k, c * 0.35, c * 0.35 + 0.62), e = t + q * 0.9 + now * 0.04, r = lerp(r0, r1, q), x = 200 + Math.cos(e) * r, y = 146 + Math.sin(e) * r * 0.78; if (q > 0.02 && q < 0.98) for (let m = 1; m < 4; m++) { const v = r + m * 8; ell(200 + Math.cos(e - m * 0.03) * v, 146 + Math.sin(e - m * 0.03) * v * 0.78, 1.6, 1.6); fill(`rgba(${LATE},${0.5 - m * 0.13})`); } if (n < 11) friend(n === 5 ? 0 : 1, x, y, now, 5.2); else light(x, y, 3.4 + d, LATE, 0.95); } jesus(200, 146, now, 13, 1, 3);
    },
    glory({ s, now }) {
      // 父的光在他里面，他的光在他们里面：高处 → 他 → 每一个人，一层接一层亮下来；外面看着的众人也抬头，跟着有了光色
      const a = ramp(s, 0.2, 2), c = ramp(s, 2, 4.8), d = ramp(s, 4.8, 7.6); sky(1); haze(200, 6, 230, 110, 1.3, HOLY); high(1); ground(174, '#151d38'); const line = (x0, y0, x1, y1, k, w) => { if (k <= 0) return; const x = lerp(x0, x1, k), y = lerp(y0, y1, k); seg(x0, y0, x, y, GOLD, 0.3, w * 3); seg(x0, y0, x, y, HOLY, 0.8, w); const q = (now * 0.5 + x1 * 0.01) % 1; if (q < k) light(lerp(x0, x1, q), lerp(y0, y1, q), 2.4, HOLY, 1); }; line(200, -10, 200, 84, a, 2.6); const Q = Array.from({ length: 11 }, (_, n) => [50 + n * 30, 168 + Math.sin((n / 10) * Math.PI) * 14]); Q.forEach(([x, y], n) => line(200, 90, x, y, cl(c * 1.3 - Math.abs(n - 5) * 0.05), 1.2)); jesus(200, 88, now, lerp(9, 15, a), 1, 3); light(200, 88, 7, HOLY, a); Q.forEach(([x, y], n) => { const q = ramp(c, 0.7, 1); haze(x, y, 38 * q, 30 * q, 1.1 * q); friend(n === 4 ? 0 : 1, x, y, now, 6.8); light(x, y, 4, GOLD, q); }); for (let n = 0; n < 44; n++) { const [u, v, z] = RND[n + 66], x = -110 + u * 620, y = 208 + v * 48, q = ramp(d, z * 0.5, z * 0.5 + 0.5); dim(x, y, 4 + z, 1 - q); if (q > 0) { haze(x, y, 14 * q, 11 * q, 0.7 * q); light(x, y, 4 + z, LATE, 0.85 * q); } }
    },
    where({ s, now }) {
      // 他在高处那片光里；他们也一个个上来，到他那里，看见他的光有多大
      const k = ramp(s, 0.4, 6.8), w = ramp(s, 5, 7.6); sky(1); haze(200, 70, 300 + 120 * w, 190 + 90 * w, 1.3); haze(200, 70, 170, 110, 1.3, HOLY); glow(200, 72, 0.6 + 0.4 * w, now, 190); g.save(); g.translate(0, 60 + 90 * k); ground(190, '#141c36', 0.6); for (const [x, z] of [[60, 0.4], [340, 0.4]]) village(x, 196, z, 0.5, now, x); g.restore(); jesus(200, 80, now, lerp(11, 17, w), 1, 3); for (let n = 0; n < 11; n++) { const a = Math.PI * (0.04 + (n / 10) * 0.92), x1 = 200 + Math.cos(a) * 112, y1 = 96 + Math.sin(a) * 66, x0 = 60 + n * 28, y0 = 244 + (n % 2) * 6, q = cl(k * 1.4 - ((n * 3) % 11) * 0.036); for (let m = 1; m < 7; m++) { const e = Math.max(0, q - m * 0.05); if (q > 0 && q < 1) { ell(lerp(x0, x1, e), lerp(y0, y1, e), 2.4 - m * 0.3, 2.8 - m * 0.3); fill(`rgba(${LAMP},${0.7 - m * 0.1})`); } } const x = lerp(x0, x1, q), y = lerp(y0, y1, q); haze(x, y, 34 * q, 26 * q, q); friend(n === 5 ? 0 : 1, x, y, now, 6.2); light(x, y, 3.2, GOLD, ramp(q, 0.8, 1)); }
    },
    behind({ s, now }) {
      // 左边的人背着大光走进暗里；右边他和他们朝着大光站着，脸都是亮的
      const k = ramp(s, 0.4, 6); sky(0.9); haze(286, 20, 260, 180, 1.4); haze(286, 20, 130, 90, 1.2, HOLY); glow(286, 24, 0.7, now, 130); ground(166, '#151c37'); { const q = g.createLinearGradient(-60, 0, 190, 0); q.addColorStop(0, `rgba(3,5,14,${0.9 * k})`); q.addColorStop(1, 'rgba(3,5,14,0)'); g.fillStyle = q; g.fillRect(L * 2, -500, 250 - L * 2 + -60, 1300); } for (let n = 0; n < 20; n++) { const [a, c, d] = RND[n + 160], x = lerp(150 + a * 70, a * 150 - 6, k), y = 180 + c * 72; dim(x, y, 4.6 + d, lerp(1, 0.7, k)); for (let m = 1; m < 4; m++) { ell(x + m * 8, y + 5, 1.9, 1.1); fill(`rgba(${GREY},${(0.7 - m * 0.18) * k})`); } } jesus(286, 158, now, 12, 1, 3); [[218, 196], [244, 212], [272, 200], [300, 214], [328, 198], [356, 212], [232, 238], [262, 244], [292, 242], [322, 244], [350, 238]].forEach(([x, y], n) => { haze(x, y, 32, 24, k); friend(n === 3 ? 0 : 1, x, y, now, 6); light(x + (286 - x) * 0.012, y - 2, 3, HOLY, k); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
