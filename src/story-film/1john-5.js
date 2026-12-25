// 《约翰一书》第 5 章的画面：胜了世界的信，水和血和灵的见证，坦然求告，至于死的罪，三件「我们知道」，远离偶像。
// 光色与布景照第 1 章（johnKit）和第 2 章（things）。水和血、至于死的罪指什么，信里没有说，画面也只照字面画，不替它说。
import { L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD } from './legacy/luke-1.js';
import { CLAY, EVIL, GREY, LEAF, RND, WARM, WRITER, flock, johnKit } from './1john-1.js';
import { things } from './1john-2.js';

export const BEATS = [
  { at: '凡信耶稣是基督', set: 'born', dur: 7.5, p: {} },
  { at: '也爱那从他生的', set: 'family', dur: 7.5, p: {} },
  { at: '由此就知道我们爱上帝的儿女', set: 'build', dur: 8, p: {} },
  { at: '他的命令并不沉重', set: 'lightly', dur: 7.5, p: {} },
  { at: '就胜过世界', set: 'storm', dur: 7.5, p: {} },
  { at: '胜过世界的是谁呢', set: 'against', dur: 7.5, p: {} },
  { at: '这位借着水和血来的', set: 'water', dur: 8, p: {} },
  { at: '不是单凭着水', set: 'blood', dur: 7.5, p: {} },
  { at: '作见证的是灵', set: 'wind', dur: 7.5, p: {} },
  { at: '作见证的有三样', set: 'three', dur: 7.5, p: {} },
  { at: '我们既然接受人的见证', set: 'gate', dur: 8, p: {} },
  { at: '这见证就在他里面', set: 'within', dur: 7.5, p: {} },
  { at: '把上帝当成说谎的', set: 'refuse', dur: 7.5, p: {} },
  { at: '这生命在他儿子里面', set: 'green', dur: 8, p: {} },
  { at: '有子的，就有生命', set: 'two', dur: 7.5, p: {} },
  { at: '是要你们知道自己有永生', set: 'read', dur: 7.5, p: {} },
  { at: '他就听我们', set: 'roof', dur: 7.5, p: {} },
  { at: '我们向他求的已经得着了', set: 'morning', dur: 7.5, p: {} },
  { at: '犯了不至于死的罪（', set: 'mire', dur: 8, p: {} },
  { at: '有至于死的罪', set: 'gorge', dur: 7, p: {} },
  { at: '一切不义都是罪', set: 'scale', dur: 7.5, p: {} },
  { at: '碰不到他', set: 'kept', dur: 7.5, p: {} },
  { at: '整个世界都躺在', set: 'under', dur: 7.5, p: {} },
  { at: '给了我们领悟的心', set: 'open', dur: 7.5, p: {} },
  { at: '我们也在那位真实的里面', set: 'inside', dur: 8, p: {} },
  { at: '远离偶像', set: 'idols', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));
const CROWD = flock(47, 40, L, R, 212, 268, 26), RED = '214,92,82', BLUE = '130,186,246';

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, path, seg, sky } = K, J = johnKit(K), { cloth, staff } = things(K);
  const { bowl, core, dark, day, fade, far, gloom, god, ground, haze, house, jesus, lamp, land, liar, loaf, mat, olive, one, prints, rock, rolled, room, shade, shape, sheet, stains, tufts, village, words } = J;
  const person = (x, y, r, now, c = 1, a = 1) => { one(x, y, LAMP, r, a, now); core(x, y, r, c); };
  /** 从远处绕过来的一道河：x 是人走过的那条线（y = 240）上的中心 */
  const river = (x, H, w, c, line, now, a = 1) => fade(a, () => { const C = (q) => [x + Math.sin(q * 7.5 + 0.6) * lerp(9, 17, q), H + q * 130], W = (q) => w * lerp(0.42, 1.2, q), up = [], dn = []; for (let m = 0; m <= 26; m++) { const q = m / 26, [a1, b1] = C(q); up.push([a1 - W(q), b1]); dn.push([a1 + W(q), b1]); } path([...up, ...dn.reverse()]); g.closePath(); fill(c); path(up); ink(line, 0.9, 1.3); path(dn); ink(line, 0.9, 1.3); for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 9], q = (now * 0.07 + v) % 1, [a1, b1] = C(q), d = W(q), e = a1 + (u - 0.5) * 1.5 * d; if (d < 8) continue; g.beginPath(); g.moveTo(e - 6, b1); g.quadraticCurveTo(e, b1 - 3, e + 7, b1); ink(line, 0.8 * Math.sin(Math.PI * q), 1.2); } });
  /** 一道光粒汇过来：p 是三个控制点 */
  const flow = (p, w0, w1, t, c, now) => { for (let m = 0; m < 170; m++) { const [u, v, w] = RND[m + 40], q = (now * 0.05 + u) % 1; if (q > t) continue; const i = 1 - q, d = lerp(w0, w1, q) * (v - 0.5) * 2, x = i * i * p[0][0] + 2 * i * q * p[1][0] + q * q * p[2][0], y = i * i * p[0][1] + 2 * i * q * p[1][1] + q * q * p[2][1] + d; ell(x, y, 1.6 + w * 1.5, 1.3 + w); fill(`rgba(${c},${0.95 * (1 - Math.abs(v - 0.5))})`); } };

  return {
    born({ s, now }) {
      const H = 196; land(H, 0.9); god(200, H, 250, now, 1); haze(200, H, 330, 60, 1); jesus(200, 176, now, 1, 12); [[86, 244], [128, 262], [172, 246], [226, 264], [272, 246], [316, 258]].forEach(([x, y], n) => { const k = ramp(s, 0.3 + n * 0.75, 2.8 + n * 0.75), a = lerp(200, x, k), b = lerp(192, y, k); if (k <= 0) return; prints((t) => [lerp(200, a, t), lerp(200, b, t) + 8 * t], k, WARM, 1, 0.12); person(a, b, lerp(3, 9, k), now + n, 1); }); one(26, 240, LAMP, 5, 0.5, now); one(376, 236, LAMP, 5, 0.5, now); // 一个一个从这光里生出来
    },
    family({ s, now }) {
      const H = 200; land(H, 0.7); house(82, H + 6, 1.3, now, { stair: -1 }); olive(330, H + 14, 1.5, now); mat(196, 262, 86); jar(262, 262, 28, 1); const k = ramp(s, 0.9, 4), m = ramp(s, 2.6, 6.8); haze(176, 236, 110, 70, 1 + 0.4 * m); person(158, 234, 13, now, 1); const cx = lerp(212, 194, k) + Math.sin(now * 2) * 3; person(cx, 250 - Math.abs(Math.sin(now * 3)) * 5, 5.5, now, 1); // 父亲和孩子；来的人先向父亲问好，也把饼给孩子
      const x = lerp(420, 246, k); prints((t) => [lerp(440, x + 8, t), 252], k, WARM, 1, 0.11); person(x, 240, 9, now, 1); words(x - 6, 232, 170, 226, ramp(s, 3.4, 4.8), now, WARM, { n: 9, bend: -20 }); const d = ramp(s, 4.6, 6.6); loaf(lerp(x - 12, cx + 8, d), lerp(248, 260, d) - Math.sin(Math.PI * d) * 12, 9);
    },
    build({ s, now }) {
      const H = 200; land(H, 0.7); god(200, 60, 210, now, 0.9); const k = cl((s + 0.6) / 7.2) * 26, n = Math.floor(k); shape([[116, 256], [118, 250], [292, 250], [294, 256]]); g.closePath(); fill('#39425f'); // 一起动手，把弟兄塌了的房子重新砌起来
      for (let m = 0; m < 26; m++) { const c = Math.floor(m / 6), i = m % 6, tx = 132 + i * 29 + (c % 2) * 8, ty = 243 - c * 14, t = cl(k - m); if (t <= 0) { const [u, v] = RND[m + 21]; rock(u < 0.5 ? 20 + u * 130 : 312 + (u - 0.5) * 150, 236 + v * 30, 8, m, '#46506e'); continue; } const [u, v] = RND[m + 21], sx = u < 0.5 ? 20 + u * 130 : 312 + (u - 0.5) * 150, sy = 236 + v * 30, x = lerp(sx, tx, t), y = lerp(sy, ty, t) - Math.sin(Math.PI * t) * 20; if (i === 2 && c < 3) { continue; } g.beginPath(); g.roundRect(x - 14, y - 7, 28, 13.5, 4); fill(m % 3 ? '#46506e' : '#3d4765'); ink(STONE, 0.9, 1.1); }
      const e = ramp(s, 6.4, 7.8); if (e > 0) fade(e, () => { seg(110, 184, 304, 183, WOOD, 1, 5); haze(190, 226, 26, 30, 1.5); }); [[96, 246], [108, 226], [312, 232], [322, 250], [190, 268]].forEach(([x, y], m) => person(x + Math.sin(now * 1.6 + m) * 6, y, 8, now + m, 1)); words(200, 90, 200, 176, 1, now, WARM, { n: 9, bend: 0, loose: 16, r: 1.8, a: 0.8 });
    },
    lightly({ s, now }) {
      const Y = (x) => 232 - 26 * Math.sin((x + 40) * 0.013) - 14 * Math.sin((x + 10) * 0.028); sky(0.95); far(190, 0.7); path(Array.from({ length: 64 }, (_, n) => [L + n * 20, Y(L + n * 20) + 12])); g.lineTo(R + 40, 700); g.lineTo(L, 700); g.closePath(); fill('#1f2848'); ink(STONE, 0.9, 1.4); god(380, 60, 210, now, 1); for (const q of [-120, 480]) olive(q, Y(q) + 12, 0.9, now); tufts(236, 40, now, 40); for (const [x, z] of [[40, 0], [66, 1], [52, 2]]) at(x, Y(x) + 6 - (z === 2 ? 15 : 0), 0, () => { shape([[-12, 6], [-15, -8, -4, -12], [8, -14, 14, -4], [15, 5, 11, 7]]); g.closePath(); fill('#4b3a34'); ink(CLAY, 0.8, 1.2); seg(-12, -3, 13, -5, CLAY, 0.7, 1.4); }); // 沉重的担子放在后头，他带着这卷命令，步子是轻的
      const k = cl((s + 0.2) / 7.4), x = lerp(84, 344, k), h = Math.abs(Math.sin(k * Math.PI * 7)) * 13; prints((t) => [lerp(84, x - 6, t), Y(lerp(84, x - 6, t)) + 11], k, WARM, 1.1, 0.08); person(x, Y(x) - h, 9.5, now, 1); haze(x + 4, Y(x) - 26 - h, 40, 26, 1.3); rolled(x + 2, Y(x) - 24 - h, 0.62, -0.12);
    },
    storm({ s, now }) {
      const H = 220, k = ramp(s, 0, 2.4), m = ramp(s, 2.8, 7), d = lerp(1, 0.35, m); land(H, 0.4); [[-60, 260, 200, 230, 1], [70 - 70 * m, 262, 110, 190, 2], [334 + 70 * m, 262, 116, 196, 3], [470, 260, 200, 240, 4]].forEach(([x, y, w, h, n]) => shade(x + (x < 200 ? 1 : -1) * 20 * k * (1 - m), y, w * d, h * d, now, 1, n)); for (let n = 0; n < 50; n++) { const [u, v] = RND[n + 7], q = (now * 0.8 + u) % 1, x = L + q * (R - L); seg(x, 40 + v * 220, x + 26, 34 + v * 220, '196,150,160', 0.4 * (1 - m) * Math.sin(Math.PI * q), 1.1); }
      god(200, 238, 60 + 260 * m, now, 0.5 + 0.5 * m); person(200, 240, 9, now, 1); [[164, 252], [236, 252], [182, 264], [220, 264]].forEach(([x, y], n) => person(x, y, 6.5, now + n, ramp(s, 2.8 + n * 0.5, 4.6 + n * 0.5), 0.5 + 0.5 * m)); // 四面压下来的，压不灭这一点，反而退了
    },
    against({ s, now }) {
      const H = 198; land(H, 0.6); shade(470, 264, 170, 190, now, 1, 3); shade(360, 262, 70, 90, now, 0.8, 6); jesus(38, 214, now, 1, 12); haze(38, 220, 100, 70, 1); for (let n = 0; n < 52; n++) { const [u, v] = RND[n + 14], x = ((u * 1240 + now * 34) % 1240) + L, y = 208 + v * 58; one(x, y + (Math.abs(y - 238) < 9 ? (y > 238 ? 9 : -9) : 0), x > 270 ? RED : '168,172,196', 5, 0.85, now + n); } const k = cl((s + 0.3) / 7.4), x = lerp(330, 74, k); prints((t) => [lerp(340, x + 10, t), 249], k, WARM, 1.2, 0.07); person(x, 238, 10, now, k); haze(x, 238, 60, 44, 1.2); // 人都往那边涌，只有他逆着走到耶稣跟前
    },
    water({ s, now }) {
      const H = 178; land(H, 0.8, '#20284a'); const k = cl(s / 7.4), m = ramp(s, 4, 7.6); god(214, 44, 90 + 210 * m, now, 0.3 + 0.7 * m); river(190, H, 62, '#1c3f74', '170,206,250', now);
      for (let n = 0; n < 9; n++) { const x = n < 4 ? 70 + n * 14 : 286 + n * 10, y = 214 + ((n * 7) % 18); for (const d of [-12, -4, 3, 11]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 0.2, y - 22 - (n % 3) * 4, x + d + Math.sin(now + n) * 1.5, y - 26 + Math.abs(d) - (n % 3) * 4); ink(LEAF, 0.9, 1.2); } } const x = lerp(30, 342, k), sink = ramp(x, 116, 160) * (1 - ramp(x, 222, 262)); if (sink > 0.05) for (let n = 0; n < 3; n++) { const q = (now * 0.4 + n / 3) % 1; ell(x, 240, 12 + q * 34, 3 + q * 8); ink('200,226,255', 0.8 * sink * (1 - q), 1.3); } prints((t) => [lerp(-20, Math.min(x, 112), t), 250], 1, WARM, 1, 0.08); if (x > 284) prints((t) => [lerp(272, x - 8, t), 250], 1, WARM, 1, 0.3); jesus(x, 230 + 9 * sink, now, 1, 12); one(24, 214, LAMP, 6, 0.8, now); one(372, 222, LAMP, 6, 0.8, now); // 从水里走过来
    },
    blood({ s, now }) {
      const H = 186; land(H, 0.4); const k = cl(s / 7), m = ramp(s, 2, 5.6); haze(276, 210, 220 * m + 1, 130 * m + 1, 1.3 * m, EVIL); dark(0.3 * m); river(66, H, 38, '#1c3f74', '170,206,250', now); river(256, H, 42, '#94303a', '240,150,140', now, m);
      const x = lerp(108, 366, k); prints((t) => [lerp(116, Math.max(117, Math.min(x - 8, 208)), t), 248], 1, WARM, 1, 0.16); jesus(x, 232, now, 1, 12); haze(x, 232, 60, 46, 1); // 水之后，还有血；信里没说这指什么，只照字面画
    },
    wind({ s, now }) {
      const H = 200; land(H, 0.9); god(330, 50, 230, now, 1); olive(60, H + 20, 1.7, now * 2.4); olive(356, H + 14, 1.2, now * 2.4); const k = cl((s + 0.4) / 5), P = (t) => [lerp(326, 176, t) + Math.sin(t * 7) * 60 * (1 - t), lerp(56, 232, t)]; for (let e = 0; e < 5; e++) { const pts = []; for (let m = 0; m <= 26; m++) { const t = (m / 26) * k, [x, y] = P(t); pts.push([x + (e - 2) * 9 + Math.sin(now * 2 + t * 6 + e) * 4, y + (e - 2) * 4 * (1 - t)]); } path(pts); ink(WARM, 0.35, 1.6); } for (let n = 0; n < 44; n++) { const [u, v, w] = RND[n + 170], q = (now * 0.28 + u) % 1; if (q > k) continue; const [x, y] = P(q); ell(x + (v - 0.5) * 54, y + (w - 0.5) * 22, 2, 1.6); fill(`rgba(${WARM},${0.95 * Math.sin(Math.PI * cl(q + 0.05))})`); }
      const h = ramp(s, 3, 5); haze(170, 238, 90 * h + 1, 60 * h + 1, 1.2 * h); person(170, 238, 10, now, h, 0.6 + 0.4 * h); [[84, 256], [120, 264], [226, 262], [266, 250]].forEach(([x, y], n) => { const m = ramp(s, 4.4 + n * 0.4, 6 + n * 0.4); words(170, 230, x, y - 4, m, now + n * 0.2, WARM, { n: 7, bend: -18 }); person(x, y, 7, now + n, m, 0.5 + 0.5 * m); }); // 看不见的灵吹到人这里，人就开口作见证
    },
    three({ s, now }) {
      const H = 176; land(H, 0.7); const k = ramp(s, -1.2, 4.6), m = ramp(s, 3.8, 7.2); god(330, 236, 190 * m + 1, now, m); flow([[-90, 192], [60, 182], [236, 238]], 12, 9, k, BLUE, now); flow([[-90, 280], [60, 284], [236, 244]], 12, 9, k, RED, now); flow([[-40, 20], [80, 190], [236, 241]], 14, 9, k, WARM, now); haze(330, 240, 150 * m + 1, 40 * m + 1, 1.3 * m); if (m > 0) flow([[226, 241], [400, 244], [R, 244]], 10, 20, m, WARM, now); // 三样汇成一道，说的是同一件事
      [[286, 208], [322, 200], [358, 208], [300, 276], [344, 276]].forEach(([x, y], n) => person(x, y, 7, now + n, m, 0.5 + 0.5 * m));
    },
    gate({ s, now }) {
      const H = 212, k = ramp(s, 3, 7.4); land(H, 0.7); god(200, 40, 90 + 330 * k, now, k); for (const [a, b] of [[L, 96], [214, R]]) { shape([[a, H + 14], [a, 134], [b, 134], [b, H + 14]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.5); for (let c = 0; c < 5; c++) for (let x = a + (c % 2) * 14; x < b - 8; x += 28) { g.beginPath(); g.roundRect(x + 1, 138 + c * 17, Math.min(26, b - x - 2), 15, 3); fill((x + c) % 3 ? '#414b69' : '#46506e'); } } shape([[90, 142], [90, 126], [220, 126], [220, 142]]); g.closePath(); fill('#46506e'); ink(STONE, 1, 1.4); seg(96, 144, 214, 144, WOOD, 1, 5); // 城门口：两三个人的话就算数；上帝自己的见证比这更大
      const a = ramp(s, 0, 2); [[104, 238], [206, 238]].forEach(([x, y], n) => { person(x, y, 9, now + n, 0.6); staff(x + (n ? 12 : -12), y + 13, 30); words(x, y - 8, 155, y + 6, a, now + n * 0.3, LAMP, { n: 8, bend: -22, a: 1 - 0.6 * k }); }); [[128, 268], [160, 250], [182, 270]].forEach(([x, y], n) => person(x, y, 6.5, now + n, k, 0.6 + 0.4 * k)); jesus(286, 240, now, ramp(s, 2.6, 4.4), 12); words(210, 50, 284, 226, k, now, WARM, { n: 26, bend: -20, loose: 10, r: 2.8 });
    },
    within({ s, now }) {
      room(now, { FY: 206 }); const k = ramp(s, 0.6, 2.4), m = ramp(s, 2.6, 7); mat(200, 258, 96); jar(80, 228, 38, 1); seg(302, 146, 344, 146, WOOD, 1, 5); lamp(324, 138, now, 1 - k, 1.2); bowl(282, 258, 0.9, 1); dark(0.6 * k * (1 - 0.7 * m)); haze(200, 226, 60 + 270 * m, 50 + 130 * m, 0.3 + 1.2 * m); one(200, 232, LAMP, 14, 1, now); core(200, 232, 14, 0.4 + 0.6 * m); // 灯灭了，屋子反而慢慢亮起来：光在他里面
    },
    refuse({ s, now }) {
      const H = 200; land(H, 0.5); god(100, 60, 230, now, 1); jesus(60, 214, now, 1, 12); words(98, 74, 62, 198, 1, now, WARM, { n: 11, bend: 0, loose: 9, r: 2 }); const k = ramp(s, 0.6, 5.6); gloom(260, 420, 0.7 * k); words(112, 70, 286, 212, 1, now, WARM, { n: 18, bend: -30, loose: 8, r: 2.4 }); for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 30], t = (now * 0.3 + v) % 1; if (k > n / 46) { ell(286 - u * 34 * t, lerp(212, 262, t * t), 2.1, 2.1); fill(`rgba(176,160,140,${0.9 * Math.sin(Math.PI * t)})`); } } liar(304, 224, 12, now, k); words(312, 214, 390, 120, ramp(s, 2.6, 5), now, EVIL, { n: 12, bend: -20, r: 2.3 }); // 话到了他跟前，一句句落在地上
    },
    green({ s, now }) {
      const H = 190, k = ramp(s, 0.4, 7); land(H, 0.8, '#2a2a40'); god(200, 60, 230, now, 1); words(200, 80, 200, 184, 1, now, WARM, { n: 10, bend: 0, loose: 9, r: 2 }); jesus(200, 204, now, 1, 13); for (const [x, y] of [[40, 214], [108, 250], [300, 218], [352, 256], [-90, 240], [500, 236], [250, 268]]) for (const d of [[-14, 5], [10, -6], [16, 5]]) { const c = ramp(k * 520, Math.abs(x - 200), Math.abs(x - 200) + 60); seg(x, y, x + d[0], y + d[1], '150,120,110', 0.7 * (1 - c), 1.1); }
      for (let n = 0; n < 190; n++) { const [u, v, w] = RND[n + 60], x = L + u * (R - L), y = 206 + v * 64, h = ramp(k * 600, Math.hypot(x - 200, (y - 210) * 2), Math.hypot(x - 200, (y - 210) * 2) + 60) * (9 + w * 9); if (h < 1) continue; for (const d of [-1, 0, 1]) seg(x, y, x + d * h * 0.35 + Math.sin(now + x) * 1.2, y - h, LEAF, 0.95, 1.2); if (n % 4 === 0) { ell(x, y - h, 2.1, 2.1); fill(n % 8 ? '#f2dca0' : '#e7a6a0'); } } // 他站的地方起，干裂的地一圈圈活过来
      [[84, 232], [122, 262], [282, 262], [320, 232], [160, 250], [242, 246]].forEach(([x, y], n) => { const h = ramp(k * 600, Math.abs(x - 200) + 50, Math.abs(x - 200) + 150); haze(x, y, 44 * h + 1, 34 * h + 1, h); person(x, y, 8, now + n, h, 0.35 + 0.65 * h); });
    },
    two({ s, now }) {
      const H = 176; sky(0.6); far(H, 0.5); ground(H, '#1a2140'); for (const e of [-1, 1]) for (let m = 0; m < 22; m++) for (const d of [-1, 1]) { const q = m / 21, i = 1 - q, x = 200 + e * (i * i * 26 + 2 * i * q * 80 + q * q * 132), y = i * i * 292 + 2 * i * q * 232 + q * q * 180, w = lerp(26, 4, q); if (e * d < 0 && q < 0.22) continue; ell(x + d * w, y + e * d * w * 0.3, lerp(5, 1.4, q), lerp(3, 1, q)); fill('#5d6788'); } gloom(240, 420, 0.8); const k = cl((s + 0.3) / 7.4), P = (e) => { const i = 1 - k; return [200 + e * (i * i * 38 + 2 * i * k * 86 + k * k * 132), i * i * 262 + 2 * i * k * 226 + k * k * 196]; }; god(66, 150, 60 + 150 * k, now, k); const [a, b] = P(-1), [c, d] = P(1), z = lerp(1, 0.75, k); haze(a, b, 100, 70, 1.4); jesus(a + 14 * z, b - 6, now, 1, 11 * z); person(a - 10 * z, b, 9 * z, now, 1); prints((t) => { const i = 1 - t * k; return [200 - (i * i * 38 + 2 * i * t * k * 86 + (t * k) ** 2 * 132), i * i * 262 + 2 * i * t * k * 226 + (t * k) ** 2 * 196 + 10]; }, k, WARM, 1.1, 0.09); one(c, d, GREY, 9 * z, 0.9 - 0.55 * k, now); // 一边有他同行，一边只有自己
    },
    read({ s, now }) {
      room(now, { FY: 200, door: 40 }); mat(214, 258, 128); lamp(330, 214, now, 1, 1.3); jar(352, 246, 30, 1); sheet(214, 176, 92, 66, 1); haze(214, 176, 110, 70, 1.1, WRITER); person(214, 222, 9, now, 1); [[118, 240], [146, 260], [186, 268], [238, 268], [280, 258], [304, 240]].forEach(([x, y], n) => { const k = ramp(s, 0.2 + n * 0.5, 2 + n * 0.5), h = ramp(s, 1.8 + n * 0.6, 3.8 + n * 0.6); words(214, 190, x, y - 6, k, now + n * 0.2, WRITER, { n: 9, bend: -26, r: 2 }); haze(x, y, 48 * h + 1, 36 * h + 1, 1.1 * h); person(x, y, 8, now + n, h, 0.5 + 0.5 * h); }); // 信读到最后：你们已经有永生
    },
    roof({ s, now }) {
      const H = 236, k = ramp(s, 0, 3), m = ramp(s, 2.6, 7); land(H, 0.6); god(200, lerp(20, 70, m), 160 + 170 * m, now, 0.6 + 0.4 * m); house(200, H + 16, 2.1, now, { stair: 1, lit: 0.5 }); house(-20, H + 6, 1, now, { lit: 0.4 }); house(420, H + 6, 1, now, { lit: 0.4 }); const T = H + 16 - 2.1 * 44; [[150, T - 12], [184, T - 14], [218, T - 13], [250, T - 12]].forEach(([x, y], n) => { words(x, y - 8, 200 + (x - 200) * 0.4, lerp(30, 84, m), k, now + n * 0.3, WARM, { n: 9, bend: 0, loose: 6, r: 2 }); haze(x, y, 44 * m + 1, 30 * m + 1, m); person(x, y, 8, now + n, 0.4 + 0.6 * m); }); // 夜里上房顶祷告；他俯下来听
    },
    morning({ s, now }) {
      const H = 214, k = ramp(s, 0.4, 5.6), d = ramp(s, 3, 5.6); day(0.2 + 0.6 * k); far(H - 4, 0.8); ground(H, '#2a3252'); god(352, lerp(230, 150, k), 60 + 220 * k, now, k); shape([[24, H + 14], [28, 110], [214, 108], [216, H + 14]]); g.closePath(); fill('#39425f'); ink(STONE, 1, 1.8); seg(14, 108, 226, 106, WOOD, 1, 6); shape([[110, H + 12], [111, 146], [168, 146], [168, H + 12]]); g.closePath(); fill('#0a1022'); ink(WOOD, 1, 3); g.save(); g.globalAlpha *= d; haze(140, 196, 40, 50, 1.6); g.restore(); shape([[111, 148], [lerp(167, 120, d), 148 + 5 * d], [lerp(167, 120, d), H + 11 + 7 * d], [111, H + 12]]); g.closePath(); fill('#5a4230'); ink(WOOD, 1, 1.4); // 天亮开门，求的已经放在门口了
      const h = 0.35 + 0.65 * k; fade(h, () => { jar(196, 262, 36, 1); jar(222, 266, 28, 1); cloth(252, 268, 0.9, '#6a4a38', '236,196,150'); loaf(286, 262, 11); loaf(294, 256, 11); bowl(320, 262, 1.1, 1); }); haze(256, 256, 110 * k + 1, 34 * k + 1, k); if (d > 0) fade(d, () => { person(lerp(140, 158, d), lerp(204, 236, d), 9, now, 1); person(lerp(134, 130, d), lerp(208, 240, d), 7, now + 1, 1); });
    },
    mire({ s, now }) {
      const H = 190; land(H, 0.7); const k = ramp(s, 0, 2), m = ramp(s, 2.4, 6.6), u = ramp(s, 3.6, 7.4); god(200, 40, 210, now, 1); for (const [a, b, c, d] of [[190, 240, 40, 13], [232, 246, 62, 20], [286, 242, 54, 17], [330, 250, 34, 11], [262, 258, 60, 13]]) { ell(a, b, c, d); fill('#3a2a2a'); } for (const [a, b, c, d] of [[196, 242, 32, 9], [234, 247, 54, 15], [284, 244, 46, 12], [262, 257, 50, 9]]) { ell(a, b, c, d); fill('#231820'); } for (let n = 0; n < 12; n++) { const [u1, v] = RND[n + 3]; g.beginPath(); g.moveTo(176 + u1 * 140, 230 + v * 32); g.quadraticCurveTo(184 + u1 * 140, 227 + v * 32, 194 + u1 * 140, 230 + v * 32); ink('150,116,100', 0.6, 1.1); }
      const x = lerp(252, 126, u), y = lerp(246, 236, u) - Math.sin(Math.PI * u) * 12; if (m > 0) words(204, 60, x, y - 8, m, now, WARM, { n: 22, bend: -16, loose: 12, r: 2.6, a: 1 - 0.35 * u }); if (u > 0.5) prints((t) => [lerp(168, x + 10, t), 250], 1, CLAY, 1, 0.3); haze(x, y, 70 * u + 1, 50 * u + 1, 1.2 * u); one(x, y + 6 * k * (1 - u), LAMP, 9, 0.75 + 0.25 * u, now); stains(x, y + 6 * k * (1 - u), 9, 0.7 * (1 - u), 5); core(x, y, 9, u); if (u < 0.4) { g.save(); g.globalAlpha *= 1 - u * 2.5; ell(x, y + 14, 22, 8); fill('#231820'); ell(x, y + 7, 20, 3); ink('150,116,100', 0.9, 1.2); g.restore(); }
      person(86, 238, 9, now, 1); words(88, 228, 190, 58, k, now, WARM, { n: 15, bend: -14, r: 2.2 }); // 看见弟兄陷进去，他就祈求；生命就赐下来
    },
    gorge({ s, now }) {
      const H = 184; land(H, 0.5, '#232b4c'); dark(0.12); const z = ramp(s, 3, 6.8); shape([[236, H], [222, 206, 232, 224], [206, 246, 214, 268], [204, 290, 206, 340], [R, 340], [R, H]]); g.closePath(); fill('#02040a'); ink(STONE, 0.7, 1.4); for (let n = 0; n < 9; n++) seg(236 - (n % 3) * 6, 196 + n * 11, 252 + (n % 4) * 9, 202 + n * 12, STONE, 0.3 * (1 - n / 12), 1); shape([[L, 256], [60, 246, 150, 246], [200, 246, 232, 240], [230, 252, 150, 262], [40, 266, L, 280]]); g.closePath(); fill('#2c2e48'); const k = cl(s / 5.4), x = lerp(150, 330, k), y = lerp(236, 262, ramp(x, 214, 330)); prints((t) => [lerp(60, Math.min(x, 214), t), 254], 1, GREY, 1, 0.08); fade(1 - ramp(x, 226, 326), () => liar(x, y, 9, now, 1)); person(lerp(126, 84, z), 232, 9, now, 1); person(lerp(102, 56, z), 246, 7, now, 1); // 有一条路是往死里去的。信里没说那是什么罪，路边的人只站着，没有开口
      gloom(130, 300, 0.75 * z);
    },
    scale({ s, now }) {
      const H = 200; land(H, 0.7, '#20274a'); house(20, H + 4, 1.1, now, { lit: 0.5 }); house(386, H + 4, 1.1, now, { lit: 0.5 }); const k = ramp(s, 2.6, 6.4), t = lerp(0.24, 0, k); seg(122, 262, 124, 138, WOOD, 1, 4.5); seg(278, 262, 276, 138, WOOD, 1, 4.5); shape([[108, 142], [122, 124], [280, 123], [294, 142], [276, 147, 262, 142], [246, 147, 231, 142], [216, 147, 200, 142], [184, 147, 169, 142], [154, 147, 138, 142], [122, 147, 108, 142]]); g.closePath(); fill('#6a4434'); ink(CLAY, 1, 1.3); jar(148, 264, 28, 1); bowl(236, 266, 1.1, 1); bowl(180, 268, 1, 1); seg(200, 144, 200, 168, CLAY, 1, 1.4); at(200, 169, t, () => { seg(-40, 0, 40, 0, WOOD, 1, 3.4); }); for (const e of [-1, 1]) { const x = 200 + e * 38 * Math.cos(t), y = 169 + e * 38 * Math.sin(t); seg(x, y, x - 11, y + 32, STONE, 0.9, 1); seg(x, y, x + 11, y + 32, STONE, 0.9, 1); g.beginPath(); g.moveTo(x - 13, y + 32); g.quadraticCurveTo(x, y + 43, x + 13, y + 32); g.closePath(); fill('#7a5636'); ink(CLAY, 1, 1.3); if (e < 0) { shape([[x - 9, y + 32], [x - 3, y + 23, x + 1, y + 22], [x + 6, y + 25, x + 9, y + 32]]); g.closePath(); fill('#e0b862'); } else rock(x, y + 30, lerp(9.5, 6.5, k), 4, '#5d6788'); } // 摊子上的秤做了手脚：不义就是罪；认了、改正了，秤就平了
      one(92, 240, LAMP, 8, 0.6 + 0.4 * k, now); core(92, 240, 8, k); const x = 306; haze(x, 238, 60 * k + 1, 44 * k + 1, k); one(x, 238, LAMP, 10, 1, now); stains(x, 238, 10, 1 - k, 6); core(x, 238, 10, k); if (k < 1) haze(x - 10, 214, 50, 40, 0.7 * (1 - k), EVIL);
    },
    kept({ s, now }) {
      const H = 200; land(H, 0.5); const k = ramp(s, 0, 3), p = 0.5 + 0.5 * Math.sin(now * 0.9), m = ramp(s, 3.6, 7); shade(lerp(20, 78, k) - 120 * m, 264, 90, lerp(150, 190, k) * (1 - 0.35 * m), now, 1, 2); shade(lerp(390, 322, k) + 120 * m, 264, 90, lerp(160, 200, k) * (1 - 0.35 * m), now, 1, 7); god(200, 226, 70 + 270 * m + 6 * p, now, 0.6 + 0.4 * m); haze(200, 236, 84 + 110 * m, 46 + 44 * m, 1.6); const a = s * 0.9 + 0.5; person(200, 240, 9, now, 1); person(182, 252, 6.5, now, 1); person(219, 252, 6.5, now, 1); jesus(200 + Math.cos(a) * 62, 238 + Math.sin(a) * 20, now, 1, 12); // 他绕着他们走，黑影伸到光边上就停住了
    },
    under({ s, now }) {
      sky(0.7); far(140, 0.6); ground(142, '#171f3c'); [[60, 178, 0.28], [180, 170, 0.26], [306, 180, 0.28], [110, 226, 0.36], [270, 232, 0.38], [-90, 200, 0.34], [-220, 220, 0.4], [480, 196, 0.34], [620, 226, 0.4]].forEach(([x, y, z], n) => village(x, y, z, 1 - 0.8 * ramp(s, 0.4 + (n % 5) * 0.5, 3 + (n % 5) * 0.5), now, n * 0.13)); const k = ramp(s, 0, 6); for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 200], x = L + u * (R - L), y = lerp(-90, 150 + v * 100, k) + Math.sin(now * 0.4 + n) * 5, r = 80 + w * 70, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(62,10,20,${0.5 * k})`); q.addColorStop(1, 'rgba(62,10,20,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
      [[150, 200], [226, 204], [196, 256], [340, 218], [42, 214], [-30, 236], [420, 240], [560, 210], [-160, 206]].forEach(([x, y], n) => { haze(x, y, 34, 26, 1.1); person(x, y, 6, now + n, 1); }); // 整个世界都给盖住了，里面还有一点一点金的
    },
    open({ s, now }) {
      room(now, { FY: 206, door: 330 }); const k = ramp(s, 1.4, 5), j = ramp(s, 0.8, 4); jar(70, 232, 40, 1); jar(100, 238, 32, 1); mat(176, 258, 100); bowl(196, 252, 1, 1); seg(40, 146, 92, 146, WOOD, 1, 5); dark(0.72 * (1 - k)); for (let n = 0; n < 6; n++) haze(306 - n * 46, 214 + n * 6, 90, 54 + n * 5, k * (1.1 - n * 0.14)); haze(330, 176, 60 * k + 1, 90 * k + 1, 1.8 * k); jesus(lerp(332, 272, j), lerp(190, 230, j), now, ramp(s, 0.6, 1.8), 12);
      [[96, 256], [138, 240], [170, 264], [214, 238]].forEach(([x, y], n) => { const h = ramp(s, 2.4 + n * 0.5, 4.8 + n * 0.5), w = (1 - h) * Math.sin(now * 1.4 + n * 2) * 9; haze(x, y, 44 * h + 1, 34 * h + 1, h); person(x + w, y, 8, now + n, h, 0.35 + 0.65 * h); }); // 原来在黑屋里摸索；他来了，门一开，什么都看清了
    },
    inside({ s, now }) {
      const H = 194, k = ramp(s, 0, 6.4); day(0.5 * k); far(H - 2, 0.9); ground(H, '#2a3354'); g.save(); shape([[176, H], [190, 216, 150, 236], [110, 262, 130, 330], [270, 330], [262, 262, 226, 236], [212, 216, 214, H]]); g.closePath(); fill('#2a5590'); ink('190,220,255', 0.8, 1.3); g.restore(); olive(60, H + 16, 1.5, now); olive(340, H + 16, 1.5, now); olive(-90, H + 20, 1.4, now); olive(500, H + 20, 1.4, now); tufts(H + 8, 66, now, 90); god(200, 160, 180 + 460 * k, now, 1); jesus(200, 178, now, 1, 16); haze(200, 220, 400 * k + 1, 110 * k + 1, 0.9 * k); [[96, 262, 150, 202], [50, 240, 118, 218], [304, 262, 250, 202], [352, 240, 282, 218], [-40, 262, 84, 240], [440, 262, 316, 240]].forEach(([a, b, c, d], n) => { const t = ramp(s, n * 0.35, 4.6 + n * 0.35), x = lerp(a, c, t), y = lerp(b, d, t); prints((q) => [lerp(a, x, q), lerp(b, y, q) + 10], t, WARM, 1, 0.14); person(x, y, 8, now + n, 1); });
    },
    idols({ s, now }) {
      const H = 200; land(H, 0.7); const k = ramp(s, 1, 6.4), c = lerp(1, 0.35, k); god(20, 96, 120 + 180 * k, now, 0.5 + 0.5 * k); jesus(58, 206, now, k, 12); g.save(); g.globalAlpha *= lerp(1, 0.6, k); shape([[258, 262], [260, 222], [374, 222], [376, 262]]); g.closePath(); fill('#46506e'); ink(STONE, 1, 1.5); // 台上是泥塑的牛和刻过的石柱，人手做的；大家转身走开，它们一动不动
      shape([[284, 221], [285, 207], [280, 203, 279, 196], [270, 200, 265, 195], [262, 188, 268, 182], [272, 176, 280, 176], [290, 164, 302, 172], [318, 176, 332, 176], [342, 180, 341, 194], [339, 206, 341, 221], [331, 221], [330, 206], [314, 211, 296, 207], [295, 221]]); g.closePath(); fill('#9a6a3e'); ink(CLAY, c, 1.5); for (const e of [0, 1]) { g.beginPath(); g.moveTo(272 + e * 5, 178); g.quadraticCurveTo(262 + e * 5, 174, 266 + e * 6, 163); ink('236,214,170', c, 2.4); } g.beginPath(); g.moveTo(341, 182); g.quadraticCurveTo(348, 192, 345, 208); ink(CLAY, c, 1.8); ell(273, 185, 1.3, 1.3); fill('#2a1810'); shape([[352, 221], [354, 178], [366, 177], [369, 221]]); g.closePath(); fill('#5d6788'); ink(STONE, c, 1.4); seg(350, 177, 370, 176, STONE, c, 3); for (const y of [186, 196, 206]) seg(356, y, 365, y, PALE, 0.6 * c, 1.1); bowl(272, 266, 0.8, 0.6); g.restore(); if (k < 1) haze(312, 200, 90, 60, 0.7 * (1 - k), '214,150,90');
      [[244, 246, 92, 228], [230, 264, 112, 250], [262, 280, 140, 264], [214, 240, 124, 226], [236, 226, 74, 248]].forEach(([a, b, x1, y1], n) => { const t = ramp(s, 0.8 + n * 0.45, 5 + n * 0.45), x = lerp(a, x1, t), y = lerp(b, y1, t); prints((q) => [lerp(a, x, q), lerp(b, y, q) + 10], t, WARM, 1.1, 0.12); person(x, y, 8, now + n, 0.3 + 0.7 * t); }); one(24, 246, WRITER, 9, 1, now); words(24, 238, 210, 236, 1 - ramp(s, 4, 6), now, WRITER, { n: 14, bend: -30, r: 2 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
