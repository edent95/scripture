// 《中庸》第 13 章的画面：道就在人脚下；做斧柄的样子就在手里；自己不愿意的不加给别人；四样都没做到；说的和做的对得上。
// 孔子、君子 = 金光；道 = 金线；父亲 = 橙光，君主 = 紫光加小冠，哥哥 = 青光，朋友和别人 = 蓝白光。
// 「我没做到」= 金线从孔子那边铺过去，差一截没有接上。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, ORA, RED, RIPE, RND, mod } from './doctrine-of-the-mean-2.js';
import { more } from './doctrine-of-the-mean-8.js';

export const BEATS = [
  { at: '道离人并不远', set: 'near', dur: 7.5, p: {} },
  { at: '却越修越远离了人', set: 'away', dur: 8, p: {} },
  { at: '样子就在眼前', set: 'hew', dur: 8, p: {} },
  { at: '可人还是觉得样子离得远', set: 'glance', dur: 8, p: {} },
  { at: '对方改正了就不再追究', set: 'mend', dur: 8.5, p: {} },
  { at: '拿自己的心去推想别人的心', set: 'share', dur: 8, p: {} },
  { at: '也不要加到别人身上', set: 'load', dur: 8, p: {} },
  { at: '就那样去侍奉父亲', set: 'father', dur: 7.5, p: {} },
  { at: '就那样去侍奉君主', set: 'lord', dur: 7.5, p: {} },
  { at: '就那样去侍奉哥哥', set: 'brother', dur: 7.5, p: {} },
  { at: '就先那样去待朋友', set: 'friend', dur: 7.5, p: {} },
  { at: '平常的德行，切实去做', set: 'daily', dur: 8, p: {} },
  { at: '不敢不努力', set: 'fill', dur: 7.5, p: {} },
  { at: '不敢一下子说满', set: 'hold', dur: 7.5, p: {} },
  { at: '说话时想着做不做得到', set: 'match', dur: 8.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
const TEAL = '112,214,206', WOOD = '214,178,130';

const sets = (K) => {
  const { at, ell, fill, g, hills, ink, light, path, ring, seg, sky } = K;
  const { basket, bowl, desk, dim, ding, glow, ground, hall, home, hut, king, lamp, land, line, mat, millet, one, pot, sage, slip, tree, village } = more(K);
  const person = (x, y, r, c, a = 1) => { glow(x, y, r * 6, r * 6, c, 0.35 * a); light(x, y, r, c, a); };
  /** 一块圆圆的大石头，底在 (x, y)，半宽 r */
  const boulder = (x, y, r) => at(x, y, 0, () => { g.scale(r / 30, r / 30); g.beginPath(); [[-32, 0], [-27, -15], [-15, -21], [-9, -36], [7, -33], [13, -20], [27, -14], [34, 0]].forEach(([a, b], n) => (n ? g.lineTo(a, b) : g.moveTo(a, b))); g.closePath(); fill('#565a6c'); ink('190,194,210', 1, 1.6); g.save(); g.clip(); ell(-4, 4, 32, 14); fill('rgba(28,32,50,0.55)'); for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 300]; ell(-28 + a * 58, -40 + b * 38, 1.3, 0.9); fill('rgba(190,194,210,0.5)'); } g.restore(); path([[-9, -36], [-3, -20], [-15, -21]]); ink('24,28,44', 0.9, 1.4); path([[-3, -20], [4, 0]]); ink('24,28,44', 0.9, 1.2); path([[-3, -20], [13, -20]]); ink('24,28,44', 0.7, 1); });
  const say = (x, y, dir, now, a, c, far = 34) => { if (a <= 0.01) return; for (let n = 0; n < 4; n++) { const t = mod(now * 0.35 + n / 4, 1); g.beginPath(); g.arc(x, y, 14 + t * far, dir - 0.45, dir + 0.45); ink(c, a * 0.95 * (1 - t), 1.5); } };
  /** 青铜斧：柄脚在原点，柄朝上长 len；斧刃朝右 */
  const axe = (len) => { path([[-3.4, 0], [-2.8, -len], [2.8, -len], [3.6, 0]]); g.closePath(); fill('#54402c'); ink(WOOD, 0.95, 1.2); seg(0, -8, 0, -len + 24, WOOD, 0.4, 0.8); path([[-9, -len + 3], [8, -len + 3], [25, -len - 4], [27, -len + 9], [25, -len + 24], [8, -len + 17], [-9, -len + 17]]); g.closePath(); fill('#6e6a38'); ink('226,214,150', 1, 1.4); seg(20, -len - 1, 20, -len + 21, '226,214,150', 0.6, 0.9); for (const q of [6, 10, 14]) seg(-7, -len + q, 6, -len + q, '226,214,150', 0.5, 0.7); };
  /** 四样「没做到」共用：金线从 x0 铺到 x1，只到八成，剩下的是一段暗的空路 */
  const gap = (x0, x1, y, k, now) => { const m = lerp(x0, x1, 0.76), x = lerp(x0, m, k); for (let q = 0; q < 6; q++) { const a = lerp(m, x1, (q + 0.25) / 6), b = lerp(m, x1, (q + 0.7) / 6); seg(a, y, b, y, PALE, 0.65, 1.6); } seg(x0, y, x, y, GOLD, 0.25, 8); seg(x0, y, x, y, GOLD, 0.95, 2.6); if (k >= 1) light(m, y, 2.4 + 0.6 * Math.sin(now * 4), GOLD, 1); return m; };

  return {
    /** 扫院子的、打水的、背柴的、喂饭的：每个人脚下都亮着一段金线 */
    near({ s, now }) {
      const F = 206, k = ramp(s, 0.3, 6); land(F); village(F, now, 215, 0.6); hut(62, F + 2, 1.3, 1); hut(326, F + 2, 1.3, 1); tree(128, F + 2, 1.4, now); tree(262, F + 2, 1.2, now); tree(4, F + 2, 1.1, now); tree(388, F + 2, 1.2, now);
      const f = (x) => F + 52 + Math.sin(x * 0.025) * 4, W = [[52, 'sweep'], [128, 'water'], [268, 'wood'], [344, 'food'], [-70, 'x'], [-160, 'x'], [-280, 'x'], [470, 'x'], [580, 'x'], [700, 'x']]; line(f, L, R, 0.22, 1.6);
      W.forEach(([x, w], n) => { const on = ramp(k, 0.1 + n * 0.2, 0.3 + n * 0.2) || (n > 3 ? k : 0), y = f(x) - 11; line(f, x - 34 * on, x + 34 * on, on); if (w === 'sweep') { const q = Math.sin(now * 2.6) * 0.35; at(x + 10, y - 4, q, () => { seg(0, -14, 0, 8, WOOD, 0.95, 1.8); for (let m = -3; m <= 3; m++) seg(0, 6, m * 2.2, 16, RIPE, 0.9, 1); }); } if (w === 'water') { seg(x - 20, y - 11, x + 20, y - 11, WOOD, 0.95, 2.2); for (const e of [-1, 1]) { seg(x + e * 18, y - 11, x + e * 18, y - 4, WOOD, 0.9, 1); pot(x + e * 18, y + 11, 16); } } if (w === 'wood') for (let m = 0; m < 5; m++) seg(x - 17, y - 11 - m * 3, x + 13, y - 14 - m * 3, WOOD, 0.95, 2.4); if (w === 'food') bowl(x + 18, y + 9, 8, 0.8, 1, now); one(x, y, 7.5, 0.2 + 0.8 * on); });
      glow(200, F + 38, 110, 50, GOLD, 0.35); sage(200, f(200) - 13, 10, now); line(f, 150, 250, 1);
    },
    /** 他离开村子，往没有人的云里雾里走，越走越远，心里那点金也淡了；金线留在村里 */
    away({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 6.8); land(F); K.clouds?.(0); for (const [x, q] of [[34, 1.15], [92, 1], [-40, 1], [-130, 1.1], [-240, 1], [-350, 1.1]]) hut(x, F + 2, q, 1); for (const x of [64, 0, -90, -190, -300]) tree(x, F + 2, 1.1, now); line((x) => F + 40 + Math.sin(x * 0.025) * 4, L, 142, 0.95); for (const [x, y] of [[24, 28], [58, 30], [96, 27], [118, 32], [-30, 28], [-120, 30], [-230, 28]]) one(x, F + y, 6, 0.95);
      path([[206, F], [248, 168], [270, 176], [306, 112], [328, 122], [352, 84], [384, 128], [412, 112], [470, 170], [540, 120], [620, 180], [720, 130], [R, F]]); g.closePath(); fill('#1a2747'); path([[206, F], [248, 168], [270, 176], [306, 112], [328, 122], [352, 84], [384, 128], [412, 112], [470, 170], [540, 120], [620, 180], [720, 130], [R, F]]); ink(PALE, 0.8, 1.3); for (const [a, b, c, d] of [[306, 114, 296, 180], [352, 88, 344, 160], [250, 170, 246, 206], [540, 124, 530, 190]]) for (let n = 0; n < 5; n++) seg(a + n * 3, b + n * 9, c + 12 + n * 4, b + 14 + n * 10, PALE, 0.28, 0.7);
      const P = (t) => [lerp(140, 350, t) + Math.sin(t * 9) * 14, lerp(F + 34, 104, t ** 1.2)], [x, y] = P(k); for (let n = 0; n < 34; n++) { const t = n / 34; if (t > k - 0.03) break; const [a, b] = P(t); ell(a, b + 6, lerp(2.6, 1.2, t), lerp(1.6, 0.8, t)); fill(`rgba(${PALE},${0.9 - t * 0.35})`); }
      // 山腰的雾
      for (let n = 0; n < 11; n++) { const a = 262 + ((n * 47) % 190) + Math.sin(now * 0.25 + n) * 8, b = 116 + (n % 5) * 15; glow(a, b, 60, 13, '176,190,224', 0.5); } one(x, y, lerp(8.5, 4.6, k), 0.95 * (1 - k), lerp(1, 0.75, k));
    },
    /** 左手按着木料，右手握着旧斧：一下一下砍，木屑飞起来，新柄慢慢变得和手里那根一样 */
    hew({ s, now }) {
      const F = 236, k = ramp(s, 0.6, 6.4), end = s >= 6.4; land(F); village(F, now, 235, 0.4); tree(26, F + 2, 1.7, now); tree(384, F + 2, 1.4, now);
      // 砍木头的墩子
      path([[84, F + 22], [90, 206], [246, 206], [252, F + 22]]); g.closePath(); fill('#3d2d20'); ink(WOOD, 0.95, 1.4); ell(168, 206, 78, 11); fill('#54402c'); ink(WOOD, 0.95, 1.4); for (let n = 1; n < 4; n++) { ell(166, 206, 78 - n * 19, 11 - n * 2.7); ink(WOOD, 0.45, 0.8); }
      // 新的木料：从粗糙的树枝，削成一根柄
      at(168, 196, -0.06, () => { const top = [], bot = []; for (let n = 0; n <= 18; n++) { const x = -92 + n * 10, d = ramp(k, (n / 18) * 0.75, (n / 18) * 0.75 + 0.22), r = RND[n + 5]; top.push([x, lerp(-11 - r[0] * 7, -4.6, d)]); bot.push([x, lerp(5 + r[1] * 5, 4, d)]); } path([...top, ...bot.reverse()]); g.closePath(); fill('#6b5238'); ink(WOOD, 1, 1.5); seg(-80, 0, 78, 0, WOOD, 0.4, 0.8); });
      const hit = end ? 0 : Math.max(0, Math.sin(s * 5)) ** 0.7, X = lerp(88, 250, k); const rest = ramp(s, 6.7, 7.8), hx = lerp(X + 62, 86, rest), hy = lerp(118 - 26 * hit, 164, rest); at(hx, hy, lerp(lerp(2.55, 2.2, hit), Math.PI / 2 - 0.06, rest), () => { g.scale(-1, 1); axe(lerp(104, 150, rest)); }); person(hx + lerp(4, -4, rest), hy - 4, 8.5, LAMP); if (rest > 0) { glow(168, 178, 120, 36, GOLD, 0.5 * rest); for (const q of [80, 250]) seg(q, 150, q, 206, GOLD, 0.8 * rest, 1.2); } if (s < 6.7 && hit < 0.5) for (let n = 0; n < 7; n++) { const [a, b, c] = RND[n + 40], t = 0.2 + hit; at(X + 10 - a * 40 * t, 184 - b * 44 * t, c * 6, () => { path([[-4, 0], [0, -2], [5, 1]]); ink(WOOD, 0.95, 1.8); }); }
      for (let n = 0; n < Math.floor(k * 26); n++) { const [a, b, c] = RND[n + 60]; at(70 + a * 210, F + 10 + b * 26, c * 6, () => { path([[-4, 0], [0, -2], [5, 1]]); ink(WOOD, 0.8, 1.6); }); }
    },
    /** 新柄旧柄就并排摆着，他斜眼一看，却往远山那边去找样子 */
    glance({ s, now }) {
      const F = 236, H = 128, k = ramp(s, 0.6, 2.4), far = ramp(s, 2.8, 5.8); sky(1); hills(H, L, R, 1); ground(H); for (const [x, y, q] of [[30, 0, 0.5], [96, 2, 0.45], [330, 0, 0.5], [376, 2, 0.55], [-80, 2, 0.5], [-210, 0, 0.6], [480, 2, 0.5], [640, 0, 0.6]]) tree(x, H + 4 + y, q, now);
      // 近处：两根柄并排，一样长一样粗
      path([[60, 212], [300, 212], [330, 262], [30, 262]]); g.closePath(); fill('#2a3350'); ink(GOLD, 0.6, 1.1); at(98, 226, Math.PI / 2, () => axe(150)); at(98, 250, 0, () => { path([[0, -3.6], [150, -2.8], [150, 2.8], [0, 3.4]]); g.closePath(); fill('#6b5238'); ink(WOOD, 1, 1.4); seg(8, 0, 142, 0, WOOD, 0.4, 0.8); }); const near = k * (1 - 0.75 * far); glow(174, 238, 130, 34, GOLD, 0.5 * near); for (const x of [98, 248]) seg(x, 220, x, 256, GOLD, near, 1.4);
      // 他：先瞥一眼手边，又望向远处；远处是他以为的样子，小得快看不见
      const X = 60, Y = 186; person(X, Y, 10, LAMP); const eye = (x1, y1, a, c) => { for (let n = 1; n < 13; n++) { const t = n / 13; ell(lerp(X, x1, t), lerp(Y, y1, t), 1.4, 1.4); fill(`rgba(${c},${a * (0.55 + 0.45 * Math.sin(now * 3 - n * 0.6))})`); } }; eye(150, 226, near, GOLD); const FX = 316, FY = H - 6; eye(lerp(X, FX, far), lerp(Y, FY, far), far, LAMP); if (far > 0.02) { glow(FX, FY - 12, 44, 34, LAMP, 0.5 * far); dim(far * 0.9, () => at(FX, FY + 4, 0.12, () => { g.scale(0.3, 0.3); axe(104); })); }
    },
    /** 有人走偏了，走进荆棘里；他过去，用那人心里本来就有的那点金照着路，那人回来了，他就放手走开 */
    mend({ s, now }) {
      const F = 200, back = ramp(s, 3, 5.6), leave = ramp(s, 6, 8.2), come = ramp(s, 0.4, 2.4); land(F); village(F, now, 205, 0.6); tree(40, F + 2, 1.2, now); tree(364, F + 2, 1.2, now); const y0 = F + 22; line(() => y0, L, R, 0.95);
      // 荆棘
      for (let n = 0; n < 9; n++) { const [a, b] = RND[n + 12], x = 208 + n * 19, y = F + 78 + b * 8, h = 22 + a * 16; const P = []; for (let q = 0; q <= 8; q++) P.push([x + Math.sin(q * 0.8 + n) * 7, y - (h * q) / 8]); path(P); ink('150,110,110', 0.95, 1.7); P.forEach(([p, r], q) => { if (q) seg(p, r, p + (q % 2 ? 6 : -6), r - 3, '176,130,126', 0.95, 1.1); }); }
      const ox = 286, oy = F + 56, x = lerp(ox, 246, back), y = lerp(oy, y0 - 11, back), sx = lerp(lerp(60, 222, come), 60, leave), sy = lerp(y0 - 12, F + 30, come * (1 - back)); for (let n = 0; n < 11; n++) { const t = n / 10; ell(lerp(214, ox, t), lerp(y0 + 4, oy + 10, t), 1.9, 1.2); fill(`rgba(${RED},${0.7 * (1 - back)})`); }
      const D = Math.hypot(x - sx, y - sy); if (come > 0.95 && leave < 0.3) for (let n = 1; n < 8; n++) { const t = mod(n / 8 + now * 0.25, 1); ell(lerp(sx, x, t), lerp(sy, y, t) - Math.sin(Math.PI * t) * 10, 1.5, 1.5); fill(`rgba(${GOLD},${0.9 * Math.sin(Math.PI * t) * cl(D / 40)})`); }
      glow(x, y, 40, 40, RED, 0.45 * (1 - back)); one(x, y, 8, 0.12 + 0.88 * ramp(s, 2.2, 5.6)); sage(sx, sy, 10, now); if (leave > 0) for (let q = 214; q > sx + 16; q -= 13) { ell(q, y0 + 6, 2.2, 1.2); fill(`rgba(${GOLD},0.8)`); }
    },
    /** 自己饿了知道要吃饭，就想到别人也饿：一碗饭分成两碗 */
    share({ s, now }) {
      const F = 226, k = ramp(s, 1, 3), give = ramp(s, 3.2, 5.4), warm = ramp(s, 5.2, 7.2); land(F); village(F, now, 215, 0.5); home(200, F, 130, 112); mat(120, F - 3, 32); mat(280, F - 3, 32); lamp(200, F, 26, 1, now); sage(120, F - 19, 10, now); one(280, F - 19, 9, 0.1 + 0.9 * warm);
      // 他把自己心里的感觉，想到对方心里去：同样的一圈光，移过去罩住
      const cx = lerp(120, 280, k); for (let n = 0; n < 2; n++) ring(cx, F - 19, 22 + n * 7, GOLD, (0.9 - n * 0.35) * ramp(s, 0.2, 1), 1.4); const A = 120, B = 280; for (let n = 1; n < 16; n++) { const t = n / 16; if (t < k) { ell(lerp(A, B, t), F - 19 - Math.sin(Math.PI * t) * 52, 1.5, 1.5); fill(`rgba(${GOLD},0.85)`); } }
      const bx = lerp(152, 250, give), by = F + 6 - Math.sin(Math.PI * give) * 20; bowl(150, F + 6, 13, lerp(1, 0.5, ramp(s, 2.8, 3.4)), 1, now); if (give > 0) bowl(bx, by, 13, 0.55, 1, now); else bowl(250, F + 6, 13, 0);
    },
    /** 一块大石头压到过自己身上，知道有多重；旁边有人走来，他把石头放到路边，不往那人身上推 */
    load({ s, now }) {
      const F = 218, fall = ramp(s, 0.2, 1.3), lift = ramp(s, 2.4, 3.4), aside = ramp(s, 3.4, 5.6), by_ = ramp(s, 4.4, 7.8); land(F); village(F, now, 215, 0.6); tree(28, F + 2, 1.3, now); tree(376, F + 2, 1.2, now); line(() => F + 46, L, R, 0.95);
      const X = 168, sq = fall * (1 - lift), px = lerp(X, 118, aside), sx = lerp(X, 84, aside), sy = lerp(lerp(60, F + 26, fall * fall), lerp(F + 12, F + 34, aside), Math.max(lift, aside)); const wx = lerp(330, 214, by_);
      if (fall >= 1 && s < 2.6) for (let n = 0; n < 8; n++) { const q = Math.PI + (n / 7) * Math.PI; seg(X + Math.cos(q) * 34, F + 30 + Math.sin(q) * 26, X + Math.cos(q) * 44, F + 30 + Math.sin(q) * 36, RED, cl(2.6 - s), 1.6); }
      glow(px, F + 34, 60, 40, RED, 0.35 * sq); at(px, F + 36 + 4 * sq, 0, () => { g.scale(1 + 0.25 * sq, 1 - 0.3 * sq); sage(0, 0, 10, now, 1 - 0.35 * sq); }); boulder(sx, sy, 30);
      one(wx, F + 35, 8.5, 0.3 + 0.6 * by_); for (let n = 1; n < 6; n++) { ell(wx + 4 + n * 13, F + 50, 2, 1.1); fill(`rgba(${LAMP},${by_ > 0.02 ? 0.7 - n * 0.1 : 0})`); } if (by_ > 0.6) { for (let q = 0; q < 5; q++) { ell(lerp(px, wx, (q + 1) / 6), F + 32, 1.5, 1.5); fill(`rgba(${GOLD},${ramp(by_, 0.6, 1)})`); } }
    },
    /** 端着饭去侍奉父亲，还差一段没有走到 */
    father({ s, now }) {
      const F = 226, k = ramp(s, 0.4, 5.6); land(F); village(F, now, 225, 0.5); home(236, F, 128, 112); mat(304, F - 3, 34); person(304, F - 20, 11, ORA); lamp(342, F, 28, 1, now); pot(140, F - 2, 26); const m = gap(40, 304, F + 14, k, now), x = lerp(40, m, k) - 8; desk(x + 22, F - 18, 17, 0.1); bowl(x + 15, F - 18, 8, 0.8, 1, now); bowl(x + 31, F - 18, 7, 0.6); sage(x - 6, F - 9, 10, now);
    },
    /** 抱着竹简上殿去侍奉君主，台阶前停住了 */
    lord({ s, now }) {
      const F = 214, k = ramp(s, 0.4, 5.6); land(F); hall(274, F + 2, 1.7); king(274, F - 48, 9, now); for (const [x, q] of [[-40, 1.2], [-150, 1], [-270, 1.2], [-380, 1], [470, 1.2], [580, 1], [700, 1.2]]) tree(x, F + 2, q, now); for (const x of [160, 388]) { ding(x, F + 26, 30); }
      const m = gap(10, 268, F + 46, k, now), x = lerp(10, m, k) - 6; for (let n = 0; n < 7; n++) slip(x + 14 + n * 5, F + 18, 4.2, 28, 0.35); for (const q of [-7, 7]) seg(x + 11, F + 18 + q, x + 47, F + 18 + q, PALE, 0.8, 0.8); sage(x, F + 32, 10, now);
    },
    /** 哥哥挑着重担走在前面，他跟上去想接过来，还差几步 */
    brother({ s, now }) {
      const F = 196, k = ramp(s, 0.3, 5.8), y = F + 46, X = lerp(222, 312, k); land(F); village(F, now, 205, 0.6); hut(48, F + 2, 1.2, 0.8); for (const [x, q] of [[108, 1.2], [176, 1], [262, 1.2], [352, 1.1]]) tree(x, F + 2, q, now); for (let n = 0; n < 12; n++) millet(118 + n * 17, F + 20, 0.7, now);
      gap(20, 306, y + 14, k, now); const m = lerp(20, 306, 0.76 * k), bob = Math.sin(now * 5) * 1.6 * (k < 1 ? 1 : 0.2); seg(X - 46, y - 15 + bob, X + 46, y - 15 - bob, WOOD, 1, 3); for (const e of [-1, 1]) { const by = y + 9 - e * bob; for (const d of [-7, 7]) seg(X + e * 42, y - 15 - e * bob, X + e * 42 + d, by - 13, WOOD, 0.9, 1); basket(X + e * 42, by, 12); for (let q = -2; q <= 2; q++) { ell(X + e * 42 + q * 4.6, by - 14 - (2 - Math.abs(q)), 3.6, 3); fill(`rgb(${RIPE})`); } } person(X, y - 4, 11, TEAL); sage(m, y, 9.5, now);
    },
    /** 朋友还没来，自己先提着酒上门；门前那一段还空着 */
    friend({ s, now }) {
      const F = 220, k = ramp(s, 0.4, 5.6); land(F); for (const x of [-60, -170, -300]) hut(x, F + 2, 1.1, 0.6); hut(26, F + 2, 1.2, 0.5); tree(94, F + 2, 1.3, now); tree(198, F + 2, 1.7, now); hut(330, F + 2, 1.9, 1); for (const x of [470, 590, 710]) { hut(x, F + 2, 1.1, 0.6); tree(x + 54, F + 2, 1.1, now); } glow(327, F - 8, 60, 60, GOLD, 0.35); one(312, F + 22, 9.5, 0.5); const m = gap(40, 304, F + 42, k, now), x = lerp(40, m, k) - 12, sw = Math.sin(now * 5) * 0.1 * (k < 1 ? 1 : 0.2); at(x + 22, F + 10, sw, () => { seg(0, 0, 0, 7, WOOD, 0.95, 1.4); for (const e of [-1, 1]) seg(0, 5, e * 5, 11, WOOD, 0.95, 1.1); pot(0, 32, 22); }); seg(x + 5, F + 20, x + 22, F + 10, WOOD, 0.95, 1.8); sage(x, F + 25, 10, now); { const a = ramp(s, 5.6, 6.6); for (let n = 0; n < 5; n++) { const t = mod(now * 0.25 + n / 5, 1); ell(lerp(x + 36, 298, t), F + 20 - Math.sin(Math.PI * t) * 7, 1.8, 1.8); fill(`rgba(${GOLD},${a * Math.min(1, 6 * t, 6 * (1 - t))})`); } }
    },
    /** 平常日子：天亮打水，中午种地，晚上点灯；做完一件，才轻轻说一句 */
    daily({ s, now }) {
      const F = 206, i = Math.min(2, Math.floor(s / 2.6)), t = s >= 7.8 ? 1 : (s / 2.6) % 1, X = [76, 200, 324], move = ramp(t, 0, 0.35), x = i ? lerp(X[i - 1], X[i], move) : lerp(10, X[0], move), Y = F + 34; land(F); village(F, now, 235, 0.6); line((q) => F + 50 + Math.sin(q * 0.03) * 2, L, R, 0.95); const dn = (n) => (i > n ? 1 : i === n ? ramp(t, 0.4, 0.95) : 0);
      // 打水
      path([[44, F + 14], [49, F - 4], [79, F - 4], [84, F + 14]]); g.closePath(); fill('#2b3a62'); ink(PALE, 0.95, 1.3); ell(64, F - 4, 15, 4.6); fill('#0a1022'); ink(PALE, 0.95, 1.1); tree(28, F + 2, 1.3, now); const a = dn(0); if (a < 0.98) seg(64, lerp(F - 4, F - 30, a), 78, F - 34, WOOD, 0.9, 1.2); pot(lerp(64, 104, ramp(a, 0.5, 1)), lerp(F + 4, F + 16, ramp(a, 0.5, 1)) - Math.sin(Math.PI * a) * 24, 22);
      // 种地
      for (let n = 0; n < 6; n++) { const q = ramp(dn(1), n / 8, n / 8 + 0.3); ell(166 + n * 14, F + 14, 6, 2.4); fill('#4a3828'); if (q > 0.05) millet(166 + n * 14, F + 14, 1.05 * q, now); }
      // 点灯
      hut(330, F + 2, 1.35, dn(2)); lamp(362, F + 16, 26, dn(2), now); glow(340, F - 6, 80, 60, GOLD, 0.45 * dn(2));
      sage(x, Y, 10, now); for (let n = 0; n < 3; n++) if (dn(n) > 0.9) { ell(X[n], Y + 23, 17, 3.6); ink(GOLD, 0.95, 1.3); } if (dn(i) > 0.55) say(x + 6, Y - 4, -0.7, now, 0.8, GOLD, 12);
    },
    /** 缸里的水还差一大截，他一趟一趟从河边挑来，往里添 */
    fill({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 7), X = 270, B = F + 24, H = 122, lev = lerp(0.18, 0.9, k), y = B - 8 - (H - 22) * lev; land(F); village(F, now, 235, 0.5); g.beginPath(); g.moveTo(L, F + 8); g.lineTo(40, F + 8); g.quadraticCurveTo(86, F + 26, 70, 330); g.lineTo(L, 330); g.closePath(); fill('#27497c'); ink(LAMP, 0.8, 1.2); for (let n = 0; n < 12; n++) seg(-30 + (n * 23) % 92, F + 18 + n * 6, -16 + (n * 23) % 92, F + 18 + n * 6, LAMP, 0.5, 0.9);
      // 大陶缸，剖开看得见水
      const jar = () => { g.beginPath(); g.moveTo(X - 40, B - H); g.bezierCurveTo(X - 84, B - H * 0.72, X - 66, B - 14, X - 34, B); g.lineTo(X + 34, B); g.bezierCurveTo(X + 66, B - 14, X + 84, B - H * 0.72, X + 40, B - H); g.closePath(); }; jar(); fill('#4a3a30'); g.save(); jar(); g.clip(); g.fillStyle = '#2f62a4'; g.fillRect(X - 90, y, 180, 200); for (let n = 0; n < 5; n++) seg(X - 80, y + n * 13, X + 80, y + n * 13, LAMP, n ? 0.25 : 1, n ? 0.8 : 1.6); g.restore(); jar(); ink(ORA, 1, 2); ell(X, B - H, 40, 7); fill('rgba(58,44,36,0.9)'); ink(ORA, 1, 1.6);
      const n0 = 4, u = Math.min(n0 - 0.001, cl((s - 0.2) / 7) * n0), t = u % 1, out = s >= 7.2 ? 0.6 : t, go = out < 0.6 ? out / 0.6 : 1 - (out - 0.6) / 0.4, x = lerp(64, 190, go), full = out < 0.62; for (let q = 76; q < 190; q += 14) { ell(q, F + 44, 2.2, 1.2); fill(`rgba(${GOLD},0.75)`); } const up = ramp(go, 0.7, 0.95) * 78; g.beginPath(); g.moveTo(136, F + 42); g.bezierCurveTo(164, F + 38, 160, F - 26, 186, F - 32); g.quadraticCurveTo(200, F - 34, 206, F - 28); g.lineTo(216, F + 42); g.closePath(); fill('#3a2f2a'); ink('196,150,110', 0.95, 1.4); for (let n = 0; n < 14; n++) { const [a, b] = RND[n + 330], q = F - 20 + b * 56, w = lerp(172, 206, a); if (w > 186 - b * 26) seg(w, q, w + 6, q + 1, '196,150,110', 0.45, 0.8); } sage(x, F + 28 - up, 10, now); at(x + 19, F + 24 - up, go > 0.92 && full ? 0.9 : 0, () => pot(0, 0, 20)); if (go > 0.92 && full) { g.beginPath(); g.moveTo(x + 36, F - 66); g.quadraticCurveTo(X - 24, F - 86, X - 14, B - H); g.lineTo(X - 14, y); ink(LAMP, 0.9, 3); }
    },
    /** 竹简只摊开一半，另一半还卷着；话说到这里就停住 */
    hold({ s, now }) {
      const F = 222, k = ramp(s, 0.4, 3.2), stop = ramp(s, 4, 5.6); land(F); village(F, now, 215, 0.5); mat(84, F + 14, 32); mat(330, F + 14, 30); sage(84, F - 2, 11, now); one(330, F - 1, 9, 0.35 + 0.3 * k); desk(206, F + 2, 88, 24); const w = Math.floor(lerp(2, 13, k)); for (let n = 0; n < w; n++) { slip(128 + n * 7.4, F - 18, 6.4, 38, 0.15); for (let m = 0; m < 4; m++) seg(126.6 + n * 7.4, F - 31 + m * 8.6, 129.4 + n * 7.4, F - 29.6 + m * 8.6, '20,18,20', 0.95, 1.5); } for (const q of [-28, -8]) seg(125, F + q, 125 + w * 7.4, F + q, PALE, 0.85, 0.9);
      const rx = 128 + w * 7.4 + 13; ell(rx, F - 18, 16, 21); fill('#3a3426'); ink(GOLD, 0.95, 1.2); for (let n = 0; n < 30; n++) { const q = n * 0.62, r = 1 - n * 0.026; at(rx + Math.cos(q) * 13 * r, F - 18 + Math.sin(q) * 17.6 * r, q + Math.PI / 2, () => { g.beginPath(); g.rect(-2.6, -1.3, 5.2, 2.6); fill('#6a5c3a'); ink(GOLD, 0.85, 0.6); }); } glow(rx, F - 18, 44, 44, GOLD, 0.6 * stop); if (stop > 0) { ell(rx, F - 18, 24, 29); ink(GOLD, 0.9 * stop, 1.6); }
      if (s < 4.6) say(98, F - 40, -0.1, now, cl(4.6 - s) * ramp(s, 0.3, 1), GOLD, 90); if (stop > 0) for (let n = 0; n < 3; n++) { g.beginPath(); g.arc(84, F - 2, 27 + n * 6, -0.6, 0.6); ink(GOLD, stop * (0.95 - n * 0.28), 1.8); }
    },
    /** 说过的话一片一片铺在前面，他一步一步踩在上面：走一步，那一片就亮 */
    match({ s, now }) {
      const F = 196, N = 9, k = cl((s - 0.6) / 7.4) * N, i = Math.min(N - 1, Math.floor(k)), t = k >= N ? 1 : k - i; land(F); village(F, now, 205, 0.7); tree(60, F + 2, 1.3, now); tree(348, F + 2, 1.3, now); hut(140, F + 2, 1.15, 0.9); hut(268, F + 2, 1.15, 0.9);
      const P = (n) => [28 + n * 41, F + 58 + Math.sin(n * 0.9) * 7]; for (let n = 0; n < N; n++) { const [x, y] = P(n), lay = ramp(k, n - 2.2, n - 1.5), on = ramp(k, n + 0.05, n + 0.5); if (lay <= 0.01 && n > 1) continue; const q = n > 1 ? lay : 1; dim(q, () => at(x, y - (1 - q) * 24, 0, () => { for (let m = -2; m <= 2; m++) { slip(m * 6.6, 0, 5.4, 25, on); for (const v of [-8, 0, 8]) if ((m + n + v / 8) % 4) seg(m * 6.6 - 1.2, v - 1, m * 6.6 + 1.2, v + 1, on > 0.5 ? '40,30,20' : '214,196,150', 0.95, 1.2); } for (const v of [-4.5, 4.5]) seg(-17, v, 17, v, PALE, 0.8, 0.8); })); if (n + 1 < N && on > 0.9) seg(x + 17, y, P(n + 1)[0] - 18, P(n + 1)[1], GOLD, 0.95, 2.2); }
      const a = P(i), b = P(Math.min(N - 1, i + 1)), j = i >= N - 1 ? 0 : ramp(t, 0.45, 1), x = lerp(a[0], b[0], j), y = lerp(a[1], b[1], j) - 20 - Math.sin(Math.PI * j) * 12; glow(x, y, 60, 50, GOLD, 0.4); sage(x, y, 10.5, now); if (i < N - 2) say(x + 8, y - 6, -0.1, now, 0.75, GOLD, 26);
    },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
