// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《列王纪下》第 1 章故事版的画面：亚哈谢从窗格里掉下去，派人问巴力西卜；两队五十人被天火烧尽，第三队求饶。
// 光：以利亚 = 金，亚哈谢 = 粉紫加窄金额带，约兰 = 蓝紫加窄金额带，兵 = 蓝白，五十夫长 = 稍大的橙；天使 = 金白的光。
// 火只画落下来的火，人只画光熄成空圈。上帝不画样子。
//
// ── 第 1–8 章共用：wonders(K)，零件全部来自 1kings-17.js 的 prophets(K)，再加：──
//   W.lit(x, y, r, now, c, a)                       一个人（同 S.who）；颜色用下面 export 的
//   W.gone(x, y, r, c, a)                           熄了的光：空圈
//   W.fireChariot(x, y, k, now, { dir, a })         火的战车和两匹火的马，轮子着地处在 (x, y)，k=1 宽约 160
//   W.peak(now, { dusk })                           以利亚坐的那座山，整幕；W.UP(t) 上山的路，t 0 山脚 → 1 山顶
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AHAB, EARTH, ELISHA, IVORY, STONE, WOOD, prophets } from './1kings-17.js';

export { AHAB, EARTH, ELISHA, IVORY, STONE, WOOD };
export const AHAZIAH = '224,158,226', JORAM = '158,140,250', CAPTAIN = '255,176,116', SONS = '196,220,255'; // 亚哈谢、约兰、五十夫长、先知的门徒
export const GEHAZI = '236,178,120', SHUNEM = '250,196,206', NAAMAN = '96,206,196', ARAM = '236,96,72'; // 基哈西、书念的妇人、乃缦、亚兰人
const RND = (() => { const r = seeded(22001); return Array.from({ length: 900 }, () => r()); })();

export function wonders(K) {
  const { at, ell, fill, g, ink, path, ring, seg } = K;
  const S = prophets(K), { day, fade, haze, land, shape, who } = S;
  const gone = (x, y, r, c = LAMP, a = 1) => { ring(x, y, r, c, a, 1.8); ring(x, y, r + 2.4, c, 0.3 * a, 1); };
  /** 火苗贴着一条线往后飘 */
  const flames = (pts, now, len, a = 1, seed = 0) => pts.forEach(([x, y, w = 5], n) => { const f = len * (0.75 + 0.35 * Math.sin(now * 7 + n * 1.9 + seed)); for (const [k, c] of [[1, '236,110,44'], [0.66, '255,172,72'], [0.34, '255,236,170']]) { shape([[x - w * k, y], [x - w * k * 1.3 - f * 0.2 * k, y - f * 0.4 * k, x - f * 0.55 * k, y - f * k], [x + w * 0.2 * k, y - f * 0.5 * k, x + w * k, y]]); g.closePath(); fill(`rgba(${c},${0.9 * a})`); } });
  const fireHorse = (x, y, k, t, now, a = 1) => {
    flames([[-34, -36, 5], [-22, -40, 6], [-8, -42, 6], [6, -42, 6], [18, -50, 6], [26, -60, 5], [32, -64, 4]].map(([u, v, w]) => [x + u * k, y + v * k, w * k]), now, 25 * k, 0.85 * a, x);
    K.horse(x, y, k, t, a, ['#e8862e', '255,238,176', '255,214,120']);
  };
  const fireChariot = (x, y, k, now, { dir = 1, a = 1 } = {}) => at(x, y, 0, () => {
    g.scale(dir, 1); haze(50 * k, -30 * k, 150 * k, 80 * k, 1.1 * a, '255,160,70');
    for (const [e, v] of [[84, -8], [72, 0]]) fireHorse(e * k, v * k, 0.9 * k, now * 8 + e, now, a);
    fade(a, () => { flames([[-24, -36, 7], [-12, -40, 7], [0, -44, 7], [11, -42, 6]].map(([u, v, w]) => [u * k, v * k, w * k]), now, 30 * k, 1, 9); g.save(); g.scale(k, k); seg(4, -16, 60, -30, '255,220,130', 1, 3.4); shape([[-28, -12], [-29, -32, -22, -38], [-14, -40, -8, -36], [4, -48, 14, -44], [19, -30, 17, -12]]); g.closePath(); fill('#d8701f'); ink('255,240,180', 1, 2.2); for (const [u, v] of [[-18, -26], [-4, -26], [8, -30]]) { shape([[u - 3, v + 8], [u - 4, v, u, v - 7], [u + 4, v, u + 3, v + 8]]); ink('255,240,180', 0.9, 1.2); } seg(-30, -12, 20, -12, '255,240,180', 1, 3); K.spokes(-6, -14, 14, now * 6, '255,232,150', 1); g.restore(); flames([[-22, -4, 4], [-14, 0, 4], [4, 0, 4]].map(([u, v, w]) => [u * k, v * k, w * k]), now, 13 * k, 0.8, 30); });
  });
  const UP = S.curve([-90, 262], [90, 262], [178, 186], [258, 104]);
  const peak = (now, { dusk = 0.45 } = {}) => {
    day(dusk); land(196);
    const P = () => { g.beginPath(); g.moveTo(-420, 300); g.bezierCurveTo(-20, 290, 150, 236, 226, 118); g.quadraticCurveTo(244, 96, 268, 95); g.lineTo(326, 97); g.quadraticCurveTo(350, 100, 366, 128); g.bezierCurveTo(430, 230, 540, 290, 660, 330); };
    P(); g.closePath(); fill('#2c2c48'); P(); ink(EARTH, 0.95, 1.7); g.save(); P(); g.closePath(); g.clip();
    for (let n = 0; n < 15; n++) { const u = n / 14; shape([[238 + u * 116, 100], [200 + u * 200, 200, -220 + u * 780, 330]]); ink(EARTH, 0.14, 0.9); }
    for (let n = 0; n < 34; n++) { const x = -60 + RND[n] * 560, y = 130 + RND[n + 40] * 160, w = 5 + RND[n + 80] * 9; path([[x - w, y + 3], [x - w * 0.7, y - w * 0.3], [x - w * 0.1, y - w * 0.55], [x + w * 0.5, y - w * 0.2], [x + w * 1.2, y + 1]]); ink(EARTH, 0.42, 1); } g.restore();
  };
  return { ...S, UP, fireChariot, flames, gone, lit: who, peak };
}

export const BEATS = [
  { at: '东边的摩押背叛了', set: 'moab', dur: 7.5, p: {} },
  { at: '从房间的窗格里掉了下去', set: 'lattice', dur: 6.5, p: {} },
  { at: '求问那里的神巴力西卜', set: 'send', dur: 7.5, p: {} },
  { at: '起来，上去迎着', set: 'angel', dur: 7, p: {} },
  { at: '以利亚要问他们', set: 'stop', dur: 8, p: {} },
  { at: '你们怎么回来了', set: 'back', dur: 7, p: {} },
  { at: '是个多毛的人', set: 'hairy', dur: 6.5, p: {} },
  { at: '那是提斯比人以利亚', set: 'known', dur: 6, p: {} },
  { at: '以利亚正坐在山顶上', set: 'climb', dur: 7.5, p: {} },
  { at: '王说，你下来', set: 'order', dur: 6.5, p: {} },
  { at: '火就降下来', set: 'fire1', dur: 7.5, p: {} },
  { at: '快下来', set: 'second', dur: 7, p: {} },
  { at: '上帝的火又从天上降下来', set: 'fire2', dur: 7.5, p: {} },
  { at: '这一个上到以利亚面前', set: 'kneel', dur: 7, p: {} },
  { at: '在你眼里是宝贵的', set: 'plead', dur: 7, p: {} },
  { at: '你和他一起下去', set: 'down', dur: 8, p: {} },
  { at: '以利亚站在王面前', set: 'face', dur: 7, p: {} },
  { at: '亚哈谢就死了', set: 'died', dur: 7, p: {} },
  { at: '接替他作了以色列王', set: 'joram', dur: 7, p: {} },
  { at: '以色列诸王年代记', set: 'book', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, path, seg, sky } = K;
  const W = wonders(K), { UP, above, angel, box, couch, crown, curve, day, eli, fade, fire, flames, folks, gone, haze, ivoryHall, king, land, lit, mantle, one, peak, prints, pts, samaria, say, seat, shape, sheep, spear, village, vision, wild } = W;
  const hall = (now, l = 1) => ivoryHall(now, { lit: l });
  const bed = (now, a = 1, c = AHAZIAH) => { couch(286, 246, 1.35); if (a > 0.02) king(282, 178, 11, now, c, a); };
  /** 一队五十人，沿着上山的路散开；q 队伍中间走到哪（0–1） */
  const FIFTY = Array.from({ length: 50 }, (_, n) => [RND[n + 200], (RND[n + 260] - 0.5) * 2]);
  const spot = (n, q, len = 0.34) => { const [u, v] = FIFTY[n], t = q - u * len, [x, y] = UP(t), w = lerp(38, 17, cl(t)); return [x + v * w * 0.75, y + v * w * 0.55 + 14]; };
  const troop = (q, now, { a = 1, len = 0.34, spears = 8 } = {}) => { for (let n = 0; n < 50; n++) { const [x, y] = spot(n, q, len); if (n < spears) fade(a, () => spear(x + 5, y + 6, 30, 1)); one(x, y, LAMP, 4.4, a, now); } };
  const rings = (q, a, len = 0.34) => { for (let n = 0; n < 50; n++) { const [x, y] = spot(n, q, len); gone(x, y, 4, '190,196,220', a * 0.9); } };
  /** 从天上落下来的火：一股股往下掉的火，落在 (x, y) 一带 */
  const heavenFire = (x, y, w, now, a) => { if (a < 0.02) return; haze(x, y - 20, w * 2.2, 100, 1.3 * a, '255,150,60'); for (let n = 0; n < 15; n++) { const u = x + (n / 14 - 0.5) * w * 1.7, v = y - (n / 14 - 0.5) * w * 0.9, q = (((now * 0.9 + RND[n + 330]) % 1) + 1) % 1, h = 110 + RND[n + 350] * 80, yy = lerp(-120, v, q); for (const [m, c] of [[1, '232,104,40'], [0.6, '255,170,70'], [0.28, '255,238,176']]) { shape([[u, yy], [u - 7 * m, yy - 10 * m, u - 3 * m, yy - h * 0.5], [u - 1, yy - h * 0.8, u + 2, yy - h * m - 10], [u + 3, yy - h * 0.6, u + 4 * m, yy - h * 0.4], [u + 7 * m, yy - 8 * m, u, yy]]); g.closePath(); fill(`rgba(${c},${a * cl((1 - q) * 6)})`); } } flames(Array.from({ length: 17 }, (_, n) => [x + (n / 16 - 0.5) * w * 1.9, y - (n / 16 - 0.5) * w * 1.05 + (n % 3) * 9, 8]), now, 38, a); };
  const scorch = (q, a) => { for (let n = 0; n < 16; n++) { const [x, y] = spot(n * 3, q); ell(x, y + 3, 13, 4.5); fill(`rgba(10,8,16,${0.5 * a})`); } };
  return {
    moab({ now, s }) {
      day(0.5); land(140); g.fillStyle = '#1d4a74'; shape([[186, 140], [176, 158, 184, 176], [176, 196, 152, 214], [186, 224, 226, 216], [250, 206, 238, 184], [216, 172, 222, 156], [220, 146, 210, 140]]); g.closePath(); fill('#1d4a74'); ink(LAMP, 0.8, 1.1); for (let n = 0; n < 7; n++) { const v = 150 + n * 9.5, w = 8 + n * 2.2, u = 203 + n; shape([[u - w, v], [u, v - 2, u + w, v]]); ink(LAMP, 0.45, 0.9); }
      W.rock([[250, 236], [262, 190], [284, 152], [310, 138], [420, 128], [600, 124], [R, 126], [R, 236]], { c: '#4a3440', n: 22 }); village(354, 140, 0.44, 0.8, now, 0.3); samaria(66, 196, 0.4, now, { lit: 0.5 });
      const P = curve([330, 232], [280, 262], [180, 262], [80, 224]), t = ramp(s, 0, 3), k = ramp(s, 3.2, 7); W.road(P, 20, 14, 0.8); for (let n = 0; n < 6; n++) { const q = lerp(lerp(-0.1, 0.62, t), 0.02, k) + n * 0.052, [x, y] = P(cl(q)); if (n < 5) at(x, y + 6 + (n % 2) * 5, 0, () => { g.scale(k > 0.02 ? 1 : -1, 1); sheep(0, 0, 0.62, now * 6 + n, 0); }); else lit(x - 6, y - 12, 7, now, '216,120,96'); } // 送贡物的羊走到半路，掉头回摩押去了
    },
    lattice({ now, s }) {
      day(0.3); land(196); box(40, -140, 330, 366, '#3f4866', IVORY, 0.9, 1.6); W.ashlar(40, 370, 226, 20, 18); box(30, 128, 350, 9, '#7a5a3a', WOOD, 1, 1.2); g.fillStyle = '#2b2c44'; g.fillRect(L, 226, R - L, 400); seg(L, 226, R, 226, EARTH, 0.9, 1.4);
      box(150, 28, 100, 92, '#1a1526', WOOD, 1, 5); haze(200, 74, 46, 40, 0.7); const t = ramp(s, 0.9, 1.3), f = cl((s - 1) / 1.7), y = lerp(80, 222, f * f), x = lerp(200, 236, f);
      const path2 = () => { g.moveTo(170, 60); for (const [a, b] of [[186, 42], [206, 50], [228, 40], [236, 70], [226, 84], [238, 118], [168, 118], [178, 92]]) g.lineTo(a, b); g.closePath(); }; // 撞破的洞
      for (let n = 0; n <= 8; n++) for (const e of [1, -1]) { const a = 152 + n * 13; g.save(); g.beginPath(); g.rect(152, 30, 96, 88); if (t > 0.5) { path2(); } g.clip('evenodd'); if (e > 0) seg(a, 28, a, 120, '232,184,124', 1, 3.6); else seg(150, 34 + n * 13, 250, 34 + n * 13, '196,144,92', 1, 2.8); g.restore(); }
      for (let n = 0; n < 8; n++) { const q = cl((s - 1 - n * 0.06) / 1.5), u = lerp(180 + n * 7, 140 + n * 24, q), v = lerp(56 + (n % 3) * 18, 234 + (n % 3) * 10, q * q); if (t > 0.4) at(u, v, n + q * 5, () => seg(-10, 0, 10, 0, '232,184,124', 1, 3.2)); } const d = ramp(s, 2.8, 5); if (s < 1) king(200, 78, 11, now, AHAZIAH); else king(x, y + 12, 11, now, AHAZIAH, 1 - 0.45 * d); if (f >= 1) { ell(236, 247, 26 * d, 5 * d); fill('rgba(8,8,20,0.5)'); }
    },
    send({ now, s }) {
      hall(now, 0.7); bed(now, 0.6); const t = ramp(s, 0.6, 6.6); for (let n = 0; n < 3; n++) { const q = ramp(s, 0.6 + n * 0.5, 5.2 + n * 0.5); lit(lerp(214 - n * 22, 96 - n * 44, q), 236 + (n % 2) * 14, 7.5, now); } vision(176, 116, 62, 58, ramp(s, 1.6, 3.4), () => { haze(176, 120, 60, 50, 0.7, '226,104,80'); at(168, 160, 0, () => { g.scale(1.45, 1.45); path([[-17, 0], [-15, -16], [-10, -27], [-8, -50], [3, -43], [9, -31], [14, -24], [19, 0]]); g.closePath(); fill('#5b6482'); ink(STONE, 1, 1.5); path([[-8, -50], [-2, -24], [-6, 0]]); ink(STONE, 0.4, 0.9); path([[9, -31], [4, -17], [8, 0]]); ink(STONE, 0.3, 0.9); }); W.hearth(206, 156, 0.42, now); }); fade(t, () => 0);
    },
    angel({ now, s }) {
      day(0.25); wild(156); samaria(348, 190, 0.34, now, { lit: 0.6 }); const t = ramp(s, 0, 2.4), k = ramp(s, 3, 6.6), P = curve([110, 248], [170, 262], [230, 250], [296, 216]); fade(t, () => { above(120, 0.8, now, -30); angel(120, lerp(40, 128, t), now, 1, 1.2); }); prints(P, k, GOLD, 1.2, 0.07); const [x, y] = P(k); eli(x, y - 9 - 6 * t, 12, now);
    },
    stop({ now, s }) {
      day(0.4); wild(150); const P = curve([-120, 258], [100, 236], [250, 262], [560, 232]); W.road(P, 34, 28, 0.75); samaria(-10, 190, 0.4, now, { lit: 0.5 }); const t = ramp(s, 0, 2.4); eli(lerp(420, 268, t), 234, 13, now); for (let n = 0; n < 3; n++) lit(lerp(-20, 150, t) - n * 26, 238 + (n % 2) * 13, 7.5, now); say(258, 232, Math.PI, now, '255,214,120', ramp(s, 2.2, 3.2), 70, 18, 0.4);
      vision(200, 106, 108, 56, ramp(s, 3.2, 4.6), () => { couch(200, 142, 1.05); const k = ramp(s, 4.8, 7); if (k < 0.98) king(198, 86, 9, now, AHAZIAH, 1 - k); if (k > 0.3) { gone(198, 86, 8, AHAZIAH, (k - 0.3) * 1.4); fade(k, () => W.circlet(170, 103, 0.9)); } });
    },
    back({ now, s }) {
      hall(now, 0.7); bed(now, 0.65); for (let n = 0; n < 3; n++) { const q = ramp(s, n * 0.35, 2.6 + n * 0.35); lit(lerp(-60 - n * 30, 186 - n * 34, q), 232 + (n % 2) * 16, 7.5, now); } say(190, 226, 0, now, LAMP, ramp(s, 2.8, 3.8), 56, 16, 0.4); vision(160, 112, 74, 50, ramp(s, 3.4, 4.8), () => { W.road(curve([80, 142], [130, 126], [190, 142], [244, 126]), 12, 12, 0.9); eli(188, 122, 9, now); for (let n = 0; n < 3; n++) lit(136 - n * 13, 130 + (n % 2) * 5, 4.4, now); });
    },
    hairy({ now, s }) {
      hall(now, 0.7); bed(now, 0.7); for (let n = 0; n < 3; n++) lit(186 - n * 34, 232 + (n % 2) * 16, 7.5, now); const t = ramp(s, 0.4, 2), k = ramp(s, 2.8, 4.6); vision(170, 104, 122, 72, t, () => { mantle(170, 84, 1.45); if (k > 0.01) fade(k, () => { const y = 142; shape([[82, y], [130, y + 11, 176, y + 6], [222, y + 1, 254, y + 8]]); ink('255,214,160', 1, 11); shape([[82, y], [130, y + 11, 176, y + 6], [222, y + 1, 254, y + 8]]); ink('112,70,42', 1, 8.4); for (let n = 0; n < 11; n++) { ell(94 + n * 14.6, y + 3 + Math.sin(n * 0.62) * 4, 1.4, 1.4); fill('#ffdca8'); } for (const e of [0, 6]) { shape([[84, y - 2 + e], [70, y - 6 + e * 1.6, 56, y + e * 2]]); ink('255,214,160', 1, 1.8); } }); });
    },
    known({ now, s }) {
      hall(now, 0.6); couch(286, 246, 1.35); const t = ramp(s, 0.4, 2.6); king(lerp(282, 266, t), 178, lerp(11, 9, t), now, AHAZIAH, 0.75); for (let n = 0; n < 3; n++) lit(lerp(186, 150, t) - n * 34, 232 + (n % 2) * 16, 7.5, now, LAMP, 0.7); say(258, 176, Math.PI, now, AHAZIAH, ramp(s, 0.4, 1.4) * (1 - ramp(s, 3, 4)), 50, 16, 0.4); vision(140, 100, 100, 70, ramp(s, 1.4, 2.8), () => { W.hill(140, 78, 88, 160, '#2c2c48'); const k = ramp(s, 2.4, 4.6); haze(140, 66, 90, 60, 1.2 * k); eli(140, 66, lerp(5, 13, k), now); });
    },
    climb({ now, s }) {
      peak(now, { dusk: 0.5 }); samaria(20, 214, 0.32, now, { lit: 0.6 }); const q = lerp(0.12, 0.66, ramp(s, 0, 7)); troop(q, now); const [x, y] = UP(q + 0.09); lit(x, y + 4, 8, now, CAPTAIN); eli(296, 80, 13, now);
    },
    order({ now, s }) {
      peak(now, { dusk: 0.5 }); eli(306, 80, 13, now); const t = ramp(s, 0, 1.8); troop(lerp(0.66, 0.74, t), now); const [x, y] = UP(lerp(0.75, 0.86, t)); lit(x, y + 2, 9, now, CAPTAIN); for (const o of [0, 1]) say(x + 6, y - 4, -0.4, now + o * 0.5, CAPTAIN, ramp(s, 1.6 + o * 0.5, 2.6 + o * 0.5), 34 + o * 26, 12 + o * 14, 0.5);
    },
    fire1({ now, s }) {
      peak(now, { dusk: 0.15 }); const h = ramp(s, 1, 1.9), e = 1 - 0.28 * ramp(s, 4.2, 6.8), d = ramp(s, 2.2, 4.4); W.above(296, 0.4 * h, now); scorch(0.74, d); if (d < 0.98) troop(0.74, now, { a: 1 - d, spears: d > 0.4 ? 0 : 8 }); const [x, y] = UP(0.86); if (d < 0.98) lit(x, y + 2, 7, now, CAPTAIN, 1 - d); heavenFire(196, 196, 74, now, h * e); if (d > 0.3) { rings(0.74, (d - 0.3) * 1.4); gone(x, y + 2, 7, CAPTAIN, (d - 0.3) * 1.4); } eli(300, 80, 13, now);
    },
    second({ now, s }) {
      peak(now, { dusk: 0.35 }); scorch(0.74, 1); rings(0.74, 0.8); { const [x, y] = UP(0.86); gone(x, y + 2, 7, CAPTAIN, 0.8); } const t = ramp(s, 0, 3.6), q = lerp(0.02, 0.42, t); troop(q, now, { spears: 14 }); const [x, y] = UP(q + 0.07); lit(x, y - 2, 8, now, CAPTAIN); for (const o of [0, 1]) say(x + 8, y - 8, -0.65, now + o * 0.4, CAPTAIN, ramp(s, 3.4 + o * 0.6, 4.4 + o * 0.6), 70 + o * 46, 16 + o * 20, 0.45); eli(300, 80, 13, now);
    },
    fire2({ now, s }) {
      peak(now, { dusk: 0.08 }); const h = ramp(s, 0.6, 1.4), e = 1 - 0.28 * ramp(s, 4.2, 6.8), d = ramp(s, 1.8, 4); scorch(0.74, 1); rings(0.74, 0.8); { const [x, y] = UP(0.86); gone(x, y + 2, 7, CAPTAIN, 0.8); } scorch(0.42, d); if (d < 0.98) troop(0.42, now, { a: 1 - d, spears: d > 0.4 ? 0 : 14 }); const [x, y] = UP(0.49); if (d < 0.98) lit(x, y - 2, 8, now, CAPTAIN, 1 - d); heavenFire(112, 246, 82, now, h * e); if (d > 0.3) { rings(0.42, (d - 0.3) * 1.4); gone(x, y - 2, 7, CAPTAIN, (d - 0.3) * 1.4); } eli(300, 80, 13, now);
    },
    kneel({ now, s }) {
      peak(now, { dusk: 0.4 }); scorch(0.74, 1); rings(0.74, 0.55); scorch(0.42, 1); rings(0.42, 0.55); const t = ramp(s, 0, 3.2), k = ramp(s, 3.6, 5.4), [x, y] = UP(lerp(0.3, 1, t)); troop(lerp(0.2, 0.66, t), now, { spears: 0 }); eli(324, 78, 13, now); haze(268, 100, 46, 9, 1.2 * k, CAPTAIN); lit(x + 4 * t, y - 14 - 5 * k, lerp(9, 7, k), now, CAPTAIN);
    },
    plead({ now, s }) {
      day(0.3); W.wild(120); scorch(0.4, 0); const O = pts(50, 62, 172, 70, 18, 3), Q = pts(50, 104, 214, 74, 22, 5), P = pts(50, 262, 244, 70, 34, 9); for (const [x, y] of [...O, ...Q]) { ell(x, y + 3, 11, 4); fill('rgba(8,7,14,0.6)'); } for (const [x, y] of [...O, ...Q]) gone(x, y, 4.2, '190,196,220', 0.7); const t = ramp(s, 1.4, 5.6); haze(262, 240, 120, 60, 0.8 * t, '255,214,120'); P.forEach(([x, y], n) => lit(x, y, lerp(3.8, 6, ramp(s, 1 + n * 0.07, 2 + n * 0.07)), now, LAMP, lerp(0.6, 1, ramp(s, 1 + n * 0.07, 2 + n * 0.07)))); lit(270, 182, 9.5, now, CAPTAIN); haze(270, 196, 50, 9, 1.1, CAPTAIN); eli(330, 116, 14, now); say(278, 172, -0.8, now, CAPTAIN, ramp(s, 0.2, 1.2), 46, 14, 0.45);
    },
    down({ now, s }) {
      peak(now, { dusk: 0.6 }); samaria(20, 214, 0.32, now, { lit: 0.9 }); scorch(0.74, 1); rings(0.74, 0.6); const a = ramp(s, 0, 1.6), t = ramp(s, 2, 7.6), k = ramp(s, 2, 5); fade(a * (1 - 0.5 * t), () => angel(340, lerp(20, 66, a), now, 1, 1)); const q = lerp(0.5, 0.2, k); troop(q, now, { spears: 0 }); const [x, y] = UP(lerp(1.02, 0.42, t)); eli(lerp(300, x + 10, cl(t * 3)), lerp(80, y - 4, cl(t * 3)), 12, now); const [u, v] = UP(lerp(0.95, 0.35, t)); lit(u + 4, v + 4, 7.5, now, CAPTAIN);
    },
    face({ now, s }) {
      hall(now, 0.8); const t = ramp(s, 0, 2.4), k = ramp(s, 3, 6.4); bed(now, 0.8 - 0.45 * k); lit(lerp(-80, 40, t), 246, 7.5, now, CAPTAIN); eli(lerp(-40, 150, t), 218, 14, now); say(158, 212, -0.15, now, '255,214,120', ramp(s, 2.4, 3.4), 88, 20, 0.45); g.fillStyle = `rgba(8,8,24,${0.3 * k})`; g.fillRect(L, -400, R - L, 1100); if (k > 0) eli(150, 218, 14, now, k);
    },
    died({ now, s }) {
      const k = ramp(s, 0.8, 4.6); hall(now, 1 - 0.7 * k); couch(286, 246, 1.35); if (k < 0.98) king(282, 178, lerp(11, 6, k), now, AHAZIAH, 0.6 * (1 - k)); if (k > 0.4) { gone(282, 178, 10, AHAZIAH, (k - 0.4) * 1.6); fade(cl(k * 2 - 1), () => W.circlet(246, 188, 1.15)); } eli(lerp(150, -20, ramp(s, 3, 6.6)), 224, 13, now, 0.9); W.veil(0.22 * k);
    },
    joram({ now, s }) {
      hall(now, 1); couch(334, 236, 0.9); gone(332, 190, 7, AHAZIAH, 0.6); const t = ramp(s, 0, 2.6), k = ramp(s, 2.8, 4.8); seat(214, 236, 1.7); haze(148, 200, 130, 80, 0.8 * k, JORAM); lit(lerp(-40, 148, t), 212, 13, now, JORAM); crown(lerp(330, 148, k), lerp(176, 196, k) - Math.sin(k * Math.PI) * 60, 1.55, ramp(s, 1.6, 2.6)); folks(pts(16, 60, 262, 84, 14, 4), now, { r: 5, a: ramp(s, 4, 5.6) });
    },
    book({ now, s }) {
      W.hut(now, 0.35); const t = ramp(s, 0, 3), k = ramp(s, 4, 7); fade(1 - 0.62 * k, () => W.scroll(200, 150, 250, 128, t, 1, 5)); for (let n = 0; n < 70; n++) { const q = cl(k * 1.6 - RND[n + 420] * 0.6), x = 96 + RND[n + 500] * 210, y = 96 + RND[n + 580] * 108; if (q > 0.01) { ell(x + q * 46 + Math.sin(n) * 8, y + q * q * 70, 1.6 + RND[n], 1.3); fill(`rgba(${IVORY},${0.85 * (1 - q * 0.35)})`); } } haze(200, 150, 160, 80, 0.4 * (1 - k), IVORY);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
