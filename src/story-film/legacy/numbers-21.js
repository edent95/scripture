// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《民数记》第 21 章故事版的画面：何珥玛的仗，绕远路发怨言，火蛇和铜蛇，井边的歌，打败西宏和噩。
// 摩西 金加一根杖，以色列人 蓝白；亚拉得王、西宏、噩和他们的人 暗红，王大一点，金额带另放在地上，噩最大；摩押人 青 MOAB。火蛇 暗红褐，铜蛇 亮铜。死 = 光灭了只剩一圈。上帝没有样子，只有光。
//
// ── 第 22–27 章也用的零件：import { roadProps }；const Q = roadProps(K);  // 连同 numbers-20 的 landProps(K) 全部 ──
//   Q.town(x, y, k, { c, l, lit, fall, now, burn })  泥砖矮城，平顶，(x, y) 城墙脚下中间，约 180 宽；fall 0–1 塌掉；burn 0–1 起火
//   Q.viper(x, y, k, now, dir, c)  地上爬的蛇，头朝右；Q.brazen(x, y, k, shine)  挂在杆子上的铜蛇，(x, y) 杆脚
//   Q.march(P, q, n, { c, r, gap, wide, seed })  一队人沿着路 P(t) 走；Q.river(pts, w, now)  从高处看的一条河
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { CORE, MUD, RED, SAND, STRAW, WOOD } from './exodus-1.js';
import { landProps } from './numbers-20.js';

export const MOAB = '120,206,200';
const COPPER = '236,150,84', WET = '150,206,255';
const RND = (() => { const r = seeded(2121); return Array.from({ length: 1200 }, () => r()); })();

export function roadProps(K) {
  const { g, at, ell, fill, ink, path, seg } = K, P = landProps(K), { fade, glow, shape, spark, tongue } = P;
  const block = (x, y, w, h, c, l, a = 1) => { path([[x, y], [x + 0.6, y - h], [x + w - 0.4, y - h - 0.6], [x + w, y]]); g.closePath(); fill(c); ink(l, a, 1.2); };
  const town = (x, y, k, { c = '#4a3a42', l = SAND, lit = 1, fall = 0, now = 0, burn = 0 } = {}) => at(x, y, 0, () => { g.scale(k, k);
    const drop = (n) => cl(fall * 1.7 - RND[n + 30] * 0.7), up = (n) => 1 - 0.86 * drop(n);
    for (const [a, w, h, n] of [[-78, 40, 41, 0], [-33, 27, 51, 1], [-2, 44, 39, 2], [52, 31, 46, 4]]) { const H = h * up(n); block(a, 0, w, H, c, l, 0.8); if (H > 36 && n !== 2) { path([[a + 5, -H + 13], [a + 5, -H + 7], [a + 10, -H + 7], [a + 10, -H + 13]]); g.closePath(); fill(lit ? `rgba(255,206,136,${lit * (1 - fall)})` : '#141022'); ink(l, 0.6, 0.7); } }
    for (let n = 0; n < 9; n++) { const a = -90 + n * 20, tall = n === 0 || n === 8 || n === 3 || n === 5, H = ((tall ? 33 : 25) + RND[n + 170] * 4) * up(n + 9); if (n === 4) { block(a, 0, 20, H, '#1a1426', l); if (fall < 0.4) { block(a + 1, 0, 8.6, H - 6, '#4a3222', WOOD); block(a + 10.4, 0, 8.6, H - 6, '#4a3222', WOOD); } continue; } block(a, 0, 20, H, c, l); for (let r = 7; r < H - 2; r += 7) { seg(a + 1, -r, a + 19, -r, MUD, 0.6, 0.7); for (let m = 0; m < 2; m++) seg(a + 5 + m * 9 + ((r / 7) % 2) * 4, -r, a + 5 + m * 9 + ((r / 7) % 2) * 4, -r + 6, MUD, 0.5, 0.6); } }
    if (fall > 0.2) for (let n = 0; n < 34; n++) { const a = cl((fall - 0.2) * 2 - RND[n] * 0.5), bx = -98 + RND[n + 60] * 196, by = lerp(-30, 5 - RND[n + 100] * 9, a * a); if (!a) continue; at(bx, by, RND[n + 140] * 2, () => block(-4, 3, 8, 5, c, l, 0.8)); }
    if (burn > 0) { glow(0, -30, 130, 0.6 * burn, '255,150,80'); for (let n = 0; n < 9; n++) tongue(-72 + n * 18, -(16 + RND[n + 20] * 22) * (1 - 0.5 * fall), (30 + RND[n + 40] * 26) * burn, 11, now * 3 + n * 2, burn); } });
  const viper = (x, y, k, now, dir = 1, c = '#8a3e2e') => at(x, y, 0, () => { g.scale(k * dir, k); const f = (u) => Math.sin(u * 0.16 - now * 2.4) * 6 * (0.4 + 0.6 * cl((34 - u) / 40)), pts = Array.from({ length: 32 }, (_, n) => [-60 + n * 3, f(-60 + n * 3)]); for (let n = 1; n < 32; n++) { const w = 2 + Math.min(n, 12) * 0.42; seg(...pts[n - 1], ...pts[n], '250,176,120', 1, w + 2); } for (let n = 1; n < 32; n++) { const w = 2 + Math.min(n, 12) * 0.42; seg(...pts[n - 1], ...pts[n], '122,52,40', 1, w); } for (let n = 4; n < 31; n += 3) { const [a, b] = pts[n]; path([[a - 2, b], [a, b - 1.8], [a + 2, b], [a, b + 1.8]]); g.closePath(); fill('#e0a060'); } const e = f(33); shape([[31, e - 2.6], [36, e - 6, 43, e - 3], [47, e, 43, e + 3], [36, e + 6, 31, e + 2.6]]); g.closePath(); fill(c); ink('250,176,120', 1, 1.1); seg(46, e, 52, e - 1.6, '255,140,110', 1, 0.9); seg(46, e, 52, e + 1.6, '255,140,110', 1, 0.9); });
  // 铜蛇：尾巴细，身子一弯一弯搭过树杈，头昂起来朝右
  const SPINE = (() => { const p = [[-26, -52], [-31, -62], [-23, -71], [-25, -82], [-32, -94], [-22, -108], [-8, -103], [-2, -92], [8, -85], [18, -95], [15, -109], [18, -122], [30, -127]], A = (j) => p[Math.max(0, Math.min(p.length - 1, j))], out = []; for (let n = 0; n <= 72; n++) { const m = (n / 72) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(m)), f = m - i; out.push([0, 1].map((d) => { const [a, b, c, e] = [A(i - 1)[d], A(i)[d], A(i + 1)[d], A(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - e) * f * f + (3 * b - a - 3 * c + e) * f ** 3); })); } return out; })();
  const brazen = (x, y, k, shine = 0) => at(x, y, 0, () => { g.scale(k, k); if (shine > 0) { glow(0, -92, 92, 0.75 * shine, '255,196,120'); glow(0, -92, 44, 0.45 * shine, CORE); }
    const pole = (c, w) => { shape([[-3, 0], [1, -46, 0, -84]]); ink(c, 1, w); shape([[0, -80], [-6, -92, -20, -102]]); ink(c, 1, w * 0.8); shape([[0, -80], [6, -88, 15, -100]]); ink(c, 1, w * 0.8); }; pole('34,24,30', 7.6); pole('124,92,74', 5); shape([[-4, -4], [0, -46, -1, -80]]); ink('176,140,110', 0.7, 1);
    const w = (n) => 1.4 + 6 * Math.min(1, n / 34) - (n > 60 ? (n - 60) * 0.12 : 0); for (const [c, d] of [['58,28,20', 2.6], ['190,104,50', 0]]) for (let n = 1; n <= 72; n++) seg(...SPINE[n - 1], ...SPINE[n], c, 1, w(n) + d);
    for (let n = 3; n < 70; n += 2) { const [a, b] = SPINE[n - 1], [c, d] = SPINE[n + 1], l = Math.hypot(c - a, d - b) || 1, u = -(d - b) / l, v = (c - a) / l, [X, Y] = SPINE[n], z = w(n) * 0.4; seg(X - u * z, Y - v * z, X + u * z, Y + v * z, n % 4 === 3 ? '255,220,160' : '112,56,30', 0.95, 0.9); }
    shape([[26, -131], [34, -137, 43, -131], [50, -126, 42, -122], [34, -118, 27, -123]]); g.closePath(); fill('#c8743a'); ink('255,222,164', 1, 1.2); shape([[34, -124], [41, -124, 46, -126.6]]); ink('90,44,26', 1, 0.9); seg(48, -126, 55, -128, '255,206,150', 1, 1); seg(48, -126, 55, -123.6, '255,206,150', 1, 1); });
  const march = (W, q, n, { c = LAMP, r = 3.2, gap = 0.01, wide = 12, seed = 0, a = 1 } = {}) => { for (let m = 0; m < n; m++) { const t = q - m * gap; if (t < 0) continue; const [x, y] = W(Math.min(1, t)); spark(x + (RND[m + seed] - 0.5) * wide * 1.6, y + (RND[m + seed + 200] - 0.5) * wide, r, c, a); } };
  const river = (pts, w, now) => { shape(pts); ink(SAND, 0.8, w + 3); shape(pts); ink('42,92,146', 1, w); g.save(); g.setLineDash([12, 20]); g.lineDashOffset = -now * 12; shape(pts); ink(WET, 0.8, 1.3); g.restore(); };
  return { ...P, brazen, march, river, town, viper };
}

export const BEATS = [
  ['亚拉得王听说', 'arad', 7.5], ['以色列向耶和华许愿', 'vow', 7], ['把迦南人和他们的城毁灭净尽', 'hormah', 7.5],
  ['绕一大圈', 'around', 8], ['说上帝和摩西的坏话', 'gripe', 7],
  ['耶和华就打发火蛇', 'snakes', 7.5], ['百姓来见摩西', 'pray', 7.5], ['你造一条火蛇', 'order', 7], ['摩西就造了一条铜蛇', 'made', 8], ['蛇咬了谁', 'look', 8],
  ['先在阿伯扎营', 'camps', 8], ['然后过了亚嫩河', 'arnon', 7.5],
  ['他们到了比珥', 'beer', 7], ['以色列唱起歌来', 'song', 7.5], ['歌里说', 'dig', 7.5], ['又走过几站', 'pisgah', 7.5],
  ['以色列派使者去见亚摩利人的王西宏', 'ask', 7.5], ['西宏不让他们过', 'jahaz', 7.5], ['用刀杀败了他', 'won', 8], ['他们住进了亚摩利人的城', 'heshbon', 7.5],
  ['那场旧仗有人编成诗来唱', 'fire', 7.5], ['你有祸了', 'exile', 7.5],
  ['摩西派人去侦察雅谢', 'jazer', 7.5], ['他们转身往巴珊走', 'og', 7.5], ['他们击杀了噩', 'bashan', 8],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, dawn, ell, fill, g, ink, light, path, seg, sky } = K, Q = roadProps(K), { blade, brazen, circlet, donkey, earth, fade, far, folk, fire, glow, land, longTent, march, mass, mount, moses, one, plant, pool, pot, prints, river, rock: stone, shape, shrub, spark, spears, spent, town, up, viper, well, words } = Q;
  const rock = (x, y, k) => stone(x, y, 26 * k, 17 * k);
  const crags = (y, n = 5, seed = 0, c = '#26253f') => { for (let m = 0; m < n; m++) mount(L + ((m + 0.5 + (RND[m + seed] - 0.5) * 0.5) / n) * (R - L), y + 2, 90 + RND[m + seed + 9] * 60, 34 + RND[m + seed + 18] * 34, c); };
  const blue = (x, y, n, a = 1) => spears(x, y, 150, n, 0, LAMP, a, 0.12);
  const king = (x, y, r, now, a = 1) => { one(x, y, RED, r, a, now); if (a > 0.5) circlet(x + 34, y + 20, 1.1); };
  const sands = (y0, y1, n = 7) => { for (let m = 0; m < n; m++) shrub(L + RND[m + 400] * (R - L), lerp(y0, y1, RND[m + 440]), 0.7 + RND[m + 480] * 0.5); };
  return {
    arad: ({ s, now }) => {
      // 从矮城里冲出一队矛，截住长队，带走几个人
      const q = ramp(s, 0, 2.8), b = ramp(s, 3, 6.8); land(122, 0.45); town(330, 162, 0.72, { now }); mass(110, 222, 110, 26, 60, { seed: 20 }); moses(60, 214, 1.7); spears(lerp(lerp(310, 206, q), 290, b), lerp(lerp(186, 222, q), 200, b), 110, 9, now, RED, 1, -0.14 + 0.28 * b); if (s < 0.1) return; for (let n = 0; n < 6; n++) { const x0 = 168 + RND[n + 903] * 46, y0 = 204 + RND[n + 913] * 34, x1 = 282 + RND[n + 903] * 58, y1 = 204 + RND[n + 913] * 34; light(lerp(x0, x1, b), lerp(y0, y1, b), 4.6, LAMP, 1); }
    },
    vow: ({ s, now }) => {
      // 全体的话往上升，天上亮起来
      const a = ramp(s, 0.6, 5.6); sky(1); dawn(0.12); glow(200, 30, 210, 0.62 * a, CORE); far(140, 0.5); town(300, 160, 0.42, { now, lit: 0.9 }); town(80, 158, 0.34, { now, lit: 0.9 }); earth(160, '#28223a', SAND, 0.5); mass(200, 232, 170, 26, 100, { r: 3.6, seed: 60 }); for (let n = 0; n < 44; n++) { const t = (now * 0.15 + RND[n]) % 1; ell(200 + (RND[n + 20] - 0.5) * lerp(300, 120, t), lerp(224, 36, t), 2, 2); fill(`rgba(${LAMP},${cl(s / 2) * Math.sin(Math.PI * t)})`); }
    },
    hormah: ({ s, now }) => {
      // 一座座城塌成废墟，窗里的灯灭了
      const f = ramp(s, 0.8, 5.6); land(120, 0.4); town(70, 160, 0.6, { fall: ramp(s, 0.4, 4), now }); town(262, 206, 1.05, { fall: f, now }); town(440, 166, 0.66, { fall: ramp(s, 1.4, 6), now }); for (let n = 0; n < 34; n++) { const t = (now * 0.12 + RND[n]) % 1; ell(160 + RND[n + 50] * 220 + t * 20, 206 - t * 100, 5 + t * 9, 3 + t * 6); fill(`rgba(150,130,130,${0.2 * f * (1 - t)})`); } mass(110, 246, 110, 14, 50, { seed: 90 });
    },
    around: ({ s, now }) => {
      // 从高处看：直的路被红山挡住，长队只好往南绕一大圈
      const q = ramp(s, 0, 7); sky(0.2); g.fillStyle = '#3a2f3c'; g.fillRect(L, -300, R - L, 1000); for (let n = 0; n < 60; n++) { const x = L + RND[n + 500] * (R - L), y = RND[n + 580] * 300; path([[x, y], [x + 16, y + 4], [x + 36, y + 1]]); ink(SAND, 0.2, 1); } for (const [x, y, w, h] of [[150, 104, 70, 46], [240, 112, 80, 60], [320, 104, 66, 48], [190, 146, 76, 52], [284, 154, 84, 58], [236, 188, 64, 40]]) mount(x, y, w, h, '#5a3238'); mount(66, 84, 60, 48, '#332c46'); shape([[L, 262], [-100, 250, 40, 268], [130, 282, 160, 330]]); g.lineTo(L, 700); g.closePath(); fill('#24507e'); ink(WET, 0.9, 1.4); const W = (t) => { const p = [[62, 100], [40, 168], [96, 232], [220, 250], [330, 222], [372, 140], [366, 74]], m = cl(t) * 6, i = Math.min(5, Math.floor(m)), f = m - i, A = (j) => p[Math.max(0, Math.min(6, j))]; return [0, 1].map((d) => { const [a, b, c, e] = [A(i - 1)[d], A(i)[d], A(i + 1)[d], A(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - e) * f * f + (3 * b - a - 3 * c + e) * f ** 3); }); }; path(Array.from({ length: 60 }, (_, n) => W(n / 59))); ink(SAND, 0.35, 2); march(W, 0.08 + q * 0.92, 90, { gap: 0.0045, wide: 9, r: 2.8 }); const [mx, my] = W(0.08 + q * 0.92); moses(mx, my, 1.2);
    },
    gripe: ({ s, now }) => {
      // 地上白白一层吃食，罐子空着；怨言朝天、也朝摩西涌
      const a = ramp(s, 0.4, 3.4); land(118, 0.5); crags(122, 6, 3); for (let n = 0; n < 150; n++) { const x = 10 + RND[n + 200] * 380, y = 196 + RND[n + 360] * 80; ell(x, y, 1.7, 1.2); fill(`rgba(236,236,220,${0.85})`); } mass(140, 228, 110, 24, 80, { r: 3.6, seed: 130 }); moses(326, 216, 2); at(236, 268, 1.45, () => pot(0, 0, 34, 1)); for (let n = 0; n < 70; n++) { const t = (now * 0.32 + RND[n]) % 1, to = n % 3 ? [312, 208 + RND[n + 9] * 20] : [120 + RND[n + 40] * 190, 40]; const x0 = 60 + RND[n + 100] * 170; ell(lerp(x0, to[0], t), lerp(214, to[1], t) - Math.sin(Math.PI * t) * 26, 2.1, 2.1); fill(`rgba(255,150,110,${a * Math.sin(Math.PI * t)})`); }
    },
    snakes: ({ s, now }) => {
      // 蛇从石缝里爬进营地；挨着的光一点点灭了
      const q = ramp(s, 0, 5); land(116, 0.4); for (const [x, y, k] of [[60, 160, 0.72], [184, 150, 0.64], [320, 160, 0.72], [-60, 170, 0.8], [450, 166, 0.76]]) longTent(x, y, k, 0.5, 1); const S = [[-40, 116, 206, 1, 1], [430, 292, 196, -1, 0.95], [-90, 70, 252, 1, 1.15], [470, 330, 246, -1, 1.1], [200, 208, 268, 1, 1], [700, 520, 210, -1, 1], [-300, -140, 220, 1, 1]]; for (let n = 0; n < 46; n++) { const x = 20 + RND[n + 610] * 360, y = 184 + RND[n + 660] * 80, d = ramp(s, 1.6 + RND[n] * 3.6, 2.4 + RND[n] * 3.6), dies = n % 5 < 2; const k = dies ? d : 0; if (k < 1) spark(x, y, 4, LAMP, 1 - k); if (k > 0) spent(x, y, 4, k); } for (const [x0, x1, y, d, k] of S) viper(lerp(x0, x1, q), y, k, now, d);
    },
    pray: ({ s, now }) => {
      // 百姓低低地聚到摩西面前；他的祷告升上去
      const q = ramp(s, 0, 2.6), a = ramp(s, 2.8, 6); sky(1); dawn(0.12); glow(290, 30, 170, 0.6 * a, CORE); far(120, 0.5); earth(124, '#28223a', SAND, 0.5); mass(lerp(60, 130, q), lerp(226, 240, q), 100, 20, 70, { r: 3.6, seed: 170, a: 0.9 }); moses(290, 222, 2); viper(330, 268, 0.8, now, 1); viper(20, 188, 0.7, now, 1); for (let n = 0; n < 26; n++) { const t = (now * 0.2 + RND[n]) % 1; ell(290 + Math.sin(t * 5 + n) * 14, lerp(208, 36, t), 2.1, 2.1); fill(`rgba(${GOLD},${a * Math.sin(Math.PI * t)})`); }
    },
    order: ({ s, now }) => {
      // 光里浮出要造的样子：一根杆，一条蛇
      const a = ramp(s, 1, 5.4); sky(1); dawn(0.1); glow(226, 100, 190, 0.35 + 0.3 * a, CORE); far(150, 0.5); earth(154, '#241f34', SAND, 0.5); fade(0.16 + 0.5 * a, () => brazen(236, 206, 1.15, 0)); moses(94, 232, 2.1); for (let n = 0; n < 30; n++) { const t = (now * 0.13 + RND[n]) % 1; ell(236 + (RND[n + 40] - 0.5) * 130, lerp(6, 200, t), 1.9, 1.9); fill(`rgba(${CORE},${Math.sin(Math.PI * t)})`); }
    },
    made: ({ s, now }) => {
      // 炉火旁锤出铜蛇，再连杆一起竖起来
      const b = ramp(s, 3.4, 6.4); land(126, 0.28); const h = Math.max(0, Math.sin((40 * cl(s / 40)) * 5)) * (s < 3.2 ? 1 : 0); fire(78, 236, 1.1, now, 1 - 0.4 * b); for (let n = 0; n < 9; n++) rock(44 + n * 9, 244 + Math.sin(n) * 3, 0.32); at(lerp(150, 236, b), lerp(246, 244, b), lerp(1.45, 0, b), () => brazen(0, 0, 1.35, 0.25 + 0.6 * b)); if (s < 3.4) { at(268, 208, -0.7 * h, () => { seg(0, 0, 34, -22, WOOD, 1, 4); path([[-8, -6], [4, -10], [9, 1], [-3, 6]]); g.closePath(); fill('#6a6478'); ink('220,214,230', 1, 1.2); }); if (h > 0.9 || Math.sin((40 * cl(s / 40)) * 5) < -0.6) for (let n = 0; n < 8; n++) { const t = (now * 2 + RND[n]) % 1; ell(262 + (RND[n + 7] - 0.5) * 80 * t, 224 - t * 40 * RND[n + 17], 1.7, 1.7); fill(`rgba(255,206,130,${1 - t})`); } } moses(lerp(330, 340, b), 234, 1.9);
    },
    look: ({ s, now }) => {
      // 快灭的光朝铜蛇望过去，一点一点又亮起来
      const a = ramp(s, 1.2, 6.8); sky(1); dawn(0.14); far(128, 0.5); earth(132, '#28223a', SAND, 0.5); brazen(200, 222, 1.36, 0.6 + 0.4 * Math.sin(now * 1.2) ** 2); for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (52 + RND[n + 700] * 140), y = 188 + RND[n + 750] * 78, d = Math.abs(x - 200) / 200, k = ramp(a, d * 0.5, d * 0.5 + 0.4); if (k < 0.95) spent(x, y, 4.4, 1 - k); spark(x, y, 4.4, LAMP, 0.1 + 0.9 * k); if (k > 0.05 && k < 1) for (let m = 0; m < 4; m++) { const t = (now * 0.5 + m / 4 + RND[n]) % 1; ell(lerp(200, x, t), lerp(92, y, t), 1.5, 1.5); fill(`rgba(255,220,160,${Math.sin(Math.PI * t)})`); } } viper(64, 276, 0.8, now, -1); viper(350, 272, 0.8, now, 1); moses(262, 150, 1.3);
    },
    camps: ({ s, now }) => {
      // 高处看：一站，一站，再一站，东边天亮
      const q = ramp(s, 0, 7), W = (t) => [lerp(20, 344, t), 236 - t * 84 + Math.sin(t * 8) * 16]; sky(0.5); dawn(1); glow(400, 118, 170, 0.5, '255,206,140'); crags(122, 6, 30); earth(124, '#3a2e3c', SAND, 0.6); path(Array.from({ length: 50 }, (_, n) => W(n / 49))); ink(SAND, 0.4, 2); [[0.24, 1.0], [0.56, 0.78], [0.92, 0.56]].forEach(([t, k]) => { const [x, y] = W(t), a = ramp(q, t - 0.04, t + 0.05), out = t < 0.9 ? ramp(q, t + 0.14, t + 0.24) : 0; for (const [u, v] of [[-28, -14], [22, -18], [-4, -34]]) { if (a > 0) longTent(x + u * k * 1.3, y + v * k, k * 0.66, 0.9 * (1 - out), a * (1 - 0.75 * out)); } if (out > 0.5) { ell(x, y + 10, 7 * k, 2.6 * k); fill('#1a1424'); ink(SAND, 0.7, 1); } }); march(W, 0.05 + q * 0.95, 60, { gap: 0.004, wide: 12, r: 2.9 }); const [x, y] = W(0.05 + q * 0.95); moses(x + 8, y + 2, 1.2);
    },
    arnon: ({ s, now }) => {
      // 很深的河谷，河在谷底；队伍下到水边，过到对岸
      const q = ramp(s, 0, 6.8); sky(0.7); dawn(0.4); crags(104, 6, 50); path([[L, 104], [-60, 110], [60, 104], [150, 132], [176, 196], [230, 214], [292, 150], [330, 112], [460, 102], [R, 108], [R, 700], [L, 700]]); g.closePath(); fill('#33293a'); ink(SAND, 0.9, 1.4); for (let n = 1; n < 6; n++) { path([[L, 104 + n * 18], [60, 106 + n * 18], [144 - n * 8, 134 + n * 20], [150 - n * 14, 210 + n * 16]]); ink(SAND, 0.24, 1); path([[R, 108 + n * 18], [350, 114 + n * 18], [300 + n * 8, 150 + n * 20], [300 + n * 14, 214 + n * 14]]); ink(SAND, 0.24, 1); } shape([[176, 197], [196, 196, 230, 213], [260, 250, 330, 330], [200, 340, 60, 340], [120, 260, 176, 197]]); g.closePath(); fill('#2f6296'); ink(WET, 1, 1.5); for (let n = 0; n < 16; n++) { const t = (now * 0.1 + RND[n]) % 1, y = 204 + t * 90, w = 18 + t * 70, x = 200 + (RND[n + 20] - 0.5) * w; seg(x - 9, y, x + 9, y + 1, LAMP, 0.7 * Math.sin(Math.PI * t), 1.1); } const W = (t) => t < 0.42 ? [lerp(20, 150, t / 0.42), lerp(112, 220, (t / 0.42) ** 1.7)] : t < 0.6 ? [lerp(150, 262, (t - 0.42) / 0.18), lerp(220, 226, (t - 0.42) / 0.18)] : [lerp(262, 372, (t - 0.6) / 0.4), lerp(226, 106, ((t - 0.6) / 0.4) ** 0.6)]; march(W, 0.12 + q * 1.1, 90, { gap: 0.0068, wide: 7, r: 3 }); const [x, y] = W(Math.min(1, 0.12 + q * 1.1)); moses(x, y - 4, 1.3); if (q > 0.8) for (const [a, b] of [[440, 104], [500, 108]]) longTent(a, b, 0.5, 0.8, ramp(q, 0.8, 1));
    },
    beer: ({ s, now }) => {
      // 百姓聚到一口井边；井里还只有一点水光
      const q = ramp(s, 0, 5); land(118, 0.55); crags(122, 6, 70); well(200, 214, 1.5, 0.12 + 0.1 * q, now); glow(200, 208, 50, 0.4 * q, WET); for (let n = 0; n < 90; n++) { const t = RND[n + 100] * TAU, d1 = 82 + RND[n + 240] * 80, d = lerp(d1 + 190, d1, ramp(q, RND[n] * 0.4, 0.6 + RND[n] * 0.4)); const y = 218 + Math.sin(t) * d * 0.36; spark(200 + Math.cos(t) * d * 1.05, y, 3.5, LAMP); } moses(292, 200, 1.8); glow(292, -6, 130, 0.35, CORE);
    },
    song: ({ s, now }) => {
      // 歌声绕着井口，水一寸寸涨上来，漫出井沿
      const a = ramp(s, 1, 6), b = ramp(s, 4.6, 7); sky(0.9); dawn(0.5); crags(122, 6, 70); earth(124, '#33293c', SAND, 0.6); if (b > 0) pool(200, 226, 96 * b, 22 * b, now, b); well(200, 216, 1.7, 0.2 + 0.8 * a, now); glow(200, 206, 90, 0.5 * a, WET); for (let n = 0; n < 7; n++) if (a > 0.4) { const t = (now * 0.8 + n / 7) % 1; ell(200 + (RND[n] - 0.5) * 26, 208 - Math.sin(t * Math.PI) * 30 * a, 2.2, 3); fill(`rgba(${WET},${1 - t})`); } for (const [x, y, n, d] of [[62, 212, 26, 0], [338, 212, 26, 90], [110, 262, 24, 180], [290, 262, 24, 270]]) mass(x, y + Math.sin(now * 2 + d) * 2.4, 40, 14, n, { r: 3.7, seed: 500 + d }); for (let n = 0; n < 50; n++) { const t = (now * 0.2 + RND[n]) % 1, z = RND[n + 50] * TAU; ell(200 + Math.cos(z + t) * lerp(140, 46, t), 224 + Math.sin(z + t) * lerp(46, 16, t) - t * 70, 2, 2); fill(`rgba(255,226,170,${Math.sin(Math.PI * t)})`); }
    },
    dig: ({ s, now }) => {
      // 剖开地面看：首领们站在坑边和坑里，用杖往下掘，掘到了水
      const q = ramp(s, 0.2, 5), D = lerp(18, 104, q), T = 40 * cl(s / 40), w = ramp(s, 4.4, 6.8); sky(0.8); dawn(0.4); far(116, 0.4); earth(126, '#40333e', SAND, 0.9); for (let n = 0; n < 6; n++) { path(Array.from({ length: 30 }, (_, i) => [L + i * 44, 146 + n * 22 + Math.sin(i * 0.9 + n) * 5])); ink(n % 2 ? MUD : SAND, 0.4, 1.2); } for (let n = 0; n < 40; n++) { const x = L + RND[n + 130] * (R - L), y = 142 + RND[n + 180] * 140; if (Math.abs(x - 200) > 116) rock(x, y, 0.16 + RND[n] * 0.12); }
      const V = (f, d) => 126 + D * d, pit = [[104, 125], [118, V(0, 0.2)], [138, V(0, 0.26)], [146, V(0, 0.56)], [164, V(0, 0.62)], [170, V(0, 0.92)], [196, V(0, 1.04)], [228, V(0, 0.98)], [236, V(0, 0.7)], [256, V(0, 0.62)], [262, V(0, 0.34)], [284, V(0, 0.26)], [298, 125]]; path(pit); g.closePath(); fill('#120e1c'); path(pit); ink(SAND, 1, 1.5);
      if (w > 0) { g.save(); path(pit); g.closePath(); g.clip(); const y = lerp(126 + D, 126 + D * 0.7, w); g.fillStyle = '#3a76b4'; g.fillRect(100, y, 200, 200); for (let n = 0; n < 5; n++) seg(170 + n * 12 + Math.sin(now + n) * 3, y + 5 + (n % 3) * 7, 184 + n * 12 + Math.sin(now + n) * 3, y + 5 + (n % 3) * 7, LAMP, 0.7, 1.1); seg(100, y, 300, y, WET, 1, 1.8); g.restore(); glow(200, y, 70, 0.5 * w, WET); }
      for (const [x, z] of [[74, 1], [330, 1.15]]) { for (let n = 0; n < 16; n++) { const h = (n % 8), X = x + (RND[n + 70] - 0.5) * 60 * z * (1 - h / 11); rock(X, 126 - h * 2.6 * z, 0.26 + RND[n + 20] * 0.12); } }
      [[128, 0.2, 0.42, 0], [164, 0.56, 0.2, 1], [204, 0.98, -0.12, 2], [250, 0.6, -0.5, 3]].forEach(([x, d, t, n]) => { const hit = Math.max(0, Math.sin(T * 4 + n * 1.6)) * 12 * (s < 5 ? 1 : 0), y = V(0, d) - 5 - hit - (n === 2 ? 32 * w : 0); at(x, y, t, () => { seg(0, 0, 0, -58, '60,38,30', 1, 5.4); seg(0, 0, 0, -58, n % 2 ? WOOD : '196,150,84', 1, 3.4); if (n % 2 === 0) { ell(0, -60, 3.6, 4.4); fill('#c8983e'); ink('255,232,170', 1, 1); } }); light(x - Math.sign(t) * 13, y - 12, 5.4, LAMP, 1); if (hit > 0 && hit < 5) for (let m = 0; m < 5; m++) { ell(x + (RND[m + n] - 0.5) * 22, y - RND[m + 9] * 14, 1.6, 1.3); fill(`rgba(${SAND},0.9)`); } });
    },
    pisgah: ({ s, now }) => {
      // 站在山顶边上往下看，一大片荒野展开在底下
      const q = ramp(s, 0, 5); sky(0.7); dawn(0.8); far(104, 0.3); g.fillStyle = '#4a3a40'; g.fillRect(L, 106, R - L, 700); for (let n = 0; n < 12; n++) { path(Array.from({ length: 40 }, (_, i) => [L + i * 33, 112 + n * n * 1.5 + Math.sin(i * 0.8 + n * 2.1) * (1 + n * 0.5)])); ink(SAND, 0.36, 1); } for (let n = 0; n < 24; n++) { const v = RND[n + 60], x = 120 + RND[n] * (R - 120); mount(x, 116 + v * 60, 12 + v * 26, 4 + v * 10, '#3c2f3a'); } path([[L, 150], [-60, 142], [60, 150], [128, 158], [160, 176], [172, 210], [196, 232], [204, 330], [L, 330]]); g.closePath(); fill('#2b2540'); ink(SAND, 1, 1.6); for (let n = 0; n < 7; n++) { path([[60 + n * 18, 160 + n * 6], [66 + n * 18, 204 + n * 4], [58 + n * 18, 280]]); ink(SAND, 0.26, 1); } for (let n = 0; n < 50; n++) { const x1 = -60 + RND[n + 300] * 190, y1 = 176 + RND[n + 350] * 70; spark(lerp(x1 - 200, x1, q), lerp(y1 + 60, y1, q), 3.5, LAMP); } moses(lerp(-60, 120, q), lerp(230, 168, q), 1.8);
    },
    ask: ({ s, now }) => {
      // 使者沿王道走来，指着笔直的大路求西宏
      const q = ramp(s, 0, 3), a = ramp(s, 2.6, 5); land(118, 0.55); town(322, 168, 0.76, { c: '#4c3238', now }); path([[L, 236], [-60, 232], [120, 226], [260, 224], [420, 232], [R, 228], [R, 256], [420, 262], [260, 252], [120, 256], [L, 266]]); g.closePath(); fill('#80644f'); ink(STRAW, 0.9, 1.3); for (let n = 0; n < 26; n++) { ell(L + RND[n] * (R - L), 236 + RND[n + 30] * 18, 3, 1.3); fill('rgba(60,44,40,0.5)'); } king(312, 198, 11, now); for (const [x, y] of [[-6, 238], [-24, 248], [10, 250]]) light(lerp(x, x + 190, q), y, 6, LAMP, 1); if (a > 0) for (let n = 0; n < 26; n++) { const t = (now * 0.4 + RND[n]) % 1; ell(lerp(214, 300, t), 236 - t * 34 - Math.sin(t * 3.1) * 14 + (RND[n + 9] - 0.5) * 12, 2, 2); fill(`rgba(${LAMP},${a * Math.sin(Math.PI * t)})`); }
    },
    jahaz: ({ s, now }) => {
      // 西宏聚齐他所有的人，矛林向以色列压过来
      const q = ramp(s, 0, 6); land(114, 0.36); town(360, 142, 0.5, { c: '#4c3238', now }); for (const [y, n, d] of [[180, 9, 10], [208, 10, -6], [238, 11, -20]]) spears(lerp(420, 296, q) + d, y, 190, n, now, RED, 1, -0.2); king(lerp(380, 234, q), 206, 12, now); mass(70, 220, 84, 34, 60, { r: 3.6, seed: 20 }); moses(112, 200, 1.8);
    },
    won: ({ s, now }) => {
      // 高处看两条河之间的地：暗红的光灭下去，蓝白的光铺满
      const q = ramp(s, 0.6, 6.8); sky(0.2); g.fillStyle = '#3c3140'; g.fillRect(L, -300, R - L, 1000); path([[L, 58], [-100, 66], [60, 52], [200, 70], [330, 54], [500, 66], [R, 56], [R, 238], [480, 246], [340, 232], [200, 250], [60, 234], [-120, 248], [L, 238]]); g.closePath(); fill('#3e4a3c'); for (let n = 0; n < 40; n++) { const x = L + RND[n + 500] * (R - L), y = 76 + RND[n + 560] * 150; path([[x, y], [x + 9, y - 6], [x + 20, y]]); ink(SAND, 0.3, 1); } river([[L, 58], [-100, 74, 20, 54], [120, 40, 210, 70], [290, 90, 380, 56], [560, 40, R, 58]], 9, now); river([[L, 240], [-100, 256, 40, 234], [130, 222, 210, 250], [300, 270, 390, 236], [580, 226, R, 242]], 11, now); for (const [x, y, k] of [[110, 126, 0.36], [290, 112, 0.36], [206, 172, 0.42], [330, 196, 0.36], [70, 198, 0.36], [470, 150, 0.4], [-90, 150, 0.4]]) town(x, y, k, { lit: 1, now }); for (let n = 0; n < 60; n++) { const x = 20 + RND[n + 610] * 360, y = 84 + RND[n + 680] * 142, k = ramp(q, (240 - y) / 220, (240 - y) / 220 + 0.25); if (k < 1) spark(x, y, 3.6, RED, 1 - k); if (k > 0) spark(x + 6, y + 3, 3.6, LAMP, k); } { const k = ramp(q, 0.4, 0.6); if (k < 1) one(210, 128, RED, 11, 1 - k, now); if (k > 0) { ell(210, 128, 8, 8); ink('200,180,186', 0.9 * k, 1.5); } } moses(150, lerp(276, 96, q), 1.5);
    },
    heshbon: ({ s, now }) => {
      // 希实本的窗一扇扇亮起，以色列人住了进去
      const q = ramp(s, 0, 6); sky(1); dawn(0.24); far(112, 0.5); earth(120, '#2c263c', SAND, 0.5); town(206, 206, 1.36, { lit: q, now }); glow(206, 160, 130, 0.35 * q); town(-70, 160, 0.6, { lit: q, now }); town(470, 156, 0.56, { lit: q, now }); for (let n = 0; n < 70; n++) { const x0 = -40 + RND[n + 300] * 480, y0 = 232 + RND[n + 380] * 40, k = ramp(q, RND[n] * 0.5, 0.5 + RND[n] * 0.5), go = n % 2; if (go && k >= 1) continue; spark(go ? lerp(x0, 205, k) : x0, go ? lerp(y0, 202, k) : y0, 3.5, LAMP); }
    },
    fire: ({ s, now }) => {
      // 诗里唱的旧仗：火从西宏的城出来，烧过平地，吞了摩押的城
      const q = ramp(s, 0.4, 4.4), b = ramp(s, 3.8, 7); sky(1); dawn(0.12); far(130, 0.4); earth(138, '#291f2e', SAND, 0.5); town(66, 172, 0.62, { c: '#4c3238', now, lit: 1 }); glow(66, 150, 80, 0.5, '255,150,80'); town(322, 226, 0.94, { c: '#2c4a50', l: MOAB, now, lit: 1 - b, burn: b, fall: b * 0.3 }); for (let n = 0; n < 20; n++) { const t = n / 19; if (t > q) continue; const x = lerp(98, 262, t), y = lerp(176, 236, t) + Math.sin(n * 2.3) * 10; K.at(0, 0, 0, () => Q.tongue(x, y, 15 + t * 22, 8 + t * 4, now * 3 + n * 1.7, 1)); } glow(180, 206, 100, 0.4 * q, '255,150,80');
    },
    exile: ({ s, now }) => {
      // 青色的光离开烧黑的城：一些逃散了，一些被暗红的带走
      const q = ramp(s, 0.4, 7); sky(1); dawn(0.14); far(118, 0.4); earth(126, '#26202e', SAND, 0.5); town(200, 178, 0.96, { c: '#22303a', l: MOAB, lit: 0, fall: 0.62, now }); for (let n = 0; n < 24; n++) { const t = (now * 0.1 + RND[n]) % 1; ell(120 + RND[n + 40] * 160 + t * 26, 160 - t * 110, 5 + t * 10, 3 + t * 6); fill(`rgba(120,120,136,${0.22 * (1 - t)})`); } for (let n = 0; n < 16; n++) { const z = 0.5 + RND[n + 3]; spark(lerp(180, -10 + RND[n] * 130, q * z > 1 ? 1 : q * z), lerp(190, 196 + RND[n + 50] * 70, q), 4.2, MOAB); } const X = lerp(214, 318, q); { const H = Array.from({ length: 8 }, (_, n) => [X + 6 - n * 12 + (RND[n + 940] - 0.5) * 8, 240 + (RND[n + 950] - 0.5) * 22]); for (const [x, y] of H) light(x, y, 4.4, MOAB, 1); } spears(X + 34, 236, 40, 3, now, RED); spears(X - 104, 240, 26, 2, now, RED); 
    },
    jazer: ({ s, now }) => {
      // 两个探子夜里摸近看城，看清了，大队随后住进村镇
      const q = ramp(s, 0, 3), b = ramp(s, 3.4, 7); sky(1); dawn(0.1); far(120, 0.5); earth(126, '#231f36', SAND, 0.5); mount(24, 208, 120, 56, '#1f2240'); town(272, 176, 0.86, { now }); town(420, 210, 0.5, { now }); town(140, 160, 0.4, { now }); for (let n = 0; n < 12; n++) { const x = 220 + RND[n + 5] * 130, y = 190 + RND[n + 45] * 12; spark(lerp(x, x + 260, b), lerp(y, y - 30, b), 4, RED); } for (const n of [0, 1]) light(lerp(lerp(-40, 60, q), 200, b) + n * 16, lerp(196 + n * 10, 206, b), 5, LAMP, 1); if (b > 0) for (let n = 0; n < 60; n++) { const x1 = 140 + RND[n + 200] * 240, y1 = 212 + RND[n + 270] * 46; spark(lerp(x1 - 340, x1, b), y1, 3.5, LAMP); }
    },
    og: ({ s, now }) => {
      // 高地上走出一个最大的暗红光；摩西身上落下一道光：不要怕
      const q = ramp(s, 0, 3.4), a = ramp(s, 3.2, 6.4); sky(0.8); dawn(0.3); crags(124, 6, 90, '#2c3a40'); path([[L, 236], [-20, 232], [130, 226], [190, 186], [240, 168], [420, 160], [R, 164], [R, 700], [L, 700]]); g.closePath(); fill('#33343c'); ink(SAND, 0.9, 1.4); for (const [x, y] of [[330, 214], [392, 240], [280, 232], [450, 210], [520, 236]]) rock(x, y, 0.5); spears(lerp(480, 340, q), 196, 180, 12, now, RED, 1, -0.12); glow(lerp(420, 286, q), 158, 90, 0.5, RED); one(lerp(420, 286, q), 158, RED, 19, 1, now); circlet(lerp(480, 346, q), 180, 1.5); glow(84, 60, 130, 0.45 * a, CORE); glow(84, 236, 90, 0.75 * a, CORE); for (let n = 0; n < 26; n++) { const t = (now * 0.16 + RND[n]) % 1; ell(84 + (RND[n + 30] - 0.5) * 80, lerp(-10, 230, t), 1.9, 1.9); fill(`rgba(${CORE},${a * Math.sin(Math.PI * t)})`); } moses(84, 238, 2); mass(-10, 254, 60, 16, 24, { r: 3.6, seed: 220 });
    },
    bashan: ({ s, now }) => {
      // 最大的暗红光灭了；巴珊的高地上，树和牛还在，蓝白的光走上去
      const a = ramp(s, 0.4, 3), b = ramp(s, 2.6, 7.2); sky(0.6); dawn(0.3 + 0.6 * b); crags(116, 6, 90, '#2c3a40'); earth(120, '#34463a', SAND, 0.8); [[30, 140, 0.6], [110, 134, 0.5], [350, 138, 0.62], [300, 130, 0.46], [470, 146, 0.7], [-80, 146, 0.66], [600, 140, 0.6]].forEach(([x, y, k]) => plant('fig', x, y, k, now)); town(206, 156, 0.6, { lit: b, now }); if (a < 1) { one(200, 206, RED, 19, 1 - a, now); } ell(200, 206, 13, 13); ink('150,120,130', 0.9 * a * (1 - 0.5 * b), 1.6); for (let n = 0; n < 20; n++) { const x = 60 + RND[n + 820] * 280, y = 186 + RND[n + 860] * 64, k = ramp(a, RND[n] * 0.6, 0.4 + RND[n] * 0.6); if (k < 1) spark(x, y, 4, RED, 1 - k); spent(x, y, 3.6, k * (1 - 0.6 * b)); } if (b > 0) for (let n = 0; n < 90; n++) { const x1 = 6 + RND[n + 400] * 388, y1 = 176 + RND[n + 500] * 92; if (Math.hypot(x1 - 200, (y1 - 206) * 1.6) < 34) continue; const k = ramp(b, RND[n] * 0.4, 0.6 + RND[n] * 0.4); spark(lerp(x1 - 120, x1, k), lerp(y1 + 150, y1, k), 3.6, LAMP); } if (b > 0) moses(lerp(60, 118, b), lerp(360, 214, b), 1.8);
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
