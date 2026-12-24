// 《创世记》第 30 章故事版的画面：两姐妹和两个婢女生的八个孩子、几个风茄换一夜、讲定带斑点的羊作工钱、剥了皮的枝条、羊群多起来。
// 光的说法照第 27、29 章：雅各 金，利亚 淡紫，拉结 偏玫红的粉，拉班 橙（他的儿子 小的橙光），婢女 小的蓝白，孩子 暖白带一道光圈；底拿 很淡的粉（DINAH），约瑟 金（JOSEPH，第 37 章起也是金）。
// 每个孩子的名字，画的是母亲那句话：但 = 罩着她的影子退开；拿弗他利 = 两姐妹拉一根绳；迦得 = 早晨的太阳照进门来；亚设 = 女人们围过来夸她；
//   以萨迦 = 婢女的小光送出去、上面的光给下来；西布伦 = 六个孩子排好，雅各走近；底拿 = 清早的花；约瑟 = 旁边还空着一只摇篮。
// 第 31–36 章也用的布景在 flockHouse(K)，里面有第 29 章 labanHouse 的全部，再加：
//   goat(x, y, k, { t 走路, dir 1 朝右 -1 朝左, coat 'plain' 'spot' 'stripe' 'dot', eat 低头几成, young 小羊, thin 瘦几成 }) 黑山羊，身上可以有斑、条纹、点
//   ewe(x, y, k, { t, dir, dark 深色, eat, thin }) 绵羊；camel(x, y, k, { t, dir, kneel 跪下几成, load 驮货, cloth 鞍毯 })；donkey(x, y, k, t, 驮货, dir)
//   herd(now, 列表 [[x, y, k, 种类, dir]], go 走路的相位)：种类是 goat 的 coat，或 'ewe' 'dark'
//   rod(x, y, 高, 转角, 'poplar' | 'almond' | 'plane', 剥开几成) 枝条；mandrake(x, y, k) 整棵风茄，apple(x, y, r) 一个果子；meadow(now, { day, y, soil, clear }) 哈兰的草原；mother(now, …) 屋里；child(x, y, now, 浓淡, 大小, 颜色)
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, seeded } from './kit.js';
import { LEAF, WOODC } from './genesis-kit.js';
import { CLAY } from './genesis-2.js';
import { house12 } from './genesis-12.js';
import { FOLKC } from './genesis-17.js';
import { JACOB, LABAN, LEAH, RACHEL } from './genesis-27.js';
import { KIDS, labanHouse } from './genesis-29.js';

export const DINAH = '255,214,228', JOSEPH = GOLD;
const RND = (() => { const q = seeded(3030); return Array.from({ length: 700 }, q); })();
const HAIR = '232,214,186', CREAM = '#efe0c4', CAMELC = '236,206,156';
const SPOTS = [[-13, -26, 4.6, 3.4], [-3, -19, 4, 3], [5, -27, 4.6, 3], [12, -19, 3.4, 3], [-15, -15, 3, 2.4], [18, -34, 2.6, 2]], DOTS = [[-15, -25], [-9, -29], [-9, -20], [-3, -25], [-1, -16], [3, -29], [6, -21], [11, -26], [13, -17], [-15, -17], [17, -33], [20, -37]];
const NECK0 = [[17, -42], [34, -34, 36, -47], [38, -60, 44, -68], [50, -72, 60, -65], [63, -60, 56, -59], [48, -59, 46, -52], [44, -28, 20, -26]], HUMP = [[-28, -40], [-22, -46, -12, -46], [-6, -66, 0, -66], [7, -64, 11, -46], [20, -46, 26, -38], [29, -28, 20, -25], [0, -22, -20, -27], [-32, -30, -28, -40]];

export function flockHouse(K) {
  const H = labanHouse(K), { g, at, ell, fill, hills, ink, path, seg, sky } = K, { air, garden, ground, haze, mat, room, shape, who } = H, T = house12(K);
  const goat = (x, y, k, { t = 0, dir = 1, coat = 'plain', eat = 0, young = 0, thin = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); for (const [lx, ph] of [[-14, 0], [-9, 2.2], [9, 1.1], [14, 3.3]]) { const w = t ? Math.sin(t + ph) * 4 : 0; path([[lx, -16], [lx + w * 0.4, -8], [lx + w, 0]]); ink(HAIR, 1, 2.9); path([[lx, -16], [lx + w * 0.4, -8], [lx + w, -1]]); ink('70,52,48', 1, 1.3); }
    const bl = lerp(-12, -18, thin), body = () => { shape([[-18, -28], [-6, -32, 8, -29], [18, -29, 18, -22], [18, -14, 9, -14], [0, bl + 2, -11, bl], [-20, -14, -18, -28]]); g.closePath(); };
    const head = () => { shape([[-7, 5], [-6, -7, 1, -13], [5, -19, 12, -16], [20, -12, 19, -8], [15, -5, 9, -7], [7, 2, 4, 9]]); g.closePath(); }, C = '#4d3b3c';
    const marks = () => { if (coat === 'spot') for (const [a, b, p, q] of SPOTS) { ell(a, b, p, q, 0.3); fill(CREAM); } else if (coat === 'dot') for (const [a, b] of DOTS) { ell(a, b, 1.8, 1.6); fill(CREAM); } else if (coat === 'stripe') for (let n = 0; n < 6; n++) { shape([[-15 + n * 6, -36], [-18 + n * 6, -24, -14 + n * 6, -6]]); ink('239,224,196', 1, 2.6); } };
    shape([[-17, -26], [-22, -29, -21, -35]]); ink(HAIR, 1, 2); body(); fill(C); if (coat !== 'plain') { g.save(); body(); g.clip(); marks(); g.restore(); } body(); ink(HAIR, 1, 1.3); if (thin > 0.4) for (const q of [-7, -2, 3, 8]) { shape([[q, -27], [q + 2, -22, q, -17]]); ink(HAIR, 0.8, 1); }
    at(14, -25, eat * 1.35, () => { for (const d of young ? [] : [0, 3]) { shape([[5 + d, -14], [1 + d, -23, -7 + d, -25]]); ink(GOLD, 1, 1.9); } head(); fill(C); if (coat === 'stripe') { seg(4, -14, 12, -8, '239,224,196', 1, 2); } else if (coat === 'spot') { ell(3, -4, 3.4, 4); fill(CREAM); } else if (coat === 'dot') for (const [a, b] of [[0, 0], [5, -6], [10, -12]]) { ell(a, b, 1.6, 1.5); fill(CREAM); } head(); ink(HAIR, 1, 1.3); shape([[4, -13], [-3, -13, -5, -8]]); ink(HAIR, 1, 2); ell(11, -12, 1.1, 1.1); fill('#fff2d8'); if (!young) { shape([[15, -7], [15, -2, 13, 0]]); ink(HAIR, 1, 1.5); } });
  });
  const ewe = (x, y, k, { t = 0, dir = 1, dark = 0, eat = 0, thin = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); const W = dark ? '#54404a' : '#b4c1e0', E = dark ? '206,184,190' : '240,245,255', F = dark ? '#33252e' : '#33456f', ry = lerp(9, 6, thin), S = dark ? '226,206,212' : '90,108,156';
    for (const [lx, ph] of [[-13, 0], [-8, 2], [9, 1], [14, 3]]) seg(lx, -14, lx + (t ? Math.sin(t + ph) * 3 : 0), 0, E, 1, 2.6);
    at(17, -27, eat * 1.1, () => { shape([[-3, -6], [8, -9, 15, 0], [17, 5, 11, 6], [2, 7, -3, 5]]); g.closePath(); fill(F); ink(E, 1, 1.2); ell(1, -5, 5, 2, 2.7); fill(F); ink(E, 1, 1); ell(8, -2, 1.1, 1.1); fill(`rgb(${GOLD})`); });
    for (const pass of [0, 1]) for (let n = 0; n < 11; n++) { const a = (n / 11) * TAU; ell(Math.cos(a) * 16, -23 + Math.sin(a) * ry, 6.4, lerp(6, 4.6, thin)); if (pass) fill(W); else ink(E, 1, 1.6); } ell(0, -23, 16, ry); fill(W); for (const [cx, cy] of [[-10, -26], [-2, -28], [6, -25], [-5, -20], [3, -19], [12, -21]]) { g.beginPath(); g.arc(cx, cy, 3, 0.2, 3.6); ink(S, 0.7, 0.9); }
  });
  /** 骆驼（照第 24 章的画法，那一章同时在做，不引用） */
  const sack = (x, y, w, h) => { shape([[x - w * 0.42, y], [x - w * 0.62, y - h * 0.5, x - w * 0.3, y - h * 0.82], [x - w * 0.1, y - h * 0.86], [x - w * 0.2, y - h * 1.08], [x + w * 0.2, y - h * 1.08], [x + w * 0.1, y - h * 0.86], [x + w * 0.3, y - h * 0.82], [x + w * 0.62, y - h * 0.5, x + w * 0.42, y], [x, y + h * 0.1, x - w * 0.42, y]]); g.closePath(); fill('#7a5240'); ink('240,206,160', 1, 1.1); seg(x - w * 0.14, y - h * 0.86, x + w * 0.14, y - h * 0.86, GOLD, 1, 1.6); };
  const camel = (x, y, k, { t = 0, dir = 1, kneel = 0, load = 0, cloth = 0, calf = 0 } = {}) => at(x, y, 0, () => {
    g.scale(k * dir, k); const d = 21 * kneel, c = calf ? '#8a6c4a' : '#6a5238'; for (const [lx, ph, far] of [[-15, 2.4, 1], [15, 3.4, 1], [-21, 0, 0], [21, 0.9, 0]]) { const w = t ? Math.sin(t + ph) * 5 : 0, P = [[lx, -29 + d], [lx + w * 0.4 + 15 * kneel, lerp(-15, -3, kneel)], [lx + w - 4 * kneel, 0]]; path(P); ink(CAMELC, far ? 0.75 : 1, 4); path(P); ink(far ? '84,64,44' : '106,82,56', 1, 2); }
    g.translate(0, d); shape(NECK0); g.closePath(); fill(c); ink(CAMELC, 1, 1.4); shape(HUMP); g.closePath(); fill(c); ink(CAMELC, 1, 1.4); seg(-28, -38, -33, -22, CAMELC, 1, 1.4); shape([[45, -68], [40, -73, 44, -74], [48, -72, 48, -68]]); ink(CAMELC, 1, 1.2); ell(51, -65, 1.2, 1.2); fill('#0a1022');
    if (load) { sack(-9, -31, 17, 20); sack(9, -29, 16, 19); } if (cloth) { shape([[-19, -47], [0, -54, 18, -47], [20, -38, 18, -29], [0, -25, -18, -29], [-21, -38, -19, -47]]); g.closePath(); fill('#7a3a34'); ink('240,196,130', 1, 1.3); for (let q = -15; q <= 15; q += 5) seg(q, -28, q, -22, '240,196,130', 0.9, 1); for (const q of [-42, -36]) { shape([[-19, q], [0, q - 4, 19, q]]); ink(GOLD, 0.8, 1); } }
  });
  const beast = (kind, x, y, k, o = {}) => (kind === 'ewe' ? ewe(x, y, k, o) : kind === 'dark' ? ewe(x, y, k, { ...o, dark: 1 }) : goat(x, y, k, { ...o, coat: kind }));
  const herd = (now, list, go = 0, o = {}) => list.forEach(([x, y, k, kind, dir = 1], n) => beast(kind, x, y, k, { dir, t: go ? go + n * 1.3 : 0, eat: !go && n % 3 === 1 ? 0.75 + 0.2 * Math.sin(now * 0.8 + n) : 0, ...o }));
  /** 一片叶子：杨树 心形，杏树 细长，悬铃木 掌状 */
  const leaf = (s, kind) => { seg(0, 0, 0, -s * 0.5, LEAF, 1, 1.2); if (kind === 'poplar') { shape([[0, -s * 0.4], [-s * 0.75, -s * 0.5, -s * 0.5, -s * 0.95], [-s * 0.2, -s * 1.3, 0, -s * 1.7], [s * 0.2, -s * 1.3, s * 0.5, -s * 0.95], [s * 0.75, -s * 0.5, 0, -s * 0.4]]); fill('#4d7a68'); } else if (kind === 'almond') { shape([[0, -s * 0.3], [-s * 0.34, -s * 1.1, 0, -s * 2], [s * 0.34, -s * 1.1, 0, -s * 0.3]]); fill('#2f6350'); } else { path([[0, -s * 0.35], [-s * 0.7, -s * 0.3], [-s * 0.5, -s * 0.7], [-s, -s * 1.05], [-s * 0.42, -s * 1.1], [0, -s * 1.8], [s * 0.42, -s * 1.1], [s, -s * 1.05], [s * 0.5, -s * 0.7], [s * 0.7, -s * 0.3]]); g.closePath(); fill('#3f6f48'); } ink(LEAF, 1, 1); seg(0, -s * 0.4, 0, -s * 1.3, LEAF, 0.7, 0.8); };
  /** 枝条：底在 (x, y)，高 h。棕绿的皮，剥开的地方露出白的里子，一道一道 */
  const rod = (x, y, h, rot, kind, peel = 0, now = 0) => at(x, y, rot, () => {
    const w = Math.max(2.8, h * 0.052), X = (u) => Math.sin(u * 3.4) * h * 0.035, side = (e, o) => Array.from({ length: 17 }, (_, n) => [X(n / 16) + e * w * lerp(0.56, 0.2, n / 16) + e * o, (-h * n) / 16]);
    path([...side(-1, 0), ...side(1, 0).reverse()]); g.closePath(); fill('#6a4e36'); ink('214,178,128', 1, Math.max(0.8, h * 0.007)); if (h > 120) { ell(0, 0, w * 0.56, w * 0.24); fill('#e8d2a4'); for (let n = 0; n < 16; n++) { const u = 0.04 + n * 0.055; seg(X(u) - w * 0.3, -h * u, X(u) - w * 0.05, -h * u - 1, '40,28,22', 0.6, 0.9); } }
    // 剥开的地方：长短不一的竖条，两头尖，露出白的里子
    for (let n = 0; n < 9; n++) { const p = ease(cl(peel * 9.6 - n)), u = 0.05 + n * 0.078, q = lerp(0.36, 0.2, u), len = (0.07 + (n % 3) * 0.014) * p, dx = (n % 2 ? 0.13 : -0.13) * w; if (p > 0.02) { shape([[X(u) + dx, -h * u], [X(u) + dx - w * q * 1.7, -h * (u + len / 2), X(u + len) + dx, -h * (u + len)], [X(u) + dx + w * q * 1.7, -h * (u + len / 2), X(u) + dx, -h * u]]); g.closePath(); fill('#fffaf0'); } }
    for (const [u, e] of [[0.66, 1], [0.75, -1]]) { const e1 = e * h * 0.09; shape([[X(u), -h * u], [X(u) + e1 * 0.7, -h * (u + 0.03), X(u) + e1, -h * (u + 0.09)]]); ink('176,138,96', 1, Math.max(1.2, w * 0.26)); at(X(u) + e1, -h * (u + 0.09), e * 0.5, () => leaf(h * 0.1, kind)); at(X(u) + e1 * 0.6, -h * (u + 0.04), e * 1.4, () => leaf(h * 0.09, kind)); }
    for (const [u, e] of [[0.84, -1], [0.88, 1], [0.94, -1], [0.97, 1], [1, 0]]) at(X(u), -h * u, e * 0.95 + Math.sin(now + u * 9) * 0.05, () => leaf(h * 0.105, kind));
  });
  /** 风茄的果子：黄的小圆果，底下连着几片绿萼 */
  const apple = (x, y, r) => { for (const a of [-0.9, 0, 0.9]) at(x, y, a, () => { shape([[-r * 0.4, r * 0.5], [0, r * 1.9, r * 0.4, r * 0.5]]); g.closePath(); fill('#3f7a5c'); ink(LEAF, 1, 0.8); }); haze(x, y, r * 3, r * 3, 0.5, '255,206,110'); ell(x, y, r, r * 0.94); fill('#e6ac46'); ink('255,232,170', 1, Math.max(0.9, r * 0.14)); g.beginPath(); g.arc(x - r * 0.2, y - r * 0.2, r * 0.5, 2.6, 4.6); ink('255,248,220', 0.9, Math.max(0.7, r * 0.12)); };
  /** 整棵风茄：贴着地的一圈宽叶子，中间几个黄果 */
  const mandrake = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const a of [-1.45, 1.45, -1.05, 1.05, -0.6, 0.6, -0.2, 0.2]) at(0, 0, a, () => { shape([[-2, 0], [-9, -14, -5, -26], [-2, -33, 1, -34], [6, -28, 7, -20], [8, -10, 2, 0]]); g.closePath(); fill('#2a5a4a'); ink(LEAF, 1, 1.1); shape([[0, -1], [-1, -16, 1, -30]]); ink(LEAF, 0.7, 0.9); }); for (const [a, b] of [[-10, -7], [0, -11], [10, -7], [-4, -2], [6, -1]]) apple(a, b, 4.6); });
  /** 哈兰外面的草原 */
  const meadow = (now, { day = 0.6, y = 160, soil = '#3c4438', clear = 0.1, night = 0, x0 = 0, x1 = 400 } = {}) => { if (night) sky(1); else air(day, y + 40); hills(y, L, R, 0.6); ground(y, soil); garden(y, 292 - y, 1, now, (x, u, kind) => kind === 'palm' || kind === 'fruit' || (kind === 'round' && u > 0.1) || (u > clear && x > x0 && x < x1), 0.8); };
  const child = (x, y, now, a = 1, r = 5, c = KIDS) => who(c, x, y, now, a, r, 1);
  /** 生孩子的屋里：门在右边（或 door），地上一张席 */
  const mother = (now, { door = 336, day = 0.5, warm = 0.8, mx = 150 } = {}) => { room(now, { door, day, win: 0, warm }); mat(mx, 256, 100, 15); };
  return { ...H, altar: T.altar, smoke: T.smoke, apple, beast, camel, child, donkey: T.donkey, ewe, goat, herd, mandrake, meadow, mother, rod, sack };
}

export const BEATS = [
  { at: '就嫉妒姐姐利亚', set: 'envy', dur: 7.5, p: { on: 1 } },
  { at: '难道我能代替上帝吗', set: 'anger', dur: 7, p: { on: 1 } },
  { at: '我也可以靠她有孩子', set: 'bilhah', dur: 7.5, p: { on: 1 } },
  { at: '就给他起名叫但', set: 'dan', dur: 7.5, p: { on: 1 } },
  { at: '就给他起名叫拿弗他利', set: 'naphtali', dur: 7.5, p: { on: 1 } },
  { at: '也把婢女悉帕给雅各', set: 'zilpah', dur: 7, p: { on: 1 } },
  { at: '就给他起名叫迦得', set: 'gad', dur: 7.5, p: { on: 1 } },
  { at: '就给他起名叫亚设', set: 'asher', dur: 7.5, p: { on: 1 } },
  { at: '找到了风茄', set: 'found', dur: 8, p: { on: 1 } },
  { at: '请把你儿子的风茄给我一些', set: 'ask', dur: 7.5, p: { on: 1 } },
  { at: '拉结就拿这一夜来换', set: 'trade', dur: 8, p: { on: 1 } },
  { at: '傍晚雅各从田野回来', set: 'hired', dur: 7.5, p: { on: 1 } },
  { at: '就给他起名叫以萨迦', set: 'issachar', dur: 7.5, p: { on: 1 } },
  { at: '就给他起名叫西布伦', set: 'zebulun', dur: 7.5, p: { on: 1 } },
  { at: '给她起名叫底拿', set: 'dinah', dur: 7.5, p: { on: 1 } },
  { at: '上帝记起了拉结', set: 'recall', dur: 7.5, p: { on: 1 } },
  { at: '上帝除掉了我的羞耻', set: 'shame', dur: 7.5, p: { on: 1 } },
  { at: '她给他起名叫约瑟', set: 'joseph', dur: 7.5, p: { on: 1 } },
  { at: '请让我走，我要回', set: 'home', dur: 7, p: { on: 1 } },
  { at: '他说自己占卜得知', set: 'oil', dur: 8, p: { on: 1 } },
  { at: '我来以前你只有那么一点', set: 'grown', dur: 8, p: { on: 1 } },
  { at: '他要走遍羊群', set: 'pick', dur: 8, p: { on: 1 } },
  { at: '日后拉班来查', set: 'check', dur: 7.5, p: { on: 1 } },
  { at: '交给自己的儿子们', set: 'removed', dur: 8, p: { on: 1 } },
  { at: '隔开三天的路程', set: 'days', dur: 8, p: { on: 1 } },
  { at: '在上面剥出一道道白纹', set: 'rods', dur: 8, p: { on: 1 } },
  { at: '他把枝条插在羊来喝水的水槽里', set: 'drink', dur: 7.5, p: { on: 1 } },
  { at: '羊就生下有条纹的', set: 'lambs', dur: 7.5, p: { on: 1 } },
  { at: '给自己另外分出几群', set: 'apart', dur: 7.5, p: { on: 1 } },
  { at: '瘦弱的归了拉班', set: 'strong', dur: 8, p: { on: 1 } },
  { at: '变得非常非常富', set: 'rich', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

/** 草原上站羊的地方，隔开撒：[x, y, 大小]，从远到近 */
const SPREAD = (() => { const q = seeded(3031), out = []; for (let n = 0; n < 4000 && out.length < 96; n++) { const u = q(), x = -360 + q() * 1120, y = 172 + u * 112, k = 0.34 + u * 0.42; if (out.some((o) => Math.hypot(o[0] - x, (o[1] - y) * 2.1) < 62 * k + 12)) continue; out.push([x, y, k, q()]); } return out.sort((a, b) => a[1] - b[1]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, rage, ring, seg } = K;
  const F = flockHouse(K), { air, apple, beast, bowl, camel, camp, child, cradle, donkey, ewe, flint, folk, garden, glory, goat, ground, haze, herd, home, house, jac, laban, lamp, leah, lying, mandrake, mat, meadow, mother, plant, rachel, rod, see, shape, sheaf, son, sun, tent, trough, urn, walk, who } = F;
  /** 说话：一把小光点往那边飘，不画弧 */
  const arcs = (x, y, dir, now, c, a = 1, reach = 70) => { if (a > 0.01) for (let m = 0; m < 11; m++) { const q = (now * 0.3 + m * 0.618) % 1, t = dir + (((m * 0.755) % 1) - 0.5) * 2 * 0.36, d = 15 + q * reach, r = 2.1 - q * 0.6; ell(x + Math.cos(t) * d, y + Math.sin(t) * d, r, r); fill(`rgba(${c},${0.95 * Math.min(1, a) * Math.sin(Math.PI * q)})`); } };
  /** 手里拿的火石片：没有柄，打出来的棱面，尖朝右 */
  const flake = () => { path([[26, 1], [18, -7], [7, -10], [-7, -6], [-10, 2], [-2, 8], [12, 7]]); g.closePath(); fill('#565c74'); ink('214,222,242', 1, 1.2); for (const [a, b, c, d] of [[18, -7, 12, 0], [7, -10, 4, 0], [-7, -6, 4, 0], [4, 0, 12, 0], [12, 0, 26, 1], [4, 0, -2, 8], [12, 0, 12, 7]]) seg(a, b, c, d, '214,222,242', 0.7, 0.8); };
  const maid = (x, y, now, a = 1, r = 4.6) => who(FOLKC, x, y, now, a, r, 0), staff = (x, y, z = 1) => seg(x + 12 * z, y - 18 * z, x + 15 * z, y + 13 * z, WOODC, 1, 2.2 * z), lad = (x, y, now, a = 1) => who(LABAN, x, y, now, a, 4.8, 0);
  /** 从上面那团光里飘下来的光粒 */
  const fall = (now, x, y0, y1, w, a, c = KIDS) => { for (let n = 0; n < 46; n++) { const t = (now * 0.12 + RND[n]) % 1, X = x + (RND[n + 80] - 0.5) * 2 * w + Math.sin(t * 6 + n) * 5; ell(X, lerp(y0, y1, t), 1.7, 1.7); fill(`rgba(${c},${a * Math.sin(Math.PI * t)})`); } };
  const born = (x, y, now, k, c, r = 7) => { cradle(x, 270, 1.1, k); child(x, lerp(258, y, k), now, cl(k * 2), lerp(3, r, k), c); };

  return {
    envy({ now, p }) {
      // 左边利亚的屋前四个孩子；右边拉结守着一只空摇篮，她离开摇篮朝雅各去
      const k = ease(p.on), x = lerp(334, 262, k); camp(now, { night: 1, far: 0, soil: '#2b2a32' }); house(76, 200, 84, 52, 0.9); house(330, 200, 84, 52, 0.3); haze(82, 226, 110, 50, 0.8, '255,206,140'); leah(66, 226, now, 1, 8); for (const [a, b] of [[34, 250], [64, 258], [96, 254], [112, 232]]) son(a, b, now, 1, 4.8); cradle(346, 268, 1.2, 0); walk(338, 254, x + 8, 254, k, RACHEL); jac(200, 232, now, 1, 9); rachel(x, 236, now, 1, 8.6); arcs(x, 236, Math.PI, now, RACHEL, k, 50);
    },
    anger({ now, p }) {
      // 雅各发怒；金色的光点从他那里往上升，升到一半就落下去，够不到上面那团光
      const k = ease(p.on); camp(now, { night: 1, far: 0, soil: '#2b2a32' }); glory(200, 24, k, now, 74); for (let n = 0; n < 34; n++) { const t = (now * 0.16 + RND[n]) % 1, a = (RND[n + 40] - 0.5) * 150; ell(170 + a * t, 218 - Math.sin(Math.PI * t) * (66 + RND[n + 90] * 40) + 34 * t, 1.8, 1.8); fill(`rgba(${GOLD},${k * Math.sin(Math.PI * t)})`); } rage(170, 226, 0.8 * k); haze(170, 226, 70, 50, 0.9); jac(170, 226, now, 1, 10); const x = lerp(236, 296, k); walk(236, 252, x, 252, k, RACHEL); rachel(x, 234, now, lerp(1, 0.75, k), 8); cradle(346, 268, 1.1, 0);
    },
    bilhah({ now, p }) {
      // 屋里，拉结领着婢女小小的光走到雅各跟前，自己退开一步
      const k = ease(p.on), x = lerp(64, 214, k); mother(now, { door: 336, day: 0.35, mx: 196 }); walk(54, 262, x - 6, 262, k, FOLKC, 0.6); maid(x, 236, now, 1, 6); rachel(lerp(40, 122, k), 222, now, 1, 8.6); arcs(lerp(40, 122, k), 222, 0.05, now, RACHEL, 0.9, 58); jac(278, 222, now, 1, 9); cradle(94, 268, 1.05, 0);
    },
    dan({ now, p }) {
      // 伸冤：罩着拉结的一大片影子往左退开，上面的光照到她和孩子身上，她的声音是往上升的粉色光点；辟拉的小光在旁边
      const k = ease(p.on), e = lerp(300, -40, k); mother(now, { door: 350, day: 0.4 }); glory(150, 26, k, now, 60); fall(now, 150, 52, 236, 60, k); haze(150, 220, 120, 70, 1.1 * k); rachel(116, 216, now, 1, lerp(7.4, 10, k)); born(186, 240, now, ease(cl(p.on * 2 - 0.5)), KIDS); maid(238, 238, now, 1, 5.4); for (let n = 0; n < 20; n++) { const t = (now * 0.09 + n / 20) % 1; ell(lerp(116, 146, t * t) + Math.sin(t * 7) * 5, lerp(200, 52, t), 1.9, 1.9); fill(`rgba(${RACHEL},${k * Math.min(1, 6 * t, 4 * (1 - t))})`); } const q = g.createLinearGradient(e - 60, 0, e, 0); q.addColorStop(0, 'rgba(7,8,18,0.82)'); q.addColorStop(1, 'rgba(7,8,18,0)'); g.fillStyle = q; g.fillRect(L - 300, -500, e - L + 300, 1300);
    },
    naphtali({ now, p }) {
      // 较量：两姐妹拉一根绳子，绳子中间的结从正中一点一点到了拉结这边；她身后两个孩子
      const k = p.on, m = ease(cl(k * 1.5 - 0.25)), j = Math.sin(now * 9) * 2.4 * (1 - m * 0.6), kx = lerp(200, 262, m) + j; camp(now, { day: 0.3, far: 0, soil: '#38322f' }); home(200, 184, 0.9, 0.7); const A = [kx - 118, 226], B = [kx + 96, 226], N = 48; for (let s = 0; s < 3; s++) { path(Array.from({ length: N + 1 }, (_, n) => { const u = n / N; return [lerp(A[0] + 12, B[0] - 12, u), 226 + Math.sin(u * Math.PI) * 3 + Math.sin(u * 60 + s * 2.1) * 2.2]; })); ink(['226,186,136', '196,150,104', '250,222,176'][s], 1, 2.2); } ell(kx, 229, 7, 6.4); fill('#8a5c30'); ink('255,232,176', 1, 1.6); leah(A[0], 226, now, 1, 9.4); rachel(B[0], 226, now, 1, 9.4); for (let n = 0; n < 5; n++) { ell(A[0] - 8 + n * 9, 250 + (n % 2) * 3, 4, 1.8); fill(`rgba(${LEAH},0.7)`); ell(B[0] - 26 + n * 9, 250 + (n % 2) * 3, 4, 1.8); fill(`rgba(${RACHEL},0.7)`); } see(1, () => { son(330, 262, now, 1, 5.4); son(364, 256, now, cl(m * 3), 5.4 * m); maid(382, 238, now, 0.9, 4); }); for (const [a, b] of [[24, 262], [50, 270], [78, 268], [16, 238]]) son(a, b, now, 0.9, 4.6);
    },
    zilpah({ now, p }) {
      // 白天的院子：利亚也领着自己的婢女朝雅各走来；她的摇篮收在墙边空着
      const k = ease(p.on), x = lerp(98, 214, k); camp(now, { day: 0.55, far: 0, soil: '#3a3634' }); house(74, 206, 116, 66, 0.6); house(330, 192, 64, 40, 0.7); cradle(34, 246, 0.95, 0); leah(lerp(70, 150, k), 230, now, 1, 9); walk(78, 262, x - 6, 262, k, FOLKC, 0.7); maid(x, 244, now, 1, 6); jac(284, 230, now, 1, 9.4); rachel(356, 214, now, 0.9, 6); son(338, 226, now, 1, 4.2); son(372, 230, now, 1, 4.2); for (const [a, b] of [[110, 268], [84, 276]]) son(a, b, now, 1, 4.4); arcs(lerp(70, 150, k), 230, 0.05, now, LEAH, 0.8, 50);
    },
    gad({ now, p }) {
      // 好运来了：门外太阳升起来，一道亮光从门口一路照到席上，正照着刚生的孩子
      const k = ease(p.on), d = ease(cl(p.on * 1.6)); mother(now, { door: 316, day: d, warm: 0.45, mx: 140 }); g.save(); g.beginPath(); g.rect(290, 104, 52, 104); g.clip(); sun(316, lerp(222, 150, d), 13, now, 1); g.restore(); g.beginPath(); g.moveTo(292, 208); g.lineTo(340, 208); g.lineTo(lerp(330, 196, d), 290); g.lineTo(lerp(280, 60, d), 290); g.closePath(); fill(`rgba(255,222,150,${0.3 * d})`); for (let n = 0; n < 40; n++) { const t = (now * 0.2 + RND[n]) % 1; ell(lerp(312, 138, t) + (RND[n + 50] - 0.5) * 40, lerp(170, 256, t) + (RND[n + 99] - 0.5) * 24, 1.9, 1.9); fill(`rgba(255,232,170,${d * Math.sin(Math.PI * t)})`); } haze(142, 236, 90, 56, 1.3 * k, '255,220,140'); leah(86, 214, now, 1, 9); born(148, 238, now, ease(cl(p.on * 2 - 0.6))); maid(196, 226, now, 1, 5.4); arcs(86, 214, 0, now, LEAH, k, 46);
    },
    asher({ now, p }) {
      // 有福：邻居的女人一个个从两边围过来，朝着她和孩子说话；她越来越亮
      const k = ease(p.on); camp(now, { day: 0.5, far: 0, soil: '#3a3634' }); home(200, 182, 1.05, 0.7); haze(200, 226, 120 * k + 40, 70 * k + 20, 1.1 * k, LEAH); leah(184, 222, now, 1, lerp(8, 11.5, k)); child(218, 240, now, 1, 6.4); maid(238, 222, now, 1, 4.6); for (let n = 0; n < 14; n++) { const s = n % 2 ? 1 : -1, m = Math.floor(n / 2), a = ease(cl(p.on * 1.9 - m * 0.1)), X = 204 + s * (74 + (m % 4) * 27 + RND[n] * 10), Y = 212 + (m % 3) * 22 + RND[n + 20] * 8, x = lerp(204 + s * 330, X, a); who(['240,206,216', '206,220,250', '232,214,190'][n % 3], x, Y, now, 1, 4.6, 0); if (n < 8) arcs(x, Y, Math.atan2(224 - Y, 200 - x), now + n, '255,232,214', a * 0.8, 34); }
    },
    found({ now, p }) {
      // 割过麦子的田，一捆捆麦子；一点孩子的光在垄边找到贴地长的风茄，捧着几个黄果子往家里母亲那边跑
      const k = p.on, m = ease(cl(k * 2.2 - 1.05)), x = lerp(272, 104, m), y = lerp(236, 222, m); meadow(now, { day: 0.8, soil: '#5a5132' }); home(44, 182, 0.72, 0.7); for (const [a, b] of [[176, 190], [226, 184], [282, 188], [336, 192], [384, 200], [360, 252], [-60, 220], [450, 214], [520, 240]]) { if (a > 60 || a < 0) for (let n = 0; n < 9; n++) seg(a - 24 + n * 6, b + 3, a - 23 + n * 6, b - 3, '226,196,120', 0.7, 1); F.sheaf(a, b, 0.8); } mandrake(296, 266, 1.25); if (m < 0.02) { haze(296, 254, 60 * cl(k * 3), 34 * cl(k * 3), 0.9, '255,206,110'); } else walk(266, 258, x + 6, y + 22, m, KIDS); child(m < 0.02 ? lerp(380, 272, ease(cl(k * 2.6))) : x, y, now, 1, 6.6); if (m > 0.02) for (const [a, b] of [[-11, 6], [11, 6], [0, 12]]) apple(x + a, y + b, 3.4); leah(66, 214, now, 1, 7.4);
    },
    ask({ now, p }) {
      // 席上一堆黄果子放在利亚跟前；拉结从右边靠过来要，利亚的话往回顶
      const k = p.on, a = cl(k * 2.5), b = ease(cl(k * 2.2 - 1)); mother(now, { door: 352, day: 0.6, mx: 170 }); haze(150, 250, 70, 34, 1, '255,206,110'); for (const [x, y, r] of [[128, 258, 9], [148, 260, 9.6], [169, 258, 9], [138, 245, 8.6], [158, 245, 9]]) apple(x, y, r); leah(84, 216, now, 1, 10); rachel(lerp(320, lerp(252, 280, b), ease(a)), 216, now, 1, 10); arcs(lerp(320, lerp(252, 280, b), ease(a)), 216, Math.PI, now, RACHEL, a * (1 - b), 70); arcs(84, 216, 0, now, LEAH, b, 130); haze(84, 216, 80, 60, 0.7 * b, '226,120,92'); child(44, 246, now, 1, 5.4);
    },
    trade({ now, p }) {
      // 夜里两间屋：黄果子从利亚这边一个个滚到拉结那边；同时一行金色的脚印从拉结的门口转到利亚的门口，哪间屋的灯亮跟着换
      const k = p.on, u = ease(cl(k * 1.35 - 0.2)); camp(now, { night: 1, far: 0, soil: '#2b2a32' }); house(80, 204, 104, 62, lerp(0.15, 0.95, u)); house(320, 204, 104, 62, lerp(0.95, 0.15, u)); leah(66, 226, now, 1, 8.6); rachel(334, 226, now, 1, 8.6); for (let n = 0; n < 5; n++) { const v = ease(cl(k * 1.9 - n * 0.16 - 0.15)); apple(lerp(92 + n * 13, 262 + n * 13, v), 262 + (n % 2) * 5 - Math.abs(Math.sin(v * Math.PI * 3)) * 5, 6); } walk(312, 246, 92, 246, u, GOLD, 0.95);
    },
    hired({ now, p }) {
      // 傍晚，太阳快落了；雅各赶着羊从田野回来，利亚出门迎上去，两行脚印都通到她的门口
      const k = ease(p.on), x = lerp(372, 222, k), l = lerp(104, 168, k); meadow(now, { day: lerp(0.55, 0.3, k), soil: '#3b3b38' }); sun(330, lerp(118, 148, k), 13, now); hills(160, L, R, 0.7); house(66, 212, 112, 68, 0.95); haze(70, 206, 90, 50, 0.7, '255,196,112'); walk(92, 256, l, 254, k, LEAH); walk(400, 262, x + 6, 256, k); leah(l, 232, now, 1, 9); staff(x, 232, 1.1); jac(x, 232, now, 1, 8.8); arcs(l, 232, 0, now, LEAH, k, 40); for (let n = 0; n < 5; n++) ewe(x + 54 + n * 32, 240 + (n % 2) * 20, 0.72, { dir: -1, t: k < 0.98 ? now * 5 + n : 0 }); for (const [a, b] of [[122, 270], [136, 274], [128, 262]]) apple(a, b, 4);
    },
    issachar({ now, p }) {
      // 酬劳：婢女的小光走出门去，到雅各那里；上面的光里，一点新的光降下来，落进利亚的摇篮
      const k = p.on, a = ease(cl(k * 1.8)), b = ease(cl(k * 2.2 - 1)); mother(now, { door: 330, day: 0.5, mx: 140 }); glory(150, 26, b * 0.95, now, 56); walk(190, 262, 310, 230, a, FOLKC, 0.8); maid(lerp(170, 306, a), lerp(238, 212, a), now, 1, 5.6); jac(338, 194, now, 1, 6.6); leah(104, 216, now, 1, 10); haze(168, 240, 60, 40, 1.2 * b); cradle(168, 270, 1.15, b); child(168, lerp(52, 242, b), now, cl(b * 6), lerp(4, 7, b)); for (let n = 1; n < 6; n++) { ell(168, lerp(52, 242, b) - n * 13, 2.6 - n * 0.35, 2.6 - n * 0.35); fill(`rgba(${KIDS},${(0.8 - n * 0.13) * cl(b * 5) * cl((1 - b) * 5)})`); } for (const [x, y] of [[36, 236], [54, 260], [82, 268], [24, 262]]) son(x, y, now, 1, 4.8);
    },
    zebulun({ now, p }) {
      // 看重：六个孩子一个接一个亮起来，排成一弯；雅各从门口走进来，走到她旁边，她亮了
      const k = p.on, m = ease(cl(k * 1.8 - 0.75)), x = lerp(346, 206, m), y = lerp(196, 212, m); mother(now, { door: 346, day: 0.5, mx: 150 }); haze(170, 214, 130 * m + 20, 80 * m + 10, 1.1 * m, '236,206,220'); for (let n = 0; n < 6; n++) { const u = (n - 2.5) / 2.5, a = ease(cl(k * 4 - n * 0.3)); child(152 + u * 100, 264 - (1 - u * u) * 10 + 4, now, cl(a * 2), lerp(3, n === 5 ? 7.6 : 6.2, a)); } leah(150, 210, now, 1, lerp(9, 11.5, m)); walk(338, 236, x + 12, 238, m); jac(x, y, now, 1, lerp(6.4, 10, m));
    },
    dinah({ now, p }) {
      // 清早，屋外；一个很淡的粉色小光，旁边的花一丛丛开了，六个哥哥围着看
      const k = ease(p.on); meadow(now, { day: 0.7, y: 158 }); house(60, 200, 92, 56, 0.6); sun(330, lerp(140, 108, k), 13, now); hills(158, L, R, 0.6); for (const [a, b, z] of [[150, 262, 1.7], [182, 274, 1.5], [236, 274, 1.6], [270, 262, 1.7], [128, 246, 1.3], [296, 246, 1.3], [208, 282, 1.3]]) plant('flower', a, b, z * ease(cl(k * 2.2 - Math.abs(a - 208) / 130)), now, a); haze(208, 238, 80 * k + 10, 50 * k + 8, 1.2 * k, DINAH); leah(166, 224, now, 1, 9.4); child(208, 240, now, 1, lerp(2.5, 7.6, k), DINAH); for (const [a, b] of [[250, 216], [282, 226], [312, 218], [106, 232], [334, 240], [92, 256]]) son(a, b, now, 1, 5.2);
    },
    recall({ now, p }) {
      // 上面那团光从利亚那边慢慢移到右边拉结头上；她那只一直空着的摇篮亮起来
      const k = ease(p.on), x = lerp(110, 292, k); camp(now, { day: 0.1, night: 1, far: 0, soil: '#2b2a32' }); house(70, 196, 80, 50, 0.6); house(332, 196, 80, 50, lerp(0.15, 0.8, k)); glory(x, 14, 1, now, 72); fall(now, x, 40, 238, 56, k); haze(292, 238, 100, 54, 1.2 * k); leah(56, 230, now, 1, 7.6); for (const [a, b] of [[24, 250], [48, 260], [76, 262], [100, 252], [104, 230], [126, 262]]) son(a, b, now, 1, 4.2); child(20, 228, now, 1, 4.2, DINAH); rachel(336, 230, now, 1, lerp(7, 10, k)); cradle(280, 268, 1.25, k);
    },
    shame({ now, p }) {
      // 羞耻：灰蒙蒙的一层雾绕着拉结，被风吹散，从门口飘出去；她和孩子都亮出来
      const k = p.on, a = ease(cl(k * 1.5 - 0.15)); mother(now, { door: 336, day: lerp(0.3, 0.9, a), mx: 140 }); haze(140, 220, 130, 80, 1.2 * a, RACHEL); rachel(116, 214, now, lerp(0.5, 1, a), lerp(7, 11, a)); born(180, 240, now, ease(cl(k * 2.2 - 0.5)), JOSEPH); for (let n = 0; n < 70; n++) { const t = RND[n] * TAU + now * 0.25, r = 16 + RND[n + 70] * 52, d = ease(cl(a * 1.8 - RND[n + 140] * 0.8)), x0 = 118 + Math.cos(t) * r, y0 = 212 + Math.sin(t) * r * 0.62, x = lerp(x0, 336 + (RND[n + 200] - 0.5) * 26, d), y = lerp(y0, 150 + RND[n + 260] * 46, d) - Math.sin(Math.PI * d) * 30, z = (6 + RND[n + 300] * 9) * lerp(1, 0.3, d); ell(x, y, z * 1.5, z * 0.8); fill(`rgba(118,120,136,${0.3 * (1 - d * d)})`); }
    },
    joseph({ now, p }) {
      // 约瑟，愿他再添：金色的孩子在摇篮里；她的声音往上去，旁边又有一只空摇篮，淡淡的光粒往里落
      const k = p.on, a = ease(cl(k * 2)), b = ease(cl(k * 2 - 0.9)); mother(now, { door: 356, day: 0.6, mx: 176 }); glory(184, 24, 0.9, now, 52); haze(130, 236, 90, 54, 1, '255,214,130'); rachel(72, 214, now, 1, 10); cradle(136, 270, 1.25, 1); child(136, 238, now, 1, lerp(5, 8.4, a), JOSEPH); arcs(76, 206, -1.0, now, RACHEL, 1, 190); see(b, () => { cradle(244, lerp(250, 270, b), 1.25, 0); haze(244, 240, 54, 40, 0.5 + 0.35 * Math.sin(now * 1.4), KIDS); for (let n = 0; n < 12; n++) { const t = (now * 0.12 + n / 12) % 1; ell(244 + Math.sin(n * 2.4 + t * 3) * 20 * (1 - t * 0.6), lerp(120, 250, t), 1.8, 1.8); fill(`rgba(${KIDS},${0.9 * Math.sin(Math.PI * t)})`); } });
    },
    home({ now, p }) {
      // 雅各面对拉班，身后站着妻子和孩子；一条路从院子往左边远山里亮出去，那是家乡
      const k = ease(p.on), W = (u) => [lerp(210, 20, u) + Math.sin(u * 7) * 26, lerp(292, 172, u ** 0.8)]; meadow(now, { day: 0.55 }); home(334, 192, 0.86, 0.8); const side = (e) => Array.from({ length: 31 }, (_, n) => { const [x, y] = W(n / 30); return [x + e * lerp(30, 4, n / 30), y]; }); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill('#5c4e40'); for (const e of [-1, 1]) { path(side(e)); ink(CLAY, 0.85, 1); } for (let n = 0; n < 26; n++) { const u = n / 26; if (u > k) break; const [x, y] = W(u); haze(x, y, 16 * (1 - u * 0.7), 8 * (1 - u * 0.7), 1); ell(x, y, 3.4 * (1 - u * 0.6), 1.7 * (1 - u * 0.6)); fill(`rgba(${GOLD},0.95)`); } haze(20, 166, 80 * k, 34 * k, 1.1 * k); laban(330, 222, now, 1, 9); jac(262, 226, now, 1, 9.4); arcs(262, 226, 0, now, JACOB, 1 - 0.4 * k, 44); const e = 1 - ease(cl(p.on * 1.3 - 0.15)); leah(214 + 92 * e, 210 - 6 * e, now, 1, 6.4); rachel(238 + 90 * e, 202, now, 1, 6.4); [[150, 214], [166, 222], [184, 216], [198, 228], [140, 228], [176, 234], [222, 226]].forEach(([a, b], n) => son(a + (120 + n * 5) * e, b - 12 * e, now, 1, 3.8));
    },
    oil({ now, p }) {
      // 占卜：一碗水，拉班拿油瓶往里倒油，油在水面散成圆片，里面映出一点金光，和旁边的雅各一样；拉班拿出银子留他
      const k = p.on, a = cl(k * 2), b = ease(cl(k * 2.2 - 1.1)); mother(now, { door: 356, day: 0.25, warm: 0.7, mx: 190 }); lamp(40, 226, 1.4, now, 1); haze(180, 230, 90, 40, 0.7 * b); { const x = 180, y = 270, w = 120; ell(x, y - 48, w / 2, 17); fill('#2a1f1c'); ell(x, y - 46, w * 0.45, 14); fill('#3a6ea6'); for (const [n, dx, dy, r] of [[0, -20, -2, 13], [1, 12, 4, 15], [2, 26, -4, 8], [3, -4, -7, 7]]) { const q = ease(cl(a * 3 - n * 0.5)); ell(x + dx, y - 46 + dy * 0.7, r * q, r * 0.36 * q); fill('rgba(236,196,110,0.75)'); ink('255,236,176', q, 1); } haze(x + 12, y - 44, 30, 14, 1.6 * b); ell(x + 12, y - 43, 5 * b, 2.6 * b); fill('rgba(255,238,190,1)'); const C = () => { shape([[x - w / 2, y - 48], [x - w * 0.45, y - 6, x - w * 0.17, y]]); g.lineTo(x + w * 0.17, y); g.quadraticCurveTo(x + w * 0.45, y - 6, x + w / 2, y - 48); g.quadraticCurveTo(x, y - 14, x - w / 2, y - 48); g.closePath(); }; C(); fill('#7a5238'); ink(CLAY, 1, 1.6); ell(x, y - 48, w / 2, 17); ink(CLAY, 1, 1.6); { const o = ease(cl(3.2 - k * 4.4)) * ease(cl(k * 9)), d = ease(cl(k * 4 - 2.7)), tx = lerp(132, 104, d), ty = lerp(150, 262, d); at(tx, ty, lerp(0, 1.25, o), () => { shape([[-6, -30], [-4, -22, -5, -19], [-15, -12, -12, 0], [-8, 9, 0, 9], [8, 9, 12, 0], [15, -12, 5, -19], [4, -22, 6, -30]]); g.closePath(); fill('#8a5638'); ink('250,206,156', 1, 1.2); }); if (o > 0.6) { shape([[tx + 29, ty - 7], [x - 10, ty + 2, x - 8, y - 48]]); ink('240,200,112', cl(o * 4 - 2.6), 2.6); } } } laban(92, 206, now, 1, 10); arcs(92, 206, 0, now, LABAN, b, 60); jac(300, 210, now, 1, lerp(9, 11, b)); for (let n = 0; n < 6; n++) { const q = ease(cl(k * 4 - 2.4 - n * 0.2)); see(q, () => at(262 + (n % 3) * 19 + (n > 2 ? 9 : 0), 268 - (n > 2 ? 8 : 0) - (1 - q) * 20, 0.15 * ((n % 3) - 1), () => { shape([[-9, 3], [-11, -3, -4, -5], [3, -8, 9, -4], [12, 1, 7, 5], [-2, 7, -9, 3]]); g.closePath(); fill('#a9b4cc'); ink('240,245,255', 1, 1.1); seg(-4, -2, 3, -3, '255,255,255', 0.9, 1); })); }
    },
    grown({ now, p }) {
      // 起先只有几只羊；雅各的脚走到哪里，哪里就多出一群，最后满地都是
      const k = p.on, X = (u) => [lerp(70, 330, u), 226 + Math.sin(u * 9) * 26], u = ease(cl(k * 1.15)); meadow(now, { day: lerp(0.5, 0.75, k) }); home(-150, 190, 0.8); SPREAD.forEach(([x, y, z, q], n) => { if (Math.abs(y - X(cl((x - 70) / 260))[1]) < 13 && x > 50 && x < 350) return; const first = x > 40 && x < 100 && y > 200 ? 1 : 0, a = first || ease(cl((k * 1.15 * 1.5 - Math.max(0, Math.abs(x - 70) / 330) - q * 0.2) * 4)); if (a > 0.02) see(cl(a * 2), () => beast(q > 0.55 ? 'plain' : 'ewe', x, y - (1 - a) * 8, z * a, { dir: n % 2 ? 1 : -1, eat: q < 0.3 ? 0.8 : 0 })); }); const st = []; for (let n = 0; n < 26; n++) st.push(X(n / 26)); F.steps(st, u, GOLD, 0.95); const [x, y] = X(u); staff(x, y - 16, 1.1); jac(x, y - 16, now, 1, 8.8);
    },
    pick({ now, p }) {
      // 近看羊群：白的绵羊、黑的山羊里，带斑的、带点的、深色的各有一圈亮，一只一只被他点出来
      const k = p.on, x = lerp(20, 372, ease(k)); meadow(now, { day: 0.72 }); const G = [[40, 214, 0.86, 'ewe', 1], [104, 208, 0.86, 'plain', 1], [168, 212, 0.9, 'spot', -1], [232, 206, 0.86, 'ewe', 1], [298, 212, 0.88, 'plain', -1], [362, 208, 0.86, 'dark', -1], [22, 268, 1.12, 'plain', 1], [92, 262, 1.14, 'dot', 1], [168, 270, 1.14, 'ewe', -1], [244, 264, 1.16, 'dark', 1], [320, 270, 1.16, 'stripe', -1], [392, 266, 1.1, 'ewe', -1], [-60, 240, 1, 'ewe', 1], [-120, 216, 0.9, 'plain', 1], [470, 246, 1, 'plain', -1], [540, 220, 0.9, 'ewe', -1]]; for (const o of G) { const mine = !['ewe', 'plain'].includes(o[3]), a = mine ? ease(cl((x - o[0] + 20) / 40)) : 0; if (a > 0.01) haze(o[0], o[1] - 20 * o[2], 58 * o[2], 42 * o[2], 1.5 * a); herd(now, [o]); if (a > 0.01) { ell(o[0] + 2 * o[4], o[1] - 22 * o[2], 38 * o[2] * lerp(1.3, 1, a), 31 * o[2] * lerp(1.3, 1, a)); ink(GOLD, a, 1.8); } } staff(x, 176, 1); jac(x, 176, now, 1, 8);
    },
    check({ now, p }) {
      // 拉班来查：雅各的羊一只只从他面前走过，都是带斑的、深色的；一只白绵羊混在里面，被红圈拦下来
      const k = p.on, a = ease(cl(k * 1.6)), b = ease(cl(k * 2.4 - 1.2)); meadow(now, { day: 0.62 }); laban(96, 200, now, 1, 9.4); jac(306, 200, now, 1, 9.4); arcs(96, 200, 0.7, now, LABAN, 0.8, 50); const dx = lerp(150, 0, a), go = a < 0.98 ? now * 6 : 0; [[-70, 'dark'], [4, 'spot'], [74, 'stripe'], [226, 'dot'], [300, 'dark'], [374, 'spot'], [448, 'dot'], [520, 'dark']].forEach(([x, c], n) => { haze(x + dx, 244, 50, 34, 0.7); beast(c, x + dx, 262, 1.06, { dir: -1, t: go && go + n }); }); ewe(150 + dx, lerp(262, 268, b), 1.08, { dir: -1, t: go && go + 3 }); if (b > 0.01) { ring(150 + dx, 242, lerp(52, 36, b), '240,96,78', b, 2.6); haze(150 + dx, 242, 60, 46, 0.9 * b, '240,96,78'); }
    },
    removed({ now, p }) {
      // 拉班的几个儿子把带斑的、深色的羊全赶到右边走远；左边只剩白绵羊和黑山羊
      const k = ease(p.on), go = k < 0.98 ? now * 6 : 0; meadow(now, { day: 0.6 }); herd(now, [[24, 208, 0.7, 'ewe', 1], [84, 200, 0.68, 'plain', 1], [58, 236, 0.86, 'plain', -1], [124, 226, 0.8, 'ewe', 1], [28, 268, 1, 'ewe', 1], [100, 266, 1, 'plain', 1], [-50, 230, 0.84, 'ewe', 1], [-110, 250, 0.9, 'plain', 1]]); const S = [['spot', 0, 0], ['dark', 40, 12], ['stripe', 78, -6], ['dot', 118, 10], ['dark', 24, 34], ['spot', 70, 40], ['dot', 112, 36], ['stripe', 152, 24]]; S.forEach(([c, a, b], n) => { const x = lerp(60 + a * 1.2, 216 + a, k), y = lerp(222 + b * 0.8, 206 + b * 1.4, k); beast(c, x, y, 0.78, { t: go && go + n }); }); for (const [a, b] of [[-26, 10], [4, 62], [96, -22]]) { const x = lerp(60 + a, 212 + a, k), y = 206 + b; staff(x, y, 0.7); lad(x, y, now); } laban(330, 184, now, 1, 8); jac(170, 196, now, 1, 8.4); staff(170, 196);
    },
    days({ now, p }) {
      // 一条长路把两边隔开，太阳沿路走了三趟，路上留下三处过夜的火堆灰；左边雅各和剩下的羊，右边拉班和带斑的羊
      const k = p.on, t = Math.min(2.999, k * 3), d = Math.floor(t), f = t - d; meadow(now, { day: k >= 0.999 ? 0.55 : 0.25 + 0.45 * Math.sin(Math.PI * f), clear: 0.02 }); const W = (u) => [lerp(64, 336, u), 232 - Math.sin(Math.PI * u) * 34 + Math.sin(u * 15) * 5]; const side = (e) => Array.from({ length: 41 }, (_, n) => { const [x, y] = W(n / 40); return [x, y + e * 6]; }); path([...side(-1), ...side(1).reverse()]); g.closePath(); fill('#6a5a46'); for (const e of [-1, 1]) { path(side(e)); ink(CLAY, 0.9, 1); } for (let n = 0; n < 7; n++) { const u = n / 6; ell(30 + u * 340, 122 - Math.sin(u * Math.PI) * 74, 1.6, 1.6); fill(`rgba(${GOLD},0.6)`); } if (k < 0.999) sun(30 + f * 340, 122 - Math.sin(f * Math.PI) * 74, 11, now); else sun(370, 124, 11, now); hills(160, L, R, 0.5); for (let n = 0; n < 3; n++) { const a = ease(cl((k * 3 - n - 0.72) * 5)), [x, y] = W(0.24 + n * 0.26); see(a, () => F.fire(x, y + 1, 0.62, now)); } herd(now, [[20, 224, 0.62, 'ewe', 1], [52, 256, 0.74, 'plain', -1], [94, 262, 0.76, 'ewe', 1], [10, 262, 0.76, 'plain', 1], [-60, 240, 0.7, 'ewe', 1]]); herd(now, [[372, 222, 0.62, 'spot', -1], [340, 258, 0.76, 'dark', 1], [386, 262, 0.76, 'stripe', -1], [300, 264, 0.76, 'dot', 1], [450, 240, 0.7, 'spot', -1]]); jac(58, 210, now, 1, 7.6); laban(342, 206, now, 1, 7.6);
    },
    rods({ now, p }) {
      // 近看三根枝条，三种叶子；火石刀一道一道地剥，白的里子露出来，皮卷着落在地上
      const k = p.on; meadow(now, { day: 0.7, y: 150 }); haze(200, 180, 210, 120, 0.5, '255,240,204'); const D = [[96, 270, 210, -0.1, 'poplar', 0], [204, 274, 216, 0.03, 'almond', 0.24], [306, 270, 206, 0.12, 'plane', 0.48]]; D.forEach(([x, y, h, r, c, o], n) => { const q = cl(k * 2 - o * 1.9); rod(x, y, h, r, c, q, now); for (let m = 0; m < 5; m++) { const a = cl(q * 7 - m - 0.6); if (a > 0.02) at(x + (m % 2 ? 1 : -1) * (18 + m * 5), lerp(y - 40 - m * 22, y - 2 + (m % 2) * 5, ease(a)), m * 1.3 + (1 - a) * 3, () => { g.beginPath(); for (let u = 0; u < 5; u += 0.4) g.lineTo(Math.cos(u) * (6 - u * 0.7), Math.sin(u) * (4.4 - u * 0.5)); ink('176,136,92', 1, 2.6); }); } if (q > 0.01 && q < 0.99) { const u = 0.1 + q * 0.76, X = x + Math.sin(r) * h * u, Y = y - Math.cos(r) * h * u; at(X + 34, Y - 4, 0, () => { g.scale(-1, 1); at(0, 0, 0.35 + Math.sin(now * 8) * 0.12, () => flake()); }); jac(X + 58, Y + 6, now, 1, 7); } }); if (k > 0.98) jac(362, 222, now, 1, 9);
    },
    drink({ now, p }) {
      // 剥好的枝条一根根插进长水槽，羊从两边走到水边低头喝，眼前正是一道道白纹
      const k = p.on, a = cl(k * 2.2), b = ease(cl(k * 2 - 0.8)), go = b < 0.98 && b > 0.01 ? now * 6 : 0; meadow(now, { day: 0.7 }); [[142, -0.12, 'poplar'], [170, 0.05, 'almond'], [200, -0.04, 'plane'], [230, 0.08, 'poplar'], [258, 0.14, 'almond']].forEach(([x, r, c], n) => { const q = ease(cl(a * 3 - n * 0.45)); if (q > 0.01) see(cl(q * 3), () => rod(x, 244 - (1 - q) * 46, 104, r, c, 1, now)); }); trough(200, 256, 1.7, 1, now); const E = ease(cl(b * 3 - 2)); [[70, 'plain', 1, 0], [24, 'ewe', 1, 12], [330, 'plain', -1, 0], [376, 'ewe', -1, 12]].forEach(([x, c, d, o], n) => { const X = lerp(x - d * 110, x + d * (n % 2 ? 0 : 14), b); beast(c, X, 266 + o - (n % 2) * 32, 1.2, { dir: d, t: go && go + n, eat: E * 0.72 }); }); jac(200, 134 - 6 * b, now, 1, 8);
    },
    lambs({ now, p }) {
      // 一色的母羊旁边，小羊一只只亮出来：有条纹的、带点的、带斑的
      const k = p.on; meadow(now, { day: 0.72 }); [[64, 250, 1.5, 1, 'stripe'], [200, 228, 1.36, -1, 'dot'], [330, 256, 1.52, -1, 'spot']].forEach(([x, y, z, d, c], n) => { const q = ease(cl(k * 3 - n * 0.7)); goat(x, y, z, { dir: d }); const X = x + d * 56, Y = y + 16; haze(X, Y - 16, 46 * q, 36 * q, 1.5 * q, KIDS); see(cl(q * 2), () => goat(X, Y, 0.92 * lerp(0.4, 1, q), { dir: -d, coat: c, young: 1, t: q < 0.98 ? now * 5 : 0 })); }); herd(now, [[-40, 226, 1, 'plain', 1], [-90, 262, 1.2, 'spot', 1], [460, 232, 1, 'plain', -1], [510, 266, 1.2, 'stripe', -1], [120, 190, 0.6, 'plain', 1], [284, 186, 0.56, 'plain', -1]]); jac(134, 176, now, 1, 7.4); staff(134, 176, 0.9);
    },
    apart({ now, p }) {
      // 一道矮石墙；雅各赶着带纹带点的小羊从缺口走到左边自己这一群，右边是拉班的羊
      const k = ease(p.on), go = k < 0.98 ? now * 6 : 0; meadow(now, { day: 0.64 }); for (let n = 0; n < 34; n++) { const v = n / 33; if (v > 0.4 && v < 0.62) continue; const y = 168 + v * 118, x = 168 + v * 118, z = lerp(0.5, 1.05, v); for (const [a, b, r] of [[-5, 0, 8], [6, 1, 8.6], [1, -10, 7.6]]) { ell(x + (a + (RND[n * 5 + b + 20] - 0.5) * 5) * z, y + b * z, r * z, r * 0.68 * z, (RND[n + 300] - 0.5)); fill(['#4a4458', '#5a5468', '#524c60'][(n + r | 0) % 3]); ink('206,204,220', 0.85, 0.9); } } herd(now, [[276, 200, 0.7, 'plain', 1], [336, 214, 0.8, 'ewe', -1], [312, 246, 0.9, 'ewe', 1], [364, 262, 1, 'plain', -1], [420, 240, 0.9, 'ewe', -1], [480, 262, 1, 'plain', -1]]); [['stripe', 0, 0], ['dot', 34, 10], ['dark', 66, 0], ['spot', 100, 8], ['dot', 20, 24], ['stripe', 56, 28]].forEach(([c, a, b], n) => { const x = lerp(270 + a, 34 + a * 1.35, k), y = lerp(238 + b * 0.3, 226 + b * 1.3, k); beast(c, x, y, 0.74, { dir: -1, young: 1, t: go && go + n }); }); herd(now, [[-60, 226, 0.8, 'spot', 1], [-110, 256, 0.9, 'dark', 1]]); const x = lerp(330, 196, k); staff(x, 214); jac(x, 214, now, 1, 8.4); laban(366, 184, now, 1, 7);
    },
    strong({ now, p }) {
      // 先来壮的：枝条插着；再来瘦的：枝条收起来放在地上。最后壮的、带纹的在雅各那边，瘦的在拉班那边
      const k = p.on, a = ease(cl(k * 2.4)), off = ease(cl(k * 3 - 1.4)), b = ease(cl(k * 2.4 - 1.35)); meadow(now, { day: 0.66 }); [[176, -0.1, 'poplar'], [200, 0.03, 'almond'], [224, 0.12, 'plane']].forEach(([x, r, c], n) => rod(lerp(x, 150 + n * 4, off), lerp(214, 284 - n * 5, off), 84, lerp(r, 1.5, off), c, 1, now)); trough(200, 224, 1.1, 1, now); const w = (n, q) => (q > 0.02 && q < 0.98 ? now * 6 + n : 0); [[104, 212, 1.16, 'stripe'], [38, 226, 1.24, 'spot'], [92, 264, 1.36, 'dot']].forEach(([x, y, z, c], n) => goat(lerp(x - 170, x, a), y, z, { coat: c, dir: 1, t: w(n, a) })); [[296, 212, 0.96, 0], [360, 224, 1, 1], [310, 262, 1.1, 1]].forEach(([x, y, z, e], n) => { const X = lerp(x + 190, x, b); if (e) ewe(X, y, z, { dir: -1, thin: 1, t: w(n, b) }); else goat(X, y, z, { dir: -1, thin: 1, t: w(n, b) }); }); jac(140, lerp(178, 180, off), now, 1, 9); laban(330, 178, now, 1, 7.6); arcs(330, 178, 2.4, now, LABAN, b, 34); haze(80, 230, 120, 60, 0.7 * a);
    },
    rich({ now, p }) {
      // 傍晚的大草原：一群群带斑的羊、骆驼、驴、男女仆人的小光，从四面走来，围满雅各的帐篷
      const k = p.on, E = (n) => 1 - ease(cl(k * 2 - n)); meadow(now, { day: 0.5 }); for (const [x, y, z] of [[48, 184, 0.72], [346, 186, 0.72], [-80, 196, 1], [480, 194, 1]]) tent(x, y, z); F.longTent(198, 206, 130, { door: 0.1 }); const go = (n) => (E(n) > 0.02 ? now * 5 + n : 0), I = [[60, 208, 0.5, 'spot'], [92, 216, 0.52, 'dark'], [30, 218, 0.54, 'dot'], [62, 234, 0.6, 'stripe'], [104, 240, 0.62, 'spot'], [20, 244, 0.64, 'dark'], [-40, 226, 0.6, 'spot'], [-70, 254, 0.7, 'stripe'], [-120, 236, 0.64, 'dark'], [60, 270, 0.76, 'dot'], [112, 274, 0.78, 'dark']]; I.forEach(([x, y, z, c], n) => beast(c, x - 260 * E(0.1), y, z, { t: go(0.1) && go(0.1) + n })); [[318, 226, 0.62], [372, 222, 0.6], [350, 262, 0.76], [446, 240, 0.68], [510, 262, 0.76]].forEach(([x, y, z], n) => camel(x + 300 * E(0.45), y, z, { dir: -1, load: n % 2, t: go(0.45) && go(0.45) + n })); [[286, 268, 0.62], [240, 276, 0.64], [414, 276, 0.66]].forEach(([x, y, z], n) => donkey(x + 260 * E(0.7), y, z, go(0.7) && go(0.7) + n, 1, -1)); for (let n = 0; n < 16; n++) { const x = 128 + (n % 8) * 20 + RND[n] * 8, y = 214 + Math.floor(n / 8) * 30 + RND[n + 30] * 6; if (Math.abs(x - 200) > 24 || y > 236) folk(x + (n % 2 ? 1 : -1) * 120 * E(0.8), y, now, 1 - E(0.8), 3.4, n % 3 ? FOLKC : '240,206,216'); } haze(200, 226, 90 * (1 - E(0.5)) + 20, 46, 1.1); jac(200, 228, now, 1, lerp(8, 12, ease(k)));
    },
  };
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
