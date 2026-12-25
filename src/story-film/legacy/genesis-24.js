// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《创世记》第 24 章故事版的画面：老仆人起誓、十匹骆驼、井边的祷告、利百加打水、金环和手镯、拉班家、他从头讲起、「我去」、傍晚田里相见。
// 光的说法照第 17 章：亚伯拉罕 金带两道光圈，以撒 蓝白带两道光圈，撒拉 淡粉（这一章她已经去世，只剩一圈）；
// 利百加 淡粉（REBEKAH，和第 27–29 章同一个值），老仆人 淡土黄（SERVANT，全书只有他用），拉班 橙（LABAN），彼土利 陶色，利百加的母亲 藕紫，使女 小的灰绿。
// 方向照第 12 章：迦南在左边（西南），拿鹤的城在右边；去的时候往右走，回来往左走。面纱、衣服都是不缝的长布。
// 第 25、26 章也用的布景在 haran(K)：骆驼（站、跪、低头喝水、驮人）、石头砌的井、水瓶、土路、泥砖屋里、油灯、金银器。
import { GOLD, L, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from '../kit.js';
import { WOODC } from '../genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { house12 } from './genesis-12.js';
import { ISAAC } from './genesis-17.js';
import { plain } from './genesis-18.js';

export const REBEKAH = '250,206,218', SERVANT = '224,208,176', LABAN = '246,158,84', STONE = '206,196,190', SILVER = '232,240,255';
const MOTHER = '186,166,236', BETHUEL = '214,150,112', MAID = '176,206,196', HAIR = '236,206,156';
const RND = (() => { const q = seeded(2424); return Array.from({ length: 700 }, q); })();
// 骆驼的脖子和头：站着抬起来；喝水时伸下去
const NECK0 = [[17, -42], [34, -34, 36, -47], [38, -60, 44, -68], [50, -72, 60, -65], [63, -60, 56, -59], [48, -59, 46, -52], [44, -28, 20, -26]], NECK1 = [[17, -43], [34, -47, 43, -32], [47, -22, 54, -24], [63, -24, 71, -10], [69, -4, 62, -8], [55, -16, 49, -12], [36, -10, 20, -26]];
const neck = (d) => NECK0.map((q, n) => q.map((v, m) => lerp(v, NECK1[n][m], d))), HUMP = [[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [20, -46, 26, -38], [29, -28, 20, -25], [0, -22, -20, -27], [-32, -30, -28, -40]];

export function haran(K) {
  const H = house12(K), A = plain(K), { g, at, ell, fill, hills, ink, path, ring, seg, sky } = K, { air, garden, ground, haze, shape, see, who } = A;
  const rebekah = (x, y, now, a = 1, r = 6) => who(REBEKAH, x, y, now, a, r, 1), servant = (x, y, now, a = 1, r = 6) => who(SERVANT, x, y, now, a, r, 1), laban = (x, y, now, a = 1, r = 6) => who(LABAN, x, y, now, a, r, 1);
  /** 粗毛口袋：驮在骆驼上的货，绳子捆口 */
  const sack = (x, y, w, h) => { shape([[x - w * 0.42, y], [x - w * 0.62, y - h * 0.5, x - w * 0.3, y - h * 0.82], [x - w * 0.1, y - h * 0.86], [x - w * 0.2, y - h * 1.08], [x + w * 0.2, y - h * 1.08], [x + w * 0.1, y - h * 0.86], [x + w * 0.3, y - h * 0.82], [x + w * 0.62, y - h * 0.5, x + w * 0.42, y], [x, y + h * 0.1, x - w * 0.42, y]]); g.closePath(); fill('#7a5240'); ink('240,206,160', 1, 1.1); seg(x - w * 0.14, y - h * 0.86, x + w * 0.14, y - h * 0.86, GOLD, 1, 1.6); for (const q of [0.28, 0.5]) { shape([[x - w * 0.48, y - h * q], [x, y - h * (q - 0.12), x + w * 0.48, y - h * q]]); ink('214,120,90', 0.8, 1.1); } };
  /** 骆驼。dir 1 朝右；kneel 跪下几成；drink 低头几成；load 驮不驮货；cloth 背上铺鞍毯；t 走路 */
  const camel = (x, y, k, { t = 0, dir = 1, kneel = 0, drink = 0, load = 0, cloth = 0, c = '#6a5238' } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); const d = 21 * kneel; for (const [lx, ph, far] of [[-15, 2.4, 1], [15, 3.4, 1], [-21, 0, 0], [21, 0.9, 0]]) { const w = t ? Math.sin(t + ph) * 5 : 0, P = [[lx, -29 + d], [lx + w * 0.4 + 15 * kneel, lerp(-15, -3, kneel)], [lx + w - 4 * kneel, 0]]; path(P); ink(HAIR, far ? 0.75 : 1, 4); path(P); ink(far ? '84,64,44' : '106,82,56', 1, 2); }
    g.translate(0, d); shape(neck(drink)); g.closePath(); fill(c); ink(HAIR, 1, 1.4); shape(HUMP); g.closePath(); fill(c); ink(HAIR, 1, 1.4); seg(-28, -38, -33, -22, HAIR, 1, 1.4); ell(lerp(51, 57, drink), lerp(-65, -19, drink), 1.2, 1.2); fill('#0a1022'); { const ex = lerp(45, 50, drink), ey = lerp(-68, -24, drink); shape([[ex, ey], [ex - 5, ey - 5, ex - 1, ey - 6], [ex + 3, ey - 4, ex + 3, ey]]); ink(HAIR, 1, 1.2); } ell(lerp(51, 57, drink), lerp(-65, -19, drink), 1.2, 1.2); fill('#0a1022');
    if (load) { sack(-9, -31, 17, 20); sack(9, -29, 16, 19); } if (cloth) { shape([[-19, -47], [0, -54, 18, -47], [20, -38, 18, -29], [0, -25, -18, -29], [-21, -38, -19, -47]]); g.closePath(); fill('#7a3a34'); ink('240,196,130', 1, 1.3); for (let q = -15; q <= 15; q += 5) seg(q, -28, q, -22, '240,196,130', 0.9, 1); for (const q of [-42, -36]) { shape([[-19, q], [0, q - 4, 19, q]]); ink(GOLD, 0.8, 1); } }
  });
  /** 井：一圈粗石头砌的井口，(x, y) 井口前沿。water 水面多亮，k 砌好几成 */
  const well = (x, y, z, now, { water = 0.8, k = 1 } = {}) => at(x, y, 0, () => { g.scale(z, z); const S = (n) => { const a = (n / 16) * TAU + 0.1; return [Math.cos(a) * 34, -13 + Math.sin(a) * 11]; };
    for (let n = 0; n < 16; n++) { const [a, b] = S(n); if (b < -13 && n / 16 < k) { ell(a, b - 3, 7.4, 4.6); fill('#4c465c'); ink(STONE, 0.9, 1.1); } } ell(0, -13, 29, 8.4); fill('#080c18'); if (water > 0.01) { ell(0, -11, 23, 5.6); fill(`rgba(70,130,200,${0.75 * water})`); for (const e of [-9, 3]) seg(e, -11 + e * 0.1, e + 9 + Math.sin(now * 1.4 + e) * 2, -11 + e * 0.1, SILVER, 0.8 * water, 1); }
    for (let n = 0; n < 16; n++) { const [a, b] = S(n); if (b >= -13 && n / 16 < k) { shape([[a - 7, b + 9], [a - 8.4, b - 3, a - 2, b - 4.6], [a + 7.6, b - 5, a + 7.6, b + 3], [a + 7, b + 10, a - 7, b + 9]]); g.closePath(); fill(n % 2 ? '#544d62' : '#474157'); ink(STONE, 1, 1.2); } } });
  /** 水瓶，底在 (x, y)，一只把手 */
  const pitcher = (x, y, h, rot = 0) => at(x, y, rot, () => { shape([[-h * 0.15, -h], [-h * 0.1, -h * 0.84, -h * 0.12, -h * 0.76], [-h * 0.44, -h * 0.62, -h * 0.34, -h * 0.28], [-h * 0.24, 0, 0, 0], [h * 0.24, 0, h * 0.34, -h * 0.28], [h * 0.44, -h * 0.62, h * 0.12, -h * 0.76], [h * 0.1, -h * 0.84, h * 0.15, -h]]); g.closePath(); fill('#8a5638'); ink('250,206,156', 1, 1.3); ell(0, -h, h * 0.16, h * 0.045); fill('#2a1a16'); ink('250,206,156', 1, 1); shape([[h * 0.12, -h * 0.9], [h * 0.42, -h * 0.94, h * 0.33, -h * 0.56]]); ink('250,206,156', 1, Math.max(1.2, h * 0.05)); for (const q of [0.56, 0.48]) { shape([[-h * 0.36, -h * q], [0, -h * (q - 0.07), h * 0.36, -h * q]]); ink('244,226,190', 0.7, 0.9); } });
  /** 一股水，从 (x0, y0) 落到 (x1, y1) */
  const pour = (x0, y0, x1, y1, w, now, a = 1) => see(a, () => { const P = [[x0, y0], [x1, y0 + (y1 - y0) * 0.15, x1, y1]]; shape(P); ink('112,176,236', 1, w); shape(P); ink(SILVER, 0.9, Math.max(0.9, w * 0.3)); for (let n = 0; n < 5; n++) { const t = (now * 1.1 + n / 5) % 1; ell(x1 + (n - 2) * w * 1.1 * t, y1 - Math.sin(Math.PI * t) * w * 1.6, 1.3, 1.3); fill(`rgba(${SILVER},${0.9 * (1 - t)})`); } });
  /** 泥砖屋里：墙、椽子、地；lit 油灯多亮，lx ly 灯在哪 */
  const indoors = (now, { floor = 212, lit = 1, lx = 200, ly = 150, c = '#33272a' } = {}) => { g.fillStyle = c; g.fillRect(L - 300, -500, R - L + 600, 1300); for (let y = -90, r = 0; y < floor; y += 13, r++) { seg(L, y, R, y, CLAY, 0.13, 0.7); for (let x = L + (r % 2) * 15; x < R; x += 30) seg(x, y, x, y + 13, CLAY, 0.11, 0.7); } g.beginPath(); g.rect(L - 300, 18, R - L + 600, 9); fill('#4a3424'); ink(WOODC, 0.9, 1.1); for (let x = L; x < R; x += 34) { ell(x + 6, 32, 6, 5.4); fill('#5a3f28'); ink(WOODC, 1, 1.1); ell(x + 6, 32, 2.6, 2.4); ink(WOODC, 0.6, 0.7); } ground(floor, '#3a2b26', 0.55); if (lit > 0.01) haze(lx, ly, 260, 170, 1.05 * lit, '255,196,116'); };
  /** 油灯：捏出一个尖口的小陶碟 */
  const lamp = (x, y, z, now, a = 1) => { haze(x + 10 * z, y - 10 * z, 60 * z, 46 * z, 1.1 * a, '255,206,132'); at(x, y, 0, () => { g.scale(z, z); shape([[-13, -7], [-9, 1, 0, 1], [9, 1, 16, -7], [2, -4, -13, -7]]); g.closePath(); fill('#8a5638'); ink('250,206,156', 1, 1.2); if (a > 0.02) { const w = Math.sin(now * 7) * 0.8; shape([[12, -7], [9, -13, 13 + w, -21 * a - 2], [18, -13, 16, -7]]); g.closePath(); fill('#ffd98a'); } }); };
  const nose = (x, y, r, a = 1, c = '255,214,120') => see(a, () => { for (const [cc, w] of [['150,104,40', 0.34], [c, 0.2]]) { g.beginPath(); g.arc(x, y, r, -1.2, TAU - 1.75); ink(cc, 1, r * w); } for (const q of [0.9, 1.57, 2.24]) { ell(x + Math.cos(q) * r * 1.22, y + Math.sin(q) * r * 1.22, r * 0.13, r * 0.13); fill(`rgb(${c})`); } });
  /** 手镯：没接口的粗环，斜着看，两头有结 */
  const bangle = (x, y, r, a = 1, c = '255,214,120') => see(a, () => { for (const [cc, w] of [['150,104,40', 0.36], [c, 0.22]]) { ell(x, y, r, r * 0.62, -0.12, -1.25, TAU - 1.85); ink(cc, 1, r * w); } if (r > 12) { ell(x - r * 0.03, y - r * 0.05, r * 1.02, r * 0.63, -0.12, 0.4, 2.8); ink('255,246,214', 0.95, r * 0.05); for (const t of [-0.92, -0.78, -2.18, -2.32]) { const X = x + Math.cos(t) * r, Y = y + Math.sin(t) * r * 0.62; seg(X - Math.cos(t) * r * 0.1, Y - Math.sin(t) * r * 0.1, X + Math.cos(t) * r * 0.1, Y + Math.sin(t) * r * 0.1, '110,70,24', 1, 1.6); } } for (const t of [-1.25, -1.85]) { ell(x + Math.cos(t) * r, y + Math.sin(t) * r * 0.62, r * 0.17, r * 0.15); fill(`rgb(${c})`); } });
  /** 草料堆 */
  const straw = (x, y, w) => { shape([[x - w, y], [x - w * 0.7, y - w * 0.62, x, y - w * 0.66], [x + w * 0.74, y - w * 0.6, x + w, y]]); g.closePath(); fill('#8a6e3a'); ink('246,220,150', 1, 1.2); for (let n = 0; n < w * 1.2; n++) { const u = RND[n] * 2 - 1, v = RND[n + 200] * (1 - u * u) * 0.58; seg(x + u * w * 0.9, y - v * w, x + u * w * 0.9 + (RND[n + 300] - 0.5) * 14, y - v * w - 4 + RND[n + 400] * 8, '246,220,150', 0.65, 0.9); } };
  /** 折好的长布 */
  const folded = (x, y, w, c, line = '240,220,196') => { for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(x - w / 2, y - 6 - n * 6, w - n * 2, 6.4, 3); fill(c); ink(line, 1, 1); } for (let q = -0.38; q < 0.45; q += 0.13) seg(x + q * w, y - 0.6, x + q * w, y + 4, line, 0.8, 0.9); };
  /** 金银的瓶（kind 0）和碗（kind 1） */
  const vessel = (x, y, h, c, dark, kind = 0) => { if (kind) shape([[x - h * 0.6, y - h * 0.5], [x - h * 0.5, y, x - h * 0.16, y], [x + h * 0.16, y], [x + h * 0.5, y, x + h * 0.6, y - h * 0.5]]); else shape([[x - h * 0.2, y - h], [x - h * 0.08, y - h * 0.78, x - h * 0.12, y - h * 0.7], [x - h * 0.46, y - h * 0.4, x - h * 0.18, y], [x + h * 0.18, y], [x + h * 0.46, y - h * 0.4, x + h * 0.12, y - h * 0.7], [x + h * 0.08, y - h * 0.78, x + h * 0.2, y - h]]); g.closePath(); fill(dark); ink(c, 1, 1.4); ell(x, y - h * (kind ? 0.5 : 1), h * (kind ? 0.6 : 0.2), h * (kind ? 0.13 : 0.05)); fill('#2a2230'); ink(c, 1, 1.2); seg(x - h * 0.2, y - h * 0.42, x - h * 0.14, y - h * 0.12, '255,255,255', 0.75, 1.2); };
  /** 一条走出来的土路。P 折点，w0 起点宽，w1 终点宽；回传沿路走的函数 */
  const road = (P, w0, w1, c = '#5c4a3a') => { const F = H.along(P), N = 30, l = [], r = []; for (let n = 0; n <= N; n++) { const u = n / N, a = F(Math.max(0, u - 0.06)), b = F(Math.min(1, u + 0.06)), x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, w = lerp(w0, w1, u), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; l.push([x - ((b[1] - a[1]) / d) * w, y + ((b[0] - a[0]) / d) * w]); r.push([x + ((b[1] - a[1]) / d) * w, y - ((b[0] - a[0]) / d) * w]); } path([...l, ...r.reverse()]); g.closePath(); fill(c); path(l); ink(CLAY, 0.8, 1.1); path(r); ink(CLAY, 0.8, 1.1); return F; };
  /** 俯伏：光贴着地，下面一片压扁的亮，头上一道低低的弧 */
  const prone = (x, y, now, k, c, r = 7) => { haze(x, y + r * 0.6 * k, r * 9, r * lerp(5, 2.4, k), 1.1, c); K.light(x, y + 3 * k, r * (1 - 0.1 * k), c, 1); };
  /** 光朝着 dir 说出去的弧 */
  /** 说话：一把小光点往那边飘，不画弧 */
  const say = (x, y, now, c, a, dir = 0, reach = 56) => { if (a > 0.01) for (let m = 0; m < 11; m++) { const q = (now * 0.3 + m * 0.618) % 1, t = dir + (((m * 0.755) % 1) - 0.5) * 2 * 0.42, d = 14 + q * reach, r = 2.1 - q * 0.6; ell(x + Math.cos(t) * d, y + Math.sin(t) * d, r, r); fill(`rgba(${c},${0.95 * Math.min(1, a) * Math.sin(Math.PI * q)})`); } };
  /** 拿鹤城外的野地 */
  const plainOf = (now, { day = 0.3, y = 170, soil = '#373338', city = 1, cx = 330, z = 0.62, night = 0 } = {}) => { if (night) sky(1); else air(day, y + 40); hills(y, L, R, 0.6); ground(y, soil, 0.6); garden(y, 292 - y, 1, now, (x, u) => u > 0.1 && x > -30 && x < 430, 0.5); if (city) H.town(cx, y + 14, z); };
  return { ...H, ...A, bangle, camel, city: H.town, folded, indoors, laban, lamp, nose, pitcher, plainOf, pour, prone, rebekah, road, sack, say, servant, straw, vessel, well };
}

export const BEATS = [
  { at: '在一切事上都赐福给他', set: 'old', dur: 7, p: { on: 1 } },
  { at: '请把你的手放在', set: 'oath', dur: 6.5, p: { on: 1 } },
  { at: '他不要迦南人的女儿', set: 'far', dur: 7.5, p: { on: 1 } },
  { at: '不可带我的儿子回那里去', set: 'back', dur: 7.5, p: { on: 1 } },
  { at: '会差使者', set: 'angel', dur: 7.5, p: { on: 1 } },
  { at: '仆人牵了十匹骆驼', set: 'ten', dur: 8, p: { on: 1 } },
  { at: '在城外的水井旁边跪下', set: 'well', dur: 7, p: { on: 1 } },
  { at: '求你让我今天遇得顺利', set: 'pray', dur: 7, p: { on: 1 } },
  { at: '他求一个记号', set: 'sign', dur: 7.5, p: { on: 1 } },
  { at: '肩上扛着水瓶。她是', set: 'come', dur: 7.5, p: { on: 1 } },
  { at: '打满了水瓶，又上来', set: 'down', dur: 8, p: { on: 1 } },
  { at: '赶紧把水瓶放低', set: 'sip', dur: 7, p: { on: 1 } },
  { at: '倒进水槽', set: 'trough', dur: 8, p: { on: 1 } },
  { at: '一声不响', set: 'watch', dur: 7.5, p: { on: 1 } },
  { at: '一只金鼻环', set: 'gold', dur: 7, p: { on: 1 } },
  { at: '我是彼土利的女儿', set: 'kin', dur: 8, p: { on: 1 } },
  { at: '是应当称颂的', set: 'praise', dur: 7.5, p: { on: 1 } },
  { at: '为什么站在外面', set: 'laban', dur: 7.5, p: { on: 1 } },
  { at: '卸下骆驼身上的东西', set: 'yard', dur: 7.5, p: { on: 1 } },
  { at: '饭摆在那人面前', set: 'meal', dur: 7, p: { on: 1 } },
  { at: '他说，他是亚伯拉罕的仆人', set: 'tell', dur: 8, p: { on: 1 } },
  { at: '他又讲到井边的事', set: 'shade', dur: 7.5, p: { on: 1 } },
  { at: '该往右走还是往左走', set: 'fork', dur: 7, p: { on: 1 } },
  { at: '这事出于耶和华', set: 'yes', dur: 7.5, p: { on: 1 } },
  { at: '银器、金器和衣服', set: 'gifts', dur: 7.5, p: { on: 1 } },
  { at: '或者十天', set: 'delay', dur: 7.5, p: { on: 1 } },
  { at: '你跟这个人去吗', set: 'go', dur: 7, p: { on: 1 } },
  { at: '千千万万人', set: 'many', dur: 7.5, p: { on: 1 } },
  { at: '和奶妈、使女们骑上骆驼', set: 'leave', dur: 8, p: { on: 1 } },
  { at: '在田野里默想', set: 'field', dur: 8, p: { on: 1 } },
  { at: '从骆驼上下来', set: 'meet', dur: 8, p: { on: 1 } },
  { at: '拿面纱把自己蒙上', set: 'veil', dur: 7, p: { on: 1 } },
  { at: '领进他母亲撒拉的帐棚', set: 'tent', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, hills, ink, light, path, ring, seg, sky } = K;
  const A = haran(K), { abe, air, along, bangle, bend, bowl, cake, camel, camp, city, donkey, fire, folded, folk, garden, glory, ground, haze, house, indoors, isaac, laban, lamp, longTent, nose, ox, pitcher, plainOf, plant, pour, prone, rebekah, river, road, sack, say, see, servant, shape, sheep, steps, straw, sun, tent, trail, vessel, village, well, who } = A;
  const maid = (x, y, a = 1, r = 3.4) => light(x, y, r, MAID, a), /** 从天上到他身上的光：散开的光点，慢慢落 */ beam = (x, y, w, a, top = 40, now = 0) => { if (a > 0.01) for (let n = 0; n < 34; n++) { const q = (now * 0.09 + RND[n + 40]) % 1; ell(x + (RND[n + 90] - 0.5) * w * lerp(1.7, 0.7, q), lerp(top, y - 6, q), 1.6, 2); fill(`rgba(255,240,204,${0.85 * a * Math.sin(Math.PI * q)})`); } };
  const walkway = (x0, y0, x1, y1, k, c, gap = 11) => { const st = [], N = Math.max(2, Math.floor(Math.hypot(x1 - x0, y1 - y0) / gap)); for (let n = 0; n < N; n++) st.push([lerp(x0, x1, n / N), lerp(y0, y1, n / N)]); steps(st, k, c, 0.85); };
  /** 十匹骆驼在井的左边，两排 */
  const TEN = [[-34, 208], [6, 206], [46, 208], [86, 206], [126, 209], [-58, 242], [-16, 244], [26, 242], [68, 245], [110, 243]];
  const mat = (x0, x1, y0, y1, c, line, stripe) => { const w = x1 - x0, m = (x0 + x1) / 2; shape([[x0, y0], [m, y0 - 6, x1, y0]]); g.lineTo(x1 + w * 0.1, y1); g.quadraticCurveTo(m, y1 + 8, x0 - w * 0.1, y1); g.closePath(); fill(c); ink(line, 1, 1.5); if (stripe) for (let n = 1; n < 6; n++) { const u = n / 6; shape([[lerp(x0, x0 - w * 0.1, u), lerp(y0, y1, u)], [m, lerp(y0 - 6, y1 + 8, u), lerp(x1, x1 + w * 0.1, u), lerp(y0, y1, u)]]); ink(n % 2 ? stripe : GOLD, 0.5, 1.3); } };

  return {
    old({ now, p }) {
      // 傍晚，长帐前坐着老了的他；羊群、牛、骆驼、驴从两边一样样走进来，围满营地
      const k = p.on, E = (d) => (1 - ease(cl(k * 1.9 - d))) * 210, go = (d) => (E(d) > 3 ? now * 5 : 0); camp(now, { day: 0.34, y: 160 }); haze(200, 190, 260 * k, 70 * k, 0.55 * k); sun(56, 118, 12, now, 0.9); longTent(200, 208, 210, { door: 0 });
      for (const [x, y] of [[316, 196], [342, 206], [366, 196], [324, 218], [352, 222], [392, 212], [450, 226]]) sheep(x + E(0), y, 0.62, go(0), 1); ox(66 - E(0.2), 212, 0.56, go(0.2)); ox(20 - E(0.2), 232, 0.6, go(0.2)); donkey(334 + E(0.5), 256, 0.54, go(0.5), 0, -1); donkey(290 + E(0.5), 264, 0.54, go(0.5), 0, -1); camel(60 - E(0.7), 274, 0.6, { t: go(0.7) }); camel(116 - E(0.7), 272, 0.6, { t: go(0.7) }); for (let n = 0; n < 5; n++) folk(236 + n * 13, 226 + (n % 2) * 7, now, k, 3); abe(200, 234, now, 1, 8);
    },
    oath({ now, p }) {
      // 夜里火堆旁：老仆人的光走到主人跟前，伏低，挨到他下面；一片光把两个人合在一起
      const k = p.on, m = ease(cl(k * 1.6)), o = ease(cl(k * 2.2 - 1.2)); camp(now, { night: 1, y: 164, soil: '#292b35', bright: 0.35 }); longTent(84, 206, 160, { door: 0.3 }); fire(318, 246, 0.95, now); walkway(292, 262, 226, 260, m, SERVANT); haze(200, 236, 90 * o, 50 * o, o); abe(196, 218, now, 1, 9.6); servant(lerp(292, 208, m), lerp(236, 249, m), now, 1, lerp(7.4, 6.8, m)); haze(201, 270, 96 * o, 30 * o, 0.6 * o, '255,232,176');
    },
    far({ now, p }) {
      // 高处看下去：左下是他的帐篷，旁边都是迦南人的村子；路从村子边上绕过去，一直往右上，到两条大河中间的城
      const k = ease(p.on); air(0.3, 130); hills(112, L, R, 0.7); g.fillStyle = '#333a3c'; g.fillRect(L - 300, 112, R - L + 600, 700); seg(L, 112, R, 112, PALE, 0.6, 1); river(bend([[232, 112, 2], [250, 128, 4], [236, 146, 6], [262, 164, 9], [380, 188, 13], [620, 214, 20]], 6), now); river(bend([[340, 112, 2], [352, 122, 4], [420, 136, 6], [560, 150, 10], [800, 168, 14]], 6), now); city(322, 148, 0.34, 1, 0.4 + 0.6 * k);
      for (const [x, y, s] of [[46, 214, 3], [138, 236, 60], [22, 268, 110], [176, 274, 150], [-90, 230, 200], [-160, 266, 240]]) { village(x, y, 0.86, 4, s, 0.9); for (const e of [-14, 0, 14]) light(x + e, y + 8, 2.2, '232,136,92', 0.9); } for (const [x, y, z] of [[230, 226, 0.5], [300, 236, 0.6], [370, 224, 0.55], [340, 270, 0.7], [470, 240, 0.7]]) plant('round', x, y, z, now, x);
      const F = along([[92, 252], [100, 226], [92, 200], [130, 186], [190, 200], [222, 186], [276, 178], [300, 154]]); trail(F, 1, CLAY, 0.45, 60, 1.1); trail(F, k, GOLD, 1, 60, 1.9); const [x, y] = F(k); haze(x, y, 26, 20, 1); tent(84, 256, 0.8); abe(108, 262, now, 1, 5.4); isaac(128, 262, now, 1, 3.8);
    },
    back({ now, p }) {
      // 路口：以撒的光顺着路往外走了几步；主人拦在前面，他又走回帐前。地上留着去了又回来的脚印
      const k = p.on, u = k < 0.42 ? ease(k / 0.42) : 1 - ease(cl((k - 0.5) / 0.45)), x = lerp(136, 244, u), home = cl((k - 0.5) / 0.45), s = ease(cl(k * 3 - 1)); camp(now, { day: 0.26, y: 164, far: 0, soil: '#30343a' }); road([[820, 168], [560, 170], [430, 180], [340, 200], [230, 236], [60, 262], [-420, 300]], 3, 20); city(434, 176, 0.24, 1, 0.8); longTent(84, 214, 160, { door: 0.35 }); walkway(140, 252, 244, 232, k < 0.42 ? u : 1, ISAAC); if (home > 0) walkway(248, 246, 146, 266, ease(home), ISAAC);
      seg(272, 196, 264, 250, '255,226,158', s, 3); /* 一根手杖横在路上 */ abe(lerp(206, 292, s), lerp(206, 224, s), now, 1, 7.6); servant(330, 238, now, 1, 6.4); isaac(x, lerp(246, 222, u), now, 1, 6);
    },
    angel({ now, p }) {
      // 夜路弯弯地通到天边；一团光走在最前面，走过的一段路跟着亮；老仆人在后面跟
      const k = ease(p.on); sky(1); hills(160, L, R, 0.8); ground(160, '#262a34', 0.6); garden(160, 130, 1, now, (x) => x > 90 && x < 310, 0.4); const F = road([[214, 164], [236, 173], [222, 184], [164, 198], [176, 216], [250, 236], [238, 262], [176, 292]], 2, 26, '#3a3438'), u = lerp(0.72, 0.16, k); for (let n = 0; n < 40; n++) { const v = lerp(u, 1.05, n / 40); if (v > 1) continue; const [x, y] = F(v), z = lerp(0.25, 1, v); haze(x, y, 40 * z, 13 * z, 0.4); } const [x, y] = F(u), z = lerp(0.42, 1, u); glory(x, y - 26 * z, 1, now, 50 * z); haze(x, y - 4 * z, 60 * z, 20 * z, 1); const [a, b] = F(lerp(0.96, 0.72, k)); camel(a + 40, b + 10, 0.62, { t: k < 0.98 ? now * 4 : 0, dir: -1, load: 1 }); servant(a - 6, b - 8, now, 1, 7.4);
    },
    ten({ now, p }) {
      // 十匹骆驼排成一长串往右走，都驮着货；老仆人在最前面；城在右边越来越近，城外有河
      const k = ease(p.on), go = k < 0.985 ? now * 4.6 : 0, X = lerp(-150, 0, k); air(0.6, 190); sun(92, 60, 13, now); g.save(); g.translate(lerp(60, 0, k), 0); hills(152, L - 100, R + 100, 0.7); city(344, 176, 0.7); g.restore(); ground(158, '#4a4038', 0.5); g.save(); g.translate(lerp(60, 0, k), 0); city(344, 176, 0.7); g.restore(); river(bend([[210, 162, 3], [230, 176, 6], [420, 194, 10], [700, 208, 16]], 6), now); road([[-420, 262], [60, 250], [260, 246], [560, 226], [820, 210]], 13, 13);
      for (let n = 0; n < 10; n++) camel(X + 290 - n * 30, 240 + (n % 2) * 24, 0.5, { t: go && go + n * 1.3, load: 1 }); for (const [x, y] of [[24, 224], [98, 222], [180, 220]]) folk(X + x, y, now, 1, 3.4); servant(X + 336, 238, now, 1, 7.2);
    },
    well({ now, p }) {
      // 太阳落下去；城门外一口井，女子们扛着瓶子从城里出来；十匹骆驼一匹一匹跪下
      const k = p.on; air(lerp(0.62, 0.36, k), 210); haze(20, 168, 300, 60, 0.9, '255,150,90'); sun(40, lerp(112, 140, ease(k)), 13, now); hills(170, L, R, 1); ground(170, '#373338', 0.6); garden(170, 30, 1, now, (x) => x > 200, 0.5); city(326, 184, 0.66); road([[326, 184], [318, 204], [272, 224], [226, 246]], 7, 12); TEN.forEach(([x, y], n) => camel(x, y, 0.42, { kneel: ease(cl(k * 2.6 - n * 0.16)), load: 1 })); well(222, 258, 0.95, now); for (let n = 0; n < 4; n++) { const u = cl(k * 0.7 + 0.12 * n - 0.05), x = lerp(324, 262, u), y = lerp(196, 232, u); maid(x, y, 1, 3); pitcher(x + 5, y + 1, 11); } servant(168, 252, now, 1, 6.8);
    },
    pray({ now, p }) {
      // 天色暗了，井边只有他：光伏低，祷告一圈圈往上；上面慢慢亮起来
      const k = p.on; plainOf(now, { night: 1, cx: 352, z: 0.42, soil: '#2b2b36' }); glory(200, 10, ease(cl(k * 1.4 - 0.2)), now, 78); beam(182, 236, 80, ease(cl(k * 2 - 1)), 60, now); for (const [x, y] of [[20, 224], [62, 246], [106, 226]]) camel(x, y, 0.5, { kneel: 1, load: 1 }); well(268, 262, 1.25, now); prone(182, 246, now, ease(cl(k * 2)), SERVANT, 7.6); say(182, 238, now, SERVANT, 1, -Math.PI / 2, 120);
    },
    sign({ now, p }) {
      // 他在井边想着的事，浮在上面的一团亮里：水瓶斜下来，水给人喝；同一只瓶子的水，又给骆驼喝；然后两点光（淡粉、蓝白）挨到一起
      const k = p.on, a = ease(cl(k * 3)), b = ease(cl(k * 3 - 1)), c = ease(cl(k * 3 - 2)); plainOf(now, { night: 1, city: 0, y: 196, soil: '#2b2b36' }); haze(200, 100, 250, 110, 0.95, '150,176,226'); for (const [x, y, r] of [[178, 206, 6], [170, 220, 4], [164, 230, 2.6]]) { ell(x, y, r * 1.7, r); fill('rgba(150,176,226,0.4)'); }
      see(a, () => { at(66, 72, 1.15, () => { g.scale(-1, 1); pitcher(0, 20, 46); }); pour(98, 78, 102, 126, 4.4, now); bowl(102, 140, 34, '#4a86c4'); servant(66, 132, now, 1, 5); }); see(b, () => { at(186, 66, 1.15, () => { g.scale(-1, 1); pitcher(0, 20, 46); }); pour(218, 72, 222, 118, 4.4, now); shape([[196, 118], [250, 118], [246, 134], [200, 134]]); g.closePath(); fill('#4c465c'); ink(STONE, 1, 1.2); ell(223, 118, 27, 4); fill('#4a86c4'); camel(286, 142, 0.82, { dir: -1, drink: 1 }); }); see(c, () => { haze(342, 84, 44, 40, 1.2, '255,236,210'); rebekah(332, 86, now, 1, 6.4); isaac(356, 86, now, 1, 5.6); });
      well(250, 272, 1.05, now); servant(152, 250, now, 1, 7.4);
    },
    come({ now, p }) {
      // 城门里走出一点淡粉的光，肩上扛着水瓶，往井边来；别的女子在后面。他祷告的弧线还没散
      const k = ease(p.on); air(0.26, 200); haze(60, 176, 260, 50, 0.8, '255,150,90'); hills(170, L, R, 0.6); ground(174, '#373338', 0.6); garden(174, 118, 1, now, (x, u) => u > 0.1 && x > -30 && x < 430, 0.5); city(298, 208, 1.02); road([[298, 210], [290, 226], [230, 250], [150, 262]], 11, 16); for (const d of [0.3, 0.42]) { const u = cl(k * 0.7 - d), x = lerp(300, 200, u), y = lerp(204, 246, u); maid(x, y, cl(u * 8), 3.2); see(cl(u * 8), () => pitcher(x + 5, y + 1, 12)); }
      well(104, 270, 1.1, now); servant(48, 246, now, 1, 7.2); say(48, 238, now, SERVANT, 1 - 0.8 * k, -Math.PI / 2, 64); const x = lerp(298, 186, k), y = lerp(204, 246, k), z = lerp(0.7, 1.2, k); walkway(300, 218, 186, 258, k, REBEKAH); rebekah(x, y, now, 1, 7 * z); pitcher(x + 10 * z, y - 3 * z, 27 * z, 0.18);
    },
    down({ now, p }) {
      // 切开地面看：石阶一级级通到下面的泉水。她下去，瓶子浸到水里，满了，再上来
      const k = p.on, u = k < 0.42 ? ease(k / 0.42) : k < 0.56 ? 1 : 1 - ease((k - 0.56) / 0.44), full = cl((k - 0.42) / 0.14), low = u > 0.98; sky(0.9); hills(120, L, R, 0.6); city(366, 124, 0.3); g.fillStyle = '#3a302f'; g.fillRect(L - 300, 120, R - L + 600, 700); seg(L, 120, R, 120, CLAY, 1, 1.5); for (let n = 0; n < 60; n++) { ell(L + RND[n] * (R - L), 134 + RND[n + 60] * 150, 5 + RND[n + 120] * 8, 3 + RND[n + 180] * 3); ink(CLAY, 0.24, 0.9); }
      const S = [], N = 9; for (let n = 0; n < N; n++) S.push([316 - n * 19, 120 + n * 14], [297 - n * 19, 120 + n * 14]); path([[316, 120], ...S, [145, 246], [40, 246], [40, 170], [60, 120]]); g.closePath(); fill('#0f1424'); shape([[60, 120], [44, 136, 50, 158], [30, 176, 42, 200], [30, 226, 40, 262]]); ink(STONE, 0.9, 1.5); for (const [a, b, c] of [[44, 140, 9], [40, 164, 11], [36, 190, 12], [35, 216, 11]]) { ell(a, b, c, c * 0.8); fill('#4c465c'); ink(STONE, 0.9, 1.1); } for (let n = 0; n < N; n++) { g.beginPath(); g.roundRect(296 - n * 19 - RND[n] * 3, 120 + n * 14 - RND[n + 9] * 1.6, 21 + RND[n + 20] * 5, 15, 4); fill(n % 2 ? '#5a5268' : '#4c465c'); ink(STONE, 1, 1.2); } g.fillStyle = '#24508c'; g.fillRect(40, 236, 106, 26); for (let n = 0; n < 4; n++) { const y = 237 + n * 6; seg(44 + n * 5, y, 138 - n * 7 + Math.sin(now + n) * 4, y, SILVER, n ? 0.45 : 0.95, 1.1); } haze(92, 236, 70, 30, 0.7, '120,176,236'); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; ell(62, 240, t * 22, t * 4); ink(SILVER, 1 - t, 1); } path([[40, 262], [146, 262], [146, 246]]); ink(STONE, 0.9, 1.4);
      const x = lerp(330, 136, u), y = low ? 226 : lerp(104, 226, cl((330 - x - 14) / 180)); if (k > 0.56) for (let n = 0; n < 8; n++) { const q = 164 + n * 19; if (q > x - 6) break; ell(q - 2, 119 + ((316 - q) / 19) * 14, 2.4, 1.2); fill(`rgba(${SILVER},0.8)`); } rebekah(x, y, now, 1, 8); at(x - (low ? 22 : -13), y + (low ? 20 : -4), low ? -0.5 : 0.16, () => { pitcher(0, 0, 34); if (full > 0.5 && !low) { ell(0, -34, 5, 1.6); fill('#7ab8f0'); for (const e of [-1, 1]) seg(e * 6, -30, e * 7, -24, SILVER, 0.9, 1.3); } }); servant(26, 104, now, 1, 6);
    },
    sip({ now, p }) {
      // 近看：水瓶从肩上放低，斜过来，水流到他面前
      const k = p.on, m = ease(cl(k * 2)), w = ease(cl(k * 2.4 - 1)); plainOf(now, { night: 1, city: 0, y: 176, soil: '#2d2c36' }); for (const [x, y] of [[10, 214], [58, 206], [390, 212], [-70, 210]]) camel(x, y, 0.56, { kneel: 1, load: 1, dir: x > 200 ? -1 : 1 }); haze(200, 210, 180, 80, 0.5, REBEKAH); servant(lerp(64, 116, m), 238, now, 1, 11); rebekah(278, lerp(190, 208, m), now, 1, 13); at(lerp(262, 238, m), lerp(150, 168, m), lerp(0.1, -1.12, m), () => pitcher(0, 34, 86)); if (w > 0.01) { pour(174, 157, 140, 228, 7 * w, now); for (let n = 0; n < 3; n++) { const t = (now * 0.4 + n / 3) % 1; ring(116, 238, 22 + t * 30, SERVANT, w * (1 - t), 1.4); } }
    },
    trough({ now, p }) {
      // 一条石头水槽，两边各五匹骆驼低头喝；她在井和水槽中间来回地跑，脚印叠了一层又一层，水槽越来越满
      const k = p.on, run = k < 0.97 ? 0.5 - 0.5 * Math.cos(k * 9 * Math.PI) : 1; plainOf(now, { day: 0.2, city: 0, y: 156, soil: '#33303a' }); const f = ease(cl(k * 1.3)), T = (u, e) => [lerp(212, 130, u) + e * lerp(11, 22, u), lerp(168, 262, u)], slab = (u0, u1, w, c) => { const P = (u, e) => { const [x, y] = T(u, 0); return [x + e * lerp(11, 22, u) * w, y]; }; path([P(u0, -1), P(u0, 1), P(u1, 1), P(u1, -1)]); g.closePath(); fill(c); };
      slab(0, 1, 1.25, '#4c465c'); ink(STONE, 1, 1.6); slab(0.03, 0.97, 0.95, '#0c1220'); slab(0.03, lerp(0.04, 0.97, f), 0.95, '#3f78b8'); for (let n = 1; n < 8; n++) if (n / 8 < f) { const [x, y] = T(n / 8, 0); seg(x - 7, y, x + 6 + Math.sin(now * 2 + n) * 3, y, SILVER, 0.7, 1); }
      for (let n = 0; n < 5; n++) { const [x, y] = T(0.1 + n * 0.21, 0), z = 0.5 + n * 0.055, w = lerp(11, 22, 0.1 + n * 0.21), d = ease(cl(k * 3.4 - n * 0.3)); camel(x - w - 66 * z, y + 10 * z, z, { drink: d }); }
      for (let n = 0; n < 5; n++) { const [x, y] = T(0.1 + n * 0.21, 0), z = 0.5 + n * 0.055, w = lerp(11, 22, 0.1 + n * 0.21), d = ease(cl(k * 3.4 - n * 0.3)); camel(x + w + 66 * z, y + 10 * z, z, { drink: d, dir: -1 }); }
      for (let r = 0; r < 4; r++) if (k * 4.5 > r) walkway(330, 262 + r * 6, 186, 268 + r * 6, cl(k * 4.5 - r), REBEKAH, 12); well(358, 262, 0.95, now); const x = lerp(330, 190, run); rebekah(x, 262, now, 1, 7.4); at(x - 12, 266, -run, () => pitcher(0, 6, 25)); if (run > 0.8) pour(x - 34, 252, 146, 256, 3.6, now, (run - 0.8) * 5);
    },
    watch({ now, p }) {
      // 天全黑了：他一动不动，大大的一点光在近处；远一点她还在井和水槽之间走，上面有一点若有若无的金光跟着她
      const k = p.on, x = lerp(330, 206, ease(k)); plainOf(now, { night: 1, cx: 366, z: 0.4, y: 158, soil: '#292a35' }); haze(x, 120, 90, 70, 0.95 * k); for (let n = 0; n < 6; n++) { const t = (now * 0.1 + n / 6) % 1; ell(x + Math.sin(n * 2.4) * 22, lerp(96, 186, t), 1.5, 1.5); fill(`rgba(255,240,204,${0.8 * k * Math.sin(Math.PI * t)})`); } for (const [a, b] of [[126, 206], [150, 198]]) camel(a, b, 0.42, { drink: 1 }); shape([[168, 200], [206, 200], [202, 210], [172, 210]]); g.closePath(); fill('#4c465c'); ink(STONE, 1, 1.1); ell(187, 200, 18, 2.4); fill('#3f78b8'); well(338, 214, 0.6, now); walkway(330, 214, 212, 212, ease(k), REBEKAH, 10); rebekah(x, 200, now, 1, 5.4); pitcher(x + 7, 199, 15, 0.16);
      haze(92, 252, 80, 46, 0.8, SERVANT); light(92, 250, 12, SERVANT, 1); for (let n = 0; n < 2; n++) ring(92, 250, 24 + n * 9, SERVANT, 0.8 - n * 0.35, 1.5); for (let n = 0; n < 9; n++) { const u = (n + 1) / 10; if (u > k) break; ell(lerp(110, x - 14, u), lerp(240, 203, u), 1.3, 1.1); fill(`rgba(${SERVANT},0.7)`); }
    },
    gold({ now, p }) {
      // 近看：一块布上，一只金鼻环，一对金手镯，一样样放出来
      const k = p.on, a = ease(cl(k * 2.4)), b = ease(cl(k * 2.4 - 0.7)), c = ease(cl(k * 2.4 - 1.2)); plainOf(now, { night: 1, city: 0, y: 150, soil: '#2b2a35' }); well(330, 188, 0.6, now); for (const [x, y] of [[40, 186], [86, 190]]) camel(x, y, 0.46, { kneel: 1 }); mat(76, 324, 214, 280, '#5a2f3c', '240,196,160'); haze(200, 246, 150, 50, 1.1 * a); nose(116, lerp(206, 246, a), 17, a); bangle(200, lerp(206, 250, b), 31, b); bangle(278, lerp(206, 248, c), 31, c); for (const [x, y, q] of [[128, 232, a], [226, 236, b], [304, 234, c]]) { const s = (5 + Math.sin(now * 2.4 + x) * 2) * q; seg(x - s, y, x + s, y, '255,248,220', q, 1.2); seg(x, y - s, x, y + s, '255,248,220', q, 1.2); } servant(58, 212, now, 1, 8); rebekah(330, 206, now, 1, lerp(7, 9.6, c));
    },
    kin({ now, p }) {
      // 两兄弟：左边迦南的帐篷上面是亚伯拉罕和以撒，右边城里的屋顶上面是拿鹤、彼土利，最后是她；一条光带把两家连起来
      const k = p.on, N = ease(cl(k * 4)), B = ease(cl(k * 4 - 1)), Q = ease(cl(k * 4 - 2)), J = ease(cl(k * 3 - 2)); sky(1); hills(176, L, R, 0.7); ground(180, '#2a2b36', 0.6); longTent(74, 236, 132, { door: 0 }); house(236, 230, 34, 32, 0.7); house(388, 232, 34, 34, 0.7); house(312, 236, 116, 74, 0.8); A.ribbon([[90, 116], [150, 106], [240, 104], [298, 110]], ease(cl(k * 3)), 7, now, 0.9); const line = (x0, y0, x1, y1, a, c) => { if (a > 0.01) for (let q = 0.2; q < a * 0.82; q += 0.12) { ell(lerp(x0, x1, q), lerp(y0, y1, q), 1.6, 1.6); fill(`rgba(${c},0.9)`); } };
      abe(76, 118, now, 1, 7.4); line(76, 118, 76, 214, 1, '255,226,158'); isaac(76, 216, now, 1, 6); who('236,206,150', 312, 110, now, N, 7, 1); line(312, 110, 312, 150, B, '236,206,150'); who(BETHUEL, 312, 150, now, B, 6.4, 1); line(312, 150, 312, 218, Q, BETHUEL); rebekah(312, 222, now, Q, 8.4); if (J > 0) for (let q = 0; q < J; q += 0.06) { ell(lerp(98, 290, q), 236 + Math.sin(q * Math.PI) * 22, 1.8, 1.3); fill(`rgba(${GOLD},0.85)`); }
    },
    praise({ now, p }) {
      // 井边他伏在地上，上面的光照下来；她手上戴着金环，顺着路往家里跑，家里的窗都亮着
      const k = p.on, r = ease(cl(k * 1.3 - 0.2)); plainOf(now, { night: 1, y: 164, city: 0, soil: '#2b2b36' }); haze(330, 176, 90, 50, 0.6, '255,196,116'); house(300, 194, 34, 28, 0.9); house(378, 192, 36, 30, 0.9); house(340, 200, 56, 40, 1); glory(104, 26, 1, now, 74); beam(104, 238, 84, ease(cl(k * 2)), 70, now); for (const [x, y] of [[8, 220], [40, 206]]) camel(x, y, 0.48); well(176, 262, 0.95, now); prone(104, 246, now, ease(cl(k * 2)), SERVANT, 8); const x = lerp(196, 326, r), y = lerp(244, 206, r); walkway(196, 256, 326, 214, r, REBEKAH); rebekah(x, y, now, 1, lerp(7.4, 5.4, r)); bangle(x - 11, y + 5, 5); bangle(x + 11, y + 5, 5);
    },
    laban({ now, p }) {
      // 橙色的光从亮着的门里跑出来，跑到井边；地上的灯光从门口一直铺到那人脚前
      const k = p.on, r = ease(cl(k * 1.5)), o = ease(cl(k * 2 - 1)); plainOf(now, { night: 1, y: 162, city: 0, soil: '#2b2b36' }); house(390, 200, 44, 40, 0.8); house(300, 212, 92, 66, 1); path([[290, 212], [312, 212], [lerp(300, 170, o), lerp(214, 268, o)], [lerp(296, 118, o), lerp(213, 250, o)]]); g.closePath(); fill(`rgba(255,206,132,${0.34 * o})`); for (const [x, y] of [[-30, 218], [10, 214], [-16, 246], [34, 242]]) camel(x, y, 0.5, { load: 1 }); well(74, 276, 0.9, now); servant(108, 240, now, 1, 7.4); rebekah(328, 222, now, 1, 6.6); bangle(317, 228, 5); bangle(339, 228, 5); const x = lerp(302, 148, r), y = lerp(208, 246, r); walkway(300, 220, 150, 260, r, LABAN); laban(x, y, now, 1, 8); say(x, y, now, LABAN, o, Math.PI, 40);
    },
    yard({ now, p }) {
      // 院子里：货包一件件卸到地上，骆驼低头吃草料；一只大陶盆里倒水，给人洗脚
      const k = p.on, u = (n) => ease(cl(k * 2.6 - n * 0.22)), f = ease(cl(k * 1.8 - 0.6)); sky(0.9); ground(178, '#3a3034', 0.5); g.beginPath(); g.rect(L - 300, 120, R - L + 600, 60); fill('#4a3a34'); ink(CLAY, 1, 1.2); for (let y = 130, r = 0; y < 180; y += 10, r++) { seg(L, y, R, y, CLAY, 0.25, 0.6); for (let x = L + (r % 2) * 11; x < R; x += 22) seg(x, y - 10, x, y, CLAY, 0.18, 0.6); } house(330, 200, 100, 92, 1); haze(330, 190, 110, 60, 0.7, '255,196,116');
      straw(150, 214, 21); straw(138, 258, 23); [[30, 214], [96, 210], [10, 252], [80, 252]].forEach(([x, y], n) => camel(x, y, 0.62, { drink: u(n), load: k * 2.6 - n * 0.22 < 0.4 })); [[180, 232], [198, 236], [188, 218], [214, 232], [204, 220], [226, 242]].forEach(([x, y], n) => see(u(n), () => sack(x, y - (1 - u(n)) * 16, 19, 21))); bowl(268, 274, 66, '#3f78b8', f); at(306, 214, -ease(cl(k * 2)), () => pitcher(0, 20, 40)); if (k > 0.35) pour(280, 214, 272, 240, 3.6, now, cl(k * 4 - 1.4)); laban(330, 226, now, 1, 7.2); servant(232, 262, now, 1, 6.8); folk(222, 274, now, 1, 3.6); folk(312, 268, now, 1, 3.6);
    },
    meal({ now, p }) {
      // 屋里：席子上饼、碗、肉摆满了，大家围着；老仆人的光往后退了一步，先要说话
      const k = p.on, q = (n) => ease(cl(k * 3.4 - n * 0.35)), b = ease(cl(k * 2.4 - 1.2)); indoors(now, { lx: 200, ly: 140 }); lamp(330, 118, 1, now); g.beginPath(); g.rect(312, 119, 40, 6); fill('#5a4538'); ink(CLAY, 1, 1); mat(86, 314, 232, 276, '#5a3a34', '226,186,136', '214,120,90');
      see(q(0), () => { for (let n = 0; n < 5; n++) cake(132, 264 - n * 4.6, 20 - n * 0.6); }); see(q(1), () => bowl(182, 268, 42, '#c2894a')); see(q(2), () => { ell(238, 262, 32, 10); fill('#7a5238'); ink(CLAY, 1, 1.3); for (const [a, c, r] of [[-14, -5, 10], [3, -8, 12], [17, -4, 9]]) { ell(238 + a, 262 + c, r, r * 0.62); fill('#8a4a30'); ink('240,180,130', 1, 1.2); } }); see(q(3), () => pitcher(294, 268, 36)); laban(264, 212, now, 1, 7); who(BETHUEL, 298, 218, now, 1, 6.4, 1); who(MOTHER, 330, 226, now, 1, 6, 1); rebekah(362, 238, now, 1, 6.4); const x = lerp(140, 62, b); servant(x, lerp(214, 222, b), now, 1, 8); say(x, 220, now, SERVANT, b, 0, 70);
    },
    tell({ now, p }) {
      // 他一边说，灯照着的墙上一样样现出来：羊群牛群和帐篷，摇篮里的儿子，再是一条往这里来的路
      const k = p.on, a = ease(cl(k * 3)), b = ease(cl(k * 3 - 1)), c = ease(cl(k * 3 - 2)); indoors(now, { lx: 200, ly: 120, floor: 220, lit: 0.8 }); for (const [x, m] of [[84, a], [204, b], [322, c]]) haze(x, 112, 66, 58, 1.1 * m, '255,214,140'); see(a, () => { tent(84, 108, 0.95); sheep(58, 144, 0.6, 0, 1); sheep(88, 150, 0.6, 0, 1); ox(116, 146, 0.4, 0); abe(84, 78, now, 1, 4.6); }); see(b, () => { A.cradle(204, 138, 1.05, 1); isaac(204, 114, now, 1, 5.4); who('250,206,218', 176, 104, now, 1, 4.6, 1); }); see(c, () => { trail(along([[282, 146], [310, 132], [300, 114], [336, 104], [346, 86]]), 1, '255,240,204', 1, 22, 1.8); house(348, 82, 20, 15, 1); camel(308, 158, 0.42, { load: 1 }); });
      lamp(186, 226, 1.2, now); servant(150, 246, now, 1, 9); say(150, 240, now, SERVANT, 1, -Math.PI / 2, 70); for (const [x, y, q, r] of [[236, 252, LABAN, 6.6], [264, 246, BETHUEL, 6], [292, 254, MOTHER, 5.6], [322, 248, REBEKAH, 6]]) who(q, x, y, now, 1, r, 1);
    },
    shade({ now, p }) {
      // 灯把影子投在墙上：水瓶的影子斜下来，骆驼的影子低下头。她也在听
      const k = p.on, m = ease(cl(k * 1.8)), d = ease(cl(k * 2 - 0.8)), S = '#1d1416', SI = '29,20,22'; indoors(now, { lx: 200, ly: 130, floor: 226, lit: 1.25, c: '#4a3830' }); at(118, 96, lerp(0, 1.05, m), () => { g.scale(1.9, 1.9); shape([[-7, -20], [-5, -12, -6, -8], [-22, 0, -16, 16], [-10, 28, 0, 28], [10, 28, 16, 16], [22, 0, 6, -8], [5, -12, 7, -20]]); g.closePath(); fill(S); shape([[-6, -15], [-22, -18, -16, 2]]); ink(SI, 1, 3); }); if (m > 0.6) { shape([[156, 80], [170, 90, 170, lerp(90, 166, (m - 0.6) * 2.5)]]); ink(SI, 1, 5); } path([[140, 168], [214, 168], [206, 186], [148, 186]]); g.closePath(); fill(S);
      at(290, 190, 0, () => { g.scale(-1.35, 1.35); for (const lx of [-21, -15, 15, 21]) seg(lx, -29, lx, 0, SI, 1, 4.4); for (const Q of [neck(d), HUMP]) { shape(Q); g.closePath(); fill(S); } });
      lamp(196, 262, 1.7, now); servant(120, 252, now, 1, 9); rebekah(300, 252, now, 1, lerp(7, 9, d)); pitcher(330, 276, 36); laban(352, 250, now, 1, 6.4);
    },
    fork({ now, p }) {
      // 夜里一条路走到岔口，一条往右、一条往左；他停在口上，两边都亮着，等回答
      const k = p.on; sky(1); hills(150, L, R, 0.8); ground(154, '#282a35', 0.6); garden(154, 60, 1, now, (x) => x > 60 && x < 340, 0.45); road([[-460, 158], [-60, 170], [40, 180], [130, 200], [196, 232]], 2, 15, '#40383c'); road([[860, 158], [460, 170], [360, 180], [270, 200], [204, 232]], 2, 15, '#40383c'); road([[200, 226], [200, 300]], 15, 26, '#40383c'); const m = ease(k); for (const F of [along([[190, 226], [130, 200], [40, 180], [-60, 170]]), along([[210, 226], [270, 200], [360, 180], [460, 172]])]) { trail(F, m, SERVANT, 1, 26, 2); const [x, y] = F(((now * 0.18) % 1) * m); haze(x, y, 20, 12, 0.9, SERVANT); } servant(200, 240, now, 1, 9.4); say(200, 236, now, SERVANT, m, 0, 44); say(200, 236, now, SERVANT, m, Math.PI, 44); camel(150, 284, 0.6, { load: 1 }); camel(252, 284, 0.6, { load: 1, dir: -1 });
    },
    yes({ now, p }) {
      // 两位家人往两边让开，中间露出她；她身后的门敞开，外面的光照进来，照到她身上
      const k = p.on, m = ease(cl(k * 1.6)), b = ease(cl(k * 2 - 0.7)); indoors(now, { lx: 200, ly: 180, lit: 0.6, floor: 214 }); g.beginPath(); g.rect(160, 124, 80, 90); fill('#141d38'); g.save(); g.beginPath(); g.rect(160, 124, 80, 90); g.clip(); glory(200, 150, b, now, 58); g.restore(); g.beginPath(); g.rect(160, 124, 80, 90); ink(WOODC, 1, 3.4); g.beginPath(); g.rect(150, 116, 100, 9); fill('#5a3f28'); ink(WOODC, 1, 1.4); haze(200, 226, 90, 34, 1.3 * b, '255,236,190'); haze(200, 246, 150, 50, 1.1 * b, '255,226,160'); rebekah(200, 230, now, 1, lerp(5, 9.4, b)); laban(lerp(186, 292, m), lerp(234, 236, m), now, 1, 8.4); who(BETHUEL, lerp(214, 328, m), lerp(238, 246, m), now, 1, 7.4, 1); walkway(214, 256, 286, 252, m, LABAN); servant(94, 244, now, 1, 8); walkway(110, 258, 178, 250, b, SERVANT);
    },
    gifts({ now, p }) {
      // 礼物一件件摆出来：银的瓶碗、金的瓶碗、一叠叠长布；他先伏在地上，再送
      const k = p.on, q = (n) => ease(cl(k * 3 - 0.3 - n * 0.24)); indoors(now, { lx: 200, ly: 180, floor: 206 }); lamp(60, 130, 1, now); g.beginPath(); g.rect(42, 131, 40, 6); fill('#5a4538'); ink(CLAY, 1, 1); mat(94, 316, 236, 280, '#3a3450', '200,190,230'); const put = (n, x, y, f) => see(q(n), () => at(x, y - (1 - q(n)) * 22, 0, f)); put(0, 112, 262, () => vessel(0, 0, 40, SILVER, '#6a7690')); put(1, 146, 270, () => vessel(0, 0, 30, SILVER, '#6a7690', 1)); put(2, 186, 262, () => vessel(0, 0, 44, '255,220,130', '#8a6428')); put(3, 222, 272, () => vessel(0, 0, 32, '255,220,130', '#8a6428', 1)); put(4, 268, 254, () => folded(0, 0, 44, '#8a3f4c')); put(5, 288, 276, () => folded(0, 0, 44, '#3f5f8a')); haze(200, 256, 150, 34, 0.7 * k); prone(44, lerp(250, 238, ease(cl(k * 2))), now, 1 - ease(cl(k * 2)), SERVANT, 8); rebekah(262, 210, now, 1, 8); laban(312, 214, now, 1, 7); who(MOTHER, 348, 222, now, 1, 6.4, 1);
    },
    delay({ now, p }) {
      // 天亮了，骆驼已经驮好，朝左站着；家里人站到路中间挡着，天上淡淡地排着十个太阳：再住十天
      const k = p.on; air(0.45, 200); dawn(0.35); hills(166, L, R, 0.6); ground(170, '#4a3f3a', 0.6); garden(170, 118, 1, now, (x, u) => u > 0.1 && x > -30 && x < 430, 0.5); for (let n = 0; n < 10; n++) { const m = ease(cl(k * 2.4 - n * 0.16)), x = 38 + n * 36, y = 92 - Math.sin(((n + 0.5) / 10) * Math.PI) * 42; if (m < 0.02) continue; sun(x, y, 6.6 * m, now, n === 0 ? 1 : 0.72); } house(350, 212, 92, 62, 0.4); road([[320, 222], [220, 244], [80, 258], [-420, 268]], 10, 16); for (const [x, y] of [[236, 254], [286, 262]]) camel(x, y, 0.66, { dir: -1, load: 1 }); servant(196, 236, now, 1, 8); const m = ease(cl(k * 1.6)); laban(lerp(300, 128, m), lerp(228, 238, m), now, 1, 7.4); who(MOTHER, lerp(322, 118, m), lerp(228, 262, m), now, 1, 6.8, 1); say(128, 238, now, LABAN, m, 0, 44); rebekah(352, 226, now, 1, 6);
    },
    go({ now, p }) {
      // 一边是家里人和亮着的门，一边是老仆人和骆驼；她从门口走出来，自己走到这一边
      const k = p.on, r = ease(cl(k * 1.4 - 0.25)); air(0.62, 200); dawn(0.25); hills(160, L, R, 0.6); ground(164, '#4a3f3a', 0.6); garden(164, 118, 1, now, (x, u) => u > 0.1 && x > -30 && x < 430, 0.5); house(330, 208, 112, 76, 0.8); laban(368, 226, now, 1, 7); who(BETHUEL, 392, 236, now, 1, 6.4, 1); who(MOTHER, 352, 246, now, 1, 6.6, 1); camel(66, 246, 0.86, { dir: -1, cloth: 1 }); camel(6, 238, 0.7, { dir: -1, load: 1 }); servant(120, 236, now, 1, 7.4); walkway(330, 224, 164, 250, r, REBEKAH, 13); const x = lerp(330, 160, r); haze(x, lerp(214, 238, r), 60, 40, 0.8, REBEKAH); rebekah(x, lerp(214, 238, r), now, 1, lerp(7, 10, r)); for (const [a, b] of [[318, 262], [336, 270], [300, 270]]) maid(a, b, 1, 3.6);
    },
    many({ now, p }) {
      // 她站在中间，家人的光照着她；从她身后，一点点光铺满山坡，一直铺到天边
      const k = p.on; sky(1); hills(120, L, R, 0.7); ground(124, '#282a36', 0.5); for (let n = 0; n < 520; n++) { const u = RND[n] ** 0.8, y = 128 + u * 146, x = L + ((n * 0.6180339) % 1) * (R - L), d = Math.hypot(x - 200, (y - 226) * 1.9), a = ease(cl(k * 2.2 - d / 420)); if (d < 60 || a < 0.02 || (y > 236 && x > 60 && x < 340)) continue; const r = 1 + u * 1.7; if (n % 4) { ell(x, y, r, r); fill(`rgba(${n % 3 ? '255,222,206' : '255,232,176'},${0.9 * a})`); } else light(x, y, r, n % 3 ? MAID : '255,226,158', a); }
      haze(200, 222, 110, 50, 1.1 * k, REBEKAH); rebekah(200, 222, now, 1, 10); [[118, 256, LABAN], [170, 270, MOTHER], [232, 270, BETHUEL], [284, 256, '236,206,150']].forEach(([x, y, c], n) => { who(c, x, y, now, 1, 6.6, 1); A.talk(x, y, 0, now + n * 0.4, c, 1, 46, Math.atan2(222 - y, 200 - x), 0.45); });
    },
    leave({ now, p }) {
      // 队伍往左走，她和使女们骑在骆驼上，老仆人在最前；城留在右边，越来越远
      const k = ease(p.on), go = k < 0.985 ? now * 4.6 : 0, X = lerp(110, 0, k); air(0.7, 190); hills(156, L, R, 0.7); ground(158, '#4d4239', 0.5); city(lerp(320, 350, k), 168, lerp(0.56, 0.36, k)); garden(160, 126, 1, now, (x, u) => u > 0.14, 0.55); road([[820, 196], [420, 214], [240, 244], [-420, 262]], 9, 17); const Q = [[96, 258, 0.92, 0], [186, 250, 0.78, 1], [256, 242, 0.68, 1], [316, 234, 0.58, 1], [366, 228, 0.5, 2], [408, 222, 0.44, 2], [446, 218, 0.42, 2], [482, 214, 0.4, 2], [516, 210, 0.38, 2], [550, 208, 0.36, 2]]; for (const [x, y, z, w] of [...Q].reverse()) { camel(X + x, y, z, { t: go && go + x, dir: -1, cloth: w < 2, load: w === 2 }); if (w === 0) rebekah(X + x, y - 76 * z, now, 1, 8); else if (w === 1) maid(X + x, y - 74 * z, 1, 4.6 * z + 1.4); } servant(X + 14, 236, now, 1, 7.6);
    },
    field({ now, p }) {
      // 太阳快落了，他一个人在田里慢慢地走；抬头，右边天边上走来一长串骆驼
      const k = ease(p.on), go = k < 0.985 ? now * 4 : 0; air(0.4, 180); haze(70, 156, 340, 60, 1.1, '255,150,90'); sun(70, lerp(112, 130, k), 14, now); hills(162, L, R, 1); ground(162, '#42403a', 0.6); road([[820, 164], [420, 172], [330, 182], [300, 200], [340, 240], [420, 290]], 3, 12); for (let n = 0; n < 8; n++) camel(lerp(430, 268, k) + n * 24, 178 - n * 0.6, 0.3, { t: go && go + n, dir: -1, load: n > 1, cloth: n < 2 }); rebekah(lerp(430, 268, k), 155, now, 1, 3); servant(lerp(412, 250, k), 172, now, 1, 3); for (let n = 0; n < 66; n++) { const x = L + n * 19 + RND[n] * 9, y = 204 + (n % 4) * 20; if ((Math.abs(x - 116) < 28 && y < 250) || (x > 288 && x < 380)) continue; plant('wheat', x, y, 0.62 + (n % 4) * 0.13, now, n); } walkway(20, 240, 112, 236, k, ISAAC); isaac(lerp(30, 118, k), 222, now, 1, 8); for (let n = 0; n < 9; n++) { const u = (n + 1) / 11; if (u > k * 1.4 - 0.4) break; ell(lerp(134, 246, u), lerp(218, 180, u), 1.4, 1.2); fill(`rgba(${ISAAC},0.85)`); }
    },
    meet({ now, p }) {
      // 骆驼跪下来，她从背上下到地上；他正从田里走过来；老仆人在中间，把两边说给对方听
      const k = p.on, n0 = ease(cl(k * 2.6)), d = ease(cl(k * 2.4 - 0.9)), m = ease(k); air(0.26, 190); haze(40, 160, 300, 60, 1, '255,150,90'); hills(162, L, R, 0.55); ground(166, '#3a3a39', 0.6); for (let n = 0; n < 40; n++) { const x = L + n * 13.4 + RND[n] * 8, y = 190 + (n % 4) * 22; if (x > 104) break; if (y > 210 && y < 250 && x > 0) continue; plant('wheat', x, y, 0.62 + (n % 4) * 0.14, now, n); } for (const [x, y, z] of [[440, 214, 0.7], [396, 200, 0.6], [520, 222, 0.76]]) camel(x, y, z, { dir: -1, load: 1 }); camel(322, 256, 1.12, { dir: -1, kneel: n0, cloth: 1 }); const top = 256 - (76 - 21 * n0) * 1.12; rebekah(lerp(322, 244, d), lerp(top, 238, d) - Math.sin(Math.PI * d) * 10, now, 1, 8.4); servant(196, 262, now, 1, 7.2); say(196, 258, now, SERVANT, ease(cl(k * 3 - 2)), -0.6, 40); walkway(-20, 246, 116, 238, m, ISAAC); isaac(lerp(-10, 120, m), 226, now, 1, 8.4);
    },
    veil({ now, p }) {
      // 她下了骆驼站在路边；一整幅薄纱从右边平平地拉过来，隔在她和以撒中间，她的光透过纱变柔
      const k = ease(p.on), X0 = lerp(420, 146, k), X1 = lerp(640, 342, k), soft = ease(cl(k * 2 - 1)); air(0.14, 200); haze(30, 176, 300, 60, 0.8, '255,150,90'); hills(178, L, R, 0.5); ground(182, '#303237', 0.6); garden(182, 104, 1, now, (x, u) => u > 0.1 && x > -20 && x < 440, 0.4); road([[-60, 268], [120, 262], [300, 268], [470, 262]], 13, 13); camel(376, 226, 0.92, { dir: -1, kneel: 1, cloth: 1 });
      haze(232, 232, 90 + 30 * soft, 60 + 16 * soft, 1.1, REBEKAH); see(1 - 0.55 * soft, () => rebekah(232, 232, now, 1, 9)); if (soft > 0.02) haze(232, 232, 34, 28, 1.3 * soft, REBEKAH);
      const top = (x) => 196 + Math.sin(x * 0.05 + now * 0.9) * 2.2, bot = (x) => 268 + Math.sin(x * 0.07 + now * 1.1) * 2.6, P = [], Q = []; for (let x = X0; x <= X1; x += 6) { P.push([x, top(x)]); Q.unshift([x, bot(x)]); } const V = () => { path([...P, ...Q]); g.closePath(); }; V(); fill('rgba(176,120,140,0.34)'); for (let x = X0 + 9; x < X1 - 4; x += 15) { shape([[x, top(x)], [x + Math.sin(x + now) * 1.6, 232, x + 2, bot(x)]]); ink('255,224,232', 0.32, 1); } for (const d of [5, 9]) { path(Q.map(([x, y]) => [x, y - d])); ink('250,214,130', d > 6 ? 0.5 : 0.85, d > 6 ? 1 : 1.8); } V(); ink('255,226,234', 0.95, 1.4);
      isaac(66, 226, now, 1, 9); servant(108, 244, now, 1, 6.4);
    
    },
    tent({ now, p }) {
      // 撒拉的帐棚原来是黑的，门里只剩一圈淡淡的空环；他领着她走进去，灯亮了，两点光一前一后在门里
      const k = p.on, m = ease(cl(k * 1.5)), l = ease(cl(k * 2.2 - 1.2)); sky(1); hills(166, L, R, 0.7); ground(170, '#282a35', 0.6); garden(170, 118, 1, now, (x, u) => u > 0.1 && x > -10 && x < 410, 0.4); for (const [x, y, z] of [[-90, 214, 1.2], [490, 212, 1.2], [-210, 200, 1]]) tent(x, y, z); longTent(200, 244, 330, { door: 0, lit: l }); haze(200, 226, 150 * l, 60 * l, 1.1 * l, '255,206,132'); ring(200, 226, 8, '250,206,218', 0.9 * (1 - l), 1.4); ring(200, 226, 13, '250,206,218', 0.5 * (1 - l), 1); walkway(66, 276, 186, 252, m, ISAAC); walkway(42, 282, 210, 262, m, REBEKAH); light(lerp(66, 208, m), lerp(258, 217, m), 6.4, ISAAC, 1); light(lerp(40, 196, m), lerp(268, 234, m), 8.4, REBEKAH, 1);  servant(330, 270, now, 1, 6.2);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
