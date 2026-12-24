// 《撒母耳记下》第 3 章故事版的画面：押尼珥转向大卫，死在希伯仑的城门洞里，大卫为他哀哭。
// 光：大卫 = 金加窄金额带，押尼珥 = 青，伊施波设 = 浅紫加额带，约押 = 暗玫红，亚比筛 = 嫩绿，米甲 = 她在上卷的颜色，帕铁 = 灰蓝，利斯巴 = 藕紫，亚撒黑 = 天蓝（只在回忆里），
// 大卫的人与百姓 = 蓝白，便雅悯人 = 灰紫。上帝不画样子，只有从上面来的金光。城门洞里不画刀，不画动作，只画一个光灭了。
// 棺架不画出来（画成一卷东西会像后代的担架），只画一队灯和走在最后的王。方位：希伯仑在南（左），玛哈念在约旦河东（右）。
import { GOLD, LAMP, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABIGAIL, ABISHAI, ABNER, ABSALOM, AHINOAM, ASAHEL, FOE, ISH, JOAB, MICHAL, SAUL, kingdom } from './2samuel-1.js';
import { BEN } from './2samuel-2.js';

export const PALTI = '140,168,200', RIZPAH = '206,150,206';
const RND = (() => { const r = seeded(20303); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '大卫越来越强', set: 'scales', dur: 7, p: {} },
  { at: '大卫在希伯仑生了六个儿子', set: 'sons', dur: 8, p: {} },
  { at: '不断加强自己的权势', set: 'power', dur: 7, p: {} },
  { at: '你为什么和我父亲的妾同房', set: 'rizpah', dur: 7, p: {} },
  { at: '我是犹大的狗头吗', set: 'angry', dur: 7, p: {} },
  { at: '把王国从扫罗家转过来', set: 'oath', dur: 8, p: {} },
  { at: '再也不能回答他一句话', set: 'afraid', dur: 6.5, p: {} },
  { at: '这地归谁呢', set: 'whose', dur: 7.5, p: {} },
  { at: '只有一件事', set: 'onething', dur: 7, p: {} },
  { at: '把我的妻子米甲交还给我', set: 'giveback', dur: 7, p: {} },
  { at: '拉亿的儿子帕铁', set: 'fetched', dur: 6.5, p: {} },
  { at: '一路哭着跟在她后面', set: 'paltiel', dur: 8, p: {} },
  { at: '押尼珥对以色列的长老', set: 'elders', dur: 8, p: {} },
  { at: '他也把这些话说给便雅悯人', set: 'benjamin', dur: 7, p: {} },
  { at: '大卫为他们摆了筵席', set: 'feast', dur: 7, p: {} },
  { at: '他平平安安地走了', set: 'peace', dur: 7, p: {} },
  { at: '带回了很多战利品', set: 'spoil', dur: 7, p: {} },
  { at: '你做了什么事', set: 'whatdone', dur: 7, p: {} },
  { at: '在西拉井把他带了回来', set: 'sirah', dur: 7.5, p: {} },
  { at: '约押把他拉到城门洞里', set: 'gate', dur: 8, p: {} },
  { at: '在耶和华面前永远不担', set: 'guiltless', dur: 7.5, p: {} },
  { at: '愿约押家里不断有人', set: 'curse', dur: 8, p: {} },
  { at: '约押和他的兄弟亚比筛杀了押尼珥', set: 'why', dur: 7, p: {} },
  { at: '撕裂你们的衣服，腰束麻布', set: 'torn', dur: 7, p: {} },
  { at: '大卫王自己跟在棺架', set: 'follow', dur: 7.5, p: {} },
  { at: '王在他的坟墓旁放声大哭', set: 'grave', dur: 7, p: {} },
  { at: '你的手没有被捆住', set: 'unbound', dur: 8, p: {} },
  { at: '百姓来劝大卫吃饭', set: 'fast', dur: 7.5, p: {} },
  { at: '百姓都留意到了，也觉得好', set: 'known', dur: 7, p: {} },
  { at: '倒下了一位首领，一位大人物', set: 'prince', dur: 7, p: {} },
  { at: '虽然受了膏立作王，却还软弱', set: 'weak', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, moon, ring, seg, sky } = K;
  const S = kingdom(K), { above, box, circlet, curve, dav, day, drop, fade, folks, gateway, haze, hebron, ish, jordan, lamp, land, mat, one, prints, pts, rent, road, room, rough, seat, shape, spear, sword, tomb, town, tufts, veil, village, vision, who, wisp } = S;
  const gone = (x, y, r, c, a = 1) => { ring(x, y, r, c, 0.9 * a, 1.6); ring(x, y, r * 1.7, c, 0.3 * a, 0.9); };
  /** 说出去的话：从 (x0, y0) 到 (x1, y1) 的小光点 */
  const words = (x0, y0, x1, y1, c, now, a = 1, n = 12, up = 20) => { if (a <= 0.01) return; for (let m = 0; m < n; m++) { const q = (now * 0.16 + m / n) % 1; ell(lerp(x0, x1, q), lerp(y0, y1, q) - Math.sin(Math.PI * q) * up, 2.1, 2.1); fill(`rgba(${c},${a * Math.sin(Math.PI * q)})`); } };
  const mahanaim = (now) => { room(now, { FY: 196 }); seat(300, 236, 1.7); };
  const loaf = (x, y, k = 1) => { ell(x, y, 13 * k, 5.4 * k); fill('#a8743e'); ink('255,222,160', 1, 1.2); for (const e of [-5, 0, 5]) seg(x + e * k - 2, y - 2.4 * k, x + e * k + 2, y + 1.4 * k, '255,222,160', 0.6, 0.9); };
  const table = (x, y, w) => { mat(x, y, w); for (let n = 0; n < 5; n++) { const u = x + (n - 2) * w * 0.27; if (n % 2) S.bowl(u, y - 5, 1.1, 1); else loaf(u, y - 8, 1); } };
  return {
    scales({ now, s }) {
      const t = ramp(s, 0.8, 6.2); sky(1); land(150); jordan(224, 152, now, 24); hebron(96, 206, 0.44, now, { lit: lerp(0.35, 1, t), gate: lerp(0.4, 1, t) }); town(326, 186, 0.62, now, lerp(0.9, 0.08, t)); dav(96, 236, lerp(9, 17, t), now, { crown: 1 }); ish(326, 216, lerp(13, 8, t), now, lerp(1, 0.6, t)); for (let n = 0; n < 22; n++) { const a = ramp(t, n / 26, n / 26 + 0.15); one(24 + RND[n] * 150, 222 + RND[n + 30] * 36, LAMP, 5, lerp(n < 5 ? 1 : 0, 1, a), now); one(270 + RND[n + 60] * 116, 214 + RND[n + 90] * 42, BEN, 4.6, lerp(1, n < 5 ? 0.8 : 0, a), now); }
    },
    sons({ now, s }) {
      // 六个母亲一字排开，孩子一个一个亮起来
      const M = [AHINOAM, ABIGAIL, '240,206,120', '196,176,240', '150,216,226', '240,176,150']; sky(1); moon(332, 40, 0.8, 0); land(146); hebron(200, 154, 0.6, now, { lit: 0.9 }); dav(200, 178, 12, now, { crown: 1 }); M.forEach((c, n) => { const x = 36 + n * 62, y = 216 + (n % 2) * 8, a = ramp(s, 0.6 + n * 0.95, 1.6 + n * 0.95); who(x, y, 8.6, now, c, 0.45 + 0.55 * a); if (a > 0) { const b = n === 2 ? ABSALOM : '255,240,204'; haze(x + 17, y + 14, 26 * a, 22 * a, 0.8, b); one(x + 17, y + 14, b, 5.4 * a, 1, now); } });
    },
    power({ now, s }) {
      const t = ramp(s, 0.8, 6); mahanaim(now); ish(300, 196, 10, now, lerp(1, 0.7, t)); who(140, 208, lerp(9, 17, t), now, ABNER); for (let n = 0; n < 14; n++) { const a = ramp(t, n / 18, n / 18 + 0.25), x = 60 + (n % 7) * 27, y = 232 + ((n / 7) | 0) * 17; one(lerp(x + 170, x, a), y, BEN, 5, a, now); if (n % 2) fade(a, () => spear(lerp(x + 170, x, a) + 8, y + 7, 40, 1)); }
    },
    rizpah({ now, s }) {
      const t = ramp(s, 2.4, 5); mahanaim(now); ish(300, 196, 12, now); who(120, 214, 13, now, ABNER); words(284, 196, 136, 208, ISH, now, ramp(s, 0.4, 1.4)); wisp(296, 176, 236, 116, t, ISH, 6); vision(206, 84, 104, 50, t, () => { box(80, 98, 260, 60, '#232c50'); who(178, 94, 9, now, RIZPAH); seat(236, 116, 0.95); gone(236, 86, 8, SAUL); spear(266, 118, 48, 1, 0.04); });
    },
    angry({ now, s }) {
      const t = ramp(s, 0.4, 3); mahanaim(now); ish(300, 196, lerp(12, 9.5, t), now, lerp(1, 0.7, t)); haze(126, 206, 60 + 90 * t, 50 + 70 * t, 1.1 * t, '255,120,90'); who(lerp(112, 156, t), 208, lerp(13, 17, t), now, ABNER); words(176, 200, 284, 194, ABNER, now * 2, t, 16, 10);
    },
    oath({ now, s }) {
      const t = ramp(s, 1.2, 6.6); sky(1); land(74); who(352, 100, 12, now, ABNER); const V = [[196, 88, 0.17], [120, 108, 0.19], [232, 124, 0.2], [146, 146, 0.22], [250, 160, 0.23], [118, 184, 0.24], [226, 200, 0.26], [146, 228, 0.27], [252, 244, 0.28]]; for (let n = 0; n < V.length; n++) { const [x, y, k] = V[n], a = ramp(t, n / 10, n / 10 + 0.2); village(x, y, k, lerp(0.12, 1, a), now, n * 0.13); haze(x, y - 10, 60, 34, 1.1 * a); } above(196, 0.55 * t, now); seat(66, 236, 1.5); circlet(66, lerp(150, 212, t), 1.6); haze(66, 210, 60, 50, t); wisp(338, 108, 268, 130, ramp(s, 0.4, 2), ABNER, 6);
    },
    afraid({ now, s }) {
      const t = ramp(s, 0.6, 4.4); mahanaim(now); who(lerp(170, 60, t), 210, 16, now, ABNER); ish(lerp(290, 316, t), 200, lerp(11, 7.5, t), now, lerp(1, 0.5, t)); veil(0.22 * t); prints((q) => [lerp(200, 78, q), 238], t, ABNER, 1.2, 0.1);
    },
    whose({ now, s }) {
      const t = ramp(s, 0.2, 4.4), k = ramp(s, 4, 6.8), P = curve([340, 176], [280, 214], [200, 250], [116, 236]); sky(1); land(116); jordan(256, 118, now, 24); town(346, 160, 0.4, now, 0.6); hebron(72, 216, 0.36, now, { lit: 0.8 }); for (const [x, y, z, n] of [[120, 134, 0.2, 0], [196, 144, 0.22, 1], [150, 172, 0.24, 2], [214, 190, 0.24, 3]]) { village(x, y, z, 0.3 + 0.7 * k, now, n * 0.2); haze(x, y - 10, 60, 34, k); } who(364, 192, 11, now, ABNER); dav(76, 240, 11, now, { crown: 1 }); prints(P, t, ABNER, 1.1, 0.05); for (const d of [0, 0.08]) { const [x, y] = P(cl(t - d)); one(x, y - 5, LAMP, 6.4, 1, now); } words(106, 230, 200, 160, LAMP, now, k, 12, 14);
    },
    onething({ now, s }) {
      const t = ramp(s, 1.6, 4.4); sky(0.9); land(168); hebron(80, 178, 0.5, now, { lit: 0.8 }); dav(96, 216, 15, now, { crown: 1 }); for (const [x, y] of [[300, 224], [326, 240]]) one(x, y, LAMP, 8, 1, now); words(116, 212, 288, 220, GOLD, now, ramp(s, 0.2, 1), 12, 16); wisp(106, 198, 176, 128, t, GOLD, 6); vision(226, 92, 100, 54, t, () => { box(100, 110, 260, 60, '#232c50'); who(226, 96, 12, now, MICHAL); });
    },
    giveback({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.8, 5.2); mahanaim(now); ish(300, 196, 11, now); one(lerp(-30, 130, t), 224, LAMP, 8.4, 1, now); one(lerp(-60, 104, t), 238, LAMP, 8.4, 1, now); words(146, 220, 284, 198, GOLD, now, t, 12, 16); wisp(140, 208, 172, 134, k, GOLD, 6); vision(196, 86, 116, 52, k, () => { box(60, 106, 300, 60, '#232c50'); dav(150, 92, 9, now); who(184, 92, 9, now, MICHAL); sword(222, 118, 0.62, 0.5); S.shield(262, 100, 1, 0.2); spear(284, 118, 40, 1, 0.3); });
    },
    fetched({ now, s }) {
      const t = ramp(s, 1.4, 6); sky(0.9); land(160); S.house(86, 214, 1.05, now, lerp(1, 0.35, t)); const x = lerp(120, 262, t); prints((q) => [lerp(116, 250, q), 244], t, MICHAL, 1.1, 0.08); for (const d of [-24, 26]) one(x + d, 226 + d * 0.2, LAMP, 7.4, 1, now); who(x, 222, 11.5, now, MICHAL); who(80, 226, 11, now, PALTI, lerp(1, 0.7, t));
    },
    paltiel({ now, s }) {
      const t = ramp(s, 0, 4), k = ramp(s, 5, 7.8); day(0.3); land(150); town(344, 164, 0.42, now, 0.6); const P = curve([-40, 236], [80, 250], [190, 244], [316, 196]); road(P, 34, 14); const x = lerp(40, 236, t) + 34 * k, [, y] = P(cl((x + 40) / 356)); who(x + 26, y - 14, 12, now, ABNER); for (const d of [-14, 12]) one(x + d, y + 12, LAMP, 6.6, 1, now); who(x - 4, y - 6, 10.5, now, MICHAL); const u = lerp(-14, 168, t) - 124 * k, v = 234; who(u, v, 11, now, PALTI, lerp(1, 0.6, k)); drop(u + 1, v + 11, v + 34, now, 1); drop(u - 3, v + 11, v + 32, now + 1.7, 1); prints((q) => [lerp(-30, u - 14, q), v + 16], 1, PALTI, 1.1, 0.09);
    },
    elders({ now, s }) {
      const t = ramp(s, 3, 6.4), P = pts(15, 214, 234, 150, 22, 3).filter(([x]) => x > 118); sky(0.9); land(160); S.oak(330, 176, 0.62, now); who(82, 212, 14, now, ABNER); words(100, 208, 210, 226, ABNER, now, ramp(s, 0.4, 1.2), 14, 22); folks(P, now, { r: 6.6, c: '236,226,206', a: lerp(0.65, 1, t) }); above(200, 0.7 * t, now); wisp(94, 194, 130, 136, t, ABNER, 6); vision(196, 92, 112, 50, t, () => { box(60, 108, 280, 60, '#232c50'); dav(170, 92, 11, now, { crown: 1 }); for (let n = 0; n < 14; n++) one(238 + (n % 5) * 10, 78 + ((n / 5) | 0) * 11, FOE, 3.4, lerp(1, 0.15, ramp(s, 5, 7.4)), now); });
    },
    benjamin({ now, s }) {
      const t = ramp(s, 1.8, 6.4), P = curve([286, 190], [240, 250], [170, 256], [104, 226]); sky(0.9); land(140); village(320, 168, 0.4, 0.9, now, 0.3); hebron(80, 196, 0.44, now, { lit: 0.8, gate: 0.9 }); folks(pts(14, 326, 206, 48, 20, 6), now, { r: 5.4, c: BEN }); words(290, 184, 340, 200, ABNER, now * 1.4, 1 - t, 8, 14); prints(P, t, ABNER, 1.2, 0.05); const [x, y] = P(t); who(x, y - 6, 12.5, now, ABNER); dav(66, 232, 11, now, { crown: 1 });
    },
    feast({ now, s }) {
      // 二十个人围着一张席子
      const t = ramp(s, 0.2, 3), k = ramp(s, 2.6, 5); S.cedarRoom(now, {}); for (const x of [40, 360]) lamp(x, 224, now, 1, 1); fade(k, () => table(200, 248, 128)); dav(120, 206, 14, now, { crown: 1 }); who(lerp(470, 282, t), 206, 14, now, ABNER); for (let n = 0; n < 20; n++) { const b = n < 10, x = b ? 150 + n * 11.4 : 62 + (n - 10) * 31, y = b ? 218 - (n % 2) * 6 : 260 + (n % 2) * 4; one(lerp(x + 300, x, t), y, BEN, 4.8, 1, now); }
    },
    peace({ now, s }) {
      const t = ramp(s, 0.8, 6.6), P = curve([130, 226], [200, 258], [290, 246], [400, 178]); day(0.55); land(150); hebron(92, 200, 0.56, now, { lit: 0.7, gate: 0.9 }); road(P, 30, 14); dav(104, 228, 13, now, { crown: 1 }); prints(P, t * 0.8, ABNER, 1.1, 0.05); for (let n = 0; n < 20; n++) { const [x, y] = P(cl(t * 0.8 - 0.05 - RND[n] * 0.18)); one(x, y + (RND[n + 40] - 0.5) * 22, BEN, 4.4, 1, now); } const [x, y] = P(t * 0.8); who(x, y - 6, 11, now, ABNER); haze(x, y, 80, 50, 0.6 * t, '255,226,158');
    },
    spoil({ now, s }) {
      const t = ramp(s, 0, 4.4), k = ramp(s, 4.6, 6.6), P = curve([-60, 246], [40, 258], [140, 250], [208, 216]); day(0.4); land(150); hebron(272, 200, 0.56, now, { lit: 0.7, gate: 0.9 }); road(P, 34, 20); for (let n = 0; n < 16; n++) { const [x, y] = P(Math.max(0, t - 0.12 - RND[n] * 0.4)); one(x, y + (RND[n + 40] - 0.5) * 24, LAMP, 5, 1, now); } const [a, b] = P(Math.max(0, t - 0.32)), [c, d] = P(Math.max(0, t - 0.14)); S.donkey(a, b + 10, 0.8, 1, now, { walk: 1 }); S.heap(a - 60, b + 14, 0.4, 1); S.sheep(c, d + 14, 0.7, now, 0, 1, 1); S.sheep(c - 26, d + 16, 0.7, now, 0, 1, 1); const [x, y] = P(t); who(x, y - 6, 12.5, now, JOAB); one(250, 226, LAMP, 7, 1, now); words(244, 222, 214, 212, ABNER, now, k, 8, 12); prints((q) => [lerp(300, 396, q), lerp(222, 180, q)], k, ABNER, 1.2, 0.1);
    },
    whatdone({ now, s }) {
      const t = ramp(s, 0, 2), k = ramp(s, 2.8, 5.4); S.cedarRoom(now, {}); dav(110, 212, 14, now, { crown: 1 }); haze(262, 214, 90, 70, 0.6 * t, '255,120,90'); who(lerp(440, 262, t), 214, 14, now, JOAB); words(246, 208, 128, 206, JOAB, now * 1.5, t, 16, 14); wisp(270, 196, 288, 140, k, JOAB, 6); vision(236, 88, 120, 48, k, () => { box(80, 108, 320, 60, '#232c50'); hebron(262, 112, 0.3, now, { lit: 0.8 }); who(168, 96, 9, now, ABNER); for (let n = 0; n < 9; n++) { const q = n / 9; ell(lerp(180, 236, q), 104 + (n % 2) * 4, 1.7, 1.7); fill(`rgba(${ABNER},0.9)`); } });
    },
    sirah({ now, s }) {
      const t = ramp(s, 0.2, 2.8), k = ramp(s, 3.2, 7), P = curve([90, 220], [160, 256], [240, 256], [316, 216]); sky(0.8); land(150); hebron(74, 190, 0.42, now, { lit: 0.7, gate: 0.8 }); S.pool(350, 226, 24, 9, now); dav(74, 158, 7, now, { crown: 1, a: 0.7 }); who(112, 224, 10, now, JOAB); const q = k > 0 ? lerp(1, 0.16, k) : 1, [x, y] = P(q); who(x, y - 8, 12, now, ABNER); for (const d of [-0.07, 0.07]) { const [a, b] = P(cl(k > 0 ? q + d : t * 0.94 + d)); one(a, b + 5, LAMP, 6.4, 1, now); } prints(P, t, LAMP, 1, 0.05); if (k > 0) prints((e) => { const [a, b] = P(1 - e); return [a, b + 12]; }, k * 0.84, ABNER, 1.2, 0.06);
    },
    gate({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 4.4, 5.8), d = ramp(s, 6.2, 7.8); gateway(now, { lit: lerp(0.7, 0.22, Math.max(t * 0.5, k)) }); who(lerp(330, 176, t), lerp(236, 206, t), 12, now, JOAB, 1 - 0.3 * k); who(lerp(372, 216, t), lerp(240, 206, t), 13, now, ABNER, 1 - k); gone(216, 208, 13, ABNER, k); veil(0.3 * k); wisp(182, 192, 192, 130, d, JOAB, 5); vision(200, 98, 62, 34, d, () => { who(208, 98, 9, now, ASAHEL); for (let n = 1; n < 7; n++) { ell(204 - n * 7, 107 + (n % 2) * 3, 2.6, 1.6); fill(`rgba(${ASAHEL},${0.8 - n * 0.1})`); } });
    },
    guiltless({ now, s }) {
      const t = ramp(s, 1, 5); sky(1); land(170); hebron(308, 180, 0.46, now, { lit: 0.4, gate: 0.2 }); gone(308, 204, 9, ABNER, 0.9); above(130, 0.95 * t, now); dav(130, 220, 15, now, { crown: 1 }); seat(66, 240, 1.2); S.motes(130, 206, 10, 130, -2, -1.14, now, t, { n: 24, flow: 0.16, k: 1.3 });
    },
    curse({ now, s }) {
      // 一样一样落到约押家门前：用过的布、粗麻布、绕着线的纺锤、刀、空碗
      const X = [92, 146, 200, 254, 308]; sky(0.7); land(166); S.house(320, 200, 0.8, now, lerp(0.9, 0.15, ramp(s, 1, 7))); who(58, 200, 12, now, JOAB, lerp(1, 0.7, ramp(s, 1, 7))); X.forEach((x, n) => { const a = ramp(s, 0.8 + n * 1.2, 1.9 + n * 1.2), y = 252 - (1 - a) * 50; who(x, 218, 7.4, now, JOAB, lerp(0.9, 0.42, a)); fade(a, () => { if (n === 0) S.folded(x, y, 0.66, '#5a5468', '206,198,214'); else if (n === 1) rough(x, y, 0.66); else if (n === 2) { at(x, y - 6, -0.42, () => { seg(-27, 0, 27, 0, '90,64,40', 1, 4.6); seg(-27, 0, 27, 0, '216,164,108', 1, 2.6); shape([[-13, -2], [-6, -11, 4, -9], [12, -6, 18, -1.6], [18, 1.6], [12, 6, 4, 9], [-6, 11, -13, 2]]); g.closePath(); fill('#cfc4ac'); ink('255,246,222', 1, 1.1); for (let m = 0; m < 8; m++) seg(-9 + m * 3.2, -7.6 + m * 0.75, -7.4 + m * 3.2, 7.6 - m * 0.75, '120,100,76', 0.9, 0.9); ell(-15, 0, 3.2, 11); fill('#8a5a3c'); ink('240,190,140', 1, 1.2); }); shape([[x + 15, y - 11], [x + 22, y - 3, x + 14, y + 4], [x + 6, y + 10, x - 6, y + 7]]); ink('255,246,222', 0.95, 1.1); } else if (n === 3) sword(x - 22, y - 2, 0.62, 1.5); else S.bowl(x, y, 1.25, 0); }); });
    },
    why({ now, s }) {
      const t = ramp(s, 1, 3.6), k = ramp(s, 4, 5.4); sky(0.7); land(178); who(126, 224, 13, now, JOAB); who(172, 238, 12, now, ABISHAI); gone(312, 226, 12, ABNER, 1); wisp(146, 208, 176, 146, t, ASAHEL, 6); vision(206, 98, 128, 58, t, () => { box(60, 112, 300, 70, '#232c50'); S.pool(290, 100, 24, 8, now); gone(166, 112, 9, ASAHEL, k); who(166, 110, 9, now, ASAHEL, 1 - k); who(236, 108, 9, now, ABNER); at(208, 122, 1.42, () => { seg(0, 22, 0, -34, '206,150,96', 1, 2); seg(0, 22, 0, 16, '255,222,160', 1, 3.4); }); });
    },
    torn({ now, s }) {
      const t = ramp(s, 0.8, 3.6), k = ramp(s, 3.6, 5.6); sky(0.8); land(158); hebron(200, 162, 0.5, now, { lit: 0.4, gate: 0.3 }); dav(200, 196, 13, now, { crown: 1, a: 0.9 }); who(92, 200, 11, now, JOAB, 0.85); folks([[44, 206], [136, 206], [262, 206], [304, 200], [346, 208]], now, { r: 6.6, a: 0.8 }); rent(200, 234, 0.9, t, '#7a5c2e', '255,222,140'); rent(92, 234, 0.62, t, '#5a3a4c', JOAB); rent(306, 234, 0.62, t); fade(k, () => { for (const x of [40, 146, 254, 360]) rough(x, 256, 0.5); });
    },
    follow({ now, s }) {
      // 一队灯往坟那边走，王走在最后
      const t = ramp(s, 0, 7.2), P = curve([-70, 216], [80, 250], [200, 252], [336, 206]); sky(1); land(150); tomb(342, 200, 0.62, { shut: 0 }); road(P, 38, 16, 0.6); for (let n = 11; n >= 0; n--) { const [x, y] = P(cl(0.12 + t * 0.78 - n * 0.026)), e = n % 2 ? 11 : -11; one(x, y + e, LAMP, 5.6, 0.75, now); if (n % 3 === 0) lamp(x + 9, y + e + 6, now, 1, 0.5); } const [x, y] = P(cl(t * 0.78 - 0.22)); dav(x, y, 13, now, { crown: 1, a: 0.95 }); drop(x + 2, y + 13, y + 34, now, 1); prints(P, cl(t * 0.78 - 0.27), GOLD, 1.2, 0.05);
    },
    grave({ now, s }) {
      const t = ramp(s, 0.2, 2.6), P = pts(18, 200, 244, 176, 14, 9).filter(([x]) => Math.abs(x - 130) > 34); sky(1); land(176); tomb(262, 216, 1.12, { shut: t }); dav(130, 222, 14, now, { crown: 1, a: 0.9 }); folks(P, now, { r: 5.6, a: 0.75 }); const k = ramp(s, 2.4, 3.6); drop(126, 236, 262, now, k); drop(135, 236, 260, now + 1.6, k); P.forEach(([x, y], n) => { if (n % 2) drop(x, y + 6, y + 24, now + n * 0.7, ramp(s, 3.6, 5)); });
    },
    unbound({ now, s }) {
      const t = ramp(s, 1, 3), k = ramp(s, 3.4, 5.4); sky(1); land(180); tomb(306, 196, 0.72, { shut: 1 }); dav(66, 214, 13, now, { crown: 1, a: 0.9 }); words(82, 208, 270, 190, GOLD, now, ramp(s, 0, 1), 14, 30); mat(206, 262, 122); // 没有绑过的绳子，松松一段；没有锁过的铜链，两头开着
      fade(t, () => { const Q = () => shape([[112, 248], [126, 226, 146, 240], [166, 256, 178, 236]]); Q(); ink('90,68,44', 1, 7); Q(); ink('222,186,130', 1, 4.4); for (let n = 0; n < 12; n++) { const q = n / 11, x = 114 + q * 62, y = 240 - Math.sin(q * TAU) * 7; seg(x - 1.6, y - 2, x + 1.6, y + 2, '110,80,50', 0.8, 1); } });
      fade(k, () => { for (const [x, a0] of [[222, 0.6], [298, 3.6]]) for (const [c, w] of [['60,40,30', 8], ['150,104,70', 6], ['214,170,128', 1]]) { ell(x, 242, 13, 8, 0, a0, a0 + 4.8); ink(c, 1, w); } for (let n = 0; n < 5; n++) { ell(241 + n * 9.4, 247 + Math.sin(n) * 2, 5.4, n % 2 ? 1.6 : 3.6); ink('176,128,88', 1, 2.2); } });
    },
    fast({ now, s }) {
      const t = ramp(s, 0.6, 7); day(lerp(0.9, 0.2, t)); { const y = lerp(66, 160, t); haze(322, y, 110, 80, 1 - 0.5 * t, '255,170,100'); ell(322, y, 16, 16); fill('#ffc27a'); } land(152); hebron(110, 166, 0.46, now, { lit: 0.4 }); dav(130, 212, 14, now, { crown: 1, a: 0.9 }); mat(212, 252, 130); loaf(176, 246, 1.1); S.bowl(212, 248, 1.2, 1); loaf(250, 246, 1.1); folks([[290, 208], [316, 222], [342, 206], [318, 242], [350, 238]], now, { r: 7, a: 1 }); words(280, 208, 150, 206, LAMP, now, 1 - ramp(s, 3, 4), 10, 14);
    },
    known({ now, s }) {
      const t = ramp(s, 0.8, 6); sky(1); land(110); hebron(200, 200, 0.44, now, { lit: 0.8 }); dav(200, 224, 12, now, { crown: 1 }); [[70, 140, 0.24], [146, 128, 0.2], [262, 130, 0.2], [340, 148, 0.24], [60, 200, 0.28], [344, 206, 0.28], [104, 250, 0.3], [304, 254, 0.3]].forEach(([x, y, k], n) => { const a = ramp(t, n * 0.09, n * 0.09 + 0.35); village(x, y, k, 0.12 + 0.88 * a, now, n * 0.17); haze(x, y - 12, 60, 36, a); for (let m = 0; m < 4; m++) { const q = cl(a * 1.4 - m * 0.13); if (q > 0 && q < 1) { ell(lerp(200, x, q), lerp(204, y - 6, q), 2, 2); fill('rgba(255,226,158,0.9)'); } } });
    },
    prince({ now, s }) {
      const t = ramp(s, 0.6, 5); sky(1); land(170); dav(74, 214, 13, now, { crown: 1, a: 0.95 }); folks([[112, 232], [138, 244], [168, 250]], now, { r: 6.4, a: 0.85 }); tomb(290, 214, 0.9, { shut: 1 }); who(290, 104, 16, now, ABNER, 1 - t); gone(290, lerp(104, 236, t), 15, ABNER, t); spear(lerp(344, 312, t), lerp(214, 252, t), 74, 1, lerp(0.06, 1.42, t)); veil(0.12 * t);
    },
    weak({ now, s }) {
      const t = ramp(s, 0.4, 3.4), k = ramp(s, 4, 7); sky(1); land(170); above(110, 0.9 * k, now); dav(110, 214, lerp(14, 10.5, t), now, { crown: 1, a: lerp(1, 0.65, t) }); who(268, 210, lerp(11, 17, t), now, JOAB); who(322, 222, lerp(10, 15, t), now, ABISHAI); for (const [x, y] of [[294, 236], [350, 246]]) spear(x, y, 70, 1, 0.04);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
