// 《历代志下》第 14 章故事版的画面：亚撒除掉偶像、趁太平修城，古实人谢拉带一百万人来，他向上帝呼求。
// 光：亚撒 = 青加窄金额带，犹大人 = 蓝白，便雅悯的弓手 = 淡绿，谢拉 = 赭金加额带，古实人 = 赭金。倒下的只画熄灭的光和矛。上帝只有从上面来的金光。
import { L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ASA, PRIEST, RND, WOOD, judah } from './2chronicles-10.js';

const CUSH = '222,128,116', BENJAMIN = '186,230,206';

export const BEATS = [
  { at: '亚撒做了上帝看为善', set: 'right', dur: 7.5, p: {} },
  { at: '打碎石柱', set: 'broken', dur: 8, p: {} },
  { at: '遵行律法和诫命', set: 'law', dur: 7.5, p: {} },
  { at: '高处和香坛', set: 'incense', dur: 8, p: {} },
  { at: '四周围上城墙', set: 'walls', dur: 8, p: {} },
  { at: '三十万人拿大盾牌和矛', set: 'army', dur: 7.5, p: {} },
  { at: '带着一百万大军', set: 'million', dur: 8, p: {} },
  { at: '洗法谷摆开阵势', set: 'valley', dur: 7.5, p: {} },
  { at: '求你帮助我们', set: 'pray', dur: 8, p: {} },
  { at: '不要让凡人胜过你', set: 'mortal', dur: 7.5, p: {} },
  { at: '古实人就逃跑了', set: 'flee', dur: 7.5, p: {} },
  { at: '一直追到基拉耳', set: 'chase', dur: 8, p: {} },
  { at: '搬走了很多财物', set: 'plunder', dur: 7.5, p: {} },
  { at: '带着许多羊和骆驼', set: 'herds', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, fill, g, ink, path, seg, sky } = K;
  const S = judah(K), { above, ashlar, box, bigShield, chariot, curve, day, dust, fade, fort, gone, haze, idol, jeru, king, land, mob, one, parch, pavis, pts, road, sheep, smoke, spear, tower, who, wild } = S;
  /** 粗石：有棱角、底宽顶窄，不是圆头的碑 */
  const rough = (x, y, k, rot = 0) => K.at(x, y, rot, () => { const { g, path, fill, ink } = K; g.scale(k, k); path([[-14, 0], [-12, -13], [-8, -17], [-7, -33], [-2, -45], [3, -38], [5, -25], [10, -19], [14, 0]]); g.closePath(); fill('#565d78'); ink('226,220,206', 1, 1.3); path([[-2, -45], [-1, -27], [-5, -14], [-3, 0]]); ink('226,220,206', 0.4, 0.9); path([[-1, -27], [5, -25]]); ink('226,220,206', 0.4, 0.9); });
  const asa = (x, y, r, now, a = 1) => king(x, y, r, now, ASA, a), zerah = (x, y, r, now, a = 1) => king(x, y, r, now, CUSH, a);
  const rank = (P, now, c, r = 5, lean = 0, every = 4) => P.forEach(([x, y], n) => { one(x, y, c, r, 1, now); if (n % every === 0) spear(x + 4, y + 4, 28, 1, lean); });
  const green = (y, c = '#2a4a42') => { g.fillStyle = c; g.fillRect(L, y, R - L, 400); };
  return {
    right({ now, s }) {
      const t = ramp(s, 0.2, 6); day(0.1 + 0.6 * t); land(150); green(152, '#26403f'); S.sun(320, lerp(170, 66, t), 13, now, t); jeru(130, 186, 0.7, now, { lit: 1 }); above(236, 0.8 * ramp(s, 3, 6), now); asa(lerp(130, 236, ramp(s, 0, 5)), lerp(206, 226, t), 14, now); S.tufts(214, 60, now, 60); // 天亮，王从城里走出来
    },
    broken({ now, s }) {
      day(0.3); land(176); S.hill(200, 126, 330, 236, '#2c3a50'); const a = ramp(s, 0.8, 2.2), b = ramp(s, 2.2, 3.8), c = ramp(s, 3.8, 5.4); fade(1 - ramp(a, 0.7, 1), () => S.stoneAltar(88, lerp(134, 142, a), 0.86, now, { fire: 1 - a, smoke: 0.7 * (1 - a) })); if (a > 0) for (let n = 0; n < 11; n++) S.boulder(60 + n * 6 + RND[n] * 6, 136 - (n % 3) * 7 * (1 - Math.abs(n - 5) / 7), 0.34 * a);
      for (const [x, d] of [[172, 0], [212, 0.5]]) { const q = ramp(s, 2 + d, 3.4 + d); if (q < 0.98) d ? idol(x, 134, 1.05, 0, 1.3 * q * q) : rough(x, 134, 1.3, 1.3 * q * q); else for (const [e, r] of [[-12, 0.3], [6, -0.4], [20, 0.9]]) at(x + e, 136, r, () => { path([[-9, 0], [-7, -13], [2, -16], [9, -9], [8, 0]]); g.closePath(); fill('#5a6380'); ink('250,226,180', 1, 1.3); }); }
      for (const [x, d] of [[272, 0], [316, 0.5]]) { const q = ramp(s, 3.8 + d, 5.4 + d); box(x - 4, 124, 8, 10, '#5c4028', WOOD, 1, 1.2); at(x, 124, 1.46 * q * q, () => { seg(0, 0, 0, -58, '40,26,18', 1, 8); seg(0, 0, 0, -58, WOOD, 1, 5.4); for (const v of [-18, -34, -48]) seg(-4, v, 4, v - 3, '80,52,34', 1, 1.2); }); } asa(64, 214, 13, now); for (const [x, d] of [[118, a], [196, b], [286, c]]) one(x, 158 - 4 * Math.sin(d * 9) * (d < 1 ? 1 : 0), LAMP, 6, 1, now), one(x + 22, 162, LAMP, 6, 1, now);
    },
    law({ now, s }) {
      S.courtyard(now, { y: 176, k: 1.06, lit: 1, dayK: 0.4 }); const u = ramp(s, 0.4, 3.6); haze(200, 212, 150, 50, 0.9 * u); parch(200, 214, 60 + 110 * u, 44, 0, 1); asa(200, 252, 12.5, now); who(92, 214, 8.5, now, PRIEST); who(308, 214, 8.5, now, PRIEST); for (let n = 0; n < 44; n++) { const e = n % 2 ? 1 : -1, q = ramp(s, 1 + RND[n] * 2, 4.6 + RND[n] * 2.4), x = 200 + e * (40 + RND[n + 40] * 150); one(lerp(x + e * 170, x, q), 238 + RND[n + 90] * 34, LAMP, 5, 1, now); }
    },
    incense({ now, s }) {
      day(0.35); land(130); green(132, '#26403f'); const C = [[70, 214, 0.8], [206, 196, 0.7], [334, 216, 0.8]]; C.forEach(([x, y, k], n) => { const q = ramp(s, 1 + n * 1.5, 2.8 + n * 1.5); S.hill(x + 34, y - 62 * k, 62 * k, y - 8, '#37405c'); fade(1 - q, () => { box(x + 27, y - 62 * k - 20, 14, 20, '#7a5a4a', '250,206,170', 1, 1.2); for (const e of [27, 38]) box(x + e, y - 62 * k - 25, 3, 5, '#7a5a4a', '250,206,170', 1, 1); }); smoke(x + 34, y - 62 * k - 24, 90, now, 1 - q, 1.3); S.village(x - 14, y, 0.62 * k, 0.5 + 0.5 * q, now, n); haze(x, y - 10, 70, 40, 0.6 * q); }); asa(lerp(-20, 268, ramp(s, 0, 6.4)), 252, 12, now); mob(pts(14, lerp(-60, 218, ramp(s, 0, 6.4)), 254, 34, 9, 4), now, { r: 5 }); // 三座城，三缕烟，一处一处灭了
    },
    walls({ now, s }) {
      day(0.55); land(160); const c = ramp(s, 0.2, 3.6), rows = Math.max(1, Math.ceil(9 * c)), h = 11, d = ramp(s, 4.6, 6); ashlar(-60, 170, 236, rows, h, 1, 2.2); ashlar(230, 460, 236, rows, h, 2, 2.2); for (const [x, q] of [[-60, 1], [60, 0], [148, 0.4], [252, 0.6], [340, 1.2], [460, 1]]) { const u = ramp(s, 2 + q, 4.4 + q); if (u > 0.02) tower(x, 237, 40, lerp(30, 134, u)); } g.fillStyle = '#141a30'; g.fillRect(172, 156, 56, 80); if (d > 0) { const w = 28 * d; box(172, 156, w, 80, '#6a4a2e', WOOD, 1, 1.4); box(228 - w, 156, w, 80, '#6a4a2e', WOOD, 1, 1.4); } fade(ramp(s, 6, 7), () => { box(166, 192, 68, 8, '#8a94b0', '236,242,255', 1, 1.2); }); for (let n = 0; n < 12; n++) { const x = 30 + n * 31, y = 236 - rows * h * (n % 3 ? 0 : 1); one(x, n % 3 ? 248 + (n % 2) * 9 : (x > 166 && x < 234 ? 250 : y - 6), LAMP, 5.4, 1, now); if (n % 3 === 1 && c < 1) S.block(x + 12, 258, 0.8); } asa(200, 258, 12, now);
    },
    army({ now, s }) {
      day(0.35); land(150); const a = ramp(s, 0, 3.2), b = ramp(s, 1.8, 5.4); const A = pts(17, 92, 226, 92, 40, 1234).sort((p, q) => p[1] - q[1]), B = pts(17, 312, 224, 92, 42, 1310).sort((p, q) => p[1] - q[1]); for (const [x0, y] of A) { const x = x0 - 260 * (1 - a); one(x + 12, y - 26, LAMP, 6, 1, now); spear(x + 20, y, 58, 1); bigShield(x, y + 4, 40, (x0 % 7) * 0.02 - 0.06); } for (const [x0, y] of B) { const x = x0 + 260 * (1 - b); one(x, y - 14, BENJAMIN, 6, 1, now); S.bow(x + 14, y - 12, 0.52, 0.1, 0); pavis(x - 10, y + 4, 19, 0); } asa(204, 168, 13, now);
    },
    million({ now, s }) {
      day(0.35); wild(110); const t = ramp(s, 0, 7.4); for (let n = 0; n < 420; n++) { const q = RND[n + 900], y = 116 + q * q * 150, x = -40 + RND[n + 1400] * 480, on = ramp(t, q * 0.7, q * 0.7 + 0.2); if (on > 0.02) one(x, y - 8 * (1 - on), CUSH, 1.8 + q * 3.2, on, now); if (n % 14 === 0 && on > 0.5) spear(x + 3, y + 2, 10 + 20 * q, on); } dust(200, 130, 420, now, 0.8); for (const [x, y, k, d] of [[120, 206, 0.5, 0.45], [300, 196, 0.46, 0.4], [200, 262, 0.8, 0.72]]) { const u = ramp(t, d, d + 0.2); if (u > 0) fade(u, () => { one(x - 5 * k, y - 46 * k, CUSH, 9 * k, 1, now); chariot(x, y, k, now, { run: t < 1 ? 1 : 0, c: '#5c4428', line: '255,206,130' }); }); } fade(ramp(t, 0.72, 0.9), () => zerah(196, 222, 11, now)); // 人从天边一直铺到眼前
    },
    valley({ now, s }) {
      day(0.3); land(138); S.hill(-30, 78, 220, 200, '#2f4a48'); S.hill(430, 78, 220, 200, '#4a4034'); green(200, '#2c2c46'); const a = ramp(s, 0, 3.4), b = ramp(s, 1, 5.6); rank(pts(26, lerp(-60, 62, a), 226, 46, 32, 31), now, LAMP, 5.2, 0.1); asa(lerp(-20, 122, a), 226, 12, now); for (let n = 0; n < 190; n++) one(lerp(520, 196, b) + RND[n + 200] * 270, 192 + RND[n + 420] * 78, CUSH, 4.4, 1, now); for (let n = 0; n < 9; n++) spear(lerp(520, 206, b) + n * 24, 204 + (n % 3) * 22, 30, 1, -0.1); zerah(lerp(540, 212, b), 228, 12, now); fort(66, 156, 0.4, 1, now, 1);
    },
    pray({ now, s }) {
      sky(1); wild(176); const k = ramp(s, 1.4, 5), d = ramp(s, 0.2, 2); for (let n = 0; n < 130; n++) one(L * 0.4 + RND[n + 200] * 740, 178 + RND[n + 420] * 20, CUSH, 2.6, 0.55, now); above(200, k, now); S.motes(200, 214, 8, 170, -1.95, -1.2, now, k, { n: 34, c: ASA, k: 1.4 }); asa(200, lerp(212, 226, d), 15, now); rank(pts(22, 200, 256, 120, 12, 12), now, LAMP, 5, 0, 90); for (const [x, r] of [[110, 1.5], [146, 1.3], [262, 1.72], [300, 1.4]]) at(x, 262, r, () => spear(0, 16, 40, 1)); // 矛放下，小小一群人抬头呼求
    },
    mortal({ now, s }) {
      sky(1); wild(190); const k = ramp(s, 0.8, 5); above(120, 1, now, -90); haze(120, 180, 200, 130, 0.8 * k); for (let n = 0; n < 170; n++) { const x = 236 + RND[n + 200] * 250, y = 90 + RND[n + 420] * 176 + (1 - RND[n + 200]) * 40, h = lerp(1, 0.55, k); one(x + 26 * k, lerp(y, 236 + (y - 180) * 0.4, k), CUSH, 5.4 * h, 1, now); } zerah(lerp(250, 286, k), lerp(160, 232, k), lerp(20, 9, k), now); asa(104, 226, 13, now); mob(pts(16, 84, 250, 60, 14, 7), now, { r: 5 }); // 高过来的人潮，在光前面落下去
    },
    flee({ now, s }) {
      sky(0.7); wild(150); const k = ramp(s, 0, 1.6), t = ramp(s, 1, 7.6); above(150, k, now); S.motes(150, 150, 30, 330, -0.5, 0.7, now, k, { n: 60, c: '255,220,140', k: 1.6, flow: 0.24 }); for (let n = 0; n < 150; n++) { const x0 = 150 + RND[n + 200] * 240, y = 168 + RND[n + 420] * 98, v = 90 + RND[n + 640] * 330; if (RND[n + 80] < 0.22) { if (t > RND[n + 160] * 0.8) gone(x0 + 20, y, 4, CUSH, 0.75); else one(x0, y, CUSH, 4.8, 1, now); } else one(x0 + v * t, y, CUSH, 4.8, 1, now); } for (let n = 0; n < 8; n++) at(178 + n * 26, 190 + (n % 4) * 20, 0.2 + 1.25 * t, () => spear(0, 14, 34, 1)); zerah(lerp(230, 452, t), 200, 11, now, 0.9); asa(54, 224, 13, now); rank(pts(18, 66, 246, 60, 18, 7), now, LAMP, 5, 0.2);
    },
    chase({ now, s }) {
      day(0.4); land(120); green(122, '#3a3648'); jeru(24, 146, 0.3, now, { lit: 1 }); const P = curve([20, 160], [170, 170], [120, 250], [338, 236]); road(P, 12, 34, 0.9); S.town(350, 214, 0.62, now, 0.6); const t = ramp(s, 0.2, 7); for (let n = 0; n < 34; n++) { const q = 0.12 + 0.82 * (n / 34), [x, y] = P(q), X = x + (RND[n] - 0.5) * 30, Y = y + (RND[n + 50] - 0.5) * 34; if (t * 1.05 > q) gone(X, Y, 4, CUSH, 0.75); else one(X + 16 * t, Y, CUSH, 4.8, 1, now); if (n % 5 === 0 && t > q) at(X, Y, 1.4, () => spear(0, 14, 32, 1)); } for (let n = 0; n < 16; n++) { const q = cl(t * 0.92 - n * 0.016), [x, y] = P(q); one(x + (RND[n + 90] - 0.5) * 18, y - 4 + (RND[n + 130] - 0.5) * 16, LAMP, lerp(3.4, 5.4, q), 1, now); } const [x, y] = P(t * 0.95); asa(x, y - 6, lerp(8, 12, t), now); // 从犹大一路追到基拉耳
    },
    plunder({ now, s }) {
      day(0.3); land(140); fort(300, 212, 1.3, 1, now, 0.7); fort(66, 176, 0.5, 1, now, 0.7); const P = curve([300, 216], [250, 262], [150, 236], [-60, 262]); for (let n = 11; n >= 0; n--) { const q = ramp(s, n * 0.34, 4.6 + n * 0.3) * lerp(1, 0.1, n / 11), [x, y] = P(q); if (q <= 0) continue; one(x + 17, y + 2, LAMP, 5.6, 1, now); if (n % 4 === 0) S.sack(x, y + 10, 0.9); else if (n % 4 === 1) S.jar(x, y + 10, 34, 1); else if (n % 4 === 2) pavis(x, y + 10, 28, 1, 0.1); else S.basket(x, y + 10, 0.8, '#caa24a'); } asa(352, 252, 12, now);
    },
    herds({ now, s }) {
      const t = ramp(s, 0, 7.4); day(0.65); land(146); green(148, '#33443e'); jeru(340, 182, 0.62, now, { lit: 1 }); for (const [x, r] of [[34, 0.7], [90, -0.5]]) { const q = ramp(s, 0.2, 1.6); at(x, 186, r * 0.2 * q, () => { g.scale(1, 1 - 0.4 * q); S.longTent(0, 0, 0.62, 0.5 * (1 - q)); }); } for (let n = 0; n < 4; n++) S.camel(lerp(-200, 150, t) + n * 52, 216 + (n % 2) * 6, 0.62, t < 1 ? now * 4 + n : n, 1, 1); for (let n = 0; n < 13; n++) sheep(lerp(-230, 80, t) + (n % 7) * 38 + (n > 6 ? 16 : 0), 248 + (n > 6 ? 18 : 0), 0.6, t < 1 ? now * 5 + n : n, 0); asa(lerp(20, 356, t), 236, 12.5, now); mob(pts(9, lerp(-120, 210, t), 230, 150, 5, 9), now, { r: 5.2 });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
