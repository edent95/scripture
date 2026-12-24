// 《申命记》第 2 章故事版的画面：绕着西珥山走、三族亲戚的地不许碰、三十八年、过亚嫩谷、先说和好的话、西宏不肯。
// 摩西 金加一根杖，以色列人 蓝白；以扫的子孙 ESAU 赤陶色，摩押人 MOAB 青，亚扪人 AMMON 橄榄绿（罗得的后代，两个都偏青绿）；西宏 大的暗红加环，他的人 暗红。
// 从前那些高大的人 = 又大又高的淡紫光。死 = 光灭了只剩一圈。杀尽全城只画灯灭、门开着，不画伤害。布景从 deuteronomy-1.js 的 moab(K) 来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, MUD, SAND, STRAW, WOOD, moab } from './deuteronomy-1.js';
import { lawProps } from './exodus-20.js';

export const ESAU = '236,150,116', MOAB = '120,206,200', AMMON = '188,204,120', TALL = '198,176,240';
const RND = (() => { const r = seeded(5202); return Array.from({ length: 1200 }, () => r()); })();

export const BEATS = [
  { at: '走了很多日子', set: 'round', dur: 8, p: {} },
  { at: '转向北去吧', set: 'north', dur: 7, p: {} },
  { at: '往北要经过以扫子孙的地界', set: 'kin', dur: 7.5, p: {} },
  { at: '粮食要用银子买', set: 'buy', dur: 7, p: {} },
  { at: '你什么都不缺', set: 'forty', dur: 8, p: {} },
  { at: '转上摩押旷野的路', set: 'moabites', dur: 7.5, p: {} },
  { at: '从前住在那里的是另一族人', set: 'giants', dur: 7.5, p: {} },
  { at: '现在他们过了撒烈溪', set: 'zered', dur: 8, p: {} },
  { at: '再往前是亚扪人的地', set: 'ammon', dur: 7, p: {} },
  { at: '迦斐托人从海那边来', set: 'sea', dur: 7.5, p: {} },
  { at: '动身过亚嫩谷', set: 'arnon', dur: 8, p: {} },
  { at: '摩西先派使者去见西宏', set: 'peace', dur: 7.5, p: {} },
  { at: '西宏不肯让他们过', set: 'refuse', dur: 7, p: {} },
  { at: '在雅杂迎战', set: 'jahaz', dur: 7.5, p: {} },
  { at: '他所有的城都被攻下', set: 'cities', dur: 7.5, p: {} },
  { at: '他们拿来归了自己', set: 'spoil', dur: 7, p: {} },
  { at: '没有一座城高得攻不下', set: 'border', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, moon, path, ring, seg, sky } = K;
  const M = moab(K), { J, X, day, earth, fade, glow, gone, hamlet, haze, longTent, marks, mass, moses, one, prints, queue, quad, recall, rock, shape, shrub, sun, wild } = M, { silver } = lawProps(K);
  const big = (x, y, r, a, c = TALL) => { if (a <= 0.01) return; light(x, y, r, c, a); };

  return {
    round({ s, now }) {
      // 一座大山，队伍贴着山脚绕了一圈又一圈，脚印越踩越密
      const T = Math.min(s, 7.6) / 7.6 * 2.6; day(0.35); X.far(150, 0.5); earth(150, '#3a2f38', SAND, 0.6); const Q = (t, o = 0) => [200 + Math.cos(t * TAU + 2.2) * (176 + o * 8), 196 + Math.sin(t * TAU + 2.2) * (38 + o * 5)], back = (y) => y < 196; const walk = (far) => { for (let m = 0; m < 3; m++) for (let q = 0; q < 1; q += 0.021) { const t = m + q; if (t > T) break; const [x, y] = Q(t, m - 1); if (back(y) === far) { ell(x, y + 5, 2.3, 1.2); fill(`rgba(${LAMP},0.5)`); } } for (let n = 0; n < 54; n++) { const t = T - n * 0.0062, [x, y] = Q(t, RND[n] - 0.5); if (t > -0.35 && back(y) === far) light(x, y - Math.abs(Math.sin(now * 4 + n)), 3.7, LAMP, 1); } const [x, y] = Q(T + 0.015); if (back(y) === far) moses(x, y - 2, 1.2); };
      walk(true); const H = [[72, 210], [96, 176], [112, 170], [130, 128], [150, 122], [166, 88], [186, 92], [206, 62], [226, 82], [244, 78], [262, 116], [284, 124], [300, 160], [316, 170], [332, 212]]; shape([...H, [200, 226, 72, 210]].slice(0, 15)); path(H); g.lineTo(200, 226); g.closePath(); fill('#5a3a38'); ink('240,176,130', 1, 1.6); g.save(); g.clip(); for (let n = 0; n < 17; n++) { const x = 80 + n * 16; shape([[x + (200 - x) * 0.3, 60], [x + (RND[n] - 0.5) * 20, 130, x, 230]]); ink('240,176,130', 0.4, 1); } for (const y of [118, 150, 184]) { const P = []; for (let x = 60; x < 350; x += 12) P.push([x, y + Math.sin(x * 0.06 + y) * 5]); path(P); ink('250,206,160', 0.28, 2); } g.restore(); walk(false);
    },
    north({ s, now }) {
      // 山在左边，绕山的老脚印还在；队伍离开那个圈，朝着北边的星走进去
      const k = ramp(s, 0.4, 6.6); sky(1); X.far(140, 0.6); earth(144, '#332a37', SAND, 0.5); path([[-160, 214], [-120, 150], [-84, 142], [-40, 84], [0, 92], [36, 74], [70, 128], [100, 144], [128, 214]]); g.closePath(); fill('#4d3438'); ink('240,176,130', 1, 1.5); for (let n = 0; n < 12; n++) { const x = -140 + n * 22; shape([[lerp(x, -10, 0.35), 96 + RND[n] * 30], [x + 4, 160, x, 212]]); ink('240,176,130', 0.32, 1); } for (let m = 0; m < 3; m++) for (let q = 0; q < 46; q++) { const t = (q / 46) * Math.PI; ell(-10 + Math.cos(t) * (170 + m * 11), 212 + Math.sin(t) * (24 + m * 8), 2.2, 1.1); fill(`rgba(${LAMP},0.42)`); }
      for (const [x, y] of [[236, 14], [258, 10], [276, 18], [294, 28], [300, 48], [326, 52], [330, 28]]) light(x, y, 2.6 + 0.3 * Math.sin(now * 2 + x), '236,242,255', 1); const P = (t) => [lerp(150, 276, t ** 0.7), lerp(244, 152, t)]; prints(P, k, GOLD, 1.2, 0.05); for (let n = 0; n < 60; n++) { const t = cl(k * 0.98 - 0.05 - n * 0.013), [x, y] = P(t), z = lerp(1, 0.5, t), h = n * 0.013 > k * 0.98 - 0.05; light((h ? 150 - (n - 1) * 4.4 : x) + (RND[n] - 0.5) * 26 * z, (h ? 246 : y) + (RND[n + 80] - 0.5) * 10 * z, 4 * z, LAMP, 1); } const [x, y] = P(k * 0.98); moses(x, y, lerp(1.7, 0.95, k));
    },
    kin({ s, now }) {
      // 一排界石：那边是以扫子孙的村子和田，人躲在屋旁；这边队伍贴着界石走，没有一个脚印过去
      const k = ramp(s, 0, 7); J.day(0.45); J.ridge(140, 46, { c: '#4a3438', seed: 2 }); J.ground(140, '#3a4038', 0.4); hamlet(90, 172, 1, ESAU); hamlet(300, 170, 1.05, ESAU); hamlet(-110, 174, 1, ESAU); hamlet(500, 174, 1, ESAU); M.wheat(196, 170, 66, now); for (const [x, y] of [[44, 186], [132, 184], [146, 178], [250, 184], [352, 182], [262, 178]]) one(x + Math.sin(now * 14 + x) * 0.8, y, ESAU, 4.6, 1, now); earth(208, '#372d38', SAND, 0.6); marks((t) => [lerp(L, R, t), 210 + Math.sin(t * 20) * 2], 46); const X0 = lerp(-20, 260, k); queue((t) => [X0 - 250 + t * 240, 240 + Math.sin(t * 8) * 3], 56, now, { r: 4, wide: 18 }); prints((t) => [lerp(X0 - 330, X0, t), 254], 1, LAMP, 1, 0.03); moses(X0 + 14, 234, 1.6);
    },
    buy({ s, now }) {
      // 界石上摊着席子：这边放下一小堆银子，那边放上一筐麦子、一罐水
      const k = ramp(s, 0.6, 4.6); J.day(0.45); X.far(130, 0.7); earth(136, '#3a3038', SAND, 0.5); hamlet(330, 164, 0.9, ESAU); hamlet(470, 168, 0.9, ESAU); for (const [x, y] of [[-150, 172], [-60, 168], [40, 172]]) longTent(x, y, 0.6, 0.7); marks((t) => [lerp(L, R, t), 196 + Math.sin(t * 20) * 2], 44, 1, 0.8); quad([[96, 244], [304, 244], [286, 206], [114, 206]], '#5a4426', STRAW, 1, 1.4); for (let n = 1; n < 12; n++) seg(96 + n * 17.3, 244, 114 + n * 14.3, 206, STRAW, 0.32, 0.8);
      const a = ramp(s, 0.4, 2.2), b = ramp(s, 2, 4), c = ramp(s, 3, 5); fade(a, () => { at(142, 236 - (1 - a) * 24, 0, () => silver(0, 0, 18, 1.5, 7)); glow(142, 228, 40, 0.5, '230,236,250'); }); X.basket(lerp(330, 234, b), 236, 2.2, '#d8b05c'); X.pot(lerp(370, 274, c), 238, 44); one(64, 226, LAMP, 8, 1, now); one(44, 246, LAMP, 6, 1, now); one(340, 224, ESAU, 8, 1, now); one(362, 246, ESAU, 6, 1, now);
    },
    forty({ s, now }) {
      // 夜里的营地：上面的光一直没有离开；四十年的营火一堆堆排到远处，近处罐子满着、饼也有、羊也在
      const k = ramp(s, 0.2, 7); sky(1); J.above(200, 0.75, now, -110); X.far(136, 0.6); earth(140, '#2f2737', SAND, 0.5); const P = (t) => [200 + Math.sin(t * 12) * lerp(40, 150, t), lerp(144, 206, t ** 1.3)]; for (let n = 0; n < 40; n++) { const t = (n + 0.5) / 40, a = ramp(k * 41, n, n + 1.4), [x, y] = P(t), z = lerp(0.3, 0.8, t); if (a <= 0) continue; ell(x, y, 11 * z, 4 * z); fill(`rgba(112,100,114,${a})`); if (n > 36 || k * 41 - n < 3) X.fire(x, y, 0.6 * z, now + n, a); else { seg(x - 8 * z, y + 1, x + 7 * z, y - 3 * z, '190,140,100', a, 1.6 * z); light(x, y - 2 * z, 1.8 * z, '255,170,90', 0.8 * a); } }
      longTent(48, 232, 1.05, 0.85); longTent(358, 232, 1.05, 0.85); longTent(-120, 230, 1.05, 0.85); longTent(530, 230, 1.05, 0.85); X.pot(136, 256, 36); X.pot(160, 260, 30); X.bowl(206, 246, 0.42, 1); for (const [x, y] of [[250, 256], [266, 253], [282, 257], [265, 247]]) J.loaf(x, y, 9); J.sheep(328, 262, 0.62, 1, 0.5); J.sheep(76, 262, 0.62, 2, 0.4); mass(200, 226, 90, 8, 14, { r: 4.4, now, seed: 12 });
    },
    moabites({ s, now }) {
      // 高原上摩押人的城和羊群在左边；队伍从右边的旷野边上过去，让开一大片
      const k = ramp(s, 0, 7); J.day(0.4); X.far(128, 0.6); shape([[L, 132], [60, 128, 200, 134], [250, 140, 268, 186], [L, 190]]); g.closePath(); fill('#33483f'); ink('150,206,170', 0.9, 1.4); earth(188, '#3b3038', SAND, 0.5); for (let n = 0; n < 24; n++) { const x = L + 20 + n * 28.6; if (x < 264) seg(x, 186, x + 5, 152 + RND[n] * 20, '150,206,170', 0.25, 1); } J.tell(110, 156, 0.56, now, { lit: 0.9 }); for (const [x, y] of [[20, 178], [196, 172], [220, 180], [-60, 174]]) J.sheep(x, y, 0.5, x, 0.5); for (const [x, y] of [[60, 172], [168, 166], [236, 168]]) one(x, y, MOAB, 5, 1, now); marks((t) => [lerp(L, 330, t), 204 + Math.sin(t * 22) * 2], 34, 1, 0.9); const Q = (t) => [lerp(-120, 392, t), 246 - Math.max(0, t - 0.55) * 120]; queue(Q, 56, now, { t0: Math.max(0, k * 0.9 - 0.5), t1: k * 0.9, r: 4, wide: 14 }); prints(Q, k * 0.9, LAMP, 1.1, 0.03); const [x, y] = Q(k * 0.9 + 0.03); moses(x, y - 4, 1.5);
    },
    giants({ s, now }) {
      // 从前住在这里的人又高又大；他们的光一个个灭成空圈，后来的小光从左边进来，住进房子
      const k = ramp(s, 1, 4.6), m = ramp(s, 2.8, 6.8); J.day(0.2); J.ridge(140, 50, { seed: 5 }); earth(142, '#352c39', SAND, 0.5); [[60, 188, 1.35], [200, 182, 1.45], [340, 188, 1.35], [-110, 188, 1.3], [500, 188, 1.3]].forEach(([x, y, z], n) => { hamlet(x, y, z, m > 0.3 + n * 0.1 ? MOAB : TALL, m > 0.3 + n * 0.1 ? ramp(m, 0.3 + n * 0.1, 0.6 + n * 0.1) : 1 - ramp(k, 0.1 + n * 0.14, 0.4 + n * 0.14)); }); [[18, 208], [122, 206], [262, 210], [366, 214], [196, 222], [-60, 210], [456, 210]].forEach(([x, y], n) => { const a = 1 - ramp(k, n * 0.1, n * 0.1 + 0.35); big(x, y - 6, 15, a); if (a < 0.6) gone(x, y - 6, 13, 1 - a); }); for (let n = 0; n < 40; n++) { const t = ramp(m, RND[n] * 0.4, 0.55 + RND[n] * 0.4), tx = -60 + RND[n + 50] * 520, ty = 226 + RND[n + 100] * 34; if (t > 0) light(lerp(-240, tx, t), ty - Math.abs(Math.sin(now * 5 + n)) * 1.4 * (1 - t), 4, MOAB, t); }
    },
    zered({ s, now }) {
      // 一条溪横着流过。左岸的长路上一圈圈都是灭了的光；年轻的亮光踩着浅水过到右岸
      const k = ramp(s, 0.4, 7.4); J.day(0.25 + 0.3 * k); J.ridge(140, 56, { seed: 8 }); earth(144, '#352b37', SAND, 0.5); J.jordan(now, { x: 226, y0: 146, w0: 9, w1: 30 }); for (let n = 0; n < 38; n++) { const t = (n + 0.5) / 38, x = lerp(176, -230, t ** 0.9) + (RND[n] - 0.5) * 26, y = lerp(168, 252, RND[n + 40]); gone(x, y, 4.6, lerp(1, 0.75, t)); } for (const [x, y] of [[214, 214], [228, 210], [242, 215], [256, 211], [200, 211]]) { ell(x, y + 12, 8, 3.4); fill('#6a6480'); ink(PALE, 1, 1); } for (let n = 0; n < 46; n++) { const t = ramp(k * 1.35 - RND[n] * 0.4, 0, 0.9), x = lerp(120 - RND[n + 60] * 130, 300 + RND[n + 90] * 130, t), y0 = 186 + RND[n + 120] * 66, y = lerp(y0, lerp(186, 252, RND[n + 120]), t), wade = x > 190 && x < 270; light(x, (wade ? lerp(y, 220, 0.75) : y) - Math.abs(Math.sin(now * 5 + n)) * 1.6, 3.9, '240,246,255', 1); } moses(lerp(150, 318, k), lerp(214, 206, k), 1.6); recall(s, now);
    },
    ammon({ s, now }) {
      // 山地里亚扪人的城，城前一排界石；队伍在路口停下来，转个弯绕开
      const k = ramp(s, 0.2, 6.6); J.day(0.38); J.knoll(280, 66, 210, 170, { c: '#3a4634' }); J.knoll(520, 80, 220, 170, { c: '#354030' }); J.knoll(10, 100, 180, 170, { c: '#354030' }); J.tell(282, 112, 0.62, now, { lit: 0.9 }); hamlet(180, 160, 0.8, AMMON); hamlet(380, 160, 0.85, AMMON); hamlet(20, 160, 0.8, AMMON); J.ground(168, '#33392f', 0.5); for (const [x, y] of [[226, 184], [262, 178], [316, 182], [354, 186]]) one(x, y, AMMON, 5, 1, now); earth(204, '#372d38', SAND, 0.5); marks((t) => [lerp(100, R, t), 206 - Math.sin(t * 9) * 3], 30); const Q = (t) => { const u = t * 1.5; return u < 0.75 ? [lerp(200, 206, u), lerp(420, 232, u / 0.75)] : [lerp(204, 24, (u - 0.75) / 0.75), 232 - Math.sin(((u - 0.75) / 0.75) * Math.PI) * -9]; }; queue(Q, 50, now, { t0: Math.max(0, k * 0.92 - 0.6), t1: k * 0.92, r: 4, wide: 12 }); prints(Q, k * 0.92, LAMP, 1.1, 0.03); const [x, y] = Q(k * 0.92 + 0.02); moses(x, y - 4, 1.5); void s;
    },
    sea({ s, now }) {
      // 几条船从海上过来靠岸，海边村子的灯换了颜色
      const k = ramp(s, 0.2, 4.6), m = ramp(s, 4, 7); J.day(0.35); X.nile(120, 190, now); shape([[L, 200], [40, 184, 150, 196], [300, 208, R, 188], [R, 330], [L, 330]]); g.closePath(); fill('#4a4038'); ink(SAND, 1, 1.4); [[-60, 150, 0.4], [96, 144, 0.46], [300, 146, 0.44], [470, 152, 0.4], [204, 164, 0.6]].forEach(([x, y, z], n) => at(lerp(x - 220, x, k), y + n * 1 + Math.sin(now * 1.4 + n) * 1.2, 0, () => { g.scale(z, z); K.ship({ sail: 1 - m * 0.9 }); })); for (const [x, z, o] of [[60, 1.1, 0], [200, 1.2, 0.2], [344, 1.1, 0.4], [-110, 1.1, 0.3], [500, 1.1, 0.1]]) { const a = ramp(m, o, o + 0.5); hamlet(x, 236, z, a > 0.5 ? '240,190,220' : '176,190,170', Math.abs(a - 0.5) * 2); } for (let n = 0; n < 30; n++) { const t = ramp(m, RND[n] * 0.4, 0.6 + RND[n] * 0.4); if (t > 0) light(lerp(204 + (RND[n + 40] - 0.5) * 220, -20 + RND[n + 80] * 440, t), lerp(188, 250 + RND[n + 120] * 12, t), 4, '240,190,220', t); } J.datePalm(130, 214, 0.5, now); J.datePalm(276, 214, 0.5, now);
    },
    arnon({ s, now }) {
      // 一道很深的谷把地劈成两半：人沿着石壁上的路下到谷底，过了水，再上对面；对面远处红色的城
      const k = ramp(s, 0.2, 7.6); J.day(0.32); J.ridge(110, 34, { seed: 4 }); earth(110, '#3a2f38', SAND, 0.5); J.tell(330, 110, 0.42, now, { lit: 0.9 }); J.foe(300, 118, 5); J.foe(364, 118, 5); const A = [[108, 126], [122, 158], [138, 166], [148, 204], [164, 214], [170, 262], [172, 330]], B = [[292, 118], [280, 150], [264, 160], [254, 200], [238, 212], [232, 262], [230, 330]]; path([...A, ...B.slice().reverse()]); g.closePath(); fill('#0d1124'); g.save(); path([...A, ...B.slice().reverse()]); g.closePath(); g.clip(); for (const [P, e] of [[A, 1], [B, -1]]) for (let r = 0; r < 4; r++) { path(P.map(([x, y]) => [x + e * r * 9, y + r * 5])); ink(SAND, 0.5 - r * 0.1, 1.1); } shape([[196, 330], [190, 280, 202, 250], [206, 230, 200, 216]]); ink('90,150,220', 1, 9); shape([[196, 330], [190, 280, 202, 250], [206, 230, 200, 216]]); ink(LAMP, 0.9, 1.2); g.restore(); for (const P of [A, B]) { path(P); ink(SAND, 1, 1.8); } for (let y = 136; y < 270; y += 17) { const f = (P) => { for (let n = 0; n < P.length - 1; n++) if (y >= P[n][1] && y <= P[n + 1][1]) return lerp(P[n][0], P[n + 1][0], (y - P[n][1]) / (P[n + 1][1] - P[n][1])); return P[6][0]; }; seg(L, y + 9, f(A) - 8, y, SAND, 0.18, 1); seg(R, y + 9, f(B) + 8, y, SAND, 0.18, 1); }
      const W = [[-60, 150], [60, 140], [104, 124], [118, 150], [134, 162], [144, 198], [162, 210], [170, 246], [200, 250], [230, 246], [242, 208], [258, 196], [268, 156], [284, 146], [296, 120], [350, 132]], Q = (t) => { const m = cl(t) * 15, i = Math.min(14, Math.floor(m)); return [lerp(W[i][0], W[i + 1][0], m - i), lerp(W[i][1], W[i + 1][1], m - i) - 4]; }; queue(Q, 70, now, { t0: 0, t1: k * 0.88, r: 3.6, wide: 5 }); const [x, y] = Q(k * 0.88 + 0.02); moses(x, y, 1.3);
    },
    peace({ s, now }) {
      // 一条直路穿过田，通到有城门的城；两个使者只走路中间，两边的麦子一棵也没踩
      const k = ramp(s, 0.2, 6.8); J.day(0.45); X.far(124, 0.6); J.ground(126, '#38402f', 0.4); J.tell(200, 142, 0.72, now, { lit: 0.9, open: 0 }); shape([[186, 144], [196, 176, 164, 204], [128, 244, 150, 320], [276, 320], [250, 236, 246, 204], [234, 172, 214, 144]]); g.closePath(); fill('#6a5446'); ink(SAND, 0.8, 1.2); for (const e of [-1, 1]) for (const [x, y, w] of [[92, 160, 100], [118, 186, 104], [150, 224, 120], [236, 172, 110], [276, 206, 130]]) M.wheat(200 + e * x + (e > 0 ? 14 : -8), y + (e > 0 ? 6 : 0), w * 0.76, now); const y = lerp(252, 164, k), z = lerp(1.5, 0.8, k), cx = (v) => 201 + Math.sin((v - 144) * 0.05) * 9; prints((t) => [cx(lerp(260, y + 6, t)), lerp(260, y + 6, t)], 1, LAMP, 1.1 * z, 0.08); one(cx(y) - 8 * z, y, LAMP, 6 * z, 1, now); one(cx(y) + 9 * z, y + 3 * z, LAMP, 6 * z, 1, now); X.words(cx(y), y - 8, 200, 128, now, GOLD, 1, 18, 12); J.chief(200, 92, 7 * ramp(s, 3.6, 5.4) + 0.01, now, ramp(s, 3.6, 5.4));
    },
    refuse({ s, now }) {
      // 两扇木门合上，横木插上；话到门前就散了，两点光站在外面
      const k = ramp(s, 0.6, 3.6), m = ramp(s, 3, 4.6); day(0.2); earth(214, '#352b37', SAND, 0.6); X.box(L - 300, 60, R - L + 600, 156, '#43364a', MUD, 1, 1.6); for (let r = 0; r < 13; r++) for (let q = L + (r % 2) * 15; q < R; q += 30) { const y = 60 + r * 12, u = RND[(r * 41 + Math.round(q + 420)) % 1000]; if (u < 0.5) { seg(q, y + 12, q + 26, y + 12, MUD, 0.35, 0.9); seg(q, y, q, y + 12, MUD, 0.3, 0.9); } } for (const e of [-1, 1]) { X.box(200 + e * 92 - 32, 40, 64, 176, '#4c3c4c', MUD, 1, 1.8); seg(200 + e * 92 - 36, 40, 200 + e * 92 + 36, 40, MUD, 1, 4); } X.box(140, 92, 120, 124, '#0c0f1e', MUD, 1, 1.6); X.box(140, 92, 120, 124, `rgba(255,190,110,${0.7 * (1 - k)})`); for (const e of [-1, 1]) { const w = lerp(14, 59, k); X.box(e < 0 ? 141 : 259 - w, 94, w, 122, '#5c4028', WOOD, 1, 1.5); for (let n = 1; n < 4; n++) seg(e < 0 ? 141 + (w * n) / 4 : 259 - (w * n) / 4, 96, e < 0 ? 141 + (w * n) / 4 : 259 - (w * n) / 4, 214, WOOD, 0.5, 1); for (const y of [120, 188]) seg(e < 0 ? 141 : 259 - w, y, e < 0 ? 141 + w : 259, y, '150,110,74', 1, 4); } X.box(132, 80, 136, 13, '#6a4a2e', WOOD, 1, 1.6); X.box(lerp(-60, 134, m), 150, 132, 9, '#8a6238', '255,214,160', m, 1.4);
      J.chief(292, 26, 10, now); X.words(180, 236, 200, 170, now, GOLD, 1 - m, 14, 12); for (let n = 0; n < 14; n++) { const t = (now * 0.3 + RND[n]) % 1, e = RND[n + 20] - 0.5; ell(200 + e * 60 * (1 + t), 208 + t * 30, 2, 2); fill(`rgba(${GOLD},${m * (1 - t) * 0.9})`); } one(184, 244, LAMP, 8, 1, now); one(214, 250, LAMP, 8, 1, now);
    },
    jahaz({ s, now }) {
      // 平地上两边的人对着冲：红的一片片灭成空圈，地上落下一个金额带
      const k = ramp(s, -1.4, 1.9), m = ramp(s, 1.8, 6.4); J.day(0.25); J.ridge(138, 40, { seed: 6 }); earth(142, '#392d36', SAND, 0.6); for (let n = 0; n < 54; n++) { const x = lerp(-190 - RND[n] * 190, lerp(176, 268, m) - RND[n] * 250, k), y = 164 + RND[n + 60] * 90; if (n % 2) J.spear(x + 6, y + 8, 30, 1, 0.34); light(x, y - Math.abs(Math.sin(now * 6 + n)) * 2, 4.2, LAMP, 1); } for (let n = 0; n < 54; n++) { const x = lerp(590 + RND[n + 120] * 190, 206 + RND[n + 120] * 250, k), y = 164 + RND[n + 180] * 90, a = 1 - ramp(m * 1.25 - RND[n + 120] * 0.5 - RND[n + 240] * 0.2, 0, 0.25); if (a > 0.05) { if (n % 2) J.spear(x - 6, y + 8, 30, a, -0.34); J.foe(x, y, 4.2, a); } if (a < 0.7) gone(x, y, 4.4, 1 - a); } const a = 1 - ramp(m, 0.6, 0.9); if (a > 0.02) J.chief(lerp(600, 330, k), 190, 11, now, a); if (a < 0.6) { gone(330, 190, 9, 1 - a); } M.circlet(352, lerp(178, 204, 1 - a), 1.1, ramp(1 - a, 0.1, 0.5), 0.2); void moon;
    },
    cities({ s, now }) {
      // 一座座城，窗里的灯一盏盏灭；城门开着，里面没有一点光
      const k = ramp(s, 0.6, 6.2), f = (o) => ramp(k, o, o + 0.22); sky(0.85); J.ridge(130, 46, { seed: 9 }); J.ground(132, '#282d3a', 0.4); M.town(60, 158, 0.44, now, f(0.1)); M.town(338, 156, 0.44, now, f(0.25)); M.town(-130, 160, 0.46, now, f(0.4)); M.town(530, 160, 0.46, now, f(0.5)); J.ground(176, '#2c2a38', 0.3); M.town(200, 236, 0.98, now, f(0.6)); for (let n = 0; n < 34; n++) { const x = 20 + RND[n] * 360, y = 240 + RND[n + 40] * 22, a = 1 - ramp(k * 1.2 - RND[n + 80] * 0.7, 0, 0.3); if (Math.abs(x - 200) < 20) continue; if (a > 0.04) J.foe(x, y, 2.6 + (n % 3) * 0.9, a); if (a < 0.6) gone(x, y, 2.6 + (n % 3) * 0.9, (1 - a) * 0.8); }
    },
    spoil({ s, now }) {
      // 黑了的城留在后面；羊、山羊、牛和一筐筐罐子跟着队伍往前走
      const k = ramp(s, 0, 6.8); J.day(0.35); J.ridge(140, 40, { seed: 9 }); earth(144, '#372d38', SAND, 0.5); M.town(70, 164, 0.5, now, 1); const D = lerp(-170, 0, k); for (const [x, y, z] of [[70, 208, 0.7], [118, 200, 0.62], [160, 214, 0.72], [30, 218, 0.72], [-30, 206, 0.66], [204, 204, 0.62], [-90, 216, 0.7], [-150, 206, 0.66]]) J.sheep(x + D, y, z, now * 5 + x, 0); for (const [x, y, z] of [[250, 214, 0.74], [300, 206, 0.7], [-200, 218, 0.7]]) J.goat(x + D, y, z, 1, now, 1); for (const [x, y, z] of [[90, 256, 0.72], [200, 258, 0.76], [-60, 256, 0.72]]) X.ox(x + D, y, z, now * 4 + x); for (const [x, y] of [[286, 250], [318, 256], [350, 248]]) { X.basket(x + D, y, 1.5, x === 318 ? '#e0b050' : '#a07a48'); one(x + D - 4, y - 32, LAMP, 5, 1, now); } for (const [x, y] of [[8, 236], [148, 236], [250, 236]]) one(x + D, y, LAMP, 5.4, 1, now); moses(384 + D * 0.4, 216, 1.5);
    },
    border({ s, now }) {
      // 从高处看河东：南边一道深谷，中间的城一座座变成蓝白色；右边雅博河沿岸立着界石，那边的绿光没有动
      const k = ramp(s, 0.4, 5.6); g.fillStyle = '#463c3a'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = -80 + RND[n + 100] * 360; shape([[x, y], [x + 9, y - 6, x + 20, y]]); ink('236,206,156', 0.25, 1); } { const P = []; for (let y = -400; y <= 340; y += 6) P.push([62 + Math.sin(y * 0.09) * 9, y]); path([...P, [L - 300, 340], [L - 300, -400]]); g.closePath(); fill('#33463e'); path(P); ink('84,150,220', 1, 8); path(P); ink(LAMP, 0.9, 1.1); } const river = (P, w) => { shape(P); ink('60,44,44', 1, w + 8); shape(P); ink('84,150,220', 1, w); shape(P); ink(LAMP, 0.8, 1); }; river([[60, 238], [160, 222, 240, 244], [400, 262, R, 230]], 5); const JB = [[66, 74], [150, 60, 220, 76], [280, 90, 292, 140], [300, 180, R, 190]]; g.beginPath(); g.moveTo(220, 76); g.quadraticCurveTo(280, 90, 292, 140); g.quadraticCurveTo(300, 180, R, 190); g.lineTo(R, -400); g.lineTo(240, -400); g.closePath(); { const w = g.createLinearGradient(230, 0, 330, 0); w.addColorStop(0, 'rgba(120,140,80,0)'); w.addColorStop(1, 'rgba(120,140,80,0.38)'); fill(w); } river(JB, 5); glow(170, 156, 150, 0.5 * k, GOLD);
      [[112, 208, 0.05], [196, 206, 0.15], [270, 212, 0.25], [128, 160, 0.35], [206, 158, 0.45], [252, 178, 0.5], [118, 112, 0.62], [186, 108, 0.75], [238, 122, 0.85]].forEach(([x, y, o]) => { const a = ramp(k, o, o + 0.15); X.box(x - 13, y - 9, 26, 13, '#40364a', SAND, 1, 1.2); for (const e of [-13, 5]) X.box(x + e, y - 14, 8, 18, '#54404c', SAND, 1, 1); light(x, y + 10, 3.6, a > 0.5 ? LAMP : FOE, Math.abs(a - 0.5) * 2); light(x + 10, y + 13, 3.2, a > 0.5 ? LAMP : FOE, Math.abs(a - 0.5) * 2); }); for (const [x, y] of [[330, 60], [376, 116], [330, 118], [470, 90]]) { hamlet(x, y, 0.6, AMMON); } marks((t) => { const u = t, A = [[244, 84], [276, 104], [290, 136], [304, 160], [342, 176], [390, 182], [470, 186], [560, 188]], m = u * 7, i = Math.min(6, Math.floor(m)); return [lerp(A[i][0], A[i + 1][0], m - i) + 6, lerp(A[i][1], A[i + 1][1], m - i) - 4]; }, 13, ramp(s, 3.4, 5), 0.85);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
