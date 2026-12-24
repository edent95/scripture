// 《以斯拉记》第 6 章故事版的画面：山里的堡垒找到诏书；殿一层层盖完；献殿、守节，满院子的灯。
// 光：大利乌 = 蓝紫加金额带；达乃 = 淡紫灰；波斯官 = 橙褐；祭司 = 暖白；众人 = 蓝白；从外族来归的人 = 粉白。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { DARIUS, HAGGAI, JESHUA, OFF, PRIEST, STONE, TATT, WARM, WOOD, ZECHA, ZERUB, rnd } from './ezra-1.js';
import { yard4 } from './ezra-4.js';

export const JOIN = '255,206,220';
export const BEATS = [
  { at: '巴比伦存放文书的地方', set: 'search', dur: 7.5, p: {} },
  { at: '玛代省亚马他城的堡垒里', set: 'found', dur: 8, p: {} },
  { at: '古列王元年的命令', set: 'plan', dur: 8, p: {} },
  { at: '费用由王家的库支付', set: 'layers', dur: 7.5, p: {} },
  { at: '尼布甲尼撒从殿里拿走的', set: 'back', dur: 7.5, p: {} },
  { at: '你们要远离那里', set: 'away', dur: 7.5, p: {} },
  { at: '把费用急速付给', set: 'pay', dur: 7.5, p: {} },
  { at: '祭司要用的牛、羊', set: 'daily', dur: 8, p: {} },
  { at: '拆出一根梁来', set: 'pull', dur: 7.5, p: {} },
  { at: '就赶快照办', set: 'go', dur: 8, p: {} },
  { at: '这殿修成了', set: 'done', dur: 8, p: {} },
  { at: '这座上帝的殿的奉献礼', set: 'joy', dur: 8, p: {} },
  { at: '公牛一百头', set: 'herd', dur: 8, p: {} },
  { at: '分成班次', set: 'turns', dur: 8, p: {} },
  { at: '守逾越节', set: 'pass', dur: 7.5, p: {} },
  { at: '吃了逾越节的羊羔', set: 'eat', dur: 8, p: {} },
  { at: '守了七天的除酵节', set: 'seven', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

/** 建好的殿前的院子、节期用的东西；第 6–10 章用 */
export function court6(K) {
  const { g, at, ell, fill, ink, seg } = K, S = yard4(K), { altar, box, haze, shape, temple } = S;
  /** 建好的殿：x 中间，gy 地面；前面一座坛 */
  const yard = (now, { x = 200, gy = 196, k = 1.12, lit = 1, fire = 1, a = 1, ax = 74, ay = 244, ak = 0.82 } = {}) => { haze(x, gy - 60, 170 * k, 100 * k, 0.6 * lit, WARM); temple(x, gy, k, now, { built: 1, lit, a }); if (ak) altar(ax, ay, ak, now, { fire }); };
  /** 山羊：直角往后弯，短尾翘，颔下一撮毛 */
  const goat = (x, y, k = 1, t = 0, c = '#5a4634') => at(x, y, 0, () => { g.scale(k, k); const o = '250,220,176', w = Math.sin(t) * 2; for (const [u, d] of [[-10, w], [-6, -w], [7, -w], [11, w]]) seg(u, -10, u + d, 0, o, 1, 1.8); shape([[-15, -19], [-12, -25, 0, -23], [8, -24, 12, -21], [15, -30, 19, -34], [26, -32, 27, -28], [22, -26, 20, -22], [18, -12, 10, -9], [-4, -7, -13, -10], [-16, -14, -15, -19]]); g.closePath(); fill(c); ink(o, 1, 1.2); shape([[19, -34], [15, -44, 8, -43]]); ink('240,226,196', 1, 2); shape([[21, -34], [18, -45, 11, -46]]); ink('240,226,196', 1, 1.6); seg(23, -27, 22, -21, o, 1, 1.4); seg(-15, -20, -19, -25, o, 1, 1.8); });
  /** 无酵饼：薄薄的，有焦斑 */
  const flat = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-13, 0], [-10, -5, 0, -5], [10, -5, 13, 0], [9, 4, 0, 4], [-10, 4, -13, 0]]); g.closePath(); fill('#dcb67c'); ink('255,240,206', 1, 1); for (const [u, v] of [[-6, -1], [0, 1.4], [5, -2], [8, 0.6], [-1, -3]]) { ell(u, v, 1.3, 0.8); fill('#8a5c34'); } });
  /** 一篮麦子 */
  const grain = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-13, -12], [-6, -22, 6, -21], [13, -12]]); g.closePath(); fill('#e0b45c'); ink('255,236,180', 1, 1); for (let n = 0; n < 7; n++) seg(-8 + n * 2.6, -14 - (n % 3) * 2, -6.4 + n * 2.6, -15 - (n % 3) * 2, '120,80,30', 0.9, 1); shape([[-14, -12], [-12, 0, -8, 0], [8, 0], [12, 0, 14, -12]]); g.closePath(); fill('#8a6438'); ink('250,214,160', 1, 1.1); for (const v of [-8, -4]) seg(-13, v, 13, v, '250,214,160', 0.5, 0.8); });
  return { ...S, flat, goat, grain, yard };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky, dawn } = K;
  const S = court6(K), { altar, archive, box, camel, courier, crate, curve, deed, donkey, dust, fade, first, flat, folk, grace, goat, haze, house, jeru, kingOf, one, ox, plain, road, shape, sheep, smoke, steps, temple, vessel, works, yard } = S;
  /** 泥砖院墙和屋门：吃节筵的人家 */
  const home = (x, y, k, a, now) => { house(x, y, 74 * k, 56 * k, a); haze(x, y - 16 * k, 44 * k, 30 * k, 0.5 * a, WARM); void now; };
  return {
    search({ now, s }) {
      S.room(224); archive(-6, 24, 412, 168, 7, 3, 5); const t = cl(s / 7), x = lerp(20, 380, 0.5 - 0.5 * Math.cos(t * Math.PI * 1.5)); S.lamp(x, 218, 1.2, now, 1); haze(x, 130, 90, 100, 0.8); for (let n = 0; n < 4; n++) { const u = x + (n - 1.5) * 26; one(u, 246 + (n % 2) * 8, OFF, 6); } for (let n = 0; n < 5; n++) { const q = ramp(s, 1 + n * 1.1, 2 + n * 1.1); fade(q, () => S.letter(60 + n * 68, 270 - (n % 2) * 5, 1, (rnd(n) - 0.5) * 0.4)); }
    },
    found({ now, s }) {
      sky(1); shape([[L, 240], [-120, 120, 0, 130], [90, 60, 130, 40], [190, 10, 250, 60], [330, 90, 400, 130], [520, 150, R, 210], [R, 700], [L, 700]]); g.closePath(); fill('#1a2444'); ink(STONE, 0.7, 1.3); shape([[96, 58], [120, 40, 142, 34], [190, 12, 236, 50], [200, 52, 180, 46], [140, 62, 96, 58]]); g.closePath(); fill('rgba(232,238,255,0.75)'); // 雪山下的堡垒
      for (let n = 0; n < 5; n++) { const w = 250 - n * 40, y = 186 - n * 17; box(200 - w / 2, y - 17, w, 18, ['#3a4468', '#5b4a66', '#3f5a70', '#6a5348', '#7a6a4a'][n], '236,206,166', 1, 1.2); for (let u = 0; u < w - 6; u += 13) box(200 - w / 2 + u, y - 22, 7, 5, '#3a4468', '236,206,166', 0.8, 0.8); } box(190, 164, 20, 22, '#ffcf82', '236,206,166', 1, 1); haze(200, 176, 60, 30, 0.7); const t = ramp(s, 1.4, 5.4); road(curve([200, 188], [180, 220], [260, 250], [230, 330]), 12, 40); at(200, lerp(180, 236, t), 0, () => { g.scale(lerp(0.12, 1, t), lerp(0.12, 1, t)); haze(0, -4, 150, 60, 0.9); S.scroll(0, 0, 210, 66, { t: 1, rows: 4, seal: 1, open: ramp(s, 3, 6) }); }); one(66, 252, OFF, 8);
    },
    plan({ now, s }) {
      S.room(262); const t = cl((s - 0.6) / 6); S.scroll(200, 138, 300, 216, { t: 0, rows: 4 }); const c = '96,56,30', P = [[[96, 216], [304, 216]], [[116, 214], [116, 92]], [[116, 92], [284, 92]], [[284, 92], [284, 214]], [[108, 84], [292, 84]], [[178, 214], [178, 136]], [[178, 136], [222, 136]], [[222, 136], [222, 214]]]; P.forEach(([a, b], n) => { const q = cl(t * P.length - n); if (q > 0) seg(a[0], a[1], lerp(a[0], b[0], q), lerp(a[1], b[1], q), c, 1, 3); }); const u = ramp(s, 5, 7); if (u > 0) { shape([[322, 214], [326, lerp(214, 170, u), 322, lerp(214, 92, u)]]); ink('140,70,40', 1, 2.4); shape([[116, 229], [lerp(116, 200, u), 233, lerp(116, 284, u), 229]]); ink('140,70,40', 1, 2.4); for (let n = 0; n <= 6; n++) { if (n / 6 > u) break; ell(322 + Math.sin((n / 6) * Math.PI) * 2, 214 - n * 20.3, 3, 3.4); fill('#7a3a20'); ell(116 + n * 28, 229 + Math.sin((n / 6) * Math.PI) * 2, 3.4, 3); fill('#7a3a20'); } } haze(200, 140, 220, 140, 0.35); S.lamp(40, 274, 1.2, now, 1); one(368, 268, DARIUS, 8); // 诏书上写明的高和宽
    },
    layers({ now, s }) {
      plain(196, 0.3); const X = 26, W = 220, H = 30; const C = [[0, 52, 98, 150, 188, 220], [0, 34, 84, 130, 180, 220], [0, 58, 100, 152, 196, 220]]; for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) { const q = cl(s * 2.6 - r * 4.4 - n * 0.7); if (q <= 0) continue; const y = 252 - r * H - (1 - q) * 60; fade(q, () => { box(X + C[r][n] + 0.6, y - H, C[r][n + 1] - C[r][n] - 1.2, H - 1, ['#59648a', '#4d5778', '#626d92'][(n + r) % 3], '255,236,196', 1, 1.5); for (let m = 0; m < 6; m++) { const u = X + C[r][n] + 6 + rnd(n * 9 + m + r * 50) * (C[r][n + 1] - C[r][n] - 14), v = y - H + 5 + rnd(n * 13 + m + r * 70) * (H - 14); seg(u, v, u + 4, v + 4, '255,236,196', 0.4, 1); } }); } { const q = ramp(s, 5.2, 6.6); fade(q, () => { box(X - 10 - (1 - q) * 160, 142, W + 20, 19, '#8a5e38', '250,206,150', 1, 1.5); for (const v of [6, 13]) seg(X - 2 - (1 - q) * 160, 142 + v, X + W + 2 - (1 - q) * 160, 142 + v, '70,42,24', 0.8, 1); }); } // 右边：王家的库付钱
      crate(326, 250, 1.3, 1); for (let n = 0; n < 3; n++) { const q = (now * 0.1 + n / 3) % 1, x = lerp(312, 34, q), a = Math.min(1, 6 * q, 6 * (1 - q)); fade(a, () => { S.bowl(x, 262, 20, 'gold'); for (let m = 0; m < 4; m++) { ell(x - 6 + m * 4, 250 - (m % 2) * 2, 3.6, 2.2); fill('#c3cde6'); } }); one(x + 14, 262, OFF, 5, a); } for (let n = 0; n < 9; n++) { ell(306 + (n % 5) * 10, 216 - Math.floor(n / 5) * 5, 5.4, 3.2); fill('#a9b5d6'); ink('240,246,255', 1, 0.8); } one(376, 226, OFF, 8); folk(12, 20, 250, 276, 284, now, { r: 4 });
    },
    back({ now, s }) {
      plain(150, 0.3); yard(now, { x: 230, gy: 206, k: 1.3, ak: 0, lit: 0.7 }); const T = [[150, 238], [178, 246], [206, 240], [254, 240], [282, 246], [310, 238], [338, 246]]; T.forEach(([x, y], n) => { const q = cl((s - 0.2) / 1.9 - n * 0.36); box(x - 14, y, 28, 9, '#4d5778', STONE, 1, 1.1); if (q <= 0) return; vessel(n % 4, lerp(-80, x, q), lerp(262, y, q) - Math.sin(Math.PI * q) * 40, 0.95, 0, n % 2 ? undefined : '214,224,246'); if (q >= 1) haze(x, y - 12, 26, 22, 0.8); }); for (let n = 0; n < 8; n++) one(30 + n * 16, 268 + (n % 2) * 6, PRIEST, 4.6); // 每件都有自己的位置
    },
    away({ now, s }) {
      plain(150, 0.35); works(140, 206, 0.94, now, 0.6); const t = ramp(s, 1.6, 5.6); deed(300, 74, 130, 66, { t: 1, rows: 4, seals: 1 }); for (let n = 0; n < 12; n++) { const q = (now * 0.06 + n / 12) % 1; one(lerp(20, 250, q), 246 + (n % 2) * 16, LAMP, 4.2); } for (let n = 0; n < 6; n++) { const x = lerp(262 + n * 17, 334 + n * 38, t); one(x, 240 + (n % 2) * 14, n ? OFF : TATT, n ? 5 : 8.4); } steps((q) => [lerp(262, 334, q), 258], t, TATT, 1, 0.1); one(114, 230, ZERUB, 7.6); one(160, 230, JESHUA, 7.6);
    },
    pay({ now, s }) {
      plain(140, 0.4); jeru(80, 170, 0.62, now, { homes: 0.7, wall: 0, temple: 0.62 }); const f = curve([640, 268], [420, 250], [200, 310], [96, 184]); road(f, 40, 10); const t = cl(s / 6.4); for (let n = 0; n < 6; n++) { const q = cl(t * 1.25 - n * 0.13); if (q <= 0) continue; const [x, y] = f(q), k = lerp(1.05, 0.34, q); donkey(x, y + 4, k, q < 1 ? now * 7 + n : 0, { dir: -1, pack: 1 }); one(x + 24 * k, y - 4, n % 2 ? OFF : LAMP, 5 * k); } haze(80, 130, 60, 40, 0.8 * t); // 税银掉头送去工地
      for (let n = 0; n < 4; n++) { const [x, y] = f(0.1 + n * 0.0); void x; void y; }
    },
    daily({ now, s }) {
      const d = (s * 0.42) % 1; plain(150, 0.35 + 0.3 * Math.sin(Math.PI * d)); altar(330, 232, 1, now, { fire: 1 }); smoke(330, 168, 120, now, 1.6); const w = (x) => x + 26 * ramp(s, 0.2, 6); ox(w(40), 226, 0.9, now * 3); ox(w(108), 220, 0.84, now * 3 + 1); for (let n = 0; n < 5; n++) sheep(w(150) + (n % 3) * 26, 222 + Math.floor(n / 3) * 14, 0.72, now * 3 + n, 0); const Q = [ramp(s, 0.6, 1.6), ramp(s, 1.6, 2.6), ramp(s, 2.6, 3.6), ramp(s, 3.6, 4.6)]; fade(Q[0], () => { for (let n = 0; n < 3; n++) S.grain(38 + n * 30, 272, 0.9); }); fade(Q[1], () => { shape([[116, 272], [134, 246, 152, 272]]); g.closePath(); fill('#e6ebf8'); ink('255,255,255', 1, 1); }); fade(Q[2], () => { for (let n = 0; n < 3; n++) K.jar(174 + n * 20, 272, 28, 1); }); fade(Q[3], () => { for (let n = 0; n < 3; n++) K.jar(240 + n * 19, 272, 22, 1); }); for (let n = 0; n < 4; n++) one(292 + n * 22, 254 + (n % 2) * 6, PRIEST, 5);
    },
    pull({ now, s }) {
      plain(196); const t = ramp(s, 1.4, 4), u = ramp(s, 3.4, 6); g.save(); g.translate(128, 246); const sag = u * 22; path([[-70, 0], [-70, -78], [-20, -78 + sag], [30, -78 + sag * 1.2], [70, -78], [70, 0]]); g.closePath(); fill('#3a4468'); ink(STONE, 1, 1.4); box(-14, -40, 26, 40, '#0c0f22', '236,206,166', 1, 1); box(28, -56, 16, 16, u < 0.9 ? `rgba(255,206,130,${1 - u})` : '#0c0f22', '236,206,166', 1, 1); for (let n = 0; n < 5; n++) seg(-64 + n * 32, -80 + sag * (n > 0 && n < 4 ? 1 : 0), -46 + n * 30, -80 + sag * (n > 0 && n < 4 ? 1 : 0), WOOD, 1 - u * 0.5, 4); shape([[-30, -78 + sag], [-20, -52, -6, -60], [6, -48, 14, -78 + sag]]); if (u > 0.3) { g.closePath(); fill('#0c0f22'); ink(STONE, 0.9, 1); } for (let n = 0; n < 14; n++) { const q = cl(u * 1.6 - rnd(n) * 0.5); box(-60 + rnd(n + 5) * 120, -60 + 62 * q, 8 + rnd(n) * 7, 6, '#59648a', STONE, q, 0.8); } g.restore(); S.log(lerp(128, 300, t), lerp(166, 262, t), 150, 11, lerp(0, -0.05, t)); deed(306, 86, 140, 82, { t: 1, rows: 5, seals: 1 }); dust(128, 246, 1.2, now, u * (1 - ramp(s, 6, 7.5))); // 只画被拆出来的梁和塌了的屋顶
    },
    go({ now, s }) {
      const t = cl(s / 7); plain(150, 0.5); works(200, 206, 1.02, now, 0.6 + 0.34 * t); for (let r = 0; r < 2; r++) for (let n = 0; n < 9; n++) { const q = (now * (0.05 + r * 0.015) + n / 9) % 1, x = r ? lerp(400, 0, q) : lerp(0, 400, q); if (n % 2) box(x - 7, 226 + r * 22, 14, 8, '#59648a', '255,236,196', 1, 1); one(x, 242 + r * 22, LAMP, 4.2); } one(66, 226, HAGGAI, 8.4); one(334, 226, ZECHA, 8.4); one(180, 228, ZERUB, 7.6); one(220, 228, JESHUA, 7.6); for (const e of [-1, 1]) { const u = (now * 0.16 + (e > 0 ? 0.5 : 0)) % 1; one(200 + e * 104, lerp(200, 122, u), LAMP, 3.6, Math.sin(Math.PI * u)); } one(386, 262, TATT, 7);
    },
    done({ now, s }) {
      const t = ramp(s, 0.6, 3), u = ramp(s, 2.6, 6); sky(1 - 0.7 * u); dawn(0.8 * u); K.hills(160, L - 80, R + 80, 0.8); S.ground(160, '#18213f'); haze(200, 120, 230, 130, u, WARM); temple(200, 216, 1.42, now, { built: lerp(0.93, 1, t), lit: u }); for (let n = 0; n < 22; n++) one(20 + n * 17.2, 250 + (n % 3) * 10, n % 4 === 0 ? PRIEST : LAMP, 4.2); one(180, 238, ZERUB, 7.4); one(220, 238, JESHUA, 7.4);
    },
    joy({ now, s }) {
      plain(150, 0.45); const t = ramp(s, 0.4, 5.4); yard(now, { gy: 200, k: 1.24, ak: 0, lit: 0.35 + 0.65 * t }); for (let n = 0; n < 110; n++) { const u = (n * 0.618034) % 1, x = -160 + u * 720, y = 224 + rnd(n) * 56, j = Math.max(0, Math.sin(now * 4.4 + n * 1.7)) * 6 * t; one(x, y - j, n % 6 === 0 ? PRIEST : LAMP, 3.6, ramp(s, rnd(n) * 3.6, 0.8 + rnd(n) * 3.6)); } for (let n = 0; n < 70; n++) { const q = (now * 0.3 + rnd(n)) % 1, x = -100 + rnd(n + 200) * 600; ell(x + Math.sin(q * 6 + n) * 5, lerp(236, 236 - 190 * (0.5 + rnd(n + 300) * 0.5), q), 1.8, 2.6); fill(`rgba(255,220,140,${t * Math.sin(Math.PI * q)})`); }
    },
    herd({ now, s }) {
      plain(140, 0.4); yard(now, { x: 200, gy: 150, k: 0.72, ak: 0 }); altar(200, 196, 0.62, now, { fire: ramp(s, 1, 4) }); smoke(200, 156, 130, now, 1.4 * ramp(s, 2, 5)); const m = (n, x, d) => x + d * lerp(220, 0, ramp(s, (n % 8) * 0.14, 2.4 + (n % 8) * 0.2)); for (let n = 0; n < 7; n++) ox(m(n, 18 + (n % 4) * 42 + (n > 3 ? 20 : 0), -1), 216 + (n > 3 ? 20 : 0), 0.68, now * 2 + n); for (let n = 0; n < 14; n++) sheep(m(n, 238 + (n % 7) * 25 + (n > 6 ? 12 : 0), 1), 212 + (n > 6 ? 18 : 0), 0.58, now * 2 + n, 0); for (let n = 0; n < 9; n++) { sheep(-110 - n * 34, 226 + (n % 2) * 16, 0.62, now + n, 0); sheep(440 + n * 34, 226 + (n % 2) * 16, 0.62, now + n, 0); } for (let n = 0; n < 12; n++) fade(ramp(s, 3 + n * 0.22, 3.6 + n * 0.22), () => goat(40 + (n % 6) * 62 + (n > 5 ? 26 : 0), 264 + (n > 5 ? 16 : 0), 0.86, 0, n % 2 ? '#5a4634' : '#3c332e')); // 前排十二只公山羊，一个支派一只
    },
    turns({ now, s }) {
      const q = (now * 0.2) % 2, d = q < 1; plain(150, 0.3); yard(now, { x: 200, gy: 200, k: 1.2, ak: 0 }); for (let G = 0; G < 4; G++) { const on = Math.floor(now * 0.5) % 4 === G, a = on ? 1 : 0.42, X = 60 + G * 93; if (on) haze(X, 254, 54, 34, 0.8, WARM); for (let n = 0; n < 9; n++) one(X + Math.cos(n * 2.4) * 9 * Math.sqrt(n), 254 + Math.sin(n * 2.4) * 5 * Math.sqrt(n), PRIEST, 4.4, a); } for (let n = 0; n < 6; n++) { const G = Math.floor(now * 0.5) % 4, u = (now * 0.5) % 1; one(lerp(60 + G * 93, 200, u) + (n - 2.5) * 9 * (1 - u * 0.5), lerp(236, 204, u), PRIEST, 4, Math.sin(Math.PI * u)); } void d; S.scroll(336, 84, 92, 60, { t: 1, rows: 4 }); void s;
    },
    pass({ now, s }) {
      plain(150); const t = ramp(s, 0.3, 4); { const y = lerp(120, 48, t); ell(330, y, 17, 17); fill('#f1e2b8'); haze(330, y, 60, 50, 0.7, '240,226,184'); } jeru(200, 226, 1.04, now, { homes: 1, wall: 0, temple: 1 }); for (let n = 0; n < 18; n++) { const u = ramp(s, 1 + n * 0.2, 2 + n * 0.2), x = 18 + (n % 9) * 45; one(x + (rnd(n) - 0.5) * 18, 246 + rnd(n + 30) * 30, LAMP, 4.2, 0.3 + 0.7 * u); if (n % 3 === 1) sheep(x + 14 + rnd(n) * 18, 254 + rnd(n + 4) * 24, 0.6, now, 0); } // 十四日，月亮是圆的
    },
    eat({ now, s }) {
      S.room(218); haze(200, 200, 230, 90, 0.7, WARM); S.lamp(66, 128, 1.1, now, 1); box(48, 128, 36, 7, '#6a4a34', WOOD, 1, 1); { box(278, 92, 90, 128, '#4a3a40', '236,206,166', 0.9, 1.3); box(290, 104, 66, 116, '#101a3a', '236,206,166', 1, 1.6); ell(336, 128, 8, 8); fill('#f1e2b8'); for (const [u, w] of [[296, 24], [324, 28]]) house(u + w / 2, 214, w, 20, 1); box(272, 84, 102, 9, '#7a5638', WOOD, 1, 1.2); } S.table(200, 252, 210, 28); S.platter(200, 222, 44); for (const [u, r] of [[176, -0.12], [200, 0.1], [222, -0.05]]) at(u, 217, r, () => { seg(6, -2, 19, -7, '244,232,206', 1, 2.6); shape([[-12, 2], [-13, -7, -3, -9], [8, -9, 10, -1], [2, 5, -12, 2]]); g.closePath(); fill('#9a5c34'); ink('250,206,150', 1, 1); }); for (const x of [120, 144, 256, 280]) flat(x, 221, 0.9); for (let n = 0; n < 11; n++) one(80 + n * 24, 264 + (n % 2) * 8, LAMP, 5); for (let n = 0; n < 4; n++) { const u = ramp(s, 0.8 + n * 0.8, 3 + n * 0.8); one(lerp(322, 330 - n * 26, u), lerp(200, 240 + (n % 2) * 3, u), JOIN, 6, cl(u * 5)); } // 外头来的人也进来同吃
    },
    seven({ now, s }) {
      plain(150, 0.4); yard(now, { x: 200, gy: 190, k: 1.1, ak: 0 }); const u = cl((s - 0.4) / 6) * 7; for (let n = 0; n < 7; n++) { const x = 38 + n * 54, a = cl(u - n); box(x - 19, 236, 38, 8, '#6a4a34', WOOD, 1, 1.1); if (a > 0) { fade(a, () => { flat(x, 232, 1.5); haze(x, 224, 32, 26, 0.7 * a); }); } } for (let n = 0; n < 60; n++) { const x = -160 + ((n * 0.618034) % 1) * 720, j = Math.max(0, Math.sin(now * 4 + n * 1.7)) * 4; one(x, 256 + rnd(n) * 26 - j, n % 7 === 0 ? JOIN : n % 5 === 0 ? PRIEST : LAMP, 3.8); } grace(200, 170, 0.5, now, 90); void at; void camel; void courier; void crate; void first; void TAU; void kingOf; void home;
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
