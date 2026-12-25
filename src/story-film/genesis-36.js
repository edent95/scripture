// 《创世记》第 36 章故事版的画面：以扫一支的家谱。名单不画成名单：先画两家牲畜太多、以扫搬去西珥山，再一支一支画他们散到山里各处，最后是八个王和十一个族长。
// 光的说法：以扫 红，后代 小一点的红；雅各 大一点的橙金；三个妻子 杏黄、薄荷绿、淡紫；何利人（那地原来的居民）绿；米甸人 紫褐；王 紫加窄额带。不在了的 = 只剩一圈。
// 方向：迦南在左（西北），西珥山在右（东南），中间是死海。西珥山 = 一座座圆顶直壁的红砂岩。
// 第 37、38 章共用的零件在 kin(K)：红砂岩、山上的小城、弓、一家人走路的队伍、各人的光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './legacy/genesis-2.js';
import { plain } from './legacy/genesis-18.js';
import { josephProps } from './legacy/genesis-39.js';

export const ESAU = '240,96,78', JACOB = '255,176,84', HORI = '140,216,158', ROCKL = '240,166,126';
const WIVES = ['250,206,150', '160,232,206', '210,180,248'], MIDIAN = '206,160,140';
export const RND = (() => { const q = seeded(3607); return Array.from({ length: 900 }, q); })();

/** 一座红砂岩的样子：几块平顶、斜肩、有棱角的石台挤在一起。[横 -0.5 到 0.5, 高 0 到 1] */
const growCrag = (seed) => { const q = seeded(seed), D = [[(q() - 0.5) * 0.2, 0.2 + q() * 0.06, 1]]; for (let n = 0; n < 5; n++) { const e = n % 2 ? 1 : -1, r = 0.1 + q() * 0.08; D.push([e * (0.14 + n * 0.055 + q() * 0.05), r, 0.86 - n * 0.12 - q() * 0.1]); } const P = []; for (let n = 0; n <= 56; n++) { const u = n / 56 - 0.5; let v = 0.34 + 0.1 * Math.sin(u * 13 + seed); for (const [c, r, h] of D) { const d = Math.abs((u - c) / r); if (d < 1.25) v = Math.max(v, Math.min(h - 0.07 * ((u - c) / r + 1) * (seed % 2 ? 1 : 0.5), h * (1.25 - d) / 0.55)); } v = Math.min(v, (0.5 - Math.abs(u)) * 4.2); P.push([u, v]); } return { P, cracks: Array.from({ length: 11 }, () => [(q() - 0.5) * 0.8, 0.16 + q() * 0.5, 0.12 + q() * 0.22]) }; };
const CRAGS = [361, 3622, 36333, 4041, 515].map(growCrag);

export function kin(K) {
  const A = plain(K), J = josephProps(K), { g, at, ell, fill, ink, light, path, ring, seg } = K, { house, see, shape, sheep, steps, who } = A;
  const esau = (x, y, now, a = 1, r = 6.6) => who(ESAU, x, y, now, a, r, 1), jacob = (x, y, now, a = 1, r = 8.4) => who(JACOB, x, y, now, a, r, 1);
  /** 一座红砂岩，底边中间在 (x, y)。v 哪一座；tone 0 近处的红 → 1 远处的蓝 */
  const crag = (x, y, w, h, v = 0, tone = 0) => { const C = CRAGS[v % 5], P = C.P.map(([a, b]) => [x + a * w, y - b * h]), body = () => { path(P); g.closePath(); }; const q = g.createLinearGradient(0, y - h, 0, y), m = (a, b) => `rgb(${a.map((c, n) => Math.round(lerp(c, b[n], tone))).join()})`; q.addColorStop(0, m([138, 72, 62], [44, 44, 84])); q.addColorStop(1, m([66, 40, 48], [26, 32, 62])); body(); g.fillStyle = q; g.fill();
    g.save(); body(); g.clip(); for (let n = 1; n < 8; n++) { path(P.filter((_, i) => i % 2 === 0).map(([a, b], i) => [a, y - (y - b) * (1 - n * 0.13) + Math.sin(i * 1.1 + n * 2) * 1.2])); ink(ROCKL, (n % 3 ? 0.16 : 0.34) * (1 - 0.6 * tone), n % 3 ? 0.7 : 1.3); } for (const [a, b, l] of C.cracks) { path([[x + a * w, y - b * h], [x + a * w + 1.6, y - (b - l * 0.5) * h], [x + a * w - 0.6, y - (b - l) * h]]); ink('30,18,30', 0.6 * (1 - 0.5 * tone), 1.2); } g.restore(); path(P); ink(ROCKL, lerp(0.95, 0.5, tone), 1.2); };
  /** 西珥山的底子：天、远处一排红砂岩、红褐的地。y 地平线 */
  const seir = (now, { y = 160, day = 0.3, soil = '#44302f', night = 0, tone = 0.62, h = 58, stars = 0 } = {}) => { if (night) K.sky(1); else A.air(day, y + 40); for (let n = 0; n < 12; n++) { const x = L - 20 + n * 112 + RND[n] * 30; crag(x, y + 2, 118 + RND[n + 20] * 50, h * (0.6 + RND[n + 40] * 0.7), n, tone); } A.ground(y, soil, 0.6); for (let n = 0; n < 42; n++) { const x = L + RND[n + 60] * (R - L), yy = y + 12 + RND[n + 110] * (278 - y); ell(x, yy, 3 + RND[n + 160] * 4, 1.6); fill('rgba(150,98,84,0.55)'); } };
  /** 山上的小城：一块红岩，乱石垒的矮墙，里面几间平顶小屋。底边中间在 (x, y)，约 120 宽 70 高；lit 灯亮几成 */
  const hold = (x, y, z, lit = 1, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-74, 2); g.quadraticCurveTo(-66, -20, -54, -26); g.lineTo(54, -26); g.quadraticCurveTo(68, -18, 74, 2); g.closePath(); fill('#6a3f3a'); ink(ROCKL, 1, 1.5); for (let n = 0; n < 9; n++) seg(-56 + n * 14, -20 + (n % 3) * 5, -50 + n * 14, -10 + (n % 3) * 4, ROCKL, 0.35, 1); if (lit > 0.02) A.haze(0, -44, 80, 40, lit); for (const [u, v, w, h] of [[-32, -34, 24, 18], [-4, -36, 28, 24], [28, -34, 24, 17], [-18, -28, 24, 16], [13, -28, 26, 18]]) house(u, v, w, h, 0.15 + 0.8 * lit, '#5e4238'); for (let n = 0; n < 15; n++) { const u = -52 + n * 7.4 + RND[n + 300]; if (Math.abs(u) < 6) continue; for (const r of [0, 1]) { ell(u + r * 3.4, -26 - r * 4.6, 4.2 + RND[n + 320 + r * 20], 2.9); fill(r ? '#7d574c' : '#6e4a42'); ink(ROCKL, 0.8, 0.8); } } for (const e of [-56, 50, -15, 9]) { g.beginPath(); g.rect(e, -42, 8, 17); fill('#7d574c'); ink(ROCKL, 1, 1); } g.beginPath(); g.rect(-7, -37, 16, 12); fill('#160f14'); ink(ROCKL, 1, 1); g.beginPath(); g.rect(-9, -40, 20, 4); fill('#4a3422'); ink(WOODC, 1, 0.9); }));
  /** 靠着放的弓和箭袋。底在 (x, y) */
  const bow = (x, y, k) => at(x, y, 0.1, () => { g.scale(k, k); const B = () => { g.beginPath(); g.moveTo(-3, 0); g.bezierCurveTo(12, -8, 9, -22, 6, -26); g.bezierCurveTo(9, -30, 12, -44, -3, -52); }; B(); ink('255,226,158', 1, 4.4); B(); ink('122,78,44', 1, 2.4); seg(-3, 0, -3, -52, LAMP, 0.9, 0.9); at(20, 0, 0.16, () => { path([[-5, 0], [-6, -30], [6, -30], [5, 0]]); g.closePath(); fill('#6a4430'); ink(CLAY, 1, 1.2); seg(-6, -24, 6, -24, GOLD, 0.8, 1.2); for (const u of [-3, 0, 3]) { seg(u, -30, u * 1.3, -42, WOODC, 1, 1.2); seg(u * 1.3 - 2, -40, u * 1.3, -44, LAMP, 0.9, 1); seg(u * 1.3 + 2, -40, u * 1.3, -44, LAMP, 0.9, 1); } }); });
  /** 王：紫光，额上一圈缠头的窄带，带尾垂在一边 */
  const king = A.king;
  const gone = (x, y, r = 5) => { ell(x, y, r, r); fill('rgba(10,14,28,0.9)'); ring(x, y, r, PALE, 0.8, 1); };
  /** 从 a 到 b 的一串脚印 */
  const walk = (x0, y0, x1, y1, k, c = GOLD, a = 0.8) => { const N = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / 11)); steps(Array.from({ length: N }, (_, n) => [lerp(x0, x1, n / N), lerp(y0, y1, n / N)]), k, c, a); };
  return { ...A, J, bow, crag, esau, gone, hold, jacob, king, seir, walk };
}

export const BEATS = [
  { at: '以扫又叫以东', set: 'red', dur: 7, p: { on: 1 } },
  { at: '他在迦南娶了三个妻子', set: 'wives', dur: 7, p: { on: 1 } },
  { at: '五个儿子都生在迦南', set: 'sons', dur: 7, p: { on: 1 } },
  { at: '那地容不下他们', set: 'crowd', dur: 7.5, p: { on: 1 } },
  { at: '离开了弟弟，到另一个地方去', set: 'leave', dur: 8, p: { on: 1 } },
  { at: '他在西珥山区住了下来', set: 'climb', dur: 8, p: { on: 1 } },
  { at: '以利法还有一个妾', set: 'eliphaz', dur: 7.5, p: { on: 1 } },
  { at: '流珥这一支有四个', set: 'reuel', dur: 7.5, p: { on: 1 } },
  { at: '就是她亲生的三个儿子', set: 'three', dur: 7.5, p: { on: 1 } },
  { at: '这些子孙都作了族长', set: 'chiefs', dur: 8, p: { on: 1 } },
  { at: '那地住着何利人', set: 'hori', dur: 7.5, p: { on: 1 } },
  { at: '七家又有十九个孙子', set: 'grand', dur: 7, p: { on: 1 } },
  { at: '找到了温泉', set: 'spring', dur: 7.5, p: { on: 1 } },
  { at: '罗坍的妹妹名叫亭纳', set: 'join', dur: 7.5, p: { on: 1 } },
  { at: '以色列人还没有王作王以前', set: 'crown', dur: 7.5, p: { on: 1 } },
  { at: '头一个是比拉', set: 'first', dur: 8, p: { on: 1 } },
  { at: '在摩押的乡间打败过米甸人', set: 'midian', dur: 7.5, p: { on: 1 } },
  { at: '再往后是玛士利加人桑拉', set: 'next', dur: 8, p: { on: 1 } },
  { at: '没有一个是前一个王的儿子', set: 'eight', dur: 8, p: { on: 1 } },
  { at: '列了十一个族长的名字', set: 'eleven', dur: 7.5, p: { on: 1 } },
  { at: '各住在自己的地上', set: 'lands', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg } = K;
  const A = kin(K), { J, bow, camp, crag, esau, fire, folk, garden, gone, haze, hold, jacob, king, longTent, ox, see, seir, shape, sheep, sun, tent, walk, who } = A;
  const along = (P) => { const D = P.slice(1).map((b, n) => Math.hypot(b[0] - P[n][0], b[1] - P[n][1])), S = D.reduce((a, b) => a + b, 0); return (q) => { let d = cl(q) * S; for (let n = 0; n < D.length; n++) { if (d <= D[n] || n === D.length - 1) { const k = Math.min(1, d / D[n]); return [lerp(P[n][0], P[n + 1][0], k), lerp(P[n][1], P[n + 1][1], k)]; } d -= D[n]; } }; };
  const son = (x, y, now, r = 4.6, a = 1) => { light(x, y, r * (1 + 0.05 * Math.sin(now * 2 + x)), ESAU, a); ring(x, y, r + 3.4, ESAU, 0.55 * a, 0.9); };
  /** 一段砂岩山崖：平顶或斜顶、有棱角、底宽顶窄（高瘦圆头的岩柱会看成别的） */
  const scarp = (x, y, w, h, v) => { const P = [[[-0.5, 0], [-0.43, 0.3], [-0.36, 0.34], [-0.31, 0.72], [-0.24, 0.76], [-0.21, 1], [0.13, 0.95], [0.17, 0.78], [0.27, 0.74], [0.33, 0.4], [0.42, 0.34], [0.5, 0]], [[-0.5, 0], [-0.42, 0.42], [-0.33, 0.47], [-0.28, 0.86], [0.04, 1], [0.1, 0.8], [0.24, 0.76], [0.3, 0.44], [0.41, 0.38], [0.5, 0]], [[-0.5, 0], [-0.41, 0.34], [-0.3, 0.4], [-0.25, 0.7], [-0.1, 0.74], [-0.06, 0.96], [0.25, 1], [0.31, 0.62], [0.4, 0.55], [0.5, 0]]][v].map(([a, b]) => [x + a * w, y - b * h]), body = () => { path(P); g.closePath(); }, q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, '#8a483e'); q.addColorStop(1, '#422830'); body(); g.fillStyle = q; g.fill();
    g.save(); body(); g.clip(); for (let n = 1; n < 8; n++) { const yy = y - h * n * 0.13; path([[x - w / 2, yy + 3], [x - w * 0.2, yy - 1], [x + w * 0.1, yy + 2], [x + w / 2, yy - 2]]); ink('240,160,120', n % 3 ? 0.18 : 0.36, n % 3 ? 0.8 : 1.4); } for (let n = 0; n < 13; n++) { const u = x + (RND[n + v * 20] - 0.5) * w * 0.86, b = y - h * (0.12 + RND[n + 40 + v * 20] * 0.6); path([[u, b], [u + 2, b - h * 0.1], [u - 1, b - h * 0.2]]); ink('30,18,30', 0.6, 1.2); } g.restore(); path(P); ink('240,160,120', 0.9, 1.2); };
  /** 手里的长杖：族长的记号 */
  const rod = (x, y, k, a = 1) => see(a, () => { g.beginPath(); g.moveTo(x + 9 * k, y + 8 * k); g.lineTo(x + 8 * k, y - 11 * k); g.bezierCurveTo(x + 8 * k, y - 17 * k, x + 14 * k, y - 17 * k, x + 13.4 * k, y - 11 * k); ink(WOODC, 1, 1.9 * k); });
  const chief = (x, y, now, a = 1, k = 1, c = ESAU) => { if (a <= 0.01) return; rod(x, y, k, a); light(x, y, 5 * k, c, a); ring(x, y, 9 * k, c, 0.6 * a, 1); };
  /** 山坡上的一个台地：平顶的红岩，光站在上面 */
  const ledge = (x, y, w, h, v = 0) => { const q0 = (n) => RND[(n * 7 + Math.round(v) * 13) % 900] - 0.5, body = () => { shape([[x - w * 0.74, y + h], [x - w * 0.6, y + h * 0.62, x - w * (0.54 + q0(1) * 0.08), y + h * 0.4], [x - w * 0.5, y + 4, x - w * 0.36, y + 1], [x - w * 0.1, y - 2 + q0(2) * 3, x + w * 0.12, y], [x + w * 0.3, y - 1, x + w * 0.4, y + 2], [x + w * 0.5, y + h * 0.2, x + w * (0.55 + q0(3) * 0.08), y + h * 0.46], [x + w * 0.62, y + h * 0.7, x + w * 0.76, y + h]]); g.closePath(); }; const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, '#824a42'); q.addColorStop(1, '#44302f'); body(); g.fillStyle = q; g.fill(); g.save(); body(); g.clip(); for (let n = 1; n < 5; n++) { shape([[x - w, y + (h * n) / 5 + q0(n) * 5], [x - w * 0.3, y + (h * n) / 5 - 2 + q0(n + 9) * 6, x, y + (h * n) / 5 + q0(n + 4) * 4], [x + w * 0.4, y + (h * n) / 5 + 3, x + w, y + (h * n) / 5 - 2]]); ink(ROCKL, 0.24, 0.9); } for (let n = 0; n < 5; n++) { const u = x + (q0(n + 20) * 1.1) * w; path([[u, y + h * 0.14], [u + 2, y + h * 0.4], [u - 1, y + h * (0.6 + q0(n + 30) * 0.3)]]); ink('30,18,30', 0.55, 1.1); } g.restore(); shape([[x - w * 0.74, y + h], [x - w * 0.6, y + h * 0.62, x - w * (0.54 + q0(1) * 0.08), y + h * 0.4], [x - w * 0.5, y + 4, x - w * 0.36, y + 1], [x - w * 0.1, y - 2 + q0(2) * 3, x + w * 0.12, y], [x + w * 0.3, y - 1, x + w * 0.4, y + 2], [x + w * 0.5, y + h * 0.2, x + w * (0.55 + q0(3) * 0.08), y + h * 0.46], [x + w * 0.62, y + h * 0.7, x + w * 0.76, y + h]]); ink(ROCKL, 0.9, 1.2); };
  /** 作王的光一座城一座城传过去。T 是 [x, y, z] 的城，t 传到第几个（小数） */
  const reign = (T, t, now, z = 1) => T.forEach(([x, y, q], n) => { const a = ramp(t, n, n + 0.35) * (n === T.length - 1 ? 1 : 1 - ramp(t, n + 0.8, n + 1)), was = n < T.length - 1 ? ramp(t, n + 0.8, n + 1) : 0; hold(x, y, q, a); const ky = y + 11 * q; if (was > 0.4) gone(x, ky, 4.6 * z); if (a > 0.01) king(x, ky, now, a, 6.6 * z); });

  const all = {
    red({ now, p }) {
      // 迦南的营地，长帐边靠着弓和箭袋（以扫是打猎的）。红光从帐里走出来，红色一路漫开，远山和地都染红了
      const k = ease(p.on); camp(now, { day: 0.34, y: 164 }); see(k, () => { for (let n = 0; n < 9; n++) crag(L + 60 + n * 142, 166, 170, 50 + RND[n] * 26, n, 0.3); }); haze(200, 166, 520 * k, 60 * k, 1.5 * k, ESAU); haze(230, 240, 460 * k, 90 * k, 0.9 * k, ESAU); const [dx] = longTent(150, 222, 206, { door: 0.3 }); bow(258, 226, 0.95); const x = lerp(dx, 214, k); walk(dx, 236, 206, 252, k, CLAY); esau(x, lerp(214, 244, k), now, 1, lerp(5, 9.4, k));
    },
    wives({ now, p }) {
      // 三顶帐篷。三点不同颜色的光各从远处的村子、帐篷走来，站到三顶帐篷前；中间是以扫
      const k = p.on; camp(now, { day: 0.3, y: 158, far: 0 }); A.house(20, 172, 24, 17, 0.8); A.house(44, 176, 20, 14, 0.8); A.house(190, 170, 24, 17, 0.8); A.house(214, 173, 20, 15, 0.8); tent(372, 176, 0.8); tent(410, 184, 0.9); for (const [x, y] of [[84, 214], [200, 206], [318, 214]]) longTent(x, y, 104, { door: 0.1 }); [[34, 182, 84, 230], [204, 180, 204, 222], [376, 184, 318, 230]].forEach(([x0, y0, x1, y1], n) => { const a = ease(cl(k * 1.7 - n * 0.3)); if (n !== 1) walk(x0, y0 + 8, x1, y1 + 8, a, WIVES[n]); who(WIVES[n], lerp(x0, x1, a), lerp(y0, y1, a), now, 1, 5.4, 1); }); esau(200, 256, now, 1, 8);
    },
    sons({ now, p }) {
      // 三顶帐篷前三点妻子的光，帐里跑出小的红光：左边一个，中间三个，右边一个，跑向以扫
      const k = p.on; camp(now, { day: 0.38, y: 150, far: 0 }); sun(330, 60, 10, now); for (const [x, y, w] of [[76, 200, 128], [200, 192, 136], [324, 200, 128]]) longTent(x, y, w, { door: 0 }); who(WIVES[0], 44, 214, now, 1, 5.4, 1); who(WIVES[1], 158, 208, now, 1, 5.4, 1); who(WIVES[2], 356, 214, now, 1, 5.4, 1);
      [[76, 194, 104, 234, 0], [200, 186, 172, 246, 0.24], [200, 186, 204, 228, 0.36], [200, 186, 236, 246, 0.48], [324, 194, 296, 234, 0.14]].forEach(([x0, y0, x1, y1, d]) => { const a = ease(cl(k * 1.6 - d)); if (a <= 0.01) return; walk(x0, y0 + 14, x1, y1 + 7, a, CLAY, 0.7); son(lerp(x0, x1, a), lerp(y0, y1, a) - Math.abs(Math.sin(a * 14)) * 4 * (1 - a), now, 4.4, cl(a * 4)); }); esau(200, 268, now, 1, 7.4);
    },
    crowd({ now, p }) {
      // 两家的羊群牛群从两边挤到中间，草一片片吃没了，只剩光地
      const k = p.on, e = ease(cl(k * 1.3)); A.air(0.6, 190); hills(140, L, R, 0.9); A.ground(140, k > 0.6 ? '#4a3f38' : '#36423a'); garden(140, 150, 1 - 0.97 * ease(cl(k * 1.2)), now); tent(24, 164, 1.2); tent(76, 158, 1); tent(376, 164, 1.2); tent(324, 158, 1);
      const B = []; for (let n = 0; n < 26; n++) { const s = n % 2 ? 1 : -1, y = 196 + RND[n] * 66, x1 = 200 + s * (12 + ((n * 0.618) % 1) * 168); B.push([lerp(200 + s * 420, x1, ease(cl(e * 1.35 - RND[n + 30] * 0.35))), y, s, n]); } for (let n = 0; n < 14; n++) { const s = n % 2 ? 1 : -1; B.push([200 + s * (220 + n * 26), 186 + RND[n + 50] * 76, s, n + 1]); } B.sort((a, b) => a[1] - b[1]).forEach(([x, y, s, n]) => at(x, y, 0, () => { g.scale(-s, 1); if (n % 6 === 4) ox(0, 0, 0.5, k < 0.98 ? now * 5 + n : 0); else sheep(0, 0, 0.72, k < 0.75 ? now * 5 + n : 0, k > 0.7 ? 1 : 0); })); jacob(58, 170, now, 1, 7.4); esau(342, 170, now, 1, 7.4);
    },
    leave({ now, p }) {
      // 雅各的橙金光留在左边帐前；以扫领着一长队往右走，天边是红色的山
      const k = ease(p.on), go = k < 0.98 ? now * 5 : 0; A.air(0.75, 190); hills(158, L, 230, 0.8); for (const [x, w, h, v] of [[330, 110, 44, 0], [400, 130, 58, 1], [490, 150, 66, 2], [600, 170, 72, 3], [730, 180, 70, 4]]) crag(x, 160, w, h, v, 0.34); A.ground(158, '#453b36'); garden(158, 130, 1, now, (x, u) => x > -10 || u > 0.6, 0.6); for (const [x, y] of [[92, 176], [-70, 186], [-160, 196]]) tent(x, y, 1.1); longTent(20, 188, 104, { door: 0.3 }); jacob(66, 202, now, 1, 8.4);
      const X = lerp(196, 372, k), B = (d, f) => { const x = X - d; if (x > 60) see(cl((x - 60) / 24), () => f(x)); }; for (let x = 100; x < X; x += 9) { ell(x, 262 + Math.sin(x) * 2, 2, 1); fill(`rgba(${CLAY},0.6)`); } B(300, (x) => sheep(x, 260, 0.6, go)); for (const [d, y] of [[262, 252], [276, 264], [244, 262]]) B(d, (x) => sheep(x, y, 0.6, go + d)); B(222, (x) => J.camel(x, 258, 0.56, go, 1)); B(178, (x) => J.camel(x, 262, 0.58, go + 1.4, 1)); B(140, (x) => J.donkey(x, 258, 0.6, go, 1, 1)); for (let n = 0; n < 7; n++) B(96 + n * 8, (x) => folk(x, 236 + (n % 3) * 6, now, 1, 2.8)); for (let n = 0; n < 5; n++) B(58 + n * 9, (x) => light(x, 246 + (n % 2) * 8, 3.6, ESAU, 1)); for (let n = 0; n < 3; n++) B(20 + n * 13, (x) => light(x, 238 + (n % 2) * 8, 4.6, WIVES[n], 1)); esau(X, 240, now, 1, 7.6);
    },
    climb({ now, p }) {
      // 近处的红山。队伍沿着山路往上绕，走过一层，那一层的帐篷就亮一顶
      const k = ease(p.on); seir(now, { y: 176, day: 0.5, h: 70 }); crag(84, 206, 220, 150, 1); crag(330, 204, 200, 136, 3); crag(-120, 210, 230, 150, 2); crag(540, 210, 240, 160, 0);
      const E = [[60, 250, 150], [250, 226, 150], [110, 200, 130], [232, 172, 116]]; for (const [x, y, w] of [...E].reverse()) ledge(x, y, w, 60, Math.round(x)); const F = along([[-20, 262], [60, 244], [118, 246], [186, 222], [262, 220], [224, 206], [150, 196], [104, 194], [152, 182], [196, 168], [238, 164]]), T = [[42, 251, 1, 0.12], [272, 227, 1, 0.42], [88, 201, 0.9, 0.7], [254, 172, 0.95, 0.95]];
      for (const [x, y, z, t] of T) tent(x, y, z * 1.1, ease(cl((k - t) * 14 + (t > 0.9 ? 0.4 : 0))), 1); for (let u = 0; u < k; u += 0.022) { const [x, y] = F(u); ell(x, y + 4, 1.7, 1); fill(`rgba(${CLAY},0.9)`); } for (let n = 11; n > 0; n--) { const u = k * 1.0 - n * 0.045; if (u > 0) { const [x, y] = F(u); light(x, y - 3, n < 4 ? 4 : 2.8, n < 4 ? WIVES[n - 1] : n < 9 ? ESAU : '206,220,250', 1); } } const [x, y] = F(k); esau(x, y - 5, now, 1, 7.4);
    },
    eliphaz({ now, p }) {
      // 山谷里的营地：以利法一点红光，五个儿子一个个走到五处山脚，亮起帐篷；右边单独一顶绿光的帐篷，那里走出第六个
      const k = p.on; seir(now, { y: 150, day: 0.28 }); crag(30, 172, 170, 96, 0); crag(196, 166, 150, 76, 4); crag(380, 172, 170, 100, 2); longTent(150, 252, 120, { door: 0.2 }); light(164, 262, 5.4, WIVES[0], 1);
      [[24, 196], [40, 240], [104, 192], [178, 188], [246, 200]].forEach(([x, y], n) => { const a = ease(cl(k * 1.9 - n * 0.16)), t = ramp(a, 0.85, 1); walk(150, 240, x, y + 6, a, CLAY, 0.7); tent(x + 4, y - 7, 1.05 * Math.max(0.01, t), t); son(lerp(150, x, a), lerp(236, y, a), now, 4.8); }); esau(136, 238, now, 1, 7);
      tent(338, 222, 1.7); light(312, 232, 5, HORI, 1); ring(312, 232, 9.4, HORI, 0.7, 1); const a = ease(cl(k * 2 - 0.9)); if (a > 0.01) { walk(338, 230, 372, 254, a, CLAY, 0.7); son(lerp(338, 366, a), lerp(224, 246, a), now, 4.8, cl(a * 3)); }
    },
    reuel({ now, p }) {
      // 两座红山夹着的一道水：棕榈和芦苇。流珥的四个儿子走到水边，各在一处扎下帐篷
      const k = p.on; seir(now, { y: 146, day: 0.55, h: 50 }); crag(20, 190, 210, 130, 3); crag(384, 190, 210, 124, 1); shape([[200, 150], [212, 170, 188, 186], [166, 204, 206, 222], [250, 246, 196, 300]]); g.lineTo(290, 300); g.quadraticCurveTo(304, 244, 240, 214); g.quadraticCurveTo(206, 200, 214, 186); g.quadraticCurveTo(228, 168, 206, 150); g.closePath(); fill('#2f669e'); ink(LAMP, 0.9, 1.2); for (let n = 0; n < 9; n++) { const y = 176 + n * 13, x = [208, 200, 196, 206, 224, 240, 246, 246, 244][n]; seg(x - 6 - n, y, x + 5 + n, y + Math.sin(now + n) * 1, LAMP, 0.55, 0.9); }
      for (const [x, y, h] of [[166, 214, 46], [252, 210, 50], [274, 218, 40], [148, 204, 34], [306, 256, 52]]) palm(x, y, h, 1); for (let n = 0; n < 12; n++) A.plant('grass', 160 + n * 13 + RND[n] * 6, 236 + (n % 3) * 12 - (n > 5 ? 14 : 0), 0.7, now, n);
      [[40, 226, 0], [92, 258, 0.14], [340, 226, 0.28], [368, 262, 0.42]].forEach(([x, y, d]) => { const a = ease(cl(k * 1.7 - d)), t = ramp(a, 0.8, 1), x0 = 196, y0 = 172; tent(x, y - 2, 1.4 * Math.max(0.01, t), t); walk(x0, y0, x, y + 8, a, CLAY, 0.7); son(lerp(x0, x < 200 ? x + 28 : x - 28, a), lerp(y0, y + 4, a), now, 5); }); esau(200, 166, now, 1, 4.6);
    },
    three({ now, p }) {
      // 夜里，三座高高的红岩。三点红光从母亲的光旁边走开，各到一座山脚下点起火
      const k = p.on; seir(now, { y: 196, night: 1, h: 40 }); moon(54, 40, 0.9); for (const [x, y, w, h, v] of [[-250, 232, 250, 84, 1], [-86, 234, 230, 104, 2], [500, 234, 250, 100, 1], [690, 232, 240, 82, 0], [204, 230, 236, 128, 0], [66, 236, 216, 100, 1], [336, 236, 220, 92, 2]]) scarp(x, y, w, h, v); const M = [[34, 252], [140, 246], [358, 250]]; M.forEach(([mx, my], n) => { const a = ease(cl(k * 1.5 - n * 0.2)), F = along([[200, 262], [lerp(200, mx, 0.35), 254 + n * 3], [lerp(200, mx, 0.7), 262 - n * 4], [mx, my]]); for (let u = 0; u < a; u += 0.045) { const [x, y] = F(u); ell(x, y + 5, 1.6, 1); fill(`rgba(${ESAU},0.85)`); } const t = ramp(a, 0.92, 1); if (t > 0.01) fire(mx + 17, my + 2, 0.72 * t, now); const [x, y] = F(a); son(x, y - 3, now, 5.6); }); who(WIVES[1], 200, 262, now, 1, 6.4, 1);
    },
    chiefs({ now, p }) {
      // 天亮了。十四个台地，每个台地上立起一点拿杖的红光，脚下聚起自己的一小群人
      const k = p.on; seir(now, { y: 132, day: 0.2 + 0.6 * k, h: 60, tone: 0.5 }); sun(200, lerp(140, 56, ease(k)), 13, now, cl(k * 3)); const S = [[40, 146, 78], [130, 138, 74], [222, 142, 76], [316, 138, 76], [392, 148, 74], [16, 184, 92], [112, 180, 92], [206, 186, 92], [302, 180, 92], [392, 190, 90], [64, 226, 108], [166, 230, 108], [268, 230, 108], [368, 234, 104]]; for (const [x, y, w] of [[-70, 160, 90], [-90, 214, 110], [-190, 190, 110], [490, 160, 90], [500, 218, 110], [600, 190, 120]]) ledge(x, y, w, 24, 1); S.forEach(([x, y, w], n) => { ledge(x, y, w * 0.82, 22, n); const a = ease(cl(k * 2 - n * 0.075)), z = w / 100; for (let m = 0; m < 6; m++) { const s = m < 3 ? -1 : 1, t = (m % 3) + 1; folk(x + s * lerp(w * 0.5, 9 + t * 7.6 * z, a), y - 3 + (m % 2) * 4, now, a, 2.3 * z + 0.4, '255,190,170'); } chief(x, y - 7 * z, now, a, 0.95 * z); });
    },
    hori({ now, p }) {
      // 更早的时候：同一片红山，夜里，山岩底下七处帐篷一处处亮起来，每处一点拿杖的绿光
      const k = p.on; seir(now, { y: 150, night: 1, h: 66 }); moon(330, 34, 0.9); crag(70, 186, 210, 116, 2); crag(300, 182, 220, 108, 4); crag(-130, 190, 210, 120, 0); crag(530, 190, 230, 120, 1); [[196, 176], [64, 196], [326, 196], [134, 218], [262, 222], [54, 250], [342, 254]].forEach(([x, y], n) => { const a = ease(cl(k * 2.2 - n * 0.2)), z = 0.95 + (y - 176) * 0.006; tent(x, y, 1.15 * z, 0.3 + 0.7 * a, a > 0.3 ? 1 : 0); haze(x, y, 60 * a, 34 * a, 0.8 * a, HORI); chief(x + 34 * z, y + 2, now, a, z, HORI); });
    },
    grand({ now, p }) {
      // 七点绿光从中间一堆火边走开，各上一片山坡；到了，脚边多出自己的孩子，搭起小帐：二、五、二、一、四、三、二，一共十九个
      const k = p.on; seir(now, { y: 142, day: 0.5, h: 70 }); fire(200, 240, 0.85, now); [[44, 176, 2], [120, 190, 5], [200, 170, 2], [280, 190, 1], [354, 176, 4], [84, 246, 3], [316, 246, 2]].forEach(([x, y, m], n) => { ledge(x, y + 7, 80, 40, n); const q = ease(cl(k * 2.2 - n * 0.06)), t0 = (n / 7) * TAU, sx = 200 + Math.cos(t0) * 34, sy = 234 + Math.sin(t0) * 16, b = ramp(k, 0.5, 0.75); tent(x, y - 2, 0.86 * Math.max(0.01, b), b); for (let i = 0; i < m; i++) { const a = ease(cl(k * 3 - 1.5 - n * 0.08 - i * 0.07)), dx = (i - (m - 1) / 2) * 14; if (a > 0.01) light(x + dx * a, y + lerp(2, 20, a) + (i % 2) * 3, 3.6, '196,240,180', cl(a * 2)); } const px = lerp(sx, x + 26, q), py = lerp(sy, y + 1, q); light(px, py, 5.2, HORI, 1); ring(px, py, 9.2, HORI, 0.7, 1); });
    },
    spring({ now, p }) {
      // 旷野，几头驴在吃草。绿光走过去，石头中间一汪水冒着热气
      const k = p.on, w = ease(cl(k * 1.4)); seir(now, { y: 148, day: 0.62, h: 48 }); for (const [x, y] of [[-60, 206], [-150, 226], [480, 210], [560, 236]]) A.plant('grass', x, y, 1.1, now, x); for (const [x, y, z, d] of [[52, 200, 0.74, 1], [116, 190, 0.66, -1], [36, 254, 0.86, 1], [-70, 236, 0.8, 1]]) { J.donkey(x, y, z, 0, 0, d); A.plant('grass', x + d * 44 * z, y + 2, 0.9, now, x); }
      haze(292, 226, 120, 60, 0.9 * w, '255,206,160'); ell(292, 236, 70, 21); fill('#2f7aa0'); ink('206,240,255', 1, 1.4); for (let n = 0; n < 4; n++) { const t = (now * 0.25 + n / 4) % 1; ell(292, 236, 10 + t * 54, 3 + t * 15); ink('216,244,255', 0.7 * (1 - t), 1.1); } for (const [x, y, a, b] of [[222, 234, 34, 24], [246, 220, 30, 22], [282, 214, 36, 20], [322, 216, 34, 24], [352, 228, 32, 22], [366, 246, 34, 20], [226, 254, 32, 16]]) J.rock(x, y + 6, a, b, '#6e443e');
      for (let n = 0; n < 11; n++) { const t = (now * 0.16 + n / 11) % 1, x = 252 + ((n * 0.618) % 1) * 82 + Math.sin(now * 0.8 + n) * 6; haze(x, 230 - t * 110, 13 + t * 24, 12 + t * 16, 1.5 * Math.sin(Math.PI * t) * (0.25 + 0.75 * w), '226,238,255'); } walk(92, 236, 206, 256, w, HORI); who(HORI, lerp(92, 212, w), lerp(226, 244, w), now, 1, 7, 1);
    },
    join({ now, p }) {
      // 左边绿光的帐篷，右边红光的帐篷，中间一堆火。两点绿光从左边走到右边，站到红光旁边
      const k = p.on; seir(now, { y: 158, night: 1, h: 60 }); for (const [x, y, z] of [[36, 188, 1.3], [96, 176, 1.1], [30, 232, 1.5]]) tent(x, y, z); for (const [x, y, z] of [[364, 188, 1.3], [304, 176, 1.1], [370, 232, 1.5]]) tent(x, y, z); fire(200, 244, 1.05, now); for (const [x, y] of [[72, 200], [96, 214], [66, 244], [110, 194]]) light(x, y, 4.6, HORI, 1); for (const [x, y] of [[328, 200], [340, 250], [296, 194]]) light(x, y, 4.6, ESAU, 1);
      [[108, 222, 268, 212, 0], [112, 250, 290, 238, 0.3]].forEach(([x0, y0, x1, y1, d], n) => { const a = ease(cl(k * 1.5 - d)); walk(x0, y0 + 9, x1, y1 + 9, a, HORI); esau(x1 + 24, y1, now, 1, n ? 7.4 : 5.6); who(HORI, lerp(x0, x1, a), lerp(y0, y1, a), now, 1, 6, 1); });
    },
    crown({ now, p }) {
      // 山顶一座小城。红光们从两边聚过来，中间那一点从红变成紫，额带落在他上面
      const k = p.on, c = ramp(k, 0.45, 0.85); seir(now, { y: 172, day: 0.35, h: 70 }); hold(200, 176, 1.35, 0.4 + 0.6 * c); ledge(200, 226, 560, 60, 2); for (let n = 0; n < 22; n++) { const s = n % 2 ? 1 : -1, a = ease(cl(k * 1.8 - RND[n] * 0.4)), x = 200 + s * lerp(230 + RND[n + 40] * 60, 78 + (n >> 1) * 11, a), y = 214 + RND[n + 70] * 44; light(x, y, 3.8, ESAU, 1); } haze(200, 208, 90 * c, 60 * c, c, '190,158,246'); see(1 - c, () => light(200, 208, 7, ESAU, 1)); king(200, 208, now, c, 9.4);
    },
    first({ s, now }) {
      // 三座山城。第一座的紫光亮着，灭成一圈；第二座亮，又灭；第三座亮起来
      seir(now, { y: 160, night: 1, h: 56 }); crag(330, 200, 230, 92, 1); crag(60, 196, 220, 70, 3); reign([[78, 252, 0.98], [200, 206, 0.86], [322, 158, 0.9]], lerp(0, 2.4, cl(s / 7)), now); 
    },
    midian({ now, p }) {
      // 平原上（摩押的乡间）。紫光领着一排拿矛的红光往右推，米甸人的骆驼往右跑，矛和盾丢了一地
      const k = ease(p.on), go = now * 7; A.air(0.7, 190); hills(146, L, R, 0.9); A.ground(146, '#4c4035'); garden(146, 120, 1, now, (x, u, kind) => kind !== 'grass' || u > 0.7, 0.8); const X = lerp(40, 176, k), Y = lerp(236, 330, k); haze(X + 40, 244, 160, 40, 0.6, '226,190,150');
      for (const [d, y, z] of [[0, 196, 0.62], [58, 214, 0.7], [22, 248, 0.82], [96, 254, 0.8]]) J.camel(Y + d, y, z, go + d, 1); for (const [d, y] of [[-34, 204], [-30, 232], [-44, 252], [52, 262]]) { light(Y + d, y, 4.8, MIDIAN, 1); ring(Y + d, y, 8.6, MIDIAN, 0.6, 1); } [[232, 226, 0.5, 0], [268, 250, -0.4, 1], [296, 214, 0.9, 0], [244, 262, 0.1, 1], [318, 258, -0.7, 0]].forEach(([x, y, r, b], n) => { const a = ramp(k, 0.2 + n * 0.12, 0.35 + n * 0.12); see(a, () => { if (b) { ell(x, y, 11, 6.4, r); fill('#7a5236'); ink(CLAY, 1, 1.3); ell(x, y, 3, 2, r); fill('#d8a860'); } else at(x, y, r, () => { seg(-20, 0, 18, 0, WOODC, 1, 2.2); path([[18, -3.4], [28, 0], [18, 3.4]]); g.closePath(); fill('#c9864e'); }); }); });
      for (let n = 0; n < 9; n++) { const y = 188 + n * 9.6, x = X - 8 - RND[n + 5] * 62; at(x + 6, y + 5, 0.45 + RND[n + 14] * 0.55, () => { seg(0, 0, 0, -30, WOODC, 1, 2); path([[-3.4, -30], [0, -41], [3.4, -30]]); g.closePath(); fill('#c9864e'); ink('250,206,150', 1, 0.9); }); light(x, y, 4, ESAU, 1); } king(X + 26, 226, now, 1, 8); for (const x of [-60, -120, -180]) light(x, 230, 3.6, ESAU, 1);
    },
    next({ s, now }) {
      // 一条河从中间流过，四座城在两岸。紫光一座接一座地亮：第二座就在河边；最后一座的王身边多了一点粉光
      const t = lerp(0, 3.45, cl(s / 7)); seir(now, { y: 142, day: 0.8, h: 46, soil: '#5a4038' }); A.river([[214, 142], [196, 166], [228, 194], [176, 226], [204, 262], [180, 300]], 4, 46, 1, now); reign([[72, 188, 0.8], [276, 190, 0.8], [80, 256, 0.92], [324, 258, 0.96]], t, now); const a = ramp(t, 3.15, 3.4); if (a > 0.01) who('250,206,218', 350, 262, now, a, 5, 1);
    },
    eight({ s, now }) {
      // 八座小城围着中间一块平石头。紫光一个接一个从自己的城走到石头上，每个都从不同的方向来；前一个灭了，下一个才到
      const T = [[36, 190], [366, 176], [120, 168], [366, 246], [44, 252], [286, 160], [126, 280], [284, 280]], t = lerp(0, 7.75, cl(s / 7.4)), i = Math.min(7, Math.floor(t)); seir(now, { y: 124, day: 0.16, h: 50 }); T.forEach(([x, y], n) => hold(x, y, 0.62, n === i ? 1 : n < i ? 0.1 : 0.3)); ledge(204, 230, 176, 9, 3); haze(204, 216, 80, 44, 0.8, '190,158,246');
      T.forEach(([x, y], n) => { if (n > i) return; const q = n < i ? 1 : ease(cl((t - n) * 1.6)), sx = lerp(x, 204, 0.2), sy = lerp(y - 4, 216, 0.2), N = Math.floor(Math.hypot(sx - 204, sy - 216) / 8); for (let m = 0; m < N * q * 0.86; m++) { const u = m / N; ell(lerp(sx, 204, u), lerp(sy, 216, u) + (m % 2 ? 2 : -2), 1.9, 1.2); fill(`rgba(190,158,246,${n < i ? 0.6 : 0.95})`); } if (n === i) king(lerp(sx, 204, q), lerp(sy, 214, q), now, 1, 8); });
    },
    eleven({ now, p }) {
      // 夜里的西珥山，从山谷到山顶，十一处营火一处处点起来，每处一点拿杖的红光和自己的帐篷
      const k = p.on; seir(now, { y: 122, night: 1, h: 64 }); crag(200, 176, 330, 128, 0); crag(-60, 190, 240, 120, 2); crag(470, 190, 250, 126, 4); [[196, 88, 0.72], [120, 124, 0.76], [276, 122, 0.76], [40, 166, 0.86], [190, 158, 0.86], [342, 164, 0.86], [106, 204, 0.98], [262, 202, 0.98], [36, 250, 1.1], [184, 250, 1.1], [330, 250, 1.1]].forEach(([x, y, z], n) => { const a = ease(cl(k * 2.1 - n * 0.1)); if (n < 8) ledge(x + 4, y + 4, 92 * z, 34, n); tent(x + 24 * z, y, 0.86 * z, 0.35 + 0.65 * a, a > 0.4 ? 1 : 0); if (a > 0.05) fire(x - 4 * z, y + 3, 0.42 * z * a, now + n); chief(x - 24 * z, y - 4 * z, now, a, 0.9 * z); });
    },
    lands({ now, p }) {
      // 高处看下去：中间是死海。右边红山上一片红光，最大的一点是以扫；左边迦南的山地，亮起一点橙金的光：雅各
      const k = p.on, e = ease(k), j = ramp(k, 0.55, 0.95); A.air(0.24, 130); hills(112, L, R, 0.8); g.fillStyle = '#33403c'; g.fillRect(L - 300, 112, R - L + 600, 700); shape([[236, 112], [262, 160, 244, 200], [230, 250, 214, 300]]); g.lineTo(R + 300, 700); g.lineTo(R + 300, 112); g.closePath(); fill('#46302f'); for (let n = 0; n < 9; n++) { const y = 124 + n * 18, x = [-60, 60, 118, 20, 96, -110, 44, 128, -30][n]; shape([[x - 44, y + 8], [x - 18, y - 13, x, y - 12], [x + 20, y - 10, x + 44, y + 8]]); g.closePath(); fill('#3f5148'); ink('150,206,186', 0.7, 1); }
      shape([[206, 120], [192, 134, 190, 158], [176, 176, 178, 206], [168, 232, 180, 262], [192, 280, 208, 262], [222, 246, 214, 230], [196, 226, 202, 208], [228, 204, 222, 178], [232, 146, 216, 122], [211, 116, 206, 120]]); g.closePath(); fill('#2f669e'); ink(LAMP, 1, 1.3); for (let n = 0; n < 7; n++) seg(191 - n * 1.5 + (n % 2) * 4, 140 + n * 17, 206 - n * 2 - (n % 3) * 3, 140 + n * 17, LAMP, 0.5, 0.8);
      [[282, 146, 90, 50, 1], [364, 152, 110, 64, 2], [470, 150, 130, 66, 0], [600, 156, 150, 70, 3], [270, 200, 80, 46, 4], [350, 210, 110, 62, 0], [470, 220, 130, 70, 1], [610, 226, 150, 76, 2], [290, 262, 100, 52, 3], [396, 268, 120, 60, 4]].forEach(([x, y, w, h, v]) => { crag(x, y, w, h, v); }); for (let n = 0; n < 16; n++) { const a = ease(cl(e * 2.2 - RND[n] * 0.9)), x = 256 + ((n * 0.618) % 1) * 260, y = 142 + (n / 16) * 126; tent(x + 9, y + 2, 0.42, a); light(x, y, 3.2, ESAU, a); } haze(316, 226, 100, 60, 0.9, ESAU); esau(312, 224, now, 1, 9);
      see(1, () => { longTent(82, 220, 92, { door: 0.2, lit: j }); jacob(112, 238, now, j, 8.6); for (const [x, y] of [[40, 234], [58, 244], [136, 246], [84, 250]]) folk(x, y, now, j, 3); });
    },
  };
  // 每一刻按自己的秒数慢慢演，不在头三秒就演完
  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, (o) => f({ ...o, p: { on: 1 - (1 - cl(o.s / (o.B.dur * 0.86))) ** 1.7 } })]));
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
