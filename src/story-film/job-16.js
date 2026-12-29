// 《约伯记》第 16 章的画面：摔碎的陶罐、箭靶、打开缺口的墙、缝在皮肤上的麻布、插进尘土的角、天上的见证人。
// 约伯 = 金；朋友 = 橙、青、淡紫；攻击他的人 = 红；见证人 = 高处一点暖白的光，不说是谁；上帝只画上面来的光。血画成红石头，不画身体。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, FRIENDS, HOLY, RED } from './job-kit.js';
import { CLAY, CLINE, DRY, RN, WOOD, blank, jobMore, reel, wrap } from './job-13.js';

export const BEATS = reel([
  ['一阵风似的话有完没有', 'heap', 6],
  ['我也能编出一串话', 'swap', 6, { cord: 1 }],
  ['我可以用嘴给你们打气', 'swap', 6, { cord: 0, warm: 1 }],
  ['我的痛苦止不住', 'pain', 7],
  ['你毁了我身边所有的人', 'around', 7],
  ['我的消瘦站起来告我', 'lean', 7],
  ['上帝发怒撕裂我', 'torn', 7],
  ['聚成一伙来攻击我', 'crowd', 6],
  ['把我扔进恶人手里', 'thrown', 6],
  ['我本来安稳', 'smash', 7],
  ['又立我作他的靶子', 'target', 6, { up: 1 }],
  ['他的弓箭手围住我', 'target', 7, { up: 1, shot: 1 }],
  ['他在我身上打开一个又一个缺口', 'breach', 8],
  ['我把麻布缝在皮肤上', 'sack', 7],
  ['把我的角插进尘土里', 'horn', 6],
  ['我的脸哭得通红', 'weep', 7],
  ['大地啊，不要盖住我的血', 'cry', 7],
  ['我的见证人在天上', 'witness', 8],
  ['愿他替人和上帝讲理', 'plead', 7],
  ['我就要走上那条回不来的路', 'road', 8],
]);
const START = { ...blank(BEATS), swap: { cord: 0, warm: 0 }, target: { up: 0, shot: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, ring, light, sky, hills, shout } = K, M = jobMore(K);
  const { night, rock, gust, beam, bricks, way, poly, box, glow, dim, heap, soul, circle, above, bez, along, part, ground, below } = M;
  /** 一支箭，尖在 (0, 0)，朝右飞 */
  const arrow = (len, c = CLINE) => { seg(-len, 0, -4, 0, c, 1, 1.7); poly([[-8, -3.4], [0, 0], [-8, 3.4]], '#8a96bb', LAMP, 1, 1); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) seg(-len + n * 3.4, 0, -len - 4 + n * 3.4, e * 5, PALE, 0.9, 1); };
  return {
    heap({ now }) { sky(0.8); circle(now, { who: 0 }); for (let n = 0; n < 15; n++) { const t = wrap(now * 0.2 + RN[n][0], 1), c = FRIENDS[n % 3], y = 128 + (n % 5) * 14, P = []; for (let m = 0; m < 9; m++) P.push([70 + t * 210 + m * 6, y + Math.sin(m * 0.8 + n + now * 2) * 4]); path(P); ink(c, 0.85 * Math.sin(Math.PI * t), 1.5); } },
    swap({ now, p }) { // 位置对调：三个朋友坐在灰堆上，约伯坐在旁边对他们说
      sky(0.8); ground(214); heap(256, 178, 112, 34); const X = [212, 256, 300], Y = [180, 168, 180]; X.forEach((x, n) => { soul(x, Y[n], 5 + 1.6 * p.warm, FRIENDS[n], now, { a: lerp(0.62, 1, p.warm) }); if (p.warm > 0.02) glow(x, Y[n], 46, 40, GOLD, 0.6 * p.warm); }); soul(70, 202, 6, GOLD, now, { talk: 0.9 * p.warm });
      if (p.cord > 0.01) { const P = bez(76, 196, 130, 30, 330, 150), U = part(P, p.cord); path(U); ink(RED, 0.95 * cl(p.cord * 4), 1.5); for (let n = 1; n < U.length; n += 2) { const [x, y] = U[n], sw = Math.sin(now * 2.6 + n) * 2; rock(x, y + 6 + sw, 11 + (n % 3) * 2, 10, n, cl(p.cord * 3), '#6a3630', RED); } }
      if (p.warm > 0.02) for (let n = 0; n < 12; n++) { const t = wrap(now * 0.25 + n / 12, 1), [x, y] = along(bez(76, 198, 150, 110, X[n % 3], Y[n % 3] - 6), t); ell(x, y, 2, 2); fill(`rgba(255,226,158,${p.warm * Math.sin(Math.PI * t)})`); }
    },
    pain({ now, s }) { // 说话也好，不说也好，身子底下的红炭都在
      night(0.6, 214); const talk = 0.5 + 0.5 * Math.sin(Math.max(0, s - 0.6) * 1.9 - 1.5), on = s < 6.9 ? talk : 0; shout(200, 164, on, 170); const Q = [[-34, -22], [0, -26], [32, -20], [-68, 6], [-36, 2], [0, 0], [35, 3], [66, 8]]; for (const [n, [x, y]] of Q.entries()) { glow(200 + x, 186 + y, 38, 30, RED, 0.42 + 0.14 * Math.sin(now * 2.4 + n)); rock(200 + x, 212 + y, 42, 30, n + 80, 1, '#6d2f29', '240,140,110'); } soul(200, 164, 7, GOLD, now, { a: 0.95 }); 
    },
    around({ now, s }) { // 身边的人一个个熄灭，只剩一圈圈暗的边
      night(0.7, 190); for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU + 0.2, x = 200 + Math.cos(t) * (112 + RN[n][0] * 28), y = 214 + Math.sin(t) * 26, q = ramp(s, 0.6 + ((n * 7) % 15) * 0.32, 1.1 + ((n * 7) % 15) * 0.32), r = 3.6 + RN[n][1] * 1.8; light(x, y, r, LAMP, 1 - q); ring(x, y, r, LAMP, 0.5 * q, 1.1); if (q > 0 && q < 1) for (let m = 0; m < 3; m++) ell(x + m * 2, y - 8 - q * 16 - m * 5, 1, 1), fill(`rgba(${LAMP},${1 - q})`); } M.tent(66, 190, 34, 1 - ramp(s, 1, 3)); M.tent(334, 190, 34, 1 - ramp(s, 2.4, 4.4)); soul(200, 210, 6.4, GOLD, now);
    },
    lean({ now, s }) { // 他自己越来越瘦，墙上的影子却站起来，越来越高，朝他压下来
      sky(0.6); M.ground(218); bricks(L, 40, R - L, 178, 36, 16, 0.62); g.fillStyle = 'rgba(10,14,30,0.42)'; g.fillRect(L, 40, R - L, 178); const k = ramp(s, 0.4, 5), h = lerp(20, 162, k), x = 238; glow(120, 200, 190, 170, GOLD, 0.5); const b = -34 * k; g.beginPath(); g.moveTo(x - 16, 218); g.bezierCurveTo(x - 11, 218 - h * 0.35, x - 14 + b * 0.2, 218 - h * 0.7, x + b, 218 - h); g.bezierCurveTo(x + 13 + b * 0.2, 218 - h * 0.74, x + 9, 218 - h * 0.35, x + 18, 218); g.closePath(); fill('rgba(3,5,12,0.93)'); for (const [u, dx, dy, w] of [[0.42, 34, -34, 4], [0.52, -40, -30, 4], [0.66, 30, -30, 3], [0.76, -28, -24, 2.6]]) { const X = x + b * u ** 2, Y = 218 - h * u; path(bez(X, Y, X + dx * 0.7 * k, Y - 4, X + dx * k, Y + dy * k)); ink('3,5,12', 0.93, w); path(bez(X + dx * 0.6 * k, Y + dy * 0.3 * k, X + dx * 0.9 * k, Y, X + dx * 1.35 * k, Y + dy * 0.45 * k)); ink('3,5,12', 0.93, w * 0.6); } soul(120, 206, lerp(8, 4, k), GOLD, now);
    },
    torn({ now, s }) { // 一幅帐幕被撕出一道道口子，刀尖从右边逼过来
      night(0.6, 222); const k = [0.6, 1.5, 2.4, 3.2].map((t) => ramp(s, t, t + 0.8)); beam(50, 44, 220, 8, 1); const sw = Math.sin(now * 1.6) * 3; const base = []; for (let n = 0; n <= 20; n++) base.push([60 + n * 10 + Math.sin(n + now) * 1.4, 206 + (n % 2 ? 4 : 0) + sw * (n / 20)]); poly([[60, 52], [260, 52], ...base.reverse()], '#5b4a7a', GOLD, 1, 1.4); for (let n = 1; n < 10; n++) { g.beginPath(); g.moveTo(60 + n * 20, 52); g.quadraticCurveTo(64 + n * 20 + sw, 130, 60 + n * 20, 204); ink(PALE, 0.25, 0.9); } for (const y of [186, 192]) seg(62, y, 260, y + sw * 0.6, GOLD, 0.6, 1.2);
      k.forEach((q, n) => { if (q <= 0) return; const x = 96 + n * 40, y1 = 70 + n * 4, y2 = lerp(y1, 206 - (n % 2) * 16, q), w = 12 * q; g.beginPath(); g.moveTo(x + 9, y1); g.bezierCurveTo(x + w, lerp(y1, y2, 0.3), x - 4 + w, lerp(y1, y2, 0.7), x - 12, y2); g.bezierCurveTo(x - 14 - w * 0.4, lerp(y1, y2, 0.7), x - w * 0.7, lerp(y1, y2, 0.3), x + 9, y1); g.closePath(); fill('#070b18'); ink(RED, 0.95, 1.4); for (let m = 1; m < 6; m++) { const y = lerp(y1, y2, m / 6); seg(x - 2, y, x + 7, y + 4, GOLD, 0.6, 0.7); } }); for (let n = 0; n < 5; n++) { const a = ramp(s, 3 + n * 0.3, 4.4 + n * 0.3), y = 78 + n * 27, x = lerp(430, 292 + (n % 2) * 12, a); poly([[x, y], [x + 40, y - 6], [x + 62, y - 5], [x + 62, y + 5], [x + 38, y + 4]], '#56638a', LAMP, a, 1.2); box(x + 62, y - 4, 40, 8, WOOD, CLINE, a); }
    },
    crowd({ now, s }) { // 一伙人从四面围拢过来
      night(0.6, 150, 0.7); const k = ramp(s, 0.2, 4); for (let n = 0; n < 46; n++) { const t = (n / 46) * TAU * 3 + RN[n][0], r = lerp(250, 58, k) + (n % 4) * 26 + RN[n][1] * 12, x = 200 + Math.cos(t) * r * 1.1, y = 204 + Math.sin(t) * r * 0.34 + Math.sin(now * 4 + n) * 1; if (y < 154) continue; soul(x, y, 3 + (y - 150) * 0.028, RED, now); if (n % 6 === 0) shout(x, y, 0.55 * k, 22, RED); } soul(200, 206, 6, GOLD, now);
    },
    thrown({ now, s }) { // 一点光从崖上被推下来，掉进满是红光的深坑
      sky(0.6); poly([[L, 74], [118, 74], [132, 88], [120, 130], [134, 176], [122, 226], [130, 320], [L, 320]], '#1d2949', PALE, 0.95, 1.4); poly([[R, 120], [300, 120], [286, 140], [298, 190], [284, 236], [292, 320], [R, 320]], '#1d2949', PALE, 0.95, 1.4); g.fillStyle = '#04060e'; for (let n = 0; n < 10; n++) { seg(108 - n * 22, 78, 94 - n * 24, 300, PALE, 0.15, 0.8); seg(312 + n * 22, 124, 322 + n * 24, 300, PALE, 0.15, 0.8); } glow(208, 236, 130, 60, RED, 0.6); for (let n = 0; n < 17; n++) { const x = 146 + RN[n][0] * 126, y = 208 + RN[n][1] * 50; soul(x, y + Math.sin(now * 3 + n) * 2, 4, RED, now); } const k = ramp(s, 0.6, 1.6), f = cl((s - 1.4) / 1.6), x = lerp(70, 128, k) + f * 82, y = lerp(66, 204, f * f); for (let n = 1; n < 7 && f > 0; n++) { const q = Math.max(0, f - n * 0.05); ell(128 + q * 82, lerp(66, 204, q * q), 3, 3); fill(`rgba(255,226,158,${0.5 - n * 0.07})`); } soul(x, y, 6.4, GOLD, now);
    },
    smash({ now, s }) { // 本来好好立着的罐子，被提起来摔碎
      night(0.8, 212); box(120, 186, 160, 10, '#33406a', PALE, 1, 1.2); for (const x of [136, 264]) box(x - 6, 196, 12, 20, '#28324f', PALE, 0.9, 1); const u = ramp(s, 0.9, 2.2), d = cl((s - 2.3) / 0.45), hit = s > 2.75, H = 96; if (!hit) { const y = lerp(186, 130, u) + d * d * 96, x = lerp(200, 232, u) + d * 24; at(x, y, u * 0.22 + d * 0.5, () => { K.jar(0, 0, H, 1); glow(0, -H * 0.42, 34, 40, GOLD, 0.5); if (u > 0.05) { ell(0, -H * 0.92, H * 0.17, 4); ink(RED, u, 3); } }); if (u > 0.05) seg(x + 14 * u, y - H * 0.92, x + 30, -60, RED, 0.75 * u, 2); }
      else { const t = cl((s - 2.75) / 0.9), e = 1 - (1 - t) ** 3; for (let n = 0; n < 22; n++) { const [a, b, c, f] = RN[n + 610], ang = Math.PI * (0.06 + 0.88 * a), D = (28 + b * 92) * e, x = 236 + Math.cos(ang) * D * 1.05, y = 224 + (c - 0.5) * 20 - Math.sin(Math.PI * t) * Math.sin(ang) * 62, z = 6 + f * 11; at(x, y, a * 6 + e * 3, () => { poly([[-z, -z * 0.3], [-z * 0.2, -z * 0.8], [z, -z * 0.4], [z * 0.5, z * 0.6], [-z * 0.5, z * 0.5]], n % 3 ? '#26345c' : CLAY, GOLD, 1, 1.2); seg(-z * 0.5, 0, z * 0.6, -z * 0.1, GOLD, 0.5, 0.7); }); } glow(236, 218, 60, 24, GOLD, 0.5); soul(236, 214, 4.6, GOLD, now, { a: lerp(1, 0.7, t) }); }
    },
    target({ now, s, p }) { // 木桩上绑一捆草立作靶子；箭从两边射来，挂着的皮袋漏了
      night(0.7, 214); const y0 = lerp(300, 214, p.up); at(200, y0, 0, () => { beam(-7, -158, 14, 162, 2); for (const e of [-1, 1]) seg(e * 4, -30, e * 34, 4, CLINE, 1, 4); for (let n = -13; n <= 13; n++) { const w = n * 3.5; g.beginPath(); g.moveTo(w * 1.1, -148 + Math.abs(n) * 0.7); g.quadraticCurveTo(w * 0.86, -98, w * 1.1, -46 - Math.abs(n) * 0.7); ink(DRY, 0.95, 3); g.beginPath(); g.moveTo(w * 1.1 + 1.4, -146); g.quadraticCurveTo(w * 0.86 + 1.4, -98, w * 1.1 + 1.4, -48); ink('110,82,44', 0.9, 0.9); } for (const y of [-128, -97, -66]) { ell(0, y, 45, 5, 0, 0, Math.PI); ink(CLINE, 1, 3); } });
      soul(200, y0 - 97, 8, GOLD, now); const A = [[-1, 74, -0.1, 0.4], [1, 88, 0.16, 0.8], [-1, 138, 0.1, 1.3], [1, 146, -0.12, 1.8], [-1, 104, -0.02, 2.4], [1, 116, 0.05, 2.9], [-1, 160, 0.18, 3.4], [1, 66, 0.3, 3.9]]; if (p.shot > 0.01) A.forEach(([e, y, r, t], n) => { const k = cl((s - t) / 0.35), x = lerp(200 + e * 420, 200 + e * (24 + (n % 3) * 7), k); if (s > t) at(x, y - r * e * (x - 200) * 0, 0, () => { g.scale(-e, 1); at(0, 0, r * (e < 0 ? 1 : 1), () => { g.scale(1, 1); arrow(56); }); }); });
      if (p.shot > 0.01) { for (let n = 0; n < 7; n++) { const t = wrap(now * 0.7 + n / 7, 1), a = ramp(s, 2.4, 3.4); ell(182 + (n % 3) * 18, lerp(168, 222, t * t), 1.8, 2.8); fill(`rgba(176,170,84,${a})`); } ell(200, 226, 44 * ramp(s, 2.8, 6.4), 6 * ramp(s, 2.8, 6.4)); fill('rgba(150,146,70,0.85)'); for (let n = 0; n < 8; n++) { const x = n < 4 ? -30 + n * 27 : 322 + (n - 4) * 27; light(x, 222 - (n % 2) * 6, 3.8, RED, ramp(p.shot, 0, 0.5)); g.beginPath(); g.arc(x + (n < 4 ? 4 : -4), 208 - (n % 2) * 6, 15, n < 4 ? -1.2 : Math.PI - 1.2, n < 4 ? 1.2 : Math.PI + 1.2); ink(CLINE, p.shot, 2); } }
    },
    breach({ now, s }) { // 城墙上被撞开一个又一个缺口，墙后面的光露出来
      night(0.6, 218, 0.4); const H = [[112, 130, 30, 0.8], [290, 118, 32, 2.4], [204, 158, 40, 4]]; glow(200, 150, 200, 110, GOLD, 0.45); bricks(L, 66, R - L, 152, 26, 13, 1, (c, r) => H.some(([x, y, q, t]) => s > t + 0.35 && Math.hypot(L + c * 26 + (r % 2) * 13 + 13 - x, (66 + r * 13 + 6 - y) * 1.05) < q + (RN[c * 3 + r * 7 + 60][0] - 0.5) * 14)); seg(L, 66, R, 66, CLINE, 0.95, 1.8);
      soul(204, 172, 7, GOLD, now, { a: ramp(s, 4.2, 5) }); H.forEach(([x, y, q, t], h) => { const k = cl((s - t) / 0.35), u = s - t - 0.35; if (s > t && u < 0) rock(lerp(x + (h % 2 ? 160 : -160), x, k), lerp(290, y + 14, k), 46, 36, h + 3, 1, '#3a466c', LAMP); if (u > 0) for (let n = 0; n < 9; n++) { const [a, b, c] = RN[n + h * 13 + 640], X = x + (a - 0.5) * 100 * cl(u * 1.6), Y = Math.min(228 + (c - 0.5) * 14, y - 26 * u * (1 - b) + 130 * u * u); at(X, Y, a * 6 + Math.min(u, 1) * 3, () => box(-9, -5, 12 + b * 9, 9, CLAY, CLINE, 1, 1)); } });
    },
    sack({ now, s }) { // 骨针带着粗线，把麻布一针针缝上去
      sky(0.6); glow(200, 142, 230, 150, GOLD, 0.42); const P = [[104, 62], [296, 56], [310, 212], [92, 216]]; poly(P, '#6b5a40', DRY, 1, 1.6); g.save(); path(P); g.closePath(); g.clip(); for (let n = 0; n < 34; n++) { seg(88 + n * 7, 50, 84 + n * 7, 222, DRY, 0.34, 1.5); seg(84, 54 + n * 5.4, 316, 52 + n * 5.4, '60,46,30', 0.6, 1.3); } for (const [x, y, r] of [[150, 100, 9], [252, 168, 11], [226, 84, 6]]) { ell(x, y, r, r * 0.7); fill('#c99c56'); ink('60,46,30', 0.9, 1); } g.restore(); const E = [], add = (a, b, n) => { for (let m = 0; m < n; m++) E.push([lerp(a[0], b[0], m / n), lerp(a[1], b[1], m / n)]); }; add(P[0], P[1], 14); add(P[1], P[2], 11); add(P[2], P[3], 15); add(P[3], P[0], 11); const k = ramp(s, 0.2, 6.4) * E.length; E.forEach(([x, y], n) => { if (n > k) return; const dx = 200 - x, dy = 138 - y, d = Math.hypot(dx, dy); seg(x - dx / d * 9, y - dy / d * 9, x + dx / d * 9 + 3, y + dy / d * 9 + 3, LAMP, 1, 2.2); }); const [x, y] = E[Math.min(E.length - 1, Math.floor(k))], w = Math.sin(now * 6) * 3 * (s < 6.4 ? 1 : 0); path(bez(x, y, x + 34, y + 24, x + 46, y - 14 + w)); ink(LAMP, 1, 1.4); at(x + 46, y - 14 + w, -0.9, () => { poly([[-3, 0], [3, 0], [0.6, 42], [-0.6, 42]], '#d9d2bd', LAMP, 1, 1); ell(0, 5, 1, 3); fill('#2a2418'); });
    },
    horn({ now, s }) { // 一只弯角倒过来，尖扎进土里
      night(0.7, 206); const k = ramp(s, 0.6, 2.4), y = lerp(-70, 0, k * k), C = []; for (let n = 0; n <= 26; n++) { const u = n / 26; C.push([206 - 78 * Math.sin(u * 1.5) * u + 34 * u * u, 226 - u * 166, 2 + u ** 0.85 * 24]); } at(0, y, 0, () => { const l = C.map(([a, b, w]) => [a - w, b + w * 0.2]), r = C.map(([a, b, w]) => [a + w, b - w * 0.2]); poly([...l, ...r.reverse()], '#8d7650', '244,216,160', 1, 1.6); for (let n = 4; n < 26; n += 2) { const [a, b, w] = C[n]; g.beginPath(); g.moveTo(a - w, b + w * 0.2); g.quadraticCurveTo(a, b + w * 0.55, a + w, b - w * 0.2); ink('74,54,30', 0.8, 1.6); } const [a, b, w] = C[26]; ell(a, b, w, w * 0.34, -0.2); fill('#3a2c1c'); ink('244,216,160', 1, 1.4); }); const P = []; for (let n = 0; n <= 20; n++) { const u = n / 10 - 1; P.push([206 + u * 78, 232 - 17 * k * (1 - u * u) + Math.sin(n * 2) * 1.4]); } poly([...P, [262, 244], [206, 248], [150, 244]], '#3a3040', CLINE, 0.95, 1.2); for (let n = 0; n < 40; n++) { const [u, v] = RN[n + 80]; ell(140 + u * 132, 222 + v * 24, 1.3, 0.9); fill(`rgba(${CLINE},${0.55 * k})`); } for (let n = 0; n < 16; n++) { const [u, v] = RN[n + 130], t = cl((s - 2) / 1.8); if (t > 0 && t < 1) { ell(206 + (u - 0.5) * 130 * t, 220 - Math.sin(Math.PI * t) * (20 + v * 36), 2, 1.6); fill(`rgba(${CLINE},${1 - t})`); } } soul(316, 216, 5.6, GOLD, now, { a: 0.85 });
    },
    weep({ now, s }) { // 光哭红了，泪滴进底下干净的水里；黑影从上面压下来
      sky(0.6); const k = ramp(s, 0.4, 4), y = 122; g.fillStyle = '#132a50'; g.fillRect(L, 192, R - L, 400); seg(L, 192, R, 192, LAMP, 0.9, 1.3); for (let n = 0; n < 4; n++) { const t = wrap(now * 0.35 + n / 4, 1); ell(200, 210, 14 + t * 130, 3 + t * 22); ink(LAMP, 0.6 * (1 - t), 1.1); } glow(200, 214, 60, 20, '236,150,110', 0.6); for (let n = 0; n < 9; n++) { const t = wrap(now * 0.42 + n / 9, 1), x = 200 + ((n * 5) % 7 - 3) * 6; g.beginPath(); const Y = lerp(y + 10, 208, t * t); g.moveTo(x, Y - 7); g.quadraticCurveTo(x + 4, Y, x, Y + 2); g.quadraticCurveTo(x - 4, Y, x, Y - 7); fill(`rgba(${LAMP},${0.95 * Math.min(1, (1 - t) * 4)})`); } light(200, y, 10, '240,140,96', 1); const q = g.createLinearGradient(0, -60, 0, 112); q.addColorStop(0, `rgba(2,3,8,${0.98 * k})`); q.addColorStop(0.75, `rgba(2,3,8,${0.86 * k})`); q.addColorStop(1, 'rgba(2,3,8,0)'); g.fillStyle = q; g.fillRect(L, -420, R - L, 536);
    },
    cry({ now, s }) { // 土往上盖，又被掀开；喊声越过山一直往外走
      night(0.8, 176, 1); for (let n = 0; n < 90; n++) { const [u, v, w] = RN[n + 700], t = wrap(now * 0.09 + u, 1), a = Math.PI * (1.04 + 0.92 * v), d = 14 + t * 400, x = 200 + Math.cos(a) * d, y = 200 + Math.sin(a) * d * 0.62 + Math.sin(t * 9 + n) * 5; seg(x - Math.cos(a) * 7, y - Math.sin(a) * 4.4, x, y, GOLD, 0.95 * (1 - t) * Math.min(1, t * 8), 1 + w * 1.4); } const c = ramp(s, 0.3, 1.8) * (1 - ramp(s, 2, 3.6)); poly([[70, 214], [120, 204], [280, 204], [330, 214], [342, 236], [58, 236]], '#3a3040', CLINE, 0.8, 1.1); for (let n = 0; n < 15; n++) { const [u, v, w] = RN[n + 560]; rock(96 + u * 208, 218 + v * 16, 15 + w * 13, 11 + w * 8, n, 1, '#8a2f2a', '250,140,116'); } for (let n = 0; n < 40; n++) { const [u, v, w] = RN[n + 520], x = 76 + u * 250; ell(x, lerp(232 + v * 4, 212 + v * 16, c), 13 * (0.3 + c), 5 * (0.3 + c)); fill(`rgba(74,62,72,${0.25 + 0.7 * c})`); if (s > 2 && s < 4.6) { const t = cl((s - 2 - w) / 1.4); ell(x + (u - 0.5) * 90 * t, 214 - Math.sin(Math.PI * t) * 34, 2, 1.4); fill(`rgba(${CLINE},${0.9 * (1 - t)})`); } } soul(200, 196, 5.6, GOLD, now);
    },
    witness({ now, s }) { // 云让开，很高的地方有一点光；底下很小的一点金光对着它
      sky(1); const k = ramp(s, 0.4, 4.4); glow(200, 58, 150 * k, 110 * k, HOLY, 0.7 * k); K.clouds(0.95, lerp(-20, 170, k)); light(200, 58, 7.4, HOLY, k); if (k > 0.4) for (let n = 0; n < 4; n++) { const t = n * Math.PI / 2, a = (k - 0.4) * 1.2; seg(200 + Math.cos(t) * 14, 58 + Math.sin(t) * 14, 200 + Math.cos(t) * (30 + 4 * Math.sin(now * 1.4)), 58 + Math.sin(t) * (30 + 4 * Math.sin(now * 1.4)), HOLY, a, 1.2); } hills(214, L, R, 1); ground(214); heap(200, 206, 44, 12); soul(200, 200, 4.4, GOLD, now);
    },
    plead({ now, s }) { // 高处那一点光站到中间：一头连着上面的光，一头连着底下的人；旁边两个朋友一个替另一个说
      sky(0.9); glow(330, -20, 330, 170, HOLY, 1); ground(214); const W = [206, 92], a = ramp(s, 0.4, 2.2), b = ramp(s, 2, 3.8), t1 = bez(100, 200, 120, 120, ...W), t2 = bez(...W, 260, 50, 350, 0); path(part(t1, a)); ink(GOLD, 0.9 * a, 1.6); path(part(t2, b)); ink(HOLY, 0.9 * b, 1.6); for (let n = 0; n < 6; n++) { const t = wrap(now * 0.2 + n / 6, 1); let [x, y] = along(t1, t); light(x, y, 2.2, GOLD, a * Math.sin(Math.PI * t)); [x, y] = along(t2, t); light(x, y, 2.2, HOLY, b * Math.sin(Math.PI * t)); } light(...W, 7, HOLY, 1); heap(100, 208, 48, 13); soul(100, 202, 5.4, GOLD, now); for (const [x, y, c, r] of [[276, 212, LAMP, 5], [304, 216, LAMP, 3.6], [346, 206, '190,150,240', 6]]) soul(x, y, r, c, now, { a: 0.85 }); ring(276, 212, 9 + 5 * wrap(now * 0.5, 1), LAMP, 0.7 * (1 - wrap(now * 0.5, 1)), 1.1); path(bez(281, 206, 312, 186, 340, 202)); ink(LAMP, 0.7, 1.2);
    },
    road({ now, s }) { // 脚印只有去的，没有回来的；走过的路在身后消失
      sky(0.7); ground(136); hills(136, L, R, 0.5); for (let n = 0; n < 3; n++) glow(214, 138, 170, 40, '2,3,8', 1); const P = bez(120, 290, 330, 214, 214, 142); const k = ramp(s, 0.3, 7), [x, y] = along(P, lerp(0.12, 0.9, k)); way(P, 40, 4, 1, PALE, 0.5); for (let n = 0; n < 24; n++) { const u = 0.04 + n * 0.038; if (u > lerp(0.12, 0.9, k) - 0.03) break; const [a, b] = along(P, u), [c, d] = along(P, u + 0.02), z = lerp(1.7, 0.35, u), e = n % 2 ? 1 : -1; at(a + e * 8 * z, b, Math.atan2(d - b, c - a) + Math.PI / 2, () => { g.scale(z, z); g.beginPath(); g.ellipse(0, -3, 3.4, 5.2, 0, 0, TAU); g.ellipse(0, 6, 2.6, 3.2, 0, 0, TAU); fill(`rgba(255,226,158,${lerp(0.4, 0.95, u)})`); }); } soul(x, y - 5, lerp(8, 3.4, k), GOLD, now);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
