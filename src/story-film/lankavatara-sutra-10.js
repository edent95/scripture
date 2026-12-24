// 《楞伽经》第 10 页（第九品「陀罗尼」）的画面。说法和零件照第 5 页（lankavatara-sutra-5.js 开头）。
// 念出来的咒 = 贴着地面（水面）一圈圈荡开的金色声纹；想害人的鬼神 = 暗紫光加散开的烟，声纹到了就退开。
import { BODHI, GOLD, JADE, L, LAMP, OCHRE, PALE, PINK, R, RND, TAU, WHITE, cl, lanka, lerp, makeFilm, ramp, starts } from './lankavatara-sutra-5.js';
import { hutOf } from './lankavatara-sutra-8.js';

const B = (at, set, dur = 7) => ({ at, set, dur, p: {} });
export const BEATS = [
  B('过去、未来、现在的诸佛', 'three', 7),
  B('护持那些宣讲佛法的人', 'teach', 7.5),
  B('他们全都找不到侵害他的机会', 'away', 8),
  B('念上一百零八遍', 'count', 8),
  B('在梵文里是莲花的意思', 'lotus', 7),
  B('就等于读诵了整部', 'whole', 8),
  B('是为了制止罗刹', 'shore', 8),
];

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, path, seg, sky } = K;
  const S = lanka(K), { T, M, deep, shade } = S, { veil, flood, glow, tree, ground, hills, sh } = T;
  const hut = hutOf(K, S);
  /** 声纹：贴着地面一圈圈荡开 */
  const chant = (x, y, w, a, c = GOLD, m = 5) => { if (a <= 0.02) return; for (let n = 0; n < m; n++) { const v = (T.now * 0.22 + n / m) % 1; g.beginPath(); g.ellipse(x, y, 14 + w * v, (14 + w * v) * 0.2, 0, 0, TAU); ink(c, a * 0.85 * (1 - v) * Math.min(1, v * 8), 1.8); } };
  /** 一片写了字的长条棕榈叶（字只是短短的刻痕） */
  const leaf = (x, y, w, a = 1, r = 0) => veil(a, () => at(x, y, r, () => { path([[-w, -9], [-w + 5, -11], [w - 5, -11], [w, -9], [w, 9], [w - 5, 11], [-w + 5, 11], [-w, 9]]); g.closePath(); fill('#c8a868'); ink('255,240,205', 1, 1.2); for (const e of [-1, 1]) { ell(e * w * 0.36, 0, 2, 2); fill('#3a2a1c'); } for (let r0 = 0; r0 < 3; r0++) for (let n = 0; n < w / 4; n++) { const X = -w + 9 + n * 7.6; if (X > w - 8 || Math.abs(Math.abs(X) - w * 0.36) < 6) continue; seg(X, -6 + r0 * 6, X + 2.5 + RND[n + r0 * 40] * 2.4, -6 + r0 * 6 + (RND[n + 9] - 0.5) * 2, '80,54,30', 1, 1.4); } }));

  return M.stage({
    // 三朵莲花上三点佛光，过去、现在、未来，声纹一样
    three: (t) => { sky(1); hills(120); deep(160, { amp: 0.8, rows: 10 }); [[70, 198, 66, 0], [330, 198, 66, 0.3], [200, 246, 104, 0.6]].forEach(([x, y, w, d]) => { const a = t(0.02 + d, 0.2 + d); chant(x, y + 2, w * 1.3, a); T.enthroned(x, y, w, a); }); },
    // 树下一个讲经的人，听的人围坐；金色的声纹铺开
    teach: (t) => { sky(1); hills(150); ground(160, '#1f3036', 0.05); const a = t(0.2, 0.7); tree(200, 214, 1.35); glow(200, 232, 190, GOLD, 0.45 * a); chant(200, 236, 190, a); T.monk(200, 224, 7.4); for (let n = 0; n < 12; n++) { const q = Math.PI * (0.06 + (n / 11) * 0.88); light(200 + Math.cos(q) * 142, 236 + Math.sin(q) * 34, 4.2, GOLD, t(0.02 + n * 0.02, 0.14 + n * 0.02)); } },
    // 四面八方的紫烟围上来，碰到声纹，一团团退回去散掉
    away: (t) => { sky(1); hills(140); ground(150, '#1d2632', 0.05); const i = t(0, 0.35), o = t(0.45, 0.95), a = t(0.35, 0.55); chant(200, 232, 210, a); glow(200, 230, 170, GOLD, 0.55 * a); for (let n = 0; n < 9; n++) { const q = (n / 9) * TAU + 0.3, d = lerp(lerp(1.25, 0.62, i), 1.5, o); shade(200 + Math.cos(q) * 190 * d, 218 + Math.sin(q) * 58 * d, 0.7 + (n % 3) * 0.12, 1 - 0.75 * o, o); } T.monk(200, 226, 7.4); },
    // 屋里一团紫烟压着一点光；屋外一百零八粒小光一粒粒亮起，紫烟冲出屋顶逃走
    count: (t) => { sky(1); hills(150); ground(160, '#241f30', 0.05); const k = t(0.03, 0.75), o = t(0.7, 0.98); hut(200, 214, 2.2, 0.15 + 0.85 * o); light(200, 204, 6, GOLD, 0.4 + 0.6 * o); shade(lerp(200, 356, o), lerp(192, 60, o), 0.95, 1, o * 0.85); const n0 = Math.floor(k * 108); for (let n = 0; n < 108; n++) { const u = (n + 0.5) / 108, q = Math.PI * (1.02 + u * 1.96) + Math.PI, x = 200 + Math.cos(q) * 176, y = 232 + Math.sin(q) * 40; if (y < 222) { ell(x, y, 1.5, 1.5); fill(`rgba(${GOLD},${n < n0 ? 0.9 : 0.16})`); } else { ell(x, y, 2.3, 2.3); fill(`rgba(${GOLD},${n < n0 ? 1 : 0.18})`); if (n < n0 && n % 4 === 0) glow(x, y, 12, GOLD, 0.6); } } T.monk(104, 238, 6); chant(104, 246, 70, 1 - o); },
    // 水面上的声纹荡到哪里，哪里的莲花就开
    lotus: (t) => { sky(1); moon(312, 50, 1); hills(118); deep(134, { amp: 0.8, rows: 13 }); const k = t(0.03, 0.9); chant(200, 226, 230, 1); for (const [x, y, w] of [[200, 232, 96], [92, 206, 54], [310, 208, 56], [40, 256, 66], [364, 258, 68], [140, 272, 58], [268, 276, 58], [140, 172, 34], [262, 170, 34], [-90, 220, 60], [500, 220, 60], [-230, 250, 70], [640, 250, 70]]) { const d = Math.hypot(x - 200, (y - 232) * 2.4) / 200, a = cl(k * 2.2 - d); T.lotus(x, y, w, { line: PINK, open: 0.12 + 0.88 * a }); glow(x, y - w * 0.25, w * 0.6, BODHI, 0.45 * a); } light(200, 196, 6.4, BODHI, k); },
    // 一片贝叶，上面几行字；念着念着，整部经里的海、山、沙、灯、陶轮都从光里升起来
    whole: (t) => { sky(1); const a = t(0.02, 0.15), k = t(0.25, 0.95); glow(200, 180, 210, GOLD, 0.25 + 0.4 * k); T.dotted((u) => [lerp(150, 60, u), lerp(222, 176, u)], 8, GOLD, 0.8, 1.5, t(0.25, 0.4)); T.dotted((u) => [200, lerp(218, 136, u)], 8, GOLD, 0.8, 1.5, t(0.35, 0.5)); T.dotted((u) => [lerp(250, 340, u), lerp(222, 176, u)], 8, GOLD, 0.8, 1.5, t(0.5, 0.65)); veil(t(0.3, 0.5), () => { path([[4, 160], [30, 120], [44, 132], [60, 96], [82, 134], [92, 124], [112, 160]]); g.closePath(); fill('#3a4470'); ink(GOLD, 1, 1.2); g.beginPath(); g.moveTo(-6, 162); g.bezierCurveTo(20, 154, 90, 154, 124, 162); g.bezierCurveTo(100, 184, 18, 184, -6, 162); fill('#1f4a80'); ink(LAMP, 1, 1.2); for (let n = 0; n < 3; n++) seg(18 + n * 12, 165 + n * 4, 98 - n * 12, 165 + n * 4, LAMP, 0.6, 1); }); veil(t(0.45, 0.65), () => { M.lamp(200, 128, 2, 1); glow(200, 112, 60, GOLD, 0.5); }); veil(t(0.6, 0.85), () => at(340, 168, 0, () => M.pot(0, 0, 54))); for (let n = 0; n < 50; n++) { const v = (T.now * 0.12 + RND[n]) % 1; ell(200 + (RND[n + 50] - 0.5) * (120 + 260 * v), 236 - v * 190, 1.3, 1.3); fill(`rgba(${BODHI},${0.8 * k * (1 - v)})`); } leaf(200, 240, 96, a); T.monk(200, 276, 6); },
    // 楞伽岛的海岸：紫烟停在礁石上，海上的声纹漫过来，烟化成一点点安静的光
    shore: (t) => { sky(1); moon(200, 46, 1); const k = t(0.25, 0.95); sh('M40 150 C70 140 86 104 112 98 C132 96 140 66 166 62 C184 60 190 76 206 74 C230 62 240 90 262 96 C292 100 312 140 362 150 Z'); fill('#2c3258'); ink(k > 0.5 ? GOLD : PALE, 0.9, 1.3); deep(148, { amp: lerp(5, 0.8, k), rows: 12, gold: 0.25 * k }); chant(200, 226, 240, t(0.1, 0.4)); for (const [x, y, z] of [[64, 196, 0.9], [150, 176, 0.7], [250, 178, 0.7], [340, 198, 0.9], [110, 246, 1.05], [298, 248, 1.05], [-80, 210, 1], [480, 212, 1]]) { at(x, y + 14, 0, () => { g.scale(z, z); path([[-44, 2], [-36, -8], [-22, -10], [-12, -18], [4, -14], [14, -20], [26, -9], [40, -6], [48, 2]]); g.closePath(); fill('#3e4260'); ink(PALE, 0.85, 1.1); seg(-12, -18, -6, -4, PALE, 0.4, 1); seg(14, -20, 12, -6, PALE, 0.4, 1); seg(-46, 4, 50, 4, LAMP, 0.6, 1.2); }); shade(x, y - 24 * z, 0.62 * z, 1 - k, k); light(lerp(x, x - 40 * z, k), lerp(y - 24 * z, y + 12, k), 4.6 * z, GOLD, k); } T.lotus(200, 232, 66, { line: BODHI, a: t(0.05, 0.3) }); light(200, 206, 7, BODHI, t(0.05, 0.3)); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: starts(BEATS), sets }, opt);
