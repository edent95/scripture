// 《申命记》第 32 章故事版的画面：摩西的歌。像雨水的话、磐石、旷野里找到他、鹰背着雏鹰、岩石里的蜜、火和箭、毒葡萄、封起来的库房、不是一句空话、上尼波山。
// 光色照第 1、23 章：摩西 金加杖，约书亚 天蓝，百姓 蓝白，亚伦 米白，敌人 暗红。上帝没有样子，只有光；歌里说他像磐石、像鹰，就画磐石和鹰。
// 鹰用第 23 章的 W.eagle；磐石 rock() 有棱角、有层理，不是圆顶。
import { GOLD, L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CREAM, FOE, JOSHUA, LEAF, PRIEST, SAND, WOOD, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(3207); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '他先叫天和地来听', set: 'rain', dur: 8, p: {} },
  { at: '他是磐石', set: 'rock', dur: 8, p: {} },
  { at: '是乖僻弯曲的一代', set: 'crooked', dur: 7.5, p: {} },
  { at: '你要回想古时的日子', set: 'ask', dur: 8, p: {} },
  { at: '他在旷野之地找到了他', set: 'found', dur: 8, p: {} },
  { at: '像鹰搅动自己的窝', set: 'eagle', dur: 10, p: {} },
  { at: '让他从岩石里吸蜜', set: 'honey', dur: 8, p: {} },
  { at: '可是百姓吃胖了', set: 'fat', dur: 8, p: {} },
  { at: '他的怒气像火', set: 'fire', dur: 8, p: {} },
  { at: '把我的箭向他们射光', set: 'arrows', dur: 8, p: {} },
  { at: '叫世上再没有人记得他们', set: 'scatter', dur: 7.5, p: {} },
  { at: '一个人怎能追赶一千人', set: 'chase', dur: 7.5, p: {} },
  { at: '他们像一棵坏葡萄树', set: 'vine', dur: 7.5, p: {} },
  { at: '封在我的库房里', set: 'sealed', dur: 7.5, p: {} },
  { at: '等到百姓的力气用尽了', set: 'where', dur: 8, p: {} },
  { at: '只有我是那一位', set: 'alive', dur: 8, p: {} },
  { at: '歌的最后一句是欢呼', set: 'rejoice', dur: 8, p: {} },
  { at: '要把这些话放在心上', set: 'life', dur: 8, p: {} },
  { at: '上帝叫摩西上尼波山去', set: 'meribah', dur: 8.5, p: {} },
  { at: '那地你只能从对面', set: 'distance', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = late(K), { M, J, X, beam, bend, dusk, fade, glow, one, quad, shape, eagle } = W;
  /** 磐石：一整块有棱角的山岩，(x,y) 底边正中，k=1 约宽 230 高 150 */
  const rock = (x, y, k, lit = 0.5) => at(x, y, 0, () => {
    g.scale(k, k); const E = '236,214,176';
    path([[-118, 0], [-112, -46], [-92, -62], [-86, -104], [-52, -118], [-40, -146], [18, -152], [34, -128], [66, -122], [78, -78], [106, -64], [118, 0]]); g.closePath(); fill('#544a55'); ink(E, 1, 1.8 / k);
    for (const [P, c] of [[[[-86, -104], [-52, -118], [-44, -60], [-58, 0], [-118, 0], [-112, -46], [-92, -62]], 'rgba(20,16,30,0.35)'], [[[-40, -146], [18, -152], [34, -128], [10, -84], [-30, -92]], `rgba(255,222,160,${0.14 + 0.24 * lit})`], [[[66, -122], [78, -78], [106, -64], [118, 0], [62, 0], [48, -70]], 'rgba(20,16,30,0.24)']]) { path(P); g.closePath(); fill(c); ink(E, 0.4, 1 / k); }
    for (let n = 0; n < 16; n++) { const u = -84 + RND[n] * 150, v = -8 - RND[n + 20] * 100; path([[u, v], [u + 9, v - 3], [u + 17, v + 2]]); ink('24,18,30', 0.7, 1.3); }
  });
  /** 雏鹰：一团绒毛，露着头和嘴 */
  const chick = (x, y, k, now, f = 0) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { shape([[e * 5, -8], [e * (12 + 8 * f), -12 - 9 * f, e * (15 + 11 * f), -5 - 11 * f], [e * 11, 0, e * 4, 1]]); g.closePath(); fill('#b9a68c'); ink(CREAM, 1, 1); } ell(0, -6, 9, 9.5); fill('#d8c8ae'); ink(CREAM, 1, 1); ell(0, -18 + Math.sin(now * 3 + x) * 0.8, 6.4, 6); fill('#e6d8c0'); ink(CREAM, 1, 1); ell(2.6, -19 + Math.sin(now * 3 + x) * 0.8, 1.1, 1.2); fill('#1c1420'); path([[5.6, -20], [11, -17], [5.4, -15.6]]); g.closePath(); fill('#e8b048'); });
  /** 山岩上的窝：树枝搭的 */
  const nest = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-46, -10], [-40, 10, 0, 12], [40, 10, 46, -10]]); g.closePath(); fill('#4a3428'); for (let n = 0; n < 46; n++) { const u = -42 + RND[n + 300] * 78, v = -10 + RND[n + 350] * 17 * (1 - Math.abs(u) / 60), d = (RND[n + 400] - 0.5) * 9; seg(u - 8, v - d, u + 12, v + d, n % 3 ? '166,122,78' : '206,162,104', 1, 1.7); } });
  return {
    rain({ s, now }) {
      // 细雨轻轻落下，草一根根长高、挂上水珠；摩西站在草地上
      const k = ramp(s, 0.6, 6.4); J.day(0.3); J.ridge(150, 44, { c: '#2a3c4c', seed: 3 }); J.ground(150, '#274638'); X.cloud(90, 24, 180, 34, now, 0.4); X.cloud(320, 26, 180, 34, now, 0.4); M.moses(110, 196, 1.7); for (let n = 0; n < 170; n++) { const x = L + ((n + RND[n]) / 170) * (R - L), y = 214 + RND[n + 200] * 48, h = 9 + 34 * k * (0.6 + RND[n + 400] * 0.6), w = Math.sin(now * 1.2 + n) * 2; for (const e of [-0.35, 0.1, 0.5]) shape([[x, y], [x + e * 4, y - h * 0.6, x + e * h * 0.5 + w, y - h * (1 - Math.abs(e) * 0.3)]]), ink(n % 3 ? LEAF : '126,196,142', 1, 1.4); if (n % 3 === 0 && k > 0.4) { ell(x + 0.05 * h + w, y - h, 2, 2.4); fill(`rgba(226,242,255,${k})`); } } for (let n = 0; n < 120; n++) { const t = (now * 0.55 + RND[n + 600]) % 1, x = L + RND[n + 760] * (R - L), y = lerp(46, 236, t); seg(x, y, x - 1, y + 6, '190,220,255', 0.7 * ramp(s, 0.3, 1.4), 1.2); }
    },
    rock({ s, now }) {
      // 海浪一次次扑上来，在一大块山岩前面碎成水花；山岩一动不动，几点光靠在它背后，稳稳的
      const k = ramp(s, 0, 2); sky(0.9); glow(230, 90, 200, 0.35 + 0.35 * k, GOLD); K.water(0, 8, 0.03, 172); quad([[196, 300], [214, 224], [R, 212], [R, 300]], '#4a4048', SAND, 0.8, 1.3); rock(224, 238, 1.05, 0.5 + 0.5 * k); for (const [x, y] of [[344, 236], [364, 246], [384, 234], [352, 256]]) one(x, y, LAMP, 6.4, 0.5 + 0.5 * k, now); const t = (s * 0.32) % 1, w = lerp(-160, 92, cl(t * 1.7)), h = 34 + 22 * Math.sin(Math.PI * cl(t * 1.5)); if (t < 0.6) { shape([[w - 110, 240], [w - 50, 232, w - 12, 240 - h], [w + 18, 236 - h, w + 20, 250 - h * 0.6], [w + 4, 244 - h * 0.6, w + 10, 262], [w - 40, 270, w - 110, 262]]); g.closePath(); fill('#1c4474'); ink(LAMP, 1, 1.4); for (let n = 1; n < 4; n++) { shape([[w - 96 + n * 6, 246 + n * 4], [w - 46, 238 + n * 5, w - 14 - n * 4, 244 - h * (1 - n * 0.24)]]); ink(LAMP, 0.55, 1.1); } } if (t > 0.5) for (let n = 0; n < 40; n++) { const q = (t - 0.5) * 2, a = -Math.PI / 2 - RND[n] * 1.3 + 0.2, d = q * (50 + RND[n + 50] * 80); ell(106 + Math.cos(a) * d, 226 + Math.sin(a) * d + q * q * 60, 2.6, 2.6); fill(`rgba(226,240,255,${1 - q})`); } for (let n = 0; n < 9; n++) { const x = 40 + n * 12; shape([[x, 252 + (n % 2) * 6], [x + 6, 247 + (n % 2) * 6, x + 12, 252 + (n % 2) * 6]]); ink(LAMP, 0.7, 1.3); }
    },
    crooked({ s, now }) {
      // 一条直直的亮路往前去；众人走着走着歪出去，绕成乱七八糟的弯，离路越来越远
      const k = ramp(s, 0.2, 6.6); dusk(now, 0.15, 140, '#332c36', 6); path([[190, 141], [210, 141], [262, 300], [138, 300]]); g.closePath(); fill('rgba(255,214,130,0.3)'); ink(GOLD, 0.8, 1.4); glow(200, 130, 120, 0.7, GOLD); [[[200, 262], [180, 240], [96, 236], [120, 200], [40, 214], [60, 176], [-30, 184]], [[204, 262], [226, 236], [300, 246], [276, 206], [350, 214], [326, 178], [420, 186]], [[198, 268], [150, 256], [80, 258], [40, 236], [-20, 250]], [[206, 268], [260, 262], [330, 260], [366, 236], [430, 246]]].forEach((B, i) => { const P = bend(B); M.prints(P, k * 0.9, '176,170,190', 0.9, 0.04); for (let n = 0; n < 7; n++) { const [x, y] = P(cl(k * 0.95 - n * 0.1 * k)); light(x + (RND[n + i * 9] - 0.5) * 30, y + (RND[n + i * 9 + 40] - 0.5) * 18, 4.6, LAMP, lerp(1, 0.6, k)); } });
    },
    ask({ s, now }) {
      // 火堆旁老人对着孩子讲；讲的事从他头上一幕幕浮出来：一片片地分给各国，中间留了一块亮着
      const k = ramp(s, 0.6, 5.6), v = ramp(s, 4.6, 6.6); J.day(0.02); X.earth(196, '#2c2636', SAND, 0.4); glow(200, 90, 170, 0.35 * k, GOLD); const C = ['#5c4a52', '#4a5548', '#5a5238', '#465064', '#56465e', '#4c5a58', '#62503e', '#504a66']; for (let r = 0, i = 0; r < 3; r++) for (let c = 0; c < 5; c++, i++) { const mid = r === 1 && c === 2, q = mid ? v : cl(k * 1.7 - i * 0.05), J1 = (a, b) => [60 + a * 56 + (RND[a * 7 + b + 40] - 0.5) * 24, 20 + b * 44 + (RND[a * 5 + b + 90] - 0.5) * 18]; if (q > 0) fade(q, () => { path([J1(c, r), J1(c + 1, r), J1(c + 1, r + 1), J1(c, r + 1)]); g.closePath(); fill(mid ? '#d8a648' : C[(i * 3) % 8]); ink(mid ? '255,240,200' : SAND, mid ? 1 : 0.6, mid ? 2 : 1); M.hamlet(88 + c * 56, 50 + r * 44, 0.34, '255,206,122', mid ? 1 : 0.5); }); } glow(200, 86, 60, 0.7 * v, GOLD); X.fire(200, 236, 0.6, now); one(140, 226, '236,220,200', 9, 1, now); for (const [x, y] of [[248, 236], [268, 244], [290, 232]]) one(x, y, LAMP, 4.4, 1, now); for (let n = 0; n < 20; n++) { const t = (now * 0.3 + RND[n + 200]) % 1; ell(146 + t * 30 + Math.sin(t * 6 + n) * 6, 214 - t * 60, 1.7, 1.7); fill(`rgba(255,226,150,${Math.sin(Math.PI * t) * 0.9})`); }
    },
    found({ s, now }) {
      // 荒凉的旷野，远处几对野兽的影子；很小很暗的一点光缩在中间；一圈光绕着它转，把它围住，它亮了
      const k = ramp(s, 0.8, 4.6); M.wild(142, now, { k: 0.06 }); for (const [x, y, e] of [[40, 176, 1], [372, 180, -1], [-90, 184, 1]]) at(x, y, 0, () => { g.scale(e * 0.9, 0.9); for (const u of [-14, -10, 9, 13]) seg(u, -12, u + (u % 2 ? 1.5 : -1), 0, '92,80,92', 1, 2.4); path([[-17, -20], [-26, -14], [-29, -4]]); ink('92,80,92', 1, 3.2); path([[-18, -21], [-6, -22], [8, -23], [13, -30], [15, -38], [18, -33], [27, -30], [27, -27], [20, -25], [17, -15], [8, -10], [-6, -13], [-16, -10], [-19, -15]]); g.closePath(); fill('#3a3040'); ink('170,150,160', 1 - 0.6 * k, 1.2); }); for (let n = 0; n < 40; n++) { const t = (now * 0.12 + n / 40) % 1, a = t * TAU, u = cl(k * 1.5 - RND[n] * 0.5), d = lerp(240, 70, u) * (0.86 + 0.34 * RND[n + 60]); if (u > 0) for (let m = 0; m < 3; m++) { ell(200 + Math.cos(a - m * 0.04) * d, 222 + Math.sin(a - m * 0.04) * d * 0.36, 2.5 - m * 0.6, 2.2 - m * 0.6); fill(`rgba(255,224,146,${u * (0.95 - m * 0.3)})`); } } glow(200, 222, 110, 0.85 * k, GOLD); one(200, 222, LAMP, lerp(5, 8.6, k), lerp(0.4, 1, k), now);
    },
    eagle({ s, now }) {
      // 山岩上的窝，三只雏鹰；大鹰从上面盘旋下来，扇着翅膀搅动窝；一只雏鹰掉出去，大鹰飞到它底下接住，背着它飞上高天
      const u = ramp(s, 6, 9.4), dn = ramp(s, 0, 2.2), fall = ramp(s, 3.4, 5), get = ramp(s, 4.2, 5.6); J.day(0.45); X.cloud(330, 40, 120, 26, now, 0.5); X.cloud(30, 66, 110, 24, now, 0.4); J.ridge(250, 60, { c: '#2a3450', seed: 5 });
      const O = u * 70; at(0, O, 0, () => { path([[L, 330], [L, 232], [-60, 222], [-20, 206], [30, 204], [52, 190], [96, 188], [148, 192], [156, 214], [146, 246], [166, 280], [160, 420], [L, 420]]); g.closePath(); fill('#4a4250'); ink(SAND, 1, 1.7); for (let n = 0; n < 16; n++) { const x = -120 + RND[n + 500] * 250, y = 214 + RND[n + 520] * 60; path([[x, y], [x + 12, y + 3], [x + 20, y - 2]]); ink('24,18,30', 0.8, 1.3); } const j = s > 1.8 && s < 3.6 ? Math.sin(now * 16) * 1.6 : 0; at(j, 0, j * 0.012, () => { for (const x of [74, 98]) chick(x, 182, 0.95, now, 0.2 + 0.3 * Math.abs(j)); if (fall <= 0) chick(122, 182, 0.95, now, 0.2 + 0.5 * Math.abs(j)); nest(98, 186, 1.05); }); });
      const f = Math.sin(now * (u > 0.1 ? 4 : 6)) * 0.55 + 0.25; let x, y; if (get <= 0) { x = lerp(300, 128, dn) + Math.sin(now * 0.9) * 8; y = lerp(-10, 96, dn) + Math.sin(now * 1.7) * 4; } else { x = lerp(lerp(128, 236, get), 212, u); y = lerp(lerp(96, 214, get) - Math.sin(Math.PI * get) * -8, 128, u); }
      const big = lerp(0.9, 1.3, u); glow(x, y - 10, 130, 0.6 * u, GOLD); eagle(x, y, big, get > 0 ? f * 0.5 + 0.35 : f); if (fall > 0) { const q = cl((get - 0.75) * 4), cx = lerp(lerp(122, 236, fall), x + 14, q), cy = lerp(lerp(182, 206, fall * fall), y - 24 * big, q); chick(cx, cy, lerp(0.95, 1.05, u), now, (1 - q) * (0.7 + 0.3 * Math.sin(now * 14))); }
    },
    honey({ s, now }) {
      // 磐石裂开的缝里流出金黄的蜜，流进底下的碗；旁边麦子、葡萄、羊，一样样出来
      const k = ramp(s, 0.4, 4), b = ramp(s, 2, 6); J.day(0.45); J.ridge(150, 44, { c: '#2a3c4c', seed: 6 }); J.ground(150, '#2b5a40'); fade(b, () => { M.wheat(16, 214, 90, now, 1.15 * b); M.trellis(360, 214, 1.6, now); J.sheep(48, 252, 0.95, 0, 1); J.sheep(92, 262, 0.6, 1); }); rock(200, 216, 0.9, 0.8); for (const [x, y0, y1, w, c] of [[178, 116, 236, 6, '#f0b040'], [224, 130, 238, 4.4, '#c9c25a']]) { path([[x - 6, y0 - 12], [x + 2, y0 - 2], [x - 1, y0 + 10]]); ink('16,12,20', 1, 6); const y = lerp(y0, y1, k); shape([[x, y0], [x + 5, y0 + 30, x + 1, y0 + 54], [x - 4, lerp(y0, y1, 0.75), x, Math.max(y, y0 + 1)]]); g.save(); g.beginPath(); g.rect(x - 30, y0 - 20, 60, y - y0 + 20); g.clip(); shape([[x, y0], [x + 6, y0 + 30, x + 1, y0 + 54], [x - 5, y1 - 24, x, y1]]); g.strokeStyle = c; g.lineWidth = w; g.stroke(); shape([[x - 1, y0], [x + 5, y0 + 30, x, y0 + 54], [x - 6, y1 - 24, x - 1, y1]]); ink('255,244,196', 0.8, 1.2); g.restore(); J.bowl(x, 252, 0.95, k > 0.9 ? c : undefined); } for (const [x, y] of [[126, 240], [276, 242], [300, 250]]) one(x, y, LAMP, 6.2, 1, now);
    },
    fat({ s, now }) {
      // 一头养肥的牛踢翻了碗，挣开走掉；后面的光也离开磐石，往新立的木柱和小坛那边去
      const k = ramp(s, 0.4, 2.8), m = ramp(s, 2.8, 7); dusk(now, 0.3, 156, '#2c3a36', 7); fade(1 - 0.45 * m, () => rock(66, 206, 0.62, 0.8 * (1 - m))); glow(66, 160, 100, 0.6 * (1 - m), GOLD); J.asherah(324, 198, 0.95); J.baal(372, 204, 0.7, now, { fire: 1 }); at(lerp(150, 236, m), 246 - Math.abs(Math.sin(s * 5)) * 7 * (k > 0 && m < 0.2 ? 1 : 0), 0, () => { g.scale(1.25, 1.06); X.ox(0, 0, 1, m > 0 && m < 1 ? now * 6 : k * 2); }); at(lerp(112, 78, k), 252, -k * 1.9, () => J.bowl(0, 0, 0.8)); for (let n = 0; n < 16; n++) if (k > 0.3) { ell(74 - RND[n] * 44, 256 + RND[n + 20] * 8, 2.2, 1.6); fill(`rgba(240,214,130,${k})`); } for (let n = 0; n < 16; n++) one(lerp(20 + RND[n + 60] * 110, 280 + RND[n + 60] * 110, cl(m * 1.3 - RND[n + 80] * 0.3)), 216 + RND[n + 100] * 18, LAMP, 4.6, 1 - 0.3 * m, now);
    },
    fire({ s, now }) {
      // 天上的光被云遮住；火从地面往下烧，一层层烧进地底，烧到山的根
      const k = ramp(s, 1, 6.6); J.day(0.1); glow(200, 20, 180, 1 - k, GOLD); for (const [x, y, w] of [[60, 26, 170], [200, 40, 170], [340, 26, 170], [-120, 30, 190], [520, 30, 190]]) X.cloud(x + (x < 200 ? -1 : x > 200 ? 1 : 0) * 140 * (1 - ramp(s, 0, 2)), y - (x === 200 ? 90 * (1 - ramp(s, 0, 2)) : 0), w, 36, now, 0.1); J.ridge(140, 60, { c: '#3a3040', seed: 4 }); for (let r = 0; r < 5; r++) { g.fillStyle = ['#4a3630', '#3e2c2c', '#322428', '#281c24', '#1c1420'][r]; g.fillRect(L, 140 + r * 26, R - L, 400); seg(L, 140 + r * 26, R, 140 + r * 26, SAND, 0.35, 1); } const D = lerp(142, 262, k); { const q = g.createLinearGradient(0, 140, 0, D + 20); q.addColorStop(0, 'rgba(120,34,24,0.5)'); q.addColorStop(0.8, `rgba(255,120,50,${0.7 * k})`); q.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = q; g.fillRect(L, 140, R - L, D - 120); } for (let n = 0; n < 130; n++) { const x = L + ((n + RND[n]) / 130) * (R - L), y = D - 4 + RND[n + 70] * 8, h = (20 + RND[n + 140] * 34) * (0.8 + 0.2 * Math.sin(now * 9 + n)) * Math.min(1, k * 4); shape([[x - 6, y], [x - 8, y - h * 0.5, x + Math.sin(now * 5 + n) * 3, y - h], [x + 11, y - h * 0.4, x + 8, y]]); g.closePath(); fill(n % 2 ? 'rgba(255,138,56,0.9)' : 'rgba(255,196,92,0.9)'); }
    },
    arrows({ s, now }) {
      // 一阵一阵的箭从天上落下，插满城外的地；屋里的灯一盏盏灭
      const k = ramp(s, 0.4, 6); J.day(0.05); J.ridge(150, 44, { seed: 7 }); X.earth(150, '#2c2434', FOE, 0.3); for (const [x, y, z, d] of [[70, 208, 1.1, 0.2], [206, 194, 1, 0.45], [336, 210, 1.1, 0.7]]) M.hamlet(x, y, z, '255,206,122', 1 - cl((k - d) * 6)); for (let n = 0; n < 90; n++) { const x = L + RND[n] * (R - L), y = 214 + RND[n + 100] * 44, t = cl(k * 7 - RND[n + 200] * 5.6), X0 = x - (1 - t) * 90, Y0 = y - (1 - t) * 260; if (t <= 0) continue; const D = () => { seg(X0, Y0, X0 - 9, Y0 - 26, '214,190,150', 1, 1.6); seg(X0 - 9, Y0 - 26, X0 - 14, Y0 - 28, '230,110,90', 1, 1.4); seg(X0 - 8, Y0 - 22, X0 - 13, Y0 - 24, '230,110,90', 1, 1.4); }; D(); } for (let n = 0; n < 12; n++) { const x = 24 + n * 32, y = 226 + RND[n + 320] * 28, q = cl(k * 13 - n); if (q < 0.6) one(x, y, LAMP, 5, 1 - q, now); else M.gone(x, y, 5, 0.9); }
    },
    scatter({ s, now }) {
      // 一阵风把一群光吹散，几乎吹没了；剩下一小撮停住，还亮着；右边暗红的群往前逼，也停了
      const k = ramp(s, 0.4, 4), v = ramp(s, 4.4, 6.4); dusk(now, 0.18, 150, '#332c36', 8); for (let n = 0; n < 9; n++) { const y = 176 + n * 9, x = ((now * 150 + n * 97) % 900) - 440; seg(x, y, x + 60, y - 2, '210,214,236', 0.35 * (1 - v), 1.2); } for (let n = 0; n < 60; n++) { const x0 = 150 + (RND[n] - 0.5) * 120, y0 = 218 + (RND[n + 70] - 0.5) * 50; if (n < 9) { glow(x0, y0, 20, 0.5 * v, GOLD); light(x0, y0, 5, LAMP, lerp(1, 0.55, k) + 0.45 * v); } else { const a = RND[n + 140] * TAU, q = cl(k * 1.4 - RND[n + 210] * 0.4); light(x0 + (n % 3 ? -1 : 0.5) * q * (90 + RND[n + 140] * 200), y0 + Math.sin(a) * 46 * q - 14 * q, 4.6, LAMP, 1 - 0.78 * q); } } for (let n = 0; n < 40; n++) one(lerp(460, 280, ramp(s, 2.4, 4.8)) + RND[n + 280] * 130, 196 + RND[n + 330] * 58, FOE, 4.8, 1, now); beam(150, 220, now, 0.7 * v, 50);
    },
    chase({ s, now }) {
      // 只有一点暗红在追，前面黑压压一大片光全往左逃；远处还有两点赶着更大的一片
      const k = s / 7.5; dusk(now, 0.15, 146, '#332c36', 3); for (let n = 0; n < 150; n++) { const x = lerp(230, -20, k) - RND[n] * 430 + 60, y = 214 + RND[n + 200] * 46; light(x + Math.sin(now * 7 + n) * 1.6, y - Math.abs(Math.sin(now * 8 + n)) * 2, 4.2, LAMP, 0.95); } const fx = lerp(396, 168, k); M.prints((t) => [lerp(520, fx, t), 238 + Math.sin(t * 9) * 2], 1, FOE, 1, 0.03); one(fx, 238, FOE, 10, 1, now); for (let n = 0; n < 170; n++) light(lerp(130, 330, k) + RND[n + 420] * 480, 160 + RND[n + 600] * 26, 2.2, LAMP, 0.7); for (const d of [0, 14]) one(lerp(100, 296, k) - d, 172 + d * 0.5, FOE, 4.8, 1, now);
    },
    vine({ s, now }) {
      // 焦黑的地里一棵扭曲的葡萄树，结出一串串发绿发紫的果子，滴下来的汁把草烧枯
      const k = ramp(s, 0.2, 4.4), d = ramp(s, 3.6, 6.6); dusk(now, 0.12, 156, '#2c2a2e', 9); for (let n = 0; n < 60; n++) { const x = L + ((n + RND[n]) / 60) * (R - L), y = 236 + RND[n + 70] * 22, near = Math.abs(x - 200) < 170 * d; for (const e of [-1, 0, 1]) seg(x, y, x + e * 5 + (near ? e * 5 : 0), y - (near ? 5 : 13), near ? '96,84,76' : LEAF, 1, 1.4); } for (const [P, w] of [[[[196, 240], [176, 214, 200, 190], [222, 168, 196, 140]], 12], [[[196, 142], [160, 116, 120, 134], [86, 146, 62, 120]], 7], [[[198, 144], [236, 110, 276, 130], [312, 146, 340, 116]], 7], [[[204, 176], [246, 166, 262, 184]], 5], [[[194, 188], [150, 176, 134, 192]], 5]]) { shape(P); ink('178,146,122', 1, w + 1.8); shape(P); ink('66,48,48', 1, w); } [[84, 136], [130, 132], [166, 122], [232, 122], [276, 132], [320, 134], [134, 194], [260, 186]].forEach(([x, y], i) => { const q = cl(k * 1.6 - i * 0.07); if (q <= 0) return; shape([[x, y - 6], [x - 16, y - 20, x - 24, y - 6], [x - 16, y + 2, x, y - 6]]); g.closePath(); fill('#4c5a34'); ink('150,166,96', 0.9, 1); at(x, y, 0, () => { g.scale(q, q); for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - r; c++) { ell((c - (3 - r) / 2) * 9, 4 + r * 8, 5, 5); fill((r + c + i) % 2 ? '#7c9a34' : '#5e3a72'); ink('206,226,120', 0.9, 1); } }); const t = (now * 0.5 + i * 0.27) % 1; if (d > 0) { ell(x, lerp(y + 36, 248, t * t), 2.2, 3.4); fill(`rgba(176,214,84,${d})`); } });
    },
    sealed({ s, now }) {
      // 库房里一卷卷、一罐罐摆在架上；门关上，门闩落下，封泥盖住绳结；门外坡上一点暗红脚下打滑，往下溜
      const k = ramp(s, 0.4, 3), v = ramp(s, 4, 7); J.day(0.06); X.earth(212, '#2e2836', SAND, 0.5); path([[250, 212], [300, 200], [R, 128], [R, 300], [226, 300]]); g.closePath(); fill('#3c3440'); ink(SAND, 0.9, 1.4); quad([[20, 212], [222, 212], [222, 66], [20, 66]], '#4a3e4c', SAND, 1, 1.6); quad([[12, 66], [230, 66], [230, 56], [12, 56]], '#5a4a50', SAND, 1, 1.4); quad([[62, 212], [180, 212], [180, 86], [62, 86]], '#17121e', SAND, 1, 1.4); for (const y of [126, 166]) seg(64, y, 178, y, WOOD, 1, 3); for (let n = 0; n < 6; n++) { X.pot(76 + n * 18, 126, 15); quad([[70 + n * 18, 165], [82 + n * 18, 165], [82 + n * 18, 144], [70 + n * 18, 144]], '#bfa06c', CREAM, 0.8, 0.9); } const w = 59 * k; for (const e of [-1, 1]) { const x = e < 0 ? 62 : 180; quad([[x, 212], [x - e * w, 212], [x - e * w, 86], [x, 86]], '#6e5038', '226,190,132', 1, 1.4); for (let n = 1; n < 4; n++) seg(x - e * w * n / 4, 88, x - e * w * n / 4, 210, '40,26,22', 0.7, 1.2); } const b = ramp(s, 3, 4); if (b > 0) fade(b, () => { quad([[78, 156 - 20 * (1 - b)], [164, 156 - 20 * (1 - b)], [164, 146 - 20 * (1 - b)], [78, 146 - 20 * (1 - b)]], '#a88050', CREAM, 1, 1.3); for (const e of [-2, 2]) { seg(104, 151 + e, 138, 151 + e, '214,190,150', 1, 1.6); } quad([[113, 158], [129, 158], [128, 143], [114, 143]], '#a07a5a', CREAM, 1, 1.2); for (const v of [147, 151, 155]) seg(116, v, 126, v, '60,40,30', 1, 1.1); for (const e of [-1, 1]) { shape([[121, 158], [121 + e * 3, 168, 121 + e * 8, 174]]); ink('214,190,150', 1, 1.6); } }); const x = lerp(376, 262, v), y = lerp(180, 205, v); M.prints((t) => [lerp(480, 376, t), lerp(168, 184, t)], 1, FOE, 1, 0.12); if (v > 0.05) { shape([[380, 189], [340, 196, x + 9, y + 7]]); ink('230,150,130', 0.9, 2.2); } one(x, y, FOE, 8, 1, now);
    },
    where({ s, now }) {
      // 木柱倒下，坛上的火灭了，没有谁起来；光从上面照下来，落在地上几点快灭的光上，它们慢慢亮了
      const k = ramp(s, 0.8, 3.4), v = ramp(s, 3.6, 6.8); dusk(now, 0.14, 156, '#332c36', 2); at(300, 206, -1.45 * k * k, () => J.asherah(0, 0, 1)); J.baal(366, 208, 0.8, now, { fire: 1 - k }); beam(130, 236, now, v, 70); glow(130, 234, 110, 0.8 * v, GOLD); for (let n = 0; n < 12; n++) one(130 + (RND[n + 30] - 0.5) * 130, 236 + (RND[n + 50] - 0.5) * 30, LAMP, 5.6, lerp(0.22, 1, cl(v * 1.4 - RND[n] * 0.4)), now);
    },
    alive({ s, now }) {
      // 漆黑里一团大光；底下一个个空圈，从中间往两边，重新亮成光；一棵枯枝也发出芽
      const k = ramp(s, 1, 6.6); J.day(0.02); X.earth(196, '#262232', SAND, 0.4); glow(200, 70, 230, 0.95, GOLD); glow(200, 70, 70, 1, '255,240,206'); for (let n = 0; n < 60; n++) { const x = -160 + RND[n] * 720, y = 214 + RND[n + 80] * 46, q = cl(k * 2.2 - Math.abs(x - 200) / 260); if (q < 0.5) M.gone(x, y, 5.4, 1 - q * 1.6); else { glow(x, y, 20, 0.4, GOLD); light(x, y, 5.2, LAMP, (q - 0.5) * 2); } } seg(330, 206, 328, 160, '150,118,92', 1, 5); seg(328, 180, 350, 158, '150,118,92', 1, 3); seg(328, 170, 308, 150, '150,118,92', 1, 3); for (const [x, y, d] of [[350, 158, 0], [308, 150, 0.1], [328, 160, 0.2], [340, 168, 0.3], [318, 160, 0.4]]) { const z = cl(k * 2 - 0.6 - d) * 9; for (const e of [-1, 1]) { shape([[x, y], [x + e * z, y - z, x + e * z * 1.4, y - z * 0.4], [x + e * z * 0.6, y + z * 0.3, x, y]]); g.closePath(); fill(`rgba(${LEAF},1)`); } }
    },
    rejoice({ s, now }) {
      // 一道闪电劈过去，暗红散尽；各种颜色的光从四面走来，和众人混在一起，跳起来
      const f = ramp(s, 0.3, 0.7) * (1 - ramp(s, 1, 1.9)), k = ramp(s, 1.6, 5.4), j = ramp(s, 4, 5.4); J.day(0.12 + 0.2 * k); J.ridge(150, 44, { c: '#2a3c4c', seed: 5 }); J.ground(150, '#2b4a3c'); glow(200, 190, 230, 0.6 * k, GOLD); if (f > 0) { path([[330, -40], [300, 30], [326, 50], [286, 110], [306, 124], [276, 200]]); ink('255,250,220', f, 4); glow(290, 160, 170, f, '255,244,206'); } for (let n = 0; n < 16; n++) { const q = ramp(s, 0.8, 2) ; if (q < 1) one(250 + RND[n + 300] * 130 + q * 150, 206 + RND[n + 330] * 44, FOE, 5, 1 - q, now); } const C = ['240,190,140', '180,220,190', '214,190,240', '240,214,150', '170,210,240', '240,180,200']; for (let n = 0; n < 110; n++) { const own = n % 2, e = RND[n + 90] < 0.5 ? -1 : 1, x1 = 200 + (RND[n] - 0.5) * 440, y = 208 + RND[n + 120] * 48, x = own ? x1 : lerp(200 + e * 520, x1, cl(k * 1.4 - RND[n + 240] * 0.4)); light(x, y - Math.abs(Math.sin(now * 4 + n * 1.7)) * 9 * j, 4.8, own ? LAMP : C[n % 6], 1); }
    },
    life({ s, now }) {
      // 话化成一粒粒金光，从摩西和约书亚那里落进每个人里面；大的再传给小的，地上长出青苗
      const k = ramp(s, 0.4, 4.4), c = ramp(s, 4, 6.8); M.plains(now, { k: 0.25 }); glow(180, 196, 90, 0.5, GOLD); M.moses(172, 198, 1.7); one(226, 200, JOSHUA, 8, 1, now); const P = Array.from({ length: 34 }, (_, n) => [L * 0.35 + ((n + 0.2 + RND[n] * 0.6) / 34) * 700, 226 + RND[n + 40] * 30]); P.forEach(([x, y], n) => { const q = cl(k * 1.6 - Math.abs(x - 200) / 520); one(x, y, q > 0.8 ? '255,232,176' : LAMP, 6, 1, now); if (q > 0 && q < 0.95) for (let m = 0; m < 4; m++) { const t = cl(q - m * 0.05); ell(lerp(190, x, t), lerp(190, y, t) - Math.sin(Math.PI * t) * 34, 2.2, 2.2); fill('rgba(255,226,150,1)'); } const z = cl(c * 1.4 - RND[n + 90] * 0.4); light(x + 11, y + 7, 3, z > 0.5 ? '255,232,176' : LAMP, 1); if (z > 0) for (const e of [-1, 0, 1]) seg(x - 13, y + 11, x - 13 + e * 4 * z, y + 11 - 11 * z, LEAF, 1, 1.5); });
    },
    meribah({ s, now }) {
      // 先回想：旷野里杖打在磐石上，水冲出来，金的和米白的两点站在旁边；再回到今天，摩西一个人往山脚走
      const k = ramp(s, 0.4, 2.6), v = ramp(s, 4.2, 5.4), w = ramp(s, 5, 8.4); if (v < 1) { M.wild(146, now, { k: 0.5 }); rock(270, 226, 0.72, 0.6); const h = Math.sin(Math.PI * cl(k * 2)) ; if (k > 0.4) for (let n = 0; n < 60; n++) { const t = (now * 0.9 + RND[n]) % 1, q = cl((k - 0.4) * 3); ell(216 - t * (50 + RND[n + 70] * 60), 178 + t * t * 72 - Math.sin(Math.PI * t) * 14, 3, 3); fill(`rgba(120,184,255,${q * (1 - t * 0.5)})`); } if (k > 0.4) { shape([[216, 180], [180, 176, 168, 244], [120, 256, 60, 252]]); ink('110,176,250', cl((k - 0.4) * 3), 8); } glow(178, 200, 60, 0.4, GOLD); at(188, 216, 0.5 + 0.5 * h, () => seg(0, 6, 0, -44, '214,164,96', 1, 4)); one(172, 212, GOLD, 8, 1, now); one(138, 224, PRIEST, 8, 1, now); for (let n = 0; n < 24; n++) light(-40 + RND[n + 200] * 150, 214 + RND[n + 230] * 40, 4.2, LAMP, 1); } if (v > 0) fade(v, () => { J.day(0.2); J.ridge(170, 40, { seed: 3 }); X.earth(200, '#332c3a', SAND, 0.5); J.knoll(280, 60, 210, 214, { c: '#3e3442' }); M.mass(30, 236, 90, 18, 40, { r: 4.2, now, seed: 50 }); const P = bend([[90, 232], [170, 226], [214, 200], [250, 172]]), [x, y] = P(w * 0.8); M.prints(P, w * 0.8, GOLD, 1, 0.06); glow(x, y, 60, 0.6, GOLD); M.moses(x, y, 1.5); });
    },
    distance({ s, now }) {
      // 山坡上看过去：河那边的地一块块亮起来，有树有城；摩西的脚印停在河这边，中间隔着一条河
      const k = ramp(s, 0.4, 5.6); J.day(0.24 + 0.16 * k); glow(200, 70, 240, 0.6 * k, GOLD); J.ridge(120, 56, { c: '#2c4454', seed: 8 }); g.fillStyle = '#2b5444'; g.fillRect(L, 120, R - L, 60); fade(0.2 + 0.8 * k, () => { for (const [x, y, z] of [[30, 146, 0.5], [214, 138, 0.42], [330, 148, 0.5], [-110, 146, 0.5], [500, 148, 0.5]]) M.hamlet(x, y, z, '255,214,130', k); for (const [x, y, z] of [[90, 152, 0.7], [270, 152, 0.7], [390, 156, 0.8], [-40, 152, 0.7], [610, 154, 0.8]]) J.olive(x, y, z, now); for (const x of [140, 156, 174]) J.datePalm(x, 158, 0.34, now); M.wheat(300, 166, 90, now, 0.45); }); J.river(now, 170, 194); path([[L, 300], [L, 232], [-60, 238], [40, 222], [150, 214], [250, 216], [360, 232], [R, 226], [R, 300]]); g.closePath(); fill('#3e3442'); ink(SAND, 1, 1.6); M.prints((t) => [lerp(400, 206, t), lerp(262, 232, t)], 1, GOLD, 1, 0.09); glow(196, 226, 70, 0.6, GOLD); M.moses(196, 226, 1.8);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
