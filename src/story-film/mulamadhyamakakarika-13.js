// 《中论颂》第 13 品的画面：会变的东西、奶和酪、空性。零件与光色照第 1 品（mula）。
// 这一品的说法：缠人的藤 = 种种见解；藤中间的口子和外面的路 = 空性这条出路；新长出来的金色的藤 = 把空性也当成见解。
import { GOLD, JADE, L, LAMP, OCHRE, R, RND, cl, lerp, makeFilm, mula, starts } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '都带有欺骗性', set: 'pot', dur: 7.5, p: {} },
  { at: '那它到底骗走了什么', set: 'lost', dur: 7.5, p: {} },
  { at: '因为看得到它们在变成', set: 'tree', dur: 8, p: {} },
  { at: '龙树反问', set: 'who', dur: 7.5, p: {} },
  { at: '年轻人不会变老', set: 'old', dur: 7.5, p: {} },
  { at: '那么奶本身就该是酪了', set: 'milk', dur: 7, p: {} },
  { at: '变成酪的是奶以外', set: 'else', dur: 7.5, p: {} },
  { at: '那才会有某样东西是空的', set: 'empty', dur: 8, p: {} },
  { at: '用来离开一切见解的出路', set: 'out', dur: 8, p: {} },
  { at: '这种人就没救了', set: 'caught', dur: 8, p: {} },
];

const sets = (K) => {
  const { g, at, ell, light, moon, path, seg, sky } = K;
  const M = mula(K), { T, faint, lean, motes, plain, rice, road, feet, who, ask, ans, pour, vine, boulder, bowl, clod, pot } = M;
  const { veil, hills, flood, glow, enthroned, tree, hut } = T;
  const sides = [[-250, 0.9], [-130, 0.7], [520, 0.8], [650, 0.95]], trees = (y, xs = sides) => { for (const [x, k] of xs) tree(x, y, k); };
  /** 敞口的大陶盆，底在 (x, y)。kind：奶、酪、水、油、空 */
  const basin = (x, y, k, kind) => at(x, y, 0, () => {
    g.scale(k, k); g.beginPath(); g.moveTo(-46, -34); g.bezierCurveTo(-42, -8, -26, 0, 0, 0); g.bezierCurveTo(26, 0, 42, -8, 46, -34); g.closePath(); M.fill('#8a5434'); K.ink(GOLD, 1, 1.3); g.beginPath(); g.moveTo(-41, -18); g.quadraticCurveTo(0, -2, 41, -18); K.ink(GOLD, 0.6, 0.9);
    ell(0, -34, 46, 13); M.fill('#4a2e22'); K.ink(GOLD, 1, 1.3); if (kind === '空') return;
    ell(0, -32, 40, 10); M.fill({ 奶: '#f2ecdc', 酪: '#d8ceb0', 水: '#2a5c94', 油: '#c8923a' }[kind]); K.ink(kind === '水' ? LAMP : '255,250,236', 0.9, 1);
    if (kind === '酪') { g.beginPath(); g.moveTo(-38, -32); g.bezierCurveTo(-40, -46, -26, -52, -16, -48); g.bezierCurveTo(-8, -58, 10, -58, 16, -50); g.bezierCurveTo(30, -53, 41, -43, 38, -32); g.bezierCurveTo(24, -23, -22, -23, -38, -32); g.closePath(); M.fill('#f6f0de'); K.ink('200,186,150', 1, 1.2); for (const [a, b, u, v, c, d] of [[-16, -48, -10, -42, -14, -36], [16, -50, 10, -43, 15, -36], [-32, -38, -26, -34, -18, -35], [2, -34, 12, -30, 24, -34]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(u, v, c, d); K.ink('176,160,122', 0.9, 1.2); } }
    else for (let n = 0; n < 2; n++) { const q = Math.sin(T.now * 0.8 + n) * 3; seg(-22 + n * 20 + q, -34 + n * 4, 4 + n * 18 + q, -34 + n * 4, kind === '奶' ? '190,180,156' : '255,255,255', 0.6, 1); }
  });
  /** 乱藤：从左右地上长出来，绕着 (cx, cy)。open 中间让开多少 */
  const tangle = (cx, cy, grow, open, c = JADE) => { for (let n = 0; n < 15; n++) { const d = n % 2 ? 1 : -1, r0 = 58 + RND[n + 7] * 52, x0 = cx + d * (18 + RND[n] * 100 + open * 84), a0 = Math.PI / 2 + d * (0.2 - RND[n + 60] * 0.9), turn = -d * (3.2 + RND[n + 20] * 3.4) * (1 - 0.45 * open), sq = 0.6 + RND[n + 90] * 0.45, ox = (RND[n + 110] - 0.5) * 46, oy = (RND[n + 130] - 0.5) * 40; vine((q) => { const a = a0 + q * turn, r = r0 * lerp(1, 0.36, q) * (1 - 0.35 * open), e = Math.min(1, q * 3.2), X = cx + ox * (1 - open) + d * open * 92 + Math.cos(a) * r, Y = cy + oy + Math.sin(a) * r * sq + Math.sin(q * 19 + n) * 4; return [lerp(x0, X, e), lerp(286, Y, e)]; }, cl(grow * 1.4 - n * 0.026), { leaf: 13, w: 2.3, c }); } };
  /** 叶子落光的老树：弯弯曲曲的枝，一边高一边低 */
  const bare = (x, y, h) => { const br = (X, Y, a, len, w, d) => { const b = a + (RND[(d * 31 + Math.floor(len)) % 300] - 0.5) * 0.7, x1 = X + Math.cos(b) * len, y1 = Y + Math.sin(b) * len; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(a) * len * 0.55 + (d % 2 ? 4 : -4), Y + Math.sin(a) * len * 0.55, x1, y1); K.ink('110,92,78', 1, w); if (d < 4) { br(x1, y1, a - 0.5 - RND[d + 11] * 0.3, len * 0.66, w * 0.62, d + 1); br(x1, y1, a + 0.34 + RND[d + 17] * 0.5, len * 0.74, w * 0.62, d + 1); } }; br(x, y, -Math.PI / 2 - 0.12, h * 0.38, 7, 0); };
  const staff = (x, y) => { seg(x, y + 20, x + 4, y - 30, OCHRE, 1, 2.6); };
  const scenes = {
    // 佛光照着一只结实的罐子：它是土、水、火凑起来的
    pot: (t) => {
      plain(186, '#28282e'); trees(196); const k = t(0.2, 0.75); enthroned(62, 176, 92, 1); 
      veil(1 - k, () => pot(236, 236, 104)); faint(k, () => pot(236, 236, 104), 1); if (k > 0) { veil(k, () => { at(152, 252, 0, () => clod(1.0)); bowl(238, 278, 0.9); M.logs(338, 252, 0.7); M.fire(338, 248, 0.6); }); lean(166, 240, 206, 206, k, 8, 12); lean(238, 262, 236, 214, k, 7, 0); lean(322, 238, 268, 200, k, 8, 12); }
    },
    // 问的人一只只数过去，一只也没少；佛光照过来，罐子都是透亮的
    lost: (t) => {
      plain(180, '#28282e'); trees(190); const u = t(0.02, 0.6), k = t(0.62, 0.95), X = [92, 200, 308]; 
      X.forEach((x, n) => { const h = [70, 82, 66][n]; faint(k * 0.55, () => pot(x, 236, h), 1); glow(x, 236 - h * 0.45, h * 0.7, GOLD, 0.45 * k); }); feet(14, lerp(20, 362, u), 262, 0.7); light(lerp(24, 370, u), 252, 5.8, '116,212,214', 1);
    },
    // 同一棵树：花开满了，花落了结出果子
    tree: (t) => {
      plain(196, '#243028'); trees(204); hut(20, 214, 1.1); const f = t(0.05, 0.35) * (1 - t(0.5, 0.7)), r = t(0.62, 0.95); tree(212, 236, 1.55, { bloom: 0.75 * f, fruit: 0.42 * r }); 
      for (let n = 0; n < 26; n++) { const v = (T.now * 0.14 + RND[n]) % 1, a = t(0.45, 0.6) * (1 - t(0.8, 0.98)); T.blossom(150 + RND[n + 30] * 130 + Math.sin(v * 7 + n) * 8, 120 + v * 124, 3.4, v * 6 + n, '240,160,184', a * Math.sin(Math.PI * v)); } ask(330, 246);
    },
    // 左边只剩虚线的苗，浇了水也没有谁在长；右边一块固定不变的石头，浇了水也不变
    who: (t) => {
      sky(1); hills(150); M.soil(190); const a = t(0.05, 0.25), b = t(0.5, 0.65), w = (n) => t(0.12 + n * 0.45, 0.24 + n * 0.45); faint(1, () => rice(92, 192, 1, 3.4), 1); boulder(290, 200, 1.6);
      veil(a, () => { pour(156, 128, 46, lerp(0.2, 1.65, w(0)), 188, w(0) * (1 - t(0.42, 0.5))); who(178, 112, 1); }); veil(b, () => { pour(362, 110, 46, lerp(0.2, 1.65, w(1)), 156, w(1)); who(384, 94, 1); }); motes(92, 180, 24, 70, t(0.4, 0.7), 20);
      for (const x of [-260, -140, 540, 660]) { rice(x, 192, 0.8, 8); }
    },
    // 年轻的在开花的树下，老的拄着杖在落叶的树下：谁也没有变成谁
    old: (t) => {
      sky(1); hills(166); flood('#24302e', 172); road(236, 22); trees(184, [[-260, 0.9], [560, 0.9]]); tree(62, 204, 0.95, { bloom: 0.6 }); const u = t(0.05, 0.7);
      bare(328, 208, 96);
      for (let n = 0; n < 8; n++) { const v = (T.now * 0.12 + n / 8) % 1; ell(300 + n * 9 + Math.sin(v * 6 + n) * 9, 130 + v * 86, 3.6, 1.6, v * 5); K.fill(`rgba(200,140,72,${Math.sin(Math.PI * v)})`); }
      const x = lerp(40, 158, u); feet(-40, x - 12, 238, 0.8, 19); light(x, 226, 6.4, LAMP, 1); glow(x, 226, 44, LAMP, 0.25); const X = lerp(268, 292, u); feet(236, X - 12, 240, 0.8, 9); light(X, 228, 5, '170,176,196', 0.85); staff(X + 13, 226);
    },
    // 左边倒进盆里的是奶，右边是酪：奶是奶，酪是酪
    milk: (t) => {
      sky(1); hills(166); flood('#2e2822', 172); seg(L, 172, R, 172, OCHRE, 0.6, 1); T.grass(182, 290, 80); trees(182); const k = t(0.04, 0.2), u = t(0.4, 0.8); basin(110, 250, 1.35, k > 0.9 ? '奶' : '空');
      at(178, 132, -lerp(0.3, 1.75, k), () => pot(0, 0, 54)); if (k > 0.85) for (let n = -2; n <= 2; n++) seg(122 + n * 1.5, 138, 116 + n * 2, 204, '246,240,224', 1, 2.4);
      veil(u, () => basin(292, 250, 1.35, '酪'));
    },
    // 水、油、石头摆在三只盆里：一样也没有变成酪
    else: (t) => {
      sky(1); hills(166); flood('#2e2822', 172); seg(L, 172, R, 172, OCHRE, 0.6, 1); T.grass(182, 290, 80); trees(182); moon(lerp(90, 330, t(0, 1)), 62 - 20 * Math.sin(Math.PI * t(0, 1)), 1);
      const q = (n) => t(0.02 + n * 0.18, 0.18 + n * 0.18), v = (n) => t(0.3 + n * 0.16, 0.5 + n * 0.16); [[70, '水'], [200, '油'], [330, '空']].forEach(([x, kind], n) => { veil(q(n), () => { basin(x, 254, 1.12, kind); if (n === 2) boulder(x, 226, 0.92); veil(v(n) * (1 - 0.45 * t(0.8, 1)), () => faint(1, () => at(x, 218, 0, () => { if (n === 2) g.scale(1.22, 1.75); path([[-34, 0], [-30, -14], [-20, -20], [-8, -17], [2, -24], [15, -18], [26, -19], [34, -8], [36, 0]]); M.fill('#f6f0de'); K.ink('255,250,236', 1, 1.5); }), 1)); }); });
    },
    // 一实一虚两只罐子靠着：实的那只也找不到实处，两只就都回到普通的罐子，照样装水
    empty: (t) => {
      plain(184, '#28282e'); trees(194); const a = t(0.08, 0.34), b = t(0.55, 0.9), q = a * (1 - b); lean(158, 180, 246, 180, 1 - a, 12, 22); 
      faint(q, () => pot(116, 244, 96), 1); faint(1 - b, () => pot(288, 244, 96), 1); motes(200, 200, 60, 50, q, 24); lean(160, 200, 244, 200, b, 12, -10); glow(200, 210, 150, GOLD, 0.16 * b);
      veil(b, () => { for (const x of [116, 288]) { ell(x, 149, 19, 4.6); K.fill('#2a5c94'); K.ink(LAMP, 1, 1.1); } });
    },
    // 乱藤缠着的人，从让开的口子走出去：外面是月光下的田野和一条路
    out: (t) => {
      sky(1); moon(320, 60, 1); hills(170); flood('#26362e', 176); T.grass(186, 290, 110); path([[150, 320], [186, 236], [214, 206], [262, 190], [300, 177], [306, 177], [278, 192], [240, 210], [226, 238], [252, 320]]); g.closePath(); K.fill('#6a5642'); K.ink(OCHRE, 0.7, 1); trees(182, [[-300, 0.9], [420, 0.7], [600, 1]]);
      const o = t(0.1, 0.5), u = t(0.42, 0.95); tangle(196, 210, 1, o); glow(204, 214, 80, GOLD, 0.25 * o); light(lerp(196, 262, u), lerp(222, 186, u), lerp(6.4, 4.6, u), LAMP, 1);
    },
    // 已经走到外面了，身边又长出一圈金色的藤；路还在那里
    caught: (t) => {
      sky(1); moon(60, 60, 1); hills(170); flood('#26362e', 176); T.grass(186, 290, 110); road(262, 18); trees(184, [[-260, 0.9], [-120, 0.7], [560, 0.9], [690, 1]]); g.save(); g.translate(-230, 0); tangle(196, 210, 1, 1); g.restore(); const u = t(0, 0.2), k = t(0.2, 0.95);
      const x = lerp(120, 216, u); feet(60, x - 14, 262, 0.8); glow(216, 214, 70, GOLD, 0.2 * k); g.save(); g.translate(20, 0); tangle(196, 210, k, 0, '231,191,106'); g.restore(); who(x, lerp(250, 216, u), 1, 6.4); ans(364, 246);
    },
  };
  return M.stage(scenes);
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
