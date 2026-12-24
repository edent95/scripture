// 《申命记》第 14 章故事版的画面：不照当地人的做法哀悼；哪些可以吃，哪些不可以；十分之一怎么用，第三年留给城里没有地的人。
// 光色照第 1、12 章：百姓 蓝白，利未人 米白，寄居的人 灰绿 GUEST，孤儿 小一点的蓝白，寡妇 淡紫 WIDOW。死 = 光灭了只剩一圈。
// 可以吃的站在亮处，不可以吃的在暗处，不打叉、不写字。
//
// ── 第 15–22 章也用 ──  从本文件引入 { GUEST, WIDOW, herdProps }；const H = herdProps(K);
//   H.camel H.hare H.badger H.pig (x, y, k, t, dir)   骆驼、野兔、蹄兔、猪；脚在 (x, y)
//   H.eagle(x, y, k, t) 展翅的雕（从下往上看）；H.owl H.ostrich H.heron H.raven H.pelican (x, y, k, dir)
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, PRIEST, SAND, STRAW, WOOD, lawland } from './deuteronomy-12.js';

export const GUEST = '156,206,170', WIDOW = '206,176,236';
const RND = (() => { const r = seeded(1423); return Array.from({ length: 900 }, () => r()); })();

export function herdProps(K) {
  const { at, ell, fill, g, ink, path, seg } = K;
  const shape = (p) => { g.beginPath(); p.forEach((q, i) => (i ? (q.length > 4 ? g.bezierCurveTo(...q) : q.length > 2 ? g.quadraticCurveTo(...q) : g.lineTo(...q)) : g.moveTo(...q))); };
  const eye = (x, y, r = 1.2) => { ell(x, y, r, r); fill('#120e18'); };
  const body = (c, q, w = 1.3) => { g.closePath(); fill(c); ink(q, 1, w); };
  const beast = (x, y, k, dir, f) => at(x, y, 0, () => { g.scale(k * dir, k); f(); });
  const camel = (x, y, k, t = 0, dir = 1) => beast(x, y, k, dir, () => { const E = '236,206,156'; for (const [lx, ph] of [[-20, 0], [-14, 2.4], [14, 3.4], [20, 0.9]]) { const w = Math.sin(t + ph) * 5; path([[lx, -30], [lx + w * 0.4, -15], [lx + w, 0]]); ink(E, 1, 4); path([[lx, -30], [lx + w * 0.4, -15], [lx + w, -1]]); ink('106,82,56', 1, 2); } shape([[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [20, -44, 25, -36], [32, -32, 36, -46], [38, -60, 44, -68], [50, -72, 60, -65], [62, -60, 56, -59], [48, -59, 46, -52], [45, -28, 28, -25], [0, -22, -20, -27], [-32, -30, -28, -40]]); body('#6a5238', E, 1.4); seg(-28, -38, -33, -22, E, 1, 1.4); eye(51, -65); });
  const hare = (x, y, k, t = 0, dir = 1) => beast(x, y - Math.abs(Math.sin(t)) * 5 * k, k, dir, () => { const E = '236,214,184'; shape([[-20, -3], [-26, -16, -14, -22], [-2, -28, 8, -20], [12, -30, 22, -28], [30, -25, 28, -19], [22, -15, 16, -14], [16, -4, 18, 0], [8, 0], [4, -7, -4, -7], [-2, -1, 2, 0], [-16, 0], [-20, 0, -20, -3]]); body('#7a6650', E); for (const e of [0, 4]) { shape([[15 + e, -27], [6 + e, -40, 3 + e, -52], [14 + e, -46, 20 + e, -28]]); body('#8a745c', E, 1.1); } ell(-21, -14, 4.4, 4); fill('#e8dcc6'); eye(23, -23); });
  const badger = (x, y, k, t = 0, dir = 1) => beast(x, y, k, dir, () => { const E = '214,190,166'; for (const u of [-11, -5, 7, 12]) seg(u, -6, u + 1, 0, E, 1, 3); shape([[-18, -5], [-22, -18, -8, -22], [6, -25, 14, -21], [22, -21, 27, -13], [27, -8, 20, -8], [10, -3, -8, -4], [-15, -3, -18, -5]]); body('#5e4c44', E); ell(12, -21, 3.2, 3); fill('#5e4c44'); ink(E, 1, 1.1); eye(20, -15); seg(26, -11, 23, -10, E, 0.8, 1); for (let n = 0; n < 7; n++) seg(-14 + n * 4, -16 - (n % 2) * 2, -16 + n * 4, -12, E, 0.4, 0.9); });
  const pig = (x, y, k, t = 0, dir = 1) => beast(x, y, k, dir, () => { const E = '236,196,180'; for (const [u, p] of [[-17, 0], [-10, 2], [10, 1], [16, 3]]) { const w = Math.sin(t + p) * 3; seg(u, -12, u + w, 0, E, 1, 4.4); seg(u, -12, u + w, -1, '96,70,68', 1, 2.4); } shape([[-26, -18], [-24, -36, -4, -37], [14, -38, 24, -30], [30, -28, 38, -21], [42, -18, 41, -13], [34, -10, 26, -13], [18, -7, -4, -8], [-26, -7, -26, -18]]); body('#604846', E, 1.4); ell(40.5, -16.5, 2.6, 4); fill('#7a5a56'); ink(E, 1, 1.1); shape([[20, -31], [16, -40, 26, -39], [30, -33, 27, -27]]); body('#74564f', E, 1.1); eye(30, -23); shape([[-26, -24], [-33, -26, -31, -19], [-28, -18, -31, -14]]); ink(E, 1, 1.5); for (let n = 0; n < 8; n++) seg(-18 + n * 5, -37 + Math.abs(n - 3) * 0.4, -20 + n * 5, -41, E, 0.7, 1); });
  /** 从侧下方看一只展翅的大鸟 */
  const eagle = (x, y, k, t = 0, c = '#6a5240') => at(x, y, 0, () => { g.scale(k, k); const E = '240,214,170', w = Math.sin(t) * 6; for (const e of [-1, 1]) { const P = [[e * 4, -4], [e * 24, -20 - w, e * 48, -13 - w]]; for (let n = 0; n < 5; n++) P.push([e * (58 - n * 5), -4 - w + n * 3.4], [e * (47 - n * 5), -5 - w * 0.8 + n * 2.6]); P.push([e * 20, 8, e * 4, 8]); shape(P); body(c, E, 1.2); for (let n = 0; n < 4; n++) seg(e * (12 + n * 8), -8 - w * 0.6, e * (14 + n * 8), 3 - w * 0.3, E, 0.4, 0.9); } path([[-4, 14], [-9, 28], [0, 25], [9, 28], [4, 14]]); body('#836a50', E, 1.1); shape([[-5, 14], [-8, -4, -4, -12], [0, -20, 4, -12], [8, -4, 5, 14]]); body(c, E, 1.2); ell(0, -15, 4.6, 5); fill('#d8c4a0'); ink(E, 1, 1); path([[2, -18], [8, -16], [3, -12]]); body('#e0a040', E, 0.8); });
  const owl = (x, y, k, dir = 1) => beast(x, y, k, dir, () => { const E = '236,214,176'; shape([[-10, 0], [-17, -20, -11, -34], [-13, -44, -10, -48], [-4, -44, 2, -45], [8, -47, 9, -49], [12, -38, 9, -32], [14, -14, 6, 0]]); body('#7a6048', E, 1.3); shape([[-11, -30], [-15, -14, -8, -3], [-3, -14, -5, -28]]); body('#5e4836', E, 1); for (let n = 0; n < 9; n++) seg(-1 + (n % 3) * 4, -26 + Math.floor(n / 3) * 7, 1 + (n % 3) * 4, -23 + Math.floor(n / 3) * 7, E, 0.7, 1.1); shape([[0, -43], [9, -44, 9, -37], [6, -32, 0, -34], [-4, -38, 0, -43]]); fill('#c8b08a'); eye(4, -39, 1.7); path([[8, -39], [12, -36], [7, -34]]); body('#3a2c24', E, 0.8); for (const e of [-3, 3]) seg(e, 0, e, 4, E, 1, 2); });
  const ostrich = (x, y, k, t = 0, dir = 1) => beast(x, y, k, dir, () => { const E = '236,220,206'; for (const [u, p] of [[-4, 0], [4, 2.6]]) { const w = Math.sin(t + p) * 8; path([[u, -34], [u + w * 0.2 + 3, -18], [u + w, 0], [u + w + 7, 0]]); ink(E, 1, 2.6); } shape([[10, -46], [22, -56, 19, -76], [18, -90, 27, -90], [33, -89, 33, -86], [40, -84], [32, -82], [27, -80, 27, -72], [30, -50, 16, -36]]); body('#a08a84', E, 1.2); shape([[-28, -42], [-22, -62, 4, -58], [22, -54, 20, -40], [10, -26, -8, -28], [-22, -28, -28, -42]]); body('#2e2a38', E, 1.3); for (let n = 0; n < 6; n++) { shape([[-24 - (n % 2) * 3, -48 + n * 3], [-36, -52 + n * 4, -40 + n * 2, -42 + n * 4]]); ink('246,240,236', 1, 2.4); } for (let n = 0; n < 5; n++) { shape([[-14 + n * 7, -52], [-10 + n * 7, -42, -15 + n * 7, -34]]); ink(E, 0.4, 1); } eye(28, -86); });
  const heron = (x, y, k, dir = 1, c = '#8c9cc0') => beast(x, y, k, dir, () => { const E = '230,238,255'; seg(-2, -26, -2, 0, '236,170,120', 1, 1.8); path([[4, -26], [7, -13], [4, 0]]); ink('236,170,120', 1, 1.8); shape([[-26, -24], [-12, -42, 6, -42], [18, -46, 9, -60], [4, -72, 14, -76], [22, -77, 23, -72], [44, -69], [22, -67], [14, -66, 17, -58], [26, -38, 8, -28], [-8, -22, -26, -24]]); body(c, E, 1.3); shape([[-26, -24], [-10, -36, 4, -34], [2, -26, -12, -25]]); body('#5e6e98', E, 1); shape([[13, -76], [2, -78, -5, -72]]); ink('40,48,80', 1, 2); eye(17, -73); });
  const raven = (x, y, k, dir = 1) => beast(x, y, k, dir, () => { const E = '190,200,236'; for (const e of [-2, 4]) seg(e, -7, e, 0, E, 1, 1.5); shape([[-36, -6], [-20, -16, -8, -23], [4, -30, 12, -36], [22, -42, 28, -34], [40, -32], [28, -28], [22, -14, 8, -7], [-10, -4, -20, -5], [-28, -2, -36, -6]]); body('#1e2034', E, 1.4); shape([[-28, -8], [-10, -22, 4, -20], [2, -10, -12, -8]]); ink(E, 0.7, 1); ell(23, -34, 1.5, 1.5); fill('rgba(240,244,255,1)'); });
  const pelican = (x, y, k, dir = 1) => beast(x, y, k, dir, () => { const E = '250,240,232'; for (const e of [-3, 4]) seg(e, -8, e, 0, '240,170,110', 1, 2.6); shape([[-32, -16], [-18, -34, 4, -30], [16, -28, 11, -42], [8, -56, 20, -57], [27, -56, 26, -50], [58, -40], [44, -30, 28, -38], [23, -44, 20, -42], [24, -20, 10, -10], [-10, -4, -32, -16]]); body('#c8c4d4', E, 1.3); shape([[26, -50], [58, -40], [44, -30, 27, -39], [24, -44, 26, -50]]); body('#d89a58', E, 1.1); shape([[-30, -16], [-12, -26, 4, -22], [0, -12, -14, -12]]); body('#8e8aa4', E, 1); eye(20, -51); });
  return { badger, camel, eagle, hare, heron, ostrich, owl, pelican, pig, raven };
}

export const BEATS = [
  { at: '有人死了，不可割伤自己', set: 'mourn', dur: 7, p: {} },
  { at: '因为他们是分别出来', set: 'chosen', dur: 7, p: {} },
  { at: '牲畜里，牛、绵羊、山羊', set: 'tame', dur: 7, p: {} },
  { at: '野地里的，鹿、羚羊', set: 'wild', dur: 7, p: {} },
  { at: '怎么认呢？看两样', set: 'hoof', dur: 7.5, p: {} },
  { at: '只有一样的不可以', set: 'not', dur: 7.5, p: {} },
  { at: '水里的东西', set: 'water', dur: 7.5, p: {} },
  { at: '洁净的鸟都可以吃', set: 'birds', dur: 8, p: {} },
  { at: '成群飞的小虫', set: 'swarm', dur: 7, p: {} },
  { at: '自己死掉的牲畜', set: 'died', dur: 7, p: {} },
  { at: '不可在山羊羔母亲的奶里', set: 'milk', dur: 7, p: {} },
  { at: '田里每年的出产', set: 'tithe', dur: 7, p: {} },
  { at: '带到上帝选的那个地方，在他面前吃', set: 'before', dur: 7, p: {} },
  { at: '要是路太远，带不动', set: 'silver', dur: 7.5, p: {} },
  { at: '到了那里，「用银子买', set: 'buy', dur: 8, p: {} },
  { at: '每满三年', set: 'store', dur: 7.5, p: {} },
  { at: '利未人、寄居的人、孤儿和寡妇', set: 'full', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg } = K, W = lawland(K), H = herdProps(K), { M, J, O, S, F, bend, deer, fade, field, glow, hands, holy, one, patch, shape } = W;
  const dim = (x, y, rx, ry, a) => { g.save(); g.translate(x, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(8,10,24,${a})`); q.addColorStop(0.7, `rgba(8,10,24,${a * 0.8})`); q.addColorStop(1, 'rgba(8,10,24,0)'); g.fillStyle = q; g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); };
  /** 墓：石头封住的洞口 */
  const tomb = (x, y, k) => { J.knoll(x, y - 76 * k, 110 * k, y + 2, { c: '#2c3440', terr: 0 }); shape([[x - 20 * k, y], [x - 20 * k, y - 34 * k, x, y - 35 * k], [x + 20 * k, y - 34 * k, x + 20 * k, y]]); g.closePath(); fill('#4a4458'); ink(PALE, 0.9, 1.3); seg(x - 13 * k, y - 20 * k, x + 8 * k, y - 23 * k, PALE, 0.4, 1); };
  return {
    mourn({ s, now }) {
      // 封好的墓前，掉着泪；他本来举着刀，放下了，搁在石头上
      const k = ramp(s, 1.2, 4.2); J.day(0.16); J.ridge(150, 46, { seed: 2 }); J.ground(152, '#2a3438'); tomb(280, 206, 1.2); M.gone(280, 224, 5, 0.9); hands([[176, 228, 7], [142, 244, 5], [214, 250, 4.6], [336, 244, 5.4]], now); for (const [x, y] of [[176, 228], [142, 244], [214, 250], [336, 244]]) J.tears(x, y + 6, y + 24, now + x, 1); W.level(82, 238, 74, 1); W.knife(lerp(160, 56, k), lerp(222, 216, k), 1.05, lerp(0.35, 1.62, k)); J.datePalm(30, 214, 0.9, now);
    },
    chosen({ s, now }) {
      // 地上满是各色的人，一群一群；其中一小群被一道光照住，亮成金的
      const k = ramp(s, 0.8, 5); J.day(0.1); M.chart(now); g.fillStyle = 'rgba(8,12,28,0.62)'; g.fillRect(L - 300, -400, R - L + 600, 1200); const cs = ['236,150,120', '180,150,230', '120,200,170', '214,190,120', '150,170,230', '226,140,170']; for (let n = 0; n < 150; n++) { const a = Math.floor(n / 9), cx = -200 + ((a * 0.618) % 1) * 800, cy = 24 + ((a * 0.755 + 0.2) % 1) * 230, x = cx + (RND[n] - 0.5) * 54, y = cy + (RND[n + 150] - 0.5) * 34; if (Math.hypot(x - 206, (y - 168) * 1.3) < 52) continue; light(x, y, 3.2, cs[a % 6], 0.8 - 0.35 * k); } W.beam(206, 170, now, k, 26); glow(206, 168, 90, 0.8 * k, GOLD); for (let n = 0; n < 16; n++) light(206 + (RND[n + 320] - 0.5) * 62, 168 + (RND[n + 340] - 0.5) * 36, 3.8, k > 0.5 ? '255,226,158' : LAMP, 1);
    },
    tame({ s, now }) {
      // 圈门开着，牛、绵羊、山羊一只跟一只走出来吃草
      const w = (d) => ramp(s, d, d + 2.6), go = (d) => (w(d) < 1 ? now * 5 : 0); field(now, { gy: 150, k: 0.5 }); J.oak(340, 188, 0.8, now); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) S.stone(-26 + n * 12 + (r % 2) * 5, 204 - r * 9, 7, n + r); glow(230, 216, 170, 0.35, GOLD); const a = w(0), b = w(0.9), c = w(1.8); S.beast('ox', lerp(40, 268, a), 222, 1.15, go(0)); S.beast('sheep', lerp(20, 158, b), 236, 1.15, go(0.9)); O.goat(lerp(-20, 84, c), 246, 1.05, go(1.8)); one(330, 238, LAMP, 6, 1, now);
    },
    wild({ s, now }) {
      // 山坡上，鹿从树后走出来，羚羊跳过去，野山羊站上岩石
      const a = ramp(s, 0, 4.6), b = ramp(s, 1, 6), c = ramp(s, 1.6, 6.4); field(now, { gy: 160, k: 0.42, hill: 0 }); J.knoll(330, 66, 220, 214, { c: '#2c5040', terr: 0 }); J.knoll(20, 104, 220, 210, { c: '#274a3e', terr: 0 }); J.ground(210, '#2f4a3a'); J.tufts(160, 100, now, 80, LEAF); O.rock(338, 104, 60, 44, '#4a4660'); deer(lerp(-20, 86, a), 196, 1.05, a < 1 ? now * 5 : 0); J.oak(8, 212, 0.95, now); deer(lerp(60, 206, b), 246 - Math.sin(Math.PI * b) * 40, 0.95, b < 1 ? now * 6 : 0, { kind: 'gazelle' }); deer(lerp(260, 338, c), lerp(142, 78, c), 0.86, c < 1 ? now * 5 : 0, { kind: 'ibex' });
    },
    hoof({ s, now }) {
      // 牛走过湿泥，一步一个裂成两瓣的蹄印；走到草边停住，低着头慢慢嚼
      const k = ramp(s, 0, 5); field(now, { gy: 132, k: 0.42 }); J.ground(196, '#4c3d36', 0.9); const x = lerp(20, 262, k); for (let n = 0; n < 6; n++) { const X = 40 + n * 46, Y = 232 + (n % 2) * 16; if (X > x - 24) continue; for (const e of [-1, 1]) { shape([[X - 12, Y + e * 1.6], [X - 15, Y + e * 9, X - 5, Y + e * 10], [X + 8, Y + e * 11, X + 17, Y + e * 8], [X + 8, Y + e * 4, X - 12, Y + e * 1.6]]); g.closePath(); fill('#1c1312'); ink(SAND, 0.75, 1); } } S.beast('ox', x, 206, 1.5, k < 1 ? now * 4 : 0); for (let n = 0; n < 14; n++) F.barley(340 + n * 6, 206 + (n % 3) * 4, 34 + (n % 4) * 4, now, 1, 1); if (k >= 0.99) for (let n = 0; n < 4; n++) { const q = Math.sin(now * 5) * 3; seg(x + 62, 158 + n * 2, x + 78 + n * 2, 158 + n * 5 + q, LEAF, 1, 1.4); }
    },
    not({ s, now }) {
      // 天光暗一点的地方：骆驼、野兔、蹄兔、猪各走各的，人从旁边绕过去，没有碰
      const k = ramp(s, 0.2, 5.6), w = (d) => ramp(s, d, d + 2.4), t = (d) => (w(d) < 1 ? now * 5 : 0); J.day(0.25); J.ridge(140, 50, { seed: 7 }); J.ground(142, '#383640'); J.tufts(150, 90, now, 50, '150,160,130'); O.rock(330, 196, 96, 52, '#4a4660'); O.rock(372, 202, 70, 38, '#403c56'); H.camel(lerp(-30, 96, w(0)), 206, 1.25, t(0)); H.badger(lerp(352, 326, w(0.6)), 146, 0.95, 0, -1); H.hare(lerp(120, 206, w(0.8)), 204, 0.9, t(0.8)); H.pig(lerp(420, 296, w(0.4)), 250, 1.15, t(0.4), -1); dim(200, 200, 330, 120, 0.22); const x = lerp(20, 196, k), y = 252 + Math.sin(k * 5) * 5; M.prints((q) => [lerp(20, x - 10, q), 262 + Math.sin(q * k * 5) * 5], 1, LAMP, 1, 0.09); one(x, y, LAMP, 6, 1, now);
    },
    water({ s, now }) {
      // 水里：有鳍有鳞的鱼一条条游进亮处；水底的鳗和蟹留在暗处
      const k = ramp(s, 0, 5.6); J.day(0.4); J.ridge(70, 30, { seed: 3 }); g.fillStyle = '#1b4472'; g.fillRect(L - 300, 72, R - L + 600, 500); { const q = g.createLinearGradient(0, 72, 0, 280); q.addColorStop(0, 'rgba(90,160,210,0.5)'); q.addColorStop(1, 'rgba(8,16,44,0.85)'); g.fillStyle = q; g.fillRect(L - 300, 72, R - L + 600, 500); } for (let n = 0; n < 40; n++) { const x = L + RND[n] * (R - L), y = 78 + RND[n + 40] * 70; seg(x, y, x + 16 + RND[n + 80] * 20, y + Math.sin(now + n), LAMP, 0.35, 1); } [[-60, 110, 1.6, 0], [-120, 146, 1.9, 0.5], [-40, 176, 1.4, 0.9], [-160, 118, 1.3, 1.2], [-200, 164, 1.7, 1.5]].forEach(([x, y, z, d], n) => F.fish(x + ramp(s, d, d + 4.4) * [310, 420, 200, 240, 500][n], y, z, 1, now + n)); { const P = []; for (let x = L; x <= R; x += 12) P.push([x, 244 + Math.sin(x * 0.02) * 7]); path([...P, [R, 500], [L, 500]]); g.closePath(); fill('#3a3440'); path(P); ink(SAND, 0.5, 1.2); }
      const E = lerp(0, 26, k); { const Q = (o) => { g.beginPath(); for (let n = 0; n <= 30; n++) { const u = n / 30; g.lineTo(50 + E + u * 110, 232 + Math.sin(u * 8 - now * 2) * 6 * (0.4 + u) + o); } }; Q(0); ink('176,170,150', 1, 9); Q(0); ink('66,62,64', 1, 6.6); ell(158 + E, 230 + Math.sin(8 - now * 2) * 8, 1.4, 1.4); fill('#fff0d0'); } at(300 - E, 240, 0, () => { ell(0, -6, 17, 9.5); fill('#7a4a44'); ink('240,180,150', 1, 1.4); for (const e of [-1, 1]) { for (let n = 0; n < 3; n++) { path([[e * 12, -4 + n * 2], [e * (21 + n * 2), -9 + n * 4], [e * (25 + n), 2 + n * 2]]); ink('240,180,150', 1, 1.6); } path([[e * 13, -10], [e * 22, -19], [e * 17, -25]]); ink('240,180,150', 1, 2.4); path([[e * 22, -19], [e * 25, -27]]); ink('240,180,150', 1, 2.4); seg(e * 4, -14, e * 5, -18, '240,180,150', 1, 1.3); } }); for (const x of [20, 210, 360]) { for (const e of [-6, 0, 6]) { g.beginPath(); for (let n = 0; n <= 10; n++) g.lineTo(x + e + Math.sin(n * 0.7 + now + e) * 3, 248 - n * (4 + Math.abs(e) * 0.2)); ink('110,176,140', 0.85, 2); } }
    },
    birds({ s, now }) {
      // 亮处地上几只可以吃的鸟在啄谷子；天上、崖上、水边是不可吃的，一只只出现
      const a = (d) => ramp(s, d, d + 0.9); J.day(0.32); J.ridge(150, 40, { seed: 6 }); J.ground(150, '#2b4438'); shape([[L, 150], [-40, 100, 40, 104], [84, 106, 92, 128], [96, 170, 122, 196], [L, 196]]); g.closePath(); fill('#4a4458'); ink(PALE, 0.9, 1.3); J.ground(196, '#2f4a3a'); ell(362, 228, 86, 14); fill('#2b568c'); ink(LAMP, 0.9, 1.2); H.eagle(lerp(300, 236, ramp(s, 0, 6)), lerp(30, 62, ramp(s, 0, 6)), 0.95, now * 1.6); fade(a(0.6), () => H.raven(18, 104, 0.8)); fade(a(1.2), () => H.owl(70, 107, 0.92, -1)); fade(a(1.8), () => H.ostrich(238, 210, 0.98, 0)); fade(a(2.5), () => H.heron(322, 228, 0.92, -1)); fade(a(3.2), () => H.pelican(376, 236, 0.74, -1)); glow(136, 238, 80, 0.55, GOLD); O.dove(100, 246, 0.62, 1, now); O.dove(166, 250, 0.58, -1, now, 'pigeon'); O.quail(134, 238, 0.9, now * 3); O.grains(134, 252, 16, 6);
    },
    swarm({ s, now }) {
      // 傍晚的草地上一大群小飞虫涌过来，罩住灯
      const k = ramp(s, 0, 5); J.day(0.3); J.ridge(150, 40, { seed: 8 }); J.ground(152, '#2b4438'); J.tufts(158, 90, now, 110, LEAF); O.home(330, 212, 0.9); S.torch(200, 216, 1.2, now); for (let n = 0; n < 90; n++) { const d = RND[n + 200] * 0.4, q = cl(k * 1.4 - d), w = now * (1 + RND[n]) + n, x = lerp(-160 - RND[n + 300] * 120, 176 + (RND[n + 400] - 0.5) * 230, q) + Math.sin(w * 1.7) * 9, y = lerp(60 + RND[n + 500] * 120, 140 + (RND[n + 500] - 0.5) * 130, q) + Math.cos(w * 2.1) * 7, z = 0.8 + RND[n + 600] * 0.8; at(x, y, Math.sin(w) * 0.5, () => { g.scale(z, z); const f = 2 + Math.abs(Math.sin(now * 20 + n)) * 2; for (const e of [-1, 1]) { ell(-1.5 + e, -f, 1.8, f, e * 0.5); fill('rgba(214,226,250,0.7)'); } ell(0, 0, 4, 1.7); fill('#c0b080'); ell(3.6, 0, 1.4, 1.4); fill('#5a4a34'); }); } hands([[262, 238, 6], [284, 250, 4.4]], now);
    },
    died({ s, now }) {
      // 一只羊倒在地上灰了；主人没有吃，寄居的人来，用草席把它拖走
      const k = ramp(s, 2, 6.4); field(now, { gy: 150, k: 0.4 }); O.home(50, 200, 0.8); const x = lerp(170, 300, k); O.mat(x, 240, 44, 11); S.beast('ox', x, 238, 0.72, 0, 1, 1); one(112, 232, LAMP, 6.6, 1, now); const X = lerp(392, x + 78, ramp(s, 0, 2)); one(X, 226, GUEST, 6.6, 1, now); if (k > 0) S.rope([x + 44, 238], [X - 5, 230], 6); M.longTent(388, 190, 0.7, 0.7); M.words(X - 8, 224, 120, 230, now, GUEST, ramp(s, 1.6, 2.2) * (1 - ramp(s, 3, 4)), 9, 9);
    },
    milk({ s, now }) {
      // 奶罐从锅边拿开，锅空着；小羊羔跑回母羊身边
      const k = ramp(s, 0.6, 4.6); field(now, { gy: 146, k: 0.45 }); O.home(332, 190, 0.7); O.cauldron(266, 226, 0.62, now, { steam: 0, heat: 0.25 }); at(lerp(244, 344, ramp(s, 0.4, 3)), 252, 0, () => { O.pot(0, 0, 34); ell(0, -33, 7.4, 2.4); fill('#f4f0e4'); }); one(lerp(218, 366, ramp(s, 0.4, 3)), 238, LAMP, 6, 1, now); O.goat(112, 234, 1.45, 0, { he: 0 }); F.kid(lerp(222, 142, k), 246, 0.72, k < 1 ? now * 7 : 0); if (k > 0.96) glow(130, 220, 60, 0.4, GOLD); J.tufts(230, 30, now, 40, LEAF);
    },
    tithe({ s, now }) {
      // 收割后的田里立着十捆麦子，第十捆提起来，放到一边，亮着
      const k = ramp(s, 2.6, 6); field(now, { gy: 140, k: 0.55 }); patch(200, 250, 420, 90, '#6a5a30', 14); for (let n = 0; n < 9; n++) F.sheaf([44, 98, 150, 204, 256, 70, 124, 178, 232][n], n < 5 ? 204 : 244, n < 5 ? 0.95 : 1.15); const x = lerp(284, 366, k), y = 244 - Math.sin(Math.PI * k) * 40; glow(x, y - 20, 60, 0.4 + 0.5 * k, GOLD); F.sheaf(x, y, 1.25); one(x - 26, y - 4, LAMP, 6, 1, now);
    },
    before({ s, now }) {
      // 山上的帐幕前面，三样东西摆出来：粮食、酒、油，一家人围着
      const q = ramp(s, 0.2, 3.4); field(now, { gy: 140, k: 0.35, hill: 0 }); W.mesa(200, 150, 420, 270, 330, '#2f5040'); glow(200, 90, 200, 0.5, GOLD); J.tabernacle(210, 164, 0.86, now, { fence: 0, glow: 0.9 }); J.stoneAltar(330, 176, 0.62, now, { fire: 1 }); for (const [x, d, c] of [[92, 0.6, 0], [120, 1.2, 1], [148, 1.8, 2]]) { const a = ramp(s, d, d + 1); fade(a, () => (c === 0 ? J.sack(x, 222 - (1 - a) * 20, 1) : c === 1 ? J.jar(x, 224 - (1 - a) * 20, 38) : O.pot(x, 223 - (1 - a) * 20, 30))); } O.supper(236, 236, 70, now, 'family', () => { F.bread(212, 234, 12); F.bread(232, 240, 12, 1, 2); W.roast(262, 234, 0.6); }, q);
    },
    silver({ s, now }) {
      // 一堆粮食、罐子换成一小堆银子，银子包进一块布里扎紧；一点光带着它走上长长的路
      const a = ramp(s, 0.4, 2), b = ramp(s, 1.8, 3), k = ramp(s, 3.2, 7.2); field(now, { gy: 128, k: 0.4, n: 80 }); holy(320, 104, 40, 136, now, { k: 0.14 }); const P = bend([[196, 248], [260, 226], [180, 200], [262, 178], [300, 154], [318, 136]]); M.prints(P, 1, SAND, 0.8, 0.022); fade(1 - a, () => { J.sack(66, 240, 1.1); J.sack(94, 244, 1); O.pot(122, 244, 34); J.jar(42, 246, 40); F.sheaf(146, 244, 1); }); if (a > 0 && b < 1) fade(a * (1 - b), () => W.silver(96, 244, 16, 1.7)); if (a > 0) one(166, 226, LAMP, 5, 1 - ramp(s, 2.8, 3.2), now); if (b > 0) { const [x, y] = P(k * 0.72), z = lerp(1, 0.5, k), X = k > 0 ? x : 96, Y = k > 0 ? y - 6 : 236, e = ramp(k, 0, 0.08), u = lerp(96, X, e), v = lerp(236, Y, e); fade(b, () => at(u, v, 0, () => { g.scale(z * 1.2, z * 1.2); shape([[-13, 6], [-17, -4, -4, -10], [-8, -18], [-2, -14], [2, -19], [5, -14], [10, -17], [4, -10], [17, -4, 13, 6], [0, 10, -13, 6]]); g.closePath(); fill('#7c4a40'); ink('246,222,176', 1, 1.3); seg(-4, -10, 4.4, -10, STRAW, 1, 2.6); })); if (k > 0) one(u + 24 * z, v - 4, LAMP, 6.4 * z, 1, now); }
    },
    buy({ s, now }) {
      // 山脚下，银子递过去，牵回来一头牛、两只羊、一罐酒；一家人坐下，利未人也在里面
      const k = ramp(s, 0.2, 2), v = ramp(s, 1.6, 4.4), q = ramp(s, 3.6, 6.4); field(now, { gy: 140, k: 0.45 }); holy(330, 72, 150, 168, now, { k: 0.36 }); J.ground(164, '#2f4a3a'); hands([[36, 232, 6.4, GUEST]], now); W.silver(lerp(150, 58, k), 242, 9, 1.1); S.beast('ox', lerp(20, 104, v), 204, 0.9, v < 1 ? now * 4 : 0); S.beast('sheep', lerp(-20, 176, v), 210, 0.75, v < 1 ? now * 5 : 0); S.beast('sheep', lerp(-50, 210, v), 202, 0.7, v < 1 ? now * 5 : 0); O.supper(214, 242, 74, now, 'family', () => { J.jar(196, 246, 26); F.bread(222, 242, 12); W.roast(246, 242, 0.6); }, 0.35 + 0.65 * q); const X = lerp(360, 268, q); one(X, 214, PRIEST, 6.2, 1, now);
    },
    store({ s, now }) {
      // 太阳走了三趟；第三年，粮食、油、酒都搬出来，堆在城门里
      const d = (Math.min(2.999, ramp(s, 0, 3.6) * 3)) % 1, k = ramp(s, 3, 6.6); field(now, { gy: 140, k: 0.45 }); if (s < 3.6) J.sun(lerp(40, 360, d), 96 - Math.sin(Math.PI * d) * 60, 12, now); J.town(200, 200, 1.35, now, 0.8); for (let n = 0; n < 15; n++) { const a = ramp(k * 15, n, n + 1.6), row = n < 7 ? 0 : n < 12 ? 1 : 2, i = row === 0 ? n : row === 1 ? n - 7 : n - 12, x = 200 + (i - [3, 2, 1][row]) * 27, y = 250 - row * 21; if (a > 0) fade(a, () => { const Y = y - (1 - a) * 18; n % 3 === 0 ? J.sack(x, Y, 0.92) : n % 3 === 1 ? O.pot(x, Y, 28) : O.basket(x, Y, 0.95, '#c8a45c'); }); } hands([[76, 240, 6], [106, 252, 5.4], [322, 244, 6], [296, 254, 4.8]], now);
    },
    full({ s, now }) {
      // 几种没有田地的人从四面走来，围着那堆粮食坐下，都有了饼
      const k = ramp(s, 0, 4), q = ramp(s, 3.8, 5.4); field(now, { gy: 140, k: 0.4 }); J.town(200, 196, 1.35, now, 0.9); glow(200, 222, 150, 0.45, GOLD); for (const [x, y, c] of [[176, 226, 0], [200, 228, 1], [224, 226, 2], [188, 208, 2], [212, 208, 0]]) c === 0 ? J.sack(x, y, 0.92) : c === 1 ? O.pot(x, y, 28) : O.basket(x, y, 0.95, '#c8a45c'); [[-20, 230, 112, 230, PRIEST, 6.6], [420, 226, 288, 230, GUEST, 6.6], [60, 290, 152, 252, LAMP, 4], [100, 296, 172, 260, LAMP, 3.6], [330, 292, 244, 252, WIDOW, 6], [-60, 250, 92, 250, PRIEST, 5.4], [470, 244, 310, 250, GUEST, 5], [280, 300, 214, 262, LAMP, 3.8]].forEach(([x0, y0, x1, y1, c, r], n) => { const x = lerp(x0, x1, k), y = lerp(y0, y1, k); one(x, y, c, r, 1, now); if (q > 0) F.bread(x + (n % 2 ? -13 : 13), y + 7, 7, q, n); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
