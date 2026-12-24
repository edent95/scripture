// 《薄伽梵歌》第 12 章故事版的画面：拜看得见的，还是拜看不见的；做不到就退一步；他喜爱的是什么样的人。
// 没有情节的一章：每一刻演一件变化。阿周那与「这样的人」= 金光，黑天 = 青蓝光加细环，看不见的那一位 = 只有散开的微光，没有圈也没有边。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KING, KRISHNA, RED, RND, SELF, SILVER, gita } from './bhagavad-gita-kit.js';

export const BEATS = [
  { at: '这两种人里，谁更懂瑜伽', set: 'two', dur: 5.5, p: { on: 1 } },
  { at: '把心专注在我身上、始终与我相连', set: 'fix', dur: 5.5, p: { on: 1 } },
  { at: '他们也一样会达到我', set: 'ways', dur: 7, p: { on: 1 } },
  { at: '从死亡与生死轮回的大海中', set: 'ocean', dur: 6.5, p: { storm: 0.5 } },
  { at: '此后你就会住在我之中', set: 'dwell', dur: 5.5, p: { on: 1 } },
  { at: '那就通过反复练习的瑜伽', set: 'loops', dur: 7, p: { on: 1 } },
  { at: '那就专心做为我而做的事', set: 'field', dur: 6.5, p: { on: 1 } },
  { at: '舍弃一切行为的果报', set: 'fruit', dur: 6.5, p: { on: 1 } },
  { at: '平静随即到来', set: 'steps', dur: 7.5, p: { on: 1 } },
  { at: '不憎恨任何众生', set: 'round', dur: 6, p: { on: 1 } },
  { at: '世人不因他而不安', set: 'pond', dur: 6, p: { on: 1 } },
  { at: '对冷热苦乐都一样', set: 'same', dur: 6, p: { on: 1 } },
  { at: '把毁谤和赞美看得一样', set: 'road', dur: 6.5, p: { on: 1 } },
  { at: '甘露之教', set: 'nectar', dur: 6.5, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));
START.ocean = { storm: 0.9 };

const FIRE = '240,130,62', HOT = '255,214,140', LEAF = '142,200,170', PINK = '226,150,190', WHITE_HORSE = ['#aab8dc', SILVER, '240,190,96'];

const sets = (K) => {
  const { g, at, dawn, ell, fill, foam, horse, ink, jar, light, moon, palm, path, ring, sea, seg, sky, water } = K;
  const { cockpit, hills, ground, arjuna, krishna, dots, gandiva, arrow, flag } = gita(K);
  const glow = (x, y, r, c, a) => { if (a <= 0.01 || r <= 1) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${cl(a)})`); q.addColorStop(0.45, `rgba(${c},${cl(a) * 0.42})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** 远处的村子：几间斜顶的泥屋，亮着门窗（以前用共用的城，城垛和尖塔不是印度的） */
  const village = (x, y) => { for (const [u, w, h, q] of [[-66, 34, 20, 0], [58, 38, 22, 0], [-26, 40, 26, 1], [16, 36, 20, 0]]) { g.beginPath(); g.rect(x + u - w / 2, y - h, w, h); fill('#4a3444'); ink(GOLD, 0.9, 1.1); path([[x + u - w * 0.66, y - h], [x + u - w * 0.36, y - h - 15], [x + u + w * 0.36, y - h - 15], [x + u + w * 0.66, y - h]]); g.closePath(); fill('#6a5030'); ink(GOLD, 0.95, 1.1); for (let n = -3; n <= 3; n++) seg(x + u + n * w * 0.17, y - h, x + u + n * w * 0.1, y - h - 15, GOLD, 0.35, 0.7); g.beginPath(); g.rect(x + u - 4 + q * 6, y - 13, 8, 13); fill('rgba(255,214,130,0.85)'); } };
  const halo = (x, y, now, a = 1, n0 = 4, gap = 11) => { for (let n = 0; n < n0; n++) ring(x, y, 20 + n * gap + Math.sin(now * 1.2 + n) * 1.5, KRISHNA, a * (0.7 - (n * 0.55) / n0), 1.2); };
  /** 没有形相的那一位：一片散开的微光，没有圈、没有边 */
  const mist = (x, y, w, now, a) => { for (let n = 0; n < 9; n++) glow(x + Math.sin(n * 2.4 + now * 0.2) * w * 0.55, y + Math.cos(n * 1.7 + now * 0.16) * w * 0.3, w * (0.5 + RND[n] * 0.5), n % 2 ? PALE : SILVER, 0.15 * a); };
  const leaf = (x, y, a, len, al = 1) => { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a - 0.6) * len * 0.6, y + Math.sin(a - 0.6) * len * 0.6, x + Math.cos(a) * len, y + Math.sin(a) * len); g.quadraticCurveTo(x + Math.cos(a + 0.6) * len * 0.6, y + Math.sin(a + 0.6) * len * 0.6, x, y); fill(`rgba(60,120,96,${al})`); ink(LEAF, al, 0.9); };
  const lamp = (x, y, k, now, a = 1) => at(x, y, 0, () => { g.scale(k, k); glow(0, -9, 26, HOT, 0.6 * a); g.beginPath(); g.moveTo(-9, -5); g.quadraticCurveTo(0, 7, 9, -5); g.closePath(); fill('#8a5a2a'); ink(GOLD, a, 1.3); g.beginPath(); g.moveTo(-3, -5); g.quadraticCurveTo(-4, -11, Math.sin(now * 3 + x) * 0.8, -18); g.quadraticCurveTo(4, -11, 3, -5); fill(`rgba(${HOT},${a})`); });
  /** 战场、车板、放着的弓 */
  const onCar = () => { hills(120, L, R, 0.8); ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 24; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.75); cockpit(); gandiva(232, 246, 0.78, Math.PI / 2 + 0.08, 0, { arrow: 0 }); for (let n = 0; n < 3; n++) arrow(262 + n * 14, 220 + n * 7, 0.2 + n * 0.32, 0.9); };

  return {
    two({ s, now }) {
      sky(0.6); dawn(0.45); onCar();
      const t = ramp(s, 0.4, 2.2), u = ramp(s, 1.8, 3.8);
      for (const [e, k] of [[-1, t], [1, u]]) {
        const x = e < 0 ? 122 : 292, y = e < 0 ? 40 : 92, z = e < 0 ? 1.1 : 0.72; if (k < 0.02) continue; // 一大一小、一高一低
        glow(x, y, 84 * z * k, '12,20,46', 1); for (let n = 0; n < 4; n++) { const q = (n + 1) / 5.4; ell(lerp(152, x, q), lerp(198, y + 40 * z, q), 1.6 + n * 0.8, 1.6 + n * 0.8); ink(GOLD, 0.9 * k, 1); }
        g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y); g.globalAlpha = k; if (e < 0) { glow(x + 18, y - 4, 60, KRISHNA, 0.7); krishna(x + 18, y - 4, 1, 8.5); halo(x + 18, y - 4, now, 1, 3, 9); } else mist(x + 16, y - 4, 46, now, 1.9); for (let n = 0; n < 5; n++) light(x - 40 + (n % 2) * 9, y - 20 + n * 10, 2.7, HOT, 1); g.restore();
      }
      arjuna(150, 212, 1, 8.5); krishna(276, 178, 1, 9); halo(276, 178, now, 0.7, 3);
    },
    fix({ s, now }) {
      sky(0.9); hills(222, L, R, 0.5); ground(230); const t = ramp(s, 0.4, 2.6), ax = 104, ay = 176, bx = 272, by = 92; glow(bx, by, 170, KRISHNA, 0.65); halo(bx, by, now, 1, 5, 13); krishna(bx, by, 1, 13);
      // 别的都在飘来飘去，只有这一根线不动
      for (let n = 0; n < 48; n++) { const e = n % 2 ? 1 : -1, far = n < 26 ? 0 : (n % 11) * 58 - 260, a = now * (0.22 + RND[n] * 0.3) * e + RND[n + 40] * TAU, d = 34 + RND[n + 80] * 120, P = (b) => [ax + far + Math.cos(b) * d * 1.3, ay - 24 + Math.sin(b * 1.3) * d * 0.7], c = [LAMP, PINK, LEAF][n % 3]; g.beginPath(); for (let q = 0; q <= 12; q++) g.lineTo(...P(a - q * 0.035 * e)); ink(c, 0.45, 1); light(...P(a), 1.9, c, 0.75); }
      for (const o of [-2.6, 0, 2.6]) seg(ax + o * 0.45, ay + o * 0.85, lerp(ax, bx, t) + o * 0.45, lerp(ay, by, t) + o * 0.85, o ? HOT : GOLD, o ? 0.45 : 1, o ? 0.9 : 2.6); arjuna(ax, ay, 1, 10); ring(ax, ay, 17, GOLD, 0.6, 1.1);
    },
    ways({ s, now }) {
      sky(0.8); const T = [200, 62]; glow(...T, 150, KRISHNA, 0.7); // 同一个山顶，两条路
      const M = [[-420, 262], [-120, 236], [10, 214], [70, 172], [120, 136], [168, 84], [200, 66], [232, 88], [276, 140], [330, 168], [392, 218], [520, 238], [820, 262]]; path([...M, [820, 700], [-420, 700]]); g.closePath(); fill('#18233f'); path(M); ink(PALE, 0.9, 1.3); for (let n = 1; n < 9; n++) { path(M.map(([x, y]) => [x, y + n * (11 + (262 - y) * 0.026)])); ink(PALE, 0.16, 0.7); }
      const A = (u) => [lerp(64, 196, u) + Math.sin(u * 12.5) * 26 * (1 - u), lerp(250, 74, u)], C = (u) => [lerp(342, 205, u) + Math.sin(u * 17) * 21 * (1 - u * 0.8), lerp(250, 74, u)]; const line = (f, c, a, w) => { g.beginPath(); for (let q = 0; q <= 60; q++) g.lineTo(...f(q / 60)); ink(c, a, w); }; line(A, '110,84,60', 1, 9); line(A, GOLD, 0.9, 1.2); for (let n = 0; n < 9; n++) { const [x, y] = A(n / 9 + 0.03); lamp(x + (n % 2 ? 12 : -12), y, 0.72 - n * 0.035, now); }
      g.setLineDash?.([2, 9]); line(C, PALE, 0.55, 1.4); g.setLineDash?.([]); // 右边没有灯，也没有路标，山腰全是雾
      const t = ramp(s, 0.4, 3.6), v = ramp(s, 1, 6.6); for (let n = 2; n >= 0; n--) { const [x, y] = A(cl(t * 1.05 - n * 0.1)); light(x, y - 4, 4.4, HOT, 1); } for (let n = 2; n >= 0; n--) { const [x, y] = C(cl(v * 0.98 - n * 0.24)); light(x, y - 4, 4, SILVER, 1); if (v * 0.98 - n * 0.24 < 0.9) { ell(x, y - 5, 8, 10); ink(PALE, 0.95, 1.3); } }
      for (let n = 0; n < 15; n++) { const x = 292 + Math.sin(now * 0.13 + n * 1.7) * 26 + ((n % 5) - 2) * 34, y = 116 + (n % 6) * 23; at(x, y, 0, () => { g.scale(1, 0.3); glow(0, 0, 74, PALE, 0.42); }); g.beginPath(); for (let q = 0; q <= 16; q++) g.lineTo(x - 38 + q * 4.8, y + Math.sin(q * 0.5 + n + now * 0.4) * 3); ink(SILVER, 0.2, 0.8); } krishna(...T, 1, 11); halo(...T, now, 1, 4, 11);
    },
    ocean({ s, now, p, half }) {
      sky(0.5); const X = 200, Y = 34, t = ramp(s, 1, 5.4); glow(X, Y, 190, KRISHNA, 0.75); water(0, 2, p.storm); foam(1, p.storm);
      glow(X, 214, 170, KRISHNA, 0.4 * ramp(s, 0.2, 1.6)); // 海面一片柔光；光只伸下细线，不打光柱
      for (let n = 0; n < 15; n++) { const u = cl(t * 1.7 - (n / 15) * 0.8) * (0.42 + RND[n + 8] * 0.5), x0 = 200 + (n - 7) * 15 + RND[n] * 8, y0 = sea(x0, 2, p.storm) + 8, x = lerp(x0, X + (n - 7) * 5, u), y = lerp(y0, Y + 34, u); if (u > 0.03) { seg(X + (n - 7) * 1.2, Y + 12, x, y - 6, KRISHNA, 0.55, 0.9); ring(x, y, 8, KRISHNA, 0.8, 1); for (let m = 0; m < 3; m++) { ell(x + (m - 1) * 3, y + 9 + ((now * 26 + m * 7 + n * 5) % 18), 0.9, 1.6); fill(`rgba(${LAMP},0.75)`); } } light(x, y, 3.7, GOLD, 1); }
      water(3, 7, p.storm); foam(4, p.storm); for (let n = 0; n < 26; n++) { const x = L + n * 48 + RND[n] * 30; if (Math.abs(x - 200) < 110 || Math.abs(x - 200) > half + 10) continue; light(x, sea(x, 3, p.storm) + 5, 3, PALE, 0.45 + 0.4 * Math.max(0, Math.sin(now * 0.8 + n))); } krishna(X, Y, 1, 13); halo(X, Y, now, 1, 4, 11);
    },
    dwell({ s, now }) {
      sky(0.7); const X = 200, Y = 132, t = ramp(s, 0.4, 3.8); glow(X, Y, 230, KRISHNA, 0.7); // 外面的风从旁边绕过去，进不来
      for (let n = 0; n < 23; n++) { const y0 = -30 + n * 14, d = y0 - Y, a = Math.abs(d); g.beginPath(); for (let x = L; x <= R; x += 8) { const u = (x - X) / 100, push = a < 112 ? Math.sign(d || 1) * (112 - a * 0.86) * Math.exp(-u * u * 1.1) : 0; g.lineTo(x, y0 + push + Math.sin(x * 0.03 + now * 2.4 + n) * 2.5); } ink(PALE, 0.34, 0.9); }
      ell(X, Y, 88, 88); fill('#173a70'); glow(X, Y, 88, SILVER, 0.45); for (let n = 0; n < 6; n++) ring(X, Y, 88 - n * 11 + Math.sin(now + n) * 0.8, n % 2 ? SILVER : KRISHNA, 0.95 - n * 0.13, n ? 1 : 2.4); const x = lerp(34, X, t), y = lerp(222, Y, t); g.beginPath(); g.moveTo(34, 222); g.quadraticCurveTo(lerp(34, 80, t), lerp(222, 196, t), x, y); ink(GOLD, 0.75, 1.3); glow(X, Y, 60, HOT, 0.6 * t); arjuna(x, y, 1, 10); ring(x, y, 17, SILVER, t, 1.3);
    },
    loops({ s, now }) {
      sky(0.8); hills(150, L, R, 0.7); ground(160, '#141b34'); const X = 304, Y = 146, t = ramp(s, 0.2, 6.6); glow(X, Y, 170, KRISHNA, 0.6); halo(X, Y, now, 0.9, 3, 9);
      // 同一条路：心跑开，带回来；又跑开，又带回来，一次比一次近，脚印越踩越深
      const D = [1, 0.84, 0.68, 0.53, 0.39, 0.27, 0.16], N = D.length, Q = (w) => [lerp(290, 18, w) + Math.sin(w * 5.4) * 16, 168 + 92 * w ** 1.25 + Math.sin(w * 9) * 7 * w], W = (u) => Math.sin((u * N - Math.floor(u * N)) * Math.PI) * D[Math.min(N - 1, Math.floor(u * N))];
      for (const e of [-1, 1]) { path(Array.from({ length: 34 }, (_, q) => { const w = (q / 33) * 1.5, [x, y] = Q(w); return [x, y + e * (5 + w * 9)]; })); ink(PALE, 0.5, 1.1); }
      for (let m = 0; m < 40; m++) { const w = 0.03 + m * 0.025, [x, y] = Q(w); let c = 0; for (let k = 0; k < N; k++) if (w < D[k]) c += t * N > k + Math.asin(w / D[k]) / Math.PI ? (t * N > k + 1 - Math.asin(w / D[k]) / Math.PI ? 2 : 1) : 0; if (c) { ell(x, y + (m % 2 ? 3.4 : -3.4) * (0.7 + w * 0.6), 2.4 + c * 0.14 + w * 1.4, 1.3 + c * 0.06 + w * 0.7); fill(`rgba(${HOT},${0.2 + 0.055 * c})`); } }
      for (let k = 0; k < N; k++) if (t * N > k + 0.5) { const [x, y] = Q(D[k]); light(x, y - 5, 3.2, HOT, 0.5 + k * 0.06); } // 每次跑到哪里又回头
      krishna(X, Y, 1, 12); const [x, y] = Q(W(Math.min(t, 0.9999))), e = ramp(t, 0.96, 1); arjuna(lerp(x, X - 24, e), lerp(y - 5, Y + 14, e), 1, 7.5);
    },
    field({ s, now, half }) {
      sky(0.5); dawn(0.75); const V = [200, 128], t = ramp(s, 0.4, 6); hills(V[1], L, R, 0.9); g.fillStyle = '#33272e'; g.fillRect(L - 300, V[1], R - L + 600, 500); glow(200, 62, 190, KRISHNA, 0.65); krishna(200, 62, 1, 11); halo(200, 62, now, 1, 4, 11);
      // 一行行的地，都朝着他；每走过一处就长出一棵
      for (let r = -13; r <= 13; r++) for (const o of [-7, 7]) seg(200 + r * 9 + o * 0.12, V[1], 200 + r * 58 + o, 300, '150,110,86', 0.75, 1.2);
      const spot = (r, k) => { const u = (k / 9) ** 1.7; return [lerp(200 + r * 9, 200 + r * 58, u * 0.92 + 0.03), lerp(V[1], 300, u * 0.92 + 0.03), 0.22 + u]; };
      for (let k = 0; k < 9; k++) for (let r = -13; r <= 13; r++) { const [x, y, z] = spot(r, k); if (Math.abs(x - 200) > half + 20) continue; const done = cl((t * 10 - k - Math.abs(r) * 0.05) * 1.4); if (done <= 0) { ell(x, y, 1.6 * z, z); fill(`rgba(${GOLD},0.5)`); continue; } const h = 20 * z * done, w = Math.sin(now * 1.3 + r + k) * 0.08; seg(x, y, x + w * h, y - h, LEAF, 1, 1 + z); for (const e of [-1, 1]) leaf(x + w * h * 0.6, y - h * 0.55, -Math.PI / 2 + e * 0.85, h * 0.62); leaf(x + w * h, y - h * 0.9, -Math.PI / 2 + w, h * 0.5); }
      const [, y, z] = spot(0, Math.min(6.2, t * 10)), x = 200 + 27 * z; arjuna(x, y - 6, 1, 4 + 4.4 * z); jar(x + 17 * z, y + 4, 24 * z, 1);
    },
    fruit({ s, now }) {
      sky(0.8); hills(214, L, R, 0.7); ground(222); const t = ramp(s, 1.2, 5.6), X = 224, ends = []; const limb = (x, y, a, len, d) => { const w = a + Math.sin(now * 0.7 + d + x * 0.05) * 0.014, x1 = x + Math.cos(w) * len, y1 = y + Math.sin(w) * len; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x1) / 2 + Math.sin(d * 2) * 4, (y + y1) / 2, x1, y1); ink(d < 3 ? '176,130,88' : GOLD, 1, Math.max(1, 10 - d * 2.1)); if (d < 4) { limb(x1, y1, a - 0.5 + d * 0.03, len * 0.78, d + 1); limb(x1, y1, a + 0.46 - d * 0.02, len * 0.75, d + 1); } else ends.push([x1, y1]); }; limb(X, 222, -Math.PI / 2 - 0.03, 56, 0);
      ends.forEach(([x, y], n) => { for (let m = 0; m < 4; m++) leaf(x, y, -Math.PI / 2 + (m - 1.5) * 0.95 + Math.sin(now + n) * 0.06, 17, 0.95); });
      ends.forEach(([x, y], n) => { if (n % 2) return; const q = cl(t * 1.9 - RND[n + 11] * 0.9), gy = 230 + RND[n + 40] * 16, yy = lerp(y + 9, gy, q * q), xx = x + (x - X) * 0.35 * ramp(q, 0.7, 1); if (q < 0.05) seg(x, y, x, y + 5, GOLD, 1, 1); ell(xx, yy, 6.2, 6.6); fill('#c8643e'); ink(HOT, 1, 1.3); g.beginPath(); g.arc(xx - 1.4, yy - 1, 3, 2.6, 4.6); ink('255,240,206', 0.9, 1); if (q > 0.08 && q < 0.9) seg(xx, yy - 10, xx, yy - 22, HOT, 0.5, 1); }); // 果子一个个落下，他坐着，不去捡
      krishna(62, 62, 1, 10); halo(62, 62, now, 0.9, 4, 10); glow(62, 62, 110, KRISHNA, 0.45); arjuna(104, 212, 1, 8.5); ring(104, 212, 15, GOLD, 0.6, 1.1); dots(101, 202, 66, 78, ramp(s, 0.3, 2), GOLD, 0);
    },
    steps({ s, now }) {
      sky(0.9); const t = ramp(s, 0.3, 5.2), calm = ramp(s, 5, 7.2), W = 62, top = (n) => 182 - n * 27, x0 = 62; hills(196, L, R, 0.6);
      for (let n = 0; n < 4; n++) { const x = x0 + n * W; g.beginPath(); g.rect(x, top(n), W, 214 - top(n)); fill(['#222d4a', '#26355a', '#2b3e6a', '#31487c'][n]); ink(GOLD, 0.95, 1.4); for (let y = top(n) + 9, m = 0; y < 212; y += 9, m++) { seg(x, y, x + W, y, PALE, 0.22, 0.6); for (let q = 6 + (m % 2) * 10; q < W; q += 20) seg(x + q, y, x + q, Math.min(214, y + 9), PALE, 0.18, 0.6); } }
      // 练习（来回的圈）、认识（贝叶经）、冥想（不摇的灯）、放下果报（空碗）
      const cx = (n) => x0 + W * (n + 0.5), lit = (n) => 0.45 + 0.55 * cl(t * 4 - n + 0.35);
      at(cx(0), top(0) - 14, 0, () => { g.beginPath(); for (let q = 0; q <= 60; q++) { const a = (q / 60) * TAU * 3; g.lineTo(Math.cos(a) * (3 + q * 0.15), Math.sin(a) * (3 + q * 0.15)); } ink(HOT, lit(0), 1.4); });
      at(cx(1), top(1), 0, () => { for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(-19 + n, -5 - n * 5, 38, 4.2); fill('#8a6a3a'); ink(GOLD, lit(1), 1); for (let q = 0; q < 7; q++) seg(-15 + n + q * 4.6, -3 - n * 5, -13 + n + q * 4.6, -3 - n * 5, '60,40,30', 1, 0.9); } });
      lamp(cx(2), top(2) - 4, 1.05, 0, lit(2)); at(cx(3), top(3), 0, () => { g.beginPath(); g.moveTo(-17, -15); g.quadraticCurveTo(-11, 0, 0, 0); g.quadraticCurveTo(11, 0, 17, -15); g.closePath(); fill('#7a4a2c'); ink(GOLD, lit(3), 1.5); ell(0, -15, 17, 4); fill('#1a1424'); ink(GOLD, lit(3), 1.2); });
      const k = Math.min(3, t * 3.3), n = Math.min(2, Math.floor(k)), f = k - n, x = lerp(cx(n), cx(n + 1), f), y = lerp(top(n), top(n + 1), f) - 44 - Math.sin(f * Math.PI) * 14; glow(x, y, 80 + 60 * calm, HOT, 0.35 + 0.3 * calm); arjuna(x, y, 1, 7.5); for (let m = 0; m < 4; m++) ring(x, y, 14 + m * 12, SELF, calm * (0.75 - m * 0.17), 1.1);
      g.fillStyle = '#12244a'; g.fillRect(L - 300, 214, R - L + 600, 400); for (let m = 0; m < 9; m++) { g.beginPath(); for (let q = L; q <= R; q += 7) g.lineTo(q, 216 + m * 7 + Math.sin(q * 0.07 + now * 3 + m * 1.7) * 4.4 * (1 - calm * 0.97)); ink(LAMP, 0.6 - m * 0.05, 0.9); } glow(x, 236, 46, HOT, 0.75 * calm); ell(x, 234, 7, 5); fill(`rgba(255,226,158,${0.8 * calm})`); // 水面静下来，照得见他
    },
    round({ s, now, half }) {
      sky(0.85); hills(150, L, R, 0.9); ground(160); const X = 200, Y = 186, t = ramp(s, 0.2, 4.2); glow(X, Y, 210, HOT, 0.42); for (let n = 0; n < 6; n++) { ell(X, Y + 6, 30 + n * 26 + Math.sin(now + n) * 1.5, 10 + n * 9); ink(GOLD, 0.65 - n * 0.09, 1.1); }
      moon(330, 34, 1); for (const x of [-90, 520]) village(x, 162); palm(44, 172, 66, 0.95); palm(66, 176, 46, 0.8);
      const c = [LAMP, RED, LEAF, KING, SILVER, PINK]; for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU + RND[n] * 0.12, d = lerp(330 + RND[n + 50] * 200, 78 + (n % 3) * 27 + RND[n + 90] * 10, cl(t * 1.3 - RND[n + 120] * 0.3)), x = X + Math.cos(a) * d * 1.16, y = Y + 5 + Math.sin(a) * d * 0.36; if (Math.abs(x - X) > half + 9 || y > 262 || y < 158 || (y < 208 && (Math.abs(x - 312) < 44 || Math.abs(x - 86) < 34))) continue; // 给两匹马让出地方
        light(x, y, 3 + (y - 150) * 0.016, c[n % 6], 1); ring(x, y, 7.5, GOLD, ramp(s, 3 + RND[n], 4.6 + RND[n]) * 0.85, 1); }
      at(lerp(560, 312, t), 200, 0, () => { g.scale(-1, 1); horse(0, 0, 0.82, (1 - t) * 16 + 0.9, 1, WHITE_HORSE); }); horse(lerp(-60, 86, t), 206, 0.72, (1 - t) * 18 + 0.9, 1, ['#7a5a4a', HOT, '122,90,74']); arjuna(X, Y, 1, 11); ring(X, Y, 18, SELF, 0.8, 1.2); // 红的、白的、人和马，他一样看待
    },
    pond({ s, now }) {
      const q0 = g.createLinearGradient(0, -80, 0, 290); q0.addColorStop(0, '#0d1c3c'); q0.addColorStop(1, '#17376a'); g.fillStyle = q0; g.fillRect(L - 300, -400, R - L + 600, 1100); const X = 200, Y = 128, r0 = lerp(24, 84, ramp(s, 0.4, 4.4)), C = [RED, LAMP, PINK, LEAF]; // 一池水，别人都在搅，他那里是平的
      const P = [[40, 40], [118, 226], [316, 214], [356, 74], [214, 4], [-70, 150], [-190, 50], [-280, 200], [470, 160], [590, 60], [700, 210], [48, 150], [300, 24]];
      P.forEach(([x, y], n) => { for (let m = 0; m < 6; m++) { const q = (now * 0.2 + m / 6 + RND[n]) % 1; ell(x, y, 8 + q * 122, (8 + q * 122) * 0.66); ink(m % 2 ? C[n % 4] : LAMP, 0.75 * (1 - q), 1.3); } }); ell(X, Y, r0 * 1.2, r0 * 0.8); fill('#13295a');
      P.forEach(([x, y], n) => light(x + Math.sin(now * 7 + n * 2) * 2.6, y + Math.cos(now * 6 + n) * 2, 4.2, C[n % 4], 1)); for (let n = 0; n < 4; n++) { ell(X, Y, r0 * 1.2 * (1 - n * 0.04), r0 * 0.8 * (1 - n * 0.04)); ink(n ? SELF : GOLD, 0.75 - n * 0.18, n ? 0.8 : 1.5); } glow(X, Y, 110, HOT, 0.5); for (let n = 0; n < 22; n++) { const a = n * 2.4, d = (0.3 + RND[n] * 0.55) * r0; ell(X + Math.cos(a) * d, Y + Math.sin(a) * d * 0.62, 0.9, 0.9); fill(`rgba(${SILVER},0.85)`); } arjuna(X, Y, 1, 10.5); // 水平得照出星星
    },
    same({ s, now }) {
      sky(0.6); const X = 200, t = ramp(s, 0.2, 2.6); { const q = g.createLinearGradient(60, 0, 340, 0); q.addColorStop(0, `rgba(96,140,206,${0.5 * t})`); q.addColorStop(0.45, 'rgba(96,140,206,0)'); q.addColorStop(0.55, 'rgba(226,130,60,0)'); q.addColorStop(1, `rgba(226,130,60,${0.62 * t})`); g.fillStyle = q; g.fillRect(L - 300, -400, R - L + 600, 1100); } hills(206, L, R, 0.8); ground(214, '#231f2e');
      // 左边是寒冬，右边是烈日
      for (let n = 0; n < 90; n++) { const x = L + ((RND[n] * 620 + now * 22) % 604), y = -90 + ((RND[n + 90] * 310 + now * (26 + RND[n] * 20)) % 306), k = 1.8 + RND[n + 200] * 2.8, a = t * cl((186 - x) / 60); if (a > 0.02) for (let m = 0; m < 3; m++) seg(x - Math.cos(m * 1.05) * k, y - Math.sin(m * 1.05) * k, x + Math.cos(m * 1.05) * k, y + Math.sin(m * 1.05) * k, SILVER, 0.95 * a, 0.9); }
      const sx = 326, sy = 46; glow(sx, sy, 170, HOT, 0.75 * t); ell(sx, sy, 21, 21); fill(`rgba(255,226,158,${t})`); for (let n = 0; n < 20; n++) { const a = (n / 20) * TAU + now * 0.08; seg(sx + Math.cos(a) * 27, sy + Math.sin(a) * 27, sx + Math.cos(a) * (n % 2 ? 36 : 45), sy + Math.sin(a) * (n % 2 ? 36 : 45), GOLD, t, 1.5); } for (let n = 0; n < 10; n++) { g.beginPath(); for (let q = 0; q <= 14; q++) g.lineTo(244 + n * 62 + Math.sin(q * 0.8 + now * 3 + n) * 3.5, 206 - q * 5); ink(FIRE, 0.6 * t, 1.1); }
      // 敌人和朋友，圈一样大
      const u = ramp(s, 1.8, 4); for (const [x, c] of [[92, RED], [308, LAMP]]) { const e = x < 200 ? 1 : -1; flag(x - e * 24, 208, 50, c, now, 0, 1.2); light(x, 192, 7, c, 1); ring(x, 192, 17, GOLD, u, 1.5); dots(X - e * 20, 158, x + e * 17, 184, u * 0.98, GOLD, 6); }
      glow(X, 150, 110, SELF, 0.5); arjuna(X, 150, 1, 12); for (let n = 0; n < 4; n++) ring(X, 150, 21 + n * 9, SELF, 0.85 - n * 0.2, 1.2); // 中间的光不摇
    },
    road({ s, now, half }) {
      sky(0.8); const t = ramp(s, 0, 2), v = now * 16; hills(170, L, R, 0.9); ground(180); // 走在路上，经过一家又一家，不停下来
      g.beginPath(); g.rect(L, 212, R - L, 28); fill('#4a3a3c'); ink(GOLD, 0.8, 1.2); for (let n = 0; n < 40; n++) { const x = L + ((n * 31 - v + 124000) % 1240); if (Math.abs(x - 200) < half + 12) seg(x, 219 + (n % 3) * 6, x + 12, 219 + (n % 3) * 6, '196,150,130', 0.6, 1.2); }
      for (let n = 0; n < 6; n++) { const x = L + ((n * 210 + 130 - v * 0.8 + 126000) % 1260); if (Math.abs(x - 200) > half + 90) continue; if (n % 2) { palm(x, 208, 74, 1); palm(x + 24, 210, 52, 0.85); } else at(x, 210, 0, () => { g.beginPath(); g.rect(-34, -40, 68, 40); fill('#3a2c3c'); ink(GOLD, 1, 1.4); path([[-46, -38], [-24, -68], [24, -68], [46, -38]]); g.closePath(); fill('#5a4030'); ink(GOLD, 1, 1.4); for (let q = -5; q <= 5; q++) seg(q * 4.6, -67, q * 8.6, -39, GOLD, 0.4, 0.8); g.beginPath(); g.rect(-8, -26, 16, 26); fill('#1a1424'); ink(GOLD, 0.9, 1); for (const e of [-1, 1]) { glow(e * 21, -22, 20, HOT, 0.6); g.beginPath(); g.rect(e * 21 - 5, -27, 10, 10); fill(`rgba(${HOT},1)`); ink(GOLD, 1, 1); } }); }
      // 左边是赞美，右边是毁谤，都从他身边过去
      const X = 200, Y = 206 - Math.abs(Math.sin(now * 2)) * 2; for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1, a = t * Math.sin(Math.PI * q); g.beginPath(); g.arc(52, 70, 20 + q * 150, 0.1, 1.05); ink(GOLD, 0.95 * a, 1.7); g.beginPath(); for (let k = 0; k <= 16; k++) { const w = Math.PI - 0.1 - (k / 16) * 0.95, d = 20 + q * 150 + (k % 2 ? 5 : -5); g.lineTo(348 + Math.cos(w) * d, 70 + Math.sin(w) * d); } ink(RED, 0.95 * a, 1.7); } for (let n = 0; n < 9; n++) { light(28 + (n % 3) * 13 + RND[n] * 6, 50 + Math.floor(n / 3) * 13 + RND[n + 9] * 6, 3, HOT, 1); light(340 + (n % 3) * 13 + RND[n + 20] * 6, 50 + Math.floor(n / 3) * 13 + RND[n + 30] * 6, 3, RED, 1); }
      for (let n = 1; n < 12; n++) { ell(X - n * 17, 226 + (n % 2) * 5, 3.4, 1.7); fill(`rgba(${HOT},${0.75 - n * 0.055})`); } glow(X, Y, 80, HOT, 0.5); arjuna(X, Y, 1, 9.5); ring(X, Y, 17, SELF, 0.9, 1.3); ring(X, Y, 24, SELF, 0.5, 1);
    },
    nectar({ s, now }) {
      sky(0.5); dawn(0.6); onCar();
      const t = ramp(s, 0.6, 5), bx = 252, by = 88, ax = 150, ay = 206; glow(bx, by, 150, KRISHNA, 0.65); halo(bx, by, now, 1, 5, 11); krishna(bx, by, 1, 12); // 甘露一滴一滴，从他那里落到阿周那这里
      const P = (u) => [lerp(bx - 10, ax, u ** 0.8), lerp(by + 10, ay - 14, u ** 1.5)]; g.beginPath(); for (let q = 0; q <= 30 * Math.min(1, t * 1.6); q++) g.lineTo(...P(q / 30)); ink(SELF, 0.5, 1.1);
      for (let n = 0; n < 9; n++) { const u = (n / 9 + now * 0.11) % 1; if (u > t * 1.7) continue; const [x, y] = P(u), k = 3.4 + (n % 3) * 0.6; glow(x, y, 15, HOT, 0.8); g.beginPath(); g.moveTo(x, y - k * 2.1); g.quadraticCurveTo(x + k * 1.25, y - k * 0.1, x + k * 0.9, y + k * 0.5); g.arc(x, y + k * 0.35, k * 0.92, 0.15, Math.PI - 0.15); g.quadraticCurveTo(x - k * 1.25, y - k * 0.1, x, y - k * 2.1); fill('rgba(255,244,214,0.97)'); ink(GOLD, 1, 0.9); }
      glow(ax, ay, 50 + 50 * t, HOT, 0.3 + 0.45 * t); arjuna(ax, ay, 1, lerp(7.5, 11, t)); for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; ell(ax, ay + 2, 14 + q * 44, 7 + q * 20); ink(SELF, 0.9 * (1 - q) * t, 1.2); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
