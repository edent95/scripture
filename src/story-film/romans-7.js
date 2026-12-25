// 《罗马书》第 7 章的画面：结松开了；律法像灯，照出贪心；想做的不做；谁能救我。
// 说「我」的那一个一直是同一点橙光（保罗的颜色）；罪 暗红的烟和蛇，律法 石版，上帝与基督 金光。绳子只绑在石头、柱子、船上，不绑在光上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { eden } from './legacy/genesis-2.js';
import { fall } from './legacy/genesis-3.js';
import { CLAY, FAIR, IRON, PAUL, RED, SIN, SOFT, roman } from './romans-1.js';
import { inner } from './romans-2.js';
import { tide } from './romans-5.js';

export const BEATS = [
  { at: '律法管人只在人活着的时候', set: 'bound', dur: 7.5, p: {} },
  { at: '丈夫要是死了', set: 'knot', dur: 8, p: {} },
  { at: '好让你们归于另一位', set: 'vine', dur: 8, p: {} },
  { at: '使我们用灵的新样服事', set: 'letter', dur: 8, p: {} },
  { at: '我就不知道什么是贪心', set: 'covet', dur: 8, p: {} },
  { at: '在他里面生出各样的贪心', set: 'snake', dur: 8, p: {} },
  { at: '从前没有律法的时候', set: 'slain', dur: 8, p: {} },
  { at: '欺骗了他', set: 'bait', dur: 8, p: {} },
  { at: '律法是圣洁的', set: 'holy', dur: 8, p: {} },
  { at: '我却是属肉体的', set: 'sold', dur: 7.5, p: {} },
  { at: '我愿意的，我不去做', set: 'pull', dur: 9, p: {} },
  { at: '愿意行善的心他是有的', set: 'tide', dur: 8, p: {} },
  { at: '我不愿意的恶', set: 'circle', dur: 8, p: {} },
  { at: '做的既然是他不愿意做的', set: 'cellar', dur: 7.5, p: {} },
  { at: '把他掳去', set: 'war', dur: 8, p: {} },
  { at: '谁能救我脱离', set: 'who', dur: 8, p: {} },
  { at: '感谢上帝', set: 'thanks', dur: 8.5, p: {} },
  { at: '用心思服事上帝的律法', set: 'shadow', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const Q = seeded(7129), RND = Array.from({ length: 400 }, () => Q());

const sets = (K0) => {
  const K = roman(K0), { g, at, ell, fill, hills, ink, light, path, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, table, jar, road, flow, tileHouse, tree, house, chain, wallRing, both, far, gloom, ledge, one, step, sun, rock, feet, leaf, grapes, sheep, coins, papyrus, room } = K;
  const { sea, out } = tide(K), { bigLamp } = inner(K), { serpent } = fall({ ...K0, ...eden(K0) });
  /** 石版：有棱角的粗石板，底宽顶窄（不用圆头，免得像墓碑）；(x, y) 正中 */
  const slab = (x, y, k, { tilt = 0, lit = 1, a = 1, c = '#6a6684', glow = 0 } = {}) => fade(a, () => { if (glow) haze(x, y, 80 * k, 0.8 * glow); at(x, y, tilt, () => { g.scale(k, k); const P = [[-25, 34], [-21, -33], [-7, -31], [14, -34], [19, -29], [26, 33], [6, 35]]; poly(P.map(([u, v]) => [u + 4, v + 3]), '#39344e', PALE, 0.6, 1); poly(P, c, '232,226,248', 1, 1.4); for (let r = 0; r < 6; r++) for (let n = 0; n < 4; n++) { const u = -15 + n * 8.2, v = -22 + r * 9; if (r * 4 + n < 24 * lit) { path([[u, v], [u + 2.4, v + 3], [u + 5.4, v + ((n + r) % 3) * 1.6 - 0.6]]); ink(FAIR, 1, 1.1); } } seg(-22, 20, -16, 28, PALE, 0.5, 0.8); seg(12, -33, 15, -25, PALE, 0.5, 0.8); }); });
  /** 两块并排的石版 */
  const pair = (x, y, k, o = {}) => { slab(x - 26 * k, y, k, { ...o, tilt: -0.05 }); slab(x + 27 * k, y + 1, k, { ...o, tilt: 0.05 }); };
  const ROPE = '206,160,106', rope = (P, w = 4, a = 1) => { path(P); ink('70,46,30', a, w + 2); path(P); ink(ROPE, a, w); };
  /** 说「我」的这一个；gold 变金几成 */
  const I = (x, y, r = 9.6, gold = 0, a = 1) => fade(a, () => both(x, y, r, gold, SOFT, PAUL));
  return {
    bound({ s, now }) {
      const H = 228, k = ramp(s, 2, 5); scene(H, 0.9, 0.5); haze(262, 150, 130, 0.9 * (1 - k)); for (const [x, w, h] of [[196, 26, 15], [236, 30, 19], [284, 32, 17], [328, 24, 14]]) poly([[x - w, H + 2], [x - w * 0.8, H - h], [x + w * 0.3, H - h - 3], [x + w * 0.9, H - h * 0.6], [x + w, H + 2]], '#3a4568', PALE, 0.8, 1.1); pair(262, 164, 1.3, { lit: 1 - 0.85 * k, c: k > 0.5 ? '#44425e' : '#6a6684' }); // 人的光亮着的时候，石版上的字也亮着；人的光熄成空圈，石版上的字就跟着淡了
      flow((t) => [lerp(196, 112, t), lerp(164, 212, t) - Math.sin(Math.PI * t) * 14], now, { n: 8, k: ramp(s, 0, 0.8), a: 1 - k, sp: 0.3 }); haze(104, 214, 70, 0.8 * (1 - k), LAMP); light(104, 218, 12, LAMP, 1 - k); out(104, 218, 13, k); far(now, 0.4);
    },
    knot({ s, now }) {
      const H = 232, k = ramp(s, 3, 6.4), d = ramp(s, 1.6, 3); scene(H, 0.8, 0.4); room(200, H, 300, 176, { now, lit: 0.7, hang: false }); [[74, 220], [102, 232], [300, 232], [328, 220]].forEach(([x, y]) => light(x, y, 7, LAMP, 0.95)); table(200, 176, 210, H - 176); // 听信的屋子里，桌上两根绳子打着一个结；旁边的灯灭了，结自己松开了
      lamp(296, 118, 0.95, now, 1 - d); box(276, 124, 44, 6, '#5a3d26', CLAY, 1, 1.2); if (d > 0) for (let n = 0; n < 4; n++) { const t = (now * 0.2 + n / 4) % 1; ell(274 + Math.sin(t * 6) * 4, 110 - t * 30, 2 + t * 3, 2 + t * 2.4); fill(`rgba(${PALE},${0.4 * d * (1 - t)})`); } const o = 40 * k; for (const [e, c] of [[-1, '214,168,110'], [1, '150,190,224']]) { g.save(); g.translate(180, 168); g.scale(1.3, 1.3); g.translate(-180, -168); g.beginPath(); g.moveTo(180 + e * 66, 162); g.bezierCurveTo(180 + e * (34 + o * 0.5), 176 - 8 * k, 180 + e * 24 * (1 - k) + e * o, 126 + 32 * k, 180 - e * 12 * (1 - k) + e * o * 0.8, 138 + 18 * k); g.bezierCurveTo(180 - e * 26 * (1 - k) + e * o * 0.5, 146 + 14 * k, 180 - e * 6 * (1 - k) + e * o * 0.5, 170, 180 + e * 18 * (1 - k) + e * o * 0.3, 164 - 14 * (1 - k)); ink('40,28,24', 1, 10); ink(c, 1, 6.6); g.restore(); } haze(180, 156, 60, 0.7 * k);
    },
    vine({ s, now }) {
      const H = 228, k = ramp(s, 1.4, 4), d = ramp(s, 3.6, 7.2); scene(H, 1, 0.6); for (const x of [30, 112]) seg(x, H, x, 124, '120,110,130', 1, 5.4); seg(18, 128, 90, 130, '120,110,130', 1, 4.4); seg(24, 168, 60, 172, '120,110,130', 1, 4); seg(84, 166, 120, 160, '120,110,130', 1, 4); gloom(76, 130, 60, 0.6, now); for (const x of [208, 284, 360]) seg(x, H, x, 98, '176,124,76', 1, 5.4); seg(196, 104, 374, 104, '176,124,76', 1, 5); seg(202, 160, 366, 160, '176,124,76', 1, 4); sun(284, 46, 15, now, 0.4 + 0.6 * d); haze(284, 130, 130, 0.9 * d); // 一枝葡萄从枯死的架子上松开，搭到另一边亮着的架子上，结满了果子
      const P = []; for (let n = 0; n <= 30; n++) { const t = n / 30, ax = 180 - 104 * Math.sin(t * Math.PI * 0.5), ay = H + 4 - 104 * t + Math.sin(t * 9) * 5, bx = 180 + 176 * Math.pow(t, 1.1), by = H + 4 - 126 * Math.sin(Math.min(1, t * 1.5) * Math.PI * 0.5) + Math.sin(t * 11) * 4; P.push([lerp(ax, bx, k), lerp(ay, by, k)]); } path(P); ink('60,44,34', 1, 7); path(P); ink('176,130,84', 1, 4.4); for (let n = 6; n <= 30; n += 2) { const [x, y] = P[n]; leaf(x, y, n % 4 ? -0.9 : 0.8, 1 + 0.35 * d, d > 0.2 ? '150,214,140' : '120,140,100', 1); } for (let n = 0; n < 5; n++) { const [x, y] = P[17 + n * 3]; fade(ramp(d, n * 0.12, n * 0.12 + 0.4), () => grapes(x, y + 5, 1.15)); } [[330, 240], [362, 246], [240, 246]].forEach(([x, y]) => both(x, y, 7.4, d));
    },
    letter({ s, now }) {
      const H = 232, k = ramp(s, 0.8, 4), d = ramp(s, 3, 7); scene(H, 0.7, 0.4); for (const [i, P] of [[-1, [[-80, -90], [4, -90], [-8, -30], [6, 4], [-80, 14]]], [1, [[4, -90], [80, -90], [80, -4], [6, 4], [-8, -30]]], [0, [[-80, 14], [6, 4], [80, -4], [80, 90], [-80, 90]]]]) { const q = k * k, dy = i ? 34 * q : 8 * q; at(92 + i * 40 * q, 164 + dy, i * 0.75 * q, () => { g.save(); path(P); g.closePath(); g.clip(); slab(0, 0, 1.6, { lit: 1, a: 1 - 0.35 * k }); g.restore(); }); } for (let n = 0; n < 9; n++) { ell(44 + n * 12, 240 + (n % 3) * 4, 3.4 * k, 2.2 * k); fill('#6a6684'); ink(PALE, 0.8 * k, 0.8); } bigLamp(262, 200, 1.02, now, 0.12 + 0.88 * d, d); [[196, 246], [226, 252], [330, 252], [366, 244]].forEach(([x, y]) => both(x, y, 7.4, d)); // 旧石版一块块碎落下来；旁边的灯火升起来，新的字写在火光里
    },
    covet({ s, now }) {
      const H = 228, k = ramp(s, 2, 5.4), w = ramp(s, 0.2, 1.8); scene(H, 0.8, 0.5); tileHouse(340, H, 104, 78, 0.9); jar(278, H, 30, 1); jar(262, H, 22, 1); sheep(300, 246, 0.9, now, 0, 1); sheep(346, 250, 0.9, now, 2, 0); box(196, 166, 18, H - 166, '#26335a', PALE, 1, 1.6); for (let r = 1; r < 4; r++) seg(196, 166 + r * 15, 214, 166 + r * 15, PALE, 0.4, 1); // 他隔着墙，一直望着邻居家；石版一亮，才照出他伸到墙那边去的，是一片暗红
      haze(82, 110, 140, 0.95 * k); slab(82, 118, 1.3, { lit: 1, a: 0.25 + 0.75 * k, glow: 0.5 * k }); const x = lerp(110, 172, w); I(x, 214); for (let m = 0; m < 5; m++) { const t = (now * 0.12 + m / 5) % 1; gloom(lerp(x, 330, t), lerp(206, 200, t) - Math.sin(Math.PI * t) * 66, 24 + 12 * t, 0.9 * k * Math.sin(Math.PI * t), now + m); } gloom(x, 212, 40, 0.8 * k, now); for (let n = 0; n < 3; n++) gloom(280 + n * 32, 226, 40, 0.5 * k, now + n);
    },
    snake({ s, now }) {
      const H = 224, k = ramp(s, 0.4, 2), d = ramp(s, 1.8, 6.4); scene(H, 0.7, 0.4); haze(196, 120, 150, 0.8 * k); slab(196, lerp(60, 156, k), 1.9, { lit: 1 }); gloom(230, 236, 80, 0.7 * d, now); // 石版一立下来，底下盘着的蛇就醒了，从石版后面立起来
      serpent(300, H + 6, 20 + 96 * d, 1 - d, now, -1, 1); I(80, 216); for (let n = 0; n < 4; n++) { const t = (now * 0.16 + n / 4) % 1; gloom(lerp(280, 86, t), lerp(170, 208, t) - Math.sin(Math.PI * t) * 30, 26, 0.85 * d * Math.sin(Math.PI * t), now + n); }
    },
    slain({ s, now }) {
      const H = 228, a = ramp(s, 1.8, 3.4), d = ramp(s, 3.4, 6.6); sky(1 - 0.5 * a); hills(H - 14, L, R, 0.8); ground(H); haze(140, 190, 120 * (1 - d) + 1, 0.9 * (1 - d)); tree(48, H + 2, 96, now); haze(290, 110, 100, 0.7 * a); pair(290, lerp(-90, 110, a), 1.2, { lit: 1 }); // 他本来活得自在；石版一落下来，暗红的烟从地里冒起，他的光熄成了空圈
      for (let n = 0; n < 6; n++) gloom(70 + n * 30, lerp(300, 214, d) + (n % 2) * 14, 60, 0.9 * d, now + n); const x = 140 + Math.sin(now * 1.4) * 12 * (1 - a); fade(1 - d, () => I(x, 214 - Math.abs(Math.sin(now * 2.6)) * 9 * (1 - a), 11)); out(140, 214, 12, d);
    },
    bait({ s, now }) {
      const H = 210, k = ramp(s, 1.2, 4), f = ramp(s, 4, 5.2); scene(H, 0.8, 0.5); poly([[L, H], [206, H], [214, 266], [326, 266], [334, H], [R, H], [R, 420], [L, 420]], '#1b2546', PALE, 1, 1.6); g.fillStyle = '#05070f'; g.beginPath(); g.moveTo(207, H + 1); g.lineTo(214, 266); g.lineTo(326, 266); g.lineTo(333, H + 1); g.closePath(); g.fill(); gloom(270, 252, 50, 0.95, now); // 坑上盖着枝叶，上面摆着一颗亮晶晶的果子；他走过去，枝叶塌了，连人带果子掉进坑里
      for (let n = 0; n < 26; n++) { const x = 208 + n * 4.9, q = f * (0.6 + RND[n] * 0.4), y = lerp(H - 3 + (n % 3) * 2, 244 + RND[n + 40] * 18, q); leaf(x, y, (n % 2 ? 0.2 : 2.9) + q * 3, 1.05, '150,180,110', 1); } for (let n = 0; n < 5; n++) at(218 + n * 26, lerp(H - 1, 256, f), 0.06 + f * (n - 2) * 0.4, () => seg(-24, 0, 24, 0, '150,104,64', 1, 2.6)); const X = 276, fy = lerp(H - 16, 246, f); haze(X, fy, 40, 0.95 * (1 - f)); ell(X, fy, 8, 8); fill('#c8405a'); ink('255,190,170', 1, 1.6); seg(X, fy - 8, X + 4, fy - 15, '150,190,130', 1, 2); feet(60, lerp(60, 226, k), H + 8, k > 0.02 ? 1 : 0, 0.7, PAUL); I(lerp(60, 246, k), lerp(H - 12, 240, f) - step(now, k > 0 && k < 1), 9.6, 0, 1 - 0.55 * f);
    },
    holy({ s, now }) {
      const H = 232, k = ramp(s, 0.4, 3), d = ramp(s, 3.6, 7); scene(H, 0.8, 0.4); haze(200, 90, 130 + 70 * d, 0.95); slab(166, 104, 1.45, { tilt: -0.04, lit: 1, glow: 0.7 * d }); slab(238, 103, 1.45, { tilt: 0.04, lit: 1, glow: 0.7 * d }); // 暗红的烟扑上来，沾不脏石版，一碰到光就散了；石版照样干净，烟自己倒露了相
      for (let n = 0; n < 9; n++) { const t = (now * 0.13 + n / 9) % 1, a = Math.PI * (0.12 + 0.76 * (n / 8)); gloom(200 + Math.cos(a) * lerp(230, 104, t), 110 + Math.sin(a) * lerp(170, 78, t), 46, 0.95 * k * (1 - 0.75 * d) * Math.sin(Math.PI * t), now + n); } for (let n = 0; n < 8; n++) gloom(-20 + n * 62, 250, 62, 0.8 * k, now + n); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU + now * 0.1; light(202 + Math.cos(a) * (96 + 16 * d), 104 + Math.sin(a) * (70 + 8 * d), 2.4, GOLD, d * 0.9); } out(200, 238, 11, 1);
    },
    sold({ s, now }) {
      const H = 230, k = ramp(s, 0.4, 3.4), d = ramp(s, 3.4, 5.4); scene(H, 0.7, 0.5); gloom(330, 160, 120, 0.95, now); box(96, 194, 130, H - 194, '#26335a', PALE, 1, 1.7); box(88, 184, 146, 11, '#2d3c6a', PALE, 1, 1.4); box(110, 82, 14, 102, '#4a3428', CLAY, 1, 1.7); ell(117, 104, 7, 7); ink(IRON, 1, 3); chain(117, 110, 176, 182, 26, { w: 2.4 }); table(320, 188, 110, H - 184); // 他站在卖人的石台上，柱子上拖着铁链；那一头，黑手里的钱一枚枚数到桌上，成交了
      for (let n = 0; n < 9; n++) { const q = cl(k * 9 - n), x = 286 + (n % 3) * 30 + (RND[n] - 0.5) * 12, y = 183 - Math.floor(n / 3) * 6; fade(q, () => { ell(x, lerp(y - 40, y, ease(q)), 11, 4.4); fill('#a8843e'); ink('255,226,158', 1, 1.4); }); } gloom(180, 172, 60, 0.95 * d, now); I(180, 170, 10.6, 0, 1 - 0.45 * d); for (let n = 0; n < 4; n++) { const t = (now * 0.2 + n / 4) % 1; gloom(lerp(320, 190, t), lerp(160, 168, t) - Math.sin(Math.PI * t) * 24, 26, 0.9 * d * Math.sin(Math.PI * t), now + n); }
    },
    pull({ s, now }) {
      const H = 220, w = Math.sin(now * 1.8) * 5, k = ramp(s, 0.4, 2.2), d = ramp(s, 3, 7.4); scene(H, 0.9, 0.5); tileHouse(364, H, 74, 56, 0.7); sun(364, 86, 15, now, 1); haze(364, 150, 100, 0.8); ell(26, 246, 78, 22); fill('#0b0710'); ink(SIN, 0.9, 1.7); gloom(26, 226, 90, 0.95, now); // 一块大石头，两根绳子：他拼命往亮的那边拉，石头却一寸一寸滑向黑坑
      const x = 212 + 26 * k - 156 * d + w * (1 - 0.6 * d); rock(x, 248 + 8 * d, 76, 52); seg(x + 60, 252, 240, 252, PALE, 0.5 * d, 1.6); seg(x + 52, 256, 232, 257, PALE, 0.4 * d, 1.4); rope([[x - 32, 228 + 8 * d], [lerp(x - 32, 20, 0.5), 226 + 6 * (1 - d)], [12, 240]], 4.4); rope([[x + 32, 226], [(x + 330) / 2 + 10, 216 - w * 0.5], [326, 206]], 4.4); box(322, 192, 10, 30, '#6a4a30', CLAY, 1, 1.4); for (let n = 0; n < 5; n++) gloom(30 + n * 5, 236, 26, 0.9, now + n * 2); const px = lerp(x + 74, x + 66, d); I(px, 206 - Math.abs(w) * 0.3, 10.4); flow((t) => [lerp(px, 350, t), lerp(200, 104, t) - Math.sin(Math.PI * t) * 10], now, { n: 9, c: PAUL, sp: 0.3, a: 0.95 }); if (d > 0 && d < 1) for (let n = 0; n < 5; n++) { const t = (now * 1.4 + n / 5) % 1; ell(x + 36 + t * 24, 250 - Math.sin(Math.PI * t) * 8, 2.4 + t * 3, 2); fill(`rgba(${PALE},${0.6 * (1 - t)})`); }
    },
    tide({ s, now }) {
      const W = 196, k = ramp(s, 0.2, 2.6), d = ramp(s, 2.8, 7); sky(0.8); hills(W - 14, 250, R, 0.9); poly([[300, W + 30], [318, W - 8], [R, W - 8], [R, W + 30]], '#26335a', PALE, 1, 1.5); tileHouse(352, W - 8, 60, 44, 1); lamp(320, W - 16, 0.8, now); haze(340, 160, 110, 0.9); gloom(-10, 150, 130, 0.95, now); sea(W, now, { amp: 1.5 }); // 他划着船，港口就在眼前；水底下一股流，又把船拖回黑的那边
      for (let n = 0; n < 11; n++) { const t = (now * 0.2 + n / 11) % 1, x = lerp(330, -20, t), y = W + 26 + (n % 4) * 15; seg(x, y, x - 34, y + 2, RED, 0.85 * Math.sin(Math.PI * t) * (0.3 + 0.7 * d), 2.4); } const x = 150 + 90 * k - 170 * d; at(x, W - 6 + Math.sin(now * 1.6) * 4, Math.sin(now * 1.6) * 0.07 - 0.1 * d, () => { poly([[-46, -13], [-36, 10], [34, 10], [48, -16], [38, -8], [-36, -8]], '#5a3d26', CLAY, 1, 1.8); const o = Math.sin(now * 3.4) * 0.5; at(10, -8, 0.6 + o * 0.6, () => { seg(0, -22, 0, 34, '176,124,76', 1, 3.4); ell(0, 38, 5, 10); fill('#8a6038'); ink(CLAY, 1, 1.2); }); I(-6, -20, 9.4); }); flow((t) => [lerp(x, 336, t), lerp(W - 30, 150, t) - Math.sin(Math.PI * t) * 26], now, { n: 8, c: PAUL, sp: 0.28, a: 0.8 });
    },
    circle({ s, now }) {
      const k = cl(s / 7); sky(0.9); hills(146, L, R, 0.7); ground(148, 0.4); sun(320, 92, 15, now, 1); haze(320, 130, 90, 0.8); gloom(66, 236, 80, 0.95, now); ell(60, 252, 62, 17); fill('#0b0710'); ink(SIN, 0.9, 1.5); // 他朝着亮处出发，脚印绕了一个大圈，又回到同一个黑坑边
      const F = (t) => { const a = lerp(2.75, 2.75 + TAU * 0.97, t); return [206 + Math.cos(a) * 118 * (1 - 0.14 * t) + 4, 214 + Math.sin(a) * 42 * (1 - 0.1 * t)]; }; for (let n = 0; n < 64; n++) { const t = n / 64; if (t > k) break; const [x, y] = F(t); ell(x, y + (n % 2 ? 4 : -4), 4, 2); fill(`rgba(${t > 0.55 ? RED : PAUL},0.95)`); } const [x, y] = F(k); gloom(x, y, 34, 0.8 * ramp(k, 0.5, 1), now); I(x, y - 12 - step(now, k < 1), 9.6); flow((t) => [lerp(x, 312, t), lerp(y - 16, 104, t)], now, { n: 6, c: PAUL, a: 0.75, sp: 0.3 });
    },
    cellar({ s, now }) {
      const H = 168, k = ramp(s, 0.6, 3.6), d = ramp(s, 3, 6.6); scene(H, 0.9, 0.5); g.fillStyle = '#17203c'; g.fillRect(L, H, R - L, 300); seg(L, H, R, H, PALE, 0.8, 1.5); box(100, 74, 200, H - 74, '#2a2136', CLAY, 1, 2); box(90, 64, 220, 11, '#5e382c', CLAY, 1, 1.6); lamp(262, 124, 0.9, now, 1 - 0.7 * d); table(260, 128, 50, 40); I(168, 156); // 屋里点着灯，看着好好的；地板底下的窖里，却住着别的东西，暗红的烟从缝里钻上来
      box(116, H + 8, 168, 102, '#05070f', CLAY, 1, 1.8); fade(k, () => { gloom(200, 240, 100, 0.95, now); serpent(236, 268, 34 + 30 * d, 0.7 - 0.5 * d, now, -1, 0.9); }); box(100, H, 200, 8, '#6a4a30', CLAY, 1, 1.3); for (const x of [140, 200, 256]) { seg(x, H, x, H + 8, '10,8,14', 1, 4); for (let m = 0; m < 3; m++) { const t = (now * 0.2 + m / 3) % 1; gloom(x + Math.sin(t * 6 + x) * 8, H - t * 66, 14 + 18 * t, 0.9 * d * (1 - t), now + m); } }
    },
    war({ s, now }) {
      const H = 224, k = ramp(s, 0, 2.6), d = ramp(s, 3.6, 7.4); scene(H, 0.8, 0.5); slab(352, 150, 1.1, { lit: 1 }); haze(352, 150, 90, 0.95 * (1 - 0.3 * d)); ledge(352, H, 80, 42); poly([[L, H], [L, 96], [20, 96], [20, 118], [60, 118], [60, H]], '#2a141c', RED, 1, 1.8); g.fillStyle = '#05060d'; g.fillRect(26, 160, 28, H - 160); gloom(20, 150, 90, 0.9, now); // 金的一队护着他，红的一队压上来；打到最后，他还是给掳进了红的门里
      const f = lerp(200, 206, k) - 0 * d; for (let n = 0; n < 9; n++) { const y = 222 + RND[n + 9] * 38, j = Math.sin(now * 5 + n * 2) * 6; const gx = lerp(330, 226, k) + RND[n] * 76 + 40 * d + j, rx = lerp(60, 176, k) - RND[n + 20] * 80 + 34 * d * (n % 2) + j; light(gx, y, 6, GOLD, 1 - 0.35 * d); one(rx - 20 * d, y, RED, 6, 1, 0.3); if (d < 0.6 && n % 3 === 0) haze(f + (n - 4) * 3, y - 4, 18, (0.5 + 0.5 * Math.sin(now * 9 + n)) * k); } const x = lerp(268, 42, d); gloom(x, 206, 50, 0.9 * d, now); I(x, 204 - Math.sin(Math.PI * d) * 14, 10); flow((t) => [lerp(x, 344, t), lerp(200, 160, t) - Math.sin(Math.PI * t) * 24], now, { n: 8, c: PAUL, a: 0.8, sp: 0.3 });
    },
    who({ s, now }) {
      const k = ramp(s, 0.6, 5); sky(0.7); poly([[L, 40], [130, 40], [150, 60], [138, 130], [148, 210], [136, 272], [264, 272], [252, 200], [264, 120], [250, 60], [270, 40], [R, 40], [R, 420], [L, 420]], '#17203c', PALE, 0.95, 1.8); g.fillStyle = '#04060d'; g.beginPath(); g.moveTo(140, 42); g.lineTo(150, 60); g.lineTo(138, 130); g.lineTo(148, 210); g.lineTo(136, 272); g.lineTo(264, 272); g.lineTo(252, 200); g.lineTo(264, 120); g.lineTo(250, 60); g.lineTo(260, 42); g.closePath(); g.fill(); for (let n = 0; n < 30; n++) { const e = n % 2, x = e ? 276 + RND[n] * 160 : 124 - RND[n] * 160, y = 60 + RND[n + 40] * 200; seg(x, y, x + 12, y + 3, PALE, 0.25, 1.1); } // 深井一样的坑底，只剩他一点弱光；喊声一声一声往上去
      for (let n = 0; n < 4; n++) gloom(172 + n * 18, 254 - 30 * k * (n % 2), 34, 0.85, now + n); I(200, 254, 10.4, 0, 1 - 0.25 * k); for (let n = 0; n < 34; n++) { const t = (now * 0.17 + RND[n]) % 1; if (t < k) light(200 + (RND[n + 40] - 0.5) * (12 + 84 * t), 242 - t * 176, 2.9 - 1.5 * t, PAUL, 1 - t); }
    },
    thanks({ s, now }) {
      const k = ramp(s, 0.2, 2.6), d = ramp(s, 2.4, 6.6); sky(1 - 0.7 * k); dawn(0.8 * k); haze(200, 20, 300, 0.95 * k); poly([[L, 118], [130, 118], [150, 138], [140, 190], [146, 236], [136, 282], [264, 282], [254, 232], [262, 180], [250, 138], [270, 118], [R, 118], [R, 420], [L, 420]], '#1f2c50', PALE, 0.95, 1.8); { const G = g.createLinearGradient(0, 118, 0, 282); G.addColorStop(0, `rgba(255,224,150,${0.95 * k})`); G.addColorStop(1, `rgba(200,130,60,${0.75 * d})`); g.beginPath(); g.moveTo(134, 119); g.lineTo(150, 138); g.lineTo(140, 190); g.lineTo(146, 236); g.lineTo(136, 282); g.lineTo(264, 282); g.lineTo(254, 232); g.lineTo(262, 180); g.lineTo(250, 138); g.lineTo(266, 119); g.closePath(); fill('#04060d'); fill(G); } for (let n = 0; n < 4; n++) gloom(172 + n * 18, 262, 34, 0.9 * (1 - d), now + n); // 大光照进坑里，一直照到底；他升上来，站在坑口外面，整个人都亮了
      sun(200, 54, 21, now, k, 1.4); const y = lerp(262, 104, ramp(s, 2.6, 5.4)), x = lerp(200, 304, ramp(s, 5, 6.8)); flow((t) => [200 + Math.sin(t * 8) * 12, lerp(80, 262, t)], now, { n: 14, k, sp: 0.35, r: 2.6 }); haze(x, y, 90 * d, 0.9 * d); I(x, y, 10.4 + 2 * d, d); [[330, 106], [356, 104], [382, 106], [60, 106], [88, 104]].forEach(([X, Y], n) => both(X, Y, 7.2, ramp(d, 0.4 + n * 0.08, 0.7 + n * 0.08)));
    },
    shadow({ s, now }) {
      const H = 196, k = ramp(s, 0.6, 6); sky(0.9); hills(H - 14, L, R, 0.7); ground(H - 4, 0.5); sun(96, 66, 19, now, 1); haze(96, 100, 170, 0.9); slab(44, 158, 0.95, { lit: 1 }); const x = 150; // 他站在光里，越来越亮；身后那块石头却还给绳子拉着，慢慢滑向黑坑
      ell(374, 244, 66, 19); fill('#0b0710'); ink(SIN, 0.9, 1.6); gloom(376, 220, 86, 0.5 + 0.45 * k, now); const rx = lerp(232, 312, k); rock(rx, 250, 62, 44); rope([[rx + 26, 230], [(rx + 390) / 2, 230 + 8 * (1 - k)], [388, 238]], 4.4); for (let n = 0; n < 4; n++) gloom(372 + n * 8, 238, 24, 0.9, now + n * 2); if (k > 0.02) seg(214, 253, rx - 34, 254, PALE, 0.5, 1.5); flow((t) => [lerp(104, x - 8, t), lerp(84, 212, t)], now, { n: 9, k: ramp(s, 0, 1), sp: 0.3 }); haze(x, 218, 60, 0.8); I(x, 218, 11.4, 0.75 * ramp(s, 0.4, 3)); far(now, 0.35);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
