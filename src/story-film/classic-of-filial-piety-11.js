// 《孝经》第 11 章的画面：三千条罪里不孝最大；威逼君主、诋毁圣人、反对行孝，都是天下大乱的路子。没有情节，只画经文说的事。
// 刑罚不画出来，只画写着刑法的竹简。君主 = 紫；做儿女的、百姓 = 蓝白；父母 = 橙；圣人留下来的法度 = 金色的竹简；犯这些事的人 = 蓝白光外面一圈红。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RED } from './classic-of-filial-piety-kit.js';
import { INK, RND, SIDE, WOOD, WOODLINE, tools } from './classic-of-filial-piety-8.js';

export const BEATS = [
  { at: '孔子说到「五种刑罚', set: 'rolls', dur: 7.5, p: {} },
  { at: '有三千条', set: 'wall', dur: 7.5, p: {} },
  { at: '其中没有比不孝更大的', set: 'wall', dur: 8, p: { worst: 1 } },
  { at: '威逼君主的人', set: 'coerce', dur: 8, p: {} },
  { at: '诋毁圣人的人', set: 'slander', dur: 8, p: {} },
  { at: '反对行孝的人', set: 'deny', dur: 8, p: {} },
  { at: '天下大乱的路子', set: 'chaos', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.wall = { worst: 0 };

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, rage, ring, seg, sky } = K, T = tools(K);
  const { glow, ground, dim, bez, tree, hut, mat, rect, poly, plain, land, who, elders, care, lamp, room, dais, table, bowl, spear, steps, slips } = T;
  const bad = (x, y, r, now, a = 1) => { who(x, y, r, now, { a }); ring(x, y, r * 2.7, RED, a, 1.8); };
  /** 一片竖着的竹简，上面一行墨记 */
  const strip = (x, y, w, h, c = '#8a744e', line = '244,220,170', mark = INK, a = 1) => { rect(x, y, w, h, c, line, a, 0.8); for (let q = 0.14; q < 0.86; q += 0.15) seg(x + w * 0.5, y + h * q, x + w * 0.5, y + h * (q + 0.06 + 0.05 * RND[Math.abs(Math.floor(x * 7 + q * 90)) % 800]), mark, 0.9 * a, Math.max(1, w * 0.22)); };
  const flame = (x, y, k, now) => { glow(x, y - 10 * k, 46 * k, 40 * k, RED, 0.55); for (const [q, h] of [[-9, 16], [-3, 27], [4, 31], [10, 17]]) { const H = (h + Math.sin(now * 8 + q + x) * 3) * k, X = x + q * k; g.beginPath(); g.moveTo(X - 5 * k, y); g.quadraticCurveTo(X - 4 * k, y - H * 0.6, X + k, y - H); g.quadraticCurveTo(X + 5 * k, y - H * 0.5, X + 5 * k, y); fill(`rgba(${q % 2 ? '255,214,136' : RED},0.92)`); } };

  return {
    rolls({ s, now }) {
      const F = 212; land(F - 14, SIDE, now); room(now, { F, w: 156, h: 136, win: false, warm: 0.2 }); lamp(70, F, now, 1); lamp(330, F, now, 1);
      // 长案上五卷竹简，用红绳捆着，一卷就是一种刑罚；一卷一卷打开，红光越来越重
      table(200, F + 16, 234, 34); for (let n = 0; n < 5; n++) { const x = 104 + n * 48, q = ramp(s, 0.3 + n * 1.05, 1.8 + n * 1.05), y = F - 18; glow(x, y - 34, 40, 50, RED, (0.25 + n * 0.09) * q); if (q > 0.03) slips(x, y - 13 - 50 * q, 5, 7.6, 50 * q + 4, 1); g.beginPath(); g.roundRect(x - 21, y - 14, 42, 13, 6); fill('#6b5a34'); ink('244,220,170', 1, 1.2); for (const e of [-9, 9]) seg(x + e, y - 14, x + e, y - 1, RED, 1, 2.4); for (let m = 1; m < 4; m++) seg(x - 18, y - 14 + m * 3.2, x + 18, y - 14 + m * 3.2, '244,220,170', 0.4, 0.7); }
      light(200, F + 32, 9, GOLD, 1); mat(200, F + 46, 20);
    },

    wall({ s, now, p, B }) {
      const W = B.p.worst ? 1 : 0, k = W ? 1 : cl(s / 6), w1 = W ? ramp(s, 1.4, 5) : 0, z = p.worst; sky(0.6); glow(200, 130, 420, 160, GOLD, 0.16);
      // 一排一排挂满了竹简，一片一条罪，多得看不到边；后来当中一片变得又高又大、透出红光，把别的都压下去
      dim(1 - 0.55 * z, () => { for (let row = 0; row < 5; row++) { const y = -46 + row * 62; seg(L, y - 3, R, y - 3, WOODLINE, 0.9, 3); for (let x = L, n = 0; x < R; x += 11, n++) { const q = cl(k * 4.4 - RND[(n + row * 60) % 900] * 3.3); if (q > 0.02) strip(x + 1, y, 8.6, 50 * q, n % 2 ? '#7b6745' : '#8a744e'); } } });
      if (z > 0.01) { const h = lerp(50, 178, z), w = lerp(9, 64, z), y = lerp(78, 44, z); glow(200, 134, 170, 150, RED, 0.6 * z); rect(200 - w / 2 - 5, y - 5, w + 10, h + 10, '#1a1020', RED, z, 2); rect(200 - w / 2, y, w, h, '#4a2530', RED, 1, 2.2);
        // 那一片上画的是这条罪：上面是父母，下面的孩子背着他们走开，中间的线断了
        dim(z, () => { const Y = lerp(y + 96, y + 142, w1), X = lerp(200, 210, w1), a = lerp(1, 0.55, w1); light(186, y + 26, 8.4, ORA, a); light(215, y + 48, 7, ORA, a); const b = lerp(Y - 20, y + 84, w1), P = [lerp(200, 184, w1), b]; g.save(); g.beginPath(); g.rect(200 - w / 2, y, w, h); g.clip(); g.beginPath(); g.moveTo(190, y + 40); g.quadraticCurveTo(202, y + 62, ...P); ink(ORA, 0.95, 2.2); if (w1 > 0.05) { g.beginPath(); g.moveTo(X, Y - 21); g.quadraticCurveTo(X + 1, Y - 32, X + 11, Y - 21 - 16 * w1); ink(ORA, w1, 2.2); } bad(X, Y, 7.4, now); g.restore(); }); }
    },

    coerce({ s, now }) {
      const F = 206, k = ramp(s, 0.4, 4.4), x0 = lerp(150, 62, k); land(F - 14, SIDE, now); room(now, { F, w: 158, h: 134, win: false, warm: 0.16 }); glow(200, F - 56, 70, 50, KING, 0.55 * (1 - 0.6 * k));
      // 君主坐在台上，四面的长矛一支支逼上来，对准了他；他的光缩小、发颤
      dais(200, F - 36, 38, 2, 18); mat(200, F - 40, 26); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const x = 200 + e * (x0 + n * 26), y = F + 4 + n * 12; glow(x, y, 40, 30, RED, 0.4 * k); at(x - e * 8, y - 4, -e * lerp(0.1, [1.12, 0.95, 0.86][n], k), () => spear(0, 14, 0, 1.05, RED, 1)); bad(x, y, 6.6, now); } who(200 + Math.sin(now * 13) * 1.1 * k, F - 52, lerp(10, 6, k), now, { c: KING, a: lerp(1, 0.7, k) });
    },

    slander({ s, now }) {
      const F = 206, spit = ramp(s, 0.4, 2.4), fall = ramp(s, 2.8, 6); land(F - 14, SIDE, now); const N = 13, X = 122;
      // 圣人留下来的法度，写成一大幅竹简，挂在架子上发着金光；底下的人冲它喷出红黑的浊气，绳子断了，竹简一片片掉下来
      for (const x of [112, 292]) seg(x, 34, x, F, WOODLINE, 1, 4); seg(102, 40, 302, 40, WOODLINE, 1, 4.4); glow(200, 92, 130, 80, GOLD, 0.6 * (1 - fall)); for (let n = 0; n < N; n++) { const t = ramp(fall * 1.7 - RND[n + 5] * 0.7, 0, 1), y = 48 + t * t * (F - 58 + (n % 3) * 9), r = t * (RND[n + 20] - 0.5) * 3; at(X + n * 12.4 + 5 + (RND[n + 50] - 0.5) * 34 * t, y + 45 - 24 * t, r, () => strip(-5, -45, 10.4, 90 * lerp(1, 0.72, t), t > 0.5 ? '#4b4650' : '#8a744e', t > 0.5 ? PALE : '244,220,170')); } if (fall < 0.4) for (const y of [58, 128]) seg(X, y, X + N * 12.4, y, RED, 0.8 * (1 - fall * 2.5), 1.4);
      for (const [x, y] of [[60, F + 18], [92, F + 38], [318, F + 22], [352, F + 40], [-10, F + 34], [430, F + 20]]) { const near = x > 20 && x < 380; if (near) for (let n = 0; n < 9; n++) { const t = (now * 0.35 + n / 9) % 1, [a, b] = bez(x, y - 8, x + (200 - x) * 0.3, y - 60, 200 + (x - 200) * 0.45, 96, 12)[Math.floor(t * 12)]; ell(a, b, 3 + t * 9, 2.4 + t * 6); fill(`rgba(158,62,70,${0.42 * spit * Math.sin(Math.PI * t) * (1 - 0.5 * fall)})`); } bad(x, y, 6.8, now); }
    },

    deny({ s, now }) {
      const F = 206, go = ramp(s, 0.4, 3.4), k = ramp(s, 2.8, 6), x = lerp(176, 306, go); land(F - 14, SIDE, now);
      // 父母伸过手来，一道道橙线都落了空；他转身往外走，身后的父母、屋子，在他眼里一点点看不见了
      dim(lerp(1, 0.32, k), () => { room(now, { X: 118, F, w: 92, h: 98, win: false, warm: 0.45, top: WOODLINE }); mat(92, F + 4, 30); elders(92, F - 10, 9.6, 1, 2.9); table(92, F + 32, 60, 14); bowl(80, F + 18, 6, now, 1); bowl(104, F + 18, 6, now, 1); for (let n = 0; n < 3; n++) { const P = bez(104, F - 14, 140, F - 46 - n * 10, 186 + n * 7, F - 2 + n * 9, 20); path(P); ink(ORA, 0.9, 1.6); } });
      steps(186, x - 20, F + 28, 1, RED); glow(x, F + 14, 56, 40, RED, 0.4 * go); bad(x, F + 14, 9, now);
    },

    chaos({ s, now }) {
      const k = ramp(s, 0.4, 3), f = ramp(s, 2.6, 6), H = 96; sky(0.5); hills(H, L, R, 1); plain(H); glow(200, 150, 300, 90, RED, 0.35 * f);
      // 三条红路从三边伸过来，都通到同一座城；城烧起来，人往四面八方乱跑
      for (const P of [bez(-140, 280, 40, 250, 186, 178), bez(540, 280, 360, 250, 214, 178), bez(200, 300, 206, 250, 200, 182)]) { path(P); ink('60,28,40', 1, 20); path(P.slice(0, Math.max(2, Math.round(P.length * k)))); ink(RED, 0.95, 2.4); for (let n = 2; n < P.length * k - 1; n += 2) { ell(P[n][0] + (n % 4 ? 5 : -5), P[n][1] + 3, 3, 1.7); fill(`rgba(${RED},0.95)`); } }
      T.town(200, 176, 1.15, 1 - f); if (f > 0.05) for (const [x, y, z] of [[142, 134, 0.8], [178, 126, 1], [226, 126, 1.05], [262, 136, 0.8]]) flame(x, y, z * f, now); for (const [x, y, z] of [[36, 142, 0.5], [364, 142, 0.5], [-90, 150, 0.6], [490, 150, 0.6], [-240, 170, 0.7], [640, 170, 0.7]]) { T.town(x, y, z, 1 - f); if (f > 0.3) flame(x - 10, y - 18, z * 0.9 * f, now); }
      for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU, d = lerp(0.25, 1, f) + RND[n] * 0.35, x = 200 + Math.cos(t) * 190 * d * (n % 3 ? 1 : 1.7), y = cl(212 + Math.sin(t) * 40 * d, 192, 256); if (Math.abs(x - 200) < 16) continue; for (let q = 1; q < 4; q++) { ell(x - Math.cos(t) * (8 + q * 6), y + 7, 2, 1.2); fill(`rgba(${PALE},${0.7 * f})`); } who(x, y + Math.sin(now * 6 + n) * f, 5.4, now, { a: lerp(0.9, 0.6, f) }); }
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
