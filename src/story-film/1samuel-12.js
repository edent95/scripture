// 《撒母耳记上》第 12 章故事版的画面：撒母耳的告别讲话（在吉甲）。
// 光：撒母耳 = 暖白（年老了，光淡一些、外面多一圈），扫罗 = 紫加王冠，以色列人 = 蓝白，敌人 = 红；摩西 = 金加一根杖，亚伦 = 橙（和出埃及记一样）。
// 上帝不画样子：只有从上面来的金光。经文写的是雷和雨，没有写闪电，所以只画云、雨和雷声一圈圈的弧。
// 方位：埃及在左（西南），非利士人在左（西），夏琐在上（北），摩押、亚扪在右（东）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, SAMUEL } from './1samuel-1.js';
import { KISH, SAUL, king } from './1samuel-10.js';

const STONE = '222,204,170', WOOD = '196,150,100', OLD = '240,240,244', GRAIN = '236,200,116', CLAY = '214,140,100';
const RND = (() => { const r = seeded(1612); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '王在你们前头走', set: 'walk', dur: 6.5, p: {} },
  { at: '我已经年老，头发白了', set: 'years', dur: 7.5, p: {} },
  { at: '我拿过谁的牛', set: 'whose', dur: 7, p: {} },
  { at: '他们说：「他们是见证', set: 'witness', dur: 6.5, p: {} },
  { at: '耶和华差了摩西和亚伦来', set: 'egypt', dur: 7.5, p: {} },
  { at: '可是他们忘了耶和华他们的上帝', set: 'press', dur: 7, p: {} },
  { at: '去事奉巴力和亚斯他录', set: 'idols', dur: 7.5, p: {} },
  { at: '耶和华就差了耶路巴力', set: 'saved', dur: 7, p: {} },
  { at: '你们看见亚扪人的王拿辖来攻击你们', set: 'wanted', dur: 7, p: {} },
  { at: '百姓和王都跟从他', set: 'follow', dur: 7, p: {} },
  { at: '如果你们不听耶和华的话', set: 'against', dur: 6.5, p: {} },
  { at: '现在不是割麦子的时候吗', set: 'reap', dur: 7, p: { storm: 0 } },
  { at: '他就会降下雷和雨', set: 'reap', dur: 8, p: { storm: 1 } },
  { at: '求你为你的仆人们向耶和华你的上帝祷告', set: 'plead', dur: 6.5, p: { calm: 0 } },
  { at: '不要转身离开耶和华', set: 'plead', dur: 7, p: { calm: 1 } },
  { at: '因为它们是虚空的', set: 'hollow', dur: 7, p: {} },
  { at: '不会丢弃他的子民', set: 'keep', dur: 7, p: {} },
  { at: '我绝不会停止为你们祷告', set: 'pray', dur: 7.5, p: {} },
  { at: '善良正直的路教导你们', set: 'way', dur: 7, p: {} },
  { at: '你们和你们的王都要被除灭', set: 'swept', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, b.set === 'reap' ? { storm: 0 } : b.set === 'plead' ? { calm: 0 } : {}]));

const sets = (K) => {
  const { g, at, clouds, ell, fill, horse, ink, light, moon, path, ring, seg, sky, spokes } = K;
  const S = king(K), { circlet, above, box, crown, curve, day, donkey, dots, fade, foe, folk, haze, hill, house, jordan, land, mat, olive, one, out, ox, prints, quad, road, sam, saul, say, seat, shape, smoke, spear, tabernacle, tent, tufts, twelve, village } = S;
  /** 年老的撒母耳：光淡一点，外面两圈白 */
  const elder = (x, y, r, now, a = 1) => { one(x, y, SAMUEL, r, a, now); ring(x, y, r * 1.5, OLD, 0.9 * a, 1.3); ring(x, y, r * 2, OLD, 0.4 * a, 0.9); };
  const moses = (x, y, r, now) => { one(x, y, GOLD, r, 1, now); at(x + r * 1.6, y + r, 0.05, () => { shape([[0, r * 1.5], [0, -r * 3.4]]); ink(GOLD, 1, 2); }); };
  /** 立石：底边中间在 (x, y)；horn 顶上刻一对牛角 */
  const stele = (x, y, k, horn, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); path(horn ? [[-23, 0], [-18, -30], [-16, -58], [-7, -84], [2, -72], [9, -66], [15, -40], [18, -18], [23, 0]] : [[-21, 0], [-17, -26], [-9, -48], [-6, -62], [6, -76], [12, -54], [16, -28], [21, 0]]); g.closePath(); fill('#5a4a52'); ink('232,190,170', 1, 1.5); for (const v of horn ? [-14, -30, -46] : [-12, -26, -40]) seg(-13, v, 11, v - 5, '232,190,170', 0.55, 1.2); }));
  /** 雨：a 多大 */
  const rain = (now, a, y1 = 260) => { if (a <= 0.02) return; for (let n = 0; n < 190; n++) { const q = (now * 1.25 + RND[n]) % 1, x = L + RND[(n * 7 + 3) % 1400] * (R - L), y = lerp(-90, y1, q); seg(x, y, x - 4, y + 15, '196,216,250', a * (0.35 + 0.4 * RND[n + 200]), 1.1); } for (let n = 0; n < 40; n++) { const q = (now * 1.6 + RND[n + 500]) % 1, x = L + RND[n + 540] * (R - L), y = 210 + RND[n + 600] * 52; ell(x, y, 1 + q * 7, 0.5 + q * 2.2); ink(LAMP, 0.6 * a * (1 - q), 0.9); } };
  /** 雷声：从云里滚出来的一圈圈弧，不画闪电 */
  const thunder = (x, y, now, a) => { for (let n = 0; n < 5; n++) { const q = (now * 0.42 + n / 5) % 1; g.beginPath(); for (let m = -14; m <= 14; m++) { const t = Math.PI / 2 + (m / 14) * 1.15, w = 30 + q * 150 + Math.sin(m * 1.7 + n * 2) * 4; g[(m + n * 3 + 40) % 8 < 5 ? 'lineTo' : 'moveTo'](x + Math.cos(t) * w * 1.35, y + Math.sin(t) * w); } ink(LAMP, 0.85 * a * Math.sin(Math.PI * q), 2.2 - q); } };
  /** 一丛麦子；cut 割掉几成，lean 往哪边倒 */
  const stalk = (x, y, h, now, lean = 0, a = 1) => { const w = Math.sin(now * 1.2 + x * 0.05) * 2 + lean * h * 0.55, tx = x + w, ty = y - h * (1 - Math.abs(lean) * 0.2); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, tx, ty); ink(GRAIN, 0.9 * a, 1.2); for (let n = 0; n < 4; n++) for (const e of [-1, 1]) { ell(tx + e * 1.9 - w * 0.06 * n, ty + n * 3.4, 1.3, 2.3, e * 0.5); fill(`rgba(${GRAIN},${a})`); } };
  const sheaf = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = -5; n <= 5; n++) { shape([[n * 1.8, 0], [n * 0.7, -13, n * 2.7, -28]]); ink(GRAIN, 1, 1.5); ell(n * 2.9, -31, 1.7, 3.6, n * 0.08); fill(`rgb(${GRAIN})`); } seg(-5, -13, 5, -13, WOOD, 1, 3); });
  const sickle = (x, y, k, r = 0) => at(x, y, r, () => { g.scale(k, k); g.beginPath(); g.arc(0, -14, 13, -0.9, Math.PI * 0.95); ink('190,200,222', 1, 3); g.beginPath(); g.arc(0, -14, 11.6, -0.8, Math.PI * 0.9); ink('240,246,255', 0.8, 0.9); seg(-13, -13, -18, 3, WOOD, 1, 4); });
  const chariot = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); horse(46, 0, 0.62, now * 6, 1, ['#3a2a3c', FOE, GOLD]); seg(-8, -12, 34, -18, WOOD, 1, 2); shape([[-24, -10], [-26, -34, -10, -34], [6, -32, 6, -10]]); g.closePath(); fill('#5c3030'); ink(FOE, 1, 1.6); spokes(-8, -2, 11, now * 4, GOLD, 1); });
  const rise = (x, y, now, a, { n = 7, dx = 20, fan = 0.16, reach = 80, c = LAMP } = {}) => { for (let k = 0; k < n; k++) { const e = k - (n - 1) / 2, dir = Math.sin(e * fan), up = -Math.cos(e * fan); for (let m = 0; m < 3; m++) { const q = (now * 0.24 + k * 0.37 + m / 3) % 1, r = q * reach, l = 13, X = x + e * dx + dir * r, Y = y + up * r, w = k % 2 ? 2.4 : -2.4; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + dir * l * 0.5 + w, Y + up * l * 0.5, X + dir * l, Y + up * l); ink(k % 2 ? c : LAMP, 0.95 * a * Math.sin(Math.PI * q), 1.6); } } }; // 声音顺着各个方向散出去：一根根短线，不画一叠弧线（像 Wi-Fi）
  return {
    walk({ now, s }) {
      day(0.4); land(170); twelve(60, 190, 90, 18, 0.9); road((q) => [lerp(-60, 460, q), 236 - Math.sin(q * 3) * 10], 38, 34); tufts(214, 60, now, 40); const t = ramp(s, 0.2, 5.4), o = lerp(-70, 0, t); for (let n = 0; n < 60; n++) folk(o + 214 - RND[n] * 330, 214 + RND[n + 70] * 40, 4.1); const sx = lerp(190, 322, t), ex = lerp(250, 262, t), ey = lerp(222, 192, t); prints((q) => [lerp(180, sx - 12, q), 236], 1, SAUL, 1.3, 0.1); prints((q) => [lerp(236, ex, q), lerp(236, ey + 10, q)], t, OLD, 1.1, 0.14); saul(sx, 222, 13, now); elder(ex, ey, 9.5, now); // 王走到前头，老人让到路边
    },
    years({ now, s }) {
      day(0.28); land(150); tabernacle(56, 160, 0.42, now, { open: 0.8, fence: 0 }); const P = curve([66, 162], [170, 172], [20, 236], [300, 226]), t = ramp(s, 0.3, 6.8); road(curve([66, 162], [170, 172], [0, 240], [460, 230]), 5, 42); for (const [x, y, k] of [[190, 176, 0.5], [318, 180, 0.6], [370, 190, 0.75]]) olive(x, y, k, now); for (let n = 0; n < 40; n++) { const q = t - 0.12 - RND[n] * 0.32; if (q < 0.12) continue; const [x, y] = P(q); folk(x + (RND[n + 50] - 0.5) * 24 * q, y + (RND[n + 90] - 0.5) * 34 * q, lerp(1.6, 4.4, q)); } prints(P, t, SAMUEL, 1.3, 0.035); const [x, y] = P(t), r = lerp(3.2, 13.5, t); light(x, y - r * 0.4, r, SAMUEL, 1); const k = ramp(s, 4.4, 6.6); ring(x, y - r * 0.4, r * 1.5, OLD, k, 1.4); ring(x, y - r * 0.4, r * 2, OLD, 0.5 * k, 1); // 从会幕里的小孩，走到头发白了
    },
    whose({ now, s }) {
      day(0.4); land(168); const a = ramp(s, 0, 2.6), b = ramp(s, 1.4, 4), c = ramp(s, 3.8, 5.4); const x0 = lerp(-60, 78, a), x1 = lerp(480, 312, b); ox(x0, 236, 0.92, a < 1 ? now * 4 : 0.7); one(x0 - 46, 186, LAMP, 8, 1, now); shape([[x0 - 42, 192], [x0 - 10, 206, x0 + 26, 194]]); ink(GOLD, 0.95, 1.5); donkey(x1, 238, 1, -1, now, { walk: b < 1 ? 1 : 0 }); one(x1 + 52, 182, LAMP, 8, 1, now); shape([[x1 + 48, 188], [x1 + 10, 206, x1 - 28, 200]]); ink(GOLD, 0.95, 1.5); elder(200, 192, 12, now); quad([[166, 252], [174, 230], [226, 230], [234, 252]], '#2c3458', SAMUEL, 1, 1.4); haze(200, 241, 40, 18, 0.8 * c, SAMUEL); // 牛和驴都在自己主人手里；他面前的布是空的
    },
    witness({ now, s }) {
      day(0.3); land(172); const v = ramp(s, 0, 1.4), k = ramp(s, 2, 4.6); above(200, 0.15 + 0.95 * k, now, -80); elder(200, 206, 12, now); haze(312, 190, 90, 70, 1.1 * k); saul(312, 200, 13, now); ring(312, 192, 30, GOLD, 0.9 * k, 1.5); for (let n = 0; n < 60; n++) folk(-120 + RND[n] * 250, 196 + RND[n + 60] * 58, 4, 1); for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(70, 212, 72 + q * 36, -0.4, 0.4); ink(LAMP, 0.9 * v * Math.sin(Math.PI * q), 1.7); }
    },
    egypt({ now, s }) {
      day(0.45); land(162); for (const [x, w] of [[14, 62], [84, 38]]) { path([[x - w, 168], [x, 168 - w * 1.1], [x + w, 168]]); g.closePath(); fill('#5a4636'); ink(STONE, 0.95, 1.4); for (let n = 1; n < 7; n++) seg(x - w + (n * w) / 7, 168 - (n * w * 1.1) / 7, x + w - (n * w) / 7, 168 - (n * w * 1.1) / 7, STONE, 0.3, 0.8); } const t = ramp(s, 0, 6.6), lit = ramp(s, 5, 7); village(366, 178, 0.5, lerp(0.15, 1, lit), now, 0.2); village(310, 186, 0.3, lerp(0.15, 1, lit), now, 0.5); for (const [x, y, k] of [[262, 184, 0.6], [394, 206, 0.8]]) olive(x, y, k, now); const lx = lerp(96, 292, t); haze(lx - 40, 214, 160, 60, 0.7); for (let n = 0; n < 96; n++) { const x = lx - 24 - RND[n] * 220, y = 200 + RND[n + 100] * 54; folk(x, y - Math.abs(Math.sin(now * 5 + n)) * 1.6, 3.8); } for (let n = 0; n < 4; n++) S.sheep(lx - 74 - n * 40, 262 + (n % 2) * 5, 0.5, 1, now); prints((q) => [lerp(60, lx, q), 262], 1, LAMP, 1, 0.05); moses(lx + 4, 210, 11, now); one(lx - 8, 240, KISH, 9, 1, now);
    },
    press({ now, s }) {
      const t = ramp(s, 0.6, 5.6); sky(0.7); land(142); fade(1 - 0.8 * t, () => above(200, 0.9, now, -80)); const E = [[-0.5, FOE]]; for (let n = 0; n < 58; n++) { const d = Math.sqrt(RND[n]), a = RND[n + 60] * TAU, w = lerp(1.5, 0.72, t); folk(200 + Math.cos(a) * d * 78 * w + Math.sin(now * 10 + n) * t, 216 + Math.sin(a) * d * 28 * w, 4); }
      for (let n = 0; n < 40; n++) { const x = lerp(-150, 76, t) - RND[n + 200] * 130, y = 180 + RND[n + 240] * 74; foe(x, y, 4); if (n % 3 === 0) spear(x + 6, y + 6, 28, 1, 0.5); } for (let n = 0; n < 40; n++) { const x = lerp(550, 324, t) + RND[n + 300] * 130, y = 180 + RND[n + 340] * 74; foe(x, y, 4); if (n % 3 === 0) spear(x - 6, y + 6, 28, 1, -0.5); } for (let n = 0; n < 26; n++) { const x = 120 + RND[n + 400] * 170, y = lerp(128, 168, t) + RND[n + 440] * 13; foe(x, y, lerp(2.6, 3.6, t)); } chariot(lerp(150, 176, t), lerp(142, 172, t), 0.62, now); chariot(lerp(226, 246, t), lerp(140, 169, t), 0.62, now + 1); // 上是北边西西拉的战车，左是非利士人，右是摩押
    },
    idols({ now, s }) {
      const t = ramp(s, 1, 6.2); day(0.2); land(168); above(330, 0.4 + 0.6 * t, now, -80); stele(56, 226, 1.15, true); stele(124, 222, 1.05, false); for (const x of [56, 124]) { shape([[x - 11, 238], [x - 8, 247, x, 247], [x + 8, 247, x + 11, 238]]); g.closePath(); fill('#6a4030'); ink(CLAY, 1, 1.2); smoke(x, 238, 80, now, 0.8 * (1 - t), 0.6); } for (let n = 0; n < 40; n++) { const k = ramp(s, 0.8 + RND[n + 90] * 2, 4 + RND[n + 90] * 2.2), x0 = 20 + RND[n] * 150, y0 = 234 + RND[n + 40] * 28, x1 = 254 + RND[n + 130] * 130, y1 = 208 + RND[n + 170] * 46, x = lerp(x0, x1, k), y = lerp(y0, y1, k) - Math.sin(Math.PI * k) * 10; folk(x, y, 4.2); if (n % 3 === 0) prints((q) => [lerp(x0, x - 6, q), lerp(y0 + 6, y + 6, q)], k, LAMP, 0.8, 0.12); } rise(322, 200, now, 0.9 * t, { n: 9, dx: 15, fan: 0.06, reach: 90 });
    },
    saved({ now, s }) {
      const t = ramp(s, 0.6, 5.6), k = ramp(s, 4, 6.4); day(0.35); land(142); above(200, 0.7, now, -84); village(200, 214, 0.52, lerp(0.15, 1, k), now, 0.3); for (let n = 0; n < 22; n++) { const a = RND[n] * TAU; folk(200 + Math.cos(a) * 84, 226 + Math.sin(a) * 18, 3.6); } const D = [[-1, 0.1, 98, 206, '255,214,130'], [1, 0.1, 304, 208, '236,186,120'], [-0.45, -1, 142, 166, '186,220,190'], [0.45, -1, 258, 166, SAMUEL]]; D.forEach(([dx, dy, x, y, c], m) => { const px = lerp(200 + (x - 200) * 0.75, x, t), py = lerp(196 + (y - 196) * 0.75, y, t); for (let n = 0; n < 17; n++) { const u = lerp(26, 150, t) + RND[n + m * 20 + 100] * 60, w = (RND[n + m * 20 + 200] - 0.5) * 70; const ex = px + dx * u + (dy ? w * (Math.abs(dy) > 0.5 ? 1 : 0) : 0), ey = Math.abs(dy) > 0.5 ? py - 8 - u * 0.12 : py + w * 0.6; if (ey > 138) foe(ex, ey, 3.8, lerp(1, 0.55, t)); } one(px, py, c, 11, 1, now); for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; g.beginPath(); const A = Math.atan2(dy * 0.5, dx); g.arc(px, py, 16 + q * 34, A - 0.7, A + 0.7); ink(c, 0.95 * (1 - q), 1.8); } });
    },
    wanted({ now, s }) {
      const t = ramp(s, 0.2, 2.8), k = ramp(s, 2.6, 5.6); sky(0.7); land(170); above(170, 1, now, -84); haze(170, 60, 230, 150, 0.7); jordan(330, 172, now, 20); for (let n = 0; n < 26; n++) foe(lerp(470, 392, t) + RND[n] * 90, 196 + RND[n + 30] * 54, 3.8); one(lerp(450, 374, t), 214, FOE, 12, 1, now); spear(lerp(474, 396, t), 234, 52, 1); seat(236, 238, 1.15); haze(236, 186, 70, 50, k, SAUL); fade(lerp(0.15, 1, k), () => circlet(236, 196, 1.9)); for (let n = 0; n < 54; n++) { const a = RND[n + 100] * TAU, d = Math.sqrt(RND[n + 160]), x = lerp(150, 186, k) + Math.cos(a) * d * lerp(120, 78, k) - 40, y = 224 + Math.sin(a) * d * 30; folk(x, y + Math.sin(now * 12 + n) * t * (1 - k) * 1.5, 4); } say(150, 214, -0.2, now, LAMP, k, 50, 22, 0.4); // 头上一直有金光，他们却只看那顶空的王冠
    },
    follow({ now, s }) {
      day(0.5); land(158); const P = curve([-60, 262], [150, 268], [190, 196], [330, 158]), t = lerp(0.3, 0.82, ramp(s, 0, 6.6)); haze(334, 110, 200, 130, 1.2); above(330, 1, now, -90); road(P, 46, 5); for (const [x, y, k] of [[60, 200, 0.8], [120, 186, 0.62], [330, 226, 0.95], [262, 208, 0.7], [392, 204, 0.8]]) olive(x, y, k, now); tufts(200, 70, now, 60, '170,216,160'); for (let n = 60; n >= 0; n--) { const q = t - 0.07 - RND[n] * 0.4; const [x, y] = P(Math.max(0, q)); folk(x + (RND[n + 70] - 0.5) * 20, y - 4 + (RND[n + 140] - 0.5) * lerp(30, 8, q), lerp(5, 2.6, q)); } const [x, y] = P(t); prints(P, t, SAUL, 1, 0.05, 0.3); saul(x, y - 8, lerp(12, 8, ramp(s, 0, 6.6)), now);
    },
    against({ now, s }) {
      const t = ramp(s, 0.4, 5.6); sky(0.5); land(158); fade(1 - 0.75 * t, () => { haze(334, 110, 200, 130, 1); }); road(curve([-60, 262], [150, 268], [190, 196], [330, 158]), 46, 5, 0.8); for (let n = 0; n < 26; n++) { const x = -40 + n * 17 + RND[n] * 8, y = 240 + RND[n + 20] * 24; if (x > 190) for (const e of [-1, 0, 1]) { shape([[x, y], [x + e * 6, y - 12, x + e * 13, y - 16]]); ink('150,120,128', 0.85, 1.3); seg(x + e * 6, y - 10, x + e * 9, y - 5, '150,120,128', 0.8, 1); } } // 离开那条路，走进荆棘里，迎面压下来一阵黑风
      const G = curve([150, 236], [200, 236], [250, 250], [320, 240]); for (let n = 0; n < 46; n++) { const q = cl(t * 1.15 - RND[n] * 0.3), [x, y] = G(q); folk(x + (RND[n + 60] - 0.5) * 60, y - 6 + (RND[n + 120] - 0.5) * 30, 4, lerp(1, 0.5, t)); } const [x, y] = G(t); one(x + 14, y - 12, SAUL, 11, 1 - 0.3 * t, now); at(x + 14, y - 25, 0.6 * t, () => circlet(0, 0, 1.3)); for (let n = 0; n < 34; n++) { const q = (now * 0.7 + RND[n + 200]) % 1, u = RND[n + 240] * 300, X = 470 - q * 190 + u * 0.3 - 60, Y = -40 + q * 230 + (RND[n + 280] - 0.5) * 60; shape([[X, Y], [X - 22, Y + 20, X - 34, Y + 46]]); ink(n % 3 ? '20,14,30' : '196,96,80', 0.95 * t * Math.sin(Math.PI * q), n % 3 ? 5 : 1.6); }
    },
    reap({ now, s, p, B }) {
      const k = p.storm; day(0.75 * (1 - k)); if (k < 0.98) fade(1 - k, () => { haze(300, 44, 150, 120, 1.3, '255,214,130'); ell(300, 44, 16, 16); fill('#ffe29e'); }); land(158); const cut = B.p.storm ? 1 : ramp(s, 0.4, 5.6), cx = lerp(-60, 190, cut); for (let r = 0; r < 5; r++) for (let n = 0; n < 76; n++) { const x = L + n * 16.4 + RND[(n + r * 80) % 1400] * 9, y = 178 + r * 19, h = 25 + r * 3; if (x < cx + r * 7) { seg(x, y, x + 1, y - 5, GRAIN, 0.8, 1.1); continue; } stalk(x, y, h, now, -0.75 * k + 0.12 * k * Math.sin(now * 3 + x * 0.04), 1 - 0.25 * k); } for (const [x, y, z] of [[24, 200, 0.8], [76, 226, 1], [122, 196, 0.8], [-60, 214, 0.9], [-140, 230, 1]]) if (cx > x + 20) sheaf(x, y, z);
      for (const [d, y] of [[8, 196], [20, 222], [30, 248]]) { one(cx + d, y, LAMP, 7, 1, now); sickle(cx + d + 15, y + 11, 0.62, Math.sin(now * 4 + d) * 0.4 * (cut < 1 ? 1 : 0)); } clouds(k); if (k > 0) { thunder(200, -10, now, k); rain(now, k); } elder(lerp(96, 110, k), 240, 12, now); if (k > 0) dots((q) => [110 + Math.sin(q * 7 + now) * 5, lerp(222, 40, q)], cl(k * 1.4), SAMUEL, 14, 1.8);
    },
    plead({ now, s, p, B }) {
      const c = p.calm; day(0.1 + 0.4 * c); land(170); above(200, c, now, -80); clouds(1 - 0.85 * c, 170 * c); rain(now, 1 - c); thunder(200, -20, now, 0.7 * (1 - c)); for (const [x, y] of [[20, 206], [388, 208]]) S.fade(1, () => sheaf(x, y, 1)); for (let n = 0; n < 74; n++) { const a = RND[n + 300] * TAU, d = 0.42 + RND[n + 400] * 0.5, w = lerp(B.p.calm ? 0.82 : lerp(2.3, 0.82, ramp(s, 0.2 + RND[n], 3.4 + RND[n] * 2)), 1.35, c); folk(200 + Math.cos(a) * d * 150 * w + Math.sin(now * 22 + n) * 1.4 * (1 - c), 226 + Math.sin(a) * d * 40 * lerp(0.9, 1.1, c), 4.2, lerp(0.75, 1, c)); } elder(200, lerp(214, 206, c), 14, now); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU + 0.3, q = (now * 0.5 + n * 0.31) % 1, r = lerp(88, 32, q); ell(200 + Math.cos(a) * r, 220 + Math.sin(a) * r * 0.32, 2, 2); fill(`rgba(${LAMP},${(1 - c) * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 3; n++) { const q = (now * 0.22 + n / 3) % 1; ell(200, 214, 30 + q * 150, 10 + q * 40); ink(SAMUEL, 0.8 * c * (1 - q), 1.5); } saul(310, 200, 10, now);
    },
    hollow({ now, s }) {
      const t = ramp(s, 1.8, 5), d = ramp(s, 3, 6); sky(0.7); land(190); const x = 206, y = 238, sh = [[-1.1, 0.3], [1.2, -0.2], [-0.7, -0.5], [0.9, 0.6]]; box(x - 46, y - 12, 92, 14, '#3c4664', STONE, 1, 1.4); // 一尊陶做的牛像，裂开来，里面什么也没有
      const piece = (f, n) => { const [a, b] = sh[n]; at(x + a * 58 * t, y - 12 + (n > 1 ? 1 : 1) * t * t * (n % 2 ? 22 : 26), b * 1.7 * t, () => { g.save(); const Q = [[-90, -120, 90, 62], [0, -120, 90, 62], [-90, -58, 90, 60], [0, -58, 90, 60]][n]; g.beginPath(); g.rect(...Q); g.clip(); f(); g.restore(); }); }; const bull = () => { shape([[-44, 0], [-42, -26, -46, -44], [-44, -62, -22, -62], [0, -64, 14, -62], [20, -80, 34, -82], [50, -82, 56, -66], [58, -56, 46, -52], [38, -48, 34, -38], [32, -20, 34, 0], [22, 0], [20, -20, 16, -26], [-6, -20, -26, -26], [-30, -12, -30, 0]]); g.closePath(); fill('#7a4632'); ink('240,176,136', 1, 2); shape([[30, -80], [22, -92, 30, -102]]); ink('255,206,140', 1, 4); shape([[42, -82], [46, -96, 56, -98]]); ink('255,206,140', 1, 4); shape([[-32, -46], [-30, -54, -14, -54], [4, -55, 16, -52], [20, -40, 8, -36], [-14, -32, -30, -36], [-34, -40, -32, -46]]); g.closePath(); fill(`rgba(8,10,22,${t})`); ink('240,176,136', t, 1.2); }; for (let n = 0; n < 4; n++) piece(bull, n);
      for (let n = 0; n < 26; n++) { const q = (now * 0.22 + RND[n]) % 1; ell(x + (RND[n + 30] - 0.5) * 170 * (0.6 + q), y - 10 - q * 60, 5 + q * 10, 3 + q * 6); fill(`rgba(170,130,110,${0.28 * d * (1 - q)})`); } const back = ramp(s, 4, 6.6); [[70, 232], [42, 246], [92, 250], [330, 232], [362, 246], [318, 252]].forEach(([a, b], n) => { const e = a < 200 ? -1 : 1; one(a + e * (16 * back), b, LAMP, 7.4, 1, now); });
    },
    keep({ now, s }) {
      const t = ramp(s, 0.4, 5.8); sky(1); land(156); haze(200, 190, 230, 100, 1.1 * t); const H = [[110, 200], [168, 190], [232, 190], [292, 200], [140, 228], [200, 236], [262, 228]]; H.forEach(([x, y], n) => tent(x, y, 1.25, lerp(0.15, 1, ramp(s, 2 + n * 0.4, 3.4 + n * 0.4)))); for (let n = 0; n < 44; n++) { const [hx, hy] = H[n % 7], a = RND[n] * TAU, x0 = 200 + Math.cos(a) * (190 + RND[n + 50] * 230), y0 = 206 + Math.sin(a) * 48 + (RND[n + 80] - 0.5) * 10, k = ramp(s, 0.3 + RND[n + 100] * 2, 3 + RND[n + 100] * 2.8), x = lerp(x0, hx + (RND[n + 130] - 0.5) * 38, k), y = lerp(y0, hy + 8 + RND[n + 160] * 8, k); shape([[x, y], [(x + x0) / 2, (y + y0) / 2 - 9, x0, y0]]); ink(GOLD, 0.6 * Math.sin(Math.PI * k), 1.2); folk(x, y, 3.9, lerp(0.45, 1, k)); } for (let n = 0; n < 3; n++) { ell(200, 214, 156 + n * 10, 50 + n * 5, 0, Math.PI, Math.PI * (1 + t)); ink(GOLD, 0.95 - n * 0.3, 2 - n * 0.4); }
    },
    pray({ now, s }) {
      const t = ramp(s, 0, 7); sky(1); moon(lerp(196, 344, t), 52 - Math.sin(Math.PI * t) * 34, 0.95, 0); land(196); hill(120, 126, 180, 200); const off = (n) => 1 - ramp(s, 0.6 + n * 0.6, 1.4 + n * 0.6); [[236, 226, 0.7], [316, 220, 0.76], [272, 252, 0.8], [364, 250, 0.84]].forEach(([x, y, k], n) => house(x, y, k, now, { lit: Math.max(0.05, off(n)), stair: 0 })); elder(120, 112, 12, now); haze(120, 100, 90, 80, 0.9); for (let n = 0; n < 15; n++) { const q = (now * 0.13 + n / 15) % 1; ell(120 + Math.sin(q * 9 + n) * 9 * (0.4 + q), 96 - q * 170, 2.3, 2.3); fill(`rgba(255,226,158,${0.95 * Math.sin(Math.PI * q)})`); } for (const [x, y] of [[236, 206], [316, 198], [272, 228], [364, 226]]) dots((q) => [lerp(132, x, q), lerp(120, y - 26, q) - Math.sin(Math.PI * q) * 24], ramp(s, 2.4, 5.4), GOLD, 11, 1.3); // 村里的灯都灭了，他还在祷告
    },
    way({ now, s }) {
      day(0.35); land(162); const P = curve([-60, 256], [120, 256], [230, 200], [346, 160]), t = lerp(0.24, 0.84, ramp(s, 0, 6.6)); road(P, 50, 8); for (let n = 0; n < 26; n++) { const q = n / 26; const [x, y] = P(q), w = lerp(22, 4, q), k = ramp(t, q - 0.03, q + 0.03); for (const e of [-1, 1]) { ell(x, y + e * w, lerp(6, 2, q), lerp(4, 1.5, q)); fill(k > 0.5 ? '#c9b48a' : '#46506c'); ink(k > 0.5 ? GOLD : STONE, 0.95, 1); } } for (const [x, y, k] of [[70, 196, 0.8], [330, 226, 1], [386, 210, 0.8]]) olive(x, y, k, now); tufts(200, 70, now, 50); for (let n = 30; n >= 0; n--) { const q = t - 0.08 - RND[n] * 0.32, [x, y] = P(Math.max(0, q)); folk(x + (RND[n + 40] - 0.5) * 16, y - 4 + (RND[n + 80] - 0.5) * lerp(24, 6, q), lerp(5.4, 3, q)); } const [x, y] = P(t), r = lerp(13, 8, t); haze(x, y - 8, 80, 60, 0.9); elder(x, y - 8, r, now); seg(x + r * 1.7, y + 6, x + r * 1.7, y - 8 - r * 2.4, WOOD, 1, 2); // 路边两排石头，走到哪里亮到哪里
    },
    swept({ now, s }) {
      const t = ramp(s, 1, 6.2); sky(0.55); land(180); at(130, 236, 1.35 * ramp(s, 1.4, 3), () => seat(0, 0, 1.15)); for (let n = 0; n < 34; n++) { const q = (now * 0.8 + RND[n + 300]) % 1, x = lerp(-260, 640, q), y = 120 + RND[n + 340] * 130; const pts = []; for (let m = 0; m <= 10; m++) pts.push([x + m * 9, y + Math.sin(m * 0.35 + n + now * 2) * 2.6]); path(pts); ink(n % 4 ? '178,170,190' : '206,150,120', 0.85 * ramp(s, 0.6, 2) * Math.sin(Math.PI * q), n % 3 ? 1.2 : 2.2); } for (let n = 0; n < 70; n++) { const k = ramp(s, 1 + RND[n] * 2.4, 3.4 + RND[n] * 2.8), x0 = 60 + RND[n + 80] * 230, y0 = 204 + RND[n + 160] * 52; const x = x0 + k * (130 + RND[n + 240] * 220), y = y0 - k * (10 + RND[n + 280] * 90); folk(x, y, 4, 1 - 0.85 * k); if (k > 0.05) { if (n % 3 === 0) ring(x0, y0, 3.6, LAMP, 0.45 * k, 0.9); if (k < 0.95) seg(x - 7, y + 2, x - 24, y + 7, LAMP, 0.5 * (1 - k), 1.1); } } const sx = lerp(146, 300, t), sy = lerp(190, 172, t); one(sx, sy, SAUL, 13, 1 - 0.8 * t, now); ring(sx, sy, 15, SAUL, 0.8 * t, 1.3); at(lerp(146, 344, t), lerp(174, 250, t * t), 0.42 * t, () => circlet(0, 0, 1.6)); // 一阵风，人和王冠都卷走了
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
