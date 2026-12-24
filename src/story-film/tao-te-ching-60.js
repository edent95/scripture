// 《道德经》第 60 章的画面：村子一直亮到山脚的大国；翻来翻去就碎的小鱼；守着火不去动它，鱼整条煎好；坟堆边的青光落回去；青光从歇着的人身边飘过；圣人绕开路上歇脚的人；两边的金光一起流到村子里。没有情节，只画经文说的比喻和关系。
// 和前面各章同一套说法：照着道做事的人（圣人）= 金光点，百姓 = 蓝白光点，王 = 高台伞盖下的紫光，硬来的人 = 橙色（第 29 章），德 = 金光（第 21 章）。
// 这一章自己的说法：鬼 = 坟堆边飘着的淡青光，没有样子。
// 第 61 到 65 章共用的布景在 taoMore(K)。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { taoProps } from './tao-te-ching-30.js';

export const LEAF = '150,206,186', BARK = '196,170,160', CLAY = '226,182,140', WARM = '255,226,158', HOT = '240,150,90', RED = '226,104,88', STRAW = '222,190,120', GREY = '150,160,190', GHOST = '132,224,214', KING = '190,150,240', BRONZE = '196,206,170';

/** 第 60 到 65 章共用的布景 */
export const taoMore = (K0) => {
  const K = taoProps(K0), { g, at, ell, fill, ink, light, path, seg, haze, shape, box, shade, man } = K;
  /** 沿着一串点流的水：w0 起头多宽，w1 末尾多宽，k 流到几成 */
  const river = (pts, w0, w1, now, k = 1, c = '#28518c') => {
    if (k <= 0.01) return; const P = [], N = 40, m = pts.length - 1;
    for (let i = 0; i <= N * k; i++) { const u = (i / N) * m, j = Math.min(m - 1, Math.floor(u)), t = u - j, q = (d, e) => pts[Math.max(0, Math.min(m, j + d))][e], f = (e) => 0.5 * (2 * q(0, e) + (q(1, e) - q(-1, e)) * t + (2 * q(-1, e) - 5 * q(0, e) + 4 * q(1, e) - q(2, e)) * t * t + (3 * q(0, e) - q(-1, e) - 3 * q(1, e) + q(2, e)) * t * t * t); P.push([f(0), f(1), lerp(w0, w1, i / N) / 2]); }
    if (P.length < 2) return; const a = [], b = []; P.forEach(([x, y, w], i) => { const [x0, y0] = P[Math.max(0, i - 1)], [x1, y1] = P[Math.min(P.length - 1, i + 1)], d = Math.hypot(x1 - x0, y1 - y0) || 1; a.push([x - ((y1 - y0) / d) * w, y + ((x1 - x0) / d) * w]); b.push([x + ((y1 - y0) / d) * w, y - ((x1 - x0) / d) * w]); });
    path([...a, ...b.slice().reverse()]); g.closePath(); fill(c); for (const e of [a, b]) { path(e); ink(LAMP, 0.9, 1.3); }
    for (let n = 0; n < 9; n++) { const v = ((n / 9 + now * 0.07) % 1) * (P.length - 1), i = Math.floor(v), i2 = Math.min(P.length - 1, i + 2), o = ((n * 0.618) % 1) - 0.5; seg(lerp(a[i][0], b[i][0], 0.5 + o * 0.7), lerp(a[i][1], b[i][1], 0.5 + o * 0.7), lerp(a[i2][0], b[i2][0], 0.5 + o * 0.7), lerp(a[i2][1], b[i2][1], 0.5 + o * 0.7), LAMP, 0.6 * Math.sin((Math.PI * v) / P.length), 1); }
  };
  /** 一棵苗，k 长到几成 */
  const sprout = (x, y, h, k = 1, c = LEAF, bend = 0) => { if (k <= 0.02) return; const q = h * k, tx = x + bend * q; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - q * 0.6, tx, y - q * (1 - Math.abs(bend) * 0.5)); ink(c, 1, 1.7); for (const [e, u] of [[-1, 0.55], [1, 0.75], [-1, 0.98]]) { const bx = lerp(x, tx, u * u), by = y - q * u * (1 - Math.abs(bend) * 0.5); g.beginPath(); g.moveTo(bx, by); g.quadraticCurveTo(bx + e * q * 0.22, by - q * 0.26, bx + e * q * 0.42, by - q * 0.06 + Math.abs(bend) * q * 0.3); g.quadraticCurveTo(bx + e * q * 0.2, by + q * 0.02, bx, by); fill(`rgba(${c},0.75)`); } };
  /** 席子 */
  const mat = (x, y, w, c = STRAW) => { shape([[x - w / 2, y + 6], [x - w / 2 + 9, y - 6], [x + w / 2 + 3, y - 6], [x + w / 2 - 6, y + 6]], '#4a4030', c, 0.9, 1.1); for (let n = 1; n < 9; n++) seg(x - w / 2 + (w * n) / 9 - 1, y + 6, x - w / 2 + (w * n) / 9 + 7, y - 6, c, 0.35, 0.7); };
  /** 陶碗，底在 (x, y)，宽 w；c 里面装的颜色 */
  const bowl = (x, y, w, inside = '#28518c', a = 1) => { g.beginPath(); g.moveTo(x - w / 2, y - w * 0.42); g.quadraticCurveTo(x - w * 0.42, y, x - w * 0.16, y); g.lineTo(x + w * 0.16, y); g.quadraticCurveTo(x + w * 0.42, y, x + w / 2, y - w * 0.42); g.closePath(); fill('#4b3831'); ink(CLAY, a, 1.4); ell(x, y - w * 0.42, w / 2, w * 0.12); fill(inside); ink(CLAY, a, 1.2); };
  /** 坟堆 */
  const mound = (x, y, z) => { g.beginPath(); g.moveTo(x - 40 * z, y); g.bezierCurveTo(x - 28 * z, y - 34 * z, x + 28 * z, y - 34 * z, x + 40 * z, y); g.closePath(); fill('#2a3050'); ink(PALE, 0.9, 1.3); for (let n = 0; n < 9; n++) { const u = -0.8 + n * 0.2, gx = x + u * 32 * z, gy = y - 25 * z * (1 - u * u); for (const d of [-0.4, 0, 0.4]) seg(gx, gy, gx + d * 6, gy - 6, LEAF, 0.7, 0.8); } };
  /** 鬼：淡青的光，后面拖着一缕，没有样子 */
  const wisp = (x, y, r, now, a = 1, dir = 1) => { if (a <= 0.01) return; haze(x - dir * r, y, r * 4.4, 0.5 * a, GHOST, 1.4); for (const [k, o] of [[1, 0.3], [0.62, 0.5]]) { const up = [], dn = []; for (let u = 0; u <= 1.001; u += 0.1) { const w = r * k * Math.sin(Math.PI * (0.5 + u / 2)), X = x - dir * u * r * 6 * k, Y = y + Math.sin(now * 2 - u * 5 + x * 0.02) * u * r * 0.9 - u * r * 0.8; up.push([X, Y - w]); dn.unshift([X, Y + w]); } path([...up, ...dn]); g.closePath(); fill(`rgba(${GHOST},${o * a})`); } ell(x, y, r, r); fill(`rgba(${GHOST},${0.6 * a})`); ell(x, y, r * 0.55, r * 0.55); fill(`rgba(226,255,250,${0.85 * a})`); };
  /** 平底木船，水线在 y */
  const boat = (x, y, z, rot = 0) => at(x, y, rot, () => { g.scale(z, z); shape([[-38, -9], [-28, 5], [28, 5], [38, -9], [27, -5], [-27, -5]], '#5b4538', CLAY, 1, 1.5); seg(-30, 0, 30, 0, CLAY, 0.5, 0.8); });
  /** 几颗光点站一群 */
  const folk = (list, now, r = 5.4, c = LAMP, a = 1) => list.forEach(([x, y], n) => man(x, y + Math.sin(now * 1.6 + n * 1.9) * 0.9, r, a, c));
  /** 铺在地上的一片金光 */
  const shine = (x, y, r, a) => haze(x, y, r, a, GOLD, 2.6);
  return { ...K, river, sprout, mat, bowl, mound, wisp, boat, folk, shine };
};

export const BEATS = [
  { at: '治理大国，', set: 'realm', dur: 7, p: {} },
  { at: '就像煎小鱼', set: 'stir', dur: 8, p: {} },
  { at: '守在旁边', set: 'wait', dur: 8, p: {} },
  { at: '鬼就不显灵', set: 'mounds', dur: 8, p: {} },
  { at: '它显灵也不伤人', set: 'sleep', dur: 8, p: {} },
  { at: '是圣人也不伤人', set: 'road', dur: 8, p: {} },
  { at: '一起归到', set: 'both', dur: 8, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { next: 0 }]));
const TOWNS = (() => { const q = seeded(6007), o = []; for (let r = 0; r < 6; r++) { const y = 158 + r * r * 3.1 + r * 6, z = 0.24 + r * 0.115, gap = 40 + r * 15; for (let x = L + q() * gap; x < R; x += gap * (0.8 + q() * 0.5)) if (Math.abs(x - 200) > 62 + r * 7 || r < 1) o.push([x, y + q() * 5, z, r]); } return o; })();
const FISH = [[142, 186, 0.1], [196, 178, -0.12], [252, 188, 0.08], [196, 200, 0.05]];

const sets = (K0) => {
  const K = taoMore(K0);
  const { g, at, ell, fill, hills, ink, light, path, seg, sky, haze, ground, fade, man, sage, shape, box, shade, mix, house, sides, tree, flame, terrace, king, field, pot, river, sprout, mat, mound, wisp, folk, shine } = K;
  /** 小鱼：brk 碎了几成，cook 熟了几成，flip 翻身 */
  const fish = (x, y, rot, brk, cook, flip = 0) => { const c = mix('160,190,214', '244,190,104', cook), f = mix('70,98,136', '176,112,52', cook); [[-40, -8, -1, 0.5], [-8, 11, 0.3, -0.8], [11, 44, 1, 0.9]].forEach(([a, b, dx, r]) => at(x + dx * brk * 15, y + r * brk * 8, rot + r * brk * 0.9, () => { g.scale(1, 0.62 * Math.max(0.12, Math.abs(Math.cos(flip)))); g.save(); g.beginPath(); g.rect(a, -20, b - a, 40); g.clip(); g.beginPath(); g.moveTo(-30, 0); g.quadraticCurveTo(-14, -15, 8, -9); g.quadraticCurveTo(18, -5, 23, -2); g.lineTo(36, -12); g.lineTo(32, 0); g.lineTo(36, 12); g.lineTo(23, 2); g.quadraticCurveTo(18, 5, 8, 9); g.quadraticCurveTo(-14, 15, -30, 0); g.closePath(); fill(`rgb(${f})`); ink(c, 1, 1.7); g.beginPath(); g.arc(-26, 0, 11, -0.9, 0.9); ink(c, 0.9, 1.2); ell(-23, -3, 1.6, 1.6); fill(`rgb(${WARM})`); for (let n = 0; n < 4; n++) { g.beginPath(); g.arc(-10 + n * 7, 0, 5, -1, 1); ink(c, 0.7, 1); } for (const e of [27, 30]) seg(24, 0, e + 4, e === 27 ? -8 : 8, c, 0.7, 0.9); g.restore(); for (const e of [a, b]) if (brk > 0.05 && Math.abs(e) < 20) seg(e, -7, e + 1.5, 7, '250,232,206', brk, 1.6); })); };
  /** 三只脚的铜盘，下面烧着柴 */
  const stove = (now, h = 30) => { shade(200, 272, 128, 9); for (const [x, d] of [[118, -8], [282, 8]]) shape([[x - 7, 206], [x + 7, 206], [x + d + 4, 270], [x + d - 5, 270]], '#4a5a52', BRONZE, 1, 1.5); for (const r of [-0.16, 0.2, 0.02]) at(200, 264, r, () => { g.beginPath(); g.roundRect(-44, -4, 88, 8, 3); fill('#4b3831'); ink(CLAY, 0.9, 1.1); }); flame(176, 262, h, h * 0.62, now); flame(202, 263, h * 1.15, h * 0.7, now + 2); flame(228, 262, h * 0.9, h * 0.6, now + 4);
    for (const e of [-1, 1]) { g.beginPath(); g.moveTo(200 + e * 98, 178); g.lineTo(200 + e * 104, 158); g.lineTo(200 + e * 118, 162); g.lineTo(200 + e * 112, 186); ink(BRONZE, 1, 3.4); } ell(200, 200, 114, 32); fill('#4a5a52'); ink(BRONZE, 1, 1.6); ell(200, 192, 116, 33); fill('#232c38'); ink(BRONZE, 1, 2); ell(200, 193, 106, 28); ink(BRONZE, 0.4, 0.9); };
  const steam = (now, a) => { for (let n = 0; n < 5; n++) { const pts = []; for (let u = 0; u <= 1.001; u += 0.07) pts.push([140 + n * 30 + Math.sin(u * 6 - now * 1.4 + n * 1.7) * 7 * u, 160 - u * 62]); path(pts); ink(LAMP, 0.4 * a, 1.6); } };

  return {
    // 高台下面是一个很大的国：一排一排的人家，灯从近处一直亮到山脚
    realm({ s, now, half }) { sky(); hills(150, L, R, 1); ground(150); for (const [x, y, z, r] of TOWNS) if (Math.abs(x - 200) < half + 30) { const k = cl((s - 1.1 - (5 - r) * 0.8) / 0.8); if (k > 0) haze(x, y - 12 * z, 46 * z, 0.35 * k); house(x, y, z, k); } river([[250, 150], [262, 176], [246, 210], [262, 250], [250, 320]], 5, 28, now); terrace(170, 256, 0.96, now); king(170, 190, 8); },
    // 急性子拿长筷子翻来翻去，小鱼碎了一盘
    stir({ s, now, half }) { field(206, half); sides(216, 1.2); stove(now, 36); const brk = ramp(s, 2.4, 6), go = s < 7.8 ? s : 7.8; FISH.forEach(([x, y, r], n) => { const t = go * 2.6 + n * 1.6, hop = Math.max(0, Math.sin(t)) * (1 - ramp(s, 6.4, 7.6)); fish(x + Math.sin(t * 0.7) * 5, y - hop * 24, r + Math.sin(t) * 0.25, brk, 0.35 + 0.3 * brk, hop * 3); }); const tx = 200 + Math.sin(go * 2.1) * 58, ty = 184 + Math.cos(go * 3.3) * 10; for (const d of [0, 8]) seg(316 + d, 118, tx + d, ty, CLAY, 1, 2.6); haze(318, 112, 38, 0.5, HOT); man(318, 112, 9, 1, HOT); },
    // 金光守在旁边，不去动它，只看着火；鱼整条煎黄了
    wait({ s, now, half }) { field(206, half); sides(216, 1.2); const cook = ramp(s, 1, 6.6); stove(now, lerp(36, 24, ramp(s, 0.6, 2))); if (cook > 0.6) haze(200, 188, 90, 0.4 * ramp(cook, 0.6, 1), GOLD, 1.3); FISH.forEach(([x, y, r]) => fish(x, y, r, 0, cook)); steam(now, ramp(s, 2, 5)); mat(62, 266, 62); sage(62, 250, 9, now); for (let n = 0; n < 3; n++) at(96 - n * 4, 282 - n * 5, 0.1, () => { g.beginPath(); g.roundRect(-16, -2.5, 32, 5, 2); fill('#4b3831'); ink(CLAY, 0.9, 1); }); },
    // 坟堆边的青光飘得很高；金光铺满大地，青光慢慢落回去，人家开了灯
    mounds({ s, now, half }) { field(178, half); sides(190, 1.1, 0.5); const k = ramp(s, 1.6, 6); shine(214, 226, 180 * ramp(s, 1.2, 5), 0.75 * ramp(s, 1.2, 3)); for (const [x, y, z] of [[60, 206, 0.9], [128, 222, 1.1], [44, 246, 1.05]]) mound(x, y, z); [[60, 206], [128, 222], [44, 246], [96, 200]].forEach(([x, y], n) => wisp(lerp(x + 36 + Math.sin(now * 0.8 + n * 2) * 28, x, k), lerp(74 + n * 22 + Math.sin(now + n) * 8, y - 13, k), lerp(9, 4, k), now, lerp(1, 0.42, k), n % 2 ? -1 : 1)); for (const [x, y, z] of [[292, 200, 1], [356, 214, 1.1], [324, 250, 1.25]]) house(x, y, z, lerp(0.05, 1, ramp(s, 3.4, 6.4))); folk([[270, 238], [284, 258], [262, 268]], now, 5.4, LAMP, ramp(s, 4.4, 6.4)); sage(204, 220, 9, now); },
    // 切开的屋子：席子铺平、被子叠好，人静静歇着，青光从左边穿进来，绕过他，从右边出去，灯只晃了一下
    sleep({ s, now, half }) { field(230, half); sides(236, 1.2, 1); shape([[36, 124], [92, 58], [200, 52], [308, 58], [364, 124]], '#4a3f34', STRAW, 1, 1.5); for (let r = 0; r < 5; r++) for (let n = 0; n < 34; n++) { const u = (n + (r % 2) * 0.5) / 34, v = r / 5, w = lerp(112, 160, v), x = 200 - w + u * w * 2, y = 60 + v * 54; seg(x, y, x + (u - 0.5) * 9, y + 13, STRAW, 0.6, 1); } box(66, 118, 268, 122, '#3a2f33', CLAY, 1, 1.7); for (let y = 128; y < 238; y += 11) seg(75, y, 325, y + 0.8, CLAY, 0.18, 0.8); for (const x of [66, 326]) box(x, 118, 8, 122, '#5b4538', CLAY, 1, 1.2); for (const x of [66, 326]) box(x - 1, 146, 10, 46, '#0c1226', CLAY, 0.9, 1.1); seg(66, 240, 334, 240, CLAY, 1, 2.4); haze(286, 190, 90, 0.5); shape([[270, 238], [280, 206], [292, 206], [302, 238]], '#5b4a3c', GOLD, 1, 1.3); ell(286, 204, 17, 4.5); fill('#6b5644'); ink(GOLD, 1, 1.4); const X = lerp(20, 384, ramp(s, 0, 7.4)), Y = 152 - Math.sin(cl((X - 60) / 280) * Math.PI) * 14, near = Math.max(0, 1 - Math.abs(X - 286) / 60); at(286, 202, near * 0.5, () => flame(0, 0, 20, 10, now, 1)); mat(166, 226, 118); for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect(196 - 40 / 2 + m * 1.5, 225 - 7 - m * 7, 40 - m * 3, 7, 3); fill('#39466f'); ink(LAMP, 0.95, 1.2); } man(96, 222 + Math.sin(now * 1.4) * 0.8, 7.5, 0.95); wisp(X, Y, 11, now, 1); },
    // 几个人累了，在路边铺了席子歇着；金光走过来，绕开他们，留下一罐水，没有叫醒谁
    road({ s, now, half }) { field(170, half); sides(182, 1.1); g.beginPath(); g.moveTo(L, 206); g.quadraticCurveTo(200, 216, R, 206); g.lineTo(R, 252); g.quadraticCurveTo(200, 264, L, 252); g.closePath(); fill('#29283f'); ink(CLAY, 0.6, 1.2); tree(196, 206, 1.05, now); for (const [x, y] of [[150, 222], [214, 220], [180, 246]]) { mat(x + 18, y + 6, 58); for (let m = 0; m < 3; m++) { g.beginPath(); g.roundRect((x + 30) - 22 / 2 + m * 1.5, (y + 5) - 7 - m * 7, 22 - m * 3, 7, 3); fill('#39466f'); ink(LAMP, 0.95, 1.2); } man(x - 16, y + 5 + Math.sin(now * 1.3 + x) * 0.7, 7); } for (const [x, y] of [[252, 246], [270, 252]]) K.bale(x, y, 18, 14, 0.9); const f = (u) => [lerp(34, 344, u), 230 + Math.sin(cl((u - 0.12) / 0.76) * Math.PI) * 50], k = ramp(s, 0.3, 7), [x, y] = f(k); for (let n = 1; n < 20; n++) { const u = n / 20; if (u > k - 0.02) break; const [a, b] = f(u), [c, d] = f(u + 0.01), t = Math.atan2(d - b, c - a), e = n % 2 ? 5 : -5; K.foot(a - Math.sin(t) * e, b + Math.cos(t) * e, 0.9, t, 0.9); } const put = ramp(k, 0.4, 0.5), [jx, jy] = f(Math.min(k, 0.46)); pot(lerp(jx + 12, 140, put), lerp(jy + 6, 258, put), 30, 0.7, CLAY, '#4a7cc0'); sage(x, y, 8.5, now); },
    // 左边的青光、右边的金光，都有金光流到中间的村子
    both({ s, now, half }) { field(172, half); sides(184, 1.1); const k = ramp(s, 0.6, 5); shine(200, 232, 120 * ramp(s, 3, 7), 0.8 * ramp(s, 3, 6)); mound(48, 214, 1.05); mound(20, 250, 1.1); wisp(52, 184, 7, now, 0.85); wisp(26, 216, 6, now + 2, 0.7, -1); const up = ramp(s, 3, 7); for (const [x, y, z] of [[158, 212, 0.95], [214, 206, 1.05], [254, 222, 0.95]]) house(x, y, z, lerp(0.1, 1, up)); for (let n = 0; n < 13; n++) sprout(120 + n * 14, 262 + (n % 2) * 9, 22, lerp(0.3, 1, up)); folk([[146, 236], [172, 244], [200, 240], [230, 244], [262, 240]], now, 6.2); for (const [x0, y0] of [[60, 188], [342, 192]]) for (let n = 0; n < 15; n++) { const u = (n / 15 + now * 0.09) % 1; if (u > k) continue; const X = lerp(x0, x0 < 200 ? 176 : 230, u), Y = lerp(y0, 240, u) - Math.sin(u * Math.PI) * 12 + Math.sin(n * 2.3) * 5; light(X, Y, 3 + (n % 3) * 0.6, GOLD, 0.95 * Math.sin(Math.PI * Math.min(1, u * 1.06 + 0.04))); } sage(350, 196, 9.5, now); },
  };
};

export const createFilm = (g, opts) => makeFilm(g, { beats: BEATS, start: START, sets }, opts);
