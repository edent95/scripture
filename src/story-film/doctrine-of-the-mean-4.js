// 《中庸》第 4 章的画面：路没人走，有人走过了头，有人走不到；道看不明白也一样；最后是吃饭，人人在吃，很少有人尝出味道。
// 道 = 金线，别人 = 蓝白光；聪明能干的亮一点、大一点，愚笨没出息的暗一点。食器是先秦的陶豆、陶罐、鼎。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BROWN, LEAF, ORA, PINK, RIPE, RND, WATER, mod, tools } from './doctrine-of-the-mean-2.js';

export const BEATS = [
  { at: '为什么推行不开', set: 'spread', dur: 7, p: {} },
  { at: '聪明的人做过了头', set: 'walk', dur: 7, p: {} },
  { at: '愚笨的人又做不到', set: 'walk', dur: 7, p: { late: 1 } },
  { at: '为什么没被人看明白', set: 'read', dur: 7, p: {} },
  { at: '贤能的人做过了头', set: 'read', dur: 7, p: { pile: 1 } },
  { at: '没出息的人又做不到', set: 'corner', dur: 7, p: {} },
  { at: '人没有不吃不喝的', set: 'eat', dur: 7, p: {} },
  { at: '很少有人真能尝出味道', set: 'eat', dur: 7.5, p: { taste: 1 } },
  { at: '人人天天都在用', set: 'use', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { walk: { late: 0 }, read: { pile: 0 }, eat: { taste: 0 } });

const F0 = 112, roadY = (u) => F0 + 190 * u ** 1.3, roadW = (u) => 2 + 28 * u ** 1.15;
/** 从大路上岔出去的小路：[从哪里离开, 往哪边, 弯多少] */
const SIDE = [[0.86, -1, 30], [0.76, 1, 26], [0.62, -1, -14], [0.52, 1, -16], [0.4, -1, 10], [0.34, 1, 8]];
const GREENS = (() => { const r = seeded(23), out = []; for (let t = 0; t < 3000 && out.length < 150; t++) { const u = 0.04 + r() * 0.96, x = L + r() * (R - L); if (Math.abs(x - 200) > roadW(u) + 12 && out.every((o) => Math.hypot((o.x - x) / 2, roadY(o.u) - roadY(u)) > 6 + 8 * u)) out.push({ u, x, tree: r() < 0.14 && u < 0.7 }); } return out.sort((a, b) => a.u - b.u); })();
const EATERS = [[52, 0.1], [102, 0.5], [152, 0.3], [204, 0.0], [256, 0.4], [306, 0.2], [352, 0.6]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { along, basket, bez, desk, dim, ding, dou, glow, ground, home, hut, land, line, mat, one, pot, slips, tree, tuft, village, way } = tools(K);
  /** 卷起来捆好的一卷竹简，中点 (x, y)，横放 */
  const roll = (x, y, w, h = 11, a = 1, rot = 0) => dim(a, () => at(x, y, rot, () => { g.beginPath(); g.rect(-w / 2, -h / 2, w, h); fill('#4a4330'); ink(GOLD, 0.95, 1); for (let q = -h / 2 + 2.6; q < h / 2; q += 2.7) seg(-w / 2, q, w / 2, q, GOLD, 0.35, 0.6); for (const q of [-0.25, 0.25]) seg(w * q, -h / 2, w * q, h / 2, LAMP, 0.8, 1.1); ell(w / 2, 0, h * 0.28, h / 2); fill('#5b5239'); ink(GOLD, 0.95, 0.9); ell(w / 2, 0, h * 0.12, h * 0.24); ink(GOLD, 0.7, 0.7); }));
  return {
    /** 大路还在，走着走着，人都从两边的小路岔出去了 */
    spread({ s, now }) {
      const k = ramp(s, 0.4, 6.2); sky(1); hills(F0, L, R, 0.9); ground(F0);
      const pts = []; for (let u = 0; u <= 1.02; u += 0.05) pts.push([200, roadY(u), roadW(u)]); way(pts, lerp(1, 0.12, k));
      const lanes = SIDE.map(([u, d, b]) => bez(200 + d * roadW(u) * 0.6, roadY(u), 200 + d * 90, roadY(u) - 4, 200 + d * (190 + 60 * u), roadY(u) + b, 30));
      lanes.forEach((q, n) => { const m = ramp(s, 0.3 + n * 0.3, 3.4 + n * 0.3); if (m > 0.05) { const w = 4 + 9 * SIDE[n][0], T = q.slice(0, Math.max(2, Math.round(m * q.length))); path(T); ink(PALE, 0.16, w); path(T); ink(PALE, 0.4, 1); } });
      for (const o of GREENS) { const y = roadY(o.u); if (o.tree) tree(o.x, y, 0.4 + 0.7 * o.u, now); else tuft(o.x, y, 0.5 + 0.8 * o.u, now); }
      for (let n = 0; n < 9; n++) { const u = 0.28 + n * 0.08, q = ramp(s, 3 + RND[n][0], 5.5 + RND[n][0]); tuft(200 + (RND[n][1] - 0.5) * roadW(u) * 1.3, roadY(u), (0.6 + 0.8 * u) * q, now, 0.95); }
      for (let n = 0; n < 12; n++) { const l = n % 6, [u, d] = SIDE[l], m = ramp(s, 0.4 + n * 0.12, 4.6 + n * 0.12), end = n < 6 ? 0.92 : 0.62, h = cl(m / 0.35), from = Math.min(0.99, u + 0.16 + (n > 5 ? 0.1 : 0)), [x, y] = m < 0.35 ? [200 + d * roadW(u) * 0.45 * h, roadY(lerp(from, u, h))] : along(lanes[l], ((m - 0.35) / 0.65) * end); one(x, y - 4, 2.8 + 3 * u, 0.5); }
    },
    /** 路通到亮着的屋门口。聪明的一路冲过去，过了门、过了桥头还在往前；愚笨的在半路转来转去，坐下了 */
    walk({ s, now, B }) {
      const F = 214, late = B.p.late, a = late ? 1 : 0, f = () => F + 13; land(F); for (const [x, k] of [[-40, 0.95], [-150, 1.1], [-300, 0.9], [520, 1], [640, 1.1], [760, 0.9]]) tree(x, F + 2, k, now); hut(-220, F + 2, 0.95, 0.6); hut(-370, F + 2, 1, 0.6); hut(700, F + 2, 0.95, 0.6); tree(120, F + 2, 1, now); tree(270, F + 2, 0.8, now);
      line(f, L, 200, 0.95, 3); path([[200, F + 13], [200, F]]); ink(GOLD, 0.95, 3);
      glow(200, F - 20, 70, 60, GOLD, 0.35 + 0.05 * Math.sin(now)); hut(200, F + 1, 1.7, 1);
      // 过了头：再往前没有路，是断岸和水
      g.beginPath(); g.moveTo(330, F); g.lineTo(337, F + 22); g.lineTo(332, F + 50); g.lineTo(338, 400); g.lineTo(500, 400); g.lineTo(490, F + 40); g.lineTo(496, F); g.closePath(); fill('#0a1226'); ink(PALE, 0.8, 1.2); g.beginPath(); g.rect(337, F + 38, 154, 200); fill(WATER); for (let n = 0; n < 4; n++) { const x = 352 + n * 34 + Math.sin(now + n) * 4; seg(x, F + 44 + n * 5, x + 18, F + 44 + n * 5, LAMP, 0.7, 1); }
      for (let n = 0; n < 3; n++) { const q = late ? 1 : ramp(s, 0.2 + n * 0.45, 4.6 + n * 0.5), stop = 318 - n * 27, x = lerp(-60 - n * 26, stop, q), y = F + 5; if (!late || s < 99) for (let m = 0; m < 9; m++) { const X = 236 + m * 9; if (X < x - 6 && n === 0) { ell(X, F + 15 + (m % 2) * 4, 2.6, 1.5); fill(`rgba(${LAMP},0.8)`); } } if (q > 0.02 && q < 0.98) for (let m = 1; m < 5; m++) seg(x - 8 - m * 9, y + (m % 2 ? 3 : -3), x - 14 - m * 9, y + (m % 2 ? 3 : -3), LAMP, 0.7 - m * 0.13, 1.3); one(x, y, 6.2, 0.5); }
      if (a) for (let n = 0; n < 4; n++) { const q = ramp(s, 0.3 + n * 0.35, 4.8 + n * 0.3), stop = [118, 84, 50, 16][n], x = lerp(-40 - n * 30, stop, q) + Math.sin(q * 15 + n) * 13 * (1 - q), y = F + 4 + Math.abs(Math.sin(q * 11 + n)) * 13 * (1 - q) + (q > 0.9 ? (q - 0.9) * 170 * (0.8 + 0.3 * (n % 2)) : 0); if (q > 0.95) mat(x, y + 5, 12, PALE, 0.7 * ramp(q, 0.95, 1)); one(x, y, 5.4, 0.12, 0.75); }
    },
    /** 竹简上那条金线，被雾遮住了；能干的人又一卷一卷往上堆，把它埋在底下 */
    read({ s, now, p, B }) {
      const F = 226, pile = B.p.pile, fog = pile ? 1 : ramp(s, 1.2, 5.4); land(F); village(F, now, 190); home(200, F, 158, 142); path([[42, F], [358, F], [392, F + 40], [8, F + 40]]); g.closePath(); fill('#151e3a');
      desk(200, F - 11, 92, 9); const lit = 1 - 0.78 * fog; glow(200, F - 35, 110, 50, GOLD, 0.6 * lit); slips(118, F - 11, 158, 46, 0.12); path(Array.from({ length: 32 }, (_, n) => [119 + n * 5, F - 35 + Math.sin(n * 0.5) * 7])); ink(GOLD, 0.25 * lit + 0.05, 9); path(Array.from({ length: 32 }, (_, n) => [119 + n * 5, F - 35 + Math.sin(n * 0.5) * 7])); ink('255,226,158', lit, 3);
      // 雾：一层层横着漫过来
      for (let n = 0; n < 9; n++) { const x = 104 + ((n * 67) % 192) + Math.sin(now * 0.35 + n * 2) * 9 + (1 - fog) * (n % 2 ? -110 : 110), y = F - 51 + n * 4.4; glow(x, y, 74, 13, '128,146,190', 0.75 * fog); const q = []; for (let m = -40; m <= 40; m += 5) q.push([x + m, y + Math.sin(m * 0.09 + now * 0.7 + n) * 2.4]); path(q); ink(LAMP, 0.38 * fog, 1); }
      if (pile) { const N = 19, SPOT = []; for (let row = 0; row < 6; row++) for (let c = 0; c < 6 - row; c++) SPOT.push([200 + (c - (5 - row) / 2) * 29 + (RND[row * 7 + c][0] - 0.5) * 5, F - 18 - row * 14.5]); for (let n = 0; n < SPOT.length; n++) { const q = ramp(s, 0.3 + n * 0.23, 0.9 + n * 0.23), [x, y] = SPOT[n]; if (q > 0.01) roll(lerp(330, x, q), lerp(F - 60, y, q) - Math.sin(Math.PI * q) * 40, 28, 14, cl(q * 4), (RND[n][1] - 0.5) * 0.12 * q); } mat(334, F + 8, 18, LAMP, 0.8); one(334, F - 8, 7.6, 0.5); }
      for (const [x, y, d] of [[80, 14, 0], [132, 26, 1], [200, 30, 2], [268, 26, 3]]) one(x, F + y - (pile ? 0 : 6 * Math.sin(Math.PI * ramp(s, d * 0.5, d * 0.5 + 1.4))), 4.8, lerp(0.7, 0.15, fog), lerp(1, 0.75, fog));
    },
    /** 没出息的人：竹简一直捆着没打开，结了蛛网，人越退越远 */
    corner({ s, now }) {
      const F = 226, k = ramp(s, 0.6, 5.2), web = ramp(s, 2.4, 6.4); land(F); village(F, now, 190); home(200, F, 158, 142); path([[42, F], [358, F], [392, F + 40], [8, F + 40]]); g.closePath(); fill('#151e3a');
      desk(118, F - 11, 48, 9); glow(118, F - 21, 60, 30, GOLD, 0.35 * (1 - k)); roll(118, F - 21, 66, 20); // 缝里透出一点金
      seg(88, F - 21, 146, F - 21, GOLD, 0.8 - 0.45 * k, 1.8);
      // 蛛网：从柱子到竹简
      { const C = [45, F - 98], ends = [[45, F - 24], [60, F - 14], [84, F - 27], [110, F - 32], [122, F - 74], [112, F - 98]]; ends.forEach(([x, y]) => seg(...C, lerp(C[0], x, web), lerp(C[1], y, web), LAMP, 0.6 * web, 0.8)); for (let r = 1; r < 6; r++) { const t = r / 6; if (web > t * 0.9) { g.beginPath(); ends.forEach(([x, y], n) => { const X = lerp(C[0], x, t), Y = lerp(C[1], y, t); if (!n) g.moveTo(X, Y); else { const [a, b] = ends[n - 1], mx = (lerp(C[0], a, t) + X) / 2, my = (lerp(C[1], b, t) + Y) / 2; g.quadraticCurveTo(lerp(mx, C[0], 0.1), lerp(my, C[1], 0.1), X, Y); } }); ink(LAMP, 0.55, 0.7); } } }
      mat(300, F + 10, 30, PALE, 0.7); pot(338, F, 26); const x = lerp(172, 300, k), y = lerp(F - 8, F + 2, k); for (let n = 0; n < 6; n++) { const X = 184 + n * 17; if (X < x - 8) { ell(X, F + 8 + (n % 2) * 5, 3, 1.7); fill(`rgba(${PALE},0.6)`); } } one(x, y, lerp(6, 5, k), 0.3 * (1 - k), lerp(0.95, 0.5, k));
    },
    /** 人人都在吃喝：一家人一排席子，碗里的饭少下去。只有一个人尝出了味道 */
    eat({ s, now, p, B }) {
      const F = 214, T = B.p.taste, k = T ? ramp(s, 0.6, 5) : 0, food = T ? 0 : lerp(1, 0, ramp(s, 2.2, 6.2)); land(F); village(F, now, 190); for (const [x, y] of [[-20, 0.85], [-118, 0.95], [416, 0.9], [522, 0.8]]) for (let n = 0; n < 6; n++) { const t = mod(now * 0.12 + n / 6, 1); ell(x + 8 + Math.sin(t * 5 + n) * 4, F - 38 - t * 50, 3 + t * 6, 2 + t * 4); fill(`rgba(${PALE},${0.22 * (1 - t)})`); }
      home(200, F, 182, 138); path([[18, F], [382, F], [420, F + 60], [-20, F + 60]]); g.closePath(); fill('#151e3a');
      ding(200, F - 2, 54); glow(200, F - 8, 60, 22, ORA, 0.4); for (let n = 0; n < 5; n++) { const x = 188 + n * 6; g.beginPath(); g.moveTo(x - 2.4, F - 2); g.quadraticCurveTo(x - 1, F - 9 - 2 * Math.sin(now * 6 + n), x, F - 13 - 2.4 * Math.sin(now * 7 + n * 2)); g.quadraticCurveTo(x + 1, F - 8, x + 2.4, F - 2); g.closePath(); fill(`rgba(${ORA},0.95)`); } for (const e of [-1, 0, 1]) { g.beginPath(); for (let q = 0; q <= 26; q += 2) g.lineTo(200 + e * 11 + Math.sin(q * 0.3 + now * 2 + e) * 2.6, F - 52 - q); ink(LAMP, 0.5, 1.1); } pot(120, F - 1, 34); pot(282, F - 1, 34);
      EATERS.forEach(([x, d], n) => { const me = n === 3, y = F + 30 + (n % 2) * 13, bite = T ? 0 : Math.max(0, Math.sin(s * 2.2 + d * 9)); mat(x, y + 5, 19, me && T ? GOLD : PALE, 0.75); const h = me ? 0.45 + 0.55 * k : 0.35 * (1 - 0.6 * k); if (me) glow(x - 7, y - 8, 70 * k, 60 * k, GOLD, 0.7); one(x - 7, y - 7 + bite * 2, 5.2 + (me ? 2 * k : 0), h, me ? 1 : 1 - 0.35 * k); if (me && k > 0) light(x - 7, y - 7, 7 * k, GOLD, k); dou(x + 11, y + 5, 22, me && T ? 0.9 : food * 1.15); });
      // 尝出来的味道：谷子、青菜、枣，一样一样分得清
      if (T && k > 0.02) [[RIPE, -62, 0], [LEAF, -22, 1], [PINK, 22, 2], [ORA, 62, 3]].forEach(([c, dx, n]) => { const C = bez(215, F + 8, 215 + dx * 0.25, F - 40, 215 + dx, F - 74 - (n % 3 ? 22 : 0), 30).map(([a, b], m) => [a + Math.sin(m * 0.4 + now * 1.3 + n) * 3.5, b]), Z = C.slice(0, Math.max(2, Math.round(k * 31))), [a, b] = Z.at(-1); path(Z); ink(c, 0.25, 7); path(Z); ink(c, 0.95, 1.8); glow(a, b, 22, 22, c, 0.6); if (n === 0) for (let q = 0; q < 6; q++) { ell(a + (q % 3) * 4 - 4, b + (q > 2 ? 4 : 0) - 2, 2, 2); fill(`rgb(${c})`); } if (n === 1) for (const e of [-0.7, 0, 0.7]) { ell(a + e * 7, b - 3, 2.4, 7, e); fill(`rgb(${c})`); } if (n > 1) for (const e of [-1, 1]) { ell(a + e * 3.6, b, 3.2, 4.4); fill(`rgb(${c})`); } });
    },
    /** 天天踩在上面，看着只是灰的地；只有一个停下来的人，脚下亮了 */
    use({ s, now }) {
      const F = 200, f = (x) => F + 34 + Math.sin(x * 0.017) * 9, k = ramp(s, 3.6, 7); land(F); hut(60, F + 2, 1.15, 0.8); hut(330, F + 2, 1.05, 0.8); hut(200, F + 2, 0.9, 0.8); tree(130, F + 2, 1, now); tree(266, F + 2, 1.1, now); tree(396, F + 2, 0.9, now); tree(-6, F + 2, 1, now); village(F, now, 210);
      { const Y = []; for (let x = L; x <= R; x += 8) Y.push([x, f(x)]); path(Y); ink('58,70,108', 1, 15); path(Y); ink(PALE, 0.35, 0.9); }
      const X = 200, w = 120 * k; if (k > 0.02) { glow(X, f(X), w * 1.1, 46, GOLD, 0.7 * k); line(f, X - w, X + w, k, 5); }
      for (let n = 0; n < 16; n++) { const d = n % 2 ? 1 : -1, x = L + mod(n * 77.5 + (RND[n][1] - 0.5) * 22 + d * 21 * now, R - L), y = f(x) - 6 + (n % 2) * 9; if (n % 2 || n % 5 === 0) { seg(x - 13, y - 6, x + 13, y - 6, GOLD, 0.8, 1.2); for (const e of [-1, 1]) { seg(x + e * 12, y - 6, x + e * 12, y, GOLD, 0.6, 0.7); basket(x + e * 12, y + 6, 5); } } one(x, y, 4.4, 0.15); }
      const me = lerp(40, X, ramp(s, 0, 3.4)); one(me, f(me) - 7, 6.5, 0.4 + 0.6 * k); light(me, f(me) - 7, 7.5 * k, GOLD, k);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
