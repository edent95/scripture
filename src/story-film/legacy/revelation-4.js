// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 4 章的画面：天上开着的门，宝座，绿宝石一样的虹，玻璃海，二十四个座位，四个活物。
// 光色照第 1 章开头那张表。这一章定下来、后面各章照用的：
//   坐在宝座上的那一位 = 宝座上一大团没有边的光，里面有碧玉的淡绿和红玉髓的红，不画样子；长老 = 淡金的光，停在椅背前面，金冠冕是一条窄金环，搁在椅子扶手上；
//   狮子、牛犊、鹰画动物，像人脸的那一个只画一团软边的光；六个翅膀都画，「长满眼睛」画成许多小光点；羔羊 = 白色的小羊，颈边一条细红线，七颗光绕着它。
// 公用零件：throne(K) 返回 revProps(K) 的全部，再加上（第 5 章以后从这一章 import）：
//   heaven(now, { rim }) 天上的地面和两边的云；seat(x, y, k, now, { sit, a }) 宝座，(x, y) 是光的中心，k=1 时宽约 130、脚在 y+72；
//   bow(x, y, r, now, a) 虹；chairs(now, { on, down, crowns }) 二十四个座位和长老：on 坐下几成、down 俯伏几成、crowns 冠冕放到宝座前几成；band(x, y, w, a) 金环；
//   fires(x, y, w, now, a, k) 宝座前七盏火；glass(now, { y, a }) 玻璃海；
//   living(n, x, y, k, now, { a, wings, eyes }) 四活物 0 狮 1 牛 2 人脸 3 鹰，(x, y) 是身子中间，k=1 时宽约 170；four(now, { a, k }) 四个各就各位；
//   lamb(x, y, k, now, { a, dir, step, seven, mark }) 羔羊，(x, y) 是蹄下，k=1 时宽约 70 高约 62，seven 七颗光亮几成；
//   scene(now, { sit, bow, chairs, fires, glass, four }) 整个天上的场面一次画完，各项传 0–1（chairs 可传对象）；cam(k, x, y, z, f) 镜头推近到 (x, y) 放大 z 倍；wing 一只翅膀。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE } from './luke-1.js';
import { ANGEL, BRIGHT, ELDER, FIRE, NATIONS, RND, SEER, WARM, revProps } from './revelation-1.js';
import { props } from '../genesis-kit.js';
import { beasts } from './daniel-7.js';

export const JASPER = '176,250,222', SARD = '255,112,84', EMERALD = '92,226,164', GLASS = '170,214,255';

export function throne(K) {
  const { g, at, ell, fill, ink, light, path, seg, sky } = K, V = revProps(K), { box, cloud, fade, flame, haze, poly, shape } = V, G = props(K), B = beasts(K, V);
  const heaven = (now, { rim = 1 } = {}) => { sky(1); const q = g.createLinearGradient(0, 150, 0, 300); q.addColorStop(0, '#1b2752'); q.addColorStop(1, '#151d3e'); g.fillStyle = q; g.fillRect(L, 156, R - L, 600); seg(L, 156, R, 156, LAMP, 0.35, 1); if (rim) for (const e of [-1, 1]) for (let n = 0; n < 8; n++) cloud(200 + e * (168 + n * 62), 164 - (n % 3) * 7, 62, n + (e + 1) * 5, 0.95); };
  const bow = (x, y, r, now, a = 1) => { if (a <= 0.01) return; const t0 = Math.PI * 0.94; for (let b = 0; b < 9; b++) { const c = ['30,120,92', '44,156,112', '70,196,140', EMERALD, '170,255,216', EMERALD, '70,196,140', '44,156,112', '30,120,92'][b], G = g.createLinearGradient(0, y - r * 0.25, 0, y + r * 0.2); G.addColorStop(0, `rgba(${c},0.92)`); G.addColorStop(1, `rgba(${c},0)`); g.beginPath(); g.arc(x, y, r * (1 + b * 0.024), t0, t0 + Math.PI * 1.12 * cl(a)); g.strokeStyle = G; g.lineWidth = r * 0.027; g.lineCap = 'butt'; g.stroke(); } haze(x, y - r * 0.6, r * 1.3, r * 0.8, (0.4 + 0.06 * Math.sin(now * 1.3)) * a, EMERALD); };
  /** 宝座：石阶、宽座、高背；上面那一团光没有边 */
  const seat = (x, y, k, now, { sit = 1, a = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 210, 170, 0.6 * sit, WARM);
    for (let n = 0; n < 3; n++) box(-50 - n * 13, 46 + n * 9, 100 + n * 26, 9, ['#4c5c98', '#42518a', '#38467c'][n], GOLD, 0.95, 1.2); box(-37, -52, 74, 98, '#33427a', GOLD, 1, 2); box(-42, -59, 84, 9, '#5a6aa6', GOLD, 1, 1.6); for (const e of [-1, 1]) box(e * 36 - 5, -50, 10, 96, '#4c5c98', GOLD, 1, 1.4); box(-28, -42, 56, 60, '#44559a', '255,232,176', 0.9, 1.1); box(-46, 16, 92, 30, '#3c4b88', GOLD, 1, 1.7); for (const e of [-1, 1]) { box(e * 43 - 7, -4, 14, 50, '#4c5c98', GOLD, 1, 1.5); box(e * 43 - 9, -9, 18, 6, '#c89a4c', '255,240,200', 1, 1.1); } box(-20, 38, 40, 9, '#5a6aa6', GOLD, 1, 1.2); for (let n = 0; n < 7; n++) { ell(-33 + n * 11, 26, 2.8, 3.6); fill(n % 2 ? '#7ae0b8' : '#e06a50'); ink('255,240,200', 0.9, 0.7); }
    if (sit > 0.01) { haze(-7, -8, 92 * sit, 84 * sit, 1.2 * sit, JASPER); haze(9, 4, 80 * sit, 74 * sit, 1.25 * sit, SARD); haze(0, -4, 66 * sit, 62 * sit, 1.9 * sit, '255,250,236'); haze(0, -4, 42 * sit, 40 * sit, 2 * sit, '255,253,246'); for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 90], t = (now * (0.05 + v * 0.05) + w) % 1, d = 14 + t * 92; ell(Math.cos(u * TAU) * d, -4 + Math.sin(u * TAU) * d * 0.85, 1.9, 1.9); fill(`rgba(${n % 2 ? JASPER : SARD},${0.95 * sit * Math.sin(Math.PI * t)})`); } } }));
  const band = (x, y, w, a = 1) => fade(a, () => { const h = w * 0.34; ell(x, y - h, w, w * 0.36); ink('196,148,72', 1, Math.max(1, w * 0.13)); g.beginPath(); g.ellipse(x, y - h, w, w * 0.36, 0, Math.PI, 0, true); g.lineTo(x + w, y); g.ellipse(x, y, w, w * 0.36, 0, 0, Math.PI); g.closePath(); fill('#e2b660'); ink('255,244,212', 1, Math.max(0.7, w * 0.1)); });
  /** 一把长老的椅子，(x, y) 是脚下中间 */
  const chair = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); const E = '226,200,150', C = '#43528c'; box(-13, -37, 26, 30, '#33427a', E, 1, 1.2); box(-9, -33, 18, 16, C, E, 0.6, 0.7); for (const e of [-1, 1]) { box(e * 13.5 - 1.8, -40, 3.6, 40, '#4c5c98', E, 1, 0.9); ell(e * 13.5, -41, 2.4, 2.2); fill('#c89a4c'); ink('255,240,200', 1, 0.7); } box(-16, -14, 32, 14, C, E, 1, 1.1); seg(-15, -9, 15, -9, E, 0.6, 0.8); for (const e of [-1, 1]) { box(e * 16 - 2.2, -20, 4.4, 20, '#4c5c98', E, 1, 0.9); box(e * 16 - 3.4, -22.5, 6.8, 3, '#5a6aa6', E, 1, 0.9); } box(-20, 0, 40, 3.4, '#39487e', E, 0.9, 0.9); });
  /** 二十四个：[x, y, 大小]，左右各两排，从远到近 */
  const CHAIRS = [-1, 1].flatMap((e) => [...[0, 1, 2, 3, 4].map((n) => { const t = lerp(-0.86, 0.72, n / 4); return [200 + e * Math.cos(t) * 122, 186 + Math.sin(t) * 50, 0.48 + (Math.sin(t) + 1) * 0.13]; }), ...[0, 1, 2, 3, 4, 5, 6].map((n) => { const t = lerp(-0.98, 0.86, n / 6); return [200 + e * Math.cos(t) * 182, 190 + Math.sin(t) * 76, 0.48 + (Math.sin(t) + 1) * 0.17]; })]).sort((p, q) => p[1] - q[1]);
  const chairs = (now, { on = 1, down = 0, crowns = 0 } = {}) => { CHAIRS.forEach(([x, y, k]) => chair(x, y, k)); CHAIRS.forEach(([x, y, k], n) => { const q = cl(on * 6 - Math.abs(n - 12) * 0.4), e = x < 200 ? 1 : -1, d = ease(down * 1.4 - RND[n][0] * 0.4), X = lerp(x, lerp(x, 200, 0.42) + e * 4, d), Y = lerp(y - 23 * k, y + 6, d); if (q > 0) light(X, Y, 5.2 * k + 0.6, ELDER, q); const c = ease(crowns * 1.5 - RND[n + 30][0] * 0.5), m = n % 8, r = Math.floor(n / 8); band(lerp(x + 16 * k * -e, 130 + m * 18.5 + r * 6 + RND[n][1] * 5, c), lerp(y - 21 * k, 184 + r * 13 + RND[n][2] * 3, c) - Math.sin(Math.PI * c) * 26, lerp(5 * k, 5.6, c), q); }); };
  const fires = (x, y, w, now, a = 1, k = 1) => { for (let n = 0; n < 7; n++) { const u = n / 3 - 1, X = x + u * w, Y = y - u * u * 7 * k, q = cl(a * 7 - n); haze(X, Y - 16 * k, 28 * k, 28 * k, 0.95 * q, FIRE); for (const e of [-1, 0, 1]) seg(X, Y - 8 * k, X + e * 5 * k, Y + (e ? 0 : 1.4 * k), GOLD, 1, 1.5 * k); poly([[X - 7 * k, Y - 11 * k], [X - 5 * k, Y - 5 * k, X, Y - 5 * k], [X + 5 * k, Y - 5 * k, X + 7 * k, Y - 11 * k]], '#a87a34', '255,232,176', 1, 0.9 * Math.sqrt(k)); if (q > 0.02) flame(X, Y - 10 * k, 4.4 * k, 21 * k * q, now, q, n * 1.7); } };
  /** 玻璃海：平得没有一条浪，照得见上面的光 */
  const glass = (now, { y = 172, a = 1 } = {}) => fade(a, () => { g.save(); g.beginPath(); g.rect(L, y, R - L, 600); g.clip(); const q = g.createLinearGradient(0, y, 0, y + 130); q.addColorStop(0, '#6f9fe0'); q.addColorStop(0.45, '#3a62ae'); q.addColorStop(1, '#1f3672'); g.fillStyle = q; g.fillRect(L, y, R - L, 600); haze(200, y + 6, 130, 90, 1.2, '255,250,236'); haze(180, y + 40, 90, 60, 0.6, JASPER); haze(222, y + 46, 90, 60, 0.55, SARD); for (let n = 0; n < 16; n++) { const x = L + n * 82; poly([[x, y], [x + 16 + (n % 3) * 12, y], [x - 60 + (n % 3) * 12, y + 160], [x - 96, y + 160]], `rgba(255,255,255,${0.05 + (n % 3) * 0.03})`); } g.restore(); seg(L, y, R, y, '240,250,255', 1, 1.3); for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 200], x = L + u * (R - L), Y = y + 10 + v * 100, r = 5 * Math.abs(Math.sin(now * 0.8 + n * 2)); seg(x - r, Y, x + r, Y, '255,255,255', 0.9, 1); seg(x, Y - r * 0.7, x, Y + r * 0.7, '255,255,255', 0.9, 1); } });

  // ── 四活物 ──
  /** 一只翅膀：根在 (x, y)，朝 a（0 向右，负是往上），羽毛往下散开 fan；dir=-1 画左边 */
  const wing = (x, y, len, a, dir, now, { n = 8, fan = 0.72, c = ['#6a5030', '#8a6a3c'], l = '255,230,180', eyes = 1, t = 0 } = {}) => { const flap = Math.sin(now * 1.5 + t) * 0.05; for (let m = n - 1; m >= 0; m--) { const u = m / (n - 1), A = a + fan * u + flap, q = len * (1 - 0.42 * u), w = len * 0.085, C = Math.cos(A) * dir, S = Math.sin(A), P = (d, e) => [x + C * d - S * e * dir, y + S * d + C * e * dir]; poly([P(0, -w * 0.4), [...P(q * 0.55, -w * 1.3), ...P(q, -w * 0.1)], [...P(q * 0.7, w * 1.3), ...P(0, w * 0.4)]], c[m % 2], l, 1, 1); seg(...P(q * 0.1, 0), ...P(q * 0.9, 0), l, 0.45, 0.7); }
    if (eyes) for (let m = 0; m < n; m++) { const u = m / (n - 1), A = a + fan * u + flap, q = len * (1 - 0.42 * u); for (const [d, z] of [[0.84, 1], [0.58, 0.8]]) { const X = x + Math.cos(A) * dir * q * d, Y = y + Math.sin(A) * q * d, b = 0.55 + 0.45 * Math.sin(now * 1.8 + m * 1.7 + d * 9 + t); light(X, Y, len * 0.02 * z + 0.7, LAMP, eyes * b); } } };
  const six = (x, y, len, now, o = {}) => { for (const [a, z, t] of [[-0.02, 0.84, 0], [-0.72, 1, 1], [-1.42, 1.02, 2]]) for (const d of [-1, 1]) wing(x, y, len * z, a, d, now, { ...o, t }); };
  const dots = (pts, now, k, a) => pts.forEach(([x, y], n) => light(x, y, 1.7 * k, LAMP, a * (0.6 + 0.4 * Math.sin(now * 2 + n * 1.9))));
  const living = (n, x, y, k, now, { a = 1, wings = 1, eyes = 1 } = {}) => fade(a, () => at(x, y, 0, () => {
    g.scale(k, k); haze(0, -6, 120, 100, 0.55, [GOLD, LAMP, WARM, '255,190,120'][n]);
    if (n === 0) { if (wings) six(-6, -20, 92, now, { eyes, c: ['#5e4424', '#7c5a2e'] }); B.lionB(-6, 52, 0.84, now, { keep: 0, step: 0 }); dots([[-36, 0], [-22, -8], [-8, 2], [6, -6], [-28, 10], [-12, 12], [10, 10], [20, -2], [-40, 28], [14, 30]], now, 1, eyes); }
    if (n === 1) { if (wings) six(-8, -4, 92, now, { eyes, c: ['#4a5c92', '#6478b2'], l: '236,242,255' }); G.ox(-6, 50, 1.12, 0.6); dots([[-36, 6], [-22, 0], [-8, 8], [6, 0], [-28, 18], [-10, 20], [12, 14], [22, 4], [-38, 34], [22, 34]], now, 1, eyes); }
    if (n === 2) { if (wings) six(0, 0, 92, now, { eyes, c: ['#7a5a3a', '#9c7848'], l: '255,238,204' }); haze(0, 4, 62, 72, 1.6, '255,214,170'); haze(0, 0, 40, 46, 1.9, '255,238,214'); haze(0, 0, 26, 30, 2, '255,250,240'); for (let m = 0; m < 18; m++) { const [u, , w] = RND[m + 140], t = (now * 0.12 + w) % 1; ell((u - 0.5) * 60, lerp(56, -50, t), 1.6, 1.6); fill(`rgba(255,240,214,${Math.sin(Math.PI * t)})`); } dots([[-26, 26], [26, 26], [-20, 44], [20, 44], [0, 56], [-34, 6], [34, 6]], now, 1, eyes); }
    if (n === 3) { const y0 = Math.sin(now * 1.5) * 3; at(0, y0, 0, () => { if (wings) six(0, -8, 98, now, { eyes, fan: 0.66, c: ['#4e3826', '#6e5036'], l: '244,214,164' }); else for (const d of [-1, 1]) wing(0, -8, 98, -0.6, d, now, { eyes, c: ['#4e3826', '#6e5036'], l: '244,214,164' }); for (let m = -3; m <= 3; m++) poly([[m * 2.4 - 3, 28], [m * 7 - 5, 62], [m * 7.6, 68, m * 7 + 5, 62], [m * 2.4 + 3, 28]], m % 2 ? '#6e5036' : '#5a402a', '244,214,164', 1, 1); poly([[-13, -18], [-19, 12, -8, 38], [0, 44, 8, 38], [19, 12, 13, -18], [8, -32, 0, -32], [-8, -32, -13, -18]], '#7a5a3c', '244,214,164', 1, 1.5); for (let r = 0; r < 4; r++) for (let m = -1; m <= 1; m++) { g.beginPath(); g.arc(m * 7 + (r % 2) * 3, -8 + r * 10, 4, 0.2, 2.9); ink('244,214,164', 0.6, 0.8); }
      poly([[-9, -26], [-12, -46, 2, -48], [12, -47, 14, -39], [25, -38, 25, -29], [18, -33, 12, -31], [9, -26, 9, -20], [0, -14, -9, -26]], '#a87a44', '255,226,170', 1, 1.4); poly([[13, -40], [25, -39, 25, -28], [19, -33, 12, -32]], '#5a4630', '255,226,170', 1, 0.9); ell(6, -39, 1.7, 1.7); fill('#1a1010'); dots([[-8, 6], [7, 4], [-4, 20], [6, 22], [0, -8]], now, 1, eyes); }); }
  }));
  const FOUR = [[84, 122, 0.5], [318, 122, 0.5], [118, 52, 0.44], [286, 50, 0.44]];
  const four = (now, { a = 1, k = 1 } = {}) => [2, 3, 0, 1].forEach((n, m) => { const [x, y, z] = FOUR[n]; living(n, x, y, z * k, now + n, { a: cl(a * 4 - m) }); });

  /** 羔羊：完整的小羊，活着、站着；颈边一条细红线；七颗光绕着它 */
  const lamb = (x, y, k, now, { a = 1, dir = 1, step = 0, seven = 1, mark = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, -32, 74, 62, 1.1, BRIGHT);
    g.save(); g.scale(dir, 1); const W = '#e9edf8', D = '118,132,178'; for (const [lx, ph, c] of [[-13, 2, '#c3cbe2'], [13, 0.6, '#c3cbe2'], [-19, 0, W], [8, 3, W]]) { const q = Math.sin(now * 6 + ph) * 5 * step; poly([[lx - 3, -20], [lx - 2.4 + q, 0], [lx + 2.6 + q, 0], [lx + 4, -20]], c, D, 1, 1); seg(lx - 2.4 + q, -1, lx + 2.6 + q, -1, '92,84,96', 1, 2.4); }
    poly([[-25, -30], [-34, -28, -34, -18], [-31, -15, -27, -20], [-24, -24, -22, -26]], W, D, 1, 1.1);
    const C = [[-20, -22, 9], [-22, -31, 9], [-14, -39, 9.5], [-3, -41, 9.5], [8, -40, 9], [16, -34, 9], [16, -24, 8.5], [6, -19, 8.5], [-7, -18, 8.5]]; for (const [a1, b, r] of C) { ell(a1, b, r, r * 0.92); ink(D, 1, 2.4); } for (const [a1, b, r] of C) { ell(a1, b, r, r * 0.92); fill(W); } ell(-3, -30, 20, 12); fill(W); for (const [a1, b] of [[-19, -30], [-10, -35], [0, -33], [9, -35], [-13, -25], [-3, -25], [7, -27], [15, -30]]) { g.beginPath(); g.arc(a1, b, 3.6, 0.3, 3.8); ink('150,164,206', 0.9, 1); }
    poly([[11, -30], [12, -48, 20, -56], [32, -56, 34, -47], [30, -34, 24, -26], [16, -22, 11, -30]], W, D, 1, 1.1); for (const [a1, b] of [[17, -34], [20, -42], [25, -34]]) { g.beginPath(); g.arc(a1, b, 3, 0.3, 3.8); ink('150,164,206', 0.9, 0.9); }
    poly([[19, -62], [27, -71, 37, -65], [50, -57, 52, -51], [51, -45, 43, -46], [32, -47, 24, -49], [16, -54, 19, -62]], '#f7f8fd', D, 1, 1.2); poly([[23, -63], [12, -65, 7, -57], [14, -53, 24, -57]], '#e6d6dc', D, 1, 1); ell(37, -59, 1.6, 1.7); fill('#2a3050'); seg(47, -48, 51, -49.6, '118,104,130', 1, 1); for (const [a1, b] of [[22, -66], [28, -69], [33, -67]]) { ell(a1, b, 4, 3.4); fill(W); g.beginPath(); g.arc(a1, b, 3, 3.4, 6); ink(D, 0.8, 0.9); }
    if (mark) { shape([[13.4, -40], [20, -33, 30, -37.5]]); ink('214,60,54', mark, 1.8); } g.restore();
    if (seven) for (let n = 0; n < 7; n++) { const t = Math.PI * (1.04 + (n / 6) * 0.92) + Math.sin(now * 0.5 + n) * 0.03, q = cl(seven * 7 - n); light(Math.cos(t) * 62, -34 + Math.sin(t) * 58, 3.3, WARM, q * (0.8 + 0.2 * Math.sin(now * 2 + n * 2))); } }));

  const scene = (now, { sit = 1, bow: b = 1, chairs: c = 1, fires: f = 1, glass: s = 1, four: v = 1 } = {}) => { heaven(now); bow(200, 96, 74, now, b); if (s) glass(now, { y: 160, a: s }); seat(200, 100, 0.74, now, { sit }); if (c) chairs(now, typeof c === 'object' ? c : { on: c }); if (v) four(now, { a: v }); if (f) fires(200, 186, 62, now, f, 0.92); };
  /** 镜头：把 (x, y) 摆到画面中间，放大 z 倍；k 从 0 到 1 推过去 */
  const cam = (k, x, y, z, f) => { const q = lerp(1, z, k); g.save(); g.translate(lerp(0, 200 - x * q, k), lerp(0, 145 - y * q, k)); g.scale(q, q); f(); g.restore(); };
  return { ...V, G, band, bow, cam, chair, chairs, fires, four, glass, heaven, lamb, living, scene, seat, six, wing };
}

export const BEATS = [
  { at: '天上有一扇门开着', set: 'door', dur: 6.5, p: { open: 1 } },
  { at: '上到这里来', set: 'door', dur: 7, p: { open: 1, up: 1 } },
  { at: '有一个宝座设在天上', set: 'seat', dur: 6.5, p: { sit: 1 } },
  { at: '看上去像碧玉和红玉髓', set: 'gems', dur: 7, p: {} },
  { at: '有一道虹围着宝座', set: 'seat', dur: 6.5, p: { sit: 1, bow: 1 } },
  { at: '二十四个宝座', set: 'hall', dur: 7, p: { chairs: 1 } },
  { at: '头上戴着金冠冕', set: 'elders', dur: 7, p: {} },
  { at: '闪电、响声和雷鸣', set: 'storm', dur: 7, p: {} },
  { at: '点着七盏火灯', set: 'fires', dur: 7, p: {} },
  { at: '一片玻璃的海', set: 'sea', dur: 7, p: {} },
  { at: '有四个活物', set: 'hall', dur: 7, p: { chairs: 1, fires: 1, glass: 1, four: 1 } },
  { at: '第一个活物像狮子', set: 'lion', dur: 6, p: {} },
  { at: '第二个像小牛', set: 'calf', dur: 6, p: {} },
  { at: '第三个有一张像人的脸', set: 'face', dur: 6, p: {} },
  { at: '第四个像飞着的鹰', set: 'eagle', dur: 6, p: {} },
  { at: '各有六个翅膀', set: 'wings', dur: 7, p: {} },
  { at: '日夜不停地说', set: 'holy', dur: 8, p: {} },
  { at: '二十四位长老就俯伏', set: 'bowed', dur: 6.5, p: { down: 1 } },
  { at: '把他们的冠冕放在宝座前', set: 'bowed', dur: 7, p: { down: 1, crowns: 1 } },
  { at: '因为你创造了万物', set: 'made', dur: 8, p: {} },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { door: { open: 0, up: 0 }, seat: { sit: 0, bow: 0 }, hall: { chairs: 0, fires: 0, glass: 0, four: 0 }, bowed: { down: 0, crowns: 0 } });

const sets = (K) => {
  const { g, clouds, ell, fill, hills, ink, light, moon, path, seg, sky } = K, T = throne(K), { G, band, bow, box, cam, cloud, chair, chairs, fade, fires, glass, haze, heaven, john, living, poly, scene, seat, shape, wing, words } = T;
  const one = (n) => ({ s, now }) => { // 一个活物走近，占满画面
    heaven(now); const k = ramp(s, 0, 4); bow(200, 40, 150, now, 1); haze(200, 30, 260, 150, 0.8, WARM); living(n, lerp(n % 2 ? 330 : 70, 200, k), lerp(110, 150, k), lerp(0.5, 1.4, k), now, { wings: 1 });
  };
  return {
    door({ now, p }) { g.save(); push(g, p.up, 1.65, 200, 96);
      const o = p.open, u = ease(p.up); sky(1); haze(200, 70, 200, 150, 1.2 * o); for (const e of [-1, 1]) for (let n = 0; n < 8; n++) cloud(200 + e * (82 + n * 60), 140 - (n % 3) * 9, 62, n + (e + 1) * 6, 1, n < 2 ? ANGEL : LAMP);
      box(158, 22, 84, 112, '#0a1022', GOLD, 1, 2.4); fade(o, () => { const q = g.createLinearGradient(0, 22, 0, 134); q.addColorStop(0, '#fff6dc'); q.addColorStop(1, '#f2c674'); box(158, 22, 84, 112, q); }); for (const e of [-1, 1]) { const x = 200 + e * 42, X = x + e * lerp(-42, 30, o); poly([[x, 22], [X, 22 + 10 * o], [X, 134 + 12 * o], [x, 134]], '#6a4a30', '255,232,176', 1, 1.5); for (const v of [0.14, 0.5, 0.86]) { seg(x, 22 + 112 * v, X, 22 + 112 * v + 11 * o, '176,120,60', 1, 6); for (const u of [0.18, 0.5, 0.82]) { ell(lerp(x, X, u), 22 + 112 * v + 11 * o * u, 2.2, 2.2); fill('#f0cf8a'); } } } box(148, 12, 104, 10, '#8a8ea4', GOLD, 1, 1.6); for (const e of [-1, 1]) box(200 + e * 47 - 5, 22, 10, 114, '#8a8ea4', GOLD, 1, 1.6);
      hills(232, L, R, 0.8); g.fillStyle = '#161e3a'; g.fillRect(L, 231, R - L, 500); seg(L, 232, R, 232, STONE, 0.6, 1.1); for (let n = 0; n < 50; n++) { const [a, , c] = RND[n + 40], t = (now * 0.2 + c) % 1; ell(200 + (a - 0.5) * lerp(70, 40, t), lerp(140, 240, t), 1.7, 1.7); fill(`rgba(${WARM},${o * Math.sin(Math.PI * t)})`); } john(200, lerp(248, 112, u), now, 1, lerp(8, 6, u)); if (u > 0.02 && u < 0.98) for (let n = 0; n < 8; n++) { ell(200 + Math.sin(n * 2) * 4, lerp(248, lerp(248, 112, u), n / 8), 1.6, 1.6); fill(`rgba(${SEER},0.6)`); } g.restore();
    },
    seat({ now, p }) { heaven(now); bow(200, 122, 106, now, p.bow); seat(200, 126, 1.14, now, { sit: p.sit, a: cl(0.2 + p.sit * 2) }); john(66, 240, now, 1, 6.5); },
    gems({ s, now }) {
      // 两块没有切过的石头：淡绿的碧玉、红的玉髓，和宝座上的光同一种颜色
      heaven(now); const k = ramp(s, 0.6, 3), j = ramp(s, 2, 4.4); seat(200, 78, 0.86, now); const rock = (x, y, z, c, l, h, a) => fade(a, () => { haze(x, y - 26 * z, 90 * z, 70 * z, 1.3, l); const E = [[x - 44 * z, y], [x - 50 * z, y - 26 * z, x - 28 * z, y - 40 * z], [x - 8 * z, y - 62 * z, x + 16 * z, y - 50 * z], [x + 46 * z, y - 42 * z, x + 44 * z, y - 16 * z], [x + 46 * z, y - 2 * z, x + 34 * z, y + 2 * z], [x, y + 8 * z, x - 44 * z, y]]; poly(E, c, l, 1, 1.8); g.save(); shape(E); g.closePath(); g.clip(); for (let n = 0; n < 9; n++) { const o = n * 9 * z; shape([[x - 60 * z, y - o], [x - 20 * z, y - 20 * z - o, x + 10 * z, y - 4 * z - o], [x + 40 * z, y + 8 * z - o, x + 60 * z, y - 8 * z - o]]); ink(n % 3 ? h : l, n % 3 ? 0.45 : 0.8, n % 3 ? 2.4 : 1.2); } haze(x - 10 * z, y - 34 * z, 34 * z, 22 * z, 1.2, '255,255,255'); g.restore(); });
      rock(104, 248, 1.15, '#3f8f7c', JASPER, '150,230,200', k); rock(298, 248, 1.15, '#a8402e', '255,170,140', '232,110,80', j); for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 200], e = n % 2, t = (now * 0.2 + c) % 1; ell(lerp(200, e ? 298 : 104, t) + (a - 0.5) * 30, lerp(78, 200, t) + (b - 0.5) * 20, 1.8, 1.8); fill(`rgba(${e ? SARD : JASPER},${(e ? j : k) * Math.sin(Math.PI * t)})`); }
    },
    hall({ now, p }) { scene(now, { chairs: p.chairs, fires: p.fires, glass: p.glass, four: p.four }); john(200, 280, now, 0.9, 5); },
    elders({ s, now }) {
      // 三把椅子走近看：白衣叠好搭在扶手边，金环搁在另一边
      heaven(now); haze(200, 10, 260, 150, 1, WARM); [[72, 246], [200, 252], [328, 246]].forEach(([x, y], n) => { const k = ramp(s, 0.4 + n * 0.7, 2 + n * 0.7), q = ramp(s, 1.4 + n * 0.7, 3 + n * 0.7), Z = 3.1; chair(x, y, Z); light(x, y - 24 * Z, 13, ELDER, k); fade(q, () => { poly([[x - 60, y - 72], [x - 48, y - 78, x - 35, y - 72], [x - 34, y - 16], [x - 41, y - 10, x - 48, y - 15], [x - 55, y - 9, x - 62, y - 15]], '#eef2fc', '128,142,190', 1, 1.3); for (const e of [-55, -48, -41]) { shape([[x + e, y - 72], [x + e + 3, y - 44, x + e - 1, y - 16]]); ink('128,142,190', 0.8, 1.1); } }); band(x + 48, y - 70, 17, q); haze(x + 48, y - 78, 40, 30, 0.8 * q); if (q > 0.5) for (const d of [-9, 0, 9]) { ell(x + 48 + d, y - 68 + (d ? 0 : 1.5), 1.8, 1.8); fill('#e06a50'); } });
    },
    storm({ s, now }) {
      // 光从宝座两边劈出去，云跟着翻
      heaven(now); const w = Math.floor(s * 1.6), f = 1 - ((s * 1.6) % 1), held = s >= 6.9; const vein = (x, y, t, len, w, seed, a) => { const P = [[x, y]]; let q = t; for (let n = 0; n < 7; n++) { const [u, v] = RND[(seed * 13 + n) % 320]; q = t + (u - 0.5) * 1.5; x += Math.cos(q) * len * (0.09 + v * 0.13); y += Math.sin(q) * len * (0.09 + v * 0.13); P.push([x, y]); if (w > 1.4 && (n === 2 || n === 4)) vein(x, y, t + (n === 2 ? 0.75 : -0.7), len * 0.5, w * 0.45, seed + 31 + n, a * 0.8); } for (let n = 0; n < 7; n++) { const z = w * (1 - n / 8.5); seg(...P[n], ...P[n + 1], '140,180,255', a * 0.3, z * 3.4); seg(...P[n], ...P[n + 1], '255,252,232', a, z); } }; clouds(0.9); haze(200, 110, 330, 200, 0.5 + f * 0.7, LAMP); bow(200, 116, 88, now, 1); [-2.75, -0.42, 2.72, 0.36, -2.1, -1.02].forEach((t, n) => { const on = held ? 1 : (w + n) % 3 === 0 ? f : 0.12; vein(200 + Math.cos(t) * 40, 116 + Math.sin(t) * 40, t, 250, 3.4, n * 17 + (held ? 0 : (w % 4) * 5), on); }); seat(200, 120, 0.94, now);
      for (let n = 0; n < 90; n++) { const [u, v, c] = RND[n + 100], t = (now * 0.42 + Math.floor(c * 4) / 4 + v * 0.04) % 1, d = 60 + t * 260; ell(200 + Math.cos(u * TAU) * d, 120 + Math.sin(u * TAU) * d * 0.7, 1.7, 1.7); fill(`rgba(${LAMP},${0.8 * Math.sin(Math.PI * t)})`); }
    },
    fires({ s, now }) { heaven(now); bow(200, 48, 124, now, 1); seat(200, 60, 1.15, now); fires(200, 246, 162, now, ramp(s, 0.4, 4.6), 2.5); },
    sea({ s, now }) {
      // 一片海铺到天边，平得没有一条浪，宝座和火整个照在里面
      heaven(now); const k = ramp(s, 0.2, 4); bow(200, 78, 88, now, 1); seat(200, 84, 0.86, now); fires(200, 160, 118, now, 1, 1); const Y = 166; g.save(); g.beginPath(); g.rect(L, Y, R - L, 600); g.clip(); const q = g.createLinearGradient(0, Y, 0, 300); q.addColorStop(0, `rgba(120,170,236,${k})`); q.addColorStop(0.5, `rgba(58,100,182,${k})`); q.addColorStop(1, `rgba(30,52,110,${k})`); g.fillStyle = q; g.fillRect(L, Y, R - L, 600); fade(0.55 * k, () => { g.save(); g.translate(0, Y * 2 - 2); g.scale(1, -1); bow(200, 78, 88, now, 1); seat(200, 84, 0.86, now); fires(200, 160, 118, now, 1, 1); g.restore(); }); for (let n = 0; n < 16; n++) { const x = L + n * 82; poly([[x, Y], [x + 16 + (n % 3) * 12, Y], [x - 60 + (n % 3) * 12, 320], [x - 96, 320]], `rgba(255,255,255,${(0.05 + (n % 3) * 0.03) * k})`); } g.restore(); seg(L, Y, R, Y, '240,250,255', k, 1.4); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 200], x = L + u * (R - L), y = Y + 12 + v * 100, r = 6 * k * Math.abs(Math.sin(now * 0.8 + n * 2)); seg(x - r, y, x + r, y, '255,255,255', 0.9, 1); seg(x, y - r * 0.7, x, y + r * 0.7, '255,255,255', 0.9, 1); }
    },
    lion: one(0), calf: one(1), face: one(2), eagle: one(3),
    wings({ s, now }) {
      // 只看翅膀：六只一对一对张开，满是小光点
      heaven(now, { rim: 0 }); haze(200, 150, 260, 170, 0.9, WARM); const o = (n) => ramp(s, 0.2 + n * 1.2, 1.8 + n * 1.2); [[0.05, 170], [-0.62, 205], [-1.36, 200]].forEach(([a, len], n) => { for (const d of [-1, 1]) wing(200 + d * 8, 168, len * lerp(0.3, 1, o(n)), lerp(1.2, a, o(n)), d, now, { n: 9, fan: 0.66 * lerp(0.4, 1, o(n)), eyes: o(n), t: n, c: ['#5c4a34', '#806744'] }); }); living(0, 206, 196, 1.15, now, { wings: 0 });
    },
    holy({ s, now }) {
      // 天从夜到日、从日到夜，四个活物的声音没有停过
      const t = (s / 8) * 1.7, day = t < 1 ? Math.sin(Math.PI * t) : 0; heaven(now); g.fillStyle = `rgba(120,150,214,${0.6 * day})`; g.fillRect(L, -400, R - L, 556); for (const e of [0, 1]) { const q = t - e; if (q < 0 || q > 1) continue; const x = lerp(-10, 410, q), y = 96 - Math.sin(Math.PI * q) * 78, a = Math.min(1, Math.sin(Math.PI * q) * 3); if (e) moon(x, y, a); else G.sun(x, y, 13, now, a); } bow(200, 142, 82, now, 1); seat(200, 146, 0.84, now);
      const P = [[64, 206, 0.72], [336, 206, 0.72], [92, 92, 0.58], [312, 92, 0.58]]; P.forEach(([x, y, k], n) => { living(n, x, y, k, now + n); words(x + (x < 200 ? 24 : -24), y - 6, 200, 146, 1, now + n * 0.4, WARM, { bend: -20, n: 10, sp: 0.42, r: 2.1 }); });
    },
    bowed({ now, p }) { cam(cl(p.crowns * 1.2), 200, 196, 1.75, () => { heaven(now); bow(200, 82, 84, now, 1); seat(200, 88, 0.84, now); g.save(); g.translate(0, 8); chairs(now, { on: 1, down: p.down, crowns: p.crowns }); g.restore(); if (p.crowns > 0.5) haze(200, 206, 110, 24, (p.crowns - 0.5) * 2); }); },
    made({ s, now }) {
      // 光从宝座落下去，底下有了日月、海、草木、走兽飞鸟
      sky(1); haze(200, 0, 260, 140, 1.1, WARM); G.sun(66, 56, 12, now, ramp(s, 0.6, 2)); moon(338, 52, ramp(s, 1, 2.4)); seat(200, 46, 0.62, now); hills(184, L, R, ramp(s, 1.4, 3)); fade(ramp(s, 1.2, 2.6), () => { G.pool(190, now); }); const I = [[-430, 330], [-200, 214, -40, 206], [80, 194, 170, 222], [230, 242, 250, 330]]; fade(ramp(s, 1.8, 3.2), () => poly(I, '#1b3340', '150,206,186', 0.9, 1.4));
      const pl = ramp(s, 2.6, 5); [['round', -60, 226, 1.2], ['palm', 18, 218, 1.2], ['fruit', 62, 216, 1], ['wheat', 168, 262, 1.2], ['flower', 40, 252, 1.2], ['grass', 150, 246, 1.2], ['round', -140, 236, 1.3], ['grass', -20, 256, 1.2]].forEach(([q, x, y, z], n) => G.plant(q, x, y, z * cl(pl * 2 - n * 0.12), now, n)); fade(ramp(s, 4, 5.4), () => { G.deer(104, 262, 0.62, 0); G.lion(28, 276, 0.5, now); }); fade(ramp(s, 4.6, 6), () => { G.fish(312, 234, 0.8, now); G.fish(362, 262, 0.6, now + 2); G.fish(-230, 300, 0.8, now); for (const [x, y, z] of [[128, 112, 0.7], [160, 98, 0.55], [262, 124, 0.7], [292, 110, 0.5]]) G.bird(x + Math.sin(now * 0.5 + x) * 6, y, z, now * 5 + x); }); for (let n = 0; n < 60; n++) { const [a, , c] = RND[n + 60], t = (now * 0.16 + c) % 1; ell(200 + (a - 0.5) * lerp(40, 420, t), lerp(70, 230, t), 1.6, 1.6); fill(`rgba(${n % 3 ? WARM : NATIONS[n % 6]},${0.85 * Math.sin(Math.PI * t)})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
