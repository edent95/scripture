// 《约伯记》第 36 章的画面：前半是苦难怎样打开人的耳朵，后半天上开始动：水滴、雨、云的帐棚、闪电。天色一刻比一刻重，接第 37 章的雷。
// 光色见 job-kit.js。经文说上帝「用闪电盖满双手」，不画手，只画闪电从光里出去。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIHU, ELIPHAZ, HOLY, RED } from './job-kit.js';
import { EA, eli, emod, solo } from './job-32.js';

export const BEATS = [
  { at: '这一次说是替上帝说的', set: 'still', dur: 6.5, p: {} },
  { at: '我要从远处取来我的知识', set: 'afar', dur: 7, p: {} },
  { at: '却给困苦人公道', set: 'just', dur: 7, p: {} },
  { at: '和君王同坐宝座', set: 'seat', dur: 7, p: {} },
  { at: '他们若被铁链锁住', set: 'bound', dur: 6.5, p: { on: 1 } },
  { at: '让他们听进管教', set: 'bound', dur: 6.5, p: { on: 1, hear: 1 } },
  { at: '他们若听从，服事他', set: 'bound', dur: 7, p: { on: 1, hear: 1, free: 1 } },
  { at: '他们若不听从', set: 'deaf', dur: 7, p: {} },
  { at: '他也要引你离开患难的口', set: 'broad', dur: 8, p: {} },
  { at: '审判和公道抓住了你', set: 'grip', dur: 6.5, p: {} },
  { at: '也不要让大笔的赎价使你走偏', set: 'bend', dur: 7, p: {} },
  { at: '不要切望黑夜', set: 'vanish', dur: 7.5, p: {} },
  { at: '谁给他指定过他的路', set: 'above', dur: 7, p: {} },
  { at: '人从远处望着', set: 'watch', dur: 7, p: {} },
  { at: '他的年数没法查考', set: 'years', dur: 7, p: {} },
  { at: '他把水滴吸上来', set: 'draw', dur: 8, p: {} },
  { at: '云彩把雨倾下来', set: 'pour', dur: 7, p: {} },
  { at: '有谁能明白云怎样铺开', set: 'pavilion', dur: 7.5, p: {} },
  { at: '他把他的光铺在自己四周', set: 'sea', dur: 7.5, p: {} },
  { at: '又赐下丰富的食物', set: 'food', dur: 7.5, p: {} },
  { at: '他用闪电盖满双手', set: 'strike', dur: 7, p: {} },
  { at: '连牲畜也报告那要上来的', set: 'cattle', dur: 8, p: {} },
];
const START = { ...solo(BEATS), bound: { on: 0, hear: 0, free: 0 } };
const KING = '190,150,240';

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky } = K;
  const E = eli(K), { J, T, N, field, line, words, cloud, bank, bolt, rain, rock, house, pit, man, glow, dim, ground, bez, along } = E;
  const flash = (now, t0, gap = 3.2) => { const u = emod(now - t0, gap); return u < 0.55 ? 1 - u / 0.55 : 0; };
  const gloom = (a) => { g.fillStyle = `rgba(8,11,24,${a})`; g.fillRect(L, -400, R - L, 1100); };
  /** 铁链：沿折线一环扣一环 */
  const chain = (P, a = 1) => { const n = Math.max(2, Math.round(Math.hypot(P.at(-1)[0] - P[0][0], P.at(-1)[1] - P[0][1]) / 8)); for (let m = 0; m <= n; m++) { const [x, y] = along(P, m / n), [u, v] = along(P, Math.min(1, m / n + 0.02)), [u0, v0] = along(P, Math.max(0, m / n - 0.02)); ell(x, y, 5.4, m % 2 ? 1.6 : 3.2, Math.atan2(v - v0, u - u0)); ink('176,186,210', a, 1.7); } };

  /** 从上面传下来的话：一颗颗小光点落到 (x, y) */
  const fall = (x, y, now, a) => { for (let n = 0; n < 22; n++) { const [p, q, z] = EA[n + 380 - 22], u = emod(q + now * 0.2, 1); ell(x + (p - 0.5) * 46 * (1 - u * 0.75), lerp(-50, y, u), 1.3 + z * 0.6, 3 + z * 2); fill(`rgba(${HOLY},${cl(a) * 0.9 * Math.sin(Math.PI * cl(u + 0.08))})`); } };

  return E.watch({
    still({ s, now }) {
      // 夜里起了薄云；以利户近，约伯在他前面不远；三个朋友已经在画外
      const F = 168; field(F, 0.9, 0.85); bank(24, 58, now, { v: 6, a: ramp(s, 0.4, 5) * 0.9 }); J.heap(286, 132, 72, 38); man(286, 122, 7, GOLD, now); J.above(0.25 * ramp(s, 2, 5), 112, 214); man(112, 206, 12, ELIHU, now, ramp(s, 1.6, 3));
    },

    afar({ s, now }) {
      // 从天边的山后面取一点光来，一直带到近前
      const F = 118, k = ramp(s, 0.8, 5.6); field(F, 0.95, 1); const P = bez(56, F - 14, 330, 134, 206, 214, 40); path(P); ink(PALE, 0.25, 8); path(P); ink('26,36,66', 1, 6); glow(56, F - 14, 60, 40, HOLY, 0.7); for (let m = 0; m < 30; m++) { const u = m / 30; if (u < k) { const [x, y] = along(P, u); light(x, y - 1, 0.8 + u * 1.3, HOLY, 0.75); } } const [x, y] = along(P, k); light(x, y - 4 * k, lerp(3, 7, k), HOLY, 1); man(206, 226, 10, ELIHU, now); man(306, 214, 8, GOLD, now); if (k > 0.96) ring(206, 226, 18, HOLY, 0.8, 1.4);
    },

    just({ s, now }) {
      // 上面来的光照着两个：红的那一点熄下去只剩一圈，困苦的那一点被扶起来，亮了
      const F = 210, k = ramp(s, 1.4, 5); field(F); J.above(0.7, 200, F); rock(100, F + 4, 34, 30, PALE); man(100, F - 36, 10, RED, now, 0, 1 - k); ring(100, lerp(F - 36, F - 32, k), 9, RED, 0.7 * k, 1.3); pit(302, F, 34, 170, now); const P = bez(302, F + 46, 300, F - 70, 236, F - 9); for (let m = 0; m < 9; m++) { const u = m / 9; if (u < k - 0.1) { const [x, y] = along(P, u); light(x, y, 1.4, LAMP, 0.6); } } const [x, y] = along(P, k); man(x, y, lerp(5.5, 10.5, k), LAMP, now, 0, lerp(0.45, 1, k));
    },

    seat({ s, now }) {
      // 一张长长的石座：君王坐着，旁边空的位子上坐上一个普通人，头上也浮起金圈
      const F = 214, k = ramp(s, 0.8, 4); field(F); J.above(0.55, 200, F); for (const [w, y, h] of [[132, 196, 19], [116, 180, 16]]) { g.beginPath(); g.rect(200 - w, y, w * 2, h); fill('#2b3150'); ink(PALE, 0.95, 1.2); } g.beginPath(); g.rect(106, 100, 188, 80); fill('#222845'); ink(PALE, 0.9, 1.3); for (let n = 1; n < 6; n++) seg(106 + n * 31, 104, 106 + n * 31, 156, PALE, 0.18, 0.7); g.beginPath(); g.rect(98, 156, 204, 25); fill('#36426a'); ink(GOLD, 1, 1.4); seg(98, 164, 302, 164, GOLD, 0.5, 0.8); g.beginPath(); g.rect(100, 94, 200, 7); fill('#36426a'); ink(GOLD, 1, 1.2);
      for (const [q, v, r] of [[132, 137, 12.5], [268, 143, 8.5]]) { man(q, v, r, KING, now); ell(q, v - r * 1.8, r, r * 0.3); ink(GOLD, 1, 2); } const [x, y] = along(bez(364, F, 340, 60, 200, 140), k); man(x, y, 9.5, LAMP, now); const c = ramp(s, 4.2, 5.8); ell(200, lerp(92, 122, c), 10, 3); ink(GOLD, c, 2);
    },

    bound({ s, now, p }) {
      // 被铁链拴在石头上的一点光；声音一圈圈传进来，光转亮；肯听的，链子断开落地，他走到亮处
      const F = 206, f = p.free; field(F); J.above(0.7 * p.hear, lerp(206, 262, f), F); rock(98, F + 4, 46, 62, PALE); ring(120, F - 26, 6, '176,186,210', p.on, 2.2); const x = lerp(206, 286, f), y = F - 12; const cut = ramp(f, 0.05, 0.3); if (cut < 0.02) { chain(bez(122, F - 22, 160, F + 14, 190, F - 10), p.on); chain(bez(122, F - 28, 162, F - 66, 197, F - 22), p.on); for (const q of [0, 5]) { ell(206, y + 2 - q, 17, 5.6); ink('214,170,122', p.on, 2); } } else { chain(bez(122, F - 22, 138, F + 12, 164, F + 6), 1); chain(bez(122, F - 28, 112, F + 16, 142, F + 17), 1); for (const [a, b, r] of [[200, F + 9, 0.2], [226, F + 14, -0.3]]) { ell(a, b, 15, 4, r, 0.5, 5.6); ink('214,170,122', 1, 2); } }
      if (p.hear > 0.02 && f < 0.5) fall(206, y - 6, now, p.hear * (1 - f * 2)); if (f > 0.02) { glow(286, y, 100 * f, 76 * f, GOLD, 0.45); for (let n = 0; n < 11; n++) N.plant(n % 3 ? 'grass' : 'flower', 236 + n * 13, F + 8 + (n % 3) * 8, f * 0.8, now, n); } man(x, y, 8 + 2.5 * p.hear, LAMP, now, 0, 0.55 + 0.45 * p.hear);
    },

    deaf({ s, now }) {
      // 声音照样落下来，他却从光里走开；走到暗处，矛落下来，光灭了，只剩一圈
      const F = 208, go = ramp(s, 0.6, 3), k = ramp(s, 3.2, 4.6), d = ramp(s, 4.4, 5.8), x = lerp(262, 116, go); field(F); J.above(0.6, 270, F); fall(270, F - 4, now, 0.95); for (let m = 0; m < 12; m++) { const q = lerp(262, 116, m / 12); if (q > x + 10) { ell(q, F + 6 + (m % 2) * 3, 2.3, 1.3); fill(`rgba(${RED},0.65)`); } } man(x, F - 9, 9, RED, now, 0, 1 - d); ring(x, F - 9, 8, ASH, 0.9 * d, 1.4);
      for (const [n, q] of [78, 144, 164].entries()) { const y = lerp(-90, F + 5, ease(cl(k * 1.3 - n * 0.12))); if (k > 0.01) at(q, y, (n - 1) * -0.1, () => { seg(0, -112, 0, -14, '214,170,122', 1, 2.4); path([[0, 0], [-5, -13], [0, -21], [5, -13]]); g.closePath(); fill('#a9b4d0'); ink(RED, 1, 1.2); }); }
    },

    broad({ s, now }) {
      // 从两面石壁的窄缝里出来，到一片宽阔的地方，席上摆满吃的
      const F = 180, k = ramp(s, 0.4, 5); field(F, 0.95, 0.9); const x = lerp(48, 214, k); glow(258, 190, 180 * k, 80 * k, GOLD, 0.35); for (const [P, z] of [[[[L, F + 100], [L, 40], [-60, 30], [10, 52], [30, 96], [22, 150], [34, F + 12], [20, 214], [-10, F + 100]], 0], [[[56, F + 2], [62, 146], [54, 104], [72, 60], [100, 52], [124, 92], [132, 140], [146, F + 2]], 1]]) { path(P); g.closePath(); fill(z ? '#222c4c' : '#1a2340'); ink(PALE, 0.95, 1.5); } for (const [a, b, c, d] of [[-40, 70, -70, 150], [4, 84, -16, 170], [96, 74, 84, 150], [112, 104, 122, 168]]) seg(a, b, c, d, PALE, 0.3, 0.9);
      const v = lerp(196, 214, k); for (let m = 0; m < 12; m++) { const q = lerp(48, 214, m / 12); if (q < x - 9) { ell(q, lerp(196, 214, m / 12) + 9 + (m % 2) * 2.5, 2.2, 1.2); fill(`rgba(${GOLD},0.6)`); } } const t = ramp(s, 3, 5.4); dim(t, () => { T.mat(300, 214, 62, GOLD, 0.95); T.bowl(262, 214, 16, 0.9, 1, now); for (const y of [212, 206.5, 201]) { ell(302, y, 17, 5); fill('#b98a54'); ink('250,220,160', 1, 1); } for (const [a, b] of [[0, 0], [7, 1], [-7, 1], [-3.5, -5], [3.5, -5], [0, -10]]) { ell(338 + a, 211 + b, 4, 4); fill('#6a4a8a'); ink('206,176,240', 0.95, 1); } J.jar(358, 206, 26, 0.95); }); man(x, v, 9.5, GOLD, now);
    },

    grip({ s, now }) {
      // 照以利户的说法：红的审判从四面合过来，把约伯围住抓紧
      const F = 206, k = ramp(s, 0.6, 4.4); field(F, 0.85); glow(200, 180, 150, 90, RED, 0.35 * k); for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), P = Array.from({ length: 41 }, (_, q) => { const u = q / 40; return [200 + e * lerp(440, 16, u), lerp(204 + m * 13, 182 + m * 4, ease(u)) + Math.sin(u * 15 + m * 1.7 - now * 1.2) * 3.4 * (1 - u)]; }); line(P, k, RED, 0.85, 5 - m * 0.4); line(P, k, '90,34,34', 0.9, 2.6); } for (let n = 0; n < 3; n++) { ell(200, 172 + n * 8, 24 + Math.sin(now * 2 + n) * 0.8, 7, 0, 0, TAU * ramp(s, 3.4 + n * 0.5, 4.6 + n * 0.5)); ink(RED, 0.95, 2.2); } man(200, 179, 10, GOLD, now, 0, 0.92);
    },

    bend({ s, now }) {
      // 直的路旁边堆着一大堆赎金；他走到那里，脚印往旁边歪过去
      const F = 116, k = ramp(s, 0.6, 5.4); field(F, 0.95, 0.85); path([[186, 300], [196, F], [204, F], [238, 300]]); g.closePath(); fill('#22304f'); ink(PALE, 0.7, 1.2); glow(306, 168, 76, 54, GOLD, 0.6); for (let r = 0; r < 5; r++) for (let n = 0; n < 9 - r * 2 + 1; n++) { const x = 270 + r * 9 + n * 9, y = 190 - r * 9; path([[x - 6, y], [x - 4, y - 7], [x + 4, y - 7], [x + 6, y]]); g.closePath(); fill(r % 2 ? '#c79a48' : '#a8803a'); ink('255,232,170', 1, 0.9); }
      const P = bez(212, 250, 204, 168, 252, 186, 30); for (let m = 0; m < 14; m++) { const u = m / 14; if (u < k - 0.05) { const [x, y] = along(P, u); ell(x + (m % 2 ? 3 : -3), y + 8, 2.4, 1.4); fill(`rgba(${GOLD},0.7)`); } } const [x, y] = along(P, k); man(x, y, 9, GOLD, now); for (let m = 0; m < 5; m++) { const v = 176 - m * 13; ell(200, v, 1.6 - m * 0.2, 3.4 - m * 0.4); fill(`rgba(${HOLY},0.7)`); }
    },

    vanish({ s, now }) {
      // 黑夜从左到右盖过来，一群一群的人从原来的地方不见了，只剩空圈和空帐篷
      const F = 166, k = ramp(s, 0.6, 6); sky(1 - 0.45 * k); K.hills(F - 3, L, R, 0.8); ground(F); const X = lerp(-260, 470, k); for (const [x, w] of [[-200, 40], [-70, 46], [54, 40], [330, 44], [460, 40], [610, 46]]) J.tent(x, F + 6, w, x < X ? 0 : 0.9, x < X ? 0.7 : 1); for (let n = 0; n < 46; n++) { const [a, b, c] = EA[n + 300], x = L + 60 + a * (R - L - 120), y = F + 22 + b * 58, on = 1 - cl((X - x) / 50); man(x, y, 4 + b * 2.4, LAMP, now, 0, on); if (on < 1) ring(x, y, 4 + b * 2.4, '190,190,206', 0.95 * (1 - on), 1.3); } const q = g.createLinearGradient(X - 160, 0, X + 60, 0); q.addColorStop(0, 'rgba(3,5,12,0.3)'); q.addColorStop(1, 'rgba(3,5,12,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100);
    },

    above({ s, now }) {
      // 地上的路都有人划好了边；上面光走的那一条，没有人划
      const F = 214, k = ramp(s, 0.6, 5.6); field(F); for (const x of [60, 146, 262, 344]) man(x, F + 5 + (x % 3) * 3, 5.6, LAMP, now); man(204, F - 4, 7, GOLD, now); glow(200, 20, 420, 90, HOLY, 0.35); const P = [...bez(-160, 120, 20, 20, 150, 92, 26), ...bez(156, 95, 250, 140, 320, 60, 22), ...bez(324, 56, 380, -10, 620, 40, 26)]; for (let m = 0; m < 60; m++) { const u = m / 60; if (u < k) { const [x, y] = along(P, u); glow(x, y, 30, 22, HOLY, 0.36); } } line(P, k, HOLY, 0.95, 2.6); const [x, y] = along(P, Math.min(k, 0.74)); glow(x, y, 80, 60, HOLY, 0.6);
    },

    watch({ s, now }) {
      // 远处一片光从山后升起来，地上各处的人都朝着它，歌声往那边去
      const F = 172, k = ramp(s, 0.4, 4.6); sky(0.95); for (let n = 0; n < 4; n++) glow(200, F - 8, 130 + n * 90, (54 + n * 34) * k, HOLY, 0.42 * k); J.above(0.45 * k, 200, F); K.hills(F, L, R, 1); ground(F); for (let n = 0; n < 40; n++) { const [a, b, c] = EA[n + 100], x = L + 40 + a * (R - L - 80), y = F + 14 + b * 66, r = 3.2 + b * 3; man(x, y, r, LAMP, now, 0, 0.9); if (n % 3 === 0) for (let m = 0; m < 2; m++) { const u = emod(now * 0.17 + m / 2 + c, 1), X = lerp(x, 200 + (x - 200) * 0.35, u), Y = lerp(y - 8, F - 34, u); light(X, Y, 1.9, GOLD, k * Math.sin(Math.PI * u)); } }
    },

    years({ s, now }) {
      // 石壁上一道刻痕算一年：从他们跟前往两边、往上刻满，还在往外接，数不到头
      const k = ramp(s, 0.4, 6.4), F = 214; sky(0.95); g.fillStyle = '#1c2542'; g.fillRect(L, 24, R - L, F - 24); const T1 = []; for (let x = L; x <= R; x += 20) T1.push([x, 26 + Math.sin(x * 0.05) * 5 + Math.sin(x * 0.13) * 3]); path(T1); g.lineTo(R, 60); g.lineTo(L, 60); g.closePath(); fill('#1c2542'); path(T1); ink(PALE, 0.9, 1.5); ground(F); for (let r = 0; r < 7; r++) for (let x = L + 6; x < R; x += 7) { const n = Math.round(x), [a, b] = EA[Math.abs(n * 3 + r * 57) % 400]; if (emod(n + r * 23, 77) < 7) continue; const y = F - 14 - r * 24, d = Math.hypot((x - 176) * 0.62, (F - y) * 1.5) / 360, on = cl((k * 1.35 - d) * 7); if (on > 0) seg(x + (a - 0.5) * 2, y, x + (b - 0.5) * 3, y - 15 * on, r < 1 && d < 0.18 ? GOLD : HOLY, on * lerp(0.95, 0.45, r / 7), 1.4); } man(176, F + 6, 8, GOLD, now); man(212, F + 10, 5.6, ELIHU, now);
    },

    draw({ s, now }) {
      // 水滴从水面一颗一颗往上走，走进云里；云底下又滤出细雨
      const F = 196, w = ramp(s, 3.8, 6.6); sky(0.75); K.hills(F - 2, L, R, 0.7); N.pool(F, now); for (let n = 0; n < 70; n++) { const [a, b, c] = EA[n + 180], u = emod(b + now * (0.08 + c * 0.05), 1), x = L + emod(a * 1240 + n * 17.7, 1240), y = lerp(F + 26, 74, u); if (x > 212 && w > 0.05 && x < 420 && u > 0.2) continue; const r = 2 + c * 1.7; g.beginPath(); g.moveTo(x, y - r * 2.4); g.quadraticCurveTo(x + r * 1.3, y, x, y + r); g.quadraticCurveTo(x - r * 1.3, y, x, y - r * 2.4); fill(`rgba(${LAMP},${0.9 * Math.sin(Math.PI * cl(u + 0.1))})`); } bank(52, 78, now, { v: 3, dark: '#1b2748' }); bank(26, 60, now, { v: 5, seed: 60, dark: '#17213f' }); rain(74, F + 20, now, w, { n: 46, x0: 224, x1: 410, tilt: -2, len: 11 });
    },

    pour({ s, now }) {
      // 整片云把雨倒下来，落在底下许许多多的人身上
      const F = 192, k = ramp(s, 0.3, 2.6); sky(0.45); K.hills(F - 3, L, R, 0.6); ground(F); for (let n = 0; n < 44; n++) { const [a, b] = EA[n + 230]; man(L + 30 + a * (R - L - 60), F + 8 + b * 52, 3.6 + b * 2.2, LAMP, now, 0, 0.95); } for (const [x, w, h] of [[-250, 26, 32], [-120, 30, 40], [330, 24, 32], [470, 30, 42], [640, 26, 34]]) house(x, F + 2, w, h, 0.7); rain(56, F + 60, now, k, { n: 330 }); for (let n = 0; n < 40; n++) { const [a, b, c] = EA[n + 33], u = emod(now * 1.3 + c, 1); ell(L + a * (R - L), F + 10 + b * 56, 6 * u, 1.8 * u); ink(LAMP, 0.6 * k * (1 - u), 0.8); } bank(48, 84, now, { v: 7, dark: '#131b35' }); bank(18, 70, now, { v: 10, seed: 25, dark: '#10172e' });
    },

    pavilion({ s, now }) {
      // 云往两边铺开，像一顶大帐棚的顶；里面隆隆地一亮一亮
      const F = 218, k = ramp(s, 0.3, 4.6), f = Math.max(flash(now, 1, 3.1), flash(now, 2.2, 4.3) * 0.8, 0.32 * k); sky(0.35); K.hills(F - 3, L, R, 0.5); ground(F); const top = (x) => 58 + ((x - 200) / 330) ** 2 * 84, W = 60 + 620 * k; for (let r = 2; r >= 0; r--) { for (let m = -9; m <= 9; m++) { const x = 200 + m * 66 * (0.25 + 0.75 * k) + r * 18, y = top(x) - r * 30; if (Math.abs(x - 200) > W) continue; cloud(x, y, 58, { lit: f * (r === 1 ? 0.9 : 0.4) * (Math.abs(m) % 3 === 1 ? 1 : 0.5), dark: ['#1b2646', '#18213e', '#131b35'][r] }); } } glow(200, 88, 260, 60, HOLY, 0.45 * f); man(186, F - 6, 6, GOLD, now); man(222, F - 3, 4.6, ELIHU, now);
    },

    sea({ s, now }) {
      // 上面，闪电铺在光的四周；底下，水盖住海底的根
      const F = 150, k = ramp(s, 0.4, 3); sky(0.3); glow(200, 40, 250, 90, HOLY, 0.75 * k); bank(20, 74, now, { v: 6, dark: '#131b35', lit: (n, x) => cl(1 - Math.abs(x - 200) / 260) * 0.8 * k }); for (const [n, [x1, y1]] of [[70, 112], [128, 138], [284, 134], [344, 106], [-60, 120], [470, 124]].entries()) { const t = flash(now, n * 0.55, 2.6), a = Math.max(t, 0.5 * ramp(s, 5, 7)); bolt(200 + (x1 - 200) * 0.3, 40, x1, y1, n + 2, k, a, 1.9); }
      const q = g.createLinearGradient(0, F, 0, 280); q.addColorStop(0, '#1d3a66'); q.addColorStop(1, '#050a18'); g.fillStyle = q; g.fillRect(L, F, R - L, 500); for (let n = 0; n < 5; n++) { const P = []; for (let x = L; x <= R; x += 8) P.push([x, F + n * n * 2.4 + Math.sin(x * 0.04 + now * 1.4 + n) * (3 - n * 0.4)]); path(P); ink(LAMP, 0.85 - n * 0.16, 1.3 - n * 0.15); } const B = []; for (let x = L; x <= R; x += 10) B.push([x, 236 - 26 * Math.max(0, Math.sin(x * 0.031 + 1)) ** 2 - 12 * Math.sin(x * 0.013)]); path(B); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#0a1022'); ink(PALE, 0.55, 1.3); for (let n = 0; n < 40; n++) { const [x, y] = B[Math.floor(n * 3.1)]; seg(x, y + 3, x + (EA[n][0] - 0.5) * 20, y + 18 + EA[n][1] * 16, PALE, 0.4, 1); }
    },

    food({ s, now }) {
      // 同一场雨下过，田里的麦子一片长起来
      const F = 150, k = ramp(s, 0.8, 6); sky(0.6); K.hills(F - 3, L, R, 0.7); g.fillStyle = '#2e2632'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, '206,160,130', 0.8, 1.2); rain(50, F + 90, now, 0.8 * (1 - ramp(s, 4.6, 7)), { n: 150 }); bank(26, 74, now, { v: 6, dark: '#151e3a' }); for (let r = 0; r < 6; r++) { const y = F + 15 + r * 24, z = 0.72 + r * 0.15; seg(L, y + 1, R, y + 1, '206,160,130', 0.35, 1); for (let x = L + r * 9; x < R; x += (r < 2 ? 21 : 26) * z) if (E.seen(x, 14)) N.plant('wheat', x, y, z * ease(cl(k * 1.5 - r * 0.12 - EA[Math.abs(Math.round(x)) % 400][0] * 0.3)), now, x); } man(206, F + 44, 8, LAMP, now);
    },

    strike({ s, now }) {
      // 光里一下子出去好几道闪电，各奔各的地方；其中一道正正打在山头那棵树上
      const F = 206, t = Math.max(flash(now, 0.9, 2.9), 0.75 * ramp(s, 4.4, 6.4)), k = ramp(s, 0.4, 1.5); sky(0.2); gloom(0.25); for (let n = 0; n < 3; n++) glow(200, 22, 130 + n * 80, 50 + n * 22, HOLY, 0.45 * k + 0.2 * t); K.hills(F - 3, L, R, 0.6); ground(F); path([[222, F + 1], [252, 168], [292, 150], [326, 166], [364, F + 1]]); g.closePath(); fill('#1a2340'); ink(PALE, 0.85, 1.3); J.tree(296, 153, 1.15, now); bolt(206, 34, 298, 108, 11, k, 0.35 + t * 0.65, 3); glow(298, 116, 76, 60, HOLY, 0.85 * t); for (const [n, x] of [-210, -70, 58, 134, 430, 560].entries()) bolt(200 + (x - 200) * 0.24, 36, x, F - 4 - (n % 2) * 26, n + 21, k, flash(now, 1.1 + n * 0.23, 2.9) * 0.9 + 0.38 * ramp(s, 4.6, 6.6), 1.7); if (k > 0.9) for (let n = 0; n < 7; n++) { const u = emod(now * 0.6 + n / 7, 1); ell(298 + Math.cos(n) * u * 34, 120 - Math.sin(n * 0.9) * u * 30 + u * u * 34, 1.5, 1.5); fill(`rgba(${ELIPHAZ},${1 - u})`); }
    },

    cattle({ s, now }) {
      // 暴风还没有到，牲畜先知道了：都站住，朝着天边那一片黑云
      const F = 196, k = ramp(s, 0.4, 6), t = flash(now, 1.4, 3.7); sky(0.4); glow(560, 90, 340, 130, HOLY, 0.25 * k + 0.5 * t); K.hills(F - 3, L, R, 0.6); ground(F); for (let r = 0; r < 3; r++) for (let m = 0; m < 9; m++) { const x = lerp(860, 330, k) + m * 62 + r * 22, y = 126 - r * 34 - Math.max(0, 40 - m * 18); if (x < R + 80) cloud(x, y + (m === 0 ? 14 : 0), 62, { lit: t * (m % 2 ? 0.9 : 0.4), dark: ['#10172e', '#0d1328', '#0b1022'][r] }); } bolt(414, 120, 446, F - 4, 31, 1, t, 2);
      const lift = -ramp(s, 1.6, 3); for (const [n, [x, y, z]] of [[-300, 214, 0.8], [-190, 236, 0.9], [-80, 212, 0.75], [62, 214, 0.8], [168, 232, 0.95], [262, 212, 0.72]].entries()) at(0, 0, 0, () => { if (n === 1 || n === 5) N.sheep(x, y, z, 0, 0.8 * (1 + lift)); else N.ox(x, y, z, 0); }); for (const [x, y] of [[112, 238], [228, 240], [20, 232]]) N.sheep(x, y, 0.8, 0, 0.8 * (1 + lift)); for (let n = 0; n < 16; n++) { const [a, b, c] = EA[n + 350], u = emod(b - now * 0.3, 1); const x = L + u * (R - L), y = F + 4 + a * 50; seg(x, y, x + 26 + c * 26, y - 2, PALE, 0.35 * k * Math.sin(Math.PI * u), 0.9); }
    },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
