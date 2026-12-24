// 《历代志上》第 17 章故事版的画面：不是大卫给上帝盖房子，是上帝给大卫立一个家。
// 光照《撒母耳记下》第 7 章：大卫 = 金加窄金额带，拿单 = 淡黄加一圈细环，后代 = 淡金，扫罗 = 紫，以色列人 = 蓝白，敌人 = 红，埃及人 = 橙红。
// 上帝不画样子，只有从上面来的金光。「房子」这个词的两个意思，用同一座房子变成一代一代的光来画。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, FOE, SAUL, STONE, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const HEIR = '255,220,160', JUDGE = ['150,196,255', '250,196,140', '176,226,150', '206,180,246', '250,176,200'];
const RND = (() => { const r = seeded(11017); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '却在帐篷的幔子底下', set: 'two', dur: 7.5, p: {} },
  { at: '拿单对他说', set: 'plan', dur: 7.5, p: {} },
  { at: '就在那一夜', set: 'night', dur: 7.5, p: {} },
  { at: '只是从这个帐篷到那个帐篷', set: 'tents', dur: 8, p: {} },
  { at: '以色列的哪一位士师', set: 'judges', dur: 7.5, p: {} },
  { at: '从跟着羊群的地方把你带来', set: 'pasture', dur: 8, p: {} },
  { at: '我都与你同在', set: 'with', dur: 7.5, p: {} },
  { at: '栽种他们', set: 'planted', dur: 8, p: {} },
  { at: '耶和华要为你建造一座房子', set: 'turned', dur: 8, p: {} },
  { at: '等大卫的日子满了', set: 'after', dur: 7.5, p: {} },
  { at: '我要把他的王座坚立到永远', set: 'throne', dur: 8, p: {} },
  { at: '我要作他的父亲', set: 'father', dur: 7.5, p: {} },
  { at: '拿单就照这一切话', set: 'told', dur: 7, p: {} },
  { at: '坐在耶和华面前', set: 'sat', dur: 8, p: {} },
  { at: '一直说到久远的将来', set: 'far', dur: 7.5, p: {} },
  { at: '没有谁像你', set: 'none', dur: 7.5, p: {} },
  { at: '把他们从埃及赎出来', set: 'egypt', dur: 8, p: {} },
  { at: '永远作他的子民', set: 'people', dur: 7.5, p: {} },
  { at: '照他所说的去做', set: 'stand', dur: 7.5, p: {} },
  { at: '才有胆量', set: 'courage', dur: 7.5, p: {} },
  { at: '它就永远蒙福', set: 'blessed', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky } = K;
  const S = chron(K), { above, arkTent, booth, box, courses, curve, dav, day, dots, fade, folks, gone, haze, house, land, mat, mount, one, prints, pts, quad, road, saul, shape, stones, vision, who, words, zion } = S;
  const nat = (x, y, r, now, a = 1) => S.nathan(x, y, r, now, a);
  /** 王座：石台阶上一把宽椅，方直的靠背 */
  const seat = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) box(-46 + n * 8, -7 - n * 7, 92 - n * 16, 7, '#565e78', STONE, 1, 1.1); box(-20, -66, 40, 45, '#6a4a2e', '255,222,150', 1, 1.6); box(-14, -60, 28, 32, '#8a6236', '255,222,150', 0.7, 1); box(-24, -34, 48, 13, '#7a5634', '255,222,150', 1, 1.4); }));
  return {
    two({ now, s }) {
      const t = ramp(s, 1, 5); sky(1); land(170); S.cedarHouse(108, 214, 1.25, now, { lit: 1 }); arkTent(312, 214, 0.86, now, { glow: 0.9 }); dav(lerp(108, 168, ramp(s, 0, 2)), 236, 13, now, { crown: 1 }); nat(84, 246, 10, now); dots((q) => [lerp(184, 296, q), 232 - Math.sin(Math.PI * q) * 20], t, GOLD, 12, 2);
    },
    plan({ now, s }) {
      // 他心里想的那座房子，一层一层浮出来，还只是影子
      const t = ramp(s, 0, 4.4); sky(1); land(196); dav(86, 230, 14, now, { crown: 1 }); nat(136, 234, 11, now); for (let n = 1; n < 6; n++) { ell(lerp(92, 170, n / 6), lerp(210, 160, n / 6), 1.8 + n * 0.5, 1.8 + n * 0.5); fill(`rgba(255,226,158,${0.8 * t})`); } vision(264, 104, 116, 82, Math.min(1, t * 2), () => { g.fillStyle = '#1b2443'; g.fillRect(140, 10, 250, 190); g.save(); g.beginPath(); g.rect(140, 176 - 162 * t, 250, 170); g.clip(); fade(0.75, () => S.cedarHouse(264, 164, 1.05, now, { lit: 0.6 })); g.restore(); });
    },
    night({ now, s }) {
      const t = ramp(s, 1, 4), k = ramp(s, 4, 6.8); sky(1); K.moon(60, 34, 0.8, 0); land(172); house(210, 236, 1.7, now, { lit: 0.35 }); above(210, 0.9 * t, now); for (let n = 0; n < 24; n++) { const q = (now * 0.35 + n / 24) % 1; ell(210 + (RND[n] - 0.5) * 60 * (1 - q * 0.6), lerp(-10, 210, q), 2, 2); fill(`rgba(255,236,186,${t * Math.sin(Math.PI * q)})`); } nat(210, 222, 13, now); fade(0.6 * (1 - k), () => S.cedarHouse(356, 188, 0.62, now, { lit: 0.2 })); dav(40, 230, 9, now, { crown: 1, a: 0.6 });
    },
    tents({ now, s }) {
      const t = s / 8, i = Math.min(3, Math.floor(t * 4)), f = t * 4 - i; day(0.4 * Math.max(0, Math.sin(t * Math.PI * 3))); sky(0.8); land(138); K.hills(138, L, R, 0.7); const X = [62, 148, 238, 322], Y = [196, 226, 200, 230]; for (let n = 0; n < 3; n++) prints(curve([X[n] + 14, Y[n] + 8], [X[n] + 34, Y[n] + 26], [X[n + 1] - 34, Y[n + 1] + 22], [X[n + 1] - 14, Y[n + 1] + 8]), n < i ? 1 : n === i ? ramp(f, 0.5, 1) : 0, LAMP, 1, 0.12); X.forEach((x, n) => { if (n === i) arkTent(x, Y[n], 0.72, now, { a: n === 0 ? 1 - ramp(f, 0.85, 1) * 0.6 : ramp(f, 0, 0.3), glow: 1.1 }); else if (n < i) fade(0.4, () => { for (const e of [-1, 1]) seg(x + e * 38, Y[n], x + e * 38, Y[n] - 8, WOOD, 1, 2); ell(x, Y[n], 42, 8); ink(EARTH, 0.8, 1.2); }); }); folks(pts(16, X[i], Y[i] + 26, 60, 9, 4), now, { r: 4.8 });
    },
    judges({ now, s }) {
      const t = ramp(s, 0.2, 6.4); sky(1); land(178); K.hills(178, L, R, 0.7); JUDGE.forEach((c, n) => { const x = 40 + n * 80, a = ramp(t, n * 0.17, n * 0.17 + 0.2); booth(x, 212, 0.86, 0.3 + 0.7 * a); who(x, 236, 11, now, c, 0.3 + 0.7 * a); for (let m = 0; m < 4; m++) S.sheep(x - 22 + m * 15, 262 - (m % 2) * 6, 0.32, now, 1); }); above(lerp(20, 380, t), 0.7, now);
    },
    pasture({ now, s }) {
      const t = ramp(s, 1.4, 6.6); day(0.6 * (1 - t)); sky(0.3 + 0.7 * t); land(150); K.hills(150, L, R, 0.9); for (let n = 0; n < 90; n++) { const x = L + RND[n] * 560, y = 160 + RND[n + 90] * 104; seg(x, y, x + 2, y - 6, '150,206,140', 0.7, 1.1); } for (let n = 0; n < 9; n++) S.sheep(20 + (n % 5) * 30 + RND[n] * 10, 206 + ((n / 5) | 0) * 28 + RND[n + 9] * 8, 0.66, now, 1); zion(330, 170, 0.52, now, { lit: 0.4 + 0.6 * t, wall: 1, house: 1 }); const P = curve([160, 240], [220, 266], [280, 240], [330, 194]); road(P, 26, 10, 0.6); const [x, y] = P(t); haze(x, y, 60, 50, 0.7); dav(x, y - 6, lerp(9, 14, t), now, { crown: t > 0.96 ? 1 : 0 }); above(lerp(150, 330, t), 0.7, now);
    },
    with({ now, s }) {
      const t = ramp(s, 0, 7), P = curve([-10, 250], [120, 200], [240, 262], [400, 206]), [x, y] = P(t * 0.88 + 0.04); sky(1); land(140); K.hills(140, L, R, 0.7); road(P, 30, 30, 0.55); prints(P, t * 0.88, GOLD, 1.1, 0.045); above(x, 1, now); for (let n = 0; n < 40; n++) { const u = 40 + RND[n] * 350, v = P(cl((u + 10) / 410))[1] + (n % 2 ? 1 : -1) * (24 + RND[n + 40] * 20), q = ramp(x, u - 60, u - 14); if (q < 1) one(u + q * 18, v, FOE, 5.2, 1 - q, now); if (q > 0) gone(u + q * 18, v, 5.2, FOE, q * 0.7); } dav(x, y - 4, 14, now, { crown: 1 });
    },
    planted({ now, s }) {
      const t = ramp(s, 0.4, 6.4); sky(1); above(200, 0.7 * t, now); land(146); mount(40, 92, 120, 156, '#26304e', PALE); mount(360, 96, 120, 156, '#26304e', PALE); for (let r = 0; r < 3; r++) { const y = 186 + r * 32; for (const d of [-7, 7]) { shape([[L, y + 6 + d * 0.4], [0, y + 3 + d * 0.4, 200, y + 6 + d * 0.4], [400, y + 9 + d * 0.4, R, y + 6 + d * 0.4]]); ink(EARTH, 0.5, 1); } for (let n = 0; n < 9; n++) { const x = 24 + n * 44 + (r % 2) * 20 + (RND[n + r * 9] - 0.5) * 16, a = ramp(t, r * 0.12 + n * 0.04, r * 0.12 + n * 0.04 + 0.35), h = (26 + RND[n * 3 + r] * 14) * a; seg(x, y + 6, x, y + 6 - h, '150,206,140', 1, 2); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) if (a > m * 0.22) { ell(x + e * 6, y - h * (0.3 + m * 0.2), 5.4 * a, 2.6 * a, e * -0.5); fill('#3f7a55'); ink('176,230,170', 0.9, 0.9); } one(x, y + 4 - h, LAMP, lerp(3.4, 5.6, a), 1, now); } }
    },
    turned({ now, s }) {
      // 房子的一格格灯，变成一代又一代的光
      const t = ramp(s, 2, 6.8); sky(1); land(176); above(200, 0.4 + 0.6 * t, now); fade(1 - ramp(t, 0.1, 0.8) * 0.86, () => S.cedarHouse(130, 214, 1.4, now, { lit: 1 })); dav(130, 238, 14, now, { crown: 1 }); for (let n = 0; n < 16; n++) { const q = cl(t * 1.5 - n * 0.03), a = n / 15, x1 = 166 + a * 280, y1 = 236 - Math.sin(a * 5) * 12 - a * 90, x0 = 90 + (n % 4) * 27, y0 = 200 - ((n / 4) | 0) * 24, r = lerp(9.5, 3, a); if (q <= 0) continue; haze(lerp(x0, x1, q), lerp(y0, y1, q), r * 4, r * 3.4, 0.6); one(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * 24, HEIR, r, 1, now); }
    },
    after({ now, s }) {
      const t = ramp(s, 0.8, 3), k = ramp(s, 3, 6.4); sky(1); land(170); S.rock([[-60, 280], [-40, 190], [20, 170], [90, 176], [130, 210], [146, 280]], { n: 16 }); shape([[14, 264], [16, 226, 40, 214], [66, 200, 94, 218], [114, 234, 116, 264]]); g.closePath(); fill('#0c1226'); ink(EARTH, 1, 1.6); ell(64, 256, 34, 5); fill('#2c3252'); one(64, 240, GOLD, 12, 1 - t, now); if (t > 0) gone(64, 240, 12, GOLD, t); above(276, k, now); pts(8, 276, 252, 78, 9, 5).forEach(([x, y]) => one(x, y, HEIR, 5.4, 0.75, now)); const y = lerp(248, 200, k); who(276, y, lerp(7, 14, k), now, HEIR); fade(ramp(k, 0.7, 1), () => S.crown(276, y - 17, 1.6, 1)); dots((q) => [lerp(84, 264, q), 236 - Math.sin(Math.PI * q) * 40], ramp(s, 2.4, 4), GOLD, 12, 1.8);
    },
    throne({ now, s }) {
      // 他造的那座殿一块石头一块石头起来；王座一直立着，日夜在后面换了又换
      const t = 0.2 + 0.8 * ramp(s, 0, 4.6), u = s / 8, d = Math.max(0, Math.sin(u * Math.PI * 7)); sky(1 - 0.6 * d); day(0.55 * d); land(172); g.save(); g.beginPath(); g.rect(200, 220 - 136 * t, 220, 140); g.clip(); at(318, 218, 0, () => { box(-62, -96, 124, 96, '#4a5470', STONE, 1, 1.4); stones(-60, 60, -2, 9, 10, 3); box(-68, -104, 136, 9, '#7a5634', '255,222,150', 1, 1.3); box(-18, -66, 36, 66, '#e0a85a', '255,232,180', 1, 1.6); for (const e of [-34, 34]) { box(e - 5, -84, 10, 84, '#8a4a2c', '255,186,130', 1, 1.3); box(e - 9, -92, 18, 9, '#a5603a', '255,186,130', 1, 1.1); } }); g.restore(); haze(318, 180, 90, 70, t); seat(112, 246, 1.3); who(112, 186, 13, now, HEIR); S.crown(112, 170, 1.4, 1); haze(112, 200, 80, 70, 1);
    },
    father({ now, s }) {
      const k = ramp(s, 0.6, 4), f = ramp(s, 1, 4.6); sky(1); land(170); above(250, k, now); haze(250, 206, 110 * k + 1, 90 * k + 1, k); who(250, 226, 13, now, HEIR); S.crown(250, 210, 1.4, 1); for (let n = 0; n < 26; n++) { const q = (now * 0.22 + RND[n]) % 1; ell(250 + (RND[n + 30] - 0.5) * 90, lerp(20, 214, q), 1.9, 1.9); fill(`rgba(255,236,186,${k * Math.sin(Math.PI * q)})`); } haze(72, 214, 60, 50, 0.7 * (1 - f), SAUL); saul(72, 228, 11, now, { a: lerp(0.8, 0.22, f) }); for (let n = 0; n < 8; n++) { const q = cl(f * 1.4 - n * 0.05); ell(72 + (RND[n + 60] - 0.5) * 50, lerp(204, 70, q), 2, 2); fill(`rgba(255,226,158,${Math.sin(Math.PI * q)})`); }
    },
    told({ now, s }) {
      const k = ramp(s, 1, 5.6); S.cedarRoom(now, { win: 330, view: () => { day(0.7); haze(332, 134, 60, 40, 1); } }); mat(200, 258, 170); nat(lerp(20, 128, ramp(s, 0, 1.8)), 226, 13, now); dav(270, 226, 14, now, { crown: 1 }); words(144, 218, 254, 222, '255,236,190', now * 1.3, k * (1 - 0.5 * ramp(s, 6, 7)), 20, 34); haze(270, 222, 80, 60, k); S.lamp(200, 250, now, 1, 1.1);
    },
    sat({ now, s }) {
      const t = ramp(s, 0, 3), k = ramp(s, 3, 6.6); sky(1); land(170); above(222, 0.5 + 0.5 * k, now); arkTent(222, 224, 1.35, now, { glow: 1.1 }); const x = lerp(20, 140, t); prints((q) => [lerp(-20, x - 14, q), 258], 1, GOLD, 1, 0.1); mat(140, 266, 34); dav(x, lerp(236, 248, ramp(s, 3, 3.8)), lerp(14, 10, k), now, { crown: 1 }); vision(56, 96, 62, 48, k, () => { g.fillStyle = '#1b2443'; g.fillRect(-20, 40, 160, 110); g.fillStyle = '#2f4436'; g.fillRect(-20, 112, 160, 40); one(40, 110, GOLD, 5, 1, now); for (let n = 0; n < 4; n++) S.sheep(60 + n * 14, 122 + (n % 2) * 6, 0.34, now, 1); });
    },
    far({ now, s }) {
      const t = ramp(s, 0.4, 6.8); sky(1); land(150); K.hills(150, L, R, 0.8); const P = curve([60, 262], [220, 262], [330, 200], [240, 150]); road(P, 44, 2, 0.6); for (let n = 22; n >= 0; n--) { const q = 1 - (1 - n / 23) ** 1.6, a = ramp(t, n / 26, n / 26 + 0.12), [x, y] = P(q), r = lerp(10, 1.6, q); if (a <= 0 || n === 0) continue; haze(x, y - r, r * 4, r * 3.4, 0.6 * a); one(x, y - r, HEIR, r, a, now); } dav(60, 246, 14, now, { crown: 1 }); haze(240, 146, 120, 60, t);
    },
    none({ now, s }) {
      const k = ramp(s, 0.4, 5.6); sky(0.5 + 0.5 * k); land(232); above(200, k, now); haze(200, 20, 330 * k + 1, 200 * k + 1, 0.8 * k); for (let n = 0; n < 130; n++) { const a = ramp(k, RND[n] * 0.7, RND[n] * 0.7 + 0.2), x = L + RND[n + 200] * (R - L), y = -90 + RND[n + 400] * 290; ell(x, y, 1.6 * a, 1.6 * a); fill(`rgba(255,242,210,${a * (0.6 + 0.4 * Math.sin(now * 2 + n))})`); } dav(200, 246, lerp(12, 8, k), now, { crown: 1 });
    },
    egypt({ now, s }) {
      const t = ramp(s, 0.4, 7); day(0.36); land(140); shape([[-10, 178], [36, 96], [82, 178]]); g.closePath(); fill('#5a4a40'); ink(EARTH, 1, 1.4); shape([[54, 178], [86, 120], [118, 178]]); g.closePath(); fill('#4c4038'); ink(EARTH, 1, 1.2); shape([[168, 140], [150, 190, 176, 286], [226, 286], [204, 190, 212, 140]]); g.closePath(); fill('#1f5f92'); ink('170,214,246', 1, 1.2); for (const [y0, y1] of [[196, 240]]) { shape([[106, y0 + 6], [190, y0 + 2, 284, y0 + 4], [290, y1], [190, y1 - 2, 100, y1 + 2]]); g.closePath(); fill('#3a3444'); } for (const y of [192, 246]) for (let n = 0; n < 8; n++) seg(152 + n * 11, y, 154 + n * 11, y - 16 - RND[n] * 10, '190,226,250', 0.9, 2); above(lerp(120, 330, t), 0.9, now); for (let n = 0; n < 34; n++) { const q = cl(t * 1.3 - RND[n] * 0.35), x = lerp(60, 330, q) + (RND[n + 40] - 0.5) * 60, y = 218 + (RND[n + 80] - 0.5) * lerp(40, 30, Math.sin(Math.PI * q)); one(x, y, LAMP, 5.2, 1, now); } for (let n = 0; n < 14; n++) one(lerp(318, 460, ramp(t, 0.4, 1)) + RND[n + 120] * 70, 166 + RND[n + 150] * 22, FOE, 5, 1 - 0.5 * t, now);
    },
    people({ now, s }) {
      const k = ramp(s, 0.4, 5.4); sky(1); land(150); above(200, k, now); for (let r = 0; r < 4; r++) for (let n = 0; n < 12 + r * 5; n++) { const a = Math.PI * (1 + (n + 0.5) / (12 + r * 5)), x = 200 - Math.cos(a) * (60 + r * 46), y = 198 - Math.sin(a) * (14 + r * 15) + (RND[n + r * 30] - 0.5) * 11, q = ramp(k, r * 0.18, r * 0.18 + 0.3); haze(x, y, 20, 16, 0.5 * q); one(x, y, q > 0.5 ? '255,238,200' : LAMP, 5.6, lerp(0.5, 1, q), now); } arkTent(200, 196, 0.62, now, { glow: 1 });
    },
    stand({ now, s }) {
      // 话像光一样落下来，落在地上就成了一块块基石
      const t = ramp(s, 0.4, 6.4); sky(1); land(196); above(230, 0.8, now); dav(66, 232, 13, now, { crown: 1 }); for (let n = 0; n < 15; n++) { const r = n < 6 ? 0 : n < 11 ? 1 : 2, i = r === 0 ? n : r === 1 ? n - 6 : n - 11, w = 38, x = 230 + (i - [2.5, 2, 1.5][r]) * w, y = 254 - r * 20, q = ramp(t, n / 17, n / 17 + 0.12), v = lerp(20, y, q * q); if (q <= 0) continue; if (q < 1) { haze(x, v, 30, 30, 1); ell(x, v, 5, 5); fill('#ffe9b4'); } else { box(x - w / 2, y - 19, w - 1.5, 18.5, '#565e78', '255,226,170', 1, 1.4); haze(x, y - 8, 30, 20, 0.4); } }
    },
    courage({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.8, 6); sky(1); land(176); above(200, 0.9, now); for (let n = 0; n < 12; n++) { const q = cl(t * 1.6 - n * 0.05); if (q > 0 && q < 1) { ell(200 + Math.sin(n) * 8, lerp(0, 214, q), 2.6, 2.6); fill('#ffe9b4'); } } dav(200, lerp(246, 224, k), lerp(9, 16, k), now, { crown: 1 }); haze(200, 226, 90, 70, k); for (let n = 0; n < 18; n++) { const q = (now * 0.3 + n / 18) % 1, a = (RND[n] - 0.5) * 1.5; ell(200 + Math.sin(a) * q * 120, 206 - q * 170, 2.3 * (1 - q * 0.4), 2.3 * (1 - q * 0.4)); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * q)})`); }
    },
    blessed({ now, s }) {
      const t = ramp(s, 0.4, 6.6); sky(1); land(156); above(200, t, now); S.cedarHouse(200, 208, 1.2, now, { lit: 1 }); haze(200, 180, 180 * t + 1, 100 * t + 1, 0.9 * t); dav(200, 230, 14, now, { crown: 1 }); for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, i = (n / 2) | 0, a = ramp(t, i * 0.045, i * 0.045 + 0.2), x = 200 + e * (32 + i * 13 + RND[n] * 12), y = 232 + RND[n + 40] * 34, r = lerp(8, 4, i / 17); haze(x, y, 24, 20, 0.6 * a); one(x, y, HEIR, r, a, now); } for (const [x, d] of [[44, 0.2], [336, 0.35]]) fade(ramp(t, d, d + 0.3), () => S.vine(x, 206, 1.1, now));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
