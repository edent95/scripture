// 《士师记》第 6 章故事版的画面：基甸、俄弗拉的橡树、巴力的坛、羊毛。
// 光照第 1 章：基甸 亮绿，约阿施 沙黄，以色列人 蓝白，米甸人 暗红；上帝的使者 = 白金色的光。
// 羊毛分四刻讲：铺上 → 只有羊毛湿 → 再求一次 → 只有羊毛干。露水 = 发亮的水珠，羊毛湿了发蓝发重，干的是白的、蓬松的。
// 第 7、8 章接着用：gideon(K) 给出 camel（骆驼）、fleece、cave、midCamp（米甸的营）、dew、torch（火把）。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, GRAIN, JUDGE, LEAF, STONE, WOOD, judgesLand } from './judges-1.js';

const RND = (() => { const r = seeded(2606); return Array.from({ length: 900 }, () => r()); })();
export const GID = JUDGE.gideon, JOASH = '226,196,140', PURAH = '170,214,196';
export const sp = (n, k = 0) => [cl(((n * 0.7549 + k * 0.31) % 1) + (RND[(n + 300 + k * 7) % 900] - 0.5) * 0.16), cl(((n * 0.5698 + k * 0.17) % 1) + (RND[(n + 500 + k * 7) % 900] - 0.5) * 0.2)];
const WOOL = [[-50, -8, 15], [-34, -18, 17], [-14, -23, 18], [8, -23, 19], [30, -18, 17], [49, -9, 15], [36, 3, 15], [14, 7, 17], [-10, 7, 17], [-34, 3, 15], [-4, -7, 22], [22, -6, 19], [-26, -7, 18]];

export function gideon(K) {
  const { g, at, ell, fill, ink, path, seg } = K, S = judgesLand(K), { box, fade, goatTent, haze, shape } = S;
  /** 骆驼：单峰，dir 1 朝右；neck 颈上挂几个月牙 */
  const camel = (x, y, k, dir, now, walk = 0, neck = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#7a5a48', q = '238,200,160'; for (const [e, ph] of [[-22, 0], [-15, 2.2], [13, 1.1], [20, 3.3]]) { const w = Math.sin(now * 4 + ph) * 5 * walk; path([[e, -30], [e + w * 0.4, -15], [e + w, 0]]); ink(q, 1, 4); path([[e, -30], [e + w * 0.4, -15], [e + w, -1]]); ink('110,78,60', 1, 1.8); } shape([[-29, -40], [-22, -50, -13, -51], [-6, -70, 4, -68], [12, -64, 15, -50], [22, -48, 27, -42], [38, -36, 41, -54], [42, -70, 50, -76], [60, -78, 66, -70], [66, -65, 57, -66], [52, -64, 51, -52], [48, -28, 28, -28], [4, -22, -18, -27], [-31, -28, -29, -40]]); g.closePath(); fill(c); ink(q, 1, 1.4); shape([[49, -76], [47, -82, 51, -82], [53, -80, 52, -76]]); g.closePath(); fill(c); ink(q, 1, 1); ell(57, -72, 1.1, 1.1); fill('#1a1420'); shape([[-29, -40], [-36, -32, -33, -20]]); ink(q, 1, 1.5); shape([[-14, -51], [-6, -60, 4, -58], [12, -56, 16, -50], [12, -36, 0, -34], [-10, -36, -14, -51]]); g.closePath(); fill('#7a3a44'); ink(GRAIN, 1, 1); for (let n = 0; n < neck; n++) { const u = n / Math.max(1, neck - 1), a = lerp(40, 49, u), b = lerp(-46, -40, Math.sin(u * Math.PI)); g.beginPath(); g.arc(a, b, 3.4, 0.3, Math.PI - 0.3); ink(GOLD, 1, 1.9); } });
  /** 一团羊毛：wet 湿几成（发蓝、发亮、塌下去），中间在 (x, y) */
  const fleece = (x, y, k = 1, wet = 0, now = 0) => at(x, y, 0, () => { g.scale(k, k * (1 - wet * 0.16)); ell(0, 12, 66, 10); fill('rgba(8,10,20,0.35)'); for (const [a, b, r] of WOOL) { ell(a, b, r, r * 0.8); ink('255,250,236', 1, 3); } const c = `rgb(${Math.round(lerp(240, 150, wet))},${Math.round(lerp(234, 184, wet))},${Math.round(lerp(218, 226, wet))})`; for (const [a, b, r] of WOOL) { ell(a, b, r, r * 0.8); fill(c); } for (const [a, b, r] of WOOL) for (let m = 0; m < 2; m++) { g.beginPath(); g.arc(a + (m ? 5 : -5), b + (m ? 3 : -2), r * 0.32, 0.4, 4.4); ink(wet > 0.5 ? '70,110,170' : '170,156,128', 0.85, 1.3); } if (wet > 0.05) for (let n = 0; n < 34; n++) { const [a, b] = sp(n, 3); ell((a - 0.5) * 108, -24 + b * 34, 2, 2.3); fill(`rgba(236,248,255,${wet * (0.65 + 0.35 * Math.sin(now * 2 + n))})`); } });
  /** 地上的露水：椭圆 (rx, ry) 里撒 N 滴，a 多少；hole 中间留空 */
  const dew = (x, y, rx, ry, N, a, now, hole = 0) => { for (let n = 0; n < N; n++) { const r = Math.sqrt((n + 0.5) / N), t = n * 2.39996; if (Math.hypot((Math.cos(t) * r * rx) / 74, (Math.sin(t) * r * ry) / 28) < hole) continue; const px = x + Math.cos(t) * r * rx, py = y + Math.sin(t) * r * ry, z = 1.5 + RND[n % 900] * 1.3; ell(px, py, z, z); fill(`rgba(190,226,255,${a * (0.6 + 0.4 * Math.sin(now * 2 + n))})`); if (n % 5 === 0) { seg(px - 4, py, px + 4, py, '236,248,255', a * 0.7, 0.8); seg(px, py - 4, px, py + 4, '236,248,255', a * 0.7, 0.8); } } };
  /** 山洞口：黑的，里面一点光；中间底在 (x, y) */
  const cave = (x, y, k = 1, lit = 0) => at(x, y, 0, () => { g.scale(k, k); const P = () => { shape([[-30, 0], [-34, -14, -24, -22], [-22, -36, -8, -34], [0, -48, 12, -38], [20, -34, 22, -22], [34, -14, 26, 0]]); g.closePath(); }; P(); fill('#0a0c18'); if (lit > 0.02) { g.save(); P(); g.clip(); haze(0, -8, 24, 20, 1.4 * lit, LAMP); g.restore(); } P(); ink(STONE, 1, 1.5); });
  /** 米甸的营：平原里一片黑帐篷、火、骆驼；t 铺满几成 */
  const midCamp = (now, t = 1, { y = 176, fires = 1, seed = 0, camels = 1 } = {}) => { for (let n = 0; n < 30; n++) { const row = Math.floor(n / 10), w = (n % 10) * 0.05 + row * 0.12, u = ramp(t, w, w + 0.25); if (u <= 0) continue; const x = L + 40 + (n % 10) * 72 + (row % 2) * 34 + RND[n + seed] * 14, yy = y + row * 17 + RND[n + 40 + seed] * 5, k = 0.27 + row * 0.07; fade(u, () => { if (n % 4 === 3 && camels) camel(x, yy + 3, k * 0.95, n % 8 === 3 ? 1 : -1, now, 0); else goatTent(x, yy, k, now, { lit: 0.8 * fires }); }); if (n % 3 === 1 && fires) S.fire(x + 30, yy + 5, 0.24 * u, now + n, 1); } };
  /** 火把：一根木棍，头上缠布，点着 */
  const torch = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -30, WOOD, 1, 4); box(-4.5, -36, 9, 9, '#8a6a42', GRAIN, 1, 1); S.fire(0, -32, 0.62, now, 1); }));
  return { ...S, camel, cave, dew, fleece, midCamp, torch };
}

export const BEATS = [
  { at: '以色列人躲进山缝', set: 'hide', dur: 7.5, p: {} },
  { at: '多得像蝗虫', set: 'locusts', dur: 8, p: {} },
  { at: '没有给以色列人留下可以活命的东西', set: 'bare', dur: 7.5, p: {} },
  { at: '曾经把他们从埃及领上来', set: 'prophet', dur: 8, p: {} },
  { at: '基甸正躲在酒榨', set: 'press', dur: 7.5, p: { ask: 0 } },
  { at: '他所有的奇事在哪里', set: 'press', dur: 7.5, p: { ask: 1 } },
  { at: '他在父亲家里又是最小的', set: 'least', dur: 7.5, p: {} },
  { at: '照使者说的放在岩石上', set: 'rock', dur: 7.5, p: { fire: 0 } },
  { at: '就有火从岩石里上来', set: 'rock', dur: 7.5, p: { fire: 1 } },
  { at: '基甸在那里筑了一座坛', set: 'peace', dur: 7.5, p: {} },
  { at: '砍倒坛旁的亚舍拉木柱', set: 'told', dur: 7.5, p: {} },
  { at: '就在夜里做了', set: 'night', dur: 8.5, p: {} },
  { at: '看见坛被拆了', set: 'morning', dur: 7.5, p: { say: 0 } },
  { at: '让他自己去争辩吧', set: 'morning', dur: 8, p: { say: 1 } },
  { at: '在耶斯列平原安营', set: 'jezreel', dur: 7.5, p: {} },
  { at: '穿在基甸身上', set: 'clothed', dur: 8, p: {} },
  { at: '他要把一团羊毛放在禾场', set: 'wool', dur: 7, p: { wet: 0 } },
  { at: '从羊毛里拧出满满一碗露水', set: 'wool', dur: 9, p: { wet: 1 } },
  { at: '我只再说这一次', set: 'again', dur: 7.5, p: {} },
  { at: '那一夜上帝就这样做了', set: 'dry', dur: 8.5, p: {} },
];
const START = { press: { ask: 0 }, rock: { fire: 0 }, morning: { say: 0 }, wool: { wet: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, path, seg, sky } = K;
  const S = gideon(K), { above, angel, asherah, baal, bowl, camel, cave, curve, day, dew, fade, fleece, floor, folk, foe, haze, house, knoll, land, midCamp, oak, olive, one, plain, press, prints, ramhorn, rings, road, say, shape, sheep, spear, stoneAltar } = S;
  const ground = (y, c = '#24353c') => S.ground(y, c);
  /** 俄弗拉：橡树在左 */
  const ophrah = (now) => { day(0.4); land(140); knoll(330, 96, 190, 176, { terr: 4 }); ground(166); oak(96, 212, 1.5, now); };
  /** 白石头砌的方坛，t 从下往上砌出几成，f 火 */
  const newAltar = (x, y, k, now, t, f) => { if (t <= 0) return; g.save(); g.beginPath(); g.rect(L, y - 80 * k * t, R - L, 80 * k * t + 14); g.clip(); stoneAltar(x, y, k, now, { fire: 0, smoke: 0 }); g.restore(); if (f > 0) S.fire(x, y - 44 * k, 1.1 * k * f, now, 1); };
  const farm = (y0, y1, N, h, c, x0 = 20, x1 = 380) => { for (let n = 0; n < N; n++) { const [a, b] = sp(n, 5), x = lerp(x0, x1, a), y = lerp(y0, y1, b), q = h(x, n); if (q <= 0.4) continue; seg(x, y, x + 1.4, y - q, c, 0.95, 1.4); if (q > 10) { ell(x + 1.4, y - q, 1.6, 3.2); fill(`rgba(${GRAIN},1)`); } } };
  /** 从前的事：分开的水，人从中间走出来；中间底在 (x, y) */
  const parted = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { shape([[e * 74, -44], [e * 44, -72, e * 20, -58], [e * 10, -30, e * 22, 0], [e * 74, 0]]); g.closePath(); fill('rgba(39,80,127,0.9)'); for (let q = 0; q < 5; q++) { path([0, 1, 2, 3, 4, 5].map((u) => [e * (19 + u * 11), -55 + q * 12 + u * 2.2 - Math.sin(u * 0.6) * 8 + Math.sin(u * 1.6 + now * 2 + q) * 1.6])); ink('214,232,255', q ? 0.5 : 1, q ? 1 : 2); } } for (let n = 0; n < 9; n++) folk(-6 + (n % 3) * 6, -50 + n * 6, 2.6 / k); });
  const MEN = '214,196,180';
  return {
    hide({ now, s }) {
      sky(0.7); shape([[L, 132], [-120, 60], [-40, 86], [40, 34], [120, 62], [196, 24], [280, 66], [350, 40], [440, 90], [520, 56], [R, 120], [R, 236], [L, 236]]); g.closePath(); fill('#2b3450'); ink(STONE, 1, 1.5); for (let n = 0; n < 12; n++) { const x = -90 + n * 46; path([[x, 98 + (n % 3) * 16], [x + 9, 134], [x - 4, 170], [x + 6, 206]]); ink(STONE, 0.28, 1.1); } ground(232); [[52, 138, 0.8], [132, 172, 1.05], [214, 118, 0.75], [262, 188, 1.1], [342, 146, 0.85], [-60, 170, 1], [440, 176, 1]].forEach(([x, y, k], m) => { cave(x, y, k, ramp(s, 1 + m * 0.5, 3.4 + m * 0.5)); for (let n = 0; n < 4; n++) { const u = ramp(s, 0.4 + m * 0.5 + n * 0.25, 3 + m * 0.5 + n * 0.25); folk(lerp(120 + m * 34 + n * 9, x + [-10, -2, 7, 0][n] * k, u), lerp(262 + n * 3, y - [5, 14, 6, 4][n] * k, u), lerp(4.6, 3, u)); } }); haze(400, 250, 120, 40, 1.4 * ramp(s, 3, 6), FOE); for (let n = 0; n < 8; n++) { const u = ramp(s, 4 + n * 0.2, 6.4 + n * 0.2); foe(lerp(470, 296 + n * 17, u), 254 + (n % 3) * 8, 4.4, u); }
    },
    locusts({ now, s }) {
      // 地里刚出苗；远处黑压压一片，越来越近，是骆驼和人
      day(0.2); plain(138); farm(196, 268, 150, () => 6 * ramp(s, 0, 1), LEAF); const t = ramp(s, 1.2, 7.2); for (let n = 0; n < 90; n++) { const [a, b] = sp(n), u = (now * 0.12 + a) % 1; ell(L + u * (R - L), 60 + b * 80 + Math.sin(now * 3 + n) * 3, 1.5, 0.9); fill(`rgba(${FOE},${0.75 * t})`); } for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) { const w = RND[n + r * 9] * 0.8, u = ramp(s, 1 + r * 0.6 + w, 3.4 + r * 0.7 + w); if (u <= 0) continue; const k = 0.26 + r * 0.14, x = lerp(560, -60 + n * (50 + r * 14) + RND[n + r * 20] * 18, u), y = 150 + r * 24 + r * r * 1.4; camel(x, y, k, -1, now + n, u < 1 ? 1 : 0.15); foe(x - 2, y - 74 * k, 2.4 + r * 0.6); }
    },
    bare({ now, s }) {
      const t = ramp(s, 0.2, 4.6), k = ramp(s, 4.4, 7); sky(0.6); above(200, k * 0.7, now); land(140); ground(168, '#2e3036'); house(70, 206, 0.8, now, { lit: 1 - t, stair: 1 }); house(330, 208, 0.8, now, { lit: 1 - t, stair: -1 }); farm(214, 268, 150, (x) => (x < 400 - t * 420 ? 14 : 2.2), GRAIN, 14, 386); const fx = 400 - t * 460; for (let n = 0; n < 9; n++) camel(fx + 30 + n * 34, 226 + (n % 3) * 20, 0.62, -1, now + n, t < 1 ? 1 : 0); const go = ramp(s, 1, 4.6); sheep(lerp(120, -90, go), 236, 0.72, now * 6); S.ox(lerp(200, -140, go), 262, 0.62, now * 5); S.donkey(lerp(290, -100, go), 246, 0.66, -1, now, 1); for (let n = 0; n < 9; n++) { const x = 130 + n * 17, y = 212 + (n % 3) * 9; folk(x, y, 4.2, 0.95); const u = (now * 0.24 + n / 9) % 1; ell(x + Math.sin(u * 7 + n) * 5, y - 8 - u * 170, 2, 2); fill(`rgba(${LAMP},${k * Math.sin(Math.PI * u)})`); }
    },
    prophet({ now, s }) {
      // 他一边说，上面一边亮出从前的事：分开的水、走出来的人、给他们的地
      sky(0.8); land(150); ground(176); const t = ramp(s, 0.2, 2), P = '236,214,250'; one(lerp(20, 120, t), 232, P, 10, 1, now); prints((q) => [lerp(-20, lerp(20, 120, t), q), 248], 1, PALE, 0.9, 0.12); say(130, 226, -0.15, now, P, ramp(s, 1.8, 2.6), 44, 14); for (let n = 0; n < 16; n++) { const [a, b] = sp(n), w = ramp(s, 6.4, 7.8); folk(210 + a * 150 + w * 16, 216 + b * 46, 4.2, 1 - w * 0.35); }
      const v = (m) => ramp(s, 2 + m * 1.3, 3.2 + m * 1.3); fade(v(0), () => { parted(70, 112, 0.82, now); }); fade(v(1), () => { road(curve([128, 104], [170, 120], [190, 60], [232, 80]), 6, 6, 1); for (let n = 0; n < 8; n++) folk(136 + n * 12, 98 - Math.sin(n * 0.8) * 11, 2.8); haze(236, 70, 40, 30, 1); }); fade(v(2), () => { knoll(320, 66, 76, 110, { terr: 3 }); for (const [x, y] of [[300, 84], [340, 86]]) olive(x, y + 16, 0.42, now); house(320, 108, 0.34, now, { lit: 1 }); });
    },
    press({ now, s, p, B }) {
      const k = p.ask, first = !B.p.ask; ophrah(now); const a = first ? ramp(s, 0.2, 2.2) : 1; haze(112, 178, 80, 70, 1 * a); angel(lerp(-10, 122, a), lerp(130, 190, a), now, 0.9, 1); press(280, 226, 0.92, {}); for (let n = 0; n < 9; n++) at(238 + (n % 5) * 15, 226 + (n % 2) * 6, 1.2 + (n % 3) * 0.12, () => { seg(0, 0, 0, -24, GRAIN, 1, 1.4); for (let m = 0; m < 4; m++) { ell(m % 2 ? 1.7 : -1.7, -24 + m * 3, 1.5, 2.6); fill(`rgb(${GRAIN})`); } }); const beat = first ? Math.abs(Math.sin(s * 2.6)) : 0, y = 204; at(302, y + 2, -0.5 + beat * 0.9 - 0.3, () => { seg(0, 0, -44, 0, WOOD, 1, 4.6); seg(0, 0, -44, 0, '236,190,130', 0.8, 1.2); }); if (first) for (let n = 0; n < 10; n++) { const u = (s * 0.83 + n / 10) % 1; ell(264 + (RND[n] - 0.5) * 46 * u, 216 - Math.sin(u * Math.PI) * 24, 1.8, 2.4); fill(`rgba(${GRAIN},${1 - u})`); } one(312, y - lerp(0, 6, k), GID, 10, 1, now);
      if (first) { for (let n = 0; n < 5; n++) { const u = (s / 7.4) * 1.1 - n * 0.05; camel(lerp(130, 460, u), 116 - Math.sin(cl(u) * 3) * 6, 0.24, 1, now + n, 1); } say(140, 184, 0.05, now, GOLD, ramp(s, 5, 6.2), 70, 16); } else { say(300, 194, Math.PI - 0.05, now, GID, k * ramp(s, 0.6, 1.6), 70, 16); const v = (n) => ramp(s, 0.8 + n, 2 + n) * (1 - ramp(s, 5 + n * 0.5, 6.8 + n * 0.5) * 0.35); fade(v(0), () => { haze(226, 60, 80, 50, 0.7); parted(226, 96, 0.8, now); }); fade(v(1), () => { haze(336, 70, 70, 50, 0.7); knoll(336, 34, 58, 104, { terr: 0 }); S.fire(336, 38, 0.8, now, 1); for (let n = 0; n < 8; n++) folk(304 + n * 9, 100 + (n % 2) * 4, 2.6); }); } // 从前的奇事，一件件亮起来又暗下去
    },
    least({ now, s }) {
      day(0.35); land(144); const C = [[36, 90, 1.05], [140, 74, 1.25], [250, 80, 1.2], [356, 116, 0.6]]; C.forEach(([x, y]) => knoll(x, y, 96, 196, { terr: 4 })); ground(196); C.forEach(([x, y, k], m) => { if (m < 3) S.village(x, y + 26, 0.32 * k, 0.9, now, m * 0.2); else house(x, y + 40, 0.36, now, { lit: 1 }); }); const f = ramp(s, 0.6, 2.6), t = ramp(s, 3, 6.4); [[250, 11], [284, 9.5], [316, 8]].forEach(([x, r]) => one(x, 236, JOASH, r, f, now)); one(348, 242, GID, lerp(4.4, 10, t), 1, now); haze(348, 210, lerp(20, 96, t), lerp(20, 80, t), 1.4 * t); angel(120, 214, now, 1, 0.7); for (let n = 0; n < 18; n++) { const u = (now * 0.35 + n / 18) % 1; ell(lerp(136, 340, u), lerp(212, 238, u) - Math.sin(u * Math.PI) * 54, 2, 2); fill(`rgba(255,232,176,${t * Math.sin(Math.PI * u)})`); } rings(348, 242, ramp(s, 5.6, 7), GID, 2, 15, now); // 最小的一点光，被金光围住
    },
    rock({ now, s, B }) {
      ophrah(now); const second = B.p.fire > 0, a = second ? 1 : ramp(s, 0.4, 3.4), pour = second ? 0 : ramp(s, 4, 5) * (1 - ramp(s, 6.2, 7)), up = second ? ramp(s, 1.8, 3) : 0, eat = second ? ramp(s, 2.8, 5) : 0, go = second ? ramp(s, 4.8, 7) : 0; shape([[186, 250], [180, 226, 200, 214], [240, 204, 290, 212], [318, 222, 312, 250]]); g.closePath(); fill('#46506c'); ink(STONE, 1, 1.6); for (const [x, y] of [[206, 236], [254, 228], [290, 240]]) seg(x, y, x + 20, y + 5, STONE, 0.4, 1); // 一块平顶的岩石
      const gx = second ? 336 : lerp(420, 330, a); fade(1 - eat, () => { const x = second ? 250 : lerp(gx - 26, 250, ramp(s, 2.6, 4)), y = second ? 212 : lerp(238, 212, ramp(s, 2.6, 4)); for (let n = 0; n < 3; n++) { ell(x + 16 + n * 8, y - 2 - n * 4, 11, 4); fill('#b98a52'); ink(GRAIN, 1, 1.2); } shape([[x - 32, y], [x - 34, y - 13, x - 20, y - 15], [x - 6, y - 17, x, y - 10], [x + 4, y - 4, x + 1, y]]); g.closePath(); fill('#8a5240'); ink('255,206,176', 1, 1.3); seg(x - 26, y - 10, x - 8, y - 9, '255,206,176', 0.6, 1); }); if (pour > 0) { jar(292, 180, 24); shape([[284, 172], [270, 178, 262, 208]]); ink('224,196,150', pour, 3.4); } else jar(gx + 26, 262, 26); one(gx, 232, GID, 9.5, 1, now);
      if (up > 0) { S.fire(250, 212, 1.7 * up * (1 - go * 0.45), now, 1); haze(250, 180, 110, 90, 1.6 * up); } if (go < 1) fade(1 - go, () => { angel(132, 184 - go * 90, now, 1, 1); const q = second ? ramp(s, 0.4, 1.8) : 0; seg(150, 206, lerp(158, 222, q), lerp(160, 208, q), '255,240,206', 1, 3); }); if (go > 0) for (let n = 0; n < 12; n++) { ell(132 + (RND[n] - 0.5) * 60, 180 - go * 80 - RND[n + 20] * 60, 1.8, 1.8); fill(`rgba(255,232,176,${Math.sin(go * Math.PI)})`); }
    },
    peace({ now, s }) {
      day(0.5); land(140); knoll(330, 96, 190, 176, { terr: 4 }); ground(166); oak(66, 212, 1.4, now); const f = ramp(s, 0.2, 1.8), t = ramp(s, 2, 5.4), k = ramp(s, 5, 7); above(210, f, now); [[-44, 0], [-15, 0], [15, 0], [44, 0], [-32, -20], [0, -20], [32, -20], [-44, -40], [-15, -40], [15, -40], [44, -40], [-26, -58], [4, -58], [32, -58]].forEach(([x, y], n) => { const u = ramp(t, n * 0.06, n * 0.06 + 0.2); if (u <= 0) return; const px = lerp(330 + (n % 4) * 14, 220 + x, u), py = lerp(262, 244 + y, u) - Math.sin(u * Math.PI) * 26; shape([[px - 15, py], [px - 17, py - 12, px - 9, py - 19], [px + 4, py - 22, px + 13, py - 17], [px + 18, py - 8, px + 14, py]]); g.closePath(); fill(n % 2 ? '#4a5474' : '#525d80'); ink(STONE, 1, 1.3); }); one(lerp(330, 312, t) + (1 - f) * Math.sin(now * 18) * 2, 242, GID, 9.5, 1, now); rings(312, 242, k * 0.8, GID, 2, 15, now); haze(220, 190, 110, 70, 1.3 * k); for (let n = 0; n < 5; n++) one(120 + n * 12, 250 + (n % 2) * 8, LAMP, 4, k * 0.9, now);
    },
    told({ now, s }) {
      // 上帝说的话：把这一座拆掉，另外筑一座
      sky(1); land(150); knoll(120, 128, 150, 214, { terr: 4 }); knoll(310, 110, 150, 214, { terr: 6 }); ground(214); const c = ramp(s, 1.6, 4); fade(1 - c * 0.45, () => baal(110, 134, 0.62, now, { fire: 0.7 * (1 - c), fall: c })); fade(1 - c * 0.45, () => asherah(158, 134, 0.66, { fall: c })); haze(130, 110, 80, 50, 1.2 * c * (1 - ramp(s, 4, 6))); one(212, 240, GID, 9.5, 1, now); haze(212, 200, 80, 90, 1.2 * ramp(s, 0, 1.4)); for (let n = 0; n < 14; n++) { const u = (now * 0.3 + n / 14) % 1; ell(212 + Math.sin(u * 6 + n) * 7, lerp(20, 230, u), 1.9, 1.9); fill(`rgba(255,232,176,${Math.sin(Math.PI * u)})`); } const k = ramp(s, 4, 6.6); fade(0.6, () => newAltar(310, 112, 0.72, now, k, 0)); haze(310, 84, 60, 40, 1.2 * k);
    },
    night({ now, s }) {
      sky(1.3); moon(200, 20, 0.9, 0); land(150); knoll(120, 128, 150, 214, { terr: 4 }); knoll(310, 110, 150, 214, { terr: 6 }); ground(214); const f = ramp(s, 1.6, 3.4), k = ramp(s, 4, 6.6), b = ramp(s, 6.4, 8), W = ramp(s, 3.8, 5.6); baal(110, 134, 0.62, now, { fire: 1 - ramp(s, 0.8, 1.8), fall: f }); if (W <= 0) asherah(158, 134, 0.66, { fall: ramp(s, 2.4, 3.6) }); else at(lerp(200, 336, W), lerp(134, 118, W), -Math.PI / 2, () => seg(0, 0, 0, -56, WOOD, 1 - b * 0.4, 5)); newAltar(310, 112, 0.72, now, k, b); const O = ramp(s, 3.6, 6); if (s < 6.8) fade(1 - ramp(s, 6.2, 6.8), () => S.ox(lerp(150, 262, O), lerp(206, 138, O), 0.5, now * 5 * (s < 6 ? 1 : 0))); haze(310, 70, 90, 60, 1.4 * b); for (let n = 0; n < 11; n++) { const u = ramp(s, 3.4 + n * 0.12, 5 + n * 0.12), v = ramp(s, 0, 1.4 + n / 11), x0 = lerp(20, 70 + (n % 6) * 18, v), y0 = lerp(236, 146 + Math.floor(n / 6) * 9, v); one(lerp(x0, 262 + (n % 6) * 18, u), lerp(y0, 124 + Math.floor(n / 6) * 9, u), n ? LAMP : GID, n ? 4 : 8, 1, now); }
    },
    morning({ now, s, B }) {
      const first = !B.p.say; day(first ? 0.2 + 0.5 * ramp(s, 0, 3) : 0.7); land(150); knoll(90, 118, 170, 206, { terr: 5 }); knoll(350, 88, 120, 206, { terr: 5 }); ground(206); baal(76, 128, 0.72, now, { fire: 0, fall: 1 }); newAltar(350, 92, 0.5, now, 1, 0.35); house(310, 236, 1.05, now, { lit: 1, stair: 1 }); const t = first ? ramp(s, 0.4, 3) : 1, m = first ? ramp(s, 3.4, 6.6) : 1, off = first ? 0 : ramp(s, 5, 7.4); for (let n = 0; n < 22; n++) { const [a, b] = sp(n); one(lerp(lerp(-120 + a * 90, 30 + a * 110, t), 150 + a * 92, m) - off * 110, lerp(lerp(230 + b * 20, 146 + b * 20, t), 240 + b * 32, m), MEN, 4.4, 1, now); } one(300, 246, JOASH, 10, 1, now); one(352, 246, GID, 8, 1, now); if (first) say(230, 238, 0, now, MEN, ramp(s, 6, 7), 40, 20); else { say(288, 240, Math.PI, now, JOASH, ramp(s, 0.4, 1.4) * (1 - off * 0.5), 60, 18); const q = ramp(s, 2.6, 4.4); for (let n = 0; n < 4; n++) { const u = (now * 0.2 + n / 4) % 1; ell(70 + n * 6, 112 - u * 44, 4 + u * 7, 3 + u * 5); fill(`rgba(150,140,160,${0.6 * (1 - u) * q})`); } } // 巴力的坛那边只有一点灰烟，没有谁出来
    },
    jezreel({ now, s }) {
      sky(0.7); S.far(128, 0.7); ground(142, '#2b3340'); knoll(-10, 84, 130, 164, { terr: 3 }); shape([[326, 142], [350, 160, 336, 176], [330, 196, 392, 220], [430, 250, 400, 320], [470, 320], [490, 240, 440, 212], [366, 186, 366, 172], [372, 156, 340, 142]]); g.closePath(); fill('#27507f'); ink('196,226,255', 0.9, 1.3); midCamp(now, ramp(s, 1.4, 6.6), { y: 186 }); for (let n = 0; n < 26; n++) { const [a, b] = sp(n), u = ramp(s, 0.2 + a * 3, 2.6 + a * 3), x = lerp(520, 30 + a * 340, u), y = 178 + b * 74, c = n % 3 === 0 && u < 1; if (c) camel(x, y, 0.42, -1, now + n, 1); foe(x, y - (c ? 30 : 0), 3.6); } haze(200, 210, 220, 60, 0.9 * ramp(s, 3, 7), FOE);
    },
    clothed({ now, s }) {
      // 金光像一件衣服，从四周拢过来，把他整个裹住
      day(0.2); land(144); knoll(200, 118, 210, 220, { terr: 5 }); ground(220); const t = ramp(s, 0.2, 2.6), b = ramp(s, 2.8, 3.8) * (1 - ramp(s, 6.4, 7.6) * 0.5); haze(200, 104, lerp(190, 120, t), lerp(130, 92, t), 1.7 * t); haze(200, 104, 58, 52, 1.2 * t); for (let n = 0; n < 34; n++) { const q = (now * 0.16 + n * 0.618) % 1, w = sp(n)[0] * 6.283 + q * 1.1, r = lerp(104, 33, q); ell(200 + Math.cos(w) * r, 104 + Math.sin(w) * r * 0.8, 1.5 + q * 1.1, 1.5 + q * 1.1); fill(`rgba(255,226,158,${t * Math.sin(Math.PI * (0.08 + 0.84 * q))})`); } one(200, 104, GID, lerp(8, 12, t), 1, now); ell(200, 104, 22, 22); ink('255,232,176', t, 2.4); ell(200, 104, 29, 28); ink('255,232,176', 0.5 * t, 1.4); ramhorn(214, 96, 1.05, 0.1, now, 0); say(292, 66, -1.1, now, '255,226,158', b, 44, 10); for (let n = 0; n < 64; n++) { const [a, c] = sp(n), e = n % 2 ? 1 : -1, w = Math.floor(n / 13), u = ramp(s, 3.4 + w * 0.6, 5.4 + w * 0.6), x = 200 + e * lerp(280 + a * 60, 20 + a * 160, u); folk(x, lerp(210 + c * 60, 228 + c * 42, u), 4.2, u); if (n % 7 === 0) spear(x + 5, 238 + c * 42, 25, u, 0, PALE); }
    },
    wool({ now, s, B }) {
      const w = B.p.wet > 0, dawn = w ? ramp(s, 2.6, 4.6) : 0, wet = w ? ramp(s, 0.4, 2.8) * (1 - ramp(s, 5, 7.4) * 0.7) : 0, wr = w ? ramp(s, 4.6, 5.6) : 0; sky(1.2 - dawn); if (dawn < 1) fade(1 - dawn, () => moon(330, 30, 0.9, 0)); if (dawn > 0.02) day(0.55 * dawn); land(140); ground(166, '#33363c'); floor(200, 236, 1.95, { heap: 0, tools: 0 }); const t = w ? 1 : ramp(s, 0.6, 3); // 只有羊毛湿：四周的地一滴也没有
      if (w && s < 4.8) for (let n = 0; n < 22; n++) { const u = (now * 0.32 + n / 22) % 1; ell(200 + (RND[n] - 0.5) * 110, lerp(60, 226, u), 1.6, 2.4); fill(`rgba(214,238,255,${0.95 * (1 - ramp(s, 2.4, 3.6)) * Math.sin(Math.PI * u)})`); } at(200, lerp(170, 238, t) - wr * 46, 0, () => { g.scale(1 - wr * 0.62, 1 + wr * 0.42); g.rotate(wr * 0.12); fleece(0, 0, 1.12, wet, now); }); if (wr > 0) { bowl(200, 268, 1.9, 0); const f = ramp(s, 5.2, 7.8), dr = ramp(s, 5, 5.6) * (1 - ramp(s, 7.8, 8.4)); for (let n = 0; n < 12; n++) { const u = (now * 1.1 + n / 12) % 1; ell(190 + (n % 4) * 7, lerp(208, 252, u), 1.8, 3); fill(`rgba(200,232,255,${dr})`); } ell(200, 253, 25 * f, 5.6 * f); fill('rgba(170,214,255,0.95)'); ink('240,250,255', f, 1.2); } one(w ? lerp(330, 280, ramp(s, 3.4, 4.8)) : lerp(286, 300, t), w ? 216 : lerp(196, 224, t), GID, 9.5, 1, now); if (!w) { haze(200, 40, 130, 70, 1 * ramp(s, 3, 5)); say(300, 218, -Math.PI / 2, now, GID, ramp(s, 3.4, 4.6), 60, 14); }
    },
    again({ now, s }) {
      sky(1); moon(90, 24, 0.9, 0); land(140); ground(166, '#33363c'); floor(200, 236, 1.95, { heap: 0, tools: 0 }); const t = ramp(s, 0.4, 2.2), k = ramp(s, 3, 6.6); above(200, 0.35 + 0.35 * ramp(s, 2, 3.4), now); fleece(200, 238, 1.12, 0.6, now); const x = lerp(330, 306, t); one(x, 232, GID, lerp(9.5, 7.5, t), 1, now); say(x, 226, -Math.PI / 2 - 0.3, now, GID, t, 90, 14); fade(k, () => { haze(204, 84, 130, 60, 0.8); ell(204, 92, 104, 34); fill('rgba(110,90,60,0.55)'); fleece(204, 88, 0.62, 0, now); for (let n = 0; n < 90; n++) { const r = Math.sqrt((n + 0.5) / 90), a = n * 2.39996; if (r < 0.5) continue; ell(204 + Math.cos(a) * r * 102, 92 + Math.sin(a) * r * 33, 1.8, 1.8); fill(`rgba(190,226,255,${0.7 + 0.3 * Math.sin(now * 2 + n)})`); } }); // 反过来求：里面干，外面湿
    },
    dry({ now, s }) {
      const d = ramp(s, 4.6, 7), k = ramp(s, 5.8, 7.8), t = ramp(s, 0.4, 4.6); sky(1.2 - d); if (d > 0.02) day(0.55 * d); land(140); ground(166, '#2c3a44'); floor(200, 236, 1.95, { heap: 0, tools: 0 }); dew(200, 236, 330, 62, 330, t, now, 1.12); for (let n = 0; n < 30; n++) { const u = (now * 0.32 + n / 30) % 1, x = L + RND[n] * (R - L); if (Math.abs(x - 200) > 84) { ell(x, lerp(60, 226, u), 1.6, 2.4); fill(`rgba(214,238,255,${0.9 * t * (1 - d) * Math.sin(Math.PI * u)})`); } } fleece(200, 236, 1.12, 0, now); one(lerp(372, 292, k), lerp(212, 224, k), GID, 9.5, 1, now); haze(200, 200, 110, 60, 0.9 * k, '255,244,220');
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
