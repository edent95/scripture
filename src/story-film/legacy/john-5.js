// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《约翰福音》第 5 章故事版的画面：毕士大池的五条走廊、躺了三十八年的人、安息日拿着垫子、父做的事子也照样做、为他作见证的。
// 光的说法照第 1 章：耶稣 金，众人 蓝白，质问他的首领 淡紫，施洗约翰 橙，摩西 浅金加一根杖。上帝没有样子，只有高处的大光（high）。
// 躺着的那个人 = 贴着席子边的一盏弱光 WEAK；好了以后是蓝白的 LAMP，席子卷好跟着他走。死了的人 = 只剩一圈的光。
// 第 6–8 章共用的布景也在这里：signProps(K) = johnProps(K) 加上
//   court(now, { y, k, door, glow })   圣殿的院子；high(now, a, y, r) 高处来的大光；roll(x, y, k, rot) 卷起来的席子；scale(x, y, k, tilt) 天平
//   husk(x, y, k, now) 只剩一圈的光，k 亮回来多少；mob(list, now, c) 一群人；wall(y0, y1) 石墙；street(now) 街
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { HOLY, JOHN, MOSES, PHAR, RND, STONE, WOOD, johnProps } from './john-1.js';

export const WEAK = '136,152,196', RUST = '226,110,88';
export function signProps(K) {
  const { g, at, clouds, ell, fill, ink, path, ring, seg, sky } = K, J = johnProps(K), { box, colonnade, day, far, folk, glow, haze, one, quad, temple } = J;
  const wall = (y0, y1, c = '#22304f') => { box(L, y0, R - L, y1 - y0, c); for (let y = y0 + 10, m = 0; y < y1; y += 14, m++) { seg(L, y, R, y, STONE, 0.15, 0.6); for (let x = L + (m % 2) * 19; x < R; x += 38) seg(x, y, x, Math.min(y1, y + 14), STONE, 0.11, 0.6); } seg(L, y0, R, y0, STONE, 1, 2.6); };
  const paving = (y, c = '#262a44') => { g.fillStyle = c; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, STONE, 0.8, 1.2); for (let n = 0; n < 7; n++) seg(L, y + 10 + n * (9 + n * 2), R, y + 10 + n * (9 + n * 2), STONE, 0.16, 0.7); for (let n = 0; n < 70; n++) { const [a, c2] = RND[n + 150], yy = y + 10 + Math.floor(c2 * 6) * 13, x = L + a * (R - L); seg(x, yy, x + (x - 200) * 0.05, yy + 12, STONE, 0.18, 0.7); } };
  const court = (now, { y = 162, k = 0.84, door = 0.3, glow: q = 0.8, d = 0.5 } = {}) => { day(d); colonnade(L, 200 - 100 * k, y - 6, 66, 32); colonnade(200 + 100 * k, R, y - 6, 66, 32); temple(200, y, k, now, { door, glow: q }); paving(y); };
  const high = (now, a = 1, y = 20, r = 150) => { haze(200, y, r * 2.6, r * 1.15, 1.1 * a); haze(200, y, r * 1.1, r * 0.6, 1.1 * a, HOLY); glow(200, y, 0.8 * a, now, r); };
  const roll = (x, y, k = 1, a = 0) => at(x, y, a, () => { g.scale(k, k); g.beginPath(); g.roundRect(-22, -6, 44, 12, 6); fill('#7a5e40'); ink('236,206,160', 1, 1.4); for (let n = -3; n < 4; n++) seg(n * 6 - 2, -5, n * 6 + 1, 5, '236,206,160', 0.3, 0.8); ell(22, 0, 3.6, 6); fill('#a5835a'); ink('90,66,40', 1, 1.1); ell(22, 0, 1.6, 3); ink('90,66,40', 1, 0.9); for (const e of [-11, 9]) seg(e, -6, e, 6, '110,72,40', 1, 2.2); });
  /** 天平：木柱、横梁、两只吊着的盘。tilt 往哪边沉 */
  const scale = (x, y, k, tilt = 0, l = 0, r = 0) => at(x, y, 0, () => { g.scale(k, k); quad([[-20, 0], [-14, -7], [14, -7], [20, 0]], '#5a422c', WOOD, 1, 1.4); box(-3, -92, 6, 86, '#6a4e34', WOOD, 1, 1.2); const c = Math.cos(tilt * 0.3), s = Math.sin(tilt * 0.3); seg(-62 * c, -88 - 62 * s, 62 * c, -88 + 62 * s, WOOD, 1, 4.4); seg(-62 * c, -88 - 62 * s, 62 * c, -88 + 62 * s, '92,66,42', 1, 2); ell(0, -89, 4.6, 4.6); fill('#c79a4e'); ink(GOLD, 1, 1.2); for (const e of [-1, 1]) { const px = 62 * c * e, py = -88 + 62 * s * e; for (const d of [-17, 0, 17]) seg(px, py, px + d, py + 44, GOLD, 0.8, 0.9); g.beginPath(); g.moveTo(px - 21, py + 44); g.quadraticCurveTo(px, py + 60, px + 21, py + 44); g.closePath(); fill('#8a6c38'); ink(GOLD, 1, 1.4); const v = e < 0 ? l : r; for (let n = 0; n < v; n++) { ell(px - 7 + (n % 2) * 14 - (n > 1 ? 7 - 14 * (n % 2) : 0) * 0.5, py + 40 - Math.floor(n / 2) * 7, 6, 5); fill('#59607c'); ink(STONE, 1, 1); } } });
  /** 死了的光：只剩一圈；k 是亮回来多少 */
  const husk = (x, y, k, now, r = 5) => { ring(x, y, r, '150,164,206', 0.9 * (1 - k), 1.4); if (k > 0) { haze(x, y, 34 * k, 24 * k, k); folk(x, y, k, r * (0.6 + 0.4 * k)); } };
  const mob = (list, now, c = PHAR, r = 5.2, dx = 0, dy = 0) => list.forEach(([x, y, q], n) => one(x + dx, y + dy + Math.sin(now * 1.2 + n * 2) * 0.8, q ?? c, r, 1, now));
  const street = (now, lit = 0.6) => { sky(0.9); K.hills(112, L, R, 0.7); wall(136, 178); for (const [x, k, up] of [[-300, 1.15, 0], [-150, 1.05, 1], [14, 1.12, 0], [200, 1.18, 1], [378, 1.08, 0], [540, 1.15, 1], [710, 1.1, 0]]) J.house(x, 186, k, now, { stair: 0, lit, up }); paving(188, '#2a2c48'); };
  return { ...J, court, high, husk, mob, paving, roll, scale, street, wall };
}

const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('到了犹太人的一个节期', 'up', 6.5),
  b('有五条走廊', 'pool', 7),
  b('躺着一大群病人', 'pool', 7, { sick: 1 }),
  b('病了三十八年', 'years', 8),
  b('你想好起来吗', 'porch', 6.5, { near: 1 }),
  b('水动的时候', 'stir', 8),
  b('起来，拿起你的垫子走吧', 'porch', 6.5, { near: 1, up: 1 }),
  b('那人立刻好了', 'carry', 7),
  b('每周停工敬拜上帝', 'rest', 7.5),
  b('你拿着垫子是不可以的', 'stop', 6.5),
  b('耶稣已经悄悄走开了', 'slip', 7),
  b('后来耶稣在圣殿里找到他', 'found', 7),
  b('我父直到现在还在做事', 'work', 8),
  b('当作与上帝平等', 'equal', 7),
  b('子凭着自己什么也不能做', 'mirror', 8),
  b('把自己做的一切都指给他看', 'show', 8),
  b('怎样叫死人起来', 'raise', 7.5),
  b('而是把审判的事全交给了子', 'honor', 7.5),
  b('进到生命里了', 'cross', 7.5),
  b('死人要听见上帝儿子的声音', 'voice', 7.5),
  b('就赐给他施行审判的权柄', 'given', 7),
  b('那时所有在坟墓里的人', 'tombs', 8),
  b('我怎样听见，就怎样审判', 'just', 7),
  b('另有一位为他作见证', 'witness', 7),
  b('一盏点着的、发亮的灯', 'lamp', 7.5),
  b('但我有比约翰更大的见证', 'works', 8),
  b('也没有见过父的样子', 'unheard', 7.5),
  b('你们查考经书', 'search', 7.5),
  b('没有对上帝的爱', 'empty', 7),
  b('你们倒要接纳他', 'other', 7.5),
  b('你们互相接受荣耀', 'mutual', 7),
  b('就是你们所指望的摩西', 'moses', 7),
  b('因为他写的正是关于我的事', 'wrote', 7.5),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { pool: { sick: 0 }, porch: { near: 0, up: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, light, path, ring, sea, seg, sky } = K;
  const S = signProps(K), { boat, bowl, box, colonnade, court, crown, curve, day, doors, fade, far, fish, folk, glow, ground, haze, high, house, husk, jerusalem, jesus, lamp, loaf, mat, mob, olive, one, paving, prints, quad, rings, road, roll, rolled, say, scale, scroll, shape, sheep, stone, stoneJar, strands, street, sun, temple, tufts, village, wall } = S;
  const lx = (y) => 84 - (y - 112) * 0.42, rx = (y) => 400 - lx(y);
  /** 毕士大池：四边四条走廊，中间横着一条，把水分成两个池子 */
  const five = (now) => {
    day(0.5); far(74, 0.8); g.fillStyle = '#1b2443'; g.fillRect(L, 70, R - L, 40); for (const [x, y, k] of [[-260, 86, 0.5], [-150, 84, 0.44], [-40, 86, 0.5], [70, 82, 0.4], [150, 84, 0.44], [470, 84, 0.46], [580, 86, 0.5], [700, 84, 0.46]]) house(x, y, k, now, { lit: 0.6 });
    wall(78, 100); box(300, 60, 60, 42, '#364264', STONE, 1, 1.4); for (let e = 0; e < 5; e++) box(301 + e * 12, 55, 7, 6, '#364264', STONE, 0.9, 0.9); box(317, 74, 26, 28, '#0a1022', GOLD, 1, 1.4); // 羊门
    paving(100); for (const [x, y] of [[322, 108], [338, 112], [354, 107], [370, 113]]) sheep(x + 16, y + 3, 0.3, 0); // 门口的羊
    for (const [y0, y1] of [[128, 156], [196, 230]]) { const e = 34; g.save(); path([[lx(y0) + e, y0], [rx(y0) - e, y0], [rx(y1) - e, y1], [lx(y1) + e, y1]]); g.closePath(); fill('#24528c'); g.clip(); for (let n = 0; n < 6; n++) { const pts = []; for (let x = 20; x < 390; x += 8) pts.push([x, y0 + 4 + n * 6 + Math.sin(x * 0.06 + now + n * 1.7) * 1.2]); path(pts); ink(LAMP, 0.4, 0.8); } g.restore(); path([[lx(y0) + e, y0], [rx(y0) - e, y0], [rx(y1) - e, y1], [lx(y1) + e, y1]]); g.closePath(); ink(STONE, 1, 2.2); path([[lx(y1) + e - 6, y1 + 5], [rx(y1) - e + 6, y1 + 5]]); ink(STONE, 0.6, 1.2); }
    colonnade(lx(118) + 2, rx(118) - 2, 122, 30, 20); for (const e of [-1, 1]) { const X = (y, d) => (e < 0 ? lx(y) + d : rx(y) - d); quad([[X(118, -16), 118], [X(118, 6), 118], [X(262, 10), 262], [X(262, -24), 262]], 'rgba(12,19,38,0.85)'); }
    colonnade(lx(184) + 24, rx(184) - 24, 186, 32, 22);
    for (const e of [-1, 1]) { const X = (y, d) => (e < 0 ? lx(y) + d : rx(y) - d); for (let n = 0; n < 8; n++) { const y = 126 + n * 18, h = 30 + n * 1.6; box(X(y, 6) - 2.4, y - h, 4.8, h, '#46506e', STONE, 0.85, 0.9); } quad([[X(118, -18), 88], [X(118, 10), 88], [X(262, 14), 218], [X(262, -26), 218]], '#333c5a', STONE, 1, 1.4); }
  };
  const front = () => colonnade(lx(262) - 26, rx(262) + 26, 268, 40, 27);
  const BEDS = [[100, 122], [140, 121], [186, 122], [232, 121], [280, 122], [58, 150], [342, 152], [48, 178], [354, 184], [110, 186], [156, 187], [204, 186], [250, 187], [294, 186], [40, 208], [364, 214], [30, 238], [374, 244]];
  /** 走廊里面：几根大柱子，柱子外面是池水 */
  const porch = (now) => { day(0.45); wall(70, 118); g.fillStyle = '#262a44'; g.fillRect(L, 118, R - L, 40); S.stream(136, 178, now, '#24528c'); g.fillStyle = '#2a2c48'; g.fillRect(L, 178, R - L, 500); box(L, 176, R - L, 8, '#59607c', STONE, 0.9, 1); for (let n = 0; n < 7; n++) seg(L, 196 + n * (9 + n * 2), R, 196 + n * (9 + n * 2), STONE, 0.17, 0.7); for (let n = -4; n < 8; n++) { const x = 26 + n * 116; box(x - 12, 26, 24, 156, '#46506e', STONE, 1, 1.5); for (const e of [-6, 0, 6]) seg(x + e, 34, x + e, 172, STONE, 0.3, 0.8); box(x - 17, 18, 34, 10, '#59607c', STONE, 1, 1.2); box(x - 17, 174, 34, 10, '#59607c', STONE, 1, 1.2); } box(L, 2, R - L, 18, '#333c5a', STONE, 1, 1.6); g.fillStyle = '#151d38'; g.fillRect(L, -400, R - L, 402); };
  const LEAD = [[300, 214], [326, 232], [286, 240], [346, 210], [318, 254]];

  return {
    up({ s, now }) {
      day(0.5); hills(140, L, R, 0.8); ground(146, '#1f2743'); jerusalem(236, 134, 0.66, now, { lit: 1 }); tufts(160, 90, now, 60); const Q = curve([-30, 268], [90, 262], [120, 180], [234, 140]); road(Q, 34, 6); const t = lerp(0.1, 0.86, ramp(s, 0, 6)); for (let n = 0; n < 12; n++) { const [a, , c] = RND[n + 14], u = cl(n / 12 * 0.8 + 0.14 + t * 0.12), [x, y] = Q(u); if (Math.abs(u - t) > 0.04) folk(x + (c - 0.5) * 20 * (1 - u), y - 6 + a * 5, 1, lerp(5, 2.6, u)); } const [x, y] = Q(t); prints(Q, t, GOLD, lerp(1.1, 0.5, t), 0.04, 0); haze(x, y, 70, 40, 0.9); jesus(x, y - 5, now, lerp(9, 4.6, t));
    },
    pool({ s, now, p, B }) {
      const e = B.p.sick ? 1 : ramp(s, 0.6, 5); five(now); BEDS.slice(0, 14).forEach(([x, y], n) => { const k = p.sick * cl(ramp(s, n * 0.18, 1 + n * 0.18) + (s > 6 ? 1 : 0)); if (k > 0.02) { mat(x, y + 5, 12, k); one(x - 6, y - 1, n % 3 ? WEAK : LAMP, 3.4, k * 0.8, now); } }); front(); BEDS.slice(14).concat([[96, 262], [150, 263], [204, 262], [256, 263], [306, 262]]).forEach(([x, y], n) => { const k = p.sick * ramp(s, 1.4 + n * 0.25, 2.6 + n * 0.25); if (k > 0.02) { mat(x, y + 5, 13, k); one(x - 7, y - 1, n % 3 ? WEAK : LAMP, 3.6, k * 0.85, now); } });
      // 先看清五条走廊：一条接一条亮起来
      if (!B.p.sick) for (const [n, x, y, w, h] of [[0, 200, 108, 120, 20], [1, 66, 160, 26, 62], [2, 334, 160, 26, 62], [3, 200, 172, 130, 22], [4, 200, 250, 170, 26]]) { const q = cl(e * 5.6 - n); haze(x, y, w * 1.5 * q + 1, h * 1.7 * q + 1, 1.3 * q); }
    },
    years({ s, now }) {
      // 席子边一点弱光；日影一遍一遍扫过，地上的小石子一年添一颗
      const T = cl(s / 7.2), N = Math.floor(T * 38 + 0.001); porch(now); const u = T >= 1 ? 0.62 : (T * 9) % 1; quad([[lerp(-160, 420, u), 184], [lerp(-160, 420, u) + 60, 184], [lerp(-160, 420, u) + 130, 300], [lerp(-160, 420, u) + 20, 300]], `rgba(255,226,158,${0.12 * Math.sin(Math.PI * u) + 0.02})`); mat(206, 236, 62); one(150, 228, WEAK, 5, 0.85, now); for (let n = 0; n < N; n++) { const x = 60 + (n % 19) * 15.4 + RND[n][0] * 3, y = 250 + Math.floor(n / 19) * 13 + RND[n][1] * 3; ell(x, y, 4.2 + RND[n][2], 3); fill('#8a8478'); ink(STONE, 1, 0.9); }
    },
    porch({ s, now, p, B }) {
      porch(now); const u = p.up; for (const [x, y] of [[300, 206], [360, 226], [-60, 220], [470, 214]]) { mat(x, y + 8, 28); one(x - 16, y, WEAK, 4.2, 0.8, now); }
      const w = lerp(62, 8, ramp(u, 0.35, 1)); haze(lerp(150, 240, u), 226, 40 + 90 * u, 30 + 50 * u, 0.4 + 0.8 * u, u > 0.5 ? GOLD : LAMP); if (u < 0.98) mat(206 + (62 - w), 252, w); if (u > 0.35) roll(206 + (62 - w) - w, 246, 0.5 + 0.7 * ramp(u, 0.35, 1), -0.12); one(lerp(150, 240, u), lerp(244, 212, u), u > 0.5 ? LAMP : WEAK, lerp(5, 7.6, u), lerp(0.85, 1, u), now);
      const jx = lerp(-20, 84, p.near); prints((q) => [lerp(-30, jx - 12, q), 236], 1, GOLD, 1.1, 0.16); haze(jx, 214, 90, 60, 1); jesus(jx, 214, now, 9.4, 1, 3); if (p.near > 0.7) say(jx, 214, B.p.up ? 0.05 : 0.35, now, GOLD, 1, 40, 17, 0.42);
    },
    stir({ s, now }) {
      // 水一动，别的光抢先下去了；他离开席子，才走到半路
      const k = ramp(s, 0.4, 2); porch(now); for (let n = 0; n < 6; n++) { const q = (now * 0.28 + n / 6) % 1; ell(200, 158, 10 + q * 110, 2 + q * 16); ink('230,240,255', k * (1 - q), 1.8); } for (let n = 0; n < 9; n++) { const q = (now * 0.7 + n / 9) % 1; ell(160 + n * 10, 156 - Math.sin(Math.PI * q) * 12, 1.8, 2.4); fill(`rgba(230,240,255,${k * (1 - q)})`); }
      mat(96, 262, 50); mat(330, 226, 30); [[330, 216, 1.2, 252, 156], [372, 240, 1.8, 288, 162], [292, 250, 2.4, 226, 164]].forEach(([x, y, t, a, c]) => { const q = ramp(s, t, t + 2.4); prints((u) => [lerp(x, a, u), lerp(y + 5, c + 8, u)], q, LAMP, 1, 0.12); one(lerp(x, a, q), lerp(y, c, q), LAMP, 5.6, 1, now); if (q > 0.95) S.wet(a, c, now, 1); }); const q = ramp(s, 1.4, 6.6), x = lerp(48, 112, q), y = lerp(252, 212, q); prints((u) => [lerp(48, x, u), lerp(258, y + 6, u)], 1, WEAK, 0.9, 0.1); one(x, y, WEAK, 5.4, 0.95, now);
    },
    carry({ s, now }) {
      street(now); const x = lerp(20, 262, ramp(s, 0, 6.6)), st = Math.abs(Math.sin(x * 0.09)) * 3; prints((q) => [lerp(-60, x - 6, q), 252], 1, LAMP, 1.2, 0.05); haze(x, 224, 120, 70, 1.1, LAMP); roll(x + 6, 232 - st, 1.5, -0.12); one(x - 6, 214 - st, LAMP, 8, 1, now); for (const [a, c] of [[330, 214], [356, 226], [120, 212], [60, 208], [470, 216]]) if (Math.abs(a - x) > 34) folk(a, c, 1, 4.6);
    },
    rest({ s, now }) {
      // 太阳落山，安息日开始：犁靠着墙，磨停了，筐子放下，窗里一盏一盏点起灯
      const k = ramp(s, 0.2, 4); day(lerp(0.9, 0.25, k)); sun(318, lerp(74, 132, k), 14, now, 1 - k * 0.9); far(120, 0.9); ground(126, '#20294a'); for (const [n, x, z, up] of [[4, -300, 1.2, 0], [3, -110, 1.1, 1], [0, 64, 1.14, 0], [1, 206, 1.2, 1], [2, 350, 1.12, 0], [5, 520, 1.2, 0], [6, 690, 1.1, 1]]) house(x, 190, z, now, { stair: 0, lit: ramp(s, 1.4 + (n % 3) * 0.9, 2.6 + (n % 3) * 0.9), up }); paving(192, '#282a46');
      at(98, 256, -0.08, () => { shape([[-60, -8], [-20, -26, 40, -30]]); ink(WOOD, 1, 5); shape([[-60, -8], [-70, 2, -52, 6], [-30, 4, -20, -12]]); ink(WOOD, 1, 5); path([[-66, 4], [-82, 10], [-62, 9]]); g.closePath(); fill('#8a8478'); ink(STONE, 1, 1.2); seg(-34, -16, -40, -50, WOOD, 1, 4); seg(-50, -50, -30, -50, WOOD, 1, 3.4); }); // 木犁
      at(222, 252, 0, () => { ell(0, 0, 32, 11); fill('#59607c'); ink(STONE, 1, 1.4); box(-26, -14, 52, 12, '#6b7290', null); ell(0, -14, 26, 9); fill('#6b7290'); ink(STONE, 1, 1.4); ell(0, -14, 5, 2); fill('#151d38'); seg(18, -15, 18, -34, WOOD, 1, 3.4); }); // 手推磨
      at(322, 254, 0, () => { shape([[-26, -20], [-24, 2, -14, 3], [14, 3], [24, 2, 26, -20]]); g.closePath(); fill('#6a4e34'); ink('226,190,132', 1, 1.4); for (let n = -3; n < 4; n++) seg(n * 7, -19, n * 5, 2, '226,190,132', 0.5, 0.9); ell(0, -20, 26, 7); fill('#2a1f20'); ink('226,190,132', 1, 1.4); seg(-10, -20, -26, -40, WOOD, 1, 3); }); // 放下的筐
    },
    stop({ s, now }) {
      street(now); const k = ramp(s, 0, 2.4), x = lerp(60, 150, k); prints((q) => [lerp(-60, x - 6, q), 252], 1, LAMP, 1.2, 0.05); haze(x, 224, 90, 60, 0.9, LAMP); roll(x + 6, 234, 1.5, -0.12); one(x - 6, 216, LAMP, 8, 1, now); const m = ramp(s, 0.6, 3); [[222, 206], [230, 226], [224, 248], [252, 212], [258, 236], [284, 224]].forEach(([a, c], n) => one(lerp(a + 170, a, m), c, PHAR, 6, 1, now + n)); for (const [a, c] of [[222, 206], [230, 226], [224, 248]]) say(a, c, Math.PI, now + c, PHAR, ramp(s, 2.6, 3.6), 34, 11, 0.4); for (const q of [-1, 1]) seg(196, 240 + q * 14, 196, 240 - q * 14, RUST, 0, 1);
    },
    slip({ s, now }) {
      // 人很多；金光从人群里穿过去，走远了
      const k = ramp(s, 0.2, 6.6), P = curve([196, 214], [260, 262], [330, 176], [440, 190]); court(now, { door: 0, glow: 0.4 }); const [jx, jy] = P(k); prints(P, k, GOLD, 1, 0.05, 0); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 70], x = -40 + a * 480, y = 182 + c * 76; if (Math.hypot(x - jx, y - jy) < 16 || Math.hypot(x - 118, y - 226) < 26) continue; folk(x + Math.sin(now * 0.8 + n) * 3, y, 0.85, 3.4 + d * 1.4); } haze(jx, jy, 46, 30, 0.9 * (1 - k * 0.6)); jesus(jx, jy, now, lerp(8, 5.4, k), 1 - k * 0.5, 2); roll(126, 238, 1.2, -0.12); one(118, 222, LAMP, 7.2, 1, now); say(118, 222, now * 0.7, now, LAMP, ramp(s, 1, 2), 22, 11, 0.4);
    },
    found({ s, now }) {
      court(now, { door: 0.6, glow: 1 }); const k = ramp(s, 0.2, 3.4); roll(252, 244, 1.3, -0.1); one(246, 226, LAMP, 7.6, 1, now); const x = lerp(-10, 172, k); prints((q) => [lerp(-30, x - 10, q), 238], 1, GOLD, 1.2, 0.08); haze(x + 30, 222, 130, 70, 0.6 + 0.6 * k); jesus(x, 222, now, 9.6, 1, 3); say(x, 222, 0, now, GOLD, ramp(s, 3.2, 4.2), 42, 17, 0.42); for (const [a, c] of [[60, 196], [96, 190], [330, 194], [368, 204]]) folk(a, c, 0.8, 4);
    },
    work({ s, now }) {
      // 高处的光一直在做：麦子长、水流、羊生养；地上的金光也在做：灰着的人一个个亮起来
      const k = ramp(s, 0.2, 7); sky(0.8); K.dawn(0.55); high(now, 0.9, 10, 130); hills(150, L, R, 0.9); g.fillStyle = '#22343f'; g.fillRect(L, 156, R - L, 500); seg(L, 156, R, 156, '150,206,186', 0.7, 1); g.save(); path([[300, 157], [316, 157], [292, 200], [340, 236], [420, 320], [260, 320], [246, 240], [262, 200]]); g.closePath(); fill('#24528c'); g.clip(); for (let n = 0; n < 18; n++) { const q = (now * 0.12 + n / 18) % 1; seg(240 + (n % 5) * 24, 156 + q * 130, 262 + (n % 5) * 24, 158 + q * 130, LAMP, 0.6, 1); } g.restore(); for (let n = 0; n < 70; n++) { const [a, c] = RND[n + 90], x = n < 34 ? -10 + a * 246 : a < 0.5 ? L + a * 780 : 330 + a * 480, y = 172 + c * 34; if (x > 236 && x < 350) continue; S.plant('wheat', x, y, cl(k * 1.5 - c * 0.5) * 0.95, now, a * 9); } sheep(356, 214, 0.7, 0); if (k > 0.4) sheep(332, 222, 0.42 * ramp(k, 0.4, 0.8), 0);
      const x = lerp(26, 216, k); prints((q) => [lerp(-20, x - 8, q), 250], 1, GOLD, 1.1, 0.08); haze(x, 238, 80, 46, 1); [50, 88, 126, 164, 202].forEach((a, n) => husk(a, 230 + (n % 2) * 6 - 8, ramp(x, a - 14, a + 12), now, 5.4)); jesus(x, 244, now, 8.6, 1, 3);
    },
    equal({ s, now }) {
      // 他说上帝是他的父：高处的光和地上的光连在一起；要杀他的人围拢过来
      const k = ramp(s, 0.4, 3), m = ramp(s, 2.2, 6.4); court(now, { door: 0.4, glow: 0.7 }); high(now, 0.8 * k, 2, 110); for (let n = 0; n < 26; n++) { const q = (now * 0.2 + n / 26) % 1; ell(200 + Math.sin(q * 9 + n) * 6, lerp(24, 206, q), 1.8, 2.6); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } haze(200, 218, 110, 66, 1); jesus(200, 218, now, 10, 1, 3); for (let n = 0; n < 15; n++) { const t = (n / 15) * TAU + 0.2, r = lerp(190, 82, m), x = 200 + Math.cos(t) * r, y = 224 + Math.sin(t) * r * 0.42; if (y < 186) continue; one(x, y, n % 3 ? PHAR : RUST, 6, 1, now + n); const u = t + Math.PI; if (m > 0.5) for (const e of [-0.3, 0, 0.3]) seg(x + Math.cos(u + e) * 11, y + Math.sin(u + e) * 6, x + Math.cos(u + e) * 19, y + Math.sin(u + e) * 9, RUST, m, 1.5); }
    },
    mirror({ s, now }) {
      // 上面：大光走过去，暗的星一颗颗亮；下面：金光照样走过去，暗的人一个个亮
      sky(0.35); ground(176, '#17203c'); hills(176, L, R, 0.7); const x = lerp(30, 346, ramp(s, 0.2, 7)), x2 = lerp(-10, 330, ramp(s, 0.6, 7.4)); haze(x, 62, 200, 90, 1.1); glow(x, 62, 0.46, now, 120); for (let n = 0; n < 6; n++) { const a = 50 + n * 60, q = ramp(x, a - 10, a + 14); ring(a, 62 + (n % 2) * 18, 5, '150,164,206', 1 - q, 1.4); if (q > 0) { const c = 62 + (n % 2) * 18; haze(a, c, 32, 32, q, HOLY); light(a, c, 4.6, HOLY, q); for (let m = 0; m < 10; m++) { const t = (m / 10) * TAU + 0.31 + n, w = (m % 2 ? 9 : 13) * q; seg(a + Math.cos(t) * 7, c + Math.sin(t) * 7, a + Math.cos(t) * w, c + Math.sin(t) * w, HOLY, q, 1.3); } } husk(a, 218 + (n % 2) * 18, ramp(x2, a - 10, a + 14), now, 6); } prints((q) => [lerp(-40, x2 - 8, q), 252], 1, GOLD, 1, 0.05); jesus(x2, 226, now, 9, 1, 3);
    },
    show({ s, now }) {
      // 高处的光打开，里面的东西一样一样显给他看；最后有更大的光升上来
      const k = ramp(s, 0.2, 5), w = ramp(s, 5, 7.6); sky(0.4); high(now, 0.5 + 0.5 * k, 20, 120); hills(142, L, R, 0.8); g.fillStyle = '#1d3a66'; g.fillRect(L, 142, R - L, 60); S.stream(142, 176, now, '#24528c'); g.fillStyle = '#22343f'; g.fillRect(L, 176, R - L, 500); seg(L, 176, R, 176, '150,206,186', 0.7, 1); haze(200, 224, 420 * w + 1, 150 * w + 1, 1.3 * w, HOLY); const I = [[140, 160], [62, 200], [322, 58], [96, 74], [330, 206]]; I.forEach(([x, y], n) => { const q = cl(k * 5.6 - n); fade(q, () => { haze(x, y, 60, 50, 0.7); at(x, y, 0, () => { g.scale(0.6 + 0.4 * q, 0.6 + 0.4 * q); [() => fish(0, 0, 0.8, now), () => { for (const e of [-18, 0, 18]) S.plant('wheat', e, 24, 1.1, now, e); }, () => sun(0, 0, 13, now), () => S.bird(0, 0, 1.6, now * 5), () => sheep(0, 16, 0.95, 0)][n](); }); }); }); jesus(200, 230, now, 9.6, 1, 3); for (let n = 0; n < 5; n++) { const q = (now * 0.2 + n / 5) % 1; ell(lerp(I[n][0], 200, q), lerp(I[n][1] + 20, 218, q), 2, 2); fill(`rgba(${HOLY},${Math.sin(Math.PI * q) * cl(k * 5.6 - n)})`); }
    },
    raise({ s, now }) {
      // 只剩一圈的光躺在地上：左边是父叫起来的，右边是子叫起来的，一样地活过来
      sky(0.7); hills(150, L, R, 0.7); ground(156, '#17203c'); haze(96, 40, 220, 140, 1.1); glow(96, 48, 0.5, now, 120); jesus(304, 128, now, 11, 1, 3); haze(304, 128, 130, 90, 0.9); for (let n = 0; n < 14; n++) { const e = n % 2, m = Math.floor(n / 2), x = (e ? 304 : 96) + (m - 3) * 24, y = 236 + (m % 2) * 14, q = ramp(s, 0.8 + m * 0.6, 2.6 + m * 0.6), lift = 44 * q; ell(x, y + 5, 11, 3); fill('rgba(8,12,26,0.7)'); husk(x, y - lift, q, now, 5.6); } for (const [x, y] of [[96, 72], [304, 140]]) for (let n = 0; n < 4; n++) { const q = (now * 0.24 + n / 4) % 1; g.beginPath(); g.arc(x, y - 20, 34 + q * 90, Math.PI * 0.28, Math.PI * 0.72); ink(x < 200 ? HOLY : GOLD, 0.8 * Math.sin(Math.PI * q), 1.4); }
    },
    honor({ s, now }) {
      // 天平从高处交到子的手里；众人的光都朝着他，经过他到父那里
      const k = ramp(s, 0.2, 3.4), w = ramp(s, 3.2, 6.8); sky(0.6); high(now, 0.9, 2, 120); ground(196, '#1a2340'); scale(200, lerp(118, 214, k), lerp(0.7, 0.94, k), 0.25 * Math.sin(now * 1.2) * (1 - k)); haze(200, 226, 130, 60, 1); jesus(200, 232, now, 9.6, 1, 3); [[40, 226], [72, 250], [104, 232], [136, 256], [264, 256], [296, 232], [328, 250], [360, 226], [-10, 250], [410, 250]].forEach(([x, y], n) => { folk(x, y, 1, 5.2); for (let m = 0; m < 5; m++) { const q = (now * 0.24 + m / 5 + n * 0.1) % 1; ell(lerp(x, 200, q), lerp(y, 232, q) - Math.sin(Math.PI * q) * 12, 1.8, 1.8); fill(`rgba(${LAMP},${w * Math.sin(Math.PI * q)})`); } }); for (let n = 0; n < 12; n++) { const q = (now * 0.2 + n / 12) % 1; ell(200 + (n % 2 ? 74 : -74) * Math.sin(Math.PI * q) ** 0.6, lerp(226, 20, q), 2, 2.6); fill(`rgba(${HOLY},${w * Math.sin(Math.PI * q)})`); }
    },
    cross({ s, now }) {
      // 从死亡的黑暗里，走过一道石门，进到有水有树的亮地方
      const t = ramp(s, 0, 7); sky(0.6); const q = g.createLinearGradient(150, 0, 330, 0); q.addColorStop(0, 'rgba(6,9,20,0.96)'); q.addColorStop(0.35, 'rgba(6,9,20,0.6)'); q.addColorStop(1, 'rgba(150,120,80,0.25)'); ground(170, '#1f3440'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); haze(330, 150, 260, 150, 1.1); for (const [x, y, k] of [[286, 196, 1.1], [352, 190, 1.3], [440, 198, 1.2], [560, 190, 1.4], [700, 200, 1.3]]) S.plant('fruit', x, y, k, now, x); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 40]; S.plant(n % 2 ? 'flower' : 'grass', 236 + a * 560, 206 + c * 54, 0.8, now, a * 9); }
      for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 9]; stone(L + a * (590), 190 + c * 70, 0.6 + c * 0.7, n); } box(168, 84, 20, 152, '#46506e', STONE, 1, 1.6); box(226, 84, 20, 152, '#46506e', STONE, 1, 1.6); box(156, 66, 102, 20, '#59607c', STONE, 1, 1.6); haze(207, 170, 70, 110, 0.9, HOLY); for (let n = 0; n < 8; n++) { const u = cl(t * 1.5 - n * 0.09), x = lerp(-60 - n * 12, 356 - n * 16, u), y = 224 + Math.sin(n * 2.1) * 14, w = ramp(x, 180, 236); prints((v) => [lerp(-90, x - 7, v), y + 6], 1, w > 0.5 ? GOLD : WEAK, 0.9, 0.06, 0.4); one(x, y, WEAK, 4.6, 1 - w, now); if (w > 0) { haze(x, y, 34 * w, 24 * w, w); one(x, y, '255,236,190', 5.8, w, now); } } jesus(300, 160, now, 8.6, 1, 2);
    },
    voice({ s, now }) {
      // 墓室里面：石台上只剩一圈的光；门口传进声音来，听见的一个个活了
      g.fillStyle = '#10172e'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 20]; path([[L + a * 1240, c * 200], [L + a * 1240 + 12, c * 200 + 8 + d * 10], [L + a * 1240 + 4, c * 200 + 22]]); ink(STONE, 0.16, 0.9); } const o = ramp(s, 0.2, 2); g.fillStyle = '#1b2443'; g.fillRect(L, 214, R - L, 400); seg(L, 214, R, 214, STONE, 0.7, 1.2); { const q = g.createLinearGradient(0, 104, 0, 214); q.addColorStop(0, `rgba(160,124,88,${0.4 + 0.6 * o})`); q.addColorStop(1, `rgba(255,232,176,${0.4 + 0.6 * o})`); box(168, 104, 64, 110, q, STONE, 1, 2.4); } haze(200, 200, 230 * o, 110 * o, 1.1 * o); jesus(200, 186, now, 9.4, 1, 1); for (let n = 0; n < 6; n++) { const q = (now * 0.22 + n / 6) % 1; for (const e of [0, Math.PI]) { g.beginPath(); g.arc(200, 186, 40 + q * 170, e - 0.42, e + 0.42); ink(GOLD, 0.9 * o * Math.sin(Math.PI * q), 1.6); } } const N = [[30, 118], [20, 190], [88, 142], [118, 194], [286, 126], [312, 188], [350, 112], [378, 180], [-44, 136], [-30, 192], [436, 146], [452, 196], [-116, 160], [516, 160]]; N.forEach(([x, y], n) => { const [r0, r1, r2] = RND[n + 33], a = 16 + r0 * 7, h = 10 + r1 * 9, e = (r2 - 0.5) * 5; path([[x - a, y + 17], [x - a, y - h + e], [x - a * 0.3, y - h - 1], [x + a, y - h - e], [x + a, y + 18]]); g.closePath(); fill('#060913'); ink(STONE, 0.34, 1.1); quad([[x - a + 1, y + 12], [x + a - 1, y + 12.5], [x + a, y + 18], [x - a, y + 17]], '#1c2540', STONE, 0.22, 0.8); const t0 = 1 + Math.abs(x - 200) * 0.016 + (n % 2) * 0.3, k = ramp(s, t0, t0 + 1), w = ramp(s, t0 + 0.8, t0 + 3), fx = lerp(x, 200 + (x - 200) * 0.62 + (n % 2) * 12, w), fy = lerp(y, 238 + (n % 3) * 9, w); if (w > 0.05) prints((q) => [lerp(x, fx, q), lerp(y + 8, fy + 6, q)], 1, LAMP, 0.8, 0.14); husk(fx, fy, k, now, 5.2); });
    },
    given({ s, now }) {
      // 高处的生命流到他里面，也成了他自己的；审判的天平放在他跟前
      const k = ramp(s, 0.2, 4), w = ramp(s, 3.2, 6); sky(0.5); high(now, 1, 6, 130); ground(206, '#1a2340'); for (let n = 0; n < 40; n++) { const q = (now * 0.22 + n / 40) % 1, [a] = RND[n + 60]; if (q < k + 0.02) { ell(200 + (a - 0.5) * lerp(110, 16, q), lerp(26, 172, q), 2.2, 3); fill(`rgba(${HOLY},${0.95 * Math.sin(Math.PI * q)})`); } } glow(200, 176, 0.55 * k, now, 120); jesus(200, 176, now, lerp(7, 13, k), 1, 3); fade(w, () => scale(200, 262, 0.7, 0)); for (const [x, y] of [[56, 236], [92, 250], [308, 250], [344, 236]]) { haze(x, y, 30 * w, 20 * w, w); folk(x, y, 1, 5); }
    },
    tombs({ s, now }) {
      // 山坡上一座座石头凿的坟都开了，出来的人走两条路：一条往亮处，一条往受审判的地方
      const o = ramp(s, 0.4, 2.4); sky(0.8); K.dawn(0.35); haze(-10, 110, 260, 170, 1.2 * o); shape([[L, 200], [L, 150], [-60, 120, 60, 74], [200, 34, 340, 74], [460, 120, R, 150], [R, 700], [L, 700]]); g.closePath(); fill('#29304f'); ink(STONE, 0.9, 1.5); const T = [[104, 116], [168, 98], [234, 98], [298, 116], [70, 164], [140, 154], [262, 154], [332, 164]]; const A = curve([176, 214], [120, 224], [60, 212], [-60, 198]), C = curve([224, 214], [280, 224], [340, 240], [470, 262]); g.fillStyle = '#1b2443'; shape([[L, 196], [60, 188, 200, 182], [340, 188, R, 196], [R, 700], [L, 700]]); g.closePath(); fill('#1b2443'); road(A, 16, 22, 1); road(C, 16, 22, 0.8); haze(-30, 190, 200, 80, 1.3 * o); haze(440, 262, 170, 60, 0.9 * o, '70,84,140'); T.forEach(([x, y], n) => { quad([[x - 11, y + 2], [x - 9, y - 23], [x + 8, y - 25], [x + 11, y + 2]], '#05070f', STONE, 1, 1.5); quad([[x - 9, y + 1], [x - 7, y - 21], [x + 6, y - 23], [x + 9, y + 1]], `rgba(255,222,160,${0.8 * o})`); haze(x, y - 8, 34 * o, 28 * o, 1.1 * o); seg(x - 16, y + 3, x + 42, y + 3, STONE, 0.6, 1.2); const m = o * 25; ell(x + m, y - 11, 13, 13); fill('#4a5170'); ink(STONE, 1, 1.4); for (let q = 0; q < 3; q++) seg(x + m - 8 + q * 5, y - 18 + q * 3, x + m - 4 + q * 5, y - 10 + q * 3, STONE, 0.4, 0.9); const left = n % 2 === 0, u = ramp(s, 1.8 + n * 0.3, 7.4 + n * 0.1); if (u > 0) { const w = ramp(u, 0, 0.3), v = ramp(u, 0.2, 1) * (0.86 - (n >> 1) * 0.14), [px, py] = (left ? A : C)(v), fx = lerp(x, px, w), fy = lerp(y - 6, py - 4, w); one(fx, fy, left ? '255,236,190' : WEAK, 5, 1, now); if (left) haze(fx, fy, 24, 18, 0.9); } }); scale(352, 236, 0.66, 0.1 * Math.sin(now)); jesus(200, 222, now, 9, 1, 3); for (let n = 0; n < 4; n++) { const q = (now * 0.22 + n / 4) % 1; g.beginPath(); g.arc(200, 222, 24 + q * 110, Math.PI * 1.2, Math.PI * 1.8); ink(GOLD, 0.8 * Math.sin(Math.PI * q), 1.5); }
    },
    just({ s, now }) {
      // 声音从高处来，他照听见的判断；天平晃了几下，停平了
      const k = ramp(s, 0.2, 5.4); court(now, { door: 0, glow: 0.3 }); g.fillStyle = 'rgba(9,14,30,0.55)'; g.fillRect(L, -400, R - L, 1100); high(now, 0.7, -6, 100); scale(216, 262, 1.66, (1 - k) * Math.cos(s * 2.6) * 1.3, 4, 4); haze(82, 216, 90, 60, 1); jesus(82, 216, now, 10, 1, 3); for (let n = 0; n < 5; n++) { const q = (now * 0.24 + n / 5) % 1, a = Math.atan2(206, -110); g.beginPath(); g.arc(196, 6, 34 + q * 180, a - 0.24, a + 0.24); ink(HOLY, 0.95 * Math.sin(Math.PI * q), 1.6); }
    },
    witness({ s, now }) {
      // 他不是一个人在说：高处还有一位，声音落到他身上
      const k = ramp(s, 2, 5); court(now, { door: 0.3, glow: 0.5 }); say(200, 220, -0.4, now, GOLD, 1 - k, 40, 18, 0.45); say(200, 220, Math.PI + 0.4, now, GOLD, 1 - k, 40, 18, 0.45); high(now, k, 4, 110); for (let n = 0; n < 40; n++) { const q = (now * 0.22 + n / 40) % 1, [a] = RND[n + 60]; ell(200 + (a - 0.5) * lerp(130, 20, q), lerp(20, 212, q), 2.2, 3); fill(`rgba(${HOLY},${0.95 * k * Math.sin(Math.PI * q)})`); } haze(200, 220, 100 + 70 * k, 60 + 30 * k, 1); jesus(200, 220, now, lerp(7, 11, k), 1, 3); [[60, 214], [88, 236], [116, 214], [286, 214], [314, 236], [342, 214]].forEach(([x, y], n) => one(x, y, PHAR, 5.6, 1, now + n));
    },
    lamp({ s, now }) {
      // 一盏大灯烧着，人在它的光里欢喜了一阵子；后来散了几个
      const k = ramp(s, 0.2, 2), w = ramp(s, 5, 7.2); sky(1); hills(166, L, R, 0.7); ground(172, '#17203c'); S.reeds(-20, 200, 1.2, now); S.reeds(410, 200, 1.2, now); haze(210, 150, 270 * k, 170 * k, 1.2 * k, JOHN); at(200, 212, 0, () => { g.scale(3.6, 3.6); shape([[-17, -4], [-14, 8, 0, 8], [15, 7, 20, -5], [10, -8, -17, -4]]); g.closePath(); fill('#7a5634'); ink('255,214,160', 1, 0.7); shape([[-16, -3], [-27, -7, -24, 1], [-20, 5, -14, 3]]); ink('255,214,160', 1, 1.3); ell(-2, -4.4, 6, 1.7); fill('#241820'); ink('255,214,160', 1, 0.5); const h = (17 + Math.sin(now * 8) * 1.2) * k + 0.2; shape([[15, -5], [24, -10, 17, -5 - h], [9, -11, 14, -5]]); fill(`rgb(${JOHN})`); shape([[15.4, -5.4], [20, -9, 16.6, -5 - h * 0.62], [12, -10, 14.6, -5.4]]); fill('rgb(255,236,190)'); });
      for (let n = 0; n < 20; n++) { const t = (n / 20) * TAU + now * 0.24, go = n % 4 === 1 ? w : 0, x = 200 + Math.cos(t) * (138 + (n % 3) * 14 + go * 60), y = 232 + Math.sin(t) * 26 - Math.abs(Math.sin(now * 3 + n)) * 6 * (1 - go); folk(x, y, 1 - go * 0.5, 4.8, go > 0.5 ? LAMP : '255,214,176'); }
    },
    works({ s, now }) {
      // 左边一盏小灯；他做过的事一件一件亮着，托起更大的光
      const k = ramp(s, 0.4, 5.6); day(0.35); high(now, 0.4 + 0.6 * k, 2, 130); far(150, 0.8); ground(156, '#1f2743'); lamp(28, 214, now, 0.8, 1); const Q = [[112, 0], [200, 1], [292, 2]]; Q.forEach(([x, v], n) => { const q = cl(k * 3.4 - n); if (q <= 0) return; fade(q, () => { haze(x, 206, 74, 60, 1.1); if (v === 0) { stoneJar(x - 18, 232, 0.76, 1, '196,84,110', 0); stoneJar(x + 20, 236, 0.76, 1, '196,84,110', 0); } else if (v === 1) { house(x, 236, 0.86, now, { stair: 0 }); one(x, 222, LAMP, 5, 1, now); } else { roll(x + 4, 230, 1.5, -0.1); one(x - 8, 210, LAMP, 7, 1, now); } }); for (let m = 0; m < 7; m++) { const u = (now * 0.18 + m / 7 + n * 0.2) % 1; ell(lerp(x, 200, u) + Math.sin(u * 7 + m) * 7, lerp(182, 26, u), 2.2, 3); fill(`rgba(${HOLY},${q * Math.sin(Math.PI * u)})`); } }); const x = lerp(56, 352, k); prints((q) => [lerp(50, x - 8, q), 258], 1, GOLD, 1.1, 0.045); jesus(x, 250, now, 8.6, 1, 3);
    },
    unheard({ s, now }) {
      // 云遮着高处的光；话像光粒落下来，落到他们身上留不住，滑到地上就灭了
      sky(0.5); high(now, 0.9, -24, 130); g.save(); g.translate(0, 40); clouds(1, 0); g.restore(); ground(206, '#17203c'); const F = [[46, 226], [92, 238], [138, 224], [184, 240], [230, 226], [276, 240], [322, 226], [364, 238], [-20, 236], [420, 230]]; F.forEach(([x, y], n) => { for (let m = 0; m < 4; m++) { const q = (now * 0.26 + m / 4 + n * 0.17) % 1, e = n % 2 ? 1 : -1, f = cl(q / 0.62), d = cl((q - 0.62) / 0.38), px = x + e * 24 * d, py = q < 0.62 ? lerp(82, y - 8, f) : lerp(y - 8, y + 22, d) - Math.sin(Math.PI * d) * 14; ell(px, py, 2.4, 3); fill(`rgba(${HOLY},${cl(s / 1.4) * (q < 0.62 ? 0.95 * Math.min(1, f * 3) : 1 - d)})`); } one(x, y, PHAR, 5.8, 1, now + n); }); const k = ramp(s, 1.4, 6); jesus(lerp(168, 206, k), 266 - 82, now, 8.8, 1, 3);
    },
    search({ s, now }) {
      // 几个人埋头在经书上找；经书里的光却流到他们背后那一位身上，他们没有转过来
      const k = ramp(s, 1.2, 5.4); g.fillStyle = '#171f3a'; g.fillRect(L, -400, R - L, 1100); wall(-60, 178, '#1c2645'); haze(200, 92, 220 * k + 60, 120 * k + 40, 1.1); jesus(200, 92, now, lerp(8, 12, k), 1, 3); g.fillStyle = '#3a2c26'; g.fillRect(L, 190, R - L, 400); seg(L, 190, R, 190, WOOD, 1, 2.4); for (let n = 1; n < 7; n++) seg(L, 190 + n * 14, R, 190 + n * 14, WOOD, 0.24, 0.8); scroll(200, 226, 236, 58, 1, 1, 6); rolled(-60, 224, 1.4); rolled(470, 228, 1.4); lamp(26, 232, now, 1, 1.3); lamp(362, 232, now, 1, 1.3); for (let n = 0; n < 5; n++) one(108 + n * 46 + Math.sin(now * 0.7 + n) * 9, 210 + (n % 2) * 30, PHAR, 6, 1, now); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 11], q = (now * 0.2 + d) % 1; ell(lerp(96 + a * 208, 200, q ** 1.5), lerp(206 + c * 30, 100, q), 2, 2.4); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); }
    },
    empty({ s, now }) {
      // 他的光照过去：一个个看着体面，跟前的碗都是空的，倒扣的、干的
      court(now, { door: 0, glow: 0.3, d: 0.4 }); const x = lerp(-10, 372, ramp(s, 0.2, 6.4)); haze(x, 176, 150, 110, 1); jesus(x, 186, now, 9.4, 1, 3); [50, 110, 170, 230, 290, 350].forEach((a, n) => { const q = ramp(x, a - 26, a + 14), y = 222 + (n % 2) * 14; one(a, y - 14, PHAR, 5.8, 1, now + n); fade(0.25 + 0.75 * q, () => { at(a, y + 22, n % 3 === 1 ? 1.9 * q : 0, () => bowl(0, 0, 1.35, 0)); }); });
    },
    other({ s, now }) {
      // 奉父的名来的，门关上了；另一个奉自己的名来，门大开，还点了灯迎他
      const k = ramp(s, 0.4, 2.6), w = ramp(s, 2.8, 6.4); doors(now, [1 - k, 0.12, w]); haze(86, 236, 80, 40, 1); jesus(86, 240, now, 9, 1, 3); const x = lerp(440, 314, w); haze(x, 226, 80, 50, 1, RUST); for (let n = 0; n < 3; n++) folk(x + 26 + n * 14, 242 + (n % 2) * 8, 1, 4); one(x, 224, RUST, 9.4, 1, now); S.crown(x, 210, 1.1, 1); for (const e of [-1, 1]) for (let m = 0; m < 3; m++) one(314 + e * (42 + m * 13), 226 + m * 12, PHAR, 5.4, w, now + m); if (w > 0.4) lamp(270, 206, now, w, 0.8);
    },
    mutual({ s, now }) {
      // 他们围成一圈，把荣耀的光抛来抛去；高处来的光，没有人抬头看
      const k = ramp(s, 0.2, 2); sky(0.6); high(now, 0.9, -6, 120); ground(166, '#1a2340'); const N = 8, P = (n) => { const t = (n / N) * TAU + 0.2; return [200 + Math.cos(t) * 116, 222 + Math.sin(t) * 32]; }; for (let n = 0; n < N; n++) { const [x, y] = P(n), [a, c] = P((n + 3) % N), q = (now * 0.42 + n * 0.37) % 1; for (let m = 0; m < 7; m++) { const u = q - m * 0.03; if (u > 0) { const X = lerp(x, a, u), Y = lerp(y, c, u) - Math.sin(Math.PI * u) * 40; if (m) { ell(X, Y, 2.2 - m * 0.25, 2.2 - m * 0.25); fill(`rgba(255,214,150,${k * (0.6 - m * 0.08)})`); } else light(X, Y, 3.6, '255,214,150', k); } } } for (let n = 0; n < N; n++) { const [x, y] = P(n), z = 5 + 2.4 * k * (0.5 + 0.5 * Math.sin(now * 2.6 + n * 2)); haze(x, y, 34, 24, k, PHAR); one(x, y, PHAR, z, 1, now); }
    },
    moses({ s, now }) {
      // 他们一向指望着摩西，站在他背后；摩西却转过来对着他们说话
      const k = ramp(s, 2, 4.6); day(0.35); far(120, 0.8); shape([[L, 200], [-100, 180, 30, 92], [70, 60, 108, 84], [180, 150, 330, 196], [R, 200], [R, 700], [L, 700]]); g.closePath(); fill('#29304f'); ink(STONE, 0.9, 1.4); ground(206, '#1f2743'); const m = lerp(96, 132, k); haze(m, 196, 110, 70, 0.9, MOSES); one(m, 200, MOSES, 9, 1, now); seg(m + 16, 160, m + 12, 236, WOOD, 1, 3.4); for (const e of [-1, 1]) at(m - 34 + e * 14, 230, e * 0.09, () => quad([[-11, 14], [-13, 0], [-11, -15], [-3, -18], [6, -16], [12, -17], [12, -2], [10, 8], [12, 15], [1, 17]], '#8d8576', '240,228,200', 1, 1.4)); for (let n = 0; n < 8; n++) seg(m - 54 + (n % 2) * 26, 220 + (n >> 1) * 6, m - 40 + (n % 2) * 26, 220 + (n >> 1) * 6, '44,38,42', 1, 1.2); for (let n = 0; n < 11; n++) { const x = 236 + (n % 4) * 36 + (n > 7 ? 18 : 0) - (1 - k) * 34 + RND[n + 4][0] * 16, y = 208 + Math.floor(n / 4) * 20 + RND[n + 4][1] * 12; one(x, y, PHAR, 5.8, 1, now + n); } say(m, 200, 0.05, now, MOSES, k, 78, 22, 0.36); jesus(-6 + 380, 178, now, 7.6, 0.9, 2); 
    },
    wrote({ s, now }) {
      // 摩西写的那卷书展开，一行一行都通到同一个人那里
      const k = ramp(s, 0.2, 3), w = ramp(s, 2.4, 6.6); sky(0.8); hills(150, L, R, 0.7); ground(156, '#1a2340'); const x = 334; haze(x, 204, 120 * w + 40, 90 * w + 30, 1.1); scroll(126, 214, lerp(40, 190, k), 78, ramp(s, 0.6, 4), 1, 4); for (let n = 0; n < 7; n++) { const y0 = 184 + n * 10, pts = []; for (let u = 0; u <= w + 0.001; u += 0.05) pts.push([lerp(224, x, u), lerp(y0, 206, u ** 0.8) + Math.sin(u * 5 + n + now) * 5 * Math.sin(Math.PI * u)]); if (pts.length > 1) { path(pts); ink(GOLD, 0.22, 1); } for (let m = 0; m < 4; m++) { const u = (now * 0.16 + m / 4 + n * 0.23) % 1; if (u < w) { ell(lerp(224, x, u), lerp(y0, 206, u ** 0.8) + Math.sin(u * 5 + n + now) * 5 * Math.sin(Math.PI * u), 3.4, 1.5); fill(`rgba(${HOLY},${0.95 * Math.sin(Math.PI * u)})`); } } } one(126, 160, MOSES, 8, 1, now); seg(144, 126, 141, 172, WOOD, 1, 3); jesus(x, 206, now, lerp(6, 12, w), 1, 3); for (const [a, c] of [[60, 268 - 6], [100, 266], [150, 264]]) one(a, c, PHAR, 5, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
