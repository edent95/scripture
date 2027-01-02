// 《约伯记》第 6 章的画面：约伯回答以利法。画他举的比方：天平上的苦和海沙、扎在身上的箭、有草吃的野驴、旱天断流的溪、白走一趟的商队。
// 谁是哪种光见 job-kit.js：约伯 金，三个朋友 橙、青、淡紫，商队的人 蓝白；死了的只剩一圈。共用画法在 job-3.js。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { FRIENDS, HOLY, RED } from './job-kit.js';
import { CLAY, LEAF, RND, WOOD, jobArt, mod } from './job-3.js';

export const BEATS = [
  { at: '但愿有人把我的愤恨称一称', set: 'scale', dur: 7, p: { load: 1 } },
  { at: '它们现在比海里的沙还重', set: 'scale', dur: 8, p: { load: 1, sand: 1 } },
  { at: '全能者的箭扎在我身上', set: 'arrows', dur: 8, p: {} },
  { at: '野驴有草吃，会叫唤吗', set: 'fodder', dur: 8, p: {} },
  { at: '不加盐能吃吗', set: 'egg', dur: 7, p: {} },
  { at: '把我剪断', set: 'thread', dur: 8, p: {} },
  { at: '在毫不留情的疼痛里还要雀跃', set: 'leap', dur: 7.5, p: {} },
  { at: '我有什么力气，还要等下去', set: 'oil', dur: 8, p: {} },
  { at: '我的肉是铜做的吗', set: 'bronze', dur: 7.5, p: {} },
  { at: '应当得到朋友的慈爱', set: 'pitrope', dur: 7.5, p: {} },
  { at: '像一条时有时无的溪', set: 'wadi', dur: 6.5, p: { water: 1 } },
  { at: '溪水发黑，雪也藏在里面', set: 'wadi', dur: 7, p: { water: 1, ice: 1 } },
  { at: '天一转暖，水就没有了', set: 'wadi', dur: 8, p: { water: 0, ice: 0, heat: 1 } },
  { at: '商队离开了大路', set: 'astray', dur: 8.5, p: {} },
  { at: '提玛的商队张望着', set: 'ridge', dur: 8, p: {} },
  { at: '到了那里，只有难堪', set: 'drybed', dur: 8, p: {} },
  { at: '你们看见可怕的事，就害怕了', set: 'shrink', dur: 7, p: {} },
  { at: '给我一点东西', set: 'untrod', dur: 7.5, p: {} },
  { at: '让我明白，我错在哪里', set: 'trail', dur: 8, p: {} },
  { at: '当作一阵风吗', set: 'wind', dur: 7.5, p: {} },
  { at: '你们连孤儿也会拿来抽签', set: 'lots', dur: 7.5, p: {} },
  { at: '转过脸来看着我', set: 'face', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
START.scale = { load: 0, sand: 0 }; START.wadi = { water: 0, ice: 0, heat: 0 };

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, A = jobArt(K);
  const { above, along, bez, box, camel, cracked, dim, glow, ground, gust, house, land, onager, ox, part, poly, pool, rock, shape, soul, wave } = A;
  /** 沙丘：起伏的一条，h 高低 */
  const dune = (y, h, ph, c, line = CLAY, a = 0.8) => { const P = []; for (let x = L; x <= R; x += 8) P.push([x, y - h * (0.5 + 0.5 * Math.sin(x * 0.013 + ph)) - h * 0.35 * Math.sin(x * 0.031 + ph * 2)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(P); ink(line, a, 1.3); for (let n = 1; n < 4; n++) { path(P.map(([x, q]) => [x, q + n * 6])); ink(line, a * 0.2, 0.7); } return (x) => y - h * (0.5 + 0.5 * Math.sin(x * 0.013 + ph)) - h * 0.35 * Math.sin(x * 0.031 + ph * 2); };
  /** 干河谷：两岸石头，中间一条弯过来的河床。水 water，冰 ice，热 heat */
  const wadi = (now, { water = 0, ice = 0, heat = 0 }) => {
    sky(1 - heat * 0.6); dawn(heat); if (heat > 0.05) A.sun(286, 46, 15, now, heat); hills(136, L, R, 0.9);
    g.fillStyle = heat > 0.5 ? '#3a2c2c' : '#262638'; g.fillRect(L, 136, R - L, 500); seg(L, 136, R, 136, CLAY, 0.6, 1.1);
    const mid = (v) => 200 + Math.sin(v * 4.2 + 0.4) * lerp(26, 60, v), half = (v) => lerp(7, 118, v * v * 0.8 + v * 0.2), Y = (v) => 137 + v * 170, side = (e, k = 1) => Array.from({ length: 26 }, (_, i) => { const v = i / 25; return [mid(v) + e * half(v) * k, Y(v)]; });
    const bed = [...side(-1), ...side(1).reverse()]; path(bed); g.closePath(); fill(heat > 0.05 ? `rgb(${Math.round(lerp(74, 142, heat))},${Math.round(lerp(58, 112, heat))},${Math.round(lerp(52, 88, heat))})` : '#4a3a34'); ink(CLAY, 0.8, 1.2); g.save(); path(bed); g.closePath(); g.clip(); cracked(40, 400, 140, 312, cl(1.2 - water * 1.4) * (heat > 0.3 ? 1.5 : 1), heat > 0.3 ? '58,40,36' : CLAY); for (let n = 0; n < 12; n++) { const [u, v, w] = RND[n + 50]; rock(lerp(60, 380, u), lerp(160, 310, v), 5 + w * 5, 6 + w * 5, '190,170,160', '#5a4a46'); } g.restore();
    if (water > 0.02) { const w = [...side(-1, water * 0.94), ...side(1, water * 0.94).reverse()]; path(w); g.closePath(); fill(`rgb(${Math.round(lerp(46, 12, ice))},${Math.round(lerp(96, 16, ice))},${Math.round(lerp(158, 30, ice))})`); ink(LAMP, 0.95, 1.4); g.save(); path(w); g.closePath(); g.clip(); for (let n = 0; n < 26; n++) { const v = mod(n / 26 + now * 0.05 * (1 - ice), 1), q = half(v); g.beginPath(); g.moveTo(mid(v) - q * 0.8, Y(v)); g.quadraticCurveTo(mid(v), Y(v) + 6 * v + 2, mid(v) + q * 0.8 * RND[n][0], Y(v)); ink(LAMP, 0.6 * (1 - 0.8 * ice), 0.8 + v); }
      for (let n = 0; n < 15; n++) { const [u, z, r] = RND[n + 130], v = 0.12 + z * 0.8, x = mid(v) + (u - 0.5) * 1.5 * half(v), s0 = 8 + 24 * v; if (ice > 0.02) poly([[x - s0, Y(v)], [x - s0 * 0.4, Y(v) - s0 * 0.3], [x + s0 * 0.7, Y(v) - s0 * 0.24], [x + s0, Y(v) + 2], [x + s0 * 0.2, Y(v) + s0 * 0.28]], `rgba(${r > 0.5 ? '232,240,255' : '150,176,214'},${0.9 * ice})`, '246,250,255', ice, 1); } g.restore(); }
    for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const v = 0.06 + n * 0.115, x = mid(v) + e * (half(v) + 5 + 9 * v); rock(x, Y(v) + 5, 5 + 15 * v, 7 + 17 * v, heat > 0.5 ? CLAY : PALE, heat > 0.5 ? '#54423e' : '#2f3a5c'); if (ice > 0.02) { ell(x - 1, Y(v) + 5 - (7 + 17 * v) * 0.93, (4 + 10 * v), 2 + 2.6 * v); fill(`rgba(236,242,255,${ice})`); } }
    if (heat > 0.05) for (let n = 0; n < 16; n++) { const x = 70 + n * 19, t = mod(now * 0.25 + RND[n][0], 1); path(Array.from({ length: 9 }, (_, i) => [x + Math.sin(i * 0.9 + now * 2 + n) * 3, 250 - t * 90 - i * 5])); ink(water > 0.1 ? LAMP : CLAY, heat * 0.5 * Math.sin(Math.PI * t), 1); }
  };
  return {
    scale({ s, now, p }) {
      const F = 214; sky(1); hills(150, L, R, 0.6); pool(152, now, '#17305a', 0.45); // 海边的沙滩，沙一直铺到海里
      const B = []; for (let x = L; x <= R; x += 10) B.push([x, F - 18 + Math.sin(x * 0.02 + now * 0.5) * 3]); path(B); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#574a40'); path(B); ink('236,242,255', 0.8, 1.6); for (let n = 0; n < 340; n++) { const [u, v] = RND[(n * 3) % 500]; ell(lerp(L, R, (u + n * 0.618) % 1), F - 8 + v * 100, 1, 0.8); fill(`rgba(240,214,170,${0.35 + 0.3 * v})`); }
      const tilt = -0.36 * ease(p.load) * (1 - 0.0 * p.sand) + 0.05 * Math.sin(now * 1.2) * (1 - p.load), [Lp, Rp] = A.scale(200, 92, 104, tilt);
      if (p.load > 0.02) { const y = lerp(20, Lp[1] + 7, ease(p.load * 1.3)); rock(Lp[0], y, 24, 32, RED, '#5a2e34'); rock(Lp[0] - 11, y - 25, 13, 17, RED, '#4a2a3a'); rock(Lp[0] + 11, y - 27, 11, 14, '214,150,176', '#4a2a3a'); }
      if (p.sand > 0.02) { const w = 27 * p.sand, h = 40 * p.sand, y = Rp[1] + 6; g.beginPath(); g.moveTo(Rp[0] - w, y - 3); g.quadraticCurveTo(Rp[0] - w * 0.3, y - h * 0.8, Rp[0], y - h); g.quadraticCurveTo(Rp[0] + w * 0.3, y - h * 0.8, Rp[0] + w, y - 3); g.quadraticCurveTo(Rp[0], y + 5, Rp[0] - w, y - 3); g.closePath(); fill('#c9a468'); ink('255,232,180', 1, 1.3); for (let n = 0; n < 30; n++) { const [u, v] = RND[n], d = v * v; ell(Rp[0] + (u - 0.5) * 1.6 * w * (1 - d), y - 4 - d * h * 0.85, 1.1, 0.8); fill('#fff0c8'); } if (s < 7) for (let n = 0; n < 40; n++) { const t = mod(now * 0.9 + RND[n][2], 1); ell(lerp(390, Rp[0], t) + (RND[n][0] - 0.5) * 12, lerp(F, y - h, t) - Math.sin(Math.PI * t) * 92, 1.4, 1.2); fill('#ffe6b0'); } }
      soul(38, F + 24, 9, GOLD, now, { talk: 0.6 });
    },

    arrows({ s, now }) {
      const F = 224; sky(0.7); hills(F - 14, L, R, 0.6); ground(F); glow(320, -20, 240, 160, HOLY, 0.4); const k = ramp(s, 3, 6.5);
      // 箭从上面射下来，扎在灰堆里，围着他；箭上的毒渗进灰里，渗向他。远处还排着一阵一阵的黑影
      for (let r = 0; r < 3; r++) for (let n = 0; n < 40; n++) { const x = L + n * 32 + r * 14, y = F - 8 - r * 13, u = cl(k * 2 - r * 0.3), sw = Math.sin(now * 1.2 + n) * 1.2; if (u > 0) { seg(x, y, x + 3 + sw, y - 46, '120,96,130', 0.95 * u, 2); poly([[x + sw, y - 46], [x + 3.4 + sw, y - 58], [x + 7 + sw, y - 46]], '#3a2c44', '170,130,176', 0.95 * u, 1); } }
      A.heap(200, F - 32, 112, 40); for (const [n, [x, y, rot, d]] of [[112, 216, 1.95, 0.4], [140, 200, 2.05, 1.5], [168, 187, 1.78, 0.9], [236, 187, 2.3, 1.9], [262, 201, 2.0, 1.2], [290, 217, 2.22, 0.6], [222, 214, 1.9, 2.4], [180, 216, 2.2, 2.7]].entries()) { const t = cl((s - d) / 0.45), q = 260 * (1 - t); if (t > 0) { if (t >= 1) { const m = cl((s - d - 0.6) / 2); glow(lerp(x, 200, 0.35 * m), lerp(y, 188, 0.3 * m), 12 + 34 * m, 7 + 13 * m, '150,206,96', 0.75 * m); for (let i = 0; i < 4; i++) { const v = mod(now * 0.3 + i / 4 + n * 0.13, 1), w = v * m; ell(lerp(x, 200, w), lerp(y, 180, w) + 5 * Math.sin(Math.PI * w), 1.7, 1.7); fill(`rgba(176,226,116,${m * Math.sin(Math.PI * v)})`); } } A.arrow(x - Math.cos(rot) * q, y - Math.sin(rot) * q, 60, rot, 1, HOLY); } }
      soul(200, 176, 9, GOLD, now, { a: 1 - 0.3 * k }); glow(200, 176, 30, 28, '168,214,110', 0.5 * k);
    },

    fodder({ s, now }) {
      const F = 160, gone = ramp(s, 3, 4.6); land(F, { day: 0.25, scrub: 0 }); seg(200, F, 200, 320, PALE, 0.25, 1);
      // 左：野驴的草没了，它就叫；右：牛有饲料，一声不响
      for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n], x = lerp(L, 184, u), y = F + 12 + v * 82, h = (12 + w * 8) * (1 - gone); if (h > 1) for (const e of [-1, 0, 1]) seg(x, y, x + e * h * 0.35, y - h, LEAF, 0.95, 1.3); else seg(x, y, x + 3, y, CLAY, 0.5, 1); } cracked(L, 190, F + 6, 300, gone * 0.7);
      onager(96, F + 56, 1.35, now, { eat: 1 - gone, bray: gone }); if (gone > 0.3) for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); g.beginPath(); g.arc(158, F - 24, 8 + t * 34, -1.3, 0.5); ink(CLAY, gone * (1 - t), 1.7); }
      ox(278, F + 56, 1.08, 0); box(330, F + 24, 58, 24, '#4a3a34', WOOD, 1, 1.4); for (let n = 0; n < 16; n++) { const x = 334 + n * 3.4; seg(x, F + 25, x + (RND[n][0] - 0.5) * 12, F + 9 - RND[n][1] * 8, n % 2 ? GOLD : LEAF, 1, 1.4); }
    },

    egg({ s, now }) {
      const F = 176, k = ramp(s, 1, 3), b = ramp(s, 3.2, 6); land(F, { scrub: 0 }); box(L, F + 26, R - L, 400, '#3a2f34', CLAY, 0.9, 1.4); for (let n = 0; n < 9; n++) seg(L, F + 36 + n * 9, R, F + 38 + n * 9, CLAY, 0.16, 0.8);
      // 盘里一摊蛋清，旁边的盐碟是空的；约伯的光退到一边去
      ell(170, F + 22, 78, 20); fill('#5b4334'); ink(CLAY, 1, 1.6); ell(170, F + 19, 64, 14); fill('#3a2a24'); ink(CLAY, 0.8, 1); g.beginPath(); const W = Array.from({ length: 26 }, (_, n) => { const t = n / 26 * TAU, q = (1 + 0.14 * Math.sin(t * 3 + 1) + 0.03 * Math.sin(now * 2 + n)) * k; return [170 + Math.cos(t) * 48 * q, F + 18 + Math.sin(t) * 10 * q]; }); if (k > 0.05) { path(W); g.closePath(); fill('rgba(226,236,250,0.5)'); ink('246,250,255', 1, 1.4); }
      for (const [x, r, e] of [[120, -0.5, 1], [146, 0.6, -1]]) at(x + 6, F + 2 - 20 * (1 - k), r, () => { g.beginPath(); g.moveTo(-11, 0); g.bezierCurveTo(-11, -20, 11, -20, 11, 0); g.lineTo(6, -4); g.lineTo(2, 1); g.lineTo(-3, -4); g.lineTo(-7, 1); g.closePath(); fill('#d9d2c2'); ink('255,250,238', 1, 1.2); void e; });
      ell(276, F + 30, 26, 8); fill('#5b4334'); ink(CLAY, 1, 1.4); ell(276, F + 28.6, 19, 5); fill('#241a18'); ink(CLAY, 0.8, 0.9); soul(lerp(240, 342, b), F - 14 - 10 * b, 10, GOLD, now); if (b > 0.02) { g.setLineDash([3, 6]); seg(248, F - 14, lerp(248, 326, b), F - 22, GOLD, 0.55, 1.3); g.setLineDash([]); }
    },

    thread({ s, now }) {
      const F = 236, cut = ramp(s, 3.2, 3.7), fall = cl((s - 3.7) / 2.2); land(F); above(0.55, 200, F); A.heap(200, F - 22, 80, 24);
      // 一根线从上面垂下来，吊着他；线松开、断了，光落到灰里
      const sw = Math.sin(now * 1.1) * 7 * (1 - cut), y = lerp(150, F - 32, fall * fall); if (cut < 0.5) { g.beginPath(); g.moveTo(200, -200); g.quadraticCurveTo(200 - sw, 40, 200 + sw, y - 9); ink(GOLD, 1, 2); } else { g.beginPath(); g.moveTo(200, -200); g.quadraticCurveTo(200, 20, 200 + Math.sin(now * 1.6) * 4, 68); ink(GOLD, 0.9, 2); for (const e of [-2, 0, 2]) seg(200 + Math.sin(now * 1.6) * 4, 66, 200 + e * 2 + Math.sin(now * 1.6) * 4, 76, GOLD, 0.9, 1); path(Array.from({ length: 14 }, (_, i) => [200 + Math.sin(i * 0.9 + now * (1 - fall)) * (3 + 8 * fall), y - 9 - i * lerp(5, 1.8, fall)])); ink(GOLD, 0.9, 1.8); }
      if (cut > 0 && fall < 0.5) for (let n = 0; n < 8; n++) { const t = n / 8 * TAU, q = 8 + 18 * cut; seg(200 + Math.cos(t) * q * 0.5, 88 + Math.sin(t) * q * 0.5, 200 + Math.cos(t) * q, 88 + Math.sin(t) * q, HOLY, 1 - fall * 2, 1.6); } soul(200 + sw, y, 10, GOLD, now, { a: 1 - 0.4 * fall }); glow(200, y, 50 * (1 - fall), 40, GOLD, 0.4);
    },

    leap({ s, now }) {
      const F = 214; land(F, { clear: 0.6, scrub: 0 }); for (let n = 0; n < 90; n++) { const [u, v, w] = RND[n], t = mod(now * (0.7 + w * 0.5) + v, 1), x = lerp(L, R, u) - t * 40, y = lerp(-70, F + 40 * w, t); seg(x, y, x - 5, y + 15, RED, 0.75, 1.5); if (t > 0.94) seg(x - 9, y + 15, x + 1, y + 15, RED, 0.7, 1.2); } // 疼痛像红雨一样打下来，他还是往前跳，里面那句话一直亮着
      const N = 4, k = cl(s / 7) * N, i = Math.min(N - 1, Math.floor(k)), q = k - i, X = (u) => 44 + u * 78, H = [60, 74, 84, 66]; for (let m = 0; m <= i; m++) { const P = Array.from({ length: 24 }, (_, n) => { const u = n / 23; return [X(m + u), F - 8 - H[m] * 4 * u * (1 - u)]; }); path(part(P, m < i ? 1 : q)); ink(GOLD, 0.75, 1.6); if (m) { ell(X(m), F + 2, 13, 3.4); ink(GOLD, 0.7, 1.2); } }
      const x = X(i + q), y = F - 8 - H[i] * 4 * q * (1 - q); glow(x, y, 54, 50, GOLD, 0.7); soul(x, y, 10, GOLD, now); ell(x, y, 4, 4); fill(`rgb(${HOLY})`);
    },

    oil({ s, now }) {
      const F = 190, k = cl(s / 7); land(F, { scrub: 0 }); K.moon(lerp(30, 372, k), 92 - 62 * Math.sin(Math.PI * lerp(0.12, 0.94, k)), 1); // 月亮从这头走到那头，灯里的油剩一个底，火越来越小
      at(188, F + 26, 0, () => { g.scale(4.2, 4.2); shape([[-15, -7], [-12, 0, -5, 0], [6, 0], [12, 0, 19, -8], [8, -6, -15, -7]]); g.closePath(); fill('#5b4334'); ink(CLAY, 1, 0.5); shape([[-12, -6], [-10, -1.4, -4, -1.4], [5, -1.4], [10, -1.6, 14, -6]]); g.closePath(); fill('#1c1416'); const h = lerp(4, 0.7, k); g.save(); g.clip(); g.fillStyle = '#d9a24a'; g.fillRect(-14, -1.4 - h, 30, 6); g.restore(); seg(-11, -1.4 - h, 11, -1.4 - h, '255,226,158', 0.9, 0.4); seg(4, -2, 17, -8, '236,226,206', 1, 0.7); });
      const f = lerp(1, 0.3, k), fx = 260, fy = F - 10; glow(fx, fy - 14, 120 * f, 110 * f, '244,164,96', 0.7); const w = Math.sin(now * 6) * 2 * f; g.beginPath(); g.moveTo(fx - 8 * f, fy); g.quadraticCurveTo(fx - 12 * f, fy - 24 * f, fx + w, fy - 60 * f); g.quadraticCurveTo(fx + 13 * f, fy - 22 * f, fx + 8 * f, fy); g.closePath(); fill('#ffe2a0'); ink('244,164,96', 1, 1.6); soul(70, F + 14, 9, GOLD, now, { a: 0.45 + 0.55 * f });
    },

    bronze({ s, now }) {
      const F = 214, k = ramp(s, 1, 5.5); land(F, { scrub: 0, clear: 0.7 }); rock(78, F + 14, 52, 104, PALE, '#3a4668'); // 石头和铜都经得起砸，约伯的光却越砸越低
      at(322, F + 14, 0, () => { shape([[-44, 0], [-46, -58, -36, -72], [-40, -82], [40, -82], [36, -72], [46, -58, 44, 0]]); g.closePath(); fill('#8a5a30'); ink('244,190,120', 1, 1.8); ell(0, -82, 40, 9); fill('#4a2e1c'); ink('244,190,120', 1, 1.5); for (const y of [-60, -16]) { g.beginPath(); g.ellipse(0, y, 43, 7, 0, 0.1, Math.PI - 0.1); ink('244,190,120', 0.7, 1.2); } for (const e of [-1, 1]) { g.beginPath(); g.arc(e * 45, -50, 8, 0, TAU); ink('244,190,120', 1, 2.4); } seg(-26, -52, -28, -20, '255,232,190', 0.8, 2.4); });
      const top = [[78, F - 92], [200, F - 2], [322, F - 70]]; for (let n = 0; n < 24; n++) { const [u, v] = RND[n + 60], m = n % 3, t = mod(now * 0.75 + u, 1), [x, y] = top[m], hit = t > 0.7, yy = m === 1 ? lerp(F - 14, F + 2, k) : y; const px = x + (v - 0.5) * (m === 1 ? 20 : 54), dir = v > 0.5 ? 1 : -1; if (!hit) rock(px, lerp(-60, yy, (t / 0.7) ** 1.6), 5, 7, '206,214,236', '#59607f'); else if (m !== 1) { const q = (t - 0.7) / 0.3; rock(px + dir * q * 36, yy - Math.sin(Math.PI * q) * 20 + q * 34, 4, 5, '206,214,236', '#59607f'); } }
      soul(200 + Math.sin(now * 13) * k, lerp(F - 14, F + 14, k), lerp(11, 8, k), GOLD, now, { a: 1 - 0.55 * k }); ell(200, F + 24, 34 * k, 6 * k); ink(GOLD, 0.5 * k, 1.2);
    },

    pitrope({ s, now }) {
      const F = 140, k = ramp(s, 2, 5); land(F, { scrub: 0 }); g.fillStyle = '#2f262e'; g.fillRect(L, F + 1, R - L, 400); seg(L, F, R, F, CLAY, 0.9, 1.4); poly([[146, F - 1], [158, 268], [286, 268], [300, F - 1]], '#070914', null); path([[146, F], [158, 268], [286, 268], [300, F]]); ink(CLAY, 1, 1.6); for (let n = 0; n < 22; n++) { const e = n % 2, y = F + 8 + (n >> 1) * 11; seg(e ? 291 - (y - F) * 0.1 : 149 + (y - F) * 0.1, y, e ? 280 - (y - F) * 0.1 : 160 + (y - F) * 0.1, y + 3, CLAY, 0.5, 1); }
      // 他在坑底；坑边三个朋友，绳子就盘在他们脚边，没有放下来。虚线是本来该垂下来的地方
      g.setLineDash([4, 7]); seg(214, F - 4, 214, lerp(F - 4, 236, k), GOLD, 0.6, 1.7); g.setLineDash([]); K.coil(112, F + 6, 24, 1); path([[132, F + 1], [142, F - 3], [150, F + 1]]); ink(PALE, 0.95, 2.2); FRIENDS.forEach((c, n) => soul([42, 74, 88][n] + 0, [F - 9, F - 12, F - 32][n] + (n === 2 ? 4 : 0), 8, c, now)); soul(222, 254, 9.5, GOLD, now, { a: 0.75, talk: 0.5 });
    },

    wadi({ now, p }) { wadi(now, p); },

    astray({ s, now }) {
      const k = cl(s / 7), dead = ramp(s, 5.8, 8); sky(0.9); dawn(0.35); hills(96, L, R, 0.7); g.fillStyle = '#3d3034'; g.fillRect(L, 96, R - L, 500); for (let r = 0; r < 9; r++) { const y = 108 + r * r * 2.6 + r * 3; path(Array.from({ length: 63 }, (_, i) => [L + i * 20, y + Math.sin(i * 0.5 + r * 1.7) * (2 + r * 0.7)])); ink(CLAY, 0.24, 0.9); }
      // 从高处看：一条大路横着过去；骆驼一匹匹拐下来，走进没有路的地方，光一点点灭了
      path([[L, 126], [90, 126], [200, 122], [R, 116]]); ink('120,98,92', 1, 13); path([[L, 126], [90, 126], [200, 122], [R, 116]]); ink('86,68,68', 1, 10); const P = [...bez(-60, 126, 40, 126, 96, 128, 10), ...bez(96, 128, 190, 140, 176, 196, 14), ...bez(176, 196, 170, 246, 320, 236, 14)]; const D = (u) => along(P, cl(u)); A.steps(P, k, 60, CLAY, 0.6);
      for (let n = 0; n < 6; n++) { const u = k * 1.0 - n * 0.095; if (u <= 0) continue; const [x, y] = D(u), [x2] = D(u + 0.02), z = lerp(0.42, 0.84, cl((y - 120) / 116)); camel(x, y + 4, z, s < 7 ? now * 3 + n : n, { dir: x2 >= x - 0.2 ? 1 : -1, low: dead, a: 1 - 0.55 * dead }); light(x - 8 * z, y - 72 * z, 5.6 * z + 1, LAMP, 1 - dead); ring(x - 8 * z, y - 72 * z, 5.6 * z + 1, LAMP, 0.8 * dead, 1.2); }
    },

    ridge({ s, now }) {
      const k = ramp(s, 0.2, 4), m = ramp(s, 2.6, 6); sky(1); dawn(0.5); const far = dune(140, 20, 0.6, '#3a2f38', PALE, 0.4); void far; // 沙脊上两队人马停下来望；远处闪着一条细细的水光，那是他们盼的
      glow(300, 150, 120 * m, 26 * m, LAMP, 0.7 * m); for (let n = 0; n < 9; n++) { const y = 143 + n * 2.2, w = (56 - n * 4) * m; path(Array.from({ length: 12 }, (_, i) => [300 - w + (i / 11) * w * 2, y + Math.sin(i * 1.1 + now * 2 + n) * 1.1])); ink(LAMP, 0.85 * m * (0.6 + 0.4 * Math.sin(now * 3 + n)), 1.2); }
      const T = dune(238, 46, 2.2, '#4d3c3c'); for (let n = 0; n < 4; n++) { const x = lerp(-90, 128, k) - n * 48; camel(x, T(x) + 3, 0.86, k < 1 ? now * 3.4 + n : n); light(x - 6, T(x) - 62, 6, LAMP, 1); if (n === 0) { g.setLineDash([3, 6]); seg(x + 6, T(x) - 62, lerp(x + 6, 250, m), lerp(T(x) - 62, 150, m), LAMP, 0.6, 1.2); g.setLineDash([]); } } for (let n = 0; n < 3; n++) { const x = 238 + n * 46, y = 274 - n * 3; camel(x, y, 0.92, n, { a: 1 }); light(x - 6, y - 66, 6, '150,206,236', 1); }
    },

    drybed({ s, now }) {
      const k = cl(s / 3.4), lo = ramp(s, 3.2, 5.6); wadi(now, { water: 0, ice: 0, heat: 0.8 }); // 走到了，河床是干的；水袋瘪了，骆驼垂下头，人的光暗下去
      for (const [n, [x0, x, y, z, d]] of [[-60, 62, 226, 1, 1], [-110, 18, 262, 1.15, 1], [470, 330, 232, 1.05, -1], [520, 376, 268, 1.2, -1]].entries()) { const X = lerp(x0, x, ease(k)); camel(X, y, z, k < 1 ? now * 4 + n : n, { dir: d, low: lo }); light(X - d * 6, y - 72 * z, 6.4, LAMP, 1 - 0.55 * lo); } A.skin(176, 200 + 6, 1.5, lerp(0.7, 0.1, lo)); A.skin(228, 226, 1.7, lerp(0.7, 0.1, lo)); for (let n = 0; n < 3; n++) light(168 + n * 34, 262 + (n % 2) * 9, 6.6, LAMP, 1 - 0.55 * lo);
    },

    shrink({ s, now }) { const k = ramp(s, 1.2, 4.6), F = 206; land(F); A.heap(228, F - 28, 96, 36); soul(228, F - 40, 11, GOLD, now); glow(228, F - 30, 90, 60, RED, 0.35 * k); FRIENDS.forEach((c, n) => { const x = lerp(104 + n * 28, 14 + n * 26, k), y = F + 8 + (n % 2) * 14; A.steps([[104 + n * 28, y + 8], [x, y + 8]], k, 9, c, 0.6); soul(x + Math.sin(now * 15 + n) * k, y, 8, c, now, { a: 1 - 0.25 * k }); }); }, // 朋友看见他的样子，一步步往后退

    untrod({ s, now }) {
      const F = 176, k = ramp(s, 0.8, 5.6); land(F, { scrub: 0 }); A.heap(52, F + 6, 54, 24); soul(52, F - 4, 9, GOLD, now); // 朋友家里有粮有银子；从他这里过去的那条路上，一个脚印也没有
      path([[70, F + 24], [130, F + 42], [220, F + 40], [330, F + 30]]); ink('110,96,104', 1, 26); path([[70, F + 24], [130, F + 42], [220, F + 40], [330, F + 30]]); ink('58,52,68', 1, 23); for (let n = 0; n < 40; n++) { const [u, v] = RND[n], x = lerp(92, 262, u); ell(x, F + 34 + Math.sin((x - 96) / 170 * Math.PI) * 8 + (v - 0.5) * 16, 1.2, 0.9); fill(`rgba(${CLAY},0.6)`); } g.setLineDash([4, 6]); const lx = lerp(100, 262, k); seg(lx, F + 22, lx, F + 56, GOLD, 0.0, 1); g.setLineDash([]); glow(lx, F + 40, 34, 22, GOLD, 0.6);
      for (const [n, [x, y]] of [[300, F + 2], [362, F + 22], [312, F + 58]].entries()) { house(x, y, 52, 40, 0.9); light(x - 36, y - 5, 6.6, FRIENDS[n], 1); jar(x + 32, y + 2, 17, 1); K.bale(x + 44, y + 3, 14, 11, 0.95); }
    },

    trail({ s, now }) {
      const F = 92, k = cl(s / 7); land(F, { scrub: 0, hill: 0.7 }); // 他走过的路，一步一步都摊开来照给人看：哪一步错了？
      const P = [...bez(24, 262, 150, 276, 150, 214, 14), ...bez(150, 214, 152, 160, 262, 172, 14), ...bez(262, 172, 356, 180, 330, 122, 14)]; path(P); ink('70,72,100', 0.8, 26); path(P); ink('34,40,64', 1, 23); for (let n = 0; n < 34; n++) { const u = n / 34, [x, y] = along(P, u), [x2, y2] = along(P, u + 0.02), t = Math.atan2(y2 - y, x2 - x), e = n % 2 ? 5 : -5, on = cl((k * 1.05 - u) * 14); ell(x - Math.sin(t) * e, y + Math.cos(t) * e, 4.6, 2.4, t); fill(`rgba(${on > 0.5 ? GOLD : PALE},${0.4 + 0.6 * on})`); }
      const [x, y] = along(P, k); glow(x, y, 62, 50, GOLD, 0.7); A.lamp(x - 6, y - 8, 0.85, 1, now); soul(330, 112, 9, GOLD, now); FRIENDS.forEach((c, n) => soul(48 + n * 25, 140 + (n % 2) * 9, 7.4, c, now));
    },

    wind({ s, now }) {
      const F = 206; land(F, { scrub: 0 }); A.heap(312, F - 22, 80, 30); soul(312, F - 34, 10, GOLD, now, { talk: 0.7 }); gust(now, 60, 250, 0.7, { n: 20, dir: 1, v: 0.5 }); // 他说的话飘过去，朋友一挥就散，跟一阵风一样吹回来
      for (let n = 0; n < 6; n++) { const t = mod(now * 0.2 + n / 6, 1), x = lerp(298, 118, t), y = F - 38 - Math.sin(Math.PI * t) * 46 + (n % 2) * 8, z = 1 - cl((t - 0.62) / 0.38), P = Array.from({ length: 12 }, (_, i) => [x - 18 + i * 3.4 + (1 - z) * i * 5, y + Math.sin(i * 0.9 + n) * (3 + (1 - z) * 10)]); path(P); ink(GOLD, 0.95 * z * cl(t * 8), 2.6); for (let q = 0; q < 7; q++) if (z < 0.9) { ell(x + (RND[q + n * 7][0] - 0.1) * 90 * (1 - z), y + (RND[q + n * 7][1] - 0.5) * 60 * (1 - z), 1.4, 1.2); fill(`rgba(${GOLD},${0.9 * z})`); } } FRIENDS.forEach((c, n) => soul(36 + n * 32, F + 2 + (n % 2) * 11, 8, c, now));
    },

    lots({ s, now }) {
      const F = 160, k = ramp(s, 1, 2.6), q = ramp(s, 3.4, 6); land(F, { scrub: 0 }); ell(140, F + 58, 92, 26); fill('#3a3140'); ink(CLAY, 0.95, 1.4); for (let n = 0; n < 9; n++) { const t = n / 9 * TAU; seg(140 + Math.cos(t) * 92, F + 58 + Math.sin(t) * 26, 140 + Math.cos(t) * 99, F + 58 + Math.sin(t) * 29, CLAY, 0.8, 1); } // 左：一块布上掷着签石，那个没有父母的孩子就在中间；右：拿银块称一个朋友
      light(140, F + 48, 5.4, LAMP, 0.95); for (let n = 0; n < 9; n++) { const t = n / 9 * TAU + 0.4, d = 34 + RND[n][0] * 34, u = cl(k * 1.5 - n * 0.05), x = lerp(70, 140 + Math.cos(t) * d, u), y = lerp(F - 10, F + 58 + Math.sin(t) * d * 0.28, u) - Math.sin(Math.PI * u) * 40; if (u > 0) at(x, y, u * 5 + n, () => poly([[-5, -3], [2, -5], [6, 0], [1, 5], [-5, 3]], n % 2 ? '#d9cfb8' : '#4a4656', '246,240,224', 1, 1)); }
      const [a, b] = A.scale(312, F - 48, 48, lerp(-0.22, 0.12, q)); soul(a[0], a[1] - 8, 7.6, GOLD, now); for (let n = 0; n < 5; n++) { const u = cl(q * 2 - n * 0.22); if (u > 0) box(b[0] - 11 + (n % 3) * 8 + (n > 2 ? 4 : 0), lerp(b[1] - 60, b[1] - 5 - (n > 2 ? 5 : 0), u), 8, 5, '#aab4cc', '244,248,255', 1, 1); }
      FRIENDS.forEach((c, n) => soul([24, 236, 372][n], [F + 26, F + 34, F + 42][n], 8, c, now));
    },

    face({ s, now }) { const k = ramp(s, 0.8, 4.4), F = 202; land(F, { day: 0.2 * k }); A.heap(200, F - 28, 90, 36); glow(200, F - 42, 110 * k, 90 * k, GOLD, 0.6); soul(200, F - 40, 12, GOLD, now, { talk: 0.5 }); FRIENDS.forEach((c, n) => { const x1 = [82, 306, 118][n], y1 = [F + 6, F + 6, F + 36][n], x0 = [-20, 420, 10][n], x = lerp(x0, x1, k), y = lerp(F + 10, y1, k); soul(x, y, 8.6, c, now); wave(x + (n === 1 ? -10 : 10), y - 4, 200 + (n === 1 ? 16 : -16), F - 38, now, c, 0.75, ramp(s, 3.6, 6), 1.4); }); }, // 三点光转回来，都朝着他
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
