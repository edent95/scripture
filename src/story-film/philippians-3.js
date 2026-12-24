// 《腓立比书》第 3 章的画面：提防乱割身体的人；保罗的出身和资历，收益都成了亏损；向着前面跑；天上的公民。
// 光色照第 1 章：保罗 橙，众人 蓝白，基督与上帝给的 金，敌对的 红，提摩太 淡绿。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, FAIR, IRON, LEAF, PAUL, RED, TIM, letterProps, scatter } from './philippians-1.js';

export const BEATS = [
  { at: '你们要在主里喜乐', set: 'joy', dur: 7, p: {} },
  { at: '把同样的话再写给你们', set: 'again', dur: 7.5, p: {} },
  { at: '要提防那些狗', set: 'dogs', dur: 7.5, p: {} },
  { at: '我们靠上帝的灵事奉', set: 'inner', dur: 7.5, p: {} },
  { at: '我更可以', set: 'stack', dur: 7.5, p: {} },
  { at: '我出生第八天', set: 'tribes', dur: 8, p: {} },
  { at: '我是法利赛人', set: 'law', dur: 7.5, p: {} },
  { at: '我是迫害教会', set: 'hunt', dur: 7.5, p: {} },
  { at: '我是无可指责的', set: 'plumb', dur: 7.5, p: {} },
  { at: '从前对我是收益的', set: 'board', dur: 8, p: {} },
  { at: '是最宝贵的', set: 'dim', dur: 7.5, p: {} },
  { at: '并且看作粪土', set: 'heap', dur: 8, p: {} },
  { at: '是在他里面的', set: 'inhim', dur: 7.5, p: {} },
  { at: '认识他复活', set: 'tomb', dur: 8, p: {} },
  { at: '或许我也能达到', set: 'graves', dur: 7.5, p: {} },
  { at: '我自己已经被基督抓住了', set: 'held', dur: 7.5, p: {} },
  { at: '忘记后面的', set: 'behind', dur: 7.5, p: {} },
  { at: '朝着目标奔跑', set: 'race', dur: 8, p: {} },
  { at: '凡是成熟的人', set: 'fog', dur: 7.5, p: {} },
  { at: '就要照着这地步走', set: 'pace', dur: 7.5, p: {} },
  { at: '你们要一同效法我', set: 'copy', dur: 8, p: {} },
  { at: '现在又流着泪说', set: 'tears', dur: 8, p: {} },
  { at: '他们的神是肚腹', set: 'belly', dur: 7.5, p: {} },
  { at: '我们却是天上的公民', set: 'above', dur: 8, p: {} },
  { at: '并且等候救主', set: 'wait', dur: 7.5, p: {} },
  { at: '把我们这卑微的身体', set: 'change', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const FAR = scatter(20, L, R, 236, 262, 47, 30).filter(([x]) => x < -10 || x > 410);
const GRAVES = scatter(15, 20, 380, 176, 250, 53, 46), CROWD = scatter(70, L, R, 96, 138, 31, 15);
const TENTS = Array.from({ length: 12 }, (_, n) => [44 + (n % 6) * 62 + (n > 5 ? 24 : 0), n > 5 ? 158 : 128]);

const sets = (K0) => {
  const K = letterProps(K0), { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, dawn, wheat, haze, ground, scene, fade, paul, poly, box, bowl, lamp, loaf, table, people, glory, rays, feet, rock, cross, cell, wallRing, chain, papyrus, letter, inkpot, road, milestone, flow, torch, tileHouse, arch, colony, room, scroll, sack, grapes } = K;
  const me = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.45 * a, PAUL); paul(x, y, r, now, a); };
  const one = (x, y, r, c, a = 1, h = 0.4) => { haze(x, y, r * 6, h * a, c); light(x, y, r, c, a); };
  const both = (x, y, r, k, c = '255,232,176') => { haze(x, y, r * 5, 0.6 * k); light(x, y, r, LAMP, 1 - k); light(x, y, r * (1 + 0.1 * k), c, k); };
  const far = (now, a = 0.6) => people(FAR, now, a, 4.2);
  const step = (now, on) => Math.abs(Math.sin(now * 5)) * 1.8 * (on ? 1 : 0);
  /** 瘦狗，头朝右，脚在 (x, y) */
  const dog = (x, y, z, t, flip = 1, c = RED) => at(x, y, 0, () => {
    g.scale(z * flip, z); for (const [lx, ph, f] of [[-15, 0, 1], [11, 2.6, 1], [-19, 3.2, 0], [15, 5.6, 0]]) { const w = Math.sin(t + ph) * 5; path([[lx, -15], [lx + (lx < 0 ? -3 : 1) + w * 0.4, -7], [lx + w, 0], [lx + w + 3, 0]]); ink(c, f ? 0.5 : 1, 2.8); }
    g.beginPath(); g.moveTo(-20, -24); g.quadraticCurveTo(-4, -22, 10, -27); g.quadraticCurveTo(18, -30, 22, -35); g.lineTo(23, -42); g.lineTo(27, -37); g.lineTo(32, -36); g.lineTo(42, -31); g.lineTo(41, -28); g.lineTo(31, -28); g.quadraticCurveTo(26, -22, 20, -14); g.quadraticCurveTo(10, -12, 2, -18); g.quadraticCurveTo(-8, -16, -16, -13); g.quadraticCurveTo(-24, -16, -20, -24); g.closePath(); fill('#2a1a22'); ink(c, 1, 1.5); g.beginPath(); g.moveTo(-20, -23); g.quadraticCurveTo(-30, -22, -33, -32 + Math.sin(t) * 2); ink(c, 1, 2); for (let n = 0; n < 4; n++) seg(-8 + n * 5, -21, -9 + n * 5, -16, c, 0.5, 0.9);
  });
  const block = (x, y, w, h, c = LAMP) => { const m = x - w / 2 + w * (Math.round(y / h) % 2 ? 0.38 : 0.62); box(x - w / 2, y - h, w, h, '#2b3a68', c, 1, 1.4); if (w > 30) seg(m, y - h, m, y, c, 0.9, 1.2); for (const [a, b] of [[0.14, 0.4], [0.78, 0.6], [0.5, 0.75]]) { ell(x - w / 2 + w * a, y - h * b, 2.6, 1.2); ink(c, 0.35, 0.8); } };
  /** 罗马人喝酒的矮脚双耳杯 */
  const cup = (x, y, h) => { const w = h * 0.62; for (const e of [-1, 1]) { g.beginPath(); g.ellipse(x + e * w * 1.02, y - h * 0.55, h * 0.17, h * 0.2, 0, 0, TAU); ink(CLAY, 1, 1.6); } poly([[x - w * 0.4, y], [x + w * 0.4, y], [x + w * 0.16, y - h * 0.2], [x - w * 0.16, y - h * 0.2]], '#6a4330', CLAY, 1, 1.2); g.beginPath(); g.moveTo(x - w, y - h * 0.8); g.quadraticCurveTo(x - w * 0.9, y - h * 0.16, x, y - h * 0.16); g.quadraticCurveTo(x + w * 0.9, y - h * 0.16, x + w, y - h * 0.8); g.closePath(); fill('#7a4c34'); ink(CLAY, 1, 1.4); ell(x, y - h * 0.8, w, h * 0.12); fill('#7a2434'); ink(CLAY, 1, 1.2); };
  const knife = (x, y, z, r) => at(x, y, r, () => { g.scale(z, z); g.beginPath(); g.moveTo(0, -3); g.quadraticCurveTo(22, -12, 44, 3); g.quadraticCurveTo(22, 7, 0, 3.5); g.closePath(); fill('#8a6a3c'); ink('255,226,158', 1, 1.4); box(-18, -3.4, 19, 7, '#5a4030', CLAY, 1, 1.2); });
  const wreath = (x, y, r, a = 1, now = 0) => fade(a, () => { ring(x, y, r, BRONZE, 0.9, 1.6); for (let n = 0; n < 30; n++) { const e = n % 2 ? 1 : -1, k = Math.floor(n / 2) / 15, t = Math.PI / 2 + e * (0.12 + k * 2.7); for (const q of [-0.55, 0.55]) K.leaf(x + Math.cos(t) * r, y + Math.sin(t) * r, t + e * 1.57 + q, r / 44, GOLD, 1); } });
  const goods = { law: (x, y) => scroll(x, y - 18, 46, 32, 1, 1), block: (x, y) => { block(x - 12, y, 24, 14); block(x + 12, y, 24, 14); block(x, y - 14, 24, 14); }, cup: (x, y) => cup(x, y, 28), purse: (x, y) => sack(x, y, 0.95) };
  return {
    joy({ s, now }) {
      const d = ramp(s, 0.4, 5), H = 214; sky(1 - 0.4 * d); dawn(0.7 * d); haze(200, H - 40, 180, 0.8 * d); rays(200, H - 50 * d, 24, 60, now, d); light(200, H - 50 * d, 17, GOLD, d); hills(H, L, R, 1); ground(H, 0.6); for (const [x, w, h] of [[40, 84, 60], [360, 84, 60], [-80, 90, 66], [480, 90, 66]]) tileHouse(x, H + 8, w, h, 1 - 0.6 * d); // 天亮了，人从屋里跳着出来
      [[110, 228, 26], [138, 246, 26], [166, 230, 26], [196, 248, 30], [228, 232, 346], [258, 248, 346], [290, 230, 346], [74, 248, 26], [326, 248, 346]].forEach(([x, y, from], n) => { const k = ramp(s, 0.4 + n * 0.22, 2.8 + n * 0.22); if (k > 0) both(lerp(from, x, k), lerp(H, y, k) - Math.abs(Math.sin(now * 3.3 + n * 1.4)) * 13 * k, 7, k); });
    },
    again({ s, now, half }) {
      const H = 226; cell(H, { half, slit: [46, 58] }); wallRing(26, 132); chain(26, 144, 72, 212, 12); lamp(352, 196, 1, now); haze(330, 170, 120, 0.45, '244,176,96'); table(214, 198, 330, 40); me(80, 208, 9, now); const k = cl((s - 0.8) / 6); // 上一封放在旁边，这一封照着再写一遍，字是一样的
      papyrus(136, 146, 124, 78, { write: 1, cols: 2 }); papyrus(280, 146, 124, 78, { open: ramp(s, 0, 0.9), write: k, pen: ramp(s, 0.8, 1.2), cols: 2 }); inkpot(210, 196, 0.95); letter(120, 238, 40, 0.05, 1); letter(168, 242, 36, -0.06, 1);
    },
    dogs({ s, now }) {
      const H = 216; scene(H, 0.5, 0.5); room(200, H + 4, 190, 116, { now }); [[142, 208], [166, 200], [190, 209], [214, 200], [238, 208], [258, 201]].forEach(([x, y], n) => light(lerp(x, 200 + (x - 200) * 0.8, ramp(s, 1, 3)), y, 6.4, LAMP, 1)); // 夜里，野狗绕着屋子转；红的人藏着刀凑过来
      const k = ramp(s, 0.2, 5), D = [[-60, 104, 258, 1, 1.05], [460, 296, 260, -1, 1.05], [-110, 26, 236, 1, 0.8]]; D.forEach(([a, b, y, e, z], n) => { const x = lerp(a, b, k); dog(x, y, z, (k < 1 ? s * 6 : now * 0.6) + n, e); }); const q = ramp(s, 2.6, 6); haze(366, 206, 60, 0.6 * q, RED); light(lerp(460, 368, q), 206, 8.5, RED, 1); knife(lerp(460, 368, q) - 20, 212, 0.85, Math.PI - 0.2); light(lerp(-100, 58, q), 200, 8, RED, 1); dog(500, 244, 0.9, now * 0.6, -1); dog(-120, 250, 0.9, now * 0.6, 1);
    },
    inner({ s, now }) {
      const H = 224; scene(H, 0.9, 0.5); haze(218, 10, 200, 0.75); box(16, H - 26, 62, 32, '#26335a', PALE, 1, 1.3); box(10, H - 32, 74, 7, '#2d3c6a', PALE, 1, 1.2); knife(36, H - 37, 0.9, 0); haze(46, H - 40, 40, 0.25, RED); // 刀放在一边没有用；记号不在外面，是从上面落进每个人里头的光
      [[128, 214], [164, 232], [200, 212], [238, 232], [274, 212], [312, 232], [350, 214]].forEach(([x, y], n) => { const k = ramp(s, 0.4 + n * 0.45, 2.6 + n * 0.45); flow((t) => [lerp(218, x, t ** 0.6) + Math.sin(t * 6 + n) * 4, lerp(-20, y - 8, t)], now, { n: 6, k, sp: 0.22, ph: n * 0.17 }); both(x, y, 9.4, ramp(s, 2.2 + n * 0.45, 3.4 + n * 0.45)); }); far(now);
    },
    stack({ s, now }) {
      const H = 238; scene(H, 0.9, 0.5); const N = (n, t0) => Math.floor(cl((s - t0) / 5.4) * n + 0.001); // 别人垒起自己能夸的，垒了这么高；保罗的比谁都高
      [[70, 3, 0.2, LAMP], [150, 4, 0.4, LAMP], [288, 9, 0.4, PAUL], [-40, 3, 0, LAMP], [420, 3, 0.2, LAMP], [500, 4, 0.2, LAMP]].forEach(([x, n, t0, c]) => { const m = N(n, t0), f = cl((s - t0) / 5.4) * n - m; for (let j = 0; j < m; j++) block(x + (j % 2 ? 2 : -2), H + 8 - j * 18, 60, 18, c === PAUL ? CLAY : LAMP); if (m < n) fade(cl(f * 3), () => block(x, H + 8 - m * 18 - 30 * (1 - f), 60, 18, c === PAUL ? CLAY : LAMP)); const y = H - 2 - m * 18; if (c === PAUL) me(x, y - 4, 10, now); else light(x, y - 3, 8, LAMP, 1); });
    },
    tribes({ s, now }) {
      const H = 118; sky(1); hills(H, L, R, 1); ground(H, 0.4); const k = ramp(s, 0.4, 2.4), q = ramp(s, 2, 5); // 十二支派，十二座帐篷；其中一座亮了，一代一代传下来，传到摇篮里这个孩子；摇篮边一晚点一盏灯，点到第八盏
      TENTS.forEach(([x, y], n) => { const on = n === 9, c = on ? CLAY : PALE, a = on ? 1 : 0.6; if (on) haze(x, y - 8, 50, 0.9 * k, '244,176,96'); for (const e of [-1, 1]) { seg(x + e * 21, y - 10, x + e * 37, y + 1, c, a * 0.7, 0.8); seg(x + e * 36.6, y - 2, x + e * 37.4, y + 2.5, c, a, 1.3); } g.beginPath(); g.moveTo(x - 29, y); g.quadraticCurveTo(x - 24, y - 7, x - 18, y - 14); g.quadraticCurveTo(x - 9, y - 14.3, x, y - 17); g.quadraticCurveTo(x + 9, y - 14.3, x + 18, y - 14); g.quadraticCurveTo(x + 24, y - 7, x + 29, y); g.closePath(); fill(on ? '#4a3428' : '#1a2039'); ink(c, a, 1.3); for (const d of [-20, -11, 11, 20]) seg(x + d, y - 9, x + d * 1.1, y, c, a * 0.4, 0.8); box(x - 6, y - 11, 12, 11, on ? `rgba(250,196,110,${0.2 + 0.8 * k})` : '#0a1020', c, a, 1); });
      const f = (t) => [lerp(254, 200, t) + Math.sin(t * 6) * 16, lerp(166, 212, t)]; for (let n = 0; n < 6; n++) { const t = n / 6 + 0.05; if (t < q) light(...f(t), 4 + n * 0.3, LAMP, 1); } const b = ramp(s, 4.4, 6); haze(200, 226, 90, 0.6 * b, PAUL); at(200, 252, Math.sin(now * 1.4) * 0.05, () => { g.beginPath(); g.moveTo(-34, -22); g.quadraticCurveTo(-30, 0, -18, 0); g.lineTo(18, 0); g.quadraticCurveTo(30, 0, 34, -22); g.closePath(); fill('#4a3428'); ink(CLAY, 1, 1.7); for (let n = -3; n < 4; n++) { seg(n * 8 - 4, -20, n * 7, -2, CLAY, 0.5, 1); seg(n * 8 + 4, -20, n * 7, -2, CLAY, 0.5, 1); } }); g.beginPath(); g.moveTo(170, 230); g.quadraticCurveTo(200, 218, 230, 230); g.quadraticCurveTo(222, 244, 214, 236); g.quadraticCurveTo(200, 242, 186, 236); g.quadraticCurveTo(178, 244, 170, 230); g.closePath(); fill('#c9cfe4'); ink(FAIR, 0.9, 1.2); paul(200, 221, 7.5 * b + 0.1, now, b); for (let n = 0; n < 8; n++) { const x = n < 4 ? 28 + n * 36 : 262 + (n - 4) * 36, q = ramp(s, 1.6 + n * 0.62, 2 + n * 0.62); fade(0.45 + 0.55 * q, () => lamp(x, 250, 0.62, now, q)); }
    },
    law({ s, now }) {
      const H = 220; scene(H, 0.6, 0); g.fillStyle = '#151d38'; g.fillRect(L, -400, R - L, H + 400); g.beginPath(); for (let r = 0; r < 12; r++) { g.moveTo(L, H - r * 26); g.lineTo(R, H - r * 26); for (let n = 0; n < 24; n++) { const x = L + n * 56 + (r % 2) * 26; g.moveTo(x, H - r * 26); g.lineTo(x, H - r * 26 - 26); } } ink(PALE, 0.12, 0.9); haze(200, 90, 170, 0.45, FAIR); papyrus(200, 92, 230, 112, { write: 1, cols: 5 }); for (const x of [40, 360]) { lamp(x + 4, 112, 0.95, now); box(x - 24, 112, 48, 5, '#5a4030', CLAY, 1, 1.1); } // 律法摊在上头；他每走一步，卷上就亮起一段：照着写的走，一条不落
      const k = ramp(s, 0.6, 7), x = lerp(24, 366, k), n0 = Math.round((x - 24) / 38); for (let n = 0; n <= n0; n++) { const X = 98 + Math.floor(n / 2) * 42, Y = 44 + (n % 2) * 48; g.fillStyle = 'rgba(255,214,130,0.34)'; g.fillRect(X, Y, 38, 46); if (n === n0) { haze(X + 19, Y + 23, 44, 0.6); for (let m = 0; m < 6; m++) { const u = m / 6, a = lerp(x, X + 19, u), b = lerp(206, Y + 48, u); ell(a, b, 1.5, 1.5); fill('rgba(255,226,158,0.8)'); } } } for (let n = -9; n < 18; n++) { const X = 24 + n * 38, on = n >= 0 && n <= n0; box(X - 15, 232, 30, 16, on ? '#5a4a3a' : '#22305a', on ? CLAY : PALE, on ? 1 : 0.6, 1.2); if (on) { ell(X - 3, 240, 3, 1.6); fill(`rgba(${PAUL},0.95)`); ell(X + 5, 242, 3, 1.6); fill(`rgba(${PAUL},0.95)`); } } me(x, 218 - Math.abs(Math.sin(k * 9 * Math.PI)) * 9, 10, now);
    },
    hunt({ s, now }) {
      const H = 206; scene(H, 0.5, 0.5); const k = ramp(s, 0.4, 5.6); [[60, 96, 72], [170, 76, 56], [-60, 90, 64], [470, 90, 64], [570, 90, 60]].forEach(([x, w, h]) => tileHouse(x, H, w, h, x === 60 ? 1 - ramp(s, 3, 5) : 0)); poly([[36, H + 2], [62, H + 6], [70, H + 22], [40, H + 20]], '#5a3d26', CLAY, 1, 1.4); seg(48, H + 4, 53, H + 20, CLAY, 0.6, 1); // 门被踢倒在地上；他举着火把追，屋里的人四散逃开
      const px = lerp(64, 176, k), py = 226 - step(now * 1.4, k < 1); [[250, 214], [286, 236], [324, 218], [352, 246], [300, 256], [384, 230], [226, 250]].forEach(([x, y], n) => { const X = lerp(70, x + 30, ramp(s, 0.1 + n * 0.12, 4.6 + n * 0.12)), Y = lerp(214, y, ramp(s, 0.1, 3)); light(X, Y - step(now * 1.5 + n, k < 1), 5.4, LAMP, 0.95); for (let m = 1; m < 4; m++) { ell(X - m * 8, Y + 1, 2.4 - m * 0.5, 1.4); fill(`rgba(${LAMP},${0.5 - m * 0.12})`); } }); haze(px, py, 100, 0.65, RED); paul(px, py, 11, now); ring(px, py, 14, RED, 0.9, 1.8); torch(px + 17, py + 6, 1.2, now); for (const [dx, dy] of [[-28, 10], [-46, -4]]) { light(px + dx, py + dy, 7, RED, 1); torch(px + dx - 12, py + dy + 6, 0.95, now, 1, dx); }
    },
    plumb({ s, now }) {
      const H = 240, k = cl((s - 0.3) / 6), rows = 8; scene(H, 0.9, 0.5); const m = Math.floor(k * rows * 5); for (let r = 0; r < rows; r++) for (let n = 0; n < 5; n++) { const i = r * 5 + n; if (i > m) continue; const t = i === m ? cl(k * rows * 5 - m) : 1, x = 98 + n * 40 + (r % 2 ? 12 : 0); fade(t, () => { const w = r % 2 && n === 4 ? 28 : 40; box(x, H + 6 - (r + 1) * 20 - 16 * (1 - t), w, 20, '#2b3a68', LAMP, 1, 1.4); if (r % 2 && n === 0) box(98, H + 6 - (r + 1) * 20, 12, 20, '#2b3a68', LAMP, 1, 1.4); }); }
      // 墙边垂一根铅线：他砌的每一块都贴着线，一点不歪
      const top = 52, sw = Math.sin(now * 1.2) * 1.4 * (1 - 0.8 * ramp(s, 2, 6)); seg(296, top, 326, top, CLAY, 1, 4); seg(318, top, 318, H + 6, CLAY, 1, 4); seg(303, top, 303 + sw, 218, FAIR, 1, 1.4); poly([[298 + sw, 218], [308 + sw, 218], [306 + sw, 232], [303 + sw, 240], [300 + sw, 232]], '#6a6f86', FAIR, 1, 1.3); me(342, 150, 11, now); far(now);
    },
    board({ s, now }) {
      const H = 238; scene(H, 0.5, 0.3); haze(200, 150, 160, 0.4, '244,176,96'); lamp(364, 84, 1, now); box(336, 84, 56, 5, '#5a4030', CLAY, 1, 1.1); box(46, 100, 290, 124, '#4a3428', CLAY, 1, 2.2); box(54, 108, 274, 108, '#33261f', CLAY, 0.7, 1.2); seg(191, 108, 191, 216, CLAY, 1, 2); for (const y of [135, 162, 189]) seg(54, y, 328, y, CLAY, 0.5, 1.1); haze(260, 162, 80, 0.5 * (1 - ramp(s, 1, 6))); const kr = ramp(s, 1, 6.4); haze(122, 162, 90, 0.55 * kr, RED); // 算账的石子板：右边收益，左边亏损。一粒一粒，全拨到左边去了
      for (let n = 0; n < 24; n++) { const r = n % 4, c = Math.floor(n / 4), t = ramp(s, 0.8 + (5 - c) * 0.75 + r * 0.14, 2 + (5 - c) * 0.75 + r * 0.14), x = lerp(208 + c * 20, 72 + (5 - c) * 20, t), y = 121 + r * 27 - Math.sin(Math.PI * t) * 8; ell(x, y + 2, 7.6, 6); fill('rgba(8,8,14,0.6)'); ell(x, y, 7.4, 6.2, n); fill(t > 0.5 ? '#6e3b34' : '#b98d48'); ink(t > 0.5 ? RED : FAIR, 1, 1.3); ell(x - 2, y - 1.8, 2, 1.2); fill('rgba(255,244,220,0.6)'); } me(lerp(300, 100, ramp(s, 0.8, 6.2)), 244, 10, now);
    },
    dim({ s, now }) {
      const H = 224, k = ramp(s, 0.8, 5.6); scene(H, 0.8, 0.4); // 他从前当宝贝的几样东西摆成一排；后面的光一升起来，它们都成了暗影
      haze(200, lerp(250, 108, k), lerp(60, 280, k), 0.95 * k); rays(200, lerp(250, 108, k), 34, 90, now, k, GOLD, 40); light(200, lerp(250, 108, k), lerp(8, 27, k), GOLD, k); box(14, 206, 372, 9, '#5a4030', CLAY, 1, 1.4); for (const x of [40, 200, 360]) box(x - 5, 215, 10, 34, '#4a3428', CLAY, 1, 1.2);
      fade(1 - 0.72 * k, () => { goods.law(62, 206); goods.block(144, 206); goods.cup(256, 206); goods.purse(330, 206); }); me(200, 240, 10, now);
    },
    heap({ s, now }) {
      const H = 214; scene(H, 0.8, 0.5); box(L, 118, 196 - L, H - 116, '#1b274a', LAMP, 0.9, 1.4); g.beginPath(); for (let r = 1; r < 7; r++) { g.moveTo(L, 118 + r * 14); g.lineTo(196, 118 + r * 14); for (let n = 0; n < 20; n++) { g.moveTo(L + n * 31 + (r % 2) * 14, 118 + r * 14); g.lineTo(L + n * 31 + (r % 2) * 14, 104 + r * 14); } } ink(LAMP, 0.16, 0.8); arch(84, H, 88, 112, { inside: 'rgba(250,196,110,0.35)' }); // 城门外的垃圾堆：他把从前那几样东西都扔上去，空着手朝光走
      poly([[134, 252], [146, 230], [166, 214], [190, 208], [214, 212], [236, 226], [254, 252]], '#3a2f2c', CLAY, 0.9, 1.4); for (let n = 0; n < 26; n++) { const x = 148 + ((n * 0.618) % 1) * 96, h = 34 * (1 - ((x - 194) / 62) ** 2); ell(x, 250 - ((n * 0.37) % 1) * h, 3 + (n % 3), 1.8); fill(n % 2 ? '#54423a' : '#2b2220'); ink(CLAY, 0.4, 0.7); } for (let n = 0; n < 3; n++) { const P = []; for (let m = 0; m < 9; m++) P.push([176 + n * 16 + Math.sin(m * 0.9 + now + n) * 4, 206 - m * 7]); path(P); ink('150,160,130', 0.3, 1.6); }
      [['law', 170, 224], ['cup', 206, 222], ['purse', 226, 236], ['block', 190, 240]].forEach(([w, x, y], n) => { const t = cl((s - 0.4 - n * 0.9) / 1.2); if (t > 0) at(lerp(112, x, t), lerp(214, y, t) - Math.sin(Math.PI * t) * 72, t * (n % 2 ? 2.2 : -0.6), () => { g.scale(0.88, 0.88); goods[w](0, 0); }); }); const k = ramp(s, 4.4, 7.4), x = lerp(112, 312, k); haze(376, 130, 130, 0.9 * ramp(s, 3, 7)); light(380, 130, 13, GOLD, ramp(s, 3, 6)); if (k > 0) feet(112, x, 262, 1, 0.6, PAUL); me(x, lerp(224, 246, k) - step(now, k > 0 && k < 1), 10, now);
    },
    inhim({ s, now }) {
      const H = 238; scene(H, 0.8, 0.4); const k = ramp(s, 0.8, 5), X = 270, Y = 130; for (let n = 0; n < 7; n++) block(66 + (n % 2 ? 3 : -3), H + 8 - n * 17, 54, 17, k > 0.3 ? PALE : CLAY); // 他从自己垒的高处走下来，走进那团光里；光从四面流到他身上
      haze(X, Y, 190, 0.6 + 0.4 * k); { const q = g.createRadialGradient(X, Y, 0, X, Y, 92); q.addColorStop(0, 'rgba(255,232,176,0.95)'); q.addColorStop(0.55, 'rgba(255,214,130,0.55)'); q.addColorStop(1, 'rgba(255,214,130,0)'); g.fillStyle = q; g.fillRect(X - 92, Y - 92, 184, 184); } rays(X, Y, 84, 112, now, 0.6 + 0.4 * k, GOLD, 36); for (let n = 0; n < 10; n++) flow((t) => [X + Math.cos(n * 0.628) * lerp(84, 14, t), Y + Math.sin(n * 0.628) * lerp(84, 14, t)], now, { n: 3, k: ramp(s, 4, 6), sp: 0.3, ph: n * 0.3, c: '255,250,230' }); const x = lerp(66, X, k), y = lerp(108, Y, k) - Math.sin(Math.PI * k) * 26; light(x, y, 10, PAUL, 1); if (k < 1) haze(x, y, 50, 0.5, PAUL); far(now);
    },
    tomb({ s, now }) {
      const H = 226, k = ramp(s, 0.2, 6.6), o = ramp(s, 2.4, 5.4); sky(0.8); hills(H - 6, L, R, 0.5); ground(H - 4); cross(84, H - 14, 112, { lit: 0.35, now }); poly([[30, H], [60, H - 14], [110, H - 15], [140, H]], '#182445', PALE, 0.8, 1.2); // 一条路，先从十字架底下经过，再到石头滚开的空坟
      poly([[226, H], [238, 176], [262, 142], [306, 124], [360, 128], [420, 118], [520, 150], [620, H]], '#1c284a', PALE, 0.95, 1.6); g.beginPath(); for (let n = 0; n < 6; n++) { g.moveTo(260 + n * 24, 160 - n * 5); g.lineTo(270 + n * 26, 184 - n * 3); } ink(PALE, 0.25, 0.9); haze(312, 190, 120, 0.95 * o); g.beginPath(); g.moveTo(284, H); g.lineTo(286, 188); g.quadraticCurveTo(310, 162, 334, 188); g.lineTo(336, H); g.closePath(); fill('#04060e'); if (o > 0) fill(`rgba(255,226,158,${0.95 * o})`); ink(CLAY, 1, 1.6); rays(310, 196, 34, 80, now, o, GOLD, 26); const sx = lerp(310, 366, o); at(sx, H - 25, o * 2.2, () => { ell(0, 0, 27, 27); fill('#33416b'); ink(LAMP, 1, 1.7); for (const [a, b] of [[-10, -8], [8, -13], [12, 7], [-6, 12]]) { ell(a, b, 4, 2.4, a); ink(LAMP, 0.4, 0.9); } });
      const x = lerp(12, 262, k); feet(12, x, 250, 1, 0.7, PAUL); me(x, 238 - step(now, k < 1), lerp(8, 10.5, o), now, lerp(0.6, 1, cl((x - 110) / 90)));
    },
    graves({ s, now }) {
      const d = ramp(s, 1, 6); sky(1 - 0.4 * d); dawn(0.5 * d); haze(200, 30, 240, 0.85 * d); light(200, 34, 17, GOLD, d); rays(200, 34, 26, 58, now, d); hills(150, L, R, 0.9); ground(150, 0.5); // 一片坟地；一点一点从土里起来，他也在当中
      GRAVES.forEach(([x, y], n) => { const q = ramp(s, 1.4 + ((n * 0.618) % 1) * 3.4, 3.6 + ((n * 0.618) % 1) * 3.4), c = n === 6 ? PAUL : GOLD, Y = lerp(y - 4, y - 66, q); for (const [a, b, w] of [[-14, 5, 7], [-4, 6, 7], [7, 5, 7], [16, 6, 5], [-9, -1, 6.5], [2, -2, 7], [11, 0, 6], [-3, -8, 6], [5, -8, 5]]) { ell(x + a, y + b + 2, w, w * 0.62, a * 0.05); fill('#2c3760'); ink(PALE, 0.7, 1); } if (q > 0.02) { for (let m = 0; m < 5; m++) { ell(x, lerp(y - 4, Y, m / 5), 1.4, 1.4); fill(`rgba(255,226,158,${0.6 * q})`); } haze(x, Y, 34, 0.7 * q, c); } ring(x, Y, 6.4, n === 6 ? PAUL : LAMP, 0.7 * (1 - q), 1.2); light(x, Y, n === 6 ? 8.4 : 6.6, n === 6 ? PAUL : '255,232,176', q); });
    },
    held({ s, now }) {
      const H = 210; scene(H, 1, 0.7); road((t) => [lerp(L, R, t), 236], () => 15, { n: 44 }); const k = ramp(s, 0.2, 7), x = lerp(60, 226, k), gx = lerp(214, 344, k), gy = lerp(150, 96, k); for (const m of [40, 160, 280, 400]) milestone(m, 216, 28); // 他伸手够前面那团光，还差一截；那团光早就流下来，从后面把他托住了
      haze(gx, gy, 130, 0.9); rays(gx, gy, 22, 44, now, 0.9); light(gx, gy, 15, GOLD, 1); const w = ramp(s, 0.4, 2.6); flow((t) => [lerp(gx - 10, x - 16, t), lerp(gy + 8, 204, t) - Math.sin(Math.PI * t) * 26], now, { n: 16, k: w, sp: 0.3, r: 2.2 }); haze(x, 224, 70, 0.8 * w); for (const [r, a, lw] of [[25, 0.25, 12], [23, 0.95, 4.5]]) { g.beginPath(); g.arc(x, 222, r, Math.PI * lerp(1.25, 0.18, w), Math.PI * 1.25); ink('255,226,158', a * cl(w * 4), lw); } for (let n = 0; n < 9; n++) { ell(x + 18 + n * 7, 218 - n * 6, 2.6 - n * 0.2, 2.6 - n * 0.2); fill(`rgba(${PAUL},${0.9 - n * 0.09})`); } for (let n = 1; n < 10; n++) { ell(x - n * 14, 238 + (n % 2) * 5, 3.2, 1.6); fill(`rgba(${PAUL},${0.7 - n * 0.06})`); } me(x, 222 - step(now * 1.3, k < 1), 10, now);
    },
    behind({ s, now }) {
      const H = 196; scene(H, 1, 0.7); const k = ramp(s, 0.2, 7), x = lerp(120, 270, k); road((t) => [lerp(L, R, t), 238], () => 17, { n: 44 }); haze(420, 190, 170, 0.7); // 身后那些旧东西沉进黑里，他不回头，整个人往前探
      [[16, 'law'], [66, 'block'], [-50, 'purse']].forEach(([X, w]) => goods[w](X, 214)); tileHouse(-130, H + 10, 90, 64, 0.5); const e = x - 34, q = g.createLinearGradient(e - 300, 0, e, 0); q.addColorStop(0, `rgba(3,5,12,${0.85 * ramp(s, 0.4, 3)})`); q.addColorStop(0.55, `rgba(3,5,12,${0.68 * ramp(s, 0.4, 3)})`); q.addColorStop(1, 'rgba(3,5,12,0)'); g.fillStyle = q; g.fillRect(L, -400, e - L, 1100); for (let n = 0; n < 9; n++) { const y = 192 + n * 9, l = 34 + ((n * 37) % 40); seg(x - 26 - l, y, x - 26, y, PAUL, 0.12 + 0.3 * Math.abs(Math.sin(now * 3 + n)), 1.4); }
      const st = ramp(s, 1, 4); g.beginPath(); g.moveTo(x, 210); g.quadraticCurveTo(x + 40 * st, 212, x + 74 * st, 205); g.quadraticCurveTo(x + 40 * st, 224, x, 232); g.closePath(); fill(`rgba(${PAUL},0.45)`); me(x, 221 - step(now * 1.6, k < 1), 11, now); milestone(338, 216, 32); milestone(470, 216, 32);
    },
    race({ s, now }) {
      const H = 146; scene(H, 1, 0.6); for (let n = 0; n < 4; n++) box(L, H - 6 - n * 14, R - L, 14, n % 2 ? '#1f2b50' : '#1a2546', PALE, 0.55, 1); people(CROWD, now, 0.6, 2.9); poly([[L, 152], [R, 152], [R, 262], [L, 262]], '#3a3040', CLAY, 0.7, 1.3); for (const y of [180, 208, 236]) seg(L, y, R, y, CLAY, 0.35, 1); box(26, 152, 9, 110, '#8b93b4', FAIR, 0.9, 1); // 跑到终点的石柱前，柱上挂着冠；上面垂下一道光，叫他再往上来
      const k = ramp(s, 0.2, 5), up = ramp(s, 5, 7.6), x = lerp(44, 318, k); box(332, 96, 13, 150, '#8b93b4', FAIR, 1, 1.2); box(326, 90, 25, 7, '#8b93b4', FAIR, 1, 1.2); box(326, 244, 25, 9, '#8b93b4', FAIR, 1, 1.2); { const q = g.createLinearGradient(0, -60, 0, 200); q.addColorStop(0, `rgba(255,226,158,${0.75 * ramp(s, 3, 6)})`); q.addColorStop(1, 'rgba(255,226,158,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(270, -90); g.lineTo(360, -90); g.lineTo(336, 220); g.lineTo(298, 220); g.closePath(); g.fill(); } haze(338, 66, 90, 0.8); wreath(338, 66, 19, 1, now);
      [[166, 0.72, LAMP], [194, 0.8, LAMP], [250, 0.66, LAMP]].forEach(([y, v, c], n) => { const X = 44 + 274 * v * k; for (let m = 1; m < 7; m++) { ell(X - m * 7, y + 1, 2.8 - m * 0.3, 1.5); fill(`rgba(${c},${X - m * 7 > 40 ? 0.6 - m * 0.08 : 0})`); } light(X, y - step(now * 1.7 + n, k < 1) * 1.4, 6, c, 0.95); }); for (let m = 1; m < 11; m++) { ell(x - m * 8, 223, 4.4 - m * 0.35, 2); fill(`rgba(${PAUL},${x - m * 8 > 40 ? 0.8 - m * 0.07 : 0})`); } me(x - 34 * up, lerp(222, 70, up) - step(now * 1.8, k < 1) * 1.5, 10, now);
    },
    fog({ s, now }) {
      const H = 190; scene(H, 0.8, 0.6); const c = ramp(s, 2.6, 6); road((t) => [lerp(-60, 346, t), 250 - 52 * ease(t) + Math.sin(t * 5) * 8], (t) => lerp(18, 5, t), { n: 28 }); haze(352, 176, 110, 0.9 * c); arch(352, 198, 54, 58, { inside: `rgba(255,220,150,${0.3 + 0.7 * c})` }); // 有几个人停下来，看不清前面；上面的光照下来，雾散了，路就在那里
      const lx = lerp(236, 250, c); haze(lx, 10, 150, 0.8 * c); rays(lx, 10, 26, 60, now, c, GOLD, 30); light(lx, 10, 14, GOLD, c); flow((t) => [lerp(lx, 150, t) + Math.sin(t * 8) * 10, lerp(26, 214, t)], now, { n: 12, k: c, sp: 0.25 }); flow((t) => [lerp(lx, 330, t), lerp(26, 188, t)], now, { n: 12, k: c, sp: 0.25, ph: 0.3 });
      for (let n = 0; n < 15; n++) { const x = 176 + ((n * 0.618) % 1) * 230 + Math.sin(now * 0.4 + n) * 8, y = 128 + ((n * 0.37) % 1) * 112; const a = 0.95 * (1 - c), X = x + (n % 2 ? 1 : -1) * 120 * c; if (a < 0.02) continue; g.save(); g.globalAlpha = a * 0.5; for (const [dx, w, h] of [[-24, 26, 13], [0, 36, 20], [26, 28, 14]]) { ell(X + dx, y, w, h); fill('#76829f'); } g.restore(); } [[60, 240, 0], [92, 246, 1], [40, 252, 2], [128, 236, 3]].forEach(([x, y, n]) => { const w = ramp(s, 5 + n * 0.2, 7.4) * 60; both(x + w, y - 8 - w * 0.14, 7.4, c); });
    },
    pace({ s, now }) {
      const H = 178; scene(H, 1, 0.7); const k = ramp(s, 0.2, 7.2), f = (t) => [lerp(-40, 430, t), 244 - 40 * t + Math.sin(t * 6) * 5]; g.beginPath(); for (let n = 0; n <= 30; n++) g.lineTo(f(n / 30 * 1.7 - 0.7)[0], f(cl(n / 30 * 1.7 - 0.7, -0.4, 1.3))[1]); ink('46,54,84', 1, 34); milestone(96, 206, 34); milestone(232, 196, 34); milestone(368, 184, 30); // 走到哪一块里程石，就从那里接着走；后一个踩着前一个的脚印，一步不乱
      const h = lerp(0.36, 0.84, k); for (let n = 0; n < 34; n++) { const t = n * 0.03 - 0.1; if (t > h) break; const [x, y] = f(t); ell(x, y + (n % 2 ? 5 : -4), 5, 2.4); fill('rgba(255,226,158,0.75)'); } for (let n = 0; n < 7; n++) { const t = h - n * 0.066, [x, y] = f(t); both(x, y - 11 - Math.abs(Math.sin(k * 26)) * 4 * (k < 1 ? 1 : 0), 7.2, 0.4 + 0.6 * ramp(s, 2, 6)); }
    },
    copy({ s, now }) {
      const H = 194; scene(H, 1, 0.7); tileHouse(-80, H, 90, 60, 0.6); tileHouse(490, H, 90, 60, 0.8); K.palm(30, H, 56, 0.6);  const k = ramp(s, 0.2, 7), X0 = lerp(118, 318, k); // 他挑着水走在前头；后面的人看着他，一个个也挑起来，照样走
      [[0, PAUL, 10], [-62, TIM, 8], [-122, LAMP, 7.4], [-180, LAMP, 7.4], [-238, LAMP, 7.4]].forEach(([d, c, r], n) => { const q = n ? ramp(s, 0.4 + n * 0.8, 1.6 + n * 0.8) : 1, x = X0 + d, y = 224 + (n % 2) * 4 - step(now + n * 0.6, k < 1); haze(x, y, r * 5, 0.45, c); g.beginPath(); g.moveTo(x - 21, y - 7 + 26 * (1 - q)); g.quadraticCurveTo(x, y - 17 + 30 * (1 - q), x + 21, y - 7 + 26 * (1 - q)); ink(CLAY, q > 0.02 ? 1 : 0.4, 2.8); for (const e of [-1, 1]) { seg(x + e * 20, y - 8 + 26 * (1 - q), x + e * 20, y + 2 + 18 * (1 - q), PALE, 1, 1.1); jar(x + e * 20, y + 21, 20, 1); } light(x, y, r, c, 1); });
    },
    tears({ s, now }) {
      const H = 240; scene(H, 0.6, 0.3); poly([[300, 202], [322, 180], [350, 174], [380, 182], [420, 204], [480, H], [270, H]], '#182445', PALE, 0.8, 1.3); cross(350, 180, 84, { lit: 0.3, now }); const w = ramp(s, 0.6, 7); [[322, 214, 0], [344, 226, 1], [372, 214, 2], [394, 230, 3]].forEach(([x, y, n]) => { const X = x + lerp(0, 90 + n * 16, w), a = lerp(1, 0.35, w); feet(x, X, y + 8, 1, 0.4); light(X, y - step(now + n, w < 1), 6.4, RED, a); }); // 他边写边掉泪，字被打湿化开；那些人背对着十字架走远
      papyrus(136, 124, 232, 118, { write: cl(0.35 + s / 14), pen: 1, cols: 3 }); lamp(60, H + 4, 1, now); for (let n = 0; n < 5; n++) { const x = [84, 122, 60, 156, 106][n], y = [112, 138, 150, 104, 160][n], T = 0.6 + n * 1.25, q = cl((s - T) / 0.8), sp = ramp(s, T + 0.8, T + 2); if (q > 0 && q < 1) { const Y = lerp(20, y, q * q); g.beginPath(); g.moveTo(x, Y - 15); g.quadraticCurveTo(x + 10, Y + 2, x, Y + 8); g.quadraticCurveTo(x - 10, Y + 2, x, Y - 15); fill('rgb(160,204,248)'); } if (sp > 0) { for (let m = 3; m > 0; m--) { ell(x, y, 5 + 6 * m * sp, 4 + 4.4 * m * sp); fill('rgba(74,92,150,0.4)'); } ell(x, y, 7 * sp, 5 * sp); fill('rgba(160,204,248,0.8)'); } } me(150, 206, 10, now);
    },
    belly({ s, now }) {
      const H = 212, k = ramp(s, 0.6, 5), c = ramp(s, 3.4, 7); scene(H, 0.4, 0.3); box(150, 176, 100, 44, '#26335a', PALE, 1, 1.4); box(142, 168, 116, 9, '#2d3c6a', PALE, 1, 1.3); // 祭坛上供的是一只大肚子的瓮，吃的喝的全往里填；他们只顾低头看它，脚下的地裂开了
      const W = lerp(30, 52, k); haze(200, 124, 90, 0.5, RED); g.beginPath(); g.moveTo(186, 84); g.bezierCurveTo(200 - W * 1.5, 104, 200 - W * 1.3, 162, 182, 168); g.lineTo(218, 168); g.bezierCurveTo(200 + W * 1.3, 162, 200 + W * 1.5, 104, 214, 84); g.closePath(); fill('#6a4330'); ink(CLAY, 1, 2.2); ell(200, 84, 15, 4.5); fill('#120a0c'); ink(CLAY, 1, 1.7); for (const v of [112, 120]) { g.beginPath(); g.ellipse(200, v, W * 1.02, 7, 0, 0.1, Math.PI - 0.1); ink(CLAY, 0.6, 1.1); } for (let n = 0; n < 7; n++) { const t = (s * 0.42 + n / 7) % 1; if (s > 7.4) break; const e = n % 2 ? 1 : -1, x = lerp(200 + e * 116, 200, t), y = lerp(208, 80, t) - Math.sin(Math.PI * t) * 34; if (n % 3 === 0) loaf(x, y, 1.1); else if (n % 3 === 1) grapes(x, y, 0.8); else cup(x, y, 16); }
      for (const [x, y] of [[70, 222], [100, 234], [126, 224], [274, 224], [300, 234], [330, 222], [46, 236], [354, 236]]) { light(x, y + 16 * c, 7, RED, lerp(0.9, 0.35, c)); } if (c > 0.02) { const X = [30, 58, 74, 108, 130, 168, 192, 226, 250, 288, 312, 344, 372], T = X.map((x, n) => [200 + (x - 200) * lerp(0.7, 1, c), 236 + (n % 2 ? 7 : 0) + (n % 3) * 3]); path([...T, [T[12][0] - 14, 262], [T[12][0] + 6, 290], [T[12][0] - 10, 420], [T[0][0] + 12, 420], [T[0][0] - 8, 290], [T[0][0] + 10, 262]]); g.closePath(); fill(`rgba(2,2,6,${c})`); path(T); ink(RED, 0.85 * c, 1.8); for (const [n, d] of [[0, -1], [12, 1]]) { path([T[n], [T[n][0] + d * 22, T[n][1] - 5], [T[n][0] + d * 38, T[n][1] + 5], [T[n][0] + d * 64, T[n][1]]]); ink(RED, 0.7 * c, 1.6); } } loaf(60, 214, 1.2); cup(344, 214, 20); loaf(-60, 226, 1.2); jar(460, 230, 44, 0.8);
    },
    above({ s, now }) {
      const H = 246, k = ramp(s, 0.6, 5); sky(1); hills(H - 26, L, R, 0.6); ground(H - 26, 0.4); [[36, 62, 40], [108, 56, 46], [292, 56, 46], [364, 62, 40], [-50, 70, 44], [-140, 70, 50], [452, 70, 44], [540, 70, 50]].forEach(([x, w, h]) => tileHouse(x, H - 18, w, h, 0.5)); arch(200, H - 18, 52, 56); // 他们住在地上的城里，名字却登记在上面那座光的城
      haze(200, 60, 260, 0.9 * k); fade(0.25 + 0.75 * k, () => { for (const [x, w, h] of [[-120, 120, 38], [0, 110, 50], [110, 100, 62], [290, 100, 62], [400, 110, 50], [520, 120, 38]]) { box(x - w / 2, 92 - h, w, h, 'rgba(196,146,66,0.55)', FAIR, 1, 1.4); for (let u = x - w / 2; u < x + w / 2 - 8; u += 18) box(u, 84 - h, 10, 9, 'rgba(214,164,80,0.8)', FAIR, 1, 1.1); g.beginPath(); for (let r = 1; r < h / 13; r++) { g.moveTo(x - w / 2, 92 - r * 13); g.lineTo(x + w / 2, 92 - r * 13); for (let u = x - w / 2 + 8 + (r % 2) * 12; u < x + w / 2; u += 25) { g.moveTo(u, 92 - r * 13); g.lineTo(u, 105 - r * 13); } } ink(FAIR, 0.35, 0.8); } g.beginPath(); g.rect(158, 12, 84, 80); fill('rgba(214,164,80,0.7)'); ink(FAIR, 1, 1.6); g.beginPath(); g.moveTo(180, 92); g.lineTo(180, 58); g.arc(200, 58, 20, Math.PI, TAU); g.lineTo(220, 92); g.closePath(); fill('rgb(255,246,214)'); ink(FAIR, 1, 1.4); seg(L, 92, R, 92, FAIR, 0.9, 1.6); });
      [[48, 250], [84, 240], [122, 250], [160, 242], [240, 242], [278, 250], [316, 240], [352, 250]].forEach(([x, y], n) => { const q = ramp(s, 1.4 + n * 0.4, 3.4 + n * 0.4), X = lerp(x, 200, 0.55); for (let m = 0; m < 20; m++) { const t = m / 20; if (t > q) break; ell(lerp(x, X, t), lerp(y - 10, 96, t), 1.5, 1.5); fill('rgba(255,226,158,0.8)'); } both(x, y, 7, q); });
    },
    wait({ s, now }) {
      const H = 222, k = ramp(s, 1, 6.4); sky(1 - 0.3 * k); haze(200, 16, lerp(80, 260, k), 0.95 * k); rays(200, 12, 26, lerp(40, 100, k), now, k, GOLD, 38); light(200, lerp(-40, 26, k), lerp(8, 20, k), GOLD, k); K.clouds(0.95, 130 * k); hills(H - 8, L, R, 0.8); ground(H); for (const [x, w, h] of [[70, 120, 78], [330, 120, 78], [-70, 110, 60], [470, 110, 60]]) { box(x - w / 2, H + 8 - h, w, h, '#1c2849', PALE, 0.95, 1.4); box(x - w / 2 - 4, H + 2 - h, w + 8, 7, '#2a3966', PALE, 0.95, 1.2); box(x - 10, H - 26, 20, 34, `rgba(250,196,110,0.6)`, CLAY, 1, 1.2); } // 大家站在平屋顶上，抬头等着；云往两边让开
      [[30, 134], [56, 130], [84, 134], [110, 130], [290, 130], [318, 134], [344, 130], [370, 134], [160, 238], [186, 246], [214, 246], [242, 238], [-90, 152], [-50, 152], [450, 152], [490, 152]].forEach(([x, y], n) => { const j = Math.abs(Math.sin(now * 2 + n)) * 4 * k; both(x, y - j, 6.6, k); flow((t) => [lerp(x, 200, t * 0.5), lerp(y - 10, 40, t * 0.6)], now, { n: 3, k: ramp(s, 0.2, 1.6), sp: 0.25, ph: n * 0.23, r: 1.4, c: LAMP, a: 0.7 }); });
    },
    change({ s, now }) {
      const H = 232; scene(H, 0.9, 0.4); haze(200, 28, 240, 0.95); rays(200, 32, 28, 60, now, 1, GOLD, 34); light(200, 32, 20, GOLD, 1); // 一只只有裂纹的旧陶灯，光弱得快看不见；照到的那一刻全变了，亮得和上面那团光一样
      [[52, 212], [126, 228], [200, 212], [274, 228], [348, 212], [-40, 226], [440, 226], [-130, 212], [530, 212]].forEach(([x, y], n) => { const T = 0.8 + n * 0.75, k = ramp(s, T, T + 2); flow((t) => [lerp(200, x, t), lerp(54, y - 18, t)], now, { n: 6, k: ramp(s, T - 0.6, T + 0.6), sp: 0.4, ph: n * 0.2, a: 0.8 }); haze(x, y - 14, 74, 0.95 * k); if (k > 0) rays(x, y - 14, 18, 36, now + n, k, GOLD, 20); fade(1 - k, () => { g.beginPath(); g.moveTo(x - 20, y - 18); g.quadraticCurveTo(x - 22, y + 4, x - 9, y + 6); g.lineTo(x + 9, y + 6); g.quadraticCurveTo(x + 22, y + 4, x + 20, y - 18); g.quadraticCurveTo(x, y - 9, x - 20, y - 18); g.closePath(); fill('#4a3a34'); ink(CLAY, 0.8, 1.4); path([[x - 6, y - 12], [x - 2, y - 5], [x - 7, y + 1], [x - 2, y + 5]]); ink('20,14,14', 1, 1.6); path([[x + 11, y - 14], [x + 7, y - 7], [x + 11, y - 1]]); ink('20,14,14', 1, 1.4); light(x, y - 17, 3.6, LAMP, 0.5); }); light(x, y - 14, 12 * k + 0.1, GOLD, k); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
