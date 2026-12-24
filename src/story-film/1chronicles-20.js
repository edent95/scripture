// 《历代志上》第 20 章故事版的画面：拉巴城，那顶冠冕，和非利士大个子的几次战事。
// 光照《撒母耳记下》第 12、21 章：大卫 = 金（戴上冠冕以前加窄金额带），约押 = 红褐，亚扪王 = 红加冠，亚扪人 = 橙红，非利士人 = 红，大个子 = 很大的一点红，以色列人 = 蓝白，西比该 = 嫩绿，伊勒哈难 = 浅青，约拿单 = 淡紫。
// 死画成光灭、留一个空圈。锯子、铁耙、斧子只画器具和站着的光。二十四个指头画成四堆小石子，每堆六颗，不画手脚。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { FOE, JOAB, STONE, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const AMMON = '255,150,96', SIB = '176,226,150', ELH = '150,214,236', JONA = '206,180,246', IRON = '190,204,232', SILVER = '206,216,240';
const RND = (() => { const r = seeded(11020); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '来围困他们的京城拉巴', set: 'siege', dur: 8, p: {} },
  { at: '把城拆毁了', set: 'fall', dur: 7.5, p: {} },
  { at: '上面镶着一块宝石', set: 'crown', dur: 8, p: {} },
  { at: '带出许多战利品', set: 'spoil', dur: 7, p: {} },
  { at: '用锯子、铁耙和斧子锯砍他们', set: 'tools', dur: 8, p: {} },
  { at: '户沙人西比该击杀了细派', set: 'gezer', dur: 7.5, p: {} },
  { at: '像织布的人用的机轴', set: 'loom', dur: 7.5, p: {} },
  { at: '共二十四个', set: 'six', dur: 8, p: {} },
  { at: '他辱骂以色列', set: 'taunt', dur: 7.5, p: {} },
  { at: '都死在大卫和他仆人的手下', set: 'end', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, path, seg, sky } = K;
  const S = chron(K), { box, curve, dav, day, fade, fire, folks, gone, haze, land, lord, mount, one, prints, pts, quad, road, sack, shape, spear, town, vessel, village, who, zion } = S;
  const giant = (x, y, r, now, a = 1) => { haze(x, y, r * 3.4, r * 3, 0.6 * a, FOE); one(x, y, FOE, r, a, now); };
  /** 很粗的矛：杆上缠着绳圈 */
  const beam = (x, y, h, k = 1, rot = 0) => at(x, y, rot, () => { box(-3.4 * k, -h, 6.8 * k, h, '#6a4a2e', '236,190,130', 1, 1.2); for (const v of [0.3, 0.34, 0.38, 0.42, 0.9, 0.94]) seg(-3.4 * k, -h * v, 3.4 * k, -h * v - 2, '236,190,130', 0.8, 1.2); quad([[-7 * k, -h], [0, -h - 26 * k], [7 * k, -h], [0, -h + 5 * k]], '#6f7d9e', IRON, 1, 1.4); });
  return {
    siege({ now, s }) {
      const t = ramp(s, 0.2, 5.6); day(0.5); land(140); K.hills(140, L, R, 0.7); for (let n = 0; n < 40; n++) { const x = L + RND[n] * 760, y = 146 + RND[n + 40] * 18; seg(x, y, x + 1, y - 6, '150,206,140', 0.8, 1.1); ell(x + 1, y - 6, 1.6, 1.6); fill('#f6c6a8'); } zion(34, 168, 0.32, now, { lit: 0.9, wall: 1, house: 1 }); dav(34, 192, 11, now, { crown: 1 }); town(256, 206, 1.06, now, 0.8); lord(256, 172, 8, now); for (const [x, y] of [[158, 168], [372, 168]]) { village(x, y, 0.26, 0.5, now, 0.3); fade(ramp(s, 2, 4), () => { fire(x, y - 8, 0.6, now + x); S.smoke(x, y - 16, 70, now + x, 0.8, 0.8); }); } for (let n = 0; n < 34; n++) { const a = Math.PI * (0.02 + (n / 33) * 0.96), q = cl(t * 1.4 - RND[n] * 0.35), x = lerp(-60 - RND[n] * 60, 256 + Math.cos(a) * (134 + (n % 2) * 14), q), y = lerp(236, 206 + Math.sin(a) * (44 + (n % 2) * 12), q); one(x, y, LAMP, 5, 1, now); if (n % 3 === 0) spear(x + 6, y + 8, 28, 1); } who(lerp(-40, 140, t), 236, 12, now, JOAB);
    },
    fall({ now, s }) {
      const t = ramp(s, 0.6, 5.6); day(0.24); land(150); for (let r = 0; r < 6; r++) for (let n = 0; n < 15; n++) { const i = r * 15 + n, x = 56 + n * 20 + (r % 2) * 9, y = 214 - r * 13, gate = n > 5 && n < 9 && r < 5, hit = Math.abs(x - 200) / 160, q = r === 0 && !gate && hit > 0.5 ? 0 : cl(t * 1.7 - hit * 0.5 - (5 - r) * 0.07 - RND[i] * 0.12); if (gate) continue; const u = x + (RND[i + 100] - 0.5) * 90 * q, v = lerp(y, 226 + RND[i + 200] * 34, q * q); at(u, v, (RND[i + 300] - 0.5) * 3 * q, () => { g.beginPath(); g.roundRect(-9.5, -6, 19, 12, 3); fill(i % 2 ? '#46506c' : '#565e78'); ink(STONE, 0.9, 1); }); } at(200, 214, 0, () => { for (const e of [-1, 1]) at(e * 30, 30 * ramp(t, 0.3, 0.9), e * 1.42 * ramp(t, 0.3, 0.9), () => box(-4, -66, 8, 66, '#6a4a2e', WOOD, 1, 1.3)); fade(1 - ramp(t, 0.4, 0.7), () => box(-38, -72, 76, 9, '#7a5634', WOOD, 1, 1.3)); }); S.dust(200, 236, 180, now, Math.sin(Math.PI * cl(t * 1.1))); who(66, 250, 13, now, JOAB); folks([[96, 256], [116, 246], [36, 244], [308, 256], [334, 246], [362, 254]], now, { r: 6 });
    },
    crown({ now, s }) {
      const t = ramp(s, 0.8, 5), x = lerp(292, 116, t), y = lerp(196, 190, t) - Math.sin(Math.PI * t) * 74; day(0.4); land(160); town(346, 184, 0.5, now, 0.2); who(292, 230, 14, now, AMMON, 1 - 0.45 * t); dav(116, 226, 15, now); haze(x, y, 90, 60, 1.2); S.crown(x, y + 10, 3.5, 1); quad([[x - 7, y - 1], [x, y - 9], [x + 7, y - 1], [x, y + 6]], '#b0344c', '255,190,200', 1, 1.4); for (let n = 0; n < 4; n++) { const a = now * 0.8 + n * 1.57; seg(x + Math.cos(a) * 11, y - 1 + Math.sin(a) * 11, x + Math.cos(a) * 17, y - 1 + Math.sin(a) * 17, '255,206,214', 0.8, 1.2); } folks([[48, 246], [66, 258], [168, 254], [30, 230]], now, { r: 6 });
    },
    spoil({ now, s }) {
      const t = ramp(s, 0, 6); day(0.5); land(140); town(330, 178, 0.6, now, 0.2); const P = curve([330, 188], [300, 240], [160, 226], [-60, 256]); road(P, 16, 50, 0.65); for (let n = 0; n < 5; n++) { const [x, y] = P(cl(t * 1.0 - n * 0.17)); if (t <= n * 0.17 + 0.02) continue; const z = lerp(0.5, 1, cl(t - n * 0.17 + 0.2)); if (n % 2 === 0) { S.camel(x, y + 12, 0.85 * z, s * 4, 0, -1); sack(x - 6, y - 28 * z, 0.6 * z); sack(x + 8, y - 28 * z, 0.6 * z); } else { S.donkey(x, y + 12, 0.9 * z, -1, now, { walk: 1 }); vessel(0, x - 8, y - 16 * z, 0.6 * z, GOLD, 1); vessel(2, x + 7, y - 16 * z, 0.6 * z, SILVER, 1); } one(x - 34 * z, y - 2, LAMP, 6 * z, 1, now); }
    },
    tools({ now, s }) {
      const t = ramp(s, 0, 2.2), k = ramp(s, 5, 7.6); day(0.3); land(150); town(338, 178, 0.5, now, 0.15); for (let n = 0; n < 20; n++) { const x = lerp(338, 250 + (n % 7) * 21 + RND[n] * 18, t), y = lerp(186, 208 + ((n / 7) | 0) * 20 + RND[n + 40] * 13, t); one(x, y, AMMON, 5.4, 0.75, now); }
      at(92, 204, -0.05, () => { g.scale(0.8, 0.8); path([[-62, 0], [44, -7], [44, 8], [-62, 10]]); g.closePath(); fill('#5a6886'); ink(IRON, 1, 1.4); path(Array.from({ length: 31 }, (_, n) => [-62 + n * 3.5, 10 + (n % 2) * 6])); ink(IRON, 1, 1.5); seg(44, 0, 70, -3, '60,40,28', 1, 9); seg(44, 0, 70, -3, WOOD, 1, 6); }); at(58, 266, 0.16, () => { g.scale(0.75, 0.75); seg(0, 6, 0, -34, '60,40,28', 1, 6); seg(0, 6, 0, -34, WOOD, 1, 3.6); box(-28, -40, 56, 6, '#5a6886', IRON, 1, 1.3); for (let n = 0; n < 7; n++) seg(-25 + n * 8.3, -40, -25 + n * 8.3, -52, IRON, 1, 2.4); }); at(150, 264, 0.2, () => { g.scale(0.8, 0.8); seg(0, 6, 0, -44, '60,40,28', 1, 6); seg(0, 6, 0, -44, WOOD, 1, 3.6); shape([[-3, -46], [14, -50, 22, -56], [27, -42, 22, -28], [12, -34, -3, -34]]); g.closePath(); fill('#5a6886'); ink(IRON, 1, 1.4); }); const P = curve([206, 236], [180, 150], [90, 162], [-40, 160]); prints(P, k, GOLD, 1, 0.06); const [x, y] = P(k); dav(x, y, lerp(13, 9, k), now, { crown: 1 }); for (let n = 1; n < 8; n++) { const [u, v] = P(cl(k - n * 0.05)); one(u + (n % 2) * 8, v + 8, LAMP, 4.8, k > 0 ? 1 : 0, now); }
    },
    gezer({ now, s }) {
      const f = ramp(s, 3.4, 4.8), k = ramp(s, 4.6, 7); day(0.4); land(144); town(60, 176, 0.52, now, 0.8); const x = lerp(-20, 176, ramp(s, 0.2, 3.2)); giant(264, 196, 24, now, 1 - f); if (f > 0) gone(264, 226, 23, FOE, f); beam(300, 252, 96, 1, 1.3 * f); who(x, 224, 12, now, SIB); at(x + 16, 236, lerp(-0.1, 1.1, ramp(s, 2.6, 3.6)), () => S.sword(0, 0, 0.85, 0)); folks(pts(12, 76, 246, 66, 16, 4), now, { r: 5 }); for (let n = 0; n < 20; n++) { const u = 330 + RND[n] * 90 + k * 80, v = 196 + RND[n + 30] * 62; one(u, v, FOE, 5, 1 - 0.5 * k, now); if (n % 4 === 0) spear(u + 6, v + 8, 28, 1 - 0.7 * k, 0.5 * k); }
    },
    loom({ now, s }) {
      // 左边是织布机，上面那根粗轴；同一根粗细的矛杆在右边
      const t = ramp(s, 1.4, 4), f = ramp(s, 5, 6.6); sky(0.9); land(206); for (const x of [52, 186]) box(x - 4, 74, 8, 158, '#5c4028', WOOD, 1, 1.4); for (let n = 0; n < 18; n++) { const x = 64 + n * 6.6; seg(x, 88, x, 206, '226,206,170', 0.9, 1.2); if (n % 2) { shape([[x - 2.6, 204], [x - 4.4, 215, x, 218], [x + 4.4, 215, x + 2.6, 204]]); g.closePath(); fill('#8a5a40'); ink('244,196,146', 1, 0.9); } } box(62, 92, 114, 38, '#6e4a5e', '232,176,196', 1, 1.1); for (const v of [99, 107, 115, 123]) seg(63, v, 175, v + 1, '232,176,196', 0.5, 1); g.beginPath(); g.roundRect(36, 74, 166, 14, 6); fill('#7a5836'); ink('236,190,130', 1, 1.8); haze(118, 82, 100, 28, t); S.dots(curve([204, 80], [230, 60], [262, 80], [276, 128]), t, GOLD, 11, 2.1); at(282, lerp(262, 252, f), lerp(0.04, 0.72, f), () => { beam(0, 0, 150, 2, 0); }); giant(338, 200, 21, now, 1 - f); if (f > 0) gone(364, 250, 19, FOE, f); who(lerp(180, 236, ramp(s, 3.6, 5.2)), 248, 11, now, ELH, ramp(s, 3, 3.8));
    },
    six({ now, s }) {
      sky(1); land(170); giant(200, 134, 29, now); beam(248, 178, 104, 1.1); [[78, 212], [160, 236], [240, 236], [322, 212]].forEach(([x, y], h) => { ell(x, y + 9, 37, 9); fill('#1b2342'); ink(PALE, 0.35, 1); S.dots((q) => [lerp(200, x, q), lerp(166, y - 22, q)], ramp(s, h * 1.4, h * 1.4 + 0.8) * 0.9, FOE, 6, 1.6); for (let n = 0; n < 6; n++) { const a = ramp(s, 0.4 + h * 1.4 + n * 0.16, 0.8 + h * 1.4 + n * 0.16), i = n % 3, r = (n / 3) | 0; if (a > 0) { const u = x - 21 + i * 21 + r * 3, v = y + 8 - r * 14 - (1 - a) * 16; haze(u, v, 14, 12, 0.5 * a, '255,210,170'); ell(u, v, 8.6, 6.4); fill('#a8927a'); ink('255,232,200', a, 1.4); } } });
    },
    taunt({ now, s }) {
      const u = 1 - ramp(s, 2.6, 3.4), f = ramp(s, 4.4, 5.8), x = lerp(60, 212, ramp(s, 1.8, 4.2)); day(0.3); land(150); mount(370, 72, 130, 176, '#26304e', PALE); giant(292, 190, 27, now, 1 - f); if (f > 0) gone(292, 224, 25, FOE, f); beam(334, 256, 116, 1.1, 1.35 * f); for (let m = 0; m < 5; m++) { const q = (now * 0.45 + m / 5) % 1; g.beginPath(); g.arc(292, 190, 38 + q * 150, Math.PI - 0.32, Math.PI + 0.32); ink(FOE, 0.95 * u * Math.sin(Math.PI * q), 2.4); } folks(pts(20, 60, 232, 74, 32, 7), now, { r: 5.2, a: lerp(0.95, 0.6, u) }); who(x, 224, 13, now, JONA); at(x + 17, 236, lerp(-0.1, 1.1, ramp(s, 3.8, 4.6)), () => S.sword(0, 0, 0.9, 0)); folks(pts(12, 392, 232, 40, 26, 9), now, { r: 5, c: FOE, a: 1 - 0.6 * f });
    },
    end({ now, s }) {
      const k = ramp(s, 4.4, 7.4); sky(1 - 0.5 * k); day(0.5 * k); land(156); town(330, 178, 0.52, now, 0.4); [[190, 214], [258, 236], [330, 218]].forEach(([x, y], n) => { const f = ramp(s, 0.5 + n * 1.2, 1.9 + n * 1.2); giant(x, y - 16 * (1 - f), 21, now, 1 - f); gone(x, y, 20, FOE, f); beam(x + 24 - 20 * f, y + 30 + 6 * f, 78, 0.8, lerp(0, 1.52, f)); }); dav(56, 206, 14, now, { crown: 1 }); [[92, 226, SIB], [58, 240, ELH], [118, 250, JONA]].forEach(([x, y, c]) => who(x, y, 10, now, c)); haze(80, 222, 110, 70, 0.8 * k);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
