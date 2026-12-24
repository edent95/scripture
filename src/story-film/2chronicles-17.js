// 《历代志下》第 17 章故事版的画面：约沙法走大卫的路，派人带着律法书到各城教导，四围都安静。
// 光：约沙法 = 蓝加窄金额带，大臣 = 杏黄，利未人 = 亮蓝白，祭司 = 近白，犹大人 = 蓝白，便雅悯人 = 淡绿，非利士人 = 浅玫红，亚拉伯人 = 沙黄。上帝只有从上面来的金光。
import { L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEVI, PRIEST, RND, STONE, judah } from './2chronicles-10.js';
import { JEHOSHAPHAT } from './1kings-17.js';

const OFFICER = '255,206,140', BENJAMIN = '186,230,206', PHIL = '244,176,196', ARAB = '236,204,140', NEAR = '206,150,140';

export const BEATS = [
  { at: '都安置了军队', set: 'garrison', dur: 7.5, p: {} },
  { at: '他走祖先大卫早年的路', set: 'way', dur: 8, p: {} },
  { at: '犹大众人都送礼物给他', set: 'gifts', dur: 7.5, p: {} },
  { at: '他又除掉了高处', set: 'lifted', dur: 8, p: {} },
  { at: '派五位大臣', set: 'sent', dur: 7.5, p: {} },
  { at: '一座城接一座城', set: 'teach', dur: 9, p: {} },
  { at: '没有人敢来', set: 'afraid', dur: 7.5, p: {} },
  { at: '亚拉伯人赶来羊群', set: 'flocks', dur: 8, p: {} },
  { at: '建起堡垒和仓库城', set: 'stores', dur: 8, p: {} },
  { at: '犹大三队', set: 'judah', dur: 8, p: {} },
  { at: '便雅悯两队', set: 'benjamin', dur: 7.5, p: {} },
  { at: '各座设防城里的驻军', set: 'served', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const FORTS = [[60, 176], [340, 172], [40, 232], [128, 212], [276, 214], [364, 236], [96, 262], [306, 262]];

const sets = (K) => {
  const { at, ell, fill, g, sky } = K;
  const S = judah(K), { above, ashlar, bigShield, box, curve, day, donkey, fade, fort, haze, idol, jar, jeru, king, land, mob, one, parch, pavis, pts, road, sack, sheep, smoke, spear, tower, who } = S;
  /** 粗石：有棱角、底宽顶窄，不是圆头的碑 */
  const rough = (x, y, k, rot = 0) => K.at(x, y, rot, () => { const { g, path, fill, ink } = K; g.scale(k, k); path([[-14, 0], [-12, -13], [-8, -17], [-7, -33], [-2, -45], [3, -38], [5, -25], [10, -19], [14, 0]]); g.closePath(); fill('#565d78'); ink('226,220,206', 1, 1.3); path([[-2, -45], [-1, -27], [-5, -14], [-3, 0]]); ink('226,220,206', 0.4, 0.9); path([[-1, -27], [5, -25]]); ink('226,220,206', 0.4, 0.9); });
  const jeho = (x, y, r, now, a = 1) => king(x, y, r, now, JEHOSHAPHAT, a);
  const green = (y, c = '#2a4a42') => { g.fillStyle = c; g.fillRect(L, y, R - L, 400); };
  return {
    garrison({ now, s }) {
      day(0.35); land(130); green(132, '#2a3048'); jeru(200, 180, 0.6, now, { lit: 1 }); jeho(200, 206, 12.5, now); FORTS.forEach(([x, y], n) => { fort(x, y, 0.42, 1, now, 0.25 + 0.75 * ramp(s, 1.4 + n * 0.4, 3.4 + n * 0.4)); for (let m = 0; m < 5; m++) { const q = ramp(s, 0.2 + n * 0.4 + m * 0.12, 2.6 + n * 0.4 + m * 0.12), X = lerp(200, x - 16 + m * 8, q), Y = lerp(216, y + 8 + (m % 2) * 4, q); if (q > 0.02) { one(X, Y, LAMP, 4.6, 1, now); if (m % 2 === 0) spear(X + 3, Y + 3, 20, 1); } } });
    },
    way({ now, s }) {
      sky(1); land(150); const P = curve([-60, 262], [140, 280], [150, 200], [330, 118]); S.hill(330, 122, 170, 240, '#26364e'); road(P, 46, 14, 0.8); const t = ramp(s, 0, 7) * 0.86; above(330, 0.5 + 0.5 * ramp(s, 1, 6), now); for (let n = 1; n < 24; n++) { const q = n / 24, [x, y] = P(q), k = lerp(1.1, 0.5, q); haze(x, y, 13 * k, 9 * k, 0.8); ell(x, y + (n % 2 ? 6 : -5) * k, 5.6 * k, 2.6 * k, -0.45); fill('rgba(255,214,120,0.95)'); } for (const [x, y] of [[66, 176], [102, 170]]) x < 80 ? rough(x, y, 0.85) : idol(x, y, 0.9, 0); smoke(84, 168, 60, now, 0.7, 0.8); const [x, y] = P(t); jeho(x, y - 10, lerp(14, 10, t), now); for (let n = 1; n < 8; n++) { const [a, b] = P(Math.max(0, t - 0.05 - n * 0.022)); one(a + (n % 2) * 8, b - 8 + (n % 3) * 5, LAMP, 5.4 * lerp(1, 0.6, t), 1, now); } // 金色的旧脚印是大卫的；路边的石柱他没有拐过去
    },
    gifts({ now, s }) {
      S.cedarRoom(now, { win: 338, view: () => sky(0.7) }); haze(200, 180, 120, 80, 0.8 * ramp(s, 3, 7)); S.seat(200, 232, 1.5); jeho(200, 174, 14.5, now); const G = [['sack', 104, 250], ['jar', 136, 262], ['bowl', 168, 250], ['jar', 234, 252], ['sack', 266, 262], ['basket', 296, 248], ['bowl', 118, 270], ['sack', 74, 262], ['jar', 326, 264]]; G.forEach(([k, x, y], n) => { const e = x < 200 ? -1 : 1, q = ramp(s, n * 0.5, 2 + n * 0.5), X = lerp(200 + e * 300, x, q); if (q <= 0) return; one(X + e * lerp(18, 26, q), y - 16, LAMP, 6.4, 1, now); if (k === 'sack') sack(X, y, 0.9); else if (k === 'jar') jar(X, y, 32, 1); else if (k === 'bowl') { S.bowl(X, y - 4, 1.1, 1); } else S.basket(X, y, 0.9, '#caa24a'); });
    },
    lifted({ now, s }) {
      const t = ramp(s, 0.4, 6.4); day(0.2 + 0.5 * t); land(180); S.hill(280, 92, 260, 250, '#2f4a50'); const P = curve([20, 246], [110, 236], [170, 130], [262, 82]), [x, y] = P(t); above(262, 0.8 * t, now); for (const [a, b, k, d] of [[236, 98, 1.3, 5.2], [292, 94, 1.5, 4.6], [326, 98, 1.3, 5]]) { const q = ramp(s, d, d + 1.4); fade(1 - 0.5 * q, () => (a === 292 ? rough(a, b, k * 0.9, 1.45 * q * q) : idol(a, b, k, 0, 1.45 * q * q))); } smoke(300, 76, 50, now, 1 - ramp(s, 4, 6), 0.8); jeho(x, y - 4, lerp(12, 16, t), now); for (let n = 1; n < 9; n++) { const [a, b] = P(Math.max(0, t - 0.06 - n * 0.03)); one(a + (RND[n] - 0.5) * 16, b + (RND[n + 9] - 0.5) * 14, LAMP, 5.6, 1, now); }
    },
    sent({ now, s }) {
      S.gateway(now, { lit: 0.9 }); jeho(200, 178, 13, now); for (let n = 0; n < 16; n++) { const c = n < 5 ? OFFICER : n < 14 ? LEVI : PRIEST, x1 = 30 + (n % 8) * 48 + RND[n + 3] * 22, y1 = (n > 7 ? 256 : 234) + RND[n + 23] * 14, q = ramp(s, 0.3 + n * 0.24, 2.6 + n * 0.24); who(lerp(200, x1, q), lerp(190, y1, q), n < 5 ? 8.6 : 7.4, now, c, q); } const u = ramp(s, 4.2, 6.6); parch(200, lerp(196, 206, u), 84 * u + 6, 28, 0, 1);  // 五位大臣，九个利未人，两个祭司
    },
    teach({ now, s }) {
      day(0.5); land(116); green(118); const C = [[66, 168], [196, 156], [330, 176], [286, 246], [124, 250]], T = [0.3, 2, 3.8, 5.6, 7.4], P = [[-20, 190], ...C.map(([x, y]) => [x, y + 16])]; for (let n = 0; n < 5; n++) road((q) => [lerp(P[n][0], P[n + 1][0], q), lerp(P[n][1], P[n + 1][1], q)], 9, 9, 0.7); C.forEach(([x, y], n) => { const q = ramp(s, T[n] + 0.9, T[n] + 2); S.village(x, y, 0.6, 0.15 + 0.85 * q, now, n); haze(x, y - 8, 66, 38, q); for (let m = 0; m < 7; m++) one(x + (m - 3) * lerp(15, 9, q), y + 15 + (m % 2) * 7, LAMP, 4.4, 0.5 + 0.5 * q, now); }); let i = 0; while (i < 4 && s > T[i + 1] - 0.5) i++; const q = ramp(s, i ? T[i] - 0.5 : 0, T[i] + 0.8), x = lerp(P[i][0], P[i + 1][0], q), y = lerp(P[i][1], P[i + 1][1], q) + 6; [OFFICER, LEVI, PRIEST, LEVI].forEach((c, n) => one(x - 21 + n * 14, y + 14 + (n % 2) * 4, c, 5.4, 1, now)); parch(x, y - 3, 34, 15, -0.04, 1); haze(x, y, 40, 22, 1); // 书到哪座城，哪座城就亮起来
    },
    afraid({ now, s }) {
      sky(1); land(128); green(130, '#26303f'); const k = ramp(s, 0.6, 5); above(200, k, now); haze(200, 200, 170, 74, k); jeru(200, 196, 0.6, now, { lit: 1 }); jeho(200, 216, 11, now); for (let n = 0; n < 84; n++) { const a = RND[n + 40] * 6.283, d = lerp(1, 1.36, k) * (1 + RND[n + 150] * 0.3), x = 200 + Math.cos(a) * 158 * d, y = 212 + Math.sin(a) * 54 * d; if (y < 140) continue; one(x, y, NEAR, 5, 1 - 0.35 * k, now); if (n % 5 === 0) at(x + 4, y + 3, 1.4 * k, () => spear(0, 0, 26, 1)); }
    },
    flocks({ now, s }) {
      day(0.6); land(140); green(142, '#3a4a40'); jeru(330, 176, 0.52, now, { lit: 1 }); jeho(330, 204, 12, now); const t = ramp(s, 0, 7.2), w = t < 1 ? 1 : 0; for (let n = 0; n < 3; n++) { const x = lerp(-60, 252, ramp(s, 0, 4)) - n * 46; donkey(x, 196, 0.6, 1, now, { walk: s < 4 ? 1 : 0 }); sack(x - 2, 170, 0.55); one(x + 24, 184, PHIL, 6.4, 1, now); } for (let n = 0; n < 11; n++) sheep(lerp(-420, 26, t) + (n % 11) * 33, 232 + (n % 2) * 7, 0.56, w ? now * 5 + n : n, 0); for (let n = 0; n < 11; n++) S.goat(lerp(-460, 40, t) + n * 33, 266 + (n % 2) * 6, 0.68, 1, now, w); for (const [x, y] of [[-20, 214], [170, 214], [380, 250]]) one(lerp(x - 300, x + 24, t), y, ARAB, 6.6, 1, now);
    },
    stores({ now, s }) {
      day(0.5); land(150); const c = ramp(s, 0.2, 4.4), rows = Math.max(1, Math.ceil(8 * c)); ashlar(20, 190, 226, rows, 11, 1, 2.2); for (const x of [20, 104, 190]) if (c > 0.2) tower(x, 227, 34, lerp(20, 116, ramp(s, 1 + x / 100, 4 + x / 100))); box(250, 146, 132, 80, '#22304f', STONE, 1, 1.5); for (let n = 0; n < 3; n++) { const x = 262 + n * 40, d = ramp(s, 1.4 + n * 1.3, 3 + n * 1.3); box(x, 164, 32, 62, '#0c1122', STONE, 0.9, 1.2); g.save(); g.beginPath(); g.rect(x, 164, 32, 62); g.clip(); for (let m = 0; m < 8; m++) { const q = cl(d * 8 - m); if (q > 0) fade(q, () => { if (n === 1) jar(x + 8 + (m % 2) * 16, 226 - Math.floor(m / 2) * 17, 20, 1); else sack(x + 8 + (m % 2) * 15, 226 - Math.floor(m / 2) * 14, 0.6); }); } g.restore(); } box(246, 138, 140, 9, '#46506c', STONE, 1, 1.2); for (let n = 0; n < 9; n++) { const q = (s * 0.2 + n / 9) % 1, on = s < 7 ? q : n / 9, x = lerp(-10, 372, on); one(x, 246 + (n % 3) * 10, LAMP, 5.6, 1, now); if (n % 2) sack(x + 12, 254 + (n % 3) * 10, 0.5); else S.block(x + 13, 254 + (n % 3) * 8, 0.6); } jeho(220, 252, 12, now);
    },
    judah({ now, s }) {
      day(0.4); land(140); jeru(200, 164, 0.42, now, { lit: 1 }); const N = [[70, 30, OFFICER], [200, 28, OFFICER], [330, 20, '255,236,180']]; N.forEach(([cx, c, col], m) => { const a = ramp(s, m * 1.1 - 0.6, 1.4 + m * 1.3); pts(c, cx, 230, 52, 32, 31 + m * 60).sort((p, q) => p[1] - q[1]).forEach(([x, y], n) => { const X = x + (1 - a) * (m - 1 || -0.6) * 280; if (a <= 0) return; one(X, y, LAMP, 5, a, now); if (n % 3 === 0) spear(X + 5, y + 4, 34, a); if (n % 9 === 0) fade(a, () => bigShield(X - 8, y + 12, 26, 0)); }); who(cx, 186, 9.5, now, col, a); if (m === 2) { haze(cx, 186, 50, 40, ramp(s, 5, 7)); S.motes(cx, 180, 6, 70, -1.9, -1.24, now, ramp(s, 5, 7), { n: 16 }); } });
    },
    benjamin({ now, s }) {
      day(0.3); land(150); [[106, 20, 0], [296, 18, 1]].forEach(([cx, c, m]) => { const a = ramp(s, m * 1.6 - 0.8, 1.6 + m * 1.8), D = m ? ramp(s, 4.6, 6.6) : 0; pts(c, cx, 230, 74, 34, 310 + m * 70).sort((p, q) => p[1] - q[1]).forEach(([x, y], n) => { const X = x + (1 - a) * (m ? 260 : -260); one(X, y, BENJAMIN, 6, a, now); if (m === 0) fade(a, () => { if (n % 2) S.bow(X + 13, y, 0.55, 0.1, 0); if (n % 4 === 1) pavis(X - 10, y + 10, 18, 0); }); else { spear(X + 6, y + 5, 40, D); if (n % 4 === 1) fade(D, () => bigShield(X - 9, y + 13, 28, 0)); } }); who(cx, 178, 9.5, now, OFFICER, a); });
    },
    served({ now, s }) {
      sky(1); land(134); green(136, '#26304a'); FORTS.forEach(([x, y], n) => { const q = ramp(s, 1.6 + n * 0.5, 3 + n * 0.5); fort(x, y, 0.4, 1, now, 0.15 + 0.85 * q); haze(x, y - 6, 46, 30, q); }); jeru(200, 180, 0.62, now, { lit: 1 }); const O = ramp(s, 0, 2.4); for (let m = 0; m < 5; m++) { const [u, v] = [[156, 232], [186, 262], [206, 236], [232, 264], [248, 232]][m]; mob(pts(9, u, v, 15, 8, m * 11), now, { r: 4.6, c: m > 2 ? BENJAMIN : LAMP, a: O }); } jeho(200, 208, 13, now); // 中间五队，外面一座座城的驻军还亮着
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
