// 《路加福音》第 22 章故事版的画面：楼上的晚餐、橄榄山、院子里的火、天亮。
// 光的说法照第 1、15 章：耶稣 金，门徒 稍大的蓝白，彼得 橙，众人 蓝白，祭司长、文士、长老 淡紫，兵丁与来抓的人 红，王 紫加冠。
// 犹大 = 一点蓝白，撒旦进到他身上以后，里面发红、外面缠着红黑的影。天使、上帝只有光。
// 经文没写的不画：来抓人的那一群没有火把，砍人的是谁、银子有几块都没有写。流血只用刀的一道弧和暗下去的一点光带过。
// 第 23 章共用的布景也在这里：passion(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { FOE, HOLY, KING, STONE, WOOD, lukeProps } from './luke-1.js';

export const PETER = '236,158,96', PHAR = '192,166,232', WINE = '168,58,66', IRON = '206,216,238';
export const RND = (() => { const r = seeded(2207); return Array.from({ length: 260 }, () => [r(), r(), r(), r()]); })();

export const BEATS = [
  { at: '除酵节快到了', set: 'feast', dur: 6.5, p: {} },
  { at: '想办法怎样除掉耶稣', set: 'plot', dur: 6, p: {} },
  { at: '撒旦进到了加略人犹大', set: 'enter', dur: 6, p: {} },
  { at: '约定给他银子', set: 'deal', dur: 6.5, p: {} },
  { at: '宰逾越节羊羔的那一天', set: 'lambs', dur: 6, p: {} },
  { at: '派彼得和约翰去', set: 'send', dur: 5.5, p: {} },
  { at: '提着一罐水的人', set: 'street', dur: 6.5, p: {} },
  { at: '楼上一间摆设好了的大屋子', set: 'upper', dur: 6, p: {} },
  { at: '发现一切正像', set: 'supper', dur: 6.5, p: { food: 1 }, lay: 1 },
  { at: '耶稣靠着吃饭', set: 'supper', dur: 6, p: { food: 1, sit: 1 } },
  { at: '我非常盼望在受苦以前', set: 'kingdom', dur: 6, p: {} },
  { at: '他接过杯来', set: 'cup', dur: 7, p: {} },
  { at: '他又拿起饼来', set: 'bread', dur: 7, p: {} },
  { at: '用我的血立的新约', set: 'covenant', dur: 7, p: {} },
  { at: '那把我交出去的人', set: 'supper', dur: 6, p: { food: 1, sit: 1, zoom: 1, hand: 1 } },
  { at: '他们就彼此追问', set: 'supper', dur: 5, p: { food: 1, sit: 1, ask: 1 } },
  { at: '哪一个算是最大的', set: 'supper', dur: 5.5, p: { food: 1, sit: 1, big: 1 } },
  { at: '外族人的君王作主', set: 'kings', dur: 7, p: {} },
  { at: '像一个伺候人的', set: 'supper', dur: 7, p: { food: 1, sit: 1, serve: 1 } },
  { at: '审判以色列的十二个支派', set: 'thrones', dur: 7, p: {} },
  { at: '像筛麦子一样筛你们', set: 'sieve', dur: 7, p: {} },
  { at: '和你一起坐牢', set: 'jail', dur: 5.5, p: {} },
  { at: '今天鸡还没有叫', set: 'three', dur: 7, p: {} },
  { at: '不带钱袋、不带行囊', set: 'bare', dur: 6.5, p: {} },
  { at: '要卖掉外衣去买一把', set: 'buy', dur: 7, p: {} },
  { at: '这里有两把刀', set: 'supper', dur: 5.5, p: { food: 0, sit: 1, swords: 1, zoom: 0.55 } },
  { at: '照常往橄榄山去', set: 'walk', dur: 6.5, p: {} },
  { at: '约有扔一块石头那么远', set: 'grove', dur: 6.5, p: { away: 1 } },
  { at: '有一位天使从天上', set: 'grove', dur: 6, p: { away: 1, angel: 1 } },
  { at: '他的汗像大滴的血', set: 'grove', dur: 6.5, p: { away: 1, angel: 0.25, sweat: 1 } },
  { at: '回到门徒那里', set: 'grove', dur: 6, p: { away: 0.16, sleep: 1 } },
  { at: '来了一群人', set: 'arrest', dur: 6.5, p: { come: 1 } },
  { at: '你用亲吻把人子交出去吗', set: 'arrest', dur: 5.5, p: { come: 1, kiss: 1 } },
  { at: '削掉了他的右耳', set: 'arrest', dur: 5, p: { come: 1, kiss: 0.5, cut: 1 } },
  { at: '他摸了那人的耳朵', set: 'arrest', dur: 5.5, p: { come: 1, kiss: 0.5, cut: 1, heal: 1 } },
  { at: '是黑暗掌权的时候了', set: 'arrest', dur: 6.5, p: { come: 1, kiss: 0.5, cut: 1, heal: 1, dark: 1 } },
  { at: '彼得远远地跟着', set: 'led', dur: 7, p: {} },
  { at: '在院子中间生了火', set: 'yard', dur: 6, p: { sit: 1 } },
  { at: '看见他对着火光坐着', set: 'yard', dur: 5.5, p: { sit: 1, maid: 1, z: 1.75, cx: 236, cy: 212 } },
  { at: '我不认识他', set: 'yard', dur: 5, p: { sit: 1, maid: 1, no: 1, z: 1.9, cx: 268, cy: 214 } },
  { at: '另一个人看见他', set: 'yard', dur: 5, p: { sit: 1, no: 2, two: 1, z: 1.6, cx: 262, cy: 206 } },
  { at: '大约过了一个钟头', set: 'yard', dur: 6, p: { sit: 1, no: 3, late: 1, three: 1 } },
  { at: '鸡立刻叫了', set: 'yard', dur: 5.5, p: { sit: 1, no: 3, late: 1, crow: 1, z: 1.25, cx: 282, cy: 158 } },
  { at: '主转过身来', set: 'yard', dur: 6.5, p: { sit: 1, no: 3, late: 1, look: 1 } },
  { at: '痛哭起来', set: 'weep', dur: 6.5, p: {} },
  { at: '蒙住他的眼睛', set: 'mock', dur: 6.5, p: {} },
  { at: '都聚到了一起', set: 'council', dur: 6.5, p: { in: 1 } },
  { at: '坐在上帝权能的右边', set: 'power', dur: 7, p: {} },
  { at: '已经亲耳听见他亲口说了', set: 'council', dur: 6, p: { in: 1, all: 1, z: 1.5 }, stay: 1 },
];
// yard 的 z、cx、cy 是镜头：几倍、对着哪里
const START = { feast: {}, plot: {}, enter: {}, deal: {}, lambs: {}, send: {}, street: {}, upper: {}, supper: { food: 0, sit: 0, zoom: 0, hand: 0, ask: 0, big: 0, serve: 0, swords: 0 }, kingdom: {}, cup: {}, bread: {}, covenant: {}, kings: {}, thrones: {}, sieve: {}, jail: {}, three: {}, bare: {}, buy: {}, walk: {}, grove: { away: 0, angel: 0, sweat: 0, sleep: 0 }, arrest: { come: 0, kiss: 0, cut: 0, heal: 0, dark: 0 }, led: {}, yard: { sit: 0, maid: 0, no: 0, two: 0, three: 0, late: 0, crow: 0, look: 0, z: 1, cx: 200, cy: 145 }, weep: {}, mock: {}, council: { in: 0, all: 0, z: 1 }, power: {} };

/** 两章共用的人物与器物 */
export function passion(K) {
  const { g, at, bale, ell, fill, ink, jar, light, path, ring, seg } = K;
  const U = lukeProps(K), { box, fade, haze, quad, shape } = U;
  const gold = (x, y, r = 6, a = 1, now = 0, n = 3) => { light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), GOLD, a); for (let m = 0; m < n; m++) ring(x, y, r * 2 + m * r * 1.15 + Math.sin(now * 1.4 + m), GOLD, a * (0.7 - m * 0.19), 1.1); };
  const disc = (x, y, a = 1, r = 4.2) => light(x, y, r, LAMP, a), folk = (x, y, a = 1, r = 2.8) => light(x, y, r, LAMP, a), peter = (x, y, a = 1, r = 5) => light(x, y, r, PETER, a), priest = (x, y, a = 1, r = 4.4) => light(x, y, r, PHAR, a), foe = (x, y, a = 1, r = 3.8) => light(x, y, r, FOE, a);
  /** 红黑的影：几缕往上飘的烟 */
  const shade = (x, y, now, a = 1, k = 1) => { if (a <= 0.02) return; haze(x, y + 2 * k, 40 * k, 26 * k, a, '150,26,34'); for (let n = 0; n < 9; n++) { const q = (now * 0.22 + n / 9) % 1, m = (9 + q * 13) * k, sx = x + Math.sin(n * 2.4 + q * 4) * (7 + q * 9) * k, sy = y + 6 * k - q * 40 * k; haze(sx, sy, m, m * 0.9, 1.5 * a * Math.sin(Math.PI * cl(q + 0.12)), '10,4,12'); } for (let n = 0; n < 4; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([x + (n - 1.5) * 6 * k + Math.sin(q * 5 + now * 1.5 + n * 1.3) * (1 + q * 5) * k, y + 6 * k - q * (22 + (n % 2) * 9) * k]); path(pts); ink('186,56,52', 0.55 * a, 1.1 * k); } };
  const judas = (x, y, now, dark = 1, r = 4.4, a = 1) => { shade(x, y, now, dark * a, r / 4.4); light(x, y, r, dark > 0.5 ? '222,142,150' : LAMP, a * lerp(1, 0.9, dark)); };
  /** 刀：短的双刃，柄在 (x, y)，尖朝 rot */
  const sword = (x, y, rot, k = 1, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); shape([[5, -4.6], [16, -3.4, 26, -5.6], [34, -5, 43, 0], [34, 5, 26, 5.6], [16, 3.4, 5, 4.6]]); g.closePath(); fill('#6d7690'); ink('206,214,234', 1, 1.2); seg(8, 0, 38, 0, '206,214,234', 0.6, 0.9); box(2, -5, 3.4, 10, '#5a3e28', WOOD, 1, 1); box(-9, -2.6, 12, 5.2, '#5a3e28', WOOD, 1, 1); ell(-11, 0, 3.4, 3.4); fill('#8a6c38'); ink(GOLD, 1, 1); }));
  const club = (x, y, rot, k = 1) => at(x, y, rot, () => { g.scale(k, k); shape([[-2, 0], [-3, -20, -5, -32], [-4, -40, 1, -40], [6, -39, 5, -31], [3, -18, 2, 0]]); g.closePath(); fill('#5a4028'); ink(WOOD, 1, 1.2); for (const [a, b] of [[-1, -34], [2, -28], [-1, -23]]) { ell(a, b, 1.2, 1.2); fill(`rgb(${WOOD})`); } });
  const spear = (x, y, h, tilt = 0, a = 1) => fade(a, () => at(x, y, tilt, () => { seg(0, 0, 0, -h, WOOD, 1, 1.8); path([[-3.4, -h], [0, -h - 13], [3.4, -h], [0, -h + 3]]); g.closePath(); fill('#8c98b8'); ink('240,245,255', 1, 1); }));
  /** 陶碗杯：没有高脚。(x, y) 是杯底；v 酒有多满 */
  const cup = (x, y, k, v = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-15, -21], [-15, -5, -6, -3], [-6, 0], [6, 0], [6, -3], [15, -5, 15, -21]]); g.closePath(); fill('#6a4c36'); ink('236,196,140', 1, 1.3 / Math.sqrt(k)); for (const q of [-14, -11]) { g.beginPath(); g.moveTo(-14.2, q); g.quadraticCurveTo(0, q + 5, 14.2, q); ink('236,196,140', 0.5, 0.8 / Math.sqrt(k)); } ell(0, -21, 15, 4.2); fill('#241a24'); ink('255,226,170', 1, 1.2 / Math.sqrt(k)); if (v > 0.02) { ell(0, -20.4, 13 * Math.sqrt(v), 3.1 * Math.sqrt(v)); fill(`rgb(${WINE})`); g.beginPath(); g.ellipse(-2, -20.8, 7 * Math.sqrt(v), 1.6 * Math.sqrt(v), 0, 2.6, 4.6); ink('244,150,140', 0.9, 0.8 / Math.sqrt(k)); } });
  /** 无酵饼：薄薄的圆片，上面有烤斑和一排排戳孔 */
  const flat = (x, y, w, sq = 0.4) => at(x, y, 0, () => { ell(0, w * 0.06, w, w * sq); fill('#8a6236'); ell(0, 0, w, w * sq); fill('#d9b880'); ink('255,238,200', 1, Math.max(0.8, w * 0.035)); if (w > 9) { for (const [a, b, c] of [[-0.5, -0.2, 0.13], [0.3, 0.35, 0.16], [0.45, -0.4, 0.11], [-0.2, 0.5, 0.12], [-0.05, -0.55, 0.1]]) { ell(a * w, b * w * sq, c * w, c * w * sq); fill('rgba(140,88,44,0.75)'); } for (let n = -3; n <= 3; n++) for (let m = -2; m <= 2; m++) if (Math.hypot(n / 3.6, m / 2.7) < 0.95) { ell(n * w * 0.24, m * w * 0.34 * sq, w * 0.022, w * 0.022); fill('rgba(96,60,30,0.9)'); } } });
  const purse = (x, y, k, full = 1) => at(x, y, 0, () => { g.scale(k, k); const h = lerp(7, 22, full), w = 14; shape([[-w, 0], [-w * 1.1, -h * 0.7, -4, -h], [-7, -h - 6], [7, -h - 6], [4, -h], [w * 1.1, -h * 0.7, w, 0], [0, 3, -w, 0]]); g.closePath(); fill('#5a4028'); ink('226,176,120', 1, 1.4); seg(-5, -h, 5, -h, GOLD, 1, 1.8); g.beginPath(); g.moveTo(5, -h); g.quadraticCurveTo(14, -h, 15, -h + 9); ink(GOLD, 1, 1.1); });
  const coin = (x, y, r = 7, sq = 0.38) => { ell(x, y + r * 0.2, r, r * sq); fill('#5d6a8c'); ell(x, y, r, r * sq); fill('#a7b4d4'); ink('240,245,255', 1, 0.9); ell(x, y, r * 0.6, r * sq * 0.6); ink('90,104,144', 0.8, 0.7); };
  /** 公鸡，头朝左，爪在 y=0。up 0 缩着睡，1 伸长脖子叫 */
  const rooster = (x, y, k, up, now) => at(x, y, 0, () => {
    g.scale(k, k); const N = '244,200,140', q = Math.sin(now * 9) * up; for (const [a, b, c, d] of [[14, -24, 44, -52], [15, -22, 50, -40], [15, -20, 50, -27], [14, -18, 45, -16], [13, -26, 34, -58]]) { shape([[a, b], [(a + c) / 2 + 2, d - 9, c, d + 6 * (1 - up)], [(a + c) / 2 + 6, d + 6, a, b + 7]]); g.closePath(); fill('#2f5560'); ink('150,214,206', 1, 1.1); }
    for (const e of [-3, 5]) { seg(e, -10, e, 0, '236,176,96', 1, 2); for (const d of [-5, 0, 4]) seg(e, 0, e + d, 1.5, '236,176,96', 1, 1.4); }
    shape([[-14, -22], [-12, -8, 4, -8], [18, -9, 19, -24], [10, -30, -2, -29], [-10, -30, -14, -22]]); g.closePath(); fill('#7a3f2c'); ink(N, 1, 1.4); shape([[-2, -24], [8, -28, 17, -20], [8, -12, -2, -16]]); g.closePath(); fill('#94553a'); ink(N, 0.9, 1);
    const hx = lerp(-9, -20, up), hy = lerp(-33, -54, up) + q; shape([[-14, -19], [hx - 7, (hy - 20) / 2, hx - 5, hy + 2], [hx + 7, hy - 1], [hx + 13, (hy - 26) / 2, 4, -28]]); g.closePath(); fill('#b5713c'); ink(N, 1, 1.3); ell(hx, hy, 7, 6.4); fill('#b5713c'); ink(N, 1, 1.2);
    shape([[hx - 5, hy - 5], [hx - 7, hy - 14, hx - 2, hy - 9], [hx - 1, hy - 17, hx + 3, hy - 9], [hx + 7, hy - 14, hx + 6, hy - 3]]); g.closePath(); fill('#c23c3c'); ink('255,170,150', 1, 0.9); ell(hx - 4, hy + 8, 2.4, 4); fill('#c23c3c');
    const o = up * 4.5; path([[hx - 6, hy - 3], [hx - 16, hy - 2 - o], [hx - 6, hy + 1]]); g.closePath(); fill('#e8b45c'); path([[hx - 6, hy], [hx - 15, hy + 1 + o * 0.7], [hx - 6, hy + 3.5]]); g.closePath(); fill('#c98f3c'); if (up > 0.5) { ell(hx - 2, hy - 1, 1.2, 1.2); fill('#140c14'); } else seg(hx - 4, hy - 1, hx, hy - 0.4, '20,12,20', 1, 1.2);
  });
  /** 王座：方背、方座、几级台阶 */
  const seat = (x, y, k, c = '#4a3c6a', line = GOLD) => at(x, y, 0, () => { g.scale(k, k); box(-13, -44, 26, 30, c, line, 1, 1.4); box(-16, -48, 32, 5, '#8a6c38', line, 1, 1); box(-16, -16, 32, 8, '#6a5634', line, 1, 1.2); for (const e of [-14, 10]) box(e, -8, 4, 8, '#6a5634', line, 1, 1); for (const e of [-18, 14]) box(e, -26, 4, 12, '#6a5634', line, 1, 1); });
  /** 山脚下的客西马尼一类的橄榄林：远的一排，近的几棵 */
  const trees = (now, a = 1) => fade(a, () => { for (const [x, y, k] of [[-330, 176, 0.9], [-270, 182, 1], [-205, 174, 0.85], [-140, 184, 1], [-84, 176, 0.9], [-20, 180, 1], [44, 176, 0.85], [104, 180, 0.8], [168, 174, 0.75], [226, 178, 0.8], [312, 176, 0.9], [372, 182, 1], [440, 176, 0.9], [506, 184, 1], [576, 176, 0.9], [648, 182, 1], [724, 176, 0.9]]) U.olive(x, y, k * 1.05, now); });
  /** 夜里的街：一排平顶房子，墙脚在 y */
  const row = (y, now, lit = 0.4, k = 1.1, off = 0) => { for (let n = -4; n < 9; n++) { const [a, b, c] = RND[n + 60]; U.house(200 + off + (n - 2) * 118 * k, y - b * 5, k * (0.85 + a * 0.25), now, { lit: c < lit ? 1 : 0.12, stair: n % 2 ? 1 : -1, up: n % 3 === 0, c: n % 2 ? '#22304f' : '#1d2947' }); } };
  /** 公会：三级半圆的石座，一级比一级高，围着中间一块空地。come 坐进来几成，a 离开座位往中间逼几成；skip 是空出来的那一个 */
  const tiers = (now, come, a, skip = -1) => {
      const T = [[112, 34, 218], [146, 48, 206], [180, 62, 194]]; ell(200, 218, 214, 74); fill('#1b2040'); for (let r = 2; r >= 0; r--) { const [rx, ry, y] = T[r], w = rx + 30, h = ry + 13; g.beginPath(); g.ellipse(200, y, w, h, 0, Math.PI, TAU); g.lineTo(200 + w, y + 13); g.lineTo(200 - w, y + 13); g.closePath(); fill(['#4d5876', '#414c6b', '#364060'][r]); ink(STONE, 0.95, 1.3); ell(200, y + 13, rx, ry, 0, Math.PI, TAU); fill('#232a48'); ink(STONE, 0.7, 1); for (let n = 1; n < 12; n++) { const t = Math.PI * (1 + n / 12); seg(200 + Math.cos(t) * rx, y + Math.sin(t) * ry, 200 + Math.cos(t) * rx, y + 13 + Math.sin(t) * ry, STONE, 0.3, 0.8); } ell(200, y, rx, ry, 0, Math.PI, TAU); ink(STONE, 0.8, 1); }
      ell(200, 232, 112, 32); fill('#2f3558'); ink(STONE, 0.5, 1);
      for (let r = 2; r >= 0; r--) { const [rx, ry, y] = T[r], m = 9 + r * 3; for (let n = 0; n < m; n++) { const t = Math.PI * (1.05 + (n / (m - 1)) * 0.9), k = ramp(come, ((n * 7) % m) / m * 0.5, 0.5 + ((n * 7) % m) / m * 0.5), cx = 200 + Math.cos(t) * (rx + 15), cy = y + Math.sin(t) * (ry + 6) - 3, e = n < m / 2 ? -1 : 1, hop = a * (4 + 3 * Math.sin(now * 5 + n)); if (r === 0 && n === skip) continue; priest(lerp(lerp(200 + e * 330, cx, k), 200, a * 0.42), lerp(lerp(230, cy, k), 224, a * 0.42) - hop, k, 4.4 + a * 0.8); if (a > 0.02 && n % 2 === r % 2) U.say(cx, cy, Math.atan2(222 - cy, 200 - cx), now * 1.3 + n * 0.4, FOE, a, 38, 9, 0.36); } }
  };
  return { ...U, bale, club, coin, cup, disc, flat, foe, folk, gold, jar, judas, peter, priest, purse, rooster, row, seat, shade, spear, sword, tiers, trees };
}

const sets = (K) => {
  const { at, ell, fill, g, ink, jar, light, moon, path, ring, seg, sky, bale } = K;
  const { altar, angel, box, club, coin, colonnade, crown, cup, curve, day, disc, fade, far, flat, foe, folk, gold, ground, haze, house, jerusalem, judas, lamp, mat, olive, peter, priest, prints, purse, quad, rings, road, room, rooster, row, say, seat, shade, shape, spear, sword, temple, tiers, trees, tufts } = passion(K);
  const { ox, sheep } = props(K);
  const night = (now, mx = 90, my = 60) => { sky(1); moon(mx, my, 1); };
  /** 十二个座位；第 2 个是犹大，第 3 个是彼得，都挨着耶稣（经文只说同桌） */
  const SEATS = [[66, 172], [104, 146], [162, 146], [238, 146], [274, 146], [334, 172], [310, 146], [128, 146], [98, 218], [160, 222], [240, 222], [302, 218]];
  const seated = (n, x, y, now, a = 1, dark = 1, r = 4.2) => (n === 2 ? judas(x, y, now, dark, r, a) : n === 3 ? peter(x, y, a, r + 0.6) : disc(x, y, a, r));
  /** 十二个人排成一弯，中间在 (x, y) */
  const arc = (x, y, rx, ry, f) => { for (let n = 0; n < 12; n++) { const t = Math.PI * (0.04 + (n / 11) * 0.92); f(n, x - Math.cos(t) * rx, y + Math.sin(t) * ry); } };
  const table = (a = 1) => { for (const e of [96, 304]) box(e - 3, 200, 6, 11, '#4a3826', WOOD, 1, 1); quad([[104, 160], [296, 160], [326, 200], [74, 200]], '#4a3a30', '#000', 0, 0); path([[104, 160], [296, 160], [326, 200], [74, 200]]); g.closePath(); ink(GOLD, a, 1.5); for (const q of [170, 184]) { const w = ((q - 160) / 40) * 30; seg(104 - w, q, 296 + w, q, WOOD, 0.35, 0.8); } quad([[74, 200], [326, 200], [326, 207], [74, 207]], '#382a24', GOLD, 0.9, 1.1); };
  /** 桌上的一样样：饼、烤羊、苦菜、酒 */
  const dish = [
    () => { for (const [a, b] of [[122, 184], [126, 180], [121, 176]]) flat(a, b, 15); },
    () => { ell(200, 182, 32, 10); fill('#5a4434'); ink('236,196,140', 1, 1.2); shape([[178, 180], [180, 166, 200, 165], [218, 165, 222, 175], [232, 172], [234, 178], [222, 182], [200, 187, 178, 180]]); g.closePath(); fill('#8a5230'); ink('250,190,130', 1, 1.3); for (const e of [190, 200, 210]) seg(e, 169, e - 3, 180, '250,190,130', 0.6, 1); },
    () => { shape([[258, 174], [260, 188, 273, 188], [286, 188, 288, 174]]); g.closePath(); fill('#5a4434'); ink('236,196,140', 1, 1.2); for (let n = 0; n < 9; n++) { const e = 261 + n * 3; shape([[273, 178], [e - 2, 170, e, 164 + (n % 3) * 2]]); ink('150,206,140', 1, 1.6); } },
    () => { jar(154, 196, 28, 1); cup(240, 192, 0.42); cup(298, 194, 0.38); cup(100, 196, 0.38); },
  ];

  return {
    feast({ s, now }) {
      sky(1); moon(330, 52, 1); far(158, 0.8); ground(164, '#17203c'); jerusalem(196, 176, 0.92, now); tufts(186, 80, now);
      const P = curve([440, 286], [330, 210], [232, 262], [198, 178]), Q = curve([-50, 250], [60, 200], [150, 240], [194, 178]); road(P, 28, 9); road(Q, 24, 9);
      const go = ramp(s, 0, 6.5); for (const [F, m] of [[P, 0], [Q, 1]]) for (let n = 0; n < 24; n++) { const t = go * 0.55 + (n / 24) * 0.95 - 0.5; if (t < 0.01 || t > 0.98) continue; const [x, y] = F(t), [a, b] = RND[n + m * 24]; folk(x + (a - 0.5) * 12 * (1.2 - t), y + (b - 0.5) * 9 * (1.2 - t), 1, lerp(3.1, 1.9, t)); }
      // 除酵：发酵的面团拿走，换上薄饼
      const k = ramp(s, 1.2, 4); haze(86, 236, 70, 34, 0.8); ell(86, 246, 46, 11); fill('#5a4434'); ink('236,196,140', 1, 1.4); for (let n = 0; n < 4; n++) flat(84 + (n % 2) * 4, 240 - n * 6 - (1 - ramp(k, n * 0.2, 0.4 + n * 0.2)) * 60, 34 * ramp(k, n * 0.2, 0.2 + n * 0.2), 0.3);
    },
    plot({ s, now }) {
      sky(0.8); far(160); ground(166, '#1d2643'); colonnade(196, R, 172, 46); temple(306, 180, 0.72, now);
      // 殿前围着耶稣的一大群人
      const gx = 306, gy = 220; for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n], t = a * TAU, q = 0.55 + b * 0.5; folk(gx + Math.cos(t) * 74 * q, gy + 4 + Math.sin(t) * 28 * q + Math.sin(now * 2 + n) * 0.6, 1, 2.3 + c); } gold(gx, gy, 6, 1, now, 2);
      // 屋里：几点紫光凑在一盏灯下
      g.fillStyle = '#131a33'; g.fillRect(L, -400, 580, 1100); for (let y = -88, m = 0; y < 240; y += 15, m++) { seg(L, y, 160, y, STONE, 0.14, 0.6); for (let x = L + (m % 2) * 20; x < 160; x += 40) seg(x, y, x, y + 15, STONE, 0.1, 0.6); } g.fillStyle = '#2a2a40'; g.fillRect(L, 204, 580, 400); seg(L, 204, 160, 204, STONE, 0.9, 1.2); box(152, -400, 14, 1100, '#39425f', STONE, 1, 1.4); seg(L, 58, 152, 58, WOOD, 0.9, 5);
      box(56, 212, 56, 5, '#5a4434', WOOD, 1, 1); for (const e of [60, 104]) box(e, 217, 4, 14, '#5a4434', WOOD, 1, 0.8); lamp(82, 208, now, 1, 0.8); const lean = ramp(s, 0, 3); [[26, 176], [50, 164], [84, 158], [118, 166], [138, 182], [34, 226], [130, 228]].forEach(([x, y], n) => priest(lerp(x, lerp(x, 84, 0.26), lean) + Math.sin(now * 1.6 + n) * 0.8, lerp(y, lerp(y, 200, 0.2), lean), 1, 5)); for (const [x, d] of [[54, 0.4], [112, 2.7]]) say(x, 182, d, now, PHAR, 1, 22, 6, 0.6);
      // 从门口探出去的念头，碰到人群就缩回来
      const t = ramp(s, 1.4, 3.6) * (1 - 0.7 * ramp(s, 4.2, 6)), pts = []; for (let q = 0; q <= 1.001; q += 0.05) pts.push([lerp(120, lerp(150, 238, t), q), lerp(190, 214, q) + Math.sin(q * 9 + now * 2) * 5 * q]); path(pts); ink('190,60,60', 1, 3); foe(...pts.at(-1), 1, 3.4);
    },
    enter({ s, now }) {
      night(now, 70, 50); far(160); ground(166, '#17203c'); tufts(180, 90, now); olive(20, 190, 1.2, now); olive(388, 188, 1.1, now);
      const t = ramp(s, 0.4, 3.8), k = ramp(s, 3.4, 5.4); gold(150, 190, 6.4, 1, now); for (let n = 0; n < 11; n++) { const a = 0.7 + (n / 11) * 5.6; (n === 1 ? peter : disc)(150 + Math.cos(a) * (46 + (n % 3) * 9), 196 + Math.sin(a) * (22 + (n % 2) * 6), 1, n === 1 ? 5 : 4.2); }
      const jx = 268, jy = 208, pts = [], head = lerp(560, jx, t); // 贴着地爬过来的影
      for (let x = head; x < head + 230; x += 6) pts.push([x, lerp(jy + 6, 236, cl((x - jx) / 90)) + Math.sin(x * 0.07 - now * 2) * 6 * cl((x - jx) / 40)]); const thin = 1 - k * 0.85; for (const [c, w, a] of [['120,22,30', 26, 0.4], ['14,6,16', 15, 0.95], ['190,58,54', 2, 0.95]]) { path(pts); ink(c, a * thin, w * thin); } if (k < 1) for (let n = 0; n < 5; n++) { const q = head + 14 + n * 34, y = pts[Math.min(pts.length - 1, Math.floor((q - head) / 6))][1]; shape([[q, y], [q + 6, y - 16, q + 18, y - 20 - Math.sin(now * 3 + n) * 5]]); ink('190,58,54', 0.8 * thin, 1.4); }
      judas(jx, jy, now, k, 5.4); if (k > 0.05) { quad([[jx - 5, jy + 6], [jx + 5, jy + 6], [jx + 60 * k, jy + 40], [jx + 24 * k, jy + 40]], `rgba(8,4,12,${0.75 * k})`); }
    },
    deal({ s, now }) {
      room(now, { FY: 196, door: 326, open: 0.25 }); lamp(70, 128, now, 1, 1); seg(56, 134, 92, 134, WOOD, 1, 3); const x = lerp(330, 252, ramp(s, 0, 2)), k = ramp(s, 1.8, 5.4);
      quad([[78, 198], [238, 198], [256, 226], [60, 226]], '#4a3a30', GOLD, 1, 1.5); quad([[60, 226], [256, 226], [256, 233], [60, 233]], '#382a24', GOLD, 0.9, 1); for (const e of [66, 246]) box(e, 233, 5, 18, '#4a3826', WOOD, 1, 1);
      for (const [a, b, r] of [[62, 178, 5], [92, 172, 5.4], [124, 176, 5], [154, 172, 5.4], [40, 206, 5]]) priest(a, b + Math.sin(now * 3 + a) * 2 * k, 1, r); foe(24, 188, 1, 4.6); spear(14, 214, 78, 0); // 守殿官
      purse(100, 218, 0.9, 1 - k * 0.6); const N = 20; for (let n = 0; n < N; n++) { const t = ramp(s, 1.6 + n * 0.16, 2.8 + n * 0.16), a = n % 5, b = Math.floor(n / 5); coin(lerp(112 + (n % 4) * 5, 178 + a * 12.5 + b * 2, t), lerp(212, 218 - b * 4 + (a % 2) * 3, t) - Math.sin(Math.PI * t) * 16, 7); }
      haze(204, 212, 60, 26, 0.6 * k, LAMP); judas(x, 186, now, 1, 5.8); for (let n = 0; n < 5; n++) { ell(x + 18 + n * 14, 216 + (n % 2) * 4, 3, 1.7); fill('rgba(190,70,66,0.75)'); }
    },
    lambs({ s, now }) {
      day(0.55); far(150); ground(156, '#1d2643'); colonnade(L, 96, 166, 56); colonnade(304, R, 166, 56); temple(200, 182, 0.96, now); altar(306, 206, 0.9, now, 1); for (let n = 0; n < 4; n++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.07) pts.push([302 + n * 4 + Math.sin(q * 5 + now + n) * (3 + q * 12) + q * 20, 160 - q * 120]); path(pts); ink('214,222,244', 0.4, 1.7); }
      const m = s * 11; for (let n = 0; n < 7; n++) { const x = 186 - n * 84 + m, y = 240 - (n % 2) * 16; if (x > 290) continue; sheep(x, y, 0.95, s * 6 + n); path([[x + 16, y - 24], [x + 30, y - 20], [x + 42, y - 22]]); ink(WOOD, 1, 1.4); folk(x + 46, y - 22, 1, 4.4); }
    },
    send({ s, now }) {
      day(0.6); far(140); ground(146, '#1c2542'); jerusalem(310, 158, 0.5, now, { lit: 0.7 }); tufts(166, 100, now); olive(24, 176, 1.3, now); olive(74, 168, 1, now); const P = curve([124, 216], [210, 262], [240, 186], [308, 166]); road(P, 26, 7);
      gold(82, 212, 6.6, 1, now); for (let n = 0; n < 10; n++) { const a = 1.2 + (n / 9) * 4.2; disc(78 + Math.cos(a) * (46 + (n % 2) * 8), 216 + Math.sin(a) * 25, 1, 4); }
      const t = ramp(s, 0.4, 5.5) * 0.72; for (const [d, f, c] of [[0, peter, PETER], [0.09, disc, LAMP]]) { const q = Math.max(0, t - d), [x, y] = P(q); prints(P, q, c, 1.05); f(x, y - 6, 1, 5.2 - t * 1.4); }
    },
    street({ s, now }) {
      day(0.5); far(120); g.fillStyle = '#17203c'; g.fillRect(L, 150, R - L, 500); row(178, now, 0.3, 1.02, -60); g.fillStyle = '#262a46'; g.fillRect(L, 176, R - L, 500); seg(L, 177, R, 177, STONE, 0.8, 1.2); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 30]; ell(L + a * 1240, 188 + b * 84, 9 + c * 9, 3.2); ink(STONE, 0.22, 0.8); }
      house(330, 200, 1.42, now, { up: 1 }); const t = ramp(s, 0, 5.6), x = lerp(40, 306, t), y = 224 - Math.abs(Math.sin(s * 5)) * 2; // 提罐子的人走在前，两个人跟着
      for (let q = 20, n = 0; q < x - 20; q += 12, n++) { ell(q, 246 + (n % 2) * 5, 3, 1.6); fill(`rgba(${LAMP},0.55)`); }
      jar(x + 17, y + 14, 44, 1); { ell(x + 17, y - 30, 7, 2.4); fill('#5f8fc8'); ink('190,224,255', 1, 1); } for (let n = 0; n < 3; n++) { const q = (now * 0.7 + n / 3) % 1; ell(x + 26 - q * 4, y - 26 + q * 48, 1.4, 2); fill(`rgba(170,210,250,${1 - q})`); } folk(x, y - 6, 1, 6);
      peter(x - 62, y + 3, 1, 5.4); disc(x - 84, y + 8, 1, 4.8);
    },
    upper({ s, now }) {
      night(now, 60, 48); far(200); ground(236, '#17203c'); const k = ramp(s, 2.4, 5);
      // 房子剖开看：楼下是主人家，楼上一间大屋子
      box(92, 148, 240, 90, '#22304f', PALE, 1, 1.5); for (let y = 158, m = 0; y < 238; y += 10, m++) { seg(92, y, 332, y, PALE, 0.15, 0.5); for (let e = 92 + (m % 2) * 11; e < 332; e += 22) seg(e, y, e, Math.min(238, y + 10), PALE, 0.12, 0.5); } box(194, 186, 34, 52, 'rgba(246,206,128,0.85)', GOLD, 1, 1.5); box(188, 178, 46, 8, '#6a4e34', WOOD, 1, 1); for (const e of [130, 272]) box(e, 180, 18, 18, 'rgba(246,206,128,0.6)', GOLD, 0.9, 1); folk(180, 230, 1, 5);
      box(108, 44, 224, 100, '#1a2342', PALE, 1, 1.5); { const q = g.createRadialGradient(220, 110, 10, 220, 100, 150); q.addColorStop(0, `rgba(246,196,116,${0.75 * k + 0.05})`); q.addColorStop(1, `rgba(150,104,66,${0.3 * k})`); box(114, 50, 212, 92, q, GOLD, 0.8, 1); } box(100, 38, 240, 8, '#4a4a56', STONE, 1, 1.3); box(86, 142, 252, 8, '#4a4a56', STONE, 1, 1.3);
      fade(0.25 + 0.75 * k, () => { ell(222, 122, 66, 9); fill('#4a3826'); ink(GOLD, 1, 1.3); for (const e of [174, 270]) seg(e, 124, e, 137, GOLD, 1, 2); for (let n = 0; n < 9; n++) { const t = Math.PI * (n / 8), x = 222 - Math.cos(t) * 88, y = 124 + Math.sin(t) * 9; ell(x, y + 4, 11, 4); fill(['#7a3f4c', '#3f5a7a', '#6a5634'][n % 3]); ink('246,214,160', 1, 0.8); } for (const e of [138, 306]) lamp(e, 82, now, k, 0.7); });
      for (let n = 0; n < 9; n++) box(92 - 9.5 * (9 - n), 238 - 10.4 * (n + 1), 9.5 * (9 - n), 10.4, '#2a3856', PALE, 0.85, 1); // 屋外的石阶
      const t = ramp(s, 0, 3.4), on = (q) => (q < 0.75 ? [lerp(-14, 96, q / 0.75), lerp(232, 138, q / 0.75) - 7] : [lerp(96, 150, (q - 0.75) / 0.25), 124]); const A = on(t), B = on(Math.max(0, t - 0.16)); disc(...B, 1, 4.6); peter(...A, 1, 5.2);
    },
    supper({ s, now, p, B }) {
      const z = 1 + p.zoom * 0.75; g.save(); g.translate(200 - 200 * z, 172 - 172 * z); g.scale(z, z);
      room(now, { FY: 134, win: 300, view: () => sky(1) }); for (const x of [40, 360]) { seg(x, 190, x, 142, WOOD, 1, 3); seg(x - 9, 191, x + 9, 191, WOOD, 1, 3); lamp(x, 137, now, 1, 1.1); } haze(200, 170, 240, 90, 0.7);
      for (const [x, y] of [...SEATS, [200, 146]]) { ell(x, y + 7, 15, 5); fill('#5a3a48'); ink('220,170,150', 0.8, 0.9); } table();
      const lay = B.lay; if (p.food > 0.01) dish.forEach((f, n) => { const k = lay ? ramp(s, 0.6 + n * 1.2, 1.6 + n * 1.2) : 1; if (k > 0.01) fade(k * (lay ? 1 : p.food), () => { g.save(); g.translate(0, -(1 - k) * 26); f(); g.restore(); }); });
      if (lay) { const q = s * 1.1; peter(150 + Math.sin(q) * 46, 216, 1 - p.sit, 5.4); disc(252 + Math.sin(q + 1.4) * 44, 216, 1 - p.sit, 4.8); }
      if (p.sit > 0.01) {
        const sv = p.serve, now3 = now * 3, order = SEATS.map((q, n) => n);
        for (const n of order) { const [x, y] = SEATS[n], PY = [[-68, 0], [-41, 0], [-14, 0], [14, 0], [41, 0], [68, 0], [-28, -20], [0, -20], [28, -20], [-14, -40], [14, -40], [0, -60]], sl = now * 0.45 + n, s0 = PY[Math.floor(sl) % 12], s1 = PY[(Math.floor(sl) + 1) % 12], sf = ramp(sl % 1, 0.45, 1), k = B.at === '耶稣靠着吃饭' ? ramp(s, n * 0.16, 1.8 + n * 0.16) : 1, px = lerp(lerp(400 + n * 14, x, k), 200 + lerp(s0[0], s1[0], sf), p.big), py = lerp(lerp(226, y, k), 124 + lerp(s0[1], s1[1], sf), p.big); if (p.big > 0.02) { rings(px, py, p.big * 0.7, n === 3 ? PETER : LAMP, 1, 10, now); } seated(n, px, py, now, 1, 1, 4.2 + p.big * 2.4); }
        // 耶稣：坐着，或者起来绕着桌子伺候
        const t = sv > 0.01 ? (B.serve ?? ramp(s, 0.4, 6)) * sv : 0, W = [[200, 146], [330, 132], [368, 180], [302, 236], [240, 238], [150, 238]], f = t * (W.length - 1), i = Math.min(W.length - 2, Math.floor(f)), e = f - i, gx = lerp(W[i][0], W[i + 1][0], e), gy = lerp(W[i][1], W[i + 1][1], e);
        if (sv > 0.02) { for (let q = 0.25; q < f - 0.15; q += 0.22) { const j = Math.min(W.length - 2, Math.floor(q)); ell(lerp(W[j][0], W[j + 1][0], q - j), lerp(W[j][1], W[j + 1][1], q - j) + 6, 2.6, 1.4); fill(`rgba(${GOLD},0.7)`); } jar(gx + 17, gy + 10, 25, sv); path([[gx - 14, gy + 9], [gx - 26, gy + 9]]); ink(GOLD, 0, 1); flat(gx - 18, gy + 6, 10); } gold(gx, gy, 6.2, 1, now, 3);
        if (p.hand > 0.01) { shape([[162, 150], [170, 162, 186, 172]]); ink('200,66,60', p.hand, 2.6); shade(178, 168, now, 0.5 * p.hand, 0.6); shape([[200, 152], [198, 162, 196, 170]]); ink(GOLD, p.hand, 2.4); haze(190, 176, 30, 14, p.hand, '190,58,54'); }
        if (p.ask > 0.01) for (let n = 0; n < 12; n++) { const [x, y] = SEATS[n], [x2, y2] = SEATS[(n * 5 + 3) % 12], q = 0.5 + 0.5 * Math.sin(now3 + n * 2.3); const w = say; w(x, y, Math.atan2(y2 - y, x2 - x), now + n * 0.7, n === 3 ? PETER : LAMP, p.ask * (0.5 + 0.5 * q), 20, 7, 0.6); }
        if (p.swords > 0.01) { sword(lerp(20, 134, p.swords), 176, 0, 1.1, p.swords); sword(lerp(380, 272, p.swords), 190, Math.PI, 1.1, p.swords); haze(200, 184, 80, 22, 0.5 * p.swords, IRON); }
      }
      g.restore();
    },
    kingdom({ s, now }) {
      sky(1); far(200, 0.7); ground(206, '#131c38'); const k = ramp(s, 1, 5);
      haze(200, 90, 300 * k, 120 * k, k); for (let n = 0; n < 4; n++) { g.beginPath(); g.ellipse(200, 128, 150 + n * 26, 70 + n * 18, 0, Math.PI * 1.04, Math.PI * (1.04 + 0.92 * k)); ink(GOLD, 0.65 - n * 0.13, 1.2); }
      // 上面：上帝国里的那张大桌子，坐满了人；下面：眼前这张小桌
      fade(k, () => { quad([[70, 108], [330, 108], [356, 132], [44, 132]], '#8a6c38', '255,226,158', 1, 1.6); quad([[44, 132], [356, 132], [356, 138], [44, 138]], '#6a5026', '255,226,158', 1, 1); for (let n = 0; n < 7; n++) (n % 2 ? cup(86 + n * 38, 127, 0.5) : flat(86 + n * 38, 120, 14)); for (let n = 0; n < 34; n++) { const a = n % 2, x = 52 + (n >> 1) * 18.4; folk(x, a ? 150 + (n % 3) : 98 - (n % 3), k, 3); } });
      ell(200, 236, 60, 14); fill('#382a24'); ink(WOOD, 1, 1.3); flat(186, 233, 13); cup(222, 240, 0.5, 1 - k); arc(200, 226, 100, 24, (n, x, y) => seated(n === 5 ? 2 : n === 6 ? 3 : 0, x, y, now, 1, 0.6)); gold(200, lerp(214, 206, k), 6.4, 1, now);
      for (let n = 0; n < 9; n++) { const q = (now * 0.2 + n / 9) % 1; light(200 + Math.sin(n * 4 + q * 3) * 16, lerp(200, 142, q), 1.7, GOLD, k * Math.sin(q * Math.PI)); }
    },
    cup({ s, now }) {
      sky(0.9); ground(214, '#17203c'); haze(200, 120, 220, 130, 0.7);
      // 葡萄藤：一条横枝，叶子，垂下来的葡萄
      const V = (x) => 46 + Math.sin(x * 0.022) * 9 + Math.sin(x * 0.06) * 2; { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, V(x)]); path(pts); ink('120,92,62', 1, 5); path(pts); ink(WOOD, 0.8, 1.2); } for (let x = L + 10, n = 0; x < R; x += 37, n++) { const y = V(x); at(x, y - 4, Math.sin(n) * 0.5, () => { shape([[0, 6], [-15, 4, -13, -7], [-7, -6, -5, -14], [0, -9, 5, -14], [7, -6, 13, -7], [15, 4, 0, 6]]); g.closePath(); fill('#2c4a3e'); ink('150,206,150', 1, 1.1); seg(0, 6, 0, -8, '150,206,150', 0.6, 0.8); }); if (n % 2) for (let r = 0; r < 4; r++) for (let q = 0; q < 4 - r; q++) { ell(x + 14 + (q - (3 - r) / 2) * 7, y + 12 + r * 6.4, 3.9, 3.9); fill('#6a2f4a'); ink('226,130,160', 0.9, 0.9); } }
      const v = ramp(s, 1.2, 6); cup(200, 176, 3.1, 1 - v * 0.75); gold(200, 200, 7, 1, now, 2);
      arc(200, 214, 156, 36, (n, x, y) => { const k = ramp(s, 1 + n * 0.36, 2.2 + n * 0.36); if (k > 0 && k < 1) { const q = [lerp(200, x, k), lerp(112, y - 14, k) - Math.sin(Math.PI * k) * 34]; ell(...q, 3, 3.8); fill(`rgb(${WINE})`); ink('244,150,140', 1, 0.8); } cup(x + 11, y + 6, 0.5, k >= 1 ? 1 : 0); seated(n === 5 ? 2 : n === 6 ? 3 : 0, x - 3, y, now, 1, 0.6); });
    },
    bread({ s, now }) {
      sky(0.9); ground(214, '#17203c'); const k = ramp(s, 0.8, 2.8), d = k * 50; haze(200, 118, 230, 140, 0.6 + 0.4 * k);
      // 一张大饼从中间掰开
      const J = [-60, -40, -22, -5, 14, 30, 48, 60], half = (e) => { g.save(); g.translate(200 + e * d, 118); g.rotate(e * k * 0.14); g.beginPath(); g.moveTo(e * 260, -90); J.forEach((y, n) => g.lineTo((n % 2 ? 4 : -4), y)); g.lineTo(e * 260, 90); g.closePath(); g.clip(); flat(0, 0, 92, 0.6); g.restore(); g.save(); g.translate(200 + e * d, 118); g.rotate(e * k * 0.14); path(J.slice(0, 8).filter((y) => Math.abs(y) < 56).map((y) => [J.indexOf(y) % 2 ? 4 : -4, y])); ink('255,246,220', k, 2); g.restore(); };
      half(-1); half(1); if (k > 0.05) for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU; seg(200 + Math.cos(a) * 9, 118 + Math.sin(a) * 9, 200 + Math.cos(a) * (18 + 9 * k * (n % 2 ? 1 : 1.5)), 118 + Math.sin(a) * (20 + 22 * k), GOLD, 0.8 * k, 1.2); }
      gold(200, 192, 7, 1, now, 2); arc(200, 212, 156, 38, (n, x, y) => { const q = ramp(s, 2.4 + n * 0.26, 3.8 + n * 0.26), e = n < 6 ? -1 : 1; if (q > 0) { const bx = lerp(200 + e * 90, x + 10, q), by = lerp(130, y + 5, q) - Math.sin(q * Math.PI) * 20; at(bx, by, n, () => { shape([[-8, -2], [-4, -7, 3, -5], [9, -3, 7, 3], [0, 7, -6, 4]]); g.closePath(); fill('#d9b880'); ink('255,238,200', 1, 1); }); } seated(n === 5 ? 2 : n === 6 ? 3 : 0, x - 4, y, now, 1, 0.6); });
    },
    covenant({ s, now }) {
      sky(1); ground(190, '#131c38'); const tip = ramp(s, 0.4, 1.8), run = ramp(s, 1.8, 6.2); haze(200, 214, 220 * run, 60 * run, 0.9); haze(180, 80, 120, 90, 0.7);
      at(162, 104, tip * 1.12, () => cup(0, 0, 2.6, 1)); // 倒出来，流成一圈，把十二个人都圈在里面
      if (tip > 0.8) { const h = ramp(s, 1.6, 2.6); for (const [c, w] of [[WINE, 6], ['206,96,96', 1.2]]) { shape([[211, 84], [224, 96, 224, lerp(96, 184, h)]]); ink(c, 1, w); } }
      if (run > 0) for (const [c, w, a] of [['120,40,60', 9, 0.5], [WINE, 5, 1], ['214,120,120', 1, 0.9]]) for (const e of [-1, 1]) { g.beginPath(); for (let q = 0; q <= run + 0.001; q += 0.02) { const t = -Math.PI / 2 + 0.15 + e * q * Math.PI; g.lineTo(200 + Math.cos(t) * 164, 216 + Math.sin(t) * 32); } ink(c, a, w); }
      gold(200, 210, 6.6, 1, now, 2); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.26, on = run > 0.98 ? 1 : 0; seated(n === 8 ? 2 : n === 10 ? 3 : 0, 200 + Math.cos(t) * 106, 214 + Math.sin(t) * 18, now, 1, 0.6, 4.2 + on * 0.5); }
    },
    kings({ s, now }) {
      sky(0.9); far(196, 0.7); ground(202, '#17203c'); const t = ramp(s, 1.6, 6); // 左：王高高坐着，下面的人把东西往上送
      box(44, 172, 108, 30, '#39425f', STONE, 1, 1.3); box(38, 166, 120, 7, '#4a5170', STONE, 1, 1.2); for (let q = 56; q < 150; q += 16) seg(q, 174, q, 200, STONE, 0.2, 0.7); haze(98, 120, 80, 60, 0.6, KING); seat(98, 166, 1.7); light(98, 110, 8.5, KING, 1); crown(98, 96, 1.4);
      for (let n = 0; n < 16; n++) { const x = 14 + (n % 8) * 24, y = 222 + (n > 7 ? 14 : 0) + (n % 2) * 3; folk(x, y, 0.75, 2.8); if (n < 8 && n % 2) coin(x + 7, y - 3, 4.6); } for (let n = 0; n < 6; n++) { const q = (now * 0.2 + n / 6) % 1; seg(98 + (n - 2.5) * 18, 150 + q * 50, 98 + (n - 2.5) * 21, 158 + q * 50, KING, 0.8 * Math.sin(q * Math.PI), 1.6); }
      // 右：最大的那一个从高处走下来，端着饼去给最小的
      for (let n = 0; n < 4; n++) box(236, 202 - 12 * (n + 1), 26 + (3 - n) * 20, 12, '#2a3856', PALE, 0.9, 1.1); const st = Math.min(3, Math.floor(t * 4.2)), x = lerp(250, 338, t), y = t > 0.96 ? 216 : 146 + st * 14; for (let n = 0; n < 5; n++) { const a = -0.3 + n * 0.6; folk(366 + Math.cos(a) * 24, 216 + Math.sin(a) * 15, 1, 3); }
      disc(x, y, 1, 7.4); ring(x, y, 13, LAMP, 0.7, 1.1); flat(x + 17, y + 5, 11); haze(352, 216, 60, 30, t, GOLD);
    },
    thrones({ s, now }) {
      sky(1); ground(216, '#131c38'); haze(200, 70, 330, 170, 0.8); const top = 122; // 十二个座位排成一弯
      quad([[150, 152], [250, 152], [262, 172], [138, 172]], '#8a6c38', '255,226,158', 1, 1.4); for (const x of [168, 232]) flat(x, 162, 11); cup(200, 168, 0.55); seat(200, 136, 1.35, '#7a5a26'); gold(200, 104, 7.4, 1, now, 3);
      for (let n = 0; n < 12; n++) { const e = n < 6 ? -1 : 1, m = n % 6, x = 200 + e * (46 + m * 26.5), y = top + 6 + m * m * 2.3 + m * 2, k = ramp(s, 0.4 + m * 0.4, 2.2 + m * 0.4), up = ramp(s, 3 + m * 0.3, 4.6 + m * 0.3); fade(k, () => seat(x, y, 0.8)); (n === 6 ? peter : disc)(lerp(200 + e * m * 10, x, k), lerp(236, y - 24, k), 1, 4.4); if (k > 0) { for (let q = 0; q < 5; q++) { const [a, b] = RND[n * 5 + q]; folk(38 + n * 29.5 + (a - 0.5) * 18, 236 + (b - 0.5) * 14, up, 2); } } }
    },
    sieve({ s, now }) {
      sky(0.9); ground(226, '#17203c'); const sh = Math.sin(s * 9) * 9 * (s < 6.8 ? 1 : 0.4), x = 200 + sh, y = 128, tilt = Math.sin(s * 4.5) * 0.05; for (const e of [-1, 1]) shade(200 + e * 142 + sh, y + 8, now, 1, 2.1); // 两边抓着筛子摇的影
      for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n], q = (now * (0.5 + c * 0.4) + a) % 1; at(200 + (a * 2 - 1) * 96 + Math.sin(q * 6 + n) * 7 + q * 14, y + 20 + q * 88, n + q * 4, () => { ell(0, 0, 4, 1.4); fill(`rgba(222,190,112,${0.75 * (1 - q * 0.6)})`); }); } // 漏下去的糠
      for (let n = 0; n < 24; n++) { ell(60 + RND[n + 90][0] * 280, 236 + RND[n + 90][1] * 16, 4, 1.5, n); fill('rgba(222,190,112,0.7)'); }
      at(x, y, tilt, () => { ell(0, 0, 122, 30); fill('#2a2230'); for (let n = -9; n <= 9; n++) { const w = Math.sqrt(1 - (n / 10) ** 2); seg(n * 12, -29 * w, n * 12, 29 * w, WOOD, 0.55, 0.9); } for (let n = -4; n <= 4; n++) { const w = Math.sqrt(1 - (n / 5) ** 2); seg(-120 * w, n * 6, 120 * w, n * 6, WOOD, 0.55, 0.9); }
        for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 100], t = a * TAU, q = Math.sqrt(b); at(Math.cos(t) * q * 104, Math.sin(t) * q * 21 - Math.abs(Math.sin(now * 6 + c * 9)) * 9, c * 6, () => { ell(0, 0, 3.8, 1.9); fill('#dcb868'); ink('255,232,170', 0.9, 0.6); }); }
        for (let n = 0; n < 11; n++) { const t = (n / 11) * TAU + 0.5; disc(Math.cos(t) * 82, Math.sin(t) * 15 - 6 - Math.abs(Math.sin(now * 5 + n * 1.7)) * 15, 1, 4.6); }
        g.beginPath(); g.ellipse(0, 0, 122, 30, 0, 0, Math.PI); g.lineTo(-122, 16); g.ellipse(0, 16, 122, 30, 0, Math.PI, 0, true); g.closePath(); fill('#6a4c30'); ink(GOLD, 1, 1.5); ell(0, 0, 122, 30); ink(GOLD, 1, 2); });
      const k = ramp(s, 2, 5); peter(200 + sh * (1 - k), lerp(118, 74, k), 1, 6); if (k > 0) { haze(200, 78, 70, 46, k); for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(200, 74, 15 + n * 7, 0.25, Math.PI - 0.25); ink(GOLD, k * (0.95 - n * 0.22), 1.8); } } gold(lerp(110, 172, k), lerp(34, 48, k), 6.6, 1, now, 2);
    },
    jail({ s, now }) {
      sky(0.8); ground(206, '#1a2140'); g.fillStyle = '#2b3554'; g.fillRect(226, -400, R, 606); for (let y = -90, m = 0; y < 206; y += 18, m++) { seg(226, y, R, y, STONE, 0.24, 0.8); for (let x = 226 + (m % 2) * 20; x < R; x += 42) seg(x, y, x, Math.min(206, y + 18), STONE, 0.18, 0.7); } seg(226, -400, 226, 206, STONE, 1, 1.6);
      box(270, 104, 82, 102, '#05070f', STONE, 1, 2.4); box(262, 92, 98, 12, '#4a5170', STONE, 1, 1.4); quad([[352, 104], [390, 96], [390, 220], [352, 206]], '#5a4430', WOOD, 1, 1.6); for (const q of [0.33, 0.66]) seg(352 + 38 * q, 104 - 8 * q, 352 + 38 * q, 206 + 14 * q, WOOD, 0.8, 1); for (const y of [122, 182]) quad([[352, y], [390, y - 2], [390, y + 8], [352, y + 7]], '#3a2c22', WOOD, 1, 1); for (const e of [-1, 1]) { const x = 306 + e * 20; for (let n = 0; n < 5; n++) { ell(x, 138 + n * 7, n % 2 ? 1.5 : 3, 4.4); ink(IRON, 0.8, 1.3); } } haze(311, 156, 70, 70, 0.5, '120,22,30');
      const t = ramp(s, 0.4, 4.4), P = (q) => [lerp(54, 262, q), 222]; prints(P, t, PETER, 1.1); gold(lerp(100, 224, t), 200, 6.8, 1, now); peter(P(t)[0], 212, 1, 6.4); for (let n = 0; n < 3; n++) ring(P(t)[0], 212, 12 + n * 6, PETER, t * (0.7 - n * 0.2), 1.1); for (let n = 0; n < 7; n++) disc(20 + n * 13, 226 + (n % 3) * 7, 0.5, 3.6);
    },
    three({ s, now }) {
      night(now, 74, 52); far(176, 0.7); ground(182, '#141d38'); // 墙头上缩着睡的公鸡
      box(214, 118, 700, 66, '#26304e', STONE, 0.95, 1.4); for (let y = 128, m = 0; y < 184; y += 11, m++) { seg(214, y, 900, y, STONE, 0.2, 0.6); for (let x = 214 + (m % 2) * 14; x < R; x += 28) seg(x, y, x, Math.min(184, y + 11), STONE, 0.15, 0.6); } box(208, 111, 720, 8, '#39425f', STONE, 1, 1.2); rooster(300, 111, 1.35, 0.02 + 0.02 * Math.sin(now * 1.4), now);
      const X = [96, 172, 248, 324], t = Math.min(3, Math.max(0, (s - 0.8) / 1.75)), i = Math.min(2, Math.floor(t)), e = ramp(t - i, 0, 0.7); gold(46, 212, 7, 1, now); // 一次、两次、三次，越退越远，越来越暗
      for (let n = 0; n < 3; n++) { const on = ramp(t, n + 0.1, n + 0.6); g.setLineDash([3, 3]); ring(X[n], 218, 9, PETER, on, 1.4); g.setLineDash([]); for (let q = 0; q < 4; q++) { ell(X[n] + 18 + q * 13, 224 + (q % 2) * 5, 2.8, 1.6); fill(`rgba(${PETER},${0.8 * on})`); } } peter(lerp(X[i], X[i + 1], e), 218, lerp(1, 0.45, t / 3), lerp(6.4, 4, t / 3));
    },
    bare({ s, now }) {
      day(0.6); far(140); ground(146, '#1c2542'); tufts(166, 90, now); const P = curve([84, 236], [170, 262], [210, 186], [330, 184]); road(P, 28, 14); house(330, 184, 1.1, now); // 钱袋、行囊、鞋都留在石头上
      quad([[8, 214], [20, 192], [108, 190], [120, 214]], '#39425f', STONE, 1, 1.4); purse(36, 192, 0.95); at(68, 190, 0, () => { shape([[-14, 0], [-17, -16, -12, -24], [12, -24], [17, -16, 14, 0]]); g.closePath(); fill('#6a4e34'); ink('236,196,140', 1, 1.3); shape([[-14, -24], [0, -10, 14, -24]]); g.closePath(); fill('#7d5f40'); ink('236,196,140', 1, 1.1); shape([[-12, -24], [0, -48, 12, -24]]); ink('236,196,140', 1, 1.6); });
      for (const e of [0, 13]) { ell(91 + e, 184 - e * 0.2, 5, 9, 0.3); fill('#6a4a2c'); ink(GOLD, 1, 1.1); seg(87 + e, 184, 95 + e, 180, '240,196,136', 1, 1.5); }
      const t = ramp(s, 0.3, 5); for (const [d, m] of [[0, 0], [0.09, 1], [0.24, 0], [0.33, 1]]) { const q = Math.max(0.02, t * 0.86 - d * 0.8), [x, y] = P(q); prints(P, q, LAMP, 0.8, 0.06); disc(x, y - 6, 1, 4.8 - q); }
      const k = ramp(s, 3, 6); fade(k, () => { ell(270, 214, 44, 11); fill('#4a3826'); ink(GOLD, 1, 1.3); flat(256, 211, 12); flat(284, 212, 12); cup(270, 218, 0.42); haze(270, 208, 70, 34, 0.8); for (const x of [214, 326]) folk(x, 214, 1, 3.6); });
    },
    buy({ s, now }) {
      sky(0.8); far(186, 0.7); ground(192, '#1a2140'); const t = ramp(s, 1.6, 5.2); quad([[128, 196], [272, 196], [292, 222], [108, 222]], '#4a3a30', GOLD, 1, 1.4); quad([[108, 222], [292, 222], [292, 230], [108, 230]], '#382a24', GOLD, 0.9, 1);
      // 外衣：一大块织了边的长布，搭在横杆上；换成一把刀
      at(lerp(96, 300, t), lerp(66, 74, t), 0, () => { seg(-44, 0, 44, 0, WOOD, 1, 3.4); shape([[-36, 0], [-38, 50, -34, 92], [0, 98, 34, 92], [38, 50, 36, 0]]); g.closePath(); fill('#5a3a52'); ink('236,196,170', 1, 1.5); for (const e of [-27, -21, 21, 27]) seg(e, 2, e * 0.97, 93, GOLD, 0.85, 1.6); for (const e of [-8, 2, 10]) { shape([[e, 4], [e - 4, 50, e + 1, 94]]); ink('236,196,170', 0.35, 1); } for (let n = -5; n <= 5; n++) seg(n * 6.2, 95, n * 6.2, 102, GOLD, 0.9, 1.1); });
      const sx = lerp(322, 78, t); haze(sx + 20, 150, 70, 40, 0.5, IRON); sword(sx, lerp(110, 150, t) - Math.sin(t * Math.PI) * 20, lerp(0.4, -0.2, t), 1.5); disc(96, 206, 1, 6.4); folk(318, 208, 1, 5); purse(40, 236, 1); at(66, 236, 0, () => { shape([[-12, 0], [-15, -14, -10, -21], [10, -21], [15, -14, 12, 0]]); g.closePath(); fill('#6a4e34'); ink('236,196,140', 1, 1.2); shape([[-10, -21], [0, -40, 10, -21]]); ink('236,196,140', 1, 1.4); });
    },
    walk({ s, now }) {
      sky(1); moon(240, 44, 1); far(168, 0.6); jerusalem(40, 168, 0.62, now, { lit: 0.55 }); const H = (x) => 224 - 78 * Math.exp(-(((x - 336) / 110) ** 2)) - 40 * Math.exp(-(((x - 20) / 130) ** 2)) - 70 * Math.exp(-(((x - 620) / 160) ** 2)) + 12 * Math.exp(-(((x - 190) / 44) ** 2));
      const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, H(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2644'); path(pts); ink(LAMP, 0.9, 1.4); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + n * 9])); ink(PALE, 0.2, 0.7); } for (const [x, d, k] of [[268, 2, 0.7], [292, 10, 0.8], [318, 2, 0.75], [344, 14, 0.9], [372, 4, 0.8], [400, 16, 0.9], [436, 4, 0.8], [324, 30, 1], [384, 40, 1.05], [480, 10, 0.9], [560, 6, 0.9], [620, 4, 0.9], [700, 10, 0.9]]) olive(x, H(x) + d, k, now);
      const t = ramp(s, 0, 6.5), X = (q) => lerp(64, 304, q); for (let q = 64, n = 0; q < X(t); q += 9, n++) { ell(q, H(q) + 12 + (n % 2) * 4, 2.2, 1.3); fill(`rgba(${GOLD},0.6)`); } for (let n = 0; n < 11; n++) { const x = X(t) - 17 - n * 9.5, y = H(x) + 2 + (n % 2) * 9; (n === 1 ? peter : disc)(x, y, 1, 3.8); } gold(X(t), H(X(t)) - 2, 6, 1, now, 2);
    },
    grove({ s, now, p, B }) {
      const sw = p.sweat, z = 1 + sw * 0.7, gx = lerp(126, 282, p.away), gy = 212; g.save(); g.translate(lerp(0, 200 - gx * z, sw), lerp(0, 158 - gy * z, sw)); g.scale(z, z);
      sky(1); moon(52, 44, 0.9); far(166, 0.7); ground(172, '#152039'); trees(now); tufts(190, 80, now); olive(62, 214, 1.9, now); olive(388, 226, 1.8, now); for (const [x, y, w] of [[232, 232, 9], [310, 238, 13], [336, 208, 8], [166, 244, 8]]) { shape([[x - w, y], [x - w * 0.6, y - w, x, y - w * 0.9], [x + w * 0.8, y - w * 0.8, x + w, y]]); g.closePath(); fill('#39425f'); ink(STONE, 0.9, 1.1); }
      const sl = p.sleep; for (let n = 0; n < 11; n++) { const [a, b] = RND[n + 12], x = 30 + (n % 6) * 19 + a * 8, y = 214 + Math.floor(n / 6) * 20 + b * 7; (n === 1 ? peter : disc)(x, y + sl * 5, lerp(1, 0.42, sl), lerp(4, 3.4, sl)); if (sl > 0.02) { g.beginPath(); g.arc(x, y + 5 + sl * 5, 8, 0.2, Math.PI - 0.2); ink(PALE, 0.7 * sl, 1.2); } }
      if (sl < 0.02 && B.at === '约有扔一块石头那么远') { const q = ramp(s, 0.2, 2), x = lerp(140, 262, q), y = 206 - Math.sin(q * Math.PI) * 62 + q * 24; for (let n = 1; n < 9; n++) { const u = q - n * 0.035; if (u > 0 && q < 1) { ell(lerp(140, 262, u), 206 - Math.sin(u * Math.PI) * 62 + u * 24, 1.3, 1.3); fill(`rgba(${STONE},${0.8 - n * 0.09})`); } } ell(x, y, 4.6, 3.6); fill('#8b93ac'); ink(STONE, 1, 1); }
      if (p.away > 0.3 && sl < 0.9) for (let x = 140, n = 0; x < gx - 10; x += 11, n++) { ell(x, 222 + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${GOLD},${0.6 * (1 - sl)})`); }
      const c = cl(p.away * 1.6 - 0.6) * (1 - sl) * (1 - p.angel) * (1 - sw); if (c > 0.02) { haze(gx, 124, 50, 40, 0.7 * c, WINE); fade(c, () => cup(gx, 142, 1.35)); } // 要喝的那一杯
      gold(gx, gy, 6.8 * (1 + sw * 0.1 * Math.sin(now * 5)), 1, now, sw > 0.5 ? 2 : 3); if (p.angel > 0.02) angel(gx + 6, lerp(-30, 128, cl(p.angel * 1.0)) - (p.angel < 0.99 ? 0 : 0), now, p.angel, 0.95);
      if (sw > 0.02) for (let n = 0; n < 9; n++) { const q = (now * 0.32 + n * 0.37) % 1, x = gx + (n - 4) * 4.4, y0 = gy + 7; ell(x + (n % 2 ? 4 : -4) * q, y0 + q * q * 25, 1.5, 2.2 + q * 1.1); fill(`rgba(224,112,84,${sw * (q < 0.92 ? 1 : 0.3)})`); ell(x + (n % 2 ? 4 : -4), y0 + 27, 3.4 * sw, 1.2 * sw); fill(`rgba(168,70,62,${0.85 * sw})`); } g.restore();
    },
    arrest({ s, now, p, B }) {
      const k = p.kiss, z = 1 + k * 0.7, gx = 158, gy = 200; g.save(); g.translate(lerp(0, 196 - gx * z, k), lerp(0, 170 - gy * z, k)); g.scale(z, z);
      sky(1 - p.dark * 0.8); fade(1 - p.dark, () => moon(66, 44, 0.9)); far(166, 0.7); ground(172, '#152039'); trees(now, 1 - p.dark * 0.6); tufts(190, 80, now);
      for (let n = 0; n < 11; n++) { const [a, b] = RND[n + 12]; (n === 1 ? peter : disc)(18 + (n % 6) * 18 + a * 7, 202 + Math.floor(n / 6) * 24 + b * 7, 1, 4); }
      // 一群人，刀和棍棒
      const C = p.come, d = p.dark; for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 40], r = Math.floor(n / 8), x0 = 226 + (n % 8) * 22 + a * 9 + r * 6, y0 = 188 + r * 19 + b * 6, t = 0.5 + (n / 24) * 5.4 - 2.7, x = lerp(lerp(x0 + 250, x0, C), gx + Math.cos(t) * (56 + (n % 3) * 12), d), y = lerp(y0 + Math.sin(now * 5 + n) * (1 - ramp(s, 4, 6)) * 1.5, gy + 4 + Math.sin(t) * (30 + (n % 3) * 7), d); if (n % 5 === 2) priest(x, y, 1, 4); else foe(x, y, 1, 3.8); if (n % 5 !== 2) { if (n % 2) club(x + 7, y + 8, 0.16 + (c - 0.5) * 0.3, 0.8); else sword(x + 7, y + 4, -Math.PI / 2 + (c - 0.5) * 0.4, 0.62); } }
      const jx = lerp(lerp(420, 206, C), 174, k * (1 - cl(p.cut) * 0.2)), jy = lerp(200, 198, k); if (d < 0.5) judas(jx, jy, now, 1, 5.2, 1 - d); gold(gx, gy, 6.8, 1, now, 3);
      if (k > 0.4 && p.cut < 0.1) { const q = (k - 0.4) / 0.6; g.beginPath(); g.arc(168, 199, 21, Math.PI * 1.2, Math.PI * 1.8); ink('200,70,64', q, 1.6); }
      // 一刀：只画刀划过的弧，和一点暗下去的光
      const c = p.cut, h = p.heal, vx = 214, vy = 222; if (c > 0.01) { const dim = c * (1 - h); light(vx, vy, 5.2, LAMP, lerp(1, 0.4, dim)); if (dim > 0.02) { haze(vx, vy, 30, 24, 0.7 * dim, FOE); for (let n = 0; n < 5; n++) seg(vx + 6 + n, vy - 5 - n * 2, vx + 11 + n * 3, vy - 9 - n * 4, FOE, dim * (0.9 - n * 0.14), 1.4); }
        const a = lerp(-2.2, -0.1, ramp(c, 0.1, 0.8)); if (h < 0.5) { g.beginPath(); g.arc(176, 232, 48, -2.2, a); ink('240,245,255', 0.9 * dim, 3); g.beginPath(); g.arc(176, 232, 42, -2.0, a); ink(IRON, 0.5 * dim, 1.4); sword(176, 232, a, 0.95, 1 - h * 2); disc(168, 238, 1 - h * 2, 4.6); } if (h > 0.4) { sword(150, 244, 0.06, 0.8, (h - 0.4) * 1.6); }
        if (h > 0.02) { haze(vx, vy, 44 * h, 34 * h, h); shape([[gx + 8, gy + 4], [lerp(gx, vx, 0.5), gy + 26, lerp(gx, vx - 7, h), lerp(gy, vy, h)]]); ink(GOLD, h * (1 - d), 2.2); rings(vx, vy, h * (1 - d), GOLD, 2, 10, now); } }
      if (d > 0.01) { const q = g.createRadialGradient(gx, gy, 24, gx, gy, 130); q.addColorStop(0, 'rgba(4,4,12,0)'); q.addColorStop(0.55, `rgba(4,4,12,${0.45 * d})`); q.addColorStop(1, `rgba(4,4,12,${0.95 * d})`); g.fillStyle = q; g.fillRect(L * 2, -500, (R - L) * 2, 1300); gold(gx, gy, 6.8, d, now, 2); } g.restore();
    },
    led({ s, now }) {
      sky(1); moon(60, 40, 1); g.fillStyle = '#141d38'; g.fillRect(L, 150, R - L, 500); row(170, now, 0.15, 0.95, -150); ground(174, '#1d2643'); // 大祭司的家：高墙大门
      box(250, 74, 620, 112, '#2b3554', STONE, 1, 1.6); for (let y = 86, m = 0; y < 186; y += 13, m++) { seg(250, y, R, y, STONE, 0.2, 0.7); for (let x = 250 + (m % 2) * 15; x < R; x += 30) seg(x, y, x, Math.min(186, y + 13), STONE, 0.15, 0.6); } box(242, 66, 640, 9, '#4a5170', STONE, 1, 1.4); box(298, 104, 60, 82, '#0a0f1f', STONE, 1, 2); { const q = g.createLinearGradient(0, 104, 0, 186); q.addColorStop(0, 'rgba(120,80,60,0.6)'); q.addColorStop(1, 'rgba(236,170,100,0.9)'); box(300, 106, 56, 80, q); } box(288, 94, 80, 11, '#5a4430', WOOD, 1, 1.4);
      const t = ramp(s, 0, 6.6), X = lerp(120, 312, t), Y = lerp(218, 194, t); for (const [a, b, m] of [[-30, -10, 0], [-34, 8, 1], [-12, 16, 0], [12, 14, 1], [24, 0, 0], [18, -14, 0], [-10, -17, 2], [38, 10, 2]]) { if (m === 2) priest(X + a, Y + b, 1, 4); else { foe(X + a, Y + b, 1, 4); if (m) club(X + a + 6, Y + b + 6, 0.2, 0.8); else spear(X + a + 6, Y + b + 10, 44, 0.05); } } gold(X, Y, 6.4, 1, now, 2);
      const q = lerp(-40, 66, t); for (let x = -60, n = 0; x < q - 8; x += 13, n++) { ell(x, 240 + (n % 2) * 5, 3, 1.7); fill(`rgba(${PETER},0.8)`); } peter(q, 232, 0.9, 5.8); ring(q, 232, 11, PETER, 0.6, 1.1);
    },
    yard({ s, now, p, B }) {
      const lk = p.look, late = p.late; g.save(); g.translate(200 - p.cx * p.z, 145 - p.cy * p.z); g.scale(p.z, p.z); sky(1); moon(lerp(70, 150, late), lerp(50, 74, late), lerp(1, 0.5, p.crow)); K.dawn(0.22 * Math.max(p.crow, lk)); // 院子：后面是屋子，两边是墙
      box(L, 92, 900, 90, '#26304e', STONE, 0.9, 1.4); for (let y = 104, m = 0; y < 182; y += 13, m++) { seg(L, y, 480, y, STONE, 0.17, 0.6); for (let x = L + (m % 2) * 15; x < 480; x += 30) seg(x, y, x, Math.min(182, y + 13), STONE, 0.12, 0.6); } box(L, 85, 910, 8, '#39425f', STONE, 1, 1.3);
      box(34, 54, 108, 128, '#2b3554', STONE, 1, 1.5); box(26, 46, 124, 9, '#4a5170', STONE, 1, 1.3); box(66, 104, 44, 70, '#0a0f1f'); { const q = g.createLinearGradient(0, 104, 0, 174); q.addColorStop(0, 'rgba(150,100,66,0.7)'); q.addColorStop(1, 'rgba(246,206,128,0.95)'); box(66, 104, 44, 70, q, GOLD, 1, 1.6); } for (const [w, y] of [[60, 174], [76, 180]]) box(88 - w / 2, y, w, 7, '#39425f', STONE, 1, 1);
      g.fillStyle = '#1d2643'; g.fillRect(L, 186, R - L, 500); seg(L, 187, R, 187, STONE, 0.7, 1.1); for (let n = 0; n < 50; n++) { const [a, b, c] = RND[n + 30]; ell(L + a * 1240, 198 + b * 80, 10 + c * 10, 3); ink(STONE, 0.18, 0.8); }
      const lo = lerp(1, 0.55, late), fx = 226, fy = 226; haze(fx, fy - 12, 150 * lo, 74 * lo, 1, '244,150,76'); for (const [a, b] of [[-17, 0.25], [15, -0.25], [0, 0]]) { at(fx + a * 0.3, fy + 2, b, () => { g.beginPath(); g.roundRect(-19, -3, 38, 6, 3); fill('#5a3e28'); ink(WOOD, 1, 1); }); } for (let n = 0; n < 9; n++) { const e = -14 + n * 3.6, h = (24 + (n % 3) * 11 - Math.abs(n - 4) * 3) * lo * (1 + 0.16 * Math.sin(now * 8 + n * 2)); shape([[fx + e - 5, fy], [fx + e - 7, fy - h * 0.5, fx + e + Math.sin(now * 5 + n) * 2, fy - h], [fx + e + 7, fy - h * 0.5, fx + e + 5, fy]]); g.closePath(); fill(n % 2 ? 'rgba(255,214,130,0.95)' : 'rgba(236,130,66,0.95)'); } for (let n = 0; n < 6; n++) { const q = (now * 0.4 + n / 6) % 1; ell(fx + Math.sin(n * 5 + q * 4) * 15, fy - 26 - q * 56, 1.2, 1.2); fill(`rgba(255,190,110,${1 - q})`); }
      for (const [x, y, r] of [[176, 222, 4], [186, 206, 3.8], [262, 204, 3.8], [280, 218, 4], [196, 244, 4], [254, 246, 4]]) folk(x, y, 1, r);
      // 耶稣在屋门口，两边有人看着
      gold(88, 160, lerp(5.6, 7.4, lk), 1, now, lk > 0.5 ? 3 : 1); foe(70, 166, 1, 3.8); foe(107, 166, 1, 3.8);
      const no = p.no, px = lerp(lerp(420, 222, p.sit), 316, no / 3) + (no < 0.05 ? 0 : 0), py = lerp(lerp(236, 250, p.sit), 240, no / 3), pa = lerp(1, 0.55, no / 3); // 每否认一次，离火远一点、暗一点
      for (let n = 0; n < 3; n++) { const on = cl(no - n); if (on > 0.02) { const x = lerp(222, 316, n / 3), y = lerp(250, 240, n / 3); g.setLineDash([3, 3]); ring(x, y, 7, PETER, on * 0.9, 1.3); g.setLineDash([]); } } peter(px, py, pa, lerp(5.8, 4.4, no / 3)); if (p.maid > 0.3 && no < 0.2) rings(px, py, 0.8, PETER, 2, 11, now);
      const point = (x, y, a, c = LAMP) => { if (a < 0.02) return; light(x, y, 5, c, a); say(x, y, Math.atan2(py - y, px - x), now, c, a, 34, 9, 0.42); }; point(lerp(330, 266, p.maid), lerp(200, 232, p.maid), p.maid * (1 - cl(no) * 0.6)); point(lerp(360, 312, p.two), 212, p.two); point(lerp(400, 356, p.three), 222, p.three);
      rooster(352, 85, 0.85, p.crow > 0.02 ? p.crow : lk > 0.02 ? 0.2 * lk + 0.1 : 0.02, now); if (p.crow > 0.02) say(326, 36, Math.PI * 1.05, now * 1.6, '255,226,158', p.crow, 74, 8, 0.6);
      if (lk > 0.01) { const m = cl(lk * 1.05); for (let n = 0; n < 40; n++) { const q = n / 39; if (q > m) break; haze(lerp(96, px, q), lerp(160, py, q), 15, 9, 0.5); } haze(88, 160, 90, 60, lk); haze(px, py, 40, 28, lk); } g.restore();
    },
    weep({ s, now }) {
      sky(1); K.dawn(0.18); g.fillStyle = '#1a2342'; g.fillRect(L, 60, R - L, 150); box(L, 60, 1300, 150, '#232d4b', STONE, 0.8, 1.3); for (let y = 74, m = 0; y < 210; y += 15, m++) { seg(L, y, R, y, STONE, 0.17, 0.6); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, y, x, Math.min(210, y + 15), STONE, 0.12, 0.6); } box(L, 52, 1300, 9, '#39425f', STONE, 1, 1.3);
      box(56, 112, 60, 98, '#0a0f1f', STONE, 1, 1.8); { const q = g.createLinearGradient(0, 112, 0, 210); q.addColorStop(0, 'rgba(120,76,56,0.6)'); q.addColorStop(1, 'rgba(236,160,90,0.9)'); box(58, 114, 56, 96, q); } box(46, 102, 80, 11, '#5a4430', WOOD, 1, 1.3); for (const x of [72, 96]) folk(x, 200, 0.7, 3); ground(210, '#1a2140');
      const t = ramp(s, 0, 3.4), x = lerp(90, 268, t), y = lerp(222, 226, t); for (let q = 96, n = 0; q < x - 10; q += 13, n++) { ell(q, 236 + (n % 2) * 5, 3, 1.7); fill(`rgba(${PETER},0.75)`); } haze(x, y, 60, 44, 0.8, PETER); peter(x, y + ramp(s, 3, 4.4) * 4, 0.85, 6); const k = ramp(s, 3, 4.6);
      for (let n = 0; n < 6; n++) { const q = (now * 0.42 + n * 0.29) % 1; ell(x + (n - 2.5) * 5, y + 10 + q * q * 20, 1.6, 2.7); fill(`rgba(176,214,252,${k * (1 - q * 0.4)})`); } ell(x, y + 32, 30 * k, 4.4 * k); fill(`rgba(120,164,214,${0.55 * k})`); ink('190,224,255', 0.8 * k, 1); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(x, y + 4, 14 + n * 7, Math.PI * 1.12, Math.PI * 1.88); ink(PETER, k * (0.8 - n * 0.17), 1.4); } // 低下去、弯下来
    },
    mock({ s, now }) {
      room(now, { FY: 196 }); lamp(56, 124, now, 1, 1); seg(42, 130, 80, 130, WOOD, 1, 3); const k = ramp(s, 0.4, 2.6), x = 200, y = 162; haze(x, y, 150, 100, 0.85); light(x, y, 30, GOLD, 1); ring(x, y, 38, GOLD, 0.6, 1.2); ring(x, y, 46, GOLD, 0.35, 1.1);
      // 一条布贴着光绕过去，在旁边打了结，两头垂下来；光从布的上下透出来
      g.save(); g.beginPath(); g.arc(x, y, 31.5, 0, TAU); g.clip(); const w = lerp(-34, 34, k); shape([[x - 36, y - 10], [x, y - 1, x + w, y - 9], [x + w, y + 9], [x, y + 18, x - 36, y + 9]]); g.closePath(); fill('#4e4248'); ink('236,210,180', 1, 1.6); for (const q of [-4, 1, 6]) { shape([[x - 36, y + q - 1], [x, y + q + 8, x + w, y + q]]); ink('236,210,180', 0.45, 1); } g.restore();
      if (k > 0.85) { const f = Math.sin(now * 2) * 3; for (const [a, b] of [[22, 34], [36, 26]]) { shape([[x + 32, y], [x + 32 + a * 0.7, y + 2, x + 32 + a + f, y + b]]); ink('236,210,180', 1, 8.5); shape([[x + 32, y], [x + 32 + a * 0.7, y + 2, x + 32 + a + f, y + b]]); ink('78,66,72', 1, 6); } ell(x + 32, y, 6, 7.5); fill('#4e4248'); ink('236,210,180', 1, 1.5); }
      const T = [[86, 210], [124, 236], [178, 246], [236, 244], [286, 232], [326, 206], [62, 184], [344, 180]]; T.forEach(([a, b], n) => { const hop = Math.max(0, Math.sin(now * 3 + n * 1.6)) * 7 * k, dx = (x - a) * 0.1 * k; foe(a + dx, b - hop, 1, 5); if (n % 2) club(a + dx + 9, b - hop + 6, (a < x ? 0.5 : -0.5) + Math.sin(now * 3 + n * 1.6) * 0.18, 0.95); else say(a + dx, b - hop, Math.atan2(y - b, x - a), now + n, FOE, k, 36, 9, 0.45); });
    },
    council({ s, now, p, B }) {
      const a = p.all, come = B.stay ? 1 : p.in; g.save(); g.translate(200 - 200 * p.z, 145 - lerp(145, 190, (p.z - 1) / 0.5) * p.z); g.scale(p.z, p.z); room(now, { FY: 146, door: 200, open: lerp(0.2, 1, come) });
      tiers(now, come, a);
      const X = lerp(-60, 200, come); for (const e of [-22, 22]) { foe(X + e, 236, 1, 4.4); spear(X + e * 1.35, 250, 50, 0); } gold(X, 226, 7, 1, now, 3); g.restore();
    },
    power({ s, now }) {
      sky(1); ground(236, '#131c38'); const k = ramp(s, 0.4, 5), cx = 232, cy = 96; haze(cx, cy, 330, 220, 1); haze(cx, cy, 130, 110, 1, HOLY); haze(cx, cy, 70, 60, 1, HOLY); for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU, q = 76 + (n % 2) * 26 + (n % 5) * 7 + Math.sin(now * 1.2 + n) * 5; seg(cx + Math.cos(t) * 46, cy + Math.sin(t) * 46, cx + Math.cos(t) * q, cy + Math.sin(t) * q, n % 2 ? GOLD : HOLY, 0.6, 1.3); }
      // 大光的右手边（从这边看是左边）有一个座位，他上去坐下
      fade(0.4 + 0.6 * k, () => { for (let n = 0; n < 3; n++) box(100 - 22 - (2 - n) * 11, 172 - 9 * (n + 1), 44 + (2 - n) * 22, 9, '#5a4a34', GOLD, 1, 1.1); seat(100, 145, 1.5, '#7a5a26'); }); const x = lerp(196, 100, ramp(s, 0.6, 4.4)), y = lerp(230, 104, ramp(s, 0.6, 5)); for (let n = 1; n < 10; n++) { const q = ramp(s - n * 0.12, 0.6, 4.4), r = ramp(s - n * 0.12, 0.6, 5); light(lerp(196, 100, q), lerp(230, 104, r), 2.2, GOLD, 0.45 - n * 0.04); } gold(x, y, 7.4, 1, now, 3);
      for (let n = 0; n < 18; n++) priest(24 + n * 21, 250 + (n % 3) * 5, 0.75, 3.4);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
