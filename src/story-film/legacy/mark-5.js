// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《马可福音》第 5 章故事版的画面：坟地里的人、两千头猪、睚鲁的女儿、从后面来摸衣服的女人。
// 光的说法全照路加福音：耶稣 金，门徒 稍大的蓝白，彼得与约翰 橙，众人 蓝白；坟地里的那个人 淡黄绿，睚鲁 青，患血漏病的女人与女孩的母亲 浅桃，女孩 一点小的暖白；污灵只画成红黑的影。
// 这一卷自己写的重点：一副一副挣断的锁链、满山坡的猪、十座城、从背后穿过人群、小姑娘起来走了十二步。
// 流血只用一根红线带过；死了的光只剩一圈。tools(K) 是第 5 到 8 章共用的布景，后面几章从这里 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from '../kit.js';
import { props } from '../genesis-kit.js';
import { lukeProps } from './luke-1.js';
import { CHILD, DISC, EARTH, GRAIN, LEAF, MAN, PEACH, RED, RND, SEEK, TEAL, gospel } from './luke-8.js';

export const IRON = '176,188,218', ROCK = '#2a2c44';

export function tools(K) {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg } = K;
  const T = { ...props(K), ...lukeProps(K), ...gospel(K) }, { shape, haze, folk, gold, crowd } = T;
  const alpha = (a, f) => { if (a <= 0.01) return; const was = g.globalAlpha; g.globalAlpha = was * cl(a); f(); g.globalAlpha = was; };
  const road = lukeProps(K).road; // 会一直接到画面最边上的那种
  /** 一块起伏的山坡：pts 从左到右，下面填满，带石头纹 */
  const slope = (pts, c = ROCK, line = PALE, n = 60, y0 = 110, deep = 120) => { path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); fill(c); path(pts); ink(line, 0.9, 1.6); g.save(); path(pts); g.lineTo(R, 700); g.lineTo(L, 700); g.closePath(); g.clip(); for (let m = 0; m < n; m++) { const [a, b, q] = RND[m + 40], x = L + a * 1240, y = y0 + b * deep; path([[x, y], [x + 7 + q * 12, y - 5 - q * 8], [x + 22 + q * 14, y + 3]]); ink(PALE, 0.26, 0.8); } g.restore(); };
  /** 凿在山石里的墓洞，旁边靠着一块石头 */
  const tomb = (x, y, k = 1, stone = 1) => at(x, y, 0, () => { g.scale(k, k); const H = () => { path([[-25, 0], [-27, -23], [-21, -41], [-9, -52], [6, -54], [19, -44], [25, -27], [26, 0]]); g.closePath(); }; H(); fill('#04060d'); ink(PALE, 1, 1.7); for (const [a, b] of [[-33, -36], [-18, -57], [9, -62], [28, -46]]) seg(a, b, a + 7, b - 4, PALE, 0.6, 1); if (stone) { path([[25, 1], [20, -15], [26, -32], [41, -38], [54, -29], [57, -12], [50, 1]]); g.closePath(); fill('#454a68'); ink(PALE, 0.95, 1.4); path([[31, -19], [39, -26], [46, -21]]); ink(PALE, 0.5, 0.9); } });
  /** 远看的一群里的一头：只有轮廓 */
  const piglet = (x, y, k, a = 1, dir = -1, c = '168,124,120') => { g.fillStyle = `rgba(${c},${a})`; g.beginPath(); g.ellipse(x, y, 5.2 * k, 3 * k, 0, 0, TAU); g.ellipse(x + dir * 5.4 * k, y + 0.6 * k, 2.4 * k, 1.8 * k, 0, 0, TAU); g.fill(); g.fillRect(x - 3.8 * k, y + 2 * k, 1.3 * k, 3.6 * k); g.fillRect(x + 2.6 * k, y + 2 * k, 1.3 * k, 3.6 * k); g.fillRect(x + dir * 7 * k - 0.8 * k, y, 1.8 * k, 1.8 * k); g.beginPath(); g.moveTo(x + dir * 3.4 * k, y - 2 * k); g.lineTo(x + dir * 4.2 * k, y - 4.6 * k); g.lineTo(x + dir * 5.8 * k, y - 1 * k); g.fill(); g.strokeStyle = 'rgba(40,26,34,0.8)'; g.lineWidth = 0.8 * k; g.beginPath(); g.moveTo(x - 4 * k, y + 1.4 * k); g.lineTo(x + 4 * k, y + 1.4 * k); g.stroke(); };
  /** 被挣开的脚镣：一个缺了口的铁圈 */
  const cuff = (x, y, r, k = 1) => at(x, y, r, () => { g.beginPath(); g.arc(0, 0, 9 * k, 0.6, 5.5); ink(IRON, 1, 3.2 * k); ell(9.6 * k, 0, 0.1, 0.1); });
  /** 篮子：full 装了几成碎饼 */
  const basket = (x, y, k, full = 1, big = 0) => at(x, y, 0, () => { g.scale(k, k * (big ? 1.25 : 1)); if (full > 0.02) for (const [a, b, r] of [[-9, -20, 0.4], [8, -21, -0.3], [0, -26, 0.1], [-13, -17, 1], [13, -17, 0.8]]) at(a, b + (1 - full) * 12, r, () => { shape([[-8, 0], [-4, -6, 3, -5], [9, -2, 7, 3], [0, 6, -8, 0]]); g.closePath(); fill('#c4955a'); ink('250,222,168', 1, 1); }); shape([[-22, -18], [-20, 0, -14, 2], [0, 6, 14, 2], [20, 0, 22, -18], [0, -11, -22, -18]]); g.closePath(); fill('#5a4230'); ink(GRAIN, 1, 1.5); for (let n = 0; n < 3; n++) { g.beginPath(); g.moveTo(-21 + n * 1.6, -13 + n * 5); g.quadraticCurveTo(0, -6 + n * 5, 21 - n * 1.6, -13 + n * 5); ink(GRAIN, 0.7, 1); } for (let n = -3; n <= 3; n++) seg(n * 6, -13 + Math.abs(n) * -0.8, n * 4.6, 3, GRAIN, 0.55, 1); if (big) for (const e of [-1, 1]) { g.beginPath(); g.arc(e * 23, -14, 5, -1.6 + (e < 0 ? 1.6 : 0), 1.6 + (e < 0 ? 3 : 0)); ink(GRAIN, 1, 1.6); } });
  /** 一起走路的一队：耶稣在前，十二个跟着 */
  const walk = (P, t, now, { n = 12, gap = 0.02, r = 3.6, lead = 1 } = {}) => { for (let m = n - 1; m >= 0; m--) { const [x, y] = P(Math.max(0, t - 0.05 - m * gap)); light(x + (RND[m][0] - 0.5) * 7, y - 5 + ((m % 3) - 1) * 5, r, m === 2 || m === 5 ? SEEK : LAMP, 1); } const [x, y] = P(t); if (lead) { haze(x, y - 5, 50, 36, 0.8); gold(x, y - 5, 1, 6.6); } return [x, y]; };
  /** 平铺在地上的席垫，没有枕头；人的光放在正中稍上方 */
  const cot = (x, y, w, c = '#4a3f5e') => { path([[x - w, y + 9], [x - w * 0.86, y - 7], [x + w, y - 7], [x + w * 0.86, y + 9]]); g.closePath(); fill(c); ink(GRAIN, 0.95, 1.4); for (let n = 1; n < 10; n++) { const q = n / 10; seg(x - w + q * w * 1.86, y + 9, x - w * 0.86 + q * w * 1.86, y - 7, GRAIN, 0.4, 0.8); } seg(x - w * 0.93, y + 1, x + w * 0.93, y + 1, GRAIN, 0.4, 0.8); };
  /** 叠好的一件衣服或一摞布：平平的几层 */
  const folded = (x, y, w, n = 3, c = '#6d6488', ln = LAMP) => { for (let m = 0; m < n; m++) { const Y = y - m * 5; path([[x - w, Y], [x - w * 0.8, Y - 7], [x + w, Y - 7], [x + w * 0.8, Y]]); g.closePath(); fill(c); ink(ln, 0.95, 1.2); path([[x - w, Y], [x + w * 0.8, Y], [x + w * 0.8, Y + 4], [x - w, Y + 4]]); g.closePath(); fill(c); ink(ln, 0.95, 1.2); } };
  const lake = (y, now, a = 0.42) => { hills(y, L, R, 0.7); T.pool(y, now, '#1d3660', a); };
  /** 船里坐着十二个人，耶稣在 (gx) */
  const aboard = (gx = -54, r = 3.6, a = 1) => () => { for (let n = 0; n < 12; n++) light(-40 + n * 8.6, -21 - (n % 2) * 8, r, n === 3 || n === 7 ? SEEK : LAMP, 1); if (a) gold(gx, -32, a, 7.2); };
  return { ...T, aboard, alpha, basket, cot, bed: T.cot, folded, cuff, lake, piglet, road, slope, tomb, walk, proom: lukeProps(K).room, lhouse: lukeProps(K).house };
}

export const BEATS = [
  { at: '船到了湖对岸', set: 'land', dur: 6.5, p: {} },
  { at: '从坟地里出来迎着他', set: 'tombs', dur: 6.5, p: {} },
  { at: '用铁链也不行', set: 'chains', dur: 7.5, p: {} },
  { at: '他日日夜夜', set: 'cry', dur: 8, p: {} },
  { at: '他远远看见耶稣', set: 'run', dur: 7, p: {} },
  { at: '这是因为耶稣已经', set: 'out', dur: 6, p: { tug: 1 } },
  { at: '你叫什么名字', set: 'out', dur: 5, p: { ask: 1 } },
  { at: '因为我们很多', set: 'legion', dur: 7.5, p: {} },
  { at: '不要把它们赶出那个地方', set: 'cling', dur: 6.5, p: {} },
  { at: '正有一大群猪在吃食', set: 'herd', dur: 6.5, p: {} },
  { at: '打发我们到猪群里去', set: 'herd', dur: 6, p: { ask: 1 } },
  { at: '那群猪约有两千头', set: 'herd', dur: 8, p: { ask: 1 }, run: 1 },
  { at: '放猪的人逃走了', set: 'report', dur: 7, p: {} },
  { at: '穿着衣服，神志清醒', set: 'sane', dur: 7, p: {} },
  { at: '就求耶稣离开他们的地界', set: 'leave', dur: 6.5, p: {} },
  { at: '求耶稣让他跟在身边', set: 'bank', dur: 5.5, p: { beg: 1 } },
  { at: '回家去，到你的亲人', set: 'bank', dur: 7, p: { go: 1 } },
  { at: '开始在低加波利宣讲', set: 'ten', dur: 8, p: {} },
  { at: '耶稣坐船又渡回对岸', set: 'back', dur: 6.5, p: {} },
  { at: '来了一个管会堂的人', set: 'jairus', dur: 6, p: { fall: 1 } },
  { at: '我的小女儿快要死了', set: 'jairus', dur: 6, p: { fall: 1, girl: 1, near: 1 } },
  { at: '一大群人跟着耶稣，挤着他', set: 'lane', dur: 7, p: {} },
  { at: '患血漏病已经十二年', set: 'years', dur: 8, p: {} },
  { at: '花光了所有的钱', set: 'doctors', dur: 7.5, p: {} },
  { at: '从后面来摸耶稣的衣服', set: 'behind', dur: 7, p: {} },
  { at: '她出血的源头立刻干了', set: 'dry', dur: 6.5, p: {} },
  { at: '有能力从自己身上出去', set: 'turn', dur: 6, p: { power: 1 } },
  { at: '你看这么多人挤着你', set: 'turn', dur: 5.5, p: { many: 1 } },
  { at: '耶稣向四周看', set: 'turn', dur: 7, p: { look: 1 } },
  { at: '又害怕又发抖', set: 'truth', dur: 7, p: { tell: 1 } },
  { at: '你的信救了你', set: 'truth', dur: 6.5, p: { tell: 0.2, peace: 1 } },
  { at: '你女儿死了', set: 'news', dur: 6.5, p: { word: 1 } },
  { at: '不要怕，只要信', set: 'news', dur: 6, p: { word: 1, trust: 1 } },
  { at: '他不许任何人跟着他', set: 'three', dur: 6.5, p: {} },
  { at: '耶稣看见一片吵嚷', set: 'wail', dur: 6.5, p: { cry: 1 } },
  { at: '他们就嘲笑他', set: 'wail', dur: 5.5, p: { cry: 0, laugh: 1 } },
  { at: '耶稣把他们都赶出去', set: 'empty', dur: 6.5, p: {} },
  { at: '大利大，古米', set: 'hand', dur: 7.5, p: {} },
  { at: '小姑娘立刻起来走动', set: 'steps', dur: 8, p: {} },
  { at: '又吩咐给她东西吃', set: 'eat', dur: 7, p: {} },
];
/** 镜头推近：k 0 原样，1 放大 z 倍、对准 (x, y) */
const push = (g, k, z, x, y) => { const q = lerp(1, z, k); g.translate(200 - lerp(200, x, k) * q, 145 - lerp(145, y, k) * q); g.scale(q, q); };
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));
Object.assign(START, { out: { tug: 0, ask: 0 }, herd: { ask: 0 }, bank: { beg: 0, go: 0 }, jairus: { fall: 0, girl: 0, near: 0 }, turn: { power: 0, many: 0, look: 0 }, truth: { tell: 0, peace: 0 }, news: { word: 0, trust: 0 }, wail: { cry: 0, laugh: 0 } });

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, moon, path, ring, seg, sky } = K;
  const { folded, drop, aboard, alpha, boat, chain, coin, cot, crowd, cuff, cup, curve, day, far, folk, gold, grass, ground, haze, house, lake, loaf, oil, olive, pig, piglet, pool, prints, purse, rings, road, room, say, shade, shape, slope, sun, table, tomb, town, twelve, waves } = tools(K);
  const man = (x, y, a = 1, r = 6.4) => light(x, y, r, MAN, a);
  const wife = (x, y, a = 1, r = 6) => light(x, y, r, PEACH, a);
  /** 止不住的一根红线，从 (x, y) 往外垂到地上 */
  const thread = (x, y, len, a = 1, dir = -1) => { if (a <= 0.01) return; g.beginPath(); g.moveTo(x, y); for (let t = 0; t <= 1.001; t += 0.03) g.lineTo(x + dir * len * t + Math.sin(t * 11) * 5 * t, y + Math.min(1, t * 5) * 14 + Math.sin(t * 7) * 2.4); ink('214,78,74', a, 1.9); };
  const HILL = [[L, 70], [-200, 62], [-60, 84], [60, 74], [150, 92], [230, 84], [330, 66], [480, 78], [640, 58], [R, 72]];
  // 猪群的山坡：右高左低，左边断在湖上。猪在坡面上一层层撒开
  const EDGE = 176, TOP = [[EDGE - 6, 236], [EDGE + 6, 204], [EDGE - 2, 176], [EDGE + 10, 158], [224, 148], [320, 124], [460, 104], [640, 82], [R, 70]];
  const topAt = (x) => { for (let n = 4; n < TOP.length; n++) if (x <= TOP[n][0]) { const [a, b] = TOP[n - 1], [c, d] = TOP[n]; return lerp(b, d, (x - a) / (c - a)); } return 70; };
  const HERD = Array.from({ length: 150 }, (_, n) => { const u = ((n * 0.618) % 1), v = ((n * 0.381 + RND[n % 220][1] * 0.5) % 1); return [208 + u * 600, v]; }).sort((a, b) => a[1] - b[1]);

  return {
    land({ s, now }) {
      day(0.4); lake(146, now); const t = ramp(s, 0, 6), x = lerp(120, 214, t), y = lerp(160, 214, t);
      for (let n = 0; n < 9; n++) seg(x - 60 * lerp(0.3, 1, t) - n * 9, y + 4 + n * 1.2, x - 30 - n * 9 - 26, y + 6 + n * 2, LAMP, 0.6 - n * 0.06, 1); boat(x, y, lerp(0.3, 0.86, t), Math.sin(now * 0.9) * 0.02, { sail: 1 - ramp(s, 4, 6) * 0.7, people: aboard() });
      path([[L, 262], [-100, 256], [60, 258], [180, 250], [270, 234], [330, 206], [380, 168], [440, 150], [560, 132], [R, 120], [R, 700], [L, 700]]); g.closePath(); fill('#33292e'); ink(EARTH, 1, 1.6); for (let n = 0; n < 44; n++) { const [a, b, c] = RND[n + 70]; ell(L + a * 1240, 264 + b * 30, 2 + c * 3, 1.4 + c); fill('rgba(206,170,110,0.4)'); }
      for (const [a, b, k] of [[372, 206, 0.5], [424, 184, 0.5], [500, 170, 0.6], [600, 160, 0.6]]) tomb(a, b, k); tomb(364, 252, 0.8);
    },
    tombs({ s, now }) {
      sky(0.7); slope(HILL, ROCK, PALE, 60, 100, 100); ground(214, '#231f2e'); for (const x of [-210, -90, 40, 170, 300, 440, 580, 710]) tomb(x, 215, x === 300 ? 1.25 : 0.95);
      const t = ramp(s, 0.5, 6), P = curve([300, 206], [290, 246], [210, 250], [142, 240]), [x, y] = P(t); prints(P, t, MAN, 1, 0.07); for (let n = 0; n < 4; n++) shade(x + 15 + n * 10, y - 12 + Math.sin(n * 2.4 + now) * 8, 9, 0.95, now, n * 2); man(x, y - 6 - Math.abs(Math.sin(s * 4)) * 3, 0.9); haze(72, 238, 90, 50, 0.9); gold(72, 238, 1, 8.4); rings(72, 238, 0.8, GOLD, 2, 15, now); for (const [a, b, c] of [[38, 230, LAMP], [30, 246, SEEK], [14, 236, LAMP]]) light(a, b, 4.4, c, 1);
    },
    chains({ s, now }) {
      sky(0.7); slope(HILL.map(([a, b]) => [a, b + 60]), ROCK, PALE, 50, 140, 60); g.fillStyle = '#33292e'; g.fillRect(L, 186, R - L, 500); seg(L, 186, R, 186, EARTH, 0.9, 1.3);
      // 三回：锁上，挣断；再锁上，再挣断
      const X = [70, 180, 290], i = Math.min(3, Math.floor(s / 2.1)), u = i > 2 ? 1 : (s - i * 2.1) / 2.1; for (let n = 0; n < 3; n++) { const x = X[n], broke = i > n || (i === n && u > 0.62), shake = i === n && !broke ? Math.sin(now * 21) * 3 : 0; for (const e of [-1, 1]) { const px = x + e * 40; seg(px, 186, px + e * 2, 244, '96,70,48', 1, 9); seg(px, 186, px + e * 2, 244, EARTH, 0.9, 1.2); ell(px, 200, 6, 6); ink(IRON, 1, 2.4); if (!broke) { if (i >= n) chain(px, 203, x + e * 8 + shake, 218, 8, 6, 0.9); else chain(px, 205, px - e * 8, 250, 0, 6, 0.9); } else { chain(px, 205, px - e * 7, 240, 0, 5, 0.9); chain(x + e * 12, 256 + e * 3, x + e * 30, 260 - e * 4, 3, 3, 0.9); } } if (broke) { cuff(x - 8, 264, 0.6); cuff(x + 12, 250, 2.6); } }
      const x = i > 2 ? lerp(290, 352, ramp(s, 6.4, 7.5)) : lerp(X[i], X[i], u), y = 214 - (i < 3 && u > 0.62 ? Math.sin((u - 0.62) / 0.38 * Math.PI) * 26 : 0); if (i < 3 && u > 0.6 && u < 0.85) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU, q = (u - 0.6) / 0.25; seg(x + Math.cos(a) * 14, 214 + Math.sin(a) * 14, x + Math.cos(a) * (14 + 30 * q), 214 + Math.sin(a) * (14 + 30 * q), n % 2 ? IRON : RED, 1 - q, 1.8); }
      for (let n = 0; n < 5; n++) shade(x + Math.cos(n * 1.26) * 24, y - 12 + Math.sin(n * 2.2 + now) * 9, 9.5, 0.95, now, n); man(x, y, 0.95, 7);
    },
    cry({ s, now }) {
      const k = ramp(s, 3.4, 5); sky(0.4 + 0.6 * k); K.dawn(1 - k); if (k < 0.99) alpha(1 - k, () => sun(lerp(110, 60, s / 5), lerp(40, 96, s / 5), 13, now, 1)); moon(lerp(330, 306, s / 8), lerp(70, 40, k), k); // 白天，然后夜里
      slope([[L, 176], [-220, 150], [-90, 168], [40, 120], [120, 132], [196, 96], [262, 124], [350, 150], [470, 130], [620, 168], [R, 150]], ROCK, PALE, 70, 140, 110); for (const [a, b, q] of [[40, 228, 0.7], [110, 240, 0.8], [330, 236, 0.8], [-80, 240, 0.8], [480, 240, 0.8]]) tomb(a, b, q);
      const x = lerp(184, 206, ramp(s, 3, 6)), y = 90; haze(x, y, 60, 40, 0.5, RED); for (let n = 0; n < 4; n++) shade(x + (n < 2 ? -24 + n * 10 : 6 + n * 7), y - 4 - (n % 2) * 9, 8.5, 0.95, now, n * 2);
      for (let n = 0; n < 4; n++) { const q = (now * 0.3 + n / 4) % 1; for (const e of [-1, 1]) { g.beginPath(); for (let a = -0.55; a <= 0.56; a += 0.1) { const r = 22 + q * 130 + (Math.round((a + 0.55) * 10) % 2 ? 4 : -4); g.lineTo(x + e * Math.cos(a) * r, y - 6 + Math.sin(a) * r * 0.7); } ink(MAN, 0.75 * (1 - q), 1.4); } } man(x, y, 0.95, 7);
      // 有尖角的石头
      for (const [a, b, q] of [[160, 118, -0.4], [178, 108, -0.2], [228, 112, 0.3], [250, 121, 0.3]]) at(a, b, q, () => { path([[-10, 5], [-8, -3], [-2, -7], [5, -5], [10, 5]]); g.closePath(); fill('#5b6284'); ink(LAMP, 0.95, 1.2); }); { const q = Math.abs(Math.sin(s * 2.4)); at(x + 16 + q * 7, y + 10 - q * 6, 0.9, () => { path([[-9, 4], [-3, -7], [4, -3], [11, 3], [2, 6]]); g.closePath(); fill('#7a82a6'); ink(LAMP, 1, 1.3); }); for (let n = 0; n < 3; n++) seg(x + 7 + n * 2, y + 6 + n * 3, x + 11 + n * 2, y + 2 + n * 3, '226,96,84', 0.95, 1.6); }
    },
    run({ s, now }) {
      day(0.36); lake(140, now, 0.3); path([[L, 176], [0, 178], [140, 170], [300, 164], [420, 160], [R, 158], [R, 700], [L, 700]]); g.closePath(); fill('#33292e'); ink(EARTH, 0.9, 1.4); boat(30, 176, 0.56, 0.03, { sail: 0 }); for (const [a, b, k] of [[352, 176, 0.42], [388, 180, 0.46], [440, 182, 0.5], [520, 186, 0.6]]) tomb(a, b, k);
      const P = curve([356, 178], [330, 220], [220, 190], [146, 240]), t = ramp(s, 0, 4.6), d = ramp(s, 4.4, 5.6), [x, y] = P(t), k = lerp(0.45, 1, t); prints(P, t, MAN, 1, 0.06); haze(92, 226, 110, 66, 0.9); gold(92, 226, 1, 9); rings(92, 226, 0.8, GOLD, 3, 16, now); twelve(48, 234, 26, 14, 1, 3.6);
      for (let n = 0; n < 5; n++) { const [a, b] = P(Math.max(0, t - 0.06 - n * 0.045)); shade(a + 6 * d, b - 12 * k - d * 6, 9 * k, 0.95, now, n * 2); } man(x, y - (1 - d) * 6 * k - Math.abs(Math.sin(s * 7)) * 5 * (1 - ramp(s, 4, 4.8)) + d * 7, 0.95, 6.6 * k); if (d > 0.3) { ell(146, 254, 20, 4); ink(MAN, d, 1.4); say(140, 244, Math.PI * 1.1, now, d, MAN, 36); }
    },
    out({ s, now, p }) {
      day(0.28); hills(176, L, R, 0.7); g.fillStyle = '#33292e'; g.fillRect(L, 184, R - L, 500); seg(L, 184, R, 184, EARTH, 0.9, 1.3); const x = 250, y = 236, q = p.tug, w = Math.sin(now * 5) * 3 * q; haze(98, 212, 120, 80, 0.9); gold(98, 212, 1, 10); rings(98, 212, 0.8, GOLD, 3, 18, now); for (let n = 0; n < 3; n++) say(98, 212, 0.16, now + n * 0.3, p.ask > 0.5 ? 0.9 : 0.5, GOLD, 100);
      // 一大团影被往外拉，底下还勾着那个人
      for (let n = 0; n < 6; n++) { const a = -Math.PI * (0.12 + n * 0.14), d = lerp(13, 42, q) + (n % 2) * 8; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * d * 0.4 + w, y + Math.sin(a) * d * 0.5, x + Math.cos(a) * d + 14 * q + w, y + Math.sin(a) * d * 1.3); ink(RED, 0.75 * q, 2.2); shade(x + Math.cos(a) * d + 14 * q + w, y + Math.sin(a) * d * 1.3, lerp(10, 13, q), 0.95, now, n * 2); } man(x + w * 0.4, y, 0.6 + 0.4 * q, lerp(5.6, 7.4, q)); if (p.ask > 0.02) for (let n = 0; n < 5; n++) { const e = (now * 0.4 + n / 5) % 1; light(lerp(112, 226, e), lerp(212, 206, e) - Math.sin(e * 3.1) * 16, 2.2, GOLD, p.ask * Math.sin(Math.PI * e)); }
    },
    legion({ s, now }) {
      day(0.28); hills(126, L, R, 0.7); g.fillStyle = '#33292e'; g.fillRect(L, 132, R - L, 500); seg(L, 132, R, 132, EARTH, 0.9, 1.3); gold(44, 230, 1, 9); haze(44, 230, 80, 56, 0.9);
      // 从一个人身上一排一排出来，像行军的队伍，一直排到山边
      const P = curve([118, 250], [330, 268], [420, 176], [150, 136]); for (let r = 22; r >= 0; r--) { const t = r / 22, q = ramp(s, r * 0.24, r * 0.24 + 1); if (q <= 0.02) continue; const [x, y] = P(t), k = lerp(1, 0.3, t ** 0.8), [u, v] = P(Math.min(1, t + 0.02)), d = Math.atan2(v - y, u - x); for (let n = 0; n < 4; n++) { const e = (n - 1.5) * 17 * k; shade(x - Math.sin(d) * e * 0.9 + (n % 2) * 3, y + Math.cos(d) * e * 0.75 - 6 * k, 9.4 * k * q, 0.95, now, r * 3 + n); } } man(96, 250, 0.9, 7);
    },
    cling({ s, now }) {
      day(0.3); far(128, 0.9); ground(134, '#33292e'); lake(134, now); path([[L, 160], [60, 166], [190, 158], [330, 164], [R, 156], [R, 700], [L, 700]]); g.closePath(); fill('#33292e'); ink(EARTH, 1, 1.5); town(330, 172, 0.46, 1, now); town(-110, 176, 0.5, 1, now); for (const [a, b] of [[236, 178], [272, 182]]) tomb(a, b, 0.4); const k = ramp(s, 0.4, 5);
      const gx = 200, gy = 216; haze(gx, gy, 110, 60, 0.9); gold(gx, gy, 1, 9); rings(gx, gy, 0.7, GOLD, 2, 16, now); // 都趴低，紧紧抓着这块地
      for (let n = 0; n < 26; n++) { const a = Math.PI * (-0.12 + (n / 25) * 1.24), m = n % 2, d = lerp(1.7, 1, k), x = gx + Math.cos(a) * (98 + m * 46) * d, y = gy + 6 + Math.sin(a) * (34 + m * 16) * d; for (let e = -1; e <= 1; e++) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + e * 5, y + 7, x + e * 10, y + 11 * k + 2); ink(RED, 0.8 * k, 1.5); } shade(x, y - lerp(16, 0, k), lerp(11, 8, k), 0.95, now, n * 2); } man(gx + 40, gy + 26, 0.8, 5.6);
    },
    herd({ s, now, p, B }) {
      day(0.5); lake(196, now); const run = B.run ? s : -1; path([...TOP, [R, 700], [EDGE - 10, 700]]); g.closePath(); fill('#2c3a3e'); ink(LEAF, 0.8, 1.5); g.save(); path([...TOP, [R, 700], [EDGE - 10, 700]]); g.closePath(); g.clip(); for (let n = 0; n < 90; n++) { const [a, b] = RND[n + 90], x = 200 + a * 610, y = topAt(x) + 6 + b * 130; seg(x, y, x - 2, y - 6, LEAF, 0.4, 0.8); seg(x, y, x + 3, y - 5, LEAF, 0.4, 0.8); } for (let n = 0; n < 12; n++) { const [a, b, c] = RND[n + 40]; path([[EDGE + a * 24, 170 + b * 90], [EDGE + 8 + a * 24, 166 + b * 90 - c * 6], [EDGE + 24 + a * 24, 173 + b * 90]]); ink(PALE, 0.5, 0.9); } g.restore();
      const wet = run > 0 ? ramp(run, 2, 7) : 0; for (const [hx, v] of HERD) { const y0 = topAt(hx) + 5 + v * 112, k = 0.95 + v * 0.75; if (run < 0) { piglet(hx + (p.ask > 0.01 ? 0 : 60 * (1 - ramp(s, 0, 6.5))), y0 + Math.max(0, Math.sin(now * 2 + hx)) * 0.8, k, 1, (hx * 7) % 2 > 1 ? 1 : -1); continue; } const d = run * 150 - (hx - 200) * 0.16, x = hx - Math.max(0, d); if (x > EDGE + 6) piglet(x, topAt(Math.max(200, x)) + 5 + v * 112 * cl((x - EDGE) / 90) - Math.abs(Math.sin(now * 13 + hx)) * 3, k, 1, -1, p.ask > 0.5 ? '206,96,88' : undefined); else { const f = (EDGE + 6 - x) / 150; if (f < 0.5) { const q = f / 0.5; at(EDGE - 4 - q * 40 * (0.4 + v), lerp(160, 222 + v * 30, q * q), -q * 2, () => piglet(0, 0, k, 1, -1, '206,96,88')); } } }
      if (run < 0) { for (const [a, b] of [[244, 216], [296, 238], [358, 212], [430, 240]]) pig(a + (p.ask > 0.01 ? 0 : 150 * (1 - ramp(s, 0, 5.4))), b, 0.72, -1, now, p.ask > 0.01 ? 1 : ramp(s, 4.6, 6)); }
      if (wet) { for (let n = 0; n < 60; n++) { const [a, b, c] = RND[n + 20], x = 52 + a * 120, y = 206 + b * 52, q = (now * 0.5 + c) % 1; ell(x, y, 4 + q * 16, 1.4 + q * 5); ink(LAMP, 0.95 * wet * (1 - q), 1.5); if (n % 3 === 0) { seg(x, y - 2, x - 3, y - 10 - 8 * q, LAMP, 0.7 * wet * (1 - q), 1.2); seg(x + 2, y - 2, x + 6, y - 8 - 8 * q, LAMP, 0.7 * wet * (1 - q), 1.2); } } for (let n = 0; n < 26; n++) { const [a, b] = RND[n + 120], x = 58 + a * 108, y = 210 + b * 44, z = 1 - 0.45 * ramp(run, 6, 8); ell(x, y, 7, 5 * z, 0, Math.PI, TAU); fill(`rgba(176,112,108,${wet})`); ell(x - 7, y - 1.5 * z, 2.6, 2.6 * z, 0, Math.PI, TAU); fill(`rgba(176,112,108,${wet})`); seg(x - 12, y, x + 10, y, LAMP, wet, 1.2); } for (let n = 0; n < 70; n++) { const [a, b, c] = RND[n + 60], x = 200 + a * 420, y = topAt(x) + 10 + b * 100; ell(x, y, 2, 1.1, -0.5 + c); fill(`rgba(18,24,30,${0.8 * wet})`); } }
      // 影：先在坡底求，然后进到猪群里
      if (run < 1.6) { const q = run < 0 ? 0 : ramp(run, 0, 1.4); for (let n = 0; n < 16; n++) { const sx = 66 + (n % 6) * 16 - Math.floor(n / 6) * 4, sy = 168 - Math.floor(n / 6) * 24, tx = 230 + (n * 47) % 190, ty = topAt(tx) + 20 + (n * 31) % 70; shade(lerp(lerp(sx - 130, sx, p.ask), tx, q), lerp(sy, ty, q) - Math.sin(q * 3.1) * 30, 9 * (1 - q * 0.7), p.ask, now, n * 2); } if (run < 0 && p.ask > 0.3) for (let n = 0; n < 3; n++) say(160, 146, -0.12, now + n * 0.3, p.ask * 0.9, RED, 60); }
      path([[L, 246], [0, 248], [44, 256], [66, 276], [70, 700], [L, 700]]); g.closePath(); fill('#33292e'); ink(EARTH, 1, 1.5); haze(16, 252, 70, 40, 0.9); gold(16, 250, 1, 7.4); man(42, 256, run > 1.4 ? 1 : 0.6, 5.4);
    },
    report({ s, now }) {
      day(0.4); far(140, 0.9); ground(146, '#1a2340'); grass(160, 100, now); const P = curve([400, 268], [280, 262], [230, 206], [150, 184]), Q = curve([400, 268], [330, 240], [350, 200], [330, 168]); road(P, 26, 10); road(Q, 18, 5); const k = ramp(s, 2.6, 6);
      for (const [x, y, q] of [[-160, 184, 0.9], [-30, 180, 0.8], [66, 176, 0.84]]) house(x, y, q, now, { lit: k, open: k }); for (const [x, y, q] of [[330, 166, 0.34], [388, 162, 0.3], [470, 164, 0.34]]) house(x, y, q, now, { lit: k, open: k }); olive(284, 176, 0.6, now);
      for (const [C, n0] of [[P, 0], [Q, 1]]) for (let n = 0; n < 2; n++) { const t = ramp(s, n * 0.4, 3 + n * 0.4) * (0.9 - n * 0.16), [x, y] = C(t); if (!n) prints(C, t, LAMP, 0.9); folk(x, y - 5 - Math.abs(Math.sin(s * 8 + n + n0)) * 4 * (1 - ramp(s, 3, 3.6)), 1, 4.4); if (!n) say(x, y - 5, Math.PI + 0.3, now, 1, LAMP, 40); } for (let n = 0; n < 30; n++) { const t = ramp(s, 3 + RND[n][0] * 1.6, 6.8) * (0.2 + RND[n][1] * 0.6), [x, y] = P(0.95 - t); folk(x + (RND[n][2] - 0.5) * 20, y + (RND[n][3] - 0.5) * 16, ramp(s, 3 + RND[n][0], 4 + RND[n][0]), 3); }
      at(364, 250, 0.7, () => { seg(0, 16, 0, -22, GRAIN, 1, 2.4); g.beginPath(); g.arc(5, -22, 5, Math.PI, TAU); ink(GRAIN, 1, 2.4); });
    },
    sane({ s, now }) {
      day(0.6); hills(140, L, R, 0.8); g.fillStyle = '#33292e'; g.fillRect(L, 148, R - L, 500); seg(L, 148, R, 148, EARTH, 0.9, 1.3); tomb(340, 158, 0.6); tomb(396, 160, 0.6); haze(186, 186, 150, 66, 1); gold(150, 176, 1, 9.6); rings(150, 176, 0.8, GOLD, 2, 17, now);
      // 光不再抖，安静地待在耶稣旁边；一件衣服叠好平放在另一侧，再过去是断掉的锁链
      alpha(ramp(s, 0.3, 2.6), () => folded(270, 218, 24, 3)); man(190, 182, 1, 8.4); chain(326, 212, 362, 218, 5, 5, 0.9); cuff(376, 214, 0.4);
      const c = ramp(s, 0.6, 3.6), b = ramp(s, 4, 6); for (let n = 0; n < 46; n++) { const [u, v, w] = DISC[n], x = 206 + u * 190, y = lerp(300, 256, c) + v * 15 + b * 10; folk(x + Math.sin(now * 9 + n) * b, y, 0.95, 3.4 + w); } if (b > 0.05) for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(206, 262, 190 - n * 8, 32 - n * 5, 0, Math.PI * 1.12, Math.PI * 1.88); ink(LAMP, 0.45 * b, 1); }
    },
    leave({ s, now }) {
      day(0.5); lake(150, now); path([[L, 262], [-40, 250], [90, 240], [170, 214], [250, 196], [400, 184], [R, 170], [R, 700], [L, 700]]); g.closePath(); fill('#33292e'); ink(EARTH, 1, 1.5); town(330, 192, 0.5, 1, now); town(520, 188, 0.6, 1, now);
      const t = ramp(s, 1.4, 6.4), gx = lerp(262, 120, t), gy = lerp(222, 236, t); boat(60, 224, 0.62, Math.sin(now) * 0.02, { sail: 0.1 }); crowd(lerp(384, 256, t), 240, 84, 26, 58, now); for (let n = 0; n < 5; n++) say(lerp(312, 184, t), 226 + n * 6, Math.PI, now + n * 0.23, 0.6, LAMP, 34); twelve(gx - 24, gy + 4, 24, 12, 1, 3.4); haze(gx, gy, 60, 40, 0.8); gold(gx, gy, 1, 7.6); prints((q) => [lerp(262, gx, q), lerp(234, gy + 10, q)], t, GOLD, 0.9, 0.1); man(gx + 24, gy + 14, 1, 5.6);
    },
    bank({ s, now, p }) {
      day(0.56); lake(150, now); const b = p.beg * (1 - p.go) * (p.go > 0.01 ? 1 : ramp(s, 2.8, 4)), t = p.go > 0.01 ? ramp(s, 1.4, 6.8) : 0; path([[L, 236], [60, 242], [170, 250], [210, 214], [280, 190], [400, 178], [R, 168], [R, 700], [L, 700]]); g.closePath(); fill('#2c3040'); ink(EARTH, 1, 1.5); const P = curve([176, 226], [236, 236], [270, 196], [352, 182]); road(P, 16, 6); house(362, 186, 0.66, now, { lit: 0.4 + 0.6 * p.go, open: 0.4 + 0.6 * p.go }); for (const [a, c] of [[350, 190], [370, 193], [384, 190]]) light(a, c, 3, PEACH, 0.5 + 0.5 * p.go);
      boat(92, 230, 0.9, Math.sin(now) * 0.02, { sail: 0.3, people: aboard(-46) }); const [mx, my] = p.go > 0.01 ? P(t * 0.92) : [lerp(300, 176, ramp(s, 0, 3.4)), lerp(192, 226, ramp(s, 0, 3.4))]; if (b > 0.05) { for (let n = 0; n < 2; n++) { g.beginPath(); g.moveTo(mx - 6, my - 4 - n * 3); g.quadraticCurveTo(120, 178 - n * 6, 58, 198 - n * 3); ink(MAN, 0.9 * b * (1 - n * 0.4), 1.8); } say(mx, my - 4, Math.PI * 1.08, now, b, MAN, 44); }
      if (p.go > 0.02) { prints(P, t * 0.92, MAN, 1, 0.07); g.beginPath(); for (let q = 0; q <= p.go; q += 0.03) g.lineTo(lerp(56, 352, q), lerp(198, 160, q) - Math.sin(q * 3.1) * 40); ink(GOLD, 0.7 * p.go, 1.4); for (let n = 0; n < 6; n++) { const q = (now * 0.16 + n / 6) % 1; light(lerp(56, 352, q), lerp(198, 160, q) - Math.sin(q * 3.1) * 40, 2.2, GOLD, p.go * Math.sin(Math.PI * q)); } } man(mx, my - 4, 1, 6.6);
    },
    ten({ s, now }) {
      day(0.55); far(108, 0.9); ground(114, '#1e2744'); grass(130, 130, now); const C = [[36, 256, 0.62], [116, 236, 0.5], [214, 258, 0.6], [318, 240, 0.54], [376, 204, 0.46], [290, 188, 0.42], [196, 196, 0.4], [96, 180, 0.38], [170, 150, 0.3], [292, 142, 0.28]]; path(C.map(([x, y]) => [x, y + 3])); ink('120,108,112', 0.9, 6); path(C.map(([x, y]) => [x, y + 3])); ink(GOLD, 0.5, 0.9); const t = (s / 7.4) * 9.2; C.slice().reverse().forEach(([x, y, k], m) => { const n = 9 - m, q = cl(t - n + 0.4); haze(x, y - 10 * k, 90 * k, 50 * k, q); town(x, y, k * 0.62, lerp(0.05, 1, q), now + n); if (q > 0.2) for (let e = 0; e < 5; e++) folk(x + (e - 2) * 11 * k, y + 8 * k + (e % 2) * 3, q, 2.2); }); const n = Math.min(8, Math.floor(t)), q = Math.min(1, t - n), [a, b] = C[n], [c, d] = C[n + 1], x = lerp(a, c, q), y = lerp(b, d, q); waves(x, y, now, 0.9, 50, MAN, 3); man(x, y, 1, 6.6);
    },
    back({ s, now }) {
      day(0.6); lake(128, now); const t = ramp(s, 0, 4), x = lerp(330, 206, t), y = lerp(150, 200, t); path([[L, 214], [40, 218], [130, 236], [230, 238], [330, 222], [R, 208], [R, 700], [L, 700]]); boat(x, y, lerp(0.4, 0.84, t), Math.sin(now) * 0.02, { sail: 1 - t * 0.8, people: aboard() }); path([[L, 214], [40, 218], [130, 236], [230, 238], [330, 222], [R, 208], [R, 700], [L, 700]]); g.closePath(); fill('#3a3238'); ink(EARTH, 1, 1.5);
      for (let n = 0; n < 110; n++) { const [a, b, c] = RND[n], e = n % 2 ? 1 : -1, q = ramp(s, a * 2.4, 3.4 + a * 2.4), ex = 200 + e * (14 + b * 190), ey = 250 + c * 34 - Math.abs(ex - 200) * 0.09; folk(lerp(200 + e * 420, ex, q), ey, 0.95, 2.6 + RND[n][3]); } house(-120, 214, 0.7, now); house(26, 214, 0.44, now); house(378, 212, 0.44, now); house(520, 206, 0.7, now);
    },
    jairus({ s, now, p }) { g.save(); push(g, p.near, 1.5, 196, 168);
      day(0.5); far(150, 0.8); ground(156, '#1a2340'); pool(156, now, '#1d3660', 0.3); ground(180, '#1f2744'); // 会堂：一间平顶石屋
      g.beginPath(); g.rect(272, 74, 300, 112); fill('#1b2748'); ink(PALE, 0.95, 1.5); for (let y = 84, m = 0; y < 186; y += 10, m++) { seg(272, y, 572, y, PALE, 0.17, 0.6); for (let x = 272 + (m % 2) * 13; x < 572; x += 26) seg(x, y, x, y + 10, PALE, 0.13, 0.6); } seg(264, 72, 580, 72, GOLD, 1, 4); g.beginPath(); g.rect(320, 116, 34, 70); fill('rgba(240,196,118,0.85)'); ink(GOLD, 1, 1.6); seg(312, 115, 362, 115, EARTH, 1, 4);
      const f = p.fall, k = p.girl > 0.01 ? 1 : ramp(s, 0, 3), d = p.girl > 0.01 ? 1 : ramp(s, 2.8, 4), x = lerp(334, 186, k), y = lerp(lerp(192, 220, k), 246, d); crowd(130, 236, 170, 34, 62, now, { skip: (a, b) => Math.hypot((a - 150) / 1.6, b - 228) < 34 }); haze(126, 218, 80, 50, 0.9); gold(126, 218, 1, 9); prints((q) => [lerp(334, 192, q), lerp(200, 236, q)], k, TEAL, 0.9, 0.08); light(x, y - 4, 7, TEAL, 1); if (d > 0.3) { ell(x, y + 6, 19, 4); ink(TEAL, d, 1.4); say(x - 4, y - 6, Math.PI * 1.14, now, d, TEAL, 40); }
      if (p.girl > 0.02) alpha(p.girl, () => { haze(196, 104, 92, 62, 0.6, TEAL); g.beginPath(); g.moveTo(192, 236); g.quadraticCurveTo(214, 190, 200, 146); g.setLineDash([3, 5]); ink(TEAL, 0.8, 1.3); g.setLineDash([]); g.globalAlpha *= 0.9; cot(196, 126, 48); const b = 0.6 + 0.25 * Math.sin(now * 5) * Math.sin(now * 2.1) - ramp(s, 1, 6) * 0.25; light(188, 123, 5, CHILD, b); oil(262, 126, 0.9, now, 0.5); }); g.restore();
    },
    lane({ s, now }) {
      day(0.5); ground(172, '#22284a'); for (const e of [-1, 1]) for (let n = 3; n >= 0; n--) house(200 + e * (118 + n * 118), 186 - n * 3, 1.05, now); // 两排房子中间一条窄巷
      const t = ramp(s, 0, 7), gx = lerp(110, 262, t), gy = 226; for (let n = 0; n < 124; n++) { const [u, v, w] = DISC[n]; let x = gx - 26 + u * 168, y = 230 + v * 40; const d = Math.hypot((x - gx) / 1.3, y - gy), m = 15 + Math.sin(now * 3 + n) * 2; if (d < m) { const q = m / Math.max(3, d); x = gx + (x - gx) * q; y = gy + (y - gy) * q; } folk(x + Math.sin(now * 2.4 + n) * 1.6, y, 0.95, 2.9 + w * 0.8); } light(gx + 28, gy - 6, 6.4, TEAL, 1); light(gx - 17, gy + 9, 4.8, SEEK, 1); light(gx - 14, gy - 12, 4.8, LAMP, 1); haze(gx, gy, 60, 40, 0.9); gold(gx, gy, 1, 7.6);
    },
    years({ s, now }) {
      room(204, { bright: 0.9 }); // 窗外一棵树：十二回绿了又落
      const y = Math.min(11.99, s / 0.62), n0 = Math.floor(y), u = y - n0, leaf = n0 > 11 || s > 7.4 ? 0 : Math.sin(Math.PI * u); g.save(); g.beginPath(); g.rect(212, 70, 124, 100); fill('#22365e'); g.clip(); haze(274, 150, 110, 60, 0.6, EARTH); g.fillStyle = '#1c2a3e'; g.fillRect(200, 154, 160, 30); shape([[266, 172], [270, 136, 262, 112]]); ink('126,94,66', 1, 6); for (const [a, b, c, d] of [[266, 132, 234, 100], [265, 122, 296, 92], [263, 114, 254, 84], [244, 110, 226, 112], [284, 104, 308, 106], [278, 110, 290, 128]]) seg(a, b, c, d, '126,94,66', 1, 2.6); for (let n = 0; n < 46; n++) { const [a, b, c] = RND[n + 30], q = leaf * (0.7 + c * 0.5); ell(224 + a * 88, 82 + b * 46, 5 * q, 3.4 * q, a * 6); fill(u < 0.5 ? 'rgba(110,170,120,0.95)' : 'rgba(210,150,80,0.95)'); } if (u > 0.5 || s > 7.4) for (let n = 0; n < 9; n++) { ell(222 + RND[n][0] * 96, s > 7.4 ? 160 : 120 + ((now * 40 + n * 13) % 40), 3, 1.8, n); fill('rgba(210,150,80,0.95)'); } g.restore(); for (const [a, b, w, h] of [[200, 58, 148, 14], [200, 70, 13, 102], [335, 70, 13, 102], [194, 168, 160, 10]]) { g.beginPath(); g.rect(a, b, w, h); fill('#3a3f5c'); ink(PALE, 0.9, 1.2); }
      for (let n = 0; n < 12; n++) { const q = cl(y - n), x = 62 + (n % 4) * 15 + Math.floor(n / 4) * 1, yy = 84 + Math.floor(n / 4) * 24; seg(x, yy, x + (n % 3) - 1, yy + 14 * q, LAMP, q > 0 ? 1 : 0, 2.6); } const k = s / 8; thread(150, 226, lerp(18, 130, k), 1, -1); wife(152, 222, lerp(1, 0.66, k), 7); g.beginPath(); shape([[166, 252], [206, 244, 260, 250], [262, 258, 166, 260]]); g.closePath(); fill('#5a4a34'); ink('226,190,132', 0.9, 1.1); jar(300, 250, 36, 0.9);
    },
    doctors({ s, now }) {
      day(0.4); ground(182, '#1c2442'); const X = [40, 144, 248, 352], t = Math.min(3, Math.floor(s / 1.7)), u = cl((s - t * 1.7) / 0.9), x = t ? lerp(X[t - 1], X[t], u) + 6 : lerp(-40, 46, u), k = cl(s / 6.8); for (let n = -3; n < 7; n++) lhouseAt(40 + n * 104, now); X.forEach((a, n) => { light(a - 6, 190, 4.6, LAMP, 1); jar(a - 34, 206, 22, 1); jar(a - 24, 210, 16, 1); for (let m = 0; m < 3; m++) { g.beginPath(); g.moveTo(a + 26 + m * 5, 208); g.quadraticCurveTo(a + 25 + m * 5, 198, a + 21 + m * 8, 192); ink(LEAF, 1, 1.5); } for (let m = 0; m < 4; m++) { const q = cl((s - n * 1.7 - 0.8 - m * 0.1) / 0.6); if (q > 0) coin(lerp(a + 14, a - 8 + (m % 2) * 10, q), lerp(228, 215 - (m > 1 ? 5 : 0), q) - Math.sin(q * 3.1) * 20, 5, 0.5, 1, GOLD); } }); thread(x, 236, lerp(24, 84, k), 1, -1); wife(x, 232, lerp(1, 0.55, k), lerp(7, 5.4, k)); purse(x + 20, 252, 0.9, 1 - k);
    },
    behind({ s, now }) {
      day(0.45); ground(150, '#22284a'); for (let n = -3; n < 6; n++) house(60 + n * 128, 162, 0.72, now); const gx = 258, gy = 214, P = curve([48, 262], [110, 180], [160, 270], [236, 222]), t = ramp(s, 0.4, 5.8), [x, y] = P(t); for (let n = 0; n < 130; n++) { const [u, v, w] = DISC[n]; let a = 214 + u * 210, b = 220 + v * 50; const d0 = Math.hypot((a - gx) / 1.3, b - gy); if (d0 < 16) { const q = 16 / Math.max(3, d0); a = gx + (a - gx) * q; b = gy + (b - gy) * q; } const d = Math.hypot(a - x, b - y); if (d < 15) { const q = 15 / Math.max(3, d); a = x + (a - x) * q; b = y + (b - y) * q; } folk(a, b, 0.85, 2.8 + w * 0.8); }
      for (const m of [0]) { path(Array.from({ length: 41 }, (_, n) => P((n / 40) * t))); ink(PEACH, 0.75, 1.8); } haze(gx, gy, 70, 44, 0.9); gold(gx, gy, 1, 8.4); light(gx + 34, gy - 6, 6.2, TEAL, 1); light(gx + 16, gy + 16, 4.6, SEEK, 1); haze(x, y, 34, 26, 0.9, PEACH); wife(x, y, 0.9, 6); if (t > 0.98) { g.beginPath(); g.moveTo(x, y); g.lineTo(gx - 6, gy + 3); ink(PEACH, 1, 2.2); }
    },
    dry({ s, now }) {
      const k = ramp(s, 1.4, 5); day(0.3); haze(170, 90, 260, 200, 0.5 + 0.5 * k); ground(238, '#22284a'); crowd(330, 262, 90, 14, 20, now, { a: 0.35, r: 4 }); crowd(40, 262, 70, 14, 16, now, { a: 0.35, r: 4 });
      // 外衣的一角，垂着穗子
      shape([[-60, -60], [30, -40, 150, -60], [168, 40, 158, 118], [150, 170, 170, 190], [120, 204, 70, 186], [20, 176, -20, 196], [-60, 190, -60, -60]]); g.closePath(); fill('#8a7c5c'); ink('240,222,176', 1, 1.8); for (const [a, b, c] of [[24, 10, 30], [62, -6, 70], [98, 8, 104], [132, 0, 134]]) { g.beginPath(); g.moveTo(a, -50); g.bezierCurveTo(a + 8, 40, a - 10, 110, c, 184); ink('70,58,40', 0.6, 2); g.beginPath(); g.moveTo(a + 6, -50); g.bezierCurveTo(a + 14, 40, a - 4, 110, c + 5, 184); ink('240,222,176', 0.35, 1.2); } g.beginPath(); g.moveTo(-30, 176); g.quadraticCurveTo(60, 162, 162, 172); ink('90,118,190', 1, 3.4); at(168, 189, 0, () => { const w = Math.sin(now * 1.5) * 1.5 + 5 * ramp(s, 0.6, 1.6); ell(0, 2, 4.4, 4.4); fill('#e8dcb8'); ink('120,96,60', 1, 1); for (let n = -3; n <= 3; n++) { g.beginPath(); g.moveTo(n * 0.8, 5); g.quadraticCurveTo(n * 2 + w * 0.4, 18, n * 2.6 + w, 34); ink(n === 2 ? '110,140,220' : '240,226,186', 1, 1.8); } });
      const hx = lerp(262, 196, ramp(s, 0, 1.4)), hy = 218; thread(hx + 4, hy + 4, 120, 1 - k, 1); for (let n = 0; n < 7; n++) { const q = (now * 0.5 + n / 7) % 1; light(lerp(172, hx, q), lerp(196, hy, q), 2.4, GOLD, k * Math.sin(Math.PI * q)); } haze(hx, hy, 90 * k + 20, 60 * k + 14, 0.5 + 0.5 * k, k > 0.5 ? GOLD : PEACH); wife(hx, hy, lerp(0.6, 1, k), lerp(6, 10, k)); if (k > 0.1) for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU + 0.2; seg(hx + Math.cos(a) * 17, hy + Math.sin(a) * 17, hx + Math.cos(a) * (17 + (n % 2 ? 8 : 14) * k), hy + Math.sin(a) * (17 + (n % 2 ? 8 : 14) * k), CHILD, k, 1.5); }
    },
    turn({ s, now, p }) {
      day(0.4); ground(120, '#22284a'); for (let n = -3; n < 6; n++) house(60 + n * 128, 134, 0.6, now); const x = 200, y = 204, wx = 306, wy = 236, m = p.many, l = p.look, sweep = l > 0.02 ? -Math.PI * 0.9 + ramp(s, 0.4, 5.6) * Math.PI * 2.02 : 0, TA = Math.atan2((wy - y) * 2.2, wx - x) + 0;
      for (let n = 0; n < 128; n++) { const [u, v, w] = DISC[n]; let a = x + u * 190, b = y + 8 + v * 66; const d = Math.hypot((a - x) / 1.4, b - y), mn = 26; if (d < mn) { const q = mn / Math.max(3, d); a = x + (a - x) * q; b = y + (b - y) * q; } if (Math.hypot(a - wx, b - wy) < 14) continue; let br = 0.62; if (l > 0.02) { let da = Math.atan2((b - y) * 2.2, a - x) - sweep; da = Math.atan2(Math.sin(da), Math.cos(da)); br = 0.42 + 0.58 * Math.exp(-da * da * 9); } if (m > 0.02 && n % 3 === 0) { const q = m * (0.75 + 0.25 * Math.sin(now * 3 + n)); g.beginPath(); g.moveTo(a, b); g.lineTo(lerp(a, x, 0.86 * q), lerp(b, y, 0.86 * q)); ink(LAMP, 0.55 * m, 1.1); } folk(a, b, lerp(br, 1, m), 3 + w * 0.8 + (br > 0.8 ? 1 : 0)); }
      for (const [a, b, c] of [[-26, -8, SEEK], [-22, 10, LAMP], [24, -12, LAMP], [2, 18, SEEK]]) light(x + a, y + b, 4.8, c, 1); if (m > 0.3) for (const e of [-26, 24]) say(x + e, y - 10, e < 0 ? 0.3 : Math.PI - 0.3, now, m, LAMP, 18); light(x + 42, y - 14, 6, TEAL, 0.9); haze(x, y, 90, 56, 0.9); gold(x, y, 1, 8.8);
      const pw = p.power * (1 - m) * (1 - l); if (pw > 0.02) { const e = ramp(s, 0.8, 4); for (let m = 0; m < 16; m++) { const t = (now * 0.35 + m / 16) % 1; ell(lerp(x + 12, wx - 10, t), lerp(y, wy, t) - Math.sin(t * Math.PI) * 14 + Math.sin(m * 2.1) * 3, 2.5, 2.5); fill(`rgba(255,236,190,${e * pw * Math.sin(Math.PI * t)})`); } haze(wx, wy, 44 * e, 34 * e, e, PEACH); } if (l > 0.02) { const q = ramp(s, 5, 6.4); haze(wx, wy, 50 * q, 36 * q, q, PEACH); wife(wx, wy, 0.35 + 0.65 * q, 6 + q * 1.6); if (q > 0.1) { for (let m = 0; m < 8; m++) { const t = (now * 0.4 + m / 8) % 1; ell(lerp(x + 12, wx - 12, t), lerp(y + 3, wy - 3, t), 1.8, 1.8); fill(`rgba(${GOLD},${q * Math.sin(Math.PI * t)})`); } } } else wife(wx, wy, lerp(0.6, 1, pw), 6.4);
    },
    truth({ s, now, p }) {
      const c = p.peace; day(0.5 + 0.4 * c); far(140, 0.8); ground(146, '#22284a'); const gx = 158, gy = 206; for (let n = 0; n < 96; n++) { const a = RND[n][0] * TAU, d = 1 + RND[n][1] * 0.9, x = 200 + Math.cos(a) * 122 * d, y = 214 + Math.sin(a) * 40 * d; if (c > 0.2 && x > 270 && Math.abs(y - 224) < 20) continue; folk(x, y, 0.75, 3 + RND[n][2]); } haze(gx, gy, 100, 64, 1); gold(gx, gy, 1, 9.6); rings(gx, gy, 0.7, GOLD, 2, 17, now); const t = ramp(s, 2, 6.4) * (c > 0.02 ? 1 : 0), sh = (1 - c) * Math.sin(now * 17) * 1.6, w0 = c > 0.02 ? 1 : ramp(s, 0.3, 3.4), x = lerp(lerp(330, 226, w0), 352, t) + sh, y = lerp(lerp(lerp(212, 232, w0), 226, c), 222, t), told = p.tell * (c > 0.02 ? 1 : ramp(s, 3.4, 5));
      if (c < 0.5) prints((q) => [lerp(330, x, q), lerp(222, y + 10, q)], w0, PEACH, 0.9, 0.12); if (told > 0.05) { ell(228, 242, 21, 4.6); ink(PEACH, told, 1.5); for (let n = 0; n < 9; n++) { const q = (now * 0.24 + n / 9) % 1; light(lerp(222, gx + 12, q), lerp(228, gy, q) - Math.sin(q * 3.1) * (14 + (n % 3) * 7), 2.4, PEACH, told * Math.sin(Math.PI * q)); } } if (c > 0.02) { prints((q) => [lerp(232, 350, q), 236 - q * 5], t, PEACH, 1, 0.09); haze(x, y, 90 * c, 60 * c, c, PEACH); haze(404, 200, 150, 90, c * 0.8); say(gx, gy, 0.1, now, c, GOLD, 60); } wife(x, y, 1, lerp(6.4, 8.4, c));
    },
    news({ s, now, p }) {
      const w = p.trust; day(0.36); far(150, 0.8); ground(156, '#1c2442'); const P = curve([396, 186], [330, 190], [280, 236], [186, 234]); road(P, 10, 26); house(376, 184, 0.92, now, { lit: 0, open: 0 }); ring(376, 146, 5, CHILD, 0.9, 1.4); const k = w > 0.01 ? 1 : ramp(s, 0, 3.2), d = w > 0.01 ? 1 : ramp(s, 3.2, 5.4); for (let n = 0; n < 3; n++) { const [x, y] = P(k * (0.86 - n * 0.09)); if (!n) prints(P, k * 0.84, LAMP, 0.9); folk(x, y - 5, 1, 4.4); if (!n && k > 0.9) say(x, y - 5, Math.PI, now, 1 - w * 0.8, LAMP, 44); }
      crowd(28, 230, 84, 34, 34, now, { a: 0.7 }); haze(110, 212, 90, 60, 0.9); gold(110, 212, 1, 9); const b = lerp(lerp(1, 0.28, d), 1, w); if (w > 0.02) { haze(152, 226, 60 * w, 44 * w, w, GOLD); say(110, 212, 0.3, now, w, GOLD, 34); } light(152, 226 + (1 - b) * 8, lerp(5, 8, b), TEAL, Math.max(0.35, b)); if (b < 0.7) ring(152, 226 + (1 - b) * 8, 10, TEAL, 0.5 * d * (1 - w), 1);
    },
    three({ s, now }) {
      day(0.32); far(146, 0.8); ground(152, '#1c2442'); const P = curve([80, 240], [190, 262], [250, 196], [352, 184]); road(P, 28, 8); house(366, 186, 0.98, now, { lit: 0.35, open: 0.4 }); const t = ramp(s, 1.4, 6.4); for (let n = 0; n < 70; n++) { const [u, v, w] = DISC[n]; folk(24 + u * 90, 226 + v * 38, 0.8, 2.8 + w); }
      // 人群留在这一边
      const k = ramp(s, 0.2, 1.4); for (let n = 0; n < 3; n++) { g.beginPath(); g.ellipse(20, 226, 104 + n * 6, 48 + n * 3, 0, -0.75, 0.75); ink(GOLD, k * (0.9 - n * 0.28), 1.6); } const B0 = 0.22; [[0, GOLD, 7.8], [0.05, TEAL, 6.4], [0.12, SEEK, 5], [0.16, LAMP, 5], [0.2, SEEK, 5]].forEach(([d, c, r], n) => { const [x, y] = P(B0 + 0.08 + t * 0.58 - d + 0.06); if (!n) haze(x, y - 6, 50, 36, 0.9); light(x, y - 6 + (n % 2) * 5, r * lerp(1, 0.75, t), c, 1); }); prints((q) => P(B0 + q * (t * 0.5)), 1, GOLD, 0.8, 0.12);
    },
    wail({ s, now, p }) {
      room(186, { door: [30, 82, 88, 0.2] }); g.fillStyle = 'rgba(5,8,18,0.25)'; g.fillRect(L, -400, R - L, 1100); g.beginPath(); g.rect(322, 88, 52, 98); fill('#070b17'); ink(PALE, 0.9, 1.6); seg(314, 87, 382, 87, EARTH, 1, 4); g.save(); g.beginPath(); g.rect(322, 88, 52, 98); g.clip(); cot(348, 176, 24); ring(348, 156, 5, CHILD, 0.9, 1.4); g.restore(); // 里屋
      const c = p.cry, l = p.laugh; for (let n = 0; n < 30; n++) { const [u, v] = DISC[n], x = 220 + u * 116, y = 222 + v * 34, h = Math.abs(Math.sin(now * (l > 0.5 ? 6 : 2.6) + n * 1.3)) * (l > 0.5 ? 5 : 3); if (Math.hypot(x - 96, y - 216) < 34) continue; folk(x, y - h, 0.95, 3.8); if (c > 0.02 && n % 2 === 0) { drop(x - 5, y + 8 + ((now * 14 + n * 5) % 12), 1.6, c * 0.9); drop(x + 5, y + 8 + ((now * 14 + n * 5 + 6) % 12), 1.6, c * 0.9); } if (c > 0.02 && n % 3 === 0) { const q = (now * 0.35 + n * 0.13) % 1; g.beginPath(); for (let e = 0; e <= 1; e += 0.1) g.lineTo(x + Math.sin(e * 7 + n + now * 2) * 5, y - 12 - e * 46 * (0.4 + q * 0.6)); ink(PALE, c * 0.8 * (1 - q * 0.6), 1.3); } if (l > 0.02 && n % 2) { const q = (now * 0.8 + n * 0.17) % 1, t = Math.atan2(214 - y, 96 - x); for (let e = -1; e <= 1; e++) seg(x + Math.cos(t + e * 0.4) * (8 + q * 20), y - h + Math.sin(t + e * 0.4) * (8 + q * 20), x + Math.cos(t + e * 0.4) * (17 + q * 24), y - h + Math.sin(t + e * 0.4) * (17 + q * 24), '246,150,90', l * (1 - q * 0.7), 2.2); } }
      const gx = lerp(56, 92, l > 0.01 ? 1 : ramp(s, 0, 2.4)); haze(gx, 214, 70, 50, 0.9); gold(gx, 214, 1, 8.6); if (c > 0.5) say(gx, 214, 0, now, ramp(s, 2.4, 3.6), GOLD, 50);
    },
    empty({ s, now }) {
      room(186, { door: [30, 82, 88, 0.35] }); g.beginPath(); g.rect(322, 88, 52, 98); fill('#0d1428'); ink(PALE, 0.9, 1.6); seg(314, 87, 382, 87, EARTH, 1, 4); g.save(); g.beginPath(); g.rect(322, 88, 52, 98); g.clip(); cot(348, 176, 24); ring(348, 156, 5, CHILD, 0.9, 1.4); g.restore(); const k = ramp(s, 4, 6.4);
      for (let n = 0; n < 26; n++) { const [u, v] = DISC[n], q = ramp(s, n * 0.1, 2 + n * 0.1), x = lerp(200 + u * 100, 56, q), y = lerp(222 + v * 30, 190, q); if (q < 0.99) folk(x, y, 1 - ramp(q, 0.85, 1), 3.8); } for (let n = 0; n < 6; n++) folk(-10 - n * 13, 226 + (n % 2) * 12, ramp(s, 1 + n * 0.3, 2 + n * 0.3) * 0.6, 3.6); const T = [[GOLD, 8.6, 214, 210], [TEAL, 6.6, 190, 226], [PEACH, 6.4, 176, 206], [SEEK, 5, 152, 222], [LAMP, 5, 142, 206], [SEEK, 5, 130, 226]]; T.forEach(([c, r, x, y], n) => { const ex = 330 - n * 15, ey = 200 + (n % 2) * 10; if (!n) haze(lerp(x, ex, k), lerp(y, ey, k), 70, 50, 0.9); light(lerp(x, ex, k), lerp(y, ey, k), r, c, 1); });
    },
    hand({ s, now }) {
      const k = ramp(s, 2.6, 6.4); room(196, { bright: 0.8 + k * 0.6 }); g.fillStyle = `rgba(5,8,18,${0.4 * (1 - k)})`; g.fillRect(L, -400, R - L, 1100); cot(226, 222, 88); const cx = 226, cy = 194, gx = 112, gy = 196; haze(cx, cy, 170 * k, 120 * k, k); for (const [a, b, c, r] of [[338, 222, PEACH, 6.4], [358, 206, TEAL, 6.6], [48, 236, SEEK, 5], [34, 222, LAMP, 5], [24, 240, SEEK, 5]]) light(a, b, r, c, 1);
      const q = ramp(s, 0.4, 2); for (let m = 0; m < 10; m++) { const t = (now * 0.4 + m / 10) % 1; ell(lerp(gx + 12, cx - 12, t), lerp(gy - 2, cy + 2, t) + Math.sin(m * 2.1) * 3, 2.2, 2.2); fill(`rgba(${GOLD},${q * Math.sin(Math.PI * t)})`); } haze(gx, gy, 80, 60, 0.9); gold(gx, gy, 1, 9.6); say(gx, gy, -0.1, now, ramp(s, 1.4, 2.4) * (1 - k * 0.6), GOLD, 44); ring(cx, cy, 10, CHILD, 1 - k, 1.7); light(cx, cy, Math.max(0.1, 9 * k), CHILD, k); if (k > 0.05) for (let n = 0; n < 16; n++) { const a = (n / 16) * TAU; seg(cx + Math.cos(a) * 16, cy + Math.sin(a) * 16, cx + Math.cos(a) * (16 + (n % 2 ? 10 : 20) * k), cy + Math.sin(a) * (16 + (n % 2 ? 10 : 20) * k), CHILD, k, 1.6); }
    },
    steps({ s, now }) {
      room(160, { bright: 1.3 }); cot(66, 184, 50); haze(200, 214, 230, 90, 0.7); const P = (t) => [118 + t * 190, 212 + Math.sin(t * 5.6) * 30], N = 12, u = Math.min(N, s / 0.56), t = u / N; // 十二步
      for (let n = 0; n < N; n++) if (u > n + 0.4) { const [x, y] = P((n + 0.2) / N), [a, b] = P((n + 0.5) / N), r = Math.atan2(b - y, a - x) + Math.PI / 2, e = n % 2 ? 6 : -6; at(x + Math.cos(r) * e, y + Math.sin(r) * e + 8, r, () => { ell(0, 0, 3.6, 6); fill(`rgba(${CHILD},0.9)`); for (let m = 0; m < 4; m++) { ell(-3 + m * 2, -8 - (m === 1 ? 0.8 : 0), 1, 1.2); fill(`rgba(${CHILD},0.9)`); } }); } const [x, y] = P(t); haze(x, y - 8, 70, 50, 1, CHILD); light(x, y - 8 - Math.abs(Math.sin(u * Math.PI)) * 6, 7.4, CHILD, 1); gold(60, 226, 1, 8.8); haze(60, 226, 60, 44, 0.8); light(352, 200, 6.8, TEAL, 1); light(368, 222, 6.4, PEACH, 1); for (const [a, b, c] of [[24, 238, SEEK], [10, 222, LAMP], [40, 250, SEEK]]) light(a, b, 5, c, 1);
    },
    eat({ s, now }) {
      room(172, { door: [292, 352, 72, 0] }); const k = ramp(s, 3.2, 6); // 门上挂下一块布
      { const y = lerp(80, 170, k); shape([[292, 74], [352, 74], [354, (74 + y) / 2, 351, y], [340, y + 5, 332, y - 1], [320, y + 5, 310, y - 1], [300, y + 4, 293, y], [290, (74 + y) / 2, 292, 74]]); g.closePath(); fill('#6a4a5a'); ink(PEACH, 1, 1.4); for (const q of [304, 318, 334]) { g.beginPath(); g.moveTo(q, 75); g.quadraticCurveTo(q + 3, (74 + y) / 2, q - 1, y - 1); ink(PEACH, 0.5, 1.1); } }
      haze(170, 214, 170, 70, 0.9); table(170, 226, 66, 1, 0); const f = (n) => ramp(s, 0.4 + n * 0.6, 1.4 + n * 0.6); alpha(f(0), () => { loaf(150, 222 - (1 - f(0)) * 16, 12); loaf(172, 228 - (1 - f(0)) * 16, 12); }); alpha(f(1), () => { shape([[186, 218], [188, 232, 201, 232], [214, 232, 216, 218]]); g.closePath(); fill('#7a5634'); ink(GOLD, 1, 1.3); ell(201, 218, 15, 4); fill('#d8c8a0'); ink(GOLD, 1, 1.1); }); alpha(f(2), () => jar(222, 224, 26, 1)); light(lerp(120, 134, ramp(s, 2, 4)), 196, 8, CHILD, 1); gold(84, 210, 1, 8.8); light(240, 192, 6.6, TEAL, 1); light(218, 184, 6.4, PEACH, 1); for (const [a, b, c] of [[56, 236, SEEK], [78, 248, LAMP], [104, 252, SEEK]]) light(a, b, 5, c, 1); oil(44, 176, 1.1, now, 1);
    },
  };
  function lhouseAt(x, now) { house(x, 184, 0.76, now, { lit: 0.7 }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
