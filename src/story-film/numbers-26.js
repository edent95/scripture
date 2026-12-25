// 《民数记》第 26 章故事版的画面：瘟疫过后在摩押平原再数一次；一点小光 = 一千人，每支派照这一章的数目画。
// 摩西 金加一根杖，以利亚撒 浅橙，亚伦 橙，米利暗 粉，约书亚 蓝，迦勒 浅橙 CALEB，利未人 淡紫，十二支派照第 1 章的颜色；五个女儿 FIVE（第 27 章同用）。
// 死 = 光灭了只剩一圈。上帝没有样子，只有光。
import { L, LAMP, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, MIRIAM, SAND, STRAW } from './legacy/exodus-1.js';
import { JOSHUA } from './legacy/exodus-17.js';
import { CALEB } from './legacy/judges-1.js';
import { LEVI, TRIBES } from './numbers-1.js';
import { ELEAZAR } from './numbers-19.js';
import { roadProps } from './legacy/numbers-21.js';

/** 西罗非哈的五个女儿：玛拉、挪阿、曷拉、密迦、得撒 */
export const FIVE = ['255,150,160', '255,214,120', '150,224,170', '140,200,255', '214,164,250'];
const RND = (() => { const r = seeded(2626); return Array.from({ length: 1400 }, () => r()); })();
/** 这一章的数目（千人），次序同 TRIBES */
const NOW = [43.73, 22.2, 40.5, 76.5, 64.3, 60.5, 32.5, 52.7, 45.6, 64.4, 53.4, 45.4];

export const BEATS = [
  ['瘟疫过后，耶和华对摩西', 'told', 7.5], ['要数的是二十岁以上', 'plains', 8],
  ['先数流便支派', 'reuben', 7.5], ['这一族里出过大坍', 'chasm', 8], ['可拉的儿子们却没有死', 'spared', 7],
  ['西缅人有二万二千二百', 'simeon', 8], ['迦得人有四万零五百', 'gad', 7],
  ['珥和俄南死在迦南地', 'judah', 8], ['以萨迦有六万四千三百人', 'pair', 7.5],
  ['约瑟的后代分成玛拿西', 'manasseh', 7.5], ['有一个人叫西罗非哈', 'five', 8], ['以法莲有三万二千五百人', 'ephraim', 7],
  ['便雅悯有四万五千六百人', 'benjamin', 6.5], ['但支派只有一个大家族', 'dan', 7.5], ['亚设有五万三千四百人', 'serah', 7.5], ['拿弗他利有四万五千四百人', 'naphtali', 6.5], ['加起来，以色列人一共', 'total', 9],
  ['人多的，你要多给他产业', 'share', 8], ['不过地要用抽签来分', 'lots', 8],
  ['利未人另外数', 'levites', 8], ['暗兰和约基别生了亚伦', 'house', 6.5], ['亚伦有四个儿子', 'four', 7.5],
  ['没有一个是当年在西奈旷野数过的', 'anew', 8], ['因为耶和华说过，那一代人', 'two', 8.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, light, path, seg, sky } = K, W = roadProps(K), { cloud, dark, earth, fade, far, fire, frontView, glow, graves, heap, longTent, mass, mount, moses, one, plant, pot, river, shape, sheep, shrine, shrub, spark, spent, spot, tongue, town, words } = W;
  const ridge = (y, n = 5, seed = 0, c = '#26253f') => { for (let m = 0; m < n; m++) mount(L + ((m + 0.5 + (RND[m + seed] - 0.5) * 0.5) / n) * (R - L), y + 2, 90 + RND[m + seed + 9] * 60, 30 + RND[m + seed + 18] * 34, c); };
  /** 第 i 支派按这次的数目聚成一堆 */
  const tribe = (i, x, y, q, now, k = 1.5, o = {}) => heap(x, y, i, q, { k, now, n: NOW[i], ...o });
  const plain = (y, d = 0.3, c = '#2d2636') => { sky(1 - d * 0.6); dawn(d); far(y - 6, 0.5); earth(y, c, SAND, 0.6); };
  /** 一块分到的地：不规则的四边，四角各一块界石，里头是青苗 */
  const plot = (P, c, q, seed) => { if (q <= 0) return; fade(q, () => { path(P); g.closePath(); fill(dark(c, 0.3)); ink(c, 0.95, 1.6); const big = P[1][0] - P[0][0] > 120, n = big ? 7 : 4, w = big ? 14 : 5; for (let m = 0; m < n; m++) for (let u = 0; u < w; u++) { const a = (u + 0.6 + RND[m * 9 + u + seed] * 0.4) / (w + 0.6), b = (m + 0.7) / (n + 0.2), x = lerp(lerp(P[0][0], P[1][0], a), lerp(P[3][0], P[2][0], a), b), y = lerp(lerp(P[0][1], P[1][1], a), lerp(P[3][1], P[2][1], a), b); for (const e of [-1, 0, 1]) seg(x, y, x + e * 2.4, y - 5 * q, '140,196,120', 0.9, 1); } for (const [x, y] of P) { ell(x, y - 1, 5, 4); fill('#6a6070'); ink('214,204,200', 1, 1.1); } }); };
  /** 裂开的地：w 裂口有多宽 0–1 */
  const gash = (y, w) => { const T = [[-60, -4], [-10, 3], [34, -9], [90, 2], [140, -12], [196, 0], [244, -10], [300, 4], [356, -6], [410, 3], [470, -3]], hw = (x) => 34 * w * Math.max(0, 1 - Math.abs((x - 205) / 270) ** 2); path([...T.map(([x, d]) => [x, y + d - hw(x)]), ...[...T].reverse().map(([x, d]) => [x + 9, y + d + hw(x) * 0.9])]); g.closePath(); fill('#07060d'); ink('226,150,96', 0.4 + 0.6 * w, 1.6); if (w > 0.1) glow(205, y + 8, 90, 0.3 * w, '200,60,40'); };
  return {
    told: ({ s, now }) => {
      // 营外新添的石头堆；光落下来，落在摩西和以利亚撒身上
      const a = ramp(s, 0.4, 3.4); plain(128, 0.15); for (const [x, y, k] of [[42, 178, 0.8], [100, 156, 0.6], [334, 172, 0.8], [386, 154, 0.6], [-60, 166, 0.6], [470, 164, 0.6], [560, 154, 0.5], [-170, 156, 0.5]]) graves(x, y, k); glow(200, 26, 190, 0.7 * a, CORE); glow(206, 214, 130, 0.45 * a, CORE); words(200, 30, 206, 206, now, CORE, a, 24, 34); moses(172, 216, 2.4); one(244, 218, ELEAZAR, 10, 1, now);
    },
    plains: ({ s, now }) => {
      // 约旦河这边是一排排帐篷，对岸是耶利哥；能打仗的人一个个走出来站到前面
      const q = ramp(s, 0.4, 7); plain(110, 0.5); ridge(112, 6, 6); town(74, 132, 0.62, { now }); for (const [x, y] of [[20, 138], [132, 136], [150, 132], [-60, 138], [-130, 134]]) plant('fig', x, y, 0.5, now); river([[L, 158], [-120, 152], [60, 160], [230, 150], [420, 156], [R, 150]], 12, now); for (const [x, y, k] of [[60, 190, 0.6], [140, 184, 0.54], [224, 188, 0.6], [306, 182, 0.54], [386, 190, 0.6], [-40, 188, 0.6], [470, 186, 0.6], [560, 190, 0.6], [-140, 190, 0.6], [660, 188, 0.6]]) longTent(x, y, k, 0.7, 1); for (let n = 0; n < 90; n++) { const x0 = -60 + RND[n] * 520, z = ramp(q, RND[n + 90] * 0.6, RND[n + 90] * 0.6 + 0.4); spark(lerp(x0, 40 + RND[n + 180] * 320, z), lerp(196, 224 + RND[n + 270] * 40, z), 3.4 * (0.4 + 0.6 * z), LAMP, 0.3 + 0.7 * z); }
    },
    reuben: ({ s, now }) => {
      // 四个家族从四顶帐篷出来，合成一片
      const q = ramp(s, 0.2, 7); plain(122, 0.25); for (const [n, x] of [48, 146, 252, 352].entries()) { longTent(x, 164 - (n % 2) * 8, 0.8, 0.8, 1); } glow(200, 222, 110, 0.4 * q, TRIBES[0].c); for (let m = 0; m < 44; m++) { const [u, v] = spot(m, 44, 5), t = m % 4, z = ramp(q, (m / 44) * 0.5, (m / 44) * 0.5 + 0.5), x0 = [48, 146, 252, 352][t]; spark(lerp(x0 + (RND[m] - 0.5) * 40, 200 + u * 84, z), lerp(178 + RND[m + 50] * 8, 224 + v * 32, z), 4.2, TRIBES[0].c); }
    },
    chasm: ({ s, now }) => {
      // 地裂开了口，帐篷和人的光往里掉；旁边一片火
      const w = ramp(s, 0.6, 3), f = ramp(s, 2, 5.6), e = ramp(s, 4, 7); sky(1); far(122, 0.4); earth(128, '#2b2029', SAND, 0.6); for (const [x, y, k] of [[46, 160, 0.6], [350, 158, 0.6], [450, 164, 0.7], [-60, 166, 0.7]]) longTent(x, y, k, 0.5, 1); gash(206, w); g.save(); g.beginPath(); g.rect(L, -100, R - L, 316); g.clip(); for (const [n, x] of [130, 224, 300].entries()) { const d = ramp(f, n * 0.12, 0.55 + n * 0.15); if (d < 1) at(x, 196 + d * 40, (n - 1) * 0.3 * d, () => { fade(1 - d ** 3, () => longTent(0, 0, 0.8, 1 - d, 1)); }); } g.restore(); for (let n = 0; n < 24; n++) { const x = 70 + RND[n] * 270, d = ramp(f, RND[n + 30] * 0.5, 0.5 + RND[n + 30] * 0.5); spark(x, 190 + RND[n + 60] * 8 + d * 18, 3.8 * (1 - 0.4 * d), TRIBES[0].c, 1 - d); } if (e > 0) fade(e, () => { for (let n = 0; n < 15; n++) fire(L + ((n + 0.2 + RND[n] * 0.6) / 15) * (R - L), 266 + RND[n + 60] * 8, 0.9 + RND[n + 5] * 0.7, now + n * 1.7, e); }); glow(200, 270, 190, 0.35 * e, '255,130,70');
    },
    spared: ({ s, now }) => {
      // 地合上了，只剩一道缝；缝边几点光还亮着，慢慢往有天光的那边走
      const q = ramp(s, 0.6, 6.6); sky(0.7); dawn(0.3 + 0.5 * q); far(126, 0.5); glow(340, 128, 130, 0.5 * q, '255,206,140'); earth(132, '#32283a', SAND, 0.6); gash(212, 0.02 + 0.3 * (1 - ramp(s, 0, 1.6))); for (let n = 0; n < 6; n++) { const x = lerp(92 + n * 20, 232 + n * 22, q), y = lerp(240 + RND[n] * 12, 182 - n * 5 + RND[n + 9] * 14, q); glow(x, y, 24, 0.4, LEVI); light(x, y, 6.4, LEVI, 1); }
    },
    simeon: ({ s, now }) => {
      // 原来的一大片光一点点灭了，剩下的往中间靠，还不到一半
      const f = ramp(s, 1, 6.8), c = TRIBES[1].c; plain(122, 0.12); for (const [x, y, k] of [[56, 156, 0.6], [340, 154, 0.6], [440, 160, 0.7], [-50, 160, 0.7]]) longTent(x, y, k, 0.6 - 0.4 * f, 1); glow(200, 212, 120, 0.4 * (1 - 0.5 * f), c); for (let m = 58; m >= 0; m--) { const [u, v] = spot(m, 59, 30), x = 200 + u * 128, y = 212 + v * 48, stay = m < 22, d = stay ? 0 : ramp(f, RND[m] * 0.7, RND[m] * 0.7 + 0.3); if (d < 1) spark(x, y, 4.2, c, 1 - d); if (d > 0) spent(x, y, 4, d * 0.75); }
    },
    gad: ({ s, now }) => {
      // 傍晚羊群回来，迦得人从山坡那边一路走下来，聚成一片
      const q = ramp(s, 0.2, 6.6); plain(124, 0.6, '#363040'); mount(320, 126, 170, 60, '#2c2a46'); for (const [n, x] of [40, 74, 104, 60].entries()) sheep(x, 176 + n * 12, 0.62, now + n); tribe(2, 228, 220, q, now, 1.75, { from: [330, 132] });
    },
    judah: ({ s, now }) => {
      // 两点光早早灭了；另外三点越生越多，成了最大的一片
      const f = ramp(s, 0.2, 1.8), q = ramp(s, 1.8, 7.4), c = TRIBES[3].c; plain(118, 0.35); for (const [x, y] of [[36, 150], [94, 146], [-70, 150], [440, 150], [540, 146]]) plant('vine', x, y, 0.6, now); for (const [x, y] of [[44, 186], [86, 176]]) { one(x, y, c, 7, 1 - f, now); spent(x, y, 6.4, f); } glow(236, 212, 150, 0.5 * q, c); for (let m = 0; m < 77; m++) { const [u, v] = spot(m, 77, 60), z = ramp(q, (m / 77) * 0.7, (m / 77) * 0.7 + 0.3), o = [[196, 190], [244, 178], [288, 196]][m % 3]; if (m < 3 || z > 0) spark(lerp(o[0], 236 + u * 134, z), lerp(o[1], 214 + v * 50, z), m < 3 ? lerp(7, 4.4, z) : 4.4 * z, c); }
    },
    pair: ({ s, now }) => {
      // 两族隔着一条小沟，左边先聚，右边跟着聚
      plain(116, 0.3); ridge(118, 5, 40); river(Array.from({ length: 24 }, (_, n) => [203 + Math.sin(n * 0.62) * 8 + n * 0.2, 118 + n * 8]), 7, now); for (const [x, y] of [[40, 146], [110, 140], [290, 142], [366, 148], [-60, 150], [470, 148]]) longTent(x, y, 0.56, 0.8, 1); tribe(4, 96, 212, ramp(s, 0.1, 4), now, 1.42, { from: [70, 150] }); tribe(5, 306, 214, ramp(s, 2.6, 7), now, 1.42, { from: [330, 150] });
    },
    manasseh: ({ s, now }) => {
      // 一棵枝子分成两枝；玛拿西那一片从小长到大
      const q = ramp(s, 0.6, 7), c = TRIBES[7].c, e = TRIBES[6].c; plain(130, 0.3); shape([[200, 284], [196, 230, 202, 196], [168, 160, 120, 146]]); ink('60,42,40', 1, 9); shape([[200, 284], [196, 230, 202, 196], [168, 160, 120, 146]]); ink('176,128,92', 1, 5); shape([[202, 198], [236, 172, 292, 170]]); ink('60,42,40', 1, 8); shape([[202, 198], [236, 172, 292, 170]]); ink('176,128,92', 1, 4.4); glow(116, 128, 120, 0.4 * q, c); for (let m = 0; m < 53; m++) { const [u, v] = spot(m, 53, 80), z = m < 32 ? 1 : ramp(q, ((m - 32) / 21) * 0.75, ((m - 32) / 21) * 0.75 + 0.25); spark(116 + u * 96, 128 + v * 52, 4.4 * z, c, z); } glow(300, 160, 70, 0.3, e); for (let m = 0; m < 32; m++) { const [u, v] = spot(m, 32, 90); spark(302 + u * 62, 156 + v * 34, 3.6, e, 0.5); }
    },
    five: ({ s, now }) => {
      // 帐篷前，父亲的光灭成一圈；五种颜色的光一个个亮在旁边
      const f = ramp(s, 0.2, 2); sky(1); dawn(0.14); far(120, 0.4); earth(126, '#28222f', SAND, 0.5); glow(200, 176, 150, 0.4, '255,190,120'); longTent(200, 196, 2, 0.9, 1); one(200, 224, TRIBES[7].c, 9.6, 1 - f, now); spent(200, 224, 8.6, f); for (let n = 0; n < 5; n++) { const a = ramp(s, 1.8 + n * 0.8, 2.8 + n * 0.8), [x, y] = [[92, 218], [136, 244], [186, 256], [254, 246], [302, 220]][n]; glow(x, y, 34 * a, 0.5 * a, FIVE[n]); light(x, y, 8 * (0.3 + 0.7 * a), FIVE[n], a); }
    },
    ephraim: ({ s, now }) => {
      // 夜里的营，以法莲一片，比从前少了几点
      const f = ramp(s, 3.4, 6.6), q = ramp(s, 0, 3.2), c = TRIBES[6].c; plain(120, 0.08); W.moonAt(318, 60, 13, 0.6); for (const [x, y, k] of [[70, 160, 0.8], [180, 150, 0.7], [300, 158, 0.8], [420, 154, 0.7], [-50, 156, 0.8], [540, 160, 0.8]]) longTent(x, y, k, 0.7, 1); glow(200, 216, 120, 0.4 * q, c); for (let m = 0; m < 41; m++) { const [u, v] = spot(m, 41, 100), z = ramp(q, (m / 41) * 0.6, (m / 41) * 0.6 + 0.4), d = m < 33 ? 0 : f; spark(200 + u * 108 * z, 172 + (46 + v * 40) * z, 4.4 * z, c, z * (1 - d)); if (d > 0) spent(200 + u * 108, 218 + v * 40, 4, d * 0.7); }
    },
    benjamin: ({ s, now }) => {
      // 便雅悯人从左边走进来站定
      const q = ramp(s, 0, 6); plain(122, 0.45); ridge(124, 6, 70); for (const [x, y] of [[330, 148], [372, 154], [20, 150], [460, 150], [-90, 154]]) shrub(x, y, 0.8); glow(212, 210, 120, 0.35 * q, TRIBES[8].c); for (let m = 0; m < 46; m++) { const [u, v] = spot(m, 46, 120), z = ramp(q, (m / 46) * 0.5, (m / 46) * 0.5 + 0.5); spark(lerp(-40 - RND[m] * 130, 212 + u * 100, z), lerp(236 + (RND[m + 60] - 0.5) * 24, 212 + v * 42, z), 4.4, TRIBES[8].c); }
    },
    dan: ({ s, now }) => {
      // 只有一顶帐篷；从它门里出来的光却越来越多，铺满一地
      const q = ramp(s, 0.6, 7), c = TRIBES[9].c; plain(120, 0.2); glow(200, 150, 120, 0.4, '255,196,120'); longTent(200, 172, 1.5, 1, 1); for (let m = 0; m < 65; m++) { const [u, v] = spot(m, 65, 140), z = ramp(q, (m / 65) * 0.7, (m / 65) * 0.7 + 0.3); if (z > 0) spark(lerp(200, 200 + u * 176, z), lerp(168, 226 + v * 36, z), 4.4 * (0.5 + 0.5 * z), c); }
    },
    serah: ({ s, now }) => {
      // 亚设一片黄绿的光里，一点粉白的光亮起来，格外清楚
      const q = ramp(s, 0, 3.6), a = ramp(s, 3.4, 6), c = TRIBES[10].c; plain(124, 0.35, '#2f2f38'); for (const [x, y] of [[30, 152], [104, 146], [300, 148], [372, 154], [-60, 152], [460, 150], [560, 154]]) plant('fig', x, y, 0.66, now); for (let m = 0; m < 54; m++) { const [u, v] = spot(m + 4, 58, 160), z = ramp(q, (m / 54) * 0.6, (m / 54) * 0.6 + 0.4); spark(200 + u * 126, 216 + v * 44, 4.4 * z, c, z * (1 - 0.45 * a)); } glow(200, 214, 44 * a, 0.5 * a, '255,214,220'); if (a > 0) light(200, 214, 9 * a, '255,206,216', a);
    },
    naphtali: ({ s, now }) => {
      // 清早，拿弗他利人从右边坡上下来
      const q = ramp(s, 0, 6); sky(0.3); dawn(0.8); far(116, 0.6); earth(122, '#3a3440', SAND, 0.7); mount(400, 156, 330, 84, '#2e2c44'); mount(640, 156, 300, 70, '#2e2c44'); glow(180, 216, 120, 0.35 * q, TRIBES[11].c); for (let m = 0; m < 46; m++) { const [u, v] = spot(m, 46, 180), z = ramp(q, (m / 46) * 0.5, (m / 46) * 0.5 + 0.5); spark(lerp(330 + RND[m] * 130, 180 + u * 100, z), lerp(112 + RND[m + 60] * 34, 214 + v * 42, z), 4.4, TRIBES[11].c); }
    },
    total: ({ s, now }) => {
      // 十二片颜色在平原上合成一大片，天亮了
      const q = ramp(s, 0.4, 7.4); sky(1 - 0.8 * q); dawn(0.2 + 0.8 * q); far(106, 0.5); glow(200, 112, 190, 0.6 * q, '255,206,140'); earth(112, '#372f3c', SAND, 0.7); for (let i = 0; i < 12; i++) { const cx = lerp(-40, 440, ((i % 6) + 0.5) / 6), cy = i < 6 ? 146 : 214; for (let m = 0; m < NOW[i] * 0.9; m++) { const [u, v] = spot(m, NOW[i] * 0.9, i * 31), k = i * 70 + m, x1 = -120 + RND[k % 1400] * 640, y1 = 126 + RND[(k * 3 + 11) % 1400] * 140; spark(lerp(cx + u * 32, x1, q), lerp(cy + v * 24, y1, q), 2 + (lerp(cy, y1, q) - 110) * 0.012, TRIBES[i].c); } }
    },
    share: ({ s, now }) => {
      // 人多的一群，面前是一大块地；人少的一群，面前是一小块
      const q = ramp(s, 1.4, 5.6); plain(108, 0.6, '#3a3440'); ridge(110, 6, 90); plot([[34, 128], [218, 122], [lerp(120, 236, q), lerp(140, 206, q)], [16, lerp(140, 212, q)]], TRIBES[3].c, 0.25 + 0.75 * q, 0); plot([[288, 140], [362, 136], [lerp(340, 374, q), lerp(150, 186, q)], [282, lerp(150, 190, q)]], TRIBES[1].c, 0.25 + 0.75 * q, 60); tribe(3, 124, 240, 1, now, 1.24, { flat: 0.3 }); tribe(1, 326, 226, 1, now, 1.2, { flat: 0.36 });
    },
    lots: ({ s, now }) => {
      // 陶罐一斜，彩色的小石子一颗颗滚出来，各停在一块地上
      const a = ramp(s, 0.3, 1.8); plain(100, 0.5, '#352e3a'); const Q = [[70, 238], [128, 214], [118, 262], [184, 238], [196, 196], [248, 256], [262, 214], [306, 240], [330, 196], [356, 258], [250, 176], [366, 224]]; for (const [n, [x, y]] of Q.entries()) { const z = ramp(s, 1.4 + n * 0.4, 2.5 + n * 0.4), J = (m) => (RND[n * 9 + m] - 0.5) * 9; const M = [[x - 20 + J(0), y - 12 + J(1) * 0.4], [x + 21 + J(2), y - 11 + J(3) * 0.4], [x + 25 + J(4), y + 12 + J(5) * 0.4], [x - 26 + J(6), y + 11 + J(7) * 0.4]], W = z >= 1 ? TRIBES[n].c : SAND; path(M); g.closePath(); fill(z >= 1 ? dark(TRIBES[n].c, 0.42) : '#2b2531'); ink(W, z >= 1 ? 1 : 0.4, 1.3); for (let f = 1; f < 5; f++) seg(lerp(M[0][0], M[3][0], f / 5), lerp(M[0][1], M[3][1], f / 5), lerp(M[1][0], M[2][0], f / 5), lerp(M[1][1], M[2][1], f / 5), W, z >= 1 ? 0.55 : 0.2, 0.9); const X = lerp(104, x + 9 - (n % 3) * 8, z), Y = lerp(150, y + 3 - (n % 2) * 5, z) - Math.sin(Math.PI * z) * 16; if (z > 0) { path([[X - 5, Y + 1], [X - 2, Y - 4], [X + 4, Y - 3], [X + 5, Y + 2], [X, Y + 4]]); g.closePath(); fill(`rgba(${TRIBES[n].c},1)`); ink('60,40,50', 0.9, 1); } } at(74, 134, 1.2 * a, () => { shape([[-22, -30], [-20, -20, -30, -8], [-38, 14, -14, 30], [14, 30], [38, 14, 30, -8], [20, -20, 22, -30]]); g.closePath(); fill('#7c4c38'); ink('240,190,150', 1, 1.6); for (const y of [-8, 2]) { shape([[-31, y], [0, y + 8, 31, y]]); ink(STRAW, 0.7, 1.4); } for (const e of [-1, 1]) { shape([[e * 21, -24], [e * 40, -22, e * 32, -5]]); ink('240,190,150', 1, 3); } ell(0, -30, 22, 7); fill('#1a1018'); ink('255,216,176', 1, 1.6); for (let n = 0; n < 5; n++) { ell(-12 + n * 6, -29 + (n % 2) * 3, 3.6, 2.8); fill(dark(TRIBES[n * 2].c, 0.8)); } }); glow(84, 130, 60, 0.35 * a, CORE);
    },
    levites: ({ s, now }) => {
      // 会幕旁边，淡紫的光有大有小，连很小的也数在内
      const q = ramp(s, 0.4, 7); sky(1); dawn(0.2); far(108, 0.4); earth(114, '#2a2432', SAND, 0.5); glow(120, 130, 130, 0.4, CORE); shrine(frontView({ x: 118, y: 188, k: 10 }), now, { screen: 1 }); for (let m = 0; m < 46; m++) { const z = ramp(q, (m / 46) * 0.7, (m / 46) * 0.7 + 0.3), x = 24 + ((m * 0.618034) % 1) * 356, y = 214 + RND[m + 40] * 50, r = m % 3 === 0 ? 2.4 : 5; if (z > 0) light(x, y, r * z, LEVI, z); } for (const [x, y] of [[250, 176], [330, 170], [430, 180], [540, 172]]) longTent(x, y, 0.8, 0.8, 1);
    },
    house: ({ s, now }) => {
      // 一顶帐篷里两点大光，旁边先后亮起三点：米利暗、亚伦、摩西
      sky(1); far(130, 0.4); earth(136, '#28222f', SAND, 0.5); glow(200, 180, 160, 0.5, '255,190,120'); longTent(200, 214, 2.5, 1, 1); light(152, 226, 8.6, LEVI, 1); light(178, 218, 7.6, '232,204,246', 1); for (const [n, [x, y, c]] of [[214, 238, MIRIAM], [246, 254, AARON]].entries()) { const a = ramp(s, 0.8 + n * 1.3, 2 + n * 1.3); glow(x, y, 36 * a, 0.5 * a, c); light(x, y, 8 * a, c, a); } fade(ramp(s, 3.4, 4.6), () => moses(290, 238, 1.7));
    },
    four: ({ s, now }) => {
      // 坛边四点光，两点拿着火盆往前，火一窜就灭了，剩下两点
      const p = ramp(s, 0.2, 2.2), f = ramp(s, 2.4, 3.4), d = ramp(s, 3, 4.6); sky(1); far(130, 0.4); earth(136, '#28222f', SAND, 0.5); shrine(frontView({ x: 300, y: 196, k: 9 }), now, { screen: 1 }); glow(210, 210, 110, 0.6 * f * (1 - 0.8 * d), '255,130,60'); one(100, 158, AARON, 10, 1, now); for (const [n, [x, y]] of [[180, 212], [228, 244]].entries()) { const X = lerp(x - 70, x, p), Y = lerp(y + 6, y, p); one(X, Y, AARON, 7.4, 1 - d, now); spent(x, y, 7, d); shape([[X + 12, Y - 3], [X + 13, Y + 7, X + 22, Y + 7], [X + 31, Y + 7, X + 32, Y - 3]]); g.closePath(); fill('#7a4f3c'); ink(STRAW, 1, 1.2); tongue(X + 22, Y - 2, (10 + 40 * f) * (1 - d), 9 + 8 * f, now * 3 + n * 2, 1 - d); } one(70, 224, ELEAZAR, 8.4, 1, now); one(100, 250, '255,206,150', 7.6, 1, now); glow(86, 236, 60, 0.4 * d, ELEAZAR);
    },
    anew: ({ s, now }) => {
      // 左边西奈山下当年的光都灭成了圈；右边清早，新的一代亮起来
      const f = ramp(s, 0.2, 3.4), q = ramp(s, 2.6, 7.4); sky(1 - 0.5 * q); dawn(0.1 + 0.7 * q); far(124, 0.4); glow(360, 122, 170, 0.6 * q, '255,206,140'); earth(130, '#30283a', SAND, 0.6); mount(62, 132, 150, 92, '#26233c'); mount(-120, 132, 170, 60, '#26233c'); for (let n = 0; n < 60; n++) { const x = -160 + RND[n] * 330, y = 160 + RND[n + 70] * 100, d = ramp(f, RND[n + 140] * 0.6, RND[n + 140] * 0.6 + 0.4); if (d < 1) spark(x, y, 3.8, LAMP, 1 - d); if (d > 0) spent(x, y, 3.8, d * 0.7); } for (let n = 0; n < 90; n++) { const x = 212 + RND[n + 200] * 330, y = 158 + RND[n + 300] * 106, z = ramp(q, RND[n + 400] * 0.6, RND[n + 400] * 0.6 + 0.4); if (z > 0) spark(x, y, 4 * z, TRIBES[n % 12].c, z); }
    },
    two: ({ s, now }) => {
      // 旷野上一片熄了的圈，只有两点还亮着，走到一起往河那边去
      const q = ramp(s, 1.2, 7.6), f = ramp(s, 0, 1.8); sky(0.8); dawn(0.2 + 0.5 * q); far(118, 0.5); glow(316, 118, 130, 0.5 * q, '255,214,150'); earth(124, '#30283a', SAND, 0.6); for (let n = 0; n < 130; n++) { const x = L + ((n * 0.618034) % 1) * (R - L), v = RND[n + 500], y = 140 + v * 126; if (f < 1) spark(x, y, 2.6 + v * 1.6, LAMP, 1 - f); spent(x, y, 2.8 + v * 1.8, f * 0.55); } for (const [n, c] of [CALEB, JOSHUA].entries()) { const x = lerp(n ? 170 : 96, n ? 318 : 266, q), y = lerp(n ? 248 : 208, n ? 172 : 190, q); glow(x, y, 46, 0.7, c); light(x, y, lerp(11, 8.4, q), c, 1); }
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
