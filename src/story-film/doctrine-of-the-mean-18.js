// 《中庸》第 18 章的画面：没有忧愁的文王；武王得天下；周公把礼定下来；安葬看父亲、祭祀看儿子；为父母守丧人人一样。
// 谁是哪种光（第 19 章起沿用，从这里 import）：文王 = 紫光加小冠；武王 = 宝蓝光加小冠；周公 = 青绿光，不戴王冠；太王、王季 = 橙光；天子的子孙与众人 = 蓝白光。
// 去世的人只剩一圈光（空心的圆）。商朝 = 红光。战事只用车、旗、城门带过。鼎和簋的数目按周礼：天子九鼎八簋，大夫五鼎，士三鼎。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp } from './kit.js';
import { KING, ORA, RED, RND, THATCH, mod, tools } from './doctrine-of-the-mean-2.js';
import { rites } from './doctrine-of-the-mean-16.js';
import { world } from './doctrine-of-the-mean-17.js';

export const WEN = KING, WU = '104,150,255', ZHOU = '112,214,206', HEMP = '236,230,212';
/** 周代的几位先王：royal 活着，gone 去世后的一圈光 */
export function lords(K) {
  const { fill, g, ink, light, path, ring, seg } = K, { dim, glow } = tools(K);
  const crown = (x, y, r, a = 1) => dim(a, () => { path([[x - r * 1.1, y - r * 1.35], [x - r * 1.1, y - r * 2.1], [x + r * 1.1, y - r * 2.1], [x + r * 1.1, y - r * 1.35]]); g.closePath(); fill('#2c2448'); ink(GOLD, 0.95, 1.1); seg(x - r * 1.8, y - r * 2.2, x + r * 1.8, y - r * 2.2, GOLD, 1, 1.9); for (const e of [-1.6, -1.2, 1.2, 1.6]) for (let n = 1; n < 4; n++) { g.beginPath(); g.arc(x + e * r, y - r * 2.2 + n * r * 0.34, Math.max(0.5, r * 0.09), 0, 7); fill(`rgba(${GOLD},1)`); } });
  const royal = (x, y, r, c, now, a = 1, cap = 1) => { glow(x, y, r * 8, r * 8, c, 0.42 * a); light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), c, a); if (cap > 0) crown(x, y, r, a * cap); };
  const gone = (x, y, r, c, now, a = 1, cap = 0) => { glow(x, y, r * 6, r * 6, c, 0.32 * a); ring(x, y, r + Math.sin(now * 1.2 + x) * 0.4, c, a, 1.9); ring(x, y, r * 1.55, c, 0.45 * a, 1); if (cap > 0) crown(x, y, r * 0.95, a * cap); };
  return { crown, royal, gone };
}

export const BEATS = [
  { at: '没有忧愁的人', set: 'calm', dur: 7, p: {} },
  { at: '他有王季这样的父亲', set: 'three', dur: 7, p: {} },
  { at: '父亲开创了基业', set: 'build', dur: 8, p: {} },
  { at: '武王接续', set: 'line', dur: 7.5, p: {} },
  { at: '一穿上战袍', set: 'march', dur: 7.5, p: {} },
  { at: '却没失去天下人', set: 'gate', dur: 7.5, p: {} },
  { at: '地位尊贵，做了天子', set: 'seas', dur: 7, p: {} },
  { at: '宗庙里祭祀他', set: 'temple', dur: 7.5, p: {} },
  { at: '武王年老时才受天命', set: 'late', dur: 7.5, p: {} },
  { at: '完成了文王、武王的德业', set: 'finish', dur: 7.5, p: {} },
  { at: '追封太王、王季为王', set: 'titles', dur: 7, p: {} },
  { at: '又用天子的礼节', set: 'older', dur: 8, p: {} },
  { at: '一直推行到诸侯、大夫', set: 'ranks', dur: 7.5, p: {} },
  { at: '父亲是大夫、儿子是士的', set: 'swap', dur: 7.5, p: {} },
  { at: '父亲是士、儿子是大夫的', set: 'swap', dur: 7.5, p: { sw: 1 } },
  { at: '只到大夫为止', set: 'mourn', dur: 7, p: {} },
  { at: '一直到天子都要守', set: 'mourn', dur: 7, p: { all: 1 } },
  { at: '不分贵贱，都是一样的', set: 'mourn', dur: 7.5, p: { all: 1, flat: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { swap: { sw: 0 }, mourn: { all: 0, flat: 0 } });

const sets = (K) => {
  const { at, ell, fill, g, hills, horse, ink, light, moon, path, ring, seg, sky, spokes } = K;
  const { dim, ding, dou, glow, ground, hut, land, line, mat, one, tree, village } = tools(K);
  const { altar, fane, gui, hu, miao, steam, zhu } = rites(K), { heaven, seas, terrace, torch } = world(K), { crown, gone, royal } = lords(K);
  /** 众人：只是一点光，底下不垫东西（垫了像坐着的人） */
  const plain = (x, y, r, c = LAMP) => light(x, y, r, c, 0.95);
  /** 丧服：粗白麻布的上衣下裳，不缝边，下摆毛毛的，搭在一根横木上 */
  const hemp = (x, y, k, a) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { seg(-46, 0, 46, 0, THATCH, 1, 4); path([[-14, 34], [-21, 70], [21, 70], [14, 34]]); g.closePath(); fill('#a8a08a'); ink(HEMP, 1, 2); path([[-6, 0], [-38, 0], [-40, 28], [-25, 29], [-17, 14], [-16, 40], [16, 40], [17, 14], [25, 29], [40, 28], [38, 0], [6, 0], [0, 12]]); g.closePath(); fill('#beb69e'); ink(HEMP, 1, 2); seg(-16, 34, 16, 34, '110,96,70', 1, 4); seg(4, 34, 7, 56, '110,96,70', 1, 3); for (let n = 0; n < 9; n++) seg(-20 + n * 5, 70, -21 + n * 5 + (n % 2) * 2, 77, HEMP, 1, 1.8); }); });
  /** 皮甲：一片片长方的皮子用绳编起来 */
  const armor = (x, y, k, a = 1) => at(x, y, 0, () => { g.scale(k, k); dim(a, () => { for (const e of [-1, 1]) for (let r = 0; r < 4; r++) { g.beginPath(); g.rect(e * 19 - 6.5, -34 + r * 7, 13, 6.4); fill('#5a3428'); ink(ORA, 0.95, 0.9); } for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { g.beginPath(); g.rect(-14 + c * 7, -36 + r * 9, 6.6, 8.6); fill(r > 3 ? '#4a2a22' : '#6a3c2c'); ink(ORA, 0.95, 0.9); ell(-10.7 + c * 7, -33 + r * 9, 0.8, 0.8); fill(`rgba(${GOLD},1)`); } }); });
  /** 夯土城墙和城门。右边一直连出去。open 门开了多少 */
  const wall = (x, F, open, c, lit) => { g.beginPath(); g.rect(x, F - 74, R - x, 74); fill('#2a2a40'); ink(PALE, 0.9, 1.3); for (let q = F - 66; q < F; q += 8) seg(x, q, R, q, PALE, 0.2, 0.7); glow(x + 60, F - 40, 130, 90, c, lit); path([[x - 6, F], [x, F - 96], [x + 120, F - 96], [x + 126, F]]); g.closePath(); fill('#33334c'); ink(PALE, 0.95, 1.3); for (let q = F - 88; q < F; q += 8) seg(x - 3, q, x + 123, q, PALE, 0.2, 0.7); g.beginPath(); g.rect(x + 34, F - 58, 52, 58); fill('#0a0f20'); ink(ORA, 0.8, 1.4); if (open > 0) glow(x + 60, F - 22, 40 * open, 40 * open, ORA, 0.9 * open); for (const e of [-1, 1]) { const w = 26 * (1 - 0.78 * open), X = e < 0 ? x + 34 : x + 86 - w; g.beginPath(); g.rect(X, F - 58, w, 58); fill('#5a4030'); ink(THATCH, 0.95, 1.1); for (const q of [-46, -30, -14]) seg(X + 1, F + q, X + w - 1, F + q, THATCH, 0.6, 1); } g.beginPath(); g.rect(x + 28, F - 66, 64, 8); fill('#5a4030'); ink(THATCH, 0.95, 1.2); };
  /** 长戈和旗 */
  const ge = (x, y, h, flag, c, now) => { seg(x, y, x, y - h, THATCH, 1, 1.9); path([[x - 9, y - h + 6], [x + 5, y - h + 4], [x + 5, y - h + 8]]); g.closePath(); fill('#8fc0b8'); if (flag) { const w = Math.sin(now * 3 + x) * 3; path([[x, y - h - 2], [x - 15, y - h - 1 + w * 0.4], [x - 16, y - h + 27 + w], [x, y - h + 26]]); g.closePath(); fill(`rgba(${c},0.85)`); ink(GOLD, 0.9, 1); } };
  return {
    /** 没有忧愁：他坐在水边，水面的波纹一点一点平下来，映出满天的星 */
    calm({ s, now }) {
      const F = 168, k = ramp(s, 0.4, 5.4); sky(1); hills(F, L, R, 1); ground(F); village(F, now, 190, 0.6); tree(76, F + 4, 1.5, now); { const q = g.createLinearGradient(0, F + 26, 0, 300); q.addColorStop(0, '#1d3a66'); q.addColorStop(1, '#0c1830'); g.fillStyle = q; g.fillRect(L, F + 26, R - L, 400); } seg(L, F + 26, R, F + 26, LAMP, 0.7, 1.2);
      for (let r = 0; r < 9; r++) { const P = [], y = F + 34 + r * 10; for (let x = L; x <= R; x += 7) P.push([x, y + Math.sin(x * 0.07 + now * 2.4 + r * 0.6) * 3.4 * (1 - k)]); path(P); ink(LAMP, 0.5 * (1 - k) + 0.05, 1); } for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 20], x = L + a * (R - L), y = F + 34 + b * 88, q = 1.2 + c * 1.6; light(x, y, q, LAMP, k * (0.55 + 0.35 * Math.sin(now * 1.2 + n))); }
      mat(200, F + 16, 34); royal(200, F, 11.5, WEN, now); glow(200, F + 54, 60 * k, 34 * k, WEN, 0.8); ell(200, F + 52, 10 * k, 7 * k); fill(`rgba(${WEN},${0.75 * k})`); for (let n = 0; n < 2; n++) ring(200, F, 30 + n * 16 * k + Math.sin(now * 1.1 + n), GOLD, k * (0.7 - n * 0.3), 1.2);
    },
    /** 上有父亲，下有儿子：三张席子排成一列，光从父亲传到他，再传到儿子 */
    three({ s, now }) {
      const F = 210, A = [ramp(s, 0, 1.4), 1, ramp(s, 3.2, 4.8)], X = [84, 200, 316]; land(F); village(F, now, 260, 0.5); for (const [n, x] of X.entries()) { miao(x, F + 3, 0.5, 0.2 + 0.7 * A[n]); mat(x, F + 50, 30); } const k = cl((s - 1) / 5); line(() => F + 62, 84, lerp(84, 316, k), 0.95, 2.4); glow(84, F + 36, 90 * A[0], 60, ORA, 0.6); light(84, F + 36, lerp(3, 10.5, A[0]), ORA, 1); royal(200, F + 36, 11, WEN, now); royal(316, F + 36, lerp(3, 10, A[2]), WU, now, cl(A[2] * 3)); for (const [n, x] of X.entries()) { const q = cl((k - n * 0.5) * 6); ring(x, F + 36, 20 + Math.sin(now * 1.3 + n), GOLD, 0.8 * q, 1.3); }
    },
    /** 一座房子，父亲夯好台基，他立起柱子，儿子盖上屋顶 */
    build({ s, now }) {
      const F = 226, a = ramp(s, 0.3, 2.3), b = ramp(s, 2.6, 4.8), c = ramp(s, 5, 7.3), y = F - 26 * a; land(F); village(F, now, 230, 0.5); glow(200, F - 60, 200 * c, 120 * c, GOLD, 0.6); if (a > 0.02) { path([[82, y], [318, y], [326, F], [74, F]]); g.closePath(); fill('#3a3038'); ink(THATCH, 0.95, 1.3); for (let q = y + 6; q < F; q += 6) seg(80, q, 322, q, THATCH, 0.3, 0.8); }
      const H = 74; for (let n = 0; n < 5; n++) { const t = ramp(b, n * 0.15, 0.4 + n * 0.15), x = 100 + n * 50; if (t > 0) at(x, y, (1 - t) * (n % 2 ? 1.3 : -1.3), () => { g.beginPath(); g.rect(-5, -H, 10, H); fill('#6a3028'); ink(ORA, 0.95, 1.2); }); } if (b > 0.95) { g.beginPath(); g.rect(88, y - H - 8, 224, 9); fill('#6a3028'); ink(ORA, 0.95, 1.2); }
      const N = Math.floor(c * 40); for (let n = 0; n < N; n++) { const q = n / 39; path([[lerp(130, 270, q), y - H - 56], [lerp(66, 334, q), y - H - 4]]); ink('70,61,44', 1, 8); path([[lerp(130, 270, q), y - H - 56], [lerp(66, 334, q), y - H - 4]]); ink(THATCH, 0.9, 2); } if (c > 0.97) seg(124, y - H - 57, 276, y - H - 57, THATCH, 1, 4.6);
      // 夯土的木杵
      if (a > 0 && a < 1) { const px = lerp(100, 300, a), h = Math.abs(Math.sin(s * 7)) * 14; seg(px, y - h, px, y - 40 - h, THATCH, 1, 3); g.beginPath(); g.rect(px - 7, y - 12 - h, 14, 12); fill('#6b5232'); ink(THATCH, 1, 1.1); } const D = F + 30, fx = a < 1 ? lerp(116, 284, a) : 120; glow(fx, D, 60, 40, ORA, 0.5); light(fx, a < 1 ? y - 24 : D, 9, ORA, 1); royal(b > 0 && b < 1 ? lerp(100, 300, b) : 200, D, 9.5, WEN, now); royal(280, D, 9, WU, now, cl(ramp(s, 4, 5) + 0.25));
    },
    /** 一把火从太王传到王季、传到文王，最后传到武王手里 */
    line({ s, now }) {
      const F = 214, k = cl((s - 0.5) / 5.8) * 3, P = [[52, 208, ORA, 10], [146, 188, ORA, 9], [240, 166, WEN, 10], [338, 138, WU, 11]], ridge = (x) => lerp(228, 152, ramp(x, -20, 400)) + Math.sin(x * 0.034) * 5; sky(1); hills(F, L, R, 1); const Q = []; for (let x = L; x <= R; x += 8) Q.push([x, ridge(x)]); path(Q); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#141d38'); path(Q); ink(PALE, 0.9, 1.4); for (let n = 1; n < 7; n++) { path(Q.map(([x, y]) => [x, y + n * n * 2.8])); ink(PALE, 0.17, 0.6); } for (const x of [8, 98, 194, 290, 392, -90, -200, -320, 480, 600, 730]) tree(x, ridge(x) + 2, 0.9, now);
      const i = Math.min(2, Math.floor(k)), q = k - i; P.forEach(([x, , c, r], n) => { const y = ridge(x) - 14; if (n < 3) gone(x, y, r, c, now, k >= n ? 1 : 0.8, n === 2 ? 1 : 0); else royal(x, y, r * lerp(0.6, 1.1, cl(k - 2)), c, now); }); const [a, b] = [P[i], P[i + 1]], y = (x) => ridge(x) - 14, x = lerp(a[0], b[0], q); torch(k >= 3 ? 362 : x + 16, (k >= 3 ? y(338) : lerp(y(a[0]), y(b[0]), q)) - 8 - Math.sin(Math.PI * q) * 24, now); if (k >= 2.95) for (let n = 0; n < 2; n++) ring(338, y(338), 28 + n * 14, GOLD, 0.7 - n * 0.3, 1.3); const T = []; for (let u = 52; u <= lerp(52, 338, k / 3); u += 6) T.push([u, ridge(u) + 3]); if (T.length > 1) { path(T); ink(GOLD, 0.95, 2.2); }
    },
    /** 穿上皮甲，战车向东推过去；对面城上的红光还没打就暗了 */
    march({ s, now }) {
      const F = 222, on = ramp(s, 0.2, 1.8), go = ramp(s, 1.8, 6), X = lerp(66, 150, go), red = 1 - ramp(s, 4, 6.6); land(F); for (const x of [-90, -230, -360]) tree(x, F + 2, 1.1, now); wall(284, F + 2, 0, RED, 0.75 * red); for (let n = 0; n < 7; n++) { light(292 + n * 17 + (n % 2) * 3, F - 104, 4.4, RED, 0.95 * red); light(292 + n * 17 + (n % 2) * 3, F - 104, 4.4, LAMP, 0.7 * (1 - red)); } for (let n = 0; n < 3; n++) { const x = 300 + n * 40; ge(x, F - 96, lerp(48, 30, 1 - red), 1, red > 0.5 ? RED : '120,112,132', now); }
      for (let n = 0; n < 12; n++) { const x = X - 74 - n * 24 - (n % 2) * 6, y = F + 16 + (n % 3) * 14; ge(x + 7, y + 6, 46, n % 4 === 0, WU, now); one(x, y, 5, 0.4); } const t = now * 7 * (s < 6 ? 1 : 0), roll = X * 0.09;
      horse(X + 62, F + 30, 0.72, t); horse(X + 54, F + 38, 0.72, t + 1); at(X, F + 38, 0, () => { seg(8, -20, 48, -26, GOLD, 0.95, 2); path([[-24, -18], [20, -18], [22, -34], [-20, -34]]); g.closePath(); fill('#3a3524'); ink(GOLD, 0.95, 1.3); for (let q = -16; q < 18; q += 7) seg(q, -33, q, -19, GOLD, 0.5, 0.8); spokes(-1, -14, 14, roll, PALE, 1); }); ge(X - 18, F + 8, 66, 1, WU, now); if (on < 1) armor(X, lerp(70, F - 30, on), lerp(1.3, 0.5, on), 1 - on); royal(X, F - 14, 9.5, WU, now); if (on > 0.02) dim(on, () => { for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { g.beginPath(); g.rect(X - 20 + c * 6.6, F + 5 + r * 7.4, 6, 6.8); fill(r ? '#4a2a22' : '#6a3c2c'); ink(ORA, 0.95, 0.9); } });
    },
    /** 城门开了，里头的人捧着吃的迎出来，围着他；说他好的声音没有断 */
    gate({ s, now }) {
      const F = 214, o = ramp(s, 0.2, 1.8), k = ramp(s, 1.4, 6); land(F); for (const x of [-90, -230, -360]) tree(x, F + 2, 1.1, now); hut(-155, F + 2, 1, 0.6); hut(-295, F + 2, 1, 0.6); wall(262, F + 2, o, ORA, 0.4 * o); glow(140, F + 24, 90 + 70 * k, 60 + 20 * k, GOLD, 0.55 * k); const C = [140, F + 28]; for (let n = 0; n < 15; n++) { const a = (n / 15) * Math.PI * 2, x1 = C[0] + Math.cos(a) * (n % 2 ? 92 : 66), y1 = C[1] + 4 + Math.sin(a) * (n % 2 ? 32 : 22), t = ramp(s, 1.4 + n * 0.2, 3.6 + n * 0.2), x = lerp(322, x1, t), y = lerp(F + 4, y1, t); if (t <= 0) continue; one(x, y, 5.2, 0.3 + 0.7 * t); if (n % 3 === 0) dou(x + 10, y + 8, 13, 0.9); if (t > 0.95 && n % 2) { const u = mod(now * 0.5 + n * 0.23, 1), d = Math.atan2(C[1] - y, C[0] - x); g.beginPath(); g.arc(x, y, 8 + u * 16, d - 0.6, d + 0.6); ink(GOLD, 0.95 * Math.sin(Math.PI * u), 1.4); } } royal(C[0], C[1], 10.5, WU, now);
    },
    /** 天子：四海之内，光铺到每一处海边 */
    seas({ s, now }) { seas(ramp(s, 0.4, 5.8), now); royal(200, 158, 8, WU, now); },
    /** 宗庙里祭他：一圈蓝光，前面摆着鼎和簋；子孙一排接一排站下去 */
    temple({ s, now }) {
      const F = 176; land(F, 0.8); village(F, now, 246, 0.4); fane(200, F, 164, 122); glow(200, F - 30, 130, 80, ORA, 0.55); mat(200, F - 5, 34); gone(200, F - 27, 10, WU, now, 1, 1); for (const [x, h] of [[96, 34], [130, 30], [270, 30], [304, 34]]) ding(x, F - 2, h); for (const x of [156, 244]) gui(x, F - 2, 22, 0.8); for (const x of [96, 200, 304]) steam(x, F - 40 - (x === 200 ? 14 : 0), 34, now, 0, x === 200 ? 0 : 0.7);
      for (let r = 0; r < 4; r++) { const t = ramp(s, 0.4 + r * 1.4, 1.9 + r * 1.4); for (let n = 0; n < 15; n++) { const x = 200 + (n - 7) * 46 + (r % 2 ? 12 : -10) + (RND[n + r * 15][0] - 0.5) * 12, y = F + 28 + r * 23 + (RND[n + r * 15][1] - 0.5) * 7; light(x, lerp(y + 36, y, t), 5.4, LAMP, t * 0.95); } }
    },
    /** 年老时才受天命：他走了很长的路，头发白了，天上的光才落到他身上，冠也才戴上 */
    late({ s, now }) {
      const F = 200, t = ramp(s, 0.2, 5), c = ramp(s, 4.8, 6.8), f = (x) => F + 42 + Math.sin(x * 0.021) * 9, X = lerp(24, 300, t), M = mod(t * 2.2, 1); sky(1); heaven(0.95 * c, now); if (c < 0.5) moon(lerp(-20, 420, M), 94 - Math.sin(Math.PI * M) * 52, 1 - c * 2); hills(F, L, R, 1); ground(F); village(F, now, 150, 0.5); for (const [x, q] of [[90, 0], [180, 0.35], [262, 0.7]]) { tree(x, F + 2, 1.3, now, t > q + 0.12 ? 0.6 : 1); } for (let n = 0; n < 14; n++) { const [a, , z] = RND[n + 8], u = mod(now * 0.12 + z, 1); ell(60 + a * 240, F - 50 + u * 54, 2, 1.4); fill(`rgba(${ORA},${0.8 * t * Math.sin(Math.PI * u)})`); }
      line(f, L, R, 0.4, 1.6); line(f, 24, Math.max(25, X), 0.95); for (let x = 30, n = 0; x < X - 14; x += 11, n++) { ell(x, f(x) + (n % 2 ? 9 : 5), 2.6, 1.5); fill(`rgba(${WU},0.8)`); } glow(X, f(X) - 14, 130 * c, 90 * c, GOLD, 0.8); royal(X, f(X) - 14, 10.5, WU, now, 1, c); light(X, f(X) - 14, 6.6 * t, '240,244,255', 0.9 * t); if (c > 0) for (let n = 0; n < 16; n++) { const u = mod(now * 0.2 + RND[n][2], 1); ell(X - 40 + RND[n][0] * 80, lerp(-60, f(X) - 24, u), 1.6, 1.6); fill(`rgba(255,226,158,${c * Math.sin(Math.PI * u)})`); }
    },
    /** 一长卷没编完的竹简：文王写了一段，武王接着写了一段，周公把剩下的一片一片补齐、编好 */
    finish({ s, now }) {
      const F = 206, k = ramp(s, 0.8, 6.2), N = 42, x0 = 32, w = 8, y0 = F - 88, H = 74; land(F); village(F, now, 260, 0.5); for (let n = 0; n < N; n++) { const X = x0 + n * w, own = n < 14 ? WEN : n < 27 ? WU : ZHOU, t = n < 27 ? 1 : cl(k * 15 - (n - 27)), y = lerp(y0 + 88, y0, t); if (t <= 0) continue; g.beginPath(); g.rect(X, y, w - 1.6, H); fill('#5a4a30'); fill(`rgba(${own},${0.3 + 0.12 * Math.sin(now * 1.4 + n * 0.4)})`); ink(own, 0.95, 1); for (let m = 0; m < 6; m++) if (RND[n * 3 + m][0] > 0.2) seg(X + 2, y + 9 + m * 10, X + w - 4, y + 8.4 + m * 10, '40,28,16', 0.9, 1.4); } const e = x0 + (27 + k * 15) * w; for (const q of [16, 58]) { seg(x0 - 6, y0 + q, Math.min(e, x0 + N * w + 4), y0 + q, GOLD, 1, 1.8); } if (k > 0.97) { glow(200, y0 + 36, 230, 90, GOLD, 0.55); for (const q of [16, 58]) { const X = x0 + N * w; path([[X + 2, y0 + q], [X + 9, y0 + q + 6], [X + 6, y0 + q + 14]]); ink(GOLD, 1, 1.6); } }
      gone(84, F + 28, 10, WEN, now, 1, 1); gone(194, F + 28, 10, WU, now, 1, 1); mat(306, F + 42, 34); royal(lerp(262, 340, k), F + 26, 10.5, ZHOU, now, 1, 0);
    },
    /** 追封：两位祖先原来没有冠，周公捧着冠，一顶一顶给他们戴上 */
    titles({ s, now }) {
      const F = 208, T = [ramp(s, 0.8, 2.4), ramp(s, 3.4, 5)], X = [146, 254]; land(F, 0.8); village(F, now, 246, 0.4); fane(200, F, 166, 140); glow(200, F - 40, 150, 90, ORA, 0.35 + 0.3 * T[1]); X.forEach((x, n) => { altar(x, F - 12, 38, 12); const e = n ? 1 : -1, gx = x - e * 17; zhu(x + e * 20, F - 12, 34, T[n]); gone(gx, F - 50 - n * 14, 13, ORA, now, 1); const y = lerp(F + 10, F - 50 - n * 14, T[n]), show = n === 0 || s > 2.8; if (show) crown(lerp(200, gx, T[n]), y + (1 - T[n]) * 26, 12.4); glow(gx, F - 50 - n * 14, 56, 46, GOLD, 0.6 * ramp(T[n], 0.8, 1)); }); hu(76, F - 2, 40); hu(324, F - 2, 40); mat(200, F + 46, 32); royal(200, F + 32, 10.5, ZHOU, now, 1, 0);
    },
    /** 天子的礼：九只鼎、八只簋摆开，敬给一代一代更早的祖先，一直远到天边 */
    older({ s, now }) {
      const F = 150, k = ramp(s, 0.3, 4), o = ramp(s, 3, 6.8); sky(1); glow(200, F - 6, 260 * k, 80 * k, ORA, 0.5); hills(F, L, R, 1); ground(F); for (const x of [-60, -190, -330, 470, 600, 740]) tree(x, F + 4, 1.1, now); for (let r = 6; r >= 0; r--) { const q = r / 6, z = lerp(1, 0.34, q), y = lerp(F + 22, F - 30, q ** 0.8), on = cl(k * 7 - r); if (on > 0) gone(200 + Math.sin(r * 1.9 + 1.9) * lerp(120, 34, q), y, 11 * z, ORA, now, on * lerp(1, 0.75, q)); }
      for (let n = 0; n < 8; n++) { const t = ramp(o, n * 0.05, 0.4 + n * 0.05), x = 88 + n * 32; gui(x, lerp(F + 120, F + 68, t), 21, 0.8, t); } for (let n = 0; n < 9; n++) { const t = ramp(o, 0.25 + n * 0.05, 0.65 + n * 0.05), d = Math.abs(n - 4), x = 40 + n * 40; ding(x, lerp(F + 160, F + 106, t), 38 - d * 2, t); if (t > 0.95 && d % 2 === 0) steam(x, F + 66, 20, now, 0, 0.5); } royal(200, F + 36, 9.5, ZHOU, now, 1, 0);
    },
    /** 从上到下：诸侯的宫室、大夫的堂、士的屋、平民的草屋，同一份礼的光一家一家传下去 */
    ranks({ s, now }) {
      const X = lerp(-20, 470, ramp(s, 0.4, 6.4)), S = [[56, 150], [166, 176], [262, 200], [344, 220]], top = (x) => (x < 112 ? 150 : x < 214 ? 176 : x < 304 ? 200 : 220); sky(1); hills(190, L, R, 1); path([[L, 150], [112, 150], [112, 176], [214, 176], [214, 200], [304, 200], [304, 220], [R, 220], [R, 700], [L, 700]]); g.closePath(); fill('#111a33'); path([[L, 150], [112, 150], [112, 176], [214, 176], [214, 200], [304, 200], [304, 220], [R, 220]]); ink(PALE, 0.95, 1.5); for (let n = 1; n < 6; n++) seg(L, 226 + n * n * 3, R, 226 + n * n * 3, PALE, 0.15, 0.6); const on = S.map(([x]) => ramp(X, x - 40, x + 20)); miao(56, 152, 0.54, on[0]); at(166, 178, 0, () => { terrace(0, -7, 0, 38); hut(0, -6, 1.15, on[1]); }); hut(262, 202, 1.02, on[2]); hut(344, 222, 0.72, on[3]); for (const [x, y] of [[-80, 152], [-200, 152], [-330, 152], [470, 222], [600, 222], [740, 222]]) { tree(x, y, 1.1, now); hut(x + 56, y, x < 0 ? 1 : 0.75, 0.5); }
      const P = []; for (let x = L; x <= Math.min(X, R); x += 3) P.push([x, top(x) + 13]); path(P); ink(GOLD, 0.3, 8); path(P); ink(GOLD, 0.95, 2.4); S.forEach(([x, y], n) => { plain(x + 24, y + 27, 6.6 - n * 0.4, LAMP); if (n < 3) ding(x - 12, y + 40, 28 - n * 3, on[n]); else dou(x - 8, y + 40, 17, 0.9, on[n]); if (n < 3) gui(x + 4, y + 40, 16 - n, 0.8, on[n]); glow(x, y + 22, 50 * on[n], 34 * on[n], GOLD, 0.45); });
    },
    /** 左边安葬、右边祭祀。父亲是大夫、儿子是士：坟前五鼎，庙里三鼎。第二刻反过来：坟前三鼎，庙里五鼎 */
    swap({ s, now, B }) {
      const F = 196, T = B.p.sw, a = ramp(s, 0.6, 2.8), b = ramp(s, 3.4, 5.8), NL = T ? 3 : 5, NR = T ? 5 : 3; land(F); for (const x of [-70, -200, -340, 470, 600, 740]) tree(x, F + 2, 1.1, now); hut(-135, F + 2, 1, 0.5); hut(535, F + 2, 1, 0.5); 
      const m = T ? 0.7 : 1, W = 66 * m, D = 74 * m, G = F + 9; path([[100 - W - 10, G], [100 + W + 10, G], [100 + W, G + 9], [100 + W, G + D], [100 - W, G + D], [100 - W, G + 9]]); g.closePath(); fill('#0c1020'); ink(THATCH, 0.95, 1.3); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 70], x = 14 + u * 172, y = G + 6 + v * 78; if (Math.abs(x - 100) > W + 6 || y > G + D + 4) { ell(x, y, 1.6, 1.1); fill('rgba(214,184,128,0.4)'); } }
      // 平地往下挖的墓穴（周代不堆坟头），木头叠成的椁
      const bw = 48 * m, bh = 44 * m, by = G + D - 5; for (let n = 0; n < (T ? 1 : 2); n++) { g.beginPath(); g.rect(100 - bw + n * 9, by - bh + n * 9, (bw - n * 9) * 2, bh - n * 14); fill(n ? '#3a2620' : '#5a4030'); ink(n ? ORA : THATCH, 0.95, 1.4); } for (let q = by - bh + 6; q < by - 2; q += 7) for (const e of [-1, 1]) seg(100 + e * (bw - 1), q, 100 + e * (bw - 8), q, THATCH, 0.8, 1); gone(100, by - bh / 2, T ? 7 : 10, ORA, now); for (const e of [-1, 1]) tree(100 + e * 90, F + 3, 0.95, now);
      const w = T ? 0.72 : 0.5; miao(300, F + 3, w, 0.2 + 0.7 * b); zhu(300, F - 20 * w, 30 * w, b); for (let n = 0; n < NL; n++) ding(100 + (n - (NL - 1) / 2) * 31, F + 5, 28, ramp(a, n * 0.12, 0.45 + n * 0.12)); for (let n = 0; n < NR; n++) { const t = ramp(b, n * 0.12, 0.45 + n * 0.12), x = 300 + (n - (NR - 1) / 2) * 34; ding(x, F + 46, 30, t); if (t > 0.95) steam(x, F + 12, 22, now, 0, 0.5); } glow(100, F + 20, 110 * a, 60 * a, ORA, 0.35); glow(300, F + 20, 110 * b, 60 * b, GOLD, 0.45); plain(lerp(184, 300, ramp(s, 2.8, 3.8)), lerp(F + 24, F + 72, ramp(s, 2.8, 3.8)), T ? 9 : 6);
    },
    /** 五级台阶站着平民、士、大夫、诸侯、天子。守一年的丧，白麻只到大夫；守父母的丧，一直到天子；最后台阶平了，人人一样 */
    mourn({ s, now, p, B }) {
      const F = 222, A = B.p.all, X = [48, 124, 200, 276, 352], flat = p.flat, top = B.p.flat ? 9 : A ? lerp(2.9, 5, ramp(s, 1, 5)) : lerp(0, 3, ramp(s, 0.6, 5)); sky(0.8); hills(F - 20, L, R, 0.8); ground(F); for (const x of [-60, -190, -330, 470, 600, 740]) tree(x, F + 2, 1.05, now); if (A) { const k = B.p.flat ? 1 : ramp(s, 0, 1.6); glow(200, 50, 260, 70, ORA, 0.3 * k); }
      X.forEach((x, n) => { const h = n * 21 * (1 - flat) + 5, y = F - h, on = cl(top - n), c = n === 4 ? WEN : LAMP, r = 7.4 + n * 0.5 * (1 - flat), Y = y - 15; path([[x - 37, y], [x + 37, y], [x + 37, F + 8], [x - 37, F + 8]]); g.closePath(); fill('#26304e'); ink(PALE, 0.9, 1.2); for (let q = y + 7; q < F + 6; q += 7) seg(x - 36, q, x + 36, q, PALE, 0.18, 0.6); mat(x, y - 3, 20, HEMP, 0.4 + 0.6 * on);
        light(x - 13 * on, Y, r, c, 1 - 0.35 * on); if (on > 0) { dim(on, () => { for (let m = 0; m < 4; m++) { g.beginPath(); g.rect(x + 5 + (m % 2), y - 8 - m * 4, 24 - (m % 2) * 2, 4); fill(m % 2 ? '#a8a08a' : '#beb69e'); ink(HEMP, 1, 1); } seg(x + 17, y - 20, x + 17, y - 4, '110,96,70', 1, 2); }); // 叠好的麻衣，系一道麻绳
        } if (n === 4 && on < 1) crown(x - 13 * on, Y, r, 1 - on);
        if (A) { const q = B.p.flat ? 1 : ramp(top, n - 0.4, n + 0.6), oy = lerp(Y - 58, 118, flat); gone(x, oy, 8.5, ORA, now, 0.25 + 0.75 * q); } });
      if (flat > 0.02) line(() => F + 24, 200 - 190 * flat, 200 + 190 * flat, flat, 2.4);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
