// 《道德经》第 32 章的画面：挂不上名字木牌的金光；拿绳子也拉不动的一小段原木；守着原木的君主，人和车和鸟自己来了；地上的水气和天上的云合在一起，落下露水；一家一罐，装得一样多；原木分开，挂上名字；刀停下来，留着剩下的半段；在崖边停住脚的人；山里的溪流都流进大海。没有情节，只画经文说的关系。
// 和第 1 到 31 章同一套说法：道 = 没有边的金光；朴 = 没雕过的原木（第 15、19、28 章）；名字 = 木牌（第 14、25 章）；王 = 紫光，在高台的伞盖下（第 17、23 章）；照着道做事的人 = 金光点，别人 = 蓝白光点；硬来的、想再切下去的 = 橙色（第 28、29 章）；虚线 = 本来的样子、没有去做的（第 14、15 章）。
// 这一章自己的说法：甘露 = 金色的水珠，道给的，谁都有一样多。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, LEAF, WARM, taoProps } from './tao-te-ching-30.js';

export const BEATS = [
  { at: '永远没有名字', set: 'tags', dur: 8, p: {} },
  { at: '天下却没有谁能让它臣服', set: 'pull', dur: 8, p: {} },
  { at: '万物就会自己来归顺', set: 'guests', dur: 8, p: {} },
  { at: '天和地相交合', set: 'dew', dur: 8, p: {} },
  { at: '没有谁命令', set: 'share', dur: 8, p: {} },
  { at: '开始被剖开制作', set: 'named', dur: 8, p: {} },
  { at: '也就要知道停下', set: 'knife', dur: 8, p: {} },
  { at: '就不会有危险', set: 'cliff', dur: 7.5, p: {} },
  { at: '就像河流山溪流向江海', set: 'sea', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));

const GRAIN = '214,176,140';
const TAGS = [[-1, 0.2, 120, 252, 0.3], [1, 1, 282, 246, -0.5], [-1, 1.9, 176, 264, 0.9], [1, 2.8, 232, 260, -0.2], [-1, 3.7, 78, 262, -0.7], [1, 4.5, 322, 264, 0.6]];
const WISPS = (() => { const q = seeded(3201); return Array.from({ length: 62 }, (_, n) => [L + ((n + q()) / 62) * (R - L), 26 + q() * 40, q() * TAU, 0.6 + q() * 0.6]); })();
const DROPS = (() => { const q = seeded(3203); return Array.from({ length: 120 }, () => [L + q() * (R - L), q(), 0.7 + q() * 0.6]); })();
// 来的人：[从哪一边, 停在哪 x, y, 先后]
const COMERS = (() => { const q = seeded(3211); return Array.from({ length: 22 }, (_, n) => { const e = n % 2 ? 1 : -1, r = Math.floor(n / 2); return [e, 200 + e * (56 + (r % 4) * 34 + q() * 16), 236 + (r % 3) * 14 + q() * 6, q()]; }); })();
// 溪流：[源头 x, y, 转弯 x, y, 入海 x, 粗细, 先后]
const RILLS = [[-330, 96, -260, 160, -170, 9, 0.2], [-190, 104, -130, 150, -60, 8, 0.5], [18, 92, 40, 148, 104, 9, 0], [92, 100, 150, 140, 142, 7, 0.35], [186, 84, 214, 150, 200, 12, 0.1], [300, 98, 250, 146, 262, 7, 0.45], [386, 90, 352, 152, 306, 9, 0.2], [540, 98, 480, 156, 440, 9, 0.3], [700, 94, 640, 156, 570, 9, 0.5]];

const sets = (K0) => {
  const K = taoProps(K0);
  const { g, at, ell, fill, hills, ink, path, seg, sky, spokes, haze, dashed, fade, man, sage, shape, box, shade, house, sides, tree, gaze, terrace, king, pot, field } = K;
  /** 一段原木，中心在原点，长 200、粗 96；from、to 只画哪一段（0 到 1） */
  const log = (glow = 0, from = 0, to = 1) => {
    const x0 = lerp(-94, 94, from), x1 = lerp(-94, 94, to), body = () => { g.beginPath(); g.moveTo(x0, -48); g.lineTo(x1, -48); g.lineTo(x1, 48); g.lineTo(x0, 48); g.ellipse(x0, 0, 19, 48, 0, Math.PI / 2, Math.PI * 1.5); g.closePath(); };
    body(); { const q = g.createLinearGradient(0, -48, 0, 48); q.addColorStop(0, '#8a6b57'); q.addColorStop(1, '#3b2d30'); g.fillStyle = q; g.fill(); } g.save(); g.clip(); for (let n = 0; n < 13; n++) { const yy = Math.sin((-1 + (n + 0.5) / 6.5) * 1.5) * 48, pts = []; for (let x = x0 - 20; x <= x1; x += 6) pts.push([x, yy + Math.sin(x * 0.07 + n * 2.1) * 2.2]); if (pts.length > 1) { path(pts); ink(GRAIN, n % 3 ? 0.4 : 0.65, 1.1); } } for (const [kx, ky] of [[-46, -14], [36, 18]]) for (let n = 1; n < 5; n++) { ell(kx, ky, n * 4.6, n * 2.7, 0.1); if (n === 1) fill('#2a2024'); ink(GRAIN, 0.8, 1); } g.restore(); body(); ink(glow > 0.5 ? GOLD : GRAIN, 1, 2.4);
    ell(x1, 0, 23, 48); fill('#a2806a'); ink('250,224,186', 1, 2.2); for (let n = 1; n < 7; n++) { ell(x1 + n * 0.3, n * 0.4, 23 * (1 - n / 7), 48 * (1 - n / 7)); ink('90,62,48', 0.75, 1.1); }
  };
  /** 名字：挂着绳的木牌，绳结在原点 */
  const tag = (x, y, rot = 0, a = 1, z = 1) => at(x, y, rot, () => fade(a, () => { g.scale(z, z); path([[-5, 9], [0, 0], [5, 9]]); ink(WARM, 1, 1.2); g.beginPath(); g.roundRect(-9, 9, 18, 30, 2); fill('#8a6b50'); ink(WARM, 1, 1.4); for (const [d, w] of [[18, 4.5], [29, 4.5]]) seg(-w, d, w, d, '66,40,34', 1, 1.8); }));
  const drop = (x, y, r, a = 1) => { if (a <= 0.01) return; haze(x, y, r * 4.4, 0.5 * a); g.beginPath(); g.moveTo(x, y - r * 2.1); g.quadraticCurveTo(x + r * 1.2, y - r * 0.4, x + r, y + r * 0.2); g.arc(x, y + r * 0.2, r, 0, Math.PI); g.quadraticCurveTo(x - r * 1.2, y - r * 0.4, x, y - r * 2.1); g.closePath(); fill(`rgba(${WARM},${a})`); ink(GOLD, a, 0.8); };
  const bird = (x, y, z, now, e) => { const f = Math.sin(now * 7 + x * 0.1) * 5; g.beginPath(); g.moveTo(x - 12 * z, y - f * z); g.quadraticCurveTo(x - 5 * z, y - 5 * z, x, y); g.quadraticCurveTo(x + 5 * z, y - 5 * z, x + 12 * z, y - f * z); ink(LAMP, 0.95, 1.6); seg(x - e * 2, y, x + e * 5 * z, y + 1, LAMP, 0.95, 2.2); };
  /** 牛拉的车，朝 e 走 */
  const cart = (x, y, e, t) => at(x, y, 0, () => { g.scale(e, 1); shade(6, 2, 52, 5); for (const [a, p] of [[24, 0], [30, 2], [46, 3], [52, 5]]) seg(a, -13, a + Math.sin(t * 3 + p) * 4, 0, PALE, 1, 2.4); g.beginPath(); g.moveTo(18, -22); g.bezierCurveTo(24, -32, 46, -31, 54, -27); g.quadraticCurveTo(62, -32, 69, -24); g.quadraticCurveTo(70, -17, 64, -16); g.quadraticCurveTo(58, -15, 55, -11); g.lineTo(22, -11); g.quadraticCurveTo(17, -14, 18, -22); g.closePath(); fill('#2f3d66'); ink(LAMP, 1, 1.4); for (const d of [0, 5]) { g.beginPath(); g.moveTo(60 + d, -28); g.quadraticCurveTo(63 + d, -37, 69 + d, -36); ink(WARM, 1, 1.5); } seg(-4, -15, 50, -20, CLAY, 1, 2); box(-36, -28, 34, 14, '#4b3831', CLAY, 1, 1.2); for (const d of [-29, -19, -9]) { ell(d, -30, 6, 6); fill('#7a6242'); ink(WARM, 0.9, 1); } spokes(-19, -10, 11, t * 1.4, CLAY, 1); });

  return {
    // 木牌一块一块挂上去，都从光里穿过去，掉在地上
    tags({ s, now, half }) {
      field(222, half); const b = 0.5 + 0.5 * Math.sin(now * 0.9); haze(200, 128, 200 + b * 8, 0.62, GOLD, 1.15); haze(200, 128, 86, 0.7); for (let n = 0; n < 60; n++) { const t = n * 2.399 + now * 0.05, r = 12 + Math.sqrt(n) * 13.5; ell(200 + Math.cos(t) * r * 1.2, 128 + Math.sin(t) * r * 0.86, 1.2, 1.2); fill(`rgba(255,240,200,${0.8 * (1 - n / 66)})`); }
      for (const [e, t0, tx, ty, r] of TAGS) { const a = cl((s - t0) / 1), f = cl((s - t0 - 1) / 1.1), hx = 200 + e * 160, X = a < 1 ? lerp(hx, 200 + (tx - 200) * 0.36, ease(a)) : lerp(200 + (tx - 200) * 0.36, tx, f), Y = a < 1 ? lerp(226, 82, a) - Math.sin(a * Math.PI) * 24 : lerp(82, ty - 24, f * f); if (s > t0) tag(X, Y, a < 1 ? 0 : r * 2.2 * f, 1, 1.05); }
      [[34, 238], [56, 256], [366, 238], [344, 256]].forEach(([x, y], n) => { man(x, y - Math.abs(Math.sin(s * 3.4 + n)) * 5 * (s < 5.6 ? 1 : 0), 6); });
    },
    // 君主叫人用绳子拉这一小段木头，绳子断了，木头没有动
    pull({ s, now, half }) {
      field(200, half); sides(210, 1.1); terrace(66, 214, 0.86, now); king(66, 160, 6.6); const on = ramp(s, 0.2, 1.6), snap = ramp(s, 4.4, 5.6), tug = on * (1 - snap) * Math.sin(now * 8), X = 236, Y = 226; haze(X, Y - 6, 90, 0.35 + 0.5 * snap); shade(X, 246, 50, 6); at(X, Y, 0, () => { g.scale(0.4, 0.4); log(snap); });
      for (const e of [-1, 1]) for (let r = 0; r < 2; r++) { const hx = X + e * 34, hy = Y - 6 + r * 14, mx = X + e * 104 + e * tug * 2, my = 228 + r * 16; if (snap < 0.02) { path([[hx, hy], [lerp(hx, mx, on), lerp(hy, my, on)]]); ink(HOT, 1, 2.2); g.beginPath(); g.ellipse(hx - e * 4, Y, 5, 20, 0, 0, TAU); ink(HOT, on, 2); } else { const pts = [], end = lerp(hx, X + e * 66, snap); for (let u = 0; u <= 1.001; u += 0.1) pts.push([lerp(end, mx + e * 14 * snap, u), lerp(lerp(hy, my + 9, snap), my + 6 * snap, u) + Math.sin(u * 9 + r) * 4 * snap]); path(pts); ink(HOT, 1, 2.2); } for (let n = 0; n < 3; n++) man(mx + e * n * 13 + e * snap * (14 + n * 3), my + (n % 2) * 4 + snap * 5, 5.4); }
    },
    // 君主守着这段原木；人、牛车、飞鸟，自己从两边来
    guests({ s, now, half }) {
      field(196, half); sides(206, 1); terrace(200, 226, 1.14, now); const b = ramp(s, 0.4, 2.4); haze(200, 150, 150, 0.75 * b); at(182, 152, 0, () => { g.scale(0.23, 0.23); log(1); }); king(224, 152, 6);
      for (const [x, z, o] of [[62, 0.76, 0], [340, 0.76, 0.5], [-60, 0.8, 0.9], [470, 0.8, 1.2]]) tree(x, 204, z * ramp(s, 1 + o, 5 + o), now); for (const [e, x, y, o] of COMERS) { if (e < 0 && y > 238 && x < 150) continue; const u = ramp(s, o * 2.6, 3.4 + o * 3); const X = lerp(200 + e * 330, x, u); man(X, y - Math.abs(Math.sin(now * 4 + o * 9)) * 1.6 * (1 - u), 5.2); }
      const u0 = ramp(s, 0.4, 5.6); cart(lerp(-150, 60, u0), 258, 1, u0 * 14); for (let n = 0; n < 9; n++) { const e = n % 2 ? 1 : -1, u = ramp(s, n * 0.25, 5 + n * 0.25); bird(lerp(200 + e * 300, 200 + e * (74 + n * 11), u) + Math.sin(now * 0.8 + n) * 5, lerp(20, 62 + (n % 4) * 15, u) + Math.sin(now * 1.1 + n) * 3, 0.8, now, -e); }
    },
    // 地上的气往上升，天上的云往下来，合到一起，落下金色的露水
    dew({ s, now, half }) {
      field(226, half); const meet = ramp(s, 0.2, 3.4), rain = ramp(s, 3, 4.2); haze(200, 118, 160, 0.5 * meet, GOLD, 2);
      for (const [x, w, t, k] of WISPS) { if (Math.abs(x - 200) > half + 60) continue; const y0 = lerp(222, 136, meet) + Math.sin(t) * 10; g.beginPath(); for (let u = 0; u <= 1.001; u += 0.05) g.lineTo(x + (u - 0.5) * w * 2.2 + Math.sin(now * 0.4 + t) * 6, y0 - Math.sin(u * 7 + now * 0.7 + t) * 6 * k); ink('150,206,196', 0.75, 2); }
      for (const [x, w, t] of WISPS) { if (Math.abs(x - 200) > half + 60) continue; const y = lerp(-30, 94, meet) + Math.cos(t) * 13, X = x + Math.sin(now * 0.2 + t) * 8; for (const [dx, dy, r] of [[-w * 0.6, 4, 0.5], [w * 0.6, 4, 0.46], [0, 0, 0.72]]) { ell(X + dx, y + dy, w * r, w * r * 0.44); fill('rgba(34,50,92,0.92)'); g.beginPath(); g.ellipse(X + dx, y + dy, w * r, w * r * 0.44, 0, Math.PI * 1.05, Math.PI * 1.95); ink(LAMP, 0.75, 1.2); } }
      for (const [x, o, v] of DROPS) { if (Math.abs(x - 200) > half + 10) continue; const u = (now * 0.42 * v + o) % 1; drop(x, lerp(136, 250, u), 1.7, rain * Math.sin(Math.PI * u)); }
      // 近处的大叶子，露水挂在叶尖
      for (const [x, y, len, e, o] of [[96, 292, 120, 1, 0], [120, 296, 100, -1, 0.4], [292, 292, 122, -1, 0.2], [272, 296, 96, 1, 0.6], [196, 300, 84, 1, 0.8], [-110, 294, 124, 1, 0.3], [-90, 296, 104, -1, 0.5], [500, 294, 124, -1, 0.2], [490, 296, 100, 1, 0.7]]) { const w = Math.sin(now * 0.9 + o * 9) * 2, tx = x + e * len * 0.78, ty = y - len * 0.5 + w + 5 * rain, cx = x + e * len * 0.26, cy = y - len * 0.94; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(cx - e * 6, cy - 8, tx, ty); g.quadraticCurveTo(cx + e * 14, cy + 30, x + e * 6, y); g.closePath(); fill('#1f4a4c'); ink(LEAF, 1, 1.6); g.beginPath(); g.moveTo(x + e * 2, y); g.quadraticCurveTo(cx + e * 3, cy + 9, tx, ty); ink(LEAF, 0.7, 1); drop(tx, ty + 8, 5.4 * ramp(s, 4 + o, 6.4 + o), rain); for (const u of [0.45, 0.68]) drop(lerp(lerp(x, cx, u), lerp(cx, tx, u), u), lerp(lerp(y, cy, u), lerp(cy, ty, u), u) + 2, 3 * ramp(s, 4.4 + o, 6.8 + o), rain); }
    },
    // 大屋子、小屋子，门前的罐子装得一样满；管事的人没有开口
    share({ s, now, half }) {
      field(186, half); const k = ramp(s, 0.6, 6.4); for (const [x, z] of [[46, 1.25], [118, 0.7], [180, 0.95], [246, 0.6], [-70, 0.9], [-180, 1.2], [470, 0.8], [590, 1.2]]) house(x, 198, z); terrace(330, 204, 0.72, now); king(330, 159, 5.8);
      for (const [x, o, v] of DROPS) { if (Math.abs(x - 200) > half + 10) continue; const u = (now * 0.36 * v + o) % 1; drop(x, lerp(-30, 238, u), 1.9, Math.sin(Math.PI * u) * (1 - ramp(s, 6.4, 8))); }
      for (const x of [42, 114, 180, 246, 316, -70, -180, 440, 560]) { shade(x, 258, 26, 5); pot(x, 256, 46, 0.72 * k); man(x + 29, 251 + Math.sin(now * 1.4 + x) * 0.8, 5.4); } const y = 256 - 46 * 0.84 * 0.72; dashed(() => seg(14, y, 380, y, GOLD, 0.95 * ramp(s, 6.2, 7.4), 1.4), [5, 5]);
    },
    // 原木分成三件东西，每件挂上一块名字
    named({ s, now, half }) {
      field(204, half); sides(214, 1.1); const cut = ramp(s, 0.8, 2.6), made = ramp(s, 2.4, 4.4); shade(200, 250, 160, 9); fade(1 - made, () => { for (let n = 0; n < 3; n++) at(200 + (n - 1) * 26 * cut, 206, 0, () => { g.scale(0.9, 0.9); log(0, n / 3, (n + 1) / 3); }); });
      if (cut < 0.1) for (const x of [172, 229]) seg(x, 158, x, 254, WARM, ramp(s, 0.2, 0.8), 2.4); dashed(() => { g.beginPath(); g.rect(115, 163, 186, 86); ink(GRAIN, 0.75 * made, 1.5); }, [6, 6]);
      const W0 = '#6d5348', T = [() => { g.beginPath(); g.moveTo(-34, -30); g.quadraticCurveTo(-28, 2, -13, 2); g.lineTo(13, 2); g.quadraticCurveTo(28, 2, 34, -30); g.closePath(); fill(W0); ink(GRAIN, 1, 1.8); ell(0, -30, 34, 9); fill('#2a2024'); ink(GRAIN, 1, 1.8); }, () => { g.beginPath(); g.moveTo(-23, -40); g.bezierCurveTo(-20, -78, 20, -78, 23, -40); ink(GRAIN, 1, 2.6); g.beginPath(); g.moveTo(-26, -40); g.lineTo(-20, 0); g.quadraticCurveTo(0, 6, 20, 0); g.lineTo(26, -40); g.closePath(); fill(W0); ink(GRAIN, 1, 1.8); for (let n = -2; n <= 2; n++) seg(n * 9, -36, n * 7.4, 2, GRAIN, 0.55, 1); for (const y of [-28, -10]) { const w = 21 - y * 0.1; g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(0, y + 8, w, y); ink(WARM, 0.9, 1.8); } ell(0, -40, 26, 7); fill('#2a2024'); ink(GRAIN, 1, 1.8); }, () => { for (const [a, b] of [[-26, -31], [26, 31], [-12, -15], [12, 15]]) { seg(a, -30, b, Math.abs(a) > 15 ? 2 : -6, GRAIN, 1, 5.4); seg(a, -30, b, Math.abs(a) > 15 ? 1 : -7, '109,83,72', 1, 2.8); } shape([[-40, -30], [-28, -43], [28, -43], [40, -30]], '#836556', GRAIN, 1, 1.8); box(-40, -30, 80, 6, W0, GRAIN, 1, 1.6); }];
      T.forEach((f, n) => { const q = ramp(s, 2.6 + n * 0.3, 4.4 + n * 0.3); at(74 + n * 126, 248, 0, () => fade(q, () => { g.scale(1.1, 1.1); f(); })); const u = ramp(s, 4.6 + n * 0.8, 5.8 + n * 0.8); if (u > 0) tag([74, 200, 326][n], lerp(20, [128, 98, 118][n], u), Math.sin(now * 1.6 + n) * 0.06, cl(u * 3), 1.6); });
    },
    // 刀还想照着橙色虚线切下去；停住了，刀放下，剩下的原木亮起来
    knife({ s, now, half }) {
      field(204, half); sides(214, 1.1); const put = ramp(s, 3.2, 5.2), chop = s < 3 ? Math.abs(Math.sin(s * 2.1)) : 0; shade(200, 252, 150, 9); haze(222, 204, 130, 0.2 + 0.6 * ramp(s, 4.8, 7), GOLD, 1.2);
      for (let n = 2; n >= 0; n--) { const q = ramp(s, 0.4 + n * 0.75, 1.1 + n * 0.75), x = 94 - n * 29; if (q > 0) at(lerp(140, x, q), 224 + (n % 2) * 6 - Math.sin(q * Math.PI) * 14, -0.1 * n, () => { g.scale(0.62, 0.62); log(0, 0.45, 0.55); }); } at(222, 204, 0, () => { g.scale(0.94, 0.94); log(ramp(s, 5, 6), 0.08, 1); });
      const want = 1 - ramp(s, 4.4, 6); dashed(() => { for (let n = 0; n < 5; n++) seg(162 + n * 32, 152, 162 + n * 32, 256, HOT, want, 2.6); }, [7, 6]);
      const kx = lerp(162, 262, put), ky = lerp(lerp(112, 138, chop), 268, put), rot = lerp(Math.PI / 2, 0, put); at(kx, ky, rot, () => { g.beginPath(); g.moveTo(-26, -5); g.quadraticCurveTo(6, -9, 34, -5); g.quadraticCurveTo(28, 6, 8, 8); g.quadraticCurveTo(-10, 9, -26, 6); g.closePath(); fill('#a9b7ae'); ink('220,232,206', 1, 1.5); box(-58, -3.4, 32, 7, '#7f8a74', CLAY, 1, 1.3); ell(-65, 0, 7.5, 7.5); ink('196,206,170', 1, 3); }); sage(lerp(kx - 16, 348, put), lerp(ky - 48, 244, put), 8.5, now);
    },
    // 走到崖边，停住；石头掉下去，橙色虚线是再往前的路
    cliff({ s, now }) {
      sky(); hills(250, L, R, 0.9); const X = 238; g.beginPath(); g.moveTo(L, 176); g.lineTo(X - 6, 172); g.quadraticCurveTo(X + 8, 176, X - 2, 192); g.quadraticCurveTo(X - 22, 214, X - 8, 244); g.quadraticCurveTo(X - 30, 280, X - 14, 420); g.lineTo(L, 420); g.closePath(); fill('#25304f'); ink(LAMP, 1, 1.7); for (let n = 0; n < 34; n++) { const x = X - 20 - n * 19; seg(x, 190 + (n % 3) * 10, x - 7, 222 + (n % 4) * 12, PALE, 0.32, 0.9); seg(x + 6, 246 + (n % 3) * 6, x - 2, 274, PALE, 0.22, 0.9); } for (const [x, z] of [[-60, 1.1], [-210, 1]]) K.bush(x, 174, z); tree(48, 175, 0.8, now);
      { const q = g.createLinearGradient(0, 200, 0, 300); q.addColorStop(0, 'rgba(6,9,20,0)'); q.addColorStop(1, 'rgba(6,9,20,0.95)'); g.fillStyle = q; g.fillRect(X + 2, 200, R - X, 300); }
      const go = ramp(s, 0.2, 3.8), x = lerp(74, 212, go); for (let n = 0; n < 12; n++) { const fx = 74 + n * 11.6; if (fx > x - 10) break; K.foot(fx, 178 + (n % 2) * 5, 0.8, 0); } dashed(() => { g.beginPath(); g.moveTo(X + 6, 166); g.lineTo(300, 166); g.quadraticCurveTo(340, 168, 346, 262); ink(HOT, 0.95 * ramp(s, 3.4, 4.8), 2.4); }, [7, 6]);
      for (let n = 0; n < 5; n++) { const u = cl((s - 3.6 - n * 0.3) / 1.7); if (u > 0 && u < 1) at(X + 6 + n * 5 + u * 14, 178 + u * u * 120, u * 6 + n, () => shape([[-5, -3], [2, -6], [6, 1], [-1, 5]], '#46527c', LAMP, 1 - u * 0.5, 1)); }
      for (let n = 0; n < 4; n++) man(lerp(-46 - n * 24, 172 - n * 25, ramp(s, 0.8, 4.8 + n * 0.3)), 168 + (n % 2) * 5, 5.6); sage(x, 164, 8.5, now); gaze(x, 164, 0.9, 80, ramp(s, 3.4, 4.6), GOLD, 0.3);
    },
    // 山里的溪流一条条流下来，都到海里
    sea({ s, now, half }) {
      sky(); hills(98, L, R, 1); for (let n = 0; n < 13; n++) { const x = L + 40 + n * 100 + (n % 3) * 22, h = 58 + ((n * 37) % 40), y = 124; shape([[x - 80, y], [x - 52, y - h * 0.4], [x - 38, y - h * 0.46], [x - 16, y - h * 0.86], [x - 6, y - h * 0.84], [x + 4, y - h], [x + 20, y - h * 0.68], [x + 34, y - h * 0.62], [x + 54, y - h * 0.26], [x + 84, y]], n % 2 ? '#1f2d55' : '#263665', LAMP, 0.9, 1.4); for (let m = 1; m < 5; m++) seg(x + m * 7, y - h + m * 9, x + m * 9 - 4, y - h + m * 9 + 18, PALE, 0.4, 0.8); }
      g.fillStyle = '#1a2a4a'; g.fillRect(L, 122, R - L, 400); const shore = (x) => 222 + Math.sin(x * 0.021) * 6 + Math.sin(x * 0.05) * 2.5; for (const [x, y, z] of [[70, 172, 0.42], [176, 160, 0.34], [244, 178, 0.4], [334, 192, 0.42], [12, 188, 0.46], [-110, 190, 0.6], [500, 188, 0.6]]) K.bush(x, y, z); for (const [x, y] of [[92, 190], [282, 176], [388, 178], [-210, 186], [620, 188]]) house(x, y, 0.42);
      for (const [x0, y0, cx, cy, x1, w, o] of RILLS) { const k = ramp(s, 0.2 + o * 2, 4 + o * 2.4), a = [], b = [], mid = []; if (k < 0.05) continue; const y1 = shore(x1) + 6; for (let u = 0; u <= k + 0.001; u += 0.04) { const v = 1 - u, X = v * v * x0 + 2 * v * u * cx + u * u * x1 + Math.sin(u * 13 + x0) * 5, Y = v * v * y0 + 2 * v * u * cy + u * u * y1, ww = lerp(1.2, w, u); a.push([X - ww, Y]); b.unshift([X + ww, Y]); mid.push([X, Y]); } path([...a, ...b]); g.closePath(); fill('#3a72b8'); path(a); ink(LAMP, 0.95, 1.3); path(b); ink(LAMP, 0.95, 1.3); mid.forEach(([X, Y], n) => { const ww = lerp(1.2, w, n * 0.04) * 0.55, v = (now * 0.9 + n * 0.37) % 1; if (n % 2 && ww > 1.6) { g.beginPath(); g.moveTo(X - ww, Y + v * 5); g.quadraticCurveTo(X, Y + v * 5 + 2.6, X + ww, Y + v * 5); ink(LAMP, 0.85 * Math.sin(Math.PI * v), 1); } }); }
      const full = ramp(s, 3.4, 7), pts = []; for (let x = L; x <= R; x += 10) pts.push([x, shore(x)]); path([...pts, [R, 700], [L, 700]]); g.closePath(); fill('#24508e'); path(pts); ink(LAMP, 1, 1.8); haze(200, 256, 220, 0.75 * full, GOLD, 1.9); for (let n = 0; n < 7; n++) for (let m = 0; m < 22; m++) { const x = L + ((m * 59 + n * 31 + now * (4 + n)) % (R - L)), y = 234 + n * 8, w = 8 + n * 2; if (Math.abs(x - 200) > half + 20) continue; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 4, x + w, y); ink(n % 2 ? WARM : LAMP, n % 2 ? 0.3 + 0.6 * full : 0.5, 1.2); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
