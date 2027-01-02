// 《约伯记》第 9 章的画面：约伯回答比勒达。灰堆那一场只在开头；其余画他说的：挪动的山、摇晃的地柱、封住的星、大熊座与猎户座、跑信的人、芦苇船、泥坑、没有仲裁的人。
// 谁是哪种光见 job-kit.js：约伯 = 金，别的人 = 蓝白，恶人与灾祸 = 红；上帝只是上面来的光或经过的一阵光，没有轮廓。共用画法在 job-8.js 的 art()。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { ELIPHAZ, HOLY, RED } from './job-kit.js';
import { CLAY, GREEN, RND, STRAW, WATER, art, mod } from './job-8.js';

export const BEATS = [
  { at: '现在轮到约伯回答', set: 'sit', dur: 6, p: {} },
  { at: '一千句里连一句也答不上来', set: 'thousand', dur: 7.5, p: {} },
  { at: '他挪动大山', set: 'mountain', dur: 8, p: {} },
  { at: '地的柱子都摇晃起来', set: 'pillars', dur: 7.5, p: {} },
  { at: '他又把众星封住', set: 'seal', dur: 8, p: {} },
  { at: '踩在海的浪峰上', set: 'spread', dur: 8, p: {} },
  { at: '他造了大熊座', set: 'made', dur: 8, p: {} },
  { at: '他从我身边经过', set: 'pass', dur: 7.5, p: {} },
  { at: '他要夺走', set: 'snatch', dur: 8, p: {} },
  { at: '拉哈伯的帮手都屈身在他底下', set: 'rahab', dur: 7.5, p: {} },
  { at: '我只能向审判我的那一位求怜悯', set: 'plead', dur: 8, p: {} },
  { at: '他用暴风打伤我', set: 'storm', dur: 7, p: {} },
  { at: '倒用苦楚把我灌饱', set: 'bitter', dur: 7.5, p: {} },
  { at: '我自己的口也会定我有罪', set: 'mouth', dur: 8, p: {} },
  { at: '他都一同灭绝', set: 'alike', dur: 8, p: {} },
  { at: '灾祸像鞭子', set: 'lash', dur: 7, p: {} },
  { at: '他蒙住地上审判官的脸', set: 'judges', dur: 8, p: {} },
  { at: '我的日子比跑信的人还快', set: 'runner', dur: 8, p: {} },
  { at: '像芦苇编的船', set: 'boat', dur: 7.5, p: {} },
  { at: '我还是害怕我的一切痛苦', set: 'cheer', dur: 8, p: {} },
  { at: '就算我用雪水洗身', set: 'wash', dur: 7, p: { mud: 0 } },
  { at: '你还是会把我浸到泥坑里', set: 'wash', dur: 7.5, p: { mud: 1 } },
  { at: '我们中间没有仲裁的人', set: 'arbiter', dur: 8, p: {} },
  { at: '愿他把他的棍子从我身上拿开', set: 'rod', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), wash: { mud: 0 } };

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, seg, sky, water } = K;
  const { above, along, bez, body, circle, dim, eagle, field, glow, ground, heap, house, part, plain, rock, shape, sheep, soul, stars, tent, tree, tuft } = art(K);
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01) { path(part(P, k)); ink(c, a, w); } };
  /** 一座山：底边中点 (0, 0)，带雪顶与排线 */
  const mount = (w, h, c = '#1f2b4e', snow = 1) => { const T = [[-w, 0], [-w * 0.62, -h * 0.42], [-w * 0.4, -h * 0.5], [-w * 0.08, -h], [w * 0.14, -h * 0.86], [w * 0.42, -h * 0.46], [w * 0.66, -h * 0.36], [w, 0]]; path(T); g.closePath(); fill(c); ink(PALE, 0.95, 1.4); path([[-w * 0.08, -h], [w * 0.02, -h * 0.62], [-w * 0.1, -h * 0.34], [w * 0.04, 0]]); ink(PALE, 0.5, 1); for (let n = 0; n < 9; n++) { const u = 0.1 + n * 0.1; seg(w * (0.04 + u * 0.1), -h * (0.92 - u * 0.86), w * (0.1 + u * 0.72), -h * (0.72 - u * 0.72), PALE, 0.26, 0.7); } if (snow) { path([[-w * 0.24, -h * 0.75], [-w * 0.08, -h], [w * 0.14, -h * 0.86], [w * 0.24, -h * 0.72], [w * 0.13, -h * 0.76], [w * 0.05, -h * 0.66], [-w * 0.05, -h * 0.78], [-w * 0.14, -h * 0.67]]); g.closePath(); fill('#c4d0ee'); ink(LAMP, 1, 0.9); } };
  /** 海怪的一节身子：拱出水面的弧，带鳞和背鳍；head 有头的一节 */
  const coil = (x, y, w, h, c = '#29506a') => { if (h < 1) return; body([[x - w, y + 10], [x - w * 0.9, y - h * 1.25, x, y - h], [x + w * 0.9, y - h * 1.25, x + w, y + 10], [x + w * 0.58, y + 10], [x + w * 0.5, y - h * 0.5, x, y - h * 0.46], [x - w * 0.5, y - h * 0.5, x - w * 0.58, y + 10]], c, WATER, 0.95, 1.3); for (let n = -3; n <= 3; n++) { const q = n / 4.2, v = y - h * (1.06 - q * q * 0.8); path([[x + q * w - 4, v + 2], [x + q * w + 1, v - 8], [x + q * w + 6, v + 2]]); ink(WATER, 0.9, 1.1); g.beginPath(); g.arc(x + q * w * 0.86, v + h * 0.25, 4, 0.2, 2.9); ink(WATER, 0.6, 0.9); } };
  const serpent = (x, y, k, f, up) => at(x, y, 0, () => { g.scale(k * f, k); const h = 74 * up, hx = lerp(34, 16, up); g.save(); g.beginPath(); g.rect(-90, -160, 200, 170); g.clip(); body([[-16, 14], [-24, -h * 0.5, 0, -h], [10, -h - 12, hx + 6, -h - 2 + (1 - up) * 14], [hx + 22, -h + 4 + (1 - up) * 16], [hx + 20, -h + 11 + (1 - up) * 16], [hx, -h + 13 + (1 - up) * 14, 8, -h + 14], [0, -h * 0.4, 12, 14]], '#29506a', WATER, 1, 1.4); for (let n = 1; n < 6; n++) { const v = -h * (n / 6.5); path([[-15 + n * 1.6, v + 4], [-24 + n * 2, v - 4], [-13 + n * 2, v - 6]]); ink(WATER, 0.9, 1.1); g.beginPath(); g.arc(-4 + n * 0.6, v, 4, 0.1, 2.8); ink(WATER, 0.55, 0.9); } seg(hx - 2, -h - 2 + (1 - up) * 10, hx + 4, -h - 1 + (1 - up) * 10, GOLD, 1, 1.8); g.restore(); });
  return {
    sit({ s, now }) { plain(214, now); circle(now, { who: s > 1.6 ? 1 : 0, talk: ramp(s, 1.6, 3) }); },

    thousand({ s, now }) {
      // 上面落下来的话像雨一样多；下面一点金光只送得出一句，还没到半路就断了
      const F = 226, k = ramp(s, 0.2, 3), up = ramp(s, 2.6, 4.6), off = ramp(s, 5, 6.6); plain(F, now); above(0.75 * k, 200, F);
      for (let n = 0; n < 230; n++) { const [u, v] = RND[n], w = RND[(n + 90) % 400][0], t = mod(now * 0.1 + v, 1), x = 200 + (u - 0.5) * (130 + t * 250), y = -60 + t * 282; if (y > F - 4 || w > k) continue; const a = Math.min(1, t * 4) * 0.95; seg(x, y, x + (x - 200) * 0.022, y + 7, n % 5 ? HOLY : GOLD, a, 1.4); }
      heap(200, 199, 62, 26); soul(200, 190, 6, GOLD, now); const y = lerp(184, 138, up); seg(200, 184, 200, y, GOLD, 1 - off, 2.4); light(200, y + off * 40, 2.8, GOLD, 1 - off);
    },

    mountain({ s, now }) {
      // 山先被挪开，山脚的树和小屋跟着走，还没觉出来；接着整座翻过来，尖朝下
      const F = 196, go = ramp(s, 0.6, 3.4), tip = ramp(s, 3.8, 6.4), sh = Math.sin(now * 30) * (tip > 0.02 && tip < 0.98 ? 1.6 : 0); sky(0.9); hills(F, L, R, 0.8); above(0.25 + 0.45 * tip, 236, F);
      for (const [x, w, h] of [[-300, 110, 104], [-120, 96, 86], [500, 104, 96], [690, 120, 108]]) at(x, F + 3, 0, () => mount(w, h)); ground(F);
      ell(120, F + 13, 74, 8); fill('#070b18'); ink(CLAY, 0.9 * go, 1.3); for (let n = 0; n < 18; n++) { const [u, v] = RND[n]; ell(120 + (u - 0.5) * 160 * 1.05, F + 14 + v * 14, 3.2, 2.2); fill(`rgba(110,92,92,${go})`); }
      const X = lerp(120, 236, go); at(X, F + 10 - Math.sin(Math.PI * tip) * 42 - tip * 6 + sh, tip * 2.86, () => { g.translate(0, tip * 100); mount(84, 118); tree(-46, -2, 0.42, now); tree(40, -2, 0.36, now); });
      if (tip > 0.4) for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 50], t = ramp(tip, 0.4 + v * 0.3, 1), a = Math.PI * (1.02 + u * 0.96), d = t * (56 + w * 62); at(X + Math.cos(a) * d, F + 12 + Math.sin(a) * d * 0.45 * (1 - t * 0.7), u * 6, () => { path([[-3, -2], [3, -3], [4, 2], [-2, 3]]); g.closePath(); fill('#4a4f6a'); ink(PALE, 0.8, 0.7); }); }
      if (tip > 0.3) for (let n = 0; n < 7; n++) { const e = n - 3; path([[X + e * 13, F + 10], [X + e * 20, F + 17], [X + e * 23, F + 21], [X + e * 33, F + 28]]); ink('122,116,146', tip * 0.9, 1.3); }
    },

    pillars({ s, now }) {
      // 切开看：大地是一块板，架在柱子上。整块滑离原处，柱子歪了，屋子里的灯乱晃
      const k = ramp(s, 1, 2.6), q = k * (0.55 + 0.45 * Math.sin(now * 3.1)), dx = lerp(0, 34, ramp(s, 1, 6)) + Math.sin(now * 8) * 2 * k, F = 122; sky(0.8); g.fillStyle = '#05080f'; g.fillRect(L, 240, R - L, 300); seg(L, 240, R, 240, PALE, 0.5, 1.1);
      for (let n = -5; n < 11; n++) { const x = 10 + n * 76, t = q * 0.13 * (n % 2 ? 1 : 0.7) + 0.05 * k; path([[x - 11, 240], [x - 10 + dx * 0.75 + t * 60, F + 32], [x + 10 + dx * 0.75 + t * 60, F + 32], [x + 11, 240]]); g.closePath(); fill('#2a3354'); ink(PALE, 0.95, 1.3); for (let m = 1; m < 7; m++) { const v = m / 7; seg(x - 10.6 + (dx * 0.75 + t * 60) * v, 240 - 86 * v, x + 10.6 + (dx * 0.75 + t * 60) * v, 240 - 86 * v, PALE, 0.35, 0.8); } if (k > 0.3) { path([[x - 4 + dx * 0.3, 212], [x + 3 + dx * 0.35, 200], [x - 3 + dx * 0.42, 190], [x + 4 + dx * 0.5, 178]]); ink('5,8,18', k, 1.6); } for (let m = 0; m < 3; m++) { const f = mod(now * 0.7 + m / 3 + n * 0.17, 1); ell(x + dx + m * 5 - 5, F + 36 + f * 80, 1.6, 1.6); fill(`rgba(${CLAY},${0.8 * k * (1 - f)})`); } }
      at(200 + dx, F + 10, q * 0.022 - 0.01 * k, () => { const top = [[-660, 24], [-660, -8]]; for (let x = -660; x <= 660; x += 20) top.push([x, -9 + Math.sin(x * 0.05) * 2]); top.push([660, 24]); path(top); g.closePath(); fill('#2c2836'); ink(CLAY, 0.95, 1.5); for (let n = 0; n < 60; n++) { const [u, v] = RND[n + 60]; ell(-650 + u * 1300, -2 + v * 22, 1.6, 1); fill(`rgba(${CLAY},0.45)`); }
        for (const [n, [x, z]] of [[-138, 0.72], [-88, 0.9], [78, 0.95], [140, 0.72], [-270, 0.9], [-420, 0.8], [260, 0.9], [420, 0.8], [560, 0.9]].entries()) at(x, -8, q * 0.12 * (n % 2 ? 1 : -1), () => house(0, 0, z, 0.6 + 0.4 * Math.sin(now * 9 + n))); at(0, -8, q * 0.16, () => tree(0, 0, 1.3, now)); for (const [n, x] of [-34, 32, 48].entries()) light(x + Math.sin(now * 6 + n) * 3 * k, -13, 4, n ? LAMP : GOLD, 1); });
    },

    seal({ s, now }) {
      // 山后面刚要发白，又沉下去；天上的大星一颗颗被封上，只剩暗的圈
      const F = 206, up = ramp(s, 0, 1.8) * (1 - ramp(s, 2.2, 4)), k = ramp(s, 3.4, 7.4); const q = g.createLinearGradient(0, -100, 0, 250); q.addColorStop(0, '#060a17'); q.addColorStop(1, '#131c36'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100);
      glow(200, F + 4, 250, 120, '236,170,100', 0.85 * up); g.save(); g.beginPath(); g.rect(L, -400, R - L, 400 + F); g.clip(); ell(200, F + 20 - up * 12, 24, 24); fill(`rgba(255,220,150,${up})`); g.restore();
      for (let n = 0; n < 64; n++) { const [u, v, w] = RND[n + 20], x = n < 30 ? 30 + u * 340 : L + u * (R - L), y = (n < 30 ? 22 : -60) + v * (n < 30 ? 140 : 220), r = 1.6 + w * 1.5, on = cl(k * 1.35 - RND[n + 90][0]) * 4; if (y > F - 26) continue; const c = cl(on); light(x, y, r, LAMP, 1 - c); if (c < 0.95) { const z = r * 3.4 * (1 - c); seg(x - z, y, x + z, y, LAMP, 0.8, 0.8); seg(x, y - z, x, y + z, LAMP, 0.8, 0.8); } if (c > 0.02) { ell(x, y, r + 1.6, r + 1.6); fill(`rgba(16,22,42,${c})`); ink('120,132,170', 0.8 * c, 1); seg(x - r, y - r * 0.6, x + r, y + r * 0.6, '120,132,170', 0.6 * c, 0.8); } }
      hills(F, L, R, 1); ground(F); house(110, F + 6, 0.9, 1); house(176, F + 9, 0.7, 1); tree(270, F + 5, 1.2, now); light(222, F + 4, 5, GOLD, 1); light(236, F + 9, 4.4, LAMP, 0.9);
    },

    spread({ s, now }) {
      // 天像一幅大布从左往右铺开，布上带着星；浪峰上一步一步亮过去，没有人形
      const k = ramp(s, 0.2, 4), F = 176, X = lerp(-120, 640, k); g.fillStyle = '#04060d'; g.fillRect(L, -400, R - L, 1100); g.save(); g.beginPath(); g.moveTo(L, -420); g.lineTo(X + 40, -420); for (let y = -420; y <= F + 36; y += 8) g.lineTo(X + Math.sin(y * 0.045 + now) * 9 - (y - 60) * 0.12, y); g.lineTo(L, F + 36); g.closePath(); g.save(); g.clip(); sky(1); for (let n = 0; n < 60; n++) { const [u, v, w] = RND[n + 210]; light(L + u * (R - L), -50 + v * 212, 0.9 + w * 1.6, n % 6 ? LAMP : GOLD, 0.95); } for (let n = -7; n < 13; n++) { path(Array.from({ length: 22 }, (_, m) => [n * 62 + Math.sin(m * 0.6 + n) * 5, -80 + m * 13])); ink(PALE, 0.13, 1.6); } g.restore(); g.restore();
      if (k < 0.98) { path(Array.from({ length: 60 }, (_, m) => { const y = -120 + m * 5; return [X + Math.sin(y * 0.045 + now) * 9 - (y - 60) * 0.12, y]; })); ink(GOLD, 0.95, 2); path(Array.from({ length: 60 }, (_, m) => { const y = -120 + m * 5; return [X + 8 + Math.sin(y * 0.045 + now + 0.5) * 9 - (y - 60) * 0.12, y]; })); ink(PALE, 0.7, 1.1); }
      const T = [[42, 172], [106, 166], [168, 172], [232, 164], [296, 170], [356, 163], [470, 168], [580, 164]], st = ramp(s, 3.6, 7.4) * 7.2; water(0, 1, 0.42, F + 12);
      T.forEach(([x], n) => { const a = cl(st - n) * (0.55 + 0.45 * Math.min(1, 1 / (1 + Math.max(0, st - n - 1) * 0.5))), y = K.sea(x, 2, 0.42, F + 12); glow(x, y, 34, 15, HOLY, 1.1 * a); ell(x, y, 14, 3.4); ink(HOLY, a, 1.7); ell(x, y + 1, 24, 6.4); ink(HOLY, 0.55 * a, 1.1); }); water(3, 6, 0.42, F + 12);
    },

    made({ s, now }) {
      // 一个一个星座点起来、连上：大熊座、猎户座、昴星团，再到南边天空低处的深处
      const F = 236, k = (n) => ramp(s, 0.5 + n * 1.5, 1.9 + n * 1.5); sky(0.55); glow(200, 232, 210, 66, '150,170,232', 0.55 * k(3)); body([[60, F], [96, 176, 200, 172], [304, 176, 340, F]], 'rgba(10,14,32,0.65)', PALE, 0.35 * k(3), 1); for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 200], x = 88 + u * 224, y = 190 + v * 38; if (((x - 200) / 122) ** 2 + ((y - F) / 60) ** 2 < 0.92) light(x, y, 0.9 + w * 1.1, n % 3 ? LAMP : HOLY, cl(k(3) * 2 - w)); }
      dim(k(0) * 0.9 + 0.1, () => stars('bear', 104, 66, 1.35, k(0), now)); dim(k(1) * 0.9 + 0.1, () => stars('orion', 290, 122, 1.35, k(1), now)); dim(k(2) * 0.9 + 0.1, () => stars('pleiades', 206, 104, 1.3, k(2), now)); glow(206, 106, 30, 26, '150,180,250', 0.4 * k(2)); hills(F, L, R, 1); ground(F); light(200, F + 6, 4.6, GOLD, 1);
    },

    pass({ s, now }) {
      // 一阵没有形状的亮从左边来，从他身边过去，草一路伏下；他还停在原处，什么也没看见
      const F = 206, k = cl(s / 6.4), X = lerp(-60, 372, k), a = Math.sin(Math.PI * cl(k * 0.7 + 0.08)); plain(F, now); glow(X, F - 58, 74, 104, HOLY, 0.62 * a); glow(X - 40, F - 40, 90, 60, HOLY, 0.3 * a);
      for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 10], y = F - 128 + v * 126, x = X - 40 - u * 130; path(Array.from({ length: 12 }, (_, m) => [x + m * 6, y + Math.sin(m * 0.5 + n + now * 2) * 3])); ink(HOLY, 0.45 * a * (1 - u * 0.6), 1); }
      heap(206, 188, 60, 25); soul(206, 179, 6.4, GOLD, now); for (let n = 0; n < 150; n++) { const x = L + n * 8.3, y = F + 4 + RND[n][1] * 26, d = X - x, b = d > -26 ? (d < 200 ? 1 : 0.55) : 0; for (const e of [-1, 0, 1]) { shape([[x + e * 2, y], [x + e * 2 + b * 7, y - 9, x + e * 4 + b * 20 + Math.sin(now * 2 + n) * 0.8, y - 15 + b * 9]]); ink(b > 0.9 && a > 0.2 ? '214,220,170' : GREEN, 0.85, 1.2); } }
    },

    snatch({ s, now }) {
      // 羊群、帐篷被一股风卷上天去；几点光牵着绳子往回拉，绳子一根根断了
      const F = 200, k = ramp(s, 1, 6.4), br = ramp(s, 4.4, 5.6); plain(F, now); above(0.4 * k, 246, F); const at2 = (n, x0, y0) => { const t = cl(k * 1.35 - n * 0.045), a = n * 1.3 + t * 5; return [lerp(x0, 246 + Math.cos(a) * (62 - t * 20), t), lerp(y0, 30 + n * 12.5, t) + Math.sin(a) * 9 * t, t]; };
      for (let n = 0; n < 26; n++) { const u = n / 25, w = lerp(94, 40, u), t = now * 1.7 + n * 1.9; ell(246, F - 4 - u * 215, w * (0.4 + 0.6 * k), 12, 0, t, t + 2); ink(PALE, 0.5 * k, 1.1); }
      const [tx, ty, tt] = at2(0, 292, F + 4); at(tx, ty, Math.sin(now) * 0.2 * tt - tt * 0.2, () => tent(0, 0, lerp(40, 26, tt), 1 - tt)); const S = [[206, 212], [232, 224], [260, 216], [300, 226], [330, 216], [218, 234], [286, 238], [346, 232], [246, 242]]; const Q = S.map(([x, y], n) => at2(n + 2, x, y)); Q.forEach(([x, y, t], n) => at(x, y, t * Math.sin(now * 1.2 + n) * 0.7, () => sheep(0, 0, 0.92 - t * 0.1, now, n % 2 ? 1 : -1)));
      const M = [[96, 210], [72, 224], [112, 230], [54, 208]]; M.forEach(([x, y], n) => { const [u, v] = Q[n * 2]; if (br < 0.5) { path(bez(x, y, (x + u) / 2, Math.max(y, v) + 8, u, v - 8, 16)); ink(STRAW, 0.95 * ramp(s, 0.6, 1.4), 1.5); } else { path(bez(x, y, x + 26, y + 12, x + 46 + n * 4, y + 6, 10)); ink(STRAW, 0.95, 1.5); path(bez(u, v - 6, u - 8, v + 10, u - 12, v + 24, 10)); ink(STRAW, 0.8, 1.2); } light(x + (br < 0.5 ? k * 14 : 0), y, 5.6, n ? LAMP : GOLD, 1); });
    },

    rahab({ s, now }) {
      // 海怪的几个帮手从海里昂着头；上面的光压下来，一个个低下去
      const F = 168, k = ramp(s, 1.6, 6); sky(0.75); clouds(0.9); above(0.35 + 0.6 * k, 200, 250); water(0, 1, 0.34, F); const w = Math.sin(now * 1.2) * 2;
      serpent(94, F + 22 + w, 1.05, 1, lerp(1, 0.1, cl(k * 1.3))); coil(52, F + 24 - w, 22, lerp(30, 9, k)); serpent(312, F + 22 - w, 1.05, -1, lerp(1, 0.1, cl(k * 1.3 - 0.2))); coil(356, F + 24 + w, 22, lerp(28, 9, k)); water(2, 3, 0.34, F); serpent(196, F + 46 + w, 1.3, 1, lerp(1, 0.1, cl(k * 1.3 - 0.1))); coil(146, F + 48, 26, lerp(38, 11, k)); coil(-70, F + 40, 32, lerp(38, 12, k)); coil(-230, F + 46, 34, lerp(42, 12, k)); coil(480, F + 42, 32, lerp(40, 12, k)); coil(640, F + 46, 34, lerp(38, 12, k)); water(4, 6, 0.34, F);
    },

    plead({ s, now }) {
      // 一声声求上去；上面有回应的光落下来，落到一半，他这点光还是暗着，缩在灰堆上
      const F = 220, up = ramp(s, 0.4, 3), down = ramp(s, 3, 5.4), low = ramp(s, 5, 7.2); plain(F, now); heap(150, 194, 74, 27); above(0.85 * down, 268, 156);
      const P = bez(150, 176, 186, 90, 262, 6, 40); line(P, up, GOLD, 0.8 * (1 - low * 0.6), 1.6); for (let m = 0; m < 4; m++) { const t = mod(now * 0.18 + m / 4, 1); if (t < up) light(...along(P, t), 2.1, GOLD, 0.9 * (1 - low * 0.7)); }
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.2 + n / 5, 1); g.beginPath(); g.ellipse(268, 14 + t * 134, 20 + t * 44, 7 + t * 9, 0, 0.15, Math.PI - 0.15); ink(HOLY, down * 0.9 * Math.sin(Math.PI * t), 1.5); }
      soul(150, 185, lerp(6.6, 4.6, low), GOLD, now, { a: lerp(1, 0.5, low) }); path(bez(112, 190, 112, 148, 152, 146, 14)); ink('90,98,130', low, 1.6); path(bez(152, 146, 190, 148, 190, 184, 14)); ink('90,98,130', low, 1.6);
    },

    storm({ s, now }) {
      // 暴风横着打过来，一道一道红痕打在他身上，刚打过又来
      const F = 212, k = ramp(s, 0.3, 2); sky(0.35); clouds(1); hills(F, L, R, 0.8); ground(F); heap(210, 188, 76, 26); for (const [x, z] of [[56, 1.5], [346, 1.4], [-90, 1.6], [-260, 1.4], [500, 1.5], [670, 1.6]]) at(x, F + 5, 0.22 * k + Math.sin(now * 5 + x) * 0.04 * k, () => tree(0, 0, z, now * 5));
      for (let n = 0; n < 74; n++) { const [u, v, w] = RND[n + 40], t = mod(now * (0.7 + w * 0.5) + u, 1), x = lerp(L - 80, R, t), y = -10 + v * 235; path([[x, y], [x + 34 + w * 30, y + 9 + w * 6]]); ink(n % 5 ? PALE : LAMP, k * 0.75 * Math.sin(Math.PI * t), n % 4 ? 1 : 1.9); }
      for (let n = 0; n < 7; n++) { const t = mod(now * 0.55 + n / 7, 1), y = 150 + (n % 4) * 13, x = lerp(40, 206, Math.min(1, t * 1.6)); if (t < 0.63) { path([[x - 34, y - 9], [x, y]]); ink(RED, k, 2.4); } }
      soul(210, 179, 6, GOLD, now, { a: 0.72 + 0.28 * Math.sin(now * 13) * k }); const W = [[-9, -14, 5, -5], [8, -13, 17, -2], [-17, -4, -6, 5], [9, 3, 20, 10], [-14, -20, -2, -14]]; W.forEach(([a, b, c, d], n) => seg(210 + a, 179 + b, 210 + c, 179 + d, RED, cl(s - 1.4 - n * 0.9), 2)); for (let n = 0; n < 14; n++) { const t = mod(now * 0.9 + n / 14, 1); light(214 + t * 74, 176 - Math.sin(t * 3 + n) * 18, 1.4, GOLD, k * (1 - t)); }
    },

    bitter({ s, now }) {
      // 切开的大陶缸：金光在缸底，苦水从上面不停倒下来，满过他，又从口沿溢出去
      const F = 236, k = ramp(s, 0.6, 5), over = ramp(s, 4.8, 6.4), c = '136,112,166', d = '#4a3a62'; plain(F, now); const wl = (y) => { const t = (232 - y) / 128; return 74 * (0.62 + 0.38 * Math.sin(Math.PI * cl(0.18 + t * 0.72))); }, y = lerp(230, 108, k);
      const side = (e) => Array.from({ length: 24 }, (_, n) => { const v = 232 - n * 5.6; return [200 + e * wl(v), v]; }); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill('#120f1c'); g.save(); path([...side(-1), ...side(1).reverse()]); g.closePath(); g.clip(); g.fillStyle = d; g.fillRect(100, y, 200, 200); for (let r = 0; r < 9; r++) { const v = y + 4 + r * 14; path(Array.from({ length: 26 }, (_, n) => [112 + n * 7, v + Math.sin(n * 0.7 + now * 1.6 + r) * 2])); ink(c, r ? 0.45 : 1, r ? 1 : 2); } g.restore();
      for (let m = -3; m <= 3; m++) { path(Array.from({ length: 30 }, (_, n) => [200 + m * 3.4 + Math.sin(n * 0.5 - now * 6 + m) * 1.5, -110 + n / 29 * (y + 112)])); ink(m % 2 ? c : '176,150,206', 0.95, 2.4); } light(200, 214 - Math.sin(now * 1.3) * 2, 7, GOLD, lerp(1, 0.62, k)); for (let n = 0; n < 6; n++) { const t = mod(now * 0.4 + n / 6, 1); if (k > 0.3) ring(200 + Math.sin(n * 2.4 + t * 4) * 9, lerp(206, y + 8, t), 1.6 + t * 1.6, GOLD, 0.8 * (1 - t), 0.9); }
      for (const e of [-1, 1]) { path(side(e)); ink('30,24,34', 1, 9); path(side(e).map(([a, b]) => [a + e * 4.5, b])); ink(CLAY, 1, 1.6); path(side(e)); ink(CLAY, 0.7, 1); seg(200 + e * wl(103), 102, 200 + e * (wl(103) + 11), 100, CLAY, 1, 4); if (over > 0.02) for (let m = 0; m < 3; m++) { path(part(Array.from({ length: 24 }, (_, n) => [200 + e * (wl(103 + n * 5.6) + 12 + m * 3), 98 + n * 5.8]), over)); ink(c, 0.95, 2.4); } } seg(200 - 46, 234, 200 + 46, 234, CLAY, 1, 5); ell(200, F + 6, 120 * over, 7 * over); fill(d); ink(c, over, 1.4);
    },

    mouth({ s, now }) {
      // 他说出去的话是金的，转一圈回来，变成红的，指着他自己；旁边一根本来笔直的杖，被判成弯的
      const F = 214, k = ramp(s, 0.4, 3.4), b = ramp(s, 3.4, 6.2); plain(F, now); heap(150, 190, 70, 26); soul(150, 180, 6.4, GOLD, now, { talk: 1 - b });
      for (let n = 0; n < 6; n++) { const o = n * 9, P = [...bez(158, 174, 236 - o * 0.4, 176 - o * 0.5, 282 - o, 110 - n * 2, 20), ...bez(282 - o, 110 - n * 2, 236 - o * 1.2, 22 + o * 0.5, 168 - n * 9, 158 - n * 1.5, 20)], h = P.slice(0, 21), q = P.slice(20); line(h, cl(k * 1.3 - n * 0.05), GOLD, 0.9, 1.7); line(q, cl(b * 1.3 - n * 0.05), RED, 0.95, 1.8); if (b > 0.9) { const [x, y] = q.at(-1), [u, v] = q.at(-4), t = Math.atan2(y - v, x - u); path([[x - Math.cos(t - 0.45) * 9, y - Math.sin(t - 0.45) * 9], [x, y], [x - Math.cos(t + 0.45) * 9, y - Math.sin(t + 0.45) * 9]]); ink(RED, 1, 1.8); } }
      for (let y = F - 112; y < F + 8; y += 9) seg(338, y, 338, y + 4, PALE, 0.8, 1); const Z = Array.from({ length: 30 }, (_, n) => { const u = n / 29; return [338 + Math.sin(u * 8.6) * 19 * b * Math.sin(Math.PI * Math.min(1, u * 1.15)), F + 8 - u * 116]; }); path(Z); ink('90,62,46', 1, 6.4); path(Z); ink(b > 0.5 ? RED : GOLD, 1, 2);
    },

    alike({ s, now }) {
      // 一屋子灯，金的红的混着；一道黑从左边漫过来，走到哪里都一样灭，只剩圈
      const F = 100, k = ramp(s, 1.4, 7); sky(0.8); field(F); const X = lerp(-60, 420, k), e = (y) => X + Math.sin(y * 0.06 + now * 0.8) * 14; const N = [];
      for (let r = 0; r < 5; r++) for (let n = -6; n < 16; n++) { const [u, v, w] = RND[(r * 22 + n + 6) % 400]; N.push([26 + n * 50 + (r % 2) * 24 + (u - 0.5) * 16, 122 + r * 27 + (v - 0.5) * 8, w > 0.5 ? GOLD : RED]); } for (const [x, y, c] of N) light(x, y, 5.6, c, x > e(y) ? 1 : 0);
      g.beginPath(); g.moveTo(L, F + 1); for (let y = F + 1; y < 330; y += 6) g.lineTo(e(y), y); g.lineTo(L, 330); g.closePath(); g.fillStyle = 'rgba(3,5,12,0.86)'; g.fill(); path(Array.from({ length: 40 }, (_, n) => [e(F + 1 + n * 6), F + 1 + n * 6])); ink('110,120,160', 0.9, 1.4); for (const [x, y, c] of N) if (x <= e(y)) ring(x, y, 5, c, 0.62, 1.3);
    },

    lash({ s, now }) {
      // 一条长鞭似的黑红线突然甩过人群，甩到的灯一下子倒了、暗了
      const F = 116, hit = ramp(s, 1.4, 2.2), fade = ramp(s, 2, 3.6); sky(0.7); field(F); const c = (u) => [lerp(-70, 420, u), 186 + Math.sin(u * 7.4 + 0.4) * 27]; const P = Array.from({ length: 70 }, (_, n) => { const u = n / 69, [x, y] = c(u); return [lerp(-110 + Math.sin(u * 3) * 60, x, hit), lerp(-60 - u * 60, y, hit)]; });
      for (let n = 0; n < 66; n++) { const [u, v] = RND[n + 60], x = n < 44 ? 26 + (n % 11) * 35 + (u - 0.5) * 18 : L + u * (R - L), y = n < 44 ? 134 + Math.floor(n / 11) * 31 + (v - 0.5) * 14 : 134 + v * 110, d = Math.abs(c((x + 70) / 490)[1] - y), down = n < 44 && d < 21 ? fade : 0; light(x + down * 5, y + down * 4, 5.2, LAMP, 0.9 * (1 - down * 0.94)); if (down > 0.4) ring(x + 5, y + 4, 4.8, LAMP, 0.6 * down, 1.2); }
      P.forEach((p, n) => { if (n) seg(...P[n - 1], ...p, RED, 1, lerp(7, 1.4, n / 69)); }); P.forEach((p, n) => { if (n && n % 2) seg(...P[n - 1], ...p, '70,24,30', 0.9, lerp(3, 0.6, n / 69)); }); if (hit > 0.9) for (let n = 0; n < 26; n++) { const [x, y] = c(n / 26 * 0.98), t = cl((s - 2.1) / 2); ell(x + (RND[n][0] - 0.5) * 30 * t, y + 8 + RND[n][1] * 10 * t, 2 * (1 - t * 0.4), 1.4); fill(`rgba(${CLAY},${0.8 - t * 0.3})`); }
    },

    judges({ s, now }) {
      // 三个审判的座位上各有一点光；一幅黑帘子落下来挡在前面。帘子前头，一片房子落到红光手里
      const F = 148, k = ramp(s, 1.6, 4), r = ramp(s, 3.8, 7); sky(0.7); field(F); for (const [n, x] of [112, 200, 288].entries()) { body([[x - 30, F + 6], [x - 26, F - 18], [x + 26, F - 18], [x + 30, F + 6]], '#2b3654', PALE, 0.9, 1.3); body([[x - 20, F - 18], [x - 19, F - 44], [x + 19, F - 44], [x + 20, F - 18]], '#222c4a', PALE, 0.7, 1.1); light(x, F - 32, 7.5, LAMP, 1); if (n === 1) ring(x, F - 32, 13, LAMP, 0.5, 1); }
      seg(66, F - 92, 334, F - 92, CLAY, 1, 4); for (const x of [66, 334]) seg(x, F + 6, x, F - 98, CLAY, 1, 4); const H = 96 * k, E = Array.from({ length: 28 }, (_, n) => [70 + n * 9.63, F - 90 + H + Math.sin(n * 1.2) * 2.5]); path([[70, F - 90], ...E, [330, F - 90]]); g.closePath(); fill('rgba(12,10,22,0.93)'); ink('130,120,160', 0.9, 1.3); for (let n = 1; n < 26; n++) seg(70 + n * 10, F - 90, 70 + n * 10 + Math.sin(n) * 2, F - 92 + H, '130,120,160', n % 2 ? 0.5 : 0.22, 1.2);
      for (const [n, [x, y, z]] of [[56, 214, 0.75], [122, 226, 0.85], [196, 214, 0.75], [268, 228, 0.85], [342, 214, 0.75], [-40, 222, 0.9], [-150, 212, 0.8], [-280, 226, 0.95], [440, 224, 0.9], [560, 212, 0.8], [690, 226, 0.95]].entries()) { const a = cl(r * 1.8 - Math.abs(x - 200) / 500); house(x, y, z, 1 - a); glow(x, y - 16, 44, 34, RED, 0.75 * a); if (a > 0.3) light(x + 31 * z + 4, y - 5, 5, RED, a); }
    },

    runner({ s, now }) {
      // 跑信的光在路上跑；头顶上的日子一个太阳接一个太阳，比他还快，一下子全过去了
      const F = 190, k = cl(s / 7.2), x = lerp(-20, 236, k); sky(0.8); hills(F, L, R, 0.9); ground(F); g.fillStyle = '#29304e'; g.fillRect(L, F + 12, R - L, 24); seg(L, F + 12, R, F + 12, PALE, 0.6, 1); seg(L, F + 36, R, F + 36, PALE, 0.6, 1);
      for (let n = 0; n < 9; n++) { const X = lerp(-640 + n * 92, 312 + n * 92, ramp(k, 0, 1) * 0.72 + k * 0.28), y = 84 - Math.sin(Math.PI * cl((X - L) / (R - L))) * 34; if (X > R) continue; const a = 0.95; for (let m = 1; m < 6; m++) seg(X - m * 13, y, X - m * 13 - 10, y, GOLD, a * (0.7 - m * 0.11), 2); glow(X, y, 34, 34, GOLD, 0.55 * a); ell(X, y, 8.5, 8.5); fill('#f4d58c'); }
      for (let n = 0; n < 24; n++) { const [u, v] = RND[n + 20], t = mod(now * 0.8 + u, 1); ell(x - 8 - t * 62, F + 26 - v * 14 * t, 2.4 * (1 - t) + 0.8, 1.6); fill(`rgba(190,170,160,${0.7 * (1 - t)})`); } for (let n = 0; n < 16; n++) { const q = x - 16 - n * 13; ell(q, F + 25 + (n % 2 ? 2.4 : -2.4), 2.4, 1.3); fill(`rgba(${PALE},${0.7 - n * 0.035})`); } light(x, F + 17 - Math.abs(Math.sin(now * 8)) * 5, 6.4, GOLD, 1); for (const q of [330, 60, -160, 560]) { rock(q, F + 10, 10, 13); }
    },

    boat({ s, now }) {
      // 芦苇船顺着急流掠过去；上面一只鹰收紧翅膀往下扑，水里有一条鱼
      const F = 176, k = cl(s / 7), x = lerp(-40, 258, k), y = F + 24; plain(F, now); g.fillStyle = '#1d3a63'; g.fillRect(L, F + 6, R - L, 400); seg(L, F + 6, R, F + 6, WATER, 0.9, 1.4); for (let r = 0; r < 7; r++) for (let q = L + mod(now * 120 + r * 53, 96) - 96; q < R; q += 96) { seg(q, F + 14 + r * 11, q + 46, F + 14 + r * 11, WATER, 0.65 - r * 0.05, 1.2); }
      for (let n = 0; n < 46; n++) { const [u, v] = RND[n + 120], X = L + u * (R - L); for (const e of [-1, 0, 1]) { shape([[X + e * 3, F + 8], [X + e * 3, F - 8, X + e * 6 + Math.sin(now * 2 + n) * 2 + 3, F - 16 - v * 12]]); ink(GREEN, 0.85, 1.3); } }
      for (let m = 1; m < 6; m++) seg(x - 48 - m * 8, y + 2 + (m % 3) * 3, x - 78 - m * 22, y + 2 + (m % 3) * 3, LAMP, 0.8 - m * 0.12, 1.4);
      at(x, y + Math.sin(now * 5) * 1.2, 0, () => { body([[-54, -24], [-46, -4, -28, 5], [0, 11, 28, 5], [46, -4, 54, -26], [47, -23, 41, -13], [22, -5, 0, -4], [-22, -5, -41, -13], [-47, -23, -54, -24]], '#7a6436', STRAW, 1, 1.4); for (let n = -4; n <= 4; n++) seg(n * 9.4, -6 - Math.abs(n) * 1.3, n * 9, 7 - Math.abs(n) * 1.1, '70,52,32', 1, 2); for (const v of [-1, 3]) { shape([[-42, v - 9], [0, v + 7, 42, v - 9]]); ink(STRAW, 0.7, 0.8); } light(-4, -11, 5.4, GOLD, 1); });
      const d = ramp(s, 1.4, 6.4); eagle(lerp(92, 128, d), lerp(20, 132, d), lerp(0.72, 1.02, d), now, lerp(0.5, 0.2, d) + Math.PI * 0.86 * ramp(s, 1, 2.6)); at(142, F + 38, 0.1 + Math.sin(now * 3) * 0.08, () => { body([[-15, 0], [-2, -9, 13, 0], [-2, 9, -15, 0]], '#7e97c8', LAMP, 1, 1.1); body([[-13, 0], [-22, -6], [-20, 0], [-22, 6]], '#7e97c8', LAMP, 1, 1); });
    },

    cheer({ s, now }) {
      // 他把一个沉甸甸的皮袋推开，亮了一下；绳子还连着，皮袋又滚回来，带着红光
      const F = 212, out = ramp(s, 0.4, 2.6), back = ramp(s, 3.8, 6.4), d = out * (1 - back), x = lerp(208, 330, d), a = lerp(0.55, 1, d); plain(F, now); glow(150, F - 18, 110 * d, 80 * d, GOLD, 0.6 * d); above(0.35 * back, 150, F); light(150, F - 14, lerp(5.4, 8, d), GOLD, a);
      path(bez(156, F - 12, (156 + x) / 2, F + 12 - (1 - d) * 4, x - 16, F - 34, 20)); ink(STRAW, 1, 2); at(x, F + 4 + Math.sin(d * 9) * 2, d * 0.5, () => { body([[-10, -42], [-34, -34, -36, -12], [-34, 4, 0, 4], [34, 4, 36, -12], [34, -34, 10, -42], [18, -52, 12, -56], [0, -50, -12, -56], [-18, -52, -10, -42]], '#4a3236', CLAY, 1, 1.6); seg(-12, -42, 12, -42, STRAW, 1, 3); for (const [u, v, w] of [[-18, -20, 9], [14, -14, 11], [-2, -28, 8]]) { g.beginPath(); g.arc(u, v, w, 0.5, 2.4); ink(CLAY, 0.6, 1); } });
      glow(x, F - 18, 64, 54, RED, 0.55 * (0.4 + back * 0.6)); for (let n = 0; n < 7; n++) { const t = mod(now * 0.35 + n / 7, 1), P = bez(x - 24, F - 22 + (n - 3) * 5, (x + 150) / 2, F - 66 + n * 13, 160, F - 16, 16); if (back > 0.3) light(...along(P, t), 2, RED, back * Math.sin(Math.PI * t)); } for (let n = 0; n < 10; n++) { const X = n * 124 - 400; if (X < 60 || X > 370) rock(X, F + 14, 14, 11); }
    },

    wash({ s, now, p }) {
      // 雪水从山上流进石盆，他在里面洗得发亮；接着整个掉进旁边的泥坑，绳上的衣裳往另一边躲
      const F = 176, m = cl(p.mud), fall = ramp(m, 0.05, 0.75); sky(0.95); hills(F, L, R, 0.8); at(66, F + 4, 0, () => mount(104, 132)); at(-190, F + 4, 0, () => mount(120, 118)); at(560, F + 4, 0, () => mount(130, 120)); ground(F);
      const P = [[74, 92], [66, 116], [82, 138], [92, 160], [110, 176], [124, 190]]; path(P); ink(WATER, 0.95, 5); path(P); ink(LAMP, 0.9, 1.6); for (let n = 0; n < 5; n++) light(...along(P, mod(now * 0.3 + n / 5, 1)), 1.8, LAMP, 0.9);
      ell(276, 226, 62, 21); fill('#2b2026'); ink(CLAY, 0.95, 1.6); ell(276, 228, 54, 16); fill('#4a3630'); for (let n = 0; n < 4; n++) { const t = mod(now * 0.25 + n / 4, 1); ell(250 + n * 18, 226 + (n % 2) * 6, 2 + t * 5, 1 + t * 2); ink('176,132,100', 1 - t, 1); }
      const cs = m * 0.42 + Math.sin(now * 1.1) * 0.03; seg(228, F + 4, 228, 92, CLAY, 1, 3); seg(330, F + 4, 330, 92, CLAY, 1, 3); path(bez(228, 96, 279, 104, 330, 96, 14)); ink(STRAW, 1, 1.6); at(280, 100, -cs, () => { body([[-26, 0], [26, 0], [40, 26], [28, 32], [20, 20], [22, 58], [-22, 58], [-20, 20], [-28, 32], [-40, 26]], '#39486e', LAMP, 0.95, 1.3); for (const n of [-10, 0, 10]) seg(n, 6, n * 1.2, 54, PALE, 0.4, 0.9); seg(-20, 50, 20, 50, GOLD, 0.8, 1.2); });
      const j = fall > 0.02; const x = lerp(142, 276, fall), y = lerp(192, 226, fall) - Math.sin(Math.PI * fall) * 58, cln = j ? 1 : ramp(s, 1.6, 5); body([[100, 192], [184, 192], [172, 220, 142, 220], [112, 220, 100, 192]], '#38425f', PALE, 1, 1.4); ell(142, 192, 42, 10); fill('#4a78b0'); ink(LAMP, 1, 1.3); if (!j) { glow(142, 188, 70 * cln, 50 * cln, LAMP, 0.8 * cln); for (let n = 0; n < 9; n++) { const t = mod(now * 0.5 + n / 9, 1); ring(142 + (n - 4) * 7, 188 - t * 26, 2.4, LAMP, 0.9 * (1 - t), 1); } }
      const dirt = ramp(m, 0.6, 1); light(x, y - 2, 7, GOLD, 1 - 0.3 * dirt); if (!j) light(x, y - 2, 5, LAMP, 0.7 * cln); if (dirt > 0.02) { ell(276, 236, 50, 10, 0, 0, Math.PI); fill('#4a3630'); for (const [n, [u, v]] of [[-5, -6], [6, -2], [-2, 4], [8, -9]].entries()) { ell(276 + u, 224 + v, 3.2, 2.4); fill(`rgba(58,40,34,${dirt})`); } for (let n = 0; n < 9; n++) { const t = Math.sin(Math.PI * cl((m - 0.62) * 2.6)); ell(276 + (n - 4) * 13, 220 - t * (26 - Math.abs(n - 4) * 4), 2.8, 2.8); fill(`rgba(94,68,56,${t})`); } }
    },

    arbiter({ s, now }) {
      // 一边是上面来的光，一边是他；中间一张空座。两条线各伸到一半就停了，没有人把两边连起来
      const F = 208, k = ramp(s, 0.8, 4), a = 0.5 + 0.5 * Math.sin(now * 1.4); plain(F, now); above(0.95, 74, F); heap(330, 192, 56, 22); soul(330, 183, 6.6, GOLD, now);
      for (const [u, v] of [[-22, 14], [22, 14], [-15, 6], [15, 6]]) seg(202 + u, F + v, 202 + u * 0.84, F - 26, CLAY, 1, 3); body([[176, F - 20], [184, F - 30], [220, F - 30], [228, F - 20]], '#6a4c38', CLAY, 1, 1.4); seg(178, F - 17, 226, F - 17, CLAY, 1, 2.4); for (let n = 1; n < 8; n++) seg(184 + n * 4.5, F - 30, 176 + n * 6.5, F - 20, STRAW, 0.6, 0.9); path(bez(196, F + 4, 203, F + 9, 211, F + 3, 8)); ink(CLAY, 0.6, 1);
      const A = bez(104, F - 52, 140, F - 78, 172, F - 58, 16), B = bez(320, F - 32, 276, F - 84, 232, F - 58, 16); line(A, k, HOLY, 0.95, 2); line(B, k, GOLD, 0.95, 2); if (k > 0.95) for (const [[x, y], c] of [[A.at(-1), HOLY], [B.at(-1), GOLD]]) ring(x, y, 3 + a * 3, c, 0.9 * (1 - a * 0.6), 1.3); ell(202, F + 20, 60, 5); fill('rgba(4,6,14,0.7)');
    },

    rod({ s, now }) {
      // 一根粗棍压在他头上；拿开的那一会儿他亮了、说话了；棍子又落回来，还是原来那样
      const F = 214, off = ramp(s, 1, 2.8) * (1 - ramp(s, 5, 6.8)); plain(F, now); above(0.4, 120, F); heap(214, 192, 76, 26); at(12, lerp(116, 74, off), lerp(0.24, -0.34, off), () => { body([[-460, -7], [214, -5], [226, -1], [224, 6], [212, 8], [-460, 9]], '#6a4c38', CLAY, 1, 1.5); for (let n = 0; n < 9; n++) { shape([[-390 + n * 68, -2], [-370 + n * 68, 3 + (n % 2) * 2, -348 + n * 68, 0]]); ink(CLAY, 0.6, 1); } for (const x of [24, 120, -90]) { ell(x, 1, 5, 3); ink(CLAY, 0.8, 1); } });
      glow(214, 178, 90 * off, 70 * off, GOLD, 0.6 * off); soul(214, 183, lerp(4.6, 7.4, off), GOLD, now, { a: lerp(0.55, 1, off), talk: off });
    },
  };
};

export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
