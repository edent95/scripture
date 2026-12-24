// 《薄伽梵歌》第 15 章故事版的画面：一棵根在上、枝在下的毕钵罗树，用不执着的斧头砍断；然后是找回去的路。
// 真我 = SELF 暖白小火，是黑天（青蓝加一圈细环）的一部分；三德 = 白、橙、灰紫；阿周那与求道的人 = 金。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { KRISHNA, RAJAS, RED, RND, SATTVA, SELF, SILVER, TAMAS } from './bhagavad-gita-kit.js';
import { LEAF, common } from './bhagavad-gita-13.js';

export const BEATS = [
  { at: '黑天说起一棵树', set: 'talk', dur: 6, p: { word: 1, sprout: 1 } },
  { at: '它的叶子是吠陀的诗篇', set: 'fig', dur: 6, p: { leaf: 1 } },
  { at: '以感官对象为嫩芽', set: 'fig', dur: 6.5, p: { leaf: 1, feed: 1 } },
  { at: '用不执着这把锋利的斧头', set: 'fig', dur: 6.5, p: { leaf: 1, feed: 1, cut: 1 } },
  { at: '然后去寻找那个地方', set: 'stream', dur: 7, p: { on: 1 } },
  { at: '那里不用太阳照亮', set: 'home', dur: 6.5, p: { on: 1 } },
  { at: '是我自己的一个永恒的部分', set: 'part', dur: 7, p: { on: 1 } },
  { at: '就像风把香气从花丛中带走', set: 'scent', dur: 6.5, p: { on: 1 } },
  { at: '愚痴的人都看不见他', set: 'see', dur: 6, p: { on: 1 } },
  { at: '要知道，那光辉是我的', set: 'three', dur: 6, p: { on: 1 } },
  { at: '滋养一切草木', set: 'soma', dur: 7, p: { on: 1 } },
  { at: '消化四种食物', set: 'body', dur: 6, p: { fire: 1 } },
  { at: '我住在每个人的心中', set: 'body', dur: 6, p: { fire: 0, heart: 1 } },
  { at: '可灭的与不灭的', set: 'persons', dur: 6, p: { on: 1 } },
  { at: '还有另一位最高的原人', set: 'persons', dur: 6.5, p: { on: 1, high: 1 } },
  { at: '这就是我讲的最深秘的教导', set: 'talk', dur: 6, p: { word: 1, love: 1 } },
];
const START = {
  talk: { word: 0, sprout: 0, love: 0 }, fig: { leaf: 0, feed: 0, cut: 0 }, stream: { on: 0 }, home: { on: 0 }, part: { on: 0 }, scent: { on: 0 }, see: { on: 0 }, three: { on: 0 }, soma: { on: 0 },
  body: { fire: 0, heart: 0 }, persons: { on: 0, high: 0 },
};
const THREE = [SATTVA, RAJAS, TAMAS];

/** 倒长的树：从树干底端 (0, 0) 往下分枝，y 向下。算一次，之后一直用。每一段 [x0, y0, 弯点, x1, y1, 第几层] */
const LIMBS = (() => { const out = []; const go = (x, y, a, l, d, k) => { const j = RND[(k * 7 + d) % 480] - 0.5, w = a + j * 0.16, x1 = x + Math.cos(w) * l, y1 = y + Math.sin(w) * l * 0.92, m = [(x + x1) / 2 + Math.sin(k) * 4, (y + y1) / 2 + 3]; out.push([x, y, m[0], m[1], x1, y1, d]); if (d < 5) { go(x1, y1, a - 0.5 + d * 0.03, l * 0.79, d + 1, k * 2); go(x1, y1, a + 0.48 - d * 0.03, l * 0.8, d + 1, k * 2 + 1); } }; for (const [a, k] of [[Math.PI / 2 - 0.95, 1], [Math.PI / 2, 2], [Math.PI / 2 + 0.95, 3]]) go(0, 0, a, 44, 1, k); return out; })();

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, moon, path, ring, seg, sky } = K;
  const { hills, ground, arjuna, krishna, dots, flame, glow, plant, hut, tree, talk, ribbon } = common(K);
  /** 毕钵罗叶：心形，叶尖很长 */
  const leaf = (x, y, r, rot, a, c = LEAF) => at(x, y, rot, () => { g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-r * 0.9, -r * 0.1, -r * 0.75, r * 0.95, -r * 0.1, r * 1.15); g.lineTo(0, r * 1.75); g.lineTo(r * 0.1, r * 1.15); g.bezierCurveTo(r * 0.75, r * 0.95, r * 0.9, -r * 0.1, 0, 0); g.closePath(); const was = g.globalAlpha; g.globalAlpha = was * a; fill('#24504c'); g.globalAlpha = was; ink(c, a, 0.9); seg(0, 1, 0, r * 1.2, c, 0.7 * a, 0.6); for (const e of [-1, 1]) for (const k of [0.45, 0.8]) seg(0, r * k, e * r * 0.42, r * (k - 0.16), GOLD, 0.8 * a, 0.7); });
  /** 整棵倒树：树干上端在 (0, -58)。k 长出多少；leaves 叶子；now 微微晃 */
  const fig = (k, leaves, now, feed = 0) => {
    for (let n = 0; n < 11; n++) { const e = (n - 5) / 5, q = cl(k * 3); g.beginPath(); g.moveTo(e * 7, -50); g.bezierCurveTo(e * 20, -74, e * 54, -72 - (n % 2) * 12, e * 74 * q, (-86 - (n % 3) * 16) * q); ink(GOLD, 0.95 * q, 3.4 - Math.abs(e) * 1.6); } // 根，伸进上面的光里
    g.beginPath(); g.moveTo(-10, -56); g.bezierCurveTo(-6, -36, -7, -16, -9, 4); g.lineTo(9, 4); g.bezierCurveTo(7, -16, 6, -36, 10, -56); g.closePath(); fill('#5a4030'); ink(GOLD, 1, 1.7); for (let n = 0; n < 5; n++) seg(-5 + n * 2.5, -52, -5 + n * 2.4, 0, GOLD, 0.35, 0.7);
    LIMBS.forEach(([x0, y0, mx, my, x1, y1, d], n) => { const t = cl(k * 6.4 - d); if (t <= 0) return; const w = Math.sin(now * 0.8 + d + x0 * 0.03) * d * 0.25; g.beginPath(); g.moveTo(x0 + w, y0); g.quadraticCurveTo(lerp(x0, mx, t) + w, lerp(y0, my, t), lerp(x0, x1, t) + w, lerp(y0, y1, t)); ink(GOLD, 0.95, Math.max(0.9, 6 - d * 1.1));
      if (feed > 0.02) { const q = (now * 0.35 + d * 0.31 + RND[n]) % 1; light(lerp(x0, x1, q) + w, lerp(y0, y1, q), 2.4 - d * 0.2, THREE[n % 3], feed); }
      if (d >= 4 && leaves > 0.02) { const a = cl(leaves * 1.8 - RND[n + 20] * 0.8); if (a > 0) leaf(x1 + w, y1, d === 5 ? 6 : 5, (RND[n + 70] - 0.5) * 1.1 + Math.sin(now * 1.4 + n) * 0.08, a); } if (d === 5 && feed > 0.02 && n % 3 === 0) { light(x1 + w, y1 + 12, 2.5, [RED, GOLD, KRISHNA, SILVER, RAJAS][n % 5], feed); } });
  };
  const oval = (x, y, rx, ry, a = 1, c = LAMP) => { ell(x, y, rx, ry); g.globalAlpha = a * 0.9; fill('#1b2848'); g.globalAlpha = 1; ink(c, a, 1.6); ell(x, y, rx - 4, ry - 4); ink(c, 0.3 * a, 0.8); };
  const fire = (x, y, k, now, a = 1) => { glow(x, y - 18 * k, 62 * k, RAJAS, a); for (const [w, h, c, p] of [[13, 44, '214,96,52', 0], [9, 32, '244,158,74', 1.3], [4.6, 19, '255,232,170', 2.4]]) { const q = Math.sin(now * 5 + p) * 3 * k; g.beginPath(); g.moveTo(x - w * k, y); g.bezierCurveTo(x - w * 1.5 * k, y - h * 0.5 * k, x - w * 0.2 * k, y - h * 0.6 * k, x + q, y - h * k); g.bezierCurveTo(x + w * 0.5 * k, y - h * 0.6 * k, x + w * 1.5 * k, y - h * 0.4 * k, x + w * k, y); g.closePath(); fill(`rgba(${c},${a})`); } };
  const sun = (x, y, r, a) => { if (a > 0.02) { glow(x, y, r * 4, '255,214,140', a); for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU; seg(x + Math.cos(t) * r * 1.25, y + Math.sin(t) * r * 1.25, x + Math.cos(t) * r * (n % 2 ? 1.55 : 1.85), y + Math.sin(t) * r * (n % 2 ? 1.55 : 1.85), GOLD, a, 1.3); } } ell(x, y, r, r); g.globalAlpha = a; fill('#ffe6a8'); g.globalAlpha = 1; ink(GOLD, 0.4 + 0.6 * a, 1.4); };
  const altar = (x, y) => { for (let n = 0; n < 3; n++) { g.beginPath(); g.rect(x - 26 + n * 4, y - 8 - n * 8, 52 - n * 8, 8); fill('#4a3034'); ink(GOLD, 1, 1.1); for (let q = 1; q < 5; q++) seg(x - 26 + n * 4 + q * 9, y - 8 - n * 8, x - 26 + n * 4 + q * 9, y - n * 8, GOLD, 0.4, 0.7); } };

  return {
    talk({ s, now, p }) {
      talk({ s, now, word: p.word }); if (p.sprout > 0.02) { glow(200, -14, 120, SELF, 0.4 * p.sprout); at(200, 38, 0, () => { g.scale(0.62, 0.62); fig(ramp(s, 1, 5) * p.sprout, 0, now); }); } // 他说的那棵树，倒挂在车上面
      if (p.love > 0.02) { const t = ramp(s, 0.8, 4); glow(150, 224, 70 + 60 * t, GOLD, 0.8 * t); glow(276, 178, 110, KRISHNA, 0.7 * t); for (let n = 0; n < 5; n++) { const b = 14 + n * 9; dots(162, 218, 262, 182, cl(t * 1.6 - n * 0.12), n % 2 ? KRISHNA : GOLD, b); } for (let n = 0; n < 3; n++) ring(150, 224, 16 + n * 9, GOLD, t * (0.8 - n * 0.2), 1.2); }
    },
    fig({ s, now, p }) {
      const cut = p.cut > 0.02 ? ramp(s, 1.7, 1.95) : 0, fall = p.cut > 0.02 ? ramp(s, 2, 5.6) : 0; sky(0.9 + 0.1 * fall); hills(236, L, R, 0.6); ground(246, '#231f2e'); glow(200, -40, 260, SELF, 0.75);
      const f = p.feed; if (f > 0.02) { for (const [x, k] of [[-120, 0.6], [44, 0.62], [104, 0.5], [296, 0.52], [352, 0.62], [500, 0.6]]) hut(x, 254, k, 0.9 * f); for (let n = 0; n < 14; n++) light(20 + n * 27, 258 + (n % 3) * 5, 2.2, LAMP, 0.8 * f); }
      const drop = fall * 62, a = 1 - 0.72 * fall; // 树干断开：上半截留着根，下半截落下去、淡掉
      const cutY = 68, big = (q, l, f1, r1 = 0, dy = 0) => at(200, 92 + dy, r1, () => { g.scale(0.76, 0.76); fig(q, l, now, f1); }); if (cut < 0.02) big(1, p.leaf * (p.feed > 0.02 ? 1 : ramp(s, 0.3, 3.6)), f); else { g.save(); g.beginPath(); g.rect(L, -500, R - L, 500 + cutY); g.clip(); big(1, 1, 0); g.restore(); g.save(); g.beginPath(); g.rect(L, cutY + drop, R - L, 700); g.clip(); g.globalAlpha = a; big(1, 1 - fall * 0.75, 0, fall * 0.05, drop); g.restore(); g.globalAlpha = 1; glow(200, cutY + drop / 2, 80, SELF, 0.8 * cl(cut)); }
      if (f > 0.02 && cut < 0.02) [74, 136, 165, 200, 236, 266, 324].forEach((x, n) => { const tip = LIMBS.filter((q) => q[6] === 5).reduce((m, q) => (Math.abs(200 + q[4] * 0.76 - x) - q[5] * 0.12 < Math.abs(200 + m[4] * 0.76 - x) - m[5] * 0.12 ? q : m)), x0 = 200 + tip[4] * 0.76, y0 = 92 + tip[5] * 0.76, t = p.cut > 0.02 ? 1 : ramp(s, 1.2 + n * 0.25, 3.6 + n * 0.25); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(lerp(x0, x, 0.3 * t), lerp(y0, 252, t * 0.6), lerp(x0, x, t), lerp(y0, 256, t)); ink(GOLD, 0.8, 1.4); }); // 垂下来的气根，扎进人间
      if (p.leaf > 0.5 && f < 0.02) for (let n = 0; n < 9; n++) { const q = (now * 0.25 + n / 9) % 1, x = 90 + n * 28; ring(x, 150 + (n % 3) * 24, 6 + q * 20, GOLD, 0.6 * (1 - q), 1); } // 叶子是诗，会出声
      if (p.cut > 0.02) { const w = ramp(s, 0.3, 1.1), h = ramp(s, 1.35, 1.75) ** 2, back = ramp(s, 2, 3.4), rot = lerp(lerp(0.2, 0.95, w), 0.03, h) + back * 0.35; at(332, 108, rot, () => { seg(0, 24, -118, -40, '14,20,40', 1, 8); seg(0, 24, -118, -40, GOLD, 1, 5); at(-112, -37, 0.5, () => { g.beginPath(); g.moveTo(8, -9); g.quadraticCurveTo(-10, -13, -27, -27); g.quadraticCurveTo(-38, 0, -25, 27); g.quadraticCurveTo(-9, 12, 8, 9); g.closePath(); fill('#c8d4f2'); ink(SILVER, 1, 1.6); g.beginPath(); g.moveTo(-23, -21); g.quadraticCurveTo(-31, 0, -21, 21); ink('90,110,160', 0.9, 1); }); }); if (cut > 0 && s < 3) for (let n = 0; n < 14; n++) { const q = cl((s - 1.75) / 1.1), u = (n / 14) * TAU; ell(200 + Math.cos(u) * q * 50, cutY + Math.sin(u) * q * 34 + q * q * 24, 2, 2); fill(`rgba(${GOLD},${1 - q})`); } }
    },
    stream({ s, now }) {
      sky(1); glow(236, 62, 240, SELF, 0.8); hills(118, L, R, 1); ground(130, '#172338'); const P = (u) => [lerp(168, 236, u) + Math.sin(u * 8.5) * 74 * (1 - u) ** 1.2, lerp(300, 74, u ** 0.8)], W = (u) => lerp(46, 2.2, u ** 0.7), lft = [], rgt = [], pts = []; // 逆着水往上走，回到它流出来的地方
      g.beginPath(); g.moveTo(100, 132); g.quadraticCurveTo(190, 110, 236, 66); g.quadraticCurveTo(282, 112, 380, 132); g.closePath(); fill('#22304f'); ink(PALE, 0.9, 1.3); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(236, 66 + n * 6); g.quadraticCurveTo(270 - n, 112, 350 - n * 15, 131); ink(PALE, 0.35, 0.7); }
      for (let n = 0; n <= 50; n++) { const [x, y] = P(n / 50), w = W(n / 50); lft.push([x - w, y]); rgt.push([x + w, y]); pts.push([x, y]); } path([...lft, ...rgt.reverse()]); g.closePath(); fill('#2b5a8c'); path(lft); ink(LAMP, 0.95, 1.4); path(rgt); ink(LAMP, 0.95, 1.4); for (let n = 0; n < 60; n++) { const u = 1 - ((now * 0.06 + n / 60) % 1), [x, y] = P(u), w = W(u), o = (RND[n] - 0.5) * 1.5 * w; seg(x + o - w * 0.18, y, x + o + w * 0.18, y + 1, LAMP, 0.85, 1.2); }
      glow(236, 66, 60, SELF, 1); light(236, 66, 7, SELF, 1); for (const [x, y, h] of [[52, 196, 60], [330, 170, 48], [356, 250, 84], [-70, 230, 84], [500, 220, 80]]) tree(x, y, h); const t = ramp(s, 0.2, 6.4) * 0.86, [x, y] = P(t); for (let n = 0; n < 40; n++) { const u = (n / 40) * 0.86; if (u < t) { const [a, b] = P(u); ell(a, b, lerp(2.4, 1, u), lerp(2, 0.9, u)); fill(`rgba(${GOLD},0.95)`); } } arjuna(x, y, 1, lerp(9, 4.6, t)); ring(x, y, lerp(17, 9, t), GOLD, 0.8, 1.1);
    },
    home({ s, now }) {
      const t = ramp(s, 1.4, 5), d = 1 - t; sky(1 - 0.5 * t); if (t > 0.02) { const q = g.createLinearGradient(0, -120, 0, 260); q.addColorStop(0, `rgba(255,246,222,${0.94 * t})`); q.addColorStop(1, `rgba(240,206,140,${0.8 * t})`); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } hills(208, L, R, 0.7); ground(220, t > 0.5 ? '#4a4450' : '#1c1e34'); // 日、月、火都熄了，这里还是亮的
      sun(76, 96, 24, d); if (d > 0.03) moon(200, 84, d); ring(200, 84, 17, '150,108,52', 0.9 * t, 1.5); altar(324, 222); if (d > 0.03) fire(324, 196, 0.95 * d + 0.05, now, d); ring(76, 96, 24, '150,108,52', 0.9 * t, 1.5);
      for (const [x, k] of [[-120, 1], [142, 0.8], [470, 1]]) tree(x, 224, 70 * k); for (const x of [40, 104, 240, 268]) plant(x, 226, 30, { now, head: GOLD, w: 1.2 }); arjuna(200, 202, 1, 7.5); for (let n = 0; n < 3; n++) ring(200, 202, 15 + n * 9, GOLD, t * (0.9 - n * 0.22), 1.2);
    },
    part({ s, now }) {
      sky(1); hills(222, L, R, 0.6); ground(236); krishna(200, 24, 1, 15); glow(200, 24, 170, KRISHNA, 0.9); for (let n = 0; n < 3; n++) ring(200, 24, 32 + n * 13, KRISHNA, 0.5 - n * 0.13, 1); // 从大光里分出来的一点，把五种感官和心聚到身边
      for (let n = 0; n < 10; n++) { const x = 200 + (n < 5 ? -1 : 1) * (92 + (n % 5) * 52), y = 200 + (n % 2) * 12, k = ramp(s, 0.4 + (n % 5) * 0.25, 2.8 + (n % 5) * 0.25), u = lerp(200, x, k), v = lerp(36, y, k * k); oval(x, y, 15, 18, 0.7); flame(u, v + 3, 0.85, 1); g.beginPath(); g.moveTo(200 + Math.sign(x - 200) * 18, 32); g.quadraticCurveTo(lerp(200, x, 0.7), 60, u, v - 11); ink(KRISHNA, 0.45 * k, 1); }
      const t = ramp(s, 0.2, 2.4), y = lerp(40, 172, t); oval(200, 166, 47, 56, 0.95); seg(200, 46, 200, y - 24, KRISHNA, 0.9 * t, 1.6); flame(200, y, 1.7); if (t > 0.95) ring(200, 169, 14, KRISHNA, 0.7, 1); for (let n = 0; n < 6; n++) { const k = ramp(s, 2.4 + n * 0.35, 4 + n * 0.35), a = -Math.PI / 2 + (n / 6) * TAU + now * 0.12, r = lerp(150, 31, k), x = 200 + Math.cos(a) * r, yy = 168 + Math.sin(a) * r; if (k < 0.02) continue; light(x, yy, n ? 3.4 : 4.4, [GOLD, SILVER, RED, LEAF, RAJAS, TAMAS][n], k); seg(x, yy, lerp(x, 200, 0.5), lerp(yy, 168, 0.5), SELF, 0.4 * k, 0.8); }
    },
    scent({ s, now, half }) {
      sky(0.95); hills(206, L, R, 0.7); ground(218); for (let n = 0; n < 8; n++) plant(18 + n * 19, 224 + (n % 3) * 5, 34 + (n % 3) * 13, { now: now * 1.6, bend: 0.22, head: [GOLD, '240,170,190', SILVER][n % 3], w: 1.6 }); for (let n = 0; n < 6; n++) plant(-150 + n * 26, 226, 40, { now, bend: 0.22, head: GOLD, w: 1.5 });
      for (let n = 0; n < 6; n++) { const pts = []; for (let x = Math.max(L, 200 - half - 10); x <= Math.min(R, 200 + half + 10); x += 8) pts.push([x, 92 + n * 17 + Math.sin(x * 0.02 - now * 1.3 + n * 0.7) * 11]); path(pts); ink(PALE, 0.5, 1); } for (let n = 0; n < 44; n++) { const q = (now * 0.13 + n / 44) % 1, x = lerp(60, 520, q), y = lerp(176, 96 + RND[n] * 80, cl(q * 2.4)) + Math.sin(x * 0.02 - now * 1.3 + n) * 9; light(x, y, 2, [GOLD, '240,170,190', SILVER][n % 3], 0.95 * Math.sin(Math.PI * q)); } // 花留在原地，香气跟着风走
      const t = ramp(s, 1.2, 5.4); oval(104, 124, 32, 42, 1 - 0.65 * t); oval(312, 160, 32, 42, 0.45 + 0.55 * t); const x = lerp(104, 312, t), y = lerp(128, 164, t) - Math.sin(Math.PI * t) * 58; for (let n = 0; n < 6; n++) { const a = (n / 6) * TAU + now * 0.5; light(x + Math.cos(a) * 19 - Math.sin(Math.PI * t) * 12, y - 3 + Math.sin(a) * 19, 2.6, [GOLD, SILVER, RED, LEAF, RAJAS, TAMAS][n], 1); } flame(x, y, 1.5);
    },
    see({ s, now }) {
      sky(0.8); hills(210, L, R, 0.6); ground(222); const t = ramp(s, 1.2, 4.6); // 同样的两个身体，同样的一朵火；一边被雾遮住，一边看得清清楚楚
      for (const e of [-1, 1]) { const x = 200 + e * 92, y = 134; oval(x, y, 58, 74, 1, e > 0 ? LAMP : TAMAS); if (e > 0) { glow(x, y, 130, SELF, t); flame(x, y + 6, lerp(1.2, 2.7, t), lerp(0.25, 1, t)); for (let n = 0; n < 3; n++) ring(x, y, 32 + n * 9, SELF, t * (0.6 - n * 0.15), 1); } else flame(x, y + 6, 1.6, 0.3); const fog = e < 0 ? 1 : 1 - t; if (fog > 0.02) { g.save(); ell(x, y, 57, 73); g.clip(); for (let n = 0; n < 17; n++) { const u = x - 60 + (n % 4) * 40 + Math.sin(now * 0.4 + n) * 6 + (Math.floor(n / 4) % 2) * 14, v = y - 60 + Math.floor(n / 4) * 31; g.globalAlpha = 0.72 * fog; ell(u, v, 30, 19); fill('#1d1a30'); g.globalAlpha = 1; for (let m = 0; m < 3; m++) { ell(u, v + m * 3, 29 - m * 7, 18 - m * 5, 0, Math.PI, TAU); ink(TAMAS, fog * (0.9 - m * 0.2), 1); } } g.restore(); } arjuna(x + e * 4, 236, e > 0 ? 1 : 0.4, 6); }
    },
    three({ s, now }) {
      sky(0.8); hills(208, L, R, 0.7); ground(220); const t = (n) => ramp(s, 0.6 + n * 0.9, 2.6 + n * 0.9); krishna(200, 172, 1, 11); glow(200, 172, 130, KRISHNA, 0.9); // 日、月、火的光，都连着同一个来处
      sun(78, 72, 23, 0.95); moon(200, 44, 1); altar(326, 156); fire(326, 131, 1, now, 1); [[92, 96], [200, 68], [308, 146]].forEach(([x, y], n) => { for (let m = -2; m <= 2; m++) { const k = t(n), sx = 200 + (x - 200) * 0.12, sy = 158; const pts = []; for (let q = 0; q <= 16; q++) { const u = (q / 16) * k; pts.push([lerp(sx, x, u) + Math.sin(u * Math.PI) * m * 7 * (n === 1 ? 1 : 0.6), lerp(sy, y, u) + Math.sin(u * Math.PI) * m * (n === 1 ? 0 : 6)]); } path(pts); ink(KRISHNA, 0.9 - Math.abs(m) * 0.22, m ? 1 : 2); } const q = (now * 0.4 + n * 0.3) % 1; if (t(n) > 0.95) light(lerp(200, x, q), lerp(158, y, q), 2.6, KRISHNA, 1); }); [[78, 72, 46], [200, 44, 27], [326, 118, 40]].forEach(([x, y, r], n) => ring(x, y, r, KRISHNA, t(n) * 0.95, 1.4)); for (const x of [30, 120, 270, 366]) hut(x, 250, 0.5, 0.8);
    },
    soma({ s, now }) {
      sky(1); hills(172, L, R, 0.7); moon(200, 34, 1); ground(184, '#2c2430'); const t = ramp(s, 0.6, 3.4), u = ramp(s, 2.6, 5.8); // 他进到地里托住一切；又化成汁液，从月亮滴进草木
      glow(200, 262, 230, KRISHNA, 0.95 * t); krishna(200, 252, t, 10); const X = [-130, -60, 40, 88, 140, 260, 312, 360, 470, 540]; X.forEach((x, n) => { for (let m = -1; m <= 1; m++) { g.beginPath(); g.moveTo(x, 190); g.quadraticCurveTo(x + m * 9, 214, lerp(x + m * 12, 200, 0.42 * t), lerp(222, 248, t)); ink(KRISHNA, 0.35 + 0.6 * t, 1.3); } if (n % 3 === 1) tree(x, 192, 44 + 36 * u); else plant(x, 192, 24 + 34 * u, { now, head: u > 0.6 ? GOLD : null, w: 1.8 }); });
      X.forEach((x, n) => { const P = (k) => [lerp(200, x, k ** 1.3), lerp(54, 140, k)], pts = []; for (let q = 0; q <= 16; q++) pts.push(P((q / 16) * t)); path(pts); ink(SILVER, 0.4, 1); for (let m = 0; m < 5; m++) { const q = (now * 0.22 + m / 5 + n * 0.17) % 1; if (q < t) { const [a, b] = P(q); light(a, b, 2.2, SILVER, 0.95 * (1 - q * 0.4)); } } });
    },
    body({ s, now, p }) {
      sky(0.8); hills(224, L, R, 0.5); ground(234); const h = p.heart, F = p.fire; oval(200, 134, 76, 96, 1); // 一个身体：腹里的火，心里的光
      fire(200, 200, 1.05 * F + 0.02, now, cl(F * 1.4)); light(200, 192, 5, KRISHNA, F); ring(200, 192, 10, KRISHNA, F, 1.2);
      if (h < 0.6) for (const e of [-1, 1]) { const P = (k, m) => [200 + e * (17 + m * 7) + Math.sin(k * 6.5 + e + m * 0.5) * (7 + 9 * (1 - k)), lerp(-26, 144, k)], c = e < 0 ? LAMP : KRISHNA, a = 1 - h * 1.6; for (let m = 0; m < 2; m++) { path(Array.from({ length: 30 }, (_, q) => P(q / 29, m))); ink(c, a * (0.8 - m * 0.4), 1.8 - m * 0.6); } for (let n = 0; n < 6; n++) { const q = (now * 0.2 + n / 6) % 1; light(...P(e < 0 ? q : 1 - q, 0), 2.4, c, a * Math.sin(Math.PI * q)); } } // 一口气进，一口气出
      [[46, 0], [94, 1], [306, 2], [354, 3]].forEach(([x, n]) => { const y = 232, a = cl(1 - 1.2 * h), k = ramp(s, 1 + n * 0.5, 3 + n * 0.5); g.globalAlpha = a; g.beginPath(); g.moveTo(x - 21, y - 14); g.quadraticCurveTo(x, y + 12, x + 21, y - 14); g.closePath(); fill('#5a4030'); ink(GOLD, 1, 1.5); for (let m = 0; m < 5; m++) { ell(x - 12 + m * 6, y - 17 - (m % 2) * 4, 5, 4.4); fill(['#e8e0c8', '#a8c878', '#d8925a', '#e8c868'][n]); ink(GOLD, 1, 0.8); } g.globalAlpha = 1; if (h < 0.5) for (let m = 0; m < 4; m++) { const q = (now * 0.24 + m / 4) % 1; if (k > 0.3) light(lerp(x, 200, q), lerp(y - 24, 178, q) - Math.sin(Math.PI * q) * 30, 2.2, GOLD, k * Math.sin(Math.PI * q)); } });
      if (h > 0.02) { glow(200, 112, 120, KRISHNA, h); krishna(200, 112, h, 12); for (let n = 0; n < 26; n++) { const q = (now * 0.09 + n / 26) % 1, a = n * 2.4, r = 24 + q * 46; light(200 + Math.cos(a) * r, 114 + Math.sin(a) * r * 1.1, 2.3, n % 2 ? GOLD : SILVER, h * Math.sin(Math.PI * q)); } for (const x of [-140, -60, 20, 72, 328, 380, 460, 540]) { oval(x, 196, 17, 22, 0.8 * h); light(x, 192, 3.6, KRISHNA, h); ring(x, 192, 7, KRISHNA, 0.8 * h, 1); } }
    },
    persons({ s, now, p, half }) {
      const k = p.high, on = p.on; sky(1 - 0.3 * k); hills(214, L, R, 0.5); ground(226, '#1c1b2c'); if (k > 0.02) { for (const [y, rx, ry] of [[60, 120, 17], [128, 164, 22], [212, 196, 28]]) { ell(200, y, rx, ry); g.globalAlpha = 0.22 * k; fill(`rgb(${KRISHNA})`); g.globalAlpha = 1; ink(KRISHNA, 0.9 * k, 1.5); } } // 三界，由上面那一位托着
      const gone = k > 0.02 ? 1 : ramp(s, 1.6, 5.2); [[34, 40, GOLD], [62, 58, RED], [92, 48, SILVER], [122, 62, GOLD], [152, 38, RED]].forEach(([x, h, c], n) => { const w = cl(gone * 1.7 - n * 0.17); plant(x, 228, h * (1 - 0.4 * w), { c: w > 0.55 ? TAMAS : LEAF, head: w < 0.55 ? c : null, bend: w * 0.95, now, w: 1.6, a: on * (1 - 0.3 * w) }); for (let m = 0; m < 2; m++) { const lx = x + (m ? 12 : -8), ly = 136 + RND[n * 2 + m] * 34, z = cl(gone * 2 - RND[n * 2 + m + 30]); light(lx, ly, 3.6, m ? LAMP : GOLD, on * (1 - z)); ring(lx, ly, 6, PALE, 0.65 * on, 0.9); if (z > 0 && z < 1) light(lx, ly + z * 46, 2, m ? LAMP : GOLD, 1 - z); } }); // 花枯了，光一盏盏灭掉，只剩圈：可灭的
      g.globalAlpha = 1; g.beginPath(); g.moveTo(232, 226); g.bezierCurveTo(250, 212, 254, 132, 296, 130); g.bezierCurveTo(338, 132, 342, 212, 362, 226); g.closePath(); fill('#2c3a5c'); ink(SILVER, 0.6 + 0.4 * on, 1.7); for (let n = 0; n < 8; n++) seg(256 + n * 11, 220, 270 + n * 7, 172 - (n % 3) * 9, PALE, 0.4, 0.8); light(296, 188, 6, SILVER, on * (1 - 0.3 * k)); ring(296, 188, 13, SILVER, 0.9 * on, 1.2); // 稳稳不动的，是不灭的
      if (k > 0.02) { const t = ramp(s, 0.6, 3.6), y = lerp(60, 4, t); glow(200, y, 210, KRISHNA, k); krishna(200, y, k, 14); for (let n = 0; n < 3; n++) ring(200, y, 30 + n * 14, KRISHNA, k * (0.6 - n * 0.15), 1.1); for (let n = 0; n < 7; n++) { const e = (n - 3) / 3; g.beginPath(); g.moveTo(200 + e * 14, y + 14); g.quadraticCurveTo(200 + e * 150, 90, 200 + e * 190, 212); ink(KRISHNA, 0.55 * t, 1.1); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
