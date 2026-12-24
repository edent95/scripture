// 《罗马书》第 3 章的画面：上帝的信实；人人都偏离了；但是现在，光从律法以外升起来；白白地；哪里还能夸口。
// 光色照第 1、2 章：众人 蓝白，外族人 淡绿，夸口的人 淡紫，上帝与基督 金光，罪 暗红的烟。十字架上没有人。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, FAIR, IRON, RED, SIN, SOFT, roman, scatter } from './romans-1.js';
import { NATION, YOU, inner } from './romans-2.js';

export const BEATS = [
  { at: '上帝的话交托给了他们', set: 'entrust', dur: 7.5, p: {} },
  { at: '难道他们的不信', set: 'faithful', dur: 7.5, p: {} },
  { at: '人人都是说谎的', set: 'plumb', dur: 7.5, p: {} },
  { at: '上帝怎么审判世界呢', set: 'contrast', dur: 8, p: {} },
  { at: '我们作恶吧', set: 'evil', dur: 8, p: {} },
  { at: '全都在罪', set: 'under', dur: 7.5, p: {} },
  { at: '人人都偏离了', set: 'astray', dur: 8, p: {} },
  { at: '敞开的坟墓', set: 'throat', dur: 7.5, p: {} },
  { at: '平安的路他们不认识', set: 'feet', dur: 8, p: {} },
  { at: '每一张口都闭上', set: 'silent', dur: 7.5, p: {} },
  { at: '借着律法，人才认识罪', set: 'expose', dur: 8, p: {} },
  { at: '但是现在', set: 'now', dur: 9, p: {} },
  { at: '够不上上帝的荣耀', set: 'short', dur: 8, p: {} },
  { at: '救赎，白白地被称为义', set: 'free', dur: 8, p: {} },
  { at: '上帝摆出他来', set: 'mercy', dur: 8, p: {} },
  { at: '这是出于上帝的忍耐', set: 'patience', dur: 8, p: {} },
  { at: '哪里还能夸口呢', set: 'boast', dur: 8, p: {} },
  { at: '人被称为义是因着信', set: 'bowl', dur: 7.5, p: {} },
  { at: '既然上帝只有一位', set: 'onegod', dur: 8, p: {} },
  { at: '我们反而是确立律法', set: 'uphold', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const RND = (() => { const q = seeded(3301); return Array.from({ length: 300 }, () => q()); })();
const HOST = scatter(34, -130, 530, 214, 258, 91, 27);

const sets = (K0) => {
  const K = roman(K0), { g, at, ell, fill, hills, ink, jar, light, moon, path, seg, sky, dawn, haze, ground, scene, fade, poly, box, lamp, people, rays, feet, papyrus, road, flow, tileHouse, wallRing, chain, cross, both, far, gloom, ledge, one, slab, step, sun, tomb, tree, house, wheat, letter } = K;
  const { heap, flint } = inner(K);
  /** 一段砖墙，一块块往上垒 */
  const pile = (x, y, n, w = 34, c = '#2b3a68') => { for (let r = 0; r < Math.floor(n); r++) { box(x - w / 2 + (r % 2 ? 2 : -2), y - 13 - r * 13, w, 13, c, PALE, 1, 1.2); seg(x + (r % 2 ? 5 : -5), y - 13 - r * 13, x + (r % 2 ? 5 : -5), y - r * 13, PALE, 0.45, 0.9); } };
  /** 一株荆棘 */
  const thorn = (x, y, h) => { if (h < 1) return; for (const [e, u] of [[-1, 0.6], [1, 0.75], [-0.3, 1]]) { const X = x + e * h * 0.5, Y = y - h * u; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * h * 0.06, y - h * u * 0.7, X, Y); ink('190,120,110', 1, 1.9); for (let n = 1; n < 5; n++) { const t = n / 5, a = lerp(x, X, t * t), b = lerp(y, Y, t); seg(a, b, a + (n % 2 ? 6 : -6), b - 4, '214,140,126', 1, 1.3); } } };
  return {
    entrust({ s, now }) {
      const H = 232, k = ramp(s, 0.6, 3.6), c = ramp(s, 3.4, 6.6); scene(H, 1, 0.6); sun(200, 44, 16, now, 1); const y = lerp(66, 158, k); haze(200, y, 120, 0.7); papyrus(200, y, lerp(60, 150, k), 60, { open: ramp(s, 1.6, 4), cols: 3 }); // 书卷从光里交下来，这一边的人一个个接住，围着守着它
      flow((t) => [200 + Math.sin(t * 7) * 12, lerp(60, 140, t)], now, { n: 8, k: ramp(s, 0, 1), sp: 0.3 }); house(24, H, 74, 58, 0.5); house(376, H, 74, 58, 0.5); house(-80, H, 90, 66, 0.5); house(480, H, 90, 66, 0.5); [[88, 226], [116, 240], [148, 220], [180, 238], [220, 238], [252, 220], [284, 240], [312, 226]].forEach(([x, Y], n) => both(lerp(x + (x < 200 ? -26 : 26), x, k), Y, 7, ramp(c, n * 0.08, n * 0.08 + 0.4)));
    },
    faithful({ s, now }) {
      const H = 230, k = ramp(s, 0.6, 4); scene(H, 0.9 - 0.3 * k, 0.5); ledge(200, H, 74, 58); haze(182, 140, 210, 0.9); // 人的光一点点暗下去，中间那盏灯没有变小，照样照着他们
      [[40, 238], [74, 222], [108, 244], [142, 230], [258, 232], [290, 244], [324, 222], [360, 240]].forEach(([x, y], n) => { const q = n % 4 === 1 ? 0 : ramp(s, 0.6 + n * 0.35, 1.8 + n * 0.35); light(x, y, 7, LAMP, 1 - 0.8 * q); flow((t) => [lerp(180 + (x > 200 ? 60 : -14), x, t), lerp(142, y - 6, t) - Math.sin(Math.PI * t) * 18], now, { n: 5, k: ramp(s, 3, 6), sp: 0.24, ph: n * 0.17 }); }); lamp(210, 165, 1.7, now, 1); far(now, 0.4);
    },
    plumb({ s, now }) {
      const H = 232, k = ramp(s, 0.4, 3), w = 1 - ramp(s, 2.4, 4.6); scene(H, 0.9, 0.5); // 一根垂直的线从光里放下来，旁边的墙全都是歪的
      for (const [x, a, n] of [[62, -0.16, 8], [134, 0.13, 10], [270, -0.12, 9], [340, 0.18, 8], [-50, 0.14, 9], [450, -0.15, 9]]) at(x, H, a * lerp(0.4, 1.1, ramp(s, 1.4, 5)), () => pile(0, 0, n, 40)); const S = Math.sin(now * 2) * 10 * w, y = lerp(40, 208, k); sun(200, 30, 13, now, 1); haze(200, 140, 60, 0.5 * k); g.beginPath(); g.moveTo(200, 40); g.lineTo(200 + S, y); ink('255,232,180', 1, 2.4); poly([[193 + S, y], [207 + S, y], [205 + S, y + 13], [200 + S, y + 22], [195 + S, y + 13]], '#8a6a3a', FAIR, 1, 1.6); [[96, 250], [172, 250], [232, 252], [308, 250]].forEach(([x, Y]) => light(x, Y, 6.6, LAMP, 1));
    },
    contrast({ s, now }) {
      const k = ramp(s, 0.2, 3), j = ramp(s, 3.8, 7.4); sky(1 - 0.5 * k + 0.4 * j); hills(176, L, R, 0.6); ground(178, 0.4); sun(200, 74, lerp(9, 18, Math.max(k * 0.7, j)), now, 1); // 烟越黑，光越显眼；可是光没有把烟留着，一处一处照过去，全世界都照到
      for (let n = 0; n < 7; n++) { const x = -40 + n * 80; gloom(x, 196, 74, 0.95 * k * (1 - ramp(j, Math.abs(n - 3) * 0.16, Math.abs(n - 3) * 0.16 + 0.45)), now + n); haze(x, 206, 60, 0.6 * ramp(j, Math.abs(n - 3) * 0.16, Math.abs(n - 3) * 0.16 + 0.45)); } for (const [x, h] of [[30, 0], [112, 1], [290, 1], [372, 0], [-60, 1], [460, 1]]) (h ? tileHouse : house)(x, 220, 58, 42, j); flow((t) => [lerp(200, 40, t), lerp(90, 200, t) - Math.sin(Math.PI * t) * 26], now, { n: 8, k: j, sp: 0.25 }); flow((t) => [lerp(200, 360, t), lerp(90, 200, t) - Math.sin(Math.PI * t) * 26], now, { n: 8, k: j, sp: 0.25, ph: 0.4 }); people([[150, 242, 1], [176, 250, 2], [226, 248, 3], [252, 240, 4]], now, 1, 6);
    },
    evil({ s, now }) {
      const H = 192, a = cl(s / 2.8), k = ramp(s, 2.8, 7); scene(H, 0.9, 0.6); g.fillStyle = '#2a2230'; g.fillRect(L, H, R - L, 300); for (let r = 0; r < 5; r++) seg(L, H + 8 + r * 15, R, H + 8 + r * 15, CLAY, 0.4, 1.3); // 撒下去的是红的种子，盼着收麦子；长出来的全是荆棘
      const x = lerp(20, 380, a); feet(20, x, 254, 1, 0.6, RED); one(x, 214, RED, 9.4); if (a < 1) for (let n = 0; n < 6; n++) { const t = (now * 0.9 + n / 6) % 1; ell(x + 10 + t * 24, 216 + t * t * 26 - Math.sin(Math.PI * t) * 14, 2.4, 2); fill(`rgba(${RED},1)`); } for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const X = 14 + n * 37 + r * 12, Y = H + 20 + r * 17; if (X < x + 10) { ell(X, Y, 2.4, 1.6); fill(`rgba(${RED},0.95)`); } thorn(X, Y, 30 * ramp(k, ((n * 0.618 + r * 0.3) % 1) * 0.5, ((n * 0.618 + r * 0.3) % 1) * 0.5 + 0.5)); } for (let n = 0; n < 12; n++) for (const e of [-1, 1]) thorn(e < 0 ? -30 - n * 34 : 440 + n * 34, H + 30 + (n % 3) * 12, 30 * k);
    },
    under({ s, now }) {
      const H = 218, k = ramp(s, 0.8, 5); scene(H, 0.7, 0.4); house(56, H, 82, 66, 0.8 * (1 - k)); house(136, H, 62, 50, 0.8 * (1 - k)); tileHouse(264, H, 66, 48, 0.8 * (1 - k)); tileHouse(346, H, 82, 60, 0.8 * (1 - k)); house(-50, H, 84, 62, 0); tileHouse(450, H, 84, 62, 0); // 同一片暗红的烟罩下来，两边的房子、两边的人都在底下
      for (let n = 0; n < 8; n++) gloom(-60 + n * 74, lerp(-60, 128, k) + (n % 2) * 14, 100, 0.72 * ramp(s, 0.2, 2), now + n * 1.7); [[28, 238], [62, 250], [98, 238], [134, 250], [168, 240]].forEach(([x, y]) => { light(x, y, 7, LAMP, 1 - 0.5 * k); light(400 - x, y, 7, NATION, 1 - 0.5 * k); });
    },
    astray({ s, now }) {
      sky(0.9); hills(146, L, R, 0.7); ground(148, 0.4); const f = (t) => [200 + Math.sin(t * 5) * 12 * t, lerp(152, 292, t)]; road(f, (t) => lerp(6, 34, t), { n: 14 }); sun(200, 100, 13, now, 1); // 路就在中间，通到光那里；人一个一个都往两边走开，越走越暗
      for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, q = ease(cl((s - 0.3 - n * 0.3) / 3.4)), y0 = 176 + n * 7, x1 = 200 + e * (92 + ((n * 0.618) % 1) * 130), y1 = y0 + 18 + (n % 3) * 9, X = lerp(200 + e * 8, x1, q), Y = lerp(y0, Math.min(262, y1), q) + Math.sin(q * 9 + n) * 4; for (let m = 0; m < 9; m++) { const t = m / 9; if (t < q) { ell(lerp(200 + e * 8, x1, t), lerp(y0, Math.min(262, y1), t) + Math.sin(t * 9 + n) * 4 + 7, 2.4, 1.2); fill(`rgba(${LAMP},0.45)`); } } light(X, Y - step(now + n, q > 0 && q < 1), 6.6, LAMP, 1 - 0.62 * ramp(q, 0.4, 1)); }
    },
    throat({ s, now }) {
      const H = 228, k = ramp(s, 0.8, 4), v = ramp(s, 2.4, 6.4); sky(0.7); hills(H - 6, L, R, 0.4); ground(H); poly([[L, H], [-60, 190], [20, 150], [84, 118], [150, 108], [210, 124], [252, 172], [270, H]], '#1c284a', PALE, 0.95, 1.6); for (let n = 0; n < 12; n++) seg(20 + n * 17, 172 + (n % 3) * 8, 14 + n * 17, 194 + (n % 4) * 6, PALE, 0.3, 0.9); // 岩石里一座敞着口的墓，里面冒出暗红的烟；一条毒蛇从石头底下游出来
      box(92, 158, 70, 70, '#04060d', PALE, 1, 1.7); gloom(127, 198, 40, 0.95 * k, now); for (let m = 0; m < 5; m++) { const t = (now * 0.12 + m / 5) % 1; gloom(127 + Math.sin(t * 6 + m) * 24 + 90 * t, 190 - t * 96, 22 + t * 24, 0.75 * k * Math.sin(Math.PI * t), now + m); }
      rock2(300, H + 4, 96, 40); const X0 = lerp(300, 214, v), P = []; for (let n = 0; n <= 46; n++) { const t = n / 46; P.push([X0 + t * 96, 246 + Math.sin(t * 13 - now * (v > 0 && v < 1 ? 3 : 0.7)) * 7 * (0.4 + t)]); } const [hx, hy] = P[0]; path(P); ink('214,224,160', v > 0 ? 1 : 0, 9); path(P); ink('74,92,70', v > 0 ? 1 : 0, 6); for (let n = 3; n < 44; n += 4) { ell(...P[n], 1.7, 1.7); fill(`rgba(${GOLD},${v > 0 ? 0.95 : 0})`); } fade(ramp(s, 2.4, 3.2), () => { ell(hx - 4, hy - 1, 9, 5.6); fill('#4a5c46'); ink('214,224,160', 1, 1.6); ell(hx - 7, hy - 2.4, 1.3, 1.3); fill(`rgba(${FAIR},1)`); path([[hx - 13, hy], [hx - 20, hy - 2]]); ink(RED, 1, 1.3); path([[hx - 13, hy], [hx - 20, hy + 2]]); ink(RED, 1, 1.3); }); for (let n = 0; n < 4; n++) { const t = (now * 0.5 + n / 4) % 1; ell(hx - 14, hy + 5 + t * 12, 1.8, 2.4); fill(`rgba(200,214,120,${v * (1 - t)})`); }
    },
    feet({ s, now }) {
      const k = ramp(s, 0, 6.4); sky(0.8); hills(150, L, R, 0.6); ground(152, 0.4); const F = (t) => [lerp(-60, 460, t), 236 + Math.sin(t * 7) * 8], P = (t) => [lerp(120, 330, t), lerp(214, 160, t) + Math.sin(t * 6) * 8]; road(F, () => 17, { n: 30 }); road(P, (t) => lerp(9, 4, t), { n: 14, a: 0.8 }); tree(344, 164, 84, now); haze(344, 130, 90, 0.7); tileHouse(372, 164, 36, 26, 1); // 红的脚印一路飞跑，跑过的房子塌了、起火；旁边那条安静的路，没有一个脚印
      [[30, 206, 0.16], [92, 200, 0.28], [-50, 204, 0.02], [440, 212, 0.94]].forEach(([x, y, t], n) => { const q = ramp(k, t + 0.04, t + 0.16); if (q < 0.5) tileHouse(x, y, 50, 36, 0.5); else { poly([[x - 25, y], [x - 25, y - 30], [x - 14, y - 20], [x - 6, y - 26], [x + 3, y - 10], [x + 14, y - 16], [x + 25, y - 6], [x + 25, y]], '#1c2849', PALE, 0.9, 1.3); for (let m = 0; m < 4; m++) box(x - 20 + m * 11, y - 3 + (m % 2) * 4, 9, 5, '#5e382c', CLAY, 0.9, 0.9); K.fire(x + 2, y - 4, 0.75, now + n, ramp(q, 0.5, 1)); } });
      for (let m = 0; m < 3; m++) for (let q = 0; q < 34; q++) { const t = q / 34; if (t < k * 1.02 - m * 0.05) { const [x, y] = F(t); ell(x, y - 8 + m * 8 + (q % 2 ? 2 : -2), 3.6, 1.8); fill(`rgba(${RED},0.95)`); } } for (let m = 0; m < 3; m++) { const [x, y] = F(k * 1.02 - m * 0.05); one(x, y - 10 + m * 8, RED, 8); }
    },
    silent({ s, now }) {
      const H = 206, k = ramp(s, 1.6, 5.4); scene(H, 0.9, 0.6); ledge(200, H, 150, 20); haze(200, 140, 170, 0.75); haze(200, 130, 260, 0.8 * k); slab(162, 142, 1.25, { tilt: -0.04, lit: ramp(s, 0.8, 5), glow: 0.6 * k }); slab(240, 141, 1.25, { tilt: 0.04, lit: ramp(s, 0.8, 5), glow: 0.6 * k }); // 起先人人都在开口争辩；石版一亮，话都停了，光都低下来
      HOST.forEach(([x, y, t], n) => { const q = ramp(k, (n % 9) / 14, (n % 9) / 14 + 0.35); if (q < 1) for (let m = 0; m < 3; m++) { const u = (now * 0.8 + m / 3 + t) % 1; ell(x + Math.sin(t * 5 + m) * 4 + (n % 2 ? 1 : -1) * u * 13, y - 7 - u * 17, 1.7, 1.5); fill(`rgba(${n % 3 ? LAMP : NATION},${(1 - u) * (1 - q)})`); } light(x, y + 5 * q, 5.8, n % 3 ? LAMP : NATION, 1 - 0.55 * q); });
    },
    expose({ s, now }) {
      const k = ramp(s, 0.6, 3.6); g.fillStyle = '#141a30'; g.fillRect(L, -400, R - L, 1100); g.beginPath(); for (let r = 0; r < 18; r++) { g.moveTo(L, -160 + r * 22); g.lineTo(R, -160 + r * 22); for (let x = L + (r % 2) * 26; x < R; x += 52) { g.moveTo(x, -160 + r * 22); g.lineTo(x, -138 + r * 22); } } ink(PALE, 0.13, 1); g.fillStyle = '#0e1326'; g.fillRect(L, 214, R - L, 300); seg(L, 214, R, 214, PALE, 0.7, 1.3); // 屋里本来黑着，看不出脏；石版一亮，墙上的霉斑、裂缝、地上的污水全照出来了
      haze(200, 120, 280, 0.95 * k); ledge(200, 214, 74, 38); slab(200, 124, 1.35, { lit: 1, glow: 0.4 * k, a: 0.3 + 0.7 * k }); for (let n = 0; n < 26; n++) { const x = lerp(-60, 460, (n * 0.618) % 1), y = 10 + RND[n] * 184, q = ramp(k, RND[n + 30] * 0.5, RND[n + 30] * 0.5 + 0.4); if (Math.abs(x - 200) < 54) continue; for (let m = 0; m < 6; m++) { ell(x + (RND[n + m * 7] - 0.5) * 26, y + (RND[n + m * 9 + 3] - 0.5) * 20, 3 + RND[m + n] * 6, 2 + RND[m + n + 5] * 4.4); fill(`rgba(74,88,62,${0.75 * q})`); } }
      for (const [x, y, e] of [[70, 40, 1], [318, 30, -1], [350, 130, 1]]) { path([[x, y], [x + e * 9, y + 16], [x + e * 3, y + 30], [x + e * 14, y + 50], [x + e * 8, y + 66]]); ink('150,150,140', k, 2.2); } for (const [x, y, w] of [[92, 240, 34], [316, 246, 40]]) { ell(x, y, w, w * 0.2); fill(`rgba(74,88,62,${0.85 * k})`); } one(140, 232, LAMP, 8.4, 1, 0.4); gloom(146, 236, 22, 0.8 * k, now);
    },
    now({ s, now }) {
      const H = 214, k = ramp(s, 1, 6.6), y = lerp(236, 66, k); sky(1 - 0.75 * k); dawn(0.95 * k); haze(200, y, 330, k); sun(200, y, lerp(12, 24, k), now, ramp(s, 1, 2.4), 1.5); hills(H - 12, L, R, 0.9); ground(H - 6, 0.6); // 光不是从石版里出来的，是从它们后面、从山的那一边升起来；左边的石版、右边的书卷都给照亮了
      for (let n = 0; n < 6; n++) gloom(-60 + n * 104, lerp(110, -40, k), 100, 0.9 * (1 - k), now + n); ledge(72, 234, 104, 18); slab(48, 178, 1, { tilt: -0.04, c: k > 0.5 ? '#8a7a80' : '#6a6684' }); slab(100, 177, 1, { tilt: 0.04, c: k > 0.5 ? '#8a7a80' : '#6a6684' }); ledge(330, 234, 106, 18); papyrus(330, 176, 98, 64, { cols: 2 }); haze(72, 176, 80, 0.7 * k); haze(330, 176, 80, 0.7 * k); [[156, 238], [180, 250], [206, 240], [232, 250], [252, 238]].forEach(([x, Y], n) => both(x, Y, 7, ramp(k, 0.4 + n * 0.08, 0.7 + n * 0.08)));
    },
    short({ s, now }) {
      const H = 240, k = cl(s / 6.4); scene(H, 0.95, 0.4); sun(200, 24, 18, now, 1); // 各人搭各人的台子往上够，有高有矮，没有一个够得着
      [[34, 6, 0], [92, 9, 1], [150, 7, 0], [208, 10, 1], [266, 5, 0], [322, 8, 1], [376, 6, 0], [-46, 8, 1], [456, 7, 0]].forEach(([x, n, c], m) => { const h = 1 + (n - 1) * ease(k); pile(x, H, h, 36); const Y = H - Math.floor(h) * 13 - 9 - Math.abs(Math.sin(now * 2.6 + m)) * (k >= 1 ? 7 : 3); light(x + (m % 2 ? 9 : -9), Y, 7, c ? NATION : LAMP, 1); });
    },
    free({ s, now, half }) {
      const H = 226, o = ramp(s, 1.6, 3.4), k = ramp(s, 3.6, 7.2); K.cell(H, { half, slit: null }); for (const x of [70, 150, 230]) wallRing(x, 122); // 锁链自己断开掉下来；门开着，他们什么也没付，就走出去
      const q = ramp(s, 0.4, 2.4); haze(340, 160, 200, 0.95 * q); box(300, 104, 78, H - 104, '#26335a', PALE, 1, 1.6); { const G = g.createLinearGradient(0, 110, 0, H); G.addColorStop(0, `rgba(255,232,176,${q})`); G.addColorStop(1, `rgba(255,206,120,${0.8 * q})`); g.fillStyle = '#0a1020'; g.fillRect(308, 112, 62, H - 112); g.fillStyle = G; g.fillRect(308, 112, 62, H - 112); } g.beginPath(); g.moveTo(308, H); g.lineTo(370, H); g.lineTo(350, 280); g.lineTo(150, 280); g.closePath(); fill(`rgba(255,214,140,${0.22 * q})`); sun(339, 158, 11, now, q);
      [70, 150, 230].forEach((x, n) => { const X = lerp(x + 26, 318 + n * 16, ramp(s, 3.4 + (2 - n) * 0.5, 6 + (2 - n) * 0.5)), Y = 222 + (n % 2) * 10; if (o < 0.5) chain(x, 134, x + 20, Y - 6, 12); else { chain(x, 134, x + 4, 176, 2); chain(x + 8, H + 8, x + 44, H + 12, 3); } both(X, Y - step(now + n, k > 0 && k < 1), 8, Math.max(o, 0)); });
    },
    mercy({ s, now }) {
      const H = 236, k = ramp(s, 0.8, 5), d = ramp(s, 4.6, 7.6); sky(0.75); hills(H - 14, L, R, 0.6); ground(H - 8); poly([[60, H], [120, 200], [168, 184], [226, 182], [278, 198], [340, H]], '#1c284a', PALE, 0.9, 1.5); cross(198, 190, 158, { lit: 0.25 + 0.7 * d, now }); // 人身上暗红的烟，都被引到山上那木头那里；然后散了，人亮起来
      const P = [[30, 246], [62, 238], [96, 250], [300, 250], [334, 238], [370, 246], [-40, 240], [440, 240]]; P.forEach(([x, y], n) => { gloom(x, y - 6, 34, 0.9 * (1 - k), now + n); for (let m = 0; m < 4; m++) { const t = (now * 0.2 + m / 4 + n * 0.11) % 1; gloom(lerp(x, 198, t), lerp(y, 80, t) - Math.sin(Math.PI * t) * 20, 18, 0.8 * k * (1 - d) * Math.sin(Math.PI * t), now + m); } both(x, y, 7, ramp(d, (n % 4) * 0.12, (n % 4) * 0.12 + 0.5)); }); gloom(198, 78, 60, 0.95 * k * (1 - d), now);
    },
    patience({ s, now }) {
      const H = 224, T = cl(s / 5) * 3, t = T >= 3 ? 0.98 : T % 1, d = ramp(s, 5, 7.4), up = Math.sin(Math.PI * t); sky(1 - 0.5 * up * (1 - d) - 0.5 * d); dawn(Math.max(0.35 * up * (1 - d), 0.8 * d)); if (d < 0.5) moon(lerp(-20, 420, t), 90 - up * 50, 0.9 * (1 - d * 2), 0); hills(H - 6, L, R, 0.8); ground(H); // 一堆写着欠账的陶片，日子一天天过去，一直没有拿来追讨；到了那一天，全化成光
      ledge(200, H + 2, 150, 26); for (let n = 0; n < 9; n++) { const r = n < 4 ? 0 : n < 7 ? 1 : 2, i = n - [0, 4, 7][r], x = 200 + (i - [3, 2, 1][r] / 2) * 35, y = 183 - r * 25, q = ramp(d, RND[n] * 0.5, RND[n] * 0.5 + 0.5); at(x + (RND[n + 40] - 0.5) * 20 * q, y - q * 90, (RND[n] - 0.5) * 0.4, () => { fade(1 - q, () => { poly(n % 2 ? [[-19, 8], [-14, -13], [-4, -8], [5, -15], [19, -6], [13, 12]] : [[-18, -8], [2, -14], [18, -10], [14, 3], [19, 11], [-10, 13]], '#7a5038', CLAY, 1, 1.4); for (let u = 0; u < 2; u++) for (let m = 0; m < 5; m++) seg(-9 + m * 4.6, -4 + u * 7, -10 + m * 4.6, 1 + u * 7, FAIR, 0.95, 1.2); }); }); haze(x, y - q * 90, 24, 0.9 * Math.sin(Math.PI * q)); } flow((t) => [lerp(200, 72, t), lerp(170, 236, t) - Math.sin(Math.PI * t) * 60], now, { n: 6, k: d, sp: 0.3 }); flow((t) => [lerp(200, 328, t), lerp(170, 236, t) - Math.sin(Math.PI * t) * 60], now, { n: 6, k: d, sp: 0.3 }); sun(200, 60, 17, now, d); [[56, 240], [88, 250], [312, 250], [344, 240]].forEach(([x, y]) => both(x, y, 7, d)); far(now, 0.4);
    },
    boast({ s, now }) {
      const H = 232, a = ramp(s, 0, 1.8), b = ramp(s, 2.4, 4), c = ramp(s, 4.4, 7); scene(H, 0.9, 0.5); box(238, 84, 240, H - 84, '#1b274a', LAMP, 1, 1.8); box(230, 74, 256, 11, '#26335a', LAMP, 1, 1.5); g.beginPath(); for (let r = 1; r < 9; r++) { g.moveTo(238, 84 + r * 16); g.lineTo(478, 84 + r * 16); for (let m = 0; m < 8; m++) { g.moveTo(250 + m * 30 + (r % 2) * 14, 84 + r * 16); g.lineTo(250 + m * 30 + (r % 2) * 14, 68 + r * 16); } } ink(LAMP, 0.2, 0.9); haze(284, 206, 110, 0.9); box(262, 178, 44, H - 178, '#8a5a2c', LAMP, 1, 1.8); // 门很矮。他推着自己堆得高高的功劳，过不去；放在门外，一个人就进去了
      const X = lerp(60, 200, a) - 10 * Math.sin(Math.PI * cl((s - 1.8) / 0.8)) - lerp(0, 70, b); for (let n = 0; n < 7; n++) { const y = H - 6 - n * 15, w = 58 - n * 3; box(X - w / 2 + Math.sin(n * 2 + now * (a < 1 ? 3 : 0)) * 2, y - 14, w, 14, n % 2 ? '#7a5a40' : '#8a6a3a', FAIR, 1, 1.3); for (let m = 0; m < 5; m++) seg(X - w * 0.36 + m * w * 0.17, y - 10, X - w * 0.36 + m * w * 0.17 + 5, y - 5, FAIR, 0.7, 1.1); } const px = c > 0 ? lerp(X + 48, 284, c) : X - 42 + 90 * b; haze(px, 222, 70, c); both(px, 220 - step(now, (c > 0 && c < 1) || a < 1), 9.8, ramp(c, 0.7, 1), SOFT, YOU); far(now, 0.35);
    },
    bowl({ s, now }) {
      const H = 224, k = ramp(s, 1.8, 6); scene(H, 0.9, 0.5); pile(48, H, 4); pile(92, H, 3); at(70, H - 2, -1.2, () => { seg(0, 0, 52, 0, CLAY, 1, 4); box(48, -8, 12, 16, '#7f8bab', LAMP, 1, 1.3); }); // 砌了一半的墙和工具搁在一边；他只捧出一只空碗，光自己倒满它
      haze(236, 30, 140, 0.8); sun(236, 26, 13, now, 1); flow((t) => [236 + Math.sin(t * 9) * 5, lerp(42, 178, t)], now, { n: 18, k: ramp(s, 1.4, 2.4), sp: 0.4, r: 2.6 }); haze(236, 184, 130, 0.95 * k); K.bowl(236, 214, 46, '255,220,140', k); both(178, 214, 9.4, k); if (k > 0.96) for (let n = 0; n < 6; n++) { const t = (now * 0.5 + n / 6) % 1, e = n % 2 ? 1 : -1; ell(236 + e * (38 + t * 16), 184 + t * t * 44, 2.4, 2.4); fill(`rgba(255,226,158,${1 - t})`); } far(now, 0.4);
    },
    onegod({ s, now }) {
      const k = ramp(s, 0.4, 5.6), e = ramp(s, 5, 7.6); sky(1); hills(150, L, R, 0.8); ground(152, 0.4); sun(200, 78, 19, now, 1); haze(200, 150, 150, 0.6 + 0.4 * e); const A = (t) => [lerp(40, 200, t) + Math.sin(t * Math.PI) * 10, lerp(236, 158, t)], B = (t) => { const [x, y] = A(t); return [400 - x, y]; }; for (const f of [A, B]) road(f, (t) => lerp(14, 5, t), { n: 18 }); house(38, 210, 74, 58, 0.6); house(-50, 210, 80, 60, 0.6); tileHouse(362, 210, 74, 54, 0.6); tileHouse(450, 210, 80, 58, 0.6); // 两处来的人，走两条路，都走到同一个光底下
      for (let n = 0; n < 5; n++) { const t = cl(k * 1.35 - n * 0.09) * (0.94 - n * 0.05), [x, y] = A(t), [u, v] = B(t); both(x - n * 1.5, y - 8 - step(now + n, k < 1), 6.6, ramp(t, 0.5, 0.95)); both(u + n * 1.5, v - 8 - step(now + n + 2, k < 1), 6.6, ramp(t, 0.5, 0.95), SOFT, NATION); }
    },
    uphold({ s, now }) {
      const H = 226, k = ramp(s, 1.4, 5.4), e = ramp(s, 5, 7); scene(H, 0.95, 0.5); haze(200, 200, 200, 0.5 + 0.5 * k); const f = ramp(s, 0.2, 2); poly([[96, H + 8], [104, H - 16], [296, H - 16], [304, H + 8]], '#8a6a34', GOLD, f, 1.8); haze(200, H - 6, 130, 0.8 * f); // 倒在地上的石版，被扶起来，稳稳立在发光的基石上
      for (const [e1, x] of [[-1, 156], [1, 244]]) at(lerp(200 + e1 * 130, x, k), lerp(H + 8, H - 16, k), lerp(e1 * 1.35, e1 * 0.03, k), () => slab(0, -50, 1.45, { glow: 0.5 * e })); [[70, 248], [116, 254], [284, 254], [330, 248]].forEach(([x, y], n) => { const q = ramp(s, 1, 2); both(lerp(x, n < 2 ? 88 + n * 26 : 286 + (n - 2) * 26, k * q), y - 6, 7.4, e); }); sun(200, 40, 13, now, e);
    },
  };
  function rock2(x, y, w, h) { K.rock(x, y, w, h); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
