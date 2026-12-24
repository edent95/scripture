// 《约翰福音》第 7 章故事版的画面：住棚节（树枝搭的棚子）、暗暗上耶路撒冷、圣殿里的教导、活水的江河、空手回来的差役、尼哥底母。
// 光的说法照第 1、5 章：耶稣 金，兄弟们 青，众人 蓝白，法利赛人与祭司长 淡紫，差役 红，尼哥底母 深紫 NICO，摩西 浅金。上帝没有样子，只有高处的大光；灵只画成风一样的细线。
// 棚子 booth：四根木杆，顶上盖着棕枝、橄榄枝，节期里每一幕都看得见。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { HOLY, MOSES, NICO, PHAR, PRIEST, RND, STONE, WOOD } from './john-1.js';
import { RUST, WEAK, signProps } from './john-5.js';

const BRO = '118,206,206', LEAF = '150,206,186';
const b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('耶稣在北边的加利利一带走动', 'galilee', 7.5),
  b('犹太人的住棚节快到了', 'booths', 8),
  b('把自己显给世界看吧', 'brothers', 7),
  b('因为我指证它做的事是恶的', 'hate', 7.5),
  b('他自己仍留在加利利', 'stay', 7),
  b('像是暗暗去的', 'secret', 7.5),
  b('那个人在哪里', 'seek', 7.5),
  b('他是把人带偏的', 'murmur', 6.5),
  b('没有人敢公开谈论他', 'fear', 7),
  b('节期已经过了一半', 'teach', 7.5),
  b('这个人没有学过', 'letters', 7),
  b('我的教导不是我自己的', 'source', 7.5),
  b('求的是自己的荣耀', 'glory', 7.5),
  b('摩西不是把律法给了你们吗', 'law', 7),
  b('我做了一件事', 'deed', 6.5),
  b('他们在安息日也给人行割礼', 'child', 7),
  b('不要凭外表判断', 'fair', 7),
  b('你看，他公开讲话', 'open', 7),
  b('却没有人知道他从哪里来', 'where', 7.5),
  b('是他派了我来', 'from', 7),
  b('他们就想捉拿他', 'seize', 7),
  b('可是人群里有许多人信了他', 'many', 7),
  b('派差役去捉拿他', 'officers', 7),
  b('我和你们在一起的时间不多了', 'go', 8),
  b('散居在希腊人当中', 'greeks', 7.5),
  b('人要是渴了', 'thirst', 8),
  b('流出活水的江河来', 'river', 9),
  b('那时还没有赐下圣灵', 'spirit', 7.5),
  b('出自大卫住过的村子伯利恒', 'david', 7.5),
  b('于是人群因为他起了分裂', 'split', 7),
  b('你们为什么没有把他带来', 'back', 7),
  b('从来没有人像他这样说话', 'never', 7),
  b('这群不懂律法的百姓', 'curse', 7),
  b('有一个人叫尼哥底母', 'nico', 7),
  b('加利利不会出先知', 'search', 7),
  b('于是各人都回自己的家去了', 'home', 8),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));

const sets = (K) => {
  const { g, at, clouds, ell, fill, hills, ink, jar, light, path, ring, seg, sky } = K;
  const S = signProps(K), { boat, bowl, box, colonnade, court, curve, day, fade, far, folk, ground, haze, high, house, husk, jerusalem, jesus, lake, lamp, mob, olive, one, paving, prints, quad, road, roll, rolled, room, say, scroll, shade, shape, sheep, stone, strands, street, sun, tufts, village } = S;
  /** 一枝棕枝：中间一根梗，两边细叶 */
  const frond = (x, y, len, a, c = '94,150,112') => at(x, y, a, () => { shape([[0, 0], [len * 0.5, -len * 0.16, len, len * 0.06]]); ink(c, 1, 1.8); for (let n = 1; n < 10; n++) { const u = n / 10, px = len * u, py = -len * 0.3 * u * (1 - u) + len * 0.06 * u * u, h = len * 0.26 * Math.sin(Math.PI * (u * 0.8 + 0.16)); seg(px, py, px + h * 0.7, py - h, n % 2 ? c : '156,200,150', 0.95, 1.2); seg(px, py, px + h * 0.7, py + h, n % 2 ? c : '156,200,150', 0.95, 1.2); } });
  /** 住棚节的棚子，底边中间在 (x, y)；up 搭好几成 */
  const booth = (x, y, k, now, up = 1, lit = 1) => at(x, y, 0, () => { g.scale(k, k); const p = cl(up * 2.4), r = cl(up * 2.4 - 0.9); for (const e of [-26, 26]) seg(e * 0.8, -46 * p, e * 0.8, -4, '146,108,70', 0.8, 2.6); if (r > 0.2) { g.fillStyle = 'rgba(28,40,44,0.92)'; g.fillRect(-24, -44, 48, 40); haze(0, -16, 60, 44, 0.9 * lit * r); for (let n = 0; n < 9; n++) { const e = -22 + n * 5.4; seg(e, -44, e + (n % 2 ? 2 : -2), -5, n % 2 ? '86,130,104' : '118,166,124', 0.45, 1.3); } if (lit > 0.05) { g.fillStyle = `rgba(255,210,130,${0.75 * lit * r})`; g.fillRect(-9, -31, 18, 29); } } for (const e of [-34, 34]) seg(e, -50 * p, e, 0, WOOD, 1, 3.6); if (p > 0.9) { seg(-39, -49, 39, -49, WOOD, 1, 3.4); seg(-33, -45, 33, -45, WOOD, 0.8, 2.4); } const N = 9; for (let n = 0; n < N; n++) { const q = cl(r * 1.3 * N - n * 1.1); if (q <= 0) continue; const e = n % 2 ? 1 : -1, m = (n * 5) % N; frond(-32 + m * 8 - e * 9, -51 - (n % 3) * 3 - (1 - q) * 26, 30, e > 0 ? 0.12 + Math.sin(now * 0.8 + n) * 0.03 : Math.PI - 0.12, n % 3 ? '94,150,112' : '122,168,104'); } });
  /** 屋顶上、街边都搭着棚子的耶路撒冷 */
  const town = (now, { d = 0.3, lit = 0.8 } = {}) => { day(d); hills(108, L, R, 0.7); S.wall(120, 176, '#1d2947'); for (const [x, k, t] of [[-310, 1.1, 1], [-150, 1.16, 0], [24, 1.1, 1], [196, 1.2, 1], [372, 1.1, 0], [540, 1.16, 1], [710, 1.1, 1]]) { house(x, 188, k, now, { stair: 0, lit }); if (t) booth(x - 10, 188 - 50 * k, 0.7, now, 1, lit); } paving(190, '#2a2c48'); };
  const yard = (now, o) => { court(now, o); booth(-40, 198, 0.9, now); booth(438, 198, 0.9, now); booth(20, 178, 0.6, now); booth(380, 178, 0.6, now); };
  /** 差役：一点红光，提着一根短棒 */
  const guard = (x, y, now, r = 5.8) => { one(x, y, RUST, r, 1, now); seg(x + 8, y + 8, x + 13, y - 9, WOOD, 1, 3.2); };
  /** 裹在布里的孩子：一卷平放的软布，一头亮着一点小光 */
  const baby = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { path([[-3 + n * 0.6, 5 - n * 3], [17 - n * 0.6, 5 - n * 3], [20 - n * 0.6, 8 - n * 3], [-6 + n * 0.6, 8 - n * 3]]); g.closePath(); fill(['#a89f8c', '#bdb4a0', '#d6cdb8'][n]); ink('255,246,226', 1, 0.8); } path([[25, 7], [28, 1.6], [34, 0], [38, 3.4], [33, 7.6]]); g.closePath(); fill('#7d8496'); ink('226,234,250', 1, 0.9); seg(28.5, 6, 33, 1.4, '226,234,250', 0.6, 0.7); light(-17, 2, 3.8, LAMP, 1); });
  /** 祭司长和法利赛人议事的屋子：半圈石凳 */
  const council = (now) => { room(now, { FY: 180, door: 200, open: 0 }); for (let r = 0; r < 2; r++) { shape([[L, 206 + r * 14], [60, 202 + r * 14, 120, 190 + r * 14], [200, 184 + r * 14, 280, 190 + r * 14], [340, 202 + r * 14, R, 206 + r * 14], [R, 220 + r * 14], [340, 216 + r * 14, 280, 204 + r * 14], [200, 198 + r * 14, 120, 204 + r * 14], [60, 216 + r * 14, L, 220 + r * 14]]); g.closePath(); fill(r ? '#39425f' : '#333c5a'); ink(STONE, 0.8, 1.1); } lamp(60, 168, now, 1, 1); lamp(330, 168, now, 1, 1); };
  const SEATS = [[26, 200], [66, 193], [106, 186], [148, 181], [250, 181], [292, 186], [334, 193], [374, 200]];

  return {
    galilee({ s, now }) {
      // 北边湖边的村子，他一个一个走；南边那座城上聚着红的、紫的光
      day(0.45); lake(108, 142, now); g.fillStyle = '#1f3a3c'; g.fillRect(L, 142, R - L, 500); seg(L, 142, R, 142, LEAF, 0.7, 1.1); tufts(154, 100, now, 80); const Q = curve([20, 172], [130, 160], [120, 236], [206, 224]); road(Q, 8, 16); village(66, 166, 0.42, 0.8, now); village(-70, 176, 0.5, 0.7, now, 2); village(150, 206, 0.46, 0.8, now, 1); boat(180, 128, 0.36, now); shape([[270, 330], [286, 230, 330, 210], [380, 196, 460, 200], [R, 196], [R, 700], [270, 700]]); g.closePath(); fill('#2a2438'); ink(STONE, 0.7, 1.2); jerusalem(352, 216, 0.36, now, { lit: 0.3 }); haze(352, 186, 110, 60, 1, RUST); for (const [x, y] of [[316, 228], [334, 236], [354, 230], [374, 238], [394, 228]]) one(x, y, x % 4 ? PHAR : RUST, 4.4, 1, now + x); const t = ramp(s, 0, 5.6) * 0.98, [x, y] = Q(t), w = ramp(s, 5.6, 7.2), fx = lerp(x, 178, w), fy = lerp(y, 246, w); prints(Q, t, GOLD, 0.9, 0.05, 0); haze(fx, fy, 70, 40, 1); jesus(fx, fy - 5, now, 8, 1, 2);
    },
    booths({ s, now }) {
      // 家家在屋顶上、院子里用树枝搭棚子
      const k = (n) => ramp(s, n * 0.55, 3.4 + n * 0.55); day(0.55); hills(112, L, R, 0.8); g.fillStyle = '#24304e'; g.fillRect(L, 118, R - L, 500); for (const [x, z, n] of [[-250, 1.1, 2], [-96, 1.16, 1], [66, 1.2, 0], [330, 1.16, 1], [500, 1.2, 2], [670, 1.1, 0]]) { house(x, 184, z, now, { stair: 0, lit: 0.7 }); booth(x, 184 - 50 * z, 0.86, now, k(n), 0.9); } paving(186, '#2a2c48'); booth(198, 246, 1.7, now, k(0), 1); booth(-60, 250, 1.4, now, k(2), 1); booth(470, 250, 1.4, now, k(1), 1); for (const [x, y, n] of [[108, 250, 0], [288, 252, 1], [330, 240, 2], [66, 236, 3]]) { const q = 1 - ramp(s, 2.4 + n * 0.5, 4.6 + n * 0.5), a = x + (n % 2 ? 30 : -30) * q; one(a, y, LAMP, 5.6, 1, now); if (q > 0.05) frond(a - 4, y - 12, 28, n % 2 ? Math.PI + 0.3 : -0.3); } for (let n = 0; n < 6; n++) frond(20 + n * 7, 262 + (n % 2) * 4, 30, -0.15 + (n % 3) * 0.12, n % 2 ? '94,150,112' : '122,168,104');
    },
    brothers({ s, now }) {
      // 兄弟们指着往耶路撒冷去的路，催他上去
      const k = ramp(s, 0.8, 4.6); day(0.5); hills(126, L, R, 0.8); ground(132, '#22304a'); jerusalem(330, 126, 0.32, now, { lit: 1 }); haze(330, 104, 130 * k, 70 * k, k); tufts(146, 110, now, 70); const Q = curve([150, 246], [260, 250], [250, 170], [330, 130]); road(Q, 30, 5); house(20, 206, 1.1, now, { stair: 0 }); jesus(110, 226, now, 9.6, 1, 3); [[172, 204], [196, 224], [186, 246], [218, 206]].forEach(([x, y], n) => { one(x, y, BRO, 6.4, 1, now + n); if (n < 3) say(x, y, Math.PI - 0.2 + n * 0.15, now + n, BRO, 1 - k * 0.6, 32, 12, 0.42); }); for (let n = 0; n < 14; n++) { const u = n / 14; if (u < k) { const [x, y] = Q(0.24 + u * 0.72); ell(x, y, 3 * (1.1 - u), 1.6 * (1.1 - u)); fill(`rgba(${BRO},0.95)`); } }
    },
    hate({ s, now }) {
      // 他的光照到街上，藏着的黑影都显出来了，它们朝他扑
      street(now, 0.3); const k = ramp(s, 0.2, 3.4), w = ramp(s, 3, 6.6); haze(200, 226, 300 * k + 40, 90 * k + 30, 1.2); jesus(200, 222, now, 10, 1, 3); [[34, 210], [92, 250], [310, 250], [366, 210], [-50, 240], [450, 240]].forEach(([x, y], n) => { const e = x < 200 ? 1 : -1, q = ramp(k, 0.2 + n * 0.06, 0.6 + n * 0.06); shade(x + e * 22 * w + Math.sin(now * 3 + n) * 2 * w, y - 6, 0.9, now + n, q); if (w > 0.1) for (let m = 0; m < 3; m++) { const a = x + e * (22 * w + 22); seg(a, y - 14 + m * 8, a + e * (10 + 4 * Math.sin(now * 5 + m)), y - 14 + m * 8, RUST, w, 1.5); } }); for (const [x, y] of [[130, 206], [270, 206]]) folk(x, y, 1, 5, BRO);
    },
    stay({ s, now }) {
      // 上去过节的人扛着树枝沿路走远；他一个人留在湖边
      const k = ramp(s, 0, 6.8); day(lerp(0.5, 0.3, k)); lake(112, 150, now); boat(70, 134, 0.4, now); ground(150, '#22304a'); tufts(162, 100, now, 60); const Q = curve([140, 236], [260, 252], [270, 180], [390, 158]); road(Q, 28, 8); for (let n = 0; n < 9; n++) { const t = lerp(0.02, 0.72, k) + n * 0.055, [x, y] = Q(Math.min(1, t)), z = 1.1 - Math.min(1, t) * 0.5; if (t < 1) { one(x, y - 5, n < 4 ? BRO : LAMP, 5.6 * z, 1, now); if (n % 2) frond(x - 10 * z, y - 12 * z, 22 * z, -0.5); } } prints(Q, lerp(0.02, 0.72, k), BRO, 0.9, 0.05, 0); haze(84, 226, 100, 60, 1); jesus(84, 224, now, 9.6, 1, 3);
    },
    secret({ s, now }) {
      // 大路上人多灯亮；他在山谷里的小路上，一点小小的光往城里去
      const k = ramp(s, 0, 7); sky(0.9); jerusalem(306, 108, 0.42, now, { lit: 1 }); shape([[L, 160], [-60, 130, 80, 112], [200, 100, 320, 108], [460, 112, R, 104], [R, 700], [L, 700]]); g.closePath(); fill('#1b2443'); ink(STONE, 0.6, 1.1); const A = curve([-60, 186], [90, 176], [180, 134], [296, 112]); road(A, 18, 5); for (let n = 0; n < 30; n++) { const t = ((n / 30) + s * 0.012) % 1, [x, y] = A(t); folk(x, y - 4 + (n % 2) * 3, 1, lerp(4, 2.2, t), n % 4 ? LAMP : '255,214,150'); } shape([[L, 236], [40, 214, 130, 206], [220, 196, 300, 170], [360, 156, 420, 160], [R, 150], [R, 700], [L, 700]]); g.closePath(); fill('#121a34'); ink(STONE, 0.35, 1); for (let n = 0; n < 16; n++) { const [a, c] = RND[n + 40]; stone(30 + a * 360, 224 + c * 40, 0.7 + c * 0.5, n); } olive(96, 236, 0.9, now); olive(236, 222, 0.8, now); olive(346, 190, 0.7, now); const Q = curve([10, 268], [140, 262], [240, 256], [340, 134]), t = k * 0.9, [x, y] = Q(t); prints(Q, t, GOLD, lerp(0.9, 0.5, t), 0.04, 0); haze(x, y - 4, 44, 28, 0.8); jesus(x, y - 5, now, lerp(7, 4.2, t), 1, 1);
    },
    seek({ s, now }) {
      // 紫的光提着灯，在一间间棚子当中找来找去
      town(now, { d: 0.15, lit: 0.5 }); for (const [x, y, k] of [[60, 236, 1.1], [196, 230, 1], [336, 238, 1.1], [-70, 240, 1.2], [470, 236, 1.1]]) booth(x, y, k, now, 1, 0.35); for (let n = 0; n < 6; n++) { const e = n % 2 ? 1 : -1, x = 200 + Math.sin(s * 0.8 + n * 1.3) * 150 * (n % 3 ? 1 : 0.6) + (n - 2.5) * 22, y = 246 + (n % 3) * 9; haze(x + e * 12, y - 4, 60, 34, 1); one(x, y, PHAR, 5.8, 1, now); lamp(x + e * 14, y + 3, now, 1, 0.75); }
    },
    murmur({ s, now }) {
      // 人群里三三两两低声说：这边说好，那边说不好
      town(now, { d: 0.25 }); for (const [cx, cy, c, n0] of [[54, 220, LAMP, 0], [146, 246, WEAK, 1], [246, 218, LAMP, 2], [344, 246, WEAK, 3], [-60, 246, WEAK, 4], [460, 222, LAMP, 5]]) { const k = ramp(s, 0.2 + (n0 % 4) * 0.3, 2 + (n0 % 4) * 0.3); if (c === LAMP) haze(cx, cy, 70 * k, 40 * k, k); else haze(cx, cy, 70 * k, 40 * k, 0.8 * k, '70,84,150'); for (let n = 0; n < 5; n++) { const t = (n / 5) * TAU + n0, x = cx + Math.cos(t) * lerp(50, 24, k), y = cy + Math.sin(t) * lerp(20, 11, k); folk(x, y, 1, 5, c === LAMP ? (k > 0.6 ? '255,232,190' : LAMP) : (k > 0.6 ? '150,164,216' : LAMP)); if (n % 2 === 0) say(x, y, t + Math.PI, now + n + n0, c === LAMP ? GOLD : '150,164,216', k, 12, 8, 0.6); } }
    },
    fear({ s, now }) {
      // 紫的光走过来，说话的声音一处一处停了
      town(now, { d: 0.2 }); const x = lerp(-40, 356, ramp(s, 0, 6.4)); [[40, 214], [92, 240], [150, 212], [206, 242], [262, 214], [318, 242], [376, 214]].forEach(([a, c], n) => { const q = ramp(x, a - 50, a - 6); for (const [i, j] of [[-1, 0.5], [0.2, -0.8], [1, 0.9], [0.1, 1.5]]) folk(a + i * lerp(10, 16, q), c + j * lerp(6, 8, q), lerp(1, 0.55, q), 4.6); say(a - 10, c + 3, 0, now + n, LAMP, 1 - q, 9, 7, 0.6); }); haze(x, 256, 80, 34, 1, PHAR); for (let n = 0; n < 3; n++) one(x - n * 17, 256 + (n % 2) * 6, PHAR, 7, 1, now);
    },
    teach({ s, now }) {
      yard(now, { door: 0.4, glow: 0.9 }); const k = ramp(s, 0, 3.2), x = lerp(-10, 200, k); prints((q) => [lerp(-30, x - 8, q), 228], 1 - ramp(s, 4, 6) * 0.999, GOLD, 1, 0.06); for (let n = 0; n < 44; n++) { const [a, c, d] = RND[n + 22], t = Math.PI * (-0.12 + a * 1.24), r = 0.55 + c * 0.75, x1 = 200 + Math.cos(t) * 150 * r, y1 = 218 + Math.sin(t) * 46 * r, q = ramp(s, 1.6 + d * 2, 4 + d * 2), x0 = x1 + (n % 2 ? 160 : -160); if (y1 < 196) continue; folk(lerp(x0, x1, q), y1, 1, 4.4); } haze(x, 212, 120 + 100 * ramp(s, 3, 6), 70, 1); jesus(x, 212, now, 10, 1, 3); say(x, 212, Math.PI / 2, now, GOLD, ramp(s, 3.4, 4.6), 44, 17, 0.9);
    },
    letters({ s, now }) {
      // 那边几个人跟前堆满书卷；他空着手，经上的字却在他周围
      const k = ramp(s, 0.6, 5); court(now, { door: 0, glow: 0.4 }); for (let n = 0; n < 13; n++) rolled(306 + (n % 4) * 25 + (n > 7 ? 10 : 0), 252 - Math.floor(n / 4) * 11, 0.9, 0.06 * (n % 3)); scroll(330, 206 - 16, 74, 30, 1, 1, 3); mob([[284, 214], [388, 214], [270, 240], [284, 262]], now); haze(110, 212, 150 * k + 30, 90 * k + 20, 1.1); jesus(110, 216, now, 10.4, 1, 3); for (let n = 0; n < 40; n++) { const t = (n / 40) * TAU + now * 0.12, r = 46 + (n % 3) * 14, q = ramp(k, (n % 10) * 0.05, 0.5 + (n % 10) * 0.05), x = 110 + Math.cos(t) * r * 1.2, y = 214 + Math.sin(t) * r * 0.7; for (let m = 0; m < 3; m++) if (RND[n * 3 + m][0] > 0.25) seg(x - 6 + m * 5, y, x - 3 + m * 5, y, HOLY, q, 1.8); }
    },
    source({ s, now }) {
      // 教导从高处来，经过他，到愿意照着做的人那里
      const k = ramp(s, 0.2, 3), w = ramp(s, 2.8, 6.4); yard(now, { door: 0.2, glow: 0.5 }); high(now, 0.9, -6, 110); haze(200, 210, 130, 70, 1); for (let n = 0; n < 22; n++) { const q = (now * 0.2 + n / 22) % 1; if (q < k + 0.05) { ell(200 + Math.sin(q * 8 + n) * 9, lerp(10, 200, q), 2.2, 3); fill(`rgba(${HOLY},${Math.sin(Math.PI * q)})`); } } jesus(200, 210, now, 10, 1, 3); for (let n = 0; n < 9; n++) { const x = 40 + n * 40, y = 246 + (n % 2) * 12, go = n % 4 !== 2; for (let m = 0; m < 4; m++) { const q = (now * 0.26 + m / 4 + n * 0.11) % 1; if (go) { ell(lerp(200, x, q), lerp(214, y, q), 1.9, 1.9); fill(`rgba(${HOLY},${w * Math.sin(Math.PI * q)})`); } } if (go) haze(x, y, 32 * w, 20 * w, w); folk(x, y, go ? 1 : 0.6, 5.2, go ? (w > 0.7 ? '255,236,196' : LAMP) : WEAK); }
    },
    glory({ s, now }) {
      // 右边那个往自己身上堆光，越堆越虚，散了；左边他把光往高处送
      const k = ramp(s, 0.4, 3.4), w = ramp(s, 3.6, 6.8); sky(0.6); hills(166, L, R, 0.7); ground(172, '#1a2543'); high(now, 0.7 + 0.3 * k, -6, 120); haze(116, 214, 120, 70, 1); jesus(116, 214, now, 10, 1, 3); for (let n = 0; n < 26; n++) { const q = (now * 0.2 + n / 26) % 1; ell(lerp(116, 196, q) + Math.sin(q * 8 + n) * 7, lerp(204, 14, q), 2.2, 3); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } const z = lerp(1, 0.25, w); haze(300, 210, 120 * k, 84 * k, 1.2 * k * z, '255,206,120'); for (let n = 0; n < 5; n++) ring(300, 214, (18 + n * 13 * k) * (1 + w * 0.4), '255,206,120', k * (0.8 - n * 0.13) * z, 1.6); for (let n = 0; n < 20; n++) { const [a, c] = RND[n + 60], t = a * TAU, q = (now * 0.3 + c) % 1; ell(300 + Math.cos(t) * lerp(80, 8, q), 214 + Math.sin(t) * lerp(40, 6, q) + w * 40 * c, 2, 2); fill(`rgba(255,206,120,${k * (1 - w) * Math.sin(Math.PI * q)})`); } one(300, 214, w > 0.6 ? WEAK : PHAR, lerp(6, 9, k) * lerp(1, 0.62, w), lerp(1, 0.7, w), now); for (let n = 0; n < 6; n++) folk(170 + n * 14, 252 + (n % 2) * 8, 1, 4);
    },
    law({ s, now }) {
      // 摩西传下来的石版立在那里，人从旁边绕过去，没有一个停下来照着做；几个红的往他那边去
      const k = cl(s / 6.6); day(0.35); far(126, 0.8); ground(132, '#22304a'); tufts(146, 110, now, 50); one(268, 182, MOSES, 7.4, 1, now); seg(284, 152, 280, 216, WOOD, 1, 3); haze(200, 190, 110, 70, 1, MOSES); for (const e of [-1, 1]) at(200 + e * 27, 206, e * 0.07, () => { quad([[-22, 27], [-25, 4], [-22, -24], [-8, -31], [10, -28], [23, -30], [24, -6], [21, 14], [24, 27], [3, 31]], '#8d8576', '240,228,200', 1, 1.8); for (let n = 0; n < 5; n++) for (let m = 0; m < 6; m++) { const [a, c, d] = RND[n * 6 + m + 30], u = -15 + m * 5.8 + a * 1.6, v = -19 + n * 9 + c * 1.6; seg(u, v, u + (d - 0.5) * 6, v + 4.6, '44,38,42', 1, 1.5); } }); for (let n = 0; n < 18; n++) { const [a, c, d] = RND[n + 70], t = ((n / 18) + k * 0.34) % 1, x = lerp(-60, 470, t), dip = Math.exp(-(((x - 200) / 70) ** 2)), y = 206 + c * 22 + dip * 40; folk(x, y, 1, 4.6 + d); if (n % 3 === 0) prints((q) => { const X = x - 60 + q * 52; return [X, 206 + c * 22 + Math.exp(-(((X - 200) / 70) ** 2)) * 40 + 6]; }, 1, LAMP, 0.7, 0.2); } jesus(356, 170, now, 9, 1, 3); for (let n = 0; n < 3; n++) one(lerp(292, 318, k) + n * 9, lerp(140, 164, k) + n * 12, RUST, 5.4, 1, now + n);
    },
    deed({ s, now }) {
      // 早先那一件：卷好的席子、站起来的人；周围的人又惊又疑
      const k = ramp(s, 0.4, 3.6); yard(now, { door: 0, glow: 0.4 }); g.fillStyle = 'rgba(8,12,28,0.45)'; g.fillRect(L, -400, R - L, 1100); haze(200, 216, 190 * k, 100 * k, 1.2 * k); roll(236, 238, 1.5, -0.1); one(186, lerp(232, 204, k), k > 0.4 ? LAMP : WEAK, lerp(6, 11, k), 1, now); jesus(66, 216, now, 9.6, 1, 3); for (let n = 0; n < 12; n++) { const x = 286 + (n % 4) * 28 + RND[n][0] * 8, y = 204 + Math.floor(n / 4) * 22 - Math.abs(Math.sin(now * 2.4 + n)) * 4 * k; one(x, y, n % 3 ? LAMP : PHAR, 5.2, 1, now); }
    },
    child({ s, now }) {
      // 安息日，屋里点着灯；刚满八天的男孩是席边一点小光，旁边叠好的布和一把小石刀；家人和长辈围过来
      const k = ramp(s, 0.4, 4.4); room(now, { FY: 194, win: 330, view: () => { sky(1); S.sun(330, 116, 7, now); } }); lamp(66, 172, now, 1, 1.4); lamp(120, 172, now, 1, 1.4); box(40, 180, 110, 8, '#6a4e34', WOOD, 1, 1.2); S.mat(210, 256, 84); haze(210, 234, 150 * k + 40, 70 * k + 30, 1.1); baby(210, 238, 1.7, now); [[128, 222, '255,214,196'], [150, 208, LAMP], [282, 212, PRIEST], [306, 232, LAMP], [98, 246, LAMP], [330, 252, LAMP]].forEach(([x, y, c], n) => { const e = x < 210 ? -1 : 1; one(x + e * 60 * (1 - ramp(k, n * 0.08, 0.6 + n * 0.08)), y, c, 6.4, 1, now); });
    },
    fair({ s, now }) {
      // 天平两头：受割礼的孩子，和全身好了的人；歪着的秤慢慢放平
      const k = ramp(s, 0.6, 5.4); court(now, { door: 0, glow: 0.3 }); g.fillStyle = 'rgba(9,14,30,0.6)'; g.fillRect(L, -400, R - L, 1100); const tilt = (1 - k) * (0.9 + 0.3 * Math.sin(s * 3)); seg(200, 92, 200, 122, WOOD, 1, 2.2); at(200, 126, tilt * 0.3, () => { box(-106, -3, 212, 6, '#8a6440', '255,220,166', 1, 1.2); ell(0, 0, 5, 5); fill('#d9ae5c'); }); for (const e of [-1, 1]) { const px = 200 + 102 * Math.cos(tilt * 0.3) * e, by = 126 + 102 * Math.sin(tilt * 0.3) * e, py = by + 92; for (const d of [-30, 0, 30]) seg(px, by, px + d, py, '214,186,140', 0.9, 1.1); shape([[px - 36, py], [px - 26, py + 15, px, py + 16], [px + 26, py + 15, px + 36, py]]); g.closePath(); fill('#7a5c36'); ink('255,220,166', 1, 1.5); if (e < 0) baby(px - 7, py - 6, 0.95, now); else { roll(px + 8, py - 6, 0.8, -0.05); one(px - 22, py - 9, LAMP, 6, 1, now); haze(px, py - 14, 60, 40, k); } } jesus(200, 72, now, 9.6, 1, 3); haze(200, 80, 120, 70, k);
    },
    open({ s, now }) {
      // 他当众大声讲；台阶上那些官长站着，一声不出
      yard(now, { door: 0.3, glow: 0.7 }); const k = ramp(s, 0.4, 4.4); mob([[132, 164], [152, 170], [176, 166], [224, 166], [248, 170], [268, 164]], now, PHAR, 5.6); haze(200, 218, 190 * k + 50, 80, 1.1); jesus(200, 216, now, 10.4, 1, 3); for (const d of [0.1, Math.PI - 0.1, Math.PI / 2]) say(200, 216, d, now, GOLD, 1, 60 * k + 14, 18, 0.5); for (let n = 0; n < 30; n++) { const e = n % 2 ? 1 : -1, [a, c] = RND[n + 60]; folk(200 + e * (72 + a * 150), 206 + c * 56, 1, 4.6); }
    },
    where({ s, now }) {
      // 左边一条路，看得见他从加利利的哪个村子来；右边的路走进雾里，看不见头
      const k = ramp(s, 0.4, 6); sky(0.9); hills(126, L, R, 0.7); ground(132, '#1a2543'); const A = curve([186, 262], [150, 214], [150, 176], [66, 152]), C = curve([222, 262], [270, 230], [250, 190], [350, 158]); road(A, 28, 6); road(C, 28, 6); village(60, 150, 0.46, 0.4 + 0.6 * k, now); haze(60, 130, 110 * k, 60 * k, k); prints((q) => A(1 - q), k, GOLD, 0.9, 0.05, 0); for (let n = 0; n < 16; n++) { const [a, c, d] = RND[n + 12]; const x = 290 + a * 150 + Math.sin(now * 0.4 + n) * 8, y = 128 + c * 66; haze(x, y, 70, 30, 1.4 * k, '120,136,180'); haze(x, y, 40, 18, 1.2 * k, '168,182,216'); } for (let n = 0; n < 10; n++) folk(140 + n * 14, 262 + (n % 2) * 8 - 4, 1, 4.8); jesus(200, 226, now, 7.6, 1, 2);
    },
    from({ s, now }) {
      // 他说的来处不在村子里，在高处那片光里
      const k = ramp(s, 0.4, 5.6); yard(now, { door: 0.5, glow: 0.8 }); high(now, 0.3 + 0.7 * k, -4, 130); for (let n = 0; n < 22; n++) { const u = n / 22; if (u < k) { ell(200 + Math.sin(u * 9) * 14 * u, lerp(200, 18, u), lerp(3, 1.8, u), lerp(2, 1.4, u)); fill(`rgba(${GOLD},${0.95 - u * 0.3})`); } } haze(200, 214, 160, 80, 1.1); jesus(200, 214, now, 11, 1, 3); say(200, 214, 0, now, GOLD, 1, 62, 19, 0.5); say(200, 214, Math.PI, now, GOLD, 1, 62, 19, 0.5); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1; one(200 + e * (90 + (n % 5) * 24), 214 + (n % 4) * 14, n % 3 ? LAMP : PHAR, 5, 1, now); }
    },
    seize({ s, now }) {
      // 他们围上来要抓他，到了跟前却一个个停住，没有人下手
      yard(now, { door: 0.1, glow: 0.4 }); const k = ramp(s, 0.2, 2.6), w = ramp(s, 3.2, 6.4); haze(200, 220, 150, 74, 1.1); jesus(200, 220, now, 10.4, 1, 3); for (let n = 0; n < 16; n++) { const t = (n / 16) * TAU + 0.1, r = lerp(220, 62, k) + 34 * w, x = 200 + Math.cos(t) * r, y = 224 + Math.sin(t) * r * 0.42; if (y < 192) continue; one(x, y, n % 2 ? RUST : PHAR, 6, 1, now + n); const e = t + Math.PI, z = k * (1 - w); if (z > 0.05) for (const d of [-0.2, 0.2]) seg(x + Math.cos(e + d) * 11, y + Math.sin(e + d) * 6, x + Math.cos(e + d) * 24, y + Math.sin(e + d) * 11, RUST, z, 1.7); }
    },
    many({ s, now }) {
      // 人群里，一个接一个亮成金色
      yard(now, { door: 0.5, glow: 0.8 }); haze(200, 214, 130, 70, 1); jesus(200, 212, now, 10, 1, 3); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n + 80], x = -60 + a * 520, y = 192 + c * 72, D = Math.hypot(x - 200, (y - 212) * 1.6); if (D < 34) continue; const q = d < 0.64 ? ramp(s, 0.6 + D * 0.016 + a, 2 + D * 0.016 + a) : 0; folk(x, y, 1 - q, 4.2); if (q > 0) { haze(x, y, 28 * q, 18 * q, q); light(x, y, 4.8, '255,220,140', q); } }
    },
    officers({ s, now }) {
      // 殿门里出来一队差役，提着短棒，往人群那边去
      court(now, { door: 1, glow: 1 }); mob([[150, 160], [170, 154], [230, 154], [250, 160]], now, PHAR, 5.8); const k = ramp(s, 0, 6.4), Q = curve([200, 150], [200, 210], [170, 240], [88, 234]); for (let n = 0; n < 6; n++) { const t = Math.min(cl(k * 1.75 - n * 0.15), 1 - n * 0.085), [x, y] = Q(t); if (t > 0.01) { prints(Q, t, RUST, 0.8, 0.07, Math.max(0, t - 0.4)); if (t > 0.55) guard(x, y - 6, now + n, 6.2); else one(x, y - 6, RUST, lerp(4.4, 6, t), 1, now + n); } } haze(30, 226, 80, 50, 1); jesus(24, 222, now, 9, 1, 3); for (let n = 0; n < 9; n++) folk(-20 + (n % 5) * 20 + (n > 4 ? 8 : 0), 246 + Math.floor(n / 5) * 14, 1, 4.6); for (let n = 0; n < 8; n++) folk(300 + (n % 4) * 26, 214 + Math.floor(n / 4) * 26, 1, 4.6);
    },
    go({ s, now }) {
      // 他要回到派他来的那一位那里；后面的人找到水边，就过不去了
      const k = ramp(s, 0.4, 5.6), w = ramp(s, 3.4, 7.4); sky(0.7); high(now, 0.6 + 0.4 * k, -4, 130); hills(166, L, R, 0.7); ground(172, '#1a2543'); shape([[L, 214], [60, 220, 200, 212], [330, 206, R, 214], [R, 232], [330, 226, 200, 234], [60, 240, L, 232]]); g.closePath(); fill('#060913'); ink(STONE, 0.7, 1.3); const Q = curve([200, 200], [150, 160], [250, 90], [200, 10]), [x, y] = Q(k); for (let n = 0; n < 24; n++) { const u = n / 24; if (u < k) { const [a, c] = Q(u); ell(a, c, 2.6, 1.8); fill(`rgba(${GOLD},${0.3 + 0.6 * u})`); } } haze(x, y, 70, 60, 1); jesus(x, y, now, lerp(10, 8, k), 1, 3); for (let n = 0; n < 12; n++) { const q = ramp(w, n * 0.03, 0.6 + n * 0.03), a = 200 + (n - 5.5) * 27 + Math.sin(now * 0.8 + n) * 5 * (q > 0.9 ? 1 : 0), c = lerp(300, 246 + (n % 2) * 9, q); one(a, c, n % 3 ? PHAR : LAMP, 5.4, 1, now); if (n % 4 === 1) say(a, c, -Math.PI / 2, now + n, PHAR, q, 18, 9, 0.5); }
    },
    greeks({ s, now }) {
      // 他们猜：难道是坐船到海那边、希腊人的城里去
      const k = ramp(s, 0, 7); day(0.5); hills(118, L, R, 0.8); S.stream(118, 420, now, '#1d3a66'); shape([[250, 126], [310, 96, 380, 92], [500, 84, R, 90], [R, 132], [250, 132]]); g.closePath(); fill('#2a3f42'); ink(STONE, 0.8, 1.3); colonnade(300, 362, 100, 28, 12); colonnade(420, 520, 96, 30, 14); village(392, 112, 0.4, 0.9, now); village(560, 104, 0.44, 0.8, now, 1); for (let n = 0; n < 5; n++) folk(296 + n * 15, 114 + (n % 2) * 4, 1, 2.8); shape([[L, 236], [40, 224, 140, 244], [200, 262, 230, 330], [L, 330]]); g.closePath(); fill('#262a44'); ink(STONE, 0.8, 1.3); mob([[24, 246], [56, 238], [84, 254], [44, 264], [112, 262]], now, PHAR, 5.8); for (const [x, y] of [[56, 238], [84, 254]]) say(x, y, -0.6, now + x, PHAR, 1, 30, 10, 0.42); at(lerp(110, 262, k), lerp(208, 156, k), Math.sin(now) * 0.02, () => { const z = lerp(1, 0.5, k); boat(0, 0, z, now); }); fade(0.75, () => jesus(lerp(110, 262, k), lerp(196, 150, k), now, lerp(7, 4, k), 1, 1));
    },
    thirst({ s, now }) {
      // 节期最后一天的夜里，地是干裂的，人是灰的；水从他那里流出来，渴的人来喝
      const k = ramp(s, 0.6, 4.4); sky(0.8); hills(128, L, R, 0.7); for (const [x, z] of [[-90, 0.8], [18, 0.7], [104, 0.6], [298, 0.6], [384, 0.7], [490, 0.8], [600, 0.8]]) booth(x, 142, z, now, 1, 0.9); g.fillStyle = '#33303c'; g.fillRect(L, 142, R - L, 500); seg(L, 142, R, 142, STONE, 0.6, 1.1); for (let n = 0; n < 70; n++) { const [a, c, d] = RND[n + 40], x = L + ((n * 0.618) % 1) * (R - L), y = 154 + a * 110; path([[x, y], [x + 12 + c * 12, y + 5], [x + 18, y + 13 + d * 6]]); ink('150,136,130', 0.5, 1.1); path([[x + 12 + c * 12, y + 5], [x + 30 + d * 10, y + 1]]); ink('150,136,130', 0.5, 1.1); } haze(200, 172, 180, 90, 1.1); const mid = (u) => 200 + Math.sin(u * 5.2) * 16 * (1 - u * 0.4), A = [], B = []; for (let u = 0; u <= k + 0.001; u += 0.04) { const h = 5 + u * u * 150, y = 184 + u * 84, e = Math.sin(u * 11) * 5 * u; A.push([mid(u) - h + e, y]); B.push([mid(u) + h + e, y]); } if (A.length > 1) { path([...A, ...[...B].reverse()]); g.closePath(); fill('#2c65a8'); path(A); ink('176,212,255', 0.9, 1.4); path(B); ink('176,212,255', 0.9, 1.4); } for (let n = 0; n < 44; n++) { const u = (now * 0.14 + n * 0.137) % 1, h = ((n * 0.37) % 1 - 0.5) * 1.7 * (5 + u * u * 150); if (u < k) seg(mid(u) + h - 3 - u * 9, 184 + u * 84, mid(u) + h + 3 + u * 9, 184 + u * 84, '214,232,255', 0.75 * Math.sin(Math.PI * u), 1.3); } jesus(200, 170, now, 11, 1, 3); say(200, 170, 0, now, GOLD, 1, 54, 19, 0.45); say(200, 170, Math.PI, now, GOLD, 1, 54, 19, 0.45); for (let n = 0; n < 14; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, q = ramp(s, 2 + m * 0.4, 5 + m * 0.4), u = 0.24 + m * 0.11, x = 200 + e * lerp(150 + m * 30, 22 + u * u * 150, q), y = lerp(196 + (m % 3) * 20, 184 + u * 84, q); const f = ramp(q, 0.8, 1); folk(x, y, 1 - f, 4.6, WEAK); if (f > 0) { haze(x, y, 30 * f, 20 * f, f, '150,200,255'); folk(x, y, f, 5.6, LAMP); } }
    },
    river({ s, now }) {
      // 喝了的人，从他们自己里面也流出水来；几股水合成大河，两岸长出草木
      const k = ramp(s, 0.4, 6.4), w = ramp(s, 4, 8.4); sky(0.7); K.dawn(0.4 * w); hills(120, L, R, 0.8); g.fillStyle = w > 0.5 ? '#26403f' : '#2f3440'; g.fillRect(L, 126, R - L, 500); seg(L, 126, R, 126, LEAF, 0.6, 1.1); haze(200, 150, 160, 80, 1); const P = [[44, 158], [104, 146], [158, 158], [246, 158], [300, 146], [360, 158]]; const F = (n) => { const [x, y] = P[n], o = [[-52, 262], [70, 262], [158, 262], [242, 262], [330, 262], [452, 262]][n]; return (t) => [lerp(x, o[0], t * t) + Math.sin(t * 7 + n * 1.7) * 13 * Math.sin(Math.PI * Math.min(1, t * 1.1)), lerp(y + 6, 252, t)]; }; P.forEach((_, n) => { const q = ramp(s, 0.1 + (n % 3) * 0.3, 4.4 + (n % 3) * 0.3), Q = F(n), A = [], B = []; for (let t = 0; t <= q + 0.001; t += 0.04) { const [a, c] = Q(t), h = lerp(2, 15, t * t); A.push([a - h, c]); B.push([a + h, c]); } if (A.length > 1) { path([...A, ...[...B].reverse()]); g.closePath(); fill('#2c65a8'); path(A); ink('176,212,255', 0.9, 1.3); path(B); ink('176,212,255', 0.9, 1.3); } }); const W = ramp(s, 3.6, 6.4); if (W > 0) { path([[200 - 640 * W, 246 + 8], [200 + 640 * W, 254], [R, 700], [L, 700]]); g.closePath(); fill(`rgba(44,101,168,${W})`); for (let n = 0; n < 40; n++) { const [a, c] = RND[n + 9], x = L + ((n * 0.618 + now * 0.03) % 1) * (R - L); seg(x, 258 + c * 40, x + 16 + a * 16, 258 + c * 40, '176,212,255', 0.6 * W, 1.2); } } for (let n = 0; n < 40; n++) { const t = (now * 0.16 + n * 0.137) % 1, Q = F(n % 6), [a, c] = Q(t), [d, e] = Q(Math.min(1, t + 0.05)), h = ((n * 0.37) % 1 - 0.5) * 24 * t * t; if (t < ramp(s, 0.7, 5)) seg(a + h, c, d + h, e, '214,232,255', 0.85 * Math.sin(Math.PI * t), 1.3); } for (let n = 0; n < 34; n++) { const [a, c] = RND[n + 100], x = n < 18 ? (n % 2 ? 10 + a * 60 : 330 + a * 70) : n < 26 ? -340 + a * 330 : 430 + a * 330, y = 178 + c * 60; S.plant(['grass', 'flower', 'palm', 'round'][n % 4], x, y, w * (0.6 + c * 0.4), now, a * 9); } P.forEach(([x, y], n) => { haze(x, y, 44, 30, 1); light(x, y, 6.2, '255,232,190', 1); }); jesus(200, 142, now, 10, 1, 3);
    },
    spirit({ s, now }) {
      // 灵像风的细线，还停在高处，没有落下来；底下信的人在等
      const k = ramp(s, 0.2, 5); sky(0.7); high(now, 0.8, -10, 120); for (let n = 0; n < 15; n++) { const x = 200 + (n - 7) * 27, len = (54 + (n % 4) * 12) * k, pts = []; for (let u = 0; u <= 1.001; u += 0.08) pts.push([lerp(200 + (n - 7) * 20, x, u) + Math.sin(u * 5 - now * 1.6 + n) * 6 * u, 30 + u * len]); path(pts); ink(HOLY, 0.75, 1.5); const [a, c] = pts[pts.length - 1]; ell(a, c, 2, 2); fill(`rgba(${HOLY},${k})`); } hills(166, L, R, 0.7); ground(172, '#1a2543'); jesus(200, 196, now, 9.6, 1, 3); haze(200, 200, 120, 60, 1); for (let n = 0; n < 18; n++) { const t = (n / 18) * Math.PI * 1.16 - 0.25, r = n % 2 ? 1 : 1.4, x = 200 + Math.cos(t) * 104 * r, y = 216 + Math.sin(t) * 32 * r; ring(x, y, 10 + Math.sin(now * 1.6 + n) * 1.2, HOLY, 0.75 * k, 1.1); folk(x, y, 1, 5); }
    },
    david({ s, now }) {
      // 左边是伯利恒：羊、井、大卫的王冠；右边是加利利的湖。人群在当中争
      const k = ramp(s, 0.4, 4); day(0.4); hills(130, L, R, 0.8); ground(136, '#22304a'); tufts(148, 100, now, 60); haze(80, 140, 130 * k, 80 * k, k); village(80, 158, 0.6, 0.5 + 0.5 * k, now); one(80, 86 + (1 - k) * 14, '150,206,196', 8, k, now); fade(k, () => S.crown(80, 76 + (1 - k) * 14, 1.5)); for (const [x, y] of [[36, 188], [64, 198], [104, 190], [134, 200]]) sheep(x, y, 0.5, 0); g.fillStyle = '#1d3a66'; g.save(); shape([[262, 162], [330, 148, R, 150], [R, 188], [330, 190, 262, 162]]); g.closePath(); fill('#24528c'); ink(LAMP, 0.8, 1.2); g.restore(); boat(344, 172, 0.42, now); village(330, 146, 0.4, 0.6, now, 2); for (let n = 0; n < 22; n++) { const e = n % 2 ? 1 : -1, m = n >> 1, x = 200 + e * (26 + (m % 4) * 24 + 10 * k), y = 224 + Math.floor(m / 4) * 15 + RND[n][0] * 5; folk(x, y, 1, 4.8, e < 0 ? LAMP : '255,232,190'); if (m % 4 === 0) say(x, y, e < 0 ? 0 : Math.PI, now + n, e < 0 ? LAMP : GOLD, 1, 18, 8, 0.45); }
    },
    split({ s, now }) {
      // 人群从中间分开，一边靠近他，一边走远；几个想捉他的停在半路
      yard(now, { door: 0.2, glow: 0.5 }); const k = ramp(s, 0.6, 5); haze(200, 200, 90, 50, 1); jesus(200, 198, now, 9.6, 1, 3); path([[200, 222], [194, 236], [206, 248], [197, 262], [204, 330]]); ink('6,9,20', k, 7 * k); path([[196, 222], [190, 236], [202, 248], [193, 262], [200, 330]]); ink(STONE, 0.6 * k, 1.2); for (let n = 0; n < 48; n++) { const [a, c, d] = RND[n + 120], e = n % 2 ? 1 : -1, x = 200 + e * (10 + a * 120 + k * (n % 2 ? 44 : 26)), y = 208 + c * 54; if (Math.hypot(x - 200, (y - 198) * 1.4) < 28) continue; folk(x, y, 1, 4.4 + d * 0.6, e < 0 ? (k > 0.5 ? '255,226,164' : LAMP) : (k > 0.5 ? '146,160,212' : LAMP)); } for (let n = 0; n < 3; n++) one(lerp(330, 262, ramp(s, 1, 3.4)) + n * 14, 196 + n * 9, RUST, 5.6, 1, now + n);
    },
    back({ s, now }) {
      // 差役回来了，手里空空的；坐着的人朝他们问
      council(now); const k = ramp(s, 0, 3.4), w = ramp(s, 3.2, 4.4); mob(SEATS, now, PHAR, 6); for (let n = 0; n < 4; n++) { const x = 146 + n * 36, y = lerp(330, 248 + (n % 2) * 8, k); prints((q) => [x, lerp(290, y + 10, q)], k, RUST, 0.8, 0.3); one(x, y, RUST, 6.2, 1, now + n); } for (const [x, y] of [[106, 186], [292, 186], [148, 181]]) say(x, y, x < 200 ? 0.9 : 2.2, now + x, PHAR, w, 44, 11, 0.4); ell(200, 226, 26, 7); g.setLineDash([4, 5]); ink(GOLD, 0.7 * w, 1.3); g.setLineDash([]);
    },
    never({ s, now }) {
      // 差役说：从来没有人像他这样说话。他说过的话还在他们心里亮着
      const k = ramp(s, 0.4, 4.6); council(now); g.fillStyle = `rgba(6,9,22,${0.45 * k})`; g.fillRect(L, -400, R - L, 1100); haze(200, 110, 230 * k + 1, 120 * k + 1, 1.1 * k); fade(k, () => { jesus(200, 104, now, 10, 1, 3); for (const d of [0, Math.PI]) say(200, 104, d, now, GOLD, 1, 90, 18, 0.5); }); for (let n = 0; n < 4; n++) { const x = 146 + n * 36, y = 248 + (n % 2) * 8; haze(x, y, 40 * k, 28 * k, k); one(x, y, RUST, 6.4, 1 - k, now); one(x, y, '255,196,130', 6.8, k, now); for (let m = 0; m < 3; m++) { const q = (now * 0.24 + m / 3 + n * 0.2) % 1; ell(lerp(200, x, q), lerp(116, y - 6, q), 2, 2.4); fill(`rgba(${HOLY},${k * Math.sin(Math.PI * q)})`); } }
    },
    curse({ s, now }) {
      // 高台上的几个低头看，门外是挤在暗处的百姓
      const k = ramp(s, 0.4, 4.4); sky(0.8); g.fillStyle = '#1b2443'; g.fillRect(L, 206, R - L, 500); seg(L, 206, R, 206, STONE, 0.5, 1); box(L, 118, R - L, 88, '#2d3654', STONE, 0.9, 1.2); for (let r = 0; r < 4; r++) { seg(L, 136 + r * 18, R, 136 + r * 18, STONE, 0.22, 0.8); for (let n = 0; n < 26; n++) seg(L + n * 50 + (r % 2) * 25, 136 + r * 18, L + n * 50 + (r % 2) * 25, 154 + r * 18, STONE, 0.18, 0.8); } colonnade(L, R, 118, 66, 58); mob([[142, 104], [168, 100], [200, 98], [232, 100], [258, 104]], now, PHAR, 6.8); haze(200, 98, 130, 50, 0.9, PHAR); for (const x of [142, 200, 258]) say(x, 104, Math.PI / 2, now + x, PHAR, k, 50, 12, 0.4); for (let n = 0; n < 64; n++) { const [a, c, d] = RND[n + 14], x = -200 + ((n * 0.618) % 1) * 800, y = 214 + c * 46 + 8 * k; folk(x, y, lerp(1, 0.5, k), 4 + d, k > 0.6 ? WEAK : LAMP); } shape([[L, 240], [200, 196, R, 240], [R, 330], [L, 330]]); g.closePath(); fill(`rgba(6,9,20,${0.34 * k})`);
    },
    nico({ s, now }) {
      // 他们当中一个站了起来：先听一听本人怎么说
      council(now); const k = ramp(s, 0.6, 3.4); mob(SEATS.filter((_, n) => n !== 5), now, PHAR, 5.8); const x = lerp(292, 236, k), y = lerp(186, 232, k); haze(x, y, 100 * k + 20, 60 * k + 14, 1.1 * k + 0.2, NICO); one(x, y, NICO, lerp(6, 10, k), 1, now); prints((q) => [lerp(292, x, q), lerp(196, y + 10, q)], k, NICO, 0.9, 0.2); say(x, y, Math.PI + 0.2, now, NICO, ramp(s, 3.2, 4.2), 66, 16, 0.44); scroll(128, 246, 90, 32, ramp(s, 2.6, 6), 1, 3);
    },
    search({ s, now }) {
      // 他们把经书摊开来翻，北边那些村子的灯在他们眼里是暗的
      const k = ramp(s, 0.2, 5); g.fillStyle = '#171f3a'; g.fillRect(L, -400, R - L, 1100); haze(200, 60, 300, 90, 0.6, '110,130,200'); hills(108, L, R, 0.8); g.fillStyle = '#121c38'; g.fillRect(L, 107, R - L, 70); for (const [x, y, z] of [[60, 122, 0.4], [150, 116, 0.34], [248, 118, 0.36], [340, 124, 0.42], [-80, 122, 0.4], [480, 122, 0.42], [620, 118, 0.4]]) village(x, y, z, 0.9 * (1 - k), now, x); g.fillStyle = '#3a2c26'; g.fillRect(L, 174, R - L, 400); seg(L, 174, R, 174, WOOD, 1, 2.4); for (let n = 1; n < 7; n++) seg(L, 174 + n * 14, R, 174 + n * 14, WOOD, 0.24, 0.8); scroll(206, 218, lerp(90, 250, k), 66, 1, 1, 6); lamp(30, 214, now, 1, 1.3); const x = 306 - 200 * ((s * 0.24) % 1); haze(x, 218, 40, 46, 1); mob([[84, 184], [150, 182], [262, 182], [330, 186]], now, PHAR, 6.2); one(374, 226, NICO, 7.4, 1, now);
    },
    home({ s, now }) {
      // 各人回各人的家，棚子空了，灯一盏盏灭了
      const k = cl(s / 7.4); sky(1); hills(110, L, R, 0.7); S.wall(124, 178, '#1a2542'); const H = [[-300, 1.1], [-150, 1.14], [18, 1.12], [186, 1.18], [356, 1.12], [520, 1.16], [690, 1.1]]; H.forEach(([x, z], n) => { const out = ramp(k, 0.62 + (n % 3) * 0.08, 0.86 + (n % 3) * 0.05); house(x, 190, z, now, { stair: 0, lit: 1 - out * 0.85 }); }); paving(192, '#23264a'); booth(98, 258, 1.2, now, 1, 0.12); booth(300, 260, 1.24, now, 1, 0.12); booth(-60, 258, 1.2, now, 1, 0.12); booth(470, 258, 1.2, now, 1, 0.12); for (let n = 0; n < 15; n++) { const [hx, z] = H[1 + (n % 5)], q = ramp(s, n * 0.16, 3.6 + n * 0.18), x0 = 196 + (RND[n][0] - 0.5) * 60, y0 = 232 + RND[n][1] * 22, x = lerp(x0, hx, q), y = lerp(y0, 184, q ** 1.4); prints((u) => [lerp(x0, hx, u), lerp(y0 + 6, 194, u ** 1.4)], q, LAMP, 0.7, 0.14); folk(x, y, 1 - ramp(q, 0.94, 1), lerp(5, 3.8, q), n % 5 === 2 ? PHAR : LAMP); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
