// 《约翰一书》第 3 章的画面：被称为上帝的儿女、罪与种子、该隐、舍命、看见弟兄缺乏却关上心、上帝比我们的心大。
// 光色与布景照第 1 章（johnKit）和第 2 章（things）。该隐只画光和物件：两点光走进田里，后来一点灭了；不画血、不画凶器。
import { L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD } from './legacy/luke-1.js';
import { CLAY, EVIL, GREY, LEAF, RND, WARM, WRITER, flock, johnKit } from './1john-1.js';
import { things } from './1john-2.js';

export const BEATS = [
  { at: '被称为上帝的儿女', set: 'called', dur: 7.5, p: {} },
  { at: '不认识我们，就是因为', set: 'street', dur: 7, p: {} },
  { at: '将来会怎样还没有显明', set: 'like', dur: 8, p: {} },
  { at: '都使自己纯洁', set: 'pure', dur: 7, p: {} },
  { at: '罪就是不法', set: 'law', dur: 6.5, p: {} },
  { at: '显现是要除去罪', set: 'take', dur: 8, p: {} },
  { at: '凡住在他里面的，就不犯罪', set: 'wall', dur: 7, p: {} },
  { at: '行义的才是义人', set: 'right', dur: 7.5, p: {} },
  { at: '毁掉魔鬼的作为', set: 'ropes', dur: 7.5, p: {} },
  { at: '上帝的种子留在他里面', set: 'seed', dur: 7.5, p: {} },
  { at: '由此就显出来了', set: 'apart', dur: 7.5, p: {} },
  { at: '你们从起初听见的信息', set: 'pass', dur: 7.5, p: {} },
  { at: '不要像该隐', set: 'cain', dur: 7.5, p: {} },
  { at: '他为什么杀他呢', set: 'why', dur: 7.5, p: {} },
  { at: '世界要是恨你们', set: 'hated', dur: 7, p: {} },
  { at: '从死里出来，进到生命里', set: 'tomb', dur: 8, p: {} },
  { at: '凡恨自己弟兄的', set: 'hater', dur: 7, p: {} },
  { at: '那一位为我们舍了命', set: 'laid', dur: 8, p: {} },
  { at: '我们也应该为弟兄舍命', set: 'river', dur: 7.5, p: {} },
  { at: '对他关上怜悯的心', set: 'shut', dur: 7.5, p: {} },
  { at: '不要只在话语和舌头上', set: 'deed', dur: 8, p: {} },
  { at: '我们的心责备我们，', set: 'blame', dur: 6.5, p: {} },
  { at: '上帝比我们的心大', set: 'greater', dur: 7.5, p: {} },
  { at: '我们无论求什么', set: 'ask', dur: 7.5, p: {} },
  { at: '他的命令就是', set: 'command', dur: 7.5, p: {} },
  { at: '就住在他里面，他也住在这人里面', set: 'dwell', dur: 7.5, p: {} },
  { at: '是凭着他赐给我们的灵', set: 'breath', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const SIDE = flock(83, 20, L, R, 224, 266, 36, (x) => x < 10 || x > 390), GRAIN = '222,190,112';

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, ring, seg, sky } = K, J = johnKit(K), { cloth, sheep, staff } = things(K);
  const { bowl, core, dark, day, fade, far, gloom, god, ground, haze, house, jesus, lamp, land, liar, loaf, mat, olive, one, prints, rock, room, shade, shape, sheet, stains, tufts, village, words } = J;
  /** 一片熟了的麦子 */
  const wheat = (x0, x1, y0, y1, n, now) => { for (let m = 0; m < n; m++) { const v = m / n, x = x0 + ((m * 0.618) % 1) * (x1 - x0), y = lerp(y0, y1, v), h = 15 + v * 14, w = Math.sin(now * 1.1 + x * 0.05) * 2.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); ink(GRAIN, 0.75, 1); for (let q = 0; q < 3; q++) for (const e of [-1, 1]) { ell(x + w * (1 - q * 0.08) + e * 1.1, y - h + q * 2.8, 0.75, 1.8, e * 0.35); fill(`rgba(${GRAIN},0.9)`); } for (const e of [-1, 0, 1]) seg(x + w, y - h, x + w * 1.6 + e * 2.4, y - h - 7, GRAIN, 0.6, 0.6); } };
  /** 罪：一块黑的 */
  const lump = (x, y, r, n = 0) => at(x, y, (n - 1.5) * 0.16, () => { g.scale(r / 9, r / 9); shape([[-3, -7], [-13, -4, -12, 6], [-9, 11, 0, 10], [10, 11, 12, 5], [12, -4, 3, -7], [7, -13, 1, -11], [-6, -14, -3, -7]]); g.closePath(); fill('#1c1016'); ink('170,110,110', 1, 1.2); seg(-4, -7, 4, -7, '170,110,110', 1, 1.8); for (const q of [-5, 0, 5]) { g.beginPath(); g.moveTo(q * 0.4, -5); g.quadraticCurveTo(q * 1.4, 1, q, 7); ink('170,110,110', 0.5, 0.9); } }); // 扎了口的黑包袱
  const person = (x, y, r, now, c = 1, a = 1) => { one(x, y, LAMP, r, a, now); core(x, y, r, c); };
  const field = (now) => { land(190, 0.7); wheat(L, R, 200, 228, 150, now); wheat(L, 90, 236, 282, 60, now); wheat(310, R, 236, 282, 70, now); };

  return {
    called({ s, now }) {
      const H = 202; land(H, 0.8); god(200, 168, 120 + 230 * ramp(s, 0, 6), now, 1); olive(22, H + 12, 1.1, now); olive(384, H + 10, 1, now);
      [[-60, 236, 126, 214], [34, 262, 158, 234], [120, 290, 190, 246], [288, 288, 226, 240], [372, 262, 256, 224], [462, 232, 282, 208], [-160, 250, 106, 238], [560, 256, 302, 236]].forEach(([a, b, c, d], n) => { const t = 0.3 + 0.7 * ramp(s, 0.2 + n * 0.15, 5 + n * 0.15), P = (q) => [lerp(a, c, q), lerp(b, d, q)], [x, y] = P(t); prints((q) => [P(q)[0], P(q)[1] + 9], t, LAMP, 1, 0.09); person(x, y, 7, now + n, ramp(s, 3.2 + n * 0.2, 5.6 + n * 0.2), 0.45 + 0.55 * t); });
    },
    street({ s, now }) {
      const H = 200; land(H, 0.6, '#22294a'); house(-120, H + 4, 1.1, now, { lit: 0.6 }); house(24, H + 4, 1.2, now, { up: 1, lit: 0.6 }); house(166, H + 4, 1, now, { stair: 1, lit: 0.6 }); house(300, H + 4, 1.2, now, { lit: 0.6 }); house(440, H + 4, 1.1, now, { up: 1, stair: 1, lit: 0.6 }); house(590, H + 4, 1, now, { lit: 0.6 });
      const k = cl(s / 7), dodge = (x, y) => { let d = 0; for (const c of [120, 200, 280]) d += 20 * Math.exp(-(((x - c) / 26) ** 2)); return y + (y > 236 ? d : -d * 0.7); };
      for (let n = 0; n < 62; n++) { const [u, v] = RND[n + 14], x = ((u * 1240 - k * 420) % 1240 + 1240) % 1240 + L, y = 216 + v * 50; one(x, dodge(x, y), '168,172,196', 5, 0.9, now + n); }
      const j = lerp(-60, 352, cl(s / 6.8)); prints((t) => [lerp(L, j - 8, t), 247], 1, WARM, 1, 0.016); jesus(j, 236, now, 1, 9); [120, 200, 280].forEach((x, n) => person(x, 238 + (n % 2) * 6, 8, now + n, 1, 1)); // 街上的人都绕过去，没有一个停下来认
    },
    like({ s, now }) {
      const H = 206; land(H, 0.8); const k = ramp(s, 1.8, 5.6), m = ramp(s, 4.4, 7.6); god(200, 160, 330 * k + 1, now, k); jesus(200, 176, now, k, 14);
      for (let n = 0; n < 30; n++) { const [u, v, w] = RND[n + 5], e = u < 0.5 ? -1 : 1, x = 200 + (u - 0.5) * 460 + e * 210 * k + Math.sin(now * 0.3 + n) * 8, y = 96 + v * 118, r = 44 + w * 34, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(112,124,160,${0.6 * (1 - k * 0.75)})`); q.addColorStop(1, 'rgba(112,124,160,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); } // 一层雾挡着，还看不清；雾开了才看见
      [[112, 240], [152, 252], [200, 256], [248, 252], [288, 240]].forEach(([x, y], n) => { one(x, y, LAMP, 8, 1 - m, now + n); core(x, y, 8, 1 - m); if (m > 0) jesus(x, y, now + n, m, 8 + 2 * m); });
    },
    pure({ s, now }) {
      const H = 196; day(0.5); far(H - 2, 0.9); ground(H, '#262d4c'); god(320, 180, 240, now, 0.9); const k = ramp(s, 1.2, 6);
      jar(74, 246, 58, 1); jar(114, 254, 44, 1); shape([[142, 226], [148, 262, 176, 264], [234, 264], [262, 262, 268, 226]]); g.closePath(); fill('#4d556f'); ink(STONE, 1, 1.6); for (let n = 0; n < 9; n++) seg(160 + n * 12, 238 + (n % 3) * 5, 164 + n * 12, 246 + (n % 3) * 4, STONE, 0.5, 0.9); ell(205, 226, 63, 13); fill('#1f3a66'); ink(STONE, 1, 1.4); for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; ell(205, 227, 10 + t * 46, 2 + t * 9); ink('170,206,250', 0.8 * (1 - t), 1); }
      const y = 200 + 20 * Math.abs(Math.sin(cl(s / 6) * Math.PI * 2.5)); one(205, y, LAMP, 13, 0.75 + 0.25 * k, now); stains(205, y, 13, 1 - k, 4); core(205, y, 13, k); for (let n = 0; n < 16; n++) { const [u, v, w] = RND[n + 33], t = (now * 0.7 + w) % 1; ell(205 + (u - 0.5) * 90 * t, y - 4 - Math.sin(Math.PI * t) * (16 + v * 26), 1.6, 1.6); fill(`rgba(190,220,255,${0.9 * (1 - t) * (s < 6 ? 1 : 0.4)})`); }
      person(338, 246, 6, now, 1);
    },
    law({ s, now }) {
      land(214, 0.5); const k = cl((s + 0.4) / 6.6); sheet(200, 146, 270, 172, 1); const P = (t) => [lerp(52, 352, t), 214 - Math.sin(t * 2.7) * 96 + t * 14];
      // 写着律法的那一卷，他就从字上面踩了过去
      for (let t = 0.02, n = 0; t < k; t += 0.05, n++) { const [x, y] = P(t); at(x, y + (n % 2 ? 5 : -5), -0.5 + t, () => { ell(0, 0, 7, 3.6); fill('rgba(52,34,30,0.9)'); ell(-8.5, 0.5, 2.6, 2.6); fill('rgba(52,34,30,0.9)'); }); } const [x, y] = P(k); liar(x, y - 16, 11, now, 1);
    },
    take({ s, now }) {
      const H = 200; land(H, 0.8); const X = [70, 126, 182, 238], j = s < 4.6 ? lerp(24, 262, ramp(s, 0, 4.6)) : lerp(262, 376, ramp(s, 4.6, 8)), jy = s < 4.6 ? 214 : lerp(214, 196, ramp(s, 4.6, 8)); shape([[300, H + 26], [350, H - 10, 400, H - 4], [520, H - 2, R, H - 20], [R, 700], [300, 700]]); g.closePath(); fill('#1b2443'); ink(STONE, 0.7, 1.1);
      prints((t) => [lerp(-20, j - 12, t), 234], 1, WARM, 1, 0.05); X.forEach((x, n) => { const k = ramp(j, x - 26, x + 26); person(x, 246 + (n % 2) * 7, 8.5, now + n, k, 0.4 + 0.6 * k); });
      jesus(j, jy, now, 1, 12); X.forEach((x, n) => { const k = ramp(j, x - 22, x + 30), a = lerp(x, j + [-15, 4, -6, 13][n], k), b = lerp(234 + (n % 2) * 7, jy + [-14, -19, -27, -13][n], k); lump(a, b, 8.5, n); }); // 每个人身上那一块黑的，他都拿过来背走了
    },
    wall({ s, now }) {
      const H = 206; land(H, 0.6); god(98, 170, 240, now, 0.8); jesus(98, 220, now, 1, 11); [[56, 236], [78, 252], [122, 252], [142, 234], [58, 212]].forEach(([x, y], n) => { const k = ramp(s, n * 0.5, 2 + n * 0.5); person(x, y - Math.abs(Math.sin(now * 1.5 + n)) * 2, 7, now + n, k); }); gloom(200, 330, 0.85);
      { const W = (t) => [lerp(70, 352, t), lerp(338, 208, t)], hh = (t) => lerp(48, 7, t), pt = (t, v) => { const [x, y] = W(t); return [x, y - hh(t) * v]; }; path([pt(0, 1), pt(1, 1), [pt(1, 1)[0] - 3, pt(1, 1)[1] - 1.5], [pt(0, 1)[0] - 18, pt(0, 1)[1] - 8]]); g.closePath(); fill('#56607f'); ink(STONE, 0.9, 1.1); path([pt(0, 0), pt(0, 1), pt(1, 1), pt(1, 0)]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.5);
        for (let c = 0; c < 4; c++) for (let n = 0, t = c % 2 ? -0.05 : 0; t < 0.98; n++) { const t2 = t + lerp(0.1, 0.05, cl(t)) * (0.8 + RND[c * 17 + n][1] * 0.5), a = Math.max(0, t), b = Math.min(1, t2); path([pt(a + 0.004, c / 4 + 0.03), pt(a + 0.004, c / 4 + 0.22), pt(b - 0.004, c / 4 + 0.22), pt(b - 0.004, c / 4 + 0.03)]); g.closePath(); fill((c + n) % 3 ? '#46506e' : '#3d4765'); ink(PALE, 0.5, 0.8); t = t2; } } // 一道矮石墙，从近处一直往远处去
      const k = cl(s / 7), P = (q) => [lerp(286, 350, q), 250 + Math.sin(q * 11) * 8], [x, y] = P(k); prints((t) => [P(t * k)[0], P(t * k)[1] + 12], 1, GREY, 1, 0.07); liar(x, y, 9, now, 1); // 墙那边的人从来没有看见过这光
    },
    right({ s, now }) {
      sky(0.9); far(206, 0.8); const up = (x) => 238 - cl((x - 120) / 260) * 44; path([[L, 238], [120, 238], [380, 194], [R, 194]]); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1b2443'); ink(STONE, 0.9, 1.3); tufts(244, 40, now, 50); god(380, 60, 200, now, 0.8);
      const t = ramp(s, 1, 2.6), k = ramp(s, 2.4, 7), a = lerp(120, 272, k), b = lerp(154, 318, k); liar(40, 220, 8, now, 1); words(46, 212, a - 10, up(a) - 30, ramp(s, 0, 1.4), now, EVIL, { n: 12, bend: -34, a: 1 - 0.7 * ramp(s, 3, 5) });
      staff(a - 12, up(a), 32); one(a, up(a) - 12, '232,226,214', 7, 0.8, now); person(b, up(b) - 12, 9, now, 1); cloth(lerp(a, b, t), lerp(up(a) - 22, up(b) - 23, t), 0.75, '#5a4634', CLAY); // 重担从老人身上接过来，陪他上坡
      prints((q) => [lerp(154, b, q), up(lerp(154, b, q)) + 2], k, WARM, 1.1, 0.1);
    },
    ropes({ s, now }) {
      const H = 200; land(H, 0.6); const k = ramp(s, 0, 3), cut = ramp(s, 2.8, 4), sm = ramp(s, 3.4, 7.2); shade(366 + 50 * sm, 252, 104 * (1 - 0.4 * sm), 150 * (1 - 0.6 * sm), now, 1 - 0.55 * sm, 5); const F = [[96, 230], [128, 254], [168, 226], [196, 256]];
      F.forEach(([x, y], n) => { const c = cl(cut * 2 - n * 0.25), ex = 330, ey = 214 + n * 13; for (const [a, b, A, B] of [[x + 6, y + 4, lerp(ex, lerp(x, ex, 0.32), c), lerp(ey, y + 16, c)], [lerp(x + 6, lerp(x, ex, 0.62), c), lerp(y + 4, y + 18, c), ex, ey]]) { const N = 13, pts = []; for (let m = 0; m <= N; m++) { const t = m / N; pts.push([lerp(a, A, t), lerp(b, B, t) + Math.sin(Math.PI * t) * (7 + 6 * c)]); } path(pts); ink('92,56,54', 1 - 0.55 * sm, 4); for (let m = 0; m < N; m++) seg(pts[m][0], pts[m][1] - 1.7, pts[m + 1][0] - 4, pts[m + 1][1] + 1.7, '206,150,130', 0.9 * (1 - 0.55 * sm), 1); } });
      F.forEach(([x, y], n) => { if (cut < 0.5) { ell(x, y + 2, 9.5, 4.4); ink('206,150,130', 1, 2); } person(x, y - 5 * sm, 8, now + n, sm, 0.4 + 0.6 * sm); }); jesus(lerp(20, 262, k), lerp(150, 214, k), now, 1, 13); if (cut > 0 && cut < 1) haze(262, 224, 150, 90, 1.6 * Math.sin(Math.PI * cut));
    },
    seed({ s, now }) {
      sky(0.7); far(236, 0.6); ground(238); const x = 200, y = 146, R0 = 92, k = ramp(s, 1.2, 7), q = g.createRadialGradient(x, y, 0, x, y, R0 * 1.5); q.addColorStop(0, 'rgba(226,234,255,0.92)'); q.addColorStop(0.5, 'rgba(168,188,236,0.75)'); q.addColorStop(0.68, 'rgba(120,142,204,0.4)'); q.addColorStop(1, 'rgba(120,142,204,0)'); g.fillStyle = q; g.fillRect(x - 140, y - 140, 280, 280);
      const d = ramp(s, 0, 1.4), sy = lerp(20, y + 26, d); haze(x, sy, 60 + 50 * k, 60 + 50 * k, 1.5);
      if (k > 0) { for (const [e, h] of [[-1, 24], [0, 34], [1, 26]]) { g.beginPath(); g.moveTo(x, sy + 6); g.quadraticCurveTo(x + e * 6 * k, sy + 8 + h * 0.5 * k, x + e * 18 * k + Math.sin(e + 1) * 3, sy + 7 + h * k); ink('150,112,60', 1, 2); } g.beginPath(); g.moveTo(x, sy - 5); g.quadraticCurveTo(x - 4, sy - 34 * k, x + 2 + Math.sin(now * 0.9) * 1.4, sy - 6 - 70 * k); ink('74,128,84', 1, 3); for (const [t, e, z] of [[0.42, -1, 20], [0.6, 1, 22], [0.98, -1, 15], [0.98, 1, 15]]) { const m = cl((k - t * 0.55) / 0.4) * z, a = x + (t > 0.9 ? 2 : -1), b = sy - 6 - 70 * k * t; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + e * m * 0.5, b - m * 0.75, a + e * m * 1.3, b - m * 0.4); g.quadraticCurveTo(a + e * m * 0.7, b + m * 0.2, a, b); fill('#7fc08a'); ink('54,104,70', 1, 1); } }
      at(x, sy, 0.25, () => { shape([[0, -11], [9, -4, 7, 6], [0, 13, -7, 6], [-9, -4, 0, -11]]); g.closePath(); fill('#e8b850'); ink('255,240,200', 1, 1.4); seg(0, -7, 0, 8, '140,92,40', 0.8, 1.1); }); // 一粒种子留在里面，发芽生根
      SIDE.forEach(([a, b], n) => one(a, b + 6, LAMP, 4, 0.5, now + n));
    },
    apart({ s, now }) {
      const H = 200; land(H, 0.7); const k = ramp(s, 1.4, 5.4), m = ramp(s, 3, 7); haze(130, 226, 210 * m + 1, 90 * m + 1, m); gloom(230, 400, 0.8 * m); one(200, 246, LAMP, 6, 0.3 + 0.6 * m, now); bowl(200, 268, 1.2, ramp(s, 5, 6.6));
      [[70, 224, 150, 234], [40, 246, 160, 254], [110, 214, 176, 224], [16, 226, 124, 246]].forEach(([a, b, c, d], n) => { const t = ramp(s, 1 + n * 0.4, 4.4 + n * 0.4), x = lerp(a, c, t), y = lerp(b, d, t); one(x, y, LAMP, 7.5, 0.7 + 0.3 * t, now + n); core(x, y, 7.5, m); if (n === 1) jar(x + 12, y + 12, 20, 1); else if (n < 3) loaf(x + 13, y + 5, 8); });
      [[262, 228, 322, 220], [250, 252, 330, 262], [292, 216, 372, 226], [306, 244, 392, 248]].forEach(([a, b, c, d], n) => { const x = lerp(a, c, k), y = lerp(b, d, k); prints((t) => [lerp(a, x - 8, t), y + 11], k, GREY, 1, 0.16); liar(x, y, 7.5, now, k); }); // 原来看不出分别；有人缺乏的时候，一边走过来，一边走开
    },
    pass({ s, now }) {
      room(now, { FY: 190 }); mat(200, 256, 150); jar(200, 238, 34, 1); const A = [[60, 214], [96, 246], [150, 264], [212, 268], [272, 262], [318, 240], [336, 208], [280, 192], [212, 188], [140, 192]], k = cl(s / 6.8) * 9.99; one(...A[0], WRITER, 9, 1, now);
      A.forEach(([x, y], n) => { if (n) { const h = ramp(k, n - 0.35, n + 0.15); haze(x, y, 40 * h + 1, 32 * h + 1, 0.9 * h); person(x, y, 7, now + n, h, 0.4 + 0.6 * h); } }); const n = Math.min(8, Math.floor(k)), t = cl((k - n - 0.2) / 0.7), [a, b] = A[n], [c, d] = A[n + 1]; loaf(lerp(a, c, t), lerp(b, d, t) - 13 - Math.sin(Math.PI * t) * 9, 10); // 一个传一个，一直传到最后
    },
    cain({ s, now }) {
      field(now); dark(0.45 * ramp(s, 3.6, 6.6)); const k = ramp(s, 0, 3.4), out = ramp(s, 4, 5.6), a = [lerp(34, 214, k), 246], b = [lerp(4, 178, k), 252]; prints((t) => [lerp(-20, a[0] - 8, t), 258], 1, LAMP, 1, 0.08); prints((t) => [lerp(-40, b[0] - 8, t), 266], 1, EVIL, 1, 0.08);
      if (out < 1) person(...a, 8.5, now, 1, 1 - out); ring(...a, 8.5, LAMP, 0.55 * out, 1.2); const r = lerp(8, 10, out), x = lerp(b[0], 192, ramp(s, 3.6, 4.4)) - 70 * ramp(s, 5.8, 7.5); haze(x, b[1], 80 * k + 1, 60 * k + 1, 0.8 * k, EVIL); liar(x, b[1], r, now, 1); // 两兄弟走到田里，后来只剩一点光，还是红的
    },
    why({ s, now }) {
      const H = 194; land(H, 0.7); wheat(238, R, 206, 240, 110, now); tufts(H + 10, 60, now, 60); const k = ramp(s, 0, 4.6), m = ramp(s, 1.6, 6.8); haze(96, 224, 130 * k + 1, 80 * k + 1, 1.2 * k); [[60, 252], [98, 262], [136, 250], [22, 246]].forEach(([x, y], n) => sheep(x + Math.sin(now * 0.4 + n) * 3, y, 0.95, now, n % 2 ? -1 : 1)); person(96, 224, 9.5, now, k); staff(112, 238, 28);
      gloom(230, 460, 0.6 * m); shade(330, 262, 90, 150 * m + 1, now, m, 7); liar(296, 236, 9.5, now, m); // 这边放羊的行事是义的；那边种地的，身后的黑影越来越大
    },
    hated({ s, now }) {
      const H = 216; land(H, 0.6); haze(200, 206, 190, 120, 1.1); house(200, H + 10, 1.7, now, { stair: 1 }); [[186, 214], [200, 206], [214, 216]].forEach(([x, y], n) => person(x, y, 6, now + n, 1)); // 屋里的光照旧亮着
      [[70, 246, 0], [38, 226, 1], [104, 262, 1.8], [326, 256, 0.5], [360, 232, 1.4], [298, 268, 2.4], [16, 254, 2.8], [388, 256, 3.2], [-60, 246, 2], [460, 244, 2.4], [-120, 236, 3], [530, 238, 3.4]].forEach(([x, y, t], n) => { const k = ramp(s, t * 0.9, t * 0.9 + 1.8), e = x < 200 ? 1 : -1, X = x - e * 40 * (1 - k); if (k <= 0) return; fade(k, () => liar(X, y, 8, now + n, 1)); words(X + e * 9, y - 6, X + e * 58, y - 26, k, now + n * 0.3, EVIL, { n: 6, bend: -14, r: 1.8 }); });
    },
    tomb({ s, now }) {
      const H = 206; day(0.55); far(H - 2, 0.7); ground(H, '#253050'); god(372, 150, 270, now, 1); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 80], x = 200 + u * 620, y = H + 10 + v * 60, h = 6 + w * 7; for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.4, y - h, LEAF, 0.9, 1); if (n % 3 === 0) { ell(x, y - h, 2, 2); fill('#f0d8a0'); } }
      shape([[L, 90], [-60, 74, 40, 104], [126, 116, 152, 178], [160, 220, 176, 246], [100, 256, L, 256]]); g.closePath(); fill('#262b42'); ink(STONE, 0.9, 1.6); for (let n = 0; n < 24; n++) { const [u, v, w] = RND[n + 150]; seg(-70 + u * 190, 120 + v * 100, -64 + u * 190 + w * 12, 126 + v * 104, STONE, 0.35, 0.9); } shape([[44, 244], [40, 176, 80, 170], [120, 176, 118, 244]]); g.closePath(); fill('#05070f'); ink(STONE, 1, 1.8);
      rock(148, 256, 26, 6, '#4a5170'); one(66, 228, GREY, 7, 0.7, now); // 洞口的石头滚开了，一个个走出来；有一个还留在里面
      [0, 1, 2, 3, 4].forEach((n) => { const k = cl((s + 0.8 - n * 1.1) / 3.6), x = lerp(92, 330 - n * 34, k), y = lerp(230, 236 + (n % 2) * 16, k); if (k <= 0) return; prints((t) => [lerp(100, x - 8, t), y + 11], k, LAMP, 1, 0.12); person(x, y, 8, now + n, ramp(k, 0.3, 0.9), 0.35 + 0.65 * k); });
    },
    hater({ s, now }) {
      field(now); const k = ramp(s, 0.6, 5.6), x = 140, y = 244; gloom(260, -60, 0.6 * k); one(278, 248, LAMP, 8, 0.8, now); haze(x, y, 90 * k + 1, 70 * k + 1, k, EVIL); liar(x, y, 10, now, k); for (let n = 0; n < 12; n++) { const q = (now * 0.4 + n / 12) % 1; ell(lerp(x + 14, 266, q), y - 6 * Math.sin(Math.PI * q) + Math.sin(n * 3) * 7 * (1 - q), 2.2, 2.2); fill(`rgba(${EVIL},${k * Math.sin(Math.PI * q)})`); }
      const u = ramp(s, 1.4, 6.6); light(x - 40 * u, y - 100 * u, 4.4 * (1 - 0.5 * u), WARM, 1 - 0.95 * u); for (let n = 0; n < 8; n++) { const t = u - n * 0.05; if (t > 0 && u < 0.99) { ell(x - 40 * t, y - 100 * t, 1.5, 1.5); fill(`rgba(${WARM},${0.7 * (1 - n / 8)})`); } } // 还是那块田。恨一起来，里面那点生命的光就离开了他
    },
    laid({ s, now }) {
      const H = 214; land(H, 0.35); dark(0.35); shape([[L, 246], [60, 236, 130, 210], [200, 180, 270, 210], [340, 236, R, 246], [R, 700], [L, 700]]); g.closePath(); fill('#1a2140'); ink(STONE, 0.8, 1.3); const k = ramp(s, 1, 6.8);
      [[70, 252], [112, 262], [156, 254], [200, 266], [246, 254], [290, 262], [332, 250]].forEach(([x, y], n) => { const h = ramp(s, 1.4 + n * 0.4, 4.4 + n * 0.4); words(200, 170, x, y - 6, 1, now + n * 0.2, WARM, { n: 8, bend: -16, r: 2, a: Math.sin(Math.PI * k) }); haze(x, y, 46 * h + 1, 36 * h + 1, 0.9 * h); person(x, y, 8, now + n, h, 0.35 + 0.65 * h); });
      haze(200, 166, 150 * (1 - k) + 1, 120 * (1 - k) + 1, 1.2 * (1 - k)); light(200, 166, 14, WARM, 1 - k); ring(200, 166, 14, WARM, 0.7 * ramp(k, 0.5, 1), 1.4); // 他把自己的光都给了出去，只剩一圈
    },
    river({ s, now }) {
      const H = 176; land(H, 0.7); shape([[L, 196], [100, 204, 200, 200], [320, 196, R, 204], [R, 262], [300, 254, 190, 264], [80, 268, L, 258]]); g.closePath(); fill('#1c3a68'); ink('170,206,250', 0.8, 1.2); for (let m = 0; m < 44; m++) { const [u, v] = RND[m + 9], x = ((u * 1240 + now * (70 + v * 60)) % 1240) + L, y = 206 + v * 48; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 4, x + 20 + v * 10, y); ink('190,220,255', 0.7, 1.2); } rock(300, 236, 16, 3); rock(60, 222, 14, 6);
      // 弟兄被水冲走，他下水把人推上岸，自己的光留在水里，暗下去
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 2.8, 5.4), h = ramp(s, 4.6, 7.4), bx = s < 2.8 ? lerp(120, 214, s / 2.8) : lerp(214, 176, b), by = s < 2.8 ? 226 : lerp(226, 276, b), x = s < 2.8 ? lerp(262, 238, a) : lerp(238, 312, h), y = s < 2.8 ? lerp(180, 226, a) : lerp(226, 240, b);
      haze(bx, by, 80 * h + 1, 50 * h + 1, 1.2 * h); if (h > 0 && h < 1) words(x, y, bx, by - 4, 1, now, WARM, { n: 8, bend: -20, a: Math.sin(Math.PI * h) }); person(bx, by, 8, now, h, 0.45 + 0.55 * b); prints((t) => [lerp(212, bx + 6, t), lerp(262, 282, t)], b > 0.9 ? 1 : 0.03, LAMP, 1, 0.2); haze(x, y, 80, 56, 0.9 * (1 - h)); if (h < 1) one(x, y, LAMP, 8.5, 1 - h, now); core(x, y, 8.5, 1 - h); ring(x, y, 8, LAMP, 0.6 * h, 1.2);
    },
    shut({ s, now }) {
      const H = 222, k = ramp(s, 1.6, 5.4), w = 40 * (1 - k); land(H, 0.7); shape([[L, H + 12], [L, 92], [206, 90], [208, H + 12]]); g.closePath(); fill('#2b3554'); ink(STONE, 1, 1.8); shape([[L, H + 6], [L, 108], [192, 106], [194, H + 6]]); g.closePath(); fill('#2a2438'); haze(100, 176, 190, 110, 1.1 * (1 - 0.5 * k)); for (let x = L; x < 204; x += 13) seg(x, 91, x + 2, 104, WOOD, 0.8, 2); seg(L, 90, 212, 89, WOOD, 1, 5);
      jar(24, H + 4, 58, 1); jar(58, H + 6, 48, 1); jar(-20, H + 4, 62, 1); jar(-62, H + 4, 50, 1); for (let r = 0; r < 3; r++) for (let n = 0; n < 4 - r; n++) loaf(88 + n * 19 + r * 9, H + 2 - r * 7, 9); cloth(110, 160, 0.9, '#5a4a7c', '214,190,246'); seg(76, 163, 146, 163, WOOD, 1, 4);
      shape([[186, H + 10], [186, 132], [210, 132], [210, H + 10]]); g.closePath(); fill('#0a1022'); g.beginPath(); g.rect(190, 136, 16, H - 128); fill(`rgba(${WARM},${0.55 * (1 - k)})`); shape([[188, 134], [208 + w, 134 + w * 0.2], [208 + w, H + 10 + w * 0.12], [188, H + 10]]); g.closePath(); fill('#5a4230'); ink(WOOD, 1, 1.5); for (let n = 1; n < 4; n++) seg(188 + (20 + w) * n * 0.25, 138, 188 + (20 + w) * n * 0.25, H + 8, WOOD, 0.6, 1);
      const x = lerp(166, 150, k); one(x, 206, LAMP, 10, 1 - 0.3 * k, now); core(x, 206, 10, 1 - k); haze(272, 230, 80, 40, 0.8 * (1 - k)); one(286, 234, LAMP, 7, 0.75 - 0.4 * k, now); bowl(266, 258, 1.2, 0); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 3], q = (now * 0.2 + u) % 1; seg(230 + q * 200, 140 + v * 96, 244 + q * 200, 142 + v * 96, PALE, 0.4 * Math.sin(Math.PI * q), 1); } // 屋里堆得满满的，门关上了，外面的碗还是空的
    },
    deed({ s, now }) {
      const H = 200; land(H, 0.6); house(52, H + 6, 0.9, now, { stair: -1, lit: 0.5 }); const k = ramp(s, 1, 4.6), m = ramp(s, 5, 7.4), x = 200, y = 236, a = lerp(420, 262, k), t = ramp(s, 4.8, 6); one(96, 232, LAMP, 8, 0.8, now); words(106, 226, x - 16, y - 12, 1, now, LAMP, { n: 14, bend: -30, r: 2, a: 1 - 0.8 * ramp(s, 4, 6) }); haze(x, y, 90 * m + 1, 60 * m + 1, 1.2 * m); one(x, y, LAMP, 7.5, 0.35 + 0.65 * m, now); core(x, y, 7.5, m); bowl(x - 24, y + 28, 1.3, 0);
      prints((q) => [lerp(430, a + 8, q), y + 13], k, WARM, 1.1, 0.09); person(a, y, 9, now, 1); loaf(lerp(a - 16, x - 24, t), lerp(y + 2, y + 12, t) - Math.sin(Math.PI * t) * 12, 10); cloth(lerp(a, x + 6, t), lerp(y - 12, y + 32, t) - Math.sin(Math.PI * t) * 14, 0.85, '#6a4434', '244,196,150'); jar(lerp(a + 20, x + 42, t), y + 30, 26, 1); // 光说话，碗还是空的；拿着饼、衣服和水走过来的，才是爱
    },
    blame({ s, now }) {
      room(now, { FY: 206 }); mat(200, 256, 74); lamp(330, 130, now, 0.5, 1); seg(312, 138, 350, 138, WOOD, 1, 5); jar(92, 228, 34, 0.9); const k = ramp(s, 0, 4.6); dark(0.35 * k); one(200, 230, LAMP, 11, 1 - 0.3 * k, now);
      // 从自己心里出来的话，兜一圈又扎回自己身上
      for (let e = 0; e < 5; e++) for (let n = 0; n < 9; n++) { const t = (now * 0.2 + n / 9 + e * 0.21) % 1, h = [26, 74, 104, 58, 40][e], d = [-74, -40, 8, 52, 84][e]; ell(200 + Math.sin(t * Math.PI) * d + (t - 0.5) * 14, 222 - Math.sin(Math.PI * t) * h, 2.3, 2.3); fill(`rgba(${EVIL},${k * cl(Math.sin(Math.PI * t) * 2)})`); } stains(200, 230, 11, k, 8);
    },
    greater({ s, now }) {
      const k = ramp(s, 0.4, 6.4), r = lerp(11, 6.5, k); land(212, 1); village(68, 222, 0.6, 1, now, 0.4); village(350, 220, 0.5, 1, now, 0.1); olive(286, 232, 1, now); fade(1 - ramp(s, 0.4, 3.6), () => { room(now, { FY: 206 }); mat(200, 256, 74); jar(92, 228, 34, 0.9); dark(0.35); }); god(200, 200, 60 + 440 * k, now, 1); haze(200, 200, 420 * k + 1, 220 * k + 1, k); SIDE.forEach(([a, b], n) => one(a, b, LAMP, 4.5, 0.8 * k, now + n)); one(200, 230, LAMP, r, 0.7 + 0.3 * k, now); stains(200, 230, r, 1 - ramp(s, 2, 5), 8); core(200, 230, r, ramp(s, 3, 6)); // 屋子、村子、山，都在这一片光里头
    },
    ask({ s, now }) {
      const H = 196; land(H, 0.9); god(200, 66, 270, now, 1); [[92, 238], [164, 248], [236, 248], [308, 238]].forEach(([x, y], n) => { const u = ramp(s, n * 0.3, 1.5 + n * 0.3), d = ramp(s, 2.2 + n * 0.9, 4.2 + n * 0.9), hx = 200 + (x - 200) * 0.3; words(x, y - 10, hx, 84, u, now + n * 0.3, LAMP, { n: 8, bend: 0, r: 1.8, a: 1 - 0.8 * d }); person(x, y, 8.5, now + n, 1); const a = lerp(hx, x + (n < 2 ? 20 : -20), d), b = lerp(86, y + 20, d); if (d > 0) fade(ramp(d, 0, 0.2), () => { haze(a, b - 6, 34, 28, 1.2); [() => loaf(a, b - 4, 11), () => jar(a, b, 26, 1), () => cloth(a, b, 0.7, '#6a4a38', '236,196,150'), () => bowl(a, b, 1.1, 1)][n](); }); });
    },
    command({ s, now }) {
      const H = 200; land(H, 0.8); const a = ramp(s, 0, 2.6), b = ramp(s, 3, 6.6), A = [[70, 226], [104, 256], [160, 268], [240, 268], [296, 256], [330, 226]]; haze(200, 236, 260 * b + 1, 90 * b + 1, b); jesus(200, 206, now, 1, 13); one(20, 238, WRITER, 8, 1, now);
      A.forEach(([x, y], n) => { words(x, y - 6, 200, 210, a, now + n * 0.2, LAMP, { n: 7, bend: -10, a: 1 - 0.75 * b }); if (n < 5) { const [c, d] = A[n + 1], h = ramp(b, n * 0.12, 0.4 + n * 0.12); words(x, y, c, d, h, now + n * 0.3, WARM, { n: 8, bend: -14, r: 2.1 }); words(c, d, x, y, h, now + n * 0.3, WARM, { n: 8, bend: 14, r: 2.1 }); } person(x, y, 8.5, now + n, a, 0.5 + 0.5 * a); }); // 先都朝着他，再彼此之间来来往往
    },
    dwell({ s, now }) {
      const H = 196; land(H, 0.6); house(330, H + 6, 0.9, now, { lit: 0.3 }); rock(120, 250, 18, 4); rock(96, 262, 12, 7); olive(210, H + 18, 1.3, now); tufts(H + 12, 60, now, 60); dark(0.45); const k = cl(s / 7), x = lerp(44, 330, k), y = 236 - Math.sin(k * 6) * 8; god(x, y, 150, now, 1); haze(x, y, 120, 80, 1.2); prints((t) => [lerp(L, x - 10, t), y + 14], 1, WARM, 1.2, 0.024); one(x, y, LAMP, 10, 1, now); core(x, y, 10, 1); // 走到哪里，光都围着他；他里面也有这光
    },
    breath({ s, now }) {
      const H = 200; land(H, 0.9); god(16, 110, 230, now, 1); const f = lerp(20, 520, ramp(s, 0, 6)); for (let n = 0; n < 130; n++) { const [u, v, w] = RND[n + 60], x = L + u * (R - L), y = H + 8 + v * 66, h = 11 + w * 12, b = ramp(f, x - 60, x + 40) * (0.7 + 0.3 * Math.sin(now * 3 + x * 0.05)); for (const d of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 2, y - h * 0.7, x + d * 4 + b * 15, y - h + b * 4); ink(LEAF, 0.85, 1.1); } }
      for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 222], t = (now * (0.16 + w * 0.12) + u) % 1, x = lerp(10, 560, t); if (x > f + 30) continue; ell(x, 126 + v * 96 - Math.sin(t * 5 + n) * 12, 1.8, 1.4); fill(`rgba(${WARM},${0.9 * Math.sin(Math.PI * t)})`); } // 看不见风，看得见草弯下去，光粒一路吹过来
      [[84, 234], [140, 250], [196, 232], [254, 250], [312, 234]].forEach(([x, y], n) => { const h = ramp(f, x - 10, x + 70); haze(x, y, 50 * h + 1, 40 * h + 1, h); person(x, y, 9, now + n, h, 0.4 + 0.6 * h); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
