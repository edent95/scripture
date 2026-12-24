// 《创世记》第 32 章故事版的画面：上帝的营、以扫带四百人来、祷告、一群一群的礼物、夜里过雅博河渡口、摔跤到天亮、瘸着腿迎着太阳走。
// 光的说法照第 27–31 章：雅各 金，利亚 淡紫，拉结 偏玫红的粉，孩子 暖白带光圈，底拿 很淡的粉，约瑟 小的金光，仆人婢女 小的蓝白，以扫 红（他的四百人 小的红点）。
// 和雅各摔跤的那一位：经文没有说是谁，画面也不说 —— 一点苍白的光（STRANGER），没有光芒、没有光圈，不从天上来，天亮就看不见了。大腿窝的伤只画在脚印上：一个深、一个浅。
// 方向：哈兰、东边在右，迦南在左，雅各一家往左走；太阳从右边出来。以扫从左边远山过来。
// 第 33–36 章也用的布景在 fordHouse(K)，里面有第 31 章 journey(K) 的全部（convoy 就是雅各一家的队伍），再加：
//   ford(now, { night 1 夜里, day 几成天亮, x 河心, y 地平线, bare 1 只画河 }) 雅博河的渡口，水从远处流到脚前，y 约 236 处水浅、露着石头；wet(y0, y1, { x, y }) 在过河的脚上再盖一层水（画完人和牲畜后调用）
//   droveOf(kind, x, y, now, go, { n 几只, z 大小, dir, herdsman 1 }) 送给以扫的一群牲畜，后面跟一个仆人；kind 是 'goats' 'ewes' 'camels' 'cows' 'donkeys'，列表在 DROVES
//   host(x, y, now, k, { n 400, go }) 以扫和跟他来的四百人：以扫在 x, y，后面小红点排开；uneven(x0, y0, x1, y1, k, z) 瘸着走的脚印，一深一浅（最后可给 skip(x)，河里不留脚印）；campOf(x, y, z, now, a) 一处营：帐篷、火、人
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { FOLKC } from './genesis-17.js';
import { ESAU, JACOB, LABAN, LEAH, RACHEL } from './genesis-27.js';
import { KIDS } from './genesis-29.js';
import { DINAH, JOSEPH } from './genesis-30.js';
import { journey } from './genesis-31.js';

export const STRANGER = '214,222,238', DROVES = ['goats', 'ewes', 'camels', 'cows', 'donkeys'];
const RND = (() => { const q = seeded(3232); return Array.from({ length: 1400 }, q); })();

export function fordHouse(K) {
  const J = journey(K), { g, at, ell, fill, ink, path, seg } = K, { beast, camel, donkey, fire, folk, haze, highland, longTent, ox, shape, who } = J;
  const bed = (x, y) => Array.from({ length: 29 }, (_, n) => { const u = n / 28; return [x + Math.sin(u * 5) * 22 * (0.3 + u), y + u ** 1.5 * (318 - y), lerp(8, 92, u ** 1.2)]; });
  const banks = (x, y) => { const P = bed(x, y); path([...P.map(([a, b, w]) => [a - w, b]), ...P.map(([a, b, w]) => [a + w, b]).reverse()]); g.closePath(); };
  const ford = (now, { night = 1, day = 0, x = 200, y = 186, bare = 0 } = {}) => {
    if (!bare) highland(now, night ? { night: 1, y } : { day, y }); const P = bed(x, y); banks(x, y); fill(night ? '#1c3a68' : '#2c5288'); for (const e of [-1, 1]) { path(P.map(([a, b, w]) => [a + e * w, b])); ink(LAMP, 0.85, 1.3); }
    for (let n = 0; n < 46; n++) { const u = (RND[n] + now * 0.035) % 1, [a, b, w] = P[Math.floor(u * 27)], l = lerp(3, 13, u), X = a + (RND[n + 60] - 0.5) * 1.6 * w; seg(X - l, b, X + l, b, LAMP, 0.5 * Math.sin(Math.PI * u), 0.9); }
    for (let n = 0; n < 9; n++) { const X = x - 60 + n * 15 + RND[n + 90] * 6, Y = 233 + RND[n + 100] * 16; ell(X, Y + 1.5, 8, 2.6); ink(LAMP, 0.5, 0.9); ell(X, Y, 6, 2.6); fill('#5c5a72'); ink('206,214,236', 0.8, 0.9); }
  };
  const wet = (y0, y1, { x = 200, y = 186, night = 1 } = {}) => { g.save(); banks(x, y); g.clip(); g.fillStyle = night ? 'rgba(28,58,104,0.78)' : 'rgba(44,82,136,0.78)'; g.fillRect(L, y0, R - L, y1 - y0); for (let n = 0; n < 12; n++) seg(x - 90 + n * 15, y0 + 1 + (n % 2), x - 80 + n * 15, y0 + 1 + (n % 2), LAMP, 0.6, 0.9); g.restore(); };
  const droveOf = (kind, x, y, now, go = 0, { n = 4, z = 1, dir = -1, herdsman = 1 } = {}) => {
    const b = -dir, t = (m) => (go ? go + m * 1.3 : 0); for (let m = n - 1; m >= 0; m--) { const w = kind === 'camels' ? 42 : kind === 'cows' ? 40 : 25, X = x + b * m * w * z, Y = y + (m % 2) * 9 * z; if (kind === 'goats') beast(['spot', 'stripe', 'dot'][m % 3], X, Y, 0.72 * z, { dir, t: t(m) }); else if (kind === 'ewes') beast(m % 3 === 2 ? 'dark' : 'ewe', X, Y, 0.72 * z, { dir, t: t(m) }); else if (kind === 'camels') camel(X, Y, (m % 2 ? 0.36 : 0.66) * z, { dir, t: t(m), calf: m % 2 }); else if (kind === 'cows') at(X, Y, 0, () => { g.scale(dir, 1); ox(0, 0, 0.62 * z, t(m)); }); else donkey(X, Y, (m % 2 ? 0.4 : 0.6) * z, t(m), 0, dir); }
    if (herdsman) who(FOLKC, x + b * (n * (kind === 'camels' || kind === 'cows' ? 38 : 25) + 4) * z, y - 8 * z, now, 1, 4.6 * z, 0);
  };
  /** 以扫的队伍：二十排、每排二十个，近大远小 */
  const host = (x, y, now, k, { n = 400, go = 0 } = {}) => {
    if (k <= 0.01) return; haze(x - 90, y - 10, 170, 46, 0.9 * k, ESAU);
    for (let m = 0; m < n; m++) { const r = Math.floor(m / 20), c = m % 20, u = 1 - r / 20, X = x - 24 - (19 - c) * lerp(6, 10.4, u) - r * 1.2 + (RND[m] - 0.5) * 11, Y = y + lerp(-32, 22, u) + (RND[m + 400] - 0.5) * 6 - (go ? Math.abs(Math.sin(go + m * 1.7)) * 1.6 : 0); if (k * 24 < r) continue; ell(X, Y, lerp(1, 2.1, u), lerp(1, 2.1, u)); fill(`rgba(${m % 5 ? ESAU : '255,176,150'},${lerp(0.75, 1, u)})`); }
    J.esau(x, y, now, k, 9);
  };
  /** 一个脚印：前掌、足弓、脚跟；深的陷下去、边上带一道亮，浅的只有淡淡一层 */
  const sole = (x, y, rot, z, deep) => at(x, y, rot, () => { g.scale(z, z * 0.72); const S = () => { shape([[-12, 0], [-13, -5, -7, -5], [-2, -4, 3, -5.6], [13, -8, 15, 0], [13, 7, 4, 5.4], [-2, 3, -7, 4.6], [-12, 5, -12, 0]]); g.closePath(); }; if (deep) { g.save(); g.translate(0, 2); S(); fill('rgba(255,226,164,0.75)'); g.restore(); S(); fill('#07080e'); } else { S(); fill('rgba(196,186,176,0.26)'); } });
  const uneven = (x0, y0, x1, y1, k, z = 1, skip = () => false) => { const N = Math.max(3, Math.floor(Math.hypot(x1 - x0, y1 - y0) / (17 * z))), rot = Math.atan2(y1 - y0, x1 - x0); for (let n = 0; n < N && n < k * N; n++) { const u = n / N, s = n % 2; if (skip(lerp(x0, x1, u))) continue; if (s) { const X = lerp(x0, x1, u) - 6 * z, Y = lerp(y0, y1, u) + 6 * z, D = Math.sign(x1 - x0); seg(X - D * 6 * z, Y, X - D * 20 * z, Y + 0.6 * z, '206,190,170', 0.5, 1.5 * z); } sole(lerp(x0, x1, u) + (s ? -4 * z : 0), lerp(y0, y1, u) + (s ? 6 : -6) * z, rot, (s ? 0.62 : 0.78) * z, !s); } };
  const even = (x0, y0, x1, y1, k, z = 1) => { const N = Math.max(3, Math.floor(Math.hypot(x1 - x0, y1 - y0) / (17 * z))), rot = Math.atan2(y1 - y0, x1 - x0); for (let n = 0; n < N && n < k * N; n++) sole(lerp(x0, x1, n / N), lerp(y0, y1, n / N) + (n % 2 ? 6 : -6) * z, rot, 0.7 * z, 1); };
  const campOf = (x, y, z, now, a = 1) => J.see(a, () => { longTent(x - 34 * z, y, 84 * z, { door: 0 }); longTent(x + 44 * z, y - 8 * z, 66 * z, { door: 0 }); fire(x + 8 * z, y + 24 * z, 0.5 * z, now); for (let n = 0; n < 5; n++) folk(x + (n - 2) * 19 * z, y + (26 + (n % 2) * 10) * z, now, 1, 3.4 * z, FOLKC); });
  return { ...J, bed, campOf, droveOf, even, ford, host, sole, uneven, wet };
}

export const BEATS = [
  { at: '亲了他的孙儿和女儿', set: 'kiss', dur: 7.5, p: { on: 1 } },
  { at: '上帝的使者们遇见了他', set: 'angels', dur: 8, p: { on: 1 } },
  { at: '雅各派使者先去见哥哥以扫', set: 'send', dur: 7.5, p: { on: 1 } },
  { at: '他正迎着你来，带着四百人', set: 'four', dur: 8, p: { on: 1 } },
  { at: '把人和牲畜分成两个营', set: 'split', dur: 7.5, p: { on: 1 } },
  { at: '只拿着一根手杖过这约旦河', set: 'staff', dur: 8, p: { on: 1 } },
  { at: '求你救我脱离我哥哥的手', set: 'pray', dur: 7.5, p: { on: 1 } },
  { at: '像海边的沙', set: 'sand', dur: 8, p: { on: 1 } },
  { at: '二百只母山羊', set: 'goats', dur: 7.5, p: { on: 1 } },
  { at: '正在喂奶的母骆驼', set: 'camels', dur: 7.5, p: { on: 1 } },
  { at: '群和群之间要留出一段距离', set: 'space', dur: 8, p: { on: 1 } },
  { at: '是送给我主以扫的礼物', set: 'words', dur: 8, p: { on: 1 } },
  { at: '走在我前面的礼物让他消气', set: 'calm', dur: 8, p: { on: 1 } },
  { at: '过了雅博河的渡口', set: 'cross', dur: 8, p: { on: 1 } },
  { at: '又把他所有的东西都送过去', set: 'over', dur: 7.5, p: { on: 1 } },
  { at: '有一个人来和他摔跤', set: 'wrestle', dur: 9, p: { on: 1 } },
  { at: '就碰了他的大腿窝', set: 'hip', dur: 7.5, p: { on: 1 } },
  { at: '你不给我祝福，我就不放你走', set: 'hold', dur: 8, p: { on: 1 } },
  { at: '要叫以色列', set: 'israel', dur: 8, p: { on: 1 } },
  { at: '你为什么问我的名字', set: 'ask', dur: 7.5, p: { on: 1 } },
  { at: '我的命却保住了', set: 'alive', dur: 7.5, p: { on: 1 } },
  { at: '太阳出来照在他身上', set: 'sunrise', dur: 9, p: { on: 1 } },
  { at: '不吃大腿窝上的那条筋', set: 'sinew', dur: 7.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, rage, seg, voice } = K;
  const F = fordHouse(K), { arcs, bowed, bowl, bread, camel, campOf, child, convoy, donkey, droveOf, esau, even, family, fire, folk, ford, glory, haze, herd, highland, host, inside, jac, kin, laban, lamp, leah, longTent, mat, ox, rachel, see, shape, son, sun, uneven, walk, wet, who } = F;
  const staff = (x, y, z = 1) => seg(x + 12 * z, y - 18 * z, x + 15 * z, y + 13 * z, WOODC, 1, 2.2 * z);
  const G = (x, y, c, z, dir) => [x, y, z, c, dir];
  /** 那一位：苍白的一点光，没有圈也没有芒 */
  const pale = (x, y, now, a = 1, r = 9.4) => see(a, () => { haze(x, y, r * 6, r * 4.4, 0.8, STRANGER); light(x, y, r + 0.4 * Math.sin(now * 2.1), STRANGER, 1); });
  /** 地上踩乱的印子 */
  const scuff = (x, y, k) => { for (let n = 0; n < 34 * k; n++) { const a = RND[n] * TAU, d = Math.sqrt(RND[n + 40]), X = x + Math.cos(a) * d * 74, Y = y + Math.sin(a) * d * 17; seg(X - 5, Y - (RND[n + 80] - 0.5) * 5, X + 5, Y + (RND[n + 80] - 0.5) * 5, '176,166,150', 0.6, 1.6); } };
  /** 两点光缠在一起：各自转、各自拖着尾巴，忽近忽远 */
  const grapple = (x, y, now, w = 1, r = 9.4) => { const P = (t, e) => [x + Math.sin(t * 0.7) * 10 + (Math.sin(t * 1.9) * 26 + Math.sin(t * 3.1 + 1) * 11) * w * e, y + Math.sin(t * 1.3) * 4 + (Math.sin(t * 2.7 + 0.8) * 16 + Math.cos(t * 1.6) * 8) * w * e]; for (const [e, c] of [[1, JACOB], [-1, STRANGER]]) for (let n = 30; n > 1; n--) { const [a, b] = P(now - n * 0.07, e), u = 1 - n / 31; ell(a + (RND[n + 300] - 0.5) * 5, b + (RND[n + 340] - 0.5) * 5, 0.8 + 2 * u, 0.8 + 2 * u); fill(`rgba(${c},${0.9 * u})`); } const [a, b] = P(now, 1), [m, q] = P(now, -1); jac(a, b, now, 1, r); pale(m, q, now, 1, r); return [a, b, m, q]; };
  const sleepers = (x, y, now, z = 1) => { longTent(x, y, 92 * z, { door: 0 }); family(x + 4 * z, y + 18 * z, now, 1, 0.62 * z); };

  return {
    kiss({ now, p }) {
      // 清早的山上，外孙和女儿的光围在拉班身边；祝福的光落在他们身上，然后拉班带着族人往右走远了
      const k = p.on, a = ease(cl(k * 2.4)), b = ease(cl(k * 2.4 - 1.2)), x = lerp(212, 372, b), y = lerp(222, 206, b), z = lerp(1, 0.66, b); highland(now, { day: 0.8 }); sun(334, 150, 12, now); longTent(20, 206, 96, { door: 0 }); haze(168, 238, 130, 54, 1.3 * a * (1 - 0.4 * b), LABAN); family(150, 226, now, 1, 1); walk(214, 250, x - 8, y + 18, b, LABAN); laban(x, y, now, 1, 10 * z); for (let n = 0; n < 4; n++) kin(lerp(300 + n * 22, 386 + n * 16, b), lerp(220 + (n % 2) * 18, 200 + (n % 2) * 8, b), now, 1, 5 * z); jac(54, 236, now, 1, 9);
    },
    angels({ now, p }) {
      // 黄昏的路上，右边是他自己的营；左边一点点大的亮光显出来，也像一处营。两个营对着
      const k = p.on; highland(now, { day: 0.16 }); campOf(316, 214, 1, now); [[52, 206, 1], [100, 222, 1.15], [146, 204, 0.95], [22, 236, 1.2], [76, 250, 1.3], [128, 246, 1.2], [-40, 214, 1], [-86, 240, 1.2], [-130, 212, 1]].forEach(([x, y, z], n) => { const q = ease(cl(k * 2.6 - 0.3 - n * 0.13)); glory(x, y - 6 * Math.sin(now * 0.7 + n) * 0.4, 0.62 * q, now + n * 2, 19 * z); light(x, y, 5.4 * z * q + 0.01, '255,246,220', q); }); jac(226, 238, now, 1, 9.4); staff(226, 238);
    },
    send({ now, p }) {
      // 两个使者从他身边出发，脚印一路往左边远山去；山后头有一点红
      const k = ease(p.on), u = k; highland(now, { day: 0.6 }); campOf(352, 212, 0.8, now); haze(28, 178, 90, 40, 1, ESAU); esau(28, 180, now, 0.95, 5.4); jac(270, 236, now, 1, 9.6); arcs(270, 236, Math.PI, now, JACOB, 1 - k * 0.6, 46); for (const e of [0, 1]) { const x = lerp(236, 74, u) + e * 20, y = lerp(244, 200, u) + e * 9, z = lerp(1, 0.6, u); walk(244 + e * 20, 258 + e * 9, x + 4, y + 12 * z, k, FOLKC, 0.8); who(FOLKC, x, y, now, 1, 6.6 * z, 0); }
    },
    four({ now, p }) {
      // 两个使者跑回来说；左边山那头涌出红红的一大片，二十排、每排二十个，以扫在最前面
      const k = p.on, a = ease(cl(k * 2)); highland(now, { day: 0.4 }); host(lerp(60, 214, ease(cl(k * 1.4 - 0.3))), 222, now, ease(cl(k * 2 - 0.3)), { go: k < 0.98 ? now * 6 : 0 }); jac(364, 234, now, 1, 9); staff(364, 234); for (const e of [0, 1]) { const x = lerp(236, 318, a) + e * 10, y = 246 + e * 16; who(FOLKC, x, y, now, 1, 6, 0); arcs(x, y, -0.2, now + e, FOLKC, cl(a * 3 - 2), 30); }
    },
    split({ now, p }) {
      // 挤在一处的帐篷、人和牲畜分成两半，一半往左，一半往右，当中空出来；他站在空地中间
      const k = ease(cl(p.on * 1.6 - 0.35)), d = lerp(4, 108, k); highland(now, { day: 0.24 }); for (const e of [-1, 1]) { const x = 200 + e * (d + 34); longTent(x, 208, 98, { door: 0 }); if (e < 0) { leah(x - 16, 226, now, 1, 7); for (let n = 0; n < 6; n++) child(x - 34 + n * 13, 240 + (n % 2) * 9, now, 1, 3.6, KIDS); } else { rachel(x + 14, 226, now, 1, 7); for (let n = 0; n < 5; n++) child(x - 26 + n * 13, 240 + (n % 2) * 9, now, 1, 3.6, n === 4 ? JOSEPH : KIDS); } herd(now, [G(x - 34, 272, e < 0 ? 'spot' : 'ewe', 0.66, e), G(x, 268, e < 0 ? 'dark' : 'stripe', 0.66, e), G(x + 34, 274, e < 0 ? 'dot' : 'dark', 0.66, e)]); for (let n = 0; n < 3; n++) who(FOLKC, x + (n - 1) * 30, 256, now, 1, 3.8, 0); } haze(200, 240, 60 * k + 1, 40 * k + 1, 0.8 * k); jac(200, 232, now, 1, 10); staff(200, 232);
    },
    staff({ now, p }) {
      // 想起从前：一点光、一根手杖，独自过一条宽宽的河；底下是现在，左右两处营，火都点着
      const k = p.on, u = ease(cl(k * 1.35)), m = ease(cl(k * 2.6 - 1.6)); highland(now, { night: 1, y: 196 }); haze(200, 96, 240, 96, 1, '236,222,196'); for (let n = 0; n < 60; n++) { const X = 26 + n * 5.9, e = Math.sin(Math.PI * (n + 0.5) / 60) ** 0.6, w = Math.sin(n * 0.12) * 5; g.fillStyle = `rgba(40,92,160,${0.95 * e})`; g.fillRect(X, 82 + w, 6.4, 50); g.fillStyle = `rgba(190,220,255,${0.8 * e})`; g.fillRect(X, 81 + w, 6.4, 1.3); g.fillRect(X, 131 + w, 6.4, 1.3); } for (let n = 0; n < 30; n++) { const X = 60 + ((RND[n] * 280 + now * 9) % 280), Y = 90 + RND[n + 30] * 34; seg(X - 6, Y, X + 6, Y, LAMP, 0.5, 0.9); } const x = lerp(262, 138, u), y = lerp(158, 58, u); walk(270, 172, 146, 72, u, JACOB, 0.7); staff(x, y, 1.15); jac(x, y, now, 1, 8.6); campOf(82, 226, 0.94, now, m); campOf(318, 226, 0.94, now, m); bowed(200, 256, now, 1, JACOB, 8);
    },
    pray({ now, p }) {
      // 夜里他伏在地上求；身后母亲和孩子的光挤在一起，左边地平线上一片红慢慢靠近；上面的光亮起来
      const k = ease(p.on); highland(now, { night: 1 }); host(lerp(-60, 60, k), 210, now, 0.85); glory(214, 24, k, now, 66); longTent(318, 212, 116, { door: 0 }); haze(312, 246, 90, 44, 1, '255,226,200'); family(312, 234, now, 1, 0.84); bowed(204, 252, now, 1, JACOB, 9.6); for (let n = 0; n < 3; n++) { const t = (now * 0.24 + n / 3) % 1; g.beginPath(); g.ellipse(204, lerp(232, 74, t), 14 + t * 20, 5 + t * 5, 0, Math.PI * 1.1, Math.PI * 1.9); ink(GOLD, 0.75 * Math.sin(Math.PI * t) * k, 1.4); }
    },
    sand({ now, p }) {
      // 海边，浪一道道上来；沙子从脚前开始一粒粒亮起来，越来越多，亮成一片，数不过来
      const k = ease(p.on); K.sky(1); g.fillStyle = '#17386a'; g.fillRect(L, 128, R - L, 70); seg(L, 128, R, 128, LAMP, 0.6, 1); for (let n = 0; n < 60; n++) { const X = L + ((RND[n] * (R - L) + now * 6) % (R - L)), Y = 134 + RND[n + 60] * 46; seg(X - 8, Y, X + 8, Y, LAMP, 0.35, 0.9); } const S = [[L, 190]]; for (let x = L; x <= R; x += 12) S.push([x, 190 + Math.sin(x * 0.022 + 1) * 8 + Math.sin(now * 0.8) * 5]); path([...S, [R, 340], [L, 340]]); g.closePath(); fill('#5a4c3c'); path(S.slice(1)); ink('236,244,255', 0.9, 2.4); path(S.slice(1).map(([a, b]) => [a, b + 6])); ink('236,244,255', 0.3, 1.2);
      for (let n = 0; n < 1300; n++) { const X = L + ((n * 0.61803399) % 1) * (R - L), v = RND[n], Y = 208 + v * 84, d = Math.hypot((X - 200) / 330, (Y - 262) / 90), on = cl((k * k * 2.3 - d) * 4), r = lerp(0.7, 1.7, v) * (1 + 0.35 * on); ell(X, Y, r, r * 0.8); fill(on > 0.05 ? `rgba(255,${220 + (n % 3) * 12},${168 + (n % 4) * 22},${0.35 + 0.65 * on * (0.75 + 0.25 * Math.sin(now * 2 + n))})` : 'rgba(190,164,126,0.35)'); } haze(200, 256, 330 * k * k + 1, 56 * k * k + 1, 1.3 * k); jac(200, 232, now, 1, 9.4);
    },
    goats({ now, p }) {
      // 夜里点着火，他从羊群里挑：山羊走到左边，绵羊走到右边，一只接一只，站满两大片
      const k = p.on; highland(now, { night: 1 }); fire(200, 214, 0.8, now); const row = (e, kinds) => { for (let n = 0; n < 12; n++) { const q = ease(cl(k * 2.2 - 0.1 - n * 0.09)), c = n % 4, r = Math.floor(n / 4), X = 200 + e * (54 + c * 44 + (r % 2) * 14), Y = 214 + r * 27; see(cl(q * 3), () => F.beast(kinds[n % kinds.length], lerp(200 + e * 14, X, q), lerp(236, Y, q), 0.72 + r * 0.12, { dir: q < 1 ? e : -e, t: q < 0.98 ? now * 6 + n : 0 })); } }; row(-1, ['spot', 'plain', 'dot', 'stripe']); row(1, ['ewe', 'ewe', 'dark']); jac(200, 246, now, 1, 9.4); staff(200, 246);
    },
    camels({ now, p }) {
      // 一对一对牵到火光里来：母骆驼带着小骆驼，牛，母驴带着小驴
      const k = p.on, q = (n) => ease(cl(k * 2.4 - n * 0.36)), go = k < 0.97 ? now * 5 : 0, X = (x, n) => lerp(x + 300, x, q(n)); highland(now, { night: 1 }); fire(40, 252, 1, now); haze(150, 236, 240, 70, 0.8, '255,186,110'); camel(X(120, 0), 218, 0.92, { dir: -1, t: go }); camel(X(176, 0), 222, 0.5, { dir: -1, t: go, calf: 1 }); camel(X(250, 1), 214, 0.86, { dir: -1, t: go }); camel(X(304, 1), 218, 0.46, { dir: -1, t: go, calf: 1 }); for (const [x, y, n] of [[108, 270, 2], [176, 266, 2]]) at(X(x, n), y, 0, () => { g.scale(-1, 1); ox(0, 0, 0.78, go); }); donkey(X(254, 3), 268, 0.76, go, 0, -1); donkey(X(300, 3), 272, 0.48, go, 0, -1); donkey(X(348, 3), 264, 0.72, go, 0, -1); jac(22, 222, now, 1, 9.4);
    },
    space({ now, p }) {
      // 山路弯着往左上去，五群牲畜先挤作一团，走起来一群一群拉开，当中都空着一段
      const k = ease(cl(p.on * 1.35 - 0.2)), P = [[384, 276], [300, 278], [180, 274], [60, 262], [24, 246], [90, 232], [200, 228], [300, 218], [330, 204], [250, 194], [140, 190], [40, 186]], W = (u) => { const v = cl(u) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(v)); const f = v - i, q = (c) => { const [a, b, d, e] = [P[Math.max(0, i - 1)][c], P[i][c], P[i + 1][c], P[Math.min(P.length - 1, i + 2)][c]]; return b + 0.5 * f * (d - a + f * (2 * a - 5 * b + 4 * d - e + f * (3 * (b - d) + e - a))); }; return [q(0), q(1)]; }; highland(now, { night: 1, y: 180 }); for (let n = 0; n < 240; n++) { const [x, y] = W(n / 239), z = lerp(0.3, 1, (y - 186) / 90); ell(x, y + 2, 11 * z, 4 * z); fill('rgba(126,108,86,0.3)'); } jac(376, 236, now, 1, 9); arcs(376, 236, Math.PI, now, JACOB, 1 - 0.6 * k, 50);
      [0.95, 0.77, 0.55, 0.42, 0.17].map((u, n) => [n, lerp(0.03 + (4 - n) * 0.03, u, k)]).forEach(([n, u]) => { const [x, y] = W(u), z = lerp(0.42, 0.86, (y - 186) / 90), dir = W(u + 0.02)[0] < W(u - 0.02)[0] ? -1 : 1; haze(x + (dir < 0 ? 18 : -18), y - 8, 58 * z, 26 * z, 0.9, '255,226,180'); droveOf(DROVES[n], x - (dir < 0 ? 22 : -22) * z, y + 4, now, p.on < 0.97 ? now * 5 : 0, { n: 2 + (n < 2 ? 1 : 0), z, dir }); });
    },
    words({ now, p }) {
      // 一群羊走到以扫面前停下，赶羊的仆人开口说；后面隔一段又是一群，再后面，远远的是雅各
      const k = p.on, a = ease(cl(k * 1.25)), t = ease(cl(k * 4 - 3)), d = lerp(170, 0, a), go = a < 0.98 ? now * 5 : 0; highland(now, { day: 0.5 }); haze(40, 226, 90, 60, 0.8, ESAU); esau(46, 226, now, 1, 10.4); for (let n = 0; n < 8; n++) who(ESAU, 6 - (n % 4) * 24, 212 + Math.floor(n / 4) * 32 + (n % 2) * 6, now, 1, 4.6, 0); droveOf('goats', 128 + d, 262, now, go, { n: 4, z: 0.95, herdsman: 0 }); const sx = 106 + d; who(FOLKC, sx, 226, now, 1, 7, 0); arcs(sx, 226, Math.PI, now, FOLKC, t, 34); droveOf('ewes', 262 + d, 224, now, go, { n: 3, z: 0.62 }); droveOf('camels', 324 + d * 0.6, 206, now, go, { n: 2, z: 0.42 }); see(t, () => { haze(384, 190, 34, 22, 1.2); jac(384, 190, now, 1, 4.6); });
    },
    calm({ now, p }) {
      // 他在帐篷边想着：以扫的红光本来冒着火气，礼物一群群走到跟前，火气一层层落下去，红光变得柔和；真的那几群已经往左走远
      const k = p.on, m = ease(cl(k * 2 - 1)); highland(now, { night: 1 }); haze(150, 96, 230, 100, 1, '255,226,190'); haze(66, 100, 60, 46, 1.2 * (1 - m * 0.6), ESAU); esau(66, 100, now, 1, lerp(11.5, 9, m)); if (m < 0.98) rage(66, 100, 1 - m); [['goats', 118], ['ewes', 186], ['cows', 254]].forEach(([c, x], n) => { const q = ease(cl(k * 2.6 - 0.4 - n * 0.6)); see(cl(q * 2), () => droveOf(c, lerp(x + 90, x, q), 122, now, q < 0.98 ? now * 5 : 0, { n: 2, z: 0.76, herdsman: 0 })); }); longTent(322, 218, 128, { door: 0 }); jac(262, 242, now, 1, 9.4); const u = ease(k); for (const [n, c] of [[0, 'cows'], [1, 'donkeys']]) droveOf(c, lerp(150, 18, u) + n * 80, 214 + n * 8, now, k < 0.98 ? now * 5 : 0, { n: 2, z: 0.5 });
    },
    cross({ now, p }) {
      // 夜里的渡口，他拄着杖走在前头，两个妻子、两个婢女、十一个孩子跟着，踩着浅水一个个过到左岸
      const k = ease(cl(p.on * 1.15)), dx = lerp(150, -44, k); ford(now, { x: 230 }); K.moon(320, 46, 1); const C = [[158, 226, 'l'], [180, 242, 'r'], [204, 224, 'm'], [222, 244, 'm']]; walk(268 + dx, 256, 96, 250, 1, GOLD, 0.25); C.forEach(([x, y, c]) => (c === 'l' ? leah : c === 'r' ? rachel : (a, b, n, q, r) => who(FOLKC, a, b, n, q, r, 0))(x + dx, y + Math.sin(now * 5 + x) * (k < 0.98 ? 1.2 : 0), now, 1, c === 'm' ? 5.6 : 7.6)); for (let n = 0; n < 11; n++) { const x = 132 + (n % 6) * 21 + (n > 5 ? 10 : 0) + dx, y = 262 + Math.floor(n / 6) * 12; child(x, y, now, 1, 4, n === 10 ? JOSEPH : KIDS); } staff(112 + dx, 234); jac(112 + dx, 234, now, 1, 9.6); for (let n = 0; n < 9; n++) { const X = 190 + n * 11, t = (now * 0.7 + n * 0.31) % 1; ell(X, 252 + (n % 3) * 9, 4 + t * 10, 1.4 + t * 2.8); ink(LAMP, 0.6 * (1 - t), 1); }
    },
    over({ now, p }) {
      // 牲畜和驮着口袋的驴、骆驼也都送过去了；左岸挤满了，右岸只剩他一个
      const k = ease(cl(p.on * 1.2)), go = p.on < 0.85 ? now * 5 : 0, d = lerp(196, 0, k); ford(now, { x: 224 }); family(-6, 206, now, 1, 0.6); [[52, 238, 0], [112, 244, 1]].forEach(([x, y]) => camel(x + d, y, 0.66, { dir: -1, t: go, load: 1 })); donkey(178 + d * 1.1, 250, 0.6, go, 1, -1); herd(now, [G(20 + d, 272, 'spot', 0.66, -1), G(56 + d, 268, 'dark', 0.66, -1), G(116 + d * 1.1, 274, 'ewe', 0.66, -1), G(150 + d * 1.2, 270, 'stripe', 0.66, -1)], go); for (const [x, y] of [[104, 226], [164, 230]]) who(FOLKC, x + d, y, now, 1, 4.6, 0); wet(247, 256, { x: 224 }); wet(268, 280, { x: 224 }); jac(352, 232, now, 1, 9.8); staff(352, 232); haze(352, 236, 50, 34, 0.8 * k);
    },
    wrestle({ now, p }) {
      // 只剩他一个的右岸，一点苍白的光来了，两点光缠在一起分不开，地上踩得越来越乱；山后头的天慢慢发白
      const k = p.on, a = ease(cl(k * 4)), h = ease(cl(k * 1.2 - 0.2)); if (h < 0.4) ford(now, { x: 56 }); else ford(now, { night: 0, day: 0.12 * h, x: 56 }); haze(300, 186, 220, 26, 0.9 * h, '190,206,236'); scuff(238, 254, cl(k * 1.2)); if (a < 1) { jac(lerp(200, 212, a), 218, now, 1, 9.4); pale(lerp(400, 266, a), lerp(206, 214, a), now, 1); } else grapple(238, 214, now, 1, 9.4); for (let n = 0; n < 12; n++) { const t = (now * 0.5 + RND[n]) % 1; ell(238 + (RND[n + 20] - 0.5) * 120 * (0.5 + t), 250 - t * 22, 3 + t * 6, 1.4 + t * 2.4); fill(`rgba(190,176,156,${0.35 * a * (1 - t)})`); }
    },
    hip({ now, p }) {
      // 两点光还缠着；苍白的光一碰，金光猛地一颤。地上的脚印：左边一步一步一样深，碰过之后，一个深、一个浅
      const k = p.on, b = ease(cl(k * 2.4 - 1)), f = Math.sin(Math.PI * cl(k * 3 - 1)); highland(now, { day: 0.1, y: 158 }); g.fillStyle = 'rgba(74,66,62,0.75)'; g.fillRect(L, 214, R - L, 90); const x = lerp(150, 262, b); even(-60, 252, 196, 252, 1, 1.5); uneven(204, 252, 470, 252, b, 1.5); if (f > 0.02) { haze(x, 188, 110, 70, 1.8 * f, '255,240,206'); for (let n = 0; n < 12; n++) { const q = (n / 12) * TAU; seg(x + Math.cos(q) * 24, 188 + Math.sin(q) * 18, x + Math.cos(q) * (24 + 30 * f), 188 + Math.sin(q) * (18 + 22 * f), '255,240,206', f, 1.6); } } jac(x - 10, 184 + b * 4 + (b > 0.02 ? Math.sin(now * 9) * 1.4 : 0), now, 1, 10); pale(x + 17, 188, now, 1, 10);
    },
    hold({ now, p }) {
      // 天边一道亮；苍白的光往右要走，金光缠着它不放，两点之间的光丝拉得长长的，还是没断
      const k = p.on, d = lerp(20, 92, ease(cl(k * 1.8 - 0.7))) + Math.sin(now * 1.6) * 5; highland(now, { day: 0.34 }); haze(330, 188, 190, 34, 1.6 * ease(k), '255,206,150'); scuff(200, 256, 1); const x0 = 172, x1 = x0 + d, y = 222; for (let n = 0; n < 7; n++) { const e = (n - 3) * 6.4; shape([[x0, y + e * 0.5], [(x0 + x1) / 2, y + e * 1.5 + Math.sin(now * 3 + n) * 2.6, x1 + 13, y + e * 0.6]]); ink(JACOB, 0.95 - Math.abs(n - 3) * 0.12, 1.8); } for (const e of [-1, 1]) { g.beginPath(); g.ellipse(x1, y, 17, 14, 0, -1.7 * e, 0, e < 0); ink(JACOB, 0.95, 2.2); } pale(x1, y, now, 1, 9.6); jac(x0, y, now, 1, 10.6); arcs(x1, y, 0, now, STRANGER, 1, 44); arcs(x0, y, Math.PI, now, JACOB, ease(cl(k * 3 - 1.4)), 54); uneven(40, 262, 164, 262, 1, 1.1);
    },
    israel({ now, p }) {
      // 苍白的光对他说；他原来的一圈光散开，换成更大更亮的一圈又一圈，照亮了整个河岸
      const k = p.on, b = ease(cl(k * 2.2 - 0.9)); highland(now, { day: 0.4 }); scuff(200, 258, 1); haze(154, 222, 230 * b + 1, 100 * b + 1, 1.7 * b); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + 0.1, r0 = 36 + 2 * Math.sin(now * 2 + n), r1 = (n % 2 ? 56 : 74) * b; if (r1 > r0) seg(154 + Math.cos(a) * r0, 222 + Math.sin(a) * r0 * 0.72, 154 + Math.cos(a) * r1, 222 + Math.sin(a) * r1 * 0.72, '255,226,150', 0.85 * b, 1.4); } for (let n = 0; n < 2; n++) { ell(154, 222, (24 + n * 7) * b + 0.1, (24 + n * 7) * b + 0.1); ink('255,232,170', b * (0.95 - n * 0.3), 1.5); } jac(154, 222, now, 1, lerp(9, 13.5, b)); pale(286, 222, now, 1, 9.6); arcs(286, 222, Math.PI, now, STRANGER, 1, lerp(50, 84, ease(k)));
    },
    ask({ now, p }) {
      // 他问那一位的名字，声音过去了，没有回答；落下来的是祝福，一阵细细的光粒从那边落到他身上
      const k = p.on, b = ease(cl(k * 2.4 - 1)); highland(now, { day: 0.46 }); scuff(200, 258, 1); arcs(132, 224, 0, now, JACOB, 1 - 0.75 * b, 80); pale(272, 220, now, lerp(1, 0.8, b), 9.6); haze(132, 224, 90 * b + 1, 60 * b + 1, 1.4 * b); for (let n = 0; n < 46; n++) { const t = (now * 0.22 + RND[n]) % 1, x = lerp(268, 132, t) + (RND[n + 50] - 0.5) * 34 * Math.sin(Math.PI * t), y = 220 - Math.sin(Math.PI * t) * (26 + RND[n + 90] * 30); ell(x, y, 1.9, 1.9); fill(`rgba(255,240,206,${b * Math.min(1, Math.sin(Math.PI * t) * 2.4)})`); } jac(132, 224, now, 1, 11);
    },
    alive({ now, p }) {
      // 天快亮了，那点苍白的光化进晨光里，看不见了；河岸上只有踩乱的地和他一点光，还亮着
      const k = p.on, b = ease(cl(k * 1.8 - 0.35)); ford(now, { night: 0, day: lerp(0.5, 0.72, b), x: 56 }); haze(290, 196, 230, 60, 1.3 * b, '255,226,180'); scuff(226, 256, 1); pale(280, lerp(222, 210, b), now, 1 - b, 9.6 + b * 8); for (let n = 0; n < 20; n++) { const t = cl(b * 1.6 - RND[n] * 0.5); if (t > 0.02 && t < 1) { ell(280 + (RND[n + 10] - 0.5) * 130 * t, 214 - (RND[n + 40] - 0.2) * 56 * t, 2.2, 2.2); fill(`rgba(${STRANGER},${1 - t})`); } } haze(200, 226, 70 * b + 20, 48 * b + 14, 1.2); jac(200, 226, now, 1, 10.8);
    },
    sunrise({ now, p }) {
      // 太阳从右边山后升起来，光照着他；他往左过了河，地上的脚印一深一浅，家里人在那边等着
      const k = p.on, u = ease(cl(k * 1.3 - 0.15)), s = ease(cl(k * 1.7)), x = lerp(320, 112, u); K.sky(0.15); K.dawn(1); haze(326, lerp(196, 146, s), 250, 120, 1.7 * s, '255,206,140'); sun(326, lerp(206, 142, s), 19, now); K.hills(186, L, R, 1); F.ground(186, '#4a4540'); ford(now, { night: 0, x: 262, bare: 1 }); family(20, 214, now, 1, 0.7); uneven(400, 262, x + 8, 262, 1, 1.25, (X) => X > 176 && X < 334); haze(x, 230, 70, 48, 1.1); jac(x, 230 + (u < 0.97 ? Math.abs(Math.sin(now * 3.4)) * 5 : 0), now, 1, 10.8); staff(x, 230, 1.1);
    },
    sinew({ now, p }) {
      // 后来的人家吃饭：一块带着大腿骨头的肉切开放在盘里，大腿窝上那条白筋先抽出来，放到旁边的小碟里，不吃
      const k = p.on, u = ease(cl(k * 2 - 0.95)); inside(now, { door: -120, gap: 20, warm: 1 }); lamp(352, 222, 1.1, now, 1); mat(196, 266, 150, 18); for (let n = 0; n < 7; n++) folk(92 + n * 36, 214 + (n % 2) * 7, now, 1, 5, n % 3 ? '255,226,180' : FOLKC); bread(66, 268, 15, 2); ell(176, 262, 76, 15); fill('#7a5238'); ink(CLAY, 1, 1.6); ell(176, 260, 66, 11.5); fill('#4a3026'); const cut = (x, y, w, h, q) => { shape([[x - w, y], [x - w * 1.05, y - h * 0.8, x - w * 0.4, y - h], [x + w * 0.4, y - h * 1.15, x + w * 0.9, y - h * 0.6], [x + w * 1.1, y + h * 0.1, x + w * 0.4, y + h * 0.25], [x - w * 0.5, y + h * 0.3, x - w, y]]); g.closePath(); fill(q); ink('236,176,146', 0.95, 1.2); seg(x - w * 0.5, y - h * 0.5, x + w * 0.4, y - h * 0.6, '236,176,146', 0.45, 0.9); }; cut(216, 257, 20, 12, '#7c4434'); cut(150, 262, 44, 24, '#8e4a38'); cut(204, 266, 16, 9, '#7c4434'); ell(118, 248, 8, 7); fill('#e9dcc0'); ink('150,118,84', 1, 1.2); ell(116, 246, 3.4, 2.6); fill('rgba(255,255,250,0.8)');
      ell(302, 264, 30, 7); fill('#6a4632'); ink(CLAY, 1, 1.5); const S = (dx, dy, f) => { shape([[122 + dx, 246 + dy], [136 + dx, 238 + dy - f * 3, 150 + dx, 242 + dy], [162 + dx, 247 + dy + f * 2, 174 + dx, 249 + dy]]); ink('120,96,84', 0.9, 6); shape([[122 + dx, 246 + dy], [136 + dx, 238 + dy - f * 3, 150 + dx, 242 + dy], [162 + dx, 247 + dy + f * 2, 174 + dx, 249 + dy]]); ink('255,248,228', 1, 3.6); }; haze(148 + u * 154, 246 + u * 14 - Math.sin(Math.PI * u) * 40, 44, 24, 1.3, '255,248,228'); S(u * 154, u * 15 - Math.sin(Math.PI * u) * 44, Math.sin(Math.PI * u));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
