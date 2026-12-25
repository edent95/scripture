// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 9 章故事版的画面：生来瞎眼的人、泥和西罗亚池、三轮盘问、被赶出去、又被找到。
// 光的说法照第 1 章：耶稣 金，门徒 稍大的蓝白，邻居 蓝白，盘问他的首领（法利赛人等）淡紫。另加：这个人 薄荷绿 BORN，他的父母 浅一点的 KIN（稍大、带一点黄）。
// 没看见之前：他的光是灰的，四周一团黑（blind）。在池子里洗过以后，天、水、树都有了颜色（see 0→1）。
// 三轮盘问分开画：邻居在白天的街上；法利赛人在屋里，门外是白天；第二次叫来是夜里，灯是红的，人围得更紧。
// 第 10–12 章共用的零件也在这里：nineProps(K)。人一多就用 crew()；wolf 狼，slabStone 封洞口的石头，linens 散在地上的裹布，branch 棕榈枝。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, MOSES, PHAR, RND, STONE, WOOD, johnProps } from './john-1.js';

export const BORN = '150,236,210', KIN = '206,226,160', DIM = '126,134,156';

export function nineProps(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const J = johnProps(K), { air, box, curve, fade, folk, ground, haze, house, lamp, olive, one, quad, room, shape, tufts } = J;
  const C = (a, b, k) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], cl(k)))).join(',')})`;
  /** 白天有颜色的天和地：k 0 灰暗，1 全有颜色 */
  const bright = (k, y, c = [70, 104, 84]) => { air(0.12 + 0.72 * k, y + 20); g.fillStyle = C([18, 22, 40], [52, 92, 112], k); path([[L, y], ...Array.from({ length: 40 }, (_, n) => { const x = L + (n / 39) * (R - L); return [x, y - 14 - 13 * Math.sin(x * 0.013 + 1) - 7 * Math.sin(x * 0.031)]; }), [R, y]]); g.closePath(); g.fill(); ink(PALE, 0.5, 1); g.fillStyle = C([20, 24, 42], c, k); g.fillRect(L, y, R - L, 600); seg(L, y, R, y, STONE, 0.5, 1); };
  /** 看不见的人：灰的光，四周一团黑。a 黑有多重 */
  const blind = (x, y, now, a = 1, r = 6, big = 1) => { if (a > 0.01) { for (const q of [1, 0.7]) haze(x, y, 118 * big * q, 96 * big * q, 1.9 * a, '3,4,10'); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 20], t = u * TAU + now * 0.05 * (n % 2 ? 1 : -1), q = (20 + v * 34) * big; g.beginPath(); g.ellipse(x, y, q, q * 0.82, 0, t, t + 0.7 + v * 0.5); ink('92,104,146', 0.42 * a, 1); } } one(x, y, DIM, r, a, now); };
  const born = (x, y, now, r = 6.8, a = 1) => { haze(x, y, r * 7, r * 5.4, 0.5 * a, BORN); one(x, y, BORN, r, a, now); };
  /** 一群人：[[x, y], …]，大小不一 */
  const crew = (pts, c, now, r = 5, a = 1) => pts.forEach(([x, y], n) => one(x, y + Math.sin(now * 0.8 + n * 1.7) * 0.7, c, r * (0.88 + RND[n + 9][0] * 0.26), a, now));
  /** 和好的泥：地上一小片湿透的土，平平地摊着，边上不齐，面上有一道水光。stir 还在和 */
  const mud = (x, y, k, stir = 0, now = 0) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(k, k); const Q = (d, c) => { g.beginPath(); for (let n = 0; n <= 36; n++) { const t = (n / 36) * TAU, q = 1 + 0.1 * Math.sin(t * 3 + 1) + 0.07 * Math.sin(t * 5 + 2) + 0.03 * stir * Math.sin(now * 4 + t * 2); g.lineTo(Math.cos(t) * 40 * q * d, Math.sin(t) * 12 * q * d); } g.closePath(); fill(c); }; Q(1.16, 'rgba(38,26,24,0.75)'); Q(1, '#553b2e'); Q(0.72, '#6b4b39'); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 15], t = a * TAU, q = 0.3 + c * 0.6; ell(Math.cos(t) * 40 * q, Math.sin(t) * 12 * q, 1.3, 0.8); fill(n % 2 ? '#8f6f56' : '#33231f'); } g.beginPath(); g.ellipse(0, 0, 25, 6.6, 0, 3.5, 5.3); ink('214,226,240', 0.8, 1.5); g.beginPath(); g.ellipse(4, 1, 15, 3.6, 0, 0.3, 1.5); ink('214,226,240', 0.45, 1.2); }); };
  /** 抹在光上的泥：三道指头抹过的湿泥痕 */
  const daub = (x, y, r, a = 1) => fade(a, () => { for (const [e, w, t] of [[-0.42, 1.05, -0.1], [0.02, 1.25, 0.06], [0.46, 1, -0.04]]) at(x, y + e * r, t, () => { shape([[-w * r, 0], [-w * r * 0.5, -r * 0.3, 0, -r * 0.2], [w * r * 0.6, -r * 0.26, w * r * 1.1, 0], [w * r * 0.5, r * 0.26, 0, r * 0.2], [-w * r * 0.6, r * 0.26, -w * r, 0]]); g.closePath(); fill('#8f6040'); ink('60,38,28', 0.8, 0.9); }); });
  /** 他们说的「罪」：一团发红的黑影，边上不清楚，慢慢地动 */
  const pall = (x, y, k, now, a = 1) => fade(a, () => { haze(x, y, 84 * k, 60 * k, 1.8, '150,34,40'); for (let n = 0; n < 5; n++) { const t = n * 1.26 + now * 0.25; haze(x + Math.cos(t) * 22 * k, y + Math.sin(t) * 13 * k, 40 * k, 28 * k, 1.5, '10,4,10'); } haze(x, y, 34 * k, 24 * k, 2, '8,3,8'); });
  /** 摆在地上讨饭用的草席和陶碗 */
  const begs = (x, y, k = 1) => { J.mat(x, y, 30 * k); J.bowl(x + 38 * k, y + 2 * k, 0.62 * k, 0); };
  /** 白天的街：一排平顶房子。k 有几成颜色 */
  const street = (now, k = 1) => { bright(k, 150, [106, 98, 92]); for (const [x, q, st] of [[-290, 1.06, 1], [-150, 1, 0], [-22, 1.1, -1], [112, 0.98, 0], [240, 1.08, 0], [376, 1, 1], [520, 1.1, 0], [660, 1, -1], [790, 1, 0]]) house(x, 186, q, now, { stair: st, lit: 0.12, c: ['#4d5a76', '#5c5a68', '#46587a'][Math.abs(x) % 3] }); olive(178, 194, 0.8, now); olive(-92, 196, 0.9, now); olive(452, 194, 0.9, now); g.fillStyle = C([26, 28, 46], [112, 98, 86], k); g.fillRect(L, 196, R - L, 500); seg(L, 196, R, 196, STONE, 0.6, 1.1); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 20]; ell(L + a * (R - L), 202 + c * 88, 3 + d * 5, 1.1 + d); ink(STONE, 0.3, 0.8); } };
  /** 盘问的屋子：沿墙一条石凳，墙上放灯的龛。night 0 白天，1 夜里 */
  const hall = (now, night = 0, open = 1) => { room(now, { FY: 178, door: 344, open: open * (1 - night) }); if (night) { g.fillStyle = `rgba(40,8,16,${0.42 * night})`; g.fillRect(L, -400, R - L, 1100); if (open) { box(320, 87, 48, 90, '#0a1022', STONE, 1, 2); for (const [u, v] of [[330, 102], [346, 118], [357, 98]]) { ell(u, v, 1.1, 1.1); fill('rgba(214,224,248,0.9)'); } } } else haze(344, 190, 150, 60, 0.9 * open); box(L, 160, 302 - L, 9, '#59607c', STONE, 0.9, 1.1); box(L, 169, 302 - L, 12, '#39425f', STONE, 0.7, 1); box(388, 160, R - 388, 9, '#59607c', STONE, 0.9, 1.1); box(388, 169, R - 388, 12, '#39425f', STONE, 0.7, 1); for (const x of [-250, -110, 36, 158, 266, 470, 610]) { shape([[x - 12, 122], [x - 12, 98], [x + 12, 98], [x + 12, 122]]); g.closePath(); fill('#0d1328'); ink(STONE, 0.8, 1.2); lamp(x - 2, 118, now, night ? 1 : 0, 0.8); if (night) haze(x, 112, 90, 70, 0.7, '226,110,88'); } };
  /** 狼，头朝右，脚在 y=0（和创世记第 49 章同一个样子） */
  const wolf = (x, y, k, t, run = 1, head = 0) => at(x, y, 0, () => { g.scale(k, Math.abs(k)); const B = '#4c556e', E = '214,226,244'; for (const [lx, ph, o] of [[-24, 0, 0.6], [18, 2.6, 0.6], [-29, 0.8, 1], [24, 3.4, 1]]) { const w = Math.sin(t + ph) * 13 * run; shape([[lx, -26], [lx + (lx < 0 ? -5 : 2) + w * 0.4, -14, lx + w, 0]]); ink(E, o, 5); shape([[lx, -26], [lx + (lx < 0 ? -5 : 2) + w * 0.4, -14, lx + w, -1]]); ink('76,85,110', 1, 2.8); seg(lx + w, 0, lx + w + 5, 0, E, o, 2.4); }
    shape([[-33, -40], [-48, -44, -62, -32], [-74, -22, -80, -24], [-70, -12, -54, -18], [-42, -24, -32, -28]]); g.closePath(); fill(B); ink(E, 1, 1.4); shape([[-36, -34], [-36, -46, -20, -46], [4, -48, 22, -46], [34, -44, 36, -30], [30, -18, 14, -22], [-8, -22, -20, -25], [-34, -20, -36, -34]]); g.closePath(); fill(B); ink(E, 1, 1.6);
    at(24, -42, head, () => { shape([[-12, 14], [-10, -6, 6, -16], [8, -27, 12, -31], [15, -24, 17, -18], [20, -24, 23, -28], [25, -20, 25, -15], [36, -12, 47, -5], [48, -1, 45, 1], [34, 3, 26, 3], [16, 8, 10, 18]]); g.closePath(); fill(B); ink(E, 1, 1.5); path([[45, 1], [34, -1.4], [26, 0]]); ink(E, 0.9, 1); ell(46, -4, 2, 1.7); fill('#0a0c16'); ell(27, -10, 1.6, 1.2); fill('#ffe29e'); for (const [u, v] of [[-6, 4], [-1, 8], [4, 12]]) seg(u, v, u + 5, v + 5, E, 0.6, 1); }); for (let n = 0; n < 9; n++) seg(-26 + n * 6.4, -44, -29 + n * 6.4, -38, E, 0.5, 0.9); });
  /** 石头：手里拿着、扔过来的粗石块 */
  const rock = (x, y, r, n = 0) => { const pts = []; for (let m = 0; m < 9; m++) { const t = (m / 9) * TAU, q = r * (0.82 + RND[n * 9 + m][0] * 0.32); pts.push([x + Math.cos(t) * q, y + Math.sin(t) * q * 0.82]); } g.beginPath(); pts.forEach((q, m) => { const w = pts[(m + 1) % 9], u = [(q[0] + w[0]) / 2, (q[1] + w[1]) / 2]; if (!m) g.moveTo(...u); else g.quadraticCurveTo(...q, ...u); }); g.closePath(); fill('#6d6a74'); ink(STONE, 1, 1.4); for (let m = 0; m < 4; m++) { const [a, b] = RND[n * 5 + m + 40]; ell(x + (a - 0.5) * r, y + (b - 0.5) * r * 0.8, 1.1, 0.9); fill('rgba(236,226,200,0.7)'); } };
  return { ...J, C, begs, blind, born, bright, crew, daub, hall, mud, pall, rock, street, wolf };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('耶稣走过的时候', 'seat', 7, { in: 1 }),
  b('是谁犯了罪', 'seat', 7, { in: 1, ask: 1 }),
  b('不是他犯了罪', 'seat', 7, { in: 1, ask: 1, lift: 1 }),
  b('趁着白天', 'field', 8),
  b('是世界的光', 'world', 7),
  b('往地上吐了唾沫', 'mix', 7),
  b('抹在那人的眼睛上，对他说', 'smear', 7.5),
  b('那人就去洗了', 'pool', 7, { in: 1 }),
  b('回来的时候，他能看见了', 'pool', 8, { in: 1, see: 1 }),
  b('还有以前常见他讨饭的人', 'nbr', 6.5, { come: 1 }),
  b('有的说：「是他。」', 'nbr', 6.5, { come: 1, split: 1, z: 1 }),
  b('他自己说：「是我。」', 'nbr', 6, { come: 1, split: 1, me: 1 }),
  b('那个叫耶稣的人和了泥', 'recall', 8),
  b('他说：「我不知道。」', 'gone', 6.5),
  b('带到法利赛人那里', 'h1', 6.5, { in: 1, first: 1 }),
  b('开他眼睛的那一天', 'sabbath', 7.5),
  b('他把泥放在我的眼睛上，我洗了', 'h1', 6.5, { in: 1, tell: 1 }),
  b('他们当中就起了分裂', 'h1', 7, { in: 1, split: 1 }),
  b('是个先知', 'h1', 6.5, { in: 1, split: 1, proph: 1 }),
  b('就把他的父母叫来', 'kin', 6.5, { come: 1, first: 1 }),
  b('我们知道这是我们的儿子', 'kin', 7, { come: 1, tie: 1 }),
  b('他已经成年了', 'kin', 7, { come: 1, back: 1 }),
  b('把他赶出会堂', 'syn', 7.5),
  b('第二次把那个', 'h2', 6.5, { tight: 1, first: 1 }),
  b('我只知道一件事', 'once', 8),
  b('难道你们也想作', 'h2', 6.5, { tight: 1, back: 1 }),
  b('我们是摩西的门徒', 'moses', 7.5),
  b('你们竟不知道他是从哪里来的', 'whence', 7),
  b('只有敬畏上帝', 'heard', 7.5),
  b('从古到今', 'ages', 8),
  b('你整个人都生在罪里', 'h2', 6.5, { tight: 1, press: 1 }),
  b('他们就把他赶了出去', 'out', 7.5, { cast: 1 }),
  b('就去找他', 'out', 7, { cast: 1, seek: 1 }),
  b('先生，他是谁', 'face', 6, {}),
  b('现在和你说话的就是他', 'face', 7, { known: 1 }),
  b('主啊，我信', 'face', 7, { known: 1, bow: 1, z: 1 }),
  b('让看不见的能看见', 'swap', 8.5),
  b('难道我们也是瞎眼的吗', 'claim', 6, {}),
  b('你们的罪就还在', 'claim', 8, { stay: 1 }),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { seat: { in: 0, ask: 0, lift: 0 }, pool: { in: 0, see: 0 }, nbr: { come: 0, split: 0, me: 0, z: 0 }, h1: { in: 0, tell: 0, split: 0, proph: 0 }, kin: { come: 1, tie: 0, back: 0 }, h2: { tight: 0, back: 0, press: 0 }, out: { cast: 0, seek: 0 }, face: { known: 0, bow: 0, z: 0 }, claim: { stay: 0 } });

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K;
  const N = nineProps(K), { C, begs, bird, blind, daub, pall, born, bowl, box, bright, crew, crown, curve, day, fade, far, figTree, folk, glow, ground, hall, haze, house, jerusalem, jesus, lamp, mat, mud, olive, one, pool, prints, quad, reeds, rings, road, say, scroll, shape, street, sun, tufts, village } = N;
  /** 西罗亚池：石头砌的长方池子，一级一级宽台阶下到水里。k 有几成颜色 */
  const siloam = (now, k) => { bright(k, 128, [84, 116, 82]); jerusalem(268, 128, 0.5, now, { lit: 0.25 + 0.4 * k }); if (k > 0.02) fade(k, () => { sun(64, 24, 14, now); for (const [x, y] of [[120, 50], [146, 40], [330, 24]]) bird(x + Math.sin(now * 0.5 + x) * 6, y, 0.7, now * 5 + x); }); tufts(134, 24, now, 60, k > 0.4 ? '150,214,140' : '120,130,150'); K.palm(24, 152, 74, 0.5 + 0.5 * k); K.palm(-120, 152, 84, 0.5 + 0.5 * k); K.palm(484, 152, 80, 0.5 + 0.5 * k); fade(0.25 + 0.75 * k, () => { figTree(378, 156, 0.62, now, 0); olive(-60, 152, 1, now); olive(580, 152, 1.1, now); });
    if (k > 0.02) for (let n = 0; n < 46; n++) { const [a, c, d] = RND[n + 70], x = L + a * (R - L), y = 136 + c * 18, q = ramp(k, d * 0.6, d * 0.6 + 0.4); ell(x, y, 2.6 * q, 2.4 * q); fill(['#e0607a', '#f0c050', '#e8e4f4', '#b48ae0'][n % 4]); }
    for (let n = 0; n < 5; n++) { const y = 156 + n * 10; g.fillStyle = C([44 + n * 4, 48 + n * 4, 68 + n * 4], [150 - n * 9, 132 - n * 8, 112 - n * 7], k); g.fillRect(L, y, R - L, 11); seg(L, y, R, y, STONE, 0.75, 1.1); for (let m = 0; m < 30; m++) { const x = L + ((m * 41 + n * 17) % (R - L)); seg(x, y + 1, x, y + 9, '40,40,56', 0.35, 0.8); } }
    g.save(); g.beginPath(); g.rect(L, 206, R - L, 500); g.clip(); pool(206, now, C([20, 28, 48], [44, 128, 176], k), 0.7); if (k > 0.05) for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 190], x = L + a * (R - L), y = 214 + c * 70, w = (5 + c * 10) * (0.5 + 0.5 * Math.sin(now * 2 + n * 2)); seg(x - w, y, x + w, y, '244,250,255', 0.75 * k, 1.2); } g.restore(); };
  const RINGP = [[-70, 26], [-46, 48], [-6, 58], [36, 50], [66, 30], [-84, -2], [84, 0]];
  const synagogue = (x, y, k, open) => at(x, y, 0, () => { g.scale(k, k); box(-92, -92, 184, 92, '#3a4260', STONE, 1, 1.6); for (let q = -84, m = 0; q < 0; q += 12, m++) { seg(-92, q, 92, q, STONE, 0.2, 0.7); for (let e = -92 + (m % 2) * 14; e < 92; e += 28) seg(e, q, e, Math.min(0, q + 12), STONE, 0.16, 0.7); } for (let e = -84; e < 90; e += 15) { ell(e, -84, 2.8, 2.8); fill('#7a5a3a'); ink(WOOD, 0.9, 0.8); } seg(-97, -93, 97, -93, STONE, 1, 3.4); for (const e of [-66, 48]) { box(e, -64, 17, 13, 'rgba(255,206,122,0.95)', GOLD, 0.9, 1.1); } box(-24, -62, 48, 62, '#080c18'); const q = g.createLinearGradient(0, -62, 0, 0); q.addColorStop(0, `rgba(196,140,76,${open})`); q.addColorStop(1, `rgba(255,226,158,${open})`); box(-24, -62, 48, 62, q, STONE, 1, 2); const w = 48 * (1 - open * 0.84); box(-24, -62, w, 62, '#5a4430', WOOD, 1, 1.4); for (let n = 1; n < 5; n++) seg(-24 + (w * n) / 5, -60, -24 + (w * n) / 5, -2, '30,20,18', 0.8, 1); for (const e of [-50, -16]) box(-24, e, w, 5, '#4a3626', WOOD, 0.9, 0.9); box(-32, -72, 64, 10, '#59607c', STONE, 1, 1.3); for (let n = 0; n < 3; n++) box(-34 - n * 10, n * 5, 68 + n * 20, 5, '#4a5170', STONE, 0.9, 0.9); });
  /** 一条石砌的门洞的房子正面，夜里：门开、门关 */
  const doorway = (now, open) => { sky(1); hills(130, L, R, 0.7); K.moon(70, 26, 0.9); ground(150, '#181f3a'); for (const x of [-250, -120, 480, 610]) house(x, 184, 1, now, { stair: 0, lit: 0.4 }); synagogue(290, 196, 1.12, open); };

  return {
    seat({ s, now, p }) {
      bright(0.16, 128); village(40, 140, 0.42, 0.4, now); const P = curve([-120, 226], [40, 214], [220, 256], [540, 226]); road(P, 40, 46); tufts(140, 60, now, 60, '110,124,150'); olive(342, 178, 1.15, now); g.fillStyle = 'rgba(6,8,18,0.3)'; g.fillRect(L, -400, R - L, 1100);
      const x = lerp(-30, 128, p.in); prints((t) => [lerp(-60, x, t), 226], 1, GOLD, 1.1, 0.06); for (const [dx, dy] of [[-36, 12], [-58, -8], [-78, 14]]) one(x + dx, 224 + dy, LAMP, 5.2, 1, now); begs(272, 232);
      blind(274, 214, now, 1, 6.6, 1.15); haze(274, 214, 70 * p.lift, 50 * p.lift, 0.8 * p.lift); one(274, 214, DIM, 6.6, 1, now);
      if (p.ask > 0.02) { for (const [e, y] of [[232, 158], [262, 150]]) one(e, y, KIN, 5.6, 0.85 * p.ask, now); const up = p.lift; for (const [n, e, y] of [[0, 274, 196], [1, 230, 142], [2, 262, 134]]) { const t = ramp(s, 1.2 + n * 0.9, 2.6 + n * 0.9), v = up > 0.01 ? 1 : t; pall(e + up * (n - 1) * 60, y - up * 170, 0.5, now + n, v * p.ask * (1 - up)); } if (up < 0.4) for (const [dx, dy] of [[-36, 12], [-58, -8]]) say(x + dx, 224 + dy, -0.3, now, LAMP, p.ask * (1 - up * 2.4), 40, 10, 0.4); }
      jesus(x, 224, now, 8.4); if (p.lift > 0.1) { say(x, 224, -0.06, now, GOLD, p.lift, 110, 15, 0.22); for (let n = 0; n < 24; n++) { const [a, c] = RND[n + 60], q = (now * 0.2 + a) % 1; ell(274 + (c - 0.5) * 60, 214 - q * 44, 1.5, 1.7); fill(`rgba(${HOLY},${p.lift * Math.sin(Math.PI * q)})`); } }
    },
    field({ s, now }) {
      // 白天在地里做工；日头落下去，黑暗从右边漫过来，漫到哪里，哪里的人就停了工
      const k = ramp(s, 1.2, 7.4); bright(lerp(0.9, 0.12, k), 142, [128, 112, 66]); sun(lerp(70, 40, k), lerp(34, 146, k), 15, now, 1 - ramp(k, 0.86, 1)); { g.fillStyle = C([20, 24, 42], [120, 106, 66], 1 - k); g.fillRect(L, 142, R - L, 500); } const edge = lerp(560, 150, k);
      for (let r = 0; r < 5; r++) for (let n = 0; n < 34; n++) { const [a, c] = RND[(n + r * 34) % 300], x = L + 10 + n * 37 + a * 16, y = 164 + r * 24, cut = r > 1 && (n + r) % 3 === 0; if (cut) { K.bale(x, y, 15, 9, 0.9); continue; } N.plant('wheat', x, y, 0.95 + c * 0.25, now, a * 6); if (x < edge) for (const [u, v] of [[-8, -22], [0, -30], [8, -25]]) { ell(x + u, y + v, 2.2, 4.4, u * 0.03); fill('#e8c468'); } }
      for (const [x0, y, n] of [[48, 186, 0], [104, 236, 1], [168, 200, 2], [226, 246, 3], [286, 190, 4], [340, 232, 5], [-90, 222, 6], [450, 210, 7]]) { const on = x0 < edge, x = x0 + (on ? Math.sin(now * 0.9 + n) * 7 : 0); seg(x + 5, y + 6, x + 14, y - 6 + (on ? Math.sin(now * 3 + n) * 5 : 9), WOOD, on ? 1 : 0.6, 1.8); shape([[x + 14, y - 6 + (on ? Math.sin(now * 3 + n) * 5 : 9)], [x + 24, y - 12, x + 22, y + 2]]); ink('226,232,246', on ? 1 : 0.5, 1.8); one(x, y, on ? LAMP : DIM, 5.4, on ? 1 : 0.8, now); }
      for (let n = 0; n < 6; n++) { const q = g.createLinearGradient(edge - 30, 0, edge + 150, 0); q.addColorStop(0, 'rgba(4,6,16,0)'); q.addColorStop(1, 'rgba(4,6,16,0.19)'); g.fillStyle = q; g.fillRect(edge - 30, -400, R - edge + 60, 1100); }
    },
    world({ s, now }) {
      const k = ramp(s, 0.6, 5.4); sky(1 - 0.5 * k); hills(150, L, R, 0.9); ground(156, C([18, 24, 44], [46, 62, 84], k)); glow(200, 74, lerp(0.12, 0.95, k), now, 190); jesus(200, 74, now, lerp(7, 11, k), 1, 3);
      [[60, 196, 0.5, 0], [334, 200, 0.52, 2], [-110, 216, 0.6, 3], [500, 216, 0.6, 1], [196, 236, 0.5, 5]].forEach(([x, y, q, n]) => { const t = ramp(s, 1.4 + n * 0.5, 3 + n * 0.5); haze(x, y - 20, 110 * t, 60 * t, 0.9 * t); village(x, y, q, 0.05 + 0.95 * t, now, n); }); for (let n = 0; n < 24; n++) { const [a, c, d] = RND[n + 60], x = -80 + a * 560, y = 214 + c * 50, t = ramp(s, 2 + c * 2, 3.6 + c * 2); folk(x, y, 1 - t * 0.9, 3.4, DIM); light(x, y, 3.4 + d, '255,232,176', t); }
    },
    mix({ s, now }) {
      // 一滴唾沫落在土上，土慢慢和成了泥
      bright(0.16, 118); g.fillStyle = '#4a3a34'; g.fillRect(L, 172, R - L, 500); seg(L, 172, R, 172, '214,170,120', 0.8, 1.4); for (let n = 0; n < 110; n++) { const [a, c, d] = RND[n + 90], x = L + a * (R - L), y = 180 + c * 104; ell(x, y, 1.2 + d * 3, 0.8 + d * 1.6); fill(d > 0.5 ? '#6a5442' : '#33272a'); }
      const k = ramp(s, 1.7, 6); haze(178, 230, 200, 90, 0.9); for (let n = 0; n < 3; n++) { const q = cl((s - 0.5 - n * 0.55) / 0.8); if (q > 0 && q < 1) { ell(150 + q * 18, lerp(112, 226, q * q), 3, 4.6); fill('rgba(206,232,255,1)'); } } ell(176, 234, 64, 15); fill('rgba(34,22,22,0.6)'); mud(176, 232, 0.4 + 1.7 * k, 1, s); jesus(146, 96, now, 11, 1, 3);
      blind(338, 218, now, 1, 8, 1); 
    },
    smear({ s, now }) {
      // 泥盖在那点灰光上；远处，一条小路通到池子
      const k = ramp(s, 0.6, 3.2), w = ramp(s, 3.8, 6.8); bright(0.16, 128); quad([[36, 158], [150, 158], [178, 178], [14, 178]], C([24, 30, 50], [44, 120, 170], w), STONE, 0.5 + 0.5 * w, 1.4); for (let n = 0; n < 4; n++) seg(40 - n * 4, 162 + n * 4, 152 + n * 4, 162 + n * 4, LAMP, 0.25 + 0.5 * w, 0.9); haze(96, 168, 130 * w, 40 * w, w, '120,190,240'); const P = curve([232, 246], [180, 268], [130, 230], [98, 182]); road(P, 26, 7, 0.4 + 0.6 * w); if (w > 0.02) prints(P, w, HOLY, 1, 0.09);
      blind(258, 214, now, 1, 15, 1.35); one(258, 214, DIM, 15, 1, now); daub(lerp(330, 258, k), lerp(150, 214, k), lerp(9, 14, k)); jesus(lerp(352, 356, k), lerp(134, 156, k), now, 11, 1, 3); if (w > 0.02) say(356, 156, Math.PI - 0.5, now, GOLD, w, 60, 16, 0.4);
    },
    pool({ s, now, p }) {
      const k = p.see; siloam(now, k); const t = p.in, x = lerp(330, 196, t), y = lerp(146, 218, t); if (k < 0.98) { g.fillStyle = `rgba(4,6,14,${0.12 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100); }
      for (let n = 0; n < 5; n++) { const q = lerp(0.1, 0.9, n / 5); if (q < t) { ell(lerp(330, 196, q), lerp(150, 206, q), 3, 1.6); fill(`rgba(${k > 0.4 ? BORN : DIM},0.8)`); } } if (t > 0.8) for (let n = 0; n < 3; n++) { const q = (now * 0.3 + n / 3) % 1; ell(x, y + 5, 14 + q * 70, 4 + q * 16); ink(LAMP, 0.85 * (1 - q) * (t - 0.8) * 5, 1.4); }
      const r = lerp(8, 10, k); if (k < 0.98) fade(1 - k, () => blind(x, y, now, 1, r, 1.25)); if (k > 0.02) { haze(x, y, 160 * k, 90 * k, 1.1 * k, BORN); born(x, y, now, r, k); rings(x, y, k, BORN, 3, 15, now); } if (k < 0.5 && t > 0.8) { daub(x, y, r, 1 - ramp(s, 3.4, 6)); for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 7], q = ramp(s, 3.2 + c, 5.8 + c); if (q > 0 && q < 1) { ell(x + (a - 0.5) * 80 * q, y + 8 + q * 26, 2.8 * (1 - q * 0.6), 1.7); fill('#7a5a3e'); } } }
    },
    nbr({ s, now, p }) {
      push(p.z, 208, 222, 1.42); street(now, 0.8); begs(196, 214, 0.9); const c = p.come, e = p.split, x = 200, y = lerp(240, 236, c); if (p.me > 0.02) { haze(x, y, 200 * p.me, 90 * p.me, 1.2 * p.me, BORN); }
      const P = [[-64, -16], [-44, 22], [-88, 10], [-70, 38], [-108, -10], [62, -14], [46, 24], [90, 8], [74, 36], [112, -8]]; P.forEach(([dx, dy], n) => { const d = n < 5 ? -1 : 1, u = ramp(s, n * 0.12, 2.4 + n * 0.12), q = c < 0.99 ? c * u : 1; one(x + lerp(dx * 3.4, dx, q) + d * e * 44, y + dy, LAMP, 4.6 + RND[n][0], 1, now); }); if (e > 0.05) { for (const [dx, dy] of [[-126, -16], [-106, 22]]) say(x + dx, y + dy, -0.1, now, '190,240,210', e, 26, 10, 0.45); for (const [dx, dy] of [[124, -14], [108, 24]]) say(x + dx, y + dy, Math.PI + 0.1, now, '236,170,150', e, 26, 10, 0.45); { const a = e * (1 - p.me); g.setLineDash([3, 3]); ell(x + 56, y, 8, 8); ink(BORN, 0.9 * a, 1.4); g.setLineDash([]); one(x + 56, y, BORN, 5, 0.3 * a, now); } }
      born(x, y, now, lerp(7, 9.4, p.me)); rings(x, y, p.me, BORN, 3, 15, now);
    },
    recall({ s, now }) {
      // 他一件一件说给他们听：泥，池子，看见
      const a = ramp(s, 0.3, 1.8), c = ramp(s, 2.4, 4), d = ramp(s, 4.8, 6.6); street(now, 0.8); g.fillStyle = 'rgba(12,14,30,0.45)'; g.fillRect(L, -400, R - L, 1100); fade(a, () => { haze(76, 150, 90, 70, 1); jesus(76, 118, now, 7.6, 1, 2); ell(76, 176, 46, 10); fill('rgba(40,26,24,0.9)'); mud(76, 172, 1.35, 0, 1); });
      fade(c, () => { for (let n = 0; n < 3; n++) quad([[152 + n * 8, 134 + n * 9], [248 - n * 8, 134 + n * 9], [252 - n * 8, 143 + n * 9], [148 + n * 8, 143 + n * 9]], C([110, 100, 96], [80, 78, 84], n / 3), STONE, 1, 1); quad([[168, 160], [232, 160], [250, 184], [150, 184]], '#2c7fae', STONE, 1, 1.4); for (let n = 0; n < 4; n++) seg(168 - n * 4, 165 + n * 5, 230 + n * 4, 165 + n * 5, LAMP, 0.7, 1); one(200, 160, DIM, 6.4, 1, now); });
      fade(d, () => { haze(326, 150, 100, 80, 1.1, BORN); sun(300, 106, 9, now); figTree(340, 182, 0.62, now, 0.4); for (let n = 0; n < 7; n++) { ell(286 + n * 11, 184 + (n % 2) * 4, 2.8, 2.6); fill(['#e0607a', '#f0c050', '#e8e4f4'][n % 3]); } born(300, 166, now, 7); });
      born(200, 236, now, 8); say(200, 236, -Math.PI / 2, now, BORN, 1, 34, 13, 0.7); crew([[126, 246], [154, 264], [246, 264], [276, 246], [96, 262], [306, 262]], LAMP, now, 4.8);
    },
    gone({ s, now }) {
      // 脚印往远处去，人已经不在那里
      const k = ramp(s, 0.3, 5.4); bright(0.75, 140, [100, 102, 84]); village(250, 150, 0.4, 0.2, now); tufts(150, 110, now, 70, '160,214,140'); olive(70, 190, 1.1, now); olive(350, 214, 1.2, now); const P = curve([170, 300], [250, 226], [150, 190], [246, 146]); road(P, 40, 6); prints(P, k, GOLD, 1.2, 0.06); for (const [x, y, n] of [[96, 236, 0], [66, 256, 1], [118, 262, 2]]) { one(x, y, LAMP, 5, 1, now); if (!n) say(x, y, -0.4, now, LAMP, 1 - k, 40, 10, 0.4); } born(152, 240, now, 8.4);
    },
    h1({ s, now, p, B }) {
      hall(now, 0, 1); const i = B.p.first ? ramp(s, 0.2, 4) : 1, x = lerp(344, 196, i), y = lerp(176, 232, i), e = p.split; if (e > 0.05) { const cx = 200; for (const [w, c] of [[9, '6,8,18'], [1.2, STONE]]) { shape([[cx + 4, 182], [cx - 8, 192], [cx + 5, 202], [cx - 14, 214], [cx - 40, 224], [cx - 34, 244], [cx - 52, 262], [cx - 44, 300]]); ink(c, e * (w > 5 ? 1 : 0.5), w); } }
      const S = [[56, 154], [92, 154], [128, 154], [72, 206], [112, 212], [232, 154], [268, 154], [300, 206], [262, 212], [36, 226]]; S.forEach(([a, c], n) => { const d = a < 190 ? -1 : 1; one(a + d * e * 14, c, PHAR, 5.6 + RND[n][1], 1, now); if (e > 0.1 && p.proph < 0.5 && (n === 4 || n === 8)) say(a + d * e * 14, c, d < 0 ? -0.1 : Math.PI + 0.1, now, d < 0 ? '240,140,130' : PHAR, e, 40, 10, 0.4); });
      if (i < 0.99) for (const [dx, dy] of [[20, 10], [28, -6]]) one(x + dx, y + dy, LAMP, 4.6, 1 - ramp(s, 3.4, 5), now); born(x, y, now, 8);
      if (p.tell > 0.02) { const t = p.tell * ramp(s, 0.4, 2), u = p.tell * ramp(s, 2.4, 4); fade(t, () => mud(x - 62, y + 24, 0.95, 0, 1)); fade(u, () => { bowl(x + 62, y + 34, 1.5, 1, '96,170,230'); }); say(x, y, -Math.PI / 2, now, BORN, p.tell, 30, 13, 0.6); }
      if (p.proph > 0.02) { haze(200, 106, 120 * p.proph, 70 * p.proph, p.proph); fade(p.proph, () => { scroll(200, lerp(170, 104, p.proph), 92, 44, 1, 1, 3); jesus(276, lerp(176, 104, p.proph), now, 7.6, 1, 2); }); }
    },
    sabbath({ s, now }) {
      // 安息日：太阳底下农具都靠着墙歇着，磨也停了；只有一坨和好的泥
      const k = ramp(s, 2.6, 5.6); street(now, 0.7); g.fillStyle = '#5a6078'; g.fillRect(L, 116, R - L, 84); for (let y = 126, m = 0; y < 200; y += 13, m++) { seg(L, y, R, y, STONE, 0.22, 0.7); for (let x = L + (m % 2) * 18; x < R; x += 36) seg(x, y, x, Math.min(200, y + 13), STONE, 0.18, 0.7); } seg(L, 116, R, 116, STONE, 1, 3); g.fillStyle = '#54483f'; g.fillRect(L, 200, R - L, 500); seg(L, 200, R, 200, STONE, 0.8, 1.2);
      at(74, 210, 0.22, () => { seg(0, 0, 0, -82, WOOD, 1, 4.6); quad([[-3, -82], [22, -76], [24, -68], [-3, -72]], '#7d8496', LAMP, 1, 1.4); }); at(14, 252, 0, () => { seg(0, 0, 30, -5, WOOD, 1, 5); shape([[30, -5], [66, -30, 92, 4], [66, -16, 34, 0]]); g.closePath(); fill('#7d8496'); ink(LAMP, 1, 1.5); }); { ell(300, 214, 40, 12); fill('#4a4b5a'); ink(STONE, 1, 1.5); box(260, 196, 80, 18, '#4a4b5a'); seg(260, 196, 260, 214, STONE, 1, 1.5); seg(340, 196, 340, 214, STONE, 1, 1.5); ell(300, 196, 40, 12); fill('#63657a'); ink(STONE, 1, 1.6); ell(300, 194, 6, 2.4); fill('#22253a'); seg(326, 194, 326, 176, WOOD, 1, 4); } K.jar(362, 220, 34, 1); N.net(-60, 226, 0.8); K.jar(470, 218, 40, 1);
      ell(196, 246, 60 * k + 20, 15); fill('rgba(28,18,20,0.75)'); haze(196, 238, 130 * k, 60 * k, 1.1 * k); mud(196, 240, 0.5 + 1.0 * k, 1 - ramp(s, 5.4, 6), s); jesus(150, 222, now, 7.8, k, 1); for (const [x, y] of [[282, 250], [306, 262], [262, 266]]) one(x, y, PHAR, 5.4, k, now); if (k > 0.2) say(282, 250, Math.PI + 0.1, now, PHAR, k, 40, 10, 0.4);
    },
    kin({ s, now, p, B: W }) {
      hall(now, 0, 1); const S = [[60, 154], [96, 154], [132, 154], [168, 154], [40, 206], [74, 214]]; crew(S, PHAR, now, 6); const c = W.p.first ? ramp(s, 0.8, 5) : 1, u = p.back, A = [lerp(344, 232, c) + u * 66, lerp(178, 206, c) - u * 6], B = [lerp(364, 262, c) + u * 74, lerp(184, 224, c) + u * 2], M = [152, 242]; if (p.tie > 0.02) { haze(204, 226, 150 * p.tie, 70 * p.tie, p.tie, KIN); for (const Q of [A, B]) for (let n = 1; n < 9; n++) { const t = n / 9; if (p.back < 0.01 && t > ramp(s, 0.8, 5)) continue; ell(lerp(Q[0], M[0], t), lerp(Q[1], M[1], t) + Math.sin(Math.PI * t) * 10, 1.9, 1.9); fill(`rgba(${KIN},${0.95 * p.tie})`); } } one(...A, KIN, 7, 1, now); one(...B, KIN, 6.4, 1, now); born(M[0], M[1], now, 8); say(96, 154, 0.5, now, PHAR, (1 - p.tie) * (1 - u) * c, 90, 14, 0.4); if (u > 0.02) { say(A[0], A[1], Math.PI - 0.2, now, KIN, u, 110, 13, 0.24); prints((t) => [lerp(240, A[0], t), lerp(222, A[1] + 10, t)], u, KIN, 1, 0.14); rings(M[0], M[1], u, BORN, 2, 14, now); }
    },
    syn({ s, now }) {
      // 会堂的门在一点光背后关上；父母远远看着，往后缩
      const k = ramp(s, 0.6, 3), d = ramp(s, 2.8, 5), w = ramp(s, 4.4, 6.8); day(0.35); hills(134, L, R, 0.7); ground(150, '#262a44'); village(-60, 160, 0.5, 0.4, now); village(450, 160, 0.5, 0.4, now, 2); synagogue(210, 192, 1.2, 1 - d); haze(210, 200, 120 * (1 - d) + 1, 60 * (1 - d) + 1, 1 - d); for (const [x, y] of [[182, 178], [238, 178]]) one(x, y, PHAR, 5.4, 1 - d, now); const x = lerp(210, 318, k), y = lerp(180, 232, k); prints((t) => [lerp(210, x, t), lerp(206, y + 5, t)], k, LAMP, 1, 0.12); one(x, y, LAMP, 6, 1 - 0.45 * d, now); one(lerp(116, 62, w), lerp(232, 246, w), KIN, 6.6, 1, now); one(lerp(142, 86, w), lerp(244, 256, w), KIN, 6, 1, now); pall(lerp(130, 104, w), 204, 0.34, now, 0.85 * w);
    },
    h2({ s, now, p, B }) {
      hall(now, 1, 1); const t = B.p.first ? ramp(s, 0.4, 4.4) : 1, x = 200, y = 214, q = lerp(1.9, 0.82, t); if (p.back > 0.02) haze(x, y, 170 * p.back, 90 * p.back, 1.2 * p.back, BORN); [...RINGP, [-34, -30], [0, -38], [38, -30]].forEach(([dx, dy], n) => { const z = q + p.back * 0.6 * ramp(s, 1.2, 4.6); one(x + dx * z, y + dy * z, PHAR, 6.2, 1, now); if (t > 0.5 && p.back < 0.3 && n % 3 === 0) say(x + dx * z, y + dy * z, Math.atan2(-dy, -dx), now, '236,140,150', 1 - p.back * 3, 22, 9, 0.5); });
      if (p.back > 0.05) for (const e of [-2.6, -1.57, -0.5]) say(x, y, e, now, BORN, p.back, 44, 14, 0.36); if (p.press > 0.02) [[-60, -44], [0, -70], [58, -46]].forEach(([dx, dy], n) => pall(x + dx * lerp(1.6, 0.5, p.press), y + dy * lerp(1.6, 0.58, p.press), 0.66, now + n, p.press)); born(x, y + p.press * 8, now, lerp(8, 6.6, p.press) + p.back * 1.6);
    },
    once({ s, now }) {
      // 左边一半是从前：黑的；右边一半是现在。他从左边走到右边
      const k = ramp(s, 0.6, 6.2), x = lerp(64, 316, k), y = 226 - Math.sin(k * Math.PI) * 5; bright(0.9, 138, [78, 124, 82]); sun(318, 24, 15, now); K.palm(256, 160, 70, 1); figTree(360, 176, 0.7, now, 0.1); house(484, 176, 1, now, { stair: 0, lit: 0.2, c: '#5c6480' }); K.palm(600, 170, 80, 1); quad([[214, 178], [306, 178], [324, 200], [226, 200]], '#2c7fae', '190,226,250', 1, 1.2); for (let n = 0; n < 60; n++) { const [a, c] = RND[n + 70]; ell(200 + a * 620, 206 + c * 70, 2.6, 2.4); fill(['#e0607a', '#f0c050', '#e8e4f4', '#b48ae0'][n % 4]); } for (const [a, c] of [[250, 60], [286, 44]]) bird(a + Math.sin(now * 0.5 + a) * 5, c, 0.7, now * 5 + a);
      { const q = g.createLinearGradient(150, 0, 236, 0); q.addColorStop(0, 'rgba(5,6,14,0.97)'); q.addColorStop(1, 'rgba(5,6,14,0)'); g.fillStyle = q; g.fillRect(L, -400, 236 - L, 1100); } for (let n = 0; n < 12; n++) { const [a, c] = RND[n + 33], u = -60 + a * 210, v = 40 + c * 190; g.beginPath(); g.ellipse(u, v, 20 + a * 16, 12 + c * 10, 0, now * 0.1 + n, now * 0.1 + n + 2); ink('70,80,116', 0.35, 1); } mat(60, 246, 30); bowl(98, 248, 0.6, 0);
      prints((t) => [lerp(64, x, t), 238], 1, k > 0.5 ? BORN : DIM, 1.1, 0.06); one(x, y, DIM, 8, 1 - ramp(k, 0.4, 0.62), now); born(x, y, now, 9.4, ramp(k, 0.4, 0.62)); rings(x, y, ramp(k, 0.8, 1), BORN, 3, 15, now);
    },
    moses({ s, now }) {
      // 他们指着山上的摩西和石版；这个人从哪里来，他们说不知道：另一条路隐在雾里
      const k = ramp(s, 0.4, 3), w = ramp(s, 3.6, 6.4); sky(1); hills(160, L, R, 0.7); shape([[-190, 206], [-60, 170, -6, 60], [36, 20, 74, 56], [120, 150, 210, 206]]); g.closePath(); fill('#333a58'); ink(STONE, 1, 1.5); for (let n = 0; n < 9; n++) { shape([[-20 + n * 14, 96 + (n % 3) * 16], [-26 + n * 16, 126 + (n % 3) * 14, -40 + n * 20, 170 + (n % 2) * 12]]); ink(STONE, 0.3, 1); } ground(204, '#1a2340'); haze(48, 20, 150 * k, 100 * k, 1.2 * k); for (let n = 0; n < 16; n++) { const q = (now * 0.12 + n / 16) % 1; ell(48 + Math.sin(n * 2.4) * 18 * (1 - q), lerp(-80, 34, q), 1.8, 2.4); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } one(40, 38, MOSES, 7.4, 1, now); seg(54, 14, 51, 60, WOOD, 1, 2.6);
      for (const [x, y, r] of [[92, 190, -0.1], [130, 194, 0.12]]) at(x, y, r, () => { quad([[-15, 2], [-18, -16], [-15, -36], [-6, -41], [6, -38], [15, -40], [17, -18], [16, 2], [3, 5]], '#8d8576', '240,228,200', 1, 1.6); for (let n = 0; n < 4; n++) for (let m = 0; m < 5; m++) { const [a, c, d] = RND[n * 6 + m + 30], u = -11 + m * 5.2 + a, v = -32 + n * 8.6 + c; seg(u, v, u + (d - 0.5) * 5, v + 4, '44,38,42', 1, 1.3); } }); crew([[56, 232], [84, 246], [114, 232], [140, 250], [32, 252]], PHAR, now, 6); say(84, 246, -1.9, now, PHAR, k * (1 - w), 60, 14, 0.4);
      const P = curve([250, 268], [330, 244], [260, 222], [362, 204]); road(P, 26, 6); jesus(286, 238, now, 7.6); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 55]; haze(300 + a * 130 + Math.sin(now * 0.3 + n) * 8, 176 + c * 40, 70, 26, 1.2 * w, '150,162,196'); } born(224, 250, now, 7.4);
    },
    whence({ s, now }) {
      const k = ramp(s, 0.8, 5); hall(now, 1, 1); haze(200, 100, 230 * k, 130 * k, 1.3 * k); fade(k, () => { for (let n = 0; n < 34; n++) { const [a, c] = RND[n + 44], t = (now * 0.13 + a) % 1; ell(200 + (c - 0.5) * lerp(40, 84, t), lerp(-70, 200, t), 1.8, 2.4); fill(`rgba(${HOLY},${Math.sin(Math.PI * t)})`); } }); jesus(200, lerp(130, 104, k), now, 8.6, k, 3); born(200, 224, now, 9); say(200, 224, -Math.PI / 2, now, BORN, 1 - k * 0.7, 30, 13, 0.6); crew([[80, 208], [112, 232], [62, 240], [138, 250], [288, 208], [318, 230], [264, 246], [96, 260]], PHAR, now, 6);
    },
    heard({ s, now }) {
      // 一边的声音升不上去；一边照他心意去做的人，声音一直升到光里
      const k = ramp(s, 0.4, 6); sky(1); haze(200, -30, 400, 150, 1.2); hills(170, L, R, 0.7); ground(180, '#1a2340'); g.save(); g.translate(0, 30); K.clouds(0.9, 0); g.restore(); for (const x of [40, 74, 108]) { one(x, 232 + (x % 3) * 6, DIM, 6, 1, now); pall(x, 214 + (x % 3) * 6, 0.34, now + x, 1); for (let n = 0; n < 7; n++) { const q = (now * 0.2 + n / 7) % 1; ell(x + Math.sin(q * 7 + n) * 7, 206 - Math.sin(Math.PI * q) * 46, 1.9, 1.9); fill(`rgba(170,150,170,${0.9 * (1 - q)})`); } } haze(288, 70, 90 * k, 190 * k, 1 * k); mat(288, 250, 36); lamp(330, 250, now, 1, 0.9); one(288, 232, LAMP, 7, 1, now); const top = lerp(220, -50, k); for (let n = 0; n < 34; n++) { const y = 222 - (((n * 8.6 + now * 26) % 292)); if (y > top) { ell(288 + Math.sin(y * 0.05 + n) * 6, y, 2.1, 2.5); fill(`rgba(${HOLY},0.95)`); } } haze(288, -20, 120 * k, 80 * k, 1.4 * k, HOLY);
    },
    ages({ s, now }) {
      // 一代又一代，数不清的灰光往远处排过去，没有一个亮过；最前面这一个亮了
      const k = ramp(s, 4, 6.6), f = ramp(s, 0, 3.8); sky(1); hills(104, L, R, 0.7); ground(110, '#161d38'); for (let r = 0; r < 9; r++) { const t = r / 8, y = lerp(116, 236, t ** 1.5), n = 26 - r * 1.6, z = lerp(1.5, 5.2, t), q = ramp(f, (1 - t) * 0.8, (1 - t) * 0.8 + 0.2), w = lerp(26, 62, t); for (let m = 0; m < n; m++) { const [a, c] = RND[(m * 3 + r * 29) % 300], x = 200 + (m - n / 2 + 0.5) * w + (a - 0.5) * w * 0.7; if (r > 5 && Math.abs(x - 200) < 40) continue; ell(x, y + (c - 0.5) * 7, z, z); fill(`rgba(66,74,102,${q})`); ink('134,144,178', 0.8 * q, 0.9); } } haze(200, 236, 300 * k, 120 * k, 1.3 * k, BORN); ell(200, 238, 7.6, 7.6); fill('#424a66'); ink('134,144,178', 1, 1); born(200, 238, now, 10, k); rings(200, 238, k, BORN, 3, 16, now); jesus(262, 214, now, 8.4 * k, k, 2);
    },
    out({ s, now, p }) {
      const c = p.cast, f = p.seek, d = ramp(s, 3, 4.6); doorway(now, f > 0.01 ? 0 : 1 - d); const x = lerp(290, 128, c), y = lerp(186, 240, c), P = (t) => [lerp(290, x, t), lerp(200, y + 6, t)]; if (f < 0.02) { haze(290, 200, 120 * (1 - d) + 1, 60 * (1 - d) + 1, 1 - d); for (const [a, e] of [[268, 178], [312, 178], [290, 168]]) one(a, e, PHAR, 6, 1 - d, now); } prints(P, c, BORN, 1.2, 0.09); born(x, y, now, 7.4); if (f > 0.01) { const gx = lerp(-60, 88, f); prints((t) => [lerp(-120, gx, t), 252], 1, GOLD, 1.2, 0.07); haze(108, 240, 150 * f, 70 * f, f); jesus(gx, 244, now, 9, 1, 3); }
    },
    face({ s, now, p }) {
      push(p.z, 198, 216, 1.7); const k = p.known, w = p.bow; sky(1 - 0.4 * k); hills(142, L, R, 0.7); ground(150, C([22, 28, 50], [44, 54, 74], k)); olive(34, 186, 1.3, now); olive(372, 182, 1.2, now); tufts(160, 100, now, 60, '150,206,186'); haze(166, 190, 330 * k + 60, 170 * k + 40, 1.2 * k + 0.3); if (k > 0.02) glow(160, 188, 0.62 * k, now, 150); jesus(160, 188, now, lerp(9, 13, k), 1, 3); const x = lerp(258, 224, w), y = lerp(198, 244, w); if (w > 0.02) { ell(x, 254, 22, 5); fill('rgba(6,10,24,0.6)'); } born(x, y, now, lerp(8, 9.4, k)); if (k < 0.5) { say(x, y, Math.PI, now, BORN, 1 - k * 2, 44, 14, 0.4); fade(1 - k * 2, () => { for (let n = 0; n < 6; n++) haze(178 + n * 10 - 40, 178 + (n % 3) * 14, 50, 34, 0.8, '96,108,146'); }); } else say(160, 188, 0.1, now, GOLD, k * (1 - w), 50, 20, 0.4);
    },
    swap({ s, now }) {
      // 他走过两群人中间：左边灰着的亮起来，右边亮着的暗下去
      const k = ramp(s, 0.4, 6.8); sky(0.9); hills(150, L, R, 0.7); ground(158, '#1c2542'); const jy = lerp(170, 236, k); haze(200, jy, 200, 110, 1); for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 80], left = n % 2 === 0, x = left ? 20 + a * 134 : 246 + a * 134, y = 176 + c * 82, t = ramp(s, 1.2 + c * 3.6, 2.8 + c * 3.6); if (left) { fade(1 - t, () => { haze(x, y, 34, 26, 1.6, '3,4,10'); one(x, y, DIM, 5, 1, now); }); haze(x, y, 34 * t, 22 * t, t, BORN); one(x, y, BORN, 5 + d, t, now); } else { one(x, y, PHAR, 5.4 + d, 1 - t, now); haze(x, y, 44 * t, 34 * t, 1.9 * t, '3,4,10'); fade(t, () => { ell(x, y, 4.6, 4.6); fill('#1a1c2c'); ink('110,104,134', 0.95, 1.1); }); } } jesus(200, jy, now, 10, 1, 3);
    },
    claim({ s, now, p }) {
      // 他们举着灯说自己看得见；脚边的黑影没有散
      const k = p.stay; sky(0.9 - 0.3 * k); hills(146, L, R, 0.7); ground(154, '#1a2140'); haze(90, 200, 150, 90, 1); jesus(80, 200, now, 10, 1, 3); [[214, 186], [262, 206], [310, 184], [240, 244], [298, 250], [352, 222]].forEach(([x, y], n) => { if (k > 0.02) for (const q of [1, 0.7]) haze(x, y + 6, 74 * q * k, 40 * q * k, 1.7 * k, '3,3,8'); if (k > 0.02) pall(x - 4, y + 16 - 4 * k, 0.5 * k, now + n, k); one(x, y, PHAR, 6.2, 1 - 0.25 * k, now); const li = k > 0.01 ? 1 : ramp(s, 0.9 + n * 0.6, 1.6 + n * 0.6); if (li > 0) fade(li, () => lamp(x + 17, y + 2, now, 1, 0.8)); }); if (k < 0.5) for (const [x, y] of [[214, 186], [240, 244]]) say(x, y, Math.PI + (y > 200 ? 0.3 : -0.1), now, PHAR, 1 - 2 * k, 60, 12, 0.36); else say(80, 200, 0.05, now, GOLD, k, 90, 18, 0.3);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
