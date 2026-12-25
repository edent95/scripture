// 《民数记》第 8 章故事版的画面：七盏灯朝前照；利未人洒水、洗衣、献祭，被当作礼物献给上帝，再交给亚伦，进会幕做事。
// 摩西 金加一根杖，亚伦与儿子 橙，利未人 淡紫，以色列人 蓝白。上帝没有样子，只有光。
// 剃身不画；按手 = 一缕光从这一群传到那一群；献上 = 整群光随着亚伦左右摇一摇；宰杀不画，只有坛上的火和烟。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD } from './legacy/exodus-1.js';
import { LEVI } from './numbers-1.js';
import { camp12 } from './numbers-2.js';

const RND = (() => { const r = seeded(408); return Array.from({ length: 900 }, () => r()); })();
export const BEATS = [
  ['亚伦把灯点上', 'lamps', 8], ['灯台是用金子锤出来的', 'hammer', 7.5],
  ['把利未人从以色列人中间领出来', 'apart', 7.5], ['先把除罪的水洒在他们身上', 'water', 7.5], ['洗净衣服', 'wash', 8], ['再牵来两头小公牛', 'bulls', 7],
  ['全体会众都来到会幕前面', 'hands', 8], ['亚伦把利未人当作摇祭', 'wave', 7.5], ['两头公牛，一头作赎罪祭', 'offer', 7.5],
  ['利未人就这样分别出来', 'mine', 7.5], ['本来，每一家头生的都归上帝', 'first', 8], ['上帝又把利未人交给亚伦', 'gift', 7.5], ['百姓挨近圣所的时候', 'guard', 8],
  ['大家都照着做了', 'enter', 7.5],
  ['利未人从二十五岁起', 'age', 7.5], ['到了五十岁', 'rest', 7.5], ['他还可以帮弟兄看守', 'watch', 7.5],
].map(([a, set, dur]) => ({ at: a, set, dur, p: { on: 1 } }));
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, light, path, seg, sky } = K, C = camp12(K), { altar, bowl, earth, fade, far, folk, frontView, glow, lampstand, land, levite, longTent, moonAt, moses, near, one, ox, quad, shape, shrine, spark, spot, table, view } = C;
  const priest = (x, y, r, now, a = 1) => one(x, y, AARON, r, a, now), door = (now, x = 200, y = 158, k = 9) => shrine(frontView({ x, y, k }), now, { screen: 1 });
  const room = (y, lit = 0.6) => { g.fillStyle = '#17121f'; g.fillRect(L - 300, -300, R - L + 600, 900); for (let n = -9; n < 17; n++) quad([[n * 52, y], [n * 52 + 50, y], [n * 52 + 50, -60], [n * 52, -60]], n % 2 ? '#5c4020' : '#694925', GOLD, 0.25 + 0.3 * lit, 1.1); for (const v of [50, 124]) { seg(L, y - v, R, y - v, '70,44,18', 1, 7); seg(L, y - v, R, y - v, GOLD, 0.4 + 0.3 * lit, 4); } g.fillStyle = `rgba(14,10,24,${0.75 * (1 - lit)})`; g.fillRect(L - 300, -300, R - L + 600, 900); quad([[L - 60, y], [R + 60, y], [R + 60, 420], [L - 60, 420]], '#2a2130', SAND, 0.2 + 0.4 * lit, 1.2); };
  /** 一群利未人，中间 (x, y)，n 个，散开半宽 w、半高 h */
  const band = (x, y, n, w, h, r = 5, a = 1, sd = 11) => { for (let m = 0; m < n; m++) { const [u, v] = spot(m, n, sd); levite(x + u * w, y + v * h, r, a); } };
  const crowd = (x, y, n, w, h, r = 3.8, a = 1, sd = 21) => { for (let m = 0; m < n; m++) { const [u, v] = spot(m, n, sd); folk(x + u * w, y + v * h, a, r); } };
  const linen = (x, y, w, h, now, a, c) => fade(a, () => { const S = () => { path([[x - w, y], [x + w, y], ...Array.from({ length: 9 }, (_, n) => [x + w - (n / 8) * 2 * w + Math.sin(now * 1.1 + n) * 1.2, y + h * a + (n % 2 ? 2.4 : -1.2)])]); g.closePath(); }; S(); fill(c); ink('255,240,214', 1, 1.1); for (const u of [-0.5, 0, 0.45]) seg(x + u * w, y + 3, x + u * w + Math.sin(now + u) * 1.5, y + h * a - 3, '150,140,140', 0.6, 0.9); });

  return {
    lamps: ({ s, now }) => {
      // 七盏灯一盏盏亮起来，光朝前面照：对面的桌子和饼从暗里显出来
      const q = cl((s - 0.4) / 5.6) * 7, u = q / 7; room(176, 0.06 + 0.7 * u); glow(150, 116, 90 + 130 * u, 0.6 * u, GOLD); for (let n = 0; n < 7; n++) { const a = cl(q - n); if (a > 0) glow(262, 214 + n * 3, 90, 0.13 * a, '255,226,160'); } fade(0.12 + 0.88 * u, () => table(near({ x: 312, y: 244, k: 30 }), 0, 0, now, { poles: 0 })); lampstand(near({ x: 132, y: 246, k: 48 }), 0, 0, now, { lit: q }); priest(lerp(40, 212, cl(u * 1.05)), 216, 9, now);
    },
    hammer: ({ s, now }) => {
      // 铁砧一样的石头旁，锤子一下下落；灯台从底座往上一点点成形，直到顶上的花
      land(124, 0.26); const q = cl((s - 0.2) / 6), Y = 256, H = 152; glow(150, 190, 120, 0.45, GOLD); g.save(); g.beginPath(); g.rect(L, Y + 14 - (H + 14) * q, R - L, 300); g.clip(); lampstand(near({ x: 150, y: Y - 10, k: 44 }), 0, 0, now, { lit: 0 }); g.restore(); const hit = Math.abs(Math.sin(s * 2.6)), hy = Y + 4 - H * q, side = 150 + 58 * Math.min(1, q * 1.6); at(side + 26, hy - 4, -0.5 - hit * 0.7, () => { seg(0, 0, 44, 0, '46,28,20', 1, 7); seg(0, 0, 44, 0, WOOD, 1, 5); path([[-8, -17], [7, -15], [8, 0], [7, 15], [-8, 17], [-10, 0]]); g.closePath(); fill('#6a6474'); ink('214,206,220', 1, 1.3); }); if (hit < 0.35 && q < 1) for (let n = 0; n < 12; n++) { const a = RND[n + Math.floor(s * 2.6 / Math.PI) * 13] * TAU, r = 8 + 20 * (1 - hit / 0.35); spark(side + Math.cos(a) * r, hy + Math.sin(a) * r * 0.7, 1.8, CORE, 1); } shape([[300, 256], [298, 242, 312, 238], [322, 230, 336, 238], [352, 240, 350, 256], [326, 264, 300, 256]]); g.closePath(); fill('#a87c34'); ink('255,232,160', 1, 1.3);
    },
    apart: ({ s, now }) => {
      // 一大片蓝白的光里，淡紫的光一个个走出来，聚成一群
      land(108, 0.44); door(now, 330, 148, 7); crowd(110, 210, 64, 150, 44, 3.8, 0.85); for (let n = 0; n < 24; n++) { const [u, v] = spot(n, 24, 11), [a, b] = spot((n * 7) % 24, 24, 50), q = ramp(s, 0.3 + n * 0.13, 2.6 + n * 0.15); levite(lerp(96 + a * 130, 296 + u * 58, q), lerp(210 + b * 38, 222 + v * 26, q), 5); } moses(236, 176, 1.8);
    },
    water: ({ s, now }) => {
      // 水从盆里洒出来，落在淡紫的光上，一点点变亮
      land(112, 0.4); const q = cl(s / 6); C.water(66, 222, 0.8, now); moses(104, 178, 2); for (let n = 0; n < 26; n++) { const [u, v] = spot(n, 26, 11), k = cl((q * 1.4 - (u + 1) * 0.5) * 3); const x = 268 + u * 104, y = 222 + v * 32; if (k > 0) glow(x, y, 24, 0.6 * k, '190,220,255'); levite(x, y, 5.4, 0.5 + 0.5 * k); } if (s < 6.6) for (let n = 0; n < 110; n++) { const t = (s * 0.55 + RND[n]) % 1, e = lerp(170, 372, Math.min(1, q * 1.15)) + (RND[n + 120] - 0.5) * 70, x = lerp(96, e, t), y = lerp(206, 222 + (RND[n + 240] - 0.5) * 50, t) - Math.sin(t * Math.PI) * 74; seg(x, y, x + 2.4, y + 3.6 * (t * 2 - 0.8), '170,212,255', 1, 1.8); }
    },
    wash: ({ s, now }) => {
      // 衣服从水里一件件拿出来，晾到绳子上，利未人在盆边
      land(130, 0.62); for (const x of [96, 384]) seg(x, 214, x + 2, 134, WOOD, 1, 4); g.beginPath(); g.moveTo(98, 140); g.quadraticCurveTo(242, 158, 386, 140); ink(STRAW, 1, 1.6); [[140, 146, 20], [196, 149, 23], [254, 150, 21], [312, 148, 23], [360, 144, 15]].forEach(([x, y, w], n) => linen(x, y, w, 46, now, ramp(s, 0.6 + n * 1.1, 1.8 + n * 1.1), ['#cdc0a6', '#a87664', '#c4baa8', '#7c84a0', '#b8a47e'][n])); [[136, 244, 0.72], [298, 250, 0.8]].forEach(([x, y, k], n) => { bowl(x, y, k, 0); ell(x, y + 1, 43 * k, 8.6 * k); fill('#3f78b8'); ink(LAMP, 0.9, 1.1); for (const u of [0.4, 0.7]) { ell(x + Math.sin(now * 2 + n) * 3, y + 1, 42 * k * u, 8 * k * u); ink(LAMP, 0.7, 0.9); } levite(x - 66 * k, y + 6, 6.4); levite(x + 66 * k, y + 2, 6.4); levite(x + 84 * k, y + 12, 5.4); });
    },
    bulls: ({ s, now }) => {
      // 两头小公牛一前一后牵到会幕前，旁边一碗细面
      land(110, 0.5); door(now, 322, 152, 8); const q = (n) => ramp(s, 0.2 + n * 1.2, 4 + n * 1.2), w = (n) => (q(n) > 0 && q(n) < 1 ? s * 4 : 0); ox(lerp(-60, 210, q(0)), 214, 1.15, w(0)); ox(lerp(-120, 110, q(1)), 252, 1.3, w(1)); levite(lerp(0, 270, q(0)), 206, 6.4); levite(lerp(-50, 180, q(1)), 250, 6.4); fade(ramp(s, 4, 5.6), () => bowl(312, 244, 0.7, 1, '240,230,206')); moses(364, 206, 1.8);
    },
    hands: ({ s, now }) => {
      // 会众从两边围过来；一缕缕光从他们身上传到中间的利未人
      land(106, 0.4); door(now, 206, 150, 8.4); const q = ramp(s, 0.2, 3), b = ramp(s, 3, 6.4); glow(200, 222, 110 * b, 0.5 * b, CORE); band(200, 222, 22, 56, 24, 5.2); for (let n = 0; n < 130; n++) { const e = n % 2 ? 1 : -1, x = 200 + e * (lerp(200, 86, q) + RND[n] * 270), y = 186 + RND[n + 140] * 78; folk(x, y, 0.95, 3.8); if (b > 0 && RND[n + 280] < 0.5 && Math.abs(x - 200) < 240) { const t = (now * 0.4 + RND[n + 420]) % 1; spark(lerp(x, 200 + e * 30, t), lerp(y, 222, t) - Math.sin(t * Math.PI) * 22, 2, CORE, b * Math.sin(t * Math.PI)); } }
    },
    wave: ({ s, now }) => {
      // 亚伦在前，整群利未人随着他向左、向右摇，像一片麦子
      land(108, 0.36); const w = Math.sin(s * 1.5) * 62 * (1 - ramp(s, 5.6, 7)), up = ramp(s, 0.2, 1.6) * 14; { const V = frontView({ x: 212, y: 156, k: 9.4 }); glow(...V(30, 5, 5), 120, 0.4 + 0.3 * ramp(s, 1, 6), CORE); shrine(V, now, { screen: 1 }); } glow(200 + w, 222 - up, 120, 0.4, LEVI); for (let m = 0; m < 26; m++) { const [u, v] = spot(m, 26, 11); levite(200 + u * 86 + w * (0.75 - v * 0.25), 226 + v * 22 - up, 5.2); } glow(200, 208, 150, 0.6 * ramp(s, 5, 7), CORE); priest(200 + w * 1.05, 188 - up * 0.3, 10, now);
    },
    offer: ({ s, now }) => {
      // 坛上的火旺起来，烟往上升；利未人在旁边亮起来
      land(110, 0.3); const f = ramp(s, 0.6, 4.6); altar(near({ x: 268, y: 240, k: 25 }), 0, 0, now, { poles: 0, fire: 0.25 + 0.75 * f }); C.smoke(272, 146, 40 + 130 * f, 40, now, 0.35 + 0.6 * f); band(86, 220, 20, 58, 30, 5.2, 0.55 + 0.45 * f); glow(86, 220, 90 * f, 0.4 * f, CORE); priest(168, 206, 10, now);
    },
    mine: ({ s, now }) => {
      // 百姓退到一边，利未人移到会幕这边；会幕上的光罩下来
      land(106, 0.28); const q = ramp(s, 0.4, 4.6), V = frontView({ x: 296, y: 160, k: 9.4 }), P = V(20, 5, 11); crowd(lerp(110, 40, q), 222, 60, 104, 36, 3.8, 0.8); glow(...P, 60 + 130 * q, 0.35 + 0.45 * q, CORE); shrine(V, now, { screen: 1 }); glow(290, 220, 110 * q, 0.5 * q, GOLD); band(lerp(130, 290, q), 224, 24, 66, 24, 5.2);
    },
    first: ({ s, now }) => {
      // 一家家帐篷，每家的头生子身上本来有一点金；金光一缕缕飞到右边那群利未人身上
      land(104, 0.3); const H = [[-70, 150], [30, 146], [120, 154], [-20, 206], [84, 212], [-120, 212]], b = ramp(s, 1.2, 6); H.forEach(([x, y], n) => { longTent(x, y, 0.66, 0.6); const q = ramp(s, 0.8 + n * 0.55, 3 + n * 0.55), X = x + 16, Y = y + 18; light(x - 12, Y, 4, LAMP, 0.8); light(x + 2, Y + 4, 3.4, LAMP, 0.8); glow(X, Y, 28, 0.8 * (1 - q), GOLD); light(X, Y, 5.4, q < 0.5 ? '255,232,170' : LAMP, 1); if (q > 0 && q < 1) for (let m = 0; m < 9; m++) { const t = cl(q * 1.3 - m * 0.035); if (t > 0 && t < 1) spark(lerp(X, 296, t), lerp(Y, 212, t) - Math.sin(t * Math.PI) * 40, 2.6, CORE, 1); } }); glow(300, 212, 110 * b, 0.6 * b, GOLD); band(300, 212, 24, 70, 32, 5.2);
    },
    gift: ({ s, now }) => {
      // 会幕里的光照在利未人身上，他们走到亚伦和儿子面前
      land(108, 0.4); const V = frontView({ x: 104, y: 158, k: 9.4 }), q = ramp(s, 1.2, 6.2); glow(...V(30, 5, 5), 110, 0.6, CORE); shrine(V, now, { screen: 1 }); glow(lerp(110, 282, q), 226, 100, 0.4, GOLD); glow(306, 196, 110 * q, 0.6 * q, AARON); band(lerp(96, 282, q), 232, 22, 62, 22, 5.2); priest(290, 186, 10, now); priest(322, 178, 6.6, now); priest(350, 190, 6.6, now);
    },
    guard: ({ s, now }) => {
      // 百姓往会幕走近；利未人站成一道长长的线，光接住他们，他们停在外面平平安安
      land(100, 0.36); const V = frontView({ x: 206, y: 160, k: 9.4 }), q = ramp(s, 0.2, 3.6), b = ramp(s, 1.6, 5); glow(...V(30, 5, 5), 130, 0.6, CORE); shrine(V, now, { screen: 1 }); for (let n = 0; n < 19; n++) { const t = n / 18, x = lerp(-60, 460, t) + (RND[n] - 0.5) * 10, y = 216 + (n % 2) * 13 + (RND[n + 20] - 0.5) * 5, k = cl(b * 2.2 - Math.abs(t - 0.5) * 2); if (k > 0) glow(x, y, 26, 0.5 * k, LEVI); levite(lerp(200, x, k), lerp(196, y, k), 5.4, k); } for (let n = 0; n < 70; n++) { const x = L + 20 + ((R - L - 40) * (n + RND[n])) / 70, e = 250 + RND[n + 90] * 24; folk(x, lerp(e + 60, e, q), 0.95, 3.8); }
    },
    enter: ({ s, now }) => {
      // 利未人排成一队，一个个走进会幕的院子，散到各样活儿旁边
      land(76, 0.52); const V = C.courtView({ y: 176, k: 2.9 }), D = [[88, 12], [84, 38], [66, 10], [64, 40], [50, 14], [52, 6], [40, 8], [28, 6], [22, 12], [30, 44], [12, 8], [46, 42]]; C.court(V, now, { inner: () => { shrine(V.shift(18, 20), now, { screen: 1 }); C.laver(V, 61, 25, now, {}); altar(V, 76, 25, now, { poles: 0, fire: 0.8 }); D.forEach(([X, Y], n) => { const q = ramp(s, n * 0.32, 2.8 + n * 0.32), A = V(106, 25), B = V(98, 25), E = V(X, Y), t = q * 2, p = t < 1 ? [lerp(A[0] + 60 + n * 9, B[0], t), lerp(A[1] + 30 + n * 4, B[1], t)] : [lerp(B[0], E[0], t - 1), lerp(B[1], E[1], t - 1)]; if (q > 0.95) glow(p[0], p[1], 26, 0.7, LEVI); levite(p[0], p[1], 5.6); }); } }); priest(...V(68, 32), 5.4, now);
    },
    age: ({ s, now }) => {
      // 年轻的一个个从帐篷那边走到会幕前，接过活儿
      land(110, 0.5); door(now, 300, 158, 9); [[-40, 160, 0.7], [54, 164, 0.8]].forEach(([x, y, k]) => longTent(x, y, k, 0.6)); for (let n = 0; n < 9; n++) { const q = ramp(s, 0.2 + n * 0.45, 2.8 + n * 0.45), x = lerp(40 + (n % 3) * 16, 208 + (n % 5) * 36, q), y = lerp(190 + (n % 3) * 8, 212 + Math.floor(n / 5) * 22 + (n % 2) * 6, q); if (q > 0.9) glow(x, y, 26, 0.5, LEVI); levite(x, y, lerp(4.4, 6, q)); } priest(260, 204, 8, now);
    },
    rest: ({ s, now }) => {
      // 傍晚，年长的几位从会幕那边慢慢走回来，在帐篷前坐下，灯亮起来
      const q = ramp(s, 0.4, 5.6); sky(0.4 + 0.5 * q); dawn(0.6 - 0.42 * q); far(110, 0.7); earth(116, '#30263a', SAND, 0.55); glow(20, 116, 150 * (1 - q * 0.6), 0.5 * (1 - q * 0.5), '246,170,110'); door(now, 330, 150, 7); longTent(92, 186, 1.35, 0.2 + 0.75 * q); [[62, 226], [88, 236], [116, 228], [144, 238]].forEach(([x, y], n) => { const t = ramp(s, 0.2 + n * 0.5, 4.2 + n * 0.5); C.prints((u) => [lerp(300, x, u), lerp(200, y + 6, u)], t, LEVI, 0.8, 0.1); levite(lerp(300 + n * 8, x, t), lerp(196, y, t), 6.6, 0.9); });
    },
    watch: ({ s, now }) => {
      // 夜里，年长的几位站在会幕外面守着；年轻的在里面走动；星星和月亮慢慢移
      const q = cl(s / 7); sky(1); dawn(0.1); far(108, 0.6); earth(114, '#251f34', SAND, 0.5); moonAt(lerp(60, 150, q), lerp(74, 44, q), 13, 0.28, 1); const V = view({ x: 214, y: 210, k: 9.6 }); shrine(V, now, { linen: 0, cut: 1, veil: 1, table: 1, lamps: 7, incense: 1 }); glow(...V(20, 5, 4), 130, 0.45, GOLD); for (let n = 0; n < 3; n++) { const t = s * 0.6 + n * 2, [x, y] = V(20 + Math.sin(t) * 7, 4 + Math.cos(t * 0.8) * 2.6, 0.6); levite(x, y, 5); } [[44, 214], [94, 244], [204, 262], [340, 250]].forEach(([x, y], n) => { const k = ramp(s, 0.8 + n * 1.1, 2.4 + n * 1.1); glow(x, y, 46 * k, 0.6 * k, LEVI); levite(lerp(n < 2 ? -30 : 430, x, k), y, 6.8, 0.95); });
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
