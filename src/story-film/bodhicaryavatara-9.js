// 《入菩萨行论》第 9 品（智慧）的画面。整品是一场辩论，画的都是颂文自己举的东西：
// 刀刃、灯、水晶、咒师的柱子、木头、芭蕉树干、木桩、莲花、棉花籽、梦、镜子、悬崖、洗澡和火、福德的云。
// 光的说法和前几品一样（bodhicaryavatara-kit.js 开头）：寂天 = 小金光，众生 = 蓝白，亲人 = 橙，讨厌的人 = 淡紫，
// 苦与烦恼 = 红，他的心 = 金线的圆，佛与天神 = 高处没有样子的白光。
// 这一品新加的：幻象 = 青色虚线画的东西（一闪一闪、里面是空的）；死了的、不在了的 = 只剩一圈虚线；
// 「找」= 一点小金光挨个去看，要找的那样东西的位置是一个空着的虚线圈。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AQUA, FOOD, LAND, LEAF, ORA, PINK, RED, SAFF, VIO, WALL, WHITE, mod, tools } from './bodhicaryavatara-kit.js';

export const BEATS = [
  { at: '为了智慧才说的', set: 'wisdom', dur: 7, p: {} },
  { at: '争论就在这里', set: 'dispute', dur: 7, p: {} },
  { at: '持续多久', set: 'conditions', dur: 7.5, p: {} },
  { at: '刀刃割不到', set: 'blade', dur: 7.5, p: {} },
  { at: '黑暗盖住', set: 'selflit', dur: 7, p: {} },
  { at: '水晶', set: 'crystal', dur: 7.5, p: {} },
  { at: '并不否认', set: 'deny', dur: 7, p: {} },
  { at: '魔术师自己', set: 'conjurer', dur: 7, p: {} },
  { at: '彻底静了下来', set: 'still', dur: 7.5, p: {} },
  { at: '一根柱子', set: 'pillar', dur: 7.5, p: {} },
  { at: '还会再生起来', set: 'bound', dur: 7, p: {} },
  { at: '指甲不是我', set: 'parts', dur: 7.5, p: {} },
  { at: '一根木头', set: 'sound', dur: 7, p: {} },
  { at: '一层层剥开', set: 'plantain', dur: 7.5, p: {} },
  { at: '一根木桩', set: 'post', dur: 7, p: {} },
  { at: '脚趾', set: 'atoms', dur: 7.5, p: {} },
  { at: '美食', set: 'feast', dur: 7, p: {} },
  { at: '隔着空隙', set: 'contact', dur: 7, p: {} },
  { at: '怎么还不碎掉', set: 'craving', dur: 7, p: {} },
  { at: '两者之间', set: 'where', dur: 7.5, p: {} },
  { at: '互相靠着', set: 'lean', dur: 7, p: {} },
  { at: '莲花的茎', set: 'lotusGrow', dur: 7, p: {} },
  { at: '条件凑齐了才造', set: 'lord', dur: 7.5, p: {} },
  { at: '棉花籽', set: 'cotton', dur: 7, p: {} },
  { at: '梦里儿子', set: 'dream', dur: 7.5, p: {} },
  { at: '镜子里的影像', set: 'mirror', dur: 7, p: {} },
  { at: '有什么可被夺走', set: 'skylike', dur: 7.5, p: {} },
  { at: '许多悬崖', set: 'cliffs', dur: 7, p: {} },
  { at: '走进火里', set: 'bath', dur: 7.5, p: {} },
  { at: '福德化成的云', set: 'rain', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const RND = (() => { const r = seeded(919); return Array.from({ length: 400 }, () => [r(), r(), r(), r()]); })();
const BONE = '232,222,190', BLUE = '104,150,255', DULL = '104,112,140', ROPE = '168,96,78';

const sets = (K) => {
  const { g, at, bale, clouds, coil, ell, fill, hills, ink, jar, moon, palm, path, ring, seg, sky } = K;
  const { ground, glow, pt, mix, mote, curve, part, thread, flowing, bowl, flame, hut, high, jewel, lotus, bloom } = tools(K);
  const dash = (d, f) => { g.setLineDash?.(d); f(); g.setLineDash?.([]); };
  const fade = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha ?? 1; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const land = (gy, a = 0.45) => { sky(1); hills(gy - 2, L, R, a); ground(gy); };
  /** 寂天：小金光，脚下一小片影子 */
  const me = (x, y, now, a = 1, r = 4.4) => { ell(x, y + 9, 14, 3.2); fill('#1a2747'); ink(GOLD, 0.6 * a, 0.8); pt(x, y, r, GOLD, a, now); };
  /** 心：金线的圆（和前几品一样） */
  const orb = (X, Y, r, now, a = 1) => { if (a <= 0.01 || r <= 0.5) return; glow(X, Y, r * 1.5, r * 1.5, GOLD, 0.18 * a); ell(X, Y, r, r); fill(`rgba(11,17,36,${cl(a)})`); ink(GOLD, 0.9 * a, 1.4); const n = Math.max(10, Math.round(r * 0.8)); for (let m = 0; m < n; m++) { const t = (m / n) * TAU + now * 0.03; seg(X + Math.cos(t) * (r + 2.5), Y + Math.sin(t) * (r + 2.5), X + Math.cos(t) * (r + 6), Y + Math.sin(t) * (r + 6), GOLD, 0.4 * a, 0.8); } };
  const jarPath = (x, y, h) => { g.beginPath(); g.moveTo(x - h * 0.16, y - h); g.lineTo(x + h * 0.16, y - h); g.lineTo(x + h * 0.12, y - h * 0.82); g.bezierCurveTo(x + h * 0.5, y - h * 0.66, x + h * 0.36, y - h * 0.2, x + h * 0.1, y); g.lineTo(x - h * 0.1, y); g.bezierCurveTo(x - h * 0.36, y - h * 0.2, x - h * 0.5, y - h * 0.66, x - h * 0.12, y - h * 0.82); g.closePath(); };
  /** 幻象：青色虚线的陶罐，里面是空的，一闪一闪 */
  const phantom = (x, y, h, a, now, c = AQUA) => { if (a <= 0.01) return; glow(x, y - h * 0.5, h * 0.62, h * 0.7, c, 0.2 * a); dash([2, 3.4], () => { jarPath(x, y, h); ink(c, (0.75 + 0.2 * Math.sin(now * 3)) * a, 1.2); }); for (let m = 0; m < 7; m++) { const t = mod(now * 0.22 + m / 7, 1); mote(x + Math.sin(m * 2.4 + now * 0.7) * h * 0.27, y - t * h, 1.1, c, a * Math.sin(Math.PI * t)); } };
  /** 不在了：只剩一圈虚线 */
  const hollow = (x, y, r, c, a) => { if (a > 0.01) dash([2, 3], () => ring(x, y, r, c, a, 1.1)); };
  /** 看过去的一道虚线 */
  const sight = (x0, y0, x1, y1, c, q = 1, a = 0.6, lift = 10) => { if (q > 0.02 && a > 0.01) dash([2, 5], () => { path(part(curve(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2 - lift, x1, y1, 18), q)); ink(c, a, 0.9); }); };
  /** 泥灯：灯碗口沿中点在 (x, y) */
  const diya = (x, y, k, c, lit, now, n = 0) => { g.beginPath(); g.moveTo(x - 11 * k, y); g.quadraticCurveTo(x - 7 * k, y + 8 * k, x, y + 8 * k); g.quadraticCurveTo(x + 8 * k, y + 8 * k, x + 15 * k, y - 1.5 * k); g.closePath(); fill('#2a2438'); ink(c, 0.9, 1); ell(x + 0.5 * k, y + 0.5 * k, 9 * k, 1.8 * k); fill(`rgba(${SAFF},0.8)`); if (lit > 0.04) { glow(x + 13 * k, y - 5 * k, 22 * k * lit, 22 * k * lit, c, 0.5); flame(x + 13 * k, y - k, 2.8 * k * cl(0.4 + lit), 11 * k * lit, c, 1, now, n); } else for (let m = 0; m < 2; m++) { path(curve(x + 13 * k, y - 2 * k, x + (9 + m * 8) * k, y - 9 * k, x + (12 + m * 2 + Math.sin(now + n)) * k, y - 16 * k, 8)); ink(PALE, 0.45, 0.7); } };
  /** 阔叶树 */
  const tree = (x, y, h, a = 1, now = 0) => fade(a, () => { const w = h * 0.05, sw = Math.sin(now * 0.7 + x) * h * 0.008; g.beginPath(); g.moveTo(x - w * 1.7, y); g.quadraticCurveTo(x - w * 0.6, y - h * 0.2, x - w * 0.7, y - h * 0.55); g.lineTo(x + w * 0.7, y - h * 0.55); g.quadraticCurveTo(x + w * 0.6, y - h * 0.2, x + w * 1.9, y); g.closePath(); fill('#1d2948'); ink(PALE, 0.8, 1); for (const [dx, dy, r] of [[-0.24, 0.56, 0.17], [0.25, 0.57, 0.17], [-0.14, 0.76, 0.18], [0.15, 0.77, 0.18], [0, 0.64, 0.21], [0.01, 0.88, 0.13]]) { const cx = x + dx * h + sw, cy = y - dy * h; ell(cx, cy, r * h, r * h * 0.82); fill('#14304a'); ink(LEAF, 0.75, 0.9); for (let m = 0; m < 3; m++) { ell(cx, cy + m * 2, r * h * (0.75 - m * 0.2), r * h * (0.6 - m * 0.16), 0, Math.PI * 1.1, Math.PI * 1.8); ink(LEAF, 0.35, 0.6); } } });
  /** 插着一朵莲花的陶罐 */
  const vase = (x, y, k) => { jar(x, y, 50 * k); seg(x, y - 50 * k, x + 3 * k, y - 72 * k, LEAF, 0.9, 1.2); lotus(x + 3 * k, y - 72 * k, 0.8 * k, PINK, '#3a2440'); };
  const village = (gy, now) => { hut(-190, gy + 2, 0.7, ORA, now); palm(-108, gy + 1, 36); palm(-330, gy + 1, 32); hut(604, gy + 2, 0.7, ORA, now + 1); palm(520, gy + 1, 36); palm(726, gy + 1, 34); };

  return {
    // 0：前面讲的五样修行是地上的五盏灯，一盏盏把光送到上面，合成一团大光：都是为了智慧
    wisdom({ s, now }) {
      const gy = 214, X = 200, Y = 84; let sum = 0;
      land(gy); village(gy, now);
      const Q = [0, 1, 2, 3, 4].map((n) => ramp(s, 0.5 + n * 0.8, 1.7 + n * 0.8)); Q.forEach((q) => { sum += q; });
      glow(X, Y, 34 + sum * 15, 34 + sum * 15, GOLD, 0.22 + 0.08 * sum);
      for (let m = 0; m < 16; m++) { const t = (m / 16) * TAU + now * 0.05, r0 = 12 + sum * 1.4, r1 = r0 + (m % 2 ? 5 : 10) + sum * 5; seg(X + Math.cos(t) * r0, Y + Math.sin(t) * r0, X + Math.cos(t) * r1, Y + Math.sin(t) * r1, GOLD, 0.25 + 0.12 * sum, 1); }
      Q.forEach((q, n) => { const x = 58 + n * 68, y = gy + 12 - (2 - Math.abs(n - 2)) * 3, P = curve(x + 14, y - 14, lerp(x, X, 0.4), Y + 70, X + (n - 2) * 5, Y + 12, 20); if (q > 0.01) { path(part(P, q)); ink(GOLD, 0.6, 1); } if (q > 0.95) flowing(P, now, '255,240,196', 1, 1.5, 3, 0.3, n * 0.2); diya(x, y, 1.3, GOLD, 1, now, n); });
      pt(X, Y, 5 + sum * 1.1, GOLD, 1, now);
    },
    // 1：同一只陶罐。左边的普通人看它是实实在在的；右边树下的修行人看它像幻象：虚线、空的、一闪一闪
    dispute({ s, now }) {
      const gy = 208, X = 200, k = ramp(s, 1, 4.6), H = 82;
      land(gy); tree(352, gy + 2, 112, 0.9, now);
      g.save(); g.beginPath(); g.rect(L, -400, X - L, 1000); g.clip(); jar(X, gy, H, 0.95); jarPath(X, gy, H); fill(`rgba(${GOLD},0.3)`); jarPath(X, gy, H); ink(GOLD, 1, 2.2); g.restore();
      g.save(); g.beginPath(); g.rect(X, -400, R - X, 1000); g.clip(); fade(1 - k, () => jar(X, gy, H, 0.95)); phantom(X, gy, H, k, now); g.restore();
      dash([1, 4], () => seg(X, gy - H - 12, X, gy + 10, PALE, 0.5, 0.8));
      for (const [x, y] of [[70, gy + 8], [98, gy + 20], [44, gy + 22]]) { sight(x + 6, y - 6, X - 30, gy - 44, LAMP, 1, 0.5); ell(x, y + 8, 11, 2.6); fill('#1a2747'); pt(x, y, 3.8, LAMP, 1, now); }
      sight(308, gy, X + 30, gy - 44, GOLD, 1, 0.7); me(316, gy + 6, now);
    },
    // 2：三盏灯（三个条件）一起照着，半空里的幻象就在；右边那盏一灭，幻象跟着没了，只剩一点影子
    conditions({ s, now }) {
      const gy = 216, X = 200, Y = 150, cut = ramp(s, 4.4, 5.6); let all = 1;
      land(gy);
      [104, 192, 280].forEach((x, n) => { const lit = ramp(s, 0.3 + n * 0.55, 1 + n * 0.55) * (n === 2 ? 1 - cut : 1); all *= lit; thread(x + 20, gy - 20, X + (n - 1) * 16, Y - 8, lit, GOLD, 0.55 * lit, 1, n === 1 ? 4 : 20); diya(x, gy - 2, 1.5, GOLD, lit, now, n); });
      phantom(X, Y, 86, Math.max(all, 0.34 * cut), now);
    },
    // 3：一把刀架在那里。苇秆落到刃上断成两截；可是从刀尖绕回来的那道线够不到刀刃自己。上面那个心也一样，看出去的线绕回来，到不了自己
    blade({ s, now }) {
      const gy = 228, SY = 190, d = ramp(s, 0.5, 1.5), split = ramp(s, 1.5, 2.8), back = ramp(s, 2.8, 5.8);
      land(gy);
      for (const x of [112, 286]) { seg(x, gy + 2, x, SY + 6, PALE, 0.9, 2.4); seg(x - 7, SY + 6, x + 7, SY + 6, PALE, 0.9, 2); }
      path([[122, SY - 7], [300, SY - 7], [324, SY - 1], [300, SY + 5], [122, SY + 5]]); g.closePath(); fill('#2a3a62'); ink(LAMP, 0.95, 1.2);
      seg(124, SY - 7, 300, SY - 7, WHITE, 0.95, 1.6); seg(130, SY - 1, 296, SY - 1, LAMP, 0.35, 0.7);
      g.beginPath(); g.rect(114, SY - 13, 7, 24); fill('#3a2c22'); ink(GOLD, 0.95, 1.1); g.beginPath(); g.rect(88, SY - 4, 26, 6); fill('#3a2c22'); ink(GOLD, 0.9, 1); for (let m = 0; m < 4; m++) seg(92 + m * 6, SY - 4, 94 + m * 6, SY + 2, GOLD, 0.5, 0.6); ell(84, SY - 1, 4.6, 4.6); fill('#3a2c22'); ink(GOLD, 0.95, 1.1);
      const reed = (len) => { seg(0, 0, 0, -len, LEAF, 0.95, 2.4); for (let m = 1; m < 4; m++) seg(-2.2, (-len * m) / 4, 2.2, (-len * m) / 4, LEAF, 0.7, 0.8); };
      if (split <= 0) at(238, lerp(96, SY - 7, d), 0, () => { reed(72); path(curve(0, -72, 12, -84, 20, -78, 6)); ink(LEAF, 0.8, 1); });
      else for (const e of [-1, 1]) at(238 + e * (3 + split * 10), lerp(SY - 7, gy + 5, split * split), e * split * 1.46, () => reed(36));
      if (split > 0) for (let m = 0; m < 4; m++) mote(238 + (m - 1.5) * 5, SY - 10 - split * 14 - m * 2, 1.1, LEAF, 1 - split);
      const P = [...curve(327, SY - 3, 384, SY - 70, 312, SY - 78, 12), ...curve(312, SY - 78, 196, SY - 86, 174, SY - 34, 12).slice(1)];
      if (back > 0.02) { dash([3, 4], () => { path(part(P, back)); ink(PALE, 0.8, 1.1); }); const [ex, ey] = P[Math.min(P.length - 1, Math.floor(back * (P.length - 1)))]; mote(ex, ey, 2, WHITE, 0.9); }
      if (back > 0.95) for (const e of [-1, 1]) seg(174 - 6, SY - 22 + e * 0, 174 + 6, SY - 22, RED, 0, 1);
      const OX = 104, OY = 78, P2 = [...curve(OX + 24, OY - 6, OX + 78, OY - 52, OX + 90, OY, 12), ...curve(OX + 90, OY, OX + 86, OY + 40, OX + 38, OY + 20, 12).slice(1)];
      orb(OX, OY, 22, now);
      if (back > 0.02) { dash([3, 4], () => { path(part(P2, back)); ink(AQUA, 0.85, 1.1); }); const [ex, ey] = P2[Math.min(P2.length - 1, Math.floor(back * (P2.length - 1)))]; mote(ex, ey, 2, AQUA, 0.9); }
    },
    // 4：屋里一盏灯。四周的东西原先被黑暗盖着，灯光到了才一样样显出来；灯自己从头到尾都亮着，没有被盖住过
    selflit({ s, now }) {
      const gy = 216, X = 196, Rr = ramp(s, 0.4, 6.2) * 330, LX = X + 24, LY = gy - 96;
      sky(0.35); ground(gy);
      glow(LX, LY, 50 + Rr * 0.9, 50 + Rr * 0.62, GOLD, 0.24); ring(LX, LY, Rr, GOLD, 0.22, 0.8);
      const things = [[-250, (x) => jar(x, gy + 4, 40)], [-150, (x) => bale(x, gy + 6, 30, 22)], [-52, (x) => coil(x, gy + 5, 15)], [60, (x) => jar(x, gy + 5, 46)], [112, (x) => bale(x, gy + 8, 30, 22)], [292, (x) => coil(x, gy + 6, 15)], [340, (x) => jar(x, gy + 6, 38)], [432, (x) => bale(x, gy + 6, 32, 24)], [530, (x) => jar(x, gy + 4, 44)], [640, (x) => coil(x, gy + 5, 15)]];
      for (const [x, draw] of things) { const dd = Math.abs(x - LX), a = ramp(Rr, dd - 30, dd + 34); fade(0.05 + 0.95 * a, () => draw(x)); if (a < 0.98) { glow(x, gy - 12, 58, 44, '3,6,14', 0.95 * (1 - a)); for (let m = 0; m < 6; m++) seg(x - 30 + m * 5, gy - 40 + m * 8, x + 8 + m * 5, gy - 47 + m * 8, PALE, 0.22 * (1 - a), 0.6); } }
      seg(X, gy + 2, X, gy - 84, PALE, 0.95, 3); seg(X - 16, gy + 3, X + 16, gy + 3, PALE, 0.95, 2.4); for (let m = 0; m < 3; m++) { ell(X, gy - 20 - m * 20, 4.6, 2.2); fill('#22345c'); ink(PALE, 0.8, 0.8); }
      diya(X - 2, gy - 90, 2.1, GOLD, 1, now);
    },
    // 5：一块透明的水晶，自己变不了蓝。蓝石头挪到旁边，它才映出蓝色；蓝石头一挪走，它又不蓝了
    crystal({ s, now }) {
      const gy = 212, near = ramp(s, 2.4, 5), bx = lerp(332, 236, near);
      land(gy);
      const shard = (C, tint) => { path(C); g.closePath(); fill('#18233f'); fade(tint, () => { path(C); g.closePath(); fill(`rgba(${BLUE},0.6)`); }); path(C); g.closePath(); ink(PALE, 0.95 - 0.5 * tint, 1.3); if (tint > 0.02) { path(C); g.closePath(); ink(BLUE, tint, 1.3); } };
      shard([[112, gy], [108, gy - 30], [120, gy - 52], [132, gy - 30], [130, gy]], near * 0.7); seg(120, gy - 52, 121, gy, PALE, 0.4, 0.6);
      const C = [[146, gy], [138, gy - 58], [158, gy - 106], [184, gy - 110], [202, gy - 54], [196, gy]];
      shard(C, near); seg(158, gy - 106, 166, gy, PALE, 0.45, 0.7); seg(184, gy - 110, 180, gy, PALE, 0.45, 0.7); seg(138, gy - 58, 202, gy - 54, PALE, 0.3, 0.6); seg(150, gy - 80, 156, gy - 40, WHITE, 0.5, 0.8);
      for (let m = 0; m < 5; m++) { const t = now * 0.9 + (m / 5) * TAU; mote(170 + Math.cos(t) * 44, gy - 56 + Math.sin(t) * 62, 1.2, PALE, 0.7 * (1 - near)); }
      glow(bx, gy - 18, 46, 40, BLUE, 0.55); if (near > 0.05) glow(lerp(bx, 196, 0.5), gy - 40, 40 * near, 46 * near, BLUE, 0.4 * near);
      path([[bx - 22, gy], [bx - 26, gy - 16], [bx - 12, gy - 34], [bx + 10, gy - 36], [bx + 26, gy - 18], [bx + 20, gy]]); g.closePath(); fill(`rgba(${BLUE},0.7)`); ink(BLUE, 1, 1.4); seg(bx - 12, gy - 34, bx - 4, gy - 14, WHITE, 0.5, 0.7); seg(bx - 4, gy - 14, bx + 26, gy - 18, WHITE, 0.35, 0.6); seg(bx - 4, gy - 14, bx - 6, gy, WHITE, 0.3, 0.6);
    },
    // 6：陶罐外面套着一层厚厚的红壳，是「把它当真」的那个想法，一根红线勒着看的人。壳一片片掉了，罐子还在，看的人照样看得见，红光退了
    deny({ s, now }) {
      const gy = 210, off = ramp(s, 1.2, 5), X = 168, H = 80, vx = 306, vy = gy - 2;
      land(gy);
      jar(X, gy, H, 0.95);
      fade(1 - off, () => { glow(X, gy - 42, 78, 70, RED, 0.5); for (let m = 0; m < 3; m++) { jarPath(X, gy + 4 + m * 2, H + 10 + m * 10); ink(RED, 0.9 - m * 0.26, 3.2 - m * 0.9); } });
      for (let m = 0; m < 9; m++) { const t = (m / 9) * TAU + 0.3, q = ramp(off, m * 0.07, 0.4 + m * 0.07), x = X + Math.cos(t) * (44 + q * 56), y = gy - 44 + Math.sin(t) * (46 + q * 30) + q * q * 50; at(x, Math.min(y, gy + 10 + (m % 3) * 5), t + q * 2, () => { path([[-7, -2], [0, -4], [7, -1]]); ink(RED, 0.85 * Math.min(1, q * 4) * (1 - 0.55 * q), 2.2); }); }
      sight(vx - 8, vy - 6, X + 36, gy - 50, LAMP, 1, 0.75);
      thread(vx, vy, X + 34, gy - 30, 1, RED, 0.85 * (1 - off), 1.5, -16); glow(vx, vy, 30, 30, RED, 0.65 * (1 - off));
      ell(vx, vy + 9, 13, 3); fill('#1a2747'); pt(vx, vy, 4.6, LAMP, 1, now); ring(vx, vy, 9.5, GOLD, 0.7 * off, 1);
    },
    // 7：魔术师（蓝白光，手里一根小棍）从地上的木片石子变出一个幻象的女人（粉色的光，外面一圈虚线，不画人形）。一根红线从他身上伸过去：他自己起了贪爱
    conjurer({ s, now }) {
      const gy = 214, up = ramp(s, 0.3, 2), crave = ramp(s, 2, 5.4), mx = 104, my = gy + 2, wx = 280, wy = gy - 70;
      land(gy); hut(-150, gy + 2, 0.7, ORA, now); palm(-60, gy + 1, 34); palm(470, gy + 1, 36); hut(600, gy + 2, 0.7, ORA, now + 2);
      for (const [dx, r] of [[-26, 0.3], [-10, -0.5], [6, 0.9], [22, -0.2]]) at(wx + dx, gy + 10, r, () => seg(-9, 0, 9, 0, FOOD, 0.9, 2)); for (const dx of [-34, -2, 30]) { ell(wx + dx, gy + 16, 3.4, 2.4); fill('#3a4a6c'); ink(PALE, 0.8, 0.7); }
      for (let m = 0; m < 5; m++) dash([1, 4], () => seg(wx - 24 + m * 12, gy + 6, wx - 10 + m * 5, lerp(gy + 6, wy + 20, up), AQUA, 0.55 * up, 0.9));
      fade(up, () => { glow(wx, wy, 40, 44, PINK, 0.32); hollow(wx, wy, 13, AQUA, 0.85 + 0.15 * Math.sin(now * 3)); pt(wx, wy, 3.8, PINK, 0.8 + 0.2 * Math.sin(now * 2.6), now); for (let m = 0; m < 6; m++) { const t = (m / 6) * TAU + now * 0.3; bloom(wx + Math.cos(t) * 27, wy + Math.sin(t) * 22, 2, m % 2 ? PINK : ORA, 0.9, t); } });
      const P = curve(mx + 4, my - 4, 190, wy - 46, wx - 12, wy + 2, 22); if (crave > 0.02) { path(part(P, crave)); ink(RED, 0.9, 1.6); } if (crave > 0.9) flowing(P, now, RED, 1, 1.7, 3, 0.35);
      glow(mx, my, 20 + 16 * crave, 20 + 16 * crave, RED, 0.65 * crave);
      seg(mx + 7, my - 5, mx + 30, my - 30, GOLD, 0.95, 1.6); mote(mx + 30, my - 30, 1.8 + Math.sin(now * 5) * 0.5, WHITE, 0.95);
      ell(mx, my + 9, 14, 3.2); fill('#1a2747'); pt(mx, my, 4.6, LAMP, 1, now);
    },
    // 8：心（金线的圆）前面立着一只实的罐子（有）和一只虚线的空罐子（没有）。两样先后都不见了，牵着它们的线收回来，圆里乱晃的三道波纹并成一条平线
    still({ s, now }) {
      const gy = 218, a1 = 1 - ramp(s, 0.8, 2.6), a2 = 1 - ramp(s, 2.4, 4.2), calm = ramp(s, 3.8, 6.2), X = 200, Y = 112, r = 36;
      land(gy);
      fade(a1, () => jar(106, gy, 62)); phantom(294, gy, 62, a2, now);
      thread(X - 26, Y + 24, 106, gy - 64, a1, GOLD, 0.6 * a1, 1, -6); thread(X + 26, Y + 24, 294, gy - 64, a2, GOLD, 0.6 * a2, 1, -6);
      seg(X, gy - 8, X, Y + r + 8, GOLD, 0.5, 0.9); orb(X, Y, r, now);
      for (let m = -1; m <= 1; m++) { if (m && calm >= 1) continue; const P = []; for (let x = -r + 7; x <= r - 7; x += 3) P.push([X + x, Y + m * 11 * (1 - calm) + Math.sin(x * 0.32 + now * 3.2 + m * 2) * 8 * (1 - calm) * (1 - (x / r) ** 2)]); path(P); ink(GOLD, 0.85, 1.1); }
      for (let m = 0; m < 3; m++) ring(X, Y, r + 12 + m * 10, GOLD, calm * (0.5 - m * 0.14), 0.9);
      me(X, gy - 2, now);
    },
    // 9：咒师（橙光）把咒力一道道加到石柱上，然后死了，只剩一圈。很久以后，被蛇咬的人走到柱子跟前，身上的红退了
    pillar({ s, now }) {
      const gy = 212, bless = ramp(s, 0.4, 2.2), dead = ramp(s, 2.4, 3.4), come = ramp(s, 3.4, 5), heal = ramp(s, 5, 6.6), X = 196, cx = 106, cy = gy - 2;
      land(gy); village(gy, now);
      glow(X, gy - 62, 44 + 12 * bless, 84, GOLD, 0.34 * bless);
      for (const [w, y, h] of [[40, gy, 8], [22, gy - 8, 106], [34, gy - 114, 8]]) { g.beginPath(); g.rect(X - w / 2, y - h, w, h); fill(WALL); ink(PALE, 0.9, 1.1); }
      for (const dx of [-5, 0, 5]) seg(X + dx, gy - 110, X + dx, gy - 12, PALE, 0.22, 0.6);
      for (let m = 0; m < 5; m++) { const q = ramp(bless, m * 0.15, 0.4 + m * 0.15); seg(X - 11, gy - 22 - m * 19, lerp(X - 11, X + 11, q), lerp(gy - 22, gy - 29, q) - m * 19, GOLD, 0.95 * Math.min(1, q * 3), 1.6); }
      for (let m = 0; m < 5; m++) { const t = mod(now * 0.2 + m / 5, 1); mote(X + Math.sin(m * 2 + now) * 16, gy - 10 - t * 112, 1.2, GOLD, bless * Math.sin(Math.PI * t)); }
      thread(cx + 4, cy - 4, X - 12, gy - 74, bless * (1 - dead), ORA, 0.85, 1.2, 22);
      ell(cx, cy + 9, 14, 3.2); fill('#1a2747'); pt(cx, cy, 4.6, ORA, 1 - dead, now); hollow(cx, cy, 7, ORA, 0.9 * dead);
      { const P = []; for (let x = 0; x <= 66; x += 3) P.push([296 + x, gy + 20 + Math.sin(x * 0.24 + now * 1.5) * 5]); path(P); ink('170,196,120', 0.95, 3.2); path(P); ink('60,80,40', 0.9, 1); path([[292, gy + 14], [300, gy + 20], [292, gy + 26], [284, gy + 20]]); g.closePath(); fill('rgba(170,196,120,0.95)'); seg(284, gy + 20, 277, gy + 18, RED, 0.95, 1); seg(284, gy + 20, 277, gy + 23, RED, 0.95, 1); }
      const bx = lerp(352, 236, come), by = gy - 2; glow(bx, by, 22, 22, RED, 0.75 * (1 - heal)); if (heal > 0.02) flowing(curve(X + 12, gy - 60, 224, gy - 40, bx - 4, by - 4, 12), now, GOLD, 1 - 0.5 * ramp(s, 6.4, 7.2), 1.8, 4, 0.5);
      ell(bx, by + 9, 13, 3); fill('#1a2747'); pt(bx, by, 4.4, LAMP, 1, now); mote(bx + 5, by + 3, 2.2, RED, 1 - heal); ring(bx, by, 9, GOLD, 0.7 * heal, 1);
    },
    // 10：心被一根绳子拴在一只罐子上（抓着对象）。里面的火停了一阵，可是绳子还在，火又自己烧起来
    bound({ s, now }) {
      const gy = 214, off = ramp(s, 0.9, 2.4), on = ramp(s, 3.8, 5.4), lit = cl(1 - off + on), X = 142, Y = 112, jx = 286;
      land(gy);
      jar(jx, gy, 60);
      const P = curve(X + 20, Y + 16, 236, gy + 8, jx - 9, gy - 49, 22); path(P); ink(ROPE, 0.95, 3.4); dash([3, 3], () => { path(P); ink(RED, 0.35 + 0.6 * on, 1.2); });
      ell(jx, gy - 49, 10.5, 3.4); ink(ROPE, 0.95, 2.6); if (on > 0.3) flowing(P.slice().reverse(), now, RED, on, 1.8, 3, 0.4);
      seg(X, gy - 8, X, Y + 30, GOLD, 0.5, 0.9); orb(X, Y, 25, now); ring(X, Y, 28.5, ROPE, 0.95, 2.6);
      glow(X, Y, 46 * lit, 46 * lit, GOLD, 0.45 * lit); flame(X, Y + 13, 2 + 5 * lit, 27 * lit, GOLD, lit, now);
      if (lit < 0.3) for (let m = 0; m < 2; m++) { path(curve(X, Y + 8, X - 5 + m * 9, Y - 2, X + Math.sin(now + m) * 3, Y - 12, 8)); ink(PALE, 0.5 * (1 - lit * 3), 0.8); }
      me(X, gy - 2, now);
    },
    // 11：席子上一样样摆开：牙、头发、指甲、骨头、血、筋、热气、气息。小金光挨个看过去，看过的就暗下去；上面那个留给「我」的圈始终是空的
    parts({ s, now }) {
      const gy = 150, N = 8, f = ramp(s, 0.5, 6.4) * N, X0 = 46, DX = 44, TX = 200, TY = 46, y = gy + 20;
      land(gy);
      path([[22, gy + 6], [378, gy + 6], [398, gy + 36], [2, gy + 36]]); g.closePath(); fill('#1c2748'); ink(PALE, 0.6, 0.9); for (let m = 1; m < 5; m++) seg(22 - m * 4, gy + 6 + m * 6, 378 + m * 4, gy + 6 + m * 6, PALE, 0.14, 0.5);
      const ITEM = [
        (x) => { path([[x - 6, y - 8], [x + 6, y - 8], [x + 7, y - 1], [x + 4, y + 8], [x, y + 1], [x - 4, y + 8], [x - 7, y - 1]]); g.closePath(); fill(`rgba(${BONE},0.3)`); ink(BONE, 0.95, 1.2); },
        (x) => { for (let m = 0; m < 4; m++) { path(curve(x - 7 + m * 4.5, y + 8, x - 12 + m * 6, y - 2, x - 3 + m * 3, y - 10, 8)); ink(PALE, 0.9, 1); } },
        (x) => { for (const [r, w] of [[9, 2.2], [5.5, 0.9]]) { g.beginPath(); g.arc(x, y + 6, r, Math.PI * 1.14, Math.PI * 1.86); ink(BONE, 0.95, w); } },
        (x) => at(x, y, -0.5, () => { seg(-8, 0, 8, 0, BONE, 0.95, 2.4); for (const e of [-1, 1]) for (const o of [-1.7, 1.7]) mote(e * 8, o, 1.9, BONE, 0.95); }),
        (x) => { path([[x - 4.6, y + 0.6], [x, y - 9], [x + 4.6, y + 0.6]]); g.closePath(); fill(`rgba(${RED},0.95)`); ell(x, y + 3, 5.4, 5.4); fill(`rgba(${RED},0.95)`); mote(x - 1.8, y + 2, 1.2, WHITE, 0.6); },
        (x) => { for (const e of [0, Math.PI]) { const P = []; for (let u = -9; u <= 9; u += 1.5) P.push([x + u, y + Math.sin(u * 0.7 + e) * 3]); path(P); ink('222,160,160', 0.95, 1.4); } },
        (x) => { glow(x, y - 2, 12, 12, ORA, 0.5); flame(x, y + 7, 4, 16, ORA, 1, now, 3); },
        (x) => { const P = []; for (let q = 0; q < 9.4; q += 0.3) P.push([x + Math.cos(q + now * 0.8) * (10 - q), y + Math.sin(q + now * 0.8) * (10 - q) * 0.8]); path(P); ink(LAMP, 0.9, 1.1); },
      ];
      dash([3, 4], () => ring(TX, TY, 18, GOLD, 0.85, 1.3));
      for (let n = 0; n < N; n++) { const x = X0 + n * DX, done = cl(f - n); fade(1 - 0.6 * done, () => at(x, y, 0, () => { g.scale(1.5, 1.5); g.translate(-x, -y); ITEM[n](x); })); const P = curve(x, y - 16, lerp(x, TX, 0.5), TY + 60, TX, TY + 22, 16); dash([1, 5], () => { path(P); ink(GOLD, done > 0 && done < 1 ? 0.5 : 0.12, 0.8); }); if (done > 0 && done < 1) { const [px, py] = P[Math.floor(done * 11)]; mote(px, py, 2.2, GOLD, 1 - done); } }
      const cur = Math.min(N - 1, Math.floor(f)), hop = f >= N ? 0 : ramp(f - cur, 0.62, 1), pos = Math.min(N - 1, cur + hop), sx = X0 + pos * DX, sy = y - 24 - Math.sin(Math.PI * hop) * 10;
      glow(sx, y, 18, 11, GOLD, 0.4); pt(sx, sy, 3.8, GOLD, 1, now);
    },
    // 12：鼓在响，声音一圈圈传到那个「认识」（金圈）上，它亮着。鼓一停，没有声音了，它暗下去，和底下那根木头成了一个颜色
    sound({ s, now }) {
      const gy = 214, on = 1 - ramp(s, 2.8, 3.8), dark = ramp(s, 3.8, 5.8), dx = 104, dy = gy - 34, kx = 292, ky = 118;
      land(gy); village(gy, now);
      for (const e of [-1, 1]) seg(dx + e * 14, dy + 18, dx + e * 24, gy + 4, PALE, 0.9, 2.2); seg(dx - 28, gy + 4, dx + 28, gy + 4, PALE, 0.8, 1.6);
      g.beginPath(); g.moveTo(dx - 32, dy - 17); g.quadraticCurveTo(dx, dy - 27, dx + 32, dy - 17); g.lineTo(dx + 32, dy + 17); g.quadraticCurveTo(dx, dy + 27, dx - 32, dy + 17); g.closePath(); fill('#3a2c22'); ink(GOLD, 0.95, 1.3);
      for (let m = 0; m < 6; m++) { const x = dx - 30 + m * 10; seg(x, dy - 18 - Math.sin((m / 6) * Math.PI) * 6, x + 10, dy + 18 + Math.sin(((m + 1) / 6) * Math.PI) * 6, FOOD, 0.5, 0.7); }
      const beat = Math.abs(Math.sin(now * 6)) * on; ell(dx - 32, dy, 6, 17.5); fill('#4a4636'); ink(FOOD, 0.95, 1.1); ell(dx + 32 + beat, dy, 6, 17.5); fill('#4a4636'); ink(FOOD, 0.95, 1.1); ell(dx + 32 + beat, dy, 2.6, 8); fill('#2a2438');
      for (let n = 0; n < 3; n++) { const t = mod(now * 0.4 + n / 3, 1); g.beginPath(); g.arc(dx + 34, dy, 10 + t * 200, -1.35, 1.0); ink(GOLD, 0.8 * Math.sin(Math.PI * t) * on, 1.2); }
      glow(kx, ky, 52, 52, GOLD, 0.55 * (1 - dark)); orb(kx, ky, 22, now, 1 - dark); ell(kx, ky, 22, 22); fill(`rgba(${GOLD},${0.42 * (1 - dark)})`); ell(kx, ky, 22, 22); ink(DULL, 0.95 * dark, 1.6);
      
      dash([2, 5], () => seg(kx, ky + 26, kx, gy - 8, DULL, 0.7 * dark, 0.9));
      g.beginPath(); g.roundRect(kx - 44, gy - 6, 88, 18, 8); fill('#1d2948'); ink(DULL, 0.95, 1.4); ell(kx + 40, gy + 3, 4.6, 8.4); fill('#161f3a'); ink(DULL, 0.9, 1); ell(kx + 40, gy + 3, 2, 4); ink(DULL, 0.7, 0.7); for (let m = 0; m < 4; m++) seg(kx - 36 + m * 17, gy - 1 + (m % 2) * 5, kx - 26 + m * 17, gy + (m % 2) * 5, DULL, 0.6, 0.7); seg(kx - 18, gy - 6, kx - 24, gy - 14, DULL, 0.9, 1.6);
    },
    // 13：一棵芭蕉。叶鞘从外到里一层层剥下来，摊在两边地上；剥到最后，中间什么也没有
    plantain({ s, now }) {
      const gy = 216, X = 200, H = 132;
      land(gy);
      const empty = ramp(s, 6.1, 7); dash([2, 5], () => seg(X, gy - 2, X, gy - 96, GOLD, 0.6 * empty, 1)); hollow(X, gy - 50, 13, GOLD, 0.8 * empty);
      for (let n = 0; n < 5; n++) for (const e of [-1, 1]) {
        const t0 = 0.5 + (4 - n) * 1.05 + (e > 0 ? 0.4 : 0), peel = ramp(s, t0, t0 + 1.1), w = 3 + n * 5.5, th = (1.0 + n * 0.1) * peel, hN = H * (0.66 + n * 0.07), tx = -e * w * 0.45;
        at(X + e * (w + peel * (10 + n * 5)), gy + peel * 3, e * th, () => {
          path([[-e * 3, 0], [e * 4, 0], [tx + e * 3.4, -hN], [tx - e * 2.4, -hN]]); g.closePath(); fill('#14304a'); ink(LEAF, 0.9, 1); seg(e * 0.5, -4, tx + e * 0.5, -hN + 4, LEAF, 0.35, 0.6);
          at(tx, -hN, -e * th * 0.86 + Math.sin(now * 0.8 + n) * 0.03 * (1 - peel), () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(e * 14, -30 + n * 3, e * 50, -26 + n * 4); g.quadraticCurveTo(e * 26, -4 + n * 2, 0, 0); g.closePath(); fill('#17384c'); ink(LEAF, 0.9, 1); seg(0, 0, e * 46, -25 + n * 4, LEAF, 0.5, 0.7); for (let m = 1; m < 5; m++) seg(e * m * 9, -5.4 * m + n * 0.8 * m, e * (m * 9 + 4), -5.4 * m - 5 + n * 0.8 * m, LEAF, 0.35, 0.5); });
        });
      }
      me(318, gy + 12, now); sight(310, gy + 4, X + 6, gy - 50, GOLD, ramp(s, 5.6, 6.6), 0.7);
    },
    // 14：天黑、有雾、离得远，那根木桩上像是站着一个人（一点光加一圈虚线）。云散开月亮出来，雾退了：只是一根木桩
    post({ s, now }) {
      const gy = 204, clear = ramp(s, 2, 5.4), px = 244, a = 1 - clear;
      sky(0.35 + 0.65 * clear); moon(96, 50, clear); clouds(1 - 0.8 * clear, clear * 170); hills(gy - 2, L, R, 0.4); ground(gy);
      fade(0.3 + 0.7 * clear, () => { path([[px - 7, gy + 3], [px - 6, gy - 60], [px - 1, gy - 70], [px + 5, gy - 62], [px + 7, gy + 3]]); g.closePath(); fill('#1d2948'); ink(PALE, 0.95, 1.3); for (let m = 0; m < 3; m++) seg(px - 3 + m * 3, gy - 56 + m * 4, px - 4 + m * 3.4, gy - 4, PALE, 0.3, 0.6); seg(px + 6, gy - 40, px + 15, gy - 49, PALE, 0.95, 2.4); for (let m = 0; m < 3; m++) seg(px - 6.5, gy - 24 - m * 3, px + 6.5, gy - 26 - m * 3, FOOD, 0.8, 1); });
      glow(px, gy - 50, 30, 46, LAMP, 0.4 * a); pt(px, gy - 58, 4.2, LAMP, 0.85 * a, now); hollow(px, gy - 58, 11, LAMP, 0.25 + 0.65 * a);
      for (let n = 0; n < 11; n++) glow(L + n * 124 + Math.sin(now * 0.3 + n) * 12, gy - 34 + (n % 3) * 20, 130, 30, '120,130,170', 0.42 * a);
      const vx = 62, vy = gy + 16; sight(vx + 6, vy - 6, px - 12, gy - 54, LAMP, 1, 0.3 + 0.4 * clear, 14); ell(vx, vy + 9, 13, 3); fill('#1a2747'); pt(vx, vy, 4.4, LAMP, 1, now);
      for (let n = 0; n < 2; n++) ring(vx, vy, 9 + n * 5 + Math.sin(now * 5) * 1.2, RED, 0.5 * a * (1 - n * 0.4), 0.8);
    },
    // 15：一整块，分成四块，再分成十六块，越分越小、越散越开，最后和天上的星尘分不出来
    atoms({ s, now }) {
      const f = ramp(s, 0.5, 6.4) * 4, k = Math.min(3, Math.floor(f)), t = ease(cl(f - k)), X = 200, Y = 116, S = 92;
      sky(1); ground(246);
      const layer = (lv, a, grow) => { const n = 2 ** lv, sp = 1 + 0.2 * (lv + grow) + (lv >= 3 ? grow * 0.5 : 0), c = (S / n) * (1 - 0.3 * grow) * (lv ? 0.86 : 1); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = RND[(i * 16 + j) % 400], x = X + ((i + 0.5) / n - 0.5) * S * sp + (lv >= 3 ? (q[0] - 0.5) * 16 * grow : 0), y = Y + ((j + 0.5) / n - 0.5) * S * sp + (lv >= 3 ? (q[1] - 0.5) * 16 * grow : 0); if (c > 3.2) { g.beginPath(); g.rect(x - c / 2, y - c / 2, c, c); fill(`rgba(34,52,92,${a})`); ink(GOLD, 0.95 * a, lv ? 0.9 : 1.4); if (!lv) for (let m = 1; m < 4; m++) seg(x - c / 2 + 3, y - c / 2 + (c * m) / 4, x + c / 2 - 3, y - c / 2 + (c * m) / 4, GOLD, 0.2 * a, 0.5); } else mote(x, y, Math.max(0.5, c / 2), lv >= 4 ? LAMP : GOLD, a * (0.6 + 0.4 * q[2])); } };
      if (f >= 4) layer(4, 0.42, 1); else { layer(k, 1 - t, 1); layer(k + 1, t * (k === 3 ? 0.42 : 1), 0); if (k === 3) layer(4, 0.42 * 0, 0); }
      me(X, 228, now); sight(X, 218, X, Y + 66, GOLD, 1, 0.5, 0);
    },
    // 16：两个人面前摆着一样的饭。左边那个正高兴，饭香到他那里成了金色；右边那个伤心欲绝（红），同样的饭到他那里是灰的，半路就断了
    feast({ s, now }) {
      const gy = 198, serve = ramp(s, 0.4, 1.8), feel = ramp(s, 2, 4.8);
      land(gy); village(gy, now);
      for (const [e, lx, bx] of [[-1, 52, 138], [1, 348, 262]]) {
        ell(bx, gy + 24, 42, 9); fill('#14304a'); ink(LEAF, 0.85, 1); seg(bx - 37, gy + 24, bx + 37, gy + 24, LEAF, 0.3, 0.5);
        bowl(bx, gy + 8, 3.1, serve, FOOD); for (const dx of [-30, 29]) { ell(bx + dx, gy + 23, 5.4, 3); fill(`rgba(${FOOD},${0.9 * serve})`); }
        for (let m = 0; m < 3; m++) { path(curve(bx - 8 + m * 8, gy - 8, bx - 14 + m * 10, gy - 24, bx - 6 + m * 6 + Math.sin(now + m) * 2, gy - 40, 8)); ink(PALE, 0.45 * serve, 0.8); }
        const ly = gy + 4, P = curve(bx - e * 14, gy - 10, (bx + lx) / 2, gy - 78, lx - e * 7, ly - 8, 18);
        if (e < 0) { if (feel > 0.02) { path(part(P, feel)); ink(GOLD, 0.9, 1.5); } if (feel > 0.9) flowing(P, now, '255,240,196', 1, 2, 3, 0.4); glow(lx, ly, 22 + 20 * feel, 22 + 20 * feel, GOLD, 0.55 * feel); for (let m = 0; m < 7; m++) { const t = mod(now * 0.4 + m / 7, 1); mote(lx + Math.sin(m * 2.1) * 17, ly - 10 - t * 52, 1.7, GOLD, Math.sin(Math.PI * t)); } }
        else { if (feel > 0.02) dash([3, 4], () => { path(part(P, feel * 0.55)); ink(DULL, 0.95, 1.5); }); const [qx, qy] = P[Math.floor(feel * 0.55 * 17)]; for (let m = 0; m < 3; m++) mote(qx + m * 3, qy + mod(now * 14 + m * 9, 30), 1.3, DULL, 0.85 * feel); glow(lx, ly, 32, 32, RED, 0.75); for (let m = 0; m < 6; m++) { const t = mod(now * 0.35 + m / 6, 1); mote(lx + Math.sin(m * 2.3) * 16, ly + 5 + t * 22, 1.5, RED, Math.sin(Math.PI * t)); } }
        ell(lx, ly + 11, 15, 3.4); fill('#1a2747'); pt(lx, ly, 5.6, LAMP, e < 0 ? 1 : 0.7, now);
      }
    },
    // 17：两个圆（感官和对象）往一处靠。中间还有空隙，就没碰上；一点空隙都不留，就叠成了一个圆，分不出谁碰谁
    contact({ s, now }) {
      const k = 0.62 * ramp(s, 0.4, 2.4) + 0.38 * ramp(s, 3.8, 5.8), Y = 132, r = 40, r2 = 27, xl = lerp(96, 200, k), xr = lerp(316, 200, k), one = ramp(s, 5.2, 6.2), gap = xr - xl - r - r2;
      land(228);
            for (const [x, c, r] of [[xl, GOLD, 40], [xr, LAMP, lerp(27, 40, one)]]) { ell(x, Y, r, r); fill(`rgba(${c},0.14)`); ring(x, Y, r, c, 0.95 * (1 - 0.8 * one), 1.7); for (let m = -2; m <= 2; m++) { const h = Math.sqrt(r * r - (m * 11) ** 2) - 4; seg(x + m * 11, Y - h, x + m * 11, Y + h, c, 0.16 * (1 - one), 0.6); } }
      if (gap > 0.5 && gap < 60) { const a = cl((60 - gap) / 30); for (const x of [xl + r, xr - r2]) seg(x, Y - 20, x, Y + 20, RED, 0.9 * a, 1.2); for (const e of [-1, 1]) { seg(xl + r, Y + e * 20, xr - r2, Y + e * 20, RED, 0.5 * a, 0.7); } mote((xl + r + xr - r2) / 2 + Math.sin(now * 5) * gap * 0.32, Y, 1.8, RED, 0.95 * a); }
      glow(200, Y, 60 * one, 60 * one, WHITE, 0.35 * one); ring(200, Y, r, WHITE, one, 2.2);
      me(200, 222, now);
    },
    // 18：一根红绳（渴爱）从感受的人拴到那碗饭上。人只剩一圈虚线，饭也只剩虚线，两头都没有东西了，绳子断成几截掉在地上
    craving({ s, now }) {
      const gy = 212, gone = ramp(s, 0.8, 3), fall = ramp(s, 3.2, 5.8), fx = 100, fy = gy - 4, bx = 300;
      land(gy);
      ell(fx, fy + 9, 13, 3); fill('#1a2747'); pt(fx, fy, 4.6, LAMP, 1 - 0.9 * gone, now); hollow(fx, fy, 10, LAMP, 0.85 * gone);
      fade(1 - gone, () => { ell(bx, gy + 14, 30, 7); fill('#14304a'); ink(LEAF, 0.85, 0.9); bowl(bx, gy + 3, 2.3, 1, FOOD); });
      fade(gone, () => dash([2, 3.4], () => { g.beginPath(); g.ellipse(bx, gy + 3, 15.2, 12, 0, 0, Math.PI); g.closePath(); ink(AQUA, 0.8, 1.1); }));
      const P = curve(fx + 7, fy - 3, 200, gy - 96, bx - 13, gy, 28);
      if (fall <= 0) { glow(200, gy - 50, 110, 40, RED, 0.25); path(P); ink(ROPE, 0.95, 3.6); dash([3, 3], () => { path(P); ink(RED, 0.9, 1.3); }); }
      else for (let m = 0; m < 7; m++) { const [x0, y0] = P[m * 4], [x1, y1] = P[m * 4 + 4], q = ramp(fall, m * 0.05, 0.62 + m * 0.05), v = RND[m + 20], len = Math.hypot(x1 - x0, y1 - y0) / 2 - 2; at((x0 + x1) / 2 + (v[0] - 0.5) * 26 * q, lerp((y0 + y1) / 2, gy + 9 + v[1] * 12, q * q), Math.atan2(y1 - y0, x1 - x0) * (1 - q) + q * (v[2] - 0.5) * 0.9, () => { seg(-len, 0, len, 0, ROPE, 0.95, 3.4); dash([3, 3], () => seg(-len, 0, len, 0, RED, 0.9 - 0.4 * q, 1.2)); }); }
    },
    // 19：小金光去找心：屋里（身体里面）、罐子上（对象里）、两样之间、别的地方。每一处那个虚线圈都是空的
    where({ s, now }) {
      const gy = 212, f = ramp(s, 0.5, 6.2) * 4, cur = Math.min(3, Math.floor(f)), t = f >= 4 ? 1 : f - cur;
      land(gy); hut(92, gy + 2, 1.2, '120,132,170', now); jar(314, gy + 2, 58);
      const SP = [[92, gy - 12], [314, gy - 76], [208, gy - 14], [208, 64]], S0 = [150, 120];
      SP.forEach(([x, y], n) => { const a = n < cur || f >= 4 ? 0.75 : n === cur ? 0.4 + 0.6 * ramp(t, 0.3, 0.7) : 0.3; dash([3, 4], () => ring(x, y, 17, GOLD, a, 1.5)); if (n < cur || f >= 4) for (const e of [-1, 1]) seg(x - 5, y - 5 * e, x + 5, y + 5 * e, PALE, 0.5, 0.9); });
      const A = cur ? SP[cur - 1] : S0, B = SP[cur], u = ease(cl(t * 2)), x = lerp(A[0], B[0], u) - 27 + (cur ? 0 : 27 * (1 - u)), y = lerp(A[1], B[1], u) + 5 - Math.sin(Math.PI * u) * 16;
      if (u >= 1) sight(x + 5, y - 2, B[0] - 14, B[1], GOLD, 1, 0.8, 4);
      glow(x, y, 16, 16, GOLD, 0.5); pt(x, y, 5.4, GOLD, 1, now);
    },
    // 20：两块石板互相靠着才立得住（一块是认识，一块是对象；左边橙光是父亲，右边小蓝白光是儿子，一根线连着）。脚下一滑，两块一起倒平，两点光也只剩虚线圈
    lean({ s, now }) {
      const gy = 214, c = ramp(s, 1.3, 4.6), th = lerp(0.36, Math.PI / 2 - 0.04, c * c), Hh = 106, d = Hh * Math.sin(th), a = 1 - c;
      land(gy);
      const slab = (bx, ang, col) => at(bx, gy + 1, ang, () => { g.beginPath(); g.rect(-6, -Hh, 12, Hh); fill(WALL); ink(col, 0.95, 1.4); for (let m = 1; m < 7; m++) seg(-4, (-Hh * m) / 7, 4, (-Hh * m) / 7 - 3, col, 0.3, 0.6); });
      slab(200 - d, th, GOLD); slab(200 + d, -th, LAMP);
      if (c <= 0) for (const e of [-1, 1]) for (let m = 0; m < 2; m++) seg(200 + e * (4 + m * 4), gy - Hh * Math.cos(th) - 8 - m * 4, 200 + e * (9 + m * 5), gy - Hh * Math.cos(th) - 14 - m * 5, WHITE, 0.5 + 0.3 * Math.sin(now * 3), 0.8);
      if (c > 0 && c < 1) for (let m = 0; m < 6; m++) mote(200 + (m - 2.5) * 30, gy - 2 - RND[m][0] * 10 * c, 1.4, PALE, 0.6 * Math.sin(Math.PI * c));
      const fx = 52, fy = gy + 14, sx = 348, sy = gy + 16, top = gy - Hh * Math.cos(th) - 16;
      path(curve(fx + 5, fy - 6, 200, lerp(top - 40, top - 10, c), sx - 4, sy - 5, 22)); ink(ORA, 0.2 + 0.5 * a, 1);
      ell(fx, fy + 9, 14, 3.2); fill('#1a2747'); pt(fx, fy, 5, ORA, 0.15 + 0.85 * a, now); hollow(fx, fy, 10, ORA, 0.9 * c);
      ell(sx, sy + 8, 11, 2.6); fill('#1a2747'); pt(sx, sy, 3.2, LAMP, 0.15 + 0.85 * a, now); hollow(sx, sy, 7.5, LAMP, 0.9 * c);
    },
    // 21：水底三个不同的根（三种颜色），各长出各的：一个长出叶，一个长出茎和花，一个长出花苞。每个根后面还连着更早的根
    lotusGrow({ s, now }) {
      const wy = 190, leaf = ramp(s, 0.5, 2.6), stalk = ramp(s, 1.6, 3.8), bud = ramp(s, 2.8, 4.8), open = ramp(s, 4, 6);
      sky(1); hills(wy - 2, L, R, 0.45);
      g.fillStyle = '#0f1a38'; g.fillRect(L, wy, R - L, 400); seg(L, wy, R, wy, PALE, 0.7, 1.1);
      for (let n = 0; n < 40; n++) { const v = RND[n + 60], x = L + v[0] * (R - L), y = wy + 5 + v[1] * 34, w = 6 + v[2] * 16 + Math.sin(now + n) * 2; seg(x - w, y, x + w, y, PALE, 0.22, 0.6); }
      const C = [[150, wy + 38, LEAF], [204, wy + 42, AQUA], [258, wy + 38, PINK]];
      for (const [x, y, c] of C) { for (let m = 1; m < 4; m++) { const ex = x + (x - 204) * 0.3 * m - 4 * m, ey = y + m * 9; dash([2, 3], () => seg(x + (x - 204) * 0.3 * (m - 1) - 4 * (m - 1), y + (m - 1) * 9, ex, ey, c, 0.6 - m * 0.12, 0.9)); mote(ex, ey, 3 - m * 0.5, c, 0.75 - m * 0.15); } glow(x, y, 14, 12, c, 0.5); ell(x, y, 7, 4.6); fill(`rgba(${c},0.85)`); ink(c, 1, 1); }
      const PL = curve(150, wy + 34, 140, wy + 14, 128, wy - 1, 14); if (leaf > 0.02) { path(part(PL, leaf)); ink(LEAF, 0.9, 1.6); }
      { const q = ramp(leaf, 0.7, 1); if (q > 0.02) { g.beginPath(); g.ellipse(120, wy - 1, 40 * q, 9 * q, 0, 0.25, TAU - 0.12); g.lineTo(120, wy - 1); g.closePath(); fill('#14304a'); ink(LEAF, 0.95, 1.2); for (let m = 0; m < 7; m++) { const t = 0.5 + (m / 7) * (TAU - 0.9); seg(120, wy - 1, 120 + Math.cos(t) * 36 * q, wy - 1 + Math.sin(t) * 8 * q, LEAF, 0.4, 0.6); } } }
      const PS = curve(204, wy + 38, 192, wy - 30, 206, wy - 92, 20); if (stalk > 0.02) { path(part(PS, stalk)); ink(AQUA, 0.9, 2); for (let m = 3; m < Math.floor(stalk * 20); m += 3) seg(PS[m][0] - 2, PS[m][1], PS[m][0] + 2, PS[m][1] - 1, AQUA, 0.6, 0.7); }
      if (open > 0.02) { glow(206, wy - 104, 34 * open, 28 * open, PINK, 0.4 * open); lotus(206, wy - 92, 1.5 * open, PINK, '#3a2440'); for (let m = 0; m < 5; m++) mote(206 + (m - 2) * 3.4 * open, wy - 96 * 1 - 4 * open, 1.1 * open, GOLD, 0.95); }
      const PB = curve(258, wy + 34, 270, wy - 4, 276, wy - 44, 14); if (bud > 0.02) { path(part(PB, bud)); ink(PINK, 0.85, 1.5); if (bud > 0.9) { const q = ramp(bud, 0.9, 1); g.beginPath(); g.moveTo(276, wy - 44); g.quadraticCurveTo(276 - 9 * q, wy - 56, 277, wy - 44 - 24 * q); g.quadraticCurveTo(276 + 9 * q, wy - 56, 276, wy - 44); g.closePath(); fill('#3a2440'); ink(PINK, 0.95, 1.1); seg(276, wy - 45, 277, wy - 44 - 20 * q, PINK, 0.4, 0.6); } }
      if (leaf > 0.95) flowing(PL, now, LEAF, 1, 1.5, 2, 0.4); if (stalk > 0.95) flowing(PS, now, AQUA, 1, 1.6, 3, 0.35); if (bud > 0.95) flowing(PB, now, PINK, 1, 1.5, 2, 0.4);
    },
    // 22：高处一团白光（自在天，不画样子），一条线从它连到地里的种子，可是什么也没长。等水浇下来、条件齐了，芽才长；连着芽的是水和土，上面那条线断成了虚线
    lord({ s, now }) {
      const gy = 214, claim = ramp(s, 0.3, 1.4), pour = ramp(s, 2, 3.4), grow = ramp(s, 3.4, 6), cut = ramp(s, 3.2, 5.6), X = 222, jx = 128, jy = gy - 4;
      land(gy); village(gy, now);
      high(X, 50, 5, 1, now);
      dash(cut > 0.05 ? [3, 3 + cut * 9] : [], () => seg(X, 72, X, lerp(72, gy - 12 - 46 * grow, claim), WHITE, 0.85 * (1 - 0.72 * cut), 1.3));
      g.beginPath(); g.moveTo(X - 46, gy + 2); g.quadraticCurveTo(X, gy - 16, X + 46, gy + 2); g.closePath(); fill('#1a2444'); ink(FOOD, 0.4 + 0.5 * grow, 1.1); for (let m = 0; m < 6; m++) mote(X - 30 + m * 12, gy - 2 - (m % 2) * 3, 1.2, FOOD, 0.6);
      ell(X, gy - 6, 4.4, 2.8); fill(`rgba(${FOOD},0.95)`); ink(GOLD, 0.9, 0.8);
      at(jx, jy, pour * 1.12, () => jar(0, 0, 50));
      const mx = jx + Math.sin(1.12) * 50 + 4, my = jy - Math.cos(1.12) * 50 + 4; if (pour > 0.85) for (let m = 0; m < 7; m++) { const t = mod(now * 0.9 + m / 7, 1); mote(lerp(mx, X - 12, t), lerp(my, gy - 8, t * t), 1.7, AQUA, 0.95 * Math.sin(Math.PI * cl(t + 0.08))); }
      glow(X - 10, gy - 4, 26 * pour, 9 * pour, AQUA, 0.5 * pour);
      const PS = curve(X, gy - 8, X - 8, gy - 34, X, gy - 60, 16); if (grow > 0.02) { path(part(PS, grow)); ink(LEAF, 0.95, 2); const [tx, ty] = PS[Math.min(16, Math.floor(grow * 16))]; for (const e of [-1, 1]) { const q = ramp(grow, 0.45, 1); at(tx, ty, e * 0.85, () => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-5 * q, -11 * q, 0, -20 * q); g.quadraticCurveTo(5 * q, -11 * q, 0, 0); g.closePath(); fill('#14304a'); ink(LEAF, 0.95, 1); }); } }
      thread(mx - 4, my - 10, X - 4, gy - 30 - 20 * grow, grow, GOLD, 0.75, 1.1, 18); thread(X + 44, gy, X + 5, gy - 26 - 20 * grow, grow, GOLD, 0.75, 1.1, -6);
    },
    // 23：横杆上搭着一匹布。买布的那几枚钱挪过去买了一堆棉花籽；把棉花籽往横杆上一搭，穿不成，全掉在地上
    cotton({ s, now }) {
      const gy = 214, pay = ramp(s, 0.5, 2), lift = ramp(s, 2.4, 3.9), drop = ramp(s, 4.3, 5.8), ry = gy - 94;
      land(gy);
      for (const x of [92, 308]) { seg(x, gy + 3, x, ry - 8, PALE, 0.95, 3); seg(x - 9, gy + 3, x + 9, gy + 3, PALE, 0.9, 2); } seg(84, ry, 316, ry, PALE, 0.95, 2.8);
      { const pts = [[110, ry - 2], [182, ry - 2], [182, gy - 36]]; for (let m = 0; m < 6; m++) pts.push([176 - m * 12, gy - 36 + (m % 2 ? 0 : 5)]); pts.push([110, gy - 36]); path(pts); g.closePath(); fill('#3a2a4a'); ink(GOLD, 0.95, 1.2); for (let m = 1; m < 6; m++) seg(110 + m * 12, ry + 2, 110 + m * 12 + Math.sin(now * 0.8 + m) * 1.2, gy - 40, PINK, 0.35, 0.7); for (const y of [ry + 8, gy - 46]) seg(112, y, 180, y, GOLD, 0.7, 1); for (let m = 0; m < 8; m++) mote(116 + m * 8.6, gy - 50, 1.2, GOLD, 0.8); }
      for (let m = 0; m < 5; m++) { const q = ease(ramp(pay, m * 0.1, 0.6 + m * 0.1)), x = lerp(124 + m * 9, 196 + m * 9, q), y = gy + 14 - (m % 2) * 5 - Math.sin(Math.PI * q) * 12; ell(x, y, 4.4, 2.6); fill(`rgba(${GOLD},0.9)`); ink('255,236,180', 0.95, 0.8); }
      for (let m = 0; m < 30; m++) { const v = RND[m + 100], q1 = ease(ramp(lift, m * 0.012, 0.6 + m * 0.012)), q2 = ramp(drop, v[3] * 0.4, 0.6 + v[3] * 0.4) ** 2, x0 = 270 + (v[0] - 0.5) * 50, y0 = gy + 8 - v[1] * 12 * (1 - Math.abs(v[0] - 0.5) * 2), x1 = 208 + m * 3.1, y1 = ry - 4 - (m % 3) * 3, x2 = 206 + v[2] * 96, y2 = gy + 6 + v[1] * 18, x = lerp(lerp(x0, x1, q1), x2, q2), y = lerp(lerp(y0, y1, q1) - Math.sin(Math.PI * q1) * 14, y2, q2); ell(x, y, 2.9, 2, v[2] * 3); fill('#5a4a3a'); ink(FOOD, 0.9, 0.7); mote(x + 1.6, y - 1.4, 1.1, WHITE, 0.75); }
      for (const [x, h] of [[366, 44], [392, 34], [-40, 40], [470, 42]]) { seg(x, gy + 2, x, gy - h, LEAF, 0.8, 1.3); for (const [dx, dy] of [[-10, -h * 0.5], [9, -h * 0.72], [-2, -h]]) { seg(x, gy + dy + 6, x + dx, gy + dy, LEAF, 0.7, 0.9); glow(x + dx, gy + dy, 8, 8, WHITE, 0.4); for (let m = 0; m < 4; m++) mote(x + dx + Math.cos(m * 1.57) * 2.4, gy + dy + Math.sin(m * 1.57) * 2.4, 2.4, WHITE, 0.9); } }
    },
    // 24：席子旁边睡着一个人（橙光，暗）。梦里他是父亲，旁边的儿子（小蓝白光）灭成一圈，他周围起了红。然后整个梦淡下去：梦里本来就没有这个儿子
    dream({ s, now }) {
      const gy = 214, die = ramp(s, 1.4, 3), unreal = ramp(s, 4.2, 6.4), a = 1 - 0.66 * unreal, BX = 228, BY = 104;
      land(gy);
      path([[36, gy + 8], [122, gy + 8], [132, gy + 24], [26, gy + 24]]); g.closePath(); fill('#1c2748'); ink(PALE, 0.7, 0.9); for (let m = 1; m < 4; m++) seg(36 - m * 2.5, gy + 8 + m * 4, 122 + m * 2.5, gy + 8 + m * 4, PALE, 0.2, 0.5);
      const zx = 156, zy = gy + 14; ell(zx, zy + 8, 13, 3); fill('#1a2747'); pt(zx, zy, 4.4, ORA, 0.5 + 0.08 * Math.sin(now * 0.9), now); ring(zx, zy, 9 + 2 * Math.sin(now * 0.9), ORA, 0.3, 0.7);
      for (const [x, y, r] of [[166, gy - 8, 3.4], [176, gy - 26, 5.4], [186, gy - 46, 7.6]]) { ell(x, y, r, r); fill('rgba(20,30,62,0.8)'); ink(PALE, 0.7 * a, 0.9); }
      fade(a, () => {
        for (const [dx, dy, rx, ry] of [[0, 0, 100, 58], [-64, 18, 50, 38], [66, 16, 52, 40], [-30, -30, 56, 34], [36, -30, 58, 34]]) { ell(BX + dx, BY + dy, rx, ry); fill('#131d3e'); } dash([4, 4], () => { for (const [dx, dy, rx, ry, a0, a1] of [[-64, 18, 50, 38, 1.2, 4.4], [66, 16, 52, 40, -1.4, 1.9], [-30, -30, 56, 34, 3.2, 5.6], [36, -30, 58, 34, 3.9, 6.2], [0, 22, 92, 38, 0.5, 2.6]]) { ell(BX + dx, BY + dy, rx, ry, 0, a0, a1); ink(PALE, 0.8, 1.1); } });
        seg(BX - 96, BY + 40, BX + 100, BY + 40, PALE, 0.35, 0.7); hut(BX - 60, BY + 40, 0.52, ORA, now);
        const fx = BX + 6, fy = BY + 30, sx = BX + 52, sy = BY + 32;
        glow(fx, fy, 24, 22, RED, 0.7 * die); thread(fx, fy, sx, sy, 1, ORA, 0.7 * (1 - 0.75 * die), 1, 14);
        pt(fx, fy, 4.4, ORA, 1, now); pt(sx, sy, 3.2, LAMP, 1 - die, now); hollow(sx, sy, 6.5, LAMP, 0.95 * die);
      });
    },
    // 25：一面铜镜。莲花摆在镜子前，镜里就有影像；莲花挪开，镜里什么也没有
    mirror({ s, now }) {
      const gy = 214, away = ramp(s, 2.4, 5.2), ox = lerp(250, 342, away), MX = 136, MY = 118, r = 48;
      land(gy);
      path([[MX - 26, gy + 3], [MX + 26, gy + 3], [MX + 15, gy - 9], [MX - 15, gy - 9]]); g.closePath(); fill(WALL); ink(GOLD, 0.9, 1.1); seg(MX, MY + r, MX, gy - 9, GOLD, 0.95, 3.4); for (let m = 0; m < 3; m++) { ell(MX, MY + r + 8 + m * 9, 5, 2.2); fill('#3a2c22'); ink(GOLD, 0.9, 0.8); }
      ell(MX, MY, r, r); fill('#1b2a4e'); ink(GOLD, 0.95, 2.6); ring(MX, MY, r - 5, GOLD, 0.45, 0.8); for (let m = 0; m < 18; m++) mote(MX + Math.cos((m / 18) * TAU) * (r + 4), MY + Math.sin((m / 18) * TAU) * (r + 4), 1.3, GOLD, 0.9);
      g.save(); ell(MX, MY, r - 6, r - 6); g.clip();
      for (let m = 0; m < 4; m++) seg(MX - 50 + m * 16, MY + 40, MX - 10 + m * 16, MY - 44, WHITE, 0.1, 3);
      fade(0.8 * (1 - ramp(away, 0.25, 0.85)), () => vase(MX + 4 + (ox - 250) * 0.72, MY + 34, 0.74));
      g.restore();
      sight(ox - 16, gy - 44, MX + r + 2, MY + 8, PALE, 1, 0.4 * (1 - away), 6);
      vase(ox, gy + 2, 1);
    },
    // 26：亲人（橙）、讨厌的人（淡紫）、旁人（蓝白），中间牵着金线红线，脚边一堆得来的宝石。线、宝石、地都淡掉，每点光变成一样的白，和天上的星星混在一起
    skylike({ s, now }) {
      const k = ramp(s, 0.8, 5.6), gy = 196;
      sky(1); fade(1 - k, () => { hills(gy - 2, L, R, 0.45); ground(gy); });
      const P = [[70, 208, ORA], [128, 232, ORA], [196, 204, LAMP], [262, 230, VIO], [326, 206, VIO], [214, 244, LAMP], [-70, 222, LAMP], [-190, 210, ORA], [450, 224, LAMP], [570, 212, VIO], [690, 228, ORA]].map(([x, y, c], n) => [x, y - k * (40 + RND[n][0] * 110), c]);
      for (const [i, j, c] of [[0, 1, GOLD], [1, 2, GOLD], [0, 2, GOLD], [2, 3, RED], [2, 4, RED], [5, 3, RED], [5, 1, GOLD], [6, 7, GOLD], [8, 9, RED], [9, 10, RED]]) thread(P[i][0], P[i][1], P[j][0], P[j][1], 1, c, 0.8 * (1 - k), 1.2, 12);
      fade(1 - k, () => { for (const [dx, dy, c] of [[0, 0, AQUA], [9, 2, PINK], [4, -7, GOLD], [-8, 3, LEAF]]) jewel(232 + dx * 1.7, 212 + dy * 1.7, 8, c, 1); });
      P.forEach(([x, y, c], n) => { fade(1 - k, () => { ell(x, y + 9, 13, 3); fill('#1a2747'); }); mix(x, y, lerp(4.6, 3.2, k), c, WHITE, k, 1, now + n); hollow(x, y, 9, WHITE, 0.6 * k); if (k > 0.4) { const q = 6 * (k - 0.4) * (0.8 + 0.2 * Math.sin(now + n)); seg(x - q, y, x + q, y, LAMP, 0.5 * k, 0.5); seg(x, y - q, x, y + q, LAMP, 0.5 * k, 0.5); } });
    },
    // 27：一级级高台（好的去处，有屋有树），每一级的尽头都是悬崖。人一个接一个走到边上掉下去，底下是红色的苦海
    cliffs({ s, now }) {
      const deep = ramp(s, 0.3, 2.6);
      sky(0.9); glow(200, 268, 640, 90, RED, 0.3 + 0.25 * deep);
      for (let k = 0; k < 3; k++) { const pts = []; for (let x = L; x <= R; x += 12) pts.push([x, 236 + k * 13 + Math.sin(x * 0.03 + now * (1 + k * 0.3) + k * 2) * 4]); path(pts); g.lineTo(R, 400); g.lineTo(L, 400); g.closePath(); fill(`rgba(58,18,26,${0.5 + k * 0.15})`); path(pts); ink(RED, 0.8 - k * 0.18, 1.1); }
      const LED = [[L, 146, 112], [198, 286, 146], [338, 436, 180], [492, R, 150]];
      LED.forEach(([x0, x1, y], j) => {
        path([[x0, y], [x1, y], [x1 - 9, y + 34], [x1 - 3, 400], [x0 + 3, 400], [x0 + 9, y + 34]]); g.closePath(); fill(LAND); ink(PALE, 0.8, 1.1);
        for (let m = 0; m < 6; m++) { seg(x1 - 2 - m * 1.4, y + 4 + m * 9, x1 - 12 - m * 1.2, y + 14 + m * 9, PALE, 0.3, 0.6); if (x0 > L) seg(x0 + 2 + m * 1.4, y + 4 + m * 9, x0 + 12 + m * 1.2, y + 14 + m * 9, PALE, 0.3, 0.6); }
        if (j === 0) { hut(40, y + 1, 0.62, ORA, now); palm(86, y, 30); palm(-120, y, 34); hut(-230, y + 1, 0.62, ORA, now + 1); } if (j === 1) palm(222, y, 26); if (j === 3) { hut(600, y + 1, 0.62, ORA, now + 2); palm(540, y, 30); }
        for (let n = 0; n < 4; n++) { const t = mod(now * 0.075 + n / 4 + j * 0.17, 1), u = cl(t / 0.5), v = cl((t - 0.5) / 0.5), far = j === 3; let x = lerp(Math.max(x0 + 8, x1 - 150), x1 + 1, u), y1 = y - 7 - Math.abs(Math.sin(now * 4 + n * 2 + j)) * 1.6 * (v > 0 ? 0 : 1); if (far) x = lerp(x0 + 20, x0 + 260, t); else if (v > 0) { x += 6 + v * 16; y1 += v * v * (250 - y); for (let m = 1; m < 6; m++) { const w = Math.max(0, v - m * 0.045); mote(x1 + 7 + w * 16, y - 7 + w * w * (250 - y), 2.6 - m * 0.3, RED, 0.6 - m * 0.09); } } mix(x, y1, 4.2, LAMP, RED, far ? 0 : Math.min(1, v * 2.5), far ? Math.sin(Math.PI * t) : Math.min(1, u * 6) * (1 - 0.4 * v), now + n); if (!far && v > 0.85) ring(x, 240, (v - 0.85) * 70, RED, 0.7 * (1 - v) * 6, 0.9); }
      });
    },
    // 28：左边一池水，右边一堆火。那个人从水里出来走进火里，回水里洗一洗，又走进火里
    bath({ s, now }) {
      const gy = 208, PX = 92, FX = 300, u = ramp(s, 1, 2.3) - ramp(s, 3.1, 4.3) + ramp(s, 4.9, 6.1), x = lerp(PX, FX, u), y = gy - 4 - Math.sin(Math.PI * u) * 92 - 22 * ramp(u, 0.8, 1);
      land(gy);
      ell(PX, gy + 14, 70, 15); fill('#122a4a'); ink(AQUA, 0.85, 1.2); for (let m = 0; m < 3; m++) { ell(PX, gy + 14, 16 + m * 16 + Math.sin(now * 1.4 + m) * 2, 3.4 + m * 3.4); ink(AQUA, 0.4 - m * 0.08, 0.7); }
      for (const [dx, h] of [[-66, 26], [-58, 34], [-74, 20], [62, 28], [70, 20]]) { path(curve(PX + dx, gy + 10, PX + dx + 2, gy + 10 - h * 0.6, PX + dx + 5 + Math.sin(now + dx) * 1.5, gy + 10 - h, 8)); ink(LEAF, 0.8, 1.1); }
      const P = curve(PX, gy - 8, 196, gy - 196, FX, gy - 30, 30); dash([2, 5], () => { path(P); ink(PALE, 0.4, 0.9); });
      glow(FX, gy - 24, 104, 92, RED, 0.5); for (const [a0, a1] of [[-44, 40], [-36, 34]]) seg(FX + a0, gy + (a0 < -40 ? 18 : 10), FX + a1, gy + (a0 < -40 ? 10 : 18), FOOD, 0.9, 3.4);
      for (let m = 0; m < 5; m++) flame(FX - 36 + m * 18, gy + 10, 11, 58 + 14 * Math.sin(now * 2 + m), m % 2 ? SAFF : RED, 0.9, now, m);
      for (let m = 0; m < 4; m++) flame(FX - 27 + m * 18, gy + 16, 9, 30 + 8 * Math.sin(now * 2.6 + m), m % 2 ? RED : SAFF, 0.85, now, m + 5);
      const hot = ramp(u, 0.7, 1); glow(x, y, 20, 20, RED, 0.8 * hot); mix(x, y, 4.8, LAMP, '255,170,150', hot, 1, now); ring(x, y, 9.5, WHITE, 0.75 * hot, 1.1);
      if (u < 0.6) for (let m = 0; m < 4; m++) { const t = mod(now * 1.3 + m / 4, 1); mote(x - 5 + m * 3.4, y + 6 + t * 18, 1.3, AQUA, (1 - t) * (1 - u / 0.6)); }
    },
    // 29：众生在一片火里。寂天的小金光在土坡上，他的福德一道道升上去聚成金色的云，雨落下来，火小了，人身上的红退了
    rain({ s, now }) {
      const gy = 200, cloud = ramp(s, 0.4, 2.8), wet = ramp(s, 2.8, 6.8);
      land(gy);
      g.beginPath(); g.moveTo(-44, gy + 1); g.quadraticCurveTo(34, gy - 44, 112, gy + 1); g.closePath(); fill(LAND); ink(PALE, 0.8, 1.1); for (let m = 1; m < 4; m++) { g.beginPath(); g.moveTo(-44 + m * 16, gy + 1); g.quadraticCurveTo(34, gy - 44 + m * 13, 112 - m * 16, gy + 1); ink(PALE, 0.18, 0.5); }
      for (let m = 0; m < 5; m++) { const P = curve(36, gy - 34, 60 + m * 36, 120, 120 + m * 44, 66, 18); if (cloud > 0.02) { path(part(P, cloud)); ink(GOLD, 0.5, 0.9); } if (cloud > 0.9) flowing(P, now, '255,240,196', 1, 1.4, 2, 0.3, m * 0.2); }
      glow(210, 52, 260 * cloud, 50 * cloud, GOLD, 0.34 * cloud);
      for (let n = 0; n < 15; n++) { const v = RND[n + 200], x = -250 + n * 66 + v[0] * 20, y = 44 + v[1] * 22, r = (30 + v[2] * 16) * cloud * (x > 60 && x < 360 ? 1 : 0.8); if (r < 1) continue; for (const [dx, dy, q] of [[-r * 0.9, 6, 0.6], [r * 0.9, 7, 0.55], [0, 0, 0.9]]) { ell(x + dx, y + dy, r * q, r * q * 0.56); fill('#2c2a34'); for (let m = 0; m < 3; m++) { ell(x + dx, y + dy + m * 1.6, r * q * (1 - m * 0.2), r * q * 0.56 * (1 - m * 0.2), 0, Math.PI * 1.05, Math.PI * 1.95); ink(GOLD, m ? 0.3 : 0.85, m ? 0.6 : 1.1); } } }
      if (wet > 0.01) for (let m = 0; m < 90; m++) { const v = RND[m + 240], t = mod(now * 0.8 + v[0], 1), x = -240 + v[1] * 900, y = 76 + t * (gy - 60 + v[2] * 30); seg(x, y, x - 1.6, y + 8, GOLD, 0.75 * Math.min(1, wet * 2.5) * Math.sin(Math.PI * t), 1); }
      for (let n = 0; n < 34; n++) { const v = RND[n + 330], x = 130 + (n - 8) * 26 + v[0] * 14, y = gy + 10 + v[1] * 28, h = (22 + v[2] * 14) * (1 - 0.82 * wet); glow(x, y - 6, 20, 18, RED, 0.5 * (1 - 0.8 * wet)); flame(x - 5, y + 4, 5.4, h, n % 2 ? RED : SAFF, 0.9, now, n); flame(x + 6, y + 5, 4.6, h * 0.8, RED, 0.9, now, n + 3); mix(x, y - 2, 3, RED, LAMP, 0.25 + 0.75 * wet, 1, now + n); }
      me(34, gy - 38, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
