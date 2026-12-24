// 《启示录》第 7 章的画面：四位天使拉住风、十二支派受印、数不过来的一大群人、生命水的泉源。光色与零件照第 1、4、5、6 章。
// 受印 = 光里面亮起一点金；十二支派 = 十二顶帐棚的营地，各有自己的颜色；白袍平铺在光的旁边，棕榈枝一枝枝竖起来。
import { GOLD, L, LAMP, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { STONE, WOOD } from './luke-1.js';
import { BLOOD, ELDER, LEAF, NATIONS, RND, SEER, WARM } from './revelation-1.js';
import { book } from './revelation-5.js';
import { robeProps } from './revelation-6.js';

export const BEATS = [
  { at: '拉住地上四方的风', set: 'winds', dur: 8, p: {} },
  { at: '从太阳升起的地方上来', set: 'east', dur: 7.5, p: {} },
  { at: '在我们上帝的仆人额上盖了印', set: 'mark', dur: 7.5, p: {} },
  { at: '共有十四万四千', set: 'camp', dur: 7.5, p: {} },
  { at: '每一支派都是一万二千', set: 'tribes', dur: 9, p: {} },
  { at: '没有人数得过来', set: 'crowd', dur: 8, p: {} },
  { at: '手里拿着棕榈枝', set: 'palms', dur: 7.5, p: {} },
  { at: '救恩属于我们', set: 'shout', dur: 7, p: {} },
  { at: '在宝座前脸伏在地上', set: 'angels', dur: 7.5, p: {} },
  { at: '这些穿白袍的是谁', set: 'who', dur: 7, p: {} },
  { at: '把自己的袍子洗了', set: 'wash', dur: 8, p: {} },
  { at: '支起帐幕遮盖他们', set: 'tent', dur: 7.5, p: {} },
  { at: '他们不再饿', set: 'fed', dur: 7.5, p: {} },
  { at: '领他们到生命水的泉源', set: 'spring', dur: 8, p: {} },
  { at: '每一滴眼泪', set: 'tears', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K, V = book(K), { G, angel, bow, box, cloud, crowd, fade, four, haze, heaven, john, lamb, living, loaf, poly, seat, shape, trail, words } = V, robe = robeProps(K);
  const land = (y, c) => { g.fillStyle = c; g.fillRect(L, y, R - L, 700); seg(L, y, R, y, STONE, 0.5, 1.1); };
  /** 一枝棕榈：(x, y) 是柄底，h 高，lean 往哪边弯 */
  const frond = (x, y, h, lean, now, a = 1) => fade(a, () => { const w = Math.sin(now * 1.3 + x * 0.05) * 0.05, P = (t) => [x + (lean + w) * h * t * t, y - h * t]; path(Array.from({ length: 11 }, (_, n) => P(n / 10))); ink('150,180,96', 1, Math.max(1.2, h * 0.03)); for (let n = 13; n >= 0; n--) for (const e of [-1, 1]) { const t = 0.26 + n * 0.055, [X, Y] = P(t), l = h * 0.36 * Math.sin(Math.PI * (0.22 + (t - 0.26) * 0.92)), q = lean * t * 1.6 + e * (1.05 - t * 0.55), ux = Math.sin(q), uy = -Math.cos(q); poly([[X, Y], [X + ux * l * 0.5 - uy * l * 0.09, Y + uy * l * 0.5 + ux * l * 0.09, X + ux * l, Y + uy * l + l * 0.1], [X + ux * l * 0.5 + uy * l * 0.07, Y + uy * l * 0.5 - ux * l * 0.07, X, Y]], n % 2 ? '#5f9a52' : '#4a8048', LEAF, 1, 0.7); } });
  /** 山羊毛的矮帐棚 */
  const booth = (x, y, k, c, now) => at(x, y, 0, () => { g.scale(k, k); shape([[-35.5, 0], [-29.5, -9.8, -22, -19.7], [-10.7, -20.2, 0, -24], [10.7, -20.2, 22, -19.7], [29.5, -9.8, 35.5, 0]]); g.closePath(); fill('#3a3040'); ink(c, 1, 1.4); for (const q of [-24, -7, 7, 23]) seg(q, -19 + Math.abs(q) * 0.12, q * 1.12, 0, c, 0.4, 0.8); poly([[-7, 0], [-6, -14], [6, -14], [7, 0]], '#e6a850', c, 0.9, 0.9); for (const e of [-1, 1]) { seg(e * 25, -16, e * 43, 1, c, 0.8, 0.9); seg(e * 42.4, -3, e * 43.5, 2.5, c, 1, 1.4); } });
  const TRIBES = ['255,206,110', '255,150,120', '206,226,140', '150,214,255', '150,232,196', '222,176,255', '255,176,206', '236,240,255', '255,178,96', '120,196,232', '232,214,176', '190,190,255'];
  /** 受了印的一个人：光里面亮起一点金 */
  const sealed = (x, y, r, c, k = 1) => { light(x, y, r, c, 1); if (k > 0) { haze(x, y, r * 6 * k, r * 6 * k, 0.8 * k); light(x, y, r * 0.52 * k, GOLD, k); } };

  return {
    winds({ s, now }) {
      // 地在当中，四个角上各一位天使；四股风冲到它们跟前就停住，树一动不动
      const k = ramp(s, 3.8, 6.4); sky(0.9); poly([[L, 96], [R, 96], [R, 700], [L, 700]], '#1c4676', '150,206,255', 1, 1.2); for (let n = 0; n < 34; n++) { const [u, v] = RND[n + 10], x = L + u * (R - L), y = 104 + v * 180, r = Math.sin(now * 1.6 + n) * 4 * (1 - k); shape([[x, y], [x + 8, y - 3 - r, x + 16, y]]); ink('150,206,255', 0.5, 1); } poly([[92, 138], [150, 124, 210, 130], [280, 122, 322, 142], [350, 176, 330, 214], [300, 250, 230, 246], [170, 260, 104, 240], [52, 214, 64, 176], [70, 148, 92, 138]], '#2f5038', '190,226,150', 1, 1.6); for (const [x, y, z, kind] of [[126, 176, 0.9, 'round'], [176, 160, 0.8, 'palm'], [262, 164, 0.85, 'round'], [220, 206, 1.1, 'palm'], [144, 222, 1, 'fruit'], [290, 212, 1, 'round']]) { g.save(); g.translate(x, y); g.transform(1, 0, (-0.55 + 0.22 * Math.sin(now * 5 + x)) * (1 - k), 1, 0, 0); G.plant(kind, 0, 0, z, now * (1 - k)); g.restore(); }
      for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 60], t = (now * (0.5 + w * 0.3) + u) % 1, x = lerp(-420, 800, t), y = 40 + v * 240, S = []; for (let q = 0; q <= 1.001; q += 0.05) S.push([x + q * (70 + w * 90), y + Math.sin(q * 5 + n + now) * 6 - q * 8]); path(S); ink('232,240,255', (1 - k) * 0.85 * Math.sin(Math.PI * t), 1.8); if (n % 2) { const X = x + 40, Y = y + Math.sin(now * 5 + n) * 12; g.save(); g.translate(X, Y); g.rotate(now * 5 + n); poly([[-6, 0], [0, -4, 6, 0], [0, 4, -6, 0]], '#7ab060', LEAF, (1 - k) * Math.sin(Math.PI * t), 0.8); g.restore(); } }
      [[52, 92, -1, -1], [348, 92, 1, -1], [52, 256, -1, 1], [348, 256, 1, 1]].forEach(([x, y, ex, ey], n) => { for (let m = 0; m < 9; m++) { const [, v, w] = RND[m + n * 20 + 60], S = []; for (let q = 0; q <= 1.001; q += 0.05) { const a = 0.4 + q * (3.6 + w), d = (8 + m * 2.2) * (1 - q * 0.62); S.push([x + ex * (44 + m * 13) + Math.cos(a) * d * ex, y + (v - 0.5) * 46 + Math.sin(a) * d * 0.7]); } path(S); ink('232,240,255', 0.85 * k, 1.6); } angel(x, y, now, ramp(s, 2.6, 4.4), 0.66); });
    },
    east({ s, now }) {
      // 太阳从地平线上来，一位天使从那里过来，前面带着一枚印
      const k = ramp(s, 0.2, 6); sky(1 - 0.5 * k); K.dawn(0.95 * k); const X = 292, Y = lerp(236, 150, k); haze(X, 180, 330, 150, 1.4 * k, '255,190,110'); V.G.sun(X, Y, 32, now, 1); hills(196, L, R, 1); land(200, '#22243f'); const x = lerp(X, 158, k), y = lerp(200, 118, k); angel(x, y, now, 1, 1.25); fade(ramp(s, 1.6, 3.4), () => { const a = x - 82, b = y + 34; haze(a, b, 80, 80, 1.3); poly([[a - 7, b - 34], [a - 9, b - 10], [a + 9, b - 10], [a + 7, b - 34], [a, b - 40, a - 7, b - 34]], '#8a5a34', '255,224,170', 1, 1.5); poly([[a - 21, b - 10], [a - 24, b + 10], [a + 24, b + 10], [a + 21, b - 10]], '#c8923e', '255,244,206', 1, 1.8); ell(a, b + 11, 24, 8); fill('#f0c870'); ink('255,250,226', 1, 1.6); ell(a, b + 11, 15, 4.6); ink('150,96,36', 1, 1.3); for (const e of [-1, 0, 1]) seg(a + e * 6, b + 8, a + e * 4, b + 14, '150,96,36', 1, 1.4); }); for (let n = 0; n < 9; n++) light(36 + n * 40, 254 + ((n * 5) % 3) * 9, 6, LAMP, 0.6 + 0.4 * k);
    },
    mark({ s, now }) {
      // 印一个一个点过去，被点到的人里面亮起金色；远处的风还停着
      const k = cl((s - 0.4) / 6) * 13; sky(0.7); K.dawn(0.4); hills(130, L, R, 0.8); land(138, '#20264a'); for (const [x, z] of [[24, 1], [376, 1.1], [110, 0.7], [300, 0.75]]) G.plant('palm', x, 146, z * 1.3, 0); const P = Array.from({ length: 13 }, (_, n) => [40 + ((n * 0.618) % 1) * 320, 172 + RND[n + 70][0] * 88]).sort((a, b) => a[0] - b[0]); P.forEach(([x, y], n) => sealed(x, y, 9, LAMP, cl(k - n))); const i = Math.min(12, Math.floor(k)), f = ease(cl((k - i) * 1.4)), A = P[Math.max(0, i - 1)], B = P[i], x = lerp(A[0], B[0], f), y = lerp(A[1], B[1], f) - 42 - Math.sin(Math.PI * f) * 14; if (k < 12.9) { haze(x, y + 10, 40, 40, 1); poly([[x - 4, y - 16], [x - 5, y], [x + 5, y], [x + 4, y - 16]], '#8a5a34', '255,224,170', 1, 1.1); poly([[x - 11, y], [x - 13, y + 11], [x + 13, y + 11], [x + 11, y]], '#d8a448', '255,244,206', 1, 1.4); } angel(200, 74, now, 1, 1);
    },
    camp({ s, now }) {
      // 从高处看：一大片营地，十二支派围成四面，灯一片片亮起来
      const k = ramp(s, 0.3, 6.4); sky(0.8); hills(74, L, R, 0.8); land(80, '#20243f'); haze(200, 180, 330, 150, 0.9 * k); for (let n = 0; n < 12; n++) { const side = Math.floor(n / 3), m = (n % 3) - 1, [cx, cy] = [[200 + m * 74, 112], [340, 166 + m * 36], [200 - m * 92, 250], [60, 166 - m * 36]][side], q = cl(k * 12 - n + 0.6); for (let r = 0; r < 12; r++) { const [u, v] = RND[r + n * 12 + 20], x = cx + (((r % 4) - 1.5) * 15 + (u - 0.5) * 7), y = cy + (Math.floor(r / 4) - 1) * 9 + (v - 0.5) * 4; ell(x, y, 2.6, 2.6); fill(`rgba(120,130,170,${0.5 * (1 - q)})`); light(x, y, 3.6, TRIBES[n], q); } } haze(200, 180, 70, 50, 1.4 * k); light(200, 182, 9, GOLD, k);
    },
    tribes({ s, now }) {
      // 走近看：十二顶帐棚，一顶接一顶点亮，每一顶前面都是一样多的人，没有一顶是空的
      const k = cl((s - 0.3) / 7.4) * 12; sky(0.8); hills(70, L, R, 0.7); land(78, '#1f2444'); for (let n = 0; n < 12; n++) { const r = Math.floor(n / 4), c = n % 4, z = 0.84 + r * 0.13, x = 200 + (c - 1.5) * (88 + r * 5), y = 122 + r * 64, q = cl(k - n); fade(0.3 + 0.7 * q, () => booth(x, y, z * 1.05, TRIBES[n], now)); haze(x, y - 4, 70 * q, 50 * q, 0.9 * q, TRIBES[n]); for (let m = 0; m < 6; m++) sealed(x + (m - 2.5) * 11 * z, y + 11 * z + ((m * 5) % 3) * 4, 3.7 * z, TRIBES[n], cl(q * 7 - m) * (q > 0 ? 1 : 0)); }
    },
    crowd({ s, now }) {
      // 镜头往后退：一群人外面还是人，一直铺到天边
      const k = ramp(s, 0.2, 6.4), z = lerp(2.1, 1, k); heaven(now, { rim: 0 }); g.save(); g.translate(200, 92); g.scale(z, z); g.translate(-200, -92); bow(200, 62, 58, now, 1); seat(200, 66, 0.56, now); lamb(200, 140, 0.62, now, {}); for (let m = 0; m < 420; m++) { const [u, v] = RND[(m * 7 + 13) % 400], t = m / 420, y = 124 + t ** 1.5 * 170, w = 250 + t * 480; let x = 200 + (RND[(m * 11 + 29) % 400][2] - 0.5) * 2 * w + (u - 0.5) * 60; if (Math.abs(x - 200) < 52 - t * 60) x += x < 200 ? -70 : 70; light(x, y + (v - 0.5) * 12, lerp(1.9, 5.2, t), NATIONS[m % 6], 0.85 + 0.15 * Math.sin(now * 1.7 + m)); } g.restore(); haze(200, 60, 200, 100, 0.6, WARM);
    },
    palms({ s, now }) {
      // 白袍铺在各人旁边，棕榈枝一枝一枝竖起来
      heaven(now, { rim: 0 }); haze(200, 20, 280, 140, 1.2, WARM); [[34, 214, 128, -0.2], [118, 206, 138, 0.14], [206, 212, 132, -0.12], [294, 204, 140, 0.18], [372, 214, 126, -0.1], [-60, 214, 120, 0.1], [460, 214, 120, -0.1], [540, 208, 130, 0.1], [-140, 210, 130, -0.1]].forEach(([x, y, h, e], n) => { const q = ramp(s, 1.2 + (n % 5) * 0.75, 2.8 + (n % 5) * 0.75); g.save(); g.translate(x, y); g.rotate((1 - q) * 1.35); frond(0, 0, h * (0.5 + 0.5 * q), e, now, 0.35 + 0.65 * q); g.restore(); }); [[74, 252], [200, 252], [326, 252]].forEach(([x, y], n) => robe(x, y, 44, ramp(s, 0.1 + n * 0.3, 1.2 + n * 0.3))); for (let n = 0; n < 8; n++) light([12, 136, 262, 388, 30, 142, 256, 376][n], [250, 246, 252, 246, 276, 278, 276, 278][n], 7, NATIONS[n % 6], 1);
    },
    shout({ s, now }) {
      // 喊声一粒粒从人群升上去，汇到宝座和羔羊那里
      const k = ramp(s, 2, 5.4); heaven(now, { rim: 0 }); bow(200, 78, 92, now, 1); seat(200, 84, 0.98, now); haze(200, 90, 200 * k, 150 * k, 0.9 * k, WARM); lamb(200, 212, 0.92, now, {}); crowd(-420, 820, 226, 286, 120, now, { r: 5 }); for (let n = 0; n < 230; n++) { const [u, v, w] = RND[n + 60], t = (now * (0.16 + v * 0.08) + w) % 1, x0 = -40 + u * 480, e = x0 < 200 ? -1 : 1; ell(lerp(x0, 200 + e * 34, t ** 1.6) + Math.sin(t * 7 + n) * 5, lerp(240, 90, t), 2.8, 2.8); fill(`rgba(${NATIONS[n % 6]},${k * Math.sin(Math.PI * t)})`); }
    },
    angels({ s, now }) {
      // 一圈天使先是高高地围着，一齐伏到地上
      const k = ramp(s, 1.4, 5); heaven(now, { rim: 0 }); bow(200, 84, 100, now, 1); seat(200, 90, 1.05, now); haze(200, 200, 330, 60, 1 * k); for (let n = 0; n < 11; n++) { const u = n / 5 - 1, q = ease(cl(k * 1.4 - Math.abs(u) * 0.4)); angel(200 + u * lerp(200, 184, q), lerp(120 + Math.abs(u) * -40 + (1 - Math.abs(u)) * 100, 250 - Math.abs(u) * 26, q), now + n, 1, 0.56); } for (let n = 0; n < 7; n++) { const t = (now * 0.16 + n / 7) % 1; for (let m = 0; m < 9; m++) { ell(200 + (n - 3) * lerp(52, 12, t) + Math.sin(m * 2 + now) * 5, lerp(236, 110, t) + m * 3, 1.7, 1.7); fill(`rgba(${WARM},${k * Math.sin(Math.PI * t)})`); } }
    },
    who({ s, now }) {
      // 淡金的长老走到约翰旁边，光粒从他那里指过去，照到一排白袍上
      const k = ramp(s, 0, 2), j = ramp(s, 1.8, 3.6); heaven(now, { rim: 0 }); haze(280, 30, 240, 140, 1, WARM); crowd(170, 820, 120, 166, 60, now, { r: 3.8, a: 0.85 }); [[254, 200], [346, 196], [230, 256], [332, 254], [440, 200], [430, 256], [530, 230]].forEach(([x, y], n) => { robe(x, y, 40, 0.45 + 0.55 * j); }); john(54, 236, now, 1, 12); light(lerp(200, 108, k), lerp(190, 206, k), 12, ELDER, 1); const X = lerp(200, 108, k), Y = lerp(190, 206, k); for (let n = 0; n < 40; n++) { const [u, v, w] = RND[n + 60], t = (now * 0.3 + w) % 1; ell(lerp(X + 14, 226 + u * 140, t), lerp(Y, 190 + v * 74, t) - Math.sin(Math.PI * t) * 34, 2.1, 2.1); fill(`rgba(${ELDER},${j * Math.sin(Math.PI * t)})`); }
    },
    wash({ s, now }) {
      // 一只石盆，盆里是红的；沾了泥的袍子从左边进去，从右边出来是白的
      heaven(now, { rim: 0 }); haze(200, 200, 250, 110, 1); lamb(316, 178, 1.15, now, {}); poly([[108, 200], [292, 200], [286, 248], [114, 248]], '#4a5170', STONE, 1, 1.8); for (const [a, b, c, d] of [[170, 200, 168, 248], [232, 200, 234, 248], [111, 224, 289, 224]]) seg(a, b, c, d, STONE, 0.35, 1); poly([[108, 200], [130, 178], [270, 178], [292, 200]], '#5a6282', STONE, 1, 1.6); poly([[122, 197], [137, 182], [263, 182], [278, 197]], '#a8302c', '255,170,150', 0.9, 1.2); haze(200, 190, 90, 24, 0.7, '255,214,190'); for (let n = 0; n < 5; n++) { const t = (now * 0.3 + n / 5) % 1; shape([[150 + n * 22, 192 + (n % 2) * 3], [158 + n * 22, 189 + (n % 2) * 3, 166 + n * 22, 192 + (n % 2) * 3]]); ink('255,190,170', 0.7 * Math.sin(Math.PI * t), 1.2); }
      const put = (x, y, w, dirt, a) => { robe(x, y, w, a, dirt ? '#8a7c78' : '#f4f7ff', dirt ? '66,52,54' : '128,142,190'); if (dirt) fade(a, () => { for (let n = 0; n < 10; n++) { const [u, v, z] = RND[n + 40]; ell(x + (u - 0.5) * w * 1.5, y + (v - 0.5) * w * 0.5, 3 + z * 5, 2 + z * 2.6); fill('#4c3a32'); } }); }; for (const [n, x0] of [[0, 62], [1, 38]]) { const q = ramp(s, 0.8 + n * 1.8, 2.4 + n * 1.8), o = ramp(s, 2.4 + n * 1.8, 4 + n * 1.8), y0 = 214 + n * 40; if (q < 1) put(lerp(x0, 170, q), lerp(y0, 186, q) - Math.sin(Math.PI * q) * 40, 40, true, 1 - Math.max(0, q - 0.8) * 5); if (o > 0) { const x = lerp(230, 340 + n * 14, o), y = lerp(186, y0, o) - Math.sin(Math.PI * o) * 40; haze(x, y, 80 * o, 50 * o, 1.1 * o, '236,242,255'); put(x, y, 40, false, cl(o * 5)); } }
    },
    tent({ s, now }) {
      // 一幅大帐幕从宝座那边撑开，盖住所有的人
      const k = ramp(s, 0.6, 5); heaven(now, { rim: 0 }); haze(200, 60, 300, 160, 1.1, WARM); const w = lerp(130, 330, k), y1 = lerp(150, 214, k); crowd(-120, 520, 216, 280, 76, now, { r: 5 }); const TOP = [[-1, 0.62], [-0.72, 0.2], [-0.46, 0.36], [-0.2, 0], [0, 0.14], [0.2, 0], [0.46, 0.36], [0.72, 0.2], [1, 0.62]].map(([u, v]) => [200 + u * w, lerp(y1 - 128, y1 - 26, v)]); for (const u of [-0.72, -0.2, 0.2, 0.72]) seg(200 + u * w, y1 - 90, 200 + u * w, y1 + 40, WOOD, k, 3.6); const q = g.createLinearGradient(0, y1 - 130, 0, y1); q.addColorStop(0, '#b88a58'); q.addColorStop(1, '#5e4234'); poly([...TOP, [200 + w, y1 - 16], [200, y1 - 34, 200 - w, y1 - 16]], q, '255,240,204', 1, 1.8); for (let n = 1; n < 24; n++) { const u = n / 12 - 1, m = Math.min(7, Math.floor((u + 1) * 4)); let a = TOP[0], b = TOP[1]; for (let h = 0; h < 8; h++) if ((TOP[h][0] - 200) / w <= u) { a = TOP[h]; b = TOP[h + 1]; } const X = 200 + u * w, Y = lerp(a[1], b[1], cl((X - a[0]) / (b[0] - a[0]))); seg(X, Y + 2, X, y1 - 25 + u * u * 9 - (1 - u * u) * 1, '255,232,190', n % 2 ? 0.22 : 0.5, n % 2 ? 1 : 2.2); } for (let n = 0; n < 60; n++) { const u = n / 30 - 1, Y = y1 - 25 + u * u * 9; seg(200 + u * w, Y, 200 + u * w, Y + 6, '255,232,190', 0.8, 1.2); } for (const e of [-1, 1]) seg(200 + e * w, y1 - 60, 200 + e * (w + 60), y1 + 46, '255,232,190', 0.8, 1.3); haze(200, 236, 260, 60, 1.1 * k); haze(200, 20, 150, 60, 1.6, '255,250,236'); for (let n = 0; n < 40; n++) { const [u, v, z] = RND[n + 60], t = (now * 0.14 + z) % 1; ell(200 + (u - 0.5) * 2 * w * 0.8, lerp(170, 270, t), 1.8, 1.8); fill(`rgba(${WARM},${k * Math.sin(Math.PI * t)})`); }
    },
    fed({ s, now }) {
      // 毒太阳被一棵大树的荫挡住；树荫底下饼和水都有
      const k = ramp(s, 1, 5); sky(0.4); K.dawn(0.9); V.G.sun(338, 44, 26, now, 1); haze(330, 50, 300, 200, 0.9 * (1 - k * 0.7), '255,170,90'); hills(176, L, R, 0.8); land(182, '#4a3a34'); for (let n = 0; n < 7; n++) { const x = 230 + n * 30; path([0, 1, 2, 3, 4, 5].map((m) => [x + Math.sin(m * 1.4 + now * 3 + n) * 3, 176 - m * 9])); ink('255,206,150', 0.4 * (1 - k), 1.4); } ell(158, 246, 190 * k, 42 * k); fill('rgba(24,30,58,0.72)'); const T0 = [[140, 250], [150, 200, 142, 156], [168, 156], [166, 206, 184, 250]]; poly(T0, '#5e4028', '226,180,126', 1, 1.6); for (const [x, y] of [[84, 110], [226, 108], [150, 84]]) { shape([[154, 172], [lerp(154, x, 0.5), 140, x, y]]); ink('94,64,40', 1, 7); } for (let n = 0; n < 130; n++) { const [u, v, w] = RND[n + 40], q = cl(k * 1.5 - w * 0.5), t = u * TAU, r = Math.sqrt(v), x = 154 + Math.cos(t) * r * 128, y = 100 + Math.sin(t) * r * 58, z = 11 * q, a = w * 6 + Math.sin(now + n) * 0.1; if (q <= 0) continue; poly([[x - Math.cos(a) * z, y - Math.sin(a) * z], [x - Math.sin(a) * z * 0.6, y + Math.cos(a) * z * 0.6, x + Math.cos(a) * z, y + Math.sin(a) * z], [x + Math.sin(a) * z * 0.6, y - Math.cos(a) * z * 0.6, x - Math.cos(a) * z, y - Math.sin(a) * z]], ['#3f6c48', '#4f8050', '#5f9258'][n % 3], LEAF, 0.85, 0.8); }
      const j = ramp(s, 3, 5.4); fade(j, () => { haze(236, 250, 90, 40, 1); loaf(222, 254, 15); loaf(246, 256, 13); loaf(234, 246, 12); jar(284, 264, 48, 1); }); for (let n = 0; n < 10; n++) { const [u, v] = RND[n + 9]; light(lerp(330 + u * 60, 40 + n * 18 + (n > 5 ? 0 : 0), ease(cl(k * 1.4 - n * 0.03))), 236 + v * 36, 6.4, NATIONS[n % 6], 1); }
    },
    spring({ s, now }) {
      // 羔羊走在前面，一群人跟着，到一处从岩石里涌出来的泉水
      const k = ramp(s, 0.2, 5.4), j = ramp(s, 3.4, 6.8); sky(0.7); K.dawn(0.35); hills(150, L, R, 0.9); land(158, '#26452f'); poly([[262, 172], [276, 150], [296, 146], [308, 122], [330, 118], [338, 106], [366, 112], [384, 88], [420, 96], [436, 74], [480, 90], [506, 124], [540, 132], [580, 172], [420, 184]], '#3d4768', STONE, 1, 1.7); for (const S of [[[308, 122], [316, 142], [298, 172]], [[366, 112], [374, 140], [366, 172]], [[384, 88], [396, 126], [388, 176]], [[436, 74], [430, 130], [452, 176]], [[276, 150], [300, 158]], [[374, 140], [396, 126]]]) { path(S); ink(STONE, 0.5, 1.1); } ell(344, 144, 13, 9); fill('#0c1424'); ink('170,226,255', 1, 1.4); poly([[336, 148], [330, 176, 322, 192], [360, 194], [352, 170, 352, 148]], '#7cc4f4', '236,250,255', 1, 1.4); poly([[250, 206], [270, 188, 330, 188], [420, 184, 480, 200], [560, 216, 500, 236], [420, 262, 330, 252], [250, 246, 236, 226], [236, 212, 250, 206]], '#2f74b4', '190,236,255', 1, 1.6); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 30], x = 262 + u * 130, y = 200 + v * 40, r = 5 + 4 * Math.sin(now * 1.6 + n); seg(x - r, y, x + r, y, '226,248,255', 0.7, 1.2); } for (let n = 0; n < 34; n++) { const [u, v, w] = RND[n + 100], t = (now * 0.5 + w) % 1; ell(342 + (u - 0.5) * 46 * t, 196 - Math.sin(Math.PI * t) * (10 + v * 22), 1.8, 1.8); fill(`rgba(236,250,255,${Math.sin(Math.PI * t)})`); }
      for (let n = 0; n < 22; n++) { const [u, v] = RND[n + 210], x = -10 + ((n * 0.618) % 1) * 250, y = 176 + v * 100; if (n % 3 === 0) G.plant('flower', x, y, j * 0.9, now, n); else G.plant('grass', x, y, 0.4 + 0.5 * j, now, n); } const X = lerp(-20, 196, k); for (let n = 0; n < 11; n++) { const [u, v] = RND[n + 50], x = lerp(X - 62 - n * 15, 60 + ((n * 0.618) % 1) * 170, j), y = lerp(222 + (n % 3) * 13, 246 + v * 30, j); light(x, y, 6, NATIONS[n % 6], 1); } lamb(X, 222, 1.25, now, { step: k > 0.02 && k < 0.98 ? 1 : 0 });
    },
    tears({ s, now }) {
      // 每个人旁边悬着一滴泪；极亮的光靠近，一滴一滴化成光粒升走
      const k = cl((s - 0.8) / 5.8); heaven(now, { rim: 0 }); haze(200, lerp(-60, 70, ramp(s, 0, 4)), 300, 190, 1.6, WARM); haze(200, lerp(-80, 40, ramp(s, 0, 4)), 130, 100, 1.8, '255,250,236'); const P = [[52, 206], [118, 240], [170, 200], [232, 244], [282, 204], [344, 236], [-40, 230], [440, 210], [520, 240], [-120, 210]]; P.forEach(([x, y], n) => { const q = cl(k * 8 - (n % 7)); haze(x, y, 60 * q, 54 * q, 1 * q); light(x, y, 11, NATIONS[n % 6], lerp(0.62, 1, q)); const X = x + 21, Y = y + 5; if (q < 1) { fade(1 - q, () => { haze(X, Y, 26, 28, 0.9, '170,214,255'); poly([[X, Y - 15], [X + 8.5, Y - 2, X + 7, Y + 5], [X + 4, Y + 11, X, Y + 11], [X - 4, Y + 11, X - 7, Y + 5], [X - 8.5, Y - 2, X, Y - 15]], '#8cc4ff', '240,250,255', 1, 1.2); shape([[X - 3.6, Y + 1], [X - 4, Y + 6, X - 0.5, Y + 7.6]]); ink('255,255,255', 0.95, 1.5); }); } if (q > 0) for (let m = 0; m < 12; m++) { const [u, v] = RND[m + n * 12], t = (now * 0.2 + u) % 1; ell(X + (v - 0.5) * 30 * t + (200 - X) * t * 0.3, lerp(Y, 60, t), 2, 2); fill(`rgba(255,244,214,${q * Math.sin(Math.PI * t)})`); } });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
