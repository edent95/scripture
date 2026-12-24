// 《历代志上》第 12 章故事版的画面：各支派的人来投奔大卫，一队一队的人数。
// 光：大卫 = 金（作王以后加窄金额带），扫罗 = 紫，便雅悯人 = 淡青，迦得人 = 沙金，玛拿西人 = 淡紫，亚玛撒 = 嫩绿，非利士人与劫掠的人 = 红，别的以色列人 = 蓝白。
// 第 24 节以后的人数：一点光是一千人，点数照经文数出来（四舍五入到千）。上帝不画样子，只有从上面来的金光；灵画成一股金色的风。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { EARTH, FOE, SAUL, STONE, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const BENJ = '150,220,226', GAD = '240,206,140', MANA = '206,184,246', AMASAI = '180,232,150';
const TRIBE = { judah: '255,224,150', simeon: '250,190,150', levi: '244,244,250', benj: BENJ, eph: '176,230,160', mana: MANA, iss: '150,196,250', zeb: '170,214,255', naph: '246,176,196', dan: '236,206,120', asher: '160,232,206', east: GAD };
const RND = (() => { const r = seeded(11012); return Array.from({ length: 2400 }, () => r()); })();

export const BEATS = [
  { at: '这一章往回讲一段', set: 'ziklag', dur: 7, p: {} },
  { at: '他们拿着弓', set: 'bows', dur: 8, p: {} },
  { at: '从亚希以谢到西巴第雅', set: 'names', dur: 7.5, p: {} },
  { at: '跑得像羚羊一样快', set: 'gazelle', dur: 7.5, p: {} },
  { at: '他们一共十一个', set: 'eleven', dur: 7.5, p: {} },
  { at: '那时河水涨满了两岸', set: 'river', dur: 8, p: {} },
  { at: '大卫出去迎接', set: 'meet', dur: 7.5, p: {} },
  { at: '如果他们是来出卖他', set: 'judge', dur: 7.5, p: {} },
  { at: '有灵降在军官的头领', set: 'amasai', dur: 8, p: {} },
  { at: '就把他打发走了', set: 'sent', dur: 7.5, p: {} },
  { at: '帮他抵挡一队劫掠的人', set: 'raiders', dur: 7.5, p: {} },
  { at: '天天有人来帮助大卫', set: 'grow', dur: 8, p: {} },
  { at: '后来扫罗死了', set: 'map', dur: 8, p: {} },
  { at: '先到的是南边的犹大', set: 'south', dur: 8, p: {} },
  { at: '便雅悯只来了三千人', set: 'benjamin', dur: 7.5, p: {} },
  { at: '以法莲来了二万零八百', set: 'called', dur: 8, p: {} },
  { at: '他们通晓时势', set: 'times', dur: 8, p: {} },
  { at: '西布伦来了五万人', set: 'ranks', dur: 7.5, p: {} },
  { at: '拿弗他利来了三万七千人', set: 'north', dur: 8, p: {} },
  { at: '来了十二万人', set: 'east', dur: 8, p: {} },
  { at: '都一条心，要立大卫作王', set: 'heart', dur: 8, p: {} },
  { at: '吃喝了三天', set: 'three', dur: 8, p: {} },
  { at: '用驴、骆驼、骡子和牛驮着', set: 'pack', dur: 7.5, p: {} },
  { at: '有面粉、无花果饼', set: 'joy', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, moon, path, ring, seg, sky } = K;
  const S = chron(K), B = props(K), { above, arrow, booth, bow, box, bread, curve, dav, day, dots, dry, fade, fire, folks, foes, gone, gust, haze, hebron, land, lamp, mat, mount, one, prints, pts, quad, road, rock, sack, saul, shape, shield, skin, spear, sword, town, village, who, words } = S;
  /** 一堆数得出的光：n 点，一点一千人；t 走来几成，from 从哪边来 */
  const host = (n, cx, cy, rx, ry, c, t, now, from, { r = 4.6, seed = 0, spears = 7 } = {}) => pts(n, cx, cy, rx, ry, seed).forEach(([x, y], m) => { const q = cl(t * 1.35 - RND[m + seed * 11] * 0.35); if (q <= 0) return; const u = lerp(from[0] + (RND[m + 400] - 0.5) * 40, x, q), v = lerp(from[1] + (RND[m + 700] - 0.5) * 20, y, q); one(u, v, c, r, 1, now); if (m % spears === 0) spear(u + r + 1, v + 6, 24, 1); });
  /** 山寨：旷野里一座平顶岩山，上面几道石墙 */
  const strong = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); rock([[-110, 20], [-92, -40], [-70, -92], [66, -96], [88, -46], [112, 20]], { n: 20 }); S.courses(-66, 62, -92, 2, 9, 12); S.tower(-60, -90, 20, 34); S.tower(56, -92, 20, 34); S.doorway(0, -92, 18, 20, 0.7); haze(0, -110, 70, 34, 0.5); });
  /** 从上往下看的一片地：西边的海、加利利湖、约旦河、死海 */
  const chart = (now) => {
    g.fillStyle = '#1a2544'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 60; n++) { const x = 150 + RND[n] * 330, y = -20 + RND[n + 60] * 310; shape([[x, y], [x + 8, y - 7, x + 16, y]]); ink(PALE, 0.22, 1); }
    shape([[L, -400], [150, -400], [142, -40], [140, 0, 112, 14], [118, 90, 84, 170], [60, 230, 20, 300], [-20, 380, -40, 700], [L, 700]]); g.closePath(); fill('#153f68'); ink('170,214,246', 0.9, 1.5); for (let n = 0; n < 30; n++) { const x = -200 + RND[n + 120] * 280, y = -20 + RND[n + 150] * 310; seg(x + Math.sin(now + n) * 4, y, x + 18 + Math.sin(now + n) * 4, y, '170,214,246', 0.35, 1); }
    shape([[268, 74], [272, 110, 258, 140], [270, 170, 262, 196]]); ink('110,180,226', 1, 3.4); shape([[266, 34], [282, 40, 280, 58], [276, 76, 266, 76], [254, 66, 256, 46], [258, 36, 266, 34]]); g.closePath(); fill('#22608f'); ink('170,214,246', 1, 1.2); shape([[260, 194], [276, 204, 272, 232], [276, 262, 262, 272], [248, 262, 252, 232], [248, 206, 260, 194]]); g.closePath(); fill('#22608f'); ink('170,214,246', 1, 1.2);
  };
  const LANDS = [['asher', 166, 34, 40], ['naph', 226, 24, 38], ['zeb', 196, 62, 50], ['iss', 226, 88, 2], ['mana', 190, 112, 18], ['eph', 180, 140, 21], ['dan', 134, 158, 29], ['benj', 214, 162, 3], ['judah', 172, 208, 7], ['simeon', 126, 252, 7], ['levi', 214, 236, 9], ['east', 318, 110, 120]];
  const pack = (x, y, k, now, kind, load) => { const w = now * 4 + x * 0.1; if (kind === 0) S.donkey(x, y, k * 0.9, -1, now, { walk: 1 }); else if (kind === 1) S.camel(x, y, k * 0.9, w, 0, -1); else at(x, y, 0, () => { g.scale(-1, 1); S.ox(0, 0, k * 0.85, w); }); const top = y - [38, 46, 40][kind] * k; if (load) for (const e of [-1, 1]) sack(x + e * 8 * k, top + 12 * k, 0.62 * k); else { box(x - 15 * k, top + 2 * k, 30 * k, 11 * k, '#7a4e30', WOOD, 1, 1.2); for (let n = 0; n < 4; n++) seg(x - 13 * k + n * 9 * k, top + 3 * k, x - 9 * k + n * 9 * k, top + 12 * k, WOOD, 0.8, 0.9); for (let n = 0; n < 4; n++) bread(x - 10 * k + n * 7 * k, top, 0.6 * k); } };
  return {
    ziklag({ now, s }) {
      const t = ramp(s, 0.4, 6); sky(1); moon(60, 36, 0.8, 0); land(158); town(196, 186, 1.1, now, 0.7); dav(196, 214, 13, now); saul(372, 128, 9, now, { a: 0.8 }); for (let n = 0; n < 16; n++) spear(338 + n * 7, 152 + (n % 2) * 4, 26, 0.7); for (let n = 0; n < 9; n++) { const P = curve([-60 - n * 14, 244], [30, 262], [90, 252], [118 + (n % 5) * 38, 238 + (n % 2) * 14]), q = cl(t * 1.3 - n * 0.035), [x, y] = P(q); prints(P, q, BENJ, 0.8, 0.08); one(x, y, BENJ, 6.4, 1, now); }
    },
    bows({ now, s }) {
      // 同一个人，弓先在右边、再换到左边，箭两边都中；旁边一个人甩石头
      const h = ramp(s, 3.2, 4.2), X = 200; day(0.4); dry(166, now); for (const e of [-1, 1]) { box(200 + e * 168 - 4, 186, 8, 58, '#6a4a2e', WOOD, 1, 1.2); ell(200 + e * 168, 190, 9, 24); fill('#b99a62'); ink('244,220,150', 1, 1.4); ell(200 + e * 168, 190, 4, 10); ink('244,220,150', 0.8, 1); } who(X, 200, 13, now, BENJ);
      bow(X + lerp(26, -26, h), 200, 1.7, lerp(0, Math.PI, h), 0.5 + 0.4 * Math.sin(s * 3)); for (let n = 0; n < 3; n++) for (const [e, t0] of [[1, 0.5], [-1, 4.4]]) { const q = cl((s - t0 - n * 0.7) / 0.6); if (q > 0) arrow(X + e * lerp(30, 154, q), 188 + n * 7 - Math.sin(q * Math.PI) * 8, 1, e > 0 ? 0 : Math.PI); } // 甩石头的绳兜，一圈圈转
      for (const [x, e] of [[96, -1], [304, 1]]) { who(x, 236, 9, now, BENJ); const a = s * 7 * e; for (let m = 0; m < 9; m++) { ell(x + e * 16 + Math.cos(a - m * 0.16 * e) * 20, 214 + Math.sin(a - m * 0.16 * e) * 11, 2.2, 2.2); fill(`rgba(214,204,180,${0.8 - m * 0.08})`); } seg(x + e * 8, 228, x + e * 16 + Math.cos(a) * 20, 214 + Math.sin(a) * 11, '196,160,120', 1, 1.5); ell(x + e * 16 + Math.cos(a) * 20, 214 + Math.sin(a) * 11, 4, 3.4); fill('#aab4c8'); ink(STONE, 1, 1); }
    },
    names({ now, s }) {
      sky(1); land(150); village(338, 162, 0.42, 0.7, now, 0.3); saul(338, 124, 9, now, { a: 0.8 }); dav(70, 212, 14, now); haze(200, 222, 170, 50, 0.4, BENJ); for (let n = 0; n < 23; n++) { const q = ramp(s, 0.2 + n * 0.23, 1.3 + n * 0.23), r = n % 3, x = 118 + ((n / 3) | 0) * 34 + r * 8 + (RND[n] - 0.5) * 8, y = 196 + r * 27 + (RND[n + 30] - 0.5) * 6; if (q <= 0) continue; const u = lerp(338, x, q), v = lerp(156, y, q) + Math.sin(q * Math.PI) * 14; one(u, v, BENJ, 6.6, 1, now); if (q > 0.9 && n % 2) bow(u + 11, v, 0.62); }
    },
    gazelle({ now, s }) {
      const t = s / 7.5; day(0.5); land(196); const H = (x) => 176 - 44 * Math.sin((x + 30) * 0.0125) - 14 * Math.sin(x * 0.034), P = []; for (let x = L; x <= R; x += 8) P.push([x, H(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#26304e'); path(P); ink(EARTH, 1, 1.6); for (let n = 0; n < 40; n++) { const x = L + n * 31, y = H(x) + 12 + RND[n] * 80; shape([[x, y], [x + 8, y - 6, x + 18, y - 4]]); ink(EARTH, 0.3, 1); } for (let n = 0; n < 11; n++) { const x = lerp(-70, 330, t) - n * 17 + (RND[n] - 0.5) * 8, y = H(x) - 9 - Math.abs(Math.sin(s * 7 + n)) * 8; one(x, y, GAD, 6.6, 1, now); for (let m = 1; m < 5; m++) { ell(x - m * 7, y + 2, 3 - m * 0.4, 1.6); fill(`rgba(${GAD},${0.5 - m * 0.1})`); } } for (const d of [32, 92]) { const x = lerp(-70, 330, t) + d - 10; S.gazelle(x, H(x) - 2, 0.85, s * 8 + d, 1); } at(66, 252, 0, () => { g.scale(-1, 1); B.lion(0, 0, 0.9, s * 0.4); });
    },
    eleven({ now, s }) {
      // 左边最小的一个，对着一百个小点；右边最大的一个，对着一千个小点
      const k = ramp(s, 0.6, 5.4); sky(1); land(236); [[66, 196, 9, 100, 34, 27, 0], [292, 186, 17, 1000, 112, 70, 200]].forEach(([x, y, r, n, rx, ry, sd]) => { haze(x, y - 74, rx * 1.4, ry * 1.4, 0.3 * k, LAMP); for (let m = 0; m < n; m++) { const a = m * 2.39996, d = Math.sqrt((m + 0.5) / n), u = x + Math.cos(a) * rx * d + (RND[(m + sd) % 2300] - 0.5) * 4, v = y - 72 + Math.sin(a) * ry * d + (RND[(m + sd + 90) % 2300] - 0.5) * 4; if (m / n > k * 1.05) break; g.fillStyle = `rgba(${LAMP},0.95)`; g.fillRect(u, v, 1.9, 1.9); } }); who(66, 210, 10, now, GAD); spear(84, 232, 50, 1); who(292, 208, 17, now, GAD); spear(320, 240, 78, 1); shield(262, 230, 1.2); for (let n = 0; n < 9; n++) one(100 + n * 17, 246 + (n % 2) * 9, GAD, 6 + n * 0.5, 0.9, now);
    },
    river({ now, s }) {
      const t = ramp(s, 0.2, 5.4), k = ramp(s, 4.4, 7.4); day(0.44); land(96); mount(60, 62, 110, 118, '#26304e', PALE); mount(330, 56, 120, 118, '#26304e', PALE); S.flood(126, 214, now); for (let n = 0; n < 26; n++) { const x = L * 0.5 + n * 26, e = n % 2; seg(x, e ? 128 : 214, x + 2, (e ? 128 : 214) - 16, '150,206,150', 0.85, 1.3); seg(x + 3, e ? 129 : 215, x + 7, (e ? 129 : 215) - 12, '150,206,150', 0.7, 1.1); } K.palm(28, 132, 44, 0.9); K.palm(376, 216, 52, 0.9);
      for (let n = 0; n < 11; n++) { const q = cl(t * 1.3 - n * 0.03), x = lerp(250 + n * 13, 90 + n * 22, q) + Math.sin(s * 2 + n) * 3, y = lerp(112, 240, q) + (n % 2) * 9; one(x, y, GAD, 7, 1, now); if (y > 130 && y < 214) { shape([[x - 13, y + 5], [x, y + 1, x + 13, y + 5]]); ink('214,236,252', 0.9, 1.5); for (let m = 1; m < 4; m++) seg(x - 6 + m * 2, y - m * 6, x + 6 - m * 2, y - m * 6, '190,226,250', 0.5 - m * 0.1, 1.1); } } for (let n = 0; n < 16; n++) { const w = n % 2, x = w ? 330 + RND[n] * 40 + k * 130 : 70 - RND[n] * 50 - k * 130, y = w ? 108 + RND[n + 20] * 10 : 234 + RND[n + 20] * 24; foes([[x, y]], now, 1 - 0.5 * k, 4.8); }
    },
    meet({ now, s }) {
      const t = ramp(s, 0.2, 3.6), k = ramp(s, 3.6, 6.8); day(0.34); land(168); strong(76, 214, 0.92, now); const x = lerp(76, 172, t), y = lerp(148, 228, t); prints(curve([96, 214], [112, 226], [136, 240], [164, 242]), ramp(t, 0.4, 1), GOLD, 1.1, 0.12); dav(x, y, 13, now); folks(pts(13, lerp(430, 316, t), 228, 52, 26, 3), now, { r: 6.4 }); S.words(186, 222, 268, 222, GOLD, now, k, 14, 16); haze(228, 226, 80, 34, 0.7 * k);
    },
    judge({ now, s }) {
      // 他把刀留在身后的地上，空着走近；上面有光看着
      const t = ramp(s, 0.4, 3), k = ramp(s, 3, 6.4); sky(1); land(168); above(200, 0.95 * k, now); at(66, 240, 0, () => sword(10, 0, 1.25, -1.42)); prints((q) => [lerp(100, lerp(110, 176, t), q), 246], t, GOLD, 1.2, 0.14); dav(lerp(96, 184, t), 216, 14, now); pts(13, 312, 226, 54, 28, 3).forEach(([x, y], n) => { const dk = n % 2; one(x, y, LAMP, 6.4, dk ? lerp(1, 0.45, k * (1 - ramp(s, 6, 7.4))) : 1, now); if (k > 0) { const q = (now * 0.3 + n * 0.13) % 1; ell(lerp(200 + (n - 6) * 16, x, q), lerp(20, y - 8, q), 1.8, 1.8); fill(`rgba(255,232,170,${k * Math.sin(Math.PI * q)})`); } });
    },
    amasai({ now, s }) {
      const t = ramp(s, 0.2, 2.6), k = ramp(s, 3, 6.4); sky(1); land(170); above(262, 0.7 * t, now); gust(262, 208, now, t, 0.9); who(262, 210, lerp(9, 14, t), now, AMASAI); dav(lerp(110, 142, k), 216, 14, now); S.words(250, 206, 156, 212, AMASAI, now, k, 14, 20); pts(14, 312, 238, 74, 18, 5).forEach(([x, y], n) => { const X = x - 26 * k; haze(X, y, 22, 18, 0.5 * k); one(X, y, k > 0.5 && n % 2 ? '255,236,190' : LAMP, 6.2, 1, now); for (let m = 1; m < 6; m++) { ell(lerp(X, 150, m / 6), lerp(y, 220, m / 6), 1.2, 1.2); fill(`rgba(255,226,158,${0.7 * k})`); } });
    },
    sent({ now, s }) {
      const t = ramp(s, 0, 2.8), k = ramp(s, 3, 7); day(0.3); land(152); foes(Array.from({ length: 60 }, (_, n) => [lerp(-120, 0, t) + RND[n] * 300 + k * 70, 172 + RND[n + 70] * 34]), now, 1, 4.6); S.ph.lord(lerp(120, 186, t) + k * 40, 186, 10, now); const P = curve([176, 222], [130, 236], [60, 250], [-10, 248]), [x, y] = P(k * 0.78); dav(t < 1 ? lerp(90, 176, t) : x, t < 1 ? 222 : y, 12.5, now); prints(P, k * 0.78, GOLD, 1.2, 0.07); S.words(200, 190, x + 14, y - 4, FOE, now, ramp(s, 2.4, 3.2) * (1 - ramp(s, 5, 6)), 10, 10); for (let n = 0; n < 6; n++) { const q = ramp(s, 3.6 + n * 0.3, 6.4 + n * 0.12); one(lerp(300 + n * 14, x + 34 + n * 13, q), lerp(214, y + (n % 2 ? 9 : -5), q) + Math.sin(q * Math.PI) * 24, MANA, 6, ramp(s, 1 + n * 0.1, 2), now); } mount(400, 104, 80, 172, '#1c2747', PALE);
    },
    raiders({ now, s }) {
      const t = ramp(s, 0.2, 3), k = ramp(s, 3.4, 7); day(0.5); dry(150, now); for (let n = 0; n < 4; n++) { const x = lerp(lerp(470, 250, t), 316, k) + (n % 2) * 74 + (n > 1 ? 34 : 0), y = 194 + (n > 1 ? 56 : 0); S.rider(x, y, 0.95, s * 6 + n, k > 0.02 ? 1 : -1, FOE, now, 1); } S.dust(lerp(300, 270, k), 232, 110, now, 0.9); dav(82, 208, 13, now); for (let n = 0; n < 7; n++) { const x = 138 + (n % 2) * 22, y = 172 + n * 13; who(lerp(-40 - n * 12, x, ramp(s, 0, 2.2)), y, 7.6, now, MANA); fade(ramp(s, 2, 2.6), () => { shield(x + 17, y + 3, 0.9); spear(x + 6, y + 10, 46, 1, 0.9); }); } folks(pts(9, 54, 236, 34, 20, 4), now, { r: 5 });
    },
    grow({ now, s }) {
      // 一天又一天：帐篷越来越多，火堆一直排到天边，和满天的星连成一片
      const T = cl(s / 7.4), dayk = Math.max(0, Math.sin(T * TAU * 3 - 1.2)) * (1 - ramp(T, 0.8, 1)); sky(1); day(dayk * 0.5); land(150); for (let n = 0; n < 90; n++) { const a = ramp(T, 0.02 + (n / 90) * 0.8, 0.08 + (n / 90) * 0.8); if (a <= 0) continue; const r = (n * 0.618) % 1, y = 162 + 98 * RND[n + 900] ** 1.2, z = lerp(0.32, 0.95, (y - 162) / 98), d = 30 + n * 4.4, x = 200 + (r - 0.5) * 2 * Math.min(d, 420); if (Math.abs(x - 200) < 26 && y > 196) continue; if (n % 3) booth(x, y, z * a, 0.9); else { one(x, y, LAMP, 5 * z + 1, a, now); } } dav(200, 220, 14, now); for (let n = 0; n < 150; n++) { const a = ramp(T, 0.35 + RND[n + 200] * 0.5, 0.5 + RND[n + 200] * 0.5); ell(L * 0.6 + RND[n + 400] * 800, -100 + RND[n + 600] * 240, 1.5, 1.5); fill(`rgba(255,240,206,${a * (0.6 + 0.4 * Math.sin(now * 2 + n))})`); }
    },
    map({ now, s }) {
      chart(now); haze(178, 208, 60, 50, 1); LANDS.forEach(([c, x, y], n) => { const a = ramp(s, 0.2 + n * 0.2, 1 + n * 0.2), q = ramp(s, 3 + n * 0.08, 7), P = (u) => [lerp(x, 178, u) + Math.sin(u * Math.PI) * (n % 2 ? 10 : -10), lerp(y, 208, u)]; haze(x, y, 34, 28, 0.7 * a, TRIBE[c]); fade(a, () => { village(x, y + 6, 0.15, 1, now, n * 0.1); }); prints(P, q * 0.9, TRIBE[c], 0.7, 0.07); for (let m = 0; m < 5; m++) { const [u, v] = P(Math.max(0, q * 0.88 - m * 0.05)); if (q > 0.02 && c !== 'judah') one(u, v, TRIBE[c], 3.6, a, now); } }); dav(178, 204, 11, now, { crown: 1 });
    },
    south({ now, s }) {
      sky(0.9); land(140); hebron(200, 160, 0.52, now, { lit: 0.8, gate: 0.9 }); dav(200, 184, 11, now, { crown: 1 }); host(7, 62, 210, 38, 22, TRIBE.judah, ramp(s, 0, 3), now, [-80, 230], { r: 6.6, spears: 2, seed: 1 }); host(7, 152, 236, 34, 20, TRIBE.simeon, ramp(s, 1.4, 4.4), now, [80, 340], { r: 6.6, spears: 2, seed: 2 }); host(5, 254, 234, 30, 17, TRIBE.levi, ramp(s, 2.8, 5.6), now, [300, 340], { r: 6.6, spears: 9, seed: 3 }); host(4, 336, 212, 28, 16, '255,236,190', ramp(s, 4, 6.6), now, [480, 230], { r: 7.2, spears: 9, seed: 4 }); fade(ramp(s, 5.6, 6.8), () => at(336, 238, 0, () => S.ephod(0, -10, 0.55)));
    },
    benjamin({ now, s }) {
      const t = ramp(s, 1.4, 6.4); sky(0.95); land(154); S.house(112, 196, 1.5, now, 0.6); gone(112, 214, 13, SAUL, 0.9); S.circlet(112, 236, 1.5, 0.8); for (let n = 0; n < 22; n++) { const a = Math.PI * (-0.12 + (n / 21) * 1.24), x = 112 + Math.cos(a) * 94, y = 204 + Math.sin(a) * 46; one(x, y, BENJ, 5.4, 0.7, now); if (n % 2) spear(x + 6, y + 8, 28, 0.8); } hebron(348, 162, 0.3, now, { lit: 0.9 }); for (let n = 0; n < 3; n++) { const P = curve([206, 226 + n * 9], [250, 256], [310, 246], [334 + n * 13, 192 + (n % 2) * 9]), q = cl(t * 1.15 - n * 0.07); prints(P, q, BENJ, 1, 0.08); who(...P(q), 8, now, BENJ); }
    },
    called({ now, s }) {
      day(0.36); land(136); hebron(200, 150, 0.36, now, { lit: 0.8 }); host(21, 104, 214, 78, 38, TRIBE.eph, ramp(s, 0, 3.2), now, [-80, 180], { r: 6.4, seed: 5, spears: 4 }); const P = pts(18, 298, 214, 74, 36, 8), t = ramp(s, 1, 3.8); P.forEach(([x, y], n) => { const u = lerp(480, x, cl(t * 1.3 - RND[n] * 0.3)), a = ramp(s, 3.6 + n * 0.18, 4 + n * 0.18); haze(u, y, 26, 22, 0.9 * a, '255,240,206'); one(u, y, MANA, lerp(5.4, 7, a), lerp(0.55, 1, a), now); if (a > 0) for (let m = 1; m < 5; m++) { ell(lerp(200, u, m / 5), lerp(180, y - 8, m / 5), 1.1, 1.1); fill(`rgba(255,226,158,${0.55 * a})`); } }); dav(200, 176, 11, now, { crown: 1 });
    },
    times({ now, s }) {
      // 岔路口：山上几个人看着天，指出一条路，底下的人都跟着走
      const t = ramp(s, 0.4, 2.6), k = ramp(s, 3, 7.4); sky(1); moon(96, 34, 0.9, 0); land(168); mount(96, 132, 96, 214, '#26304e', EARTH); for (let n = 0; n < 5; n++) who(64 + n * 17, 122 - (n % 2) * 5, 6.8, now, TRIBE.iss); dots((q) => [lerp(98, 98, q), lerp(112, 58, q)], t * (1 - 0.6 * k), '255,240,206', 7, 1.6); const A = curve([150, 262], [230, 262], [320, 236], [372, 176]), Z = curve([210, 256], [260, 262], [340, 262], [460, 268]); road(Z, 14, 22, 0.55); road(A, 26, 9, 0.9); hebron(372, 172, 0.3, now, { lit: 1 }); dots((q) => [lerp(140, 226, q), lerp(120, 250, q) - Math.sin(q * Math.PI) * 26], ramp(s, 2.4, 3.8), TRIBE.iss, 14, 2); prints(A, k, TRIBE.iss, 1, 0.05); for (let n = 0; n < 24; n++) { const q = cl(k * 1.2 - RND[n] * 0.35), [x, y] = A(q); one(x + (RND[n + 30] - 0.5) * lerp(76, 14, q), y + (RND[n + 60] - 0.5) * lerp(20, 8, q) - 4 * (1 - q), LAMP, lerp(5.4, 3.6, q), 1, now); }
    },
    ranks({ now, s }) {
      // 五十点光，五行十列，走得一般齐
      const t = ramp(s, 0, 6); day(0.4); land(140); hebron(330, 154, 0.36, now, { lit: 0.8 }); for (let n = 0; n < 50; n++) { const r = (n / 10) | 0, i = n % 10, k = 0.76 + r * 0.075, x = lerp(-330, 26, t) + i * 33 * k + r * -6 + 8, y = 176 + r * 19.5; one(x, y, TRIBE.zeb, 5.4 * k + 0.6, 1, now); spear(x + 7 * k, y + 9, 36 * k, 1); shield(x - 7 * k, y + 7, 0.52 * k); } haze(180, 214, 210, 60, 0.45 * ramp(s, 5, 6.6)); dav(368, 208, 12, now, { crown: 1 });
    },
    north({ now, s }) {
      day(0.3); land(128); K.hills(128, L, R, 0.9); host(38, 74, 200, 66, 54, TRIBE.naph, ramp(s, 0, 3.6), now, [40, 116], { seed: 6, r: 5 }); host(29, 204, 214, 52, 44, TRIBE.dan, ramp(s, 1.6, 5), now, [200, 116], { seed: 7, r: 5 }); host(40, 328, 200, 64, 54, TRIBE.asher, ramp(s, 3, 6.6), now, [370, 116], { seed: 9, r: 5 }); 
    },
    east({ now, s }) {
      const t = ramp(s, 0, 7.4); day(0.32); land(118); S.jordan(238, 120, now, 34); mount(388, 78, 110, 146, '#26304e', PALE); for (let n = 0; n < 120; n++) { const q = cl(t * 1.5 - RND[n + 1200] * 0.5), x0 = 330 + RND[n + 1300] * 60, y0 = 128 + RND[n + 1400] * 20, x1 = 16 + RND[n + 1500] * 330, y1 = 160 + RND[n + 1600] * 104; if (q <= 0) continue; one(lerp(x0, x1, q), lerp(y0, y1, q) + Math.sin(q * Math.PI) * 10, GAD, 4.6, 1, now); if (n % 9 === 0) spear(lerp(x0, x1, q) + 5, lerp(y0, y1, q) + 8, 26, 1); }
    },
    heart({ now, s }) {
      // 各队的颜色慢慢都透出同一颗金心
      const k = ramp(s, 1.6, 6.6); sky(1); land(136); hebron(200, 156, 0.5, now, { lit: 1, gate: 1 }); haze(200, 200, 260 * k + 1, 90 * k + 1, 0.7 * k); const N = [['judah', 7], ['simeon', 7], ['levi', 9], ['benj', 3], ['eph', 21], ['mana', 18], ['zeb', 50], ['naph', 38], ['dan', 29], ['asher', 40]], A = []; N.forEach(([c, n]) => { for (let m = 0; m < n; m++) A.push(c); }); A.forEach((c, n) => { const x = lerp(-10, 410, (n + RND[n]) / A.length), y = 190 + RND[n + 300] * 76; if (Math.hypot(x - 200, (y - 196) * 1.6) < 34) return; const d = Math.hypot(x - 200, y - 196) / 230, a = ramp(k, d * 0.7, d * 0.7 + 0.3); one(x, y, TRIBE[c], 5, 1, now); if (a > 0) { ell(x, y, 2.8 * a, 2.8 * a); fill('#ffc75e'); } }); dav(200, 196, 15, now, { crown: 1 });
    },
    three({ now, s }) {
      const T = cl(s / 7.6) * 3, q = T % 1, n0 = Math.min(2, T | 0), up = T >= 3 ? 0 : Math.sin(Math.PI * q); sky(1); day(0.5 * up); if (T < 3) { const x = lerp(30, 370, q), y = 92 - up * 60; haze(x, y, 40, 36, up); ell(x, y, 10, 10); fill('#ffd692'); } land(150); hebron(200, 158, 0.4, now, { lit: lerp(1, 0.6, up) }); mat(200, 236, 270); for (let n = 0; n < 7; n++) { const x = 92 + n * 36, y = 226 + (n % 2) * 7; if (n % 3 === 0) bread(x, y, 1.1); else if (n % 3 === 1) S.bowl(x, y + 4, 0.95, 1); else jar(x, y + 6, 22, 1); } dav(200, 200, 13, now, { crown: 1 }); for (let n = 0; n < 24; n++) { const e = n < 12, i = n % 12, x = 30 + i * 31, y = (e ? 198 : 256) + (RND[n] - 0.5) * 8; if (e && Math.abs(x - 200) < 24) continue; one(x, y - Math.abs(Math.sin(s * 2 + n)) * 2, LAMP, 6, 1, now); } for (let n = 0; n < 3; n++) { const a = n < n0 ? 1 : n === n0 ? q : 0; fire(52 + n * 148, 184, 0.7, now + n, 1 - 0.6 * up); if (a > 0.5 || T >= 3) { haze(170 + n * 30, 22, 18, 16, 0.9); ell(170 + n * 30, 22, 4.6, 4.6); fill('#ffe2a0'); } }
    },
    pack({ now, s }) {
      const t = s / 7.5; day(0.62); land(138); K.hills(138, L, R, 0.7); hebron(48, 154, 0.38, now, { lit: 0.8 }); const P = (q) => [lerp(470, -30, q), 246 - q * 8]; road(P, 34, 26, 0.6); [[0, 1], [1, 1], [2, 0], [0, 0], [1, 1], [2, 1]].forEach(([k, load], n) => { const q = lerp(-0.12, 0.82, t) - n * 0.165 + 0.12, [x, y] = P(q), z = 1.02; pack(x, y + (n % 2) * 10, z, now, k, load); one(x - 40, y - 8 + (n % 2) * 10, LAMP, 6.4, 1, now); });
    },
    joy({ now, s }) {
      const a = (n) => ramp(s, 0.2 + n * 0.55, 1 + n * 0.55), J = (n) => -Math.abs(Math.sin(s * 3.2 + n * 1.3)) * 7; sky(1); land(146); hebron(200, 156, 0.44, now, { lit: 1, gate: 1 }); fade(a(0), () => { sack(44, 232, 1.4); sack(66, 236, 1.2); }); fade(a(1), () => { for (let n = 0; n < 6; n++) { const x = 98 + (n % 3) * 17 + (n > 2 ? 8 : 0), y = 234 - (n > 2 ? 8 : 0); ell(x, y, 10, 5); fill('#6e4a5a'); ink('240,190,206', 1, 1.1); seg(x - 4, y, x + 4, y - 1, '240,190,206', 0.6, 0.9); } }); fade(a(2), () => { S.raisin(168, 234, 1.4); S.raisin(192, 230, 1.2); }); fade(a(3), () => { jar(226, 240, 34, 1); jar(248, 242, 28, 1); }); fade(a(4), () => jar(270, 240, 30, 1)); fade(a(5), () => { S.ox(350, 238, 0.8, 0); S.sheep(304, 258, 0.75, now, 0); S.sheep(378, 262, 0.75, now, 0); }); for (let n = 0; n < 26; n++) { const x = 14 + n * 15, y = 200 + (RND[n] - 0.5) * 16; if (Math.abs(x - 200) < 20) continue; one(x, y + J(n), [LAMP, GAD, BENJ, MANA, TRIBE.eph][n % 5], 5.6, 1, now); } dav(200, 200 + J(3) * 0.6, 13, now, { crown: 1 }); for (const [x, d] of [[70, 0], [330, 1]]) { S.lyre(x, 188, 0.8, now + d, 1); S.play(x, 156, now + d, a(5), -1.57); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
