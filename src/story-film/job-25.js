// 《约伯记》第 25 章的画面：比勒达只说了五节。乱的星归了位、数不清的天上众军、照到每一家的光、暗下去的月亮和星星、泥土里的一条虫。
// 谁是哪种光见 job-kit.js：比勒达 = 青；一个人 = 蓝白；上帝 = 上面来的暖白光。布景从 job-24.js 的 earth() 来。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, jobProps } from './job-kit.js';
import { CLINE, LAND, LEAF, NIGHT, RN, earth, mod } from './job-24.js';

export const BEATS = [
  { at: '书亚人比勒达回答约伯', set: 'ash', dur: 6, p: {} },
  { at: '在自己的高天上造成和平', set: 'peace', dur: 8, p: {} },
  { at: '他的军队数得清吗', set: 'host', dur: 8, p: {} },
  { at: '他的光不照到谁身上', set: 'shine', dur: 7.5, p: {} },
  { at: '女人所生的人怎么能算洁净', set: 'clean', dur: 8, p: {} },
  { at: '连月亮也不明亮', set: 'moon', dur: 7, p: {} },
  { at: '星星在他眼里', set: 'stars', dur: 7, p: {} },
  { at: '世人不过是虫', set: 'worm', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
// 天上的众军：一团团往远处去的光点，近的大、远的小
const HOST = Array.from({ length: 460 }, (_, n) => { const u = (n + 1) / 460, z = u ** 1.8, x = 200 + (RN[n % 500] - 0.5) * lerp(330, 1500, z), y = lerp(150, -40, z) + (RN[(n * 7 + 13) % 500] - 0.5) * lerp(26, 260, z); return [x, y, lerp(0.7, 3.2, z), u]; });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const { above, circle, glow, ground, house, plane, poor, shape, stage, stars, tent, tree, lampOf } = earth(K);
  return {
    ash({ s, now }) { sky(1); hills(210, L, R, 0.7); circle(now, { who: 3, talk: ramp(s, 0.4, 2) }); },

    // 高天上乱飞的光，一道一道归到自己的轨道上，静下来
    peace({ s, now }) {
      const k = ramp(s, 0.8, 6); sky(0.25); hills(250, L, R, 0.6); ground(254); glow(200, 262, 330, 250, HOLY, 0.2 * k);
      for (let r = 0; r < 6; r++) {
        const rad = 670 + r * 31, N = 26, hy = (x) => 860 - Math.sqrt(rad * rad - (x - 200) ** 2 * 0.55), P = []; for (let x = L; x <= R; x += 20) P.push([x, hy(x)]); path(P); ink(r % 2 ? PALE : GOLD, 0.42 * k, 0.8);
        for (let n = 0; n < N; n++) { const i = r * N + n, hx = L + mod(((n + 0.5 + (RN[i] - 0.5) * 0.7) / N) * (R - L) + now * 1.6 * (r % 2 ? 1 : -1), R - L), W = (t) => [hx + Math.sin(t * 1.3 + i) * 90 + Math.sin(t * 2.9) * 40, 110 + Math.cos(t * 1.1 + i * 2) * 110 + Math.cos(t * 2.3) * 24], t = now * (0.5 + RN[i + 100]) + RN[i + 200] * 9, q = ease(cl(k * 1.35 - RN[i + 240] * 0.35)), [wx, wy] = W(t), [ox, oy] = W(t - 0.16), x = lerp(wx, hx, q), y = lerp(wy, hy(hx), q); if (q < 0.95) seg(lerp(ox, hx, q), lerp(oy, hy(hx), q), x, y, LAMP, 0.55 * (1 - q), 1.3); light(x, y, 1.6 + RN[i + 300] * 2, r % 2 ? LAMP : GOLD, 0.95); }
      }
    },

    // 一队之后还有一队，越来越多，铺满了天
    host({ s, now }) {
      const k = ramp(s, 0.2, 7) ** 1.5; sky(0.15); hills(232, L, R, 0.8); ground(234); glow(200, 150, 260, 120, HOLY, 0.35 * k + 0.1);
      for (const [x, y, r, u] of HOST) { const q = cl((k * 1.06 - u) * 14 + (u < 0.02 ? 1 : 0)); if (q <= 0) continue; if (r > 1.7) light(x, y + Math.sin(now + x) * 0.8, r, u % 0.03 < 0.01 ? GOLD : LAMP, q * 0.95); else { ell(x, y, r, r); fill(`rgba(${LAMP},${0.85 * q})`); } }
      tent(200, 246, 24, 0.7); poor(236, 242, 4.4, now);
    },

    // 光从上面铺下来，山上的帐篷、谷里的屋、墙后面的人，一处一处都亮了
    shine({ s, now }) {
      const k = ramp(s, 0.4, 6), H = 128; sky(0.5); glow(200, -60, 520, 330 * k, HOLY, 0.75 * k); hills(H + 2, L, R, 1); plane(H, '#141c36'); g.fillStyle = `rgba(${HOLY},${0.16 * k})`; g.fillRect(L, H, R - L, 400);
      for (let n = 0; n < 15; n++) { const x = -330 + n * 76; path([[200 + (x - 200) * 0.28 - 5, -140], [200 + (x - 200) * 0.28 + 5, -140], [x + 20, lerp(-140, 300, k)], [x - 20, lerp(-140, 300, k)]]); g.closePath(); const q = g.createLinearGradient(0, -100, 0, 290); q.addColorStop(0, `rgba(${HOLY},.3)`); q.addColorStop(1, `rgba(${HOLY},.03)`); g.fillStyle = q; g.fill(); }
      const S = [[84, 146, 0], [330, 150, 1], [204, 160, 2], [40, 196, 1], [146, 204, 0], [286, 208, 0], [366, 214, 2], [92, 250, 2], [222, 254, 1], [330, 258, 0], [-60, 180, 0], [-150, 220, 1], [-260, 190, 2], [460, 190, 0], [560, 230, 1], [680, 200, 0]];
      for (const [n, [x, y, t]] of S.entries()) { const z = lerp(0.6, 1.15, (y - 140) / 118), on = cl(k * 2.4 - (y - 130) / 95 - (n % 3) * 0.1); if (on > 0) glow(x, y - 8, 54 * z, 34 * z, HOLY, 0.5 * on); if (t === 0) tent(x, y, 21 * z, on); else if (t === 1) house(x, y, 42 * z, 31 * z, { lit: on }); else tree(x, y, 0.85 * z, now); light(x + (t === 1 ? 32 : 29) * z, y - 1, 5 * z, LAMP, lerp(0.28, 1, on)); }
    },

    // 一个人站到光底下：光越亮，照见他身上的灰点越多
    clean({ s, now }) {
      const F = 218, go = ramp(s, 0, 2), k = ramp(s, 1.4, 5.8); sky(0.4); hills(F, L, R, 0.6); ground(F); above(0.5 + 0.5 * k, 200, F + 26); const x = lerp(60, 200, go), y = lerp(F - 8, F - 44, go), r = lerp(9, 27, go);
      glow(x, y, r * 2.4, r * 2.4, LAMP, 0.5); ell(x, y, r, r); const q = g.createRadialGradient(x - r * 0.2, y - r * 0.4, 1, x, y, r); q.addColorStop(0, '#f2f6ff'); q.addColorStop(1, '#a9b9e2'); g.fillStyle = q; g.fill(); ink(LAMP, 1, 1.2);
      g.save(); ell(x, y, r, r); g.clip(); for (let n = 0; n < 54; n++) { const a = RN[n] * TAU, d = Math.sqrt(RN[n + 60]) * r * 0.96, v = cl(k * 1.7 - RN[n + 120]); if (v > 0 && go > 0.8) { ell(x + Math.cos(a) * d, y + Math.sin(a) * d, (1 + RN[n + 180] * 2.8) * v, (0.8 + RN[n + 240] * 1.8) * v, RN[n] * 3); fill(`rgba(66,62,82,${0.72 * v})`); } } g.restore();
      for (let n = 0; n < 34; n++) { const t = mod(now * 0.1 + n / 34, 1); ell(x + (RN[n] - 0.5) * r * 2.6, y + r * 0.6 + t * (F - y + 4), 1.4, 1.4); fill(`rgba(150,150,164,${0.7 * k * (1 - t)})`); }
    },

    // 上面的光一亮，圆圆的月亮就显得暗了
    moon({ s, now }) {
      const k = ramp(s, 1, 5.4), F = 244; sky(1 - 0.7 * k); glow(200, -130, 620, 420, HOLY, 0.95 * k); hills(F, L, R, 0.7); ground(F + 2); const x = 200, y = 132, r = 62; glow(x, y, 190, 190, GOLD, 0.55 * (1 - k)); ell(x, y, r, r); const m = (a, b) => Math.round(lerp(a, b, k)); fill(`rgb(${m(240, 92)},${m(222, 94)},${m(176, 112)})`); ink(k > 0.5 ? '150,150,170' : GOLD, 0.9, 1.4);
      for (const [cx, cy, q] of [[16, -20, 14], [27, 20, 9], [-18, 22, 12], [-22, -20, 8], [2, 2, 6], [-40, 4, 6], [6, 42, 7], [40, -4, 5], [-6, -44, 5]]) { ell(x + cx, y + cy, q, q * 0.92); fill(`rgba(${m(170, 52)},${m(148, 54)},${m(104, 70)},.7)`); ell(x + cx, y + cy, q, q * 0.92, 0, 2.6, 5.2); ink('70,62,60', 0.6, 0.9); }
      poor(60, F + 10, 5, now, 0.9);
    },

    // 猎户、北斗、昴星，一颗一颗蒙上灰
    stars({ s, now }) {
      const k = ramp(s, 0.8, 6); sky(0.4); glow(200, -150, 640, 330, HOLY, 0.7 * k); hills(246, L, R, 0.6); ground(248);
      stars('orion', 92, 130, 1.75, 1 - 0.8 * k, now); stars('bear', 286, 74, 1.7, 1 - 0.8 * k, now); stars('pleiades', 262, 186, 2.1, 1, now); stars('bear', -150, 90, 1.6, 0.3, now); stars('orion', 560, 120, 1.7, 0.3, now);
      const D = [[-17, -30, 92, 130, 1.75], [15, -26, 92, 130, 1.75], [-6, 1, 92, 130, 1.75], [0, -2, 92, 130, 1.75], [6, -5, 92, 130, 1.75], [-13, 30, 92, 130, 1.75], [18, 26, 92, 130, 1.75], [-44, 4, 286, 74, 1.7], [-27, -5, 286, 74, 1.7], [-12, -3, 286, 74, 1.7], [4, 2, 286, 74, 1.7], [9, 17, 286, 74, 1.7], [33, 14, 286, 74, 1.7], [35, -3, 286, 74, 1.7], [-10, 3, 262, 186, 2.1], [-3, -5, 262, 186, 2.1], [3, 3, 262, 186, 2.1], [9, -3, 262, 186, 2.1], [-5, 9, 262, 186, 2.1], [14, 4, 262, 186, 2.1], [2, 11, 262, 186, 2.1]];
      for (const [n, [u, v, x0, y0, z]] of D.entries()) { const q = cl(k * 2 - RN[n]), x = x0 + u * z, y = y0 + v * z; if (q > 0.02) for (let m = 0; m < 6; m++) { const a = m * 1.05 + RN[n + m]; ell(x + Math.cos(a) * 2.6, y + Math.sin(a) * 2.2, 3.1 * q, 2.4 * q, a); fill(`rgba(72,68,86,${0.62 * q})`); } }
    },

    // 泥土剖开：一条小虫在土里慢慢拱，上面是很大的天
    worm({ s, now }) {
      const F = 116, k = ramp(s, 0.4, 7); sky(1); hills(F, L, R, 0.7); g.fillStyle = '#2f2630'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, CLINE, 0.9, 1.6); for (const x of [-300, -190, -80, 34, 70, 330, 372, 470, 590, 720]) for (let m = -3; m <= 3; m++) { shape([[x, F], [x + m * 2, F - 9, x + m * 5 + Math.sin(now + m) * 0.8, F - 17 + Math.abs(m) * 2]]); ink(LEAF, 0.85, 1.2); shape([[x, F], [x + m * 3, F + 9, x + m * 4, F + 17 - Math.abs(m)]]); ink(CLINE, 0.35, 0.8); }
      for (let n = 0; n < 130; n++) { const x = lerp(L, R, RN[n]), y = F + 9 + RN[n + 130] * 170; ell(x, y, 1.6 + RN[n + 260] * 4.6, 1.2 + RN[n + 300] * 2.6, RN[n] * 3); fill(n % 3 ? 'rgba(20,16,26,.6)' : 'rgba(150,120,112,.42)'); }
      const P = (u) => [lerp(-20, 420, u), 184 + Math.sin(u * 8.4) * 24], hd = lerp(0.36, 0.68, k), T = []; for (let u = -0.2; u <= hd; u += 0.01) T.push(P(u)); path(T); ink('18,13,22', 1, 23); path(T); ink(CLINE, 0.25, 25); path(T); ink('18,13,22', 1, 23);
      const len = 0.25 + 0.025 * Math.sin(now * 2.2), N = 30; for (let n = 0; n <= N; n++) { const v = n / N, [x, y] = P(hd - len * (1 - v)), r = 8.4 * Math.min(1, 0.42 + v * 2.2, 0.55 + (1 - v) * 3) * (1 + 0.1 * Math.sin(now * 3 - n * 0.7)); ell(x, y, r, r); fill(n % 2 ? '#c98f8a' : '#b87c7a'); if (n % 2) { g.beginPath(); g.arc(x, y, r, 0.5, 2.6); ink('250,206,196', 0.5, 0.8); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
