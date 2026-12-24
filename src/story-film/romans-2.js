// 《罗马书》第 2 章的画面：评断别人的人自己也做同样的事；上帝不偏待人；写在心里的律法；心里的记号。
// 光色照第 1 章。这一章里被问话的「你」一直是同一点淡紫的光（路加福音里文士的颜色），外族人淡绿；写在心里的律法 = 灯火里的字，不画心脏。
import { GOLD, L, LAMP, PALE, R, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { carve } from './1corinthians-1.js';
import { BRONZE, CLAY, FAIR, RED, SIN, SOFT, roman } from './romans-1.js';

export const YOU = '196,172,240', NATION = '150,214,206';
export const BEATS = [
  { at: '自己也做同样的事', set: 'same', dur: 8, p: {} },
  { at: '你以为你能逃脱', set: 'escape', dur: 8, p: {} },
  { at: '是要领你悔改', set: 'turn', dur: 8, p: {} },
  { at: '为自己积攒愤怒', set: 'store', dur: 8, p: {} },
  { at: '恒心行善', set: 'steady', dur: 8, p: {} },
  { at: '只顾自己', set: 'selfish', dur: 7.5, p: {} },
  { at: '上帝不偏待人', set: 'even', dur: 8, p: {} },
  { at: '凡在律法之下', set: 'both', dur: 7.5, p: {} },
  { at: '不是听律法的人', set: 'doers', dur: 8, p: {} },
  { at: '凭着本性做了', set: 'nature', dur: 8, p: {} },
  { at: '写在他们心里', set: 'heart', dur: 9, p: {} },
  { at: '审判人隐秘之事', set: 'hidden', dur: 8, p: {} },
  { at: '你既然称为犹太人', set: 'boast', dur: 7.5, p: {} },
  { at: '瞎子的向导', set: 'guide', dur: 7.5, p: {} },
  { at: '自己偷窃吗', set: 'steal', dur: 8, p: {} },
  { at: '你憎恶偶像', set: 'rob', dur: 8, p: {} },
  { at: '因你们在外族人当中', set: 'name', dur: 8, p: {} },
  { at: '割礼（割去包皮的仪式', set: 'mark', dur: 7.5, p: {} },
  { at: '却成全律法的人', set: 'counted', dur: 8, p: {} },
  { at: '外表上的犹太人', set: 'inside', dur: 8, p: {} },
  { at: '不是从人来的', set: 'praise', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const RND = (() => { const q = seeded(911); return Array.from({ length: 300 }, () => q()); })();

/** 第 3 到 8 章也用：刻在火光里的字、大油灯、火石刀和叠好的布、麦堆、草顶圆屋。K = roman(K0) */
export const inner = (K) => {
  const { g, at, ell, fill, haze, ink, path, poly, seg, flame, box } = K;
  /** 一行行古字，中心 (x, y)，宽 w；k 写到几成 */
  const runes = (x, y, w, rows, k, { c = '122,62,18', a = 1, z = 1 } = {}) => { g.beginPath(); carve(g, x, y, w, rows, 11 * z, { k, z: 1.45 * z, m: 3 }); ink(c, a, 1.6 * z); };
  /** 一盏很大的油灯：灯嘴在 (x, y)，火苗又高又宽，里面写得下字；gilt 外面镶了金饰 */
  const bigLamp = (x, y, z, now, lit = 1, k = 0, { gilt = 0 } = {}) => { haze(x, y - 50 * z, 170 * z, 0.75 * lit); at(x, y, 0, () => { g.scale(z, z); if (lit > 0.02) { flame(0, 2, 128 * lit, 40 * lit, now * 1.6, '238,150,66', 0.95); flame(0, 0, 112 * lit, 33 * lit, now * 1.6 + 0.4, '255,216,134', 1); } }); if (k > 0.01) runes(x, y - 42 * z, 50 * z, 4, k, { z: 1.05 * z }); at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.arc(98, 0, 8, -2.3, 2.1); ink(CLAY, 1, 4.5); g.beginPath(); g.moveTo(-34, -8); g.bezierCurveTo(-46, -6, -44, 6, -28, 12); g.bezierCurveTo(-8, 24, 10, 32, 42, 32); g.bezierCurveTo(78, 32, 98, 18, 96, 2); g.bezierCurveTo(94, -14, 66, -20, 42, -19); g.bezierCurveTo(16, -18, -8, -4, -34, -8); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 2); ell(50, -9, 30, 5.5); ink(CLAY, 0.8, 1.4); ell(50, -9, 7, 2); fill('#1a1210'); ink(CLAY, 0.9, 1); if (gilt) for (let n = 0; n < 7; n++) { ell(-14 + n * 15, 17, 5, 6); fill('#a8843e'); ink(GOLD, 1, 1.4); } }); };
  /** 石刀和叠好的布，放在石台上；(x, y) 台面 */
  const flint = (x, y, z, a = 1) => at(x, y, 0, () => { g.scale(z, z); for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(-56, -8 - n * 7, 46 - n * 2, 7, 2); fill('#8f95b4'); ink('236,240,255', a, 1); } poly([[8, -10], [14, -15], [38, -15], [54, -8], [40, -3], [14, -3]], '#7f8bab', '236,242,255', a, 1.5); for (const [p, q, r, s] of [[18, -14, 22, -4], [30, -15, 32, -4], [42, -13, 40, -4]]) seg(p, q, r, s, '236,242,255', 0.6 * a, 0.9); box(-2, -13, 14, 8, '#5a3d26', CLAY, a, 1.2); });
  /** 一堆麦子 */
  const heap = (x, y, w, h, a = 1) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.55, y - h * 0.4, x - w * 0.2, y - h * 0.92); g.quadraticCurveTo(x, y - h * 1.08, x + w * 0.22, y - h * 0.9); g.quadraticCurveTo(x + w * 0.6, y - h * 0.36, x + w, y); g.closePath(); fill('#8a6a34'); ink(GOLD, a, 1.6); g.beginPath(); for (let n = 0; n < 60; n++) { const u = RND[n] * 2 - 1, v = RND[n + 70] * (1 - Math.abs(u)) * 0.85, X = x + u * w * 0.92, Y = y - v * h - 2; g.moveTo(X, Y); g.lineTo(X + 4, Y - 2.6); } ink('255,226,158', 0.8 * a, 1.5); };
  /** 草顶圆屋：别族的村子 */
  const thatch = (x, y, z, lit = 0) => { box(x - 24 * z, y - 24 * z, 48 * z, 24 * z, '#3a2f36', CLAY, 1, 1.3); g.beginPath(); g.moveTo(x - 32 * z, y - 21 * z); g.quadraticCurveTo(x - 20 * z, y - 47 * z, x, y - 50 * z); g.quadraticCurveTo(x + 20 * z, y - 47 * z, x + 32 * z, y - 21 * z); g.closePath(); fill('#5a4a30'); ink('226,190,132', 1, 1.4); for (let n = -4; n <= 4; n++) seg(x + n * 2.6 * z, y - 48 * z + Math.abs(n) * 1.6 * z, x + n * 7 * z, y - 22 * z, '226,190,132', 0.55, 0.9); if (lit) haze(x, y - 12 * z, 40 * z, 0.7 * lit); box(x - 7 * z, y - 18 * z, 14 * z, 18 * z, lit ? `rgba(250,196,110,${lit})` : '#0a1020', CLAY, 0.9, 1); };
  return { runes, bigLamp, flint, heap, thatch };
};

const sets = (K0) => {
  const K = roman(K0), { g, at, ell, fill, hills, ink, jar, light, path, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, loaf, table, people, feet, sheep, papyrus, road, milestone, flow, tileHouse, room, sack, temple, both, far, gloom, ledge, one, slab, step, sun, tree, house, bowl } = K;
  const { bigLamp, flint, heap, thatch } = inner(K);
  const you = (x, y, r = 8.6, a = 1) => one(x, y, YOU, r, a, 0.5);
  /** 一堆偷来的东西：两只口袋、散开的钱 */
  const loot = (x, y, z, a = 1) => { sack(x - 15 * z, y, z, a); sack(x + 17 * z, y + 2, z * 0.9, a); fade(a, () => { for (let n = 0; n < 6; n++) { ell(x - 20 * z + n * 9 * z, y + 5 + (n % 2) * 3, 5 * z, 2.4 * z); fill('#a8843e'); ink(GOLD, 1, 0.9); } }); };
  /** 圆扁的饼 */
  const flat = (x, y, z = 1) => { ell(x, y, 13 * z, 5.4 * z); fill('#8a5e36'); ink(CLAY, 1, 1.4); for (const [a, b] of [[-6, -1], [1, 1.6], [6, -1.4], [-1, -2.6]]) { ell(x + a * z, y + b * z, 1.5 * z, 0.8 * z); fill('#4a3020'); } };
  return {
    same({ s, now }) {
      const H = 212, k = ramp(s, 0.2, 1.6), t = ramp(s, 3, 6.4); scene(H, 0.85, 0.5); // 他举灯照别人身边的赃物；灯光往回一转，他自己家里也是一样的一堆
      tileHouse(-70, H, 84, 60, 0.2); box(18, 104, 120, H - 104, '#1b1a2c', CLAY, 1, 1.8); poly([[12, 106], [24, 93], [132, 93], [144, 106]], '#5e382c', CLAY, 1, 1.5); for (let n = 1; n < 9; n++) seg(24 + n * 12, 93, 12 + n * 14.67, 106, CLAY, 0.45, 1); haze(76, 180, 100, 0.95 * t, '244,176,96'); loot(66, H - 4, 1.25, 0.12 + 0.88 * t); gloom(66, 176, 60, 0.5 * t, now);
      const X = 196; haze(320, 196, 110, 0.95 * k * (1 - 0.75 * t), '244,176,96'); loot(330, 240, 1.15, 0.3 + 0.7 * k * (1 - 0.4 * t)); gloom(346, 212, 52, 0.55 * k, now + 2); one(286, 236, LAMP, 8, 1); const lx = lerp(224, 164, t); lamp(lx + 14, 190 - Math.sin(Math.PI * t) * 16, 0.95, now); you(X, 224, 10); flow((u) => [lerp(X + 12, 280, u), lerp(218, 230, u) - Math.sin(Math.PI * u) * 12], now, { n: 6, k, a: 1 - t, c: YOU, sp: 0.35 }); far(now, 0.4);
    },
    escape({ s, now }) {
      sky(0.9); hills(156, L, R, 0.7); ground(158, 0.4); const k = ramp(s, 0.2, 5), f = (t) => [lerp(-30, 330, t), 228 + Math.sin(t * 8) * 12]; road((t) => [lerp(L, 380, t), 236 + Math.sin(t * 9) * 6], () => 15, { n: 40 }); milestone(120, 206, 26); // 他一路跑，躲到墙后面；上面的光一直跟着，墙后也是亮的
      const [x, y] = f(k), X = x; haze(X, 150, 150, 0.75); sun(X - 8, 40, 14, now, 1); flow((t) => [lerp(X - 8, X, t), lerp(56, y - 14, t)], now, { n: 10, sp: 0.3, a: 0.8 }); box(256, 156, 34, 92, '#26335a', PALE, 1, 1.6); box(250, 148, 46, 9, '#2d3c6a', PALE, 1, 1.4); g.beginPath(); for (let r = 1; r < 6; r++) { g.moveTo(256, 156 + r * 15); g.lineTo(290, 156 + r * 15); g.moveTo(r % 2 ? 268 : 278, 156 + r * 15); g.lineTo(r % 2 ? 268 : 278, 141 + r * 15); } ink(PALE, 0.4, 1); feet(-30, X - 8, 244, 1, 0.75, YOU); you(X, y - step(now * 1.5, k < 1), 9);
    },
    turn({ s, now }) {
      sky(0.9); hills(150, L, R, 0.7); ground(152, 0.4); const f = (t) => [lerp(40, 372, t), 216 + Math.sin(t * 5) * 18 + 14 * t]; road(f, (t) => lerp(9, 17, t), { n: 24 }); sun(56, 84, 17, now, 1); gloom(390, 210, 120, 0.95, now); // 他正往暗处走；光一点点落到路上，他停住，回头，往光那边走
      const t = s < 2.4 ? lerp(0.5, 0.74, ease(s / 2.4)) : lerp(0.74, 0.2, ease(cl((s - 3) / 4.6))), [x, y] = f(t), q = ramp(s, 1, 3); for (let n = 0; n < 13; n++) { const u = 0.06 + n * 0.055, [a, b] = f(u), o = cl(q * 2 - n / 13); haze(a, b, 20, 0.7 * o); light(a, b + (n % 2 ? 4 : -4), 2.6, GOLD, o); } flow((u) => [lerp(70, x, u), lerp(92, y - 14, u) - Math.sin(Math.PI * u) * 36], now, { n: 12, k: q, sp: 0.22 }); const w = ramp(s, 4, 7); haze(x, y - 9, 50 + 40 * w, 0.4 + 0.5 * w, w > 0.3 ? GOLD : YOU); light(x, y - 9 - step(now, s < 2.4 || (s > 3 && s < 7.6)), 9.4, YOU, 1); far(now, 0.4);
    },
    store({ s, now }) {
      const H = 232, d = ramp(s, 4.6, 7.6); sky(0.8); hills(H - 6, L, R, 0.5); ground(H); gloom(200, 10, 200, 0.9 * d, now + 5); box(52, 78, 296, H - 78, '#1a1828', CLAY, 1, 2); box(42, 68, 316, 11, '#4a3428', CLAY, 1, 1.6); // 他的库房：一罐一罐往架子上存，存的都是暗红的烟
      for (const y of [140, 206]) { box(74, y, 236, 6, '#5a4030', CLAY, 1, 1.3); for (const e of [92, 192, 292]) { path([[e, y + 6], [e, y + 15], [e - 10, y + 6]]); ink(CLAY, 0.8, 1.1); } } const N = 10, k = cl(s / 5.6) * N; for (let n = 0; n < N; n++) { const q = cl(k - n), r = Math.floor(n / 5), X = 100 + (n % 5) * 46, Y = r ? 140 : 206, x = lerp(334, X, ease(q)), y = lerp(214, Y, ease(q)) - Math.sin(Math.PI * q) * 20; if (q <= 0) continue; gloom(x, y - 38, 26, 0.9 * (q > 0.9 ? 1 : 0.6), now + n); jar(x, y, 44, 1); haze(x, y - 40, 20, 0.95, SIN); } you(330 - 10 * Math.abs(Math.sin(now * 2)) * (s < 5.6 ? 1 : 0), 218, 9.4); haze(200, 160, 220, 0.4 * d, SIN); far(now, 0.35);
    },
    steady({ s, now }) {
      sky(1); hills(170, L, R, 0.7); const T = (x) => (x > 340 ? 114 + Math.sin(x * 0.06) * 3 : 236 - 122 * ease(cl((x - 60) / 280)) + Math.sin(x * 0.06) * 3), P = []; for (let x = L; x <= R; x += 8) P.push([x, T(x)]); path(P); g.lineTo(R, 420); g.lineTo(L, 420); g.closePath(); fill('#18233f'); path(P); ink(PALE, 0.9, 1.5); for (let n = 0; n < 40; n++) { const x = lerp(-60, 460, RND[n]), y = T(x) + 14 + RND[n + 50] * 90; seg(x, y, x + 9, y - 4, PALE, 0.2, 0.9); }
      const k = ramp(s, 0.2, 7), e = ramp(s, 5.2, 7.6); sun(356, 62, 15, now, 0.55 + 0.45 * e); const x = lerp(46, 306, k); // 一步一步往上走；路上把灯火分给坐在暗处的人，他们也跟着亮了
      for (let n = 0; n < 22; n++) { const u = 46 + n * 12; if (u < x - 6) { ell(u, T(u) + (n % 2 ? 5 : 1), 2.8, 1.4, -0.3); fill(`rgba(${GOLD},0.85)`); } } [[112, 18], [190, 22], [262, 20]].forEach(([u, d]) => { const q = ramp(x, u - 10, u + 26); both(u, T(u) + d + 4, 6.4, q); if (q > 0 && q < 1) flow((t) => [lerp(x, u, t), lerp(T(x) - 10, T(u) + d, t) - Math.sin(Math.PI * t) * 10], now, { n: 4, sp: 0.6 }); }); lamp(x + 28, T(x + 28) - 8, 0.75, now); both(x, T(x) - 11 - step(now, k < 1), 9, 0.25 + 0.75 * e);
    },
    selfish({ s, now }) {
      const H = 232, k = ramp(s, 0.2, 3.2), d = ramp(s, 2.6, 6.6); scene(H, 0.8, 0.5); heap(250, H, 66 + 24 * k, 40 + 52 * k); // 麦子全归他一个，墙越砌越高，外面的人碗是空的；暗红的烟压下来
      for (let r = 0; r < Math.floor(1 + 6 * k); r++) for (let n = 0; n < 2; n++) box(132 + n * 15 - (r % 2) * 5, H - 13 - r * 13, 15, 13, '#2b3a68', PALE, 1, 1.2); gloom(262, lerp(-20, 96, d), 120, d, now); one(326, 222, RED, 10); for (let n = 0; n < 3; n++) { const x = 28 + n * 34; light(x, 214 - (n % 2) * 6, 7, LAMP, 1); bowl(x + 14, 246, 12, null); } flow((t) => [lerp(100, 250, t), lerp(236, 186, t) - Math.sin(Math.PI * t) * 90], now, { n: 9, a: 1 - ramp(s, 2.6, 4), sp: 0.3 }); far(now, 0.35);
    },
    even({ s, now }) {
      const H = 216, k = ramp(s, 0.6, 6.4), y = lerp(200, 52, k); sky(1 - 0.6 * k); dawn(0.75 * k); haze(200, y, 260, 0.9 * k); sun(200, y, 18, now, ramp(s, 0.2, 1.4), 1.4); hills(H - 14, L, R, 0.9); ground(H - 8, 0.5); // 墙两边是两种房子、两种人；太阳升起来，照得一样亮
      box(192, 150, 16, 92, '#26335a', PALE, 1, 1.5); box(187, 143, 26, 8, '#2d3c6a', PALE, 1, 1.3); house(50, H, 76, 62, k); house(136, H, 62, 50, k); house(-50, H, 84, 66, k); tileHouse(262, H, 66, 46, k); tileHouse(350, H, 80, 56, k); tileHouse(450, H, 80, 60, k); [[26, 238], [60, 246], [94, 236], [130, 247], [164, 238]].forEach(([x, y0]) => { both(x, y0, 6.8, k); both(400 - x, y0, 6.8, k, SOFT, NATION); });
    },
    both({ s, now }) {
      const H = 224, a = ramp(s, 0.6, 3), b = ramp(s, 3.2, 6.2); scene(H, 0.8, 0.4); // 左边的村子没有石版，右边的人有；走错了，两边都进了暗处
      thatch(34, H, 1); thatch(104, H, 1.1); thatch(-70, H, 1.1); house(258, H, 60, 50, 0.4); house(440, H, 80, 60, 0.4); ledge(338, H, 92, 16); haze(338, 168, 90, 0.8 * (1 - 0.6 * b)); slab(312, 170, 0.95, { tilt: -0.05 }); slab(364, 169, 0.95, { tilt: 0.05 }); flow((t) => [lerp(338, 300, t), lerp(180, 240, t)], now, { n: 6, k: b, c: RED, sp: 0.3 }); gloom(70, 236, 100, 0.95 * a, now); gloom(310, 240, 100, 0.95 * b, now + 3);
      [[30, 240], [58, 250], [86, 238], [116, 248]].forEach(([x, y]) => { light(x, y, 7, NATION, 1 - a); one(x, y, RED, 7, a * 0.85, 0.3); }); [[270, 240], [298, 250], [328, 240], [356, 250]].forEach(([x, y]) => { light(x, y, 7, LAMP, 1 - b); one(x, y, RED, 7, b * 0.85, 0.3); });
    },
    doers({ s, now }) {
      const H = 234, k = ramp(s, 1.4, 4), q = ramp(s, 4, 6.4); scene(H, 0.9, 0.5); room(104, H, 190, 140, { now, hang: false }); papyrus(66, 150, 82, 50, { cols: 2 }); lamp(146, 152, 0.8, now); table(146, 154, 50, 22); // 一屋子人都在听；只有一个起身出门，把饼送给坐在路边的人，两个人都亮了
      [[34, 222], [58, 210], [84, 224], [112, 210], [142, 224]].forEach(([x, y]) => light(x, y, 6.8, LAMP, 0.85)); box(190, 172, 18, H - 172, '#0a1020', CLAY, 1, 1.6); const x = lerp(166, 292, k); tree(388, H + 2, 96, now); feet(196, x, 246, 1, 0.7, GOLD); sun(286, 40, 11, now, q); haze(x, 216, 90, 0.6 * q); both(x, 220 - step(now, k > 0 && k < 1), 8, q); const u = ramp(s, 4, 5.2); flat(lerp(x + 24, 316, u), lerp(218, 240, u)); flat(lerp(x + 27, 338, u), lerp(212, 244, u)); both(352, 222, 6.6, q);
    },
    nature({ s, now }) {
      const H = 206; scene(H, 1, 0.7); const k = ramp(s, 0.8, 5.4), e = ramp(s, 4.4, 7); for (const [x, z] of [[40, 1.35], [120, 1], [-80, 1.3], [470, 1.4]]) thatch(x, H, z); thatch(348, H, 1.35, 0.15 + 0.85 * e);
      // 没有石版的村子：一个人找到走失的羊，自己牵着送回主人门口；光从他里面亮出来
      const x = lerp(96, 276, k); sheep(x + 36, 246, 1.15, s < 5.4 ? now : 0, 1); path([[x + 8, 228], [x + 20, 236], [x + 32, 232]]); ink(CLAY, 1, 1.6); feet(96, x, 250, 1, 0.7, GOLD); haze(x, 226, 40 + 70 * k, 0.85 * k); both(x, 226 - step(now, k > 0 && k < 1), 9, 0.1 + 0.9 * k, SOFT, NATION); light(368, 226, 8, NATION, 1); people([[64, 238, 1], [30, 246, 2]], now, 1, 6, NATION); far(now, 0.4);
    },
    heart({ s, now }) {
      sky(0.6); ground(236, 0.4); haze(190, 120, 260, 0.6); bigLamp(178, 196, 1.28, now, 1, cl((s - 0.4) / 4)); // 灯火里一行行写着字；两边两点小光轮着说话，一点来责问，一点来辩护
      const a = ramp(s, 4, 5), t = Math.sin(now * 1.5); [[58, 140, RED, 1], [332, 118, NATION, -1]].forEach(([x, y, c, e]) => { const on = 0.45 + 0.55 * cl(0.5 + e * t); one(x + e * 6 * on, y, c, 8 + 2 * on, a, 0.5 * on); flow((u) => [lerp(x + e * 14, 178 - e * 50, u), lerp(y, 122, u) - Math.sin(Math.PI * u) * 12], now, { n: 6, k: a, c, a: on, sp: 0.35 }); });
    },
    hidden({ s, now }) {
      const H = 134, k = ramp(s, 1, 5.6); sky(0.9); sun(200, 26, 14, now, ramp(s, 0.4, 2)); hills(H, L, R, 0.6); poly([[L, H], [R, H], [R, 420], [L, 420]], '#241d28', CLAY, 0.8, 1.5); for (let n = 0; n < 60; n++) { const x = lerp(L, R, RND[n]), y = H + 12 + RND[n + 60] * 130; seg(x, y, x + 8, y + 2, CLAY, 0.22, 1); } tileHouse(200, H + 1, 128, 62, 0.4); tileHouse(-10, H, 80, 48, 0.4); tileHouse(410, H, 80, 48, 0.4); // 光从地面一直透到地底下，埋着藏着的东西全看得见了
      { const q = g.createLinearGradient(0, H, 0, H + 150); q.addColorStop(0, `rgba(255,214,140,${0.55 * k})`); q.addColorStop(1, 'rgba(255,206,120,0)'); g.fillStyle = q; g.fillRect(L, H, R - L, 150 * k); } const seen = (d) => 0.08 + 0.92 * ramp(k, d, d + 0.25);
      const hole = (x, y, w, h) => { poly([[x - w, y - h * 0.2], [x - w * 0.7, y - h * 0.9], [x - w * 0.1, y - h], [x + w * 0.6, y - h * 0.86], [x + w, y - h * 0.1], [x + w * 0.8, y + h * 0.8], [x, y + h], [x - w * 0.8, y + h * 0.76]], '#110d16', CLAY, 0.7, 1.2); }; hole(96, 198, 46, 30); hole(206, 224, 50, 30); hole(310, 190, 50, 28); fade(seen(0.3), () => sack(96, 220, 1.05)); fade(seen(0.6), () => { jar(192, 246, 42, 1); jar(222, 246, 36, 1); for (let n = 0; n < 5; n++) { ell(204 + n * 5, 247 - (n % 2) * 3, 4, 1.8); fill('#a8843e'); ink(GOLD, 1, 0.8); } }); fade(seen(0.3), () => at(306, 192, 0.2, () => { poly([[-12, -5], [22, -4], [36, 0], [22, 4], [-12, 5]], '#7f8bab', '232,240,255', 1, 1.4); box(-15, -5, 4, 10, '#8a6a3a', BRONZE, 1, 1.2); box(-34, -4, 19, 8, '#5a3d26', CLAY, 1, 1.1); })); flow((t) => [200 + Math.sin(t * 7) * 60 * t, lerp(H + 6, 240, t)], now, { n: 14, k, sp: 0.2 });
    },
    boast({ s, now }) {
      const H = 232, k = ramp(s, 0.4, 5); scene(H, 0.8, 0.4); for (let n = 0; n < 3; n++) box(200 - 110 + n * 22, H - 16 - n * 16, 220 - n * 44, 16, '#26335a', PALE, 1, 1.3); haze(210, 110, 150, 0.8 * k); slab(186, 146, 1.2, { tilt: -0.05, lit: k, glow: 0.4 * k }); slab(246, 145, 1.2, { tilt: 0.05, lit: k, glow: 0.4 * k }); // 他靠着两块石版，一级一级站到最高；底下的人都看着他
      const h = ramp(s, 1.4, 5.2), X = lerp(64, 142, h), Y = lerp(224, 168, h) - Math.abs(Math.sin(h * 9)) * 6; haze(X, Y, 90, 0.4 * h, YOU); you(X, Y, 10 + 2 * h); [[40, 244], [70, 252], [118, 248], [262, 250], [300, 246], [338, 252], [370, 244]].forEach(([x, y]) => light(x, y, 6.4, LAMP, 0.9)); flow((t) => [lerp(154, 280, t), lerp(162, 240, t) - Math.sin(Math.PI * t) * 60], now, { n: 8, k: ramp(s, 4, 6), c: YOU, sp: 0.3 }); far(now, 0.4);
    },
    guide({ s, now }) {
      sky(0.45); hills(156, L, R, 0.4); g.fillStyle = '#0c1226'; g.fillRect(L, 156, R - L, 400); const f = (t) => [lerp(-420, 560, t), 238 - 40 * t + Math.sin(t * 9) * 12], k = ramp(s, 0, 7); road(f, () => 13, { n: 50, a: 0.8 }); // 黑夜里他提着灯走在前头，后面的人扶着同一根绳子跟着
      const T = lerp(0.56, 0.76, k), P = (d) => f(T - d), [x, y] = P(0); haze(x + 16, y - 24, 130, 0.95, '244,176,96'); lamp(x + 36, y - 22, 1.15, now); const C = []; for (let q = 0.015; q < 0.16; q += 0.012) { const [a, b] = P(q); C.push([a, b - 1 + Math.sin(q * 90) * 2]); } path(C); ink(CLAY, 0.9, 1.6); you(x, y - 12 - step(now, k < 1), 10); [0.04, 0.068, 0.096, 0.124, 0.152].forEach((d, n) => { const [a, b] = P(d); light(a, b - 9 - step(now + n, k < 1), 7 - (n > 2 ? 1.6 : 0), LAMP, 0.6); }); for (let n = 0; n < 7; n++) K0.palm(-150 + n * 130, 158, 40, 0.3);
    },
    steal({ s, now }) {
      const H = 228, n1 = ramp(s, 2.6, 3.8), k = ramp(s, 3.8, 7); scene(H, 0.9 - 0.3 * n1, 0.5); tileHouse(322, H, 96, 72, 0.6 * (1 - n1)); box(16, 84, 150, H - 84, '#241f33', CLAY, 1, 1.9); poly([[9, 86], [22, 71], [160, 71], [173, 86]], '#5e382c', CLAY, 1, 1.6); for (let n = 1; n < 11; n++) seg(22 + n * 12.55, 71, 9 + n * 14.9, 86, CLAY, 0.45, 1); haze(90, 150, 100, 0.8 * (1 - n1), '244,176,96'); papyrus(90, 136, 104, 54, { cols: 2 }); // 白天在屋里教「不可偷窃」；灯一灭，他从别人家门口拖着口袋往回走
      fade(1 - 0.85 * n1, () => { [[40, 214], [70, 220], [130, 214]].forEach(([x, y], m) => { light(x, y, 6.4, LAMP, 1); flow((t) => [lerp(100, x, t), lerp(190, y, t)], now, { n: 3, c: YOU, sp: 0.35, a: 1 - n1, ph: m * 0.3 }); }); }); if (n1 > 0) { g.fillStyle = `rgba(5,7,18,${0.42 * n1})`; g.fillRect(L, -400, R - L, 1100); } const x = s < 3.4 ? 100 : lerp(300, 206, k); if (s >= 3.4) fade(n1, () => { haze(x + 24, 230, 60, 0.6, SIN); sack(x + 34, 248, 1.15); path([[x + 6, 234], [x + 20, 222], [x + 32, 216]]); ink(CLAY, 1, 1.8); feet(300, x, 254, 1, 0.7, YOU); }); you(x, s < 3.4 ? 190 : 234 - step(now, k > 0 && k < 1), 9.4, s < 3.4 ? 1 - ramp(s, 2.6, 3.4) : ramp(s, 3.4, 4)); 
    },
    rob({ s, now }) {
      const H = 206, k = ramp(s, 2.6, 7), g0 = ramp(s, 2, 3), back = ramp(s, 0, 1.6); scene(H, 0.75, 0.5); temple(116, H, 178, 136, 1); haze(116, 170, 70, 0.55, '236,150,80'); ledge(116, H - 12, 34, 14); poly([[104, 180], [106, 160], [112, 148], [122, 148], [127, 160], [128, 180]], '#6a4a34', BRONZE, 1, 1.5); for (const y of [166, 172]) seg(108, y, 124, y, BRONZE, 0.8, 1); // 他嘴上憎恶庙里的像，却从庙里捧着金器出来
      const x = s < 2 ? lerp(300, 162, back) : lerp(162, 300, k), y = 228; feet(176, x, 246, k > 0.05 ? 1 : 0, 0.7, YOU); [[0, -4], [24, 3]].forEach(([d, e]) => { const X = 0, Y = 0; g.save(); g.translate(x + 34 + d * 1.5, y + 20 + e); g.scale(1.6, 1.6); haze(X, Y - 8, 34, 0.7 * g0); fade(g0, () => { g.beginPath(); g.moveTo(X - 9, Y - 20); g.quadraticCurveTo(X - 13, Y - 6, X - 4, Y - 4); g.lineTo(X - 6, Y); g.lineTo(X + 6, Y); g.lineTo(X + 4, Y - 4); g.quadraticCurveTo(X + 13, Y - 6, X + 9, Y - 20); g.closePath(); fill('#a8843e'); ink('255,226,158', 1, 1.5); ell(X, Y - 20, 9, 2.6); fill('#4a3a1e'); ink('255,226,158', 1, 1.2); }); g.restore(); }); gloom(x, y, 56, 0.6 * k, now); you(x, y - step(now, (k > 0 && k < 1) || (back > 0 && back < 1)), 9.4); house(376, H, 66, 54, 0.3); far(now, 0.4);
    },
    name({ s, now }) {
      sky(0.9); const k = ramp(s, 0.8, 5), d = ramp(s, 3.4, 7); hills(150, L, R, 0.7); ground(152, 0.4); sun(200, 48, 18, now, 1 - 0.7 * d); gloom(200, 50, 120, 0.8 * d, now, '92,50,70'); house(200, 204, 70, 56, 0.4); ledge(262, 204, 34, 10); slab(262, 174, 0.62, {}); you(158, 218, 9); // 他家冒出来的烟飘到各处的城；人抬头看，光给烟遮住了
      [[40, 186, 0.9], [66, 250, 1.2], [354, 184, 0.9], [340, 250, 1.2], [-80, 220, 1.2], [490, 220, 1.2]].forEach(([x, y, z], n) => { const q = ramp(s, 1.6 + n * 0.3, 4.2 + n * 0.3); for (const [dx, dy] of [[-18, -3], [18, -2], [0, 6]]) tileHouse(x + dx * z, y + dy * z, 27 * z, 19 * z, 1 - q); for (let m = 0; m < 5; m++) { const t = (now * 0.12 + m / 5) % 1; if (t < q) gloom(lerp(200, x, t), lerp(170, y - 24, t) - Math.sin(Math.PI * t) * 40, 26, 0.6, now + m, '110,50,70'); } gloom(x, y - 12, 34 * z, 0.5 * q, now + n, '92,50,70'); }); gloom(200, 160, 50, 0.7 * k, now); [[112, 224], [134, 236], [270, 238], [292, 226]].forEach(([x, y]) => light(x, y, 6.6, NATION, 1 - 0.4 * d));
    },
    mark({ s, now }) {
      const H = 232, k = ramp(s, 2.6, 4.2), d = ramp(s, 3.6, 6); scene(H, 0.85, 0.5); haze(150, 150, 190, 0.75 * (1 - d)); ledge(126, H, 172, 50); flint(108, H - 57, 1.15); lamp(196, H - 57, 0.95, now, 1 - d); // 石刀和叠好的布放在那里；旁边的石版裂开了，灯也灭了
      for (const e of [-1, 1]) at(310 + e * 13 * k, 168 + 16 * k, e * 0.22 * k, () => { g.save(); g.beginPath(); path(e < 0 ? [[-80, -100], [6, -100], [-8, -40], [9, 0], [-7, 44], [4, 100], [-80, 100]] : [[6, -100], [80, -100], [80, 100], [4, 100], [-7, 44], [9, 0], [-8, -40]]); g.closePath(); g.clip(); slab(0, 0, 1.75, { lit: 1 }); g.restore(); }); if (k > 0) for (let n = 0; n < 8; n++) { ell(276 + n * 9, 238 + (n % 3) * 3, 3 * k, 2 * k); fill('#6a6684'); ink(PALE, 0.8, 0.8); } you(224, 238, 9, 1 - 0.5 * d); far(now, 0.4);
    },
    counted({ s, now }) {
      const H = 226, k = ramp(s, 0.6, 3), d = ramp(s, 3, 6.8); scene(H, 0.8, 0.5); house(92, H, 136, 108, 0); ledge(74, H + 24, 84, 12); flint(74, H + 5, 0.72); // 左边有刀有布，屋里却是黑的；右边什么记号也没有，屋里亮着，光照到左边来
      const c = ramp(s, 0.2, 1.6); for (const e of [-1, 1]) at(192 + e * 6 * c, 206, e * 0.2 * c, () => { g.save(); path(e < 0 ? [[-40, -50], [3, -50], [-4, -18], [4, 4], [-2, 50], [-40, 50]] : [[3, -50], [40, -50], [40, 50], [-2, 50], [4, 4], [-4, -18]]); g.closePath(); g.clip(); slab(0, 0, 0.62, {}); g.restore(); }); haze(312, 176, 150, 0.85 * k); haze(230, 210, 190, 0.7 * d); tileHouse(312, H, 118, 86, 0.15 + 0.85 * k); you(152, 240, 9, 1); both(258, 240, 9, k, SOFT, NATION); light(338, 242, 6.6, LAMP, 1); flat(lerp(278, 316, ramp(s, 1.4, 2.8)), 246); flow((t) => [lerp(250, 162, t), 238 - Math.sin(Math.PI * t) * 14], now, { n: 8, k: d, sp: 0.3 }); haze(120, 236, 80, 0.55 * d); far(now, 0.4);
    },
    inside({ s, now }) {
      sky(0.6); ground(222, 0.5); const k = ramp(s, 1.4, 6); // 一盏外面镶满金饰，却点不着；一盏素的，火光里写着字
      bigLamp(72, 196, 0.84, now, 0, 0, { gilt: 1 }); for (let n = 0; n < 5; n++) { const t = (now * 0.16 + n / 5) % 1; ell(72 + Math.sin(t * 6 + n) * 5, 190 - t * 60, 2 + t * 4, 2 + t * 3); fill(`rgba(${PALE},${0.34 * (1 - t)})`); } bigLamp(272, 196, 0.98, now, 0.3 + 0.7 * ramp(s, 0.2, 2.4), k);
    },
    praise({ s, now }) {
      const H = 230, k = ramp(s, 1.8, 6); scene(H, 0.9, 0.5); // 街上的人都围着站在高处的那一个；屋里另一个人没有谁看见，光从上面落到他身上
      for (let n = 0; n < 2; n++) box(26 + n * 16, H - 14 - n * 14, 130 - n * 32, 14, '#26335a', PALE, 1, 1.3); you(64, 188, 10); [[18, 236], [42, 248], [70, 242], [108, 248], [138, 240], [164, 248]].forEach(([x, y], n) => { light(x, y, 6.6, LAMP, 1); flow((t) => [lerp(x, 64, t), lerp(y - 8, 198, t)], now, { n: 3, sp: 0.5, ph: n * 0.17, c: LAMP, r: 1.7, a: 1 - 0.6 * k }); }); room(300, H, 150, 112, { now, lit: 0.3, hang: false }); haze(300, 24, 150, 0.9 * k); flow((t) => [300 + Math.sin(t * 8) * 9, lerp(-50, 198, t)], now, { n: 16, k, sp: 0.2, r: 2.4 }); haze(300, 206, 110, 0.9 * k); both(300, 210, 9.4, k); far(now, 0.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
