// 《申命记》第 27 章故事版的画面：抹了石灰的大石、不动铁器的坛、两座山对着宣告祝福和咒诅、百姓一次次说阿们。
// 光色照第 1、23 章：摩西 金加杖，祭司与利未人 米白，寄居的人 浅陶色；十二支派用约书亚记第 1 章的 TRIBE。做错事的 = 暗红。
// 基利心山（祝福）在左、青绿；以巴路山（咒诅）在右、光秃。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, GUEST, MUD, PRIEST, SAND, STRAW, TRIBE, WOOD, late } from './deuteronomy-23.js';

const RND = (() => { const r = seeded(2711); return Array.from({ length: 1200 }, () => r()); })();
const BLESS = ['simeon', 'levi', 'judah', 'issachar', 'ephraim', 'benjamin'], CURSE = ['reuben', 'gad', 'asher', 'zebulun', 'dan', 'naphtali'];

export const BEATS = [
  { at: '你要立起几块大石头', set: 'plaster', dur: 8, p: {} },
  { at: '立在以巴路山上', set: 'write', dur: 7.5, p: {} },
  { at: '在那里还要筑一座坛', set: 'altar', dur: 7.5, p: {} },
  { at: '在坛上献燔祭', set: 'rejoice', dur: 7.5, p: {} },
  { at: '以色列啊，静下来听', set: 'hush', dur: 7.5, p: {} },
  { at: '六个支派站在基利心山上', set: 'gerizim', dur: 8, p: {} },
  { at: '对面的以巴路山上', set: 'ebal', dur: 8, p: {} },
  { at: '又「暗中安放起来的', set: 'idol', dur: 8, p: {} },
  { at: '挪动邻舍地界的', set: 'marker', dur: 8, p: {} },
  { at: '把瞎子领错路的', set: 'blind', dur: 7.5, p: {} },
  { at: '审判寄居的人、孤儿和寡妇', set: 'poor', dur: 7.5, p: {} },
  { at: '说的是关上门的事', set: 'doors', dur: 7.5, p: {} },
  { at: '暗中击杀邻舍的', set: 'secret', dur: 7.5, p: {} },
  { at: '最后一句把全部都包进去', set: 'amen', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg } = K, W = late(K), { M, J, X, beam, bend, dusk, fade, front, glow, one, quad, shape, silver } = W;
  /** 立着的大石头，底边中间在 (x, y)；w 抹了几成石灰，t 写了几成字 */
  const slab = (x, y, k, n, w = 1, t = 1) => at(x, y, 0, () => { g.scale(k, k); const D = () => { path([[[-46, 0], [-50, -30], [-42, -62], [-30, -86], [2, -80], [20, -92], [40, -74], [50, -36], [45, 0]], [[-48, 0], [-52, -44], [-36, -78], [-8, -98], [16, -92], [44, -100], [52, -58], [46, -24], [50, 0]], [[-44, 0], [-48, -26], [-50, -70], [-28, -80], [-4, -76], [22, -88], [36, -66], [46, -40], [43, 0]]][n]); g.closePath(); }; D(); fill('#5a5268'); g.save(); D(); g.clip(); for (let m = 0; m < 16; m++) seg(-30 + RND[m + n * 20] * 56, -8 - RND[m + 20 + n * 20] * 94, -24 + RND[m + n * 20] * 56, -10 - RND[m + 20 + n * 20] * 94, PALE, 0.5, 1); g.fillStyle = '#e6e0d2'; g.fillRect(-56, -120, 112, 122 * w); if (w > 0 && w < 1) for (let m = 0; m < 9; m++) { ell(-46 + m * 11.5, 2 - 122 * (1 - w), 6, 3 + RND[m] * 9); fill('#e6e0d2'); } const N = 6 * 12; for (let m = 0; m < N * t; m++) { const r = Math.floor(m / 12), u = 32 - (m % 12) * 6; if (RND[m + n] > 0.86) continue; const v = -66 + r * 10.4, q = (i) => RND[(m * 3 + i + n * 11) % 900]; path([[u - q(0) * 4, v + q(1) * 2], [u - 1 - q(2) * 3, v + 2 + q(3) * 3], [u - q(4) * 4, v + 5]]); ink('52,40,52', 0.95, 1.4); if (q(5) > 0.5) seg(u - 4, v + 1 + q(6) * 3, u, v + 1 + q(7) * 3, '52,40,52', 0.95, 1.2); } g.restore(); D(); ink('250,246,236', 1, 1.5); });
  /** 两座山和中间的谷：众人在两边的山坡上；a、b 两边亮了几成；amen 回应的声音 */
  const two = (now, { a = 1, b = 1, amen = 0, k = 0.3 } = {}) => {
    J.day(k); J.knoll(-10, 64, 215, 212, { c: '#2c5040' }); J.knoll(410, 64, 215, 212, { c: '#40363f', line: SAND }); J.ground(208, '#33383c'); M.hamlet(200, 204, 0.42, '255,206,122', 0.8);
    for (const [list, e, f] of [[BLESS, -1, a], [CURSE, 1, b]]) list.forEach((t, i) => { const c = t === 'levi' ? PRIEST : TRIBE[t]; for (let n = 0; n < 11; n++) { const u = 200 + e * (92 + i * 21 + (RND[n + i * 20 + (e > 0 ? 130 : 0)] - 0.5) * 24), h = 208 - (208 - 64) * (0.5 + 0.5 * Math.cos(Math.PI * cl(Math.abs(u - (200 + e * 210)) / 215))), y = h + 10 + RND[n + i * 20 + 260] * 40; light(u, y, 4, c, f); } });
    if (amen > 0) for (const e of [-1, 1]) for (let n = 0; n < 4; n++) { const t = (now * 0.3 + n / 4) % 1; g.beginPath(); g.arc(200 + e * 160, 150, 40 + t * 130, e < 0 ? -0.5 : Math.PI - 0.5, e < 0 ? 0.6 : Math.PI + 0.6); ink(GOLD, 0.6 * amen * Math.sin(Math.PI * t), 1.4); }
  };
  /** 每一句咒诅后面，画面底下众人一起回应：一排光齐齐亮起来，声音往上散 */
  const answer = (now, a) => { if (a <= 0) return; for (let n = 0; n < 64; n++) { const x = L + ((n + RND[n + 500]) / 64) * (R - L); light(x, 262 + RND[n + 570] * 12, 4.2, n % 9 ? LAMP : PRIEST, a); } for (let n = 0; n < 70; n++) { const t = (now * 0.35 + RND[n + 640]) % 1; ell(L + RND[n + 720] * (R - L), 256 - t * 34, 1.8, 1.8); fill(`rgba(${GOLD},${0.9 * a * Math.sin(Math.PI * t)})`); } };
  return {
    plaster({ s, now }) {
      // 河这边立起三块大石头，白石灰从顶上往下流，一块块变白
      const k = ramp(s, 0, 1.6), w = (d) => ramp(s, 1.2 + d, 3.8 + d); J.day(0.4); J.ridge(140, 40, { c: '#2a3c4c', seed: 2 }); J.river(now, 150, 170, { reeds: 1 }); J.ground(176, '#2f3f3c'); [[82, 1, 0], [200, 1.12, 1], [316, 0.98, 2]].forEach(([x, z, n]) => { at(x, 244, (1 - k) * 0.35 * (n - 1 || 0.7), () => slab(0, 0, z, n, w(n * 0.9), 0)); }); X.pot(146, 262, 24); for (const [x, y] of [[30, 236], [370, 240], [254, 254]]) one(x, y, LAMP, 7, 1, now);
    },
    write({ s, now }) {
      // 白石头立在光秃的山坡上，黑字一行一行写满
      const t = (d) => cl((s - 0.4 - d) / 4.6); J.day(0.45); J.knoll(200, 116, 330, 250, { c: '#40363f', line: SAND }); X.earth(236, '#3a3138', SAND, 0.4); [[82, 1, 0], [200, 1.12, 1], [316, 0.98, 2]].forEach(([x, z, n]) => slab(x, 240, z, n, 1, t(n * 0.7))); one(142, 252, LAMP, 7.4, 1, now); one(262, 252, LAMP, 7.4, 1, now);
    },
    altar({ s, now }) {
      // 一块块没凿过的石头搬来垒成坛；铁凿和铁锤丢在一边，没有用
      const n = cl(s / 5) * 14, S = []; for (const [r, c] of [[0, 6], [1, 5], [2, 5]]) for (let i = 0; i < c; i++) S.push([200 + (i - (c - 1) / 2) * 31, 236 - r * 23]); J.day(0.45); J.ridge(156, 60, { seed: 9 }); X.earth(156, '#3a3138', SAND, 0.6); S.forEach(([x, y], i) => { const q = cl((n * 16 / 14 - i) * 1.4); if (q <= 0) return; const e = ease(q); J.boulder(lerp(i % 2 ? 420 : -20, x, e), lerp(240, y, e) - Math.sin(Math.PI * e) * 50, 1.42, i); }); if (s > 4.6) glow(200, 170, 90, 0.6 * ramp(s, 4.8, 6.6), GOLD); at(330, 250, 0.16, () => { seg(-26, 0, 26, 0, '150,160,186', 1, 5); path([[26, -4], [36, 0], [26, 4]]); g.closePath(); fill('#96a0ba'); }); at(60, 252, -0.2, () => { seg(-26, 0, 22, 0, WOOD, 1, 4); X.box(18, -10, 14, 20, '#6b748c', PALE, 1, 1.2); }); one(100, 220, LAMP, 7.6, 1, now); one(306, 218, LAMP, 7.6, 1, now);
    },
    rejoice({ s, now }) {
      // 坛上的火升起来，人们围着坐下，饼和肉在席子上传开
      const k = ramp(s, 0.2, 2.4), m = ramp(s, 1.6, 6); J.day(0.35); J.ridge(150, 60, { seed: 9 }); X.earth(150, '#3a3138', SAND, 0.6); [[36, 0], [364, 2]].forEach(([x, n]) => slab(x, 190, 0.8, n, 1, 1)); J.stoneAltar(200, 194, 1.5, now, { fire: k, smoke: k }); glow(200, 140, 130, 0.5 * k, GOLD); J.mat(150, 246, 110); J.mat(286, 246, 110); for (const [x, y] of [[132, 238], [150, 240], [268, 238], [286, 240]]) J.loaf(x, y, 9); J.bowl(172, 240, 0.9); J.bowl(306, 240, 0.9); for (let n = 0; n < 18; n++) { const x = 40 + n * 19 + RND[n] * 8, y = (n % 2 ? 222 : 258) + RND[n + 20] * 6; one(lerp(x < 200 ? x - 200 : x + 200, x, m), y - Math.abs(Math.sin(now * 3 + n)) * 4 * m, n % 7 === 3 ? PRIEST : LAMP, 5, 1, now); }
    },
    hush({ s, now }) {
      // 一片晃动、闪烁的光慢慢静下来，全都亮成一样；摩西和祭司在前面说话
      const k = ramp(s, 0.6, 4); M.plains(now, { k: 0.25 }); glow(200, 194, 90, 0.5, GOLD); M.moses(200, 192, 1.7); for (const x of [128, 156, 250, 278]) one(x, 198, PRIEST, 7, 1, now); for (let n = 0; n < 130; n++) { const x = -190 + RND[n] * 780, y = 222 + RND[n + 140] * 42, j = (1 - k) * 6; light(x + Math.sin(now * 5 + n) * j, y + Math.cos(now * 6 + n * 2) * j, 4, LAMP, lerp(0.35 + 0.4 * Math.sin(now * 5 + n * 3), 1, k)); } J.say(200, 196, Math.PI / 2, now, GOLD, k, 56, 16, 0.95);
    },
    gerizim({ s, now }) {
      // 两座山面对面；左边那座，六个支派一种颜色一群，一群群亮起来，祝福的金光飘下山谷
      const k = ramp(s, 0.2, 4); two(now, { a: k, b: 0.12 }); glow(-10, 110, 170, 0.35 * k, GOLD); M.words(40, 130, 200, 196, now, GOLD, k, 22, 16);
    },
    ebal({ s, now }) {
      // 右边那座秃山上，另外六个支派也亮起来；山谷中间，利未人抬着约柜站着，高声往两边念
      const k = ramp(s, 0.2, 3.4); two(now, { a: 0.75, b: 0.12 + 0.88 * k }); J.ark(200, 246, 1, now, { glow: 1 }); for (const e of [-1, 1]) M.words(200 + e * 40, 226, 200 + e * 160, 150, now, PRIEST, ramp(s, 2.6, 4), 20, 14);
    },
    idol({ s, now }) {
      // 夜里，有人把一根木柱搬进屋后藏起来，用布帘挡住；底下众人一起回应
      const k = ramp(s, 0.2, 2.6), c = ramp(s, 2.4, 3.8), a = ramp(s, 4.4, 6); J.day(0.04); J.ridge(150, 40, { seed: 5 }); X.earth(150, '#2c2636', SAND, 0.4); front(140, 206, 210, 104, { lit: 0.2, dw: 70, dh: 80, dx: 20 }); J.asherah(lerp(340, 160, k), 206, 1); if (c > 0) { g.fillStyle = '#4a332a'; g.fillRect(125, 126, 70 * c, 80); for (let n = 0; n < 8 * c; n++) seg(130 + n * 9, 127, 131 + n * 9, 205, MUD, 0.8, 1.2); } one(lerp(374, 236, k), 222, FOE, 7.6, 1, now); answer(now, a);
    },
    marker({ s, now }) {
      // 两块田中间一排界石；有人趁天黑把石头往邻舍那边推，那排石头歪了
      const k = ramp(s, 0.4, 4), a = ramp(s, 4.6, 6.2); J.day(0.16); J.ridge(140, 36, { c: '#2a3c4c', seed: 3 }); J.ground(140, '#2b4438'); quad([[-420, 250], [150, 250], [186, 150], [-420, 150]], '#5c5a34', STRAW, 0.6, 1); quad([[250, 250], [820, 250], [820, 150], [214, 150]], '#3c5a3c', '150,206,160', 0.6, 1); for (let n = 0; n < 6; n++) { seg(140 - n * 46, 250, 178 - n * 30, 150, STRAW, 0.35, 1); seg(290 + n * 52, 250, 232 + n * 34, 150, '150,206,160', 0.35, 1); } for (let n = 0; n < 5; n++) { const y = 162 + n * 20, q = cl(k * 5 - (4 - n)); J.boulder(200 + q * (30 + n * 9), y, 0.62 + n * 0.12, n); } one(168 + 60 * k, 236, FOE, 7.6, 1, now); one(372, 186, LAMP, 6.6, 1, now); answer(now, a);
    },
    blind({ s, now }) {
      // 岔路口，一点暗暗的光拄着杖；领路的把它带到通向崖边的那一条，平坦的那条空着
      const k = ramp(s, 0.4, 4.2), a = ramp(s, 4.8, 6.4), P = bend([[60, 236], [160, 222], [236, 210], [312, 208]]), [x, y] = P(k * 0.8); dusk(now, 0.25, 140); const Q = bend([[160, 222], [170, 190], [140, 160], [150, 142]]); M.prints(Q, 1, PALE, 1, 0.09); M.prints(P, 1, SAND, 1.2, 0.05); shape([[318, 220], [326, 204, 350, 206], [392, 200, 412, 214], [424, 232, 396, 240], [356, 246, 334, 236], [320, 230, 318, 220]]); g.closePath(); fill('#06080f'); ink(SAND, 1, 1.8); shape([[324, 216], [336, 208, 352, 210], [390, 206, 406, 216], [400, 224, 380, 222], [350, 226, 324, 216]]); g.closePath(); fill('#5a4640'); path([[324, 216], [344, 219], [362, 216], [384, 220], [406, 216]]); ink('20,14,20', 0.9, 1.3); one(x, y, LAMP, 7, 0.5, now); seg(x + 12, y - 16, x + 17, y + 14, WOOD, 1, 2.4); one(x + 34, y - 18, FOE, 7, 1, now); answer(now, a);
    },
    poor({ s, now }) {
      // 审判的石凳前，寄居的人、寡妇和孤儿站着；有人把一小堆银子推过来，审判官的光歪向那一边，变暗了
      const k = ramp(s, 0.6, 3.6), a = ramp(s, 4.6, 6.2); dusk(now, 0.3, 150); front(200, 176, 130, 70, { lit: 0.5 }); quad([[130, 210], [270, 210], [262, 194], [138, 194]], '#565069', PALE, 0.9, 1.2); one(lerp(200, 256, k), 226, LAMP, 10, 1 - 0.55 * k, now); silver(lerp(380, 300, k), 246, 7, 1.3); one(lerp(410, 344, k), 232, FOE, 8, 1, now); for (const [x, y, r, c] of [[60, 226, 7.4, GUEST], [90, 236, 6.6, LAMP], [110, 228, 4, LAMP], [122, 240, 3.8, LAMP]]) one(x - 10 * k, y, c, r, 1 - 0.35 * k, now); answer(now, a);
    },
    doors({ s, now }) {
      // 四扇门在夜里一扇接一扇关上，灯灭了；每关一扇，底下的众人就亮一次
      J.day(0.04); J.ridge(150, 36, { seed: 8 }); X.earth(150, '#2c2636', SAND, 0.4); const a = Math.max(0, ...[0, 1, 2, 3].map((n) => Math.sin(Math.PI * cl((s - 1 - n * 1.3) / 1.5)))); [38, 146, 254, 362].forEach((x, n) => { const c = ramp(s, 0.4 + n * 1.3, 1.3 + n * 1.3); front(x, 212, 98, 80, { lit: 1 - 0.7 * c, open: 1 - c, dw: 34, dh: 54 }); }); answer(now, Math.max(a, ramp(s, 5.6, 6.8)));
    },
    secret({ s, now }) {
      // 月亮躲在云后，路上一点光从背后被追上，灭了；一把刀和几块银子留在地上
      const k = ramp(s, 0, 2.4), o = ramp(s, 2.4, 3.4), a = ramp(s, 4.8, 6.4); J.day(0.03); J.ridge(150, 46, { seed: 6 }); X.earth(150, '#282232', SAND, 0.4); for (const [x, y, z] of [[30, 206, 1.5], [360, 200, 1.4]]) J.olive(x, y, z, now); const x = lerp(110, 196, k); M.prints((t) => [lerp(40, x, t), 232], 1, LAMP, 1, 0.12); if (o < 0.6) one(x, 224, LAMP, 7.4, 1 - o, now); else M.gone(x, 224, 6, 1); one(lerp(lerp(20, 160, k), 300, ramp(s, 3.4, 5.6)), 216, FOE, 7.6, 1, now); fade(ramp(s, 3.2, 3.8), () => { J.blade(236, 246, 0.9, 1.3); silver(272, 250, 5, 1.1); }); answer(now, a);
    },
    amen({ s, now }) {
      // 两座山都亮着，山谷里约柜发光，两边的声音一齐响起来，在中间合在一处
      const k = ramp(s, 0.4, 3.6); two(now, { a: 0.6 + 0.4 * k, b: 0.6 + 0.4 * k, amen: k, k: 0.2 }); beam(200, 226, now, 0.8 * k, 44); glow(200, 200, 130, 0.5 * k, GOLD); J.ark(200, 246, 1, now, { glow: 1 });
    },
  };
};
const ease = (x) => x * x * (3 - 2 * x);

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
