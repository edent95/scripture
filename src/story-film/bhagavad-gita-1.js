// 《薄伽梵歌》第 1 章故事版的画面：两军对阵，阿周那放下弓。阿周那 = 金光，黑天 = 青蓝光（不画样子），
// 俱卢一方（右）= 红光，般度一方（左）= 蓝白光；看清是亲人以后，红光里透出金色。老国王 = 暗紫光（双目失明），全胜 = 青光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, seeded, makeFilm } from './kit.js';
import { KING, KRISHNA, RED, RND, SANJAYA, SILVER, gita } from './bhagavad-gita-kit.js';

export const BEATS = [
  { at: '两支军队在俱卢之野列好了阵', set: 'plain', dur: 5.5, p: { rise: 1 } },
  { at: '老国王持国不在战场上', set: 'hall', dur: 5, p: { ask: 1 } },
  { at: '全胜被赐予天眼', set: 'hall', dur: 5, p: { ask: 1, see: 1 } },
  { at: '难敌（持国的长子', set: 'rows', dur: 5, p: { on: 1 }, point: 1 },
  { at: '他先数对面的英雄', set: 'rows', dur: 6, p: { on: 1, count: 1 } },
  { at: '他还说：', set: 'weigh', dur: 5, p: { on: 1 } },
  { at: '毗湿摩是俱卢族最年长的长辈', set: 'conch', dur: 5.5, p: { on: 1 } },
  { at: '大鼓、小鼓、铜鼓、牛角号', set: 'drums', dur: 5, p: { on: 1 } },
  { at: '一辆套着白马的大战车上', set: 'car', dur: 6, p: { on: 1 } },
  { at: '从四面八方各自吹响海螺', set: 'plain', dur: 6, p: { rise: 1, roar: 1 } },
  { at: '阿周那举起了弓', set: 'bow', dur: 5, p: { up: 1, draw: 1 } },
  { at: '请把我的战车停在两军之间', set: 'between', dur: 6, p: { in: 1, kin: 0 } },
  { at: '看看这些聚在一起的俱卢族人吧', set: 'between', dur: 5, p: { in: 1, kin: 0.15, z: 1 }, show: 1 },
  { at: '父辈、祖父辈、老师、舅舅', set: 'between', dur: 7, p: { in: 1, kin: 1 }, ties: 1 },
  { at: '被深深的怜悯攫住', set: 'shake', dur: 5.5, p: { on: 1 } },
  { at: '那张神弓从他手中滑落', set: 'bow', dur: 5.5, p: { up: 0, draw: 0, slip: 1 }, burn: 1 },
  { at: '我不想要胜利', set: 'crown', dur: 5.5, p: { on: 1 } },
  { at: '本是为了他们', set: 'crown', dur: 5.5, p: { on: 1, them: 1 } },
  { at: '即使他们要杀我', set: 'aim', dur: 6, p: { on: 1 } },
  { at: '看得清毁灭家族的过错', set: 'tree', dur: 5, p: { on: 1 } },
  { at: '世代相传的本分就会消亡', set: 'tree', dur: 7, p: { on: 1, fall: 1 } },
  { at: '为了贪图王位和享乐', set: 'aim', dur: 5, p: { on: 1 }, back: 1 },
  { at: '不还手、不带武器的我', set: 'bare', dur: 5.5, p: { on: 1 } },
  { at: '扔下弓和箭，坐倒在战车上', set: 'fall', dur: 6.5, p: { down: 1 } },
  { at: '黑天的回答从下一章开始', set: 'fall', dur: 6, p: { down: 1, word: 1 } },
];
const START = {
  plain: { rise: 0, roar: 0 }, hall: { ask: 0, see: 0 }, rows: { on: 0, count: 0 }, weigh: { on: 0 }, conch: { on: 0 }, drums: { on: 0 }, car: { on: 0 },
  bow: { up: 0.3, draw: 0, slip: 0 }, between: { in: 0, kin: 0, z: 0 }, shake: { on: 0 }, crown: { on: 0, them: 0 }, aim: { on: 0 }, tree: { on: 0, fall: 0 }, bare: { on: 0 }, fall: { down: 0, word: 0 },
};

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, bale, ell, fill, horse, ink, light, moon, path, ring, seg, shout, sky, dawn, spokes } = K;
  const { cockpit, hills, ground, arjuna, krishna, dots, flag, shell, waves, gandiva, arrow, chariot, host } = gita(K);

  return {
    plain({ s, now, p }) {
      sky(0.45); dawn(0.5); hills(146, L, R, 1); ground(158, '#231f2e'); const q = p.roar; if (q > 0.02) { for (let n = 0; n < 9; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (56 + n * 18), y = 176 + (n % 4) * 15; for (let m = 0; m < 4; m++) { const t = (now * 0.3 + m / 4 + n * 0.11) % 1; ring(x, y, 5 + t * 120, n % 2 ? RED : LAMP, q * 0.55 * (1 - t), 1.1); } } }
      host(-1, p.rise, now, LAMP); host(1, p.rise, now, RED); for (let n = 0; n < 24; n++) seg(200 + (RND[n] - 0.5) * 26, 166 + n * 5, 200 + (RND[n] - 0.5) * 26 + 6, 166 + n * 5, GOLD, 0.3, 0.8);
      if (q > 0.02) { for (let n = 0; n < 8; n++) shell(200 - 62 - (n % 4) * 34 - Math.floor(n / 4) * 16, 128 - Math.floor(n / 4) * 30 + (n % 2) * 9, 0.23, -0.5 - (n % 3) * 0.12, SILVER, cl(q * 2 - n * 0.12)); for (let n = 0; n < 5; n++) ring(290, 200, 13 + n * 7 + Math.sin(now * 8 + n) * 2.4, RED, q * (0.75 - n * 0.13), 1.3); }
      else { // 一条根分出两枝：本是堂兄弟
        const t = ramp(s, 2.4, 5); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200, 24); g.quadraticCurveTo(200 + e * 10, 58, lerp(200, 200 + e * 104, t), lerp(24, 118, t)); ink(e < 0 ? LAMP : RED, 0.9 * t, 1.7); light(200 + e * 104, 118, 4.6, e < 0 ? LAMP : RED, ramp(s, 4, 5.2)); } light(200, 24, 5, GOLD, ramp(s, 1.8, 2.8)); }
    },
    hall({ s, now, p }) {
      g.fillStyle = '#0b1024'; g.fillRect(L, -400, R - L, 1100); for (const x of [-150, -50, 50, 350, 450, 550]) { g.beginPath(); g.rect(x - 11, -140, 22, 350); fill('#1a2342'); ink(PALE, 0.75, 1.1); for (let n = -7; n <= 7; n += 3.5) seg(x + n, -130, x + n, 200, PALE, 0.24, 0.6); path([[x - 11, 46], [x - 24, 26], [x + 24, 26], [x + 11, 46]]); g.closePath(); fill('#243056'); ink(GOLD, 0.8, 1.1); for (let n = 0; n < 6; n++) { g.beginPath(); g.arc(x - 9 + n * 3.6, 45, 2, 0, Math.PI); ink(GOLD, 0.7, 0.7); } g.beginPath(); g.rect(x - 17, 200, 34, 10); fill('#243056'); ink(GOLD, 0.8, 1); }
      g.fillStyle = '#0f1630'; g.fillRect(L, -400, R - L, 402); g.beginPath(); g.rect(L, 2, R - L, 24); fill('#1f2a4e'); ink(GOLD, 0.8, 1.2); seg(L, 9, R, 9, GOLD, 0.4, 0.8); for (let x = L; x < R; x += 25) seg(x, 13, x, 22, GOLD, 0.35, 0.8); /* 平梁 */ ground(208, '#131b36');
      // 宝座与老国王
      for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(72 + n * 8, 200 - n * 8, 104 - n * 16, 8); fill('#22304f'); ink(GOLD, 0.9, 1); } g.beginPath(); g.moveTo(98, 184); g.lineTo(98, 92); g.lineTo(150, 92); g.lineTo(150, 184); g.closePath(); fill('#2a2244'); ink(GOLD, 1, 1.6); g.beginPath(); g.moveTo(104, 180); g.lineTo(104, 100); g.lineTo(144, 100); g.lineTo(144, 180); ink(GOLD, 0.5, 0.8); g.beginPath(); g.rect(92, 86, 64, 7); fill('#4a3a5a'); ink(GOLD, 1, 1.3); for (const e of [86, 156]) { g.beginPath(); g.rect(e, 156, 14, 6); fill('#4a3a5a'); ink(GOLD, 1, 1.1); seg(e + 7, 162, e + 7, 184, GOLD, 0.9, 2); } // 平顶靠背加扶手（以前是圆头，像墓碑）
      light(124, 152, 7.4, KING, 0.55); // 双目失明：光是暗的
      for (let n = 0; n < 3; n++) ring(124, 152, 13 + n * 6, KING, 0.4 - n * 0.12, 0.9); if (p.ask > 0.02 && p.see < 0.5) for (let n = 0; n < 3; n++) { const t = (now * 0.35 + n / 3) % 1; ell(138 + t * 88, 150 - Math.sin(t * Math.PI) * 13, 2.2, 2.2); ink(KING, p.ask * (1 - t), 1.2); }
      const x = 250, y = 194; light(x, y, 5.4, SANJAYA, 1); const t = p.see; if (t > 0.02) { for (let n = 0; n < 4; n++) ring(x, y, 11 + n * 6, SANJAYA, t * (0.7 - n * 0.15), 1); dots(x + 5, y - 9, 290, 142, t, SANJAYA, 0); ell(300, 82, 88 * t, 56 * t); fill('#1a1a2c'); ink(SANJAYA, t, 1.6); ell(300, 82, 93 * t, 60 * t); ink(SANJAYA, 0.4 * t, 0.8); g.save(); ell(300, 82, 87 * t, 55 * t); g.clip(); at(224, 14, 0, () => { g.scale(0.38, 0.38); dawn(0.8); g.fillStyle = '#231f2e'; g.fillRect(-200, 158, 900, 300); seg(-200, 158, 700, 158, PALE, 0.8, 2); host(-1, 1, now, LAMP); host(1, 1, now, RED); }); g.restore(); } // 天眼里的战场
    },
    rows({ s, now, p, B }) {
      sky(0.5); dawn(0.4); hills(120, L, R, 0.9); ground(132, '#231f2e'); host(-1, 1, now, LAMP, 146, 6); for (let r = 0; r < 3; r++) for (let n = 0; n < 8; n++) light(262 + n * 24 + r * 9, 176 + r * 24, 2.8, RED, 0.9);
      const x = 300, y = 206; light(x, y, 6.6, RED, 1); path([[x - 8, y - 8], [x - 8.8, y - 14.5], [x + 8.8, y - 14.5], [x + 8, y - 8]]); g.closePath(); fill('#7a3a2a'); ink(GOLD, 1, 1.2); light(344, 210, 5.4, SILVER, 1); seg(351, 218, 351, 190, GOLD, 0.95, 1.6); // 德罗纳拄着杖
      if (B.point) dots(x - 10, y - 4, 118, 172, ramp(s, 0.6, 2.8), RED, 44);
      if (p.count > 0.02) { for (let n = 0; n < 7; n++) { const t = ramp(s, 0.2 + n * 0.34, 0.9 + n * 0.34), a = 158 - n * 23, b = 158 + (n % 3) * 22; ring(a, b, 10, GOLD, t, 1.3); flag(a, b - 4, 30, LAMP, now + n, 0, t); } for (let n = 0; n < 5; n++) { const t = ramp(s, 2.8 + n * 0.45, 3.6 + n * 0.45), a = 262 + n * 32, b = 172 - (n % 2) * 9; if (t > 0) { flag(a, b, 40, RED, now + n, 0, 1.1 * t); light(a, b + 5, 4.6, n === 1 ? SILVER : RED, t); ring(a, b + 5, 11, GOLD, t, 1.2); } } }
    },
    weigh({ s, now }) {
      sky(0.6); dawn(0.25); hills(210, L, R, 0.7); ground(218); const cx = 200, cy = 78, t = 0.17 * ramp(s, 0.6, 3) + Math.sin(now * 0.8) * 0.02, A = [cx - Math.cos(t) * 108, cy + Math.sin(t) * 108], C = [cx + Math.cos(t) * 108, cy - Math.sin(t) * 108]; seg(cx, 218, cx, cy - 16, PALE, 0.95, 2.8); g.beginPath(); g.moveTo(cx - 32, 219); g.quadraticCurveTo(cx, 200, cx + 32, 219); g.closePath(); fill('#22304f'); ink(PALE, 0.95, 1.3); seg(...A, ...C, GOLD, 1, 2.6); ell(cx, cy, 5, 5); fill('#22304f'); ink(GOLD, 1, 1.4);
      [[A, LAMP, 11], [C, RED, 24]].forEach(([[x, y], c, m]) => { for (const d of [-42, 42]) seg(x, y, x + d, y + 72, PALE, 0.7, 0.8); g.beginPath(); g.moveTo(x - 50, y + 72); g.quadraticCurveTo(x, y + 98, x + 50, y + 72); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.5); for (let n = 0; n < m; n++) light(x - 36 + (n % 9) * 9, y + 70 - Math.floor(n / 9) * 9, 2.7, c, 1); flag(x - 5, y + 62, 34, c, now, 0, 1.2); }); // 人多的那一头反而轻
      const [x, y] = C; for (let n = 0; n < 4; n++) ring(x, y + 58, 54 + n * 6 + Math.sin(now * 5 + n) * 1.6, RED, 0.4 - n * 0.08, 0.9);
    },
    conch({ s, now }) {
      sky(0.5); dawn(0.45); hills(206, L, R, 0.8); ground(216, '#231f2e'); const b = ramp(s, 0.8, 2.2), sh = Math.sin(now * 17) * 0.8 * b; light(92, 156, 10, SILVER, 1); for (let n = 0; n < 4; n++) ring(92, 156, 18 + n * 8, SILVER, 0.6 - n * 0.13, 1); flag(66, 214, 156, SILVER, now, 0, 2.3); shell(178 + sh, 132 + sh * 0.6, 1.18, -0.3); if (b > 0.1) waves(236, 112, -0.3, now, GOLD, b, 330); for (let n = 0; n < 34; n++) light(-90 + n * 18, 232 + (n % 3) * 9, 2.4, RED, 0.85); 
    },
    drums({ now }) {
      sky(0.45); dawn(0.5); hills(150, L, R, 0.8); ground(196, '#231f2e'); const hit = (f, ph) => Math.max(0, Math.sin(now * f + ph)) ** 4;
      const drum = (x, y, w, h, ph, f = 5.2) => { const k = hit(f, ph); g.beginPath(); g.moveTo(x - w, y - h); g.quadraticCurveTo(x - w * 1.24, y - h * 0.5, x - w * 0.72, y); g.lineTo(x + w * 0.72, y); g.quadraticCurveTo(x + w * 1.24, y - h * 0.5, x + w, y - h); g.closePath(); fill('#5a3428'); ink(GOLD, 1, 1.6); for (let n = 0; n < 7; n++) path([[x - w + (n * w) / 3.5, y - h], [x - w * 0.8 + ((n + 0.5) * w * 1.6) / 7, y - h * 0.12], [x - w + ((n + 1) * w) / 3.5, y - h]]), ink(GOLD, 0.7, 0.9); ell(x, y - h, w, w * 0.26 + k * 1.6); fill('#d8c39a'); ink(GOLD, 1, 1.5); for (let n = 1; n < 4; n++) { ell(x, y - h, w * n * 0.27, w * n * 0.07); ink('120,92,60', 0.7, 0.8); } for (let n = 0; n < 3; n++) { const q = (now * (f / TAU) + ph / TAU + n * 0.24) % 1; ell(x, y - h - 4 - q * 26, w * (0.5 + q), w * 0.24 * (0.5 + q), 0, Math.PI, TAU); ink(GOLD, 0.8 * (1 - q), 1.2); } for (const e of [-1, 1]) at(x + e * w * 0.95, y - h - 24, e * (0.6 + k * 0.5), () => { seg(0, 0, -e * 5, 25, GOLD, 1, 2); ell(-e * 5, 26, 3, 3); fill('#e8d8b0'); ink(GOLD, 1, 0.8); }); };
      drum(200, 238, 48, 66, 0); drum(108, 232, 25, 36, 1.4, 7); drum(292, 232, 25, 36, 2.8, 7); drum(-20, 236, 38, 54, 0.8); drum(430, 236, 38, 54, 2);
      [[44, 1], [356, -1]].forEach(([x, e], h) => at(x, 116, 0, () => { g.scale(e, 1); g.beginPath(); g.moveTo(-40, 34); g.bezierCurveTo(-14, 34, 14, 14, 20, -24); g.lineTo(38, -30); g.bezierCurveTo(36, 18, 4, 44, -40, 40); g.closePath(); fill('#7a5a3a'); ink(GOLD, 1, 1.6); ell(29, -28, 11, 5, -0.3); fill('#2a1c1c'); ink(GOLD, 1, 1.3); for (let n = 0; n < 4; n++) seg(-28 + n * 13, 34 - n * n * 2.4, -25 + n * 14, 41 - n * n * 2.6, GOLD, 0.9, 1.3); for (let m = 0; m < 3 - h; m++) { path(Array.from({ length: 24 }, (_, q) => { const u = q / 23; return [30 + u * (14 + m * 26 - h * 34) + Math.sin(u * 9 - now * 2.4 + m * 2 + h) * (2 + u * 7), -36 - u * (74 - m * 13 + h * 12)]; })); ink(GOLD, 0.75 - m * 0.18, 1.4); } for (let n = 0; n < 9; n++) { const u = (now * 0.22 + RND[n + h * 9]) % 1; ell(30 + (RND[n + 30 + h * 9] - 0.3) * 70 * u, -38 - u * 80, 1.7, 1.7); fill(`rgba(${GOLD},${0.9 * (1 - u)})`); } })); // 牛角号：声音是几缕散开的气（以前是一叠弧，像 Wi-Fi）
      for (const [x, y] of [[214, 104], [190, 122]]) { ell(x, y, 17, 17); fill('#a8752e'); ink(GOLD, 1, 1.6); ring(x, y, 10, GOLD, 0.8, 1); ell(x, y, 4, 4); fill(`rgba(${GOLD},1)`); for (let n = 0; n < 3; n++) { const q = (now * 0.9 + n / 3 + x) % 1; ring(x, y, 18 + q * 28, GOLD, 0.6 * (1 - q), 1); } }
    },
    car({ s, now }) { sky(0.4); dawn(0.7); hills(170, L, R, 0.9); ground(214, '#231f2e'); const t = ramp(s, 0, 2.6), x = lerp(-120, 146, t); chariot(x, 236, 1.24, t < 0.99 ? now * 8 : Math.sin(now) * 0.14, now); const b = ramp(s, 2.8, 4); if (b > 0.02) { shell(x - 6, 150, 0.36, -0.5, SILVER, b); shell(x + 42, 160, 0.36, -0.4, SILVER, b); waves(x + 16, 140, -0.5, now, GOLD, b, 240); waves(x + 64, 150, -0.4, now, KRISHNA, b, 230); } },
    bow({ s, now, p, B }) {
      sky(0.5); dawn(B.burn ? 0.2 : 0.55); hills(196, L, R, 0.8); ground(208, '#231f2e'); host(1, 0.55, now, RED, 214, 5); const sl = p.slip, j = B.burn ? Math.sin(now * 21) * 1.6 : 0;
      if (B.burn) { const w = g.createRadialGradient(120, 150, 6, 120, 150, 130); w.addColorStop(0, 'rgba(230,110,60,0.5)'); w.addColorStop(1, 'rgba(230,110,60,0)'); g.fillStyle = w; g.fillRect(-20, 10, 280, 280); for (let n = 0; n < 24; n++) { const a = (n / 24) * TAU + now * 0.2, l = 19 + 8 * Math.abs(Math.sin(now * 3 + n * 1.7)); seg(120 + Math.cos(a) * 14, 150 + Math.sin(a) * 14, 120 + Math.cos(a) * l, 150 + Math.sin(a) * l, '240,140,74', 0.9, 1.4); } for (let n = 0; n < 5; n++) { g.beginPath(); g.arc(120, 86, 12 + n * 7, now * (1.3 - n * 0.16) + n, now * (1.3 - n * 0.16) + n + 4.2); ink(GOLD, 0.7 - n * 0.11, 1.2); } } // 天旋地转
      gandiva(lerp(178, 214, sl), lerp(lerp(160, 128, p.up), 226, sl * sl), 1.06, lerp(lerp(0.5, -0.12, p.up), 1.42, sl), p.draw * (1 - sl), { arrow: sl < 0.3 ? 1 : 0 }); if (sl > 0.3) arrow(150, lerp(150, 238, sl), 0.15 + sl * 0.1, 1.2); arjuna(120 + j, lerp(150, 158, sl), 1, 9.5); for (let n = 0; n < 3; n++) ring(120 + j, 152, 18 + n * 8, GOLD, 0.55 - n * 0.15, 1);
    },
    between({ s, now, p, B, half }) {
      // 站在两军中间那条空地上：左右都是人，一直排到天边
      push(p.z, 285, 196, 1.6); sky(0.35); dawn(0.75); const V = [200, 122]; hills(V[1] + 2, L, R, 0.7); g.fillStyle = '#2a2430'; g.fillRect(L, V[1], R - L, 600); for (let n = 1; n < 15; n++) seg(L, V[1] + n * n * 0.9, R, V[1] + n * n * 0.9, GOLD, 0.16, 0.7); for (const e of [-1, 1]) seg(200 + e * 5, V[1], 200 + e * 150, 320, GOLD, 0.6, 1.2);
      for (let r = 12; r >= 0; r--) { const d = 5 + (12 - r) ** 1.72 * 2.1, y = V[1] + d, z = 0.22 + d / 92; for (const e of [-1, 1]) for (let n = 0; n < 11; n++) { const x = 200 + e * (d * 0.95 + 9 + n * (10 + z * 12)); if (Math.abs(x - 200) > half + 16) break; const k = e > 0 ? RED : LAMP, kin = cl(p.kin * 2 - RND[(r * 11 + n) % 300]); if ((r + n) % 3 === 0) flag(x, y, 26 * z + 6, k, now + n, 0, z * 1.15); else seg(x + 3 * z, y + 2, x + 3 * z - e * 2, y - 19 * z, PALE, 0.65, 0.9); light(x, y, 1.5 + z * 2.4, k, 1 - kin * 0.55); if (kin > 0.05) light(x, y, 1.3 + z * 2.1, GOLD, kin * 0.95); } }
      const t = p.in, cy = lerp(312, 218, t), k = lerp(1.25, 0.86, t); // 战车从背后看：伞盖、旗、两个轮子
      at(200, cy, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { g.beginPath(); g.ellipse(e * 33, -13, 5, 16, 0, 0, TAU); fill('#3a2a28'); ink(GOLD, 1, 1.8); seg(e * 33, -28, e * 33, 2, GOLD, 0.8, 1); } g.beginPath(); g.moveTo(-28, -12); g.lineTo(28, -12); g.lineTo(32, -36); g.quadraticCurveTo(0, -44, -32, -36); g.closePath(); fill('#5a3140'); ink(GOLD, 1, 1.6); for (let n = -3; n <= 3; n++) { ell(n * 8, -25, 2.6, 2.6); ink(GOLD, 0.95, 0.9); } for (const e of [-1, 1]) seg(e * 27, -37, e * 27, -76, GOLD, 1, 1.9); for (const e of [-1.5, -0.5, 0.5, 1.5]) { ell(e * 11, -58, 4, 6); fill('#aab8dc'); ink(SILVER, 0.95, 0.9); seg(e * 11 - 2, -64, e * 11 - 3, -68, SILVER, 0.95, 1.2); seg(e * 11 + 2, -64, e * 11 + 3, -68, SILVER, 0.95, 1.2); } g.beginPath(); g.moveTo(-38, -73); g.quadraticCurveTo(0, -106, 38, -73); g.closePath(); fill('#7a4a2c'); ink(GOLD, 1, 1.6); for (let n = 0; n < 11; n++) { ell(-35 + n * 7, -70, 1.7, 2); fill(`rgba(${GOLD},1)`); } flag(0, -90, 34, '236,190,110', now, 1, 1.4); });
      arjuna(192, cy - 49 * k, 1, 5.6); krishna(212, cy - 47 * k, 1, 5.2); if (B.show) for (let n = 0; n < 9; n++) { const a = -0.55 + n * 0.13, l = ramp(s, 0.4 + n * 0.1, 2.4 + n * 0.1) * 150; seg(222, cy - 47 * k, 222 + Math.cos(a) * l, cy - 47 * k + Math.sin(a) * l, KRISHNA, 0.4, 1.1); }
      if (B.ties) for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, r = 2 + (n % 5) * 2, d = 5 + (12 - r) ** 1.72 * 2.1, z = 0.22 + d / 92, x = 200 + e * (d * 0.95 + 9 + (n % 3) * (10 + z * 12)); dots(192, cy - 49 * k, x, V[1] + d, ramp(s, 0.4 + n * 0.3, 1.9 + n * 0.3), GOLD, 16 + (n % 4) * 9); } // 每一个都连着他
    },
    shake({ s, now }) {
      sky(0.6); dawn(0.15); hills(206, L, R, 0.6); ground(216, '#1c1b2c'); const j = Math.sin(now * 23) * 2.6, h = Math.cos(now * 19) * 1.8; for (let n = 0; n < 40; n++) { const a = (n / 40) * TAU, l = 40 + 7 * Math.sin(now * 13 + n * 2); g.beginPath(); g.moveTo(200 + j + Math.cos(a) * 23, 140 + h + Math.sin(a) * 23); g.quadraticCurveTo(200 + j + Math.cos(a + 0.1) * 32, 140 + h + Math.sin(a + 0.1) * 32, 200 + j + Math.cos(a) * l, 140 + h + Math.sin(a) * l); ink(GOLD, 0.85, 1.2); } // 汗毛直竖
      for (let n = 0; n < 5; n++) { g.beginPath(); for (let q = 0; q <= 40; q++) { const a = (q / 40) * TAU, r = 58 + n * 15 + Math.sin(a * 9 + now * 11 + n) * 3.4; q ? g.lineTo(200 + Math.cos(a) * r, 140 + Math.sin(a) * r * 0.9) : g.moveTo(200 + r, 140); } ink(n % 2 ? PALE : GOLD, 0.6 - n * 0.09, 1); } arjuna(200 + j, 140 + h, 1, 11); krishna(286, 188, 0.95, 7); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) light(200 + e * (112 + n * 17), 228 + (n % 3) * 7, 3, n % 2 ? GOLD : e < 0 ? LAMP : RED, 0.85);
    },
    crown({ s, now, p }) {
      sky(0.8); hills(210, L, R, 0.6); ground(220); const dim = 1 - 0.62 * ramp(s, 1.4, 4.4) * (p.them > 0.5 ? 0 : 1) - (p.them > 0.5 ? 0.62 : 0); g.globalAlpha = dim;
      g.beginPath(); g.rect(152, 176, 96, 34); fill('#22304f'); ink(GOLD, 1, 1.4); for (let n = 0; n < 8; n++) seg(158 + n * 12, 178, 158 + n * 12, 208, GOLD, 0.4, 0.7); g.beginPath(); g.moveTo(144, 176); g.quadraticCurveTo(200, 160, 256, 176); g.quadraticCurveTo(200, 186, 144, 176); fill('#7a3040'); ink(GOLD, 1, 1.4); for (const e of [-1, 1]) { ell(200 + e * 58, 178, 3.6, 5); fill(`rgba(${GOLD},1)`); }
      // 王权：一道窄窄的金环，浮在垫子上方（不画尖冠；贴着垫子像一面鼓）
      { const band = (a, b) => { g.beginPath(); g.ellipse(200, 138, 40, 9, 0, a, b); if (b > Math.PI + 0.1) return; g.ellipse(200, 145, 40, 9, 0, b, a, true); g.closePath(); }; band(Math.PI, TAU); ink(GOLD, 0.8, 3); band(0, Math.PI); fill('#a87c34'); ink(GOLD, 1, 1.8); for (let n = 1; n < 10; n++) { const q = (n / 10) * Math.PI; ell(200 + Math.cos(q) * 40, 141.5 + Math.sin(q) * 9, 1.2, 1.2); fill('#ffe9b8'); } }
      if (p.them < 0.5) for (let n = 0; n < 20; n++) { const a = Math.PI * (1.04 + (n / 19) * 0.92); seg(200 + Math.cos(a) * 62, 158 + Math.sin(a) * 40, 200 + Math.cos(a) * (n % 2 ? 74 : 86), 158 + Math.sin(a) * (n % 2 ? 52 : 64), GOLD, 0.7, 1.1); } g.globalAlpha = 1;
      const ax = p.them > 0.5 ? 66 : lerp(110, 66, ramp(s, 1, 4)); arjuna(ax, 208, 1, 6.4); if (p.them > 0.02) for (let n = 0; n < 16; n++) { const t = cl(p.them * 1.8 - n * 0.05), a = Math.PI * (1.04 + (n / 15) * 0.92), x = 200 + Math.cos(a) * 128, y = 178 + Math.sin(a) * 118; light(x, y, 4, n % 2 ? RED : LAMP, t); dots(200 + Math.cos(a) * 60, 150 + Math.sin(a) * 50, x, y, t * 0.9, GOLD, 0); const w = ramp(s, 3 + n * 0.08, 4.6 + n * 0.08); if (w > 0) arrow(x + Math.cos(a) * 27, y + Math.sin(a) * 27, a + Math.PI, 0.5, w, RED); } // 要分给的人，都站在箭头前
    },
    aim({ s, now, B }) {
      sky(0.45); dawn(0.35); hills(204, L, R, 0.7); ground(214, '#231f2e'); if (B.back) { // 箭那头，站着自己人
        const pull = 0.4 + 0.5 * ramp(s, 0.2, 1.6) - 0.9 * ramp(s, 2.6, 4.4); gandiva(120, 142, 0.94, 0, cl(pull)); arjuna(74, 146, 1, 8); for (let n = 0; n < 13; n++) { const x = 270 + (n % 5) * 25 + (n > 4 ? 12 : 0), y = 116 + Math.floor(n / 5) * 32; light(x, y, 5, n % 2 ? RED : LAMP, 1); light(x, y, 4, GOLD, 0.3 + 0.6 * ramp(s, 1.2, 3)); ring(x, y, 10, GOLD, 0.6 * ramp(s, 1.2, 3), 1); } return; }
      arjuna(116, 156, 1, 9); for (let n = 0; n < 4; n++) ring(116, 156, 18 + n * 8, GOLD, 0.6 - n * 0.13, 1); at(118, 218, 0, () => gandiva(0, 6, 0.62, Math.PI / 2, 0, { arrow: 0 })); for (let n = 0; n < 9; n++) { const y = 82 + n * 17, t = ramp(s, 0.2 + n * 0.1, 1.6 + n * 0.1); arrow(lerp(470, 226 + Math.abs(n - 4) * 9, t) + Math.sin(now * 2 + n) * 1.6, y, Math.atan2(156 - y, -120), 1, 1, RED); light(352 + Math.abs(n - 4) * 6, y, 4.2, RED, 1); } // 他们的箭都对着他，他的弓放在地上
    },
    tree({ s, now, p }) {
      const f = p.fall, seenFall = f > 0.02 ? ramp(s, 0.4, 5.4) : 0; sky(0.85 - 0.3 * f); hills(206, L, R, 0.6); ground(214, '#1c1b2c'); const c = seenFall > 0.5 ? '176,140,92' : JADE;
      // 一棵家族树：枝上每一点都是一个人，根底下是祖先
      const limb = (x, y, a, len, d) => { const w = a + Math.sin(now * 0.7 + d + x * 0.05) * 0.015, x1 = x + Math.cos(w) * len, y1 = y + Math.sin(w) * len + seenFall * d * d * 0.7; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x1) / 2 + Math.sin(d * 2) * 4, (y + y1) / 2, x1, y1); ink(GOLD, 0.95 - seenFall * 0.35, Math.max(0.9, 7 - d * 1.35)); if (d < 5) { limb(x1, y1, a - 0.44 + d * 0.02, len * 0.76, d + 1); limb(x1, y1, a + 0.42 - d * 0.015, len * 0.74, d + 1); } else { const n = Math.abs(Math.round(x1 * 7 + y1 * 3)) % 97, q = cl((seenFall * 1.5 - RND[n] * 0.9) * 2), yy = lerp(y1, 220 + RND[n + 90] * 22, q * q); light(x1 + Math.sin(q * 5) * 7 * q, yy, 2.3, n % 2 ? RED : LAMP, 1 - 0.75 * q); if (q > 0.95) ring(x1, yy, 4, PALE, 0.4, 0.7); } }; limb(200, 214, -Math.PI / 2, 47, 0);
      for (let n = 0; n < 7; n++) { const x = 200 + (n - 3) * 25; g.beginPath(); g.moveTo(200 + (n - 3) * 3, 214); g.bezierCurveTo(200 + (n - 3) * 10, 226, x, 230, x + (n - 3) * 5, 254); ink(GOLD, 0.8 - seenFall * 0.4, 2); light(x + (n - 3) * 5, 246 + seenFall * 12, 3, SILVER, 0.75 - seenFall * 0.6); }
      // 供祖先的饭团和一碗水，慢慢空了
      for (const [x, k] of [[52, 1], [350, 0]]) { g.beginPath(); g.moveTo(x - 23, 200); g.quadraticCurveTo(x, 226, x + 23, 200); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.4); const e = 1 - seenFall; if (k) { for (let n = 0; n < 5; n++) { ell(x - 12 + (n % 3) * 12, 196 - Math.floor(n / 3) * 8, 6.6 * e, 6 * e); fill(`rgba(236,230,214,${e})`); ink(GOLD, e, 0.8); } } else { ell(x, 200, 21, 4); fill(`rgba(90,150,210,${0.75 * e})`); ink(LAMP, 0.4 + 0.5 * e, 0.9); } } if (!f) arjuna(116, 206, 1, 6);
    },
    bare({ s, now }) {
      sky(0.5); dawn(0.4); hills(150, L, R, 0.8); ground(162, '#231f2e'); const w = g.createRadialGradient(200, 196, 6, 200, 196, 120); w.addColorStop(0, `rgba(${GOLD},0.35)`); w.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = w; g.fillRect(70, 70, 260, 240); const t = ramp(s, 0.4, 3.4); for (let n = 0; n < 22; n++) { const a = Math.PI * (1.02 + (n / 21) * 0.96), r = lerp(260, 116, t), x = 200 + Math.cos(a) * r * 1.25, y = 206 + Math.sin(a) * r * 0.62; light(x, y, 4, RED, 1); arrow(x + (200 - x) * 0.24, y + (198 - y) * 0.24, Math.atan2(198 - y, 200 - x), 0.6, 0.95, RED); } arjuna(200, 200, 1, 9); for (let n = 0; n < 3; n++) { ell(200, 202, 19 + n * 9, 8 + n * 4); ink(GOLD, 0.7 - n * 0.2, 1); } // 空着手，一个人
    },
    fall({ s, now, p }) {
      const k = p.word; sky(0.5); dawn(0.3 + 0.35 * k); hills(120, L, R, 0.8); ground(132, '#231f2e'); for (const e of [-1, 1]) for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) light(200 + e * (120 + n * 17 + r * 8), 142 + r * 11, 2.3, e < 0 ? LAMP : RED, 0.65);
      cockpit();
      const d = p.down, x = 150, y = lerp(150, 224, d * d); const t = k > 0.02 ? 1 : ramp(s, 0.2, 2); gandiva(lerp(190, 232, t), lerp(140, 246, t * t), 0.78, lerp(-0.1, Math.PI / 2 + 0.08, t), 0, { arrow: 0 }); for (let n = 0; n < 3; n++) arrow(lerp(180, 262 + n * 14, t), lerp(150, 220 + n * 7, t * t), 0.2 + n * 0.32, 0.9); 
      arjuna(x, y, lerp(1, 0.62 + 0.3 * k, d), 9); for (let n = 0; n < 7; n++) { const q = (now * 0.2 + n / 7) % 1; seg(x - 18 + n * 6, y - 46 + q * 34, x - 18 + n * 6, y - 38 + q * 34, PALE, d * (1 - k) * 0.6 * Math.sin(Math.PI * q), 1.2); }
      krishna(276, 178, 1, 9 + 2 * k); if (k > 0.02) { for (let n = 0; n < 7; n++) ring(276, 178, 20 + n * 13 + ((now * 6) % 13), KRISHNA, k * (0.8 - n * 0.11), 1.3); for (let n = 0; n < 13; n++) { const u = ramp(s, 0.8 + n * 0.16, 2.4 + n * 0.16); ell(lerp(262, x + 12, (n / 13) * u), lerp(182, y - 6, (n / 13) * u) - Math.sin((n / 13) * Math.PI) * 22, 1.9, 1.9); fill(`rgba(${KRISHNA},${0.95 * u})`); } } // 他转过身来，要开口了
    },
  };
};
const JADE = '142,200,170';

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
