// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 14 章故事版的画面：抽签分地；迦勒说起四十五年前的事，八十五岁了，还是要那座山；希伯仑归了他。
// 光照 joshua-1.js：迦勒 = CALEB 浅橙；以利亚撒 = ELEAZAR 珊瑚橙；约书亚 = 金带天蓝晕；摩西 = 金加杖；亚衲族人 = 大得多的暗红。
// 有几刻是从前的事：探地、众人害怕、摩西起誓，都画在旷野的夜里。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { CALEB } from './judges-1.js';
import { ELEAZAR, FOE, MUD, STONE, TRIBE, WOOD } from './joshua-1.js';
import { roughStones } from './joshua-4.js';
import { landProps } from '../joshua-13.js';

const RND = (() => { const r = seeded(1414); return Array.from({ length: 900 }, () => r()); })();

export const BEATS = [
  { at: '用的办法是抽签', set: 'lots', dur: 7.5, p: {} },
  { at: '约瑟的子孙算成两个', set: 'joseph', dur: 7, p: {} },
  { at: '利未人没有分到地', set: 'pasture', dur: 7.5, p: {} },
  { at: '犹大人来到吉甲找约书亚', set: 'come', dur: 7.5, p: {} },
  { at: '派我去窥探这块地', set: 'spy', dur: 8, p: {} },
  { at: '同去的人回来都说打不过', set: 'melt', dur: 7.5, p: {} },
  { at: '那一天摩西向他起誓', set: 'oath', dur: 8, p: {} },
  { at: '已经四十五年了', set: 'years', dur: 8.5, p: {} },
  { at: '我今天八十五岁了', set: 'strong', dur: 7.5, p: {} },
  { at: '那里住着高大的亚衲族人', set: 'ask', dur: 8, p: {} },
  { at: '约书亚就为迦勒祝福', set: 'bless', dur: 7.5, p: {} },
  { at: '那座山城就成了迦勒一家', set: 'hebron', dur: 8, p: {} },
  { at: '亚巴是亚衲族人里最大', set: 'peace', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 山地的布景：葡萄架。第 15、16 章也用 */
export function hillProps(K) {
  const { g, at, ell, fill, ink } = K;
  const J = landProps(K), { haze, shape } = J;
  const caleb = (x, y, r = 8, now = 0, a = 1) => { haze(x, y, r * 5, r * 4.4, 0.7 * a, CALEB); J.one(x, y, CALEB, r, a, now); };
  /** 一棵葡萄：老藤绕着一根桩子长上去，v 长了几成；stake 可以不画（自己另外画桩子） */
  const vine = (x, y, k, v = 1, now = 0, stake = 1) => at(x, y, 0, () => { g.scale(k, k); if (stake) K.seg(0, 0, 0, -46, WOOD, 1, 2.4); const N = Math.ceil(20 * v), P = []; for (let n = 0; n <= N; n++) { const q = Math.min(v, n / 20); P.push([Math.sin(q * 13) * 4.6, -q * 44]); } if (P.length > 1) { K.path(P); ink('150,110,84', 1, 3); } for (let n = 0; n < 9; n++) { const q = (n + 1) / 10, a = cl((v - q) * 6); if (a <= 0) continue; const e = n % 2 ? 1 : -1, X = e * (9 + (n % 3) * 4), Y = -q * 44 - 3 + Math.sin(now + n) * 0.5; g.save(); g.translate(X, Y); g.scale(a, a); shape([[0, 6], [-8, 5, -7, -1], [-6, -6, -1, -5], [2, -8, 5, -4], [9, -1, 5, 3], [3, 6, 0, 6]]); g.closePath(); fill(n % 3 ? '#4d7a4a' : '#5f8c4c'); ink('186,226,150', 0.9, 0.9); g.restore(); } for (const [X, Y, t] of [[-9, -14, 0.6], [10, -23, 0.75], [-8, -33, 0.88]]) { const a = cl((v - t) * 9); if (a <= 0) continue; for (const [dx, dy] of [[-3, 0], [0, 0.6], [3, 0], [-1.6, 3.4], [1.6, 3.4], [0, 6.6]]) { ell(X + dx, Y + dy, 2.1 * a, 2.1 * a); fill('#7a4a8c'); ink('226,186,244', 0.85, 0.6); } } });
  return { ...J, caleb, vine };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const J = hillProps(K), { T, RED, above, boulder, caleb, camp, cedar, curve, datePalm, day, elder, fade, fire, folk, foe, hamlet, haze, house, joshua, knoll, land, lt, oak, olive, one, out, prints, shape, sheep, slope, smoke, spear, tell, tufts, vine } = J, { gilgal } = roughStones(K, J);
  const giant = (x, y, r, a, now) => one(x, y, FOE, r, a, now);
  return {
    lots({ s, now }) {
      // 帐棚前，祭司、约书亚和一圈族长围着签；一块签石从罐口飞出来，落到哪座山，一座山就亮起那个支派的颜色
      const N = ['judah', 'ephraim', 'manasseh', 'benjamin', 'simeon'], q = cl((s - 0.8) / 1.25, 0, 4.99), n = Math.floor(q), f = q - n; sky(0.7); K.dawn(0.2); T.far(140, 0.6); [[20, 100], [112, 88], [204, 98], [296, 84], [386, 98]].forEach(([x, top], m) => { const v = ramp(s, 1.4 + m * 1.25, 2.1 + m * 1.25), c = TRIBE[N[m]]; knoll(x, top, 78, 190, { terr: 3, c: '#26364a' }); haze(x, 150, 74, 50, 1.2 * v, c); if (v > 0) { const P = []; for (let u = -1; u <= 1.001; u += 0.1) P.push([x + u * 78, 190 - (190 - top) * (0.5 + 0.5 * Math.cos(Math.PI * u))]); path(P); ink(c, v, 2.4); } }); J.ground(188, '#26343c'); haze(200, 240, 120, 44, 0.9); J.lots(200, 252, 1.5, s > 0.8 && s < 7 ? Math.sin(f * Math.PI) : 0); for (let m = 0; m < 6; m++) { const a = -0.15 + m * 0.69; if (m === 1 || m === 4) continue; lt(200 + Math.cos(a) * 118, 244 + Math.sin(a) * 26, 6.4, TRIBE[['asher', 'dan', 'judah', 'naphtali', 'issachar', 'zebulun'][m]], 1); } if (s > 0.8 && s < 7 && f > 0.45) { const u = (f - 0.45) / 0.55, x = lerp(222, [20, 112, 204, 296, 386][n], u), y = lerp(214, 150, u) - Math.sin(u * Math.PI) * 34; haze(x, y, 34, 30, 1, TRIBE[N[n]]); ell(x, y, 6, 4.6); fill(`rgb(${TRIBE[N[n]]})`); ink('255,255,255', 0.8, 0.8); } joshua(140, 256, 9, now); haze(262, 256, 40, 36, 0.8, ELEAZAR); one(262, 256, ELEAZAR, 9, 1, now); for (let m = 0; m < 8; m++) elder(m < 4 ? 78 + m * 24 : 250 + (m - 4) * 24, 222 - (m < 4 ? m : 7 - m) * 3, 4.4);
    },
    joseph({ s, now }) {
      // 一条路走来一群光，到了岔口分成两群，一边粉紫、一边橙，各上一座山
      const t = ramp(s, 0.2, 6), A = '232,190,160'; day(0.4); T.far(134, 0.6); knoll(70, 88, 190, 196, { terr: 4, c: '#3d3450' }); knoll(330, 88, 190, 196, { terr: 4, c: '#4a3c30' }); J.ground(194, '#27353a'); const road = (P) => { const E = [], F = []; for (let q = 0; q <= 1.001; q += 0.05) { const [x, y] = P(q), w = lerp(20, 7, q); E.push([x - w, y]); F.push([x + w, y]); } path([...E, ...F.reverse()]); g.closePath(); fill('#5c5460'); }; const P1 = curve([200, 330], [200, 236], [140, 232], [78, 178]), P2 = curve([200, 330], [200, 236], [260, 232], [322, 178]); road(P1); road(P2); [[TRIBE.manasseh, P1, 74], [TRIBE.ephraim, P2, 326]].forEach(([c, P, hx], e) => { haze(hx, 156, 110, 60, 1.1 * ramp(s, 4, 6), c); for (let n = 0; n < 16; n++) { const q = cl(t * 1.25 - RND[n + e * 16] * 0.25), [x, y] = P(0.22 + q * 0.78), k = ramp(q, 0.3, 0.6), mix = c.split(',').map((v, i) => Math.round(lerp(+A.split(',')[i], +v, k))).join(','); lt(x + (RND[n + 40 + e * 16] - 0.5) * lerp(44, 60, q), y + (RND[n + 80 + e * 16] - 0.5) * 22, 4.6, mix, 1); } }); for (const [x, y, k] of [[20, 216, 0.8], [382, 218, 0.8], [200, 206, 0.6]]) olive(x, y, k, now);
    },
    pasture({ s, now }) {
      // 从高处看一座小城，城墙外一圈青草地，草地外面就是别人的田；牛羊赶到草地上
      const t = ramp(s, 0.4, 3), C = '250,238,216'; day(0.46); J.far(108, 0.5); g.fillStyle = '#33383c'; g.fillRect(L, 114, R - L, 500); seg(L, 114, R, 114, PALE, 0.6, 1); const V = Object.values(TRIBE); for (let r = 0; r < 5; r++) for (let c = -5; c < 6; c++) { const y0 = 120 + r * 34, y1 = y0 + 34, a = (y) => 0.5 + (y - 114) / 190, X = (u, y) => 200 + u * 92 * a(y) + (r % 2) * 20, col = V[(r * 5 + c + 60) % 12]; J.quad([[X(c - 0.5, y0), y0], [X(c + 0.5, y0), y0], [X(c + 0.5, y1), y1], [X(c - 0.5, y1), y1]], `rgba(${col},0.13)`, col, 0.45, 0.9); } ell(200, 208, 158 * t, 74 * t); fill('#37593f'); if (t > 0.9) for (let n = 0; n < 150; n++) { const a = RND[n] * TAU, q = n < 60 ? 0.96 + RND[n + 50] * 0.08 : 0.5 + RND[n + 50] * 0.5, x = 200 + Math.cos(a) * 158 * q, y = 208 + Math.sin(a) * 74 * q; seg(x, y, x - 2, y - 6, '176,226,160', 0.7, 1); seg(x, y, x + 2, y - 5, '176,226,160', 0.7, 1); } tell(200, 222, 0.82, now, { lit: 1, open: 1, windows: ['255,220,150'] }); haze(200, 200, 110, 50, 0.8, C); for (let n = 0; n < 9; n++) lt(160 + n * 10, 236 + (n % 2) * 6, 4, C, 1); [[88, 214, 0.72], [122, 246, 0.8], [284, 252, 0.82], [312, 222, 0.74], [232, 266, 0.8]].forEach(([x, y, k], n) => { const q = ramp(s, 2.4 + n * 0.5, 5 + n * 0.5); fade(ramp(q, 0, 0.1), () => sheep(lerp(200, x, q), lerp(238, y, q), k, q < 1 ? now * 5 : n, q < 1 ? 0 : 0.6)); }); { const q = ramp(s, 3, 6.4); fade(ramp(q, 0, 0.1), () => J.ox(lerp(200, 168, q), lerp(238, 264, q), 0.62, q < 1 ? now * 4 : 0)); }
    },
    come({ s, now }) {
      // 河边立着石头的营地；一群金黄的光走来停下，当中一点浅橙走上前，到约书亚跟前
      const t = ramp(s, 0, 3), c = ramp(s, 2.8, 5.4); day(0.44); gilgal(now, { n: 12, lit: 0.8, jer: 0, tents: 1 }); for (let n = 0; n < 24; n++) { const x = lerp(-150, 40, t) + (RND[n] - 0.5) * 90; lt(x, 246 + RND[n + 40] * 32, 4.6, TRIBE.judah, 1); } joshua(262, 246, 9.4, now); caleb(lerp(lerp(-120, 70, t), 212, c), 258, 9.4, now); if (c > 0.98) J.say(222, 256, 1, now, CALEB, 0.8);
    },
    spy({ s, now }) {
      // 四十五年前：从干旱的旷野往北看，绿的山地；十二点小光一个跟一个翻上山去，浅橙的在里头，走过的山亮了
      const t = ramp(s, 0.4, 7.2); sky(0.8); K.dawn(0.4); T.far(130, 0.5); knoll(330, 72, 260, 214, { terr: 6, c: '#2f5340' }); knoll(150, 112, 170, 214, { terr: 4, c: '#33513c' }); const g0 = g.createLinearGradient(60, 0, 260, 0); g0.addColorStop(0, '#6a4c3a'); g0.addColorStop(1, '#30483c'); g.fillStyle = g0; g.fillRect(L, 204, R - L, 400); seg(L, 204, R, 204, MUD, 0.6, 1); for (const [x, y, k] of [[250, 150, 0.4], [300, 118, 0.36], [390, 124, 0.38], [356, 170, 0.5], [286, 184, 0.5], [420, 186, 0.6]]) olive(x, y, k, now); vine(246, 214, 0.8, 1, now); vine(280, 220, 0.86, 1, now); vine(316, 214, 0.8, 1, now); goatTents(); const P = curve([-30, 268], [130, 262], [190, 170], [334, 86]); prints(P, t, CALEB, 1.1, 0.03); for (let n = 11; n >= 0; n--) { const [x, y] = P(cl(t - n * 0.03 + 0.02, 0.001, 1)); n === 3 ? caleb(x, y, 6.6, now) : n === 6 ? joshua(x, y, 5, now, 1) : folk(x, y, 3.8); } function goatTents() { camp(now, [[-20, 232, 0.6], [52, 236, 0.62]], { lit: 0.6 }); T.staff(22, 274, 1.1); one(6, 270, GOLD, 7, 1, now); }
    },
    melt({ s, now }) {
      // 夜里的营：探子们说着话，一层层的光缩下去、发抖；只有浅橙的那一点和约书亚照旧亮着
      const t = ramp(s, 0.8, 5); sky(1); land(146, 0.6); J.ground(168, '#3a302e'); camp(now, [[20, 190, 0.5], [104, 186, 0.48], [296, 186, 0.48], [384, 190, 0.5], [-70, 194, 0.52], [470, 194, 0.52]], { lit: 1 - t * 0.85 }); for (let n = 0; n < 10; n++) { const x = 152 + n * 10.5; one(x, 206 + (n % 2) * 7, '170,160,190', 4.6, 0.9, now); } for (let r = 0; r < 3; r++) { const q = (now * 0.35 + r / 3) % 1; ell(200, 212, 30 + q * 220, 8 + q * 62); ink('150,140,180', 0.6 * (1 - q) * t, 1.4); } for (let n = 0; n < 110; n++) { const a = RND[n] * TAU, q = 0.35 + RND[n + 120] * 0.65, x = 200 + Math.cos(a) * 270 * q, y = 246 + Math.sin(a) * 34 * q; if (Math.hypot(x - 178, (y - 252) * 1.3) < 34 || Math.hypot(x - 232, (y - 252) * 1.3) < 32 || y < 224) continue; const d = ramp(t, q * 0.7, q * 0.7 + 0.3), j = Math.sin(now * 19 + n) * 1.2 * d; lt(x + j, y + d * 3, lerp(4.4, 2.2, d), d > 0.5 ? '130,140,176' : LAMP, lerp(1, 0.55, d)); } caleb(178, 252, 10, now); joshua(232, 252, 9, now);
    },
    oath({ s, now }) {
      // 摩西的金光照着浅橙的光；他从前留在山坡上的脚印一个个亮起来，亮成一整片，圈住那座山
      const t = ramp(s, 1.6, 7); sky(1); above(70, ramp(s, 0.2, 1.8), now); land(140, 0.6); knoll(310, 76, 230, 226, { terr: 5, c: '#2c4440' }); J.ground(222, '#342e30'); const P = curve([150, 262], [210, 232], [250, 170], [300, 88]), Q = curve([300, 88], [350, 110], [400, 170], [440, 218]), foot = (F, q0, q1) => { for (let n = 0; n < 17; n++) { const u = n / 16, v = ramp(t, lerp(q0, q1, u), lerp(q0, q1, u) + 0.06), [x, y] = F(u), [x2, y2] = F(Math.min(1, u + 0.02)), a = Math.atan2(y2 - y, x2 - x); haze(x, y, 26, 16, v, CALEB); g.save(); g.translate(x, y + (n % 2 ? 3 : -3)); g.rotate(a); ell(0, 0, 4.6, 2.1); fill(`rgba(${CALEB},${0.15 + 0.85 * v})`); g.restore(); } }; haze(310, 170, 200, 90, 0.9 * ramp(t, 0.7, 1), CALEB); foot(P, 0, 0.55); foot(Q, 0.5, 0.92); T.staff(66, 258, 1.6); one(44, 256, GOLD, 10, 1, now); caleb(118, 262, 8.6, now); for (let n = 0; n < 7; n++) { const q = (now * 0.4 + n / 7) % 1; ell(lerp(54, 110, q), 254 - Math.sin(q * Math.PI) * 16, 1.9, 1.9); fill(`rgba(255,232,170,${Math.sin(q * Math.PI)})`); }
    },
    years({ s, now }) {
      // 旷野里一条弯弯长路，每过一年一堆营火灭成灰，数过去四十五堆；浅橙的光从最远处走到近前，不灭
      const q = 45 * ramp(s, 0.2, 7.8); sky(0.9); T.far(124, 0.6); J.ridge(132, 60, { seed: 3.2 }); g.fillStyle = '#4a3830'; g.fillRect(L, 130, R - L, 500); seg(L, 130, R, 130, MUD, 0.7, 1.1); for (let n = 0; n < 34; n++) { const x = L + RND[n + 200] * (R - L), y = 146 + RND[n + 240] ** 1.3 * 140; shape([[x - 30, y + 3], [x - 6, y - 6, x + 34, y + 2]]); ink('240,196,150', 0.3, 1.1); } const P = (u) => { const w = u ** 1.35; return [200 + Math.sin(u * 11.5) * lerp(70, 168, w), lerp(140, 270, w)]; }; for (let n = 0; n < 45; n++) { const u = n / 45, [x, y] = P(u), k = 0.28 + u * 0.62, on = ramp(q, n - 0.6, n) * (1 - ramp(q, n + 0.6, n + 1.6)), past = ramp(q, n + 0.6, n + 1.6); if (q < n - 0.6) continue; ell(x, y + 1, 9 * k, 3.4 * k); fill(past > 0.5 ? '#8a8088' : '#2a2024'); ink('214,196,190', 0.7, 0.8); for (let m = 0; m < 4; m++) seg(x - 7 * k + m * 4 * k, y + 1.4 * k, x + 5 * k - m * 3 * k, y - 2.4 * k, '86,64,60', 1, 1.6 * k); if (on > 0.02) fire(x, y, k * 1.1 * on, now + n, on); } const [x, y] = P(cl(q / 45)); caleb(x + 14, y + 5, lerp(4, 10, cl(q / 45)), now);
    },
    strong({ s, now }) {
      // 陡坡上，年轻的光落在半路，浅橙的光扛着矛走在最前头，一步没慢，先到了坡顶
      const t = ramp(s, 0.2, 5.8); day(0.5); K.clouds(0.4); land(150, 0.6); const H = slope(20, 268, 330, 120, '#2f4448'); for (let n = 0; n < 9; n++) boulder(60 + n * 34, H(60 + n * 34) + 16 + (n % 3) * 20, 0.4 + RND[n] * 0.24, n); for (let n = 0; n < 13; n++) { const x = lerp(-40, 224, t * (0.62 + RND[n + 20] * 0.32)) - n * 5; folk(x, H(x) - 6, 4.6, 1); if (n % 3 === 0) spear(x + 5, H(x), 28, 1, 0.12, PALE); } const x = lerp(-10, 334, t), y = H(x) - 11 - Math.abs(Math.sin(t * 24)) * 3 * (t < 1 ? 1 : 0); spear(x + 10, H(x) + 1, 54, 1, 0.16, '255,226,190'); caleb(x, y, 11, now);
    },
    ask({ s, now }) {
      // 迦勒站在山脚，一串光从他那里飘上高山；山上是高墙大城和几点很大的暗红光
      const t = ramp(s, 1, 5); sky(0.8); haze(290, 90, 190, 80, 0.9, FOE); land(146, 0.6); knoll(290, 74, 230, 226, { terr: 0, c: '#33303e', line: MUD }); J.ground(224, '#24303a'); tell(290, 110, 0.82, now, { lit: 1, ...RED }); tell(194, 178, 0.5, now, { lit: 1, ...RED }); tell(384, 172, 0.54, now, { lit: 1, ...RED }); [[238, 132, 13], [292, 134, 16], [344, 134, 13]].forEach(([x, y, r]) => giant(x, y, r, 1, now)); { const P = curve([72, 248], [120, 236], [150, 170], [278, 152]); for (let n = 0; n < 26; n++) { const u = (n / 26 + now * 0.05) % 1, v = ramp(t, u * 0.8, u * 0.8 + 0.2), [x, y] = P(u); haze(x, y, 16, 12, 0.7 * v, CALEB); ell(x, y, 2.3, 2.3); fill(`rgba(255,226,190,${v * (1 - u * 0.5)})`); } } caleb(60, 250, 11, now); joshua(-6, 262, 8, now); for (let n = 0; n < 10; n++) lt(18 + n * 9, 278 + (n % 2) * 5, 3.8, TRIBE.judah);
    },
    bless({ s, now }) {
      // 两点老朋友的光靠近，约书亚的金光一圈圈盖到迦勒身上，迦勒越来越亮
      const t = ramp(s, 0.4, 2.8), b = ramp(s, 2.4, 6); day(0.5); above(200, b, now); land(146, 0.6); for (const [x, y, k] of [[40, 214, 1], [364, 214, 1]]) datePalm(x, y, k, now); J.ground(206, '#27363a'); camp(now, [[100, 214, 0.5], [300, 214, 0.5]], { lit: 1 }); const x1 = lerp(330, 232, t), x0 = lerp(80, 170, t); for (let r = 0; r < 4; r++) { const q = (now * 0.3 + r / 4) % 1; g.beginPath(); g.ellipse(x0, 246, 14 + q * 96, 10 + q * 40, 0, -0.9, 0.9); ink(GOLD, b * (1 - q), 1.8); } haze(x1, 246, 110, 60, 1.3 * b); joshua(x0, 246, 11, now); caleb(x1, 246, lerp(9, 13, b), now); for (let n = 0; n < 24; n++) lt(60 + n * 12.4, 276 + (n % 2) * 6, 4, n % 3 ? TRIBE.judah : LAMP);
    },
    hebron({ s, now }) {
      // 山城归了迦勒：红光没有了，窗里换成暖黄；一家大小的光从近处走到远处，坡上的葡萄一排排长起来
      const t = ramp(s, 0.2, 6.6); day(0.5); K.clouds(0.3); land(146, 0.6); knoll(220, 88, 300, 240, { terr: 0, c: '#33504a' }); tell(220, 118, 0.9, now, { lit: ramp(s, 0.2, 2.4), open: 1, windows: ['255,214,140'] }); haze(220, 100, 190, 70, ramp(s, 0.4, 3), CALEB); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const x = 0 + n * 52 + (r % 2) * 26, y = 174 + r * 42; if (Math.abs(x - 196) < 24 + r * 6) continue; vine(x, y + 8, 0.6 + r * 0.24, ramp(t, r * 0.12 + RND[n + r * 9] * 0.3, 0.6 + r * 0.12 + RND[n + r * 9] * 0.3), now); } const P = curve([190, 330], [214, 250], [176, 190], [218, 126]); prints(P, 1, LAMP, 1.2, 0.04); caleb(...P(0.55), 9, now); for (let n = 0; n < 12; n++) { const [x, y] = P(cl(lerp(0.1, 0.94, (n + 0.5) / 12))); if (Math.abs((n + 0.5) / 12 - 0.53) < 0.09) continue; lt(x + (n % 2 ? 11 : -11), y, 3 + (1 - n / 12) * 2.4, n % 3 ? CALEB : LAMP, ramp(s, 1 + n * 0.3, 2 + n * 0.3)); }
    },
    peace({ s, now }) {
      // 从前最大的那一点红光早灭成一个大圈，留在远山上淡下去；插在地里的矛缠上了葡萄藤，天亮了
      const t = ramp(s, 0.4, 7.4); sky(1 - t * 0.7); K.dawn(0.15 + 0.75 * t); T.far(150, 0.6); knoll(330, 96, 200, 200, { terr: 4 }); knoll(40, 116, 180, 200, { terr: 4, c: '#273c50' }); out(330, 82, 24, FOE, 0.9 * (1 - ramp(t, 0.1, 0.7))); J.ground(196, '#2c4038'); hamlet(300, 176, 1, now, 1, CALEB); hamlet(356, 168, 0.9, now, 1, CALEB); hamlet(40, 180, 1, now, 1, TRIBE.judah); tufts(204, 60, now, 80, '160,216,160'); [[40, 272, 1.5], [116, 280, 1.62], [290, 280, 1.62], [366, 272, 1.5], [-40, 280, 1.6], [446, 280, 1.6]].forEach(([x, y, k], n) => { spear(x, y, 68 * k, 1, (n % 2 ? 1 : -1) * 0.03, PALE); vine(x, y, k, ramp(t, 0.05 + n * 0.05, 0.75 + n * 0.05), now, 0); }); caleb(202, 262, 10, now); sheep(160, 222, 0.76, 1, 0.6); sheep(244, 226, 0.76, 2, 0.6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
