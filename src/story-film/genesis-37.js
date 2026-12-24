// 《创世记》第 37 章故事版的画面：长袍、麦捆和日月星的两个梦、去找哥哥们、枯井、商队和二十块银子、沾了血的袍子、父亲的哀哭。
// 光的说法（到书末一致）：约瑟 金；雅各 大一点的橙金；众兄弟 蓝白，流便大一点；犹大 橙；便雅悯 淡绿；以实玛利商人 橙黄（和第 39 章同色）；米甸人 沙褐；波提乏 青。
// 长袍只摊开、铺着画，不套在光点上；血只是袍角一小块暗红的渍。坑照当时的样子：口小肚大、凿在石头里存雨水的坑，剖开来看。
// 方向：埃及在左（西南）。第 39 章开头的商队接着这里的最后几刻：骆驼往左走，约瑟被一根绳子牵在后面。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { JACOB, RND, kin } from './genesis-36.js';
import { EGYPT, TRADER } from './genesis-39.js';

export const JUDAH = '246,132,66', BENJ = '168,238,150', MIDIAN = '206,160,140', SILVER = '214,228,248', BRO = '196,214,255';
/** 十个哥哥站的位置，不排成直线。0 流便、3 犹大 */
export const TEN = [[0, 2], [19, -8], [34, 9], [52, -3], [69, 10], [84, -9], [102, 4], [118, -7], [133, 9], [150, 0]];
const STARSET = '255,244,214';

/** 第 37、38 章共用：长袍、坑、碎银、羊群、说话的光点、哥哥们 */
export function house37(K) {
  const A = kin(K), { g, at, ell, fill, ink, light, path, ring, seg } = K, { J, haze, see, shape, who } = A;
  const joseph = (x, y, now, a = 1, r = 6.6) => { if (a <= 0.01) return; haze(x, y, r * 6.4, r * 5.4, 0.8 * a); light(x, y, r * (1 + 0.05 * Math.sin(now * 2.2)), GOLD, a); };
  const bro = (n, x, y, now, a = 1, z = 1) => { see(a * 0.5, () => { ell(x, y + 10 * z, 8 * z, 2.4 * z); fill('#05070f'); }); light(x, y, (n === 0 ? 6 : 4.8) * z * (1 + 0.04 * Math.sin(now * 2 + n * 1.7)), n === 3 ? JUDAH : BRO, a); if (n === 0) ring(x, y, 10 * z, BRO, 0.7 * a, 1); };
  /** 说话：一粒粒散开的小光，从 (x0,y0) 飘向 (x1,y1) */
  const words = (x0, y0, x1, y1, now, c, a = 1, n = 16) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (now * 0.24 + m / n) % 1, u = 0.1 + t * 0.8, w = Math.sin(m * 2.4) * (4 + 11 * t); ell(lerp(x0, x1, u) + w * 0.3, lerp(y0, y1, u) + w - Math.sin(Math.PI * u) * 8, 1.7, 1.4); fill(`rgba(${c},${0.95 * a * Math.sin(Math.PI * t)})`); } };
  /** 约瑟的长衣，当一幅织了彩条的布平铺在地上：不画领口袖子，免得像躺着的人。左上角翻过来，右边垂着流苏；约 156 长 86 宽，中间在 (x, y)。done 织好的彩条有几成；stain 右下角的渍有多大；flat 压扁多少（铺在地上 0.62） */
  const robe = (x, y, k, { rot = 0, done = 1, stain = 0, flat = 0.62, a = 1 } = {}) => see(a, () => at(x, y, 0, () => {
    g.scale(k, k * flat); g.rotate(rot); const B = () => { shape([[-40, -43], [0, -48, 34, -43], [58, -41, 74, -46], [79, -20, 75, 0], [72, 22, 77, 44], [50, 48, 24, 43], [-10, 39, -44, 45], [-62, 47, -74, 43], [-78, 20, -74, -6]]); g.closePath(); };
    g.save(); g.translate(3, 8); B(); fill('rgba(4,6,14,0.5)'); g.restore(); for (let n = 0; n < 22; n++) seg(75 + Math.sin(n * 0.5) * 2, -43 + n * 4.1, 86 + Math.sin(n * 0.5) * 3 + (n % 2) * 2, -44 + n * 4.2, '240,226,196', 0.95, 1.5);
    B(); fill('#d6c7a4'); g.save(); B(); g.clip();
    const BANDS = [[62, 8, '#a8432f'], [53, 4, '#2f7f8c'], [42, 7, '#d99a3c'], [32, 4, '#a8432f'], [18, 8, '#2f7f8c'], [8, 4, '#d99a3c'], [-6, 8, '#a8432f'], [-16, 4, '#2f7f8c'], [-31, 8, '#d99a3c'], [-41, 4, '#a8432f'], [-56, 8, '#2f7f8c'], [-67, 4, '#d99a3c']];
    BANDS.forEach(([u, w, c], n) => { const q = cl(done * BANDS.length - n); if (q <= 0) return; const V = 50, E = -V + 2 * V * q; g.beginPath(); g.moveTo(u, -V); g.quadraticCurveTo(u + 4, 0, u, E); g.lineTo(u + w, E); g.quadraticCurveTo(u + w + 4, 0, u + w, -V); g.closePath(); fill(c); if (w > 6) for (let v = -V + 7; v < E - 3; v += 8) path([[u + 2, v + 2.4], [u + w / 2 + 1, v - 2], [u + w, v + 2.4]]), ink('248,232,196', 0.85, 1.1); });
    for (const [p, q] of [[[-50, 18], [0, 10, 40, 20]], [[-20, -22], [24, -28, 72, -20]], [[10, 34], [40, 28, 70, 32]]]) { shape([p, q]); ink('60,44,40', 0.5, 2); shape([[p[0], p[1] - 2], [q[0], q[1] - 2, q[2], q[3] - 2]]); ink('255,244,214', 0.4, 1); }
    if (stain > 0.01) { shape([[78, 48], [78 - 40 * stain, 50, 78 - 34 * stain, 32], [78 - 22 * stain, 16, 82, 20]]); g.closePath(); fill('rgba(92,18,24,0.94)'); for (const [u, v, r] of [[36, 27, 2.4], [40, 38, 1.8]]) { ell(u, v, r * stain, r * stain); fill('rgba(92,18,24,0.9)'); } } g.restore(); B(); ink('255,244,214', 1, 1.7);
    shape([[-40, -43], [-52, -20, -74, -6], [-62, -8, -44, -2], [-34, -16, -26, -24], [-34, -36, -40, -43]]); g.closePath(); fill('#a89a7c'); ink('255,244,214', 1, 1.4); seg(-48, -7, -31, -26, '132,112,86', 0.8, 1.2);
  }));
  /** 坑，剖开来看：口窄肚大，凿在石头里。口在 (x, y)，肚宽约 150，深约 104。dry 底上的裂纹 */
  const pit = (x, y, k = 1, { dry = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); const W = () => { shape([[-19, 0], [-17, 14, -19, 24], [-60, 36, -72, 66], [-80, 92, -62, 102], [0, 110, 62, 102], [80, 92, 72, 66], [60, 36, 19, 24], [17, 14, 19, 0]]); }; W(); g.closePath(); const q = g.createLinearGradient(0, 0, 0, 106); q.addColorStop(0, '#1a1520'); q.addColorStop(1, '#0a0911'); g.fillStyle = q; g.fill(); W(); ink(CLAY, 1, 2.2); for (const e of [-1, 1]) { shape([[e * 24, 2], [e * 22, 14, e * 25, 21], [e * 66, 33, e * 78, 65], [e * 86, 94, e * 66, 107]]); ink(CLAY, 0.4, 1); for (let n = 0; n < 6; n++) seg(e * (38 + n * 6), 36 + n * n * 1.5, e * (33 + n * 6), 42 + n * n * 1.6, CLAY, 0.4, 1.1); } if (dry) { for (const P of [[[-52, 100], [-36, 95], [-24, 101], [-8, 97]], [[8, 103], [22, 97], [38, 101], [54, 96]], [[-36, 95], [-32, 89]], [[22, 97], [26, 91]]]) { path(P); ink('176,138,104', 0.9, 1.3); } for (const [a, b, r] of [[-46, 97, 4], [44, 95, 5], [58, 97, 3]]) { ell(a, b, r, r * 0.66); fill('#6a5648'); ink(CLAY, 0.8, 0.8); } }
    for (const e of [-1, 1]) for (const [u, r] of [[25, 7], [38, 6], [49, 4.6]]) { ell(e * u, -3, r, r * 0.6); fill('#6e5a4c'); ink(CLAY, 1, 1); } });
  /** 地面剖开：y 以下是一层层的石头 */
  const rockcut = (y) => { g.fillStyle = '#3a2c2a'; g.fillRect(L - 300, y, R - L + 600, 700); for (let n = 0; n < 9; n++) { g.beginPath(); for (let x = L; x <= R; x += 14) g.lineTo(x, y + n * 15 + (n ? Math.sin(x * 0.017 + n * 2) * 4 : 0)); ink(CLAY, n ? 0.24 : 0.95, n ? 0.9 : 1.5); } for (let n = 0; n < 90; n++) { const x = L + RND[n + 400] * (R - L), v = y + 10 + RND[n + 500] * 120; seg(x, v, x + 7 + RND[n] * 8, v - 1, CLAY, 0.26, 1); } };
  /** 坑口，从地面上看：一圈石头围着的黑口 */
  const mouth = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); ell(0, 0, 33, 11); fill('#07070d'); ink(CLAY, 0.9, 1.4); g.save(); ell(0, 0, 32, 10.4); g.clip(); ell(0, -5, 32, 10.4); ink('150,112,88', 0.8, 3); g.restore(); for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU, r = 4.6 + RND[n + 90] * 3; ell(Math.cos(t) * 37, Math.sin(t) * 13.4, r * 1.35, r * 0.8, RND[n]); fill(n % 2 ? '#75604f' : '#665244'); ink(CLAY, 1, 0.9); } });
  /** 一块碎银 */
  const chip = (x, y, k, t = 0) => at(x, y, t, () => { g.scale(k, k); path([[-5, 2], [-4, -3], [1, -4.4], [5.4, -1], [3.6, 3.4], [-2, 4]]); g.closePath(); fill('#a5b3cb'); ink('240,246,255', 1, 1); path([[-3, 2.4], [1, 1.6], [3, 2.6]]); ink('88,102,134', 0.9, 0.8); });
  /** 一群羊。[x, y] 列表；eat 低头吃草 */
  const flock = (P, k, now, walk = 0, eat = 1) => [...P].sort((a, b) => a[1] - b[1]).forEach(([x, y], n) => at(x, y, 0, () => { g.scale(n % 3 ? 1 : -1, 1); A.sheep(0, 0, k, walk ? now * 5 + n : n, n % 4 === 1 ? 0 : eat); }));
  /** 一捆麦子，立在 (x, y)，约 60 高。lean 倒向哪边（弧度） */
  const sheaf = (x, y, k, lean = 0, now = 0, a = 1) => see(a, () => at(x, y, lean, () => { g.scale(k, k); for (let n = -8; n <= 8; n++) { const u = n / 8, tx = u * 14.5 + Math.sin(now + n) * 0.5, ty = -57 - (n & 1) * 5 + ((n * n) % 5); seg(u * 12.5, (n * n) % 3, tx, ty, n & 1 ? '206,158,74' : '240,206,124', 1, 2.1); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(tx + e * 1.5, ty + m * 3.4, 1.3, 2.4, e * 0.5); fill('#f0c870'); } seg(tx, ty - 1, tx + u * 2, ty - 10, '255,230,160', 0.8, 0.8); } for (const v of [-13, -33]) for (const d of [0, 2.4]) seg(-13.4, v + d, 13.4, v + d + 0.8, d ? '176,124,58' : '255,226,158', 1, 1.5); }));
  /** 草席：素色，一道道编纹。P 四个角：左上、右上、右下、左下 */
  const mat = ([a, b, c, d]) => { path([a, b, c, d]); g.closePath(); fill('#5b4a38'); ink('196,164,116', 0.9, 1.3); for (let n = 1; n < 11; n++) { const u = n / 11; seg(lerp(a[0], d[0], u), lerp(a[1], d[1], u), lerp(b[0], c[0], u), lerp(b[1], c[1], u), '196,164,116', 0.32, 0.9); } for (let n = 1; n < 22; n++) { const u = n / 22; for (let m = n % 2; m < 11; m += 2) { const v = m / 11, w = (m + 1) / 11, X = (q) => lerp(lerp(a[0], b[0], u), lerp(d[0], c[0], u), q), Y = (q) => lerp(a[1], d[1], q); seg(X(v), Y(v), X(w), Y(w), '196,164,116', 0.16, 0.8); } } };
  /** 牵着的绳子 */
  const stone = (x, y, z = 1) => { const w = (5 + RND[Math.abs(Math.round(x * 7 + y)) % 800] * 5) * z; ell(x + 1, y + 2, w * 1.1, w * 0.4); fill('rgba(5,7,15,0.4)'); shape([[x - w, y + w * 0.3], [x - w * 0.9, y - w * 0.6, x - w * 0.1, y - w * 0.62], [x + w * 0.8, y - w * 0.5, x + w, y + w * 0.3], [x, y + w * 0.55, x - w, y + w * 0.3]]); g.closePath(); fill('#66564a'); ink('176,138,104', 0.8, 0.9); };
  const rope = (x0, y0, x1, y1, sag = 10, a = 1) => { shape([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1]]); ink('90,64,40', a, 3); shape([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1]]); ink('236,204,140', a, 1.5); };
  /** 心里想的：一团软边的暗蓝，里面再画东西 */
  const memory = (x, y, rx, ry, a, f, c = '104,128,200') => see(a, () => { haze(x, y, rx, ry, 1.7, c); haze(x, y, rx * 0.8, ry * 0.8, 1, '20,26,56'); f(); });
  /** 帐篷里面：一幅幅黑羊毛毯子做的墙、柱子、地毯 */
  const inside = (now, lit = 1) => { g.fillStyle = '#1d151c'; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let q = L; q < R; q += 13) { shape([[q, -200], [q + Math.sin(q) * 5, 60, q + Math.sin(q * 2) * 3, 198]]); ink(CLAY, 0.17, 1); } shape([[L, 26], [40, 58, 200, 22], [330, 58, R, 18]]); ink(CLAY, 0.8, 2.4); for (const y of [92, 98, 150, 156]) seg(L, y, R, y, '196,96,74', 0.28, 1.6); A.ground(198, '#33241f', 0.5); for (const q of [-150, 18, 382, 550]) seg(q, -200, q, 206, WOODC, 1, 5); mat([[60, 222], [340, 222], [384, 286], [16, 286]]); if (lit) haze(200, 160, 260 * lit, 130 * lit, 0.9 * lit, '255,190,110'); };
  return { ...A, bro, chip, flock, inside, joseph, mat, memory, mouth, pit, robe, rockcut, rope, sheaf, stone, words };
}

export const BEATS = [
  { at: '雅各住在迦南，就是', set: 'home', dur: 7, p: { on: 1 } },
  { at: '他就去报告给父亲', set: 'report', dur: 7, p: { on: 1 } },
  { at: '他给约瑟做了一件长袍', set: 'coat', dur: 7.5, p: { on: 1 } },
  { at: '没法和和气气地跟他说话', set: 'cold', dur: 7, p: { on: 1 } },
  { at: '我们正在田里捆麦子', set: 'sheaves', dur: 8, p: { on: 1 } },
  { at: '你真要作王管我们吗', set: 'rule', dur: 6.5, p: { on: 1 } },
  { at: '十一颗星星向我下拜', set: 'stars', dur: 8, p: { on: 1 } },
  { at: '这一次父亲也在听', set: 'rebuke', dur: 6.5, p: { on: 1 } },
  { at: '父亲却把这件事记在心里', set: 'keep', dur: 7, p: { on: 1 } },
  { at: '约瑟就从希伯仑的山谷出发', set: 'send', dur: 7.5, p: { on: 1 } },
  { at: '他在野地里转来转去', set: 'wander', dur: 8, p: { on: 1 } },
  { at: '我们到多坍去吧', set: 'dothan', dur: 7.5, p: { on: 1 } },
  { at: '他们远远地看见他', set: 'plot', dur: 7, p: { on: 1 } },
  { at: '那个做梦的大人物来了', set: 'dream', dur: 7.5, p: { on: 1 } },
  { at: '大哥流便听见了', set: 'reuben', dur: 7.5, p: { on: 1 } },
  { at: '他们剥下他身上那件长袍', set: 'strip', dur: 6.5, p: { on: 1 } },
  { at: '那坑是空的，里面没有水', set: 'down', dur: 7, p: { on: 1 } },
  { at: '他们坐下吃饭', set: 'bread', dur: 8, p: { on: 1 } },
  { at: '犹大对兄弟们说', set: 'judah', dur: 7, p: { on: 1 } },
  { at: '约瑟从坑里被拉了上来', set: 'up', dur: 7.5, p: { on: 1 } },
  { at: '价钱是二十块银子', set: 'silver', dur: 8, p: { on: 1 } },
  { at: '他们就把约瑟带到埃及去了', set: 'away', dur: 8, p: { on: 1 } },
  { at: '流便回到坑边一看', set: 'empty', dur: 7, p: { on: 1 } },
  { at: '把约瑟的长袍蘸在血里', set: 'dip', dur: 6.5, p: { on: 1 } },
  { at: '是不是你儿子的袍子', set: 'show', dur: 7, p: { on: 1 } },
  { at: '约瑟一定是被撕碎了', set: 'know', dur: 7, p: { on: 1 } },
  { at: '腰间围上粗麻布', set: 'mourn', dur: 8, p: { on: 1 } },
  { at: '他不肯接受安慰', set: 'refuse', dur: 7.5, p: { on: 1 } },
  { at: '那些米甸人把他卖到了埃及', set: 'egypt', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg } = K;
  const H = house37(K), { J, bro, camp, chip, fire, flock, folk, garden, gone, haze, inside, jacob, joseph, longTent, mat, memory, mouth, oak, pit, robe, rockcut, rope, see, shape, sheaf, stone, sun, tent, walk, who, words } = H;
  const along = (P) => { const D = P.slice(1).map((b, n) => Math.hypot(b[0] - P[n][0], b[1] - P[n][1])), S = D.reduce((a, b) => a + b, 0); return (q) => { let d = cl(q) * S; for (let n = 0; n < D.length; n++) { if (d <= D[n] || n === D.length - 1) { const k = Math.min(1, d / D[n]); return [lerp(P[n][0], P[n + 1][0], k), lerp(P[n][1], P[n + 1][1], k)]; } d -= D[n]; } }; };
  const trail = (F, k, c = CLAY, gap = 0.03) => { for (let q = 0, n = 0; q < k; q += gap, n++) { const [x, y] = F(q); ell(x, y + 10 + (n % 2 ? 2.4 : -1), 2.4, 1.3); fill(`rgba(${c},0.85)`); } };
  /** 旷野：干草、石头、矮山 */
  const wild = (now, { y = 156, day = 0.55, soil = '#46403a' } = {}) => { H.air(day, y + 40); hills(y, L, R, 0.9); H.ground(y, soil); for (let n = 0; n < 46; n++) { const x = L + RND[n + 200] * (R - L), v = y + 10 + RND[n + 260] * (276 - y); n % 3 ? J.shrub(x, v, 0.7 + (v - y) * 0.004) : stone(x, v); } };
  const mount = (x, y, w, h, c = '#2c4a48') => { shape([[x - w / 2, y + 2], [x - w * 0.22, y - h * 0.95, x, y - h], [x + w * 0.26, y - h * 0.9, x + w / 2, y + 2]]); g.closePath(); fill(c); ink('150,206,186', 0.9, 1.2); for (let n = -2; n <= 2; n++) seg(x + n * w * 0.1, y - h * (0.7 - Math.abs(n) * 0.1), x + n * w * 0.15 + 5, y - h * 0.2, '150,206,186', 0.3, 0.8); };
  /** 当中围着的十个：圆圈的位置 */
  const RING = (cx, cy, rx, ry) => Array.from({ length: 10 }, (_, n) => { const t = (n / 10) * TAU + 0.3 + (RND[n + 700] - 0.5) * 0.3; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });

  const all = {
    home({ now, p }) {
      // 傍晚的营地：一顶大长帐，橙金的光坐在前面。儿子们一个个从大小帐篷里出来，站到两边：十个蓝白（一个橙）、一个金、一个小的淡绿
      const k = p.on; camp(now, { day: 0.34, y: 160 }); oak(356, 186, 104, now, 1); tent(40, 190, 1.4); tent(330, 206, 1.4); longTent(190, 214, 230, { door: 0 }); for (let n = 0; n < 12; n++) { const a = ease(cl(k * 2 - n * 0.08)), t = Math.PI * (1.04 - (n / 11) * 1.08), x = 190 + Math.cos(t) * 146, y = 224 + Math.sin(t) * 38, sx = lerp(190, x, a), sy = lerp(208, y, a); if (a <= 0.01) continue; if (n === 10) joseph(sx, sy, now, cl(a * 3), 6); else if (n === 11) light(sx, sy, 4, BENJ, cl(a * 3)); else bro(n, sx, sy, now, cl(a * 3), 0.9); } jacob(190, 222, now, 1, 9);
    },
    report({ now, p }) {
      // 左边野地里几个哥哥离开羊群、聚在一处；金光走回右边父亲的帐前，一粒粒的话飘过去
      const k = p.on, a = ease(cl(k * 1.5)); camp(now, { day: 0.6, y: 154, far: 0 }); flock([[26, 188], [64, 178], [100, 190], [30, 232], [-40, 200], [-90, 226], [-150, 196]], 0.72, now); for (const [n, x, y] of [[1, 66, 214], [2, 84, 224], [4, 60, 232], [5, 92, 208]]) bro(n, x, y, now, 1, 0.95); longTent(326, 214, 150, { door: -0.4 }); const x = lerp(108, 232, a); walk(108, 242, 232, 246, a, CLAY); words(x, 232, 296, 222, now, GOLD, ramp(k, 0.55, 0.8)); jacob(304, 226, now, 1, 8.4); joseph(x, 232, now, 1, 7);
    },
    coat({ now, p }) {
      // 帐前地上铺开一件长衣，彩条一道道织出来；父亲在左，约瑟在右
      const k = p.on; camp(now, { day: 0.4, y: 128, far: 0 }); longTent(200, 168, 200, { door: 0 }); mat([[84, 184], [330, 184], [372, 278], [40, 278]]); haze(206, 228, 150, 60, 0.5 + 0.5 * k); robe(206, 232, 1.12, { done: cl(k * 1.2) }); jacob(46, 214, now, 1, 9.4); joseph(lerp(388, 362, k), 206, now, 1, 7.4);
    },
    cold({ now, p }) {
      // 父亲的光照着约瑟，两点靠在一起；十个哥哥背过身，退到左边的暗处，光也冷下去
      const k = p.on, a = ease(k); camp(now, { night: 1, y: 160, far: 0 }); longTent(316, 208, 150, { door: -0.2 }); haze(300, 230, 130 * a, 60 * a, 1.2 * a, JACOB); TEN.forEach(([dx, dy], n) => { const b = ease(cl(k * 1.5 - n * 0.05)); bro(n, lerp(170 + dx * 0.55, 26 + dx * 0.84, b), lerp(226 + dy * 1.6, 214 + dy * 2.2, b), now, 1 - 0.35 * b, 1); }); { const q = g.createLinearGradient(-20, 0, 210, 0); q.addColorStop(0, `rgba(5,8,20,${0.55 * a})`); q.addColorStop(1, 'rgba(5,8,20,0)'); g.fillStyle = q; g.fillRect(L - 300, 162, 210 - L + 300, 600); } jacob(330, 226, now, 1, 9); joseph(302, 234, now, 1, 7.4);
    },
    sheaves({ now, p }) {
      // 梦里的麦田：中间一捆本来倒在地上，自己立起来，发光；周围十捆围过来，一捆捆弯下去
      const k = p.on, up = ease(cl(k * 2)), b = ease(cl(k * 2 - 0.9)); H.air(0.66, 190); hills(138, L, R, 0.7); H.ground(138, '#5a4a2e'); for (let r = 0; r < 7; r++) for (let x = L + (r % 2) * 7; x < R; x += 14 + r) seg(x, 146 + r * r * 2.6 + r * 5, x + 1, 141 + r * r * 2.6 + r * 4, '236,200,116', 0.6, 1.3); haze(200, 196, 170 * up, 110 * up, 1.1 * up);
      const P = [[52, 178, 1], [118, 164, 1], [282, 164, -1], [348, 178, -1], [24, 218, 1], [376, 218, -1], [70, 258, 1], [142, 272, 1], [262, 272, -1], [334, 258, -1]]; const D = P.map(([x, y, e], n) => () => { const q = ease(cl(b * 1.5 - n * 0.05)), mx = lerp(x + (x - 200) * 0.35, x, ease(cl(k * 1.6))); sheaf(mx, y, 0.8 + (y - 164) * 0.0016, e * 1.42 * q, now); }); D.slice(0, 6).forEach((f) => f()); at(200, 240, 0, () => sheaf(0, 0, 1.75, lerp(1.45, 0, up), now)); D.slice(6).forEach((f) => f());
    },
    rule({ now, p }) {
      // 夜里的火堆边。十点光从四面朝金光逼近，质问的话一粒粒打过去；犹大的橙、流便的大光都在里头
      const k = p.on, a = ease(k); camp(now, { night: 1, y: 156, far: 0 }); fire(92, 190, 0.9, now); tent(330, 176, 1.3); haze(200, 224, 200, 70, 0.8 * a, '120,150,230'); RING(200, 224, lerp(172, 74, a), lerp(54, 32, a)).forEach(([x, y], n) => { bro(n, x, y, now, 1, 1.08); words(x, y, lerp(x, 200, 0.75), lerp(y, 224, 0.75), now + n * 0.31, n === 3 ? JUDAH : BRO, ramp(k, 0.25, 0.6), 7); }); joseph(200, 224, now, 1, lerp(8, 6.4, a));
    },
    stars({ now, p }) {
      // 第二个梦。太阳、月亮和十一颗星从高处一起降下来，低低地围着一点金光
      const k = p.on, a = ease(cl(k * 1.08)); K.sky(1); hills(214, L, R, 0.7); H.ground(216, '#1d2338', 0.6); haze(200, 236, 190 * a, 70 * a, 1.2 * a); sun(lerp(70, 92, a), lerp(38, 190, a), 15, now); moon(lerp(330, 308, a), lerp(38, 190, a), 1); for (let n = 0; n < 11; n++) { const t = Math.PI * (1.08 + (n / 10) * 0.84), u = Math.PI * (1.17 + (n / 10) * 0.66), b = ease(cl(k * 1.5 - RND[n + 30] * 0.4)), x = lerp(200 + Math.cos(t) * (120 + RND[n] * 70), 200 + Math.cos(u) * 84, b), y = lerp(92 + Math.sin(t) * (50 + RND[n + 9] * 34), 238 + Math.sin(u) * (74 + (RND[n + 60] - 0.5) * 26), b), r = 7 + Math.sin(now * 2 + n) * 0.8; haze(x, y, 17, 17, 0.9, STARSET); for (let m = 0; m < 4; m++) { const v = (m / 4) * Math.PI + b * 0.4, w = m % 2 ? r * 0.55 : r; seg(x - Math.cos(v) * w, y - Math.sin(v) * w, x + Math.cos(v) * w, y + Math.sin(v) * w, STARSET, 1, 1.5); } ell(x, y, 2.4, 2.4); fill('#fff6dc'); } joseph(200, 246, now, 1, 8);
    },
    rebuke({ now, p }) {
      // 帐篷里，灯下。父亲的光变大、朝他说话；约瑟的光低下去；哥哥们挤在后面听着
      const k = p.on, a = ease(k); inside(now, 0.8); J.lamp(200, 196, 1, now, 1); for (let n = 0; n < 10; n++) bro(n, 236 + (n % 5) * 30 + (n > 4 ? 14 : 0), 186 - (n > 4 ? 18 : 0) + RND[n] * 6, now, 0.85, 0.8); who(JACOB, lerp(76, 104, a), 222, now, 1, lerp(9, 13.5, a), 2); words(122, 222, 248, lerp(232, 248, a), now, JACOB, ramp(k, 0.15, 0.45), 20); joseph(lerp(256, 272, a), lerp(232, 256, a), now, 1, lerp(8, 6, a));
    },
    keep({ now, p }) {
      // 夜深了。哥哥们围着远处的火，背着这边。父亲一个人坐在帐前，那个梦里的日月星小小地聚到他的光里
      const k = p.on, a = ease(k); camp(now, { night: 1, y: 164, far: 0 }); fire(66, 206, 0.8, now); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU; bro(n, 66 + Math.cos(t) * 44, 204 + Math.sin(t) * 19, now, 0.8, 0.8); } longTent(292, 224, 196, { door: 0 }); const y = lerp(96, 214, a), R0 = lerp(66, 19, a); haze(292, y, 100, 60, 1.1, '120,146,220'); haze(292, 226, 80 * a, 50 * a, a, JACOB); for (let n = 0; n < 13; n++) { const t = (n / 13) * TAU - Math.PI / 2 + now * 0.05, x = 292 + Math.cos(t) * R0, v = y + Math.sin(t) * R0 * 0.55, z = lerp(1, 0.55, a); if (n === 0) { ell(x, v, 7 * z, 7 * z); fill('#ffe29e'); ink('255,244,214', 1, 1); } else if (n === 1) { ell(x, v, 6 * z, 6 * z); fill('#dfe6f6'); ink(LAMP, 1, 1); } else for (const d of [0, 1]) seg(x - (d ? 0 : 5 * z), v - (d ? 5 * z : 0), x + (d ? 0 : 5 * z), v + (d ? 5 * z : 0), STARSET, 1, 1.4); } jacob(292, 230, now, 1, 9);
    },
    send({ now, p }) {
      // 清早的山谷。父亲留在左边帐前；约瑟沿着谷里的路往右走远，越走越小
      const k = p.on; H.air(0.72, 190); sun(62, 78, 12, now); mount(-60, 176, 260, 74); mount(150, 172, 220, 60, '#294440'); mount(420, 176, 300, 96); mount(620, 180, 300, 80); H.ground(170, '#3b4438'); garden(170, 120, 1, now, (x, u) => x > -20 && x < 420 && u > 0.05, 0.7); const F = along([[96, 236], [160, 250], [230, 238], [262, 214], [300, 198], [338, 178]]); for (const d of [-1, 1]) { path(Array.from({ length: 25 }, (_, n) => { const [x, y] = F(n / 24); return [x, y + 8 + d * lerp(9, 2, n / 24)]; })); ink(CLAY, 0.8, 1.3); } oak(24, 214, 96, now, 0); longTent(84, 216, 130, { door: 0.2 }); jacob(104, 226, now, 1, 9); const q = ease(k) * 0.93 + 0.06, [x, y] = F(q); trail(F, q, CLAY, 0.035); joseph(x, y - 2, now, 1, lerp(7.6, 4, q));
    },
    wander({ now, p }) {
      // 示剑，两座山中间的空野地，一只羊也没有。约瑟的脚印绕来绕去；右边走来一点淡色的光，停在他跟前
      const k = p.on, q = ease(cl(k * 1.35)); H.air(0.5, 190); mount(56, 172, 300, 104); mount(350, 172, 300, 116); mount(-220, 174, 260, 80); mount(640, 174, 280, 84); H.ground(170, '#3d4539'); garden(170, 122, 1, now, (x, u, kind) => kind !== 'grass', 0.8); const F = along([[-10, 200], [70, 204], [128, 226], [100, 256], [44, 246], [62, 214], [150, 196], [230, 214], [214, 254], [146, 262], [130, 232], [196, 218]]); trail(F, q, GOLD, 0.017); const m = ease(cl(k * 2 - 0.95)); if (m > 0.01) { walk(400, 236, 256, 230, m, CLAY); who('222,206,190', lerp(410, 246, m), lerp(228, 220, m), now, 1, 6, 1); words(238, 220, 208, 217, now, '222,206,190', ramp(m, 0.9, 1), 8); } const [x, y] = F(q); joseph(x, y, now, 1, 7);
    },
    dothan({ now, p }) {
      // 他翻过一道山梁：底下一片平地，羊群、十点光都在那里。他沿坡往下走
      const k = p.on; H.air(0.62, 180); hills(118, L, R, 0.8); g.fillStyle = '#3f4d3c'; g.fillRect(L - 300, 118, R - L + 600, 600); for (let n = 0; n < 6; n++) seg(L, 124 + n * 12, R, 124 + n * 12, '150,206,160', 0.2, 0.8); flock([[206, 142], [236, 150], [266, 140], [296, 152], [326, 142], [354, 156], [250, 164], [310, 168], [380, 144], [460, 150], [500, 160]], 0.42, now); for (let n = 0; n < 10; n++) bro(n, 226 + n * 14.5, 184 + (n % 3) * 7, now, 1, 0.62); tent(378, 186, 0.7);
      shape([[L - 60, 118], [20, 128, 96, 172], [150, 206, 230, 232], [320, 250, R + 60, 262]]); g.lineTo(R + 60, 800); g.lineTo(L - 60, 800); g.closePath(); fill('#39332f'); ink(CLAY, 1, 1.6); for (let n = 0; n < 26; n++) { const x = -160 + n * 26, y = 224 + RND[n] * 50 + Math.max(0, x - 200) * 0.06; if (x < 40 || y > 252) J.shrub(x, y, 1); } const F = along([[-20, 128], [40, 144], [96, 174], [150, 202], [210, 222]]), q = 0.12 + ease(k) * 0.82, [x, y] = F(q); trail(F, q, GOLD, 0.05); joseph(x, y - 8, now, 1, 7.4);
    },
    plot({ now, p }) {
      // 近处右边，十点光压低了聚拢在石头后面；左边远处的路上，一点小小的金光正走过来
      const k = p.on, a = ease(k); wild(now, { y: 142, day: 0.42 }); const F = along([[26, 150], [70, 156], [104, 166], [132, 178]]); for (const d of [-1, 1]) { path(Array.from({ length: 13 }, (_, n) => { const [x, y] = F(n / 12); return [x, y + 6 + d * (1.6 + n * 0.45)]; })); ink(CLAY, 0.7, 1.1); } const [x, y] = F(0.08 + a * 0.72); joseph(x, y - 1, now, 1, lerp(2.8, 4.6, a)); flock([[470, 180], [520, 196], [-60, 200]], 0.7, now);
      haze(306, 232, 150 * a, 70 * a, 1.5 * a, '10,12,30'); RING(302, 232, lerp(120, 46, a), lerp(48, 24, a)).forEach(([u, v], n) => bro(n, u, v, now, 1, 1.12)); for (const [u, v, w, h] of [[216, 252, 44, 24], [246, 266, 60, 26], [372, 268, 70, 34], [186, 268, 40, 16]]) stone(u, v, (w + h) * 0.045);
    },
    dream({ now, p }) {
      // 地上一个黑洞洞的坑口，哥哥们围着。上面是那个梦里立着的麦捆，歪倒、暗下去，朝坑里落
      const k = p.on, a = ease(cl(k * 1.1)); wild(now, { y: 150, day: 0.3 }); mouth(200, 232, 1.9); RING(200, 226, 134, 38).forEach(([x, y], n) => bro(n, x, y, now, 1, 1.05)); memory(200, 92, 130, 86, 1 - 0.55 * a, () => {}); at(200, lerp(128, 226, a), 0, () => { g.save(); g.beginPath(); g.rect(-120, -260, 240, 260 + 8); g.clip(); sheaf(0, lerp(0, 40, ramp(a, 0.6, 1)), lerp(1.5, 0.9, a), 0.95 * ease(cl(a * 1.4)), now, 1 - 0.55 * a); g.restore(); }); haze(200, lerp(90, 210, a), 90 * (1 - a), 60 * (1 - a), 1 - a);
    },
    reuben({ now, p }) {
      // 九点光往右逼过来，大哥流便（大一点、带圈的那点）走出来挡在前面；他心里想的在上头：金光回到父亲的帐前
      const k = p.on, a = ease(cl(k * 1.5)), m = ramp(k, 0.5, 0.9); wild(now, { y: 156, day: 0.36 }); mouth(336, 242, 1.15); TEN.forEach(([dx, dy], n) => { if (n) bro(n, lerp(-60, 22, a) + dx * 0.66, 226 + dy * 2.4, now, 1, 1.05); }); const x = lerp(20, 206, a); walk(60, 246, 200, 246, a, CLAY); bro(0, x, 232, now, 1, 1.7); memory(270, 88, 116, 66, m, () => { ell(262, 112, 96, 13); fill('rgba(70,84,84,0.75)'); longTent(292, 104, 110, { door: 0 }); jacob(296, 108, now, 1, 7); joseph(lerp(190, 270, ramp(k, 0.6, 1)), 108, now, 1, 5.6); });
    },
    strip({ now, p }) {
      // 哥哥们从四面围上来，那件长袍从金光身边被扯走，拖到左边
      const k = p.on, a = ease(cl(k * 1.5)), d = ease(cl(k * 1.8 - 0.7)); wild(now, { y: 148, day: 0.5 }); mouth(366, 214, 0.9); const D = [[-74, -30], [-108, -6], [-96, 20], [-52, 36], [52, 34], [70, 4], [60, -24], [10, -40], [-30, -40], [18, 42]]; haze(258, 214, 90, 50, 0.7); robe(lerp(256, 128, d), lerp(222, 226, d), 0.95, { rot: lerp(0.3, -0.08, d) + Math.sin(now * 6) * 0.03 * (1 - d) }); D.forEach(([u, v], n) => { const g0 = n < 4 ? lerp(258, 130, d) : 258; bro(n, g0 + u * lerp(2.2, 1, a), 214 + v * lerp(1.5, 1, a), now, 1, 1.05); }); if (d > 0.05) for (let n = 0; n < 5; n++) seg(196 + n * 3, 206 + n * 8, 196 + n * 3 + 26 * (1 - Math.abs(d - 0.5)), 206 + n * 8, LAMP, 0.6 * Math.sin(Math.PI * d), 1.3); joseph(262, 214, now, 1, lerp(7.6, 6.2, d));
    },
    down({ now, p }) {
      // 把地剖开来看：口小肚大的坑，底是干裂的。金光从坑口落到底，坑口围着哥哥们，袍子留在上面
      const k = p.on, f = cl((k - 0.12) * 1.7), y = lerp(92, 240, f * f); H.air(0.42, 150); hills(108, L, R, 0.8); rockcut(112); haze(200, 236, 110 * ramp(f, 0.8, 1), 46, 0.9 * ramp(f, 0.8, 1)); pit(200, 112, 1.4); robe(34, 102, 0.46, { rot: 0.05 }); [[-150, 0], [-52, -4], [-70, 2], [-90, -4], [52, -3], [68, 2], [86, -4], [106, 1], [126, -4], [148, 0]].forEach(([u, v], n) => bro(n, 200 + u + (u < -100 ? 40 : 0), 92 + v, now, 1, 0.95)); if (f < 1) for (let n = -1; n <= 1; n++) seg(200 + n * 7, y - 12, 200 + n * 7, y - 12 - 34 * f, GOLD, 0.7, 1.3); if (f >= 1) for (let n = 0; n < 9; n++) { const t = (now * 0.2 + n / 9) % 1; ell(200 + (n - 4) * 13 * (0.5 + t), 246 - t * 14, 2.4, 1.6); fill(`rgba(206,170,130,${0.5 * (1 - t)})`); } joseph(200, y, now, 1, 7.4);
    },
    bread({ now, p }) {
      // 近处哥哥们围着一块布吃饼，坑口在旁边透出一点金光；远处的路上，一队骆驼从右边走进来
      const k = p.on, X = lerp(400, 150, ease(k)), go = k < 0.98 ? now * 5 : 0; wild(now, { y: 134, day: 0.66 }); seg(L, 176, R, 170, CLAY, 0.7, 1.2); seg(L, 186, R, 180, CLAY, 0.7, 1.2); [0, 62, 124, 186, 248, 310].forEach((d, n) => { J.camel(X + d, 178 - n * 0.6, 0.58, go + n * 1.3, -1); if (n < 5) light(X + d + 30, 174, 4, TRADER, 1); }); mat([[92, 226], [232, 226], [254, 266], [70, 266]]); for (const [x, y] of [[126, 240], [160, 236], [196, 242], [146, 254], [184, 256]]) H.cake(x, y, 13); J.pot(222, 262, 26); RING(162, 240, 116, 32).forEach(([x, y], n) => bro(n, x, y, now, 1, 1.05)); haze(350, 240, 40, 24, 1.1); mouth(350, 242, 0.95); haze(350, 240, 20, 9, 1.2);
    },
    judah({ now, p }) {
      // 犹大的橙光站在坑和兄弟们中间说话；兄弟们本来围着坑口，一个个退开，转到他这边
      const k = p.on, a = ease(cl(k * 1.3)); wild(now, { y: 146, day: 0.5 }); for (const [x, n] of [[330, 0], [392, 1], [454, 2]]) J.camel(x, 172, 0.5, 0, -1); haze(300, 236, 54, 30, 1); mouth(300, 238, 1.4); haze(300, 214, 90, 30, 0.6); const E = [[30, 214], [58, 236], [46, 260], [84, 206], [92, 258], [22, 238], [112, 230], [70, 186], [118, 268]]; let i = 0; for (let n = 0; n < 10; n++) { if (n === 3) continue; const t = (n / 10) * TAU + 0.2, [x1, y1] = E[i++], b = ease(cl(a * 1.5 - i * 0.05)); bro(n, lerp(300 + Math.cos(t) * 74, x1, b), lerp(234 + Math.sin(t) * 28, y1, b), now, 1, 1.05); } who(JUDAH, lerp(236, 178, a), lerp(222, 230, a), now, 1, lerp(5.6, 9.4, a), 1); words(166, 230, 60, 230, now, JUDAH, ramp(k, 0.3, 0.6), 22);
    },
    up({ now, p }) {
      // 又是剖开的坑。两点沙褐的光在坑口拉绳子，金光从底下一点点升上来，出了坑口；骆驼等在右边
      const k = p.on, u = ease(cl(k * 1.1)), y = lerp(238, 92, u); H.air(0.6, 150); hills(108, L, R, 0.8); rockcut(112); J.camel(332, 110, 0.72, 0, -1); J.camel(410, 110, 0.72, 0, -1); pit(200, 112, 1.4); rope(200, y - 7, 200, Math.min(100, y - 8), 0); rope(200, Math.min(100, y - 8), 262, 94, 7); for (const [x, v] of [[262, 92], [282, 96], [246, 95]]) { light(x, v, 5.6, MIDIAN, 1); ring(x, v, 9.6, MIDIAN, 0.7, 1); } for (const [n, x] of [[0, 20], [1, 42], [2, 64], [3, 88], [4, 110]]) if (n) bro(n, x, 94 + (n % 2) * 4, now, 1, 0.95); haze(200, y, 70, 46, 0.6); for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; ell(188 + n * 8, lerp(130, 250, t), 1.4, 1.8); fill(`rgba(206,170,130,${0.6 * (1 - t)})`); } joseph(200, y, now, 1, 7.4);
    },
    silver({ s, now, p }) {
      // 地上铺一块布，碎银一块块落下来，正好二十块。商人在右，哥哥们在左；金光从左边走到右边
      const k = p.on, N = 20 * cl(s / 5.6); wild(now, { y: 124, day: 0.46 }); J.camel(352, 172, 0.7, 0, -1); J.camel(430, 176, 0.74, 0, -1); mat([[104, 200], [296, 200], [328, 268], [72, 268]]); haze(200, 234, 110 * (N / 20), 40 * (N / 20), 0.9, SILVER);
      for (let n = 0; n < 20; n++) { const a = cl(N - n); if (a <= 0) continue; const x = 118 + (n % 7) * 27 + (n > 13 ? 12 : n > 6 ? 5 : 0) + (RND[n + 40] - 0.5) * 8, y = 216 + Math.floor(n / 7) * 17 + (RND[n + 70] - 0.5) * 6; chip(x, y - (1 - a * a) * 60, 1.55, RND[n + 100] * 3); } for (const [n, x, y] of [[3, 60, 226], [1, 36, 208], [2, 40, 246], [4, 20, 228], [5, 76, 196], [6, 14, 254]]) bro(n, x, y, now, 1, 1.1); for (const [x, y] of [[352, 214], [376, 236], [348, 250]]) { light(x, y, 5.6, TRADER, 1); ring(x, y, 9.4, TRADER, 0.6, 1); } const q = ease(cl(k * 1.5 - 0.4)), F = along([[96, 184], [200, 180], [316, 190]]); trail(F, q, GOLD, 0.07); joseph(...F(q), now, 1, 7);
    },
    away({ now, p }) {
      // 傍晚。商队往左边落日的方向走（埃及在西南），约瑟被一根绳子牵在后面；他身后的脚印一直连到右边远远的坑和哥哥们
      const k = ease(p.on), X = lerp(210, 74, k), go = p.on < 0.97 ? now * 5 : 0; H.air(0.8, 200); sun(44, lerp(104, 126, k), 13, now); hills(150, L, R, 0.9); H.ground(152, '#4a3a34'); for (let n = 0; n < 26; n++) { const x = L + RND[n + 120] * (R - L), y = 164 + RND[n + 150] * 100; n % 2 ? J.shrub(x, y, 0.9) : stone(x, y); } mouth(362, 180, 0.42); for (let n = 0; n < 10; n++) bro(n, 330 + (n % 5) * 15, 184 + (n > 4 ? 10 : 0), now, 0.75, 0.5);
      for (let x = X + 178; x < 372; x += 8) { const u = cl((x - X - 178) / (372 - X - 178)); ell(x, lerp(252, 194, u ** 1.4) + (Math.round(x / 8) % 2 ? 2 : -1), 2.4 - u, 1.3 - u * 0.4); fill(`rgba(${GOLD},0.8)`); } J.camel(X - 88, 238, 0.88, go + 2, -1); light(X - 40, 238, 5, TRADER, 1); J.camel(X + 8, 244, 0.94, go, -1); light(X + 58, 240, 5, TRADER, 1); J.camel(X + 104, 246, 0.94, go + 1.3, -1); rope(X + 138, 208, X + 172, 238, 10); joseph(X + 176, 240, now, 1, 7.4);
    },
    empty({ now, p }) {
      // 流便回来，往坑里看：里面空空的，只剩绳子的一截和脚印。他旁边一块布从中间撕开
      const k = p.on, a = ease(cl(k * 1.8)), t = ease(cl(k * 2.2 - 1)); H.air(0.16, 150); hills(108, L, R, 0.7); rockcut(112); pit(200, 112, 1.4); { const q = g.createLinearGradient(0, 112, 0, 256); q.addColorStop(0, `rgba(150,176,240,${0.34 * a})`); q.addColorStop(1, 'rgba(150,176,240,0.05)'); g.fillStyle = q; path([[184, 114], [216, 114], [262, 254], [138, 254]]); g.closePath(); g.fill(); } for (const [x, y] of [[176, 250], [188, 247], [204, 251], [218, 248]]) { ell(x, y, 4, 1.8); fill(`rgba(${GOLD},0.55)`); }
      const x = lerp(20, 162, a); walk(20, 104, 162, 104, a, CLAY); bro(0, x, 88, now, 1, 1.6); see(ramp(k, 0.3, 0.45), () => { for (const e of [-1, 1]) at(306 + e * lerp(19, 28, t), 109, 0, () => { shape([[-21, 0], [-25, -5, -17, -9], [-8, -14, 2, -10], [12, -13, 19, -7], [25, -3, 21, 0]]); g.closePath(); fill('#5a6690'); ink(LAMP, 1, 1.4); for (const [u, v] of [[-12, -8], [0, -9], [11, -8]]) { shape([[u, v], [u + 3, v + 4, u + 1, -1]]); ink('30,36,66', 0.7, 1.2); } shape([[-19, -4], [0, -7, 20, -4]]); ink('214,140,90', 0.9, 2); for (let n = 0; n < 5; n++) seg(-e * 21, -1 - n * 1.7, -e * (24 + (n % 2) * 3), -0.6 - n * 1.9, LAMP, 0.9 * t, 0.9); }); });
    },
    dip({ now, p }) {
      // 袍子铺在地上，袍角搭进一只陶碗。暗红的渍从碗边慢慢渗上来一小块
      const k = p.on; wild(now, { y: 118, day: 0.14, soil: '#38312f' }); haze(196, 210, 180, 70, 0.55, '180,196,240'); H.bowl(330, 262, 92, '#4a1018', 1); robe(180, 200, 1.5, { stain: ease(cl(k * 1.25)), rot: 0.06 }); for (const [n, x, y] of [[1, 60, 162], [2, 112, 148], [4, 344, 162], [5, 372, 186], [6, 300, 146]]) bro(n, x, y, now, 0.9, 1.05);
    },
    show({ now, p }) {
      // 有人把袍子带到父亲帐前，在他脚前放下；父亲的光从帐里出来，靠近它
      const k = p.on, a = ease(cl(k * 1.4)), b = ease(cl(k * 2 - 0.9)); camp(now, { day: 0.5, y: 150, far: 0 }); oak(20, 196, 110, now, 2); const [dx] = longTent(282, 206, 190, { door: 0 }); const x = lerp(0, 176, a); robe(x, 240, 0.98, { stain: 1 }); walk(-60, 270, x - 60, 268, 1, CLAY); for (const [n, u, v] of [[1, -92, -10], [2, -84, 18]]) bro(n, x + u, 238 + v, now, 1, 1.1); jacob(lerp(dx, 306, b), lerp(200, 236, b), now, 1, 9);
    },
    know({ now, p }) {
      // 父亲的光缩小、发颤，袍子就在跟前。他想到的画在上头，是暗的影子：一头狮子，和散开的一点点金光（其实没有这回事）
      const k = p.on, m = ramp(k, 0.15, 0.55); K.sky(0.5); hills(150, L, R, 0.5); H.ground(152, '#262833'); longTent(310, 214, 160, { door: -0.2, lit: 0.35 }); robe(150, 244, 1, { stain: 1 }); memory(170, 92, 150, 80, m, () => { H.lion(lerp(130, 160, k), 128, 0.92, now); for (let n = 0; n < 16; n++) { const t = RND[n] * TAU, r = lerp(4, 34 + RND[n + 20] * 26, ramp(k, 0.4, 1)); light(262 + Math.cos(t) * r, 104 + Math.sin(t) * r * 0.6, 1.7, GOLD, 1 - 0.5 * k); } }, '150,120,150'); const j = Math.sin(now * 21) * 1.1 * k; jacob(276 + j, 240, now, 1, lerp(9.4, 6, ease(k)));
    },
    mourn({ s, now, p }) {
      // 帐前，撕开的衣服搁在一边，父亲身边搭着粗麻布。太阳一个接一个升起又过去，他还在原处，袍子还在膝前
      const k = p.on, N = 9 * cl(s / 6.8); camp(now, { day: 0.22, y: 160, far: 0 }); for (let n = 0; n < 9; n++) { const a = cl(N - n), t = Math.PI * (0.95 - (n / 8) * 0.9), x = 200 + Math.cos(t) * 168, y = 124 - Math.sin(t) * 82; if (a > 0.01) { haze(x, y, 24, 24, 0.6 * a); const old = n < N - 1; for (let m = 0; m < 12; m++) { const v = (m / 12) * TAU; seg(x + Math.cos(v) * 11, y + Math.sin(v) * 11, x + Math.cos(v) * (m % 2 ? 14 : 17), y + Math.sin(v) * (m % 2 ? 14 : 17), '255,214,128', a * (old ? 0.5 : 1), 1.3); } ell(x, y, 8 * a, 8 * a); fill(old ? 'rgba(170,136,92,0.85)' : '#ffe29e'); ink('255,226,158', a, 1.1); } } longTent(200, 210, 210, { door: 0, lit: 0.4 });
      robe(116, 252, 0.66, { stain: 1 }); at(312, 248, 0, () => { const Q = () => { path([[-46, -20], [30, -22], [50, -6], [58, 22], [-60, 20]]); g.closePath(); }; Q(); fill('#5a4a3c'); g.save(); Q(); g.clip(); for (let n = 0; n < 34; n++) seg(-62 + n * 3.8 + 8, -24, -68 + n * 3.9, 24, '206,180,146', 0.5, 0.9); for (let n = 0; n < 14; n++) seg(-64, -20 + n * 3.4, 62, -21 + n * 3.4, '206,180,146', 0.5, 0.9); g.restore(); Q(); ink('190,164,132', 1, 1.4); path([[30, -22], [50, -6], [24, -3]]); g.closePath(); fill('#8a745c'); ink('220,194,158', 1, 1.3); for (let n = 0; n < 20; n++) seg(-59 + n * 6.1, 20 + n * 0.1, -61 + n * 6.1 + Math.sin(n * 2) * 2, 27 + Math.sin(n * 3) * 3, '190,164,132', 1, 1.1); }); jacob(204, lerp(236, 244, k), now, 1, lerp(7, 6, k));
    },
    refuse({ now, p }) {
      // 帐篷里，儿女们的光一圈圈围上来；父亲往左边的暗处退，低到地上，守着袍子；那里空着一个圈，是约瑟的位置
      const k = p.on, a = ease(cl(k * 1.3)), b = ease(cl(k * 2 - 0.8)), jx = lerp(168, 146, b); inside(now, 0.6 - 0.25 * k); J.lamp(330, 198, 0.9, now, 1); { const q = g.createLinearGradient(20, 0, 210, 0); q.addColorStop(0, `rgba(6,6,14,${0.72 * k})`); q.addColorStop(1, 'rgba(6,6,14,0)'); g.fillStyle = q; g.fillRect(L - 300, -400, 210 - L + 300, 1100); } robe(76, 266, 0.56, { stain: 1 }); for (let n = 0; n < 14; n++) { const x = lerp(430, 186 + (n % 5) * 34 + (n > 9 ? 12 : 0), ease(cl(a * 1.5 - (n % 5) * 0.1))), y = 214 + Math.floor(n / 5) * 22 + RND[n] * 6; if (n < 10) bro(n, x, y, now, 1, 1); else light(x, y, 4.6, n === 10 ? BENJ : '250,206,218', 1); } who(JACOB, jx, lerp(222, 222, b), now, 1, lerp(8.4, 6.4, k), 1); ring(46, 222, 8, GOLD, 0.8 * b, 1.4); for (let n = 0; n < 5; n++) { const t = (now * 0.3 + n / 5) % 1; ell(jx - 3 + (n % 2) * 6, lerp(230, 246, t), 1.6, 2.4); fill(`rgba(160,200,255,${0.95 * b * Math.sin(Math.PI * t)})`); }
    },
    egypt({ now, p }) {
      // 埃及：宅院、棕榈、远处的金字塔。商队到了，金光走到门前一点大的青光旁边
      const k = p.on, a = ease(k); J.day(0.7); J.pyramid(-60, 152, 0.5); J.pyramid(20, 152, 0.34); J.far(152, 0.6); J.earth(156, '#3a2f3a', '226,196,140', 0.6); J.villa(118, 190, 1.05, { lit: 0.9 }); palm(222, 188, 66, 0.95); palm(-6, 190, 60, 0.95); J.camel(lerp(420, 330, cl(a * 1.6)), 224, 0.86, k < 0.5 ? now * 5 : 0, -1); for (const [x, y] of [[300, 246], [330, 254], [356, 244]]) light(x + 40 * (1 - cl(a * 1.6)), y, 4.8, MIDIAN, 1); const x = lerp(330, 146, ease(cl(k * 1.5 - 0.3))); J.prints((t) => [lerp(330, x, t), 246], 1, GOLD, 1.1, 0.06); J.master(108, 232, now, 1.2); J.egy(74, 242, 4); J.egy(60, 230, 3.8); joseph(x, 236, now, 1, 7.4); if (EGYPT) haze(118, 236, 60, 34, 0.4, EGYPT);
    },
  };
  // 每一刻按自己的秒数慢慢演，不在头三秒就演完
  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (o) => f({ ...o, p: { on: 1 - (1 - cl(o.s / (o.B.dur * 0.86))) ** 1.7 } })]));
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
