// 《历代志下》第 15 章故事版的画面：先知迎着王，坛修好了，全犹大全心起誓，吹号吹羊角。
// 光：亚撒 = 青加窄金额带，亚撒利雅 = 淡绿，玛迦太后 = 玫红，祭司 = 近白，犹大人 = 蓝白，从北边来的人 = 淡橙、淡绿、浅紫。上帝只有从上面来的金光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASA, MAACAH, PRIEST, RND, SHEMAIAH, STONE, WOOD, judah } from './2chronicles-10.js';

const TRIBES = [LAMP, '250,210,160', '190,230,200', '212,196,250'];

export const BEATS = [
  { at: '他就出城去迎亚撒', set: 'meet', dur: 7.5, p: {} },
  { at: '你们若寻求他', set: 'seek', dur: 7.5, p: {} },
  { at: '没有教导人的祭司', set: 'without', dur: 8, p: {} },
  { at: '彼此碾碎', set: 'crushed', dur: 7.5, p: {} },
  { at: '你们要刚强', set: 'strong', dur: 7.5, p: {} },
  { at: '重新修好殿廊前面', set: 'altar', dur: 8, p: {} },
  { at: '从北边以法莲', set: 'join', dur: 8, p: {} },
  { at: '献上七百头牛', set: 'herd', dur: 7.5, p: {} },
  { at: '他们立了约', set: 'covenant', dur: 8, p: {} },
  { at: '大声向耶和华起誓', set: 'horns', dur: 8, p: {} },
  { at: '犹大众人都欢喜', set: 'joy', dur: 8, p: {} },
  { at: '在汲沦溪边烧了', set: 'kidron', dur: 8, p: {} },
  { at: '只是高处还没有除掉', set: 'heart', dur: 7.5, p: {} },
  { at: '都带进上帝的殿里', set: 'gifts', dur: 7.5, p: {} },
  { at: '作王第三十五年', set: 'peace', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, seg, sky } = K;
  const S = judah(K), { above, ashlar, blast, box, curve, day, fade, fire, fort, haze, idol, jeru, king, land, mob, one, parch, pts, road, shape, sheep, smoke, spear, trumpet, veil, who, wild, words } = S;
  /** 粗石：有棱角、底宽顶窄，不是圆头的碑 */
  const rough = (x, y, k, rot = 0) => K.at(x, y, rot, () => { const { g, path, fill, ink } = K; g.scale(k, k); path([[-14, 0], [-12, -13], [-8, -17], [-7, -33], [-2, -45], [3, -38], [5, -25], [10, -19], [14, 0]]); g.closePath(); fill('#565d78'); ink('226,220,206', 1, 1.3); path([[-2, -45], [-1, -27], [-5, -14], [-3, 0]]); ink('226,220,206', 0.4, 0.9); path([[-1, -27], [5, -25]]); ink('226,220,206', 0.4, 0.9); });
  const asa = (x, y, r, now, a = 1) => king(x, y, r, now, ASA, a), aza = (x, y, r, now, a = 1) => who(x, y, r, now, SHEMAIAH, a);
  const tribes = (P, now, r = 5.2) => P.forEach(([x, y], n) => one(x, y, TRIBES[n % 4], r * (0.88 + 0.24 * RND[n + 7]), 1, now));
  const green = (y, c = '#2a4a42') => { g.fillStyle = c; g.fillRect(L, y, R - L, 400); };
  return {
    meet({ now, s }) {
      day(0.4); land(146); green(148, '#2c3c48'); jeru(56, 182, 0.5, now, { lit: 1 }); const P = curve([84, 188], [130, 260], [240, 250], [430, 232]); road(P, 12, 36, 0.8); const t = ramp(s, 1.6, 6.4); above(lerp(96, 178, t), ramp(s, 0.2, 1.8), now, -80); const [x, y] = P(0.5 * t); aza(x, y - 8, lerp(7, 13, t), now); const u = lerp(470, 300, t); asa(u, 226, 13.5, now); mob(pts(20, u + 62, 232, 40, 22, 4), now, { r: 5 }); S.olive(330, 178, 0.9, now); S.olive(230, 174, 0.8, now);
    },
    seek({ now, s }) {
      sky(1); wild(170); aza(70, 214, 13, now); words(80, 206, 250, 224, SHEMAIAH, now, ramp(s, 0.2, 1.2) * (1 - 0.6 * ramp(s, 5, 7)), 20, 40); const k = ramp(s, 1.6, 6); above(290, k, now); for (let n = 0; n < 34; n++) { const go = n % 5 !== 0, x = 200 + RND[n] * 150, y = 206 + RND[n + 40] * 56; one(go ? lerp(x, 290 + (x - 275) * 0.5, k) : x + 110 * k * (0.4 + RND[n + 80]), go ? lerp(y, 196 + (y - 206) * 0.6, k) : y + 6 * k, LAMP, 5.2, go ? 1 : 1 - 0.72 * k, now); } asa(lerp(250, 290, k), lerp(212, 188, k), 13, now); // 寻求的走进光里，离开的暗下去
    },
    without({ now, s }) {
      const k = ramp(s, 0.6, 5.6); sky(1); land(170); S.solTemple(200, 200, 1.1, now, 0.6 * (1 - k)); S.deadLamp(92, 246, 1.5, now, k); seg(60, 247, 124, 247, WOOD, 1, 2); at(306, 240, 0.08, () => { parch(0, 0, 90, 34, 0, 0); }); for (let n = 0; n < 70; n++) { const q = ramp(k, RND[n] * 0.7, RND[n] * 0.7 + 0.3); ell(264 + RND[n + 90] * 86, lerp(200, 232 + RND[n + 160] * 18, q), 1.1, 0.9); fill(`rgba(196,184,170,${0.8 * q})`); } mob(pts(12, 200, 236, 60, 14, 9), now, { r: 5, a: 0.6 - 0.2 * k }); veil(0.34 * k); // 灯灭了，书卷上没有字，落着灰
    },
    crushed({ now, s }) {
      day(0.05); wild(134); const n0 = Math.sin(s * 1.6) * 5; for (const [x, e] of [[74, 1], [326, -1]]) { fort(x, 214, 0.86, 1, now, 0.4); fire(x - e * 20, 178, 1.1 * ramp(s, 1.6 + (e < 0 ? 1.4 : 0), 4 + (e < 0 ? 1.2 : 0)), now); smoke(x - e * 20, 168, 110, now, ramp(s, 2, 5), 1.6); } for (const e of [-1, 1]) for (let n = 0; n < 30; n++) { const t = ramp(s, 0, 3.4), x = 200 + e * (lerp(110, 14, t) + RND[n + (e > 0 ? 40 : 90)] * 74) + n0, y = 196 + RND[n + (e > 0 ? 140 : 190)] * 70; one(x, y, e > 0 ? '232,150,120' : '190,186,236', 5, 1, now); if (n % 4 === 0) spear(x - e * 4, y + 4, 30, 1, -e * 0.6); }
    },
    strong({ now, s }) {
      const k = ramp(s, 1, 5.4); day(0.2 + 0.4 * k); land(150); green(152, '#2c3c48'); aza(96, 224, 13, now); words(108, 216, 208, 210, SHEMAIAH, now, ramp(s, 0, 1), 14, 26); above(230, 0.6 * k, now); asa(230, lerp(228, 212, k), lerp(9, 16, k), now, lerp(0.7, 1, k)); for (let n = 0; n < 26; n++) { const x = 268 + RND[n + 10] * 130, y = 200 + RND[n + 60] * 64; one(x, lerp(y + 6, y, k), LAMP, lerp(3.4, 6, k), lerp(0.5, 1, k), now); } haze(250, 214, 150, 70, 0.7 * k, ASA);
    },
    altar({ now, s }) {
      S.courtyard(now, { y: 178, k: 1.1, lit: 1, dayK: 0.3 }); const t = ramp(s, 0.4, 5.4), f = ramp(s, 5.4, 7); at(300, 252, 0, () => { const rows = 6, h = 11; g.save(); g.beginPath(); g.rect(-70, -rows * h * Math.max(0.18, t) - 2, 140, 200); g.clip(); ashlar(-52, 52, 0, rows, h, 4, 2.2); g.restore(); fade(ramp(s, 4.6, 5.6), () => { for (const e of [-1, 1]) { shape([[e * 52, -66], [e * 54, -78], [e * 40, -66]]); g.closePath(); fill('#6a7694'); ink(STONE, 1, 1.3); } }); if (f > 0) { fire(0, -66, 2.1 * f, now, f); smoke(0, -90, 90, now, f, 1.5); haze(0, -80, 110, 80, f); } }); for (let n = 0; n < 8; n++) { const q = ((s * 0.34 + n / 8) % 1), on = s < 5 ? 1 : 0; one(lerp(150, 238, on ? q : 0.4 + n * 0.07), 236 + (n % 3) * 12, LAMP, 5.6, 1, now); if (on && n % 2) S.block(lerp(150, 238, q) + 12, 248 + (n % 3) * 8, 0.66); } for (const [x, r] of [[34, 0.9], [66, -1.1]]) at(x, 256, r, () => idol(0, 0, 0.7, 1)); asa(196, 214, 12, now);
    },
    join({ now, s }) {
      day(0.45); land(140); green(142, '#2f4046'); jeru(200, 178, 0.6, now, { lit: 1 }); const W = [curve([-80, 170], [40, 170], [90, 220], [176, 222]), curve([200, 330], [150, 290], [240, 250], [204, 232]), curve([480, 164], [360, 168], [320, 220], [226, 222])]; for (const P of W) road(P, 22, 14, 0.6); W.forEach((P, m) => { for (let n = 0; n < 17; n++) { const q = cl(ramp(s, 0.2, 7) * 1.35 - n * 0.032), [x, y] = P(q), e = q * q; if (q > 0) one(x + (RND[n + m * 20] - 0.5) * lerp(24, 74, e), y + (RND[n + m * 20 + 70] - 0.5) * lerp(12, 44, e), TRIBES[m + 1], 5, 1, now); } }); mob(pts(24, 200, 230, 60, 14, 9), now, { r: 5 }); asa(200, 212, 12.5, now); above(200, 0.7 * ramp(s, 3, 6), now);
    },
    herd({ now, s }) {
      S.courtyard(now, { y: 168, k: 0.98, lit: 1, dayK: 0.45, altar: 200 }); const t = ramp(s, 0, 7), w = t < 1 ? now * 4 : 0; for (let n = 0; n < 5; n++) S.ox(lerp(-300, 26, t) + n * 78, 218, 0.6, w + n); for (let n = 0; n < 18; n++) sheep(lerp(430, 14, t) + (n % 9) * 44 + (n > 8 ? 20 : 0), 244 + (n > 8 ? 20 : 0), 0.58, t < 1 ? now * 5 + n : n, 0); tribes(pts(18, 200, 184, 190, 6, 8), now, 4.6);
    },
    covenant({ now, s }) {
      sky(1); land(166); S.solTemple(200, 176, 0.62, now, 1); const k = ramp(s, 2.4, 6); above(200, k, now); haze(200, 218, 170, 60, k); parch(200, 208, 104, 34, 0, ramp(s, 0.2, 2.6)); asa(200, 178, 12, now); for (let n = 0; n < 54; n++) { const a = RND[n] * 6.283, d = 1 + RND[n + 70] * 0.7, q = ramp(s, RND[n + 140] * 1.4, 2 + RND[n + 140] * 2.4), x = 200 + Math.cos(a) * 118 * d, y = 220 + Math.sin(a) * 34 * d; if (y < 194 && Math.abs(x - 200) < 70) continue; const X = 200 + (x - 200) * lerp(1.9, 0.92, q); one(X, y, TRIBES[n % 4], 5.4, 1, now); haze(X, y, 13, 11, 0.7 * k, '255,220,150'); } // 各支派围着约书，每一点心里都亮
    },
    horns({ now, s }) {
      S.courtyard(now, { y: 186, k: 1.2, lit: 1, dayK: 0.15 }); const k = ramp(s, 1, 2.6); [[60, -0.95], [112, -1.15], [288, -1.99], [340, -2.19]].forEach(([x, r], n) => { const u = ramp(s, n * 0.24, 1 + n * 0.24), q = lerp(r + (n < 2 ? 0.9 : -0.9), r, u); who(x, 210, 8.8, now, PRIEST); trumpet(x, 202, 0.96, q, 1); if (k > 0) blast(x + Math.cos(r) * 60, 202 + Math.sin(r) * 60, now + n, k, r, 100); }); for (const [x, r] of [[24, 0], [376, 0]]) { one(x, 222, LAMP, 7, 1, now); S.shofar(x + (x < 200 ? 10 : -10), 214, 0.8, r, k, now); } for (let n = 0; n < 60; n++) { const x = 10 + RND[n + 200] * 380, y = 236 + RND[n + 280] * 36, j = Math.abs(Math.sin(now * 4 + n)) * 5 * k; one(x, y - j, TRIBES[n % 4], 5.4, 1, now); } S.motes(200, 230, 20, 190, -2.5, -0.64, now, k, { n: 40, c: '255,250,230', k: 1.2 }); asa(200, 214, 13, now);
    },
    joy({ now, s }) {
      const t = ramp(s, 0, 6); day(0.3 + 0.5 * t); land(134); green(136); jeru(200, 172, 0.52, now, { lit: 1 }); above(200, 0.8 * t, now); const E = [[44, 190], [356, 190], [30, 244], [370, 244]]; E.forEach(([x, y], n) => { S.house(x, y, 0.5, now, { lit: 1 }); fade(ramp(s, 1 + n, 2.4 + n), () => S.olive(x + (x < 200 ? 46 : -46), y + 4, 0.86, now)); }); for (let n = 0; n < 46; n++) { const a = n * 0.41 + now * 0.32, d = 0.45 + 0.55 * RND[n + 20], j = Math.abs(Math.sin(now * 3.4 + n * 2)) * 6; one(200 + Math.cos(a) * 104 * d, 226 + Math.sin(a) * 34 * d - j * t, TRIBES[n % 4], 5.4, 1, now); } S.harp(96, 262, 0.7, now, 1); S.harp(306, 262, 0.7, now, 1); asa(200, 200, 11, now); // 大家围着转圈，四边都安稳
    },
    kidron({ now, s }) {
      sky(0.8); land(130); jeru(66, 164, 0.56, now, { lit: 0.8 }); S.hill(366, 96, 170, 210, '#2a3a40'); green(196, '#252a40'); const P = (q) => [lerp(430, -40, q), 262 + Math.sin(q * 5) * 7]; for (const [d, c, w] of [[0, '#28508a', 17], [-8, LAMP, 1.2], [8, LAMP, 1.2]]) { g.beginPath(); for (let q = 0; q <= 1.001; q += 0.05) g.lineTo(P(q)[0], P(q)[1] + d); if (d) ink(c, 0.9, w); else { g.lineWidth = w; g.strokeStyle = c; g.stroke(); } } const a = ramp(s, 0.4, 2.2), b = ramp(s, 2.6, 4), f = ramp(s, 3.8, 5.4); if (b < 1) fade(1 - b, () => at(214, 228, -1.45 * a * a, () => { box(-5, -74, 10, 74, '#6a4a2e', WOOD, 1, 1.5); for (const v of [-20, -40, -60]) seg(-5, v, 5, v - 4, '236,190,130', 0.9, 1.6); for (const e of [-1, 1]) { shape([[e * 5, -66], [e * 13, -72, e * 15, -80]]); ink(WOOD, 1, 3); } })); if (b > 0) fade(b, () => { for (let n = 0; n < 8; n++) S.beam(150 + (n % 4) * 14, 236 - Math.floor(n / 4) * 7, 26, (RND[n] - 0.5) * 0.8); fire(172, 232, 1.9 * f, now, f); smoke(172, 204, 120, now, f, 1.6); haze(172, 214, 90, 60, f, '255,170,90'); }); asa(262, 222, 13, now); who(lerp(316, 398, ramp(s, 3, 7)), 206, 10.5, now, MAACAH, 1 - 0.55 * ramp(s, 3, 7)); if (s > 0) fade(1 - ramp(s, 2, 4), () => S.crown(lerp(316, 332, ramp(s, 3, 7)), 193, 1.1, 1)); mob([[238, 240], [120, 226], [104, 240]], now, { r: 5.6 });
    },
    heart({ now, s }) {
      sky(1); land(166); for (const [x, y, k] of [[50, 118, 0.9], [350, 112, 1]]) { S.hill(x, y, 120, 206, '#2a3350'); rough(x - 11, y + 5, 0.68); box(x + 8, y - 9, 20, 14, '#4c5674', STONE, 1, 1.2); smoke(x + 18, y - 12, 56, now, 0.7, 0.8); } const k = ramp(s, 1, 5.6); above(200, 0.8 * k, now); haze(200, 220, 150, 90, k, ASA); asa(200, 222, lerp(12, 20, k), now); haze(200, 222, 26, 24, k, '255,255,255'); mob(pts(14, 200, 256, 150, 9, 3), now, { r: 5, a: 0.8 }); // 山上的烟还在，王的光却是完整的
    },
    gifts({ now, s }) {
      g.fillStyle = '#2b2030'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 40; n++) seg(L + n * 32, -400, L + n * 32, 196, WOOD, 0.35, 1); g.fillStyle = '#1c1826'; g.fillRect(L, 196, R - L, 500); seg(L, 196, R, 196, GOLD, 0.9, 1.4); for (const y of [92, 146]) { box(60, y, 280, 7, '#6a4a2e', WOOD, 1, 1.3); for (const e of [70, 196, 322]) box(e, y + 7, 8, 14, '#5c4028', WOOD, 1, 1); } haze(200, 120, 190, 80, 0.7 * ramp(s, 1, 6)); for (let n = 0; n < 12; n++) { const q = ramp(s, 0.3 + n * 0.42, 1.7 + n * 0.42), x = 82 + (n % 6) * 47 + RND[n + 71] * 14 - 7, y = n < 6 ? 146 : 92, X = lerp(200, x, q), Y = lerp(250, y, q); if (q <= 0) continue; const gold = n % 2 === 0; at(X, Y, 0, () => { const z = 0.78 + RND[n + 33] * 0.5; g.scale(z, z); g.translate(-X, -Y); if (n % 3 === 2) { shape([[X - 15, Y - 14], [X - 11, Y - 1, X, Y], [X + 11, Y - 1, X + 15, Y - 14]]); g.closePath(); fill(gold ? '#c9963e' : '#8a94b0'); ink(gold ? '255,240,190' : '240,246,255', 1, 1.3); } else { shape([[X - 6, Y], [X - 14, Y - 14, X - 5, Y - 25], [X - 7, Y - 32], [X + 7, Y - 32], [X + 5, Y - 25], [X + 14, Y - 14, X + 6, Y]]); g.closePath(); fill(gold ? '#c9963e' : '#8a94b0'); ink(gold ? '255,240,190' : '240,246,255', 1, 1.3); } }); } asa(lerp(60, 170, ramp(s, 0, 3)), 236, 13.5, now); for (const x of [230, 262, 296]) who(x, 238 + (x % 3) * 5, 7.5, now, PRIEST);
    },
    peace({ now, s }) {
      const t = ramp(s, 0, 7); day(0.65); land(136); green(138); jeru(296, 176, 0.62, now, { lit: 1 }); S.sun(60, 60, 13, now); S.wheat(206, 26, now, { n: 220, x0: L, x1: 230, k: 0.35 + 0.65 * t }); for (const x of [250, 310, 370]) S.vine(x, 252, 1, now); at(120, 262, 1.5, () => spear(0, 30, 76, 1)); at(150, 268, 1.62, () => spear(0, 30, 76, 1)); S.bigShield(196, 276, 40, 1.35); S.tufts(254, 18, now, Math.floor(260 * t), '170,226,170'); S.village(76, 184, 0.7, 1, now, 3); asa(230, 222, 12.5, now); mob(pts(10, 306, 218, 80, 7, 5), now, { r: 5.2 }); // 草从地上的矛中间长出来
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
