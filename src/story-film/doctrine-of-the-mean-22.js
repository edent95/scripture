// 《中庸》第 22 章的画面：把自己的天性完全发挥出来，再到别人，再到万物，再帮天地养育万物，最后和天、地并列为三。
// 天给的性 = 心里的金；「完全发挥」= 那点金从底下一直涨满。最真诚的人 = 金光，别人 = 蓝白光。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { props } from './genesis-kit.js';
import { LEAF, RND, WATER, mod } from './doctrine-of-the-mean-2.js';
import { EARTH, WOOD, gov } from './doctrine-of-the-mean-20.js';

export const BEATS = [
  { at: '只有天下最真诚的人', set: 'own', dur: 7.5, p: {} },
  { at: '就能让别人的天性', set: 'others', dur: 8.5, p: {} },
  { at: '就能让万物的天性', set: 'things', dur: 8.5, p: {} },
  { at: '帮助天地化生、养育万物', set: 'help', dur: 9, p: {} },
  { at: '就可以和天、地并列', set: 'triad', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

/** 一个人：蓝白的光里，金从底下涨到 k 那么高。k 涨满就整个是金的 */
export const filler = (K, T) => (x, y, r, k, now, a = 1) => {
  const { ell, fill, g, light, ring } = K, { dim, glow, sage } = T; dim(a, () => {
    glow(x, y, r * lerp(4, 7, k), r * lerp(4, 7, k), k > 0.5 ? GOLD : LAMP, 0.3 + 0.2 * k); if (k > 0.985) { sage(x, y, r, now); return; } ell(x, y, r, r); fill(`rgba(${LAMP},0.8)`); g.save(); ell(x, y, r, r); g.clip();
    const h = y + r - 2 * r * k, w = Math.min(1, k * 6) * r * 0.06; g.beginPath(); g.moveTo(x - r, y + r); for (let q = -r; q <= r; q += r / 8) g.lineTo(x + q, h + Math.sin(q / r * 5 + now * 2.4) * w); g.lineTo(x + r, y + r); g.closePath(); fill('#f2c566'); g.restore(); ring(x, y, r, LAMP, 0.85, 1.1); if (k < 0.04) light(x, y + r * 0.6, r * 0.14, GOLD, 1);
  });
};

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, moon, path, seg, sky } = K, T = gov(K), { boat, flame, glow, ground, hut, land, line, millet, pot, sage, slip, tree, tuft, village } = T;
  const { bird, deer, fish } = props(K), full = filler(K, T);
  return {
    /** 天给的那一点金，从底下一寸一寸涨上来，涨到满，一点空的也不剩 */
    own({ s, now }) {
      const F = 232, k = ramp(s, 1, 6.4), X = 200, Y = 179; land(F); village(F, now, 215, 0.3 + 0.3 * k); for (let n = 0; n < 16; n++) { const x = n < 8 ? -40 + n * 16 : 328 + (n - 8) * 16; millet(x, F + 14, lerp(0.7, 1.15, k), now); } glow(X, Y, lerp(40, 240, k), lerp(40, 160, k), GOLD, 0.55 * k); if (s < 1.2) { const y = lerp(-60, Y + 26, ramp(s, 0, 1)); light(X, y, 4, GOLD, 1); seg(X, y - 40, X, y - 6, GOLD, 0.5, 1.2); } g.beginPath(); g.moveTo(X - 120, F + 1); g.quadraticCurveTo(X - 50, F - 26, X, F - 27); g.quadraticCurveTo(X + 50, F - 26, X + 120, F + 1); g.closePath(); fill('#1c2a48'); ink(LEAF, 0.8, 1.3); for (const e of [-1, 1]) tuft(X + e * 60, F - 18, 0.9, now); full(X, Y, 26, lerp(0.03, 1, k), now); line(() => F + 30, lerp(200, L, k), lerp(200, R, k), 0.9 * k);
    },
    /** 他沿着村路走，每到一个人身边，那个人心里的金也涨起来：种田的、做陶的、理竹简的、生火的、撑船的 */
    others({ s, now }) {
      const F = 204, X = lerp(-20, 376, cl((s - 0.2) / 7.4)), J = [[70, 'field'], [186, 'pot'], [334, 'boat']]; land(F); village(F, now, 245, 0.6); for (const x of [126, 256]) hut(x, F + 2, 1.05, 0.7); { path([[284, F + 26], [R, F + 26], [R, F + 52], [292, F + 52]]); g.closePath(); fill(WATER); ink(LAMP, 0.7, 1); }
      J.forEach(([x, w], n) => { const u = ramp(X, x - 14, x + 34); if (w === 'field') for (let m = 0; m < 6; m++) millet(x - 62 + m * 9, F + 36, lerp(0.7, 1.7, u), now); if (w === 'pot') pot(x + 34, F + 38, lerp(16, 36, u)); if (w === 'boat') boat(x + 4, F + 40, 1.5); full(x + (w === 'field' ? 20 : 0), F + (w === 'boat' ? 22 : 26), 12, lerp(0.12, 1, u), now + n); }); line(() => F + 64, L, X, 0.95); line(() => F + 64, X, R, 0.3, 1.6); sage(X, F + 54, 8.5, now);
    },
    /** 树开花结果，谷子抽穗，鱼在水里游，鸟在天上飞，鹿在林边吃草：各是各的样子 */
    things({ s, now }) {
      const F = 192, k = ramp(s, 0, 6.4), u = (a, b) => ramp(k, a, b); land(F); village(F, now, 270, 0.4); glow(200, F, 260 * k, 120 * k, GOLD, 0.4); path([[196, F + 24], [R, F + 24], [R, 700], [168, 700], [182, 262]]); g.closePath(); fill(WATER); ink(LAMP, 0.85, 1.2); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 4]; seg(200 + a * 500, F + 32 + b * 70, 214 + a * 500, F + 32 + b * 70, LAMP, 0.35, 0.9); }
      { const q = u(0, 0.4), X = 72; tree(X, F + 4, lerp(0.5, 2.3, q), now); const f = u(0.35, 0.6); for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 31]; ell(X + (a - 0.5) * 74, F - 48 - b * 48, 4 * f, 4 * f); fill('#e8894a'); if (f > 0.2) ink('255,220,170', 0.9, 0.8); } }
      for (let n = 0; n < 9; n++) millet(24 + n * 16, F + 44 + (n % 2) * 8, lerp(0.35, 1.5, u(0.1 + n * 0.02, 0.55 + n * 0.02)), now); deer(lerp(128, 146, u(0.2, 0.6)), F + 10, lerp(0.3, 0.8, u(0.15, 0.5)), now * 0.5, 0.5 + 0.5 * Math.sin(now * 0.6));
      for (const [x, y, z, d] of [[250, F + 46, 0.8, 0.2], [318, F + 62, 0.95, 0.3], [376, F + 42, 0.7, 0.4], [520, F + 60, 0.9, 0.3], [660, F + 46, 0.8, 0.4]]) fish(x + Math.sin(now * 0.6 + x) * 12, y, z * u(d, d + 0.35), now, 0); { const j = mod(s / 3.4, 1), y = F + 28 - Math.sin(Math.PI * j) * 40; if (s > 2.4 && s < 8.4) fish(280 + j * 40, y, 0.8, now, lerp(-0.9, 0.9, j)); else if (s >= 8.4) fish(316, F + 2, 0.85, now, -0.6); }
      for (let n = 0; n < 5; n++) { const q = u(0.4 + n * 0.05, 0.9); bird(lerp(150, 214 + n * 36, q), lerp(F - 40, 66 + (n % 2) * 26 + n * 4, q), 0.95, now * 6 + n * 2, cl(q * 5)); } for (let n = 0; n < 5; n++) tuft(166 - n * 3, F + 30 + n * 13, 0.9, now);
    },
    /** 天下雨，地冒芽，他挖开田埂，把水一行一行引到苗边 */
    help({ s, now }) {
      const F = 156, rain = ramp(s, 0.3, 1.8), cut = ramp(s, 2.6, 4), run = ramp(s, 3.6, 6.6), up = ramp(s, 4, 8.6); land(F, 0.6); K.clouds(0.95 * rain); village(F, now, 250, 0.6); hut(28, F + 2, 1.1, 0.8); tree(372, F + 2, 1.1, now); for (let n = 0; n < 130; n++) { const [a, b, c] = RND[n + 60], x = L + a * (R - L), y = mod(b * 260 + now * (150 + c * 60), 250) - 20; seg(x, y, x - 2.4, y + 9, LAMP, 0.55 * rain, 1); }
      path([[64, F + 24], [R, F + 24], [R, 700], [20, 700]]); g.closePath(); fill('#33291f'); ink(EARTH, 0.8, 1.2); path([[L, F + 16], [52, F + 16], [14, 700], [L, 700]]); g.closePath(); fill(WATER); ink(LAMP, 0.9, 1.2); for (let n = 0; n < 14; n++) { const [a, b] = RND[n + 40]; seg(-180 + a * 200, F + 26 + b * 100, -168 + a * 200, F + 26 + b * 100, LAMP, 0.45, 0.9); }
      for (let r = 0; r < 4; r++) { const y = F + 38 + r * 26, x0 = 56 - r * 7, q = ramp(run, r * 0.1, 0.6 + r * 0.1), x1 = lerp(x0, R, q * q); const ditch = (a, b, c) => { const P = [], Q = []; for (let x = a; x < b; x += 9) { P.push([x, y - 2.6 + Math.sin(x * 0.07 + r * 2) * 1.8]); Q.push([x, y + 3 + Math.sin(x * 0.09 + r * 3) * 1.6]); } if (P.length < 2) return; path([...P, ...Q.reverse()]); g.closePath(); fill(c); if (c !== '#1d1611') { path(P); ink(LAMP, 0.8, 1); } }; ditch(x0, R, '#1d1611'); if (q > 0.01) ditch(x0 - 12, x1, '#4c86cc'); for (let n = 0; n < 40; n++) { const x = x0 + 24 + n * 19 + (r % 2) * 8, h = ramp(up, Math.min(0.5, n * 0.03 + r * 0.05), Math.min(0.5, n * 0.03 + r * 0.05) + 0.45); if (x > x1 + 300) continue; if (h < 0.5) tuft(x, y - 4, 0.3 + h, now, 0.95); else millet(x, y - 4, h * 0.95, now); } if (cut < 1) { g.beginPath(); g.rect(x0 - 13, y - 7, 14, 14); g.globalAlpha = 1 - cut; fill('#5a4636'); ink(EARTH, 0.95, 1); g.globalAlpha = 1; } }
      { const y = lerp(F + 40, F + 88, cut), b = s > 2 && s < 4.4 ? Math.abs(Math.sin(now * 4)) : 0; at(60, y - 10 - b * 6, 0.5, () => { seg(0, 0, 0, -30, WOOD, 0.95, 2.2); path([[-5, 0], [5, 0], [3.4, 11], [0, 14], [-3.4, 11]]); g.closePath(); fill('#6b5238'); ink(WOOD, 1, 1.1); }); sage(82, y - 26, 10, now); } glow(210, F + 70, 260 * up, 80 * up, GOLD, 0.35);
    },
    /** 上面的天、下面的地、中间的人，各亮成一片，最后三样连成一体 */
    triad({ s, now }) {
      const F = 220, a = ramp(s, 0.2, 2.4), b = ramp(s, 1.8, 4), c = ramp(s, 3.6, 7.6); sky(1.1); { const q = g.createLinearGradient(0, -90, 0, 110); q.addColorStop(0, `rgba(120,150,230,${0.55 * a})`); q.addColorStop(1, 'rgba(120,150,230,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 510); } moon(72, 44, a); for (let n = 0; n < 70; n++) { const [x, y, z] = RND[n + 150]; light(L + x * (R - L), -70 + y * 130, 0.9 + z * 1.8, z > 0.6 ? GOLD : LAMP, a * (0.6 + 0.3 * Math.sin(now * 2 + n))); }
      hills(F, L, R, 1); path([[230, F], [276, 164], [300, 176], [338, 142], [392, F]]); g.closePath(); fill('#1e3050'); ink(LEAF, 0.4 + 0.5 * b, 1.4); ground(F); glow(200, F + 40, 460, 60, LEAF, 0.4 * b); for (const [x, q] of [[30, 1.3], [96, 1], [300, 1], [366, 1.3], [-60, 1.3], [-170, 1.1], [-290, 1.4], [460, 1.2], [580, 1.4], [710, 1.1]]) tree(x, F + 6, q * lerp(0.5, 1, b), now); for (let n = 0; n < 62; n++) millet(L + n * 20, F + 40, lerp(0.4, 1.2, b), now); seg(L, F, R, F, LEAF, 0.7 * b, 1.6);
      const Y = lerp(F - 14, 148, c), r = lerp(7, 18, c); { const h = 48 * c; g.beginPath(); g.moveTo(60, F + 1); g.quadraticCurveTo(150, F - h * 0.4, 176, F - h); g.quadraticCurveTo(200, F - h - 5 * c, 224, F - h); g.quadraticCurveTo(250, F - h * 0.4, 340, F + 1); g.closePath(); fill('#1c2a48'); ink(LEAF, 0.8 * c, 1.3); } glow(200, Y, 60 + 330 * c, 50 + 190 * c, GOLD, 0.35 + 0.35 * c); sage(200, Y, r, now); for (let n = 0; n < 70; n++) { const [x, y, z] = RND[n + 230], t = mod(now * (0.05 + z * 0.04) + y, 1), up = n % 2, X = 200 + (x - 0.5) * lerp(50, up ? 620 : 520, t); ell(X, up ? lerp(Y - r - 4, 20, t) : lerp(Y + r + 4, F + 34, t), 1.2 + z * 1.4, 1.2 + z * 1.4); fill(`rgba(${GOLD},${0.9 * c * Math.sin(Math.PI * t)})`); }
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
