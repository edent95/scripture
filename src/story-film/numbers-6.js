// 《民数记》第 6 章故事版的画面：拿细耳人许愿的日子，从葡萄架到剪下的长发；然后是祭司的祝福。
// 亚伦与祭司 橙，摩西 金加一根杖，以色列人 蓝白，利未人 淡紫。许愿的那个人是一点蓝白光，专归上帝的日子里外面有一层淡金的晕。
// 头发只画平放在细麻布上的一把长发，不画头。上帝没有样子，只有光。
// 六章末的祝福是这一组最高的一刻：三句话三步，光从会幕铺到整座营地（布景来自 numbers-2.js 的 camp12）。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { TRIBES } from './numbers-1.js';
import { camp12 } from './numbers-2.js';

const RND = (() => { const r = seeded(406); return Array.from({ length: 1400 }, () => r()); })(), LEAF = '150,196,150', GRAPE = '#5c3a7e';
export const BEATS = [
  ['无论男女，都可以许一个特别的愿', 'vow', 7.5], ['第一样，酒和烈酒都不喝', 'wine', 7.5], ['从籽到皮', 'seeds', 7], ['第二样，不剃头', 'hair', 8], ['第三样，不走近死人', 'dead', 7.5], ['他是归耶和华为圣的', 'holy', 7],
  ['万一有人在他旁边突然死了', 'sudden', 7.5], ['第八天', 'doves', 7.5], ['先前的日子不算数', 'again', 8],
  ['日子满了', 'full', 7.5], ['一只公羊羔、一只母羊羔、一只公绵羊', 'three', 7], ['一筐无酵饼', 'bread', 7.5], ['把剪下的头发', 'burn', 8.5], ['祭司把煮熟的羊腿和饼', 'wave', 7.5], ['他又可以喝酒了', 'drink', 7.5],
  ['要怎样为以色列人祝福', 'teach', 7.5], ['第一句', 'bless1', 9], ['第二句', 'bless2', 9], ['第三句', 'bless3', 10], ['把我的名放在以色列人身上', 'name', 10],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, dawn, ell, fill, ink, light, path, seg, sky } = K, C = camp12(K), { altar, earth, fade, far, folk, frontView, glow, gone, ground, land, longTent, moonAt, moses, near, one, pebble, pot, quad, ram, shape, sheep, shrine, spark, spot, whole, words } = C;
  const priest = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now), door = (now, x = 200, y = 158, k = 9) => shrine(frontView({ x, y, k }), now, { screen: 1 });
  /** 许了愿的人：一点蓝白光，外面淡金的晕 */
  const vowed = (x, y, r, q = 1, a = 1) => { glow(x, y, r * 7, 0.6 * q * a, GOLD); light(x, y, r, q > 0.5 ? '248,240,220' : LAMP, a); };
  /** 一串葡萄，梗在 (x, y)。ripe 0 青 1 紫 */
  const bunch = (x, y, k, n = 0) => K.at(x, y, 0, () => { g.scale(k, k); seg(0, -4, 0.6, 5, WOOD, 1, 1.5); for (let r = 0; r < 5; r++) for (let c = 0; c < [3, 4, 4, 3, 2][r]; c++) { const w = [3, 4, 4, 3, 2][r], a = (c - (w - 1) / 2) * 6.4 + (RND[n + r * 5 + c] - 0.5) * 2, b = 7 + r * 5.6 + (RND[n + r * 5 + c + 30] - 0.5) * 1.6; ell(a, b, 3.9, 4.1); fill(GRAPE); ink('206,176,238', 0.9, 0.7); ell(a - 1.2, b - 1.3, 1, 1.1); fill('rgba(236,222,255,0.85)'); } });
  const leaf = (x, y, k, t) => K.at(x, y, t, () => { g.scale(k, k); shape([[0, 9], [-9, 9, -12, 3], [-10, 0, -14, -5], [-8, -6, -6, -8], [-4, -12, 0, -15], [4, -12, 6, -8], [8, -6, 14, -5], [10, 0, 12, 3], [9, 9, 0, 9]]); g.closePath(); fill('#355c48'); ink(LEAF, 1, 1); for (const e of [-9, 0, 9]) seg(0, 8, e, e ? -3 : -11, LEAF, 0.6, 0.7); });
  /** 葡萄架，中间底在 (x, y)，约 170 宽 100 高 */
  const trellis = (x, y, k, now) => K.at(x, y, 0, () => { g.scale(k, k); for (const e of [-78, 0, 76]) { seg(e, 4, e + 1, -84, '46,28,20', 1, 6); seg(e, 4, e + 1, -84, WOOD, 1, 4); } seg(-92, -80, 92, -84, WOOD, 1, 4); shape([[-46, 4], [-58, -26, -44, -50], [-34, -74, -50, -86]]); ink('104,78,60', 1, 6); shape([[-70, -86], [-30, -98, 0, -86], [40, -76, 88, -90]]); ink('104,78,60', 1, 4); for (let n = 0; n < 17; n++) leaf(-86 + n * 10.7, -88 + Math.sin(n * 2.1) * 8, 0.95 + RND[n] * 0.3, (RND[n + 20] - 0.5) * 2 + Math.sin(now * 0.8 + n) * 0.03); [-64, -28, 8, 36, 66].forEach((e, n) => bunch(e, -76 + (n % 2) * 7, 1.05, n * 40)); });
  const jug = (x, y, h) => { pot(x, y, h, 1, '#6a3a34'); K.at(x + h * 0.34, y - h * 0.72, 0, () => { ell(0, 0, h * 0.1, h * 0.16, 0, -1.6, 1.9); ink('246,196,150', 1, 2); }); };
  /** 一杯酒：矮陶杯 */
  const beaker = (x, y, k, wine = 1) => { path([[x - 15 * k, y - 20 * k], [x - 11 * k, y], [x + 11 * k, y], [x + 15 * k, y - 20 * k]]); g.closePath(); fill('#6e4334'); ink('246,196,150', 1, 1.2); ell(x, y - 20 * k, 15 * k, 4.4 * k); fill(wine ? '#7a2440' : '#2a1814'); ink('246,196,150', 1, 1.2); };
  /** 平铺的细麻布，上面一把长发从左向右铺开。len 0–1 长短，right 发梢 */
  const cloth = (x, y, w, d) => { quad([[x - w, y - d], [x + w + 12, y - d], [x + w - 12, y + d], [x - w - 24, y + d]], '#6a6478', '236,226,236', 1, 1.2); for (let n = 1; n < 6; n++) seg(x - w + 6 - n * 4 + n, y - d + (2 * d * n) / 6, x + w + 6 - n * 4, y - d + (2 * d * n) / 6, '236,226,236', 0.13, 0.8); };
  const tress = (x, y, len, now, k = 1, a = 1) => { const n0 = 54; for (let n = 0; n < n0; n++) { const o = (n * 23) % n0, v = o / (n0 - 1) - 0.5, l = len * (0.8 + RND[o + 100] * 0.2); g.beginPath(); for (let m = 0; m <= 36; m++) { const u = m / 36, X = x + u * l, Y = y + (v * lerp(12, 34, Math.min(1, u * 2.6)) * (1 - 0.35 * u ** 3) + Math.sin(u * l * 0.06 + v * 0.8) * 5 * Math.min(1, u * 3)) * k; m ? g.lineTo(X, Y) : g.moveTo(X, Y); } ink(['44,28,28', '70,44,38', '122,82,60', '56,36,34', '88,58,46'][n % 5], a, n % 5 === 2 ? 0.9 : 1.5); } for (const u of [0, 4]) seg(x + 3 + u, y - 7.5 * k, x + 4 + u, y + 7.5 * k, STRAW, a, 1.8); };
  const razor = (x, y, k, t) => K.at(x, y, t, () => { g.scale(k, k); shape([[-16, -3], [0, -3], [2, -14], [6, -22], [22, -22, 30, -12], [35, 0, 30, 12], [22, 22, 6, 22], [2, 14], [0, 3], [-16, 3]]); g.closePath(); fill('#8a4e2a'); ink('246,186,130', 1, 1.3); shape([[8, -23], [24, -23, 32, -12], [37, 0, 32, 12], [24, 23, 8, 23]]); ink('255,240,216', 1, 2); for (const u of [-13, -9, -5]) seg(u, -3, u, 3, '60,34,24', 0.9, 1.6);  });
  const dove = (x, y, k, c, now, dir = 1) => K.at(x, y, 0, () => { g.scale(k * dir, k); const b = Math.max(0, Math.sin(now * 2 + x)) * 1.5; for (const e of [-1, 3]) seg(e, -4, e + 1, 0, '236,150,130', 1, 1.2); shape([[-22, -4], [-10, -12, 0, -13], [4, -20 + b, 9, -20 + b], [15, -19 + b, 14, -14 + b], [12, -5, 2, -3], [-8, -2, -22, -4]]); g.closePath(); fill(c); ink('236,232,240', 1, 1.1); seg(14, -16 + b, 18, -15 + b, GOLD, 1, 1.4); ell(10.5, -17 + b, 0.9, 0.9); fill('#0a1022'); shape([[-14, -6], [-6, -11, 3, -9]]); ink('236,232,240', 0.8, 1); });
  /** 数日子的石子：一天一颗，n 颗，散成一条弯弯的线 */
  const days = (x, y, n, tot, a = 1) => { for (let m = 0; m < tot; m++) { const u = m / (tot - 1), X = x + u * 290, Y = y + Math.sin(u * 5) * 7 + (RND[m + 200] - 0.5) * 5, on = cl(n - m); if (on > 0) pebble(X, Y, 4.6 * on, on * a > 0.6 ? undefined : undefined); } };
  const basketBig = (x, y, k) => { shape([[x - 52 * k, y - 26 * k], [x - 46 * k, y, x - 30 * k, y + 5 * k], [x, y + 10 * k, x + 30 * k, y + 5 * k], [x + 46 * k, y, x + 52 * k, y - 26 * k]]); g.closePath(); fill('#7a5a30'); ink(STRAW, 1, 1.3); for (let r = 0; r < 4; r++) for (let c = -5; c <= 5; c++) seg(x + c * 9 * k - 3 * k, y + (-20 + r * 7) * k + (c % 2) * 2 * k, x + c * 9 * k + 4 * k, y + (-20 + r * 7) * k + (c % 2) * 2 * k, STRAW, 0.75, 1.5); ell(x, y - 26 * k, 52 * k, 12 * k); fill('#4a3420'); ink(STRAW, 1, 2.4); };
  const cake = (x, y, r, thin = 0) => { ell(x, y + r * 0.12, r, r * 0.36); fill('#8a5a2c'); ell(x, y, r, r * 0.35); fill(thin ? '#ead0a0' : '#d8a24c'); ink('255,232,170', 1, 1.1); for (let n = 0; n < 6; n++) { ell(x + (RND[n + 5] - 0.5) * r * 1.3, y + (RND[n + 15] - 0.5) * r * 0.4, r * 0.06, r * 0.04); fill('rgba(110,66,30,0.85)'); } if (thin) { ell(x - r * 0.25, y - r * 0.05, r * 0.35, r * 0.08); fill('rgba(255,248,214,0.8)'); } };

  // ── 祝福 ──
  /** 整座营地在夜里，gold(i, 距离) 决定多亮 */
  const camp = (V, now, o) => whole(V, now, { fire: 0.7, ...o });

  return {
    vow: ({ s, now }) => {
      // 百姓里有一点光走出来，走到会幕前，身上多了一层淡金
      land(110, 0.4); door(now, 296, 166, 9); for (let n = 0; n < 40; n++) { const [u, v] = spot(n, 40, 3), x = 74 + u * 92, y = 218 + v * 34; if (Math.hypot(x - 110, y - 214) < 11) continue; folk(x, y, 0.85, 3.8); } const q = ramp(s, 0.3, 4), b = ramp(s, 4, 6.2), x = lerp(110, 244, q); C.prints((t) => [lerp(110, 236, t), 214 + t * 18], q, LAMP, 1, 0.12); vowed(x, lerp(214, 228, q), lerp(4.4, 9, q), b);
    },
    wine: ({ s, now }) => {
      // 他从葡萄架和酒坛旁边走过去，没有停
      land(120, 0.5); trellis(186, 208, 1.2, now); jug(300, 230, 52); beaker(340, 236, 0.9); const q = cl(s / 7); vowed(lerp(20, 388, q), 256, 8.4); C.prints((t) => [lerp(10, 380, t), 266], q, LAMP, 0.9, 0.05);
    },
    seeds: ({ s, now }) => {
      // 一只陶盘上：鲜葡萄、葡萄干、几粒籽和皮；光在远处，盘子越来越暗
      land(116, 0.36); const q = ramp(s, 0.6, 5.4), z = (f) => fade(1 - 0.45 * q, f); z(() => { ell(200, 232, 112, 25); fill('#6e4334'); ink('246,196,150', 1, 1.6); ell(200, 229, 98, 20); fill('#4a2c24'); ink('246,196,150', 0.6, 1); bunch(140, 194, 1.25, 7); bunch(172, 198, 1.15, 60); for (let n = 0; n < 17; n++) { const x = 216 + (n % 6) * 8 + RND[n] * 5, y = 220 + Math.floor(n / 6) * 7 + RND[n + 9] * 3; ell(x, y, 4.4, 3.2, RND[n + 40] * 3); fill('#4a2836'); ink('190,140,160', 0.9, 0.8); } for (let n = 0; n < 9; n++) { ell(272 + (n % 3) * 7 + RND[n + 70] * 4, 224 + Math.floor(n / 3) * 5, 1.6, 2.4, RND[n + 80] * 3); fill('#c9a878'); } }); vowed(lerp(200, 340, q), lerp(150, 146, q), 8.4);
    },
    hair: ({ s, now }) => {
      // 剃刀搁在石头上不用；月亮圆了又缺，布上的头发越来越长
      const k = cl(s / 7); sky(1); dawn(0.16); far(118, 0.6); earth(124, '#2a2338', SAND, 0.5); for (let m = 0; m < 3; m++) { const u = k * 3 - m; if (u > 0 && u < 1) moonAt(lerp(20, 380, u), 86 - Math.sin(u * Math.PI) * 44, 13, Math.max(0.08, Math.sin(u * Math.PI)), Math.min(1, Math.sin(u * Math.PI) * 4)); } cloth(196, 232, 158, 27); tress(54, 232, lerp(56, 286, k), now); C.rock(332, 176, 76, 20); razor(326, 154, 0.95, 0.12);
    },
    dead: ({ s, now }) => {
      // 远处山坡上的墓穴，送葬的光一点点走过去；他走到半路停住，留在这边
      land(134, 0.2); path([[196, 170], [222, 136], [240, 112], [268, 92], [300, 97], [330, 80], [372, 92], [392, 118], [430, 134], [470, 170]]); g.closePath(); fill('#3c3448'); ink(SAND, 0.9, 1.2); for (const [a, b, c, d] of [[232, 146, 262, 118], [352, 104, 384, 128], [262, 104, 290, 100], [390, 146, 420, 158]]) seg(a, b, c, d, SAND, 0.45, 1); path([[296, 168], [297, 134], [306, 128], [330, 129], [337, 136], [337, 168]]); g.closePath(); fill('#120e1a'); ink(SAND, 1, 1.4); C.rock(342, 171, 38, 46, '#5e5262'); const q = ramp(s, 0.2, 5.6); for (let n = 0; n < 9; n++) { const t = cl(q * 1.5 - n * 0.06), X = lerp(20 - n * 12, 232 + (n % 5) * 12, t), Y = lerp(230, 182 + (n % 3) * 8, t); light(X, Y, 4.6, LAMP, 0.9); } vowed(lerp(-40, 86, cl(q * 1.6)), lerp(250, 238, q), 8.4);
    },
    holy: ({ s, now }) => {
      // 夜里，别的帐篷都暗了，他门前那一点光还亮着，金晕越来越宽
      const q = ramp(s, 0.4, 5.6); sky(1); dawn(0.08); far(116, 0.6); earth(122, '#231d32', SAND, 0.5); [[-60, 160, 0.66], [40, 156, 0.62], [336, 158, 0.64], [440, 156, 0.62]].forEach(([x, y, z], n) => longTent(x, y, z, 0.5 * (1 - q))); longTent(200, 182, 1.5, 0.3 + 0.5 * q); glow(150, 226, 60 + 80 * q, 0.6 * q, GOLD); vowed(150, 226, 9, 0.4 + 0.6 * q); for (let n = 0; n < 12; n++) { const x = 70 + n * 23; if (n / 12 < q) pebble(x + RND[n] * 8, 256 + RND[n + 20] * 7, 4); }
    },
    sudden: ({ s, now }) => {
      // 旁边一点光忽然灭了；他身上的金晕也没了；第七天，头发剪下来
      land(114, 0.24); const a = ramp(s, 0.6, 1.4), b = ramp(s, 1.8, 3), c = ramp(s, 3.6, 6.4); if (a < 1) light(130, 184, 8, LAMP, 1 - a); else gone(130, 184, 8, 1); vowed(lerp(94, 60, b), 196, 8.4, 1 - b); cloth(224, 238, 128, 22); tress(lerp(112, 136, c), 238, lerp(196, 132, c), now, 0.86); if (c > 0) { razor(lerp(420, 306, ramp(s, 3.4, 4.8)), lerp(200, 226, ramp(s, 3.4, 4.8)), 0.9, 2.7); } for (let n = 0; n < 7; n++) if (s > 3 + n * 0.45) pebble(258 + n * 17 + RND[n] * 5, 178 + RND[n + 9] * 8, 4.4);
    },
    doves: ({ s, now }) => {
      // 会幕门口：带来两只鸽子
      land(108, 0.44); door(now, 304, 158, 8.8); const q = ramp(s, 0.2, 4.2), h = q < 1 ? -Math.abs(Math.sin(s * 5)) * 3 : 0; light(lerp(-30, 110, q), 222, 8.4, LAMP, 1); dove(lerp(20, 200, q), 252 + h, 1.4, '#8c8aa4', now); dove(lerp(-40, 142, q), 258 - h, 1.4, '#a89aa8', now); priest(268, 220, 10, now); glow(268, 220, 50, 0.4 * ramp(s, 4, 6));
    },
    again: ({ s, now }) => {
      // 数日子的石子被扫到一边，从第一颗重新摆起；一只羊羔牵来
      land(116, 0.42); const w = ramp(s, 0.4, 2.4), r = cl((s - 3) / 4) * 8; for (let m = 0; m < 17; m++) { const u = m / 16; pebble(lerp(60 + u * 280, 340 + (RND[m] - 0.5) * 50, w), lerp(186 + Math.sin(u * 5) * 7, 172 + RND[m + 30] * 16, w), 4.8); } for (let m = 0; m < 8; m++) { const on = cl(r - m); if (on > 0) { if (m < 1) glow(58, 214, 26, 0.5 * on, GOLD); pebble(58 + m * 22, 214 + Math.sin(m * 0.7) * 5 - (1 - on) * 24, 5.2); } } sheep(lerp(430, 300, ramp(s, 1.4, 5)), 250, 0.9, s < 5 ? s * 4 : 0); vowed(110, 250, 8.4, ramp(s, 2.6, 4.6));
    },
    full: ({ s, now }) => {
      // 最后一颗石子放下，一整条都亮；他走到会幕门口
      land(108, 0.5); door(now, 300, 160, 9.4); const q = ramp(s, 1.4, 6); for (let m = 0; m < 20; m++) { const u = m / 19, x = -30 + u * 260, y = 250 + Math.sin(u * 4) * 6, on = cl(s * 14 - m); if (on > 0) { glow(x, y, 15, 0.75 * q, GOLD); pebble(x, y, 4.6); } } vowed(lerp(-20, 250, q), lerp(228, 222, q), 9);
    },
    three: ({ s, now }) => {
      // 三只羊一只只走到前面
      land(112, 0.52); door(now, 60, 150, 6.8); const q = (n) => ramp(s, 0.2 + n * 1.4, 2.6 + n * 1.4), w = (n) => (q(n) > 0 && q(n) < 1 ? s * 4 : 0); sheep(lerp(-60, 92, q(0)), 226, 1.05, w(0)); sheep(lerp(-80, 184, q(1)), 252, 1.05, w(1)); ram(lerp(-100, 288, q(2)), 232, 1.6, w(2)); vowed(356, 196, 8.4); 
    },
    bread: ({ s, now }) => {
      // 筐里一张张放进厚饼和薄饼；旁边是细面和一坛酒
      land(116, 0.42); glow(200, 210, 100, 0.35, '255,226,170'); basketBig(196, 244, 1.55); for (let n = 0; n < 9; n++) { const q = ramp(s, 0.2 + n * 0.5, 1 + n * 0.5), x = 160 + (n % 3) * 36 + (RND[n] - 0.5) * 10, y = 205 - Math.floor(n / 3) * 8; if (q > 0) fade(q, () => cake(x, y - (1 - q) * 50, 21, n > 4)); } const e = ramp(s, 4.8, 6.4); jug(lerp(440, 332, e), 246, 50); C.bowl(lerp(-60, 64, e), 224, 0.62, 1, '240,230,206');
    },
    burn: ({ s, now }) => {
      // 会幕门口，剪下的长发从布上移到火里，火一下子旺起来
      land(108, 0.26); door(now, 74, 150, 7); const q = ramp(s, 1.2, 4), f = ramp(s, 3.8, 6); altar(near({ x: 286, y: 240, k: 21 }), 0, 0, now, { poles: 0, fire: 0.45 + 0.55 * f }); if (f > 0) glow(290, 160, 150 * f, 0.6 * f, GOLD); C.smoke(290, 158, 50 + 110 * f, 34, now, 0.4 + 0.5 * f); cloth(98, 244, 74, 17); if (q < 1 || f < 1) tress(lerp(30, 236, q), lerp(244, 166, q) - Math.sin(q * Math.PI) * 40, lerp(140, 104, q), now, 0.72, 1 - f); if (f > 0) for (let n = 0; n < 36; n++) { const t = (s * 0.4 + RND[n]) % 1; spark(290 + (RND[n + 40] - 0.5) * 90 * (0.5 + t), 160 - t * 120, 1.6, GOLD, f * (1 - t)); } vowed(196, 214, 8.6, 1 - 0.5 * f);
    },
    wave: ({ s, now }) => {
      // 一盘煮熟的羊腿和饼，在会幕前举起来，左右摇一摇
      land(108, 0.4); door(now, 206, 158, 10.4); const q = ramp(s, 0.4, 1.8), w = s > 1.8 ? Math.sin((s - 1.8) * 2.2) * 34 * (1 - ramp(s, 6, 7)) : 0, x = lerp(318, 206, q) + w - 90 * ramp(s, 6.4, 7.5), y = lerp(252, 206, q) + 34 * ramp(s, 6.4, 7.5); glow(x, y, 80, 0.4 * q, CORE); ell(x, y + 6, 66, 13); fill('#7a5634'); ink(GOLD, 1, 1.5); K.at(x - 18, y - 6, -0.1, () => { for (const [c, w] of [['90,64,54', 5.4], ['226,200,170', 3.2]]) { path([[18, -2], [40, -8], [46, -2]]); ink(c, 1, w); } shape([[-34, 4], [-36, -14, -18, -17], [-4, -17, 6, -10], [14, -7, 24, -6], [24, 1, 12, 3], [2, 6, -8, 11], [-28, 14, -34, 4]]); g.closePath(); fill('#8f5a3c'); ink('240,184,140', 1, 1.3); }); cake(x + 34, y + 2, 17); cake(x + 36, y - 4, 15, 1); priest(66, 214, 10, now); vowed(348, 214, 8.6, 1 - 0.5 * ramp(s, 3, 6));
    },
    drink: ({ s, now }) => {
      // 他回到葡萄架下，酒倒进杯里，家人围过来
      land(118, 0.6); trellis(150, 196, 1.05, now); const q = ramp(s, 0.4, 3), t = ramp(s, 2.6, 3.4) * (1 - ramp(s, 5.4, 6)); light(lerp(400, 196, q), 244, 8.6, LAMP, 1); [[60, 240], [92, 252], [142, 244]].forEach(([x, y], n) => light(lerp(-40 - n * 20, x, ramp(s, 1 + n * 0.4, 4 + n * 0.4)), y, 6.6, LAMP, 1)); K.at(334, 176, -1.1 * t, () => jug(0, 26, 52)); if (t > 0.8) C.stream(302, 172, 288, 224, '170,60,90', 5, now, 1); beaker(286, 246, 1.25, s > 3.4 ? 1 : 0);
    },
    teach: ({ s, now }) => {
      // 光从会幕里传给摩西，摩西传给亚伦和他的儿子
      const V = frontView({ x: 150, y: 176, k: 11 }), P = V(30, 4, 5), a = ramp(s, 0.4, 2.4), b = ramp(s, 3, 5.4); sky(1); dawn(0.12); far(108, 0.5); earth(114, '#262036', SAND, 0.5); glow(...P, 60 + 60 * a, 0.4 + 0.5 * a, CORE); shrine(V, now, { screen: 1 }); if (s > 0.4) words(P[0] + 16, P[1], 230, 212, now, CORE, 1 - ramp(s, 5, 6) * 0.6, 14); moses(240, 222, 2); if (b > 0) words(252, 212, 316, 220, now, GOLD, b, 10, 10); [[322, 226, 10], [350, 206, 6.6], [362, 238, 6.6]].forEach(([x, y, r]) => { glow(x, y, r * 7 * b, 0.6 * b, GOLD); priest(x, y, r, now, 0.6 + 0.4 * b); });
    },
    bless1: ({ s, now }) => {
      // 夜，营地暗着；亚伦站在会幕前，光从会幕铺开，一圈一圈的帐篷依次亮起灯来
      const k = ramp(s, 0, 8), V = ground({ x: 200, y: 178, k: lerp(2.2, 1.32, k) }); sky(1); dawn(0.08); far(lerp(50, 74, k), 0.5); earth(lerp(54, 78, k), '#1d182b', SAND, 0.45); const P = C.V(V, -6, 0, 9); glow(...P, 60 + 200 * k, 0.55, GOLD); camp(V, now, { flag: 1, lit: 0.1 + 0.9 * ramp(s, 2, 7), a: (i) => 0.3 + 0.7 * ramp(s, 1.4 + (i % 3 ? 1.4 : 0) + (i % 2) * 0.5, 4 + (i % 3 ? 1.6 : 0) + (i % 2) * 0.5) }); glow(...C.V(V, 72, 0), 30, 0.6, AARON);
    },
    bless2: ({ s, now }) => {
      // 光从会幕上面照出来，越来越亮，天也跟着亮；一家家帐篷和人都被照亮
      const k = ramp(s, 0.4, 7.6); sky(1 - 0.85 * k); dawn(0.1 + 0.6 * k); far(112, 0.7); earth(118, '#2e2638', SAND, 0.6); const V = frontView({ x: 214, y: 172, k: 8.4 }), P = V(20, 5, 14); glow(...P, 70 + 260 * k, 0.35 + 0.5 * k, CORE); glow(P[0], P[1], 30 + 70 * k, 0.6 + 0.4 * k, '255,252,238'); shrine(V, now, { screen: 1 }); [[-60, 190, 0.9], [44, 196, 0.95], [360, 194, 0.95], [470, 190, 0.9]].forEach(([x, y, z]) => longTent(x, y, z, 0.2 + 0.8 * k)); for (let n = 0; n < 72; n++) { const x = L - 20 + ((R - L + 40) * (n + RND[n])) / 72, y = 222 + RND[n + 80] * 44, t = ramp(s, 1 + Math.abs(x - 210) / 90, 3 + Math.abs(x - 210) / 90); light(x, y, 4.6 + t, t > 0.5 ? '255,240,206' : LAMP, 0.4 + 0.6 * t); } priest(206, 214, 10.5, now);
    },
    bless3: ({ s, now }) => {
      // 平安：一座安静的营地，羊卧着，大人孩子的光靠在一起；光像细细的露水落下来，落到每一处
      const k = ramp(s, 0.4, 8); sky(0.9 - 0.3 * k); dawn(0.3 + 0.3 * k); far(120, 0.7); earth(126, '#2c2738', SAND, 0.6); glow(200, 40, 330, 0.3 + 0.35 * k, CORE); const A = [[-90, 176, 0.9], [66, 178, 1], [196, 170, 0.9], [336, 178, 1], [490, 176, 0.9], [130, 232, 1.35], [300, 236, 1.35]]; A.forEach(([x, y, z], n) => { longTent(x, y, z, 0.35 + 0.6 * k); for (let m = 0; m < 4; m++) { const X = x + (m - 1.5) * 15 * z, Y = y + (15 + (m % 2) * 6) * z; glow(X, Y, 22 * z, 0.5 * k, GOLD); light(X, Y, (m % 2 ? 3.4 : 5.4) * z, k > 0.5 ? '255,242,214' : LAMP, 0.6 + 0.4 * k); } }); sheep(38, 250, 0.8, 0, 1); sheep(386, 256, 0.8, 0, 1); for (let n = 0; n < 150; n++) { const t = (now * 0.075 + RND[n]) % 1, x = L + (R - L) * RND[n + 200]; spark(x + Math.sin(t * 5 + n) * 6, lerp(-10, 150 + RND[n + 400] * 120, t), 1.5 + RND[n + 600], '255,244,206', Math.min(1, 6 * t, 7 * (1 - t)) * (0.2 + 0.8 * k)); }
    },
    name: ({ s, now }) => {
      // 从高处看整座营地：会幕里的光分成十二份，落在每一支派身上，全营一起亮
      const k = ramp(s, 0, 4), b = (i) => ramp(s, 1.6 + i * 0.36, 3.6 + i * 0.36), V = ground({ x: 200, y: 172, k: lerp(1.5, 1.12, k) }), P = C.V(V, -6, 0, 10), all = ramp(s, 6.6, 9); sky(0.8 - 0.3 * all); dawn(0.2 + 0.35 * all); far(76, 0.7); earth(80, '#28213a', SAND, 0.6); glow(...P, 130 + 170 * all, 0.5 + 0.1 * all, CORE); C.AT.forEach((p, i) => { const [x, y] = C.V(V, ...p); glow(x, y, 64 * b(i), 0.75 * b(i), GOLD); }); camp(V, now, { lit: 0.5 + 0.5 * all, a: (i) => 0.5 + 0.5 * b(i) }); C.AT.forEach((p, i) => { const [x, y] = C.V(V, ...p), q = b(i); if (q <= 0) return; for (let m = 0; m < 9; m++) { const t = cl(q * 1.4 - m * 0.05); if (t > 0 && t < 1) spark(lerp(P[0], x, t), lerp(P[1], y, t) - Math.sin(t * Math.PI) * 26, 2.6, CORE, 1); } for (let m = 0; m < Math.round(TRIBES[i].n / 3); m++) { const [u, v] = spot(m, Math.round(TRIBES[i].n / 3), i * 9); spark(x + u * 22, y + 2 + v * 11, 1.8, '255,248,220', q); } }); glow(P[0], P[1] - 8, 22, 0.75, '255,252,238');
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
