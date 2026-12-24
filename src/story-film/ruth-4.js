// 《路得记》第 4 章故事版的画面：城门口、一只鞋、一个孩子、十个名字。那个没有名字的近亲 = 青光。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { BOAZ, GRAIN, KIN, props } from './ruth-kit.js';

export const BEATS = [
  { at: '波阿斯上到城门口', set: 'gate', dur: 4.5, p: { bz: 1 } },
  { at: '某某人，你过来', set: 'gate', dur: 5, p: { bz: 1, kin: 1, z: 1 } },
  { at: '请坐在这里。」他们就坐下了', set: 'gate', dur: 5, p: { bz: 1, kin: 1, ten: 1 } },
  { at: '以利米勒的那块田', set: 'plot', dur: 5, p: { on: 1 } },
  { at: '我来赎回', set: 'plot', dur: 4, p: { on: 1, kin: 1 } },
  { at: '也要娶路得', set: 'plot', dur: 5, p: { on: 1, kin: 1, ruth: 1 } },
  { at: '我不能赎回', set: 'plot', dur: 4.5, p: { on: 1, kin: 0, ruth: 1, off: 1 } },
  { at: '一个人脱下自己的鞋', set: 'shoe', dur: 4.5, p: { on: 0 } },
  { at: '你自己买吧', set: 'shoe', dur: 5, p: { on: 1 } },
  { at: '今天你们是见证人', set: 'gate', dur: 4.5, p: { bz: 1, kin: 1, ten: 1, all: 1 }, say: 1 },
  { at: '他也娶了玛伦的妻子', set: 'wed', dur: 5, p: { on: 1 } },
  { at: '像拉结和利亚二人一样', set: 'tree', dur: 6.5, p: { on: 1 } },
  { at: '波阿斯娶了路得', set: 'birth', dur: 6, p: { child: 1 } },
  { at: '比七个儿子还好', set: 'seven', dur: 5.5, p: { on: 1 } },
  { at: '把孩子接过来', set: 'hold', dur: 5.5, p: { on: 1 } },
  { at: '拿俄米得了一个儿子', set: 'hold', dur: 5, p: { on: 1, folk: 1 } },
  { at: '一共十个名字', set: 'line', dur: 8, p: { on: 1 } },
  { at: '从摩押来捡麦穗的女子', set: 'line', dur: 6, p: { on: 1, ruth: 1 }, held: 1 },
];
const START = { gate: { bz: 0, kin: 0, ten: 0, all: 0, z: 0 }, plot: { on: 0, kin: 0, ruth: 0, off: 0 }, shoe: { on: 0 }, wed: { on: 0 }, tree: { on: 0 }, birth: { child: 0 }, seven: { on: 0 }, hold: { on: 0, folk: 0 }, line: { on: 0, ruth: 0 } };

const sets = (K) => {
  /** 推近：k 从 0 到 1，(x, y) 挪到画面中间，放大到 z 倍 */
  const push = (k, x, y, z) => { const q = lerp(1, z, k); K.g.translate(lerp(0, 200 - x * q, k), lerp(0, 148 - y * q, k)); K.g.scale(q, q); };
  const { g, at, bale, ell, fill, ink, jar, light, moon, palm, path, ring, seg, shout } = K;
  const { ruth, naomi, boaz, ground, day, town, ear, field, sheaf, pile, room, gone, dots, steps, sun, hills } = props(K);
  const baby = (x, y, a = 1) => { light(x, y, 3.2, '255,236,190', a); };
  return {
    gate({ s, now, p, B }) {
      push(p.z, 112, 188, 2); day(0.6); hills(150, L, R, 0.7); ground(206, '#16203c');
      // 城门：两座门楼夹着高高的门洞，里面看得见街
      g.fillStyle = '#17223f'; g.fillRect(L, 92, R - L, 116); seg(L, 92, R, 92, GOLD, 0.9, 1.4); for (let y = 102, m = 0; y < 206; y += 10, m++) { seg(L, y, R, y, GOLD, 0.17, 0.5); for (let x = L + (m % 2) * 11; x < R; x += 22) seg(x, y, x, y + 10, GOLD, 0.13, 0.5); } for (let x = L; x < R; x += 20) { g.beginPath(); g.rect(x, 82, 11, 10); fill('#17223f'); ink(GOLD, 0.8, 0.9); }
      g.beginPath(); g.moveTo(154, 208); g.lineTo(154, 120); g.arc(200, 120, 46, Math.PI, TAU); g.lineTo(246, 208); g.closePath(); g.save(); g.clip(); const q = g.createLinearGradient(0, 70, 0, 208); q.addColorStop(0, '#5a5470'); q.addColorStop(1, '#c08a52'); g.fillStyle = q; g.fillRect(150, 70, 100, 140); at(200, 204, 0, () => { g.scale(0.62, 0.62); town(0.6, now, 0); }); g.restore(); g.beginPath(); g.moveTo(154, 208); g.lineTo(154, 120); g.arc(200, 120, 46, Math.PI, TAU); g.lineTo(246, 208); ink(GOLD, 1, 1.8); for (let n = 0; n <= 10; n++) { const a = Math.PI + (n / 10) * Math.PI; seg(200 + Math.cos(a) * 46, 120 + Math.sin(a) * 46, 200 + Math.cos(a) * 56, 120 + Math.sin(a) * 56, GOLD, 0.8, 1); }
      for (const e of [-1, 1]) { const x = 200 + e * 86; g.beginPath(); g.rect(x - 27, 56, 54, 152); fill('#1b2748'); ink(GOLD, 0.95, 1.4); for (let y = 66; y < 206; y += 10) seg(x - 25, y, x + 25, y, GOLD, 0.2, 0.5); for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(x - 27 + n * 15, 46, 9, 10); fill('#1b2748'); ink(GOLD, 0.9, 1); } g.beginPath(); g.rect(x - 5, 88, 10, 18); fill('#070b17'); ink(GOLD, 0.9, 1); }
      // 石凳
      for (const [x, w] of [[36, 96], [268, 96]]) { g.beginPath(); g.rect(x, 218, w, 7); fill('#26355c'); ink(PALE, 0.95, 1.1); for (const d of [8, w - 14]) { g.beginPath(); g.rect(x + d, 225, 6, 9); fill('#1b2748'); ink(PALE, 0.8, 0.9); } }
      const bx = lerp(200, 116, p.bz) - 24 * p.z, kx = p.kin < 0.02 ? 420 : lerp(420, 142, p.kin) - 24 * p.z; boaz(bx, lerp(200, 212, p.bz), 1, 5.6); if (p.kin > 0.02) light(kx, 212 + Math.sin(p.kin * Math.PI) * 8, 4.8, KIN, 1);
      for (let n = 0; n < 10; n++) { const t = cl(p.ten * 1.9 - n * 0.09); if (t > 0) light(lerp(200, 274 + (n % 5) * 20, t), lerp(190, 212 + (n > 4 ? 22 : 0), t), 3.5, LAMP, t); }
      if (p.all > 0.02) for (let n = 0; n < 30; n++) light(-60 + n * 18, 244 + (n % 3) * 7, 2.2, LAMP, 0.8 * p.all); if (B.say) shout(bx, 212, 1, 170, BOAZ);
    },
    plot({ s, now, p }) {
      day(0.55); hills(120, L, R, 0.8); at(330, 130, 0, () => { g.scale(0.5, 0.5); town(0.6, now); }); ground(132, '#1a2138');
      // 以利米勒的田：四角的界石，中间荒着
      path([[112, 156], [288, 156], [338, 238], [62, 238]]); g.closePath(); fill('#2a2a30'); ink(GOLD, 0.4 + 0.6 * p.on, 1.8); for (let n = 1; n < 12; n++) seg(112 + n * 14.7, 156, 62 + n * 23, 238, GRAIN, 0.25, 0.8); for (let n = 0; n < 26; n++) { const k = ((n * 37) % 23) / 23, y = 164 + k * 66, x = 200 + (((n * 53) % 41) / 41 - 0.5) * lerp(176, 262, k); for (const d of [-1, 0, 1]) seg(x, y, x + d * 3 + Math.sin(now + n), y - 7, '150,150,110', 0.6, 0.8); }
      for (const [x, y] of [[112, 156], [288, 156], [338, 238], [62, 238]]) { ell(x, y - 4, 7, 9); fill('#26355c'); ink(PALE, 0.95, 1.2); }
      gone(180, 178, 0.9); gone(200, 172, 0.9); gone(220, 178, 0.9); // 死去的三个人
      const kx = lerp(p.off > 0.3 ? 420 : 26, 150, p.kin); boaz(376, 206, 1, 5.4); if (p.kin > 0.01) { light(kx, 212, 4.8, KIN, 1); if (p.kin > 0.8) for (let n = 0; n < 3; n++) ring(kx, 212, 11 + n * 7, KIN, (p.kin - 0.8) * 5 * (0.7 - n * 0.2), 1.1); }
      if (p.off > 0.05) { const x = lerp(150, 14, p.off); light(x, 212, 4.8, KIN, 0.85); for (let n = 0; n < 8; n++) if (150 - n * 15 > x) { ell(150 - n * 15, 222 + (n % 2) * 4, 2.4, 1.4); fill(`rgba(${KIN},0.55)`); } }
      if (p.ruth > 0.02) { ruth(224, 210, p.ruth, 5); for (let n = 0; n < 3; n++) ring(224, 210, 11 + n * 7, GOLD, p.ruth * (0.65 - n * 0.18), 1); }
    },
    shoe({ s, now, p }) {
      day(0.35); ground(200, '#16203c'); const x = lerp(118, 286, p.on), y = 172 - Math.sin(Math.PI * p.on) * 44; light(70, 176, 6, KIN, 1); boaz(338, 176, 1, 6.6); dots(82, 170, 326, 170, 1, GOLD, 58);
      // 一只皮凉鞋：鞋底、带子
      at(x, y, Math.sin(Math.PI * p.on) * -0.22, () => { g.beginPath(); g.moveTo(-46, 6); g.bezierCurveTo(-52, 18, -34, 22, -10, 19); g.bezierCurveTo(12, 17, 28, 23, 44, 19); g.bezierCurveTo(58, 14, 52, 1, 36, 2); g.bezierCurveTo(14, 4, -4, 8, -20, 3); g.bezierCurveTo(-34, -1, -43, 0, -46, 6); g.closePath(); fill('#5a4028'); ink(GOLD, 1, 1.6); for (let n = 0; n < 17; n++) { ell(-41 + n * 5.4, 15 + Math.sin(n * 0.5) * 1.6, 0.8, 0.8); fill(`rgba(${GOLD},0.8)`); }
        for (const [a, b, h] of [[-38, -14, 30], [-32, -8, 22], [14, 40, 20], [20, 46, 14]]) { g.beginPath(); g.moveTo(a, 5); g.quadraticCurveTo((a + b) / 2, 5 - h * 1.7, b, 5); ink('206,150,96', 1, 2.6); } g.beginPath(); g.moveTo(-24, -12); g.quadraticCurveTo(4, -22, 28, -9); ink('206,150,96', 1, 2.4); g.beginPath(); g.moveTo(-26, -18); g.bezierCurveTo(-44, -30, -52, -12, -40, -2); ink('206,150,96', 0.95, 1.6); });
      ell(x, 206, 48 - Math.sin(Math.PI * p.on) * 14, 5); fill('rgba(4,7,16,0.5)'); for (let n = 0; n < 10; n++) light(56 + n * 32, 238 + (n % 2) * 5, 3, LAMP, 0.8);
    },
    wed({ s, now }) {
      day(0.4); hills(176, L, R, 0.7); at(200, 192, 0, () => { g.scale(1.2, 1.2); town(1, now); }); ground(196); const t = ramp(s, 0.4, 3), x = 200; boaz(lerp(300, x + 7, t), 218 - 8 * t, 1, 5.8); ruth(lerp(90, x - 8, t), 219 + 7 * t, 1, 4.4); steps(90, lerp(90, x - 18, t), 228, GOLD, 0.8); steps(300, lerp(300, x + 18, t), 228, BOAZ, 0.8); for (let n = 0; n < 5; n++) ring(x, 218, 21 + n * 8 + Math.sin(now * 1.3 + n), n % 2 ? BOAZ : GOLD, ramp(s, 2.6, 4) * (0.8 - n * 0.14), 1.2); for (let n = 0; n < 18; n++) { const e = n % 2 ? 1 : -1, m = n >> 1; light(x + e * (74 + m * 13), 214 + ((m * 17) % 29), 2.3, LAMP, 0.85); } // 看见证的人站在两边（以前排成一弯，和两点光合起来像笑脸）
    },
    tree({ s, now }) {
      // 两个人，十二支：一条根上长出两根枝，再分成十二个头
      K.sky(1); hills(214, L, R, 0.6); ground(222); const t1 = ramp(s, 0.2, 1.8), t2 = ramp(s, 1.6, 4.6); for (const e of [-1, 1]) { const bx = 200 + e * 64, by = 150; g.beginPath(); g.moveTo(200 + e * 3, 224); g.quadraticCurveTo(200 + e * 8, 184, lerp(200, bx, t1), lerp(224, by, t1)); ink(GOLD, 0.95, 4 - 1); for (let n = 0; n < 6; n++) { const x = 200 + e * (18 + n * 30), y = 74 + Math.abs(n - 2.4) * 9, k = cl(t2 * 1.6 - n * 0.1); if (k <= 0) continue; const pts = []; for (let q = 0; q <= k; q += 0.05) { const u = 1 - q; pts.push([u * u * bx + 2 * u * q * lerp(bx, x, 0.3) + q * q * x, u * u * by + 2 * u * q * (by - 46) + q * q * y]); } if (pts.length > 1) { path(pts); ink(GOLD, 0.8, 1.5); } for (let m = 1; m < 4; m++) if (k > m / 4) { const [lx, ly] = pts[Math.min(pts.length - 1, m * 5)]; for (const d of [-1, 1]) { ell(lx + d * 5, ly - 2, 4.4, 1.9, d * -0.6); fill('#1c3a34'); ink('142,200,170', 0.8, 0.8); } } if (k > 0.95) light(x, y, 3.2, LAMP, 1); } light(bx, by, 4.6, LAMP, t1); }
      boaz(208, 226, 1, 5); ruth(192, 227);
    },
    birth({ s, now, p }) {
      room(now, { lamp: 1, dayK: 0 }); const t = p.child; boaz(150, 180, 1, 5.6); ruth(168, 197, 1, 4.6); g.beginPath(); g.moveTo(178, 200); g.quadraticCurveTo(200, 222, 222, 200); g.closePath(); fill('#3a3222'); ink(GOLD, 0.95, 1.4); for (let n = 1; n < 5; n++) { g.beginPath(); g.moveTo(180 + n * 2.6, 200 + n * 2); g.quadraticCurveTo(200, 219 - n, 220 - n * 2.6, 200 + n * 2); ink(GOLD, 0.45, 0.7); } g.beginPath(); g.moveTo(186, 216); g.quadraticCurveTo(200, 222, 214, 216); ink(GOLD, 0.9, 1.6); // 摇篮
      baby(200, 197, ramp(s, 2, 4)); for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU, k = ramp(s, 3, 4.6) * (n % 2 ? 14 : 21); seg(200 + Math.cos(a) * 9, 197 + Math.sin(a) * 9, 200 + Math.cos(a) * (9 + k), 197 + Math.sin(a) * (9 + k), GOLD, 0.7 * t, 1); }
    },
    seven({ s, now }) {
      K.sky(1); hills(206, L, R, 0.6); ground(214); naomi(96, 206, lerp(0.5, 1, ramp(s, 1, 4)), 5); // 秤的两头：七个小的，一个大的
      const t = ramp(s, 1.4, 4) * 0.2, cx = 236, cy = 92; seg(cx, 214, cx, cy - 12, PALE, 0.95, 2.4); g.beginPath(); g.moveTo(cx - 26, 215); g.quadraticCurveTo(cx, 200, cx + 26, 215); g.closePath(); fill('#22304f'); ink(PALE, 0.95, 1.2); const A = [cx - Math.cos(t) * 82, cy - Math.sin(t) * 82], C = [cx + Math.cos(t) * 82, cy + Math.sin(t) * 82]; seg(...A, ...C, GOLD, 1, 2.2); ell(cx, cy, 4, 4); fill('#22304f'); ink(GOLD, 1, 1.3);
      for (const [x, y] of [A, C]) { for (const d of [-26, 26]) seg(x, y, x + d, y + 54, PALE, 0.7, 0.8); g.beginPath(); g.moveTo(x - 31, y + 54); g.quadraticCurveTo(x, y + 76, x + 31, y + 54); g.closePath(); fill('#22304f'); ink(GOLD, 1, 1.3); } for (let n = 0; n < 7; n++) light(A[0] - 20 + n * 6.7, A[1] + 50 - (n % 2) * 6, 2.5, LAMP, 0.9); ruth(C[0], C[1] + 48, 1, 7);
    },
    hold({ s, now, p }) {
      room(now, { lamp: 1, dayK: p.folk }); const t = p.folk > 0 ? 1 : ramp(s, 0.4, 2.8), nx = 194, ny = 190; for (let n = 0; n < 5; n++) { ell(nx + 3, ny, 17 + n * 7 + Math.sin(now * 1.2 + n), 14 + n * 6, 0, Math.PI * 0.02, Math.PI * (0.02 + 1.2 * t)); ink(LAMP, 0.9 - n * 0.15, 1.4); } naomi(nx - 6, ny - 3, 1, 6); baby(lerp(250, nx + 8, t), lerp(196, ny + 4, t), 1); ruth(262, 196); boaz(280, 195);
      if (p.folk > 0.02) for (let n = 0; n < 11; n++) { const x = lerp(330, 52 + n * 9 + (n % 2) * 4, 1), a = cl(p.folk * 1.8 - n * 0.07); light(n < 6 ? x + 12 : 306 + (n - 6) * 10, 214 + (n % 3) * 6, 2.8, LAMP, a); if (n % 3 === 0) { const k = (now * 0.4 + n * 0.17) % 1; ring(n < 6 ? x + 12 : 306 + (n - 6) * 10, 214 + (n % 3) * 6, 4 + k * 16, LAMP, 0.6 * a * (1 - k), 0.9); } }
    },
    line({ s, now, p, B }) {
      // 十个名字连成一条线，一代一代往前；第七个是波阿斯，第十个是大卫（后来的王，戴一顶小冠）
      K.sky(1); hills(214, L, R, 0.6); ground(222); const T = B.held ? 9 : s, P = (n) => [34 + n * 37, 172 - n * 9.5 - Math.sin(n * 0.7) * 11];
      for (let n = 0; n < 10; n++) { const t = ramp(T, 0.2 + n * 0.66, 0.9 + n * 0.66); if (t <= 0) continue; const [x, y] = P(n); if (n) { const [a, b] = P(n - 1); seg(a, b, lerp(a, x, t), lerp(b, y, t), GOLD, 0.8, 1.4); } if (n === 6) boaz(x, y, t, 5.2); else if (n === 7) baby(x, y, t); else light(x, y, n === 9 ? 6 : 3.8, n === 9 ? GOLD : LAMP, t); ring(x, y, 10, n === 6 ? BOAZ : GOLD, 0.4 * t, 0.8);
        if (n === 9) { g.globalAlpha = t; g.beginPath(); g.moveTo(x - 13, y - 24); g.quadraticCurveTo(x, y - 20, x + 13, y - 24); g.lineTo(x + 13, y - 16); g.quadraticCurveTo(x, y - 12, x - 13, y - 16); g.closePath(); fill('#6b5123'); ink(GOLD, 1, 1.5); ell(x, y - 18, 1.9, 2.3); fill(`rgba(${GOLD},1)`); g.globalAlpha = 1; for (let m = 0; m < 14; m++) { const a = (m / 14) * TAU + now * 0.05; seg(x + Math.cos(a) * 16, y + Math.sin(a) * 16, x + Math.cos(a) * (m % 2 ? 22 : 27), y + Math.sin(a) * (m % 2 ? 22 : 27), GOLD, 0.6 * t, 1); } } }
      if (p.ruth > 0.02) { const [x, y] = P(6); field(x - 60, x + 58, 212, now, 0.85 * p.ruth, 17); const gy = lerp(230, y + 26, ramp(s, 1, 3.6)); ruth(x, gy, p.ruth, 5.4); dots(x, gy, ...P(7), ramp(s, 3, 4.6), GOLD, -8); for (let n = 0; n < 4; n++) ring(x, gy, 10 + n * 6, GOLD, p.ruth * (0.75 - n * 0.17), 1.1); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
