// 《利未记》第 13 章故事版的画面：祭司怎样查看皮肤病，和衣服上的霉斑。
// 不画身体、皮肤和病处：来看的人 = 一点蓝白的光；查看 = 祭司（橙）把手里的油灯移近；隔离 = 帐篷的帘子放下来，天上的太阳一天留下一个。
// 头发只画剃下来、梳下来的几缕；衣服上的斑画在布上。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { BRONZE } from './exodus-26.js';
import { crafts } from './legacy/exodus-35.js';
import { dwell } from './leviticus-12.js';

const RND = (() => { const r = seeded(1313); return Array.from({ length: 900 }, () => r()); })();

/** 第 14 章也用：剃刀、剪下的头发、梳子 */
export function hairProps(K) {
  const { g, at, ell, fill, ink, seg } = K, D = dwell(K), { quad, shape } = D;
  /** 青铜剃刀：扁宽的刀片接短木柄 */
  const razor = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[2, -7], [26, -12, 48, -10], [56, -4, 48, 8], [26, 6, 2, 5]]); g.closePath(); fill('#8a4a2c'); ink('255,214,170', 1, 1.4); shape([[8, 4], [28, 5, 47, 6]]); ink('255,236,206', 0.9, 1.3); seg(2, -1, -26, 1, '60,38,28', 1, 7.4); seg(2, -1, -26, 1, WOOD, 1, 5); for (const u of [-18, -8]) seg(u, -3, u, 4, BRONZE, 1, 1.5); });
  /** 一缕头发，(x, y) 是中间 */
  const lock = (x, y, k, rot, c, n = 9, thin = 1) => at(x, y, rot, () => { g.scale(k, k); for (let m = 0; m < n; m++) { const v = (m - n / 2) * 2, b = 9 + RND[m] * 9; shape([[-34 + RND[m + 9] * 8, v], [-12, v - b, 4, v + 1], [18, v + b * 0.8, 36 - RND[m + 20] * 9, v - 3 + RND[m + 30] * 7]]); ink(c, 0.95, thin); } });
  /** 双面的木梳 */
  const comb = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); quad([[-26, -7], [26, -7], [26, 7], [-26, 7]], '#8a6238', '255,226,170', 1, 1.3); for (let n = 0; n <= 16; n++) seg(-25 + n * 3.12, 7, -25 + n * 3.12, 20, '232,196,140', 1, 1.5); for (let n = 0; n <= 28; n++) seg(-25 + n * 1.78, -7, -25 + n * 1.78, -18, '232,196,140', 0.95, 0.9); for (const u of [-12, 0, 12]) { ell(u, 0, 2, 2); ink('90,58,34', 1, 1); } });
  return { ...D, comb, lock, razor };
}

export const BEATS = [
  { at: '就要把他带到祭司亚伦那里', set: 'come', dur: 7, p: { on: 1 } },
  { at: '祭司不治病，只查看', set: 'look', dur: 7, p: { on: 1 } },
  { at: '还看不准的', set: 'shut', dur: 8, p: { on: 1 } },
  { at: '第七天再看', set: 'again', dur: 8, p: { on: 1 } },
  { at: '他要洗衣服，就洁净了', set: 'wash', dur: 7.5, p: { on: 1 } },
  { at: '有的人病得久了', set: 'long', dur: 7, p: { on: 1 } },
  { at: '如果从头到脚', set: 'white', dur: 8, p: { on: 1 } },
  { at: '被火烫伤了', set: 'burn', dur: 7, p: { on: 1 } },
  { at: '亮斑停在原处', set: 'scar', dur: 7, p: { on: 1 } },
  { at: '又黄又细的毛', set: 'thin', dur: 7, p: { on: 1 } },
  { at: '那人就要剃去毛发', set: 'shave', dur: 7.5, p: { on: 1 } },
  { at: '头发如果掉了', set: 'bald', dur: 7, p: { on: 1 } },
  { at: '要穿撕破的衣服', set: 'cry', dur: 7, p: { on: 1 } },
  { at: '就要独自住', set: 'alone', dur: 8, p: { on: 1 } },
  { at: '衣服也会出这样的事', set: 'weave', dur: 7, p: { on: 1 } },
  { at: '发绿或发红的', set: 'mark', dur: 7, p: { on: 1 } },
  { at: '必须用火烧掉', set: 'fire', dur: 7.5, p: { on: 1 } },
  { at: '就把东西洗了', set: 'rinse', dur: 7.5, p: { on: 1 } },
  { at: '把那一块从衣服上', set: 'tear', dur: 7, p: { on: 1 } },
  { at: '要再洗一次', set: 'twice', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { ell, fill, ink, seg, sky } = K, H = hairProps(K), C = crafts(K), { ash, cloth, comb, day, earth, fade, far, fire, folk, glow, hide, home, inside, lamp, line, lock, longTent, mould, one, pot, priest, prints, quad, razor, rock, rows, say, shade, shape, view, water, week, wild } = H;
  const ME = (x, y, now, a = 1, r = 8) => one(x, y, LAMP, r, a, now);
  const plain = (d, y = 118) => { sky(1); K.dawn(d); far(y, 0.6); earth(y, '#262038', SAND, 0.5); };
  return {
    come: ({ s, now }) => { plain(0.24); rows(138, 0.7, 0.62, (x) => x > 240); rows(168, 0.7, 0.74, (x) => x > 160); const q = ramp(s, 0, 5), x = lerp(60, 212, q); prints((t) => [lerp(10, 206, t), 244], q, LAMP, 1.2, 0.08); folk(x - 26, 206, 1, 5); ME(x, 216, now, 0.62); folk(x + 6, 194, 1, 5); priest(lerp(380, 296, q), 206, now, { k: 1.3, r: 10 }); },
    look: ({ s, now }) => { inside(224); const q = ramp(s, 0.4, 4.6), x = lerp(330, 206, q), y = lerp(150, 190, q) - Math.sin(q * Math.PI) * 10; glow(x, y - 20, 150, 0.35 + 0.25 * q, GOLD); ME(118, 172, now, 0.55 + 0.35 * q, 15); lamp(x, y, 1.9, now, 1); one(x + 62, y - 26, AARON, 13, 1, now); one(372, 196, AARON, 6, 0.9, now); },
    shut: ({ s, now }) => { plain(0.2, 134); const c = ramp(s, 0.6, 3), i = ramp(s, 0, 1.2); home(200, 236, 2.6, 0.8, c); fade(1 - c, () => ME(lerp(300, 200, i), lerp(230, 214, i), now, 0.7)); one(lerp(330, 356, c), 226, AARON, 8.4, 1, now); week(ramp(s, 2.8, 7.6), 7); },
    again: ({ s, now }) => { const o = ramp(s, 0.2, 1.4) * (1 - ramp(s, 3.6, 5)); plain(0.4, 134); home(200, 236, 2.6, 0.8, 1 - o); fade(o, () => ME(180, 212, now, 0.7)); const q = ramp(s, 0, 1.4), b = ramp(s, 4, 6); priest(lerp(lerp(390, 250, q), 350, b), 208, now, { k: 1.4, r: 9 }); week(1, 7, { a: 0.55, r: 6, top: 0, base: 56 }); week(ramp(s, 4.2, 7.6), 7, { top: 40, base: 100, x0: 48, x1: 352 }); },
    wash: ({ s, now }) => { plain(0.5); rows(142, 0.8, 0.7, (x) => x < 200); const q = ramp(s, 0.2, 2.6), w = ramp(s, 3.6, 6.8); water(98, 208, 1.35, now); line(20, 128, 176, 128, 92); fade(q, () => { cloth(36, 131, 54, 52, now, { drip: 1 - w }); cloth(106, 131, 52, 46, now + 1, { drip: 1 - w, stripe: '238,100,86' }); }); prints((t) => [lerp(170, 306, t), 252 - t * 40], w, LAMP, 1.3, 0.1); glow(lerp(164, 312, w), lerp(206, 186, w), 60, 0.6 * q, GOLD); ME(lerp(164, 312, w), lerp(206, 186, w), now, 1); for (const [x, y] of [[334, 176], [356, 190], [340, 204]]) folk(x, y, 1, 4.6); },
    long: ({ s, now }) => { plain(0.12); rows(134, 0.6, 0.5, (x) => x > 160); home(116, 214, 1.4, 0.2, 0); home(346, 178, 0.92, 0.7); const q = ramp(s, 0.2, 6); prints((t) => [lerp(-20, 316, t), 254 - Math.max(0, t - 0.4) * 110], q, LAMP, 1.4, 0.05); ME(lerp(-20, 318, q), 232 - Math.max(0, q - 0.4) * 104, now, 0.65); one(196, 184, AARON, 9, 1, now); say(206, 188, 0.4, now, AARON, 1 - ramp(s, 3, 5), 40, 12, 0.4); },
    white: ({ s, now }) => { plain(0.34); rows(140, 0.8, 0.7, (x) => x > 200); home(356, 206, 0.95, 0.4); const T = [[0, 300, 0.6, 0], [2.2, 166, 1, 1], [4.2, 268, 0.55, 0], [6.8, 120, 1, 1]]; let i = 0; while (i < 2 && s > T[i + 1][0]) i++; const q = ramp(s, T[i][0], T[i + 1][0]), x = lerp(T[i][1], T[i + 1][1], q), a = lerp(T[i][2], T[i + 1][2], q), w = lerp(T[i][3], T[i + 1][3], q); prints((t) => [lerp(306, 166, t), 246], ramp(s, 0, 2.2), LAMP, 1.3, 0.1); prints((t) => [lerp(166, 274, t), 256], ramp(s, 2.2, 4.2), LAMP, 1.3, 0.12); prints((t) => [lerp(268, 124, t), 266], ramp(s, 4.2, 6.8), LAMP, 1.3, 0.1); glow(x, 218, 76, 0.75 * w, '250,250,255'); one(x, 218, w > 0.5 ? '255,255,255' : LAMP, 10, a, now); priest(214, 176, now, { k: 1, r: 8 }); },
    burn: ({ s, now }) => { inside(206); for (const [u, h] of [[-58, 20], [56, 22], [-34, 14], [30, 15]]) rock(118 + u, 246, 34, h, '#4a4356'); fire(118, 240, 2.1, now, 1 - 0.6 * ramp(s, 1.4, 5)); pot(204, 254, 48); const q = ramp(s, 0.4, 4.6); ME(lerp(176, 238, ramp(s, 0, 1.6)), 172, now, 0.7, 10); const x = lerp(430, 290, q); lamp(x - 34, 186, 1.5, now, 1); one(x, 170, AARON, 11, 1, now); },
    scar: ({ s, now }) => { plain(0.44); const q = ramp(s, 0.6, 5.4); ash(70, 248, 26, 1); H.fume(70, 238, 90 * (1 - q * 0.8), 14, now, 0.7 * (1 - q)); glow(70, 244, 50, 0.4 * (1 - q)); home(330, 196, 1.6, 0.9); prints((t) => [lerp(110, 272, t), 254 - t * 30], q, LAMP, 1.3, 0.09); glow(lerp(110, 276, q), lerp(214, 186, q), 70, 0.6 * q, GOLD); ME(lerp(110, 276, q), lerp(214, 186, q), now, lerp(0.7, 1, q)); for (const [x, y] of [[312, 184], [340, 180], [358, 192]]) folk(x, y, 1, 4.6); one(168, 172, AARON, 8.4, 1, now); },
    thin: ({ s, now }) => { inside(170); const q = ramp(s, 0.8, 4.8); quad([[28, 262], [372, 262], [342, 186], [58, 186]], '#8f887c', '240,232,212', 1, 1.6); for (let n = 1; n < 9; n++) K.seg(28 + n * 38 + (5 - n) * 0.5, 261, 58 + n * 31.4, 187, '70,64,82', 0.35, 1); lock(124, 226, 1.5, 0.05, '26,20,30', 13, 2.4); lock(284, 226, 1.35, -0.08, '236,196,92', 7, 1.1); const x = lerp(130, 292, q); glow(x, 190, 100, 0.6, GOLD); lamp(x, 172, 1.6, now, 1); one(x + 44, 142, AARON, 11, 1, now); ME(60, 134, now, 0.7, 9); },
    shave: ({ s, now }) => { plain(0.34, 112); shade(210, 254, 150, 12); quad([[70, 262], [356, 262], [330, 214], [96, 214]], '#5a5470', '196,190,220', 1, 1.4); const q = ramp(s, 0.2, 6.4); for (let n = 0; n < 17; n++) { const t = cl(q * 5.4 - n * 0.27); if (t <= 0) continue; const x = 128 + RND[n] * 170, y = 226 + RND[n + 30] * 26; lock(x + (1 - t) * 20 * Math.sin(n + t * 5), lerp(110, y, t * t), 0.62, RND[n + 60] * 3 + (1 - t) * 2, n % 3 ? '34,26,34' : '76,54,44', 5, 2); } razor(206 + Math.sin(Math.min(s, 6.4) * 2.4) * 34, 146, 1.35, -0.5); ME(110, 150, now, lerp(0.65, 1, q), 10); one(330, 150, AARON, 9, 1, now); home(48, 146, 0.62, 0.4, 1); },
    bald: ({ s, now }) => { plain(0.5, 114); for (let n = 0; n < 9; n++) { const t = (now * 0.12 + n * 0.11) % 1, a = Math.sin(Math.PI * t); shape([[80 + t * 330, 70 + n * 12], [110 + t * 330, 60 + n * 12 + Math.sin(n) * 8, 150 + t * 330, 68 + n * 12]]); ink('206,220,250', 0.4 * a, 1.1); } shade(130, 252, 74, 8); comb(126, 224, 2, -0.18); for (let n = 0; n < 9; n++) { const t = ramp(s, 0.4 + n * 0.5, 4 + n * 0.4); lock(lerp(116 + n * 5, 230 + n * 24, t), lerp(228, 76 + (n % 4) * 26, t) + Math.sin(now * 2 + n) * 3, 0.8, n * 0.5 + t * 2, '150,116,96', 3, 1.7); } home(326, 212, 1.5, 0.9); ME(286, 208, now, 1, 9); for (const [x, y] of [[318, 200], [344, 204]]) folk(x, y, 1, 4.6); glow(286, 208, 60, 0.5, GOLD); },
    cry: ({ s, now }) => { plain(0.06); rows(130, 0.6, 0.5, (x) => x < 190); const q = ramp(s, 1.4, 5), w = 15 * ramp(s, 0, 1.6); shade(116, 256, 110, 9); quad([[28, 256], [204, 256], [186, 200], [46, 200]], '#8b8270', '240,230,206', 1, 1.6); for (let n = 1; n < 9; n++) seg(28 + n * 19.5, 255, 46 + n * 15.6, 201, '60,54,66', 0.4, 1); for (const v of [0.8, 0.88]) seg(lerp(46, 28, v), lerp(200, 256, v), lerp(186, 204, v), lerp(200, 256, v), '104,146,238', 0.9, 2); K.path([[112 - w, 199], [118 - w * 0.7, 208], [108 - w * 0.5, 217], [118 - w * 0.3, 226], [112, 240], [122 + w * 0.3, 226], [114 + w * 0.6, 216], [126 + w * 0.8, 208], [120 + w, 199]]); K.g.closePath(); fill('#231d33'); ink('240,230,206', 1, 1.4); for (let n = 0; n < 6; n++) seg(112 - w + n * w * 0.4, 200 + n * 5, 109 - w + n * w * 0.4, 206 + n * 5, '240,230,206', 0.8, 0.8); lock(60, 158, 1.05, 1.2, '92,72,70', 12, 2); ME(130, 150, now, 0.66, 12); say(146, 150, 0, now, LAMP, 1, 96, 20, 0.9); [[262, 176], [284, 196], [296, 160], [318, 184]].forEach(([x, y], n) => folk(lerp(x - 40, x + 60 + n * 8, q), y, 1, 5)); },
    alone: ({ s, now }) => { plain(0.04, 92); const q = ramp(s, 0.2, 5.4); H.shrine(view({ x: 74, y: 112, k: 3 }), now, { screen: 1 }); for (const [x, y, k] of [[-120, 150, 0.6], [-30, 156, 0.62], [40, 146, 0.58], [128, 150, 0.6], [-190, 190, 0.74], [-84, 196, 0.76], [2, 186, 0.7], [104, 192, 0.74], [-140, 244, 0.92], [-20, 248, 0.94], [96, 244, 0.9]]) longTent(x, y, k, 0.95); glow(60, 180, 190, 0.28, GOLD); prints((t) => [lerp(170, 306, t), 226 + Math.sin(t * 5) * 4], q, LAMP, 1.2, 0.07); home(326, 216, 1, 0.55 * q); ME(lerp(170, 300, q), lerp(214, 206, q), now, 0.8, 6.4); },
    weave: ({ s, now }) => { inside(206); const q = ramp(s, 0.2, 5.6); C.loom(34, 176, 190, 62, lerp(0.15, 0.9, q), now); hide(316, 230, 0.86); for (const [x, y, c] of [[280, 176, '#e2d8c6'], [312, 170, '#7a86c4'], [344, 178, '#c9a27a']]) { ell(x, y, 15, 12); fill(c); ink('255,248,232', 1, 1.2); for (let n = 0; n < 5; n++) { shape([[x - 13, y - 7 + n * 3.4], [x, y - 12 + n * 4.6, x + 13, y - 5 + n * 3.2]]); ink('60,54,76', 0.5, 0.9); } } one(lerp(60, 206, q), 150, LAMP, 8, 1, now); one(240, 140, LAMP, 5.4, 1, now); },
    mark: ({ s, now }) => { inside(236); const b = ramp(s, 0.2, 3), q = ramp(s, 1.6, 5.4); line(66, 68, 262, 68, 180); mould(82, 72, 72, 116, now, { big: 0.45 * b, hue: 'green' }); mould(176, 72, 70, 104, now + 1, { big: 0.45 * b, hue: 'red', c: '#b7a184', stripe: '104,146,238' }); const x = lerp(404, 300, q); glow(x - 30, 140, 120, 0.55, GOLD); lamp(x - 24, 160, 1.7, now, 1); one(x + 22, 142, AARON, 12, 1, now); },
    fire: ({ s, now }) => { plain(0.1, 122); const b = ramp(s, 0.2, 2.6), f = ramp(s, 2.8, 5.4); line(36, 82, 164, 82, 168); if (f < 0.02) mould(60, 86, 84, 112, now, { big: lerp(0.4, 1.2, b) }); else { const x = lerp(60, 246, f), y = lerp(86, 150, f) - Math.sin(f * Math.PI) * 50; fade(1 - ramp(s, 5.2, 7), () => mould(x, y, lerp(84, 70, f), lerp(112, 56, f), now, { big: 1.2 })); } fire(284, 246, 3, now, 0.7 + 0.5 * f); H.fume(284, 160, 170 * f, 50, now, f); one(214, 160, AARON, 9, 1, now); },
    rinse: ({ s, now }) => { plain(0.36, 114); const d = ramp(s, 0.2, 1.8), u = ramp(s, 3, 4.8); shade(150, 250, 104, 11); const y = 118 + 46 * d - 58 * u; mould(108, y, 84, 74, now, { big: 0.55, drip: u, sway: 0.4 }); water(150, 196, 1.9, now); if (d > 0.4 && u < 0.5) for (const r of [1, 1.5]) { ell(150, 200, 46 * r * (1 + 0.05 * Math.sin(now * 6)), 9 * r, 0, 0.1, Math.PI - 0.1); ink(LAMP, 0.9, 1.4); } ME(60, 150, now, 1, 8); home(326, 206, 1.25, 0.2, 1); week(ramp(s, 4.6, 7.2), 7, { x0: 236, x1: 392, base: 96, top: 60, r: 5 }); },
    tear: ({ s, now }) => { inside(240); line(70, 48, 300, 48, 206); const q = ramp(s, 1.4, 5.4); mould(96, 52, 150, 150, now, { big: 0.34, pale: 0.5, hue: 'red', hole: q, sway: 0.3 }); one(lerp(330, 306, q), 120, AARON, 12, 1, now); lamp(346, 214, 1.4, now, 1); },
    twice: ({ s, now }) => { const q = ramp(s, 0.4, 5.6); day(0.3 + 0.26 * q); H.sunAt(0.62, 40, 360, 20, 120); far(120, 0.7); earth(120, '#2a243a', SAND, 0.5); water(330, 214, 1.05, now); line(48, 104, 262, 104, 150); mould(66, 108, 82, 104, now, { big: 0.4, pale: q, drip: 1 - q, sway: 1.2 }); cloth(170, 108, 72, 92, now + 1, { stripe: '238,100,86', drip: 1 - q, sway: 1.2 }); glow(160, 158, 130, 0.42 * q, '255,244,206'); ME(286, 168, now, 1, 8.4); },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
void L; void R; void STRAW; void TAU;
