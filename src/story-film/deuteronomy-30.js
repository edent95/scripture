// 《申命记》第 30 章故事版的画面：从天边聚回来、心上的硬壳、不在天上也不在海那边、生命和死亡摆在面前。
// 全章重点是 choose：同一片地分成两半，一半枯黑，一半青绿发亮，众人转身走进活的那一半。
// 光色照第 1、23 章：摩西 金加杖，百姓 蓝白。「这话」= 金光。上帝没有样子，只有光。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, SAND, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(3011); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '心里回想起来', set: 'remember', dur: 7.5, p: {} },
  { at: '就算你被赶散的人在天边', set: 'gather', dur: 8, p: {} },
  { at: '要给你的心和你后代的心', set: 'heart', dur: 8, p: {} },
  { at: '都会多得有余', set: 'abound', dur: 7.5, p: {} },
  { at: '它不在天上', set: 'heaven', dur: 7.5, p: {} },
  { at: '它也不在海的那一边', set: 'sea', dur: 7.5, p: {} },
  { at: '这话离你很近', set: 'near', dur: 8, p: {} },
  { at: '把生命和福、死亡和祸摆在', set: 'two', dur: 8, p: {} },
  { at: '可是如果你的心转开', set: 'away', dur: 7.5, p: {} },
  { at: '你要选择生命', set: 'choose', dur: 9, p: {} },
  { at: '紧紧跟着他', set: 'hold', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = late(K), { M, J, X, basket, beam, bend, dusk, fade, glow, one, shape } = W;
  /** 枯掉的树 */
  const dead = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const c = '64,52,58', B = [[0, 0, -2, -44, 9], [-2, -28, -22, -52, 5], [-2, -36, 18, -62, 5], [-14, -43, -30, -44, 3], [10, -52, 26, -50, 3], [-2, -42, -6, -70, 4]]; for (const [a, b, d, e, w] of B) seg(a, b, d, e, '150,128,130', 1, w + 1.6); for (const [a, b, d, e, w] of B) seg(a, b, d, e, c, 1, w); });
  /** 生命和死亡摆在面前：左边枯黑、裂开的地，右边青绿、有河有树有灯。a、b 是两边各显出几成；mid 分界在哪里 */
  const both = (now, a, b, mid = 200) => {
    J.day(0.22); { const q = g.createLinearGradient(mid - 60, 0, mid + 90, 0); q.addColorStop(0, `rgba(10,8,16,${0.72 * a})`); q.addColorStop(1, 'rgba(10,8,16,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } glow(mid + 150, 60, 220, 0.75 * b, GOLD); J.ridge(150, 46, { c: '#241f2e', seed: 4 });
    g.save(); path([[mid, -400], [R, -400], [R, 700], [mid - 40, 700], [mid - 40, 290], [mid - 12, 220], [mid, 150]]); g.closePath(); g.clip(); fade(0.25 + 0.75 * b, () => { J.knoll(mid + 150, 96, 190, 152, { c: '#2c5a42', line: LEAF }); J.ground(150, '#2b5a40'); shape([[mid + 96, 151], [mid + 70, 172, mid + 92, 196], [mid + 112, 222, mid + 84, 250], [mid + 68, 272, mid + 74, 300], [mid + 134, 300], [mid + 126, 272, mid + 134, 250], [mid + 146, 216, mid + 116, 192], [mid + 96, 172, mid + 108, 151]]); g.closePath(); fill('#3f7cc0'); ink(LAMP, 0.9, 1.3); J.tufts(158, 90, now, 80, LEAF); J.olive(mid + 218, 204, 1.5, now); J.datePalm(mid + 42, 190, 0.62, now); M.wheat(mid + 184, 244, 90, now); M.hamlet(mid + 156, 168, 0.55, '255,214,130', 1); }); g.restore();
    g.save(); path([[L, 150], [mid, 150], [mid - 12, 220], [mid - 40, 290], [mid - 40, 700], [L, 700]]); g.closePath(); fill('#2a2228'); g.clip(); fade(0.25 + 0.75 * a, () => { for (let n = 0; n < 26; n++) { const x = L + RND[n] * 640, y = 160 + RND[n + 30] * 100; path([[x, y], [x + 16, y + 5], [x + 28, y - 3], [x + 46, y + 6], [x + 60, y]]); ink('8,6,12', 1, 2.2); } for (let n = 0; n < 6; n++) M.gone(mid - 190 + RND[n + 71] * 130, 206 + RND[n + 81] * 52, 4.6, 0.8); }); g.restore(); fade(0.25 + 0.75 * a, () => { dead(mid - 140, 206, 1.05); dead(mid - 58, 186, 0.62); });
    path([[mid, 150], [mid - 12, 220], [mid - 40, 290]]); ink(SAND, 0.7, 1.4);
  };
  return {
    remember({ s, now }) {
      // 远方陌生的城外，一点光停下脚步；它里面亮起一小点金色，转过身，望向来的方向
      const k = ramp(s, 1.2, 4), b = ramp(s, 4, 7.2); dusk(now, 0.1, 156, '#3a3032', 9); J.city(318, 196, 0.9, now, { lit: 0.75 }); const P = bend([[250, 238], [180, 244], [110, 232], [40, 240]]), Q = bend([[-120, 226], [20, 236], [130, 240], [250, 238]]); M.prints(Q, 1, LAMP, 1, 0.035); const [x, y] = P(b * 0.7); glow(-60, 120, 220, 0.6 * k, GOLD); glow(x, y, 60, 0.8 * k, GOLD); one(x, y, LAMP, 8.6, 1 - k, now); one(x, y, GOLD, 8.6, k, now); for (const [u, v, d] of [[284, 250, 0.4], [326, 240, 0.8], [358, 252, 1.2]]) one(u - 40 * ramp(s, 4 + d, 7.4), v, LAMP, 6, 0.85, now);
    },
    gather({ s, now }) {
      // 从高处看整片地：四面八方、海那边天边的光，一点点往中间回来，聚成一团越来越亮
      const k = ramp(s, 0.2, 7); M.chart(now); glow(196, 160, 90, 0.8 * k, GOLD); for (let n = 0; n < 70; n++) { const t = (n / 70) * TAU + RND[n] * 0.4, d = 120 + RND[n + 70] * 270, q = cl(k * 1.5 - RND[n + 140] * 0.5), w = RND[n + 210] * TAU, z = Math.sqrt(RND[n + 280]), x = 196 + Math.cos(w) * 40 * z, y = 162 + Math.sin(w) * 30 * z, X0 = 196 + Math.cos(t) * d * 1.3, Y0 = 140 + Math.sin(t) * d * 0.46, u = lerp(X0, x, q), v = lerp(Y0, y, q); if (q > 0.02 && q < 0.98) for (let m = 1; m < 7; m++) { ell(lerp(u, X0, m * 0.06), lerp(v, Y0, m * 0.06), 1.4, 1.4); fill(`rgba(255,226,150,${0.8 - m * 0.1})`); } light(u, v, 4.2, LAMP, 1); }
    },
    heart({ s, now }) {
      // 一点光外面包着一层灰硬的壳；壳裂开，一片片掉到地上，里面的光一下子亮了，旁边小一点的光也一样
      const c = ramp(s, 0.8, 2.6), o = ramp(s, 2.6, 5.4); sky(0.8); X.earth(200, '#2c2a3c', SAND, 0.4); const one2 = (x, y, r, d) => { const q = cl(o * 1.2 - d); glow(x, y, r * 4, 0.9 * q, GOLD); glow(x, y, r * 1.5, c * (1 - q), GOLD); one(x, y, GOLD, r * lerp(0.9, 0.42, q), 0.3 * c + 0.7 * q, now); const V = (i) => { const t = (i / 7) * TAU + 0.25; return [Math.cos(t), Math.sin(t)]; }, H = (i) => { const [u, v] = V(i), z = 0.42 + 0.1 * ((i % 7) % 3); return [u * z * r, v * z * r]; }, O = (i) => { const [u, v] = V(i), z = 0.94 + 0.05 * ((i % 7) % 3); return [u * z * r, v * z * r]; }; for (let n = 0; n <= 7; n++) { const P = n === 7 ? [0, 1, 2, 3, 4, 5, 6].map(H) : [H(n), O(n), [(O(n)[0] + O(n + 1)[0]) * 0.56, (O(n)[1] + O(n + 1)[1]) * 0.56], O(n + 1), H(n + 1)], cx = P.reduce((m, q1) => m + q1[0], 0) / P.length, cy = P.reduce((m, q1) => m + q1[1], 0) / P.length, z = 1 - 0.09 * c; at(x + cx * (1 + 0.5 * q), lerp(y + cy, 236 + (n % 3) * 7, q * q), q * (n % 2 ? 1 : -1) * 0.9, () => { path(P.map(([u, v]) => [(u - cx) * z, (v - cy) * z])); g.closePath(); fill(['#5a4e4c', '#6a5c56', '#4e4444'][n % 3]); ink('150,132,118', 0.8, 1.1); }); } }; one2(160, 128, 46, 0); one2(286, 158, 28, 0.2);
    },
    abound({ s, now }) {
      // 地里庄稼长高，羊生了一群小羊，筐满得装不下；天边一片暖光，金光一点点落在地里
      const k = ramp(s, 0.2, 5.4); J.day(0.5); J.ridge(150, 40, { c: '#2a3c4c', seed: 3 }); J.ground(150, '#2b5a40'); glow(200, 156, 260, 0.55 * k, GOLD); for (let n = 0; n < 60; n++) { const t = (now * 0.08 + RND[n]) % 1; ell(200 + (RND[n + 60] - 0.5) * 620 + Math.sin(t * 6 + n) * 5, lerp(20, 236, t), 1.8, 1.8); fill(`rgba(255,232,170,${k * Math.sin(Math.PI * t)})`); } J.olive(60, 196, 1.7, now); M.trellis(350, 200, 1.7, now); M.wheat(200, 196, 190, now, 0.3 + 0.9 * k); basket(200, 254, 1.05, () => { for (let r = 0, n = 0; r < 6 * k; r++) for (let i = 0; i < 12 - r * 2; i++, n++) { ell((i - (11 - r * 2) / 2) * 6.4, -41 - r * 4.6, 4, 4); fill(['#e8c878', '#a8463c', '#7f4c98', '#9ab05c'][n % 4]); ink('255,240,200', 0.8, 0.8); } }); J.sheep(78, 250, 1, 0, 1); for (let n = 0; n < 4; n++) if (k > 0.2 + n * 0.18) J.sheep(28 + n * 32, 262 + (n % 2) * 4, 0.42 * cl((k - 0.2 - n * 0.18) * 6), now + n); for (const [x, y] of [[290, 244], [320, 252], [348, 242]]) one(x, y, LAMP, 6, 1, now);
    },
    heaven({ s, now }) {
      // 一点光抬头望着极高的地方，那里只有星；要找的那团金光其实正从身边亮起来
      const k = ramp(s, 3, 6.4), u = ramp(s, 0, 2.8); sky(1); J.ridge(218, 40, { seed: 9 }); X.earth(218, '#262338', SAND, 0.4); for (let n = 0; n < 26; n++) { const t = n / 26; if (t < u) { ell(180 + Math.sin(t * 5) * 5, lerp(200, 6, t), 2.3, 2.3); fill(`rgba(${LAMP},${1 - 0.75 * k})`); } } glow(236, 232, 80, 0.9 * k, GOLD); ell(236, 232, 6 * k, 6 * k); fill('rgba(255,220,130,1)'); one(180, 232, LAMP, 8, 1, now);
    },
    sea({ s, now }) {
      // 海边，一点光望着对岸，一只船正要出去；金光却在沙滩上、在它旁边亮起来，船停住了
      const k = ramp(s, 3, 6.2), m = ramp(s, 0, 3); sky(0.9); K.moon(330, 50, 0.9, 150); K.water(0, 6, 0.03, 152); at(lerp(170, 300, m), 176 + Math.sin(now) * 1.5, 0, () => { g.scale(0.62, 0.62); K.ship({ sail: 1 - 0.95 * k }); }); path([[L, 214], [60, 216], [170, 232], [250, 262], [276, 300], [L, 300]]); g.closePath(); fill('#6a5844'); ink(SAND, 1, 1.5); glow(122, 246, 80, 0.9 * k, GOLD); ell(122, 246, 6 * k, 6 * k); fill('rgba(255,220,130,1)'); one(70, 244, LAMP, 8, 1, now);
    },
    near({ s, now }) {
      // 近看一点光：金色的话一粒粒飘进它里面，停在正中；再从它里面说出来，周围也亮了
      const k = ramp(s, 0.2, 3.6), o = ramp(s, 4, 7); sky(0.7); X.earth(214, '#2c2a3c', SAND, 0.4); glow(200, 146, 150, 0.35 + 0.55 * k, GOLD); light(200, 146, 24, LAMP, 1 - k); light(200, 146, 24, GOLD, k); for (let n = 0; n < 60; n++) { const t = RND[n] * TAU, q = cl(k * 1.5 - RND[n + 70] * 0.5), d = (1 - q) * 40; if (q < 0.97) { ell(lerp(-30 + RND[n + 140] * 60, 200, q) + Math.cos(t) * d, lerp(20, 146, q) - Math.sin(Math.PI * q) * 26 + Math.sin(t) * d, 2.6, 2.6); fill('rgba(255,220,130,1)'); } } for (let n = 0; n < 90; n++) { const t = (now * 0.14 + RND[n + 200]) % 1, a = (RND[n + 300] - 0.5) * 2.2, [ex, ey] = [[70, 240], [122, 252], [290, 250], [336, 236]][n % 4]; if (o > 0) { ell(lerp(200, ex, t) + a * 7, lerp(160, ey, t) - Math.sin(Math.PI * t) * 16, 2.2, 2.2); fill(`rgba(255,220,130,${o * Math.sin(Math.PI * t)})`); } } for (const [x, y] of [[70, 240], [122, 252], [290, 250], [336, 236]]) { glow(x, y, 34, 0.8 * o, GOLD); one(x, y, LAMP, 6.6, 1, now); }
    },
    two({ s, now }) {
      // 同一片地慢慢显出两半：右边青绿，有河有树有灯；左边枯黑裂开；众人站在分界前面
      const b = ramp(s, 0.4, 3.4), a = ramp(s, 2.8, 5.8); both(now, a, b); M.mass(180, 262, 60, 10, 34, { r: 4.8, now, seed: 90 });
    },
    away({ s, now }) {
      // 有几点光离开众人，往左边枯黑的那半走，走到柱子那里，一点点熄了
      const k = ramp(s, 0.2, 5), o = ramp(s, 4.6, 7); both(now, 1, lerp(1, 0.05, ramp(s, 1.5, 7))); J.asherah(26, 226, 0.95); M.mass(214, 262, 50, 10, 24, { r: 4.8, now, seed: 90 }); for (let n = 0; n < 8; n++) { const t = cl(k * 1.3 - n * 0.04), x = lerp(168, 48 + n * 13, t), y = lerp(260, 226 + (n % 3) * 11, t); if (o * 9 - n < 0.6) light(x, y, 5, LAMP, 1 - 0.4 * t); else M.gone(x, y, 5, 1); }
    },
    choose({ s, now }) {
      // 天上的星和地都亮着作见证；众人的光一起转身，走进右边活的那一半，越走越亮，小的跟着大的
      const k = ramp(s, 1.4, 8); both(now, 1, 0.55 + 0.45 * k, lerp(200, 120, k)); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = -20 + RND[n + 100] * 120; ell(x, y, 1.6, 1.6); fill(`rgba(255,240,200,${(0.5 + 0.5 * Math.sin(now * 2 + n)) * ramp(s, 0, 1.6)})`); } glow(290, 190, 190, 0.45 * k, GOLD); for (let n = 0; n < 60; n++) { const q = cl(k * 1.35 - RND[n + 200] * 0.35), x0 = 80 + RND[n + 270] * 130, y0 = 246 + RND[n + 340] * 20, x1 = 176 + RND[n + 270] * 210, y1 = 196 + RND[n + 340] * 66, x = lerp(x0, x1, q), y = lerp(y0, y1, q) - Math.abs(Math.sin(now * 5 + n)) * 2 * (q > 0 && q < 1 ? 1 : 0), r = n % 3 === 2 ? 3 : 5; light(x, y, r, q > 0.6 ? '255,236,190' : LAMP, 1); }
    },
    hold({ s, now }) {
      // 一团没有轮廓的光慢慢往前走，众人紧紧跟在后面，一个也没落下，路上长出青草
      const k = ramp(s, 0, 7.6), P = bend([[60, 224], [170, 232], [270, 214], [330, 190]]), [x, y] = P(k); J.day(0.3); J.ridge(150, 44, { c: '#2a3c4c', seed: 6 }); J.ground(150, '#2b4438'); for (let n = 0; n < 60; n++) { const t = n / 60; if (t < k) { const [u, v] = P(t), h = 9 * cl((k - t) * 6); const X0 = u + (RND[n] - 0.5) * 60, Y0 = v + 8 + RND[n + 60] * 26; for (const e of [-1, -0.4, 0.3, 1]) seg(X0, Y0, X0 + e * h * 0.6, Y0 - h * (1.1 - Math.abs(e) * 0.4), LEAF, 1, 1.3); } } beam(x, y, now, 0.9, 34); glow(x, y - 8, 110, 0.9, GOLD); glow(x, y - 4, 44, 1, '255,238,200'); for (let n = 0; n < 60; n++) { const t = cl(k - 0.05 - RND[n] * 0.36 + 0.02), [u, v] = P(t), back = Math.max(0, 0.05 + RND[n] * 0.36 - k) * 330; light(u - 16 - back + (RND[n + 130] - 0.5) * 20, v + 14 + (RND[n + 200] - 0.5) * 40, n % 4 === 3 ? 3 : 4.8, LAMP, 1); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
