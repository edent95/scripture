// 《历代志上》第 18 章故事版的画面：四面的国送来贡物，铜后来造了殿里的铜海和铜柱。
// 光照《撒母耳记下》第 8 章：大卫 = 金加窄金额带，非利士人、琐巴、亚兰、以东的兵 = 红，哈大利谢 = 红加冠，摩押 = 靛蓝，哈马王子 = 浅青，亚比筛 = 嫩绿，约押 = 红褐，书记 = 浅蓝，比拿雅 = 蓝，祭司 = 近白，以色列人 = 蓝白。
// 上帝不画样子，只有从上面来的金光。战事只画光灭成空圈，不画伤；马画成站住不走、车辕落地。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ABISHAI, FOE, JOAB, STONE, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const MOAB = '126,146,250', HAMATH = '120,204,220', SCRIBE = '170,206,250', PRIEST = '244,244,250', BENAIAH = '104,170,255', HEIR = '255,220,160';
const BRONZE = '236,150,104', SILVER = '206,216,240';
const RND = (() => { const r = seeded(11018); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '夺取了迦特城', set: 'gath', dur: 7.5, p: {} },
  { at: '摩押人就成了大卫的仆人', set: 'moab', dur: 7.5, p: {} },
  { at: '正要到幼发拉底河去', set: 'euphrates', dur: 8, p: {} },
  { at: '战车一千辆', set: 'thousand', dur: 8, p: {} },
  { at: '大马士革的亚兰人来帮', set: 'aid', dur: 7.5, p: {} },
  { at: '大卫在那里设了驻军', set: 'posts', dur: 7.5, p: {} },
  { at: '仆人身上的金盾牌', set: 'shields', dur: 7.5, p: {} },
  { at: '造了圣殿里的铜海', set: 'bronze', dur: 8, p: {} },
  { at: '就派儿子哈多兰来问安', set: 'hadoram', dur: 7.5, p: {} },
  { at: '都分别为圣', set: 'given', dur: 8, p: {} },
  { at: '在盐谷', set: 'salt', dur: 7.5, p: {} },
  { at: '他在以东也设了驻军', set: 'edom', dur: 7, p: {} },
  { at: '大卫作了全以色列的王', set: 'just', dur: 7.5, p: {} },
  { at: '约沙法作史官', set: 'officers', dur: 7.5, p: {} },
  { at: '大卫的众儿子都在王身边', set: 'sons', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, ell, fill, ink, jar, seg, sky } = K;
  const S = chron(K), { above, arkTent, box, chariot, curve, dav, day, dots, fade, fire, folks, foes, goldShield, gone, haze, ingot, land, lord, mount, one, pts, quad, road, rock, sack, shape, shield, spear, town, vessel, village, who, zion } = S;
  const march = (n, x, y, w, now, sd = 0) => { for (let m = 0; m < n; m++) { const u = x + (RND[m + sd] - 0.5) * w, v = y + ((m % 4) - 1.5) * 14 + (RND[m + sd + 50] - 0.5) * 7; one(u, v, LAMP, 5, 1, now); if (m % 3 === 0) spear(u + 6, v + 8, 28, 1); } };
  return {
    gath({ now, s }) {
      const t = ramp(s, 0, 3.4), k = ramp(s, 3, 6.4); day(0.44); land(142); K.hills(142, L, R, 0.7); town(276, 196, 1.1, now, 0.7); for (const [x, y] of [[366, 168], [388, 226], [180, 160]]) village(x, y, 0.3, 0.8, now, x * 0.01); for (let n = 0; n < 26; n++) { const q = k * (0.5 + RND[n] * 0.8), x = 216 + RND[n + 30] * 120 + q * 210, y = 206 + RND[n + 60] * 30; foes([[x, y]], now, 1 - 0.4 * cl(q), 4.8); } dav(lerp(-40, 176, t) + k * 44, 224, 13, now, { crown: 1 }); march(18, lerp(-90, 116, t) + k * 40, 232, 90, now); for (let n = 0; n < 5; n++) { const a = ramp(k, 0.4 + n * 0.1, 0.6 + n * 0.1); one(214 + n * 32, 148 - (n % 2) * 3, LAMP, 5.4, a, now); spear(220 + n * 32, 154, 28, a); }
    },
    moab({ now, s }) {
      const t = ramp(s, 0, 6.2); day(0.5); land(120); mount(330, 60, 240, 150, '#2b2f52', PALE); shape([[150, 156], [190, 144, 236, 152], [282, 160, 288, 186], [286, 212, 230, 214], [170, 224, 122, 206], [104, 180, 150, 156]]); g.closePath(); fill('#22608f'); ink('170,214,246', 1, 1.2); for (let n = 0; n < 26; n++) { const x = 134 + RND[n] * 130, y = 156 + RND[n + 30] * 54; seg(x, y, x + 12, y, '190,226,250', 0.45, 1); } zion(40, 168, 0.36, now, { lit: 0.8, wall: 1 }); dav(48, 216, 13, now, { crown: 1 }); const P = curve([450, 200], [360, 262], [220, 262], [96, 240]); road(P, 20, 34, 0.5); for (let n = 0; n < 7; n++) { const [x, y] = P(cl(t * 1.02 - n * 0.1)); if (n % 2) { S.sheep(x, y + 10, 0.72, now, 0); S.sheep(x + 18, y + 13, 0.68, now, 0); } else { one(x, y - 4, MOAB, 7.5, 1, now); sack(x + 14, y + 10, 0.7); } }
    },
    euphrates({ now, s }) {
      const t = ramp(s, 0, 3), k = ramp(s, 2.8, 6.8); day(0.34); land(136); K.hills(136, L, R, 0.7); shape([[372, 136], [366, 160, 336, 190], [306, 230, 330, 300], [500, 300], [430, 240, 420, 200], [410, 160, 382, 136]]); g.closePath(); fill('#1f5f92'); ink('170,214,246', 1, 1.3); for (let n = 0; n < 22; n++) { const y = 146 + RND[n] * 130, x = lerp(368, 340, (y - 146) / 130) + RND[n + 30] * lerp(16, 90, (y - 146) / 130); seg(x, y, x + 13, y + Math.sin(now * 2 + n) * 2, '200,230,250', 0.6, 1); } const X = lerp(lerp(120, 282, t), 214, k), Y = lerp(178, 162, k); for (let n = 0; n < 32; n++) { const u = X - 24 - RND[n] * 100 * (1 - 0.4 * k), v = Y + 6 + RND[n + 40] * 44 - 16 * k; if (n % 3 === 0 && k > 0.3 + RND[n + 80] * 0.4) gone(u, v + 14, 4.6, FOE, 0.8); else foes([[u, v]], now, 1 - 0.25 * k, 4.8); } lord(X, Y, 12, now); dav(lerp(30, 176, k), lerp(330, 238, k), 13, now, { crown: 1 }); march(20, lerp(10, 150, k), lerp(350, 246, k), 120, now, 100);
    },
    thousand({ now, s }) {
      // 一辆车是一百辆：十辆里九辆的车辕落了地，一辆还套着马
      const k = ramp(s, 2.4, 5.6); day(0.4); land(134); K.hills(134, L, R, 0.7); for (let n = 0; n < 10; n++) { const r = n < 4 ? 0 : 1, i = r ? n - 4 : n, x = r ? 4 + i * 66 + (i > 3 ? 16 : 0) : 24 + i * 88, y = r ? 252 : 190, keep = n === 7, a = ramp(s, n * 0.14, 0.5 + n * 0.14); fade(a * (keep ? 1 : 1 - 0.55 * k), () => { chariot(x, y, keep ? 0.92 : 0.74, { down: keep ? 0 : ramp(k, n * 0.05, 0.5 + n * 0.05), team: keep ? 1 : 0, now }); }); if (!keep) K.horse(x + 46, y - 2, 0.4, 0, 1 - 0.5 * k); if (keep) haze(x + 24, y - 20, 70, 40, 0.9 * k); } dav(376, 214, 12, now, { crown: 1 });
    },
    aid({ now, s }) {
      const t = ramp(s, 0, 2.8), k = ramp(s, 2.8, 6.6); day(0.26); land(130); mount(300, 58, 170, 150, '#26304e', PALE); for (let n = 0; n < 66; n++) { const u = lerp(360, 206, t) + RND[n] * 190, v = lerp(140, 176, t) + RND[n + 70] * 76 * t, off = k > RND[n + 140] * 1.02 && n % 4 !== 3; if (off) gone(u, v, 4.6, FOE, 0.8); else { one(u, v, FOE, 4.8, 1, now); if (n % 5 === 0) spear(u - 6, v + 8, 27, 1, -0.3); } } dav(lerp(30, 160, k), 214, 13, now, { crown: 1 }); march(24, lerp(-30, 102, k), 222, 110, now, 200);
    },
    posts({ now, s }) {
      const t = ramp(s, 0.4, 3.6), k = ramp(s, 3, 6.6); day(0.5); land(160); above(140, 0.4 + 0.6 * k, now); town(150, 212, 1.2, now, 0.8); for (const [x, h] of [[18, 60], [262, 58], [284, 44]]) K.palm(x, 212, h, 0.95); for (let n = 0; n < 7; n++) { const a = ramp(t, n * 0.1, n * 0.1 + 0.35), x = 52 + n * 32, y = lerp(270, 160, a); one(x, y, LAMP, 6, a, now); spear(x + 8, y + 9, 36, a); } const P = curve([224, 226], [280, 262], [340, 250], [450, 214]); road(P, 24, 24, 0.6); for (let n = 0; n < 4; n++) { const [x, y] = P(cl(k * 0.86 - n * 0.2)); if (k > n * 0.2) { S.donkey(x, y + 10, 0.72, 1, now, { walk: 1 }); sack(x - 4, y - 16, 0.62); one(x - 28, y - 4, FOE, 6, 0.85, now); } }
    },
    shields({ now, s }) {
      const t = ramp(s, 0, 6.4); day(0.42); land(144); zion(330, 184, 0.56, now, { lit: 0.9, wall: 1, house: 1, tent: 1 }); const P = curve([-90, 226], [70, 262], [190, 252], [318, 206]); road(P, 44, 16, 0.7); for (let n = 6; n >= 0; n--) { const q = cl(t * 0.82 - n * 0.115 + 0.14), [x, y] = P(q), z = lerp(1.1, 0.6, q); one(x - 13 * z, y - 2, LAMP, 6 * z, 1, now); goldShield(x + 4 * z, y - 7 * z, 13 * z); } dav(...P(cl(t * 0.82 + 0.22)), 11, now, { crown: 1 });
    },
    bronze({ now, s }) {
      // 左边一堆铜锭；右边是后来的事：十二头铜牛背着的铜海，两根铜柱
      const t = ramp(s, 0, 2.4), k = ramp(s, 2.6, 6.4); sky(0.9); land(188); for (let n = 0; n < 15; n++) { const r = n < 6 ? 0 : n < 10 ? 1 : n < 13 ? 2 : 3, i = n - [0, 6, 10, 13][r], x = 34 + i * 27 + r * 14, y = 256 - r * 15, a = ramp(t, n / 18, n / 18 + 0.15); fade(a, () => ingot(x, y - (1 - a) * 30, 0.82, (RND[n] - 0.5) * 0.3)); } fire(182, 252, 1, now, 0.6 + 0.4 * k); for (let n = 0; n < 9; n++) { const q = cl(k * 1.5 - n * 0.06); if (q > 0 && q < 1) { ell(lerp(150, 250, q), lerp(236, 170, q) - Math.sin(Math.PI * q) * 40, 3, 2.4); fill('rgba(255,170,110,0.95)'); } } fade(k, () => { haze(300, 170, 130, 90, 0.8, BRONZE); for (const x of [216, 388]) { box(x - 8, 82, 16, 146, '#8a4a2c', BRONZE, 1, 1.5); for (const e of [-3, 3]) seg(x + e, 104, x + e, 226, BRONZE, 0.4, 1); shape([[x - 13, 82], [x - 17, 68, x - 10, 60], [x + 10, 60], [x + 17, 68, x + 13, 82]]); g.closePath(); fill('#a5603a'); ink(BRONZE, 1, 1.4); box(x - 13, 226, 26, 7, '#6a3a24', BRONZE, 1, 1.2); } for (const x of [264, 304, 344]) S.ox(x - 2, 242, 0.54, 0); shape([[244, 160], [246, 200, 270, 210], [334, 210], [360, 200, 362, 160]]); g.closePath(); fill('#8a4a2c'); ink(BRONZE, 1, 1.6); ell(303, 160, 59, 12); fill('#a5603a'); ink('255,206,160', 1, 1.6); ell(303, 161, 52, 9); fill('#2f6f9c'); ink('190,226,250', 0.9, 1); for (let n = 0; n < 12; n++) { const x = 254 + n * 9; ell(x, 184 + Math.sin((n / 11) * Math.PI) * 5, 2.4, 2.4); ink(BRONZE, 0.9, 1); } });
    },
    hadoram({ now, s }) {
      const t = ramp(s, 0, 3.4), k = ramp(s, 3.2, 6.6); day(0.5); land(150); S.cedarHouse(328, 202, 1, now, { lit: 1 }); dav(282, 224, 14, now, { crown: 1 }); const x = lerp(-60, 210, t); who(x, 224, 11, now, HAMATH); for (let n = 0; n < 3; n++) { S.donkey(x - 44 - n * 54, 248, 0.86, 1, now, { walk: t < 1 ? 1 : 0 }); one(x - 26 - n * 54, 222, HAMATH, 5.6, 1, now); } S.words(x + 12, 214, 270, 214, HAMATH, now, k, 10, 16); [[0, GOLD], [1, SILVER], [2, BRONZE], [0, SILVER], [1, GOLD], [0, BRONZE]].forEach(([kind, c], n) => { const q = ramp(k, n * 0.1, n * 0.1 + 0.35); if (t > 0.95) vessel(kind, lerp(150 - n * 14, 208 + n * 26, q), lerp(236, 266, q) - Math.sin(Math.PI * q) * 20, 0.82, c, cl(q * 4)); });
    },
    given({ now, s }) {
      const t = ramp(s, 0.2, 5), k = ramp(s, 4, 7); sky(1); land(160); above(200, 0.4 + 0.6 * k, now); arkTent(200, 214, 1.05, now, { glow: 1 }); const C = [MOAB, '222,120,70', FOE, '186,206,120', '240,150,190']; for (let n = 0; n < 15; n++) { const e = n % 2 ? 1 : -1, i = (n / 2) | 0, q = ramp(t, i * 0.09, i * 0.09 + 0.36), x1 = 200 + e * (24 + i * 23), y1 = 260 - (i % 2) * 14, x0 = 200 + e * (260 + i * 12); vessel(n % 3, lerp(x0, x1, q), lerp(190, y1, q) - Math.sin(Math.PI * q) * 26, 0.8, [GOLD, SILVER, BRONZE][(n + i) % 3], 1); if (q < 1) haze(lerp(x0, x1, q), 190, 26, 22, 0.6, C[n % 5]); else haze(x1, y1 - 12, 24, 22, 0.7 * k); } dav(110, 218, 12, now, { crown: 1 });
    },
    salt({ now, s }) {
      const t = ramp(s, 0.4, 5.4); day(0.6); land(150); rock([[-420, 230], [-300, 120], [-120, 96], [-10, 104], [48, 150], [84, 214], [80, 230]], { c: '#33304c', n: 20 }); rock([[316, 226], [330, 160], [380, 112], [480, 92], [640, 110], [820, 220]], { c: '#33304c', n: 16, seed: 9 }); quad([[70, 206], [330, 204], [470, 330], [-90, 330]], '#6f7088'); for (let n = 0; n < 100; n++) { const x = -20 + RND[n] * 440, y = 212 + RND[n + 100] * 76; if (x < 66 - (y - 206) || x > 332 + (y - 204)) continue; if (y < 262 && x > 104 && x < 300) continue; const z = 1.4 + RND[n + 200] * 2; quad([[x - z, y], [x - z * 0.5, y - z * 1.4], [x + z * 0.7, y - z], [x + z, y + z * 0.3]], 'rgba(244,246,255,0.85)'); } for (let n = 0; n < 54; n++) { const u = 120 + RND[n + 300] * 210, v = 206 + RND[n + 360] * 56; if (t * 1.05 > (u - 120) / 210 && n % 5) gone(u, v, 4.6, FOE, 0.95); else foes([[u + 30 * t, v]], now, 1, 4.8); } const x = lerp(20, 216, t); who(x, 230, 13, now, ABISHAI); spear(x + 16, 250, 56, 1, 0.3); march(14, x - 54, 236, 76, now, 400);
    },
    edom({ now, s }) {
      const t = ramp(s, 0.4, 5); day(0.3); land(196); rock([[L, 300], [L, 120], [-60, 96], [30, 80], [70, 120], [110, 118], [130, 196], [140, 300]], { c: '#4a2e3a', n: 24 }); rock([[262, 300], [270, 190], [300, 120], [340, 84], [430, 72], [600, 90], [R, 80], [R, 300]], { c: '#4a2e3a', n: 24, seed: 5 }); for (const [x, y, n] of [[34, 78, 0], [96, 116, 1], [322, 98, 2], [392, 76, 3]]) { const a = ramp(t, n * 0.18, n * 0.18 + 0.35); fade(a, () => { box(x - 15, y - 26, 30, 28, '#4a5470', STONE, 1, 1.2); box(x - 18, y - 30, 36, 5, '#565e78', STONE, 1, 1); fire(x, y - 32, 0.42, now + n); }); one(x + 26, y - 8, LAMP, 5.8, a, now); spear(x + 34, y, 32, a); } folks(pts(16, 200, 244, 58, 14, 3), now, { r: 5.2, c: FOE, a: 0.7 });
    },
    just({ now, s }) {
      // 有东西的、没东西的，站到同一条线上，一样大一样亮
      const t = ramp(s, 0.8, 5.8); day(0.5); land(150); S.cedarHouse(200, 196, 1.05, now, { lit: 1 }); above(200, 0.4 + 0.5 * t, now); dav(200, 210, 15, now, { crown: 1 }); one(76, lerp(214, 236, t), LAMP, lerp(17, 11, t), 1, now); sack(38, 252, 1.1); jar(56, 256, 28, 1); one(324, lerp(254, 236, t), LAMP, lerp(6, 11, t), lerp(0.45, 1, t), now); S.bowl(360, 256, 0.7, 0); for (const e of [-1, 1]) dots((q) => [200 + e * lerp(20, 106, q), lerp(214, 232, q) + Math.sin(q * Math.PI) * 10], t, GOLD, 9, 2); for (let n = 0; n < 22; n++) { const e = n % 2 ? 1 : -1; one(200 + e * (118 + RND[n] * 100), 176 + RND[n + 30] * 26, LAMP, 4.6, 0.7 + 0.3 * t, now); }
    },
    officers({ now, s }) {
      const a = (n) => ramp(s, 0.3 + n * 1, 1.5 + n * 1); S.cedarRoom(now, { win: null }); S.mat(200, 264, 220); dav(200, 176, 14, now, { crown: 1 }); who(62, 226, 12, now, JOAB, 0.3 + 0.7 * a(0)); fade(a(0), () => { spear(84, 250, 60, 1); shield(38, 244, 1.1); }); [[148, 1], [222, 2]].forEach(([x, n]) => { who(x, 226, 11, now, SCRIBE, 0.3 + 0.7 * a(n)); fade(a(n), () => { quad([[x - 24, 242], [x + 24, 240], [x + 28, 262], [x - 20, 264]], '#c9a878', '255,232,190', 1, 1.2); for (const e of [-24, 27]) { ell(x + e, 252, 4, 13); fill('#a8845a'); ink('255,232,190', 1, 1); } seg(x + 10, 242, x + 22, 228, WOOD, 1, 2); }); }); for (const x of [306, 348]) one(x, 226, PRIEST, 11, 0.3 + 0.7 * a(3), now); fade(a(3), () => { S.bowl(327, 256, 0.8, 0); S.smoke(327, 248, 70, now, 0.9, 0.6); });
    },
    sons({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 2.8, 6.4); sky(1); K.moon(56, 36, 0.8, 0); land(156); S.cedarHouse(200, 200, 1.15, now, { lit: 1 }); dav(200, 216, 14, now, { crown: 1 }); for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, i = (n / 2) | 0, q = ramp(k, i * 0.12, i * 0.12 + 0.4), x = 200 + e * lerp(30, 32 + i * 24, q), y = lerp(196, 224 + i * 5, q); haze(x, y, 26, 22, 0.6 * q); one(x, y, HEIR, 7.6 - i * 0.6, q, now); } who(36, 226, 12, now, BENAIAH); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, i = (n / 2) | 0, x = lerp(200 + e * 300, 200 + e * (34 + i * 27), ramp(t, i * 0.05, 0.6 + i * 0.05)), y = 258 - i * 3; one(x, y, LAMP, 5.8, 1, now); spear(x + 8, y + 10, 40, 1); shield(x - 7, y + 9, 0.6); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
