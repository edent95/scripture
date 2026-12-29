// 《约伯记》第 40 章的画面：约伯捂住嘴；耶和华从旋风里叫他看两头巨兽。
// 贝希摩斯：说不准是什么的巨兽，像一座长了毛的山，不画成河马。利维坦：海里的巨兽，一身盾牌一样的鳞甲、方重的头，不画成鳄鱼，也不画成中国龙。
// titans 里这两头兽的画法第 41 章也用。约伯 = 金；渔夫、商人 = 蓝白；骄傲的人和恶人 = 红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, HOLY, RED } from './job-kit.js';
import { RND, mod, wild } from './job-38.js';

const CLAYLINE = '226,182,140', GREEN = '150,206,186', HIDE = '196,220,206', SCALE = '176,226,232';

export function titans(K) {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K;
  const W = wild(K), { glow, dim, part, along, spline, tube, union, inside, shade } = W;
  const rot2 = ([x, y], [a, b], t) => [a + (x - a) * Math.cos(t) - (y - b) * Math.sin(t), b + (x - a) * Math.sin(t) + (y - b) * Math.cos(t)];
  /** 贝希摩斯，头朝右，脚在 y，k = 1 时身长约 260、高约 160。graze 低头吃草 0 到 1；tail 尾巴挺起多少；bones 看得见骨架多少；lie 趴下 */
  const behemoth = (x, y, k, { graze = 0, tail = 0.4, bones = 0, lie = 0, face = 1, step = 0, after } = {}, now = 0) => at(x, y, 0, () => {
    g.scale(k * face, k); const w = 1.3 / Math.max(1, k * 0.8), c = HIDE, br = Math.sin(now * 1.3) * 1.2, f = shade(-160, 0, '#566a68', '#151d2a'), dn = lie * 34;
    const leg = (hx, hy, r, far, ph) => { const q = Math.sin(step * now * 2 + ph) * 6 * step; return tube([[hx, hy + dn, r * 1.35], [hx + 3 + q * 0.4, hy + 34 + dn * 0.6, r], [hx - 2 + q, -20, r * 0.82], [hx + q, -7, r * 0.92], [hx + 1 + q, -3, r * 0.96]], 5); };
    const T = [[-104, -84 + dn, 17], [-132, -92 + dn - tail * 16, 12.5], [-154, -96 + dn - tail * 42, 9], [-168 + tail * 8, -102 + dn - tail * 76, 6], [-176 + tail * 20, -98 + dn - tail * 112, 1.4]], tl = tube(T, 7);
    const D = graze, hd = [[78, -104 + dn, 40], [108 - D * 2, -98 + D * 16 + dn, 31], [130 - D * 6, -84 + D * 32 + dn, 25], [150 - D * 12, -66 + D * 41 + dn * 0.9, 18], [160 - D * 15, -56 + D * 43 + dn * 0.8, 14]], head = tube(hd, 7);
    const torso = tube([[-96, -80 + dn, 30], [-70, -84 + dn, 42], [-22, -86 + dn, 46 + br], [34, -98 + dn, 51 + br * 0.6], [76, -104 + dn, 42]], 8);
    const far = [leg(-60, -58, 17, 1, 1), leg(50, -58, 16, 1, 3)], near = [leg(-82, -60, 19, 0, 0), leg(70, -60, 18, 0, 2)];
    union([tl], { f: shade(-200, -60, '#4a5e54', '#2a3840'), c, w }); inside([tl], () => { const S = spline(T, 7); S.forEach(([u, v, r], i) => { if (i % 2) for (const e of [-1, 1]) { g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u - 5, v + e * r * 0.5 + 2, u - 1, v + e * r); ink(c, 0.55, 0.9 * w); } }); });
    union(far, { f: '#111826', c, a: 0.55, w: w * 0.9 });
    // 背脊上一排钝的硬块
    const spine = spline([[-104, -106 + dn], [-68, -126 + dn], [-20, -133 + dn], [36, -150 + dn], [78, -145 + dn], [112, -128 + D * 14 + dn]], 5); spine.forEach(([u, v], i) => { if (i % 2) return; const r = 5.5 + 3.5 * Math.sin((i / spine.length) * Math.PI); path([[u - r, v + 5], [u - r * 0.7, v - r * 0.5], [u + r * 0.1, v - r * 0.95], [u + r * 0.8, v - r * 0.35], [u + r, v + 5]]); g.closePath(); fill('#3a4c50'); ink(c, 0.95, w); });
    const all = [...near, torso, head]; union(all, { f, c, w: w * 1.1 });
    inside(all, () => {
      for (let r = 0; r < 7; r++) for (let n = 0; n < 34; n++) { const [a, b, d] = RND[(n + r * 34) % 480], u = -112 + n * 7 + a * 5, v = -146 + r * 17 + b * 8 + dn, z = 7 + d * 7; g.beginPath(); g.moveTo(u, v); g.quadraticCurveTo(u - 1, v + z * 0.6, u - 4.5, v + z); ink(c, 0.2 + d * 0.16, 0.8 * w); } // 身上的毛
      glow(-10, -34 + dn, 110, 20, '4,8,16', 0.85); for (const [P, a] of [[[[44, -140 + dn], [62, -112 + dn], [52, -74 + dn], [58, -52 + dn]], 0.75], [[[-62, -120 + dn], [-44, -98 + dn], [-54, -70 + dn], [-66, -52 + dn]], 0.7], [[[84, -136 + dn], [98, -112 + D * 8 + dn], [90, -84 + D * 8 + dn], [78, -66 + dn]], 0.6]]) { path(spline(P, 6)); ink(c, a, 1.3 * w); }
      for (let n = 0; n < 5; n++) { const [u, v] = hd[2]; g.beginPath(); g.arc(u - 22 + n * 3, v - 6 + n * 2.6, 12 + n * 4, 0.9, 2); ink(c, 0.4, 0.8 * w); }
    });
    // 蹄趾
    for (const p of near) { const yb = Math.max(...p.map((q) => q[1])), q = p.filter(([, v]) => v > yb - 9).map((z) => z[0]), a = Math.min(...q), b = Math.max(...q); for (let n = 0; n < 4; n++) { const u = lerp(a + 3, b - 3, n / 3); g.beginPath(); g.moveTo(u - 4.6, yb + 1); g.quadraticCurveTo(u - 4, yb - 8, u, yb - 8.4); g.quadraticCurveTo(u + 4, yb - 8, u + 4.6, yb + 1); g.closePath(); fill('#8f8868'); ink(GOLD, 0.95, 0.9 * w); } }
    // 肚子和胸口垂下来的长毛
    for (let n = 0; n < 30; n++) { const u = -58 + n * 4.2, v = -42 + dn * 0.94 - Math.sin((n / 29) * Math.PI) * -2, z = 11 + RND[n][1] * 9; g.beginPath(); g.moveTo(u, v - 3); g.quadraticCurveTo(u - 1, v + z * 0.5, u - 4 + Math.sin(now * 1.4 + n) * 1.2, v + z); ink(n % 3 ? HIDE : '120,146,140', 0.9, 1.5 * w); }
    { const [u, v, r] = hd[3], [m, n2, r2] = hd[4], t = Math.atan2(n2 - v, m - u), e = [hd[2][0] + 1, hd[2][1] - 8], ear = tube([[hd[1][0] - 2, hd[1][1] - 20, 4], [hd[1][0] - 14, hd[1][1] - 26, 6.4], [hd[1][0] - 26, hd[1][1] - 20, 1.4]], 5); union([ear], { f: '#42565a', c, w }); path(spline([[hd[1][0] + 8, hd[1][1] - 25], [e[0] + 2, e[1] - 6], [e[0] + 11, e[1] + 1]], 6)); ink('12,18,28', 1, 4 * w); path(spline([[hd[1][0] + 8, hd[1][1] - 27], [e[0] + 2, e[1] - 8], [e[0] + 12, e[1] - 1]], 6)); ink(c, 1, 1.6 * w); ell(e[0] + 3, e[1] + 1, 2.4, 1.9); fill('#ffd98a'); ell(e[0] + 3.4, e[1] + 1, 1, 1.5); fill('#0c1018'); ell(m + Math.cos(t - 0.9) * r2 * 0.62, n2 + Math.sin(t - 0.9) * r2 * 0.62, 2.6, 1.8, t); fill('#0a0e18'); ink(c, 0.8, 0.8 * w); path(spline([[m + Math.cos(t + 0.5) * r2, n2 + Math.sin(t + 0.5) * r2], [m - 6, n2 + r2 * 0.34], [u - 8, v + r * 0.42]], 6)); ink('10,16,26', 0.95, 1.8 * w); }
    if (bones > 0.02) dim(bones, () => { inside([...all, tl], () => { g.fillStyle = 'rgba(8,12,24,0.8)'; g.fillRect(-220, -240, 440, 260); }); const B = '240,186,110', pipe = (P) => { const p = tube(P, 6); union([p], { f: '#8a5a2e', c: B, w }); path(spline(P, 6).map(([u, v, r]) => [u - r * 0.3, v - r * 0.35])); ink('255,232,180', 0.8, 0.9 * w); for (const q of [P[0], P.at(-1)]) { ell(q[0], q[1], q[2] * 1.5, q[2] * 1.3); fill('#a87038'); ink(B, 1, w); } };
      for (let n = 0; n < 9; n++) { const u = -44 + n * 12.4, t = -118 - Math.sin((n / 8) * 1.8) * 14 + dn, d = 58 + Math.sin((n / 8) * Math.PI) * 16; path(tube([[u, t, 2.3], [u + 13, t + d * 0.4, 2.4], [u + 8, t + d * 0.8, 2.1], [u - 4, t + d, 1.5]], 6)); g.closePath(); fill('#6c7c9a'); ink('206,222,255', 1, w); }
      const V = spline([[-170 + tail * 12, -100 + dn - tail * 88], [-150, -96 + dn - tail * 38], [-104, -88 + dn], [-68, -112 + dn], [-20, -120 + dn], [36, -132 + dn], [80, -122 + dn], [106, -108 + D * 16 + dn]], 4); V.forEach(([u, v], n) => { const r = n < 8 ? 2.6 + n * 0.25 : 5.2; ell(u, v, r, r * 0.9); fill('#8a5a2e'); ink(B, 1, w); });
      pipe([[-76, -84 + dn, 5.4], [-72, -46 + dn * 0.5, 4.6]]); pipe([[-72, -44 + dn * 0.5, 4.6], [-82, -9, 4]]); pipe([[60, -92 + dn, 5.6], [72, -48 + dn * 0.5, 4.6]]); pipe([[72, -46 + dn * 0.5, 4.6], [69, -9, 4]]); pipe([[112 - D * 2, -104 + D * 16 + dn, 8], [134 - D * 6, -86 + D * 32 + dn, 7], [156 - D * 14, -60 + D * 43 + dn, 4.6]]); });
    after?.({ T, hd, all, c, w, dn, near, torso });
  });

  /** 利维坦的一段身子。P：中线 [x, y, 半宽]，从尾到头；side：肚子在走向的哪一边（1 右手边）；fin 背上有没有一排盾 */
  const coil = (P, { side = 1, fin = 1, a = 1, now = 0, top = '#2c6a78', low = '#0c1c30', dense = 1, glint = 0 } = {}) => {
    const M = Math.max(10, Math.min(40, Math.ceil(Math.max(...P.slice(1).map(([x, y], i) => Math.hypot(x - P[i][0], y - P[i][1]))) / 6))), S = spline(P, M), N = S.length, dir = (i) => { const p = S[Math.max(0, i - 1)], q = S[Math.min(N - 1, i + 1)]; return Math.atan2(q[1] - p[1], q[0] - p[0]); }, ys = S.map((s) => s[1]), out = tube(P, 10), c = SCALE; const wl = 1.2;
    let acc = 0, last = -99; if (fin) for (let i = 1; i < N - 1; i++) { acc += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]); const r = S[i][2]; if (acc - last < r * 0.52) continue; last = acc; const t = dir(i), nx = Math.sin(t) * side, ny = -Math.cos(t) * side, h = r * 0.3 + 1.5, b = [S[i][0] + nx * r * 0.94, S[i][1] + ny * r * 0.94], u = [Math.cos(t) * r * 0.34, Math.sin(t) * r * 0.34]; path([[b[0] - u[0], b[1] - u[1]], [b[0] - u[0] * 1.1 + nx * h * 0.8, b[1] - u[1] * 1.1 + ny * h * 0.8], [b[0] - u[0] * 0.3 + nx * h * 1.25, b[1] - u[1] * 0.3 + ny * h * 1.25], [b[0] + u[0] + nx * h * 0.3, b[1] + u[1] + ny * h * 0.3], [b[0] + u[0], b[1] + u[1]]]); g.closePath(); fill('#3a8290'); ink(c, 0.95 * a, 1); }
    path(out); g.closePath(); ink(c, a, wl * 2); path(out); g.closePath(); fill(shade(Math.min(...ys) - 30, Math.max(...ys) + 30, top, low));
    inside([out], () => { acc = 0; last = -99; let row = 0; for (let i = 0; i < N; i++) { if (i) acc += Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]); const [x, y, r] = S[i], t = dir(i); if (acc - last < (r * (r > 70 ? 0.2 : 0.3) + 1.2) / dense) continue; last = acc; row++; const m = r > 70 ? 11 : r > 26 ? 7 : r > 13 ? 5 : 3; for (let n = 0; n < m; n++) { const v = ((n + (row % 2) * 0.5) / m) * 2 - 1 + 0.5 / m, sz = (r / m) * 1.12, px = x + Math.sin(t) * side * -v * r, py = y - Math.cos(t) * side * -v * r, belly = v > 0.55; g.beginPath(); g.ellipse(px, py, sz * 1.15, sz * (belly ? 1.4 : 1), t, Math.PI * 0.56, Math.PI * 1.44); if (glint) { const q = Math.max(0, Math.sin(now * 1.6 - i * (1.8 / M) + n)); ink(HOLY, q * q * 0.5 * glint * a, 1.8); } ink(c, (belly ? 0.4 : 0.72) * a, belly ? 0.8 : 1.05); } }
      for (let i = 2; i < N - 2; i++) { const [x, y, r] = S[i], t = dir(i); if (i % Math.ceil(M / 5)) continue; glow(x - Math.sin(t) * side * r, y + Math.cos(t) * side * r, r * 0.8, r * 0.7, '2,6,16', 0.35); } });
    return S;
  };
  /** 火：从 (0, 0) 往 +x 喷，长 len，粗 r */
  const fire = (len, r, now, a = 1) => { if (a <= 0.01 || len < 2) return; for (const [z, c, q] of [[1, '206,70,40', 0.55], [0.76, '240,140,60', 0.8], [0.48, '255,226,150', 0.95]]) for (let n = -2; n <= 2; n++) { const l = len * z * (0.72 + 0.28 * Math.sin(now * 9 + n * 2.1 + z * 5)) * (1 - Math.abs(n) * 0.13), sp = n * r * 0.42, P = tube([[-2, sp * 0.4, r * 0.26 * z], [l * 0.3, sp * 0.9 + Math.sin(now * 7 + n) * r * 0.16, r * 0.42 * z], [l * 0.66, sp * 1.5 + Math.sin(now * 8 + n * 1.6) * r * 0.34, r * 0.26 * z], [l, sp * 1.9 + Math.sin(now * 9 + n * 1.2) * r * 0.6, 0.4]], 6); path(P); g.closePath(); fill(`rgba(${c},${q * a})`); } glow(len * 0.4, 0, len * 0.9, r * 3, '255,150,70', 0.55 * a); };
  /** 利维坦的头，脖子在 (0, 0)，朝右，长约 78。open 张嘴多大；fr 喷多长的火；eye 眼睛多亮 */
  const leviHead = (x, y, k, { r = 0, open = 0, fr = 0, eye = 0.7, smoke = 0, face = 1, teeth = 1, after } = {}, now = 0) => at(x, y, r, () => {
    g.scale(k, k * face); const c = SCALE, w = 1.25 / Math.max(1, k * 0.72), J = [6, 10], op = open * 0.62, up = -op * 0.42, U = (p) => rot2(p, J, up), D = (p) => rot2(p, J, op * 0.58);
    const skull = spline([[-26, -22], [-8, -33], [14, -37], [36, -33], [56, -24], [70, -11], [74, 1], [67, 4], [50, 3], [30, 6], [10, 11], [-14, 14]].map(U), 5), jaw = spline([[-22, 12], [2, 12], [24, 9], [46, 7], [64, 6], [70, 9], [64, 20], [44, 28], [18, 32], [-8, 30], [-26, 22]].map(D), 5);
    if (open > 0.03) { path([U([12, 8]), U([40, 4]), U([68, 3]), D([66, 8]), D([40, 9]), D([12, 11])]); g.closePath(); fill('#2a0c10'); const m = [lerp(U([44, 4])[0], D([44, 8])[0], 0.5), lerp(U([44, 4])[1], D([44, 8])[1], 0.5)]; glow(m[0] - 12, m[1], 34, 24 * open + 6, '255,140,60', 0.9 * open); path(tube([[14, 10, 3], [34, D([34, 10])[1] - 2, 3.6], [52, D([52, 9])[1] - 5 + Math.sin(now * 3) * 1.5, 1]].map((p) => p), 5)); g.closePath(); fill('#b8483c'); }
    if (fr > 0.02) at(...(() => { const a = U([56, 4]), b = D([56, 8]); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; })(), 0.04, () => fire(fr, 13 * (0.4 + open), now, 1));
    const tooth = (F, u, v, h) => { const a = F([u - 2.3, v]), b = F([u + 2.3, v]), t = F([u - 0.6, v + h]); path([a, t, b]); g.closePath(); fill('#f2ead2'); ink('255,250,230', 1, 0.7 * w); };
    if (teeth) { for (let n = 0; n < 9; n++) tooth(U, 24 + n * 5.2, 4.4 - n * 0.1, 6.4 + (n % 3 === 1 ? 4.4 : 0)); for (let n = 0; n < 8; n++) tooth(D, 26 + n * 5.2, 8 - n * 0.2, -(5.8 + (n % 3 === 2 ? 4 : 0))); }
    union([jaw], { f: shade(0, 40, '#1d4656', '#0b1a2c'), c, w }); inside([jaw], () => { for (let n = 0; n < 6; n++) { path(spline([[-20 + n * 14, 10], [-14 + n * 14, 22], [-24 + n * 15, 34]].map(D), 5)); ink(c, 0.6, w); } path(spline([[-20, 21], [16, 23], [60, 15]].map(D), 6)); ink(c, 0.45, w * 0.9); });
    union([skull], { f: shade(-44, 16, '#3f8c98', '#14303f'), c, w: w * 1.1 }); inside([skull], () => { // 头上一块块的硬甲
      for (const P of [[[-26, -10], [0, -12], [22, -16], [30, -6], [26, 8]], [[-4, -34], [2, -22], [0, -12], [-6, 0], [-4, 14]], [[22, -36], [24, -26], [22, -16]], [[30, -6], [46, -8], [60, -4], [74, 0]], [[46, -8], [50, -18], [58, -24]], [[12, -14], [8, 0], [12, 10]]]) { path(spline(P.map(U), 5)); ink('6,16,28', 0.8, 2.6 * w); path(spline(P.map(U), 5)); ink(c, 0.75, w); } for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 60], p = U([-22 + a * 88, -32 + b * 40]); ell(p[0], p[1], 0.8, 0.8); fill(`rgba(${c},0.6)`); } });
    // 眉骨、眼睛：一道横的光缝，像地平线上刚露的晨光
    { const e = U([37, -20]); glow(e[0], e[1], 26, 14, '255,206,140', 0.8 * eye); const Q = spline([[28, -19], [36, -23.4], [46, -18.4], [36, -16.6], [28, -19]].map(U), 5); path(Q); g.closePath(); fill('#ffdf96'); ink('60,30,20', 1, w); path([U([37, -22.4]), U([38, -17])]); ink('90,40,20', 1, 2 * w); path(spline([[22, -25], [36, -29], [52, -20]].map(U), 6)); ink('6,16,28', 1, 4.4 * w); path(spline([[22, -26.6], [36, -30.6], [53, -21.4]].map(U), 6)); ink(c, 1, 1.7 * w); }
    { const n = U([66, -9]); ell(n[0], n[1], 2.6, 1.7, 0.7); fill('#04090f'); ink(c, 1, w); if (smoke > 0.02) for (let m = 0; m < 10; m++) { const t = mod(now * 0.42 + m / 10, 1); glow(n[0] + 6 + t * 26 + Math.sin(t * 7 + m) * 4, n[1] - 6 - t * 58, 6 + t * 19, 6 + t * 15, '190,196,214', 0.62 * smoke * (1 - t)); } }
    // 脖子后面三片叠着的大盾
    for (let n = 2; n >= 0; n--) { const u = -20 - n * 12, h = 1 - n * 0.07; const P = spline([[u + 12, -31 * h], [u - 3, -38 * h], [u - 13, -24 * h], [u - 15, 0], [u - 12, 20 * h], [u + 2, 29 * h], [u + 12, 22 * h], [u + 7, -4]], 5, true); path(P); g.closePath(); fill(shade(-40, 34, '#347a88', '#0e2234')); ink(c, 1, w * 1.15); path(spline([[u + 4, -28 * h], [u - 6, -8], [u - 5, 14 * h], [u + 3, 23 * h]], 5)); ink(c, 0.45, w); }
    after?.({ U, D, w });
  });
  /** 桨一样的鳍 */
  const fin = (x, y, len, rot, now, a = 1) => at(x, y, rot + Math.sin(now * 1.2 + x) * 0.07, () => { const p = tube([[0, 0, len * 0.16], [len * 0.4, len * 0.05, len * 0.21], [len * 0.8, len * 0.14, len * 0.14], [len, len * 0.2, len * 0.02]], 7); union([p], { f: shade(-20, 30, '#2c6a78', '#0e2234'), c: SCALE, a, w: 1.2 }); inside([p], () => { for (let n = 0; n < 7; n++) { path([[0, -len * 0.04 + n], [len * 0.5, -len * 0.14 + n * len * 0.055], [len * 1.05, -len * 0.02 + n * len * 0.06]]); ink(SCALE, 0.5, 0.9); } }); });
  /** 水面以下：y 处是水面 */
  const under = (y, now, { amp = 3, top = '#1d5a80', low = '#040a18', a = 1 } = {}) => { const P = []; for (let x = L; x <= R; x += 10) P.push([x, y + Math.sin(x * 0.03 + now * 1.3) * amp + Math.sin(x * 0.071 - now) * amp * 0.4]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.globalAlpha = a; fill(shade(y, y + 230, top, low)); g.globalAlpha = 1; path(P); ink(LAMP, 0.95, 1.7); for (let n = 1; n < 4; n++) { path(P.map(([x, v]) => [x, v + n * 4.4])); ink(LAMP, 0.32 - n * 0.07, 0.8); } };
  /** 船：芦苇或木板的小船，吃水线中点 (x, y) */
  const boat = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); path(spline([[-34, -13], [-26, 2], [-8, 8], [10, 8], [27, 2], [36, -14], [24, -5], [0, -2], [-22, -5], [-34, -13]], 6)); g.closePath(); fill('#5a3e2c'); ink(CLAYLINE, 1, 1.4); for (const q of [0, 4]) { path(spline([[-28, -5 + q], [0, 3 + q], [29, -6 + q]], 6)); ink(CLAYLINE, 0.5, 0.8); } });
  return { ...W, behemoth, coil, leviHead, fin, fire, under, boat };
}

export const BEATS = [
  { at: '指责上帝的人，回答吧', set: 'open', dur: 7, p: { small: 0 } },
  { at: '我微不足道', set: 'open', dur: 7, p: { small: 1 } },
  { at: '捂住自己的嘴', set: 'hush', dur: 8, p: {} },
  { at: '推翻我的公道', set: 'justice', dur: 7.5, p: {} },
  { at: '发出雷鸣般的声音', set: 'thunder', dur: 7.5, p: {} },
  { at: '把尊荣和华美穿在身上', set: 'robe', dur: 7, p: {} },
  { at: '使他降低', set: 'towers', dur: 7.5, p: {} },
  { at: '埋在尘土里', set: 'dust', dur: 7.5, p: {} },
  { at: '自己的右手能救你', set: 'pit', dur: 7.5, p: {} },
  { at: '像牛一样吃草', set: 'graze', dur: 7.5, p: {} },
  { at: '力气在腰上', set: 'loins', dur: 7, p: {} },
  { at: '尾巴挺得像香柏树', set: 'cedar', dur: 7.5, p: {} },
  { at: '骨头像铜管', set: 'bones', dur: 7, p: {} },
  { at: '排第一', set: 'first', dur: 7.5, p: {} },
  { at: '群山给它出产食物', set: 'play', dur: 7.5, p: {} },
  { at: '带刺的灌木底下', set: 'marsh', dur: 7.5, p: {} },
  { at: '约旦河冲到它嘴边', set: 'river', dur: 7.5, p: {} },
  { at: '用圈套穿透它的鼻子', set: 'snare', dur: 7.5, p: {} },
  { at: '用鱼钩把利维坦', set: 'hook', dur: 8, p: {} },
  { at: '灯心草绳', set: 'rush', dur: 7.5, p: {} },
  { at: '再三哀求', set: 'plead', dur: 7.5, p: {} },
  { at: '像逗小鸟那样', set: 'pet', dur: 7.5, p: {} },
  { at: '拿它讲价钱', set: 'market', dur: 7.5, p: {} },
  { at: '用倒钩枪扎满', set: 'harpoon', dur: 7.5, p: {} },
  { at: '想想那场恶战', set: 'battle', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), open: { small: 0 } };

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const T = titans(K), { glow, dim, ground, bez, part, along, heap, soul, above, whirl, circle, scale, below, tent, beast, bird, grass, crag, spline, tube, union, inside, shade, behemoth, coil, leviHead, fin, under, boat } = T;
  const wash = (a, b, y0 = -120, y1 = 230) => { g.fillStyle = shade(y0, y1, a, b); g.fillRect(L, -420, R - L, 1120); };
  const land = (y, a, b, c = PALE) => { g.fillStyle = shade(y, 300, a, b); g.fillRect(L, y, R - L, 600); seg(L, y, R, y, c, 0.75, 1.2); };
  const ROPE = '222,190,132';
  const cord = (P, a = 1, w = 2.2) => { path(P); ink(ROPE, a, w); path(P); ink('90,66,40', 0.7 * a, w * 0.35); };
  const reed = (x, y, h, now, c = GREEN) => { const q = Math.sin(now * 0.9 + x) * 3; path(spline([[x, y], [x + 1, y - h * 0.6], [x + 4 + q, y - h]], 6)); ink(c, 0.95, 1.7); ell(x + 4 + q, y - h - 5, 1.9, 7, 0.1); fill('#7a5a3a'); ink(CLAYLINE, 0.9, 0.8); path(spline([[x, y - h * 0.2], [x + 9, y - h * 0.5], [x + 19 + q, y - h * 0.52]], 5)); ink(c, 0.85, 1.4); };
  const tower = (x, y, w, h, lit = 1) => { path([[x - w, y], [x - w * 0.8, y - h], [x + w * 0.8, y - h], [x + w, y]]); g.closePath(); fill(shade(y - h, y, '#5a3436', '#241a28')); ink('236,150,120', 1, 1.4); for (let n = 1; n * 11 < h; n++) { const u = lerp(w * 0.8, w, (n * 11) / h); seg(x - u, y - h + n * 11, x + u, y - h + n * 11, '236,150,120', 0.35, 0.8); } if (lit > 0.02) light(x, y - h - 9, 4.4, RED, lit); };
  const fish = (x, y, k, c = LAMP, f = '#2a4a70') => at(x, y, 0, () => { g.scale(k, k); path([[-14, 0], [-25, -8], [-22, 0], [-25, 8]]); g.closePath(); fill(f); ink(c, 0.9, 1); const p = tube([[-15, 0, 2], [0, 0, 8], [14, 0, 5], [19, 0, 1.6]], 6); union([p], { f, c, w: 1 }); inside([p], () => { for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(-12 + n * 4.4, 0, 6, -1, 1); ink(c, 0.5, 0.8); } }); ell(13, -1.6, 1.1, 1.1); fill('#fff'); });
  /** 一只鱼钩：柄顶在 (x, y) */
  const hook = (x, y, k, r = 0, bent = 0) => at(x, y, r, () => { g.scale(k, k); path([[0, 0], [0, 15], ...Array.from({ length: 11 }, (_, n) => { const t = (n / 10) * Math.PI * (1 - bent * 0.5); return [-7 + Math.cos(t) * 7 - bent * n * 0.9, 15 + Math.sin(t) * 8 + bent * n * 0.5]; })]); ink('230,200,130', 1, 2.6); if (bent < 0.5) { path([[-14, 15], [-10.6, 11.6], [-13.4, 17]]); ink('230,200,130', 1, 1.6); } ring(0, -2, 2.2, '230,200,130', 1, 1.2); });

  return {
    /** 第 0 刻：旋风停在面前等回答。第 1 刻：退远了看，旋风顶天立地，约伯只剩一小点 */
    open({ now, p }) { const u = p.small; sky(0.45); hills(214, L, R, 0.6); if (u < 0.98) dim(1 - u, () => circle(now, { who: 0, job: 1 })); else ground(214); whirl(lerp(292, 214, u), lerp(212, 226, u), lerp(250, 360, u), 1, now); if (u > 0.02) { g.save(); g.globalAlpha = u; g.globalAlpha = 1; g.restore(); dim(u, () => { heap(68, 214, 26, 9); soul(68, 210, 2.6, GOLD, now); }); } for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n], t = mod(a + now * (0.06 + b * 0.05), 1), x = L + t * (R - L); seg(x, 218 + b * 50, x + 20 + c * 34, 217 + b * 50, ASH, 0.55 * Math.sin(Math.PI * t), 1); } },
    /** 约伯不再说话：往外的声音一圈圈收回来、停住，光暗下来 */
    hush({ s, now }) {
      sky(0.6); hills(214, L, R, 0.6); ground(216); above(0.35, 200, 216); whirl(356, 214, 300, 0.4, now); const k = ramp(s, 0.6, 5); heap(200, 192, 110, 34); const x = 200, y = 180;
      for (let n = 0; n < 5; n++) { const r = lerp(24 + n * 26, 13 + n * 0.8, ease(k * 1.15)); ring(x, y, r, GOLD, (1 - k) * (0.85 - n * 0.13), 1.6); } glow(x, y, 70, 56, '6,10,20', 0.7 * k); light(x, y, lerp(7.6, 4.6, k), GOLD, lerp(1, 0.42, k));
      for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 30], q = cl(k * 2 - a); ell(120 + b * 160, lerp(110, 199 + c * 14, ease(q)), 1.4, 0.9); fill(`rgba(${ASH},${0.75 * q})`); }
    },
    justice({ s, now }) {
      sky(0.5); hills(218, L, R, 0.6); ground(220); whirl(338, 214, 300, 0.8, now); const k = ramp(s, 1, 5.2); above(0.5, 168, 220); const t = lerp(0, 0.34, k) + Math.sin(now * 1.4) * 0.02 * k;
      const B = scale(168, 112, 92, t); glow(168, 112, 120, 60, GOLD, 0.3); light(B[1][0], B[1][1] - 6, 6, GOLD, 1); for (let n = 0; n < 3; n++) { const q = mod(now * 0.4 + n / 3, 1); g.beginPath(); g.arc(B[1][0], B[1][1] - 6, 8 + q * 30, -2.4, -0.7); ink(GOLD, 0.8 * (1 - q), 1.3); } star4(B[0][0], B[0][1] - 9, 5.5);
      function star4(x, y, r) { glow(x, y, 46, 46, HOLY, 0.75); light(x, y, r, HOLY, 1); }
    },
    thunder({ s, now }) {
      wash('#080c1c', '#26304e'); hills(216, L, R, 0.9); ground(218); const k = ramp(s, 0.6, 2.4), f = cl(Math.sin(now * 1.9) * 3 - 1.7) + (s < 3 ? 0 : 0.45); above(0.6, 230, 200); whirl(230, 212, 320, 0.75, now);
      const B = (x0, x1, seed) => { const P = Array.from({ length: 10 }, (_, n) => { const u = n / 9; return [lerp(x0, x1, u) + (n && n < 9 ? (RND[seed + n][0] - 0.5) * 34 : 0), lerp(8, 216, u)]; }); const a = k * cl(f + 0.25); path(P); ink(HOLY, 0.24 * a, 11); path(P); ink(HOLY, a, 2.8); for (const m of [3, 5, 7]) { const [x, y] = P[m], e = RND[seed + m][1] > 0.5 ? 1 : -1; path([[x, y], [x + e * 20, y + 15], [x + e * 26, y + 36]]); ink(HOLY, 0.8 * a, 1.4); } glow(x1, 214, 70, 26, HOLY, 0.7 * a); };
      B(296, 326, 10); B(150, 128, 50); B(-120, -160, 90); B(500, 540, 130); B(660, 690, 170); K.clouds(1); for (let n = 0; n < 5; n++) { const t = mod(now * 0.32 + n / 5, 1); g.beginPath(); g.ellipse(230, 24, 40 + t * 260, 20 + t * 150, 0, 0.25, Math.PI - 0.25); ink(HOLY, 0.6 * (1 - t) * k, 2); }
      heap(56, 214, 34, 11); soul(56, 208, 3, GOLD, now, { talk: 0.6 }); 
    },
    /** 威严和尊荣：一件织金的长衣挂在横杆上，约伯停在旁边 */
    robe({ s, now }) {
      sky(0.7); hills(218, L, R, 0.6); ground(220); above(0.75, 226, 224); const k = ramp(s, 0.3, 5); for (const x of [128, 324]) { seg(x, 222, x, 46, CLAYLINE, 1, 4); ell(x, 223, 12, 3.4); fill('#4a3628'); ink(CLAYLINE, 1, 1.2); } seg(118, 48, 334, 48, GOLD, 1, 4.4);
      const N = 40, X = (u) => lerp(144, 308, u), top = (u) => 50, bot = (u) => 196 + 5 * Math.sin(u * Math.PI * 7 + now * 0.7); const P = [[144, 50], [308, 50], ...Array.from({ length: N + 1 }, (_, n) => { const u = 1 - n / N; return [X(u) + Math.sin(now * 0.8 + u * 5) * 1.5, bot(u)]; })]; path(P); g.closePath(); fill(shade(50, 200, '#7a5a9a', '#3e2a5e')); ink(GOLD, 1, 1.8);
      g.save(); path(P); g.closePath(); g.clip(); for (let n = 0; n < 9; n++) { const u = (n + 0.5) / 9; g.beginPath(); g.moveTo(X(u), 50); g.quadraticCurveTo(X(u) + Math.sin(now * 0.7 + n) * 4, 120, X(u), 204); ink('30,16,50', 0.55, 7); g.beginPath(); g.moveTo(X(u) + 6, 50); g.quadraticCurveTo(X(u) + 6 + Math.sin(now * 0.7 + n) * 4, 120, X(u) + 6, 204); ink('206,176,240', 0.35, 1); } for (const [y, h] of [[58, 12], [164, 26]]) { g.fillStyle = `rgba(${GOLD},${0.85 * k})`; g.fillRect(140, y, 176, h * k); } for (let r = 0; r < 5; r++) for (let n = 0; n < 9; n++) { const q = cl(k * 7 - r - 1); const x = 154 + n * 18 + (r % 2) * 9, y = 88 + r * 15; path([[x, y - 4], [x + 3.6, y], [x, y + 4], [x - 3.6, y]]); g.closePath(); fill(`rgba(${GOLD},${q})`); } for (let n = 0; n < 12; n++) { path([[150 + n * 14, 187], [157 + n * 14, 167], [164 + n * 14, 187]]); ink('90,50,110', k, 1.8); } g.restore();
      for (let n = 0; n <= 20; n++) seg(X(n / 20), bot(n / 20) - 1, X(n / 20) + Math.sin(now * 2 + n) * 1.4, bot(n / 20) + 12, GOLD, 1, 1.5); for (let n = 0; n < 9; n++) ring(152 + n * 18.6, 48, 4, GOLD, 1, 1.4); glow(226, 120, 130, 110, HOLY, 0.35 * k); heap(66, 214, 40, 13); soul(66, 206, 4.6, GOLD, now);
    },
    towers({ s, now }) {
      wash('#0c1024', '#3a2c44'); hills(214, L, R, 0.6); const k = ramp(s, 1.2, 6); above(0.55, 200, 216); land(216, '#2a2434', '#100e1a', '236,150,120');
      // 从上面倒下来的怒气：一片一片的洪流
      for (let n = 0; n < 190; n++) { const [a, b, c] = RND[n + 20], x = L + a * 1240, t = mod(b + now * (0.7 + c * 0.4), 1), y = -130 + t * 330, h = 40 + c * 60; g.strokeStyle = shade(y, y + h, 'rgba(255,170,110,0)', c > 0.4 ? 'rgba(255,170,110,0.75)' : 'rgba(255,240,214,0.8)'); g.lineWidth = 1 + c * 1.4; g.globalAlpha = ramp(s, 0.3, 1.6); path([[x, y], [x - 5, Math.min(y + h, 217)]]); if (y < 210) g.stroke(); g.globalAlpha = 1; }
      const X = [[-340, 60, 19], [-250, 110, 21], [-160, 80, 18], [-70, 130, 22], [22, 96, 17], [92, 146, 21], [170, 118, 18], [242, 164, 23], [322, 108, 18], [410, 140, 21], [500, 90, 19], [600, 150, 22], [710, 100, 20]]; X.forEach(([x, h, w], n) => { const q = ease(cl(k * 1.7 - mod(n * 0.37, 1) * 0.7)), H = lerp(h, 13, q); tower(x, 217, w, H, lerp(1, 0.55, q)); if (q > 0.05) for (let m = 0; m < 12; m++) { const [a, b, c] = RND[(m + n * 12) % 480], z = cl(q * 1.5 - a * 0.5); const u = x + (b - 0.5) * w * 4.4, v = lerp(217 - h * c, 215 + c * 8, ease(z)); path([[u - 4, v], [u - 2, v - 5], [u + 4, v - 4], [u + 5, v + 1]]); g.closePath(); fill('#5a3436'); ink('236,150,120', 0.85 * cl(q * 3), 0.9); } });
    },
    dust({ s, now }) {
      sky(0.6); hills(116, L, R, 0.7); const k = ramp(s, 0.5, 5.6); below(120, now, 1, 0); g.fillStyle = shade(120, 300, '#3a2c2a', '#0a0a12'); g.fillRect(L, 120, R - L, 600); seg(L, 120, R, 120, CLAYLINE, 0.9, 1.4); for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 110]; ell(L + a * 1240, 128 + b * 160, 2 + c * 4, 1 + c * 1.6); fill(`rgba(${CLAYLINE},${0.12 + c * 0.14})`); }
      path([[66, 120], [82, 214], [104, 232], [300, 232], [320, 212], [336, 120]]); g.closePath(); fill('#07080f'); ink(CLAYLINE, 0.8, 1.3);
      for (let n = 0; n < 15; n++) { const [a, b, c] = RND[n + 160], x = 112 + ((n * 0.618) % 1) * 176, y1 = 204 + b * 20, y = lerp(106, y1, ease(ramp(s, 0.2 + a * 0.9, 1.8 + a))), q = ramp(s, 2.6 + a, 5); light(x, y, 4, RED, 1 - q); ring(x, y, 4, ASH, 0.9 * q, 1.3); }
      const buried = () => { for (let n = 0; n < 15; n++) { const [a, b] = RND[n + 160]; ring(112 + ((n * 0.618) % 1) * 176, 204 + b * 20, 4, LAMP, 0.6 * ramp(s, 3.4, 6), 1.2); } };
      const lvl = lerp(236, 120, ramp(s, 2.6, 6.6)); g.save(); path([[66, 120], [82, 214], [104, 232], [300, 232], [320, 212], [336, 120]]); g.closePath(); g.clip(); path([[60, 300], ...Array.from({ length: 30 }, (_, n) => [60 + n * 10, lvl + 7 * Math.sin(n * 0.7) - 9 * Math.sin((n / 29) * Math.PI)]), [350, 300]]); g.closePath(); fill('rgba(92,68,56,0.8)'); ink(CLAYLINE, 0.9, 1.2); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 300]; const y = 126 + b * 108; if (y > lvl + 4) { ell(66 + a * 270, y, 1.6 + c * 2.6, 1 + c); fill(`rgba(${CLAYLINE},0.35)`); } } g.restore(); buried(); if (s < 6.8) for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 220], t = mod(now * 0.8 + a, 1), e = n % 2 ? 1 : -1; ell(200 + e * lerp(126, 20 + b * 80, t), lerp(114, lvl, t * t), 1.8, 1.4); fill(`rgba(${CLAYLINE},${0.9 * ramp(s, 2.4, 3)})`); }
    },
    pit({ s, now }) {
      sky(0.8); hills(74, L, R, 0.6); above(0.6, 200, 240); g.fillStyle = shade(78, 300, '#3c3040', '#0d0c16'); g.fillRect(L, 78, R - L, 600); seg(L, 78, R, 78, CLAYLINE, 0.9, 1.4); for (let r = 0; r < 8; r++) { path(Array.from({ length: 60 }, (_, n) => { const x = L + n * 21; return [x, 92 + r * 24 + Math.sin(n * 0.6 + r * 2) * 3]; })); ink(CLAYLINE, 0.22, 0.9); }
      const Wl = [[136, 78], [142, 110], [134, 146], [144, 182], [138, 214], [148, 236]], Wr = [[252, 236], [262, 210], [254, 178], [264, 142], [256, 108], [262, 78]]; path([...Wl, ...Wr]); g.closePath(); fill('#080a14'); path([...Wl, ...Wr]); ink(CLAYLINE, 1, 1.6); g.save(); path([...Wl, ...Wr]); g.closePath(); g.clip(); above(0.8, 200, 240); g.restore();
      // 一次次往上，又滑下来
      const u = mod(now * 0.2, 1), h = Math.sin(Math.PI * Math.min(1, u * 1.25)) * 62 * ramp(s, 0.3, 1.5), x = 200 + Math.sin(u * 9) * 26, y = 226 - h; for (let n = 0; n < 9; n++) { const q = n / 9; ell(200 + Math.sin((u - q * 0.12) * 9) * 26, 226 - Math.sin(Math.PI * Math.min(1, Math.max(0, u - q * 0.12) * 1.25)) * 62, 2, 2); fill(`rgba(${GOLD},${0.4 * (1 - q)})`); } for (const [a, b] of [[146, 176], [256, 196], [142, 132], [258, 150], [150, 214]]) for (let n = 0; n < 3; n++) seg(a + n * 4, b, a + n * 4 - 2, b + 13, CLAYLINE, 0.75, 1.3); light(x, y, 5.6, GOLD, 1); 
    },

    // ── 贝希摩斯 ──
    graze({ s, now }) {
      wash('#0f1c3c', '#5a7480'); glow(90, 120, 380, 140, '255,226,170', 0.4); hills(176, L, R, 1); land(180, '#2f5a4e', '#10231f', GREEN); above(0.55, 196, 226); const k = ramp(s, 0.3, 3);
      for (const [x, z] of [[-280, 1], [-150, 0.8], [500, 0.9], [640, 1.1]]) T.tree(x, 190, z, now); behemoth(168, 226, 1.02, { graze: k, tail: 0.25, step: 0 }, now);
      beast(352, 214, 0.56, { kind: 'ox', horn: 0.9, top: '#8a6a4c', low: '#3a2a22', far: '#2a1f1c', c: '240,212,174', na: -26, ha: 66, face: -1 }, now); soul(60, 216, 4, GOLD, now); for (let n = 0; n < 90; n++) { const [a, b, c] = RND[n + 200], x = L + a * 1240; if (x > 268 && x < 330 && b < 0.5) continue; grass(x, 224 + b * 40, 12 + c * 13 + b * 6, 6, c > 0.72 ? '206,226,140' : GREEN, 1, now); } for (let n = 0; n < 5; n++) { const t = Math.sin(now * 3 + n); seg(312 + n * 3, 217, 308 + n * 4 + t * 2, 206 - n, '206,226,140', k, 1.6); }
    },
    loins({ s, now }) {
      wash('#0c1430', '#443a4a'); glow(190, 140, 340, 160, '255,180,110', 0.4); hills(206, L, R, 0.8); land(212, '#2c3a3a', '#0f1620', GREEN); const k = ramp(s, 0.4, 4), q = 0.75 + 0.25 * Math.sin(now * 2.2);
      behemoth(190, 232, 1.24, { tail: 0.4, after: ({ all, torso, w }) => inside([torso], () => { glow(-46, -98, 56 * k, 44 * k, '255,190,100', 0.95 * q); glow(-6, -56, 80 * k, 30 * k, '255,150,80', 0.8 * q); for (let r = 0; r < 3; r++) for (let n = 0; n < 7; n++) { const u = -52 + n * 17 + r * 4, v = -78 + r * 13; g.beginPath(); g.ellipse(u, v, 9.4, 7, 0.12, 0.35, Math.PI - 0.35); ink('255,226,160', k, 1.6 * w); g.beginPath(); g.ellipse(u, v, 9.4, 7, 0.12, Math.PI + 0.5, TAU - 0.5); ink('255,226,160', 0.45 * k, w); } for (let n = 0; n < 7; n++) { path(spline([[-88 + n * 9, -126 + Math.abs(n - 4)], [-78 + n * 9, -106], [-84 + n * 9.5, -86]], 6)); ink('255,226,160', 0.9 * k, 1.7 * w); } }) }, now); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 250]; grass(L + a * 1240, 232 + b * 30, 10 + c * 10, 6, GREEN, 0.9, now); }
    },
    /** 尾巴挺起来像香柏树；大腿的筋一股一股编在一起 */
    cedar({ s, now }) {
      wash('#0c1630', '#4c5a72'); glow(120, 120, 360, 170, '255,220,160', 0.3); hills(212, L, R, 0.9); land(216, '#284438', '#0e1a1c', GREEN); const k = ramp(s, 0.4, 3.6);
      const cedar = (x, y, h) => { union([tube([[x, y, h * 0.05], [x - 1, y - h * 0.5, h * 0.034], [x, y - h * 0.96, h * 0.008]], 6)], { f: '#4a3628', c: CLAYLINE, w: 1.2 }); for (let n = 0; n < 12; n++) { const v = y - h * (0.24 + n * 0.064), w = h * (0.33 - n * 0.022) * (0.86 + 0.2 * RND[n + 20][1]); for (const e of [-1, 1]) { const q = Math.sin(now * 0.7 + n + e) * 1.4, z = w * (0.86 + 0.14 * RND[n + (e > 0 ? 9 : 0)][0]); path(spline([[x, v + 5], [x + e * z * 0.5, v - 3], [x + e * z, v - 1 + q], [x + e * z * 0.7, v + 5.4], [x + e * z * 0.3, v + 6], [x, v + 8]], 5)); g.closePath(); fill('#24574c'); ink(GREEN, 1, 1.2); for (let m = 1; m < 6; m++) seg(x + e * z * (m / 6), v + 4, x + e * z * (m / 6) + e * 3, v - 1, GREEN, 0.55, 0.8); } } }; cedar(42, 220, 190); cedar(-230, 218, 150); cedar(620, 218, 160);
      behemoth(322, 236, 1.32, { tail: lerp(0.05, 1.05, k), after: ({ near, torso, w }) => inside([near[0], torso], () => { glow(-78, -58, 42, 46, '255,190,110', 0.55 * k); for (let n = 0; n < 7; n++) for (const e of [0, Math.PI]) { path(Array.from({ length: 34 }, (_, m) => { const u = m / 33, z = 1 - 0.62 * Math.sin(Math.min(1, u * 1.15) * Math.PI / 2); return [-83 + ((n - 3) * 9.4 + Math.sin(u * 10 + e + n) * 6) * z, -112 + u * 98]; })); ink(e ? '255,200,130' : '255,236,190', 0.95 * cl(k * 2 - 0.6), 1.7 * w); } }) }, now);
      for (let n = 0; n < 30; n++) { const [a, b, c] = RND[n + 70]; grass(L + a * 1240, 238 + b * 24, 10 + c * 8, 6, GREEN, 0.9, now); }
    },
    bones({ s, now }) { sky(0.6); hills(208, L, R, 0.7); land(214, '#1c2a34', '#0a101a', PALE); const k = ramp(s, 0.6, 4); glow(190, 140, 260, 120, '255,180,100', 0.3 * k); behemoth(188, 234, 1.26, { tail: 0.4, bones: k }, now); const u = mod(now * 0.25, 1); if (k > 0.9) glow(lerp(-20, 380, u), 140, 34, 100, '255,236,190', 0.3 * Math.sin(Math.PI * u)); },
    /** 人的刀剑折在地上，靠近不了；只有上面光里的那一把下来 */
    first({ s, now }) {
      wash('#0a1024', '#3a4058'); hills(202, L, R, 0.8); land(208, '#2a3438', '#0e141c', PALE); const k = ramp(s, 0.6, 5); above(0.95, 214, 226); behemoth(170, 230, 1.1, { tail: 0.3 }, now); glow(200, 90, 150, 70, HOLY, 0.35);
      at(214, lerp(-190, -62, k), 0, () => { glow(0, 50, 50, 90, HOLY, 0.7); path([[-6, 14], [-7, 84], [0, 102], [7, 84], [6, 14]]); g.closePath(); fill(shade(14, 102, '#fffaf0', '#c8d8f8')); ink(HOLY, 1, 1.6); seg(0, 20, 0, 88, '150,160,190', 0.7, 1.2); seg(-15, 12, 15, 12, GOLD, 1, 5); seg(0, 10, 0, -10, GOLD, 1, 4.4); });
      const sw = (x, y, r, z) => at(x, y, r, () => { g.scale(z, z); path([[-3.4, 0], [-3.4, -24], [0.5, -20], [3.4, -27], [3.4, 0]]); g.closePath(); fill('#5a6a8c'); ink(PALE, 1, 1.1); seg(-8, 1, 8, 1, CLAYLINE, 1, 3); seg(0, 2, 0, 12, CLAYLINE, 1, 3); }); for (const [x, y, r, z] of [[340, 242, 1.4, 1], [364, 226, -1.9, 0.9], [20, 246, -1.3, 1], [48, 256, 1.8, 0.9], [-120, 240, 1, 1], [470, 244, -1.2, 1], [312, 256, 2, 0.95]]) sw(x, y, r, z); for (const [x, y] of [[374, 206], [386, 216], [398, 204], [-20, 212], [-34, 222]]) light(x, y, 3, LAMP, 0.9);
    },
    play({ s, now }) {
      wash('#12264a', '#6a8a90'); glow(300, 100, 340, 130, '255,226,170', 0.45); const M = [[L, 90], [-330, 40], [-240, 96], [-150, 30], [-60, 88], [20, 20], [92, 78], [160, 34], [230, 92], [310, 16], [390, 80], [470, 30], [560, 94], [660, 26], [740, 84], [R, 50]]; crag(M, 700, { f: '#2a4a58', c: LAMP, seed: 41 }); land(178, '#38685a', '#12281f', GREEN); const k = ramp(s, 0.3, 5);
      // 山上一道道绿的往下铺
      for (let n = 0; n < 16; n++) { const x0 = L + 40 + n * 78, P = Array.from({ length: 20 }, (_, m) => { const u = m / 19; return [x0 + Math.sin(u * 5 + n) * 12 + (200 - x0) * 0.1 * u, 74 + u * 110]; }), Q = part(P, k); path(Q); ink(GREEN, 0.28, 8); Q.forEach(([x, y], m) => { if (m % 2 === 0) grass(x, y, 9, 5, m % 4 ? GREEN : '206,226,140', 0.95, now); }); }
      behemoth(154, 224, 0.92, { graze: 0.55, tail: 0.5 }, now); beast(338, 208 - Math.abs(Math.sin(now * 2.6)) * 9, 0.62, { kind: 'ibex', horn: 0.7, top: '#a4825a', low: '#4a3a2c', far: '#33291f', c: '244,220,180', face: -1, gallop: 1, run: 0.8, t: now * 5 }, now); beast(326, 254 - Math.abs(Math.sin(now * 2.6 + 1)) * 7, 0.72, { kind: 'ibex', horn: 0.5, top: '#a4825a', low: '#4a3a2c', far: '#33291f', c: '244,220,180', gallop: 1, run: 0.8, t: now * 5 + 1 }, now); beast(30, 252, 0.8, { kind: 'ass', top: '#a48c6c', low: '#51453a', far: '#3a322a', c: '244,226,196', gallop: 1, run: 0.9, t: now * 6 }, now); beast(-140, 236, 0.8, { kind: 'ass', top: '#a48c6c', low: '#51453a', far: '#3a322a', c: '244,226,196', gallop: 1, run: 0.9, t: now * 6 + 2 }, now); beast(520, 238, 0.8, { kind: 'ibex', horn: 0.8, top: '#a4825a', low: '#4a3a2c', far: '#33291f', c: '244,220,180' }, now);
      for (let n = 0; n < 50; n++) { const [a, b, c] = RND[n + 330]; grass(L + a * 1240, 226 + b * 36, 9 + c * 9, 6, c > 0.7 ? '206,226,140' : GREEN, 0.95, now); }
    },
    marsh({ s, now }) {
      wash('#0b1a34', '#2f5660'); moon(330, 74, 0.7); hills(168, L, R, 0.8); land(176, '#1f4648', '#0a1c22', GREEN); const k = ramp(s, 0.2, 4);
      // 柳树：垂下来的枝条
      const willow = (x, y, h) => { union([tube([[x, y, 8], [x + 3, y - h * 0.5, 5.4], [x - 2, y - h * 0.82, 4]], 6)], { f: '#3a3430', c: CLAYLINE, a: 0.9, w: 1.1 }); for (let n = 0; n < 23; n++) { const u = n / 22, a = Math.PI + u * Math.PI, x1 = x + Math.cos(a) * h * 0.52, y1 = y - h * 0.78 + Math.sin(a) * h * 0.24, q = Math.sin(now * 0.8 + n * 0.5) * 4; const P = spline([[x, y - h * 0.8], [x1, y1], [x1 + Math.cos(a) * 6 + q * 0.5, y1 + h * 0.3], [x1 + Math.cos(a) * 5 + q, y1 + h * (0.55 + 0.14 * RND[n][0])]], 6); path(P); ink(GREEN, 0.75, 1.1); P.forEach(([p1, p2], m) => { if (m > 6 && m % 2) seg(p1 - 2, p2, p1 + 2, p2 + 5, GREEN, 0.8, 1.1); }); } }; willow(-10, 204, 176); willow(-250, 208, 170); willow(480, 206, 176); willow(690, 206, 160);
      behemoth(196, 236, 1.02, { lie: 1, graze: 0.32, tail: 0 }, now);
      // 带刺的灌木搭在上面，影子落在它身上
      glow(190, 160, 150, 50, '4,12,20', 0.5 * k); for (const [x0, y0, x1, y1, x2, y2] of [[60, 236, 60, 60, 210, 78], [90, 240, 116, 40, 268, 96], [356, 240, 364, 50, 214, 66], [334, 240, 320, 66, 150, 92], [380, 240, 400, 84, 290, 80]]) { const P = part(bez(x0, y0, x1, y1, x2, y2, 26), 0.35 + 0.65 * k); path(P); ink('126,150,120', 1, 2.6); P.forEach(([x, y], m) => { if (m < 3) return; const e = m % 2 ? 1 : -1; seg(x, y, x + e * 4, y - 6, CLAYLINE, 1, 1.2); ell(x + e * 5, y + 4, 4.6, 2.4, e * 0.6); fill('#2c6456'); ink(GREEN, 0.95, 0.8); }); }
      under(232, now, { amp: 1.4, top: '#1f5866', low: '#071620', a: 0.8 }); for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n + 260], x = L + a * 1240; if (x > 210 && x < 330 && c > 0.35) continue; reed(x, 246 + b * 20, 34 + c * 34, now); }
    },
    river({ s, now }) {
      wash('#0a1530', '#2c4664'); hills(150, L, R, 0.8); land(158, '#24403e', '#0c1a20', GREEN); const k = ramp(s, 0.3, 3.4), y0 = lerp(238, 176, k), br = 8;
      behemoth(148, 238, 1.12, { tail: 0.15, graze: 0.12 }, now);
      // 大水从右边压过来，撞在它的嘴上分开
      const P = []; for (let x = L; x <= R; x += 7) { const d = x - 316, lift = x > 292 ? 30 * Math.exp(-(((x - 372) / 46) ** 2)) + 16 * ease((x - 330) / 120) : 0; P.push([x, y0 - lift * k + Math.sin(x * 0.045 - now * -2.6) * (x > 300 ? br : 3.4) * 0.7 + Math.sin(x * 0.11 + now * 3.4) * 1.6]); } path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('rgba(34,92,148,0.62)'); path(P); ink(HOLY, 1, 2.2); for (let n = 1; n < 13; n++) { path(P.map(([x, y], m) => [x, y + n * 6.4 + Math.sin(x * 0.05 + now * 3 + n) * 2])); ink(LAMP, 0.55 - n * 0.035, 1); }
      for (let n = 0; n < 7; n++) { const u = n / 6, x = 336 + u * 30, y = y0 - 26 * k + u * 4; g.beginPath(); g.arc(x, y, 12 + u * 6, Math.PI * 0.95, Math.PI * 1.75); ink(HOLY, 0.85 * k, 1.8); } for (let n = 0; n < 64; n++) { const [a, b, c] = RND[n + 40], t = mod(now * 0.9 + a, 1), e = b * 2 - 1.5; ell(322 + e * 60 * t, y0 - 6 - Math.sin(Math.PI * t) * (20 + c * 56) * k, 2.4 * (1 - t) + 0.7, 2.4 * (1 - t) + 0.7); fill(`rgba(${HOLY},${0.95 * (1 - t) * k})`); }
    },
    /** 猎人的绳圈够到它鼻子前面，绳子断了，它看着他们 */
    snare({ s, now }) {
      wash('#0d1530', '#4a4a5c'); hills(196, L, R, 0.8); land(204, '#2f3f3c', '#101820', GREEN); const k = ramp(s, 0.6, 3), b = ramp(s, 3.6, 5); behemoth(96, 232, 1.08, { tail: 0.6, graze: 0.06 }, now); const nose = [276, 174];
      const X = [[326, 220], [346, 230], [314, 240], [358, 214]]; X.forEach(([x, y], n) => { const reach = [lerp(x, nose[0] + 4 + n * 4, k), lerp(y - 4, nose[1] - 8 + n * 9, k)], end = b > 0 ? [lerp(reach[0], x - 30 - n * 4, ease(b)), lerp(reach[1], 240 + n * 5, ease(b))] : reach; cord(bez(x, y, (x + end[0]) / 2, Math.min(y, end[1]) - 26 * (1 - b), ...end, 18), 1, 2); if (b < 0.3) { g.beginPath(); g.ellipse(end[0] - 5, end[1], 9, 5.4, 0.4 + n, 0, TAU); ink(ROPE, 1, 2); } else for (const e of [-0.6, 0, 0.6]) seg(...end, end[0] - 7, end[1] + e * 8, ROPE, 1, 1.1); soul(x + 4 + b * 9, y, 3.4, LAMP, now); });
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.5 + n / 5, 1); glow(nose[0] + 12 + t * 34, nose[1] + t * 8, 5 + t * 16, 4 + t * 9, LAMP, 0.55 * (1 - t)); } for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 350]; grass(L + a * 1240, 236 + c * 26, 9 + d * 9, 6, GREEN, 0.9, now); }
    },

    // ── 利维坦 ──
    hook({ s, now }) {
      sky(1); moon(68, 48, 0.8); const Y = 104, k = ramp(s, 0.4, 5.6), d = lerp(-150, 0, k); under(Y, now, { amp: 2.6 }); boat(236, Y - 2, 0.86, Math.sin(now * 1.1) * 0.04); soul(226, Y - 12, 4.2, GOLD, now);
      for (let n = 0; n < 6; n++) { const x = -200 + n * 160; path([[x, Y], [x + 40, Y], [x + 90, 300], [x + 10, 300]]); g.closePath(); g.fillStyle = shade(Y, 290, `rgba(${LAMP},0.13)`, `rgba(${LAMP},0)`); g.fill(); }
      const wv = (x) => Math.sin(x * 0.012 - now * 0.7) * 9; coil([[-520 + d, 170, 8], [-430 + d, 196 + wv(-430), 20], [-320 + d, 236 + wv(-320), 34], [-200 + d, 230 + wv(-200), 42], [-90 + d, 196 + wv(-90), 45], [10 + d, 196 + wv(10), 43], [90 + d, 218 + wv(90), 38], [150 + d, 222 + wv(150), 32]], { now, glint: 1 }); fin(60 + d, 244, 74, 0.9, now); leviHead(176 + d, 220 + wv(160), 1.14, { r: -0.16, eye: 1, open: 0.12 + 0.05 * Math.sin(now) }, now);
      seg(252, Y - 14, 288, Y - 26, CLAYLINE, 1, 2); path(bez(288, Y - 26, 296, 134, 292, 172, 14)); ink(ROPE, 1, 1.2); hook(292, 172, 0.72); for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 80], t = mod(now * 0.2 + a, 1); ring(240 + b * 40, 200 - t * 90, 1.4 + c * 2, LAMP, 0.8 * (1 - t), 1); } for (const [x, y, z] of [[340, 240, 0.44], [364, 252, 0.36], [330, 262, 0.4], [30, 136, 0.4], [54, 146, 0.34]]) fish(x + Math.sin(now * 0.6 + y) * 7, y, z);
    },
    rush({ s, now }) {
      wash('#081426', '#1c4a62'); const k = ramp(s, 0.4, 2.8), b = ramp(s, 3.4, 5); for (let n = 0; n < 24; n++) { const [a, c] = RND[n]; path(Array.from({ length: 12 }, (_, m) => [L + a * 1100 + m * 10, -20 + c * 300 + Math.sin(m * 0.7 + now + n) * 3])); ink(LAMP, 0.13, 1); }
      const q = Math.sin(now * 0.8) * 3; coil([[-420, 330, 80], [-240, 250, 84], [-110, 196 + q, 78], [-20, 160 + q, 68], [30, 150 + q, 62]], { now, glint: 0.8 }); leviHead(58, 146 + q, 2.3, { r: 0.03, eye: 1, open: 0.16 }, now);
      const N = [58 + 66 * 2.3 + 8, 146 + q - 9 * 2.3], JW = [58 + 48 * 2.3, 146 + q + 26 * 2.3];
      const e1 = b > 0 ? [lerp(N[0], N[0] + 70, b), lerp(N[1], 196, b)] : [lerp(430, N[0], k), lerp(40, N[1], k)]; for (const o of [-1.6, 0, 1.6]) { path(bez(470, 30 + o * 2, 330, 40 + 30 * b + o, e1[0], e1[1] + o * 0.8, 24).map(([x, y], m) => [x, y + Math.sin(m * 0.9 + o * 2) * 1.6])); ink('170,206,130', 1, 1.6); } if (b > 0.05) for (const o of [-0.8, -0.2, 0.4, 0.9]) seg(...e1, e1[0] - 10, e1[1] + o * 11, '170,206,130', 1, 1.3);
      const h = [lerp(420, JW[0] + 8, k) + b * 44, lerp(300, JW[1] + 2, k) + b * 26]; cord(bez(470, 330, 380, 300, h[0], h[1], 18), 1, 2.4); hook(h[0], h[1], 1.7, 2.5 + b * 0.7, b);
    },
    /** 约伯小小一点，带着写约书的泥板站在岸边；利维坦从海里立起来，什么也不说 */
    plead({ s, now }) {
      sky(0.8); const k = ramp(s, 0.2, 4.6), y = lerp(150, 0, k), q = Math.sin(now * 0.9) * 3; glow(230, 80, 220, 140, '120,200,220', 0.3); hills(168, L, 20, 0.5);
      coil([[-420, 260, 34], [-300, 190, 40], [-200, 196, 42], [-110, 270, 42]], { now }); coil([[420, 300, 40], [500, 200, 42], [590, 190, 38], [680, 290, 34]], { now, side: 1 });
      coil([[230, 380 + y, 58], [300, 262 + y, 58], [312, 180 + y, 52], [276, 116 + y + q, 44], [226, 82 + y + q, 37]], { now, side: -1, glint: 0.7 }); at(0, 0, 0, () => leviHead(208, 72 + y + q, 1.3, { r: Math.PI - 0.38, face: -1, eye: 1, open: 0 }, now));
      under(196, now, { amp: 4, a: 0.93 }); for (let n = 0; n < 5; n++) { ell(300, 200 + n * 3, 74 + n * 17 + Math.sin(now * 2 + n) * 3, 7 + n * 3, 0, 0.1, Math.PI - 0.1); ink(LAMP, 0.75 - n * 0.13, 1.4); }
      path([[L, 224], [-200, 216], [-40, 218], [62, 222], [118, 236], [150, 262], [160, 320], [L, 320]]); g.closePath(); fill('#3e3432'); ink(CLAYLINE, 1, 1.6); for (let n = 0; n < 40; n++) { const [a, b] = RND[n + 140]; ell(L + a * 540, 232 + b * 50, 2.4, 1); fill(`rgba(${CLAYLINE},0.35)`); }
      soul(52, 212, 4.6, GOLD, now, { talk: 0.8 }); at(88, 219, -0.08, () => { g.beginPath(); g.roundRect(-11, -26, 22, 27, 4); fill('#8a6448'); ink(CLAYLINE, 1, 1.5); for (let r = 0; r < 5; r++) for (let n = 0; n < 4; n++) { const x = -7.4 + n * 4.4 + (r % 2), y2 = -21.4 + r * 4.6; seg(x, y2, x + 2.4, y2, '50,30,22', 0.95, 1.2); seg(x, y2 - 1, x, y2 + 1.4, '50,30,22', 0.95, 1.1); } });
    },
    pet({ s, now }) {
      sky(0.9); hills(130, L, R, 0.5); under(138, now, { amp: 3 }); const k = ramp(s, 0.4, 5), q = Math.sin(now * 0.8) * 3;
      coil([[90, 260, 30], [120, 150, 38], [190, 74 + q, 42], [270, 70 + q, 42], [336, 150, 38], [350, 260, 30]], { now, glint: 0.8 }); coil([[-330, 260, 26], [-300, 150, 32], [-230, 100 + q, 34], [-160, 150, 32], [-130, 260, 26]], { now }); coil([[460, 260, 30], [490, 150, 34], [560, 96 - q, 38], [640, 150, 34], [670, 260, 28]], { now }); under(176, now + 2, { amp: 4, a: 0.94 });
      // 套在它身上的细绳断开垂着
      cord(bez(118, 120, 104, 150, 98 + Math.sin(now) * 3, 176, 12), 1, 2); path([[L, 206], [-100, 204], [60, 206], [200, 204], [340, 208], [520, 204], [R, 208], [R, 330], [L, 330]]); g.closePath(); fill('#4a3c36'); ink(CLAYLINE, 1, 1.5); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 40]; ell(L + a * 1240, 214 + b * 60, 2.2, 1); fill(`rgba(${CLAYLINE},0.35)`); }
      // 小姑娘们围着一只拴了线的小鸟
      const bx = 196 + Math.sin(now * 1.3) * 18, by = 214 - Math.abs(Math.sin(now * 2.6)) * 20; for (const [x, y, r] of [[132, 226, 3.6], [156, 238, 3.3], [240, 236, 3.5], [262, 224, 3.2], [204, 244, 3]]) soul(x, y - Math.abs(Math.sin(now * 2 + x)) * 2, r, '244,176,206', now); soul(98, 220, 4.4, GOLD, now); path(bez(104, 218, 150, 236, bx, by, 16)); ink(ROPE, 1, 1.2); at(bx, by, 0, () => { const c = '255,236,200', f = Math.sin(now * 12) * 6; union([tube([[-10, 1, 1.6], [-3, -1, 4.8], [4, -4, 4], [7, -8, 3.4]], 5)], { f: '#b8743c', c, w: 1 }); path([[10, -9], [14.4, -7.6], [10, -6.4]]); g.closePath(); fill('#ffe2a0'); path(spline([[-1, -3], [-8, -9 - f], [-14, -6 - f], [-6, 1]], 4)); g.closePath(); fill('#8a5230'); ink(c, 1, 1); seg(-10, 1, -17, 3, c, 1, 2); ell(8, -9, 0.8, 0.8); fill('#120c08'); });
    },
    market({ s, now }) {
      wash('#141c3e', '#7a5c5c'); glow(320, 130, 340, 110, '255,206,140', 0.5); const k = ramp(s, 0.4, 5); hills(126, L, 60, 0.5); under(130, now, { amp: 2.4, top: '#2c5a7c' }); coil([[120, 190, 16], [150, 126, 22], [196, 92, 25], [244, 98, 24], [276, 150, 20]], { now }); coil([[306, 190, 14], [322, 130, 17], [350, 110, 18], [380, 126, 16], [392, 180, 13]], { now }); coil([[430, 190, 9], [446, 134, 11], [470, 120, 11], [492, 142, 9]], { now }); under(146, now + 1, { amp: 2.4, top: '#2c5a7c', a: 0.95 });
      path([[L, 178], [-60, 176], [180, 180], [420, 176], [R, 180], [R, 330], [L, 330]]); g.closePath(); fill('#54423a'); ink(CLAYLINE, 1, 1.5); for (const x of [-260, 560]) { bale(x, 214, 34, 26); bale(x + 38, 218, 28, 20); }
      // 摊子：席上切成段的普通的鱼，天平，两边讲价的光
      path([[44, 208], [230, 208], [250, 240], [26, 240]]); g.closePath(); fill('#8a6c48'); ink(ROPE, 1, 1.3); for (let n = 1; n < 10; n++) seg(44 + n * 18.6, 208, 26 + n * 22.4, 240, ROPE, 0.35, 0.8); fish(74, 220, 1.1); fish(128, 217, 1.05); for (let n = 0; n < 4; n++) { g.save(); g.beginPath(); g.rect([-26, -11, 0, 10][n] + 190 + (n - 1.5) * 6.5 * k, 200, [15, 11, 10, 13][n], 50); g.clip(); fish(190 + (n - 1.5) * 6.5 * k, 226, 1.05); g.restore(); if (n) { const x = [-26, -11, 0, 10][n] + 190 + (n - 1.5) * 6.5 * k; ell(x + 0.6, 226, 1.8, 7.4 - n * 0.5); fill('#d89a8a'); ink(LAMP, 0.9, 0.8); } } scale(306, 176, 38, Math.sin(now * 1.2) * 0.16); light(334, 240, 0.01, GOLD, 0);
      for (const [x, y, t] of [[26, 200, 1], [62, 196, 0], [98, 194, 0], [258, 206, 1], [356, 200, 0], [384, 226, 0]]) soul(x, y, 4, LAMP, now, { talk: t * (0.5 + 0.5 * Math.sin(now * 1.6 + x)) });
    },
    /** 一面墙一样的鳞甲：倒钩枪和鱼叉飞过来，弯了，弹开 */
    harpoon({ s, now }) {
      wash('#07121f', '#123a4c'); const q = Math.sin(now * 0.7) * 3; coil([[-460, 250, 100], [-240, 150, 112], [0, 128 + q, 116], [210, 150 + q, 112], [420, 130, 108], [640, 170, 100], [900, 120, 90]], { now, glint: 1, dense: 0.9 });
      const N = 24; for (let n = 0; n < N; n++) { const [a, b, c] = RND[n + 60], X = -380 + n * 48 + a * 26, Yt = 66 + b * 100, cy = mod(now * 0.26 + n * 0.381, 1), t = ramp(cy, 0, 0.24), u = ramp(cy, 0.24, 0.92), bounce = ease(u), x = lerp(X + 190, X, t) + bounce * 34, y = lerp(Yt - 260, Yt, t) + bounce * bounce * 86, r = 2.2 + bounce * (0.8 + c); if (t <= 0) continue; at(x, y, r, () => { const bent = u > 0; g.globalAlpha = 1 - ramp(cy, 0.84, 0.98); seg(-64, 0, -6, 0, CLAYLINE, 1, 2.4); if (bent) { path([[-8, 0], [0, 0], [4, 7], [1, 13]]); ink(LAMP, 1, 3); } else { path([[-8, -2], [6, -2], [13, 0], [6, 2], [-8, 2]]); g.closePath(); fill('#b8c8e8'); ink(LAMP, 1, 1); path([[8, 0], [0, -6]]); ink(LAMP, 1, 1.7); path([[8, 0], [0, 6]]); ink(LAMP, 1, 1.7); } }); if (t > 0.98 && u < 0.5) { for (let m = 0; m < 8; m++) { const z = m * 0.8 + n, l = 6 + u * 34; seg(X + Math.cos(z) * l * 0.5, Yt + Math.sin(z) * l * 0.5, X + Math.cos(z) * l, Yt + Math.sin(z) * l, HOLY, 1 - u * 2, 1.7); } } }
      for (let n = 0; n < 7; n++) { const [a, b, c] = RND[n + 95]; at(40 + n * 54, 236 + b * 22, a * 0.7 - 0.3, () => { seg(-30, 0, 16, 0, CLAYLINE, ramp(s, 3 + a, 5), 2.4); path([[16, 0], [24, 2], [25, 9]]); ink(LAMP, ramp(s, 3 + a, 5), 2.6); }); }
    },
    /** 恶战：尾巴掀起大浪，断桨和破船；岸上的光退远了 */
    battle({ s, now }) {
      wash('#070b1a', '#26324e'); const k = ramp(s, 0.2, 3), q = Math.sin(now * 1.1) * 5; hills(150, L, R, 0.4); { const Y0 = lerp(170, 0, k); coil([[296, 92 + q + Y0, 7], [262, 62 + q + Y0, 17], [212, 72 + q + Y0, 30], [172, 122 + Y0, 42], [152, 200 + Y0, 50], [160, 330 + Y0, 54]], { now, glint: 0.7 }); for (const [rot, len] of [[-0.5, 66], [1.15, 62]]) fin(292, 90 + q + Y0, len, rot, now); } coil([[-340, 300, 34], [-290, 170, 40], [-210, 126, 42], [-130, 190, 38], [-100, 300, 32]], { now }); coil([[480, 300, 30], [520, 180, 36], [600, 150, 38], [680, 210, 34], [700, 300, 30]], { now });
      const Wv = (y, amp, sp, f) => { const P = []; for (let x = L; x <= R; x += 7) P.push([x, y - amp * k * (1 - 2 * Math.abs(Math.sin(x * 0.021 + now * sp)))]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(f); for (let n = 0; n < 4; n++) { path(P.map(([x, v]) => [x, v + n * 4.4])); ink(n ? PALE : HOLY, n ? 0.4 - n * 0.09 : 0.95, n ? 0.8 : 1.7); } }; Wv(196, 17, 0.9, '#17426a'); boat(70 + Math.sin(now) * 4, 190, 1.05, 0.62); for (const [x, y, r] of [[128, 206, -0.4], [32, 212, 0.5], [300, 214, 0.2]]) at(x, y + Math.sin(now * 1.4 + x) * 3, r, () => { seg(-22, 0, 16, 0, CLAYLINE, 1, 3); path([[16, -4], [28, -5], [28, 5], [16, 4]]); g.closePath(); fill('#5a3e2c'); ink(CLAYLINE, 1, 1.2); }); Wv(222, 11, -0.8, '#0f2c4c'); cord(bez(230, 226, 262, 214, 300, 236, 14), 1, 2);
      for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 130], t = mod(now * 0.6 + a, 1), e = b * 2 - 1; ell(200 + e * (40 + 130 * t), 190 - Math.sin(Math.PI * t) * (50 + c * 120) * k, 2.6 * (1 - t) + 0.7, 2.6 * (1 - t) + 0.7); fill(`rgba(${LAMP},${0.9 * (1 - t)})`); }
      path([[L, 246], [-60, 244], [120, 250], [330, 246], [R, 250], [R, 340], [L, 340]]); g.closePath(); fill('#3a302e'); ink(CLAYLINE, 1, 1.5); const x = lerp(210, 354, ramp(s, 2.6, 7)); for (let n = 0; n < 10; n++) { const u = 214 + n * 14; if (u < x - 6) ell(u, 255 + (n % 2) * 4, 2.4, 1.2); else continue; fill(`rgba(${GOLD},0.6)`); } soul(x, 254, 4.2, GOLD, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
