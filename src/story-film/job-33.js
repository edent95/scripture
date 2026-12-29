// 《约伯记》第 33 章的画面：以利户对约伯一个人说，上帝用梦和病痛说话。画他说到的东西：泥土、木枷、夜里的梦、病床、坑、赎价。
// 光色见 job-kit.js；梦里和病床边的那个人不是约伯，用蓝白。病人的光停在床的旁边，不放在床上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { ASH, ELIHU, ELIPHAZ, FRIENDS, HOLY, RED } from './job-kit.js';
import { EA, eli, emod, solo } from './job-32.js';

export const BEATS = [
  { at: '这一章他专对约伯一个人说', set: 'face', dur: 6.5, p: {} },
  { at: '全能者的气息使我活着', set: 'clay', dur: 6.5, p: { a: 1 } },
  { at: '我也是从泥土里捏出来的', set: 'clay', dur: 7, p: { a: 1, b: 1 } },
  { at: '把我的脚夹进木枷', set: 'stocks', dur: 7, p: {} },
  { at: '上帝比人大', set: 'greater', dur: 6.5, p: { big: 1 } },
  { at: '说人的话他一概不回答呢', set: 'greater', dur: 7, p: { big: 0.55, ask: 1 } },
  { at: '一次，两次，人却没有察觉', set: 'twice', dur: 7.5, p: {} },
  { at: '在沉睡落到人身上', set: 'dream', dur: 7.5, p: {} },
  { at: '把给他们的管教盖上印', set: 'seal', dur: 7, p: {} },
  { at: '他拦住人的性命', set: 'hold', dur: 7, p: {} },
  { at: '浑身的骨头疼个不停', set: 'bed', dur: 6.5, p: { pain: 1 } },
  { at: '连最想吃的美味也不要', set: 'food', dur: 7, p: {} },
  { at: '他的性命靠近了坑', set: 'brink', dur: 7, p: {} },
  { at: '是一千个里的一个', set: 'one', dur: 7.5, p: {} },
  { at: '我已经得了赎价', set: 'ransom', dur: 7.5, p: {} },
  { at: '他又回到年轻力壮的日子', set: 'young', dur: 7, p: {} },
  { at: '歪曲了正直的事', set: 'sing', dur: 7, p: {} },
  { at: '他的生命要看见光', set: 'see', dur: 7, p: {} },
  { at: '这一切事，上帝都对人做', set: 'thrice', dur: 8.5, p: {} },
  { at: '最后他对约伯说', set: 'end', dur: 6, p: {} },
];
const START = { ...solo(BEATS), clay: { a: 0, b: 0 }, greater: { big: 0, ask: 0 }, bed: { pain: 0 } };

const sets = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg, sky, dawn } = K;
  const E = eli(K), { J, T, field, line, words, cloud, bank, rock, pit, house, man, glow, dim, ground, bez, along } = E;
  const WOOD = '#5a4030', WL = '214,170,122';
  /** 矮木床，床面中点 (x, y)，半宽 w。上面只有一张铺平的席 */
  const bed = (x, y, w) => { for (const e of [-1, 1]) { seg(x + e * (w - 5), y + 4, x + e * (w - 5), y + 30, WL, 1, 6); seg(x + e * (w - 16), y + 4, x + e * (w - 16), y + 22, WL, 0.5, 4); } path([[x - w + 12, y - 12], [x + w - 12, y - 12], [x + w, y], [x - w, y]]); g.closePath(); fill('#39405f'); ink(PALE, 0.9, 1.1); for (let n = 1; n < 12; n++) seg(lerp(x - w + 12, x + w - 12, n / 12), y - 11, lerp(x - w, x + w, n / 12), y - 1, PALE, 0.25, 0.6); g.beginPath(); g.rect(x - w, y, w * 2, 6); fill(WOOD); ink(WL, 1, 1.2);
    path([[x - w - 3, y + 6], [x - w - 5, y - 30], [x - w + 9, y - 41], [x - w + 13, y - 12]]); g.closePath(); fill(WOOD); ink(WL, 1, 1.4); for (const q of [0.3, 0.6]) seg(x - w - 4, lerp(y + 4, y - 28, q), x - w + 12, lerp(y - 12, y - 40, q), WL, 0.5, 0.9); // 床头板
    for (let n = 0; n < 3; n++) { path([[x + w * 0.42, y - 5 - n * 4], [x + w * 0.5, y - 10 - n * 4], [x + w * 0.86, y - 10 - n * 4], [x + w * 0.86, y - 5 - n * 4]]); g.closePath(); fill('#7a5a4a'); ink('236,194,160', 1, 0.9); } };
  /** 屋里：泥砖墙、一个小窗 */
  const room = (F) => { sky(0.3); g.fillStyle = '#191f38'; g.fillRect(L, -400, R - L, 400 + F); for (let y = -56, m = 0; y < F; y += 16, m++) { seg(L, y, R, y, PALE, 0.09, 0.6); for (let x = L + (m % 2) * 20; x < R; x += 40) seg(x, y, x, y + 16, PALE, 0.07, 0.6); } ground(F); };
  const pitField = (F, x, w, now) => { field(F); pit(x, F, w, 170, now); };

  return E.watch({
    face({ s, now }) {
      // 三个朋友退在远处；以利户一个人走近约伯，话只朝着他去
      const k = ramp(s, 0.5, 3), F = 132; field(F, 0.95, 0.8); [40, 62, 84].forEach((x, n) => man(x, 128 + (n % 2) * 3, 2.8, FRIENDS[n], now, 0, 0.7));
      for (let n = 0; n < 26; n++) { const [a, b, c] = EA[n + 9]; ell(262 + (a - 0.5) * 120, 220 + b * 24, 1.4 + c * 2, 1 + c); fill(`rgba(${ASH},0.45)`); } path([[312, 226], [322, 217], [330, 229]]); g.closePath(); fill('#5a4034'); ink('206,150,110', 0.9, 1);
      const x = lerp(20, 128, k); man(x, 186, lerp(7, 12, k), ELIHU, now); man(268, 196, 13, GOLD, now); for (let n = 0; n < 3; n++) { const u = emod(now * 0.26 + n / 3, 1), q = lerp(x + 18, 246, u); g.beginPath(); g.ellipse(q, lerp(187, 195, u), 4, 12, 0, -1.3, 1.3); ink(ELIHU, k * 0.9 * Math.sin(Math.PI * u), 1.6); }
    },

    clay({ s, now, p }) {
      // 一片湿泥地，捏走一块就留下一个坑；两块泥是从同一处捏起来的，气息吹进去，泥里亮起一点光
      sky(0.85); K.hills(166, L, R, 0.7); g.fillStyle = '#3d2f33'; g.fillRect(L, 168, R - L, 500); seg(L, 168, R, 168, '206,160,130', 0.9, 1.4); for (let n = 1; n < 7; n++) for (let x = L + (n % 2) * 40; x < R; x += 90) { g.beginPath(); g.moveTo(x, 168 + n * n * 2.8); g.quadraticCurveTo(x + 26, 172 + n * n * 2.8, x + 58, 168 + n * n * 2.8); ink('206,160,130', 0.22, 0.8); }
      const lump = (x, k, c, seed, Z, H) => { if (k <= 0.02) return; const u = ease(k * 2), y = lerp(212, H, u), z = lerp(0.6, 1, u) * Z; at(200 + (x - 200) * 0.28, 212 + (x > 200 ? 7 : 0), 0, () => { path([[-26 * u, -2], [-14 * u, -9 * u], [6 * u, -7 * u], [27 * u, -8 * u], [31 * u, 3 * u], [12 * u, 10 * u], [-8 * u, 7 * u], [-23 * u, 8 * u]]); g.closePath(); fill('#1f181f'); ink('206,160,130', 0.7 * u, 1); }); at(x, y, 0, () => { g.scale(z, z); g.beginPath(); g.moveTo(-27, 8); g.bezierCurveTo(-34, -12, -20, -30, -2, -27); g.bezierCurveTo(20, -32, 33, -12, 28, 7); g.bezierCurveTo(26, 26, 8, 30, -6, 26); g.bezierCurveTo(-20, 27, -26, 18, -27, 8); g.closePath(); fill('#6e5044'); ink('232,186,152', 1, 1.6); for (const [a, b, r, q] of [[-12, -8, 9, 0.4], [12, 6, 10, 2.4], [2, 18, 8, 3.6]]) { g.beginPath(); g.arc(a, b, r, q, q + 1.9); ink('232,186,152', 0.5, 1); } }); const b = ramp(k, 0.5, 1); J.above(b * 0.55, x, H + 20); for (let n = 0; n < 12; n++) { const [a, v] = EA[n + seed], t = emod(v + now * 0.22, 1); ell(x + (a - 0.5) * 34, lerp(-40, H - 16, t), 1.1, 2.6); fill(`rgba(${HOLY},${b * 0.7 * Math.sin(Math.PI * t)})`); } glow(x, H, 52 * b * Z, 48 * b * Z, c, 0.55 * b); man(x, H - 1, 10 * b * Z, c, now, 0, b); };
      lump(116, p.a, ELIHU, 4, 0.85, 142); lump(262, p.b, GOLD, 30, 1.35, 108);
    },

    stocks({ s, now }) {
      // 上下两根厚木头合起来，把一条金线（约伯的路）夹住；四周每一条路上都有光照着
      const k = ramp(s, 0.6, 2.8), w = ramp(s, 3, 5.6), F = 146; field(F, 0.95, 0.8);
      const WAY = [[200, 196, L, 172], [200, 196, 40, 262], [200, 196, 360, 262], [200, 196, R, 172], [200, 196, 150, F], [200, 196, 262, F]]; WAY.forEach(([a, b, c, d], n) => { seg(a, b, c, d, PALE, 0.4, 7); seg(a, b, c, d, '30,42,76', 1, 5); if (w > 0) { const u = 0.55, x = lerp(a, c === L || c === R ? (c < 0 ? -40 : 440) : c, u), y = lerp(b, c === L || c === R ? lerp(b, d, 0.39) : d, u); dim(w, () => { g.save(); const q = g.createLinearGradient(0, y - 130, 0, y); q.addColorStop(0, `rgba(${HOLY},0)`); q.addColorStop(1, `rgba(${HOLY},0.4)`); path([[x - 5, y - 130], [x + 5, y - 130], [x + 17, y], [x - 17, y]]); g.closePath(); g.fillStyle = q; g.fill(); g.restore(); ell(x, y, 17, 5); fill(`rgba(${HOLY},0.35)`); }); } });
      const beam = (y, h) => { g.beginPath(); g.rect(128, y, 144, h); fill(WOOD); ink(WL, 1, 1.6); for (let n = 1; n < 4; n++) { g.beginPath(); g.moveTo(130, y + (h * n) / 4); g.quadraticCurveTo(200, y + (h * n) / 4 + (n % 2 ? 2 : -2), 270, y + (h * n) / 4); ink(WL, 0.35, 0.8); } };
      beam(200, 22); beam(lerp(120, 176, k), 22); for (const x of [140, 260]) seg(x, lerp(118, 172, k), x, 226, WL, 1, 5); // 两边的木销
      for (const x of [160, 184, 214, 238]) { ell(x, 199, 6, 4.6); fill('#0a0f1e'); ink(x > 200 ? GOLD : WL, 0.9, 1.1); } for (const x of [214, 238]) { g.beginPath(); g.moveTo(x, 199); g.bezierCurveTo(x + 2, 226, 296, 214, 306, 236); ink(GOLD, 0.95, 2); } man(308, 238, 9, GOLD, now);
    },

    greater({ s, now, p }) {
      // 地上一点金光，上面的光没有边；他把一句一句话往上送
      const F = 226; sky(0.95); const b = p.big; g.save(); const q = g.createLinearGradient(0, -120, 0, F); q.addColorStop(0, `rgba(${HOLY},${0.75 * b})`); q.addColorStop(0.5, `rgba(${HOLY},${0.28 * b})`); q.addColorStop(1, `rgba(${HOLY},0)`); g.fillStyle = q; g.fillRect(L, -400, R - L, 400 + F); g.restore(); for (let n = 0; n < 6; n++) { ell(200, -190, 260 + n * 34 + Math.sin(now * 0.5 + n) * 3, 200 + n * 26); ink(HOLY, 0.4 * b * (1 - n * 0.13), 1.2); }
      K.hills(F - 3, L, R, 0.6); ground(F); man(200, F - 7, 5.5, GOLD, now);
      if (p.ask > 0.01) for (let n = 0; n < 9; n++) { const u = emod(now * 0.16 + n / 9, 1), x = 200 + Math.sin(n * 2.4) * 40 * u, y = lerp(F - 16, 40, u); at(x, y, Math.sin(n) * 0.3, () => { g.beginPath(); g.rect(-6, -4.5, 12, 9); g.fillStyle = `rgba(110,82,60,${p.ask * Math.sin(Math.PI * u)})`; g.fill(); ink(GOLD, p.ask * Math.sin(Math.PI * u), 1); for (const v of [-1.6, 1.4]) seg(-3.6, v, 3.6, v, GOLD, 0.7 * p.ask * Math.sin(Math.PI * u), 0.8); }); }
    },

    twice({ s, now }) {
      // 夜里的村子，灯都灭了。光从上面过了一次，又过一次，没有一扇窗亮起来
      const F = 206; field(F); const pass = (a, b) => Math.sin(Math.PI * cl((s - a) / (b - a))); const HS = [[-330, 28, 34], [-240, 34, 42], [-150, 28, 32], [-66, 32, 44], [38, 27, 38], [104, 33, 52], [180, 29, 36], [250, 34, 48], [330, 28, 38], [420, 32, 46], [510, 28, 34], [600, 34, 44], [700, 28, 36]];
      const still = Math.max(pass(0.4, 3.4), pass(3.6, 7.6), 0.55 * ramp(s, 5.6, 7)); J.above(still, 200, F); for (const [a, b] of [[0.4, 3.4], [3.6, 7.6]]) { const u = cl((s - a) / (b - a)); if (u > 0 && u < 1) glow(200, lerp(-60, 190, u), 420, 40, HOLY, 0.6 * Math.sin(Math.PI * u)); }
      for (const [n, y] of [[0, 58], [1, 104]]) { const on = ramp(s, n ? 6 : 2.6, n ? 7 : 3.4); for (let m = 0; m < 5; m++) { const P = []; for (let x = L; x <= R; x += 12) P.push([x, y + m * 3 + Math.sin(x * 0.02 + now * 0.5 + m * 0.3 + n * 2) * 5]); path(P); ink(HOLY, on * (0.6 - m * 0.1), 1.8 - m * 0.2); } }
      for (const [x, w, h] of HS) house(x, F + 1, w, h, 0); for (const [n, x] of [70, 146, 216, 292].entries()) ring(x, F + 12, 3.4 + (n % 2), LAMP, 0.55, 1);
    },

    dream({ s, now }) {
      // 屋里黑着，人睡着了（光暗着，停在席子旁边）。梦里：路上的一点光走到半路，掉头往回走
      const F = 206; room(F); T.mat(116, F + 12, 40, PALE, 0.8); man(186, F + 2, 6, LAMP, now, 0, 0.5 + 0.08 * Math.sin(now * 1.2)); J.jar(330, F + 8, 34, 0.7); J.jar(306, F + 9, 24, 0.6);
      const k = ramp(s, 0.6, 2.6); for (const [x, y, r] of [[196, 184, 4], [204, 168, 6.5]]) { ell(x, y, r * k, r * 0.8 * k); fill('#22335c'); ink(HOLY, 0.7 * k, 1); }
      dim(k, () => { cloud(204, 104, 142, { lit: 0.75, dark: '#263a68' }); const P = bez(96, 112, 180, 84, 258, 108, 30), u = ramp(s, 2.4, 4.4) - 0.62 * ramp(s, 4.8, 7.2); path(P); ink(GOLD, 0.7, 7); path(P); ink('48,66,112', 1, 5); rock(292, 122, 15, 25, RED, '#4a2c38'); const [x, y] = along(P, u * 0.92); for (let m = 0; m < 12; m++) { const [a, b] = along(P, (m / 12) * 0.92); if (m / 12 < ramp(s, 2.4, 4.4)) { ell(a, b + 2, 1.8, 1); fill(`rgba(${LAMP},0.6)`); } } light(x, y - 6, 6, LAMP, 1); });
    },

    seal({ s, now }) {
      // 滚筒印在一条湿泥上滚过去，花纹就留下来，定住了
      const F = 210, k = ramp(s, 0.6, 5.4), x0 = 74, x1 = 326; field(F, 0.9, 0.7); J.above(0.4, 200, F); path([[x0 - 14, 154], [x1 + 10, 150], [x1 + 16, 206], [x0 - 10, 210]]); g.closePath(); fill('#77594a'); ink('236,194,160', 1, 1.7);
      const X = lerp(x0 + 6, x1 - 12, k); g.save(); g.beginPath(); g.rect(x0 - 6, 140, X - x0 + 6, 80); g.clip(); for (let n = 0; n < 12; n++) { const x = x0 + 8 + n * 22; seg(x, 159, x, 201, '58,38,34', 1, 1.6); if (n % 2) { ring(x + 11, 170, 5, '58,38,34', 1, 1.6); for (const e of [-1, 0, 1]) seg(x + 11, 200, x + 11 + e * 6, 184, '58,38,34', 1, 1.6); } else { path([[x + 4, 198], [x + 11, 178], [x + 18, 198]]); ink('58,38,34', 1, 1.6); path([[x + 5, 172], [x + 11, 163], [x + 17, 172]]); ink('58,38,34', 1, 1.6); } } for (const y of [159, 201]) seg(x0 - 4, y, X, y, '58,38,34', 1, 1.6); g.restore();
      at(X + 4, 178, 0, () => { g.beginPath(); g.rect(-9, -31, 18, 62); fill('#2f5c78'); ink(LAMP, 1, 1.4); for (let n = 0; n < 4; n++) { const y = -26 + emod(n * 15 + X * 0.5, 60) - 0; seg(-8, Math.min(28, y), 8, Math.min(28, y - 3), LAMP, 0.6, 1); } ell(0, -31, 9, 3); fill('#4b80a0'); ink(LAMP, 1, 1.1); seg(0, -34, 0, -44, GOLD, 1, 2.4); });
    },

    hold({ s, now }) {
      // 一点光往坑边走，光从上面落下来横在前面，他停住了；对面立着的矛也够不到他
      const F = 186, k = ramp(s, 0.2, 2.8), h = ramp(s, 1.8, 3.8); pitField(F, 252, 44, now); const x = lerp(20, 158, k); for (let m = 0; m < 16; m++) { const q = lerp(20, 158, m / 16); if (q < x - 5) { ell(q, F + 8 + (m % 2 ? 2.4 : -1.4), 2.4, 1.3); fill(`rgba(${LAMP},0.55)`); } }
      for (let n = 0; n < 3; n++) { const q = 336 + n * 15; seg(q, F + 2, q - 12, F - 88 + n * 6, RED, 0.9, 1.8); path([[q - 12 - 4, F - 88 + n * 6], [q - 14.6, F - 104 + n * 6], [q - 8, F - 90 + n * 6]]); g.closePath(); fill('#7a3a34'); ink(RED, 1, 1.1); }
      dim(h, () => { const q = g.createLinearGradient(0, -100, 0, F); q.addColorStop(0, `rgba(${HOLY},0.75)`); q.addColorStop(1, `rgba(${HOLY},0.35)`); g.fillStyle = q; g.fillRect(180, -400, 12, 400 + F); glow(186, F - 40, 50, 110, HOLY, 0.4); }); man(x, F - 8, 9, LAMP, now);
    },

    bed({ s, now, p }) {
      // 一张矮床；人的光在旁边抖，疼从里面一阵一阵泛红
      const F = 212, a = p.pain, q = 0.55 + 0.45 * Math.sin(now * 4.4); room(F); bed(144, 176, 82); const x = 276 + Math.sin(now * 17) * 1.6 * a, y = 172; glow(x, y, 84, 78, RED, a * (0.35 + 0.4 * q)); for (let n = 0; n < 4; n++) { const u = emod(now * 0.7 + n / 4, 1), yy = y + 26 - n * 0.1; g.beginPath(); for (let m = 0; m <= 8; m++) g.lineTo(x - 26 + m * 6.5, yy + 6 + n * 4 + (m % 2 ? 2.4 : -2.4)); ink(RED, a * (0.35 + 0.5 * Math.sin(Math.PI * u)), 1.3); } man(x, y, 11, LAMP, now, 0, 0.9); if (a > 0.1) light(x, y, 6, RED, a * q * 0.8);
    },

    food({ s, now }) {
      // 席上摆好的饼、葡萄、肉汤没有人动；光往后退，越来越细，只剩一圈骨架似的线
      const F = 200, k = ramp(s, 0.8, 5.4); room(F); T.mat(138, F + 22, 78, GOLD, 0.9); T.bowl(96, F + 20, 21, 0.8, 1, now); for (const [x, y] of [[146, F + 18], [150, F + 12], [147, F + 6]]) { ell(x, y, 22, 6); fill('#b98a54'); ink('250,220,160', 1, 1.1); for (const e of [-8, 0, 8]) { ell(x + e, y - 1, 1.6, 0.8); fill('#7a5530'); } } for (const [a, b] of [[0, 0], [8, 1], [-8, 1], [-4, -6], [4, -6], [0, -12], [12, -5], [-12, -5]]) { ell(200 + a, F + 14 + b, 4.6, 4.6); fill('#6a4a8a'); ink('206,176,240', 0.95, 1); } seg(200, F - 2, 204, F - 10, '150,206,186', 1, 1.6);
      const x = lerp(262, 326, k), y = lerp(F - 6, F - 44, k), r = lerp(11, 3, k); man(x, y, r, LAMP, now, 0, lerp(1, 0.65, k)); ring(x, y, 11, LAMP, 0.75 * k, 1); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(x, y, 7.2, n * 1.57 + 0.3, n * 1.57 + 1.2); ink(LAMP, 0.6 * k, 0.9); }
    },

    brink({ s, now }) {
      // 光一点一点挪到坑边，坑里只剩一圈的暗光往上聚
      const F = 176, k = ramp(s, 0.3, 5); pitField(F, 226, 66, now); for (let n = 0; n < 11; n++) { const [a, b, c] = EA[n + 90]; ring(226 + (a - 0.5) * 100, lerp(296, 200 + b * 62, k) + Math.sin(now * 0.8 + n) * 2, 4 + c * 3, n % 3 ? ASH : RED, 0.75, 1.2); } const x = lerp(60, 151, k); man(x, F - 5, lerp(8, 5.5, k), LAMP, now, 0, lerp(0.9, 0.55, k)); path([[158, F], [163, F + 9], [168, F + 3]]); ink(ASH, k, 1.1); for (let n = 0; n < 3; n++) { const u = emod(now * 0.5 + n / 3, 1); ell(166 + n * 3, F + 4 + u * 40, 1.4, 1.4); fill(`rgba(${ASH},${k * (1 - u)})`); }
    },

    one({ s, now }) {
      // 天上一千点光，其中一点下来，停在病人身边，指出一条亮的路
      const F = 208, k = ramp(s, 1.2, 4), q = ramp(s, 4.2, 6.6); sky(0.4); for (let n = 0; n < 620; n++) { const [a, b, c] = EA[n % 400], x = L + emod(a * 1.7 + n * 0.0713, 1) * (R - L), y = -90 + emod(b + n * 0.031, 1) * 150; g.fillStyle = `rgba(${HOLY},${0.35 + 0.5 * c})`; g.fillRect(x, y, 1.7, 1.7); } K.hills(F - 3, L, R, 0.7); ground(F); bed(92, 182, 50);
      const P = bez(226, 20, 250, 110, 186, 164); line(P, k, HOLY, 0.5, 1.2); const W = [...bez(170, 224, 260, 236, 420, 214), ...bez(424, 213, 560, 200, R, 206)]; line(W, q, HOLY, 0.35, 12); line(W, q, GOLD, 1, 2.2);
      man(162, 202, 6, LAMP, now, 0, 0.55 + 0.45 * q); const [x, y] = along(P, k); light(x, y, lerp(2, 9, k), HOLY, 1);
    },

    ransom({ s, now }) {
      // 天平：左边是悬在坑口的性命，右边落下赎价，左边就升起来
      const F = 196, k = ramp(s, 1, 2.6), t = ramp(s, 2.5, 5); pitField(F, 112, 46, now); J.above(0.5 + 0.3 * k, 262, F); const tilt = lerp(-0.42, 0.3, t), P = J.scale(204, 92, 90, tilt); man(P[0][0], P[0][1] - 5, 7.5, LAMP, now, 0, 0.6 + 0.4 * t); const y = lerp(-20, P[1][1] - 1, k); path([[P[1][0] - 15, y + 2], [P[1][0] - 10, y - 14], [P[1][0] + 9, y - 14], [P[1][0] + 15, y + 2]]); g.closePath(); fill('#c79a48'); ink('255,232,170', 1, 1.5); path([[P[1][0] - 10, y - 14], [P[1][0] - 5, y - 18], [P[1][0] + 13, y - 18], [P[1][0] + 9, y - 14]]); g.closePath(); fill('#e6c077'); ink('255,232,170', 1, 1.2); glow(P[1][0], y - 6, 44, 36, GOLD, 0.55);
    },

    young({ s, now }) {
      // 光离开病床跑出去，越跑越亮，一跳一跳；天亮起来
      const F = 212, k = ramp(s, 0.6, 5.6); sky(1 - 0.7 * k); dawn(0.75 * k); K.hills(F - 3, L, R, 0.8); ground(F); bed(66, 186, 46); const H = (u) => [lerp(124, 316, u), F - 9 - Math.abs(Math.sin(u * Math.PI * 4)) * 46 * (0.6 + 0.4 * u)]; path(J.part(Array.from({ length: 61 }, (_, m) => H(m / 60)), k * 0.94)); ink(LAMP, 0.6, 1.3); const [x, y] = H(k * 0.94); glow(x, y, 80 * k, 70 * k, GOLD, 0.6 * k); man(x, y, lerp(5, 13, k), LAMP, now, 0, lerp(0.6, 1, k)); for (let n = 0; n < 14; n++) { const X = 130 + n * 15; J.dim(cl(k * 16 - n), () => { E.N.plant('grass', X, F + 6 + (n % 3) * 7, 0.7, now, n); }); }
    },

    sing({ s, now }) {
      // 他站在众人前面唱。身后走过的路是歪的，没有东西落下来打他
      const F = 150, k = ramp(s, 0.5, 2.6); sky(0.8); dawn(0.35); K.hills(F - 3, L, R, 0.8); ground(F); const P = [[214, F], [196, F + 8], [246, F + 18], [160, F + 38], [200, F + 60]]; for (let n = 0; n < 4; n++) { path([P[n], P[n + 1]]); ink(ASH, 0.8, 4 + n * 2.4); } for (let n = 0; n < 4; n++) { path([P[n], P[n + 1]]); ink('40,48,78', 1, 2.4 + n * 2.2); }
      for (let n = 0; n < 22; n++) { const [a, b, c] = EA[n + 130], e = n % 2 ? 1 : -1; man(200 + e * (72 + a * 230), F + 18 + b * 74, 4 + c * 1.6, LAMP, now, 0, 0.9); } J.above(0.35, 200, F + 70); man(200, F + 58, 11, LAMP, now); for (let n = 0; n < 4; n++) { const u = emod(now * 0.2 + n / 4, 1); ring(200, F + 58, 14 + u * 90, GOLD, k * 0.85 * (1 - u), 1.7); }
    },

    see({ s, now }) {
      // 从坑里看上去：口外是亮的天，他上到口边
      const k = ramp(s, 0.4, 5.2), F = 130; sky(1 - 0.8 * k); dawn(k); g.fillStyle = '#0d1222'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, GOLD, 0.8, 1.4); for (let n = 0; n < 70; n++) { const [a, b, c] = EA[n + 200]; const x = L + a * (R - L); if (Math.abs(x - 200) > 84) { ell(x, F + 12 + b * 130, 2 + c * 4, 1.4 + c * 2); ink(PALE, 0.25, 0.8); } }
      path([[132, F], [146, 300], [254, 300], [268, F]]); g.closePath(); const q = g.createLinearGradient(0, F, 0, 270); q.addColorStop(0, `rgba(214,168,104,${0.75 * k})`); q.addColorStop(1, '#05070f'); fill('#05070f'); path([[132, F], [146, 300], [254, 300], [268, F]]); g.closePath(); g.fillStyle = q; g.fill(); seg(132, F, 146, 300, GOLD, 0.6, 1.4); seg(268, F, 254, 300, GOLD, 0.6, 1.4); E.N.sun(290, 74, 15, now, k); const y = lerp(250, F - 16, k); for (let m = 0; m < 9; m++) { const v = lerp(250, F - 6, m / 9); if (v > y + 14) { ell(200, v, 1.2, 3.4); fill(`rgba(${LAMP},0.6)`); } } man(200, y, lerp(7, 11, k), LAMP, now, 0, lerp(0.55, 1, k));
    },

    thrice({ s, now }) {
      // 一次，两次，三次：每一次都从坑里带上来
      const F = 172; field(F); [[84, 0], [200, 1], [316, 2]].forEach(([x, n]) => { const k = ramp(s, 0.5 + n * 2.4, 2.9 + n * 2.4); pit(x, F, 32, 170, now); J.above(0.75 * k, x, F + 60); const y = lerp(F + 58, F - 34, k); man(x, y, lerp(5.5, 9, k), LAMP, now, 0, lerp(0.4, 1, k)); for (let m = 0; m < 6; m++) { const v = lerp(F + 58, F - 20, m / 6); if (v > y + 10) { ell(x, v, 1.1, 3); fill(`rgba(${LAMP},0.6)`); } } });
    },

    end({ s, now }) { sky(0.95); K.hills(211, L, R, 0.85); J.circle(now, { who: 5, elihu: 1, talk: ramp(s, 0.4, 2) }); glow(200, 177, 46, 40, GOLD, 0.35); },
  });
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
