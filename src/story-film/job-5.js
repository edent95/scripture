// 《约伯记》第 5 章的画面：以利法接着说。画他举的比方：扎下根的愚妄人、往上飞的火星、降在田里的雨、自己掉进坑里的狡猾人、和石头立约、收上来的禾捆。
// 谁是哪种光见 job-kit.js：约伯 金，以利法 橙，穷苦的人和别的人 蓝白，愚妄、狡猾、害人的 红；上帝只画上面来的光。共用画法在 job-3.js。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIPHAZ, HOLY, RED } from './job-kit.js';
import { CLAY, LEAF, RND, WOOD, jobArt, mod } from './job-3.js';

export const BEATS = [
  { at: '上一章，朋友以利法开始回答他', set: 'circle', dur: 6, p: {} },
  { at: '那些圣者当中', set: 'call', dur: 8, p: {} },
  { at: '愤恨会杀死愚妄的人', set: 'anger', dur: 8, p: {} },
  { at: '可是我忽然就咒诅了他的住处', set: 'root', dur: 8, p: {} },
  { at: '在城门口被人压垮', set: 'gate', dur: 7.5, p: {} },
  { at: '连长在荆棘里的也拿走', set: 'harvest', dur: 8, p: {} },
  { at: '祸患不是从尘土里冒出来的', set: 'soil', dur: 7.5, p: {} },
  { at: '就像火星往高处飞', set: 'sparks', dur: 8, p: {} },
  { at: '我会去寻求上帝', set: 'seek', dur: 8, p: {} },
  { at: '他行奇事，没有人数得清', set: 'wonders', dur: 8, p: {} },
  { at: '他把雨降在地面上', set: 'rain', dur: 8, p: {} },
  { at: '他把低微的人放在高处', set: 'raise', dur: 7.5, p: {} },
  { at: '他打破狡猾人的计谋', set: 'plot', dur: 7.5, p: {} },
  { at: '他用聪明人自己的诡计捉住他们', set: 'pit', dur: 7.5, p: {} },
  { at: '他们白天也撞见黑暗', set: 'noon', dur: 7.5, p: {} },
  { at: '上帝却救穷苦的人脱离刀剑', set: 'swords', dur: 8, p: {} },
  { at: '他使人疼痛，也替人包扎', set: 'branch', dur: 8, p: {} },
  { at: '六次患难，他都要救你', set: 'seven', dur: 8, p: {} },
  { at: '饥荒的时候，他要救你脱离死亡', set: 'famine', dur: 7.5, p: {} },
  { at: '舌头像鞭子一样抽来', set: 'lash', dur: 7.5, p: {} },
  { at: '你会和田里的石头立约', set: 'stones', dur: 8, p: {} },
  { at: '你会知道你的帐篷平安', set: 'tent', dur: 7.5, p: {} },
  { at: '你的子孙像地上的青草', set: 'grass', dur: 8, p: {} },
  { at: '像禾捆到了时候才收上来', set: 'sheaves', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, A = jobArt(K);
  const { above, along, barley, bez, box, circle, dim, flame, glow, ground, house, land, line, lion, onager, part, poly, rock, shape, sheaf, sheep, soul, tent, thorn, deer } = A;
  const blade = (x, y, rot, k = 1, c = RED, a = 1) => at(x, y, rot, () => { g.scale(k, k); shape([[-3.4, 0], [-5.4, -26, -3.6, -44], [0, -58], [3.6, -44], [5.4, -26, 3.4, 0]]); g.closePath(); dim(a, () => { fill('#7a5a3a'); }); ink(c, a, 1.4); seg(0, -4, 0, -50, CLAY, 0.6 * a, 0.9); seg(-8, 0, 8, 0, WOOD, a, 3.4); seg(0, 0, 0, 14, WOOD, a, 3.4); ell(0, 16, 3, 3); dim(a, () => fill('#7a5a3a')); }); // 青铜短剑
  const leafy = (x, y, h, on, now) => { for (let n = 0; n < 9; n++) { const u = n / 8, t = Math.PI + u * Math.PI; for (let m = 0; m < 4; m++) { const q = h * (0.24 + m * 0.09), lx = x + Math.cos(t) * q + Math.sin(now + n) * 1.2, ly = y - h * 0.78 + Math.sin(t) * q * 0.8 + 6; ell(lx, ly, 5 * on, 3.4 * on, t); fill('#24504a'); ink(LEAF, on, 0.9); } } };
  return {
    circle({ s, now }) { land(214); circle(now, { who: 2, talk: ramp(s, 0.4, 1.6) }); },

    call({ s, now }) {
      const F = 236, call = 1 - ramp(s, 5.6, 7); land(F); A.heap(200, F - 26, 60, 26);
      // 他朝上面喊，一位一位地找过去；上面的光都不动，线伸到一半就散了
      const H = [[72, 66], [136, 44], [204, 58], [268, 42], [332, 68]]; for (const [n, [x, y]] of H.entries()) { glow(x, y, 30, 34, HOLY, 0.5); g.beginPath(); g.moveTo(x, y - 19); g.quadraticCurveTo(x + 6, y - 3, x, y + 12); g.quadraticCurveTo(x - 6, y - 3, x, y - 19); g.closePath(); fill(`rgba(${HOLY},0.95)`); const t = cl((s - 0.5 - n * 1.05) / 1.1); if (t > 0) { const P = bez(200, F - 40, (200 + x) / 2, 170, x, y + 22, 26), k = 0.72 * t, m = part(P, k); g.setLineDash([5, 5 + 5 * t]); path(m); ink(GOLD, 0.85 * (1 - 0.35 * t), 1.5); g.setLineDash([]); for (let q = 0; q < 3; q++) { const [u, v] = along(P, k); ell(u + (q - 1) * 6, v - 4 - q * 3, 1.3, 1.3); fill(`rgba(${GOLD},${0.7 * t})`); } } }
      for (const x of [-330, -250, -160, -70, 470, 560, 650, 740]) { const y = 52 + 14 * Math.sin(x); glow(x, y, 28, 32, HOLY, 0.45); g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 6, y - 3, x, y + 11); g.quadraticCurveTo(x - 6, y - 3, x, y - 18); g.closePath(); fill(`rgba(${HOLY},0.85)`); }
      soul(200, F - 38, 8, GOLD, now, { talk: 0.35 + 0.65 * call });
    },

    anger({ s, now }) {
      const F = 206, up = ramp(s, 0.4, 2.6), end = ramp(s, 5, 7); land(F);
      // 左：愤恨的火在他自己身上，把他烧完；右：他眼红隔壁的粮仓，火也是从自己屋里起来的
      const h = 74 * up * (1 - 0.75 * end); flame(104, F + 12, h, now, 1 - 0.5 * end, RED); light(104, F + 2, 9, RED, 1 - end); ring(104, F + 2, 9.4, ASH, end, 1.6);
      house(338, F + 4, 72, 62, 1); sheaf(296, F + 6, 0.6); sheaf(284, F + 9, 0.54); house(226, F + 8, 56, 46, 0.5 * (1 - end)); if (up > 0) { flame(226, F - 38, 66 * up * (1 - 0.5 * end), now + 2, 1 - 0.3 * end, '236,140,84'); g.setLineDash([3, 5]); seg(238, F - 18, 280, F - 18, '236,140,84', 0.9 * up * (1 - end), 1.4); g.setLineDash([]); } light(248, F + 26, 7.5, '236,140,84', 1 - end); ring(248, F + 26, 8, ASH, end, 1.6);
    },

    root({ s, now }) {
      const F = 170, up = ramp(s, 0.2, 3.4), dead = ramp(s, 4.4, 6.4); land(F, { scrub: 0 }); g.fillStyle = '#2c2430'; g.fillRect(L, F + 1, R - L, 300); seg(L, F, R, F, CLAY, 0.85, 1.4); for (let n = 0; n < 150; n++) { const [u, v] = RND[n]; ell(lerp(L, R, u), F + 6 + v * 90, 1.6, 1.1); fill(`rgba(${CLAY},0.25)`); }
      // 树的根越扎越深；忽然一下，叶子落光，屋里的灯也灭了
      const X = 142, c = dead > 0.5 ? ASH : CLAY; for (const [n, [a, b, d, e]] of [[-20, 40, -74, 62], [-8, 60, -30, 104], [4, 66, 10, 116], [14, 54, 50, 96], [22, 36, 88, 58]].entries()) { const P = bez(X, F, X + a, F + b * 0.6, X + d, F + e, 18); path(part(P, cl(up * 1.3 - n * 0.06))); ink(c, 1, 3.4 - n * 0.3); for (const u of [0.45, 0.7]) if (up > u + 0.15) { const [x, y] = along(P, u); seg(x, y, x + (n < 2 ? -13 : 13), y + 11, c, 0.8, 1.3); } }
      const h = 96 * (0.45 + 0.55 * up); path([[X - 7, F], [X - 4, F - h * 0.55], [X + 4, F - h * 0.55], [X + 7, F]]); g.closePath(); fill('#4a3a34'); ink(c, 1, 1.4); for (const [a, b] of [[-26, -0.86], [-12, -1.02], [14, -1], [28, -0.84]]) { g.beginPath(); g.moveTo(X, F - h * 0.5); g.quadraticCurveTo(X + a * 0.3, F - h * 0.7, X + a, F + h * b); ink(c, 1, 2.2); }
      if (dead < 0.6) dim(1 - dead * 1.6, () => leafy(X, F, h * 1.1, 1, now)); if (dead > 0) for (let n = 0; n < 26; n++) { const [u, v, w] = RND[n + 30], t = cl(dead * 1.7 - u * 0.7), x = X + (v - 0.5) * 96 + Math.sin(t * 6 + n) * 7, y = lerp(F - h * (0.6 + w * 0.5), F + 2, t); ell(x, y, 3.4, 1.9, t * 5 + n); fill('#6a5440'); ink(CLAY, 0.8, 0.7); }
      house(286, F + 4, 84, 66, 1 - dead); light(240, F - 6, 8, RED, 1 - 0.7 * dead); const f = cl((s - 4.1) / 0.5); if (f > 0 && f < 1) { g.fillStyle = `rgba(226,104,80,${0.22 * Math.sin(Math.PI * f)})`; g.fillRect(L, -400, R - L, 1100); }
    },

    gate({ s, now }) {
      const F = 204, k = ramp(s, 1.2, 5); land(F, { scrub: 0 });
      // 城门：两座方塔、一根横梁；孩子们在门洞里，两边的红光越压越近，旁边的长凳空着
      box(L, 112, 540, F - 112, '#1a2140', PALE, 0.7, 1); box(280, 112, 540, F - 112, '#1a2140', PALE, 0.7, 1); for (let y = 122, m = 0; y < F; y += 10, m++) for (let x = L + (m % 2) * 9; x < R; x += 18) if (x < 116 || x > 282) { seg(x, y, x + 15, y, PALE, 0.16, 0.7); }
      for (const e of [-1, 1]) { const x = 200 + e * 96; box(x - 30, 72, 60, F - 72, '#26304f', PALE, 0.95, 1.5); for (let y = 82, m = 0; y < F; y += 10, m++) for (let n = 0; n < 3; n++) seg(x - 26 + n * 18 + (m % 2) * 6, y, x - 13 + n * 18 + (m % 2) * 6, y, CLAY, 0.3, 0.8); box(x - 34, 66, 68, 7, '#33405f', PALE, 0.95, 1.2); box(x - 4, 96, 8, 16, '#070b18', WOOD, 0.8, 1); } box(130, 84, 140, 16, '#4a3a34', WOOD, 1, 1.4); box(134, 100, 132, F - 100, '#0b1020', null);
      box(20, F + 24, 62, 6, '#3a3524', WOOD, 1, 1.1); for (const x of [26, 76]) seg(x, F + 30, x, F + 42, WOOD, 1, 2.4);
      const press = 74 - 52 * k; for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const c = n % 3, r = Math.floor(n / 3); light(200 + e * (press + c * 20 + RND[n][0] * 13) + Math.sin(now * 2 + n) * 1.2, F - 2 + r * 17 + RND[n + 20 * (e + 1)][1] * 11, 6.6 + RND[n][2] * 2.6, RED, 0.95); } glow(200, F + 14, 70, 50, RED, 0.35 * k);
      for (const [n, [x, y]] of [[-13, 2], [10, -3], [-3, 17], [14, 16]].entries()) light(200 + x * (1 - 0.5 * k), F + 6 + y * (1 - 0.35 * k), 5 - 1.6 * k, LAMP, 1 - 0.5 * k);
    },

    harvest({ s, now }) {
      const F = 150, k = ramp(s, 0.8, 4.4), snap = ramp(s, 4.8, 5.8); land(F, { scrub: 0 }); g.fillStyle = '#211f2c'; g.fillRect(L, F + 1, R - L, 400);
      // 挨饿的人从两头进来，麦子一片片空了，荆棘里的几棵也拿走；右前方的网套合上，收走他的罐子和粮袋
      for (let r = 0; r < 4; r++) for (let n = 0; n < 46; n++) { const [u, v] = RND[(n + r * 47) % 430], x = L + n * 27 + u * 14, y = F + 18 + r * 15; if (x > 226 + r * 14 && x < 398 && r > 1) continue; const cut = cl((k * 1.35 - Math.abs(x - 190) / (x < 190 ? 330 : 330) * 0.15 - (1 - v) * 0.28 - r * 0.12) * 4); if (cut < 1) barley(x, y, (24 + v * 7) * (1 - cut), now, GOLD, 1); else seg(x, y, x + 1, y - 4, CLAY, 0.8, 1.3); }
      for (let n = 0; n < 17; n++) { const x = 6 + n * 12; thorn(x, F + 78 + (n % 2) * 6, 25 + RND[n][0] * 10, now, '176,128,104', 0.95, n % 2 ? 0.3 : -0.3, n); if (n % 4 === 1) barley(x + 5, F + 76, 30 * (1 - cl(k * 2 - 1.1)), now); }
      for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 70], x = lerp(n % 2 ? 420 : -30, 20 + n * 25, cl(k * 1.5)), y = F + 22 + v * 44; light(x, y, 6, LAMP, 0.95); if (k > 0.5) sheaf(x + 9, y + 7, 0.24); }
      const X = 316, Y = F + 74; for (const [d, h] of [[-22, 30], [0, 36], [20, 27]]) jar(X + d, Y, h, 1); K.bale(X + 38, Y, 20, 17, 0.95); K.bale(X - 40, Y, 18, 15, 0.95); const w = lerp(76, 52, snap), top = lerp(Y + 4, Y - 50, snap); for (let n = -6; n <= 6; n++) { const x0 = X + n / 6 * w; g.beginPath(); g.moveTo(x0, Y + 7); g.quadraticCurveTo(X + n / 6 * w * 1.08, (Y + top) / 2, X + n / 6 * w * lerp(1.1, 0.12, snap), top); ink(RED, 0.95, 1.3); } if (snap > 0.05) for (let m = 1; m < 5; m++) { const u = m / 5, q = w * lerp(1.04, 0.35, u * u * snap); g.beginPath(); g.moveTo(X - q, lerp(Y + 6, top, u)); g.quadraticCurveTo(X, lerp(Y + 6, top, u) + 7, X + q, lerp(Y + 6, top, u)); ink(RED, 0.8 * snap, 1.1); } g.beginPath(); g.moveTo(X, top); g.quadraticCurveTo(372, top - 34, 430, Y - 60); ink(RED, 0.4 + 0.6 * snap, 1.8);
    },

    soil({ s, now }) {
      const F = 142, k = ramp(s, 0.8, 5); land(F, { scrub: 0 }); g.fillStyle = '#33272c'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, CLAY, 0.95, 1.6);
      // 剖开的地：里面只有石子和麦粒；从地里长出来的是麦子，没有红色的东西
      for (let n = 0; n < 230; n++) { const [u, v, w] = RND[n], x = lerp(L, R, u), y = F + 10 + v * 130; if (n % 6) { ell(x, y, 1.4 + w, 1 + w * 0.6); fill(`rgba(${CLAY},0.28)`); } else rock(x, y + 5, 6 + w * 6, 7 + w * 5, '150,140,150', '#453a44'); }
      for (let n = 0; n < 31; n++) { const x = L + 20 + n * 40 + RND[n][1] * 12, y = F + 34 + RND[n][2] * 16, u = cl(k * 1.5 - RND[n][3] * 0.4); ell(x, y, 4.6, 2.8, 0.4); fill(`rgb(${GOLD})`); ink('255,236,190', 1, 0.9); if (u > 0) { path(part(bez(x, y, x + 3, (y + F) / 2, x, F, 12), cl(u * 2.4))); ink('196,224,170', 1, 1.6); for (const d of [-9, 0, 8]) seg(x, y + 2, x + d * u, y + 2 + 20 * u, '236,222,200', 0.85, 1); if (u > 0.4) barley(x, F + 1, 52 * cl(u * 1.7 - 0.7), now, u > 0.9 ? GOLD : LEAF); } }
    },

    sparks({ s, now }) {
      const F = 218, b = ramp(s, 1.2, 3.2); land(F); tent(312, F + 6, 58, 0.5 + 0.5 * b); // 帐篷里刚亮起一点小小的光；外面火堆里的火星一直往上飞
      light(312, F - 7, 4.6 * b, LAMP, b); glow(312, F - 8, 40 * b, 34 * b, LAMP, 0.6 * b); for (const [x, r] of [[116, 0.12], [150, -0.14], [133, 0.02]]) at(x, F + 14, r, () => { g.beginPath(); g.roundRect(-34, -5, 68, 8, 3); fill('#4a3428'); ink(WOOD, 0.95, 1.1); }); for (let n = 0; n < 9; n++) { const t = Math.PI * (n / 8); rock(133 + Math.cos(t) * 52, F + 22 + Math.sin(t) * 8, 8, 9); } flame(133, F + 10, 64, now);
      for (let n = 0; n < 74; n++) { const [u, v, w] = RND[n + 10], t = mod(now * (0.1 + v * 0.12) + u, 1), x = 133 + (w - 0.5) * 34 + Math.sin(t * 7 + n) * (6 + t * 30) + t * 26, y = F - 32 - t * 330, a = Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.04)); if (a > 0) { light(x, y, 1.3 + u * 1.1, n % 3 ? '255,186,104' : '255,226,158', a); seg(x, y, x - 1.5, y + 7, '255,170,90', 0.6 * a, 1.1); } }
    },

    seek({ s, now }) {
      const T = (x) => 238 - 92 * ease(cl((x - 60) / 250)), k = cl(s / 5.4), X = lerp(48, 262, ease(k)), a = ramp(s, 3, 6); sky(1); hills(206, L, R, 0.8); above(0.4 + 0.6 * a, 318, 160); const P = []; for (let x = L; x <= R; x += 10) P.push([x, T(x)]); path(P); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#17233f'); path(P); ink(PALE, 0.9, 1.4); for (let n = 0; n < 60; n++) { const [u, v] = RND[n], x = lerp(L, R, u); seg(x, T(x) + 12 + v * 80, x + 7, T(x + 7) + 12 + v * 80, PALE, 0.25, 0.8); }
      A.steps(Array.from({ length: 30 }, (_, n) => { const x = lerp(-60, X, n / 29); return [x, T(x) + 7]; }), 1, 26, ELIPHAZ, 0.6); soul(X, T(X) - 12, 9, ELIPHAZ, now);
      const q = ramp(s, 5, 6.6), bx = lerp(X + 17, 318, q), by = lerp(T(X) - 5, T(318), q) - 16 * Math.sin(Math.PI * q); at(bx, by, 0, () => { g.scale(1.25, 1.25); box(-11, -15, 22, 15, '#5a4234', CLAY, 1, 1.2); for (const d of [-4, 4]) seg(d, -15, d, 0, GOLD, 1, 1.3); seg(-11, -7.5, 11, -7.5, GOLD, 1, 1.3); }); glow(318, 134, 40 * q, 34 * q, HOLY, 0.7 * q);
    },

    wonders({ s, now }) {
      const F = 196, k = ramp(s, 0.4, 7); sky(1); // 星星越数越多，脚边的小石子越堆越高，还是数不完
      for (let n = 0; n < 480; n++) { const [u, v, w] = RND[(n * 7 + 3) % 500], q = RND[(n * 13) % 500]; if (n / 480 < k) { const x = lerp(L, R, (u + q[1]) % 1), y = lerp(-110, 168, (v + q[2]) % 1); light(x, y, 0.8 + w * 1.4, n % 4 ? LAMP : GOLD, 0.6 + 0.4 * Math.sin(now * 1.4 + n)); } } hills(F, L, R, 1); ground(F);
      soul(150, F + 10, 9, LAMP, now); const m = Math.floor(70 * k); for (let n = 0; n < m; n++) { const r = Math.floor((-1 + Math.sqrt(1 + 8 * (70 - n - 1))) / 2), top = r; const layer = Math.floor(n / 10), i = n % 10, w = 10 - layer; if (i < w + 1) { ell(226 + (i - w / 2) * 12 + (RND[n][0] - 0.5) * 5, F + 36 - layer * 6.6, 6, 4, RND[n][1]); fill(['#4a5272', '#59607f', '#3f4868'][n % 3]); ink(LAMP, 0.85, 0.9); } }
    },

    rain({ s, now }) {
      const F = 132, k = ramp(s, 1.6, 6.4); sky(0.35); K.clouds(1); hills(F, L, R, 0.8); g.fillStyle = '#2b2430'; g.fillRect(L, F, R - L, 400); seg(L, F, R, F, PALE, 0.7, 1.1);
      // 雨落进田，水顺着沟流，沟边的苗一行行起来
      for (let r = 0; r < 4; r++) { const y = F + 24 + r * 27, h = 5 + r; g.fillStyle = `rgba(70,118,176,${0.25 + 0.75 * k})`; g.fillRect(L, y, R - L, h); seg(L, y, R, y, LAMP, 0.35 + 0.6 * k, 1); for (let n = 0; n < 24; n++) { const x = L + mod(n * 54 + now * 34 + r * 19, R - L); seg(x, y + h * 0.55, x + 17, y + h * 0.55, LAMP, 0.7 * k, 1); } for (let n = 0; n < 62; n++) barley(L + n * 20 + RND[n + r * 50][0] * 9, y - 2, (13 + r * 3 + RND[n][1] * 6) * cl(k * 1.5 - RND[n + 9][2] * 0.4), now, LEAF); }
      for (let n = 0; n < 190; n++) { const [u, v, w] = RND[n], t = mod(now * (1 + w * 0.5) + v, 1), x = lerp(L, R, (u + RND[(n * 3) % 500][1]) % 1) - t * 12, y = lerp(0, 160 + w * 90, t); seg(x, y, x - 2.2, y + 11, LAMP, 0.55, 1); if (t > 0.93) { ell(x - 3, y + 12, 5, 1.8); ink(LAMP, 0.7, 0.8); } }
    },

    raise({ s, now }) {
      const F = 240, k = ramp(s, 1, 5.4); sky(1); hills(F - 16, L, R, 0.7); ground(F);
      // 低处的几点光，被托到高高的石台上
      poly([[176, F + 2], [190, 176], [204, 116], [232, 108], [R, 104], [R, F + 2]], '#26304f', PALE, 0.95, 1.6); for (let n = 0; n < 9; n++) seg(196 + n * 32, 128 + (n % 3) * 30, 214 + n * 32, 124 + (n % 3) * 30, PALE, 0.28, 0.9); for (let n = 0; n < 7; n++) seg(192 + n * 5, 190 + n * 5, 200 + n * 26, 184 + n * 7, PALE, 0.2, 0.8); above(0.75 * k, 270, 112);
      for (const [n, [x0, x1]] of [[44, 236], [84, 268], [124, 300], [152, 332]].entries()) { const u = ease(cl(k * 1.7 - n * 0.22)), P = bez(x0, F - 4 + (n % 2) * 12, x0 + 20, 40, x1, 94 - (n % 2) * 5, 26), [x, y] = along(P, u); path(part(P, u)); ink(HOLY, 0.35 * (1 - 0.3 * u) * (u > 0.03 ? 1 : 0), 1.4); light(x, y, 7.4, LAMP, 0.5 + 0.5 * u); glow(x, y, 26 * u, 24 * u, GOLD, 0.6 * u); } for (const x of [44, 84, 124, 152]) ring(x, F + 2, 5, ASH, 0.45, 1);
    },

    plot({ s, now }) {
      const F = 176, weave = ramp(s, 0.2, 2.8), br = ramp(s, 3.6, 5.4); land(F, { scrub: 0 }); house(200, F + 30, 62, 46, 0.8); light(244, F + 24, 6, LAMP, 1);
      // 狡猾的人把线拉成一张网，罩向中间那一家；光一落下来，线全断了
      above(0.85 * br, 200, F + 30); const N = [[58, 154], [36, 222], [126, 252], [274, 252], [364, 222], [342, 154], [270, 116], [130, 116]], E = [[0, 3], [0, 4], [0, 5], [1, 5], [1, 6], [2, 6], [2, 7], [3, 7], [4, 7], [2, 5], [1, 4], [3, 6]];
      for (const [n, [a, b]] of E.entries()) { const u = cl(weave * 1.8 - n * 0.07), A0 = N[a], B0 = N[b]; if (br < 0.02) { if (u > 0) seg(...A0, lerp(A0[0], B0[0], u), lerp(A0[1], B0[1], u), RED, 0.95, 1.5); } else for (const [P, Q] of [[A0, B0], [B0, A0]]) { const l = lerp(0.5, 0.2, br); g.beginPath(); g.moveTo(...P); g.quadraticCurveTo(lerp(P[0], Q[0], l * 0.6), lerp(P[1], Q[1], l * 0.6) + 6 * br, lerp(P[0], Q[0], l) + Math.sin(n) * 9 * br, lerp(P[1], Q[1], l) + 26 * br); ink(RED, 0.95 - 0.3 * br, 1.5); } } for (const [x, y] of N) light(x, y, 8, RED, 1 - 0.35 * br);
    },

    pit({ s, now }) {
      const F = 172, go = cl(s / 3.6), f = ramp(s, 3.6, 4.8); land(F, { scrub: 0 });
      // 他自己挖的坑，盖上树枝想套别人；走过来的却是他自己
      g.fillStyle = '#33272c'; g.fillRect(L, F + 1, R - L, 400); seg(L, F, R, F, CLAY, 0.95, 1.5); for (let n = 0; n < 130; n++) { const [u, v] = RND[n]; ell(lerp(L, R, u), F + 8 + v * 90, 1.6, 1.1); fill(`rgba(${CLAY},0.28)`); } poly([[166, F - 1], [178, 262], [262, 262], [276, F - 1]], '#060811', null); path([[166, F], [178, 262], [262, 262], [276, F]]); ink(CLAY, 1, 1.5); poly([[290, F], [312, F - 22], [336, F - 25], [362, F]], '#4a3a3c', CLAY, 1, 1.3); seg(322, F - 22, 342, F - 62, WOOD, 1, 3); poly([[335, F - 62], [350, F - 58], [346, F - 74], [338, F - 76]], '#6a5a4c', CLAY, 1, 1.1);
      for (let n = 0; n < 13; n++) { const x = 168 + n * 8.4, m = Math.abs(n - 6) < 4 ? f : f * 0.25; at(x + (n - 6) * 2 * m, F - 2 + m * (74 + (n % 3) * 5), (n % 2 ? 0.4 : -0.3) + m * (n - 6) * 0.4, () => { seg(-15, 0, 15, 0, WOOD, 0.95, 1.6); for (const d of [-7, 1, 8]) seg(d, 0, d + 4, -5, LEAF, 0.85, 1.4); }); }
      const x = lerp(-20, 220, go), y = lerp(F - 11, 249, f * f); light(x, y, 9, RED, 1); if (go > 0.05) A.steps([[-20, F - 3], [Math.min(x, 160), F - 3]], 1, 14, RED, 0.6); ring(220, 249, 14, RED, 0.7 * ramp(s, 5, 6), 1.2); light(70, F - 11, 6.6, LAMP, 0.95);
    },

    noon({ s, now }) {
      const F = 168, k = ramp(s, 0.6, 2.6); land(F, { day: 1, scrub: 0 }); A.sun(200, 48, 14, now); for (const [x, w, h] of [[40, 56, 42], [360, 56, 42]]) house(x, F + 4, w, h, 0);
      // 太阳正在头顶，旁人都看得见路；狡猾的人各自罩在一团黑里，绕来绕去
      for (const [x, y] of [[92, 178], [306, 180], [198, 186]]) light(x, y, 6, LAMP, 1);
      for (const [n, [x0, y0, q]] of [[96, 226, 0], [206, 232, 2], [312, 224, 4]].entries()) { const f = (t) => [x0 + Math.sin(t * 0.9 + q) * 24 + Math.sin(t * 2.1) * 8, y0 + Math.cos(t * 1.3 + q) * 13], P = Array.from({ length: 40 }, (_, i) => f(now * 0.7 - i * 0.12)), [x, y] = P[0]; path(P); ink(RED, 0.75 * k, 1.5); g.save(); g.translate(x, y); g.scale(1, 0.82); const d = g.createRadialGradient(0, 0, 6, 0, 0, 44); d.addColorStop(0, `rgba(4,5,12,${0.96 * k})`); d.addColorStop(0.62, `rgba(4,5,12,${0.88 * k})`); d.addColorStop(1, 'rgba(4,5,12,0)'); g.fillStyle = d; g.fillRect(-46, -46, 92, 92); g.restore(); light(x, y, 6, RED, 1 - 0.3 * k); }
    },

    swords({ s, now }) {
      const F = 214, k = ramp(s, 2, 5); land(F, { day: 0.35 * k }); above(0.8 * k, 200, F + 20); house(116, F, 58, 44, k); // 几把剑压在穷人头上；光照下来，剑都落在地上，他身后的屋也亮了
      for (const [n, [x, r]] of [[136, 0.62], [172, 0.26], [214, -0.1], [250, -0.42], [286, -0.74]].entries()) { const u = cl(k * 1.6 - n * 0.12), a = Math.PI + r; at(0, 0, 0, () => blade(lerp(x, 60 + n * 74 + (n > 1 ? 20 : -20), u), lerp(134 - Math.cos(r) * 20, F + 34 + (n % 2) * 8, u * u), lerp(a, Math.PI * 1.5, u), 1, RED, 1 - 0.45 * u)); }
      light(210, F + 4, 8.5, LAMP, 0.6 + 0.4 * k); glow(210, F + 4, 50 * k, 44 * k, GOLD, 0.7 * k);
      for (const [n, x] of [330, 352, 372].entries()) light(lerp(x, x + 30, k), F - 4 + (n % 2) * 12, 8, RED, 1 - 0.55 * k);
    },

    branch({ s, now }) {
      const hit = ramp(s, 0.8, 1.2), wrap = ramp(s, 2.4, 4.8), grow = ramp(s, 5, 7.4); land(232, { scrub: 0 }); above(0.35 + 0.4 * wrap, 214, 232);
      // 一根枝子被打裂，又用布条一圈圈缠好，伤口上头长出新叶
      const tip = 0.36 * hit * (1 - wrap); path([[60, 300], [70, 210], [88, 150], [84, 60], [80, -140], [40, -140], [42, 60], [36, 170], [10, 300]]); g.closePath(); fill('#3f322e'); ink(CLAY, 1, 1.6); for (let n = 0; n < 9; n++) seg(50 + (n % 3) * 9, 40 + n * 24, 53 + (n % 3) * 9, 62 + n * 24, CLAY, 0.4, 1);
      const arm = (P, w) => { path(P); ink(CLAY, 1, w + 2.6); path(P); ink('84,64,52', 1, w); }; arm([[82, 148], [130, 134], [194, 122]], 13); at(194, 122, tip, () => { arm([[0, 0], [58, -14], [122, -20]], 10); arm([[58, -14], [92, -44]], 6); for (const [x, y, r] of [[118, -22, -0.4], [98, -20, 0.6], [92, -44, -1], [78, -32, 0.2], [72, -16, 0.8]]) { ell(x + 7, y, 9 * lerp(1, 0.8, hit * (1 - grow)), 4.4, r); fill(hit > 0.5 && grow < 0.3 ? '#4c4a40' : '#24504a'); ink(LEAF, 1 - 0.5 * hit * (1 - grow), 1.1); } for (const [n, [x, y, r]] of [[24, -10, -1.2], [44, -14, -0.9], [36, -12, 1], [108, -24, -1.3], [66, -20, -1.5]].entries()) { const q = ease(cl(grow * 1.6 - n * 0.14)); if (q > 0) at(x, y, r, () => { shape([[0, 0], [8 * q, -7 * q, 21 * q, 0], [8 * q, 7 * q, 0, 0]]); g.closePath(); fill('#3f8a6a'); ink('190,240,206', 1, 1.2); seg(2, 0, 16 * q, 0, '190,240,206', 0.7, 0.7); }); } });
      if (hit > 0) { path([[190, 112], [196, 119], [190, 125], [198, 131]]); ink(RED, hit * (1 - wrap), 3); } if (s > 0.6 && s < 1.7) for (let n = 0; n < 7; n++) { const t = n / 7 * TAU, q = 16 + 22 * cl((s - 0.7) / 0.8); seg(194 + Math.cos(t) * q * 0.6, 122 + Math.sin(t) * q * 0.6, 194 + Math.cos(t) * q, 122 + Math.sin(t) * q, HOLY, 1 - cl((s - 0.9) / 0.8), 1.8); }
      for (let n = 0; n < 9; n++) { const u = cl(wrap * 9 - n); if (u > 0) { const x = 172 + n * 5.4, y = 126 - n * 1.1; seg(x - 2, y + 10.5, lerp(x - 2, x + 5, u), lerp(y + 10.5, y - 11, u), '238,228,206', 1, 5.4); seg(x - 4.5, y + 10, lerp(x - 4.5, x + 2.5, u), lerp(y + 10, y - 11, u), '150,136,120', 0.8, 0.8); } } if (wrap > 0.98) { path([[212, 124], [218, 138], [214, 150]]); ink('238,228,206', 1, 3); path([[210, 126], [206, 142]]); ink('238,228,206', 1, 3); }
    },

    seven({ s, now }) {
      const F = 206, k = cl(s / 6.4), X = lerp(20, 316, ease(k)); land(F, { scrub: 0 }); path([[L, F + 14], [R, F + 14]]); ink('90,82,96', 0.8, 15); path([[L, F + 14], [R, F + 14]]); ink('40,42,62', 1, 12);
      // 路上长满六丛红荆棘，他一丛丛穿过去；第七丛在他面前分开，碰不到他
      for (let n = 0; n < 7; n++) { const x = 50 + n * 42 + (n === 6 ? 14 : 0), last = n === 6, past = cl((X - x + 8) / 18), h = 82 + (n % 3) * 16, op = last ? ramp(s, 4.6, 6.2) : past; for (let m = 0; m < 9; m++) { const u = m - 4, e = u < 0 ? -1 : 1, o = last ? op * 24 : past * 7, tx = x + u * 3.6 + e * o; thorn(tx, F + 8 + (m % 3) * 3, h * (0.72 + RND[m + n * 9][0] * 0.4) * (last ? 1 : 1 - 0.25 * past), now, RED, last ? 1 : 1 - 0.6 * past, u * 0.05 + e * (last ? 0.35 * op : 0.2 * past), m); } if (!last && past > 0.3) { path(bez(x - 17, F + 8, x, F - 34, x + 17, F + 8, 10)); ink(GOLD, past, 1.5); } }
      glow(X, F + 4, 40, 36, HOLY, 0.7); soul(X, F + 4, 8.5, GOLD, now); ring(X, F + 4, 17, HOLY, 0.9, 1.5);
    },

    famine({ s, now }) {
      const F = 200, k = ramp(s, 1.8, 5); land(F, { scrub: 0 }); g.fillStyle = '#2f262d'; g.fillRect(L, F + 1, 560 - 0, 300); A.cracked(L, 148, F + 6, 300, 1); above(0.85 * k, 200, F + 40);
      // 左边是裂开的田、枯秆和空罐；右边是一排矛；中间他站的地方，两边都到不了
      for (let n = 0; n < 24; n++) { const x = L + n * 23; if (x < 128) { seg(x, F + 3, x + 3, F - 16 - RND[n][0] * 12, CLAY, 0.85, 1.3); seg(x + 3, F - 14, x + 10, F - 8, CLAY, 0.7, 1); } } at(92, F + 34, 1.4, () => jar(0, 0, 32, 1)); at(44, F + 22, -1.5, () => jar(0, 0, 25, 0.9));
      for (let n = 0; n < 26; n++) { const x = lerp(262 + n * 20, 286 + n * 20, k), y = F + 8 + (n % 3) * 13; seg(x, y, x - 24 + 14 * k, y - 86, WOOD, 1, 2); at(x - 24 + 14 * k, y - 86, -0.27 + 0.16 * k, () => { shape([[-4, 0], [-4, -8, 0, -18], [4, -8, 4, 0]]); g.closePath(); fill('#8a6a44'); ink(RED, 1, 1.2); }); if (n < 6 || n > 8) light(x + 6, y - 14, 5, RED, 0.8); }
      soul(200, F + 14, 9.5, GOLD, now); const q = 44 * k; if (q > 1) { ell(200, F + 26, q, q * 0.3); ink(HOLY, 0.95 * k, 1.8); } sheaf(176, F + 34, 0.5 * k); jar(224, F + 34, 22 * k || 0.1, 1);
    },

    lash({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 1.6); land(F, { scrub: 0 });
      // 他藏在石缝里；一条条红鞭子抽过来，只抽在石头上
      poly([[84, F + 6], [98, 128], [134, 74], [186, 58], [206, 80], [212, F + 6]], '#2f3a5c', PALE, 0.95, 1.6); poly([[196, F + 6], [214, 92], [246, 64], [292, 96], [318, 160], [326, F + 6]], '#26304f', PALE, 0.95, 1.6); poly([[184, F + 6], [192, 156], [208, 118], [226, 160], [232, F + 6]], '#0a0e1c', PALE, 0.7, 1.1); for (let n = 0; n < 7; n++) seg(112 + n * 11, 150 - (n % 3) * 22, 120 + n * 12, 176 - (n % 3) * 20, PALE, 0.32, 0.9); glow(208, F - 18, 36, 44, GOLD, 0.7); soul(208, F - 14, 8.5, GOLD, now);
      for (const [n, [x0, y0, x1, y1]] of [[420, 60, 312, 150], [430, 130, 320, 196], [-20, 70, 100, 134], [-30, 150, 92, 190], [380, -10, 276, 82]].entries()) { const q = 0.5 + 0.5 * Math.sin(now * 2.6 + n * 1.7), P = Array.from({ length: 24 }, (_, i) => { const u = i / 23; return [lerp(x0, lerp(x0 + (x1 - x0) * 0.55, x1, q), u), lerp(y0, lerp(y1 - 50, y1, q), u) + Math.sin(u * 6 + q * 3) * 22 * u * (1 - u) * 2.4]; }); path(P); ink(RED, k * 0.95, 2.4); light(x0 + (x0 > 200 ? -2 : 2), y0, 9, RED, k); if (q > 0.93) for (const d of [-5, 0, 5]) seg(x1, y1, x1 + (x0 > 200 ? 13 : -13), y1 + d * 2, CLAY, 0.9 * k, 1.3); }
    },

    stones({ s, now }) {
      const F = 146, k = ramp(s, 1, 4.6); land(F, { day: 0.25, scrub: 0 }); g.fillStyle = '#25242f'; g.fillRect(L, F + 1, R - L, 400);
      // 田里乱躺的石头，一块块排成田边的矮墙，麦子就长起来了；野驴、鹿和狮子安静地在旁边
      for (let r = 0; r < 3; r++) for (let n = 0; n < 44; n++) barley(L + n * 28 + RND[n + r * 44][0] * 12, F + 40 + r * 16, (20 + RND[n][1] * 8) * cl(k * 1.8 - 0.7), now); for (let n = 0; n < 46; n++) { const [u, v, w] = RND[n + 15], x1 = L + 14 + n * 27.2, x0 = x1 + (u - 0.5) * 60, t = ease(cl(k * 1.4 - w * 0.4)); rock(lerp(x0, x1, t), lerp(F + 26 + v * 70, 236 + (n % 2) * 3, t), 13 + u * 3, 13 + w * 6, t > 0.8 ? GOLD : PALE); }
      onager(82, F + 14, 0.72, now, { eat: k > 0.5 ? 1 : 0 }); lion(300, F + 14, 0.55, now, { dir: -1 }); deer(lerp(150, 176, k), F + 12, 0.55, now * 0.4); soul(206, 212, 9, GOLD, now);
    },

    tent({ s, now }) {
      const F = 200, k = cl(s / 6); land(F); tent(200, F + 4, 88, 1); // 他绕着自己的住处走一圈，羊、罐子、粮袋，样样都在
      for (const [n, [x, d]] of [[36, 20], [66, 34], [92, 16], [24, 44]].entries()) sheep(x, F + d, 0.62, now * 0.5 + n, n === 1 ? 1 : 0); for (const [n, x] of [298, 320, 342].entries()) jar(x, F + 22 + (n % 2) * 4, 30 - n * 2, 1); K.bale(372, F + 26, 24, 20, 0.95); K.bale(366, F + 8, 20, 16, 0.95); const P = [[60, F + 54], [140, F + 32], [250, F + 32], [360, F + 48]], [x, y] = along(P, k); for (const [q, u, v] of [[0, 60, F + 24], [0.5, 200, F - 10], [0.9, 334, F + 6]]) glow(u, v, 56, 44, GOLD, 0.55 * cl((k - q + 0.08) * 6)); A.steps(P, k, 22, GOLD, 0.8); soul(x, y - 6, 9, GOLD, now);
    },

    grass({ s, now }) {
      const F = 156, k = ramp(s, 0.6, 6); land(F, { day: 0.3, scrub: 0 }); // 从他那里起，草一直铺到天边，草尖上都是小小的光
      for (let n = 0; n < 420; n++) { const [u, v, w, z] = RND[(n * 11 + 5) % 500], x = lerp(L, R, (u + n * 0.618) % 1), d = v * v, y = F + 5 + d * 108, on = cl((k * 1.5 - Math.hypot((x - 200) / 640, (y - 232) / 260)) * 5), h = (8 + d * 17 + w * 4) * on, sw = Math.sin(now * 1.1 + x * 0.04) * 2.4; if (h < 1) continue; for (const e of [-1, 0, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 1.5, y - h * 0.6, x + e * h * 0.32 + sw, y - h); ink(LEAF, 0.9, 1.1); } if (n % 3 === 0) light(x + sw, y - h - 2, 1.5 + d * 1.9, n % 2 ? '255,226,158' : GOLD, on * (0.75 + 0.25 * Math.sin(now * 2 + z * 9))); } soul(200, 226, 10, GOLD, now);
    },

    sheaves({ s, now }) {
      const F = 172, k = ramp(s, 1.6, 5.4); land(F, { day: 0.75, scrub: 0 }); g.fillStyle = '#2f2a30'; g.fillRect(L, F + 1, R - L, 400); // 田割完了，一捆捆排在打谷场上；最后一捆熟透的，也收上来放好
      for (let n = 0; n < 80; n++) { const [u, v] = RND[n], x = lerp(L, R, u), y = F + 8 + v * 80; seg(x, y, x + 1, y - 5, GOLD, 0.7, 1.4); } ell(250, F + 34, 132, 25); fill('#4a4038'); ink(CLAY, 0.9, 1.3); for (const [n, x] of [150, 184, 218, 286, 320, 352].entries()) sheaf(x, F + 36 + (n % 2) * 9, 0.92, (n % 3 - 1) * 0.06);
      const P = bez(48, F + 60, 130, F - 50, 252, F + 48, 24), [x, y] = along(P, k); glow(x, y - 24, 62, 54, GOLD, 0.8); sheaf(x, y, 1.15, 0.5 * (1 - k)); const q = ramp(s, 5.2, 7); soul(lerp(x - 34, 252, q * 0) + 0, y - 14, 8.5, GOLD, now, { a: 1 - 0.55 * q });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
