// 《民数记》第 7 章故事版的画面：十二位首领献礼。先是六辆车十二头牛，再是十二天、一天一份一样的礼物，慢慢摆满会幕前面。
// 摩西 金加一根杖，亚伦 橙，利未人 淡紫；每位首领是自己支派颜色的光（TRIBES），前面立着自己支派的旗。上帝没有样子，只有光。
// 一份礼物 = 一个银盘、一个银碗（都盛细面）、一个金勺（盛香），放在一块支派颜色的垫布上；牲畜只在第一天全画出来，后面不重复。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { SILVER } from './exodus-26.js';
import { LEVI, TRIBES } from './numbers-1.js';
import { loadProps } from './numbers-4.js';

const RND = (() => { const r = seeded(407); return Array.from({ length: 900 }, () => r()); })();
/** 献礼的先后：犹大 以萨迦 西布伦 流便 西缅 迦得 以法莲 玛拿西 便雅悯 但 亚设 拿弗他利 */
const ORDER = [3, 4, 5, 0, 1, 2, 6, 7, 8, 9, 10, 11];
export const BEATS = [
  ['帐幕支好的那一天', 'anoint', 7.5], ['六辆有篷的车和十二头牛', 'wagons', 8], ['革顺人抬布', 'gersh', 7.5], ['米拉利人抬木板和底座', 'merari', 7.5], ['哥辖人一辆也没有', 'kohath', 7.5],
  ['坛受膏以后', 'line', 7.5], ['头一天来的是犹大支派的拿顺', 'silver', 8], ['还有一个金勺', 'spoon', 7], ['牲畜也牵来了', 'herd', 7.5],
  ['第二天，以萨迦支派的拿坦业', 'd2', 7.5], ['第三天，西布伦', 'd6', 9], ['第七天，以法莲', 'd9', 8.5], ['第十天，但', 'd12', 9], ['十二份礼物一模一样', 'same', 8],
  ['总数是银盘十二个', 'total', 8], ['牲畜的总数', 'allherd', 7.5], ['摩西进会幕要和上帝说话', 'enter', 7], ['从约柜的柜盖上面', 'voice', 8.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, path, seg, sky } = K, C = loadProps(K), { altar, ark, arkPack, banner, bearers, cloths, dark, day, earth, fade, far, frontView, glow, land, levite, moses, near, one, ox, quad, ram, shape, sheep, shrine, sockets, spark, spot, timber, words } = C;
  const priest = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now);
  /** 实心木轮：三块木板拼成 */
  const wheel = (x, y, r, t) => at(x, y, t, () => { ell(0, 0, r, r); fill('#6a4a32'); ink('236,190,140', 1, 1.5); for (const e of [-0.36, 0.36]) seg(e * r, -r * 0.93, e * r, r * 0.93, '46,28,20', 0.9, 1.2); seg(-r * 0.7, r * 0.42, r * 0.7, r * 0.42, '236,190,140', 0.7, 1.6); ell(0, 0, r * 0.2, r * 0.2); fill('#2a1a14'); ink('236,190,140', 1, 1.1); });
  /** 有篷的牛车，车底中间在 (x, y)，往右走。roll 走了多远，walk 牛走路的相位，load 车上装的 */
  const wagon = (x, y, k, roll = 0, walk = 0, { oxen = 2, cover = 1 } = {}) => { for (let n = oxen - 1; n >= 0; n--) ox(x + (92 + n * 9) * k, y - n * 5 * k, 0.86 * k, walk ? walk + n * 1.4 : 0); at(x, y, 0, () => { g.scale(k, k); seg(34, -17, 100, -22, '46,28,20', 1, 5); seg(34, -17, 100, -22, WOOD, 1, 3); path([[-42, -14], [40, -14], [42, -28], [-44, -28]]); g.closePath(); fill('#7a5236'); ink('236,190,140', 1, 1.3); for (let n = 0; n < 6; n++) seg(-36 + n * 15, -27, -35 + n * 15, -15, '46,28,20', 0.7, 1); if (cover > 0) fade(cover, () => { const S = () => { path([[-45, -28], [-42, -58], [-30, -63], [28, -63], [40, -58], [43, -28]]); g.closePath(); }; S(); fill('#5a4a52'); ink('226,206,196', 1, 1.3); for (const e of [-30, -10, 10, 30]) seg(e, -62, e * 1.08, -29, '226,206,196', 0.4, 1); for (let n = 0; n < 12; n++) seg(-41 + n * 7.5, -28, -40 + n * 7.5, -24, '226,206,196', 0.8, 1); }); wheel(-24, -10, 12, roll / 12); wheel(24, -10, 12, roll / 12 + 0.5); }); };
  const goat = (x, y, k, t = 0, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#5c4c56', q = '226,206,196'; [[-13, 0], [-8, 2], [8, 1], [13, 3]].forEach(([e, ph]) => seg(e, -13, e + (t ? Math.sin(t * 1.5 + ph) * 3 : 0), 0, q, 1, 2.6)); shape([[-17, -27], [0, -31, 14, -28], [20, -20, 14, -13], [0, -9, -14, -13], [-20, -20, -17, -27]]); g.closePath(); fill(c); ink(q, 1, 1.3); shape([[-17, -27], [-22, -31, -21, -35]]); ink(q, 1, 1.8); shape([[10, -26], [13, -37, 19, -40], [27, -39, 32, -31], [29, -28, 23, -29], [20, -22, 16, -17]]); g.closePath(); fill(c); ink(q, 1, 1.3); shape([[19, -40], [17, -49, 10, -50]]); ink(GOLD, 1, 2); shape([[17, -37], [10, -37, 9, -33]]); ink(q, 1, 1.8); shape([[27, -29], [26, -22, 24, -21]]); ink(q, 1, 1.6); ell(25, -35, 1.1, 1.1); fill('#1a2442'); });
  // ── 一份礼物的三件 ──
  const heapOf = (x, y, w, h, c, l) => { shape([[x - w, y], [x - w * 0.5, y - h, x, y - h], [x + w * 0.5, y - h, x + w, y], [x, y + h * 0.3, x - w, y]]); g.closePath(); fill(c); ink(l, 0.9, 1); };
  const plate = (x, y, k, full = 1) => { ell(x, y + 2.4 * k, 24 * k, 6.4 * k); fill('#56617c'); ell(x, y, 24 * k, 6.4 * k); fill('#aab6d0'); ink('248,251,255', 1, 1.2); ell(x, y, 19 * k, 4.6 * k); ink(SILVER, 0.8, 0.8); if (full) heapOf(x, y + 0.6 * k, 16 * k * full, 7 * k * full, '#e6d6b0', '255,244,214'); };
  const basin = (x, y, k, full = 1) => { shape([[x - 15 * k, y - 11 * k], [x - 14 * k, y + 1 * k, x, y + 1.6 * k], [x + 14 * k, y + 1 * k, x + 15 * k, y - 11 * k]]); g.closePath(); fill('#8b98b6'); ink('248,251,255', 1, 1.2); ell(x, y - 11 * k, 15 * k, 4 * k); fill('#4a5570'); ink('248,251,255', 1, 1.1); if (full) heapOf(x, y - 10.4 * k, 12 * k * full, 6 * k * full, '#e6d6b0', '255,244,214'); };
  const spoon = (x, y, k, now = 0, full = 1) => { seg(x + 8 * k, y - 1 * k, x + 19 * k, y - 3.6 * k, '80,50,20', 1, 4.4 * k); seg(x + 8 * k, y - 1 * k, x + 19 * k, y - 3.6 * k, GOLD, 1, 2.8 * k); ell(x, y + 1.4 * k, 10.6 * k, 4.8 * k); fill('#5e4218'); ell(x, y, 10.5 * k, 4.6 * k); fill('#a87c34'); ink('255,232,160', 1, 1.2); ell(x, y, 8.6 * k, 3.5 * k); fill('#6e4e20'); if (k > 3) { for (let n = 0; n < 3; n++) seg(x + (11 + n * 2.6) * k, y - (3.4 + n * 0.6) * k, x + (11.4 + n * 2.6) * k, y - (0.4 + n * 0.6) * k, '120,80,30', 1, 1.6); ell(x + 19.6 * k, y - 3.8 * k, 2.2 * k, 1.9 * k); fill('#a87c34'); ink('255,232,160', 1, 1.2); } if (full) { heapOf(x, y, 7 * k * full, 4 * k * full, '#efe6cc', '255,250,230'); } };
  const gift = (x, y, k, i, now, a = 1) => { if (a <= 0.01) return; fade(a, () => { const w = 30 * k, d = 13 * k; quad([[x - w, y - d], [x + w, y - d], [x + w * 1.12, y + d], [x - w * 1.12, y + d]], dark(TRIBES[i].c, 0.4), TRIBES[i].c, 1, 1.1); plate(x - 10 * k, y - 3 * k, 0.74 * k); basin(x + 18 * k, y + 1 * k, 0.8 * k); spoon(x - 4 * k, y + 9 * k, 0.72 * k, now); }); };
  /** 十二份礼物的位置：会幕门口两边各一排，再往前一排，不排成方格 */
  const PLACE = Array.from({ length: 12 }, (_, n) => { const r = n < 6 ? 0 : 1, c = n % 6; return [34 + c * 66 + (RND[n + 60] - 0.5) * 8 + r * 4, 196 + r * 47 + Math.abs(c - 2.5) * (r ? -3 : -4) + (RND[n + 80] - 0.5) * 4]; });
  /** 第 from+1 天到第 to 天：每天太阳走一趟，一位首领带着旗和礼物进来放下。镜头从 c0 推到 c1（[中心 x, 中心 y, 倍数]） */
  const daily = (from, to, T, c0, c1) => ({ s, now }) => { const n = to - from, u = cl(s / T) * n, dn = Math.min(n - 1, Math.floor(u)), t = u - dn, noon = s > T ? 0.55 : Math.sin(cl(t, 0.02, 0.98) * Math.PI), k = ramp(s, 0, T), [cx, cy, z] = c0.map((v, m) => lerp(v, c1[m], k)); sky(0.9 - 0.65 * noon); dawn(0.12 + 0.5 * noon); far(116, 0.7); earth(122, '#2f2639', SAND, 0.55); if (s < T) { g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 516); g.clip(); C.sun(lerp(390, 20, t), 124 - noon * 88, 11, now); g.restore(); } const P = (x, y) => [200 + (x - cx) * z, 196 + (y - cy) * z]; { const [x, y] = P(212, 158); shrine(frontView({ x, y, k: 7.4 * z }), now, { screen: 1 }); } for (let m = 0; m < to; m++) { const q = m < from ? 1 : cl((u - (m - from)) / 0.62), e = ease(q); if (q <= 0) continue; const [x, y] = PLACE[m], i = ORDER[m], side = 1, [X, Y] = P(lerp(x + side * 250, x, e), y); if (q < 1) { banner(X + 38 * z, Y - 2, 46 * z, i, now); } gift(X, Y, 0.92 * z, i, now); if (q < 1 || m === to - 1) light(X + (q < 1 ? 22 : 0) * z, Y - (q < 1 ? 18 : 0) * z - (q >= 1 ? 21 * z : 0), 5.4 * z, TRIBES[i].c, 1); } };
  const herdWalk = (list, s, now) => list.sort((a, b) => a[2] - b[2]).forEach(([f, x, y, k, d]) => { const q = ramp(s, d, d + 3.4), w = q > 0 && q < 1 ? s * 4 + x : 0; f(lerp(x - 330, x, q), y, k, w); });

  return {
    anoint: ({ s, now }) => {
      // 油滴在坛上、滴在帐幕上，一处一处亮起来
      land(108, 0.44); const V = frontView({ x: 116, y: 180, k: 10 }), a = ramp(s, 0.4, 2.8), b = ramp(s, 3.4, 6); glow(...V(20, 5, 5), 150, 0.6 * a, GOLD); shrine(V, now, { screen: 1 }); const A = near({ x: 300, y: 244, k: 17 }); glow(302, 206, 110, 0.7 * b, GOLD); altar(A, 0, 0, now, { poles: 0, fire: 0 }); const drop = (x, y0, y1, q) => { if (q <= 0 || q >= 1) return; for (let n = 0; n < 9; n++) { const t = (now * 0.8 + n / 9) % 1; ell(x + Math.sin(n * 2) * 2, lerp(y0, y1, t * t), 2.2, 3.4); fill('rgba(255,222,120,1)'); } }; drop(V(30, 5, 0)[0], 70, 96, a); drop(302, 128, 188, b); if (s < 3.2) C.oilHorn(V(30, 5, 0)[0], 66, 0.7, 1); else C.oilHorn(302, 124, 0.7, 1); moses(lerp(178, 246, ramp(s, 2.8, 3.8)), lerp(196, 216, ramp(s, 2.8, 3.8)), 2); for (let n = 0; n < 40; n++) { const q = n % 2 ? a : b, x = n % 2 ? V(16 + RND[n] * 14, RND[n + 40] * 10, 10)[0] : 262 + RND[n] * 84, y = n % 2 ? V(16 + RND[n] * 14, RND[n + 40] * 10, 10)[1] : 186 + RND[n + 40] * 40; spark(x, y, 1.6, '255,232,150', q * (0.5 + 0.5 * Math.sin(now * 2 + n))); }
    },
    wagons: ({ s, now }) => {
      // 六辆车一辆接一辆从左边进来，停在帐幕前
      land(112, 0.56); shrine(frontView({ x: 330, y: 150, k: 6.6 }), now, { screen: 1 }); [[218, 172, 0.62], [66, 176, 0.62], [280, 212, 0.78], [96, 216, 0.78], [226, 258, 0.92], [16, 260, 0.92]].forEach(([x, y, k], n) => { const q = ramp(s, n * 0.6, 3.6 + n * 0.6), X = lerp(x - 460, x, q); wagon(X, y, k, X - x, q > 0 && q < 1 ? s * 4 : 0); }); moses(364, 176, 1.7);
    },
    gersh: ({ s, now }) => {
      // 两辆车、四头牛，叠好的布装上去，革顺人跟着
      land(112, 0.5); [[70, 184, 0.95], [150, 246, 1.15]].forEach(([x, y, k], n) => { const q = ramp(s, 0.4 + n * 1.5, 2.4 + n * 1.5), go = ramp(s, 5, 8) * 16 - 14; wagon(x + go, y, k, go, s > 5 ? s * 4 : 0, { cover: ramp(s, 2.6 + n * 1.4, 3.6 + n * 1.4) }); if (s < 3.6 + n * 1.4) cloths(lerp(x - 90, x + go, q), lerp(y + 4, y - 27 * k, q) - Math.sin(q * Math.PI) * 40, 0.86 * k, 4); for (let m = 0; m < 5; m++) levite(x - 60 * k - m * 15 + (m % 2) * 5 + go, y - 4 + (m % 2) * 9, 5.6); }); moses(374, 158, 1.6);
    },
    merari: ({ s, now }) => {
      // 四辆车、八头牛，木板和铜座装上去
      land(108, 0.5); [[20, 158, 0.72], [204, 164, 0.72], [-10, 226, 0.94], [204, 236, 0.94]].forEach(([x, y, k], n) => { const q = ramp(s, 0.2 + n * 0.9, 1.8 + n * 0.9), go = ramp(s, 5, 8) * 34; wagon(x + go, y, k, go, s > 5 ? s * 4 : 0, { cover: ramp(s, 2 + n * 0.9, 3 + n * 0.9) }); if (s < 3 + n * 0.9) { const X = lerp(x - 70, x + go, q), Y = lerp(y + 6, y - 27 * k, q) - Math.sin(q * Math.PI) * 40; n % 2 ? sockets(X, Y, 0.95 * k, 7) : timber(X, Y, 0.8 * k); } for (let m = 0; m < 4; m++) levite(x - 58 * k - m * 13 + go, y - 2 + (m % 2) * 8, 5 * k + 0.6); }); priest(376, 160, 7, now);
    },
    kohath: ({ s, now }) => {
      // 空着的车停在远处；约柜和桌子由利未人抬在肩上走过去
      land(110, 0.42); wagon(24, 148, 0.5); const b = Math.abs(Math.sin(s * 3)) * 1.6, m = lerp(-150, 0, ramp(s, 0, 6.6)); const V = near({ x: 236 + m, y: 206 - b, k: 28 }); glow(236 + m, 186, 90, 0.5, GOLD); arkPack(V, now); bearers(V, 2.6, 0.95, 0.35, 0.27); const W = near({ x: 70 + m, y: 214 - b, k: 22 }); C.tablePack(W, now); bearers(W, 2.1, 0.66, 0.9, 0.3); for (let n = 0; n < 16; n++) levite(-60 + n * 23 + m + RND[n] * 8, 252 + RND[n + 20] * 12 - Math.abs(Math.sin(s * 3 + n)) * 1.4, 4.6);
    },
    line: ({ s, now }) => {
      // 十二面旗、十二点光从左边排成一条弯弯的线走来；第一位走到坛前
      land(112, 0.5); shrine(frontView({ x: 322, y: 154, k: 7 }), now, { screen: 1 }); altar(near({ x: 296, y: 218, k: 11 }), 0, 0, now, { poles: 0, fire: 0.7 }); const q = ramp(s, 0, 4.6), f = ramp(s, 5, 6.8); for (let n = 11; n >= 0; n--) { const u = lerp(-0.7, 0, q) + 1 - n * 0.085 + (n ? 0 : 0.07 * f), x = lerp(-20, 236, u), y = 208 + Math.sin(u * 3.4) * 34 + 12, i = ORDER[n]; banner(x - 8, y - 4, 52, i, now); light(x + 6, y + 4, n ? 5.4 : 5.4 + 2 * f, TRIBES[i].c, 1); }
    },
    silver: ({ s, now }) => {
      // 犹大的旗；银盘放下、银碗放下，细面倒进去堆成小山
      land(120, 0.46); banner(66, 214, 118, 3, now); light(104, 210, 9, TRIBES[3].c, 1); const c = ramp(s, 0, 1); fade(c, () => quad([[118, 206], [372, 206], [392, 264], [104, 264]], dark(TRIBES[3].c, 0.36), TRIBES[3].c, 1, 1.3)); const a = ramp(s, 0.8, 2.2), b = ramp(s, 2.4, 3.8), f = ramp(s, 4, 6.6); if (a > 0) fade(a, () => plate(196, 238 - (1 - a) * 60, 2.5, f)); if (b > 0) fade(b, () => basin(316, 246 - (1 - b) * 60, 2.5, f)); if (f > 0 && f < 1) for (const [x, y] of [[196, 224], [316, 210]]) for (let n = 0; n < 26; n++) { const t = (now * 1.3 + RND[n]) % 1; spark(x + (RND[n + 30] - 0.5) * 24 * t, lerp(y - 74, y, t * t), 1.8, '246,232,196'); }
    },
    spoon: ({ s, now }) => {
      // 金勺推近，香倒进去，香气升起
      land(120, 0.4); const a = ramp(s, 0.2, 1.8), f = ramp(s, 2, 4.4); glow(190, 214, 130, 0.35 + 0.25 * f, GOLD); quad([[70, 196], [330, 196], [352, 262], [52, 262]], dark(TRIBES[3].c, 0.36), TRIBES[3].c, 1, 1.3); fade(a, () => spoon(168, 232 - (1 - a) * 50, 5.2, now, f)); if (f > 0 && f < 1) for (let n = 0; n < 34; n++) { const t = (now * 1.2 + RND[n]) % 1; spark(168 + (RND[n + 40] - 0.5) * 30 * t, lerp(130, 222, t * t), 2, '244,236,206'); } if (s > 4) for (let n = 0; n < 40; n++) { const t = (now * 0.16 + RND[n + 90]) % 1; spark(168 + (RND[n + 130] - 0.5) * 60 + Math.sin(t * 5 + n) * 10 * t, 212 - t * 120, 1.7, '255,240,196', ramp(s, 4, 5.4) * Math.min(1, 5 * t) * (1 - t)); } light(42, 186, 8.4, TRIBES[3].c, 1);
    },
    herd: ({ s, now }) => {
      // 第一天的牲畜，照数画：三头公牛、六只公绵羊、六只公山羊、六只公羊羔
      land(108, 0.54); banner(44, 196, 84, 3, now); light(70, 200, 7.4, TRIBES[3].c, 1); const X = []; for (let n = 0; n < 3; n++) X.push([ox, 150 + n * 82, 170 + (n % 2) * 6, 0.8, 0.1 * n]); for (let n = 0; n < 6; n++) X.push([ram, 116 + n * 48 + RND[n] * 10, 206 + (n % 2) * 8, 0.8, 0.5 + 0.1 * n]); for (let n = 0; n < 6; n++) X.push([goat, 86 + n * 51 + RND[n + 9] * 10, 238 + (n % 2) * 6, 0.82, 1 + 0.1 * n]); for (let n = 0; n < 6; n++) X.push([(x, y, k, w) => sheep(x, y, k, w), 106 + n * 50 + RND[n + 20] * 10, 262 + (n % 2) * 4, 0.6, 1.5 + 0.1 * n]); herdWalk(X, s, now);
    },
    d2: daily(1, 2, 5.6, [80, 200, 2], [90, 200, 1.75]),
    d6: daily(2, 6, 8, [150, 200, 1.4], [204, 200, 1.1]),
    d9: daily(6, 9, 7.4, [170, 226, 1.2], [196, 212, 1.08]),
    d12: daily(9, 12, 7.8, [224, 220, 1.12], [204, 200, 1]),
    same: ({ s, now }) => {
      // 摆满了：十二位首领站在各自的礼物后面，光从第一份依次亮到第十二份，一样亮
      const k = ramp(s, 0, 6.6); land(118, 0.3); { const V = frontView({ x: 212, y: 154, k: 7 }); glow(...V(30, 5, 5), 100, 0.4 + 0.3 * k, GOLD); shrine(V, now, { screen: 1 }); } PLACE.forEach(([x, y], m) => { const i = ORDER[m], q = ramp(s, 0.4 + m * 0.42, 1.6 + m * 0.42); if (q > 0) glow(x, y, 44, 0.75 * q, CORE); gift(x, y, 0.92, i, now, 0.5 + 0.5 * q); light(x, y - 21, 4.6 + q, TRIBES[i].c, 0.5 + 0.5 * q); });
    },
    total: ({ s, now }) => {
      // 十二个银盘摞起来，十二个银碗摞起来，十二个金勺排在垫布上
      land(116, 0.4); const u = s * 2.1; glow(120, 216, 100, 0.3, SILVER); glow(312, 226, 90, 0.35 * ramp(s, 2, 6), GOLD); for (let n = 0; n < 12; n++) { const q = cl(u - n), o = (RND[n] - 0.5) * 5; if (q <= 0) continue; fade(q, () => { plate(92 + o, 246 - n * 5.6 - (1 - q) * 40, 1.6, 0); }); } for (let n = 0; n < 12; n++) { const q = cl(u - n), c = n % 4, r = Math.floor(n / 4), o = (RND[n + 20] - 0.5) * 3; if (q > 0) fade(q, () => basin(196 + (r === 0 ? c * 0 : 0) + (n % 2) * 40 - 20 + o, 256 - Math.floor(n / 2) * 11 - (1 - q) * 40, 1.15, 0)); } quad([[262, 190], [380, 190], [392, 264], [252, 264]], '#4a3a30', STRAW, 1, 1.1); for (let n = 0; n < 12; n++) { const q = cl(u - n); if (q > 0) fade(q, () => spoon(282 + Math.floor(n / 6) * 56 + (RND[n + 40] - 0.5) * 6, 200 + (n % 6) * 11.4 - (1 - q) * 30, 1.05, now, 1)); }
    },
    allherd: ({ s, now }) => {
      // 一大群牛羊从两边走进来，站满会幕前
      land(104, 0.56); shrine(frontView({ x: 212, y: 134, k: 5.4 }), now, { screen: 1 }); const X = []; for (let n = 0; n < 72; n++) { const r = Math.floor(n / 12), y = 158 + r * 20 + RND[n] * 9, k = 0.42 + r * 0.075, x = L + 20 + ((R - L - 40) * ((n % 12) + RND[n + 80] * 0.8)) / 12, f = r < 2 ? ox : [ram, goat, (a, b, c, w) => sheep(a, b, c * 0.8, w)][n % 3]; X.push([f, x, y, k * (r < 2 ? 0.95 : 1.1), (n % 12 > 5 ? 0 : 1.7) + 0.036 * (n % 36)]); } herdWalk(X, s, now);
    },
    enter: ({ s, now }) => {
      // 摩西一个人走进门帘
      const q = ramp(s, 0.2, 4.6), V = frontView({ x: 216, y: 214, k: 13 }), [x, y] = V(30, 5, 1.6); sky(1); dawn(0.12); far(108, 0.6); earth(114, '#271f34', SAND, 0.5); glow(...V(30, 5, 5), 100 + 40 * q, 0.35 + 0.35 * q, CORE); shrine(V, now, { screen: 1 }); C.prints((t) => [lerp(20, x, t), lerp(262, y + 18, t)], q, GOLD, 1, 0.08); const a = 1 - ramp(s, 4.8, 6.2); if (a > 0) fade(a, () => moses(lerp(20, x, q), lerp(250, y, q), 2.2));
    },
    voice: ({ s, now }) => {
      // 帐里很暗；约柜盖子上面、两个金翅膀中间，光亮起来，声音像细小的光粒传到摩西那里
      g.fillStyle = '#120e1a'; g.fillRect(L - 300, -300, R - L + 600, 900); for (let n = -9; n < 17; n++) quad([[n * 52, 176], [n * 52 + 50, 176], [n * 52 + 50, -60], [n * 52, -60]], n % 2 ? '#2e2014' : '#362618', GOLD, 0.22, 1); quad([[L - 60, 176], [R + 60, 176], [R + 60, 420], [L - 60, 420]], '#1d1726', SAND, 0.35, 1.1); const a = ramp(s, 0.4, 3.4), V = near({ x: 156, y: 236, k: 40 }), [x, y] = V(0, 0, 3.1); glow(x, y, 90 + 130 * a, 0.25 + 0.6 * a, CORE); ark(V, 0, 0, now, { shine: 0.3 + 0.7 * a }); glow(x, y, 30 + 20 * a, 0.9 * a, '255,252,238'); const t = ramp(s, 2.4, 6.4); if (t > 0) for (let n = 0; n < 34; n++) { const u = (now * 0.22 + RND[n]) % 1; if (u > t * 1.1) continue; spark(lerp(x + 14, 322, u), lerp(y, 214, u) + (RND[n + 50] - 0.5) * 22 * Math.sin(u * Math.PI), 2, CORE, Math.min(1, 5 * (1 - u))); } glow(330, 218, 70 * t, 0.6 * t, GOLD); moses(330, 218, 2.4);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
