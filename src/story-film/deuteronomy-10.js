// 《申命记》第 10 章故事版的画面：再凿两块石版、木柜、亚伦去世、利未支派抬约柜、上帝要的是什么、爱寄居的人、从七十个人到满天的星。
// 摩西 金加一根杖，亚伦 橙，以利亚撒 浅橙，以色列人 蓝白，寄居的外人 青，埃及人 红。上帝没有样子，只有云、火和光。
// 约柜照这里说的先画成一个素木柜（没有金）；后来利未人抬的那只用 joshua 那套 J.ark，和《民数记》《约书亚记》同一只。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { AARON, CORE, SAND, STRAW, WOOD, moab } from './deuteronomy-1.js';
import { lawProps } from './exodus-20.js';

const RND = (() => { const r = seeded(5910); return Array.from({ length: 1600 }, () => r()); })();
const WARM = '255,226,158', TEAL = '120,206,200', ELEAZAR = '246,186,120';

export const BEATS = [
  { at: '你要凿两块石版', set: 'cut', dur: 8, p: {} },
  { at: '我先用皂荚木做了一个柜', set: 'box', dur: 8, p: {} },
  { at: '上帝照先前那样', set: 'write', dur: 7.5, p: {} },
  { at: '把石版放进柜里', set: 'put', dur: 7.5, p: {} },
  { at: '后来百姓走到摩西拉', set: 'aaron', dur: 8, p: {} },
  { at: '他们又往前走', set: 'streams', dur: 7.5, p: {} },
  { at: '上帝把利未支派分出来', set: 'levi', dur: 8, p: {} },
  { at: '别的支派都分到地', set: 'share', dur: 7.5, p: {} },
  { at: '我在山上又是四十天', set: 'arise', dur: 8, p: {} },
  { at: '上帝向你要的是什么呢', set: 'ask', dur: 7.5, p: {} },
  { at: '还要爱他，全心侍奉他', set: 'good', dur: 7.5, p: {} },
  { at: '天和天上的天', set: 'heavens', dur: 8.5, p: {} },
  { at: '所以你们要割去心上的包皮', set: 'husk', dur: 7.5, p: {} },
  { at: '他是「万神之神', set: 'bribe', dur: 7.5, p: {} },
  { at: '他替孤儿寡妇主持公道', set: 'gift', dur: 8, p: {} },
  { at: '所以你们也要爱寄居的人', set: 'stranger', dur: 8, p: {} },
  { at: '要紧紧跟着他', set: 'praise', dur: 8, p: {} },
  { at: '你们祖先下埃及时', set: 'stars', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, light, path, seg, sky } = K;
  const M = moab(K), S = lawProps(K), { J, X, curve, earth, fade, glow, haze, longTent, mass, moses, one, prints, quad, shape, sinai, slab } = M;
  const EDGE = '176,166,204', ACA = '#8a5a34', PINE = '255,214,150';
  /** 素木柜：正面三块板，底边正中在 (x, y)，宽 w 高 h；open=1 盖子掀在后面 */
  const chest = (x, y, w, h, open, n = 9) => { const d = h * 0.36; quad([[x - w / 2, y - h], [x + w / 2, y - h], [x + w / 2 + d, y - h - d * 0.7], [x - w / 2 + d, y - h - d * 0.7]], '#2a1a14', PINE, 1, 1.4); if (open > 0.02) quad([[x - w / 2 + d, y - h - d * 0.7], [x + w / 2 + d, y - h - d * 0.7], [x + w / 2 + d * 1.5, y - h - d * 0.7 - h * 0.62 * open], [x - w / 2 + d * 1.5, y - h - d * 0.7 - h * 0.62 * open]], '#6e4628', PINE, 1, 1.4); else quad([[x - w / 2 - 3, y - h], [x + w / 2 + 3, y - h], [x + w / 2 + d, y - h - d * 0.7 - 3], [x - w / 2 + d - 3, y - h - d * 0.7 - 3]], '#a06c40', PINE, 1, 1.4); };
  const front = (x, y, w, h) => { const d = h * 0.36; quad([[x + w / 2, y], [x + w / 2 + d, y - d * 0.7], [x + w / 2 + d, y - h - d * 0.7], [x + w / 2, y - h]], '#5e3a22', PINE, 1, 1.4); for (let n = 0; n < 3; n++) quad([[x - w / 2, y - h + n * h / 3], [x + w / 2, y - h + n * h / 3], [x + w / 2, y - h + (n + 1) * h / 3], [x - w / 2, y - h + (n + 1) * h / 3]], ACA, PINE, 1, 1.3); for (let n = 0; n < 9; n++) { const yy = y - h + (n % 3 + 0.35 + RND[n] * 0.35) * h / 3, xx = x - w / 2 + 8 + RND[n + 20] * w * 0.6; shape([[xx, yy], [xx + 12, yy - 2, xx + 26, yy]]); ink('60,34,20', 0.7, 1); } };
  /** 一条弯弯的水 */
  const stream = (P, w0, w1, now) => { for (let n = 0; n < 40; n++) seg(...P(n / 40), ...P((n + 1) / 40), LAMP, 1, lerp(w0, w1, n / 40) + 2.6); for (let n = 0; n < 40; n++) seg(...P(n / 40), ...P((n + 1) / 40), '46,106,172', 1, lerp(w0, w1, n / 40)); for (let n = 0; n < 26; n++) { const t = (now * 0.1 + RND[n + 300]) % 1, [x, y] = P(t); ell(x + (RND[n + 340] - 0.5) * lerp(w0, w1, t) * 0.7, y, 2 + 3 * t, 0.9); fill(`rgba(${LAMP},0.5)`); } };
  /** 搭在绳子上的一件外衣：两根木桩一条绳，毛料垂下来，有条纹和穗子 */
  const cloak = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 46, -8, e * 48, 72, '70,46,30', 1, 5); seg(e * 46, -8, e * 48, 72, WOOD, 1, 3); } shape([[-46, -2], [0, 6, 46, -2]]); ink(STRAW, 1, 1.6); shape([[-32, 0], [0, 6, 32, 0], [36, 26, 33, 50], [22, 46, 14, 52], [4, 47, -6, 52], [-18, 46, -34, 51], [-35, 26, -32, 0]]); g.closePath(); fill('#a88a5c'); ink('255,244,214', 1, 1.5); for (const [d, c, w] of [[14, '170,66,56', 4], [21, '60,110,120', 2.4], [38, '170,66,56', 4]]) { shape([[-33, d], [0, d + 6, 34, d]]); ink(c, 1, w); } for (const u of [-18, 0, 17]) { shape([[u, 6], [u + 4, 26, u - 1, 48]]); ink('90,64,40', 0.6, 1.2); } for (let n = 0; n < 14; n++) seg(-32 + n * 5, 50, -32 + n * 5, 57, '255,236,196', 0.9, 1); });

  return {
    cut({ s, now }) {
      // 先前摔碎的还在地上；一大块粗石头被敲开，碎块掉下去，露出两块平平的新石版
      const k = cl((s - 0.4) / 6.2); sky(0.7); K.dawn(0.2); S.land(196, '#33293a'); glow(200, 130, 190, 0.3 + 0.2 * k, GOLD); for (const x of [152, 250]) slab(x, 142, 1.75, { blank: 1 }); const W = 6, H = 4, N = W * H, PX = (c, r) => 100 + c * 34 + (RND[c * 7 + r + 60] - 0.5) * (c % W ? 17 : 24), PY = (c, r) => (r ? 70 : 62) + r * 36 + (RND[c * 7 + r + 110] - 0.5) * (r % H ? 17 : 22); for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) { const n = r * W + (r % 2 ? W - 1 - c : c), a = cl((k * (N + 3) - n) / 3), P = [[PX(c, r), PY(c, r)], [PX(c + 1, r), PY(c + 1, r)], [PX(c + 1, r + 1), PY(c + 1, r + 1)], [PX(c, r + 1), PY(c, r + 1)]], cx = 117 + c * 34, cy = 88 + r * 36, e = c < W / 2 ? -1 : 1; if (a > 0) { at(cx + e * a * (30 + RND[n + 160] * 60), lerp(cy, 226 + RND[n + 190] * 34, a * a), e * a * 3, () => { g.scale(1 - a * 0.6, 1 - a * 0.6); path(P.map(([p, q]) => [p - cx, q - cy])); g.closePath(); fill('#565068'); ink(EDGE, 0.9, 1.2); }); } else { path(P); g.closePath(); fill(['#565068', '#524d65', '#5a546c'][n % 3]); ink('86,80,104', 1, 1.2); } }
      X.shards(34, 250, 0.7, 1, -1, 200); if (k < 1) { const n = Math.min(N - 1, Math.floor(k * N)), r = Math.floor(n / W), c = r % 2 ? W - 1 - (n % W) : n % W, hit = Math.abs(Math.sin(s * 7)); at(117 + c * 34, 88 + r * 36, 0.7, () => { g.scale(1.7, 1.7); glow(0, 0, 16, 0.9 * (1 - hit), '255,226,160'); path([[0, 0], [-3, -8], [-3, -34], [3, -34], [3, -8]]); g.closePath(); fill('#c08a4c'); ink('255,226,170', 1, 1.2); at(0, -40 - hit * 16, 0, () => { shape([[-11, 5], [-14, -6, 0, -9], [14, -7, 12, 5], [0, 9, -11, 5]]); g.closePath(); fill('#8a849c'); ink(EDGE, 1, 1.3); seg(12, -1, 40, 4, WOOD, 1, 4); }); }); } moses(346, 214, 2.3);
    },
    box({ s, now }) {
      // 一棵皂荚木旁边，木板一块块落下来，拼成一只素木柜；盖子最后盖上
      const k = ramp(s, 0.2, 5.4), c = ramp(s, 5.4, 6.8); sky(0.7); K.dawn(0.35); X.far(150, 0.5); S.land(154, '#3a2f38'); S.tree(54, 206, 1.5, now, 1); const x = 216, y = 234, w = 150, h = 72, d = 26; glow(x, y - 40, 150, 0.45, GOLD); if (k > 0.3) chest(x, y, w, h, c < 0.98 ? Math.max(0.03, ramp(k, 0.8, 1) * (1 - c)) : 0); if (k > 0.55) quad([[x + w / 2, y], [x + w / 2 + d, y - d * 0.7], [x + w / 2 + d, y - h - d * 0.7], [x + w / 2, y - h]], '#5e3a22', PINE, 1, 1.4); for (let n = 0; n < 3; n++) { const a = ramp(k, n * 0.25, n * 0.25 + 0.22), y1 = y - h + (2 - n) * h / 3, x0 = 270 - n * 18, y0 = 262 - n * 9; if (a >= 1) continue; const px = lerp(x0, x, a), py = lerp(y0, y1 + h / 6, a) - Math.sin(Math.PI * a) * 50; quad([[px - w / 2, py - h / 6], [px + w / 2, py - h / 6], [px + w / 2, py + h / 6], [px - w / 2, py + h / 6]], ACA, PINE, 1, 1.3); } if (k >= 0.72) front(x, y, w, h); else for (let n = 0; n < 3; n++) if (k >= n * 0.25 + 0.22) quad([[x - w / 2, y - h + (2 - n) * h / 3], [x + w / 2, y - h + (2 - n) * h / 3], [x + w / 2, y - h + (3 - n) * h / 3], [x - w / 2, y - h + (3 - n) * h / 3]], ACA, PINE, 1, 1.3); moses(344, 226, 2.2);
    },
    write({ s, now }) {
      // 云和火里，两块空的新石版从上往下亮出字来；底下摩西等着
      const k = ramp(s, 0.4, 6), l = cl(k * 2), r = cl(k * 2 - 1); sky(0.6); haze(200, 30, 330, 130, 1.3); X.cloud(30, 104, 130, 50, now, 0.6, 1, 26); X.cloud(372, 104, 130, 50, now, 0.6, 1, 26, 70); X.cloud(-160, 96, 150, 56, now, 0.4, 1, 26, 140); X.cloud(560, 96, 150, 56, now, 0.4, 1, 26, 200); for (const [x, y] of [[96, 142], [308, 142]]) for (let n = 0; n < 4; n++) S.tongue(x - 24 + n * 16, y, 34 + (n % 2) * 14, 13, now * 3 + n * 2, 0.9); path([[L, 226], [60, 222], [150, 214], [250, 214], [350, 222], [R, 228], [R, 460], [L, 460]]); g.closePath(); fill('#2a3050'); ink(PALE, 1, 1.6); slab(150, 122, 1.75, { lit: l }); slab(250, 122, 1.75, { lit: r }); const u = k < 0.5 ? l : r, q = (u * 9) % 1; if (k > 0 && k < 1) { const x = (k < 0.5 ? 150 : 250) + (q - 0.5) * 62, y = 122 + lerp(-44, 44, u); glow(x, y, 30, 0.9, CORE); light(x, y, 3.6, '255,250,226', 1); } glow(200, 120, 160, 0.4 * k, CORE); moses(200, 242, 2.2);
    },
    put({ s, now }) {
      // 山下，两块亮着字的石版一前一后落进素木柜；盖子合上，光从缝里透出来
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 1.8, 4.2), c = ramp(s, 4.8, 6.4), x = 190, y = 238, w = 168, h = 78; sky(0.8); sinai(330, 150, 190, 104, now, { cloud: 0.7, fire: 0.5 }); S.land(154, '#2e2636'); glow(x, y - 50, 170, 0.5, GOLD); chest(x, y, w, h, 1 - c); g.save(); g.beginPath(); g.rect(L - 300, -400, R - L + 600, 400 + y - h + 1); g.clip(); if (c < 0.9) { slab(x - 32, lerp(70, 206, a), 1.12, { lit: 1 }); slab(x + 44, lerp(50, 206, b), 1.12, { lit: 1 }); } g.restore(); front(x, y, w, h); if (c > 0.9) chest(x, y, w, h, 0); front(x, y, w, h); seg(x - w / 2, y - h, x + w / 2, y - h, CORE, c, 2); glow(x, y - h, 110, 0.5 * c, CORE); moses(332, 232, 2.3);
    },
    aaron({ s, now }) {
      // 旷野的营地：亚伦的光慢慢暗下去，只剩一个空圈；以利亚撒的光亮起来，走到坛前，坛上的火接着烧
      const k = ramp(s, 0.4, 3.6), b = ramp(s, 3.4, 6.4); M.wild(130, now, { k: 0.25, n: 8 }); for (const [x, y] of [[-160, 172], [-70, 168], [20, 166], [420, 168], [510, 172]]) longTent(x, y, 0.85, 0.5); if (k < 1) one(112, 214, AARON, 11, 1 - k, now); if (k > 0.5) { ell(112, 214, 11, 11); ink(AARON, 0.9 * ramp(k, 0.5, 1), 1.6); } mass(76, 246, 90, 8, 30, { r: 4.2, c: LAMP, seed: 100, now, a: lerp(1, 0.65, k) }); J.altar(300, 214, 1.2, now, { fire: lerp(0.35, 1, b), smoke: 0.5 }); one(lerp(160, 244, b), lerp(222, 208, b), ELEAZAR, lerp(7, 10.5, b), 1, now); glow(lerp(160, 244, b), 210, 70, 0.6 * b, ELEAZAR); moses(48, 214, 2);
    },
    streams({ s, now }) {
      // 干地慢慢退到身后；队伍走进一处地方，好几条溪水弯弯地流，岸边长着树和草
      const k = ramp(s, 0.1, 6.6); J.day(0.45); J.ridge(124, 44, { seed: 4.4 }); earth(128, '#3b4a3c', '150,190,130', 0.5); stream((t) => [lerp(140, 60, t) + Math.sin(t * 7) * 20, lerp(130, 300, t)], 3, 26, now); stream((t) => [lerp(236, 268, t) + Math.sin(t * 6 + 1) * 24, lerp(130, 300, t)], 3, 28, now); stream((t) => [lerp(330, 450, t) + Math.sin(t * 6 + 2) * 18, lerp(130, 300, t)], 3, 26, now); for (const [x, y, z] of [[30, 172, 0.8], [186, 160, 0.7], [312, 176, 0.85], [-90, 180, 0.9], [500, 170, 0.9], [610, 190, 1]]) J.datePalm(x, y, z, now); for (let n = 0; n < 60; n++) J.rush(L + n * 21 + RND[n] * 9, 206 + RND[n + 80] * 46, 7 + RND[n + 40] * 5, now, n); for (let n = 0; n < 40; n++) { const a = ramp(k * 1.4 - RND[n + 200] * 0.4, 0, 1), x1 = [176, 196, 330, 20][n % 4] + (RND[n + 240] - 0.5) * 50, y1 = 220 + RND[n + 280] * 28; one(lerp(x1 - 330, x1, a), y1, LAMP, 4.6, 1, now); } moses(lerp(-60, 178, k), 204, 1.9);
    },
    levi({ s, now }) {
      // 一大群蓝白的光里，走出一小队镶金边的；他们把杠抬起来，约柜离了地，走在前面
      const a = ramp(s, 0.2, 3), b = ramp(s, 3, 4.4), w = ramp(s, 4.4, 7.6); sky(0.8); K.dawn(0.3); X.far(150, 0.5); earth(152, '#33293a', SAND, 0.6); for (const x of [-150, -50, 50, 340, 440, 540]) longTent(x, 180, 0.85, 0.7); mass(200, 250, 330, 9, 90, { r: 4.3, seed: 120, now }); const x = lerp(170, 226, w), y = lerp(222, 214, b); glow(x, y - 20, 120, 0.5 + 0.3 * b, GOLD); J.ark(x, y, 1.25, now, { walk: w > 0 && w < 1 ? 1 : 0, a: 1, glow: 1, men: 0 }); for (let n = 0; n < 8; n++) { const e = n < 4 ? -1 : 1, q = n % 4, x1 = x + e * (46 + (q % 2) * 14), y1 = y + (q > 1 ? 8 : -4) - 4, x0 = 60 + n * 38, y0 = 248; one(lerp(x0, x1, a), lerp(y0, y1, a), a > 0.3 ? WARM : LAMP, 5.6, 1, now); } moses(364, 218, 2);
    },
    share({ s, now }) {
      // 一片地从左到右一块块亮成别的支派的田；利未那一小群没有地，光从上面落在他们身上
      const k = ramp(s, 0.2, 4), b = ramp(s, 3.6, 6.8); J.day(0.35); X.far(116, 0.5); earth(118, '#2f3a36', '150,180,130', 0.4); const C = ['#5a7a4c', '#7c7444', '#4c6e5e', '#86683e', '#5f7a3e', '#6b6a4a']; const GX = (c, r) => 200 + (c - 5) * (68 + r * 17) + (RND[c * 5 + r + 30] - 0.5) * 50, GY = (c, r) => 126 + r * 27 + r * r * 5 + (RND[c * 5 + r + 70] - 0.5) * (r ? 13 : 2);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) { if (r === 2 && c > 2 && c < 7) continue; const n = r * 10 + c, a = ramp(k * 1.35 - c * 0.1 - r * 0.04, 0, 0.3), P = [[GX(c, r), GY(c, r)], [GX(c + 1, r), GY(c + 1, r)], [GX(c + 1, r + 1), GY(c + 1, r + 1)], [GX(c, r + 1), GY(c, r + 1)]]; g.globalAlpha = lerp(0.12, 0.85, a); quad(P, C[(c * 5 + r * 2) % 6], '230,220,160', 0.55, 1.1); g.globalAlpha = 1; for (let m = 1; m < 6; m++) { const u = m / 6; seg(lerp(P[0][0], P[1][0], u), lerp(P[0][1], P[1][1], u) + 2, lerp(P[3][0], P[2][0], u), lerp(P[3][1], P[2][1], u) - 2, '230,220,160', 0.24 * a, 1); } if ((c + r) % 2 === 0) { const cx = (P[0][0] + P[2][0]) / 2, cy = (P[0][1] + P[2][1]) / 2; for (let m = 0; m < 5; m++) one(cx + (RND[n * 5 + m] - 0.5) * 44, cy + (RND[n * 5 + m + 200] - 0.5) * 14, LAMP, 3.8, lerp(0.15, 1, a), now); } }
      haze(200, lerp(40, 220, b), 100, lerp(30, 60, b), 1.3 * b); J.motes(200, 80, 26, 140, 1, 2.2, now, b); for (let n = 0; n < 9; n++) one(166 + (n % 5) * 17 + (n > 4 ? 8 : 0), 230 + Math.floor(n / 5) * 15, b > 0.4 ? WARM : LAMP, 5.4, lerp(0.6, 1, b), now); J.ark(200, 214, 0.7, now, { walk: 0, a: 1, glow: b, men: 0 });
    },
    arise({ s, now }) {
      // 摩西从山上下来，走到营地前头；帐棚里的人跟着起身，排成长长一队往右走
      const a = ramp(s, 0.1, 3), k = ramp(s, 3, 7.6); sky(0.9 - 0.4 * k); K.dawn(0.4 * k); X.far(150, 0.5); sinai(80, 152, 170, 108, now, { cloud: 0.8, fire: lerp(0.8, 0.3, a) }); earth(154, '#332a3a', SAND, 0.6); for (const [x, y] of [[-170, 190], [-70, 186], [10, 192], [110, 188], [-20, 232], [90, 236]]) longTent(x, y, 0.85, 0.7); const P = curve([90, 60], [130, 120], [150, 170], [210, 214]), [mx, my] = a < 1 ? P(a) : [lerp(210, 356, k), lerp(214, 206, k)]; prints(P, a, GOLD, 1.3, 0.06); const Q = (t) => [mx - 16 - t * 260, my + 14 + Math.sin(t * 6) * 12]; for (let n = 0; n < 70; n++) { const t = (n + RND[n]) / 70, [x1, y1] = Q(t), x0 = -160 + RND[n + 100] * 360, y0 = 204 + RND[n + 180] * 44, q = ramp(k * 1.5 - t * 0.4, 0, 0.5); one(lerp(x0, x1, q), lerp(y0, y1 + (RND[n + 260] - 0.5) * 14, q), LAMP, 4.4, 1, now); } moses(mx, my, 2.2);
    },
    ask({ s, now }) {
      // 摩西问众人；一条弯弯的路从他们脚下亮起来，一直到山那边，有人走上去
      const k = ramp(s, 0.8, 5), w = ramp(s, 2.4, 7.2); sky(1); X.far(118, 0.7); J.ridge(122, 30, { c: '#252a44', seed: 7 }); earth(124, '#28243a', SAND, 0.6); const P = (t) => [lerp(168, 268, t) + Math.sin(t * 6.2) * lerp(74, 14, t), lerp(330, 122, t ** 0.7)]; for (let n = 0; n < 60; n++) { if (n / 60 > k) break; seg(...P(n / 60), ...P((n + 1) / 60), GOLD, 0.24, lerp(34, 4, n / 60)); seg(...P(n / 60), ...P((n + 1) / 60), GOLD, 0.35, lerp(20, 2.4, n / 60)); } prints(P, w, GOLD, 1.4, 0.04); glow(268, 116, 100, 0.8 * k, GOLD); for (let n = 0; n < 34; n++) { const x = 20 + RND[n] * 330, y = 226 + RND[n + 40] * 32; if (n < 14) { const t = cl(w * 1.2 - n * 0.055) * (1 - n * 0.055), [px, py] = P(t); one(lerp(x, px, ramp(t, 0, 0.1)), lerp(y, py, ramp(t, 0, 0.1)), t > 0.05 ? WARM : LAMP, lerp(5, 2.8, t), 1, now); } else one(x, y, LAMP, 4.8, 1, now); } moses(68, 206, 2.3);
    },
    good({ s, now }) {
      // 一家人的院子：诫命的字卷摊开，光从它那里漫到屋子、田和树上，枝子结满果
      const k = ramp(s, 0.4, 6.6); J.day(0.25 + 0.3 * k); X.far(150, 0.6); earth(152, k > 0.5 ? '#36443a' : '#33343a', '160,190,130', 0.5); for (let n = 0; n < 13; n++) M.wheat(L + 20 + n * 100 + (n % 2) * 12, 172, 80, now, lerp(0.15, 1, k)); X.home(92, 206, 1.1, { lit: k }); J.olive(316, 214, lerp(0.9, 1.5, k), now); J.olive(500, 206, lerp(0.8, 1.2, k), now); J.olive(-90, 206, lerp(0.8, 1.2, k), now); glow(200, 232, lerp(50, 230, k), 0.5, GOLD); for (let n = 0; n < 6; n++) one(140 + n * 26 + (n % 2) * 4, 216 + (n % 3) * 5, k > n * 0.14 ? WARM : LAMP, 6, 1, now); quad([[156, 236], [246, 236], [254, 260], [148, 260]], '#d2b98a', STRAW, 1, 1.4); shape([[246, 231], [260, 230, 262, 237], [268, 256, 266, 262], [262, 268, 252, 264], [245, 248, 246, 231]]); g.closePath(); fill('#b8965e'); ink('90,56,30', 1, 1.6); seg(255, 236, 259, 260, '90,56,30', 0.6, 1.2); for (let r = 0; r < 4; r++) for (let n = 0; n < 9; n++) if (RND[r * 11 + n + 600] > 0.2) seg(166 + n * 8 - r, 240 + r * 5.4, 170 + n * 8 - r, 240 + r * 5.4 + (n % 2 ? 2 : -1), '90,56,30', 0.9, 1.1);
    },
    heavens({ s, now }) {
      // 满天的星一层比一层远，底下是整片大地；后来一缕光单单落到三位走路的祖先身上，他们身后长出一长队人
      const k = ramp(s, 0, 3), b = ramp(s, 3, 4.6), c = ramp(s, 4.4, 8); sky(1); for (let n = 0; n < 460; n++) { const x = L + RND[(n * 3) % 1500] * (R - L), y = -90 + RND[(n * 3 + 1) % 1500] * 244, a = ramp(k * 1.3 - RND[(n * 3 + 2) % 1500], 0, 0.25), r = 0.8 + RND[(n + 700) % 1500] * 1.5; if (a > 0) { ell(x, y, r, r); fill(`rgba(${n % 5 ? '226,234,252' : '255,232,184'},${a * (0.65 + 0.3 * Math.sin(now * 1.7 + n))})`); } } J.ridge(164, 54, { c: '#23304a', seed: 2 }); earth(168, '#24303a', '130,170,140', 0.5); for (const [x, y, z] of [[40, 208, 0.5], [420, 204, 0.6], [-120, 210, 0.7], [560, 212, 0.7]]) J.olive(x, y, z, now); haze(292, lerp(40, 206, b), 70, lerp(30, 60, b), 1.4 * b); const P = (t) => [lerp(316, -60, t), 212 + Math.sin(t * 6) * 14 + t * 18]; for (let n = 0; n < 80; n++) { const t = 0.2 + (n + RND[n]) / 80 * 0.8, a = ramp(c * 1.3 - t, 0, 0.2), [x, y] = P(t); one(x, y + (RND[n + 200] - 0.5) * 22, LAMP, 4.2, a, now); } [[0, 7.6], [0.07, 7], [0.14, 6.6]].forEach(([t, r], n) => { const [x, y] = P(t); one(x, y + (n % 2) * 5, GOLD, r, lerp(0.8, 1, b), now); });
    },
    husk({ s, now }) {
      // 一粒种子外面裹着一层厚硬的壳，里面的光透不出来；壳裂开掉下去，里面发了芽
      const k = ramp(s, 1, 4), b = ramp(s, 3.6, 7), j = k > 0 && k < 1 ? Math.sin(s * 30) * 1.2 : 0; sky(0.6); g.fillStyle = '#3a2a24'; g.fillRect(L - 300, 150, R - L + 600, 500); seg(L - 300, 150, R + 300, 150, SAND, 0.8, 1.6); for (let n = 0; n < 130; n++) { ell(L + RND[n] * (R - L), 158 + RND[n + 140] * 130, 2 + RND[n + 300] * 5, 1.4 + RND[n + 300] * 3); fill(RND[n + 500] > 0.5 ? 'rgba(20,12,12,0.5)' : 'rgba(150,112,80,0.35)'); } glow(200, 212, lerp(30, 190, k), 0.3 + 0.5 * k, GOLD); shape([[176, 214], [180, 186, 202, 184], [226, 188, 226, 214], [222, 236, 200, 240], [180, 236, 176, 214]]); g.closePath(); fill('#e2b45e'); ink('255,246,210', 1, 1.6); shape([[186, 204], [194, 196, 208, 196]]); ink('255,250,226', 0.8, 1.4); if (b > 0) { shape([[202, 186], [206, 166 - 30 * b, 200, lerp(184, 108, b)]]); ink('150,206,110', 1, 5); for (const e of [-1, 1]) at(200, lerp(180, 110, b), e * lerp(0.3, 1.1, b), () => { shape([[0, 0], [-10 * b, -18 * b, 0, -38 * b], [10 * b, -18 * b, 0, 0]]); g.closePath(); fill('#7cae54'); ink('210,240,170', 1, 1.3); }); for (const e of [-1, 0, 1]) { shape([[200 + e * 6, 238], [200 + e * 16, 250, 200 + e * 24 * b, 238 + 28 * b]]); ink('230,210,170', b, 2); } } for (const e of [-1, 1]) at(200 + e * 38 * k + j, 214 + 22 * k * k, e * 0.9 * k, () => { shape([[0, -44], [e * 40, -44, e * 44, 0], [e * 42, 42, 0, 42], [4, 28, -3, 14], [6, 0, -2, -14], [5, -30, 0, -44]]); g.closePath(); fill('#4c3a34'); ink('196,164,132', 1, 2); for (let n = 0; n < 4; n++) { shape([[e * 10, -28 + n * 17], [e * 22, -32 + n * 17, e * 34, -24 + n * 15]]); ink('196,164,132', 0.45, 1.2); } });
    },
    bribe({ s, now }) {
      // 一个戴大光的富人把一盆银子推到前面，另一边一个小光两手空空；银子原样退回去，两个人得到一样的光
      const a = ramp(s, 0.2, 2.4), b = ramp(s, 3, 5), c = ramp(s, 4.4, 6.8); sky(0.8); haze(200, 20, 260, 100, 1.2); X.far(160, 0.5); earth(162, '#2c2636', SAND, 0.6); for (const [x, e] of [[92, 1], [308, 0]]) glow(x, 226, 64, 0.55 * c, CORE); J.motes(92, 60, 12, 150, 1, 2.1, now, c); J.motes(308, 60, 12, 150, 1, 2.1, now, c); const x = lerp(lerp(120, 206, a), 124, b); X.bowl(x + 2, 254, 0.9, 0); S.silver(x + 2, 249, 34, 1.5, 9); one(66, 216, GOLD, 13, 1, now); ell(66, 216, 19, 19); ink(GOLD, 0.8, 1.4); one(308, 230, c > 0.4 ? WARM : LAMP, 7, lerp(0.55, 1, c), now);
    },
    gift({ s, now }) {
      // 夜里的城墙外：孤儿、寡妇的小光旁有一只空碗，外人的青光走来；光落下来，席子上有了饼和一件搭在绳上的外衣
      const w = ramp(s, 0, 2.4), k = ramp(s, 2.2, 6.2); sky(0.9); X.far(150, 0.5); earth(152, '#2e2636', SAND, 0.6); X.home(-60, 188, 1, { lit: 0.6 }); X.home(400, 186, 1, { lit: 0.6 }); X.home(520, 188, 1, { lit: 0.6 }); haze(200, lerp(30, 220, k), 170, lerp(40, 64, k), 1.2 * k); J.motes(200, 70, 30, 150, 1.2, 2.2, now, k); J.mat(196, 256, 124); one(58, 212, LAMP, 8, lerp(0.5, 1, k), now); one(78, 226, LAMP, 5.6, lerp(0.5, 1, k), now); prints((t) => [lerp(430, 338, t), 226], w, TEAL, 1.3, 0.1); one(lerp(430, 336, w), 218, TEAL, 8.4, lerp(0.6, 1, k), now); X.bowl(122, 246, 0.44, ramp(k, 0.2, 0.7)); [[166, 250], [194, 252], [180, 240]].forEach(([x, y], n) => { const a = ramp(k, 0.3 + n * 0.12, 0.55 + n * 0.12); if (a > 0) fade(a, () => J.loaf(x, lerp(y - 60, y, a), 11)); }); const a = ramp(k, 0.55, 1); if (a > 0) fade(a, () => cloak(272, 170, 1));
    },
    stranger({ s, now }) {
      // 先是在埃及，蓝白的光挤在红光中间搬砖；转到现在，自己的帐棚前，一个青色的外人走来，大家挪开，给他留了位子
      const q = ramp(s, 3, 4); if (q < 1) { sky(0.8); K.dawn(0.3); X.pyramid(330, 162, 0.7); X.pylon(110, 176, 0.8); earth(172, '#4a3a34', SAND, 0.6); X.stack(286, 214, 1); for (let n = 0; n < 16; n++) one(60 + n * 17 + (s * 10) % 17, 232 + (n % 2) * 12, LAMP, 5, 0.8, now); for (const x of [40, 160, 340]) J.foe(x, 212, 7, 1); } if (q > 0) fade(q, () => { sky(1); g.fillStyle = '#0c1230'; g.fillRect(L - 300, -400, R - L + 600, 560); sky(1); X.far(154, 0.6); earth(156, '#2e2636', SAND, 0.6); for (const x of [-150, -40, 70, 330, 440, 550]) longTent(x, 188, 1, 0.8); X.fire(200, 236, 0.9, now); const w = ramp(s, 4, 6.6); prints((t) => [lerp(410, 262, t), 246], w, TEAL, 1.3, 0.1); for (let n = 0; n < 11; n++) { const t = Math.PI * (0.12 + n * 0.17), gap = n < 2 ? -0.1 : 0; if (n === 1) continue; const x = 200 + Math.cos(t + gap) * 76, y = 232 + Math.sin(t + gap) * 23; one(x, y, w > 0.7 ? WARM : LAMP, 6, 1, now); } one(lerp(410, 262, w), lerp(246, 248, w), TEAL, 8, 1, now); J.loaf(228, 254, 9); J.loaf(174, 256, 9); });
    },
    praise({ s, now }) {
      // 云柱走在前面，人紧紧跟着；两边的海水像墙一样分开，天上落下白白的小粒
      const k = ramp(s, 0.2, 7); sky(0.8); K.dawn(0.25); X.far(150, 0.5); earth(152, '#33293a', SAND, 0.6); for (const e of [-1, 1]) { const W = (u) => 200 + e * u; const P = [[W(700), 84], [W(420), 88], [W(260), 82], [W(176), 92], [W(150), 118], [W(146), 160], [W(164), 214], [W(190), 262], [W(214), 330], [W(700), 330]]; path(P); g.closePath(); fill('#24528e'); path(P.slice(0, 9)); ink(LAMP, 1, 1.8); for (let n = 0; n < 9; n++) { shape([[W(700), 104 + n * 22], [W(420), 98 + n * 23, W(300), 110 + n * 22], [W(220), 116 + n * 21, W(160 + n * 5), 108 + n * 20]]); ink(LAMP, 0.3, 1.1); } for (let n = 0; n < 26; n++) { const u = 150 + RND[n + 700] * 520, y = 82 + Math.sin(now * 2 + n) * 2 + RND[n + 730] * 8; ell(W(u), y, 3 + RND[n + 760] * 4, 2); fill(`rgba(${LAMP},0.75)`); } } const px = lerp(170, 236, k); X.pillar(px, 214, 170, 40, now, 0.5, 1); for (let n = 0; n < 70; n++) { const t = (now * 0.12 + RND[n]) % 1, x = 70 + RND[n + 80] * 260, y = lerp(20, 206 + RND[n + 160] * 50, t); ell(x, y, 1.7, 1.7); fill(`rgba(246,244,232,${0.85 * k * Math.min(1, t * 6)})`); } for (let n = 0; n < 110; n++) { ell(64 + RND[n + 400] * 272, 212 + RND[n + 520] * 50, 1.9, 1.3); fill(`rgba(246,244,232,${0.8 * ramp(k * 1.3 - RND[n + 640], 0, 0.3)})`); } for (let n = 0; n < 50; n++) one(px - 30 - RND[n] * 100, 222 + RND[n + 50] * 28, k > RND[n + 100] ? WARM : LAMP, 4.8, 1, now); moses(px - 24, 216, 2);
    },
    stars({ s, now }) {
      // 一小群七十个光往埃及走；他们脚下的光越来越多，铺满整片地，天上的星也跟着多起来
      const a = ramp(s, 0, 2.4), k = ramp(s, 2.4, 7.8); sky(1); for (let n = 0; n < 520; n++) { const x = L + RND[(n * 3) % 1500] * (R - L), y = -90 + RND[(n * 3 + 1) % 1500] * 246, q = ramp(k * 1.25 - RND[(n * 3 + 2) % 1500], 0, 0.18), r = 0.9 + RND[(n + 700) % 1500] * 1.5; if (q <= 0) continue; if (r > 1.9) { seg(x - r * 3, y, x + r * 3, y, LAMP, 0.55 * q, 0.6); seg(x, y - r * 3, x, y + r * 3, LAMP, 0.55 * q, 0.6); } ell(x, y, r, r); fill(`rgba(${n % 5 ? '226,234,252' : '255,232,184'},${q * (0.7 + 0.3 * Math.sin(now * 1.7 + n))})`); } X.far(168, 0.8); earth(170, '#1f2036', SAND, 0.5); fade(1 - k, () => X.pylon(330, 184, 0.7)); for (let n = 0; n < 360; n++) { const v = RND[n + 340], q = ramp(k * 1.35 - 0.05 - n / 360, 0, 0.12); if (q > 0) light(L + RND[n + 900] * (R - L), 180 + v * 84, 2.2 + v * 2, LAMP, q); } for (let n = 0; n < 70; n++) { const t = RND[n + 1300] * 6.283, r = Math.sqrt(RND[n + 1400]); one(lerp(40, 196, a) + Math.cos(t) * 66 * r, 222 + Math.sin(t) * 18 * r, k > 0.6 ? LAMP : WARM, 3.8, 1, now); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
