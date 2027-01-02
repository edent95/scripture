// 《中庸》第 27 章的画面：圣人的道大到生养万物、高到天上；礼仪几千条，要等那合适的人；君子两头都不放下；在上不骄，在下不叛；清明时说话，黑暗时沉默。
// 道 = 金色的水、金色的雾；君子、圣人 = 金光；王 = 紫光加小冠；作乱的 = 红光；别人 = 蓝白光。
// rite 是第 27 到 31 章共用的布景：夯土台、编钟、火把。器物只用先秦有的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RED, RIPE, RND, THATCH, mod } from './doctrine-of-the-mean-2.js';
import { WOOD, broad } from './doctrine-of-the-mean-26.js';

export function rite(K) {
  const { at, ell, fill, g, ink, light, path, seg } = K, B = broad(K), { dim, glow } = B;
  /** 夯土台：几层，正面有台阶。底边中点 (x, F)，每层高 h。返回台面的 y */
  const terrace = (x, F, w, h = 14, n = 3, a = 1, roof = 0) => { dim(a, () => { if (roof) { const T = F - n * h, q = w * (1 - (n - 1) * 0.2) - 8, H = roof; g.beginPath(); g.rect(x - q, T - H, q * 2, H); fill('#10172c'); for (const e of [-1, -0.36, 0.36, 1]) { g.beginPath(); g.rect(x + e * q - 2.6, T - H, 5.2, H); fill('#4a4330'); ink(THATCH, 0.85, 0.9); } path([[x - q - 15, T - H + 5], [x - q * 0.62, T - H - 25], [x + q * 0.62, T - H - 25], [x + q + 15, T - H + 5]]); g.closePath(); fill('#3d3629'); ink(THATCH, 0.95, 1.3); for (let m = 0; m <= 26; m++) seg(lerp(x - q * 0.6, x + q * 0.6, m / 26), T - H - 24, lerp(x - q - 13, x + q + 13, m / 26), T - H + 6 - (m % 3), THATCH, 0.34, 0.6); seg(x - q * 0.64, T - H - 26, x + q * 0.64, T - H - 26, THATCH, 1, 2.6); } for (let m = 0; m < n; m++) { const q = w * (1 - m * 0.2), y = F - m * h; path([[x - q, y], [x - q + 4, y - h], [x + q - 4, y - h], [x + q, y]]); g.closePath(); fill('#3a3234'); ink(THATCH, 0.9, 1.2); for (let d = 1; d < 4; d++) seg(x - q + d, y - (d * h) / 4, x + q - d, y - (d * h) / 4 + 0.6, THATCH, 0.16, 0.7); } for (let m = 0; m < n * 3; m++) { const y = F - (m * h) / 3; g.beginPath(); g.rect(x - 15 + m * 0.5, y - h / 3, 30 - m, h / 3); fill('#4a4038'); ink(THATCH, 0.7, 0.8); } }); return F - n * h; };
  /** 一架编钟：两根木柱、一根横梁，挂着合瓦形的钟。底边中点 (x, F)；swing(n) 是第 n 个钟摆多少 */
  const bells = (x, F, w, h, n, swing = () => 0, a = 1) => dim(a, () => { for (const e of [-1, 1]) { seg(x + e * w, F, x + e * w, F - h, '150,104,74', 1, 4.4); seg(x + e * w - 9, F, x + e * w + 9, F, '150,104,74', 1, 4); } seg(x - w - 8, F - h, x + w + 8, F - h, '150,104,74', 1, 5.4); for (let m = -5; m <= 5; m++) seg(x + (m * w) / 5.4, F - h - 1, x + (m * w) / 5.4 + 5, F - h + 1, RIPE, 0.8, 1); for (let m = 0; m < n; m++) { const q = lerp(1.18, 0.7, m / Math.max(1, n - 1)), X = x - w + 15 + (m * (w * 2 - 28)) / Math.max(1, n - 1); at(X, F - h + 2, swing(m), () => { g.scale(q, q); seg(0, 0, 0, 9, GOLD, 1, 2.4); g.beginPath(); g.moveTo(-6.5, 9); g.lineTo(6.5, 9); g.lineTo(10, 32); g.quadraticCurveTo(0, 25, -10, 32); g.closePath(); fill('#2d4a4a'); ink(GOLD, 1, 1.2); seg(-7.4, 15, 7.4, 15, GOLD, 0.7, 0.8); seg(-8, 20, 8, 20, GOLD, 0.7, 0.8); for (const e of [-4, 0, 4]) for (const y of [12, 17.6]) { ell(e, y, 1, 1); fill(`rgb(${GOLD})`); } }); } });
  /** 火把，手握的地方在 (x, y) */
  const torch = (x, y, now, k = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { glow(3, -24, 46, 46, ORA, 0.55); seg(-2, 8, 3, -16, WOOD, 1, 2.8); for (let n = 0; n < 3; n++) { const h = [17, 12, 7][n]; g.beginPath(); g.moveTo(n * 1.4 - 2, -15); g.quadraticCurveTo(-3 + n, -15 - h * 0.6, 4 + Math.sin(now * 8 + x + n) * 2.6, -15 - h); g.quadraticCurveTo(9 - n, -15 - h * 0.5, 8 - n * 1.4, -15); g.closePath(); fill(['rgba(226,104,80,0.95)', 'rgba(244,164,96,0.95)', '#ffe2a0'][n]); } }); });
  /** 老人、老师：橙光 */
  const elder = (x, y, r, a = 1) => { glow(x, y, r * 6, r * 6, ORA, 0.35 * a); light(x, y, r, ORA, a); };
  /** 作乱的：红光，手里举着木棍 */
  const rebel = (x, y, now, n = 0, a = 1) => dim(a, () => { light(x, y, 6.4, RED, 1); at(x + 8, y, 0.45 + 0.28 * Math.sin(now * 5 + n), () => seg(0, 7, 0, -20, WOOD, 1, 3)); });
  return { ...B, terrace, bells, torch, elder, rebel };
}

export const BEATS = [
  { at: '浩浩荡荡，生养万物', set: 'flood', dur: 8, p: {} },
  { at: '高得直达天上', set: 'high', dur: 8, p: {} },
  { at: '大的礼节有三百条', set: 'rules', dur: 7.5, p: {} },
  { at: '都要等那合适的人出来', set: 'await', dur: 8.5, p: {} },
  { at: '聚合成形', set: 'gather', dur: 8, p: {} },
  { at: '又走勤学好问的路', set: 'study', dur: 8, p: {} },
  { at: '又不放过精细微妙的地方', set: 'fine', dur: 8, p: {} },
  { at: '又照着中庸去做', set: 'down', dur: 8, p: {} },
  { at: '温习学过的东西', set: 'again', dur: 8, p: {} },
  { at: '又崇尚礼', set: 'greet', dur: 8, p: {} },
  { at: '在上位不骄傲', set: 'above', dur: 8, p: {} },
  { at: '在下位不背叛', set: 'below', dur: 8, p: {} },
  { at: '他说的话足以让国家兴盛', set: 'speak', dur: 7.5, p: {} },
  { at: '他保持沉默', set: 'hush', dur: 8.5, p: {} },
  { at: '以此保全自身', set: 'safe', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, hills, ink, light, path, ring, seg, sky } = K;
  const { along, basket, bells, bez, bird, crag, deer, dim, ding, dou, elder, glow, ground, home, hut, king, lamp, land, line, mat, millet, one, pot, rebel, sage, say, slip, steps, terrace, torch, tree, tuft, village } = rite(K);
  return {
    /** 金色的水浩浩荡荡流过来，流到哪里，哪里就长出草木，鹿和鸟也来了 */
    flood({ s, now }) {
      const F = 158, X = lerp(-40, 900, ramp(s, -1.6, 7.6)), on = (x) => ramp(X, x, x + 90); sky(1); hills(F, L, R, 1); ground(F);
      const f = (x) => 214 + Math.sin(x * 0.016 + 0.5) * 15, w = (x) => 20 + 5 * Math.sin(x * 0.02); for (const [x, y, z] of [[36, 8, 1.1], [92, 16, 1.3], [156, 6, 1], [222, 14, 1.25], [282, 6, 1.05], [340, 16, 1.35], [384, 8, 1], [-60, 10, 1.2], [-150, 16, 1.3], [-260, 8, 1.1], [-360, 14, 1.3], [450, 10, 1.2], [540, 16, 1.3], [640, 8, 1.1], [750, 14, 1.3]]) tree(x, F + y, z * on(x), now); for (let n = 0; n < 60; n++) { const [a, b] = RND[n + 9], x = L + n * 20.6 + a * 10; tuft(x, F + 14 + b * 12, on(x) * 1.1, now, 0.9); }
      const T = [], B = []; for (let x = L; x <= Math.min(X, R); x += 8) { const q = Math.min(1, (X - x) / 46) ** 0.5; T.push([x, f(x) - w(x) * q + Math.sin(x * 0.06 - now * 3) * 2]); B.push([x, f(x) + w(x) * q + Math.sin(x * 0.05 - now * 2.4) * 2]); } glow(Math.min(X, 420), 214, 160, 60, GOLD, 0.35); path([...T, ...B.reverse()]); g.closePath(); fill('#2f6aa8'); fill('rgba(214,170,84,0.1)'); ink('255,226,158', 0.95, 1.8); { const q = Math.min(X, R) - 6, y = f(q); for (let n = 0; n < 7; n++) { const e = -1.3 + n * 0.43; g.beginPath(); g.arc(q - 7 + Math.cos(e) * 6, y + Math.sin(e) * w(q) * 0.8, 5 + Math.sin(now * 5 + n) * 1.2, -1.9 + e * 0.4, 1.1 + e * 0.4); ink('255,244,214', 0.95, 1.5); } } for (let n = 0; n < 5; n++) { const P = []; for (let x = L; x < Math.min(X - 26, R); x += 8) P.push([x, f(x) + (n - 2) * w(x) * 0.36 + Math.sin(x * 0.045 - now * 2.6 + n * 1.7) * 2.6]); for (let m = Math.floor(mod(now * 5, 9)) + (n * 4) % 9; m + 4 < P.length; m += 9) { path(P.slice(m, m + 5)); ink(n % 2 ? LAMP : '255,236,180', 0.85, 1.3); } }
      for (let n = 0; n < 44; n++) { const x = L + n * 28.5, y = 252 + (n % 3) * 12; if (n % 4) tuft(x, y, 1.3 * on(x), now, 0.9); else millet(x, y + 4, 1.5 * on(x), now); } dim(on(120), () => deer(132, 276, 0.56, 0, 1)); dim(on(300), () => deer(300, 280, 0.56, 0, 0)); for (const [x, y] of [[110, 80], [150, 62], [288, 74], [-120, 70], [560, 66]]) dim(on(x), () => bird(x + Math.sin(now * 0.4 + x) * 14, y, 0.75, now * 5 + x));
    },
    /** 高：眼睛顺着山往上看，过了树，过了云，金色的水脉一直通到星星里 */
    high({ s, now }) {
      const k = ramp(s, 0.6, 6.8), d = lerp(0, 262, k), F = 246; sky(1.15); for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 77]; ell(L + a * (R - L), -250 + b * 330 + d * 0.8, 0.8 + c * 1.5, 0.8 + c * 1.5); fill(`rgba(236,242,255,${0.6 + 0.4 * Math.sin(now * 2 + n)})`); } g.save(); g.translate(0, d); hills(F, L, R, 1); ground(F); crag(-90, F + 2, 170, 190); crag(500, F + 2, 190, 210); crag(200, F + 2, 214, 468, 1, '#22315a');
      const P = [...bez(196, F + 2, 268, 196, 176, 128, 16), ...bez(176, 128, 110, 74, 206, 6, 16).slice(1), ...bez(206, 6, 262, -52, 186, -118, 16).slice(1), ...bez(186, -118, 156, -168, 174, -222, 10).slice(1)], N = Math.max(2, Math.round(P.length * ramp(s, 0.2, 6.6))); path(P.slice(0, N)); ink(GOLD, 0.22, 11); path(P.slice(0, N)); ink('255,220,140', 1, 2.8); const [hx, hy] = P[N - 1]; glow(hx, hy, 50, 50, GOLD, 0.7);
      for (const [x, y, z] of [[60, F, 1], [98, 214, 0.9], [130, 178, 0.8], [292, 200, 0.9], [330, 232, 1], [262, 160, 0.75], [152, 140, 0.7], [250, 112, 0.6], [226, 232, 0.9], [20, F, 1.1], [384, F, 1.1]]) tree(x, y + 2, z, now); for (const x of [-20, 410]) hut(x, F + 3, 1, 0.8);
      for (let n = 0; n < 13; n++) { const [a, b] = RND[n + 5], x = -120 + n * 56 + Math.sin(now * 0.2 + n) * 10, y = 36 - b * 52 + a * 6; for (const [dx, r] of [[-22, 13], [0, 18], [24, 12]]) { ell(x + dx, y, r * 1.7, r * 0.62); fill('rgba(176,192,232,0.34)'); } ell(x, y - 3, 30, 9, 0, Math.PI * 1.05, Math.PI * 1.9); ink(LAMP, 0.45, 1); } g.restore();
      // 山顶以上，水脉散成一条星河
      const up = ramp(s, 5.6, 7.8); for (let n = 0; n < 70; n++) { const [t, b, c] = RND[n + 130], x = lerp(174, 330, t) + (b - 0.5) * (10 + 46 * t), y = lerp(d - 226, d - 330, t) + (c - 0.5) * 22; if (t < up) light(x, y, 0.8 + b * 1.5, GOLD, 0.95 * (0.6 + 0.4 * Math.sin(now * 2 + n))); }
    },
    /** 三百条、三千条：大的一卷摊开，小的一捆一捆往上堆，屋里都堆满了 */
    rules({ s, now }) {
      const F = 206, k = ramp(s, 0.2, 6.6), ROW = [0, 4, 8, 11, 13]; land(F, 0.85); village(F, now, 235, 0.4); home(200, F, 160, 132); lamp(200, F - 2, 26, 1, now); for (const e of [-1, 1]) for (let n = 0; n < 15; n++) { const row = n < 4 ? 0 : n < 8 ? 1 : n < 11 ? 2 : n < 13 ? 3 : 4, q = ramp(k, n / 19, n / 19 + 0.18), x = 200 + e * (136 - (n - ROW[row]) * 32 - [0, 7, 18, 32, 40][row] + (RND[n][0] - 0.5) * 5), y = F - 7 - row * 12 - (1 - q) * 30; if (q > 0) dim(q, () => { g.beginPath(); g.rect(x - 15, y - 5.4, 30, 10.8); fill('#4a4330'); ink(GOLD, 0.9, 1); for (const d of [-2.6, 0, 2.6]) seg(x - 15, y + d, x + 15, y + d, GOLD, 0.35, 0.7); for (const d of [-7, 7]) seg(x + d, y - 5.4, x + d, y + 5.4, '196,120,90', 1, 1.6); ell(x + e * 15, y, 2.6, 5.4); fill('#5a5138'); ink(GOLD, 0.9, 0.9); }); }
      const m = Math.floor(ramp(s, 0.2, 5.6) * 40); for (let n = 0; n < m; n++) { slip(44 + n * 8, F + 48, 6.6, 46, 0.12 + 0.12 * (n % 3)); for (let d = 0; d < 5; d++) seg(43 + n * 8, F + 31 + d * 7.4, 45 + n * 8, F + 32 + d * 7.4, '24,20,18', 0.8, 1.2); } if (m) for (const q of [-12, 12]) seg(41, F + 48 + q, 40 + m * 8, F + 48 + q, '196,120,90', 0.95, 1.3); one(Math.min(372, 52 + m * 8), F + 14, 7, 0.4);
    },
    /** 钟、鼎、豆都摆着，没有动静，人也不知道该站哪里；那个人走进来，灯亮了，钟响了，人都站好了 */
    await({ s, now }) {
      const F = 200, k = ramp(s, 1.8, 7), on = (t) => ramp(s, t, t + 0.9), X = lerp(430, 200, ramp(s, 1, 4.6)); land(F, 0.85); village(F, now, 245, 0.35); home(200, F, 172, 134); glow(200, F - 40, 190 * k, 100 * k, GOLD, 0.6 * k); lamp(48, F - 1, 28, on(4), now); lamp(352, F - 1, 28, on(3), now);
      bells(200, F - 1, 86, 84, 6, (n) => 0.16 * Math.sin(now * 5 + n) * on(4.6 + n * 0.2)); for (const e of [-1, 1]) say(200 + e * 70, F - 60, e > 0 ? -0.4 : Math.PI + 0.4, now, on(5), GOLD, 46); if (k < 1) { g.fillStyle = `rgba(14,18,36,${0.42 * (1 - k)})`; g.fillRect(30, F - 126, 340, 126); }
      const Y = F + 20; for (const [x, w] of [[136, 0], [166, 1], [234, 1], [264, 0]]) (w ? dou : ding)(x, Y, w ? 24 : 30, w ? 0.7 : 1); for (let n = 0; n < 8; n++) { const [a, b] = RND[n + 14], x1 = n < 4 ? 58 + n * 30 : 252 + (n - 4) * 30, q = on(3.4 + n * 0.2); one(lerp(40 + a * 320, x1, q), lerp(Y + 14 + b * 40, F + 56, q), 6, 0.15 + 0.7 * q); } sage(X, F + 38, 10, now);
    },
    /** 金色的雾从左边飘过来：穿过没有德行的人，一点也留不下；到了有德行的人那里，才聚拢成形 */
    gather({ s, now }) {
      const F = 222, k = ramp(s, 2.6, 7), C = [286, F - 40], far = ramp(s, 6, 8); land(F); village(F, now, 215, 0.45); tree(36, F + 2, 1.3, now); tree(372, F + 2, 1.3, now); for (const [x, y] of [[84, -26], [132, -34], [180, -26]]) { light(x, F + y, 8, '116,124,150', 0.95); ring(x, F + y, 13, PALE, 0.45, 1); }
      for (let n = 0; n < 210; n++) { const [a, b, c, d] = RND[n + 40], t = cl((s - a * 4.2) / 3.4); if (t <= 0) continue; const x = lerp(-60 - a * 50, C[0], t), q = ramp(t, 0.72, 1), e = d * TAU + now * 0.5, r = lerp(30, 9, ramp(s, 4, 7)) * (0.3 + c), X = lerp(x, C[0] + Math.cos(e) * r, q), Y = lerp(F - 30 + (b - 0.5) * 120 + Math.sin(x * 0.03 + n) * 8, C[1] + Math.sin(e) * r, q); ell(X, Y, 1.2 + c * 1.6, 1.2 + c * 1.6); fill(`rgba(255,220,140,${0.55 + 0.4 * b})`); if (n % 5 === 0) glow(X, Y, 20, 14, GOLD, 0.3); }
      glow(C[0], C[1], 40 + 90 * k, 40 + 80 * k, GOLD, 0.85 * k); one(C[0], C[1], 8, 1, 1 - k); light(C[0], C[1], lerp(4, 17, k), GOLD, 1); line(() => F + 18, lerp(C[0], L, far), lerp(C[0], R, far), 0.9 * ramp(s, 6, 6.6));
    },
    /** 心里那一点守得好好的，手边的竹简一片片读，不明白的就去问对面的老人 */
    study({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 7), X = 112, Y = F - 24; land(F, 0.85); village(F, now, 230, 0.35); home(200, F, 140, 124); lamp(200, F - 4, 28, 1, now); mat(112, F - 4, 34); mat(290, F - 4, 32); glow(X, Y, 60 + 40 * k, 60 + 30 * k, GOLD, 0.5); sage(X, Y, 9.5, now); elder(290, F - 22, 9);
      for (let n = 0; n < 19; n++) slip(136 + n * 7.2, F + 32, 6, 38, ramp(k, n / 22, n / 22 + 0.08)); for (const q of [-10, 10]) seg(132, F + 32 + q, 270, F + 32 + q, '196,120,90', 0.95, 1.2); if (s > 3.4 && s < 5.4) say(X + 8, Y - 2, 0, now, 1, GOLD, 40); if (s > 5) { say(282, F - 24, Math.PI, now, ramp(s, 5, 5.6), ORA, 40); for (let n = 0; n < 3; n++) { const t = ramp(s, 5.2 + n * 0.7, 6.6 + n * 0.7), [a, b] = along(bez(280, F - 26, 200, F - 92, X + 12, Y - 4), t); if (t > 0 && t < 1) light(a, b, 3, GOLD, 1); } }
    },
    /** 先看见整片大地；再低头看脚边一穗谷子，看到每一粒的芒，和穗尖的一滴露水 */
    fine({ s, now }) {
      const F = 150, z = lerp(1, 7, ramp(s, 2.4, 5.4)), k = ramp(s, 3.6, 5.6), cx = 214, cy = 226; sky(1);
      if (k < 1) { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); hills(F, L, R, 1); ground(F); crag(76, F + 1, 60, 74); crag(340, F + 1, 70, 60); crag(-150, F + 1, 80, 80); crag(560, F + 1, 80, 90); for (const [x, y, q] of [[130, 4, 0.6], [166, 8, 0.65], [262, 6, 0.6], [300, 10, 0.65], [20, 8, 0.6], [386, 8, 0.65], [-70, 8, 0.7], [470, 8, 0.7], [680, 8, 0.7]]) hut(x, F + y, q, 0.8); for (const x of [108, 200, 232, 330, -20, -110, 430, 520, 620]) tree(x, F + 5, 0.6, now); for (let r = 0; r < 5; r++) for (let n = 0; n < 60; n++) millet(L + n * 20.6 + r * 7, F + 32 + r * 21, 0.62 + r * 0.17, now); sage(186, 214, 8.5, now); g.restore(); }
      dim(k, () => { g.fillStyle = '#101a33'; g.fillRect(L, -300, R - L, 900); glow(210, 130, 240, 160, GOLD, 0.35);
        const w = Math.sin(now * 0.9) * 3, P = bez(104, 320, 116, 70, 238 + w, 62, 30).concat(bez(238 + w, 62, 316 + w, 60, 322 + w, 176, 26).slice(1)); path(P); ink(LEAF, 0.95, 4); for (let n = 32; n < P.length; n++) { const [x, y] = P[n], [a, b] = P[n - 1], t = Math.atan2(y - b, x - a); for (const e of [-1, 1]) { const q = 11 + 5 * Math.sin((Math.PI * (n - 30)) / 28), X = x + Math.cos(t + e * 1.57) * q * 0.8, Y = y + Math.sin(t + e * 1.57) * q * 0.8; seg(X, Y, X + Math.cos(t + e * 0.9) * 15, Y + Math.sin(t + e * 0.9) * 15, RIPE, 0.8, 1); ell(X, Y, 8, 5.4, t + e * 0.6); fill('#a67c34'); ink('255,232,176', 1, 1.2); } }
        for (const [a, b, c, d] of [[108, 262, 40, 190], [106, 236, 176, 168]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, d - 14, c, d + 34); g.quadraticCurveTo((a + c) / 2 + 4, d + 6, a, b + 16); g.closePath(); fill('#24564e'); ink(LEAF, 0.95, 1.4); }
        const q = 0.62 * ramp(s, 5.4, 7.4), [ex, ey] = P[P.length - 1]; g.beginPath(); g.moveTo(ex, ey + 6); g.bezierCurveTo(ex + 14 * q, ey + 18 * q + 6, ex + 11 * q, ey + 34 * q + 6, ex, ey + 34 * q + 6); g.bezierCurveTo(ex - 11 * q, ey + 34 * q + 6, ex - 14 * q, ey + 18 * q + 6, ex, ey + 6); g.closePath(); fill('rgba(150,200,250,0.9)'); ink('240,248,255', q, 1.4); glow(ex, ey + 26, 40, 34, LAMP, 0.55 * q); sage(lerp(150, 256, ramp(s, 4.6, 7)), 218, 11, now); });
    },
    /** 他到过最高最亮的山顶，又从山上下来，走进村子里平平常常的那条路，和大家一起走 */
    down({ s, now }) {
      const F = 204, k = ramp(s, 1.4, 7), T = [110, 56], bright = 1 - ramp(s, 1.6, 4); land(F); crag(128, F + 1, 132, 150, 1, '#22315a'); crag(-150, F + 1, 110, 120); village(F, now, 260, 0.7); hut(292, F + 2, 1, 0.9); hut(358, F + 2, 1.1, 0.9); tree(326, F + 2, 1.1, now); tree(270, F + 2, 0.9, now); const f = (x) => F + 38 + Math.sin(x * 0.022) * 4; line(f, L, R, 0.95);
      const P = [T, ...bez(112, 60, 178, 96, 150, 132, 12), ...bez(150, 132, 122, 166, 186, 186, 12).slice(1), ...bez(186, 186, 220, 200, 222, f(222) - 2, 8).slice(1), ...Array.from({ length: 9 }, (_, n) => [230 + n * 9, f(230 + n * 9) - 2])]; path(P.slice(0, 33)); ink(GOLD, 0.6, 1.5); const [x, y] = along(P, k); glow(T[0], T[1] - 6, 190 * bright, 130 * bright, GOLD, 0.85 * bright); for (let n = 0; n < 12; n++) { const [a, b] = RND[n + 60]; light(50 + a * 130, 8 + b * 60, 1.6, GOLD, bright * 0.9); }
      sage(x, y - 9, 9.5, now); for (let n = 0; n < 9; n++) { const X = mod(now * 7 + n * 88, 800) - 260; if (Math.abs(X - x) > 16) one(X, f(X) - 9 + (n % 2) * 24, 6, 0.6); }
    },
    /** 旧的竹简已经发暗，他从头再读一遍；读过的又亮了，亮光浮起来，聚成一点从前没有的新光 */
    again({ s, now }) {
      const F = 218, N = 25, X = lerp(76, 316, ramp(s, 0.6, 5.4)), w = ramp(s, 3, 7.4); land(F, 0.8); village(F, now, 230, 0.3); home(200, F, 150, 130); lamp(40, F, 28, 1, now); g.beginPath(); g.rect(56, F - 6, 288, 6); fill('#4a4330'); ink(WOOD, 0.95, 1.2); for (const x of [72, 328]) seg(x, F, x, F + 20, WOOD, 0.95, 3.4);
      for (let n = 0; n < N; n++) { const x = 80 + n * 10, on = ramp(X, x - 4, x + 10), up = cl((s - 1 - (n / N) * 4.4) / 2.4); slip(x, F - 32, 8.4, 50, on * 0.95, (RND[n][0] - 0.5) * 0.05 * (1 - on)); if (on < 0.9) { g.beginPath(); g.rect(x - 4.2, F - 57, 8.4, 50); fill(`rgba(70,72,90,${0.55 * (1 - on)})`); } for (let d = 0; d < 5; d++) seg(x - 1, F - 50 + d * 8, x + 1.4, F - 49 + d * 8, '24,20,18', 0.85, 1.2); if (up > 0 && up < 1 && n % 2 === 0) { const [a, b] = along(bez(x, F - 60, x, F - 116, 200, F - 100), up); light(a, b, 2.6, GOLD, 1); } } for (const q of [-46, -18]) seg(76, F + q, 324, F + q, '196,120,90', 0.95, 1.3);
      glow(200, F - 100, 110 * w, 60 * w, GOLD, 0.85 * w * (1 - ramp(s, 6, 7.4))); { const j = ramp(s, 6, 7.8), a = lerp(200, X, j), b = lerp(F - 100, F + 28, j); glow(a, b, 60, 60, GOLD, 0.8 * w); light(a, b, 9 * w, '255,240,190', w); sage(X, F + 28, 9.5 + 4 * ramp(s, 7.4, 8), now); }
    },
    /** 有客人来了，他从屋里走出来迎，两个人都低低地弯下去，再让客人走在前面 */
    greet({ s, now }) {
      const F = 206, a = ramp(s, 0.3, 2.6), bow = ramp(s, 2.8, 3.8) * (1 - ramp(s, 4.6, 5.4)), go = ramp(s, 5.4, 7.8); land(F); village(F, now, 250, 0.5); home(112, F, 86, 104); mat(86, F + 2, 24); mat(140, F + 2, 24); dou(113, F + 3, 25, 0.8); pot(48, F + 2, 24); tree(268, F + 3, 1.5, now); tree(366, F + 3, 1.2, now); glow(112, F - 40, 100, 60, ORA, 0.3);
      const Y = F + 44, hx = lerp(lerp(150, 214, a), 186, go) + 4 * bow, gx = lerp(lerp(400, 262, a), 128, go) - 4 * bow, hy = lerp(lerp(F - 6, Y - 10, a), Y - 2, go), gy = lerp(Y - 10, F + 6, go) + (go > 0 && go < 1 ? -16 * Math.sin(Math.PI * go) : 0); steps(400, Y + 1, 268, Y + 1, a, LAMP, 0.6); glow((hx + gx) / 2, Y - 6, 100 * bow, 40 * bow, GOLD, 0.7 * bow); sage(hx, hy + 13 * bow, 9.5, now); one(gx, gy + 13 * bow, 8.5, 0.4 + 0.5 * a); basket(gx + 15, gy + 15, 7);
    },
    /** 在上位：他站在高台上，没有让人仰着头，自己一级一级走下来，和大家站在一样高的地方 */
    above({ s, now }) {
      const F = 206, k = ramp(s, 1.4, 5.4), T = F - 54, y = lerp(T - 13, F + 32, k), hop = k > 0.02 && k < 0.98 ? Math.abs(Math.sin(k * Math.PI * 9)) * 3 : 0; land(F); village(F, now, 215, 0.6); tree(40, F + 2, 1.2, now); tree(362, F + 2, 1.2, now); terrace(200, F + 3, 118, 19, 3, 1, 40); glow(200, y, 150, 70, GOLD, 0.45);
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), q = ramp(s, 4.6 + m * 0.2, 7); one(200 + e * lerp(64 + m * 30, 34 + m * 25, q), F + 34 + (m % 2) * 16 - 4 * q, 6.4, 0.2 + 0.7 * q); } sage(200, y - hop, 10, now);
    },
    /** 在下位：王在台上，几个人扔下担子、举着棍棒往台上冲；他照样挑着他的担子往前走 */
    below({ s, now }) {
      const F = 200, X = lerp(40, 262, ramp(s, 0.2, 7.6)), r = ramp(s, 1.2, 4.6); land(F); village(F, now, 230, 0.5); terrace(306, F + 3, 88, 18, 3, 1, 38); king(306, F - 64, 9, now); tree(38, F + 2, 1.3, now); line(() => F + 62, L, R, 0.9);
      for (let n = 0; n < 3; n++) { const x0 = 78 + n * 56, x = lerp(x0, 178 + n * 22, r), y = lerp(F + 22, F + 16 - n * 15, r); if (r > 0.08) { seg(x0 - 20, F + 20, x0 + 14, F + 27, THATCH, 0.9, 2.2); at(x0 - 14, F + 32, 0.9, () => basket(0, 4, 7, 0.8)); at(x0 + 15, F + 32, -0.5, () => basket(0, 4, 7, 0.8)); rebel(x, y, now, n); } else { seg(x - 18, y - 9, x + 18, y - 9, THATCH, 0.9, 2); for (const e of [-1, 1]) basket(x + e * 17, y + 7, 6); light(x, y, 6.4, LAMP, 1); } }
      const y = F + 48, b = Math.sin(now * 5) * 1.4; path(bez(X - 34, y - 12 + b, X, y - 17, X + 34, y - 12 + b)); ink(THATCH, 1, 3); for (const e of [-1, 1]) { for (const d of [-6, 6]) seg(X + e * 33, y - 12 + b, X + e * 33 + d, y + 1 + b, GOLD, 0.85, 1); basket(X + e * 33, y + 12 + b, 9); } sage(X, y, 10, now);
    },
    /** 清明的时候：天亮了，他在王身边说话，话传到哪里，哪里的门开了、田绿了 */
    speak({ s, now }) {
      const F = 196, X = 560 * ramp(s, 0.8, 6.8), on = (x) => ramp(X, Math.abs(x - 200) - 40, Math.abs(x - 200) + 20); sky(0.8); dawn(0.35 + 0.35 * ramp(s, 0.5, 6)); hills(F, L, R, 1); ground(F); terrace(200, F + 3, 88, 16, 3, 1, 36); king(178, F - 58, 8, now); sage(218, F - 58, 9, now); for (const e of [0, Math.PI]) say(218, F - 58, e, now, 1, GOLD, 90);
      for (const [x, q] of [[44, 1.1], [98, 0.95], [306, 1], [360, 1.1], [-40, 1], [-150, 1.1], [-270, 1], [-370, 1.1], [450, 1], [560, 1.1], [670, 1], [780, 1.1]]) { hut(x, F + 2, q, 0.05 + 0.95 * on(x)); one(x + 24, F + 20, 5.6, 0.1 + 0.8 * on(x)); dim(on(x), () => { for (let n = 0; n < 3; n++) { const P = []; for (let t = 0; t <= 1; t += 0.1) P.push([x - 8 + Math.sin(t * 6 + now * 1.4 + n) * 3 * (1 + t), F - 46 * q - t * 24 - n * 4]); path(P); ink(LAMP, 0.4, 1.2); } }); } for (let r = 0; r < 3; r++) for (let n = 0; n < 56; n++) { const x = L + n * 22.4 + r * 8; millet(x, F + 46 + r * 17, (0.35 + 0.95 * on(x)) * (0.9 + r * 0.16), now); }
    },
    /** 黑暗的时候：外面火把和棍棒来来去去，他关上门，把光收小，不出声；人过去了，他的光还在 */
    hush({ s, now }) {
      const F = 208, q = ramp(s, 0.6, 2.2), out = ramp(s, 6.4, 7.8); sky(0.35); hills(F, L, R, 0.6); ground(F); g.fillStyle = 'rgba(60,18,22,0.34)'; g.fillRect(L, -300, R - L, 900); village(F, now, 175, 0); at(200, F + 2, 0, () => { g.scale(2.2, 2.2); hut(0, 0, 1, 0); g.save(); g.beginPath(); g.rect(-24, -26, 48, 22); g.fillStyle = '#0d1326'; g.fill(); ink(PALE, 0.9, 0.8); g.clip(); glow(8, -13, lerp(26, 12, q) + 8 * out, 12, GOLD, 0.7); g.restore(); const d = lerp(-24, -12, q); g.beginPath(); g.rect(-12, -22, 11, 18); fill('#05070f'); ink(WOOD, 0.8, 0.8); g.beginPath(); g.rect(d, -22, 11, 18); fill('#4a3b2c'); ink(WOOD, 0.95, 0.8); for (const m of [3.6, 7.2]) seg(d + m, -22, d + m, -4, WOOD, 0.5, 0.5); });
      sage(220, F - 26, lerp(10, 6.4, q) + 3 * out, now); for (let n = 0; n < 7; n++) { const x = lerp(20 - n * 34, 486 - n * 34, ramp(s, 0, 7.8)), y = F + 34 + (n % 3) * 13; if (n % 2) rebel(x, y, now, n); else { light(x, y, 6.4, RED, 1); torch(x + 9, y, now, 0.9); } }
    },
    /** 明白事理又有智慧：夜路上有坑、有荆棘，他看得见，绕过去，平平安安走到家 */
    safe({ s, now }) {
      const F = 150, k = ramp(s, 0.3, 7), P = [...bez(-20, 256, 60, 264, 92, 230, 12), ...bez(92, 230, 130, 194, 178, 220, 12).slice(1), ...bez(178, 220, 226, 256, 262, 220, 12).slice(1), ...bez(262, 220, 286, 186, 326, F + 20, 12).slice(1)], N = Math.max(2, Math.round(k * P.length)), [x, y] = along(P, k); sky(0.7); hills(F, L, R, 0.8); ground(F); hut(344, F + 14, 1.5, 0.15 + 0.85 * ramp(s, 5.8, 7.6)); hut(-90, F + 4, 1, 0.1); hut(500, F + 4, 1, 0.1); tree(286, F + 6, 1.2, now); tree(30, F + 6, 1.2, now); tree(-180, F + 6, 1.3, now); tree(620, F + 6, 1.3, now);
      for (const [a, b, r] of [[136, 246, 34], [222, 202, 28], [44, 208, 30], [326, 246, 34], [-120, 234, 34], [500, 230, 34]]) { const near = cl(1.6 - Math.hypot(a - x, b - y) / 60); path([[a - r, b], [a - r * 0.7, b - r * 0.32], [a - r * 0.1, b - r * 0.4], [a + r * 0.6, b - r * 0.34], [a + r, b - 2], [a + r * 0.66, b + r * 0.3], [a, b + r * 0.38], [a - r * 0.62, b + r * 0.28]]); g.closePath(); fill('#03050c'); ink(near > 0.4 ? GOLD : PALE, 0.6 + 0.4 * near, 1.5); path([[a - r * 0.94, b - 1], [a - r * 0.68, b - r * 0.3], [a - r * 0.1, b - r * 0.38], [a + r * 0.58, b - r * 0.32], [a + r * 0.94, b - 2], [a + r * 0.5, b - r * 0.12], [a - r * 0.1, b - r * 0.17], [a - r * 0.6, b - r * 0.08]]); g.closePath(); fill('#26345a'); } for (const [a, b] of [[172, 184], [274, 262], [96, 192], [390, 220]]) for (let n = 0; n < 4; n++) { const Q = []; for (let q = 0; q <= 7; q++) Q.push([a + n * 9 + Math.sin(q * 0.9 + n) * 5, b - q * 3.4]); path(Q); ink('158,136,112', 0.95, 1.5); Q.forEach(([u, v], q) => q && seg(u, v, u + (q % 2 ? 5 : -5), v - 3, '186,162,134', 0.95, 1)); }
      path(P.slice(0, N)); ink(GOLD, 0.25, 9); path(P.slice(0, N)); ink(GOLD, 0.95, 2.4); glow(x, y - 8, 90, 60, GOLD, 0.6); sage(x, y - 9, 9.5, now);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
