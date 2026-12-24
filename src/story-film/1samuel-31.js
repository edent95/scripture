// 《撒母耳记上》第 31 章故事版的画面，全书最后一章：基利波山，扫罗和他的儿子们，雅比的勇士走了一整夜。
// 光：扫罗 = 紫加王冠，约拿单 = 青绿，另外两个儿子 = 浅天青，以色列人与雅比人 = 蓝白（夜里各提一盏油灯），非利士人 = 红，首领有羽毛冠带。
// 死只画山上的光一点点灭、王冠和矛落在地上，剩一圈；不画人、不画血、不画刀怎样落下。城墙上的事不画，只画那面墙入夜，再画取下来以后裹在布里的四点微光。
// 方位：非利士人在左（西），基利波山在中间，伯珊在约旦河西边，雅比在约旦河东边（右）。雅比城照第 11 章，柽柳照第 22 章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE } from './1samuel-1.js';
import { BRICK, CLAY, STONE, WOOD } from './1samuel-5.js';
import { JON, SAUL } from './1samuel-10.js';
import { EARTH, last } from './1samuel-30.js';

const SONS = '156,206,236', IRON = '176,188,210', BRONZE = '222,160,92', LINEN = '226,232,246';
const RND = (() => { const r = seeded(3113); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '有人倒在基利波山上', set: 'rout', dur: 7.5, p: {} },
  { at: '都死在那里', set: 'sons', dur: 7.5, p: {} },
  { at: '弓箭手找到了他', set: 'archers', dur: 7, p: {} },
  { at: '那人不肯', set: 'bearer', dur: 6.5, p: {} },
  { at: '扫罗就拿了刀', set: 'crown', dur: 7.5, p: {} },
  { at: '那一天一同死了', set: 'dark', dur: 8, p: {} },
  { at: '就丢下城邑逃跑', set: 'empty', dur: 7.5, p: {} },
  { at: '非利士人来住在那些城里', set: 'settle', dur: 7, p: {} },
  { at: '看见扫罗和他的三个儿子倒在', set: 'morning', dur: 7, p: {} },
  { at: '派人到非利士地的四面八方', set: 'news', dur: 7.5, p: {} },
  { at: '把扫罗的兵器放在亚斯他录', set: 'temple', dur: 7, p: {} },
  { at: '钉在伯珊的城墙上', set: 'wall', dur: 7.5, p: {} },
  { at: '听说了非利士人对扫罗所做的事', set: 'jabesh', dur: 7.5, p: {} },
  { at: '走了一整夜', set: 'night', dur: 8, p: {} },
  { at: '从城墙上取下来', set: 'carry', dur: 8, p: {} },
  { at: '他们在雅比把尸体烧了', set: 'burn', dur: 7.5, p: {} },
  { at: '葬在雅比的柽柳', set: 'tree', dur: 8, p: {} },
  { at: '他们就禁食七天', set: 'fast', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = last(K), P = S.ph, { circlet, bowl, box, cam, crown, curve, day, fade, fire, foe, haze, host, jordan, lamp, land, mat, one, out, prints, road, saul, say, shape, shield, smoke, spear, stoneAltar, tamarisk, drop, town, tufts, veil, village } = S;
  const man = (x, y, r, now, a = 1, c = LAMP) => one(x, y, c, r, a, now);
  /** 基利波山：钟形的山，一道道竖纹，顶在 (x, top)，底宽 2w */
  const gilboa = (x, top, w, y, { c = '#1c2747', line = PALE } = {}) => { const Q = () => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.62, y - 8, x - w * 0.5, top + 8, x - w * 0.24, top + 4); g.quadraticCurveTo(x - w * 0.08, top - 6, x + w * 0.06, top); g.bezierCurveTo(x + w * 0.4, top + 8, x + w * 0.56, y - 14, x + w, y); g.closePath(); }; Q(); fill(c); ink(line, 0.9, 1.5); g.save(); Q(); g.clip(); for (let n = 0; n < 22; n++) { const q = -0.96 + (n / 21) * 1.92; g.beginPath(); g.moveTo(x + q * w * 0.28, top); g.bezierCurveTo(x + q * w * 0.4, lerp(top, y, 0.35), x + q * w * 0.72 + Math.sin(n * 2.1) * 8, lerp(top, y, 0.6), x + q * w, y); ink(line, 0.1 + RND[n] * 0.16, 0.9); } g.restore(); };
  /** 山坡在 px 处的高度（和上面的外形大致一样） */
  const slope = (px, x, top, w, y) => { const q = Math.abs(px - x) / w; return q < 0.22 ? top + 4 : lerp(top + 4, y, 0.5 - 0.5 * Math.cos(Math.PI * cl((q - 0.2) / 0.66))); };
  const bow = (x, y, k, rot = 0, c = WOOD) => at(x, y, rot, () => { g.scale(k, k); shape([[0, -17], [9, -9, 8, 0], [9, 9, 0, 17]]); ink(c, 1, 2); seg(0, -17, 0, 17, LINEN, 0.8, 0.8); });
  const arrow = (x, y, rot, a = 1) => at(x, y, rot, () => { seg(-20, 0, 0, 0, '206,150,96', a, 1.4); path([[0, -2.6], [7, 0], [0, 2.6]]); g.closePath(); fill(`rgba(${IRON},${a})`); for (const e of [-1, 1]) seg(-20, 0, -24, e * 3, LINEN, a, 1); });
  /** 扫罗的矛：比别人的粗 */
  const kingSpear = (x, y, h, rot = 0) => at(x, y, rot, () => { box(-1.8, -h, 3.6, h, '#6a4a2e', '236,190,130', 1, 1); for (let n = 0; n < 3; n++) seg(-2.4, -h + 3 + n * 2.6, 2.4, -h + 2 + n * 2.6, GOLD, 1, 1.1); seg(0.6, -h * 0.9, 0.6, -3, '110,74,44', 0.7, 0.8); shape([[-2, -h], [-7, -h - 9, 0, -h - 22], [7, -h - 9, 2, -h]]); g.closePath(); fill('#6f7d9e'); ink(IRON, 1, 1.2); });
  /** 铜盔，罩着的样子，空的 */
  const helm = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-14, 4], [-14, -18, 0, -25], [14, -18, 14, 4]]); g.closePath(); fill('#5a3c22'); ink(BRONZE, 1, 1.5); seg(-15, 3, 15, 3, BRONZE, 1, 2.4); for (const d of [-6, 0, 6]) { shape([[d, 1], [d * 0.9, -14, d * 0.1, -24]]); ink(BRONZE, 0.5, 0.8); } });
  /** 伯珊：高高的土丘上一座泥砖城。城门脚下在 (x, y) */
  const bethshan = (x, y, k, now, lit = 0.5) => { at(x, y, 0, () => { g.scale(k, k); shape([[-330, 92], [-250, 70, -206, 4], [206, 4], [250, 70, 330, 92]]); g.closePath(); fill('#231d30'); ink(BRICK, 0.8, 1.3 / k); for (let n = 0; n < 17; n++) { const q = -1 + n / 8; shape([[q * 196, 6], [q * 220, 50, q * 312, 90]]); ink(BRICK, 0.13 + RND[n] * 0.14, 1 / k); } }); P.town(x, y, k, now, { lit, gate: lit }); };
  /** 提着油灯走夜路的人 */
  const walker = (x, y, r, now, a = 1, k = 0.42) => { man(x, y, r, now, 0.9 * a); lamp(x - 9 * (k / 0.42), y + 6 * (k / 0.42), now + x, a, k); };
  /** 坟：一堆大小不一的石头，n 堆了几成 */
  const cairn = (x, y, n = 1) => { const Q = [[-34, 0, 11, 8], [-15, 2, 12, 9], [6, 1, 12, 8], [27, 1, 12, 9], [43, 3, 7, 5], [-46, 3, 6, 4], [-25, -12, 11, 8], [-4, -13, 12, 8], [17, -12, 11, 8], [-14, -24, 10, 7], [7, -25, 11, 7], [-2, -35, 8, 6]]; Q.forEach(([u, v, w, h], m) => { const k = cl(n * Q.length - m); if (k <= 0.05) return; at(x + u, y + v - (1 - k) * 12, (RND[m] - 0.5) * 0.5, () => fade(k, () => { shape([[-w, h * 0.5], [-w, -h * 0.6], [-w * 0.4, -h], [w * 0.5, -h * 0.9], [w, -h * 0.2], [w * 0.9, h * 0.6], [w * 0.2, h], [-w * 0.6, h * 0.9]]); g.closePath(); fill(m % 3 ? '#46506c' : '#565e78'); ink(STONE, 0.95, 1.1); seg(-w * 0.5, -h * 0.4, w * 0.2, -h * 0.6, STONE, 0.4, 0.8); })); }); };
  const tide = (x1, n, y0, h, now, seed = 0, slant = 0.4) => { for (let m = 0; m < n; m++) { const u = x1 - RND[m + seed] ** 1.4 * 330, v = y0(u) + RND[m + seed + 200] * h; foe(u, v, 3.8); if (m % 4 === 0) spear(u + 5, v + 6, 26, 0.95, slant); } };
  return {
    rout({ now, s }) {
      const t = ramp(s, 0, 7); day(0.35); land(178); const G = [250, 78, 230, 232]; gilboa(...G); tide(lerp(20, 190, t), 90, (u) => slope(u, ...G) + 8, 34, now); for (let n = 0; n < 62; n++) { const q = RND[n + 500], u = lerp(96, 250, t) + q * 220, v = slope(u, ...G) + 8 + RND[n + 600] * 40, fell = n % 4 === 0 && t > q * 0.9 + 0.08; if (fell) out(lerp(110, 300, q), slope(lerp(110, 300, q), ...G) + 14 + RND[n + 600] * 30, 4, LAMP, 0.9); else man(u, v, 4.4, now); } saul(lerp(170, 292, t), slope(lerp(170, 292, t), ...G) - 2, 9, now);
    },
    sons({ now, s }) {
      const t = ramp(s, 0, 6); day(0.22); land(214); const G = [216, 58, 330, 268]; gilboa(...G); for (let n = 0; n < 12; n++) out(70 + RND[n + 5] * 300, 190 + RND[n + 25] * 60, 4, LAMP, 0.5); tide(lerp(-30, 78, t), 80, (u) => slope(u, ...G) - 4, 100, now, 0, 0.55); // 三个儿子，一个一个灭了，各剩一圈；约拿单身边一张弓
      [[132, 168, JON, 1.6], [186, 136, SONS, 3], [226, 178, SONS, 4.4]].forEach(([x, y, c, w], n) => { const d = ramp(s, w, w + 1.4); haze(x, y, 80, 60, 0.6 * (1 - d), c); man(x, y, 11, now, 1 - d, c); if (d > 0.02) { ring(x, y, 10, c, d, 1.6); ring(x, y, 18, c, 0.35 * d, 1); } if (!n) bow(x + 22, lerp(y - 2, y + 14, d), 1.1, lerp(0, 1.45, d)); else spear(x + 18, y + 16, 44, 1, lerp(0, 1.5, d)); }); saul(330, 118, 11, now); prints((q) => [lerp(230, 316, q), lerp(150, 134, q)], 1, SAUL, 1.3, 0.12);
    },
    archers({ now, s }) {
      day(0.12); { const q = g.createLinearGradient(-60, 0, 260, 0); q.addColorStop(0, 'rgba(140,44,34,0.55)'); q.addColorStop(1, 'rgba(140,44,34,0)'); g.fillStyle = q; g.fillRect(L, -300, 680, 760); } land(190); gilboa(290, 132, 330, 300); const near = ramp(s, 0, 5); for (let n = 0; n < 7; n++) { const x = lerp(-60, 0, near) + (n % 4) * 26 + (n > 3 ? 12 : 0), y = 208 + (n > 3 ? 26 : 0) - (n % 4) * 5; man(x, y, 7, now, 1, FOE); bow(x + 14, y - 1, 1); }
      const d = ramp(s, 2.4, 6); [[238, 178], [262, 196], [330, 190], [348, 170], [246, 220], [318, 222], [282, 214]].forEach(([x, y], n) => { const k = cl((s - 0.6 - n * 0.55) / 1.1); if (k <= 0) return; const C = (q) => [lerp(90, x, q), lerp(200, y, q) - Math.sin(Math.PI * q) * 92], [a, b] = C(k), [e, f] = C(Math.max(0, k - 0.04)); arrow(a, b, k >= 1 ? 1.1 : Math.atan2(b - f, a - e)); }); saul(292, 166 + 5 * d, 15, now, { a: 1 - 0.5 * d }); kingSpear(330, 206, 66, 0.1);
    },
    bearer({ now, s }) {
      const t = ramp(s, 1.8, 5.4), sh = Math.sin(now * 13) * 1.3 * t; day(0.08); { const q = g.createLinearGradient(-20, 0, 210, 0); q.addColorStop(0, 'rgba(150,44,34,0.65)'); q.addColorStop(1, 'rgba(150,44,34,0)'); g.fillStyle = q; g.fillRect(L, -300, 630, 760); } land(196); for (let n = 0; n < 30; n++) foe(lerp(-60, -6, ramp(s, 0, 6)) + RND[n] * 70 - 20, 196 + RND[n + 40] * 54, 3.6); saul(160, 212, 15, now, { a: 0.65 }); kingSpear(132, 240, 72, -0.08); say(160, 212, 0, now, SAUL, 1 - 0.6 * t, 52, 20, 0.35); // 拿兵器的人抱着盾牌和矛，发着抖往后退
      const x = lerp(206, 322, t); prints((q) => [lerp(204, x - 6, q), 244], t > 0.02 ? 1 : 0, LAMP, 1.3, 0.14); man(x + sh, 214, 11, now, 0.9); for (const e of [-1, 1]) { const u = x + sh + e * 19; shape([[u, 202], [u + e * 4, 208, u, 214], [u - e * 4, 220, u, 226]]); ink(LAMP, 0.8 * t, 1.4); } shield(x + 30, 232, 1.2, 0.1); spear(x + 48, 244, 62, 1, 0.08); 
    },
    crown({ now, s }) {
      // 只有王冠和矛落在地上，光暗下去
      const d = ramp(s, 0.2, 3), f = ramp(s, 1, 3.2), k = ramp(s, 2.6, 6.8); sky(0.9); land(196); gilboa(200, 150, 420, 330, { c: '#18223f' }); haze(200, 200, 150, 80, 0.9 * (1 - k * 0.8), SAUL); man(196, 178, 17, now, 1 - d, SAUL); { const b = f * f, hop = Math.abs(Math.sin(cl((s - 3) / 0.9) * Math.PI)) * 5 * (s > 3 ? 1 : 0); at(lerp(196, 176, f), lerp(156, 236, b) - hop, -0.42 * f, () => circlet(0, 0, 2.7)); } at(236, 246, 0, () => kingSpear(0, 0, 104, lerp(0.06, 1.42, ramp(s, 2, 4) ** 2))); ell(172, 240, 34, 4); fill(`rgba(4,6,16,${0.5 * f})`); { const q = ramp(s, 4.4, 6.6); ring(312, 214, 10, LAMP, 0.9 * q, 1.5); ring(312, 214, 18, LAMP, 0.3 * q, 1); man(312, 214, 10, now, 1 - q); } veil(0.36 * k); // 旁边拿兵器的人，也灭了
    },
    dark({ now, s }) {
      const t = cl(s / 7.4); day(0.42 * (1 - ramp(s, 0, 5))); haze(-20, 170, 220, 90, 0.8 * (1 - ramp(s, 0, 5)), '226,130,96'); land(210); const G = [200, 62, 300, 262]; gilboa(...G, { c: t > 0.6 ? '#141c36' : '#182240' }); for (let n = 0; n < 76; n++) { const x = 20 + RND[n + 300] * 350, y = slope(x, ...G) + 10 + RND[n + 400] * 62, q = 0.06 + RND[n + 700] * 0.8, a = 1 - ramp(t, q, q + 0.12); if (y > 256) continue; if (a > 0.02) man(x, y, 4.6, now, a); else if (n % 2) ring(x, y, 3.6, LAMP, 0.28, 0.8); }
      [[176, 86, SAUL], [148, 104, JON], [208, 98, SONS], [236, 112, SONS]].forEach(([x, y, c], n) => { const q = 0.82 + n * 0.03, a = 1 - ramp(t, 0.72 + (3 - n) * 0.05, 0.82 + (3 - n) * 0.05); man(x, y, n ? 6 : 8, now, a, c); if (a < 0.5) ring(x, y, n ? 5.4 : 7, c, 0.75, 1.1); }); if (t > 0.5) for (let n = 0; n < 24; n++) { const a = ramp(t, 0.5 + n * 0.015, 0.62 + n * 0.015); ell(10 + RND[n + 60] * 380, -40 + RND[n + 90] * 90, 1.3, 1.3); fill(`rgba(232,240,255,${0.9 * a})`); }
    },
    empty({ now, s }) {
      day(0.3); land(130); jordan(214, 132, now, 26); const V = [[40, 176, 0.34, 0], [122, 150, 0.26, 1], [96, 226, 0.36, 2], [300, 158, 0.3, 3], [286, 226, 0.34, 4]]; V.forEach(([x, y, k, n]) => { const a = ramp(s, 0.3 + n * 0.7, 2.6 + n * 0.7); village(x, y, k, 0.95 * (1 - a), now, n * 0.21); const C = curve([x + 10, y + 8], [x + 50, y + 26], [lerp(x, 440, 0.6), y + 24 - n * 3], [460, 196 + n * 11]), t = ramp(s, 0.4 + n * 0.7, 7.2); prints(C, t, LAMP, 0.9, 0.035); for (let m = 0; m < 11; m++) { const q = lerp(0, 0.86, t) - m * 0.028; if (q <= 0) continue; const [u, v] = C(q); man(u + (RND[m] - 0.5) * 9, v - 3 + (RND[m + 20] - 0.5) * 12, m % 3 ? 4 : 2.8, now); } }); haze(-60, 130, 160, 80, 0.8, FOE);
    },
    settle({ now, s }) {
      const t = ramp(s, 0, 5.4), h = ramp(s, 3.6, 6.4); day(0.2); land(182); village(216, 184, 1.05, 0.95 * h, now, 0.3); haze(216, 130, 190, 90, 0.9 * h, FOE); const C = curve([-140, 252], [10, 262], [150, 262], [214, 190]); road(C, 44, 26); for (let n = 0; n < 46; n++) { const q = t * 1.55 - RND[n + 20] * 0.72; if (q <= 0) continue; if (q >= 1) { const m = n % 23, x = [78, 104, 128, 152, 176, 258, 282, 306, 330, 356, 150, 176, 204, 232, 262, 290, 162, 200, 246, 192, 230, 122, 318][m]; foe(x + RND[n + 60] * 8, m < 10 ? 190 : m < 16 ? 156 : m < 19 ? 128 : m < 21 ? 102 : 158, 4.4); continue; } const [x, y] = C(q); foe(x, y + (RND[n] - 0.5) * 22, 4.6); if (n % 4 === 0) spear(x + 7, y + 8, 30, 1, 0); } P.lord(lerp(-30, 172, t), lerp(236, 222, t), 9, now); jar(306, 226, 24, 0.9); at(334, 228, 1.4, () => jar(0, 0, 20, 0.9)); // 逃走的人留下的罐子
    },
    morning({ now, s }) {
      const t = ramp(s, -1.2, 4.6), h = ramp(s, 4.4, 6.6); day(0.75); haze(420, 130, 190, 110, 1, '255,196,120'); land(214); const G = [226, 74, 320, 268]; gilboa(...G, { c: '#2a3050' }); for (let n = 0; n < 34; n++) { const x = 20 + RND[n + 300] * 350, y = slope(x, ...G) + 24 + RND[n + 400] * 60; if (y < 252) ring(x, y, 4, LAMP, 0.6, 1); } [[252, 104, SAUL, 9], [214, 116, JON, 7.5], [292, 114, SONS, 7.5], [322, 134, SONS, 7.5]].forEach(([x, y, c, r]) => { ring(x, y, r, c, 1, 1.7); ring(x, y, r * 1.8, c, 0.4, 1); }); shield(lerp(272, 214, h), lerp(122, 92, h), 0.85, 0.5); kingSpear(lerp(262, 196, h), lerp(140, 106, h), 50, lerp(1.4, 0.1, h)); bow(196, 128, 0.8, 1.3);
      for (let n = 0; n < 17; n++) { const q = t - (n % 6) * 0.11, x = lerp(-60, 176 - (n % 3) * 12, cl(q + 0.1)) - Math.floor(n / 6) * 20, y = slope(x, ...G) + 2 + (n % 3) * 13; man(x, y, 5.6, now, 1, FOE); if (n % 3 === 0) spear(x + 7, y + 8, 28); } say(186, 104, -0.1, now, FOE, h, 26, 10);
    },
    news({ now, s }) {
      day(0.35); land(96); K.hills(96, L, R, 0.6); const O = [330, 150]; gilboa(336, 104, 74, 166); ring(330, 116, 4, SAUL, 0.9, 1.1); ring(344, 120, 3.4, JON, 0.8, 1); const V = [[70, 136, 0.2], [184, 128, 0.18], [40, 194, 0.24], [168, 200, 0.24], [92, 256, 0.28], [250, 254, 0.26]]; V.forEach(([x, y, k], n) => { const a = 0.4 + n * 0.45, C = curve(O, [lerp(O[0], x, 0.3), lerp(O[1], y, 0.3) + 26], [lerp(O[0], x, 0.7), y + 20], [x + 14, y + 6]), t = ramp(s, a, a + 3.4), h = ramp(t, 0.9, 1); P.town(x, y, k, now, { lit: 0.2 + 0.8 * h, gate: 0.2 + 0.8 * h, seed: n }); haze(x, y - 14, 60, 34, h, FOE); prints(C, t, FOE, 1, 0.045); const [u, v] = C(t); man(u, v - 4, 5.6, now, 1, FOE); if (h > 0.05) say(x, y - 16, -Math.PI / 2, now + n, FOE, h, 26, 14, 0.9); });
    },
    temple({ now, s }) {
      const t = ramp(s, 0.2, 5), h = ramp(s, 4.8, 6.4); P.hall(now, { day: 0.8, seat: 0 }); // 亚斯他录：石座上一块没有雕琢的立石，不画成人的样子
      box(182, 178, 64, 28, '#6a5a60', STONE, 1, 1.4); at(214, 178, 0, () => { path([[-17, 0], [-20, -34], [-14, -56], [3, -64], [16, -52], [19, -22], [17, 0]]); g.closePath(); fill('#7a4c3e'); ink(CLAY, 1, 1.5); for (const [a, b, c, d] of [[-9, -44, 6, -47], [-12, -22, 3, -24], [5, -12, 12, -14]]) seg(a, b, c, d, CLAY, 0.6, 1); }); P.censer(166, 206, now, 0.9);
      const X = lerp(225, 0, t); fade(cl(s * 2), () => { kingSpear(116 + X, 216, 104, lerp(0.35, 0.1, h)); shield(82 + X, lerp(196, 200, h), 1.45); helm(48 + X, 214, 1.15); }); for (const [a, b] of [[126, 236], [94, 242], [62, 238], [36, 246]]) man(a + X, b, 6.6, now, 1, FOE); if (h > 0) for (const a of [262, 300]) man(a, 236, 6.6, now, h, FOE);
    },
    wall({ now, s }) {
      // 只画那面墙入夜。墙上的事经文写了，画面不画
      const t = ramp(s, 0.2, 7), z = lerp(1, 1.7, t); sky(0.95); cam(z, 200, 172, lerp(172, 186, t), () => { moon(lerp(336, 296, t), lerp(66, 78, t), 1, 0); land(224); bethshan(200, 188, 0.86, now, lerp(0.7, 0.12, t)); for (const [x, y] of [[112, 128], [288, 128]]) { fire(x, y, 0.42, now + x, 1 - 0.4 * t); man(x + 12, y - 2, 4, now, 1 - 0.3 * t, FOE); } }); veil(0.34 * t);
    },
    jabesh({ now, s }) {
      const t = ramp(s, 0, 3.2), c = ramp(s, 3.2, 5.8); day(0.24); land(176); jordan(24, 178, now, 24); town(230, 178, 1.02, now, lerp(0.8, 0.4, c)); const C = curve([-90, 214], [20, 216], [100, 240], [168, 218]); prints(C, t, LAMP, 1.2, 0.05); const [x, y] = C(t); man(x, y, 7.6, now); say(168, 218, 0, now, LAMP, t * (1 - 0.6 * c), 40, 14); [[214, 226], [240, 214], [264, 234], [288, 216], [312, 238], [336, 220], [360, 240], [240, 250], [290, 254], [384, 222]].forEach(([a, b], n) => { const u = lerp(a, 292 + (a - 292) * 0.62, c), v = lerp(b - 12, 240 + (b - 236) * 0.5, c); man(u, v, 6.6, now, 1 - 0.5 * c); if (n === 1 || n === 5 || n === 8) drop(u - 4, v + 8, v + 30, now + n * 1.3, c); });
    },
    night({ now, s }) {
      const t = ramp(s, 0, 7.6); sky(1); moon(lerp(330, 84, t), lerp(70, 34, t) - Math.sin(Math.PI * t) * 20, 0.95, 0); land(168); jordan(232, 170, now, 24); at(0, 0, 0, () => town(372, 176, 0.5, now, 0.35)); bethshan(28, 146, 0.26, now, 0.25); const C = curve([372, 182], [330, 250], [170, 256], [52, 176]); road(C, 14, 10, 0.7); for (let n = 25; n >= 0; n--) { const q = lerp(0.28, 1.02, t) - n * 0.024; if (q < 0.01 || q > 1) continue; const [x, y] = C(q), k = lerp(1, 0.6, q); walker(x, y + (n % 2 ? 5 : -5), 4.8 * k, now, 1, 0.46 * k); } prints(C, lerp(0.2, 1, t) - 0.02, LAMP, 0.9, 0.03);
    },
    carry({ now, s }) {
      // 取下来以后往东走：两个提灯的人中间，各护着一点微光，一共四点。不画尸体
      const t = ramp(s, 1.4, 7.6), h = ramp(s, 0, 1.6); sky(1); land(196); at(0, 0, 0, () => bethshan(48, 146, 0.52, now, 0.1)); jordan(382, 198, now, 22); const C = (q) => [lerp(40, 336, q), 222 + Math.sin(q * 4) * 6]; prints(C, cl(t + 0.02), LAMP, 1.1, 0.04); [SAUL, JON, SONS, SONS].forEach((c, n) => { const q = t * 0.98 - n * 0.27 + 0.04 + (1 - t) * (0.2 + n * 0.12), [x, y] = C(Math.max(-0.1, q)), b = Math.sin(now * 3 + n) * 1.1 * (s < 7.6 ? 1 : 0.2); haze(x, y - 8, 40, 30, 0.9 * h, c); light(x, y - 7 + b, 5.6, c, 0.62 * h); for (const e of [-22, 22]) { man(x + e, y - 4 - b, 5.6, now, 0.95); if (e > 0) lamp(x + e, y + 12, now + n, 1, 0.56); } });
    },
    burn({ now, s }) {
      const f = ramp(s, 0.4, 3.4), h = ramp(s, 3, 7); sky(1); land(176); town(330, 178, 0.6, now, 0.35); if (h > 0) smoke(172, 178, 250, now, h, 1.5); shape([[128, 226], [134, 212, 150, 210], [196, 210], [212, 212, 218, 226]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.3); for (let n = 0; n < 6; n++) { ell(138 + n * 14, 219, 8, 5.4); fill(n % 2 ? '#46506c' : '#3c4664'); ink(STONE, 0.8, 0.9); } for (const [a, b, r] of [[136, 209, 0.06], [140, 203, -0.08], [138, 197, 0.05]]) at(a, b, r, () => { g.beginPath(); g.roundRect(0, -3, 70, 6, 3); fill('#5c4028'); ink(WOOD, 1, 1); }); for (const [x, k] of [[150, 1.1], [172, 1.6], [194, 1.2]]) fire(x, 198, k * f, now + x, f); haze(172, 180, 170, 110, 0.7 * f, '255,180,110');
      for (let n = 0; n < 17; n++) { const a = Math.PI * (-0.12 + (n / 16) * 1.24), x = 172 + Math.cos(a) * 128, y = 222 + Math.sin(a) * 27; man(x, y, 6.2, now, lerp(0.95, 0.6, h)); } for (let n = 0; n < 12; n++) { const q = (now * 0.07 + n / 12) % 1; ell(172 + Math.sin(q * 7 + n) * 22, 180 - q * 210, 1.3, 1.3); fill(`rgba(255,206,140,${0.8 * f * (1 - q)})`); }
    },
    tree({ now, s }) {
      const t = ramp(s, 0.6, 3.4), c = ramp(s, 3.6, 6.8); day(0.2); land(170); town(66, 172, 0.46, now, 0.4); tamarisk(256, 214, 1.18, now); const X = 176, Y = 236; ell(X, Y, 36, 10); fill('#070a16'); ink(EARTH, 1, 1.4); // 骨头放在陶罐里，放进树下的土里，再盖上
      g.save(); g.beginPath(); g.rect(X - 60, -200, 120, Y + 200); g.ellipse(X, Y, 36, 10, 0, 0, Math.PI); g.clip(); if (c < 0.9) fade(1 - ramp(c, 0.5, 0.9), () => { const y = lerp(190, 252, t); haze(X, y - 14, 40, 34, 0.6, SAUL); jar(X, y, 34, 1); }); g.restore(); cairn(X, Y + 2, c);
      for (const [x, y] of [[112, 222], [98, 244], [126, 256], [232, 254], [320, 240], [346, 226], [352, 250]]) man(x, y, 6.4, now, 0.8);
    },
    fast({ now, s }) {
      // 太阳过去了七个，最后回到夜里，只有树、灯和星
      const h = ramp(s, 5.4, 7.8); day(0.26 * (1 - h)); land(176); town(330, 178, 0.6, now, lerp(0.5, 0.3, h)); tamarisk(120, 216, 1, now); cairn(182, 230); for (let n = 0; n < 7; n++) { const a = 0.3 + n * 0.66, k = ramp(s, a, a + 0.6), x = 68 + n * 44, y = 62 - Math.sin((n / 6) * Math.PI) * 26, dim = 1 - 0.4 * h; haze(x, y, 26, 26, 0.7 * k * dim); ell(x, y, 8.4 * k, 8.4 * k); g.globalAlpha = dim; fill('#ffe29e'); g.globalAlpha = 1; }
      for (let n = 0; n < 5; n++) { const x = 250 + n * 27, y = 256 + (n % 2) * 6; bowl(x, y, 0.72, 0); ell(x, y - 6, 9.6, 2.6); fill('#120f18'); ink('240,196,140', 1, 1); } // 空碗
      [[40, 240], [66, 252], [96, 246], [250, 224], [274, 232], [298, 222], [322, 234], [346, 224], [372, 236], [14, 230]].forEach(([x, y], n) => man(x, y, 6, now, lerp(0.95, 0.55, h) + 0.08 * Math.sin(now * 0.9 + n))); haze(178, 214, 60, 34, 0.7 * h, SAUL); lamp(212, 250, now, h, 0.8);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
