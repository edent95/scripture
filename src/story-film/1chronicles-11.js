// 《历代志上》第 11 章故事版的画面：大卫在希伯仑作王，取耶路撒冷，和他手下的勇士。
// 光照《撒母耳记下》：大卫 = 金加窄金额带，扫罗 = 紫，约押 = 暗玫红，亚比筛 = 嫩绿，比拿雅 = 亮蓝，以利亚撒 = 天青，乌利亚 = 陶土；雅朔班 = 橙，三个勇士 = 橙、天青、淡紫。
// 以色列人 = 蓝白，耶布斯人 = 灰绿，非利士人 = 红。上帝不画样子，只有从上面来的金光。打败的敌人只画灭了的圈。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { props } from './genesis-kit.js';
import { ABISHAI, EARTH, FOE, JOAB, SAUL, STONE, URIAH, WOOD } from './2samuel-1.js';
import { chron } from './1chronicles-10.js';

const JASHO = '255,166,92', ELEAZAR = '118,216,236', THIRD = '196,166,246', BENAIAH = '104,170,255', JEBUS = '164,188,150', EGYPT = '222,120,70', THREE = [JASHO, ELEAZAR, THIRD];
const RND = (() => { const r = seeded(11011); return Array.from({ length: 1400 }, () => r()); })();

export const BEATS = [
  { at: '我们是你的骨头和你的肉', set: 'kin', dur: 7.5, p: {} },
  { at: '从前扫罗作王的时候', set: 'led', dur: 8, p: {} },
  { at: '他们就把油倒在他头上', set: 'oil', dur: 7.5, p: {} },
  { at: '你进不了这里', set: 'jebus', dur: 7, p: {} },
  { at: '约押先上去', set: 'first', dur: 7.5, p: {} },
  { at: '城的其余部分由约押修复', set: 'build', dur: 8, p: {} },
  { at: '大卫越来越强盛', set: 'greater', dur: 7, p: {} },
  { at: '坚决支持他作王', set: 'chiefs', dur: 7, p: {} },
  { at: '军官的头领是雅朔班', set: 'jasho', dur: 7.5, p: {} },
  { at: '长满了大麦', set: 'barley', dur: 7.5, p: {} },
  { at: '却站在那块田中间', set: 'stand', dur: 7.5, p: {} },
  { at: '来到亚杜兰洞见大卫', set: 'cave', dur: 7.5, p: {} },
  { at: '大卫渴望得很', set: 'thirst', dur: 7.5, p: {} },
  { at: '闯过非利士人的营', set: 'draw', dur: 8, p: {} },
  { at: '但大卫不肯喝', set: 'pour', dur: 8, p: {} },
  { at: '约押的兄弟亚比筛', set: 'abishai', dur: 7.5, p: {} },
  { at: '下雪的日子', set: 'snow', dur: 8.5, p: {} },
  { at: '他还碰上一个埃及人', set: 'egypt', dur: 8, p: {} },
  { at: '管自己的护卫队', set: 'guard', dur: 7, p: {} },
  { at: '一长串勇士的名字', set: 'names', dur: 8, p: {} },
  { at: '名单里也有外族人', set: 'foreign', dur: 7.5, p: {} },
  { at: '从约旦河东边来的', set: 'east', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

/** 水井：一圈粗石，中间黑的井口；井口中心在 (x, y)。第 11 章以后也可以用 */
export const wellOf = (K, S) => (x, y, k, water = 0) => K.at(x, y, 0, () => { const { g, ell, fill, ink } = K; g.scale(k, k); S.shape([[-46, 0], [-48, 20, -40, 28], [0, 42, 40, 28], [48, 20, 46, 0]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.5); for (let r = 0; r < 2; r++) for (let n = 0; n < 6; n++) { const u = -38 + n * 14 + r * 5; g.beginPath(); g.roundRect(u, 13 + r * 10 - Math.abs(u) * 0.08, 12, 8, 3); fill('#59627e'); ink(STONE, 0.7, 1); } ell(0, 0, 46, 14); fill('#59627e'); ink(STONE, 1, 1.5); ell(0, 0, 34, 9.5); fill('#070b18'); ink(STONE, 0.9, 1.2); if (water) { ell(0, 3, 24, 4.6); fill(`rgba(80,150,210,${water})`); } });

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, path, ring, seg, sky } = K;
  const S = chron(K), B = props(K), { above, booth, box, curve, dav, day, fade, folks, foes, gone, haze, hebron, horn, land, mount, mouth, one, prints, pts, quad, road, rock, saul, shape, shield, spear, sword, town, veil, village, wheat, who, words, zion } = S, well = wellOf(K, S);
  /** 一片大麦：矮而密，麦穗带长芒 */
  const barley = (x0, x1, y0, y1, now, a = 1) => fade(a, () => { quad([[x0, y0], [x1, y0], [x1 + 30, y1], [x0 - 30, y1]], '#4a4030', EARTH, 0.7, 1.2); for (let r = 0; r < 6; r++) for (let n = 0; n < 30; n++) { const q = r / 5, x = lerp(x0 - q * 28 + 5, x1 + q * 28 - 5, (n + RND[n + r * 30] * 0.7) / 30), y = lerp(y0 + 4, y1 - 3, q), h = 19 + q * 7 + RND[n + r * 30 + 200] * 5, w = Math.sin(now * 1.3 + n * 0.5 + r) * 2; seg(x, y, x + w, y - h, '212,178,104', 0.85, 1); ell(x + w, y - h - 4, 1.9, 5, 0.12); fill('#e8c878'); for (const e of [-3, 0, 3]) seg(x + w, y - h - 6, x + w + e, y - h - 14, '244,220,150', 0.75, 0.7); } });
  /** 粗矛：杆像织布机的横木 */
  const beam = (x, y, h, rot, a = 1) => at(x, y, rot, () => fade(a, () => { box(-4, -h, 8, h, '#6a4a2e', '236,190,130', 1, 1.3); for (let n = 1; n < 7; n++) seg(-4, -h * n / 7, 4, -h * n / 7 - 3, '236,190,130', 0.5, 1); shape([[-4, -h], [-13, -h - 14, 0, -h - 38], [13, -h - 14, 4, -h]]); g.closePath(); fill('#c08a50'); ink('255,226,176', 1, 1.5); }));
  return {
    kin({ now, s }) {
      // 每一点蓝白里都有一颗和大卫一样的金心
      const t = ramp(s, 0, 4), k = ramp(s, 3.2, 6.6); day(0.3); land(142); hebron(200, 164, 0.5, now, { lit: 0.8, gate: 0.9 }); dav(200, 214, 14, now); pts(34, 200, 222, 172, 34, 5).filter(([x, y]) => Math.hypot(x - 200, (y - 214) * 2) > 44).forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, X = x + e * 170 * (1 - t), d = Math.hypot(X - 200, y - 214) / 200, a = ramp(k, d * 0.6, d * 0.6 + 0.35); one(X, y, LAMP, 7.6, 1, now); if (a > 0) { haze(X, y, 26, 22, 0.55 * a); ell(X, y, 3.6 * a, 3.6 * a); fill('#ffc75e'); } if (n % 3 === 0 && a > 0.3) for (let m = 1; m < 5; m++) { ell(lerp(X, 200, m / 5), lerp(y, 214, m / 5), 1.2, 1.2); fill(`rgba(255,226,158,${0.6 * a})`); } });
    },
    led({ now, s }) {
      const u = (s / 8) * 1.02, P = curve([96, 186], [210, 160], [420, 196], [330, 244]), Q = curve([330, 244], [250, 276], [120, 262], [96, 214]), C = (q) => (q < 0.5 ? P(q * 2) : Q(q * 2 - 1)); day(0.42); land(140); road(P, 12, 24, 0.6); road(Q, 24, 14, 0.6); town(84, 174, 0.62, now, 0.8); saul(62, 146, 9, now); for (let n = 34; n >= 0; n--) { const q = cl(u) - 0.045 - n * 0.0085; if (q <= 0.005) continue; const [x, y] = C(q); one(x + (RND[n] - 0.5) * 10, y + (RND[n + 40] - 0.5) * 18, LAMP, 4.8, 1, now); if (n % 6 === 0) spear(x + 5, y + 8, 28, 1); } dav(...C(cl(u) * 0.93), 11.5, now); for (let n = 0; n < 6; n++) S.sheep(188 + (n % 3) * 26 + (n > 2 ? 12 : 0), 212 + (n > 2 ? 16 : 0), 0.62, now, 0);
    },
    oil({ now, s }) {
      const t = ramp(s, 1.4, 3), k = ramp(s, 3.4, 5); sky(1); land(156); above(200, lerp(0.5, 1, k), now); S.stoneAltar(76, 204, 0.9, now, { fire: 0.9, smoke: 0.6 }); for (let n = 0; n < 11; n++) { const a = Math.PI * (0.02 + (n / 10) * 0.96); one(204 + Math.cos(a) * 146, 214 + Math.sin(a) * 40, '236,226,206', 8, lerp(0.7, 1, k), now); } dav(204, 208, 16, now, { crown: k }); one(306, 168, '236,226,206', 9, 1, now); horn(284 + 40 * ramp(s, 5.6, 7), 140 - 10 * ramp(s, 5.6, 7), 0.8, lerp(-0.4, -1.7, t) + 1.1 * ramp(s, 5.6, 7), lerp(1, 0.35, t)); if (t > 0.7) { const a = ramp(t, 0.7, 1) * (1 - ramp(s, 5, 6.2)); shape([[205, 130], [204, 156, 204, 186]]); ink('255,226,150', 0.9 * a, 2.6); for (let n = 0; n < 6; n++) { const q = (now * 0.8 + n / 6) % 1; ell(204, lerp(134, 188, q), 2.4, 3.6); fill(`rgba(255,240,196,${a})`); } }
    },
    jebus({ now, s }) {
      const t = ramp(s, 0, 3.4), k = ramp(s, 3, 5.4), c = ramp(s, 1.2, 3); day(0.32); land(196); zion(262, 306, 1.7, now, { lit: 0.7, gate: lerp(1, 0.05, c) }); [[128, 146], [160, 148], [196, 146], [224, 140], [300, 140], [330, 148], [368, 146]].forEach(([x, y], n) => one(lerp(262, x, cl(c * 1.3 - n * 0.04)), y, JEBUS, 7.5, 1, now)); for (const e of [-1, 1]) { const w = 16 * c; box(262 + (e < 0 ? -16 : 16 - w), 142, w, 30, '#3c2a20', WOOD, c, 1.5); } seg(262 - 17 * ramp(s, 2.8, 3.6), 157, 262 + 17 * ramp(s, 2.8, 3.6), 157, '236,190,130', 1, 4); dav(lerp(-20, 52, t), 236, 13, now, { crown: 1 }); folks([[16, 250], [30, 264], [60, 266], [6, 230], [84, 258]].map(([x, y]) => [x - 60 * (1 - t), y]), now, { r: 5.4 }); words(150, 146, 62, 222, JEBUS, now, k, 13, 12);
    },
    first({ now, s }) {
      // 陡坡近看：玫红的一点先上到顶
      const t = ramp(s, 0.8, 5.8); day(0.36); land(214); const E = (y) => lerp(318, 172, cl((y - 60) / 200)) + Math.sin(y * 0.09) * 6; const P = [[E(300), 300]]; for (let y = 290; y >= 62; y -= 6) P.push([E(y), y]); P.push([520, 58], [R, 60], [R, 500], [E(300), 500]); path(P); g.closePath(); fill('#232c50'); ink(STONE, 1, 1.6); g.save(); path(P); g.closePath(); g.clip(); for (let r = 0; r < 17; r++) for (let n = 0; n < 24; n++) { const x = 150 + n * 22 + (r % 2) * 11 + RND[n + r * 24] * 5, y = 62 + r * 13; if ((r % 4) === 3 || x > 700) continue; g.beginPath(); g.roundRect(x, y, 19, 11, 4); fill(n % 2 ? '#39425f' : '#424c6a'); ink(STONE, 0.45, 0.8); } g.restore(); S.courses(330, 470, 60, 3, 9, 30); S.tower(338, 62, 26, 44); one(338, 8, JEBUS, 6, 1 - ramp(s, 5, 6), now);
      const C = (q) => { const y = lerp(248, 52, q); return [E(y) - 9 + (q > 0.95 ? 14 : 0), y]; }; for (let m = 0; m < 9; m++) { const [x, y] = C(cl(t * 0.72 - 0.05 - m * 0.075)); if (t * 0.72 - 0.05 - m * 0.075 > 0) one(x, y, LAMP, 5.4, 1, now); else one(x - 14 - m * 13, 250 + (m % 2) * 8, LAMP, 5.4, 1, now); } for (let m = 1; m < 14; m++) { const [x, y] = C(cl(t - m * 0.03)); ell(x, y, 2, 2); fill(`rgba(${JOAB},${t > 0.05 ? 0.8 - m * 0.05 : 0})`); } who(...C(t), 11, now, JOAB); dav(52, 224, 13, now, { crown: 1 }); words(64, 216, ...C(0), GOLD, now, 1 - ramp(s, 1, 2.4), 10, 14);
    },
    build({ now, s }) {
      const t = ramp(s, 0.2, 7); day(0.5); land(172); const half = (x0, x1, w) => { g.save(); g.beginPath(); g.rect(x0, -400, x1 - x0, 1100); g.clip(); zion(200, 236, 1.08, now, { lit: lerp(0.3, 1, t), wall: w, gate: 0.9, house: 0 }); g.restore(); }; half(L, 200, lerp(-0.5, 1, ramp(t, 0, 0.8))); half(200, R, lerp(-0.5, 1, ramp(t, 0.2, 1))); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, q = (s * 0.15 + RND[n]) % 1, x = 200 + e * lerp(180, 62, q), y = lerp(252, 162, q); one(x, y, LAMP, 5, 1, now); box(x - 5, y - 15, 11, 7, '#5a6484', '196,206,230', 1, 1); } dav(92, lerp(214, 180, t), 12, now, { crown: 1 }); who(308, lerp(214, 180, t), 11, now, JOAB);
    },
    greater({ now, s }) {
      const t = ramp(s, 0.2, 5.8); sky(1); land(176); zion(200, 210, 0.62, now, { lit: 1, wall: 1, house: 0.4 + 0.6 * t }); haze(200, 60, 260 * t + 1, 130 * t + 1, 1.1 * t); for (let n = 0; n < 130; n++) { const a = ramp(t, RND[n] * 0.7, RND[n] * 0.7 + 0.25), q = RND[n + 200], w = 60 + q * 380, x = 200 + (RND[n + 400] - 0.5) * 2 * w, y = lerp(96, -110, q) + Math.sin(now * 0.7 + n) * 2; ell(x, y, 1.3 + RND[n + 600] * 1.5, 1.3 + RND[n + 600] * 1.5); fill(`rgba(255,240,200,${a * (0.7 + 0.3 * Math.sin(now * 2 + n))})`); } dav(200, 146, lerp(8, 15, t), now, { crown: 1 }); [[40, 238], [110, 254], [290, 254], [362, 238]].forEach(([x, y], n) => { village(x, y, 0.3, 0.2 + 0.8 * ramp(t, n * 0.15, n * 0.15 + 0.3), now, n * 0.2); });
    },
    chiefs({ now, s }) {
      day(0.4); land(150); hebron(200, 160, 0.42, now, { lit: 0.7 }); folks(pts(26, 200, 180, 190, 12, 2), now, { r: 4.4, a: 0.8 }); dav(200, 216, 15, now, { crown: 1 }); [JASHO, ELEAZAR, THIRD, ABISHAI, BENAIAH, JOAB, '240,214,150', '150,214,190', '236,170,190'].forEach((c, n) => { const a = Math.PI * (-0.06 + (n / 8) * 1.12), t = ramp(s, 0.2 + n * 0.45, 1.6 + n * 0.45), d = lerp(1.8, 1, t), x = 200 + Math.cos(a) * 138 * d, y = 212 + Math.sin(a) * 38 * d; who(x, y, 8, now, c); const h = ramp(s, 1.4 + n * 0.45, 2 + n * 0.45); spear(x + 13, y + 12 - (1 - h) * 18, 58, 1); shield(x - 13, y + 10, 0.95); }); haze(200, 216, 200, 60, 0.6 * ramp(s, 5, 6.6));
    },
    jasho({ now, s }) {
      // 他从左往右走过谷地，走过的地方只剩一圈圈
      const t = ramp(s, 0.8, 6.6), X = lerp(16, 330, t); day(0.24); land(150); for (const e of [-1, 1]) mount(200 + e * 260, 84, 150, 176, '#1c2747', PALE); for (let n = 0; n < 150; n++) { const x = 60 + RND[n] * 300, y = 176 + RND[n + 160] * 84, d = cl((X - x + 24) / 16); if (d < 1) one(x, y, FOE, 4.6, 1 - d, now); if (d > 0.1) ring(x, y, 4.4, FOE, 0.55 * d, 1); if (n % 7 === 0) spear(x + 5, y + 8, 30, 1, (n % 14 ? 1 : -1) * (1.2 + RND[n] * 0.5) * d); } prints((q) => [lerp(-20, X - 10, q), 236], 1, JASHO, 1.3, 0.05); who(X, 212, 14, now, JASHO); at(X + 16, 224, 1.15 + 0.35 * Math.sin(s * 5) * (1 - ramp(s, 6, 6.8)), () => { box(-2.4, -84, 4.8, 104, '#6a4a2e', '236,190,130', 1, 1.2); shape([[-3, -82], [-10, -94, 0, -114], [10, -94, 3, -82]]); g.closePath(); fill('#a7b2cc'); ink('244,248,255', 1, 1.4); });
    },
    barley({ now, s }) {
      const t = ramp(s, 0.4, 6.4); day(0.5); land(146); barley(104, 300, 186, 262, now); for (let n = 0; n < 16; n++) { const q = cl(t * 1.3 - RND[n] * 0.3), x = lerp(236 - RND[n + 20] * 120, -10 - RND[n + 20] * 60, q), y = 178 + RND[n + 40] * 70; one(x, y, LAMP, 5, 1, now); for (let m = 1; m < 4; m++) { ell(x + m * 9, y + 3, 2.2, 1.3); fill(`rgba(${LAMP},${(0.55 - m * 0.14) * (q > 0 && q < 1 ? 1 : 0)})`); } } foes(Array.from({ length: 46 }, (_, n) => [lerp(480, 322, t) + RND[n + 60] * 150, 170 + RND[n + 120] * 92]), now, 1, 5); who(lerp(76, 96, t), 172, 9, now, ELEAZAR); dav(lerp(40, 66, t), 166, 10, now);
    },
    stand({ now, s }) {
      const k = ramp(s, 1, 6); day(0.5); land(146); above(200, 0.8 * ramp(s, 3.6, 6), now); barley(112, 288, 178, 264, now); haze(200, 214, 130, 60, 0.8); dav(182, 210, 13, now); who(222, 212, 12.5, now, ELEAZAR); sword(202, 232, 1.2, 0.6 + 0.5 * Math.sin(s * 3.4) * (1 - ramp(s, 5.4, 6.2))); sword(246, 232, 1.2, 0.5 + 0.5 * Math.cos(s * 3) * (1 - ramp(s, 5.4, 6.2))); for (let n = 0; n < 54; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (128 + RND[n] * 92), y = 172 + RND[n + 60] * 92, q = ramp(k, RND[n + 120] * 0.75, RND[n + 120] * 0.75 + 0.2); one(x, y, FOE, 5, 1 - q, now); if (q > 0.1) ring(x, y, 4.8, FOE, 0.6 * q, 1.1); if (n % 6 === 0) spear(x + 5, y + 8, 34, 1, e * 1.4 * q); }
    },
    cave({ now, s }) {
      const t = ramp(s, 0.2, 6); sky(1); land(160); for (let n = 0; n < 9; n++) booth(12 + (n % 5) * 34 + (n > 4 ? 16 : 0), 184 + (n > 4 ? 22 : 0), 0.62, 0.8); for (let n = 0; n < 18; n++) one(6 + RND[n] * 156, 214 + RND[n + 30] * 14, FOE, 3.8, 1, now); rock([[196, 300], [206, 236], [232, 180], [252, 96], [300, 54], [352, 42], [430, 46], [560, 30], [R, 40], [R, 300]], { n: 26 }); mouth(330, 254, 48, 66, 1); dav(330, 232, 12, now); // 三个人顺着磐石下来
      const P = curve([396, 40], [300, 70], [268, 150], [284, 236]); road(P, 9, 14, 0.8); THREE.forEach((c, n) => { const q = cl(t * 1.2 - n * 0.11), [x, y] = P(q), e = ramp(q, 0.8, 1); one(x - [0, 22, 6][n] * e, y + [0, 6, 22][n] * e, c, 8, 1, now); prints(P, q, c, 0.8, 0.09); });
    },
    thirst({ now, s }) {
      const t = ramp(s, 1.4, 4.4); sky(0.85); S.dry(190, now); rock([[L, 300], [L, 20], [-40, 34], [44, 60], [66, 120], [58, 190], [74, 300]], { n: 12 }); dav(108, 218, 13, now, { a: 0.8 }); at(156, 244, 1.45, () => jar(0, 18, 42, 1)); S.dots?.(curve([116, 204], [130, 160], [170, 130], [214, 122]), t, GOLD, 14, 1.8); S.vision(280, 98, 118, 74, t, () => { g.fillStyle = '#1b2a52'; g.fillRect(100, 96, 360, 110); haze(280, 90, 130, 70, 0.7, '150,190,240'); town(308, 108, 0.8, now, 0.9); well(228, 126, 0.72, 1); K.palm(200, 122, 40); K.palm(384, 116, 34); });
    },
    draw({ now, s }) {
      // 三个人在城门边的井旁，罐子从井里提上来
      const t = ramp(s, 0, 2.6), u = ramp(s, 3, 5.6); sky(1); land(150); town(292, 166, 0.95, now, 0.4); for (const [x, y] of [[26, 180], [72, 172], [44, 268], [360, 260], [384, 214], [110, 262]]) booth(x, y, 0.8, 0.7); foes([[20, 200], [54, 194], [88, 190], [30, 238], [70, 246], [330, 238], [352, 226], [374, 238], [398, 246], [312, 264], [140, 266]], now, 0.95, 5); well(208, 222, 1, 0.9); const y = lerp(250, 210, u); shape([[208, y - 26], [212, y - 34, 236, 206], [262, 218]]); ink('226,196,150', 1, 1.8); g.save(); g.beginPath(); g.rect(150, 0, 120, 228); g.clip(); haze(208, y - 10, 40, 34, 0.9 * u, '120,190,250'); jar(208, y, 30, 1); g.restore(); if (u > 0.2) for (let n = 0; n < 4; n++) { const q = (now * 0.8 + n / 4) % 1; ell(200 + n * 5, y + q * (224 - y), 1.4, 2.2); fill(`rgba(170,214,250,${1 - q})`); }
      THREE.forEach((c, n) => { const X = [148, 270, 128][n], Y = [214, 226, 236][n], x = lerp(-60 - n * 26, X, t), v = lerp(232 + n * 8, Y, t); for (let m = 1; m < 8; m++) { const q = Math.max(0, t - m * 0.02); ell(lerp(-60 - n * 26, X, q), lerp(232 + n * 8, Y, q), 5 - m * 0.5, 5 - m * 0.5); fill(`rgba(${c},${(0.5 - m * 0.05) * (1 - ramp(s, 2.4, 3))})`); } who(x, v, 9, now, c); });
    },
    pour({ now, s }) {
      const t = ramp(s, 0.4, 1.8), k = ramp(s, 1.6, 6.4), e = 1 - ramp(s, 5.8, 7); sky(1); land(178); rock([[L, 300], [L, 40], [-30, 50], [26, 90], [40, 170], [34, 300]], { n: 10 }); above(214, 0.95 * k, now); dav(98, 208, 14, now); { const q = ramp(s, 6, 7.6); at(lerp(166, 146, q), lerp(170, 238, q), lerp(lerp(0, 1.95, t), 1.5, q), () => jar(0, 22, 44, 1)); } if (t > 0.92 && e > 0) { shape([[186, 178], [206, 196, 208, 246]]); ink('110,176,236', 0.95 * e, 6); shape([[186, 178], [206, 196, 208, 246]]); ink('226,240,255', e, 1.8); } ell(220, 252, 14 + 80 * k, 3 + 10 * k); fill('rgba(44,96,150,0.9)'); ink('190,220,250', k, 1.3); // 水里映着三个人的光
      THREE.forEach((c, n) => { who(300 + n * 32, 206 + (n % 2) * 12, 9.5, now, c); const x = 184 + n * 36; haze(x, 252, 26, 9, 1.2 * k, c); for (let m = 0; m < 4; m++) seg(x - 10 + m * 2, 248 + m * 3, x + 10 - m * 2, 248 + m * 3, c, 0.85 * k, 1.5); for (let m = 0; m < 8; m++) { const q = (now * 0.14 + m / 8 + n * 0.05) % 1; ell(lerp(x, 214, q), lerp(246, 30, q), 2.2, 2.6); fill(`rgba(${GOLD},${k * Math.sin(Math.PI * q)})`); } });
    },
    abishai({ now, s }) {
      // 高处是前面那三个人；他在另外三个人里最亮，走上去，还是差一级
      const t = ramp(s, 1.6, 5.4); sky(0.95); land(196); rock([[104, 300], [112, 214], [150, 190], [176, 156], [198, 146], [240, 144], [250, 122], [262, 116], [470, 112], [600, 108], [R, 112], [R, 300]], { n: 30 }); THREE.forEach((c, n) => who(284 + n * 38, 100, 10, now, c)); const x = lerp(56, 206, t), y = lerp(222, 124, t); prints((q) => [lerp(60, x - 6, q), lerp(236, y + 14, q ** 0.7)], t, ABISHAI, 1, 0.1); for (const [u, v] of [[34, 226], [82, 236]]) one(u, v, LAMP, 8, 0.85, now); who(x, y, lerp(10, 12.5, t), now, ABISHAI); spear(x + 17, y + 18, 66, 1, 0.06); for (let n = 0; n < 40; n++) { const u = 24 + RND[n] * 100, v = 250 + RND[n + 50] * 16; ring(u, v, 4.4, FOE, 0.55, 1); }
    },
    snow({ now, s }) {
      const k = ramp(s, 5.2, 6.8), G = 122; sky(0.9); K.clouds(0.7); quad([[L, G], [R, G], [R, 520], [L, 520]], '#3c3644', EARTH, 0.4, 1); shape([[L, G + 3], [-100, G - 9, 90, G - 5], [168, G - 8, 214, G + 3], [212, G + 11], [L, G + 12]]); g.closePath(); fill('#dfe7f6'); shape([[346, G + 3], [380, G - 10, 460, G - 4], [640, G - 7, R, G + 2], [R, G + 11], [346, G + 10]]); g.closePath(); fill('#dfe7f6'); shape([[212, G + 4], [200, 190, 184, 262], [210, 280, 272, 279], [340, 282, 366, 262], [354, 190, 346, G + 4]]); g.closePath(); fill('#0b0f1e'); ink(EARTH, 1, 1.7); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, y = 140 + n * 10; shape([[279 + e * (66 + (y - 122) * 0.12), y], [279 + e * (56 + (y - 122) * 0.12), y + 6, 279 + e * (68 + (y - 122) * 0.12), y + 13]]); ink(EARTH, 0.6, 1.1); }
      fade(1 - k, () => at(300, 272, 0, () => B.lion(0, 0, 0.7, now))); if (k > 0.05) gone(300, 250, 16, '222,170,96', 0.9 * k); K.palm(66, G + 2, 44, 0.8); const P = (q) => (q < 0.5 ? [lerp(-10, 222, q * 2), G - 18] : [lerp(222, 232, q * 2 - 1), lerp(G - 18, 240, q * 2 - 1)]), [x, y] = P(ramp(s, 0.2, 4)); for (let n = 0; n < 15; n++) { const u = 0 + n * 15; if (u < x) { ell(u, G - 3 + (n % 2) * 4, 4, 2); fill('#7f8cae'); } } who(x, y, 11.5, now, BENAIAH); sword(x + 20, y + 14, 1.2, lerp(0.2, 1.2, ramp(s, 4.4, 5.6)));
      for (let n = 0; n < 90; n++) { const q = (((RND[n] + now * 0.08) % 1) + 1) % 1, u = L + RND[n + 90] * (R - L) + Math.sin(now + n) * 8, v = lerp(-110, u > 214 && u < 344 ? 266 : G, q); ell(u, v, 1.9, 1.9); fill(`rgba(240,246,255,${0.9 * Math.min(1, (1 - q) * 6)})`); }
    },
    egypt({ now, s }) {
      const t = ramp(s, 0.2, 2.2), k = ramp(s, 2.8, 4.8), w = ramp(s, 5.6, 7.2); day(0.36); land(158); for (const [x, h] of [[352, 46], [376, 34], [18, 38]]) K.palm(x, 164, h, 0.7); one(278, 182, EGYPT, 25, 1 - w, now); haze(278, 182, 110, 90, 1 - w, EGYPT); if (w > 0.05) gone(278, 206, 22, EGYPT, w); const x = lerp(20, 128, t); prints((q) => [lerp(-10, x - 8, q), 248], t, BENAIAH, 1.2, 0.09); who(x, 212, 12.5, now, BENAIAH); at(lerp(x - 16, 60, k), lerp(252, 260, k), lerp(-0.08, -1.45, k), () => box(-2.4, -78, 4.8, 78, '#7a5836', '236,190,130', 1, 1.2)); const X = lerp(236, x + 24, k); beam(X, lerp(256, 252, k), 130, lerp(0, 0.12, k) - Math.sin(k * Math.PI) * 0.5 + 0.7 * Math.sin(ramp(s, 5, 6.4) * Math.PI));
    },
    guard({ now, s }) {
      const t = ramp(s, 0.4, 5.4); sky(1); K.moon(352, 34, 0.8, 0); land(182); S.cedarHouse(200, 206, 1.35, now, { lit: 0.9 }); dav(182, 196, 9.5, now, { crown: 1 }); who(lerp(330, 236, ramp(s, 0, 2)), 226, 12, now, BENAIAH); for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, r = (n / 2) | 0, q = ramp(t, n * 0.05, n * 0.05 + 0.35), x = 200 + e * (62 + r * 25), y = 234 + (r % 2) * 9; if (Math.abs(x - 236) < 14) continue; one(lerp(x + e * 200, x, q), y, LAMP, 6, 1, now); spear(lerp(x + e * 200, x, q) + 9, y + 12, 52, 1); shield(lerp(x + e * 200, x, q) - 9, y + 9, 0.8); }
    },
    names({ now, s }) {
      // 一个名字一根矛一面盾，从各处的村子来，一个接一个插好
      sky(1); land(116); const V = [[24, 134, 0.26], [112, 126, 0.2], [206, 122, 0.18], [298, 127, 0.2], [380, 134, 0.26]], C = ['255,222,150', '150,214,190', '190,170,240', '150,196,250', '240,190,150', '216,232,140', '240,170,200']; V.forEach(([x, y, k], n) => village(x, y, k, 0.9, now, n * 0.17)); for (let n = 0; n < 32; n++) { const r = (n / 8) | 0, i = n % 8, x = 48 + i * 42 + (r % 2) * 12 + (RND[n] - 0.5) * 8, y = 168 + r * 30, q = ramp(s, 0.2 + n * 0.19, 1.4 + n * 0.19), [u, v] = V[(n * 3) % 5]; if (q <= 0) continue; one(lerp(u, x, q), lerp(v, y - 6, q), C[(n * 5) % 7], 6, 1, now); const h = ramp(q, 0.8, 1); if (h > 0) { spear(x + 10, y + 6, 34, h); fade(h, () => shield(x + 1, y + 8, 0.62)); } }
    },
    foreign({ now, s }) {
      const t = ramp(s, 0.4, 5); sky(1); land(140); S.jordan(196, 142, now, 20); village(52, 156, 0.36, 0.8, now, 0.2); dav(74, 196, 13, now, { crown: 1 }); folks(pts(14, 74, 238, 62, 14, 4), now, { r: 5.4 }); [[330, 158, URIAH, 0], [364, 210, '186,206,150', 1], [330, 262, '126,146,250', 2]].forEach(([x, y, c, n]) => { S.tent(x, y, 1.1, 0.8, c); haze(x, y - 8, 40, 30, 0.5, c); const P = curve([x - 14, y - 4], [260, y], [200, 224], [120 + n * 17, 212 + n * 18]), q = cl(t * 1.2 - n * 0.1); prints(P, q, c, 1.1, 0.06); who(...P(q), 9, now, c); });
    },
    east({ now, s }) {
      // 三十个人过约旦河，数得出来
      const t = ramp(s, 0, 7.4); day(0.34); land(130); S.jordan(214, 132, now, 40); mount(372, 86, 100, 158, '#1c2747', PALE); const P = curve([380, 150], [330, 236], [240, 236], [70, 226]); road(P, 14, 30, 0.6); hebron(28, 156, 0.32, now, { lit: 0.8 }); for (let n = 29; n >= 0; n--) { const q = lerp(0.1, 0.99, t) - 0.07 - ((n / 2) | 0) * 0.036, [x, y] = P(Math.max(0, q)), z = lerp(0.7, 1.1, cl(q)); if (q > 0) one(x, y + (n % 2 ? 9 : -9) * z, LAMP, 5.6 * z, 1, now); if (q > 0 && n % 5 === 0) spear(x + 7, y + 10, 34 * z, 1); } const [x, y] = P(lerp(0.1, 0.99, t)); who(x, y - 2, 11, now, '240,196,120'); spear(x + 15, y + 16, 52, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
