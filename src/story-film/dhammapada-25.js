// 《法句经》第 25 章（比丘品）的画面。说法和第 1、24 章一致：一点光 = 一个人的心，蓝白 未定，红 被贪嗔牵着，金 管住了、清净了。
// 这一章的主角是一个出家人：只有一只碗、一间草屋。天神 白光。佛陀不画。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { DARK, LEAF, ORA, RED } from './mangala-sutta-kit.js';
import { RND, mod, tools } from './dhammapada-24.js';

export const BEATS = [
  { at: '管住鼻子是好的', set: 'guard', dur: 7.5, p: { held: 1 } },
  { at: '处处都管住自己的比丘', set: 'guard', dur: 6.5, p: { held: 1, free: 1 } },
  { at: '独处而知足', set: 'alone', dur: 7.5, p: {} },
  { at: '他说的话就很甜美', set: 'words', dur: 7, p: {} },
  { at: '以法为乐园', set: 'garden', dur: 7.5, p: {} },
  { at: '不要羡慕别人得到的', set: 'bowls', dur: 7, p: { envy: 1 } },
  { at: '诸天会称赞他', set: 'bowls', dur: 7, p: { envy: 0, praise: 1 } },
  { at: '失去了也不忧愁', set: 'lose', dur: 8, p: {} },
  { at: '比丘以慈心过日子', set: 'love', dur: 7.5, p: {} },
  { at: '把这条船里的水舀出去', set: 'boat', dur: 7.5, p: { water: 0.45 } },
  { at: '船就会走得轻快', set: 'boat', dur: 7.5, p: { water: 0, go: 1 } },
  { at: '再修习五样', set: 'five', dur: 8, p: {} },
  { at: '渡过洪流的人', set: 'flood', dur: 8, p: { storm: 0.55 } },
  { at: '别让心在欲乐里打转', set: 'whirl', dur: 7.5, p: {} },
  { at: '吞下烧红的铁丸', set: 'iron', dur: 7.5, p: {} },
  { at: '没有智慧就没有禅定', set: 'sheaves', dur: 8, p: {} },
  { at: '走进空屋', set: 'room', dur: 7.5, p: {} },
  { at: '生起和消灭', set: 'bubbles', dur: 7.5, p: {} },
  { at: '守护感官，知足', set: 'steps', dur: 7.5, p: {} },
  { at: '要亲近好朋友', set: 'friends', dur: 7.5, p: {} },
  { at: '把枯萎的花朵抖落', set: 'jasmine', dur: 7.5, p: {} },
  { at: '吐掉了世间的诱饵', set: 'bait', dur: 7.5, p: {} },
  { at: '自己督促自己', set: 'mirror', dur: 7.5, p: {} },
  { at: '就像马商调教一匹好马', set: 'horse', dur: 8, p: {} },
  { at: '充满喜悦，又有清净信心', set: 'still', dur: 7.5, p: {} },
  { at: '像月亮从云里出来', set: 'moon', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { guard: { held: 0, free: 0 }, bowls: { envy: 0, praise: 0 }, boat: { water: 1, go: 0 }, flood: { storm: 0.55 } });

const sets = (K0) => {
  const K = tools(K0), { g, at, banks, bird, bowl, bundle, clouds, curve, dash, deer, deva, dim, ell, fill, flame, flower, glow, ground, hills, horse, hut, ink, lamp, light, mind, moon, part, path, rays, ring, river, rope, seg, shape, sky, steps, tree, trunk, water } = K;
  const cloth = (x, y, w, h, now, c = '#8a5f2b', e = '244,196,112') => { const q = Math.sin(now * 1.1 + x) * 3; shape([[x, y], [x + w * 0.5, y + 5, x + w, y], [x + w + q, y + h * 0.5, x + w - 2 + q, y + h], [x + w * 0.5 + q, y + h + 5, x + 2 + q, y + h], [x + q, y + h * 0.5, x, y]]); g.closePath(); fill(c); ink(e, 1, 1.4); for (const k of [0.25, 0.5, 0.75]) shape([[x + w * k, y + 3], [x + w * k + 3, y + h * 0.5, x + w * k + q, y + h + 2]]), ink(e, 0.45, 1); };
  const drum = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-26, -14], [0, -25, 26, -14], [26, 14], [0, 25, -26, 14]]); g.closePath(); fill('#5a3a34'); ink(ORA, 1, 1.4); for (const e of [-1, 1]) { ell(e * 26, 0, 7, 14); fill('#c9b48c'); ink(GOLD, 1, 1.3); } for (let n = -3; n < 3; n++) { path([[n * 7, -19], [n * 7 + 3.5, 19], [n * 7 + 7, -19]]); ink(GOLD, 0.7, 0.9); } });
  const mango = (x, y, k = 1) => { for (const [a, b] of [[-9, 0], [9, 1], [0, -11]]) { ell(x + a * k, y + b * k, 9.5 * k, 8 * k, -0.4); fill('#d9863e'); ink('255,214,150', 1, 1.2); } };
  /** 冒香烟的陶碟 */
  const incense = (x, y, k, now) => { shape([[x - 18 * k, y - 8 * k], [x - 12 * k, y + 4 * k, x, y + 4 * k], [x + 12 * k, y + 4 * k, x + 18 * k, y - 8 * k]]); g.closePath(); fill('#5a3a34'); ink(ORA, 1, 1.4); for (let n = -1; n <= 1; n++) { const pts = []; for (let q = 0; q < 84 * k; q += 3) pts.push([x + n * 5 * k + Math.sin(q * 0.09 + now * 1.6 + n) * (2 + q * 0.12), y - 9 * k - q]); path(pts); ink(PALE, 0.8 - Math.abs(n) * 0.25, 1.6); } for (let n = 0; n < 4; n++) { ell(x - 9 * k + n * 6 * k, y - 9 * k, 3.4 * k, 2.6 * k); fill(n % 2 ? '#d0522e' : '#7a2c22'); } };
  /** 木船：原点在船底中间；w 船里的水有多满 */
  const boat = (x, y, w, tilt = 0) => at(x, y, tilt, () => {
    const hull = () => { shape([[-104, -44], [-86, -2, -58, 0], [58, 0], [88, -2, 108, -48]]); g.closePath(); };
    hull(); fill('#3a2a26'); g.save(); hull(); g.clip(); if (w > 0.02) { g.fillStyle = '#3f6fae'; g.fillRect(-120, -4 - 36 * w, 240, 60); for (let n = 0; n < 3; n++) seg(-100, -4 - 36 * w + n * 7, 100, -4 - 36 * w + n * 7, LAMP, 0.9 - n * 0.25, 1.3); }
    g.restore(); for (const [x0, h] of [[-60, 1], [-20, 1], [20, 1], [60, 1]]) seg(x0, -h, x0 * 1.08, -40, '198,150,116', 0.55, 1.6); hull(); ink('244,204,150', 1, 2.4); seg(-108, -45, 112, -49, '244,204,150', 1, 3.4);
  });
  const oneTree = (x, y, k, now) => tree(x, y, k, now, 0.7, x & 1);

  return {
    guard({ s, now, p, B }) {
      sky(0.8); hills(246, 0.5); ground(248); const f = p.free, X = 200, Y = lerp(158, 92, f), th = [[74, 78], [326, 78], [74, 214], [326, 214]];
      dim(1 - 0.65 * f, () => { flower(74, 78, 30, '236,160,190'); drum(326, 78, 1); incense(74, 218, 1, now); mango(326, 216, 1.15); });
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); g.beginPath(); g.arc(296, 78, 6 + t * 20, Math.PI - 0.6, Math.PI + 0.6); ink(ORA, 0.8 * (1 - t), 1.4); }
      // 四样东西各牵一根红线过来；一根一根松开，掉到地上
      th.forEach(([x, y], n) => { const k = B.p.free ? 1 : ramp(s, 1 + n * 1.2, 2.2 + n * 1.2), e = x < 200 ? 1 : -1, x0 = x + e * 34; if (k < 0.98) { path(curve(x0, y, lerp((x0 + X) / 2, x0 + e * 6, k), lerp((y + Y) / 2 + 14, 236, k), lerp(X - e * 14, x0 + e * 34, k), lerp(Y, 252, k))); ink(RED, 1, 3); } else { path(curve(x0 - e * 20, 254 + n * 2, x0 + e * 4, 242, x0 + e * 38, 256 + n * 2)); ink(RED, lerp(0.85, 0.35, f), 2.6); } });
      const calm = B.p.free ? 1 : ramp(s, 1, 6); mind(X, Y, 11 + 2 * f, now, { red: 0.7 * (1 - calm), gold: calm }); rays(X, Y, 20, 34 + 44 * f, now, Math.max(f, ramp(s, 5.6, 7) * 0.8), GOLD, 24);
      if (f > 0.1) for (let n = 0; n < 6; n++) seg(X - 25 + n * 10, 176 + n % 2 * 8, X - 25 + n * 10, 206 + n % 2 * 8, GOLD, 0.6 * f, 1.2);
    },
    alone({ s, now }) {
      sky(1); hills(200, 0.7); ground(202); for (const [x, k] of [[-330, 1.7], [-200, 1.4], [-70, 1.6], [20, 1.3], [372, 1.5], [500, 1.8], [640, 1.4], [760, 1.7]]) oneTree(x, 206, k, now);
      const k = ramp(s, 0.3, 4.4), x = lerp(48, 214, k); hut(300, 218, 92, 96, ramp(s, 3.6, 6), now);
      seg(100, 214, 104, 128, '198,150,116', 1, 4); seg(178, 214, 174, 128, '198,150,116', 1, 4); seg(96, 130, 182, 130, '198,150,116', 1, 3); cloth(116, 130, 46, 60, now);
      ell(214, 244, 32, 7); fill('#4a432f'); ink('226,196,130', 1, 1.3); for (let n = -5; n <= 5; n++) seg(214 + n * 5, 239, 214 + n * 6, 249, '226,196,130', 0.6, 0.9);
      steps([[30, 252], [x - 6, 252]], 1, GOLD, 0.95, 17); bowl(262, 244, 1.2, 0.3); mind(x, 230, 10.5, now, { gold: k }); rays(x, 230, 18, 33, now, ramp(s, 4.6, 7));
    },
    words({ s, now }) {
      sky(0.9); hills(196, 0.6); ground(198); oneTree(60, 206, 1.9, now); oneTree(560, 204, 1.6, now); oneTree(-220, 204, 1.8, now);
      const X = 92, Y = 184, P = [[236, 172], [268, 206], [300, 176], [330, 214], [246, 236], [306, 244], [352, 182]];
      ell(X, 210, 34, 7); fill('#22304f'); ink(GOLD, 0.8, 1.1);
      for (let n = 0; n < 5; n++) { const t = mod(now * 0.17 + n / 5, 1); g.beginPath(); g.arc(X, Y, 22 + t * 250, -0.36, 0.3); ink(GOLD, 0.95 * Math.sin(Math.PI * cl(t + 0.1)) * ramp(s, 0, 1.4), 2.4); g.beginPath(); g.arc(X, Y, 28 + t * 250, -0.33, 0.27); ink('255,214,130', 0.5 * Math.sin(Math.PI * t) * ramp(s, 0, 1.4), 5); }
      P.forEach(([x, y], n) => { const k = ramp(s, 1.6 + n * 0.5, 3 + n * 0.5); ell(x, y + 11, 13, 3.6); fill('#0c1430'); mind(x, y, 6 + k, now + n, { gold: k * 0.8, a: lerp(0.65, 1, k) }); }); mind(X, Y, 12, now, { gold: 1 }); rays(X, Y, 20, 32, now, 1);
    },
    garden({ s, now }) {
      sky(1); hills(176, 0.7); ground(178, '#14253a'); const q = ramp(s, 0.2, 5.6); glow(200, 180, 300, 150, GOLD, 0.35 * q);
      const gt = (x, y, k, d) => { const u = ramp(q, d, d + 0.45); if (u < 0.03) return; at(x, y, 0, () => { g.scale(k * u, k * u); shape([[-7, 0], [-3, -24, -4, -56], [4, -56], [3, -24, 7, 0]]); g.closePath(); fill('#5a4424'); ink(GOLD, 1, 1.4); for (const [a, b, r] of [[-26, -66, 21], [26, -68, 22], [0, -86, 26], [0, -62, 20]]) { ell(a + Math.sin(now * 0.7 + a) * 1.2, b, r, r * 0.8); fill('#4f4426'); ink('255,222,150', 1, 1.3); for (let n = 0; n < 6; n++) { const t = n * 2.4, d1 = Math.sqrt((n + 0.4) / 6) * 0.75; g.beginPath(); g.arc(a + Math.cos(t) * r * d1, b + Math.sin(t) * r * 0.8 * d1, 4, 0.5 + n, 3.4 + n); ink(GOLD, 0.7, 0.9); } } }); };
      gt(-340, 196, 1.3, 0.3); gt(-220, 190, 1.1, 0.2); gt(-90, 194, 1.3, 0.3); gt(34, 190, 1.35, 0.1); gt(132, 184, 0.9, 0.3); gt(268, 184, 0.95, 0.35); gt(366, 190, 1.35, 0.15); gt(500, 194, 1.2, 0.2); gt(620, 190, 1.4, 0.3); gt(740, 192, 1.2, 0.2);
      ell(200, 262, 110, 13); fill('#274a7a'); ink(LAMP, 0.9, 1.3); for (const [x, y, r] of [[136, 258, 11], [256, 262, 12], [198, 266, 9]]) dim(q, () => flower(x, y, r, '246,214,236')); for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n], x = L + a * 1240, y = 200 + b * 44; if (Math.abs(x - 200) < 34) continue; const h = 11 * q; seg(x, y, x, y - h, LEAF, 0.9, 1.2); if (q > 0.5) flower(x, y - h, 4 + c * 2.5, n % 2 ? '255,222,150' : '246,214,236', q); }
      mind(200, 206, 12, now, { gold: 0.4 + 0.6 * q }); rays(200, 206, 20, 38, now, ramp(s, 4, 6.6));
    },
    bowls({ s, now, p }) {
      sky(0.9); hills(222, 0.6); ground(224); const e = p.envy, h = p.praise, X = 108, dx = e * (16 + Math.sin(now * 2.4) * 7);
      // 自己的一点点，别人的满满一碗
      dim(1 - 0.6 * h, () => { bowl(306, 226, 3.1, 1); mango(306, 170, 0.9); light(306, 128, 8, LAMP, 1); });
      ell(X, 244, 44, 8); ink(GOLD, 0.3 + 0.7 * h, 1.3); glow(X, 214, 90, 70, GOLD, 0.55 * h); bowl(X, 226, 2.3, 0); for (let n = 0; n < 5; n++) { ell(X - 9 + n * 4.6, 206.5 - (n % 2) * 2, 2.8, 2); fill('#efe4c4'); }
      if (e > 0.05) { const q = curve(X + dx + 14, 150, 200, 118, 268, 184, 24); path(part(q, ramp(s, 0.6, 3))); ink(RED, e, 2.6); }
      mind(X + dx, 154 + Math.sin(now * 3.1) * 5 * e, 11, now, { red: 0.7 * e, gold: h }); rays(X, 154, 19, 32, now, h);
      if (h > 0.02) for (const [n, [x, y]] of [[44, 58], [120, 36], [204, 56], [282, 40]].entries()) { const a = ramp(s, 0.8 + n * 0.6, 2 + n * 0.6) * h; deva(x, y, now + n, 0.95, a); for (let m = 0; m < 3; m++) { const t = mod(now * 0.25 + m / 3 + n * 0.13, 1), an = Math.atan2(150 - y, X - x), d = 32 + t * (Math.hypot(150 - y, X - x) - 60); g.beginPath(); g.arc(x + Math.cos(an) * (d - 14), y + Math.sin(an) * (d - 14), 16, an - 0.5, an + 0.5); ink('246,248,255', a * Math.sin(Math.PI * t) * 0.9, 1.5); } }
    },
    lose({ s, now }) {
      sky(1); hills(120, 0.7); ground(122); river(150, 212, now, { v: 70 }); g.fillStyle = '#1b2745'; g.fillRect(L, 212, R - L, 200); seg(L, 212, R, 212, LAMP, 0.9, 1.5); for (let n = 0; n < 60; n++) { const [a, b] = RND[n]; const x = L + a * 1240, y = 220 + b * 60; for (const m of [-1, 0, 1]) seg(x, y, x + m * 4, y - 9, LEAF, 0.5, 1); }
      // 碗、衣服、草屋、包袱：一样一样被水带走
      const go = (n) => ramp(s, 0.8 + n * 1.1, 4.4 + n * 1.1), px = (n, x0) => lerp(x0, [372, 318, 262, 206][n], go(n)), py = (n) => lerp(232, [162, 172, 180, 190][n], ramp(go(n), 0, 0.35)) + (go(n) > 0.35 ? Math.sin(now * 1.8 + n) * 2 : 0);
      const wake = (n, x, y) => { if (go(n) > 0.3) for (const k of [0, 1]) seg(x - 26 - k * 9, y + 6 + k * 3, x + 24 + k * 6, y + 6 + k * 3, LAMP, 0.8 - k * 0.3, 1.4); };
      const D = [(x, y) => at(x, y, 0, () => { g.scale(0.55, 0.55); hut(0, 8, 78, 80, 0, now); }), (x, y) => cloth(x - 18, y - 14, 38, 20, now), (x, y) => bowl(x, y - 4, 1.5, 0), (x, y) => bundle(x, y + 4, 13)];
      D.forEach((f, n) => { const x = px(n, 196 - n * 34), y = py(n); f(x, y); wake(n, x, y); });
      mind(62, 226, 12, now, { gold: 0.45 + 0.55 * ramp(s, 2, 7) }); rays(62, 226, 20, 36, now, ramp(s, 4, 7.4)); ell(62, 244, 26, 5); ink(GOLD, 0.7, 1.2);
    },
    love({ s, now }) {
      sky(0.9); hills(170, 0.7); ground(172); const far = 30 + 420 * ramp(s, 0.4, 6.8), X = 200, Y = 190;
      for (let n = 0; n < 6; n++) { const t = mod(now * 0.1 + n / 6, 1), r = t * far; g.beginPath(); g.ellipse(X, Y, 16 + r, 8 + r * 0.4, 0, 0, TAU); ink(GOLD, 0.8 * Math.sin(Math.PI * cl(t + 0.08)), 1.8); } glow(X, Y, 60 + far * 0.7, 40 + far * 0.32, GOLD, 0.4);
      const on = (x, y) => cl((far * 0.9 - Math.hypot(x - X, (y - Y) * 2)) / 60);
      for (const x of [-300, -140, 480, 640]) hut(x, 186, 70, 74, on(x, 186), now, x); hut(58, 178, 60, 66, on(58, 178), now); hut(338, 178, 60, 66, on(338, 178), now, 1); oneTree(118, 176, 0.9, now); oneTree(420, 180, 1.4, now);
      deer(92, 250, 0.95, 0, 0, 1); deer(318, 254, 0.95, 0, 0.5 * (1 - on(318, 254)), -1); bird(180, 262, 1.1, now, 0, 1); bird(232, 268, 1, now, 0, -1);
      for (const [x, y] of [[92, 206], [140, 226], [262, 224], [306, 200], [20, 224], [384, 224]]) { const k = on(x, y); if (k > 0) mind(x, y, 4.6 + k, now + x, { gold: k * 0.7, a: 0.5 + 0.5 * k }); else light(x, y, 4, LAMP, 0.5); }
      mind(X, Y, 12, now, { gold: 1 });
    },
    boat({ s, now, p, B }) {
      const go = p.go, w = p.water; sky(1); hills(150, 0.7); river(152, 330, now, { v: go > 0.3 ? 20 : 8 }); for (let n = 0; n < 9; n++) { const pts = []; for (let q = L; q < R; q += 10) pts.push([q, 190 + n * (6 + n) + Math.sin(q * 0.05 + now * 1.4 + n * 1.7) * 2]); path(pts); ink(LAMP, 0.5 - n * 0.03, 1); } { const b = 170 * (1 - go); shape([[352 + b, 152], [344 + b, 182, 330 + b, 206], [318 + b, 250, 322 + b, 330], [R + 200, 330], [R + 200, 152]]); g.closePath(); fill('#2c2a3a'); ink(GOLD, 0.4 + 0.6 * go, 1.8); for (let n = 0; n < 26; n++) { const [a, c] = RND[n], tx = 366 + b + a * 440, ty = 166 + c * 90; for (const m of [-1, 0, 1]) seg(tx, ty, tx + m * 4, ty - 9, GOLD, 0.6, 1); } } if (go > 0.1) glow(400, 160, 130, 110, GOLD, 0.6 * go);
      const x = lerp(200, 206, go), sink = 30 * w, y = 206 + sink + Math.sin(now * 1.6) * 2, tilt = lerp(0.03, -0.05, go);
      boat(x, y, w, tilt); mind(x + 44, y - 60, 11, now, { red: 0.35 * w, gold: 1 - w * 0.8 });
      // 船身剖开看得见里面的水；水面从船前面过去
      for (const e of [-1, 1]) for (let n = 0; n < 3; n++) seg(x + e * (70 - n * 6), y + 6 + n * 5, x + e * (118 + n * 12), y + 4 + n * 5, LAMP, 0.9 - n * 0.2, 1.6);
      if (go < 0.5) { // 椰壳舀子，一下一下往外泼
        const t = mod(now * 0.42, 1), out = ease(cl(t * 2)), back = ease(cl(t * 2 - 1)), k = out - back, sx = x - 20 - 86 * k, sy = y - 26 - Math.sin(Math.PI * cl(t * 1.4)) * 52; at(sx, sy, -0.2 - 1.6 * k * (t < 0.6 ? 1 : 0.6), () => { seg(8, -2, 44, -14, '244,204,150', 1, 3); g.beginPath(); g.arc(0, 0, 12, 0, Math.PI); g.closePath(); fill('#6d4a2c'); ink('244,204,150', 1, 1.6); if (t < 0.42) { ell(0, 0, 11, 3); fill('#6fa0e0'); } });
        if (t > 0.34 && t < 0.95) for (let n = 0; n < 16; n++) { const q = cl((t - 0.34) * 2 - RND[n][0] * 0.2); if (q >= 1) continue; ell(lerp(x - 100, x - 128 - RND[n][1] * 34, q), lerp(y - 66, 200, q * q) - Math.sin(Math.PI * q) * 16, 2.8, 3.4); fill('rgba(150,190,240,0.95)'); } }
      else for (let n = 0; n < 5; n++) seg(x - 122 - n * 20, 204 + n * 5, x - 176 - n * 26, 204 + n * 5, LAMP, 0.95 - n * 0.15, 1.8);
      if (go > 0.5) rays(x + 44, y - 60, 19, 34, now, go);
    },
    five({ s, now }) {
      sky(0.9); hills(222, 0.5); ground(224); const X = 200, up = ramp(s, 0.6, 5), Y = lerp(176, 108, up);
      // 先断五根绳
      for (let n = 0; n < 5; n++) { const k = ramp(s, 0.4 + n * 0.4, 1 + n * 0.4), gx = 62 + n * 69; shape([[gx - 4, 232], [gx - 3, 212], [gx + 3, 212], [gx + 4, 232]]); g.closePath(); fill('#7a5636'); ink('244,204,150', 1, 1.2); if (k < 0.5) { path(curve(gx, 215, (gx + X) / 2, 206, X, Y + 8)); ink(RED, 1, 3.2); } else { path(curve(gx, 215, gx + 6, 228, gx + 22, 232)); ink(RED, 0.8, 3); } }
      // 再放下五个小包袱
      for (let n = 0; n < 5; n++) { const k = ramp(s, 2.6 + n * 0.4, 3.4 + n * 0.4), a = Math.PI * (0.1 + n * 0.2), x0 = X + Math.cos(a) * 34, y0 = Y + Math.sin(a) * 26 + 10; bundle(lerp(x0, 80 + n * 60, k), lerp(y0, 256 + (n % 2) * 8, k * k), 12, '#4a3f5e', '196,176,226'); }
      // 最后长出五盏金光
      for (let n = 0; n < 5; n++) { const k = ramp(s, 5 + n * 0.42, 6 + n * 0.42), a = Math.PI * (1.08 + n * 0.21), x = X + Math.cos(a) * 104, y = 122 + Math.sin(a) * 78; if (k > 0.01) { path(part(curve(X, Y, (X + x) / 2, (Y + y) / 2 - 10, x, y), k)); ink(GOLD, 0.8, 1.6); at(x, y, 0, () => { g.scale(k, k); flower(0, 0, 17, '255,222,150'); }); glow(x, y, 34, 34, GOLD, 0.5 * k); } }
      mind(X, Y, 11, now, { red: 0.5 * (1 - up), gold: up }); rays(X, Y, 19, 32, now, ramp(s, 6, 8));
    },
    flood({ s, now, p }) {
      sky(0.7); const k = ramp(s, 0.6, 6.6); glow(340, 110, 190, 130, GOLD, 0.25 + 0.4 * k); water(0, 3, p.storm, 160);
      shape([[300, 330], [306, 200, 322, 168], [336, 142, 372, 138], [480, 128, 560, 146], [700, 136, R, 150], [R, 330]]); g.closePath(); fill('#2c2a3a'); ink(GOLD, 1, 2); for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n], x = 340 + a * 480, y = 164 + b * 90; path([[x, y], [x + 12 + c * 10, y + 5], [x + 15 + c * 9, y + 14]]); ink(GOLD, 0.4, 1); }
      const x = lerp(44, 352, k), y = x > 300 ? lerp(166, 122, ramp(x, 300, 340)) : 158 + Math.sin(now * 2.2) * 6; for (let n = 0; n < 5; n++) if (x < 296) seg(x - 16 - n * 13, y + 9 + n * 2, x - 26 - n * 13, y + 9 + n * 2, GOLD, 0.95 - n * 0.16, 2);
      mind(x, y, 11.5, now, { gold: 0.5 + 0.5 * k }); water(4, 8, p.storm, 160); rays(x, y, 20, 40, now, ramp(k, 0.9, 1));
    },
    whirl({ s, now }) {
      sky(0.9); hills(216, 0.6); ground(218); const stop = ramp(s, 4.2, 6.6), X = 150, Y = 160; glow(X, Y + 20, 120, 90, ORA, 0.35 * (1 - stop * 0.6));
      dim(1 - 0.45 * stop, () => { drum(X - 34, 208, 1); mango(X + 34, 212, 1.2); flower(X, 172, 26, '236,160,190'); });
      const a = Math.min(s, 4.6) * 3.6, tr = []; for (let n = 0; n < 60; n++) { const t = a - n * 0.09, r = 86 + Math.sin(t * 0.7) * 12; if (t > 0) tr.push([X + Math.cos(t) * r, Y + 10 + Math.sin(t) * r * 0.52]); } if (tr.length > 2) { path(tr); ink(RED, 0.9 * (1 - stop), 2.6); }
      const p0 = tr[0] ?? [X + 86, Y + 10], x = lerp(p0[0], 326, stop), y = lerp(p0[1], 212, stop); ell(326, 234, 36, 8); fill('#4a432f'); ink('226,196,130', 1, 1.3); for (let n = -5; n <= 5; n++) seg(326 + n * 5.4, 229, 326 + n * 6.6, 239, '226,196,130', 0.6, 0.9); mind(x, y, 11, now, { red: 0.75 * (1 - stop), gold: stop }); rays(x, y, 19, 33, now, ramp(s, 6, 7.4));
    },
    iron({ s, now }) {
      sky(0.6); hills(224, 0.5); ground(226); glow(92, 190, 150, 110, RED, 0.6);
      // 地上挖的炭坑，围一圈石头，一根陶风管插进去
      ell(92, 214, 66, 17); fill('#170b0c'); ink(ORA, 0.9, 1.4); at(20, 206, 0.12, () => { shape([[-50, -7], [30, -5], [30, 6], [-50, 8]]); g.closePath(); fill('#7a4a30'); ink('244,204,150', 1, 1.4); });
      for (let n = 0; n < 9; n++) flame(50 + n * 10.5, 212, 40 + (n % 3) * 20, now, n); for (let n = 0; n < 24; n++) { const [a, b, c] = RND[n + 20]; ell(44 + a * 96, 206 + b * 13, 5 + c * 4, 4 + c * 3); fill(n % 3 ? '#6a221c' : '#d0522e'); ink(RED, 1, 1); } for (let n = 0; n < 11; n++) { const a = Math.PI * (n / 10); ell(92 + Math.cos(a) * 70, 217 + Math.sin(a) * 17, 11, 8, a); fill('#33426b'); ink(PALE, 1, 1.3); }
      const k = ramp(s, 0.6, 3.6), x = lerp(94, 284, k), y = lerp(142, 170, k) - Math.sin(Math.PI * k) * 74, burn = ramp(s, 3.6, 5.4);
      if (burn > 0) { glow(284, 170, 110, 100, RED, 0.75 * burn); for (let n = 0; n < 9; n++) { const a = (n / 9) * Math.PI + Math.PI, r = 14; flame(284 + Math.cos(a) * r * 1.3, 182 + Math.sin(a) * r * 0.5, (30 + (n % 3) * 14) * burn, now, n); } for (let n = 0; n < 3; n++) { const t = mod(now * 0.5 + n / 3, 1); for (const e of [0, Math.PI]) { g.beginPath(); g.arc(284, 170, 34 + t * 44, e - 0.5, e + 0.5); ink('255,170,140', (1 - t) * burn, 2); } } }
      mind(284, 176, 13, now, { red: burn }); if (k < 0.9) { glow(x, y, 46, 46, RED, 0.8); ell(x, y, 12, 12); fill('#ff8a4c'); ink('255,222,170', 1, 2); } else { ell(284, 176, 8, 8); fill('#ffb070'); ink('255,232,190', 1, 1.6); }
    },
    sheaves({ s, now }) {
      sky(0.9); hills(228, 0.6); ground(230); const a = ramp(s, 0.4, 1.6), b = ramp(s, 1.9, 3.1), j = ramp(s, 4, 6), G = 232;
      const sheaf = (x, r, c, c2) => at(x, G, r, () => { for (let n = -5; n <= 5; n++) { shape([[n * 3.4, 0], [n * 1.6, -58, n * 2.2, -74], [n * 4, -110, n * 5.4 + Math.sin(now + n) * 1.5, -136 + Math.abs(n) * 2]]); ink(c, 1, 2.4); for (let m = 0; m < 3; m++) seg(n * 5.2, -128 + m * 6 + Math.abs(n) * 2, n * 5.2 + (m % 2 ? 4 : -4), -134 + m * 6 + Math.abs(n) * 2, c2, 1, 1.4); } for (const y of [-66, -72]) seg(-10, y, 10, y, c2, 1, 3.2); });
      const la = lerp(-1.42 * a, 0.36, j), lb = lerp(1.42 * b, -0.36, j); glow(200, 110, 160, 130, GOLD, 0.6 * ramp(j, 0.7, 1));
      sheaf(lerp(150, 154, j), la, '150,190,240', LAMP); sheaf(lerp(250, 246, j), lb, '236,190,104', '255,232,176'); const l = ramp(s, 5.8, 7.6); mind(200, lerp(214, 66, l), 11, now, { gold: ramp(s, 4.4, 7) }); rays(200, lerp(214, 66, l), 19, 38, now, ramp(l, 0.7, 1));
    },
    room({ s, now }) {
      sky(1); hills(232, 0.6); ground(234); oneTree(-140, 238, 1.9, now); oneTree(520, 238, 1.9, now); oneTree(680, 236, 1.5, now); const k = ramp(s, 0.4, 3.8), x = lerp(26, 214, k), lit = ramp(s, 3, 6.4);
      // 草屋剖开一面，里面什么也没有
      path([[106, 128], [322, 128], [322, 236], [106, 236]]); g.closePath(); fill('#0d1428'); g.save(); g.clip(); glow(214, 200, 60 + 110 * lit, 40 + 90 * lit, GOLD, 0.75 * lit); for (let n = 1; n < 5; n++) seg(106, 128 + n * 20, 322, 128 + n * 20, '198,150,116', 0.22, 1); for (let n = 0; n < 5; n++) seg(130 + n * 42, 128, 130 + n * 42, 236, '198,150,116', 0.22, 1); g.restore();
      for (const x0 of [106, 322]) { g.beginPath(); g.rect(x0 - 5, 124, 10, 112); fill('#5d422c'); ink('244,204,150', 1, 1.4); } seg(106, 236, 322, 236, '244,204,150', 1, 2.4);
      shape([[78, 138], [130, 76, 200, 54], [228, 54], [298, 76, 350, 138], [214, 122, 78, 138]]); g.closePath(); fill('#4a432f'); ink('226,196,130', 1, 1.8); for (let n = -9; n <= 9; n++) { shape([[214 + n * 2, 56], [214 + n * 8, 84, 214 + n * 13.4, 130 + Math.abs(n) * 0.6]]); ink('226,196,130', 0.5, 1); }
      steps([[10, 250], [Math.min(x, 206), 250]], 1, GOLD, 0.9, 16); mind(x, lerp(230, 204, k), 12, now, { gold: 0.4 + 0.6 * k }); rays(214, 204, 20, 62, now, lit, GOLD, 28);
    },
    bubbles({ s, now }) {
      sky(1); hills(140, 0.7); river(142, 330, now, { v: 8 }); shape([[L, 330], [L, 220], [30, 214, 74, 226], [122, 240, 128, 330]]); g.closePath(); fill('#1b2745'); ink(LAMP, 0.9, 1.5);
      // 五个水泡，一个个冒出来、又破掉
      const tt = now * 0.3; for (let n = 0; n < 5; n++) { const t = mod(tt + n * 0.2, 1), x = [142, 204, 262, 318, 366][n], y0 = 214 + (n % 2) * 22, r = 21 * ramp(t, 0, 0.5), y = y0 - 14 * ramp(t, 0.1, 0.6); if (t < 0.72) { ell(x, y0 + 4, r * 1.3, r * 0.3); ink(LAMP, 0.8, 1.2); ell(x, y, r, r); fill('rgba(130,176,236,0.35)'); ink('236,244,255', 1, 1.8); g.beginPath(); g.arc(x, y, r * 0.68, 3.5, 4.5); ink('255,255,255', 0.95, 2); } else { const q = (t - 0.72) / 0.28; for (let m = 0; m < 9; m++) { const a = (m / 9) * TAU; seg(x + Math.cos(a) * (18 + q * 10), y0 - 14 + Math.sin(a) * (18 + q * 10), x + Math.cos(a) * (24 + q * 14), y0 - 14 + Math.sin(a) * (24 + q * 14), LAMP, 1 - q, 1.8); } ell(x, y0 + 4, 20 + q * 22, 5 + q * 5); ink(LAMP, 1 - q, 1.4); } }
      const g1 = ramp(s, 0.6, 6.4), y = lerp(196, 176, g1); mind(56, y, 12, now, { gold: g1 }); rays(56, y, 20, 22 + 28 * g1, now, g1, GOLD, 24);
    },
    steps({ s, now }) {
      sky(1); hills(236, 0.6); ground(238); glow(360, 70, 170, 130, GOLD, 0.3 + 0.35 * ramp(s, 4, 7));
      const S = [[112, 214], [206, 176], [300, 138]], T = [ramp(s, 0.5, 1.7), ramp(s, 2.4, 3.6), ramp(s, 4.4, 5.6)]; S.forEach(([x, y], n) => { const k = T[n]; shape([[x - 55, 330], [x - 52, y + 30, x - 47, y + 12], [x - 46, y, x - 32, y], [R, y], [R, 330]]); g.closePath(); fill(['#1b2745', '#202d50', '#26345b'][n]); seg(x - 34, y, x + (n === 2 ? 600 : 47), y, k > 0.9 ? GOLD : PALE, 1, 2.4); shape([[x - 34, y], [x - 46, y, x - 47, y + 12], [x - 50, y + 26, x - 53, y + 38]]); ink(k > 0.9 ? GOLD : PALE, 0.9, 1.6); for (let m = 0; m < 3; m++) seg(x - 40, y + 10 + m * 9, x + 40, y + 10 + m * 9, PALE, 0.25, 0.8); if (k > 0.5) glow(x, y, 60, 26, GOLD, 0.45 * k); });
      let x = 24, y = 226; S.forEach(([a, b], n) => { x = lerp(x, a, T[n]); y = lerp(y, b - 14, T[n]) - Math.sin(Math.PI * T[n]) * 18; });
      // 三级各有一样：垂下的门帘（守护感官）、一只碗（知足）、一排立得整齐的界石（戒律）
      dim(0.45 + 0.55 * T[0], () => { for (const e of [-1, 1]) seg(112 + e * 25, 214, 112 + e * 25, 150, '244,204,150', 1, 3); seg(82, 151, 142, 151, '244,204,150', 1, 3); cloth(92, 152, 40, 36, now); }); dim(0.45 + 0.55 * T[1], () => bowl(182, 166, 1.35, 0.35)); dim(0.45 + 0.55 * T[2], () => { for (let n = 0; n < 6; n++) { const x0 = 264 + n * 24; path([[x0 - 11, 138], [x0 - 9, 128], [x0 - 2, 123 + (n % 2) * 3], [x0 + 6, 126], [x0 + 11, 138]]); g.closePath(); fill('#4a5a86'); ink('255,226,158', 1, 1.5); } });
      mind(x, y, 11, now, { gold: 0.3 + 0.7 * T[2] }); rays(x, y, 18, 34, now, ramp(s, 5.8, 7.4));
    },
    friends({ s, now }) {
      sky(1); hills(150, 0.8); ground(152); glow(330, 130, 210, 100, GOLD, 0.6); const k = ramp(s, 0.2, 6.8); path([[L, 208], [R, 176], [R, 206], [L, 262]]); g.closePath(); fill('#4a4234'); ink(GOLD, 0.7, 1.4);
      const Y = (x) => 226 - (x - 60) * 0.052; for (const [x, z] of [[-300, 1.5], [-120, 1.7], [70, 1.2], [470, 1.4], [650, 1.6]]) oneTree(x, 176, z, now);
      const X = lerp(84, 250, k), F = [[-34, 13, 0.3], [28, -10, 0.6], [44, 16, 0.9]]; for (const [a, b] of F) { const jx = X + a, y = Y(jx) + b; steps([[jx - 150, Y(jx - 150) + b + 12], [jx - 8, y + 12]], 1, GOLD, 0.55, 17); }
      const jn = ramp(s, 0.6, 3); steps([[X - 150, Y(X - 150) + 12], [X - 8, Y(X) + 12]], 1, LAMP, 0.7, 17); F.forEach(([a, b, d], n) => { const x = X + a, y = Y(x) + b + Math.abs(Math.sin(now * 3 + n)) * -2; mind(x, y, 9, now + n, { gold: 1 }); }); mind(X, Y(X) - Math.abs(Math.sin(now * 3 + 2)) * 2, 9, now, { gold: jn * k });
    },
    jasmine({ s, now }) {
      sky(0.9); hills(238, 0.5); ground(240); const st = Math.sin(now * 5) * 3 * (1 - ramp(s, 3.6, 5.4)) * ramp(s, 0.4, 1), B1 = [[-64, 116], [-34, 78], [4, 58], [40, 84], [72, 124], [-14, 112], [28, 126], [-50, 150], [58, 158]], X = 140;
      for (const [n, [dx, y]] of B1.entries()) { path(curve(X, 240, X + dx * 0.2, 170, X + dx + st, y)); ink(LEAF, 0.95, 2.4); for (let m = 0; m < 5; m++) { const q = 0.35 + m * 0.13, x = lerp(X, X + dx + st, q * q), yy = lerp(240, y, q); at(x, yy, (m % 2 ? 0.6 : 2.5) + n, () => { ell(9, 0, 9, 4); fill('#24535a'); ink(LEAF, 1, 1); }); } }
      const star = (x, y, r, c, f, a = 1) => { for (let n = 0; n < 5; n++) at(x, y, (n / 5) * TAU + 0.3, () => { ell(0, -r * 0.62, r * 0.25, r * 0.5); g.globalAlpha = a; fill(f); g.globalAlpha = 1; ink(c, a, 1); }); ell(x, y, r * 0.18, r * 0.18); fill(`rgba(${GOLD},${a})`); };
      B1.forEach(([dx, y], n) => { star(X + dx + st, y - 5, 16, '255,255,255', '#dfe8fb'); star(X + dx + 13 + st, y + 12, 12, '255,255,255', '#dfe8fb');
        const k = ramp(s, 1 + n * 0.34, 2.8 + n * 0.34), x0 = X + dx - 15 + st, y0 = y + 14, x = x0 + Math.sin(k * 6 + n) * 10 * (k < 1 ? 1 : 0.3), yy = lerp(y0, 248 + (n % 3) * 6, k * k); star(x, yy, 11, '176,132,96', '#5d4232', 1); });
      // 旁边的心也一样，把红的一块块抖落
      for (let n = 0; n < 9; n++) { const a = (n / 9) * TAU, k = ramp(s, 1.4 + n * 0.34, 3.2 + n * 0.34), x = lerp(302 + Math.cos(a) * 21, 262 + n * 10.5, k), y = lerp(146 + Math.sin(a) * 19, 250 + (n % 3) * 6, k * k); ell(x, y, 8, 5.6, a); fill('#7a2c2c'); ink(RED, 1, 1.3); } const c = ramp(s, 2, 6.4); mind(302, 146, 12, now, { red: 0.6 * (1 - c), gold: c }); rays(302, 146, 21, 40, now, ramp(s, 5, 7.2));
    },
    bait({ s, now }) {
      sky(0.6); g.fillStyle = '#16335c'; g.fillRect(L, 52, R - L, 400); for (let n = 0; n < 5; n++) { const pts = []; for (let q = L; q < R; q += 9) pts.push([q, 52 + n * 5 + Math.sin(q * 0.05 + now * 1.4 + n) * 2.4]); path(pts); ink(LAMP, 0.95 - n * 0.18, n ? 1 : 1.8); }
      for (let n = 0; n < 26; n++) { const [a, b] = RND[n], x = L + a * 1240, h = 24 + b * 46; shape([[x, 292], [x + 10 + Math.sin(now + n) * 6, 292 - h * 0.6, x + Math.sin(now * 0.9 + n) * 8, 292 - h]]); ink(LEAF, 0.7, 2.6); } for (let n = 0; n < 14; n++) { const [a, b, c] = RND[n + 40]; ring(L + a * 1240, 280 - mod(b * 220 + now * 14, 220), 1.6 + c * 2.4, LAMP, 0.6, 1); }
      const hx = 252, hy = 156 + Math.sin(now * 1.2) * 3; seg(hx + 4, -60, hx, hy - 30, '244,214,180', 1, 1.6); shape([[hx, hy - 30], [hx, hy + 4], [hx, hy + 24, hx - 16, hy + 22], [hx - 28, hy + 18, hx - 25, hy + 2]]); ink('20,28,50', 1, 7); shape([[hx, hy - 30], [hx, hy + 4], [hx, hy + 24, hx - 16, hy + 22], [hx - 28, hy + 18, hx - 25, hy + 2]]); ink('214,224,246', 1, 3.6); path([[hx - 25, hy], [hx - 18, hy + 9], [hx - 26, hy + 10]]); g.closePath(); fill('#d6e0f6');
      ell(hx - 13, hy + 20, 13, 8, 0.2); fill('#c0503c'); ink('255,196,150', 1, 1.6); for (const e of [-5, 0, 5]) seg(hx - 13 + e, hy + 14, hx - 14 + e, hy + 26, '255,196,150', 0.8, 1.1);
      // 先凑过去，含住了，再松开，往远处游走
      const come = ramp(s, 0.2, 2.2), go = ramp(s, 3, 6.6), x = lerp(lerp(60, hx - 38, come), 72, go), y = lerp(lerp(214, hy + 18, come), 128, go); if (go > 0.05) { path(part(curve(hx - 38, hy + 18, 150, 226, 72, 128), go)); g.save(); g.setLineDash([5, 6]); ink(GOLD, 0.9, 1.8); g.restore(); }
      for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(x + (go > 0.05 ? 20 : -20) + (go > 0.05 ? n * 8 : -n * 8), y, 9 + n * 3, go > 0.05 ? -0.8 : Math.PI - 0.8, go > 0.05 ? 0.8 : Math.PI + 0.8); ink(LAMP, 0.7 - n * 0.2, 1.4); } mind(x, y, 12, now, { red: 0.6 * come * (1 - go), gold: go }); rays(x, y, 20, 36, now, ramp(go, 0.8, 1));
    },
    mirror({ s, now }) {
      sky(1); hills(128, 0.8); const q = ramp(s, 0.6, 5.6); river(130, 330, now, { v: 3, a: lerp(1, 0.35, q) }); shape([[L, 140], [40, 132, 96, 150], [140, 158, 150, 146], [60, 126, L, 126]]); g.closePath(); fill('#1b2745'); ink(LAMP, 0.7, 1.2); oneTree(40, 142, 1.35, now); oneTree(-150, 138, 1.3, now); oneTree(470, 136, 1.2, now);
      const X = 214, Y = 96, w = (1 - q) * 15; ell(X, 142, 40, 6); fill('#22304f'); ink(GOLD, 0.9, 1.3); mind(X, Y, 12.5, now, { gold: 0.3 + 0.7 * q }); rays(X, Y, 21, 38, now, q);
      // 水里的倒影：先是晃的、碎的，看久了就清楚了
      const Ry = 214; glow(X, Ry, 90, 60, GOLD, 0.45 * q); for (let n = -7; n <= 7; n++) { const hw = Math.sqrt(Math.max(0, 1 - (n / 7.4) ** 2)) * lerp(20, 13, q), o = Math.sin(now * 2.4 + n * 1.3) * w; seg(X - hw + o, Ry + n * 1.9, X + hw + o, Ry + n * 1.9, '255,226,158', 0.95, 2.2); } rays(X, Ry, 21, 38, -now, q * 0.75); for (let n = 0; n < 3; n++) { const t = mod(now * 0.2 + n / 3, 1); ell(X, Ry, 40 + t * 90, 16 + t * 30); ink(LAMP, 0.8 * (1 - t) * (1 - q * 0.6), 1.4); }
    },
    horse({ s, now }) {
      sky(0.9); hills(206, 0.7); ground(208); const k = ramp(s, 1.8, 5.4), rear = (1 - k) * (0.42 + 0.1 * Math.sin(now * 5)), x = lerp(160, 200, k), G = 246;
      for (const u of [0, 1]) for (let n = 0; n < 9; n++) seg(L + n * 150 + u * 75, 214, L + n * 150 + u * 75, 190, '198,150,116', 0.8, 2.6); for (const y of [195, 204]) seg(L, y, R, y, '198,150,116', 0.8, 1.6);
      if (k < 0.8) { for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n], t = mod(now * 0.9 + a, 1); ell(x - 70 + b * 60 - t * 24, G - t * 22, 3 + t * 6, 2 + t * 4); fill(`rgba(206,176,160,${0.5 * (1 - t) * (1 - k)})`); } }
      at(x - 34, G, -rear, () => horse(34, 0, 1.75, k > 0.95 ? now * 3 : now * 8, 1, ['#3a4a78', LAMP, '20,31,60']));
      // 牵着缰绳的一点光：先被拉得晃，后来不慌不忙走在前面
      const hx = lerp(312, 340, k) + Math.sin(now * 6) * 5 * (1 - k), hy = 210, mx = x - 34 + Math.cos(rear) * 119 - Math.sin(rear) * 80, my = G - Math.sin(rear) * 119 - Math.cos(rear) * 80; path(curve(mx, my, (mx + hx) / 2, lerp((my + hy) / 2, 206, k), hx, hy)); ink(k > 0.6 ? GOLD : RED, 1, 2.6); mind(hx, hy, 10.5, now, { gold: k }); rays(hx, hy, 18, 28, now, ramp(k, 0.8, 1));
    },
    still({ s, now }) {
      sky(1); const q = ramp(s, 0.6, 5.6), w = 1 - q; hills(218, 0.6); ground(220); const sway = (n) => (0.2 + 0.05 * Math.sin(now * 4 + n)) * w; for (const [n, x] of [-300, -150, 44, 356, 500, 660].entries()) at(x, 224, sway(n), () => tree(0, 0, 1.6, now, 0.8, n));
      for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n], x = L + mod(a * 1240 + now * (150 + c * 80), 1240), y = 20 + b * 180, pts = []; for (let d = 0; d < 80 + c * 60; d += 8) pts.push([x + d, y + Math.sin((x + d) * 0.03 + n) * 5]); path(pts); ink(LAMP, 0.6 * w, 1.3); }
      const X = 200; glow(X, 170, 130 * q + 40, 110 * q + 40, GOLD, 0.5); g.beginPath(); g.rect(X - 26, 216, 52, 16); fill('#33426b'); ink(LAMP, 1, 1.4); at(X, 216, 0, () => { shape([[-24, -14], [-16, 0, 0, 0], [16, 0, 26, -15]]); g.closePath(); fill('#7a4a30'); ink('255,204,150', 1, 1.6); }); at(X, 202, 0.75 * w + Math.sin(now * 8) * 0.25 * w, () => { shape([[-9, 0], [-14, -20, 0, lerp(-34, -54, q)], [14, -20, 9, 0]]); g.closePath(); fill('rgba(244,164,96,0.85)'); ink('255,214,150', 1, 1.6); shape([[-4.6, 0], [-7, -12, 0, lerp(-18, -30, q)], [7, -12, 4.6, 0]]); g.closePath(); fill('#ffe9b8'); });
      mind(X + 78, 206, 11, now, { gold: 0.4 + 0.6 * q }); rays(X + 78, 206, 19, 34, now, q);
    },
    moon({ s, now }) {
      const k = ramp(s, 0.6, 5.8); sky(0.5 + 0.5 * k); glow(200, 74, 330 * k + 1, 240 * k + 1, '246,226,170', 0.5 * k); at(200, 72, 0, () => { g.scale(2, 2); moon(0, 0, 0.35 + 0.65 * k); });
      { const out = k * 210; for (const [x0, y, w0, e] of [[150, 80, 62, -1], [246, 72, 66, 1], [200, 98, 56, -1], [-90, 60, 60, -1], [500, 66, 64, 1]]) { const x = x0 + e * out; for (const [dx, dy, r] of [[-w0 * 0.75, 8, 0.6], [w0 * 0.75, 9, 0.56], [0, 0, 0.92]]) { ell(x + dx, y + dy, w0 * r, w0 * r * 0.5); fill('#1c2746'); g.beginPath(); g.ellipse(x + dx, y + dy, w0 * r, w0 * r * 0.5, 0, Math.PI * 0.95, TAU * 1.02); ink(k > 0.3 ? '246,226,170' : PALE, 0.8, 1.6); } } }
      hills(188, 0.5 + 0.5 * k); ground(190); for (const [x, z] of [[-320, 1.6], [-180, 1.3], [20, 1.35], [410, 1.4], [600, 1.6]]) tree(x, 196, z, now, k, x & 1); for (const [x, z] of [[-60, 70], [96, 62], [318, 66], [520, 70]]) hut(x, 200, z, z * 1.06, 0.25 + 0.75 * k, now, x);
      river(224, 330, now, { v: 10, a: 0.4 + 0.6 * k }); for (let n = 0; n < 9; n++) { const w = (18 + n * 5) * (0.7 + 0.3 * Math.sin(now * 1.6 + n)); seg(200 - w, 230 + n * 8, 200 + w, 230 + n * 8, '246,226,170', 0.9 * k, 2); }
      mind(206, 206, 9, now, { gold: 0.5 + 0.5 * k }); rays(206, 206, 15, 28, now, k);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
