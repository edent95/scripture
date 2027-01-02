// 《念处经》第六章的画面：修多久、得什么。布景与光色照第一章（satiProps）。
// 年 = 路边一年种一棵、一年比一年高的树；月 = 一串月亮；天 = 一次次日出，每天草垫旁多放一块小石头。
// 究竟的智慧 = 最后一根绳子断了，整个人和天地都金了；不还者 = 还牵着一点细线，但人已经升到天上一片开花的地，下来的路收掉了。
import { GOLD, L, LAMP, PALE, R, cl, lerp, ramp, makeFilm } from './kit.js';
import { BODHI, JADE, OCHRE, RND } from './legacy/lotus-sutra-2.js';
import { satiProps } from './satipatthana-sutta-1.js';

export const BEATS = [
  { at: '这样修，要修多久', set: 'seven', dur: 8, p: { on: 1 } },
  { at: '在今生得到究竟的智慧（', set: 'known', dur: 7.5, p: { on: 1 } },
  { at: '还有一点剩余的执取', set: 'above', dur: 8, p: { on: 1 } },
  { at: '且不说七年', set: 'fewer', dur: 8, p: { on: 1 } },
  { at: '这样修习七个月', set: 'months', dur: 7.5, p: { on: 1 } },
  { at: '一直说到半个月', set: 'half', dur: 8, p: { on: 1 } },
  { at: '这样修习四念处七天', set: 'days', dur: 9, p: { on: 1 } },
  { at: '所以世尊一开头就说', set: 'path', dur: 8, p: { on: 1 } },
  { at: '比丘们很欢喜', set: 'glad', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, ink, light, moon, path, seg, sky } = K;
  const T = satiProps(K), { veil, flood, ground, hills, grass, glow, rays, enthroned, tree, flowerRain, soul, sitter, mat, lamp, four, straight, night, stage } = T;
  const CORD = '216,176,116';
  const wide = (y) => { for (const [x, k] of [[-120, 1], [-265, 1.1], [520, 1.1], [665, 1]]) tree(x, y, k); };
  /** 年：第 n 棵树（0 最小、刚种；6 最高），grow 长出来多少，lit 亮不亮 */
  const year = (n, grow, lit) => { const x = 32 + n * 56, k = lerp(0.42, 1.08, n / 6) * grow; if (grow < 0.03) return; ell(x, 212, 20, 5); fill('#4a382c'); ink(OCHRE, lit, 1); if (lit > 0.05) glow(x, 212 - 60 * k, 44, GOLD, 0.35 * lit); veil(0.16 + 0.84 * lit, () => tree(x, 212, k, { bloom: 0.5 * lit })); };
  const field = (y = 132) => { sky(1); hills(y - 14); ground(y, '#17303a'); grass(y + 6, y + 50, 120); wide(y + 40); };
  /** 一轮月亮，lit 亮多少；half 只剩半边 */
  const disc = (x, y, r, lit, half = 0) => { if (lit > 0.03) glow(x, y, r * 3, GOLD, 0.35 * lit); ell(x, y, r, r); fill('#1b2444'); ink(PALE, 0.35, 1); if (lit <= 0.02) return; veil(lit, () => { g.beginPath(); g.arc(x, y, r, Math.PI * 1.5, Math.PI * 0.5); g.bezierCurveTo(x - r * 1.33 * (1 - half), y + r, x - r * 1.33 * (1 - half), y - r, x, y - r); g.closePath(); fill('#e9d7a6'); ink(GOLD, 1, 1); }); };
  const row = (n) => [44 + n * 52, 92 - Math.sin(((n + 0.5) / 7) * Math.PI) * 42];
  const lake = () => { flood('#1c4a80', 160); seg(L, 160, R, 160, BODHI, 0.9, 1.3); for (let n = 0; n < 7; n++) { const p = []; for (let x = L; x <= R; x += 10) p.push([x, 168 + n * 9 + Math.sin(x * 0.06 - T.now + n * 1.7) * 1.2]); path(p); ink(LAMP, 0.24, 1); } path([[L - 300, 400], [L - 300, 236], [110, 226], [290, 226], [R + 300, 236], [R + 300, 400]]); g.closePath(); fill('#223a3a'); ink(JADE, 0.9, 1.3); };

  return stage({
    // 七年：一年种一棵，七棵树从小到大排满路边，他一直坐在那里
    seven({ s }) { field(); moon(200, 30, 0.8); for (let n = 0; n < 7; n++) year(n, ramp(s, 0.2 + n * 0.85, 1.5 + n * 0.85), 1); const t = ramp(s, 0.4, 7); sitter(200, 262, { w: 32, r: 7.6, gold: t }); lamp(252, 264, 1.2, 1); },
    // 究竟的智慧：缠着他的绳子一根根断开落下，金光铺满天地
    known({ s }) { const t = ramp(s, 3.4, 6.6); night({ mx: 330, my: 32, y: 138 }); tree(200, 188, 1.6, { bloom: 0.6 * t }); glow(200, 208, 80 + 220 * t, GOLD, 0.6 * t); if (t > 0) rays(200, 212, 22, 70, 36, GOLD, t, 1.3); mat(200, 238, 40);
      for (let n = 0; n < 5; n++) { const q = ramp(s, 0.6 + n * 0.7, 1.5 + n * 0.7), y = 200 + n * 7; for (const e of [-1, 1]) { g.beginPath(); const w = (RND[n * 2 + (e > 0 ? 1 : 0)] - 0.5) * 2, a = e * (66 + n * 25), b = 246 + ((n * 7) % 5) * 6; g.moveTo(200 + lerp(0, a - 24, q), lerp(y + 3, b + w * 5, q)); g.bezierCurveTo(200 + lerp(e * 8, a - 6, q), lerp(y + 4, b - 9 * w, q), 200 + lerp(e * 15, a + 5, q), lerp(y + 2, b + 10 * w, q), 200 + lerp(e * 20, a + 24, q), lerp(y - 3, b - w * 4, q)); ink('60,36,24', 1, 4.6); ink(CORD, 1, 2.8); } }
      soul(200, 214, lerp(8, 11, t), GOLD); lamp(256, 246, 1.3, 1); },
    // 不还者：还牵着一点细线，人已经升到天上一片开花的地；升上去的一级级光收掉，不再下来
    above({ s }) { const u = ramp(s, 0.4, 4.8), t = ramp(s, 4.6, 7.2); sky(1); hills(196); ground(208, '#17303a'); grass(214, 262, 120); wide(238); glow(268, 84, 150, GOLD, 0.25 + 0.35 * u); path([[182, 108], [200, 128], [222, 126], [240, 140], [262, 134], [284, 144], [304, 130], [328, 130], [354, 108]]); g.closePath(); fill('#4a3c34'); ink(OCHRE, 1, 1.2); ell(268, 108, 87, 18); fill('#2c5a4a'); ink(JADE, 1, 1.4); tree(322, 104, 0.62, { bloom: 0.8 }); tree(214, 104, 0.5, { bloom: 0.8 }); tree(292, 98, 0.42, { bloom: 0.8 });
      const P = (q) => [lerp(96, 252, q), lerp(236, 100, q)]; for (let n = 0; n < 6; n++) { const [x, y] = P((n + 0.5) / 6.6), a = 1 - cl(t * 6 - n); if (a > 0) veil(a, () => { glow(x, y + 10, 26, LAMP, 0.35); ell(x, y + 10, 20, 4.6); fill('rgba(190,206,240,0.6)'); ink(BODHI, 1, 1.1); }); } mat(96, 246, 30); const [x, y] = P(u); for (let n = 1; n < 6; n++) if (u > n * 0.04 && u < 1) { const [a, b] = P(u - n * 0.04); ell(a, b, 2, 2); fill(`rgba(${GOLD},${0.7 - n * 0.1})`); }
      if (u > 0.05) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 6, y + 14, x - 2 + Math.sin(T.now) * 3, y + 27); ink(CORD, 0.9, 1.6); } soul(x, y, 7.4, GOLD); },
    // 不用七年：树一棵一棵暗下去，只剩一棵，他的光没有变少
    fewer({ s }) { field(); moon(200, 30, 0.8); for (let n = 0; n < 7; n++) year(n, 1, n === 0 ? 1 : 1 - ramp(s, 0.5 + (6 - n) * 1, 1.4 + (6 - n) * 1)); const t = ramp(s, 0.4, 7); glow(200, 250, 50 + 50 * t, GOLD, 0.35 * t); sitter(200, 262, { w: 32, r: 7.6, gold: 1 }); lamp(252, 264, 1.2, 1); },
    // 七个月：七轮月亮一轮接一轮升起来
    months({ s }) { sky(1); hills(146); lake(); for (let n = 0; n < 7; n++) { const q = ramp(s, 0.3 + n * 0.85, 1.5 + n * 0.85), [x, y] = row(n); if (q > 0) disc(x, lerp(136, y, q), 17, q); } sitter(200, 252, { w: 32, r: 7.6, gold: 1 }); lamp(252, 254, 1.2, 1); },
    // 一直减到半个月：月亮一轮轮暗掉，最后一轮只剩半边
    half({ s }) { sky(1); hills(146); lake(); for (let n = 0; n < 7; n++) { const [x, y] = row(n), i = n < 3 ? n : n === 3 ? 6 : n - 1; disc(x, y, 17 + (n === 3 ? 7 * ramp(s, 5.6, 7.2) : 0), n === 3 ? 1 : 1 - ramp(s, 0.4 + i * 0.85, 1.2 + i * 0.85), n === 3 ? ramp(s, 5.6, 7.2) : 0); } sitter(200, 252, { w: 32, r: 7.6, gold: 1 }); lamp(252, 254, 1.2, 1); },
    // 七天：太阳升起落下七次，每天垫子旁多一块小石头
    days({ s }) { const u = cl((s - 0.2) / 8) * 7, d = u >= 7 ? 6 : Math.floor(u), f = u >= 7 ? 0.5 : u - d, h = Math.sin(f * Math.PI); sky(1); dawn(0.85 * h); const x = lerp(-30, 430, f), y = 150 - h * 108; if (y < 138) { glow(x, y, 90, '255,190,120', 0.6); ell(x, y, 17, 17); fill('#ffcf8a'); } hills(128); flood('#1c3a3c', 140); seg(L, 140, R, 140, PALE, 0.7, 1.1); grass(146, 190, 130); wide(180); tree(80, 196, 1.15); for (let n = 0; n < 7; n++) { const a = cl((u - n) * 3), z = 86 + n * 38; if (a > 0) { glow(z, 262, 22, GOLD, 0.35 * a); ell(z, lerp(236, 262, a), 12, 8); fill('#6a6680'); ink(BODHI, a, 1.4); seg(z - 5, lerp(236, 262, a) - 3, z + 2, lerp(236, 262, a) - 4, PALE, 0.7 * a, 1.1); } else { ell(z, 264, 10, 3); ink(PALE, 0.35, 1); } } sitter(200, 228, { w: 34, r: 8, gold: cl(u / 7) }); lamp(256, 232, 1.3, 1); },
    // 又是第一章那条直通的路：路边四个盆，走到尽头的光里
    path({ s }) { const t = ramp(s, 0.3, 6), u = ramp(s, 1.4, 7.4); sky(1); dawn(0.4 * t); hills(112); glow(200, 112, 70 + 150 * t, GOLD, 0.35 + 0.4 * t); ground(124, '#17303a'); grass(130, 200, 120); for (const e of [-1, 1]) for (const [d, y, k] of [[130, 146, 0.5], [330, 176, 1], [470, 200, 1.1], [600, 184, 1.1]]) tree(200 + e * d, y, k); straight(124, 1, t); [[58, 226, 40], [118, 170, 26], [282, 170, 26], [342, 226, 40]].forEach(([x, y, w], n) => four(n, x, y, w, ramp(s, 0.4 + n * 0.9, 1.6 + n * 0.9))); const q = u; soul(200, lerp(258, 132, Math.sqrt(q)), lerp(8, 3, q), GOLD); lamp(200 + lerp(24, 6, q), lerp(264, 134, Math.sqrt(q)), lerp(1, 0.25, q), 1); },
    // 比丘们很欢喜：佛在树下，一圈圈弟子的光亮起来、轻轻跳，花落下来
    glad({ s }) { const t = ramp(s, 0.4, 5.6); night({ mx: 334, my: 30, y: 138 }); glow(200, 160, 120 + 130 * t, GOLD, 0.3 + 0.35 * t); tree(200, 160, 1.5, { bloom: 0.2 + 0.7 * t }); enthroned(200, 196, 92); for (let n = 0; n < 44; n++) { const r = n < 18 ? 0 : 1, m = r ? 26 : 18, i = n - r * 18, a = Math.PI * (0.02 + (i / (m - 1)) * 0.96), x = 200 + Math.cos(a) * (112 + r * 72), y = 206 + Math.sin(a) * (34 + r * 22), z = cl(t * 1.6 - Math.abs(a - Math.PI / 2) * 0.3), up = Math.abs(Math.sin(T.now * 2.2 + n * 0.8)) * 7 * z; mat(x, y + 5, 7); if (z > 0) glow(x, y - up, 18, GOLD, 0.3 * z); light(x, y - up, 3.8 + z * 0.8, z > 0.6 ? GOLD : LAMP, 1); } for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (215 + (n >> 1) * 21), y = 208 + RND[n] * 44; light(x, y - Math.abs(Math.sin(T.now * 2 + n)) * 6 * t, 3.6, t > 0.6 ? GOLD : LAMP, 1); } flowerRain(0.9 * t, 70); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
