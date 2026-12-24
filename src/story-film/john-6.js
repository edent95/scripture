// 《约翰福音》第 6 章故事版的画面：五个大麦饼两条鱼、夜里在湖面上走、从天上来的粮、退回去的门徒和留下的十二个。
// 光的说法照第 1、5 章：耶稣 金，门徒 稍大的蓝白，西门彼得 橙，众人 蓝白，约瑟 天蓝，马利亚 淡粉，争吵的那些人 淡紫。上帝没有样子，只有高处的大光。
// 「我是生命的粮」画成一个发光的大麦饼（bread 的 lit）；肉与血照经文说的「食物、饮料」画成掰开的饼和一碗酒，不画别的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, JOHN, MARY, PHAR, RND, STONE, WOOD } from './john-1.js';
import { WEAK, signProps } from './john-5.js';

const JOSEPH = '112,176,240', LEAF = '150,206,186', WINE = '186,62,98';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('耶稣渡到加利利海的对岸', 'cross', 7),
  b('见一大群人正朝他走来', 'come', 7),
  b('每人只分一点也不够', 'coins', 7.5),
  b('带着五个大麦饼和两条鱼', 'boy', 7),
  b('叫大家坐下', 'sit', 7),
  b('就分给坐着的人', 'share', 8),
  b('装满了十二个篮子', 'baskets', 7.5),
  b('就又独自退到山上去了', 'alone', 7.5),
  b('到了傍晚', 'sea', 7, { x: 170, storm: 0.06 }),
  b('湖上刮起大风', 'sea', 7, { x: 214, storm: 0.5 }),
  b('渐渐靠近船', 'sea', 8, { x: 262, storm: 0.5, come: 0.72 }),
  b('是我，不要怕', 'sea', 6.5, { x: 262, storm: 0.24, come: 1, hail: 1 }),
  b('船立刻到了他们要去的地方', 'land', 7),
  b('到迦百农去找耶稣', 'boats', 7.5),
  b('那会坏掉的食物', 'spoil', 8),
  b('信他所派来的那一位', 'believe', 7),
  b('我们的祖先在荒野里', 'manna', 8),
  b('从天上来的真粮', 'truebread', 7.5),
  b('到我这里来的，绝不会饿', 'life', 8),
  b('他绝不赶出去', 'open', 7.5),
  b('他一个也不丢失', 'none', 8),
  b('凡是看见子而信他的', 'lastday', 8),
  b('这不是约瑟的儿子耶稣吗', 'murmur', 7),
  b('派我来的父吸引他', 'draw', 7.5),
  b('他们都要受上帝的教导', 'taught', 7.5),
  b('你们的祖先在荒野里吃过吗哪', 'died', 8),
  b('是为了世界的生命而赐的', 'flesh', 8),
  b('怎么能把他的肉给我们吃', 'quarrel', 6.5),
  b('我的血是真正的饮料', 'cup', 7.5),
  b('我也住在他里面', 'remain', 7.5),
  b('在迦百农的会堂里', 'syn', 7),
  b('这话太硬了', 'hard', 6.5),
  b('人子上升到他原来所在的地方', 'ascend', 7.5),
  b('让人活的是灵', 'spirit', 7.5),
  b('许多人退了回去', 'leave', 7.5),
  b('你们也想走吗', 'twelve', 6.5),
  b('我们还去跟从谁呢', 'peter', 7.5),
  b('当中有一个是魔鬼', 'one', 7),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
Object.assign(START, { sea: { x: 40, storm: 0.04, come: 0, hail: 0 } });

const sets = (K) => {
  const { g, at, clouds, ell, fill, foam, hills, ink, jar, light, path, ring, sea, seg, sky, water, wind } = K;
  const S = signProps(K), { boat, bowl, box, coin, curve, day, doors, fade, far, fish, folk, glow, ground, haze, high, house, husk, jesus, lake, lamp, loaf, mat, mob, olive, one, paving, prints, quad, rings, road, roll, room, say, scroll, shade, shape, stone, strands, street, sun, tufts, village, wild } = S;
  const green = (y, now, n = 90) => { g.fillStyle = '#1f3a3c'; g.fillRect(L, y, R - L, 600); seg(L, y, R, y, LEAF, 0.7, 1.2); tufts(y + 12, 120, now, n, LEAF); };
  /** 柳条篮子，底中间在 (x, y)；full 装了几成饼块 */
  const basket = (x, y, k, full = 0) => at(x, y, 0, () => { g.scale(k, k); ell(0, -20, 21, 6); fill('#2a1f20'); if (full > 0.02) for (let n = 0; n < 13; n++) { const [a, c, d] = RND[n + 50]; if (n / 13 > full) break; const e = -15 + (n % 5) * 7.4 + a * 2, h = -21 - Math.floor(n / 5) * 5 - c * 2; quad([[e - 5, h + 3], [e - 4 + d * 2, h - 3], [e + 3, h - 4], [e + 6, h + 1], [e + 2, h + 4]], n % 2 ? '#c4955a' : '#a97c44', '250,222,168', 1, 0.9); } shape([[-21, -20], [-20, 0, -13, 1], [13, 1], [20, 0, 21, -20], [0, -10, -21, -20]]); g.closePath(); fill('#6a4e34'); ink('226,190,132', 1, 1.4); for (let n = -3; n < 4; n++) seg(n * 5.4, -14 + Math.abs(n) * -1.2, n * 4, 0, '226,190,132', 0.5, 0.9); for (const q of [-9, -4]) { shape([[-19, q - 3], [0, q + 4, 19, q - 3]]); ink('226,190,132', 0.5, 0.9); } });
  /** 一个大的大麦饼：扁圆、表面不平；torn 掰开多少，lit 发光多少 */
  const bread = (x, y, w, lit = 0, torn = 0, rot = 0) => { if (lit > 0) { haze(x, y, w * 3, w * 2, 1.2 * lit); haze(x, y, w * 1.5, w, 1.1 * lit, HOLY); } for (const e of torn > 0.01 ? [-1, 1] : [0]) at(x + e * torn * w * 0.55, y + Math.abs(e) * torn * w * 0.06, rot + e * torn * 0.16, () => { g.save(); if (e) { g.beginPath(); const X = [0, 5, -3, 4, -5, 2, 0], far2 = e * w * 1.4; g.moveTo(far2, -w); X.forEach((q, n) => g.lineTo(q * w * 0.014, lerp(-w, w, n / 6))); g.lineTo(far2, w); g.closePath(); g.clip(); } const C = `rgb(${Math.round(lerp(160, 226, lit))},${Math.round(lerp(114, 176, lit))},${Math.round(lerp(62, 98, lit))})`; ell(0, w * 0.1, w, w * 0.5); fill('#6e4a28'); ell(0, 0, w, w * 0.46); fill(C); ink('255,232,184', 1, 1.8); for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 120], t = a * TAU, r = Math.sqrt(c) * 0.86; ell(Math.cos(t) * r * w, Math.sin(t) * r * w * 0.42, (1.4 + d * 2.6) * w / 60, (0.8 + d) * w / 60); fill(n % 3 ? 'rgba(98,62,30,0.55)' : 'rgba(255,240,206,0.7)'); } for (const [a, c] of [[0.8, 0.72], [0.62, 0.5]]) { ell(-w * 0.04, -w * 0.02, w * a, w * 0.46 * a, 0, 3.4, 5.6); ink('255,240,206', 0.4 * c, 1.4); } g.restore(); if (e) { const X = [0, 5, -3, 4, -5, 2, 0]; path(X.map((q, n) => [q * w * 0.014 + e, lerp(-w * 0.44, w * 0.5, n / 6)])); ink('255,240,206', 1, 3); } }); };
  /** 银币（经文说的是两百个银币） */
  const silver = (x, y, r) => { ell(x, y + r * 0.22, r, r * 0.4); fill('#5c6274'); ell(x, y, r, r * 0.4); fill('#aeb6c8'); ink('240,244,252', 1, 0.9); ell(x, y, r * 0.55, r * 0.22); ink('92,98,116', 0.9, 0.8); };
  /** 扎了口的麻布袋 */
  const sack = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); shape([[-13, 0], [-19, -12, -12, -22], [-6, -27, -4, -29], [-9, -36], [0, -34], [8, -37], [4, -29], [7, -26, 12, -22], [19, -12, 13, 0], [0, 3, -13, 0]]); g.closePath(); fill('#7a6248'); ink('226,196,150', 1, 1.4); seg(-5, -29, 5, -29, '110,72,40', 1, 2.4); for (const e of [-6, 1, 7]) seg(e * 0.6, -26, e, -5, '226,196,150', 0.35, 0.9); });
  /** 船上的门徒：船身中间在 (x, y)，照船的斜度 */
  const crew = (x, y, k, now, rot = 0, n = 12) => at(x, y, rot, () => { for (let m = 0; m < n; m++) { const u = -42 + (m * 84) / 11; light(u * k, (-15 - (m % 2) * 7 + u * u * -0.002) * k, 4.2 * k, m === 3 ? JOHN : LAMP, 1); } });
  /** 帐棚：黑山羊毛织的布，低低地张开 */
  const tent = (x, y, k, lit = 0.6) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 33, -22, e * 58, 4, WOOD, 0.9, 1); seg(e * 57.2, 0, e * 58.5, 5.5, WOOD, 1, 1.6); } shape([[-48, 0], [-39.8, -12.7, -29.8, -25.4], [-14.4, -26, 0, -31], [14.4, -26, 29.8, -25.4], [39.8, -12.7, 48, 0]]); g.closePath(); fill('#3a3038'); ink('206,176,146', 1, 1.4); for (const e of [-26, -12, 12, 26]) { shape([[e * 0.9, -25.4], [e * 1.05, -14, e * 1.25, 0]]); ink('206,176,146', 0.35, 0.9); } path([[-9, 0], [0, -24], [9, 0]]); g.closePath(); fill(`rgba(255,206,122,${lit})`); ink(GOLD, 0.8, 1); });
  const desert = (now, d = 0.5) => { day(d); wild(150, '#2c2b40'); g.fillStyle = '#2c2b40'; g.fillRect(L, 150, R - L, 500); seg(L, 150, R, 150, STONE, 0.5, 1); };


  return {
    cross({ s, now }) {
      day(0.6); hills(112, L, R, 0.9); lake(112, 236, now); shape([[L, 236], [60, 226, 180, 240], [320, 252, R, 236], [R, 700], [L, 700]]); g.closePath(); fill('#1f3a3c'); ink(LEAF, 0.8, 1.3); shape([[250, 114], [320, 78, 400, 70], [520, 60, 640, 84], [R, 110], [R, 122], [250, 122]]); g.closePath(); fill('#22384a'); ink(LEAF, 0.7, 1.2); village(-60, 128, 0.4, 0.7, now); const k = ramp(s, 0, 6.6), x = lerp(60, 268, k), y = lerp(182, 150, k), z = lerp(0.9, 0.62, k); boat(x, y, z, now); jesus(x - 14 * z, y - 18 * z, now, 8 * z, 1, 2); for (let n = 0; n < 5; n++) light(x + (4 + n * 9) * z, y - (15 + (n % 2) * 6) * z, 4.4 * z, n ? LAMP : JOHN, 1); for (let n = 1; n < 6; n++) seg(x - 60 * z - n * 14, y + 10 + n * 2, x - 60 * z - n * 14 - 12, y + 11 + n * 2, LAMP, 0.6 - n * 0.08, 1.2); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 40]; folk(-90 + n * 13 + k * 90 + a * 8, 246 + c * 14, 1, 3.6 + d); }
    },
    come({ s, now }) {
      // 从山上往下看：一条光的长河从湖边绕上来
      day(0.55); lake(96, 128, now); boat(330, 116, 0.34, now); green(128, now, 60); const Q = curve([360, 130], [220, 140], [390, 220], [170, 226]); road(Q, 8, 30, 0.7); const T = ramp(s, 0, 6.6); for (let n = 0; n < 76; n++) { const [a, c, d] = RND[n + 60], t = cl(lerp(0.32, 1, T) - (n / 76) * 0.86), [x, y] = Q(t), w = 8 + t * 34; if (t <= 0) continue; folk(x + (a - 0.5) * w, y + (c - 0.5) * w * 0.7, 1, lerp(1.8, 4.4, t) + d * 0.5); } shape([[L, 210], [-20, 190, 60, 196], [120, 202, 130, 250], [136, 290, 120, 330], [L, 330]]); g.closePath(); fill('#294a48'); ink(LEAF, 0.9, 1.4); haze(66, 206, 100, 60, 1); jesus(66, 198, now, 9.4, 1, 3); [[26, 214], [44, 232], [74, 236], [98, 226], [16, 238]].forEach(([x, y], n) => one(x, y, n === 1 ? JOHN : LAMP, 5.4, 1, now)); say(66, 198, 1.1, now, GOLD, ramp(s, 3, 4), 26, 15, 0.45);
    },
    coins({ s, now }) {
      // 两百个银币换成的饼，掰成小块分出去，后面的人还是没有
      const k = ramp(s, 1.4, 6.4); day(0.4); green(136, now, 40); for (let r = 0; r < 5; r++) for (let n = 0; n < 5 - r; n++) for (let h = 0; h < 5; h++) silver(34 + n * 17 + r * 8, 222 - r * 14 - h * 3.2 + (n % 2) * 3, 8); for (let n = 0; n < 9; n++) loaf(150 + (n % 3) * 17, 216 - Math.floor(n / 3) * 9 + (n % 2), 9 * (1 - ramp(k, n / 14, n / 14 + 0.4) * 0.85)); for (let n = 0; n < 66; n++) { const c = n % 11, r = Math.floor(n / 11), x = 218 + c * 19 + (r % 2) * 8 + RND[n][0] * 6, y = 160 + r * 17 + RND[n][1] * 5, got = c < 5; const q = got ? ramp(k, (c / 5) * 0.6, (c / 5) * 0.6 + 0.35) : 0; folk(x, y, got ? 1 : 0.55, 4.2, got ? LAMP : WEAK); if (q > 0) { const px = lerp(168, x + 3, q), py = lerp(206, y + 7, q) - Math.sin(Math.PI * q) * 24; ell(px, py, 2.6, 1.8); fill('#d9a860'); } } one(120, 246, LAMP, 6.4, 1, now); jesus(66, 254, now, 7.6);
    },
    boy({ s, now }) {
      // 一个孩子的小光，跟前一只小篮子：五个大麦饼、两条鱼；后面是数不清的人
      const k = ramp(s, 0.4, 4.6); day(0.4); green(126, now, 40); for (let n = 0; n < 150; n++) { const [a, c, d] = RND[n + 20]; folk(L + a * (R - L), 122 + c * 46, 0.8, 2.6 + d); } haze(208, 226, 170, 70, 1); at(208, 262, 0, () => { ell(0, -28, 98, 25); fill('#2a1f20'); shape([[-98, -28], [-88, 2, -50, 4], [50, 4], [88, 2, 98, -28], [0, 26, -98, -28]]); ink('226,190,132', 1, 1.6); }); [[142, 230], [176, 224], [212, 222], [158, 240], [196, 238]].forEach(([x, y], n) => { const q = cl(k * 7 - n); fade(q, () => bread(x, y - (1 - q) * 14, 21, 0)); }); [[250, 226, 0.1], [246, 242, -0.08]].forEach(([x, y, r], n) => { const q = cl(k * 7 - 5 - n); fade(q, () => S.slim(x + 6, y - (1 - q) * 14, 1.55, r)); }); at(208, 262, 0, () => { shape([[-98, -28], [-88, 2, -50, 4], [50, 4], [88, 2, 98, -28], [60, -4, 0, -4], [-60, -4, -98, -28]]); g.closePath(); fill('#6a4e34'); ink('226,190,132', 1, 1.6); for (let n = -6; n < 7; n++) seg(n * 14, -7 - Math.abs(n) * 1.7, n * 11, 3, '226,190,132', 0.5, 1); }); one(208, 184, LAMP, 5.2, 1, now); one(118, 188, LAMP, 7, 1, now); say(118, 188, Math.PI - 0.1, now, LAMP, 1, 30, 11, 0.42); jesus(50, 200, now, 9, 1, 3);
    },
    sit({ s, now }) {
      // 草很多；站得乱乱的人一片一片坐下来
      const k = ramp(s, 0.6, 5); day(0.55); lake(104, 126, now); green(126, now, 150); const C = [[60, 166], [150, 156], [250, 158], [342, 168], [36, 214], [128, 246], [276, 248], [372, 216], [-60, 190], [-120, 236], [470, 190], [540, 240]]; for (let n = 0; n < 190; n++) { const [a, c, d] = RND[n + 40], [cx, cy] = C[n % 12], t = (n / 190) * TAU * 7.3, r = Math.sqrt(c), x0 = -120 + a * 640, y0 = 138 + d * 124, x = lerp(x0, cx + Math.cos(t) * r * 34, k), y = lerp(y0, cy + Math.sin(t) * r * 13, k) - (1 - k) * Math.abs(Math.sin(now * 3 + n)) * 2.4; if (Math.hypot(x - 200, (y - 206) * 1.4) < 24) continue; folk(x, y, 1, 3 + d * 0.8); } haze(200, 206, 90, 50, 1); jesus(200, 206, now, 9.6, 1, 3); say(200, 206, 0, now, GOLD, 1 - k * 0.5, 40, 17, 0.4); say(200, 206, Math.PI, now, GOLD, 1 - k * 0.5, 40, 17, 0.4);
    },
    share({ s, now }) {
      // 他拿起饼，从他手里一圈一圈传出去，传到哪里都有
      const k = cl(s / 7.4); day(0.55); green(126, now, 70); haze(200, 196, 110 + 260 * k, 60 + 90 * k, 1); for (let n = 0; n < 88; n++) { const [a, c, d] = RND[n + 10], t = a * TAU, r = 0.3 + 0.7 * Math.sqrt(c), x = 200 + Math.cos(t) * r * (n % 3 ? 178 : 420), y = 200 + Math.sin(t) * r * 60; if (y < 140 || y > 262 || Math.hypot(x - 200, (y - 198) * 1.6) < 46) continue; const D = Math.hypot(x - 200, (y - 198) * 2) / 230, q = ramp(k, D * 0.62, D * 0.62 + 0.24); folk(x, y - 5, 1 - q * 0.8, 4); if (q > 0) { light(x, y - 5, 4.4, '255,226,170', q * 0.95); const px = lerp(200, x, q), py = lerp(196, y + 5, q) - Math.sin(Math.PI * q) * 26; if (n % 4 === 1) S.slim(px, py, 0.5, 0.5); else loaf(px, py, 7 + d * 2); } } bread(200, 222, 26, 0.7, 0.4 + 0.1 * Math.sin(now)); jesus(200, 190, now, 10, 1, 3);
    },
    baskets({ s, now }) {
      const k = ramp(s, 0.2, 7); day(0.5); lake(100, 124, now); green(124, now, 60); for (let n = 0; n < 70; n++) { const [a, c, d] = RND[n + 90]; folk(L + a * (R - L), 134 + c * 24, 0.9, 2.8 + d, '255,226,180'); } jesus(200, 186, now, 9.4, 1, 3); for (let n = 0; n < 12; n++) { const r = n < 6 ? 0 : 1, c = n % 6, x = 52 + c * 59 + (r ? 4 : 0), y = r ? 262 : 216, q = cl(k * 8 - (c + r * 1.4) * 0.72 * (r ? 1 : 1)); if (c === 2 || c === 3) { if (!r) { basket(x + (c === 2 ? -10 : 10), y + 16, 1, q); one(x + (c === 2 ? -28 : 28), y - 2, LAMP, 4.8, 1, now); continue; } } basket(x, y, r ? 1.2 : 1, q); one(x - 24, y - 12, n === 6 ? JOHN : LAMP, 4.8, 1, now); if (q > 0 && q < 1) for (let m = 0; m < 3; m++) { const u = (now * 0.9 + m / 3) % 1; quad([[x - 20 + u * 20, y - 40 + u * 18], [x - 16 + u * 20, y - 44 + u * 18], [x - 12 + u * 20, y - 40 + u * 18]], '#d9a860'); } }
    },
    alone({ s, now }) {
      // 他们捧着王冠来找他，他已经一个人上山去了
      const k = ramp(s, 0, 6.8); day(lerp(0.6, 0.2, k)); shape([[L, 210], [90, 206, 190, 130], [250, 60, 306, 48], [350, 60, 420, 140], [500, 200, R, 206], [R, 700], [L, 700]]); g.closePath(); fill('#22384a'); ink(LEAF, 0.9, 1.5); for (let n = 0; n < 10; n++) { shape([[230 + n * 14, 96 + (n % 4) * 14], [222 + n * 16, 130, 206 + n * 20, 160 + (n % 3) * 14]]); ink(LEAF, 0.25, 0.9); } green(208, now, 60); const Q = curve([96, 240], [230, 236], [190, 150], [304, 54]), [x, y] = Q(k); prints(Q, k, GOLD, lerp(1, 0.6, k), 0.04, 0); haze(x, y - 5, 60, 40, 1); jesus(x, y - 6, now, lerp(9, 6.4, k), 1, 2); const m = ramp(s, 1, 6); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 12], x0 = -150 + a * 130, y0 = 214 + c * 44; folk(x0 + m * 180, y0 + 6, 1, 4.2); } haze(lerp(-30, 104, m), 188, 54, 34, 1); at(lerp(-30, 104, m), 190 + Math.sin(now * 3) * 1.4, 0, () => { ell(0, -9, 25, 8); fill('#4a3a1e'); ink('176,136,66', 1, 1.4); g.beginPath(); g.ellipse(0, -9, 25, 8, 0, Math.PI, 0, true); g.lineTo(25, 1); g.ellipse(0, 1, 25, 8, 0, 0, Math.PI); g.closePath(); fill('#d9ae5c'); ink('255,240,204', 1, 1.4); for (const [e, v] of [[-14, 3.6], [0, 5.4], [14, 3.6]]) { ell(e, v - 1, 2.8, 2.6); fill(`rgb(${WINE})`); ink('255,240,204', 1, 0.8); } }); // 一圈金箍
    },
    sea({ s, now, p }) {
      const st = p.storm, bx = p.x; sky(0.55 - st * 0.4); clouds(cl(st * 1.6)); hills(150, L, R, 0.7); water(0, 2, st, 158); if (st > 0.15) wind(cl(st * 1.6)); const y0 = sea(bx, 2, st, 158) + 6, tilt = (sea(bx + 40, 2, st, 158) - sea(bx - 40, 2, st, 158)) / 110; const row = Math.sin(now * 3); at(bx, y0, tilt, () => { for (let n = 0; n < 4; n++) { const x = -30 + n * 18; seg(x, 0, x - 12 + row * 9, 26, WOOD, 1, 2); seg(x - 9 + row * 7, 20, x - 12 + row * 9, 26, WOOD, 1, 4); } }); at(bx, y0, tilt, () => at(-bx, -y0, 0, () => boat(bx, y0, 0.92, now))); crew(bx, y0 - 2, 0.92, now, tilt); lamp(bx + 58, y0 - 32, now, 0.9, 0.7);
      if (p.come > 0.01) { const x = lerp(-10, bx - 100, p.come), y = sea(x, 3, st, 158) - 16; haze(x, y, 130, 80, 1.2); for (let n = 0; n < 9; n++) { const w = (7 + n * 4) * (0.7 + 0.3 * Math.sin(now * 1.5 + n * 1.9)); seg(x - w, y + 18 + n * 6, x + w, y + 18 + n * 6, '255,232,176', 0.85 - n * 0.08, 1.3); } for (let m = 1; m < 7; m++) { const u = x - m * 17; ell(u, sea(u, 3, st, 158) - 2, 6, 1.8); ink(GOLD, 0.8 - m * 0.11, 1.3); } jesus(x, y, now, 10, 1, 3); if (p.hail > 0.2) say(x, y, -0.05, now, GOLD, p.hail, 46, 17, 0.42); }
      water(3, 7, st, 158); foam(3, st); if (p.come > 0.01) { const x = lerp(-10, bx - 100, p.come), y = sea(x, 3, st, 158) - 16; jesus(x, y, now, 10, 1, 1); }
    },
    land({ s, now }) {
      // 他上了船；船头已经靠在岸上
      const k = ramp(s, 0, 2.2), d = ramp(s, 1.4, 6); sky(1 - d * 0.5); K.dawn(0.6 * d); hills(140, L, R, 0.8); S.stream(140, 420, now, '#1d3a66'); shape([[228, 700], [210, 268, 262, 226], [300, 196, 420, 184], [560, 172, R, 170], [R, 700]]); g.closePath(); fill('#2a3f42'); ink(STONE, 0.9, 1.5); tufts(214, 20, now, 0); village(350, 196, 0.62, 0.9, now); village(560, 184, 0.6, 0.8, now, 2); const x = lerp(20, 176, k); for (let n = 1; n < 7; n++) seg(x - 70 - n * 16, 236 + n, x - 70 - n * 16 - 14, 236 + n, LAMP, 0.6 * (1 - n / 8), 1.3); boat(x, 226, 1.12, now); crew(x, 224, 1.12, now); const w = ramp(s, 3.2, 6), P = curve([x - 58, 200], [190, 176], [230, 206], [284, 226]); jesus(...(w > 0 ? P(w) : [x - 58, 200]), now, 9.4, 1, 3); if (w > 0.7) prints((q) => [lerp(240, 280, q), 236], w, GOLD, 1, 0.3);
    },
    boats({ s, now }) {
      // 天亮了，几条小船载着找他的人往迦百农去
      const k = ramp(s, 0, 7); day(0.7); sun(62, 86, 12, now); hills(128, L, R, 0.8); S.stream(128, 420, now, '#24528c'); shape([[300, 700], [290, 250, 336, 200], [372, 160, 460, 148], [R, 140], [R, 700]]); g.closePath(); fill('#2a3f42'); ink(STONE, 0.9, 1.5); village(374, 168, 0.7, 0.8, now); village(560, 158, 0.7, 0.8, now, 1); jesus(366, 214, now, 8, 1, 2); [[10, 160, 0.5], [-60, 192, 0.68], [40, 232, 0.86], [-130, 220, 0.8]].forEach(([x0, y, z], n) => { const x = x0 + k * (190 + n * 12); for (let m = 1; m < 5; m++) seg(x - 60 * z - m * 12, y + 8 + m, x - 60 * z - m * 12 - 10, y + 8 + m, LAMP, 0.6 - m * 0.12, 1.1); boat(x, y, z, now); for (let m = 0; m < 9; m++) folk(x + (-36 + m * 9) * z, y - (15 + (m % 2) * 7) * z, 1, 4 * z); });
    },
    spoil({ s, now }) {
      // 一边的饼发霉、碎掉；另一边的饼一直亮着
      const k = ramp(s, 0.4, 6.8); sky(0.7); ground(196, '#2a2438'); g.fillStyle = '#3a2c26'; g.fillRect(L, 206, R - L, 400); seg(L, 206, R, 206, WOOD, 1, 2.2); for (let n = 1; n < 6; n++) seg(L, 206 + n * 14, R, 206 + n * 14, WOOD, 0.22, 0.8); const w = 58 * (1 - k * 0.24); bread(104, 208 + k * 6, w, 0); ell(104, 208 + k * 6, w, w * 0.46); fill(`rgba(34,38,44,${0.6 * k})`); for (let n = 0; n < 26; n++) { const [a, c, d] = RND[n + 71], t = a * TAU, r = Math.sqrt(c) * 0.8, q = ramp(k, d * 0.6, d * 0.6 + 0.4); if (q > 0) { ell(104 + Math.cos(t) * r * w, 208 + k * 6 + Math.sin(t) * r * w * 0.42, (3 + a * 5) * q, (2 + a * 2.6) * q); fill(n % 2 ? '#5f7a68' : '#7d8f86'); } } for (let n = 0; n < 22; n++) { const [a, c, d] = RND[n + 140], q = ramp(k, 0.3 + d * 0.5, 0.6 + d * 0.4); if (q > 0) { ell(104 + (a - 0.5) * w * 2.3, lerp(214, 240 + c * 10, q), 2.6, 1.7); fill('#6e6656'); } } bread(296, 206, 58, 0.5 + 0.5 * k); jesus(296, 136, now, 9.4, 1, 3); for (let n = 0; n < 9; n++) { const q = ramp(s, 2.4 + n * 0.3, 5 + n * 0.3), x = lerp(40 + n * 14, 236 + n * 15, q), y = 252 + (n % 2) * 9 - Math.sin(Math.PI * q) * 6; folk(x, y, 1, 4.6, q > 0.8 ? '255,232,186' : LAMP); }
    },
    believe({ s, now }) {
      // 他们背着东西来问该做什么；东西放下了，人朝着他走过去
      const k = ramp(s, 1.2, 6.2); day(0.45); lake(112, 146, now); ground(146, '#22304a'); tufts(160, 90, now, 50); haze(322, 196, 150, 90, 1); jesus(322, 200, now, 11, 1, 3); for (let n = 0; n < 9; n++) { const [a, c] = RND[n + 31], x0 = 30 + (n % 5) * 38 + a * 8, y0 = 186 + Math.floor(n / 5) * 46 + c * 12, t = (n / 9) * Math.PI * 1.1 + Math.PI * 0.45, x1 = 322 + Math.cos(t) * 62, y1 = 210 + Math.sin(t) * 32, q = ramp(k, n * 0.05, 0.55 + n * 0.05); if (n % 3 === 0) sack(x0 + 4, y0 + 18, 0.9); else if (n % 3 === 1) basket(x0 + 4, y0 + 18, 0.8, 0.5); else jar(x0 + 4, y0 + 18, 26, 1); if (q > 0.05) prints((u) => [lerp(x0, x1, u), lerp(y0 + 6, y1 + 6, u)], q, LAMP, 0.9, 0.1); const x = lerp(x0, x1, q), y = lerp(y0 - 8, y1, q); haze(x, y, 26 * q, 18 * q, q); folk(x, y, 1, 5); }
    },
    manna({ s, now }) {
      // 荒野里的帐棚；白白的细粒像霜一样落满地上，人拿着罐子出来收
      const k = ramp(s, 0.2, 5.6); desert(now, lerp(0.2, 0.6, k)); haze(200, -20, 420, 150, 0.7); for (const [x, y, z] of [[60, 178, 0.8], [150, 168, 0.66], [256, 170, 0.72], [350, 180, 0.86], [-70, 180, 0.9], [-200, 172, 0.8], [470, 176, 0.8], [600, 180, 0.9], [740, 172, 0.8]]) tent(x, y, z, 0.7); for (let n = 0; n < 230; n++) { const [a, c, d] = RND[(n * 3) % 320], x = L + ((n * 0.6180339) % 1) * (R - L), y = 190 + a * 74, q = ramp(k, c * 0.75, c * 0.75 + 0.2); if (q <= 0) continue; const yy = lerp(-60 - d * 60, y, q); ell(x, yy, 2.4, q < 1 ? 2.6 : 1.6); fill(`rgba(250,246,232,${0.95})`); } [[96, 214, 0], [190, 236, 1], [300, 218, 2], [40, 246, 3], [350, 250, 4]].forEach(([x, y, n]) => { const w = ramp(s, 3 + n * 0.4, 5 + n * 0.4), fx = lerp(x + 14, x - 16, w); jar(x - 34, y + 12, 24, 1); if (w > 0.6) { ell(x - 34, y - 12, 4.6, 1.8); fill('#faf6e8'); } folk(fx, y, 1, 5.2); });
    },
    truebread({ s, now }) {
      // 从高处的光里降下来的粮，落到地上，地上的村子一个个亮起来
      const k = ramp(s, 0.2, 3.8), w = ramp(s, 3.4, 7); sky(0.7); high(now, 0.9, -4, 130); hills(166, L, R, 0.7); ground(170, '#17203c'); const y = lerp(24, 196, k); for (let n = 0; n < 26; n++) { const t = n / 26; if (t < k) { ell(200 + Math.sin(t * 9 + n) * 9, lerp(30, y - 20, t / k), 2, 3); fill(`rgba(${HOLY},${0.3 + 0.5 * t})`); } } haze(200, 210, 460 * w + 1, 110 * w + 1, 1.2 * w); [[60, 214, 0.44], [340, 214, 0.46], [116, 188, 0.3], [286, 188, 0.3], [-80, 204, 0.44], [490, 206, 0.44], [640, 212, 0.5], [-230, 214, 0.5]].forEach(([x, yy, z], n) => { const q = ramp(w, Math.abs(x - 200) * 0.0016, Math.abs(x - 200) * 0.0016 + 0.4); village(x, yy, z, 0.04 + q, now, n); }); bread(200, y, lerp(22, 38, k), 1); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU, x = 200 + Math.cos(t) * 84, yy = 236 + Math.sin(t) * 18; husk(x, yy, ramp(w, (n % 5) * 0.12, 0.4 + (n % 5) * 0.12), now, 5); }
    },
    life({ s, now }) {
      // 中间是发光的饼和一罐水，他就在那里；饿的渴的来了就满足了。远处几个看见了，却没有过来
      const k = ramp(s, 0.2, 6.4); sky(0.8); hills(140, L, R, 0.7); ground(146, '#1a2543'); glow(200, 150, 0.6, now, 130); bread(200, 208, 50, 1); jesus(200, 146, now, 11, 1, 3); at(280, 226, 0, () => { jar(0, 0, 44, 1); }); bowl(130, 226, 1.1, 1, '110,166,230'); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 44], e = n % 2 ? 1 : -1, x0 = 200 + e * (190 + a * 110), y0 = 190 + c * 66, t = (n / 16) * Math.PI * 1.1 - 0.16, x1 = 200 + Math.cos(t) * 118, y1 = 226 + Math.sin(t) * 28, q = ramp(k, (n % 6) * 0.08, 0.58 + (n % 6) * 0.08), x = lerp(x0, x1, q), y = lerp(y0, y1, q), f = ramp(q, 0.86, 1); folk(x, y, 1 - f, 4, WEAK); if (f > 0) { haze(x, y, 32 * f, 22 * f, f); light(x, y, 5.2, '255,232,186', f); } } for (const [x, y] of [[30, 168], [52, 176], [14, 180], [366, 170], [386, 180]]) folk(x, y, 0.75, 3.8, PHAR);
    },
    open({ s, now }) {
      // 门一直开着，来一个进一个，走得最慢的那个也进去了
      doors(now, [0, 1, 0]); haze(200, 196, 160, 100, 1.2); jesus(200, 178, now, 9, 1, 2); for (let n = 0; n < 11; n++) { const last = n === 10, e = n % 2 ? 1 : -1, x0 = 200 + e * (70 + n * 24), t0 = last ? 1.4 : n * 0.36, q = ramp(s, t0, t0 + (last ? 5.6 : 3)), P = curve([last ? -20 : x0, last ? 262 : 250 + (n % 3) * 5], [last ? 90 : lerp(x0, 200, 0.4), 262], [200 + e * 8, 256], [200 + ((n % 5) - 2) * 9, 206 - (n % 3) * 7]), [x, y] = P(q); if (last) prints(P, q, WEAK, 0.9, 0.06, 0); haze(x, y, 26 * q, 18 * q, q); one(x, y, q > 0.94 ? '255,232,186' : last ? WEAK : LAMP, lerp(5, 3.8, q), 1, now); }
    },
    none({ s, now }) {
      // 父赐给他的，一点一点从高处交下来；他全都接住，一个也没有掉
      sky(0.8); high(now, 0.9, 0, 130); ground(214, '#17203c'); haze(200, 214, 200, 70, 1.2); jesus(200, 196, now, 10, 1, 3); for (let n = 0; n < 26; n++) { const [a, c] = RND[n + 5], t0 = (n / 26) * 5.6, q = ramp(s, t0, t0 + 1.8), m = (n * 11) % 26, t = (m < 11 ? m / 10 : (m - 11) / 14) * Math.PI, w = m < 11 ? 1 : 1.62, x1 = 200 + Math.cos(t) * 76 * w, y1 = 208 + Math.sin(t) * 33 * w; ring(x1, y1, 5, '150,164,206', 0.9 * (1 - ramp(q, 0.9, 1)), 1.3); if (q <= 0) continue; const x = lerp(140 + a * 120, x1, q), y = lerp(10 + c * 14, y1, q * q); haze(x, y, 20, 16, 0.8); light(x, y, 4.6, LAMP, 1); }
    },
    lastday({ s, now }) {
      // 天边大亮；躺在地上的一圈圈都亮了，起来
      const k = ramp(s, 0.2, 5); sky(1 - k * 0.7); K.dawn(0.9 * k); haze(200, 158, 460 * k + 1, 190 * k + 1, 1.4 * k); hills(158, L, R, 1); ground(164, '#1f2743'); jesus(200, 126, now, lerp(8, 13, k), 1, 3); glow(200, 126, 0.6 * k, now, 140); for (let n = 0; n < 44; n++) { const [a, c, d] = RND[n + 77], x = -160 + a * 720, y = 182 + c * 78, q = ramp(s, 1.6 + d * 2.6, 3.8 + d * 2.6); ell(x, y + 6, 10, 2.6); fill(`rgba(255,226,158,${0.3 * q})`); husk(x, y - 26 * q * (0.5 + c * 0.5), q, now, 4.4); }
    },
    murmur({ s, now }) {
      // 拿撒勒的木工院子：约瑟、马利亚，和他；一旁的人嘀嘀咕咕
      const k = ramp(s, 0.4, 3.4); day(0.45); village(330, 134, 0.6, 0.5, now); far(138, 0.7); ground(140, '#22304a'); house(94, 206, 1.5, now, { stair: 0 }); at(196, 226, 0, () => { box(-46, -26, 92, 8, '#7a5638', WOOD, 1, 1.4); for (const e of [-38, 32]) box(e, -18, 7, 20, '#5a422c', WOOD, 1, 1); box(-58, -34, 100, 8, '#9a724a', '255,220,166', 1, 1.2); for (let n = 0; n < 7; n++) { ell(-40 + n * 13, 4 + (n % 2) * 4, 4, 1.8, n); ink('255,220,166', 0.9, 1.2); } seg(12, -36, 30, -54, WOOD, 1, 3); quad([[26, -58], [40, -56], [38, -46], [28, -50]], '#8a8478', STONE, 1, 1.2); }); haze(168, 180, 120, 60, 0.9); one(138, 182, JOSEPH, 7, 1, now); one(168, 176, MARY, 6.4, 1, now); jesus(206, 176, now, 8.4, 1, 2); [[296, 214], [322, 206], [346, 220], [310, 236], [338, 246], [366, 236], [380, 208]].forEach(([x, y], n) => { one(lerp(x + 90, x, k), y, n % 3 ? LAMP : PHAR, 5.6, 1, now + n); if (n % 2 === 0) say(lerp(x + 90, x, k), y, n % 4 ? 0.4 : 2.7, now + n * 0.7, PHAR, k, 13, 8, 0.5); });
    },
    draw({ s, now }) {
      // 高处的光牵着人，一根根金线把他们带到他跟前
      const k = ramp(s, 0.8, 6.8); sky(0.7); high(now, 0.9, 0, 130); ground(160, '#1a2543'); hills(160, L, R, 0.6); haze(200, 190, 120, 70, 1); jesus(200, 190, now, 10, 1, 3); [[-40, 214], [20, 248], [60, 206], [96, 258], [150, 262], [250, 262], [300, 256], [340, 204], [384, 246], [440, 216]].forEach(([x0, y0], n) => { const q = k * (0.86 + (n % 3) * 0.05), x = lerp(x0, 200 + (x0 - 200) * 0.24, q), y = lerp(y0, 208 + (n % 3) * 11, q), X = (u) => lerp(200, x, u), Y = (u) => lerp(20, y, u) - Math.sin(Math.PI * u) * -14, pts = []; for (let u = 0; u <= 1.001; u += 0.05) pts.push([X(u) + (x - 200) * 0.5 * Math.sin(Math.PI * u), Y(u)]); path(pts); ink(GOLD, 0.34, 1.2); for (let m = 0; m < 3; m++) { const u = 1 - ((now * 0.22 + m / 3 + n * 0.17) % 1), [a, c] = pts[Math.round(u * 20)]; ell(a, c, 2, 2.4); fill(`rgba(${HOLY},${Math.sin(Math.PI * u)})`); } prints((u) => [lerp(x0, x, u), lerp(y0 + 6, y + 6, u)], 1, LAMP, 0.8, 0.14); folk(x, y, 1, 5); });
    },
    taught({ s, now }) {
      // 先知的书卷摊开着，高处的话传下来；听了、学了的，就到他这里来
      const k = ramp(s, 2.6, 7); sky(0.6); high(now, 0.7, -12, 110); ground(152, '#1a2543'); scroll(96, 126, 130, 58, ramp(s, 0, 2.6), 1, 3); for (let n = 0; n < 5; n++) { const q = (now * 0.22 + n / 5) % 1; g.beginPath(); g.arc(200, 0, 60 + q * 170, Math.PI * 0.34, Math.PI * 0.68); ink(HOLY, 0.8 * Math.sin(Math.PI * q), 1.5); } haze(320, 202, 130, 70, 1); jesus(320, 200, now, 10, 1, 3); for (let n = 0; n < 12; n++) { const x0 = 40 + (n % 6) * 34 + (n > 5 ? 14 : 0), y0 = n > 5 ? 242 : 212, go = n % 4 !== 3, q = go ? ramp(k, (11 - n) * 0.03, 0.62 + (11 - n) * 0.03) : 0, t = (n / 12) * TAU, x = lerp(x0, 320 + Math.cos(t) * 48, q), y = lerp(y0, 216 + Math.sin(t) * 28, q); if (go) haze(x, y, 26 * ramp(s, 1.4, 3), 18, ramp(s, 1.4, 3)); folk(x, y, go ? 1 : 0.6, 4.8, go ? LAMP : WEAK); }
    },
    died({ s, now }) {
      // 左边：荒野里吃过吗哪的祖先，一个个只剩一圈；右边：吃这粮的一直亮着
      const k = ramp(s, 0.6, 6.4); desert(now, 0.35); { const q = g.createLinearGradient(110, 0, 270, 0); q.addColorStop(0, 'rgba(6,9,20,0.4)'); q.addColorStop(1, 'rgba(6,9,20,0)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); } for (const [x, y, z] of [[36, 176, 0.76], [124, 172, 0.7], [-90, 178, 0.9], [-230, 174, 0.8]]) tent(x, y, z, 0.7 * (1 - k)); for (let n = 0; n < 44; n++) { const [a, c] = RND[n + 9]; ell(-160 + a * 340, 194 + c * 66, 2.2, 1.5); fill('#e8e2d0'); } for (let n = 0; n < 12; n++) { const [a, c, d] = RND[n + 61], x = 22 + (n % 5) * 34 + a * 10, y = 204 + Math.floor(n / 5) * 22 + c * 8; husk(x, y, 1 - ramp(k, d * 0.6, d * 0.6 + 0.35), now, 5); } haze(306, 196, 170, 110, 1); bread(306, 194, 42, 1); for (let n = 0; n < 10; n++) { const t = (n / 10) * TAU, x = 306 + Math.cos(t) * 82, y = 222 + Math.sin(t) * 32; if (y < 200) continue; haze(x, y, 28, 20, 1); light(x, y, 5.2 + 0.5 * Math.sin(now * 2 + n), '255,232,186', 1); } jesus(306, 142, now, 9, 1, 3);
    },
    flesh({ s, now }) {
      // 活的粮掰开，一块一块送到整个世界去
      const k = ramp(s, 0.6, 2.8), w = ramp(s, 2.4, 7.2); sky(0.8); hills(128, L, R, 0.8); ground(134, '#151d38'); bread(200, 96, 50, 1, k); [[44, 170, 0.32], [124, 156, 0.26], [276, 156, 0.26], [356, 170, 0.32], [36, 246, 0.46], [142, 230, 0.42], [262, 232, 0.42], [366, 248, 0.46], [-90, 210, 0.4], [490, 210, 0.4], [620, 244, 0.5], [-230, 240, 0.5]].forEach(([x, y, z], n) => { const t0 = (n % 8) * 0.07, q = ramp(w, t0, t0 + 0.5), f = ramp(q, 0.85, 1); haze(x, y - 10, 90 * z * 2 * f, 40 * f, 1.1 * f); village(x, y, z, 0.03 + f, now, n); if (q > 0 && q < 1) { const px = lerp(200, x, q), py = lerp(100, y - 10, q) - Math.sin(Math.PI * q) * 30; haze(px, py, 26, 20, 1); quad([[px - 7, py + 3], [px - 5, py - 4], [px + 4, py - 5], [px + 8, py + 1], [px + 2, py + 5]], '#e2b062', '255,240,206', 1, 1.2); } });
    },
    quarrel({ s, now }) {
      // 他们分成两边，对着争
      street(now); const k = ramp(s, 0, 2.6); for (const e of [-1, 1]) for (let n = 0; n < 9; n++) { const x = 200 + e * (lerp(120, 48, k) + (n % 3) * 32 + RND[n][0] * 12) + Math.sin(now * 3 + n * 2) * 2.4, y = 206 + Math.floor(n / 3) * 20 + RND[n][1] * 6; one(x, y, e < 0 ? PHAR : LAMP, 6, 1, now); if (n % 3 === 0) say(x, y, e < 0 ? 0 : Math.PI, now * 1.7 + n, e < 0 ? PHAR : LAMP, k, 30, 11, 0.42); }
    },
    cup({ s, now }) {
      // 掰开的饼，和倒满的一碗：食物和饮料
      const k = ramp(s, 0.4, 4.4); sky(0.5); g.fillStyle = '#1a2140'; g.fillRect(L, -400, R - L, 600); g.fillStyle = '#4a3428'; g.fillRect(L, 200, R - L, 400); seg(L, 200, R, 200, WOOD, 1, 2.4); for (let n = 1; n < 6; n++) seg(L, 200 + n * 14, R, 200 + n * 14, WOOD, 0.24, 0.8); haze(200, 170, 300 * k + 30, 150 * k + 20, 1.2 * k); jesus(200, 96, now, lerp(9, 13, k), 1, 3); bread(118, 212, 52, 0.4 + 0.6 * k, 0.55 * ramp(s, 0.2, 2)); bowl(292, 244, 2.6, ramp(s, 1.4, 4.4), WINE); if (s > 1.2 && s < 4.6) { const q = 1; seg(330, 134, 300, 206, WINE, q, 3.4); at(344, 132, -2.1, () => jar(0, 16, 40, 1)); } for (let n = 0; n < 9; n++) { const x = 62 + n * 34, q = ramp(s, 3.6 + n * 0.2, 5.4 + n * 0.2); husk(x, 262 + (n % 2) * 8 - 6, q, now, 5); }
    },
    remain({ s, now }) {
      // 一点光走进他的光里；他的光也在那一点光里亮起来
      const k = ramp(s, 0.2, 3.4), w = ramp(s, 3.2, 6.8); sky(0.9); ground(226, '#17203c'); hills(226, L, R, 0.5); haze(200, 150, 330, 190, 1.3); glow(200, 128, 0.8, now, 170); jesus(200, 128, now, 12, 1, 2); [[70, 118], [112, 176], [158, 214], [244, 210], [296, 172], [330, 112], [128, 70], [276, 66]].forEach(([x1, y1], n) => { const e = x1 < 200 ? -1 : 1, q = ramp(s, n * 0.16, 2.2 + n * 0.16), x = lerp(200 + e * (190 + (n % 3) * 22), x1, q), y = lerp(250 - (n % 3) * 6, y1, q), u = ramp(w, (n % 4) * 0.12, 0.6 + (n % 4) * 0.12); haze(x, y, 44, 34, 0.9, '150,190,255'); light(x, y, 10, '150,186,246', 0.75); light(x, y, 0.1 + 5.6 * u, '255,220,140', u); if (u > 0.05) for (let m = 0; m < 3; m++) { const v = (now * 0.24 + m / 3 + n * 0.21) % 1; ell(lerp(200, x, v), lerp(128, y, v), 1.8, 1.8); fill(`rgba(${HOLY},${u * Math.sin(Math.PI * v)})`); } });
    },
    syn({ s, now }) {
      // 会堂：几排石头柱子，沿墙的石阶上坐满了人，他在中间教导
      const k = ramp(s, 0.2, 4); room(now, { FY: 186 }); for (let r = 0; r < 3; r++) { box(L, 160 + r * 11, R - L, 11, ['#39425f', '#333c5a', '#2d3654'][r], STONE, 0.7, 1); } for (const x of [-250, -110, 28, 372, 510, 650]) { box(x - 12, 44, 24, 170, '#46506e', STONE, 1, 1.5); box(x - 18, 38, 36, 10, '#59607c', STONE, 1, 1.2); box(x - 17, 206, 34, 10, '#59607c', STONE, 1, 1.2); } for (let n = 0; n < 34; n++) { const [a, c, d] = RND[n + 130], x = 48 + (n % 17) * 19 + a * 6, y = 152 + Math.floor(n / 17) * 13 + c * 4; folk(x, y, 1, 4 + d * 0.8); } haze(200, 214, 210 * k + 40, 80, 1.1); one(140, 236, PHAR, 5.6, 1, now); one(258, 238, PHAR, 5.6, 1, now); scroll(200, 246, 88, 28, 1, 1, 3); jesus(lerp(40, 200, k), lerp(236, 206, k), now, 10, 1, 3); say(lerp(40, 200, k), 206, -Math.PI / 2, now, GOLD, ramp(s, 3.6, 4.6), 54, 18, 0.7); lamp(330, 208, now, 1, 1);
    },
    hard({ s, now }) {
      // 一块大石头横在路上：这话他们搬不动、过不去，往后退
      const k = ramp(s, 0.2, 2.2), w = ramp(s, 2.8, 6.2); day(0.35); far(126, 0.8); ground(132, '#22304a'); tufts(146, 110, now, 60); road((t) => [lerp(-440, 840, t), 226 + Math.sin(t * 6) * 5], 44, 44); haze(330, 204, 110, 70, 1); jesus(332, 212, now, 9.6, 1, 3); path([[160, 256], [166, 226], [182, 208], [186, 184], [214, 164], [246, 168], [266, 182], [280, 206], [300, 224], [298, 252], [270, 259], [206, 261]]); g.closePath(); fill('#59607c'); ink(STONE, 1, 2); for (const q of [[[186, 184], [212, 200], [206, 261]], [[246, 168], [236, 196], [212, 200]], [[236, 196], [280, 206]], [[236, 196], [252, 230], [270, 259]]]) { shape(q); ink(STONE, 0.5, 1.2); } for (let n = 0; n < 14; n++) { const [a, c] = RND[n + 24], x0 = 120 + (n % 5) * 11 + a * 6, x = lerp(x0 - 130, x0 + (n % 5 === 4 ? 6 : 0), k) - w * (26 + a * 44), y = 196 + (n % 4) * 16 + c * 8; folk(x, y, 1, 5); if (n % 4 === 1) say(x, y, 0.3, now + n, LAMP, 1 - w * 0.5, 18, 9, 0.45); }
    },
    ascend({ s, now }) {
      // 他升上去，回到原来所在的光里；底下的人仰着看
      const k = ramp(s, 0.8, 6.8), y = lerp(202, 14, k); sky(0.7); high(now, 0.6 + 0.4 * k, -6, 140); g.save(); g.translate(0, 34); clouds(0.95, 60 + k * 40); g.restore(); hills(198, L, R, 0.8); ground(204, '#1a2543'); for (let n = 0; n < 24; n++) { const u = n / 24; if (u < k) { ell(200 + Math.sin(u * 8) * 5, lerp(202, y + 12, u / k), 2.2, 3.2); fill(`rgba(${GOLD},${0.25 + 0.5 * u})`); } } jesus(200, y, now, 10, 1, 3); [[66, 226], [104, 240], [142, 226], [180, 246], [222, 246], [258, 226], [296, 240], [334, 226]].forEach(([x, q], n) => { folk(x, q, 1, 5.2); haze(x, q, 26, 18, k); if (n % 3 === 0) stone(x + 14, q + 12, 0.7, n); });
    },
    spirit({ s, now }) {
      // 灵像风一样吹过去，一圈圈灰着的活过来；也有几个没有动
      const k = ramp(s, 0.2, 6); sky(0.8); hills(170, L, R, 0.7); ground(176, '#1a2543'); jesus(26, 166, now, 9.6, 1, 3); g.save(); g.beginPath(); g.rect(L, -400, lerp(60, 560, k) - L, 1100); g.clip(); for (let m = 0; m < 2; m++) strands(40, 168 + m * 26, 1, now + m, 0.75, 470, 1.3 + m * 0.3, m ? HOLY : GOLD); g.restore(); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 28], x = 66 + ((n * 0.618) % 1) * 330 + (n > 24 ? 240 : 0), y = 192 + c * 66, no = n % 7 === 3, q = no ? 0 : ramp(lerp(60, 520, k), x, x + 50); husk(x, y - q * 8, q, now, 4.6 + d); }
    },
    leave({ s, now }) {
      // 许多人转身走了；路上一串串脚印往远处去，只剩下十二个
      const k = ramp(s, 0.4, 7); day(0.3); far(118, 0.8); ground(124, '#22304a'); tufts(140, 110, now, 50); const Q = curve([260, 224], [330, 210], [200, 160], [330, 122]); road(Q, 40, 6, 0.9); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 50], t = cl(k * 1.02 - (n / 30) * 0.42 + 0.02), [x, y] = Q(t), w = 78 * (1 - t) ** 1.6; if (n % 5 === 0) prints((u) => { const [i, j] = Q(u); return [i + (a - 0.5) * 26 * (1 - u), j + 4]; }, t, LAMP, 0.8, 0.06, 0); folk(x + (a - 0.3) * w, y + (c - 0.5) * w * 0.6, 1 - t * 0.35, lerp(4.8, 2, t) + d * 0.4); } haze(104, 214, 110, 60, 1); jesus(104, 212, now, 10, 1, 3); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.2; one(104 + Math.cos(t) * 66, 220 + Math.sin(t) * 32, n === 2 ? JOHN : LAMP, 5.4, 1, now); }
    },
    twelve({ s, now }) {
      // 空空的地上只剩他和十二个；他回过头来问
      const k = ramp(s, 0.6, 3.6); sky(0.9); hills(140, L, R, 0.8); ground(146, '#1f2a46'); const Q = curve([250, 236], [330, 220], [260, 170], [350, 146]); prints(Q, 1, LAMP, 0.8, 0.04, 0.12); prints((t) => { const [x, y] = Q(t); return [x + 14 * (1 - t), y + 9 * (1 - t)]; }, 1, LAMP, 0.7, 0.05, 0.14); haze(lerp(236, 200, k), 204, 130, 70, 1); jesus(lerp(236, 200, k), 206, now, 10.4, 1, 3); say(lerp(236, 200, k), 206, Math.PI, now, GOLD, ramp(s, 3, 4), 50, 18, 0.42); for (let n = 0; n < 12; n++) { const x = 34 + (n % 4) * 30 + (Math.floor(n / 4) % 2) * 12 + RND[n][0] * 6, y = 196 + Math.floor(n / 4) * 24 + RND[n][1] * 5; one(x, y, n === 3 ? JOHN : LAMP, 5.8, 1, now); }
    },
    peter({ s, now }) {
      // 别的路一条条暗下去，没有别处可去；彼得走到他跟前，永生的话流到他们那里
      const k = ramp(s, 0.2, 3), w = ramp(s, 2.6, 6); sky(1); ground(146, '#141c36'); hills(146, L, R, 0.6); for (const P of [curve([150, 250], [60, 220], [40, 180], [-20, 148]), curve([150, 250], [140, 210], [100, 170], [110, 147]), curve([160, 256], [260, 262], [420, 250], [520, 210])]) road(P, 26, 6, 1 - k * 0.8); haze(270, 186, 190, 110, 0.7 + 0.5 * w); jesus(270, 188, now, lerp(9.6, 13, w), 1, 3); strands(258, 192, -1, now, w * 0.8, 200, 0.55, HOLY); one(lerp(120, 206, k), lerp(228, 208, k), JOHN, 8, 1, now); say(lerp(120, 206, k), lerp(228, 208, k), -0.25, now, JOHN, 1 - w, 34, 13, 0.42); for (let n = 0; n < 11; n++) { const x = 60 + (n % 6) * 26 + (n > 5 ? 12 : 0), y = n > 5 ? 256 : 234; haze(x, y, 30 * w, 20 * w, w); one(x, y, LAMP, 5.4, 1, now); }
    },
    one({ s, now }) {
      // 十二个围着他；其中一个的光里，黑影长了出来
      const k = ramp(s, 1.6, 6); sky(0.9); hills(128, L, R, 0.7); ground(134, '#1a2543'); haze(200, 196, 150, 80, 1); jesus(200, 196, now, 11, 1, 3); for (let n = 0; n < 12; n++) { const t = (n / 12) * TAU + 0.26, x = 200 + Math.cos(t) * 128, y = 206 + Math.sin(t) * 46; if (n === 1) { shade(x + 2, y - 16 * k, 0.86 * k + 0.02, now, k); shape([[x, y + 4], [x + 30, y + 14, x + 70 * k + 6, y + 20], [x + 30, y + 20, x, y + 6]]); g.closePath(); fill(`rgba(4,6,14,${0.8 * k})`); one(x, y, LAMP, 5.8, 1 - k, now); one(x, y, '206,72,58', 5.8, k, now); } else one(x, y, n === 7 ? JOHN : LAMP, 5.8, 1, now); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
