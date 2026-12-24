// 《撒母耳记上》第 8 章故事版的画面：百姓要求立王。
// 光：撒母耳 暖白（老了，带一根杖），他两个儿子 赭黄，长老与百姓 蓝白，女儿们 淡粉，上帝 只有从上面来的金光。
// 还没有王：要来的王是一个空圈加一顶小冠；撒母耳说「王会怎样待你们」的几刻，王画成紫光加冠，他的官员和臣仆是小的紫光。
// 战车是当时近东的样子：两轮、六根辐条、两匹马。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { HANNAH, SAMUEL } from './1samuel-1.js';
import { BRICK, CLAY, STONE, WOOD } from './1samuel-5.js';
import { hill } from './1samuel-7.js';

const SON = '222,184,112', KING = '190,166,232', GIRL = HANNAH;
const RND = (() => { const r = seeded(1808); return Array.from({ length: 500 }, () => r()); })();

export const BEATS = [
  { at: '做以色列的士师', set: 'judges', dur: 6.5, p: {} },
  { at: '他们在别是巴', set: 'south', dur: 6.5, p: {} },
  { at: '歪曲了公正', set: 'bribe', dur: 7, p: {} },
  { at: '来到拉玛', set: 'elders', dur: 6.5, p: {} },
  { at: '现在，请为我们立一个王', set: 'nations', dur: 7.5, p: {} },
  { at: '这话撒母耳觉得不好', set: 'pray', dur: 6.5, p: {} },
  { at: '不要我做他们的王', set: 'reject', dur: 7, p: {} },
  { at: '他们离弃我，去事奉别的神', set: 'since', dur: 7.5, p: {} },
  { at: '郑重地警告他们', set: 'warn', dur: 6.5, p: {} },
  { at: '让他们在他的战车前面跑', set: 'chariot', dur: 7, p: {} },
  { at: '有的替他耕田', set: 'work', dur: 7, p: {} },
  { at: '做调制香膏的', set: 'girls', dur: 7, p: {} },
  { at: '最好的田地、葡萄园、橄榄园', set: 'fields', dur: 7, p: {} },
  { at: '给他的官员和臣仆', set: 'tenth', dur: 7, p: {} },
  { at: '让他们为他做工', set: 'build', dur: 7, p: {} },
  { at: '你们自己也要成为他的奴仆', set: 'slaves', dur: 7, p: {} },
  { at: '那一天耶和华却不回答你们', set: 'silent', dur: 7, p: {} },
  { at: '百姓却不肯听', set: 'no', dur: 6, p: {} },
  { at: '出来在我们前面，为我们打仗', set: 'lead', dur: 7, p: {} },
  { at: '把百姓的话说给耶和华听', set: 'relay', dur: 6.5, p: {} },
  { at: '为他们立一个王', set: 'grant', dur: 6.5, p: {} },
  { at: '各人回自己的城去吧', set: 'home', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, ell, fill, g, horse, ink, jar, palm, ring, seg, sky, spokes } = K;
  const H = hill(K), { motes, above, bowl, box, crown, curve, day, fade, fire, haze, house, idol, lamp, land, loaf, mat, olive, one, ox, prints, quad, rings, road, room, sack, samuel, say, seat, shape, sheaf, sheep, sickle, spear, stoneAltar, town, tufts, village, wheat } = H;
  const folk = (x, y, r = 5, a = 1, now = 0) => one(x, y, LAMP, r, a, now);
  const aid = (x, y, now, r = 5, a = 1) => { one(x, y, KING, r, a, now); };
  const king = (x, y, r, now, a = 1) => { haze(x, y, r * 8, r * 7, 0.5 * a, KING); one(x, y, KING, r, a, now); crown(x, y - r * 1.05, r / 9, a); };
  /** 还没有的王：一个空圈，上面一顶冠 */
  const noKing = (x, y, r, now, a = 1) => { ring(x, y, r + Math.sin(now * 1.5) * 0.5, KING, 0.95 * a, 1.7); ring(x, y, r * 1.5, KING, 0.3 * a, 1); crown(x, y - r * 1.05, r / 9, a); };
  /** 老了的撒母耳：带一根杖 */
  const oldSam = (x, y, now, r = 9, a = 1) => { fade(a, () => { shape([[x + r * 1.9, y + r * 2.1], [x + r * 2.1, y - r * 0.4, x + r * 1.7, y - r * 2]]); ink(WOOD, 1, 2.6); seg(x + r * 1.3, y - r * 1.9, x + r * 2.2, y - r * 2.1, WOOD, 1, 2.6); }); samuel(x, y, now, r, a); };
  const elder = (x, y, r, now, a = 1) => { fade(a, () => { shape([[x + r * 1.7, y + r * 2], [x + r * 1.9, y, x + r * 1.6, y - r * 1.8]]); ink(WOOD, 1, 1.9); }); folk(x, y, r, a, now); };
  /** 王的宫：石头砌的大屋子，平顶，门前几级台阶。底边中间在 (x, y) */
  const palace = (x, y, k, now, built = 1, lit = 0.9) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 150, 90, 0.5 * lit, KING); const B = [[-54, -30, 66, 48], [54, -30, 66, 44], [0, -30, 62, 58]]; for (const [q, b, w, h] of B) { const hh = h * built; if (hh < 2) continue; box(q - w / 2, b - hh, w, hh, '#3a3a5e', STONE, 1, 1.4); for (let v = 9, m = 0; v < hh; v += 9, m++) { seg(q - w / 2, b - v, q + w / 2, b - v, STONE, 0.25, 0.7); for (let e = -w / 2 + (m % 2) * 9 + 6; e < w / 2; e += 18) seg(q + e, b - v, q + e, b - v + 9, STONE, 0.18, 0.6); } if (built > 0.95) { seg(q - w / 2 - 4, b - hh, q + w / 2 + 4, b - hh, STONE, 1, 3); for (const e of [-w * 0.25, w * 0.25]) box(q + e - 3, b - hh + 13, 6, 9, `rgba(255,206,122,${lit})`); } } box(-92, -30, 184, 24, '#46466c', STONE, 1, 1.4); for (const d of [0, 1, 2]) box(-24 - d * 6, -30 + d * 10, 48 + d * 12, 10, '#59598a', STONE, 1, 1); if (built > 0.95) { box(-13, -64, 26, 34, `rgba(255,214,140,${lit})`, WOOD, 1, 2); box(-18, -70, 36, 7, '#7a5a34', WOOD, 1, 1.2); } });
  /** 葡萄：几根木桩架着藤，挂几串 */
  const vine = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 1, -26, WOOD, 1, 2.6); shape([[1, -24], [-14, -34, -26, -26]]); ink('150,120,90', 1, 1.8); shape([[1, -24], [14, -34, 26, -26]]); ink('150,120,90', 1, 1.8); for (const [a, b] of [[-20, -30], [-10, -33], [2, -31], [12, -33], [22, -29]]) { ell(a, b + Math.sin(now + a) * 0.6, 6, 4.6, a); fill('#2c4a4a'); ink('168,206,178', 0.9, 0.9); } for (const a of [-15, 0, 16]) for (const [p, q] of [[-2.4, 0], [2.4, 0], [0, 0], [-1.2, 4], [1.2, 4], [0, 7.6]]) { ell(a + p, -23 + q, 2, 2); fill('rgba(176,120,200,1)'); } });
  return {
    judges({ now, s }) {
      const t = ramp(s, 1, 3.6), k = ramp(s, 3.6, 5.4); day(0.4); land(160); house(200, 196, 1.15, now, { stair: 1 }); for (const e of [-1, 1]) { seat(200 + e * 96, 262, 1); const x = lerp(200 + e * 26, 200 + e * 96, t), y = lerp(236, 219, t) - Math.sin(Math.PI * t) * 10; one(x, y, SON, 8.5, 1, now); rings(x, y, k, GOLD, 1, 14, now); say(200, 222, e > 0 ? 0 : Math.PI, now, SAMUEL, 0.8 * t, 40, 16, 0.35); } oldSam(200, 222, now, 10); for (const [x, y] of [[22, 214], [44, 226], [18, 240], [382, 214], [360, 226], [384, 240]]) folk(x, y, 5.6, 1, now);
    },
    south({ now, s }) {
      day(0.6); land(120, 1.2); g.fillStyle = '#3a3140'; g.fillRect(L, 156, R - L, 500); village(368, 132, 0.28, 0.9, now, 3); const P = curve([356, 138], [300, 170], [190, 170], [110, 226]); road((q) => P(1 - q), 30, 7); village(74, 214, 0.5, 0.7, now, 7); palm(166, 214, 40, 0.8); palm(182, 220, 30, 0.7); for (let n = 0; n < 26; n++) { const x = L + RND[n] * (R - L), y = 186 + RND[n + 40] * 76; ell(x, y, 6 + RND[n] * 6, 2.6); fill('rgba(110,96,96,0.8)'); } // 南边的旱地
      { ell(256, 244, 30, 9); fill('#0c1122'); ink(STONE, 1, 1.4); for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU; ell(256 + Math.cos(a) * 30, 244 + Math.sin(a) * 9, 7, 4.6); fill('#59607c'); ink(STONE, 1, 1); } } const t = ramp(s, 0.2, 5.6); prints(P, t * 0.96, SON, 1, 0.05); for (const n of [0, 1]) { const [x, y] = P(cl(t - n * 0.1)); one(x, y - 5 + n * 3, SON, lerp(4, 8, cl(t - n * 0.1)), 1, now); }
    },
    bribe({ now, s }) {
      const t = ramp(s, 1.4, 3), a = lerp(0, 0.26, t) + Math.sin(now * 1.3) * 0.01; sky(0.7); land(214); for (const x of [40, 360]) { seat(x, 258, 1); one(x, 216, SON, 9, 1, now); } seg(200, 30, 200, 66, GOLD, 1, 2.2); at(200, 66, a, () => { g.beginPath(); g.roundRect(-104, -4, 208, 8, 4); fill('#7a5a34'); ink(GOLD, 1, 1.4); ell(0, 0, 6, 6); fill('#b48a3c'); });
      for (const e of [-1, 1]) { const x = 200 + e * 100 * Math.cos(a), y = 66 + e * 100 * Math.sin(a); for (const d of [-32, 0, 32]) seg(x, y, x + d, y + 84, '240,214,160', 0.8, 1); shape([[x - 38, y + 84], [x - 26, y + 102, x, y + 102], [x + 26, y + 102, x + 38, y + 84]]); g.closePath(); fill('#8a5c30'); ink('232,172,104', 1, 1.5); folk(x - (e > 0 ? 14 : 0), y + 73, 9, 1, now); if (e > 0 && s > 0.5) { const q = ramp(s, 0.5, 1.6), yy = lerp(20, y + 84, q); at(x + 14, yy, 0, () => { shape([[-10, 0], [-15, -12, -5, -18], [-7, -24], [7, -24], [5, -18], [15, -12, 10, 0]]); g.closePath(); fill('#7a5a44'); ink('244,214,170', 1, 1.3); seg(-6, -18, 6, -18, GOLD, 1, 1.8); }); } } // 一边放上一袋银子，秤就歪了
      for (const e of [-1, 1]) for (const n of [0, 1]) { const q = ramp(s, 3 + n * 0.6 + (e > 0 ? 0.3 : 0), 4.2 + n * 0.6 + (e > 0 ? 0.3 : 0)), x = lerp(200, 200 + e * (112 - n * 24), q), y = lerp(200, 262, q) - Math.sin(Math.PI * q) * 40; fade(q * 4, () => at(x, y, 0, () => { g.scale(0.8, 0.8); shape([[-10, 0], [-15, -12, -5, -18], [-7, -24], [7, -24], [5, -18], [15, -12, 10, 0]]); g.closePath(); fill('#7a5a44'); ink('244,214,170', 1, 1.3); seg(-6, -18, 6, -18, GOLD, 1, 1.8); })); } // 收下的银子袋，堆到椅子脚边
    },
    elders({ now, s }) {
      day(0.45); land(160); village(330, 170, 0.5, 0.7, now, 3); house(296, 224, 1, now, { stair: 1 }); oldSam(286, 238, now, 9.5); const t = ramp(s, 0, 5.2); road((q) => [lerp(-60, 260, q), lerp(262, 246, q)], 44, 34); olive(30, 200, 0.8, now); olive(110, 190, 0.6, now); for (let n = 0; n < 14; n++) { const c = n % 5, w = Math.floor(n / 5), x = lerp(-180, 0, t) + 86 + c * 32 + w * 9 - (n > 9 ? 8 : 0), y = 218 + w * 16 + RND[n] * 6; elder(x, y, 6.4, now); for (const d of [-9, -17]) { ell(x + d, y + 12, 2, 1.2); fill(`rgba(${LAMP},0.55)`); } }
    },
    nations({ now, s }) {
      const t = ramp(s, 1.2, 4); day(0.3); land(150); [[34, 144, 0], [120, 128, 1], [280, 128, 2], [366, 144, 4]].forEach(([x, y, n]) => { town(x, y, 0.27, now, { seed: n * 4 }); fade(ramp(s, 0.8 + n * 0.4, 2 + n * 0.4), () => king(x, y - 42, 8, now)); }); // 四周的国家，城上都有王
      noKing(200, 150, 12, now, ramp(s, 3.6, 5)); oldSam(318, 222, now, 9.5); for (let n = 0; n < 15; n++) { const x = 60 + (n % 5) * 40 + (Math.floor(n / 5) % 2) * 16 + RND[n] * 10, y = 206 + Math.floor(n / 5) * 20 + RND[n + 20] * 5; elder(x, y, 6.2, now); if (n % 5 === 2) say(x, y, -0.6, now + n, LAMP, 1 - t * 0.3, 44, 12, 0.4); }
    },
    pray({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.4, 5); day(0.2); land(170); stoneAltar(112, 244, 1, now, { fire: 0.8, smoke: 0.7 }); above(214, 0.2 + 0.7 * k, now); const x = lerp(290, 214, t); prints((q) => [lerp(330, x + 6, q), 262], 1, SAMUEL, 1, 0.12); oldSam(x, 236, now, 10, 0.75 + 0.25 * k); for (let n = 0; n < 13; n++) { const u = (now * 0.12 + n / 13) % 1; if (u > k) continue; ell(214 + Math.sin(u * 8 + n) * 5, lerp(216, 26, u), 2.2, 2.2); fill(`rgba(${SAMUEL},${0.95 * Math.sin(Math.PI * u)})`); } for (let n = 0; n < 7; n++) elder(330 + (n % 4) * 20, 206 + Math.floor(n / 4) * 14, 4.8, now, 0.75);
    },
    reject({ now, s }) {
      const t = ramp(s, 1.4, 5); sky(0.7); land(180); haze(92, 70, 210, 170, 1.2); motes(92, 0, 50, 170, 0.5, Math.PI - 0.5, now, 1, { n: 34 }); samuel(92, 206, now, 9.5); noKing(326, 150, 15, now); for (let n = 0; n < 22; n++) { const q = cl(t * 1.3 - RND[n] * 0.3), x0 = 40 + (n % 6) * 26 + RND[n] * 10, y0 = 222 + Math.floor(n / 6) * 12 + RND[n + 30] * 4, x = lerp(x0, 262 + (n % 6) * 24 + RND[n + 60] * 8, q); folk(x, y0, 5.6, 1, now); if (q > 0.1) for (const d of [10, 18, 26]) { ell(x - d, y0 + 7, 1.9, 1.1); fill(`rgba(${LAMP},0.6)`); } }
    },
    since({ now, s }) {
      const t = ramp(s, 0.2, 6.6); day(0.35); land(140, 1); // 左边是埃及的门楼，路从那里一直通到今天
      for (const e of [-1, 1]) { quad([[34 + e * 9, 176], [34 + e * 9, 112], [34 + e * 34, 112], [34 + e * 41, 176]], '#5a4a44', '240,206,150', 1, 1.4); seg(34 + e * 7, 111, 34 + e * 37, 111, '240,206,150', 1, 3.4); } box(25, 128, 18, 48, 'rgba(255,206,122,0.8)'); const P = curve([34, 180], [90, 250], [210, 196], [372, 246]); road(P, 16, 34); const [lx, ly] = P(Math.min(1, t + 0.16)); haze(lx, ly - 40, 120, 90, 1.2); motes(lx, ly - 78, 10, 60, 0.4, Math.PI - 0.4, now, 1, { n: 20, flow: 0.1 }); const I = [[128, 168, 0, 0.3], [214, 164, 1, 0.52], [286, 168, 2, 0.72]]; I.forEach(([x, y, q]) => idol(x, y + 8, 0.95, q));
      for (let n = 0; n < 21; n++) { const [ix, iy, , q0] = I[n % 3], off = n % 7 < 5, q = cl(t - (n % 7) * 0.02), [x, y] = P(Math.min(q, off ? q0 : 1)), k = off ? ramp(t, q0, q0 + 0.16) : 0; folk(lerp(x, ix + ((n % 7) - 2) * 9, k), lerp(y - 4 + (n % 3) * 5, iy + 16 + (n % 2) * 6, k), 4.8, 1, now); }
    },
    warn({ now, s }) {
      const t = ramp(s, 1, 4.6); day(0.3); land(166); above(110, 0.5, now); oldSam(110, 214, now, 11); say(110, 214, -0.05, now, SAMUEL, 1, 74, 18, 0.45); quad([[262 - 30 * t, 186], [338 + 30 * t, 186], [338 + 70 * t, 290], [262 - 110 * t, 290]], `rgba(8,10,24,${0.6 * t})`); noKing(300, lerp(150, 116, t), lerp(8, 21, t), now); for (let n = 0; n < 15; n++) folk(206 + (n % 5) * 38 + RND[n] * 14, 214 + Math.floor(n / 5) * 18 + RND[n + 20] * 5, 6, 1 - 0.4 * t, now); // 要来的王越来越大，影子落在百姓身上
    },
    chariot({ now, s }) {
      const go = Math.min(s, 7) * 60; day(0.4); land(140, 1); road((q) => [lerp(L, R, q), 246], 46, 46); for (let n = 0; n < 8; n++) { const x = (((n * 150 - go * 0.6) % 1200) + 1200) % 1200 - 400; olive(x, 186, 0.55, now); } const b = Math.sin(now * 14) * 0.8; seg(76, 222, 172, 206, '206,160,104', 1, 3.6); horse(152, 242, 1, now * 9 + 1); horse(168, 252, 1.06, now * 9); shape([[34, 226 + b], [32, 196 + b, 40, 186 + b], [66, 182 + b, 84, 190 + b], [90, 210 + b, 88, 226 + b]]); g.closePath(); fill('#4a3a5a'); ink('224,204,255', 1, 1.8); seg(38, 206 + b, 88, 206 + b, GOLD, 0.9, 1.4); spokes(60, 232, 20, go / 20, GOLD, 1); king(60, 172 + b, 11, now); seg(74, 188, 178, 204, '226,104,80', 0.9, 1.2); // 前面跑着的，都是百姓的儿子
      for (let n = 0; n < 9; n++) { const x = 254 + (n % 5) * 30 + Math.sin(now * 3 + n) * 3 + (n > 4 ? 14 : 0), y = 222 + Math.floor(n / 5) * 24 - Math.abs(Math.sin(now * 7 + n)) * 4; folk(x, y, 6, 1, now); for (const d of [9, 17, 25]) { ell(x - d, y + 10, 2, 1.1); fill(`rgba(${LAMP},0.6)`); } }
    },
    work({ now, s }) {
      day(0.5); land(110, 1); palace(200, 134, 0.42, now); king(200, 96, 6, now); g.fillStyle = '#2f2a3c'; g.fillRect(L, 146, R - L, 500); const go = Math.min(s, 7) * 13; for (let n = 0; n < 5; n++) seg(L, 160 + n * 9, R, 160 + n * 9, '170,130,100', 0.5, 1.3); ox(112 + go, 190, 0.7, now * 4); { const x = 62 + go; seg(x, 188, x + 74, 168, '206,160,104', 1, 3); shape([[x - 12, 168], [x - 2, 186, x + 8, 196]]); ink('206,160,104', 1, 3.4); folk(x - 16, 178, 6.6, 1, now); for (let n = 1; n < 9; n++) { ell(x - n * 16, 197, 7, 2.6); fill('rgba(120,86,70,0.95)'); } } // 耕田
      wheat(238, 26, now, { n: 110, x0: L, x1: 190, cut: (x) => x > 60 && x < 130 }); for (const x of [58, 98, 136]) { folk(x, 236, 6.2, 1, now); sickle(x + 10, 242, 1, Math.sin(now * 4 + x) * 0.6); } sheaf(80, 260, 0.8); sheaf(112, 262, 0.8);
      fire(268, 244, 0.7, now); g.beginPath(); g.roundRect(286, 236, 30, 16, 5); fill('#59607c'); ink(STONE, 1, 1.3); at(301, 233, -0.05, () => { seg(-20, 0, 16, 0, '255,190,120', 1, 3.6); }); folk(330, 224, 6.6, 1, now); { const a = -0.5 + Math.abs(Math.sin(now * 4)) * 0.7; at(324, 226, -a - 0.7, () => { seg(0, 0, -22, 0, WOOD, 1, 2.6); ell(-24, 0, 4.6, 7); fill('#7a7484'); ink(STONE, 1, 1.2); }); } for (let n = 0; n < 4; n++) spear(352 + n * 12, 262, 40, 0.04 * n); { ring(376, 218, 13, GOLD, 1, 2); for (let n = 0; n < 6; n++) seg(376, 218, 376 + Math.cos(n * 1.047) * 12, 218 + Math.sin(n * 1.047) * 12, GOLD, 1, 1.4); } // 打兵器，修战车的轮子
    },
    girls({ now, s }) {
      const t = ramp(s, 0.3, 3.4); room(now, { FY: 178, door: 200, open: 0.8 }); [[70, 0], [200, 1], [330, 2]].forEach(([x, n]) => { const X = lerp(200, x + (n === 2 ? -40 : n ? -44 : 40), t), Y = lerp(176, 226, t); one(X, Y, GIRL, 8.5, 1, now); prints((q) => [lerp(200, X, q), lerp(186, Y + 14, q)], t, GIRL, 1, 0.16); });
      jar(48, 254, 34); jar(76, 260, 24); bowl(66, 236, 0.9, 0); ell(66, 229, 10, 2.8); fill('rgba(210,170,230,0.95)'); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; ell(56 + n * 6 + Math.sin(q * 6 + n) * 4, lerp(222, 140, q), 2, 2); fill(`rgba(224,190,240,${0.9 * Math.sin(Math.PI * q)})`); } // 香膏
      fire(204, 262, 0.62, now); shape([[176, 226], [168, 248, 186, 256], [222, 256], [240, 248, 232, 226]]); g.closePath(); fill('#4e3528'); ink('240,196,140', 1, 1.6); ell(204, 226, 28, 6); fill('#8a5a44'); ink('255,222,170', 1, 1.4); for (let n = 0; n < 5; n++) { const q = (now * 0.3 + n / 5) % 1; ell(188 + n * 8 + Math.sin(q * 7 + n) * 3, 218 - q * 44, 3 + q * 4, 2 + q * 3); fill(`rgba(220,226,246,${0.35 * (1 - q)})`); }
      shape([[306, 262], [304, 222, 322, 212], [350, 212], [368, 222, 366, 262]]); g.closePath(); fill('#7a4c3e'); ink(CLAY, 1, 1.6); ell(336, 213, 16, 5); fill('#ffb060'); ink(CLAY, 1, 1.4); haze(336, 206, 40, 30, 1, '255,170,90'); for (let n = 0; n < 4; n++) fade(ramp(s, 3 + n * 0.5, 4 + n * 0.5), () => loaf(376 - (n % 2) * 12 + 6, 262 - n * 6, 11)); // 陶的烤炉
    },
    fields({ now, s }) {
      const t = ramp(s, 1.8, 5.4); day(0.5); land(130, 1); palace(338, 158, 0.42, now); g.fillStyle = '#2c2c40'; g.fillRect(L, 166, R - L, 500); const F = [[14, 130], [144, 256], [270, 386]]; F.forEach(([a, b], n) => { const k = ramp(s, 1.6 + n * 1, 2.8 + n * 1); quad([[a, 262], [a + 10, 184], [b - 6, 184], [b, 262]], k > 0.5 ? '#3a3258' : '#33402e', k > 0.5 ? KING : 'rgba(0,0,0,0)', 0.3 + 0.7 * k, 2); haze((a + b) / 2, 222, 80, 50, 0.6 * k, KING); }); wheat(202, 54, now, { n: 60, x0: 28, x1: 116 }); for (const [x, y] of [[172, 222], [226, 222], [172, 256], [226, 256]]) vine(x, y, 0.92, now); for (const [x, y] of [[298, 222], [352, 222], [298, 256], [352, 256]]) olive(x, y, 0.66, now);
      F.forEach(([a, b], n) => { const k = ramp(s, 1.6 + n * 1, 2.8 + n * 1); folk(lerp((a + b) / 2, a - 10, k), lerp(186, 176, k), 6.4, 1 - 0.55 * k, now); fade(k, () => aid(lerp(338, (a + b) / 2, k), lerp(150, 182, k), now, 6.4)); }); king(338, 112, 6, now, 0.5 + 0.5 * t);
    },
    tenth({ now, s }) {
      const t = ramp(s, 1.4, 4.6); day(0.4); land(140); palace(330, 176, 0.62, now); for (let n = 0; n < 10; n++) { const x = 34 + (n % 5) * 42 + (n > 4 ? 14 : 0), y = n > 4 ? 256 : 226, go = n === 4; const X = go ? lerp(x, 306, t) : x, Y = go ? lerp(y, 214, t) - Math.sin(Math.PI * t) * 46 : y; if (go) haze(X, Y - 12, 44, 34, 1); shape([[X - 19, Y], [X - 12, Y - 20, X, Y - 24], [X + 12, Y - 20, X + 19, Y]]); g.closePath(); fill('#b08a48'); ink('255,230,160', 1, go ? 2 : 1.2); for (let m = 0; m < 12; m++) { ell(X - 12 + RND[m] * 24, Y - 3 - RND[m + 20] * 13, 1.5, 1.1); fill('rgba(255,236,176,0.95)'); } if (go && t < 0.98) aid(X - 26, Y - 4, now, 6); } jar(262, 262, 30); jar(286, 264, 26); for (let n = 0; n < 4; n++) aid(300 + n * 22, 226 + (n % 2) * 10, now, 6); king(330, 206, 7, now); for (const [x, y] of [[20, 262], [12, 206]]) folk(x, y - 8, 6, 0.9, now);
    },
    build({ now, s }) {
      const t = ramp(s, 0.4, 6); day(0.45); land(150); palace(296, 214, 0.95, now, 0.3 + 0.62 * t, 0.4); king(372, 158, 8, now); road((q) => [lerp(-60, 260, q), 244], 34, 34); for (let n = 0; n < 6; n++) { const u = (s * 0.1 + n / 6) % 1, x = lerp(-70, 236, u), y = 234 + (n % 2) * 14; if (n % 3 === 0) { donkey(x, y + 14, 0.62, now * 5 + n); folk(x - 34, y, 6, 1, now); } else { folk(x, y, 6, 1, now); at(x, y - 13, 0, () => { g.beginPath(); g.roundRect(-10, -6, 20, 11, 2.5); fill('#59607c'); ink(STONE, 1, 1.3); }); } for (const d of [12, 20]) { ell(x - d - (n % 3 ? 0 : 34), y + 14, 1.9, 1.1); fill(`rgba(${LAMP},0.5)`); } } for (let n = 0; n < 5; n++) { const q = Math.abs(Math.sin(now * 2 + n)); folk(228 + n * 30, 206 - (n % 2) * 26 * t - q * 3, 5, 1, now); }
    },
    slaves({ now, s }) {
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 3, 6); day(0.3); land(150); palace(330, 178, 0.62, now); king(330, 206, 10.5, now); for (let n = 0; n < 10; n++) { const x = 30 + n * 20, go = n === 9; sheep(go ? lerp(x, 276, t) : x, 186 + (n % 2) * 6, 0.4, go ? now * 7 * (t < 0.98) : 0, go ? 0 : 0.5 + 0.5 * Math.sin(now * 0.6 + n)); if (go) haze(lerp(x, 276, t), 180, 36, 26, 0.9, KING); } // 十只羊走掉一只；然后轮到人自己：肩上都压了一根木轭
      for (let n = 0; n < 6; n++) { const q = cl(k * 1.6 - n * 0.12), x = 44 + n * 40, y = 232 + 10 * q + (n % 2) * 6; folk(x, y, 7, 1 - 0.35 * q, now); fade(q, () => { const Y = y - 11 - (1 - q) * 40; g.beginPath(); g.roundRect(x - 16, Y - 3, 32, 6, 3); fill('#7a5a34'); ink('255,214,150', 1, 1.4); for (const e of [-1, 1]) { seg(x + e * 11, Y - 7, x + e * 9, Y + 11, '206,160,104', 1, 2.4); shape([[x + e * 9, Y + 10], [x + e * 5, Y + 19, x, Y + 20]]); ink('240,216,170', 1, 1.2); } }); }
    },
    silent({ now, s }) {
      const t = ramp(s, 0.3, 3), k = ramp(s, 3, 5.6); sky(1 - 0.75 * k); land(196); palace(200, 206, 0.6, now, 1, 0.5); king(200, 168, 9, now); for (let n = 0; n < 15; n++) { const x = 22 + n * 25.6, y = 236 + (n % 3) * 9; folk(x, y, 5.8, 0.85, now); const h = 110 * t + RND[n] * 24 * t; for (let q = 0; q < 1; q += 0.05) { const X = (v) => x + Math.sin(v * 7 - now * 1.6 + n) * (1 + v * 6); seg(X(q), y - 9 - q * h, X(q + 0.05), y - 9 - (q + 0.05) * h, LAMP, 0.9 * (1 - q) * (1 - 0.4 * k), 1.6); } } { const q = g.createLinearGradient(0, 40, 0, 200); q.addColorStop(0, `rgba(5,8,20,${0.75 * k})`); q.addColorStop(1, 'rgba(5,8,20,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 600); } // 呼声往上，还没到就散了；上面没有光
    },
    no({ now, s }) {
      const t = ramp(s, 0.4, 3.4); day(0.35); land(160); noKing(290, 96, 16, now); oldSam(68, 214, now, 9.5); for (let n = 0; n < 24; n++) { const a = n % 8, b = Math.floor(n / 8), x = lerp(24 + a * 29, 178 + a * 28, t) + RND[n] * 10, y = 206 + b * 20 + RND[n + 30] * 6 - Math.abs(Math.sin(now * 4 + n)) * 6 * t; folk(x, y, 6, 1, now); if (n % 3 === 0) say(x, y, Math.atan2(96 - y, 290 - x), now + n * 0.3, LAMP, t, 46, 12, 0.4); } // 转过身，朝着那顶冠喊
      for (let n = 0; n < 3; n++) { const x = 118 - n * 14; ell(x, 240, 2.4, 1.4); fill(`rgba(${SAMUEL},0.6)`); }
    },
    lead({ now, s }) {
      const t = ramp(s, 0, 5.6); day(0.4); land(150, 1); const X = lerp(-60, 20, t); for (let r = 0; r < 5; r++) for (let n = 0; n < 5; n++) { const x = X + r * 34 + n * 9 + RND[r * 5 + n] * 7, y = 200 + n * 14; spear(x + 6, y + 6, 36, 0.12, '190,206,240'); folk(x, y - Math.abs(Math.sin(now * 4 + r + n)) * 2, 5.4, 1, now); } const kx = lerp(170, 262, t); noKing(kx, 214, 13, now); prints((q) => [lerp(kx - 60, kx - 8, q), 240], 1, KING, 1.2, 0.2); for (let n = 0; n < 9; n++) { const x = 352 + (n % 3) * 20 + 12 * t, y = 196 + Math.floor(n / 3) * 20; spear(x - 6, y + 6, 30, -0.12); one(x, y, '226,104,80', 5, 0.9, now); }
    },
    relay({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.4, 5); day(0.2); land(180); above(200, 0.3 + 0.7 * k, now); for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x = 200 + e * (62 + m * 15), y = 222 + (m % 3) * 14; folk(x, y, 5.6, 1, now); const q = (now * 0.35 + RND[n]) % 1; if (q < t) { ell(lerp(x, 200, q), lerp(y - 6, 206, q) - Math.sin(Math.PI * q) * 22, 2, 2); fill(`rgba(${LAMP},0.95)`); } } for (let n = 0; n < 16; n++) { const u = (now * 0.14 + n / 16) % 1; if (u > k) continue; ell(200 + Math.sin(u * 8 + n) * 5, lerp(190, 24, u), 2.3, 2.3); fill(`rgba(${n % 2 ? SAMUEL : LAMP},${0.95 * Math.sin(Math.PI * u)})`); } oldSam(200, 212, now, 11);
    },
    grant({ now, s }) {
      const t = ramp(s, 1, 4.6); day(0.25); land(180); above(200, 1, now); samuel(96, 224, now, 10);  const y = lerp(36, 208, t); haze(252, y, 90, 80, 0.8); for (let q = 0.05; q < t; q += 0.07) { ell(252, lerp(36, 200, q), 1.6, 1.6); fill(`rgba(${GOLD},0.8)`); } noKing(252, y, 15, now); seat(252, 262, 1.15); for (const [x, q] of [[172, 246], [190, 258], [310, 246], [332, 256], [352, 240], [372, 254]]) folk(x, q, 5.8, 1, now); // 还是空的：是谁，还没有说
    },
    home({ now, s }) {
      const t = ramp(s, 0.6, 6.4); day(0.5); land(110, 1); const D = [[[44, 142], 0], [[136, 124], 3], [[262, 124], 5], [[352, 142], 7], [[-40, 232], 2], [[440, 232], 4]]; D.forEach(([[x, y], n]) => village(x, y, 0.28, 0.4 + 0.5 * t, now, n)); D.forEach(([[x, y]], r) => { const P = curve([200, 226], [lerp(200, x, 0.25), 226], [lerp(200, x, 0.7), y + 34], [x, y + 6]); for (let q = 0.1; q < 1; q += 0.05) { const [a, b] = P(q); ell(a, b, 2.2, 1.3); fill('rgba(140,140,170,0.6)'); } for (let n = 0; n < 4; n++) { const q = cl(t * 1.15 - n * 0.07), [a, b] = P(0.1 + q * 0.86); folk(a + (n % 2) * 5, b - 5, lerp(6, 4, q), 1, now); } prints(P, t, LAMP, 1, 0.06, 0.1); }); oldSam(200, 236, now, 10);
    },
  };
  /** 驴，头朝右，背上驮着石头 */
  function donkey(x, y, k, step) { at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph] of [[-22, 0], [-16, 2.2], [14, 1.1], [20, 3.3]]) { const w = Math.sin(step + ph) * 6; seg(lx, -24, lx + w, 0, '206,196,206', 1, 4.4); seg(lx, -24, lx + w, -1, '92,84,104', 1, 2.4); } shape([[-28, -40], [-6, -46, 18, -41], [28, -52, 34, -60], [44, -60, 54, -44], [52, -38, 44, -42], [38, -42, 32, -30], [24, -20, 10, -20], [-14, -18, -26, -24], [-32, -30, -28, -40]]); g.closePath(); fill('#5c5468'); ink('206,196,206', 1, 1.5); for (const e of [0, 6]) { shape([[33 + e, -58], [28 + e, -72, 32 + e, -78], [38 + e, -70, 38 + e, -58]]); g.closePath(); fill('#5c5468'); ink('206,196,206', 1, 1.3); } ell(43, -51, 1.4, 1.4); fill('#141020'); shape([[-28, -38], [-38, -30, -36, -18]]); ink('206,196,206', 1, 2); for (const e of [-9, 7]) { g.beginPath(); g.roundRect(e - 8, -56, 17, 13, 3); fill('#59607c'); ink(STONE, 1, 1.5); } }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
