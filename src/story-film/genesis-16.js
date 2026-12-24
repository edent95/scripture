// 《创世记》第 16 章故事版的画面：撒莱的主意、夏甲怀孕、逃到旷野、水泉边的光、以实玛利的名字、野驴、看见我的上帝、那口井。
// 光的颜色照第 12–15 章：亚伯兰 金带光圈，撒莱 淡粉；夏甲 橙，肚子里和生下来的以实玛利 同色的小光；以后的后代 空心小圈（夏甲这一支是橙的）。
// 方向：亚伯兰的帐篷在右，埃及在左（夏甲往左逃，是往家乡走）。上帝和天使只画一团没有边的金光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { midianProps } from './exodus-2.js';
import { RND } from './genesis-9.js';
import { BRICK } from './genesis-10.js';
import { GREEN, SANDC } from './genesis-13.js';
import { vow15 } from './genesis-15.js';

export const HAGAR = '246,158,84';
const ROSE = '255,190,206';

export const BEATS = [
  { at: '她有一个埃及使女', set: 'maid', dur: 7.5, p: { on: 1 } },
  { at: '也许我能靠她得孩子', set: 'plan', dur: 8, p: { on: 1 } },
  { at: '在迦南地住满十年', set: 'given', dur: 7.5, p: { on: 1 } },
  { at: '夏甲怀了孕', set: 'womb', dur: 7.5, p: { on: 1 } },
  { at: '我受的这委屈', set: 'wrong', dur: 7.5, p: { on: 1 } },
  { at: '你看怎样好就怎样待她', set: 'leave', dur: 7, p: { on: 1 } },
  { at: '她就从撒莱面前逃走了', set: 'flee', dur: 8.5, p: { on: 1 } },
  { at: '旷野里的一处水泉旁边', set: 'spring', dur: 8, p: { on: 1 } },
  { at: '你从哪里来', set: 'roads', dur: 8, p: { on: 1 } },
  { at: '回到你的女主人那里去', set: 'roads', dur: 7.5, p: { on: 1, back: 1 } },
  { at: '多得数不过来', set: 'many', dur: 8, p: { on: 1 } },
  { at: '因为耶和华听见了她受的苦', set: 'hear', dur: 8, p: { on: 1 } },
  { at: '要像一头野驴', set: 'wild', dur: 8.5, p: { on: 1 } },
  { at: '你是看见我的上帝', set: 'seen', dur: 8.5, p: { on: 1 } },
  { at: '所以那口井叫', set: 'well', dur: 8, p: { on: 1 } },
  { at: '夏甲给亚伯兰生了一个儿子', set: 'born', dur: 8, p: { on: 1 } },
  { at: '亚伯兰八十六岁', set: 'age', dur: 8.5, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.roads = { on: 0, back: 0 };

/** 第 16 章起共用：夏甲、野驴、水泉、井 */
export const spring16 = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K, C = vow15(K), { glow, haze, rock, shape } = C, { well } = midianProps(K);
  /** 夏甲：橙光。kid 肚子里的孩子长到几成（她右下方的一点小光） */
  const hagar = (x, y, now, r = 5.4, kid = 0, a = 1) => { light(x, y, r, HAGAR, a); if (kid > 0.01) { const m = r * (1 + 0.75 * kid); light(x + m * 1.15, y + m * 1.0, r * 0.52 * kid, '255,206,150', a); } };
  /** 野驴：没有笼头、没有鞍，短短的鬃毛竖着。蹄在 y=0。t 跑的步子（0 站着） */
  const wildAss = (x, y, k, t, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '250,228,186', B = '#9a7348', run = t ? 1 : 0; for (const [lx, ph, back] of [[-23, 0.6, 1], [22, 3.4, 0], [-29, 0, 1], [28, 2.8, 0]]) { const s = Math.sin(t + ph) * run, up = Math.max(0, Math.cos(t + ph)) * 9 * run, kx = lx + s * 9 + (back ? -2 : 2), ky = -20 - up * 0.4, hx = lx + s * 20 - (back ? 1 : -1) * up * 0.4, hy = -up; for (const [c, q] of [[E, 5], ['140,102,62', 2.8]]) { path([[lx, -36], [kx, ky], [hx, hy]]); ink(c, 1, q); } seg(hx - 1, hy, hx + 4, hy, '60,42,30', 1, 3); }
    shape([[-34, -48], [-46, -50 - run * 6, -56, -40 - run * 10]]); ink('190,146,98', 1, 3.4); shape([[-56, -40 - run * 10], [-64, -36 - run * 10, -64, -28 - run * 8]]); ink('214,176,130', 1, 5);
    shape([[-34, -50], [-22, -59, -4, -54], [12, -51, 24, -56], [36, -64, 44, -80], [48, -88, 56, -84], [66, -78, 76, -66], [78, -59, 70, -58], [62, -62, 56, -64], [50, -54, 40, -40], [34, -30, 18, -30], [-4, -26, -20, -31], [-36, -30, -38, -42], [-38, -48, -34, -50]]); g.closePath(); fill(B); ink(E, 1, 1.5); shape([[-20, -33], [0, -28, 20, -32], [30, -34, 36, -40], [16, -38, 0, -37], [-14, -36, -20, -33]]); g.closePath(); fill('rgba(250,228,186,0.55)'); for (let n = 0; n < 8; n++) { const u = n / 7, mx = lerp(25, 45, u), my = lerp(-58, -84, u); seg(mx, my, mx - 5, my - 6, '70,48,32', 1, 2.6); } for (const [a, b] of [[46, -8], [52, 0]]) { shape([[a, -84], [a + b * 0.3 - 5, -96, a + b * 0.4 - 1, -106], [a + 6, -98, a + 5, -84]]); g.closePath(); fill(B); ink(E, 1, 1.2); } ell(60, -75, 1.5, 1.7); fill('#1c1410'); shape([[70, -58], [78, -59, 76, -66], [71, -66, 68, -61]]); g.closePath(); fill('rgba(250,228,186,0.8)'); });
  /** 旷野里的水泉：石头缝里涌出来的一小潭水，边上几块石头、几丛草。潭中间在 (x, y)，约 120 宽 */
  const pool = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b, w, h] of [[-34, -6, 44, 34], [0, -12, 50, 44], [36, -7, 40, 30]]) rock(a, b, w, h, '#5a5062'); const S = (d) => { shape([[-58 - d, 6], [-48, -14 - d, -14, -11 - d], [16, -8 - d, 40, -13 - d], [66 + d, -8, 60 + d, 8], [44, 22 + d, 10, 17 + d], [-30, 24 + d, -58 - d, 6]]); g.closePath(); }; S(4); fill('#6a5a48'); S(0); fill('#1f4f8a'); ink('150,206,250', 0.9, 1.2); for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; g.beginPath(); g.ellipse(2, -2, 8 + t * 34, 2 + t * 9, 0, 0, TAU); ink('190,226,255', 0.8 * (1 - t), 1.1); } for (const e of [-1, 2, 5]) seg(e, -22, e + Math.sin(now * 3 + e), -4, '190,226,255', 0.85, 1.6); });
  return { ...C, glow, hagar, pool, well, wildAss };
};

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K, C = spring16(K);
  const { abram, along, arcs, day, earth, glory, hagar, haze, longTent, oak, plant, pool, pot, prints, pylon, pyramid, range, rock, sarai, see, shape, tent, tobe, trail, well, wildAss } = C;
  const HILLS = [[60, 270, 48], [344, 280, 54], [-190, 270, 44], [590, 280, 50]], DUNES = [[90, 330, 26], [330, 300, 32], [-190, 320, 30], [600, 330, 28]];
  /** 帐篷前的地方：第 16 章开头和结尾共用 */
  const camp = (k = 0, tx = 200) => { if (k) day(k); else sky(1); range(136, HILLS, '#2c4450', '140,190,190', 0.6); earth(138, k ? '#4a4638' : '#2f3034', SANDC, 0.6); longTent(tx, 192, 1.7, 0.9); oak(-60, 206, 1, 0); oak(462, 206, 1, 0); };
  /** 旷野：干地、远处沙丘、几丛矮草 */
  const wild = (k = 0) => { if (k) day(k); else sky(1); range(152, DUNES, k ? '#6a5442' : '#3a3444', SANDC, 0.6); earth(154, k ? '#6a5238' : '#3c3432', SANDC, 0.6); for (let n = 0; n < 26; n++) { const x = L + n * 49 + RND[n + 11] * 26, y = 166 + RND[n + 40] * 118; if (n % 3) plant('grass', x, y, 0.45 + (y - 160) * 0.004, 0, n); else rock(x, y, 14 + RND[n] * 10, 8 + RND[n + 7] * 5, '#51465a'); } };
  /** 摇篮：草编的筐，里面铺着小羊毛毯，一角搭在筐外 */
  const crib = (x, y, k) => { C.crib(x, y, k); at(x, y, 0, () => { g.scale(k, k); shape([[-27, 1], [-14, -7, 2, -5], [18, -8, 27, 1], [14, 9, 0, 8], [-14, 9, -27, 1]]); g.closePath(); fill('#cfc4ae'); ink('255,246,222', 0.9, 1); shape([[10, 5], [20, 4, 28, 4], [31, 12, 26, 20], [18, 17, 11, 21], [12, 12, 10, 5]]); g.closePath(); fill('#cfc4ae'); ink('255,246,222', 0.9, 1); for (const v of [9, 13]) seg(12, v, 28, v - 1, '176,104,84', 0.9, 1.3); shape([[-22, 0], [-16, -6, -8, -2], [-10, 4, -20, 4], [-22, 3, -22, 0]]); g.closePath(); fill('#e8dfca'); ink('176,150,120', 0.8, 0.9); }); };
  const pots = (x, y, k, a = 1) => { pot(x, y, 34 * k, a); };

  return {
    maid({ now, p }) {
      // 撒莱守着一只空摇篮。远处左边是埃及的塔门；一点橙光（夏甲）从那边的路上走来，把一只水罐放在撒莱旁边
      const k = ease(p.on), F = along([[-10, 176], [40, 206], [96, 232], [152, 240]]), [x, y] = F(k); camp(0, 266); pylon(6, 146, 0.4, 1); pyramid(-70, 150, 0.34); trail(F, 1, SANDC, 0.5, 26, 1.3); prints(F, k, HAGAR, 0.9, 0.05); crib(262, 244, 0.95); sarai(318, 236, now, 6.4); pots(x + 24, y + 12, 1); hagar(x, y, now, 6.2);
    },
    plan({ now, p }) {
      // 撒莱对亚伯兰说主意：一个空心的橙圈从夏甲那里慢慢移过来，落进撒莱身边的空摇篮，摇篮亮了起来（那还只是她想的）
      const k = p.on, u = ease(cl(k * 1.4 - 0.25)), x = lerp(74, 208, u), y = lerp(228, 230, u) - Math.sin(Math.PI * u) * 60; camp(0, 200); sarai(262, 238, now, 6.4); abram(330, 230, now, 7); arcs(270, 236, now, ROSE, 1, 48, -0.08, 0.45); haze(208, 236, 54 * u, 36 * u, u, HAGAR); crib(208, 242, 0.95); hagar(74, 236, now, 6); trail((q) => { const v = q * u; return [lerp(74, 208, v), lerp(228, 230, v) - Math.sin(Math.PI * v) * 60]; }, 1, HAGAR, 0.8, 16, 1.4); tobe(x, y, 5, cl(k * 5), HAGAR);
    },
    given({ now, p }) {
      // 上面十道短线一道道亮（十年）；撒莱领着夏甲，从左边走到亚伯兰跟前，自己退开一步
      const k = p.on, u = ease(cl(k * 1.25)), b = ramp(k, 0.75, 1); camp(0, 312); for (let n = 0; n < 10; n++) { const a = ease(cl(k * 13 - n)); seg(110 + n * 20, 74, 110 + n * 20, 74 - 22 * a, '255,226,158', a, 2.6); } trail((q) => [lerp(40, lerp(40, 246, u), q), 250], 1, HAGAR, 0.6, 14, 1.4); hagar(lerp(24, 246, u), 236, now, 6); sarai(lerp(64, 278, u) - 96 * b, lerp(230, 226, b), now, 6); abram(306, 234, now, 7); haze(276, 236, 60 * b, 36 * b, 0.9 * b);
    },
    womb({ now, p }) {
      // 夏甲的光里多了一点小光，越长越大，她自己也越来越亮、越站越高；旁边撒莱的光变小、变暗，空摇篮还是空的
      const k = p.on, v = ease(k), y = lerp(236, 196, v); camp(0, 392); shape([[L - 60, 206], [-60, 196, 60, 206], [150, 214, 268, 262], [L - 60, 262]]); g.closePath(); fill('#3c4038'); ink(SANDC, 0.6, 1.1); haze(136, y, 90 * v, 64 * v, 1.1 * v, HAGAR); hagar(lerp(70, 134, v), y, now, lerp(6, 10, v), v); trail((q) => [lerp(70, lerp(70, 134, v), q), lerp(242, y + 10, q)], v, HAGAR, 0.6, 8, 1.4); crib(314, 252, 0.85); sarai(268, 244, now, lerp(6.6, 4, v)); arcs(lerp(70, 134, v) + 12, y, now, HAGAR, ramp(k, 0.5, 0.9), 60, 0.35, 0.35);
    },
    wrong({ now, p }) {
      // 撒莱的话像一道道又红又急的声浪，一道接一道打向亚伯兰，亚伯兰往后退了一步；高处一团淡淡的金光在两个人正中间
      const k = p.on, f = ramp(k, 0.45, 1), ax = lerp(262, 296, ease(k)); camp(0, 200); glory(200, 36, f, now, 44); haze(110, 234, 60, 40, k, '226,92,110'); for (let n = 0; n < 6; n++) { const t = (now * 0.32 + n / 6) % 1, x = lerp(122, ax - 20, t), a = Math.sin(Math.PI * t) * cl(k * 3), h = 12 + t * 14; shape([[x - 7, 236 - h], [x + 9, 236, x - 7, 236 + h]]); ink('255,120,144', a, 2.8); } sarai(106, 236, now, 6.8); abram(ax, 236, now, 7); hagar(18, 252, now, 5, 1); 
    },
    leave({ now, p }) {
      // 亚伯兰转身走回帐篷，帐篷里只剩他的光；外面留下撒莱和夏甲两个，撒莱往前逼近，夏甲往后缩
      const k = ease(p.on), x = lerp(230, 286, k), y = lerp(240, 184, k); camp(0, 286); trail((q) => [lerp(230, x, q), lerp(246, y + 6, q)], 1, GOLD, 0.7, 9, 1.4); abram(x, y, now, lerp(7, 5.4, k), 1 - 0.45 * k); const sx = lerp(180, 132, k), hx = lerp(92, 58, k); haze(sx, 238, 60 * k, 40 * k, k, '226,92,110'); arcs(sx - 8, 238, now, ROSE, k, 54, Math.PI, 0.5); sarai(sx, 238, now, lerp(6, 8, k)); hagar(hx, 246, now, lerp(6.4, 4.6, k), 1);
    },
    flee({ now, p }) {
      // 夏甲守着一堆重活：一只只大水罐、一捆捆柴；接着她丢下这些，趁夜往左跑进旷野，身后一长串脚印。右边帐篷越来越远
      const k = p.on, u = ease(ramp(k, 0.25, 1)), F = along([[262, 246], [204, 232], [150, 242], [100, 226], [58, 214]]), [x, y] = F(u); wild(); longTent(364, 196, 0.95, 0.9); haze(330, 226, 60 * (1 - u), 40, 1 - u, '226,92,110'); sarai(330, 222, now, 6); arcs(322, 222, now, ROSE, 1 - u, 50, Math.PI, 0.5); for (const [a, b, h] of [[276, 262, 1.05], [300, 266, 1.2], [252, 268, 0.9]]) pots(a, b, h); for (let n = 0; n < 7; n++) seg(312 + (n % 4) * 3, 262 - n * 2.6, 352 + (n % 3) * 4, 260 - n * 2.6, n % 2 ? WOODC : '150,110,70', 1, 3); for (const e of [326, 342]) { shape([[e, 265], [e - 4, 254, e + 2, 243]]); ink('90,60,36', 1, 4.4); shape([[e, 265], [e - 4, 254, e + 2, 243]]); ink(SANDC, 1, 2); } prints(F, u, HAGAR, 1.15, 0.035); if (u > 0.02 && u < 0.98) for (const q of [1, 2, 3]) light(x + q * 9, y - q, 4 - q, HAGAR, 0.5); hagar(x, y - 4, now, 6, 1); pylon(-110, 158, 0.3, 1);
    },
    spring({ now, p }) {
      // 旷野里一处水泉。夏甲一个人坐在水边，光很小；一团金光从高处慢慢下来，停在她旁边，水和她都亮了
      const k = ease(p.on), x = lerp(330, 262, k), y = lerp(-10, 172, k); wild(); for (const [a, b, h] of [[120, 214, 46], [150, 208, 36], [98, 222, 32]]) palm(a, b, h, 1); haze(210, 230, 150 * k, 60 * k, 1.1 * k); pool(200, 236, 1.05, now); glory(x, y, 0.5 + 0.5 * k, now, 38); trail((q) => [lerp(340, x, q), lerp(-40, y, q)], 1, GOLD, 0.4, 20, 1.2); prints(along([[430, 262], [370, 252], [312, 258]]), 1, HAGAR, 0.8, 0.09); hagar(296, 248, now, lerp(4.2, 6.2, k), 1);
    },
    roads({ now, p }) {
      // 她在中间的水泉边。右边来的路通到撒莱的帐篷，左边去的路通到埃及；金光在上面问，两条路一先一后显出来。第二刻：左边的路暗下去，右边的路一段段亮到帐篷，她朝右边挪了一步
      const k = p.on, b = p.back, A = along([[222, 246], [262, 236], [300, 218], [342, 200]]), E = along([[178, 246], [138, 236], [98, 216], [48, 194]]), r = ramp(k, 0.05, 0.45), e = ramp(k, 0.72, 1); wild(); glory(200, 62, 1, now, 40); pyramid(-20, 184, 0.44); pylon(50, 188, 0.44, 1 + 0.9 * b); longTent(350, 196, 0.95, 0.9); sarai(312, 188, now, 5); haze(346, 190, 80 * b, 50 * b, b);
      for (const [F, t, dim] of [[A, r, 1], [E, e, 1 - 0.75 * b]]) { path(Array.from({ length: 21 }, (_, n) => F((n / 20) * t))); ink('140,112,82', 0.75 * dim, 9); prints(F, t, HAGAR, 1 * dim, 0.09); } if (b > 0) { path(Array.from({ length: 21 }, (_, n) => A((n / 20) * b))); ink(GOLD, 0.95, 3); } pool(200, 262, 0.6, now); const [hx, hy] = A(0.22 * ease(b)); hagar(lerp(200, hx, ease(cl(b * 3))), lerp(240, hy - 4, ease(cl(b * 3))), now, 6, 1);
    },
    many({ now, p }) {
      // 水泉边，空心的橙色小圈从她脚边一圈圈往外铺，铺满整片旷野，一直到地平线，数不过来
      const k = p.on; wild(); glory(200, 40, 1, now, 44); haze(200, 220, 420 * k, 90 * k, 0.9 * k, HAGAR); for (let n = 0; n < 420; n++) { const v = RND[(n * 3 + 5) % 690], y = 158 + v * v * 128, x = L + ((n * 0.6180339) % 1) * (R - L), d = Math.hypot(x - 200, (y - 232) * 1.7); if (d < 40) continue; tobe(x, y, 1.1 + (y - 156) * 0.024, ease(cl(k * 2.9 - Math.min(d, 380) / 200)), HAGAR); } hagar(200, 232, now, 7, 1);
    },
    hear({ now, p }) {
      // 她低着的声音成了一串细光点往上升，升进高处的金光里；光应声亮起来，一道柔和的光落回她身上，她里面的那点小光也亮了
      const k = p.on, f = ramp(k, 0.4, 1); wild(); glory(200, 42, 0.35 + 0.65 * f, now, 34 + 22 * f); for (let n = 0; n < 30; n++) { const t = (now * 0.08 + n / 30) % 1; if (t > k * 1.6) continue; ell(198 + Math.sin(t * 7 + 0.6) * 9 * t + (n % 3 - 1) * 5 * t, lerp(226, 76, t), 2.1 - 0.7 * t, 2.1 - 0.7 * t); fill(`rgba(${HAGAR},${Math.min(1, 5 * t, 4 * (1 - t))})`); } haze(200, 240, 120 * f, 56 * f, 1.2 * f); for (let n = 0; n < 14; n++) { const u = (n / 14 + now * 0.07) % 1; ell(200 + Math.sin(n * 2.4) * 46, lerp(70, 236, u), 1.5, 1.5); fill(`rgba(255,240,204,${f * Math.sin(Math.PI * u)})`); } pool(82, 254, 0.7, now); hagar(196, 240, now, lerp(5, 8, f), 1); 
    },
    wild({ now, p }) {
      // 一头野驴，没有笼头也没有鞍，在旷野上自己跑，身后扬起尘土；远处一圈别人的帐篷，哪一处都没有拴住它
      const k = p.on, u = ease(k), x = lerp(-60, 206, u), run = now * 9; wild(0.6); for (const [a, b, z] of [[28, 176, 0.8], [372, 178, 0.85], [306, 168, 0.6], [100, 168, 0.6], [-130, 190, 1], [540, 192, 1]]) tent(a, b, z, 0.7); for (let n = 0; n < 16; n++) { const t = (now * 0.5 + n / 16) % 1; haze(x - 40 - t * 120 - (n % 3) * 8, 262 - t * 20 - (n % 4) * 4, 14 + t * 24, 9 + t * 13, 0.7 * (1 - t), '214,184,140'); } haze(x + 10, 220, 110, 60, 0.6, HAGAR); wildAss(x, 264, 1.15, run); for (let n = 0; n < 7; n++) { const q = ((n * 97 - now * 150) % 760 + 760) % 760 - 180; seg(q, 272 + (n % 3) * 5, q + 26, 272 + (n % 3) * 5, SANDC, 0.4, 1.2); }
    },
    seen({ now, p }) {
      // 近看水泉：她在水边低头，水面上先只映着她自己的橙光；水静下来，又映出高处那团金光，就在她的倒影旁边
      const k = p.on, f = ramp(k, 0.3, 0.95), w = 1 - 0.8 * f; wild(); glory(238, 44, 0.4 + 0.6 * f, now, 48); const S = (d) => { shape([[56 - d, 230], [66, 194 - d, 140, 196 - d], [210, 204 - d, 270, 194 - d], [336 + d, 192, 346 + d, 226], [340, 268 + d, 236, 266 + d], [84, 280 + d, 56 - d, 230]]); g.closePath(); }; S(9); fill('#6a5a48'); S(0); fill('#173e70'); ink('150,206,250', 0.9, 1.4); g.save(); S(0); g.clip(); haze(238, 238, 110 * f, 36 * f, 1.5 * f); for (let n = 0; n < 9; n++) { const y = 216 + n * 5.4, q = Math.sin((n / 8) * Math.PI) * 46 * f, j = Math.sin(now * 1.6 + n) * (2 + 5 * w); seg(238 - q + j, y, 238 + q + j, y, '255,232,170', 0.8 * f, 2.2); } for (let n = 0; n < 5; n++) { const q = 11 - Math.abs(n - 2) * 3, j = Math.sin(now * 1.8 + n) * (1 + 4 * w); seg(122 - q + j, 214 + n * 5, 122 + q + j, 214 + n * 5, HAGAR, 0.95, 3); } for (let n = 0; n < 3; n++) { const t = (now * 0.25 + n / 3) % 1; g.beginPath(); g.ellipse(306, 226, 6 + t * 34, 3 + t * 13, 0, 0, TAU); ink('190,226,255', 0.7 * (1 - t) * w, 1.2); } g.restore(); for (const [x, y, a, b] of [[44, 214, 54, 40], [66, 194, 34, 24], [352, 218, 60, 50], [330, 196, 44, 34], [372, 250, 40, 26], [30, 254, 36, 22]]) rock(x, y, a, b, '#5a5062'); for (const [x, y] of [[92, 190], [288, 188], [390, 226], [14, 224]]) plant('grass', x, y, 0.9, now, x); hagar(122, 180, now, lerp(6, 8, f), 1); arcs(130, 172, now, HAGAR, f, 70, -0.85, 0.35);
    },
    well({ now, p }) {
      // 那口井：石头围着井口，在两处地方正中间（左右各一片村子一样的棕榈与帐篷）。夏甲往右边走远了，井还留在那里，水里一直亮着金光
      const k = ease(p.on), F = along([[236, 250], [284, 236], [330, 214], [376, 192]]), [x, y] = F(k); wild(); for (const [a, b, h] of [[14, 194, 40], [40, 188, 30], [-14, 198, 34]]) palm(a, b, h, 1); for (const [a, b, z] of [[70, 192, 0.7], [-60, 204, 0.8]]) tent(a, b, z, 0.7); longTent(380, 184, 0.6, 0.9); for (const [a, b] of [[322, 188], [440, 190]]) plant('round', a, b, 0.8, now, a); glory(180, 56, 0.9 - 0.55 * k, now, 36); haze(180, 228, 110, 56, 0.5 + 0.8 * k); well(180, 240, 1.3, now); for (let n = 0; n < 5; n++) { const t = (now * 0.18 + n / 5) % 1; ell(180 + Math.sin(n * 2.1) * 24, lerp(238, 176, t), 1.7, 1.7); fill(`rgba(255,232,170,${k * Math.sin(Math.PI * t)})`); } haze(180, 240, 34 * k, 10 * k, 1.6 * k); prints(F, k, HAGAR, 1, 0.06); hagar(x, y - 4, now, lerp(6.4, 4.4, k), 1);
    },
    born({ now, p }) {
      // 天亮了，帐篷前。那只空摇篮里亮起一点橙色的小光：以实玛利。夏甲在旁边，亚伯兰走过来，对着孩子说出名字
      const k = p.on, b = ramp(k, 0.1, 0.5), c = ramp(k, 0.62, 1); camp(0.35 + 0.35 * k, 200); haze(200, 234, 90 * b, 54 * b, 1.3 * b, HAGAR); crib(200, 240, 1.15); light(200, 234, 6.5 * b, HAGAR, b); hagar(136, 240, now, 6.6); const ax = lerp(356, 262, c); trail((q) => [lerp(356, ax, q), 252], 1, GOLD, 0.6, 9, 1.4); abram(ax, 236, now, 7); arcs(ax - 8, 236, now, GOLD, ramp(k, 0.85, 1), 44, Math.PI, 0.4); sarai(56, 250, now, 5);
    },
    age({ now, p }) {
      // 上面八十六道短线：先是淡淡的七十五道（离开哈兰以前），再一道道亮起十一道金的。底下亚伯兰走到摇篮旁边坐下，摇篮里那点橙光亮亮的
      const k = p.on, m = ease(k), n2 = 75 + 11 * ramp(k, 0.25, 0.95); camp(0.5, 316); for (let n = 0; n < 86; n++) { const old = n < 75, a = old ? cl(k * 8 - n / 25) : cl(n2 - n), row = Math.floor(n / 30), x = 57 + (n % 30) * 9.6 + Math.floor((n % 30) / 10) * 6 - 4, y = 26 + row * 21; if (a > 0) seg(x, y + 8, x, y + 8 - 15 * a, old ? PALE : '255,214,120', old ? 0.6 * a : a, old ? 1.5 : 2.8); } haze(150, 236, 60 + 40 * m, 40 + 20 * m, 0.5 + 0.9 * m, HAGAR); crib(150, 244, 1.1); light(150, 238, 4 + 2.5 * m, HAGAR, 1); const x = lerp(300, 206, ease(cl(k * 1.6))); trail((q) => [lerp(300, x, q), 254], 1, GOLD, 0.6, 9, 1.4); abram(x, 236, now, 7); hagar(88, 246, now, 5.6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
