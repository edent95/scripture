// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《启示录》第 12 章的画面：披着日头的妇人；火红色的龙；孩子被提；天上的战争；鹰的翅膀和河；海边的沙。
// 妇人只画成一团暖光：日头在外一圈光芒，月亮在下，十二颗星围成一圈，不拼人形；孩子是一小点白光。龙照经文：七个头十只角，七条窄窄的金额带，一条大蛇身。
// 米迦勒和天使 = 冷白的光加刀；龙的使者 = 暗红的光。经文没说的（哪个国、哪个年代）都不画。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from '../kit.js';
import { STONE } from './luke-1.js';
import { ANGEL, BRIGHT, EVIL, FIRE, LEAF, NATIONS, RND, WARM } from './revelation-1.js';
import { hosts9 } from './revelation-9.js';

const RIM = '255,150,104', CHILD = '250,252,255';

export const BEATS = [
  { at: '身上披着太阳', set: 'woman', dur: 7, p: { crown: 0 } },
  { at: '十二颗星的冠冕', set: 'woman', dur: 7, p: { crown: 1 } },
  { at: '在阵痛和生产的剧痛中喊叫', set: 'woman', dur: 7, p: { crown: 1, pain: 1 } },
  { at: '一条火红色的大龙', set: 'dragon', dur: 8, p: {} },
  { at: '扫走了天上三分之一的星', set: 'sweep', dur: 7.5, p: {} },
  { at: '龙站在那快要生产的妇人面前', set: 'wait', dur: 7.5, p: { near: 1 } },
  { at: '将来要用铁杖牧养', set: 'birth', dur: 7.5, p: {} },
  { at: '到上帝和他的宝座那里去了', set: 'caught', dur: 7.5, p: {} },
  { at: '妇人逃到旷野', set: 'desert', dur: 8, p: {} },
  { at: '跟龙作战', set: 'war', dur: 8, p: {} },
  { at: '大龙被摔了下去', set: 'thrown', dur: 7.5, p: {} },
  { at: '现在都来到了', set: 'voice', dur: 7, p: {} },
  { at: '是靠羔羊的血', set: 'blood', dur: 7.5, p: {} },
  { at: '你们欢乐吧', set: 'woe', dur: 8, p: {} },
  { at: '就去追逼那生了男孩的妇人', set: 'chase', dur: 7, p: {} },
  { at: '大鹰的两只翅膀', set: 'wings', dur: 7.5, p: {} },
  { at: '半个时期', set: 'fed', dur: 8, p: {} },
  { at: '像一条河', set: 'river', dur: 7.5, p: { flow: 1 } },
  { at: '大地张开口', set: 'river', dur: 7.5, p: { flow: 1, gulp: 1 } },
  { at: '就去跟她其余的后代作战', set: 'rest', dur: 7.5, p: {} },
  { at: '它就站在海边的沙上', set: 'shore', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { woman: { crown: 0, pain: 0 }, wait: { near: 0 }, river: { flow: 0, gulp: 0 } });

/** 龙：13 章也用 */
export const wyrm = (K) => {
  const { g, at, ell, fill, ink, path, seg } = K, V = hosts9(K), { fade, shape, poly, haze, B } = V;
  /** 一条有粗细的蛇身：P(t) 给位置，W(t) 给半粗；o = 肚子那一边 */
  const body = (P, W, now, { c = '#8e2320', belly = '#d8743c', rim = RIM, N = 40, o = 1, spine = 1 } = {}) => {
    const A = [], C = [], M = []; for (let n = 0; n <= N; n++) { const t = n / N, [x, y] = P(t), [p, q] = P(Math.min(1, t + 0.012)), [u, v] = P(Math.max(0, t - 0.012)), d = Math.hypot(p - u, q - v) || 1, nx = -(q - v) / d, ny = (p - u) / d, r = W(t); A.push([x + nx * r, y + ny * r]); C.push([x - nx * r, y - ny * r]); M.push([x, y, nx, ny, r]); }
    if (spine) for (let n = 2; n < N - 1; n += 2) { const [x, y, nx, ny, r] = M[n], a = Math.atan2(-ny * o, -nx * o) + Math.PI / 2; B.spike(x - nx * o * r * 0.92, y - ny * o * r * 0.92, a - 0.35 * o, r * 0.75 + 3, Math.max(1.4, r * 0.32), '#5a1418', rim); }
    path([...A, ...C.slice().reverse()]); g.closePath(); fill(c); ink(rim, 1, 1.6);
    const S = o > 0 ? A : C; path([...S, ...M.slice().reverse().map(([x, y, nx, ny, r]) => [x + nx * o * r * 0.38, y + ny * o * r * 0.38])]); g.closePath(); fill(belly); for (let n = 1; n < N; n++) { const [x, y, nx, ny, r] = M[n]; if (r < 2) continue; seg(x + nx * o * r * 0.38, y + ny * o * r * 0.38, x + nx * o * r, y + ny * o * r, '90,24,20', 0.7, 1); } path(S); ink(rim, 1, 1.4);
    for (let n = 1; n < N; n++) { const [x, y, nx, ny, r] = M[n]; if (r < 5) continue; for (const e of [-0.62, -0.16]) { g.beginPath(); const X = x + nx * o * r * e, Y = y + ny * o * r * e, a = Math.atan2(ny, nx); g.arc(X, Y, r * 0.24, a - 1.4, a + 1.4); ink('255,176,120', 0.5, 0.9); } } void now;
  };
  /** 一个头，朝 +x；h = 几只角；open = 张口 */
  const head = (x, y, a, k, now, { open = 0.4, h = 1, crown = 1, flip = 1 } = {}) => at(x, y, a, () => { g.scale(k, k * flip); const j = open * 0.62;
    at(4, 5, j, () => { shape([[-8, -4], [8, -1, 24, 0], [33, 1, 34, 4], [30, 9, 14, 9], [-2, 10, -10, 5]]); g.closePath(); fill('#7a1c1c'); ink(RIM, 1, 1.2); if (open > 0.2) for (const m of [12, 20, 27]) B.spike(m, 1, 0.1, 5, 1.5, '#f2e6cc', '110,60,50'); });
    if (open > 0.25) { const w = Math.sin(now * 3 + x) * 3; path([[8, 4], [24, 8], [38, 8 + w]]); ink('255,120,130', 1, 1.8); seg(38, 8 + w, 45, 4 + w, '255,120,130', 1, 1.3); seg(38, 8 + w, 45, 11 + w, '255,120,130', 1, 1.3); }
    for (let n = 0; n < h; n++) B.horn(-7 + n * 8, -9, -0.75 + n * 0.3, 24, 3.6, -0.3, '#d8b888', '255,240,206');
    shape([[-14, 8], [-19, -4, -10, -12], [2, -17, 12, -10], [24, -7, 36, -5], [42, -2, 39, 3], [32, 6, 20, 4], [10, 5, 4, 8]]); g.closePath(); fill('#a42a22'); ink(RIM, 1, 1.4); if (open > 0.2) for (const m of [16, 24, 32]) B.spike(m, 4, Math.PI, 5.4, 1.5, '#f2e6cc', '110,60,50'); ell(35, -2, 1.3, 1); fill('#3a0c10'); path([[6, -8.5], [12, -6], [18, -5.6]]); ink('255,206,120', 1, 2.2); path([[4, -11], [12, -9], [20, -7]]); ink('70,14,18', 1, 2);
    if (crown) { poly([[-9.6, -13], [-3.6, -16.4], [-1.6, 6], [-7.6, 8]], '#d9a441', '255,244,206', crown, 1.1); for (const m of [-10, -3, 4]) { ell(-5.6 + (m + 10) * 0.1, m, 1.2, 1.2); fill(`rgba(255,250,224,${crown})`); } } });
  const HN = [1, 1, 2, 2, 2, 1, 1];
  /** 整条龙：胸在 (x, y)，朝右（dir = -1 朝左）；reach = 脖子往前伸；tail = 尾巴的形 */
  const dragon = (x, y, k, now, { dir = 1, a = 1, open = 0.4, reach = 0, tail = 0, crown = 1, rot = 0 } = {}) => fade(a, () => at(x, y, rot, () => { g.scale(k * dir, k); haze(-20, -40, 200, 130, 0.9, '232,72,44');
    const T = (t) => { const X = 6 - t * 262 + Math.sin(t * 9.4) * 24 * (0.2 + t) * Math.min(1, t * 5), Y = -2 + Math.min(1, t * 6) * 26 + Math.sin(t * 10.2 + now * 0.5 + 0.6) * (32 - 6 * t) * Math.min(1, t * 4) - t * t * (40 + 130 * tail); return [X, Y]; };
    body(T, (t) => (27 * (1 - t) ** 0.8 + 1.4) * Math.min(1, 0.72 + t * 3), now, { o: -1 });
    const order = [0, 6, 1, 5, 2, 4, 3]; for (const n of order) { const e = (n - 3) / 3, A0 = lerp(-2.0 + n * 0.355, -1.02 + n * 0.26, reach) + Math.sin(now * 0.8 + n * 1.3) * 0.045, len = (98 - Math.abs(e) * 6 + (n % 2) * 24) * (1 + 0.22 * reach), bx = 6 - 5 * e, by = -4 + e * 9, ex = bx + Math.cos(A0) * len, ey = by + Math.sin(A0) * len, s = Math.sin(now * 0.7 + n * 2) * 5; const N = (t) => { const q = Math.sin(Math.PI * t) * (15 + s); return [lerp(bx, ex, t) + Math.sin(A0) * q * (n < 3 ? -1 : 0.7), lerp(by, ey, t) - Math.cos(A0) * q * (n < 3 ? -1 : 0.7)]; }; body(N, (t) => 11.5 - 4.6 * t, now, { N: 14, o: 1, spine: 1 }); const [hx, hy] = N(1); head(hx, hy, lerp(-0.62 + n * 0.2, -0.3 + n * 0.11, reach) + Math.sin(now * 0.9 + n) * 0.05, 0.82, now, { open: cl(open * (0.7 + 0.5 * Math.sin(now * 1.1 + n * 1.7) ** 2)), h: HN[n], crown }); } }));
  /** 妇人：一团暖光，外面一圈日头的光芒，月亮在下，十二颗星围成一圈 */
  const woman = (x, y, k, now, { a = 1, sun = 1, moon = 1, stars = 1, glow = 1 } = {}) => fade(a, () => at(x, y, 0, () => { g.scale(k, k); haze(0, 0, 150, 130, 1.2 * glow, '255,214,140'); if (sun > 0.01) for (let n = 0; n < 32; n++) { const t = (n / 32) * TAU + now * 0.03, r = (n % 2 ? 48 : 60) * (0.7 + 0.3 * sun); poly([[Math.cos(t - 0.05) * 35, Math.sin(t - 0.05) * 35], [Math.cos(t) * r, Math.sin(t) * r], [Math.cos(t + 0.05) * 35, Math.sin(t + 0.05) * 35]], `rgba(255,216,130,${0.95 * sun})`); }
    const q = g.createRadialGradient(0, 0, 0, 0, 0, 32); q.addColorStop(0, '#fff6de'); q.addColorStop(0.7, '#ffe6b2'); q.addColorStop(1, 'rgba(255,208,130,0.5)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 32, 0, TAU); g.fill();
    if (moon > 0.01) fade(moon, () => { haze(0, 104, 74, 28, 1, '206,222,255'); g.beginPath(); g.arc(0, 78, 34, 0.12 * Math.PI, 0.88 * Math.PI); g.quadraticCurveTo(0, 108, Math.cos(0.12 * Math.PI) * 34, 78 + Math.sin(0.12 * Math.PI) * 34); g.closePath(); fill('#e6ecff'); ink('255,255,255', 1, 1.2); });
    if (stars > 0.01) for (let n = 0; n < 12; n++) { const s1 = cl(stars * 1.8 - n * 0.066), t = (n / 12) * TAU - Math.PI / 2, r = lerp(150, 80, ease(s1)), X = Math.cos(t) * r, Y = Math.sin(t) * r; fade(s1, () => { haze(X, Y, 20, 20, 1.1, BRIGHT); const w = 8 + Math.sin(now * 1.4 + n) * 0.8; const P = []; for (let m = 0; m < 16; m++) { const b = (m / 16) * TAU - Math.PI / 2, d = m % 2 ? w * 0.3 : m % 4 ? w * 0.62 : w * 1.15; P.push([X + Math.cos(b) * d, Y + Math.sin(b) * d]); } poly(P, '#fff4d0', '255,255,255', 1, 0.8); }); } }));
  return { ...V, wbody: body, dhead: head, dragon, woman };
};

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky, water } = K, V = wyrm(K);
  const { B, G, bolt, bow, chairs, cloud, crack, dragon, fade, flame, god, haze, heaven, homes, lamb, poly, seat, shade, shape, smoke, sword, woman, words, dhead, wbody } = V;
  const kid = (x, y, r = 5, a = 1) => { haze(x, y, r * 5, r * 5, 1.3 * a, CHILD); light(x, y, r, CHILD, a); };
  const desert = (now, y = 206, c = '#3c3440') => { hills(y - 14, L, R, 0.8); g.fillStyle = c; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, '236,204,160', 1, 1.4); for (let r = 0; r < 4; r++) { const P = []; for (let x = L; x <= R; x += 12) P.push([x, y + 14 + r * 19 + Math.sin(x * 0.026 + r * 1.7) * 5]); path(P); ink('236,204,160', 0.35, 1.1); } for (const [x, q, z] of [[-140, 12, 1], [-30, 26, 0.7], [60, 10, 0.8], [330, 14, 0.9], [440, 30, 1.1], [540, 12, 0.8]]) poly([[x - 20 * z, y + q], [x - 14 * z, y + q - 13 * z], [x + 2 * z, y + q - 19 * z], [x + 15 * z, y + q - 10 * z], [x + 21 * z, y + q]], '#574a50', '236,204,160', 1, 1.1); void now; };
  /** 有名有姓的星空：三分之一（每三颗第三颗）给尾巴扫走 */
  const FIELD = Array.from({ length: 48 }, (_, n) => [-190 + ((n * 0.618) % 1) * 780, 8 + RND[n + 3][1] * 120, 4 + RND[n + 9][0] * 3.4]);
  const st = (x, y, w, a = 1, r = 0) => { if (a < 0.02) return; haze(x, y, w * 3, w * 3, 0.8 * a, BRIGHT); const P = []; for (let m = 0; m < 16; m++) { const b = (m / 16) * TAU - Math.PI / 2 + r, d = m % 2 ? w * 0.3 : m % 4 ? w * 0.62 : w * 1.15; P.push([x + Math.cos(b) * d, y + Math.sin(b) * d]); } poly(P, `rgba(255,244,208,${a})`); };
  return {
    woman({ s, now, p, B: M }) {
      const first = !M.p.crown, pain = p.pain; sky(1); clouds(0.5); for (let n = 0; n < 11; n++) cloud(-120 + n * 64, 276 + (n % 2) * 10, 58, n, 1, ANGEL); const beat = pain * (0.5 + 0.5 * Math.sin(now * 1.7)); if (pain > 0.02) for (let n = 0; n < 60; n++) { const t = RND[n][0] * TAU, u = (now * 0.3 + RND[n + 20][1]) % 1, r = 74 + u * 150; seg(200 + Math.cos(t) * r, 128 + Math.sin(t) * r, 200 + Math.cos(t) * (r + 13), 128 + Math.sin(t) * (r + 13), '255,176,140', pain * 0.95 * Math.sin(Math.PI * u), 2); } woman(200 + pain * Math.sin(now * 5) * 1.2, 116, 1.06 + 0.1 * beat, now, { sun: first ? ramp(s, 0.4, 3) : 1, moon: first ? ramp(s, 2, 4.6) : 1, stars: p.crown, glow: 1 + 0.7 * beat });
    },
    dragon({ s, now }) {
      const k = ramp(s, 0.2, 4.4); sky(0.8); haze(210, 150, 320, 200, 0.9 * k, '190,40,30'); dragon(lerp(60, 196, k), 206, 1.24, now, { a: ramp(s, 0, 1.4), open: ramp(s, 3, 5.4) * 0.8 }); for (let n = 0; n < 12; n++) cloud(-150 + n * 64, 270 + (n % 2) * 8, 60, n + 4, 1, EVIL, '52,26,44');
    },
    sweep({ s, now }) {
      // 尾巴从左上扫到右下，三颗里带走一颗，落到地上
      const k = ramp(s, 0.6, 4.2); sky(0.6); hills(222, L, R, 0.8); G.ground(236, '#22283c'); homes(80, 250, 0.7, now, 0.6); homes(330, 250, 0.7, now, 0.6, 2); homes(-110, 250, 0.7, now, 0.6); homes(520, 250, 0.7, now, 0.6); const A = lerp(-2.45, -1.02, k), AA = lerp(-2.75, 0.4, k), px = 200, py = 290, tip = (t) => { const r = t * 285, b = A - (1 - t) * 0.5 * (1 - k) + Math.sin(t * 5 - now * 0.8) * 0.1 - 0.35 * t * t * Math.cos(k * Math.PI); return [px + Math.cos(b) * r * 1.15, py + 30 + Math.sin(b) * r]; }; FIELD.forEach(([x, y, w], n) => { if (n % 3 !== 2) return st(x, y, w); const b = Math.atan2(y - 266, (x - 200) / 1.15), h = cl((AA - b) * 1.1 + 0.02), q = ease(cl(h * 1.1)), X = lerp(x, x + 70 + RND[n][0] * 50, q), Y = lerp(y, 246 + RND[n + 4][1] * 40, q * q); if (q > 0.02 && q < 0.98) for (let m = 1; m < 6; m++) ell(X - m * 5, Y - m * 8, 2 - m * 0.25, 2 - m * 0.25), fill(`rgba(255,226,160,${0.7 - m * 0.1})`); st(X, Y, w, 1, q * 3); if (q > 0.95) haze(X, Y, 26, 12, 0.8, '255,150,90'); }); wbody(tip, (t) => 25 * (1 - t) ** 0.8 + 1.8, now, { o: -1 });
    },
    wait({ s, now, p }) {
      const k = p.near; sky(0.8); haze(90, 170, 240, 170, 0.9, '190,40,30'); woman(322, 122, 0.76, now, { glow: 1 + 0.2 * Math.sin(now * 1.5) }); dragon(lerp(-10, 98, k), 214, 1.08, now, { reach: k, open: lerp(0.2, 1, k) }); for (let n = 0; n < 12; n++) cloud(-150 + n * 64, 276 + (n % 2) * 8, 58, n + 4, 1, n < 6 ? EVIL : ANGEL, n < 6 ? '52,26,44' : undefined); void s;
    },
    birth({ s, now }) {
      // 小小的白光从那团光里出来；一根铁杖；地上各国的光朝着它
      const k = ramp(s, 0.4, 3), t = ramp(s, 2.4, 5.4); sky(1); woman(120, 104, 0.74, now, {}); hills(210, L, R, 0.7); G.ground(222, '#20283c'); const X = lerp(120, 262, k), Y = lerp(104, 116, k) - Math.sin(Math.PI * k) * 24; for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 60], x0 = -160 + ((n * 0.618) % 1) * 720, x = lerp(x0, 262 + (x0 - 262) * 0.62, t); light(x, 236 + v * 44, 4.8, NATIONS[n % 6], 0.95); if (t > 0.1 && n % 3 === 0) words(x, 232 + v * 44, X, Y, t, now + u, WARM, { a: 0.8 * t, bend: -16, n: 6 }); } fade(ramp(s, 1.6, 3.4), () => { haze(292, 150, 50, 110, 0.7, '200,214,240'); at(292, 214, 0.2, () => box2(-3, -150, 6, 158)); }); kid(X, Y, 7.5); function box2(x, y, w, h) { const q = g.createLinearGradient(x, 0, x + w, 0); q.addColorStop(0, '#565e70'); q.addColorStop(0.4, '#c4cede'); q.addColorStop(1, '#4a5162'); g.fillStyle = q; g.fillRect(x, y, w, h); g.beginPath(); g.rect(x, y, w, h); ink('230,238,252', 1, 1); for (let m = 0; m < 9; m++) seg(x + 1.4 + (m % 3) * 1.6, y + 8 + m * 15, x + 2.4 + (m % 3) * 1.6, y + 14 + m * 15, '40,46,60', 0.7, 1); }
    },
    caught({ s, now }) {
      // 白光一直往上到宝座前；龙头扑上来，扑了个空
      const k = ramp(s, 0.6, 4.4), h = Math.sin(Math.PI * ramp(s, 0.6, 3.4)); sky(0.9); bow(200, 46, 62, now, 1); god(200, 44, 190, now, 0.5 + 0.5 * k); seat(200, 50, 0.5, now); haze(110, 240, 240, 130, 0.9, '190,40,30'); woman(356, 214, 0.5, now, {}); dragon(70, 278 - 14 * h, 1.04, now, { reach: 0, open: 0.4 + 0.6 * h, rot: -0.12 * h }); const X = lerp(320, 200, ease(k)) + Math.sin(k * Math.PI) * 46, Y = lerp(204, 88, k); for (let n = 1; n < 16; n++) { const q = Math.max(0, k - n * 0.025), x = lerp(320, 200, ease(q)) + Math.sin(q * Math.PI) * 46, y = lerp(204, 88, q); if (k < 0.99) { ell(x, y, 2.6 - n * 0.13, 2.6 - n * 0.13); fill(`rgba(255,255,255,${0.8 - n * 0.05})`); } } kid(X, Y, 7);
    },
    desert({ s, now }) {
      // 那团光走进旷野，到一处有水有饼的地方
      const k = ramp(s, 0.2, 4.4), t = ramp(s, 3.6, 6); sky(1); desert(now, 208); G.pool(262, now, '#2c5290'); G.plant('palm', 306, 246, 1.7, now, 1); G.plant('palm', 350, 252, 1.3, now, 2); jar(262, 258, 26, 1); for (const [x, y] of [[290, 258], [303, 258], [296.5, 252]]) { ell(x, y, 8, 4.4); fill('#d09a58'); ink('255,232,190', 1, 1.1); } haze(276, 250, 60, 30, 1.2 * t, GOLD); const X = lerp(-20, 214, k); for (let n = 0; n < 14; n++) { const x = X - 20 - n * 17; if (x < -30) break; ell(x, 246 + (n % 2) * 4, 3, 1.6); fill('rgba(255,226,160,0.6)'); } woman(X, 190 - Math.abs(Math.sin(now * 2)) * 3 * (1 - k), 0.56, now, {});
    },
    war({ s, now }) {
      // 白光拿着刀一层层压过去，把龙往后逼
      const k = ramp(s, 0.4, 5.4); sky(0.9); god(-20, 40, 260, now, 0.9); haze(330, 160, 230, 180, 1, '190,40,30'); for (let n = 0; n < 12; n++) cloud(-150 + n * 64, 278 + (n % 2) * 8, 58, n + 4, 1, ANGEL);  const F = lerp(76, 158, k); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 80], x = lerp(252, 330, k) + u * 130 - 30, y = 30 + ((n * 41) % 200); light(x, y, 5 + v * 1.5, EVIL, 0.95); if (n % 4 === 0) sword(x - 5, y + 2, 28, 1, Math.PI + 0.7 - v * 1.6); } dragon(lerp(266, 340, k), 214, 1.08, now, { dir: -1, open: 0.9, reach: 1 - k }); for (let n = 0; n < 24; n++) { const [u, v] = RND[n + 30], j = Math.max(0, Math.sin(now * 1.6 + n)) * 12, x = F - 30 - u * 170 + j, y = 28 + ((n * 37) % 226); haze(x, y, 18, 18, 0.7, ANGEL); light(x, y, 4.6 + v * 2, ANGEL, 1); if (n % 4 === 1) sword(x + 7, y, 34, 1, -0.9 + v * 1.6); } haze(F + 8, 134, 90, 90, 1.6, BRIGHT); light(F + 8, 134, 13, BRIGHT, 1); sword(F + 24, 132, 64, 1, -0.18 + 0.12 * Math.sin(now * 1.6));
    },
    thrown({ s, now }) {
      const k = ramp(s, 0.4, 3.6), q = k * k; sky(0.8); for (let n = 0; n < 13; n++) { const e = Math.abs(n - 6) < 1.6 ? 1 : 0; cloud(-150 + n * 60 + (n - 6) * 14 * e, 48 + (n % 2) * 9, 54, n, 1, ANGEL); } god(200, -10, 170, now, 1); hills(214, L, R, 0.7); G.ground(228, '#28242e'); crack(206, 236, 76, ramp(s, 3, 4.4), 6); crack(120, 244, 50, ramp(s, 3.2, 4.6), 9); for (let n = 0; n < 26; n++) { const [u, v] = RND[n + 14], t = cl(k * 1.3 - u * 0.3), x = -80 + ((n * 0.618) % 1) * 560, y = lerp(30, 236 + v * 44, t * t); for (let m = 1; m < 5; m++) { if (t < 1) { ell(x, y - m * 8, 2.4 - m * 0.4, 2.4 - m * 0.4); fill(`rgba(232,96,70,${0.7 - m * 0.14})`); } } light(x, y, 5, EVIL, 0.95); } dragon(206, lerp(36, 226, q), 0.98, now, { rot: lerp(2.7, 0.16, q), open: 0.9 }); smoke(206, 246, 120, now, ramp(s, 3.2, 5) * 0.35, { w: 90, n: 20, c: '150,130,136' });
    },
    voice({ s, now }) {
      const k = ramp(s, 0.4, 5); heaven(now); bow(200, 82, 84, now, 1); god(200, 80, 130 + 200 * k, now, 0.4 + 0.6 * k); seat(200, 88, 0.84, now); g.save(); g.translate(0, 8); chairs(now, { on: 1, down: 0 }); g.restore(); for (let n = 0; n < 150; n++) { const t = RND[n][0] * TAU, u = (now * 0.13 + RND[n + 30][1]) % 1; if (u > k) continue; const r = 40 + u * 330; ell(200 + Math.cos(t) * r * 1.1, 90 + Math.sin(t) * r, 1.4 + u * 1.6, 1.4 + u * 1.6); fill(`rgba(255,240,206,${0.95 * Math.sin(Math.PI * u)})`); }
    },
    blood({ s, now }) {
      // 羔羊在中间，血滴落下来的地方，一点点暗了的光变白、站到前面；红的退下去
      const k = ramp(s, 1, 5); heaven(now); god(200, 104, 180, now, 1); lamb(200, 168, 1.5, now, { step: 0 }); for (let n = 0; n < 9; n++) { const t = (now * 0.32 + n / 9) % 1, x = 176 + n * 6; ell(x, lerp(172, 236, t * t), 2.1, 2.9); fill(`rgba(206,44,50,${Math.sin(Math.PI * t)})`); } for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x0 = 200 + e * (30 + m * 19), y = 230 + ((m * 13) % 44), q = cl(k * 1.8 - m * 0.05); light(x0, y, 6, q > 0.5 ? CHILD : '150,146,170', 0.55 + 0.45 * q); if (q > 0.3) words(x0, y - 8, x0 + e * 60, y - 96, q, now + n * 0.2, WARM, { a: q * 0.8, bend: 0, n: 6 }); } for (let n = 0; n < 12; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * lerp(74 + n * 7, 260 + n * 16, k), y = 108 + n * 9; light(x, y, 6, EVIL, 0.95); }
    },
    woe({ s, now }) {
      // 云上面都是跳着的光；云底下，海和地都黑下来，红的龙来了
      const k = ramp(s, 1.8, 5.4); sky(1 - 0.6 * k); god(200, -20, 260, now, 1); for (let n = 0; n < 44; n++) { const [u, v, w] = RND[n + 7], x = -190 + ((n * 0.618) % 1) * 780, y = 22 + v * 52 - Math.abs(Math.sin(now * 2 + w * 6)) * 9; light(x, y, 4 + u * 2, n % 3 ? ANGEL : LAMP, 1); } for (let n = 0; n < 14; n++) cloud(-170 + n * 58, 96 + (n % 2) * 9, 56, n, 1, ANGEL); water(0, 6, 0.3 * k + 0.1, 196); path([[180, 700], [196, 262], [230, 226], [300, 212], [R, 206], [R, 700]]); g.closePath(); fill('#28303a'); path([[196, 262], [230, 226], [300, 212], [R, 206]]); ink('236,204,160', 0.9, 1.5); homes(330, 250, 0.9, now, 1 - 0.7 * k); homes(470, 246, 0.9, now, 1 - 0.7 * k, 1); const dk = g.createLinearGradient(0, 100, 0, 210); dk.addColorStop(0, 'rgba(30,4,10,0)'); dk.addColorStop(1, `rgba(30,4,10,${0.45 * k})`); g.fillStyle = dk; g.fillRect(L, 100, R - L, 600); haze(180, 170, 230, 90, 1.1 * k, '200,44,30'); dragon(lerp(120, 176, k), lerp(120, 196, k), 0.78, now, { a: ramp(s, 1.4, 3), open: 0.9 });
    },
    chase({ s, now }) {
      const k = ramp(s, 0.2, 5.4); sky(0.8); desert(now, 208); haze(70, 180, 240, 150, 0.9, '190,40,30'); dragon(lerp(-90, 96, k), 226, 1, now, { reach: 1, open: 1 }); const X = lerp(150, 322, k); for (let n = 1; n < 10; n++) { ell(X - n * 13, 214 + Math.sin(n) * 8, 4 - n * 0.3, 4 - n * 0.3); fill(`rgba(255,220,150,${0.6 - n * 0.055})`); } woman(X, 176 - Math.abs(Math.sin(now * 2.6)) * 5, 0.5, now, {}); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 9], x = lerp(-90, 96, k) - 20 - n * 13, t = (now * 0.8 + u) % 1; ell(x, 268 - t * 16 + v * 12, 3 + t * 5, 2 + t * 4); fill(`rgba(200,172,150,${0.4 * (1 - t)})`); }
    },
    wings({ s, now }) {
      // 两只大鹰翅从天上下来，合到那团光两边，带着它离地
      const k = ramp(s, 0.4, 2.8), u = ramp(s, 3, 6); sky(1); g.save(); g.translate(0, 40 * u); desert(now, 224); dragon(20, 288, 0.62, now, { open: 0.9 }); g.restore(); const X = lerp(200, 232, u), Y = lerp(196, 116, u), f = Math.sin(now * 2.2) * 0.13 * u; for (const e of [-1, 1]) at(X + e * lerp(130, 20, k), Y + lerp(-150, 6, k), 0, () => { g.scale(e, 1); at(0, 0, 0.5 + f, () => B.wing(0, 0, 1.35, 0.75, now, 1)); }); woman(X, Y, 0.55, now, { moon: 1 - u * 0 });
    },
    fed({ s, now }) {
      // 一捆、两捆、半捆：三季半的收成；蛇给挡在山那边
      const k = ramp(s, 0.4, 6); sky(1); haze(40, 150, 120, 70, 0.8, '190,40,30'); fade(0.9, () => dragon(34, 168, 0.36, now, { open: 0.6 })); poly([[L, 214], [-120, 150], [-60, 176], [0, 138], [60, 172], [104, 150], [160, 206], [220, 214]], '#2c2c44', '236,204,160', 1, 1.5); desert(now, 210); G.plant('palm', 352, 250, 1.6, now, 1); woman(268, 172, 0.5, now, {}); jar(308, 252, 24, 1); const sheaf = (x, y, z, half, a) => fade(a, () => at(x, y, 0, () => { g.scale(z, z); haze(0, -26, 40, 34, 0.9, GOLD); if (half) { g.beginPath(); g.rect(-60, -90, 60, 120); g.clip(); } for (let n = 0; n < 13; n++) { const e = (n - 6) / 6; path([[e * 11, 0], [e * 5, -20], [e * 24, -48 + Math.abs(e) * 9]]); ink('214,166,84', 1, 2); for (let m = 0; m < 4; m++) { ell(e * (18 + m * 2.4), -40 - m * 5 + Math.abs(e) * 9, 1.9, 3.3, e * 0.4); fill('#ffd98a'); } } poly([[-8, -23], [8, -23], [8, -17], [-8, -17]], '#a8703a', '255,232,180', 1, 1); })); [[40, 0, 0], [112, 0, 1.6], [162, 0, 2.2], [232, 1, 4.2]].forEach(([x, h, t]) => sheaf(x, 276, 1.05, h, ramp(s, 0.4 + t, 1.4 + t))); void k;
    },
    river({ s, now, p }) {
      const f = p.flow, u = p.gulp; sky(0.7); desert(now, 206); haze(40, 180, 200, 140, 0.9, '190,40,30'); const F = lerp(196, lerp(330, 236, u), f), edge = (y) => F + Math.sin(y * 0.16 + now * 1.6) * 5 + (y - 260) * 0.12;
      const Y0 = (x) => 232 + Math.sin(x * 0.05 - now * 2.2) * 1.8 ; if (u > 0.01) { poly([[196, 700], [214, 284], [222, 268], [234, 256], [238, 240], [250, 230], [252, 216], [262, 224], [268, 238], [282, 246], [286, 262], [306, 276], [318, 700]].map(([x, y]) => [lerp(258, x, u), y]), '#0b0710', '236,204,160', 1, 2.2); path([[262, 224], [276, 218], [284, 210]]); ink('236,204,160', u, 1.8); path([[286, 262], [306, 256], [318, 244]]); ink('236,204,160', u, 1.8); for (const [a, b] of [[268, 238], [282, 246], [286, 262]]) seg(a, b, a - 8, b + 40, '236,204,160', 0.4 * u, 1.2); }
      if (f > 0.02) { g.save(); g.beginPath(); g.moveTo(120, 700); g.quadraticCurveTo(168, 250, 166, 190); g.lineTo(172, 184); g.quadraticCurveTo(196, 192, 204, Y0(204)); for (let x = 206; x <= F; x += 6) g.lineTo(x, Y0(x)); for (let y = 232; y <= 300; y += 6) g.lineTo(edge(y), y); g.lineTo(F, 700); g.closePath(); fill('#2f62a8'); ink('214,236,255', 1, 1.8); g.clip(); for (let q = 0; q < 6; q++) { const P = [[170 - q * 0.6, 188 + q], [186 - q * 7, 212 + q * 5]]; for (let x = 206 - q * 9; x <= F + 10; x += 8) P.push([x, Y0(x) + 9 + q * 11 + Math.sin(x * 0.06 - now * 2.6 + q * 2) * 2]); path(P); ink('178,212,250', 0.75, 1.3); } g.restore(); for (let n = 0; n < 20; n++) { const t = (now * 0.9 + n / 20) % 1, a = -0.3 - RND[n][0] * 2.4; ell(202 + Math.cos(a) * t * 26, 236 + Math.sin(a) * t * 20, 3 - t * 1.6, 3 - t * 1.6); fill(`rgba(240,248,255,${0.95 * (1 - t) * f})`); } if (u < 0.05) for (let n = 0; n < 26; n++) { const [a, b] = RND[n], y = 232 + a * 62; ell(edge(y) + b * 9 - 3, y, 2.8, 2.6); fill('rgba(240,248,255,0.95)'); } else for (let n = 0; n < 34; n++) { const t = (now * 0.7 + RND[n][0]) % 1, y = 234 + RND[n + 7][1] * 40 + t * 70, x = edge(y - t * 60) + t * 12 + RND[n + 3][0] * 12; seg(x, y, x + 3, y + 20, '196,224,255', u * (1 - t * 0.8), 2.6); } }
      dragon(6, 214, 0.94, now, { reach: 1, open: 1 }); woman(lerp(330, 344, u), 176, 0.5, now, {}); void s;
    },
    rest({ s, now }) {
      // 龙转过身，对着地上许多盏小灯
      const k = ramp(s, 0.4, 4.6); sky(0.7); hills(204, L, R, 0.7); G.ground(214, '#242638'); haze(80, 170, 240, 150, 1, '190,40,30'); fade(1 - 0.75 * k, () => woman(358, 60, 0.3, now, {})); dragon(lerp(130, 104, k), 224, 1.02, now, { dir: 1, open: lerp(0.3, 1, k), reach: k * 0.8 }); for (let n = 0; n < 11; n++) { const [u, v] = RND[n + 45], x = 250 + ((n * 0.618) % 1) * 190 + u * 8, y = 222 + n * 5.4; light(x, y, 6.6, LAMP, 1); shape([[x - 6 + 12, y + 3], [x + 7, y + 8, x + 13, y + 8], [x + 19, y + 7, x + 18, y + 3]]); g.closePath(); fill('#a86a42'); ink('255,226,170', 1, 0.9); flame(x + 17, y + 3, 4.4, 9, now, 1, n); void v; }
    },
    shore({ s, now }) {
      const k = ramp(s, 0.4, 4.6); sky(0.5); haze(110, 170, 260, 160, 1, '190,40,30'); water(0, 7, 0.25, 172); path([[L, 700], [L, 222], [40, 226], [150, 238], [236, 262], [290, 300], [320, 700]]); g.closePath(); fill('#5a4a40'); path([[L, 222], [40, 226], [150, 238], [236, 262], [290, 300]]); ink('255,232,190', 1, 2); for (let n = 0; n < 70; n++) { const [u, v] = RND[n + 100]; ell(-190 + u * 410, 246 + v * 50 + u * 10, 1.1, 0.8); fill('rgba(255,232,190,0.6)'); } for (let r = 0; r < 3; r++) { const o = Math.sin(now * 0.9 + r) * 5; path([[150 + o + r * 16, 234 - r * 3], [240 + o + r * 16, 258 - r * 3], [300 + o + r * 16, 300]]); ink('220,236,255', 0.7 - r * 0.18, 1.8); } dragon(lerp(-60, 116, k), 226, 1.08, now, { open: 0.3 });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
