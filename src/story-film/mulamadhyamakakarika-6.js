// 《中论颂》第 6 品的画面。贪恋 = 染缸里的紫胶红（古印度用虫胶染的玫红，不用暗红，免得像血）（原文「贪恋」和「染色」同一个词根），贪恋的人 = 白布和它旁边的蓝白光，染上了就变红。
// 「在一起」「分开」= 布和染缸靠近、离开。虚线的意思照第 1 品。
import { BODHI, GOLD, L, OCHRE, PALE, R, RND, cl, lerp, mula, starts, makeFilm } from './mulamadhyamakakarika-1.js';

export const BEATS = [
  { at: '贪恋，在原文里', set: 'before', dur: 8, p: {} },
  { at: '贪恋又从哪里来', set: 'spill', dur: 7.5, p: {} },
  { at: '两样同时生起', set: 'same', dur: 7, p: {} },
  { at: '如果两者是同一个', set: 'self', dur: 7, p: {} },
  { at: '如果两者各自分开', set: 'river', dur: 7, p: {} },
  { at: '那么没有伴，也能在一起。', set: 'alone', dur: 7.5, p: {} },
  { at: '难道它们是先各自成立', set: 'carry', dur: 8, p: {} },
  { at: '又回头去找', set: 'pace', dur: 8, p: {} },
  { at: '到底有哪一种', set: 'search', dur: 8, p: {} },
  { at: '也不是不在一起成立的', set: 'dyed', dur: 7.5, p: {} },
  { at: '一切事物都和贪恋一样', set: 'shore', dur: 8, p: {} },
];

const ROSE = '240,104,150';
const sets = (K) => {
  const { g, at, ell, ink, path, seg, sky, water } = K;
  const M = mula(K), { T, faint, lean, motes, near, plain, cloth, feet, who, ask, ans, mat, bank } = M;
  const { veil, hills, glow, tree } = T;
  const WHITE = { c: '#d6d2c4', line: '255,252,240' }, REDC = { c: '#b03f6c', line: '250,168,196' };
  /** 两根木桩一根绳，晾布用 */
  const rack = (x, y, w, h) => { for (const d of [-1, 1]) { path([[x + d * (w / 2 + 10), y + h + 34], [x + d * (w / 2 + 7), y - 10]]); ink('112,84,60', 1, 5); ink('160,124,88', 0.6, 1); } g.beginPath(); g.moveTo(x - w / 2 - 8, y - 5); g.quadraticCurveTo(x, y + 8, x + w / 2 + 8, y - 5); ink(BODHI, 0.9, 1.4); };
  /** 挂着的布，从下往上染红到 k */
  const linen = (x, y, w, h, k = 0, bare = false) => { if (!bare) rack(x, y, w, h); cloth(x, y, w, h, 0, WHITE); if (k > 0.01) { g.save(); g.beginPath(); g.moveTo(x - w, y + h + 40); for (let n = 0; n <= 16; n++) g.lineTo(x - w + (n / 16) * w * 2, y + h + 8 - (h + 18) * k + Math.sin(n * 1.7) * 4 * (1 - k)); g.lineTo(x + w, y + h + 40); g.closePath(); g.clip(); cloth(x, y, w, h, 0, REDC); g.restore(); } };
  /** 染缸：大口陶盆，里面是红的染料。full 多满 */
  const vat = (x, y, k = 1, full = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(-46, -34); g.bezierCurveTo(-52, -10, -34, 2, -22, 2); g.lineTo(22, 2); g.bezierCurveTo(34, 2, 52, -10, 46, -34); g.closePath(); M.fill('#6e4a36'); ink(GOLD, 1, 1.4); for (const v of [-20, -14]) { g.beginPath(); g.moveTo(-47, v); g.quadraticCurveTo(0, v + 13, 47, v); ink(OCHRE, 0.55, 0.9); } ell(0, -34, 46, 12); M.fill('#2a1a18'); ink(GOLD, 1, 1.4); if (full > 0.02) { ell(0, -33, 41 * full, 9.5 * full); M.fill('#b23a6a'); ink(ROSE, 1, 1.1); const q = (T.now * 0.35) % 1; if (!M.dot) { ell(0, -33, 34 * q * full, 7.6 * q * full); ink('255,190,214', 0.7 * (1 - q), 1); } } });
  /** 一个人，染上了 k */
  const one = (x, y, k = 0, a = 1) => { who(x, y, a * (1 - k), 5.8); who(x, y, a * k, 5.8, ROSE); };
  const floor = (y = 190) => plain(y, '#24282c');
  return M.stage({
    // 先有白布和人，后来才有红色爬上来
    before: (t) => { floor(); linen(150, 84, 124, 108, t(0.45, 0.95)); vat(300, 242, lerp(0.001, 1, t(0.3, 0.5))); one(150, 236, t(0.6, 0.95)); mat(150, 248, 17); lean(270, 212, 200, 180, t(0.42, 0.55) * (1 - t(0.9, 1) * 0.5), 12, 10); },
    // 没有布，红色从缸里漫出来，没有东西可染
    spill: (t) => { floor(); const k = t(0.15, 0.85); veil(0.9, () => faint(1, () => { rack(128, 84, 120, 104); cloth(128, 84, 120, 104, 0, WHITE); })); for (let n = 0; n < 26; n++) { const v = cl(k * 1.5 - n * 0.02), x = 292 - n * 9.4 * v, w = (30 + RND[n] * 16) * Math.sin(Math.PI * cl(0.12 + (26 - n) / 32)); ell(x, 246 + Math.sin(n * 0.8) * 5, w * v, (5 + RND[n + 30] * 4) * v); K.fill('#8f3158'); } for (let n = 0; n < 7; n++) { const v = cl(k * 1.5 - n * 0.07); ell(276 - n * 32, 246 + Math.sin(n * 2.8) * 4, 15 * v, 2 * v); ink('255,200,222', 0.6, 1); } vat(296, 236, 1.1); motes(128, 176, 50, 80, t(0.6, 1), 30); },
    // 布和染缸一左一右同时冒出来，谁也没挨着谁
    same: (t) => { floor(); const k = t(0.02, 0.7); const up = (x, f) => { g.save(); g.beginPath(); g.rect(x - 90, lerp(262, 40, k), 180, 260); g.clip(); f(); g.restore(); }; up(92, () => linen(92, 88, 104, 106, 0)); up(312, () => vat(312, 242, 1.15)); seg(200, 206, 200, 262, PALE, 0.25 * t(0.7, 1), 1); },
    // 布想和自己在一起：虚的那一幅合回来，还是只有一幅
    self: (t) => { floor(); const k = Math.sin(Math.PI * t(0.1, 0.85)); faint(1, () => { rack(200 + k * 118, 74, 112, 116); cloth(200 + k * 118, 74, 112, 116, 0, REDC); }, 0.95 * cl(k * 4)); linen(200, 74, 112, 116, 1); one(200, 244, 1); mat(200, 256, 17); glow(200, 130, 120, GOLD, 0.2 * t(0.85, 1)); },
    // 布在河这边，染缸在河那边
    river: (t) => { sky(1); hills(140); water(0, 8, 0.04, 150); const k = t(0.1, 0.8), d = lerp(-44, 40, k); bank([[L, 214], [40, 206], [136 - d, 212], [156 - d, 300]], '#24302e'); bank([[250 + d, 300], [268 + d, 214], [350, 206], [R, 214]], '#24302e'); linen(66 - d * 0.5, 104, 88, 92, 0); vat(330 + d * 0.4, 242, 0.95); one(112 - d, 236, 0); lean(130 - d, 220, 290 + d, 216, 1 - t(0.2, 0.6), 14, 26); },
    // 左边一幅布、右边一缸红，身边的伴都是虚的
    alone: (t) => { floor(180); const a = t(0.08, 0.4), b = t(0.5, 0.85); linen(64, 92, 78, 88, 1); vat(330, 236, 0.86); veil(a, () => faint(1, () => vat(146, 236, 0.75))); veil(b, () => faint(1, () => { rack(246, 100, 68, 80); cloth(246, 100, 68, 80, 0, WHITE); })); one(64, 236, 1); motes(146, 214, 34, 40, t(0.42, 0.6), 18); motes(246, 180, 30, 60, t(0.86, 1), 18); },
    // 各自早就好好的两样，被搬到一处：布没有变红，缸也没有变
    carry: (t) => { floor(182); const k = t(0.25, 0.75), x = lerp(60, 158, k), v = lerp(344, 258, k), h = Math.abs(Math.sin(k * 12)) * 4 * (k < 1 ? 1 : 0); linen(x, 92 - h, 92, 96, 0); vat(v, 240 - h * 0.7, 1); who(x - 14, 236 - h, 1, 5); who(v + 64, 222 - h, 1, 5); feet(60, x, 260, 1, 20, '226,196,140', 1.2); feet(370, v + 60, 260, 1, 20, '226,196,140', 1.2); },
    // 在「挨着的两样」和「分开的两样」中间走过来，走过去
    pace: (t, s) => { floor(178); vat(54, 214, 0.62); linen(98, 122, 44, 58, 1); vat(286, 214, 0.62); linen(364, 122, 44, 58, 0); const p = t(0.02, 0.98) * 3, i = Math.min(2, Math.floor(p)), f = p - i, X = i % 2 ? lerp(300, 100, f) : lerp(100, 300, f); for (let n = 0; n <= i; n++) { const a = n % 2 ? 300 : 100, b = n === i ? X : n % 2 ? 100 : 300; feet(a, b, 238 + n * 15, 1, 25, '226,196,140', 1.05); } who(X, 224 + i * 15 - Math.abs(Math.sin(s * 5)) * 3, 1, 6); },
    // 青光的人把布越放越远，每一处都虚了
    search: (t) => { floor(172); vat(56, 232, 0.8); const P = [[140, 116, 64], [234, 108, 54], [326, 102, 46]]; P.forEach(([x, y, w], n) => { const u = t(0.05 + n * 0.28, 0.17 + n * 0.28), v = t(0.2 + n * 0.28, 0.32 + n * 0.28); veil(u, () => faint(v, () => { rack(x, y, w, w * 1.05); cloth(x, y, w, w * 1.05, 0, REDC); })); lean(88, 206, x, y + w, u * (1 - v), 10, 14); }); const a = t(0.28, 0.4), b = t(0.56, 0.68); who(140 + 94 * a + 92 * b, 236, 1, 5.8, '116,212,214'); mat(140 + 94 * a + 92 * b, 248, 15); },
    // 布、红色、人连着的时候都在；哪一样也不是单独先站好的
    dyed: (t) => { floor(); const k = t(0.1, 0.55), e = t(0.5, 0.9); linen(140, 78, 120, 114, k * 0.86); vat(300, 242, 1.1); one(214, 232, k * 0.9); mat(214, 244, 17); lean(262, 214, 190, 170, e, 13, 18); lean(208, 226, 160, 190, e, 8, 8); lean(222, 228, 270, 210, e, 8, 8); glow(220, 190, 170, GOLD, 0.18 * e); },
    // 河边晾着许多布，各种颜色；问的人和答的人坐在树下
    shore: (t) => { sky(1); hills(126); water(0, 4, 0.02, 134); bank([[L, 196], [60, 186], [220, 180], [340, 186], [R, 190]], '#24302e'); const C = [['#b03f6c', '250,168,196'], ['#c89a3c', '255,224,150'], ['#3f5f98', '170,200,250'], ['#d6d2c4', '255,252,240'], ['#4d7a5c', '180,226,190']], e = t(0.6, 0.95), X = [-330, -230, -130, 34, 110, 186, 262, 480, 570, 670]; X.forEach((x, n) => { const u = t(0.02 + (n % 5) * 0.1, 0.2 + (n % 5) * 0.1), y = 122 + (n % 3) * 9, c = C[n % 5]; veil(u, () => { rack(x, y, 48, 62); cloth(x, y, 48, 62, 0, { c: c[0], line: c[1] }); }); }); for (const [a, b] of [[34, 110], [110, 186], [186, 262]]) lean(a, 200, b, 200, e, 8, 8); vat(90, 260, 0.6); vat(170, 266, 0.55, 1); tree(346, 224, 1.05); ask(296, 246); ans(350, 250); glow(200, 200, 200, GOLD, 0.12 * e); },
  });
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
