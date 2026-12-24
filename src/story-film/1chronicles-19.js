// 《历代志上》第 19 章故事版的画面：去安慰的人被羞辱，雇来的战车，两兄弟背对背，河那边的兵。
// 光照《撒母耳记下》第 10 章：大卫 = 金加窄金额带，哈嫩 = 红加冠，亚扪人与亚兰人 = 红，约押 = 红褐，亚比筛 = 嫩绿，以色列人 = 蓝白，朔法 = 红里加一圈环。
// 上帝不画样子，只有从上面来的金光。羞辱只画剃刀、落下的胡须、割断的衣料，不画人；战事只画光灭成空圈。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABISHAI, FOE, JOAB } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const SILVER = '206,216,240', AMMON = '255,150,96', ARAM = '236,86,96';
const RND = (() => { const r = seeded(11019); return Array.from({ length: 1600 }, () => r()); })();

export const BEATS = [
  { at: '就派使者去安慰他', set: 'comfort', dur: 7.5, p: {} },
  { at: '亚扪人的首领却对哈嫩说', set: 'suspect', dur: 7.5, p: {} },
  { at: '剃了他们的胡须', set: 'shaved', dur: 7.5, p: {} },
  { at: '要他们先住在耶利哥', set: 'jericho', dur: 7.5, p: {} },
  { at: '拿出一千他连得银子', set: 'silver', dur: 8, p: {} },
  { at: '在米底巴前面扎营', set: 'medeba', dur: 8, p: {} },
  { at: '来的那些王单独在田野里', set: 'lines', dur: 7.5, p: {} },
  { at: '前面和后面都对着他', set: 'split', dur: 7.5, p: {} },
  { at: '你就来救我', set: 'help', dur: 7.5, p: {} },
  { at: '要刚强，让我们', set: 'strong', dur: 7.5, p: {} },
  { at: '也从亚比筛面前逃跑', set: 'fled', dur: 8, p: {} },
  { at: '河（幼发拉底河）那边', set: 'river', dur: 7.5, p: {} },
  { at: '过了约旦河', set: 'cross', dur: 8, p: {} },
  { at: '七千辆战车上的人', set: 'seven', dur: 8, p: {} },
  { at: '就与大卫讲和', set: 'peace', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, ring, seg, sky } = K;
  const S = chron(K), { above, booth, chariot, curve, dav, day, dots, fade, gone, haze, jordan, land, lord, mount, one, road, sack, shape, spear, town, village, vision, who, words, zion } = S;
  /** 一队兵：n 点散在 (x, y) 周围，off 灭了几成 */
  const men = (n, x, y, w, h, c, now, { sd = 0, lean = 0, off = 0, r = 4.9 } = {}) => { for (let m = 0; m < n; m++) { const u = x + (RND[m + sd] - 0.5) * w, v = y + (RND[m + sd + 80] - 0.5) * h; if (off > RND[m + sd + 160]) gone(u, v, r - 0.3, c, 0.85); else { one(u, v, c, r, 1, now); if (m % 3 === 0) spear(u + 6, v + 8, 28, 1, lean); } } };
  const lock = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); for (const d of [-5, -2.5, 0, 2.5, 5]) { shape([[d * 0.5, -13], [d + 4, -6, d, 0], [d - 4, 7, d * 1.2, 15]]); ink('190,140,98', 0.95, 1.3); } seg(-3.4, -12, 3.4, -12, '236,196,150', 1, 1.6); });
  /** 一幅衣料，从中间割开，下半截往下掉 */
  const cloth = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); const Z = [[-62, 2], [-44, -3], [-26, 4], [-8, -2], [12, 4], [30, -2], [48, 3], [62, 0]]; for (const low of [0, 1]) at(low * 5 * t, low * 26 * t, low * 0.09 * t, () => { K.path(low ? [...Z, [66, 44], [-66, 46]] : [[-58, -44], [58, -44], ...Z.slice().reverse()]); g.closePath(); fill(low ? '#5a3a4a' : '#6e4652'); ink('246,206,180', 1, 1.6); for (let n = 0; n < 6; n++) seg(-48 + n * 19, low ? 8 : -40, -50 + n * 20, low ? 40 : -6, '246,206,180', 0.35, 1); }); });
  const razor = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); shape([[-3, 0], [-4, -8, -9, -12], [-11, -34, -6, -50], [4, -54, 9, -48], [5, -30, 6, -12], [4, -6, 3, 0]]); g.closePath(); fill('#9a5a38'); ink('236,150,104', 1, 1.4); shape([[9, -48], [5, -30, 6, -12]]); ink('255,236,214', 1, 2); seg(0, 0, 0, 20, '60,40,28', 1, 6); seg(0, 0, 0, 20, '214,166,110', 1, 3.6); });
  /** 两军之间的那块地：左边田野里的亚兰人，右边城门口的亚扪人 */
  const field = (now, { ar = 1, am = 1, arx = 0, offA = 0, offB = 0 } = {}) => { day(0.42); land(146); town(344, 186, 0.7, now, 0.8); if (ar) { men(26, 34 + arx, 214, 76, 86, ARAM, now, { sd: 300, lean: 0.12, off: offA }); } if (am) men(20, 346, 224, 78, 50, AMMON, now, { sd: 600, lean: -0.12, off: offB }); };
  return {
    comfort({ now, s }) {
      const t = ramp(s, 0.4, 7), P = curve([80, 226], [170, 268], [250, 250], [318, 214]); day(0.6); land(146); jordan(200, 146, now, 26); zion(56, 184, 0.44, now, { lit: 0.8, wall: 1 }); town(346, 190, 0.6, now, 0.6); road(P, 20, 16, 0.55); dav(56, 220, 12, now, { crown: 1 }); lord(352, 214, 10, now); gone(322, 188, 8, FOE, 0.8); for (let n = 0; n < 4; n++) { const [x, y] = P(cl(t * 0.93 - n * 0.075)); one(x, y - 7, LAMP, 6.6, 1, now); if (n % 2) sack(x + 11, y + 5, 0.5); } dots(P, t, GOLD, 18, 1.9);
    },
    suspect({ now, s }) {
      const t = ramp(s, 0.4, 2.4), k = ramp(s, 2.2, 6); S.room(now, { FY: 206 }); lord(82, 196, 13, now); for (const [x, y, d] of [[136, 214, 0], [156, 240, 0.5], [120, 252, 1]]) { one(x, y, AMMON, 8.5, 1, now); words(x - 8, y - 6, 92, 194, AMMON, now + d, t, 7, 12); } vision(290, 118, 100, 78, t, () => { g.fillStyle = '#1b2443'; g.fillRect(180, 30, 220, 170); g.fillStyle = '#2a2c46'; g.fillRect(180, 142, 220, 60); town(290, 158, 0.52, now, 0.8 * (1 - k)); haze(290, 140, 90, 50, 0.9 * k, FOE); for (let n = 0; n < 11; n++) { const a = Math.PI * (0.05 + (n / 10) * 0.9), x = 290 + Math.cos(a) * lerp(96, 70, k), y = 150 + Math.sin(a) * lerp(40, 26, k); one(x, y, LAMP, 4.8, 1, now); if (k > 0.1) spear(x + 5, y + 8, 28 * k, k, n < 6 ? -0.35 : 0.35); } });
    },
    shaved({ now, s }) {
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 2.6, 6); S.room(now, { FY: 150 }); lord(46, 172, 11, now); one(78, 186, AMMON, 7.5, 1, now); for (let n = 0; n < 4; n++) one(282 + n * 28, 172 + (n % 2) * 12, LAMP, 8, lerp(1, 0.4, k), now); razor(lerp(330, 252, t), lerp(214, 236, t) + Math.sin(s * 6) * 5 * (1 - k), 1.35, 0.6); for (let n = 0; n < 8; n++) { const q = cl(t * 1.6 - n * 0.08); if (q > 0) lock(280 + (n % 4) * 27 + RND[n] * 8, lerp(186, 226 + ((n / 4) | 0) * 24 + RND[n + 9] * 6, q * q), 1.15, RND[n + 20] * 2.4 - 1 + q); } cloth(130, 208, 0.82, k);
    },
    jericho({ now, s }) {
      const k = ramp(s, 1.2, 7), u = cl(s / 7) * 2; sky(1); { const a = Math.sin(Math.PI * (u % 1)), x = lerp(60, 340, u % 1); fade(a, () => { haze(x, 70 - a * 34, 40, 34, 0.7); ell(x, 70 - a * 34, 11, 11); fill('#e9d7a6'); }); } land(164); K.hills(164, L, R, 0.7); village(212, 200, 0.85, 0.9, now, 0.4); for (const [x, y, h] of [[84, 214, 62], [118, 206, 48], [308, 208, 54], [344, 220, 64], [40, 224, 50]]) K.palm(x, y, h, 0.95); for (let n = 0; n < 4; n++) { const t = ramp(s, n * 0.2, 2.4 + n * 0.2), x = lerp(430, 166 + n * 32, t), y = 240 + (n % 2) * 11; haze(x, y, 30, 26, 0.7 * k); one(x, y, LAMP, lerp(6.4, 8.2, k), lerp(0.35, 1, k), now); }
    },
    silver({ now, s }) {
      const t = ramp(s, 0.2, 3.6), k = ramp(s, 3, 7); day(0.34); land(136); K.hills(136, L, R, 0.7); town(326, 208, 0.74, now, 0.8); lord(300, 234, 11, now); for (let n = 0; n < 24; n++) { const r = n < 9 ? 0 : n < 16 ? 1 : n < 21 ? 2 : 3, i = n - [0, 9, 16, 21][r], q = ramp(t, n / 30, n / 30 + 0.14); if (q <= 0) continue; const x = 172 + i * 12 + r * 7, y = 264 - r * 9 - (1 - q) * 24; ell(x, y, 7, 4.4); fill('#6f7d9e'); ink(SILVER, q, 1.2); } haze(222, 246, 70, 36, 0.7 * t, SILVER); [[30, 170, 0], [22, 212, 0.18], [40, 252, 0.36]].forEach(([x, y, d]) => { const e = ramp(k, d, d + 0.6); dots((u) => [lerp(176, x + 34, u), lerp(248, y, u)], ramp(t, 0.5, 1) * (1 - 0.6 * e), SILVER, 10, 2.2); chariot(lerp(-80, x, e), y + 8, 0.78, { team: 1, roll: s * 3, now: s * 5 }); one(lerp(-80, x, e) - 2, y - 26, ARAM, 5.6, 1, now); });
    },
    medeba({ now, s }) {
      // 一辆是一千辆：三十二辆
      const t = ramp(s, 0, 6.4); day(0.4); land(108); K.hills(108, L, R, 0.7); village(344, 126, 0.42, 0.7, now, 0.2); for (let n = 0; n < 32; n++) { const r = n < 9 ? 0 : n < 17 ? 1 : n < 25 ? 2 : 3, i = n - [0, 9, 17, 25][r], q = ramp(t, n / 46, n / 46 + 0.3), k = 0.4 + r * 0.085, x = lerp(-120, 8 + i * (43 + r * 5) + r * 3 + RND[n] * 8, q), y = 146 + r * 32 + RND[n + 40] * 6; chariot(x, y, k, { team: 1, roll: q < 1 ? s * 3 : 0, now: q < 1 ? s * 5 : 0 }); } fade(ramp(s, 4.4, 6.4), () => { for (const x of [272, 304, 382]) booth(x, 134 + (x % 3) * 3, 0.5, 0.9); }); lord(lerp(-60, 366, ramp(s, 2, 5.6)), 168, 9, now);
    },
    lines({ now, s }) {
      const t = ramp(s, 0.2, 4); day(0.42); land(146); town(344, 186, 0.7, now, 0.8); men(20, lerp(344, 336, t), lerp(196, 226, t), lerp(30, 84, t), lerp(16, 46, t), AMMON, now, { sd: 600, lean: -0.12 }); men(26, lerp(-60, 34, t), 214, 76, 86, ARAM, now, { sd: 300, lean: 0.12 }); for (const y of [184, 226]) lord(lerp(-40, 78, t), y, 8, now); const k = ramp(s, 2.6, 6.6); who(200, lerp(330, 214, k), 12, now, JOAB); men(20, 200, lerp(350, 238, k), 62, 48, LAMP, now, { sd: 900 });
    },
    split({ now, s }) {
      const t = ramp(s, 1.6, 5.4); field(now); haze(30, 214, 90, 70, 0.7, FOE); haze(346, 224, 90, 60, 0.7, AMMON); men(12, lerp(192, 138, t), 224, 40, 70, LAMP, now, { sd: 900, lean: lerp(0, -0.25, t) }); men(12, lerp(208, 256, t), 224, 40, 70, LAMP, now, { sd: 1000, lean: lerp(0, 0.25, t) }); who(lerp(188, 156, t), 178, 12, now, JOAB); who(lerp(212, 238, t), 178, 12, now, ABISHAI);
    },
    help({ now, s }) {
      const a = Math.sin(Math.PI * ramp(s, 0.6, 3.6)), b = ramp(s, 3.8, 6); sky(1); land(170); haze(-10, 214, 90 + 60 * a, 80, 0.8, ARAM); haze(410, 214, 90 + 60 * b, 80, 0.8, AMMON); men(16, 2 + 34 * a, 220, 56, 76, ARAM, now, { sd: 300, lean: 0.2 }); men(16, 398 - 34 * b, 220, 56, 76, AMMON, now, { sd: 600, lean: -0.2 }); who(126, 214, 14, now, JOAB); who(274, 214, 14, now, ABISHAI); men(9, 122 + 8 * b, 248, 54, 20, LAMP, now, { sd: 900 }); men(9, 278 - 8 * a, 248, 54, 20, LAMP, now, { sd: 1000 }); for (let n = 0; n < 7; n++) { const q = cl(a * 1.2 - n * 0.06), p = cl(b * 1.2 - n * 0.06); if (q > 0) { const x = lerp(262, 150, q), y = 214 + (n % 4) * 14; one(x, y, '206,240,190', 5, 1, now); if (n % 2) spear(x - 6, y + 8, 28, 1, -0.3); } if (p > 0) { const x = lerp(138, 250, p), y = 214 + (n % 4) * 14; one(x, y, '236,180,200', 5, 1, now); if (n % 2) spear(x + 6, y + 8, 28, 1, 0.3); } } dots((q) => [lerp(252, 148, q), 196 - Math.sin(Math.PI * q) * 16], a, ABISHAI, 9, 2); dots((q) => [lerp(148, 252, q), 196 - Math.sin(Math.PI * q) * 16], b, JOAB, 9, 2);
    },
    strong({ now, s }) {
      const k = ramp(s, 1, 5.4); sky(1); land(160); above(200, 0.4 + 0.6 * k, now); [[46, 150, 0.36], [130, 138, 0.3], [268, 138, 0.3], [354, 150, 0.36]].forEach(([x, y, z], n) => { village(x, y, z, lerp(0.3, 1, ramp(k, n * 0.1, 0.5 + n * 0.1)), now, n * 0.17); haze(x, y - 8, 44, 28, 0.7 * k); }); for (const [x, c] of [[172, JOAB], [228, ABISHAI]]) { who(x, 206, lerp(12, 15, k), now, c); spear(x + (x < 200 ? 20 : -20), 232, 58, 1); } for (let n = 0; n < 28; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (14 + ((n / 2) | 0) * 12 + RND[n + 60] * 14), y = 244 + (RND[n] - 0.5) * 42, a = ramp(k, ((n / 2) | 0) * 0.04, 0.3 + ((n / 2) | 0) * 0.04); haze(x, y, 18, 15, 0.6 * a); one(x, y, a > 0.5 ? '255,238,204' : LAMP, 5.4, 1, now); }
    },
    fled({ now, s }) {
      const a = ramp(s, 0.4, 3.6), b = ramp(s, 3, 6.6); day(0.5); land(146); town(344, 190, 0.86, now, 0.7); for (let n = 0; n < 28; n++) { const x = 70 - RND[n] * 70 - a * (150 + RND[n + 40] * 90), y = 180 + RND[n + 80] * 80, out = n % 4 === 0; if (out) gone(70 - RND[n] * 70, y, 4.6, ARAM, ramp(a, 0.2, 0.5)); if (!out || a < 0.3) one(out ? 70 - RND[n] * 70 : x, y, ARAM, 4.9, out ? 1 - ramp(a, 0.1, 0.3) : 1, now); } for (let n = 0; n < 22; n++) { const q = cl(b * 1.4 - RND[n] * 0.4), x = lerp(290 + RND[n + 200] * 90, 344 + (RND[n + 230] - 0.5) * 10, q), y = lerp(214 + RND[n + 260] * 44, 184, q); one(x, y, AMMON, lerp(4.9, 3.4, q), 1 - ramp(q, 0.92, 1), now); } who(lerp(150, 76, a), 196, 13, now, JOAB); men(11, lerp(146, 74, a), 230, 60, 50, LAMP, now, { sd: 900, lean: -0.3 }); who(lerp(236, 280, b), 200, 13, now, ABISHAI); men(11, lerp(232, 272, b), 236, 50, 44, LAMP, now, { sd: 1000, lean: 0.3 });
    },
    river({ now, s }) {
      const t = ramp(s, 0.4, 6.6); day(0.28); land(126); K.hills(126, L, R, 0.8); S.flood(172, 206, now); for (const x of [26, 60, 348, 384]) K.palm(x, 168, 44, 0.9); for (let n = 0; n < 54; n++) { const q = cl(t * 1.35 - RND[n] * 0.45), x0 = 200 + (RND[n + 60] - 0.5) * 300, x1 = 176 + (RND[n + 120] - 0.5) * 300, y = lerp(140 + RND[n + 180] * 14, 226 + RND[n + 240] * 36, q); one(lerp(x0, x1, q), y, ARAM, lerp(3.8, 5.2, q), 1, now); if (y > 176 && y < 206) { shape([[lerp(x0, x1, q) - 9, y + 4], [lerp(x0, x1, q), y + 1, lerp(x0, x1, q) + 9, y + 4]]); ink('214,236,252', 0.8, 1.2); } else if (n % 5 === 0) spear(lerp(x0, x1, q) + 6, y + 8, 28, 1, -0.1); } const y = lerp(144, 218, ramp(s, 0.4, 4)); lord(60, y, 11, now); ring(60, y, 19, FOE, 0.9, 1.4);
    },
    cross({ now, s }) {
      const t = ramp(s, 0, 6.8); day(0.5); land(130); mount(50, 78, 130, 158, '#26304e', PALE); jordan(196, 130, now, 44); for (let n = 0; n < 60; n++) { const q = cl(t * 1.4 - RND[n] * 0.5), x = lerp(-90 + RND[n + 60] * 80, 228 + RND[n + 120] * 100, q), y = 172 + RND[n + 180] * 86; one(x, y, LAMP, 5, 1, now); if (n % 4 === 0) spear(x + 6, y + 8, 28, 1, 0.1); } dav(lerp(-30, 340, cl(t * 1.2)), 200, 13, now, { crown: 1 }); men(24, 416, 216, 56, 84, ARAM, now, { sd: 300, lean: -0.15 });
    },
    seven({ now, s }) {
      // 七辆车，一辆是一千
      const k = ramp(s, 1, 6); day(0.22); land(130); mount(330, 74, 150, 156, '#26304e', PALE); for (let n = 0; n < 7; n++) { const x = 176 + (n % 4) * 62 + (n > 3 ? 26 : 0), y = n > 3 ? 244 : 194, f = ramp(k, n * 0.1, n * 0.1 + 0.3); fade(1 - 0.35 * f, () => chariot(x, y, 0.82, { down: f, team: 1 - f, now: s * 4 * (1 - f) })); if (f < 1) one(x - 2, y - 30, ARAM, 5.6, 1 - f, now); if (f > 0) gone(x - 2, y - 30 + 18 * f, 5.6, ARAM, f); } for (let n = 0; n < 40; n++) { const x = 170 + RND[n + 400] * 250, y = 208 + RND[n + 460] * 58; if (k > (x - 170) / 280) gone(x, y, 4.2, ARAM, 0.85); else one(x + 70 * k, y, ARAM, 4.4, 1, now); } { const f = ramp(s, 4.4, 6); lord(360, 172, 11 * (1 - f) + 0.01, now, 1 - f); if (f > 0) gone(360, 172, 11, FOE, f); } dav(lerp(40, 138, k), 212, 13, now, { crown: 1 }); men(20, lerp(-20, 84, k), 226, 96, 76, LAMP, now, { sd: 900, lean: 0.2 });
    },
    peace({ now, s }) {
      const t = ramp(s, 0.2, 4), k = ramp(s, 3.6, 6.8); day(0.56); land(146); zion(64, 176, 0.42, now, { lit: 0.9, wall: 1, house: 1 }); town(366, 178, 0.44, now, lerp(0.6, 0.2, k)); dav(84, 220, 14, now, { crown: 1 }); for (let n = 0; n < 7; n++) { const x = lerp(300 + (n % 4) * 24, 146 + (n % 4) * 26, t) + RND[n + 70] * 12, y = 222 + ((n / 4) | 0) * 24; one(x, y, k > 0.4 ? '255,190,170' : ARAM, 7, 1, now); } for (let n = 0; n < 6; n++) { const x = 150 + n * 24, a = ramp(t, 0.6 + n * 0.05, 0.75 + n * 0.05); at(x + RND[n] * 12, 258 + RND[n + 30] * 10, 1.2 + RND[n + 50] * 0.6, () => { fade(a, () => spear(0, 0, 40, 1)); }); } words(136, 216, 98, 216, GOLD, now, k, 8, 12); for (let n = 0; n < 5; n++) one(344 + n * 13, 206 + (n % 2) * 8, AMMON, 5, lerp(1, 0.45, k), now); dots((q) => [lerp(334, 226, q), 208], 1 - k, AMMON, 9, 1.8);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
