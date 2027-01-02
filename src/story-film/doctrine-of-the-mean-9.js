// 《中庸》第 9 章的画面：三件很难的事都有人做得到，最平常的那条路却没人走得到底。
// 道 = 金线；做成难事的人 = 蓝白光，心里亮着金；君主 = 紫光加小冠。均 = 几堆谷子分得一样高；爵禄 = 玉圭、车马、谷子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { RIPE, RND } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';

export const BEATS = [
  { at: '可以治理得公平', set: 'share', dur: 7.5, p: {} },
  { at: '可以推辞不要', set: 'refuse', dur: 8, p: {} },
  { at: '雪亮的刀刃', set: 'blades', dur: 8, p: {} },
  { at: '却没人做得到', set: 'plain', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const H = 128, roadY = (u) => H + 172 * u ** 1.35, roadW = (u) => 3 + 34 * u ** 1.15;
const TUFTS = (() => { const r = seeded(83), out = []; for (let t = 0; t < 3000 && out.length < 150; t++) { const u = 0.05 + r() * 0.95, x = L + r() * (R - L); if (Math.abs(x - 200) < roadW(u) + 10 || (Math.abs(x - 200) < 175 && u > 0.12 && u < 0.62)) continue; if (out.every((o) => Math.hypot(o.x - x, (roadY(o.u) - roadY(u)) * 2) > 22)) out.push({ x, u }); } return out.sort((a, b) => a.u - b.u); })();

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, path, seg, sky } = K;
  const { basket, cart, glow, ground, hall, hut, king, land, one, pot, sword, tree, tuft, village, way } = more(K);
  /** 一堆谷子，底边中点 (x, y)，半宽 w，高 h */
  const heap = (x, y, w, h, a = 1) => { if (h < 0.5) return; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 0.42, y - h * 0.94, x, y - h); g.quadraticCurveTo(x + w * 0.42, y - h * 0.94, x + w, y); g.closePath(); fill(`rgba(150,112,52,${a})`); ink(RIPE, a, 1.3); g.save(); g.clip(); for (let n = 0; n < 46; n++) { const [p, q] = RND[n]; ell(x - w + p * w * 2, y - q * h, 1.2, 0.8); fill(`rgba(${RIPE},${0.8 * a})`); } g.restore(); };
  /** 玉圭：上尖下方、下面钻一个孔的玉片；玉璧：中间有孔的圆玉。底边中点 (x, y) */
  const JADE = '196,220,190', gui = (x, y, h) => { const w = h * 0.19; path([[x - w, y], [x - w, y - h * 0.84], [x, y - h], [x + w, y - h * 0.84], [x + w, y]]); g.closePath(); fill('#6f8a70'); ink(JADE, 1, 1.1); ell(x, y - h * 0.16, h * 0.05, h * 0.05); fill('#1b2747'); ink(JADE, 0.9, 0.7); };
  const bi = (x, y, r) => { g.beginPath(); g.arc(x, y - r, r, 0, TAU); g.arc(x, y - r, r * 0.36, 0, TAU, true); fill('#6f8a70'); ink(JADE, 1, 1.1); for (let n = 0; n < 14; n++) { const t = (n / 14) * TAU; ell(x + Math.cos(t) * r * 0.68, y - r + Math.sin(t) * r * 0.68, 0.9, 0.9); fill(`rgba(${JADE},0.8)`); } };
  return {
    /** 五家门前的谷子，有的堆成山，有的几乎没有；分匀了，一样高 */
    share({ s, now }) {
      const F = 176, k = ramp(s, 1.2, 6); land(F); village(F, now, 235, 0.6); hall(200, F + 2, 1.05); king(200, F - 34, 5.4, now); glow(200, F - 30, 90, 60, GOLD, 0.3 * k);
      const Y = 262, X = [32, 116, 200, 284, 368], H0 = [62, 7, 34, 3, 49], even = 31; X.forEach((x, n) => { hut(x, F + 54, 0.82, 0.12 + 0.8 * (H0[n] > even ? 1 : k)); one(x + 31, F + 60, 4.4, 0.25 + 0.6 * k); });
      X.forEach((x, n) => { const h = lerp(H0[n], even, k); heap(x, Y + 12, 17 + h * 0.32, h); });
      if (k > 0.01 && k < 0.99) for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 60], from = [0, 4, 0, 2][n % 4], to = [1, 3, 3, 1][n % 4], t = (now * 0.5 + a) % 1, x = lerp(X[from], X[to], t), y = lerp(Y + 12 - H0[from] * 0.8, Y + 6, t) - Math.sin(Math.PI * t) * (18 + b * 26); ell(x, y, 1.6 + c * 0.6, 1.6); fill(`rgba(${RIPE},${Math.sin(Math.PI * k)})`); }
      const ln = ramp(s, 5.4, 7.2); if (ln > 0) { const y = Y + 12 - even - 5; seg(200 - 620 * ln, y, 200 + 620 * ln, y, GOLD, 0.25, 6); seg(200 - 620 * ln, y, 200 + 620 * ln, y, GOLD, 0.95, 1.6); }
    },
    /** 玉圭、车马、谷子一样样送到面前；他退了一步，转身回自己的小屋 */
    refuse({ s, now }) {
      const F = 222, come = ramp(s, 0.1, 1.8), go = ramp(s, 3, 7.4), back = ramp(s, 2.6, 4.2); land(F); for (const [x, q] of [[-30, 1], [-140, 1.1], [-250, 0.9], [-360, 1.1], [590, 1], [700, 1.1], [790, 0.9]]) tree(x, F + 2, q, now); hut(44, F + 2, 1.15, 0.15 + 0.85 * go); hall(400, F, 1.35); king(400, F - 42, 7, now);
      const x = 208 + 74 * (1 - come) + 42 * back; cart(x + 74, F + 50, 0.95, 1.2 + (come < 1 ? s * 6 : 0), -x * 0.06); pot(x - 18, F + 26, 30, 1); pot(x + 6, F + 30, 26, 1); heap(x - 6, F + 62, 28, 24); basket(x + 34, F + 28, 11); for (let n = -2; n <= 2; n++) { ell(x + 34 + n * 4, F + 15 - (2 - Math.abs(n)), 3.4, 3); fill(`rgb(${RIPE})`); }
      { const tx = x - 2; g.beginPath(); g.rect(tx - 24, F - 9, 48, 5); fill('#3a3524'); ink(GOLD, 0.95, 1.1); for (const e of [-1, 1]) seg(tx + e * 19, F - 4, tx + e * 19, F + 8, GOLD, 0.9, 2); glow(tx, F - 26, 40, 34, JADE, 0.3); gui(tx - 11, F - 9, 30); bi(tx + 8, F - 9, 11); }
      const px = lerp(lerp(160, 138, back), 82, go), py = F + 14 + Math.sin(now * 5) * (go > 0 && go < 1 ? 1 : 0); for (let q = 158; q > px + 10; q -= 9) { ell(q, F + 23, 2, 1.2); fill(`rgba(${GOLD},0.85)`); } glow(px, py, 50, 44, GOLD, 0.25 + 0.3 * go); one(px, py, 9, 0.5 + 0.5 * go);
    },
    /** 一排剑尖朝天，他一步一步踩着剑尖走过去 */
    blades({ s, now }) {
      const F = 238, N = 7, HT = [112, 96, 122, 104, 126, 100, 118], LEAN = [-0.05, 0.06, -0.03, 0.05, -0.06, 0.03, -0.04], k = cl((s - 0.4) / 6.4) * 6, i = Math.floor(k), t = k - i; land(F); village(F, now, 235, 0.5);
      const top = (n) => (n < 1 ? [-10, F - 12] : [18 + n * 48 + Math.sin(LEAN[n - 1]) * HT[n - 1], F + 6 - HT[n - 1] - 8]);
      for (let n = 1; n <= N; n++) { const x = 18 + n * 48, h = HT[n - 1], on = n === i + (t > 0.85 ? 1 : 0), [tx, ty] = top(n); path([[x - 13, F + 7], [x - 6, F], [x + 5, F - 1], [x + 13, F + 7]]); g.closePath(); fill('#2b3a62'); ink(PALE, 0.85, 1); at(x, F + 1, LEAN[n - 1] - Math.PI / 2, () => sword(h - 5)); const f = 0.35 + 0.65 * Math.max(0, Math.sin(now * 1.6 + n * 1.7)); seg(tx - 8 * f, ty + 14, tx + 8 * f, ty + 14, LAMP, 0.9, 0.9); seg(tx, ty + 14 - 12 * f, tx, ty + 14 + 12 * f, LAMP, 0.9, 0.9); if (on) glow(tx, ty + 12, 40, 40, GOLD, 0.5); }
      const a = top(i), b = top(Math.min(6, i + 1)), j = cl(t * 1.5), x = lerp(a[0], b[0], j), y = lerp(a[1], b[1], j) - Math.sin(Math.PI * j) * (i ? 20 : 44); for (let n = 1; n <= Math.min(5, i); n++) { const [p, q] = top(n), [u, v] = top(n + 1); if (n < i) for (let m = 1; m < 6; m++) { ell(lerp(p, u, m / 6), lerp(q, v, m / 6) - Math.sin((Math.PI * m) / 6) * 20, 1, 1); fill(`rgba(${GOLD},0.6)`); } } one(x, y, 9, 0.9); glow(x, y, 50, 50, GOLD, 0.35);
    },
    /** 又平又直的一条路，什么难处也没有。做成过那三件事的三个人走上去：一个偏左，一个偏右，一个走不下去；路空着，一直通到天边 */
    plain({ s, now }) {
      sky(1); hills(H, L, R, 0.9); ground(H); for (const o of TUFTS) tuft(o.x, roadY(o.u), 0.35 + 0.8 * o.u, now, 0.6); for (const [x, q] of [[70, 0.5], [118, 0.42], [286, 0.42], [338, 0.5], [-30, 0.55], [-150, 0.6], [-290, 0.5], [440, 0.55], [560, 0.6], [710, 0.5]]) hut(x, H + 5, q, 0.6);
      const pts = []; for (let u = 0; u <= 1.02; u += 0.05) pts.push([200, roadY(u), roadW(u)]); const quiet = ramp(s, 6.4, 8.6); glow(200, H + 30, 60 + 60 * quiet, 50, GOLD, 0.25 + 0.3 * quiet); way(pts, 0.6 + 0.4 * quiet);
      // 三条走法：u 从近到远，x 偏出去
      const R3 = [{ t0: 0.2, f: (t) => [200 - 118 * ramp(t, 0.42, 1), lerp(0.92, 0.36, t)], n: 'blade' }, { t0: 1.1, f: (t) => [200 + 118 * ramp(t, 0.42, 1), lerp(0.94, 0.4, t)], n: 'gui' }, { t0: 2.1, f: (t) => [200, lerp(0.95, 0.6, t)], n: 'heap' }];
      R3.forEach(({ t0, f, n }, m) => { const k = ramp(s, t0, t0 + 4.4), off = m < 2 ? ramp(k, 0.55, 0.95) : ramp(k, 0.85, 1), [x, u] = f(k), y = roadY(u), z = 4 + 6 * u;
        for (let t = 0; t < k - 0.06; t += 0.07) { const [a, b] = f(t), on = Math.abs(a - 200) < roadW(b); ell(a + (m - 1) * 5 * b, roadY(b), 2.6 * b, 1.7 * b); fill(`rgba(${on ? GOLD : PALE},0.8)`); }
        // 他做成过的那件难事，还带在身边
        const X = x + (m === 1 ? 20 : -20) * (0.6 + u), q = 0.55 + 0.5 * u; if (n === 'blade') at(X, y + 2, -Math.PI / 2, () => sword(44 * q)); if (n === 'gui') gui(X, y + 2, 26 * q); if (n === 'heap') heap(X, y + 3, 13 * q, 13 * q);
        one(x + (m === 2 ? 5 : 0), y - z, z, 0.9 * (1 - 0.85 * off), 1 - 0.3 * off); });
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
