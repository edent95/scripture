// 《法句经》第 6 章（智者品）十四首偈的画面。说法照前几章：一点光 = 一颗心，未定蓝白，恶与贪 红，智者 金；佛陀不画。
// 这一品的比喻：指点宝藏的人、引水的渠、扳直的箭、弯好的木头、风吹不动的岩石、清澈的深湖、此岸和彼岸。器物用第 2 章的 shelf。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LAND, LEAF, ORA, PINK, RED, RND, STRAW, curve, mod, part, shelf, spread } from './dhammapada-2.js';

export const BEATS = [
  { at: '一个能指出你的过错', set: 'point', dur: 7, p: {} },
  { at: '指点宝藏的人', set: 'treasure', dur: 7.5, p: {} },
  { at: '去拦住别人做不好的事', set: 'advise', dur: 7.5, p: {} },
  { at: '不要和坏朋友来往', set: 'friends', dur: 7, p: {} },
  { at: '以法为乐的人', set: 'rest', dur: 7, p: {} },
  { at: '修水渠的人引导水', set: 'canal', dur: 7.5, p: {} },
  { at: '造箭的人矫直箭杆', set: 'arrows', dur: 6.5, p: {} },
  { at: '木匠弯曲木料', set: 'rim', dur: 7, p: {} },
  { at: '智者调伏自己', set: 'self', dur: 7, p: {} },
  { at: '就像一块整块的岩石', set: 'rock', dur: 7, p: {} },
  { at: '就像一个深湖', set: 'lake', dur: 7.5, p: {} },
  { at: '好人在任何事上都放得下', set: 'letgo', dur: 7.5, p: {} },
  { at: '智者都不忽高忽低', set: 'level', dur: 7, p: {} },
  { at: '不用不正当的手段', set: 'crooked', dur: 7.5, p: {} },
  { at: '能渡到彼岸的人很少', set: 'shore', dur: 7, p: {} },
  { at: '会渡到彼岸', set: 'shore', dur: 7.5, p: { cross: 1 } },
  { at: '舍弃黑法', set: 'shed', dur: 7, p: {} },
  { at: '走进无家的生活', set: 'leave', dur: 7.5, p: {} },
  { at: '把自己的心从烦恼的污垢里清洗干净', set: 'wash', dur: 7, p: {} },
  { at: '在各觉支', set: 'seven', dur: 7.5, p: {} },
  { at: '在这世上就已经完全熄灭', set: 'seven', dur: 7.5, p: { out: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { shore: { cross: 0 }, seven: { out: 0 } });
const BANK = spread(83, 34, L, R, 236, 268, 26);

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, path, ring, seg, sky, spokes } = K;
  const S = shelf(K), { arrow, boat, bowl, calm, cloth, crown, dim, fire, fish, flame, flower, glow, ground, gust, hall, hoard, hut, lamp, lotus, mind, night, pad, pond, pot, prints, rope, shape, smoke, stem, talk, tree, tuft, tufts, woods } = S;
  const road = (y, h = 28) => { g.fillStyle = 'rgba(74,66,56,0.5)'; g.fillRect(L, y, R - L, h); seg(L, y, R, y, STRAW, 0.6, 1); seg(L, y + h, R, y + h, STRAW, 0.6, 1); };
  const steps = (x, y, m = 12, c = GOLD, d = 1) => prints(Array.from({ length: m }, (_, n) => [x - d * (18 + n * 17), y]), c, 0.75, 0.8);
  /** 一团脏污，中心 (x, y) */
  const stain = (x, y, r, a = 1) => { if (a <= 0.01) return; for (let n = 0; n < 7; n++) { const [q, w, e] = RND[n + 77]; ell(x + (q - 0.5) * r * 1.6, y + (w - 0.5) * r * 1.5, r * (0.35 + e * 0.35), r * (0.3 + q * 0.3), q * 3); fill(`rgba(62,34,30,${0.95 * a})`); } };

  return {
    // 背后沾了一块脏，自己看不见；有人提着灯照给他看，他才擦掉
    point({ s, now }) {
      night(212, { clear: 0.8 }); hut(44, 214, 0.9, now); tree(366, 214, 0.9, now); const k = ramp(s, 0.2, 2.8), c = ramp(s, 4, 6.4), X = 176, Y = 196, wx = lerp(386, 256, k);
      glow(X, Y, 90 * (0.6 + c), 70 * (0.6 + c), GOLD, 0.15 + 0.4 * c); stain(X + 19, Y + 3, 12 * (1 - c), 1 - c * 0.6); for (let n = 0; n < 7; n++) { const t = cl(c * 1.6 - n * 0.08); if (t > 0 && t < 1) { ell(X + 20 + n * 5, lerp(Y, 236, t * t), 3, 2.4); fill('#3a1c24'); ink('150,80,80', 0.8, 0.8); } } mind(X, Y, 13, now, { gold: c });
      mind(wx, 194, 10, now, { gold: 1 }); ring(wx, 194, 15, GOLD, 0.6, 1); lamp(wx - 34, 204, 1.15, now); if (k > 0.9 && c < 0.6) { path(curve(wx - 22, 184, 224, 160, X + 26, Y - 8)); g.save(); g.setLineDash([3, 5]); ink(GOLD, 0.9, 1.6); g.restore(); } steps(wx, 226, 8, GOLD, -1);
    },
    // 有人指给他看：树下埋着东西。挖开，是一瓮金子
    treasure({ s, now }) {
      sky(0.9); moon(56, 46, 0.9); hills(170, L, R, 0.7); g.fillStyle = '#241f2c'; g.fillRect(L, 172, R - L, 500); seg(L, 172, R, 172, LEAF, 0.8, 1.6); for (let n = 0; n < 60; n++) { const [q, w, e] = RND[n], x = L + q * (R - L), y = 186 + w * 90; ell(x, y, 3 + e * 5, 2 + e * 2.4, q * 3); ink('130,112,112', 0.6, 0.9); } tree(296, 174, 1.05, now); for (const [a, b, c] of [[296, 330, 214], [290, 262, 206], [300, 306, 226]]) { path(curve(a, 172, (a + b) / 2, 196, b, c)); ink(PALE, 0.7, 2); }
      const d = ramp(s, 1.4, 4.6), w = 58, dep = 86 * d; if (d > 0.01) { path([[196 - w, 172], [196 + w, 172], [196 + w * 0.7, 172 + dep], [196 - w * 0.7, 172 + dep]]); g.closePath(); fill('#0c0f1e'); ink(STRAW, 0.9, 1.4); path([[70, 172], [92, 172 - 26 * d], [118, 172 - 30 * d], [138, 172]]); g.closePath(); fill('#3a3038'); ink(STRAW, 0.9, 1.2); }
      const o = ramp(s, 4, 6.4); g.save(); g.beginPath(); g.rect(100, 0, 200, 172 + dep + 2); g.clip(); hoard(196, 258, 62, o, now); g.restore(); glow(196, 206, 150 * o, 110 * o, GOLD, 0.55); mind(lerp(60, 154, ramp(s, 0, 1.6)), 158, 9.5, now, { gold: o }); light(346, 158, 10, GOLD, 1); ring(346, 158, 15, GOLD, 0.6, 1); path(curve(332, 152, 270, 112, 204, 160)); g.save(); g.setLineDash([3, 5]); ink(GOLD, 0.95 * ramp(s, 0.2, 1), 1.7); g.restore();
    },
    // 站在坑边拦人：好人停下来围着他，坏人掉头走开
    advise({ s, now }) {
      night(192, { clear: 0.8 }); woods(194, L, R, 0.34, now); road(206, 62); ell(338, 236, 62, 17); fill('#04060e'); ink(STRAW, 0.95, 1.7); for (let n = 1; n < 4; n++) { g.beginPath(); g.ellipse(338, 236 + n * 3, 62 - n * 5, 17, 0, Math.PI * 1.05, Math.PI * 1.95); ink(STRAW, 0.45 - n * 0.1, 0.9); } const X = 246, Y = 226; glow(X, Y, 90, 70, GOLD, 0.55); mind(X, Y, 11, now, { gold: 1 }); { const F = [[312, 214], [288, 219], [272, 229], [270, 242], [284, 253], [308, 259]]; F.forEach(([a, b], n) => { seg(a, b, a, b - 17, STRAW, 1, 2.6); if (n) for (const h of [6, 13]) seg(F[n - 1][0], F[n - 1][1] - h, a, b - h, STRAW, 0.9, 1.4); }); }
      const a = ramp(s, 0.2, 3), b = ramp(s, 3.2, 7); for (const [n, x, y] of [[0, 200, 214], [1, 194, 238], [2, 214, 254], [3, 214, 200]]) { const px = lerp(x - 190, x, ramp(s, n * 0.3, 2.8 + n * 0.3)); mind(px, y - Math.abs(Math.sin(now * 2.6 + n)) * (a < 1 ? 3 : 0), 7, now + n, { gold: 0.7 * b }); if (b < 0.1) steps(px, y + 9, 4, LAMP); }
      for (const [n, y] of [[0, 218], [1, 240], [2, 258]]) { const px = lerp(lerp(-90 - n * 24, 150 - n * 20, a), 26 - n * 20, b); mind(px, y, 7.5, now + n, { red: 0.9 }); if (b > 0.1) steps(px, y + 9, 5, RED, -1); }
    },
    // 左边一堆冒着黑烟的火、一群闹哄哄的红光；他走开，坐到右边那一圈安静的灯里
    friends({ s, now }) {
      night(190, { clear: 0.9 }); const k = ramp(s, 1, 5.6), x = lerp(116, 296, k), y = lerp(228, 218, k) - Math.sin(Math.PI * k) * 8; fire(76, 238, 34, 40, now); for (const [n, a] of [0, 0.9, 1.9, 3, 4.2, 5.3].entries()) { const j = Math.sin(now * 5 + n * 2) * 4; light(76 + Math.cos(a) * 54 + j, 234 + Math.sin(a) * 22, 7, RED, 0.95); } for (let n = 0; n < 5; n++) { const q = mod(now * 0.16 + n / 5, 1); glow(76 + Math.sin(q * 6 + n) * 12, 190 - q * 150, 20 + q * 26, 16 + q * 20, '10,10,18', 0.85 * (1 - q)); } at(20, 254, -1.4, () => pot(0, 0, 28));
      tree(312, 194, 1.05, now); glow(306, 224, 120, 62, GOLD, 0.4 + 0.2 * k); for (const [n, a] of [0.2, 1.1, 2, 4.4, 5.4].entries()) { const lx = 306 + Math.cos(a) * 66, ly = 230 + Math.sin(a) * 22; mind(lx, ly - 8, 7.5, now + n, { gold: 1 }); } lamp(302, 238, 1.2, now); steps(x, 246, Math.min(11, Math.round(k * 11)), LAMP); mind(x, y, 9.5, now, { gold: k, red: 0.25 * (1 - k) });
    },
    // 从清水里喝一口，就在水边睡下，水面和月亮一样平
    rest({ s, now }) {
      sky(1); moon(282, 54, 1); hills(150, L, R, 0.7); const k = ramp(s, 2.4, 6); g.fillStyle = '#17315c'; g.fillRect(L, 152, R - L, 500); seg(L, 152, R, 152, LAMP, 0.8, 1.2); for (let n = 0; n < 12; n++) { const w = (22 - n) * (1 + 0.3 * (1 - k) * Math.sin(now * 3 + n)); seg(282 - w + Math.sin(now * 2 + n * 2) * 9 * (1 - k), 162 + n * 7, 282 + w + Math.sin(now * 2 + n * 2) * 9 * (1 - k), 162 + n * 7, GOLD, 0.7 - n * 0.045, 1.4); } for (let n = 0; n < 5; n++) { const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, 166 + n * 16 + Math.sin(x * 0.04 + now * 1.4 + n) * 4 * (1 - k)]); path(pts); ink(LAMP, 0.35, 0.9); }
      const B = [[L, 206], [-60, 204], [40, 208], [120, 214], [180, 230], [220, 262], [236, 300], [L, 300]]; path(B); g.closePath(); fill('#1c3436'); path(B.slice(0, 7)); ink(LEAF, 0.95, 1.5); for (const x of [-120, -30, 20, 150]) tuft(x, 222, 0.9); tree(28, 212, 1.05, now); path([[78, 254], [94, 236], [182, 238], [172, 256]]); g.closePath(); fill('#3a3550'); ink(PALE, 0.9, 1.2);
      const d = ramp(s, 0.4, 2) * (1 - k), X = lerp(120, 196, d), Y = lerp(236, 222, d) - 4; glow(X, Y, 80 + 50 * k, 60 + 20 * k, GOLD, 0.5); mind(X, Y, 10, now * (1 - k * 0.6), { gold: 1 }); if (k > 0.02) dim(k, () => { g.beginPath(); g.moveTo(130, 240); g.quadraticCurveTo(152, 226, 174, 242); g.closePath(); fill('#4a4468'); ink(PALE, 0.95, 1.1); }); bowl(lerp(212, 206, d), lerp(252, 234, d), 24); calm(282, 190, now, k, 70, 0.3);
    },
    // 闸板一提，水顺着挖好的渠流进一块块田，苗长起来
    canal({ s, now }) {
      sky(0.6); hills(98, L, R, 0.7); g.fillStyle = '#26402f'; g.fillRect(L, 100, R - L, 500); g.fillStyle = '#1d4478'; g.fillRect(L, 108, R - L, 34); seg(L, 108, R, 108, LAMP, 0.8, 1.1); seg(L, 142, R, 142, LAMP, 0.8, 1.1); for (let n = 0; n < 40; n++) { const [q, w] = RND[n], x = L + mod(q * 1240 + now * 26, R - L); seg(x, 113 + w * 25, x + 26, 113 + w * 25, LAMP, 0.5, 0.9); }
      const F = [[-20, 176, 104], [104, 176, 104], [228, 176, 104], [-20, 232, 104], [104, 232, 104], [228, 232, 104], [352, 176, 104], [352, 232, 104], [-144, 176, 104], [-144, 232, 104], [476, 176, 104], [476, 232, 104]], k = ramp(s, 1, 6.6), at0 = [3.2, 2.6, 1.6, 4.4, 3.8, 2.9, 2.4, 3.6, 3.8, 5, 3.2, 4.2];
      const ways = [[[64, 142], [64, 168], [-420, 168]], [[64, 168], [820, 168]], [[92, 168], [92, 225], [-420, 225]], [[92, 225], [820, 225]]]; for (const w of ways) { path(w); ink('60,44,36', 1, 13); } F.forEach(([x, y, w], n) => { const wet = ramp(s, at0[n] - 0.6, at0[n] + 0.9); g.beginPath(); g.rect(x, y, w, 42); fill('#4a3830'); dim(wet * 0.85, () => fill('#2c5a78')); ink(STRAW, 0.7, 1.1); for (let r = 0; r < 3; r++) for (let m = 0; m < 8; m++) tuft(x + 8 + m * 12.6, y + 14 + r * 12, 0.28 + 0.7 * ramp(s, at0[n] + 0.3, at0[n] + 2.4)); });
      const len = (w, q) => { let tot = 0; for (let n = 1; n < w.length; n++) tot += Math.hypot(w[n][0] - w[n - 1][0], w[n][1] - w[n - 1][1]); let left = Math.min(tot, q), o = [w[0]]; for (let n = 1; n < w.length && left > 0; n++) { const d = Math.hypot(w[n][0] - w[n - 1][0], w[n][1] - w[n - 1][1]), u = Math.min(1, left / d); o.push([lerp(w[n - 1][0], w[n][0], u), lerp(w[n - 1][1], w[n][1], u)]); left -= d; } return o; }; ways.forEach((w, n) => { const q = Math.max(0, k * 900 - [0, 26, 60, 116][n]); if (q > 0) { const c = len(w, q); path(c); ink('58,120,196', 1, 9); path(c); ink('200,224,255', 0.8, 1.6); } });
      const up = ramp(s, 0.4, 1.3) * 22; for (const x of [50, 78]) { g.beginPath(); g.rect(x - 3, 116, 6, 40); fill('#5a4326'); ink(STRAW, 1, 1.1); } g.beginPath(); g.rect(52, 134 - up, 24, 22); fill('#7a5a34'); ink(STRAW, 1, 1.4); glow(108, 150, 50, 40, GOLD, 0.6); mind(108, 150, 9, now, { gold: 1 });
    },
    // 弯弯曲曲的箭杆从一块有槽的石头里拉过去，出来就是直的
    arrows({ s, now }) {
      night(226, { clear: 0.8 }); hut(344, 228, 0.9, now); const k = ramp(s, 0.4, 5.6), y = 170, X = 176, tail = lerp(-6, 150, k), tip = lerp(196, 352, k), pts = []; for (let x = tail; x <= tip; x += 4) { const o = cl((X - 14 - x) / 26); pts.push([x, y + o * (Math.sin((x - tail) * 0.075) * 15 + Math.sin((x - tail) * 0.17) * 6)]); }
      shape([[X - 70, 228], [X - 66, 196, X - 38, 158], [X - 16, 146, X + 14, 150], [X + 44, 156, X + 58, 192], [X + 70, 210, X + 74, 228]]); g.closePath(); fill('#3b4a72'); ink(LAMP, 1, 1.6); for (const [a, b, c, d] of [[-40, 186, -22, 200], [-6, 186, 6, 210], [30, 184, 44, 204], [-54, 208, -40, 218], [8, 158, 24, 164]]) seg(X + a, b, X + c, d, PALE, 0.5, 1);
      path(pts); ink(STRAW, 1, 6); path(pts); ink('110,84,54', 1, 1.8); seg(X - 42, y, X + 46, y, '20,26,48', 1, 9); seg(X - 42, y, X + 46, y, STRAW, 0.6, 3); if (tip > 220) { path([[tip + 20, y], [tip - 2, y - 7], [tip + 3, y], [tip - 2, y + 7]]); g.closePath(); fill('#dfe7fb'); ink(LAMP, 1, 1.2); } for (let n = 0; n < 6; n++) { const t = mod(now * 0.8 + n / 6, 1); ell(X + 34 + t * 20, y + 5 + t * 34, 1.5, 1.2); fill(`rgba(${STRAW},${(1 - t) * (k < 1 ? 1 : 0)})`); }
      for (let n = 0; n < 3; n++) arrow(246 + n * 3, 238 + n * 8, 0, 128, STRAW, 1, LAMP); glow(X, 134, 70, 50, GOLD, 0.55); mind(X + Math.sin(now * 2) * 5 * (k < 1 ? 1 : 0), 136, 10, now, { gold: 1 });
    },
    // 一根直木条烤软了，贴着木桩一点一点弯成轮圈
    rim({ s, now }) {
      night(232, { clear: 0.8 }); const k = ramp(s, 0.6, 5.8), X = 172, Y = 150, r = 74; for (const e of [-1, 1]) { path([[X + e * 30 - 6, Y], [X + e * 30 + 6, Y], [X + e * 38 + 6, 240], [X + e * 38 - 6, 240]]); g.closePath(); fill('#2a3658'); ink(PALE, 0.8, 1.1); } ell(X, Y, r - 7, r - 7); fill('#3a2c26'); ink(ORA, 0.9, 1.4); for (let n = 1; n < 6; n++) { ell(X + n, Y - n, (r - 9) * (1 - n / 6), (r - 11) * (1 - n / 6)); ink(STRAW, 0.32, 0.9); } path([[X, Y], [X + 22, Y - 18], [X + 50, Y - 30]]); ink(STRAW, 0.5, 1);
      // 从底下的一点开始贴着走，没贴上的那段还是直的
      const len = TAU * r * 0.975, on = k * len, pts = []; for (let d = 0; d <= len; d += 6) { if (d <= on) { const a = Math.PI / 2 - d / r; pts.push([X + Math.cos(a) * r, Y + Math.sin(a) * r]); } else { const a = Math.PI / 2 - on / r, tx = Math.sin(a), ty = -Math.cos(a); pts.push([X + Math.cos(a) * r + tx * (d - on), Y + Math.sin(a) * r + ty * (d - on)]); } } path(pts); ink(STRAW, 1, 11); path(pts); ink('92,66,40', 1, 8); path(pts); ink('150,112,70', 0.9, 1.4);
      const a = Math.PI / 2 - on / r, hx = X + Math.cos(a) * (r + 17), hy = Y + Math.sin(a) * (r + 17); glow(hx, hy, 60, 50, GOLD, 0.6); mind(hx, hy, 9.5, now, { gold: 1 }); dim(ramp(k, 0, 0.1), () => { for (let n = 0; n < 3; n++) smoke(X + Math.cos(a) * r + n * 6 - 6, Y + Math.sin(a) * r - 6, 26, now + n, 0.5); });
      spokes(330, 196, 40, 0.2, STRAW, 1); ring(330, 196, 34, STRAW, 0.7, 1); fire(284, 254, 34, 22, now);
    },
    // 自己这颗心：一开始上下乱窜，走着走着，走出来的路越来越平，最后又直又稳
    self({ s, now }) {
      night(232, { clear: 1 }); woods(234, L, R, 0.3, now); const k = 0.14 + 0.86 * ramp(s, 0, 6.6), W = (u) => { const w = (1 - ease(cl((u + 0.02) / 0.78))) ** 1.2, a = u * 46; return [lerp(-40, 344, u) + Math.sin(a * 1.1) * 40 * w, 150 + (Math.sin(a) * 66 + Math.sin(a * 2.3 + 1) * 26) * w]; }, pts = []; for (let u = 0; u <= k; u += 0.0035) pts.push(W(u)); pts.forEach((p, n) => { if (n) { const u = n * 0.0035; seg(...pts[n - 1], ...p, u > 0.6 ? GOLD : LAMP, 0.35 + 0.6 * u, 1.4 + u * 1.6); } }); const [x, y] = W(k); glow(x, y, 50 + 60 * k, 44 + 40 * k, GOLD, 0.2 + 0.45 * k); mind(x, y, lerp(9, 12, k), now, { gold: k, red: 0.3 * (1 - k) }); calm(x, y, now, ramp(k, 0.88, 1), 60, 0.4);
    },
    // 一整块岩石：左边扔来骂声，右边撒来花，大风里它一动不动
    rock({ s, now }) {
      sky(0.7); hills(228, L, R, 0.7); ground(230); const top = (x) => (Math.abs(x - 200) > 104 ? 999 : 112 + ((x - 200) / 104) ** 2 * 100 - 12); gust(now, 0.8, { lift: (x, y) => { const t = top(x); return y > t ? t - (y - t) * 0.1 : y; } });
      const M = [[92, 232], [98, 186], [122, 140], [150, 112], [196, 102], [240, 108], [276, 138], [300, 184], [310, 232]]; path(M); g.closePath(); fill('#2a375e'); ink(LAMP, 1, 2); g.save(); path(M); g.closePath(); g.clip(); for (let n = 0; n < 46; n++) { const [q, w, e] = RND[n + 50], x = 92 + q * 216, y = 116 + w * 112; path([[x, y], [x + 8 + e * 12, y + 4], [x + 11 + e * 14, y + 11]]); ink(PALE, 0.35, 0.9); } path([[196, 102], [186, 150], [206, 190], [194, 232]]); ink(PALE, 0.5, 1.1); path([[254, 118], [246, 168], [262, 232]]); ink(PALE, 0.4, 1); g.restore();
      const on = ramp(s, 0.4, 2); light(20, 206, 8, RED, 1); light(382, 206, 8, ORA, 1); for (let n = 0; n < 5; n++) { const t = mod(now * 0.42 + n / 5, 1), x = lerp(32, 104 + n * 3, t), y = 196 - n * 10 - Math.sin(Math.PI * t) * 26; path([[x - 6, y - 3], [x + 1, y - 6], [x + 7, y], [x + 2, y + 5], [x - 5, y + 4]]); g.closePath(); dim(on, () => { fill('#5a2a30'); ink(RED, 1, 1.3); }); flower(lerp(370, 298 - n * 3, t), 192 - n * 11 - Math.sin(Math.PI * t) * 28, 8, PINK, 5, now + n, on); } for (let n = 0; n < 7; n++) { dim(ramp(s, 2 + n * 0.5, 2.6 + n * 0.5), () => { ell(74 + n * 5, 242 + (n % 3) * 6, 5, 3.6); fill('#5a2a30'); ink(RED, 0.9, 1); flower(322 + n * 7, 244 + (n % 3) * 6, 7, PINK, 5, n); }); } glow(200, 88, 90, 60, GOLD, 0.6); mind(200, 88, 11, now, { gold: 1 }); for (const r of [18, 27]) ring(200, 88, r, GOLD, 0.6, 1.1);
    },
    // 一湖浑水慢慢沉静下来，清得一眼看到底
    lake({ s, now }) {
      sky(1); moon(318, 38, 0.8); hills(96, L, R, 0.8); const k = ramp(s, 0.8, 6.4), q = g.createLinearGradient(0, 98, 0, 290); q.addColorStop(0, '#2c62a4'); q.addColorStop(1, '#0c1c3c'); g.fillStyle = q; g.fillRect(L, 98, R - L, 500); seg(L, 98, R, 98, LAMP, 1, 1.6);
      const B = []; for (let x = L; x <= R; x += 14) B.push([x, 246 - 30 * ease(cl((Math.abs(x - 200) - 90) / 280)) + Math.sin(x * 0.05) * 4]); path(B); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#3a3440'); path(B); ink(STRAW, 0.9, 1.4); dim(0.15 + 0.85 * k, () => { for (let n = 0; n < 30; n++) { const [a, b, e] = RND[n], x = -160 + a * 720; ell(x, 252 - 30 * ease(cl((Math.abs(x - 200) - 90) / 280)) + b * 10, 6 + e * 8, 4 + e * 4); fill(['#4a5882', '#6a5a52', '#3f6a62'][n % 3]); ink(LAMP, 0.8, 1); } fish(120 + Math.sin(now * 0.4) * 22, 190, 0.62, now); at(290 - Math.sin(now * 0.3) * 20, 214, 0, () => { g.scale(-1, 1); fish(0, 0, 0.48, now + 2); }); for (const x of [40, 66, 338, 366, -90, 500]) for (const e of [0, 8]) { const pts = []; for (let u = 0; u <= 1; u += 0.12) pts.push([x + e + Math.sin(u * 4 + now + x) * 5, 250 - u * (50 + e * 3)]); path(pts); ink(LEAF, 0.9, 2); } });
      // 泥先是满湖翻滚，后来都沉到底
      for (let n = 0; n < 90; n++) { const [a, b, e] = RND[n + 90], x = L + a * (R - L), y0 = 108 + b * 130, f = ease(cl(k * 1.5 - e * 0.5)); ell(x + Math.sin(now * 1.1 + n) * 14 * (1 - f), lerp(y0 + Math.cos(now * 0.9 + n) * 8, 252, f), lerp(30, 14, f), lerp(14, 2.4, f)); fill(`rgba(98,78,66,${lerp(0.5, 0.28, f)})`); } glow(200, 98, 90, 150 * k + 20, GOLD, 0.5); mind(200, 84, 10.5, now, { gold: 0.3 + 0.7 * k }); calm(200, 99, now, k, 180, 0.07); light(200, 116, 7, GOLD, 0.45 * k);
    },
    // 站在河边，把手里的东西一样一样放到叶子上，让水带走
    letgo({ s, now }) {
      sky(1); hills(140, L, R, 0.7); g.fillStyle = '#17315c'; g.fillRect(L, 142, R - L, 500); seg(L, 142, R, 142, LAMP, 0.8, 1.2); for (let n = 0; n < 44; n++) { const [q, w, e] = RND[n], x = L + mod(q * 1240 + now * 30, R - L); seg(x, 150 + w * 80, x + 20 + e * 26, 150 + w * 80, LAMP, 0.45, 0.9); } path([[L, 226], [60, 222], [170, 232], [260, 250], [330, 300], [L, 300]]); g.closePath(); fill('#1c3436'); path([[L, 226], [60, 222], [170, 232], [260, 250], [330, 300]]); ink(LEAF, 0.95, 1.5); tufts(236, 262, 12);
      for (let n = 0; n < 4; n++) { const t = ramp(s, 0.5 + n * 1.35, 1.5 + n * 1.35), f = Math.max(0, s - 1.5 - n * 1.35), x = lerp([112, 134, 90, 70][n], 176, t) + f * 34, y = lerp(222, 190 - (n % 2) * 14, t) + Math.sin(now * 1.6 + n) * 2 * t; if (t > 0.05) { ell(x, y + 3, 34 * t, 8 * t); fill('#2c5a54'); ink(LEAF, 1, 1.3); seg(x - 34 * t, y + 3, x - 44 * t, y, LEAF, 1, 1.4); } if (n === 0) hoard(x, y, 30, 0.9, now); if (n === 1) cloth(x, y + 2, 34, 2); if (n === 2) crown(x, y - 1, 1.2, 1); if (n === 3) { bowl(x, y, 26); for (const d of [-6, 2, 9]) { ell(x + d - 1, y - 12, 5, 4.4); fill('#c77a3a'); ink(ORA, 1, 0.9); } } }
      const k = ramp(s, 1, 6.6); glow(96, 206, 80 + 70 * k, 60 + 30 * k, GOLD, 0.3 + 0.35 * k); mind(96, 204, lerp(9, 12.5, k), now, { gold: 0.4 + 0.6 * k });
    },
    // 别人的路忽高忽低：上去是花，下来是刺；他那一条是平的
    level({ s, now }) {
      night(262, { clear: 1, far: 0.4 }); const W = (x) => 152 + Math.sin(x * 0.034 + 0.4) * (52 + 16 * Math.sin(x * 0.013)), X = lerp(24, 330, ramp(s, 0, 6.8)); const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, W(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1b2747'); path(pts); ink(LAMP, 0.7, 2); for (let n = 1; n < 4; n++) { path(pts.map(([x, y]) => [x, y + n * 6])); ink(PALE, 0.18, 0.7); }
      for (let n = -4; n < 8; n++) { const a = (Math.PI * 1.5 - 0.4 + n * TAU) / 0.034, b = (Math.PI * 0.5 - 0.4 + n * TAU) / 0.034; if (a > L && a < R) for (const d of [-15, 0, 15]) flower(a + d, W(a + d) - 9, 8, PINK, 6, d); if (b > L && b < R) for (const d of [-20, -10, 0, 10, 20]) { const y = W(b + d); path([[b + d - 4, y + 2], [b + d, y - 15], [b + d + 4, y + 2]]); g.closePath(); fill('#4a2030'); ink(RED, 0.95, 1.1); } }
      seg(L, 152, R, 152, GOLD, 0.3, 2.4); seg(L, 152, X, 152, GOLD, 1, 2.8); for (const [d, r] of [[44, 7], [96, 6], [-40, 6.5]]) { const x = X + d; mind(x, W(x) - 11, r, now + d, { red: W(x) > 152 ? 0.6 : 0 }); for (let n = 1; n < 4; n++) light(x - n * 9, W(x - n * 9) - 11, r * 0.7, LAMP, 0.3 - n * 0.07); } glow(X, 140, 80, 60, GOLD, 0.6); mind(X, 140, 11, now, { gold: 1 }); ring(X, 140, 17, GOLD, 0.7, 1.1);
    },
    // 歪路尽头堆着钱、冠和国土；他不进去，照直走自己的大路
    crooked({ s, now }) {
      night(150, { clear: 0.9 }); hall(304, 158, 104, 44, 1, { lit: 0.9, now }); hoard(262, 172, 34, 1, now); crown(304, 146, 1.4, 1); light(340, 152, 6, '255,220,200', 0.95); glow(304, 150, 120, 60, RED, 0.35); const way = [[150, 236], [176, 220], [136, 206], [196, 198], [170, 186], [236, 184], [222, 174], [288, 170]]; path(way); ink('90,40,46', 1, 11); path(way); ink(RED, 0.8, 1.4); for (const [x, y] of [[122, 196], [206, 210], [150, 178], [240, 194]]) { for (const e of [-1, 0, 1]) seg(x, y, x + e * 7, y - 13, '190,120,130', 0.95, 1.4); }
      hut(40, 160, 0.8, now); hut(-70, 160, 0.8, now); for (const x of [420, 520, 640]) tree(x, 160, 0.7, now); road(230, 36); const x = lerp(20, 346, ramp(s, 0.2, 6.8)); light(lerp(150, 250, ramp(s, 0.6, 6.6)) + Math.sin(s * 5) * 12, lerp(228, 180, ramp(s, 0.6, 6.6)), 6.5, RED, 0.95); steps(x, 256, 18); glow(x, 240, 80, 54, GOLD, 0.55); mind(x, 240, 10.5, now, { gold: 1 });
    },
    // 河这边一大群人来来回回跑，只有两三个上了船；再看那条船，越过黑水，靠了岸
    shore({ s, now, p }) {
      const c = p.cross, go = c > 0.01 ? 1 : ramp(s, 3.2, 6.8); sky(1); glow(200, 92, 420, 90, GOLD, 0.35 + 0.3 * c); hills(98, L, R, 0.8); g.fillStyle = '#4a4430'; g.fillRect(L, 98, R - L, 14); seg(L, 98, R, 98, GOLD, 1, 1.5); for (let x = L + 20, n = 0; x < R; x += 74, n++) tree(x + (n % 3) * 10, 101, 0.44 + (n % 2) * 0.1, now, { c: '#3a4a3a', line: STRAW });
      g.fillStyle = '#0d1a38'; g.fillRect(L, 112, R - L, 500); seg(L, 112, R, 112, GOLD, 0.7, 1); for (let n = 0; n < 9; n++) { const pts = []; for (let x = L; x <= R; x += 9) pts.push([x, 122 + n * 12 + Math.sin(x * 0.04 + now * 1.6 + n * 1.4) * (2 + n * 0.4)]); path(pts); ink(n % 3 === 1 ? '170,90,100' : LAMP, 0.4, 1); } for (let n = 0; n < 4; n++) glow(60 + n * 96 + Math.sin(now * 0.6 + n) * 10, 160 + (n % 2) * 20, 40, 14, '4,4,12', 0.9);
      const N = []; for (let x = L; x <= R; x += 10) N.push([x, 228 + Math.sin(x * 0.03) * 3]); path(N); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#2a2638'); path(N); ink(STRAW, 0.95, 1.5); BANK.forEach(([x, y, r, q], n) => { const v = 34 + q * 40, w = 110, t = now * v / w + q * 9, X = x + (Math.abs(mod(t, 2) - 1) - 0.5) * w, d = mod(t, 2) > 1 ? 1 : -1; light(X, y - Math.abs(Math.sin(now * 5 + n)) * 3, r * 1.45, LAMP, 0.95); for (let m = 1; m < 4; m++) seg(X - d * (6 + m * 5), y, X - d * (9 + m * 5), y, LAMP, 0.6 - m * 0.13, 1.2); });
      const k = c > 0.01 ? c * ramp(s, 0.4, 6) : 0, bx = lerp(lerp(180, 206, go), 236, k), by = lerp(lerp(224, 194, go), 122, k), z = lerp(0.95, 0.5, k); if (k > 0.05) for (let n = 1; n < 9; n++) { const u = k * (1 - n / 9); ell(lerp(206, 236, u), lerp(204, 124, u) + 5, 16 * (1 - u * 0.5), 2.4); ink(GOLD, 0.65 - n * 0.05, 1.1); } glow(bx, by - 8, 70, 50, GOLD, 0.55); boat(bx, by, z, Math.sin(now * 1.6) * 0.04); for (const [n, d] of [-20, 6, 26].entries()) { const u = c > 0.01 ? 1 : ramp(s, 0.4 + n * 0.8, 1.6 + n * 0.8); mind(lerp(96 + n * 74, bx + d * z, u), lerp(252, by - 13 * z, u) - Math.sin(Math.PI * u) * 16, 8 * z + 1, now + d, { gold: u }); } seg(bx - 40 * z, by - 28 * z, bx - 54 * z, by + 14 * z, STRAW, 1, 2.4 * z); for (const [x, q] of [[150, 0], [296, 1]]) mind(x, 92, 5, now + q, { gold: 1 });
    },
    // 从黑的那边走到亮的这边：黑泥一块块掉下，白花一朵朵留在身上
    shed({ s, now }) {
      sky(1); const k = ramp(s, 0.4, 6.4), x = lerp(48, 316, k); { const q = g.createLinearGradient(-60, 0, 420, 0); q.addColorStop(0, 'rgba(2,3,8,0.96)'); q.addColorStop(0.62, 'rgba(2,3,8,0)'); q.addColorStop(1, 'rgba(2,3,8,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } g.fillStyle = 'rgba(20,24,44,0.8)'; g.fillRect(L, 224, R - L, 500); seg(L, 224, R, 224, PALE, 0.7, 1.2); for (const [a, k0] of [[10, 0.9], [96, 0.7], [-90, 1], [-200, 0.8]]) tree(a, 226, k0, now, { bare: 1 }); glow(420, 224, 330, 150, '244,232,200', 0.5); for (let n = 0; n < 26; n++) { const a = 250 + n * 22, b = 232 + RND[n][0] * 30; stem(a, b + 8, 20 + RND[n][1] * 12, 7, '244,246,255', now, n, 6); }
      for (let n = 0; n < 11; n++) { const [q, w] = RND[n + 30], a = (n / 11) * TAU, off = ramp(k, 0.08 + n * 0.06, 0.18 + n * 0.06), px = 48 + 268 * (0.08 + n * 0.06), X = off < 0.02 ? x + Math.cos(a) * 15 : lerp(px + Math.cos(a) * 15, px - 8 + q * 14, off), Y = off < 0.02 ? 206 + Math.sin(a) * 14 : lerp(206 + Math.sin(a) * 14, 240 + w * 14, off * off); ell(X, Y, 6.4 + q * 3, 5 + w * 2, q * 3); fill('#07080f'); ink('110,104,124', 0.95, 1.1); } glow(x, 206, 60 + 60 * k, 50 + 40 * k, GOLD, 0.2 + 0.4 * k); mind(x, 206, 11, now, { gold: k }); for (let n = 0; n < 6; n++) { const a = (n / 6) * TAU + 0.4, o = ramp(k, 0.62 + n * 0.05, 0.72 + n * 0.05); flower(x + Math.cos(a) * 19, 206 + Math.sin(a) * 17, 6.5 * o, '244,246,255', 6, a, o); }
    },
    // 离开家，走进没人爱去的林子，手里什么也没有
    leave({ s, now }) {
      sky(1); moon(318, 44, 0.9); hills(196, L, R, 0.7); ground(198); hut(60, 206, 1.35, now, 1); hut(-60, 206, 1, now, 0.8); hut(-170, 206, 1, now, 0.8); pot(108, 212, 28); cloth(24, 218, 34, 2); hoard(100, 240, 28, 0.8, now); for (const [n, x] of [226, 262, 300, 336, 372, 414, 462, 520, 590, 670, 760].entries()) tree(x, 202 + (n % 3) * 7, 0.95 + (n % 3) * 0.16, now, { c: '#142f3a' }); road(232, 28); const k = ramp(s, 0.3, 6.8), x = lerp(74, 330, k), y = lerp(214, 236, ramp(k, 0, 0.16)) - Math.abs(Math.sin(now * 2.6)) * (k < 1 ? 3 : 0); steps(x, 250, Math.min(16, Math.round((x - 80) / 17)), GOLD); glow(x, y, 90, 70, GOLD, 0.35 + 0.3 * k); mind(x, y, 10.5, now, { gold: 0.4 + 0.6 * k }); calm(x, 250, now, ramp(k, 0.85, 1), 80, 0.28);
    },
    // 在溪水里把心上的泥洗掉，泥顺着水流走
    wash({ s, now }) {
      sky(1); hills(120, L, R, 0.7); woods(124, L, R, 0.5, now); g.fillStyle = '#1c3436'; g.fillRect(L, 124, R - L, 500); const Y0 = (x) => 160 + Math.sin(x * 0.016) * 9, Y1 = (x) => 246 + Math.sin(x * 0.016 + 0.6) * 9, a = [], b = []; for (let x = L; x <= R; x += 10) { a.push([x, Y0(x)]); b.push([x, Y1(x)]); } path([...a, ...b.slice().reverse()]); g.closePath(); fill('#1d4478'); path(a); ink(LAMP, 0.95, 1.5); path(b); ink(LAMP, 0.95, 1.5); for (let n = 0; n < 46; n++) { const [q, w, e] = RND[n], x = L + mod(q * 1240 + now * 58, R - L), y = lerp(Y0(x), Y1(x), 0.08 + w * 0.84); seg(x, y, x + 18 + e * 26, y, LAMP, 0.6, 1); } for (const [x, y, w] of [[70, 244, 26], [330, 168, 24], [-90, 240, 30], [480, 236, 30]]) { shape([[x - w, y + 8], [x - w * 0.8, y - w * 0.5, x, y - w * 0.5], [x + w * 0.9, y - w * 0.4, x + w, y + 8]]); g.closePath(); fill('#4a5882'); ink(LAMP, 1, 1.4); }
      const k = ramp(s, 0.8, 6), X = 186, Y = 200; glow(X, Y, 80 + 70 * k, 60 + 40 * k, GOLD, 0.2 + 0.45 * k); mind(X, Y, 13, now, { gold: k }); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU, o = ramp(k, n * 0.09, n * 0.09 + 0.25), px = X + Math.cos(t) * 12 + o * 210 + o * o * 60, py = Y + Math.sin(t) * 10 + Math.sin(o * 6 + n) * 6; if (o < 1) { ell(px, py, 8 * (1 + o * 1.6), 6.4 * (1 - o * 0.4), t); fill(`rgba(92,66,50,${0.95 * (1 - o * 0.8)})`); } } for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); ell(X + t * 14, Y + 10, 18 + t * 40, 6 + t * 12); ink(LAMP, 0.75 * (1 - t), 1.2); } for (let n = 0; n < 6; n++) { const t = mod(now * 0.9 + n / 6, 1); ell(X - 22 + n * 9, Y - 6 - Math.sin(Math.PI * t) * 24, 1.8, 2.6); fill(`rgba(${LAMP},${0.9 * (1 - t) * (k < 1 ? 1 : 0.4)})`); }
    },
    // 七盏灯一盏一盏点起来；最后抓着他的绳子都松了，红火全灭，只剩一片静静的亮
    seven({ s, now, p }) {
      const o = p.out, k = o > 0.01 ? 1 : ramp(s, 0.2, 6.4) * 7.2 / 7; sky(1); hills(214, L, R, 0.6); ground(216); glow(200, 190, 130 + 300 * o, 90 + 100 * o, GOLD, 0.25 + 0.4 * o); for (let n = 0; n < 7; n++) { const a = Math.PI * (1.02 + (n / 6) * 0.96), x = 200 + Math.cos(a) * 152, y = 214 + Math.sin(a) * 128 + 12, on = ramp(k * 7, n, n + 0.7); g.beginPath(); g.rect(x - 15, y, 30, 7); fill('#4a3028'); ink(ORA, 0.9, 1.1); seg(x, y + 7, x, 230, STRAW, 0.85, 3); lamp(x - 6, y, 1.35, now + n, on); }
      const f = o > 0.01 ? ramp(s, 1, 4) * o : 0; for (const [n, x] of [[0, 108], [1, 292]]) { const e = n ? 1 : -1; shape([[x - 17, 246], [x - 16, 228, x - 3, 222], [x + 13, 222, x + 17, 246]]); g.closePath(); fill('#33426b'); ink(LAMP, 0.9, 1.2); if (f < 0.05) rope(curve(x, 228, (x + 200) / 2, 214, 200 + e * 10, 204), RED, 0.95, 3); else rope(curve(x, 228, x - e * lerp(40, 14, f), lerp(214, 250, f), x - e * lerp(82, 42, f), lerp(204, 254, f)), '150,84,80', 0.8, 2.6); } for (const [n, x] of [[0, 150], [1, 250], [2, 200]]) { const u = o > 0.01 ? 1 - ramp(s, 1.6 + n * 0.8, 2.6 + n * 0.8) : 1; fire(x, 258, 18, 25 * u, now + n, u); if (u < 0.9) { ell(x, 258, 12, 3.4); fill('#1a2036'); ink(PALE, 0.7, 1); smoke(x, 254, 28, now + n, (1 - u) * (1 - ramp(s, 5.4, 7.3) * 0.7)); } }
      calm(200, 210, now, ramp(o, 0.6, 1), 260, 0.34); mind(200, 200, lerp(11, 15, o), now * (1 - o * 0.5), { gold: 1 }); for (const r of [22, 32]) ring(200, 200, r, GOLD, 0.7 * Math.max(0.3, o), 1.1); void lotus; void pad; void pond; void talk; void flame;
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
