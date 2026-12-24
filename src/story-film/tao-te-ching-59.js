// 《道德经》第 59 章的画面：村子和对着夜空的供桌；地窖里存着的粮和一下倒光的罐子；下雪以前就堆好的柴；一滴一滴积满的石池；涨起来漫过大石头的水；放多长的绳子都碰不到底的深水；城底下的一大片水；一口泉分到各处，叶子换了几回，水没有断；往下长得很深的树根；日月来来去去还站着的老树。没有情节，只画经文说的关系。
// 和第 1 到 29 章同一套说法：照着道做事的人 = 金光点，别人 = 蓝白光点；硬来的、乱花的 = 橙色（第 29 章）；德 = 金光（第 21、28 章）；从根上来的 = 里面有金光的水（第 6 章的泉）。
// 这一章自己的说法：啬 = 只舀一勺，剩下的收好；积德 = 一滴滴落进池里的金光；国的「母」 = 一口不断的泉。共用的布景在第 54 章。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { BARK, CLAY, HOT, LEAF, STRAW, WARM, props } from './tao-te-ching-54.js';

export const BEATS = [
  { at: '治理百姓、侍奉上天', set: 'rule', dur: 7, p: {} },
  { at: '更好的了', set: 'store', dur: 8, p: {} },
  { at: '这就叫「早服」', set: 'early', dur: 8.5, p: {} },
  { at: '不断地积累德', set: 'pool', dur: 8, p: {} },
  { at: '不断积累德，就', set: 'rock', dur: 8, p: {} },
  { at: '就没人知道他的力量', set: 'depth', dur: 8, p: {} },
  { at: '就可以拥有国家', set: 'city', dur: 7.5, p: {} },
  { at: '治国的根本', set: 'mother', dur: 8.5, p: {} },
  { at: '这就叫根扎得深', set: 'root', dur: 8, p: {} },
  { at: '是长久活着', set: 'long', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

const SNOW = (() => { const q = seeded(5903); return Array.from({ length: 170 }, () => [L + q() * (R - L), q(), 1 + q() * 1.7, q() * TAU]); })();
// 树根：[x0, y0, x1, y1, 粗, 第几层]，原点在树脚
const ROOTS = (() => { const q = seeded(5911), out = []; const grow = (x, y, t, len, w, d) => { let px = x, py = y, a = t; for (let n = 0; n < 3; n++) { a += (q() - 0.5) * 0.5; a *= 0.93; const nx = px + Math.sin(a) * len / 3, ny = py + Math.cos(a) * len / 3; out.push([px, py, nx, ny, w * (1 - n * 0.14), d + n / 3]); px = nx; py = ny; } if (d >= 4) return; for (const e of [-1, 1]) grow(px, py, a + e * (0.24 + q() * 0.4), len * (0.74 + q() * 0.14), w * 0.62, d + 1); }; for (const t of [-1.15, -0.5, 0.05, 0.55, 1.2]) grow(t * 6, 0, t, 42, 8, 0); return out; })();
const STREAMS = [[58, 246, 118, 196], [142, 262, 160, 206], [262, 262, 238, 206], [344, 246, 284, 196]];
const mix = (a, b, k) => a.map((v, n) => Math.round(lerp(v, b[n], k))).join();

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, moon, path, ring, seg, sky } = K;
  const { haze, ground, tufts, dashed, fade, man, sage, shape, box, house, sides, tree, flame, pot, town, stalk, calm } = props(K);
  /** 剖开来看的土 */
  const earth = (H, half, c = '#1b1f38') => { g.fillStyle = c; g.fillRect(L, H, R - L, 700); for (let n = 0; n < 12; n++) { const y = H + 14 + n * 16; for (let x = L; x < R; x += 38) if (Math.abs(x - 200) < half + 40) seg(x + (n % 2) * 19, y, x + (n % 2) * 19 + 15, y + 1, CLAY, 0.17, 0.9); } seg(L, H, R, H, PALE, 0.95, 1.6); };
  const droplet = (x, y, z, c = GOLD) => { haze(x, y, 13 * z, 0.7, c); g.beginPath(); g.moveTo(x, y - 9 * z); g.bezierCurveTo(x + 2 * z, y - 4 * z, x + 5 * z, y, x + 4.6 * z, y + 2 * z); g.arc(x, y + 2 * z, 4.6 * z, 0, Math.PI); g.bezierCurveTo(x - 5 * z, y, x - 2 * z, y - 4 * z, x, y - 9 * z); g.closePath(); fill(`rgb(${WARM})`); };
  /** 地上的雪人家：屋檐上的雪 */
  const cap = (x, y, z, k) => { if (k <= 0.02) return; at(x, y, 0, () => { g.scale(z, z); shape([[-32, -28], [-17, -48], [17, -48], [32, -28], [26, -28 - 5 * k], [15, -48 - 6 * k], [-15, -48 - 6 * k], [-26, -28 - 5 * k]], 'rgba(226,234,252,0.95)', LAMP, k, 1); }); };

  return {
    // 左边是人住的村子，右边是对着天的供桌，热气一直升到星星那里；他走在两边中间
    rule({ s, now, half }) {
      const H = 146, k = ramp(s, 0.4, 5); sky(1); hills(H, L, R, 1); ground(H); tufts(H + 10, 290, half); for (const [x, y, z, o] of [[40, 192, 0.95, 0], [100, 184, 0.85, 1], [66, 236, 1.1, 2], [132, 232, 1, 3], [-60, 200, 1.1, 0], [-180, 220, 1.2, 1]]) { const q = ramp(s, 0.4 + o * 0.6, 1.8 + o * 0.6); haze(x, y - 16, 42, 0.5 * q); house(x, y, z, 0.1 + 0.9 * q); } for (const [x, y, o] of [[24, 252, 0], [102, 256, 1], [150, 250, 2]]) man(x, y + Math.sin(now * 2 + o) * 1.4, 7.4);
      shape([[238, 230], [252, 204], [362, 204], [376, 230]], '#3c3258', CLAY, 1, 1.5); for (let n = 1; n < 4; n++) seg(238 + n * 3.4, 230 - n * 6.4, 376 - n * 3.4, 230 - n * 6.4, CLAY, 0.35, 0.9); box(268, 176, 78, 9, '#6d5348', CLAY, 1, 1.4); for (const x of [274, 333]) box(x, 185, 7, 19, '#5a4238', CLAY, 1, 1.2); pot(286, 177, 24, 1); pot(328, 177, 24, 1); g.beginPath(); g.moveTo(292, 160); g.quadraticCurveTo(296, 176, 307, 176); g.quadraticCurveTo(318, 176, 322, 160); g.closePath(); fill('#2f6d5c'); ink(LEAF, 1, 1.4);
      for (let n = 0; n < 5; n++) { const pts = []; for (let u = 0; u <= k; u += 0.03) pts.push([307 + (n - 2) * (4 + u * 13) + Math.sin(u * 8 + now * 1.4 + n) * (2 + u * 8), 157 - u * 180]); if (pts.length > 1) { path(pts); ink(WARM, 0.62, 1.8); } } haze(307, 20, 120, 0.42 * k); sage(lerp(150, 226, ramp(s, 1, 6)), 214, 10, now);
    },
    // 左：地窖里的粮，他只舀一勺，剩下的盖好；右：有人把罐子一下倒光
    store({ s, now, half }) {
      const H = 128; sky(1); hills(H, L, R, 0.9); earth(H, half); sides(H, 1.1); const take = ramp(s, 0.8, 2.8), shut = ramp(s, 3.4, 5), out = ramp(s, 1.4, 5.6);
      g.beginPath(); g.moveTo(62, H); g.lineTo(58, 150); g.bezierCurveTo(40, 176, 26, 226, 44, 252); g.lineTo(108, 256); g.lineTo(172, 252); g.bezierCurveTo(190, 226, 176, 176, 158, 150); g.lineTo(154, H); g.closePath(); fill('#0c1226'); ink(CLAY, 1, 1.8); g.save(); g.clip(); g.beginPath(); g.moveTo(20, 184); g.quadraticCurveTo(108, 160 + 5 * take, 200, 184); g.lineTo(200, 270); g.lineTo(20, 270); g.closePath(); fill('#c9973f'); ink(WARM, 1, 1.6); for (let n = 0; n < 130; n++) { const x = 34 + ((n * 53) % 150), y = 178 + ((n * 31) % 78); ell(x, y, 2.4, 1.6, n); fill(n % 3 ? '#f0cf82' : '#a8752e'); } g.restore(); haze(108, 206, 90, 0.45);
      const up = Math.sin(Math.min(1, take) * Math.PI) * 0, sx = lerp(108, 44, ramp(s, 2.2, 3.4)), sy = lerp(170, 104, take) + up; at(sx, sy, -0.05, () => { seg(16, -4, 46, -26, CLAY, 1, 4.6); g.beginPath(); g.moveTo(-18, -4); g.bezierCurveTo(-16, 16, 14, 16, 18, -4); g.closePath(); fill('#6d5348'); ink(CLAY, 1, 1.6); g.beginPath(); g.moveTo(-17, -4); g.quadraticCurveTo(0, -20, 17, -4); g.closePath(); fill('#e0b665'); ink(WARM, 1, 1.2); }); light(sx + 50, sy - 30, 9, GOLD, 1); haze(sx + 50, sy - 30, 40, 0.5); fade(shut, () => { const x = lerp(-20, 54, shut); box(x, H - 8, 108, 9, '#6d5348', CLAY, 1, 1.5); for (let n = 1; n < 6; n++) seg(x + n * 18, H - 8, x + n * 18, H + 1, CLAY, 0.8, 1.1); });
      const tip = 1.95 * ramp(s, 0.6, 1.6); at(296, 78, tip, () => pot(0, 28, 66, 0.9 * (1 - out))); light(262, 62, 9, HOT, 1); if (out < 0.98 && s > 1.2) for (let n = 0; n < 34; n++) { const u = (now * 1.1 + n * 0.618) % 1; ell(326 + u * 10 + Math.sin(n * 9) * 6, 92 + u * u * 34, 2.4, 2); fill('#f0cf82'); } for (let n = 0; n < 60; n++) { const q = ramp(out, n / 70, n / 70 + 0.12); if (q > 0) { ell(300 + ((n * 37) % 90) - 6, H - 2 + ((n * 13) % 9), 2.4 * q, 1.7 * q, n); fill(`rgba(200,158,84,${1 - 0.55 * ramp(s, 6, 8)})`); } }
    },
    // 叶子还黄着的时候，柴就一捆捆堆好了；雪下来，屋里是暖的
    early({ s, now, half }) {
      const H = 178, snow = ramp(s, 4.4, 6.6), white = ramp(s, 5.2, 8); sky(1); hills(H, L, R, 0.9); ground(H, 0.8, `rgb(${mix([17, 26, 51], [122, 138, 176], white * 0.75)})`); fade(1 - white * 0.8, () => tufts(H + 10, 290, half)); for (const x of [-90, 492, -330, 735]) tree(x, H + 14, 1.15, now, { full: 1 - 0.86 * snow, c: '214,160,90' }); tree(60, 206, 1.25, now, { full: 0.8 * (1 - 0.95 * snow), c: '214,160,90' }); for (const x of [-210, 610]) { house(x, H + 20, 1.2, 0.8); cap(x, H + 20, 1.2, white); }
      haze(216, 170, 130, 0.4 + 0.4 * snow, HOT); house(216, 232, 2.1, 1); cap(216, 232, 2.1, white); // 柴
      let i = 0; for (let r = 0; r < 4; r++) for (let n = 0; n < 5 - r; n++, i++) { const q = ramp(s, 0.2 + i * 0.25, 1 + i * 0.25); if (q < 0.02) continue; const x = 292 + n * 19 + r * 9.5, y = 224 - r * 16; at(lerp(420, x, q), y - Math.sin(q * Math.PI) * 18, 0, () => { ell(0, 0, 9, 8.4); fill('#8a6a52'); ink(CLAY, 1, 1.4); ell(0, 0, 5, 4.6); ink('74,50,42', 0.9, 1); ell(0, 0, 1.8, 1.6); ink('74,50,42', 0.9, 1); }); if (r === 3 || n === 0 || n === 4 - r) { ell(x, y - 8, 9, 3 * white); fill(`rgba(230,238,252,${white})`); } }
      const gone = ramp(s, 4.4, 5.8); sage(lerp(lerp(384, 270, Math.abs(Math.sin(Math.min(s, 4) * 1.4))), 235, gone), lerp(250, 214, gone), 9.5, now); if (snow > 0) for (const [x, o, r, ph] of SNOW) { if (Math.abs(x - 200) > half + 20) continue; const y = -100 + ((o + now * 0.09) % 1) * 400; ell(x + Math.sin(now + ph) * 8, y, r, r); fill(`rgba(236,242,255,${0.9 * snow})`); }
    },
    // 金色的水一滴滴落进石池，一道道水痕往上升
    pool({ s, now, half }) {
      const H = 118, k = cl((s - 0.4) / 6.8), top = 146, bot = 254, y = lerp(bot - 8, top + 8, k); sky(1); hills(H, L, R, 0.9); earth(H, half); shape([[L, H], [L, 6], [-120, 18], [20, 4], [86, 12], [140, 22], [184, 32], [201, 45], [178, 58], [138, 66], [104, 84], [90, H]], '#223056', LAMP, 1, 1.6); for (const q of [[[86, 12], [74, 50], [50, H]], [[140, 22], [128, 44], [90, 58]], [[20, 4], [26, 50], [4, H]], [[-60, 10], [-70, 60], [-90, H]]]) { path(q); ink(PALE, 0.5, 1); }
      const basin = () => { g.beginPath(); g.moveTo(96, H); g.quadraticCurveTo(92, 226, 136, bot); g.lineTo(268, bot); g.quadraticCurveTo(312, 226, 306, H); g.closePath(); }; basin(); fill('#0b1124'); g.save(); g.clip(); { const q = g.createLinearGradient(0, y, 0, bot); q.addColorStop(0, '#e9c270'); q.addColorStop(1, '#8a6a35'); g.fillStyle = q; } g.beginPath(); for (let x = 80; x <= 320; x += 8) g.lineTo(x, y + Math.sin(x * 0.06 + now * 2) * 1.6); g.lineTo(320, 270); g.lineTo(80, 270); g.closePath(); g.fill(); ink(WARM, 1, 2); for (let n = 0; n < 7; n++) { const yy = lerp(bot - 8, top + 8, n / 7); if (yy > y + 3) seg(80, yy, 320, yy, '110,78,36', 0.55, 1.2); } for (let n = 0; n < 3; n++) { const u = (now * 0.9 + n / 3) % 1; ell(200, y, 6 + u * 60, 1.5 + u * 7); ink('255,246,214', 0.9 * (1 - u), 1.5); } g.restore(); basin(); ink(CLAY, 1, 2.2); haze(200, y, 150, 0.25 + 0.45 * k);
      for (let n = 0; n < 3; n++) { const u = (now * 0.9 + n / 3) % 1, yy = lerp(52, y, u * u); droplet(196, yy, 1.25); } sage(342, H - 10, 9.5, now);
    },
    // 大石头挡住去路；水不急，越涨越高，从石头上面漫过去，流到下面的田里
    rock({ s, now, half }) {
      const H = 212, up = ramp(s, 0.3, 4), over = ramp(s, 3.8, 6.4), lv = lerp(196, 101, up); sky(1); hills(150, L, R, 0.9); g.fillStyle = '#1a2444'; g.beginPath(); g.moveTo(L, 128); g.lineTo(-60, 176); g.lineTo(40, H); g.lineTo(R, H); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.fill(); 
      { g.beginPath(); g.moveTo(206, H + 2); g.lineTo(206, lv); for (let x = 206; x >= L; x -= 9) g.lineTo(x, lv + Math.sin(x * 0.05 + now * 2) * 1.8); g.lineTo(L, H); g.closePath(); const q = g.createLinearGradient(0, lv, 0, H); q.addColorStop(0, '#5b93d6'); q.addColorStop(1, '#234a82'); g.fillStyle = q; g.fill(); for (let n = 0; n < 6; n++) { const y = lv + 5 + n * 17; if (y < H - 4) for (let m = 0; m < 14; m++) { const x = L + ((m * 47 + n * 23 + now * 12) % (150 - L)); seg(x, y, x + 20, y, LAMP, 0.4, 1.2); } } seg(L, lv, lerp(140, 196, up), lv, LAMP, 1, 1.8); }
      g.beginPath(); g.moveTo(L, H + 1); g.lineTo(R, H + 1); ink(PALE, 0.9, 1.5); haze(60, lv + 30, 130, 0.3 * up);
      shape([[132, H + 4], [140, 160], [158, 124], [186, 106], [222, 104], [252, 122], [272, 164], [282, H + 4]], '#4a5880', LAMP, 1, 2); for (const q of [[[186, 106], [178, 150], [150, 188]], [[222, 104], [232, 150], [222, 208]], [[178, 150], [232, 150], [270, 176]]]) { path(q); ink(PALE, 0.55, 1.1); }
      for (let x = 312; x < Math.min(R, 220 + half); x += 13) stalk(x, H - 2, 30 + (x % 3) * 3, now, ramp(s, 5.2, 7.6));
      if (over > 0) { const C = [[120, 102, 1], [160, 101, 3], [196, 100, 5], [226, 99, 6], [248, 110, 8], [264, 134, 10], [275, 168, 10], [286, 200, 9], [312, 213, 7], [360, 216, 5], [470, 216, 5], [640, 216, 5], [R, 216, 5]], F = []; for (let n = 0; n < C.length - 1; n++) { const a = C[Math.max(0, n - 1)], b = C[n], c = C[n + 1], d = C[Math.min(C.length - 1, n + 2)]; for (let u = 0; u < 1; u += 0.1) F.push([0, 1, 2].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * u * u + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * u ** 3))); } const m = Math.max(3, Math.floor(F.length * over)), pts = F.slice(0, m), side = (e, k = 1) => pts.map(([x, y, w], n) => { const p = pts[Math.max(0, n - 1)], q = pts[Math.min(m - 1, n + 1)], t = Math.atan2(q[1] - p[1], q[0] - p[0]); return [x - Math.sin(t) * w * e * k + Math.sin(n * 0.7 - now * 7) * 0.8 * e, y + Math.cos(t) * w * e * k]; }); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill('#4f88cc'); path(side(-1)); ink('240,248,255', 1, 1.8); for (const k of [-0.35, 0.3]) dashed(() => { path(side(1, k)); ink(LAMP, 0.75, 1.3); }, [16, 13], -now * 46); for (let m = 0; m < 6; m++) { const u = (now + m / 6) % 1; ell(294 + Math.cos(m * 2) * 22 * u, 206 - Math.sin(u * Math.PI) * 18, 2.6, 2.6); fill(`rgba(${LAMP},${over})`); } }
      sage(86, lv - 12, 9, now);
    },
    // 几个人往深水里放绳子，放完了也碰不到底；底下是金光
    depth({ s, now, half }) {
      const Y = 88, k = ramp(s, 0.4, 5.6); sky(1); hills(Y, L, R, 0.9); { const q = g.createLinearGradient(0, Y, 0, 300); q.addColorStop(0, '#2c5e9c'); q.addColorStop(0.5, '#152b56'); q.addColorStop(1, '#070d20'); g.fillStyle = q; g.fillRect(L, Y, R - L, 600); } haze(200, 330, 240, 0.35 + 0.3 * ramp(s, 4, 7.6), GOLD, 1.5);
      for (const e of [-1, 1]) { shape([[200 + e * 620, 20 + 60], [200 + e * 226, Y - 4], [200 + e * 176, Y + 4], [200 + e * 160, 130], [200 + e * 172, 180], [200 + e * 158, 230], [200 + e * 168, 330], [200 + e * 620, 330]], '#1a2546', PALE, 0.9, 1.5); for (let n = 0; n < 7; n++) seg(200 + e * (186 + (n % 3) * 8), 116 + n * 25, 200 + e * (204 + (n % 2) * 12), 130 + n * 25, PALE, 0.35, 1); } for (let n = 0; n < 5; n++) { const pts = []; for (let x = 24; x <= 376; x += 9) pts.push([x, Y + n * 10 + Math.sin(x * 0.05 + now * 1.6 + n) * 2.2]); path(pts); ink(LAMP, n ? 0.28 : 1, n ? 0.9 : 1.7); }
      [[104, 128, 0], [200, 172, 0.5], [296, 150, 1]].forEach(([x, len, o], n) => { const q = ramp(s, 0.4 + o, 5 + o), bob = Math.sin(now * 1.6 + n) * 1.6, sw = Math.sin(now * 0.9 + n) * 5, y1 = Y + 6 + len * q; g.beginPath(); g.moveTo(x + 18, Y - 14 + bob); g.quadraticCurveTo(x + 18, lerp(Y, y1, 0.5), x + 18 + sw, y1); ink(STRAW, 1, 2); ell(x + 18 + sw, y1 + 7, 7, 8.4); fill('#7f8cb4'); ink(LAMP, 1, 1.4); for (let m = 1; m * 24 < len * q; m++) seg(x + 14, Y + 6 + m * 24, x + 22, Y + 6 + m * 24, WARM, 0.9, 2); at(x, Y + bob, 0, () => { man(-6, -11, 8); man(17, -13, 8); g.beginPath(); g.moveTo(-34, -8); g.quadraticCurveTo(-22, 9, 0, 9); g.quadraticCurveTo(24, 9, 36, -8); g.quadraticCurveTo(0, 2, -34, -8); g.closePath(); fill('#5a4238'); ink(CLAY, 1, 1.6); }); });
      for (let n = 0; n < 16; n++) { const u = (now * 0.08 + n * 0.618) % 1; ell(60 + ((n * 67) % 280), 290 - u * 100, 1.7, 1.7); fill(`rgba(255,226,158,${0.8 * Math.sin(Math.PI * u)})`); }
    },
    // 城底下有一大片金色的水，一口口井接上来，灯一盏盏亮
    city({ s, now, half }) {
      const H = 138, k = ramp(s, 0.4, 5.4); sky(1); hills(H, L, R, 0.9); earth(H, half); for (const [x, y, z] of [[-90, H, 1], [-220, H, 1.1], [490, H, 1], [620, H, 1.1]]) house(x, y, z, k); town(200, H, 1.12, 0.06 + 0.94 * ramp(s, 2.6, 6)); g.beginPath(); for (let x = L; x <= R; x += 10) g.lineTo(x, 222 + Math.sin(x * 0.021) * 9 + Math.sin(x * 0.06 + now * 1.6) * 2); g.lineTo(R, 600); g.lineTo(L, 600); g.closePath(); { const q = g.createLinearGradient(0, 214, 0, 290); q.addColorStop(0, '#4f8fd6'); q.addColorStop(1, '#28508c'); g.fillStyle = q; g.fill(); } ink(LAMP, 1, 2); for (let n = 0; n < 4; n++) for (let m = 0; m < 16; m++) { const x = L + ((m * 80 + n * 33 + now * 10) % (R - L)); seg(x, 238 + n * 13, x + 26, 238 + n * 13, '255,232,176', 0.85, 1.5); } haze(200, 262, 130, 0.5, GOLD, 2);
      [96, 148, 200, 252, 304].forEach((x, n) => { const q = ramp(s, 0.5 + n * 0.45, 2.8 + n * 0.45); const pts = []; for (let u = 0; u <= q; u += 0.04) pts.push([x + (x - 200) * 0.25 * (1 - u) + Math.sin(u * 8 + n * 2) * 7 * (1 - u * 0.5), lerp(228, H + 1, u)]); if (pts.length < 2) return; path(pts); ink('40,80,140', 1, 8); path(pts); ink('110,164,226', 1, 5); dashed(() => { path(pts); ink('255,248,220', 0.9, 1.2); }, [5, 8], -now * 22); }); sage(334, H - 10, 9.5, now);
    },
    // 一口泉分到四处；叶子绿了又黄，黄了又绿，水一直在流
    mother({ s, now, half }) {
      const H = 96, y = (s - 1) / 3.4, turn = s < 1 ? 0 : 0.5 - 0.5 * Math.cos(Math.min(2, y * 1.02) * TAU / 1), c = mix([150, 206, 186], [218, 150, 80], turn); sky(1); hills(H, L, R, 1); ground(H); tufts(H + 10, 290, half); haze(200, 142, 150, 0.7);
      const flow = ramp(s, 0.5, 4.4); for (const [x, yy, cx, cy] of [...STREAMS, [-140, 250, 60, 180], [540, 250, 340, 180]]) { const pts = []; for (let u = 0; u <= flow; u += 0.03) { const v = 1 - u; pts.push([v * v * 200 + 2 * u * v * cx + u * u * x + Math.sin(u * 9 + x) * 13 * u * (1 - u) * 3, v * v * 146 + 2 * u * v * cy + u * u * yy + Math.cos(u * 8 + x) * 6 * u * (1 - u) * 3]); } if (pts.length < 2) continue; for (let n = 1; n < pts.length; n++) seg(...pts[n - 1], ...pts[n], '40,80,140', 1, 7 + n * 0.24); for (let n = 1; n < pts.length; n++) seg(...pts[n - 1], ...pts[n], '96,152,220', 1, 4.4 + n * 0.22); dashed(() => { path(pts); ink('255,248,220', 1, 1.8); }, [10, 9], -now * 34); }
      ell(200, 144, 54, 18); fill('#5b9ae0'); ink(LAMP, 1, 1.8); haze(200, 142, 40, 0.9, GOLD, 1.3); for (let n = 0; n < 4; n++) { const u = (now * 0.4 + n / 4) % 1; ell(200, 143, 6 + u * 44, 2 + u * 14); ink('240,248,255', 1 - u, 1.5); }
      shape([[128, 146], [122, 122], [138, 104], [152, 98], [164, 80], [186, 72], [204, 78], [222, 70], [240, 86], [252, 98], [268, 104], [278, 124], [272, 146], [250, 132], [222, 126], [198, 124], [172, 127], [148, 134]], '#33406c', LAMP, 1, 1.7); for (const q of [[[164, 80], [170, 104], [158, 128]], [[204, 78], [198, 100], [208, 124]], [[240, 86], [232, 106], [246, 130]], [[138, 104], [146, 116], [140, 136]]]) { path(q); ink(PALE, 0.55, 1.1); } for (const e of [-7, 0, 7]) seg(198 + e, 112, 198 + e * 1.3, 140, '150,192,240', 1, 4); for (const e of [-7, 0, 7]) seg(198 + e, 112 + ((now * 20) % 14), 198 + e * 1.2, 122 + ((now * 20) % 14), '246,250,255', 1, 1.8); shape([[184, 118], [192, 106], [198, 96], [206, 104], [213, 118], [206, 113], [198, 115], [190, 112]], '#0b1124', PALE, 0.5, 1);
      for (const [x, yy, z] of [[38, 238, 1], [118, 258, 0.9], [288, 258, 0.9], [366, 238, 1], [-150, 240, 1.1], [550, 240, 1.1]]) { tree(x + (x < 200 ? -4 : 6), yy - 6, z * 0.86, now, { c, full: 1 - 0.3 * turn }); house(x + (x < 200 ? 34 : -32), yy + 6, z * 0.72, 1); }
    },
    // 树根一直往深处长，越分越多；上面起了大风，树还稳稳站着
    root({ s, now, half }) {
      const H = 118, k = cl((s - 0.2) / 6), wind = ramp(s, 4.4, 5.8); sky(1); hills(H, L, R, 0.9); for (let n = 0; n < 22; n++) { const u = (now * 0.5 + n * 0.381) % 1, x = lerp(-half + 160, half + 240, u), y = -30 + ((n * 37) % 130); g.beginPath(); g.moveTo(x - 54, y); g.quadraticCurveTo(x - 26, y - 8, x, y); ink(LAMP, 0.6 * wind * Math.sin(Math.PI * u), 1.3); } earth(H, half); haze(200, 200, 170, 0.6 * k); tree(200, H + 2, 1.25, now, { lean: 9 * wind });
      for (const [x0, y0, x1, y1, w, d] of ROOTS) { const q = cl(k * 5.4 - d); if (q <= 0) continue; const X = lerp(x0, x1, q), Y = lerp(y0, y1, q); seg(200 + x0 * 1.06, H + y0, 200 + X * 1.06, H + Y, BARK, 1, w + 1.6); seg(200 + x0 * 1.06, H + y0, 200 + X * 1.06, H + Y, q < 1 ? WARM : GOLD, 0.95, Math.max(1, w * 0.42)); } for (const x of [-90, 492, -330, 735]) tree(x, H, 1.05, now, { lean: 9 * wind }); sage(318, H - 10, 9, now);
    },
    // 日月来来去去，小树苗长起来，老树一直在
    long({ s, now, half }) {
      const H = 206, T = Math.min(s, 8.2) / 8.2 * 2.64, day = Math.max(0, Math.sin(T * TAU)); sky(1); if (day > 0) dawn(day * 0.75); for (const [o, sun] of [[0, 1], [0.5, 0]]) { const u = ((T + o) % 1) * 2; if (u < 1) { const x = 200 - Math.cos(u * Math.PI) * 200, y = 170 - Math.sin(u * Math.PI) * 148; if (sun) { haze(x, y, 54, 0.8, HOT); ell(x, y, 15, 15); fill('#ffdf96'); ink(WARM, 1, 1.3); } else moon(x, y, 1); } }
      hills(H, L, R, 1); ground(H); tufts(H + 10, 290, half); const k = ramp(s, 0.4, 8); haze(200, 140, 170, 0.35 + 0.25 * k); for (const [x, y, z, o] of [[66, 220, 0.95, 0.1], [336, 220, 0.95, 0.3], [18, 246, 0.8, 0.5], [386, 248, 0.8, 0.55], [-90, 222, 1.2, 0.1], [492, 222, 1.2, 0.2], [-230, 230, 1.1, 0.3], [640, 230, 1.1, 0.4]]) { const q = ramp(k, o, o + 0.45); if (q > 0.02) tree(x, y, z * q, now); } tree(200, 226, lerp(1.66, 1.86, k), now); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(200 + n * 3.4, 216); g.quadraticCurveTo(200 + n * 8, 226, 200 + n * 17, 232 + (3 - Math.abs(n)) * 3); ink(BARK, 1, 5 - Math.abs(n) * 0.8); } sage(236, 248, 10, now); for (const [x, o] of [[150, 0.3], [128, 0.55], [276, 0.7]]) man(x, 252 + Math.sin(now * 1.5 + x), 7.4, ramp(k, o, o + 0.2));
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
