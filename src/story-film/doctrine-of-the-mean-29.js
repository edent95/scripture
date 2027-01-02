// 《中庸》第 29 章的画面：三件大事做好，走歪的就少了；太古的无从验证、在下的地位不高，百姓都不跟；君子的道经得起六样检验，世世代代有人照着走。
// 君子 = 金光，他的道 = 金线；夏禹 = 土黄、商汤 = 浅绿、文王 = 紫、武王 = 宝蓝，都戴小冠；去世的人只剩一圈光；走歪的 = 红；别人 = 蓝白光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, LEAF, ORA, RED, RIPE, RND, THATCH, mod } from './doctrine-of-the-mean-2.js';
import { law } from './doctrine-of-the-mean-28.js';

const YU = '222,178,110', TANG = '176,214,140', WU = '104,150,255';

export const BEATS = [
  { at: '三件重大的事', set: 'three', dur: 8, p: {} },
  { at: '却已经无从验证', set: 'old', dur: 8, p: {} },
  { at: '地位却不尊贵', set: 'low', dur: 8, p: {} },
  { at: '为根本', set: 'root', dur: 7.5, p: {} },
  { at: '在百姓身上得到验证', set: 'folk', dur: 8, p: {} },
  { at: '三代的圣王对照', set: 'kings', dur: 8, p: {} },
  { at: '不违背天地', set: 'between', dur: 8, p: {} },
  { at: '拿去问鬼神', set: 'ask', dur: 8, p: {} },
  { at: '等上一百代', set: 'ages', dur: 9, p: {} },
  { at: '成为天下人走的路', set: 'path', dur: 8, p: {} },
  { at: '成为天下人的法度', set: 'deed', dur: 8, p: {} },
  { at: '成为天下人的准则', set: 'word', dur: 8, p: {} },
  { at: '离他远的人仰慕他', set: 'near', dur: 8, p: {} },
  { at: '在那里没人讨厌', set: 'days', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { along, basket, bez, crag, dim, dou, ding, glow, ground, home, hut, lake, land, line, measure, millet, note, one, pit, sage, say, sun, table, terrace, torch, tree, tuft, vessels, village, way, wheel } = law(K);
  /** 戴小冠的王，各有各的颜色 */
  const royal = (x, y, r, c, now, a = 1) => { glow(x, y, r * 7, r * 7, c, 0.42 * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), c, a); dim(a, () => { path([[x - r * 1.1, y - r * 1.3], [x - r * 1.1, y - r * 2.1], [x + r * 1.1, y - r * 2.1], [x + r * 1.1, y - r * 1.3]]); g.closePath(); fill('#2c2448'); ink(GOLD, 0.95, 1.1); seg(x - r * 1.8, y - r * 2.2, x + r * 1.8, y - r * 2.2, GOLD, 1, 1.9); for (const e of [-1.6, 1.6]) for (let n = 1; n < 4; n++) { ell(x + e * r, y - r * 2.2 + n * r * 0.34, 0.9, 0.9); fill(`rgb(${GOLD})`); } }); };
  return {
    /** 礼器、量具、竹简三样都亮了；底下的人原来走得东歪西倒，越走越直 */
    three({ s, now }) {
      const F = 142, on = (n) => ramp(s, 0.4 + n * 0.9, 1.6 + n * 0.9), k = ramp(s, 1, 7.6); land(F); village(F, now, 215, 0.6); for (const [x, n] of [[82, 0], [200, 1], [318, 2]]) { glow(x, F - 34, 70, 56, GOLD, 0.7 * on(n)); terrace(x, F + 3, 44, 12, 2); } vessels(82, F - 21, 1.05, 0.5 + 0.5 * on(0)); measure(196, F - 28, 1.05, 0.5 + 0.5 * on(1)); note(318, F - 44, 0.92, on(2));
      for (let n = 0; n < 4; n++) { const X = lerp(-20, 372 - n * 8, cl(k * (1 - n * 0.04))), y0 = 182 + n * 26, f = (x) => y0 + Math.sin(x * 0.085 + n * 2) * 13 * cl((190 - x) / 170); for (let x = L, m = 0; x <= X - 8; x += 10, m++) { ell(x, f(x) + 6 + (m % 2 ? 2.4 : -2.4), 3, 1.7); fill(`rgba(${x < 135 ? RED : GOLD},0.85)`); } one(X, f(X) - 4, 6.8, cl((X - 90) / 100)); }
    },
    /** 太古传下来的竹简，编绳断了，笔画也看不清，一碰就碎；等着看的人一个个转身走了 */
    old({ s, now }) {
      const F = 206, k = ramp(s, 1.4, 5.4), go = ramp(s, 3.6, 7.8); land(F, 0.8); pit(70, F + 3, 1.3, 0.6); pit(338, F + 3, 1.4, 0.8); pit(-110, F + 3, 1.2, 0.7); pit(500, F + 3, 1.3, 0.5); village(F, now, 560, 0.3); for (const x of [30, 118, 290, 372]) tuft(x, F + 6, 1.4, now, 0.6, '150,150,140'); table(200, F - 40, 84, 44);
      for (let n = 0; n < 9; n++) { const [a, b, c] = RND[n + 9], x0 = 200 + (n - 4) * 13, d = ramp(k, 0.1 + a * 0.4, 0.6 + a * 0.4), rot = (b - 0.5) * 1.5 * d, y0 = F - 72; at(x0 + (n - 4) * 9 * d, y0 + 62 * d * d, rot, () => { const h = 56 * (1 - 0.45 * c * d); g.beginPath(); g.rect(-4, -h / 2, 8, h); fill('#7a6440'); ink('170,150,120', 0.9 - 0.3 * d, 1); for (let m = 0; m < 5; m++) seg(-2.4, -18 + m * 9, 2.4, -16 + m * 9 * (m % 2 ? 1 : 0.94), '16,12,10', 0.95 * (1 - 0.8 * ramp(s, 1.6, 4.4)), 1.8); }); for (let m = 0; m < 5; m++) { const t = cl((s - 2.4 - RND[n * 5 + m][0] * 3) / 1.6); if (t > 0 && t < 1) { ell(x0 + (RND[n * 5 + m][1] - 0.5) * 40, y0 + 10 + t * t * 74, 1.8, 1.4); fill(`rgba(170,150,120,${1 - t})`); } } } for (const q of [-16, 14]) { seg(142, F - 72 + q, lerp(258, 160, k), F - 72 + q + 14 * k, '150,100,80', 0.9 * (1 - k), 1.4); } 
      for (let n = 0; n < 8; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x0 = 200 + e * (34 + m * 26), q = ramp(go, m * 0.12, 0.6 + m * 0.12); one(x0 + e * q * (70 + m * 8), F + 44 + (m % 2) * 10, 6.4, 0.55 * (1 - q)); }
    },
    /** 他手里的竹简是亮的，写得很好；可他坐在路边低处，过路的人看一眼，照样往高台那边去了 */
    low({ s, now }) {
      const F = 176; land(F); village(F, now, 215, 0.5); tree(40, F + 2, 1.3, now); terrace(316, F + 3, 78, 16, 3, 1, 36); for (let n = 0; n < 3; n++) glow(316, F - 60, 60, 40, KING, 0.12); line(() => F + 34, L, R, 0.55, 1.8); const X = 112, Y = F + 78; glow(X, Y - 10, 70, 50, GOLD, 0.45); pit(X - 48, Y + 16, 1); for (const e of [-90, 66, 84]) tuft(X + e, Y + 18, 1.3, now); one(X, Y, 8.5, 1); note(X + 34, Y - 4, 0.92, 1); say(X + 10, Y - 10, -0.9, now, 0.7 * (1 - ramp(s, 6, 7.6)), GOLD, 30);
      for (let n = 0; n < 7; n++) { const x = lerp(-30 - n * 34, 356 - n * 42, ramp(s, 0, 7.6)), d = cl(1 - Math.abs(x - 124) / 34); one(x, F + 24 + 9 * d + (n % 2) * 3, 6.4, 0.35 + 0.35 * d); }
    },
    /** 从他自己身上往下长根，扎得很深；有了根，路才从他脚下往两边铺出去 */
    root({ s, now }) {
      const F = 146, k = ramp(s, 0.3, 5), w = ramp(s, 4.6, 7.2) * 640; land(F); village(F, now, 160, 0.5); tree(84, F + 2, 1.2, now); tree(318, F + 2, 1.2, now); { const q = g.createLinearGradient(0, F, 0, 300); q.addColorStop(0, '#33303a'); q.addColorStop(1, '#171b2c'); g.fillStyle = q; g.fillRect(L, F, R - L, 500); } for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 100]; ell(L + a * (R - L), F + 16 + b * 130, 2 + c * 5, 1.5 + c * 3); fill('rgba(130,120,120,0.3)'); }
      const limb = (x, y, t, len, w0, d, n) => { const q = cl(k * 4 - d); if (q <= 0) return; const P = []; for (let m = 0; m <= 8; m++) { const u = (m / 8) * q; P.push([x + Math.sin(t) * len * u + Math.sin(u * 7 + n) * 3, y + Math.cos(t) * len * u]); } path(P); ink(GOLD, 0.24, w0 * 3); path(P); ink('255,216,140', 1, w0); if (q >= 1 && d < 3) { const [ex, ey] = P[8]; for (const e of d ? [-1, 1] : [-1, 0, 1]) limb(ex, ey, t * 0.6 + e * (0.62 - d * 0.06) + 0.1 * Math.sin(n), len * 0.8, w0 * 0.66, d + 1, n * 2 + e + 3); } };
      for (const e of [-1.15, -0.45, 0.35, 1.1]) limb(200, F + 1, e, 46, 3.4, 0, e * 3); glow(200, F + 56, 170 * k, 80 * k, GOLD, 0.4); seg(200 - w, F, 200 + w, F, GOLD, w > 0 ? 1 : 0, 3); glow(200, F - 10, 90, 60, GOLD, 0.5); sage(200, F - 12, 11, now);
    },
    /** 他走出一条路，种田的、挑担的、打鱼的一个个走上来试，走得稳，心里那点金也亮了 */
    folk({ s, now }) {
      const F = 174; land(F); village(F, now, 200, 0.7); hut(66, F + 2, 1.2, 0.9); hut(338, F + 2, 1.2, 0.9); tree(136, F + 2, 1.2, now); tree(270, F + 2, 1.2, now); for (let n = 0; n < 8; n++) millet(166 + n * 10, F + 14, 0.9, now); const f = (x) => F + 58 + Math.sin(x * 0.02) * 7; line(f, L, R, 0.95, 3.2); sage(lerp(330, 356, ramp(s, 0, 7)), f(345) - 13, 10.5, now);
      const W = [[56, 26, 'b'], [104, 92, ''], [160, 30, 'w'], [214, 96, 'b'], [262, 30, '']]; W.forEach(([x, y, w], n) => { const q = ramp(s, 0.4 + n * 1.1, 1.9 + n * 1.1), X = x + 26 * ramp(s, 1.6 + n * 0.8, 7.8), Y = lerp(F + y, f(X) - 9, q); one(X, Y, 7.4, 0.12 + 0.88 * q); if (w === 'b') basket(X + 15, Y + 9, 7); if (w === 'w') seg(X + 10, Y + 10, X + 15, Y - 16, THATCH, 1, 2.4); if (q > 0.9) glow(X, Y, 40, 30, GOLD, 0.5); }); for (const x of [-60, -160, -290, 460, 560, 690]) one(x, f(x) - 9, 7, 0.9);
    },
    /** 夏禹、商汤、文王、武王，走的是同一条线；他把自己的线移上去一比，一点不差，合成一条 */
    kings({ s, now }) {
      const F = 176, k = ramp(s, 2.4, 6), f = (x) => 150 + Math.sin(x * 0.017 + 0.6) * 22, d = lerp(82, 0, k); land(F); { const P = []; for (let x = L; x <= R; x += 8) P.push([x, f(x) + 6]); path([...P, [R, 600], [L, 600]]); g.closePath(); fill('#16203c'); path(P); ink(PALE, 0.4, 1); } pit(40, f(40) + 6, 0.8); hut(128, f(128) + 7, 0.8, 0.9); hut(300, f(300) + 7, 0.95, 0.9); tree(214, f(214) + 7, 0.9, now); tree(368, f(368) + 7, 1, now); village(F - 10, now, 300, 0.5);
      line(f, L, R, 0.9, 2.6); [[68, YU], [160, TANG], [246, KING], [334, WU]].forEach(([x, c], n) => { royal(x, f(x) - 11, 8, c, now, ramp(s, 0.1 + n * 0.45, 0.9 + n * 0.45)); });
      line((x) => f(x) + d, L, R, 0.95, 3); if (k >= 0.98) { glow(200, f(200), 340, 60, GOLD, 0.6 * ramp(s, 6, 7)); line(f, L, R, 1, 4.4); } sage(110, f(110) + d + lerp(-13, 16, k), 10, now);
    },
    /** 他站在天和地中间：上面的星照样转，底下的庄稼照样长，他的光上接天、下接地，什么也没有碍着 */
    between({ s, now }) {
      const F = 218, k = ramp(s, 0.6, 5.6); { const q = g.createLinearGradient(0, -100, 0, 250); q.addColorStop(0, '#060a18'); q.addColorStop(1, '#1b2b50'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } wheel(200, 48, s * 0.16 + now * 0.03, 1, 0.2 + 0.6 * k); hills(F, L, R, 1); ground(F); village(F, now, 215, 0.6); tree(52, F + 2, 1.3, now); tree(350, F + 2, 1.3, now); const Y = F - 56; for (let r = 0; r < 4; r++) for (let n = 0; n < 60; n++) { const x = L + n * 20.8 + r * 6; if (Math.abs(x - 200) > 16) millet(x, F + 16 + r * 17, (0.3 + 0.75 * k) * (0.8 + r * 0.18), now); }
      for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 60], t = mod(now * 0.12 + a, 1), up = n % 2, y = up ? lerp(Y - 12, lerp(Y, 54, k), t) : lerp(Y + 12, lerp(Y, F + 4, k), t); light(200 + (b - 0.5) * (up ? 10 : 18) + Math.sin(t * 6 + n) * 3, y, 1.2 + c, GOLD, 0.9 * Math.sin(Math.PI * t) * k); } glow(200, F, 90 * k, 16 * k, GOLD, 0.8); glow(200, 48, 44 * k, 44 * k, GOLD, 0.5); glow(200, Y, 90, 80, GOLD, 0.55); sage(200, Y, 12, now);
    },
    /** 夜里到庙里去问鬼神：他把竹简供在案上，热气本来飘来飘去，后来笔直往上，梁下全亮了 */
    ask({ s, now }) {
      const F = 206, k = ramp(s, 3, 6.6), a = ramp(s, 0.3, 2.4); land(F, 0.7); village(F, now, 245, 0.2); home(200, F, 168, 144); glow(200, F - 116, 170 * k, 54 * k, GOLD, 0.9 * k); table(200, F - 30, 108, 30); ding(200, F - 31, 40); dou(140, F - 31, 28, 0.8); dou(262, F - 31, 28, 0.8); note(lerp(150, 172, a), lerp(F + 10, F - 52, a), 0.78, 0.4 + 0.6 * k); for (const x of [64, 336]) torch(x, F - 10, now, 1.2);
      for (const e of [-1, 0, 1]) { const P = []; for (let q = 0; q <= 1.001; q += 0.05) P.push([200 + e * 7 + (Math.sin(q * 7 + now * 1.6 + e * 2) * (4 + 14 * q) + 40 * q * q * Math.sin(now * 0.8)) * (1 - k), F - 74 - q * 62]); path(P); ink(k > 0.5 ? '255,226,158' : LAMP, 0.9, 1.8); } sage(200, F + 32, 10.5, now); for (let n = 0; n < 6; n++) one(200 + (n < 3 ? -1 : 1) * (40 + (n % 3) * 30), F + 48, 6, 0.3 + 0.6 * k);
    },
    /** 一代人接着一代人过去，房子换了，树老了；很远以后另一位圣人来，脚下还是这一条线 */
    ages({ s, now }) {
      const F = 192, c = lerp(40, 1240, ramp(s, 0.8, 7.6)), X = (w) => w - c + 160, f = () => F + 40; sky(1); hills(F, L, R, 0.9); ground(F); line(f, L, R, 0.95, 3);
      for (let n = -8; n < 34; n++) { const w = n * 56 + 20, x = X(w); if (x < L - 40 || x > R + 40) continue; const [a, b, q] = RND[n + 40]; if (mod(n, 3) === 0) tree(x, F + 2, 0.8 + a * 0.9, now); else if (n < 6) pit(x, F + 3, 0.9 + b * 0.3, 0.1); else if (n < 14 || mod(n, 2)) hut(x, F + 2, 0.95 + b * 0.25, 0.7); else terrace(x, F + 3, 46, 9, 2, 1, 22); if (w > 60 && w < 1290) { const y = f() - 9 + (n % 2 ? 0 : 22), live = cl(1 - Math.abs(x - 200) / 110); if (live > 0.4) one(x, y, 6, 0.8 * live); else { ring(x, y, 6, LAMP, 0.75, 1.5); ring(x, y, 9.5, LAMP, 0.3, 0.9); } } } sage(X(40), f() - 13, 10.5, now);
      const x2 = X(1330 - 70 * ramp(s, 6, 8.4)); sage(x2, f() - 14, 11, now); glow(x2, f() - 10, 120, 50, GOLD, 0.7 * ramp(s, 7.2, 8.4));
    },
    /** 没有路的荒草地，他走了一遍，留下脚印；后来的人一代一代照着走，就成了大路 */
    path({ s, now }) {
      const H = 120, P = bez(-10, 292, 330, 236, 176, 172, 26).concat(bez(176, 172, 130, 148, 226, H + 2, 20).slice(1)), a = ramp(s, 0.2, 3), k = ramp(s, 3, 7.4), wd = (y) => 1 + 23 * ((y - H) / 170) ** 1.1; sky(1); hills(H, L, R, 1); ground(H); village(H, now, 90, 0.5); hut(238, H + 3, 0.75, 0.9);
      const Q = P.map(([x, y]) => [x, y, Math.max(0.6, wd(Math.max(H, y)) * k)]); if (k > 0) way(Q, 0.8, k); for (let n = 0; n < 230; n++) { const [u, v] = RND[n + 80], x = L + u * (R - L), y = H + 8 + v ** 0.8 * 170; let d = 999; for (const [p, q] of P) d = Math.min(d, Math.hypot(p - x, (q - y) * 1.4)); if (d < (wd(y) + 7) * k) continue; tuft(x, y, 0.5 + 1.3 * v, now, 0.75); }
      const N = Math.floor(a * (P.length - 1)); for (let n = 0; n <= N; n++) { const [x, y] = P[n], z = 0.4 + (y - H) / 90; ell(x + (n % 2 ? 3 : -3) * z, y, 2.8 * z, 1.7 * z); fill(`rgba(255,220,140,${0.95 * (1 - 0.5 * k)})`); } const [x, y] = along(P, a); sage(x, y - 6, 4 + 6 * cl((y - H) / 170), now); for (let n = 0; n < 9; n++) { const q = ramp(s, 3 + n * 0.45, 7.6 + n * 0.5) * (0.92 - n * 0.09); if (q <= 0.01) continue; const [u, v] = along(P, q); one(u, v - 6, 3 + 5 * cl((v - H) / 170), 0.8); }
    },
    /** 他种田，一行一行整整齐齐；两边的人看了，把自己乱糟糟的田也照样种好 */
    deed({ s, now }) {
      const F = 156, a = ramp(s, 0.2, 3), b = ramp(s, 3.2, 7); land(F); village(F, now, 215, 0.7); hut(48, F + 2, 1, 0.8); hut(200, F + 2, 1.1, 1); hut(352, F + 2, 1, 0.8); tree(124, F + 2, 1, now); tree(276, F + 2, 1, now);
      for (const m of [-2, -1, 0, 1, 2, 3]) { const cx = 200 + m * 138; path([[cx - 56, F + 18], [cx + 56, F + 18], [cx + 64, F + 104], [cx - 64, F + 104]]); g.closePath(); fill('#33291f'); ink('196,150,110', 0.8, 1.2); const k = m ? b : a; for (let r = 0; r < 4; r++) for (let n = 0; n < 6; n++) { const [u, v] = RND[r * 6 + n + (m + 2) * 24], tx = cx - 45 + n * 18, ty = F + 36 + r * 20, on = m ? 1 : ramp(a, (r * 6 + n) / 28, (r * 6 + n) / 28 + 0.14); const q = m ? ramp(b, u * 0.4, 0.6 + u * 0.4) : 1; millet(lerp(cx - 50 + u * 100, tx, q), lerp(F + 30 + v * 70, ty, q), (m ? lerp(0.7, 1.05, q) : 1.05) * on, now, m ? (1 - q) * (v - 0.5) * 1.6 : 0); } if (k > 0.6) glow(cx, F + 62, 80, 50, GOLD, 0.4 * ramp(k, 0.6, 1)); }
      const i = Math.min(23, Math.floor(a * 24)), r = Math.floor(i / 6); sage(a < 1 ? 155 + (i % 6) * 18 : 200, a < 1 ? F + 26 + r * 20 : F + 14, 9.5, now); for (const m of [-1, 1]) one(200 + m * 138 + lerp(0, 44 * Math.sin(s * 1.4), b * (1 - ramp(s, 6.8, 7.4))), F + 16 + 40 * b, 7.5, 0.2 + 0.8 * b);
    },
    /** 他说的话记在竹简上，一家传一家；拿不定主意的人对着竹简一看，就知道该怎么做 */
    word({ s, now }) {
      const F = 176, on = (n) => ramp(s, 1.6 + n * 0.75, 3 + n * 0.75); land(F); village(F, now, 215, 0.4); sage(48, F + 48, 11, now); say(52, F + 46, 0, now, 1, GOLD, 60); hut(48, F + 2, 1.1, 0.9); line(() => F + 76, L, R, 0.5, 1.6);
      [0, 1, 2, 3].forEach((n) => { const x = 128 + n * 68, k = on(n); hut(x, F + 2, 1, 0.15 + 0.85 * k); const [a, b] = along(bez(66, F + 44, (66 + x) / 2, F - 8, x + 4, F + 44), k); if (k > 0) note(a, b, lerp(0.3, 0.82, k), k); one(x - 22, F + 62 - 6 * k, 7, 0.1 + 0.9 * k); if (k < 0.5) { const w = Math.sin(now * 3 + n) * 5; for (const e of [-1, 1]) { ell(x - 22 + e * 11 + w, F + 74, 2, 1.2); fill(`rgba(${LAMP},0.6)`); } } }); for (const x of [450, 560, 680, -80, -200]) { note(x, F + 44, 0.8, ramp(s, 4, 7)); one(x - 24, F + 56, 7, 0.8); }
    },
    /** 远处山头上的人望着他这边走过来；身边围着火坐的人，坐了很久也舍不得走 */
    near({ s, now }) {
      const F = 172, k = ramp(s, 0.4, 7); sky(1); hills(F, L, R, 1); ground(F); crag(48, F + 1, 80, 94); crag(356, F + 1, 84, 86); crag(-140, F + 1, 100, 100); crag(560, F + 1, 100, 96); tree(140, F + 2, 0.9, now); tree(262, F + 2, 0.9, now); const Y = F + 56; glow(200, Y, 170, 80, ORA, 0.45); glow(154, Y - 14, 90, 60, GOLD, 0.5);
      for (const [x0, y0, x1, y1] of [[36, F - 88, 96, F + 14], [22, F - 62, 66, F + 26], [66, F - 64, 126, F + 26], [364, F - 60, 300, F + 14], [346, F - 80, 272, F + 26], [384, F - 58, 336, F + 26], [-150, F - 90, 6, F + 24], [566, F - 90, 398, F + 24]]) { const x = lerp(x0, x1, k), y = lerp(y0, y1, k ** 0.8); for (let n = 1; n < 8; n++) { const t = (n / 8) * k; ell(lerp(x0, x1, t), lerp(y0, y1, t ** 0.8) + 6, 1.8, 1.1); fill(`rgba(${LAMP},0.6)`); } one(x, y, 5.4, 0.2 + 0.7 * k); }
      for (const d of [-1, 1]) seg(200 - d * 15, Y + 14, 200 + d * 13, Y + 7, THATCH, 1, 4); torch(197, Y + 14, now, 1.1); for (let n = 0; n < 8; n++) { const t = Math.PI * (-0.12 + (n / 7) * 1.0), q = 58 + 3 * Math.sin(now * 0.9 + n); one(200 + Math.cos(t) * q, Y + 6 + Math.sin(t) * 30, 7, 0.9); } sage(152, Y - 14, 11, now);
    },
    /** 日日夜夜：日头和月亮轮着过去，他在两个村子中间来来回回，那边、这边的灯都为他亮着 */
    days({ s, now }) {
      const F = 200, t = s < 8.4 ? s * 0.42 : 8.5 * 0.42, c = mod(t, 2), day = c < 1, q = mod(t, 1), up = Math.sin(Math.PI * q), k = ramp(s, 0.4, 7.6); sky(day ? 1 - 0.35 * up : 1); if (day) dawn(0.35 + 0.6 * up); const sx = lerp(20, 380, q), sy = 176 - up * 126; hills(F, L, R, 1); if (day) { glow(sx, sy, 130, 110, ORA, 0.8); sun(sx, sy, 19); } else moon(sx, sy, 1); hills(F, L, R, 0.9); ground(F);
      for (const [x, z, d] of [[16, 1, 0], [66, 1.15, 0.1], [112, 0.95, 0.2], [292, 1, 0.3], [338, 1.15, 0.4], [386, 1, 0.5], [-70, 1, 0.5], [-190, 1.1, 0.6], [-320, 1, 0.8], [470, 1, 0.6], [590, 1.1, 0.7], [720, 1, 0.8]]) { const on = ramp(k, d, d + 0.25); glow(x, F - 20, 60, 44, GOLD, 0.5 * on); hut(x, F + 2, z, 0.1 + 0.9 * on); one(x + 6, F + 22, 6, 0.1 + 0.9 * on); } tree(160, F + 2, 1.1, now); tree(244, F + 2, 1.1, now); const x = 200 + Math.sin(s * 1.45) * 118; const h = 5 + 19 * k, top = F + 74 - h; path([[L, F + 76], [L, top], [R, top], [R, F + 76]]); g.closePath(); fill('#3f3126'); ink('206,160,116', 0.95, 1.6); for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n + 50]; ell(L + a * (R - L), F + 73 - b * (h - 4), 1 + c * 2, 0.8 + c); fill('rgba(206,170,130,0.45)'); } for (let n = 0; n < 50; n++) tuft(L + n * 25, top, 0.7 * k, now); sage(x, top - 12, 10.5, now); basket(x + 17, top - 2, 8.5);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
