// 《道德经》第 67 章的画面：没有边的金光，谁也描不出它像什么，缩成一只罐子就小了；木箱里的三块玉；把小鸡护在身子底下的母鸡；一碗一碗省下来的粮罐；在井边让到最后的人；张开翅膀挡老鹰的母鸡；旱年打开的粮罐；大家让开路请他走到前面；丢下孩子去冲锋、把粮全倒掉、抢到第一个掉下悬崖的人；护着孩子的村子；补好的城墙；风雪里落下来的暖光。没有情节，只画经文说的关系。
// 和第 1 到 29、66 章同一套说法：道 = 没有边的金光；照着道做事的人（和说话的「我」）= 金光点，别人 = 蓝白光点；要争的人 = 橙色光点；敌人 = 红光点；死了的 = 一圈虚线；虚线 = 想要描出来的样子。
// 这一章自己的说法：三样宝贝 = 木箱里的三块玉（第 69 章再用一次）；慈爱 = 母鸡和小鸡；节俭 = 粮罐；不敢争先 = 排到队伍最后。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CLAY, HOT, RED, STRAW, WARM } from './tao-te-ching-30.js';
import { props } from './tao-te-ching-66.js';

export const BEATS = [
  { at: '天下人都说我的道', set: 'great', dur: 6.5, p: { big: 1 } },
  { at: '大得什么都不像', set: 'great', dur: 7.5, p: { big: 1, draw: 1 } },
  { at: '它早就变得渺小了', set: 'great', dur: 6.5, p: { big: 0.02, jar: 1 } },
  { at: '我有三样宝贝', set: 'box', dur: 6.5, p: {} },
  { at: '第一是慈爱', set: 'hen', dur: 7, p: {} },
  { at: '第二是节俭', set: 'save', dur: 7.5, p: {} },
  { at: '第三是不敢', set: 'well', dur: 7.5, p: {} },
  { at: '所以能勇敢', set: 'hawk', dur: 7, p: {} },
  { at: '所以能宽广', set: 'share', dur: 7.5, p: {} },
  { at: '的首领', set: 'lead', dur: 7.5, p: {} },
  { at: '丢掉慈爱却要勇敢', set: 'charge', dur: 6.5, p: {} },
  { at: '丢掉节俭却要宽广', set: 'waste', dur: 7, p: {} },
  { at: '丢掉退后却要争先', set: 'cliff', dur: 7.5, p: {} },
  { at: '用来作战就能胜利', set: 'fight', dur: 8, p: {} },
  { at: '用来防守就能稳固', set: 'wall', dur: 7.5, p: {} },
  { at: '上天要救谁', set: 'snow', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }])), great: { big: 0, draw: 0, jar: 0 } };

const CHICKS = [[-150, 0, 0.1, -26], [-118, 7, 0.5, -10], [128, 4, 0.2, 24], [160, -2, 0.7, 10], [-186, 3, 0.9, 2]];
const CRACKS = (() => { const q = seeded(6707); return Array.from({ length: 46 }, () => { const x = L + q() * (R - L), y = 214 + q() * 80, p = [[x, y]]; for (let n = 0; n < 4; n++) p.push([p.at(-1)[0] + 9 + q() * 12, p.at(-1)[1] + (q() - 0.5) * 13]); return p; }); })();
const FLAKES = (() => { const q = seeded(6719); return Array.from({ length: 170 }, () => [q(), q(), 0.8 + q() * 1.5, q()]); })();
const HEAP = (() => { const q = seeded(6721); return Array.from({ length: 150 }, () => [q() + q() - 1, q(), q() * TAU]); })();

/** 三块玉和开着的木箱。第 69 章也用 */
export const treasures = (P) => {
  const { at, box, ell, fill, haze, ink, ring, seg, shape } = P;
  const jade = (x, y, r, n = 0, a = 1) => { const c = ['244,232,198', '160,226,190', '200,222,226'][n], f = ['#a79a78', '#4d8f78', '#73909a'][n]; haze(x, y, r * 4.4, 0.7 * a, c); P.fade(a, () => { ell(x, y, r, r); fill(f); ink(c, 1, 1.6); ell(x, y, r * 0.3, r * 0.3); fill('#0f1730'); ink(c, 1, 1.2); for (let m = 0; m < 10; m++) { const t = m * 0.628; ell(x + Math.cos(t) * r * 0.66, y + Math.sin(t) * r * 0.66, r * 0.07, r * 0.07); fill(`rgba(${c},0.8)`); } }); };
  /** 底中在 (x, y)；on：里面还有哪几块玉 */
  const casket = (x, y, z = 1, on = [1, 1, 1]) => at(x, y, 0, () => { P.g.scale(z, z); box(-54, -76, 108, 42, '#3a2c38', CLAY, 1, 1.6); box(-47, -70, 94, 34, '#2a2030', CLAY, 0.6, 1); on.forEach((a, n) => { if (a > 0.01) jade(-31 + n * 31, -42, 14, n, a); }); box(-54, -34, 108, 34, '#5a4440', CLAY, 1, 1.8); for (const d of [-24, -12]) seg(-54, d, 54, d, CLAY, 0.45, 0.8); for (const e of [-42, 42]) box(e - 3, -34, 6, 34, '#7a5c40', GOLD, 1, 1); });
  return { jade, casket };
};

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, moon, path, seg, sky } = K, P = props(K), { casket } = treasures(P);
  const { bush, dashed, fade, gone, ground, haze, house, man, pot, rival, sage, shade, shape, sides, soldier, spear, step, tufts, well } = P;
  /** 风：几条横着的弯线，往 dir 吹 */
  const gust = (y0, y1, now, half, a = 0.6, dir = -1, skip = () => false) => { for (let n = 0; n < 26; n++) { const u = (now * 0.34 + n * 0.381) % 1, x = 200 - dir * (half + 60) + dir * u * (2 * half + 120), y = lerp(y0, y1, (n * 0.618) % 1), pts = []; if (skip(x, y)) continue; for (let m = 0; m <= 10; m++) pts.push([x + dir * m * 5, y + Math.sin(m * 0.55 + n) * 3]); path(pts); ink(n % 3 ? PALE : LAMP, a * Math.sin(Math.PI * u), 1.2); } };
  const FEATHER = '240,214,200', LEG = '232,178,96';
  /** 站着的母鸡，头朝右，脚在 (x, y)。wing 翅膀张开多少，sit 蹲下多少 */
  const hen = (x, y, z, now, { wing = 0, sit = 0 } = {}) => at(x, y, 0, () => {
    g.scale(z, z); const b = Math.sin(now * 1.6) * 0.8, up = -12 * (1 - sit); for (const lx of [-4, 7]) { seg(lx, up - 4, lx, 0, LEG, 1 - sit, 2.2); for (const d of [-4, 1, 6]) seg(lx, 0, lx + d, 2, LEG, 1 - sit, 1.5); }
    g.translate(0, up);
    const fan = (c, dx, k, t0) => { if (k < 0.02) return; for (let n = 0; n < 6; n++) { const t = lerp(1.35, t0 + n * 0.19, k), len = (44 + 16 * Math.sin(n * 0.5)) * (0.55 + 0.45 * k); at(4 + dx, -32, t, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(10, len * 0.65, 0, len); g.quadraticCurveTo(-10, len * 0.65, 0, 0); g.closePath(); fill(c); ink(FEATHER, 1, 1.1); }); } };
    fan('#5d4a56', 6, wing, 3.35);
    g.beginPath(); g.moveTo(20, -58 - b); g.quadraticCurveTo(29, -61 - b, 32, -53 - b); g.quadraticCurveTo(32, -46, 29, -42); g.bezierCurveTo(40, -28, 34, -2, 12, -2); g.lineTo(-14, -2); g.bezierCurveTo(-34, -4, -38, -28, -46, -48); g.bezierCurveTo(-32, -45, -20, -40 - b, -6, -40 - b); g.bezierCurveTo(6, -40, 12, -56, 20, -58 - b); g.closePath(); fill('#7a5f69'); ink(FEATHER, 1, 1.7);
    for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(-42 + n * 4, -45 + n * 2); g.quadraticCurveTo(-34 + n * 3, -34, -28 + n * 3, -28 + n); ink(FEATHER, 0.6, 1); }
    fan('#8d6f78', -4, wing, 1.55); if (wing < 0.98) { g.globalAlpha = 1 - wing; g.beginPath(); g.moveTo(13, -30); g.bezierCurveTo(-2, -38, -22, -34, -32, -22 + 14 * sit); g.bezierCurveTo(-16, -8 + 8 * sit, 8, -10 + 8 * sit, 13, -30); g.closePath(); fill('#5f4b55'); ink(FEATHER, 1, 1.2); for (let n = 0; n < 4; n++) { g.beginPath(); g.moveTo(6 - n * 5, -28 + n); g.quadraticCurveTo(-6 - n * 4, -18, -21 - n * 2, -20 + n); ink(FEATHER, 0.6, 0.9); } g.globalAlpha = 1; }
    g.beginPath(); g.moveTo(19, -57 - b); for (const [cx, cy] of [[19, -63], [22, -60], [25, -65], [28, -59]]) g.lineTo(cx, cy - b); g.closePath(); fill(`rgb(${RED})`); shape([[31, -54 - b], [40, -51 - b], [31, -48 - b]], '#e8c46c', WARM, 1, 0.9); ell(26, -53 - b, 1.7, 1.7); fill('#10131f'); ell(31, -45 - b, 2, 3.4); fill(`rgb(${RED})`);
  });
  const chick = (x, y, z, now, dir = 1, run = 0) => at(x, y - Math.abs(Math.sin(now * 9 + x)) * 2.4 * run, 0, () => { g.scale(z * dir, z); for (const d of [-2, 2]) seg(d, -4, d + (run ? Math.sin(now * 16 + d) * 2.4 : 0), 0, LEG, 1, 1.1); ell(-1, -8, 7, 5.6); fill('#e6bd6a'); ink(WARM, 1, 1); ell(5, -14, 4.2, 4.2); fill('#efca7c'); ink(WARM, 1, 1); shape([[9, -15], [12.6, -13.6], [9, -12.4]], '#d9853c', HOT, 1, 0.6); ell(6.2, -14.8, 0.8, 0.8); fill('#10131f'); });
  /** 老鹰，头朝左 */
  const hawk = (x, y, z, rot, v) => at(x, y, rot, () => { g.scale(-z, z); const E = '236,160,140', wing = (dx, c) => { path([[-11 + dx, -2], [-24 + dx, -20 * v], [-38 + dx, -35 * v], [-27 + dx, -31 * v], [-24 + dx, -38 * v], [-16 + dx, -28 * v], [-11 + dx, -34 * v], [-5 + dx, -20 * v], [9 + dx, -3]]); g.closePath(); fill(c); ink(E, 1, 1.3); }; wing(8, '#4a2c34'); g.beginPath(); g.moveTo(-34, 6); g.lineTo(-30, -4); g.quadraticCurveTo(-8, -8, 8, -6); g.quadraticCurveTo(16, -11, 23, -5); g.quadraticCurveTo(29, -4, 28, 2); g.quadraticCurveTo(22, 0, 20, 2); g.quadraticCurveTo(8, 9, -12, 6); g.closePath(); fill('#6d3f44'); ink(E, 1, 1.4); wing(0, '#8a5150'); ell(18, -5, 1.4, 1.4); fill(`rgb(${WARM})`); for (const d of [0, 6]) { seg(d, 5, d + 4, 12, LEG, 1, 1.6); for (const e of [-2, 1, 4]) seg(d + 4, 12, d + 4 + e, 16, LEG, 1, 1); } });
  const lid = (x, y, h) => { shape([[x - h * 0.3, y], [x - h * 0.24, y - h * 0.1], [x + h * 0.24, y - h * 0.1], [x + h * 0.3, y]], '#6a5636', WARM, 1, 1.3); };
  const bowl = (x, y, z) => at(x, y, 0, () => { g.scale(z, z); ell(0, -9, 10, 5, 0, Math.PI, TAU); fill(`rgb(${STRAW})`); g.beginPath(); g.moveTo(-12, -9); g.quadraticCurveTo(-10, 0, -4, 0); g.lineTo(4, 0); g.quadraticCurveTo(10, 0, 12, -9); g.closePath(); fill('#6b4a3c'); ink(CLAY, 1, 1.4); });
  const home = (x, y, z, lit) => { house(x, y, z, lit); if (lit > 0.05) haze(x, y - 12 * z, 34 * z, 0.5 * lit); };
  return {
    // 没有边的光；描不出像什么；缩成一只罐子
    great: ({ s, now, p, half }) => {
      sky(1 - 0.35 * p.big); const b = p.big * (1 + 0.03 * Math.sin(now * 1.1)); haze(200, 206, 60 + 420 * b, 0.62 * p.big, GOLD, 1.5); haze(200, 160, 40 + 210 * b, 0.55 * p.big, WARM, 1.7);
      hills(224, L, R, 1); ground(224); tufts(240, 296, half); sides(230);
      if (p.draw > 0.01) dashed(() => { const c = '70,44,30', q = (d) => p.draw * ramp(s, d, d + 1.4);
        g.beginPath(); g.moveTo(74, 100); g.lineTo(104, 100); g.lineTo(101, 109); g.bezierCurveTo(128, 122, 124, 164, 102, 176); g.lineTo(76, 176); g.bezierCurveTo(54, 164, 50, 122, 77, 109); g.closePath(); ink(c, q(0.2), 2.4);
        g.beginPath(); g.moveTo(156, 70); g.quadraticCurveTo(184, 62, 206, 76); g.quadraticCurveTo(222, 34, 256, 30); g.quadraticCurveTo(244, 62, 232, 78); g.quadraticCurveTo(252, 72, 262, 80); g.quadraticCurveTo(240, 98, 206, 92); g.quadraticCurveTo(178, 90, 156, 70); ink(c, q(1.8), 2.4);
        g.beginPath(); g.moveTo(306, 180); g.lineTo(306, 146); g.bezierCurveTo(268, 150, 270, 112, 290, 112); g.bezierCurveTo(290, 86, 324, 86, 326, 110); g.bezierCurveTo(350, 112, 346, 150, 314, 146); g.lineTo(314, 180); ink(c, q(3.4), 2.4); }, [6, 5]);
      if (p.jar > 0.01) { const a = p.jar; haze(200, 214, 74 * a, 0.9 * a); fade(a, () => pot(200, 252, 62, 0)); haze(200, 224, 40, 0.95 * a, WARM); ell(200, 224, 16, 21); fill(`rgba(255,232,170,${0.9 * a})`); }
      for (const [x, y] of [[54, 246], [88, 256], [128, 248], [282, 250], [316, 258], [352, 246], [-60, 252], [480, 254]]) { man(x, y, 5.2); P.gaze(x, y, x < 200 ? -1.1 : -2.04, 46, 0.5 * p.big); }
    },
    // 大风里的木箱，他挡在前面
    box: ({ s, now, half }) => {
      sky(); hills(212, L, R, 0.8); ground(212); tufts(236, 294, half); sides(222); const k = ramp(s, 0.8, 3.4), x = lerp(330, 268, k);
      haze(178, 200, 130, 0.35, GOLD, 1.2); shade(178, 250, 76, 8); casket(178, 250, 1.12); gust(110, 246, now, half, 0.75 * ramp(s, 0.2, 1.4), -1, (X, Y) => k > 0.7 && X < 292 && X > 60 && Y > 150);
      if (k > 0.5) for (let n = 0; n < 5; n++) { const u = (now * 0.6 + n / 5) % 1; g.beginPath(); g.moveTo(330 - u * 26, 204 + n * 10); g.quadraticCurveTo(296 - u * 10, 204 + n * 10, 284 - u * 40, 196 - (4 - n) * 14 - u * 26); ink(LAMP, 0.7 * k * Math.sin(Math.PI * u), 1.3); } sage(x, 224, 9.5, now);
    },
    // 小鸡都钻到母鸡身子底下
    hen: ({ s, now, half }) => {
      sky(); moon(74, 40, 1); hills(214, L, R, 0.8); ground(214); tufts(232, 294, half); sides(224); gust(120, 240, now, half, 0.45); const sit = ramp(s, 3, 4.6); shade(200, 252, 74, 8); haze(200, 226, 110, 0.4 * sit);
      hen(198, 250, 1.6, now, { sit }); CHICKS.forEach(([dx, dy, d, to], n) => { const t = ramp(s, d, 3 + d); if (t < 0.99) chick(lerp(200 + dx, 186 + n * 9, t), 252 + dy * (1 - t), 1.05, now, dx < 0 ? 1 : -1, 1); else at(160 + n * 18, 252, 0, () => { ell(0, 0, 9, 6.6); fill('#e6bd6a'); ink(WARM, 1, 1); ell(0, -7, 6.2, 6); fill('#efca7c'); ink(WARM, 1, 1.1); shape([[-2, -5.6], [2, -5.6], [0, -2.4]], '#d9853c', HOT, 1, 0.6); for (const e of [-2.8, 2.8]) { ell(e, -8, 1, 1); fill('#10131f'); } }); });
    },
    // 每次一碗，剩下的装进罐子
    save: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.8); ground(206); tufts(244, 296, half); sides(216); home(338, 214, 1.3, 1);
      const J = [[262, 236, 54], [212, 242, 56], [160, 238, 54], [110, 244, 56]]; let X = 312;
      J.forEach(([x, y, h], n) => { const t = 0.3 + n * 1.6, a = ramp(s, t - 0.3, t + 0.2), f = ramp(s, t + 0.3, t + 1.2), c = ramp(s, t + 1.2, t + 1.5); if (a <= 0) return; X = lerp(n ? J[n - 1][0] + 34 : 312, x + 34, a); shade(x, y, 28, 4); fade(a, () => pot(x, y, h, 0.86 * f, CLAY)); if (f > 0 && f < 1) for (let m = 0; m < 7; m++) { const u = (now * 1.6 + m / 7) % 1; ell(x - 5 + m * 1.7, lerp(y - h - 24, y - h * 0.7, u), 1.9, 1.4); fill(`rgb(${STRAW})`); } if (c > 0) lid(x, y - h - 14 * (1 - c), h); });
      const m = ramp(s, 6.4, 7.2); X = lerp(X, 62, m); sage(X, 230, 8, now); bowl(X - 2, 252, 0.95);
    },
    // 先到井边的人，让到了队伍的最后
    well: ({ s, now, half }) => {
      sky(); moon(330, 34, 1); hills(198, L, R, 0.8); ground(198); tufts(222, 294, half); for (const [x, y, z] of [[24, 212, 0.9], [-90, 214, 1.2], [500, 214, 1.2], [650, 214, 1.1]]) house(x, y, z);
      well(98, 246, Math.sin((s < 7 ? cl((s % 1.8) / 1.2) : 1) * Math.PI * 0.5), now); const t = ramp(s, 1, 4.6); [168, 204, 240, 276, 312].forEach((x, n) => { const k = ramp(s, 1.4 + n * 0.3, 2.6 + n * 0.3); man(x - 16 * k, 236 + (n % 2) * 3 + step(now, n, k > 0 && k < 1 ? 1 : 0), 5.8); });
      for (let n = 0; n < 9; n++) { const u = (n + 0.5) / 9; if (u < t - 0.05) P.foot(lerp(146, 336, u), 246 + Math.sin(Math.PI * u) * 32 + (n % 2 ? 3 : -3), 0.75, 0.3 - u * 0.6, 0.9); } sage(lerp(146, 336, t), 236 + Math.sin(Math.PI * t) * 32 + step(now, 0, t > 0 && t < 1 ? 1 : 0), 7.5, now);
    },
    // 老鹰扑下来，母鸡张开翅膀挡住
    hawk: ({ s, now, half }) => {
      sky(); hills(216, L, R, 0.8); ground(216); tufts(234, 294, half); sides(226); const w = ramp(s, 0.7, 2.2), dive = ramp(s, 0.2, 2.8), off = ramp(s, 4.2, 6.8);
      shade(186, 252, 60, 7); haze(186, 210, 110, 0.45 * w); [[108, 252], [82, 258], [130, 260], [60, 250], [100, 268]].forEach(([x, y]) => chick(lerp(x + 44, x, w), y, 0.95, now, 1, 1 - w)); hen(180 + 6 * w, 250, 1.4, now * 1.5, { wing: w });
      hawk(lerp(lerp(400, 292, dive), 312, off), lerp(lerp(10, 118, dive), 64, off), 1.55, lerp(-0.5, 0.25, off), 0.72 + 0.28 * Math.sin(now * 7));
    },
    // 旱年，把存下的粮分出去
    share: ({ s, now }) => {
      sky(); hills(196, L, R, 0.8); ground(196, 0.8, '#251f2c'); for (const p of CRACKS) { path(p); ink('150,112,96', 0.75, 1.3); }
      const H = [[52, 214, 0.95], [118, 206, 0.8], [290, 206, 0.8], [354, 214, 0.95], [-70, 214, 1.2], [480, 214, 1.2], [-220, 216, 1.2], [630, 216, 1.2]]; H.forEach(([x, y, z], n) => home(x, y, z, ramp(s, 2.6 + n * 0.5, 3.6 + n * 0.5)));
      const out = ramp(s, 0.6, 6.6); [[154, 250, 50], [200, 256, 54], [246, 250, 50]].forEach(([x, y, h], n) => { shade(x, y, 26, 4); pot(x, y, h, 0.88 - 0.7 * out, CLAY); lid(x + (n - 1) * 16 + (n === 1 ? 23 : 0), y + 14, 46); });
      H.slice(0, 6).forEach(([x, y], n) => { for (let m = 0; m < 2; m++) { const t = ramp(s, 0.5 + n * 0.5 + m * 1.2, 2.9 + n * 0.5 + m * 1.2), e = x < 200 ? 1 : -1; if (t <= 0 || t >= 1) continue; const bx = lerp(200 - e * 66, x + 8, t), by = lerp(246, y, t); man(bx, by - 8 + step(now, n + m), 5.4); bowl(bx + 7, by, 0.6); } }); sage(200, 188, 8.5, now);
    },
    // 大家往两边让开，请走在最后的人到前面去
    lead: ({ s, now, half }) => {
      sky(); moon(332, 34, 1); hills(176, L, R, 0.9); ground(176); tufts(190, 294, half, 0.25); path([[L, 204], [R, 190], [R, 270], [L, 284]]); g.closePath(); fill('#2a3050'); seg(L, 204, R, 190, PALE, 0.5, 1); seg(L, 284, R, 270, PALE, 0.5, 1);
      for (const [x, z] of [[-120, 1.2], [440, 1.2], [600, 1.1]]) house(x, 188, z); const part = ramp(s, 0.5, 2.2), go = ramp(s, 1.8, 5.4), mv = ramp(s, 4.6, 7.5) * 30, X = lerp(48, 318, go) + mv * 0.9;
      for (let n = 0; n < 10; n++) { const e = n % 2 ? 1 : -1, x = 98 + (n >> 1) * 42 + (n % 2) * 14 + mv, y = 240 - (x - 200) * 0.024 + e * lerp(4 + (n % 3) * 3, 26, part) + step(now, n, mv > 0.5 && s < 7.4 ? 1 : 0); man(x, y, 5.6); P.gaze(x, y, Math.atan2(240 - y, X - x), 26, 0.5 * part); }
      haze(X, 240, 60, 0.35); sage(X, 239 - (X - 200) * 0.024 + step(now, 0, s < 7.4 ? 1 : 0), 8, now);
    },
    // 丢下孩子，一个人去冲
    charge: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.8); ground(206); tufts(226, 294, half); const k = ramp(s, 0.6, 4.6), X = lerp(84, 236, k), y = 234 + step(now, 0, k < 1 ? 1 : 0); home(48, 222, 1.35, 1 - 0.94 * ramp(s, 1.4, 4)); for (const x of [-90, -250]) house(x, 218, 1.2, 0);
      for (const [x, y] of [[74, 238], [92, 246], [56, 248]]) { man(x, y, 3.8, 0.9 - 0.3 * k); P.gaze(x, y, -0.1, 40, 0.6 * k); }
      for (let r = 1; r >= 0; r--) for (let n = 0; n < (half > 300 ? 9 : 5); n++) soldier(306 + n * 24 + r * 10, 246 - r * 22, RED, { h: 46, rot: -0.35, r: 5.4 }); haze(350, 236, 100, 0.2, RED);
      for (let n = 0; n < 6; n++) P.foot(104 + n * 22, 250 + (n % 2 ? 3 : -3), 0.8, 0, cl((X - 110 - n * 22) / 12)); spear(X - 10, y + 8, 52, 1.18); rival(X, y, 7);
    },
    // 装大方，把粮全倒在地上
    waste: ({ s, now, half }) => {
      sky(); hills(206, L, R, 0.8); ground(206); tufts(258, 296, half); sides(216); home(330, 214, 1.4, 1 - ramp(s, 5.2, 6.6));
      for (const [x, y, d] of [[82, 246, 0.2], [162, 250, 1.7], [242, 246, 3.2]]) { const tip = ramp(s, d, d + 0.7), pour = ramp(s, d + 0.4, d + 1.7); shade(x + 8, y + 2, 32, 5); at(x - 12 * tip, y - 14 * tip, 1.5 * tip, () => pot(0, 0, 54, 0.86 * (1 - pour), CLAY)); if (pour > 0) { for (const [a, b, t] of HEAP) { if (b > pour) continue; ell(x + 58 + a * 24, y + 6 - (1 - Math.abs(a)) * 17 * b, 2.6, 1.6, t); fill(`rgb(${STRAW})`); } if (pour < 1) for (let m = 0; m < 6; m++) { const u = (now * 2 + m / 6) % 1; ell(lerp(x + 42, x + 58, u), y - 14 + u * u * 14, 2.2, 1.6); fill(`rgb(${WARM})`); } } }
      const scat = ramp(s, 4.6, 7); for (let n = 0; n < 5; n++) { const w = ramp(s, 1.2 + n * 0.3, 2.8 + n * 0.3) * (1 - scat); if (w > 0.02) man(lerp(430, 292 + n * 18, w), 266 + (n % 2) * 8, 5, Math.min(1, w * 2)); } rival(lerp(60, 212, ramp(s, 0.2, 3.4)), 206 + 6 * scat, 7.5, 1 - 0.4 * scat);
    },
    // 从大家头上抢过去，冲下了悬崖
    cliff: ({ s, now }) => {
      sky(); hills(240, 250, R, 1); g.fillStyle = '#141d3a'; g.fillRect(250, 240, R, 400); const top = [[L, 146], [120, 148], [230, 152], [262, 152], [270, 164], [256, 196], [264, 236], [250, 300]]; path([...top, [250, 500], [L, 500]]); g.closePath(); fill('#26305a'); path(top); ink(LAMP, 1, 1.8); for (let n = 0; n < 40; n++) { const x = 240 - ((n * 71) % 650), y = 166 + ((n * 43) % 110); seg(x, y, x - 8, y + 20, PALE, 0.3, 0.9); } for (let n = 0; n < 9; n++) seg(262 + (n % 3) * 26, 270 + n * 3, 300 + (n % 3) * 30, 270 + n * 3, PALE, 0.25, 0.9);
      const run = ramp(s, 0.2, 3.6), X = lerp(20, 262, run), f = cl((s - 3.5) / 1.7); let hop = 0; for (const x of [66, 100, 134, 168, 202]) { man(x, 141 + (x - 100) * 0.03, 5.6); hop = Math.max(hop, 17 * Math.exp(-(((X - x) / 16) ** 2))); }
      if (f <= 0) { rival(X, 142 - hop, 7); for (const d of [-4, 1, 6]) seg(X - 13, 140 - hop + d, X - 26, 140 - hop + d, HOT, 0.75, 1.4); } else if (f < 1) { const x = 264 + 44 * f, y = lerp(142, 262, f * f); rival(x, y, 7); for (const d of [-4, 2]) seg(x + d - 4, y - 12, x + d - 8, y - 30, HOT, 0.7, 1.4); } else { haze(308, 258, 34, 0.35, HOT); gone(308, 258, 10); }
      for (let n = 0; n < 5; n++) { const u = cl((s - 3.4 - n * 0.1) / 1.4); if (u > 0 && u < 1) { ell(262 + n * 5 + u * 12, 156 + u * u * 110, 3, 2.4); fill('#4a5684'); } }
    },
    // 大人站出来，把孩子护在后面
    fight: ({ s, now, half }) => {
      sky(); hills(196, L, R, 0.8); ground(196); tufts(218, 294, half); for (const [x, y, z] of [[34, 212, 0.95], [82, 206, 0.8], [-80, 214, 1.2], [-220, 214, 1.2]]) home(x, y, z, 1);
      const come = ramp(s, 0, 2.2), back = ramp(s, 4.4, 7.6), up = ramp(s, 0.7, 2.6); haze(100, 238, 90, 0.4 * up);
      for (const [x, y] of [[62, 238], [80, 250], [98, 236], [104, 254], [44, 252]]) man(x, y, 3.9, 1, '255,230,190');
      for (let n = 0; n < 6; n++) { const y = 212 + n * 11; if (n === 3) sage(lerp(110, 172, up), y, 8, now); else soldier(lerp(96 + (n % 2) * 16, 158 + (n % 2) * 14, up), y, LAMP, { h: 40, rot: 0.3 * up, arm: up, r: 5.8 }); }
      for (let n = 0; n < 12; n++) { const c = n % 4, r = (n / 4) | 0, push = s > 2.2 && s < 4.6 ? 7 * Math.abs(Math.sin(now * 3 + n)) : 0, x = lerp(420, 238, come) + r * 28 + (c % 2) * 9 - push + back * (90 + n * 9); soldier(x, 214 + c * 17 + step(now, n, back > 0 && back < 1 ? 1 : 0), RED, { h: 40, rot: lerp(-0.4, 0.5, back), r: 5.4 }); }
      if (back > 0.5) for (const [x, y, r] of [[226, 248, 1.5], [262, 226, 1.7], [286, 254, 1.4]]) spear(x, y, 36, r, 0, ramp(back, 0.5, 0.8));
    },
    // 夯土城墙的缺口，大家一筐土一筐土补好
    wall: ({ s, now, half }) => {
      sky(); const top = 122, gy = 214, X0 = 214, X1 = 318, k = ramp(s, 0.5, 6.2), quit = ramp(s, 5.8, 7.4); hills(170, L, R, 0.8); ground(196, 0.4);
      for (let n = 0; n < 7; n++) soldier(222 + n * 15 + quit * 26, 186 + (n % 2) * 12, RED, { h: 44, rot: -0.25, a: 1 - quit }); // 从缺口看得见外面的敌人
      const hole = [[X0 - 8, top - 1], [X0 + 4, 146], [X0 - 4, 168], [X0 + 12, 190], [X0 + 8, gy]], hole2 = [[X1 - 12, gy], [X1 - 4, 188], [X1 - 16, 166], [X1, 144], [X1 + 6, top - 1]], wall = () => { path([[L, top], ...hole, [L, gy]]); g.closePath(); }, wall2 = () => { path([...hole2, [R, top], [R, gy]]); g.closePath(); };
      if (k > 0) { const y = lerp(gy, top, k); g.save(); path([...hole, ...hole2]); g.closePath(); g.clip(); g.fillStyle = '#6a5046'; g.fillRect(X0 - 20, y, 150, gy - y); for (let m = gy; m > y; m -= 9) seg(X0 - 20, m, X1 + 20, m, WARM, 0.45, 1); seg(X0 - 20, y, X1 + 20, y, WARM, 1, 2); g.restore(); }
      for (const f of [wall, wall2]) { f(); fill('#3f3444'); g.save(); f(); g.clip(); for (let y = top + 9; y < gy; y += 9) seg(L, y, R, y, CLAY, 0.32, 0.9); g.restore(); f(); ink(CLAY, 1, 1.7); } ground(gy); tufts(262, 296, half);
      for (const [x, y, z] of [[34, 232, 1], [92, 228, 0.85], [-80, 232, 1.2], [-230, 232, 1.2], [520, 232, 1.2], [660, 232, 1.2]]) home(x, y, z, 1); haze(210, 246, 110, 0.35);
      const D = [[112, 254], [144, 258], [176, 254], [208, 250], [240, 244]]; D.forEach(([x, y], n) => { if (n === 4) sage(x + 14, y - 6, 8, now); else man(x, y - 4, 5.8); }); if (s < 6.2) for (let n = 0; n < 5; n++) { const u = (now * 0.3 + n / 5) % 1, x = lerp(96, 262, u); P.basket(x, lerp(244, 222, u) - Math.abs(Math.sin(u * 15)) * 7, 1); } for (const [x, y] of [[84, 264], [106, 268], [66, 270]]) P.basket(x, y, 1.2);
      if (quit < 0.1) for (let n = 0; n < 3; n++) { const u = (now * 0.5 + n / 3) % 1; P.arrow(lerp(320, 210, u), 62 + n * 14 + u * u * 40, Math.PI - 0.1 - u * 0.5, 22, Math.min(1, (1 - u) * 5, u * 5)); }
    },
    // 风雪里落下来的暖光
    snow: ({ s, now, half }) => {
      sky(0.5); const k = ramp(s, 1.2, 6), cx = 200, cy = 232, RR = 86 * k; haze(200, -50, 330, 0.75 * k, GOLD, 1.8); haze(200, 80, 210, 0.42 * k, WARM, 0.95); haze(cx, cy - 10, 150, 0.7 * k, GOLD, 1.1); hills(218, L, R, 0.8); for (let m = 0; m < 3; m++) { const pts = []; for (let x = L; x <= R; x += 10) pts.push([x, 218 + m * 22 - 7 * Math.abs(Math.sin(x * 0.013 + m * 1.9))]); path([...pts, [R, 600], [L, 600]]); g.closePath(); fill(['#5d6f9c', '#7285b2', '#8799c4'][m]); path(pts); ink('236,244,255', 0.9, 1.3); } haze(cx, cy + 14, 120, 0.6 * k, GOLD, 1.3);
      const free = (x, y) => k > 0.05 && Math.hypot(x - cx, (y - cy + 14) * 1.05) < RR; for (const [a, b, r, o] of FLAKES) { const u = (a + now * (0.16 + 0.08 * o)) % 1, x = R - u * (R - L), y = -90 + ((b * 390 + now * 46) % 390); if (Math.abs(x - 200) > half + 10 || free(x, y)) continue; ell(x, y, r, r); fill('rgba(236,244,255,0.9)'); } gust(70, 260, now, half, 0.6, -1, (x, y) => free(x - 24, y) || free(x, y) || free(x - 50, y));
      for (const x of [-220, 610]) bush(x, 232, 1.3); const mv = lerp(26, 0, ramp(s, 0, 1.6)); for (let n = 0; n < 7; n++) P.foot(286 + n * 19, 246 + (n % 2 ? 3 : -3), 0.75, Math.PI, 0.8); for (const [x, y, r] of [[168, 234, 6.6], [190, 233, 6.2], [209, 237, 4.2], [225, 238, 3.8]]) man(x + mv, y, r, 0.55 + 0.45 * k);
    },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
