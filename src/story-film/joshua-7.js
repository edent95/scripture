// 《约书亚记》第 7 章故事版的画面：藏起来的东西、艾城败退、约柜前的尘土、一层层取中、亚割谷的石头堆。
// 光照第 1 章：约书亚 金带天蓝，众人 蓝白，犹大支派 用 TRIBE.judah，亚干 灰黄，艾城人 暗红。处死只画石头、灯灭、一堆石头。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ACHAN, MUD, STONE, TRIBE, WOOD, joshuaProps } from './joshua-1.js';
import { TWELVE } from './joshua-3.js';

const RND = (() => { const r = seeded(6717); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '犹大支派有一个人叫亚干', set: 'took', dur: 7.5, p: {} },
  { at: '约书亚从耶利哥派人到艾城去', set: 'climb', dur: 7, p: {} },
  { at: '因为那里的人很少', set: 'few', dur: 7, p: {} },
  { at: '大约三千人上去了', set: 'flee', dur: 7.5, p: {} },
  { at: '百姓的心就化了，成了水', set: 'water', dur: 6.5, p: {} },
  { at: '约书亚撕裂了自己的衣服', set: 'dust', dur: 7.5, p: {} },
  { at: '但愿我们当初情愿留在', set: 'beyond', dur: 7, p: {} },
  { at: '那时你为你的大名要怎么做呢', set: 'name', dur: 7, p: {} },
  { at: '你为什么这样脸伏在地上', set: 'rise', dur: 7, p: {} },
  { at: '所以他们在仇敌面前站不住', set: 'stand', dur: 7, p: {} },
  { at: '百姓要使自己分别为圣，预备明天', set: 'eve', dur: 7, p: {} },
  { at: '被取中的先是犹大支派', set: 'lot', dur: 8, p: {} },
  { at: '我儿，请你把荣耀归给', set: 'son', dur: 7, p: {} },
  { at: '亚干承认了', set: 'three', dur: 8, p: {} },
  { at: '约书亚派人跑到帐棚那里', set: 'found', dur: 7.5, p: {} },
  { at: '把亚干、那些东西、他的儿女', set: 'valley', dur: 7.5, p: {} },
  { at: '你为什么给我们招来灾祸', set: 'stones', dur: 7.5, p: {} },
  { at: '他们在亚干身上堆起一大堆石头', set: 'heap', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const J = joshuaProps(K), { T, above, ark, boulder, box, camp, city, curve, datePalm, day, elder, fade, fire, foe, folk, haze, joshua, jordan, knoll, motes, olive, one, out, ox, prints, quad, ridge, shape, sheep, smoke, spear, tufts } = J;
  const achan = (x, y, r, now, a = 1) => one(x, y, ACHAN, r, a, now);
  /** 示拿的外衣，一块厚织料：绛红底、横条花边、底边有穗。底边中间在 (x, y)。open 0 = 折成长方形、看得出四层；1 = 平铺在地上 */
  const cloak = (x, y, k, a = 1, open = 0) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const E = '240,176,150', Y = '236,196,120', B = '110,150,210', bands = (P, list) => list.forEach(([v, c, w]) => seg(...P(0, v), ...P(1, v), c, 0.95, w));
    if (open > 0.02) { const w = lerp(36, 78, open), h = lerp(16, 34, open), P = (u, v) => [lerp(-w + 10 * v, w - 10 * v, u), -h * v]; quad([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], '#84395a', E, 1, 1.4); bands(P, [[0.12, Y, 3.4], [0.26, B, 2.8], [0.38, Y, 2], [0.72, Y, 1.8], [0.84, B, 2.2], [0.94, Y, 1.6]]); shape([P(0.3, 0.95), [...P(0.34, 0.6), ...P(0.31, 0.3)]]); ink('60,22,40', 0.6, 1.2); shape([P(0.68, 0.9), [...P(0.64, 0.6), ...P(0.68, 0.32)]]); ink('60,22,40', 0.6, 1.2); for (let n = 0; n <= 26; n++) { const [X, V] = P(n / 26, 0); seg(X, V, X - 0.4, V + 5, Y, 0.9, 1.1); } return; }
    for (let n = 0; n < 4; n++) { const v = -n * 5; shape([[-34, v], [-39, v - 2.5, -34, v - 5], [35, v - 5], [35, v]]); g.closePath(); fill(n % 2 ? '#6a2f4a' : '#7a3553'); ink(E, 0.85, 1); seg(-32, v - 2.5, 34, v - 2.5, n % 2 ? B : Y, 0.8, 1.2); for (let m = 0; m < 3; m++) seg(35, v - 1 - m * 1.5, 40, v - 0.4 - m * 1.4, Y, 0.85, 0.9); }
    const P = (u, v) => [lerp(-34 + 12 * v, 35 + 8 * v, u), -20 - 11 * v]; quad([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], '#84395a', E, 1, 1.2); bands(P, [[0.18, Y, 1.8], [0.38, B, 1.4], [0.82, Y, 1.4]]);
  }));
  /** 一堆碎银块 */
  const silver = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 17; n++) { const r = n < 7 ? 0 : n < 13 ? 1 : 2, c = r ? (r === 1 ? n - 7 : n - 13) : n, w = [7, 6, 4][r], X = (c - (w - 1) / 2) * 9.4, Y = -r * 6; path([[X - 5, Y], [X - 4.4 + RND[n] * 2, Y - 6 - RND[n + 20] * 2], [X + 3 + RND[n + 40] * 2, Y - 7], [X + 5.4, Y - 1]]); g.closePath(); fill(n % 2 ? '#8d97ac' : '#a5afc2'); ink('244,248,255', 1, 0.9); } }));
  /** 一条金子：长长的、两头圆 */
  const gold = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -4, 50, 26, 0.7); shape([[-30, -1], [-34, -9, -24, -10], [18, -11], [34, -10, 33, -3], [32, 2, 20, 1], [-22, 2], [-28, 2, -30, -1]]); g.closePath(); fill('#c8973a'); ink('255,234,160', 1, 1.4); seg(-22, -7, 20, -8, '255,244,200', 0.8, 1.1); }));
  /** 艾城：山上的小城 */
  const ai = (x, y, k, now, o = {}) => { knoll(x, y - 4, 230, y + 70, { c: '#3a3442', terr: 0, line: MUD }); city(x, y, k, now, { lit: 0.7, ...o }); };
  const hill = (now, k = 0.4) => { day(k); ridge(146, 50, { seed: 4.1 }); J.ground(200, '#2c313c', 0.5); };
  const cairn = (x, y, k, n, seed = 0) => { let m = 0; const rows = [9, 8, 7, 5, 4, 2]; rows.forEach((w, r) => { for (let c = 0; c < w; c++, m++) { const v = cl(n - m); if (v <= 0) continue; boulder(x + ((c - (w - 1) / 2) * 18 + (RND[m + seed] - 0.5) * 15) * k, y - (r * 10.5 + RND[m + seed + 50] * 9 + (1 - v) * 40) * k, (0.56 + RND[m + seed + 90] * 0.56) * k, m, v); } }); };
  return {
    took({ s, now }) {
      // 夜里，别的帐棚都亮着；一点灰黄的光抱着东西悄悄走进自己的帐棚，那顶帐棚暗下去
      const t = ramp(s, 0.4, 4), k = ramp(s, 4.2, 6.4); sky(1); ridge(150, 60, { seed: 1.2 }); T.earth(162, '#262838', PALE, 0.5); haze(-120, 140, 120, 60, 0.8, '255,120,70'); camp(now, [[-110, 190, 0.64], [-20, 186, 0.6], [70, 190, 0.64], [170, 186, 0.6], [270, 190, 0.64], [366, 186, 0.6], [460, 190, 0.64], [40, 236, 0.92], [390, 238, 0.94], [510, 240, 0.96]], { lit: 0.85 }); T.longTent(214, 242, 1.2, 0.85 * (1 - 0.85 * k)); const x = lerp(20, 196, t), y = lerp(268, 246, t); prints((q) => [lerp(20, 196, q), lerp(276, 254, q)], t, ACHAN, 1.2, 0.09); achan(x, y - 6, 7, now, 1 - 0.55 * k); if (t < 1) { gold(x + 18, y + 2, 0.34); at(x + 16, y + 10, 0, () => cloak(0, 0, 0.32)); } haze(214, 230, 100, 60, 0.6 * k, '120,40,40');
    },
    climb({ s, now }) {
      // 从棕树平原往左上走，一路爬坡，两点光到了山上的小城边
      const t = ramp(s, 0.2, 6.6); day(0.45); ridge(150, 60, { seed: 1.2 }); J.ground(210, '#2f3340', 0.5); shape([[L, 116], [-40, 100, 60, 112], [160, 130, 230, 190], [290, 232, 400, 244], [R, 252], [R, 340], [L, 340]]); g.closePath(); fill('#3a3541'); ink(MUD, 0.9, 1.5); for (let n = 0; n < 26; n++) boulder(-200 + RND[n] * 460, 150 + RND[n + 30] * 120 + Math.max(0, n - 13) * 2, 0.3, n, 0.8); datePalm(430, 252, 0.7, now); datePalm(470, 258, 0.6, now); city(376, 246, 0.5, now, { fall: 1, lit: 0 }); city(40, 118, 0.62, now, { lit: 0.8 }); olive(-70, 128, 0.6, now); const P = curve([340, 262], [220, 262], [230, 176], [104, 142]); prints(P, t, LAMP, 1.2, 0.05); const [x, y] = P(t); elder(x, y - 6, 6); elder(x + 13, y + 4, 5.4);
    },
    few({ s, now }) {
      // 山上的艾城只有稀稀的几点光；山下的大队伍里只走出一小队
      const t = ramp(s, 1.6, 6); hill(now); ai(84, 142, 0.7, now); for (let n = 0; n < 7; n++) foe(40 + n * 15, 154 + (n % 2) * 6, 3.6); joshua(214, 222, 9, now); for (const m of [0, 1]) elder(188 - m * 13, 232 + m * 6, 5.6); for (let n = 0; n < 170; n++) { const x = 250 + RND[n] * 330, y = 196 + RND[n + 200] * 78; folk(x, y, 3.2, 0.85); } for (let n = 0; n < 26; n++) { const x0 = 262 + RND[n + 400] * 40, y0 = 238 + RND[n + 440] * 30; const x = lerp(x0, x0 - 170, t), y = lerp(y0, y0 + 4, t); if (n % 2) spear(x + 3, y + 6, 24, 1, 0, PALE); folk(x, y, 4); }
    },
    flee({ s, now }) {
      // 从城门下坡：蓝白的光往右下逃，暗红的光在后面追；坡上有些光灭成了圈
      const t = ramp(s, 0.8, 7); hill(now, 0.35); shape([[L, 128], [0, 118, 110, 134], [210, 160, 330, 236], [430, 262, R, 266], [R, 340], [L, 340]]); g.closePath(); fill('#3a3541'); ink(MUD, 0.9, 1.5); city(46, 136, 0.76, now, { lit: 0.8, open: ramp(s, 0, 1.2) }); const H = (x) => x < 110 ? 138 : lerp(138, 252, ramp(x, 110, 380)); for (let n = 0; n < 46; n++) { const q = t * 1.05 - RND[n] * 0.16, x = 130 + q * 190 + RND[n + 60] * 70, y = H(x) + 6 + RND[n + 120] * 24, d = n < 12 ? ramp(t, 0.12 + n * 0.055, 0.2 + n * 0.055) : 0, xd = 130 + (0.12 + n * 0.055) * 190 + RND[n + 60] * 40; if (d > 0) out(xd, H(xd) + 8 + RND[n + 120] * 24, 4, LAMP, d); else folk(x, y - Math.abs(Math.sin(now * 8 + n)) * 2, 4); } for (let n = 0; n < 34; n++) { const x = 66 + t * 150 - RND[n + 200] * 90 * t - RND[n + 200] * 10, y = H(x) + 6 + RND[n + 240] * 22; if (n % 3 === 0) spear(x + 3, y + 5, 22, 1, 0.5, '236,160,140'); foe(x, y, 4); }
    },
    water({ s, now }) {
      // 众人的光一点点软下去、摊开，往低处流，汇成一片暗暗的水
      const t = ramp(s, 0.4, 5.6); sky(0.9); ridge(150, 50, { seed: 4.1 }); J.ground(150, '#262c38', 0.5); for (let n = 0; n < 44; n++) { const x0 = -40 + (n % 11) * 48 + RND[n] * 22, y0 = 176 + Math.floor(n / 11) * 17 + RND[n + 50] * 8, v = ramp(t, RND[n + 100] * 0.35, 0.65 + RND[n + 100] * 0.35), x = lerp(x0, 200 + (x0 - 200) * 0.62, v), y = lerp(y0, 250 + (n % 4) * 5, v ** 1.4), m = Math.sin(Math.PI * v); folk(x, y, 4.6 * (1 - v) + 0.01, 1 - v); ell(x, y, lerp(5, 34, v), lerp(4.4, 6.5, v)); fill(`rgba(96,150,222,${0.6 * cl(v * 3)})`); if (m > 0.05) { ell(x, y, lerp(4, 14, v), lerp(3.6, 3, v)); fill(`rgba(200,224,255,${0.6 * m})`); } } if (t > 0.5) for (let n = 0; n < 9; n++) { const x = 60 + n * 32 + Math.sin(now * 0.8 + n) * 5; seg(x, 249 + (n % 4) * 5, x + 26, 249 + (n % 4) * 5, LAMP, 0.6 * ramp(t, 0.5, 1), 1); }
    },
    dust({ s, now }) {
      // 天黑下来，约柜静静放着；约书亚和长老的光低低伏在前面，尘土落在他们身上；地上一件撕开的衣服
      const t = ramp(s, 0, 3), k = ramp(s, 1, 7); sky(0.7 + 0.3 * k); K.dawn(0.5 * (1 - k)); T.far(150, 0.6); T.earth(160, '#2a2836', PALE, 0.5); ark(284, 224, 1.4, now, { men: 0 }); joshua(150, lerp(232, 252, t), lerp(9, 6.4, t), now); for (let n = 0; n < 9; n++) elder(20 + (n % 5) * 25 + (n > 4 ? 12 : 0), lerp(232, 250, t) + (n > 4 ? 14 : 0), lerp(5.6, 4, t), 0.85); for (let n = 0; n < 90; n++) { const q = (now * 0.14 + RND[n]) % 1; ell(6 + RND[n + 100] * 170 + Math.sin(q * 6 + n) * 4, 196 + q * 62, 1.4, 1.1); fill(`rgba(196,168,136,${0.85 * t * Math.sin(Math.PI * q)})`); } fade(ramp(s, 0.6, 2), () => { for (const e of [-1, 1]) at(206 + e * 18 * t, 264, e * 0.12, () => { g.scale(1.45, 1.3); path([[-e * 1, -14], [e * 3, -8], [-e * 1, -3], [e * 3, 3], [0, 9], [e * 30, 7], [e * 33, -10]]); g.closePath(); fill('#3e5a8c'); ink('180,206,250', 1, 1.2); seg(e * 12, -10, e * 13, 6, '180,206,250', 0.4, 0.9); seg(e * 22, -9, e * 23, 6, '180,206,250', 0.4, 0.9); }); });
    },
    beyond({ s, now }) {
      // 约书亚往右边看：河对岸那片安安静静的帐棚和牛羊浮出来，又淡下去
      const t = ramp(s, 0.6, 3), k = ramp(s, 5, 6.8); sky(0.9); K.dawn(0.2); ridge(150, 60, { seed: 1.2 }); J.ground(150, '#28323a', 0.5); jordan(now, { x: 186, w0: 22, w1: 60 }); fade(t * (1 - 0.65 * k), () => { haze(370, 206, 210, 90, 1.1, '255,214,150'); camp(now, [[296, 184, 0.6], [380, 180, 0.58], [464, 186, 0.62], [560, 182, 0.6]], { lit: 0.9 }); olive(352, 214, 0.8, now); olive(520, 216, 0.8, now); tufts(200, 70, now, 60, '150,212,150'); for (let n = 0; n < 4; n++) sheep(306 + n * 40, 238 + (n % 2) * 16, 0.66, now + n, 1); ox(476, 252, 0.6, now); }); joshua(50, 240, 8, now); for (let n = 0; n < 14; n++) folk(-120 + RND[n] * 150, 226 + RND[n + 20] * 40, 3.4, 0.7); motes(60, 236, 12, 90, -0.7, -0.1, now, t, { n: 16, flow: 0.12 });
    },
    name({ s, now }) {
      // 暗红的光从四面围过来，把一小片蓝白的光围在中间；上面的金光还在
      const t = ramp(s, 0.4, 5.6); sky(0.95); ridge(140, 60, { seed: 4.1 }); J.ground(140, '#262a36', 0.5); above(200, 0.9, now); for (let n = 0; n < 44; n++) folk(120 + RND[n] * 160, 212 + RND[n + 50] * 44, lerp(4.2, 3.2, t)); joshua(164, 218, 8.4, now); for (const [x0, y0, x1, y1, w, h, m, sd] of [[-190, 186, 34, 216, 110, 66, 46, 0], [590, 200, 366, 214, 110, 66, 46, 100], [250, 100, 232, 168, 200, 18, 26, 200]]) for (let n = 0; n < m; n++) { const x = lerp(x0, x1, t) + (RND[n + sd + 100] - 0.5) * w, y = lerp(y0, y1, t) + (RND[n + sd + 400] - 0.5) * h; if (y0 < 150 && t < 0.3) continue; const a = y0 < 150 ? ramp(t, 0.3, 0.6) : 1; if (n % 3 === 0) spear(x + 3, y + 5, 22, a, 0, '236,160,140'); foe(x, y, 3.8, a); }
    },
    rise({ s, now }) {
      // 金光落下来，约书亚的光从地上起来；远处一顶帐棚底下透出一点灰黄
      const t = ramp(s, 0.6, 3.4), k = ramp(s, 3.6, 6); sky(1); T.far(150, 0.6); T.earth(160, '#2a2836', PALE, 0.5); above(130, t, now); ark(40, 226, 1.1, now, { men: 0 }); haze(130, 236, 80, 60, t); joshua(130, lerp(256, 226, t), lerp(6, 10, t), now); camp(now, [[250, 186, 0.6], [340, 182, 0.58], [430, 188, 0.62], [520, 184, 0.6]], { lit: 0.7 }); haze(310, 252, 100, 40, 1.4 * k, ACHAN); T.longTent(310, 246, 1.2, 0.7 * (1 - k)); haze(310, 258, 40, 12, 1.2 * k, ACHAN);
    },
    stand({ s, now }) {
      // 一排人对着暗红的敌人往后退，光歪歪倒倒；上面的金光往上收走
      const t = ramp(s, 0.6, 6); hill(now, 0.35); above(240, 1 - 0.85 * t, now, lerp(-90, -170, t)); for (let n = 0; n < 40; n++) { const x = lerp(190, 268, t) + (n % 10) * 16 + RND[n] * 10 + RND[n + 40] * 30 * t, y = 210 + Math.floor(n / 10) * 16 + RND[n + 80] * 9; if (n % 3 === 0) spear(x + 4, y + 7, 26, 1 - 0.3 * t, lerp(0, 0.45 + RND[n + 120] * 0.3, t), PALE); folk(x, y, lerp(4.4, 3, t), 1 - 0.4 * t); } for (let n = 0; n < 44; n++) { const x = lerp(-30, 60, t) + (n % 11) * 13 + RND[n + 160] * 8, y = 208 + Math.floor(n / 11) * 16 + RND[n + 200] * 8; if (n % 3 === 0) spear(x + 4, y + 7, 28, 1, 0.12, '236,160,140'); foe(x, y, 4.4); }
    },
    eve({ s, now }) {
      // 夜里到早晨：十二群人各一种颜色，在约柜前一层层排开
      const t = ramp(s, 0.4, 6); sky(1 - 0.4 * t); K.dawn(0.55 * t); T.far(146, 0.6); J.ground(152, '#2c333c', 0.5); ark(200, 188, 0.86, now, { men: 0 }); for (let c = 0; c < 12; c++) { const x = 200 + ((c % 6) - 2.5) * 78 + (c > 5 ? 16 : 0), y = (c > 5 ? 262 : 222), v = ramp(s, 0.4 + c * 0.25, 2.4 + c * 0.25), x0 = -160 + RND[c] * 720, y0 = 200 + RND[c + 20] * 70; for (let n = 0; n < 13; n++) { const a = RND[c * 13 + n + 40] * TAU, r = Math.sqrt(RND[c * 13 + n + 200]), dx = lerp((RND[c * 13 + n + 400] - 0.5) * 220, Math.cos(a) * r * 29, v), dy = lerp((RND[c * 13 + n + 600] - 0.5) * 60, Math.sin(a) * r * 12, v); light(lerp(x0, x, v) + dx, Math.min(280, lerp(y0, y, v) + dy), 3.3, TWELVE[c], 0.95); } }
    },
    lot({ s, now }) {
      // 从一片一片的人，到一群、一家，最后只剩一点灰黄的光站在中间；其余的都往后退开
      const a = ramp(s, 0.4, 1.8), b = ramp(s, 2.2, 3.6), c = ramp(s, 4, 5.4), d = ramp(s, 5.6, 7); day(0.55); T.far(140, 0.6); J.ground(146, '#2c333c', 0.5); joshua(330, 188, 8.6, now); for (let n = 0; n < 84; n++) { const v = a, x = 200 + ((n % 21) - 10) * 38 + RND[n] * 20, y = 168 + Math.floor(n / 21) * 8; light(x, y - 4 * v, 3.2, TWELVE[(n * 5) % 12 === 2 ? 3 : (n * 5) % 12], 1 - 0.45 * v); } const step = (n, y, w, on, gone, c2, r) => { for (let m = 0; m < n; m++) light(200 + (m - (n - 1) / 2) * w + (RND[m + n] - 0.5) * 6, lerp(y - 34, y, on) + (m % 2) * 5, r, c2, on * (1 - 0.5 * gone)); }; step(26, 206, 12, a, b, TRIBE.judah, 3.8); step(12, 228, 15, b, c, TRIBE.judah, 4.4); step(5, 248, 20, c, d, TRIBE.judah, 5); haze(200, 266, 60, 24, d, ACHAN); achan(200, lerp(240, 268, d), 8, now, d); for (const [y, v] of [[194, a], [216, b], [236, c]]) motes(200, y, 3, 18, Math.PI * 0.4, Math.PI * 0.6, now, v * (1 - d), { n: 6, flow: 0.3 });
    },
    son({ s, now }) {
      // 约书亚的光挨近那点灰黄的光，静静对着；细细的光点从约书亚那边过来，慢慢又有一些从灰黄那边升到上面
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3.4, 6); day(0.35); T.far(150, 0.6); J.ground(156, '#2a3039', 0.5); above(200, 0.4 + 0.5 * k, now); for (let n = 0; n < 60; n++) { const e = n % 2 ? 1 : -1; folk(200 + e * (150 + RND[n] * 250), 190 + RND[n + 70] * 84, 3.6, 0.7); } haze(200, 240, 150, 60, 0.8); joshua(lerp(320, 246, t), 236, 10.4, now); achan(142, 242, 8, now); motes(lerp(310, 234, t), 236, 4, 76, Math.PI * 0.94, Math.PI * 1.04, now, t * (1 - 0.6 * k), { n: 20, flow: 0.24 }); motes(142, 232, 6, 130, -Math.PI * 0.62, -Math.PI * 0.42, now, k, { n: 26, flow: 0.12, c: ACHAN });
    },
    three({ s, now }) {
      // 近看帐棚里的地：外衣平铺在地上，两边是银子和金子；外衣叠好，挖开坑，银子放在最底下，金子和叠好的外衣放在一侧，土盖上去
      const o = 1 - ramp(s, 2.2, 3.4), d = ramp(s, 2.6, 3.8), kS = ramp(s, 3.8, 4.7), kG = ramp(s, 4.3, 5.2), kC = ramp(s, 4.8, 5.8), c = ramp(s, 6, 7.3); g.fillStyle = '#17131c'; g.fillRect(L, -400, R - L, 1100); for (let m = 0; m < 26; m++) seg(L + m * 50, -100, L + m * 50 + 10, 118, '96,72,64', 0.6, 1.4); haze(20, 90, 190, 110, 0.9, '255,196,112');
      g.fillStyle = '#3a2f30'; g.fillRect(L, 118, R - L, 40); seg(L, 118, R, 118, MUD, 0.6, 1); haze(200, 138, 210, 30, 0.6, '255,196,112'); g.fillStyle = '#4b3d38'; g.fillRect(L, 158, R - L, 400); seg(L, 158, R, 158, STONE, 0.9, 1.6); J.lamp(-18, 134, now, 1, 1.4); for (let m = 0; m < 70; m++) { ell(L + RND[m] * (R - L), 168 + RND[m + 80] * 118, 2 + RND[m + 160] * 3, 1.5 + RND[m + 160] * 2); fill('rgba(150,128,112,0.5)'); }
      const pit = (v) => { const b = (y) => 158 + (y - 158) * v; shape([[84, 158], [88, b(226), 104, b(262)], [142, b(286), 180, b(276)], [240, b(276), 292, b(266)], [312, b(226), 316, 158]]); g.closePath(); }; if (d > 0.02) { pit(d); fill('#1a141a'); ink(STONE, 0.8, 1.4); }
      silver(lerp(70, 144, kS), lerp(152, 274, kS), 0.98); gold(lerp(326, 210, kG), lerp(152, 270, kG), 0.72); cloak(lerp(200, 270, kC), lerp(152, 264, kC), lerp(1, 0.8, 1 - o), 1, o);
      if (c > 0) { g.save(); pit(1); g.clip(); g.fillStyle = 'rgba(92,75,66,0.7)'; g.fillRect(80, lerp(290, 158, c), 240, 140); for (let m = 0; m < 60; m++) { const y = 164 + RND[m + 340] * 112; if (y < lerp(290, 158, c)) continue; ell(92 + RND[m + 300] * 216, y, 3, 2); fill('rgba(170,146,126,0.6)'); } g.restore(); } achan(370, 136, 8, now);
    },
    found({ s, now }) {
      // 几点光跑进帐棚又跑出来，把外衣、金子、银子摆在约柜前面
      const t = ramp(s, 0, 2.2), k = ramp(s, 2.4, 5.8); day(0.45); T.far(150, 0.6); T.earth(158, '#2b2c38', PALE, 0.5); T.longTent(20, 206, 1.05, 0.6); T.ark(T.near({ x: 330, y: 190, k: 24 }), 0, 0, now, {}); haze(330, 170, 120, 70, 0.8); joshua(270, 206, 8.4, now); [[silver, 176, 258, 0.9], [gold, 243, 262, 0.72], [cloak, 332, 268, 0.7]].forEach(([f, x1, y1, z], n) => { const v = ramp(s, 2.4 + n * 0.9, 4.2 + n * 0.9), x = lerp(40, x1, v), y = lerp(214, y1, v); if (v > 0) { f(x, y, lerp(0.4, z, v), cl(v * 4), n === 2 ? ramp(v, 0.75, 1) : undefined); if (v < 1) for (const e of [-1, 1]) folk(x + e * 24, y + 5, 4.4, 1 - ramp(v, 0.85, 1)); } }); for (let n = 0; n < 4; n++) { const x = lerp(230, 40, t), y = lerp(246, 212, t); if (t < 1) folk(x + n * 14, y + (n % 2) * 8, 4.6, 1 - ramp(t, 0.85, 1)); } for (let n = 0; n < 30; n++) folk(396 + RND[n] * 180, 200 + RND[n + 40] * 74, 3.8);
    },
    valley({ s, now }) {
      // 两边是荒山，一条干谷；一长队人往谷里走，中间是灰黄的光和几点小光，还有牛、驴、羊
      const t = ramp(s, 0, 7); day(0.35); ridge(140, 40, { seed: 2 }); J.ground(150, '#3a3339', 0.4); knoll(-60, 70, 270, 236, { c: '#332c3c', terr: 0, line: MUD }); knoll(460, 60, 280, 236, { c: '#332c3c', terr: 0, line: MUD }); J.ground(196, '#3d363c', 0.5); const P = curve([480, 284], [300, 290], [250, 232], [196, 199]); { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.05) { const [x, y] = P(q), w = lerp(26, 3, q); A.push([x - w * 0.6, y - w * 0.5]); B.unshift([x + w * 0.6, y + w * 0.5]); } path([...A, ...B]); g.closePath(); fill('#5a4c4b'); } const put = (d, f) => { const q = cl(t * 0.72 + 0.26 - d); if (q > 0.01) { const [x, y] = P(q); f(x, y - 5, lerp(1.1, 0.4, q)); } }; for (let n = 26; n >= 0; n--) { put(n * 0.026, (x, y, z) => folk(x + (n % 2 ? 11 : -11) * z, y, 4.2 * z)); if (n === 8) put(0.205, (x, y, z) => T.donkey(x + 6, y + 8, 0.7 * z, now * 5, 1, -1)); if (n === 14) put(0.37, (x, y, z) => ox(x + 6, y + 8, 0.6 * z, now)); if (n === 5) put(0.12, (x, y, z) => { achan(x, y, 7.4 * z, now); for (const e of [-1, 1]) light(x + e * 12 * z, y + 7 * z, 4.4 * z, ACHAN, 0.8); }); } joshua(...((q) => { const [x, y] = P(q); return [x, y - 6]; })(cl(t * 0.72 + 0.27)), lerp(9, 5, t), now);
    },
    stones({ s, now }) {
      // 灰黄的光站在谷底；一块块石头落到它周围，光灭成一圈；旁边一堆火烧着，帐棚和衣服都化成烟
      const t = ramp(s, 0.6, 4), d = ramp(s, 2.6, 4), f = ramp(s, 4, 5.4); sky(0.95); K.dawn(0.15); knoll(-70, 80, 260, 226, { c: '#2c2738', terr: 0, line: MUD }); knoll(470, 74, 270, 226, { c: '#2c2738', terr: 0, line: MUD }); J.ground(196, '#322d36', 0.5); achan(170, 236, 8, now, 1 - d); out(170, 236, 8, ACHAN, d); for (let n = 0; n < 22; n++) { const v = ramp(t, n * 0.034, n * 0.034 + 0.24), a = RND[n] * TAU, x = 170 + Math.cos(a) * (30 + RND[n + 30] * 36), y = 246 + Math.sin(a) * 18; if (v > 0) boulder(x + (1 - v) * (n % 2 ? 90 : -90), y - Math.sin(Math.PI * v) * 60, 0.5 + RND[n + 60] * 0.2, n, cl(v * 5)); } fade(1 - 0.8 * f, () => { T.longTent(300, 246, 0.8, 0); cloak(286, 262, 0.4); }); if (f > 0) { for (const [x, k] of [[276, 1.1], [300, 1.6], [324, 1.2]]) fire(x, 250, k * f + 0.01, now + x, f); smoke(300, 214, 150, now, 0.7 * f, 1.1); } for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1; folk(210 + e * (190 + RND[n + 100] * 190), 220 + RND[n + 140] * 52, 3.8, 0.85); }
    },
    heap({ s, now }) {
      // 一大堆石头垒起来；天上压着的暗红慢慢散了，谷里静下来，天亮
      const n = ramp(s, 0, 4.6) * 35, k = ramp(s, 4.4, 7.4); sky(0.9 - 0.3 * k); K.dawn(0.6 * k); haze(200, 40, 520, 150, 1.1 * (1 - k), '190,60,50'); knoll(-70, 80, 260, 226, { c: '#332d3e', terr: 0, line: MUD }); knoll(470, 74, 270, 226, { c: '#332d3e', terr: 0, line: MUD }); J.ground(196, '#38333c', 0.5); cairn(200, 260, 1.05, n, 700); for (let m = 0; m < 34; m++) { const e = m % 2 ? 1 : -1; folk(200 + e * lerp(130 + RND[m + 200] * 120, 230 + RND[m + 200] * 220, k), 222 + RND[m + 240] * 50, 3.8, 0.9); } tufts(216, 60, now, 40);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
