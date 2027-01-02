// 《中庸》第 15 章的画面：走远路从门口起步，登高山从山脚起步；最近的地方就是家：琴瑟相和、兄弟和睦、全家安乐、父母称心。
// 君子（这个家的丈夫）= 金光，妻子 = 淡粉，孩子 = 小的蓝白光，兄弟 = 大一点的蓝白光，父母 = 橙光。琴、瑟是先秦的样子：琴窄，瑟宽，瑟弦底下一根一根立着柱。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { ORA, PINK, RND, THATCH, mod, tools } from './doctrine-of-the-mean-2.js';

export const BEATS = [
  { at: '一定从近处起步', set: 'road', dur: 8, p: {} },
  { at: '一定从低处开始', set: 'climb', dur: 8, p: {} },
  { at: '像弹琴鼓瑟一样和谐', set: 'strings', dur: 7.5, p: {} },
  { at: '兄弟之间和睦', set: 'beam', dur: 7.5, p: {} },
  { at: '让你的家庭安顺', set: 'house', dur: 7.5, p: {} },
  { at: '父母大概就称心如意', set: 'parents', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

// ── 从门口弯弯曲曲通到远山的路。u 从近 1 到远 0 ──
const rx = (u) => 214 + Math.sin(u * 6 + 5) * (14 + 96 * u) - 40 * u, ry = (u) => 134 + 140 * u ** 1.25, rw = (u) => 1 + 15 * u ** 1.3;
// ── 山：从山脚盘上去的路 ──
const TRAIL = [[86, 246], [160, 238], [286, 226], [306, 214], [262, 200], [166, 188], [150, 176], [190, 162], [262, 148], [270, 136], [232, 122], [192, 110], [188, 99], [214, 84], [222, 64]];

/** 第 15 章之后也用得到：琴、瑟、父母 */
export function family(K) {
  const { fill, g, ink, light, path, seg } = K, { glow } = tools(K);
  /** 父母：橙光 */
  const elder = (x, y, r, now, a = 1) => { glow(x, y, r * 7, r * 7, ORA, 0.4 * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2 + x)), ORA, a); };
  /** 琴（7 根弦，窄）或瑟（弦多，宽，弦底下有柱），平放。中点 (x, y)，半长 w */
  const zither = (x, y, w, se, now, on = 1) => { const h = se ? 15 : 6.5, k = se ? 14 : 7, P = [[x - w, y - h], [x + w, y - h], [x + w + h * 0.9, y + h], [x - w - h * 0.9, y + h]]; path([P[3], P[2], [P[2][0], P[2][1] + 7], [P[3][0], P[3][1] + 7]]); g.closePath(); fill('#2e2317'); ink(THATCH, 0.9, 1.1); path(P); g.closePath(); fill(se ? '#5b4326' : '#4a2f22'); ink(GOLD, 1, 1.4);
    for (let n = 0; n < k; n++) { const q = (n + 0.7) / (k + 0.4), Y = y - h + q * h * 2, e = q * h * 0.9, sw = on * Math.sin(now * 26 + n * 2) * 0.7 * (mod(Math.floor(now * 5), k) === n ? 2 : 0.4); g.beginPath(); g.moveTo(x - w - e + 6, Y); g.quadraticCurveTo(x, Y + sw, x + w + e - 6, Y); ink(LAMP, 0.85, 0.7); if (se) { const X = x - w * 0.62 + mod(n * 5, 14) * w * 0.09; seg(X, Y + 1.2, X, Y - 3.4, '255,232,176', 1, 2.2); } } for (const e of [-1, 1]) { seg(x + e * (w - 5), y - h, x + e * (w - 5 + h * 0.9), y + h, GOLD, 0.8, 1.6); seg(x + e * (w - 8), y + h + 7, x + e * (w - 8), y + h + 13, THATCH, 0.95, 3); } };
  return { elder, zither };
}

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, ring, seg, sky } = K;
  const { along, desk, dou, dim, glow, ground, home, hut, land, mat, one, pot, sage, stone, tree, village, way } = tools(K), { elder, zither } = family(K);
  const wife = (x, y, r, a = 1) => light(x, y, r, PINK, 0.95 * a);
  return {
    /** 走远路：第一步就在自己家门口。脚印一个接一个，人越走越远，走到天边的山口 */
    road({ s, now }) {
      const F = 134, k = ramp(s, 0.5, 7.4), u0 = lerp(0.98, 0.03, k); sky(1); hills(F, L, R, 1); ground(F); glow(rx(0), F - 6, 90 * k + 26, 50 * k + 16, GOLD, 0.3 + 0.35 * k);
      for (const [x, y, z] of [[-60, 176, 0.7], [-170, 190, 0.9], [-300, 172, 0.7], [452, 182, 0.8], [560, 200, 1], [700, 178, 0.75], [330, 158, 0.42], [96, 156, 0.4]]) hut(x, y, z, 0.6); for (const [x, y, z] of [[366, 192, 0.9], [298, 176, 0.6], [150, 160, 0.45], [54, 178, 0.7], [-110, 210, 1.1], [-240, 200, 0.9], [500, 214, 1.1], [630, 196, 0.9], [770, 210, 1.1], [330, 246, 1.35], [262, 150, 0.35]]) tree(x, y, z, now); for (const [x, y] of [[250, 208], [342, 214], [36, 208]]) stone(x, y, 6);
      const pts = []; for (let u = 0.01; u <= 1; u += 0.02) pts.push([rx(u), ry(u), rw(u)]); way(pts, 0.2); const lit = pts.filter((_, n) => 0.01 + n * 0.02 >= u0); if (lit.length > 1) way(lit, 1);
      for (let u = 0.97, n = 0; u > u0 + 0.02; u -= 0.018 + 0.03 * u, n++) { const e = n % 2 ? 1 : -1; ell(rx(u) + e * rw(u) * 0.36, ry(u), 3.4 * u + 0.5, 2 * u + 0.4); fill('rgba(60,44,20,0.9)'); }
      hut(56, 248, 1.9, 1); glow(54, 246, 60, 40, GOLD, 0.35); sage(rx(u0), ry(u0) - 3 - 7 * u0, 2.6 + 6.4 * u0, now);
    },
    /** 登高山：从山脚最低的一级开始，一圈一圈盘上去 */
    climb({ s, now }) {
      const F = 236, k = ramp(s, 0.5, 7.4), M = [[-10, F], [46, 214], [78, 186], [112, 172], [138, 128], [160, 116], [184, 78], [206, 62], [224, 54], [246, 72], [262, 104], [292, 128], [304, 160], [342, 184], [372, 216], [420, F]]; sky(1); hills(F, L, R, 1); path(M); g.closePath(); fill('#17223f'); ink(PALE, 0.95, 1.5); g.save(); path(M); g.closePath(); g.clip(); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 40], x = 10 + a * 380, y = 70 + b * 170; path([[x, y], [x + 8 + c * 8, y + 10], [x + 11 + c * 12, y + 24]]); ink(PALE, 0.2, 0.8); } g.restore(); ground(F);
      for (const [x, z] of [[40, 0.9], [352, 0.85], [118, 0.55], [330, 0.6], [-70, 1.1], [-180, 1], [-320, 1.1], [470, 1], [600, 1.1], [740, 1]]) tree(x, x < 0 || x > 390 ? F + 2 : x === 40 ? 218 : x === 352 ? 194 : x === 118 ? 172 : 180, z, now); hut(-125, F + 2, 1, 0.6); hut(535, F + 2, 1, 0.6);
      path(TRAIL); ink(THATCH, 0.45, 2.4); const N = 90, done = TRAIL.length - 1, up = Array.from({ length: N + 1 }, (_, n) => along(TRAIL, n / N)).slice(0, Math.max(2, Math.round(k * N))); path(up); ink(GOLD, 0.3, 7); path(up); ink(GOLD, 1, 2.6); for (let n = 0; n < done * 6; n++) if (n / (done * 6) < k - 0.02) { const [x, y] = along(TRAIL, n / (done * 6)); ell(x, y + (n % 2 ? 1.6 : -1.6), 1.7, 1); fill('rgba(60,44,20,0.95)'); } // 脚印
      const [x, y] = along(TRAIL, k); glow(222, 58, 140 * ramp(k, 0.8, 1), 90 * ramp(k, 0.8, 1), GOLD, 0.6); glow(86, 246, 34, 14, GOLD, 0.7); sage(x, y - 9, lerp(9, 6.5, k), now);
    },
    /** 妻子弹瑟，丈夫弹琴，两样乐声合成一片，孩子凑过来听 */
    strings({ s, now }) {
      const F = 214, k = ramp(s, 0.6, 5); land(F); village(F, now, 230, 0.6); home(200, F, 158, 128); glow(200, F - 40, 190, 110, GOLD, 0.2 + 0.35 * k);
      // 琴声、瑟声：从弦上一点点飘起来，飘到中间就交织在一起
      [[114, GOLD], [286, PINK]].forEach(([x0, c], m) => { for (let q = 0; q < 3; q++) { const X0 = x0 + (q - 1) * 34, P = (u) => { const a = ramp(u, 0, 0.75); return [lerp(X0, 200, a) + Math.sin(u * 3.4 + q * 2.1 + m * 3.6 + now * 0.35) * (6 + 34 * a), lerp(F + 8, F - 114, u)]; }, end = cl(s / 3); const pts = []; for (let u = 0; u <= end; u += 0.025) pts.push(P(u)); if (pts.length > 1) { path(pts); ink(c, 0.16 * (0.4 + 0.6 * k), 1); } for (let n = 0; n < 11; n++) { const u = mod(now * 0.06 + n / 11 + RND[n + q * 11 + m * 33][0] * 0.09, 1); if (u > end) continue; const [x, y] = P(u), r = 1.4 + 1.1 * Math.sin(n * 2.3 + q); ell(x + (RND[n + q * 11][1] - 0.5) * 16, y, 0.8 + Math.abs(r) * 0.55, 0.8 + Math.abs(r) * 0.55); fill(`rgba(${c},${0.95 * Math.min(1, u * 8, (1 - u) * 4)})`); } } });
      zither(114, F + 14, 64, false, now, 1); zither(290, F + 14, 56, true, now, 1); sage(112, F - 14, 9, now); wife(290, F - 18, 8.6);
      for (let n = 0; n < 3; n++) { const q = ramp(s, 1.5 + n * 0.7, 4 + n * 0.7), x = lerp([186, 236, 210][n], [186, 214, 200][n], q), y = lerp(F + 78 + n * 10, F + [38, 38, 50][n], q) - Math.abs(Math.sin(now * 2.6 + n)) * 5 * q; one(x, y, 4.4, 0.3 + 0.7 * q); }
    },
    /** 兄弟两个一人扛一头，把大梁抬上去，新屋就在两家中间立起来 */
    beam({ s, now }) {
      const F = 224, up = ramp(s, 0.6, 3.6), roof = ramp(s, 4, 6.4); land(F); hut(40, F + 2, 1.35, 0.8); hut(362, F + 2, 1.35, 0.8); for (const [x, z] of [[-90, 1.1], [-340, 1.1], [500, 1], [760, 1]]) hut(x, F + 2, z, 0.6); for (const x of [-40, -210, 440, 630]) tree(x, F + 2, 1.05, now);
      glow(200, F - 40, 150 * roof, 90 * roof, GOLD, 0.5); if (roof > 0.02) dim(roof, () => { g.beginPath(); g.rect(126, F - 76, 148, 76); fill('#1d2747'); }); for (const x of [126, 274]) { g.beginPath(); g.rect(x - 5, F - 78, 10, 78); fill('#4a4330'); ink(THATCH, 0.95, 1.2); path([[x - 8, F - 86], [x - 5, F - 78], [x + 5, F - 78], [x + 8, F - 86]]); ink(THATCH, 0.95, 2); }
      const y = lerp(F + 4, F - 84, up), tilt = Math.sin(up * Math.PI) * 0.05; at(200, y, tilt, () => { g.beginPath(); g.rect(-98, -7, 196, 14); fill('#6b5232'); ink(THATCH, 1, 1.5); for (const q of [-3, 1, 4]) seg(-94, q, 94, q, THATCH, 0.35, 0.7); ell(-98, 0, 3.4, 7); fill('#8a6c42'); ink(THATCH, 1, 1); });
      const N = Math.floor(roof * 24); for (let n = 0; n < N; n++) { const q = n / 23; path([[lerp(142, 258, q), F - 132], [lerp(100, 300, q), F - 84]]); ink(THATCH, 0.95, 5); path([[lerp(142, 258, q) + 2, F - 131], [lerp(100, 300, q) + 2, F - 84]]); ink('92,74,44', 0.9, 1.2); } if (roof > 0.9) seg(138, F - 133, 262, F - 133, THATCH, 1, 4);
      const meet = ramp(s, 5, 7), a = [lerp(108, 184, meet), lerp(y + 15, F + 24, meet)], b = [lerp(292, 216, meet), lerp(y + 15, F + 24, meet)]; if (meet > 0.1) { dim(meet, () => mat(200, F + 34, 40)); glow(200, F + 26, 90, 34, GOLD, 0.8 * meet); } [a, b].forEach(([x, Y], n) => one(x, Y + (n ? 5 : -9) * meet - meet * Math.abs(Math.sin(now * 2.4 + n)) * 3, n ? 7 : 8, 0.55 + 0.45 * meet));
    },
    /** 天黑了，在外头的一个个回来，全家围着一张矮几吃饭 */
    house({ s, now }) {
      const F = 214, k = ramp(s, 1, 5.6); land(F); village(F, now, 215, 0.25 + 0.5 * k); home(200, F, 140, 116); glow(200, F - 40, 190 * k, 110 * k, ORA, 0.6); for (let n = 0; n < 6; n++) { const t = mod(now * 0.12 + n / 6, 1); ell(292 + Math.sin(t * 6 + n) * 5, F - 156 - t * 44, 3 + t * 7, 2 + t * 4); fill(`rgba(${PALE},${0.28 * Math.sin(Math.PI * t) * k})`); }
      path([[264, F], [268, F - 14], [276, F - 20], [308, F - 20], [317, F - 13], [320, F]]); g.closePath(); fill('#4a3a30'); ink(ORA, 0.95, 1.3); g.beginPath(); g.rect(284, F - 11, 16, 11); fill(`rgba(255,196,110,${0.25 + 0.75 * k})`); pot(292, F - 19, 26); mat(190, F + 12, 78); desk(190, F - 2, 42, 13); for (let n = 0; n < 4; n++) dou(162 + n * 18.5, F - 2, 17, 0.9 * ramp(k, 0.2 + n * 0.15, 0.4 + n * 0.15));
      const P = [[190, F - 28, 9, -60, F + 40], [250, F - 14, 8, 280, F - 34], [130, F - 8, 4.6, 20, F + 62], [146, F + 18, 4.4, 330, F + 66], [234, F + 18, 4.6, 392, F + 34]]; P.forEach(([x, y, r, X, Y], n) => { const t = ramp(s, 0.2 + n * 0.4, 3 + n * 0.5), a = lerp(X, x, t), b = lerp(Y, y, t) - (n > 1 ? Math.abs(Math.sin(now * 3 + n)) * 4 : 0); if (!n) sage(a, b, r, now); else if (n === 1) wife(a, b, r); else one(a, b, r, 0.2 + 0.8 * k); });
    },
    /** 上座是父母：儿孙都在眼前，两点橙光越来越暖；门前那条金路，从这里一直通到远山 */
    parents({ s, now }) {
      const F = 196, k = ramp(s, 0.6, 5), go = ramp(s, 3.4, 7.6); sky(1); hills(F, L, R, 1); ground(F); village(F, now, 230, 0.7); home(200, F, 122, 104); glow(200, F - 34, 60 + 190 * k, 40 + 100 * k, ORA, 0.65); mat(200, F - 8, 46); for (const x of [104, 296]) pot(x, F - 2, 26); for (const [x, q] of [[178, 0], [222, 1]]) { elder(x, F - 26 + q * 5, lerp(6, 10, k), now); glow(x, F - 24, 40, 22, ORA, 0.6 * k); }
      const P = Array.from({ length: 41 }, (_, n) => { const t = n / 40; return [306 + Math.sin(t * 6.4) * 36 * (1 - t) + 62 * t, lerp(F + 92, F - 3, t ** 0.62), lerp(17, 1, t ** 0.62)]; }), N = Math.max(2, Math.round(go * 40) + 1); if (go > 0.01) { way(P.slice(0, N), 1, 0.9); const [x, y] = P[N - 1]; glow(x, y, 34, 20, GOLD, 0.8); }
      const C = [[150, F + 24, 8, 0], [180, F + 30, 7.4, 1], [218, F + 30, 7, 2], [250, F + 24, 7, 3], [140, F + 44, 4.4, 4], [262, F + 44, 4.4, 5], [120, F + 32, 4.4, 6]]; C.forEach(([x, y, r, n]) => { const q = ramp(s, n * 0.2, 1.8 + n * 0.25), Y = lerp(y + 50, y, q); if (!n) sage(x, Y, r, now); else if (n === 1) wife(x, Y, r); else one(x, Y, r, 0.4 + 0.6 * k); });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
