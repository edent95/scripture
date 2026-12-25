// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 7 章故事版的画面：米斯巴的认罪与得胜。
// 光：撒母耳 暖白（比旁人大），以色列人 蓝白，亚比拿达 天青，他儿子以利亚撒 嫩绿，非利士人 红（首领大一点、有羽毛冠带），亚摩利人 草绿。上帝不画样子，只有从上面来的金光。
// 经文写的是雷声，没写闪电和雨，所以只画声音。巴力和亚斯他录画成几尊小泥像、小石柱，没有五官。
// 后面几章共用的在这里：hill(K) 给出从上面来的光、撒母耳、泥像、长矛。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE, SAMUEL } from './1samuel-1.js';
import { CLAY, STONE, WOOD } from './1samuel-5.js';
import { farm } from './1samuel-6.js';

const ABINADAB = '120,204,220', ELEAZAR = '160,226,180', AMORITE = '190,208,110';
const RND = (() => { const r = seeded(1707); return Array.from({ length: 500 }, () => r()); })();

export function hill(K) {
  const { at, ell, fill, g, ink, path, seg } = K;
  const F = farm(K), { box, haze, one, shape } = F;
  /** 撒母耳：大一点的暖白光 */
  const samuel = (x, y, now, r = 9, a = 1) => { haze(x, y, r * 7, r * 6, 0.45 * a, SAMUEL); one(x, y, SAMUEL, r, a, now); };
  /** 小神像：0 泥像，1 石柱，2 木柱 */
  const idol = (x, y, k, kind = 0, rot = 0) => at(x, y, rot, () => { g.scale(k, k);
    if (kind === 1) { path([[-13, 0], [-10, -15], [-8, -30], [-4, -42], [1, -37], [3, -27], [8, -22], [9, -9], [13, 0]]); g.closePath(); fill('#59607c'); ink(STONE, 1, 1.4); path([[-4, -42], [-1, -25], [4, -13], [2, 0]]); ink(STONE, 0.5, 1); return; }
    if (kind === 2) { box(-4, -48, 8, 48, '#6a4a2e', WOOD, 1, 1.3); for (const q of [-14, -26, -38]) { shape([[-4, q], [-13, q - 3, -14, q - 11]]); ink(WOOD, 1, 2); shape([[4, q], [13, q - 3, 14, q - 11]]); ink(WOOD, 1, 2); } return; }
    // 立石：有棱角、底宽顶窄，刻几道横纹；不做头和手，不要底座（圆头加底座像墓碑）
    path([[-14, 0], [-10, -18], [-9, -31], [-2, -36], [3, -47], [7, -33], [8, -16], [14, 0]]); g.closePath(); fill('#7a4c3e'); ink(CLAY, 1, 1.4); for (const q of [-9, -17, -25]) seg(-8, q, 7, q - 2, CLAY, 0.6, 1); });
  const spear = (x, y, h, rot = 0, c = '214,160,120') => at(x, y, rot, () => { seg(0, 0, 0, -h, c, 1, 1.8); shape([[-1.4, -h + 1], [-4, -h - 5, 0, -h - 12], [4, -h - 5, 1.4, -h + 1]]); g.closePath(); fill('#8a94b0'); ink('214,222,240', 1, 1); });
  return { ...F, idol, samuel, spear };
}

export const BEATS = [
  { at: '抬到山上亚比拿达的家里', set: 'up', dur: 7, p: {} },
  { at: '专门看守约柜', set: 'guard', dur: 6.5, p: {} },
  { at: '一住就是二十年', set: 'years', dur: 7.5, p: {} },
  { at: '把心专一归向耶和华', set: 'turn', dur: 7, p: {} },
  { at: '除掉了诸巴力', set: 'rid', dur: 6.5, p: {} },
  { at: '他们就聚集到米斯巴', set: 'gather', dur: 7, p: {} },
  { at: '浇在耶和华面前', set: 'pour', dur: 7, p: {} },
  { at: '我们得罪了耶和华', set: 'fast', dur: 6.5, p: {} },
  { at: '首领们就带人上来攻打', set: 'march', dur: 7, p: {} },
  { at: '求你不要停下来', set: 'plead', dur: 6, p: {} },
  { at: '一只还在吃奶的羊羔', set: 'lamb', dur: 7, p: {} },
  { at: '耶和华就回应了他', set: 'answer', dur: 6.5, p: {} },
  { at: '用很大的雷声打在非利士人身上', set: 'thunder', dur: 7, p: {} },
  { at: '一直追杀到伯甲的下边', set: 'chase', dur: 6.5, p: {} },
  { at: '给它起名叫以便以谢', set: 'stone', dur: 7, p: {} },
  { at: '不再进入以色列的边界', set: 'border', dur: 6.5, p: {} },
  { at: '都归还以色列了', set: 'towns', dur: 7, p: {} },
  { at: '也有和平', set: 'peace', dur: 7, p: {} },
  { at: '他每年巡行', set: 'round', dur: 8, p: {} },
  { at: '筑了一座坛', set: 'altar', dur: 7, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, ell, fill, g, ink, jar, path, seg, sky } = K;
  const H = hill(K), { above, ark, bowl, box, carry, curve, day, fade, fire, haze, house, idol, lamp, land, lord, mat, olive, one, out, prints, rings, road, room, samuel, say, seat, shape, sheep, smoke, spear, stoneAltar, town, tufts, village } = H;
  const foe = (x, y, r = 5, a = 1, now = 0) => one(x, y, FOE, r, a, now), folk = (x, y, r = 5, a = 1, now = 0) => one(x, y, LAMP, r, a, now);
  /** 一座山头：顶在 (x, y)，半宽 w */
  const knoll = (x, y, w, h, c = '#1b2745') => { shape([[x - w, y + h], [x - w * 0.6, y + h * 0.55, x - w * 0.42, y + h * 0.12], [x - w * 0.3, y, x, y], [x + w * 0.3, y, x + w * 0.42, y + h * 0.12], [x + w * 0.6, y + h * 0.55, x + w, y + h]]); g.closePath(); fill(c); ink(PALE, 0.9, 1.3); for (let n = 1; n < 6; n++) { const q = n / 6; g.beginPath(); g.moveTo(x - w * (0.42 + q * 0.4), y + h * (0.12 + q * 0.7)); g.quadraticCurveTo(x, y + h * (q * 0.75 - 0.02), x + w * (0.42 + q * 0.4), y + h * (0.12 + q * 0.7)); ink(PALE, 0.16, 0.7); } };
  const crowd = (n0, cx, cy, rx, ry, f) => { for (let n = 0; n < n0; n++) { const a = (n / n0) * TAU + RND[n] * 0.2, q = 0.72 + RND[n + 60] * 0.32; f(cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q, n); } };
  return {
    up({ now, s }) {
      day(0.45); land(196, 0.6); knoll(296, 116, 230, 130); house(296, 124, 0.72, now, { stair: 1 }); const RR = curve([-40, 262], [110, 268], [150, 176], [276, 130]); road(RR, 30, 12); tufts(226, 44, now, 40); olive(372, 142, 0.6, now); olive(28, 214, 0.8, now); const t = lerp(0.12, 0.76, ramp(s, 0, 6.6)), [x, y] = RR(t), k = lerp(0.62, 0.44, t); prints(RR, t - 0.08, LAMP, 1); carry(x, y + 8, k, now, { c: LAMP }); for (let n = 0; n < 6; n++) { const [a, b] = RR(Math.max(0, t - 0.2 - n * 0.045)); folk(a, b - 5 + (n % 2) * 6, 4.8, 1, now); }
    },
    guard({ now, s }) {
      const t = ramp(s, 0.6, 3.2), k = ramp(s, 3.2, 5), x = lerp(76, 142, t); room(now, { FY: 200 }); ark(240, 222, 0.95, now, { glow: 1.1 }); one(52, 226, ABINADAB, 8.5, 1, now); say(52, 226, -0.05, now, ABINADAB, 1 - t, 40, 14); prints((q) => [lerp(66, x, q), 246], 1, ELEAZAR, 1.1, 0.14); one(x, 228, ELEAZAR, 8.5, 1, now); rings(x, 228, k, GOLD, 2, 15, now); lamp(352, 150, now, 0.2 + 0.8 * k, 1.4); box(330, 157, 46, 5, '#6a4e34', WOOD, 1, 1); jar(366, 224, 34);
    },
    years({ now, s }) {
      const u = ramp(s, 0.2, 6.6); day(0.4 + 0.15 * Math.cos(u * TAU * 5)); land(196, 0.6); knoll(200, 112, 210, 120); house(200, 122, 0.78, now, { stair: 1 }); haze(200, 104, 80, 56, 0.9); olive(286, 142, 0.35 + 0.65 * u, now); for (let n = 0; n < 20; n++) { const x = 118 + n * 7.4 + Math.floor(n / 5) * 7, on = u * 20 > n + 0.4; seg(x, 40, x + 1.4, 56, on ? GOLD : PALE, on ? 1 : 0.25, on ? 2 : 1.4); }
      for (let n = 0; n < 15; n++) { const x = 20 + n * 26 + RND[n] * 6, y = 244 + (n % 3) * 9; folk(x, y, 5, 0.85, now); const q = (now * 0.16 + RND[n + 20]) % 1; g.beginPath(); for (let m = 0; m <= 1; m += 0.1) g.lineTo(lerp(x, 200, (q + m * 0.12) * 0.7) + Math.sin(m * 7 + now + n) * 2.4, lerp(y - 8, 140, q + m * 0.12)); ink(LAMP, 0.7 * Math.sin(Math.PI * q), 1.4); } // 叹息，一缕缕往山上飘
    },
    turn({ now, s }) {
      const t = ramp(s, 2.6, 5.4); day(0.35); land(170); above(200, 0.35 + 0.65 * t, now); samuel(200, 200, now, 10); say(200, 200, Math.PI * 0.5, now, SAMUEL, 1 - t * 0.6, 40, 16, 1.1); const I = [[44, 214, 0], [110, 204, 1], [292, 204, 2], [356, 214, 0]]; I.forEach(([x, y, q]) => idol(x, y, 0.95, q)); for (let n = 0; n < 14; n++) { const [ix, iy] = I[n % 4], x = 26 + n * 26.6, y = 246 + (n % 3) * 9; g.beginPath(); g.moveTo(x, y - 6); g.quadraticCurveTo((x + ix) / 2, y - 22, ix, iy - 14); ink(LAMP, 0.6 * (1 - t), 1.3); for (let m = 1; m < 12; m++) if (m / 12 < t) { ell(lerp(x, 200 + (x - 200) * 0.45, m / 12), lerp(y - 10, 20, m / 12), 1.4, 1.4); fill(`rgba(${GOLD},${0.9 - m * 0.04})`); } folk(x, y, 6, 1, now); }
    },
    rid({ now, s }) {
      day(0.4); land(160); above(200, 0.8 * ramp(s, 3.4, 5.4), now); ell(200, 246, 92, 20); fill('#0c1122'); ink(STONE, 1, 1.6); // 一个坑，神像一尊尊扔进去、碎了
      [[-20, 206, 0], [60, 190, 1], [330, 190, 2], [420, 210, 0], [140, 170, 1], [270, 170, 0]].forEach(([x, y, q], n) => { const t = ramp(s, 0.2 + n * 0.5, 1.6 + n * 0.5), X = lerp(x, 142 + n * 23, t), Y = lerp(y, 252 + (n % 2) * 5, t) - Math.sin(Math.PI * t) * 46; if (t < 0.97) idol(X, Y, 0.95, q, t * (n % 2 ? 1.6 : -1.6)); else { const c = [CLAY, STONE, WOOD][q], f = ['#7a4c3e', '#59607c', '#6a4a2e'][q]; for (const [a, b, r] of [[-9, 0, 6], [2, -4, 7], [10, 2, 5]]) { path([[X + a - r, Y + b], [X + a - r * 0.4, Y + b - r], [X + a + r, Y + b - r * 0.5], [X + a + r * 0.6, Y + b + r * 0.5]]); g.closePath(); fill(f); ink(c, 1, 1.2); } } }); for (const [x, y] of [[62, 238], [82, 256], [338, 238], [320, 258], [120, 216], [284, 216], [36, 254], [364, 254]]) folk(x, y, 6, 1, now); samuel(200, 200, now, 9);
    },
    gather({ now, s }) {
      day(0.45); land(170, 1); const t = ramp(s, 0.3, 6); knoll(200, 150, 240, 100); town(200, 168, 0.36, now, { seed: 2, lit: 0.8 }); // 四面八方的人往山头上走
      for (let r = 0; r < 7; r++) { const a = [[-60, 262], [40, 290], [140, 300], [260, 300], [360, 290], [460, 262], [500, 200]][r], b = [150 + r * 17, 208 + (r % 2) * 6], P = curve(a, [lerp(a[0], b[0], 0.4), a[1] - 10], [lerp(a[0], b[0], 0.7), b[1] + 24], b); for (let n = 0; n < 5; n++) { const q = cl(t * 1.25 - n * 0.075), [x, y] = P(q); folk(x + (RND[r * 5 + n] - 0.5) * 26 * q, y + (RND[r * 5 + n + 40] - 0.5) * 16, lerp(6, 5, q), 1, now); if (q < 0.95) for (const d of [0.03, 0.06]) { const [c, e] = P(Math.max(0, q - d)); ell(c, e + 7, 2, 1.2); fill(`rgba(${LAMP},0.6)`); } } } samuel(200, 186, now, 9);
    },
    pour({ now, s }) {
      const t = ramp(s, 0.8, 2.6), w = ramp(s, 1.8, 5.4); day(0.35); land(164); above(200, 0.8 * w, now); samuel(200, 180, now, 9); ell(200, 262, 190 * w, 13 * w); fill('rgba(74,114,180,0.95)'); ink(LAMP, 0.9 * w, 1.4); for (let n = 1; n < 4; n++) { ell(200, 262, (190 - n * 34) * w, (13 - n * 2.6) * w); ink(LAMP, 0.45 * w, 0.9); }
      [[70, 206], [146, 214], [254, 214], [330, 206]].forEach(([x, y], n) => { const e = n < 2 ? 1 : -1; folk(x - e * 26, y + 6, 7, 1, now); at(x, y, e * lerp(0, 1.9, t), () => jar(0, 18, 44, 1)); if (w > 0.02) { const x0 = x + e * 24, y0 = y + 10; shape([[x0 - 3, y0], [x0 + e * 5, y0 + 20, x0 + e * 3, 262], [x0 + 8 + e * 3, 262], [x0 + 6 + e * 7, y0 + 20, x0 + 4, y0]]); g.closePath(); fill('rgba(130,176,236,0.95)'); for (let m = 0; m < 5; m++) { const q = (now * 1.2 + m / 5) % 1; seg(x0 + 2 + e * q * 4, lerp(y0, 250, q), x0 + 2 + e * q * 4, lerp(y0 + 6, 260, q), LAMP, 0.95, 1.4); } } });
    },
    fast({ now, s }) {
      const t = ramp(s, 0.4, 3); day(0.3); land(156); seat(200, 206, 0.9); samuel(200, 168, now, 9.5); for (let n = 0; n < 15; n++) { const a = Math.PI * (0.02 + (n / 14) * 0.96), x = 200 + Math.cos(a) * (n % 2 ? 176 : 120), y = 206 + Math.sin(a) * (n % 2 ? 58 : 16); folk(x, y - 8 * (1 - t), 6.4, 1 - 0.3 * t, now); } mat(200, 252, 92); for (const [x, y] of [[140, 240], [200, 246], [260, 240]]) at(x, y - 4, Math.PI * ramp(s, 0.8, 2.4), () => bowl(0, 4, 1.5, 0)); jar(306, 250, 30); for (let n = 0; n < 6; n++) say(60 + n * 56, 232, -Math.PI / 2, now + n * 0.4, LAMP, ramp(s, 3, 4.4) * 0.8, 24, 10, 0.5); // 碗都倒扣着：没有人吃饭
    },
    march({ now, s }) {
      const t = ramp(s, 0, 5.4); day(0.35); land(180, 0.7); knoll(312, 126, 190, 120); town(318, 144, 0.3, now, { seed: 2 }); samuel(314, 158, now, 7); for (let n = 0; n < 15; n++) folk(250 + (n % 5) * 28 + RND[n] * 24 + Math.sin(now * 9 + n) * 1.2 * t, 170 + Math.floor(n / 5) * 11 + RND[n + 20] * 9, 4.4, 1, now); for (let r = 0; r < 5; r++) for (let n = 0; n < 7; n++) { const x = lerp(-240, 0, t) + r * 32 + n * 5 + RND[r * 7 + n] * 5, y = 200 + n * 9.5; spear(x + 5, y + 5, 30); foe(x, y, 4.7, 1, now); } for (let n = 0; n < 5; n++) lord(lerp(-70, 172, t) + (n % 2) * 26, 200 + n * 15, 7, now);
    },
    plead({ now, s }) {
      const t = ramp(s, 0.4, 3.2); day(0.25); land(170); above(200, 0.45, now); samuel(200, 196, now, 11); for (let n = 0; n < 9; n++) { const u = (now * 0.14 + n / 9) % 1; ell(200 + Math.sin(u * 8 + n) * 3, lerp(180, 20, u), 2, 2); fill(`rgba(${SAMUEL},${0.95 * Math.sin(Math.PI * u)})`); } crowd(22, 200, 226, lerp(210, 150, t), lerp(50, 38, t), (x, y, n) => { if (y < 206 && Math.abs(x - 200) < 60) return; folk(x + Math.sin(now * 8 + n) * 1.2, y, 6, 1, now); if (n % 3 === 0) say(x, y, Math.atan2(196 - y, 200 - x), now + n, LAMP, 0.9, 30, 11, 0.45); }); for (let n = 0; n < 12; n++) foe(n < 6 ? -10 + n * 9 : 356 + (n - 6) * 10, 178 + (n % 2) * 5, 3.4, 0.9, now);
    },
    lamb({ now, s }) {
      const t = ramp(s, 0.4, 3), f = ramp(s, 4, 6), x = lerp(76, 190, t); day(0.35); land(170); stoneAltar(276, 250, 1.35, now, { fire: f, smoke: f }); sheep(40, 244, 0.95, 0, 0.2); fade(1 - ramp(s, 3.4, 4.4), () => sheep(x, 252, 0.52, now * 6 * (t < 0.99), 0)); samuel(lerp(100, 214, t), 220, now, 9.5); prints((q) => [lerp(70, x - 8, q), 262], 1, SAMUEL, 1, 0.12); for (const [a, b] of [[350, 238], [372, 252], [366, 226], [390, 236]]) folk(a, b, 5.6, 1, now); haze(276, 170, 90, 90, 0.7 * f, '255,190,120');
    },
    answer({ now, s }) {
      const u = ramp(s, 0.2, 2.8), d = ramp(s, 2.8, 5.4); day(0.25); land(176); stoneAltar(96, 246, 1.05, now, { fire: 1, smoke: 0.9 }); above(214, 0.2 + 0.9 * d, now); for (let n = 0; n < 16; n++) { const q = (now * 0.1 + n / 16) % 1; if (q > u) continue; ell(214 + Math.sin(q * 9 + n) * 5, lerp(208, 26, q), 2.2, 2.2); fill(`rgba(${SAMUEL},${0.95 * Math.sin(Math.PI * q)})`); } for (let n = 0; n < 26; n++) { const q = (now * 0.13 + RND[n]) % 1; if (q > d) continue; ell(214 + (RND[n + 30] - 0.5) * lerp(230, 70, q), lerp(-20, 212, q), 1.7, 3.4); fill(`rgba(${GOLD},${Math.sin(Math.PI * q)})`); } haze(214, 220, 130, 60, d); samuel(214, 226, now, lerp(9, 11.5, d)); rings(214, 226, d, GOLD, 3, 18, now); for (const x of [286, 312, 338, 364, 390]) folk(x, 238 + (x % 3) * 7, 6, 1, now);
    },
    thunder({ now, s }) {
      const t = ramp(s, 1.2, 4.4), b = ramp(s, 0.4, 1.4); sky(0.35); land(180, 0.7); knoll(326, 134, 170, 112); stoneAltar(350, 158, 0.5, now, { smoke: 1 }); samuel(324, 150, now, 6.5); for (let n = 0; n < 8; n++) folk(282 + n * 13, 168 + (n % 2) * 10, 4.2, 1, now); haze(110, -10, 260, 130, 1.3 * b); // 雷声：一层层又粗又急的声浪从天上砸下来
      for (let n = 0; n < 7; n++) { const u = (now * 0.42 + n / 7) % 1, r = 40 + u * 210; g.beginPath(); for (let m = -40; m <= 40; m++) { const a = Math.PI / 2 + (m / 40) * 0.95, q = r + Math.sin(m * 0.7 + n * 2 + now * 9) * (2 + u * 4); g[(m + n * 5 + 80) % 16 < 9 ? 'lineTo' : 'moveTo'](104 + Math.cos(a) * q * 1.1, -34 + Math.sin(a) * q); } ink(GOLD, b * 0.95 * Math.sin(Math.PI * Math.min(1, u * 1.05)), lerp(2, 4.6, 1 - Math.abs(u - 0.5) * 2)); }
      for (let n = 0; n < 30; n++) { const x0 = 10 + (n % 6) * 34 + RND[n] * 8, y0 = 206 + Math.floor(n / 6) * 13, a = RND[n + 60] * TAU, x = x0 + Math.cos(a) * 58 * t - 26 * t + Math.sin(now * 11 + n) * 2 * t, y = cl(y0 + Math.sin(a) * 24 * t, 200, 268); if (n % 2) spear(x + 5, y + 5, 26, t * (a > 3 ? 1.5 : -1.5) * (0.6 + RND[n + 90] * 0.4)); foe(x, y, 4.8, 1, now); } for (let n = 0; n < 3; n++) lord(40 + n * 60 - 30 * t, 226 + n * 12, 7, now);
    },
    chase({ now, s }) {
      const t = ramp(s, 0, 6.2), T = lerp(0.18, 0.62, t); day(0.45); land(120, 1.2); knoll(384, 92, 170, 90); town(384, 112, 0.28, now, { seed: 2 }); const P = curve([360, 130], [280, 200], [160, 190], [-40, 262]); road((q) => P(1 - q), 48, 20); olive(80, 170, 0.6, now); olive(230, 252, 0.8, now); for (let n = 0; n < 15; n++) { const f = [2, 6, 9].indexOf(n), d = f >= 0 ? ramp(s, 1.6 + f * 1.2, 2.4 + f * 1.2) : 0, q = Math.min(1, (d ? lerp(0.18, 0.62, 0.35 + f * 0.2) : T) + n * 0.028), [x, y] = P(q), yy = y + (RND[n] - 0.5) * 24 * q; if (d > 0) out(x, yy, 5, d); if (d < 1) foe(x, yy, lerp(3.6, 6.4, q), 1 - d, now); if (n % 4 === 0) spear(x + 14, y + 12, 22, 1.4); } for (let n = 0; n < 17; n++) { const q = Math.max(0, lerp(0.02, 0.56, t) - n * 0.026), [x, y] = P(q), yy = (RND[n + 40] - 0.5) * 22 * q; spear(x - 4, y + yy + 4, 22 * (0.6 + q * 0.6), -0.5, '190,206,240'); folk(x, y + yy, lerp(3.6, 6.2, q), 1, now); }
    },
    stone({ now, s }) {
      const t = ramp(s, 0.6, 3.6), k = ramp(s, 3.8, 5.6), r = lerp(1.35, 0, t); day(0.5); land(170); town(24, 188, 0.34, now, { seed: 2 }); shape([[338, 186], [342, 160, 352, 150], [356, 136, 366, 142], [370, 156, 376, 150], [380, 126, 392, 132], [402, 150, 410, 186]]); g.closePath(); fill('#2a3350'); ink(STONE, 0.9, 1.3); // 「善」的意思是牙齿：一块尖尖的岩石
      at(200, 254, r, () => { path([[-36, 4], [-29, -30], [-22, -52], [-20, -78], [-9, -106], [3, -96], [8, -74], [20, -60], [24, -28], [35, 4]]); g.closePath(); fill('#59607c'); ink(STONE, 1, 2); for (const P of [[[-9, -106], [-3, -66], [-12, -28], [-6, 4]], [[8, -74], [6, -44], [15, -16]]]) { path(P); ink(STONE, 0.6, 1.1); } }); if (t < 0.99) for (const y of [0, 9]) seg(200 + Math.sin(r) * 98, 254 - Math.cos(r) * 98, 96 - y, 232 + y, '240,216,170', 1, 1.6); for (const [x, y] of [[96, 232], [84, 242], [70, 252]]) folk(x, y, 6, 1, now); for (const [x, y, w] of [[156, 262, 11], [176, 265, 9], [199, 263, 12], [222, 265, 9], [243, 261, 12]]) { path([[x - w, y + 3], [x - w * 0.7, y - 6], [x + w * 0.2, y - 9], [x + w, y - 2], [x + w * 0.8, y + 4]]); g.closePath(); fill('#3c4664'); ink(STONE, 0.9 * t, 1.1); } haze(200, 180, 110, 110, 0.9 * k); above(200, 0.6 * k, now); samuel(278, 236, now, 10); say(278, 236, Math.PI, now, SAMUEL, k, 34, 15); for (const [x, y] of [[326, 244], [346, 256], [310, 260]]) folk(x, y, 6, 1, now);
    },
    border({ now, s }) {
      const t = ramp(s, 0.4, 2.6), b = ramp(s, 2.6, 5.4); day(0.4); land(150, 1); town(-4, 180, 0.42, now, { seed: 6, lit: 0.4 }); village(346, 176, 0.42, 0.9, now, 1); haze(330, 200, 190, 110, 0.5); for (let n = 0; n < 7; n++) { const x = 196 + Math.sin(n * 1.7) * 6, y = 166 + n * 17, r = 5 + n * 1.5; for (const [a, c, q, f] of [[0.7, 3, 1, '#46506c'], [-0.6, 3, 0.9, '#39425f'], [0, -0.4 * r, 0.9, '#59607c']]) { ell(x + r * a, y + c, r * q, r * 0.6); fill(f); ink(STONE, 1, 1.2); } } for (let n = 0; n < 12; n++) { const m = Math.floor(n / 4), y = 194 + (n % 4) * 18 + RND[n + 70] * 10, x = lerp(lerp(-60 - m * 30, 160 - m * 32 - RND[n + 90] * 18, t), 96 - m * 34 - RND[n + 90] * 24, b); foe(x, y, 5.4, 1, now); if (b > 0.1) for (const d of [12, 21, 30]) { ell(x + d, y + 6, 2, 1.2); fill(`rgba(${FOE},0.7)`); } } for (let n = 0; n < 9; n++) folk(250 + (n % 3) * 42 + RND[n] * 32, 208 + Math.floor(n / 3) * 20 + RND[n + 30] * 13, 5.6, 1, now); sheep(300, 262, 0.5, 0, 0.5 + 0.5 * Math.sin(now * 0.6)); sheep(360, 250, 0.5, 0, 0.8);
    },
    towns({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 5.8); day(0.35 + 0.15 * k); land(150, 1); [[92, 6], [308, 3]].forEach(([x, sd]) => { town(x, 204, 0.5, now, { seed: sd, lit: lerp(0.3, 0.9, k), gate: 0.4 + 0.6 * k }); haze(x, 160, 120, 70, 0.7 * k, LAMP); }); for (let n = 0; n < 12; n++) { const x = n < 6 ? 92 : 308, m = n % 6, a = cl(t * 1.5 - m * 0.1), b = cl(k * 1.5 - m * 0.1); foe(lerp(x, -30 - m * 14, a), lerp(200, 236 + (m % 2) * 9, a), 5, 1 - ramp(a, 0.8, 1), now); folk(lerp(440 + m * 14, x + (m - 2.5) * 13, b), lerp(262, 222 + (m % 2) * 9, b), 5.4, cl(k * 4), now); }
    },
    peace({ now, s }) {
      const t = ramp(s, 0.4, 3); day(0.6); land(160, 1); for (const [x, y, k] of [[36, 190, 0.8], [368, 188, 0.8]]) olive(x, y, k, now); mat(200, 256, 96); for (const x of [160, 200, 240]) bowl(x, 246, 0.85, 1); jar(278, 250, 30); for (let n = 0; n < 5; n++) { const y = 206 + n * 13, w = Math.abs(n - 2) * 8; folk(lerp(-30, 86 + w, t), y, 6.8, 1, now); one(lerp(430, 314 - w, t), y, AMORITE, 6.8, 1, now); } say(96, 226, 0, now, LAMP, t, 30, 12); say(304, 226, Math.PI, now + 1.6, AMORITE, t, 30, 12); for (const [x, e] of [[52, 1.45], [344, -1.45]]) for (const d of [0, 7]) spear(x - e * 14, 268 - d, 44, e); [[132, 192, 0.5], [184, 184, 0.45], [236, 190, 0.5], [280, 184, 0.44]].forEach(([x, y, k], n) => sheep(x + Math.sin(now * 0.2 + n) * 4, y, k, 0, 0.5 + 0.5 * Math.sin(now * 0.7 + n)));
    },
    round({ now, s }) {
      day(0.4); land(76, 0.8); g.fillStyle = '#1b2745'; g.fillRect(L, 110, R - L, 500); const P = (q) => { const a = Math.PI / 2 + q * TAU; return [200 + Math.cos(a) * 138 * (1 + 0.05 * Math.sin(a * 3)), 178 + Math.sin(a) * 62]; }; { const A = []; for (let q = 0; q <= 1.001; q += 0.02) A.push(P(q)); path(A); ink('78,72,88', 1, 13); path(A); ink(GOLD, 0.35, 1); } const u = ramp(s, 0.2, 7.4); for (let q = 0; q < u; q += 0.022) { const [x, y] = P(q); ell(x, y + 1, 2.7, 1.6); fill(`rgba(${SAMUEL},0.95)`); }
      [[0.27, 0], [0.5, 1], [0.73, 2]].forEach(([q, n]) => { const [x, y] = P(q), X = x + [-34, 0, 34][n], Y = y + [4, -10, 4][n], on = ramp(u, q - 0.06, q + 0.04); village(X, Y, 0.27, 0.25 + 0.7 * on, now, n * 3); for (let m = 0; m < 5; m++) { const a = Math.PI * (0.1 + m * 0.2); folk(x + Math.cos(a) * 21, y + 6 + Math.sin(a) * 9, 4.4, 0.35 + 0.65 * on, now); } }); house(200, 256, 0.5, now, { stair: 1 }); haze(200, 240, 60, 40, 0.6); const [x, y] = P(u); samuel(x, y - 5, now, 7.5);
    },
    altar({ now, s }) {
      const t = ramp(s, 0.2, 4.2), k = ramp(s, 4.6, 6.4); day(0.45); land(166); house(92, 218, 1.25, now, { stair: -1 }); olive(20, 214, 0.9, now); const x = 280, y = 252; for (let r = 0; r < 4; r++) { const N = 6 - (r > 2), w = 108 - r * 6; for (let n = 0; n < N; n++) { const q = cl(t * 24 - (r * 6 + n)), v = RND[r * 9 + n]; if (q <= 0) continue; fade(q, () => { g.beginPath(); g.roundRect(x - w / 2 + (n * w) / N, y - (r + 1) * 14 - (1 - q) * 40 + (v - 0.5) * 2, w / N - 1, 13.6, 5); fill(v > 0.5 ? '#46506c' : '#39425f'); ink(STONE, 1, 1.2); }); } } fire(x, y - 58, 1.4, now, k); smoke(x, y - 74, 170, now, k); above(x, 0.7 * k, now); samuel(lerp(196, 206, t), 232, now, 10); for (const [a, b] of [[354, 236], [374, 250], [340, 262], [164, 262], [140, 256]]) folk(a, b, 5.8, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
