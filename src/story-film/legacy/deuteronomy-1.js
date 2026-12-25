// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《申命记》第 1 章故事版的画面：摩西在约旦河东对新一代讲话，讲到的往事整屏切过去演：立头领、大旷野、探子与葡萄、不肯上去、自己上山被赶下来。
//
// ── 全书的光（第 1–34 章一致，都从这里 import）──
// 摩西 = 金加一根素木杖（M.moses(x, y, k)）；以色列众人 = 蓝白 LAMP（M.mass / M.people / M.folk）；长老、头领、审判官 = 稍大的蓝白加一圈（M.elder）。
// 约书亚 JOSHUA 天蓝；迦勒 CALEB 浅橙；亚伦 AARON 橙。外族、敌人 = 暗红 FOE（M.J.foe），他们的王 = 大一点的暗红加一道环（M.J.chief），王的金额带单独放在地上（M.circlet）。
// 耶和华没有样子：西奈山上的云、火、光，或从上面来的光（M.J.above(x, a, now)）。死 = 光灭了只剩一圈（M.gone）。
//
// ── moab(K)：全书公用的布景 ──  从本文件 import { moab, FOE, JOSHUA, CALEB }；const M = moab(K);
//   M 里已经合好了 joshua-1 的 joshuaProps（也单独放在 M.J：river jordan city ridge highland knoll olive datePalm tell sheep goat ox house tufts above haze crowd……）
//   和 exodus-33 的 meetProps（也单独放在 M.X：sinai trail pillar camp longTent earth desert rock shrub fire bowl flake slab calf plinth shards words say prints……）；同名的用 X 的那一个。
//   讲话的地方：
//     M.plains(now, { k, jer, tents })   摩押平原上的营地：站在东岸朝西看，远处是迦南的山，中间是耶利哥和约旦河，近处是帐篷；k 天亮几成。地从 y 160 起，中间留空
//     M.teach(now, { x, y, n, a })       摩西对着面前的百姓讲话，声音往下散；配 M.plains 用
//   回忆（整屏切过去演，不套框）：
//     M.recall(s, now)                   放在一幕的最后：开头一秒多有一层金色的薄光散开，表示「想起从前」；停住时已经没有了
//   地方：
//     M.chart(now)                       从高处看整片地：左边大海，上面黎巴嫩，右上幼发拉底河，中间约旦河和死海，下面旷野；返回各处的坐标
//     M.wild(y, now, { c, n })           大旷野：几层光秃的山、石头和干草丛
//     M.kadesh(now, { k, y })            加低斯的绿洲：棕榈、一汪泉水、帐篷；右边是往北去的山地
//     M.good(now, { gy, k })             那片好地：有梯田的青山、橄榄树、葡萄架、麦子；k 亮了几成
//   零件：M.cluster(x, y, k) 一大串葡萄；M.trellis(x, y, k, now) 葡萄架；M.wheat(x, y, w, now) 一片麦子；M.fig / M.pome 无花果、石榴；M.circlet(x, y, k) 金额带；M.hamlet(x, y, k, 灯色, lit) 小村子；M.marks(P, n) 一排石头堆的界石；M.town(x, y, k, now, out) 迦南人的城，out 灯灭了几成；M.roll(x, y, w, h) 捆好的帐篷卷；
//         M.mass(x, y, rx, ry, n, { r, c, seed, now, a, go }) 一群散开的人；M.queue(P, n, now, { r, a }) 沿着路走的一队人；M.strew(n, seed, gap) 彼此隔开的一批位置
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, MUD, REED, SAND, STRAW } from './exodus-1.js';
import { JOSHUA } from './exodus-17.js';
import { CALEB, FOE, TRIBE, WOOD, joshuaProps } from './joshua-1.js';
import { meetProps } from './exodus-33.js';

export { AARON, CALEB, CORE, FIRE, FOE, JOSHUA, MUD, REED, SAND, STRAW, TRIBE, WOOD };
const RND = (() => { const r = seeded(5101); return Array.from({ length: 1600 }, () => r()); })();
const LEAF = '150,206,160';

export function moab(K) {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const J = joshuaProps(K), X = meetProps(K), { shape, quad, fade, glow, earth, longTent, moses, rock, shrub, one, say, camp } = X, { haze } = J;

  const mass = (x, y, rx, ry, n, { r = 3.8, c = LAMP, seed = 0, now = 0, a = 1, go = 0, f } = {}) => { for (let m = 0; m < n; m++) { const t = RND[(m + seed) % 1600] * TAU, d = Math.sqrt(RND[(m + seed + 400) % 1600]), px = x + Math.cos(t) * rx * d, py = y + Math.sin(t) * ry * d - Math.abs(Math.sin(now * 5 + m)) * 1.6 * go, q = r * (0.8 + RND[(m + seed + 800) % 1600] * 0.4); f ? f(px, py, m, q) : light(px, py, q, c, a); } };
  const queue = (P, n, now, { r = 3.6, a = 1, c = LAMP, t0 = 0, t1 = 1, wide = 9 } = {}) => { for (let m = 0; m < n; m++) { const t = lerp(t0, t1, (m + RND[m + 900] * 0.8) / n), [x, y] = P(t); light(x, y + (RND[m + 940] - 0.5) * wide - Math.abs(Math.sin(now * 3.4 + m)) * 1.3, r * (0.8 + RND[m + 980] * 0.4), c, a); } };
  const strew = (n, seed = 1, gap = 0.2) => { const r = seeded(seed * 97 + 13), out = []; for (let m = 0; m < 6000 && out.length < n; m++) { const p = [r(), r()]; if (out.every((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) > gap)) out.push(p); } return out; };

  // ── 摩押平原 ──
  const SPOTS = [[-388, 186], [-300, 182], [-212, 187], [-128, 183], [-46, 187], [36, 184], [356, 185], [440, 188], [524, 183], [610, 187], [700, 184], [790, 187], [-340, 216], [-240, 220], [-140, 216], [536, 218], [636, 216], [736, 220]];
  const plains = (now, { k = 0.2, jer = 1, tents = 1, lit = 0.7 } = {}) => {
    J.day(k); J.ridge(124, 72, { seed: 1.2 }); J.ground(122, '#2c3541', 0.5); if (jer) { for (const [x, y, q] of [[250, 137, 0.2], [322, 138, 0.22], [338, 140, 0.18]]) J.datePalm(x, y, q, now); J.city(288, 138, 0.24, now, { lit: 0.8 }); }
    X.nile(141, 159, now); for (let n = 0; n < 84; n++) J.rush(L + ((n + RND[n]) / 84) * (R - L), n % 2 ? 142 : 161, n % 2 ? 7 : 10, now, n); earth(160, '#332c3a', SAND, 0.5); if (tents) for (const [x, y] of SPOTS) longTent(x, y, y > 200 ? 0.76 : 0.62, lit);
  };
  const teach = (now, { x = 200, y = 196, n = 96, a = 1 } = {}) => { glow(x, y, 90, 0.35 * a, GOLD); moses(x, y - 2, 1.7); X.people(224, 264, n, 1, 3.9); say(x, y, Math.PI / 2, now, GOLD, a, 46, 16, 0.9); };
  const recall = (s, now) => { const a = 1 - ramp(s, 0.2, 1.7); if (a <= 0.01) return; haze(200, 150, 520, 260, 0.55 * a); for (let n = 0; n < 60; n++) { const t = (now * 0.12 + RND[n]) % 1; ell(L + RND[n + 60] * (R - L), 270 - t * 260, 1.6, 1.6); fill(`rgba(${GOLD},${0.8 * a * Math.sin(Math.PI * t)})`); } };

  // ── 那片地 ──
  const chart = (now) => {
    g.fillStyle = '#2d3f3b'; g.fillRect(L, -400, R - L, 1100); const C = (y) => 96 - (y - 60) * 0.16 + Math.sin(y * 0.05) * 7;
    { const q = g.createLinearGradient(0, 196, 0, 262); q.addColorStop(0, 'rgba(120,88,64,0)'); q.addColorStop(1, 'rgba(120,88,64,0.95)'); g.fillStyle = q; g.fillRect(L, 196, R - L, 500); } { const q = g.createLinearGradient(270, 0, 400, 0); q.addColorStop(0, 'rgba(112,84,64,0)'); q.addColorStop(1, 'rgba(112,84,64,0.85)'); g.fillStyle = q; g.fillRect(270, -400, R, 1100); }
    for (let n = 0; n < 70; n++) { const x = L + RND[n] * (R - L), y = 232 + RND[n + 70] * 66; shape([[x, y], [x + 8, y - 5, x + 18, y]]); ink('236,196,146', 0.45, 1); }
    { const P = []; for (let y = -400; y <= 340; y += 8) P.push([C(y), y]); path([...P, [L, 340], [L, -400]]); g.closePath(); fill('#1c4474'); path(P); ink('255,236,200', 0.95, 1.8); for (let n = 0; n < 60; n++) { const y = -90 + RND[n + 130] * 380, x = C(y) - 14 - RND[n + 190] ** 1.5 * 460, w = 8 + RND[n + 250] * 9; shape([[x - w, y], [x - w / 2, y - 3 - Math.sin(now + n), x, y], [x + w / 2, y + 3, x + w, y]]); ink(LAMP, 0.45, 1); } }
    for (const [x, y, w, h] of [[142, 62, 32, 42], [182, 54, 38, 50], [226, 60, 34, 42], [160, 84, 30, 32]]) { shape([[x - w, y], [x - w * 0.4, y - h * 0.5, x - 4, y - h], [x + w * 0.3, y - h * 0.6, x + w, y]]); g.closePath(); fill('#3a4a5c'); ink(PALE, 0.9, 1.2); path([[x - w * 0.26, y - h * 0.66], [x - 4, y - h], [x + w * 0.24, y - h * 0.68], [x + 4, y - h * 0.6], [x - 5, y - h * 0.7]]); g.closePath(); fill('rgba(236,242,255,0.95)'); }
    { const A = [[240, -60]]; for (let q = 0; q <= 1.001; q += 0.04) A.push([lerp(262, R, q), 14 + q * 130 + Math.sin(q * 16) * 9]); path(A); ink('48,104,176', 1, 13); path(A); ink(LAMP, 0.8, 1); }
    { const A = []; for (let y = 104; y <= 190; y += 4) A.push([238 + Math.sin(y * 0.22) * 3.4, y]); path(A); ink('96,160,226', 1, 3.4); ell(238, 126, 6, 9); fill('#3f7cc0'); ink(LAMP, 0.9, 1); shape([[233, 186], [226, 206, 233, 226], [243, 230, 245, 208], [245, 194, 233, 186]]); g.closePath(); fill('#3f7cc0'); ink(LAMP, 0.9, 1); }
    for (const [x, y, w, h] of [[150, 142, 26, 16], [184, 136, 26, 18], [204, 158, 24, 15], [166, 166, 28, 18], [196, 186, 26, 16], [150, 192, 24, 14]]) { shape([[x - w, y], [x - w * 0.5, y - h, x, y - h], [x + w * 0.5, y - h, x + w, y]]); g.closePath(); fill('#3f5e4c'); ink(LEAF, 0.9, 1.1); for (const u of [0.35, 0.65]) { shape([[x - w * (1 - u * 0.8), y - h * u], [x, y - h * u - 3, x + w * (1 - u * 0.8), y - h * u]]); ink(LEAF, 0.4, 0.8); } }
    return { coast: C, kadesh: [168, 236], sinai: [212, 300], jericho: [226, 180] };
  };
  const wild = (y = 150, now = 0, { c = '#3a2f38', n = 24, k = 0.35, high = 1 } = {}) => { J.day(k); J.ridge(y, 74 * high, { c: '#2c2638', seed: 4 }); J.ridge(y + 2, 42 * high, { c: '#3a2f3c', seed: 7.4 }); earth(y, c, SAND, 0.7); for (let m = 0; m < n; m++) { const x = L + ((m + RND[m + 500]) / n) * (R - L), v = RND[m + 530], yy = y + 12 + v * 92; if (m % 3) shrub(x, yy, 0.6 + v * 0.8); else rock(x, yy, 14 + v * 18, 7 + v * 9, '#4a4052'); } };

  // ── 果子 ──
  /** 一大串葡萄，蒂在 (x, y)，约 60 宽 86 高 */
  const cluster = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[0, -14], [3, -6, 0, 4]]); ink(WOOD, 1, 4); for (const [px, py, e] of [[-22, -4, -0.5], [20, -6, 0.5]]) at(px, py, e, () => { shape([[0, 12], [-9, 10, -18, 14], [-15, 4, -20, -4], [-10, -6, -8, -15], [0, -10, 8, -15], [10, -6, 20, -4], [15, 4, 18, 14], [9, 10, 0, 12]]); g.closePath(); fill('#2f5a48'); ink(LEAF, 1, 1.2); for (const [u, v] of [[-14, 8], [-9, -8], [9, -8], [14, 8]]) seg(0, 8, u, v, LEAF, 0.6, 0.8); }); for (const [row, m] of [[0, 5], [1, 6], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]]) for (let n = 0; n < m; n++) { const px = (n - (m - 1) / 2) * 10.4 + Math.sin(row * 3 + n) * 1.4, py = 8 + row * 10.4 + Math.cos(n * 2 + row) * 1.4; ell(px, py, 6.6, 6.9); fill((row + n) % 3 ? '#6d3f86' : '#7f4c98'); ink('222,186,240', 0.95, 1); ell(px - 2, py - 2.4, 1.5, 1.2); fill('rgba(250,236,255,0.9)'); } }));
  /** 葡萄架：两根木桩，上面藤和叶子，挂着几串 */
  const trellis = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-24, 24]) seg(e, 0, e, -27, WOOD, 1, 2.4); shape([[-28, -26], [0, -32, 28, -26]]); ink('150,120,90', 1, 2); for (const [a, b] of [[-20, -30], [-10, -33], [0, -33], [10, -33], [20, -30]]) { ell(a, b + Math.sin(now + a) * 0.6, 6.4, 4.8, a); fill('#2c5244'); ink('168,206,178', 0.95, 1); } for (const a of [-14, 0, 14]) for (const [p, q] of [[-2.6, 0], [2.6, 0], [0, 0], [-1.3, 4], [1.3, 4], [0, 7.8]]) { ell(a + p, -24 + q, 2.2, 2.2); fill('rgba(176,120,200,1)'); } });
  /** 一片麦子：一行行秆子，穗垂着 */
  const wheat = (x, y, w, now, grow = 1) => { for (let r = 0; r < 3; r++) for (let n = 0; n < w / 5; n++) { const u = x - w / 2 + ((n + 0.5 * (r % 2)) * 5) + RND[n + r * 40] * 2, v = y + r * 5, h = (17 + RND[n + r * 40 + 200] * 5) * grow, d = Math.sin(now * 1.2 + u * 0.08) * 2; if (h < 1) continue; shape([[u, v], [u, v - h * 0.6, u + d, v - h]]); ink('204,170,96', 1, 1); ell(u + d + 0.6, v - h - 2.6 * grow, 1.6 * grow, 3.8 * grow, 0.25); fill('rgb(240,206,124)'); } };
  const fig = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); shape([[-1.4, -13], [-3, -8, -8, -2], [-10, 8, 0, 8], [10, 8, 8, -2], [3, -8, 1.4, -13]]); g.closePath(); fill('#5a4470'); ink('214,190,230', 1, 1.1); for (const e of [-4, 0, 4]) { shape([[e * 0.3, -8], [e * 1.2, 0, e, 7]]); ink('214,190,230', 0.4, 0.8); } }));
  const pome = (x, y, k = 1, a = 1) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); path([[-4, -9], [-5, -15], [-1.5, -12], [0, -16], [1.5, -12], [5, -15], [4, -9]]); g.closePath(); fill('#9a4636'); ink('255,190,150', 1, 1); ell(0, 0, 10, 9.6); fill('#a8463c'); ink('255,190,150', 1, 1.2); g.beginPath(); g.arc(-2, -1, 6, 3.3, 4.6); ink('255,226,200', 0.8, 1); }));
  /** 王的金额带：一条窄的金圈，单独放着 */
  const circlet = (x, y, k = 1, a = 1, rot = 0) => fade(a, () => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.ellipse(0, -5, 15, 7.5, 0, Math.PI, TAU); ink('176,130,60', 1, 3.4); g.beginPath(); g.moveTo(-16.6, -5); g.bezierCurveTo(-14, 5, 14, 5, 16.6, -5); g.lineTo(16.6, -1); g.bezierCurveTo(14, 9.6, -14, 9.6, -16.6, -1); g.closePath(); fill('#c8983e'); ink('255,236,176', 1, 1); }));

  /** 卷起来的帐篷布，两道绳子捆着，一头看得见一圈圈的卷。底边中间在 (x, y)，长 w 粗 h */
  const roll = (x, y, w = 34, h = 13, a = 1) => fade(a, () => { const D = () => { shape([[x - w / 2, y], [x - w / 2 - h * 0.42, y - h * 0.5, x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2, y]]); g.closePath(); }; for (const e of [0.34, 0.62]) seg(x - w / 2 - 7, y - h * e, x + w / 2 + 9, y - h * e, WOOD, 1, 1.8); D(); fill('#4a332a'); ink(SAND, 1, 1.2); for (const q of [0.3, 0.55, 0.78]) seg(x - w / 2, y - h * q, x + w / 2, y - h * q, MUD, 0.4, 0.7); for (const e of [-0.24, 0.2]) seg(x + w * e, y, x + w * e + 1.4, y - h, STRAW, 1, 2.2); ell(x + w / 2, y - h / 2, h * 0.3, h / 2); fill('#2c1f1c'); ink(SAND, 1, 1.1); ell(x + w / 2, y - h / 2, h * 0.13, h * 0.24); ink(SAND, 0.9, 0.8); });

  /** 迦南人的城：out 灯灭了几成；灭了的城门开着，里面是黑的 */
  const town = (x, y, k, now, out = 0) => { J.tell(x, y, k, now, { lit: 0.95 * (1 - out), open: out }); if (out > 0) { g.fillStyle = `rgba(9,11,24,${0.94 * out})`; g.fillRect(x - 14 * k, y - 61 * k, 28 * k, 62 * k); } };

  /** 界石：几块石头垒成一小堆，沿 P(t) 摆 n 堆；a 浓淡，z 大小 */
  const marks = (P, n, a = 1, z = 1) => { for (let m = 0; m < n; m++) { const [x, y] = P((m + 0.5) / n); fade(a, () => at(x, y, 0, () => { g.scale(z, z); for (const [u, v, r, c] of [[-5.4, 0, 6, 0], [5, 0.4, 6.4, 1], [-0.6, -7, 5.6, 2]]) { const q = RND[m * 3 + c + 60]; ell(u, v - r * 0.55, r * (0.9 + q * 0.25), r * 0.62, (q - 0.5) * 0.5); fill(['#5a5068', '#665c74', '#746a80'][c]); ink('224,212,226', 0.95, 1); } })); } };
  /** 一个小村子：几间平顶泥砖房，窗里亮着 c 色的灯 */
  const hamlet = (x, y, k, c, lit = 1, a = 1) => fade(a, () => { for (const [q, w, h, v] of [[-46, 32, 22, 0], [-10, 30, 28, -3], [26, 34, 21, 0], [2, 26, 18, 9]]) { X.box(x + (q - w / 2) * k, y + (v - h) * k, w * k, h * k, '#40364a', SAND, 0.9, 1.1); seg(x + (q - w / 2 - 2) * k, y + (v - h) * k, x + (q + w / 2 + 2) * k, y + (v - h) * k, SAND, 1, 1.8); X.box(x + (q - 4) * k, y + (v - 13) * k, 8 * k, 13 * k, lit > 0.02 ? `rgba(${c},${0.9 * lit})` : '#0c0f1e', SAND, 0.8, 0.9); } glow(x, y - 8 * k, 56 * k, 0.4 * lit, c); });

  const good = (now, { gy = 176, k = 1, tops = [98, 118, 90], vines = 1 } = {}) => { const was = g.globalAlpha; J.knoll(-150, tops[0], 260, gy, { c: '#254536' }); J.knoll(470, tops[2], 270, gy, { c: '#254536' }); J.knoll(196, tops[1], 200, gy, { c: '#2c5040' }); J.ground(gy, '#264236'); J.tufts(gy + 6, 84, now, 60, '150,206,160'); for (const [x, y, z] of [[-190, gy + 16, 0.8], [30, gy + 10, 0.66], [372, gy + 10, 0.66], [480, gy + 20, 0.85], [620, gy + 12, 0.8]]) J.olive(x, y, z, now); if (vines) { trellis(100, gy + 26, 0.9, now); trellis(300, gy + 26, 0.9, now); wheat(200, gy + 22, 110, now); } if (k < 1) { g.fillStyle = `rgba(8,11,24,${0.86 * (1 - k)})`; g.fillRect(L - 300, -400, R - L + 600, 1200); } g.globalAlpha = was; };
  const kadesh = (now, { k = 0.35, y = 158, tents = 1 } = {}) => { J.day(k); J.ridge(y, 40, { c: '#2c2638', seed: 7.4 }); J.knoll(470, 62, 230, y + 2, { c: '#2b4738' }); J.knoll(660, 40, 250, y + 2, { c: '#274234' }); earth(y, '#3a3038', SAND, 0.6); for (const [x, z] of [[-6, 0.5], [22, 0.62], [54, 0.52], [-52, 0.56], [-96, 0.5]]) J.datePalm(x, y + 8 + z * 8, z, now); ell(22, y + 28, 52, 9); fill('#2b568c'); ink(LAMP, 0.95, 1.2); for (let n = 0; n < 3; n++) { ell(22 + Math.sin(now * 0.8 + n) * 3, y + 28, 40 - n * 12, 6 - n * 1.8, 0, 0.3, 2.8); ink(LAMP, 0.6, 0.8); } if (tents) for (const [x, yy, z] of [[112, y + 20, 0.6], [180, y + 16, 0.54], [246, y + 21, 0.6], [-160, y + 20, 0.6], [-240, y + 24, 0.66], [-330, y + 20, 0.6]]) longTent(x, yy, z, 0.7); };
  return { ...J, ...X, J, X, chart, circlet, cluster, fig, good, hamlet, kadesh, marks, mass, plains, pome, queue, recall, roll, strew, teach, town, trellis, wheat, wild };
}

export const BEATS = [
  { at: '开始讲话。（摩西', set: 'speak', dur: 7, p: {} },
  { at: '只要十一天', set: 'eleven', dur: 8, p: {} },
  { at: '刚打败了两个亚摩利人的王', set: 'kings', dur: 7, p: {} },
  { at: '你们在这座山住得够久了', set: 'leave', dur: 7.5, p: {} },
  { at: '要去的地方有山地', set: 'map', dur: 8, p: {} },
  { at: '多得像天上的星星', set: 'stars', dur: 7, p: {} },
  { at: '你们的担子、你们的争吵', set: 'burden', dur: 7.5, p: {} },
  { at: '管一千人的、管一百人的', set: 'heads', dur: 7.5, p: {} },
  { at: '判案的时候不可看人的脸面', set: 'judge', dur: 8, p: {} },
  { at: '那一整片又大又可怕的旷野', set: 'trek', dur: 8, p: {} },
  { at: '那地就在眼前了', set: 'before', dur: 7, p: {} },
  { at: '先派几个人去看看路', set: 'twelve', dur: 7.5, p: {} },
  { at: '他们到了以实各谷', set: 'grapes', dur: 7.5, p: {} },
  { at: '在自己的帐棚里发怨言', set: 'grumble', dur: 7, p: {} },
  { at: '城墙高到天上', set: 'giants', dur: 7.5, p: {} },
  { at: '像人抱着自己的儿子', set: 'carry', dur: 8, p: {} },
  { at: '夜里用火，白天用云', set: 'cloud', dur: 8, p: {} },
  { at: '就发怒起誓', set: 'shut', dur: 7, p: {} },
  { at: '只有耶孚尼的儿子迦勒例外', set: 'caleb', dur: 7.5, p: {} },
  { at: '你也不能进到那里去', set: 'also', dur: 7.5, p: {} },
  { at: '还有那些小孩子', set: 'little', dur: 7.5, p: {} },
  { at: '要转身起行，往旷野去', set: 'turn', dur: 7.5, p: {} },
  { at: '他们佩上兵器要上去打仗', set: 'arms', dur: 7, p: {} },
  { at: '因为我不在你们当中', set: 'alone', dur: 7.5, p: {} },
  { at: '像蜜蜂一样追赶你们', set: 'bees', dur: 7.5, p: {} },
  { at: '在上帝面前哭', set: 'weep', dur: 7, p: {} },
  { at: '他们就在加低斯住了下来', set: 'stay', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, moon, path, ring, seg, sky } = K;
  const M = moab(K), { J, X, chart, cluster, day, earth, elder, fade, fig, glow, gone, good, haze, kadesh, longTent, mass, moses, one, plains, pome, prints, queue, recall, rock, say, shape, sinai, sun, teach, wild } = M;
  const bend = (P) => (t) => { const m = cl(t) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)), f = m - i, c = (k) => { const [a, b, d, e] = [P[Math.max(0, i - 1)][k], P[i][k], P[i + 1][k], P[Math.min(P.length - 1, i + 2)][k]]; return 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); }; return [c(0), c(1)]; };
  /** 山坡：左低右高，返回 (x) => 坡面的 y */
  const slope = (c = '#2c4a3c', y0 = 214, y1 = 62) => { const f = (x) => (x < 130 ? y0 + (130 - x) ** 1.35 * 0.32 : lerp(y0, y1, 0.5 - 0.5 * Math.cos(Math.PI * Math.min(2, (x - 130) / 310)))) + Math.sin(x * 0.04) * 3, P = []; for (let x = -60; x <= R; x += 10) P.push([x, f(x)]); path([...P, [R, 520], [-60, 520]]); g.closePath(); fill(c); path(P); ink(LEAF, 0.9, 1.4); for (let r = 1; r < 6; r++) { const Q = []; for (let x = 130 + r * 26; x <= R; x += 12) Q.push([x, f(x) + r * 26]); path(Q); ink(LEAF, 0.28, 1); } return f; };

  return {
    speak({ s, now }) {
      // 傍晚的平原，百姓从两边聚过来，摩西走到前面开口讲话
      const k = ramp(s, 0.2, 4.2); plains(now, { k: 0.32 }); glow(200, 194, 110, 0.4 * k, GOLD); moses(200, lerp(214, 194, ramp(s, 0, 2)), 1.75); for (let m = 0; m < 110; m++) { const e = m % 2 ? 1 : -1, d = 10 + RND[m] * 380, y = 226 + RND[m + 120] * 38; light(200 + e * (d + (1 - k) * (90 + RND[m + 240] * 120)), y, 3.4 + RND[m + 360] * 1.2, LAMP, 1); } say(200, 196, Math.PI / 2, now, GOLD, ramp(s, 3.6, 5), 46, 16, 0.95);
    },
    eleven({ s, now }) {
      // 左边西奈山，右边绿洲：直着走只有十一堆营火；可是脚印在下面的旷野里绕了又绕
      sky(1); X.far(128, 0.7); sinai(36, 130, 100, 84, now, { cloud: 0.7, fire: 0.5 }); earth(130, '#30283a', SAND, 0.5); ell(366, 146, 34, 6); fill('#2b568c'); ink(LAMP, 0.9, 1); for (const [x, y, z] of [[342, 142, 0.42], [360, 138, 0.5], [384, 142, 0.44], [404, 148, 0.4]]) J.datePalm(x, y, z, now);
      for (let n = 0; n < 11; n++) { const a = ramp(s, 0.2 + n * 0.22, 0.6 + n * 0.22); if (a > 0) X.fire(98 + n * 22.6, 158 + Math.sin(n * 0.8) * 5, 0.42, now + n, a); } const P = bend([[70, 172], [30, 196], [96, 200], [130, 178], [196, 190], [170, 214], [80, 222], [40, 246], [140, 252], [236, 226], [250, 192], [320, 184], [352, 212], [290, 236], [230, 256], [330, 260], [386, 236], [380, 196], [352, 164]]), k = ramp(s, 2.8, 7.6); prints(P, k, LAMP, 1.15, 0.0075); if (k > 0) queue(P, 14, now, { t0: Math.max(0, k - 0.05), t1: k, r: 3.6 });
    },
    kings({ s, now }) {
      // 两座城的灯灭了，两个王的光也灭了，金额带落在地上；近处摩西展开书卷，开始讲解
      const k = ramp(s, 0.6, 3.6); day(0.12); J.ridge(140, 40, { seed: 3 }); J.ground(138, '#2b3140', 0.5); M.town(94, 172, 0.56, now, k); M.town(306, 168, 0.6, now, k); earth(180, '#332c3a', SAND, 0.4); for (const x of [94, 306]) { const c = x < 200 ? 0 : 1; if (k < 0.98) J.chief(x - 26, 196, 8, now, 1 - k); if (k > 0.4) gone(x - 26, 196, 6, ramp(k, 0.4, 1)); M.circlet(x + 26, lerp(178, 202, k), 1.1, ramp(k, 0.05, 0.3), 0.2 * k * (c ? 1 : -1)); }
      const u = ramp(s, 3.2, 5.6); glow(200, 236, 90, 0.5 * u, GOLD); moses(200, 226, 1.6); M.mass(200, 256, 330, 10, 60, { r: 3.8, now, seed: 40 }); say(200, 228, Math.PI / 2, now, GOLD, u, 34, 14, 1);
    },
    leave({ s, now }) {
      // 山脚的营地：帐篷一顶顶收起来，捆成包；队伍往右边走
      const k = ramp(s, 0.4, 6.6); day(0.35); sinai(150, 152, 230, 122, now, { cloud: 0.8, fire: 0.6 }); earth(152, '#3a2f3a', SAND, 0.6); [[-180, 182], [-90, 178], [0, 182], [88, 178], [180, 183], [270, 178], [358, 183], [450, 180], [540, 183], [640, 180]].forEach(([x, y], n) => { const a = ramp(s, 0.8 + (n % 5) * 0.6, 2 + (n % 5) * 0.6); if (a < 0.98) fade(1 - a * 0.6, () => at(x, y, 0, () => { g.scale(1, 1 - a * 0.85); longTent(0, 0, 0.66, 0.7 * (1 - a)); })); if (a > 0.6) M.roll(x, y, 40, 14, ramp(a, 0.6, 1)); }); const q = lerp(-160, 200, k); M.mass(q, 226, 210, 20, 80, { r: 3.8, now, go: 1, seed: 11 }); moses(q + 226, 222, 1.7); prints((t) => [lerp(60, 420, t), 222], 0, GOLD); recall(s, now);
    },
    map({ s, now }) {
      // 从高处看整片地：光从加低斯那边一路亮到幼发拉底河
      const k = ramp(s, 0.4, 6.6), C = chart(now); const P = bend([[200, 286], [172, 240], [150, 200], [120, 176], [122, 130], [156, 98], [206, 72], [262, 30], [330, 34]]); for (const [t, x, y, r] of [[0.2, 170, 226, 46], [0.34, 128, 184, 50], [0.5, 176, 154, 66], [0.7, 176, 70, 60], [0.94, 310, 34, 60]]) glow(x, y, r, 0.75 * ramp(k, t - 0.12, t + 0.06), GOLD); const Q = []; for (let t = 0; t <= k + 0.001; t += 0.01) Q.push(P(t)); if (Q.length > 1) { path(Q); ink('255,232,170', 0.3, 8); path(Q); ink(GOLD, 1, 2.4); } const [x, y] = P(k); one(x, y, GOLD, 5.6, 1, now); void C;
    },
    stars({ s, now }) {
      // 满天的星，地上的人也一片片亮起来，一样多
      const k = ramp(s, 0.2, 5.4); sky(1); for (let n = 0; n < 260; n++) { const a = ramp(k * 1.3 - RND[n] * 0.9, 0, 0.3), x = L + RND[n + 300] * (R - L), y = -90 + RND[n + 600] * 226, r = 0.8 + RND[n + 900] * 1.2; if (a <= 0) continue; ell(x, y, r, r); fill(`rgba(226,236,255,${a * (0.7 + 0.3 * Math.sin(now * 2 + n))})`); if (r > 1.6) { seg(x - r * 3, y, x + r * 3, y, LAMP, 0.6 * a, 0.7); seg(x, y - r * 3, x, y + r * 3, LAMP, 0.6 * a, 0.7); } } X.far(152, 0.6); earth(156, '#26223a', SAND, 0.5); for (let n = 0; n < 230; n++) { const a = ramp(k * 1.3 - RND[n + 200] * 0.9, 0, 0.3), x = L + 60 + RND[n + 500] * (R - L - 120), y = 166 + RND[n + 800] * 98; if (Math.hypot((x - 200) / 30, (y - 214) / 20) < 1) continue; light(x, y, 2.2 + (y - 160) * 0.018, LAMP, a); } moses(200, 214, 1.7); recall(s, now);
    },
    burden({ s, now }) {
      // 从早到晚，来找他的人排到天边；担子在他身边越堆越高，他的光暗下去
      const k = ramp(s, 0.2, 6.6); J.day(0.75 - 0.4 * k); sun(lerp(60, 350, k), 96 - Math.sin(Math.PI * k) * 44, 13, now); X.far(140, 0.8); earth(144, '#3f343a', SAND, 0.6); const P = bend([[146, 224], [60, 214], [36, 192], [150, 180], [300, 176], [340, 164], [250, 154], [140, 150], [60, 147]]); for (let n = 0; n < 62; n++) { const t = (n + 0.5 - (now * 0.5) % 1) / 62, [x, y] = P(cl(t)), z = lerp(1, 0.42, t); light(x, y, 5 * z, LAMP, 1); if (n % 3 === 0) J.sack(x + 12 * z, y + 7 * z, 0.5 * z); } glow(214, 222, 60, 0.5 * (1 - k * 0.6), GOLD); moses(214, 224, 1.8, lerp(1, 0.55, k)); [[256, 250, 0], [288, 252, 1], [322, 250, 2], [354, 252, 0], [272, 231, 1], [304, 230, 0], [338, 231, 2], [288, 210, 0], [320, 209, 1], [304, 189, 0]].forEach(([x, y, c], n) => { const a = ramp(k * 10.4, n, n + 0.9); if (a > 0) fade(a, () => { const v = y - (1 - a) * 22; c === 0 ? J.sack(x, v, 0.86) : c === 1 ? M.roll(x, v, 34, 19) : X.basket(x, v, 1.6, '#c8a45c'); }); });
      for (const [x, y, o] of [[106, 246, 0], [124, 250, 1]]) { light(x + Math.sin(now * 6 + o * 3) * 2, y, 5, LAMP, 1); say(x, y, o ? Math.PI : 0, now + o, LAMP, 0.9, 20, 6, 0.5); }
    },
    heads({ s, now }) {
      // 乱糟糟的一大片人，分成一群一群，每群中间有一个头领；大的头领管着几群
      const k = ramp(s, 0.4, 5.4); day(0.3); X.far(128, 0.7); earth(134, '#352c3a', SAND, 0.5); const G = [[-250, 172], [-160, 226], [-90, 170], [-20, 232], [50, 166], [96, 222], [180, 176], [222, 238], [296, 168], [340, 226], [420, 174], [480, 232], [560, 174], [640, 226]]; let i = 0; for (const [gx, gy] of G) { for (let n = 0; n < 10; n++, i++) { const t = (n / 10) * TAU + 0.3 + RND[i] * 0.3, rx = 26 + RND[i + 200] * 5, tx = gx + Math.cos(t) * rx, ty = gy + Math.sin(t) * rx * 0.46, x0 = -240 + RND[i + 400] * 880, y0 = 148 + RND[i + 600] * 114; light(lerp(x0, tx, k), lerp(y0, ty, k), 3.1 + (gy - 150) * 0.008, LAMP, 1); } elder(gx, gy, ramp(k, 0.35, 0.8), 5.6); } for (const [a, b] of [[4, 6], [5, 7], [8, 9], [2, 3]]) { const [x, y] = G[a], [u, v] = G[b]; seg(lerp(x, u, 0.36), lerp(y, v, 0.36), lerp(x, u, 0.36 + 0.28 * ramp(k, 0.7, 1)), lerp(y, v, 0.36 + 0.28 * ramp(k, 0.7, 1)), GOLD, 0.7 * ramp(k, 0.7, 0.9), 1.6); } moses(200, 112 + 22, 1.4);
    },
    judge({ s, now }) {
      // 审判官坐在中间：左边只有一只羊的小人物，右边有一群羊、几个罐子的大人物；两边的话传过来一样大声，两点光最后一样亮
      const k = ramp(s, 1.2, 5.2); sky(0.9); X.far(136, 0.7); earth(142, '#30283a', SAND, 0.5); glow(200, 176, 100, 0.4, GOLD); X.quad([[146, 206], [254, 206], [242, 190], [158, 190]], '#5a4426', STRAW, 1, 1.3); for (let n = 1; n < 9; n++) seg(146 + n * 12, 206, 158 + n * 9.4, 190, STRAW, 0.35, 0.8); elder(200, 178, 1, 11); one(66, 208, LAMP, lerp(4.6, 8.4, k), 1, now); J.goat(28, 246, 0.8, 1, now); one(334, 208, LAMP, 8.4, 1, now); for (const [x, y] of [[364, 196], [352, 238], [388, 232], [404, 206], [448, 214], [430, 246]]) J.sheep(x, y, 0.56, 1 + x, 0.4 + 0.4 * Math.sin(now * 0.5 + x)); for (const [x, y, h] of [[284, 252, 26], [306, 256, 30], [262, 258, 22]]) X.pot(x, y, h);
      X.words(78, 204, 184, 178, now, LAMP, ramp(s, 1, 3), 22, 9); X.words(322, 204, 216, 178, now + 1, LAMP, 1, 22, 9); one(130, 252, '150,206,196', 5, ramp(s, 3.4, 5), now); X.words(134, 246, 188, 188, now, '150,206,196', ramp(s, 4, 5.4), 14, 6);
    },
    trek({ s, now }) {
      // 又大又空的旷野，一层层光秃的山；一小队人慢慢走过去，右边才露出棕榈
      const k = ramp(s, 0, 7.6); wild(132, now, { k: 0.5, high: 1.25, n: 0 }); sun(108, 32, 13, now); const Y = (x, n) => 158 + n * 26 + Math.sin(x * 0.013 + n * 2) * 10; for (let n = 0; n < 4; n++) { const P = []; for (let x = L; x <= R; x += 14) P.push([x, Y(x, n)]); path([...P, [R, 420], [L, 420]]); g.closePath(); fill(['#46373c', '#4c3b3c', '#41333a', '#382d38'][n]); path(P); ink(SAND, 0.75, 1.2); for (let m = 0; m < 26; m++) { const x = L + RND[m + n * 30] * (R - L); shape([[x, Y(x, n) + 5], [x + 14, Y(x + 14, n) + 3, x + 30, Y(x + 30, n) + 7]]); ink(SAND, 0.25, 0.8); } if (n === 1) { const q = lerp(-20, 312, k); prints((t) => [lerp(-60, q, t), Y(lerp(-60, q, t), 1) + 5], 1, LAMP, 0.8, 0.018); for (let m = 0; m < 34; m++) { const x = q - 8 - m * 3.4; light(x, Y(x, 1) - 3 - Math.abs(Math.sin(now * 3 + m)), 2.3, LAMP, 1); } moses(q + 4, Y(q, 1) - 5, 0.8); for (const [x, z] of [[344, 0.42], [362, 0.5], [384, 0.44]]) J.datePalm(x, Y(x, 1) + 2, z, now); } } for (const [x, y, w, h] of [[56, 258, 60, 26], [300, 262, 70, 30], [-110, 250, 60, 26], [500, 256, 70, 30]]) rock(x, y, w, h, '#30283a'); recall(s, now);
    },
    before({ s, now }) {
      // 从加低斯往北看：青山在前面亮起来，摩西站在最前头，百姓在后面
      const k = ramp(s, 0.4, 5.2); J.day(0.3 + 0.25 * k); good(now, { gy: 168, k: lerp(0.35, 1, k), tops: [70, 92, 64], vines: 0 }); haze(200, 100, 260, 110, 0.7 * k); earth(206, '#3a3038', SAND, 0.6); prints((t) => [200 + Math.sin(t * 5) * 14, lerp(222, 176, t)], k, GOLD, 1, 0.1); moses(200, 222, 1.8); M.mass(200, 254, 380, 11, 80, { r: 4, seed: 70, now }); say(200, 226, Math.PI / 2, now, GOLD, ramp(s, 0.6, 2), 30, 12, 0.9);
    },
    twelve({ s, now }) {
      // 十二点颜色不同的光，一个支派一个，离开营地上了山
      const k = ramp(s, 0.4, 7), cs = Object.values(TRIBE).slice(0, 12); J.day(0.35); X.far(150, 0.5); earth(196, '#352d38', SAND, 0.5); const f = slope('#2b4a3c', 218, 58); earth(250, '#352d38', SAND, 0.3); for (const [x, z] of [[250, 0.6], [330, 0.66], [420, 0.7], [540, 0.8]]) J.olive(x, f(x) + 3, z, now); for (const [x, y, z] of [[-190, 212, 0.7], [-100, 206, 0.64], [-14, 212, 0.7], [70, 206, 0.62]]) longTent(x, y, z, 0.7); moses(96, 236, 1.7); M.mass(-20, 246, 110, 16, 44, { r: 3.8, seed: 5, now }); const q = lerp(120, 400, k); for (let n = 0; n < 12; n++) { const x = q - n * 15; const y = x > 116 ? f(x) - 5 : 232; if (x > 100) light(x, y - Math.abs(Math.sin(now * 3 + n)) * 1.6, 4.6, cs[n], 1); } prints((t) => { const x = lerp(120, q - 190, t); return [x, f(x) + 6]; }, q > 320 ? 1 : 0, LAMP, 0.9, 0.12); recall(s, now);
    },
    grapes({ s, now }) {
      // 十二个人从山上下来；草席上放着一大串葡萄、石榴和无花果，大家围过来看
      const k = ramp(s, 0.2, 3.4), cs = Object.values(TRIBE); J.day(0.5); good(now, { gy: 150, tops: [82, 96, 76], vines: 0 }); earth(168, '#3a3038', SAND, 0.5); glow(200, 214, 170, 0.45, GOLD); X.quad([[92, 252], [308, 252], [288, 226], [112, 226]], '#5a4426', STRAW, 1, 1.4); for (let n = 1; n < 12; n++) seg(92 + n * 18, 252, 112 + n * 14.7, 226, STRAW, 0.35, 0.8); const d = (a) => (1 - ramp(s, a, a + 1.8)) * -70; fade(ramp(s, 0.4, 1), () => cluster(200, 152 + d(0.4), 1.08)); for (const [x, y, z, a] of [[136, 238, 1.05, 1], [118, 244, 0.95, 1.3], [156, 246, 1, 1.6]]) pome(x, y + d(a), z, ramp(s, a, a + 0.5)); for (const [x, y, z, a] of [[252, 242, 1.05, 1.4], [272, 238, 1, 1.7], [286, 246, 0.95, 2], [266, 248, 0.9, 2.2]]) fig(x, y + d(a), z, ramp(s, a, a + 0.5)); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2), tx = 200 + e * (124 + r * 17), ty = 196 + (r % 3) * 15; light(lerp(200 + e * 40, tx, k), lerp(130, ty, k), 5, cs[n], 1); } moses(54, 246, 1.7); M.mass(200, 268, 340, 5, 40, { r: 3.8, seed: 9, now });
    },
    grumble({ s, now }) {
      // 晚上，通往山里的路空着；人都缩在帐篷里，一顶顶帐篷里传出怨言，灯越来越暗
      const k = ramp(s, 0.4, 5.4); sky(1); J.knoll(200, 74, 230, 152, { c: '#22382f' }); X.far(150, 0.4); earth(150, '#2a2436', SAND, 0.5); prints((t) => [200 + Math.sin(t * 6) * 12, lerp(250, 158, t)], 1, PALE, 0.01, 1); const T = [[62, 196, 1.1], [200, 190, 1], [338, 196, 1.1], [-84, 200, 1.1], [484, 200, 1.1], [-230, 198, 1.1], [630, 198, 1.1], [124, 246, 1.35], [286, 246, 1.35], [-40, 250, 1.35], [450, 250, 1.35], [610, 250, 1.35], [-210, 250, 1.35]]; T.forEach(([x, y, z], n) => { longTent(x, y, z, lerp(0.85, 0.3, k)); for (const e of [-15, 2, 18]) light(x + e * z, y - 5 * z, 3.4 * z, LAMP, lerp(1, 0.62, k)); say(x, y - 36 * z, -Math.PI / 2 + (RND[n] - 0.5) * 0.7, now + n * 0.7, '214,150,140', k, 24, 4, 0.55); }); recall(s, now);
    },
    giants({ s, now }) {
      // 他们想象的样子：城墙一直砌到天上，墙头的人又高又大；底下的人缩成一小团
      const k = ramp(s, 0.2, 5.4); day(0.15); earth(214, '#2b2636', SAND, 0.6); const top = lerp(150, -190, k), W = 128; for (const [x, w, o] of [[230, W, 0], [120, 26, -14], [340, 26, -14], [470, 100, 30], [570, 24, 16]]) { const t = Math.min(212, top + o); X.box(x - w, t, w * 2, 216 - t, o < 0 ? '#54404c' : '#43364a', MUD, 1, 1.4); for (let y = 214, r = 0; y > t; y -= 10, r++) { seg(x - w, y, x + w, y, MUD, 0.24, 0.7); for (let q = x - w + (r % 2) * 9 + 4; q < x + w - 4; q += 15 + RND[(r * 7 + Math.round(q)) % 900 + 300] * 16) { seg(q, y, q + 1, Math.max(t, y - 10), MUD, 0.3, 0.8); if (RND[(r * 13 + Math.round(q)) % 900 + 400] < 0.16) { X.box(q + 1, Math.max(t, y - 10), 14, 9, '#5f4a50'); } } } seg(x - w - 4, t, x + w + 4, t, MUD, 1, 4); } X.box(212, 166, 36, 50, '#0c0f1e', MUD, 1, 1.6); X.box(206, 158, 48, 9, '#6a4a2e', WOOD, 1, 1.2); for (const x of [212, 230]) { X.box(x, 167, 18, 48, '#5c4028', WOOD, 1, 1); seg(x, 184, x + 18, 184, WOOD, 0.8, 1.2); seg(x, 202, x + 18, 202, WOOD, 0.8, 1.2); } for (const [x, y, r] of [[164, 200, 14], [296, 198, 15], [372, 206, 13], [96, 204, 13]]) { const a = ramp(s, 1.4, 3.6); J.foe(x, y, r * a, a); M.J.spear(x + r + 5, y + 18, 76, a, 0.03); } mass(74 - k * 40, 250, lerp(70, 30, k), 10, 26, { r: lerp(4, 2.8, k), now, seed: 14, a: lerp(1, 0.7, k) });
    },
    carry({ s, now }) {
      // 一点大的暖光抱着一点小光，一步一步走过旷野，只留下一行脚印
      const k = ramp(s, 0, 7.4); wild(140, now, { k: 0.4, n: 20 }); const P = bend([[-40, 236], [70, 226], [160, 236], [250, 212], [318, 196]]), [x, y] = P(k * 0.8); prints(P, k * 0.8, '255,214,150', 1.7, 0.045); glow(x, y - 16, 90, 0.55, GOLD); light(x, y - 14, 15, '255,214,150', 1); light(x + 15, y - 31, 7, LAMP, 1); recall(s, now);
    },
    cloud({ s, now }) {
      // 白天一根云柱走在前面找地方；天黑了，它变成火柱，帐篷就在它旁边支起来
      const k = ramp(s, 2.6, 5.4), m = ramp(s, 0, 3); J.day(0.8 * (1 - k)); if (k > 0) fade(k, () => sky(1)); X.far(148, 0.7); earth(152, '#352c3a', SAND, 0.6); X.pillar(lerp(200, 276, m), 190, 190, 22, now, lerp(0.05, 1, k)); glow(276, 210, 210, 0.45 * k); const q = lerp(-60, 150, m); if (k < 1) M.mass(q, 226, 110, 16, 60, { r: 3.8, now, go: 1 - k, seed: 33, a: 1 - k * 0.4 }); if (k > 0.05) for (const [x, y, z] of [[40, 200, 0.66], [130, 196, 0.62], [84, 236, 0.86], [196, 240, 0.86], [-50, 230, 0.8], [330, 244, 0.86], [380, 200, 0.62], [-150, 206, 0.7], [480, 220, 0.8], [600, 208, 0.74]]) longTent(x, y, z, 0.7 * k, k); moses(lerp(80, 214, m), 214, 1.5);
    },
    shut({ s, now }) {
      // 那片青山慢慢暗下去，黑云落下来遮住；站在前面的大人都看不见了
      const k = ramp(s, 0.6, 5); J.day(0.3 * (1 - k)); good(now, { gy: 160, tops: [70, 88, 64], vines: 1, k: 1 - k }); g.globalAlpha = 1; X.cloud(200, lerp(-60, 104, k), 330, 70, now, 0, k, 46); X.cloud(-160, lerp(-60, 120, k), 190, 60, now, 0, k, 26, 80); X.cloud(560, lerp(-60, 120, k), 190, 60, now, 0, k, 26, 140); glow(200, 70, 190, 0.4 * k, '226,104,80'); earth(210, '#2a2434', SAND, 0.5); for (let n = 0; n < 90; n++) { const x = L + 70 + RND[n + 40] * (R - L - 140), y = 218 + RND[n + 160] * 44; light(x, y, 4, LAMP, lerp(1, 0.42, k)); }
    },
    caleb({ s, now }) {
      // 迦勒一个人走上山，踩过的地方都绿了、亮了
      const k = ramp(s, 0.4, 6.8); J.day(0.35); earth(196, '#33303a', SAND, 0.4); const f = slope('#2d3438', 222, 70), q = lerp(128, 330, k); { const w = g.createLinearGradient(q - 50, 0, q + 40, 0); w.addColorStop(0, '#2f5a42'); w.addColorStop(1, 'rgba(47,90,66,0)'); slope(w, 222, 70); } for (const [x, z] of [[176, 0.6], [236, 0.66], [292, 0.6]]) if (x < q - 10) fade(ramp(q, x + 10, x + 34), () => J.olive(x, f(x) + 10, z, now)); for (const x of [206, 264]) { const a = ramp(q, x + 10, x + 40); if (a > 0) fade(a, () => M.trellis(x, f(x) + 54, 1, now)); } prints((t) => { const x = lerp(128, q, t); return [x, f(x) + 6]; }, 1, CALEB, 1.3, 0.05); glow(q, f(q) - 10, 80, 0.5, CALEB); one(q, f(q) - 9, CALEB, 9, 1, now); mass(10, 246, 130, 16, 46, { r: 3.8, seed: 20, a: 0.5 });
    },
    also({ s, now }) {
      // 河这一边，摩西停下来；约书亚继续往前，走进那片地
      const k = ramp(s, 0.6, 6); J.day(0.3); X.far(144, 0.5); J.ground(148, '#2a3a3a', 0.4); J.knoll(420, 70, 230, 170, { c: '#2b5040' }); J.ground(168, '#263e36', 0.4); J.olive(330, 186, 0.7, now); M.trellis(376, 216, 1, now); J.jordan(now, { x: 208, y0: 150, w0: 12, w1: 34 }); { shape([[L, 172], [60, 166, 176, 168], [160, 220, 140, 320], [L, 330]]); g.closePath(); fill('#352d3a'); } prints((t) => [lerp(20, 116, t), 222], 1, GOLD, 1.2, 0.1); moses(118, 214, 1.8, lerp(1, 0.75, k)); const x = lerp(134, 316, k), y = 226 - Math.sin(k * Math.PI) * 8; prints((t) => [lerp(140, x - 8, t), 234], 1, JOSHUA, 1.1, 0.08); glow(x, y, 60, 0.5, JOSHUA); one(x, y, JOSHUA, 7.6, 1, now); M.mass(10, 246, 90, 14, 24, { seed: 66, a: 0.6 });
    },
    little({ s, now }) {
      // 一群小小的光跑进青绿的地里，在羊和葡萄架中间散开；大人留在暗处
      const k = ramp(s, 0.2, 5.8); J.day(0.5); good(now, { gy: 156, tops: [76, 98, 72], vines: 0 }); for (const x of [246, 316, 388]) M.trellis(x, 190, 0.95, now); for (const [x, y, z] of [[190, 252, 0.6], [360, 250, 0.66], [470, 226, 0.62]]) J.sheep(x, y, z, 1 + x, 0.5); shape([[L, 154], [20, 158, 84, 190], [104, 220, 96, 320], [L, 330]]); g.closePath(); fill('#2a2434'); ink(SAND, 0.7, 1.1); mass(-10, 222, 76, 30, 30, { r: 4.6, seed: 25, a: 0.45 }); for (let n = 0; n < 34; n++) { const t = ramp(s, 0.2 + RND[n] * 2, 3.4 + RND[n] * 3), tx = 140 + RND[n + 50] * 290, ty = 200 + RND[n + 90] * 58, x = lerp(20 + RND[n + 130] * 60, tx, t), y = lerp(230, ty, t) - Math.abs(Math.sin(now * 6 + n)) * 4; light(x, y, 2.7, '255,240,206', 1); } glow(280, 220, 150, 0.35 * k, GOLD);
    },
    turn({ s, now }) {
      // 队伍走到青山跟前，掉头，往光秃的旷野走回去
      const k = ramp(s, 0, 7); wild(136, now, { k: 0.35, n: 16 }); J.knoll(470, 56, 210, 160, { c: '#2b5040' }); J.knoll(640, 60, 200, 160, { c: '#284a3c' }); const P = bend([[60, 176], [200, 174], [300, 180], [334, 198], [300, 220], [190, 232], [60, 240], [-60, 246]]); prints(P, k * 0.95, LAMP, 1.1, 0.028); queue(P, 52, now, { t0: Math.max(0, k * 0.95 - 0.36), t1: k * 0.95, r: 3.9, wide: 12 }); const [x, y] = P(k * 0.95 + 0.02); moses(x, y - 6, 1.5); recall(s, now);
    },
    arms({ s, now }) {
      // 地上一排矛和盾，人一个个过来拿起来，对着山举着
      const k = ramp(s, 0.4, 5); J.day(0.4); J.knoll(330, 52, 250, 172, { c: '#2b4438' }); J.knoll(-120, 90, 250, 172, { c: '#263e36' }); earth(172, '#392f38', SAND, 0.6); for (let n = 0; n < 24; n++) { const x = -190 + n * 34 + RND[n] * 12, y = 204 + RND[n + 30] * 48, a = ramp(s, 0.4 + RND[n + 60] * 2.6, 1.6 + RND[n + 60] * 2.6), rot = lerp(1.45, 0.06, a); M.J.spear(lerp(x - 22, x + 9, a), y + 9, 46, 1, rot); if (n % 2) M.J.shield(x - 11, y + 7, lerp(0.7, 0.62, a)); light(x, lerp(y - 8, y, a), 4.8, LAMP, 1); } say(200, 210, -1.1, now, LAMP, 0.6 * k, 50, 14, 0.5); recall(s, now);
    },
    alone({ s, now }) {
      // 光和摩西留在营地里，没有动；他们自己往黑黑的山上走，离光越来越远
      const k = ramp(s, 0.4, 7); sky(0.9); earth(196, '#2c2638', SAND, 0.4); const f = slope('#1f2c34', 216, 50); earth(256, '#2c2638', SAND, 0.2); for (const [x, y, z] of [[-190, 214, 0.7], [-96, 208, 0.66], [16, 214, 0.74]]) longTent(x, y, z, 0.8); X.pillar(66, 210, 190, 17, now, 0.8); glow(66, 180, 130, 0.4); moses(96, 236, 1.7); X.words(104, 230, lerp(150, 330, k), f(lerp(150, 330, k)) - 4, now, GOLD, 1, 18, 9); for (let n = 0; n < 26; n++) { const x = lerp(130, 400, k) - n * 8 + RND[n] * 5; if (x < 118) continue; const y = f(x) - 5 - RND[n + 30] * 6, a = lerp(1, 0.62, cl((x - 160) / 220)); M.J.spear(x + 5, y + 6, 18, a, 0.1); light(x, y, 3.8, LAMP, a); }
    },
    bees({ s, now }) {
      // 山上冲下来一大群暗红的光，嗡嗡地绕着飞，像一窝蜂；蓝白的人散开往下逃，有的灭了
      const k = ramp(s, 0, 6.8); J.day(0.25); earth(200, '#2f2738', SAND, 0.4); const f = slope('#2a3a36', 226, 44); for (let n = 0; n < 34; n++) { const t = cl(k * 1.1 - RND[n] * 0.15), x = lerp(300, -30, t) + (RND[n + 40] - 0.5) * 130, y = Math.min(222 + RND[n + 80] * 40, f(Math.max(x, 130)) + 14 + RND[n + 80] * 34), dead = RND[n + 120] < 0.24 && k > 0.4 + RND[n + 160] * 0.4; if (dead) gone(120 + RND[n + 200] * 160, 226 + RND[n + 240] * 34, 4); else light(x, y, 4, LAMP, 1); }
      for (let n = 0; n < 70; n++) { const t = cl(k * 1.15 - 0.12 - RND[n + 300] * 0.35), cx = lerp(370, 96, t) + (RND[n + 340] - 0.5) * 150, cy = Math.min(236, f(Math.max(cx, 110)) - 18) + (RND[n + 380] - 0.5) * 60, w = now * (2.4 + RND[n + 420] * 2) + n * 2, x = cx + Math.cos(w) * 15, y = cy + Math.sin(w * 1.4) * 9; const Q = []; for (let q = 0; q < 6; q++) { const v = w - q * 0.2; Q.push([cx + Math.cos(v) * 15, cy + Math.sin(v * 1.4) * 9]); } path(Q); ink(FOE, 0.6, 1.1); J.foe(x, y, 3.2, 1); }
    },
    weep({ s, now }) {
      // 回来的人伏在帐篷前面哭，眼泪落在地上；天上的云合着，一点光也不透下来
      const k = ramp(s, 0.4, 4); sky(0.5); X.cloud(200, 34, 330, 52, now, 0, 1, 44); X.cloud(-170, 40, 200, 48, now, 0, 1, 24, 60); X.cloud(570, 40, 200, 48, now, 0, 1, 24, 120); X.far(150, 0.5); earth(154, '#2a2436', SAND, 0.5); for (const [x, y] of [[-150, 180], [-60, 176], [30, 180], [370, 180], [460, 176], [550, 180]]) longTent(x, y, 0.64, 0.4); [...Array(30)].forEach((_, n) => { const x = 40 + ((n * 61.8) % 320) + RND[n] * 10, y = 200 + RND[n + 40] * 44; light(x, lerp(y - 10, y, k), 4.6, LAMP, 0.85); for (let m = 0; m < 2; m++) { const t = (now * 0.5 + RND[n + m * 40 + 80]) % 1; ell(x + (m ? 3 : -3), y + 7 + t * 15, 1.7, 3); fill(`rgba(150,196,250,${k * Math.sin(Math.PI * t)})`); }  });
    },
    stay({ s, now }) {
      // 加低斯的绿洲：太阳落了，月亮升起，一天又一天；营火的灰越积越多
      const c = Math.min(s, 7.4) / 7.4 * 3.25, d = c % 1, night = cl(Math.sin((d - 0.5) * TAU) * 2 + 0); kadesh(now, { k: 0.55 * (1 - night) }); if (night > 0.02) { g.fillStyle = `rgba(6,9,24,${0.4 * night})`; g.fillRect(L - 300, -400, R - L + 600, 1200); } if (d < 0.52) sun(lerp(60, 360, d / 0.52), 88 - Math.sin((d / 0.52) * Math.PI) * 54, 13, now); else moon(lerp(60, 360, (d - 0.52) / 0.48), 88 - Math.sin(((d - 0.52) / 0.48) * Math.PI) * 50, Math.min(1, (d - 0.52) * 8, (1 - d) * 8)); for (let n = 0; n < 12; n++) { const a = ramp(c, n * 0.26, n * 0.26 + 0.2), x = 70 + n * 26 + (RND[n] - 0.5) * 12, y = 226 + (n % 3) * 13; if (a > 0) { ell(x, y, 9, 3.4); fill(`rgba(120,112,126,${0.85 * a})`); ell(x, y, 4.4, 1.5); fill(`rgba(52,44,58,${a})`); for (const e of [-1, 1]) seg(x - 7 * e, y + 2, x + 6 * e, y - 3, '170,130,104', a, 1.7); } } X.fire(352, 246, 0.8, now, 1); M.mass(200, 206, 170, 8, 26, { r: 3.8, seed: 90, now }); M.mass(352, 254, 46, 6, 9, { r: 4.2, seed: 45, now }); moses(300, 226, 1.5);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
