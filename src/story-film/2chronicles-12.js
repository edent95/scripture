// 《历代志下》第 12 章故事版的画面：罗波安强盛了就离弃律法，埃及王示撒来攻；王谦卑下来，城没有毁，金盾牌换成了铜盾牌。
// 光：罗波安 = 蓝紫加窄金额带，示撒 = 大的红加额带，埃及兵 = 红，路比人与古实人 = 赭橙，示玛雅 = 淡绿，亚比雅 = 淡紫，百姓 = 蓝白。上帝只有从上面来的金光。
import { L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ABIJAH, FOE, JEROBOAM, REHOBOAM, RND, SHEMAIAH, WOOD, judah } from './2chronicles-10.js';

const LUBIM = '244,164,92';

export const BEATS = [
  { at: '就离弃了耶和华的律法', set: 'forsake', dur: 7.5, p: {} },
  { at: '跟来的人多得没有数目', set: 'shishak', dur: 8, p: {} },
  { at: '示撒攻下一座座设防的城', set: 'taken', dur: 8, p: {} },
  { at: '把你们交在示撒手里', set: 'told', dur: 7.5, p: {} },
  { at: '耶和华是公义的', set: 'humble', dur: 8, p: {} },
  { at: '我不毁灭他们', set: 'spared', dur: 8, p: {} },
  { at: '只是他们要作示撒的仆人', set: 'serve', dur: 7.5, p: {} },
  { at: '连所罗门做的金盾牌', set: 'gold', dur: 8, p: {} },
  { at: '做了铜盾牌来代替', set: 'bronze', dur: 7.5, p: {} },
  { at: '护卫就拿着这些铜盾牌走', set: 'guard', dur: 8, p: {} },
  { at: '在犹大也还有好事', set: 'good', dur: 7.5, p: {} },
  { at: '他登基时四十一岁', set: 'strong', dur: 7.5, p: {} },
  { at: '因为他没有立定心意', set: 'waver', dur: 7.5, p: {} },
  { at: '他和耶罗波安之间常有战争', set: 'war', dur: 7.5, p: {} },
  { at: '他死后葬在大卫城里', set: 'buried', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, seg, sky } = K;
  const S = judah(K), { above, ashlar, box, chariot, crown, curve, day, donkey, dust, fade, fire, fort, gone, haze, jeru, king, land, mob, one, parch, pavis, pts, road, say, smoke, solTemple, spear, sun, tomb, veil, who, wild } = S;
  /** 粗石：有棱角、底宽顶窄，不是圆头的碑 */
  const rough = (x, y, k, rot = 0) => K.at(x, y, rot, () => { const { g, path, fill, ink } = K; g.scale(k, k); path([[-14, 0], [-12, -13], [-8, -17], [-7, -33], [-2, -45], [3, -38], [5, -25], [10, -19], [14, 0]]); g.closePath(); fill('#565d78'); ink('226,220,206', 1, 1.3); path([[-2, -45], [-1, -27], [-5, -14], [-3, 0]]); ink('226,220,206', 0.4, 0.9); path([[-1, -27], [5, -25]]); ink('226,220,206', 0.4, 0.9); });
  const reho = (x, y, r, now, a = 1) => king(x, y, r, now, REHOBOAM, a), shi = (x, y, r, now, a = 1) => king(x, y, r, now, FOE, a);
  return {
    forsake({ now, s }) {
      S.courtyard(now, { y: 190, k: 1.2, lit: 1 - 0.75 * ramp(s, 2.4, 6.4), dayK: 0.3 * (1 - ramp(s, 2, 6)) }); parch(200, 236, 112, 38, -0.03); haze(200, 236, 110, 50, 0.8 * (1 - ramp(s, 1, 5))); const t = ramp(s, 1, 6.6); reho(lerp(200, 60, t), lerp(210, 228, t), 12.5, now); for (let n = 0; n < 26; n++) { const e = n % 2 ? 1 : -1, x0 = 200 + e * (76 + RND[n] * 60), y = 216 + RND[n + 30] * 50, q = ramp(s, 1.6 + RND[n + 60] * 2, 5 + RND[n + 60] * 2); one(lerp(x0, x0 + e * 220, q), y, LAMP, 5.2, 1, now); } veil(0.12 * t); // 律法书摊在院子里，人都走开了
    },
    shishak({ now, s }) {
      day(0.45); wild(132); const t = ramp(s, 0, 7.4); for (let n = 0; n < 190; n++) { const r = Math.floor(n / 24), v = n % 24, x = lerp(-420, 30, t) + v * 17 - r * 5 + RND[n] * 7 - 30, y = 146 + r * 10 + RND[n + 200] * 5; one(x, y, r < 3 ? LUBIM : FOE, 3 + r * 0.26, 1, now); if (n % 9 === 0) spear(x + 3, y, 20 + r, 1); } dust(lerp(-200, 120, t), 250, 340, now, 0.9); for (const [d, y, k] of [[-150, 238, 0.7], [-52, 262, 0.84], [-250, 264, 0.8]]) { const x = lerp(-160, 240, t) + d; one(x - 5 * k, y - 46 * k, FOE, 8.6 * k, 1, now); chariot(x, y, k, now, { run: t < 1 ? 1 : 0, c: '#5c3030', line: FOE }); } const x = lerp(-140, 262, t); shi(x - 6, 200, 12.5, now); chariot(x, 250, 1.05, now, { run: t < 1 ? 1 : 0, c: '#6a3030', line: '255,190,120' });
    },
    taken({ now, s }) {
      sky(0.8); land(120); g.fillStyle = '#2c2a42'; g.fillRect(L, 122, R - L, 400); jeru(300, 180, 0.62, now, { lit: 0.9 }); const C = [[40, 264], [124, 238], [66, 200], [196, 258], [176, 206]]; C.forEach(([x, y], n) => { const q = ramp(s, 1 + n * 1.05, 2.2 + n * 1.05); fort(x, y, 0.46, 1, now, 1 - q); if (q > 0.02) { smoke(x, y - 26, 80, now, q * 0.9, 1); fire(x - 12, y - 22, 0.6 * q, now, q); } }); for (let n = 0; n < 54; n++) { const c = Math.min(4, Math.floor(cl(s / 7.4) * 5.2 - RND[n] * 0.5)), a = c < 0 ? [-80, 280] : C[c], b = c >= 4 ? [262, 214] : C[c + 1], f = cl((s - 0.4 - (c + 1) * 1.15 - RND[n]) * 0.9 + 0.6), u = c < 0 ? f : f, x = lerp(a[0], b[0], cl(u)) + (RND[n + 60] - 0.5) * (c >= 4 ? 190 : 80), y = lerp(a[1], b[1], cl(u)) + 6 + RND[n + 120] * (c >= 4 ? 44 : 20); one(x, y, FOE, 4.4, 1, now); }
    },
    told({ now, s }) {
      S.gateway(now, { lit: 0.3 }); reho(268, 216, 13, now, 1 - 0.3 * ramp(s, 4, 7)); mob(pts(18, 322, 244, 60, 20, 4), now, { r: 5.6, a: 0.9 }); const t = ramp(s, 0, 2.2); who(lerp(-20, 104, t), 232, 12.5, now, SHEMAIAH); say(108, 230, 0, now, SHEMAIAH, ramp(s, 2.2, 3.2), 44, 22, 0.4); haze(200, 140, 60, 60, 0.9 * ramp(s, 3.4, 6), FOE); for (let n = 0; n < 7; n++) fade(ramp(s, 3.6 + n * 0.3, 4.8 + n * 0.3), () => { const x = 180 + RND[n + 5] * 42, y = 160 + RND[n + 15] * 24; one(x, y, FOE, 3.4, 1, now); spear(x + 4, y + 3, 16, 1); });
    },
    humble({ now, s }) {
      S.courtyard(now, { y: 178, k: 1.08, lit: 0.8, dayK: 0.1 }); const d = ramp(s, 1.4, 4.6), k = ramp(s, 4, 7); above(200, k, now); reho(200, lerp(206, 236, d), lerp(13.5, 11, d), now, lerp(1, 0.75, d)); if (d > 0.6) haze(200, 242, 60, 16, d, REHOBOAM); for (let n = 0; n < 24; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (44 + RND[n] * 130), y = 206 + RND[n + 40] * 26; one(x, y + 26 * d, LAMP, lerp(6, 4.8, d), lerp(1, 0.7, d), now); } // 光一起沉到地上
    },
    spared({ now, s }) {
      sky(1); land(150); const k = ramp(s, 1, 4.6); haze(200, 150, 210, 120, 0.7 * k); above(200, k, now); jeru(200, 206, 0.86, now, { lit: lerp(0.4, 1, k) }); for (let n = 0; n < 90; n++) { const a = RND[n] * 6.283, r = lerp(118, 158, k) + RND[n + 100] * 50, x = 200 + Math.cos(a) * r * 1.35, y = 226 + Math.sin(a) * r * 0.3; if (y < 214 && Math.abs(x - 200) < 175) continue; one(x, y, FOE, 4.6, lerp(1, 0.6, k), now); if (n % 6 === 0) at(x + 4, y + 4, 1.4 * k, () => spear(0, 0, 26, 1)); } S.motes(200, 90, 20, 150, 0.2, 2.94, now, k, { n: 40 }); // 敌人退开一圈，城还在
    },
    serve({ now, s }) {
      day(0.3); land(150); S.nile(158, 178, now); for (const [x, k] of [[330, 0.5], [386, 0.36]]) S.pyramid(x, 152, k); jeru(60, 194, 0.5, now, { lit: 0.7 }); shi(334, 212, 14, now); const t = ramp(s, 0.2, 7), P = curve([20, 236], [120, 270], [220, 262], [300, 232]); road(P, 26, 18, 0.5); for (let n = 0; n < 6; n++) { const q = cl(t * 1.2 - n * 0.15) * 0.96; if (q <= 0) continue; const [x, y] = P(q); if (n === 1 || n === 4) { donkey(x, y + 2, 0.6, 1, now, { walk: t < 1 ? 1 : 0 }); S.sack(x - 2, y - 22, 0.6); } else { one(x, y - 5, n ? LAMP : REHOBOAM, n ? 6 : 8, 1, now); if (n) { S.jar(x + 14, y + 4, 24, 1); } } } // 年年把东西送到埃及王脚前
    },
    gold({ now, s }) {
      day(0.2); land(158); solTemple(284, 212, 1.4, now, 1 - 0.65 * ramp(s, 2, 7)); S.cedarHouse(64, 196, 0.6, now, { lit: 1 - 0.6 * ramp(s, 2, 7) }); const P = curve([282, 212], [250, 262], [130, 246], [-90, 262]); for (let n = 0; n < 11; n++) { const q = ramp(s, 0.2 + n * 0.4, 4.4 + n * 0.5) * lerp(1, 0.12, n / 10), [x, y] = P(q); if (q <= 0) continue; haze(x, y - 10, 28, 24, 0.6); if (n % 4 === 2) S.bowl(x, y + 9, 1.2, 0, 1), ell(x, y - 1, 9, 3), fill('#ffe08a'); else if (n % 4 === 3) S.jar(x, y + 10, 34, 1); else pavis(x, y + 12, 42, 1, (RND[n] - 0.5) * 0.3); one(x + 19, y + 9, FOE, 5.4, 1, now); } reho(372, 236, 11, now, 0.7); shi(30, 224, 12, now);
    },
    bronze({ now, s }) {
      S.hut(now, 0.5); S.hearth(76, 232, 1.35, now, 1); const X = [190, 252, 314, 376]; X.forEach((x, n) => { const a = ramp(s, 0.4 + n * 1.1, 1.6 + n * 1.1), k = ramp(s, 1.4 + n * 1.1, 2.6 + n * 1.1), q = Math.sin(Math.PI * cl((s - 0.6 - n * 1.1) / 1.2)); fade(a, () => { haze(x, 206, 46, 40, 1 - k, '255,150,80'); pavis(x, 238, 62, 0, 0); if (k < 1) fade((1 - k) * 0.6, () => { ell(x, 207, 28, 31); fill('rgba(255,150,70,0.8)'); }); }); if (q > 0.01) { one(x - 30, 200 - q * 20, LAMP, 6, 1, now); at(x - 22, 196 - q * 26, 0.6 - q * 0.9, () => { seg(0, 0, 26, 0, WOOD, 1, 3); box(22, -7, 9, 14, '#8a94b0', '236,242,255', 1, 1); }); } }); reho(128, 262, 11, now); // 一面一面打出来的铜盾
    },
    guard({ now, s }) {
      S.courtyard(now, { y: 178, k: 1.1, lit: 0.9 }); const t = ramp(s, 0.2, 5), y0 = lerp(284, 216, t); box(356, 178, 74, 60, '#39425f', '222,204,170', 1, 1.4); ashlar(330, R, 232, 5, 11, 2, 2); box(356, 194, 24, 38, 'rgba(255,206,122,0.6)', WOOD, 1, 1.5); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2), x = 200 + e * (44 + r * 15), y = y0 + r * 22 - 14, back = r === 2 && e > 0 ? ramp(s, 5.2, 7.4) : 0, X = lerp(x, 330, back), Y = lerp(y, 250, back); one(X + e * 18, Y, LAMP, 6.4, 1, now); spear(X + e * 26, Y + 10, 42, 1); pavis(X, Y + 13, 27, 0); } reho(200, y0 + 6, 13, now);
    },
    good({ now, s }) {
      const t = ramp(s, 0.4, 5.6); day(0.15 + 0.6 * t); land(140); for (let n = 0; n < 5; n++) fade(1 - t, () => S.cloud(40 + n * 90 - t * 200, 40 + (n % 2) * 16, 66, 24, now, 0, 1, 26, n * 9)); g.fillStyle = '#2a4a42'; g.fillRect(L, 142, R - L, 400); jeru(300, 176, 0.52, now, { lit: 1 }); S.house(74, 186, 0.62, now, { lit: 1 }); S.wheat(196, 34, now, { n: 240, x0: L, x1: R, k: 0.9 * lerp(0.4, 1, t) }); for (const x of [30, 100, 170, 240, 310, 380]) S.vine(x, 266, 0.95, now); mob(pts(9, 190, 216, 150, 7, 3), now, { r: 5.6 }); S.olive(156, 178, 0.9 * lerp(0.6, 1, t), now);
    },
    strong({ now, s }) {
      const t = ramp(s, 0, 5.6); day(0.2 + 0.4 * t); land(150); sun(66, lerp(160, 62, t), 13, now); jeru(214, 226, 1, now, { lit: 1 }); ashlar(66, 362, 232, Math.ceil(3 * t), 8, 1, 2); reho(lerp(-10, 200, ramp(s, 0, 3)), 254, 13.5, now); mob(pts(24, 200, 270, 180, 10, 7), now, { r: 5 }); haze(200, 250, 110, 50, 0.7 * t, REHOBOAM);
    },
    waver({ now, s }) {
      sky(0.7); land(150); solTemple(70, 196, 0.8, now, 0.9); S.hill(330, 118, 130, 204, '#2c3352'); rough(310, 122, 0.95); S.idol(346, 122, 1, 0); S.smoke(328, 108, 60, now, 0.7, 0.7); road((q) => [lerp(200, 78, q), lerp(274, 200, q)], 30, 14, 0.6); road((q) => [lerp(200, 330, q), lerp(274, 202, q)], 30, 14, 0.6); const u = s < 2.2 ? -0.42 * ramp(s, 0, 2) : s < 4.4 ? lerp(-0.42, 0.34, ramp(s, 2.2, 4.2)) : lerp(0.34, 0.82, ramp(s, 4.8, 7.2)), x = u < 0 ? lerp(200, 78, -u) : lerp(200, 330, u), y = lerp(264, u < 0 ? 200 : 214, Math.abs(u)); for (let n = 0; n < 9; n++) { const a = [[176, 252], [160, 244], [152, 238], [168, 247], [190, 258], [214, 256], [232, 246], [248, 238], [262, 228]][n], on = ramp(s, n * 0.55, 0.3 + n * 0.55); ell(a[0], a[1] + 8, 3, 1.8); fill(`rgba(${REHOBOAM},${0.75 * on})`); } reho(x, y, 13, now); // 往殿走几步，又折到高处去
    },
    war({ now, s }) {
      day(0.15); wild(136); const n0 = Math.sin(s * 0.95) * 22; S.hill(-40, 94, 180, 190, '#25443f'); S.hill(440, 94, 180, 190, '#332f52'); for (const e of [-1, 1]) for (let n = 0; n < 44; n++) { const r = Math.floor(n / 9), x = 200 + e * (26 + RND[n + 700] * 150) + n0, y = 188 + r * 16 + RND[n + 50] * 15, dead = RND[n + (e > 0 ? 500 : 560)] < 0.3 && s > 1.4 + RND[n + 620] * 5; if (dead) gone(x - n0, y, 4, e < 0 ? '250,206,176' : LAMP, 0.6); else { one(x, y, e < 0 ? '250,206,176' : LAMP, 5, 1, now); if (n % 4 === 0) spear(x - e * 6, y + 4, 32, 1, -e * 0.5); } } king(36, 172, 11.5, now, JEROBOAM); reho(364, 172, 11.5, now);
    },
    buried({ now, s }) {
      sky(1); land(150); jeru(246, 196, 0.84, now, { lit: 0.8 }); const k = ramp(s, 0.2, 1.8), c = ramp(s, 1.8, 3.8), u = ramp(s, 3.8, 6.4); tomb(94, 238, 0.94); if (k < 0.98) who(96, 222, 9, now, REHOBOAM, 1 - k); gone(96, 222, 6.4, REHOBOAM, k); if (c > 0.01) tomb(94, 238, 0.94, { shut: c }); who(258, 246, 12.5, now, ABIJAH); crown(lerp(96, 258, u), lerp(170, 231, u) - Math.sin(u * Math.PI) * 26, 1.47, 1); mob(pts(18, 316, 264, 70, 11, 8), now, { r: 5 });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
