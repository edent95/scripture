// 《列王纪下》第 2 章故事版的画面：以利亚乘旋风升天，以利沙接替他。
// 光：以利亚 = 金，以利沙 = 嫩绿，先知的门徒 = 天蓝白，耶利哥的人 = 蓝白，嘲笑的孩子 = 小的浅橙。灵 = 金色的火苗。
// 火的战车和火的马照经文画；以利亚只是一点光。掉下来的外衣平落在地上。熊和孩子那一段只画熊和林子。
// 方位：约旦河西岸在左，东岸在右；过河往右走，回来往左走。
import { GOLD, L, LAMP, PALE, R, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { EARTH, ELISHA, SONS, STONE, wonders } from './2kings-1.js';
const RND = (() => { const r = seeded(22002); return Array.from({ length: 900 }, () => r()); })(), KID = '255,216,176';

export const BEATS = [
  { at: '要用旋风把以利亚接到', set: 'gilgal', dur: 7, p: {} },
  { at: '叫以利沙留下。以利沙说', set: 'stay', dur: 7, p: {} },
  { at: '伯特利的先知的门徒', set: 'bethel', dur: 7.5, p: {} },
  { at: '他们就到了耶利哥', set: 'jericho', dur: 7.5, p: {} },
  { at: '于是两个人一起走', set: 'both', dur: 7, p: {} },
  { at: '有五十个门徒跟了去', set: 'bank', dur: 7, p: {} },
  { at: '把外衣卷起来', set: 'divide', dur: 8, p: {} },
  { at: '愿你的灵有双份', set: 'double', dur: 7.5, p: {} },
  { at: '你求的是难事', set: 'hard', dur: 7.5, p: {} },
  { at: '有一辆火的战车', set: 'chariot', dur: 7, p: {} },
  { at: '以利亚就在旋风中上了天', set: 'whirl', dur: 8, p: {} },
  { at: '我父啊，我父啊', set: 'cryout', dur: 7, p: {} },
  { at: '他抓住自己的衣服', set: 'torn', dur: 7, p: {} },
  { at: '他捡起以利亚身上掉下来的外衣', set: 'pick', dur: 7, p: {} },
  { at: '他用这件外衣击打河水', set: 'again', dur: 8, p: {} },
  { at: '以利亚的灵落在以利沙身上了', set: 'rests', dur: 7, p: {} },
  { at: '他们想派五十个壮士', set: 'plead', dur: 7, p: {} },
  { at: '五十个人找了三天', set: 'search', dur: 8, p: {} },
  { at: '只是水不好', set: 'badwater', dur: 7, p: {} },
  { at: '在里面放盐', set: 'salt', dur: 8, p: {} },
  { at: '那水就好了', set: 'healed', dur: 7.5, p: {} },
  { at: '有些小孩子从城里出来', set: 'boys', dur: 7, p: {} },
  { at: '有两只母熊从林子里出来', set: 'bears', dur: 7.5, p: {} },
  { at: '去了海边的迦密山', set: 'carmel', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { at, ell, fill, g, ink, moon, path, seg } = K;
  const W = wonders(K), { above, curve, day, eli, elisha, fade, fireChariot, flames, folks, haze, land, mantle, one, palm, prints, pts, road, rock, samaria, say, shape, sun, town, tree, tufts, veil, village, vision, wild } = W;
  /** 旋风：一圈圈往上转、越往上越宽的风，底在 (x, y1)，顶在 y0 */
  const whirl = (x, y0, y1, w0, w1, now, a) => { if (a < 0.02) return; for (let n = 0; n < 46; n++) { const q = (((n / 46 + now * 0.09) % 1) + 1) % 1, y = lerp(y1, y0, q), w = lerp(w0, w1, q ** 1.3) * (0.82 + RND[n] * 0.36), t = now * 4.2 + n * 2.4, u = x + Math.sin(q * 5 + now * 0.8) * 9; ell(u, y, w, w * 0.22, 0, t, t + 1.3 + RND[n + 50]); ink(n % 3 ? '255,222,150' : PALE, a * Math.sin(Math.PI * cl(q * 1.05)) * 0.95, 1 + RND[n + 90] * 1.4); } for (let n = 0; n < 40; n++) { const q = (((RND[n + 120] + now * 0.14) % 1) + 1) % 1, w = lerp(w0, w1, q ** 1.3) * 1.12, t = now * 3.4 + n; ell(x + Math.cos(t) * w, lerp(y1, y0, q) + Math.sin(t) * w * 0.22, 1.4, 1.2); fill(`rgba(255,232,180,${a * Math.sin(Math.PI * q)})`); } };
  // 约旦河：从远处流到眼前；part 在 y 226 那里分开
  const mid = (y) => 204 + Math.sin(((y - 140) / 160) * 2.4) * 14, half = (y) => lerp(30, 92, cl((y - 140) / 160, 0, 1.3));
  const water = (y0, y1, now) => { if (y1 <= y0) return; const A = [], B = []; for (let n = 0; n <= 20; n++) { const y = lerp(y0, y1, n / 20), w = half(y) * (1 + 0.05 * Math.sin(y * 0.16)); A.push([mid(y) - w, y]); B.push([mid(y) + w, y]); } path([...A, ...B.slice().reverse()]); g.closePath(); fill('#24598c'); path(A); ink(LAMP, 0.9, 1.3); path(B); ink(LAMP, 0.9, 1.3); for (let n = 0; n < 26; n++) { const q = (((RND[n + 170] + now * 0.05) % 1) + 1) % 1, y = lerp(140, 310, q); if (y < y0 + 3 || y > y1 - 3) continue; const w = half(y), u = mid(y) + (RND[n + 200] - 0.5) * 1.3 * w, d = w * 0.22; shape([[u - d, y], [u, y - 2.4, u + d, y]]); ink(LAMP, 0.55, 1); } };
  const river = (now, part = 0, dusk = 0.5) => {
    day(dusk); land(140); g.fillStyle = '#322f48'; g.fillRect(L, 142, R - L, 500); tufts(160, 130, now, 60);
    const gap = 31 * part, a = 226 - gap, b = 226 + gap; if (part > 0.02) { const A = [], B = []; for (let n = 0; n <= 10; n++) { const y = lerp(a - 4, b + 4, n / 10); A.push([mid(y) - half(y), y]); B.push([mid(y) + half(y), y]); } path([...A, ...B.reverse()]); g.closePath(); fill('#6a5446'); for (let n = 0; n < 26; n++) { const y = lerp(a + 3, b - 2, RND[n + 240]), u = mid(y) + (RND[n + 270] - 0.5) * 1.8 * half(y); ell(u, y, 3.4, 1.8); fill('#8c7462'); ink(EARTH, 0.6, 0.7); } }
    water(140, a, now); water(b, 330, now);
    if (part > 0.05) for (const [y, h] of [[a, 17 * part], [b, 11 * part]]) { const w = half(y), m = mid(y), up = y - h; shape([[m - w, y], [m - w - 4, up + 4, m - w * 0.9, up], [m - w * 0.4, up - 4, m, up], [m + w * 0.5, up + 3, m + w * 0.9, up], [m + w + 4, up + 4, m + w, y]]); g.closePath(); fill('#3374ad'); ink('232,244,255', 1, 1.6); for (let n = 0; n < 11; n++) { const u = m - w + (n + 0.5) * w * 2 / 11; shape([[u, up + 3], [u + 2, (up + y) / 2, u - 1, y - 2]]); ink(LAMP, 0.45, 0.9); } for (let n = 0; n < 12; n++) { const q = (((now * 0.9 + RND[n + 300]) % 1) + 1) % 1; ell(m + (RND[n + 320] - 0.5) * 2 * w, up - Math.sin(Math.PI * q) * 9, 1.7, 1.5); fill('rgba(236,246,255,0.85)'); } }
    for (const [x, y, k] of [[-60, 176, 1], [66, 164, 0.8], [372, 168, 0.85], [470, 178, 1], [-170, 172, 1.1], [600, 176, 1]]) tree(x, y, k, now);
  };
  /** 河岸：河在旁边露出一角；west 河在右边 */
  const water2 = (now, west = 0) => { const x0 = west ? 470 : -70, e = west ? -1 : 1, A = [[x0 + e * 34, 172], [x0 + e * 62, 200], [x0 + e * 58, 240], [x0 + e * 110, 330]]; path([[x0 - e * 600, 172], ...A, [x0 - e * 600, 330]]); g.closePath(); fill('#24598c'); path(A); ink(LAMP, 0.8, 1.3); for (let n = 0; n < 16; n++) { const x = x0 - e * (RND[n + 820] * 260 - 20), y = 182 + RND[n + 850] * 100; shape([[x - 12, y], [x, y - 2.6, x + 12, y]]); ink(LAMP, 0.5, 1); } };
  /** 卷起来的外衣：一头还散着毛边，用来击打河水 */
  const roll = (x, y, rot, a = 1) => fade(a, () => at(x, y, rot, () => { shape([[-30, -5], [-6, -9, 24, -6], [36, -8, 40, 1], [34, 8, 22, 6], [-6, 8, -30, 5]]); g.closePath(); fill('#5c432f'); ink('240,196,144', 1, 1.5); for (let n = 0; n < 9; n++) { shape([[-24 + n * 6.4, -6], [-20 + n * 6.4, 0, -25 + n * 6.4, 5]]); ink('48,30,20', 0.9, 1.2); } for (let n = 0; n < 8; n++) seg(36, -5 + n * 1.5, 44 + RND[n] * 5, -8 + n * 2.3, '214,160,108', 1, 1.1); }));
  const strike = (s, x, y, dir) => { const q = cl((s - 0.4) / 1.5), a = 1 - ramp(s, 2.4, 3.2); if (a > 0.01) roll(x, y - 26 - 26 * Math.cos(Math.min(1, q * 1.25) * Math.PI), dir * (-0.9 + 1.3 * q), a); };
  const splash = (s) => { const a = ramp(s, 1.5, 1.9) * (1 - ramp(s, 2.6, 3.8)); for (let n = 0; n < 26; n++) { const t = -2.6 + (n / 25) * 2.1, k = cl((s - 1.5) / 1.6), d = (20 + RND[n + 360] * 60) * k; ell(204 + Math.cos(t) * d, 224 + Math.sin(t) * d + 50 * k * k, 2, 1.8); fill(`rgba(226,240,255,${a})`); } };
  const spirit = (x, y, k, now, a) => { if (a < 0.02) return; haze(x, y - 14 * k, 30 * k, 28 * k, a); flames([[x, y, 9 * k]], now, 40 * k, a, x); };
  const sons = (P, now, a = 1, r = 5) => folks(P, now, { r, c: SONS, a });
  /** 耶利哥：绿洲里的土丘城，前面一道泉水流出来。ok 水好了几成 */
  const oasis = (now, ok, dusk = 0.55) => {
    day(dusk); land(146); g.fillStyle = '#3a3344'; g.fillRect(L, 150, R - L, 500); village(262, 186, 0.95, 0.7, now, 0.5); const F = (u) => cl(ok * 1.7 - u * 0.7);
    const P = curve([96, 176], [130, 214], [210, 210], [470, 268]); for (let n = 0; n < 60; n++) { const t = n / 59, [x, y] = P(t), w = lerp(5, 21, t), c = F(t); ell(x, y, w * 1.5, w * 0.62); fill(c > 0.5 ? '#2a6ea6' : '#47513a'); } for (let n = 0; n < 20; n++) { const t = (((n / 20 + now * 0.03) % 1) + 1) % 1, [x, y] = P(t), w = lerp(5, 21, t); shape([[x - w, y - 1], [x, y - 3, x + w, y]]); ink(F(t) > 0.5 ? LAMP : '186,196,140', 0.75, 1); }
    rock([[60, 184], [66, 160], [84, 146], [108, 150], [120, 170], [122, 186]], { c: '#4a4258', n: 5 });
    for (const [x, y, h, t] of [[30, 208, 66, 0.15], [150, 246, 74, 0.4], [366, 214, 66, 0.7], [-70, 214, 74, 0.2], [500, 222, 80, 0.9], [-190, 220, 78, 0.5], [640, 226, 80, 1]]) { const c = F(t); if (c < 0.98) fade(1 - c, () => { shape([[x, y], [x + 1, y - h * 0.5, x + h * 0.08, y - h]]); ink('156,130,104', 1, 2.4); for (let n = 0; n < 7; n++) { const e = (n - 3) / 3; shape([[x + h * 0.08, y - h], [x + h * 0.08 + e * h * 0.16, y - h * 0.98, x + h * 0.08 + e * h * 0.2, y - h * 0.62]]); ink('156,130,104', 1, 1.3); } }); if (c > 0.02) fade(c, () => { palm(x, y, h, 1); haze(x + h * 0.1, y - h, h * 0.4, h * 0.3, 0.3, '140,220,150'); }); }
    for (let n = 0; n < 56; n++) { const x = -160 + RND[n + 400] * 720, y = 232 + RND[n + 460] * 56, c = F(cl((x - 60) / 400)) > 0.5; for (const e of [-3, 0, 3]) seg(x, y, x + e * (c ? 1 : 1.6), y - (c ? 11 : 6), c ? '140,214,150' : '170,144,104', 0.85, 1.2); }
  };
  const bear = (x, y, k, step, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#6b4a34', q = '244,204,160';
    for (const [u, ph, back] of [[-30, 0, 1], [20, 2.4, 1], [-38, 3, 0], [28, 5.2, 0]]) { const w = Math.sin(step + ph) * 6; shape([[u - 9, -30], [u - 9 + w * 0.5, -14, u - 8 + w, -2], [u - 6 + w, 2, u + 10 + w, 1], [u + 12 + w, -5, u + 7 + w * 0.6, -14], [u + 9, -22, u + 9, -32]]); g.closePath(); fill(back ? '#4a3226' : c); ink(q, back ? 0.6 : 1, 1.3); }
    shape([[-48, -22], [-56, -40, -42, -52], [-26, -60, -4, -55], [10, -66, 26, -60], [34, -62, 40, -62], [37, -74, 45, -74], [53, -72, 51, -61], [57, -56, 61, -48], [70, -47, 70, -40], [68, -33, 58, -33], [48, -30, 40, -24], [20, -14, -10, -18], [-34, -16, -48, -22]]); g.closePath(); fill(c); ink(q, 1, 1.5); ell(57, -50, 1.4, 1.4); fill('#140c0a'); ell(68.5, -43, 2.6, 2.2); fill('#140c0a'); for (let n = 0; n < 26; n++) { const u = -42 + RND[n + 520] * 76, v = -52 + RND[n + 550] * 30; seg(u, v, u - 4, v + 5, q, 0.35, 1); } });
  const wood = (now) => { for (const [x, y, k] of [[262, 176, 1.3], [306, 184, 1.5], [350, 178, 1.4], [398, 188, 1.6], [446, 180, 1.4], [500, 190, 1.7], [560, 182, 1.5], [620, 192, 1.7], [690, 186, 1.6], [284, 200, 1.2], [334, 208, 1.4], [384, 212, 1.5]]) W.oak(x, y, k * 0.8, now); };
  return {
    gilgal({ now, s }) {
      day(0.6); haze(330, 130, 130, 70, 0.8, '255,190,120'); wild(150); for (let n = 0; n < 12; n++) { const t = (n / 12) * 6.283 + 0.2, x = 110 + Math.cos(t) * 74, y = 204 + Math.sin(t) * 22, h = 6 + RND[n] * 6 + Math.sin(t) * 1.5, w = 9 + RND[n + 20] * 6, e = n % 2 ? 1 : -1; shape([[x - w * e, y], [x - w * 0.9 * e, y - h * 0.5], [x - w * 0.3 * e, y - h], [x + w * 0.4 * e, y - h * 0.8], [x + w * e, y - h * 0.3], [x + w * 0.8 * e, y + 2]]); g.closePath(); fill('#4d5573'); ink(STONE, 0.95, 1.2); }
      whirl(312, 26, 140, 5, 40, now, ramp(s, 0.4, 3)); const P = curve([120, 214], [160, 250], [220, 256], [306, 240]), t = ramp(s, 1.4, 6.6), [x, y] = P(t), [u, v] = P(cl(t - 0.13)); prints(P, t, GOLD, 1.1, 0.07); eli(x, y - 8, 12, now); elisha(u - 16 * (1 - t), v - 6, 11, now);
    },
    stay({ now, s }) {
      day(0.55); wild(146); rock([[250, 236], [270, 196], [310, 168], [360, 156], [500, 150], [R, 154], [R, 236]], { c: '#35304c', n: 18 }); town(352, 168, 0.5, now, 0.7); const P = curve([-60, 268], [90, 262], [220, 262], [330, 190]); road(P, 34, 9, 0.8); const a = ramp(s, 0, 2.2), b = ramp(s, 3.4, 6.6); const [x, y] = P(lerp(0.3, 0.52, a) + 0.1 * b), [u, v] = P(lerp(0.2, 0.545, b)); eli(x, y - 9, 12.5, now); elisha(u, v - 8 + 5 * b, 11.5, now); say(x - 10, y - 12, Math.PI, now, '255,214,120', ramp(s, 1.2, 2) * (1 - ramp(s, 2.6, 3.2)), 44, 14, 0.4);
    },
    bethel({ now, s }) {
      day(0.5); land(150); town(320, 214, 1.25, now, 0.7); const t = ramp(s, 0, 2.8); eli(40, 226, 11, now, 0.8); elisha(120, 238, 13, now); sons(pts(15, lerp(330, 214, t), 244, 42, 20, 3), now, 1, 5.6); say(178, 236, Math.PI, now, SONS, ramp(s, 2.4, 3.2) * (1 - ramp(s, 5, 6)), 34, 12, 0.4); vision(150, 98, 92, 72, ramp(s, 2.6, 4), () => { const k = ramp(s, 3.6, 6.4); elisha(136, 136, 7.5, now); for (let n = 0; n < 8; n++) if (n / 8 < k) { ell(150 + n * 3.4, 126 - n * 9.6, 1.8, 1.6); fill('rgba(255,222,150,0.9)'); } eli(lerp(150, 178, k), lerp(134, 48, k), 8, now); });
    },
    jericho({ now, s }) {
      oasis(now, 0, 0.4); const t = ramp(s, 0, 3.4), P = curve([-60, 262], [20, 270], [60, 262], [112, 254]); prints(P, t, GOLD, 1, 0.12); const [x, y] = P(t), [u, v] = P(t * 0.72); eli(x, y - 8, 12.5, now); elisha(u, v - 4, 11.5, now); sons(pts(15, lerp(330, 196, ramp(s, 2, 4.8)), 244, 36, 18, 6), now, 1, 5.4); say(160, 240, Math.PI, now, SONS, ramp(s, 5, 6), 32, 12, 0.4);
    },
    both({ now, s }) {
      day(0.6); haze(330, 120, 140, 60, 0.7, '255,190,120'); land(136); g.fillStyle = '#322f48'; g.fillRect(L, 138, R - L, 500); const Q = curve([420, 138], [300, 160], [380, 182], [500, 206]); for (let n = 0; n < 40; n++) { const [x, y] = Q(n / 39); ell(x, y, 14, 5); fill('#24598c'); } for (let n = 0; n < 9; n++) { const [x, y] = Q(n / 9); shape([[x - 9, y], [x, y - 2, x + 9, y]]); ink(LAMP, 0.6, 1); } village(20, 172, 0.42, 0.7, now, 0.5); palm(66, 176, 30, 0.9); palm(-24, 178, 34, 0.9); const P = curve([20, 190], [60, 260], [200, 270], [330, 206]); road(P, 10, 20, 0.7); const t = ramp(s, 0, 6.8); for (const e of [-6, 6]) prints((q) => { const [x, y] = P(q * t * 0.93); return [x, y + e]; }, 1, e < 0 ? GOLD : ELISHA, 1.1, 0.06); const [x, y] = P(t * 0.93); eli(x + 6, y - 14, 12, now); elisha(x - 14, y + 2, 12, now);
    },
    bank({ now, s }) {
      river(now, 0, 0.5); const t = ramp(s, 0, 3); rock([[-120, 236], [-80, 196], [0, 184], [60, 190], [84, 210], [96, 236]], { c: '#3a3450', n: 9 }); sons(pts(50, 0, 208, 78, 15, 8).map(([x, y]) => [x - 60 * (1 - t), y]), now, 1, 4.4); eli(lerp(60, 126, t), 236, 13, now); elisha(lerp(30, 94, t), 250, 12, now);
    },
    divide({ now, s }) {
      const p = ramp(s, 1.8, 4); river(now, p, 0.45); splash(s); strike(s, 158, 226, 1); const t = ramp(s, 4, 7.4), X = (d) => lerp(128, 330, cl(t * 1.12 - d)); eli(X(0), 226, 12.5, now); elisha(X(0.12) - 26 * (1 - 0.2 * t), lerp(250, 232, cl(t * 4)), 11.5, now); sons(pts(20, -10, 214, 46, 12, 8), now, 0.9, 3.6);
    },
    double({ now, s }) {
      day(0.5); wild(150); water2(now); eli(150, 236, 13, now); elisha(256, 236, 12.5, now); say(246, 232, Math.PI, now, ELISHA, ramp(s, 0.6, 1.4) * (1 - ramp(s, 6, 7)), 52, 16, 0.4); const a = ramp(s, 1.4, 2.4), b = ramp(s, 3.6, 5.2); vision(206, 104, 104, 64, ramp(s, 1, 2.2), () => { spirit(150, 132, 1.1, now, a); if (b > 0.01) { spirit(lerp(150, 238, b), 132, 1.1, now + 0.4, b); spirit(lerp(150, 262, b), 136, 1.1, now, b); } for (let n = 0; n < 5; n++) if (b > 0.5) { ell(172 + n * 11, 122, 1.8, 1.6); fill(`rgba(255,222,150,${(b - 0.5) * 2})`); } });
    },
    hard({ now, s }) {
      day(0.45); wild(150); water2(now); eli(178, 238, 13, now); elisha(236, 240, 12, now); say(188, 236, 0, now, '255,214,120', ramp(s, 0.2, 1) * (1 - ramp(s, 1.8, 2.6)), 26, 12, 0.4); const a = ramp(s, 1, 2.4), b = ramp(s, 3.8, 5.4);
      vision(204, 104, lerp(100, 176, b), 74, a, () => { const k = ramp(s, 2, 3.8); eli(128, lerp(128, 56, k), 7, now); elisha(84, 140, 8, now); for (let n = 1; n < 9; n++) { ell(lerp(88, 124, n / 9), lerp(132, 64, n / 9), 1.6, 1.5); fill(`rgba(${ELISHA},${k})`); } spirit(74, 124, 0.6, now, k); spirit(94, 124, 0.6, now + 0.5, k); });
      fade(b, () => { elisha(300, 140, 8, now, 0.45); for (let n = 0; n < 5; n++) { shape([[262 + n * 18, 78 + (n % 2) * 12], [270 + n * 18, 72 + (n % 2) * 12, 280 + n * 18, 78 + (n % 2) * 12]]); ink(PALE, 0.35, 1.2); } }); // 看见，就得着；没有看见，就没有
    },
    chariot({ now, s }) {
      day(0.12); wild(150); water2(now); const t = ramp(s, 0.3, 3.4), k = ramp(s, 2, 4); eli(lerp(212, 342, k), lerp(238, 214, k), 13, now); elisha(lerp(180, 54, k), lerp(242, 250, k), 12, now); fireChariot(lerp(-190, 150, t), lerp(130, 254, t), 1.35, now);
    },
    whirl({ now, s }) {
      day(0.08); wild(156); water2(now); const t = ramp(s, 0.8, 7), m = cl((s - 2) / 3.6); whirl(214, -40, 236, 16, 92, now, ramp(s, 0, 1.4)); haze(214, lerp(220, 60, t), 110, 70, 0.9); fireChariot(lerp(70, 226, t), lerp(214, 122, t), lerp(1.1, 0.72, t), now); eli(214 + Math.sin(t * 9) * 26 * (1 - t), lerp(224, 34, t), 13, now); if (s > 1.9) mantle(lerp(236, 288, m) + Math.sin(m * 9) * 22 * (1 - m), lerp(130, 256, m), 0.8, cl((s - 1.9) * 2)); elisha(56, 250, 12, now);
    },
    cryout({ now, s }) {
      K.sky(1); wild(170); water2(now); mantle(300, 254, 0.85); const t = ramp(s, 0, 6.4); haze(236, 20, 120, 60, 1.1 * (1 - 0.5 * t)); const P = curve([200, 120], [280, 90], [260, 40], [226, 14]); for (let n = 0; n < 26; n++) { const q = n / 26; if (q < 0.3 + t * 0.7) { const [x, y] = P(q); ell(x + (RND[n] - 0.5) * 16, y + (RND[n + 30] - 0.5) * 10, 2.4 - q, 2.2 - q); fill(`rgba(255,${170 + (n % 3) * 26},90,${0.9 * (0.35 + 0.65 * q)})`); } } const [x, y] = P(lerp(0.3, 1, t)); fireChariot(x - 16, y + 18, lerp(0.62, 0.34, t), now); eli(x + 4, y - 6, lerp(7, 4, t), now); elisha(120, 244, 14, now); for (const o of [0, 1, 2]) say(126, 236, -1.0, now + o * 0.3, ELISHA, ramp(s, 0.4 + o * 0.6, 1.4 + o * 0.6), 30 + o * 34, 14 + o * 20, 0.4);
    },
    torn({ now, s }) {
      K.sky(1); wild(170); water2(now); veil(0.2); const t = ramp(s, 1.6, 4.4); for (let n = 0; n < 14; n++) { const q = cl(s / 6 + RND[n] * 0.4); ell(180 + RND[n + 40] * 110, lerp(10, 90, RND[n + 60]) + q * 40, 1.8, 1.6); fill(`rgba(255,190,110,${0.9 * (1 - q)})`); } elisha(120, 214, 13, now, 1 - 0.25 * t); W.tears(120, 226, 262, now, 0.8 * t); W.rent(232, 244, 1.35, t, '#35594c', '182,236,190');
    },
    pick({ now, s }) {
      river(now, 0, 0.12); const a = ramp(s, 0, 2), t = ramp(s, 2.4, 6.4), x = lerp(384, 326, t); mantle(x + 18, lerp(250, 262, t), 0.85); elisha(lerp(450, x - 22, a), lerp(224, 234, t), 13, now); sons(pts(20, -10, 214, 46, 12, 8), now, 0.8, 3.6);
    },
    again({ now, s }) {
      const p = ramp(s, 1.8, 4); river(now, p, 0.3); above(204, 0.7 * p, now); splash(s); strike(s, 272, 226, -1); const t = ramp(s, 4, 7.4); elisha(lerp(312, 96, t), lerp(236, 228, t), 13, now); haze(lerp(312, 96, t), 226, 70, 50, 0.7 * t); mantle(lerp(330, 96, t), 262, 0.62, ramp(s, 5.6, 7.2)); sons(pts(20, -20, 210, 40, 12, 8), now, 0.9, 3.6);
    },
    rests({ now, s }) {
      day(0.35); wild(150); water2(now, 1); const t = ramp(s, 0.2, 2.8), k = ramp(s, 3.6, 5.6); above(262, t, now); haze(262, 214, 90, 70, t); elisha(262, 220, 14, now); for (const [e, d] of [[-24, 0], [24, 0.35]]) spirit(262 + e * (1 - ramp(s, 2, 3.6)), lerp(40, 216, ramp(s, 0.4 + d, 3 + d)), 0.95, now + d, ramp(s, 0.4 + d, 1.2 + d) * (1 - ramp(s, 3.4, 4.4))); haze(262, 218, 60, 46, 1.4 * ramp(s, 3, 4.6), '255,200,110'); mantle(330, 250, 0.7); const P = pts(34, lerp(-10, 120, ramp(s, 0, 3)), 236, 66, 34, 7); P.forEach(([x, y]) => { if (k > 0.02) { ell(x, y + 7, 10 * k, 2.6 * k); fill(`rgba(${SONS},0.5)`); } one(x, y + 3 * k, SONS, lerp(5.6, 4.4, k), 1, now); });
    },
    plead({ now, s }) {
      day(0.35); land(156); sons(pts(34, 92, 240, 62, 32, 7), now, 1, 5.2); elisha(300, 232, 14, now); say(154, 232, 0, now, SONS, ramp(s, 0.2, 1) * (1 - ramp(s, 4, 5)), 46, 16, 0.4); say(290, 230, Math.PI, now, ELISHA, ramp(s, 5, 6), 46, 16, 0.4); vision(196, 100, 132, 70, ramp(s, 0.8, 2.2), () => { path([[60, 180], [84, 128], [104, 108], [118, 62], [136, 84], [150, 100], [172, 150], [196, 164], [214, 160], [236, 118], [262, 108], [290, 124], [340, 118], [340, 180]]); g.closePath(); fill('#38344f'); ink(EARTH, 1, 1.5); for (const [a, b, c, d] of [[118, 62, 112, 120], [118, 62, 138, 130], [236, 118, 232, 150], [262, 108, 270, 146]]) seg(a, b, c, d, EARTH, 0.4, 1); const u = cl((s - 2) / 3), Q = [[132, 70], [196, 152], [280, 108]], q = u * 2, m = Math.min(1, Math.floor(q)), f = ramp(q - m, 0, 1); eli(lerp(Q[m][0], Q[m + 1][0], f), lerp(Q[m][1], Q[m + 1][1], f) - Math.sin(f * Math.PI) * 20, 7, now, 0.85); for (let n = 0; n < 3; n++) { const [x, y] = Q[n]; haze(x, y, 26, 18, 0.7 * ramp(u * 2, n - 0.2, n + 0.1)); } });
    },
    search({ now, s }) {
      const d = cl(s / 7.4) * 3, u = d >= 3 ? 1 : d % 1; day(0.12 + 0.6 * Math.max(0, Math.sin(u * Math.PI))); { const x = lerp(-40, 440, u); if (d < 3) sun(x, 120 - Math.sin(u * Math.PI) * 88, 12, now); else moon(330, 50, 1); }
      const R0 = [[L, 196], [-240, 150], [-120, 176], [-20, 122], [60, 164], [128, 92], [196, 158], [262, 104], [330, 162], [420, 112], [520, 170], [640, 120], [R, 170]]; path([...R0, [R, 700], [L, 700]]); g.closePath(); fill('#35314c'); path(R0); ink(EARTH, 0.95, 1.6); for (let n = 1; n < R0.length - 1; n++) { const [x, y] = R0[n]; for (const e of [-1, 1]) { shape([[x, y + 4], [x + e * 12, y + 40, x + e * 40, y + 110]]); ink(EARTH, 0.2, 1); } }
      for (let n = 0; n < 50; n++) { const k = ramp(s, 0.2, 2), x = lerp(200, -10 + RND[n + 600] * 420, k) + Math.sin(s * 1.3 + n) * 12, y = lerp(286, 150 + RND[n + 660] * 130, k) + Math.cos(s * 1.1 + n * 2) * 7; one(x, y, SONS, 4.6, 1, now); }
    },
    badwater({ now, s }) {
      oasis(now, 0, 0.45); const t = ramp(s, 0, 2.4), k = ramp(s, 3, 5.6); elisha(lerp(-40, 62, t), 256, 13, now); folks(pts(9, lerp(330, 206, t), 262, 40, 13, 4), now, { r: 6.4 }); say(156, 256, Math.PI, now, LAMP, ramp(s, 2, 2.8) * (1 - ramp(s, 6, 6.8)), 34, 14, 0.4); for (const [x, y] of [[226, 178], [268, 160], [300, 178]]) { if (k < 0.98) one(x, y, '255,240,214', 4.6, 1 - k, now); if (k > 0.3) W.gone(x, y, 4.6, '255,240,214', (k - 0.3) * 1.3); }
    },
    salt({ now, s }) {
      day(0.5); land(120); g.fillStyle = '#3a3344'; g.fillRect(L, 124, R - L, 500); const k = ramp(s, 3.2, 7.4), P = curve([200, 178], [196, 214], [230, 246], [214, 330]);
      const strip = (c, line, u = 1) => { const A = [], B = []; for (let n = 0; n <= 24; n++) { const t = (n / 24) * u, [x, y] = P(t), w = lerp(26, 92, t); A.push([x - w, y]); B.push([x + w, y]); } path([...A, ...B.reverse()]); g.closePath(); fill(c); ink(line, 0.9, 1.4); }; strip('#47513a', '186,196,140'); if (k > 0.02) strip('#2a6ea6', LAMP, k); for (let n = 0; n < 22; n++) { const t = (((n / 22 + now * 0.06) % 1) + 1) % 1, [x, y] = P(t), w = lerp(22, 80, t), u = (RND[n + 700] - 0.5) * 1.4 * w; shape([[x + u - w * 0.25, y], [x + u, y - 3, x + u + w * 0.25, y]]); ink(k > t ? LAMP : '204,184,136', 0.7, 1.1); }
      rock([[96, 200], [104, 150], [140, 116], [196, 104], [262, 114], [296, 152], [306, 202], [250, 206], [232, 184], [200, 176], [170, 184], [152, 204]], { c: '#4a4258', n: 12 });
      const a = ramp(s, 0, 1.6), r = ramp(s, 1.6, 2.6) * 1, bx = lerp(330, 268, a), by = lerp(150, 88, a); at(bx, by, -1.05 * r, () => { shape([[-30, -8], [-26, 14, 0, 16], [26, 14, 30, -8]]); g.closePath(); fill('#a5643f'); ink('255,214,170', 1, 1.8); ell(0, -8, 30, 7); fill('#6d3e28'); ink('255,214,170', 1, 1.4); ell(0, -8, 24 * (1 - 0.6 * ramp(s, 2, 5.6)), 4.8); fill('#f4f4fb'); });
      const f = ramp(s, 2, 2.6) ; for (let n = 0; n < 90; n++) { const q = (((now * 0.8 + RND[n + 740]) % 1) + 1) % 1; ell(lerp(244, 208, q) + (RND[n + 780] - 0.5) * lerp(8, 34, q), lerp(100, 196, q * q), 1.5, 1.4); fill(`rgba(250,250,255,${f})`); } elisha(334, 214, 14, now); say(322, 208, Math.PI, now, ELISHA, ramp(s, 6, 7), 40, 16, 0.4);
    },
    healed({ now, s }) { const t = ramp(s, 0.4, 6); oasis(now, t, 0.5 + 0.25 * t); haze(240, 180, 200, 80, 0.4 * t); for (const [x, y, d] of [[226, 178, 0.5], [268, 160, 0.6], [300, 178, 0.7], [190, 254, 0.75], [216, 262, 0.8], [250, 252, 0.85]]) { const a = ramp(t, d, d + 0.15); if (a > 0.02) one(x, y, '255,240,214', 5, a, now); } folks(pts(8, 306, 250, 30, 12, 4), now, { r: 6.2 }); elisha(62, 256, 13, now); },
    boys({ now, s }) {
      day(0.6); wild(150); rock([[220, 240], [250, 190], [300, 162], [380, 150], [520, 146], [R, 150], [R, 240]], { c: '#35304c', n: 18 }); town(360, 164, 0.55, now, 0.7); const P = curve([-60, 262], [90, 268], [220, 262], [344, 188]); road(P, 36, 9, 0.85); const t = ramp(s, 0, 3.2); { const [x, y] = P(lerp(0.12, 0.36, t)); elisha(x, y - 9, 13, now); } for (let n = 0; n < 26; n++) { const [x, y] = P(lerp(1, 0.6 + (n % 13) * 0.022, ramp(s, 0.4 + n * 0.04, 3.4 + n * 0.04))); one(x + (RND[n + 40] - 0.5) * 44 * t, y + (RND[n + 80] - 0.5) * 26 * t - Math.abs(Math.sin(s * 5 + n * 1.7)) * 7 * (s < 7 ? 1 : 0), KID, 4.4, 1, now); } for (const o of [0, 1]) say(212, 226, Math.PI - 0.2 + o * 0.35, now + o * 0.4, KID, ramp(s, 3, 4), 60, 22, 0.35);
    },
    bears({ now, s }) {
      day(0.25); land(156); g.fillStyle = '#2b3040'; g.fillRect(L, 158, R - L, 500); wood(now); const t = ramp(s, 0.4, 5), run = ramp(s, 1.4, 5.2); road(curve([-60, 262], [90, 268], [220, 262], [344, 262]), 36, 40, 0.5); for (let n = 0; n < 26; n++) if (run < 0.98) one(lerp(190, -60, run) + (RND[n + 40] - 0.5) * 90, 226 + (RND[n + 80] - 0.5) * 46, KID, 4.4, 1 - run, now); bear(lerp(370, 216, t), 226, 0.95, t < 1 ? s * 4 : 0.6, -1); bear(lerp(450, 320, t), 270, 1.15, t < 1 ? s * 4 + 1.5 : 1.9, -1); elisha(60, 236, 13, now);
    },
    carmel({ now, s }) {
      day(0.5); W.carmel(now, { y: 206, k: 0.8, green: 1 }); samaria(350, 236, 0.5, now, { lit: 0.8 }); const P = curve([60, 270], [70, 160], [150, 118], [176, 126]), Q = curve([176, 126], [230, 150], [220, 220], [322, 244]), a = ramp(s, 0, 3), b = ramp(s, 3.6, 7.6); prints(P, a, ELISHA, 1.1, 0.07); prints(Q, b, ELISHA, 1.1, 0.07); const [x, y] = b > 0 ? Q(b) : P(a); elisha(x, y - 9, 12.5, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
