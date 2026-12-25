// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 32 章故事版的画面：金牛犊、摩西求情、摔碎的石版、营地门口、再上山去。
// 摩西 金加一根杖，亚伦 橙，约书亚 天蓝，以色列人 蓝白，埃及人 红，亚伯拉罕 金、以撒 蓝白加圈、雅各 橙金。上帝没有样子：只有云、火和光。西奈山和第 19 章同一座。
// 利未人杀人那一段只画灯一盏盏灭、刀放在地上；瘟疫只画营地暗下来。
//
// ── 第 33、34 章也用 ──  import { calfProps }；const C = calfProps(K);  // 连同第 19 章的全部零件
//   C.slab(x, y, k, { tilt, lit, face, sx })   一块朴素的石版，中间在 (x, y)，约 46 宽 66 高；lit 字亮了几成（0–1），face 0 正面 1 背面，sx 横向压扁（翻面用），blank 没有字
//   C.calf(x, y, k, { dir, a, heat })          金牛犊，蹄子在 y，约 120 宽 96 高；heat 烧红了几成
//   C.hoop(x, y, r) 金耳环；C.plinth(x, y, k) 平石垒的矮座
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, JACOB, MUD, RED, SAND, STRAW, WOOD } from './exodus-1.js';
import { JOSHUA } from './exodus-17.js';
import { sinaiProps } from './exodus-19.js';

const RND = (() => { const r = seeded(3203); return Array.from({ length: 1400 }, () => r()); })();
const EDGE = '240,232,244';
// 石版的轮廓：凿出来的，四边略有不平，顶是平的
const SLAB = [[-22, -32], [-9, -33.4], [6, -32.2], [22.4, -33], [22.8, -10], [22, 12], [22.6, 32], [4, 33], [-12, 32.2], [-22.6, 32.8], [-22, 9], [-22.8, -12]];
// 版上的字：一行行长短不一的刻痕，不是真的字
const MARKS = [0, 1].map((f) => { const out = []; let c = f * 300; for (let r = 0; r < 9; r++) for (let x = -17.5; x < 17; ) { const n = c++, q = RND[n % 1400], w = 1.6 + q * 2.2; if (RND[(n + 500) % 1400] > 0.16) out.push([r, x, -26.5 + r * 6.6, w, q, RND[(n + 900) % 1400]]); x += w + 1.5; } return out; });
// 摔碎的样子：三列四行，交点错开
const CELLS = (() => { const p = (c, r) => [[-22.5, -7, 8, 22.5][c] + (c % 3 ? (RND[c * 5 + r + 40] - 0.5) * 9 : 0), [-32.5, -16, 0, 17, 32.5][r] + (r % 4 ? (RND[c * 5 + r + 70] - 0.5) * 9 : 0)], out = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) out.push([p(c, r), p(c + 1, r), p(c + 1, r + 1), p(c, r + 1)]); return out; })();

export function calfProps(K) {
  const { g, at, ell, fill, ink, light, path, seg } = K, S = sinaiProps(K), { fade, folk, glow, longTent, shape, tongue } = S;
  const strokes = (face, lit, k = 1) => { for (const [r, x, y, w, q, z] of MARKS[face]) { const a = cl(lit * 9.4 - r - (x + 18) / 40), c = a > 0 ? '255,226,150' : '70,62,88', o = Math.max(0.55, a); if (q < 0.34) path([[x, y], [x + w * 0.4, y + 3.6]]); else if (q < 0.67) path([[x, y + 3.4], [x + w * 0.5, y], [x + w, y + 3]]); else path([[x, y + 0.6], [x + w, y + 0.6], [x + w * z, y + 3.8]]); ink(c, o, k); } };
  const slab = (x, y, k, { tilt = 0, lit = 1, face = 0, sx = 1, blank = 0, a = 1, warm = 0 } = {}) => fade(a, () => at(x, y, tilt, () => { g.scale(k * sx, k); const d = 4.4; path([[22.4, -33], [22.4 + d, -30], [22.6 + d, 34.6], [22.6, 32]]); g.closePath(); fill('#3d3852'); ink(EDGE, 0.7, 1); path([[-22.6, 32.8], [-19, 35.6], [22.6 + d, 34.8], [22.6, 32]]); g.closePath(); fill('#353049'); ink(EDGE, 0.6, 1); path(SLAB); g.closePath(); fill(warm > 0.5 ? '#8a7a80' : '#6f6985'); ink(EDGE, 1, 1.4); for (const [p, q, m, n] of [[-19, 20, -14, 27], [15, -29, 19, -22], [-20, -14, -17, -18], [17, 24, 20, 17]]) seg(p, q, m, n, EDGE, 0.35, 0.7); if (!blank) strokes(face, lit, 1 / Math.sqrt(k)); }));
  /** 碎石版：q 0 完整 → 1 散开落在地上；(x, y) 落地的地方 */
  const shards = (x, y, k, q, side, seed) => CELLS.forEach((c, n) => { const cx = (c[0][0] + c[2][0]) / 2, cy = (c[0][1] + c[2][1]) / 2, u = RND[n + seed], v = RND[n + seed + 40], fx = side * 14 + (n % 3 - 1) * 36 + (u - 0.5) * 34, fy = (Math.floor(n / 3) - 1.5) * 11 + (v - 0.5) * 10, e = 1 - (1 - q) ** 2; at(x + lerp(cx * k, fx * k, e), y + lerp(cy * k, fy * k, e) - Math.sin(Math.PI * q) * (16 + 20 * u) * k, (u - 0.5) * 3.2 * e, () => { g.scale(k, k * lerp(1, 0.78, e)); const P = c.map(([a, b]) => [a - cx, b - cy]); path(P.map(([a, b]) => [a + 2, b + 3])); g.closePath(); fill('#353049'); path(P); g.closePath(); fill('#6f6985'); ink(EDGE, 1, 1.3); g.save(); path(P); g.closePath(); g.clip(); g.translate(-cx, -cy); strokes(side < 0 ? 0 : 1, 0.0); g.restore(); }); });
  const BODY = () => { shape([[-46, -60], [-40, -67, -26, -66], [-8, -63, 8, -66], [20, -70, 26, -80], [31, -91, 42, -90], [50, -89, 55, -80], [60, -74, 63, -69], [65, -62, 58, -60], [50, -59, 45, -63], [43, -54, 38, -48], [36, -38, 31, -33], [30, -18, 31, -4], [33, 0], [20, 0], [21, -16, 18, -31], [0, -25, -22, -30], [-28, -24, -29, -17], [-27, -8, -28, 0], [-40, 0], [-40, -10, -42, -18], [-46, -28, -46, -40], [-49, -50, -46, -60]]); g.closePath(); };
  const calf = (x, y, k, { dir = 1, a = 1, heat = 0, now = 0 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k * dir, k); const line = '255,238,186', tone = (a, b) => `rgb(${a.map((v, n) => Math.round(lerp(v, b[n], heat))).join(',')})`;
    shape([[16, -32], [14, -14, 14, -3], [16, 0], [4, 0], [4, -16, 2, -31]]); g.closePath(); fill(tone([122, 82, 30], [196, 74, 30])); ink(line, 0.8, 1.2); shape([[-12, -32], [-17, -20, -15, 0], [-26, 0], [-27, -14, -28, -30]]); g.closePath(); fill(tone([122, 82, 30], [196, 74, 30])); ink(line, 0.8, 1.2);
    shape([[-46, -58], [-56, -50, -53, -30], [-52, -24, -55, -18]]); ink(line, 1, 2.2); ell(-55, -15, 2.4, 5, 0.1); fill(tone([222, 176, 84], [255, 160, 70])); ink(line, 1, 0.9);
    BODY(); const q = g.createLinearGradient(-10, -92, 10, 0); q.addColorStop(0, tone([250, 214, 124], [255, 214, 120])); q.addColorStop(0.45, tone([214, 160, 70], [248, 140, 56])); q.addColorStop(1, tone([132, 86, 30], [200, 72, 30])); g.fillStyle = q; g.fill(); ink(line, 1, 1.7);
    g.save(); BODY(); g.clip(); for (const c of [[[22, -72], [12, -56, 20, -36]], [[-24, -62], [-16, -48, -24, -32]], [[-40, -58], [-30, -44, -36, -26]], [[33, -78], [28, -62, 36, -50]]]) { shape(c); ink(line, 0.5, 1.2); } for (let n = 0; n < 6; n++) seg(24 + n * 2.6, -48 + n * 1.5, 22 + n * 2.6, -40 + n, line, 0.45, 0.9); shape([[-38, -61], [-20, -62, 4, -61]]); ink('255,250,222', 0.85, 2.4); g.restore();
    shape([[34, -89], [30, -97, 36, -104], [36, -97, 41, -91]]); g.closePath(); fill(tone([240, 200, 110], [255, 190, 90])); ink(line, 1, 1.1); shape([[42, -90], [44, -98, 51, -101], [48, -94, 48, -88]]); g.closePath(); fill(tone([240, 200, 110], [255, 190, 90])); ink(line, 1, 1.1); shape([[33, -82], [24, -88, 18, -82], [24, -76, 34, -78]]); g.closePath(); fill(tone([190, 136, 56], [230, 110, 50])); ink(line, 1, 1.1); ell(47, -80, 1.8, 1.2); fill('#3a2410'); path([[58, -67], [61, -68]]); ink('90,56,20', 1, 1.1);
    if (now) { const t = (now * 0.16) % 1, gx = lerp(-44, 40, t); K.light(gx, -62 - Math.max(0, gx - 10) * 0.6, 1.3, '255,250,226', Math.sin(Math.PI * t)); }
  }));
  /** 金耳环：一个没有合拢的小圈，粗的一头垂着一粒 */
  const hoop = (x, y, r, rot = 0, a = 1) => at(x, y, rot, () => { g.beginPath(); g.arc(0, 0, r, -1.1, 4.0); ink('110,72,24', a, r * 0.62); g.beginPath(); g.arc(0, 0, r, -1.1, 4.0); ink('246,206,112', a, r * 0.42); ell(0, r * 1.25, r * 0.36, r * 0.44); fill(`rgba(255,226,150,${a})`); });
  /** 平石垒的矮座，牛犊站在上面。顶面中间在 (x, y) */
  const plinth = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const [a, b, w, h, c] of [[-34, 20, 44, 15, 0], [12, 20, 50, 16, 1], [-46, 7, 40, 13, 2], [-4, 7, 44, 13, 0], [40, 7, 36, 13, 1]]) { shape([[a - w / 2, b], [a - w / 2 - 2, b - h * 0.6, a - w / 2 + 3, b - h], [a + w / 2 - 4, b - h * 1.04], [a + w / 2 + 2, b - h * 0.5, a + w / 2, b]]); g.closePath(); fill(['#4c4860', '#443f58', '#565068'][c]); ink(PALE, 1, 1.1); } });
  return { ...S, calf, hoop, plinth, shards, slab, strokes };
}

export const BEATS = [
  { at: '迟迟不下来', set: 'wait', dur: 7, p: { on: 1 } },
  { at: '耳朵上的金环摘下来', set: 'rings', dur: 7, p: { on: 1 } },
  { at: '做成一头铸的牛犊', set: 'cast', dur: 8, p: { on: 1 } },
  { at: '他们就说：「以色列啊', set: 'hail', dur: 7, p: { on: 1 } },
  { at: '在牛犊面前筑了一座坛', set: 'altar', dur: 7, p: { on: 1 } },
  { at: '百姓坐下吃喝', set: 'feast', dur: 8, p: { on: 1 } },
  { at: '这么快就偏离了', set: 'astray', dur: 7, p: { on: 1 } },
  { at: '让我的怒气向他们烧起来', set: 'anger', dur: 7, p: { on: 1 } },
  { at: '用大能力', set: 'plea', dur: 7.5, p: { on: 1 } },
  { at: '多得像天上的星', set: 'stars', dur: 7.5, p: { on: 1 } },
  { at: '耶和华就回心转意', set: 'relent', dur: 7, p: { on: 1 } },
  { at: '两面都写着字', set: 'tablets', dur: 8, p: { on: 1 } },
  { at: '营地里有打仗的声音', set: 'hear', dur: 7, p: { on: 1 } },
  { at: '把两块版从手里扔出去', set: 'smash', dur: 6.5, p: { on: 1 } },
  { at: '一直磨成细粉', set: 'grind', dur: 8, p: { on: 1 } },
  { at: '把金粉撒在水面上', set: 'water', dur: 7, p: { on: 1 } },
  { at: '摩西对亚伦说', set: 'ask', dur: 7, p: { on: 1 } },
  { at: '我把它扔进火里', set: 'excuse', dur: 7.5, p: { on: 1 } },
  { at: '就站在营地门口', set: 'gate', dur: 7, p: { on: 1 } },
  { at: '从这门到那门', set: 'lamps', dur: 8, p: { on: 1 } },
  { at: '把自己交给耶和华供职', set: 'levi', dur: 7, p: { on: 1 } },
  { at: '第二天，摩西对百姓说', set: 'goup', dur: 7.5, p: { on: 1 } },
  { at: '从你所写的册子上涂掉', set: 'book', dur: 7.5, p: { on: 1 } },
  { at: '我的使者要走在你前面', set: 'angel', dur: 7.5, p: { on: 1 } },
  { at: '耶和华降灾击打百姓', set: 'plague', dur: 7, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, seg, sky } = K, C = calfProps(K);
  const { altar, basket, bowl, calf, cloud, earth, elder, far, fire, foe, folk, glow, gone, hoop, lamp, longTent, moses, nile, one, plinth, pot, prints, pylon, quad, rock, say, shape, shards, sinai, slab, tongue, trail } = C;
  const land = (y, c = '#33293a') => { far(y - 2, 0.6); earth(y, c, SAND, 0.6); };
  /** 一片人：散开的光。f 亮多少，skip 空出来的地方 */
  const people = (y0, y1, n, f = 1, r = 3.8, skip, dx = 0) => { for (let m = 0; m < n; m++) { const x = -190 + ((m * 61.8) % 780) + (RND[m + 300] - 0.5) * 40, v = RND[m + 460], y = lerp(y0, y1, v); if (skip?.(x, y)) continue; light(x + dx, y, r * (0.8 + v * 0.45), LAMP, f); } };
  /** 说话：散开的小光点，从 (x, y) 飘到 (x1, y1) */
  const words = (x, y, x1, y1, now, c, a = 1, n = 12, w = 14) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const t = (now * 0.24 + RND[m + 710]) % 1; ell(lerp(x, x1, t), lerp(y, y1, t) + (RND[m + 740] - 0.5) * w * Math.sin(Math.PI * t) * 2 - Math.sin(Math.PI * t) * 8, 2.1, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  /** 围着一处跳舞的光：两圈，上下颤 */
  const dancers = (x, y, rx, ry, n, now, r, front, k = 1) => { for (let m = 0; m < n; m++) { const o = m % 2, t = (m / n) * TAU + now * (o ? -0.42 : 0.5) * k, z = o ? 1.35 : 1, py = y + Math.sin(t) * ry * z; if ((Math.sin(t) > 0) !== front) continue; light(x + Math.cos(t) * rx * z, py - Math.abs(Math.sin(now * 4 + m * 1.7)) * 7 * k, r * (1 + Math.sin(t) * 0.18), LAMP, 1); } };
  /** 火顺着山坡往下铺：高低大小不一，连成一片 */
  const slopes = (k, now) => { for (let n = 0; n < 58; n++) { const u = n / 57, v = RND[n + 980], a = ramp(k * 1.35 - u * 0.95, 0, 0.3); if (a <= 0) continue; const x = 200 + (RND[n + 940] - 0.5) * 2 * (20 + u * 216), y = 78 + u * 100, h = 34 + v * 40; tongue(x, y, h * a, 20 + v * 12, now * 3 + n * 2, a * 0.9); } };
  /** 青铜时代的短刀，平放在地上：柳叶形的刃直接铆在木柄上，没有护手。(x, y) 是中间 */
  const dagger = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k * 0.86); shape([[-9, -3.4], [2, -3.6, 10, -5.4], [20, -5, 30, 0], [20, 5, 10, 5.4], [2, 3.6, -9, 3.4]]); g.closePath(); fill('#b07c48'); ink('255,226,170', 1, 1.1); seg(-4, 0, 25, 0, '255,240,206', 0.8, 0.9); shape([[-6, -3.8], [-16, -4.4, -24, -3.4], [-27, 0, -24, 3.4], [-16, 4.4, -6, 3.8]]); g.closePath(); fill('#4a3226'); ink(WOOD, 1, 1.1); for (const e of [-10, -17]) { ell(e, 0, 1.2, 1.2); fill('#e8c078'); } });
  /** 雕刻的工具：细长的铜凿子，刃口平；粗木柄上缠着绳。中间在 (x, y) */
  const graver = (x, y, k, rot) => at(x, y, rot, () => { g.scale(k, k); shape([[-34, -5], [-22, -6.4, -8, -5], [-8, 5], [-22, 6.4, -34, 5], [-37, 0, -34, -5]]); g.closePath(); fill('#5e4028'); ink(WOOD, 1, 1.2); for (let n = 0; n < 5; n++) seg(-19 + n * 2.4, -5.6, -18 + n * 2.4, 5.6, STRAW, 1, 1); path([[-8, -2.6], [28, -2.6], [36, 2.6], [-8, 2.6]]); g.closePath(); fill('#c08a4c'); ink('255,226,170', 1, 1.2); seg(28, -2.6, 28, 2.6, '255,240,206', 0.8, 0.9); });
  /** 人手里的一块烤饼 */
  const bread = (x, y, k) => { ell(x, y, 11 * k, 4.6 * k); fill('#b88a50'); ink(STRAW, 1, 1.1); for (const e of [-4, 0, 4]) { ell(x + e * k, y - 0.6, 1, 0.7); fill('#6e4a28'); } };

  return {
    wait({ s, now }) {
      // 脚印上了山，进了云里就没有回来；百姓从四处往亚伦那里聚过来
      const k = ramp(s, 0.4, 6.4), Q = trail(268, 158, 230, 128); sky(0.9); K.dawn(0.25); far(156, 0.6); sinai(268, 158, 230, 128, now, { cloud: 1, fire: 0.2 }); earth(158, '#2f2736', SAND, 0.6); prints(Q, 0.72, GOLD, 1.1, 0.03);
      for (const [x, y] of [[-160, 184], [-70, 188], [20, 182], [380, 186], [470, 184], [560, 190], [650, 185]]) longTent(x, y, 0.62, 0.5);
      for (let n = 0; n < 96; n++) { const t = RND[n] * TAU, q = 0.55 + RND[n + 100] * 0.75, x1 = 128 + Math.cos(t) * 92 * q, y1 = 224 + Math.sin(t) * 30 * q, x0 = -170 + RND[n + 200] * 760, y0 = 200 + RND[n + 240] * 62, a = ramp(k * 1.5 - RND[n + 280] * 0.5, 0, 1); light(lerp(x0, x1, a), lerp(y0, y1, a), 3.9, LAMP, 1); } one(128, 224, AARON, 8.5, 1, now); words(100, 206, 128, 222, now, LAMP, k * 0.8, 8);
    },
    rings({ s, now }) {
      // 地上铺一块布，人人摘下金耳环，一个个放到亚伦面前，堆起来
      sky(0.8); K.dawn(0.3); land(96, '#382c38'); glow(200, 196, 170, 0.35 * ramp(s, 1, 6), GOLD); path([[112, 172], [296, 170], [322, 236], [84, 238]]); g.closePath(); fill('#5c342e'); ink(STRAW, 1, 1.4); path([[120, 179], [288, 177], [308, 229], [98, 231]]); g.closePath(); ink('176,96,72', 1, 1.6);
      const M = [[54, 150], [30, 186], [44, 226], [84, 254], [128, 264], [322, 256], [282, 266], [360, 222], [370, 184], [346, 150], [14, 250], [390, 256], [-30, 170], [-50, 222], [430, 166], [456, 216], [-110, 196], [510, 190], [560, 226], [-160, 236], [610, 180]];
      const N = 44; for (let n = 0; n < N; n++) { const a = ramp(s, 0.2 + (n / N) * 4.8, 1.4 + (n / N) * 4.8), [mx, my] = M[(n * 7) % M.length], t = RND[n + 20] * TAU, q = Math.sqrt(RND[n + 50]) * (1 - n / N * 0.75), x1 = 202 + Math.cos(t) * 62 * q, y1 = 208 + Math.sin(t) * 15 * q - (n / N) * 26; hoop(lerp(mx + 9, x1, a), lerp(my + 7, y1, a), n < 6 ? 6.4 : 6, RND[n + 80] * 2.6 * a, a > 0 || n < M.length ? 1 : 0); }
      M.forEach(([x, y], n) => light(x, y, 6.4 + (y - 150) * 0.012, LAMP, 1)); one(202, 132, AARON, 11, 1, now);
    },
    cast({ s, now }) {
      // 金环在火上的陶盆里化成金水；盆抬起来，倒进切开给人看的泥模子里，牛犊从脚往上一点点满起来；旁边放着雕刻的工具
      const m = ramp(s, 0.4, 2.2), v = ramp(s, 2.2, 3.4), h = ramp(s, 3.4, 7), t = ramp(s, 3, 3.6) * (1 - ramp(s, 7, 7.6)); sky(0.7); land(120, '#2c2430'); glow(100, 200, 150, 0.45); fire(98, 236, 1.7, now); for (const e of [-44, 44]) rock(98 + e, 244, 24, 26, '#3a3850');
      // 泥模子
      const mx = 268, my = 236; shape([[mx - 84, my + 6], [mx - 96, my - 60, mx - 66, my - 112], [mx - 40, my - 138, mx - 14, my - 136], [mx - 10, my - 148], [mx + 18, my - 148], [mx + 24, my - 136], [mx + 66, my - 132, mx + 82, my - 90], [mx + 100, my - 40, mx + 84, my + 6]]); g.closePath(); fill('#5a4034'); ink(SAND, 1, 1.7); for (let n = 0; n < 40; n++) { const a = RND[n + 60] * TAU, q = 0.8 + RND[n + 90] * 0.18; ell(mx + Math.cos(a) * 84 * q, my - 62 + Math.sin(a) * 66 * q, 1.4, 1); fill(`rgba(${MUD},0.8)`); }
      quad([[mx - 6, my - 147], [mx + 14, my - 147], [mx + 9, my - 100], [mx - 1, my - 100]], '#20161c', SAND, 0.7, 1);
      dark(mx - 4, my - 10, 1.16);
      if (h > 0) { g.save(); g.beginPath(); g.rect(mx - 100, my - 8 - 122 * h, 200, 124 * h); g.clip(); calf(mx - 4, my - 10, 1.16, { heat: 1 - ramp(s, 6, 7.8) * 0.9 }); g.restore(); glow(mx, my - 60, 110, 0.4 * h, GOLD); }
      if (t > 0.05) { const x = mx + 4; g.beginPath(); g.moveTo(x, 72); g.lineTo(x, my - 12 - 100 * h); ink('255,176,80', t, 7); g.beginPath(); g.moveTo(x, 72); g.lineTo(x, my - 12 - 100 * h); ink('255,240,190', t, 3); }
      const bx = lerp(98, 214, v), by = lerp(176, 54, v), tl = ramp(s, 2.9, 3.6) * 0.75; at(bx, by, tl, () => { bowl(0, 0, 0.98, 0, undefined, () => { ell(0, 3, 42, 9); fill(m > 0.5 ? '#f0a048' : '#5a3a28'); ink('255,226,150', m, 1.4); ell(-4, 2, 26, 4.4); ink('255,244,200', 0.9 * m, 1.2); for (let n = 0; n < 16; n++) { const a = 1 - ramp(m * 1.5 - RND[n + 130] * 0.5, 0, 1); if (a > 0) hoop(-32 + (n % 8) * 9, 0 - Math.floor(n / 8) * 9 * a + (1 - a) * 8, 5.6, n, a); } }); });
      one(24, 196, AARON, 10, 1, now); graver(166, 262, 0.85, -0.12);
    },
    hail({ s, now }) {
      // 牛犊立在石座上，人群围上来，俯得很低，金光照在他们身上
      const k = ramp(s, 0.2, 6.4), z = lerp(1.05, 1.42, k); sky(0.9); land(158, '#2c2430'); sinai(-40, 158, 150, 90, now, { cloud: 1 }); glow(200, 130, 210, 0.3 + 0.35 * k, GOLD); plinth(200, 200, z); calf(200, 200 - 5 * z, z, { now }); const N = 70; for (let n = 0; n < N; n++) { const t = Math.PI * (RND[n + 500] * 1.5 - 0.25), q = 1 + RND[n + 540] * 1.4, x1 = 200 + Math.cos(t) * 128 * q, y1 = 222 + Math.sin(t) * 26 * q; if (y1 < 196) continue; const e = lerp(1.7, 1, k); light(200 + (x1 - 200) * e, lerp(212, 222, k) + (y1 - 222) * 1.1 - Math.abs(Math.sin(now * 2 + n)) * 3 * (1 - k), 4.6, k > 0.35 + RND[n] * 0.5 ? '255,228,172' : LAMP, 1); } for (let n = 0; n < 22; n++) { const t = (now * 0.2 + RND[n + 610]) % 1, x = 60 + RND[n + 640] * 280; ell(lerp(x, 200, t * 0.6), lerp(232, 120, t), 1.8, 1.8); fill(`rgba(${LAMP},${0.8 * k * Math.sin(Math.PI * t)})`); }
    },
    altar({ s, now }) {
      // 亚伦在牛犊前面一块块垒起坛来，向众人宣告
      const k = cl(s / 5); sky(0.7); K.dawn(0.45 * (1 - k * 0.6)); land(170, '#33293a'); glow(306, 130, 120, 0.4, GOLD); plinth(306, 206, 0.92); calf(306, 201, 0.92, { dir: -1, now }); altar(176, 224, 1.02, k); const ax = lerp(132, 92, k); one(ax, 216, AARON, 9.5, 1, now); const v = ramp(s, 4.6, 6); people(236, 268, 48, 1, 4.4, (x) => x > 110 && x < 250); for (let n = 0; n < 18; n++) { const t = (now * 0.28 + RND[n + 760]) % 1, a = Math.PI * (0.35 + RND[n + 790] * 0.9); ell(ax + Math.cos(a) * (16 + t * 90), 216 + Math.sin(a) * (10 + t * 34), 2.2, 2.2); fill(`rgba(${AARON},${v * Math.sin(Math.PI * t)})`); }
    },
    feast({ s, now }) {
      // 天亮了：坛上冒烟，前面是饼、羊肉的盆和罐子；一圈圈的光绕着牛犊跳
      const k = ramp(s, 0, 2.6), j = ramp(s, 2.4, 5); sky(0.4); K.dawn(0.4 + 0.55 * k); land(136, '#4a3a3c'); glow(224, 100, 130, 0.45, GOLD); if (j > 0) dancers(224, 176, 94, 24, 30, now * j, 4.6, false, 1); plinth(224, 172, 0.72); calf(224, 168, 0.72, { now }); altar(74, 178, 0.62, 1); for (let n = 0; n < 4; n++) tongue(62 + n * 8, 144, 20, 8, now * 3 + n * 2, 1); for (let n = 0; n < 10; n++) { const t = (now * 0.11 + n / 10) % 1, r = 5 + t * 13; ell(76 + Math.sin(t * 5 + n) * 6 * t, 122 - t * 96, r, r * 0.8); fill(`rgba(196,186,200,${0.28 * Math.sin(Math.PI * t)})`); }
      if (j > 0) dancers(224, 176, 94, 24, 30, now * j, 5, true, 1); const up = (n) => (n % 2 ? j : 0); for (let n = 0; n < 34; n++) { const x = -170 + n * 20 + (RND[n] - 0.5) * 10, y = 228 + RND[n + 40] * 12 - up(n) * 16; light(x, y, 4.6, LAMP, 1 - up(n) * 0.25); } for (const x of [-120, 30, 180, 330, 480]) { shape([[x - 60, 252], [x, 242, x + 62, 252], [x + 70, 264, x + 56, 268], [x, 276, x - 58, 268], [x - 70, 262, x - 60, 252]]); g.closePath(); fill('#5c342e'); ink(STRAW, 0.9, 1.1); bread(x - 36, 256, 1); bread(x - 28, 251, 1); bowl(x + 4, 248, 0.32, 0); ell(x + 4, 247, 13, 4); fill('#8a4a34'); ink(STRAW, 0.8, 0.9); pot(x + 40, 260, 26); }
    },
    astray({ s, now }) {
      // 一条金色的路直通山上的光；走在路上的人一个接一个岔出去，奔着牛犊去了
      const k = ramp(s, 0, 6.6); sky(1); far(116, 0.6); sinai(110, 120, 170, 98, now, { cloud: 0.7, fire: 0.5 }); earth(120, '#26223a', SAND, 0.5); const c = (t) => [lerp(150, 112, t) + Math.sin(t * 4) * 5, lerp(300, 122, t)], w = (t) => lerp(34, 5, t); const edge = (e) => Array.from({ length: 21 }, (_, n) => { const [x, y] = c(n / 20); return [x + e * w(n / 20), y]; }); path([...edge(-1), ...edge(1).reverse()]); g.closePath(); fill('#8a6c3e'); for (const e of [-1, 1]) { path(edge(e)); ink(GOLD, 0.95, 1.6); } for (let n = 0; n < 60; n++) { const t = RND[n + 320], [x, y] = c(t), u = (RND[n + 380] - 0.5) * 1.5 * w(t); seg(x + u, y, x + u + 9 * (1 - t) + 1, y + 1, '255,226,160', 0.4, 1); } for (let n = 0; n < 9; n++) { const t = RND[n + 440] * 0.9, [x, y] = c(t), e = n % 2 ? 1 : -1; rock(x + e * (w(t) + 9 + RND[n + 450] * 12), y + 3, 20 * (1.1 - t), 11 * (1.1 - t)); }
      glow(326, 164, 96, 0.5, GOLD); plinth(326, 184, 0.62); calf(326, 181, 0.62, { dir: -1, now }); for (let n = 0; n < 62; n++) { const t0 = RND[n + 100] * 0.62, [x0, y0] = c(t0), a = ramp(k * 1.55 - RND[n + 140] * 0.55, 0, 1), q = RND[n + 180] * Math.PI * 2, x1 = 322 + Math.cos(q) * (50 + RND[n + 220] * 34), y1 = 206 + Math.sin(q) * (13 + RND[n + 220] * 14), sx = x0 + (RND[n + 260] - 0.5) * w(t0) * 1.3; light(lerp(sx, x1, a), lerp(y0, y1, a) + Math.sin(a * Math.PI) * 18, lerp(4.8, 3.6, a), LAMP, 1); } moses(...trail(110, 120, 170, 98)(0.86), 0.95);
    },
    anger({ s, now }) {
      // 山上的火涨起来，顺着山坡往营地烧下来
      const k = ramp(s, 0.2, 6.4); sky(0.5); glow(200, 90, 340, 0.3 + 0.4 * k, RED); far(174, 0.5); sinai(200, 176, 270, 140, now, { cloud: 0.8, fire: 0.5 + 0.5 * k, smoke: 0.5 * k, shake: k }); earth(176, '#301f2a', SAND, 0.6); slopes(k, now); for (const [x, y] of [[-140, 214], [-50, 218], [40, 212], [130, 218], [220, 214], [310, 219], [400, 213], [490, 218], [580, 214]]) longTent(x, y, 0.66, 0.4); people(230, 262, 70, 1, 3.8);
    },
    plea({ s, now }) {
      // 左边是埃及的塔门，红的是埃及人；一长队人从那里被领出来，走到山下。摩西站在他们和火中间
      const k = ramp(s, 0.1, 6); sky(0.7); far(186, 0.6); sinai(330, 192, 112, 118, now, { cloud: 0.7, fire: 0.9 }); glow(330, 90, 150, 0.4, RED); earth(190, '#2a2032', SAND, 0.6); pylon(66, 202, 0.62); for (let n = 0; n < 13; n++) foe(-20 + n * 11 + (RND[n + 5] - 0.5) * 8, 212 + RND[n + 15] * 9, 1, 3.8); const P = (t) => [lerp(66, 226, t), 238 + Math.sin(t * 5) * 7]; for (let n = 0; n < 60; n++) { const t = cl(k * 1.5 - (n / 60) * 0.72); if (t <= 0) continue; const [x, y] = P(t); light(x + (RND[n] - 0.5) * 34 * (0.4 + t * 1.5), y + (RND[n + 80] - 0.5) * 34 * (0.3 + t), 4.2, LAMP, Math.min(1, t * 8)); } moses(286, 214, 2); words(292, 204, 326, 96, now, GOLD, ramp(s, 1.6, 3), 14, 16);
    },
    stars({ s, now }) {
      // 三点光站在山坡上；头上的星越来越多，地上的小光也跟着越来越多
      const k = cl(s / 6.6); sky(1); for (let n = 0; n < 420; n++) { const x = L + RND[(n * 3) % 1400] * (R - L), y = -90 + RND[(n * 3 + 1) % 1400] * 236, a = ramp(k * 1.25 - RND[(n * 3 + 2) % 1400], 0, 0.18), r = 0.9 + RND[(n + 700) % 1400] * 1.5; if (a <= 0) continue; if (r > 1.8) { seg(x - r * 3, y, x + r * 3, y, LAMP, 0.55 * a, 0.6); seg(x, y - r * 3, x, y + r * 3, LAMP, 0.55 * a, 0.6); } ell(x, y, r, r); fill(`rgba(${n % 5 ? '226,234,252' : '255,232,184'},${a * (0.7 + 0.3 * Math.sin(now * 1.7 + n))})`); } far(170, 0.8); earth(172, '#1f2036', SAND, 0.5); for (let n = 0; n < 230; n++) { const a = ramp(k * 1.3 - 0.16 - (n / 230), 0, 0.12), v = RND[n + 340]; if (a > 0) light(-160 + RND[n + 900] * 720, 186 + v * 80, 1.9 + v * 1.6, LAMP, a); } shape([[70, 214], [130, 176, 200, 176], [272, 176, 332, 214]]); g.closePath(); fill('#2c2840'); ink(SAND, 0.9, 1.2); light(160, 178, 8, GOLD, 1); elder(200, 172, 1, 6.6); one(240, 178, JACOB, 7.6, 1, now);
    },
    relent({ s, now }) {
      // 火从山坡上退回去，收进云里；夜静下来，营地好好的
      const k = 1 - ramp(s, 0.4, 5.6); sky(1 - 0.5 * k); glow(200, 90, 330, 0.7 * k, RED); far(174, 0.5); sinai(200, 176, 270, 140, now, { cloud: 1, fire: 0.16 + 0.84 * k, smoke: 0.5 * k, shake: k }); glow(200, 52, 130, 0.4 * (1 - k), CORE); earth(176, k > 0.5 ? '#301f2a' : '#262238', SAND, 0.6); slopes(k, now); for (const [x, y] of [[-140, 214], [-50, 218], [40, 212], [130, 218], [220, 214], [310, 219], [400, 213], [490, 218], [580, 214]]) longTent(x, y, 0.72, 0.9 - k * 0.5); people(232, 262, 60, 0.9, 3.6); moses(...trail(200, 176, 270, 140)(0.7), 1.2);
    },
    tablets({ s, now }) {
      // 两块石版的近景：字一行行亮起来；翻过来，背面也写满了
      const l = cl(s / 3.6), f = ramp(s, 4, 5.6), sx = Math.abs(Math.cos(f * Math.PI)), b = f > 0.5; sky(0.8); far(252, 0.5); earth(256, '#2c2430', SAND, 0.6); glow(200, 130, 230, 0.55, CORE); for (const [x, y, t] of [[112, 138, 0.07], [286, 126, -0.05]]) slab(200 + (x - 200) * lerp(0.94, 1.08, f), y, lerp(2.15, 2.62, f), { tilt: t, face: b ? 1 : 0, lit: b ? cl((s - 4.8) / 2.6) : l, sx: Math.max(0.06, sx) }); moses(200, 252, 1.5);
    },
    hear({ s, now }) {
      // 山坡上摩西抱着石版往下走，约书亚在旁边；山下营地里亮着火，声音一阵阵传上来
      const k = ramp(s, 0, 6.6); sky(0.9); far(196, 0.6); earth(200, '#26223a', SAND, 0.5); glow(330, 214, 110, 0.55, FIRE); for (const [x, y] of [[250, 214], [420, 214], [500, 222], [590, 214]]) longTent(x, y, 0.6, 0.8); dancers(334, 230, 40, 11, 22, now, 3.2, false); plinth(334, 232, 0.3); calf(334, 230, 0.34, { dir: -1 }); dancers(334, 230, 40, 11, 22, now, 3.4, true); const Y = (x) => 84 + (x + 40) * 0.62; shape([[L, -200], [-160, -60], [-70, 40, -40, 84], [40, 118, 110, 178], [150, 214, 196, 236], [230, 256, 240, 300], [240, 700], [L, 700]]); g.closePath(); fill('#1e2748'); ink(PALE, 1, 1.6); for (let n = 0; n < 9; n++) { shape([[-150 + n * 34, 20 + n * 25], [-130 + n * 30, 90 + n * 20, -150 + n * 34, 180 + n * 14]]); ink(PALE, 0.26, 0.9); } for (const [x, y] of [[-10, 150], [60, 190], [120, 236]]) rock(x, y, 26, 16); const mx = lerp(-16, 104, k), my = Y(mx) + 8; one(mx + 40, Y(mx + 40) + 12, JOSHUA, 7.4, 1, now); slab(mx - 14, my - 14, 0.5, { tilt: -0.12, lit: 1 }); slab(mx - 3, my - 11, 0.5, { tilt: 0.08, lit: 1 }); moses(mx + 9, my, 1.7); for (let n = 0; n < 30; n++) { const t = (now * 0.17 + RND[n + 800]) % 1, x = lerp(320, mx + 50, t), y = lerp(214, my - 8, t) - Math.sin(Math.PI * t) * (30 + RND[n + 830] * 54), d = 3.4; seg(x, y, x - d, y - d * 0.8 * (n % 2 ? 1 : -0.4), n % 3 ? LAMP : FIRE, Math.sin(Math.PI * t), 1.7); }
    },
    smash({ s, now }) {
      // 石版从摩西那里飞出去，落在山脚的石头上，碎成一地
      const t = cl(s / 1.9), hit = s > 1.9, q = cl((s - 1.9) / 1.5), sh = hit ? Math.exp(-(s - 1.9) * 3) * Math.sin(s * 40) * 3 : 0; sky(0.7); far(150, 0.6); earth(152, '#33283a', SAND, 0.6); glow(330, 130, 90, 0.5, GOLD); dancers(330, 166, 46, 12, 18, hit ? 0 : now, 3.4, false, hit ? 0 : 1); plinth(330, 164, 0.44); calf(330, 162, 0.46, { dir: -1 }); dancers(330, 166, 46, 12, 18, hit ? 0 : now, 3.6, true, hit ? 0 : 1); shape([[L, -200], [-140, -80], [-60, 30, 10, 74], [60, 108, 78, 160], [96, 210, 130, 226], [150, 236, 150, 300], [150, 700], [L, 700]]); g.closePath(); fill('#1e2748'); ink(PALE, 1, 1.6); for (let n = 0; n < 7; n++) { shape([[-120 + n * 30, 10 + n * 28], [-104 + n * 28, 90 + n * 22, -116 + n * 32, 190 + n * 14]]); ink(PALE, 0.26, 0.9); }
      at(sh, 0, 0, () => { rock(188, 256, 90, 34, '#3a3650'); rock(256, 262, 70, 26, '#34304a'); rock(300, 246, 40, 18, '#3a3650'); }); K.rage(38, 80, 0.9); moses(38, 80, 1.9); if (!hit) for (const e of [0, 1]) { const x = lerp(56, 196 + e * 56, t), y = lerp(70, 214 + e * 6, t * t) - Math.sin(Math.PI * t) * 46 - e * 14 * (1 - t); slab(x, y, lerp(0.8, 1.05, t), { tilt: t * (2.2 + e * 1.4), lit: 1 }); } else { shards(180, 236, 1.05, q, -1, 200); shards(254, 240, 1.05, q, 1, 260); for (let n = 0; n < 26; n++) { const a = Math.PI * (1 + RND[n + 420]), d = (24 + RND[n + 450] * 90) * (1 - (1 - q) ** 2); ell(216 + Math.cos(a) * d * 1.3, 226 + Math.sin(a) * d * 0.7 + q * q * 34, 2.2 - q, 1.8 - q); fill(`rgba(${EDGE},${0.9 * (1 - q)})`); } }
    },
    grind({ s, now }) {
      // 左边火里牛犊烧软了塌下去；右边石磨盘上，金块一来一回磨成一堆细粉
      const m = ramp(s, 0.2, 3.6), k = ramp(s, 3.2, 7.4); sky(0.7); land(112, '#2c2230'); const f = 1 - ramp(s, 4, 6.5) * 0.7; glow(100, 170, 150, 0.6 * f); for (let n = 0; n < 7; n++) tongue(38 + n * 21, 214, (70 + (n % 3) * 16) * f, 22, now * 3 + n * 2, f); at(100, 216, 0, () => { g.scale(lerp(1, 1.2, m), lerp(1, 0.24, m)); calf(0, 0, 1.02, { heat: 0.35 + 0.65 * m, a: 1 - ramp(m, 0.75, 1) }); }); if (m > 0.7) { const a = ramp(m, 0.7, 1) * (1 - 0.4 * k), z = 1 - 0.35 * k; shape([[100 - 58 * z, 216], [100 - 44 * z, 192, 100 - 14 * z, 198], [100 + 12 * z, 186, 100 + 34 * z, 198], [100 + 60 * z, 202, 100 + 54 * z, 216]]); g.closePath(); g.globalAlpha = a; fill('#c86a30'); ink('255,206,120', 1, 1.6); g.globalAlpha = 1; } for (let n = 0; n < 6; n++) tongue(48 + n * 22, 226, (34 + (n % 2) * 14) * f, 17, now * 3.4 + n * 3, 0.8 * f); for (let n = 0; n < 6; n++) seg(28 + n * 24, 232 + (n % 2) * 5, 62 + n * 22, 224 + (n % 3) * 4, '110,72,50', 1, 6);
      // 鞍形的石磨盘：下面一块凹的长石，上面一块手推的磨石
      const x = 286, y = 206, d = Math.sin(now * 3) * 26; shape([[x - 82, y - 4], [x - 74, y - 12, x - 60, y - 5], [x - 20, y + 6, x + 24, y + 3], [x + 56, y, x + 70, y - 8], [x + 84, y - 10, x + 86, y], [x + 88, y + 24], [x + 70, y + 32, x + 30, y + 30], [x - 40, y + 34, x - 80, y + 28], [x - 88, y + 14, x - 82, y - 4]]); g.closePath(); fill('#565068'); ink(EDGE, 1, 1.6); for (let n = 0; n < 14; n++) { ell(x - 60 + n * 9.4, y + 14 + (RND[n] * 12), 1.4, 1); fill(`rgba(${EDGE},0.4)`); } glow(x, y + 6, 100, 0.5 * k, GOLD); const h = 4 + 20 * k; shape([[x - 54 * (0.4 + 0.6 * k), y + 2], [x - 24, y + 2 - h, x - 4, y + 1 - h * 0.9], [x + 26, y - h, x + 50 * (0.4 + 0.6 * k), y - 2], [x + 10, y + 9, x - 54 * (0.4 + 0.6 * k), y + 2]]); g.closePath(); if (k > 0.02) { fill('#e2b458'); ink('255,240,190', 1, 1.2); for (let n = 0; n < 60; n++) { const u = RND[n + 500] * 2 - 1; ell(x + u * 46 * (0.4 + 0.6 * k), y + 2 - RND[n + 540] * h * 0.8 * (1 - u * u), 1.1, 0.9); fill(n % 2 ? '#fff0c0' : '#a87428'); } }
      at(x + d, y - 6 - h * 0.6, d * 0.006, () => { shape([[-36, 4], [-40, -14, -20, -18], [0, -22, 20, -18], [40, -14, 36, 4], [0, 10, -36, 4]]); g.closePath(); fill('#77708c'); ink(EDGE, 1, 1.6); for (const e of [-20, -6, 10, 22]) seg(e, -12, e + 5, -5, EDGE, 0.4, 0.9); }); for (let n = 0; n < 16; n++) { const t = (now * 0.5 + n / 16) % 1, e = n % 2 ? 1 : -1; ell(x + e * (46 + t * 26), y + 4 + t * t * 40 - Math.sin(t * Math.PI) * 14, 1.3, 1.3); fill(`rgba(255,226,140,${k * (1 - t)})`); } moses(x + d + 4, y - 50, 1.8);
    },
    water({ s, now }) {
      // 摩西把金粉撒下去，水面浮起一层金；岸边的人各拿一只碗舀起来喝
      const k = ramp(s, 0.2, 5); sky(0.8); far(116, 0.7); sinai(320, 118, 150, 88, now, { cloud: 1, fire: 0.1 }); earth(118, '#33293a', SAND, 0.6); nile(150, 222, now); glow(200, 186, 200, 0.4 * k, GOLD); for (let n = 0; n < 420; n++) { const t = RND[n] * TAU, q = Math.sqrt(RND[n + 420]), sp = lerp(0.12, 1, k), x = 150 + Math.cos(t) * q * 250 * sp + now * 1.2 % 6, y = 186 + Math.sin(t) * q * 31 * sp, a = ramp(k * 1.3 - (n / 420) * 0.9, 0, 0.2); if (a > 0) { ell(x, y + Math.sin(now * 1.4 + n) * 0.8, 1.7 + RND[n + 900] * 1.1, 0.9); fill(`rgba(${n % 3 ? '250,208,112' : '255,242,196'},${a * (0.7 + 0.3 * Math.sin(now * 3 + n))})`); } } for (let n = 0; n < 90; n++) { const t = (now * 0.42 + RND[n + 200]) % 1, a = Math.sin(Math.PI * Math.min(1, t * 1.05)); ell(120 + 14 + t * (20 + RND[n + 240] * 70), 122 + t * t * 58 + (RND[n + 280] - 0.5) * 10 * t, 1.5, 1.5); fill(`rgba(255,222,130,${a * (1 - ramp(s, 5.6, 6.8))})`); } earth(222, '#3a2f3a', SAND, 0.8); moses(116, 130, 1.9); [[-120, 244], [-50, 252], [18, 242], [86, 254], [160, 244], [232, 254], [304, 243], [376, 252], [450, 244], [530, 252]].forEach(([x, y], n) => { const u = ramp(s, 2.6 + (n % 4) * 0.5, 4.4 + (n % 4) * 0.5), bx = x + 20, by = lerp(214, y + 2, u); bowl(bx, by, 0.3, 0); ell(bx, by, 12.4, 3.2); fill(u > 0.1 ? '#e0b458' : '#28508a'); ink('255,240,190', 0.9, 0.9); light(x, y, 6.6, LAMP, 1); }); people(262, 276, 20, 0.7, 4);
    },
    ask({ s, now }) {
      // 摩西对着亚伦，中间是碎了的石版；亚伦往后退，把话推到后面的百姓身上
      const k = ramp(s, 1.4, 5.4), b = ramp(s, 3.4, 5.4); sky(0.7); K.dawn(0.15); land(140, '#33283a'); sinai(40, 140, 170, 94, now, { cloud: 1, fire: 0.12 }); for (const [x, y] of [[250, 166], [330, 162], [410, 168], [500, 163], [590, 168]]) longTent(x, y, 0.62, 0.35); for (let n = 0; n < 46; n++) light(216 + RND[n + 40] * 330, 176 + RND[n + 80] * 24, 3.8, LAMP, 0.85); shards(176, 244, 0.72, 1, -1, 200); shards(210, 250, 0.72, 1, 1, 260); moses(104, 200, 2.9); one(lerp(188, 318, k), lerp(208, 204, k), AARON, lerp(13, 8.5, k), 1, now); words(122, 194, lerp(180, 300, k), 206, now, GOLD, 1 - b * 0.8, 16, 20); words(316, 200, 400, 184, now, AARON, b, 16, 22);
    },
    excuse({ s, now }) {
      // 照亚伦的说法：金环扔进火里，牛犊自己就从火里出来了——只是烟里的一个影子；他脚边还放着那件雕刻的工具
      const k = ramp(s, 2.6, 6.4); sky(0.8); land(150, '#2a2130'); glow(222, 190, 190, 0.55); for (let n = 0; n < 9; n++) tongue(158 + n * 16, 236, 60 + (n % 3) * 20, 20, now * 3 + n * 2, 1); for (let n = 0; n < 6; n++) seg(150 + n * 24, 242 + (n % 2) * 5, 184 + n * 22, 236 + (n % 3) * 4, '110,72,50', 1, 6); for (let n = 0; n < 14; n++) { const t0 = 0.2 + n * 0.24, a = cl((s - t0) / 1.1); if (a >= 1 || a <= 0) continue; hoop(lerp(86, 180 + n * 6, a), lerp(196, 214, a) - Math.sin(Math.PI * a) * 56, 6.4, n + a * 4); }
      for (let n = 0; n < 16; n++) { const t = (now * 0.07 + n / 16) % 1, r = 14 + t * 26; ell(222 + Math.sin(t * 5 + n) * 20, 170 - t * 170, r * 1.2, r * 0.8); fill(`rgba(150,140,164,${0.2 * k * Math.sin(Math.PI * t)})`); } if (k > 0) { const y = lerp(226, 146, k) + Math.sin(now) * 2; g.save(); g.globalAlpha = 0.62 * k; calf(222, y, 1.06, { heat: 0.2 }); g.restore(); } for (let n = 0; n < 6; n++) tongue(178 + n * 18, 240, 34 + (n % 2) * 14, 16, now * 3.5 + n * 3, 0.85); one(72, 206, AARON, 12, 1, now); glow(76, 252, 44, 0.6 * ramp(s, 5, 7), GOLD); graver(76, 252, 1.25, -0.14);
    },
    gate({ s, now }) {
      // 营地的门口：两根方木桩，两边是石头和荆条围栏。摩西站在缺口里，利未人一个个从营里走到他跟前
      const k = ramp(s, 0.4, 6.2); sky(0.8); K.dawn(0.2); land(126, '#33293a'); for (const [x, y] of [[-150, 154], [-70, 150], [20, 154], [110, 148], [290, 148], [380, 154], [470, 150], [560, 154]]) longTent(x, y, 0.66, 0.5); for (let n = 0; n < 60; n++) light(-160 + RND[n + 40] * 720, 164 + RND[n + 90] * 22, 3.6, LAMP, 0.75); for (const e of [-1, 1]) { for (let n = 0; n < 26; n++) { const x = 200 + e * (62 + n * 15), h = 20 + RND[n + 120] * 9; rock(x, 212, 22 + RND[n] * 8, h * 0.8, n % 2 ? '#4c4860' : '#443f58'); for (let m = -2; m <= 2; m++) seg(x + m * 3, 198, x + m * 5 + (RND[n * 5 + m + 6] - 0.5) * 8, 184 - RND[n + m + 40] * 8, '172,150,112', 0.8, 1); } const X = 200 + e * 58, T = e < 0 ? 152 : 160; for (const v of [176, 196]) { seg(X, v, X + e * 46, v + 3, '60,38,28', 1, 6); seg(X, v, X + e * 46, v + 3, WOOD, 1, 3.6); } quad([[X - 7, 219], [X - 6, T + 2], [X + 5, T], [X + 7, 219]], '#6a4630', WOOD, 1, 1.5); seg(X - 1, T + 6, X, 212, WOOD, 0.45, 1); for (const v of [173, 177, 193, 197]) seg(X - 7, v, X + 7, v + 2, STRAW, 1, 1.4); } for (let n = 0; n < 34; n++) { const a = ramp(k * 1.6 - (n / 34) * 0.62, 0, 1), x0 = 40 + RND[n + 200] * 320, y0 = 168 + RND[n + 240] * 14, t = RND[n + 280] * Math.PI * 2, x1 = 200 + Math.cos(t) * (44 + RND[n + 320] * 76), y1 = 254 + Math.sin(t) * 14, m = cl(a * 2), e = cl(a * 2 - 1); light(e > 0 ? lerp(200 + (RND[n] - 0.5) * 30, x1, e) : lerp(x0, 200 + (RND[n] - 0.5) * 30, m), e > 0 ? lerp(204, y1, e) : lerp(y0, 204, m), lerp(3.8, 5, a), LAMP, 1); } glow(200, 224, 70, 0.4, GOLD); moses(196, 226, 2.4);
    },
    lamps({ s, now }) {
      // 夜里的营地：帐篷门口的灯一盏接一盏灭了；最后只看见几把刀放在地上
      const T = [[-150, 160], [-60, 156], [30, 160], [118, 155], [206, 159], [296, 155], [386, 160], [476, 156], [566, 160], [-106, 208], [2, 212], [104, 206], [206, 212], [308, 206], [410, 212], [512, 207], [620, 211]], ORDER = [3, 12, 5, 10, 1, 13, 6, 11, 14, 8, 9]; sky(0.9); far(130, 0.5); earth(132, '#1d1b30', SAND, 0.4); T.forEach(([x, y], n) => { const o = ORDER.indexOf(n), a = o < 0 ? 1 : 1 - ramp(s, 0.7 + o * 0.5, 1.15 + o * 0.5), z = y > 190 ? 1.05 : 0.8; longTent(x, y, z, 0.08 + 0.75 * a); if (a > 0.03) lamp(x + 6, y + 9, z * 0.72, now + n, a); else { const t = cl((s - 1.15 - o * 0.5) / 2); at(x + 6, y + 9, 0, () => { g.scale(z * 0.72, z * 0.72); shape([[-13, -4], [-9, 6, 0, 6], [9, 6, 13, -4]]); g.closePath(); fill('#3a3040'); ink(PALE, 0.7, 1.1); }); if (t < 1) for (let m = 0; m < 4; m++) { ell(x + 10 + Math.sin(t * 5 + m) * 4, y - 2 - t * 30 - m * 4, 2 + t * 4, 2 + t * 3); fill(`rgba(170,166,190,${0.35 * (1 - t)})`); } } }); const k = ramp(s, 5.2, 7.2); [[-90, 256, 1.2], [-10, 262, 1.9], [66, 252, 1.4], [138, 262, 1.75], [214, 252, 1.5], [286, 262, 1.3], [352, 253, 1.8], [430, 260, 1.4], [510, 254, 1.7]].forEach(([x, y, r], n) => { const a = ramp(k * 1.6 - n * 0.06, 0, 0.6); if (a > 0) C.fade(a, () => dagger(x, y, 1.3, r - 1.57)); });
    },
    levi({ s, now }) {
      // 刀留在身后的地上，利未人往前走到山下站定；云里的光落在他们身上
      const k = ramp(s, 0.2, 5.8); sky(0.9); far(150, 0.6); sinai(200, 152, 250, 120, now, { cloud: 1, fire: 0.15 + 0.35 * k }); earth(152, '#2c2638', SAND, 0.6); glow(200, 190, 170, 0.5 * k, CORE); for (let n = 0; n < 30; n++) { const q = Math.sqrt(RND[n]), w = RND[n + 40] * TAU, x = 200 + Math.cos(w) * 112 * q, y = 190 + Math.sin(w) * 22 * q, t = ramp(k * 1.3 - RND[n + 80] * 0.3, 0, 1); light(200 + (x - 200) * lerp(1.6, 1, t), lerp(y + 62, y, t), lerp(5.2, 4.4, t), k > 0.7 + RND[n + 90] * 0.25 ? '255,236,200' : LAMP, 1); } moses(200, 160, 1.5); [[36, 258, 1.3], [96, 250, 1.8], [168, 260, 1.5], [236, 252, 1.7], [306, 260, 1.35], [366, 250, 1.8], [-40, 254, 1.5], [440, 256, 1.5], [520, 252, 1.7]].forEach(([x, y, r]) => dagger(x, y, 1.05, r - 1.57));
    },
    goup({ s, now }) {
      // 摩西离开低着头的百姓，一个人又往山上走
      const k = ramp(s, 1, 7), Q = trail(236, 196, 270, 156); sky(0.5); K.dawn(0.6 - 0.2 * k); far(194, 0.7); sinai(236, 196, 270, 156, now, { cloud: 0.8, fire: 0.45 }); earth(196, '#3a2f3a', SAND, 0.6); prints(Q, k * 0.8, GOLD, 1.3, 0.024); const j = ramp(s, 0, 1), [qx, qy] = Q(k * 0.8); people(222, 264, 74, 0.6, 3.8); moses(lerp(60, qx, ramp(k, 0, 0.12)), lerp(214, qy, ramp(k, 0, 0.12)) - 2, 1.75, j * 0.2 + 0.8);
    },
    book({ s, now }) {
      // 一卷摊开的皮卷，上面一行行记着；其中金色的那一行慢慢淡掉。底下的金光在求
      const k = ramp(s, 1.8, 6.6); sky(0.9); glow(200, 110, 240, 0.5, CORE); cloud(200, 44, 330, 40, now, 0.35, 0.9, 40, 90); quad([[70, 54], [330, 54], [334, 176], [66, 176]], '#8f7652', '255,232,186', 1, 1.6); for (let n = 0; n < 7; n++) { const y = 68 + n * 15.4, mine = n === 3; for (let x = 92; x < 306; ) { const m = Math.round(x * 3 + n * 71) % 1400, w = 3 + RND[m] * 5; if (RND[(m + 9) % 1400] > 0.14) { const q = RND[(m + 77) % 1400]; if (q < 0.4) path([[x, y], [x + w * 0.5, y + 6], [x + w, y + 1]]); else if (q < 0.7) path([[x, y + 5], [x + w, y + 5], [x + w * 0.4, y - 1]]); else path([[x + w * 0.4, y - 1], [x + w * 0.4, y + 6]]); if (mine) { const a = 1 - ramp(k * 1.4 - (x - 92) / 214 * 0.8, 0, 0.5) * 0.9; ink('70,40,16', 0.7 * a, 4.4); ink('255,222,120', a, 2.6); } else ink('52,34,28', 0.95, 1.5); } x += w + 3.4; } if (mine) glow(200, y + 3, 120, 0.3 * (1 - k), GOLD); }
      shape([[58, 50], [66, 44, 76, 52], [78, 116, 74, 180], [64, 186, 56, 178], [60, 116, 58, 50]]); g.closePath(); fill('#7a6242'); ink('255,232,186', 1, 1.4); for (const e of [63, 69]) { shape([[e, 52], [e + 2, 116, e - 1, 178]]); ink('58,40,30', 0.5, 0.9); } shape([[330, 54], [342, 60, 338, 76], [346, 116, 340, 150], [346, 168, 334, 176], [328, 116, 330, 54]]); g.closePath(); fill('#7a6242'); ink('255,232,186', 1, 1.3); far(222, 0.5); earth(224, '#2c2430', SAND, 0.6); moses(200, 236, 2.3); words(200, 226, 200, 140, now, GOLD, 0.9, 12, 34);
    },
    angel({ s, now }) {
      // 一团光走在最前面，摩西跟着，百姓一长队在后面，离开了山
      const k = ramp(s, 0, 7); sky(1); far(156, 0.8); sinai(-10 - 40 * k, 160, 170, 118, now, { cloud: 1, fire: 0.3 }); earth(160, '#26223a', SAND, 0.6); for (let n = 0; n < 16; n++) C.shrub(L + n * 80 - k * 50 + RND[n] * 30, 180 + RND[n + 30] * 78, 0.9); const ax = lerp(196, 322, k), ay = 178; glow(ax, ay, 150, 0.75, CORE); glow(ax, ay, 46, 1, '255,250,232'); for (let n = 0; n < 18; n++) { const t = (now * 0.2 + n / 18) % 1; ell(ax - 10 - t * 70, ay + (RND[n] - 0.5) * 34 + t * 18, 1.8, 1.8); fill(`rgba(${CORE},${Math.sin(Math.PI * t)})`); } const mx = lerp(104, 226, k); for (let n = 0; n < 84; n++) { const d = 22 + n * 5.4 + RND[n + 60] * 8; light(mx - d, 214 + (RND[n + 100] - 0.5) * 34 - Math.abs(Math.sin(now * 3 + n)) * 1.4, 4, LAMP, 1); } moses(mx, 208, 1.9);
    },
    plague({ s, now }) {
      // 营地上落下一层灰暗，灯和人一点点弱下去；前面是空了的石座，座边还剩一点金粉
      const k = ramp(s, 0.4, 5.6); sky(0.9 - 0.4 * k); far(140, 0.5); sinai(300, 142, 170, 92, now, { cloud: 1 }); earth(142, '#221f32', SAND, 0.45); for (const [x, y] of [[-150, 172], [-60, 168], [30, 174], [124, 168], [216, 173], [306, 168], [398, 174], [490, 169], [580, 174]]) longTent(x, y, 0.8, 0.7 - 0.6 * k); for (let n = 0; n < 66; n++) { const x = -170 + RND[n + 20] * 740, y = 186 + RND[n + 100] * 76; if (Math.abs(x - 204) < 84 && y > 204) continue; const sick = n % 3 !== 0, a = sick ? 1 - ramp(k * 1.5 - RND[n + 180] * 0.5, 0, 1) : 1 - 0.4 * k; if (a > 0.12) light(x, y, 4.2, LAMP, a); else gone(x, y, 4); } for (let n = 0; n < 13; n++) { const x = L + n * 100 + Math.sin(now * 0.2 + n) * 12, y = lerp(20, 178 + (n % 3) * 16, k); C.haze(x, y, 130, 46, 1.5 * k, '40,34,54'); C.haze(x + 40, y + 30, 90, 26, 0.6 * k, '132,120,146'); } plinth(204, 244, 1.05); for (let n = 0; n < 40; n++) { ell(204 + (RND[n + 400] - 0.5) * 150, 268 + (RND[n + 440] - 0.5) * 12, 1.4, 0.9); fill('rgba(250,212,120,0.85)'); }
    },
  };
  function dark(x, y, k) { at(x, y, 0, () => { g.scale(k, k); shape([[-46, -60], [-40, -67, -26, -66], [-8, -63, 8, -66], [20, -70, 26, -80], [28, -90, 34, -100], [38, -92, 48, -98], [50, -89, 55, -80], [60, -74, 63, -69], [65, -62, 58, -60], [50, -59, 45, -63], [43, -54, 38, -48], [36, -38, 31, -33], [30, -18, 31, -4], [33, 0], [4, 0], [4, -16, 2, -29], [-12, -30, -14, 0], [-40, 0], [-40, -10, -42, -18], [-46, -28, -46, -40], [-49, -50, -46, -60]]); g.closePath(); fill('#20161c'); ink(SAND, 0.7, 1.1); }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
