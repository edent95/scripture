// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 39 章故事版的画面：约瑟被卖到波提乏家、管家、被诬告、下监牢。
// 光的说法（第 37 章起到书末一致）：约瑟 金；埃及人 青（波提乏大一圈、带光圈）；法老 紫加红白双冠；以实玛利商人 橙；牢里的囚犯 蓝白；上帝 = 没有轮廓的金光，不画样子。
// 主人妻子那一段只画门、留下的外衣和跑出去的脚印。她是门里的一点淡绿的光，画面不进那扇门。
//
// 【约瑟在埃及的布景：第 39–50 章共用】在 sets(K) 里写 const J = josephProps(K)，里面有（底边中间都在 (x, y)，k 是大小）：
//   人：joseph(x, y, now, k, a) 金；lord(x, y, now, k, a) 做了宰相以后的约瑟，金光外面绕一圈金链；egy(x, y, r, a) 青；master(x, y, now, k, a) 波提乏；king(x, y, k, a) 法老；glory(x, y, k, now, r) 上帝的光
//   波提乏的家：villa(x, y, k, { lit }) 外面；manor(now, { warm }) 屋里（墙、彩带、木梁、地）；leaf(x, y, k, open, lit, c) 一扇木门，open 0 关 1 开；stool、chest、stand 凳子、箱子、搁在泥砖上的矮陶灯
//   衣服：held(x, y, k, now) 撇在地上的外衣，落地在 y + 66k；folded(x, y, k) 叠好的外衣；linen(x, y, k, now) 搭在木架上的细麻衣；chain(x, y, r, a) 金链；signet(x, y, k, rot) 印戒
//   监牢：prison(now, { day, open, bolt }) 半在地下的牢房：左边石阶上去是牢门，右上是墙高处三道窄缝的窗；day 0 夜 1 日；STEP(t) 从门口走下来的路，t 0 门口 → 1 牢底；mat 草席
//   王宫：J.hall、J.pylon、J.column 是第 12 章 egyptian 里中王国样子的那一套，J.throne 和出埃及记同一座
//   存粮：storeCity(x, y, k, up, full) 有围墙的存粮城，up 砌起几成，full 装了几成；heap(x, y, w, h) 谷堆；sack(x, y, k) 粮袋；J.silo 单座粮仓
//   车和牲口：chariot(x, y, k, t, dir) 两匹马的轻车，返回车上站人的位置；camel(x, y, k, t, dir, pack) 骆驼
//   吃喝：cup(x, y, k, wine) 法老的杯；loaves(x, y, k) 几个饼；board(x, y, k) 摆好饭食的矮桌
// 另外 exodus-1.js 的 exodusProps(K) 全部带过来：nile、reeds、palm、house、home、silo、pylon、hall、room、lamp、pot、basket、donkey、desert、prints、say、day、far、earth……
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { eden } from './genesis-2.js';
import { egyptian } from './genesis-12.js';
import { MUD, RED, SAND, STRAW, WOOD, exodusProps } from './exodus-1.js';

export const EGYPT = '112,212,216', WIFE = '186,238,168', CROWN = '190,152,244', TRADER = '246,160,92', WINE = '#7a2440', WINELINE = '236,130,160', LINEN = '244,240,226', TEAL = '110,190,190';
const RND = (() => { const r = seeded(3907); return Array.from({ length: 900 }, () => r()); })();

export function josephProps(K) {
  const { g, at, ell, fill, horse, ink, light, path, ring, seg, spokes } = K;
  const X = exodusProps(K), Y = egyptian(K, X), P = { ...X, ...Y }, { box, fade, glow, lamp, pot, quad, shape, silo, straw } = P, { glory } = eden(K);

  // ── 人 ──
  const joseph = (x, y, now, k = 1, a = 1) => { glow(x, y, 34 * k, 0.4 * a, GOLD); light(x, y, 5.8 * k * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a); };
  const egy = (x, y, r = 3.6, a = 1) => light(x, y, r, EGYPT, a);
  const master = (x, y, now, k = 1, a = 1, c = EGYPT) => { light(x, y, 6.6 * k * (1 + 0.04 * Math.sin(now * 1.8)), c, a); ring(x, y, 11.5 * k, c, 0.75 * a, 1.2); };
  /** 金链：一颗颗金珠穿成一整圈，中间在 (x, y) */
  const chain = (x, y, r, a = 1) => fade(a, () => { const N = 22; for (let n = 0; n < N; n++) { const t = TAU / 4 + (n / N) * TAU, q = n ? 0.085 : 0.16; ell(x + Math.cos(t) * r, y + Math.sin(t) * r, r * q, r * q); fill('#ffe29e'); ink('150,104,44', 1, 0.6); } });
  const lord = (x, y, now, k = 1, a = 1) => { joseph(x, y, now, k, a); chain(x, y, 12.5 * k, a); };
  /** 法老：紫光，上面一顶红白双冠 */
  const king = (x, y, k = 1, a = 1) => { glow(x, y, 40 * k, 0.35 * a, CROWN); light(x - 5 * k, y, 6 * k, CROWN, a); fade(a, () => Y.crown(x + 11 * k, y + 6 * k, k * 0.86)); };

  // ── 衣服与信物 ──
  const CLOTH = '#d9cfb4', FOLD = '132,112,86';
  /** 撇下的外衣：摊在地上皱成一片，织边和流苏拖在一旁。(x, y) 在它上方，落地在 y + 66k */
  const held = (x, y, k, now, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const B = () => { shape([[-44, 66], [-42, 57, -26, 58], [-14, 50, 2, 55], [18, 60, 30, 55], [48, 54, 58, 60], [72, 59, 80, 65], [60, 72, 30, 69], [-10, 73, -44, 66]]); g.closePath(); };
    for (let n = 0; n < 13; n++) seg(74 - n * 1.2, 60 + n * 0.8, 86 - n * 0.6, 61 + n * 0.95, '232,222,196', 1, 1.1);
    B(); fill(CLOTH); ink('255,248,230', 1, 1.4); g.save(); B(); g.clip(); for (const [u, c, lw] of [[64, '58,128,140', 4], [56, '176,82,56', 2.4], [-34, '58,128,140', 3]]) { shape([[u, 48], [u + 4, 62, u - 4, 74]]); ink(c, 1, lw); } for (const [p, q, r] of [[-28, 62, -4], [2, 64, 34], [30, 62, 54], [-6, 58, 16]]) { shape([[p, q], [(p + r) / 2, q - 5, r, q + 1]]); ink(FOLD, 0.85, 1.3); } g.restore();
  }));
  /** 叠好的外衣，底边在 y，流苏垂下来 */
  const folded = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 12; n++) seg(-23 + n * 2.6, -4, -23.6 + n * 2.6, 6 + (n % 2), '232,222,196', 1, 1.1); for (let r = 0; r < 3; r++) { const w = 30 - r * 2, yy = -r * 6; shape([[-w, yy - 1], [-w - 3, yy - 4, -w, yy - 7], [0, yy - 9 - (r === 2 ? 2 : 0), w, yy - 6.5], [w + 3, yy - 3, w, yy], [0, yy + 1.4, -w, yy - 1]]); g.closePath(); fill(r % 2 ? '#c9bd9e' : CLOTH); ink('255,248,230', 1, 1.2); } shape([[-29, -2.6], [0, -1, 30, -2.2]]); ink('58,128,140', 1, 2); shape([[-27, -9], [0, -8, 28, -8.6]]); ink('176,82,56', 1, 1.6); for (const u of [-14, 3, 17]) { shape([[u, -20], [u + 3, -17, u + 1, -14]]); ink(FOLD, 0.9, 1.2); } }));
  /** 细麻衣：很薄的白布，密密的细褶，搭在木架的横杆上。杆子在 (x, y)，约 60 宽 78 高 */
  const linen = (x, y, k, now, a = 1, frame = 1) => at(x, y, 0, () => { g.scale(k, k); if (frame) { for (const e of [-1, 1]) { seg(e * 40, -3, e * 43, 92, WOOD, 1, 3); seg(e * 43 - 8, 92, e * 43 + 8, 92, WOOD, 1, 3); } } fade(a, () => { glow(0, 38, 78, 0.5, LINEN); const w = Math.sin(now * 0.9) * 1.4, B = () => { shape([[-29, -1], [-31, 34, -35 + w, 73], [-18, 78, 0, 74], [18, 78, 35 + w, 73], [31, 34, 29, -1]]); g.closePath(); }; for (let n = 0; n < 24; n++) seg(-34 + n * 2.95 + w, 74, -34.4 + n * 2.97 + w, 80 + (n % 2), LINEN, 0.95, 0.9); B(); fill('#e9e4d2'); ink('255,255,246', 1, 1.4); g.save(); B(); g.clip(); for (let n = -10; n <= 10; n++) { shape([[n * 2.8, 0], [n * 2.9 + Math.sin(n) * 1.4, 36, n * 3.4 + w, 80]]); ink('150,146,140', n % 3 ? 0.5 : 0.9, n % 3 ? 0.7 : 1.1); } g.restore(); }); if (frame) seg(-46, -3, 46, -3, WOOD, 1, 3.6); });
  /** 印戒：金圈，上面一块椭圆的金牌刻着记号。中间在 (x, y) */
  const signet = (x, y, k, rot = 0, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); glow(0, 0, 34, 0.55, GOLD); ell(0, 5, 11, 12); ink('120,82,34', 1, 5.4); ell(0, 5, 11, 12); ink('255,214,128', 1, 3.6); ell(0, 5, 11, 12, 0, 2.4, 4.2); ink('255,246,214', 1, 1.2); ell(0, -9, 14, 7.4); fill('#d8a848'); ink('255,236,180', 1, 1.6); ell(0, -9, 11, 5.2); ink('112,76,30', 1, 0.9); g.beginPath(); g.arc(-5.4, -8.6, 2.2, Math.PI, TAU); ink('96,62,24', 1, 1.2); path([[-1.6, -7], [0, -10], [1.6, -7], [3.2, -10]]); ink('96,62,24', 1, 1.1); for (const u of [5.6, 7.6]) seg(u, -11, u, -7, '96,62,24', 1, 1.1); }));

  // ── 波提乏的家 ──
  /** 护卫长的宅院：泥砖抹白，平顶，上面高出一间有小窗的厅，门前两根柱子。约 170 宽 100 高 */
  const villa = (x, y, k, { lit = 0.8 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const W = '#4b465c', win = (u, v) => { box(u - 5, v, 10, 8, `rgba(${GOLD},${0.3 + 0.6 * lit})`, SAND, 1, 0.9); for (const d of [-1.8, 1.6]) seg(u + d, v, u + d, v + 8, '60,46,40', 1, 1.1); };
    box(-42, -98, 84, 38, W, SAND, 1, 1.3); quad([[-42, -98], [-46, -105], [46, -105], [42, -98]], '#5c566c', SAND, 1, 1.2); for (const u of [-28, 0, 28]) win(u, -90);
    box(-84, -62, 168, 62, W, SAND, 1, 1.5); quad([[-84, -62], [-88, -69], [88, -69], [84, -62]], '#5c566c', SAND, 1, 1.3); for (let u = -82; u < 84; u += 8) seg(u, -68, u, -63, SAND, 0.4, 0.8); for (const u of [-64, -44, 44, 64]) win(u, -52); seg(-84, -14, -30, -14, '176,96,70', 0.9, 2); seg(30, -14, 84, -14, '176,96,70', 0.9, 2); for (let n = 0; n < 16; n++) { const u = -80 + RND[n] * 160; if (Math.abs(u) > 34) seg(u, -36 + RND[n + 20] * 20, u + 9, -36 + RND[n + 20] * 20, SAND, 0.25, 0.7); }
    box(-13, -44, 26, 44, '#0c0f1c', SAND, 1, 1.4); { const q = g.createLinearGradient(0, -44, 0, 0); q.addColorStop(0, `rgba(246,196,112,${0.45 * lit})`); q.addColorStop(1, `rgba(255,216,140,${0.95 * lit})`); box(-13, -44, 26, 44, q); }
    box(-32, -56, 64, 7, '#5c566c', SAND, 1, 1.3); for (const e of [-1, 1]) P.column(e * 25, 2, 51, 8); quad([[-34, 2], [34, 2], [40, 8], [-40, 8]], '#3a3648', SAND, 0.9, 1);
  });
  /** 屋里：抹灰的墙，一道彩带，木梁，地面。floor 是墙脚的 y */
  const manor = (now, { warm = 1, floor = 206, tint } = {}) => {
    const q = g.createLinearGradient(0, 30, 0, floor); q.addColorStop(0, '#1a1a30'); q.addColorStop(1, '#2c2740'); g.fillStyle = q; g.fillRect(L - 300, -400, R - L + 600, 1100); if (warm) glow(200, 130, 300, 0.24 * warm); if (tint) glow(200, 130, 340, 0.4, tint);
    g.fillStyle = '#0f1022'; g.fillRect(L - 300, -400, R - L + 600, 420); for (let n = -9; n < 16; n++) quad([[n * 52 + 6, 20], [n * 52 + 22, 20], [n * 52 + 20, 36], [n * 52 + 8, 36]], '#4a3426', WOOD, 0.8, 1); seg(L, 20, R, 20, WOOD, 0.9, 2); 
    seg(L, 52, R, 52, SAND, 0.5, 1); seg(L, 68, R, 68, SAND, 0.5, 1); for (let n = -28; n < 54; n++) { const x = n * 15.4; const c = n % 2 ? TEAL : '196,110,84'; for (const e of [-1, 1]) { shape([[x, 66], [x + e * 2.4, 60, x + e * 5.6, 55.5]]); ink(c, 0.8, 1.2); shape([[x, 66], [x + e * 5, 63, x + e * 7, 60]]); ink(c, 0.6, 1); } seg(x, 66, x, 55, GOLD, 0.6, 1); } // 墙上一道莲花边
    for (const [d, c] of [[38, '150,82,66'], [34, '70,140,146']]) seg(L, floor - d, R, floor - d, c, 0.7, 2.2); g.fillStyle = 'rgba(16,14,30,0.45)'; g.fillRect(L - 300, floor - 32, R - L + 600, 32);
    g.fillStyle = '#2d2735'; g.fillRect(L - 300, floor, R - L + 600, 700); for (let n = 0; n < 8; n++) seg(L, floor + n * (5 + n), R, floor + n * (5 + n), SAND, n ? 0.13 : 0.8, n ? 0.7 : 1.3); for (let n = -14; n < 15; n++) seg(200 + n * 34, floor, 200 + n * 58, floor + 100, SAND, 0.1, 0.7);
  };
  /** 一扇木门：石门框，门扇的轴在左边。底边中间在 (x, y)，约 56 宽 112 高。open 0 关 → 1 全开；lit 门里的亮 */
  const leaf = (x, y, k, open = 0, lit = 0.6, c = GOLD) => at(x, y, 0, () => {
    g.scale(k, k); box(-31, -112, 62, 112, '#4a4454', SAND, 1, 1.4); quad([[-34, -112], [-38, -122], [38, -122], [34, -112]], '#5c566c', SAND, 1, 1.3); for (let u = -34; u < 36; u += 7) seg(u, -121, u, -113, SAND, 0.45, 0.9); box(-22, -102, 44, 102, '#0a0c18', SAND, 1, 1.3);
    if (open > 0.01) { const q = g.createLinearGradient(0, -102, 0, 0); q.addColorStop(0, `rgba(${c},${0.18 * lit})`); q.addColorStop(1, `rgba(${c},${0.6 * lit})`); box(-22, -102, 44, 102, q); }
    const w = 44 * (1 - open * 0.8), d = open * 9, W = '#5e4430'; quad([[-22, -102], [-22 + w, -102 + d], [-22 + w, d], [-22, 0]], W, '214,166,108', 1, 1.4); for (let n = 1; n < 5; n++) { const u = n / 5; seg(-22 + w * u, -102 + d * u + 1, -22 + w * u, d * u - 1, '30,20,16', 0.8, 1); } for (const v of [0.14, 0.5, 0.86]) seg(-22, -102 + 102 * v, -22 + w, -102 + 102 * v + d, '214,166,108', 0.95, 2.6);
  });
  /** 一道门里漏出来、斜在地上的光 */
  const spill = (x, y, w, len, c, a) => { if (a <= 0.01) return; const q = g.createLinearGradient(0, y, 0, y + len); q.addColorStop(0, `rgba(${c},${0.5 * a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; path([[x - w / 2, y], [x + w / 2, y], [x + w * 0.9, y + len], [x - w * 0.3, y + len]]); g.closePath(); g.fill(); };
  const stool = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { shape([[e * 12, -20], [e * 9, -10, e * 13, 0]]); ink(WOOD, 1, 3); } seg(-12, -8, 12, -8, WOOD, 0.8, 1.4); shape([[-17, -23], [0, -17, 17, -23], [16, -18], [0, -13, -16, -18]]); g.closePath(); fill('#7a5a3c'); ink(SAND, 1, 1.2); });
  const chest = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) seg(e * 34, -8, e * 34, 0, WOOD, 1, 5); box(-40, -40, 80, 33, '#5e4430', '214,166,108', 1, 1.5); for (const [v, c] of [[-35, TEAL], [-31, '196,110,84'], [-13, TEAL]]) seg(-39, v, 39, v, c, 0.9, 1.8); for (let u = -34; u < 38; u += 8.5) path([[u - 3, -17], [u, -26], [u + 3, -17]]), ink(GOLD, 0.6, 1); quad([[-44, -40], [-44, -44], [0, -50], [44, -44], [44, -40]], '#7a5a3c', '214,166,108', 1, 1.4); ell(0, -43.5, 2.6, 2); fill('#f0d090'); });
  /** 灯：一只矮陶灯，搁在一块泥砖上。底在 (x, y) */
  const stand = (x, y, k, now, a = 1) => at(x, y, 0, () => { g.scale(k, k); box(-13, -10, 26, 10, '#4a3a42', SAND, 0.9, 1.1); seg(-13, -5, 13, -5, SAND, 0.3, 0.8); Y.cresset(0, -10, 1, now, a); });

  // ── 监牢 ──
  /** 从牢门走下石阶的路：t 0 在门口，1 到牢底 */
  const STEP = (t) => { const q = cl(t); return q < 0.72 ? [lerp(56, 142, q / 0.72), lerp(118, 206, q / 0.72)] : [lerp(142, 178, (q - 0.72) / 0.28), lerp(206, 226, (q - 0.72) / 0.28)]; };
  /** 半在地下的牢房：左边高处是牢门，一道石阶下来；右上角墙高处三道窄缝透光。day 窗外 0 夜 1 日，open 牢门开几成，bolt 门闩插上几成 */
  const prison = (now, { day = 0, open = 0, bolt = 1, warm = 0.2 } = {}) => {
    g.fillStyle = '#12131f'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let y = -80, m = 0; y < 214; y += 14, m++) for (let x = L - 60 + (m % 2) * 17, c = 0; x < R; c++) { const w = 32 + RND[(m * 31 + c * 7) % 900] * 5, v = RND[(m * 13 + c * 17) % 900]; box(x + 1, y + 1, w - 2, 12, v < 0.3 ? '#2c232b' : v < 0.6 ? '#261f28' : '#211b25', MUD, 0.3, 0.8); x += w; }
    g.fillStyle = '#0b0c16'; g.fillRect(L - 300, -400, R - L + 600, 420); seg(L, 20, R, 20, PALE, 0.5, 1.4); if (warm) glow(200, 190, 260, warm);
    g.fillStyle = '#1d1a26'; g.fillRect(L - 300, 212, R - L + 600, 600); for (let n = 0; n < 7; n++) seg(L, 212 + n * (5 + n), R, 212 + n * (5 + n), SAND, n ? 0.12 : 0.6, n ? 0.7 : 1.2);
    // 窗：厚墙高处三道上窄下宽的缝
    const c = day > 0.5 ? '255,220,150' : '150,184,240'; glow(306, 66, 62, 0.35 + 0.3 * day, c); for (const u of [286, 306, 326]) { quad([[u - 5.5, 40], [u + 5.5, 40], [u + 7, 86], [u - 7, 86]], '#3a2d30', SAND, 0.7, 1); quad([[u - 2.6, 45], [u + 2.6, 45], [u + 3.4, 81], [u - 3.4, 81]], day > 0.5 ? '#e0b26c' : '#2c4a86'); if (day <= 0.5) { ell(u + 0.6, 52 + (u % 7) * 3, 0.9, 0.9); fill('#e8f0ff'); } }
    // 窗里落在地上的一块光
    { const a = 0.18 + 0.3 * day; for (let n = 0; n < 3; n++) quad([[236 + n * 21, 226], [244 + n * 21, 226], [228 + n * 23, 252], [217 + n * 23, 252]], `rgba(${c},${a})`); }
    // 牢门与石阶
    box(24, 44, 60, 82, '#2c2b3a', PALE, 0.9, 1.4); box(32, 52, 44, 74, '#07080f', PALE, 0.8, 1); if (open > 0.02) { const q = g.createLinearGradient(0, 52, 0, 126); q.addColorStop(0, `rgba(246,196,112,${0.25 * open})`); q.addColorStop(1, `rgba(255,216,140,${0.8 * open})`); box(32, 52, 44, 74, q); glow(54, 100, 80, 0.5 * open, GOLD); }
    { const w = 44 * (1 - open * 0.82), d = open * 7; quad([[32, 52], [32 + w, 52 + d], [32 + w, 126 + d * 0.4], [32, 126]], '#4a3526', '196,150,100', 1, 1.5); for (let n = 1; n < 5; n++) seg(32 + (w * n) / 5, 54 + (d * n) / 5, 32 + (w * n) / 5, 125, '24,16,14', 0.85, 1.1); for (const v of [68, 110]) { seg(32, v, 32 + w, v + d * 0.6, '34,24,18', 1, 5); seg(32, v, 32 + w, v + d * 0.6, '132,94,60', 1, 3); } if (open < 0.5) { const bx = lerp(20, 0, bolt); seg(48 + bx, 94, 82 + bx, 94, '30,20,16', 1, 7); seg(48 + bx, 94, 82 + bx, 94, '232,190,130', 1, 4.4); } }
    for (let n = 0; n < 6; n++) { const x0 = 24 + n * 15, y0 = 126 + n * 14.4; path([[L - 300, y0], [x0 + 62, y0], [x0 + 62, 213], [L - 300, 213]]); g.closePath(); if (!n) fill('#22202c'); quad([[24, y0], [x0 + 62, y0], [x0 + 62, y0 + 14.4], [24, y0 + 14.4]], n % 2 ? '#2a2836' : '#262432', PALE, 0.55, 1); seg(24, y0, x0 + 62, y0, PALE, 0.85, 1.4); }
  };
  /** 地上的草席 */
  const mat = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); quad([[-34, 6], [28, 6], [38, -7], [-24, -7]], '#5a4a2c', STRAW, 0.95, 1.1); for (let n = 1; n < 9; n++) seg(-34 + n * 6.9, 6, -24 + n * 6.9, -7, STRAW, 0.5, 0.8); for (const v of [-3, 1.6]) seg(-30 - v, v, 31 - v, v, '110,84,44', 0.9, 0.9); });

  // ── 粮食 ──
  const heap = (x, y, w, h, a = 1) => { if (h < 0.6 || a <= 0.01) return; fade(a, () => { const H = () => { shape([[x - w / 2, y], [x - w * 0.28, y - h * 0.5, x - w * 0.08, y - h * 0.94], [x, y - h * 1.06, x + w * 0.09, y - h * 0.92], [x + w * 0.3, y - h * 0.46, x + w / 2, y], [x, y + Math.min(7, h * 0.12), x - w / 2, y]]); g.closePath(); }; H(); fill('#9a7434'); ink('255,226,158', 1, 1.3); g.save(); H(); g.clip(); const N = Math.min(230, Math.round((w * h) / 26)); for (let n = 0; n < N; n++) { const u = RND[(n * 3) % 900] - 0.5, v = RND[(n * 3 + 1) % 900]; ell(x + u * w * (1 - v * 0.7), y - v * h, 1.7, 1, RND[(n * 3 + 2) % 900] * 3); fill(n % 3 ? 'rgba(240,206,124,0.95)' : 'rgba(255,238,190,0.95)'); } g.restore(); }); };
  const sack = (x, y, k, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-10, 0], [-15, -12, -8, -22], [-4, -25], [-8, -31], [0, -28, 8, -31], [4, -25], [15, -14, 11, 0], [0, 3, -10, 0]]); g.closePath(); fill('#7a6244'); ink(SAND, 1, 1.2); seg(-5, -25, 5, -25, '110,62,40', 1, 2.2); for (const u of [-5, 1, 6]) { shape([[u * 0.5, -22], [u * 1.3, -12, u, -2]]); ink('70,50,36', 0.8, 0.9); } }));
  /** 存粮的城：泥砖围墙和角楼，墙里一排圆顶粮仓。约 196 宽 */
  const storeCity = (x, y, k, up = 1, full = 0) => at(x, y, 0, () => { g.scale(k, k); const h = 46 * up; [-57, -19, 19, 57].forEach((q, n) => { const b = ramp(up, 0.35 + n * 0.07, 0.6 + n * 0.07); if (b > 0.02) at(q, -22, 0, () => { g.scale(1, b); silo(0, 0, 0.86, cl(full * 4 - n)); }); }); box(-86, -h * 0.72, 172, h * 0.72 + 6, '#4a3a42', SAND, 1, 1.5); for (let r = 0, y0 = 0; y0 < h * 0.72; y0 += 6, r++) { seg(-86, -y0, 86, -y0, MUD, 0.45, 0.6); for (let q = -80 + (r % 2) * 6; q < 86; q += 12) seg(q, -y0, q, Math.max(-h * 0.72, -y0 - 6), MUD, 0.35, 0.6); } for (const e of [-1, 1]) { box(e * 86 - 11, -h, 22, h + 6, '#56444a', SAND, 1, 1.5); box(e * 22 - 7, -h * 0.9, 14, h * 0.9 + 6, '#56444a', SAND, 1, 1.4); } box(-14, -h * 0.55, 28, h * 0.55 + 6, '#0c0f1e', SAND, 1, 1.2); if (full > 0.02) { box(-14, -h * 0.55, 28, h * 0.55 + 6, `rgba(${STRAW},${0.5 * cl(full * 2)})`); } });

  // ── 车和牲口 ──
  /** 两匹马拉的轻车（新王国的样子：两个六根辐条的轮子，后面敞开的矮车厢）。(x, y) 是车轮着地的地方，头朝 dir；返回车上站人的位置 */
  const chariot = (x, y, k, t, dir = 1, coat = ['#5c4436', '246,214,170', '232,120,84']) => { at(x, y, 0, () => { g.scale(k * dir, k); horse(104, -7, 1.02, t + 0.8, 0.9, ['#443440', '214,190,170', TEAL]); path([[4, -24], [44, -24], [84, -44], [108, -47]]); ink('60,38,26', 1, 5); path([[4, -24], [44, -24], [84, -44], [108, -47]]); ink('255,214,128', 1, 2.6); spokes(-6, -21, 18, t * 0.7, '196,150,100', 0.7);
    shape([[-24, -23], [-26, -40, -18, -44], [4, -52, 20, -50], [29, -46, 30, -23]]); g.closePath(); fill('#6a4a24'); ink('255,226,158', 1, 1.8); shape([[-18, -27], [-19, -37, -13, -39], [4, -45, 16, -44], [23, -42, 24, -27]]); g.closePath(); ink(TEAL, 0.95, 1.6); for (const u of [-8, 2, 12]) { ell(u, -34, 3, 3); fill('#f0cf86'); ink('110,72,30', 1, 0.8); } seg(-28, -22, 34, -22, '255,226,158', 1, 3); spokes(2, -18, 18, t * 0.7, '255,214,128', 1); horse(96, 0, 1.08, t, 1, coat); }); return [x - 2 * k * dir, y - 62 * k]; };
  /** 单峰骆驼，头朝 dir */
  const camel = (x, y, k, t, dir = 1, pack = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '240,214,172', B = '#7a5c42'; for (const [lx, ph] of [[-21, 0], [-14, 2.4], [15, 3.3], [22, 0.9]]) { const w = Math.sin(t + ph) * 5; path([[lx, -36], [lx + w * 0.5, -19], [lx + w, -1]]); ink(E, 1, 5); path([[lx, -36], [lx + w * 0.5, -19], [lx + w, -2]]); ink('122,92,66', 1, 2.8); } shape([[-30, -50], [-38, -42, -35, -28]]); ink(E, 1, 1.5);
    shape([[-31, -48], [-22, -58, -12, -62], [-4, -84, 8, -64], [18, -56, 28, -54], [38, -52, 42, -66], [43, -78, 50, -84], [60, -87, 67, -79], [70, -73, 63, -72], [55, -71, 53, -68], [52, -46, 36, -36], [20, -28, 0, -32], [-24, -30, -31, -48]]); g.closePath(); fill(B); ink(E, 1, 1.5); shape([[50, -83], [46, -90, 51, -89], [54, -87, 54, -84]]); g.closePath(); fill(B); ink(E, 1, 1); ell(58, -80, 1.2, 1.2); fill('#140d0a'); path([[52, -84], [57, -73], [47, -58]]); ink('214,90,66', 1, 1.3);
    if (pack) { shape([[-19, -58], [-3, -84, 13, -60], [18, -44, 13, -34], [-3, -30, -19, -35], [-23, -46, -19, -58]]); g.closePath(); fill('#6a3f34'); ink(STRAW, 1, 1.3); for (let n = 0; n < 5; n++) seg(-17 + n * 7.4, -56 - (2 - Math.abs(n - 2)) * 6, -17 + n * 7.4, -34, STRAW, 0.6, 1); seg(-20, -46, 16, -46, TEAL, 0.9, 1.6); } });

  // ── 吃喝 ──
  /** 法老的杯：宽口、像半开的莲花，没有高脚。底在 (x, y)，约 30 宽 26 高；wine 满几成 */
  const cup = (x, y, k, wine = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); ell(0, -25, 16, 4.6); fill('#4a3418'); ink('255,236,180', 1, 1.4); if (wine > 0.03) { ell(0, -25 + (1 - wine) * 3, 13.6 * (0.6 + 0.4 * wine), 3.5 * (0.6 + 0.4 * wine)); fill(WINE); ink(WINELINE, 1, 0.9); } const B = () => { shape([[-16, -25], [-15, -8, -5, -2], [-6, 0], [6, 0], [5, -2], [15, -8, 16, -25], [8, -20, 0, -20.4], [-8, -20, -16, -25]]); g.closePath(); }; B(); fill('#c8963c'); ink('255,236,180', 1, 1.5); g.save(); B(); g.clip(); for (let n = -3; n <= 3; n++) { shape([[n * 1.6, -1], [n * 3.6, -10, n * 5, -24]]); ink('112,76,30', 0.95, 1.1); } g.restore(); }));
  /** 几个饼：圆的、尖的，还有划了口子的长饼 */
  const loaves = (x, y, k, n0 = 6) => at(x, y, 0, () => { g.scale(k, k); const C = '#c89a5c', E = '255,232,186'; const B = [() => { ell(-17, -5, 9.5, 5.4); fill(C); ink(E, 1, 1.1); for (const u of [-20, -16]) seg(u, -8, u + 2, -3, '122,78,38', 1, 1); }, () => { shape([[8, 0], [10, -16, 15, -18], [20, -16, 22, 0]]); g.closePath(); fill('#d6ac6c'); ink(E, 1, 1.1); }, () => { ell(1, -5, 9, 5.6); fill('#b98848'); ink(E, 1, 1.1); for (const u of [-4, 1, 5]) seg(u - 1, -7.6, u + 1.4, -3.4, '122,78,38', 1, 1); }, () => { ell(-8, -13, 9.5, 5); fill('#d6ac6c'); ink(E, 1, 1.1); for (const u of [-11, -7, -3]) seg(u - 1, -15.5, u + 1, -11, '122,78,38', 1, 1); }, () => { shape([[-1, -11], [1, -25, 6, -27], [10, -25, 11, -10]]); g.closePath(); fill(C); ink(E, 1, 1.1); }, () => { ell(24, -3.6, 6.4, 4); fill(C); ink(E, 1, 1); }]; for (let n = 0; n < n0; n++) B[n](); });
  /** 摆好饭食的矮桌，桌脚在 y */
  const board = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) seg(e * 36, -20, e * 39, 0, WOOD, 1, 3.6); quad([[-52, -20], [52, -20], [46, -27], [-46, -27]], '#7a5a3c', '214,166,108', 1, 1.4); loaves(-20, -23, 0.82, 5); for (let n = 0; n < 13; n++) { const r = Math.floor((Math.sqrt(8 * n + 1) - 1) / 2), c = n - (r * (r + 1)) / 2; ell(19 + (c - r / 2) * 4.6 * -1, -41 + r * 3.7, 2.5, 2.5); fill('#6a3a6e'); ink('214,170,226', 1, 0.7); } pot(40, -23, 24, 1); });

  return { ...P, board, camel, chain, chariot, chest, cup, egy, folded, glory, heap, held, joseph, king, leaf, linen, loaves, lord, manor, master, mat, prison, sack, signet, spill, stand, STEP, stool, storeCity, straw, villa };
}

export const BEATS = [
  { at: '约瑟被带下埃及去', set: 'road', dur: 7, p: { on: 1 } },
  { at: '以实玛利人手里买了他', set: 'buy', dur: 7, p: { on: 1 } },
  { at: '事事办得成的人', set: 'yard', dur: 7.5, p: { on: 1 } },
  { at: '主人看出耶和华与他同在', set: 'attend', dur: 7, p: { on: 1 } },
  { at: '主人派他管自己的家', set: 'stores', dur: 7, p: { open: 1, last: 0 } },
  { at: '家里的、田里的', set: 'bless', dur: 7, p: { on: 1 } },
  { at: '除了自己吃的饭', set: 'meal', dur: 6.5, p: { on: 1 } },
  { at: '看上了约瑟', set: 'pass', dur: 6.5, p: { on: 1 } },
  { at: '没有留下一样不给我', set: 'stores', dur: 6.5, p: { open: 1, last: 1 }, no: 1 },
  { at: '得罪上帝呢', set: 'turn', dur: 7, p: { on: 1 } },
  { at: '她天天对约瑟这样说', set: 'daily', dur: 7.5, p: { on: 1 } },
  { at: '没有一个在屋里', set: 'empty', dur: 6.5, p: { on: 1 } },
  { at: '约瑟把衣服撇在她手里', set: 'flee', dur: 7, p: { on: 1 } },
  { at: '就叫来家里的人', set: 'call', dur: 6.5, p: { on: 1 } },
  { at: '那人进来要同她睡', set: 'lie', dur: 7, p: { on: 1 } },
  { at: '等他的主人回家', set: 'wait', dur: 7, p: { night: 1, home: 0 } },
  { at: '她又说了同样的话', set: 'wait', dur: 6.5, p: { night: 1, home: 1 } },
  { at: '就发了怒', set: 'anger', dur: 6, p: { on: 1 } },
  { at: '把他关进监牢', set: 'jail', dur: 7.5, p: { on: 1 } },
  { at: '监牢主管的欢心', set: 'favor', dur: 7, p: { on: 1 } },
  { at: '牢里所有的囚犯', set: 'serve', dur: 7.5, p: { on: 1 } },
  { at: '一概不查看', set: 'trust', dur: 7, p: { on: 1 } },
];
const START = {
  road: { on: 0 }, buy: { on: 0 }, yard: { on: 0 }, attend: { on: 0 }, stores: { open: 0, last: 0 }, bless: { on: 0 }, meal: { on: 0 }, pass: { on: 0 }, turn: { on: 0 }, daily: { on: 0 }, empty: { on: 0 }, flee: { on: 0 }, call: { on: 0 }, lie: { on: 0 },
  wait: { night: 0, home: 0 }, anger: { on: 0 }, jail: { on: 0 }, favor: { on: 0 }, serve: { on: 0 }, trust: { on: 0 },
};

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, path, ring, seg, sky } = K;
  const J = josephProps(K), { board, box, camel, chest, curve, day, earth, egy, fade, far, folded, folk, glory, glow, held, house, joseph, lamp, leaf, loaves, manor, master, mat, nile, one, ox, palm, pot, prints, prison, pylon, pyramid, quad, reeds, rock, room, sack, say, shape, shrub, silo, spill, stand, STEP, stool, sun, villa } = J;
  const trader = (x, y, r = 4.4, a = 1) => one(x, y, TRADER, r, a);
  const wife = (x, y, r) => K.light(x, y, r, WIFE, 1);
  /** 田里一垄垄的麦子：grow 长到几成 */
  const wheat = (x0, x1, y0, y1, rows, grow, now) => { for (let r = 0; r < rows; r++) { const v = rows < 2 ? 1 : r / (rows - 1), y = lerp(y0, y1, v), z = lerp(0.6, 1.1, v); for (let x = x0 + (r % 2) * 6, n = 0; x < x1; x += 11 * z, n++) { const h = 26 * z * cl(grow * 1.3 - RND[(r * 41 + n * 3) % 900] * 0.3), w = Math.sin(now * 1.1 + x * 0.05 + r) * 1.8; if (h < 1) continue; seg(x, y, x + w, y - h, STRAW, 0.8, 1); if (grow > 0.5) for (let m = 0; m < 3; m++) for (const e of [-1, 1]) { ell(x + w + e * 1.5 * z, y - h - 1 + m * 3 * z, 1.2 * z, 2 * z, e * 0.5); fill(`rgba(255,220,140,${cl((grow - 0.5) * 3)})`); } } } };

  return {
    road({ s, now, p }) {
      // 从东边（右）的旷野走下来，到西边（左）的埃及：骆驼队，约瑟被一根绳子牵着走在后面
      const k = p.on, X = lerp(460, 128, k), m = k < 0.98 ? s * 5 : 0; day(0.7); sun(318, 74, 11, now); pyramid(-120, 172, 0.7); far(166, 0.7); earth(172, '#3a2f3a', SAND, 0.6); pylon(46, 178, 0.6); palm(112, 180, 44, 0.95); palm(136, 184, 34, 0.9); for (let n = 0; n < 20; n++) { const x = 200 + RND[n] * 620, y = 190 + RND[n + 20] * 66; n % 2 ? shrub(x, y, 1) : rock(x, y, 17, 8); }
      camel(X, 246, 0.86, m, -1); trader(X - 62, 238); camel(X + 104, 250, 0.9, m + 1.4, -1); trader(X + 44, 242); const jx = X + 184, jy = 240; path([[X + 134, 216], [X + 160, 232], [jx - 5, jy]]); ink(STRAW, 1, 1.4); prints((t) => [lerp(jx + 260, jx + 6, t), 252], 1, GOLD, 1, 0.06); joseph(jx, jy, now); trader(jx + 34, 236);
    },
    buy({ s, now, p }) {
      // 宅院门前：一堆称过的碎银子推到商人那边，金光走到护卫长这边
      const k = ramp(s, 0.4, 3), j = ramp(s, 2.8, 6); day(0.55); far(150, 0.7); earth(158, '#33293a', SAND, 0.6); villa(96, 184, 0.98, { lit: 0.9 }); palm(206, 182, 60, 0.9); palm(-30, 186, 64, 0.9); camel(326, 214, 0.86, 0, 1); 
      for (const [x, y] of [[300, 236], [326, 246], [352, 238]]) trader(x, y, 4.8); master(92, 230, now, 1.1); egy(58, 238, 3.8); egy(46, 226, 3.4); const sx = lerp(128, 268, k), sy = 256; for (let n = 0; n < 16; n++) { const u = RND[n + 40] - 0.5, v = RND[n + 60]; ell(sx + u * 36 * (1 - v * 0.6), sy - v * 14, 4.4 + RND[n + 80] * 2, 3, RND[n] * 3); fill('#cfd8ea'); ink('110,122,156', 1, 0.8); } glow(sx, sy - 4, 30, 0.35, LAMP);
      prints((t) => [lerp(286, 126, t), 238], j, GOLD, 1, 0.07); joseph(lerp(280, 122, j), 228, now, 1.1);
    },
    yard({ s, now }) {
      // 院子里的活一样样办成：金光走过哪里，哪里就好了：水罐满了，火生起来，粮进了仓，灯亮了
      const k = ramp(s, 0.2, 6.6), X = lerp(20, 366, k), on = (x) => ramp(X, x - 14, x + 20); sky(1); far(120, 0.6); earth(132, '#2a2536', SAND, 0.5); glory(200, 26, 0.55, now, 56); box(L - 300, 112, R - L + 600, 40, '#443c4c', SAND, 0.9, 1.3); for (let x = L; x < R; x += 22) seg(x, 122 + (x % 3) * 6, x + 12, 122 + (x % 3) * 6, SAND, 0.22, 0.8); villa(200, 158, 0.72, { lit: 0.3 + 0.7 * on(200) }); palm(-90, 158, 60, 0.8); palm(490, 158, 60, 0.8);
      { const a = on(58); for (const [x, y, h] of [[42, 208, 30], [68, 214, 34], [90, 206, 27]]) { glow(x, y - h * 0.6, 34, 0.5 * a, GOLD); pot(x, y, h, 0.5 + 0.5 * a); if (a > 0.05) { ell(x, y - h, h * 0.15 * a + 0.5, 1.9); fill('#7fb6ee'); ink(LAMP, a, 1); } } }
      { const a = on(150); quad([[132, 206], [138, 182], [164, 182], [170, 206]], '#6a4436', SAND, 1, 1.3); ell(151, 182, 13, 3.6); fill('#2a1a18'); ink(SAND, 1, 1.1); if (a > 0.05) { glow(151, 192, 44, 0.6 * a); for (const u of [-6, 1, 7]) J.tongue(151 + u, 182, 20 * a, 8, now * 4 + u, a); } }
      { const a = on(262); silo(262, 208, 0.92, a); if (a > 0.05) glow(262, 186, 44, 0.4 * a, STRAW); }
      { const a = on(330); board(334, 212, 0.86); fade(1 - a, () => { g.fillStyle = 'rgba(42,37,54,0.75)'; g.fillRect(286, 168, 96, 26); }); glow(334, 192, 46, 0.45 * a, GOLD); }
      prints((t) => [lerp(-40, X, t), 246 + Math.sin(t * 9) * 3], 1, GOLD, 1.1, 0.05); joseph(X, 236, now, 1.25);
    },
    attend({ s, now }) {
      // 屋里：约瑟走过三座灯架，灯一盏盏亮；坐在凳上的主人看着，光也往他这边移
      const k = ramp(s, 0.4, 5.4), X = lerp(346, 176, k); manor(now, { warm: 0.3 + 0.9 * k }); glory(X, 92, 0.5 * k, now, 46); for (const x of [310, 250, 190]) stand(x, 214, 1.05, now, cl((x + 30 - X) / 24, 0, 1)); stool(82, 234, 1.5); master(lerp(82, 104, ramp(s, 4, 6.6)), 192, now, 1.45); pot(38, 236, 34); prints((t) => [lerp(420, X + 6, t), 248], 1, GOLD, 1.1, 0.06); joseph(X, 238, now, 1.35); for (const x of [-60, -110, 450, 500]) stand(x, 214, 1.05, now, 0.9);
    },
    stores({ s, now, p, B }) {
      // 五间库房。主人退到一边，约瑟走过去，门一扇扇开了；第二次来：样样都开着，只有最右边那扇关着
      const no = p.last, D = [44, 122, 200, 278, 356], fd = B.no ? 1 : cl(s / 5.6); manor(now, { floor: 190, warm: 0.7 });
      D.forEach((x, n) => { const shut = n === 4 ? (B.no ? 1 : 0.999) : 0, a = shut ? 0 : ramp(fd, n * 0.2, n * 0.2 + 0.24); leaf(x, 190, 0.94, a * 0.98, 1, n === 4 ? WIFE : GOLD); if (a > 0.02) fade(a, () => { const u = x + 7; if (n === 0) for (const [d, h] of [[-3, 30], [8, 24]]) pot(u + d, 188, h); if (n === 1) { sack(u, 188, 0.9); sack(u + 6, 189, 0.7); } if (n === 2) { folded(u + 1, 188, 0.4); folded(u + 1, 178, 0.38); folded(u + 1, 168, 0.36); } if (n === 3) { J.basket(u - 1, 188, 1.05, '#d8ac54'); J.basket(u + 4, 176, 0.8, '#d8ac54'); } }); if (a > 0.02) spill(x, 191, 40, 50, GOLD, a * 0.8); });
      if (B.no) { glow(356, 130, 70, 0.55 * no, WIFE); spill(356, 191, 30, 12, WIFE, 0.9); const x = lerp(236, 170, ramp(s, 1.4, 5)); for (let n = 0; n < 4; n++) glow(D[n], 150, 44, 0.22, GOLD); prints((t) => [lerp(300, x + 8, t), 244], 1, GOLD, 1.1, 0.1); joseph(x, 232, now, 1.4); } else { master(lerp(150, 20, ramp(s, 0, 3.6)), 238, now, 1.25); joseph(lerp(60, 292, ramp(s, 0.6, 6)), 232, now, 1.35); }
    },
    bless({ s, now }) {
      // 光从上面照着：屋里灯亮着，田里麦子长高，牛羊多了
      const k = ramp(s, 0.2, 6); day(0.55); far(140, 0.7); earth(146, '#2f3336', '170,190,140', 0.5); glory(200, 28, 0.35 + 0.6 * k, now, 66); villa(98, 184, 0.92, { lit: 0.35 + 0.65 * k }); palm(6, 184, 58, 0.9); palm(196, 180, 46, 0.9); palm(-90, 184, 64, 0.8);
      wheat(226, 700, 176, 222, 5, k, now); wheat(-420, -40, 200, 230, 4, k, now); [[60, 246, 0], [148, 252, 0.3], [236, 254, 0.55], [320, 258, 0.75], [-40, 256, 0.5], [420, 256, 0.6]].forEach(([x, y, t], n) => fade(ramp(k, t, t + 0.2), () => (n % 2 ? J.sheep(x, y, 0.95, now * 0.8 + n, 1) : ox(x, y, 0.5, now * 0.6 + n)))); joseph(200, 214, now, 1.3);
    },
    meal({ s, now }) {
      // 主人只管坐在矮桌边吃饭；后面门开着，约瑟扛着粮、提着水来来回回
      manor(now, { warm: 1 }); leaf(100, 206, 1, 0.98, 0.8); leaf(300, 206, 1, 0.98, 0.8); const k = ramp(s, 0.2, 5.6), x = lerp(110, 292, k); prints((t) => [lerp(104, x, t), 214], 1, GOLD, 1, 0.09); sack(x + 13, 210, 0.7); joseph(x, 202, now, 1.2); for (let n = 0; n < 4; n++) if (k > n * 0.3) sack(318 + n * 11 - (n > 1 ? 16 : 0), 210 - (n > 1 ? 12 : 0), 0.62, ramp(k, n * 0.3, n * 0.3 + 0.1)); board(196, 270, 1.35); master(112, 244, now, 1.5); pot(40, 262, 34); stand(362, 262, 1.1, now, 1);
    },
    pass({ s, now }) {
      // 约瑟提着水走过，一扇门开了一条缝，门里的青光照到他脚边；他停住了
      const k = ramp(s, 0.2, 3.2), o = ramp(s, 1.8, 5); manor(now, { warm: 0.55 }); leaf(286, 206, 1.12, o * 0.55, 1, WIFE); fade(o, () => { glow(302, 158, 60, 0.5, WIFE); wife(302, 160, 5.4); say(292, 164, 2.75, now, WIFE, ramp(s, 3, 4), 54, 12, 0.35); }); spill(290, 208, 30, 56, WIFE, o); const x = lerp(-10, 158, k); prints((t) => [lerp(-120, x, t), 250], 1, GOLD, 1.1, 0.08); joseph(x, 238, now, 1.4); pot(x + 20, 252, 26); stand(74, 214, 1.05, now, 1); chest(136, 212, 0.8);
    },
    turn({ s, now }) {
      // 他离开那扇门，往光那边走；门在后面合上
      const k = ramp(s, 0.6, 5.6); sky(1); far(176, 0.6); earth(190, '#2a2536', SAND, 0.6); g.fillStyle = '#443c4c'; g.fillRect(L - 300, 62, 130 - L + 300, 132); seg(L, 62, 130, 62, SAND, 1, 2); seg(130, 62, 130, 194, SAND, 1, 1.6); for (let n = 0; n < 40; n++) { const x = L + RND[n] * (108 - L), y = 72 + RND[n + 50] * 116; seg(x, y, x + 12, y, SAND, 0.24, 0.8); } leaf(74, 194, 1, 0.5 * (1 - ramp(s, 1, 4)), 1, WIFE); spill(78, 196, 30, 40, WIFE, 1 - ramp(s, 1, 4)); glory(262, 44, 0.4 + 0.6 * k, now, 82); const Q = curve([92, 210], [150, 258], [214, 252], [266, 214]); prints(Q, k, GOLD, 1.2, 0.06); joseph(...Q(k), now, 1.6); palm(372, 206, 74, 0.8); palm(500, 206, 70, 0.7);
    },
    daily({ s, now }) {
      // 一天又一天：太阳一次次走过去，每一天门开一条缝，每一天脚印都绕开它
      const N = 5, d = Math.min(N - 0.001, (s / 7) * N), n0 = Math.floor(d), f = d - n0, last = s >= 7.4; sky(0.8); K.dawn(0.45); far(140, 0.6); earth(150, '#2f2837', SAND, 0.55); for (let n = 0; n <= n0; n++) { const u = n < n0 || last ? 1 : f, t = lerp(0.96, 0.96 - ((n + 1) / N) * 0.92, 1), a = n < n0 || last ? 1 : ramp(u, 0, 0.5); sun(200 + Math.cos(t * Math.PI) * 168, 104 - Math.sin(t * Math.PI) * 66, 8, now, a); }
      box(130, 78, 140, 98, '#443c4c', SAND, 1, 1.4); quad([[130, 78], [125, 70], [275, 70], [270, 78]], '#5c566c', SAND, 1, 1.3); leaf(200, 176, 0.76, last ? 0.4 : 0.45 * Math.sin(Math.PI * f), 1, WIFE); spill(202, 178, 24, 26, WIFE, last ? 0.8 : Math.sin(Math.PI * f)); palm(100, 178, 50, 0.8); palm(306, 178, 54, 0.8);
      for (let n = 0; n <= n0; n++) { const y = 198 + n * 13, Q = curve([-60, y - 14], [90, y - 12 + n * 2], [130, y + 22], [200, y + 22]), Q2 = curve([200, y + 22], [270, y + 22], [310, y - 12 + n * 2], [460, y - 14]), u = n < n0 || last ? 1 : f, W = (t) => (t < 0.5 ? Q(t * 2) : Q2(t * 2 - 1)); prints(W, u, GOLD, 0.95, 0.032); if (n === n0) { const [x, yy] = W(last ? 0.72 : f); joseph(x, yy - 7, now, 1.2); } }
    },
    empty({ s, now }) {
      // 空空的屋子：凳子空着，活儿撂在一边，一个人也没有；约瑟从门口进来，往里走
      const k = ramp(s, 0.5, 5.6); manor(now, { warm: 0.35 }); leaf(44, 206, 1.05, 0.98, 1, '255,214,150'); spill(50, 208, 44, 60, '255,214,150', 0.9); for (const [x, y] of [[122, 232], [168, 262], [246, 262], [292, 230]]) stool(x, y, 1.15); board(206, 238, 0.7); chest(210, 208, 0.72); pot(140, 268, 26); J.basket(270, 270, 1.1); leaf(356, 206, 1.05, 0.25, 0.8, WIFE); const Q = curve([56, 214], [90, 256], [150, 284], [206, 278]), Q2 = curve([206, 278], [262, 274], [310, 262], [328, 232]), W = (t) => (t < 0.5 ? Q(t * 2) : Q2(t * 2 - 1)); prints(W, k, GOLD, 1.1, 0.045); const [x, y] = W(k); joseph(x, y - 6, now, 1.35);
    },
    flee({ s, now }) {
      // 门里一点光，跟前只剩撇下的那件外衣；金光已经跑到外面，留下一串隔得很开的脚印
      const k = ramp(s, 0.3, 3.6), h = ramp(s, 0.1, 1.6); sky(0.9); K.dawn(0.35); far(170, 0.6); earth(184, '#33293a', SAND, 0.6); g.fillStyle = '#443c4c'; g.fillRect(L - 300, 40, 176 - L + 300, 148); quad([[L - 300, 40], [L - 300, 30], [184, 30], [176, 40]], '#5c566c', SAND, 1, 1.5); seg(176, 40, 176, 188, SAND, 1, 1.6); for (let n = 0; n < 46; n++) { const x = L + RND[n] * (150 - L), y = 52 + RND[n + 50] * 126; seg(x, y, x + 12, y, SAND, 0.24, 0.8); }
      leaf(108, 188, 1.16, 0.96, 1, WIFE); spill(112, 190, 48, 40, WIFE, 0.9); glow(104, 116, 50, 0.6, WIFE); wife(100, 108, 6); held(214, 150, 0.98, now, h); palm(330, 196, 70, 0.8); palm(470, 200, 76, 0.75);
      const Q = curve([200, 214], [240, 240], [290, 236], [372, 214]); for (let q = 0.04, n = 0; q < k; q += 0.085, n++) { const [x, y] = Q(q); ell(x, y + (n % 2 ? 5 : -3), 5.6, 2.7, -0.1); fill(`rgba(${GOLD},0.95)`); } const [x, y] = Q(k); joseph(x, y - 10, now, 1.6); for (let n = 0; n < 5; n++) seg(x - 18 - n * 3, y - 18 + n * 4, x - 36 - RND[n] * 22, y - 17 + n * 4, GOLD, 0.7 * (1 - ramp(s, 3.4, 5) * 0.5), 1.2);
    },
    call({ s, now }) {
      // 喊声传出去，家里的人提着灯从两边跑来，围着地上那件衣服
      manor(now, { warm: 0.7 }); leaf(200, 206, 1.12, 0.98, 1, WIFE); spill(200, 208, 46, 40, WIFE, 0.8); wife(202, 168, 6.4); for (const d of [2.7, 0.44]) say(202, 168, d, now, WIFE, 1, 90, 16, 0.34); folded(290, 226, 0.9); const P0 = [[70, 238], [98, 258], [134, 272], [270, 272], [304, 258], [334, 238], [44, 262], [362, 262]]; P0.forEach(([x, y], n) => { const t = ramp(s, 0.4 + RND[n] * 1.6, 3.2 + RND[n + 10] * 2), e = x < 200 ? -1 : 1, X = lerp(x + e * 260, x, t); egy(X, y, 5); lamp(X - e * 15, y - 1, 0.62, now + n, 1); });
    },
    lie({ s, now }) {
      // 地上真的脚印是金的，从门里往外跑；她说的是另一回事：红色的脚印倒过来，从外面往门里走，越说越多
      const k = ramp(s, 1.2, 6.4); manor(now, { warm: 0.4, floor: 180 }); leaf(68, 180, 0.98, 0.98, 1, WIFE); wife(80, 146, 6.4); spill(72, 182, 44, 34, WIFE, 0.8); const T = curve([96, 200], [170, 214], [260, 206], [420, 196]); for (let q = 0.02, n = 0; q < 0.98; q += 0.075, n++) { const [x, y] = T(q); ell(x, y + (n % 2 ? 5 : -3), 5.2, 2.4); fill(`rgba(${GOLD},${0.95 - 0.35 * k})`); }
      const F = curve([430, 252], [300, 270], [180, 262], [96, 216]); for (let q = 0.02, n = 0; q < k * 0.96; q += 0.06, n++) { const [x, y] = F(q); ell(x, y + (n % 2 ? 5 : -3), 5.4, 2.6); fill(`rgba(${RED},0.95)`); ell(x, y, 14, 7); fill(`rgba(${RED},0.12)`); }
      for (let n = 0; n < 7; n++) { const u = (now * 0.12 + n / 7) % 1, x = lerp(92, 330, u), y = 142 - Math.sin(u * Math.PI) * 26 + Math.sin(now + n * 2) * 5; glow(x, y, 16 + u * 34, 0.34 * Math.sin(Math.PI * u) * ramp(s, 0.4, 1.6), RED); } folded(196, 236, 0.9); for (const [x, y] of [[236, 158], [262, 168], [304, 156], [322, 170], [352, 160], [384, 168], [450, 160]]) egy(x, y, 4.6);
    },
    wait({ s, now, p }) {
      // 那件衣服叠在箱子上，灯点着，等到天黑；后来护卫长举着火把回来，她指给他看
      const h = p.home, u = p.night; manor(now, { warm: 0.6 + 0.3 * h }); box(268, 78, 78, 128, '#4a4454', SAND, 1, 1.5); const q = g.createLinearGradient(0, 88, 0, 206); const nk = u; q.addColorStop(0, nk > 0.5 ? '#0c1430' : '#3c4a78'); q.addColorStop(1, nk > 0.5 ? '#22345e' : '#c08a52'); box(278, 88, 58, 118, q, SAND, 1, 1.3); g.save(); g.beginPath(); g.rect(278, 88, 58, 118); g.clip(); if (nk > 0.5) { ell(lerp(286, 318, ramp(s, 2, 7) * (1 - h) + h), 112, 7, 7); fill('#e9d7a6'); } else { ell(307, lerp(150, 200, nk * 2), 9, 9); fill('#ffd68a'); } quad([[298, 206], [316, 206], [309, 168], [305, 168]], '#5a4a4a', SAND, 0.7, 1); seg(278, 168, 336, 168, PALE, 0.7, 1); g.restore();
      chest(128, 236, 1.35); folded(128, 173, 1.15); glow(128, 164, 60, 0.3 + 0.2 * u, GOLD); wife(60, 214, 6.2); stand(212, 214, 1.1, now, 0.3 + 0.7 * u); if (h > 0.01) { const x = lerp(350, 262, h), y = lerp(200, 226, h); seg(x + 16, y + 10, x + 20, y - 26, WOOD, 1, 3); glow(x + 20, y - 34, 60, 0.6); for (const d of [-4, 3]) J.tongue(x + 20 + d, y - 26, 21, 9, now * 4 + d, 1); master(x, y, now, 1.45); say(74, 206, -0.12, now, WIFE, ramp(h, 0.7, 1), 96, 14, 0.3); }
    },
    anger({ s, now }) {
      // 护卫长的光从青变红，屋里的灯火一下子窜高，连影子都是红的
      const k = ramp(s, 0.3, 4.6); manor(now, { warm: 0.6 * (1 - k), tint: k > 0.02 ? RED : null }); fade(1 - k, () => { g.fillStyle = 'rgba(28,24,46,0.35)'; g.fillRect(L - 300, -400, R - L + 600, 1100); }); for (const x of [52, 120, 280, 348, -40, 440]) { stand(x, 216, 1.15, now, 0.9); const h = 16 + 44 * k + Math.sin(now * 7 + x) * 3; for (const d of [-4, 3]) J.tongue(x + 5 + d, 187, h * (d > 0 ? 1 : 0.7), 11 + 5 * k, now * 5 + d + x, 1); glow(x + 6, 168, 40 + 30 * k, 0.4 * k); }
      glow(200, 200, 130 + 14 * Math.sin(now * 3), 0.75 * k, RED); master(200, 206, now, 2.2, 1 - k * 0.98); if (k > 0.02) master(200, 206, now, 2.2, k, RED); folded(76, 266, 1.05);
    },
    jail({ s, now }) {
      // 牢门开了，约瑟走下石阶；门在后面关上，门闩插上
      const w = ramp(s, 0.4, 4), o = 1 - ramp(s, 3.4, 5.2); prison(now, { open: o, bolt: ramp(s, 5.2, 6.4), warm: 0.1 }); mat(300, 262, 1.2); pot(352, 236, 26, 0.8); prints((t) => { const [x, y] = STEP(t); return [x, y + 8]; }, w, GOLD, 1, 0.07); joseph(...STEP(w), now, 1.4); if (o > 0.05) fade(o, () => master(66, 100, now, 0.9, 1, RED));
    },
    favor({ s, now }) {
      // 夜里的牢房，约瑟的四周有光；主管提着灯走下来，走到他身边
      const k = ramp(s, 1, 5.6), [x, y] = STEP(k); prison(now, { open: 0.9, warm: 0.2 + 0.4 * k }); glory(262, 176, 0.2 + 0.6 * k, now, 62); mat(286, 248, 1.3); mat(368, 262, 1.1); pot(352, 228, 26, 0.9); joseph(262, 226, now, 1.6); lamp(x + 18, y + 2, 0.8, now, 1); master(x, y, now, 1.15);
    },
    serve({ s, now }) {
      // 天亮了：约瑟提着水罐走过一个个囚犯，走到哪里，哪一点光就亮起来
      const k = ramp(s, 0.3, 6.6), X = lerp(150, 392, k); prison(now, { day: 1, warm: 0.35 + 0.3 * k }); const I = [[176, 236], [214, 262], [252, 238], [292, 262], [330, 238], [368, 260], [-60, 250], [-130, 240], [450, 240], [500, 262]]; I.forEach(([x, y], n) => { const a = ramp(X, x - 6, x + 26); mat(x, y + 8, 0.8); glow(x, y, 26, 0.4 * a, LAMP); folk(x, y - 4, 0.42 + 0.58 * a, 4.4 + a); if (a > 0.05) { ell(x + 15, y + 5, 6 * a, 2.6 * a); fill('#6fa8e8'); ink(LAMP, 1, 1); } }); prints((t) => [lerp(120, X, t), 222], 1, GOLD, 1, 0.08); joseph(X, 214, now, 1.5); pot(X + 17, 224, 22);
    },
    trust({ s, now }) {
      // 剖开来看：地面上主管靠着树坐着，灯都不提；地底下约瑟把牢里管得亮亮的
      const k = ramp(s, 0.4, 5.4); day(0.7); sun(330, 40, 9, now); far(96, 0.5); earth(104, '#3a3040', SAND, 0.7); palm(120, 106, 66, 1); house(180, 106, 56, 40, 0.8, '#443c4c'); stool(96, 110, 0.9); master(96, 82, now, 1.1); pot(66, 110, 18); pylon(-90, 108, 0.42); house(420, 106, 60, 40, 0.8, '#443c4c'); house(500, 106, 46, 32, 0.8, '#443c4c');
      const B = () => { g.beginPath(); g.rect(36, 138, 328, 118); }; B(); fill('#14151f'); g.save(); B(); g.clip(); for (let y = 138, m = 0; y < 230; y += 15, m++) for (let x = 20 + (m % 2) * 20; x < 370; x += 40) box(x, y, 40, 15, null, '120,124,150', 0.35, 0.8); g.fillStyle = '#28222c'; g.fillRect(30, 230, 340, 40); seg(30, 230, 370, 230, SAND, 0.8, 1.2); glow(200, 206, 210, 0.2 + 0.45 * k, GOLD); g.restore(); B(); ink(PALE, 1, 1.8); box(200, 105, 30, 36, '#14151f'); seg(200, 105, 200, 138, PALE, 1, 1.6); seg(230, 105, 230, 138, PALE, 1, 1.6); for (let n = 0; n < 9; n++) { path([[202 + n * 9, 108 + n * 13.6], [211 + n * 9, 108 + n * 13.6], [211 + n * 9, 121.6 + n * 13.6]]); ink(PALE, 0.95, 1.6); seg(202 + n * 9, 111 + n * 13.6, 209 + n * 9, 111 + n * 13.6, PALE, 0.35, 1); } path([[200, 122], [283, 230]]); ink(PALE, 0.5, 1);
      const Q = lerp(110, 318, k); [56, 92, 130, 166, 312, 342].forEach((x, n) => { const a = ramp(k, n * 0.13, n * 0.13 + 0.2); mat(x + 4, 246, 0.44); folk(x, 236, 0.5 + 0.5 * a, 4); }); for (const x of [72, 124, 176, 328]) { const a = ramp(k, (x - 84) / 330, (x - 84) / 330 + 0.2); lamp(x, 176, 0.62, now + x, a); } joseph(Q, 218, now, 1.4); 
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
