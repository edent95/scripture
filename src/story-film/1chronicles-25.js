// 《历代志上》第 25 章故事版的画面：三家唱歌奏乐的人，二十四班，每班十二人。
// 光：大卫 = 金，军队首领 = 稍大的蓝白带矛；亚萨和他的儿子 = 青绿，耶杜顿一家 = 嫩黄绿，希幔一家 = 淡紫（女儿 淡粉）。上帝只有从上面来的金光。
// 音乐只画从乐器散开的小光点。乐器：琴（小）、瑟（大，圆肚）、一对铜钹。这一章的 singers(K) 第 28 章也用。
import { GOLD, LAMP, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { RND } from './legacy/1chronicles-21.js';
import { lots } from './1chronicles-24.js';

export const ASAPH = '140,226,206', JEDU = '206,232,140', HEMAN = '206,184,255', GIRL = '250,196,212';
const HUE = [ASAPH, JEDU, HEMAN];

export function singers(K) {
  const S = lots(K), { haze, one } = S;
  const mus = (x, y, r, c, now, a = 1) => { haze(x, y, r * 4.6, r * 4, 0.4 * a, c); one(x, y, c, r, a, now); };
  return { ...S, mus };
}

export const BEATS = [
  { at: '选出三家人', set: 'three', dur: 7.5, p: {} },
  { at: '弹琴、鼓瑟、敲钹，说预言', set: 'play', dur: 9, p: {} },
  { at: '亚萨照着王的旨意说预言', set: 'asaph', dur: 7.5, p: {} },
  { at: '耶杜顿带着六个儿子', set: 'jedu', dur: 7.5, p: {} },
  { at: '希幔是王的先见', set: 'heman', dur: 8, p: {} },
  { at: '用钹、瑟、琴来事奉', set: 'song', dur: 8, p: {} },
  { at: '数目是二百八十八人', set: 'many', dur: 8, p: {} },
  { at: '老师和学生一样」。', set: 'alike', dur: 8, p: {} },
  { at: '第一签落在亚萨一家的约瑟', set: 'first', dur: 8, p: {} },
  { at: '签一支接一支抽下去', set: 'draws', dur: 8.5, p: {} },
  { at: '最后，第二十四签落在', set: 'last', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { sky } = K;
  const S = singers(K), { above, cymbals, david, day, dots, draw, elder, fade, haze, holyTent, houseLines, land, lyre, mus, nevel, one, room, shard, spear, tune, urn, village } = S;
  // 二百八十八个人的位置：山坡上散开，前面大、后面小
  const HILL = (() => { const out = []; for (let m = 0; m < 288; m++) { const q = ((m + 0.5) / 288) ** 0.82, y = lerp(142, 284, q), u = (m * 0.6180339887 + RND[m] * 0.03) % 1; out.push([lerp(-60, 460, u) + (RND[m + 600] - 0.5) * 26, y + (RND[m + 300] - 0.5) * 11, lerp(2.1, 4, q), m]); } return out; })();
  return {
    three({ now, s }) { day(0.45); land(156); S.zion(200, 186, 0.6, now, { lit: 0.7 }); david(200, 206, 12, now); for (const [x, e] of [[150, -1], [252, 1], [276, 1]]) { elder(x, 208, now); spear(x + e * 8, 222, 48); } const t = ramp(s, 0.4, 2.4), k = ramp(s, 2.2, 5.4); for (let n = 0; n < 40; n++) { const x = 10 + (n * 61.8) % 380, y = 226 + RND[n] * 12; one(x, y, LAMP, 4, lerp(0.9, 0.35, t), now); } for (let i = 0; i < 3; i++) for (let n = 0; n < 5; n++) { const X = 72 + i * 128 + (n - 2) * 17, x0 = 20 + ((n * 5 + i) * 73) % 360; mus(lerp(x0, X, k), lerp(232, 262 + (n % 2) * 9, k), 6, HUE[i], now, lerp(0.5, 1, t)); } fade(ramp(s, 4.6, 6.6), () => { cymbals(72, 236, 0.62, 0.7); lyre(200, 246, 0.6, now, 0); nevel(328, 248, 0.5, now, 0); }); },
    play({ now, s }) { sky(1); const Q = (n) => ramp(s, 0.2 + n * 2.1, 2 + n * 2.1); above(200, Q(2), now); land(222); fade(lerp(0.2, 1, Q(0)), () => { haze(72, 200, 80, 70, 0.7 * Q(0), JEDU); lyre(72, 254, 1.75, now, Q(0)); }); fade(lerp(0.2, 1, Q(1)), () => { haze(200, 180, 90, 90, 0.7 * Q(1), HEMAN); nevel(200, 258, 1.9, now, Q(1)); }); fade(lerp(0.2, 1, Q(2)), () => { haze(330, 206, 80, 70, 0.7 * Q(2), ASAPH); cymbals(330, 210, 1.75, 0.5 + 0.5 * Math.sin(now * 3.6)); }); tune(72, 170, now, Q(0), JEDU, undefined, 120); tune(200, 140, now + 3, Q(1), HEMAN, undefined, 120); tune(330, 170, now + 5, Q(2), ASAPH, undefined, 120); },
    asaph({ now, s }) { sky(1); land(176); S.cedarHouse(322, 212, 0.86, now, { lit: 0.8 }); david(356, 126, 5.5, now); dots((q) => [lerp(346, 138, q), lerp(130, 208, q) - Math.sin(q * Math.PI) * 26], ramp(s, 0.4, 2.4), GOLD, 24, 2.2); const t = ramp(s, 2.2, 4); mus(118, 222, 12, ASAPH, now); cymbals(160, 240, 1.1, 0.5 + 0.5 * Math.sin(now * 3.6) * t); for (let n = 0; n < 4; n++) { const x = 50 + n * 48, k = ramp(s, 3 + n * 0.5, 4 + n * 0.5); mus(x, 272 - (n % 2) * 7, 7, ASAPH, now, lerp(0.45, 1, k)); } tune(160, 216, now, t, ASAPH, undefined, 130); },
    jedu({ now, s }) { sky(1); const t = ramp(s, 0.4, 5.4); above(200, 0.4 + 0.6 * t, now); land(190); mus(200, 214, 12, JEDU, now); lyre(200, 278, 1, now, 1); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, i = Math.floor(n / 2), x = 200 + e * (62 + i * 50), y = 226 + i * 8, k = ramp(t, n * 0.13, n * 0.13 + 0.25); mus(x, y, 7.4, JEDU, now, lerp(0.3, 1, k)); lyre(x, y + 44, 0.62, now, k); tune(x, y + 4, now + n, k, JEDU, undefined, 90); } tune(200, 218, now, 1, JEDU, undefined, 150); },
    heman({ now, s }) { sky(1); const t = ramp(s, 0.2, 2.2), k = ramp(s, 2.4, 6.8); above(96, t, now); land(180); mus(96, 212, 13, HEMAN, now); dots((q) => [96 + Math.sin(q * 6) * 5, lerp(20, 196, q)], t, GOLD, 16, 2.4); for (let n = 0; n < 17; n++) { const q = ramp(k, n / 20, n / 20 + 0.14), girl = n > 13, r = Math.floor((girl ? n - 14 : n) / 5), x = girl ? 236 + (n - 14) * 44 : 176 + (n % 5) * 42 + r * 14 + (RND[n] - 0.5) * 9, y = girl ? 272 : 196 + r * 24 + (RND[n + 20] - 0.5) * 7; if (q > 0) mus(lerp(108, x, q), lerp(216, y, q), 6.4, girl ? GIRL : HEMAN, now, q); } },
    song({ now, s }) { sky(1); land(170); const t = ramp(s, 0.6, 5.4); houseLines(146, 194, 1.2, { a: lerp(0.5, 1, t), body: 0.6, lit: 0.3 + 0.7 * t }); for (let i = 0; i < 3; i++) for (let n = 0; n < 6; n++) { const x = 34 + i * 132 + (n % 3) * 34 + (n > 2 ? 14 : 0), y = 216 + Math.floor(n / 3) * 20; mus(x, y, 5.6, HUE[i], now); if (i === 2 && n === 5) mus(x + 24, y - 8, 5.6, GIRL, now); } cymbals(66, 272, 0.7, 0.5 + 0.5 * Math.sin(now * 3.6)); nevel(200, 288, 0.72, now, 1); lyre(334, 284, 0.72, now, 1); for (let i = 0; i < 3; i++) tune(66 + i * 134, 244, now + i * 2, lerp(0.4, 1, t), HUE[i], undefined, lerp(60, 170, t)); },
    many({ now, s }) { sky(1); land(134); houseLines(180, 138, 0.4, { a: 0.8, body: 0.5, lit: 0.6 }); const t = ramp(s, 0.2, 6.6); for (const [x, y, r, m] of HILL) { const c = HUE[(m * 7) % 3], q = cl(t * 1.12 * 288 - (287 - m)); one(x, y, q > 0.5 ? c : LAMP, r, lerp(0.16, 1, q), now); } },
    alike({ now, s }) { room(now, {}); urn(200, 270, 1.15, now); const t = ramp(s, 0.6, 3.2), k = ramp(s, 3.6, 6); mus(52, 206, 15, HEMAN, now); nevel(100, 236, 0.9, now, 0); mus(350, 214, 7.5, HEMAN, now); lyre(312, 232, 0.6, now, 0); for (const e of [-1, 1]) if (t > 0) { const [x, y] = draw(t, 200, 200, 200 + e * 108, 270); haze(x, y, 44, 36, 0.9); shard(x, y, 1.45, e * 0.12, 7); } haze(52, 206, 90, 70, 0.7 * k); haze(350, 214, 90, 70, 0.7 * k); },
    first({ now, s }) { sky(1); land(170); village(320, 176, 0.4, 0.5, now, 0.2); urn(46, 262, 1.1, now); for (let i = 0; i < 2; i++) { const q = ramp(s, 0.3 + i * 3.2, 1.8 + i * 3.2), k = ramp(s, 1.7 + i * 3.2, 3.6 + i * 3.2), cx = 160 + i * 150; if (q > 0) { const [x, y] = draw(q, 46, 192, cx, 274); haze(x, y, 34, 28, 0.7); shard(x, y, 1.25, lerp(-1.2, 0.1, q), i + 2); } for (let m = 0; m < 12; m++) { const a = (m / 12) * TAU + 0.3, o = ramp(k, m / 16, m / 16 + 0.25), rr = 0.85 + 0.3 * RND[m + i * 12]; mus(cx + Math.cos(a) * 54 * rr, 222 + Math.sin(a) * 24 * rr, m ? 5 : 8, i ? JEDU : ASAPH, now, o); } tune(cx, 214, now + i * 3, ramp(k, 0.8, 1), i ? JEDU : ASAPH, undefined, 100); } },
    draws({ now, s }) { sky(1); land(120); const f = cl((s - 0.2) / 7.4) * 24.6; urn(200, 286, 0.95, now); for (let c = 0; c < 24; c++) { const r = Math.floor(c / 8), m = c % 8, z = lerp(0.62, 1, r / 2), X = 200 + (m - 3.5) * lerp(46, 62, r / 2) + (RND[c + 60] - 0.5) * 14, Y = [142, 178, 222][r] + (RND[c + 90] - 0.5) * 10, order = (c * 7) % 24, q = cl(f - order); if (q > 0 && q < 1) { const [x, y] = draw(q, 200, 228, X, Y); shard(x, y, 0.85, q * 5, c); } if (q >= 1) for (let n = 0; n < 12; n++) { const a = n * 2.4, d = Math.sqrt((n + 0.5) / 12); one(X + Math.cos(a) * 19 * d * z, Y + Math.sin(a) * 11 * d * z, HUE[order % 3], 2.7 * z, 1, now); } } },
    last({ now, s }) { const u = cl(s / 9); sky(1); K.dawn(0.65 * Math.max(0, Math.sin(u * TAU * 0.75))); land(150); holyTent(200, 206, 0.92, now, { lit: 0.9 }); const act = Math.min(23, Math.floor(u * 24.5)); for (let c = 0; c < 24; c++) { const a = -Math.PI * 0.5 + (c / 24) * TAU, X = 200 + Math.cos(a) * 178, Y = 214 + Math.sin(a) * 62, on = c <= act ? 1 : 0.28; if (Math.abs(X - 200) < 96 && Y < 190) { for (let n = 0; n < 12; n++) { const b = n * 2.4, d = Math.sqrt((n + 0.5) / 12); one(X + Math.cos(b) * 12 * d, Y - 6 + Math.sin(b) * 6 * d, HUE[c % 3], 1.7, on, now); } } else for (let n = 0; n < 12; n++) { const b = n * 2.4, d = Math.sqrt((n + 0.5) / 12); one(X + Math.cos(b) * 19 * d, Y + Math.sin(b) * 10 * d, HUE[c === 23 ? 2 : c % 3], c === act ? 3.6 : 2.6, on, now); } if (c === act) { haze(X, Y, 50, 34, 1.1, '255,232,180'); tune(X, Y - 6, now, 1, '255,232,180', undefined, 74); } } },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
