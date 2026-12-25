// 《法句经》第 11 章（老品）十一首偈的画面。身体会老：画花布底下的骨架、秋天的葫芦、骨头砌的城、朽掉的王车、只长肉的牛、没有鱼的池塘；
// 中间两首是全章的亮处：一世一世找那个造房子的人，找到了，屋梁拆散，天开了。身体只画骨架和器物，不画人；造房子的人 = 红光加一把斧子。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { LEAF, ORA, RED, RND, WALL, mod, scatter, startOf } from './dhammapada-8.js';
import { dhp2 } from './dhammapada-10.js';

export const BEATS = [
  { at: '有什么好笑的', set: 'blaze', dur: 7, p: {} },
  { at: '你们被黑暗包着', set: 'lamp', dur: 7, p: {} },
  { at: '看看这具被打扮起来的身体', set: 'dressed', dur: 7.5, p: {} },
  { at: '是疾病的窝', set: 'nest', dur: 7.5, p: {} },
  { at: '像秋天扔掉的葫芦', set: 'gourds', dur: 6.5, p: { fall: 1 } },
  { at: '灰白得像鸽子的颜色', set: 'gourds', dur: 6.5, p: { fall: 1, bone: 1 } },
  { at: '一座用骨头搭起来', set: 'city', dur: 7, p: { build: 1 } },
  { at: '里面藏着衰老和死亡', set: 'city', dur: 7.5, p: { build: 1, open: 1 } },
  { at: '国王华丽的车子', set: 'car', dur: 7.5, p: {} },
  { at: '但善人的法不会老', set: 'pass', dur: 7.5, p: {} },
  { at: '像一头公牛那样变老', set: 'ox', dur: 7.5, p: {} },
  { at: '我在许多生的轮回里奔走', set: 'seek', dur: 8, p: {} },
  { at: '我看见你了', set: 'house', dur: 6.5, p: { seen: 1 } },
  { at: '你的椽子全断了', set: 'house', dur: 7, p: { seen: 1, broken: 1 } },
  { at: '不再造作的地方', set: 'open', dur: 7.5, p: {} },
  { at: '也没挣下钱财', set: 'youth', dur: 7.5, p: {} },
  { at: '老了就像池塘里', set: 'heron', dur: 7, p: {} },
  { at: '射出去用尽了的箭', set: 'arrows', dur: 7, p: {} },
];
const START = startOf(BEATS);
const VINE = [[46, 236, 15], [96, 252, 18], [142, 230, 14], [186, 250, 19], [236, 232, 15], [282, 254, 17], [326, 236, 16], [372, 252, 15], [-30, 246, 17], [-100, 238, 15], [-180, 250, 17], [446, 240, 16], [520, 250, 17], [600, 238, 15]];
const BONE = '226,222,206';

const sets = (K) => {
  const { g, dawn, moon, sky, spokes } = K, D = dhp2(K);
  const { at, bird, burning, coin, curve, dim, ell, fill, flame, flares, flower, glow, grass, ground, gust, hills, hut, ink, light, mind, months, ox, part, path, rays, ring, rock, seat, seg, shape, smoke, sun, tracks, tree, waves } = D;
  /** 一根长骨头：从 (x0, y0) 到 (x1, y1) */
  const bone = (x0, y0, x1, y1, w = 3, a = 1) => { const l = Math.hypot(x1 - x0, y1 - y0); at(x0, y0, Math.atan2(y1 - y0, x1 - x0), () => { shape([[0, -w * 1.25], [w * 1.6, -w * 1.3, w * 2.6, -w * 0.72], [l / 2, -w * 0.45, l - w * 2.4, -w * 0.66], [l - w, -w * 1.1, l, -w], [l + w * 1.1, -w * 0.4, l + w * 0.5, w * 0.2], [l + w * 0.7, w * 1.1, l - w * 0.8, w * 0.95], [l - w * 2, w * 0.7, l / 2, w * 0.62], [w * 2.4, w * 0.6, w * 1.2, w * 1.2], [-w * 0.4, w * 1.4, -w * 0.5, w * 0.2], [-w * 1.4, -w * 0.6, 0, -w * 1.25]]); g.closePath(); fill(`rgba(${BONE},${a})`); ink('70,76,100', 0.8 * a, 0.9); }); };
  const axe = (x, y, t, k = 1) => at(x, y, t, () => { g.scale(k, k); seg(0, 8, 0, -30, ORA, 1, 3); path([[-3, -32], [17, -39], [20, -19], [-3, -23]]); g.closePath(); fill('#8a94b4'); ink(LAMP, 1, 1.2); });
  const arrow = (x, y, t, len = 60, a = 1) => at(x, y, t, () => { seg(-len, 0, 0, 0, '240,200,140', a, 2); path([[-1, -4], [11, 0], [-1, 4]]); g.closePath(); fill(`rgba(138,148,180,${a})`); ink(LAMP, a, 1); for (const e of [-1, 1]) for (let n = 0; n < 4; n++) seg(-len + 2 + n * 4, 0, -len - 4 + n * 4, e * 7, LAMP, 0.9 * a, 1.2); });
  const drum = (x, y, now) => at(x, y, Math.sin(now * 5) * 0.06, () => { g.beginPath(); g.moveTo(-20, -11); g.quadraticCurveTo(0, -21, 20, -11); g.lineTo(20, 11); g.quadraticCurveTo(0, 21, -20, 11); g.closePath(); fill('#5a3a34'); ink(ORA, 1, 1.3); path([-18, -12, -6, 0, 6, 12, 18].map((q, n) => [q, n % 2 ? 11 : -11])); ink(GOLD, 0.9, 1.2); for (const e of [-1, 1]) { ell(e * 20, 0, 5, 11); fill('#c9b48c'); ink(GOLD, 1, 1.1); for (let n = 0; n < 2; n++) { const q = mod(now * 0.9 + n / 2, 1); g.beginPath(); g.arc(e * 20, 0, 12 + q * 18, e > 0 ? -0.7 : Math.PI - 0.7, e > 0 ? 0.7 : Math.PI + 0.7); ink(ORA, 1 - q, 1.4); } } });
  /** 剖开看的草顶屋子：柱子、椽子、屋梁。brk 拆散了多少 */
  const APEX = 74, EAVE = 154, HALF = 118;
  const frame = (brk, s, now) => {
    for (const [e, n] of [[-1, 0], [1, 1]]) at(200 + e * 92, 246, e * 1.2 * ramp(brk, 0.5 + n * 0.12, 1), () => { path([[-5, 0], [-4, -92], [4, -92], [5, 0]]); g.closePath(); fill('#3a2f3a'); ink(PALE, 0.95, 1.3); });
    for (const e of [-1, 1]) for (let n = 0; n < 6; n++) { const f = ramp(brk * 1.5 - RND[n + (e + 1) * 3][0] * 0.5, 0, 1), x0 = 200 + e * n * 7, y0 = APEX + n * 4.4, x1 = 200 + e * (HALF - n * 13), y1 = EAVE - n * 2, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, len = Math.hypot(x1 - x0, y1 - y0) / 2, t = Math.atan2(y1 - y0, x1 - x0), rx = lerp(mx, 200 + e * (24 + n * 17), f), ry = lerp(my, 250 - (n % 3) * 7, f * f);
      if (f < 0.12) { seg(x0, y0, x1, y1, ORA, 1, 4); seg(x0, y0, x1, y1, '80,56,40', 1, 2); } else for (const h of [-1, 1]) at(rx + h * len * 0.5 * Math.cos(t), ry + h * len * 0.4 * Math.sin(t) * (1 - f), lerp(t, (RND[n + 5][1] - 0.5) * 1.2 + h * 0.2, f), () => { path([[-len * 0.46, -2], [len * 0.42, -2], [len * 0.5, 0], [len * 0.4, 2], [-len * 0.46, 2]]); g.closePath(); fill('#503828'); ink(ORA, 1, 1.2); }); }
    const f = ramp(brk, 0.15, 0.9); for (const h of [-1, 1]) at(200 + h * 26 * (0.6 + f), lerp(APEX - 3, 244, f * f), h * 0.5 * f, () => { path([[-26, -5], [26, -5], [26, 5], [-26, 5]]); g.closePath(); fill('#6b4a2d'); ink(GOLD, 1, 1.5); });
    for (let n = 0; n < 44; n++) { const [q, w, e] = RND[n + 120], d = n % 2 ? 1 : -1, u = q, x = 200 + d * u * HALF, y = APEX - 8 + u * (EAVE - APEX), off = ramp(brk * 1.5 - w * 0.5, 0, 1); at(x + d * off * (30 + e * 90), y + off * off * (250 - y) - Math.sin(Math.PI * off) * 20, d * (0.6 + off * 2 * e), () => { for (let m = -2; m <= 2; m++) seg(-11, m * 1.6, 11, m * 2.2, '226,196,130', 0.8, 1); }); }
  };

  return {
    blaze({ s, now }) {
      sky(0.6); const k = ramp(s, 0, 6.4); glow(200, 176, 420, 90, RED, 0.45 + 0.25 * k); hills(176); for (let n = -9; n < 21; n++) flame(n * 30 + 6 + RND[n + 9][0] * 14, 182, (30 + RND[n + 9][1] * 36) * lerp(0.6, 1.25, k), now, n); ground(182);
      // 火已经从四面围过来，他们还在敲鼓说笑
      burning(52, 208, 0.7, now, 0.3 + 0.7 * k); burning(356, 208, 0.7, now, k); for (let n = -9; n < 21; n++) if (n < 3 || n > 9) flame(n * 30 + 14, 262, 34 * ramp(k, 0.3, 1), now, n + 40);
      drum(200, 240, now); [[150, 0], [172, 1], [230, 2], [252, 3], [128, 4], [276, 5]].forEach(([x, n]) => { const h = Math.abs(Math.sin(now * 4 + n * 1.1)) * 13, y = 236 - h + (n > 3 ? 12 : 0); light(x, y, 6, LAMP, 1); if (n % 2) for (const e of [-1, 0, 1]) seg(x + e * 6, y - 11, x + e * 9, y - 17, LAMP, 0.9, 1.2); });
    },
    lamp({ s, now }) {
      sky(0.2); hills(214, 0.3); ground(216); const go = ramp(s, 1, 4.4), on = ramp(s, 4.2, 6), X = lerp(92, 236, go), Y = 206, LX = 286;
      glow(200, 130, 460, 330, '1,2,6', 0.9 * (1 - on)); glow(LX, 200, lerp(40, 260, on), lerp(36, 170, on), GOLD, 0.6); dim(on, () => { tree(110, 220, 1.3, now, 1); hut(388, 220, 76, 66, 0.5, now); grass(224, 278, 60); });
      // 黑暗一圈圈裹着他；他看见远处一点灯，往那里走
      for (let n = 0; n < 13; n++) { const pts = []; for (let u = 0; u <= 92; u += 4) pts.push([X + (n - 6) * 8 * (1 - u / 170) + Math.sin(u * 0.07 + now * 1.2 + n) * (3 + u * 0.09), Y + 22 - u]); path(pts); ink('86,96,140', 0.8 * (1 - ramp(s, 2.4, 4.6)), 1.8); } D.lamp(LX, 224, 2.1, now, 1); tracks(92, X, 234, LAMP, 0.6); mind(X, Y, 8, now, { gold: on, a: 0.7 + 0.3 * on });
      if (on > 0) rays(LX + 19, 194, 24, 60, now, on);
    },
    dressed({ s, now }) {
      sky(0.8); hills(244); ground(246); const off = ramp(s, 2.6, 5.4), X = 200;
      // 花布和首饰底下：几根骨头用绳子绑着，缠着裹伤的布
      glow(X, 160, 120, 120, lerp(0, 1, off) > 0.5 ? RED : GOLD, 0.35); for (const [a, b, c, d] of [[128, 246, 140, 96], [172, 246, 168, 88], [226, 246, 232, 92], [274, 246, 262, 100], [118, 112, 280, 104], [122, 158, 276, 166], [120, 212, 282, 206], [140, 206, 226, 112], [262, 200, 178, 164]]) bone(a, b, c, d, 3.4); for (const [x, y] of [[138, 111], [169, 109], [231, 106], [264, 105], [134, 158], [169, 160], [229, 164], [267, 166], [130, 211], [226, 207], [271, 207]]) { for (let n = -1; n <= 1; n++) seg(x - 7, y + n * 3 - 2, x + 7, y + n * 3 + 2, ORA, 1, 1.6); } for (const [x, y, w] of [[133, 186, 8], [171, 226, 8], [230, 136, 8], [200, 161, 9], [205, 108, 9]]) { g.beginPath(); g.roundRect(x - w, y - 7, w * 2, 14, 3); fill('#c9bca8'); ink('255,244,224', 0.9, 0.9); shape([[x - 5, y - 1], [x - 2, y - 5, x + 3, y - 2], [x + 6, y + 2, x + 1, y + 3], [x - 4, y + 5, x - 5, y - 1]]); g.closePath(); fill(`rgba(${RED},0.85)`); }
      const y0 = 78 + 190 * off * off; g.save(); g.beginPath(); g.rect(L, -100, R - L, 350); g.clip(); shape([[X - 84, y0 + 8], [X - 40, y0 + 2, X, y0 + 9], [X + 40, y0 + 2, X + 84, y0 + 8], [X + 92, y0 + 90, X + 88 + 16 * off, y0 + 150], [X + 44, y0 + 164, X, y0 + 152 + Math.sin(now * 1.4) * 4], [X - 44, y0 + 166, X - 88 - 16 * off, y0 + 150], [X - 92, y0 + 90, X - 84, y0 + 8]]); g.closePath(); fill('#6b2f4d'); ink('255,190,214', 1, 1.8); for (let n = -5; n <= 5; n++) { shape([[X + n * 15, y0 + 4], [X + n * 15.6 + 4, y0 + 80, X + n * 16, y0 + 154]]); ink('255,190,214', 0.4, 1); } for (let r = 0; r < 3; r++) for (let n = -4; n <= 4; n++) flower(X + n * 19 + (r % 2) * 8, y0 + 62 + r * 34, 5, n % 2 ? '255,214,150' : '246,226,240'); g.restore(); if (off > 0.8) { shape([[X - 104, 254], [X - 60, 232, X, 246], [X + 60, 230, X + 104, 254], [X, 268, X - 104, 254]]); g.closePath(); fill('#6b2f4d'); ink('255,190,214', 1, 1.6); for (let n = -4; n <= 4; n++) flower(X + n * 19, 252 + (n % 2) * 4, 4.6, '255,214,150'); }
      for (let n = 0; n < 15; n++) { const t = Math.PI * (n / 14), x = X + Math.cos(t) * 76, y = 88 + Math.sin(t) * 34; const f = ramp(off * 1.5 - RND[n][0] * 0.4, 0, 1); ell(x + (RND[n][1] - 0.5) * 90 * f, lerp(y, 262, f * f), 3.6, 3.6); fill(n % 3 ? `rgb(${GOLD})` : '#7ac8d8'); ink('255,246,214', 1, 0.8); }
    },
    nest({ s, now }) {
      sky(0.7); hills(244); ground(246); const br = ramp(s, 2.6, 5.6); gust(now, 0.3 + 0.4 * br, 1, 10, 190); shape([[356, 248], [336, 170, 344, 100], [350, 60, 372, 20]]); ink('120,110,130', 1, 13); shape([[344, 132], [260, 146, 150, 128]]); ink('120,110,130', 1, 8); shape([[342, 86], [300, 60, 250, 56]]); ink('120,110,130', 1, 4); shape([[190, 132], [160, 112, 128, 108]]); ink('120,110,130', 1, 3);
      // 枯树上的一个旧窝，里面都是病；风一吹，一根一根散下来，光也灭了
      const X = 214, Y = 104; for (let n = 0; n < 64; n++) { const [q, w, e, z] = RND[n + 60], a = Math.PI * q, r = 20 + w * 28, f = ramp(br * 1.6 - e * 0.6, 0, 1), x = X + Math.cos(a) * r * 1.35, y = Y + Math.sin(a) * r * 0.72; at(x + f * (30 + z * 90) * (q - 0.35), lerp(y, 246 + z * 22, f * f), a + Math.PI / 2 + (z - 0.5) * 1.1 + f * 3 * (w - 0.5), () => { seg(-15, 0, 15, 0, '60,44,40', 1, 4); seg(-15, 0, 15, 0, '206,170,128', 1, 1.7); }); }
      const out = ramp(s, 3.4, 5.6), y = lerp(Y - 4, 236, out * out); for (let n = 0; n < 5; n++) { const x = X - 34 + n * 17, h = 22 + 4 * Math.sin(now * 2 + n); shape([[x, Y + 6], [x + 10 * Math.sin(now + n), Y - h * 0.5, x + 5 * Math.sin(now * 1.3 + n), Y - h]]); ink(RED, 1 - out, 2.4); } glow(X, Y, 70, 50, RED, 0.5 * (1 - out)); mind(X, y, 7.5, now, { red: 0.3, a: 0.85 * (1 - ramp(s, 4.6, 6)) }); ring(X, y, 8.4, LAMP, 0.95 * ramp(s, 4.8, 6), 1.4);
    },
    gourds({ now, p }) {
      sky(0.9); hills(196); ground(198); moon(330, 48, 1); const f = p.fall, b = p.bone;
      // 架子上的枯藤；丢了一地的葫芦，慢慢看成一地的骨头。颜色一样，躺的样子也一样
      for (let x = -400; x < R; x += 110) { seg(x, 206, x, 110, '150,130,110', 0.9 - 0.4 * b, 3); } seg(L, 114, R, 114, '150,130,110', 0.9 - 0.4 * b, 2.6); for (let n = 0; n < 40; n++) { const x = L + n * 31, d = RND[n][0] * 34 + 12; shape([[x, 114], [x + 9, 114 + d * 0.6, x + Math.sin(now + n) * 3, 114 + d]]); ink('176,150,104', 0.8 - 0.4 * b, 1.3); shape([[x, 114 + d], [x - 8, 122 + d, x - 1, 128 + d], [x + 7, 122 + d, x, 114 + d]]); ink('176,150,104', 0.8 - 0.4 * b, 1); }
      VINE.forEach(([x, y, r], n) => { const k = ramp(f * 1.6 - (n % 7) * 0.1, 0, 0.7), yy = lerp(136, y, k * k), t = lerp(0, 1.1 + (n % 3) * 0.5, k) * (n % 2 ? 1 : -1); dim(1 - b, () => at(x, yy, t, () => { shape([[-3, -r * 1.7], [-r * 0.75, -r * 1.3, -r * 0.4, -r * 0.55], [-r * 1.25, -r * 0.1, -r * 0.8, r * 0.6], [0, r * 1.25, r * 0.8, r * 0.6], [r * 1.25, -r * 0.1, r * 0.4, -r * 0.55], [r * 0.75, -r * 1.3, 3, -r * 1.7]]); g.closePath(); fill('#a9a795'); ink('244,240,222', 1, 1.4); shape([[0, -r * 1.7], [4, -r * 2.1, 9, -r * 2]]); ink('176,150,104', 1, 2); shape([[-r * 0.5, 0], [-r * 0.6, r * 0.4, -r * 0.2, r * 0.7]]); ink('90,90,96', 0.6, 1); })); dim(b, () => { const c = Math.cos(t), d = Math.sin(t); if (n % 3 === 1) for (let m = -2; m <= 2; m++) { shape([[x + m * 8 - 6, y + 9], [x + m * 8 - 12, y - 16, x + m * 8 + 7, y - 13]]); ink('70,76,100', 1, 5.4); shape([[x + m * 8 - 6, y + 9], [x + m * 8 - 12, y - 16, x + m * 8 + 7, y - 13]]); ink(BONE, 1, 3.4); } else bone(x - c * r * 1.5, y - d * r * 0.5, x + c * r * 1.5, y + d * r * 0.5, 4.2); }); });
      for (const [x, y, e] of [[122, 216, 1], [262, 218, -1], [412, 220, -1]]) bird(x, y, 1.15, now, 0, e, '190,196,212'); mind(-0 + 206, 208, 6.5, now, { a: 0.9 });
    },
    city({ now, p }) {
      sky(0.8); hills(236); ground(238); const k = p.build, o = p.open; glow(200, 170, 220, 120, RED, 0.3); const X0 = 66, W = 268, row = 9;
      // 一根根骨头当砖，血肉当泥，垒成城墙和四座城楼
      g.fillStyle = '#4a1f28'; const H = (n) => 13 * n; for (let r = 0; r < row; r++) { const q = ramp(k * 1.5 - r * 0.055, 0, 0.5); if (q <= 0) continue; dim(q, () => { const y = 238 - H(r + 1) - (1 - q) * 30; g.fillStyle = '#4a1f28'; g.fillRect(X0, y, W, 13); }); }
      for (let r = 0; r < row; r++) { const q = ramp(k * 1.5 - r * 0.055, 0, 0.5); if (q <= 0) continue; const y = 238 - H(r) - 6.5 - (1 - q) * 30; for (let m = 0; m < 9; m++) { const x = X0 + 4 + m * 30 - (r % 2) * 12; if (Math.abs(x + 12 - 128) < 26 && r < 4) continue; if (x < X0 - 10 || x + 24 > X0 + W + 4) continue; bone(x, y, x + 21, y, 2.7, q * lerp(1, 0.4, o)); } }
      for (const x of [66, 334]) for (let r = 0; r < 10; r++) { const q = ramp(k * 1.5 - 0.2 - r * 0.05, 0, 0.5); if (q > 0) { g.globalAlpha = q; g.fillStyle = '#4a1f28'; g.fillRect(x - 20, 238 - 13 * (r + 1), 40, 13); g.globalAlpha = 1; bone(x - 13, 231 - 13 * r, x + 13, 231 - 13 * r, 2.8, q); } } for (const x of [66, 334]) dim(ramp(k, 0.8, 1), () => { seg(x - 25, 106, x + 25, 106, BONE, 1, 5); for (const d of [-20, -7, 7, 20]) seg(x + d, 104, x + d, 92, ORA, 1, 2); seg(x - 24, 92, x + 24, 92, ORA, 1, 2.4); shape([[x - 33, 92], [x - 27, 62, x, 60], [x + 27, 62, x + 33, 92]]); g.closePath(); fill('#5a4630'); ink(ORA, 1, 1.4); for (let m = -5; m <= 5; m++) { shape([[x + m * 5.8, 91], [x + m * 5.2, 72, x + m * 3, 63]]); ink('226,196,130', 0.6, 0.9); } });
      dim(k, () => { g.beginPath(); g.rect(106, 188, 44, 50); fill('#0a0f20'); ink(BONE, 1, 2); seg(100, 186, 156, 186, BONE, 1, 5); });
      // 墙里藏着的四样：一根弯拐杖、一点灭了的光、一团胀起来的、一团压在别人头上的
      dim(o, () => { path([[164, 168], [156, 146], [172, 138], [180, 124], [206, 130], [226, 121], [250, 131], [274, 122], [308, 132], [303, 158], [311, 184], [290, 206], [262, 198], [238, 222], [206, 214], [196, 194], [178, 190]]); g.closePath(); fill('#0a0f20'); ink(RED, 0.8, 1.6); [[186, 146], [226, 188], [240, 144], [286, 168]].forEach(([x, y], n) => { const on = ramp(o, n * 0.2, 0.3 + n * 0.2); dim(on, () => { if (n === 0) { light(x - 6, y + 8, 5, LAMP, 0.45); shape([[x + 8, y + 24], [x + 11, y + 4, x + 5, y - 8], [x + 1, y - 14, x - 3, y - 7]]); ink(ORA, 1, 2.6); } if (n === 1) { ring(x, y + 8, 7.5, LAMP, 1, 1.6); smoke(x, y - 1, 1, now, 1, 18); } if (n === 2) { const r = 11 + Math.sin(now * 1.6) * 1.5; light(x, y + 5, r, RED, 1); } if (n === 3) { light(x, y - 6, 9, RED, 1); light(x, y + 17, 4.2, LAMP, 0.7); for (const e of [-1, 0, 1]) seg(x + e * 7, y + 5, x + e * 5, y + 11, RED, 1, 1.6); } }); }); });
    },
    car({ s, now }) {
      sky(0.8); hills(236); ground(238); const old = ramp(s, 2.4, 6.4), X = 200, c = old > 0.5 ? '170,150,130' : GOLD; glow(X, 150, 170, 120, GOLD, 0.5 * (1 - old));
      // 一辆金光闪闪的王车，轮子塌了、伞盖歪了、木头朽了
      seg(X - 60, 176, X + 176, lerp(170, 232, old), c, 1, 5); for (const [x, n] of [[X - 62, 0], [X + 40, 1]]) at(x, lerp(202, n ? 206 : 228, old), 0, () => { g.scale(1, lerp(1, n ? 0.94 : 0.34, old)); spokes(0, 0, 34, 0.3 + old * n, c, 1); if (old > 0.4) for (let m = 0; m < 2; m++) { g.beginPath(); g.arc(0, 0, 34, 0.7 + m * 2.4, 1.3 + m * 2.4); ink('17,26,51', 1, 6); } });
      at(X - 10, 186, -0.13 * old, () => { shape([[-86, -4], [-92, -46, -74, -58], [-20, -40, 40, -44], [66, -46, 74, -62], [80, -20, 66, -4]]); g.closePath(); fill(old > 0.5 ? '#3a3230' : '#6b4a2d'); ink(c, 1, 2); for (let n = 0; n < 8; n++) { const x = -64 + n * 17; flower(x, -22, 6.4 * (1 - old) + 0.1, n % 2 ? '150,220,230' : '255,190,150'); } if (old > 0.3) for (const [a, b, d, e] of [[-50, -44, -40, -10], [6, -40, -2, -8], [44, -42, 50, -14]]) path([[a, b], [(a + d) / 2 + 5, (b + e) / 2], [d, e]]), ink('10,14,28', old, 2.6);
        for (const x of [-60, 46]) seg(x, -46, x, -120 + 6 * old, c, 1, 3); at(46, -118, 0.62 * old, () => { shape([[-128, 0], [-120, -26, -54, -34], [14, -26, 22, 0]]); g.closePath(); fill(old > 0.5 ? '#4a3a44' : '#8a3a4d'); ink(c, 1, 2); for (let n = 0; n < 11; n++) seg(-122 + n * 14, 0, -122 + n * 14, 9 + (old > 0.4 ? (n * 7) % 9 : 0), c, 1 - old * (n % 3 === 0 ? 1 : 0.3), 2); seg(-54, -34, -54, -46, c, 1, 2); }); });
      for (let n = 0; n < 12; n++) rock(X - 120 + n * 22, 252 + (n % 3) * 5, 3.4 * old + 0.1, n, '#3a3230', '170,150,130'); for (let n = 0; n < 16; n++) shape([[X - 130 + n * 17, 250], [X - 128 + n * 17, 250 - 12 * old, X - 126 + n * 17 + RND[n][0] * 8, 250 - 24 * old * RND[n][1]]]), ink(LEAF, old, 1.4); if (old < 0.4) for (const [x, y] of [[110, 70], [262, 64], [150, 140], [286, 128]]) { const q = 6 * Math.abs(Math.sin(now * 2 + x)); seg(x - q, y, x + q, y, '255,246,214', 1 - old * 2, 1); seg(x, y - q, x, y + q, '255,246,214', 1 - old * 2, 1); }
    },
    pass({ s, now }) {
      sky(1); hills(218); ground(220); grass(230, 280, 50); const n0 = 6, k = ramp(s, 0.2, 6.8) * (n0 - 1), px = (n) => 40 + n * 64;
      // 人一个个老去，只剩一圈；那盏灯从一个人手里到下一个人手里，火一点没变小
      for (let n = 0; n < n0; n++) { const got = ramp(k, n - 0.5, n), gone = ramp(k, n + 0.7, n + 1.9); ell(px(n), 224, 17, 4); fill('rgba(4,7,16,0.7)'); light(px(n), 204, 8, GOLD, got * (1 - gone)); light(px(n), 204, 7, LAMP, (1 - got) * (1 - gone)); ring(px(n), 204, 8.6, LAMP, 0.9 * gone, 1.4); if (n) { path(curve(px(n - 1), 176, (px(n) + px(n - 1)) / 2, 140, px(n), 176)); ink(GOLD, 0.65 * ramp(k, n - 1, n), 1.4); } }
      const m = Math.min(n0 - 1.001, k), u = ease(m % 1), i = Math.floor(m), x = lerp(px(i), px(i + 1), u), y = 180 - Math.sin(Math.PI * u) * 20; glow(x, y - 10, 130, 100, GOLD, 0.6); D.lamp(x - 10, y, 1.7, now, 1);
    },
    ox({ s, now }) {
      sky(1); moon(60, 44, 1); hills(232); ground(234); const k = ramp(s, 0.4, 6.4), z = lerp(0.62, 1.95, k); tree(390, 238, 1.2, now, 1); for (let n = 0; n < 46; n++) { const x = L + n * 27, h = (16 + RND[n][0] * 12) * (x > 90 && x < 340 ? 1 - 0.8 * k : 1); shape([[x, 262], [x + 2, 262 - h * 0.6, x + 5, 262 - h]]); ink(LEAF, 0.9, 1.5); shape([[x + 5, 262], [x + 3, 262 - h * 0.5, x - 2, 262 - h * 0.8]]); ink(LEAF, 0.8, 1.2); }
      // 身子越长越大，额头里那点光从头到尾一样小
      at(186, 250, 0, () => { g.save(); g.scale(z * (1 + 0.16 * k), z); ox(-8, 0, 1, 0.8 + (k < 1 ? Math.sin(now * 2) * 0.3 : 0)); g.restore(); const hx = (46) * z * (1 + 0.16 * k), hy = -54 * z; ell(hx, hy, 7.5, 7.5); fill('#1a2442'); light(hx, hy, 2.8, LAMP, 1); g.save(); g.setLineDash([2, 3]); ring(hx, hy, 9.4, '26,36,66', 1, 1.6); g.restore(); });
    },
    seek({ s, now }) {
      sky(0.8); hills(200); ground(202); const k = ramp(s, 0.2, 7.4), P = [[40, 230, 0.9], [130, 212, 0.72], [214, 246, 1.05], [300, 214, 0.76], [384, 238, 0.95]], n0 = P.length, u = k * (n0 - 0.35);
      // 走进一座房子，房子塌了；又走进下一座。前头盖房子的那个人，永远只看见一把斧子
      P.forEach(([x, y, z], n) => { const built = ramp(u, n - 0.9, n - 0.2), dead = ramp(u, n + 0.55, n + 1); dim(Math.max(0.12, built) * (1 - 0.45 * dead), () => at(x, y, 0.1 * dead, () => { g.scale(1, lerp(0.35 + 0.65 * built, 0.55, dead)); hut(0, 0, 80 * z, 74 * z, built * (1 - dead), now, n); })); if (dead > 0.3) ring(x, y - 14 * z, 6.4, LAMP, 0.7 * dead, 1.2); });
      const m = Math.min(n0 - 1.001, Math.max(0, u - 0.35 + 0.35 * Math.sin(u * TAU) * 0)), i = Math.floor(m), f = ease((m % 1)), [x0, y0, z0] = P[i], [x1, y1, z1] = P[i + 1], x = lerp(x0, x1, f), y = lerp(y0 - 14 * z0, y1 - 14 * z1, f) + Math.sin(Math.PI * f) * 14; const pts = []; for (let q = 0; q <= m; q += 0.05) { const a = Math.floor(q), e = ease(q % 1), A = P[a], C = P[a + 1]; pts.push([lerp(A[0], C[0], e), lerp(A[1] - 14 * A[2], C[1] - 14 * C[2], e) + Math.sin(Math.PI * e) * 14]); } if (pts.length > 1) { path(pts); ink(LAMP, 0.28, 1.4); } mind(x, y, 7.5, now, { gold: 0.35 });
      const j = Math.min(n0 - 1, Math.ceil(u)), B = P[j]; glow(B[0] + 26, B[1] - 76 * B[2], 40, 34, RED, 0.35); axe(B[0] + 24, B[1] - 70 * B[2], 0.5 + 0.5 * Math.abs(Math.sin(now * 5)), 0.62);
    },
    house({ s, now, p }) {
      sky(0.8); const seen = p.seen, b = p.broken; hills(244); ground(246); glow(200, 150, 220, 140, GOLD, 0.35 * seen);
      frame(b, s, now); const X = 200, Y = 214;
      // 蹲在屋梁上的那个，被照出来了
      const bx = lerp(262, 330, b), by = lerp(80, 232, b * b); glow(bx, by, 70, 60, RED, 0.6 * (1 - 0.6 * b)); light(bx, by, 9 - 3 * b, RED, 1 - 0.5 * b); at(bx + 14, by + 4, lerp(0.4 + 0.2 * Math.sin(now * 3) * (1 - seen), 1.9, b), () => axe(0, 0, 0, 0.9));
      { const k = seen * (1 - b); seg(X + 4, Y - 14, lerp(X, bx - 8, k), lerp(Y - 14, by + 14, k), GOLD, 0.25 * k, 9); seg(X + 4, Y - 14, lerp(X, bx - 8, k), lerp(Y - 14, by + 14, k), GOLD, 0.8 * k, 2); } mind(X, Y, 10, now, { gold: seen }); rays(X, Y, 16, 30, now, seen);
    },
    open({ s, now }) {
      sky(1); hills(248); ground(250); const k = ramp(s, 0.4, 5.4), Y = lerp(214, 118, k); dawn(0.55 * k);
      // 地上一堆散了的木头，他往上走，头上再没有屋顶；红的最后一点火星灭了
      for (let n = 0; n < 15; n++) at(96 + n * 15, 254 + (n % 3) * 6, (RND[n][0] - 0.5) * 1.3, () => { path([[-20, -2.4], [18, -2.4], [22, 0], [17, 2.4], [-20, 2.4]]); g.closePath(); fill('#503828'); ink(ORA, 0.8, 1.1); }); at(322, 248, 1.9, () => axe(0, 0, 0, 0.9)); light(336, 240, 4, RED, 1 - ramp(s, 0.4, 2.4)); smoke(336, 236, ramp(s, 1.6, 3), now, 0, 34);
      glow(200, Y, 120 + 260 * k, 90 + 160 * k, GOLD, 0.6); waves(200, Y, 26, 240, now, k, GOLD, 6); seg(200, 238, 200, Y + 14, GOLD, 0.5 * (1 - k) + 0.2, 1.4); mind(200, Y, 10 + 4 * k, now, { gold: 1 }); rays(200, Y, 22, 30 + 44 * k, now, 1, GOLD, 28);
    },
    youth({ s, now }) {
      sky(0.8); const k = ramp(s, 0, 7); months(k, 5, 44); hills(214); ground(216); grass(226, 280, 50); tree(108, 222, 1.7, now, 1 - 0.7 * k);
      // 树下躺着不动，碗空着；月亮一趟一趟过去，草都长起来了
      ell(140, 238, 22, 4.4); fill('rgba(4,7,16,0.7)'); light(140, 230, 7.5, LAMP, lerp(1, 0.5, k)); for (let n = 0; n < 3; n++) { const q = mod(now * 0.25 + n / 3, 1); shape([[150 + q * 20, 216 - q * 30], [156 + q * 20, 210 - q * 30, 160 + q * 20, 217 - q * 30], [164 + q * 20, 222 - q * 30, 169 + q * 20, 215 - q * 30]]); ink(LAMP, 0.8 * Math.sin(Math.PI * q), 1.4); }
      at(204, 246, 0, () => D.bowl(0, 0, 1.5, 0)); for (let n = 0; n < 13; n++) { const d = ramp(k * 1.4 - n * 0.08, 0, 0.4); at(84 + n * 9 + (RND[n][0] - 0.5) * 20, lerp(120, 246 + (n % 3) * 5, d), now * (1 - d) + n, () => { ell(0, 0, 5, 2.4); fill('#8a6a3a'); ink(ORA, k > 0.02 ? d > 0 ? 1 : 0 : 0, 0.9); }); }
    },
    heron({ s, now }) {
      sky(0.7); hills(200); ground(202); const dry = ramp(s, 0.4, 4.4), droop = ramp(s, 2.6, 5.6);
      // 池塘越来越浅，一条鱼也没有；老苍鹭把头缩下来
      ell(200, 246, 190, 34); fill('#2b2430'); ink('170,150,130', 0.9, 1.4); ell(200, 250, lerp(180, 74, dry), lerp(29, 10, dry)); fill('#27477a'); ink(LAMP, 0.9, 1.2); for (let n = 0; n < 15; n++) { const [q, w] = RND[n + 9], x = 44 + q * 312, y = 226 + w * 38; path([[x - 10, y], [x - 2, y - 3], [x + 4, y + 3], [x + 12, y]]); ink('170,150,130', dry * (Math.hypot((x - 200) / 84, (y - 250) / 14) > 1 ? 0.9 : 0), 1.2); } for (const x of [40, 58, 346, 364, 380, -30, 440]) { seg(x, 238, x + Math.sin(now + x) * 2, 176 - (x % 5) * 6, '176,150,104', 0.95, 1.8); ell(x + Math.sin(now + x) * 2, 176 - (x % 5) * 6, 2.8, 9); fill('#6b4a2d'); ink(ORA, 0.8, 0.9); }
      at(196, 250, 0, () => { const g0 = '#6d7894', c = '222,228,244'; for (const [x, k] of [[-6, 0], [8, 6]]) { path([[x, -62], [x + 3, -30], [x - 2 + k * 0.4, 0]]); ink('200,170,120', 1, 3); path([[x - 9, 1], [x - 2, 0], [x + 8, 2]]); ink('200,170,120', 1, 2); } const hx = lerp(44, 28, droop), hy = lerp(-150, -100, droop); shape([[20, -92], [lerp(52, 50, droop), lerp(-104, -90, droop), lerp(28, 40, droop), lerp(-124, -108, droop)], [lerp(18, 30, droop), lerp(-142, -118, droop), hx, hy]]); ink(c, 1, 9); shape([[20, -92], [lerp(52, 50, droop), lerp(-104, -90, droop), lerp(28, 40, droop), lerp(-124, -108, droop)], [lerp(18, 30, droop), lerp(-142, -118, droop), hx, hy]]); ink('109,120,148', 1, 6);
        shape([[-52, -56], [-34, -96, 4, -106], [30, -106, 30, -84], [22, -58, -8, -58], [-30, -54, -52, -56]]); g.closePath(); fill(g0); ink(c, 1, 1.8); for (let n = 0; n < 6; n++) { shape([[-6 + n * 4, -98 + n * 3], [-22 + n * 3, -80 + n * 2, -46 + n * 7, -60]]); ink(c, 0.6, 1); } for (const e of [0, 6]) seg(-44 + e, -58, -60 + e, -44 + Math.sin(now) * 1.4, c, 0.8, 1.4); at(hx, hy, lerp(0.1, 0.75, droop), () => { ell(0, 0, 9, 7); fill(g0); ink(c, 1, 1.5); path([[7, -3], [42, 2], [7, 4]]); g.closePath(); fill('#a88a50'); ink(GOLD, 1, 1.2); shape([[-6, -4], [-18, -8, -28, 0]]); ink('20,26,46', 1, 2.6); ell(3, -1.6, 1.3, 1.3); fill('#0a1022'); }); });
      light(320, 214, 6, LAMP, 0.55); ell(320, 224, 14, 3); fill('rgba(4,7,16,0.7)');
    },
    arrows({ s, now }) {
      sky(0.7); hills(198); ground(200); const k = ramp(s, 0.2, 2.6);
      // 一把松了弦的弓；箭都射光了，横七竖八躺在草里
      at(52, 232, 0.2, () => { shape([[0, -54], [30, -34, 12, 0], [30, 34, 0, 54]]); ink(ORA, 0.95, 4); shape([[0, -54], [-16, 0, 0, 54]]); ink(LAMP, 0.7, 1.2); }); const P = [[196, 226, 0.1], [262, 246, -0.16], [336, 224, 0.2], [176, 262, 0.02], [306, 266, 0.13], [386, 252, -0.1], [444, 230, 0.12], [508, 258, -0.05]]; P.forEach(([x, y, t], n) => { const q = ramp(k * 1.5 - n * 0.08, 0, 0.8), up = Math.sin(Math.PI * q); arrow(lerp(70, x, q), lerp(200, y, q) - up * 110, q < 1 ? lerp(-0.7, 0.9, q) + t * q : t, 62, q > 0.01 ? 1 : 0); }); for (let n = 0; n < 44; n++) { const x = L + n * 29, y = 226 + RND[n][0] * 48; shape([[x, y], [x + 2, y - 8, x + 6, y - 15]]); ink(LEAF, 0.7, 1.3); }
      const X = 236; light(X, 212, 7.5, LAMP, lerp(0.9, 0.55, ramp(s, 3, 6))); ell(X, 222, 16, 3.4); fill('rgba(4,7,16,0.7)'); const back = ramp(s, 3, 5); for (let n = 0; n < 4; n++) { const q = mod(now * 0.22 + n / 4, 1); shape([[X - 14 - q * 60, 204 - q * 26], [X - 20 - q * 60, 198 - q * 26, X - 26 - q * 60, 205 - q * 26], [X - 32 - q * 60, 211 - q * 26, X - 38 - q * 60, 203 - q * 26]]); ink(LAMP, 0.85 * Math.sin(Math.PI * q) * back, 1.5); } dim(0.75 * back, () => { sun(92, 84, 13, now, 0.6); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
