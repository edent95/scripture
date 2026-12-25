// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记下》第 8 章故事版的画面：大卫四面得胜，各国进贡，分别为圣的金银，大卫手下的人。
// 光照第 7 章：大卫 金加王冠，以色列人 蓝白，敌人 红（琐巴王哈大底谢 = 大一点的红加冠），摩押人 靛蓝（和《撒母耳记上》第 22 章的摩押王同色），哈马的王子约兰 天青，
// 约押 暗玫红，记事官与书记 淡蓝，祭司 近白加以弗得，卫队 蓝白带矛和盾。上帝不画样子，只有从上面来的金光。
// 方位：非利士在左（西）海边，摩押在右（东），亚兰、哈马在上（北），以东在下（南）。处死、打仗只画灭掉的光；砍断蹄筋只画马不见了、车辕落在地上。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { STONE, WOOD } from './1samuel-5.js';
import { HEIR, JOAB, zion } from './2samuel-7.js';

const MOAB = '126,146,250', JORAM = '120,204,220', SCRIBE = '170,206,250', PRIEST = '244,244,250', BRONZE = '236,150,92', SILVER = '224,232,248';
const RND = (() => { const r = seeded(2808); return Array.from({ length: 1200 }, () => r()); })();

export function spoils(K) {
  const { g, at, ell, fill, horse, ink, path, ring, seg, spokes } = K;
  const Z = zion(K), { haze, shape } = Z;
  /** 战车：两轮、六根辐条、前面半圆的车厢；down 车辕落到地上几成。轮子着地在 (x, y)，车头朝右 */
  const chariot = (x, y, k, { down = 0, roll = 0, team = 0, a = 1, now = 0 } = {}) => Z.fade(a, () => { if (team > 0.01) Z.fade(team, () => { horse(x + 66 * k, y - 1, 0.62 * k, now * 0.4 + 0.5, 1); horse(x + 76 * k, y + 4 * k, 0.66 * k, now * 0.4 + 0.9, 1); }); at(x, y, 0, () => { g.scale(k, k); at(4, -15, 0.34 * down, () => { seg(0, 0, 50, -6 * (1 - down), '60,38,26', 1, 4); seg(0, 0, 50, -6 * (1 - down), '226,176,116', 1, 2.2); seg(48, -13 + 8 * down, 50, 4, WOOD, 1, 2.6); }); path([[-15, -14], [-15, -22], [-2, -24], [6, -38], [14, -37], [14, -14]]); g.closePath(); fill('#4a2f34'); ink(FOE, 1, 1.5); seg(-14, -18, 13, -18, GOLD, 0.8, 1.1); spokes(0, -12, 12, roll, '236,190,130', 1); }); });
  /** 圆的金盾 */
  /** 驴背上的一面金盾：身后露出另一面的边。盾面只有一道斜光和边上的钉，不画圆心，免得像眼睛 */
  const shieldPack = (x, y, r) => { haze(x, y, r * 2.8, r * 2.4, 0.7); for (const [u, v, c] of [[-r * 0.42, -r * 0.3, '#8f6a2c'], [0, 0, '#b48a3c']]) { ell(x + u, y + v, r, r); fill(c); ink('255,232,170', 1, 1.6); } seg(x - r * 0.5, y - r * 0.1, x - r * 0.1, y - r * 0.5, '255,240,200', 0.7, 2); for (let n = 0; n < 9; n++) { const a = n * 0.698; ell(x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82, 0.9, 0.9); fill('rgba(255,244,214,0.95)'); } };
  const goldShield = (x, y, r, a = 1) => Z.fade(a, () => { haze(x, y, r * 2.6, r * 2.4, 0.7); ell(x, y, r, r); fill('#b48a3c'); ink('255,232,170', 1, 1.6); ring(x, y, r * 0.66, '255,232,170', 0.8, 1); ell(x, y, r * 0.26, r * 0.26); fill('#e0b868'); ink('255,244,214', 1, 1); });
  /** 铜锭：当时的样子，像一张摊开的皮，四角伸出来 */
  const ingot = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-15, -9], [0, -4, 15, -9], [18, -7], [12, 0, 18, 7], [15, 9], [0, 4, -15, 9], [-18, 7], [-12, 0, -18, -7], [-15, -9]]); g.closePath(); fill('#8a4a2c'); ink(BRONZE, 1, 1.4); });
  /** 器皿：c 是金、银、铜的线色；kind 0 圆肚罐 1 浅盆 2 直筒杯 */
  const vessel = (kind, x, y, k, c, a = 1) => Z.fade(a, () => at(x, y, 0, () => { g.scale(k, k); const F = c === SILVER ? '#5f6a88' : c === BRONZE ? '#7a4430' : '#94702f'; haze(0, -12, 28, 24, 0.5, c); if (kind === 0) shape([[-5, 0], [-17, -6, -14, -20], [-6, -27], [-8, -34], [8, -34], [6, -27], [14, -20], [17, -6, 5, 0]]); else if (kind === 1) shape([[-8, 0], [-19, -4, -20, -17], [20, -17], [19, -4, 8, 0]]); else shape([[-6, 0], [-8, -12, -10, -25], [10, -25], [8, -12, 6, 0]]); g.closePath(); fill(F); ink(c, 1, 1.5); if (kind === 0) { seg(-12, -17, 12, -17, c, 0.7, 1); for (const e of [-1, 1]) { shape([[e * 7, -32], [e * 19, -30, e * 12, -18]]); ink(c, 1, 1.8); } } else seg(kind === 1 ? -18 : -8, -12, kind === 1 ? 18 : 8, -12, c, 0.7, 1); }));
  return { ...Z, chariot, goldShield, shieldPack, ingot, vessel };
}

export const BEATS = [
  { at: '母城的嚼环', set: 'bridle', dur: 7, p: {} },
  { at: '用绳子量他们', set: 'cord', dur: 8, p: {} },
  { at: '摩押人就成了大卫的臣仆', set: 'moab', dur: 7, p: {} },
  { at: '要到幼发拉底河去', set: 'river', dur: 7.5, p: {} },
  { at: '只留下了一百辆战车的马', set: 'chariots', dur: 7.5, p: {} },
  { at: '来帮助哈大底谢', set: 'aid', dur: 7.5, p: {} },
  { at: '大马士革的亚兰设立了守军', set: 'guard', dur: 7, p: {} },
  { at: '拿的是金盾牌', set: 'shields', dur: 7.5, p: {} },
  { at: '就派他的儿子约兰', set: 'joram', dur: 7.5, p: {} },
  { at: '约兰手里带着银器', set: 'vessels', dur: 7, p: {} },
  { at: '从各国得来的金银', set: 'nations', dur: 7.5, p: {} },
  { at: '大卫在盐谷击杀', set: 'salt', dur: 7.5, p: {} },
  { at: '他在以东全地', set: 'edom', dur: 7, p: {} },
  { at: '施行公平和公义', set: 'just', dur: 7.5, p: {} },
  { at: '约押作统帅', set: 'joab', dur: 7, p: {} },
  { at: '撒督和亚希米勒作祭司', set: 'priests', dur: 7, p: {} },
  { at: '比拿雅管着', set: 'watch', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, ring, seg, sky, jar } = K;
  const Z = spoils(K), { above, arkTent, bowl, cedar, chariot, city, crown, curve, dav, day, donkey, dots, dry, ephod, fade, foe, folk, goldShield, shieldPack, haze, heap, ingot, jordan, land, man, one, out, ph, prints, quad, road, rock, sack, say, seat, shape, sheep, shield, spear, stoneAltar, tufts, vessel } = Z;
  /** 琐巴王 */
  const hadad = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.5 * a, FOE); one(x, y, FOE, r, a, now); crown(x, y - r * 1.2, r / 8.5, a); };
  /** 站在 (x, y) 的一队守军：蓝白的光，带着矛 */
  const post = (x, y, n, a = 1) => { for (let m = 0; m < n; m++) { const u = x + (m - (n - 1) / 2) * 15; folk(u, y + (m % 2) * 4, 4.6, a); spear(u + 6, y + 9 + (m % 2) * 4, 27, a); } };
  /** 摊开的一张皮，写着一行行字；没有轴 */
  const hide = (x, y, k) => { shape([[x - 38, y - 18], [x - 20, y - 24, x, y - 21], [x + 24, y - 24, x + 38, y - 17], [x + 34, y, x + 39, y + 19], [x + 10, y + 23, x - 12, y + 20], [x - 30, y + 24, x - 37, y + 17], [x - 34, y, x - 38, y - 18]]); g.closePath(); fill('#bfa87c'); ink('255,240,204', 1, 1.4); for (let r = 0; r < 4; r++) { const q = cl(k * 4 - r); let u = 0; for (let m = 0; u < 58 * q; m++) { const d = 3 + RND[r * 13 + m + 700] * 7; seg(x + 29 - u, y - 12 + r * 8, x + 29 - Math.min(58 * q, u + d), y - 12 + r * 8, '82,58,36', 0.95, 1.9); u += d + 3.4; } } };
  return {
    bridle({ now, s }) {
      const t = ramp(s, 0.6, 5.4); day(0.35); land(166); ph.sea(166, 330, 46, now); ph.town(104, 196, 0.62, now, { lit: 1 - 0.8 * t, gate: 1 - 0.7 * t }); for (let n = 0; n < 16; n++) { const x = 40 + RND[n] * 130, y = 212 + RND[n + 20] * 40; if (n % 2 && t > RND[n + 40]) out(x, y, 4.6, FOE, 0.8); else foe(x, y, 5, 1 - 0.5 * t); } dav(346, 218, 14, now); folk(372, 236, 6); folk(362, 252, 6); folk(382, 250, 6);
      const x = 196, y = 246, k = 1.55, w = ramp(s, 1, 4.2), mx = x + 58 * k, my = y - 48 * k; donkey(x, y, k, 1, now, {}); const hand = (q) => [lerp(118, 334, q), lerp(230, 224, q)], [hx, hy] = hand(w); // 牲口戴着嚼环，缰绳从红光那边换到大卫手里
      for (const [c, v] of [['80,54,34', 5], ['250,206,140', 2.8]]) { shape([[mx - 6, my], [lerp(mx, hx, 0.5), Math.max(my, hy) + 22, hx, hy]]); ink(c, 1, v); path([[mx - 6, my - 1], [mx - 20, my - 26], [mx - 40, my - 36]]); ink(c, 1, v); path([[mx - 27, my - 31], [mx - 28, my + 8]]); ink(c, 1, v * 0.8); path([[mx - 14, my - 14], [mx - 3, my - 10]]); ink(c, 1, v * 0.8); ring(mx - 6, my + 1, 6.4, c, 1, v); } haze(mx - 6, my, 40, 34, 0.9); one(hx, hy, w > 0.5 ? GOLD : FOE, 5, Math.sin(Math.PI * w), now);
    },
    cord({ now, s }) {
      const t = cl((s - 0.4) / 6.6) * 6; day(0.12); dry(140, now, 0.8); dav(34, 158, 11, now); for (let r = 0; r < 2; r++) { const y = 188 + r * 48, x0 = 56 + r * 4, w = 100 + r * 3; for (let n = 0; n < 24; n++) { const u = x0 + ((n + 0.5) / 24) * w * 3 + (RND[n + r * 30] - 0.5) * 7, v = y + (RND[n + r * 30 + 100] - 0.5) * 11, q = (u - x0) / w, done = t > r * 3 + q + 0.3; if (q < 2 && done) ring(u, v, 5, MOAB, 0.6, 1.2); else one(u, v, MOAB, 5.8, 1, now); } const e = cl((t - r * 3) / 3) * 3 * w; if (e > 1) { for (const [c, h] of [['70,50,34', 6], ['226,184,124', 3.6]]) { g.beginPath(); for (let u = 0; u <= e; u += 4) g.lineTo(x0 + u, y + 18 + Math.sin(u * 0.09 + r) * 1.6); ink(c, 1, h); } for (let m = 0; m <= 3; m++) if (e >= m * w - 1) { ell(x0 + m * w, y + 18, 5.4, 6.6); fill('#c89a5c'); ink('255,232,190', 1, 1.2); } for (let u = 4; u < e; u += 6) seg(x0 + u - 2, y + 20 + Math.sin(u * 0.09 + r) * 1.6, x0 + u + 1, y + 16 + Math.sin(u * 0.09 + r) * 1.6, '110,78,46', 0.9, 1); if (e > 2 * w) haze(x0 + 2.5 * w, y, 60, 22, 0.7 * cl((e - 2 * w) / w), MOAB); } } // 一根打了结的绳子：量过两段的灭了，第三段的还亮着
    },
    moab({ now, s }) {
      const t = ramp(s, 0, 6.6), P = curve([440, 246], [320, 262], [250, 240], [140, 214]); day(0.5); land(170); city(76, 206, 0.72, now, { lit: 0.8 }); road(P, 40, 26); dav(108, 224, 11, now); for (let n = 5; n >= 0; n--) { const [x, y] = P(cl(t * 0.86 - n * 0.13 + 0.08)); if (n === 1 || n === 4) sheep(x, y + 6, 0.55, n, 0); else { man(x, y - 6, MOAB, 7, now); if (n % 3 === 0) sack(x + 14, y + 6, 0.62); else jar(x + 14, y + 6, 20, 1); } } fade(ramp(s, 5, 6.6), () => { sack(148, 238, 0.7); jar(166, 240, 22); });
    },
    river({ now, s }) {
      const t = ramp(s, 0, 3), k = ramp(s, 2.6, 6.2); day(0.3); land(150); jordan(318, 150, now, 30); for (let n = 0; n < 34; n++) { const u = lerp(40, 236, t) - RND[n] * 100 - 70 * k * (n % 3 ? 1 : 0.4), v = 172 + RND[n + 40] * 62; if (k > 0.3 + RND[n + 80] * 0.6 && n % 3 === 0) out(u, v, 4.4, FOE, 0.85); else { foe(u, v, 4.8, 1 - 0.3 * k); if (n % 3 === 1) spear(u + 6, v + 8, 26, 1 - 0.3 * k, lerp(0.25, -0.35, k)); } } hadad(lerp(70, lerp(262, 90, k), t), 178, 12, now); for (let n = 0; n < 30; n++) { const u = 176 + RND[n + 200] * 96 + (1 - k) * 60, v = lerp(330, 180 + RND[n + 240] * 66, ramp(s, 1.6, 4.4)); folk(u, v, 4.6); if (n % 3 === 0) spear(u - 5, v + 8, 27, 1, -0.2); } dav(248, lerp(340, 218, ramp(s, 1.6, 4.4)), 13, now); // 他要往大河去，被大卫从南边拦住，退回去了
    },
    chariots({ now, s }) {
      const t = ramp(s, 1.4, 5.6); day(0.3); dry(160, now, 0.7); for (let n = 0; n < 6; n++) { const r = Math.floor(n / 3), keep = n === 4, x = 44 + (n % 3) * 126 - r * 14, y = 200 + r * 50, d = keep ? 0 : cl(t * 1.5 - (n / 6) * 0.5); chariot(x, y, 0.95 + r * 0.12, { down: d, team: keep ? 1 : 1 - d, now, a: keep ? 1 : 1 - 0.35 * d, roll: 0.3 * n }); } haze(200, 236, 100, 50, 0.8 * t); dav(26, 158, 9, now);
    },
    aid({ now, s }) {
      const t = ramp(s, 0, 3.4), k = cl((s - 2.8) / 4); day(0.3); land(140); ph.town(326, 158, 0.42, now, { lit: 0.8 }); for (const [x, h] of [[286, 30], [372, 34], [262, 24]]) K.palm(x, 160, h, 0.9); const P = curve([330, 162], [330, 230], [220, 200], [150, 236]); road(P, 12, 50, 0.6); for (let n = 0; n < 84; n++) { const q = t - RND[n] * 0.6; if (q < 0) continue; const [x, y] = P(q), u = x + (RND[n + 100] - 0.5) * 56, v = y + (RND[n + 200] - 0.5) * 46, d = k > (1 - q) * 0.2 + RND[n + 300] * 0.75; if (d) out(u, v, 4.2, FOE, 0.75); else { foe(u, v, 4.8); if (n % 5 === 0) spear(u - 5, v + 8, 25, 1, -0.25); } } for (let n = 0; n < 26; n++) { const u = lerp(-60, 60, ramp(s, 0.6, 4)) + RND[n + 400] * 70, v = 196 + RND[n + 440] * 60; folk(u, v, 4.6); if (n % 4 === 0) spear(u + 6, v + 8, 26, 1, 0.25); } dav(lerp(0, 128, ramp(s, 0.6, 4)), 214, 12, now);
    },
    guard({ now, s }) {
      const t = ramp(s, 0.4, 3.6), k = ramp(s, 3.4, 6.4); day(0.5); land(170); above(200, 0.4 + 0.6 * k, now, -110); ph.town(210, 222, 1.05, now, { lit: 0.8 }); for (const [x, h] of [[24, 50], [376, 54], [398, 42]]) K.palm(x, 222, h, 0.95); for (const [x, n, d] of [[78, 3, 0], [148, 2, 0.15], [276, 2, 0.3], [342, 3, 0.45]]) { const a = ramp(t, d, d + 0.45); post(x, lerp(270, 146, a), n, a); } for (let n = 0; n < 7; n++) foe(170 + n * 13, 244 + (n % 2) * 6, 4.4, 0.75); fade(k, () => { sack(282, 254, 0.7); jar(304, 256, 24); sack(324, 256, 0.7); }); // 城墙上站的换成了以色列人的守军
    },
    shields({ now, s }) {
      const t = ramp(s, 0, 6.8), P = curve([-60, 234], [70, 250], [160, 246], [300, 214]); day(0.45); land(168); city(330, 206, 0.78, now, { lit: 0.8 }); road(P, 46, 24); for (let n = 3; n >= 0; n--) { const q = cl(t * 0.8 - n * 0.24 + 0.16), [x, y] = P(q), k = 0.92; donkey(x, y + 10, k, 1, now, { walk: t < 1 ? 1 : 0 }); if (n % 2 === 0) { shieldPack(x - 1, y - 21, 14); } else { ingot(x - 6, y - 34, 0.95, 0.1); ingot(x - 2, y - 26, 1, -0.08); ingot(x - 4, y - 18, 1, 0.05); } folk(x + 38, y - 12, 5); }
    },
    joram({ now, s }) {
      const t = ramp(s, 0, 6), P = curve([76, 132], [190, 150], [90, 214], [236, 232]); day(0.5); land(122); Z.town(64, 134, 0.42, now, 0.8); road(P, 10, 40); tufts(150, 100, now, 34); cedar(344, 220, 0.66, now, { stair: 0 }); prints(P, t, JORAM, 1, 0.04); for (let n = 4; n >= 0; n--) { const [x, y] = P(cl(t - n * 0.12)), k = lerp(0.5, 1, t); if (n === 1 || n === 3) donkey(x - 6, y + 4, 0.55 * k, 1, now, { walk: t < 1 ? 1 : 0 }); else man(x, y - 9 * k, JORAM, (n ? 6 : 11) * k, now); } dav(300, 236, 13, now); say(248, 222, 0, now, JORAM, ramp(s, 5.4, 6.4), 28, 14, 0.4);
    },
    vessels({ now, s }) {
      const t = s / 6.4; day(0.25); land(170); arkTent(292, 236, 1.08, now, { glow: 1 }); above(292, ramp(s, 2, 6), now, -110); man(64, 212, JORAM, 11, now); dav(112, 214, 12, now); [[0, SILVER], [1, GOLD], [2, BRONZE], [1, SILVER], [0, GOLD], [2, SILVER], [0, BRONZE]].forEach(([kind, c], n) => { const q = ramp(t, n * 0.11, n * 0.11 + 0.3), x1 = 128 + n * 34, y1 = 262 + (n % 2) * 3; vessel(kind, lerp(70 + n * 4, x1, q), lerp(250, y1, q) - Math.sin(Math.PI * q) * 22, 0.95, c, cl(q * 4)); });
    },
    nations({ now, s }) {
      const t = ramp(s, 0.6, 6.6); day(0.3); land(98); arkTent(200, 192, 0.6, now, { glow: 1 }); [[84, 122, 0], [318, 118, 0], [28, 186, 1], [372, 182, 2], [64, 252, 3], [338, 254, 2]].forEach(([x, y, k], n) => { if (k === 1) ph.town(x, y, 0.24, now, { lit: 0.7 }); else if (k === 3) for (const e of [-16, 0, 18]) Z.booth(x + e, y + Math.abs(e) * 0.2, 0.36, 0.7); else Z.village(x, y, 0.24, 0.8, now, n * 0.2); const P = curve([x, y + 4], [lerp(x, 200, 0.4), y + 18], [lerp(x, 200, 0.7), 226], [200 + (x - 200) * 0.12, 226]); for (let m = 0; m < 9; m++) { if (t * 1.5 < 0.5 * (m / 9)) continue; const q = cl(t * 1.5 - 0.5 * (m / 9)) * (1 - m * 0.1), [u, v] = P(q); ell(u, v, 2.7, 2.7); fill(`rgba(${m % 3 === 1 ? SILVER : GOLD},0.95)`); } }); heap(200, 238, 0.66, t); haze(200, 226, 90, 44, 0.9 * t); [[164, 2, BRONZE], [236, 0, GOLD], [148, 1, GOLD], [254, 1, SILVER]].forEach(([x, k, c], n) => vessel(k, x, 244 + (n % 2) * 6, 0.72, c, ramp(t, 0.4 + n * 0.12, 0.6 + n * 0.12))); // 六个地方的金银都送到这里
    },
    salt({ now, s }) {
      const t = ramp(s, 0.4, 5), k = ramp(s, 3.8, 7); day(0.55); land(150); rock([[-420, 230], [-300, 120], [-120, 96], [-10, 104], [48, 150], [92, 214], [80, 230]], { c: '#33304c', n: 20 }); rock([[310, 226], [330, 160], [380, 112], [480, 92], [640, 110], [820, 220]], { c: '#33304c', n: 16, seed: 9 }); quad([[60, 206], [330, 204], [470, 330], [-90, 330]], '#6f7088'); for (let n = 0; n < 90; n++) { const x = -20 + RND[n] * 440, y = 212 + RND[n + 100] * 76; if (x < 62 - (y - 206) * 1.1 || x > 332 + (y - 204) * 1.1) continue; const z = 1.5 + RND[n + 200] * 3; path([[x - z, y], [x - z * 0.5, y - z * 1.3], [x + z * 0.7, y - z], [x + z, y + z * 0.3]]); g.closePath(); fill('rgba(244,246,255,0.8)'); }
      for (let n = 0; n < 48; n++) { const u = 74 + RND[n + 300] * 236, v = 214 + RND[n + 360] * 46; if (t > RND[n + 420]) out(u, v, 4.4, FOE, 0.95); else foe(u, v, 5); } const x = lerp(300, 46, k); dav(x, lerp(214, 196, k), 13, now); prints((q) => [lerp(296, x + 14, q), lerp(236, 214, q)], k, GOLD, 1.2, 0.07); for (let n = 0; n < 9; n++) folk(x + 24 + (n % 3) * 13 + RND[n + 600] * 9, lerp(218, 202, k) + Math.floor(n / 3) * 13 + RND[n + 620] * 9, 4.4);
    },
    edom({ now, s }) {
      const t = s / 6; day(0.65); land(160); above(200, 0.6 + 0.4 * ramp(s, 3, 6), now, -110); const M = [[-90, 120, 150], [36, 112, 120], [150, 86, 130], [268, 106, 120], [382, 80, 140], [500, 116, 130]]; for (const [x, top, w] of M) rock([[x - w, 236], [x - w * 0.62, 190], [x - w * 0.42, top + 22], [x - w * 0.2, top], [x + w * 0.16, top + 2], [x + w * 0.38, top + 26], [x + w * 0.66, 186], [x + w, 236]], { c: '#4a2c34', line: '226,140,110', n: 14, seed: x > 0 ? x % 40 : 7 }); g.fillStyle = '#3a2836'; g.fillRect(L, 234, R - L, 400); seg(L, 234, R, 234, '226,140,110', 0.6, 1); [[34, 104], [150, 78], [266, 98], [382, 72]].forEach(([x, y], n) => { const a = ramp(t, n * 0.17, n * 0.17 + 0.3); post(x, y + (1 - a) * 40, 3, a); haze(x, y, 50, 34, 0.7 * a, LAMP); }); for (let n = 0; n < 12; n++) one(70 + n * 24, 250 + (n % 2) * 8, '206,120,86', 4.6, 0.85, now);
    },
    just({ now, s }) {
      const t = ramp(s, 0.6, 5.6); day(0.45); land(176); cedar(200, 206, 1, now, { stair: 0 }); above(200, 0.4 + 0.5 * t, now, -110); seat(146, 252, 1.05); dav(206, 222, 15, now); const y = 236; man(76, y, LAMP, lerp(16, 11, t), now); man(324, y, LAMP, lerp(6, 11, t), now, lerp(0.5, 1, t)); heap(38, 262, 0.5); bowl(352, 258, 0.8, 0); for (const e of [-1, 1]) dots((q) => [(e < 0 ? 200 : 206) + e * lerp(22, 104, q), lerp(214, 230, q) - Math.sin(q * Math.PI) * 14], t, GOLD, 9, 1.9); for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (142 + RND[n] * 90), 204 + RND[n + 20] * 20, 4.2, 0.7); } // 有钱的、没钱的，在王面前一样
    },
    joab({ now, s }) {
      const t = ramp(s, 0.2, 3.2), k = ramp(s, 2.6, 6); day(0.35); land(168); cedar(330, 196, 0.8, now, { stair: 0 }); for (let r = 0; r < 4; r++) for (let n = 0; n < 7; n++) { const x = lerp(-140, 22, t) + n * 22 + r * 8, y = 192 + r * 17; folk(x, y, 4.6); spear(x + 7, y + 9, 30, 1); } const x = lerp(40, 204, t); man(x, 212, JOAB, 13, now); spear(x + 20, 236, 58, 1); shield(x + 32, 234, 1.05); hide(318, 240, k); for (const u of [270, 366]) man(u, 232, SCRIBE, 9, now);
    },
    priests({ now, s }) {
      const t = ramp(s, 0.6, 4); day(0.4); land(170); arkTent(316, 222, 0.92, now); stoneAltar(180, 236, 1, now, { fire: 0.4 + 0.6 * t, smoke: t }); for (const [x, e] of [[72, 0], [124, 1]]) { man(x - 6, 200 + e * 14, PRIEST, 10, now); at(x - 14, 246, 0, () => { g.scale(1, 0.55); ephod(0, -12, 0.62, 1.2, e); }); } for (let n = 0; n < 5; n++) { const a = ramp(s, 2.4 + n * 0.5, 3.6 + n * 0.5); one(232 + n * 17, 250 + (n % 2) * 6, HEIR, 6, a, now); } prints((q) => [lerp(330, 240, q), 266], t, HEIR, 0.8, 0.1);
    },
    watch({ now, s }) {
      const t = s / 5.6; sky(1); K.moon(336, 48, 0.9); land(176); cedar(200, 220, 1.22, now, { stair: 0 }); dav(200, 200, 11, now); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x = 200 + e * (32 + m * 31), y = 246 - m * 4, q = ramp(t, 0.05 + m * 0.1, 0.4 + m * 0.1), X = lerp(200 + e * 290, x, q); folk(X, y, 5.6); spear(X + 9, y + 12, 42, 1); shield(X - 7, y + 12, 0.62); } man(152, 266, '186,226,124', 8, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
