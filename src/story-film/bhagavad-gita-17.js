// 《薄伽梵歌》第 17 章故事版的画面：同一件事，三种做法。萨埵 = 白，罗阇 = 橙，多摩 = 灰紫；阿周那 = 金，黑天 = 青蓝加细环（不画样子）。
// 五样各有各的画面：信心是一座山的高低三处，食物是三顿饭，祭祀是同一座火坛变了样，苦行是热与火，布施是一只碗。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RAJAS, RND, SATTVA, SELF, TAMAS, gita } from './bhagavad-gita-kit.js';
import { parts } from './bhagavad-gita-16.js';

export const BEATS = [
  { at: '有些人抛开经典的规定', set: 'car', dur: 6, p: { ask: 1 } },
  { at: '人是由信心构成的', set: 'become', dur: 7, p: { on: 1 } },
  { at: '萨埵的人祭拜天神', set: 'hill', dur: 7, p: { on: 1 } },
  { at: '经典没有规定的残酷苦行', set: 'torment', dur: 6, p: { on: 1 } },
  { at: '多汁、油润、耐饱、可口', set: 'leaf', dur: 6, p: { on: 1 } },
  { at: '过烫的、刺激的', set: 'pot', dur: 6, p: { on: 1 } },
  { at: '放了很久的', set: 'stale', dur: 7, p: { on: 1 } },
  { at: '这就是应该祭祀的', set: 'altar', dur: 6, p: { self: 0, cold: 0 } },
  { at: '为了图谋果报', set: 'altar', dur: 6.5, p: { self: 1, cold: 0 } },
  { at: '不合规定、不分发食物', set: 'altar', dur: 6, p: { self: 0, cold: 1 } },
  { at: '苦行分身体、言语和心三样', set: 'heat', dur: 8, p: { on: 1 } },
  { at: '它不稳定，也不长久', set: 'straw', dur: 7, p: { on: 1 } },
  { at: '折磨自己而修的苦行', set: 'burn', dur: 6.5, p: { on: 1 } },
  { at: '这是应该布施的', set: 'bowl', dur: 6, p: { on: 1 } },
  { at: '为了得到回报', set: 'string', dur: 7, p: { on: 1 } },
  { at: '不加礼遇、带着轻视', set: 'fling', dur: 6, p: { on: 1 } },
  { at: '总是先念一声', set: 'om', dur: 6.5, p: { on: 1 } },
  { at: '渴望解脱的人', set: 'tat', dur: 6.5, p: { on: 1 } },
  { at: '用来表示存在和善良', set: 'sat', dur: 6, p: { real: 1 } },
  { at: '没有信心而做的献供', set: 'sat', dur: 6.5, p: { real: 0 }, gone: 1 },
];
const START = {
  car: { ask: 0 }, become: { on: 0 }, hill: { on: 0 }, torment: { on: 0 }, leaf: { on: 0 }, pot: { on: 0 }, stale: { on: 0 }, altar: { self: 0, cold: 0 }, heat: { on: 0 },
  straw: { on: 0 }, burn: { on: 0 }, bowl: { on: 0 }, string: { on: 0 }, fling: { on: 0 }, om: { on: 0 }, tat: { on: 0 }, sat: { real: 0 },
};
const BRICK = '#5a3a34', DISH = '#22304f';

const sets = (K) => {
  const { g, at, bale, ell, fill, ink, jar, light, moon, palm, path, rage, ring, seg, sky, dawn } = K;
  const { hills, ground, dots, flag, krishna } = gita(K), { flame, glow, coin, aboard, sparks, chest } = parts(K);
  const mid = (a, b, k) => a.split(',').map((v, n) => Math.round(lerp(+v, +b.split(',')[n], k))).join(',');
  /** 一只碗，口的中心在 (x, y)，半宽 w */
  const dish = (x, y, w, c = DISH, a = 1) => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 0.86, y + w * 0.62, x - w * 0.4, y + w * 0.74, x, y + w * 0.74); g.bezierCurveTo(x + w * 0.4, y + w * 0.74, x + w * 0.86, y + w * 0.62, x + w, y); g.closePath(); g.globalAlpha = a; fill(c); g.globalAlpha = 1; ink(GOLD, a, 1.5); ell(x, y, w, w * 0.2); g.globalAlpha = a; fill('#141b34'); g.globalAlpha = 1; ink(GOLD, a, 1.3); for (const k of [0.24, 0.36]) { g.beginPath(); g.moveTo(x - w * (0.98 - k * 0.24), y + w * k); g.quadraticCurveTo(x, y + w * (k + 0.2), x + w * (0.98 - k * 0.24), y + w * k); ink(GOLD, 0.45 * a, 0.7); } };
  /** 碗里堆成一堆的饭团，碗口中心 (x, y) */
  const balls = (x, y, r, a = 1) => { [5, 4, 3, 1].forEach((m, k) => { for (let n = 0; n < m; n++) { ell(x + (n - (m - 1) / 2) * r * 1.85, y - 1 - k * r * 1.3, r * a, r * 0.94 * a); fill(`rgba(230,223,204,${a})`); ink(GOLD, a, 0.8); } }); };
  /** 砖砌的火坛，底在 (x, y)；broke 塌了多少 */
  const altar = (x, y, k, broke = 0, a = 1) => at(x, y, 0, () => { g.scale(k, k); for (let r = 0; r < 4; r++) { const w = 62 - r * 9, h = 11; for (let n = 0; n < 7; n++) { const bw = (w * 2) / 7, j = RND[r * 7 + n], q = broke * (r > 1 ? 1 : j > 0.42 ? 0.9 : 0.18), out = (n - 3) * (4 + r * 5) * q; at(-w + (n + 0.5) * bw + out + (r % 2 ? 1 : 0), -r * h - h / 2 + q * (r * h * 0.8 - j * 5), (j - 0.5) * 1.5 * q, () => { g.beginPath(); g.rect(-bw / 2 + 0.5, -h / 2 + 0.4, bw - 1, h - 0.8); g.globalAlpha = a; fill(n % 2 ? BRICK : '#6b4438'); g.globalAlpha = 1; ink(GOLD, 0.9 * a, 0.9); }); } } });
  const blaze = (x, y, h, now, c = GOLD, a = 1, w = 20) => { for (const [d, k] of [[-1, 0.55], [1, 0.6], [-0.5, 0.82], [0.52, 0.78], [0, 1]]) flame(x + d * w, y, h * k, c, a, now + d * 3, 0.7); };
  const stink = (x, y, h, now, a, c = TAMAS) => { g.beginPath(); for (let q = 0; q <= h; q += 4) g.lineTo(x + Math.sin(q * 0.13 + now * 1.3 + x) * (2 + q * 0.09), y - q); ink(c, a, 1.6); };
  const hut = (x, y, k = 1, lit = 1) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.rect(-17, -22, 34, 22); fill('#1d2848'); ink(GOLD, 0.95, 1.2); path([[-24, -20], [-10, -38], [10, -38], [24, -20]]); g.closePath(); fill('#4a3428'); ink(GOLD, 0.95, 1.2); for (let n = 1; n < 7; n++) seg(-10 + n * 2.9, -38, -24 + n * 6.9, -20, GOLD, 0.35, 0.6); g.beginPath(); g.rect(-5, -14, 10, 14); fill(`rgba(255,214,130,${0.15 + 0.8 * lit})`); ink(GOLD, 0.8, 0.8); });

  return {
    // 他问：这样的人站在哪里？一点光在三种颜色中间，落不下来
    car({ s, now, p }) {
      aboard(now, { a: 1 }); const t = p.ask; [[SATTVA, 126, 76], [RAJAS, 200, 40], [TAMAS, 274, 76]].forEach(([c, x, y], n) => { const k = ramp(s, 0.7 + n * 0.5, 1.9 + n * 0.5); light(x, y, 8 * k, c === TAMAS ? '150,136,184' : c, k); for (let m = 0; m < 3; m++) ring(x, y, 15 + m * 7, c === TAMAS ? '150,136,184' : c, k * (0.65 - m * 0.19), 1.1); });
      const q = now * 0.9, x = 200 + Math.sin(q) * 38, y = 84 + Math.cos(q * 1.7) * 9; dots(150, 212, x, y + 5, ramp(s, 0.3, 2), GOLD, 6); light(x, y, 4.4, SELF, t);
    },
    // 三点一样的光，各自朝着一样东西；朝着什么，就变成什么
    become({ s, now }) {
      sky(0.9); hills(222, L, R, 0.5); ground(230); const T = ramp(s, 1.6, 5.6);
      const star = (x, y, r, a) => { light(x, y, r, SATTVA, a); for (let n = 0; n < 16; n++) { const q = (n / 16) * TAU; seg(x + Math.cos(q) * r * 1.7, y + Math.sin(q) * r * 1.7, x + Math.cos(q) * r * (n % 2 ? 2.4 : 3.5), y + Math.sin(q) * r * (n % 2 ? 2.4 : 3.5), SATTVA, a, 1.2); } };
      const fog = (x, y, r, a) => { for (let n = 0; n < 5; n++) { g.beginPath(); for (let q = 0; q < 7; q += 0.35) { const m = r * (0.25 + q * 0.12) * (1 + 0.08 * Math.sin(now + n)); g.lineTo(x + Math.cos(q + n * 1.26 + now * 0.25) * m, y + Math.sin(q + n * 1.26 + now * 0.25) * m * 0.8); } ink('150,136,184', a * 0.9, 1.5); } light(x, y, r * 0.24, '150,136,184', a * 0.7); };
      const G = [[200, 34, SATTVA, 200, 104], [334, 188, RAJAS, 262, 168], [66, 178, '150,136,184', 138, 164]]; star(200, 34, 10, 1); for (const d of [-13, 0, 13]) flame(334 + d, 214, d ? 34 : 56, RAJAS, 1, now + d, 0.8); fog(66, 176, 40, 1);
      G.forEach(([x, y, c, a, b], n) => { dots(a, b, x, y, ramp(s, 0.1, 1.3), PALE, 0); for (let m = 0; m < 6; m++) { const t = (now * 0.35 + m / 6) % 1; ell(lerp(x, a, t), lerp(y, b, t), 2.3, 2.3); fill(`rgba(${c},${ramp(s, 1, 2) * Math.sin(Math.PI * t)})`); } light(a, b, 7, mid(LAMP, c, T), n ? 1 - T * 0.8 : 1); if (n === 0) star(a, b, 7, T); else if (n === 1) { if (T > 0.02) flame(a, b + 13, 30 * T, RAJAS, T, now, 0.8); } else fog(a, b, 26 * T, T); });
    },
    // 同一座山的三处：山顶朝着天，半山守着财宝，山坳里是荒坟
    hill({ s, now }) {
      sky(1); const Y = (x) => 214 - 122 * Math.exp(-(((x - 118) / 92) ** 2)) - 34 * Math.exp(-(((x - 246) / 40) ** 2)) + 22 * Math.exp(-(((x - 336) / 46) ** 2)); const pts = []; for (let x = L; x <= R; x += 6) pts.push([x, Y(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#141d3a'); ink(PALE, 0.95, 1.4); for (let n = 1; n < 9; n++) { path(pts.map(([x, y]) => [x, y + n * (4 + n * 0.9)])); ink(PALE, 0.26 - n * 0.022, 0.6); }
      { const t = ramp(s, 0.1, 2); for (let n = 0; n < 7; n++) { const q = Math.PI * (1.16 + n * 0.113), x = 118 + Math.cos(q) * 82, y = 66 + Math.sin(q) * 62; light(x, y, 4.6, SATTVA, t); for (let m = 0; m < 4; m++) { const u = (m / 4) * TAU + 0.785; seg(x + Math.cos(u) * 8, y + Math.sin(u) * 8, x + Math.cos(u) * 13, y + Math.sin(u) * 13, SATTVA, 0.8 * t, 1); } dots(118, 78, x, y, t, SATTVA, 0); } altar(118, 95, 0.24); flame(118, 85, 15, SATTVA, 1, now, 0.2); for (const [x, r] of [[92, 4], [104, 4], [134, 4], [147, 4]]) light(x, Y(x) - 5, r, SATTVA, 0.95); }
      { const t = ramp(s, 1.8, 3.8), x = 246; seg(x + 18, Y(x + 18), x + 16, 122, '138,100,66', 1, 7); seg(x + 18, Y(x + 18), x + 16, 122, GOLD, 0.7, 1); for (const [a, b, r] of [[-12, 116, 19], [16, 100, 23], [40, 116, 18], [18, 122, 20]]) { ell(x + a, b, r, r * 0.72); fill('#1c3040'); ink('120,170,150', 0.8, 1); ell(x + a, b, r * 0.62, r * 0.42); ink('120,170,150', 0.4, 0.7); } glow(x - 6, 172, 60, RAJAS, 0.5 * t); jar(x - 14, Y(x - 14) + 2, 21); jar(x, Y(x) + 1, 15); for (let n = 0; n < 8; n++) coin(x - 26 + n * 5, Y(x - 26 + n * 5) + 2 - (n % 2) * 3, 4); for (const [a, b] of [[-12, 114], [12, 98], [36, 113]]) light(x + a, b, 3.4, RAJAS, t * (0.8 + 0.2 * Math.sin(now * 3 + a))); for (const a of [-44, -34, 32]) light(x + a, Y(x + a) - 5, 3.8, RAJAS, t); }
      { const t = ramp(s, 3.6, 5.8); for (const [x, h] of [[316, 11], [336, 15], [358, 12], [378, 9]]) { const y = Y(x); g.beginPath(); g.moveTo(x - h, y + 1); g.quadraticCurveTo(x, y - h * 1.7, x + h, y + 1); g.closePath(); fill('#262038'); ink(PALE, 0.75, 1.1); for (let n = 1; n < 3; n++) { g.beginPath(); g.moveTo(x - h + n * 3, y); g.quadraticCurveTo(x, y - h * 1.7 + n * 5, x + h - n * 3, y); ink(PALE, 0.3, 0.6); } } for (const [x, h] of [[322, 58], [344, 76], [366, 62], [386, 48]]) { light(x - 6 + Math.sin(now * 0.7 + x) * 3, Y(x) - 14 - h * 0.34, 2.6, '150,136,184', 0.75 * t); light(x + 9, Y(x) - 26 - ((h * 7) % 31) + Math.sin(now * 0.9 + x) * 2, 1.9, '150,136,184', 0.6 * t); } for (const x of [298, 308]) light(x, Y(x) - 5, 3.8, '150,136,184', t); }
    },
    // 身体是五圈（地、水、火、风、空），里面住着青蓝的一点；火从外面一圈圈烤进来
    torment({ s, now }) {
      sky(0.5); hills(222, L, R, 0.5); ground(230, '#1c1b2c'); const t = ramp(s, 0.5, 5), C = ['176,140,92', '110,150,210', '238,142,70', '190,204,226', '150,136,184'], x = 200, y = 128;
      const w = g.createRadialGradient(x, y, 20, x, y, 150); w.addColorStop(0, `rgba(${RAJAS},0)`); w.addColorStop(0.6, `rgba(${RAJAS},${0.34 * t})`); w.addColorStop(1, `rgba(${RAJAS},0)`); g.fillStyle = w; g.fillRect(x - 150, y - 150, 300, 300);
      C.forEach((c, n) => { const r = 78 - n * 12, bad = cl(t * 1.6 - n * 0.22); for (let m = 0; m < 12; m++) { const a = (m / 12) * TAU + n * 0.2, gap = 0.2 * bad * RND[n * 12 + m], off = 4 * bad * (RND[n * 12 + m + 60] - 0.5); g.beginPath(); g.arc(x + Math.cos(a) * off, y + Math.sin(a) * off, r + off, a + gap, a + TAU / 12 - gap * 0.6 + 0.01); ink(c, 0.95 - 0.3 * bad, 3); } });
      for (let n = 0; n < 18; n++) { const a = (n / 18) * TAU, r = lerp(112, 90, t), h = (18 + 14 * RND[n]) * (0.4 + 0.6 * t); at(x + Math.cos(a) * r, y + Math.sin(a) * r, a - Math.PI / 2, () => flame(0, 8, h, RAJAS, 1, now + n, 0.9)); if (n % 3 === 0) seg(x + Math.cos(a + 0.17) * lerp(110, 100, t), y + Math.sin(a + 0.17) * lerp(110, 100, t), x + Math.cos(a + 0.17) * lerp(100, 36, t), y + Math.sin(a + 0.17) * lerp(100, 36, t), '255,196,120', t, 1.9); }
      krishna(x, y, 1, 8); light(x - 132, 214, 5.4, RAJAS, 1); dots(x - 128, 210, x - 74, 172, t, RAJAS, 6);
    },
    // 芭蕉叶上的一顿饭：米、酥油、果子、奶
    leaf({ s, now }) {
      sky(0.7); dawn(0.35); hills(150, L, R, 0.7); ground(162, '#22273c'); const y = 214, on = (n) => ramp(s, 0.1 + n * 0.35, 1.1 + n * 0.35);
      g.beginPath(); g.moveTo(30, y + 4); g.quadraticCurveTo(110, y - 34, 250, y - 26); g.quadraticCurveTo(340, y - 20, 382, y + 2); g.quadraticCurveTo(320, y + 40, 200, y + 40); g.quadraticCurveTo(90, y + 38, 30, y + 4); g.closePath(); fill('#24523f'); ink('150,214,170', 1, 1.6); seg(30, y + 4, 382, y + 2, '150,214,170', 0.9, 1.8); for (let n = 1; n < 22; n++) { const x = 40 + n * 15.4; seg(x, y + 3, x + 16, y - 25 + Math.abs(n - 12) * 1.5, '150,214,170', 0.32, 0.7); seg(x, y + 3, x + 16, y + 35 - Math.abs(n - 11) * 1.9, '150,214,170', 0.32, 0.7); }
      { const k = on(0); g.beginPath(); g.moveTo(150, y + 12); g.quadraticCurveTo(166, y - 52 * k, 200, y - 54 * k); g.quadraticCurveTo(234, y - 52 * k, 250, y + 12); g.quadraticCurveTo(200, y + 26, 150, y + 12); g.closePath(); fill('#e6dfcc'); ink(GOLD, 1, 1.3); for (let n = 0; n < 60; n++) { const u = RND[n] * 2 - 1, v = RND[n + 60]; ell(200 + u * 42 * (1 - v * 0.62), y + 10 - v * 52 * k, 2.4, 1.1, RND[n + 9] * 3); ink('150,132,100', 0.8, 0.6); } const h = on(2); g.beginPath(); g.moveTo(176, y - 46 * h); g.quadraticCurveTo(200, y - 62, 224, y - 46 * h); g.quadraticCurveTo(230, y - 18, 216, y - 26); g.quadraticCurveTo(208, y - 8, 199, y - 26); g.quadraticCurveTo(186, y - 14, 176, y - 46 * h); g.closePath(); fill(`rgba(240,186,74,${0.9 * h})`); }
      { const k = on(1); for (const [x, r, c] of [[104, 15, '#d88a34'], [82, 13, '#c9a23a'], [124, 12, '#c4623a']]) at(x, y + 2 - r * 0.6, 0.3, () => { ell(0, 0, r * k, r * 0.86 * k); fill(c); ink(GOLD, 1, 1.2); ell(-r * 0.3, -r * 0.3, r * 0.24 * k, r * 0.16 * k); fill('rgba(255,244,214,0.75)'); seg(r * 0.3, -r * 0.8 * k, r * 0.6, -r * 1.2 * k, '150,214,170', 1, 1.6); }); } // 果子
      { const k = on(3); dish(302, y - 14, 27 * k, '#5a3a34'); ell(302, y - 14, 24 * k, 4.4 * k); fill('#f0ead8'); for (let n = 0; n < 5; n++) { ell(262 + (n % 3) * 12, y + 16 - Math.floor(n / 3) * 9, 6 * k, 5.6 * k); fill('#a8763c'); ink(GOLD, 1, 0.9); } }
      for (const x of [186, 200, 214]) stink(x, y - 60, 34, now * 0.6, 0.4, LAMP); const k = ramp(s, 1.8, 5.4); light(200, 84, 6 + 5 * k, SATTVA, 1); for (let n = 0; n < 4; n++) ring(200, 84, 18 + n * 9 * k, SATTVA, (0.65 - n * 0.14) * k, 1.1); for (let n = 0; n < 9; n++) { const t = (now * 0.2 + n / 9) % 1; ell(lerp([104, 200, 302][n % 3], 200, t), lerp(170, 96, t), 1.8, 1.8); fill(`rgba(${SATTVA},${k * Math.sin(Math.PI * t)})`); }
    },
    // 大火上的锅，滚得溅出来
    pot({ s, now }) {
      sky(0.45); hills(196, L, R, 0.6); ground(206, '#231f2e'); const t = ramp(s, 0, 2.6), jx = Math.sin(now * 27) * 1.3 * t; const w = g.createRadialGradient(200, 200, 8, 200, 200, 190); w.addColorStop(0, `rgba(${RAJAS},${0.5 * t})`); w.addColorStop(1, `rgba(${RAJAS},0)`); g.fillStyle = w; g.fillRect(0, 0, 400, 400);
      for (const x of [142, 200, 258]) { ell(x, 236, 17, 12); fill('#343247'); ink(PALE, 0.85, 1.2); for (let n = 0; n < 3; n++) { ell(x - 2, 234, 12 - n * 4, 8 - n * 3, 0, 0.4, 2.6); ink(PALE, 0.4, 0.7); } } for (let n = 0; n < 11; n++) flame(138 + n * 12.4, 238 - (n % 2) * 4, (24 + 34 * RND[n + 3]) * (0.4 + 0.6 * t), RAJAS, 1, now * 1.6 + n, 1.4);
      at(200 + jx, 196, 0, () => { g.beginPath(); g.moveTo(-50, -56); g.bezierCurveTo(-92, -34, -70, 10, -30, 14); g.lineTo(30, 14); g.bezierCurveTo(70, 10, 92, -34, 50, -56); g.closePath(); fill('#4a2f34'); ink(GOLD, 1, 2); for (const k of [-34, -28, -4]) { g.beginPath(); g.moveTo(k === -4 ? -72 : -74, k); g.quadraticCurveTo(0, k + 14, k === -4 ? 72 : 74, k); ink(GOLD, 0.5, 0.9); } ell(0, -57, 56, 10); fill('#8a3a22'); ink(GOLD, 1, 2); for (let n = 0; n < 11; n++) { const q = (now * 1.3 + RND[n]) % 1; ell(-42 + n * 8.4, -58 - Math.sin(q * Math.PI) * 5, 5.4 * Math.sin(q * Math.PI) + 1, 4.4 * Math.sin(q * Math.PI) + 1); fill('#d8683a'); ink('255,206,130', 0.95, 0.9); } for (const [x, l] of [[-54, 44], [-34, 26], [46, 52], [24, 20]]) { g.beginPath(); g.moveTo(x, -54); g.quadraticCurveTo(x * 1.2, -40, x * 1.18, -54 + l * t); ink('232,112,60', 1, 4.4); ell(x * 1.18, -54 + l * t, 3, 4); fill('rgb(232,112,60)'); } });
      sparks(now * 1.6, 200, 140, 130, 120, 34, '255,186,96', t);
      for (const [x, y] of [[74, 238], [96, 246]]) { ell(x, y, 13, 11); fill('#8f9a3c'); ink(GOLD, 1, 1.2); ell(x + 2, y - 1, 9, 8); ink('240,236,170', 0.9, 0.8); for (let n = 0; n < 6; n++) seg(x + 2, y - 1, x + 2 + Math.cos(n * 1.05) * 8, y - 1 + Math.sin(n * 1.05) * 7, '240,236,170', 0.8, 0.8); } for (let n = 0; n < 16; n++) { ell(304 + RND[n] * 44, 236 + RND[n + 20] * 16, 2.7, 2.6); fill('#1a1420'); ink(GOLD, 0.95, 0.8); } // 酸果切开，地上撒着胡椒
      const lx = 330 + Math.sin(now * 19) * 2 * t, ly = 158 + Math.cos(now * 16) * 1.6 * t; light(lx, ly, 8, RAJAS, 1); rage(lx, ly, t); 
    },
    // 月亮走过一整夜，碗里的饭慢慢坏了
    stale({ s, now }) {
      sky(0.8); const t = ramp(s, 0, 6.2), q = Math.PI * (1.12 + 0.74 * t); moon(200 + Math.cos(q) * 158, 150 + Math.sin(q) * 122, 0.95); hills(184, L, R, 0.5); ground(194, '#191a2c');
      for (const [x, y] of [[312, 236], [338, 242], [362, 235]]) { ell(x, y, 14, 9); fill('#2b2c40'); ink(PALE, 0.7, 1); } for (let n = 0; n < 7; n++) seg(318 + n * 6, 232, 322 + n * 5, 222 + (n % 3) * 3, '96,84,84', 1, 2.4); // 冷掉的灶
      dish(200, 197, 66, '#3a3040'); const rice = mid('230,223,204', '104,104,84', t), sag = lerp(1, 0.66, t); g.beginPath(); g.moveTo(140, 196); g.quadraticCurveTo(160, 196 - 46 * sag, 196, 196 - 50 * sag); g.quadraticCurveTo(240, 196 - 46 * sag, 260, 196); g.quadraticCurveTo(200, 216, 140, 196); g.closePath(); fill(`rgb(${rice})`); ink(GOLD, 0.8, 1.1); for (let n = 0; n < 40; n++) { const u = RND[n] * 2 - 1, v = RND[n + 60]; ell(200 + u * 50 * (1 - v * 0.7), 194 - v * 40 * sag, 2.3, 1.1, RND[n + 9] * 3); ink('70,62,58', 0.7, 0.6); } for (let n = 0; n < 9; n++) { const u = RND[n + 100] * 2 - 1, v = RND[n + 120], k = cl(t * 1.6 - n * 0.09); ell(200 + u * 42 * (1 - v * 0.6), 190 - v * 34 * sag, 7 * k, 4.6 * k); fill('rgba(70,92,82,0.95)'); ink('130,160,140', 0.7 * k, 0.8); } for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(226 + n * 9, 168 + n * 8, 7, 0.4, 3.4); ink('60,56,58', 0.9, 1.6); } // 别人吃过的一角
      path([[232, 209], [238, 220], [231, 228], [240, 240]]); ink('20,16,28', 1, 1.6);
      for (const [x, r] of [[92, 14], [116, 11]]) { ell(x, 240 - r * 0.6 * sag, r, r * 0.84 * sag); fill(`rgb(${mid('216,138,52', '84,66,60', t)})`); ink(GOLD, 0.8, 1.1); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(x - r * 0.7 + n * r * 0.45, 240 - r); g.quadraticCurveTo(x - r * 0.4 + n * r * 0.4, 240 - r * 0.6, x - r * 0.6 + n * r * 0.42, 240 - r * 0.2); ink('30,24,32', 0.85 * t, 0.9); } }
      for (const x of [166, 188, 212, 236, 104]) stink(x, x === 104 ? 222 : 152, 48 * t, now, 0.85 * t); for (let n = 0; n < 9; n++) { const a = now * (1.6 + RND[n]) + n * 2, r = 26 + RND[n + 8] * 40; ell(200 + Math.cos(a) * r, 146 + Math.sin(a * 1.3) * 18, 1.5, 1.1); fill(`rgba(20,16,26,${t})`); ink(PALE, 0.8 * t, 0.7); }
      light(300, 180, 7, '150,136,184', 0.72); ring(300, 180, 13, TAMAS, 0.7, 1);
    },
    // 同一座火坛：照规矩献的 → 做给人看、等着收果子的 → 冷掉塌掉的
    altar({ s, now, p, B }) {
      const e = p.self, c = p.cold; sky(0.8 - 0.3 * c); hills(208, L, R, 0.6); ground(216, c > 0.5 ? '#171726' : '#1a2038'); const top = 172;
      if (e > 0.02) { for (const [x, h, k] of [[-20, 84, 1], [322, 84, 1], [372, 96, -1], [-60, 90, 1], [460, 90, 1], [-160, 80, 1], [560, 80, 1]]) flag(x, 222, h * e, RAJAS, now + x, 0, 1.6 * e); for (let n = 0; n < 40; n++) { const x = -240 + n * 22 + RND[n] * 9; if (x < 116 || x > 286) light(x, 236 + RND[n + 40] * 22, 2.7, LAMP, 0.9 * e); } }
      altar(200, 222, 1, c); if (c < 0.98) blaze(200, top + 8, lerp(58, 78, e), now, mid(GOLD, RAJAS, e), 1 - c, lerp(14, 22, e)); if (c > 0.02) { ell(200, 200, 34, 7); fill(`rgba(60,58,74,${c})`); ink(PALE, 0.6 * c, 0.9); for (const [x, y] of [[186, 199], [207, 201], [218, 198]]) light(x, y, 1.8, RAJAS, 0.7 * c); for (let n = 0; n < 5; n++) { g.beginPath(); for (let x = 0; x < 150; x += 8) g.lineTo(200 + (n % 2 ? 1 : -1) * (10 + x), 196 + n * 5 + Math.sin(x * 0.05 + now * 0.7 + n) * (2 + x * 0.05)); ink(TAMAS, 0.75 * c, 1.8); } }
      // 烟：照直往上；想收回来的，绕回他头上结成果子
      const up = (1 - e) * (1 - c); if (up > 0.02) { for (let n = -2; n <= 2; n++) { const pts = []; for (let y = 108; y > -110; y -= 8) pts.push([200 + n * (3 + (108 - y) * 0.022) + Math.sin(y * 0.05 + now * 1.2 + n) * 1.6, y]); path(pts); ink(SATTVA, up * (0.75 - Math.abs(n) * 0.17), 1.4); } for (let n = 0; n < 9; n++) { const t = (now * 0.16 + n / 9) % 1; light(200 + Math.sin(n * 2 + now) * 4, lerp(118, -60, t), 2, SATTVA, up * Math.sin(Math.PI * t)); } }
      const me = [92, 190]; if (e > 0.02) { for (let n = 0; n < 4; n++) { const pts = []; for (let q = 0; q <= 24; q++) { const k = q / 24; pts.push([lerp(200, me[0], k) + Math.sin(k * Math.PI) * 24, lerp(108, 126, k) - Math.sin(k * Math.PI) * (66 + n * 12)]); } path(pts.slice(0, Math.ceil(25 * e))); ink(RAJAS, 0.75 * e, 1.3); } for (let n = 0; n < 9; n++) { const t = ramp(s, 1.4 + n * 0.32, 2.8 + n * 0.32), q = Math.PI * (1.08 + n * 0.105), x = me[0] + Math.cos(q) * 56, y = lerp(92, me[1] + Math.sin(q) * 56, t); if (t > 0) { ell(x, y, 6.6 * t, 7 * t); fill('#d8923a'); ink(GOLD, t, 1.2); seg(x, y - 7, x + 3, y - 12, '150,214,170', t, 1.4); } } }
      // 主祭的人、别的祭司、木勺、分给大家的饭
      light(...me, 8, c > 0.5 ? '150,136,184' : mid(SATTVA, RAJAS, e), 1 - 0.3 * c); for (let n = 0; n < 3; n++) ring(...me, 15 + n * 7, c > 0.5 ? TAMAS : mid(SATTVA, RAJAS, e), 0.6 - n * 0.17, 1); if (e > 0.3) for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU; seg(me[0] + Math.cos(a) * 33, me[1] + Math.sin(a) * 33, me[0] + Math.cos(a) * 41, me[1] + Math.sin(a) * 41, RAJAS, e, 1.2); }
      for (let n = 0; n < 4; n++) light(300 + n * 19 + c * (54 + n * 20), 204 - (n % 2) * 7, 4, LAMP, 0.95 - 0.55 * c); at(lerp(258, 268, c), lerp(150, 234, c), lerp(-0.42, 0.14, c), () => { seg(0, 0, 60, 0, '138,90,42', 1, 5); seg(0, -1, 60, -1, GOLD, 0.9, 1); ell(-7, 1, 11, 6); fill('#6b4438'); ink(GOLD, 1, 1.3); }); if (c < 0.9) for (let n = -1; n <= 1; n++) { g.beginPath(); g.moveTo(246 + n * 1.6, 158); g.quadraticCurveTo(238 + n, 162, 222 + n * 1.4, 172); ink(GOLD, 0.95 * (1 - c), 1.7); }
      for (const [x, y, k] of [[138, 244, 1], [172, 250, 0.9], [232, 250, 0.9], [264, 246, 1]]) { if (c < 0.5) { for (let n = 0; n < 5; n++) { ell(x - 8 * k + (n % 3) * 8 * k, y - 3 - Math.floor(n / 3) * 6, 5, 4.6); fill('#e6dfcc'); ink(GOLD, 0.9, 0.7); } dish(x, y, 15 * k); } else dish(x, y - 2, 15 * k, '#1d2238', 0.8); }
    },
    // 热力：身体的一圈、说出去的话、心里那片水，一样样静下来
    heat({ s, now }) {
      sky(0.9); hills(176, L, R, 0.7); g.fillStyle = '#10203f'; g.fillRect(L - 300, 184, R - L + 600, 600); const a = ramp(s, 0.1, 2.2), b = ramp(s, 2.2, 4.4), c = ramp(s, 4.2, 7.4), x = 200, y = 104;
      const w = g.createRadialGradient(x, y, 6, x, y, 130); w.addColorStop(0, `rgba(${GOLD},${0.25 + 0.25 * a})`); w.addColorStop(1, `rgba(${GOLD},0)`); g.fillStyle = w; g.fillRect(x - 130, y - 130, 260, 314);
      light(x, y, 9, SELF, 1); for (let n = 0; n < 3; n++) ring(x, y, 22 + n * 5, SELF, a * (0.95 - n * 0.3), n ? 0.9 : 2); for (let n = 0; n < 24; n++) { const q = (n / 24) * TAU; seg(x + Math.cos(q) * 36, y + Math.sin(q) * 36, x + Math.cos(q) * (40 + (n % 2) * 6) , y + Math.sin(q) * (40 + (n % 2) * 6), GOLD, a, 1.3); }
      for (const e of [-1, 1]) { for (let n = 0; n < 5; n++) { const t = (now * 0.16 + n / 5) % 1; g.beginPath(); g.arc(x, y, 50 + t * 112, e > 0 ? -0.42 : Math.PI - 0.42, e > 0 ? 0.42 : Math.PI + 0.42); ink(SELF, 0.9 * b * Math.sin(Math.PI * t), 1.4); } for (let n = 0; n < 6; n++) { const px = x + e * (120 + (n % 3) * 26 + RND[n + 11] * 14), py = 76 + Math.floor(n / 3) * 38 + RND[n + 50] * 22; light(px, py, 3.6, b > 0.4 ? SELF : PALE, 0.4 + 0.6 * b); } }
      for (let n = 0; n < 15; n++) { const yy = 190 + n * 5.4 + n * n * 0.16, amp = (1 - c) * (4 + n * 0.5), pts = []; for (let px = L; px <= R; px += 10) pts.push([px, yy + Math.sin(px * 0.05 + now * 2.2 + n * 1.3) * amp]); path(pts); ink(PALE, lerp(0.6, 0.2, c) - n * 0.01, 0.9); } light(x, 226, 8, SELF, 0.15 + 0.75 * c); for (let n = 0; n < 2; n++) { ell(x, 226, 22 + n * 6, 20 + n * 5); ink(SELF, 0.7 * c * (1 - n * 0.4), 1.2); } for (let n = 0; n < 12; n++) { const px = x + (n % 2 ? 1 : -1) * (112 + RND[n + 6] * 92); light(px, 208 + RND[n + 31] * 36, 2.6, SELF, 0.5 * c); }
    },
    // 左边一盏灯，一直是那么亮；右边一把草火，烧得老高，转眼只剩灰
    straw({ s, now }) {
      sky(0.7); hills(200, L, R, 0.6); ground(208); const u = ramp(s, 0, 1.4) * (1 - ramp(s, 3, 5.4)), d = ramp(s, 3, 5.6), X = 284;
      { const x = 104; g.beginPath(); g.moveTo(x - 20, 238); g.quadraticCurveTo(x, 226, x + 20, 238); g.closePath(); fill('#5a3a34'); ink(GOLD, 1, 1.4); seg(x, 232, x, 184, GOLD, 1, 4); for (const y of [218, 204, 192]) { ell(x, y, 6.4, 3); fill('#8a5a2a'); ink(GOLD, 1, 1); } g.beginPath(); g.moveTo(x - 25, 178); g.quadraticCurveTo(x, 200, x + 25, 178); g.closePath(); fill('#6b4438'); ink(GOLD, 1, 1.5); flame(x, 180, 34, SATTVA, 1, now * 0.5, 0.1); for (let n = 0; n < 4; n++) ring(x, 164, 32 + n * 13, SATTVA, 0.5 - n * 0.11, 1); light(x - 48, 226, 6, SATTVA, 1); }
      const w = g.createRadialGradient(X, 170, 8, X, 170, 190); w.addColorStop(0, `rgba(${RAJAS},${0.6 * u})`); w.addColorStop(1, `rgba(${RAJAS},0)`); g.fillStyle = w; g.fillRect(X - 190, -30, 380, 330);
      for (let n = 0; n < 46; n++) { const q = -Math.PI * (0.12 + 0.76 * RND[n]), l = lerp(46, 13, d) * (0.6 + 0.4 * RND[n + 50]), x0 = X + (RND[n + 90] - 0.5) * 50; seg(x0, 236, x0 + Math.cos(q) * l, 236 + Math.sin(q) * l, d > 0.5 ? '92,86,98' : '214,178,104', 0.95, 1.5); } ell(X, 237, 46, 8); fill(`rgba(70,66,82,${d})`); if (u > 0.02) for (let n = 0; n < 13; n++) flame(X - 42 + n * 7, 236, (56 + 112 * Math.sin(((n + 0.5) / 13) * Math.PI) * (0.75 + 0.25 * RND[n])) * u, RAJAS, 1, now * 1.8 + n, 1.2); sparks(now, X, 200, 110, 210, 40, RAJAS, u);
      if (d > 0.02) { for (const x of [-26, -6, 14, 30]) stink(X + x, 230, (70 + x) * d, now, 0.8 * d, '130,124,146'); for (const x of [-20, 8, 24]) light(X + x, 235, 1.8, RAJAS, 0.8 * d); }
      light(X - 74, 214, 6.4, RAJAS, 1 - 0.35 * d); for (let n = 0; n < 16; n++) { const a = Math.PI * (0.06 + 0.88 * (n / 15)), r = lerp(150, 78, ramp(s, 0.3, 2)) + 90 * d * (0.6 + RND[n]); light(X + Math.cos(a) * r, 238 + Math.sin(a) * 20 - 4, 3, LAMP, 0.95 - 0.65 * d); } // 围过来看的人，火一灭就散了
    },
    // 火先烧着自己，再顺着地面烧到别人家
    burn({ s, now }) {
      sky(0.35); hills(196, L, R, 0.5); ground(206, '#1c1b2c'); const t = ramp(s, 0.2, 2), x = 98, y = 184; const w = g.createRadialGradient(x, y, 8, x, y, 120); w.addColorStop(0, `rgba(${RAJAS},0.5)`); w.addColorStop(1, `rgba(${RAJAS},0)`); g.fillStyle = w; g.fillRect(x - 120, y - 120, 240, 240);
      const H = [[212, 224], [276, 218], [338, 226], [430, 222], [520, 226]]; H.forEach(([a, b], n) => hut(a, b, 1.25, 1 - ramp(s, 1.6 + n * 0.9, 3 + n * 0.9)));
      const front = ramp(s, 1, 5.6); for (let n = 0; n < 9; n++) { const px = 128 + n * 8, k = cl(front * 26 - n); if (k > 0) flame(px, 246 - (n % 3) * 4, (13 + 13 * RND[n]) * k, RAJAS, 1, now * 1.4 + n, 1); } H.forEach(([a, b], n) => { const k = ramp(s, 1.9 + n * 0.95, 3.6 + n * 0.95); if (k > 0) { for (const [dx, h] of [[-20, 30], [-8, 44], [7, 50], [20, 32]]) flame(a + dx, b - 24, h * k, RAJAS, 1, now * 1.5 + dx, 1.1); stink(a, b - 70, 90 * k, now, 0.7 * k); } });
      for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU; at(x + Math.cos(a) * 33, y + Math.sin(a) * 33, a - Math.PI / 2, () => flame(0, 6, (17 + 9 * RND[n]) * (0.4 + 0.6 * t), RAJAS, 1, now * 1.4 + n, 1)); } light(x, y, 8, '150,136,184', 1 - 0.3 * t); for (let n = 0; n < 4; n++) ring(x, y, 13 + n * 4.4, TAMAS, 0.9 - n * 0.18, 1.2); for (let n = 0; n < 4; n++) stink(x - 24 + n * 16, 128, 96 * t, now, 0.75 * t);
    },
    // 大清早，路边的井旁：往一只空碗里倒，满了，什么也不带回去
    bowl({ s, now }) {
      sky(0.6); dawn(0.75); hills(158, L, R, 0.9); ground(170, '#2a2838'); const t = ramp(s, 0.6, 4.8), X = 214, Y = 196;
      { const x = 352; g.beginPath(); g.rect(x - 28, 180, 56, 30); fill('#3a4260'); ink(PALE, 0.9, 1.2); ell(x, 180, 28, 6); fill('#0b1226'); ink(PALE, 0.95, 1.4); for (let r = 0; r < 3; r++) for (let n = 0; n < 5; n++) { g.beginPath(); g.rect(x - 28 + n * 11.2 + (r % 2) * 4, 187 + r * 8, 10, 7); ink(PALE, 0.35, 0.6); } for (const e of [-1, 1]) seg(x + e * 26, 180, x + e * 26, 132, GOLD, 0.95, 2.4); seg(x - 30, 132, x + 30, 132, GOLD, 1, 2.6); seg(x, 132, x, 168, PALE, 0.9, 1); jar(x, 180, 15); } palm(-34, 182, 84, 0.85); palm(-150, 178, 70, 0.7);
      light(X + 78, 204, 6.4, LAMP, 1); light(82, 112, 9, SATTVA, 1); for (let n = 0; n < 3; n++) ring(82, 112, 17 + n * 8, SATTVA, 0.6 - n * 0.17, 1);
      at(130, 116, 1.95, () => jar(0, 20, 50)); const full = Y - 26 * t; if (t > 0.02) { g.beginPath(); g.moveTo(X - 56 * cl(t * 2), Y); g.quadraticCurveTo(X - 20, full - 5, X, full - 8 * t); g.quadraticCurveTo(X + 22, full - 5, X + 56 * cl(t * 2), Y); g.closePath(); fill('#d8b060'); ink(GOLD, 1, 1.2); for (let n = 0; n < 40; n++) { const u = RND[n] * 2 - 1, v = RND[n + 50] * (1 - Math.abs(u)); ell(X + u * 46 * cl(t * 2), Y - 2 - v * 26 * t, 2.2, 1.2, RND[n + 4] * 3); ink('120,84,40', 0.8, 0.6); } } g.save(); g.beginPath(); g.rect(X - 80, Y, 160, 80); g.clip(); dish(X, Y, 62); g.restore(); { g.beginPath(); g.ellipse(X, Y, 62, 12, 0, 0, Math.PI); ink(GOLD, 1, 1.5); }
      for (let n = 0; n < 46; n++) { const k = (now * 0.55 + RND[n]) % 1, a = 1 - ramp(s, 5, 5.9) * 0.0, x = lerp(154, X - 4, k) + (RND[n + 50] - 0.5) * 10, y = lerp(122, full - 4, k ** 1.7); ell(x, y, 2, 1.3, RND[n] * 3); fill(`rgba(255,214,130,${ramp(s, 0.2, 0.8) * a})`); } glow(X, Y - 14, 90, SELF, 0.36 * t);
    },
    // 给出去的一小把，后面系着绳子；一拉，拉回来一大箱
    string({ s, now }) {
      sky(0.6); hills(182, L, R, 0.6); ground(192); const go = ramp(s, 0.2, 2.4), back = ramp(s, 3, 6), G = [62, 176], T = [336, 176]; light(...G, 8.6, RAJAS, 1); for (let n = 0; n < 3; n++) ring(...G, 16 + n * 7, RAJAS, 0.6 - n * 0.16, 1); light(...T, 7, LAMP, 1 - 0.45 * back);
      const px = lerp(92, 304, go), hx = lerp(296, 182, back); for (const [dx, dy] of [[-16, 0], [0, 0], [16, 0], [-8, -7], [8, -7], [0, -14]]) coin(px + dx, 214 + dy, 8.5);
      const line = (a, b, sag) => { for (const [w, c] of [[2.6, '138,90,42'], [1, GOLD]]) { g.beginPath(); g.moveTo(G[0] + 6, G[1] + 4); g.quadraticCurveTo((G[0] + a) / 2, (G[1] + b) / 2 + sag, a, b); ink(c, 1, w); } }; if (back < 0.02) { line(px - 9, 212, 26 * (1 - go) + 14 + Math.sin(now * 2) * 2); } else { line(hx - 29, 206, 4 + Math.sin(now * 15) * 0.8 * (1 - back)); chest(hx, 236, 62 * cl(back * 4), 1); if (back > 0.2) for (let n = 0; n < 18; n++) coin(hx - 21 + (n % 7) * 7, 203 - Math.floor(n / 7) * 5 + (RND[n] - 0.5) * 3, 5); for (let n = 0; n < 8; n++) seg(hx + 44 + n * 15, 238 - (n % 3) * 3, hx + 54 + n * 15, 238 - (n % 3) * 3, PALE, 0.6 * (1 - n / 8), 1.1); }
      if (back > 0.02) { for (let n = 0; n < 4; n++) { ell(G[0], 222 - n * 4, 17, 6); fill('#33243c'); ink(GOLD, 1, 1.5); } } // 绳子一圈圈收在他手边
    },
    // 半夜，泥地里，从高处随手一撒；碗扣着，接的人暗下去
    fling({ s, now }) {
      sky(0.7); hills(170, L, R, 0.5); ground(180, '#15162a'); for (const [x, y, r] of [[250, 236, 60], [340, 220, 38], [110, 250, 40], [-60, 236, 70], [500, 238, 70]]) { ell(x, y, r, r * 0.17); fill('#241f30'); ink(TAMAS, 0.85, 1); ell(x, y, r * 0.66, r * 0.1); ink(TAMAS, 0.5, 0.7); }
      for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(-460, 122 + n * 22, 500 + n * 20 + 28, 400); fill(n % 2 ? '#262a48' : '#2b3050'); ink(PALE, 0.85, 1.2); for (let m = 0; m < 9; m++) seg(-300 + m * 44 + (n % 2) * 18, 126 + n * 22, -300 + m * 44 + (n % 2) * 18, 140 + n * 22, PALE, 0.25, 0.6); }
      light(46, 106, 9, '150,136,184', 0.95); for (let n = 0; n < 3; n++) ring(46, 106, 17 + n * 7, TAMAS, 0.8 - n * 0.2, 1.1);
      for (let n = 0; n < 24; n++) { const d = RND[n] * 2, k = cl((s - 0.3 - d) / 1.5), x1 = 178 + RND[n + 30] * 176, y1 = 214 + RND[n + 60] * 40, x = lerp(56, x1, k), y = lerp(100, y1, k * k) - Math.sin(k * Math.PI) * 34; if (k <= 0) continue; const under = k >= 1 ? ramp(s, 2.4 + d, 4.8 + d) * 0.55 : 0; at(x, y, k < 1 ? k * 8 : (RND[n + 90] - 0.5) * 1.4, () => coin(0, 0, 6, 1 - under)); if (k >= 1) for (let m = 0; m < 2; m++) { const q = cl((s - 1.8 - d) / 1.2); ell(x1, y1 + 2, 6 + q * 13 + m * 5, 2 + q * 3 + m); ink(TAMAS, 0.9 * (1 - q), 1); } }
      at(286, 226, Math.PI + 0.24, () => dish(0, 0, 25, '#3a3040')); const t = ramp(s, 1.4, 5); light(332, 196, 6.4, LAMP, 1 - 0.62 * t); ring(332, 196, 12, LAMP, 0.4 * t, 1); 
    },
    // 一声先出去；声音到了，火、碗、灯才一样一样亮起来
    om({ s, now }) {
      sky(1); hills(196, L, R, 0.6); ground(206); const x = 200, y = 84; light(x, y, 11, SELF, 1); for (let n = 0; n < 9; n++) { const t = (now * 0.1 + n / 9) % 1, r = 16 + t * 250; ring(x, y, r, n % 2 ? GOLD : SELF, 0.95 * (1 - t) * ramp(s, 0, 1), 2 - t * 1.2); } for (let n = 0; n < 3; n++) ring(x, y, 19 + n * 4 + Math.sin(now * 9 + n) * 1.2, SELF, 0.8 - n * 0.22, 1.2);
      [[70, 1.4], [200, 2.4], [330, 3.4]].forEach(([a, d], n) => { const t = ramp(s, d, d + 1.7); g.globalAlpha = 0.45 + 0.55 * t; if (n === 0) altar(a, 240, 0.62); else if (n === 1) dish(a, 212, 36); else { g.beginPath(); g.moveTo(a - 26, 216); g.quadraticCurveTo(a, 246, a + 26, 216); g.closePath(); fill('#6b4438'); ink(GOLD, 1, 1.5); seg(a - 12, 236, a + 12, 236, GOLD, 1, 3); } g.globalAlpha = 1; if (n === 0) blaze(a, 218, 40 * t, now, GOLD, t, 11); else if (n === 1) { balls(a, 212, 6.4, t); glow(a, 202, 56, SELF, 0.4 * t); } else flame(a, 219, 32 * t, GOLD, t, now, 0.2); });
    },
    // 做完就放手：一点一点往上走，走向天外的那一个
    tat({ s, now }) {
      sky(1); hills(214, L, R, 0.6); ground(222); const X = 200, Y = 26, t = ramp(s, 0.2, 5); for (let n = 0; n < 8; n++) ring(X, Y, 20 + n * n * 1.7 + n * 7 + Math.sin(now * 0.8 + n) * 1.4, SELF, 0.6 - n * 0.065, 1.1); light(X, Y, 13, SELF, 1); for (let n = 0; n < 20; n++) { const q = (n / 20) * TAU + now * 0.03; seg(X + Math.cos(q) * 22, Y + Math.sin(q) * 22, X + Math.cos(q) * (n % 2 ? 32 : 44), Y + Math.sin(q) * (n % 2 ? 32 : 44), SELF, 0.7, 1); }
      for (let n = 0; n < 19; n++) { const x = 200 + (n - 9) * 34 + (RND[n] - 0.5) * 14, y = 232 + RND[n + 20] * 18, f = (k) => [lerp(x, X + (RND[n + 70] - 0.5) * 12, k ** 1.5), lerp(y - 8, Y + 14, k)], u = cl(t * 1.5 - RND[n + 40] * 0.5); light(x, y, 4, LAMP, 0.95); g.beginPath(); g.moveTo(x - 8, y + 5); g.quadraticCurveTo(x, y + 14, x + 8, y + 5); ink(GOLD, 0.95, 1.6); if (u > 0) { const pts = []; for (let k = Math.max(0, u - 0.55); k <= u; k += 0.03) pts.push(f(k)); if (pts.length > 1) { path(pts); ink(SELF, 0.45, 1); } for (let m = 0; m < 3; m++) { const k = m ? (now * 0.09 + RND[n] + m / 2) % 1 : u; if (k > u) continue; flame(...f(k), 9 - k * 4, GOLD, k > 0.93 ? (1 - k) / 0.07 * 0.9 + 0.1 : 1, now + n, 0.3); } } }
    },
    // 有信心，三样都是实的、亮的；没有信心，只剩一圈虚线和灰
    sat({ s, now, p, B }) {
      const r = p.real, h = B.gone ? 1 - r : 0; sky(0.9 - 0.4 * h); hills(204, L, R, 0.6); ground(214, h > 0.5 ? '#151729' : '#1a2038'); const shell = (f) => { g.setLineDash?.([3, 4]); f(); ink(PALE, 0.85 * (1 - r), 1.3); g.setLineDash?.([]); };
      const warm = g.createLinearGradient(0, 60, 0, 250); warm.addColorStop(0, `rgba(${GOLD},0)`); warm.addColorStop(1, `rgba(${GOLD},${0.26 * r})`); g.fillStyle = warm; g.fillRect(L - 300, 60, R - L + 600, 640);
      if (r > 0.01) { g.globalAlpha = r; altar(78, 236, 0.86); g.globalAlpha = 1; dish(204, 200, 46 , DISH, r); g.globalAlpha = r; balls(204, 200, 8.2); const X = 328; g.beginPath(); g.moveTo(X - 34, 196); g.quadraticCurveTo(X, 240, X + 34, 196); g.closePath(); fill('#6b4438'); ink(GOLD, 1, 1.7); g.beginPath(); g.moveTo(X - 18, 236); g.quadraticCurveTo(X, 220, X + 18, 236); g.closePath(); fill('#8a5a2a'); ink(GOLD, 1, 1.4); g.globalAlpha = 1; blaze(78, 204, 62 * r, now, GOLD, r, 16); flame(328, 200, 46 * r, GOLD, r, now, 0.2); for (const x of [78, 204, 328]) { glow(x, 184, 74, SELF, 0.3 * r); for (let n = 0; n < 3; n++) ring(x, 172, 50 + n * 7, SELF, r * (0.5 - n * 0.14), 1); } }
      shell(() => { g.beginPath(); g.moveTo(25, 236); g.lineTo(25, 227); g.lineTo(33, 227); g.lineTo(33, 217); g.lineTo(41, 217); g.lineTo(41, 208); g.lineTo(48, 208); g.lineTo(48, 198); g.lineTo(108, 198); g.lineTo(108, 208); g.lineTo(115, 208); g.lineTo(115, 217); g.lineTo(123, 217); g.lineTo(123, 227); g.lineTo(131, 227); g.lineTo(131, 236); g.closePath(); }); shell(() => { g.beginPath(); g.moveTo(78, 196); g.bezierCurveTo(52, 184, 66, 160, 80, 136); g.bezierCurveTo(92, 160, 104, 184, 78, 196); }); shell(() => { g.beginPath(); g.ellipse(204, 200, 46, 9, 0, 0, TAU); g.moveTo(158, 200); g.bezierCurveTo(164, 229, 186, 234, 204, 234); g.bezierCurveTo(222, 234, 244, 229, 250, 200); }); shell(() => { g.beginPath(); g.moveTo(294, 196); g.quadraticCurveTo(328, 240, 362, 196); g.closePath(); }); shell(() => { g.beginPath(); g.moveTo(328, 198); g.bezierCurveTo(308, 188, 318, 172, 329, 154); g.bezierCurveTo(338, 172, 348, 188, 328, 198); });
      if (h > 0.01) for (let n = 0; n < 90; n++) { const x0 = [78, 204, 328][n % 3] + (RND[n] - 0.5) * 80, y0 = 150 + RND[n + 90] * 84, k = ramp(s, 0.6 + RND[n + 40] * 2.4, 3 + RND[n + 40] * 2.8), x = x0 + k * (16 + RND[n + 7] * 46), y = lerp(y0, 240 + RND[n + 200] * 16, k * k); g.beginPath(); g.rect(x, y, 2.6, 2); fill(`rgba(150,148,166,${h * 0.9})`); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
