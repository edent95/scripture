// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 41 章故事版的画面：法老的两个梦、约瑟解梦、管理埃及、七个丰年、七个荒年、开仓卖粮。
// 光的说法照第 39 章开头：约瑟 金（受命以后挂一条金链，用 lord），埃及人 青，法老 紫加蓝冠，亚西纳 杏色，上帝 = 没有轮廓的金光。各地来的人 蓝白。
// 肥牛 棕红、圆肚、有白斑；瘦牛 灰、露肋骨、背是塌的。好穗 金、饱满；枯穗 灰褐、弯着。丰年 = 绿地金穗，荒年 = 裂开的地。这几样从梦里到真的年头画成同一个样子。
// 约瑟托给酒政的那一点金火（第 40 章灭了的）在他想起来的时候又亮起来。瘦牛吃肥牛只画肥牛变小、不见了，不画撕咬。
// famineProps(K) 给后面几章用：cow、ear、stalk、field（田，dry 干了几成）、cracks、carriers（扛粮的队伍）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { MUD, REED, SAND, STRAW, WOOD } from './exodus-1.js';
import { plagueProps } from './exodus-7.js';
import { CROWN, EGYPT } from './genesis-39.js';
import { dreamProps } from './genesis-40.js';

const RND = (() => { const r = seeded(4127); return Array.from({ length: 1200 }, () => r()); })();
export const ASENATH = '255,200,164';

export const BEATS = [
  { at: '过了整整两年', set: 'sleep', dur: 7.5, p: { on: 1 } },
  { at: '又好看又肥壮', set: 'cows', dur: 7, p: { fat: 1, thin: 0 } },
  { at: '又难看又干瘦', set: 'cows', dur: 7, p: { fat: 1, thin: 1 } },
  { at: '肥壮的母牛吃掉了', set: 'cows', dur: 7.5, p: { fat: 1, thin: 1 }, eat: 1 },
  { at: '一根麦秆上长出七个穗子', set: 'ears', dur: 7, p: { good: 1, thin: 0, side: 0 } },
  { at: '又被东风吹焦了', set: 'ears', dur: 7, p: { good: 1, thin: 1, side: 1 } },
  { at: '穗子吞了下去', set: 'ears', dur: 7.5, p: { good: 1, thin: 1, side: 1 }, eat: 1 },
  { at: '到了早晨，他心里不安', set: 'magic', dur: 7, p: { on: 1 } },
  { at: '我今天要提起我的过错', set: 'recall', dur: 6.5, p: { on: 1 } },
  { at: '有一个希伯来少年在那里', set: 'told', dur: 7, p: { on: 1 } },
  { at: '急忙把约瑟从坑牢里带出来', set: 'pitout', dur: 6.5, p: { on: 1 } },
  { at: '约瑟剃了须发', set: 'wash', dur: 7, p: { on: 1 } },
  { at: '这不在我', set: 'notme', dur: 7, p: { on: 1 } },
  { at: '从来没有见过', set: 'retell', dur: 6.5, p: { on: 1 } },
  { at: '却看不出它们吃进了肚子', set: 'belly', dur: 7.5, p: { on: 1 } },
  { at: '却没有人能给我说明', set: 'noone', dur: 6.5, p: { on: 1 } },
  { at: '法老的梦是同一个梦', set: 'one', dur: 7, p: { on: 1 } },
  { at: '七头好母牛是七年', set: 'years', dur: 7.5, p: { good: 1, bad: 0 } },
  { at: '焦的空穗子也是一样', set: 'years', dur: 7.5, p: { good: 1, bad: 1 } },
  { at: '埃及全地大丰收', set: 'land', dur: 7, p: { green: 1, dry: 0 } },
  { at: '饥荒要把这地耗尽', set: 'land', dur: 7.5, p: { green: 1, dry: 1 } },
  { at: '上帝很快就要做', set: 'soon', dur: 7, p: { on: 1 } },
  { at: '物色一个又精明又有智慧的人', set: 'seat', dur: 6.5, p: { on: 1 } },
  { at: '征收五分之一', set: 'fifth', dur: 7, p: { on: 1 } },
  { at: '留给那七个荒年', set: 'store', dur: 7, p: { on: 1 } },
  { at: '我们还找得到吗', set: 'spirit', dur: 7, p: { on: 1 } },
  { at: '只有在王位上', set: 'second', dur: 6.5, p: { on: 1 } },
  { at: '戴在约瑟手上', set: 'gifts', dur: 7.5, p: { on: 1 } },
  { at: '坐自己的第二辆车', set: 'chariot', dur: 7, p: { on: 1 } },
  { at: '安城的祭司波提非拉', set: 'wed', dur: 7, p: { on: 1 } },
  { at: '走遍埃及全地', set: 'tour', dur: 7.5, p: { on: 1 } },
  { at: '一把一把的', set: 'plenty', dur: 7, p: { on: 1 } },
  { at: '就存在那座城里', set: 'gather', dur: 7, p: { on: 1 } },
  { at: '像海边的沙', set: 'sand', dur: 7.5, p: { on: 1 } },
  { at: '长子叫玛拿西', set: 'sons', dur: 7, p: { a: 1, b: 0 } },
  { at: '第二个儿子叫以法莲', set: 'sons', dur: 7, p: { a: 1, b: 1 } },
  { at: '各地都有饥荒，埃及全地却有粮食', set: 'turns', dur: 7.5, p: { on: 1 } },
  { at: '百姓向法老呼求粮食', set: 'cry', dur: 7.5, p: { on: 1 } },
  { at: '打开所有存粮的地方', set: 'open', dur: 7.5, p: { on: 1 } },
  { at: '各地的人也都到埃及来', set: 'all', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, Object.fromEntries(Object.keys(b.p).map((k) => [k, 0]))]));

// 一群牛站的地方：散开吃草的样子；两群各占一边的样子（瘦的在左，肥的在右）
const WIDE = [[66, 206, 0.66], [152, 199, 0.66], [240, 204, 0.66], [326, 198, 0.66], [104, 256, 0.8], [206, 262, 0.8], [308, 256, 0.8]];
const HALF = [[250, 196, 0.5], [330, 194, 0.5], [232, 229, 0.56], [294, 230, 0.56], [356, 228, 0.56], [262, 266, 0.62], [334, 268, 0.62]];

export function famineProps(K) {
  const { at, ell, fill, g, ink, light, path, seg } = K;
  const D = dreamProps(K), { bed } = plagueProps(K), { fade, sack, shape } = D;
  /** 一头母牛，蹄在 y，头朝 dir（1 右）。fat 1 肥壮好看、0 干瘦；graze 1 低头吃草；open 嘴张多大；约 100 宽 */
  const cow = (x, y, k, { fat = 1, dir = 1, t = 0, graze = 0, a = 1, open = 0 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k * dir, k); const F = fat > 0.5, C = F ? '#96583a' : '#5c5250', C2 = F ? '#7a452e' : '#463e3e', E = F ? '255,220,170' : '204,190,178', w = F ? 6 : 2.6, tail = -43 + Math.sin(t * 0.6) * 2;
    for (const [lx, ph, back] of [[-23, 2.2, 1], [20, 3.4, 1], [-31, 0, 0], [28, 1.1, 0]]) { const q = Math.sin(t + ph) * 5; path([[lx, -28], [lx + q * 0.3 - 1.4, -14], [lx + q, -1]]); ink(E, 1, w + 2.2); path([[lx, -28], [lx + q * 0.3 - 1.4, -14], [lx + q, -1.4]]); g.strokeStyle = back ? C2 : C; g.lineWidth = w; g.stroke(); if (!F) { ell(lx + q * 0.3 - 1.4, -14, 2.8, 2.8); fill(C); ink(E, 1, 0.9); } }
    shape([[-37, -48], [-48, -40, tail, -20]]); ink(E, 1, 1.6); ell(tail, -17, 2.4, 4.6); fill(C2); ink(E, 1, 0.8);
    if (F) { ell(-15, -13, 8, 5.4); fill('#d99a86'); ink(E, 1, 1); for (const u of [-19, -12]) seg(u, -9, u, -6, '232,170,150', 1, 2); }
    const B = () => { if (F) shape([[-38, -46], [-30, -56, -14, -53], [4, -50, 22, -55], [38, -56, 38, -40], [36, -20, 22, -16], [0, -11, -20, -14], [-36, -18, -40, -32], [-41, -40, -38, -46]]); else shape([[-39, -46], [-36, -56, -30, -53], [-24, -46, -14, -47], [2, -44, 14, -50], [22, -58, 30, -52], [38, -48, 35, -36], [32, -28, 22, -30], [6, -30, -8, -36], [-22, -40, -30, -32], [-42, -32, -39, -46]]); g.closePath(); }; B(); fill(C); ink(E, 1, 1.5);
    g.save(); B(); g.clip(); if (F) for (const [u, v, r, q] of [[-24, -44, 9, 6], [-6, -30, 11, 7], [14, -46, 8, 6], [24, -26, 6, 5]]) { shape([[u - r, v], [u - r * 0.8, v - q, u, v - q * 0.9], [u + r, v - q * 0.8, u + r, v + 1], [u + r * 0.6, v + q, u - r * 0.2, v + q * 0.8], [u - r, v + q * 0.7, u - r, v]]); g.closePath(); fill('#f0dfc2'); } else for (let n = 0; n < 6; n++) { shape([[-6 + n * 5.4, -45], [-1 + n * 5.4, -39, -6 + n * 5.4, -33]]); ink('34,26,26', 0.8, 2.6); shape([[-7 + n * 5.4, -45], [-2 + n * 5.4, -39, -7 + n * 5.4, -33]]); ink(E, 0.75, 1.1); } g.restore(); if (!F) { for (const u of [-34, -27]) seg(u, -51, u + 2, -42, E, 0.7, 1.2); for (let n = 0; n < 6; n++) { ell(-22 + n * 7, -47 - (n > 3 ? (n - 3) * 2 : 0), 1.5, 1.3); fill(`rgb(${E})`); } }
    at(30, -47, graze * 1.12, () => { if (F) shape([[-6, -7], [6, -14, 14, -19], [22, -5, 12, 6], [4, 14, -4, 16]]); else shape([[-6, -3], [6, -14, 14, -19], [22, -9, 13, -1], [12, 8, 4, 8], [2, 14, -4, 12]]); g.closePath(); fill(C); ink(E, 1, 1.4); at(15, -17, 0.12, () => { for (const [u, e] of [[0, 1], [5, 0.8]]) { shape([[u, -5], [u - 8 * e, -8, u - 8 * e, -15], [u - 7 * e, -20, u - 1, -21]]); ink('238,226,196', 1, F ? 3 : 2.6); } shape([[-3, -4], [-13, -7, -14, -2], [-9, 2, -2, 0]]); g.closePath(); fill(C2); ink(E, 1, 1); if (open > 0) { shape([[21, 10], [17, 19 + open * 6, 6, 9]]); g.closePath(); fill('#140c12'); ink(E, 1, 1); } shape([[-4, -5], [4, -9, 10, -4], [17, 0, 22, 3], [28, 9, 23, 15], [14, 18, 5, 10], [-4, 6, -4, -5]]); g.closePath(); fill(C); ink(E, 1, 1.4); if (F) { shape([[2, -6], [8, 0, 16, 5], [8, 4, 1, -1]]); g.closePath(); fill('#f0dfc2'); } ell(21.5, 9.6, 4.6, 5.4, -0.5); fill(F ? '#e2a994' : '#8a7a74'); ell(6, -1, 1.7, 1.7); fill('#120c10'); ell(6.5, -1.5, 0.6, 0.6); fill('#fff'); ell(23, 8.4, 1.1, 0.9); fill('#120c10'); }); });
  }));
  /** 一个穗子，根在 (x, y)，朝 rot 长（0 向上）。good 1 饱满、0 枯；size 长到几成 */
  const ear = (x, y, rot, k, good = 1, size = 1) => { if (size > 0.03) at(x, y, rot, () => { g.scale(k * size, k * size); const c = good ? '#e8b850' : '#6e6058', e = good ? '255,240,190' : '168,150,136', w = good ? 1 : 0.42; for (let n = 0; n < 6; n++) for (const d of [-1, 1]) { const u = d * 4.6 * w, v = -3 - n * 6; seg(u, v - 4, u + d * 6, v - 17, e, good ? 0.8 : 0.5, 0.8); ell(u, v, 4.2 * w, 5, d * 0.42); fill(c); ink(e, 1, 0.9); } ell(0, -39, 3.4 * w, 5); fill(c); ink(e, 1, 0.9); seg(0, -43, 0, -58, e, 0.8, 0.9); }); };
  /** 一根麦秆，顶上分出七个穗子。根在 (x, y)；grow 长出来，good 好坏，lean 往左弯，size(n) 每个穗子剩多大 */
  const stalk = (x, y, k, { grow = 1, good = 1, lean = 0, now = 0, size = () => 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); const C = good ? '156,196,110' : '132,116,100', q = cl(grow * 2), w = Math.sin(now * 0.9 + x) * 1.6, tx = lean * -34 * q + w, ty = -104 * q; shape([[0, 0], [lean * -4, ty * 0.6, tx, ty]]); ink(C, 1, good ? 5 : 3.4); shape([[0, 0], [lean * -4, ty * 0.6, tx, ty]]); ink('60,70,44', 0.8, 0.9); if (q > 0.7) for (const [e, v] of [[-1, 0.3], [1, 0.5]]) { shape([[lean * -6 * v, ty * v], [e * 24, ty * v - 22, e * (good ? 44 : 36), ty * v + (good ? -8 : 16)], [e * 22, ty * v - 12, lean * -6 * v, ty * v + 5]]); g.closePath(); fill(good ? '#41663e' : '#4c443e'); ink(C, 1, 1); }
    for (let n = 0; n < 7; n++) { const a = ramp(grow, 0.42 + n * 0.05, 0.62 + n * 0.05), t = (n - 3) * 0.36 - lean * 0.5, len = (34 + (n % 2) * 13) * a, ex = tx + Math.sin(t) * len * 1.25, ey = ty - Math.cos(t) * len * 0.9; if (a <= 0.02) continue; shape([[tx, ty], [tx + Math.sin(t) * len * 0.35, ty - len * 0.62, ex, ey]]); ink(C, 1, good ? 2.4 : 1.7); ear(ex, ey, t * 0.8 + w * 0.02 - lean * 0.34, 0.92, good, a * size(n)); } });
  const CR = Array.from({ length: 70 }, (_, m) => { const x = L + ((m + RND[m]) / 70) * (R - L), v = RND[m + 100], pts = [[0, 0]]; let a = RND[m + 200] * TAU; for (let n = 0; n < 5; n++) { a += (RND[m * 5 + n + 300] - 0.5) * 1.7; const [u, w] = pts.at(-1); pts.push([u + Math.cos(a) * 11, w + Math.sin(a) * 4.6]); } return { x, v, pts }; });
  /** 地上裂开的口子，y0 到 y1；a 裂开几成；x0 左边从哪里开始 */
  const cracks = (y0, y1, a, x0 = L) => { if (a > 0.02) for (const c of CR) { if (c.x < x0) continue; const y = lerp(y0, y1, c.v), z = 0.6 + c.v * 0.9, pts = c.pts.slice(0, Math.max(2, Math.ceil(a * 6))).map(([u, w]) => [c.x + u * z, y + w * z]); path(pts); ink('14,9,14', cl(a * 1.4), 2.4 * z); path(pts.map(([u, w]) => [u, w + 1.5])); ink('214,160,116', 0.4 * a, 0.7); } };
  /** 一片麦田：grow 长到几成，dry 干枯几成 */
  const field = (x0, x1, y0, y1, rows, grow, now, dry = 0, tall = 27) => { for (let r = 0; r < rows; r++) { const v = rows < 2 ? 1 : r / (rows - 1), y = lerp(y0, y1, v), z = lerp(0.62, 1.12, v), step = 11.5 * z; for (let x = x0 + (r % 2) * 6, n = 0; x < x1; x += step, n++) { const q = RND[(r * 41 + n * 3) % 1200], h = tall * z * cl(grow * 1.3 - q * 0.3), d = cl(dry * 1.7 - RND[(r * 17 + n * 7) % 1200] * 0.7); if (h < 1 || (d > 0.75 && n % 2)) continue; const w = Math.sin(now * 1.1 + x * 0.05 + r) * 1.8 * (1 - d), jx = x + (q - 0.5) * 5, tx = jx + w - d * 9 * z, ty = y - h * (1 - d * 0.42), c = d > 0.5 ? '126,104,86' : grow < 0.55 ? '130,186,110' : '196,188,104'; shape([[jx, y], [jx + w * 0.4, y - h * 0.7, tx, ty]]); ink(c, 0.9, 1.1); if (grow > 0.45) { const s0 = cl((grow - 0.45) * 2.6) * z * (1 - d * 0.35); for (let m = 0; m < 4; m++) for (const e of [-1, 1]) { ell(tx + e * 1.6 * s0, ty - 1 + (m - 1) * 3 * s0, 1.3 * s0, 2.1 * s0, e * 0.5); fill(d > 0.5 ? 'rgb(132,110,92)' : 'rgb(250,212,120)'); } } } } };
  /** 扛粮的队伍沿着 P(t) 走，count 个人，phase 走到哪；load 扛不扛口袋；c 光色 */
  const carriers = (P, count, phase, { load = 1, c = EGYPT, r = 3.6, a = 1, z = 0.42 } = {}) => { for (let n = 0; n < count; n++) { const t = (((phase + n / count) % 1) + 1) % 1, [x, y] = P(t), b = a * cl(Math.min(t, 1 - t) * 12); if (load) sack(x + 5, y + 3, z, b); light(x, y, r, c, b); } };
  return { ...D, bed, carriers, cow, cracks, ear, field, stalk };
}

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const F = famineProps(K), { basket, bed, box, butler, carriers, chain, chariot, cow, cracks, cradle, cup, day, donkey, ear, earth, egy, fade, far, field, folded, folk, glory, glow, gone, hall, heap, house, joseph, king, lamp, linen, longTent, lord, manor, mat, nile, one, palm, pot, prints, prison, pylon, quad, reedBoat, reeds, say, shape, sheep, signet, silo, stalk, stand, STEP, stool, storeCity, straw, sun, throne, tongue, tray, vineTree } = F;
  const veil = (a, c = '10,10,24') => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(L - 300, -400, R - L + 600, 1100); };
  /** 梦里的尼罗河边：河在远处，近处是草岸 */
  const bank = (now) => { sky(1); moon(338, 34, 0.9, 0); far(112, 0.7); nile(116, 164, now); g.fillStyle = '#24382f'; g.fillRect(L - 300, 164, R - L + 600, 700); for (let n = 0; n < 9; n++) seg(L, 166 + n * n * 1.7, R, 166 + n * n * 1.7, REED, n ? 0.14 : 0.8, 0.9); reeds(L, R, 168, 34, 74, now, (x) => x > 20 && x < 70, 0, 0.95); };
  const tufts = (now) => { for (let n = 0; n < 34; n++) { const x = L + ((n + RND[n + 60]) / 34) * (R - L), y = 186 + RND[n + 700] * 92; for (let m = -2; m <= 2; m++) { shape([[x, y], [x + m * 2, y - 6, x + m * 4 + Math.sin(now + n), y - 11 + Math.abs(m)]]); ink(REED, 0.65, 1); } } };
  const wind = (a, now, y0 = 40, y1 = 230) => { if (a > 0.02) for (let n = 0; n < 30; n++) { const t = (now * 0.5 + n * 0.381) % 1, x = lerp(640, -240, t), y = lerp(y0, y1, RND[n + 20]), pts = []; for (let q = 0; q <= 1.001; q += 0.1) pts.push([x + q * 96, y + Math.sin(q * 5 + n) * 4]); path(pts); ink(n % 3 ? '232,170,104' : '255,214,150', a * 0.7 * Math.sin(Math.PI * t), n % 2 ? 0.9 : 1.6); } };
  /** 王座旁边低一级的那张椅子 */
  const chair = (X) => { box(X - 34, 199, 68, 7, '#33385c', GOLD, 1, 1.2); box(X - 17, 140, 34, 30, '#5a4426', GOLD, 1, 1.4); for (let n = -1; n <= 1; n++) seg(X + n * 9, 144, X + n * 9, 166, GOLD, 0.6, 1); box(X - 21, 170, 42, 9, '#6a5028', GOLD, 1, 1.4); for (const e of [-1, 1]) seg(X + e * 17, 179, X + e * 17, 199, GOLD, 1, 3.4); };

  /** 摇篮：里面铺着叠好的布，孩子只是边上一点小小的光 */
  const nest = (x, y, now, a) => { cradle(x, y, 1.2, now, 0); for (const [u, v, w] of [[-6, 1, 30], [-4, -4, 26]]) { shape([[x + u - w, y + v], [x + u - w - 2, y + v - 6, x + u - w * 0.6, y + v - 6], [x + u, y + v - 8, x + u + w * 0.7, y + v - 5], [x + u + w * 0.8, y + v, x + u + w * 0.6, y + v + 3], [x + u, y + v + 5, x + u - w, y + v]]); g.closePath(); fill('#d9c9a6'); ink('255,246,224', 1, 1); } seg(x - 30, y - 5, x + 12, y - 6, '110,190,190', 0.9, 1.4); glow(x + 28, y - 11, 24, 0.7 * a, LAMP); light(x + 28, y - 11, 4.4 * (1 + 0.05 * Math.sin(now * 2 + x)), LAMP, a); };

  return {
    sleep({ s, now }) {
      // 夜里，法老睡在床上；屋子淡下去，变成尼罗河边，他一个人站在岸上
      const k = ramp(s, 2.6, 5.4); if (k < 0.99) { hall(now, { lit: 0.35 }); veil(0.35); bed(200, 252, 1.5); king(200, 186, 1.4); stool(334, 236, 1.2); lamp(334, 206, 1, now, 0.9); for (let n = 0; n < 5; n++) glow(212 + n * 14, 150 - n * 20, 14 + n * 9, 0.4 * ramp(s, 0.6 + n * 0.3, 2 + n * 0.3), LAMP); } if (k > 0.01) { if (k < 0.99) veil(k, '10,16,34'); fade(k, () => { bank(now); tufts(now); king(150, 216, 1.9); prints((t) => [lerp(-30, 140, t), 234], 1, CROWN, 1, 0.08); }); }
    },
    cows({ s, now, B }) {
      // 肥牛一头头从河里上来，散开吃草；瘦牛跟着上来，站到旁边；然后一头头走过去，肥牛没有了，瘦牛还是那么瘦
      const th = B.p.thin ? (B.eat ? 1 : cl(s / 6)) : 0, side = B.eat ? 1 : B.p.thin ? ramp(s, 0, 2.2) : 0, fk = B.p.thin ? 1 : cl(s / 6), Q = []; bank(now); tufts(now);
      HALF.forEach(([hx, hy, hz], n) => { const [wx, wy, wz] = WIDE[n], a = ramp(fk, n * 0.11, n * 0.11 + 0.3), x = lerp(wx, hx, side), y = lerp(wy, hy, side), z = lerp(wz, hz, side); Q.push([1, n, lerp(x + 6, x, a), lerp(152, y, a), z * lerp(0.62, 1, a), cl(a * 5), a]); if (th > 0) { const b = ramp(th, n * 0.1, n * 0.1 + 0.32), tx = hx - 196; Q.push([0, n, lerp(tx + 5, tx, b), lerp(152, hy + 0.1, b), hz * lerp(0.62, 1, b), cl(b * 5), b]); } });
      Q.sort((u, v) => u[3] - v[3]); for (const [kind, n, x, y, z, a, b] of Q) { if (a <= 0.01) continue; if (b < 0.6) for (let m = 0; m < 2; m++) { ell(x, 158, 26 + m * 12, 4 + m * 2); ink(LAMP, 0.7 * (1 - b), 1.1); } const e = B.eat ? ramp(s, 0.4 + n * 0.72, 2.2 + n * 0.72) : 0, near = ramp(e, 0, 0.55), off = ramp(e, 0.45, 1); if (kind) { if (off < 0.97) cow(lerp(x, x - 14, off), lerp(y, y - 22, off), z * (1 - off * 0.94), { fat: 1, a, t: b < 1 ? now * 5 : 0.4 + n, graze: b >= 1 && !B.eat ? 0.75 + 0.25 * Math.sin(now * 0.8 + n) : 0 }); } else cow(lerp(x, HALF[n][0] - 62 * z, near), y, z, { fat: 0, a, t: b < 1 || (near > 0.01 && near < 0.99) ? now * 5 : 0.6 + n, open: near > 0.9 && off < 0.95 ? 1 : 0 }); } king(20, 266, 1.3);
    },
    ears({ s, now, p, B }) {
      // 一根麦秆分出七个金穗；旁边又长出一根，七个穗子又细又焦，热风从东边（右）吹来；枯穗弯过去，金穗一个个没了，枯穗还是那么细
      const e = B.eat ? cl(s / 6.6) : 0, si = B.eat ? 1 : p.side, w = B.p.thin ? (B.eat ? 0.5 : ramp(s, 1.2, 3)) : 0; sky(0.9); K.dawn(0.1 + 0.25 * w); far(226, 0.5); earth(236, '#2f3a30', '170,190,140', 0.6); king(36, 236, 1.2); wind(w, now); const X = lerp(200, 134, si), z = lerp(1.32, 1.06, si); glow(X, 110, 130, 0.4 * (1 - e), STRAW);
      const size = (n) => 1 - ramp(e, 0.12 + (6 - n) * 0.1, 0.28 + (6 - n) * 0.1); stalk(X, 246, z, { grow: B.p.thin ? 1 : cl(s / 5.8), good: 1, now, size }); if (B.p.thin) { stalk(296, 246, 1.1, { grow: B.eat ? 1 : ramp(s, 1.4, 6.2), good: 0, lean: 0.55 + 0.75 * ramp(e, 0, 0.2), now }); if (e > 0.08 && e < 0.98) for (let n = 0; n < 26; n++) { const t = (now * 0.7 + n * 0.381) % 1, a = (3 - Math.floor(cl((e - 0.12) / 0.7) * 6.9)) * 0.36, sx = X + Math.sin(a) * 60, sy = 246 - 106 * z - Math.cos(a) * 60; ell(lerp(sx, 226, t) + Math.sin(n * 3) * 8, lerp(sy, 92 + (n % 5) * 14, t) - Math.sin(t * Math.PI) * 16, 2.3, 3.2, n); fill(`rgba(255,220,130,${Math.sin(Math.PI * t)})`); } }
    },
    magic({ s, now }) {
      // 早晨的大殿：术士和智者拄着杖围到王座前，摊开写满字的纸草卷；看不出来，又一个个退开暗下去，王的光不安地晃
      const a = ramp(s, 0.2, 2.6), b = ramp(s, 3.6, 6.4); hall(now, { lit: 1.1 }); throne(200, 206, 1.35); K.dawn(0.12); king(200 + Math.sin(now * 6) * 1.6, 158, 1.75); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x0 = 200 + e * (260 + m * 24), x1 = 200 + e * (52 + (m % 3) * 34), x2 = 200 + e * (120 + m * 15), y = 226 + (m % 3) * 17, x = lerp(lerp(x0, x1, a), x2, b); egy(x, y, 4.6, 1 - 0.55 * b); seg(x + e * 9, y - 15, x + e * 9, y + 9, WOOD, 1 - 0.4 * b, 2.2); }
      [[108, 268, -0.12], [196, 276, 0.05], [290, 266, 0.14]].forEach(([x, y, r], n) => fade(ramp(s, 1.6 + n * 0.5, 2.6 + n * 0.5), () => at(x, y, r, () => { quad([[-30, 6], [28, 6], [32, -9], [-26, -9]], '#c9b07c', '255,240,200', 1, 1.2); for (const u of [-28, 30]) { ell(u, -1.5, 3.4, 8, 0.25); fill('#a88c58'); ink('255,240,200', 1, 1); } for (let m = 0; m < 6; m++) for (let q = 0; q < 2; q++) { const u = -18 + m * 7.6, v = -5 + q * 6, f = (m * 2 + q + n) % 3; if (f === 0) { g.beginPath(); g.arc(u, v + 1, 1.8, Math.PI, TAU); ink('84,56,36', 1, 1); } else if (f === 1) { path([[u - 2.4, v + 1], [u - 1, v - 1.4], [u + 0.6, v + 1], [u + 2.2, v - 1.4]]); ink('84,56,36', 1, 1); } else seg(u, v - 2, u, v + 2, '84,56,36', 1, 1.1); } })));
    },
    recall({ s, now }) {
      // 酒政从一排臣仆里走出来；他身边那一点灭了的金火又亮了
      const k = ramp(s, 0.2, 3), f = ramp(s, 2.6, 5); hall(now); throne(300, 206, 1.35); king(300, 158, 1.75); for (let n = 0; n < 7; n++) egy(26 + n * 21 + (n > 3 ? 8 : 0), 222 + (n % 2) * 8, 3.8, 0.8); const x = lerp(106, 196, k), fx = x + 25; prints((t) => [lerp(106, x - 4, t), 262], k, EGYPT, 1.1, 0.14); butler(x, 244, now, 1.75, 1, 1, -1); glow(fx, 236, 20 + 56 * f, 0.9 * f, GOLD); if (f > 0.02) { tongue(fx, 250, 30 * f + 1, 12, now * 5, 1); tongue(fx + 2, 250, 18 * f + 1, 7, now * 6 + 1, 1); }
    },
    told({ s, now }) {
      // 他讲的那件事：牢里，约瑟在中间，左边是葡萄树、右边是三个筐；后来左边的杯亮了，右边的筐空了
      const b = ramp(s, 3, 6.2), a = ramp(s, 0.2, 2.2); prison(now, { warm: 0.3 }); veil(0.3); fade(a, () => { glow(92, 140, 90, 0.4, '120,170,140'); at(92, 206, 0, () => { g.scale(0.54, 0.54); g.translate(-200, -250); vineTree(1, 1, 0, 1, 1, now); }); glow(308, 140, 90, 0.35 * (1 - b), '190,120,96'); for (let n = 0; n < 3; n++) tray(308, 206 - n * 30, 0.96, b > 0.97 ? 0 : n === 2 ? 2 : 1, 1 - b); }); egy(92, 236, 6 + b * 1.6); if (b > 0.02) { glow(92, 230, 60, 0.6 * b, GOLD); cup(118, 246, 1.05 * b + 0.01, 1, b); } egy(308, 236, 6, 1 - b); if (b > 0.5) gone(308, 236, 6.4, (b - 0.5) * 2); joseph(200, 232, now, 1.9); say(190, 226, 3.3, now, GOLD, 1, 56, 18, 0.3); say(210, 226, -0.16, now, GOLD, 1, 56, 18, 0.3);
    },
    pitout({ s, now }) {
      // 牢门大开，天光照进来；两盏灯在前后，约瑟快步上了石阶
      const k = 0.74 * ramp(s, 0.4, 5), P = (t) => STEP(1 - cl(t)), run = 1; prison(now, { day: 1, open: 1, warm: 0.35 }); glow(54, 92, 90, 0.6 * k, '255,226,170'); mat(300, 262, 1.3); prints((t) => { const [x, y] = P(t * k); return [x, y + 8]; }, 1, GOLD, 1.2, 0.08); const [x, y] = P(k); joseph(x, y, now, 1.6); for (const d of [0.2, -0.24]) { const [u, v] = P(k + d * run); egy(u + (d < 0 ? 6 : -4), v, 4.8); lamp(u + (d < 0 ? 20 : 10), v + 2, 0.66, now, 1); }
    },
    wash({ s, now }) {
      // 一间小屋：旧衣堆在地上，一盆水、一把铜剃刀，剃下的头发落在席上；约瑟从旧衣走到新衣那边
      const k = ramp(s, 2.2, 5.6), c = ramp(s, 0.4, 2.4); manor(now, { warm: 0.9 }); folded(56, 262, 0.95); mat(142, 262, 1.5); at(206, 236, 0, () => { ell(0, -12, 27, 7); fill('#24508c'); ink(LAMP, 1, 1.3); shape([[-27, -12], [-24, 8, -12, 11], [12, 11], [24, 8, 27, -12], [14, -5, 0, -5], [-14, -5, -27, -12]]); g.closePath(); fill('#8a5a34'); ink('255,206,150', 1, 1.4); }); pot(248, 240, 32); at(178, 270, -0.3, () => { seg(-20, 0, 0, 0, WOOD, 1, 4); shape([[0, -2], [10, -6, 22, -3], [26, 2, 20, 6], [10, 4, 0, 3]]); g.closePath(); fill('#c8803c'); ink('255,226,170', 1, 1.2); }); for (let n = 0; n < 13; n++) { const a = ramp(c, n / 16, n / 16 + 0.2); if (a <= 0) continue; g.beginPath(); g.arc(112 + RND[n] * 56, lerp(212, 254 + RND[n + 20] * 13, a), 3.4, RND[n] * 6, RND[n] * 6 + 3.4); ink('176,130,96', 1, 1.6); }
      linen(322, 128, 1.25, now, 0.35 + 0.65 * k); prints((t) => [lerp(126, 276, t), 282 + Math.sin(t * 6) * 2], k, GOLD, 1.1, 0.08); joseph(lerp(140, 270, k), lerp(218, 264, Math.min(1, k * 4)), now, 1.3 + 0.5 * k);
    },
    notme({ s, now }) {
      // 约瑟站在王座前；他的光没有放大，光是从上面来的
      const k = ramp(s, 1.6, 5.6); hall(now, { lit: 0.8 }); throne(318, 206, 1.3); glory(160, 96, k, now, 74); king(318, 160, 1.7); for (let n = 0; n < 4; n++) egy(364 + n * 20, 224 + (n % 2) * 8, 3.6); prints((t) => [lerp(-60, 154, t), 252], 1, GOLD, 1.1, 0.07); joseph(160, 238, now, 1.5); if (k > 0) for (let n = 0; n < 16; n++) { const t = (now * 0.24 + n / 16) % 1; ell(160 + Math.sin(n * 2.4) * 26 * (1 - t), lerp(120, 230, t), 1.7, 2.6); fill(`rgba(255,232,176,${k * Math.sin(Math.PI * t)})`); } say(174, 232, -0.24, now, GOLD, ramp(s, 1, 2.4), 84, 18, 0.32);
    },
    retell({ s, now }) {
      // 法老在右边讲，约瑟在左边听；两人中间，七头瘦牛又一头头走出来
      hall(now, { lit: 0.4 }); veil(0.6); for (let n = 0; n < 7; n++) glow(70 + n * 42, 142 + (n % 2) * 18, 60, 0.28, '130,144,190'); [[108, 126, 0.62], [186, 112, 0.62], [264, 126, 0.62], [70, 180, 0.72], [152, 168, 0.72], [236, 182, 0.72], [334, 116, 0.6]].forEach(([x, y, z], n) => { const a = ramp(s, 0.2 + n * 0.6, 1.6 + n * 0.6); cow(lerp(x + 50, x, a), y, z, { fat: 0, dir: -1, a, t: a < 1 ? now * 4 : n }); }); throne(326, 262, 1.1); king(326, 224, 1.6); joseph(74, 244, now, 1.6); say(308, 224, 3.05, now, CROWN, 1, 120, 18, 0.26);
    },
    belly({ s, now }) {
      // 近看一头瘦牛：七头小小的肥牛一头接一头进了它的嘴，它的肋骨还是一根根数得出来
      const e = cl(s / 6.4); bank(now); tufts(now); cow(130, 252, 2.15, { fat: 0, t: 0.7, open: e < 0.98 ? 0.6 + 0.4 * Math.sin(now * 6) : 0 }); for (let n = 6; n >= 0; n--) { const t = ramp(e, n * 0.115, n * 0.115 + 0.26), x0 = 286 + (n % 4) * 36 + (n > 3 ? 16 : 0), y0 = 196 + (n > 3 ? 44 : 0) + (n % 2) * 6; if (t < 0.97) cow(lerp(x0, 240, t), lerp(y0, 142, t) - Math.sin(Math.PI * t) * 20, 0.46 * (1 - t * 0.86), { fat: 1, dir: -1, t: n }); }
    },
    noone({ s, now }) {
      // 法老讲到穗子：好穗枯穗浮在当中；一圈术士的光围着看，一个个暗了下去
      const k = ramp(s, 1.6, 5.8); hall(now, { lit: 0.4 }); veil(0.55); glow(178, 130, 130, 0.3, STRAW); stalk(130, 214, 0.8, { good: 1, now }); stalk(242, 214, 0.8, { good: 0, lean: 0.5, now }); throne(346, 262, 1.05); king(346, 226, 1.5); joseph(40, 250, now, 1.5); for (let n = 0; n < 11; n++) { const a = 0.25 + (n / 10) * 2.6, x = 188 - Math.cos(a) * 108, y = 222 + Math.sin(a) * 40, d = ramp(k, n / 14, n / 14 + 0.25); egy(x, y, 4.6, 1 - d * 0.78); seg(x + 8, y - 13, x + 8, y + 9, WOOD, 1 - d * 0.6, 2); }
    },
    one({ s, now }) {
      // 左边是牛的梦，右边是穗子的梦，慢慢靠到一起，叠在同一团光里
      const k = ramp(s, 0.8, 5.4), xl = lerp(92, 166, k), xr = lerp(300, 226, k); hall(now, { lit: 0.35 }); veil(0.6); glory(200, 100, 0.95 * ramp(s, 3, 6), now, 84); glow(xl, 128, 92, 0.45, '150,170,220'); glow(xr, 128, 92, 0.45, STRAW); stalk(xr - 12, 186, 0.66, { good: 1, now }); stalk(xr + 54, 186, 0.62, { good: 0, lean: 0.4, now }); cow(xl - 6, 172, 0.9, { fat: 1, t: 0.5 }); cow(xl - 46, 200, 0.82, { fat: 0, t: 1.4 }); joseph(140, 250, now, 1.7); king(262, 252, 1.6); say(158, 246, -0.06, now, GOLD, 1, 60, 18, 0.34);
    },
    years({ s, now, B }) {
      // 七列：一头牛、一个穗子，下面变成一年的田。先是七个绿的年，后来七个裂开的年
      const bad = !!B.p.bad, dirt = (x, a, c, line) => { shape([[x - 24, 208], [x - 4, 201, x + 21, 206], [x + 27, 236, x + 23, 268], [x, 275, x - 25, 269], [x - 28, 238, x - 24, 208]]); g.closePath(); fill(`rgba(${c},${a})`); ink(line, a * 0.22, 1); }; sky(0.9); K.dawn(bad ? 0.25 : 0.4); far(192, 0.4); earth(198, bad ? '#3a2c30' : '#2f3a30', bad ? SAND : '170,190,140', 0.6); if (bad) wind(0.35 * ramp(s, 3, 6), now, 30, 190);
      for (let n = 0; n < 7; n++) { const x = 44 + n * 52, up = Math.sin((n / 6) * Math.PI) * 26, a = ramp(s, 0.2 + n * 0.72, 1.4 + n * 0.72), b = ramp(s, 1 + n * 0.72, 2.6 + n * 0.72); if (bad && a < 1) fade(1 - a, () => { dirt(x, 0.8, '44,82,58', '170,210,140'); cow(x, 92 - up, 0.46, { fat: 1, t: n }); ear(x, 150 - up, 0, 0.8, 1); field(x - 18, x + 20, 224, 264, 4, 1, now); }); fade(a, () => { glow(x, 78 - up, 34, 0.35, bad ? PALE : GOLD); cow(x, 92 - up - (1 - a) * 14, 0.46, { fat: bad ? 0 : 1, t: n }); ear(x, 150 - up, bad ? -0.35 : 0, 0.8, bad ? 0 : 1); }); if (b > 0.01) dirt(x, 0.8 * b, bad ? '92,64,54' : '44,82,58', bad ? '196,140,104' : '170,210,140'); if (bad) { field(x - 18, x + 20, 224, 264, 4, 0.8 * b, now, 1, 20); for (let m = 0; m < 4; m++) { const u = x - 18 + RND[n * 4 + m] * 26, v = 212 + m * 14, q = (j) => (RND[n * 20 + m * 5 + j + 500] - 0.5) * 16; path([[u, v], [u + 5 + q(0), v + 4], [u + 8 + q(1), v + 9], [u + 14 + q(2), v + 12]]); ink('14,9,14', b, 1.8); } } else field(x - 18, x + 20, 224, 264, 4, b, now); }
    },
    land({ s, now, p, B }) {
      // 埃及全地：河水满满，两岸麦子长起来，树下有牛羊；后来河低下去，麦子倒了，地裂开，灰土盖过来
      const d = B.p.dry ? p.dry : 0, gr = B.p.dry ? 1 : cl(s / 5.4); day(0.55 + 0.2 * d); sun(320, 46, 12 + 3 * d, now); far(120, 0.7); g.fillStyle = d > 0.4 ? '#3a2e2e' : '#2f3a30'; g.fillRect(L - 300, 120, R - L + 600, 700); nile(lerp(128, 138, d), lerp(160, 146, d), now); if (d > 0) { g.fillStyle = `rgba(74,52,46,${0.85 * d})`; g.fillRect(L - 300, lerp(160, 147, d), R - L + 600, 600); seg(L, 160, R, 160, MUD, d, 1.2); } for (const x of [-250, -90, 46, 356, 470, 640]) palm(x, 176, 54, 0.95 - d * 0.55); for (const [x, y] of [[92, 178], [286, 176], [-170, 178], [560, 178]]) house(x, y, 40, 28, 0.9 * (1 - d) + 0.1, '#443c4c');
      cracks(182, 280, d); field(L, R, 204, 270, 5, gr, now, d); if (d < 0.9) fade(1 - d, () => { sheep(170, 180, 0.6, now, 1); sheep(204, 182, 0.6, now + 1, 1); cow(248, 184, 0.46, { fat: 1, graze: 0.9 }); }); if (d > 0.1) { wind(d * 0.8, now, 70, 240); for (let n = 0; n < 8; n++) glow(-300 + n * 150 + Math.sin(now * 0.3 + n) * 30, 214, 110, 0.2 * d, '196,140,100'); }
    },
    soon({ s, now }) {
      // 上面一团金光，两朵火一前一后落在同一块地上；地里马上冒出第一片绿
      const a = ramp(s, 0.3, 2.4), b = ramp(s, 2, 4.1), c = ramp(s, 4, 6.4); sky(0.9); K.dawn(0.3 * c); glory(200, 34, 0.9, now, 72); far(176, 0.6); earth(186, '#2f3436', '170,190,140', 0.6); nile(188, 204, now); field(L, R, 222, 276, 5, c * 0.5, now); glow(200, 226, 130, 0.7 * b, GOLD); for (const [k, e] of [[a, -1], [b, 1]]) { if (k <= 0) continue; const x = lerp(200 + e * 60, 200 + e * 11, k), y = lerp(64, 236, k); for (let n = 1; n < 7; n++) light(lerp(200 + e * 60, x, n / 7), lerp(64, y, n / 7), 1.4, GOLD, 0.35); glow(x, y - 10, 34, 0.7); tongue(x, y, 34, 13, now * 4 + e, 1); tongue(x + 1, y, 20, 7, now * 5 + e, 1); }
    },
    seat({ s, now }) {
      // 王座旁边多摆了一张空椅子；许多点光从前面走过，椅子还空着
      const k = ramp(s, 0.2, 2), X = 128; hall(now, { lit: 1 }); throne(278, 206, 1.35); king(278, 158, 1.75); fade(k, () => { glow(X, 190, 66, 0.55 + 0.15 * Math.sin(now * 2), GOLD); chair(X); }); for (let n = 0; n < 10; n++) { const t = ((s / 6.5) * 0.9 + n / 10) % 1; egy(lerp(-80, 480, t), 240 + (n % 3) * 13, 4.4); } joseph(204, 226, now, 1.35); say(212, 218, -0.5, now, GOLD, 1, 50, 14, 0.36);
    },
    fifth({ s, now }) {
      // 一季的收成堆成五堆；其中一堆亮起来，装进口袋，搬进城里
      const a = ramp(s, 0.2, 2.4), k = ramp(s, 3.2, 6.6), hx = 356; day(0.5); far(136, 0.6); earth(146, '#33323a', SAND, 0.6); storeCity(322, 178, 0.82, 1, 0.15 + 0.6 * k); field(L, 200, 166, 184, 2, 1, now); field(440, R, 166, 200, 4, 1, now); [[52, 250], [128, 262], [204, 250], [280, 262]].forEach(([x, y], n) => heap(x, y, 70, 38 * ramp(a, n * 0.12, n * 0.12 + 0.5))); glow(hx, 238, 60, 0.75 * ramp(s, 2.2, 3.4) * (1 - k * 0.6), GOLD); heap(hx, 250, 72, 40 * ramp(a, 0.5, 1) * (1 - k * 0.8)); carriers((t) => [lerp(hx - 8, 322, t) + Math.sin(t * 6) * 6, lerp(242, 184, t)], 6, now * 0.12, { a: ramp(s, 3, 3.8) }); joseph(166, 212, now, 1.4); egy(190, 216, 4.4); egy(144, 218, 4.4);
    },
    store({ s, now }) {
      // 河边一座座城，粮仓一个个满起来；城门口有人拿着长矛看守；天上七个暗红的日头，是要熬的七年
      const k = ramp(s, 0.2, 5.6); sky(1); for (let n = 0; n < 7; n++) fade(ramp(s, 3 + n * 0.4, 4 + n * 0.4) * 0.9, () => { const x = 74 + n * 42, y = 66 - Math.sin((n / 6) * Math.PI) * 20; glow(x, y, 26, 0.4, '214,110,76'); ell(x, y, 8, 8); fill('#b8563c'); ink('240,170,120', 1, 1.1); }); far(120, 0.6); earth(130, '#2a2736', SAND, 0.5); nile(138, 160, now); [[64, 196, 0.64, 0], [336, 196, 0.64, 0.25], [200, 252, 1, 0.45], [-110, 200, 0.7, 0.1], [510, 200, 0.7, 0.3]].forEach(([x, y, z, t]) => { const f = ramp(k, t, t + 0.55); glow(x, y - 30 * z, 100 * z, 0.35 * f, STRAW); storeCity(x, y, z, 1, f); for (const e of [-1, 1]) { const u = x + e * 36 * z, v = y + 10 * z, w = u + e * 8 * z; seg(w, v + 9 * z, w, v - 28 * z, WOOD, 1, 2 * z); path([[w - 3 * z, v - 27 * z], [w, v - 37 * z], [w + 3 * z, v - 27 * z]]); g.closePath(); fill('#c8803c'); ink('255,226,170', 1, 0.8); egy(u, v, 5 * z); } });
    },
    spirit({ s, now }) {
      // 臣仆围成半圈，都朝约瑟这边；他身上有一团从上面来的光；法老从王座上下来，走近他
      const k = ramp(s, 0.6, 5), x = lerp(318, 252, k), y = lerp(150, 224, ramp(k, 0, 0.6)); hall(now, { lit: 0.9 }); throne(318, 200, 1.35); glory(140, 206, 0.35 + 0.65 * k, now, 64); for (let n = 0; n < 15; n++) { const a = -0.2 + (n / 14) * 3.5, r = lerp(1.35, 1, k); egy(140 + Math.cos(a) * 116 * r, 226 + Math.sin(a) * 46 * r, 4.2); } joseph(140, 226, now, 1.8); king(x, y, 1.75); if (k > 0.3) prints((t) => [lerp(312, x + 10, t), 244], k, CROWN, 1, 0.2);
    },
    second({ s, now }) {
      // 高的王座上是法老，低一级的椅子上现在坐着约瑟；底下满殿的光一齐低下去
      const k = ramp(s, 0.4, 3), b = ramp(s, 2.6, 5.4), X = 122; hall(now, { lit: 1.2 }); glow(X, 180, 80, 0.5 * k, GOLD); throne(262, 206, 1.6); king(262, 148, 2); chair(X); joseph(lerp(40, X, k), lerp(236, 160, k) - Math.sin(Math.PI * k) * 10, now, 1.6); for (let n = 0; n < 44; n++) { const u = RND[n]; egy(-160 + ((n * 0.618) % 1) * 720, lerp(222 + u * 26, 252 + u * 28, b), 4, 1 - 0.2 * b); }
    },
    gifts({ s, now }) {
      // 近看：印戒从法老那边移到约瑟这边；架上是细麻衣；金链挂到他的光下面
      const a = ramp(s, 0.3, 2.8), b = ramp(s, 2.4, 4.4), c = ramp(s, 4.2, 6.6); hall(now, { lit: 1.1, base: 230, top: 20, w: 36 }); veil(0.35); king(334, 150, 2.4); linen(200, 116, 1.3, now, 0.15 + 0.85 * b); joseph(72, 160, now, 2.3); chain(lerp(250, 72, c), lerp(110, 162, c) - Math.sin(Math.PI * c) * 40, 26, ramp(s, 3.8, 4.4)); signet(lerp(306, 76, a), lerp(178, 252, a) - Math.sin(Math.PI * a) * 70, 1.5, lerp(0.5, -0.12, a));
    },
    chariot({ s, now }) {
      // 队伍从宫门前走过：法老的车在前，约瑟的车是第二辆；前面有人喊，路边的光都低下去
      const k = ramp(s, 0, 6.4), X = lerp(-110, 66, k), t = k < 0.99 ? s * 9 : 0.6; day(0.6); far(150, 0.6); pylon(76, 172, 0.74); palm(200, 174, 60, 0.9); palm(356, 176, 66, 0.9); palm(-90, 176, 60, 0.8); earth(172, '#3a3040', SAND, 0.6); for (let n = 0; n < 34; n++) { const x = -190 + ((n * 0.618) % 1) * 800, d = ramp(X + 150 - x, 0, 90); egy(x, lerp(180, 191, d) + (n % 3) * 4, 3.8, 1 - 0.25 * d); } const [jx, jy] = chariot(X, 256, 0.92, t, 1); lord(jx, jy + 4, now, 1.5); const [kx, ky] = chariot(X + 208, 232, 0.72, t + 1, 1, ['#8a93b0', '240,246,255', '110,190,190']); king(kx, ky + 4, 1.2); const cx = X + 188; egy(cx, 262, 5); say(cx + 6, 256, -0.3, now, EGYPT, 1, 46, 10, 0.4); say(cx + 2, 254, -1.4, now, EGYPT, 1, 40, 10, 0.4); for (let n = 0; n < 9; n++) { const q = (now * 0.9 + n / 9) % 1; if (k < 0.99) glow(X - 30 - q * 70, 252 - q * 10, 8 + q * 14, 0.3 * (1 - q), SAND); }
    },
    wed({ s, now }) {
      // 安城：两根方尖石碑，拜太阳的庙；祭司的女儿从庙门走出来，走到约瑟身边
      const k = ramp(s, 0.4, 5), ob = (x, y, h) => { quad([[x - 9, y], [x - 6, y - h], [x + 6, y - h], [x + 9, y]], '#3a3650', GOLD, 1, 1.4); quad([[x - 6, y - h], [x, y - h - 13], [x + 6, y - h]], '#e8b850', '255,240,190', 1, 1.2); box(x - 14, y - 5, 28, 5, '#33385c', GOLD, 1, 1.1); seg(x - 1, y - 6, x - 1, y - h, GOLD, 0.3, 0.9); }; day(0.75); sun(200, 26, 15, now); far(160, 0.6); earth(178, '#3a3040', SAND, 0.6); pylon(200, 184, 0.84); ob(60, 196, 128); ob(340, 196, 128); palm(-60, 184, 60, 0.8); palm(470, 184, 60, 0.8); glow(200, 150, 40, 0.4, ASENATH); egy(240, 194, 6); seg(249, 180, 249, 204, WOOD, 1, 2.4); egy(258, 200, 3.6); egy(160, 200, 3.6); const x = lerp(200, 218, k), y = lerp(176, 240, k); prints((t) => [lerp(200, x, t), lerp(188, y + 9, t)], k, ASENATH, 1, 0.14); glow(192, 236, 80, 0.55 * ramp(s, 4, 6.4), GOLD); one(x, y, ASENATH, 8.4, 1, now); lord(lerp(60, 176, ramp(s, 0.2, 3.6)), 238, now, 1.6);
    },
    tour({ s, now }) {
      // 从高处看埃及：一条河从远处弯过来，两岸一座座城；金光沿河走，走到哪座，哪座就亮
      const k = ramp(s, 0.2, 6.8), RV = (u) => [200 + Math.sin(u * 4.4 + 0.5) * 60 * (0.35 + u), lerp(5, 34, u)], Y = (u) => 96 + 190 * u; sky(1); far(94, 0.8); g.fillStyle = '#3a3036'; g.fillRect(L - 300, 94, R - L + 600, 700); for (let n = 1; n < 9; n++) seg(L, 94 + n * n * 2.8, R, 94 + n * n * 2.8, SAND, 0.12, 0.7); const E = (w0) => { const l = [], r = []; for (let u = 0; u <= 1.2; u += 0.04) { const [c, w] = RV(u); l.push([c - w * w0, Y(u)]); r.unshift([c + w * w0, Y(u)]); } return [...l, ...r]; }; quad(E(3.1), '#2f4a36', '130,180,120', 0.7, 1); quad(E(1), '#24508c', LAMP, 1, 1.3); for (let n = 0; n < 30; n++) { const u = n / 28, [c, w] = RV(u); seg(c - w * 0.6, Y(u), c + w * (0.1 + 0.4 * Math.sin(now + n)), Y(u), LAMP, 0.4, 0.8); }
      const T = [[0.98, -1], [0.84, 1], [0.68, -1], [0.54, 1], [0.41, -1], [0.29, 1], [0.18, -1]], pos = ([u, e]) => { const [c, w] = RV(u); return [c + e * (w * 2 + 62 * (0.25 + u)), Y(u) - 8]; }, q = Math.min(1, k) * 6; for (let n = 6; n >= 0; n--) { const [x, y] = pos(T[n]), z = 0.18 + T[n][0] * 0.42, a = ramp(q, n - 0.25, n + 0.2); glow(x, y - 12 * z, 90 * z, 0.6 * a, GOLD); storeCity(x, y, z, 1, a); } const W = (t) => { const m = Math.min(5, Math.floor(t * 6)), v = t * 6 - m, A = pos(T[m]), C = pos(T[m + 1]); return [lerp(A[0], C[0], v), lerp(A[1], C[1], v) + 9]; }; prints(W, k, GOLD, 0.9, 0.014); const [x, y] = W(k); lord(x, y - 5, now, lerp(1.5, 0.75, k));
    },
    plenty({ s, now }) {
      // 近看田里：麦子又高又密，一捆捆扎起来，筐子满得往外掉
      const k = ramp(s, 0.2, 6); day(0.7); sun(66, 44, 11, now); far(118, 0.6); g.fillStyle = '#3a3a2e'; g.fillRect(L - 300, 118, R - L + 600, 700); field(L, R, 158, 206, 5, 1, now, 0, 40); g.fillStyle = '#3a3228'; g.fillRect(L - 300, 212, R - L + 600, 400); seg(L, 212, R, 212, SAND, 0.6, 1); for (let n = 0; n < 14; n++) { const x = -260 + ((n * 0.618) % 1) * 920, y = 244 + RND[n + 40] * 12, a = ramp(k, n / 18, n / 18 + 0.2); straw(x, y, 1 + RND[n] * 0.3, a, (RND[n + 9] - 0.5) * 0.3); if (a > 0.02) for (let m = -3; m <= 3; m++) ear(x + m * 4, y - 34, m * 0.16, 0.4, 1, a); } for (const [x, t] of [[112, 0.2], [206, 0.45], [296, 0.7]]) { const a = ramp(k, t, t + 0.3); basket(x, 276, 1.7, '#d8ac54'); heap(x, 257, 38, 24 * a); if (a > 0.5) for (let m = 0; m < 9; m++) { ell(x - 26 + RND[m + 60] * 54, 274 + RND[m + 80] * 8, 2.2, 1.4, m); fill('#f0ce7c'); } } for (const [x, y] of [[156, 236], [250, 240], [66, 240]]) egy(x, y, 4.6); lord(354, 246, now, 1.4);
    },
    gather({ s, now }) {
      // 一座城在中间，四周的田一块块收割完，扛粮的人从四面走进这座城
      const k = ramp(s, 0.2, 6); day(0.45); far(96, 0.6); g.fillStyle = '#35352f'; g.fillRect(L - 300, 96, R - L + 600, 700); [[-160, 40, 118, 158, 4, 0.1], [300, 440, 118, 158, 4, 0.25], [-200, 70, 220, 272, 5, 0.45], [330, 620, 220, 272, 5, 0.6], [470, 760, 118, 162, 4, 0.2], [-420, -230, 118, 272, 9, 0.3]].forEach(([x0, x1, y0, y1, rows, t]) => { quad([[x0 - 6, y0 - 12], [x1 + 6, y0 - 12], [x1 + 12, y1 + 5], [x0 - 12, y1 + 5]], '#40452f', '150,170,110', 0.7, 1); field(x0, x1, y0, y1, rows, 1, now, 0, lerp(24, 5, ramp(k, t, t + 0.35))); }); glow(190, 170, 140, 0.45 * k, STRAW); storeCity(190, 196, 1.12, 1, 0.1 + 0.9 * k); for (const [A, C, n] of [[[-60, 172], [170, 208], 9], [[400, 172], [212, 208], 9], [[40, 264], [178, 214], 7], [[360, 266], [204, 214], 7]]) carriers((t) => [lerp(A[0], C[0], t), lerp(A[1], C[1], t) + Math.sin(t * 7) * 4], n, now * 0.09); lord(190, 252, now, 1.5);
    },
    sand({ s, now }) {
      // 谷堆越堆越高，高过城墙，一道道像海边的沙丘；记数的石子排了几排，后来不排了，撒了一地
      const k = ramp(s, 0.2, 6), H = ramp(k, 0.1, 1), pts = []; sky(0.9); K.dawn(0.4); far(150, 0.5); earth(160, '#33323a', SAND, 0.5); storeCity(66, 176, 0.62, 1, 1); storeCity(-120, 178, 0.62, 1, 1); for (const [x, w, h, t] of [[430, 420, 120, 0.1], [240, 320, 132, 0], [560, 300, 96, 0.2], [640, 460, 140, 0.1], [-260, 320, 90, 0.2]]) heap(x, 214, w, h * ramp(H, t, t + 0.75)); for (let x = L; x <= R; x += 8) pts.push([x, 212 + Math.sin(x * 0.024) * 6 + Math.sin(x * 0.061 + 1) * 2.4]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#8a6a34'); for (let n = 0; n < 7; n++) { path(pts.map(([x, y]) => [x + n * 13, y + n * 9 + (n ? Math.sin(x * 0.03 + n) * 3 : 0)])); ink('255,226,158', n ? 0.42 : 1, n ? 0.9 : 1.5); } for (let n = 0; n < 150; n++) { ell(L + RND[n] * (R - L), 222 + RND[n + 200] * 64, 1.8, 1.1, n); fill(n % 3 ? 'rgba(250,216,140,0.9)' : 'rgba(255,242,204,0.9)'); }
      const z = ramp(s, 3.4, 5.4); for (let n = 0; n < 40; n++) { const a = ramp(s, n * 0.05, n * 0.05 + 0.2); if (a > 0) { ell(lerp(44 + (n % 10) * 9, 30 + RND[n + 300] * 130, z), lerp(236 + Math.floor(n / 10) * 9, 226 + RND[n + 340] * 50, z), 3.2 * a, 2.4 * a); fill('#e6ecfa'); ink('90,100,130', 1, 0.8); } } egy(156, 238, 5); lord(190, 236, now, 1.6);
    },
    sons({ s, now, B }) {
      // 灯下的屋子，摇篮里一个孩子；窗外远处父家的帐篷淡了下去。后来又一个摇篮，旁边那棵种在罐里的葡萄长起来，结满了果子
      const b = B.p.b ? ramp(s, 0.4, 2.6) : 0, old = B.p.b ? 0 : 1 - ramp(s, 2.6, 6); manor(now, { warm: 1.1 }); box(60, 82, 146, 82, '#5a4a48', SAND, 0.7, 1); { const q = g.createLinearGradient(0, 88, 0, 158); q.addColorStop(0, '#0c1430'); q.addColorStop(1, '#2a3c68'); box(66, 88, 134, 70, q, SAND, 1, 1.2); } g.save(); g.beginPath(); g.rect(66, 88, 134, 70); g.clip(); for (let n = 0; n < 12; n++) { ell(70 + RND[n] * 126, 92 + RND[n + 20] * 26, 0.9, 0.9); fill('#dfe7fb'); } g.fillStyle = '#22263e'; g.fillRect(60, 142, 150, 30); seg(60, 142, 210, 142, PALE, 0.6, 1); fade(old, () => { for (const [x, y, z] of [[100, 150, 0.56], [146, 146, 0.5], [178, 152, 0.56]]) { glow(x, y - 6, 34, 0.9); longTent(x, y, z * 1.15, 1); } }); g.restore();
      if (B.p.b) { const q = cl(s / 6); at(330, 206, 0, () => { g.scale(0.56, 0.56); g.translate(-200, -250); vineTree(ramp(q, 0, 0.5), ramp(q, 0.3, 0.7), 0, ramp(q, 0.7, 1), ramp(q, 0.55, 0.9), now); }); pot(330, 252, 50); } else stand(330, 214, 1.15, now, 1); const X = lerp(200, 104, b); glow(X, 224, 80, 0.5, GOLD); nest(X, 236, now, B.p.b ? 1 : ramp(s, 0.3, 2)); if (b > 0.02) { glow(210, 224, 80, 0.5 * b, GOLD); fade(b, () => nest(210, 236, now, 1)); } lord(lerp(286, 274, b), 246, now, 1.5); one(lerp(116, 36, b), 230, ASENATH, 7.4, 1, now);
    },
    turns({ s, now }) {
      // 从右往左，田一片片枯了、地裂开；左边埃及的城里还亮着，粮仓是满的
      const k = ramp(s, 0.2, 6), edge = lerp(700, 176, k); day(0.65); sun(330, 44, 14, now); far(130, 0.7); earth(140, '#3a3036', SAND, 0.6); { const q = g.createLinearGradient(edge - 50, 0, edge + 60, 0); q.addColorStop(0, 'rgba(110,72,56,0)'); q.addColorStop(1, `rgba(110,72,56,${0.35 * k})`); g.fillStyle = q; g.fillRect(edge - 50, 140, 1300, 500); } field(L, edge - 16, 212, 270, 5, 1, now); field(Math.max(188, edge), R, 176, 270, 7, 0.9, now, 1); cracks(156, 284, k, Math.max(180, edge)); wind(0.7 * k, now, 70, 250); glow(84, 166, 130, 0.35 + 0.35 * k, GOLD); storeCity(84, 192, 0.9, 1, 1); storeCity(-120, 194, 0.8, 1, 1); palm(-20, 190, 56, 0.9); lord(84, 226, now, 1.4); egy(58, 230, 4); egy(110, 230, 4); for (const [x, y] of [[260, 196], [318, 214], [366, 190], [470, 204], [560, 214]]) { longTent(x, y, 0.62, 0.2); folk(x + 24, y + 8, 0.7, 3.2); }
    },
    cry({ s, now }) {
      // 宫门前满地是人，举着空筐空罐；法老往右边一指，人群就往约瑟的粮城那边去
      const k = ramp(s, 3, 7); day(0.5); far(140, 0.6); earth(150, '#3a3036', SAND, 0.6); cracks(200, 286, 1); pylon(70, 168, 0.86); king(70, 150, 1.5); glow(326, 160, 90, 0.35 + 0.4 * k, GOLD); storeCity(326, 176, 0.72, 1, 1); lord(326, 196, now, 1.35); say(82, 146, 0.04, now, CROWN, ramp(s, 2.4, 3.4), 130, 16, 0.2); for (let n = 0; n < 40; n++) { const v = (n * 0.618) % 1, t = cl(k * 1.5 - RND[n + 60] * 0.5), x = lerp(-70 + v * 270, 232 + v * 170, t), y = lerp(196 + RND[n + 10] * 82, 218 + RND[n + 10] * 54, t); egy(x, y, 4); if (n % 4 === 0) basket(x + 11, y + 8, 0.62, '#1c1418'); else if (n % 4 === 2) pot(x + 10, y + 8, 13, 0.9); if (n % 5 === 0 && k < 0.6) say(x, y - 4, -1.57 - (x - 70) * 0.004, now + n, EGYPT, 1 - k, 30, 8, 0.3); }
    },
    open({ s, now }) {
      // 近看粮仓：封着的门一扇扇打开，谷子流出来，堆在地上；人排着队，放下银子，背走口袋
      day(0.4); far(120, 0.5); earth(134, '#3a3036', SAND, 0.6); [[58, 0], [152, 0.8], [246, 1.6], [340, 2.4], [-60, 0.4], [-170, 1], [456, 1.4], [570, 2]].forEach(([x, t]) => { const a = ramp(s, 0.4 + t, 2 + t), c = ramp(s, 1 + t, 5 + t * 0.8); glow(x, 170, 70, 0.4 * a, STRAW); silo(x, 206, 1.9, 1 - c * 0.3); box(x - 9, 184, 18, 22, '#e8b850', '255,226,158', 1, 1.3); if (a < 0.99) box(x - 9, 184, 18, 22 * (1 - a), '#5e4430', '214,166,108', 1, 1.2); if (a > 0.3) for (let n = 0; n < 9; n++) { const q = (now * 1.1 + n / 9) % 1; ell(x + Math.sin(n * 4) * 6 * (0.5 + q), lerp(196, 214, q), 1.7, 2.4); fill('#ffe29e'); } heap(x, 220, 56, 26 * c); }); carriers((t) => [lerp(-90, 480, t), 260 + Math.sin(t * 9) * 5], 17, now * 0.05, { r: 4.4, z: 0.62, a: ramp(s, 2, 4) }); lord(200, 234, now, 1.5); for (let n = 0; n < 12; n++) { const a = ramp(s, 3 + n * 0.2, 3.4 + n * 0.2); if (a > 0) { ell(228 + RND[n] * 28, 240 - RND[n + 30] * 8, 4 * a, 2.7 * a); fill('#cfd8ea'); ink('110,122,156', 1, 0.8); } }
    },
    all({ s, now }) {
      // 埃及在中间，粮仓亮着；四面八方的人都来：驴队、纸草船，还有走路的；右边远处，另有十点蓝白的光正走过来
      const k = ramp(s, 0, 6.8), m = k < 0.98 ? s * 5 : 0, go = (x0, x1, y0, y1) => [lerp(x0, x1, k), lerp(y0, y1, k)]; day(0.35); far(112, 0.7); earth(120, '#3a3036', SAND, 0.6); cracks(130, 284, 0.8); nile(142, 160, now); for (const [x0, x1] of [[-140, 54], [-240, -50], [560, 356]]) { const x = lerp(x0, x1, k); reedBoat(x, 154, 0.7, now + x1); folk(x, 144, 1, 3.4); } glow(186, 170, 150, 0.6, GOLD); storeCity(186, 200, 1.05, 1, 1); lord(186, 222, now, 1.6); for (const x of [146, 228]) heap(x, 222, 40, 16);
      for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1; const [x, y] = go(190 + e * (330 + RND[n] * 160), 190 + e * (80 + RND[n] * 90), 236 + RND[n + 40] * 44, 232 + RND[n + 40] * 32); folk(x, y, 0.95, 3.4); } { const [x, y] = go(-150, 52, 268, 246); donkey(x, y, 0.78, m + 2, 1, 1); folk(x + 46, y - 4, 1, 4); folk(x - 38, y - 2, 1, 4); } { const [x, y] = go(-40, 118, 296, 272); donkey(x, y, 0.7, m, 1, 1); folk(x + 38, y - 4, 1, 4); } { const [x, y] = go(520, 290, 292, 272); donkey(x, y, 0.7, m + 1, 1, -1); folk(x - 38, y - 4, 1, 4); } { const [x, y] = go(620, 364, 262, 250); donkey(x, y, 0.7, m + 2, 1, -1); } prints((t) => [lerp(R, 380, t), 196 + Math.sin(t * 8) * 3], 1, LAMP, 0.9, 0.02); for (let n = 0; n < 10; n++) folk(lerp(560, 300, k) + n * 9.5, 187 + (n % 3) * 4 + Math.sin(n * 2) * 2, 1, 3.6);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
