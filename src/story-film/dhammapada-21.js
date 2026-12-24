// 《法句经》第 21 品（杂品）：一首一件事。小灯和日出、漏水的罐子、吓人的谜（倒下的都是影子，不画杀人）、六夜醒着的弟子、奔走的路、雪山和夜里的箭。
// 光照第 1、19 品：蓝白 = 还没说好坏的心，红 = 怨恨与漏，金 = 清净；佛不画，只有菩提树下一座放光的空座。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, MIST, ORA, RED, RND, WHITE, curve, dharma, mod, part } from './dhammapada-19.js';

export const BEATS = [
  { at: '就会放下这点小快乐', set: 'joy', dur: 7.5, p: {} },
  { at: '靠给别人加痛苦', set: 'tangle', dur: 7.5, p: {} },
  { at: '该做的事扔在一边', set: 'leak', dur: 7, p: { drip: 1 } },
  { at: '始终用心专注在身体上', set: 'leak', dur: 7, p: { drip: 1, mend: 0.5 } },
  { at: '这些有正念', set: 'leak', dur: 7, p: { drip: 1, mend: 1 } },
  { at: '杀了母亲和父亲', set: 'riddle', dur: 7.5, p: { down: 1 } },
  { at: '古代的注释这样解谜', set: 'answer', dur: 8, p: {} },
  { at: '第二首又加上一样', set: 'tiger', dur: 7.5, p: {} },
  { at: '心常常念着佛', set: 'seat', dur: 7.5, p: {} },
  { at: '心常常念着法', set: 'teach', dur: 7.5, p: {} },
  { at: '心常常念着僧团', set: 'sangha', dur: 7, p: {} },
  { at: '常常专注在身体上', set: 'breath', dur: 7.5, p: {} },
  { at: '心都喜欢不伤害', set: 'gentle', dur: 7.5, p: {} },
  { at: '心都喜欢修习', set: 'sit', dur: 7.5, p: {} },
  { at: '出家难，过得快乐难', set: 'hard', dur: 7, p: {} },
  { at: '和合不来的人', set: 'clash', dur: 6.5, p: {} },
  { at: '在生死路上奔走', set: 'chase', dur: 8, p: {} },
  { at: '到哪里都受人敬重', set: 'honor', dur: 7, p: {} },
  { at: '好人远远就看得见', set: 'snow', dur: 7, p: {} },
  { at: '坏人在这里也看不见', set: 'dark', dur: 6.5, p: {} },
  { at: '一个人坐，一个人睡', set: 'alone', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { leak: { drip: 0, mend: 0 }, riddle: { down: 0 } });

const sets = (K) => {
  const { g, at, bale, clouds, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const D = dharma(K), { air, arrow, bird, bowl, box, deer, dim, flames, folk, glow, ground, hut, lamp, mind, murk, night, bow, poly, pot, prints, rays, road, robe, say, sh, sun, tree, tufts } = D;
  /** 王的宝盖：一根柄，圆顶，垂一圈珠子 */
  const parasol = (x, y, k, c = '#5a3c74', line = '190,150,226', now = 0) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -74, GOLD, 1, 2.4); sh([[-38, -66], [-20, -82, 0, -82], [20, -82, 38, -66]], c, line, 1, 1.5); box(-38, -66, 76, 5, c, line, 1, 1); for (let n = 0; n < 9; n++) { ell(-32 + n * 8, -57 + Math.sin(now * 2 + n), 2, 2.6); fill(`rgba(${GOLD},1)`); } ell(0, -85, 2.6, 3); fill(`rgba(${GOLD},1)`); });
  /** 古印度的城：土墙木栅，墙后是长筒拱草顶的木楼，高低不一 */
  const town = (x, y, k, now, lit = 1) => at(x, y, 0, () => { g.scale(k, k); for (const [u, w, h] of [[34, 62, 66], [-46, 70, 50], [74, 34, 44]]) { box(u - w / 2, -h, w, h, '#1c2846', PALE, 0.95, 1.2); for (let n = 1; n < 6; n++) seg(u - w / 2 + (n * w) / 6, -h, u - w / 2 + (n * w) / 6, -h + 12, PALE, 0.5, 0.8); sh([[u - w / 2 - 6, -h], [u - w / 2 - 5, -h - 13, u - w / 2 + 7, -h - 16], [u + w / 2 - 7, -h - 16], [u + w / 2 + 5, -h - 13, u + w / 2 + 6, -h]], '#4a432f', '226,196,130', 1, 1.2); for (let n = 1; n < 9; n++) seg(u - w / 2 + (n * w) / 9, -h - 15, u - w / 2 + (n * w) / 9, -h - 2, '226,196,130', 0.4, 0.7); for (const q of [-0.2, 0.24]) box(u + q * w - 3, -h + 15, 6, 8, `rgba(${ORA},${0.8 * lit})`, null); } box(-96, -26, 196, 26, '#141d38', PALE, 0.9, 1.1); for (let n = 0; n < 25; n++) seg(-93 + n * 8, 0, -93 + n * 8, -30 - (n % 3), '190,160,112', 0.8, 1.7); for (const v of [-20, -8]) seg(-96, v, 100, v, '190,160,112', 0.8, 1.3); box(-12, -34, 24, 34, '#070b18', ORA, 1, 1.4); });
  /** 弟子的夜：月亮从左到右走完，天亮；心一直醒着。k 从夜到晨 */
  const watch = (s, now, gy, to = 6.6) => { const k = ramp(s, 0, to); air(0.5 * k * k); if (k < 0.75) moon(lerp(60, 330, k), 128 - Math.sin(Math.PI * (0.16 + k * 0.84)) * 86, 1 - ramp(k, 0.5, 0.75)); if (k > 0.6) sun(344, lerp(gy + 4, gy - 42, ramp(k, 0.6, 1)), 14, now, ramp(k, 0.6, 0.85)); hills(gy - 1, L, R, 0.9); ground(gy, '#142040'); return k; };
  const mat = (x, y, w = 24) => { ell(x, y, w, w * 0.24); fill('#5a4030'); ink(ORA, 1, 1.2); ell(x, y, w * 0.66, w * 0.15); ink(ORA, 0.5, 0.8); };
  return {
    // 手里护着一盏小灯，看见天边的大光，就把小灯放下
    joy({ s, now }) {
      const k = ramp(s, 2.4, 7), put = ramp(s, 2, 3.4); air(0.12 + 0.5 * k); sun(290, lerp(206, 118, k), lerp(17, 27, k), now, k); hills(190, L, R, 0.9); ground(192, '#16213f'); tufts(206, 70, 30); tree(-40, 200, 1, now); const x = lerp(104, 172, ramp(s, 3, 6.6)), y = 210; lamp(lerp(116, 108, put), lerp(212, 246, put), 1, now, 1 - 0.45 * k); prints(118, x - 8, 224, GOLD, 0.85 * k); glow(x, y, 80, 60, GOLD, 0.45 * k); mind(x, y, lerp(7.5, 9.5, k), now, { gold: k });
    },
    // 他把刺扔过去换来一点甜，扔出去的绳子一圈圈缠回自己身上
    tangle({ s, now }) {
      night(218); tufts(232, 40, 24, 9); const X = 142, Y = 178, k = ramp(s, 0.5, 6.5), F = [[300, 190], [342, 214], [282, 232]]; bowl(96, 228, 0.8, 0.8); F.forEach(([x, y], n) => { folk(x, y, 6, LAMP, 0.85); for (let m = 0; m < 4; m++) { const t = mod(now * 0.45 + m / 4 + n * 0.1, 1), u = lerp(X + 12, x - 8, t), v = lerp(Y, y, t) - Math.sin(Math.PI * t) * 26; at(u, v, Math.atan2(y - Y, x - X), () => { seg(-9, 0, 4, 0, RED, Math.sin(Math.PI * t), 1.8); path([[1, -3], [7, 0], [1, 3]]); ink(RED, Math.sin(Math.PI * t), 1.6); }); } const P = curve(x, y, (x + X) / 2, y + 36, X, Y + 10); path(part(P, k * 1.6 - n * 0.2)); ink(RED, 0.9, 2.2); });
      for (let n = 0; n < 11; n++) { const on = cl(k * 13 - 1.5 - n), P = []; if (on <= 0) continue; for (let t = 0; t <= TAU * on; t += 0.2) { const a = n * 0.55, u = Math.cos(t) * (15 + n * 1.7), v = Math.sin(t) * (8 + (n % 4) * 3); P.push([X + u * Math.cos(a) - v * Math.sin(a), Y + u * Math.sin(a) + v * Math.cos(a)]); } path(P); ink(RED, 0.95, 1.9); } glow(X, Y, 90, 80, RED, 0.5); mind(X, Y, 8, now, { red: 0.75 });
    },
    // 心像一只水罐：裂缝往外渗；一条一条补上，就不漏了
    leak({ s, now, p, B }) {
      const m = p.mend, X = 200, Y = 224, k = 3.3; night(226); hut(20, 226, 1, ORA, now); tufts(244, 34, 22, 61); glow(X, 160, 120, 110, GOLD, 0.45 * ramp(m, 0.6, 1)); at(X, Y, 0, () => { g.scale(k, k); pot(0, 0, 1, { c: '#4a3440', lw: 0.6 }); });
      const C = [[[162, 150], [172, 166], [160, 182], [170, 200]], [[236, 138], [224, 154], [238, 170], [230, 184]], [[196, 168], [206, 184], [196, 200], [204, 214]], [[184, 122], [178, 138], [186, 150], [180, 162]]];
      C.forEach((P, n) => { const f = cl(m * 4 - n), on = p.drip * (1 - f); path(P); ink('14,8,18', 1, 4); path(P); ink(MIST, on, 1.8); const [x, y] = P.at(-1); if (on > 0.02) for (let q = 0; q < 6; q++) { const t = mod(now * 0.55 + q / 6 + n * 0.2, 1); ell(x + Math.sin(q + n) * 3, y + t * (242 - y), 2.6, 4); fill(`rgba(${MIST},${0.95 * on * (1 - t * 0.4)})`); } if (f > 0) { path(part(P, f)); ink('168,122,78', 1, 6.5); path(part(P, f)); ink('112,76,50', 1, 1); P.forEach(([u, v], q) => q / 4 < f && (ell(u, v, 5, 4.4), fill('rgba(168,122,78,1)'))); } });
      const w = p.drip * (1 - ramp(m, 0.7, 1)); ell(X, 246, 104 * (B.p.mend ? w : w * ramp(s, 0, 5)), 13 * w); fill(`rgba(70,58,92,${0.9 * w})`); ink(MIST, 0.9 * w, 1.4); 
      if (!B.p.mend) { at(338, 236, 1.9, () => bowl(0, 0, 0.9, 0)); dim(0.8, () => lamp(296, 246, 0.9, now, 0)); mind(300 + Math.sin(now * 1.3) * 30, 90 + Math.cos(now * 1.9) * 18, 7, now, { red: 0.6 }); } else { const n = Math.min(3, Math.floor(m * 4)), [x, y] = C[n][1], t = ramp(m, 0.95, 1); mind(lerp(x + (x < X ? -26 : 26), X, t), lerp(y, 88, t), lerp(7.5, 10, m), now, { gold: 0.4 + 0.6 * m }); rays(X, 88, 16, 27, now, t); }
    },
    // 两团拴住他的黑雾、两顶宝盖、一座城：雾散绳断，伞倒城塌，他走过去
    riddle({ s, now, p }) {
      night(206); const k = ramp(s, 0.8, 6.4), f = (n) => ease(cl(k * 2.3 - n * 0.32)), fallen = (x, n, dir, fn) => { const q = f(n); at(x, 212, dir * q * q * 1.45, () => dim(1 - 0.62 * q, fn)); if (q > 0.7) for (let m = 0; m < 6; m++) glow(x + dir * (14 + m * 14), 212, 20, 10 * (1 - q) + 4, MIST, 0.4); };
      const q4 = f(4); at(292, 208, 0, () => { g.save(); g.beginPath(); g.rect(-150, -150, 300, 152); g.clip(); at(0, q4 * 74, q4 * 0.07, () => town(0, 0, 0.86, now, 1 - q4)); g.restore(); }); for (let n = 0; n < 12; n++) glow(218 + n * 13, 206 - (n % 3) * 7, 26, 15, MIST, 0.55 * Math.sin(Math.PI * cl(q4 * 0.86)));
      road(222, 34, GOLD, 0.9); const x = lerp(40, 338, ramp(s, 0.2, 7.2)); [[62, 120], [112, 92]].forEach(([u, v], n) => { const q = f(n), a = 1 - ramp(q, 0.35, 1), cut = ramp(q, 0.1, 0.35); murk(u - q * 20, v - q * 12, 25 + q * 14, now + n * 2, a); // 两团黑雾，各用一根绳拴着他
        const P = curve(u, v + 14, (u + x) / 2, 206, x, 226, 24); if (cut <= 0) { path(P); ink(RED, 0.95, 2.6); } else { path(P.slice(0, 11).map(([m, w], h) => [m, w + (h / 10) ** 2 * cut * 22])); ink(RED, 0.95 * a, 2.4); path(P.slice(15).map(([m, w], h) => [m, w + ((9 - h) / 9) ** 2 * cut * 16])); ink(RED, 0.95 * a, 2.4); } }); fallen(132, 2, -1, () => parasol(0, 0, 0.95, undefined, undefined, now)); fallen(180, 3, -1, () => parasol(0, 0, 1.08, undefined, undefined, now)); prints(-420, x - 12, 232, GOLD, 0.9); glow(x, 230, 90, 60, GOLD, 0.55); mind(x, 230, 9.5, now, { gold: 1 });
    },
    // 谜底：影子化开，里面是他自己心里的几样东西，都用红绳连着他；绳子一根根断
    answer({ s, now }) {
      night(222); const X = 200, Y = 186, xs = [[52, 104], [136, 66], [264, 66], [348, 104]], on = (n) => ramp(s, 0.2 + n * 0.5, 1.4 + n * 0.5), cut = (n) => ramp(s, 3.4 + n * 0.8, 4.2 + n * 0.8), all = ramp(s, 6.4, 7.8);
      xs.forEach(([x, y], n) => { const a = on(n) * (1 - 0.5 * cut(n)), c = cut(n), dy = c * 40, rx = x; glow(rx, y, 48, 44, RED, 0.45 * a); 
        path(c < 0.5 ? curve(X, Y - 8, (X + x) / 2, (Y + y) / 2 + 26, x, y + 20) : curve(x, y + 20, x + 4, y + 40, x + (X - x) * 0.12, y + 62)); ink(RED, a, 2.4); if (c > 0.02) { path(curve(X, Y - 8, X + (x - X) * 0.12, Y + 4, X + (x - X) * 0.2, Y + 26)); ink(RED, 0.7 * (1 - c), 2); }
        dim(a, () => { if (n === 0) { bowl(x, y, 1, 0); for (let m = 0; m < 10; m++) { const r = m < 4 ? 0 : m < 7 ? 1 : 2, q = m - [0, 4, 7][r]; ell(x + (q - [1.5, 1, 1][r]) * 9, y - 12 - r * 8, 5.4, 5); fill('#b8743c'); ink('255,214,160', 1, 0.9); } } // 贪爱：堆得满出来的一碗
          if (n === 1) { box(x - 24, y + 6, 48, 9, '#3a2c34', RED, 1, 1.3); box(x - 16, y - 4, 32, 10, '#3a2c34', RED, 1, 1.3); light(x, y - 13, 7, RED, 1); for (let m = 0; m < 7; m++) { const t = Math.PI * (1.1 + m * 0.133); seg(x + Math.cos(t) * 12, y - 13 + Math.sin(t) * 12, x + Math.cos(t) * 21, y - 13 + Math.sin(t) * 21, RED, 1, 1.6); } } // 傲慢：把自己垫高
          if (n === 2) for (const e of [-1, 1]) { path(curve(x, y + 14, x + e * 4, y, x + e * 26, y - 16)); ink(RED, 1, 3); for (let m = 0; m < 3; m++) seg(x + e * (10 + m * 7), y - 2 - m * 6, x + e * (18 + m * 7), y - 1 - m * 6, RED, 0.8, 1.4); } // 两种看法，各偏一边
          if (n === 3) { town(x, y + 16, 0.36, now, 1); for (let m = 0; m < 3; m++) { const t = mod(now * 0.3 + m / 3, 1); ell(x + (m - 1) * 30 * (1 - t), y - 40 + t * 28, 3, 3); fill(`rgba(${ORA},${Math.sin(Math.PI * t)})`); } } }); }); // 感官的国
      glow(X, Y, 90 + 120 * all, 80 + 30 * all, GOLD, 0.35 + 0.25 * all); mind(X, Y, lerp(8, 11, all), now, { gold: 0.5 + 0.5 * all }); rays(X, Y, 18, 32, now, all);
    },
    tiger({ s, now }) {
      const k = ramp(s, 3, 6.4), X = 200, gy = 212; night(gy, 0.8); for (const x of [-250, 24, 388, 580]) tree(x, 216, 0.95, now, { c: '#16333a' }); tufts(226, 44, 26, 28); const come = ramp(s, 0, 2.4), tx = lerp(330, 262, come), z = 1.25;
      // 老虎：一身雾，走近了就散掉
      for (let n = 0; n < 14; n++) { const [q, w] = RND[n + 9]; glow(tx - 60 + q * 120 + k * (q - 0.5) * 120, 180 - w * 50 - k * 50 * w, 34 + k * 26, 24, MIST, 0.5 * Math.sin(Math.PI * cl(k * 0.9 + 0.05))); }
      dim(1 - k, () => at(tx, gy + 6, 0, () => { g.scale(-z, z); const st = Math.sin(now * 2.4) * 3 * (1 - come * 0.7); for (const [u, w] of [[-34, st], [-24, -st], [22, -st], [32, st]]) sh([[u - 6, -26], [u - 5 + w, -2], [u - 7 + w, 0], [u + 8 + w, 0], [u + 7 + w, -4], [u + 7, -26]], '#6a3a22', ORA, 1, 1.3);
        sh([[-42, -46], [-62, -52, -66, -34], [-68, -20, -78, -24 + Math.sin(now * 2) * 4]], null, ORA, 1, 5); sh([[-42, -46], [-62, -52, -66, -34], [-68, -20, -78, -24 + Math.sin(now * 2) * 4]], null, '106,58,34', 1, 2.6); sh([[-44, -30], [-50, -52, -28, -54], [0, -52, 26, -56], [42, -54, 40, -34], [30, -20, 0, -24], [-30, -18, -44, -30]], '#8a4e2a', ORA, 1, 1.6); g.save(); g.clip(); for (let n = 0; n < 11; n++) { g.beginPath(); g.moveTo(-42 + n * 8, -58); g.quadraticCurveTo(-36 + n * 8, -44, -43 + n * 8, -32); ink('20,12,18', 1, 2.6); } g.restore();
        sh([[28, -58], [30, -72, 46, -71], [60, -70, 62, -58], [68, -54, 66, -48], [58, -42, 46, -43], [28, -44, 28, -58]], '#8a4e2a', ORA, 1, 1.5); for (const u of [36, 50]) { ell(u, -71, 5, 5); fill('#8a4e2a'); ink(ORA, 1, 1.3); } for (const u of [38, 44, 50]) seg(u, -69, u + 1, -62, '20,12,18', 1, 2); for (const v of [-55, -50]) seg(30, v, 38, v + 1, '20,12,18', 1, 2); ell(55, -59, 1.7, 1.5); fill('#ffe29e'); seg(57, -48, 66, -49, '20,12,18', 1, 1.4); })); 
      const x = lerp(56, 316, ramp(s, 1.6, 7.2)), y = 236; prints(-420, x - 12, y + 6, GOLD, 0.9); glow(x, y, 90, 60, GOLD, 0.55); mind(x, y, 9.5, now, { gold: 1 });
    },
    // 念着佛：菩提树下的空座放着光，远处茅屋里的弟子都醒着
    seat({ s, now }) {
      watch(s, now, 196); tree(200, 202, 1.18, now); glow(200, 180, 130, 100, GOLD, 0.6); poly([[160, 190], [240, 190], [248, 206], [152, 206]], '#6d5a34', GOLD, 1, 1.6); box(148, 206, 104, 8, '#4d3f28', GOLD, 1, 1.2); for (let n = 0; n < 9; n++) sh([[156 + n * 10, 206], [161 + n * 10, 196, 166 + n * 10, 206]], '#8a7240', GOLD, 0.9, 0.9); rays(200, 176, 14, 30, now, 1, 22);
      for (let n = 0; n < 9; n++) { const x = 40 + n * 40, y = 240 + (n % 2) * 14, on = ramp(s, n * 0.35, 1.2 + n * 0.35); mat(x, y + 9, 13); path(part(curve(x, y - 6, lerp(x, 200, 0.4), 214, 200, 200), on)); ink(GOLD, 0.55, 1.1); mind(x, y, 5.6, now + n, { gold: 0.4 + 0.6 * on }); }
    },
    // 念着法：话从一个人传到下一个人，一盏一盏亮过去
    teach({ s, now }) {
      watch(s, now, 176); hut(-60, 178, 1.1, ORA, now); hut(460, 178, 1.1, ORA, now); const N = 7, k = ramp(s, 0.2, 6.6) * (N - 1); for (let n = 0; n < N; n++) { const x = 38 + n * 54, y = 222 + (n % 2 ? 20 : 0), on = n === 0 ? 1 : cl((k - n + 0.6) * 2), t = cl(k - n); mat(x, y + 12, 18); if (n < N - 1 && t > 0) { const x1 = 38 + (n + 1) * 54, y1 = 222 + (n % 2 ? 0 : 20), P = curve(x + 9, y - 3, (x + x1) / 2, Math.min(y, y1) - 32, x1 - 9, y1 - 3).map(([u, v], m) => [u, v + Math.sin(m * 1.1 - now * 5) * 1.8]); path(part(P, t)); ink(GOLD, 0.95, 2); } glow(x, y, 44, 40, GOLD, 0.45 * on); mind(x, y, lerp(6, 8.5, on), now + n, { gold: on }); }
    },
    sangha({ s, now }) {
      watch(s, now, 168); tree(52, 176, 0.9, now); tree(356, 176, 0.8, now); robe(120, 158, 116, 164, now, { wire: 14 }); robe(178, 216, 116, 164, now + 1, { wire: 14 }); robe(236, 274, 116, 164, now + 2, { wire: 14 }); for (const x of [106, 288]) seg(x, 108, x, 178, PALE, 0.9, 2.4);
      const C = [200, 226], N = 12, k = ramp(s, 0.2, 5.4), P = Array.from({ length: N }, (_, n) => { const a = (n / N) * TAU + 0.2, f = ease(cl(k * 1.6 - n * 0.05)); return [lerp(C[0] + Math.cos(a) * 330, C[0] + Math.cos(a) * 118, f), lerp(C[1] + Math.sin(a) * 60, C[1] + Math.sin(a) * 32, f)]; }); glow(...C, 170, 60, GOLD, 0.5 * k); path([...P, P[0]]); ink(GOLD, 0.7 * ramp(k, 0.8, 1), 1.4); P.forEach(([x, y], n) => { mat(x, y + 9, 13); mind(x, y, 6.4, now + n, { gold: 0.25 + 0.75 * k }); }); lamp(C[0] - 6, C[1] + 6, 1.1, now);
    },
    // 念着身体：经行的小路，一步一步；一呼一吸
    breath({ s, now }) {
      watch(s, now, 186); tree(20, 192, 0.95, now); tree(392, 192, 0.85, now); hut(306, 190, 1.05, ORA, now); road(222, 30, GOLD, 0.85); const x = lerp(76, 262, ramp(s, 0.3, 6.8)), y = 214, b = Math.sin(now * 1.5); for (let px = 70, n = 0; px < x - 6; px += 17, n++) { ell(px, 232 + (n % 2) * 9, 6, 2.8); fill(`rgba(${GOLD},1)`); }
      for (let n = 1; n < 4; n++) { const P = []; for (let m = 0; m <= 18; m++) { const d = 12 + m * 2.4 * (0.7 + 0.3 * b); P.push([x + d, y - 6 + (n - 2) * m * 0.42 + Math.sin(m * 0.42 + (b > 0 ? -1 : 1) * now * 3 + n) * 2]); } path(P); ink(LAMP, 0.85 - Math.abs(n - 2) * 0.18, 1.3); } glow(x, y, 70 + 18 * b, 58 + 14 * b, GOLD, 0.5); mind(x, y, 9 + 1.6 * b, now, { gold: 1 });
    },
    gentle({ s, now }) {
      watch(s, now, 190); tree(60, 196, 1.05, now); tree(420, 196, 0.8, now); tufts(204, 64, 28, 77); const X = 176, Y = 214; glow(X, Y, 170, 70, GOLD, 0.5); const k = ramp(s, 0.6, 5.4); deer(lerp(420, 262, k), 236, 1, k < 1 ? now * 5 : 0, k > 0.96 ? 0.6 : 0); deer(lerp(-90, 82, k), 256, 0.86, k < 1 ? now * 5 + 1 : 0); for (let n = 0; n < 3; n++) bird(lerp(80 + n * 130, 148 + n * 26, k), lerp(40, 190 + (n % 2) * 6, k), 0.72, k < 1 ? now * 10 + n : 0.4); 
      for (let n = 0; n < 16; n++) { const t = mod(now * 0.03 + n / 16, 1), [u, v] = curve(110, 272, 210, 232, 330, 268, 40)[Math.floor(t * 40)]; ell(u, v, 2.4, 1.6); ell(u + 3, v, 1.6, 1.3); fill(`rgba(${LAMP},0.95)`); } mat(X, Y + 12, 24); mind(X, Y, 9.5, now, { gold: 1 });
    },
    sit({ s, now }) {
      const k = watch(s, now, 200); poly([[L, 202], [-300, 150], [-180, 166], [-90, 92], [-20, 118], [40, 70], [96, 86], [150, 48], [206, 62], [262, 40], [318, 88], [380, 74], [470, 138], [600, 112], [R, 170], [R, 202]], '#1d2947', LAMP, 1, 1.6); for (let n = 0; n < 26; n++) { const [q, w, e] = RND[n + 31], x = 96 + q * 200, y = 116 + w * 74; if (Math.hypot((x - 200) / 1.1, y - 180) > 52 && y > 90) seg(x, y, x + 8 + e * 8, y + 6, PALE, 0.4, 0.9); } sh([[146, 202], [140, 172], [156, 146], [184, 132], [214, 137], [240, 150], [256, 176], [252, 202]], '#0a1022', PALE, 1, 1.4); glow(200, 176, 60 + 40 * k, 50 + 20 * k, GOLD, 0.65); mat(200, 200, 28); const w = 1 - ramp(s, 0.4, 5); for (let n = 0; n < 5; n++) { const P = []; for (let t = 0; t <= TAU + 0.01; t += 0.12) P.push([200 + Math.cos(t) * (15 + n * 6) + w * Math.sin(t * 5 + now * 3 + n) * 5, 182 + Math.sin(t) * (13 + n * 4) + w * Math.cos(t * 4 + now * 2.4) * 4]); path(P); ink(w > 0.5 ? LAMP : GOLD, (0.85 - n * 0.14) * lerp(0.35, 1, w), 1.2); } mind(200, 182, 9.5, now, { gold: 1 - w * 0.6 }); tufts(214, 54, 26, 13);
    },
    // 两边都难：左边山路陡，右边担子重
    hard({ s, now }) {
      night(224); const k = ramp(s, 0.4, 6.6); poly([[L, 226], [-60, 180], [20, 132], [80, 74], [120, 60], [150, 110], [176, 224]], '#1d2947', LAMP, 1, 1.5); const U = [[172, 222], [128, 196], [152, 168], [104, 146], [136, 118], [106, 92], [118, 66]]; for (const [c, w] of [['110,92,58', 7], [GOLD, 1.2]]) { g.beginPath(); g.moveTo(...U[0]); for (let n = 1; n < 6; n++) g.quadraticCurveTo(...U[n], (U[n][0] + U[n + 1][0]) / 2, (U[n][1] + U[n + 1][1]) / 2); g.lineTo(...U[6]); ink(c, 0.9, w); } const t = k * 3.4, i = Math.min(5, Math.floor(t)), x = lerp(lerp(U[i][0], U[i + 1][0], t - i), 128, 0.3), y = lerp(U[i][1], U[i + 1][1], t - i) - 9 + Math.abs(Math.sin(now * 3)) * 3; for (let n = 0; n < 6; n++) { const q = mod(now * 0.4 + n / 6, 1); ell(x - 6 - q * 16, y + 10 + q * q * 40, 2.4, 2); fill(`rgba(${PALE},${1 - q})`); } bowl(x + 1, y + 13, 0.36, 0); mind(x, y, 7, now, { gold: 0.35 });
      hut(330, 224, 1.3, ORA, now); hut(470, 224, 1.1, ORA, now); const X = lerp(218, 268, k), Y = 218 + 3 * Math.sin(now * 3); let h = 0; [[44, 18], [34, 15], [38, 16], [24, 12]].forEach(([w, d], n) => { const on = ramp(s, 0.4 + n * 1, 1.2 + n * 1); dim(on, () => bale(X + Math.sin(now * 2 + n) * n * 0.8, Y - 9 - h - (1 - on) * 24, w, d, 1)); h += d; }); for (let n = 0; n < 4; n++) folk(300 + n * 20, 240 + (n % 2) * 12, 3.6, LAMP); mind(X, Y, lerp(7.5, 6, k), now, { red: 0.35 }); for (const e of [-1, 1]) seg(X + e * 13, Y + 4, X + e * 19, Y + 9, LAMP, 0.8, 1.3);
    },
    clash({ s, now }) {
      const k = ramp(s, 0.4, 5); night(220); poly([[84, 118], [200, 58], [316, 118], [306, 130], [200, 76], [94, 130]], '#4a432f', '226,196,130', 1, 1.5); for (let n = 0; n < 24; n++) { const x = 92 + n * 9.4, y = 60 + Math.abs(x - 200) * 0.52; seg(x, y + 2, x + (x < 200 ? -4 : 4), y + 15, '226,196,130', 0.7, 1); } box(100, 126, 200, 94, '#0f1830', PALE, 0.9, 1.4); for (const x of [100, 292]) box(x, 126, 8, 94, '#2a3658', PALE, 1, 1.2); glow(200, 176, 110, 60, RED, 0.6 * k); lamp(192, 218, 0.9, now);
      const d = 54 - 6 * Math.sin(now * 3) * k, A = [200 - d, 180], B = [200 + d, 180]; for (const [x, y, e] of [[...A, 1], [...B, -1]]) { for (let n = 0; n < 5; n++) { const t = mod(now * 0.9 + n / 5, 1), u = x + e * (12 + t * 32); path([[u, y - 11 + n * 5], [u + e * 5, y - 15 + n * 5], [u + e * 9, y - 9 + n * 5], [u + e * 14, y - 13 + n * 5]]); ink(RED, k * Math.sin(Math.PI * t), 1.8); } flames(x, y, 9, 11 * k, k, now + e); mind(x, y, 8, now, { red: 0.8 * k }); } for (const x of [-120, 20, 400, 540]) hut(x, 222, 1, ORA, now); tufts(236, 40, 22);
    },
    // 一圈一圈的路，苦在后面追；最后他走出圈子，坐下来
    chase({ s, now }) {
      sky(1); hills(140, L, R, 0.8); ground(142); const C = [176, 206], rx = 126, ry = 46, stop = ramp(s, 4.6, 7); for (const [c, w] of [['96,84,70', 17], ['62,54,52', 13]]) { g.beginPath(); for (let t = 0; t <= TAU + 0.05; t += 0.1) g.lineTo(C[0] + Math.cos(t) * (rx + Math.sin(t * 5) * 6), C[1] + Math.sin(t) * (ry + Math.sin(t * 3 + 1) * 4)); ink(c, 0.85, w); } const a = -2.6 + Math.min(s, 5) * 2.02, on = (t, r = 0) => [C[0] + Math.cos(t) * (rx + r), C[1] + Math.sin(t) * (ry + r * 0.4)];
      for (let n = 0; n < 34; n++) { const [x, y] = on((n / 34) * TAU, n % 2 ? 6 : -6); ell(x, y, 4, 2, 0.4); fill(`rgba(${PALE},0.55)`); } { const [x, y] = on(a - 0.62), far = 1 - 0.35 * ramp(s, 5, 7); for (let n = 3; n > 0; n--) { const [u, v] = on(a - 0.62 - n * 0.2); glow(u, v - 10, 26 - n * 4, 18, '60,14,24', 0.7); } murk(x, y - 14, 26 * far, now, far); }
      const [px, py] = on(a), x = lerp(px, 346, stop), y = lerp(py - 6, 186, stop); tree(362, 194, 0.86, now); if (stop > 0.05) for (let n = 0; n < 5; n++) if (n / 5 < stop) { ell(lerp(px, 338, n / 5), lerp(py, 198, n / 5), 5, 2.4); fill(`rgba(${GOLD},0.95)`); } mat(346, 200, 20); glow(x, y, 80, 70, GOLD, 0.55 * stop); mind(x, y, lerp(7, 9.5, stop), now, { gold: stop });
    },
    honor({ s, now }) {
      night(188); town(-150, 190, 0.9, now); hut(50, 190, 1.15, ORA, now); town(200, 190, 0.8, now); hut(352, 190, 1.15, ORA, now); town(560, 190, 0.9, now); road(210, 44, GOLD, 0.95); const x = lerp(20, 330, ramp(s, 0.3, 6.8)); for (let n = 0; n < 40; n++) { const X = L + n * 31, top = n % 2, y = top ? 204 : 264, near = Math.exp(-((X - x) ** 2) / 2600), low = X < x ? 0.6 : near; folk(X, y + low * 5, 4.4, LAMP); if (X < x + 24) for (let m = 0; m < 3; m++) { ell(X + (m - 1) * 8, top ? 219 + m * 2 : 245 + m * 2, 2.6, 1.8); fill('#e9a08a'); ink('255,220,190', 1, 0.7); } } glow(x, 230, 110, 70, GOLD, 0.6); mind(x, 230, 10, now, { gold: 1 }); rays(x, 230, 16, 27, now, 1);
    },
    snow({ s, now }) {
      const k = ramp(s, 0.3, 5.5); air(0.35 * k); const M = [[L, 178], [-300, 120], [-230, 142], [-130, 74], [-60, 124], [10, 92], [56, 116], [118, 42], [146, 62], [198, 14], [242, 58], [268, 46], [326, 108], [372, 84], [430, 130], [510, 70], [590, 128], [690, 92], [R, 170]]; glow(200, 90, 330, 130, GOLD, 0.6 * k); path(M); g.lineTo(R, 300); g.lineTo(L, 300); g.closePath(); fill('#3b4d80'); g.save(); g.clip(); 
      M.forEach(([x, y], n) => { if (!n || n === M.length - 1 || M[n - 1][1] < y || M[n + 1][1] < y) return; const d = 58 - y * 0.18; sh([[x, y - 2], [x + 34, y + d], [x + 20, y + d - 12], [x + 8, y + d + 8], [x - 6, y + d - 10], [x - 20, y + d + 6], [x - 34, y + d - 4]], '#eef2ff', null); sh([[x, y - 2], [x + 34, y + d], [x + 20, y + d - 12], [x + 8, y + d + 8], [x, y + 20]], '#a9b8e2', null); seg(x, y, x + 6, y + 110, '20,30,62', 0.5, 1.4); }); g.fillStyle = `rgba(255,214,140,${0.3 * k})`; g.fillRect(L, 0, R - L, 200); g.restore(); path(M); ink(WHITE, 1, 1.6); ground(196, '#16213f'); hills(197, L, R, 1); for (const x of [-240, -70, 330, 500, 640]) hut(x, 200, 0.6, ORA, now); tufts(214, 60, 26);
      for (let n = 0; n < 6; n++) { const x = 60 + n * 52 + (n % 2) * 14, y = 238 + (n % 3) * 10; folk(x, y, 4.4, LAMP); }
    },
    dark({ s, now }) {
      sky(0.5); g.fillStyle = '#05070f'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, PALE, 0.18, 1); hut(332, 216, 0.95, ORA, now, 0.55); const t = ramp(s, 0.6, 3.4), k = ramp(s, 2.6, 5); bow(96, 186, 1, -0.1, 1 - ramp(s, 0.6, 0.9), s < 0.7 ? 1 : 0, 0.55 * (1 - 0.7 * k)); mind(66, 188, 8, now, { red: 0.9, a: 0.75 * (1 - 0.6 * k) });
      for (let n = 0; n < 3; n++) { const u = cl(t * 1.5 - n * 0.22), x = lerp(118, 300 - n * 62, u), y = 182 - Math.sin(u * Math.PI) * 34 + n * 12, a = 0.85 - 0.55 * k; if (u > 0) { dim(a, () => arrow(x, y, -0.32 * Math.cos(u * Math.PI * 0.6), 1, 1)); } } g.save(); g.setLineDash([3, 9]); path(curve(118, 184, 240, 112, 390, 184)); ink(PALE, 0.4 * k, 1.1); g.restore(); folk(196, 236, 4.6, LAMP, 0.75); folk(232, 246, 4.6, LAMP, 0.75);
    },
    // 坐、睡、走：同一个人在林边的三处，最后坐在林边
    alone({ s, now }) {
      sky(1); moon(330, 48, 1); hills(196, L, R, 0.8); ground(198); for (const [x, k] of [[-330, 1], [-240, 1.1], [-150, 1], [-70, 1.15], [6, 1.05], [70, 0.92]]) tree(x, 204, k, now); tufts(214, 60, 30, 52); const T = [ramp(s, 0, 1), ramp(s, 1.8, 2.8), ramp(s, 3.6, 4.4), ramp(s, 6, 7.6)], P = [[132, 200], [196, 232], [250, 214]];
      const step = s < 1.8 ? 0 : s < 3.6 ? 1 : 2; mat(132, 212, 20); path([[174, 242], [186, 229], [242, 229], [230, 242]]); g.closePath(); fill('#5a4630'); ink(ORA, 1, 1.4); for (let m = 1; m < 5; m++) seg(174 + m * 11, 241, 186 + m * 11, 230, ORA, 0.4, 0.8); for (const m of [0, 1]) { path([[214, 238 - m * 4], [221, 230 - m * 4], [239, 230 - m * 4], [232, 238 - m * 4]]); g.closePath(); fill('#8a5f2b'); ink('244,196,112', 1, 1.1); } /* 平铺的席，叠好的布 */ road(254, 22, GOLD, 0.6); const w = ramp(s, 3.6, 6.4), x = step === 0 ? 132 : step === 1 ? lerp(132, 160, T[1]) : lerp(160, 330, w), y = step === 0 ? 200 : step === 1 ? lerp(200, 231, T[1]) : lerp(231, 250, T[2]); if (step === 2) prints(190, x - 10, 260, GOLD, 0.95); for (const [q, v, n] of [[132, 200, 0], [160, 231, 1]]) if (n < step) glow(q, v, 26, 16, GOLD, 0.5); glow(x, y, 90, 66, GOLD, 0.5); mind(x, y, step === 1 ? 7.5 : 9, now, { gold: 1 }); rays(x, y, 15, 25, now, T[3]);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
