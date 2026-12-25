// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 1 章故事版的画面：在起初就有的「道」、黑暗胜不过的光、河边的约翰、上帝的羔羊、最早的几个门徒。
// 光的说法（照《路加福音》，全书一致）：耶稣 金，施洗约翰 橙，门徒 稍大的蓝白，西门彼得 橙，众人 蓝白，法利赛人与文士 淡紫，祭司 米白，马利亚 淡粉。
// 这一卷另加：拿但业 浅绿 NATH，尼哥底母 深一点的紫 NICO，摩西 浅金 MOSES 加一根杖。上帝没有样子，只有光；圣灵只画成一只鸽子的光影。
//
// ── 约翰福音后面各章共用的布景：johnProps(K) ──
// 用法：从这一章的文件 import { johnProps, NATH, NICO, … }；在 sets(K) 里 const { jesus, night, … } = johnProps(K);
// 里面已经并好了路加第 1、3 章的 lukeProps（房子、村子、圣殿、耶路撒冷、屋里、书卷、铜钱、鸽子、河、石头……），不用再各自引。另外这一卷自己有：
//   jesus(x, y, now, r)                耶稣：金光外面两三圈
//   glow(x, y, k, now, r)              没有圆面的大光（和创世记第 1 章「要有光」同一个画法）：太初的光、真光、「我是世界的光」都用它
//   strands(x, y, dir, now, a, len)    说出来的话 / 灵 / 风：从一点流出去的几股细线，dir 1 往右、-1 往左
//   gloom(now, a, gap)                 黑暗：两边和头顶压过来的黑云，中间留 gap 那么宽过不来
//   doors(now, [开多少, 开多少, 开多少]) 一堵石墙上的三扇木门，门脚在 y=214，门的中间在 DOORX
//   figTree(x, y, k, now, lit)         无花果树（掌形的大叶子、紫果子）；lamb(x, y, k, now, a) 发光的羔羊
//   boat(x, y, k, now, { dry })        湖上的渔船；lake(y0, y1, now) 湖；net(x, y, k) 搭在地上的网
//   jordan(now, y0, y1)                约旦河边：远岸、芦苇、水、近岸
//   sandal(x, y, k, loose)             一只皮带鞋（斜着从上面看，带子系在脚背上，loose 松开多少）；bowl(x, y, k, full, c) 陶碗，full 装多少；stoneJar(x, y, k, full, c) 洁净礼用的石缸（车出来的石头缸，不是陶罐），剖开一条看得见里面
//   crown(x, y, k, a) 戴着的金额带、circlet(x, y, k, a) 没戴着的金环（都没有尖齿）；pallet(x, y, k, a) 病铺：平铺的苇席，被子叠在席尾；swaddled(x, y, k, c, now, a) 初生的孩子：一点小光加一块平布
//   folk 众人的小光；zoom(k, x, y, z) 推近，用完 g.restore()
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { props } from '../genesis-kit.js';
import { lukeProps as one1 } from './luke-1.js';
import { HOLY, JOHN, KING, MARY, PHAR, PRIEST, RND, STONE, WOOD, lukeProps as three3 } from './luke-3.js';

export { HOLY, JOHN, KING, MARY, PHAR, PRIEST, RND, STONE, WOOD };
export const NATH = '184,232,172', NICO = '172,132,226', MOSES = '240,222,170', WINE = '196,84,110', DOORX = [86, 200, 314];
const LEAVES = (() => { const q = seeded(909), out = []; for (let n = 0; n < 900 && out.length < 46; n++) { const t = q() * TAU, r = Math.sqrt(q()), x = Math.cos(t) * r * 62, y = -84 + Math.sin(t) * r * 36; if (out.some((o) => Math.hypot(o[0] - x, o[1] - y) < 10.5)) continue; out.push([x, y, 10 + q() * 4, (q() - 0.5) * 1.6, q()]); } return out.sort((a, b) => a[1] - b[1]); })();
const PUFFS = (() => { const q = seeded(313), out = []; for (let n = 0; n < 34; n++) out.push([n % 2 ? 1 : -1, -70 + ((n * 0.5) / 17) * 340 + q() * 14, q() * 105, 52 + q() * 40, q() * 9]); return out; })();

export function johnProps(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const P = { ...props(K), ...three3(K), ...one1(K) }, { box, fade, haze, one, quad, rings, reeds, shape, stream } = P;
  const folk = (x, y, a = 1, r = 2.9, c = LAMP) => light(x, y, r, c, a);
  const zoom = (k, x, y, z) => { const q = lerp(1, z, k); g.save(); g.translate(lerp(0, 200 - x * q, k), lerp(0, 150 - y * q, k)); g.scale(q, q); };
  const jesus = (x, y, now, r = 7.6, a = 1, n = 2) => { one(x, y, GOLD, r, a, now); rings(x, y, 0.75 * a, GOLD, n, r + 6, now); };
  const glow = (x, y, k, now, r = 200) => { if (k <= 0.01) return; haze(x, y, r * 2.2 * k, r * 1.6 * k, 1.3 * k); haze(x, y, r * 0.62 * k, r * 0.54 * k, 1.4 * k, '255,240,204'); for (let n = 0; n < 44; n++) { const t = (n / 44) * TAU + 0.03, a = 24 + 7 * Math.sin(now * 1.1 + n * 2.1), b = (n % 2 ? 0.6 : 0.96) * r * k * (0.92 + 0.08 * Math.sin(now * 0.8 + n)); if (b > a) for (let m = 0; m < 4; m++) seg(x + Math.cos(t) * lerp(a, b, m / 4), y + Math.sin(t) * lerp(a, b, m / 4), x + Math.cos(t) * lerp(a, b, (m + 1) / 4), y + Math.sin(t) * lerp(a, b, (m + 1) / 4), '255,232,176', (0.42 - m * 0.1) * k, 0.9); } };
  const strands = (x, y, dir, now, a = 1, len = 260, wide = 1, c = GOLD) => { if (a <= 0.02) return; for (let n = 0; n < 9; n++) { const e = n - 4, F = (t) => [x + dir * t * len, y + e * (3 + 26 * t) * 0.42 * wide + Math.sin(t * (6.5 + n * 0.35) - now * 1.7 + n * 0.8) * (2 + 13 * t) * wide]; let was = F(0.03); for (let m = 1; m <= 22; m++) { const t = 0.03 + (m / 22) * 0.97, q = F(t); seg(...was, ...q, n % 3 ? c : HOLY, a * 0.85 * Math.min(1, t * 6) * (1 - t) ** 0.7, 1.5 - t * 0.6); was = q; } const t = (now * 0.16 + n * 0.37) % 1, [px, py] = F(t); light(px, py, 1.7, HOLY, a * Math.sin(Math.PI * t)); } };
  const gloom = (now, a, gap) => fade(a, () => { for (const [e, y, j, r, t] of PUFFS) { const x = 200 + e * (gap + 44 + j * 0.8 + Math.sin(now * 0.7 + t) * 7 + Math.max(0, 60 - y) * -0.25); for (const m of [2.4, 1.2, 0]) { ell(x + e * m * 40, y + Math.cos(now * 0.5 + t + m) * 4, r * (1 + m * 0.3), r * 0.7); fill('#04070f'); } for (let m = 0; m < 2; m++) { g.beginPath(); g.ellipse(x, y + Math.cos(now * 0.5 + t) * 4, r * (0.98 - m * 0.16), r * (0.68 - m * 0.12), 0, e > 0 ? 2.4 + m * 0.3 : -0.5 + m * 0.2, e > 0 ? 3.7 : 0.8 - m * 0.3); ink('112,134,196', 0.5 - m * 0.24, 1.2); } } });
  /** 掌形的叶子 */
  const leaf = (x, y, r, a, c, line) => at(x, y, a, () => { shape([[0, r * 0.55], [-r * 0.5, r * 0.62, -r * 0.92, r * 0.2], [-r * 0.62, r * 0.06, -r * 0.4, -r * 0.02], [-r * 0.9, -r * 0.42, -r * 0.6, -r * 0.8], [-r * 0.32, -r * 0.6, -r * 0.2, -r * 0.36], [-r * 0.22, -r * 0.9, 0, -r * 1.12], [r * 0.22, -r * 0.9, r * 0.2, -r * 0.36], [r * 0.32, -r * 0.6, r * 0.6, -r * 0.8], [r * 0.9, -r * 0.42, r * 0.4, -r * 0.02], [r * 0.62, r * 0.06, r * 0.92, r * 0.2], [r * 0.5, r * 0.62, 0, r * 0.55]]); g.closePath(); fill(c); ink(line, 0.95, 1); seg(0, r * 0.5, 0, -r * 0.8, line, 0.5, 0.6); for (const e of [-1, 1]) seg(0, r * 0.3, e * r * 0.45, -r * 0.5, line, 0.4, 0.6); });
  const figTree = (x, y, k, now, lit = 0) => at(x, y, 0, () => { g.scale(k, k); shape([[-9, 0], [-4, -16, -8, -34], [-22, -46, -36, -62], [-32, -64], [-16, -52, -2, -46], [0, -66], [6, -66], [6, -46], [18, -54, 34, -64], [38, -60], [20, -44, 8, -32], [6, -14, 11, 0]]); g.closePath(); fill('#5a4636'); ink(STONE, 0.9, 1.2); for (const e of [-3, 2]) seg(e, -4, e * 0.6, -30, STONE, 0.3, 0.7); haze(0, -84, 100, 66, 0.8 * lit); for (const [a, b, r, t, q] of LEAVES) { leaf(a + Math.sin(now * 0.8 + q * 9) * 0.9, b, r, t, `rgb(${Math.round(lerp(34, 96, lit * (0.5 + q * 0.5)))},${Math.round(lerp(78, 116, lit))},${Math.round(lerp(76, 70, lit))})`, lit > 0.5 ? '240,222,160' : '160,214,186'); if (q > 0.68) { ell(a + 4, b + 9, 3.4, 4.2); fill('#6a3f78'); ink('222,184,230', 0.95, 0.9); seg(a + 4, b + 5, a + 3, b + 2, '222,184,230', 0.9, 1); } } });
  const lamb = (x, y, k, now, a = 1) => fade(a, () => { haze(x, y - 20 * k, 62 * k, 48 * k, 0.9, HOLY); P.sheep(x, y, k, now * 1.2); });
  const slab = (x, y, w, h, open) => { const q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, `rgba(160,118,80,${open})`); q.addColorStop(1, `rgba(255,226,158,${open})`); box(x - w / 2, y - h, w, h, '#070b17'); box(x - w / 2, y - h, w, h, q, STONE, 1, 2); haze(x, y, w * 1.3, 26, 0.9 * open); const d = w * (1 - open * 0.86); if (d > 1) { box(x - w / 2, y - h, d, h, '#5a4430', WOOD, 1, 1.5); for (let n = 1; n < 5; n++) seg(x - w / 2 + (d * n) / 5, y - h + 2, x - w / 2 + (d * n) / 5, y - 2, '30,20,18', 0.8, 1); for (const e of [0.2, 0.78]) box(x - w / 2, y - h * e - 5, d, 6, '#4a3626', WOOD, 0.9, 0.9); } box(x - w / 2 - 9, y - h - 10, w + 18, 11, '#4a3a32', WOOD, 1, 1.3); box(x - w / 2 - 6, y - 1, w + 12, 6, '#59607c', STONE, 0.9, 1); };
  const doors = (now, open) => { sky(0.9); box(L, 74, R - L, 141, '#22304f'); for (let y = 84, m = 0; y < 214; y += 14, m++) { seg(L, y, R, y, STONE, 0.17, 0.6); for (let x = L + (m % 2) * 19; x < R; x += 38) seg(x, y, x, Math.min(214, y + 14), STONE, 0.13, 0.6); } seg(L, 74, R, 74, STONE, 1, 3); for (let x = L; x < R; x += 24) { ell(x + 6, 82, 3.6, 3.6); fill('#7a5a3a'); ink(WOOD, 0.9, 0.8); } for (const e of [-256, -142, 428, 542, 656]) slab(e, 214, 54, 88, 0); DOORX.forEach((x, n) => slab(x, 214, 54, 88, open[n])); g.fillStyle = '#1b2443'; g.fillRect(L, 214, R - L, 500); seg(L, 214, R, 214, STONE, 0.8, 1.2); DOORX.forEach((x, n) => haze(x, 224, 60, 22, 1.2 * open[n])); };
  /** 渔船：木板拼的船身，两头翘，一根短桅 */
  const boat = (x, y, k, now, { dry = 0 } = {}) => at(x, y, dry ? 0.04 : Math.sin(now * 0.9 + x * 0.01) * 0.015, () => { g.scale(k, k); const H = () => { shape([[-62, -22], [-50, 12, -26, 14], [28, 14], [52, 12, 64, -24], [40, -9, 0, -9], [-40, -9, -62, -22]]); g.closePath(); }; seg(0, -8, 0, -64, WOOD, 1, 2.6); seg(-26, -58, 28, -62, WOOD, 1, 2); for (let n = 0; n < 7; n++) { ell(-22 + n * 7.6, -57.6 - n * 0.5, 4.4, 3.4); fill('#c4b592'); ink(STONE, 0.9, 0.8); } H(); fill('#4a3728'); ink('226,180,120', 1, 1.6); g.save(); H(); g.clip(); for (let n = 0; n < 4; n++) { shape([[-64, -13 + n * 7], [0, 2 + n * 7, 66, -18 + n * 7]]); ink('226,180,120', 0.45, 0.8); } g.restore(); });
  const lake = (y0, y1, now) => { hills(y0 + 2, L - 200, R + 200, 0.85); stream(y0, y1, now); };
  /** 摊在地上晾的网 */
  const net = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const Q = () => { shape([[-54, 4], [-40, -14, -10, -10], [14, -18, 50, -8], [60, 4, 40, 12], [0, 18, -54, 4]]); g.closePath(); }; Q(); fill('rgba(60,52,44,0.6)'); ink('226,206,160', 0.9, 1.2); g.save(); Q(); g.clip(); for (let n = -9; n < 10; n++) { shape([[n * 11 - 30, -20], [n * 11 + 4, 0, n * 11 + 22, 20]]); ink('226,206,160', 0.55, 0.7); shape([[n * 11 + 30, -20], [n * 11 + 2, 2, n * 11 - 22, 20]]); ink('226,206,160', 0.55, 0.7); } g.restore(); for (let n = 0; n < 6; n++) { ell(-44 + n * 18, 6 + Math.sin(n) * 5, 2.6, 2.2); fill('#8a8478'); ink(STONE, 0.9, 0.7); } });
  const jordan = (now, y0 = 172, y1 = 250) => { hills(y0 - 6, L - 200, R + 200, 0.8); g.fillStyle = '#1a2542'; g.fillRect(L, y0 - 7, R - L, 20); for (let n = 0; n < 22; n++) { const [a, , c] = RND[n + 200]; reeds(L + a * (R - L), y0 + 1, 0.55 + c * 0.35, now); } stream(y0, y1, now); g.fillStyle = '#202944'; g.fillRect(L, y1, R - L, 400); seg(L, y1, R, y1, STONE, 0.7, 1.1); };
  /** 皮带鞋，鞋底中间在 (x, y)：一片厚皮底，脚背一道宽带，脚跟一圈，细带子系着。loose 带子松开多少 */
  const sandal = (x, y, k, loose = 0) => at(x, y, -0.12, () => { g.scale(k, k); haze(0, -2, 100, 56, 0.6); const O = '240,196,136', S = (d) => { shape([[-60, d], [-60, -14 + d, -42, -15 + d], [-20, -13 + d, -2, -13 + d], [24, -20 + d, 46, -15 + d], [66, -9 + d, 64, 2 + d], [58, 16 + d, 38, 16 + d], [16, 15 + d, -4, 10 + d], [-24, 13 + d, -42, 13 + d], [-60, 12 + d, -60, d]]); g.closePath(); }; S(2.4); fill('#3c2a1e'); S(0); fill('#7a5738'); ink(O, 1, 1.7); g.setLineDash([3, 3]); shape([[-56, 0], [-57, -12, -43, -12], [-22, -11, -4, -8], [22, -15, 43, -14], [61, -11, 61, 0], [59, 12, 41, 14], [18, 13, -4, 8], [-24, 10, -43, 10], [-57, 9, -56, 0]]); ink(O, 0.6, 0.8); g.setLineDash([]);
    for (const e of [-1, 1]) { shape([[45, 0], [30, e * 5 - 13, 2, e * 14 - 5]]); ink('60,38,24', 1, 7.4); ink(O, 1, 5.6); shape([[45, 0], [30, e * 5 - 13, 2, e * 14 - 5]]); ink('134,94,58', 1, 3.4); } for (const e of [-1, 1]) { shape([[2, e * 14 - 5], [-14, e * 16 - 24, -34, e * 14 - 6]]); ink(O, 1, 4); ink('134,94,58', 1, 2); } shape([[-50, -14], [-74, -30, -50, 13]]); ink(O, 1, 5); ink('134,94,58', 1, 2.8); ell(46, 0, 3.6, 3.6); fill('#c79a4e'); ink(O, 1, 1);
    for (const e of [-1, 1]) { shape([[-18, -20], [-22 + e * 12, lerp(-40, -34, loose), -18 + e * lerp(34, 48, loose), lerp(-30, -34, loose)]]); ink(O, 1, 3); ink('134,94,58', 1, 1.4); } ell(-18, -20, 4, 3); fill('#865e3a'); ink(O, 1, 1.2); });
  const bowl = (x, y, k, full, c = GOLD) => at(x, y, 0, () => { g.scale(k, k); if (full > 0) haze(0, -14, 40 * Math.min(1, full), 30, 0.8, c); shape([[-18, -14], [-15, 0, -5, 0], [5, 0], [15, 0, 18, -14]]); g.closePath(); fill('#6a4632'); ink('226,176,120', 1, 1.3); seg(-15, -9, 15, -9, '226,176,120', 0.5, 0.8); ell(0, -14, 18, 5); fill('#241820'); ink('226,176,120', 1, 1.3); const f = cl(full); if (f > 0) { ell(0, lerp(-11, -14.6, f), 15.5 * (0.5 + 0.5 * f), 4 * (0.5 + 0.5 * f)); fill(`rgba(${c},0.95)`); } });
  /** 石缸：车出来的白石头，直身、宽口、矮脚；正面剖开一条，看得见装到哪里 */
  const stoneJar = (x, y, k, full = 0, c = '96,150,214', cut = 1) => at(x, y, 0, () => { g.scale(k, k); const B = () => { shape([[-25, -70], [-27, -40, -21, -14], [-17, -8, -11, -7], [-14, 0], [14, 0], [11, -7], [17, -8, 21, -14], [27, -40, 25, -70]]); g.closePath(); }; B(); fill('#8f8c86'); g.save(); B(); g.clip(); g.fillStyle = 'rgba(40,44,66,0.45)'; g.fillRect(8, -80, 30, 90); for (const q of [-62, -58, -26, -22]) seg(-30, q, 30, q, '60,58,62', 0.7, 0.9); for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 5]; seg(-24 + a * 48, -66 + b * 58, -20 + a * 48, -66 + b * 58, '236,230,214', 0.4, 0.8); } g.restore(); B(); ink('240,232,212', 1, 1.5); ell(0, -70, 25, 6.5); fill('#2a2c3c'); ink('240,232,212', 1, 1.6); ell(0, -70, 20, 4.4); fill('#12162a'); if (full > 0.93) { ell(0, -70, 19, 4); fill(`rgba(${c},0.95)`); } if (cut) { const C = () => { path([[-13, -57], [-6, -54], [0, -59], [7, -55], [14, -58], [12, -46], [15, -36], [11, -27], [13, -15], [5, -12], [-3, -15], [-11, -12], [-12, -24], [-15, -34], [-11, -45]]); g.closePath(); }; C(); g.save(); fill('#1a1c2c'); g.clip(); if (full > 0) { const y = -12 - 44 * cl(full); g.fillStyle = `rgba(${c},0.95)`; g.fillRect(-18, y, 36, 70); seg(-18, y, 18, y, '236,242,255', 0.9, 1.2); } g.restore(); C(); ink('240,232,212', 0.9, 1.2); } });
  /** 王冠：一道窄金额带，贴着光点的上沿（那时没有带尖齿的王冠，和撒母耳记上同一顶）。戴在半径 r 的光点上：crown(x, y - r * 1.2, r / 8.5) */
  const crown = (x, y, k = 1, a = 1) => fade(a, () => { const cy = y + 10.2 * k, B = (r, c, v, w) => { g.beginPath(); g.arc(x, cy, r * k, -2.55, -0.59); ink(c, v, w * k); }; B(11.6, '120,84,34', 1, 4.4); B(11.6, GOLD, 1, 3.2); B(12.6, '255,240,204', 0.9, 0.7); for (const [e, z] of [[-0.62, 0.8], [0, 1.25], [0.62, 0.8]]) { ell(x + Math.sin(e) * 11.6 * k, cy - Math.cos(e) * 11.6 * k, z * k, z * k); fill('rgb(255,250,232)'); } });
  /** 没有戴着的王冠：半空里、地上的一个金环，底边中间在 (x, y) */
  const circlet = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); ell(0, -7, 10.5, 3.7); fill('#4a3a1e'); ink('176,136,66', 1, 1); g.beginPath(); g.ellipse(0, -7, 10.5, 3.7, 0, Math.PI, 0, true); g.lineTo(10.5, -3.6); g.ellipse(0, -3.6, 10.5, 3.7, 0, 0, Math.PI); g.closePath(); fill('#d9ae5c'); ink('255,240,204', 1, 0.9); ell(0, -1.6, 1.6, 1.5); fill('rgb(255,248,226)'); }));
  /** 病铺：平铺的苇席，被子叠好放在席尾（右头）；席上不画人，也不画隆起的东西。(x, y) 是席子中间；病人的光放在 (x, y - 34 * k) */
  const pallet = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); quad([[-92, 8], [-78, -18], [84, -18], [98, 8]], '#5e4e34', '226,196,140', 1, 1.4); for (let n = 1; n < 16; n++) seg(-92 + n * 11.9, 8, -78 + n * 10.1, -18, '226,196,140', 0.36, 0.8); for (const q of [-11, -4, 3]) seg(-81.5 - (q + 11) * 0.54, q, 87.5 + (q + 11) * 0.54, q, '226,196,140', 0.3, 0.8); for (let n = 0; n < 3; n++) { box(58 + n, -5 - n * 5, 30 - n * 2, 5, ['#4a4468', '#5a5280', '#6a6294'][n], '226,206,236', 0.9, 1); } }));
  /** 初生的孩子：一小点光，底下一块叠平的布（不画襁褓） */
  const swaddled = (x, y, k, c, now, a = 1) => fade(a, () => { quad([[x - 30 * k, y + 14 * k], [x - 24 * k, y + 6 * k], [x + 26 * k, y + 6 * k], [x + 32 * k, y + 14 * k]], '#5a4a34', '226,190,132', 0.9, 1); light(x, y - 6 * k, 7 * k, c, 1); });
  return { ...P, circlet, crown, pallet, swaddled, boat, bowl, doors, figTree, folk, gloom, glow, jesus, jordan, lake, lamb, leaf, net, sandal, stoneJar, strands, zoom };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('在起初就有道', 'word', 7.5),
  b('万物都是借着他才有的', 'made', 7.5),
  b('这生命就是人的光', 'life', 7),
  b('这光在黑暗里照着', 'shine', 7),
  b('为那光作见证，好让', 'witness', 7),
  b('世界却不认识他', 'unknown', 7),
  b('自己的人却不接纳他', 'doors', 6.5, { shut: 1 }),
  b('成为上帝的儿女', 'doors', 7, { shut: 1, open: 1, z: 1 }),
  b('而是从上帝生的', 'born', 7),
  b('道成了肉身', 'dwell', 7.5),
  b('约翰为他作见证，喊着说', 'ahead', 7),
  b('恩典之上又加恩典', 'full', 7.5),
  b('借着摩西传下来的', 'law', 7.5),
  b('从来没有人见过上帝', 'bosom', 7.5),
  b('从耶路撒冷派了祭司', 'sent', 7),
  b('我不是基督', 'guess1', 6.5),
  b('以利亚是古代', 'guess2', 6.5),
  b('你是那位先知吗', 'guess3', 6.5),
  b('在荒野里喊着的声音', 'voice', 7.5),
  b('有一位站在你们中间', 'among', 7),
  b('我连给他解鞋带都不配', 'sandal', 6.5),
  b('除去世界的罪的那一位', 'lamb', 8),
  b('为的是让他向以色列显明出来', 'river', 7, { in: 1 }),
  b('我看见灵像鸽子一样', 'river', 7, { in: 1, dove: 1 }),
  b('这一位是上帝所拣选的', 'river', 6.5, { in: 1, dove: 1, stay: 1 }),
  b('身边有他的两个门徒', 'pass', 7),
  b('就跟着耶稣去了', 'follow', 6.5, { go: 1 }),
  b('你们要找什么', 'follow', 6, { go: 1, turn: 1 }),
  b('那时大约是下午四点', 'stay', 7),
  b('我们找到弥赛亚了', 'simon', 7),
  b('你要叫做矶法', 'rock', 6.5),
  b('跟从我！', 'philip', 7),
  b('先知们也写过的那一位', 'scrolls', 7),
  b('拿撒勒还能出什么好东西', 'naz', 6),
  b('心里没有诡诈', 'meet', 7),
  b('你在无花果树下的时候', 'fig', 7.5),
  b('你是以色列的王', 'king', 6.5),
  b('你们要看见天开了', 'ladder', 9),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { doors: { shut: 0, open: 0, z: 0 }, river: { in: 0, dove: 0, stay: 0 }, follow: { go: 0, turn: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const J = johnProps(K), { bird, boat, bowl, box, crown, curve, day, deer, doors, dove, fade, far, figTree, fish, folk, garden, gloom, glow, ground, haze, house, jerusalem, jesus, jordan, lake, lamb, lamp, land, loaf, mat, net, olive, one, plant, pool, prints, quad, reeds, rings, road, sandal, say, scroll, shape, sheep, stone, strands, temple, tufts, village, wet, wild, zoom } = J;
  /** 起初的水和黑暗：和创世记第 1 章开头同一个画法 */
  const deep = (now, a = 1) => { g.fillStyle = '#060a18'; g.fillRect(L - 300, -500, R - L + 600, 1300); pool(212, now, '#0b1428', 0.3); for (let n = 0; n < 15; n++) { const y = 200 - n * 18, pts = []; for (let x = L; x <= R; x += 10) pts.push([x, y + Math.sin(x * 0.014 + now * 0.35 + n * 0.8) * 7 + Math.sin(x * 0.04 - now * 0.2 + n) * 2]); path(pts); ink('112,134,196', a * (0.5 - n * 0.02), 1.1); } };
  const bank = (now, k = 0.3) => { day(k); jordan(now, 170, 232); for (const x of [-330, -220, -120, -30, 16, 386, 470, 560, 680]) reeds(x, 240, 1, now); };
  /** 来问话的几个人站在河边，约翰在右边；上面是他们猜的那一位，约翰说不是，它就暗下去、飘走 */
  const guess = (n, s, now, item) => { const out = ramp(s, 2.8, 5.4), z = [0, 0.5, 1][n]; zoom(1, 200, 158 - z * 6, 1.02 + z * 0.12); bank(now, 0.3 - n * 0.08); for (const [x, y, c] of [[64, 254, PRIEST], [92, 262, PRIEST], [118, 252, LAMP], [40, 264, LAMP], [142, 264, LAMP]]) one(x, y, c, 4.8, 1, now); if (out < 0.4) say(130, 250, -0.75, now, PRIEST, 1 - out * 2.4, 66, 14, 0.4); else say(296, 246, Math.PI + 0.7, now, JOHN, out, 60, 14, 0.4); const x = lerp(196, 236, out), y = lerp(104, 82, out); haze(x, y, 90 * (1 - out) + 1, 70 * (1 - out) + 1, 1 - out); fade(ramp(s, 0, 1) * lerp(1, 0.26, out), () => at(x, y, out * 0.2, () => item(now))); one(300, 250, JOHN, 7.4, 1, now); g.restore(); };
  const crowdOn = (now, n, f) => { for (let m = 0; m < n; m++) f(m, RND[m + 130]); };

  return {
    word({ s, now }) {
      // 天地还没有造：只有黑暗和深水；有一点光，话从它那里流出来；它就在更大的那片光里
      const k = ramp(s, 0.4, 3), w = ramp(s, 2.6, 6.6); deep(now, 1 - w * 0.5); haze(200, 118, 360 * w + 40, 190 * w + 30, 1.1 * w); haze(200, 118, 150 * w + 1, 96 * w + 1, 1.1 * w, HOLY);
      for (const e of [-1, 1]) strands(200, 118, e, now, k, lerp(40, 330, ramp(s, 0.6, 5)), 1.15); light(200, 118, lerp(3, 11, k), HOLY, 1);
      for (let n = 0; n < 10; n++) { const q = (8 + n * 7) * (0.7 + 0.3 * Math.sin(now * 1.4 + n * 1.9)) * k; seg(200 - q, 218 + n * 7.6, 200 + q, 218 + n * 7.6, '255,232,176', 0.7 - n * 0.06, 1.2); }
    },
    made({ s, now }) {
      // 光从中间往外铺，铺到哪里，哪里就有了东西
      deep(now, 0.7); const r = lerp(50, 1100, ramp(s, -0.7, 7) ** 1.2), cx = 200, cy = 92; g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip(); sky(1); K.dawn(0.45); hills(176, L, R, 1); g.fillStyle = '#22343f'; g.fillRect(L, 176, R - L, 500); garden(178, 96, 1, now, (x) => x < 156, 0.95);
      g.save(); g.beginPath(); shape([[L, 178], [150, 178], [168, 206, 118, 232], [90, 256, 120, 320], [L, 320]]); g.closePath(); fill('#24457a'); g.clip(); pool(178, now, '#24457a'); g.restore(); fish(54, 222, 0.62, now); fish(-90, 236, 0.6, now, 0.1); J.slim(96, 246, 0.9, now); for (const [x, y] of [[92, 98], [122, 78], [300, 66], [-60, 80], [470, 70]]) bird(x + Math.sin(now * 0.5 + x) * 6, y, 0.85, now * 5 + x); deer(272, 234, 0.72, 0.6); sheep(338, 246, 0.8, 0); J.ox(520, 240, 0.7, 0.8); K.moon(346, 34, 1); for (const [x, y] of [[196, 236], [216, 242], [180, 250]]) folk(x, y, 1, 4.2); { const q = g.createRadialGradient(cx, cy, r * 0.62, cx, cy, r); q.addColorStop(0, 'rgba(6,10,24,0)'); q.addColorStop(1, 'rgba(6,10,24,1)'); g.fillStyle = q; if (r < 1090) g.fillRect(cx - r, cy - r, r * 2, r * 2); } g.restore();
      glow(cx, cy, 0.42, now, 130); light(cx, cy, 9, HOLY, 1);
    },
    life({ s, now }) {
      // 生命就是人的光：一点一点灰着的人，挨个从中间那道光那里亮起来
      sky(0.7); hills(150, L, R, 0.8); ground(156, '#17203c'); village(330, 166, 0.4, 0.4, now); village(-60, 168, 0.5, 0.4, now, 3); const cx = 200, cy = 176; glow(cx, cy, 0.5, now, 150); light(cx, cy, 10, HOLY, 1);
      for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 60], t = a * TAU, r = 58 + (n < 26 ? 86 : 330) * Math.sqrt(c), x = cx + Math.cos(t) * r * 1.15, y = 214 + Math.sin(t) * Math.min(48, r * 0.42); if (Math.hypot(x - cx, (y - cy) * 1.4) < 34 || y < 168) continue; const k = ramp(s, 0.5 + Math.hypot(x - cx, y - cy) * 0.022, 1.7 + Math.hypot(x - cx, y - cy) * 0.022); if (k < 0.99 && k > 0) light(lerp(cx, x, k), lerp(cy, y, k) - Math.sin(Math.PI * k) * 14, 1.8, HOLY, 1); if (k < 0.96) { ell(x, y, 3.4, 3.4); fill('#4a5270'); ink('130,142,176', 0.9, 0.9); } if (k > 0.5) { haze(x, y, 30 * k, 20 * k, 0.7); light(x, y, 3.2 + d * 1.6, GOLD, (k - 0.5) * 2); } }
    },
    shine({ s, now }) {
      // 黑暗从四面压过来，到了光跟前就过不来了
      const k = ramp(s, 0.2, 3.6), push = Math.sin(now * 0.9) * 5 * k; g.fillStyle = '#0b1226'; g.fillRect(L, -400, R - L, 1100); ground(222, '#141d38'); haze(200, 150, 260, 190, 1.2); glow(200, 146, 0.78, now, 130); gloom(now, 1, lerp(330, 84, k) + push); haze(200, 150, 130, 110, 0.9, HOLY); light(200, 146, 11, HOLY, 1); for (let n = 0; n < 7; n++) { const w = (10 + n * 8) * (0.8 + 0.2 * Math.sin(now * 1.3 + n)); seg(200 - w, 228 + n * 7, 200 + w, 228 + n * 7, '255,232,176', 0.7 - n * 0.08, 1.2); }
    },
    witness({ s, now }) {
      // 约翰站在河边，手指着那光；他不是那光。人们朝光那边转过去
      const k = ramp(s, 1.4, 6.4); sky(0.8); haze(320, 160, 340, 190, 0.6 + 0.6 * k); glow(320, 128, 0.35 + 0.3 * k, now, 150); light(320, 128, 11, HOLY, 1); jordan(now, 170, 226); for (let n = 0; n < 9; n++) { const w = (6 + n * 4) * (0.7 + 0.3 * Math.sin(now * 1.4 + n * 1.9)); seg(320 - w, 176 + n * 5.4, 320 + w, 176 + n * 5.4, '255,232,176', 0.8 - n * 0.06, 1.2); }
      one(86, 214, JOHN, 8, 1, now); wet(86, 218, now, 1.2, JOHN); say(86, 214, -0.34, now, JOHN, 1, 130, 16, 0.32);
      crowdOn(now, 24, (n, [a, c, d]) => { const x0 = 86 + Math.cos(a * TAU) * (34 + c * 60), y0 = 250 + Math.sin(a * TAU) * 14, x1 = 176 + a * 190, y1 = 240 + d * 30, q = ramp(s, 1.4 + c * 2, 4.2 + c * 2), x = lerp(x0, x1, q), y = lerp(y0, y1, q); if (q > 0.02 && q < 1) for (let m = 1; m < 4; m++) { ell(x - m * 7, y + 5, 1.8, 1.1); fill(`rgba(${LAMP},${0.7 - m * 0.18})`); } haze(x, y, 20 * q, 14 * q, 0.8 * q); folk(x, y, 1, 3 + d); }); reeds(16, 246, 1.1, now); reeds(392, 250, 1.1, now); reeds(-90, 246, 1.1, now); reeds(520, 246, 1.1, now);
    },
    unknown({ s, now }) {
      // 他从街上走过去，人们迎面走过，没有一个停下来
      sky(0.9); hills(120, L, R, 0.8); ground(150, '#1a2340'); for (const [x, k, l] of [[-250, 1.05, 0.3], [-110, 1, 0.5], [40, 1.08, 0.5], [186, 1, 0.3], [330, 1.1, 0.5], [480, 1, 0.3], [620, 1.05, 0.5], [760, 1, 0.4]]) house(x, 178, k, now, { stair: 0, lit: l }); g.fillStyle = '#2a2c48'; g.fillRect(L, 190, R - L, 62); seg(L, 190, R, 190, STONE, 0.5, 1); seg(L, 252, R, 252, STONE, 0.5, 1); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 20]; ell(L + a * (R - L), 196 + c * 52, 3 + d * 4, 1.2 + d); ink(STONE, 0.22, 0.8); }
      const t = cl(s / 7), x = lerp(40, 322, t), W = (q) => [q, 222 + Math.sin(q * 0.02) * 5]; prints((q) => W(lerp(20, x, q)), 1, GOLD, 1.1, 0.06); for (let n = 0; n < 20; n++) { const [a, c, d] = RND[n + 90], sp = 16 + c * 16, fx = 430 - n * 40 + 260 - s * sp - a * 14, y = n % 2 ? 203 + d * 8 : 238 + d * 8; for (let m = 1; m < 4; m++) { ell(fx + m * 8, y + 4, 1.9, 1.1); fill(`rgba(${LAMP},${0.6 - m * 0.15})`); } folk(fx, y, 0.95, 3.8 + d); } haze(x, 220, 110, 50, 1); jesus(x, W(x)[1], now, 8);
    },
    doors({ s, now, p }) {
      // 一扇一扇门在他面前关上；后来有一扇开了，门里的人接了他进去
      const c = (n) => 1 - cl(p.shut * 3.4 - n * 1.1), o = p.open; zoom(p.z, 200, 176, 1.32); doors(now, [c(0), Math.max(c(1), o), c(2)]);
      const x = o > 0.01 ? 200 : lerp(52, 330, ramp(s, 0, 6)), y = lerp(244, 206, ramp(o, 0.55, 1)); if (o < 0.01) prints((q) => [lerp(20, x, q), 250], 1, GOLD, 1.1, 0.07); else haze(200, 200, 90 * o, 80 * o, o);
      jesus(x, y, now, 8); if (o > 0.01) for (const [dx, dy, n] of [[-19, 6, 0], [18, 8, 1], [-44, 34, 2], [52, 30, 3], [-30, 58, 4], [26, 54, 5]]) { const k = ramp(s, 2.6 + n * 0.45, 3.8 + n * 0.45), fx = 200 + dx, fy = 200 + dy; light(fx, fy, 4.4, LAMP, o * (1 - k)); light(fx, fy, 4.6, GOLD, o * k); }
    },
    born({ s, now }) {
      // 地上一代代连着的血脉暗下去；光从上面一粒一粒落到人身上
      const k = ramp(s, 0.6, 3); sky(1); haze(200, -20, 420, 200, 0.7 + 0.3 * k); ground(184, '#17203c'); const Q = [[56, 226], [100, 250], [140, 214], [182, 244], [222, 218], [262, 250], [300, 222], [346, 244], [-20, 240], [420, 226], [-90, 220], [500, 246]];
      Q.forEach(([x, y], n) => { const [a, c] = RND[n + 40], q = ramp(s, 1.6 + a * 1.8, 3.8 + a * 1.8); if (n) { const [u, v] = Q[n - 1]; if (Math.abs(u - x) < 90) { g.setLineDash([3, 5]); seg(u, v, x, y, '176,110,110', 0.85 * (1 - k * 0.75), 1.2); g.setLineDash([]); } } for (let m = 0; m < 12; m++) { const t = q - m * 0.035; if (t > 0 && q < 0.995) { ell(x + Math.sin(t * 5 + n) * 12 * (1 - t), lerp(-50, y, t), 2.6 - m * 0.18, 2.6 - m * 0.18); fill(`rgba(${HOLY},${0.9 - m * 0.075})`); } } const w = ramp(q, 0.92, 1); if (w < 1) folk(x, y, 1 - w, 4.2, '150,166,206'); if (w > 0) { haze(x, y, 40 * w, 26 * w, w); light(x, y, 5.2, GOLD, w); } });
      for (let n = 0; n < 40; n++) { const [a, c, d] = RND[n + 200], q = (now * 0.07 + c) % 1; ell(L + a * (R - L), lerp(-90, 190, q), 1.1 + d * 0.6, 1.1 + d * 0.6); fill(`rgba(${HOLY},${0.7 * Math.sin(Math.PI * q)})`); }
    },
    dwell({ s, now }) {
      // 高处那片大光收成小小的一点，坐到人们的火边、饼边
      const k = ramp(s, 0.4, 4.4), w = ramp(s, 4, 7.2); sky(1); hills(150, L, R, 0.8); ground(156, '#17203c'); village(20, 172, 0.52, 0.7, now); house(338, 194, 0.94, now, { stair: 1 }); olive(-70, 226, 1.1, now); olive(480, 220, 1.2, now); mat(196, 252, 66); loaf(180, 244, 10); loaf(206, 246, 9); lamp(228, 238, now, 1, 0.8);
      const x = lerp(200, 196, k), y = lerp(8, 214, k); glow(x, y, lerp(1, 0.16, k), now, 190); haze(x, 214, 190 * w, 90 * w, 1.1 * w); for (const [a, c] of [[104, 230], [126, 250], [146, 216], [268, 222], [282, 246], [250, 212], [160, 266], [240, 266]]) folk(a, c, 1, 4.4); jesus(x, y, now, lerp(16, 8, k), 1, 3);
    },
    ahead({ s, now }) {
      // 走在后面来的那位，已经到前面去了
      day(0.4); far(132, 0.9); ground(138, '#1c2542'); tufts(150, 110, now); olive(66, 178, 0.8, now); olive(372, 248, 1.1, now); const Pp = curve([-20, 262], [140, 262], [230, 220], [330, 140]); road(Pp, 34, 5); const j = 0.5 + 0.03 * s / 7, t = lerp(0.2, 0.84, ramp(s, 0.4, 6.4)), [jx, jy] = Pp(j), [x, y] = Pp(t), off = Math.exp(-(((t - j) / 0.09) ** 2)) * 20; prints(Pp, t, GOLD, 1, 0.04, 0.02); haze(x, y, 60 + 80 * t, 40 + 40 * t, 0.7 + t * 0.5); jesus(x + off * 0.5, y - 5 + off * 0.8, now, lerp(8.6, 7, t)); one(jx, jy - 7, JOHN, 7.2, 1, now); const w = ramp(s, 3.8, 5); say(jx, jy - 7, -0.7, now, JOHN, w, 70, 13, 0.4);
    },
    full({ s, now }) {
      // 一只只碗：装满了，再浇下来，满得流出来
      sky(0.9); ground(190, '#17203c'); const f = ramp(s, 0.4, 3.4), o = ramp(s, 3.8, 6.6); haze(200, 60, 320, 170, 0.8 + 0.4 * o); jesus(200, 70, now, 11, 1, 3);
      [[60, 232], [116, 254], [172, 230], [230, 256], [286, 232], [344, 252], [-20, 252], [420, 236], [-96, 236], [500, 254]].forEach(([x, y], n) => { for (let m = 0; m < 9; m++) { const q = (now * 0.3 + m / 9 + n * 0.13) % 1, a = Math.max(1 - ramp(s, 3.2, 3.8), ramp(s, 3.8, 4.4)); ell(lerp(200, x, q ** 0.8), lerp(82, y - 22, q) - Math.sin(Math.PI * q) * 20, 1.7, 2.1); fill(`rgba(${m % 2 ? HOLY : GOLD},${0.95 * Math.sin(Math.PI * q) * a})`); } if (o > 0) { haze(x, y + 2, 46 * o, 16 * o, 1.2 * o); ell(x, y + 1, 30 * o, 7 * o); fill(`rgba(${GOLD},${0.55 * o})`); } bowl(x, y, 1.25, f); if (o > 0) for (const e of [-1, 0.2, 0.9]) { shape([[x + e * 19, y - 18], [x + e * 24, y - 12, x + e * 22, y - 18 + 19 * o]]); ink(GOLD, o, 2.6); } folk(x + (n % 2 ? 27 : -27), y - 6, 1, 4); });
    },
    law({ s, now }) {
      // 左边：摩西从山上带下来的两块石版；右边：恩典和真理跟着耶稣来了，把整片地照亮
      const k = ramp(s, 2.2, 6.6); sky(0.9); hills(166, L, R, 0.7); shape([[-120, 200], [-10, 150, 40, 62], [66, 40, 92, 58], [150, 130, 230, 200]]); g.closePath(); fill('#2a3050'); ink(STONE, 0.9, 1.3); for (let n = 0; n < 7; n++) shape([[20 + n * 16, 100 + (n % 3) * 18], [14 + n * 17, 130 + (n % 3) * 14, 4 + n * 20, 166 + (n % 2) * 12]]), ink(STONE, 0.28, 0.9); ground(198, '#1a2340'); haze(330, 190, 380 * k, 150 * k, 1.3 * k);
      for (const [x, y, r] of [[40, 236, -0.16], [122, 244, 0.13]]) at(x, y, r, () => { haze(0, -24, 50, 44, 0.5); quad([[-20, 2], [-25, -20], [-22, -45], [-9, -51], [8, -47], [21, -50], [24, -24], [20, -6], [22, 3], [3, 7]], '#8d8576', '240,228,200', 1, 1.8); path([[-22, -45], [-15, -36], [-19, -26]]); ink('60,54,54', 0.8, 1); path([[22, 3], [13, -4], [16, -11]]); ink('60,54,54', 0.8, 1); for (let n = 0; n < 5; n++) for (let m = 0; m < 6; m++) { const [a, c, d] = RND[n * 6 + m + 30], u = -14 + m * 5.8 + a * 1.6, v = -40 + n * 9 + c * 1.6; seg(u, v, u + (d - 0.5) * 6, v + 4.6, '44,38,42', 1, 1.5); if (a > 0.5) seg(u - 1, v + 1, u + 3, v + 1.6, '44,38,42', 1, 1.2); } });
      one(82, 180, MOSES, 6.6, 1, now); seg(94, 152, 91, 204, WOOD, 1, 2.6); const x = lerp(470, 286, k); prints((q) => [lerp(480, x, q), 242], 1, GOLD, 1.1, 0.09); jesus(x, 236, now, 10, 1, 3); for (const [a, c, d] of RND.slice(3, 21)) { const fx = 190 + a * 200, fy = 208 + c * 56; if (Math.abs(fx - x) < 24) continue; haze(fx, fy, 24 * k, 15 * k, k); folk(fx, fy, 1, 3 + d, k > 0.7 ? '255,240,204' : LAMP); }
    },
    bosom({ s, now }) {
      // 没有人见过上帝：上面只有遮住的光；从那光里出来的一位，把它带到人跟前
      const k = ramp(s, 1.6, 6.4), y = lerp(40, 206, k); sky(0.9); haze(200, 6, 380, 170, 1.1); haze(200, 6, 170, 80, 1, HOLY); g.save(); g.translate(0, 34); clouds(1, 0); g.restore(); ground(196, '#17203c'); village(60, 206, 0.44, 0.6, now); village(352, 208, 0.5, 0.6, now, 2);
      for (let n = 0; n < 30; n++) { const t = n / 30; if (t < k) { ell(200 + Math.sin(t * 7) * 7, lerp(46, y, t / Math.max(0.03, k)), 1.8, 2.2); fill(`rgba(${HOLY},${0.35 + 0.4 * t})`); } } haze(200, y, 200 * k + 40, 80 * k + 30, 1.2); jesus(200, y, now, 9, 1, 3); crowdOn(now, 26, (n, [a, c, d]) => { const x = 30 + a * 340, fy = 232 + c * 36; haze(x, fy, 22 * k, 14 * k, k); folk(x, fy, 1, 3 + d); });
    },
    sent({ s, now }) {
      // 祭司和利未人从耶路撒冷出来，下到约旦河边找约翰
      day(0.55); far(118, 0.9); jerusalem(112, 124, 0.52, now, { lit: 0.8 }); ground(124, '#1f2743'); tufts(150, 60, now, 40); const Q = curve([112, 126], [40, 176], [210, 160], [268, 216]); road(Q, 6, 22); shape([[268, 124], [330, 160, 306, 200], [286, 240, 330, 320], [R, 320], [R, 124]]); g.closePath(); fill('#1f4474'); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 15; n++) seg(330 + (n % 4) * 26, 134 + n * 10, 372 + (n % 3) * 40, 134 + n * 10, LAMP, 0.4, 0.8); for (const [x, y] of [[312, 176], [298, 246], [322, 268]]) reeds(x, y, 0.9, now); one(98, 118, PHAR, 3.6, 1, now); one(124, 117, PHAR, 3.6, 1, now);
      const t = 0.12 + 0.84 * ramp(s, 0.2, 6.4); [[0, PRIEST], [0.07, PRIEST], [0.15, LAMP], [0.22, LAMP], [0.29, LAMP]].forEach(([d, c], n) => { const q = Math.max(0.02, t - d), [x, y] = Q(q); prints(Q, q, c, 0.6 + q * 0.5, 0.06, Math.max(0, q - 0.06)); one(x, y - 6 + (n % 2) * 5, c, lerp(2.6, 5.4, q), 1, now); }); one(318, 214, JOHN, 7.6, 1, now); wet(318, 218, now, 1.2, JOHN);
    },
    guess1({ s, now }) { guess(0, s, now, () => J.circlet(0, 26, 3.6)); },
    guess2({ s, now }) { // 以利亚：古书里说他坐着火的车升上去
      guess(1, s, now, (w) => { g.scale(1.15, 1.15); J.fire(-14, 26, 34, 44, w, 0.7); quad([[-40, 12], [-38, 6], [14, 4], [16, 11]], '#5a3a2a', '255,214,130', 1, 1.8); shape([[-22, 5], [-20, -16, 0, -24], [18, -28, 20, -10], [20, 0, 15, 5]]); g.closePath(); fill('#6a4230'); ink('255,214,130', 1, 2); shape([[-14, 2], [-10, -10, 4, -15], [12, -18, 13, -4]]); ink('255,214,130', 0.7, 1.1); seg(14, 8, 46, 0, '255,214,130', 1, 2.4); K.spokes(-14, 12, 17, w * 0.6, '255,214,130', 1); K.horse(62, 28, 0.66, 1.2, 1, ['#7a3a28', '255,206,130', '122,58,40']); });
    },
    guess3({ s, now }) { guess(2, s, now, () => scroll(0, 0, 96, 46, 1, 1, 3)); },
    voice({ s, now }) {
      // 荒野里的一个声音；声音过去，弯的路直了
      const k = ramp(s, 1.6, 6.6), H = 138, W = (t) => lerp(38, 3, t ** 0.62), Q = (t) => [262 + Math.sin(t * 9.5) * lerp(62, 0, k) * (1 - t * 0.55), lerp(300, H, t ** 0.72)]; sky(0.9); haze(262, H, 220 * k, 90 * k, 1.1 * k); wild(H, '#1b2546'); const A = [], B = []; for (let t = 0; t <= 1.001; t += 0.02) { const [x, y] = Q(t); A.push([x - W(t), y]); B.push([x + W(t), y]); } path([...A, ...[...B].reverse()]); g.closePath(); fill(`rgb(${Math.round(lerp(66, 132, k))},${Math.round(lerp(60, 108, k))},${Math.round(lerp(78, 74, k))})`); path(A); ink(GOLD, 0.6 + 0.4 * k, 1.4); path(B); ink(GOLD, 0.6 + 0.4 * k, 1.4);
      for (let n = 0; n < 18; n++) { const [a, c] = RND[n + 90], t = 0.05 + (n / 18) * 0.75, [x, y] = Q(t), e = n % 2 ? 1 : -1, w = W(t); stone(x + lerp((a - 0.5) * 1.5 * w, e * (w * 1.4 + 8 + c * 9 * (1 - t)), k), y + 2, lerp(1, 0.35, t), n); } quad([[24, 236], [34, 214], [66, 208], [98, 216], [110, 238], [70, 246]], '#343c58', STONE, 0.9, 1.2); one(68, 200, JOHN, 8, 1, now); strands(76, 198, 1, now, 1, lerp(60, 330, ramp(s, 0.2, 4)), 0.8, JOHN); strands(60, 198, -1, now, 0.6, 200, 0.7, JOHN);
    },
    among({ s, now }) {
      // 一群人站在水边，其中有一位；谁也没发觉
      const k = ramp(s, 1.6, 5); bank(now, 0.35); haze(196, 214, 110 * k, 60 * k, k); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 30], x = 60 + ((n % 9) / 8) * 270 + (a - 0.5) * 46, y = 194 + Math.floor(n / 9) * 17 + (c - 0.5) * 22; if (Math.hypot(x - 196, y - 214) < 15) continue; if (y < 232) wet(x, y, now, 0.7, LAMP, 0.5); folk(x, y, 1, 3.6 + d * 0.8); } light(196, 214, lerp(4.2, 6.8, k), LAMP, 1 - k); light(196, 214, lerp(4.2, 7, k), GOLD, k); rings(196, 214, k, GOLD, 2, 13, now); one(360, 206, JOHN, 7.6, 1, now); wet(360, 210, now, 1.2, JOHN); say(360, 206, Math.PI - 0.05, now, JOHN, 1, 90, 14, 0.32);
    },
    sandal({ s, now }) {
      const k = ramp(s, 0.4, 3.4); day(0.35); far(140); ground(146, '#2a2a40'); haze(238, 150, 240, 130, 0.7 + 0.3 * k); sandal(232, 226, 1.55, 0.12); jesus(238, 88, now, 10, 1, 3); const x = lerp(52, 92, k), y = lerp(196, 240, k); prints((q) => [lerp(30, x, q), lerp(206, y + 6, q)], 1, JOHN, 1, 0.12); ell(x, y + 7, 18, 4); fill('rgba(8,12,26,0.7)'); one(x, y, JOHN, lerp(8, 6, k), 1, now);
    },
    lamb({ s, now }) {
      // 他走过来，压在众人身上的黑影，一团一团被他带走
      const t = ramp(s, 0, 5.4), x = lerp(-10, 196, t); bank(now, 0.4); haze(x, 226, 150, 80, 0.9); lamb(x - 2, 262, 1.25, now); jesus(x + 6, 196, now, 8.6, 1, 2); one(352, 216, JOHN, 7.6, 1, now); wet(352, 220, now, 1.2, JOHN); say(352, 216, Math.PI, now, JOHN, 1, 80, 14, 0.36);
      for (let n = 0; n < 9; n++) { const fx = [30, 70, 104, 142, 252, 284, 312, 60, 270][n], fy = [204, 218, 200, 214, 206, 222, 202, 250, 254][n], k = ramp(s, 2.2 + n * 0.32, 4.4 + n * 0.32), q = k ** 1.3; folk(fx, fy, lerp(0.75, 1, k), lerp(3.4, 4.6, k)); if (k < 1) J.shade(lerp(fx, x + 4, q), lerp(fy - 12, 238, q) - Math.sin(Math.PI * q) * 40, 0.46 * (1 - q * 0.7), now + n, 1 - q ** 3); }
    },
    river({ s, now, p }) {
      const o = p.dove; zoom(p.stay, 200, 172, 1.5); day(0.35); haze(200, 0, 330 * o + 1, 170 * o + 1, o); clouds(0.9, o * 150); jordan(now, 178, 262); const t = p.in, x = lerp(340, 200, t), y = lerp(180, 214, t); if (o < 0.5) for (let n = 0; n < 5; n++) { const q = (now * 0.12 + n / 5) % 1; ell(x, y + 6, 18 + q * 230, 5 + q * 40); ink(GOLD, 0.8 * (1 - q) * t * (1 - o * 2), 1.5); }
      for (let n = 0; n < 24; n++) { const [a, c, d] = RND[n + 230], fx = n % 2 ? 10 + a * 128 : 268 + a * 124, fy = 198 + c * 56, w = cl(t * 2.4 - Math.abs(fx - 200) / 130) * ramp(s, 1.4, 4); wet(fx, fy, now, 0.8, LAMP, 0.7); haze(fx, fy, 24 * w, 15 * w, w * (1 - o)); folk(fx, fy, 1, 3 + d * 0.8); }
      one(146, 206, JOHN, 7.2, 1, now); wet(146, 210, now, 1.1, JOHN); wet(x, y + 2, now, 1.6, GOLD, t); jesus(x, y, now, 8.6, 1, 3); if (o > 0.02) { const q = p.stay ? 1 : ramp(s, 0.4, 5.4); for (let n = 0; n < 9; n++) { const u = n / 9; if (u < q) { ell(lerp(250, 200, u) + Math.sin(u * 8) * 20 * (1 - u), lerp(-40, 150, u), 1.8, 1.8); fill(`rgba(${HOLY},0.5)`); } } dove(lerp(250, 200, q) + Math.sin(q * 8) * 20 * (1 - q), lerp(-40, lerp(158, 172, p.stay), q), lerp(0.6, 0.92, q), now * lerp(1, 0.35, p.stay), 0.86); if (p.stay > 0.02) { haze(200, 190, 150, 90, 1.1 * p.stay, HOLY); say(146, 206, -0.2, now, JOHN, p.stay, 30, 12, 0.5); } } g.restore();
    },
    pass({ s, now }) {
      day(0.45); far(128, 0.9); ground(134, '#1f2844'); tufts(146, 110, now); village(330, 146, 0.42, 0.6, now); const Q = curve([-20, 250], [120, 196], [240, 250], [430, 176]); road(Q, 28, 14); olive(56, 176, 1, now); olive(300, 262, 1, now); const t = lerp(0.18, 0.74, ramp(s, 0, 6.6)), [x, y] = Q(t); prints(Q, t, GOLD, 1, 0.045, 0.02); jesus(x, y - 6, now, 8); fade(0.75, () => lamb(x - 27, y + 8, 0.62, now)); one(150, 168, JOHN, 7.6, 1, now); one(122, 178, LAMP, 5, 1, now); one(176, 180, LAMP, 5, 1, now); say(150, 168, Math.atan2(y - 174, x - 150), now, JOHN, ramp(s, 1, 2), 56, 14, 0.42);
    },
    follow({ s, now, p }) {
      const u = p.turn; zoom(u, 236, 196, 1.45); day(0.5); far(128, 0.9); ground(134, '#22294a'); tufts(146, 110, now); const Q = curve([30, 172], [90, 250], [280, 226], [440, 226]); road(Q, 12, 24); olive(336, 176, 1, now); olive(96, 262, 1.1, now); one(38, 164, JOHN, 7, lerp(1, 0.6, u), now); const t = 0.06 + 0.42 * p.go, tj = lerp(lerp(0.3, 0.76, p.go), 0.66, u); prints(Q, tj, GOLD, 1, 0.045, 0.24); for (const [d, e] of [[0, -8], [0.09, 0]]) { const [x, y] = Q(Math.max(0, t - d)); prints(Q, Math.max(0, t - d), LAMP, 0.9, 0.05, 0); one(x, y + e, LAMP, 5.4, 1, now); }
      const [x, y] = Q(tj); haze(x, y, 70, 44, 0.9); jesus(x, y - 5, now, 8.4); if (u > 0.02) say(x, y - 5, Math.PI + 0.1, now, GOLD, u, 32, 15, 0.42);
    },
    stay({ s, now }) {
      // 下午四点：太阳偏西，影子拉长，三点光进了同一间屋
      const k = ramp(s, 0.2, 5), w = ramp(s, 4.4, 6.8); day(lerp(0.75, 0.95, k)); J.sun(lerp(72, 62, k), lerp(76, 104, k), 13, now); far(148, 0.9); ground(154, '#2a2a44'); tufts(166, 100, now, 40); shape([[284, 226], [350, 240, 460, 236], [470, 228], [350, 222, 284, 214]]); g.closePath(); fill('rgba(8,10,24,0.55)'); house(262, 228, 1.7, now, { stair: 1, lit: 0.35 + 0.65 * w }); const Q = curve([30, 262], [110, 268], [180, 262], [262, 236]); road(Q, 24, 22); [[0, GOLD, 8], [0.14, LAMP, 5.6], [0.25, LAMP, 5.6]].forEach(([d, c, r], n) => { const t = cl(0.3 + 0.86 * k - d - (n ? 0 : 0.0)), [x, y] = Q(t); prints(Q, t, c, 1, 0.07, 0); const ex = [0, -9, 9][n] * ramp(t, 0.9, 1); shape([[x, y + 2], [x + 20, y + 7, x + 46, y + 7], [x + 20, y + 3, x, y + 2]]); fill(`rgba(8,10,24,${0.6 * (1 - ramp(t, 0.8, 1))})`); if (n) one(x + ex, y - 8 - ramp(t, 0.9, 1) * (n === 1 ? 2 : 0), c, r, 1, now); else jesus(x, y - 8 - ramp(t, 0.9, 1) * 16, now, r * lerp(1, 0.85, k), 1, 1); });
    },
    simon({ s, now }) {
      // 安得烈跑去湖边，找到正在船边的哥哥西门
      const k = ramp(s, 0.2, 4.2), w = ramp(s, 4, 5); day(0.6); lake(108, 172, now); g.fillStyle = '#2a2a44'; g.fillRect(L, 172, R - L, 500); seg(L, 172, R, 172, STONE, 0.8, 1.3); boat(292, 178, 1, now, { dry: 1 }); net(286, 232, 1.1); boat(60, 142, 0.5, now); village(-60, 116, 0.4, 0.6, now); one(262, 208, JOHN, 7, 1, now); const Q = curve([-20, 252], [80, 262], [150, 232], [226, 214]), [x, y] = Q(k); prints(Q, k, LAMP, 1.1, 0.055, 0); for (let n = 0; n < 4; n++) seg(x - 12 - n * 4, y - 8 + n * 4, x - 26 - n * 4, y - 7 + n * 4, LAMP, 0.7 * (1 - w), 1.2); one(x, y - 5, LAMP, 5.8, 1, now); say(x, y - 5, -0.05, now, LAMP, w, 26, 10, 0.5); haze(262, 208, 60 * w, 40 * w, w); rings(262, 208, w, JOHN, 2, 13, now);
    },
    rock({ s, now }) {
      // 西门站在一块大石头上：矶法
      const k = ramp(s, 1, 4.4); day(0.45); far(140, 0.9); ground(146, '#22294a'); tufts(160, 100, now, 40); haze(248, 190, 150 * k, 90 * k, k); const c = `rgb(${Math.round(lerp(58, 122, k))},${Math.round(lerp(66, 104, k))},${Math.round(lerp(92, 88, k))})`; shape([[166, 266], [158, 236, 184, 220], [194, 200, 222, 198], [240, 184, 272, 192], [306, 192, 318, 216], [344, 230, 336, 266]]); g.closePath(); fill(c); ink(STONE, 1, 1.8); for (const q of [[[190, 222], [204, 236, 196, 254]], [[272, 193], [262, 206, 276, 220], [288, 232, 280, 250]], [[318, 218], [306, 232, 312, 246]], [[226, 214], [238, 220, 236, 232]]]) { shape(q); ink(STONE, 0.5, 1.1); } for (const [q, v] of [[172, 266], [330, 268], [350, 270]]) stone(q, v, 1.1, q % 7); one(lerp(180, 248, k), lerp(240, 180, k) - Math.sin(Math.PI * k) * 12, JOHN, 8, 1, now); jesus(92, 214, now, 9, 1, 2); say(92, 214, -0.2, now, GOLD, 1, 66, 16, 0.4); one(56, 244, LAMP, 5.6, 1, now);
    },
    philip({ s, now }) {
      // 往北，湖边的加利利；路上找到腓力，他就跟上来
      const k = ramp(s, 0.2, 6.6); day(0.6); lake(96, 132, now); ground(132, '#22304a'); village(330, 138, 0.46, 0.8, now, 2); tufts(146, 110, now); olive(40, 182, 1, now); olive(368, 250, 1.1, now); const Q = curve([60, 300], [120, 214], [280, 230], [312, 136]); road(Q, 34, 6); boat(120, 122, 0.4, now); const t = lerp(0.12, 0.8, k), [x, y] = Q(t), f = Math.max(0.42, t - 0.12), [fx, fy] = Q(f), wait = 1 - ramp(t, 0.42, 0.56); prints(Q, t, GOLD, 1, 0.045, 0); one(fx + 22 * wait, fy - 5 + 6 * wait, LAMP, 5.4, 1, now); jesus(x, y - 6, now, lerp(9, 6.4, t)); if (wait > 0.3) say(x, y - 6, Math.atan2(fy - y, fx + 22 - x), now, GOLD, wait, 24, 14, 0.45);
    },
    scrolls({ s, now }) {
      // 摩西写的、先知写的：字里的光都飘到同一个人身上
      const k = ramp(s, 1.2, 5.6); g.fillStyle = '#141c36'; g.fillRect(L, -400, R - L, 1100); haze(200, 100, 230 * k + 40, 130 * k + 30, 1); g.fillStyle = '#33282a'; g.fillRect(L, 206, R - L, 400); seg(L, 206, R, 206, WOOD, 1, 2.2); for (let n = 1; n < 6; n++) seg(L, 206 + n * 13, R, 206 + n * 13, WOOD, 0.22, 0.8); scroll(100, 214, 128, 62, 1, 1, 3); scroll(302, 220, 128, 62, 1, 1, 3); J.rolled(-40, 226, 1.2); J.rolled(446, 222, 1.2); lamp(204, 250, now, 1, 1.1);
      for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 11], left = n % 2, x0 = (left ? 100 : 302) + (a - 0.5) * 112, y0 = 192 + c * 48, q = ((now * 0.16 + d) % 1) * k; ell(lerp(x0, 200, q ** 1.4), lerp(y0, 100, q), 1.9, 1.9); fill(`rgba(${left ? MOSES : HOLY},${0.95 * Math.sin(Math.PI * cl(q * 0.9 + 0.08))})`); } jesus(200, 96, now, lerp(3, 11, k), ramp(s, 1, 2.6), 3);
    },
    naz({ s, now }) {
      // 山窝里一个不起眼的小村子
      sky(0.9); for (const [y, a, m] of [[150, 0.8, 0], [186, 0.95, 90]]) { hills(y, L - 200 + m, R + 200 + m, a); g.fillStyle = '#141e3a'; g.fillRect(L, y - 0.5, R - L, 60); } ground(200, '#182140', 0.4); const k = ramp(s, 1.4, 5.4); haze(214, 186, 90 * k, 46 * k, 1.1 * k); village(214, 206, 0.36, 0.22, now); light(214, 196, 4.2 * k, GOLD, k); tufts(214, 60, now, 60, '150,150,150'); one(70, 236, NATH, 6.6, 1, now); one(104, 246, LAMP, 5.4, 1, now); say(70, 236, -0.35, now, NATH, 1 - k * 0.6, 60, 13, 0.36);
    },
    meet({ s, now }) {
      // 腓力领着拿但业走过来；他的光干干净净，没有一点影子
      const k = ramp(s, 0.2, 4), w = ramp(s, 3.6, 6.6); day(0.55); far(130, 0.9); ground(136, '#22304a'); tufts(150, 110, now); figTree(338, 204, 0.86, now); const Q = curve([340, 218], [270, 262], [220, 226], [166, 222]); road((t) => curve([420, 214], [280, 262], [180, 226], [-20, 236])(t), 22, 28); const [x, y] = Q(k), [px, py] = Q(Math.max(0, k - 0.24)); prints(Q, k, NATH, 1, 0.06, 0); one(px + 6, py + 12, LAMP, 5.4, 1, now); haze(x, y - 6, 90 * w + 14, 64 * w + 10, 1.2 * w, '232,255,222'); one(x, y - 6, w > 0.6 ? '226,250,214' : NATH, lerp(6.4, 9, w), 1, now); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + 0.1, r = 15 + (n % 3) * 4; seg(x + Math.cos(t) * 13, y - 6 + Math.sin(t) * 13, x + Math.cos(t) * r * 1.3, y - 6 + Math.sin(t) * r * 1.3, '232,255,222', 0.8 * w, 1.1); } jesus(76, 222, now, 9); say(76, 222, -0.05, now, GOLD, 1, 40, 16, 0.42);
    },
    fig({ s, now }) {
      // 早先，他一个人坐在无花果树下；远处山上的那点光，已经照到了树底下
      const k = ramp(s, 1, 5.6); sky(0.8); K.dawn(0.25); far(152, 0.9); ground(158, '#1c2844'); tufts(172, 96, now, 60); figTree(258, 240, 1.66, now, 0.85 * k); haze(250, 232, 130 * k, 40 * k, 1.1 * k); one(214, 232, NATH, 7.4, 1, now); rings(214, 232, k, NATH, 2, 13, now); haze(30, 142, 90 + 110 * k, 50 + 40 * k, 1); jesus(30, 140, now, 6.4, 1, 2); for (let n = 0; n < 22; n++) { const [a, c] = RND[n + 77], q = (now * 0.13 + a) % 1; if (q < k) { ell(lerp(40, 216, q), lerp(142, 226, q ** 1.3) + (c - 0.5) * 26 * Math.sin(Math.PI * q), 1.5, 1.5); fill(`rgba(${HOLY},${0.9 * Math.sin(Math.PI * q)})`); } }
    },
    king({ s, now }) {
      const k = ramp(s, 0.4, 3.6); day(0.5); far(140, 0.9); ground(146, '#22304a'); tufts(160, 100, now, 50); olive(20, 196, 1, now); olive(392, 200, 1.1, now); haze(244, 176, 200 * k + 60, 120 * k + 40, 1); jesus(244, 186, now, 12, 1, 3); fade(k, () => crown(244, lerp(120, 186 - 12 * 1.2, k), 12 / 8.5)); const x = 142, y = lerp(200, 238, k); ell(x, 250, 20, 4); fill('rgba(8,12,26,0.6)'); one(x, y, NATH, 7.6, 1, now); say(x, y, -0.5, now, NATH, 1, 56, 14, 0.4); one(88, 244, LAMP, 5.6, 1, now);
    },
    ladder({ s, now }) {
      // 天开了，一点一点的光在他上面上去、下来
      const k = ramp(s, 0.2, 5); sky(1); haze(200, -30, 430 * k, 230 * k, 1.3 * k); haze(200, -20, 200 * k, 110 * k, 1.2 * k, HOLY); clouds(1, k * 175); hills(196, L, R, 0.8); ground(202, '#1a2340'); haze(200, 226, 220 * k + 40, 60 * k + 20, 1.1);
      for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 140], up = n % 2, q = (now * 0.06 + n / 26 + c * 0.03) % 1, t = up ? 1 - q : q, e = (up ? -1 : 1), w = lerp(104, 22, t), x = 200 + e * w * (0.4 + a * 0.6) + Math.sin(t * 9 + n) * 5, y = lerp(-70, 200, t), al = k * Math.sin(Math.PI * q) ** 0.6; for (let m = 1; m < 6; m++) { ell(x + e * m * 0.8 * (up ? 1 : -1), y + (up ? m * 5 : -m * 5), 2.2 - m * 0.3, 2.6 - m * 0.3); fill(`rgba(${up ? GOLD : HOLY},${al * (0.6 - m * 0.1)})`); } haze(x, y, 18, 18, al, HOLY); light(x, y, 3.6 + d * 1.6, HOLY, al); }
      jesus(200, 224, now, 10, 1, 3); for (const [x, c] of [[86, LAMP], [118, LAMP], [146, JOHN], [262, NATH], [294, LAMP]]) one(x, 250 + (x % 3) * 4, c, 5.6, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
