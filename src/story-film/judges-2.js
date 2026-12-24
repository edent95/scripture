// 《士师记》第 2 章故事版的画面：使者在波金说话，新一代人离开了耶和华。
// 光照第 1 章：耶和华 没有轮廓的金光，使者 暖白带细光，以色列人 蓝白，外族 暗红，约书亚 暖白，长老 稍大的蓝白、心里一点金。
// 这一章的士师还没有名字：一点淡青绿白的光（SHO）。巴力的坛 = 暗红石头的方坛，亚斯他录 = 坛边立着的木柱。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, GOAT, GRAIN, JOSHUA, LEAF, MUD, STONE, WOOD, judgesLand } from './judges-1.js';

export const SHO = '176,250,214';
const RND = (() => { const r = seeded(2202); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '从吉甲上到波金', set: 'come', dur: 7, p: {} },
  { at: '我把你们从埃及领上来', set: 'egypt', dur: 8, p: {} },
  { at: '要拆毁他们的坛', set: 'altars', dur: 7, p: {} },
  { at: '他们的神要成为你们的圈套', set: 'snare', dur: 7, p: {} },
  { at: '百姓就放声大哭', set: 'weep', dur: 7, p: {} },
  { at: '各自回到分给自己的那块地去', set: 'home', dur: 7, p: {} },
  { at: '亲眼看过耶和华为以色列做的一切大事', set: 'elders', dur: 7.5, p: {} },
  { at: '他们把他葬在他自己的地里', set: 'tomb', dur: 7, p: {} },
  { at: '后来又兴起另一代人', set: 'gen', dur: 7.5, p: {} },
  { at: '去事奉巴力和亚斯他录', set: 'baals', dur: 7, p: {} },
  { at: '去跟从四围各民族的神', set: 'turn', dur: 7, p: {} },
  { at: '那些人就掠夺他们', set: 'raid', dur: 7.5, p: {} },
  { at: '他们陷在极大的困境里', set: 'sold', dur: 8, p: {} },
  { at: '士师就把他们从掠夺他们的人手里救出来', set: 'raise', dur: 7.5, p: {} },
  { at: '他们很快就偏离了祖先走过的路', set: 'stray', dur: 7, p: {} },
  { at: '耶和华就心软了', set: 'groan', dur: 8, p: {} },
  { at: '可是士师一死', set: 'again', dur: 7.5, p: {} },
  { at: '也不再从他们面前赶出去一个', set: 'halt', dur: 7.5, p: {} },
  { at: '谨守耶和华的道', set: 'test', dur: 7.5, p: {} },
  { at: '耶和华留下了这些民族', set: 'remain', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = judgesLand(K), { above, angel, asherah, baal, box, curve, day, fade, fire, floor, folk, foe, goatTent, haze, house, knoll, land, lamp, mat, oak, olive, one, out, plain, prints, quad, rings, road, sack, shape, sheep, spear, stoneAltar, tears, tell, tufts } = S;
  const GR = '#24353c', ground = (y, c = GR) => S.ground(y, c);
  /** 长老：稍大的蓝白，心里一点金 */
  const elder = (x, y, r, now, a = 1, k = 1) => { one(x, y, LAMP, r, a, now); if (k > 0.02) { ell(x, y, r * 0.55, r * 0.55); fill(`rgba(240,184,84,${a * k})`); } };
  /** 立着的粗石：有棱角，底宽顶窄，顶上斜断 */
  const rock = (x, y, k, n = 0) => at(x, y, 0, () => { g.scale(n % 2 ? -k : k, k); path([[-17, 0], [-15, -26], [-10, -50], [5, -43], [11, -30], [12, -12], [16, 0]]); g.closePath(); fill('#4a5170'); ink(STONE, 1, 1.4); path([[-9, -50], [-2, -30], [-5, -14], [1, 0]]); ink(STONE, 0.5, 1); seg(-2, -30, 11, -30, STONE, 0.4, 1); });
  /** 一处拜巴力的高处：方坛、木柱、立石 */
  const shrine = (x, y, k, now, f = 1) => { asherah(x + 56 * k, y - 4 * k, 0.8 * k); rock(x - 60 * k, y - 2 * k, 0.9 * k, 1); baal(x, y, k, now, { fire: f }); };
  return {
    come({ now, s }) {
      day(0.35); land(150); ground(172); // 吉甲：河边十二块石头
      { const p = [[-420, 214], [-120, 200], [40, 214], [96, 232], [110, 300], [110, 700], [-420, 700]]; path(p); g.closePath(); fill('#1c3a62'); path(p.slice(0, 5)); ink('196,226,255', 0.9, 1.4); for (let n = 0; n < 8; n++) { const y = 224 + n * 9; seg(-300 + n * 20, y, 40 + n * 7 + Math.sin(now + n) * 6, y, '196,226,255', 0.35, 0.9); } } for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; ell(52 + Math.cos(a) * 42, 196 + Math.sin(a) * 11, 7, 5.6); fill(n % 2 ? '#4a5170' : '#5a6180'); ink(STONE, 1, 1.1); }
      knoll(340, 118, 240, 206, { terr: 5 }); const P = curve([70, 186], [150, 216], [210, 180], [262, 128]); road(P, 8, 14); const t = ramp(s, 0, 5.6), [x, y] = P(t); prints(P, t, '255,240,206', 1); for (let n = 0; n < 50; n++) { const a = RND[n], q = RND[n + 60]; folk(292 + a * 130, 138 + q * 58 - Math.sin(a * 3) * 8, 3.6, 1); } angel(x, y - 14, now, 1, lerp(0.55, 0.85, t));
    },
    egypt({ now, s }) {
      // 从左到右：埃及的砖堆、分开的海、旷野、山地。一条金光带着他们走过来
      sky(0.8); const Y = 214; g.fillStyle = '#3a3140'; g.fillRect(L, Y - 40, 540, 400); g.fillStyle = GR; g.fillRect(120, Y - 40, R, 400); seg(L, Y - 40, R, Y - 40, PALE, 0.5, 1); knoll(372, 96, 170, 236, { terr: 7 }); knoll(560, 70, 220, 236, { terr: 7 }); olive(330, 214, 0.7, now); olive(396, 226, 0.8, now);
      for (const [x, y, w] of [[-4, 210, 5], [46, 206, 4], [-60, 214, 6]]) for (let r = 0; r < 5; r++) for (let n = 0; n < w - (r > 2 ? r - 2 : 0); n++) box(x - w * 6 + n * 12 + (r % 2) * 4, y - (r + 1) * 8, 11, 7, n % 2 ? '#6a4c3c' : '#5a4236', MUD, 0.95, 0.9); // 做苦工的砖
      // 一片海从天边伸到画面底，中间切开一条干地；切口那面是立起来的水墙
      const LX = (y) => 122 - (y - 174) * 0.16, RX = (y) => 232 + (y - 174) * 0.2, wave = (y, k) => { const p = []; for (let u = 0; u <= 1.001; u += 0.05) p.push([lerp(LX(y), RX(y), u), y + Math.sin(u * 17 + now * 1.4 + y) * k]); return p; }, body = (p, y1, c) => { path([...p, [RX(y1), y1], [LX(y1), y1]]); g.closePath(); fill(c); };
      body(wave(174, 0), 268, '#5a4c4a'); body(wave(174, 0), 192, '#1f4a80'); for (const y of [179, 185]) { path(wave(y, 0.8)); ink('196,226,255', 0.5, 0.9); }
      { const p = wave(190, 1.8), q = g.createLinearGradient(0, 190, 0, 226); q.addColorStop(0, '#3f78b8'); q.addColorStop(1, '#1c3f6c'); body(p, 226, q); for (let n = 1; n < 17; n++) { const u = n / 17, x = lerp(LX(196), RX(196), u); seg(x, 195, x + Math.sin(now * 2 + n) * 1.6, 223, '214,234,255', 0.34, 1); } path(p); ink('226,240,255', 1, 2); }
      const t = ramp(s, 0.2, 7), P = (u) => [lerp(-40, 318, u), 250 - 14 * Math.sin(u * 3)]; haze(lerp(30, 340, t), 120, 150, 100, 1.1); for (let n = 0; n < 34; n++) { const u = cl(t * 1.15 - RND[n] * 0.3), [x, y] = P(u); folk(x, y + (RND[n + 40] - 0.5) * 24, 3.7); } for (let n = 0; n < 40 * t; n++) { const [x, y] = P(n / 40); ell(x, y - 12 + Math.sin(n) * 3, 1.7, 1.7); fill(`rgba(${GOLD},0.9)`); } body(wave(264, 1.8), 700, '#1f4a80'); for (let n = 1; n < 9; n++) { path(wave(264 + n * 9, 1.4)); ink('196,226,255', 0.42, 1); } path(wave(264, 1.8)); ink('226,240,255', 1, 2);
    },
    altars({ now, s }) {
      day(0.15); land(150); knoll(96, 122, 150, 204, { terr: 3 }); knoll(318, 112, 170, 204, { terr: 3 }); ground(204); const A = (n) => ramp(s, 0.4 + n * 1.2, 1.4 + n * 1.2); shrine(96, 134, 0.52, now, A(0)); shrine(318, 124, 0.56, now + 2, A(1)); baal(212, 226, 0.98, now, { fire: A(2) }); // 坛一座也没拆，火还一处处点起来
      const t = ramp(s, 2, 5.6); for (let n = 0; n < 12; n++) { const a = Math.PI * (0.06 + (n / 11) * 0.88), q = lerp(1.9, 1, t); one(212 + Math.cos(a) * 98 * q, 226 + Math.sin(a) * 34, n % 2 ? LAMP : FOE, 5, 1, now); } angel(30, 84, now, 0.95, 0.8);
    },
    snare({ now, s }) {
      sky(0.8); land(140); ground(164); baal(272, 196, 1.15, now); asherah(338, 194, 0.95); const t = ramp(s, 0.6, 3), k = ramp(s, 3.2, 5.4), cx = 190, cy = 236, rx = lerp(116, 62, k), ry = lerp(32, 21, k); // 地上一个活套，绳头绑在坛脚
      const Rp = (P, w = 5) => { path(P); ink('70,50,36', 1, w + 1.6); path(P); ink('214,170,116', 1, w); for (let n = 1; n < P.length - 1; n += 1) { const [x, y] = P[n]; seg(x - 2, y - 2, x + 2, y + 2, '96,68,44', 0.9, 1); } }; const Lp = []; for (let n = 0; n <= 60; n++) { const a = (n / 60) * TAU - 0.5; Lp.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } Rp(Lp); const [ex, ey] = Lp[0], tail = []; for (let q = 0; q <= 1.001; q += 0.06) tail.push([lerp(ex, 272, q), lerp(ey, 192, q) + Math.sin(q * 3.1) * lerp(16, 3, k)]); Rp(tail); ell(ex, ey, 6, 5); fill('#a87c4c'); ink('70,50,36', 1, 1.2);
      for (let n = 0; n < 15; n++) { const a = RND[n + 10] * TAU, q = Math.sqrt(RND[n + 30]) * 0.7; folk(lerp(-60 - RND[n] * 80, cx + Math.cos(a) * q * 60, t) + Math.sin(now * 9 + n) * 1.4 * k, lerp(236, cy + Math.sin(a) * q * 20, t), 4); } for (let n = 0; n < 9; n++) { const a = Math.PI * (1.1 + n * 0.1); foe(190 + Math.cos(a) * lerp(260, 150, k) * (n < 5 ? 1 : 0.9), 212 + Math.sin(a) * 20 - 6, 4.6, ramp(s, 2, 4)); }
    },
    weep({ now, s }) {
      day(0.25); land(150); ground(172); const t = ramp(s, 2.6, 5); oak(52, 204, 0.9, now); stoneAltar(262, 214, 0.95, now, { fire: t, smoke: t }); above(262, t * 0.8, now); for (let n = 0; n < 17; n++) { const a = Math.PI * (0.08 + (n / 16) * 0.86), x = 214 + Math.cos(a) * 158, y = 200 + Math.sin(a) * 46; one(x, y, LAMP, 5, 1, now); if (n % 2 === 0) tears(x, y, y + 20, now + n, 0.9 * ramp(s, 0.2, 1.4)); } angel(150, 60, now, 1 - ramp(s, 1.6, 4), 0.8);
    },
    home({ now, s }) {
      day(0.45); land(140); knoll(70, 104, 190, 204, { terr: 5 }); knoll(330, 96, 200, 204, { terr: 5 }); ground(204); const H = [[54, 156, 0.42], [116, 196, 0.56], [330, 146, 0.42], [286, 194, 0.56], [374, 200, 0.6], [30, 214, 0.62], [-90, 200, 0.6], [480, 190, 0.6]]; H.forEach(([x, y, k], n) => { const t = ramp(s, 0.6 + (n % 5) * 0.35, 4.2 + (n % 5) * 0.35); house(x, y, k, now, { lit: ramp(t, 0.8, 1), stair: n % 2 ? 1 : -1 }); if (t > 0.9) haze(x, y - 12, 34, 24, 0.7 * ramp(t, 0.9, 1)); for (let m = 0; m < 5; m++) folk(lerp(190 + (m % 3) * 12 + (n % 3) * 6, x + (m - 2) * 7, t), lerp(238 + (m % 2) * 9, y + 6 + (m % 2) * 4, t), lerp(3.8, 3, t)); prints((q) => [lerp(200, x, q), lerp(238, y + 8, q)], t, LAMP, 0.8, 0.09); }); one(200, 226, JOSHUA, 9, 1, now); rings(200, 226, 0.8, JOSHUA, 2, 15, now); for (const [x, y, k] of [[160, 214, 0.5], [236, 212, 0.5]]) olive(x, y, k, now);
    },
    elders({ now, s }) {
      sky(1); land(156); ground(178); const t = ramp(s, 0.8, 5.6); above(200, 0.4 + 0.6 * t, now); fire(200, 236, 0.95, now); goatTent(64, 190, 0.62, now, { lit: 0.6 }); goatTent(338, 188, 0.62, now, { lit: 0.6 }); const E = [[132, 226, 8], [170, 210, 7.4], [232, 210, 7.4], [270, 228, 8]]; E.forEach(([x, y, r]) => elder(x, y, r, now)); one(200, 200, JOSHUA, 9, 1, now);
      for (let n = 0; n < 26; n++) { const a = Math.PI * (-0.04 + (n / 25) * 1.08), q = 1 + (n % 2) * 0.17, x = 200 + Math.cos(a) * 132 * q, y = 222 + Math.sin(a) * 36 * q; folk(x, y, 4); const k = ramp(s, 2 + (n % 5) * 0.5, 4 + (n % 5) * 0.5); if (k > 0) { const [ex, ey] = E[n % 4]; for (let m = 0; m < 3; m++) { const u = (now * 0.3 + m / 3 + n * 0.17) % 1; ell(lerp(ex, x, u), lerp(ey, y, u) - Math.sin(Math.PI * u) * 12, 1.4, 1.4); fill(`rgba(${GOLD},${0.9 * k * Math.sin(Math.PI * u)})`); } } }
    },
    tomb({ now, s }) {
      // 坟里面：石头凿的屋，一条石台；外面的人把光送进来，灯留下，门堵上
      const t = ramp(s, 0.3, 2.6), k = ramp(s, 3.4, 5.8); g.fillStyle = '#232a40'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = -60 + RND[n + 70] * 270; path([[x, y], [x + 16, y + 6], [x + 34, y + 2]]); ink(STONE, 0.18, 1); } shape([[L, 40], [60, 30, 200, 34], [340, 30, R, 44]]); ink(STONE, 0.5, 1.4); g.fillStyle = '#1b2136'; g.fillRect(L, 226, R - L, 400); seg(L, 226, R, 226, STONE, 0.8, 1.4);
      box(26, 110, 66, 116, '#0a0e1c', STONE, 1, 2); { const q = g.createLinearGradient(0, 110, 0, 226); q.addColorStop(0, 'rgba(96,110,150,1)'); q.addColorStop(1, 'rgba(216,190,150,1)'); box(27, 111, 64, 114, q); } box(lerp(-60, 24, k), 106, 70, 122, k > 0.01 ? '#39425f' : null, k > 0.01 ? STONE : null, 1, 1.6);
      box(150, 182, 196, 44, '#3b4562', STONE, 1, 1.6); box(142, 174, 212, 10, '#4a5170', STONE, 1, 1.4); mat(248, 174, 80); one(lerp(60, 248, t), lerp(180, 160, t) - Math.sin(Math.PI * t) * 12, JOSHUA, 9, 1 - ramp(s, 2.6, 4), now); out(248, 160, 9, JOSHUA, ramp(s, 3, 4.4)); jar(168, 173, 26); jar(334, 173, 22); lamp(300, 128, now, 0.4 + 0.6 * t); box(286, 131, 34, 5, '#4a5170', STONE, 0.9, 1); for (let n = 0; n < 6; n++) folk(24 + ((n * 0.7549) % 1) * 74 - k * 12, 236 + ((n * 0.5698) % 1) * 18, 4, 1 - k);
    },
    gen({ now, s }) {
      sky(1); land(156); ground(178); const g0 = ramp(s, 0.4, 5.6); haze(200, 60, 260, 120, 1.1 * (1 - g0)); for (const [x, y, k] of [[70, 186, 0.6], [330, 184, 0.6], [200, 180, 0.55]]) house(x, y, k, now, { lit: 0.7 }); for (let n = 0; n < 16; n++) { const x = 32 + ((n * 0.7549) % 1) * 338, y = 198 + ((n * 0.5698) % 1) * 34, d = ramp(s, 0.6 + RND[n + 40] * 3.4, 1.4 + RND[n + 40] * 3.4); elder(x, y, 6, now, 1 - d); out(x, y, 5, LAMP, d * 0.7); } // 心里有金的一代灭了，后来的一代心里没有
      for (let n = 0; n < 28; n++) { const t = ramp(s, 2.4 + RND[n + 80] * 3, 3.6 + RND[n + 80] * 3), x = 20 + ((n * 0.7549 + 0.2) % 1) * 360, y = 236 + ((n * 0.5698) % 1) * 36; if (t > 0) folk(x, y + (1 - t) * 10, 4.4 * t + 0.01, t); }
    },
    baals({ now, s }) {
      sky(0.9); land(150); knoll(210, 92, 290, 224, { terr: 6 }); ground(224); shrine(210, 118, 0.86, now); haze(210, 70, 120, 80, 0.8, '226,110,70'); const P = curve([20, 252], [120, 236], [120, 170], [196, 134]), Q = curve([400, 252], [310, 236], [306, 170], [226, 134]); road(P, 16, 7, 0.8); road(Q, 16, 7, 0.8); const t = ramp(s, 0, 6.6); for (let n = 0; n < 26; n++) { const u = cl(t * 1.5 - (n % 13) * 0.045 - 0.02), [x, y] = (n % 2 ? P : Q)(u); one(x, y - 3, LAMP, lerp(4.8, 3.4, u), 1, now); } prints(P, t, LAMP, 0.8); prints(Q, t, LAMP, 0.8);
    },
    turn({ now, s }) {
      day(0.05); land(150); ground(174); const t = ramp(s, 0.4, 5.6), red = ramp(s, 4, 6.4); haze(34, 110, 170, 150, 1.6 * (1 - red * 0.35)); haze(34, 110, 150, 130, 1.5 * red, '236,96,54'); // 左边的金光；背着它走到四围的坛去
      shrine(332, 192, 0.6, now); baal(246, 174, 0.42, now + 1); asherah(384, 226, 0.6); rock(290, 236, 0.75, 2); rock(268, 240, 0.6, 3); baal(352, 262, 0.7, now + 3); const T = [[318, 206], [246, 186], [306, 246], [286, 206]]; for (let n = 0; n < 36; n++) { const [a, b] = T[n % 4], u = cl(t * 1.35 - RND[n] * 0.35); folk(lerp(54 + RND[n + 40] * 70, a + (RND[n + 80] - 0.5) * 46, u), lerp(206 + RND[n + 120] * 46, b + (RND[n + 160] - 0.5) * 16, u), 4); } for (let n = 0; n < 4; n++) prints((q) => [lerp(100, T[n][0], q), lerp(214 + n * 10, T[n][1] + 6, q)], t, LAMP, 0.9, 0.07);
    },
    raid({ now, s }) {
      day(0.1); land(146); ground(170); house(70, 192, 0.86, now, { lit: 1 - ramp(s, 2, 3.4) }); house(150, 184, 0.62, now, { lit: 1 - ramp(s, 2.6, 4) }); const t = ramp(s, 0, 1.8), k = ramp(s, 2.6, 6.8); floor(196, 236, 0.92, { heap: 1 - ramp(s, 1.8, 4.6), tools: 0 }); for (let n = 0; n < 13; n++) { const x0 = 190 + (n % 5) * 24, x = lerp(lerp(460 + n * 14, x0, t), 420 + n * 26, k), y = 214 + (n % 4) * 14; foe(x, y, 5); if (k > 0.02 && n % 2) sack(x + 13, y + 12, 0.75); if (n % 4 === 0) spear(x - 9, y + 8, 28, 1, 0, '206,130,96'); } for (let n = 0; n < 5; n++) sheep(lerp(262 + n * 18, 420 + n * 30, k) - 30, 262 + (n % 2) * 8, 0.7, k > 0 && k < 1 ? now * 7 + n : 1); for (let n = 0; n < 10; n++) folk(lerp(120 + n * 14, 24 + n * 9, t), 218 + (n % 3) * 12, 4, 1 - k * 0.45);
    },
    sold({ now, s }) {
      // 往左冲、往右冲，都被挡回来，圈子越收越小
      sky(0.45); land(150); ground(172, '#22303a'); const w = lerp(1, 0.5, ramp(s, 0.6, 6.6)), tr = Math.min(1, s / 7), mx = Math.sin(tr * TAU * 1.5) * 74 * (1 - tr); for (let n = 0; n < 96; n++) { const a = (n / 96) * TAU + RND[n] * 0.05, q = (1 + (n % 3) * 0.13 + RND[n + 100] * 0.06) * w; const x = 200 + Math.cos(a) * 178 * q, y = 220 + Math.sin(a) * 46 * q; foe(x, y, 4.2); if (n % 8 === 0) spear(x + 5, y + 6, 28, 0.95, -Math.cos(a) * 0.7, '206,130,96'); } for (let n = 0; n < 26; n++) { const a = RND[n + 200] * TAU, q = Math.sqrt(RND[n + 240]); folk(200 + mx + Math.cos(a) * q * 56 * w + Math.sin(now * 8 + n), 220 + Math.sin(a) * q * 26 * w, 3.8, 0.9); } S.shield(178, 262, 0.7, 1.2); spear(212, 266, 26, 0.9, 1.4, PALE); haze(200, 40, 260, 90, 0.8, '150,40,40');
    },
    raise({ now, s }) {
      day(0.2); land(150); ground(172); const t = ramp(s, 0.4, 2.4), k = ramp(s, 2.6, 6.8); above(200, 1 - k * 0.5, now); for (let n = 0; n < 20; n++) { const u = (now * 0.3 + n / 20) % 1; ell(200 + Math.sin(u * 6 + n) * 8, lerp(20, 214, u), 1.8, 1.8); fill(`rgba(255,232,176,${t * (1 - k) * Math.sin(Math.PI * u)})`); }
      for (let n = 0; n < 60; n++) { const a = (n / 60) * TAU, q = 1 + (n % 3) * 0.16, away = k * (Math.cos(a) > -0.2 ? 190 + RND[n] * 120 : 60), d = RND[n + 80] < 0.35 ? ramp(s, 3.2 + RND[n + 120] * 2, 4 + RND[n + 120] * 2) : 0, x = 200 + Math.cos(a) * 116 * q + Math.cos(a) * away * (d ? 0.25 : 1), y = 224 + Math.sin(a) * 34 * q; foe(x, y, 4.2, 1 - d); if (d) out(x, y, 4, FOE, d); } const jx = lerp(200, 262, k); for (let n = 0; n < 24; n++) { const a = RND[n + 200] * TAU, q = Math.sqrt(RND[n + 240]); const x = lerp(200, jx - 46, k) + Math.cos(a) * q * lerp(44, 70, k), y = 226 + Math.sin(a) * q * 24; folk(x, y, 4); if (k > 0.2 && n % 4 === 0) spear(x + 6, y + 8, 26, k, 0.4, PALE); } one(jx, 214, k + t > 0.02 ? SHO : LAMP, lerp(4, 10, t), 1, now); rings(jx, 214, t, SHO, 2, 16, now); prints((q) => [lerp(180, jx, q), 246], k, SHO, 1.1, 0.12);
    },
    stray({ now, s }) {
      day(0.3); land(146); ground(168); const P = curve([200, 292], [196, 246], [176, 210], [120, 150]), Q = curve([198, 262], [236, 230], [300, 216], [340, 184]); knoll(110, 116, 150, 178, { terr: 3 }); haze(116, 112, 90, 70, 1.1); road(P, 66, 9); for (let n = 0; n < 12; n++) { const [x, y] = P(n / 11), k = lerp(1.2, 0.4, n / 11); for (const e of [-1, 1]) { ell(x + e * 36 * k, y, 6 * k, 4.4 * k); fill('#4a5170'); ink(STONE, 1, 1); } } prints(P, 0.96, '255,232,176', 1.1, 0.07); // 祖先的脚印往金光去
      shrine(336, 190, 0.72, now); const t = ramp(s, 0.6, 5.8); for (let n = 0; n < 26; n++) { const u = cl(t * 1.4 - RND[n] * 0.4), [x, y] = Q(u); folk(x + (RND[n + 40] - 0.5) * lerp(70, 44, u), y + (RND[n + 80] - 0.5) * 22, 4); } prints(Q, t, LAMP, 1, 0.06); one(146, 208, SHO, 9, 1, now); S.say(146, 208, 0.2, now, SHO, 1, 70, 14, 0.4);
    },
    groan({ now, s }) {
      sky(0.7); land(146); ground(168, '#2c3038'); const t = ramp(s, 0.2, 7.2), k = ramp(s, 3, 6.4); haze(200, lerp(-60, 60, k), 260, 130, 1.4 * k); const x0 = lerp(66, 132, t); // 拉着大石头走，红的在后面赶
      at(x0, 238, 0, () => { box(-40, -7, 84, 6, '#5c4028', WOOD, 1, 1.2); shape([[-34, -8], [-38, -26, -28, -36], [-14, -50, 6, -46], [26, -48, 34, -32], [42, -18, 36, -8]]); g.closePath(); fill('#525c7a'); ink(STONE, 1, 1.6); for (let n = 0; n < 8; n++) seg(-26 + n * 7, -38 + (n % 4) * 7, -20 + n * 7, -36 + (n % 4) * 7, STONE, 0.5, 1); for (const e of [0, 1]) seg(44, -6 + e * 2, 170, -14 + e * 16, GOAT, 1, 2); }); for (let n = 0; n < 12; n++) { const x = x0 + 64 + (n % 6) * 21, y = 226 + Math.floor(n / 6) * 15 + (n % 6) * -0.6; folk(x, y, 4.6, 0.9); tears(x, y, y + 14, now + n * 0.7, n % 2 ? 0 : 0.7); const u = (now * 0.2 + n / 12) % 1; ell(x + Math.sin(u * 7 + n) * 6, y - 10 - u * 150, 2, 2); fill(`rgba(${LAMP},${0.9 * Math.sin(Math.PI * u)})`); } for (let n = 0; n < 6; n++) foe(x0 - 58 - (n % 3) * 13, 214 + Math.floor(n / 3) * 20 + (n % 3) * 4, 5.4, 1); spear(x0 - 46, 236, 34, 1, 0.9, '206,130,96');
      one(332, 206, SHO, lerp(3, 9, k), k, now); if (k > 0.3) for (let n = 0; n < 9; n++) { const u = (now * 0.35 + n / 9) % 1; ell(332 + Math.sin(u * 5 + n) * 8, lerp(60, 196, u), 1.7, 1.7); fill(`rgba(255,232,176,${k * Math.sin(Math.PI * u)})`); }
    },
    again({ now, s }) {
      const d = ramp(s, 0.6, 2.2), k = ramp(s, 2.4, 6.8); sky(0.9); land(146); ground(168); haze(80, 90, 150, 110, 1 - k); one(92, 216, SHO, 10, 1 - d, now); out(92, 216, 10, SHO, d); const B = [[300, 178, 0.6, 0], [228, 168, 0.4, 0.15], [372, 182, 0.55, 0.3], [262, 222, 0.7, 0.5], [348, 244, 0.85, 0.7], [190, 206, 0.5, 0.6]]; B.forEach(([x, y, q, a], n) => { const u = n ? ramp(k, a, a + 0.25) : 1; if (u > 0.02) baal(x, y, q, now + n, { fire: u, a: u }); }); asherah(330, 182, 0.55); if (k > 0.4) asherah(232, 224, 0.62 * ramp(k, 0.4, 0.6) + 0.01); // 坛比从前还多
      for (let n = 0; n < 34; n++) { const [a, b, q] = B[n % 6], u = cl(k * 1.4 - RND[n] * 0.35); folk(lerp(60 + RND[n + 40] * 80, a + (RND[n + 80] - 0.5) * 60 * q, u), lerp(222 + RND[n + 120] * 34, b + 8 + RND[n + 160] * 8, u), 4); } prints((q) => [lerp(120, 320, q), 252 - q * 10], k, LAMP, 1, 0.07);
    },
    halt({ now, s }) {
      // 金光从左往右推，红的一座座退；推到这里停下，剩下的都留着
      day(0.15); land(146); ground(168); const t = ramp(s, 0.2, 3.2), k = ramp(s, 3.6, 6.4), fx = lerp(-60, 168, t) - k * 130; for (let n = 0; n < 4; n++) haze(fx - n * 46, 190, 120, 120, (0.85 - n * 0.16) * (1 - k * 0.8)); [[214, 176, 0.36], [334, 178, 0.38], [286, 242, 0.56], [480, 200, 0.6]].forEach(([x, y, q], n) => { tell(x, y, q, now + n, { lit: 1, windows: ['240,110,84'] }); haze(x, y - 40 * q, 100 * q, 56 * q, 0.8 * k, FOE); }); for (let n = 0; n < 22; n++) { const x = lerp(30 + RND[n] * 150, 214 + RND[n + 30] * 170, t) - k * (RND[n + 90] * 130); foe(x, 204 + RND[n + 60] * 56, 4.2); } for (let n = 0; n < 20; n++) folk(lerp(-60, 40, t) + RND[n + 120] * 76, 210 + RND[n + 150] * 46, 4);
    },
    test({ now, s }) {
      day(0.35); land(140); knoll(200, 74, 240, 200, { terr: 6 }); ground(200); above(200, 0.8, now); const P = curve([200, 292], [206, 240], [186, 170], [200, 90]); road(P, 56, 8); for (let n = 0; n < 13; n++) { const [x, y] = P(n / 12), k = lerp(1.2, 0.4, n / 12); for (const e of [-1, 1]) { ell(x + e * 33 * k, y, 6 * k, 4.4 * k); fill('#4a5170'); ink(STONE, 1, 1); } } for (const [x, y, k, w] of [[60, 236, 0.8, 1], [346, 236, 0.8, 0]]) { baal(x, y, k, now + w); asherah(x + (w ? -46 : 46), y, 0.7); } for (let n = 0; n < 7; n++) { foe(96 + n * 7, 246 + (n % 2) * 9, 4.4); foe(270 + n * 6, 246 + (n % 2) * 9, 4.4); }
      const t = ramp(s, 0.4, 6.8); for (let n = 0; n < 22; n++) { const u = cl(t * 1.3 - RND[n] * 0.4), w = n % 3; if (w === 0) { const [x, y] = P(u); one(x + (RND[n + 30] - 0.5) * 30 * (1 - u), y, LAMP, lerp(4.8, 3.2, u), 1, now); } else { const e = w === 1 ? -1 : 1; one(200 + e * u * 108 + (RND[n + 30] - 0.5) * 34, 270 - u * 14 + (RND[n + 60] - 0.5) * 16, LAMP, 4.4, 1, now); } }
    },
    remain({ now, s }) {
      sky(1); moon(330, 24, 1, 0); land(126, 1); knoll(-40, 88, 190, 176, { terr: 4 }); knoll(430, 84, 200, 176, { terr: 4 }); ground(176); const F = [[20, 122], [70, 158], [-60, 96], [130, 142], [176, 136], [226, 138], [272, 144], [330, 160], [376, 124], [440, 90], [44, 196], [362, 198], [520, 130], [-150, 140]]; F.forEach(([x, y], n) => { const u = ramp(s, 0.4 + n * 0.4, 1.4 + n * 0.4); if (u > 0.02) { fire(x, y, 0.42 * u, now + n, u); for (let m = 0; m < 4; m++) foe(x + (m - 1.5) * 11, y + 5 + (m % 2) * 4, 3.2, u); } }); // 村子四围，外族的火一处处亮起来
      for (const [x, y, k] of [[140, 208, 0.56], [258, 206, 0.56], [200, 230, 0.66]]) house(x, y, k, now, { lit: 1 }); for (let n = 0; n < 12; n++) folk(140 + ((n * 0.7549) % 1) * 126, 246 + ((n * 0.5698) % 1) * 20, 4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
