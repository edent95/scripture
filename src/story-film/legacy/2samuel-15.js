// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记下》第 15 章故事版的画面：押沙龙谋反，大卫走出耶路撒冷，上橄榄山。
// 光：大卫 = 金加窄金带，押沙龙 = 橙红，亚希多弗 = 灰蓝，户筛 = 草绿，迦特人以太 = 珊瑚红，祭司撒督 = 近白，亚比亚他 = 天蓝，他们的两个儿子 = 浅一点的小光，百姓 = 蓝白。
// 方位：耶路撒冷在左（西），汲沦溪在中间，橄榄山在右（东），旷野更往右。上帝不画样子，只有从上面来的金光。
// 第 16 到 18 章共用的在这里：flight(K) 给出几位新人物、羊角号、战车、出城的路、橄榄山。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { ABSALOM, BLOOD, EARTH, STONE, WOOD, royal } from './2samuel-13.js';

export const AHITH = '142,172,204', HUSHAI = '150,214,120', ITTAI = '236,130,124', ZADOK = '246,244,236', ABIATHAR = '120,190,255', AHIMAAZ = '226,236,200', JONATHAN = '168,214,250';
const WATER = '130,190,240';
const RND = (() => { const r = seeded(2215); return Array.from({ length: 1200 }, () => r()); })();

export function flight(K) {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = royal(K), { city, haze, hill, land, olive, one, shape, tufts } = S;
  const who = (c) => (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, c); one(x, y, c, r, a, now); };
  /** 羊角做的号：细的一头在 (x, y)，往 dir 弯上去；blow 吹得多响 */
  const shofar = (x, y, k, now, blow = 0, dir = 1) => { at(x, y, 0, () => { g.scale(k * dir, k); shape([[0, -2], [30, 8, 52, -4], [66, -14, 70, -38], [88, -34], [84, -2, 60, 10], [30, 20, 0, 4], [-3, 1, 0, -2]]); g.closePath(); fill('#8a7048'); ink('255,232,180', 1, 1.6); for (let n = 0; n < 6; n++) { const u = 14 + n * 9; shape([[u, 3 - (n > 3 ? (n - 3) * 4 : 0)], [u + 3, 8, u + 1, 12 - (n > 3 ? (n - 3) * 5 : 0)]]); ink('255,232,180', 0.5, 1); } ell(79, -36, 9.4, 3.6, 0.2); fill('#2a1e14'); ink('255,232,180', 1, 1.4); }); if (blow > 0.02) for (let n = 0; n < 34; n++) { const q = (now * 0.24 + n * 0.618) % 1, e = (dir > 0 ? -1.27 : -1.87) + (((n * 7) % 11) / 5 - 1) * 0.5, d = (12 + q * 128) * k; ell(x + 79 * k * dir + Math.cos(e) * d, y - 38 * k + Math.sin(e) * d, 2.5 - q * 0.9, 2.5 - q * 0.9); fill(`rgba(255,226,160,${blow * Math.sin(Math.PI * Math.min(1, q + 0.1))})`); } };
  /** 战车：两匹马，一辆两轮的轻车，车上一点光。马头朝右，轮子落在 y */
  const chariot = (x, y, k, c, now, run = 1) => { const t = run ? now * 7 : 0.6; at(x, y, 0, () => { g.scale(k, k); seg(-34, -24, 62, -36, WOOD, 1, 3); K.horse(74, -3, 0.92, t + 0.8, 1, ['#2b3a62', LAMP, '226,104,80']); K.horse(64, 0, 0.95, t, 1, ['#3a3f60', LAMP, '226,104,80']); shape([[-66, -20], [-68, -48, -48, -50], [-30, -52, -26, -34], [-24, -18], [-66, -20]]); g.closePath(); fill('#5a3c28'); ink('244,196,120', 1, 1.6); for (let n = 0; n < 3; n++) seg(-60 + n * 11, -22, -58 + n * 11, -44, '244,196,120', 0.5, 1); K.spokes(-46, -15, 15, t * 0.6, '236,190,130', 1); }); one(x - 48 * k, y - 66 * k, c, 9 * k, 1, now); haze(x - 48 * k, y - 66 * k, 56 * k, 46 * k, 0.5, c); };
  /** 从城到橄榄山：左边城，中间汲沦溪谷，右边山上的橄榄树 */
  const eastward = (now, { dusk = 0.3, cx = 40, ck = 0.6, lit = 0.7 } = {}) => { S.day(dusk); land(176); hill(352, 96, 190, 206, '#24345c'); for (const [x, y, k] of [[300, 150, 0.52], [336, 118, 0.5], [392, 120, 0.52], [430, 160, 0.6], [270, 186, 0.62], [480, 190, 0.7]]) olive(x, y, k, now); city(cx, 186, ck, now, lit); };
  /** 汲沦溪：从上到下一条窄水 */
  const kidron = (x, y0, now) => { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.1) { const y = lerp(y0, 320, q), u = x + Math.sin(q * 5) * 10 - q * 12, w = lerp(3, 15, q); A.push([u - w, y]); B.push([u + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#24587f'); path(A); ink(WATER, 0.9, 1.1); path(B); ink(WATER, 0.9, 1.1); for (let n = 0; n < 9; n++) { const q = (n / 9 + now * 0.05) % 1, y = lerp(y0, 320, q), u = x + Math.sin(q * 5) * 10 - q * 12; seg(u - 8 * q, y, u + 7 * q, y, LAMP, 0.6, 0.9); } };
  /** 一队人沿着 P 走，前面到 lead；list 每人 [颜色, 大小] */
  const file = (P, lead, list, now, gap = 0.06) => list.forEach(([c, r], n) => { const q = lead - n * gap; if (q < 0) return; const [x, y] = P(Math.min(1, q)); one(x, y + (n % 2 ? 5 : -3) - Math.abs(Math.sin(now * 3 + n)) * 1.6, c, r, 1, now); });
  /** 约柜由四个利未人抬着 */
  const arkBorne = (x, y, k, now, o = {}) => { S.ark(x, y, k, now, o); for (const e of [-1, 1]) for (const d of [0, 1]) one(x + e * (90 + d * 12) * k, y - (10 - d * 16) * k, LAMP, 8 * k, 1, now); };
  return { ...S, ahith: who(AHITH), hushai: who(HUSHAI), ittai: who(ITTAI), zadok: who(ZADOK), abiathar: who(ABIATHAR), arkBorne, chariot, eastward, file, kidron, shofar };
}

export const BEATS = [
  { at: '备了战车和马', set: 'chariot', dur: 7.5, p: {} },
  { at: '站在通往城门的路边', set: 'gate', dur: 7.5, p: {} },
  { at: '立我作这地的审判官', set: 'judge', dur: 7, p: {} },
  { at: '他就伸手扶住那人', set: 'embrace', dur: 6.5, p: {} },
  { at: '偷走了以色列人的心', set: 'steal', dur: 8, p: {} },
  { at: '要到希伯仑去还一个许过的愿', set: 'vow', dur: 7, p: {} },
  { at: '一听见号角的声音', set: 'spies', dur: 8, p: {} },
  { at: '有二百人从耶路撒冷跟他去', set: 'guests', dur: 7.5, p: {} },
  { at: '请来了大卫的谋士亚希多弗', set: 'giloh', dur: 8, p: {} },
  { at: '有报信的人来告诉大卫', set: 'news', dur: 7, p: {} },
  { at: '起来，我们逃吧', set: 'rise', dur: 7, p: {} },
  { at: '只留下十个妃嫔', set: 'leave', dur: 8, p: {} },
  { at: '都在王面前走过', set: 'pass', dur: 8, p: {} },
  { at: '你是昨天才来的', set: 'ittai', dur: 7, p: {} },
  { at: '以太起誓说', set: 'swear', dur: 7.5, p: {} },
  { at: '王过了汲沦溪', set: 'brook', dur: 8, p: {} },
  { at: '他们把约柜放下', set: 'ark', dur: 7.5, p: {} },
  { at: '王却叫他们抬回去', set: 'back', dur: 8, p: {} },
  { at: '我要在旷野的平地等着', set: 'wait', dur: 7.5, p: {} },
  { at: '大卫上橄榄山', set: 'climb', dur: 8, p: {} },
  { at: '变成愚蠢', set: 'pray', dur: 7.5, p: {} },
  { at: '亚基人户筛迎着他来', set: 'summit', dur: 7.5, p: {} },
  { at: '大卫请他回城去', set: 'plan', dur: 8, p: {} },
  { at: '押沙龙也进了耶路撒冷', set: 'enter', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, path, ring, seg, sky } = K;
  const S = flight(K), { abiathar, above, absalom, ahith, arkBorne, box, chariot, city, curve, david, day, donkey, door, dots, drop, eastward, fade, file, flatRobe, hall, haze, hill, hillside, house, hushai, ittai, kidron, land, man, olive, one, palace, people, prints, road, say, shape, shofar, smoke, stoneAltar, sword, tufts, veil, village, vision, wisp, zadok } = S;
  /** 城门：近看，两边石墙，一道木过梁 */
  const bigGate = (x, y, k, now, lit = 0.8) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) for (let r = 0; r < 8; r++) for (let q = 34, n = 0; q < 700; n++) { const w = 20 + RND[(n * 13 + r * 29 + (e > 0 ? 5 : 0)) % 900] * 16; g.beginPath(); g.roundRect(e > 0 ? q : -q - w, -(r + 1) * 14, w - 1, 13.2, 4.5); fill((n + r) % 2 ? '#39425f' : '#434d6c'); ink(STONE, 0.7, 0.9); q += w; } box(-34, -108, 68, 108, '#0a1022'); { const q = g.createLinearGradient(0, -108, 0, 0); q.addColorStop(0, `rgba(196,140,76,${lit})`); q.addColorStop(1, `rgba(255,226,158,${lit})`); box(-34, -108, 68, 108, q); } for (const e of [-1, 1]) box(e * 40 - 7, -112, 14, 112, '#6a4a30', WOOD, 1, 1.5); box(-54, -126, 108, 15, '#7a5838', WOOD, 1, 1.6); });
  const crowdList = (n, c = LAMP) => Array.from({ length: n }, (_, m) => [c, 5 + RND[m + 40] * 1.8]);
  return {
    chariot({ now, s }) {
      day(0.5); land(156); city(330, 172, 0.55, now, 0.7); road((q) => [lerp(-60, 460, q), 240], 60, 60); const t = ramp(s, 0, 7), x = lerp(76, 128, t); S.dust(-200, x - 40, 258, 22, now, 0.7, 34); for (let n = 0; n < 22; n++) { const u = x + 122 + (n % 8) * 18 + RND[n] * 10, v = 220 + Math.floor(n / 8) * 17 + RND[n + 20] * 5; man(u, v - Math.abs(Math.sin(now * 7 + n * 1.9)) * 5, 5, now); } chariot(x, 258, 1.05, ABSALOM, now, t < 1 ? 1 : 0.6);
    },
    gate({ now, s }) {
      S.day(0.75); land(186); bigGate(306, 206, 1, now, 0.7); S.ground(206, '#232642'); road((q) => [lerp(-60, 306, q), lerp(258, 238, q)], 60, 44); absalom(214, 206, 11, now); const t = ramp(s, 0.2, 3.4), k = ramp(s, 3.4, 4.4); for (let n = 0; n < 3; n++) { const x = lerp(-30, 168 - n * 46, cl(t * 1.1 - n * 0.05)); man(x, 236 + (n % 2) * 9, 7.4, now); if (!n) prints((q) => [lerp(-40, x - 10, q), 256], t, LAMP, 1, 0.08); } say(214, 206, 2.5, now, ABSALOM, k, 50, 15, 0.5); // 清早，人还没进城门，就被他叫住
    },
    judge({ now, s }) {
      S.day(0.6); land(186); bigGate(330, 206, 1, now, 0.5); S.ground(206, '#232642'); absalom(130, 214, 11, now); man(74, 236, 7.4, now); const t = ramp(s, 0.8, 3), k = ramp(s, 3, 6); wisp(138, 202, 180, 138, t, ABSALOM, 14); vision(206, 92, 92, 54, t, () => { g.fillStyle = '#23203c'; g.fillRect(100, 20, 220, 160); S.town(206, 116, 0.62, now, 0.9); g.fillStyle = '#2a2a46'; g.fillRect(100, 116, 220, 60); absalom(206, 122, 10, now); for (let n = 0; n < 6; n++) man(lerp(n < 3 ? 100 : 312, n < 3 ? 136 + n * 19 : 240 + (n - 3) * 19, k), 128 + (n % 2) * 7, 5, now); }); // 他想的画面：自己坐在城门口，人从两边都来找他
    },
    embrace({ now, s }) {
      S.day(0.6); land(186); bigGate(330, 206, 1, now, 0.5); S.ground(206, '#232642'); const t = ramp(s, 0.2, 2), k = ramp(s, 2, 4.6), x = lerp(30, 118, t), y = lerp(218, lerp(248, 226, k), t); prints((q) => [lerp(10, x - 8, q), 258], t, LAMP, 1.1, 0.14); haze(142, 226, 90, 66, 1.3 * k, ABSALOM); man(lerp(x, 134, k), y, 8.6, now); absalom(lerp(196, 156, k), 222, 11.5, now); // 正要伏下去，就被他拉起来靠在一起
    },
    steal({ now, s }) {
      sky(1); land(160); palace(200, 190, 0.86, now, lerp(0.9, 0.35, ramp(s, 1, 6))); david(200, 208, 8.5, now, { a: 0.8 }); absalom(74, 246, 12, now); for (let n = 0; n < 24; n++) { const a = (n / 24) * Math.PI, x = 214 + (RND[n] - 0.5) * 330, y = 226 + RND[n + 30] * 42, t = ramp(s, 0.8 + RND[n + 60] * 3.6, 2.6 + RND[n + 60] * 3.6); man(x, y, 5.4, now, lerp(1, 0.6, t)); const P = curve([x, y], [x - 20, y - 60], [110, 190], [74, 244]), [u, v] = P(t); if (t < 1) { ell(u, v, 2.8, 2.8); fill(`rgba(${GOLD},1)`); haze(u, v, 12, 12, 0.9); } } haze(74, 246, 110, 80, 1.4 * ramp(s, 2, 7.6), '255,190,110'); // 每个人心里那点金色，一点点飞到他那边去
    },
    vow({ now, s }) {
      hall(now, { dx: 264 }); david(264, 166, 12, now); const t = ramp(s, 2.4, 6.6), x = lerp(150, 26, t); say(x, 226, -0.3, now, ABSALOM, 1 - ramp(s, 2, 2.8), 76, 16, 0.4); prints((q) => [lerp(160, x, q), 256], t, ABSALOM, 1.2, 0.1); absalom(x, 226, 11, now); for (let n = 0; n < 14; n++) { const q = (now * 0.24 + n / 14) % 1; ell(lerp(250, x + 14, q), lerp(172, 222, q) - Math.sin(q * Math.PI) * 30, 1.9, 1.9); fill(`rgba(${GOLD},${Math.sin(Math.PI * q) * ramp(s, 1.6, 2.6)})`); }
    },
    spies({ now, s }) {
      sky(1); land(140); absalom(200, 206, 9, now); const V = [[36, 170], [120, 156], [286, 158], [368, 172], [30, 252], [372, 254]]; V.forEach(([x, y], n) => { const t = ramp(s, 0.3 + n * 0.1, 4 + n * 0.16), k = ramp(s, 4.6 + n * 0.16, 5.8 + n * 0.16); village(x, y, 0.3, 0.7, now, n * 0.17); haze(x, y - 12, 44, 30, 1.2 * k, ABSALOM); const P = (q) => [lerp(200, x + (x < 200 ? 20 : -20), q), lerp(212, y + 6, q)]; prints(P, t, ABSALOM, 0.9, 0.08); if (t < 1) man(...P(t), 4.6, now, 0.9, '176,160,176'); }); shofar(176, 270, 0.72, now, ramp(s, 4.2, 5)); // 探子先悄悄散到各支派；号一响，到处都应和
    },
    guests({ now, s }) {
      hillside(156, now, 0.55); city(24, 178, 0.6, now, 0.8); road((q) => [lerp(-30, 460, q), lerp(206, 244, q)], 36, 66); const t = ramp(s, 0, 7.2), P = (q) => [lerp(20, 380, q), lerp(200, 236, q)]; for (let n = 0; n < 40; n++) { const q = lerp(0.24, 0.86, t) - 0.06 - RND[n] * 0.46; if (q < 0) continue; const [x, y] = P(q); man(x, y + (RND[n + 50] - 0.5) * 26, 4.8, now); } absalom(...P(lerp(0.24, 0.86, t) + 0.04), 11, now); // 一大群客人高高兴兴跟着，不知道要去做什么
    },
    giloh({ now, s }) {
      sky(1); land(164); S.booth(-60, 190, 1.2, 0.7); stoneAltar(98, 236, 0.86, now, { fire: 1, smoke: 0.9 }); absalom(172, 224, 11, now); const t = ramp(s, 0.4, 4.4); village(386, 166, 0.34, 0.5, now, 0.4); const x = lerp(372, 226, t), y = lerp(176, 226, t); prints((q) => [lerp(372, x + 8, q), lerp(186, y + 16, q)], t, AHITH, 1.1, 0.09); ahith(x, y, lerp(5, 10.5, t), now); for (let n = 0; n < 26; n++) { const k = ramp(s, 1.6 + n * 0.18, 3 + n * 0.18), u = 130 + RND[n] * 270, v = 244 + RND[n + 30] * 24; man(lerp(u + 160, u, k), v, 5.2, now, k); }
    },
    news({ now, s }) {
      hall(now, { dx: 270, win: 70, view: () => { sky(1); } }); david(270, 166, 12, now, { a: lerp(1, 0.8, ramp(s, 3, 6)) }); const t = ramp(s, 0.2, 2.4), x = lerp(-10, 156, t); prints((q) => [lerp(-20, x - 8, q), 252], t, LAMP, 1.2, 0.1); man(x, 228, 8, now); say(x, 228, -0.45, now, LAMP, t, 70, 14, 0.42); const k = ramp(s, 2.8, 6); for (let n = 0; n < 12; n++) { const q = cl(k * 1.5 - n * 0.045); ell(lerp(258, 74, q) + Math.sin(n * 3) * 9, lerp(162, 98, q) + Math.cos(n * 5) * 7 - Math.sin(q * Math.PI) * 18, 2.4, 2.4); fill(`rgba(${GOLD},${q > 0.98 ? 0 : k > 0 ? 1 : 0})`); } haze(70, 98, 34, 34, 1.3 * k, ABSALOM); // 人心都从窗口飞走了
    },
    rise({ now, s }) {
      hall(now, { dx: 200, dark: 0.15 }); const t = ramp(s, 0.6, 3), k = ramp(s, 3, 6.4), kx = lerp(200, 236, t) + k * 40, ky = lerp(166, 226, t); haze(-30, 170, 170, 130, 1.4 * ramp(s, 0.2, 4), BLOOD); for (let n = 0; n < 9; n++) { const x0 = 90 + (n % 5) * 42, y0 = 232 + Math.floor(n / 5) * 18; man(x0 + k * (50 + n * 5), y0, 6.6, now); } david(kx, ky, 12, now); S.sack(84, 262, 1.05); jar(118, 262, 26); S.sack(318, 262, 0.9); prints((q) => [lerp(210, kx - 8, q), 250], k, GOLD, 1.1, 0.2);
    },
    leave({ now, s }) {
      sky(0.9); land(150); palace(96, 196, 1.02, now, 0.7); for (let n = 0; n < 10; n++) one(40 + n * 12.6, 206 + (n % 2) * 6, '250,206,218', 4, 0.95, now); road((q) => [lerp(100, 470, q), lerp(222, 252, q)], 24, 60); const t = ramp(s, 0, 7.4), P = (q) => [lerp(110, 350, q), lerp(224, 244, q)]; prints((q) => { const [x, y] = P(q); return [x, y + 15]; }, t, GOLD, 1.1, 0.06); file(P, t - 0.08, [[LAMP, 6], ['250,206,218', 5.6], [LAMP, 5], [LAMP, 6.4], ['250,216,180', 4], ['250,206,218', 5.4], [LAMP, 4.4], [LAMP, 6]], now, 0.085); david(...P(t), 10.5, now); // 十点浅粉色的光留在宫门口
    },
    pass({ now, s }) {
      S.day(0.3); land(154); city(50, 168, 0.5, now, 0.5); house(330, 192, 0.86, now, { lit: 0.5 }); david(318, 212, 11.5, now); const t = now * 0.03 + ramp(s, 0, 8) * 0.2; for (let n = 0; n < 62; n++) { const q = (RND[n] + t) % 1, x = lerp(-80, 480, q), r = n % 3; man(x, 230 + r * 13 + RND[n + 70] * 5, 4.8, now, 0.95, n % 5 === 0 ? ITTAI : LAMP); if (n % 4 === 0) seg(x + 6, 242 + r * 13, x + 7, 206 + r * 13, '206,150,96', 0.95, 1.4); } // 一队队拿矛的人从王面前走过
    },
    ittai({ now, s }) {
      S.day(0.3); land(160); city(40, 176, 0.5, now, 0.5); david(262, 216, 12, now); const t = ramp(s, 0.4, 2.2), k = ramp(s, 2.6, 6); ittai(lerp(120, 190, t), 224, 10.5, now); for (let n = 0; n < 9; n++) man(lerp(20, 88, t) + (n % 5) * 17, 240 + Math.floor(n / 5) * 14 + (n % 2) * 4, 5, now, 1, ITTAI); say(262, 216, Math.PI, now, GOLD, 1 - ramp(s, 5.4, 6.4), 46, 15, 0.45); dots(curve([246, 204], [200, 170], [130, 170], [72, 186]), k, GOLD, 18, 2.2); // 王指给他看：回城去吧
    },
    swear({ now, s }) {
      S.day(0.3); land(160); road((q) => [lerp(-60, 470, q), 240], 70, 70); const t = ramp(s, 0.4, 2.4), k = ramp(s, 3, 7.2), x = lerp(262, 318, k); haze((x + lerp(190, 236, t)) / 2, 222, 100, 66, 1.2 * t); david(x, 214, 12, now); const u = lerp(200, 236, t) + 56 * k; ittai(u, 226, 11, now); for (let n = 0; n < 15; n++) { const kid = n % 3 === 2; one(lerp(40, 60, t) + 88 * k + (n % 8) * 17 + RND[n] * 5, 238 + Math.floor(n / 8) * 15 - Math.abs(Math.sin(now * 4 + n)) * (kid ? 5 : 2), ITTAI, kid ? 3.4 : 5.6, 1, now); } S.tufts(262, 20, now, 20); // 他没有回头，带着大人小孩跟上来
    },
    brook({ now, s }) {
      eastward(now, { cx: 26 }); kidron(196, 184, now); const t = ramp(s, 0, 7.6), P = curve([64, 214], [150, 232], [240, 236], [320, 206]); prints((q) => { const [x, y] = P(q); return [x, y + 13]; }, t, GOLD, 1, 0.05); file(P, t - 0.07, crowdList(15), now, 0.055); const [x, y] = P(t); david(x, y, 10.5, now); for (let n = 0; n < 5; n++) { const [u, v] = P(Math.max(0, t - 0.12 - n * 0.13)); drop(u + 6, v + 8, v + 32, now + n * 0.8); }
    },
    ark({ now, s }) {
      eastward(now, { cx: 6, ck: 0.54 }); const t = ramp(s, 0.2, 3), k = ramp(s, 2.8, 3.8); arkBorne(lerp(80, 176, t), lerp(240, 250, k), 0.86, now, { glow: 1 }); zadok(lerp(160, 276, t), 232, 9.5, now); abiathar(lerp(190, 304, t), 220, 9, now); for (let n = 0; n < 9; n++) { const q = ramp(s, 1 + n * 0.5, 5 + n * 0.5); man(lerp(30, 360, q), 196 + (n % 2) * 7, 4.6, now, Math.sin(Math.PI * cl(q)) > 0.02 ? 0.95 : 0); }
    },
    back({ now, s }) {
      eastward(now, { cx: 24, ck: 0.66, lit: 0.8 }); const t = ramp(s, 1.6, 7.6), x = lerp(244, 134, t), y = lerp(252, 238, t); above(x, 0.6 * t, now, -60); prints((q) => [lerp(290, x + 60, q), 258], t, LAMP, 1, 0.12); arkBorne(x, y, lerp(0.84, 0.66, t), now, { glow: 1 }); david(342, 236, 12, now); say(342, 236, Math.PI, now, GOLD, 1 - ramp(s, 1.6, 2.6), 40, 15, 0.4); drop(334, 250, 268, now, t);
    },
    wait({ now, s }) {
      sky(1); land(168); city(30, 188, 0.62, now, 0.7); david(346, 230, 11, now); tufts(230, 40, now, 20, '196,180,130'); for (const [x, y, c, r, d] of [[84, 206, ZADOK, 8, 0], [112, 212, ABIATHAR, 8, 0]]) one(x, y, c, r, 1, now); one(92, 232, AHIMAAZ, 5.6, 1, now); one(114, 238, JONATHAN, 5.6, 1, now); const k = ramp(s, 1, 6.4), P = curve([122, 228], [190, 276], [260, 180], [330, 228]); dots(P, k, '255,240,204', 26, 2); // 一条看不见的线：城里有话，就由两个儿子送到旷野
    },
    climb({ now, s }) {
      sky(1); land(190); S.rock([[L, 300], [L, 262], [-60, 250], [60, 232], [150, 196], [236, 150], [300, 120], [380, 112], [470, 118], [R, 130], [R, 300]], { c: '#222e52', line: PALE, n: 26, a: 0.7 }); for (const [x, y, k] of [[40, 240, 0.8], [118, 212, 0.75], [336, 118, 0.8], [392, 116, 0.8], [440, 122, 0.9]]) olive(x, y, k, now); const t = ramp(s, 0.1, 7.6), P = curve([30, 262], [140, 246], [200, 204], [290, 140]); road(P, 28, 16); const q0 = lerp(0.24, 0.82, t); prints((q) => { const [x, y] = P(q); return [x, y + 8]; }, q0, GOLD, 1.1, 0.045); file((q) => { const [x, y] = P(q); return [x, y - 8]; }, q0 - 0.08, crowdList(9), now, 0.075); const [x, y] = P(q0); david(x, y - 12, 10.5, now, { a: 0.8, crowned: 0 }); for (let n = 0; n < 4; n++) { const [u, v] = P(Math.max(0, q0 - n * 0.12)); drop(u + 7, v - 4, v + 20, now + n * 0.8); } // 光蒙得暗了；脚印是赤着的脚
    },
    pray({ now, s }) {
      sky(1); land(196); const t = ramp(s, 0.6, 3), k = ramp(s, 3, 7); david(86, 226, 11, now, { a: 0.85, crowned: 0 }); above(140, 0.9 * k, now); for (let n = 0; n < 18; n++) { const q = (now * 0.2 + n / 18) % 1; ell(86 + Math.sin(n * 2 + q * 4) * 9, 212 - q * 190, 1.9, 1.9); fill(`rgba(${GOLD},${Math.sin(Math.PI * q) * t})`); } ahith(256, 232, 9.5, now); for (let n = 0; n < 5; n++) { const P = []; for (let m = 0; m <= 30; m++) { const u = m / 30; P.push([lerp(270, 400, u) + Math.sin(u * 9 + n * 2) * 26 * k * u, 232 + (n - 2) * 8 * lerp(0.7, 1, u) + Math.sin(u * (7 + n) + now * 0.8 + n) * 24 * k * u]); } path(P); ink(AHITH, 0.95 - 0.3 * k, 2.2); } // 本来笔直的几条线，全都绕乱了
    },
    summit({ now, s }) {
      sky(1); land(196); S.rock([[L, 300], [L, 214], [40, 206], [150, 198], [280, 200], [400, 210], [R, 224], [R, 300]], { c: '#222e52', line: PALE, n: 26, a: 0.6 }); olive(24, 208, 1.1, now); olive(398, 212, 1.2, now); for (let r = 0; r < 2; r++) for (let n = 0; n < 5 - r; n++) { g.beginPath(); g.roundRect(174 + r * 8 + n * 15, 194 - r * 12, 14, 11, 4); fill((n + r) % 2 ? '#39425f' : '#46506c'); ink(STONE, 0.9, 1); } const t = ramp(s, 0.4, 3.4), x = lerp(396, 250, t); david(118, 232, 11.5, now, { a: 0.85, crowned: 0 }); prints((q) => [lerp(400, x + 10, q), 256], t, HUSHAI, 1.1, 0.12); hushai(x, 234, 10.5, now); flatRobe(334, 222, 0.52, { tear: 1, c: ['#5a4a38', '#7a6a4a', '#5a4a38', '#c9b48a', '#7a6a4a'], line: '226,206,160', a: ramp(s, 3, 4.2) }); for (let n = 0; n < 16; n++) { const q = (now * 0.3 + RND[n]) % 1; ell(x + (RND[n + 20] - 0.5) * 34, 212 + q * 44, 1.8, 1.3); fill(`rgba(${EARTH},${t * Math.sin(Math.PI * q)})`); }
    },
    plan({ now, s }) {
      sky(1); land(180); city(62, 202, 0.72, now, 0.8); david(342, 214, 11.5, now, { a: 0.9, crowned: 0 }); const t = ramp(s, 0.4, 4.6), P = curve([312, 226], [250, 262], [190, 254], [116, 224]); prints(P, t, HUSHAI, 1.1, 0.06); const [x, y] = P(t); hushai(x, y - 8, lerp(10.5, 8, t), now); absalom(40, 176, 6.4, now, { a: 0.85 }); const k = ramp(s, 5, 7.4); one(84, 246, AHIMAAZ, 5, 1, now); one(100, 254, JONATHAN, 5, 1, now); dots(curve([112, 254], [180, 290], [280, 280], [334, 230]), k, '255,240,204', 24, 1.9);
    },
    enter({ now, s }) {
      sky(0.8); K.dawn(0.25); land(170); bigGate(200, 208, 1.02, now, 0.8); S.ground(208, '#20233f'); const t = ramp(s, 0.2, 5), k = ramp(s, 1.8, 7.4), x = lerp(390, 206, t); prints((q) => [lerp(400, x + 8, q), lerp(252, 226, q)], t, HUSHAI, 1.1, 0.08); hushai(x, lerp(236, 196, t), lerp(9.5, 7, t), now, 1); const P = (q) => [lerp(-40, 172, q), lerp(250, 222, q)]; for (let n = 0; n < 26; n++) { const q = k - 0.08 - RND[n] * 0.6; if (q < 0) continue; const [u, v] = P(q); man(u, v + (RND[n + 30] - 0.5) * 26, 5.2, now); if (n % 4 === 0) seg(u + 6, v + 8, u + 7, v - 24, '206,150,96', 0.95, 1.4); } absalom(...P(k), 11.5, now); // 一边是回来的朋友，一边是进城的押沙龙
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
