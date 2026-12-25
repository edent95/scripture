// 《申命记》第 12 章故事版的画面：毁掉旧的坛，只到上帝选的那一个地方献祭；平常吃肉、血倒在地上；不要打听别族怎样拜神。
//
// ── 第 12–22 章（律例）公用 ──  从本文件引入 { lawland }；const W = lawland(K);
//   W.M = moab(K)（摩西、百姓、摩押平原，第 1 章），W.J = joshuaProps（房子、城、石坛、车马……），W.O = offering(K)（坛、祭物、牲畜，利未记第 1 章），W.S = caseProps(K)（驴牛、外衣、石头，出埃及记第 21 章），W.F = fieldProps(K)（麦子、葡萄、橄榄、犁，出埃及记第 23 章）
//   W.field(now, { gy, k, c, hill })     白天的田野：天、矮山、青绿的地；gy 地从哪里起
//   W.holy(x, top, w, gy, now, { k, a, fire })  上帝选的那个地方：一座山，顶上会幕和石坛，一道光从上面落下来（全书没说在哪里，只画这一座没有名字的山）；返回山顶坐标
//   W.deer(x, y, k, t, { kind, dir })    'deer' 鹿、'gazelle' 羚羊、'ibex' 野山羊；W.bend(P) 经过几个点的弯路；W.kin(x, y, now, k) 一家七口散开站
//   W.hands(list, now) 几点光 [x, y, 半径, 颜色]；W.patch(x, y, w, h, c) 一块田；W.mesa 平顶的山；W.roast(x, y, k) 一盘切好的肉；W.sheet(x, y, w, h, { done }) 摊开的皮卷；W.knife(x, y, k, rot) 青铜刀；W.silver(x, y, n, k, au) 银子，au = 1 是金子；W.jarPour 歪着往外倒的罐子；W.cairn(x, y, k, n) 一堆石头；W.level(x, y, w) 长老坐的石凳
// 光色照第 1 章：摩西 金加杖，百姓 蓝白，长老与审判官 大一点的蓝白，外族 暗红；利未人与祭司 米白 PRIEST。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, MUD, SAND, STRAW, TRIBE, WOOD, moab } from './legacy/deuteronomy-1.js';
import { PRIEST } from './legacy/joshua-1.js';
import { offering } from './leviticus-1.js';
import { caseProps } from './exodus-21.js';
import { fieldProps } from './exodus-23.js';

export { FOE, MUD, PRIEST, SAND, STRAW, TRIBE, WOOD };
export const LEAF = '150,206,160', BLOOD = '150,58,74';
const RND = (() => { const r = seeded(1213); return Array.from({ length: 1200 }, () => r()); })();

export function lawland(K) {
  const { at, ell, fill, g, ink, light, path, seg } = K, M = moab(K), J = M.J, O = offering(K), S = caseProps(K), F = fieldProps(K), { fade, glow, one, quad, shape } = M;
  const bend = (P) => (t) => { const m = cl(t) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(m)), f = m - i, c = (k) => { const [a, b, d, e] = [P[Math.max(0, i - 1)][k], P[i][k], P[i + 1][k], P[Math.min(P.length - 1, i + 2)][k]]; return 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); }; return [c(0), c(1)]; };
  const field = (now, { gy = 150, k = 0.45, c = '#2b4438', hill = 1, seed = 3, n = 60 } = {}) => { J.day(k); if (hill) J.ridge(gy, 44, { c: '#2a3c4c', seed }); J.ground(gy, c); J.tufts(gy + 8, 100, now, n, LEAF); };
  const beam = (x, y, now, a = 1, w = 34) => { if (a <= 0.01) return; for (let m = 0; m < 5; m++) glow(x, y - m * 44, w * (2.3 - m * 0.1), 0.3 * a * (1 - m * 0.13), GOLD); for (let n = 0; n < 26; n++) { const t = (now * 0.1 + RND[n]) % 1; ell(x + (RND[n + 40] - 0.5) * w * 2.4, lerp(-60, y, t), 1.6, 1.6); fill(`rgba(255,232,170,${a * Math.sin(Math.PI * t)})`); } };
  /** 平顶的山：顶上有一块平地，两边慢慢斜下来 */
  const mesa = (x, top, w, gy, flat, c = '#2c5040') => { const h = gy - top, f = (u) => { const d = Math.abs(u) * w; return d < flat ? top + Math.sin(u * 40 + x) * 0.6 : gy - h * (0.5 + 0.5 * Math.cos(Math.PI * cl((d - flat) / (w - flat)))); }, P = []; for (let u = -1; u <= 1.0001; u += 1 / 48) P.push([x + u * w, f(u)]); path([...P, [x + w, gy + 2], [x - w, gy + 2]]); g.closePath(); fill(c); path(P); ink(LEAF, 0.85, 1.3); for (let n = 1; n < 5; n++) { const y = top + (h * n) / 5; for (let m = 0; m < 26; m++) { const X = x - w + (m + RND[m + n * 30] * 0.5) * (w * 2 / 26), u = (X - x) / w, e = 5 + RND[m + n * 30 + 300] * 7; if (f(u) < y - 3 && f((X + e - x) / w) < y - 3) seg(X, y + 1.5, X + e, y + 1.5, '236,214,170', 0.3 + RND[m + n * 9] * 0.3, 1.5); } } };
  const holy = (x, top, w, gy, now, { k = 0.34, a = 1, fire = 1, c = '#2c5040', shine = 1 } = {}) => { mesa(x, top, w, gy, Math.min(w * 0.8, 172 * k), c); if (a > 0.01) { glow(x, top - 8, 90 * k / 0.34, 0.55 * a * shine, GOLD); fade(a, () => { J.tabernacle(x + 32 * k, top + 6 * k, k, now, { fence: 0, glow: 0.8 }); J.stoneAltar(x + 128 * k, top + 9 * k, k * 0.7, now, { fire }); }); for (let n = 0; n < 22; n++) { const t = (now * 0.1 + RND[n]) % 1; ell(x + (RND[n + 40] - 0.5) * 150 * k * 1.6, lerp(top - 130, top - 6, t), 1.5, 1.5); fill(`rgba(255,232,170,${a * shine * Math.sin(Math.PI * t)})`); } } return [x, top]; };
  const deer = (x, y, k, t = 0, { kind = 'deer', dir = 1, c } = {}) => at(x, y, 0, () => { g.scale(k * dir, k); const q = '250,226,190', col = c ?? { deer: '#8a5f42', gazelle: '#a87e54', ibex: '#6f5a50' }[kind]; for (const [u, p] of [[-15, 0], [-10, 2], [9, 1], [14, 3]]) { const w = Math.sin(t + p) * 4; path([[u, -26], [u + w * 0.4 - 1, -13], [u + w, 0]]); ink(q, 1, 2.2); } shape([[-20, -36], [-4, -41, 12, -37], [22, -31, 16, -24], [0, -20, -16, -23], [-24, -28, -20, -36]]); g.closePath(); fill(col); ink(q, 1, 1.3); shape([[8, -36], [16, -46, 19, -57], [26, -62, 37, -54], [36, -50, 28, -50], [25, -40, 17, -29]]); g.closePath(); fill(col); ink(q, 1, 1.3); shape([[-20, -36], [-26, -36, -25, -30]]); ink(q, 1, 2.4); shape([[21, -58], [14, -62, 11, -58]]); ink(q, 1, 2.2); ell(28, -55.5, 1.2, 1.2); fill('#1a1420');
    if (kind === 'deer') for (const e of [0, 5]) { shape([[21 + e, -59], [14 + e * 1.4, -72, 20 + e * 1.8, -86]]); ink('236,206,160', 1, 2); for (const [a, b, p, r] of [[18 + e, -68, 27 + e * 1.4, -74], [17 + e * 1.4, -76, 9 + e * 1.4, -82]]) seg(a, b, p, r, '236,206,160', 1, 1.6); } else if (kind === 'gazelle') for (const e of [0, 4.5]) { shape([[21 + e, -59], [12 + e, -68, 17 + e, -76], [20 + e, -80, 18 + e, -84]]); ink('214,190,160', 1, 2.4); } else for (const e of [0, 4]) { shape([[21 + e, -58], [18 + e, -84, -2 + e, -80], [-8 + e, -78, -10 + e, -70]]); ink('90,68,48', 1, 4); shape([[21 + e, -58], [18 + e, -84, -2 + e, -80], [-8 + e, -78, -10 + e, -70]]); ink('236,206,160', 1, 2.2); } if (kind === 'gazelle') { shape([[-17, -27], [0, -24, 15, -29]]); ink('72,44,34', 1, 2.2); } });
  const hands = (list, now) => { for (const [x, y, r = 5, c = LAMP, a = 1] of list) one(x, y, c, r, a, now); };
  const kin = (x, y, now, k = 1, a = 1) => hands([[x - 30 * k, y - 3, 5.6 * k, LAMP, a], [x - 12 * k, y + 6, 5.2 * k, LAMP, a], [x + 6 * k, y - 6, 3.6 * k, LAMP, a], [x + 21 * k, y + 5, 4 * k, LAMP, a], [x + 36 * k, y - 2, 4.8 * k, LAMP, a], [x - 46 * k, y + 8, 3.4 * k, LAMP, a], [x + 50 * k, y + 8, 4.8 * k, LAMP, a]], now);
  const patch = (x, y, w, h, c = '#5c6a34', rows = 5, a = 1) => fade(a, () => { quad([[x - w / 2, y], [x + w / 2, y], [x + w * 0.4, y - h], [x - w * 0.4, y - h]], c, STRAW, 0.7, 1); for (let n = 0; n <= rows; n++) { const u = -0.46 + (n / rows) * 0.92; seg(x + u * w, y - 1, x + u * w * 0.8, y - h + 1, STRAW, 0.34, 1); } });
  /** 倒下来的一股：上宽下窄，边上微微抖 */
  const flow = (x0, y0, x1, y1, c, now, w = 5) => { const A = [], B = []; for (let m = 0; m <= 10; m++) { const t = m / 10, x = lerp(x0, x1, 1 - (1 - t) ** 2.4), y = lerp(y0, y1, t), h = w * (1 - t * 0.45) * 0.5 + Math.sin(m * 1.7 - now * 6) * 0.5; A.push([x - h, y]); B.push([x + h, y]); } path([...A, ...B.reverse()]); g.closePath(); fill(`rgb(${c})`); };
  /** 一浅盘切好的熟肉，盘口中间在 (x, y)，约 60 宽 */
  const roast = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); shape([[-31, 0], [-26, 13, 0, 13], [26, 13, 31, 0]]); g.closePath(); fill('#6a4636'); ink('250,218,160', 1, 1.3); ell(0, 0, 31, 7.5); fill('#4a3028'); ink('250,218,160', 1, 1.3); for (const [u, v, a, b, q] of [[-15, -3, 10, 6, 0.2], [14, -3, 11, 6, -0.2], [0, -6, 11, 7, 0.1], [-5, 1, 9, 5, 0], [9, 2, 8, 4.6, 0.1]]) { path([[u - a, v + b * 0.5], [u - a * 0.8, v - b * 0.7], [u + a * 0.3, v - b], [u + a, v - b * 0.3], [u + a * 0.7, v + b * 0.7]]); g.closePath(); fill('#94603f'); ink('240,190,140', 1, 1); void q; seg(u - a * 0.4, v - b * 0.3, u + a * 0.4, v - b * 0.4, '240,190,140', 0.5, 0.9); } });
  /** 一个歪着的罐子，口朝右，往外倒。q 倒了几成 */
  const jarPour = (x, y, h, tilt, now, c, q, y1) => { at(x, y, tilt, () => O.pot(0, h * 0.5, h)); if (q > 0.01) { const X = x + Math.sin(tilt) * h * 0.55, Y = y - Math.cos(tilt) * h * 0.5; flow(X, Y, X + 16, lerp(Y, y1, Math.min(1, q * 9)), c, now); return [X + 16, y1]; } return [x, y]; };
  /** 摊开的一张皮卷：两头自己卷起来，没有木轴。中间在 (x, y)；done 写了几成 */
  const sheet = (x, y, w, h, { done = 1, cols = 3, rows = 7 } = {}) => { const D = () => { shape([[x - w / 2, y - h / 2 + 2], [x - w * 0.2, y - h / 2 - 2, x, y - h / 2 + 1], [x + w * 0.3, y - h / 2 + 3, x + w / 2, y - h / 2], [x + w / 2 + 1, y, x + w / 2, y + h / 2 + 1], [x + w * 0.1, y + h / 2 - 2, x - w * 0.1, y + h / 2 + 1], [x - w * 0.3, y + h / 2 + 3, x - w / 2, y + h / 2], [x - w / 2 - 1, y, x - w / 2, y - h / 2 + 2]]); g.closePath(); }; D(); fill('#bfa06c'); ink('255,236,190', 1, 1.3); const cw = (w - 22) / cols, n = rows * cols; for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) { const a = cl(done * n - (c * rows + r)); if (a <= 0) continue; const X = x + w / 2 - 11 - c * cw, Y = y - h / 2 + 11 + r * ((h - 18) / (rows - 1 || 1)), len = (cw - 9) * (0.78 + 0.22 * RND[c * 9 + r]) * a; let u = 0, m = 0; while (u < len) { const l = Math.min(len - u, 4 + RND[c * 31 + r * 7 + m] * 6); seg(X - u, Y + RND[m + r * 5] * 1.2, X - u - l, Y + RND[m + r * 5 + 1] * 1.2, '66,42,28', 0.95, 1.5); u += l + 3; m++; } } for (const e of [-1, 1]) { const X = x + e * (w / 2); shape([[X, y - h / 2 - 1], [X + e * 9, y - h / 2 - 3, X + e * 8, y - h / 2 + 3], [X + e * 8, y + h / 2 + 3], [X + e * 3, y + h / 2 + 5, X, y + h / 2]]); g.closePath(); fill('#8e7146'); ink('255,236,190', 1, 1.2); } };
  /** 一把青铜刀：弯背、木柄，没有护手。柄尾在 (x, y)，刀尖朝上；rot 转多少 */
  const knife = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-3.4, 0], [-4.6, -8, -3, -17], [3, -17], [4.4, -8, 3.2, 0]]); g.closePath(); fill('#6a4428'); ink(WOOD, 1, 1.1); for (const v of [-5, -11]) { ell(0, v, 1, 1); fill('#e8c890'); } shape([[-3.2, -17], [-6, -34, 5, -56], [8, -38, 3.4, -17]]); g.closePath(); fill('#c08a4a'); ink('255,226,170', 1, 1.2); });
  /** 一小堆银子：切开的银条、银块。底边在 (x, y)，n 块 */
  const silver = (x, y, n = 8, k = 1, au = 0) => at(x, y, 0, () => { g.scale(k, k); const w = 5 + n * 1.5; for (let i = 0; i < n; i++) { const u = RND[i + 700] * 2 - 1, h = (1 - Math.abs(u)) * n * 0.95, X = u * w, Y = -h * (1 - i / n) - 1, r = (RND[i + 740] - 0.5) * 1.1; at(X, Y, r, () => { if (i === 4 || i === 13) { g.beginPath(); g.ellipse(0, -3, 5.4, 4, 0, 0.5, TAU + 0.1); ink(au ? '104,66,30' : '70,78,104', 1, 3.6); g.beginPath(); g.ellipse(0, -3, 5.4, 4, 0, 0.5, TAU + 0.1); ink(au ? '248,206,110' : '218,226,246', 1, 2); } else { const l = i % 4 === 3 ? 7.5 : 4.2 + RND[i + 780] * 1.6, t = i % 4 === 3 ? 2.2 : 3.2; quad([[-l, 1], [-l + 0.8, -t * 1.5], [l - 0.4, -t * 1.7], [l + 0.6, 0.6]], (au ? ['#c08a34', '#dcae54', '#a47428'] : ['#8f99b6', '#b4bdd6', '#767f9e'])[i % 3], au ? '255,232,168' : '226,232,250', 0.85, 0.8); seg(-l + 1.6, -t, l - 1.4, -t * 1.15, '255,255,255', 0.6, 0.9); } }); } });
  const cairn = (x, y, k = 1, n = 12, a = 1) => fade(a, () => { let m = 0; for (const [row, w] of [[0, 5], [1, 4], [2, 2], [3, 1]]) for (let i = 0; i < w && m < n; i++, m++) S.stone(x + ((i - (w - 1) / 2) * 17 + (RND[m + 60] - 0.5) * 7) * k, y - row * 11 * k - 5 * k + RND[m + 80] * 3 * k, (9 + RND[m + 100] * 3.4) * k, m); });
  const level = (x, y, w = 90, k = 1) => { quad([[x - w / 2, y], [x + w / 2, y], [x + w / 2 - 5, y - 15 * k], [x - w / 2 + 5, y - 15 * k]], '#565069', PALE, 0.9, 1.2); quad([[x - w / 2 + 5, y - 15 * k], [x + w / 2 - 5, y - 15 * k], [x + w / 2 - 13, y - 21 * k], [x - w / 2 + 13, y - 21 * k]], '#6b647e', PALE, 0.9, 1.1); for (const u of [-0.18, 0.2]) seg(x + u * w, y - 1, x + u * w + 2, y - 15 * k, PALE, 0.4, 1); };
  return { M, J, O, S, F, roast, knife, silver, sheet, beam, bend, cairn, deer, field, hands, flow, holy, jarPour, kin, level, mesa, patch, fade, glow, one, quad, shape };
}

export const BEATS = [
  { at: '从这里起，他一条一条讲律例', set: 'law', dur: 7, p: {} },
  { at: '第一条，说的是当地各族', set: 'high', dur: 7.5, p: {} },
  { at: '坛要拆，立着敬拜的石柱', set: 'smash', dur: 7.5, p: {} },
  { at: '上帝要从各支派当中选一个地方', set: 'choose', dur: 7.5, p: {} },
  { at: '要献的都带到那里去', set: 'bring', dur: 8, p: {} },
  { at: '一家人就在那里，在上帝面前吃', set: 'eat', dur: 7, p: {} },
  { at: '不要再像今天这样', set: 'each', dur: 7.5, p: {} },
  { at: '四围的仇敌不再来侵扰', set: 'rest', dur: 7.5, p: {} },
  { at: '一起欢乐的，有你们', set: 'levite', dur: 7.5, p: {} },
  { at: '不可看到哪里就在哪里献燔祭', set: 'pass', dur: 8, p: {} },
  { at: '平常想吃肉，在自己城里宰', set: 'meat', dur: 7, p: {} },
  { at: '只是不可吃血', set: 'pour', dur: 7, p: {} },
  { at: '粮食、新酒和油的十分之一', set: 'tenth', dur: 7.5, p: {} },
  { at: '以后疆界扩大了', set: 'far', dur: 7.5, p: {} },
  { at: '血还是不可吃', set: 'life', dur: 7, p: {} },
  { at: '还是要带着上路', set: 'altar', dur: 8, p: {} },
  { at: '不要去打听', set: 'snare', dur: 7.5, p: {} },
  { at: '因为上帝憎恶的事', set: 'burn', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K, W = lawland(K), { M, J, O, S, F, bend, deer, fade, field, glow, hands, flow, holy, jarPour, kin, one, patch, quad, shape } = W;
  const PLOTS = [[60, 196, 70, 24], [150, 190, 62, 20], [250, 192, 64, 21], [342, 197, 70, 24], [-60, 200, 80, 26], [470, 200, 80, 26]];
  return {
    law({ s, now }) {
      // 摩西讲话，话飞过河，落到对岸的地上，一处处亮成人家的灯
      const k = ramp(s, 0.4, 6); M.plains(now, { k: 0.3, tents: 0 }); for (let n = 0; n < 34; n++) { const a = ramp(k * 34, n, n + 3), x = -60 + RND[n] * 520, y = 126 + RND[n + 40] * 12; if (a > 0) { glow(x, y, 12, 0.6 * a, GOLD); ell(x, y, 1.8, 1.8); fill(`rgba(255,226,150,${a})`); } } glow(200, 206, 80, 0.4, GOLD); M.moses(200, 206, 1.7); for (const x of [40, 130, 270, 360]) M.words(200, 200, x, 132, now + x, GOLD, 1, 12, 8); M.mass(200, 246, 380, 16, 110, { r: 3.8, now, seed: 12 });
    },
    high({ s, now }) {
      // 高山上、小山上、树底下，三座坛都冒着烟；火一处处熄掉，坛塌了
      const k = (a) => ramp(s, a, a + 2.2); field(now, { gy: 186, k: 0.25, hill: 0 }); J.knoll(92, 62, 190, 190, { c: '#263a48' }); J.knoll(262, 128, 130, 200, { c: '#2b4650' }); J.ground(198, '#2b4438'); J.tufts(204, 70, now, 60, LEAF); J.baal(92, 66, 0.52, now, { fire: 1 - k(1), fall: k(1.2) }); J.stele(58, 72, 0.6, 1); J.baal(262, 132, 0.52, now, { fire: 1 - k(2.4), fall: k(2.6) }); J.stele(300, 140, 0.6, 2); J.oak(336, 250, 1, now); J.baal(276, 254, 0.6, now, { fire: 1 - k(3.8), fall: k(4) });
      hands([[130, 82, 3.4, FOE, 1 - k(0.8)], [222, 146, 3.6, FOE, 1 - k(2.2)], [240, 250, 4.4, FOE, 1 - k(3.6)], [226, 256, 4, FOE, 1 - k(3.6)]], now);
    },
    smash({ s, now }) {
      // 近看：坛拆散了，石柱碎了，木柱倒下来烧着
      const a = ramp(s, 0.6, 2.8), b = ramp(s, 2.2, 4.2), c = ramp(s, 3.6, 5.4); J.day(0.2); J.ridge(150, 50, { seed: 2 }); J.ground(150, '#2e3440'); J.baal(76, 226, 1.1, now, { fire: 1 - a, fall: a }); F.pillar(168, 226, 42, 110, b, 1); at(262, 226, 0, () => J.asherah(0, 0, 1.05, { fall: c })); if (c > 0.5) for (const [x, y, z] of [[286, 224, 0.7], [318, 222, 0.9], [346, 226, 0.6]]) { J.fire(x, y, z * ramp(c, 0.5, 1) + 0.01, now + x, 1); } hands([[34, 244, 6], [130, 250, 6], [226, 246, 6]], now);
    },
    choose({ s, now }) {
      // 夜里的地上，十二个支派各自亮着灯；一道光落下来，落在其中一座山上，会幕立起来了
      const k = ramp(s, 0.6, 4), a = ramp(s, 3, 5.6); sky(1); J.ridge(140, 40, { seed: 5 }); M.earth(142, '#23303c', PALE, 0.4); const cs = Object.values(TRIBE), P = [[34, 176], [100, 160], [168, 226], [84, 228], [310, 232], [372, 200], [340, 160], [-40, 214], [-120, 182], [452, 178], [530, 222], [250, 252]]; P.forEach(([x, y], n) => M.hamlet(x, y, 0.42, cs[n], 1)); holy(212, 128, 96, 200, now, { a: 0.001, k: 0.36 }); glow(212, lerp(-60, 118, k), 100, 0.7, GOLD); one(212, lerp(-60, 112, k), GOLD, 7, 1 - a, now); holy(212, 128, 96, 200, now, { a, k: 0.36 });
    },
    bring({ s, now }) {
      // 一条路上山：牵着牛的、赶着羊的、驴驮着粮食的，都往那一处走
      const k = ramp(s, 0, 7.6); field(now, { gy: 150, k: 0.5 }); holy(262, 76, 170, 172, now, { k: 0.42 }); J.ground(170, '#2f4a3a'); J.tufts(178, 80, now, 50, LEAF); const P = bend([[-60, 252], [60, 246], [170, 226], [250, 196], [270, 160], [262, 120], [270, 92]]); M.prints(P, 1, SAND, 1, 0.02); const G = (t, f) => { const [x, y] = P(t), z = lerp(1, 0.4, cl(t)); f(x, y, z); }; G(k * 0.4 + 0.04, (x, y, z) => { S.beast('ox', x, y, 0.72 * z, now * 4); one(x + 48 * z, y - 12, LAMP, 5.6 * z, 1, now); }); G(k * 0.4 + 0.2, (x, y, z) => { for (const [u, v] of [[-14, 2], [8, -3], [24, 5]]) S.beast('sheep', x + u * z, y + v, 0.6 * z, now * 5 + u); one(x + 48 * z, y - 8, LAMP, 5.4 * z, 1, now); }); if (k > 0.2) G(k * 0.42 - 0.1, (x, y, z) => { J.breadDonkey(x, y, 0.78 * z, 1, now, 1); one(x + 46 * z, y - 10, LAMP, 5.6 * z, 1, now); }); M.queue((t) => P(lerp(0.62, 0.98, t)), 12, now, { r: 2.6, wide: 4, t0: 0, t1: lerp(0.4, 1, k) });
    },
    eat({ s, now }) {
      // 山脚下铺开席子，一家人围过来吃，山上的火亮着
      const q = ramp(s, 0.2, 3.6); field(now, { gy: 156, k: 0.35 }); holy(200, 62, 200, 176, now, { k: 0.6 }); J.ground(172, '#2f4a3a'); glow(200, 226, 150, 0.4, GOLD); O.supper(200, 226, 104, now, 'family', () => { W.roast(200, 222, 1); F.bread(140, 226, 14); F.bread(158, 236, 13, 1, 3); O.pot(262, 232, 26); O.loaf(238, 238, 10); M.pome(120, 232, 0.6); }, q);
    },
    each({ s, now }) {
      // 旷野的营地里，这里一座小坛，那里一座小坛，各烧各的，烟往四面散
      const k = ramp(s, 0.2, 6); M.wild(140, now, { k: 0.3, n: 10 }); for (const [x, y, z] of [[-20, 168, 0.5], [120, 164, 0.46], [300, 166, 0.5], [420, 170, 0.5]]) M.longTent(x, y, z, 0.6); [[64, 202, 0.46, 0], [186, 192, 0.42, 0.5], [318, 206, 0.48, 1], [118, 250, 0.58, 1.4], [252, 248, 0.56, 2], [-50, 236, 0.5, 0.8], [400, 246, 0.56, 1.8], [500, 210, 0.46, 1]].forEach(([x, y, z, d], n) => { const a = ramp(s, d, d + 1.2), X = lerp(200, x + (n % 2 ? 30 : -30) * z * 1.6, k), e = [-1, 1, 0.6, -0.7, 1.2, -1, 1, 0.5][n]; fade(a, () => J.stoneAltar(x, y, z, now + n, { fire: a, smoke: 0 })); for (let m = 0; m < 9; m++) { const t = (now * 0.12 + m / 9) % 1; ell(x + e * t * 74, y - 54 * z - t * 46, 3 + t * 9, 2.4 + t * 6); fill(`rgba(176,168,184,${0.34 * a * Math.sin(Math.PI * t)})`); } one(X, lerp(214, y + 4, k), LAMP, 5.2, 1, now); });
    },
    rest({ s, now }) {
      // 过了河：四围暗红的光往外退，村子里灯亮着，羊低头吃草
      const k = ramp(s, 0.4, 5.6); field(now, { gy: 148, k: lerp(0.12, 0.45, k) }); J.jordan(now, { x: 372, y0: 150, w0: 8, w1: 30 }); M.hamlet(170, 206, 1.5, GOLD, lerp(0.35, 1, k)); for (const [x, y, z] of [[60, 240, 0.7], [104, 254, 0.62], [262, 246, 0.7]]) S.beast('sheep', x, y, z, 0); F.olive(40, 200, 0.6, now); M.trellis(292, 214, 0.9, now); kin(168, 236, now, 0.9); for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU, d = 1 + RND[n] * 0.25, x = 178 + Math.cos(t) * lerp(168, 560, k) * d, y = 196 + Math.sin(t) * lerp(62, 210, k) * d; if (y < 152) continue; J.foe(x, y, 4, 1 - ramp(k, 0.75, 1)); }
    },
    levite({ s, now }) {
      // 家家都有一块田，只有一点米白的光没有；大家给他让出位子，他走过来坐下
      const k = ramp(s, 1.2, 5); field(now, { gy: 156, k: 0.4 }); PLOTS.forEach(([x, y, w, h], n) => { patch(x, y, w, h, n % 2 ? '#6a6a34' : '#4c6638'); if (n !== 4 && n !== 5) M.wheat(x, y - 8, w * 0.6, now, 0.5); }); O.mat(200, 236, 92, 24); W.roast(196, 234, 0.8); F.bread(150, 236, 13); F.bread(240, 238, 13, 1, 4); for (const [x, y, r] of [[96, 226, 5.6], [112, 248, 4], [150, 258, 5], [200, 262, 3.6], [252, 258, 5], [292, 248, 4.6], [304, 226, 5.4]]) one(x, y, LAMP, r, 1, now); const X = lerp(388, 224, k), Y = lerp(250, 212, k) - Math.sin(k * Math.PI) * 6; glow(X, Y, 34, 0.5, PRIEST); one(X, Y, PRIEST, 6.4, 1, now); one(172, 212, LAMP, 5, 1, now);
    },
    pass({ s, now }) {
      // 牵着羊的人路过一座好看的小山，又路过一棵大树，都没有停，一直走到有光的那座山
      const k = ramp(s, 0, 7.4), P = bend([[-10, 232], [60, 226], [130, 234], [210, 226], [280, 214], [330, 186], [336, 132]]); field(now, { gy: 160, k: 0.4 }); J.knoll(74, 118, 84, 196, { c: '#2b4650' }); J.stele(74, 122, 0.6, 3); holy(330, 82, 104, 196, now, { k: 0.4 }); J.ground(192, '#2f4a3a'); J.tufts(196, 60, now, 40, LEAF); J.oak(190, 206, 1.15, now); M.prints(P, k, GOLD, 1.1, 0.03); const [x, y] = P(k), z = lerp(1, 0.45, ramp(k, 0.6, 1)); S.beast('sheep', x - 26 * z, y + 4, 0.7 * z, now * 5); one(x, y - 6, LAMP, 6.6 * z, 1, now);
    },
    meat({ s, now }) {
      // 自己家门口，锅架在火上，一家人围过来；坡上一只鹿、一只羚羊
      const k = ramp(s, 0.2, 3.4); field(now, { gy: 150, k: 0.42 }); J.knoll(352, 104, 170, 180, { c: '#2c5040' }); deer(lerp(368, 312, k), 116, 0.62, k < 1 ? now * 5 : 0, { dir: -1 }); deer(lerp(426, 358, k), 122, 0.56, k < 1 ? now * 5 + 1 : 0, { kind: 'gazelle', dir: -1 }); J.ground(176, '#33483a'); O.home(96, 198, 0.86); O.cauldron(210, 216, 0.72, now); for (const [x, y, r, d] of [[150, 238, 6, 0], [176, 254, 4, 0.3], [222, 262, 5, 0.5], [266, 248, 5.6, 0.2], [282, 226, 4.4, 0.8]]) { const a = ramp(s, d, d + 2.6); one(lerp(96, x, a), lerp(200, y, a), LAMP, r, 1, now); }
    },
    pour({ s, now }) {
      // 一个罐子慢慢歪过来，倒在院子的地上，渗进土里
      const t = ramp(s, 0, 1), q = ramp(s, 0.7, 5.6); field(now, { gy: 132, k: 0.3 }); J.ground(168, '#4a3a34', 0.9); for (let n = 0; n < 60; n++) { ell(L + RND[n + 200] * (R - L), 178 + RND[n + 260] * 84, 2 + RND[n] * 3, 1.4); fill('rgba(176,136,108,0.5)'); } O.home(330, 166, 0.6); if (q > 0.13) { const w = 42 * ramp(q, 0.12, 1); shape([[212 - w, 230], [204 - w * 0.6, 216, 226, 219], [250 + w * 0.7, 214, 236 + w, 230], [250 + w * 0.5, 246, 218, 242], [190 - w * 0.4, 246, 212 - w, 230]]); g.closePath(); fill(`rgba(${lerp(112, 78, q)},${lerp(46, 42, q)},${lerp(54, 44, q)},0.95)`); } W.level(148, 200, 96, 1); jarPour(150, 140, 84, lerp(0.1, 1.42, t), now, BLOOD, q, 224); one(98, 170, LAMP, 7, 1, now);
    },
    tenth({ s, now }) {
      // 十个罐子排在家门口，第十个亮起来，放上驴背，往那座山去
      const k = ramp(s, 0.4, 1.8), m = ramp(s, 2, 7.2); field(now, { gy: 150, k: 0.45 }); holy(330, 96, 120, 180, now, { k: 0.34 }); J.ground(176, '#33483a'); O.home(66, 204, 0.7); [[104, 228, 0], [130, 224, 1], [156, 229, 2], [118, 250, 1], [146, 252, 0], [174, 248, 2], [90, 252, 0], [64, 246, 1], [40, 250, 2]].forEach(([x, y, c]) => (c === 0 ? J.sack(x, y, 0.92) : c === 1 ? O.pot(x, y, 29) : J.jar(x, y, 32))); const X = lerp(204, 312, m), Y = lerp(252, 196, m), z = lerp(1, 0.6, m); if (m < 0.03) { glow(204, 236, 40, 0.8 * k, GOLD); O.pot(204, 252, 31); } else { J.donkey(X, Y, 0.86 * z, 1, now, 1); O.pot(X - 8 * z, Y - 30 * z, 30 * z); glow(X - 8 * z, Y - 44 * z, 34, 0.7, GOLD); one(X + 46 * z, Y - 8, LAMP, 5.6 * z, 1, now); } one(26, 226, LAMP, 5, 1, now); one(196 - 8 * m, 222, PRIEST, 5.4, 1, now);
    },
    far({ s, now }) {
      // 界石一堆堆往外挪，地变大了；那座有光的山离得很远，近处的人家自己生火
      const k = ramp(s, 0.3, 4.6), f = ramp(s, 4, 6.4); field(now, { gy: 128, k: 0.35, c: '#2a4238', n: 90 }); holy(214, lerp(76, 114, k), lerp(84, 28, k), 134, now, { k: lerp(0.3, 0.1, k) }); const P = bend([[120, 250], [190, 226], [120, 200], [210, 178], [180, 160], [214, 138]]); M.prints(P, 1, SAND, 0.7, 0.022); for (const [u, v] of [[-1, 0.9], [-0.92, 0.55], [-0.7, 0.24], [0.7, 0.24], [0.92, 0.55], [1, 0.9]]) M.marks(() => [200 + u * lerp(76, 196, k), lerp(150, 142 + v * 100, k) + v * 20 * (1 - k)], 1, 1, lerp(0.8, 1, v)); O.home(70, 226, 0.7); O.cauldron(152, 240, 0.44, now, { heat: 0.2 + f, steam: f }); hands([[118, 250, 5.4], [190, 250, 4.6], [176, 224, 4]], now); for (const [x, y] of [[300, 224], [336, 240]]) S.beast('sheep', x, y, 0.62, 0);
    },
    life({ s, now }) {
      // 桌布上是肉；暗红的光从盆里浮起来，没有落进锅，落回地里
      const k = ramp(s, 0.8, 5.4); J.day(0.25); J.ground(118, '#33483a'); J.tufts(124, 40, now, 60, LEAF); J.ground(178, '#4a3a34', 0.9); O.mat(118, 160, 74, 20); W.roast(116, 154, 1.35); for (let n = 0; n < 3; n++) { const y = 200 + n * 24; g.beginPath(); for (let x = L; x <= R; x += 12) g.lineTo(x, y + Math.sin(x * 0.03 + n * 2) * 5); ink('150,112,90', 0.4, 1); } for (let n = 0; n < 30; n++) { ell(L + RND[n + 300] * (R - L), 190 + RND[n + 340] * 70, 3 + RND[n] * 4, 2 + RND[n + 20] * 2); fill('rgba(126,96,86,0.7)'); } O.bowl(286, 160, 0.72, 0.01); for (let n = 0; n < 26; n++) { const d = RND[n + 400] * 0.4, t = cl((k * 1.4 - d)), x = 286 + (RND[n + 430] - 0.5) * 48, tx = 230 + (RND[n + 460] - 0.5) * 150, y0 = 156, y = t < 0.4 ? lerp(y0, 118 - RND[n] * 20, t / 0.4) : lerp(118 - RND[n] * 20, 200 + RND[n + 490] * 44, (t - 0.4) / 0.6); { const X = lerp(x, tx, t); shape([[X, y - 5], [X + 3.6, y + 1, X, y + 3.4], [X - 3.6, y + 1, X, y - 5]]); g.closePath(); fill(`rgba(${BLOOD},${1 - 0.35 * ramp(t, 0.7, 1)})`); ink('226,130,140', 0.8, 0.8); } } one(60, 186, LAMP, 6, 1, now);
    },
    altar({ s, now }) {
      // 坛上：血泼在坛边，整块的上去烧；另一堆只拿一部分，肉留下来大家吃
      O.wild(116, 0.3, 5); const V = O.pyre(126, 214, 21, now, { fire: 0.8 * ramp(s, 2, 3.4), smoke: 130 * ramp(s, 2.6, 6), logs: 1, load: 'whole', q: ramp(s, 0.2, 2), sides: 4 * ramp(s, 1.4, 4) }); void V; const q = ramp(s, 3, 6); O.supper(306, 224, 60, now, 'family', () => { W.roast(296, 222, 0.7); F.bread(332, 224, 11); }, q);
    },
    snare({ s, now }) {
      // 旧的石柱还立在草里，前面地上有一个绳套；人走过来，光照见了，停住
      const k = ramp(s, 0.4, 3.4), v = ramp(s, 2, 4.4); J.day(0.12); J.ridge(140, 46, { seed: 6 }); J.ground(142, '#26363a'); for (const [x, y, z, n] of [[286, 190, 1.4, 1], [334, 198, 1.1, 2], [246, 184, 1, 3]]) J.stele(x, y, z, n); J.baal(372, 206, 0.7, now, { fire: 0, fall: 0.8 }); J.tufts(150, 110, now, 150, LEAF); fade(0.2 + 0.8 * v, () => { const P = (u, w) => [lerp(200, 330, u) + (w - 0.5) * -34 * (1 - u * 2), lerp(210, 252, w) + Math.sin(u * 7 + w * 4) * 3]; for (const [c, w] of [['60,42,30', 4], [STRAW, 1.9]]) { for (let n = 0; n <= 9; n++) { const A = [], B = []; for (let m = 0; m <= 8; m++) { const q = m / 8; A.push(P(cl(n / 9 + q * 0.34 - 0.17), q)); B.push(P(cl(n / 9 - q * 0.34 + 0.17), q)); } path(A); ink(c, 1, w); path(B); ink(c, 1, w); } for (const w0 of [0, 1]) { const E = []; for (let m = 0; m <= 10; m++) E.push(P(m / 10, w0)); path(E); ink(c, 1, w + 1.4); } } for (const [u, w] of [[0, 0], [0, 1], [1, 0], [1, 1]]) { const [a, b] = P(u, w); seg(a, b + 7, a + 2, b - 11, '60,42,30', 1, 6); seg(a, b + 7, a + 2, b - 11, WOOD, 1, 3.8); } }); const x = lerp(40, 160, k); glow(x, 226, 90, 0.5, LAMP); M.prints((t) => [lerp(10, x - 8, t), 244], 1, LAMP, 1.1, 0.12); one(x, 226, LAMP, 7.6, 1, now);
    },
    burn({ s, now }) {
      // 远处山上一堆暗红的火；山下人家门口的两点小光不见了，只剩空圈，窗里的灯也熄了
      const k = ramp(s, 1, 5); sky(0.7); J.knoll(280, 66, 200, 190, { c: '#1f2836' }); M.earth(178, '#262433', SAND, 0.4); glow(280, 50, 130, 0.35 + 0.4 * k, '226,84,60'); J.baal(280, 70, 0.62, now, { fire: 1 }); O.fume(280, 30, 100, 40, now, 0.7 * k); O.home(92, 226, 1.05, { lit: 1 - k }); for (const [x, y, r] of [[152, 244, 4.6], [172, 236, 3.8]]) { if (k < 0.98) one(x, y, LAMP, r, 1 - k, now); if (k > 0.4) M.gone(x, y, r + 1, ramp(k, 0.4, 1)); } one(40, 246, LAMP, 6, 0.75 - 0.35 * k, now); g.fillStyle = `rgba(6,8,20,${0.28 * k})`; g.fillRect(L - 300, 200, R - L + 600, 600);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
