// 《中庸》第 11 章的画面：孔子不做两种人，钻偏门、做怪事出名的，走到一半放弃的；君子照着中庸走，没人知道也不后悔。
// 孔子、君子、圣人 = 金光；道 = 金线；别人 = 蓝白光。偏僻隐晦的道理 = 山肚子里又窄又弯的洞，和洞底发青的怪石头。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { LEAF, ORA, PINK, RND, mod } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';

export const BEATS = [
  { at: '专门钻研偏僻隐晦的道理', set: 'dig', dur: 8, p: {} },
  { at: '后世也许会有人称道', set: 'odd', dur: 8, p: {} },
  { at: '我是不做的', set: 'odd', dur: 7.5, p: { pass: 1 } },
  { at: '走到一半就放弃了', set: 'half', dur: 7.5, p: {} },
  { at: '我是不会停下来的', set: 'half', dur: 8, p: { on: 1 } },
  { at: '一辈子没有人知道他', set: 'valley', dur: 8, p: {} },
  { at: '这只有圣人才做得到', set: 'valley', dur: 9, p: { wide: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { odd: { pass: 0 }, half: { on: 0 }, valley: { wide: 0 } });

const spline = (K, n = 14) => { const out = []; for (let i = 0; i < K.length - 1; i++) { const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)]; for (let m = 0; m < n; m++) { const t = m / n, h = (q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); out.push([h(0), h(1)]); } } return [...out, K.at(-1)]; };
const HOLE = spline([[112, 150], [140, 158], [150, 178], [128, 196], [142, 216], [184, 212], [206, 188], [236, 190], [246, 218], [222, 240], [250, 260], [292, 252], [306, 226]]);
/** 一座山的轮廓：从 x0 到 x1，最高 h */
const RANGE = (seed, step, lo, hi) => { const r = seeded(seed), out = []; for (let x = L - 40; x <= R + 40; x += step * (0.7 + r() * 0.6)) out.push([x, lo + r() * (hi - lo) * (out.length % 2 ? 1 : 0.35)]); return out; };
const FAR = RANGE(5, 46, 40, 118), MID = RANGE(17, 58, 30, 100), NEAR = RANGE(33, 70, 14, 62);

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { along, ding, dim, glow, ground, home, hut, land, line, mat, millet, one, dou, part, pot, sage, slip, stone, tree, tuft, village } = more(K);
  const glint = (x, y, r, a) => { path([[x - r, y + r * 0.6], [x - r * 0.7, y - r * 0.5], [x + r * 0.1, y - r], [x + r * 0.9, y - r * 0.3], [x + r * 0.7, y + r * 0.7]]); g.closePath(); fill(`rgba(70,150,140,${a})`); ink('160,240,220', a, 1.1); seg(x + r * 0.1, y - r, x, y + r * 0.6, '160,240,220', 0.6 * a, 0.7); };
  return {
    /** 山外面有一条大路，他偏往山肚子里钻，洞越挖越窄、越弯，越来越黑 */
    dig({ s, now }) {
      const F = 156, k = ramp(s, 0.4, 7.2); sky(1); hills(F, L, R, 0.7); for (const x of [-60, -170, -300]) hut(x, F + 2, 1, 0.7); tree(-110, F + 2, 1, now); tree(30, F + 2, 1.1, now); hut(-10, F + 2, 0.95, 0.7);
      const M = [[L, F], [92, F], [104, 132], [128, 118], [146, 86], [170, 92], [196, 56], [226, 78], [248, 66], [280, 104], [310, 98], [346, 132], [392, 140], [440, 118], [500, 148], [580, 104], [650, 140], [720, 116], [R, 150]]; path([...M, [R, 700], [L, 700]]); g.closePath(); fill('#1b2440'); path(M); ink(PALE, 0.9, 1.4);
      for (let n = 0; n < 150; n++) { const [a, b, c] = RND[n], x = L + a * (R - L), y = 168 + b * 130; seg(x, y, x + 5 + c * 8, y + (c - 0.5) * 5, PALE, 0.16, 0.7); } for (let n = 0; n < 24; n++) { const [a, b] = RND[n + 160], x = 120 + a * 220, y = 126 + b * 40; seg(x, y, x - 6, y + 12, PALE, 0.22, 0.7); }
      seg(L, F, 92, F, GOLD, 0.3, 8); seg(L, F, 92, F, GOLD, 0.95, 2.4);
      const T = part(HOLE, k); path(T); ink('120,134,176', 0.95, 23); path(T); ink('7,10,22', 1, 20); const [x, y] = along(HOLE, k); for (let n = 0; n < 16; n++) { const q = n / 16; if (q < k - 0.04) { const [a, b] = along(HOLE, q); ell(a, b + 5, 1.6, 1.1); fill(`rgba(${LAMP},0.65)`); } }
      // 挖出来堆在洞口的土，和一路捡到的怪石头
      for (let n = 0; n < Math.floor(k * 16); n++) { const [a, b, c] = RND[n + 190]; stone(62 + a * 46, F + 3 + b * 7, 3 + c * 3.4); } for (const [q, r] of [[0.28, 5], [0.55, 5.6], [0.8, 6]]) if (k > q) { const [a, b] = along(HOLE, q - 0.03); glint(a, b - 3, r, 0.95); }
      const [ex, ey] = HOLE.at(-1); if (k > 0.9) glow(ex + 4, ey - 8, 40, 40, '110,220,200', 0.6 * ramp(k, 0.9, 1)); if (k > 0.94) glint(ex + 3, ey - 13, 7, ramp(k, 0.94, 1)); glow(x, y, 36, 36, LAMP, 0.4); light(x, y, 7, LAMP, 0.95); if (k < 0.99) for (let n = 0; n < 4; n++) { const t = mod(now * 1.4 + n / 4, 1); ell(x - 5 - t * 11, y - 5 + n * 3 + t * t * 9, 1.3, 1.3); fill(`rgba(${PALE},${1 - t})`); }
    },
    /** 他站到一摞歪歪斜斜的东西顶上，引来一大群人看，后来还有人写进竹简。孔子从旁边的路上走过去，一步也不停 */
    odd({ s, now, p, B }) {
      const F = 214, P = B.p.pass, k = P ? 1 : ramp(s, 0.1, 3), old = P ? 1 : ramp(s, 4.4, 7.4), X = 140, w = Math.sin(now * 1.7) * 0.03, a = 1 - 0.35 * p.pass; land(F); village(F, now, 250, 0.5); tree(20, F + 2, 1, now);
      dim(a, () => at(X, F + 4, w, () => {
        // 倒扣的鼎、罐子、歪着的木案、陶豆，一件件歪着悬在半空打转（叠成一柱会像人）
        const up = (n) => ramp(k, n * 0.17, n * 0.17 + 0.18), drop = (n) => -60 * (1 - up(n)); dim(up(0), () => at(0, drop(0) - 40, Math.PI, () => ding(0, 0, 40))); dim(up(1), () => at(-52, -62 + drop(1) + Math.sin(now * 1.5) * 3, 0.7 + w * 4, () => pot(0, 0, 32))); dim(up(2), () => at(8, -84 + drop(2) + Math.sin(now * 1.3 + 2) * 3, -0.42 + w * 3, () => { g.beginPath(); g.rect(-30, -5, 60, 5); fill('#54402c'); ink(ORA, 0.95, 1.1); for (const e of [-1, 1]) seg(e * 24, -5, e * 24, -16, ORA, 0.95, 2.4); })); dim(up(3), () => at(-46, -112 + drop(3) + Math.sin(now * 1.7 + 4) * 3, -0.6 - w * 4, () => dou(0, 0, 32, 0)));
        const lx = lerp(0, 62, k), y = lerp(-14, -50, k), c = [PINK, ORA, LEAF][Math.floor(now * 1.5) % 3]; glow(lx, y, 60, 60, c, 0.4 * k); for (let n = 0; n < 5; n++) { const t = now * 1.6 + n * (TAU / 5); ell(lx + Math.cos(t) * 23, y + Math.sin(t) * 9 - 2, 2.6, 2.6); fill(`rgba(${[PINK, ORA, LEAF, LAMP, GOLD][n]},${k})`); } light(lx, y, 8, LAMP, 1);
      }));
      // 看热闹的人越围越多
      for (let n = 0; n < 20; n++) { const [q, r, t] = RND[n + 220], e = n % 2 ? 1 : -1, x = X + e * (36 + q * 82), y = F + 16 + r * 24, c = ramp(s, 1.6 + t * 2.4, 3 + t * 2.4), on = P ? 1 : c; one(lerp(x + e * 150, x, on), y - Math.abs(Math.sin(now * 3 + n)) * 2.4, 4.6, 0.2, on * a); }
      // 后来的人把它写进竹简
      dim(old * a, () => { g.beginPath(); g.rect(274, F - 4, 100, 5); fill('#3a3524'); ink(GOLD, 0.95, 1.1); for (const e of [-1, 1]) seg(324 + e * 44, F + 1, 324 + e * 44, F + 16, GOLD, 0.9, 2.2); one(388, F - 2, 6, 0.3); const W = lerp(4, 78, ramp(s + (P ? 9 : 0), 4.4, 7.2)), n0 = Math.floor(W / 7); for (let n = 0; n < n0; n++) { slip(290 + n * 7, F - 18, 6, 27, 0); for (let m = 0; m < 3; m++) seg(288.6 + n * 7, F - 27 + m * 7.6, 291.4 + n * 7, F - 25.6 + m * 7.6, '20,18,20', 0.95, 1.4); } for (const q of [26, 10]) seg(287, F - q, 287 + n0 * 7, F - q, PALE, 0.8, 0.8); for (const [x, r] of [[284, 4], [290 + n0 * 7, lerp(11, 4, W / 78)]]) { ell(x, F - 18, r, 14.5); fill('#4a4330'); ink(GOLD, 0.95, 1.1); seg(x, F - 30, x, F - 6, GOLD, 0.4, 0.7); } });
      const f = () => F + 56; line(f, L, R, 0.35 + 0.6 * p.pass); if (P) { const x = lerp(-30, 318, ramp(s, 0.2, 6.8)); glow(x, F + 44, 70, 34, GOLD, 0.4); for (let q = x - 18; q > x - 130; q -= 12) { ell(q, F + 61, 2.4, 1.3); fill(`rgba(${GOLD},${0.8 - (x - q) / 180})`); } sage(x, F + 45, 9, now); }
    },
    /** 一条往高处去的长路。先走的人到半路放下包袱，坐下了；孔子走上来，从他身边过去，一直走到看不见 */
    half({ s, now, p, B }) {
      const on = B.p.on ? ramp(s, 0.2, 7.2) : 0, f = (x) => 246 - 96 * cl((x + 60) / 520) ** 1.15 + Math.sin(x * 0.021) * 6, G = 168; sky(1); hills(G, L, R, 1); const pts = []; for (let x = L; x <= R; x += 8) pts.push([x, f(x)]); path([...pts, [R, 700], [L, 700]]); g.closePath(); fill('#141f3b'); for (let n = 1; n < 6; n++) { path(pts.map(([x, y]) => [x, y + 8 + n * n * 3])); ink(PALE, 0.2 - n * 0.03, 0.6); }
      for (const [x, q] of [[-40, 1.2], [-130, 1], [-260, 1.3], [-370, 1], [66, 1.1], [282, 0.9], [346, 0.75], [404, 0.7], [520, 0.8], [640, 0.7], [760, 0.8]]) tree(x, f(x) + 1, q, now); hut(12, f(12) + 2, 1, 0.8); for (const x of [120, 176, 240, 310, 366]) tuft(x, f(x) + 14, 0.9, now, 0.6);
      const mid = 196, k = B.p.on ? 1 : ramp(s, 0.2, 4), X = lerp(30, mid, k), rest = B.p.on ? 1 : ramp(s, 4.2, 5.6), sx = lerp(20, 366, on);
      line(f, L, R, 0.28, 2); line(f, L, B.p.on ? Math.max(mid, sx) : X, 0.95, 3); for (let x = 36; x < X - 10; x += 12) { ell(x, f(x) + 6, 2.2, 1.3); fill(`rgba(${LAMP},0.75)`); }
      // 坐下的人：包袱放在脚边，光也暗了
      const y = f(X), bx = X - lerp(9, 22, rest), by = y - lerp(18, 0, rest); seg(bx - 24, by - 2, bx + 16, by - 11, '196,160,112', 0.95, 2.2); ell(bx, by - 8, 11, 8.5); fill('#33436c'); ink(LAMP, 0.9, 1.1); for (const e of [-1, 1]) { path([[bx, by - 15], [bx + e * 10, by - 18], [bx + e * 9, by - 14]]); g.closePath(); fill('#33436c'); ink(LAMP, 0.9, 1); } seg(bx - 6, by - 12, bx - 8, by - 5, LAMP, 0.45, 0.8); seg(bx + 5, by - 12, bx + 8, by - 6, LAMP, 0.45, 0.8);
      const px = X + 14 * rest, py = y - lerp(12, 7, rest) + 14 * rest; if (rest > 0.02) { ell(px, py + 8, 13, 4); fill(`rgba(43,58,98,${rest})`); ink(PALE, 0.8 * rest, 1); } one(px, py, 7.5, 0.6 * (1 - 0.8 * rest), 1 - 0.3 * rest);
      if (B.p.on) { const Y = f(sx) - 12; glow(sx, Y, 80, 50, GOLD, 0.4); for (let x = 26; x < sx - 14; x += 14) { ell(x, f(x) - 4, 2.2, 1.3); fill(`rgba(${GOLD},0.85)`); } sage(sx, Y, 10, now); }
    },
    /** 深山里的一间草屋：没有人来，他照样耕田、走他的路；镜头退远，群山里只有这一点金光，一直亮着 */
    valley({ s, now, p, B }) {
      const z = lerp(1, 0.36, p.wide), F = 226; sky(1); const day = s / 7.6, u = mod(day * 2 + 0.25, 1), a = Math.sin(Math.PI * u); moon(lerp(24, 376, u), 84 - a * 52, Math.min(1, a * 2.2)); 
      const ridge = (P, base, c, al, m) => { path([[L - 60, 700], ...P.map(([x, h]) => [x, base - h * m]), [R + 60, 700]]); g.closePath(); fill(c); path(P.map(([x, h]) => [x, base - h * m])); ink(PALE, al, 1.2); P.forEach(([x, h], n) => { if (n % 2) for (let q = 0; q < 5; q++) seg(x + 2 + q * 3, base - h * m + 6 + q * 7, x + 9 + q * 4, base - h * m + 17 + q * 7, PALE, al * 0.35, 0.7); }); };
      ridge(FAR, lerp(190, 168, p.wide), '#1c294b', 0.7, 1); ridge(MID, lerp(214, 200, p.wide), '#182341', 0.75, lerp(0.8, 1, p.wide)); glow(200, lerp(F - 20, 226, p.wide), lerp(150, 330, p.wide), lerp(90, 120, p.wide), GOLD, 0.35 + 0.15 * p.wide);
      at(200, lerp(F, 236, p.wide), 0, () => { g.scale(z, z); g.translate(-200, -F);
        g.save(); g.beginPath(); g.ellipse(200, F + 30, 250, 64, 0, 0, TAU); fill('#14203c'); g.restore(); ell(200, F + 30, 250, 64, 0, Math.PI, TAU); ink(PALE, 0.4 * (1 - p.wide), 1);
        for (const [x, q] of [[66, 1.3], [104, 1], [306, 1.1], [344, 1.4], [26, 1], [386, 1]]) tree(x, F + 6, q, now); hut(236, F + 6, 1.3, 1); for (let n = 0; n < 9; n++) millet(76 + n * 13, F + 26 + (n % 2) * 8, B.p.wide ? 0.95 : lerp(0.15, 0.95, ramp(s, 0.2 + n * 0.2, 5 + n * 0.25)), now); 
        const X = 164 + Math.sin(now * 0.5) * 42; line(() => F + 48, 30, 370, 0.95); for (let n = 1; n < 6; n++) { ell(X - Math.cos(now * 0.5) * n * 9, F + 53, 2, 1.2); fill(`rgba(${GOLD},${0.7 - n * 0.12})`); } sage(X, F + 36, lerp(9, 15, p.wide), now); });
      if (p.wide > 0.01) dim(p.wide, () => { ridge(NEAR.map(([x, h]) => [x, h * (0.35 + 0.65 * cl(Math.abs(x - 200) / 170))]), 282, '#111a33', 0.8, 1.25); });
      // 山外的村子，灯亮着，谁也不知道他
      for (const [x, y, q] of [[-90, 262, 0.7], [-160, 268, 0.8], [-250, 262, 0.7], [-340, 268, 0.8], [500, 262, 0.7], [580, 268, 0.8], [680, 262, 0.7], [770, 268, 0.8]]) hut(x, y, q, 0.7); dim(p.wide, () => { for (const [x, y] of [[14, 286], [40, 289], [366, 288], [392, 285]]) hut(x, y, 0.42, 0.8); });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
