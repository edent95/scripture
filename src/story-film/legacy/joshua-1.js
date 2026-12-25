// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约书亚记》第 1 章故事版的画面：摩西死了，约书亚接着带百姓；地界、律法书、三天以后过河、河东的支派。
//
// ── 全书的光（第 1–24 章一致，都从这里 import）──
// 耶和华 = 没有轮廓的金光，从上面来（J.above / J.haze），不画样子。耶和华军队的统帅（第 5 章）= 一道竖着的暖白亮光，旁边一把拔出来的刀（刀尖不对着光）。
// 约书亚 = 金，外面一层淡淡的天蓝（J.joshua）。出埃及记里他是天蓝 SKY，这一章接摩西的位置时变成金；摩西 = 金加一根木杖（只在这一章，和回想）。
// 迦勒 CALEB 浅橙（和士师记第 1 章同）；喇合 RAHAB 淡粉（和雅各书第 2 章同）；以利亚撒 ELEAZAR 珊瑚橙；抬约柜的祭司与利未人 PRIEST 米白；非尼哈 用 PRIEST 大一点。
// 以色列众人 蓝白 LAMP（J.folk），官长、长老 稍大的蓝白（J.elder）；要分支派时用 TRIBE.reuben …（约瑟的两支：ephraim、manasseh）。
// 迦南各城的人 暗红 FOE（J.foe），他们的王 = 大一点的暗红加一道环（J.chief），不戴王冠。两个探子 SPY 淡薄荷绿。基遍人 GIBEON 橄榄绿。亚干 ACHAN 灰黄。
// 死 = 光灭了只剩一圈（J.out）。
//
// ── joshuaProps(K)：全书公用的布景 ──（在 judges-1 的 judgesLand(K) 上面加，旧件全带着：day land highland plain knoll olive oak datePalm goatTent spear shield blade fire smoke ramhorn above haze motes prints road……）
// 方向：东在右、西在左（从东岸过河往左走）；jordan 是朝北看上游，river 是站在东岸朝西看。
//   J.river(now, y0, y1, {reeds})     横过画面的约旦河（nile 同款水），两岸长芦苇
//   J.rush(x, y, h, now, i)           河边的一丛芦苇
//   J.vista(now, {k, jer, lit})       站在东岸朝西看：远处一道荒山、耶利哥和棕树、河、近岸。k 天亮几成；近岸从 y 214 起
//   J.jordan(now, {x, y0, w0, w1, dry, heap, flood, at})  渡口：河从画面深处朝我们流下来，左岸是西、右岸是东。dry 下游的水流走了几成，heap 上游的水立起来几成，flood 漫出两岸；
//                                     返回 { C(y), W(y) }：y 处河中心的 x 和半宽
//   J.city(x, y, k, now, {lit, open, fall, burn, cord, keep, dim})  有城墙的迦南小城（k=1 时墙宽 216）。fall 城墙塌几成（0–1，一段一段塌）；cord 朱红绳从窗口垂出来几成；keep 1 = 喇合那一段墙不塌；
//                                     只有耶利哥给 rahab: 1（墙上多一座带窗的房子，窗在 J.WIN(x, y, k)）；别的城不给
//   J.ridge(y, h, {c, seed, a})       荒山的山脊（犹大旷野）；山地用 J.highland / J.knoll，平原用 J.plain
//   J.camp(now, list, {lit})          一顶顶低矮的山羊毛帐（J.T.longTent 在这本书里换成自己的画法，参数照旧），list = [[x, y, k], …]
//   J.gilgal(now, {n, lit, jer, tents})  吉甲：平原上的营地，前面立着十二块石头的半圈（n 立了几块）；地从 y 170 起，十二块石头的中间在 (200, 226)
//   J.boulder(x, y, k, i, a)          一块河里来的圆石头；J.twelve(x, y, k, n, {rx, ry, water})  十二块围成朝我们开口的半圈
//   J.ark(x, y, k, now, {walk, a, glow, men})  抬着走的约柜（就是 exodus-26 的法柜），(x, y) 是四个抬的人站的地方的中间；k=1 时连杠约 100 宽。men 0 = 放着，没有人抬
//   J.altar(x, y, k, now, {fire, smoke})  没凿过的石头砌的坛（S.stoneAltar）；J.ramhorn 羊角号；J.T = tabernacle(K)，会幕与器物都在里面（J.T.shrine、J.T.court……）
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { ACHSAH, CALEB, FOE, MUD, STONE, WOOD, judgesLand } from './judges-1.js';
import { tabernacle } from '../exodus-26.js';
import { covenantProps } from './exodus-24.js';

export { CALEB, FOE, MUD, STONE, WOOD };
export const SKY = '132,190,255', RAHAB = ACHSAH, ELEAZAR = '255,164,128', PRIEST = '250,238,216', SPY = '176,238,206', GIBEON = '188,198,122', ACHAN = '206,190,140', CORD = '238,72,60';
export const TRIBE = { reuben: '244,184,156', simeon: '150,214,226', judah: '240,218,144', issachar: '128,164,238', zebulun: '112,204,212', dan: '192,172,242', naphtali: '164,214,176', gad: '178,214,124', asher: '214,206,120', ephraim: '222,176,128', manasseh: '224,170,212', benjamin: '196,228,236' };
const RND = (() => { const r = seeded(6121); return Array.from({ length: 1400 }, () => r()); })();

export function joshuaProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const S = judgesLand(K), { box, datePalm, fade, haze, one, quad, shape, smoke, fire } = S;
  /** 约书亚记的帐棚：低矮的黑山羊毛帐，顶是一道平缓往下垂的弧，两边直直斜到地，拉绳钉在木桩上。底边中间在 (x, y)，约 120 宽 28 高；参数和出埃及记的 longTent 一样 */
  const longTent = (x, y, k, lit = 0.6, a = 1) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); const GOAT = '176,150,132', q = g.createLinearGradient(0, -22, 0, 0); q.addColorStop(0, `rgba(226,166,92,${0.4 * lit})`); q.addColorStop(1, `rgba(255,208,130,${0.9 * lit})`);
    for (const e of [-1, 1]) { seg(e * 36, -19.5, e * 60, 0, GOAT, 0.8, 0.9); seg(e * 59, -4, e * 61, 1.5, WOOD, 1, 1.8); }
    const mouth = () => { path([[-38, 0], [-34, -15], [34, -15], [38, 0]]); g.closePath(); }; mouth(); fill('#0c0f1e'); mouth(); fill(q); for (const e of [-34, -12, 12, 34]) seg(e, 0, e, -18, WOOD, 1, 1.8);
    const ridgeline = (d = 0) => [[-53 + d, 0], [-44 + d * 0.5, -11.5 + d * 0.4, -33, -23 + d], [-16, -23.5 + d, 0, -28 + d], [16, -23.5 + d, 33, -23 + d], [44 - d * 0.5, -11.5 + d * 0.4, 53 - d, 0]], top = () => { shape([...ridgeline(), [39, 0], [36, -7, 34, -14], [17, -12.5, 0, -14.5], [-17, -12.5, -34, -14], [-36, -7, -39, 0]]); g.closePath(); };
    top(); fill('#33241f'); ink(GOAT, 1, 1.2); g.save(); top(); g.clip(); for (const d of [3.5, 7, 10.5]) { shape(ridgeline(d)); ink(MUD, 0.5, 0.9); } g.restore();
  }));
  const T = { ...tabernacle(K), longTent };
  const joshua = (x, y, r = 8, now = 0, a = 1) => { haze(x, y, r * 5.4, r * 5, 0.8 * a, SKY); one(x, y, GOLD, r, a, now); };
  const elder = (x, y, r = 5.4, a = 1) => light(x, y, r, LAMP, a);
  const priest = (x, y, r = 4.4, a = 1) => light(x, y, r, PRIEST, a);

  // ── 山与平原 ──
  const ridge = (y, h, { c = '#352f42', seed = 0, a = 1 } = {}) => { const f = (x) => y - h * (0.55 + 0.25 * Math.sin(x * 0.013 + seed) + 0.14 * Math.sin(x * 0.037 + seed * 2.3) + 0.07 * Math.sin(x * 0.09 + seed)), P = []; for (let x = L; x <= R; x += 8) P.push([x, f(x)]); fade(a, () => { path([...P, [R, y + 40], [L, y + 40]]); g.closePath(); fill(c); path(P); ink(MUD, 0.8, 1.2); for (let x = L + 10, n = 0; x < R; x += 22, n++) { const x1 = x + (RND[n] - 0.5) * 26, t = f(x), b = lerp(t, y, 0.55 + RND[n + 90] * 0.45); shape([[x, t + 3], [lerp(x, x1, 0.4) + 5, lerp(t, b, 0.5), x1, b]]); ink(MUD, 0.3, 0.9); } }); };

  // ── 约旦河 ──
  /** 一丛河边的芦苇：细长的叶子，有的顶上一根褐色的穗。根在 (x, y) */
  const rush = (x, y, h, now, i = 0) => { for (let m = -2; m <= 2; m++) { const q = h * (0.65 + RND[(i * 5 + m + 2) % 1400] * 0.5), w = Math.sin(now * 0.9 + x * 0.1) * h * 0.05; shape([[x + m * h * 0.07, y], [x + m * h * 0.09, y - q * 0.6, x + m * h * 0.2 + w, y - q]]); ink(m % 2 ? '104,160,124' : '136,186,146', 0.9, 1.2); if (m === (i % 3) - 1) { const X = x + m * h * 0.2 + w; seg(X, y - q, X, y - q - h * 0.24, '176,122,78', 1, Math.max(1.6, h * 0.1)); } } };
  const river = (now, y0, y1, { reeds = 1 } = {}) => { T.nile(y0, y1, now); if (reeds) for (let n = 0; n < 120; n++) { const near = n >= 60, x = L + ((n % 60) + RND[n + 610] * 0.9) * (R - L) / 60; if (near && x > 110 && x < 292) continue; rush(x, near ? y1 + 3 + RND[n] * 4 : y0 + 2, (near ? 24 : 11) * (0.75 + RND[n + 730] * 0.5), now, n); } };
  const jordan = (now, { x = 200, y0 = 150, w0 = 26, w1 = 74, dry = 0, heap = 0, flood = 0, at: top = 0.09, plants = 1 } = {}) => {
    const u = (y) => (y - y0) / (310 - y0), C = (y) => x + Math.sin(u(y) * 3.4 + 0.5) * 13 * (0.35 + u(y)), W = (y) => lerp(w0, w1, cl(u(y), 0, 1.4) ** 1.15) * (1 + 0.3 * flood);
    const slab = (a, b, m = 1) => { const P = [], Q = []; for (let q = 0; q <= 1.0001; q += 1 / 18) { const y = lerp(a, b, q); P.push([C(y) - W(y) * m, y]); Q.push([C(y) + W(y) * m, y]); } return [P, Q]; };
    const shut = (a, b, m) => { const [P, Q] = slab(a, b, m); path([...P, ...Q.reverse()]); g.closePath(); };
    shut(y0, 340, 1.08); fill('#4b3f3c'); for (let n = 0; n < 90; n++) { const y = lerp(y0 + 4, 316, RND[n + 200] ** 0.8), q = (RND[n + 300] - 0.5) * 1.8, z = 0.5 + u(y); ell(C(y) + q * W(y), y, (2 + RND[n + 400] * 3.4) * z, (1.2 + RND[n + 440] * 1.6) * z, 0); fill(n % 3 ? 'rgba(122,108,112,0.85)' : 'rgba(168,146,130,0.8)'); }
    const yH = lerp(y0, 310, top), water = (a, b) => { if (b - a < 1) return; g.save(); shut(a, b); const q = g.createLinearGradient(0, y0, 0, 300); q.addColorStop(0, '#2c5a98'); q.addColorStop(1, '#17386e'); g.fillStyle = q; g.fill(); g.clip(); for (let n = 0; n < 64; n++) { const t = (((RND[n] + now * 0.06) % 1) + 1) % 1, y = lerp(y0, 330, t), e = (RND[n + 70] - 0.5) * 1.8, h = 5 + u(y) * 20, P = []; for (let m = 0; m <= 5; m++) { const yy = y + (h * m) / 5; P.push([C(yy) + e * W(yy) + Math.sin(yy * 0.2 + now * 2 + n) * (0.5 + u(y) * 1.6), yy]); } path(P); ink(n % 4 ? '150,190,240' : '226,240,255', 0.75 * Math.sin(Math.PI * cl(t * 1.1)), 0.7 + u(y) * 0.8); } g.restore(); const [P, Q] = slab(a, b); for (const E of [P, Q]) { path(E); ink(LAMP, 0.85, 1.3); } };
    water(y0, dry > 0.01 ? yH + 2 : 340); if (dry > 0.01 && dry < 0.99) water(lerp(yH, 330, dry), 340); if (dry > 0.01) { const [P, Q] = slab(yH, lerp(yH, 330, dry), 1.06); for (const E of [P, Q]) { path(E); ink(STONE, 0.7, 1.2); } }
    if (heap > 0.01) { const X = C(yH), w = W(yH) * 1.5, H = 58 * heap, top = (q) => yH - H * (1 - Math.abs(q) ** 2.6) * (0.9 + 0.07 * Math.sin(q * 5 + 1) + 0.045 * Math.sin(q * 11 + now * 1.6)); haze(X, yH - H * 0.4, w * 3, H * 1.6, 0.6 * heap, '150,196,255'); const P = []; for (let q = -1; q <= 1.001; q += 0.05) P.push([X + q * w * (1 + 0.04 * Math.sin(now * 1.3 + q * 7)), top(q)]); const D = () => { path([...P, [X + w * 0.94, yH + 5], [X + w * 0.4, yH + 8], [X - w * 0.3, yH + 7], [X - w * 0.94, yH + 5]]); g.closePath(); }; D(); { const q = g.createLinearGradient(0, yH - H, 0, yH + 6); q.addColorStop(0, '#5e9ae0'); q.addColorStop(0.5, '#2c62aa'); q.addColorStop(1, '#173a72'); g.fillStyle = q; g.fill(); } g.save(); D(); g.clip(); for (let n = 0; n < 15; n++) { const e = -0.95 + (n / 14) * 1.9, Q = []; for (let m = 0; m <= 8; m++) { const v = m / 8; Q.push([X + w * e * (1 - 0.5 * v * v) + Math.sin(v * 6 + now * 2 + n) * 1.8, lerp(yH + 6, top(e * 0.6) + 2, v)]); } path(Q); ink(n % 3 ? '150,196,246' : '232,244,255', 0.75, 1.1); } g.restore(); path(P); ink('240,248,255', 0.95, 1.8); for (let n = 0; n < 16; n++) { const q = -0.9 + RND[n + 30] * 1.8, v = (((now * 0.5 + RND[n + 50]) % 1) + 1) % 1; ell(X + q * w, top(q) - Math.sin(Math.PI * v) * (4 + RND[n] * 7) * heap, 1.5, 1.5); fill(`rgba(236,246,255,${0.9 * Math.sin(Math.PI * v)})`); } }
    if (plants) for (let n = 0; n < 34; n++) { const y = lerp(y0 + 3, 300, (n % 17) / 17 + RND[n + 500] * 0.04), e = n < 17 ? -1 : 1, z = 0.35 + u(y) * 1.1, px = C(y) + e * (W(y) * 1.1 + (3 + RND[n + 540] * 16) * z); for (let m = -2; m <= 2; m++) { const h = (9 + RND[n * 3 + m + 580] * 7) * z; shape([[px + m * 1.8 * z, y], [px + m * 2.4 * z, y - h * 0.6, px + m * 4 * z + Math.sin(now + n) * z, y - h]]); ink('128,190,150', 0.8, 1.2); } }
    return { C, W };
  };

  // ── 城 ──
  const HS = [[-88, 28, 13], [-62, 26, 22], [-36, 28, 16], [-10, 26, 27], [16, 28, 20], [40, 22, 14]];
  /** 塌下来的一块土墙：缺了角的泥砖 */
  const lump = (i, w, n, lw) => { const j = (m) => (RND[(i * 7 + m) % 1400] - 0.5) * w * 0.7; path([[-w + j(0), -w * 0.5 + j(1)], [j(2), -w * 0.75], [w + j(3), -w * 0.45 + j(4)], [w * 0.8 + j(5), w * 0.55], [-w * 0.2, w * 0.7 + j(6) * 0.5], [-w * 0.9, w * 0.4]]); g.closePath(); fill(n % 2 ? '#665060' : '#51424f'); ink(MUD, 0.7, lw * 0.8); };
  const WIN = (x, y, k) => [x + 74 * k, y - 78 * k];
  const city = (x, y, k, now, { lit = 0.7, open = 0, fall = 0, burn = 0, cord = 0, keep = 1, rahab = 0, dim = 0, win = 1 } = {}) => at(x, y, 0, () => {
    g.scale(k, k); const lw = Math.max(1, 0.7 / k);
    shape([[-176, 3], [-146, -4, -122, -26], [-116, -34, -106, -34], [106, -34], [116, -34, 122, -26], [146, -4, 176, 3]]); g.closePath(); fill('#2b2940'); ink(MUD, 0.7, lw); for (let n = 0; n < 26; n++) { const q = -1 + n / 12.5; if (Math.abs(q) < 0.2) continue; seg(q * 104, -31, q * 104 + q * 58, 0, MUD, 0.16, lw * 0.7); }
    HS.forEach(([q, w, h], n) => { box(q - w / 2, -62 - h, w, h + 28, n % 2 ? '#3c3346' : '#332d42', MUD, 0.75, lw * 0.9); seg(q - w / 2 - 1.5, -62 - h, q + w / 2 + 1.5, -62 - h, MUD, 1, lw * 1.7); const on = cl((lit - RND[n + 5] * 0.5) * 3); for (const e of n % 2 ? [-0.24, 0.2] : [0.02]) box(q + w * e - 2.4, -61 - h + 7, 5, 6, on > 0.02 ? `rgba(255,206,122,${on * (0.85 + 0.12 * Math.sin(now * 1.3 + n))})` : '#0c1022'); haze(q, -56 - h, 20, 15, 0.7 * on, '255,206,122'); });
    const N = 12, sw = 18, H = 38, down = (i) => (rahab && keep && i >= 9 && i <= 10 ? 0 : ease(cl(fall * 1.8 - Math.abs(((i * 5) % 12) / 12) * 0.8)));
    if (rahab) { const rf = keep ? 0 : ease(cl(fall * 1.4 - 0.4)); fade(1 - rf, () => { box(58, -94, 32, 62, '#4a3a48', MUD, 1, lw * 1.2); seg(55, -94, 93, -94, MUD, 1, lw * 2.2); for (let v = -86; v < -34; v += 8) seg(59, v, 89, v, MUD, 0.2, lw * 0.6); }); }
    for (let i = 0; i < N; i++) { const f = down(i), a = -108 + i * sw; if (i === 5 || i === 6) continue; if (f < 0.98) { const h = H * (1 - f * 0.86); at(a + sw / 2, -34 + f * 4, f * (i % 2 ? 0.34 : -0.28), () => { box(-sw / 2, -h, sw, h, '#43364a', null); for (let r = 1; r * 7 < h; r++) { seg(-sw / 2, -r * 7, sw / 2, -r * 7, MUD, 0.24, lw * 0.6); seg(r % 2 ? 0 : -sw / 2 + 2, -r * 7, r % 2 ? 0 : -sw / 2 + 2, -r * 7 + 7, MUD, 0.24, lw * 0.6); } seg(-sw / 2 - 0.5, -h, sw / 2 + 0.5, -h, MUD, 1, lw * 2.4); if (f > 0.02) { seg(-sw / 2, 0, -sw / 2, -h, MUD, 0.8, lw); seg(sw / 2, 0, sw / 2, -h, MUD, 0.8, lw); } }); } if (f > 0.02) for (let m = 0; m < 6; m++) { const q = RND[i * 6 + m + 700], X = a + q * sw + (RND[i * 6 + m + 780] - 0.5) * 34 * f, Y = lerp(-34 - H * RND[i * 6 + m + 860], -30 + RND[i * 6 + m + 900] * 22, f * f); at(X, Y, f * (q - 0.5) * 5, () => lump(i * 6 + m, 6, m, lw)); } }
    { const f = ease(cl(fall * 1.8 - 0.3)); if (f < 0.98) at(0, -34, 0, () => { g.scale(1, 1 - f * 0.9); for (const e of [-1, 1]) { box(e * 25 - 12, -48, 24, 50, '#4c3c4c', MUD, 1, lw * 1.3); seg(e * 25 - 14, -48, e * 25 + 14, -48, MUD, 1, lw * 2.4); for (const v of [-38, -26, -14]) seg(e * 25 - 11, v, e * 25 + 11, v, MUD, 0.25, lw * 0.6); } box(-13, -34, 26, 36, '#0a0d1a', MUD, 1, lw * 1.2); if (open > 0) box(-13, -32, 26, 34, `rgba(255,206,122,${0.75 * open * cl(lit * 2)})`); for (const e of [-1, 1]) { const w = lerp(13, 3.5, open); box(e < 0 ? -13 : 13 - w, -32, w, 34, '#5c4028', WOOD, 1, lw); for (const v of [-22, -8]) seg(e < 0 ? -13 : 13 - w, v, e < 0 ? -13 + w : 13, v, WOOD, 0.8, lw); } box(-17, -39, 34, 6, '#6a4a2e', WOOD, 1, lw); }); if (f > 0.02) for (let m = 0; m < 14; m++) { const X = lerp(-36 + m * 5.5, -44 + m * 6.8, f), Y = lerp(-80 + RND[m + 1000] * 40, -30 + RND[m + 1020] * 16, f * f); at(X, Y, f * (RND[m + 1040] - 0.5) * 5, () => lump(m + 80, 6.6, m, lw)); } }
    if (rahab && (keep || fall < 0.5)) { box(69, -84, 10, 12, win > 0.02 ? `rgba(255,210,150,${0.95 * win})` : '#0c1022', MUD, 1, lw); haze(74, -78, 26, 20, 0.9 * win, '255,206,150'); if (cord > 0.01) { const P = []; for (let q = 0; q <= 1.001; q += 0.1) P.push([74 + Math.sin(now * 1.2 + q * 3) * 1.6 * q + 2 * q, lerp(-73, -20, q * cord)]); path(P); ink('92,20,24', 1, lw * 4); path(P); ink(CORD, 1, lw * 2.6); } }
    if (burn > 0.01) { haze(0, -80, 190, 110, 1.3 * burn, '255,130,70'); [[-84, 0.8], [-50, 1.15], [-14, 1.4], [22, 1.1], [44, 0.8]].forEach(([q, w], n) => { smoke(q, -96, 130, now + n, 0.7 * burn, 0.9); fire(q, -60 - (n % 2) * 9, 1.4 * w * burn + 0.01, now + n * 1.7, burn); }); }
    if (dim) { shape([[-180, 6], [-120, -120, 0, -122], [120, -120, 180, 6]]); g.closePath(); fill(`rgba(8,12,28,${dim})`); }
  });

  /** 站在东岸朝西看 */
  const vista = (now, { k = 0.3, jer = 1, lit = 0.6, open = 0 } = {}) => { S.day(k); ridge(140, 76, { seed: 1.2 }); S.ground(138, '#2f3340', 0.5); if (jer) { for (const [x, y, q] of [[232, 158, 0.3], [330, 160, 0.34], [352, 163, 0.28], [208, 160, 0.24]]) datePalm(x, y, q, now); city(284, 162, 0.36, now, { lit, open, rahab: 1 }); } S.tufts(150, 18, now, 40); river(now, 172, 214); T.earth(214, '#2a2c3a', PALE, 0.5); };

  // ── 营地、石头、约柜 ──
  const camp = (now, list, { lit = 0.6 } = {}) => list.forEach(([x, y, k], n) => T.longTent(x, y, k, typeof lit === 'function' ? lit(n) : lit));
  const boulder = (x, y, k, i = 0, a = 1) => fade(a, () => at(x, y, (RND[i + 1100] - 0.5) * 0.14, () => { g.scale(k, k); const j = (m) => (RND[(i * 9 + m + 1120) % 1400] - 0.5) * 5; shape([[-12 + j(0) * 0.4, 0], [-17 + j(1), -9 + j(2), -11 + j(3), -19 + j(4)], [-6, -27 + j(5), 3 + j(6), -25 + j(7) * 0.6], [13 + j(8), -22, 14, -11], [15, -2, 10, 0], [0, 3, -12, 0]]); g.closePath(); fill(['#5a6078', '#646072', '#54607a'][i % 3]); ink(STONE, 1, 1.4); shape([[-8, -17], [-3, -22, 4, -20]]); ink('246,236,214', 0.6, 1); seg(-5, -8, 2, -11, STONE, 0.4, 0.8); seg(4, -5, 9, -8, STONE, 0.4, 0.8); }));
  const spot = (i, x, y, k, rx, ry) => { const t = Math.PI * (1.12 - (i / 11) * 1.24); return [x + Math.cos(t) * rx * k, y - Math.sin(t) * ry * k + (i > 0 && i < 11 ? 0 : 4) * k]; };
  const twelve = (x, y, k, n = 12, { rx = 96, ry = 40, water = 0 } = {}) => { for (const i of [5, 6, 4, 7, 3, 8, 2, 9, 1, 10, 0, 11]) { const v = cl(n - i); if (v <= 0) continue; const [a, b] = spot(i, x, y, k, rx, ry); boulder(a, b - (1 - ease(v)) * 16 * k, k * (0.8 + 0.25 * Math.abs(i - 5.5) / 5.5), i, cl(v * 3)); if (water) { ell(a, b, 17 * k, 4 * k, 0, 0, Math.PI); ink(LAMP, 0.8 * water, 1.1); } } };
  const ark = (x, y, k, now, { walk = 0, a = 1, glow = 1, men = 1 } = {}) => fade(a, () => { const u = 20 * k, up = men ? 15 * k : 0, b = Math.sin(now * 5) * 0.8 * walk * k; if (men) for (const e of [-1, 1]) priest(x + e * 44 * k + 7 * k, y - 8 * k + b, 4 * k + 0.6); T.ark(T.near({ x, y: y - up + b, k: u }), 0, 0, now, { shine: glow }); if (men) for (const e of [-1, 1]) priest(x + e * 44 * k - 7 * k, y + 2 * k - b, 4.4 * k + 0.8); });
  const TENTS = [[-190, 190, 0.6], [-108, 184, 0.54], [-30, 188, 0.58], [52, 192, 0.6], [140, 186, 0.52], [262, 186, 0.52], [346, 192, 0.6], [430, 188, 0.58], [510, 184, 0.54], [600, 192, 0.62], [-150, 222, 0.8], [-54, 226, 0.84], [34, 222, 0.76], [368, 222, 0.76], [456, 226, 0.84], [556, 222, 0.8]];
  const gilgal = (now, { n = 12, lit = 0.6, jer = 1, tents = 1 } = {}) => { ridge(152, 70, { seed: 1.2 }); S.ground(152, '#2f3340', 0.5); if (jer) { datePalm(26, 166, 0.3, now); datePalm(142, 166, 0.34, now); city(84, 168, 0.34, now, { lit: 0.6, rahab: 1, cord: 1 }); } T.earth(170, '#2a2c3a', PALE, 0.45); if (tents) camp(now, TENTS, { lit }); twelve(200, 226, 0.86, n); };
  return { ...S, T, WIN, altar: S.stoneAltar, ark, boulder, camp, city, elder, gilgal, jordan, joshua, priest, ridge, river, rush, spot, twelve, vista };
}

export const BEATS = [
  { at: '死了。（他死在约旦河东边的山上', set: 'nebo', dur: 7.5, p: {} },
  { at: '我的仆人摩西死了', set: 'rise', dur: 7, p: {} },
  { at: '凡你们的脚掌踩到的地方', set: 'steps', dur: 7.5, p: {} },
  { at: '这片地有多大', set: 'map', dur: 8, p: {} },
  { at: '没有一个人能在你面前站得住', set: 'with', dur: 7, p: {} },
  { at: '因为你要使这百姓得到这片地作产业', set: 'sworn', dur: 7.5, p: {} },
  { at: '不要偏左偏右', set: 'path', dur: 7, p: {} },
  { at: '这律法书不可离开你的口', set: 'book', dur: 8, p: {} },
  { at: '不要战栗，也不要惊惶', set: 'steady', dur: 7.5, p: {} },
  { at: '你们走遍营里', set: 'camp', dur: 7, p: {} },
  { at: '准备好食物', set: 'food', dur: 7, p: {} },
  { at: '流便人、迦得人和玛拿西半个支派的人说话', set: 'east', dur: 7, p: {} },
  { at: '所有的勇士却要带着兵器', set: 'armed', dur: 7.5, p: {} },
  { at: '那时你们才可以回到', set: 'back', dur: 8, p: {} },
  { at: '凡你吩咐我们做的', set: 'answer', dur: 7, p: {} },
  { at: '我们怎样在一切事上听从摩西', set: 'staff', dur: 7, p: {} },
  { at: '谁违抗约书亚的命令', set: 'dawn', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const J = joshuaProps(K), { T, above, box, camp, city, curve, datePalm, day, elder, fade, fire, foe, folk, haze, joshua, jordan, knoll, motes, olive, one, out, prints, quad, ridge, sack, shape, sheep, shield, spear, sun, tufts, vista } = J;
  const { scroll } = covenantProps(K);
  /** 摩西的木杖，平放在地上：中间在 (x, y) */
  const restStaff = (x, y, k, a = 1) => fade(a, () => at(x, y, -0.08, () => { seg(-22 * k, 0, 20 * k, 0, '92,64,40', 1, 4 * k); seg(-22 * k, 0, 20 * k, 0, '226,186,130', 1, 1.8 * k); }));
  const team = (cx, cy, rx, ry, n, c, now, { seed = 0, r = 4, a = 1, arms = 0 } = {}) => { for (let m = 0; m < n; m++) { const t = RND[m + seed] * TAU, q = Math.sqrt(RND[m + seed + 80]), x = cx + Math.cos(t) * q * rx, y = cy + Math.sin(t) * q * ry; if (m < arms) spear(x + 7, y + 8, 27, a, 0.04, PALE); light(x, y, r, c, a); } };
  const E3 = [TRIBE.reuben, TRIBE.gad, TRIBE.manasseh];
  return {
    nebo({ s, now }) {
      // 山顶上摩西的光慢慢灭了，杖放在地上；山下的约书亚（天蓝）被上面来的光照着
      const d = ramp(s, 1.4, 3.6), k = ramp(s, 3.8, 6.4); sky(0.9); K.dawn(0.18); ridge(168, 46, { seed: 1.2, a: 0.8 }); T.earth(168, '#2a2f3e', PALE, 0.4); datePalm(-52, 182, 0.32, now); city(4, 182, 0.34, now, { lit: 0.8, rahab: 1 }); { const P = curve([L, 206], [-60, 194], [40, 214], [120, 202]); const A = []; for (let q = 0; q <= 1.001; q += 0.05) A.push(P(q)); path(A); ink('60,110,176', 1, 9); path(A); ink(LAMP, 0.7, 1.2); }
      knoll(306, 84, 250, 236, { c: '#3a3344', terr: 0, line: MUD }); for (let n = 0; n < 12; n++) { const e = -1 + n / 5.5; shape([[306 + e * 34, 94 + Math.abs(e) * 14], [306 + e * 80, 140 + RND[n] * 20, 306 + e * 150, 214]]); ink(MUD, 0.32, 1); } J.ground(236, '#242736', 0.6);
      restStaff(312, 91, 1, d); if (d < 0.99) fade(1 - d, () => T.staff(276, 82, 1.5)); one(276, 82, GOLD, 7.4, 1 - d, now); out(276, 82, 7, GOLD, d); above(120, k, now); haze(120, 238, 90, 50, 0.9 * k); one(120, 240, SKY, 7.6, 1, now); for (let n = 0; n < 26; n++) folk(-120 + RND[n + 20] * 620 + (n % 2) * 6, 256 + RND[n + 60] * 26, 3.2, 0.75);
    },
    rise({ s, now }) {
      // 约书亚起身走到河边，天蓝变成金；百姓跟着往河边来
      const k = ramp(s, 0.4, 5.6), c = ramp(s, 1.2, 4.4); vista(now, { k: 0.25 + 0.25 * k, lit: 0.6 }); above(200, 0.4 + 0.6 * k, now); for (let n = 0; n < 54; n++) { const x = -70 + RND[n] * 540, y0 = 300 + RND[n + 60] * 60; folk(x, lerp(y0, 244 + RND[n + 60] * 40, k), 3.7); } const y = lerp(262, 226, k); haze(200, y, 52, 46, c); one(200, y, SKY, 8, 1 - c, now); if (c > 0.01) joshua(200, y, 8.6, now, c);
    },
    steps({ s, now }) {
      // 走到哪里，哪里的地就亮起来、长出东西来
      const t = lerp(0.04, 0.95, ramp(s, 0, 6.6)), P = curve([372, 246], [300, 206], [170, 262], [30, 222]); sky(0.9); K.dawn(0.2); T.far(150, 0.6); J.ground(150, '#1d2230', 0.5); const spots = [[356, 208, 'olive', 0.9], [300, 200, 'house', 0.62], [276, 268, 'vine', 1], [228, 200, 'olive', 0.84], [166, 204, 'house', 0.7], [112, 208, 'palm', 0.72], [96, 270, 'vine', 1], [36, 186, 'house', 0.55]];
      spots.forEach(([x, y, what, k], n) => { const v = ramp(t, 0.06 + n * 0.105, 0.2 + n * 0.105); if (v <= 0) return; haze(x, y, 78, 34, 1.1 * v, '120,196,130'); for (let m = 0; m < 26; m++) { const a = RND[m + n * 26] * TAU, r = Math.sqrt(RND[m + n * 26 + 300]), px = x + Math.cos(a) * r * 46, py = y + 4 + Math.sin(a) * r * 14, h = 8 * v; for (const e of [-1, 0, 1]) seg(px, py, px + e * h * 0.4, py - h, '150,212,150', 0.9, 1.1); } fade(v, () => { if (what === 'olive') olive(x, y, k * v, now); else if (what === 'palm') datePalm(x, y, k * v, now); else if (what === 'house') J.house(x, y, k, now, { lit: v, stair: 1 }); else for (let m = 0; m < 4; m++) { seg(x - 30 + m * 20, y + 4, x - 30 + m * 20, y - 16 * v, WOOD, 1, 1.8); shape([[x - 30 + m * 20, y - 15 * v], [x - 20 + m * 20, y - 22 * v, x - 10 + m * 20, y - 14 * v]]); ink('150,206,140', 1, 2); for (let q = 0; q < 5; q++) { ell(x - 26 + m * 20 + (q % 3) * 3, y - 10 * v + Math.floor(q / 3) * 3.6, 1.9, 1.9); fill('rgba(186,130,220,0.95)'); } } }); });
      prints(P, t, GOLD, 1.5, 0.036); const [x, y] = P(t); joshua(x, y - 6, 8.4, now); for (let n = 0; n < 12; n++) { const q = t - 0.07 - n * 0.022; if (q > 0) { const [a, b] = P(q); folk(a, b - 5 + (n % 3) * 5, 3.6); } }
    },
    map({ s, now }) {
      // 从高处往下看整片地：左边大海，上面黎巴嫩的雪山和香柏，右上幼发拉底河，下面旷野；一条金线把四边连起来
      const k = ramp(s, 0.8, 6.8); g.fillStyle = '#2c3a3c'; g.fillRect(L, -400, R - L, 1100); const CX = (y) => 104 - (y - 60) * 0.2 + Math.sin(y * 0.05) * 7 - (y < 60 ? (60 - y) * 0.06 : 0);
      { const q = g.createLinearGradient(0, 200, 0, 268); q.addColorStop(0, 'rgba(124,92,66,0)'); q.addColorStop(1, 'rgba(124,92,66,0.95)'); g.fillStyle = q; g.fillRect(L, 200, R - L, 500); } { const q = g.createLinearGradient(270, 0, 400, 0); q.addColorStop(0, 'rgba(112,84,64,0)'); q.addColorStop(1, 'rgba(112,84,64,0.8)'); g.fillStyle = q; g.fillRect(270, -400, R, 1100); } for (let n = 0; n < 60; n++) { const x = L + RND[n] * (R - L), y = 236 + RND[n + 60] * 60; shape([[x, y], [x + 8, y - 5, x + 18, y]]); ink('236,196,146', 0.45, 1); }
      { const P = []; for (let y = -400; y <= 340; y += 8) P.push([CX(y), y]); path([...P, [L, 340], [L, -400]]); g.closePath(); fill('#1c4474'); path(P); ink('255,236,200', 0.95, 1.8); for (let n = 0; n < 50; n++) { const y = -90 + RND[n + 130] * 380, x = CX(y) - 14 - RND[n + 190] ** 1.5 * 420, w = 8 + RND[n + 250] * 9; shape([[x - w, y], [x - w / 2, y - 3 - Math.sin(now + n), x, y], [x + w / 2, y + 3, x + w, y]]); ink(LAMP, 0.45, 1); } }
      for (const [x, y, w, h] of [[150, 64, 34, 44], [190, 56, 40, 54], [236, 62, 36, 44], [168, 88, 32, 34], [214, 90, 34, 36]]) { shape([[x - w, y], [x - w * 0.4, y - h * 0.5, x - 4, y - h], [x + w * 0.3, y - h * 0.6, x + w, y]]); g.closePath(); fill('#3a4a5c'); ink(PALE, 0.9, 1.2); path([[x - w * 0.26, y - h * 0.66], [x - 4, y - h], [x + w * 0.24, y - h * 0.68], [x + 4, y - h * 0.6], [x - 5, y - h * 0.7]]); g.closePath(); fill('rgba(236,242,255,0.95)'); } for (const [x, y] of [[132, 100], [150, 106], [186, 104], [204, 110], [238, 102], [256, 96]]) { seg(x, y, x, y - 15, WOOD, 1, 1.6); for (let m = 0; m < 3; m++) seg(x - 8 + m * 2, y - 5 - m * 4.4, x + 8 - m * 2, y - 5 - m * 4.4, '120,190,140', 1, 2.6); }
      { const A = []; for (let q = 0; q <= 1.001; q += 0.04) A.push([lerp(262, R, q), 18 + q * 150 + Math.sin(q * 16) * 9]); A.unshift([240, -60]); path(A); ink('48,104,176', 1, 13); path(A); ink(LAMP, 0.8, 1); }
      { const A = []; for (let y = 108; y <= 206; y += 4) A.push([226 + Math.sin(y * 0.22) * 3.4, y]); path(A); ink('96,160,226', 1, 3); ell(226, 130, 6, 9); fill('#3f7cc0'); ink(LAMP, 0.9, 1); shape([[221, 200], [215, 218, 222, 236], [231, 240, 232, 218], [232, 206, 221, 200]]); g.closePath(); fill('#3f7cc0'); ink(LAMP, 0.9, 1); } for (const [x, y] of [[160, 150], [186, 172], [150, 196], [196, 206], [174, 128], [250, 160], [262, 190]]) for (let m = 0; m < 4; m++) { ell(x + (m % 2) * 7, y + Math.floor(m / 2) * 5, 1.5, 1.5); fill('rgba(255,214,140,0.95)'); }
      const B = [[128, 262], [180, 272], [250, 262], [288, 226], [306, 170], [330, 110], [330, 66], [290, 44], [252, 20], [196, 0], [120, 6], [112, 60], [98, 110], [90, 170], [92, 226], [128, 262]], n = k * (B.length - 1), P = B.slice(0, Math.floor(n) + 1), i = Math.floor(n); if (i < B.length - 1) P.push([lerp(B[i][0], B[i + 1][0], n - i), lerp(B[i][1], B[i + 1][1], n - i)]); path(P); ink('255,232,170', 0.35, 9); path(P); ink(GOLD, 1, 2.6); const [x, y] = P.at(-1); one(x, y, GOLD, 6, 1 - ramp(s, 6.8, 7.6), now); haze(200, 150, 130, 130, 0.55 * ramp(s, 6, 8));
    },
    with({ s, now }) {
      // 夜里的山谷：挡路的暗红一排排退开；一片金光跟在约书亚上面，一步不离
      const t = ramp(s, 0.2, 6.2), x = lerp(330, 132, t); sky(0.8); ridge(176, 60, { seed: 3.1 }); knoll(-60, 60, 200, 214, { c: '#2c2f44', terr: 0 }); knoll(470, 60, 200, 214, { c: '#2c2f44', terr: 0 }); J.ground(200, '#242a3a', 0.6); tufts(210, 70, now, 60); haze(x, 176, 150, 130, 1.25); motes(x, 110, 20, 120, Math.PI * 0.2, Math.PI * 0.8, now, 0.9, { n: 24 }); for (let n = 0; n < 22; n++) { const x0 = 40 + (n % 11) * 15 + RND[n] * 8, y0 = 214 + Math.floor(n / 11) * 22 + RND[n + 30] * 8, v = ramp(s, 1 + (10 - (n % 11)) * 0.36, 2.8 + (10 - (n % 11)) * 0.36), up = n < 11 ? -1 : 1, X = x0 - v * 96, Y = y0 + up * v * (up < 0 ? 10 : 28); spear(X + 6, Y + 8, 26, 0.9 * (1 - v * 0.4), -0.9 * v, '214,130,100'); foe(X, Y, 4.2, 1 - v * 0.45); } prints((q) => [lerp(372, x, q), 232], 1, GOLD, 1.3, 0.06); joshua(x, 226, 9, now); for (let n = 0; n < 16; n++) folk(x + 46 + (n % 6) * 17 + RND[n + 50] * 8, 216 + Math.floor(n / 6) * 12 + RND[n + 70] * 6, 3.7);
    },
    sworn({ s, now }) {
      // 很久以前：帐棚前亚伯拉罕的光，满天的星；誓言一代一代传过来，右边的地一块一块亮了
      const k = ramp(s, 0.4, 6.4); sky(1); above(66, 0.9, now, -100); T.far(170, 0.6); J.ground(176, '#1f2535', 0.6); J.goatTent(44, 200, 0.62, now, { lit: 0.8 }); one(96, 214, GOLD, 7.6, 1, now); knoll(330, 124, 190, 214, { c: '#243c40', terr: 0 }); const fields = [[250, 206], [300, 206], [350, 206], [400, 206], [270, 182], [318, 178], [366, 180], [300, 154], [344, 154]]; fields.forEach(([x, y], n) => { const v = ramp(s, 3 + n * 0.3, 4 + n * 0.3), w = 25 + RND[n] * 4; quad([[x - w, y + 1 + RND[n] * 3], [x - w + 3, y - 22 + RND[n + 20] * 4], [x + w - 6, y - 23 + RND[n + 30] * 5], [x + w - 1, y + RND[n + 40] * 3]], v > 0.02 ? `rgba(${n % 2 ? '150,176,96' : '206,170,92'},${0.25 + 0.6 * v})` : '#22363c', STONE, 0.12 + 0.5 * v, 1); for (let m = 0; m < 15; m++) { const X = x - w + 7 + (m % 5) * 10 + RND[m + n] * 4, Y = y - 2 - Math.floor(m / 5) * 6; for (const e of [-1, 0, 1]) seg(X, Y, X + e * 2.4, Y - 6, '255,236,180', 0.85 * v, 1); } });
      for (let n = 0; n < 11; n++) { const a = cl(k * 13 - n), x = 118 + n * 13, y = 232 + Math.sin(n * 1.1) * 10; if (a > 0) { light(x, y, 3 + n * 0.12, n < 3 ? '255,220,160' : LAMP, a); } } const v = ramp(s, 3.6, 6.4); for (let n = 0; n < 30; n++) folk(lerp(262, 240 + RND[n + 10] * 190, v), lerp(236, 224 + RND[n + 50] * 34, v), 3.6, v);
    },
    path({ s, now }) {
      // 一条直路，两边各有一条岔开的小路，通到荆棘和断崖；约书亚一直走在中间
      const t = ramp(s, 0.2, 6.4); day(0.32); ridge(132, 50, { seed: 5 }); J.ground(132, '#273240', 0.6); city(200, 140, 0.26, now, { lit: 0.9, open: 1 }); const W = (y) => lerp(9, 40, (y - 138) / 162), way = (x0, y0, x1, y1, w0, w1, b) => { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.08) { const x = lerp(x0, x1, q ** b), y = lerp(y0, y1, q), w = lerp(w0, w1, q); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#3d3a44'); ink(MUD, 0.4, 1); }; way(200, 262, 40, 190, 26, 10, 0.8); way(200, 262, 360, 190, 26, 10, 0.8);
      path([[200 - W(138), 138], [200 + W(138), 138], [200 + W(320), 320], [200 - W(320), 320]]); g.closePath(); fill('#6a5c56'); ink(MUD, 0.8, 1.3); for (let n = 0; n < 22; n++) { const q = n / 21, y = 142 + q ** 1.6 * 150; for (const e of [-1, 1]) { ell(200 + e * (W(y) + 3), y, 2 + q * 4, 1.5 + q * 2.6); fill('#5a6078'); ink(STONE, 0.9, 0.9); } }
      shape([[L, 214], [-60, 190, 10, 188], [44, 186, 52, 196], [30, 206, 34, 222], [10, 240, 18, 330], [L, 330]]); g.closePath(); fill('#0b0f1c'); ink(MUD, 0.9, 1.4); for (let n = 0; n < 9; n++) seg(-40 + n * 9, 192 + (n % 3) * 3, -46 + n * 9, 216 + RND[n] * 26, MUD, 0.3, 1); for (let n = 0; n < 15; n++) { const x = 346 + (n % 5) * 22 + RND[n] * 10, y = 196 + Math.floor(n / 5) * 18 + RND[n + 20] * 8; for (let m = 0; m < 6; m++) { const a = -Math.PI * (0.1 + m * 0.16), l = 17 + RND[n + m] * 8; seg(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, '196,150,120', 0.95, 1.3); seg(x + Math.cos(a) * l * 0.6, y + Math.sin(a) * l * 0.6, x + Math.cos(a + 0.7) * l * 0.8, y + Math.sin(a + 0.7) * l * 0.8, '196,150,120', 0.8, 1); } }
      const y = lerp(268, 160, t); prints((q) => [200, lerp(284, y + 8, q)], 1, GOLD, 1.1, 0.07); joshua(200, y, lerp(9.4, 5.4, t), now); above(200, 0.6 * t, now);
    },
    book({ s, now }) {
      // 帐棚门口摊开一卷皮卷；太阳走过去，月亮升起来，字一行行亮，念的声音低低地飘
      const n = ramp(s, 2.6, 5), k = 1 - n; day(0.72 * k); if (k > 0.02) fade(k, () => sun(lerp(250, 372, ramp(s, 0, 3.4)), lerp(56, 118, ramp(s, 0, 3.4)), 15, now)); if (n > 0.02) moon(lerp(40, 84, n), lerp(110, 60, n), n); T.far(152, 0.6); T.earth(158, '#2c2a3a', PALE, 0.5); camp(now, [[-90, 176, 0.6], [470, 178, 0.6], [40, 172, 0.5], [350, 174, 0.52]], { lit: 0.2 + 0.7 * n }); quad([[88, 268], [116, 196], [318, 196], [346, 268]], '#5a4632', '236,190,130', 1, 1.4); for (let m = 1; m < 10; m++) seg(lerp(88, 116, 0.5) + m * 23, 266, 118 + m * 20, 198, '236,190,130', 0.25, 0.9); haze(222, 230, 150, 60, 0.5 + 0.7 * n, '255,214,140'); scroll(224, 232, 1.12, 0.25 + 0.75 * ramp(s, 0, 7.4)); if (n > 0.02) J.lamp(334, 206, now, n, 1.2); joshua(84, 236, 9, now); for (let m = 0; m < 9; m++) { const q = (now * 0.16 + m / 9) % 1; ell(98 + q * 40 + Math.sin(q * 6 + m) * 4, 226 - q * 46, 1.7, 1.7); fill(`rgba(255,226,158,${0.95 * Math.sin(Math.PI * q)})`); }
    },
    steady({ s, now }) {
      // 光先抖着、缩着；有光落下来，它就稳了、亮了，翻过一道又一道山
      const c = ramp(s, 1, 3), t = ramp(s, 2.4, 7), H = [(x) => 176 - 26 * Math.sin((x + 60) * 0.018), (x) => 214 - 22 * Math.sin((x - 40) * 0.021)]; sky(0.9 - 0.3 * c); K.dawn(0.25 * c); T.far(150, 0.6); H.forEach((f, n) => { const P = []; for (let x = L; x <= R; x += 8) P.push([x, f(x)]); path([...P, [R, 400], [L, 400]]); g.closePath(); fill(n ? '#26333c' : '#2c3850'); path(P); ink(PALE, 0.85, 1.2); for (let m = 1; m < 5; m++) { path(P.map(([x, y]) => [x, y + m * (5 + m * 2)])); ink(PALE, 0.13, 0.8); } }); for (const [x, k] of [[-80, 0.6], [96, 0.6], [260, 0.7], [420, 0.7]]) olive(x, H[1](x) + 8, k, now);
      const x = lerp(332, 92, t), shake = (1 - c) * Math.sin(now * 31) * 2.6, y = H[0](x) - 9; haze(x, y - 20, 150, 120, 1.2 * c); above(x, c, now, -70); if (c < 1) for (let m = 0; m < 12; m++) { const a = RND[m + 40] * TAU, q = 34 + RND[m + 60] * 40 + Math.sin(now * 2 + m) * 4; haze(x + Math.cos(a) * q * 1.6, y + Math.sin(a) * q * 0.6, 60, 34, 0.6 * (1 - c), '10,12,26'); } prints((q) => { const X = lerp(346, x, q); return [X, H[0](X) + 2]; }, t, GOLD, 1.1, 0.045); joshua(x + shake, y + shake * 0.4, lerp(4.6, 9, c), now);
    },
    camp({ s, now }) {
      // 官长提着话跑过一排排帐棚，跑到哪里哪里亮起来
      const Q = [[-150, 190, 0.7], [-60, 184, 0.64], [30, 190, 0.7], [122, 184, 0.64], [214, 190, 0.7], [306, 184, 0.64], [398, 190, 0.7], [488, 184, 0.64], [580, 190, 0.7], [-120, 236, 0.95], [-2, 242, 1], [120, 236, 0.95], [244, 242, 1], [366, 236, 0.95], [488, 242, 1], [600, 236, 0.95]], t = lerp(0.03, 1, ramp(s, 0, 6.2)); sky(1); ridge(160, 40, { seed: 2 }); T.earth(162, '#292636', PALE, 0.5); const X1 = lerp(-20, 420, t), X2 = lerp(430, -30, t); camp(now, Q, { lit: (n) => (n < 9 ? cl((X1 - Q[n][0]) / 40 + 0.4) : cl((Q[n][0] - X2) / 50 + 0.4)) }); Q.forEach(([x, y, k], n) => { const v = n < 9 ? cl((X1 - x) / 40) : cl((x - X2) / 50); for (let m = 0; m < 4; m++) folk(x - 16 * k + m * 12 * k, y + 8 + (m % 2) * 5, 3.3, v); }); for (let m = 0; m < 2; m++) { elder(X1 - m * 26, 206 + m * 4, 6.4); elder(X2 + m * 28, 262 + m * 3, 6.8); } prints((q) => [lerp(-40, X1 - 40, q), 214], t, LAMP, 1, 0.05); prints((q) => [lerp(440, X2 + 42, q), 268], t, LAMP, 1.2, 0.05); joshua(196, 212, 8, now);
    },
    food({ s, now }) {
      // 火上的石板烙饼，饼越叠越高；口袋、水罐、皮袋一样一样排好
      const t = ramp(s, 0.2, 6.6); sky(1); T.nile(150, 166, now); T.earth(166, '#2e2834', PALE, 0.4); camp(now, [[-80, 182, 0.72], [500, 182, 0.72]], { lit: 0.8 }); haze(140, 220, 170, 90, 0.9, '255,170,90'); fire(118, 252, 1.05, now); fire(160, 252, 1.05, now + 2); for (const x of [84, 194]) J.boulder(x, 256, 0.95, x); quad([[70, 232], [88, 214], [190, 214], [208, 232]], '#4a4452', STONE, 1, 1.5); box(70, 232, 138, 6, '#39344a', STONE, 1, 1.1); for (let n = 0; n < 4; n++) { const x = 96 + n * 28, y = 224 + (n % 2) * 3; ell(x, y, 14, 4.8); fill('#c08c4c'); ink('255,226,164', 1, 1.1); for (let m = 0; m < 4; m++) { ell(x - 7 + RND[n * 4 + m] * 14, y - 2 + RND[n * 4 + m + 30] * 4, 1.4, 0.8); fill('rgba(110,66,34,0.9)'); } }
      quad([[228, 262], [238, 246], [306, 246], [316, 262]], '#5a4632', '236,190,130', 1, 1.2); const N = t * 11; for (let n = 0; n < Math.ceil(N); n++) { const v = cl(N - n); const X = [252, 290, 270, 254, 288, 272, 258, 284, 270, 262, 276][n] + (RND[n + 80] - 0.5) * 5, Y = [252, 254, 257, 246, 248, 249, 240, 241, 242, 235, 234][n] - (1 - ease(v)) * 18; g.globalAlpha = cl(v * 3); ell(X, Y, 19 + RND[n] * 3, 5.6, (RND[n + 9] - 0.5) * 0.3); fill(n % 2 ? '#a87038' : '#b67c40'); ink('250,214,150', 1, 1); for (let m = 0; m < 4; m++) { ell(X - 10 + RND[n * 4 + m + 9] * 20, Y - 2 + RND[n * 4 + m + 50] * 4, 1.6, 0.9); fill('rgba(96,56,28,0.9)'); } g.globalAlpha = 1; } [[340, 252, 0], [366, 262, 1], [338, 214, 2], [372, 218, 3]].forEach(([x, y, w], n) => { const v = ramp(s, 1 + n * 1.2, 2 + n * 1.2); fade(v, () => (w === 0 || w === 3 ? sack(x, y - (1 - v) * 14, 1.1) : w === 1 ? jar(x, y, 32) : jar(x, y, 38))); }); for (const [x, y] of [[58, 214], [44, 240], [226, 200]]) folk(x, y, 5);
    },
    east({ s, now }) {
      // 河东的草坡：三个支派三种颜色，帐棚和羊群散在山坡上；约书亚走来跟他们说话
      const t = ramp(s, 0, 4.4); day(0.42); T.far(140, 0.7); knoll(60, 104, 220, 190, { c: '#28443c', terr: 0 }); knoll(360, 92, 240, 190, { c: '#2c4a40', terr: 0 }); J.ground(188, '#2a4238', 0.5); tufts(196, 90, now, 90); [[258, 150, 0], [352, 124, 1], [418, 168, 2]].forEach(([x, y, c]) => { T.longTent(x, y, 0.5, 0.8); }); [[226, 206, 0], [306, 204, 1], [376, 210, 2]].forEach(([x, y, c], n) => team(x, y + 14, 34, 22, 14, E3[c], now, { seed: n * 40, r: 4.3 })); for (const [x, y, k] of [[96, 178, 0.66], [30, 168, 0.6], [292, 162, 0.6], [330, 152, 0.55], [456, 256, 1.05], [396, 178, 0.6], [178, 270, 0.95], [-60, 240, 0.95]]) sheep(x, y, k, 1 + x, 0.5 + 0.5 * Math.sin(now * 0.5 + x)); const x = lerp(-10, 142, t); prints((q) => [lerp(-60, x - 10, q), 236], 1, GOLD, 1.2, 0.07); joshua(x, 228, 9, now); motes(x, 226, 14, 76, -0.7, 0.35, now, ramp(s, 3.6, 5), { n: 18, flow: 0.16 }); olive(40, 218, 0.9, now);
    },
    armed({ s, now }) {
      // 帐棚、孩子和羊留在右岸；三种颜色的勇士拿着矛和盾走到最前头，往河边去，别的支派跟在后面
      const t = ramp(s, 0.2, 6.2); day(0.3); ridge(150, 50, { seed: 1.2 }); J.ground(150, '#28363a', 0.5); jordan(now, { x: 92, w1: 60, w0: 20 }); camp(now, [[286, 176, 0.6], [362, 182, 0.66], [440, 176, 0.6], [520, 184, 0.7]], { lit: 0.8 }); for (let n = 0; n < 16; n++) light(268 + (n % 8) * 21 + RND[n] * 9, 192 + Math.floor(n / 8) * 9 + RND[n + 20] * 4, 2.5, E3[n % 3], 1); for (const [x, y] of [[400, 212], [452, 216], [-60, 1000]]) sheep(x, y, 0.7, x, 0.5); for (let n = 0; n < 24; n++) { const c = Math.floor(n / 4), x = lerp(330, 180, t) + c * 17 + (RND[n + 40] - 0.5) * 20, y = 220 + (n % 4) * 14 + (RND[n + 70] - 0.5) * 13; spear(x + 7, y + 9, 32, 1, -0.06, PALE); light(x, y, 4.8, E3[n % 3], 1); if (n % 4 === 3) shield(x - 9, y + 6, 0.62); } for (let n = 0; n < 24; n++) folk(lerp(450, 306, t) + RND[n + 100] * 130, 232 + RND[n + 140] * 44, 3.8);
    },
    back({ s, now }) {
      // 左岸的房子一间间亮起来，矛都放下了；三种颜色的人过河回到右岸，日出在那一边
      const a = ramp(s, 0.2, 2.6), t = ramp(s, 2.8, 7); day(0.3 + 0.4 * t); fade(t, () => sun(338, lerp(150, 116, t), 15, now)); T.far(152, 0.8); J.ground(152, '#2a3a3a', 0.5); jordan(now, { x: 206, w0: 16, w1: 50 }); [[24, 184, 0.6], [92, 190, 0.66], [-60, 188, 0.64], [44, 228, 0.86], [-50, 236, 0.9]].forEach(([x, y, k], n) => { const v = ramp(s, 0.1 + n * 0.45, 1 + n * 0.45); J.house(x, y, k, now, { lit: v, stair: 1 }); for (let m = 0; m < 4; m++) folk(x - 14 + m * 11, y + 9 + (m % 2) * 4, 3.4, v); }); camp(now, [[300, 186, 0.6], [374, 194, 0.66], [452, 188, 0.62]], { lit: 0.4 + 0.6 * t }); for (let n = 0; n < 9; n++) light(286 + n * 17, 206 + (n % 2) * 7, 2.6, E3[n % 3], 1); for (let n = 0; n < 21; n++) { const c = Math.floor(n / 3), q = cl(t * 1.35 - c * 0.05), x = lerp(168 - c * 9, 352 - c * 13, q) + (RND[n] - 0.5) * 18, y = 228 + (n % 3) * 13 + (RND[n + 30] - 0.5) * 13; light(x, y, 4.6, E3[n % 3], 1); }
    },
    answer({ s, now }) {
      // 众人围过来，把矛尾立在地上，一齐答应
      const t = ramp(s, 0.2, 3.4), k = ramp(s, 3, 5.4); day(0.32); T.far(158, 0.8); J.ground(160, '#27343c', 0.5); camp(now, [[-80, 180, 0.6], [476, 180, 0.6], [16, 176, 0.52], [384, 176, 0.52]], { lit: 0.7 }); haze(200, 214, 150, 80, 0.9 * k); for (let n = 0; n < 42; n++) { const a = (n / 42) * TAU + RND[n] * 0.1, r = lerp(1.9, 1, ramp(s, 0.2 + RND[n + 50], 3 + RND[n + 50])) * (n % 2 ? 1 : 0.78), x = 200 + Math.cos(a) * 136 * r, y = 218 + Math.sin(a) * 48 * r; if (n % 3 === 0) spear(x + 7, y + 9, 34, 1, 0.03, PALE); light(x, y, 4.5, n % 3 ? LAMP : E3[(n / 3) % 3], 1); if (k > 0.05) { const q = (now * 0.3 + RND[n + 90]) % 1; ell(lerp(x, 200, q * 0.8), lerp(y, 214, q * 0.8) - Math.sin(Math.PI * q) * 14, 1.5, 1.5); fill(`rgba(255,226,158,${k * Math.sin(Math.PI * q)})`); } } joshua(200, 216, 10, now);
    },
    staff({ s, now }) {
      // 左边摩西的杖靠着大石立着，那点光只剩一圈；人群从那边过来，围到约书亚身边，同一片金光也移过来
      const t = ramp(s, 0.6, 5.6); sky(0.9); K.dawn(0.2); T.far(150, 0.7); knoll(40, 118, 170, 206, { c: '#33304a', terr: 0 }); J.ground(204, '#242a3a', 0.6); const x = lerp(60, 296, t); above(x, 1, now); haze(x, 190, 100, 60, 0.9); J.boulder(8, 142, 1.1, 5); T.staff(26, 128, 1.9, 0.04); out(62, 124, 7, GOLD, 1); for (let n = 0; n < 44; n++) { const d = ramp(s, 0.6 + RND[n] * 1.6, 3.6 + RND[n] * 2), a = RND[n + 50] * TAU, q = 0.45 + 0.55 * Math.sqrt(RND[n + 100]); folk(lerp(80 + Math.cos(a) * 78 * q, 296 + Math.cos(a) * 92 * q, d), lerp(218 + Math.sin(a) * 22 * q, 232 + Math.sin(a) * 32 * q, d), 3.8); } joshua(296, 230, 9.4, now);
    },
    dawn({ s, now }) {
      // 天亮了：全体百姓在河边，朝着对岸；约书亚站在最前面
      const t = ramp(s, 0.2, 5.8); vista(now, { k: 0.2 + 0.55 * t, lit: 0.6 * (1 - t * 0.6) }); haze(200, 150, 240, 80, 0.6 * t); for (let n = 0; n < 86; n++) { const x = L * 0.4 + RND[n] * (R - L) * 0.7 - 60, y = lerp(262, 236, t) + RND[n + 90] ** 0.8 * 52; if (n % 6 === 0) spear(x + 6, y + 8, 25, 0.9, 0, PALE); light(x, y, 3.8, n % 6 ? LAMP : E3[(n / 6) % 3], 1); } joshua(200, lerp(240, 222, t), 9.6, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
