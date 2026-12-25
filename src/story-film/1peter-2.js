// 《彼得前书》第 2 章的画面：渴慕奶的婴儿、活石盖成的房子、匠人丢弃的石头、出黑暗入光明、作客的人、跟着他的脚印、迷路的羊回来。
// 光色照 1peter-1.js 开头。皇帝与总督 紫加金额带；说闲话的邻舍 灰紫；主作石头时 = 一块暖金色的石头。
// 家仆那几句只画听信的屋子。十字架上不画人，罪 = 一块块黑的，挪到木头上。
import { L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { CLAY, EVIL, GREY, LEAF, RND, STONE, WARM, WOOD, flock, peterKit } from './1peter-1.js';
import { letterProps } from './philippians-1.js';
import { KING } from './legacy/luke-1.js';

export const NEIGH = '178,164,206';
/** block：一块凿过的石头，左上角 (x, y)，lit 里面的光有多亮；lump：一块黑的（罪、恶） */
export const stoneKit = (K) => {
  const { at, fill, g, ink, seg } = K, { fade, haze, shape } = peterKit(K);
  const block = (x, y, w, h, { lit = 0, seed = 0, a = 1, rot = 0 } = {}) => fade(a, () => at(x + w / 2, y + h / 2, rot, () => { const q = (n) => (RND[(seed * 7 + n) % 400][0] - 0.5) * Math.min(5, h * 0.2), X = w / 2 - 1, Y = h / 2 - 1; if (lit > 0.02) haze(0, 0, w * 1.1, h * 1.6, 0.8 * lit); shape([[-X + 2, -Y + q(0)], [0, -Y + q(1) * 0.6, X - 2, -Y + q(2)], [X + 1, -Y + 1, X, -Y + 4], [X + q(3) * 0.4, 0, X, Y - 3], [X, Y, X - 3, Y], [0, Y + q(4) * 0.4, -X + 3, Y], [-X, Y, -X, Y - 3], [-X + q(5) * 0.4, 0, -X, -Y + 4], [-X, -Y + 1, -X + 2, -Y + q(0)]]); g.closePath(); fill(`rgb(${Math.round(lerp(57, 214, lit))},${Math.round(lerp(66, 170, lit))},${Math.round(lerp(96, 92, lit))})`); ink(lit > 0.4 ? '255,238,196' : STONE, 1, 1.4); for (let n = 0; n < 5; n++) { const [u, v, z] = RND[(seed * 11 + n) % 400]; seg((u - 0.5) * w * 0.8, (v - 0.5) * h * 0.7, (u - 0.5) * w * 0.8 + 4 + z * 5, (v - 0.5) * h * 0.7 - 2, STONE, 0.4, 0.9); } }));
  const lump = (x, y, r, n = 0, a = 1) => { if (a <= 0.01) return; haze(x, y, r * 2.4, r * 2, 0.22 * a, GREY); fade(a, () => at(x, y, n, () => { shape([[-r, r * 0.5], [-r * 1.1, -r * 0.6, -r * 0.2, -r * 0.8], [r * 0.8, -r, r, 0], [r * 1.1, r * 0.8, 0, r * 0.7], [-r * 0.6, r, -r, r * 0.5]]); g.closePath(); fill('#15131c'); ink('150,132,128', 0.95, 1.2); seg(-r * 0.4, -r * 0.2, r * 0.3, r * 0.2, '150,132,128', 0.5, 1); })); };
  return { block, lump };
};

export const BEATS = [
  { at: '除掉一切恶毒', set: 'off', dur: 7, p: {} },
  { at: '话语的奶', set: 'milk', dur: 7, p: {} },
  { at: '他是活石', set: 'living', dur: 7.5, p: {} },
  { at: '你们自己也像活石', set: 'build', dur: 8.5, p: {} },
  { at: '绝不会蒙羞', set: 'zion', dur: 7.5, p: {} },
  { at: '匠人丢弃的石头', set: 'head', dur: 8, p: {} },
  { at: '绊脚的石头', set: 'stumble', dur: 7, p: {} },
  { at: '他召你们出了黑暗', set: 'out', dur: 7.5, p: {} },
  { at: '你们从前不是子民', set: 'people', dur: 7.5, p: {} },
  { at: '和你们的性命交战', set: 'war', dur: 7, p: {} },
  { at: '他们毁谤你们作恶', set: 'deeds', dur: 8, p: {} },
  { at: '称赞行善的总督', set: 'rule', dur: 8, p: {} },
  { at: '堵住糊涂人无知的口', set: 'hush', dur: 7.5, p: {} },
  { at: '遮盖恶毒的东西', set: 'free', dur: 7.5, p: {} },
  { at: '作家仆的，要存着十足的敬畏', set: 'hear', dur: 7, p: {} },
  { at: '你们要是行善而受苦', set: 'bear', dur: 7, p: {} },
  { at: '要你们跟着他的脚印走', set: 'steps', dur: 7.5, p: {} },
  { at: '他被辱骂不回骂', set: 'silent', dur: 7, p: {} },
  { at: '罪担到了木头', set: 'tree', dur: 8, p: {} },
  { at: '像迷路的羊', set: 'fold', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }]));

// 房子的墙：一层层错缝的石头 [x, y, w, h]
const COURSES = (() => { const out = []; for (let r = 0; r < 5; r++) { let x = 116, n = 0; while (x < 278) { let w = 25 + RND[r * 9 + n + 30][0] * 18 + (r % 2 && !n ? -9 : 0); if (284 - x - w < 15) w = 284 - x; if (!(r < 3 && x + w / 2 > 180 && x + w / 2 < 220)) out.push([x, 222 - (r + 1) * 23, w, 23]); x += w; n++; } } return out; })();

const HERD = flock(88, 12, 132, 270, 204, 256, 23);

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, path, ring, seg, sky } = K, P = peterKit(K), Q = letterProps(K), { block, lump } = stoneKit(K);
  const { blaze, bowl, box, bramble, colonnade, core, crown, dark, fade, far, god, ground, hamlet, haze, house, jesus, lamp, land, loaf, mat, olive, one, prints, quad, road, rock, room, shape, sheep, sheet, smoke, staff, stains, tent, tufts, walk, words } = P;
  return {
    off({ s, now }) {
      const H = 184; land(H, 0.6); house(330, 192, 0.9, now); olive(48, 200, 1.1, now); shape([[146, 240], [152, 224, 200, 225], [250, 222, 256, 238], [252, 258, 204, 257], [150, 260, 146, 240]]); g.closePath(); fill('#070810'); ink(PALE, 0.8, 1.3); const F = [[86, 226], [112, 258], [148, 212], [258, 212], [296, 230], [276, 262]];
      // 人人把身上黑的一块块丢进坑里；彼此间红的话也断了
      F.forEach(([x, y], n) => { const t = cl((s - 0.7 - n * 0.55) / 1.9), h = ramp(s, 1.6 + n * 0.55, 3.4 + n * 0.55), b = F[(n + 2) % 6], e = ease(t); words(x, y - 4, b[0], b[1] - 4, 1, now + n, EVIL, { n: 7, bend: -34, r: 2.1, a: 1 - ramp(s, 2, 5) }); one(x, y, LAMP, 7, 0.55 + 0.45 * h, now + n); core(x, y, 7, h); lump(lerp(x + (x < 200 ? 15 : -15), 200 + (n - 2.5) * 13, e), lerp(y + 3, 240, e) - Math.sin(Math.PI * t) * 40, 9 - 3 * ramp(t, 0.8, 1), n, 1 - ramp(t, 0.86, 1)); });
    },
    milk({ s, now }) {
      room(now, { FY: 200 }); lamp(60, 150, now, 1, 1.1); box(42, 157, 38, 5, '#5a4230', WOOD, 1, 1); mat(204, 264, 150); const k = ramp(s, 0.6, 5.8), tip = ramp(s, 0, 0.9) * (1 - ramp(s, 5.8, 6.8)), sp = ramp(s, 0.5, 1.2) * (1 - ramp(s, 5.4, 6));
      // 陶罐倾着，奶倒进碗里；四围一点点小光，喝了就长大
      if (sp > 0.02) { shape([[196, 105], [211, 107, 212, 132], [211, 212], [205, 212], [205, 134], [203, 115, 193, 113]]); g.closePath(); fill(`rgba(250,244,228,${0.95 * sp})`); }
      const set = ramp(s, 5.8, 6.9), hx = lerp(166, 54, set), hy = lerp(124, 206, set); one(hx - 30, hy + 10, LAMP, 8, 1, now); core(hx - 30, hy + 10, 8, 1); at(hx, hy, 1.15 * tip, () => { shape([[-9, -34], [9, -34], [8, -25], [30, -14, 22, 16], [16, 30, 0, 31], [-16, 30, -22, 16], [-30, -14, -8, -25], [-9, -34]]); g.closePath(); fill('#7a4a34'); ink(CLAY, 1, 1.6); ell(0, -34, 9, 2.6); fill('#f4eede'); for (const q of [-4, 4]) { shape([[-24, q + 4], [0, q + 9, 24, q + 4]]); ink(CLAY, 0.5, 1); } });
      bowl(208, 238, 2.2, 0, CLAY); ell(208, 213.5, lerp(16, 30, k), lerp(3, 6.4, k)); fill('#f6f0e0');
      [[96, 236], [126, 252], [132, 222], [282, 222], [300, 248], [330, 232], [66, 252]].forEach(([x, y], n) => { const h = ramp(s, 1.4 + n * 0.35, 4.4 + n * 0.35), r = lerp(2.6, 9, h); for (let m = 0; m < 4; m++) { const q = (now * 0.4 + m / 4) % 1; ell(lerp(208, x, q), lerp(212, y, q) - Math.sin(Math.PI * q) * 24, 1.8, 1.8); fill(`rgba(250,244,228,${0.9 * Math.sin(Math.PI * q) * ramp(s, 1 + n * 0.3, 2 + n * 0.3)})`); } one(x, y, LAMP, r, 0.6 + 0.4 * h, now + n); core(x, y, r, h); });
    },
    living({ s, now }) {
      const H = 188, k = ramp(s, 0.4, 3.4), v = ramp(s, 2.8, 5.6); land(H, 0.7); god(176, 34, 230 * v + 2, now, v); tufts(H + 14, 60, now, 60);
      // 盖房的人那边好石头排得整齐，这一块给扔在草里；来的人围着它
      for (let n = 0; n < 9; n++) block(288 + (n % 4) * 30 + (n > 3 ? 12 : 0), 200 - Math.floor(n / 4) * 20, 29, 20, { seed: n }); one(346, 232, NEIGH, 6, 0.85, now); one(372, 224, NEIGH, 6, 0.85, now + 2); prints((t) => [lerp(330, 216, t), 236 + Math.sin(t * 3) * 5], 1, GREY, 0.9, 0.1);
      bramble(120, 250, 0.75, 4); block(142, 206, 70, 38, { lit: 0.2 + 0.8 * v, seed: 3, rot: -0.09 }); bramble(236, 254, 0.7, 7);
      [[-60, 262, 96, 232], [-30, 284, 122, 262], [30, 196, 124, 208], [60, 300, 214, 264], [-90, 230, 74, 252]].forEach(([a, b, c, d], n) => walk([a, b], [c, d], ease(cl(k * 1.2 - n * 0.05)), now, { r: 6.5, gold: v, feet: 0.4 }));
    },
    build({ s, now }) {
      const H = 220; land(H - 14, 0.75); god(200, 24, 210, now, 0.75); const N = COURSES.length, k = cl((s - 0.1) / 7) * (N + 3), top = ramp(s, 6.6, 8.2); quad([[178, 222], [178, 152], [222, 152], [222, 222]], '#0d1122'); haze(200, 200, 60, 60, 1.2 * top);
      // 一个个人走来，就成了一块块石头，砌成一座殿
      COURSES.forEach(([x, y, w, h], n) => { const t = cl((k - n) / 3), e = ease(t), side = n % 2 ? 1 : -1, x0 = 200 + side * (120 + RND[n + 9][0] * 70), y0 = 234 + RND[n + 9][1] * 26; if (t < 0.3) one(x0, y0, LAMP, 5.5, 0.85 * (1 - t / 0.3), now + n); if (t > 0) block(lerp(x0 - w / 2, x, e), lerp(y0 - h / 2, y, e) - Math.sin(Math.PI * e) * 26, w, h, { lit: 0.42 + 0.14 * Math.sin(now * 1.2 + n), seed: n, a: ramp(t, 0, 0.3), rot: (1 - e) * 0.4 * side }); });
      fade(top, () => { box(110, 99, 180, 9, '#5a4230', WOOD, 1, 1.4); for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 70], q = (now * 0.16 + v) % 1; ell(200 + (u - 0.5) * 70, 96 - q * 60, 2, 2); fill(`rgba(${WARM},${0.9 * Math.sin(Math.PI * q)})`); } });
    },
    zion({ s, now }) {
      const H = 196, k = ramp(s, 0.3, 3.4), v = ramp(s, 3.4, 6.4); sky(0.8); far(H - 16, 0.8); ground(H - 14); P.jerusalem(312, 190, 0.4, now, { lit: 0.8 }); god(150, 14, 230, now, 1);
      // 地基上两道墙要合拢，就差角上这一块；它从上面放下来
      for (let n = 0; n < 5; n++) { block(24 + n * 19, 214 + n * 3.6, 20, 17, { seed: n, rot: 0.17 }); block(190 + n * 21, 230 - n * 4.4, 22, 17, { seed: n + 5, rot: -0.2 }); }
      const y = lerp(56, 206, k); for (let n = 0; n < 14; n++) { const q = (now * 0.3 + n / 14) % 1; ell(152 + Math.sin(n * 5) * 28, lerp(24, y, q), 1.8, 1.8); fill(`rgba(${WARM},${0.9 * Math.sin(Math.PI * q)})`); } block(117, y, 72, 46, { lit: 0.7 + 0.3 * v, seed: 6 });
      [[-60, 262, 88, 258], [-90, 280, 120, 270], [470, 280, 214, 262]].forEach(([a, b, c, d], n) => walk([a, b], [c, d], ramp(s, 2.4 + n * 0.3, 5.2 + n * 0.3), now, { r: 7, gold: v, feet: 0.5 }));
    },
    head({ s, now }) {
      const k = ramp(s, 1.4, 5.4), v = ramp(s, 5, 7.6); land(206, 0.7); god(236, 26, 220 * v + 1, now, v);
      // 两道墙合到一个角，独独缺顶上那一块；丢在草里的正是它
      for (let r = 0; r < 5; r++) for (let n = 3; n >= 0; n--) { const o = r % 2 ? 12 : 0; if (r < 4 || n > 0) { block(208 - (n + 1) * 27 + o, 208 - r * 23 - n * 3, 27, 23, { seed: r * 4 + n, lit: 0.12 * v }); block(228 + n * 27 - o, 208 - r * 23 - n * 3, 27, 23, { seed: r * 5 + n + 30, lit: 0.12 * v }); } }
      for (let r = 0; r < 4; r++) block(196, 210 - r * 23, 44, 23, { seed: r + 60, lit: 0.12 * v }); prints((t) => [lerp(176, 78, t), 244 + t * 4], 1, GREY, 1, 0.09); const x = lerp(24, 190, k), y = lerp(226, 106, k) - Math.sin(Math.PI * k) * 46;
      block(x, y, 56, 34, { lit: 0.25 + 0.75 * ramp(k, 0.1, 1), seed: 3, rot: -0.12 * (1 - k) }); bramble(22, 268, 0.8, 5); bramble(82, 268, 0.75, 9);
      [[118, 252], [148, 262], [336, 248]].forEach(([a, b], n) => one(a, b, NEIGH, 6, 0.8, now + n)); [[262, 254], [294, 264]].forEach(([a, b]) => { one(a, b, LAMP, 6, 0.6 + 0.4 * v, now); core(a, b, 6, v); });
    },
    stumble({ s, now }) {
      land(178, 0.5); dark(0.2); road((t) => [lerp(-60, 460, t), 236 - t * 10], 62, 50); god(400, 60, 130, now, 0.6); block(182, 198, 66, 40, { lit: 0.6, seed: 3, rot: -0.05 });
      // 一个接一个走来，撞上去，跌在一边，光暗了；另一边来的人停下来靠住它
      [0, 1, 2].forEach((n) => { const a = cl((s + 0.6 - n * 1.6) / 1.5), f = cl((s - 0.9 - n * 1.6) / 0.9), x0 = -20 - n * 10, x = f > 0 ? lerp(172, [128, 98, 150][n], f) : lerp(x0, 172, a), y = f > 0 ? lerp(218, [254, 236, 270][n], f) - Math.sin(Math.PI * f) * 26 : 224; prints((q) => [lerp(x0, f > 0 ? 170 : x, q), 236 + n * 2], a, GREY, 1, 0.07); one(x, y, NEIGH, 7, 1 - 0.62 * f, now); if (f > 0 && f < 1) for (let m = 0; m < 6; m++) { const [u, v] = RND[m + n * 6 + 70]; ell(178 - u * 34 * f, 214 - v * 26 * f, 1.8, 1.4); fill(`rgba(${GREY},${1 - f})`); } });
      const k = ramp(s, 1.4, 5), x = lerp(390, 264, k); prints((q) => [lerp(440, x, q), 232], 1, WARM, 1, 0.08); one(x, 220, LAMP, 8, 1, now); core(x, 220, 8, ramp(s, 4.4, 6.4));
    },
    out({ s, now }) {
      const H = 200; land(H, 0.9); god(330, 96, 260, now, 1); tufts(H + 10, 60, now, 60); olive(368, 212, 1.2, now); const k = cl((s + 0.2) / 7);
      // 左边是黑的山洞；一个个走出来，走进光里
      shape([[L, -300], [40, -300], [96, 20, 150, 62], [212, 96, 204, 200], [200, 290], [L, 290]]); g.closePath(); fill('#0f1428'); ink(PALE, 0.8, 1.5); shape([[L, 90], [40, 74, 112, 100], [166, 126, 172, 232], [150, 262, 60, 268], [L, 270]]); g.closePath(); fill('#04050c'); ink(PALE, 0.4, 1); for (let n = 0; n < 12; n++) { const [u, v] = RND[n + 8]; seg(130 + u * 60, 74 + v * 120, 140 + u * 60, 92 + v * 120, PALE, 0.22, 1); }
      for (let n = 0; n < 9; n++) { const e = ease(cl(k * 1.5 - n * 0.09)), A = [40 - (n % 3) * 34, 226 + (n % 4) * 11], B = [344 - (n % 5) * 27 - (n > 4 ? 14 : 0), 214 + (n % 4) * 14], h = ramp(e, 0.35, 0.8), [x, y] = walk(A, B, e, now, { r: 6.5, gold: h, feet: 0.45, al: 0.35 + 0.65 * h }); words(x, y - 6, x + 6, y - 46, ramp(s, 5, 7), now + n, WARM, { n: 5, bend: 0, loose: 7, r: 1.7 }); }
    },
    people({ s, now }) {
      const H = 170, k = ramp(s, 0.8, 4.8), v = ramp(s, 3.6, 6.8), C = ['214,160,170', '150,206,186', '178,164,206', '164,182,222', '222,186,140']; land(H, 0.9); god(200, 30, 230, now, v);
      // 本来各在一处、互不相干；怜悯落下来，聚成了一群
      [[18, 190], [84, 178], [150, 196], [262, 182], [336, 190], [384, 206], [30, 250], [110, 262], [308, 262], [372, 254], [226, 268], [64, 218]].forEach(([x, y], n) => { const [a, b] = walk([x, y], [HERD[n][0], HERD[n][1]], k, now, { r: 6, c: C[n % 5], al: 1 - v * 0.9, feet: 0.45, bend: 8 }); one(a, b, LAMP, 6.5, v, now + n); core(a, b, 6.5, v); });
      for (let n = 0; n < 40; n++) { const [u, q, w] = RND[n + 160], t = (now * 0.22 + w) % 1; ell(200 + (u - 0.5) * 170, lerp(54, 220, t), 1.7, 2.2); fill(`rgba(${WARM},${0.85 * v * Math.sin(Math.PI * t)})`); }
    },
    war({ s, now }) {
      land(186, 0.7); road((t) => [lerp(-60, 460, t), 244 - t * 12], 30, 26); god(398, 96, 150, now, 0.8); tent(42, 212, 0.7, 0.5); hamlet(336, 206, 0.8, now, 0.7); const k = cl((s - 0.2) / 6.4), x = lerp(64, 306, ease(k)), y = 236 - k * 8;
      // 路两旁窜起红的火，一阵阵扑向这个过路的人；他不停下来
      for (const [bx, by, w, h, d] of [[124, 226, 34, 62, 0], [172, 264, 40, 62, 1], [226, 222, 34, 58, 2]]) { const near = Math.exp(-(((x - bx) / 46) ** 2)); at(bx, by, (x - bx) * 0.0022, () => blaze(0, 0, w, h * (0.5 + 0.7 * near), now + d, 0.35 + 0.65 * near, 4, ['#5c141c', '#a83238', '#e8806a'])); }
      prints((t) => [lerp(20, x, t), 250 - t * k * 8], 1, WARM, 1, 0.05); staff(x + 15, y + 14, 38); one(x, y, LAMP, 8.5, 1, now); core(x, y, 8.5, 0.6 + 0.4 * ramp(s, 4.6, 6.6));
    },
    deeds({ s, now }) {
      const k = ramp(s, 1.4, 4.4), v = ramp(s, 5, 7.6), N = [[300, 232], [332, 246], [358, 226], [290, 258]], F = [[84, 230], [62, 250], [110, 256]]; land(186, 0.8); god(200, 26, 260 * v + 1, now, v); house(66, 194, 1, now); house(334, 194, 1, now, { stair: 1, lit: 0.35 + 0.65 * v });
      // 邻舍朝他们扔红的话；他们照样把饼、把水送过去；后来说话的声音变成金的，往上去
      F.forEach(([x, y], n) => { const [a, b] = walk([x, y], [x + 142 - n * 6, y + 2], k, now, { r: 7, gold: 1, feet: 0.55 }); if (n === 0) loaf(a + 17, b + 4, 13); if (n === 1) jar(a + 16, b + 10, 24, 1); if (n === 2) bowl(a + 18, b + 9, 0.8, 1); });
      N.forEach(([x, y], n) => { const f = F[n % 3]; words(x, y - 4, f[0] + 142 * k, f[1] - 4, 1, now + n, EVIL, { n: 8, bend: -44, r: 2.2, a: 1 - ramp(s, 3.6, 5.4) }); one(x, y, NEIGH, 6.5, 1 - v * 0.7, now + n); one(x, y, LAMP, 6.5, v, now); words(x, y - 6, 200 + (x - 320) * 0.4, 50, v, now + n, WARM, { n: 9, bend: -10, r: 1.9 }); });
    },
    rule({ s, now }) {
      const k = cl((s - 0.4) / 4.6), v = ramp(s, 4.6, 7), x = lerp(118, 254, ease(k)); land(196, 0.7); colonnade(-60, 116, 166, 84, 30); for (let n = 0; n < 4; n++) box(L, 166 + n * 8, 116 + n * 9 - L, 8, '#39425f', STONE, 0.85, 1); haze(66, 148, 80, 70, 0.6, KING); one(66, 148, KING, 11, 1, now); crown(66, 141, 1);
      // 皇帝在高台上；总督带着他的话，到远处一座城去：作恶的关起来，行善的得一圈枝叶
      road((t) => [lerp(110, 440, t), 226 + Math.sin(t * 3) * 8], 26, 24); prints((t) => [lerp(110, x, t), 224 + Math.sin(t * 2) * 5], 1, KING, 1, 0.07); one(x, 212, KING, 8, 1, now + 2); crown(x, 207, 0.7); words(74, 146, x, 206, 1, now, KING, { n: 9, bend: -40, r: 1.9 }); hamlet(352, 200, 0.95, now, 0.8);
      for (let r = 0; r < 4; r++) for (let n = 0; n < 4; n++) if (n !== 1 && n !== 2 || r === 3) block(292 + n * 21, 256 - r * 15, 21, 15, { seed: r * 4 + n }); Q.door(334, 271, 36, 42, { open: 1 - ramp(s, 6, 7.4), glow: 0 }); fade(1 - ramp(s, 6, 6.8), () => one(lerp(280, 334, ramp(s, 4, 6)), 254, EVIL, 6.5, 0.95, now)); one(214, 246, LAMP, 7, 1, now); core(214, 246, 7, 1); fade(v, () => { for (const e of [-1, 1]) for (let n = 0; n < 5; n++) { const t = 0.5 + n * 0.42; at(214 + e * Math.sin(t) * 19, 246 + Math.cos(t) * 17, e * (1.2 - t), () => { ell(0, 0, 2.2, 5); fill('#5e8a58'); ink(LEAF, 1, 0.9); }); } });
    },
    hush({ s, now }) {
      const k = cl((s - 0.2) / 6), q = ramp(s, 2.6, 5.8); land(184, 0.8); house(356, 194, 0.95, now, { stair: 1 });
      // 邻居塌了的墙，他们一块块垒回去；那边的话越来越少，落在地上灭了
      for (let r = 0; r < 4; r++) for (let n = 0; n < 5; n++) { const id = r * 5 + n, t = cl(k * 15 - (id - 7)), y = 216 - r * 19, x = 178 + n * 25 + (r % 2 ? 8 : 0), px = 122 + (id % 6) * 26, py = 250 + (id % 2) * 9, e = id < 7 ? 1 : ease(t); block(lerp(px, x, e), lerp(py, y, e) - Math.sin(Math.PI * e) * 14, 25, 19, { seed: id, rot: (1 - e) * ((id % 3) - 1) * 0.5, lit: id < 7 ? 0 : 0.35 * Math.sin(Math.PI * e) }); }
      [[166, 236], [236, 252], [310, 236], [274, 262]].forEach(([a, b], n) => { const x = a + Math.sin(now * 0.9 + n) * 7; one(x, b, LAMP, 6.5, 1, now + n); core(x, b, 6.5, 1); });
      [[26, 222], [52, 244], [72, 214], [20, 256], [96, 232]].forEach(([a, b], n) => { one(a, b, NEIGH, 6, 0.9, now + n); words(a, b - 4, 236, 200, 1, now + n, EVIL, { n: 8, bend: -50, r: 2.2, a: 1 - q }); for (let m = 0; m < 5; m++) { const [u, v] = RND[n * 5 + m + 90]; ell(a + 14 + u * 60, b + 10 + v * 12, 2.1, 1.3); fill(`rgba(${GREY},${0.8 * ramp(s, 2.6 + m * 0.5, 3.4 + m * 0.5)})`); } });
    },
    free({ s, now }) {
      const k = ramp(s, 0.2, 2.6), o = ramp(s, 2.8, 5), v = ramp(s, 4.8, 7); land(186, 0.8); god(330, 70, 230, now, 0.45 + 0.55 * v);
      // 地上是断开的脚镣；一件斗篷底下透出暗红，掀开来，黑烟散了，人往光那边走
      Q.chain(26, 252, 66, 258, 5, { w: 1.15 }); Q.chain(84, 262, 124, 254, 5, { w: 1.15 }); ring(18, 248, 8, '176,186,212', 1, 2.6); ring(132, 250, 8, '176,186,212', 1, 2.6);
      haze(214, 226, 96, 60, (1 - v), EVIL); smoke(222, 250, 60, 90, now, (0.3 + 1.5 * o) * (1 - v), 2); for (let n = 0; n < 4; n++) lump(204 + n * 17, 252 - (n % 2) * 11, 12, n, 1 - v);
      // 一大幅布挂在绳上，遮住后面暗红的东西；布拉到一边，就都露出来了
      for (const x of [146, 276]) seg(x, 264, x, 172, WOOD, 1, 4); shape([[146, 176], [210, 184, 276, 176]]); ink('214,196,160', 1, 1.8); const w = lerp(118, 34, o); shape([[152, 178], [152 + w / 2, 184, 152 + w, 178], [154 + w, 216, 150 + w, 256], [152 + w * 0.8, 262, 152 + w * 0.62, 256], [152 + w * 0.4, 263, 152 + w * 0.22, 257], [156, 261, 150, 256], [154, 216, 152, 178]]); g.closePath(); fill('#4c5a86'); ink(PALE, 1, 1.5); for (const q of [0.18, 0.36, 0.55, 0.74, 0.9]) { g.beginPath(); g.moveTo(152 + w * q, 182); g.quadraticCurveTo(152 + w * q + 3, 220, 151 + w * q, 256); ink(PALE, 0.4, 1); } seg(152, 247, 150 + w, 247, WARM, 0.8, 2); for (let n = 0; n < 6; n++) seg(154 + (w * n) / 5.4, 176, 154 + (w * n) / 5.4, 183, WOOD, 1, 2.4);
      const x = lerp(60, lerp(130, 322, v), k); prints((t) => [lerp(20, x, t), 214], 1, WARM, 1, 0.06); one(x, 202, LAMP, 8, 1, now); core(x, 202, 8, 0.4 + 0.6 * v);
    },
    hear({ s, now }) {
      const k = ramp(s, 0.4, 4); room(now, { FY: 200 }); box(18, 104, 52, 96, '#0c1430', STONE, 1, 2.4); for (let n = 0; n < 9; n++) { const [u, v] = RND[n + 120]; ell(22 + u * 44, 108 + v * 60, 1, 1); fill(`rgba(${LAMP},0.8)`); } box(12, 97, 64, 8, '#5a4230', WOOD, 1, 1.2); jar(-40, 236, 40, 0.8); lamp(330, 142, now, 1, 1.3); box(310, 149, 42, 5, '#5a4230', WOOD, 1, 1); mat(252, 262, 128); sheet(256, 146, 78, 46, 1); one(306, 186, LAMP, 8, 1, now); core(306, 186, 8, 1); // 念信的人
      [[232, 214], [272, 226], [326, 220], [342, 246]].forEach(([a, b], n) => { one(a, b, LAMP, 6, 1, now + n); core(a, b, 6, 0.8); });
      // 干完活的人从门口进来，把水罐放下，坐到一起听
      [[150, 226], [178, 250], [206, 240]].forEach(([a, b], n) => { const t = ease(cl(k * 1.3 - n * 0.14)), [x, y] = walk([44, 210], [a, b], t, now, { r: 6.5, gold: ramp(s, 4, 6), feet: 0.5 }), d = ramp(t, 0.5, 0.62), jx = [94, 120, 104][n], jy = [232, 250, 262][n]; jar(lerp(x + 13, jx, d), lerp(y + 8, jy, d), 26, 1); words(300, 180, x, y - 4, ramp(s, 3.6, 5.4), now + n, WARM, { n: 9, bend: -28, r: 1.8 }); });
    },
    bear({ s, now }) {
      const v = ramp(s, 2.4, 6), x = 200, y = 224, j = Math.sin(now * 13) * 1.6 * (1 - v); land(190, 0.6); house(56, 198, 1.15, now, { lit: 0.3 }); god(200, 12, 240 * v + 1, now, v); jar(236, 240, 32, 1); loaf(160, 240, 13); jar(262, 246, 22, 0.9);
      // 他手里正做着好事，硬石子从旁边打过来；他晃一晃，里面的光不灭
      for (let n = 0; n < 14; n++) { const [u, r] = RND[n + 33], t = (s * 0.5 + u * 1.7) % 1.7; if (t > 1 || s > 6.4) continue; const e = Math.max(0, t - 0.7) / 0.3, X = t < 0.7 ? lerp(80, x - 12, t / 0.7) : x - 12 - e * (16 + r * 26), Y = t < 0.7 ? lerp(196 + r * 20, y - 6 + r * 10, t / 0.7) - Math.sin((t / 0.7) * Math.PI) * 26 : y - 4 + e * e * 36; at(X, Y, t * 6, () => { shape([[-6, -1], [-3, -6, 2, -5], [7, -2, 5, 3], [0, 6, -4, 4], [-7, 2, -6, -1]]); g.closePath(); fill('#7a3a3a'); ink('244,160,140', 1, 1.1); }); }
      haze(x, y, 70 * v + 1, 60 * v + 1, 1.2 * v); one(x + j, y, LAMP, 11, 0.75 + 0.25 * v, now); core(x + j, y, 11, 0.45 + 0.55 * v); for (let n = 0; n < 24; n++) { const [u, q] = RND[n + 200], t = (now * 0.24 + q) % 1; ell(x + (u - 0.5) * 60, lerp(40, y - 14, t), 1.8, 2.2); fill(`rgba(${WARM},${0.9 * v * Math.sin(Math.PI * t)})`); } one(76, 222, EVIL, 8, 1, now); one(52, 238, EVIL, 7, 0.9, now + 2);
    },
    steps({ s, now }) {
      sky(1); far(150, 0.9); const T = (x) => 214 - 34 * Math.sin((x - 60) * 0.0125) - x * 0.06, pts = []; for (let x = L; x <= R; x += 8) pts.push([x, T(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1c2645'); path(pts); ink(PALE, 0.8, 1.3); god(352, 86, 170, now, 0.85); bramble(70, 262, 0.8, 5); rock(262, 262, 14, 3);
      // 前面一行大的金脚印；后面的人一步踩一个
      const k = cl((s + 0.4) / 7.4), F = (t) => { const x = lerp(10, 330, t); return [x, T(x) + 26 - t * 8]; }, N = 17, lead = lerp(0.44, 1.03, ease(cl(k * 1.3))); for (let n = 0; n < N; n++) { const t = n / N; if (t > lead) break; const [a, b] = F(t); at(a, b + (n % 2 ? 7 : -5), -0.18, () => { haze(0, 0, 15, 9, 0.9); ell(-1.5, 0, 6.4, 3.4); fill('#d8a850'); ell(6.6, 0, 3, 2.7); fill('#d8a850'); }); }
      const [jx, jy] = F(lead); jesus(jx, jy - 8, now, 1, 9); [0, 1, 2, 3].forEach((n) => { const t = k * 0.86 - 0.05 - n * 0.115, m = Math.floor(t * N), f = ease(cl((t * N - m) * 1.6)), [a, b] = F((m + f) / N), y = b - 10 - Math.sin(Math.PI * f) * 8; one(a, y, LAMP, 6.5, 1, now + n); core(a, y, 6.5, 0.9); });
    },
    silent({ s, now }) {
      const v = ramp(s, 2.6, 6.2), x = 200, y = 214; sky(0.6); colonnade(L, R, 150, 92, 40); for (let n = 0; n < 4; n++) box(L, 150 + n * 9, R - L, 9, '#2b3554', STONE, 0.6, 0.9); ground(186); god(200, 6, 230 * v + 1, now, v); for (const q of [58, 342]) Q.torch(q, 208, 1.1, now, 1, q);
      [[60, 236], [92, 218], [104, 252], [140, 262], [340, 236], [308, 218], [296, 252], [260, 262]].forEach(([a, b], n) => { one(a, b, n % 3 ? NEIGH : EVIL, 6.5, 0.95, now + n); words(a, b - 4, x + (a < x ? -13 : 13), y, 1, now + n * 0.4, EVIL, { n: 9, bend: -20 - (n % 3) * 12, r: 2.5 }); });
      // 红的话打到跟前都掉在地上；他一句不回，只有一线光往上交托
      for (let n = 0; n < 34; n++) { const [u, q, w] = RND[n + 240], e = u < 0.5 ? -1 : 1; ell(x + e * (18 + u * 34), y + 14 + q * 20, 2.2, 1.3); fill(`rgba(${GREY},${0.85 * ramp(s, w * 5, w * 5 + 0.7)})`); } jesus(x, y, now, 1, 11); for (let n = 0; n < 16; n++) { const q = (now * 0.24 + n / 16) % 1; ell(x + Math.sin(n * 4) * 4, lerp(y - 16, 26, q), 2, 2.6); fill(`rgba(${WARM},${v * Math.sin(Math.PI * q)})`); }
    },
    tree({ s, now }) {
      const k = cl((s + 0.2) / 4.6), v = ramp(s, 5.4, 7.8), T = (x) => 214 - 62 * Math.exp(-(((x - 200) / 82) ** 2)), pts = []; sky(0.35 + 0.5 * v); far(196, 0.4); for (let x = L; x <= R; x += 6) pts.push([x, T(x)]); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill('#1a2140'); path(pts); ink(PALE, 0.8, 1.3); for (let n = 1; n < 5; n++) { path(pts.map(([x, y]) => [x, y + n * 10])); ink(PALE, 0.16, 0.8); }
      // 众人身上黑的一块块，都挪到木头上去；后来木头亮了，人也干净了
      Q.cross(200, 158, 112, { lit: v * 0.59, now }); haze(200, 80, 150 * v + 1, 130 * v + 1, v); [[52, 244], [88, 258], [124, 240], [160, 262], [242, 262], [278, 240], [314, 258], [350, 244]].forEach(([a, b], n) => { const t = cl(k * 1.7 - n * 0.09), e = ease(t), ang = n * 2.4; one(a, b, LAMP, 7.5, 0.5 + 0.5 * v, now + n); core(a, b, 7.5, v); lump(lerp(a + 13, 200 + Math.cos(ang) * 17, e), lerp(b, 84 + (n % 4) * 15, e) - Math.sin(Math.PI * e) * 30, 9, n, 1 - v); });
    },
    fold({ s, now }) {
      const H = 166, k = ramp(s, 0.8, 6.2), v = ramp(s, 5, 7.6); land(H, 0.8); bramble(36, 192, 0.7, 3); bramble(376, 254, 0.8, 6); rock(20, 256, 20, 4); rock(380, 196, 17, 6); tufts(H + 10, 90, now, 80);
      // 石头垒的羊圈，口开着；散在四处的羊听见了，一只只回来
      const W = Array.from({ length: 25 }, (_, n) => { const t = Math.PI + 0.32 + (n / 24) * (TAU - 0.64); return [214 + Math.cos(t) * 88, 226 + Math.sin(t) * 29, n]; }), S = [[20, 214], [70, 180], [340, 180], [392, 226], [310, 272], [64, 268]], D = [[176, 230], [206, 220], [244, 228], [268, 220], [226, 244], [194, 248]], M = [116, 238]; W.filter((w) => w[1] < 226).forEach(([x, y, n]) => rock(x, y, 11, n, '#39425f'));
      S.map(([a, b], n) => { const t = cl(k * 1.5 - n * 0.1), e = ease(t), q = Math.min(1, e / 0.7), r = cl((e - 0.7) / 0.3); return [r > 0 ? lerp(M[0], D[n][0], r) : lerp(a, M[0], q), r > 0 ? lerp(M[1], D[n][1], r) : lerp(b, M[1], q), r > 0 || a < M[0] ? 1 : -1, t]; }).sort((a, b) => a[1] - b[1]).forEach(([x, y, d, t]) => sheep(x, y, 0.95, t > 0 && t < 1 ? now * 3 : now, d));
      W.filter((w) => w[1] >= 226).forEach(([x, y, n]) => rock(x, y, 11, n, '#39425f')); staff(94, 262, 50); jesus(76, 236, now, 1, 10); S.forEach(([a, b], n) => words(76, 230, a, b - 10, 1, now + n, WARM, { n: 6, bend: -30, r: 1.6, a: 1 - v })); haze(214, 224, 130 * v + 1, 56 * v + 1, 1.1 * v);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
