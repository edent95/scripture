// 《创世记》第 45 章故事版的画面：约瑟叫旁人出去、说出自己是谁、是上帝打发他先来、抱着哭、法老的话、车和驴、雅各的心活过来。
// 光的颜色（第 45–48 章从这里拿）：和第 39、42 章同一套。约瑟 金，外面绕一圈金链（从前的约瑟没有金链，用 lad）；雅各 大一点的橙金，旁边一根杖；众兄弟 蓝白，犹大 橙，便雅悯 淡绿；
// 法老 紫，戴红白双冠；埃及人 青。相认的那间屋、帘子和座位就是第 44 章那一间。上帝只画一团没有边的金光。方向：埃及在左（西），迦南在右（东）。
// 共用的零件在 joseph45(K)：兄弟们、眼泪、牛车、马车、粮筐、碎银子、天平、歌珊的草地。
//
// 【雅各的床：第 46–50 章共用】在 sets(K) 里写 const { bed, chamber } = jacobBed(K)，里面有：
//   bed(x, y, k)  只画床：低矮的木架、四条短腿、床头一块矮板（在右），上面铺一张平的草席垫。(x, y) 是床底正中、脚着地的地方，k 是大小；k = 1 时床宽 158，席面在 y - 34
//   chamber(now, { x, dayK, warm })  整间屋：墙、左边的门、床、床头小木箱上的油灯。x 床的正中（缺省 249），地面 y = 236；dayK 门外 0 夜 1 日，warm 屋里多暖
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { house12 } from './genesis-12.js';
import { BENJ as BEN, JACOB, JUDAH, TEN as TEN42 } from './genesis-42.js';
import { house43 } from './genesis-43.js';
import { CROWN as PHARAOH, EGYPT, josephProps } from './genesis-39.js';

export { PHARAOH, EGYPT, JACOB, JUDAH, BEN };
export const SANDC = '226,196,140', WOOD = '206,160,104', WHEAT = '236,200,110', GREEN = '150,206,150', TEAR = '150,204,255';
export const Q = (() => { const r = seeded(4545); return Array.from({ length: 900 }, () => r()); })();
/** 十个哥哥站的位置：第 42 章的站法收窄一点；第 4 个是犹大 */
export const TEN = TEN42.map(([x, y]) => [x * 0.72, y * 1.2 + 6]);

export const joseph45 = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, horse, hills, palm, dawn, sky } = K, H = house12(K), J = josephProps(K), F43 = house43(K), { box, quad, shape, person, son, see, haze, basket, pot, talk } = H;
  /** 约瑟、法老、埃及人、战车、存粮城都用第 39 章那一套。joseph 是受命以后的约瑟（挂金链），lad 是从前的约瑟；r 是光的半径 */
  const joseph = (x, y, now, r = 6.2, a = 1) => J.lord(x, y, now, r / 5.8, a), lad = (x, y, now, r = 5, a = 1) => J.joseph(x, y, now, r / 5.8, a);
  const pharaoh = (x, y, k = 1, a = 1) => J.king(x, y, k * 1.06, a), egypt = J.egy, { chariot, storeCity } = J, { sack, kiosk, villa } = F43, { longTent } = H;
  /** 雅各：和第 42 章一样，旁边一根杖；staff 0 不画杖（在床上、在车上） */
  const jacob = (x, y, now, r = 7.4, a = 1, staff = 1) => (staff ? F43.jacob(x, y + 14, now, r / 7.6, a) : (light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), JACOB, a), ring(x, y, r * 1.85, JACOB, 0.75 * a, 1.2)));
  const who = (c, r0) => (x, y, now, r = r0, a = 1) => F43.man(x, y + 11, c, r, now, 11, a), ben = who(BEN, 4.6), judah = who(JUDAH, 4.8), bro = who(LAMP, 4.6);
  /** 十个哥哥。f(n, [dx, dy]) 可以改每个人的位置：回 [x, y, 浓淡] */
  const ten = (x, y, now, { z = 1, r = 4.6, a = 1, f } = {}) => TEN.forEach((d, n) => { const [px, py, pa = 1] = f ? f(n, d) : [x + d[0] * z, y + d[1] * z]; (n === 3 ? judah : bro)(px, py, now, r * (n === 3 ? 1.06 : 1), a * pa); });
  const arcs = (x, y, now, c, a, reach, dir, wide = 0.45) => talk(x, y, 0, now, c, a, reach, dir, wide);
  /** 眼泪：从光的下沿一滴滴落下，落到地上化开 */
  const tears = (x, y, now, a = 1, n = 5, h = 26, w = 6) => { if (a <= 0.01) return; for (let i = 0; i < n; i++) { const u = (now * 0.42 + i / n) % 1, px = x + ((i * 0.618) % 1 - 0.5) * w * 2, py = y + 6 + u * u * h, b = a * Math.sin(Math.PI * Math.min(1, u * 1.1)); shape([[px, py - 4.4], [px + 2.8, py, px, py + 2], [px - 2.8, py, px, py - 4.4]]); fill(`rgba(${TEAR},${cl(b)})`); if (u > 0.72) { ell(px, y + 8 + h, (u - 0.72) * 24, (u - 0.72) * 7); ink(TEAR, a * (1 - u) * 2.4, 0.9); } } };
  /** 一条土路：两道边线，P 是 shape 的点 */
  const road = (P, w = 9, c = SANDC) => { for (const d of [-1, 1]) { shape(P.map(([x, y, u, v]) => (u === undefined ? [x, y + d * w] : [x, y + d * w, u, v + d * w]))); ink(c, 0.5, 1.1); } };
  /** 两头牛拉的木车：实心的木板轮子，敞着的车斗，没有篷。朝右，dir -1 朝左；load() 画车斗里的东西（车斗底在 y = -26，x 从 -80 到 -14） */
  const cart = (x, y, k, go, dir = 1, load) => at(x, y, 0, () => {
    g.scale(k * dir, k); H.ox(54, -6, 0.66, go ? go + 1.4 : 0); seg(-16, -24, 52, -32, WOOD, 1, 2.6);
    quad([[-80, -46], [-14, -46], [-16, -24], [-78, -24]], '#3a2a24', WOOD, 0.7, 1); load?.(); quad([[-82, -40], [-10, -40], [-14, -22], [-78, -22]], '#6a4a30', WOOD, 1, 1.5); for (const v of [-34, -28]) seg(-80, v, -12, v, WOOD, 0.55, 0.9); for (let n = 0; n < 5; n++) seg(-76 + n * 15, -48, -75 + n * 15, -22, WOOD, 1, 1.8);
    ell(-46, -16, 16, 16); fill('#4a3424'); ink(WOOD, 1, 2.4); g.save(); ell(-46, -16, 15, 15); g.clip(); at(-46, -16, go * 0.28, () => { for (const v of [-5.5, 5.5]) seg(-16, v, 16, v, WOOD, 0.8, 1.2); seg(-6, -14, -6, 14, WOOD, 0.9, 2.2); seg(6, -14, 6, 14, WOOD, 0.9, 2.2); }); g.restore(); ell(-46, -16, 3, 3); fill(`rgb(${WOOD})`);
    H.ox(66, 0, 0.7, go); seg(60, -48, 76, -44, WOOD, 1, 3);
  });
  /** 一筐粮：筐里堆着麦粒 */
  const grain = (x, y, k) => { basket(x, y, k, '#d2a04a'); for (let n = 0; n < 7; n++) { ell(x + (-7 + n * 2.3) * k, y - (14 + (n % 3) * 1.4) * k, 1.1 * k, 0.8 * k); fill('rgba(255,232,170,0.9)'); } };
  /** 一捧碎银子：断开的银环和小银块（那时候没有钱币），一共 n 块，堆在 (x, y) */
  const silver = (x, y, k, n, a = 1, o = 0) => { let i = o; n += o; for (let r = 0; i < n; r++) { const w = Math.max(3, Math.ceil(Math.sqrt((n - o) * 2.2)) - r); for (let c = n - o === 1 ? 1 : 0; c < w && i < n; c++, i++) { const px = x + ((c - (w - 1) / 2) * 6.4 + (Q[i] - 0.5) * 3) * k, py = y - (r * 4.6 + Q[i + 200] * 1.6) * k; if (i % 4 === 1) { g.beginPath(); g.arc(px, py - 1.6 * k, 2.9 * k, i, i + 5); ink('226,234,250', a, 1.5 * k); } else at(px, py, (Q[i + 100] - 0.5) * 0.9, () => { box(-2.9 * k, -3.6 * k, 5.8 * k, 3.6 * k, `rgba(${i % 3 ? '170,184,214' : '206,216,238'},${a})`, '240,245,255', 0.9 * a, 0.7); }); } } };
  /** 天平：一根立柱、一条横梁、两个吊盘。tilt 往右沉多少；左右两盘里的东西由 a()、b() 画，原点是盘子中间 */
  const balance = (x, y, k, tilt, a, b) => at(x, y, 0, () => { g.scale(k, k); box(-20, -5, 40, 5, '#5a4426', GOLD, 1, 1.2); seg(0, -4, 0, -94, WOOD, 1, 4); const c = Math.cos(tilt * 0.3), n = Math.sin(tilt * 0.3); seg(-58 * c, -88 - 58 * n, 58 * c, -88 + 58 * n, GOLD, 1, 3.4); for (const [e, f] of [[-1, a], [1, b]]) { const px = e * 58 * c, py = -88 + e * 58 * n; for (const d of [-17, 0, 17]) seg(px, py, px + d, py + 42, PALE, 0.8, 0.9); at(px, py + 42, 0, () => { f?.(); shape([[-21, 0], [0, 12, 21, 0]]); g.closePath(); fill('#6a4a2c'); ink(GOLD, 1, 1.3); }); } });
  const tent = (x, y, k = 1, lit = 0.8, a = 1) => longTent(x, y, k * 0.46, lit, a);
  /** 歌珊：三角洲东边的绿草地，后面一条河汊和棕榈。y 地平线 */
  const goshen = (now, { k = 1, y = 160, lit = 0.6 } = {}) => { sky(1 - lit * 0.8); dawn(lit); hills(y - 2, L, R, 0.4); H.earth(y, '#2c4c3e', '150,206,160', 0.8); H.nile(y + 6, y + 20, now); for (let n = 0; n < 14; n++) palm(L + n * 92 + Q[n] * 40, y + 6, 28 + Q[n + 20] * 12, 0.9); for (let n = 0; n < 60; n++) { const x = L + n * 21 + Q[n + 40] * 14, u = Q[n + 110]; H.plant(n % 5 ? 'grass' : 'flower', x, y + 30 + u * 84, (0.42 + u * 0.5) * k, now, n); } };
  return { ...H, inside: (now, lit = 1) => F43.inside(now, lit), kiosk, villa, egypt, lad, pharaoh, sack, storeCity, arcs, balance, ben, bro, cart, chariot, goshen, grain, jacob, joseph, judah, road, silver, tears, ten, tent };
};

/** 雅各的矮床和他的屋子，用法见文件开头 */
export function jacobBed(K) {
  const { seg } = K, { box, lamp, room } = joseph45(K);
  const bed = (x, y, k = 1) => K.at(x, y, 0, () => { K.g.scale(k, k); for (const e of [-71, 71]) seg(e, -20, e, 0, WOOD, 1, 5); box(-79, -30, 158, 11, '#5a4030', WOOD, 1, 1.5); box(73, -47, 8, 28, '#5a4030', WOOD, 1, 1.4); box(-77, -34, 150, 5, '#8c7a52', '236,214,160', 1, 1); for (let n = 1; n < 25; n++) seg(-77 + n * 6, -33.4, -77 + n * 6, -29.6, '90,72,44', 0.7, 0.8); });
  const chamber = (now, { x = 249, dayK = 0, warm = 0.7 } = {}) => { room(now, { door: -1, dayK, warm }); lamp(x + 115, 190, 1, now, 1); box(x + 101, 198, 34, 36, '#4a3426', WOOD, 1, 1.2); bed(x, 236); };
  return { bed, chamber };
}

const B = (at, set, dur = 7) => ({ at, set, dur, p: { on: 1 } });
export const BEATS = [
  B('叫所有的人都离开我出去', 'out', 7.5), B('他放声大哭', 'wept', 7.5), B('我父亲还活着吗', 'reveal', 8), B('在他面前吓呆了', 'stun', 6.5),
  B('请你们走近我', 'near', 7), B('就是你们卖到埃及来的那个', 'sold', 7.5), B('在你们前头先来的', 'ahead', 8), B('还有五年不能耕种', 'years', 7.5), B('在这地上有人存留下来', 'remnant', 7.5), B('又管理埃及全地', 'lord', 7.5),
  B('不要耽搁', 'tell', 7.5), B('你要住在歌珊地', 'goshen', 7.5), B('我要在那里供养你', 'feed', 7.5), B('是我亲口在对你们说话', 'mouth', 7),
  B('约瑟搂着弟弟便雅悯的脖子哭了', 'hug', 8), B('亲了所有的兄弟', 'kiss', 8),
  B('法老和他的臣仆都觉得这是好事', 'news', 7), B('给你们的牲口驮上东西', 'load', 7.5), B('最肥美的出产', 'best', 7.5), B('从埃及地带上车', 'carts', 7.5), B('不必舍不得你们的家当', 'goods', 7.5),
  B('给了他们路上吃的东西', 'gave', 7), B('五套衣服', 'clothes', 7.5), B('十头公驴', 'donkeys', 7.5), B('路上不要起争执', 'away', 7.5),
  B('到了父亲雅各那里', 'home', 7.5), B('雅各的心一下子木了', 'numb', 7.5), B('他的心才活了过来', 'alive', 8), B('我要去看他', 'go', 8),
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky, shout } = K, H = joseph45(K);
  const { along, altar, arcs, ben, bend, box, camel, cart, chariot, day, donkey, earth, egypt, glory, glow, gone, grain, hall, haze, home, inside, jacob, joseph, judah, kiosk, lad, longTent, oak, ox, pharaoh, plant, pot, pylon, pyramid, quad, river, road, sack, see, shape, sheep, silo, silver, smoke, spear, storeCity, sun, tears, ten, throne, trail, villa, village, basket } = H;
  const door = (x, y, w, h, c) => { box(x, y - h, w, h, c, GOLD, 1, 1.5); box(x - 6, y - h - 8, w + 12, 9, '#33385c', GOLD, 1, 1.2); };
  const palace = (now, lit = 0.9) => hall(now, { base: 204, top: 38, w: 24, lit });
  /** 约瑟见兄弟们的那间屋（第 42–44 章同一间）：inside 墙和地；exit 右边的门，开几成；waiting 犹大伏在帘子前，后面是弟兄们，便雅悯在最右 */
  const exit = (b) => { box(326, 104, 74, 90, '#4a4454', SANDC, 1, 1.4); quad([[323, 104], [319, 94], [407, 94], [403, 104]], '#5c566c', SANDC, 1, 1.3); box(334, 112, 58, 82, '#3d5684', GOLD, 1, 1.5); for (const [p, q] of [[334, 338], [392, 388]]) quad([[p, 112], [lerp(363, q, b), 112], [lerp(363, q, b), 194], [p, 194]], '#5a4030', WOOD, 1, 1.2); };
  const waiting = (now, { x = 226, z = 0.92, jx = 172, jy = 246, bx = 384 } = {}) => { ten(0, 0, now, { r: 4.2, f: (n) => [x + TEN42[n][0] * z, 242 + TEN42[n][1], n === 3 ? 0 : 0.9] }); ben(bx, 244, now, 4.4); judah(jx, jy, now, 7); };
  const wheat = (x, y, k, now, dry = 0, t = 0) => { const c = dry > 0.5 ? '166,130,88' : '136,200,120', e = dry * (Q[Math.abs(Math.round(x * 3)) % 900] > 0.5 ? 1 : -1) * 0.9 + Math.sin(now + t) * 0.05 * (1 - dry); K.at(x, y, e, () => { seg(0, 0, 0, -20 * k, c, 1, 1.4); for (let m = 0; m < 4; m++) for (const q of [-1, 1]) seg(0, (-11 - m * 2.6) * k, q * 3.4 * k, (-14.5 - m * 2.6) * k, dry > 0.5 ? c : WHEAT, 1, 1.4); }); };

  return {
    out({ s, now }) {
      // 接着第 44 章：同一间屋，帘子后面的约瑟忍不住了，喊人都出去。埃及人（青）一个个从右边的门走掉，只剩兄弟们，犹大还伏在帘子前
      const k = ramp(s, 0.4, 6.2); inside(now, 0.45); exit(1 - ramp(s, 6, 7.2)); glow(74, 150, 130, 0.45 + 0.25 * k); kiosk(74, 218, 1.12, now, { shut: 1, a: 1 }); arcs(120, 172, now, GOLD, 1, 60, 0.1, 0.5); arcs(120, 172, now + 0.5, GOLD, 0.7, 44, 0.1, 0.5);
      [[154, 206], [180, 212], [206, 204], [232, 212], [258, 206], [150, 222], [284, 212]].forEach(([x, y], n) => { const u = ease(cl(k * 1.8 - (6 - n) * 0.12)), a = 1 - ramp(u, 0.88, 1); if (u > 0.05) trail((q) => [lerp(x, 362, q * u), lerp(y, 196, q * u) + 10], 1, EGYPT, 0.5 * a, 12, 1.1); egypt(lerp(x, 362, u), lerp(y, 190, u), 5, a); }); waiting(now);
    },
    wept({ s, now }) {
      // 从外面看：关着门的房子，里面一团金光，哭声一圈圈穿墙出来；院子里的埃及人停下来听；右边法老的宫里，紫光也听见了
      const k = ramp(s, 0.3, 5); sky(1); hills(170, L, R, 0.5); earth(176, '#40363c', SANDC, 0.7); pyramid(-120, 176, 0.5); for (const x of [18, 212, -60, 480]) palm(x, 188, 46, 1); pylon(326, 200, 0.62, 2); haze(326, 176, 60, 50, 0.6 * ramp(k, 0.5, 1), PHARAOH); pharaoh(326, 194, 0.8 * (0.6 + 0.4 * k), ramp(k, 0.35, 0.7));
      for (let n = 0; n < 5; n++) { const u = (now * 0.16 + n / 5) % 1, r = 24 + u * 230 * lerp(0.4, 1, k); g.beginPath(); g.ellipse(118, 176, r, r * 0.62, 0, Math.PI, TAU); ink(TEAR, 0.75 * (1 - u), 1.6); } villa(118, 218, 0.98, 0, 1); glow(118, 180, 110, 0.35);
      [[38, 234], [62, 244], [186, 238], [212, 230], [240, 242], [16, 246], [270, 232], [296, 240]].forEach(([x, y], n) => { const a = ramp(k, 0.1 + Math.abs(x - 118) / 300, 0.35 + Math.abs(x - 118) / 300); egypt(x + (x < 118 ? 1 : -1) * 8 * a, y, 4.4); if (a > 0.05) ring(x + (x < 118 ? 1 : -1) * 8 * a, y, 9, TEAR, 0.7 * a, 1.1); });
    },
    reveal({ s, now }) {
      // 帘子往两边拉开，座位上的金光走下来，走到兄弟们面前，越来越亮：眼前的人是约瑟。他们身上也映出一点金
      const o = ramp(s, 0.2, 2.6), k = ramp(s, 2.2, 6.2), x = lerp(74, 158, k), y = lerp(157, 186, k); inside(now, 0.5 + 0.5 * k); kiosk(74, 218, 1.12, now, { shut: 1 - o, who: 0 }); haze(x, y, 70 + 90 * k, 60 + 60 * k, 0.7 + 0.4 * k); if (k > 0.3) for (let n = 0; n < 28; n++) { const t = (n / 28) * TAU, q = 34 + 5 * Math.sin(now + n), b = q + (n % 2 ? 18 : 30) * ramp(k, 0.3, 1); seg(x + Math.cos(t) * q, y + Math.sin(t) * q, x + Math.cos(t) * b, y + Math.sin(t) * b, '255,232,176', 0.6, 1); }
      joseph(x, y, now, lerp(6.6, 13, k)); if (k > 0.05) trail((q) => [lerp(74, x, q), lerp(206, 226, q)], 1, GOLD, 0.7, 10, 1.5); arcs(x + 30, y, now, GOLD, ramp(s, 5, 6.6), 50, 0.2, 0.5); waiting(now, { x: 244, jx: 216, jy: 246, z: 0.86, bx: 392 }); haze(300, 240, 100, 40, 0.55 * k);
    },
    stun({ s, now }) {
      // 金光往前，兄弟们往后缩成一团挤在柱子边，光变小、发抖；带来装粮的袋子倒在地上
      const k = ramp(s, 0.2, 3.4), j = (n) => Math.sin(now * 17 + n * 2.1) * 1.3 * k; inside(now); kiosk(74, 218, 1.12, now, { shut: 0, who: 0 }); joseph(152, 200, now, 9); haze(152, 200, 90, 60, 0.8); for (let n = 0; n < 3; n++) sack(170 + n * 46, 262, 0.72, { lean: k * 1.3 });
      ten(0, 0, now, { r: lerp(4.6, 3.6, k), f: (n, [dx, dy]) => [lerp(216 + dx * 1.3, 304 + dx * 0.72, k) + j(n), lerp(222 + dy, 216 + dy * 1.2, k) + j(n + 4), 1 - 0.25 * k] }); ben(lerp(376, 392, k) + j(12), 232, now, 4);
    },
    near({ s, now }) {
      // 兄弟们一个一个走过来，在金光面前站成一个半圆，地上留下脚印
      const k = ramp(s, 0.4, 6.2); inside(now); kiosk(60, 212, 1, now, { shut: 0, who: 0 }); haze(150, 200, 120, 70, 0.8); arcs(150, 200, now, GOLD, 1 - 0.4 * k, 90, 0.1, 0.5); joseph(150, 200, now, 9);
      TEN.forEach((d, n) => { const t = -0.55 + (n / 10) * 1.9, tx = 150 + Math.cos(t) * (62 + (n % 2) * 24), ty = 206 + Math.sin(t) * 40 + (n % 2) * 4, sx = 304 + d[0] * 0.72, sy = 214 + d[1], u = ease(cl(k * 1.8 - n * 0.08)); trail((q) => [lerp(sx, tx, q * u), lerp(sy, ty, q * u) + 7], 1, LAMP, 0.45, 9, 1.3); (n === 3 ? judah : H.bro)(lerp(sx, tx, u), lerp(sy, ty, u), now, lerp(3.8, 5, u)); }); { const u = ease(cl(k * 1.5)); ben(lerp(392, 128, u), lerp(236, 240, u), now, 5); }
    },
    sold({ s, now }) {
      // 从前的事：夜里，哥哥们站在右边，面前地上二十块银子；一队骆驼往左走向埃及，小小的金光夹在中间
      const k = ramp(s, 0.2, 6.6), go = s < 6.6 ? now * 4.6 : 0; sky(1); moon(64, 44, 0.9); pyramid(-20, 172, 0.36, 0.7); hills(170, L, R, 0.7); earth(174, '#39313a', SANDC, 0.6); for (const [x, y] of [[150, 190], [250, 188], [-60, 196], [420, 190]]) H.shrub(x, y, 1); road([[L, 236], [100, 226, 420, 236]], 13);
      const x = lerp(196, 92, k); camel(x - 62, 236, 0.66, go, 1, -1); camel(x + 62, 238, 0.66, go, 1, -1);  haze(x, 228, 40, 26, 0.9); path([[x - 26, 206], [x - 10, 216], [x, 226]]); ink(WOOD, 0.9, 1.3); lad(x, 228, now, 4.6); trail((q) => [lerp(300, x, q), 246], 1, GOLD, 0.6, 18, 1.4);
      ten(302, 192, now, { z: 0.84, r: 4 }); for (let n = 0; n < 20; n++) silver(286 + (n % 10) * 11 + Math.floor(n / 10) * 4, 246 + Math.floor(n / 10) * 10, 1.35, 1, 1, n);
    },
    ahead({ s, now }) {
      // 上帝的光在上面，金光走在前头，从右边的迦南走到左边的埃及；他一到，粮仓一座座立起来
      const k = ramp(s, 0.2, 5.4), b = ramp(s, 3.4, 7.4); sky(1); hills(166, L, R, 0.7); earth(170, '#33343c', SANDC, 0.6); glory(lerp(290, 130, k), 48, 1, now, 54); road([[60, 226], [160, 216, 240, 236], [340, 250, R, 226]], 8); longTent(350, 206, 0.86, 0.5); ten(0, 0, now, { r: 3, a: 0.7, f: (n, [dx, dy]) => [318 + dx * 0.55, 226 + dy * 0.7] }); jacob(372, 216, now, 4.4, 0.8);
      const F = along([[308, 240], [250, 236], [190, 224], [120, 222]]); trail(F, k, GOLD, 0.9, 30, 1.7); const [x, y] = F(k); for (let n = 0; n < 4; n++) { const a = ramp(b, n * 0.2, n * 0.2 + 0.4); if (!n && b > 0.04) see(cl(b * 5), () => storeCity(62, 208, 0.72, b, b)); } pylon(-60, 200, 0.5, 1); lad(x, y - 2, now, 6.6, 1 - b); joseph(x, y - 2, now, 6.6, b);
    },
    years({ s, now }) {
      // 七块田，一块一年。左边两块已经枯了；后面五块还绿着，也一块一块枯下去
      const k = ramp(s, 0.8, 7); sky(0.4); dawn(0.75); sun(200, 52, 16, now); hills(140, L, R, 0.6); earth(146, '#4c3a2f', SANDC, 0.7);
      for (let n = -8; n < 15; n++) { const x0 = 200 + (n - 3.5) * 40, x1 = 200 + (n - 3.5) * 58, d = n < 2 ? 1 : n > 6 ? 1 : ramp(k, (n - 2) * 0.17, (n - 2) * 0.17 + 0.28); const inn = n >= 0 && n < 7; quad([[x0 + 3, 160], [x0 + 37, 160], [x1 + 53, 252], [x1 + 4, 252]], d > 0.5 ? '#5a4432' : '#30523c', inn ? (d > 0.5 ? '186,146,100' : GREEN) : SANDC, inn ? 1 : 0.25, inn ? 1.5 : 0.8); if (!inn) continue;
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const u = (r + 0.8) / 4, x = lerp(lerp(x0 + 9, x0 + 31, c / 2), lerp(x1 + 13, x1 + 44, c / 2), u); wheat(x, 160 + u * 88, 0.75 + u * 0.4, now, d, c + r); } if (d > 0.4) for (let r = 0; r < 3; r++) { const u = 0.3 + r * 0.3, xa = lerp(x0 + 3, x1 + 4, u), xb = lerp(x0 + 37, x1 + 53, u); path([[xa, 160 + u * 92], [lerp(xa, xb, 0.35), 164 + u * 92], [lerp(xa, xb, 0.6), 157 + u * 92], [xb, 161 + u * 92]]); ink('30,18,14', 0.85 * d, 1.4); } }
    },
    remnant({ s, now }) {
      // 干裂的大地上，远近的帐篷和村子一处处暗下去；只有约瑟的粮仓这一圈，灯亮着，人越聚越多
      const k = ramp(s, 0.4, 6); sky(1); hills(134, L, R, 0.6); earth(138, '#3a2f30', SANDC, 0.45); for (let m = 0; m < 5; m++) for (let n = 0; n < 11; n++) { const y = 152 + m * 24, x = 200 + (n - 5) * 66 + (m % 2) * 30 + (Q[m * 11 + n] - 0.5) * 18; if (Math.hypot(x - 200, (y - 200) * 1.7) < 112) continue; const a = 1 - ramp(k, Q[m * 11 + n + 60] * 0.7, Q[m * 11 + n + 60] * 0.7 + 0.25); H.tent(x, y, 0.8 + m * 0.1, 0.9 * a, 0.35 + 0.65 * a); path([[x - 26, y + 9], [x - 8, y + 12], [x + 4, y + 8], [x + 24, y + 12]]); ink('20,12,12', 0.8 * (1 - a), 1.4); }
      haze(200, 206, 150, 74, 0.9); ell(200, 208, 104, 46); ink(GOLD, 0.7, 1.4); storeCity(200, 196, 0.66, 1, 1); const N = 34; for (let n = 0; n < N; n++) { const t = n * 2.4, d = 0.42 + 0.5 * Math.sqrt((n + 1) / N), tx = 200 + Math.cos(t) * 98 * d, ty = 214 + Math.sin(t) * 34 * d, u = ease(cl(k * 1.6 - n * 0.016)), o = 1 + (1 - u) * 1.9, px = 200 + (tx - 200) * o, py = 214 + (ty - 214) * o; if (ty < 200) continue; light(px, py, 3.2, n === 3 ? JACOB : n === 7 ? BEN : LAMP, 0.3 + 0.7 * u); } joseph(200, 214, now, 7);
    },
    lord({ s, now }) {
      // 埃及全地：一条大河，两岸的城。法老（紫）和约瑟（金）一起在宫门前；金光一圈圈出去，两岸的城一座座亮起来
      const k = ramp(s, 0.3, 6.4), f = k * 430; sky(1); hills(104, L, R, 0.7); earth(108, '#2f3f3a', GREEN, 0.5); river(bend([[250, 108, 3], [276, 140, 8], [232, 180, 13], [268, 226, 20], [244, 300, 30]], 12), now);
      for (let m = 0; m < 5; m++) for (let n = 0; n < 12; n++) { const y = 128 + m * 27, x = 214 + (n - 5.5) * 70 + (m % 2) * 28 + (Q[m * 12 + n] - 0.5) * 20; if (Math.abs(x - 252) < 42 || Math.hypot(x - 130, (y - 206) * 1.5) < 76) continue; const a = cl((f - Math.hypot(x - 130, (y - 206) * 2)) / 40); village(x, y, 0.62 + m * 0.1, 3, m * 12 + n, 0.28 + 0.72 * a); if (a > 0.05) haze(x, y - 5, 28, 14, 0.7 * a); for (const e of [-9, 3, 12]) light(x + e, y + 6, 1.8, EGYPT, 0.25 + 0.75 * a); } for (let m = 0; m < 4; m++) { const q = f - m * 50; if (q > 20) { ell(130, 206, q, q * 0.42); ink(GOLD, 0.45 * (1 - q / 480), 1.5); } }
      pylon(130, 208, 0.62, 2); haze(130, 226, 90, 40, 0.8); pharaoh(104, 228, 1.05); joseph(150, 226, now, 7.4);
    },
    tell({ s, now }) {
      // 左边埃及，金光在宫门前说话；一串口信似的小光沿着长路往右走，一直走到迦南，父亲的帐篷亮起来
      const k = ramp(s, 0.4, 6.8); sky(1); moon(336, 40, 0.7); hills(156, L, R, 0.9); earth(160, '#33333c', SANDC, 0.6); pylon(44, 196, 0.56, 2); for (const x of [-20, 106]) palm(x, 200, 40, 1); road([[56, 220], [140, 262, 230, 226], [290, 204, 356, 220]], 8); const F = along([[74, 224], [120, 238], [170, 238], [230, 226], [280, 213], [318, 214]]); trail(F, k, GOLD, 0.95, 34, 1.9); for (let n = 0; n < 5; n++) { const u = k - n * 0.045; if (u <= 0) continue; const [x, y] = F(u); light(x, y - 3, 3.4, n === 1 ? JUDAH : LAMP, 1); }
      const a = ramp(k, 0.8, 1); longTent(352, 204, 1.05, 0.15 + 0.8 * a); haze(352, 200, 70 * a, 40 * a, 0.8 * a, JACOB); jacob(352, 214, now, 6, 0.6 + 0.4 * a); joseph(64, 216, now, 7.2); arcs(70, 214, now, GOLD, 1, 60, 0.15, 0.5);
    },
    goshen({ s, now }) {
      // 歌珊的绿草地，羊和牛走进来吃草，帐篷一顶顶支起来，就在埃及城门旁边；金光站在中间
      const k = ramp(s, 0.2, 6), go = s < 6 ? now * 5 : 0; H.goshen(now); pylon(28, 188, 0.5, 2); const X = (n) => (1 - ease(cl(k * 1.7 - n * 0.09))) * 240; [[216, 204], [270, 198], [330, 206], [382, 200], [460, 206], [540, 202]].forEach(([x, y], n) => { const a = ramp(k, 0.1 + n * 0.09, 0.4 + n * 0.09); see(a, () => longTent(x, y, 0.62 * (0.5 + 0.5 * a), 0.9)); });
      for (const [n, x, y] of [[0, 150, 236], [1, 180, 246], [2, 212, 242], [3, 126, 250], [4, 248, 252], [5, 356, 244], [6, 386, 252]]) sheep(x + X(n), y, 0.56, X(n) > 3 ? go : 0, X(n) > 3 ? 0 : 0.8 + 0.2 * Math.sin(now + n)); ox(316 + X(5), 262, 0.52, X(5) > 3 ? go : 0); ox(436 + X(6), 256, 0.52, 0); joseph(96, 214, now, 7); jacob(244 + X(2) * 0.6, 216, now, 6.4); for (let n = 0; n < 9; n++) light(264 + n * 12 + X(3) * 0.7, 214 + (n % 3) * 5, 2.8, n === 4 ? BEN : LAMP, 1); arcs(100, 212, now, GOLD, 0.8, 60, 0, 0.4);
    },
    feed({ s, now }) {
      // 五座粮仓，一座一年：一座接一座打开，麦子流下来装满筐子；一家人的灯围在前面
      const k = ramp(s, 0.4, 7), W = [48, 124, 200, 276, 352]; sky(1); hills(150, L, R, 0.6); earth(156, '#3a3238', SANDC, 0.6); for (const x of [-110, -30, 430, 510]) silo(x, 200, 1.1, 0); W.forEach((x, n) => { const a = ramp(k, n * 0.17, n * 0.17 + 0.12), f = ramp(k, n * 0.17 + 0.04, n * 0.17 + 0.3); silo(x, 204, 1.42, 1); if (a > 0) { haze(x, 190, 40, 40, 0.7 * a); box(x - 6, 188, 12, 16, `rgba(${GOLD},${a})`, SANDC, 1, 1.2); for (let i = 0; i < 9; i++) { const u = (now * 0.7 + i / 9) % 1; if (a > 0.6) { ell(x + Math.sin(i * 2.6) * 3, 203 + u * 18, 1.5, 1.1); fill(`rgba(${WHEAT},${1 - u * 0.3})`); } } } if (f > 0.02) { shape([[x - 21 * f, 230], [x, 230 - 24 * f, x + 21 * f, 230]]); g.closePath(); fill('#c8963e'); ink('255,232,170', 1, 1.1); } else basket(x, 230, 0.9, '#2a2028'); });
      for (let n = 0; n < 26; n++) light(28 + n * 14 + (Q[n] - 0.5) * 6, 244 + (n % 3) * 6, 2.7, n === 14 ? BEN : LAMP, 0.35 + 0.65 * cl(k * 6 - (n / 26) * 5)); jacob(200, 246, now, 6);
    },
    mouth({ s, now }) {
      // 兄弟们亲眼看见的：左边是约瑟在埃及的荣耀，宫门、双马的车、粮仓，一样样亮出来；金光自己开口，弟弟（淡绿）离他最近
      const k = ramp(s, 0.2, 4.6); sky(0.8); dawn(0.4); hills(160, L, R, 0.6); earth(164, '#40373c', SANDC, 0.6); see(0.25 + 0.75 * ramp(k, 0, 0.4), () => pylon(70, 188, 0.66, 2)); see(ramp(k, 0.2, 0.6), () => { storeCity(186, 190, 0.6, 1, 1); storeCity(-60, 190, 0.6, 1, 1); }); see(ramp(k, 0.4, 0.8), () => chariot(44, 238, 0.6, 0, 1)); haze(80, 196, 150 * k, 70 * k, 0.6 * k);
      joseph(200, 218, now, 9); arcs(206, 216, now, GOLD, 1, 80, 0, 0.6); ben(246, 226, now, 6); ten(284, 214, now, { z: 1 });
    },
    hug({ s, now }) {
      // 近看：金光和淡绿的光从两边靠近，贴在一起，合成一片光；眼泪一滴滴落下
      const k = ramp(s, 0.3, 3.6), x = 200, y = 156, d = lerp(86, 9, k), v = 13 * k, a = ramp(s, 2.6, 4); inside(now, 1); kiosk(66, 200, 0.92, now, { shut: 0, who: 0 }); haze(x, y, 150 * k + 30, 110 * k + 20, 1.1 * k + 0.2); haze(x + d, y, 70, 54, 0.8, BEN); const c = `255,240,190`; haze(x, y, 100 * a, 80 * a, 0.9 * a, c);
      light(x - d, y - v, 17 * (1 + 0.03 * Math.sin(now * 3)), GOLD, 1); light(x + d, y + v, 15 * (1 + 0.03 * Math.sin(now * 3 + 1)), BEN, 1); if (a < 1) { ring(x - d, y - v, 27, GOLD, 0.7 * (1 - a), 1.2); ring(x + d, y + v, 24, BEN, 0.7 * (1 - a), 1.2); } tears(x - 16, y + 14, now, a, 5, 54, 8); ten(0, 0, now, { r: 3.6, a: 0.8, f: (n) => [(n < 5 ? 26 + n * 17 : 290 + (n - 5) * 18), 240 + (n % 2) * 8] });
    },
    kiss({ s, now }) {
      // 哥哥们站成一排，金光从左走到右，一个一个贴过去；贴过的都亮了、暖了，眼泪落下；最后他们也开口说话
      const k = ramp(s, 0.2, 6.2), u = k * 9.6; inside(now, 1); kiosk(-110, 216, 1.05, now, { shut: 0, who: 0 }); const Y = 208, X = (n) => 40 + n * 35.5; for (let n = 0; n < 10; n++) { const a = cl(u - n + 0.4); haze(X(n), Y, 24, 26, 0.8 * a); (n === 3 ? judah : H.bro)(X(n), Y + (n % 2) * 5, now, 4.6 + 2.2 * a); if (a > 0.5) { ring(X(n), Y + (n % 2) * 5, 14, GOLD, 0.9 * (a - 0.5) * 2, 1.3); tears(X(n), Y + 4, now + n * 0.37, 0.8, 2, 24, 3); } if (k > 0.92) arcs(X(n), Y - 4, now + n * 0.2, LAMP, ramp(k, 0.92, 1), 34, -Math.PI / 2, 0.5); }
      const x = X(Math.min(9, u)) - 2, y = Y - 15 - Math.abs(Math.sin(u * Math.PI)) * 9; trail((q) => [lerp(26, x, q), Y + 24], 1, GOLD, 0.6, 26, 1.4); joseph(x, y, now, 8); ben(20, Y + 14, now, 5);
    },
    news({ s, now }) {
      // 法老的大殿：一点青光从门口跑进来报信；紫光亮起来，两边的臣仆也一个个亮了
      const k = ramp(s, 0.2, 3.4), b = ramp(s, 3, 6); palace(now, 0.6 + 0.4 * b); door(340, 204, 44, 76, '#33466e'); throne(150, 212, 1.15); haze(150, 166, 110 * b, 80 * b, b, PHARAOH); pharaoh(150, 166, 1.4); for (let n = 0; n < 9; n++) { const x = [24, 48, 72, 96, 206, 230, 254, 278, 302][n], y = 236 + (n % 2) * 9; egypt(x, y, 4 + 1.6 * ramp(b, n * 0.07, n * 0.07 + 0.3)); if (b > 0.2) arcs(x, y - 3, now + n * 0.23, EGYPT, 0.9 * b, 24, -Math.PI / 2, 0.5); } const x = lerp(362, 206, k); trail((q) => [lerp(362, x, q), lerp(202, 216, q)], 1, GOLD, 0.6, 16, 1.4); egypt(x, lerp(196, 210, k), 5.4); arcs(x - 6, lerp(196, 210, k), now, GOLD, 1, 42, Math.PI, 0.5);
    },
    load({ s, now }) {
      // 院子里三头驴。地上的货包一个个抬上驴背
      const k = ramp(s, 0.4, 6); sky(0.5); dawn(0.6); hills(158, L, R, 0.6); earth(162, '#4a3c38', SANDC, 0.7); pylon(46, 190, 0.56, 2); for (const x of [-60, 118, 470]) palm(x, 196, 44, 1); [[132, 236, 1], [222, 246, 1.08], [318, 238, 1]].forEach(([x, y, z], n) => { const a = ramp(k, n * 0.24, n * 0.24 + 0.4); donkey(x, y, z, 0, 0); for (const [e, h] of [[0, 14], [1, 11]]) { const bx = lerp(x - 50 + e * 16, x - 6 + e * 9, a), by = lerp(y + 4, y - 41 * z - e * 5, a) - Math.sin(Math.PI * a) * 26; K.bale(bx, by, 18, h, 1); } light(x + (a > 0.02 && a < 0.98 ? -16 : -30), y + 9, 4, n === 1 ? JUDAH : LAMP, 1); }); for (let n = 0; n < 7; n++) light(262 + n * 17, 262 - (n % 2) * 5, 3.8, LAMP, 1); egypt(74, 214, 4.6); egypt(90, 218, 4.6);
    },
    best({ s, now }) {
      // 席子上一样样摆出来：饼、葡萄、无花果、鱼、瓜、一罐油；后面是河边的熟麦田
      const k = ramp(s, 0.2, 6); day(0.6); sun(330, 54, 12, now); hills(130, L, R, 0.5); earth(134, '#355039', GREEN, 0.7); H.nile(140, 156, now); for (let n = 0; n < 46; n++) wheat(L + n * 27 + Q[n] * 8, 190 + (n % 2) * 7, 1.3, now, 0, n); quad([[48, 206], [352, 206], [384, 262], [16, 262]], '#6a5430', WHEAT, 1, 1.6); for (let n = 1; n < 7; n++) seg(48 - n * 4.4, 206 + n * 8, 352 + n * 4.4, 206 + n * 8, WHEAT, 0.3, 0.9);
      const it = (n, x, y, f) => { const a = ramp(k, n * 0.13, n * 0.13 + 0.22); if (a > 0.01) see(a, () => K.at(x, y - (1 - a) * 30, 0, f)); };
      it(0, 84, 240, () => { for (const [x, y] of [[-16, 0], [10, 2], [-3, -7]]) { ell(x, y, 17, 7); fill('#c99656'); ink('255,226,170', 1, 1.2); for (const e of [-6, 0, 6]) seg(x + e, y - 2, x + e + 3, y + 2, '120,76,40', 0.7, 1); } });
      it(1, 142, 236, () => { for (let r = 0; r < 4; r++) for (let c = 0; c < 5 - r; c++) { ell((c - (4 - r) / 2) * 8, r * 6 - 14, 4.4, 4.4); fill('#8a5aa8'); ink('222,190,244', 0.9, 0.8); } seg(0, -18, 3, -27, WOOD, 1, 2); });
      it(2, 196, 246, () => { ell(0, 0, 24, 9); fill('#6a4a2c'); ink(SANDC, 1, 1.3); for (const [x, y] of [[-12, -6], [0, -8], [12, -6], [-6, -14], [6, -14]]) { shape([[x, y - 8], [x + 6, y - 2, x + 5, y + 2], [x, y + 6, x - 5, y + 2], [x - 6, y - 2, x, y - 8]]); g.closePath(); fill('#7a3f5a'); ink('240,170,190', 1, 0.9); } });
      it(3, 252, 238, () => { for (const e of [-6, 7]) H.fish(e, e, 0.6, 0.3); }); it(4, 306, 240, () => { ell(0, -4, 21, 13); fill('#2f6a48'); ink(GREEN, 1, 1.4); for (const e of [-12, -5, 3, 11]) { g.beginPath(); g.moveTo(e, -15); g.quadraticCurveTo(e + 4, -4, e, 7); ink(GREEN, 0.7, 1.4); } }); it(5, 346, 256, () => pot(0, 0, 44)); it(6, 46, 256, () => pot(0, 0, 36, 1, '#3f5a52'));
    },
    carts({ s, now }) {
      // 埃及的牛车一辆接一辆从城门出来，往右走；车斗还是空的
      const k = ramp(s, 0.1, 7), go = s < 7 ? now * 4 : 0; day(0.55); hills(160, L, R, 0.6); earth(164, '#4a3c38', SANDC, 0.7); pylon(24, 200, 0.86, 2); palm(120, 196, 46, 1); palm(-90, 200, 50, 1); road([[24, 212], [70, 238, 170, 242], [300, 246, R, 242]], 15); for (const [d, z] of [[0, 0.86], [172, 0.82]]) { const x = lerp(110, 296, k) - d; if (x > 34) see(cl((x - 34) / 30), () => cart(x, 254, z, go)); } egypt(176, 206, 4.6); egypt(196, 210, 4.6); for (let n = 0; n < 5; n++) light(250 + n * 18, 204 + (n % 2) * 6, 4, n === 2 ? JUDAH : LAMP, 1);
    },
    goods({ s, now }) {
      // 右边是迦南的旧帐篷和旧家当：罐子、石磨、一卷席子，慢慢暗下去，留在原地；雅各一家的光往左走，左边埃及的麦田一片金绿
      const k = ramp(s, 0.4, 6.4); sky(0.8); dawn(0.35); hills(156, L, R, 0.6); earth(160, '#3b343a', SANDC, 0.6); g.save(); g.beginPath(); g.rect(L - 300, 161, 150 - L + 300, 700); g.clip(); { const q = g.createLinearGradient(40, 0, 150, 0); q.addColorStop(0, '#38583e'); q.addColorStop(1, 'rgba(56,88,62,0)'); g.fillStyle = q; g.fillRect(L - 300, 161, 150 - L + 300, 700); } g.restore(); haze(20, 200, 170 * k, 70 * k, 0.7 * k); for (let r = 0; r < 4; r++) for (let n = 0; n < 30; n++) { const x = L + n * 19 + r * 7; if (x < 126 - r * 6) wheat(x, 186 + r * 20, 1 + r * 0.15, now, 0, n); }
      see(1 - 0.62 * k, () => { longTent(318, 204, 1.2, 0.8 * (1 - k)); pot(262, 246, 34); pot(284, 252, 26); ell(326, 250, 24, 8); fill('#5a5468'); ink(PALE, 1, 1.3); ell(326, 243, 15, 6); fill('#6a6478'); ink(PALE, 1, 1.3); seg(338, 242, 344, 230, WOOD, 1, 2.4); for (const e of [0, 6, 12]) { ell(372, 250 - e, 20, 3.4); fill('#6a5430'); ink(WHEAT, 1, 1); } }); const x = lerp(240, 132, k); for (let n = 0; n < 8; n++) light(x + 22 + n * 10, 226 + (n % 3) * 7, 3.2, n === 2 ? BEN : LAMP, 1); trail((q) => [lerp(270, x, q), 240], 1, JACOB, 0.7, 16, 1.4); jacob(x, 228, now, 7);
    },
    gave({ s, now }) {
      // 约瑟的院子：一筐筐粮、一罐罐水和油，从左边的粮仓搬到车斗里，车越装越满
      const k = ramp(s, 0.3, 6.2); day(0.5); hills(160, L, R, 0.6); earth(164, '#4a3c38', SANDC, 0.7); for (const x of [-70, -10, 46]) silo(x, 204, 1.15, 1); const IT = [[-70, 0], [-54, 1], [-38, 0], [-24, 1], [-62, 0], [-46, 1], [-31, 0]], X = 282, Y = 248, z = 1.28; const lo = (n) => [IT[n][0], n > 3 ? -50 : -36];
      cart(X, Y, z, 0, 1, () => IT.forEach(([, j], n) => { const a = cl(k * 1.25 - n * 0.13) >= 0.3, [px, py] = lo(n); if (a) j ? pot(px, py + 10, 22) : grain(px, py + 10, 0.8); })); IT.forEach(([, j], n) => { const a = cl((k * 1.25 - n * 0.13) / 0.3); if (a >= 1) return; const [px, py] = lo(n), sx = 74 + (n % 4) * 20, sy = 252 - Math.floor(n / 4) * 14, tx = X + px * z, ty = Y + (py + 10) * z, x = lerp(sx, tx, a), y = lerp(sy, ty, a) - Math.sin(Math.PI * a) * 34; j ? pot(x, y, 26) : grain(x, y, 1); }); joseph(120, 206, now, 8); arcs(126, 204, now, GOLD, 0.8, 40, 0.1, 0.5); for (const [x, y] of [[176, 262], [196, 256], [390, 214]]) light(x, y, 4.2, LAMP, 1);
    },
    clothes({ s, now }) {
      // 十个哥哥每人面前放下一套叠好的衣服；便雅悯面前一层一层叠起五套，旁边一大堆碎银子，三百块
      const k = ramp(s, 0.2, 6), a = ramp(k, 0.3, 1); inside(now); joseph(200, 138, now, 8); arcs(200, 150, now, GOLD, 0.7, 30, Math.PI / 2, 0.7); haze(190, 240, 90 * a, 40 * a, 0.8 * a, BEN); ben(216, 196, now, 6.8);
      /** 一套叠好的细麻衣：软的，两头垂下来，中间鼓一点；前面织一道彩边，边上有短穗子。底边中间在 (x, y)，c 彩边的颜色，t 每件歪一点 */
      const fold = (x, y, w, h, c, t, b) => see(b, () => { const e = w / 2, q = (t % 3) - 1; for (let n = 0; n < w / 4.4; n++) seg(x - e + 5 + n * 4.4, y - 1, x - e + 4.6 + n * 4.4, y + h * 0.28, '232,222,196', 0.9, 0.9); shape([[x - e, y + 1], [x - e - 4, y - h * 0.4, x - e + 2 + q, y - h * 0.86], [x - e * 0.5, y - h * 1.12, x + q * 3, y - h], [x + e * 0.5, y - h * 1.16, x + e - 2 + q, y - h * 0.84], [x + e + 4, y - h * 0.4, x + e, y + 1.4], [x, y - 0.6, x - e, y + 1]]); g.closePath(); fill(t % 2 ? '#c4b797' : '#dcd2b8'); ink('255,248,230', 1, 1); shape([[x - e - 0.6, y - h * 0.24], [x, y - h * 0.36, x + e + 0.6, y - h * 0.22]]); ink(c, 1, 1.7); for (const u of [-0.24, 0.3]) { shape([[x + e * u, y - h * 0.92], [x + e * u + 3, y - h * 0.7, x + e * u + 1, y - h * 0.48]]); ink('132,112,86', 0.8, 0.9); } }), HEM = ['176,82,56', '58,128,140', '150,110,40', '96,78,150', '176,82,56'];
      for (let n = 0; n < 10; n++) { const m = n % 5, x = (n < 5 ? 16 : 292) + m * 23, y = 186 + (m % 2) * 9, b = ramp(k, n * 0.035, n * 0.035 + 0.2); (n === 3 ? judah : H.bro)(x, y, now, 4); if (b > 0.01) fold(x + 6, 222 + (m % 2) * 24 - (1 - b) * 10, 33, 8, HEM[n % 4], n, b); }
      for (let i = 0; i < 5; i++) { const b = ramp(a, i * 0.14, i * 0.14 + 0.25); if (b > 0.01) fold(164 + [0, 2.4, -1.6, 1.4, -0.6][i], 256 - i * 11 - (1 - b) * 16, 58 - i * 1.6, 12, HEM[i], i, b); } silver(242, 257, 0.42, Math.round(300 * a));
    },
    donkeys({ s, now }) {
      // 两排驴往右走，每排十头：上面一排驮着精致的货，下面一排驮着一筐筐粮
      const k = ramp(s, 0.1, 7), go = s < 7 ? now * 5 : 0; day(0.6); hills(140, L, R, 0.6); earth(146, '#4a3c38', SANDC, 0.7); for (const y of [186, 246]) road([[L, y], [200, y, R, y]], 9); pylon(lerp(20, -120, k), 160, 0.5, 2); for (let n = 0; n < 10; n++) { const x = lerp(-200, 24, k) + n * 38; donkey(x, 194, 0.44, go && go + n, 1); const x2 = x - 6; donkey(x2, 252, 0.48, go && go + n * 1.3, 0); for (const e of [-7, 5]) grain(x2 + e, 235, 0.62); } for (let n = 0; n < 10; n++) { const x = lerp(-200, 24, k) + n * 38; K.jar(x - 3, 174, 13, 1); }
    },
    away({ s, now }) {
      // 约瑟在城门口目送，说话的金弧线追着他们；兄弟们带着车和驴往右走远，紧紧走在一起
      const k = ramp(s, 0.1, 7), go = s < 7 ? now * 5 : 0; sky(0.6); dawn(0.5); hills(160, L, R, 0.7); earth(164, '#45393a', SANDC, 0.7); pylon(40, 198, 0.62, 2); for (const x of [-40, 104]) palm(x, 202, 42, 1); road([[50, 214], [120, 248, 210, 244], [320, 238, R, 236]], 13); joseph(76, 218, now, 8); for (let n = 0; n < 3; n++) arcs(82, 218, now + n * 0.11, GOLD, 1, 110, 0.12, 0.34); const x = lerp(130, 268, k); haze(x + 10, 236, 60, 26, 0.5); ten(0, 0, now, { r: 4, f: (n, [dx, dy]) => [x + dx * 0.5, 228 + dy * 0.7] }); ben(x - 12, 240, now, 4.4); cart(x + 126, 246, 0.6, go); donkey(x + 190, 244, 0.5, go); donkey(x + 226, 246, 0.5, go);
    },
    home({ s, now }) {
      // 迦南：山坡、大橡树、父亲的长帐篷。橙金的光在帐篷口；车和驴、兄弟们从左边走到跟前
      const k = ramp(s, 0.1, 5.6), go = s < 5.6 ? now * 5 : 0; day(0.4); for (const [x, w, h] of [[60, 260, 40], [300, 300, 54], [-160, 260, 44], [560, 300, 50]]) { shape([[x - w / 2, 168], [x - w * 0.2, 168 - h * 0.95, x, 168 - h], [x + w * 0.22, 168 - h * 0.9, x + w / 2, 168]]); g.closePath(); fill('#274348'); ink('130,190,170', 0.8, 1.1); } earth(168, '#3b3c38', SANDC, 0.6); oak(352, 212, 0.86, now); longTent(280, 216, 1.3, 0.9); jacob(280, 226, now, 7.6); road([[L, 250], [60, 250, 240, 244]], 12);
      const x = lerp(-60, 206, k); ten(0, 0, now, { r: 4.2, f: (n, [dx, dy]) => [x - dx * 0.55, 230 + dy * 0.8] }); ben(x + 12, 240, now, 4.6); cart(x - 138, 254, 0.62, go); donkey(x - 222, 252, 0.52, go); donkey(x - 260, 254, 0.52, go); arcs(x + 14, 232, now, LAMP, ramp(k, 0.8, 1), 40, -0.1, 0.5);
    },
    numb({ s, now }) {
      // 帐篷里：兄弟们的话一道道弧过来，到老人跟前就断了；橙金的光一点点褪成灰，小下去，光圈也不动了
      const k = ramp(s, 0.6, 4.6), x = 282, y = 190; g.fillStyle = '#17131f'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let n = 0; n < 60; n++) { const e = L + n * 21; seg(e, -90, e + (e - 200) * 0.04, 224, '150,110,96', 0.16, 0.8); } for (const e of [60, 340, -150, 550]) seg(e, -90, e, 226, WOOD, 1, 4); shape([[L, 4], [60, 18], [200, 2, 340, 18], [R, 4]]); ink(WOOD, 0.8, 2.4); g.fillStyle = '#2c2430'; g.fillRect(L - 300, 224, R - L + 600, 500); seg(L, 224, R, 224, SANDC, 0.7, 1.2); quad([[232, 226], [338, 226], [356, 250], [216, 250]], '#5a3a34', '226,170,130', 1, 1.3); for (const v of [232, 238, 244]) seg(228, v, 344, v, '226,170,130', 0.4, 1);
      ten(46, 206, now, { z: 0.98, r: 5 }); ben(160, 232, now, 5); for (let n = 0; n < 3; n++) { const u = (now * 0.3 + n / 3) % 1, q = 20 + u * 66; g.beginPath(); g.arc(150, y + 6, q, -0.5, 0.5); ink(GOLD, Math.sin(Math.PI * u), 1.7); } for (let n = 0; n < 5; n++) { const a = k * (0.8 - n * 0.1); path([[240 - n * 1.5, 168 + n * 11], [236 - n * 2, 173 + n * 11]]); ink(PALE, a, 1.4); }
      haze(x, y, 90 * (1 - k) + 10, 60 * (1 - k) + 8, 0.8 * (1 - k), JACOB); light(x, y, lerp(12, 6.5, k), JACOB, 1 - k); ring(x, y, lerp(22, 12, k), JACOB, 0.75 * (1 - k), 1.2); if (k > 0.02) light(x, y, 6.5, '120,124,142', k * 0.85); ring(x, y, lerp(22, 13, k), k > 0.5 ? PALE : JACOB, 0.7, 1.2); pot(376, 252, 40);
    },
    alive({ s, now }) {
      // 帐篷口外停着埃及来的牛车和驮满的驴。灰的光看见了，先亮起一点，再一圈圈亮成大大的橙金
      const k = ramp(s, 1.4, 6.6), x = 300, y = 206; day(0.25 + 0.4 * k); hills(160, L, R, 0.7); earth(166, '#3f3b3a', SANDC, 0.6); oak(24, 200, 0.7, now); longTent(320, 200, 1.7, 0.2 + 0.75 * k); cart(118, 248, 1, 0, 1, () => { for (const n of [0, 1, 2]) grain(-66 + n * 20, -32, 0.9); }); donkey(6, 252, 0.8, 0); ten(0, 0, now, { r: 3.8, f: (n, [dx, dy]) => [334 + dx * 0.6, 238 + dy * 0.7] }); ben(318, 250, now, 4.4); haze(x, y, 130 * k, 90 * k, 1.1 * k, JACOB); if (k > 0.2) for (let n = 0; n < 3; n++) { const u = (now * 0.25 + n / 3) % 1; ring(x, y, 14 + u * 60, JACOB, (1 - u) * k, 1.5); } light(x, y, 6, '120,124,142', 0.9 * (1 - k)); light(x, y, lerp(5, 13, k), JACOB, k); ring(x, y, lerp(9, 23, k), JACOB, 0.75 * k, 1.2); trail((q) => [lerp(294, 226, q), lerp(212, 226, q)], ramp(s, 0.2, 1.6), PALE, 0.7, 9, 1.3);
    },
    go({ s, now }) {
      // 老人走出帐篷，朝左边一步步走上路；路的尽头很远的地方，有一点金光亮着，那是约瑟
      const k = ramp(s, 0.3, 7); sky(1); dawn(0.3 * k); hills(150, L, R, 1); earth(154, '#34343c', SANDC, 0.6); longTent(338, 200, 1.15, 0.8); oak(396, 206, 0.7, now); const P = [[312, 218], [260, 240], [190, 238], [140, 214], [96, 188], [62, 166], [46, 157]], F = along(P); road([[330, 214], [270, 250, 190, 246], [120, 230, 70, 178], [58, 164, 46, 158]], 5); haze(46, 150, 80, 50, 0.6 + 0.6 * k); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; seg(46 + Math.cos(t) * 9, 150 + Math.sin(t) * 9, 46 + Math.cos(t) * (15 + 5 * Math.sin(now + n)), 150 + Math.sin(t) * (15 + 5 * Math.sin(now + n)), '255,232,176', 0.7, 1); } joseph(46, 150, now, 5); const u = k * 0.42, [x, y] = F(u); trail(F, 1, SANDC, 0.35, 40, 1); trail((q) => F(q * u), 1, JACOB, 1, 22, 2); haze(x, y, 60, 36, 0.8, JACOB); jacob(x, y - 4, now, 9.4); ten(0, 0, now, { r: 3.6, a: 0.85, f: (n, [dx, dy]) => [322 + dx * 0.6, 234 + dy * 0.7] }); ben(304, 246, now, 4.2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
