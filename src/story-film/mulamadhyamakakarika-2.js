// 《中论颂》第 2 品的画面：一条路，一个走的人（蓝白光）。零件和颜色照第 1 品开头的说明。
// 走过的路 = 有脚印；还没走的路 = 没有脚印；正在走的那一段 = 光脚下的一小段金色（strip）。
// 被检查的人变成「找不到能独立的他」时，光缩成一圈虚线（man 的 k），不熄灭。
import { BODHI, GOLD, L, LAMP, OCHRE, PALE, R, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '已经走过的路，并没有', set: 'walked', dur: 7, p: {} },
  { at: '还没走到的路，当然', set: 'ahead', dur: 6.5, p: {} },
  { at: '这一段也没有正在被走', set: 'between', dur: 7, p: {} },
  { at: '哪里有动作，哪里就有走', set: 'claim', dur: 7.5, p: {} },
  { at: '把走拿开', set: 'lift', dur: 6.5, p: {} },
  { at: '然后才说它被走了', set: 'first', dur: 7, p: {} },
  { at: '又在它上面走', set: 'two', dur: 7, p: {} },
  { at: '就得有两个走的人', set: 'pair', dur: 6.5, p: {} },
  { at: '走的人又从哪里来', set: 'wipe', dur: 7, p: {} },
  { at: '还有哪个第三者在走', set: 'third', dur: 7, p: {} },
  { at: '再给他加上一个走', set: 'added', dur: 7, p: {} },
  { at: '是他正在走的', set: 'trails', dur: 7, p: {} },
  { at: '走是在哪里开始的', set: 'begin', dur: 8, p: {} },
  { at: '在开始走之前', set: 'door', dur: 7, p: {} },
  { at: '都看不到「开始走」', set: 'merge', dur: 7, p: {} },
  { at: '哪里还有第三者在停下', set: 'rest', dur: 7, p: {} },
  { at: '不是从正在被走的那一段停下', set: 'stream', dur: 8, p: {} },
  { at: '说走就是走的人', set: 'same', dur: 7, p: {} },
  { at: '说走的人和走是两回事', set: 'apart', dur: 7, p: {} },
  { at: '当成同一个，成立不了', set: 'both', dur: 7.5, p: {} },
  { at: '是靠着走才显出', set: 'village', dur: 8, p: {} },
  { at: '他也不能去走另外一个走', set: 'fork', dur: 7, p: {} },
  { at: '真实存在的走的人', set: 'open', dur: 8.5, p: {} },
];

/** 路上用的零件，后面讲到「走过的、正在走的、还没走到的」的几品也用 */
export const way = (K, M) => {
  const { g, ell, ink, path, ring } = K, { T } = M, { glow } = T, Y = 218;
  const dash = (f) => { g.setLineDash([2, 3]); f(); g.setLineDash([]); };
  /** 走的人：k=0 是光，k=1 只剩一圈虚线和一点微光 */
  const man = (x, y, k = 0, a = 1) => { M.who(x, y, a * (1 - k), 5.6); if (k > 0.02) { glow(x, y, 26, LAMP, 0.3 * a * k); dash(() => ring(x, y, 6.5, LAMP, a * k, 1.7)); } };
  /** 正在走的那一段：x 中心，w 半宽 */
  const strip = (x, w, a = 1, y = Y, h = 17) => { if (a <= 0.02 || w < 0.5) return; if (M.dot) { for (let n = 0; n < 4; n++) { ell(x - 24 + n * 16, y + (n % 2 ? 6 : -6), 7, 3.6); ink(GOLD, a, 1.5); } return; } g.beginPath(); g.moveTo(x - w, y - h + 1); g.quadraticCurveTo(x, y - h - 1, x + w, y - h + 1); g.quadraticCurveTo(x + w + 5, y, x + w - 2, y + h - 1); g.quadraticCurveTo(x, y + h + 1, x - w, y + h - 1); g.quadraticCurveTo(x - w - 5, y, x - w, y - h + 1); g.closePath(); K.fill(`rgba(${GOLD},${0.42 * a})`); glow(x, y, w * 1.7, GOLD, 0.3 * a); };
  /** 走路时一起一伏的高度 */
  const step = (x, y = 200) => y - Math.abs(Math.sin(x * 0.21)) * 4;
  /** 往远处去的路：f(u) 从近（u=0）到远（u=1）给出 [x, y, 半宽] */
  const far = (bend = 60, top = 150, x0 = 200) => (u) => { const v = 1 - (1 - u) ** 1.7; return [x0 + Math.sin(u * 3.4) * bend * (1 - u * 0.5), lerp(296, top, v), lerp(74, 3, v)]; };
  const farRoad = (f, c = '#5a4736') => { const n = 40, l = [], r = []; for (let k = 0; k <= n; k++) { const [x, y, w] = f(k / n); l.push([x - w, y]); r.unshift([x + w, y]); } path([...l, ...r]); g.closePath(); K.fill(c); path(l); ink(OCHRE, 0.55, 1); path(r); ink(OCHRE, 0.55, 1); };
  const farFeet = (f, u0, u1, a = 1, off = 0, c = '34,24,20') => { for (let k = 0; k < 26; k++) { const u = (k / 26) * 0.92; if (u < u0 || u > u1) continue; const [x, y, w] = f(u), q = w / 74, X = x + off * w + (k % 2 ? 7 : -7) * q; ell(X, y, 4.6 * q + 0.3, 5.4 * q + 0.3); K.fill(`rgba(${c},${0.9 * a})`); ell(X, y - 7.6 * q, 4.4 * q, 2.6 * q); K.fill(`rgba(${c},${0.9 * a})`); } };
  return { Y, dash, man, strip, step, far, farRoad, farFeet };
};
const BLUE2 = '150,196,255', GOLD2 = '255,214,120';

const sets = (K) => {
  const { g, ell, ink, moon, path, ring, seg, sky, water } = K;
  const M = mula(K), { T, faint, lean, motes, plain, road, feet, who, ask, ans, house, boulder, breeze, bank, pot, disc, mat, near } = M;
  const { veil, flood, glow, tree, hills } = T;
  const { Y, dash, man, strip, step, far, farRoad, farFeet } = way(K, M);
  /** 夜里的草地，路往远处去 */
  const vista = (h, f) => { sky(1); hills(h); flood('#1c2a30', h + 2); T.grass(h + 10, 290, 140); for (const x of f) farRoad(x); };
  const shade = (x0, x1, c) => { g.fillStyle = c; g.fillRect(x0, Y - 15, x1 - x0, 30); };
  return M.stage({
    // 走过的路：只剩脚印，人已经在前头了
    walked: (t) => { plain(182); road(Y); const x = lerp(96, 338, t(0, 0.85)); feet(L, x - 12, Y); man(x, step(x)); tree(30, 192, 0.7); tree(-200, 190, 0.8); tree(560, 190, 0.7); breeze(110, 190, 60, t(0.4, 0.7)); },
    // 还没走到的路：前面一直通到山边，没有一个脚印
    ahead: (t) => { const f = far(56, 153); vista(150, [f]); moon(296, 66, 1); const k = t(0.1, 0.9), [x, y] = f(0.1); farFeet(f, 0, 0.06); man(x, y - 14); tree(80, 196, 0.55); tree(338, 184, 0.42); tree(-90, 210, 0.8); tree(540, 210, 0.8); for (let n = 0; n < 40; n++) { const u = 0.16 + n * 0.02, [a, b, w] = f(u); glow(a, b, w * 0.9 + 3, BODHI, 0.075 * cl(k * 40 - n)); } },
    // 从两头挤过来，「正在走的这一段」窄到没有了
    between: (t) => near(1.75, 200, 208, () => { plain(182); road(Y); const k = t(0.15, 0.88), w = lerp(44, 0.6, k); feet(L, 200 - w - 6, Y); strip(200, w, 1); shade(L, 200 - w, 'rgba(20,16,20,0.3)'); shade(200 + w, R, 'rgba(214,190,150,0.22)'); man(200, 197); }),
    // 对方指着人脚下那一段
    claim: (t) => { plain(182); road(Y); const x = lerp(120, 268, t(0.08, 0.95)); feet(L, x - 26, Y); strip(x, 24, t(0, 0.2)); man(x, step(x)); for (let n = 0; n < 7; n++) { const v = (T.now * 0.8 + n / 7) % 1; ell(x - 8 - v * 26, Y - 12 - v * 6 + (n % 3) * 3, 1.5 + v * 2, 1.2 + v); K.fill(`rgba(220,190,140,${0.6 * (1 - v)})`); } boulder(340, 200, 0.6); ask(60, 256); lean(74, 248, x - 6, Y + 14, t(0.25, 0.5), 14, 10); },
    // 人一拿开，那一段就只剩虚线
    lift: (t) => near(1.35, 205, 190, () => { plain(182); road(Y); const k = t(0.15, 0.6), b = t(0.5, 0.9); feet(L, 162, Y); faint(b, () => strip(200, 28)); man(200, lerp(198, 84, k)); lean(200, 104, 200, 206, (1 - t(0.35, 0.65)) * k * 2, 10, 0); ans(330, 256); }),
    // 先有一段空着的「正在走的路」，人后来才落上去
    first: (t) => near(1.3, 200, 184, () => { plain(182); road(Y); const k = t(0.5, 0.92); strip(230, 30, t(0.05, 0.3)); veil(t(0.05, 0.3), () => faint(1, () => strip(230, 34))); const x = lerp(40, 230, k), y = lerp(104, 198, k * k); man(x, y); tree(340, 192, 0.6); ask(96, 256); }),
    // 同一段路上，两行脚印
    two: (t) => near(1.35, 200, 206, () => { plain(182); road(Y, 24); const a = t(0.05, 0.42), b = t(0.48, 0.92); feet(80, lerp(90, 316, a), Y - 10, 1, 20, BLUE2, 1.35); if (b > 0) feet(80, lerp(82, 316, b), Y + 12, 1, 20, GOLD2, 1.35); man(lerp(96, 326, b > 0 ? b : a), 190); }),
    // 两行脚印，就得有两个人
    pair: (t) => near(1.45, 232, 200, () => { plain(182); road(Y, 24); const x = lerp(140, 300, t(0.05, 0.9)), b = t(0.35, 0.65); feet(-60, x - 10, Y - 10, 1, 20, BLUE2, 1.35); feet(-60, x - 46, Y + 12, 1, 20, GOLD2, 1.35); man(x, 194); man(x - 34, lerp(150, 212, b), 1, b); tree(40, 190, 0.75); boulder(352, 266, 0.9); }),
    // 风把脚印一个个抹平，走的人也只剩一圈轮廓
    wipe: (t) => near(1.45, 240, 196, () => { plain(182); road(Y); const k = t(0.1, 0.7); feet(lerp(-10, 236, k), 236, Y, 1 - t(0.62, 0.72)); breeze(lerp(40, 230, k), 208, 70, 1 - t(0.85, 1)); breeze(lerp(0, 200, k), 226, 60, 1 - t(0.85, 1)); man(256, 199, t(0.55, 0.95)); tree(334, 194, 0.65); }),
    // 走着的、坐着的；中间那第三个没有人
    third: (t) => near(1.25, 206, 190, () => { plain(176); road(Y); const x = lerp(20, 104, t(0, 0.4)), u = t(0.35, 0.6), q = t(0.65, 0.95); feet(L, x - 10, Y); man(x, step(x)); tree(316, 200, 1); mat(300, 212, 17); who(300, 200, 1, 5.6); dash(() => { ring(206, 196, 11, BODHI, u * lerp(1, 0.55, q), 1.6); for (let n = 0; n < 4; n++) { ell(152 + n * 14, Y + (n % 2 ? 4 : -4), 5, 2.6); ink(BODHI, 0.85 * u * (1 - q * 0.6), 1); } }); }),
    // 站着不动的人，后来才把一串脚印接上去
    added: (t) => near(1.45, 190, 198, () => { plain(182); road(Y); const k = t(0.3, 0.8); man(238, 199); tree(330, 192, 0.7); g.save(); g.translate(lerp(-150, 0, k), lerp(-54, 0, k)); feet(84, 224, Y, t(0.05, 0.25), 20, GOLD2, 1.5); g.restore(); ask(92, 254); }),
    // 一个人，后面拖着两行脚印
    trails: (t) => { const f = far(-46, 149); vista(146, [f]); const a = t(0.05, 0.45), b = t(0.5, 0.95), u = 0.62; farFeet(f, 0, a * u, 1, -0.32, BLUE2); farFeet(f, 0, b * u - 0.01, 1, 0.32, GOLD2); const [x, y] = f(b > 0 ? lerp(0.12, u, b) : lerp(0.12, u, a)); man(x, y - 10); tree(64, 192, 0.6); tree(350, 200, 0.7); },
    // 三处都试过：旧脚印上、没人走过的地方、脚下这一段
    begin: (t) => { plain(176); road(Y); feet(L, 118, Y); strip(200, 24, 0.85); const b = t(0.36, 0.48), c = t(0.68, 0.8), x = c > 0 ? lerp(330, 200, c) : lerp(74, 330, b), hop = Math.sin(Math.PI * (c > 0 ? c : b)) * 50; man(x, 199 - hop); for (const [X, d] of [[74, 0.12], [330, 0.5], [200, 0.82]]) { const v = t(d, d + 0.16), a = Math.sin(Math.PI * v) * 0.8 + 0.3 * v; dash(() => { for (const e of [0, 1, 2]) { ell(X + 16 + e * 15, Y + (e % 2 ? 4 : -4), 5.4, 2.8); ink(BODHI, a, 1.2); } }); } boulder(370, 190, 0.7); },
    // 还在门口：路上什么脚印都没有
    door: (t) => near(1.15, 205, 205, () => { plain(180); path([[96, 206], [128, 206], [190, 258], [R, 250], [R, 298], [150, 300]]); g.closePath(); K.fill('#5a4736'); ink(OCHRE, 0.5, 1); house(118, 206, 1.05, [0, 1, 1, 0, 1, 0]); const k = t(0.2, 0.55), b = t(0.62, 0.95); who(114, 196, 1, 4.6); dash(() => { for (let n = 0; n < 11; n++) { const u = n / 10, x = lerp(124, 380, u ** 1.2), y = lerp(216, 272, Math.min(1, u * 1.6)); ell(x, y + (n % 2 ? 5 : -5), 7, 3.6); ink(BODHI, cl(k * 11 - n) * (1 - 0.3 * b), 1.8); } }); tree(330, 196, 0.8); }),
    // 三段的分别慢慢化开，还是一条路
    merge: (t) => { plain(176); road(Y); const k = 1 - t(0.25, 0.9); feet(L, 150, Y, k); shade(L, 165, `rgba(20,16,20,${0.4 * k})`); strip(200, 34, k); shade(236, R, `rgba(214,190,150,${0.3 * k})`); man(lerp(200, 300, t(0.3, 1)), 199); tree(60, 188, 0.75); tree(350, 186, 0.6); tree(-150, 188, 0.8); tree(520, 188, 0.8); glow(200, 210, 190, GOLD, 0.12 * (1 - k)); },
    // 走着的不是停下，坐着的也不是停下；树下还空着一个位子
    rest: (t) => near(1.2, 230, 190, () => { plain(176); road(Y, 14); const x = lerp(10, 150, t(0, 0.9)); feet(L, x - 10, Y); man(x, step(x)); tree(290, 196, 1.25); mat(340, 206, 16); who(340, 194, 1, 5.6); const q = t(0.72, 0.95); dash(() => { ring(248, 190, 11, BODHI, t(0.35, 0.6) * (1 - 0.4 * q), 1.6); }); }),
    // 过溪的三块石头：后面那块、前面那块、脚下这块，都停不下来
    stream: (t) => { sky(1); hills(150); water(0, 7, 0.02, 160); bank([[L, 236], [10, 226], [60, 236], [84, 300]]); bank([[316, 300], [340, 232], [400, 222], [R, 230]]); const S = [[122, 236], [200, 226], [278, 236]]; S.forEach(([x, y]) => { ell(x, y + 5, 27, 8); K.fill('#1a2440'); ell(x, y, 25, 8); K.fill('#4c5270'); ink(PALE, 0.95, 1.2); }); const b = t(0.05, 0.2), c = t(0.38, 0.52), d = t(0.7, 0.84), X = d > 0 ? lerp(278, 200, d) : c > 0 ? lerp(122, 278, c) : lerp(30, 122, b), q = d > 0 ? d : c > 0 ? c : b; man(X, 220 - (d > 0 ? 8 * d : 0) - Math.sin(Math.PI * q) * 34); for (const [n, p] of [[0, 0.2], [2, 0.52], [1, 0.84]]) { const a = t(p, p + 0.1); dash(() => { ell(S[n][0], S[n][1], 32, 11); ink(BODHI, a * 0.9, 1.5); }); } },
    // 做罐子的人和罐子成了一个东西
    same: (t) => { plain(184, '#2a2a30'); const k = t(0.2, 0.72), m = t(0.62, 0.95); disc(214, 226, 1.15, 0); pot(214, 216, 66); const x = lerp(84, 214, k); lean(98, 194, 190, 194, 1 - k, 10, 8); mat(84, 208, 17); who(x, lerp(196, 190, k), 1 - m, 6); veil(m, () => { glow(214, 188, 70, LAMP, 0.8); veil(0.7, () => pot(214, 216, 66, '#88aee0')); }); },
    // 没有人，脚印自己往前走；有个人，却悬在一边不走
    apart: (t) => near(1.3, 205, 176, () => { plain(180); road(Y); const k = t(0.05, 0.95); feet(20, lerp(26, 260, k), Y, 1, 20, GOLD2, 1.5); man(306, 110 + Math.sin(T.now) * 2); tree(66, 190, 0.7); breeze(lerp(20, 220, k), 198, 40, 0.8); }),
    // 合到一处、拉到两边，都站不住；连着的时候才都在
    both: (t) => near(1.6, 205, 206, () => { plain(180); road(Y, 20); const a = t(0.05, 0.3), b = t(0.38, 0.62), c = t(0.68, 0.92), d = lerp(lerp(84, 0, a), 92, b) * lerp(1, 0.6, c) * 0.9, k = 0.9 * a * (1 - c); g.save(); g.translate(d, 0); if (k > 0.02) dash(() => { for (let n = 0; n < 5; n++) { ell(170 + n * 16, Y + (n % 2 ? 4 : -4), 5.4, 2.8); ink(GOLD2, k, 1.2); } }); feet(170, 236, Y, 1 - k, 18, GOLD2, 1.4); g.restore(); man(196 - d, 197, k); lean(208 - d, 200, 170 + d, 212, c, 14, 18); }),
    // 某个人，沿着路，走向一个村子
    village: (t) => { const f = far(70, 156); vista(148, [f]); glow(214, 150, 110, GOLD, 0.35); for (const [x, y, k] of [[176, 158, 0.3], [250, 160, 0.34], [214, 152, 0.24], [288, 158, 0.22]]) house(x, y, k, [1, 1, 1, 1, 1, 1]); tree(140, 164, 0.34); tree(318, 166, 0.36); const u = lerp(0.06, 0.66, t(0.05, 0.95)), [x, y] = f(u); farFeet(f, 0, u - 0.02); who(x, y - lerp(14, 6, u), 1, lerp(6.6, 3.6, u)); lean(x, y - 10, 214, 150, t(0.35, 0.6), 12, 10); },
    // 岔路：人只走一条，另一条上没有第二个他
    fork: (t) => { const f = (e) => (u) => { const v = 1 - (1 - u) ** 1.7; return [200 + e * 195 * Math.max(0, u - 0.28) ** 1.1, lerp(296, 150, v), lerp(66, 3, v)]; }, A = f(-1), B = f(1); vista(146, [B, A]); const u = lerp(0.1, 0.6, t(0.05, 0.9)), [x, y] = A(u), q = t(0.3, 0.55), r = t(0.65, 0.95); farFeet(A, 0, u - 0.02); who(x, y - 10, 1, 5); dash(() => { for (let k = 9; k < 20; k++) { const [X, V, w] = B(k / 26), s = w / 66; ell(X + (k % 2 ? 6 : -6) * s, V, 5 * s + 0.5, 5.6 * s + 0.4); ink(BODHI, q * (1 - r * 0.5), 1.2); } const [bx, by] = B(u); ring(bx, by - 10, 8, LAMP, q * (1 - r * 0.4), 1.4); }); boulder(200, 190, 0.42); },
    // 一条弯弯的长路，人还是来来往往；人、路、村子互相依着
    open: (t) => {
      sky(1); hills(140); flood('#1c2a30', 142); T.grass(150, 290, 150);
      const Q = [[L, 250], [40, 262], [190, 244], [318, 222], [262, 192], [150, 180], [196, 160], [300, 154], [R, 150]], N = 90, pts = [];
      for (let k = 0; k <= N; k++) { const v = (k / N) * (Q.length - 1), i = Math.min(Q.length - 2, Math.floor(v)), h = v - i, P = (m) => Q[Math.max(0, Math.min(Q.length - 1, m))], c = (z) => 0.5 * (2 * P(i)[z] + (P(i + 1)[z] - P(i - 1)[z]) * h + (2 * P(i - 1)[z] - 5 * P(i)[z] + 4 * P(i + 1)[z] - P(i + 2)[z]) * h * h + (3 * P(i)[z] - P(i - 1)[z] - 3 * P(i + 1)[z] + P(i + 2)[z]) * h ** 3); pts.push([c(0), c(1)]); }
      for (let k = 0; k < N; k++) { path([pts[k], pts[k + 1]]); ink('110,86,62', 1, lerp(2, 27, cl((pts[k][1] - 150) / 110))); }
      house(330, 158, 0.32, [1, 1, 1, 1, 1, 1]); house(286, 152, 0.24, [1, 1, 1, 1, 1, 1]); tree(90, 216, 0.6); tree(338, 206, 0.5); tree(-150, 226, 0.9); tree(560, 220, 0.9);
      const m = t(0.05, 0.95), e = t(0.5, 0.9), W = []; for (let n = 0; n < 6; n++) { const v = lerp(0.14, 0.62, cl(n / 6 + m * 0.24)) * N, i = Math.min(N - 1, Math.floor(v)), h = v - i, x = lerp(pts[i][0], pts[i + 1][0], h), y = lerp(pts[i][1], pts[i + 1][1], h), z = cl((y - 150) / 110); W.push([x, y]); who(x, y - 6 - z * 6, 1, 2.4 + z * 2.8); }
      for (let n = 0; n < 5; n++) lean(W[n][0], W[n][1], W[n + 1][0], W[n + 1][1], e * 0.9, 9, 5); ask(228, 276); ans(270, 268);
    },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
