// 《雅各书》第 3 章的画面：讲座、绊脚的石头路、马嚼环、船舵、一点小火点着树林、烧着的轮子、驯得了的走兽飞鸟与驯不了的舌头、泉眼、无花果树、两种智慧。
// 光色与布景照第 1 章（kit）与第 2 章（kit2）。舌头 = 从一个人嘴边冒出来的一条红火；称颂 = 金的声弧，咒诅 = 红的乱线。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BRONZE, CLAY, FAIR, LEAF, RED, RND, STONE, WOODEN, strew } from './james-1.js';
import { kit2 } from './james-2.js';

export const BEATS = [
  { at: '不要许多人都去作教师', set: 'chair', dur: 7, p: {} },
  { at: '我们大家在许多事上都会绊跌', set: 'stones', dur: 8, p: {} },
  { at: '放进马嘴里', set: 'horse', dur: 8, p: {} },
  { at: '由一个极小的舵带着', set: 'ship', dur: 8, p: {} },
  { at: '多么小的火', set: 'forest', dur: 8, p: {} },
  { at: '把生命的轮子', set: 'wheel', dur: 7.5, p: {} },
  { at: '也已经被人类驯服了', set: 'tame', dur: 7.5, p: {} },
  { at: '满了致命的毒', set: 'wild', dur: 7.5, p: {} },
  { at: '我们用它称颂主', set: 'both', dur: 7.5, p: {} },
  { at: '涌出甜水和苦水', set: 'spring', dur: 8, p: {} },
  { at: '无花果树能结橄榄吗', set: 'figs', dur: 8, p: {} },
  { at: '带着智慧的温和', set: 'well', dur: 8, p: {} },
  { at: '不要说谎抵挡真理', set: 'against', dur: 7, p: {} },
  { at: '而是属地的', set: 'below', dur: 7.5, p: {} },
  { at: '哪里就有混乱', set: 'market', dur: 7, p: { mess: 1 } },
  { at: '首先是纯洁的', set: 'market', dur: 8, p: { mess: 1, calm: 1 } },
  { at: '在和平中为那些', set: 'sow', dur: 8.5, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), market: { mess: 0, calm: 0 } };

/** 第 3 章起用到的零件：无花果树、葡萄架、火舌、短剑 */
export const kit3 = (K) => {
  const J = kit2(K), { at, ell, fill, g, ink, seg, haze, fade, poly, D, C = J } = J;
  /** 无花果；橄榄 */
  J.fig = (x, y, z, c = '#6a3a62', e = '232,170,214') => { g.beginPath(); g.moveTo(x, y - 7 * z); g.bezierCurveTo(x + 2 * z, y - 3 * z, x + 6 * z, y - 1 * z, x + 5 * z, y + 4 * z); g.bezierCurveTo(x + 3 * z, y + 8 * z, x - 3 * z, y + 8 * z, x - 5 * z, y + 4 * z); g.bezierCurveTo(x - 6 * z, y - 1 * z, x - 2 * z, y - 3 * z, x, y - 7 * z); fill(c); ink(e, 1, 1.1); };
  J.oliveFruit = (x, y, z = 1) => { ell(x, y, 3.4 * z, 5 * z, 0.2); fill('#6d8a3e'); ink('214,232,150', 1, 1); };
  J.figTree = (x, y, k, now, seed = 0) => { D.tree(x, y, k, now, seed); for (const [a, b] of [[-40, -78], [-22, -62], [-4, -76], [16, -60], [36, -74], [-28, -98], [8, -100], [26, -92], [50, -84], [-52, -86]]) J.fig(x + a * k, y + b * k, 1.15 * k); };
  /** 搭在木架上的葡萄树 */
  J.vine = (x, y, w, h, now) => { for (const e of [-1, 1]) seg(x + (e * w) / 2, y, x + (e * w) / 2, y - h, WOODEN, 1, 3.4); seg(x - w / 2 - 6, y - h, x + w / 2 + 6, y - h, WOODEN, 1, 3); g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 14, y - h * 0.3, x - 14, y - h * 0.6, x, y - h); ink('150,120,96', 1, 4); for (const e of [-1, 1]) { g.beginPath(); g.moveTo(x, y - h * 0.9); g.quadraticCurveTo(x + e * w * 0.25, y - h * 1.1, x + e * w * 0.48, y - h); ink('150,120,96', 1, 2.4); } for (let n = 0; n < 14; n++) { const q = (n / 13 - 0.5) * w; at(x + q, y - h + (n % 2 ? 4 : -4), Math.sin(now + n) * 0.08, () => { for (const t of [-1.2, 0, 1.2]) C.leaf(0, 0, Math.PI / 2 + t * 0.9 + (n % 2 ? 0 : Math.PI), 0.9, LEAF); }); } for (const q of [-0.34, -0.08, 0.2, 0.4]) C.grapes(x + q * w, y - h + 12, 1.1); };
  /** 舌头：一条往前舔的红火，根在 (x, y)，朝 dir */
  J.tongue = (x, y, len, dir, now, a = 1) => { if (len <= 1) return; at(x, y, dir, () => { for (const [k, c] of [[1, '196,44,44'], [0.68, '240,120,64'], [0.36, '255,220,150']]) { const w = len * 0.17 * k, l = len * k, b = Math.sin(now * 5) * len * 0.09 * k; g.beginPath(); g.moveTo(0, -w * 0.5); g.bezierCurveTo(l * 0.3, -w * 1.7, l * 0.6, -w + b, l, b * 1.7); g.bezierCurveTo(l * 0.6, w * 0.9 + b, l * 0.3, w * 1.5, 0, w * 0.5); g.closePath(); fill(`rgba(${c},${a})`); } }); };
  /** 短剑：宽刃、木柄，没有十字护手。柄在 (x, y) */
  J.sword = (x, y, rot, z = 1, a = 1) => fade(a, () => at(x, y, rot, () => { g.scale(z, z); poly([[-4, -4], [-5, -20], [-4, -36], [0, -48], [4, -36], [5, -20], [4, -4]], '#8f9dc2', '236,242,255', 1, 1.3); seg(0, -8, 0, -38, '236,242,255', 0.6, 0.8); ell(0, -2, 6, 3); fill('#7a5634'); ink(BRONZE, 1, 1.2); seg(0, 0, 0, 12, WOODEN, 1, 5); ell(0, 14, 5, 4); fill('#7a5634'); ink(BRONZE, 1, 1.2); }));
  return J;
};

const TREES = strew(4417, 40, L, R, 150, 246, 30);

const sets = (K0) => {
  const J = kit3(K0), { g, at, ell, fill, hills, horse, ink, jar, palm, path, ring, seg, ship, sky, water, wind, foam, light, haze, fade, poly, box, ground, god, james, man, fall, hop, steps, blob, N, M, V, D } = J;
  return {
    chair({ s, now }) {
      const FY = 192, k = ramp(s, 0.4, 3.6), b = ramp(s, 3, 6); J.hall(now, { FY });
      // 会堂前头只有一把讲座的石椅，大家都往那儿挤；上头照下来的光，落在讲座上的特别亮
      haze(200, 40, 90, 0.5 + 0.5 * b); haze(200, 128, 90, 0.9 * b, FAIR); fall(172, 228, 40, 170, now, b, 44); box(160, 176, 80, 16, '#4a5472', STONE, 1, 1.4); box(172, 144, 56, 32, '#424b69', STONE, 1, 1.4); box(172, 92, 56, 54, '#39425f', STONE, 1, 1.4); for (const e of [-1, 1]) box(200 + e * 32 - 5, 130, 10, 46, '#4a5472', STONE, 1, 1.2); james(200, 134, 11, now); J.desk(286, 200, 1, 0.8);
      const P = [[24, 214], [52, 240], [70, 210], [98, 236], [330, 214], [372, 236], [304, 240], [350, 206], [130, 250], [270, 250]]; P.forEach(([x, y], n) => { const X = lerp(x, 200 + (x - 200) * 0.42 + (n % 3) * 5, k), Y = lerp(y, 204 + (y - 206) * 0.72, k); steps(x, y + 9, X, Y + 9, k, LAMP, 0.5); man(X, Y + hop(now, k < 1, n), 6); });
    },
    stones({ s, now }) {
      sky(0.9); const H = 200; hills(H - 26, L, R, 0.8); ground(H - 22); V.road((t) => [lerp(-420, 820, t), 226], 78, 78);
      // 满是石头的路：人人都绊了一跤；只有一个，嘴上像戴着马勒那样管得住，一步一步走过去
      for (const [x, y, w] of [[62, 214, 24], [136, 246, 26], [214, 212, 22], [286, 248, 28], [360, 216, 24], [-60, 236, 28], [470, 240, 28], [-160, 214, 24], [580, 220, 26], [680, 246, 28]]) J.rock(x, y, w * 1.35, w * 0.95);
      [[66, 214, 0], [140, 246, 0.8], [290, 248, 1.6], [364, 216, 2.2], [-56, 236, 0.4], [474, 240, 1]].forEach(([rx, y, d]) => { const a = cl((s - d * 0.6) / 1.6), f = cl((s - d * 0.6 - 1.6) / 0.6), x = f > 0 ? lerp(rx - 14, rx + 26, f) : lerp(rx - 70, rx - 14, a); steps(rx - 70, y + 4, rx - 14, y + 4, a, LAMP, 0.5); man(x, lerp(y - 8, y + 4, f) - Math.sin(Math.PI * f) * 18, 8, 1 - 0.3 * f); if (f > 0.9) for (let m = 0; m < 5; m++) { const t = -2.4 + m * 0.42; seg(x + Math.cos(t) * 10, y + 4 + Math.sin(t) * 10, x + Math.cos(t) * 17, y + 4 + Math.sin(t) * 17, RED, 0.95, 1.6); } });
      const w = ramp(s, 1.4, 7.6), x = lerp(10, 232, w), y = 228 - Math.sin(w * 9) * 6; haze(x, y, 50, 0.8); steps(-10, 236, x, 236, 1, GOLD, 0.9); man(x, y, 11.5); J.whole(x, y, 19, ramp(s, 5, 7.6)); J.bridle(x - 44, 246, 0.6);
    },
    horse({ s, now }) {
      sky(0.9); const H = 226; hills(H - 30, L, R, 0.8); ground(H - 10); J.grass(H + 4, H + 50, now, 0, 120); const on = s > 3.2, t = now * (on ? 3.6 : 8), fly = ramp(s, 0, 2.6), turn = ramp(s, 3.6, 5), go = ramp(s, 4.8, 7.8);
      // 马先是乱冲；一小截嚼环放进嘴里，它整个身子就转过来，跟着缰绳走了
      const x = on ? lerp(240, 196, go) : lerp(20, 240, fly), dir = Math.cos(Math.PI * turn), sx = Math.abs(dir) < 0.12 ? 0.12 * Math.sign(dir || 1) : dir; for (let n = 0; n < 8; n++) { const q = (now * 1.2 + n / 8) % 1; if (!on) { ell(x - 50 - q * 50, H + 6 - q * 16, 3 + q * 7, 2 + q * 4); ink(PALE, 0.7 * (1 - q), 1); } } at(x, H + 8, 0, () => { g.scale(sx * 1.75, 1.75); g.save(); g.beginPath(); g.rect(-70, -67.5, 140, 90); g.clip(); horse(0, 0, 1, s > 7.6 ? 0.4 : t, 1, ['#33426e', LAMP, '51,66,110']); g.restore(); if (on) { path([[33, -62], [40, -56], [47, -47]]); ink(CLAY, 1, 2); seg(41, -51, 49, -44, FAIR, 1, 2.6); ring(45, -47, 3.6, GOLD, 1, 1.8); } });
      const hx = x + sx * 1.75 * 45, hy = H + 8 - 47 * 1.75, mx = on ? lerp(330, 44, ramp(s, 3.4, 5.2)) : 340; if (on) { g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo((hx + mx) / 2, hy + 44, mx, H - 14); ink(CLAY, 1, 2.2); haze(hx, hy, 40, 0.9); } man(mx, H - 14 + hop(now, on && s < 7.6), 9); if (s > 1 && !on) J.bridle(lerp(330, 304, ramp(s, 1.4, 3.1)), lerp(H - 24, H - 66, ramp(s, 1.4, 3.1)), 0.9);
    },
    ship({ s, now }) {
      sky(0.5); K0.clouds(0.8); wind(0.8); const k = ramp(s, 1.6, 6.8), x = lerp(120, 190, k), y = 178 + Math.sin(now * 1.3) * 5;
      // 大风推着一条大船；船尾那两片小小的舵一转，整条船就朝有灯火的海湾过去，绕开礁石
      { path([[262, 178], [290, 150], [330, 138], [R, 128], [R, 230], [262, 230]]); g.closePath(); fill('#16213f'); ink(PALE, 0.7, 1.2); } for (const [a, b, z] of [[330, 146, 0.7], [362, 142, 0.8], [394, 144, 0.75], [440, 140, 0.9], [520, 138, 0.9], [610, 138, 0.9]]) at(a, b, 0, () => { g.scale(z, z); J.house(0, 0, 34, 28, 1); }); haze(360, 134, 80, 0.4 + 0.5 * k); water(0, 2, 0.34, 172);
      at(x, y, lerp(0.1, -0.08, k) + Math.sin(now * 1.3) * 0.04, () => { g.scale(1.42, 1.42); ship({ sail: 1 }); const a = lerp(0.55, -0.5, ramp(s, 1, 3)); for (const [ox, oy, z] of [[-42, -13, 0.86], [-50, -16, 1]]) at(ox, oy, a, () => { g.scale(z, z); haze(-8, 30, 26, 0.8); seg(4, -14, -8, 24, FAIR, 1, 2.2); poly([[-5, 18], [-16, 36], [-8, 44], [1, 22]], '#8a6032', FAIR, 1, 1.6); }); man(-42, -32, 5); });
      water(4, 9, 0.24, 186); foam(5, 0.4); for (const [a, b, w, h] of [[42, 246, 54, 38], [92, 256, 40, 24], [2, 260, 50, 30]]) J.rock(a, b, w, h); for (let n = 0; n < 9; n++) { const q = n / 9; ell(lerp(-10, x - 96, q), lerp(226, 212, q) + Math.sin(q * 6 + now) * 3, 10 - q * 4, 2); ink(LAMP, 0.6, 1.2); }
    },
    forest({ s, now }) {
      sky(0.8); const H = 132; hills(H, L, R, 0.7); ground(H - 2, 0.4); const k = cl((s - 1.2) / 6.2), X = 66, Y = 250;
      // 一点火星落在一棵树脚下，火一棵接一棵烧过去，整片树林都着了
      haze(200, 160, 260, 0.8 * ramp(s, 3, 7.6), '226,96,54');
      TREES.forEach(([x, y, t], n) => { const d = Math.hypot(x - X, (y - Y) * 1.4) / 390, f = cl((k * 1.25 - d) * 5), z = lerp(0.55, 1.05, (y - 150) / 96) * (0.9 + t * 0.3); V.olive(x, y, z * 1.25, now); if (f > 0) { fade(f * 0.6, () => { ell(x, y - 42 * z, 24 * z, 24 * z); fill('#1a0c10'); }); J.fire(x, y - 14 * z, z * 1.5 * f, now + n, f); J.fire(x + 4, y - 46 * z, z * 1.1 * f, now * 1.1 + n, f); } });
      if (k > 0.3) for (let n = 0; n < 40; n++) { const [a, b, c] = RND[n + 10], t = (now * (0.2 + c * 0.2) + b) % 1; ell(lerp(-60, 460, a) + Math.sin(now + n) * 6, lerp(210, 10, t), 1.5, 1.5); fill(`rgba(255,190,110,${cl(k * 1.6 - 0.4) * (1 - t)})`); }
      const f = cl(s / 1.1); haze(X, lerp(180, Y, f), 22, 1, '255,150,80'); J.flame(X, lerp(180, Y, f) + 5, 13, 4, now * 6, '250,190,100', 1); man(24, 240, 7);
    },
    wheel({ s, now }) {
      sky(0.5); const H = 224, k = ramp(s, 1, 4.6); hills(H - 14, L, R, 0.5); g.fillStyle = '#1a1424'; g.fillRect(L, H - 6, R - L, 500); seg(L, H - 6, R, H - 6, PALE, 0.7, 1.2);
      // 地底下的裂缝里烧着火；火窜到一个人嘴边，成了火舌，又舔着一只大木轮，整圈烧起来
      path([[40, H - 6], [58, H + 14], [48, H + 26], [74, H + 74], [96, H + 74], [88, H + 24], [102, H + 12], [116, H - 6]]); g.closePath(); fill('#5a1014'); ink(RED, 1, 1.8); haze(78, H + 40, 90, 0.9, '236,80,50'); for (let n = 0; n < 5; n++) J.flame(56 + n * 11, H + 30 - (n % 2) * 4, 34 + (n % 3) * 9, 6, now * 5 + n, n % 2 ? '240,130,66' : '206,54,44', 0.95); const up = ramp(s, 0, 1.4); if (up > 0.02) J.flame(78, H - 4, 34 * up, 6, now * 5, '236,90,56', 0.9);
      man(78, H - 46, 11); light(78, H - 46, 0.1 + 6 * up, RED, up); J.tongue(88, H - 48, 78 * ramp(s, 0.8, 2.6), -0.34, now); const X = 256, Y = 128, r = 78, roll = now * 0.5; haze(X, Y, 1 + 150 * k, 0.7 * k, '236,96,54'); seg(X, Y, X, H - 4, WOODEN, 1, 11); ring(X, Y, r, WOODEN, 1, 12); ring(X, Y, r + 6, BRONZE, 1, 1.6); ring(X, Y, r - 6, BRONZE, 1, 1.4); for (let n = 0; n < 8; n++) { const t = (n / 8) * TAU + roll; seg(X + Math.cos(t) * 12, Y + Math.sin(t) * 12, X + Math.cos(t) * (r - 6), Y + Math.sin(t) * (r - 6), WOODEN, 1, 6); } ell(X, Y, 14, 14); fill('#6a4a2c'); ink(BRONZE, 1, 2); ell(X, Y, 5, 5); fill('#0b1022'); [[Math.PI, 3.4, 1], [-Math.PI / 2, 6.4, 1], [0, 8, 1], [Math.PI / 2, 6, 0.4]].forEach(([q, z, a]) => { const x = X + Math.cos(q + 0.35) * 44, y = Y + Math.sin(q + 0.35) * 44; haze(x, y, 20, 0.5 * a); man(x, y, z, a); });
      // 从火舌碰到的左边起，往两头烧满一圈
      for (let n = 0; n < 26; n++) { const t = (n / 26) * TAU, d = Math.abs(t - Math.PI) / Math.PI, f = cl((k * 1.4 - d) * 3); if (f > 0.02) J.flame(X + Math.cos(t) * r, Y + Math.sin(t) * r + 6, (26 + (n % 4) * 6) * f, 7, now * 5 + n * 1.3, n % 2 ? '240,140,70' : '214,60,46', 0.92 * f); }
      for (const [x, z] of [[-90, 70], [-180, 60], [500, 74], [610, 60]]) J.house(x, H + 6, z, z * 0.8, 0.5);
    },
    tame({ s, now }) {
      sky(0.95); const H = 176; hills(H - 10, L, R, 0.8); ground(H - 6); const k = (n) => ramp(s, 0.2 + n * 1.3, 1.8 + n * 1.3);
      // 牛套上绳子跟着人走，鸟落到人脚边吃谷子，蛇在人跟前盘成一圈不动，鱼游到喂食的人跟前
      { const a = k(0), x = lerp(200, 92, a); J.ox(x + 34, H + 34, 1.02, now * 3, { flip: -1 }); man(x - 38, H + 16 + hop(now, a < 1), 7.6); g.beginPath(); g.moveTo(x - 32, H + 16); g.quadraticCurveTo(x - 20, H + 26, x - 6, H - 2); ink(CLAY, 1, 2); }
      { const a = k(1); ell(250, H + 30, 26, 7); fill('#5a4030'); ink(CLAY, 1, 1.4); for (let n = 0; n < 9; n++) { ell(234 + n * 4, H + 27 + (n % 3) * 2, 1.5, 1.5); fill(`rgba(${GOLD},1)`); } for (const [d, q, e] of [[-34, 0, 1], [30, 0.12, -1], [4, 0.24, -1]]) { const t = cl(a * 1.3 - q), X = lerp(400 + d, 250 + d, t), Y = lerp(10, H + (d === 4 ? 20 : 34), t); if (t < 1) { const w = Math.sin(now * 12) * 9; for (const f of [-1, 1]) { g.beginPath(); g.moveTo(X, Y - 8); g.quadraticCurveTo(X + f * 12, Y - 18 - w, X + f * 24, Y - 10 - w); ink(LAMP, 1, 2.4); } ell(X, Y - 7, 9, 5); fill('#8a94b8'); ink(LAMP, 1, 1.2); } else M.sparrow(X, Y, 1.05, e, now, '#7a84a8'); } man(304, H + 4, 7.6); }
      { const a = k(2), pts = []; for (let m = 0; m <= 60; m++) { const q = m / 60, u = q * 13, v = 30 * (1 - q * 0.72); pts.push([lerp(400 - q * 90, 316 + Math.cos(u) * v, a), lerp(H + 66 + Math.sin(q * 14 + now * 3) * 9, H + 66 + Math.sin(u) * v * 0.34 - q * 10, a)]); } path(pts); ink('30,52,34', 1, 9); path(pts); ink('150,196,128', 1, 5.6); const [hx, hy] = pts.at(-1); ell(hx - 3, hy - 1, 7, 4.6, 0.1); fill('#5c8450'); ink('200,236,170', 1, 1.3); man(366, H + 56, 7.6); }
      { const a = k(3); ell(120, H + 78, 100, 20); fill('#1c3a5c'); ink(LAMP, 0.95, 1.5); for (let n = 0; n < 5; n++) { const X = lerp(70 + n * 34, 172 + (n % 3) * 15, a), Y = H + 72 + (n % 3) * 7; at(X, Y, 0, () => { g.scale(-1, 1); g.beginPath(); g.moveTo(-11, 0); g.quadraticCurveTo(0, -7, 10, 0); g.lineTo(16, -5); g.lineTo(16, 5); g.lineTo(10, 0); g.quadraticCurveTo(0, 7, -11, 0); fill('#7f9ccc'); ink(LAMP, 1, 1.1); }); } man(222, H + 58, 7); for (let n = 0; n < 5; n++) { const t = (now * 0.7 + n / 5) % 1; ell(lerp(214, 186, t), H + 58 + t * 14, 1.7, 1.7); fill(`rgba(${GOLD},${a})`); } }
    },
    wild({ s, now }) {
      sky(0.6); const H = 218, k = ramp(s, 0.4, 2), snap = ramp(s, 3, 4), p = ramp(s, 3.4, 7); hills(H - 14, L, R, 0.6); ground(H - 10); J.grass(H + 2, H + 44, now, p, 130);
      // 众人拿绳子去捆那条火舌，绳子一根根烧断；它乱窜，滴下来的黑毒把草都弄枯了
      const X = 200, Y = 186, len = lerp(70, 128, snap), dir = -Math.PI / 2 + Math.sin(now * 2.3) * lerp(0.15, 0.6, snap); haze(X, 130, 130, 0.8, '226,80,54'); man(X, Y + 8, 13); light(X, Y + 8, 8, RED, 1); J.tongue(X, Y, len, dir, now);
      [[54, 226], [92, 246], [134, 232], [270, 232], [308, 246], [350, 226]].forEach(([x, y], n) => { const e = x < 200 ? -1 : 1, tx = X + Math.cos(dir) * 52, ty = Y + Math.sin(dir) * (34 + (n % 3) * 16), mx = lerp(x, tx, 0.45 * k), my = lerp(y, ty, 0.45 * k); if (snap < 0.5) seg(x, y, lerp(x, tx, k), lerp(y, ty, k), CLAY, 1, 2.2); else { const q = lerp(my, y + 8, snap); g.beginPath(); g.moveTo(x + e * 14 * snap, y); g.quadraticCurveTo(lerp(x, mx, 0.6), my + 10, mx, q); ink(CLAY, 1, 2.2); J.flame(mx, q + 3, 11, 3, now * 6 + n, '244,150,80', 1); } man(x + e * 14 * snap, y, 6.4); });
      for (let n = 0; n < 16; n++) { const [a, b] = RND[n + 140], t = (now * 0.6 + b) % 1; ell(X + (a - 0.5) * 190, lerp(100 + b * 40, H + 24, t * t), 3, 4.4); fill(`rgba(20,10,26,${snap})`); ink('150,90,190', snap * 0.95 * (1 - t * 0.4), 1.2); } for (const [x, y, w] of [[120, 250, 30], [210, 256, 36], [296, 252, 26]]) { ell(x, y, w * p, w * 0.24 * p); fill('#140a1a'); ink('150,90,190', 0.95 * p, 1.2); }
    },
    both({ s, now }) {
      sky(0.9); const H = 216, a = ramp(s, 0.2, 1.4), b = ramp(s, 3, 4.6); hills(H - 14, L, R, 0.7); god(120, -8, 46, now); ground(H - 10);
      // 同一个人，同一张嘴：往上是一缕缕金的称颂，横着是一道道红的咒诅，打在一个里面带着金光的人身上
      for (let e = 0; e < 3; e++) { const P = []; for (let q = 0; q <= a + 0.001; q += 0.04) P.push([lerp(120, 120, q) + Math.sin(q * 6 + e * 2.1 + now * 0.8) * (3 + q * 9), lerp(H - 24, 14, q)]); path(P); ink('255,226,158', 0.5 * a, 1.2); } for (let n = 0; n < 30; n++) { const t = (now * 0.13 + n * 0.381) % 1; if (t > a) continue; ell(lerp(120, 120, t) + Math.sin(t * 6 + n * 2.1 + now * 0.8) * (3 + t * 9), lerp(H - 24, 14, t), 1.9, 1.9); fill(`rgba(255,236,186,${Math.sin(Math.PI * (0.1 + t * 0.85)) * a})`); } man(120, H - 8, 13); for (let n = 0; n < 5; n++) N.strand(136, H - 10, 302, H - 34 + n * 13, b, now * 1.7, RED, 1, 8, 0.2 + n * 0.02, 2.2, n % 2);
      const hit = ramp(s, 4.6, 6.6), sh = Math.sin(now * 18) * 1.6 * hit, X = 322 + 14 * hit + sh; haze(X, H - 8, 60, 0.8 * (1 - 0.6 * hit)); man(X, H - 8, 12, 1 - 0.4 * hit); light(X, H - 8, 6, GOLD, 1 - 0.45 * hit); [[-70, 232], [-130, 246], [470, 240], [540, 228]].forEach(([x, y]) => man(x, y, 5, 0.7));
    },
    spring({ s, now }) {
      sky(0.95); const H = 188; hills(H - 20, L, R, 0.8); ground(H - 12); const bit = ramp(s, 1.7, 4), X = 200, Y = 132;
      // 石头缝里一个泉眼。要是同一个泉眼一半流甜水、一半流苦水，来打水的人就只好提着空罐走开
      J.rock(X, H + 8, 210, 128, STONE, '#26304f'); J.rock(X - 74, H + 14, 80, 58, PALE, '#1f2a4a'); J.rock(X + 78, H + 14, 84, 64, PALE, '#1f2a4a'); ell(X, Y, 19, 11); fill('#050812'); ink(STONE, 1, 1.8);
      const pour = (x0, x1, c, a) => { for (let n = 0; n < 9; n++) { const q = lerp(x0, x1, n / 8); g.beginPath(); g.moveTo(X + q * 0.55, Y + 5); g.bezierCurveTo(X + q * 0.8, Y + 20, X + q, H - 6, X + q * 1.25, H + 34); ink(c, a * (0.7 + 0.3 * Math.sin(now * 5 + n * 2)), 2.8); } for (let n = 0; n < 8; n++) { const t = (now * 0.8 + n / 8) % 1, q = lerp(x0, x1, RND[n][0]); ell(X + q * lerp(0.6, 1.25, t), lerp(Y + 8, H + 34, t), 1.6, 3); fill(`rgba(255,255,255,${a * 0.9})`); } };
      ell(X, H + 44, 150, 26); fill('#24507e'); ink(LAMP, 1, 1.6); pour(-18, 18, '150,200,250', 1); if (bit > 0.01) fade(bit, () => { g.save(); g.beginPath(); g.rect(X, 100, 400, 300); g.clip(); ell(X, H + 44, 150, 26); fill('#4a3a22'); ink('190,150,80', 1, 1.6); g.restore(); pour(2, 18, '150,112,56', 1); }); for (let n = 0; n < 4; n++) { const t = (now * 0.4 + n / 4) % 1; ell(X, H + 38, 16 + t * 90, 3 + t * 15); ink(LAMP, 0.7 * (1 - t), 1.1); }
      man(70, H + 40, 8); jar(94, H + 60, 28, 1); man(lerp(330, 372, bit), H + 40, 8); jar(lerp(306, 350, bit), H + 60, 28, 1); if (bit > 0.3) steps(330, H + 54, 372, H + 54, bit); palm(-60, H + 14, 84, 0.8); palm(470, H + 14, 84, 0.8); palm(28, H - 4, 60, 0.8);
    },
    figs({ s, now }) {
      sky(1); const H = 214; hills(H - 16, L, R, 0.8); g.fillStyle = '#1c2636'; g.fillRect(L, H - 10, R - L, 500); seg(L, H - 10, R, H - 10, PALE, 0.7, 1.2);
      // 左边一棵无花果树，右边一架葡萄；橄榄挂不到无花果树上，无花果也挂不到葡萄架上，都掉到地上
      J.figTree(108, H + 14, 1.12, now); J.vine(296, H + 14, 150, 104, now); D.tree(-110, H + 10, 0.95, now, 20); D.tree(510, H + 10, 0.95, now, 40);
      [[60, 64], [96, 40], [140, 56], [118, 82]].forEach(([x, y], n) => { const a = cl((s - 0.4 - n * 0.3) / 1.4), f = cl((s - 2.6 - n * 0.5) / 1), Y = f > 0 ? lerp(y + 60, H + 26 + (n % 2) * 9, f * f) : lerp(y - 40, y + 60, ease(a)); if (a > 0) { haze(x, Y, 20, 0.6 * (1 - f)); J.oliveFruit(x, Y, 1.7); } });
      [[250, 60], [292, 48], [334, 62]].forEach(([x, y], n) => { const a = cl((s - 0.8 - n * 0.3) / 1.4), f = cl((s - 3.6 - n * 0.5) / 1), Y = f > 0 ? lerp(H - 62, H + 28 + (n % 2) * 8, f * f) : lerp(y - 30, H - 62, ease(a)); if (a > 0) { haze(x, Y, 22, 0.6 * (1 - f)); J.fig(x, Y, 1.7); } }); man(200, H + 26, 8);
    },
    well({ s, now }) {
      sky(0.95); const H = 206; hills(H - 16, L, R, 0.8); ground(H - 12); J.house(-90, H + 4, 84, 62, 0.8); J.house(506, H + 4, 84, 62, 0.8); D.tree(382, H, 0.7, now);
      // 井边：这个人不出声，一罐一罐替别人打水，老人的那罐他还送过去；脚印是金的
      ell(110, H + 34, 46, 14); fill('#39425f'); ink(STONE, 1, 1.8); box(64, H + 24, 92, 10, '#39425f'); ell(110, H + 24, 46, 14); fill('#4a5472'); ink(STONE, 1, 1.8); ell(110, H + 24, 33, 9); fill('#0a1a30'); ink(LAMP, 0.9, 1.2); for (const x of [68, 152]) seg(x, H + 26, x, H - 50, WOODEN, 1, 4); seg(60, H - 50, 160, H - 50, WOODEN, 1, 4.4); const u = Math.abs(Math.sin(now * 1.1)); seg(110, H - 50, 110, H + 20 - u * 34, CLAY, 1, 2); jar(110, H + 32 - u * 34, 20, 1);
      [[176, 0], [206, 1], [236, 2]].forEach(([x, n]) => { const k = ramp(s, 0.4 + n * 1.2, 1.6 + n * 1.2); haze(x, H + 20, 30, 0.7 * k); jar(x, H + 40, 32, 1); ell(x, H + 9.4, 4.4, 1.6); fill(`rgba(150,200,250,${k})`); man(x + 15, H + 48 + (n % 2) * 5, 5.6, 0.85); }); const w = ramp(s, 4.2, 7.4), x = lerp(136, 318, w), y = lerp(H + 2, H + 42, cl(w * 2.5)); steps(140, H + 56, x, H + 56, w, GOLD, 0.95); haze(x, y, 50, 0.85); man(x, y + hop(now, w > 0 && w < 1), 9.5); J.whole(x, y, 15, w); if (w > 0) jar(x + 20, y + 16, 28, 1); man(352, H + 38, 7, 0.65 + 0.35 * w); M.stick(368, H + 60, 0.08, 44, 1);
    },
    against({ s, now }) {
      sky(0.7); const H = 216, k = ramp(s, 0.4, 2.6), q = ramp(s, 2.6, 5.4); hills(H - 14, L, R, 0.6); ground(H - 10); god(340, 90, 40, now);
      // 心里又红又青的人大声夸自己，还扯起一整幅布去挡右边照过来的金光；布挡不住，光还是漏过来
      man(112, H - 8, 13); light(112, H - 8, 8, '150,170,70', 1); light(112, H - 8, 4.6, RED, 1); for (let n = 0; n < 4; n++) { const t = (now * 0.34 + n / 4) % 1; g.beginPath(); g.arc(112, H - 8, 18 + t * 88, Math.PI * 0.86, Math.PI * 1.62); ink(RED, 0.95 * k * Math.sin(Math.PI * (0.1 + 0.9 * t)), 2); }
      const v = ramp(s, 5, 6.8); haze(229, 60, 90 * v + 1, 0.9 * v); haze(150, 150, 110 * v + 1, 0.6 * v);
      const top = lerp(H - 6, 58, q); seg(196, H + 20, 196, top - 6, WOODEN, 1, 4); seg(262, H + 20, 262, top - 6, WOODEN, 1, 4); if (q > 0.02) { const B2 = H + 2; g.beginPath(); g.moveTo(194, top); g.quadraticCurveTo(229, top + 8, 264, top); g.quadraticCurveTo(258 + Math.sin(now * 2) * 3, (top + B2) / 2, 264, B2); g.quadraticCurveTo(229, B2 + 6, 194, B2); g.quadraticCurveTo(200, (top + B2) / 2, 194, top); g.closePath(); fill('#3a1a26'); ink(RED, 1, 1.8); for (let n = 1; n < 6; n++) { g.beginPath(); g.moveTo(194 + n * 11.6, top + 5); g.quadraticCurveTo(198 + n * 11.6, (top + B2) / 2, 194 + n * 11.6, B2 + 3); ink(RED, 0.4, 1); } }
      [[40, 238], [66, 250], [20, 250], [166, 250]].forEach(([x, y]) => man(x, y, 5.4, 0.85));
    },
    below({ s, now }) {
      sky(0.7); const H = 128, k = ramp(s, 0.6, 5); god(330, -20, 40, now); hills(H - 6, L, R, 0.5); g.fillStyle = '#2f2830'; g.fillRect(L, H, R - L, 60); g.fillStyle = '#3a1a22'; g.fillRect(L, H + 54, R - L, 50); g.fillStyle = '#0c060c'; g.fillRect(L, H + 104, R - L, 400);
      // 剖开的地：上层是土，中间是血红的一层，最底下黑影在动。那股智慧从底下往上爬，钻进地面上那个人里面
      for (const [y, c, a] of [[H, CLAY, 1], [H + 54, '206,90,90', 1], [H + 104, RED, 0.9]]) { const pts = []; for (let x = L; x <= R; x += 14) pts.push([x, y + Math.sin(x * 0.05 + y) * 3]); path(pts); ink(c, a, 1.8); } for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 250]; ell(L + a * (R - L), H + 8 + b * 40, 2 + c * 4, 1.6 + c * 2); ink(CLAY, 0.5, 1); } for (let n = 0; n < 46; n++) { const [a, b] = RND[n + 30], x = L + a * (R - L), y = H + 62 + b * 34; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 7, y - 6, x + 14, y); ink('226,110,110', 0.6, 1.3); } [[70, 260, 20], [150, 258, 22], [238, 260, 21], [320, 258, 20], [-60, 260, 22], [470, 260, 22]].forEach(([x, y, r], n) => blob(x + Math.sin(now * 0.7 + n) * 6, y, r, now + n, 1));
      for (let n = 0; n < 5; n++) { const pts = []; for (let m = 0; m <= 30 * k; m++) { const q = m / 30; pts.push([lerp(110 + n * 38, 150, ease(q)) + Math.sin(q * 9 - now * 2 + n) * 9 * (1 - q), lerp(250, H - 12, q)]); } if (pts.length > 1) { path(pts); ink('20,6,12', 1, 7); path(pts); ink(RED, 1, 1.8); } } const r = ramp(s, 4.2, 6); man(150, H - 14, 12); light(150, H - 14, 0.1 + 8.5 * r, RED, r); [[250, H - 10], [300, H - 9], [60, H - 9], [20, H - 10]].forEach(([x, y]) => man(x, y, 5.6, 0.85));
    },
    market({ s, now, p, B }) {
      const calm = !!B.p.calm, m = calm ? 1 - ramp(s, 1.2, 4.6) : ramp(s, 0.4, 2.6), c = calm ? ramp(s, 0.4, 3) : 0, H = 210; sky(0.8); hills(H - 40, L, R, 0.7); if (calm) god(200, -10, 50, now, c); ground(H - 14); for (const [x, w, h] of [[34, 78, 88], [128, 62, 70], [272, 66, 78], [364, 74, 90], [-70, 84, 80], [470, 84, 80], [-170, 80, 74], [574, 84, 74]]) J.house(x, H - 4, w, h, 0.7);
      // 街上翻了天：桌子掀翻，罐子碎了，几个人抡着棍子。上头的光下来，桌子扶正，人围着坐下，树上结了果
      if (c > 0) fade(ramp(s, 3.6, 6.6), () => J.figTree(200, H - 2, 0.86, now));
      at(200, H + 26 - m * 6, m * 2.75, () => { box(-52, -26, 104, 8, '#5a4030', CLAY, 1, 1.5); for (const e of [-42, 36]) box(e, -18, 7, 26, '#5a4030', CLAY, 1, 1.2); }); if (m > 0.5) for (let n = 0; n < 10; n++) { const [a, b, q] = RND[n + 160]; at(110 + a * 190, H + 30 + b * 24, q * 6, () => poly([[-7, 4], [-3, -6], [6, -3], [7, 5]], '#6a4a34', CLAY, 1, 1.1)); } else fade(1 - m * 2, () => { jar(200, H, 26, 1); J.loaf(168, H - 1, 1.3); J.loaf(232, H - 1, 1.3); });
      const Q = [[96, 224, -1], [142, 240, 1], [262, 242, -1], [306, 224, 1], [122, 206, 1], [284, 206, -1]], T = [[132, 212], [150, 244], [250, 244], [268, 212], [176, 252], [224, 252]]; Q.forEach(([x, y, e], n) => { const j = Math.sin(now * 9 + n * 2) * 5 * m, X = lerp(T[n][0], x + j, m), Y = lerp(T[n][1], y - Math.abs(j) * 0.7, m); if (m > 0.1) at(X + e * 8, Y, e * (0.7 + 0.6 * Math.sin(now * 9 + n)), () => fade(m, () => seg(0, 0, 0, -36, WOODEN, 1, 3.6))); haze(X, Y, 30, 0.6 * m, RED); man(X, Y, 7.4); light(X, Y, 0.1 + 5.4 * m, RED, m); haze(X, Y, 30, 0.7 * c); }); fall(60, 340, 0, H + 20, now, c, 50);
    },
    sow({ s, now }) {
      sky(1); hills(142, L, R, 0.8); g.fillStyle = '#2a2430'; g.fillRect(L, 140, R - L, 500); seg(L, 140, R, 140, PALE, 0.7, 1.2); const w = cl(s / 5), k = ramp(s, 3.4, 8); haze(200, 60, 200, 0.6 * k); for (let n = 0; n < 6; n++) seg(L, 164 + n * 18, R, 164 + n * 18, CLAY, 0.45, 1.5);
      // 剑平放在田边不用了，两边的人一起撒种；走过的地方，麦子长起来，结了金的穗
      for (let r = 0; r < 6; r++) for (let x = -400; x < R; x += 20) { const d = Math.min(1, Math.abs(x - 200) / 420), q = cl(k * 1.7 - 0.2 - (1 - d) * 0.5); if (q > 0.02) J.wheat(x + RND[(r * 41 + Math.floor((x + 400) / 20)) % 400][0] * 9, 170 + r * 18, (30 + r * 4) * q, now, 1, q > 0.8 ? '255,222,140' : '130,180,130'); }
      J.sword(44, 158, Math.PI / 2 + 0.08, 1.15); J.sword(356, 156, -Math.PI / 2 - 0.08, 1.15); for (const e of [-1, 1]) { const x = 200 + e * lerp(150, 34, w), y = 196 + e * 10 * w + hop(now, w < 1, e); steps(200 + e * 150, 214, x, 214, w, GOLD, 0.9); haze(x, y, 44, 0.8); man(x, y, 9.5); J.sack(x + e * 18, y + 18, 0.62); if (w < 1) for (let n = 0; n < 12; n++) { const t = (now * 0.9 + n / 12) % 1, a = -0.4 - RND[n][0] * 0.9; ell(x - e * (8 + t * 46 * RND[n][1]), y - 6 + Math.sin(a) * 26 * t + 52 * t * t, 2, 2); fill(`rgba(255,226,158,${1 - t * 0.4})`); } }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
