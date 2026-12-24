// 《历代志下》第 11 章故事版的画面：仗没有打成，十五座设防的城，北边的祭司和利未人来归，王的一大家人。
// 光：罗波安 = 蓝紫加窄金额带，示玛雅 = 淡绿，利未人 = 亮蓝白，祭司 = 近白，以色列人 = 蓝白，耶罗波安 = 橙加额带，玛迦 = 浅玫红，玛哈拉 = 浅桃，亚比雅 = 淡紫。上帝只有从上面来的金光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ABIJAH, IVORY, JEROBOAM, LEVI, MAACAH, PRIEST, REHOBOAM, RND, SHEMAIAH, WOOD, judah } from './2chronicles-10.js';

const MAHALATH = '255,196,160', GIRL = '250,206,218', SON = '176,190,252';

export const BEATS = [
  { at: '挑出十八万战士', set: 'army', dur: 7.5, p: {} },
  { at: '不可以和你们的兄弟打仗', set: 'word', dur: 8, p: {} },
  { at: '没有再去攻打耶罗波安', set: 'home', dur: 7.5, p: {} },
  { at: '修起一座座设防的城', set: 'forts', dur: 8, p: {} },
  { at: '又存好粮食、油和酒', set: 'stores', dur: 7.5, p: {} },
  { at: '他还放进大盾牌和矛', set: 'arms', dur: 7.5, p: {} },
  { at: '他们就丢下牧场和产业', set: 'leave', dur: 8, p: {} },
  { at: '另外立了自己的祭司', set: 'goats', dur: 7.5, p: {} },
  { at: '也跟着他们来到耶路撒冷献祭', set: 'seek', dur: 8, p: {} },
  { at: '有三年，大家都照着', set: 'path', dur: 8, p: {} },
  { at: '后来又娶了玛迦', set: 'wives', dur: 7.5, p: {} },
  { at: '二十八个儿子', set: 'children', dur: 8, p: {} },
  { at: '立玛迦的儿子亚比雅', set: 'chief', dur: 7.5, p: {} },
  { at: '把儿子们分散到', set: 'spread', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

// 十五座城：围着耶路撒冷的三面
const TOWNS = [[196, 214], [150, 226], [238, 232], [210, 262], [104, 236], [120, 262], [52, 196], [66, 236], [262, 266], [164, 252], [30, 262], [62, 270], [92, 196], [118, 176], [306, 254]];

const sets = (K) => {
  const { at, ell, fill, g, ink, jar, path, seg, sky } = K;
  const S = judah(K), { above, ashlar, box, bigShield, calf, curve, day, donkey, fade, fort, haze, house, idol, jeru, king, land, mob, one, plinth, road, say, shape, sheep, spear, who } = S;
  /** 粗石：有棱角、底宽顶窄，不是圆头的碑 */
  const rough = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); path([[-14, 0], [-12, -13], [-8, -17], [-7, -33], [-2, -45], [3, -38], [5, -25], [10, -19], [14, 0]]); g.closePath(); fill('#565d78'); ink('226,220,206', 1, 1.3); path([[-2, -45], [-1, -27], [-5, -14], [-3, 0]]); ink('226,220,206', 0.4, 0.9); path([[-1, -27], [5, -25]]); ink('226,220,206', 0.4, 0.9); });
  const reho = (x, y, r, now, a = 1) => king(x, y, r, now, REHOBOAM, a), lev = (x, y, r, now, a = 1) => who(x, y, r, now, LEVI, a);
  return {
    army({ now, s }) {
      day(0.35); land(150); jeru(200, 192, 0.86, now, { lit: 0.9 }); const t = ramp(s, 0, 6); for (const e of [-1, 1]) for (let n = 0; n < 42; n++) { const q = cl(t * 1.4 - RND[n] * 0.4), x1 = 200 + e * (30 + (n % 7) * 19 + RND[n + 40] * 8), y1 = 222 + Math.floor(n / 7) * 9.5 + (RND[n + 80] - 0.5) * 9, x = lerp(x1 + e * 300, x1, q); one(x, y1, LAMP, 5, 1, now); if (n % 6 === 2) spear(x + 4, y1, 30, 1); } reho(200, 236, 13, now); // 两个支派从两边来
    },
    word({ now, s }) {
      day(0.2); land(150); jeru(336, 182, 0.6, now); const k = ramp(s, 1.6, 4), d = ramp(s, 4, 7); above(92, k, now); who(92, 220, 12.5, now, SHEMAIAH); say(98, 220, 0, now, SHEMAIAH, k * (1 - ramp(s, 6.6, 7.8)), 60, 20, 0.45); reho(324, 214, 12, now); for (let n = 0; n < 40; n++) { const x = 190 + (n % 8) * 24 + RND[n] * 8, y = 226 + Math.floor(n / 8) * 11; one(x, y, LAMP, 5, 1, now); if (n % 4 === 1) spear(x + 4, y + 2 + 6 * d, 32, 1, 1.45 * d); }
    },
    home({ now, s }) {
      const t = ramp(s, 0.2, 7); day(0.2 + 0.5 * t); land(150); const H = [[60, 178, 0.5], [136, 168, 0.4], [262, 168, 0.42], [344, 180, 0.52], [-50, 184, 0.54], [452, 186, 0.54]]; H.forEach(([x, y, k], n) => house(x, y, k, now, { lit: 0.2 + 0.8 * ramp(s, 4 + (n % 3) * 0.6, 5.6 + (n % 3) * 0.6) })); for (let n = 0; n < 48; n++) { const h = H[n % 6], q = ramp(s, RND[n] * 2, 4 + RND[n + 50] * 2.6), x0 = 150 + (n % 8) * 14, y0 = 246 + Math.floor(n / 8) * 7; one(lerp(x0, h[0] + (RND[n + 90] - 0.5) * 40, q), lerp(y0, h[1] + 9 + RND[n + 130] * 9, q), LAMP, lerp(5.4, 4, q), 1, now); } for (const [x, y, r] of [[120, 262, 1.5], [150, 250, 1.75], [196, 266, 1.4], [226, 246, 1.62], [262, 262, 1.2]]) at(x, y, r, () => spear(0, 30, 62, 1)); bigShield(330, 274, 40, 1.2); // 矛留在地上，人回了家
    },
    forts({ now, s }) {
      day(0.4); land(120); g.fillStyle = '#2a3048'; g.fillRect(L, 122, R - L, 400); jeru(200, 178, 0.52, now, { lit: 1 }); reho(286, 178, 9.5, now); TOWNS.map((p, n) => [...p, n]).sort((a, b) => a[1] - b[1]).forEach(([x, y, n]) => { const q = ramp(s, 0.3 + n * 0.42, 1.6 + n * 0.42); if (q > 0.01) { haze(x, y - 8, 30, 20, 0.5 * q); fort(x, y, 0.27, q, now, 1); } });
    },
    stores({ now, s }) {
      g.fillStyle = '#2a2c46'; g.fillRect(L, -400, R - L, 1100); ashlar(L, R, 200, 12, 17, 3, 2.4); g.fillStyle = 'rgba(16,20,40,0.45)'; g.fillRect(L, -400, R - L, 600); box(L, 24, R - L, 10, '#7a5a3a', WOOD, 1, 1.3); for (let n = 0; n < 24; n++) { ell(L + n * 53 + 10, 42, 7, 7); fill('#4a3424'); ink(WOOD, 1, 1); } g.fillStyle = '#20243c'; g.fillRect(L, 200, R - L, 500); seg(L, 200, R, 200, IVORY, 0.7, 1.2);
      haze(200, 150, 230, 120, 0.6); S.lamp(200, 104, now, 1, 1.5); box(178, 108, 44, 6, '#6a4a2e', WOOD, 1, 1.2); for (let n = 0; n < 9; n++) { const q = ramp(s, 0.2 + n * 0.3, 1.2 + n * 0.3); fade(q, () => S.sack(36 + (n % 4) * 30 + (n > 3 ? 15 : 0) + (n > 6 ? 15 : 0), 240 - (n > 3 ? 26 : 0) - (n > 6 ? 26 : 0) - (1 - q) * 20, 1.15)); } for (let n = 0; n < 6; n++) { const q = ramp(s, 2.4 + n * 0.3, 3.4 + n * 0.3); fade(q, () => { jar(178 + n * 21, 246 - (n % 2) * 14, 48, 1); }); } for (let n = 0; n < 5; n++) { const q = ramp(s, 4.2 + n * 0.3, 5.2 + n * 0.3); fade(q, () => S.skin(312 + (n % 3) * 34, 248 - Math.floor(n / 3) * 24, 1.05)); } who(lerp(-20, 146, ramp(s, 0, 2)), 262, 10, now, SON); // 粮食、油、酒，一样样搬进来
    },
    arms({ now, s }) {
      day(0.25); land(150); ashlar(-120, 520, 210, 8, 13, 1, 2.2); for (const x of [-120, 24, 376, 520]) S.tower(x, 211, 40, 128); box(180, 146, 40, 64, '#6a4a2e', WOOD, 1, 1.5); seg(200, 146, 200, 210, WOOD, 1, 1.4); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (44 + Math.floor(n / 2) * 36), q = ramp(s, 0.4 + n * 0.36, 1.6 + n * 0.36); if (q > 0) fade(q, () => { spear(x + 16, 254 - (1 - q) * 26, 80, 1, 0.06); bigShield(x, 254 - (1 - q) * 26 + (n % 4 > 1 ? 5 : 0), 54, n % 4 > 1 ? 0.1 : -0.07); }); } mob(S.pts(18, 200, 272, 190, 7, 5), now, { r: 4.6 });
    },
    leave({ now, s }) {
      sky(0.8); land(144); g.fillStyle = '#24423f'; g.fillRect(L, 146, 640, 400); path([[220, 146], [R, 146], [R, 700], [170, 700]]); g.closePath(); fill('#2a2c46'); S.tufts(150, 100, now, 60); house(44, 184, 0.62, now, { lit: 1 - ramp(s, 1, 3) }); house(110, 172, 0.44, now, { lit: 1 - ramp(s, 1.6, 3.6) }); for (const [x, y, k] of [[24, 236, 0.62], [70, 258, 0.7], [-30, 250, 0.7], [104, 222, 0.5]]) sheep(x, y, k, 0, 0.8); jeru(372, 178, 0.42, now, { lit: 1 }); const P = curve([60, 212], [150, 250], [240, 268], [356, 206]), t = ramp(s, 0.4, 7.2); road(P, 22, 8, 0.5); for (let n = 8; n >= 0; n--) { const q = cl(t * 1.15 - n * 0.09) * 0.94; if (q <= 0) continue; const [x, y] = P(q), k = lerp(1, 0.6, q); if (n === 3 || n === 6) { donkey(x, y + 6, 0.5 * k, 1, now, { walk: s < 7 ? 1 : 0 }); S.sack(x - 2, y - 14 * k, 0.5 * k); } else if (n % 4 === 1) who(x, y - 4, 8 * k, now, PRIEST); else lev(x, y - 4 + (n % 2) * 5, 8 * k, now); }
    },
    goats({ now, s }) {
      day(0.25); land(176); S.hill(200, 118, 250, 236, '#2a3a56'); const a = ramp(s, 0.4, 2), b = ramp(s, 1.4, 3), c = ramp(s, 2.4, 4); fade(a, () => idol(112, 124, 1.5, 0)); fade(b, () => { rough(196, 122, 1.55); S.goat(243, 126, 1.15, -1, now); }); fade(c, () => { plinth(312, 128, 0.62); calf(312, 124, 0.62, { dir: -1, now }); }); for (const [x, d] of [[86, a], [166, b], [278, c]]) S.smoke(x, 108, 60, now, d * 0.7, 0.7); king(60, 232, 12.5, now, JEROBOAM); for (let n = 0; n < 7; n++) { const q = ramp(s, 2.6 + n * 0.3, 5.4 + n * 0.3); one(lerp(90 + n * 12, 112 + n * 30, q), lerp(244 + (n % 3) * 9, 142 + RND[n + 9] * 18, q), ['244,190,150', '176,226,176', '250,208,216', '150,206,244', '226,214,130', '206,190,240', '236,226,190'][n], 5.6, 1, now); } mob(S.pts(24, 260, 262, 130, 11, 3), now, { r: 4.8 });
    },
    seek({ now, s }) {
      S.courtyard(now, { y: 196, k: 1.22, lit: 1, altar: 322 }); const t = ramp(s, 0, 7); for (let n = 0; n < 30; n++) { const c = [LAMP, '190,226,206', '250,220,190', '206,196,246', '244,206,216'][n % 5], q = cl(t * 1.3 - RND[n] * 0.3), x1 = 30 + RND[n + 40] * 230, y1 = 226 + RND[n + 80] * 46; one(lerp(x1 - 330, x1, q), lerp(y1 + 10, y1, q), c, 5.4, 1, now); } for (let n = 0; n < 4; n++) sheep(lerp(-260 + n * 40, 96 + n * 48, t), 250 + (n % 2) * 16, 0.62, t < 1 ? now * 5 + n : n, 0); lev(272, 236, 8, now); who(388, 246, 8, now, PRIEST);
    },
    path({ now, s }) {
      day(0.45); land(150); for (let n = 0; n < 3; n++) fade(ramp(s, 1.6 + n * 1.8, 2.6 + n * 1.8), () => S.oak(40 + n * 52, 176 - n * 5, 0.5, now)); jeru(330, 178, 0.6, now, { lit: 1 }); const P = curve([-40, 270], [110, 276], [150, 206], [306, 184]); road(P, 44, 10, 0.7); for (let n = 0; n < 34; n++) { const [x, y] = P(n / 34), k = lerp(1, 0.45, n / 34), who2 = n % 4 > 1, e = n % 2 ? 1 : -1, d = (who2 ? 8 : -7) + e * 3.2; haze(x, y + d * k, 10 * k, 7 * k, 0.8); ell(x + RND[n] * 4, y + d * k, 5.4 * k, 2.4 * k, -0.25 + e * 0.12); fill(`rgba(${who2 ? '255,204,92' : GOLD},0.95)`); } const t = ramp(s, 0, 7.4) * 0.72; for (let n = 14; n > 0; n--) { const q = t - n * 0.026; if (q < 0) continue; const [x, y] = P(q), k = lerp(1, 0.6, q); one(x + (RND[n] - 0.5) * 16 * k, y - 8 * k + (RND[n + 20] - 0.5) * 16 * k, n % 3 ? LAMP : LEVI, 6 * k, 1, now); } const [x, y] = P(t); reho(x, y - 9, 12 * lerp(1, 0.66, t), now); // 金色的脚印是大卫和所罗门留下的，三棵树是三年
    },
    wives({ now, s }) {
      S.cedarRoom(now, { win: 62, view: () => sky(1) }); S.lamp(338, 208, now, 1, 1.6); const a = ramp(s, 0.2, 2), b = ramp(s, 2.4, 4.4), k = ramp(s, 4.4, 6.6); S.mat(200, 262, 110); who(lerp(-20, 104, a), 226, 11, now, MAHALATH, 1 - 0.25 * k); who(lerp(430, 272, b), 226, 12, now, MAACAH); reho(lerp(180, 230, k), 224, 13.5, now); haze(252, 222, 90, 60, k, MAACAH);
    },
    children({ now, s }) {
      sky(1); land(150); S.cedarHouse(200, 196, 1, now, { lit: 1 }); reho(174, 214, 11, now); who(204, 214, 9.5, now, MAACAH); for (let n = 0; n < 88; n++) { const boy = n < 28, m = boy ? n : n - 28, q = ramp(s, 0.4 + n * 0.055, 1.6 + n * 0.055), e = boy ? -1 : 1, w = boy ? 126 : 176, x1 = 200 + e * (boy ? 26 : 14) + e * RND[m * 2 + (boy ? 0 : 300)] * w, y1 = 226 + RND[m * 2 + 1 + (boy ? 0 : 300)] * 46; if (q > 0) one(lerp(190, x1, q), lerp(200, y1, q), boy ? SON : GIRL, 4.6, q, now); } // 二十八点蓝的，六十点粉的
    },
    chief({ now, s }) {
      S.cedarRoom(now, { win: 62, view: () => sky(1) }); const t = ramp(s, 0.6, 3), k = ramp(s, 3, 5.4); reho(306, 214, 13, now); who(352, 226, 10, now, MAACAH); for (let n = 0; n < 27; n++) one(26 + RND[n + 600] * 160, 220 + RND[n + 640] * 48, SON, 5.4, 0.9, now); const x = lerp(120, 236, t), y = 236; haze(x, y, 90, 60, k, ABIJAH); who(x, y, lerp(8, 12, k), now, ABIJAH); at(lerp(298, 254, k), 252, lerp(0.5, 0.06, k), () => { for (const [c, w] of [['236,190,130', 5], ['120,80,50', 3]]) { shape([[0, 0], [-3, -22, 1, -44], [3, -56, -4, -62]]); ink(c, 1, w); } }); // 王把一根领头的杖交给他
    },
    spread({ now, s }) {
      day(0.35); land(120); g.fillStyle = '#2a3048'; g.fillRect(L, 122, R - L, 400); const C = [[64, 176], [44, 236], [116, 262], [200, 270], [288, 260], [356, 232], [340, 176]]; for (const [x, y] of C) road((q) => [lerp(200, x, q), lerp(190, y, q)], 9, 6, 0.6); jeru(200, 184, 0.5, now, { lit: 1 }); C.forEach(([x, y], n) => fort(x, y, 0.4, 1, now, 0.3 + 0.7 * ramp(s, 4.6 + n * 0.2, 6 + n * 0.2))); reho(200, 210, 10.5, now); C.forEach(([x, y], n) => { const q = ramp(s, 0.6 + n * 0.3, 5 + n * 0.3); for (let m = 0; m < 4; m++) { const u = cl(q * 1.12 - m * 0.04), X = lerp(200, x, u), Y = lerp(206, y + 7, u); if (u > 0.03) m === 3 ? S.sack(X + 17, Y + 5, 0.4) : one(X + m * 5 - 5, Y, SON, 4.6, 1, now); } });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
