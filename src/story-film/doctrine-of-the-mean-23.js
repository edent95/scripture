// 《中庸》第 23 章的画面：从一件小事（一只陶罐）认真做到底；真诚显出来、亮起来、感动人、改变人，日子久了整个村子都换了样子。
// 从一件小事做起的人 = 蓝白光，心里的金一点点多起来，最后是金光；邻居 = 蓝白光。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, LEAF, ORA, THATCH, mod } from './doctrine-of-the-mean-2.js';
import { WOOD, gov } from './doctrine-of-the-mean-20.js';

export const BEATS = [
  { at: '从一个方面推到极致', set: 'pots', dur: 9, p: {} },
  { at: '真诚就会表现出来', set: 'shape', dur: 7, p: {} },
  { at: '显著就会光明', set: 'bright', dur: 7.5, p: {} },
  { at: '光明就会感动人', set: 'move', dur: 7.5, p: {} },
  { at: '感动人就会让人改变', set: 'change', dur: 8.5, p: {} },
  { at: '改变久了就会化育', set: 'years', dur: 8.5, p: {} },
  { at: '只有天下最真诚的人', set: 'valley', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
/** 夜里的村子：他家在中间，邻居在两边。[x, 大小, 多晚才亮] */
const NEAR = [[44, 1.25, 0.12], [118, 1.1, 0], [288, 1.1, 0.04], [360, 1.25, 0.16], [-40, 1.1, 0.3], [-140, 1.2, 0.42], [-250, 1.1, 0.54], [-360, 1.2, 0.66], [452, 1.1, 0.34], [556, 1.2, 0.46], [664, 1.1, 0.58], [776, 1.2, 0.7]];

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, seg, sky } = K;
  const { bez, dim, glow, ground, home, hut, land, mat, one, phase, pupil, sage, snowfall, tree, tuft, village } = gov(K);
  /** 陶罐，bad 是歪扭的程度：0 圆正，1 又歪又塌 */
  const crock = (x, y, h, bad, shine = 0) => at(x, y, 0, () => { const k = h / 30; g.scale(k, k); if (shine > 0) glow(0, -14, 40, 34, GOLD, 0.7 * shine); const a = bad * 6, b = bad * 5; g.beginPath(); g.moveTo(-7 + a, -28 + b); g.lineTo(-6 + a, -24 + b); g.bezierCurveTo(-19 + a * 0.4, -20 + b * 1.4, -15 - a, -4, -7 - b * 0.4, 0); g.lineTo(7 + b, 0); g.bezierCurveTo(15 + a * 1.4, -4, 19 - a, -20 - b, 6 + a, -24 - b * 0.3); g.lineTo(7 + a, -28 + b * 0.2); g.closePath(); fill(shine > 0.5 ? '#8a5a34' : '#4a3a30'); ink(shine > 0 ? GOLD : ORA, 0.95, 1.3); for (const q of [-17, -14]) seg(-13 + a * 0.6, q + b * 0.7, 13 + a * 0.2, q - b * 0.4, shine > 0 ? GOLD : ORA, 0.6, 0.8); if (bad > 0.4) { path([[2, -24], [-1, -16], [3, -10]]); ink('24,14,12', 0.9 * bad, 1.3); } });
  const wheel = (x, y) => { seg(x, y + 4, x, y + 22, WOOD, 0.95, 5); ell(x, y, 32, 8); fill(BROWN); ink(WOOD, 1, 1.4); ell(x, y, 20, 5); ink(WOOD, 0.5, 0.8); };
  const shelf = (x, y, w) => { seg(x - w, y, x + w, y, WOOD, 0.95, 3.4); for (const e of [-1, 1]) seg(x + e * (w - 6), y, x + e * (w - 6), y + 13, WOOD, 0.8, 1.8); };
  const night = (F, now, lit) => { land(F); NEAR.forEach(([x, q, d]) => hut(x, F + 2, q, lit(d))); for (const x of [-92, -196, -306, 506, 610, 720]) tree(x, F + 2, 1.1, now); };
  return {
    /** 只做一样东西：一只陶罐。做歪了，放到一边，重新来；一只比一只正，最后一只圆圆满满 */
    pots({ s, now }) {
      const F = 232, N = 5, t = Math.min(N - 0.001, s / 1.66), i = Math.floor(t), u = t - i, bad = [1, 0.7, 0.42, 0.18, 0]; land(F); village(F, now, 215, 0.4); home(200, F, 148, 132); glow(200, F - 40, 150, 90, ORA, 0.3); shelf(200, F - 86, 110); wheel(216, F - 22); for (let n = 0; n < i; n++) crock(112 + n * 44, F - 88, 28, bad[n]);
      const grow = ramp(u, 0, 0.55), away = i < N - 1 ? ramp(u, 0.68, 1) : 0, h = lerp(12, 44, grow); if (i < N - 1) crock(lerp(216, 112 + i * 44, away), lerp(F - 23, F - 88, away), lerp(h, 28, away), bad[i]); else crock(216, F - 23, lerp(12, 50, grow), 0, ramp(u, 0.55, 1)); if (away === 0 && grow < 1) for (let n = 0; n < 2; n++) { ell(216, F - 22, 24 + n * 7, 6 + n * 1.6, 0, now * 5 + n, now * 5 + n + 1.4); ink(LAMP, 0.7, 1.2); } mat(140, F - 2, 24); pupil(158, F - 24, 12, now, 0.5 + i * 1.1);
    },
    /** 罐子做成了，心里的真诚透到外面来：罐身自己亮起来，花纹一道道显出来 */
    shape({ s, now }) {
      const F = 246, k = ramp(s, 0.5, 5.8), X = 214; land(F); village(F, now, 215, 0.4); path([[92, F - 26], [336, F - 26], [366, F + 6], [62, F + 6]]); g.closePath(); fill('#3a3524'); ink(WOOD, 0.95, 1.4); glow(X, 158, 40 + 190 * k, 40 + 130 * k, GOLD, 0.65 * k); at(X, F - 10, 0, () => { g.scale(4.6, 4.6); g.beginPath(); g.moveTo(-7, -28); g.lineTo(-6, -24); g.bezierCurveTo(-19, -20, -15, -4, -7, 0); g.lineTo(7, 0); g.bezierCurveTo(15, -4, 19, -20, 6, -24); g.lineTo(7, -28); g.closePath(); fill(`rgb(${Math.round(lerp(74, 176, k))},${Math.round(lerp(58, 122, k))},${Math.round(lerp(48, 62, k))})`); ink(k > 0.4 ? GOLD : ORA, 1, 0.6); g.save(); g.clip(); glow(0, -13, 13, 14, '255,232,170', 0.9 * k); [-21, -17, -11, -6].forEach((y, n) => { const on = ramp(k, n * 0.16, n * 0.16 + 0.4); if (n % 2) seg(-16, y, -16 + 32 * on, y, '90,48,24', 0.95, 0.7); else { g.beginPath(); for (let q = 0; q <= 32 * on; q += 0.5) g.lineTo(-16 + q, y + Math.sin(q * 1.3) * 1.3); ink('90,48,24', 0.95, 0.6); } }); g.restore(); ell(0, -28, 7, 1.5); fill('#241812'); ink(GOLD, 0.9, 0.5); }); pupil(98, F - 40, 15, now, 4.6 + 1.6 * k);
    },
    /** 夜里，他家的光从门窗透出去，照到院子、照到路上，越来越亮 */
    bright({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 6.4); night(F, now, () => 0.08); glow(202, F - 10, 30 + 260 * k, 20 + 130 * k, GOLD, 0.7); hut(202, F + 4, 1.7, 0.1 + 0.9 * k); path([[190, F - 2], [212, F - 2], [212 + 30 * k, F + 54 * k], [190 - 30 * k, F + 54 * k]]); g.closePath(); { const q = g.createLinearGradient(0, F, 0, F + 54); q.addColorStop(0, `rgba(255,214,136,${0.45 * k})`); q.addColorStop(1, 'rgba(255,214,136,0)'); g.fillStyle = q; g.fill(); } pupil(238, F + 12, 8.5, now, 5.6 + k); crock(172, F + 14, 20, 0, k); for (const x of [84, 146, 260, 324]) tuft(x, F + 26, 1, now, 0.3 + 0.6 * k);
    },
    /** 邻居们看见了光，一个个打开门走出来，围到他的门口 */
    move({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 6.6); night(F, now, (d) => 0.08 + 0.75 * ramp(k, d * 0.7, d * 0.7 + 0.16)); glow(202, F, 280, 130, GOLD, 0.6); hut(202, F + 4, 1.7, 1); pupil(202, F + 22, 9, now, 6.6); crock(202, F + 52, 24, 0, 1); [[44, 152, 250], [118, 166, 234], [288, 240, 234], [360, 256, 250], [-40, 134, 270], [452, 274, 270], [-140, 182, 282], [556, 226, 282]].forEach(([x, tx, ty], n) => { const q = ramp(k, 0.1 + n * 0.05, 0.55 + n * 0.055), X = lerp(x, tx, q), Y = lerp(F + 6, ty, q) - Math.abs(Math.sin(q * 16)) * 2.4; one(X, Y, 7, 0.1 + 0.4 * ramp(q, 0.7, 1), cl(ramp(k, n * 0.04, n * 0.04 + 0.12))); if (q > 0.05 && q < 1) for (let m = 1; m < 5; m++) { const v = q - m * 0.05; if (v > 0) { ell(lerp(x, tx, v), lerp(F + 6, ty, v) + 7, 1.6, 1); fill(`rgba(${PALE},0.6)`); } } });
    },
    /** 各人回去把自己那件事做好：歪篱笆扶正，漏屋顶补好，荒田里出了苗；各人心里也亮了 */
    change({ s, now }) {
      const F = 198, u = (n) => ramp(s, 0.5 + n * 1.7, 3 + n * 1.7), a = u(0), b = u(1), c = u(2); land(F); village(F, now, 262, 0.7); glow(200, F + 10, 260, 90, GOLD, 0.15 + 0.35 * c); hut(62, F + 2, 1.1, 0.4 + 0.6 * a);
      // 篱笆
      for (let n = 0; n < 7; n++) at(18 + n * 14, F + 32, (1 - a) * [0.9, -0.6, 1.2, 0.3, -1, 0.8, -0.4][n], () => seg(0, 0, 0, -30, WOOD, 0.95, 3)); dim(a, () => { for (const y of [10, 21]) seg(12, F + y, 108, F + y, WOOD, 0.9, 2.2); }); one(120, F + 34, 8.5, 0.1 + 0.9 * a);
      // 屋顶
      { const X = 200; hut(X, F + 4, 1.7, 0.3 + 0.7 * b); dim(1 - b, () => { path([[X - 14, F - 66], [X + 14, F - 64], [X + 26, F - 42], [X + 4, F - 36], [X - 12, F - 46]]); g.closePath(); fill('#080d1c'); ink(THATCH, 0.8, 1); for (const e of [-6, 6, 14]) seg(X + e, F - 70, X + e + 2, F - 38, WOOD, 0.8, 1.6); }); const on = ramp(s, 1.9, 2.9) - ramp(s, 5.2, 6.2); one(lerp(256, 232, on), lerp(F + 26, F - 62, on), 8.5, 0.1 + 0.9 * b); }
      // 荒田
      path([[284, F + 14], [396, F + 14], [410, F + 62], [276, F + 62]]); g.closePath(); fill('#33291f'); ink(WOOD, 0.7, 1.1); for (let r = 0; r < 3; r++) for (let n = 0; n < 7; n++) { const x = 296 + n * 15 - r * 2, y = F + 26 + r * 14, on = ramp(c, n * 0.07 + r * 0.05, 0.5 + n * 0.07 + r * 0.05); if (on > 0.02) tuft(x, y, on * 1.15, now, 0.95); else { path([[x - 4, y], [x - 1, y - 4], [x + 4, y]]); g.closePath(); fill('#6f7690'); } } one(270, F + 48, 8.5, 0.1 + 0.9 * c);
      pupil(170, F + 62, 9, now, 7);
    },
    /** 一年又一年：月亮圆了又缺，小树长成大树，一家家的人越来越亮，没有人觉得是哪一天变的 */
    years({ s, now }) {
      const F = 210, k = cl(s / 7.8), m = k * 3, win = cl(1 - Math.abs(m - 1.5) * 2.2); land(F); phase(200, 48, 20, k >= 1 ? 0.5 : mod(m + 0.5, 1)); for (const [x, z] of [[82, 1.5], [244, 1.35], [324, 1.6], [156, 1.2], [-92, 1.6], [-196, 1.5], [-306, 1.7], [406, 1.5], [506, 1.6], [610, 1.5], [720, 1.7]]) tree(x, F + 2, lerp(0.25, z, k), now); for (const [x, q, d] of NEAR) { const on = ramp(k, d, d + 0.35); glow(x, F - 14, 60 * on, 50 * on, GOLD, 0.45); hut(x, F + 2, q, 0.15 + 0.85 * on); } hut(202, F + 4, 1.45, 1); glow(202, F, 90 + 230 * k, 60 + 70 * k, GOLD, 0.4);
      [[60, 0.1], [104, 0.2], [148, 0.05], [256, 0.08], [300, 0.22], [344, 0.14], [-60, 0.3], [-170, 0.4], [-280, 0.5], [430, 0.3], [540, 0.42], [650, 0.5]].forEach(([x, d], n) => { const on = ramp(k, d, d + 0.45), X = x + Math.sin(now * 0.5 + n) * 5, Y = F + 24 + (n % 3) * 13; one(X, Y, 7.5, 0.35, 1 - on); if (on > 0) sage(X, Y, 7.5, now, on); }); snowfall(win, now); sage(202, F + 30, 8.5, now);
    },
    /** 天亮了：他一步步走上山坡，和天生最真诚的人站到了同一个地方；山谷里一个村一个村都是金的 */
    valley({ s, now }) {
      const H = 118, k = ramp(s, 0.3, 6.8); sky(1); K.dawn(0.75 * k); glow(200, H, 330, 100, '255,214,140', 0.6 * k); hills(H, L, R, 1); ground(H); { const P = bez(-420, 210, -60, 140, 170, 184, 24).concat(bez(170, 184, 420, 230, 820, 150, 24).slice(1)); path(P); ink('56,104,164', 0.95, 13); path(P.map(([x, y]) => [x, y - 6])); ink(LAMP, 0.7, 1); }
      for (const [x, y, z] of [[60, 146, 0.42], [150, 140, 0.36], [262, 142, 0.38], [352, 150, 0.44], [36, 214, 0.6], [352, 216, 0.58], [-60, 150, 0.44], [-180, 226, 0.62], [-300, 150, 0.45], [470, 146, 0.44], [560, 236, 0.62], [690, 214, 0.55], [770, 142, 0.42]]) { const on = ramp(k, Math.abs(x - 200) / 900, Math.abs(x - 200) / 900 + 0.45); glow(x, y, 160 * z * on, 68 * z * on, GOLD, 0.8); for (const [a, b] of [[-46, 4], [0, 0], [46, 5], [-22, 24], [26, 26]]) hut(x + a * z, y + b * z, z, 0.1 + 0.9 * on); for (const a of [-60, 64]) tree(x + a * z, y + 14 * z, z * 1.1, now); }
      g.beginPath(); g.moveTo(40, 700); g.lineTo(70, 300); g.quadraticCurveTo(130, 268, 176, 256); g.quadraticCurveTo(210, 238, 250, 244); g.quadraticCurveTo(320, 256, 420, 296); g.lineTo(440, 700); g.closePath(); fill('#1c2a48'); ink(LEAF, 0.8, 1.4); for (const [x, y] of [[112, 278], [196, 252], [262, 248], [304, 260]]) tuft(x, y, 1.1, now); sage(222, 228, 11, now, 1); { const q = ramp(s, 0.8, 5), x = lerp(84, 186, q), y = lerp(290, 242, q), f = ramp(s, 4.4, 6.2); if (f < 1) pupil(x, y, 11, now, 6.8, 1 - f); if (f > 0) { glow(x, y, 70, 60, GOLD, 0.45 * f); light(x, y, 11, GOLD, f); } } crock(lerp(108, 160, ramp(s, 0.8, 5)), lerp(294, 268, ramp(s, 0.8, 5)), 18, 0, 1);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
