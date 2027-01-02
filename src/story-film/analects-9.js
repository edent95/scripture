// 《论语》第九篇的画面：三十一段话，多半讲孔子自己，中间有颜渊的长叹，后面是一串短句。没有情节，只画话里说到的东西和关系，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子、君子、仁、美德 = 金；学生和一般人 = 蓝白，子路 = 稍大的蓝白，子贡 = 青，颜回 = 青绿；父兄和去世的文王 = 橙（去世的只剩一圈）；太宰、国君、公卿、穿皮衣的人 = 紫；装出来的身份、好听话、美色 = 粉；匡人、过错、抢夺 = 红。
// 礼帽浮在光的上方，衣服挂在身旁的横杆上，不贴着光。朝南看：画面左边是东（九夷在左）。错误 = 红色的折线，改了就变成直的金线（24、25 两段同一个画法）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, PINK, RED, RND, TEAL, WALL, mod, props } from './analects-kit.js';

const B = (at, set, dur = 7.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  B('很少谈利益', 'seldom', 8), B('达巷这个地方', 'drive', 7.5), B('专做驾车呢', 'drive', 7.5, { pick: 1 }), B('戴麻布做的礼帽', 'cap', 8), B('先在堂下跪拜', 'bow', 8), B('这四种毛病', 'four', 8.5),
  B('被人围困', 'kuang', 7, { close: 1 }), B('周文王死了以后', 'kuang', 7.5, { close: 1, wen: 1 }), B('上天如果要灭掉', 'kuang', 7.5, { close: 1, wen: 1, heaven: 1 }),
  B('一位太宰问子贡', 'steward', 8), B('小时候家里穷', 'humble', 8), B('有个叫牢的人', 'untried', 8), B('有个乡下人来问我', 'ends', 7.5), B('正反两头去追问', 'ends', 8, { knock: 1 }), B('凤凰不飞来', 'phoenix', 8),
  B('他也一定站起来', 'rise', 7.5), B('加快脚步', 'rise', 7, { pass: 1 }), B('颜渊长叹一声', 'high', 8), B('一步一步地引导人', 'climb', 8), B('用尽了自己的才力', 'climb', 7.5, { end: 1 }),
  B('充当家臣', 'retain', 7.5, { caps: 1 }), B('病好了一些', 'retain', 7.5, { caps: 1, off: 1 }), B('与其由家臣守着死去', 'retain', 7.5, { caps: 1, off: 1, near: 1 }),
  B('这里有一块美玉', 'jade', 7.5), B('我正在等识货的人', 'jade', 7.5, { wait: 1 }), B('想搬到九夷', 'yi', 7.5), B('有君子住在那里', 'yi', 7.5, { go: 1 }),
  B('从卫国回到鲁国', 'tune', 8.5), B('好好事奉公卿', 'fourdo', 8.5), B('孔子站在河边', 'river', 8), B('喜爱美德', 'beauty', 8), B('只差最后一筐土', 'mound', 8), B('才倒下第一筐土', 'flat', 8),
  B('从不懈怠', 'tireless', 8), B('孔子谈到颜渊', 'onward', 8.5), B('庄稼长出了苗', 'sprout', 8), B('年轻人是让人敬畏的', 'young', 8), B('四十岁、五十岁', 'late', 8),
  B('严肃规劝的话', 'heed', 7.5, { hear: 1, fix: 1 }), B('顺着你说的好听话', 'heed', 7.5, { hear: 1, fix: 1, glad: 1, draw: 1 }), B('只顾高兴却不细想', 'heed', 7.5, { hear: 1, glad: 1, fail: 1 }),
  B('尽心和守信为主', 'maxims', 8.5), B('一支大军', 'will', 8), B('絮了乱麻的破袍子', 'gown', 8), B('老是念这两句诗', 'chant', 7.5), B('光做到这一点', 'chant', 7.5, { more: 1 }),
  B('一年里最冷的时候', 'pine', 8), B('有智慧的人不迷惑', 'threemen', 8.5), B('可以和他一起学习的人', 'together', 8.5), B('唐棣树的花啊', 'far', 8), B('没有真的想念', 'far', 7.5, { open: 1 }),
];
const START = {
  ...Object.fromEntries(BEATS.map((b) => [b.set, {}])),
  drive: { pick: 0 }, kuang: { close: 0, wen: 0, heaven: 0 }, ends: { knock: 0 }, rise: { pass: 0 }, climb: { end: 0 }, retain: { caps: 0, off: 0, near: 0 },
  jade: { wait: 0 }, yi: { go: 0 }, heed: { hear: 0, fix: 0, glad: 0, draw: 0, fail: 0 }, chant: { more: 0 }, far: { open: 0 },
};
const COLD = '132,146,176', SHELL = '236,226,196', DARK = '34,45,82', BARK = '170,150,130', GREEN = '130,210,140', JADE = '190,240,214', SNOW = '232,240,252', EARTH = '#4a3b28';

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, path, ring, seg, sky, spokes } = K;
  const { glow, dim, ground, bez, part, along, rays, sage, tree, hut, hall, mat, slip, slips, desk, bowl, cart } = props(K);
  const person = (x, y, r, k = 0, a = 1, c = LAMP) => { light(x, y, r, c, a); if (k > 0.01 && a > 0.5) light(x, y, r, GOLD, cl(k)); };
  const FAR = [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]], SIDE = [[-200, 1.9], [-340, 1.5], [610, 1.9], [740, 1.5]], ROW = [[-60, 1.2], [-190, 1.5], [-330, 1.2], [470, 1.2], [600, 1.5], [740, 1.2]];
  const stage = (now, F, trees = FAR, clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01 && a > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const flow = (P, now, k, c, n = 3, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  const track = (P, w = 11, a = 1, c = PALE) => { path(P); ink(c, 0.5 * a, w + 1.8); path(P); ink(DARK, 1, w); };
  const steps = (P, k, n = 14, c = PALE, a = 0.65) => { for (let m = 0; m < n; m++) { const u = m / n; if (u < k - 0.03) { const [x, y] = along(P, u); ell(x, y + (m % 2 ? 2 : -2), 2.4, 1.4); fill(`rgba(${c},${a})`); } } };
  const dash = (f, d = [5, 4]) => { g.setLineDash(d); f(); g.setLineDash([]); };
  /** 说出口的话：一条波纹线 */
  const wave = (x0, y0, x1, y1, now, c, a, k = 1, amp = 3.4) => { if (k <= 0.02 || a <= 0.01) return; const d = Math.hypot(x1 - x0, y1 - y0) || 1, m = Math.max(3, Math.ceil(d / 4)), nx = -(y1 - y0) / d, ny = (x1 - x0) / d; path(part(Array.from({ length: m + 1 }, (_, n) => { const u = n / m, q = Math.sin(u * d * 0.2 - now * 2.6) * amp * Math.min(1, u * 5, (1 - u) * 5 + 0.2); return [lerp(x0, x1, u) + nx * q, lerp(y0, y1, u) + ny * q]; }), k)); ink(c, a, 1.7); };
  /** 夯土台，顶面中点 (x, y) */
  const block = (x, y, w, F, c = PALE) => { g.beginPath(); g.rect(x - w, y, w * 2, F - y); fill('#1a2544'); ink(c, 0.85, 1.2); for (let q = y + 8; q < F; q += 8) seg(x - w + 2, q, x + w - 2, q, PALE, 0.15, 0.5); };
  /** 戈：长柄，顶上横着一片刃。柄脚在 (x, y) */
  const ge = (x, y, h, rot, c = PALE, a = 1) => at(x, y, rot, () => { seg(0, 0, 0, -h, c, a, 1.8); path([[-3, -h + 4], [h * 0.26, -h + 7], [h * 0.34, -h + 11], [h * 0.22, -h + 12], [-3, -h + 10]]); g.closePath(); fill('#33416a'); ink(c, a, 1.1); });
  const room = (F, now) => { sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L + 30; x < R; x += 132) { g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); seg(L, 38, R, 38, PALE, 0.25, 0.8); ground(F); for (const x of [-296, -164, 548, 680]) lampPost(x, F + 4, 66, now); };
  const lampPost = (x, y, h, now) => { seg(x, y, x, y - h, GOLD, 0.95, 2.2); ell(x, y + 1, h * 0.22, 3.4); fill(BROWN); ink(GOLD, 0.9, 1); ell(x, y - h, h * 0.2, 3.4); fill(BROWN); ink(GOLD, 0.95, 1.1); glow(x, y - h - 8, 46, 46, ORA, 0.45); light(x, y - h - 8 + Math.sin(now * 7 + x) * 0.5, 4, GOLD, 1); };
  const ding = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, 0, 13]) seg(e, -13, e * 1.1, 0, GOLD, 1, 3); g.beginPath(); g.moveTo(-18, -32); g.bezierCurveTo(-19, -7, 19, -7, 18, -32); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.3); seg(-21, -32, 21, -32, GOLD, 1, 2.2); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 15 - 2.5, -41, 5, 8); ink(GOLD, 1, 1.3); } for (let q = -12; q <= 12; q += 6) ring(q, -25, 1.8, GOLD, 0.7, 0.8); });
  const rack = (x0, x1, y, F) => { for (const x of [x0, x1]) { seg(x, F, x, y - 7, GOLD, 0.9, 2.2); seg(x - 5, F, x + 5, F, GOLD, 0.9, 2); } seg(x0 - 6, y, x1 + 6, y, GOLD, 1, 2.6); };
  const zhong = (x, y, h, lit = 0) => { const w = h * 0.36; seg(x, y, x, y + 4, GOLD, 0.9, 1.2); const t = y + 4; g.beginPath(); g.moveTo(x - w * 0.68, t); g.lineTo(x + w * 0.68, t); g.lineTo(x + w, t + h); g.quadraticCurveTo(x, t + h * 0.8, x - w, t + h); g.closePath(); fill('#26345a'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(GOLD, 0.95, 1.2); seg(x - w * 0.76, t + h * 0.3, x + w * 0.76, t + h * 0.3, GOLD, 0.5, 0.6); };
  const qing = (x, y, w, lit = 0) => { seg(x, y, x, y + 5, GOLD, 0.9, 1); const t = y + 5; path([[x, t], [x + w, t + w * 0.62], [x + w * 0.8, t + w * 1.02], [x, t + w * 0.5], [x - w * 0.62, t + w * 0.9], [x - w * 0.82, t + w * 0.52]]); g.closePath(); fill('#2e3a5c'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(PALE, 0.95, 1.1); };
  /** 琴瑟：一块长木板，上面一排弦 */
  const se = (x, y, w) => { path([[x - w, y - 2], [x + w, y - 9], [x + w, y - 1], [x - w, y + 6]]); g.closePath(); fill('#6a3d28'); ink(GOLD, 0.95, 1.2); for (let n = 1; n < 6; n++) seg(x - w + 2, y - 2 + n * 1.3, x + w - 2, y - 9 + n * 1.3, SHELL, 0.8, 0.6); seg(x - w + 6, y + 6, x - w + 6, y + 11, GOLD, 0.9, 2); seg(x + w - 6, y - 1, x + w - 6, y + 5, GOLD, 0.9, 2); };
  /** 一卷竹简，底边中点 (x, y) */
  const roll = (x, y, w = 17) => { g.beginPath(); g.roundRect(x - w, y - 11, w * 2, 11, 3); fill('#4a4330'); ink(GOLD, 0.95, 1); for (let q = -w + 4; q < w - 1; q += 4) seg(x + q, y - 10, x + q, y - 1, GOLD, 0.45, 0.7); for (const e of [-0.5, 0.5]) seg(x + e * w, y - 11, x + e * w, y, PALE, 0.8, 1); };
  /** 叠好的麻衣，底边中点 (x, y) */
  const folded = (x, y, w, c = SHELL) => { for (let n = 0; n < 4; n++) { g.beginPath(); g.roundRect(x - w + n, y - 4 - n * 4, w * 2 - n * 2, 4, 1.6); fill('#5a5648'); ink(c, 0.95, 0.9); } };
  const bow = (x, y, k = 1, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.moveTo(-6, -28); g.quadraticCurveTo(18, 0, -6, 28); ink('220,170,110', 1, 3); seg(-6, -28, -6, 28, SHELL, 1, 1); });
  /** 君位：浮在光上方的窄金圈 */
  const band = (x, y, w = 13, a = 1) => { if (a <= 0.01) return; glow(x, y, w * 2, w * 1.3, GOLD, 0.6 * a); for (const q of [-2.6, 2.6]) { ell(x, y + q, w, w * 0.3); ink(GOLD, a, 1.8); } for (const e of [-1, 1]) seg(x + e * w, y - 2.6, x + e * w, y + 2.6, GOLD, a, 1.8); };
  const king = (x, y, r = 10, a = 1) => { glow(x, y, r * 6, r * 6, KING, 0.45 * a); light(x, y, r, KING, a); band(x, y - r * 2.1, r * 1.05, a); };
  /** 说不出、没有：空的虚线圈 */
  const blank = (x, y, w, a) => { if (a <= 0.01) return; dash(() => { ell(x, y - w * 1.25, w, w * 0.62); fill(`rgba(26,36,68,${0.7 * a})`); ink(LAMP, a, 1.4); }, [4, 3]); ring(x + 1, y - w * 0.5, 1.9, LAMP, a, 1); };
  const panes = (xs, y0 = 44, y1 = 264) => { for (const x of xs) seg(x, y0, x, y1, PALE, 0.32, 1); };
  /** 礼帽（冕）：帽身、上面一块长板、前后垂着珠串。底边中点 (x, y)。kind：0 麻布，1 丝，2 装出来的（粉），3 掉在地上的（灰） */
  const MIAN = [['#6a6450', SHELL, '#8a8468'], ['#3a2456', GOLD, '#8a6a2c'], ['#5a2a44', PINK, '#8a4466'], ['#2a3350', COLD, '#3a4466']];
  const mian = (x, y, k, kind = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); const [body, c, board] = MIAN[kind]; dim(a, () => {
    path([[-9, 0], [9, 0], [7.5, -11], [-7.5, -11]]); g.closePath(); fill(body); ink(c, 1, 1.3 / k);
    if (kind === 0) { for (let q = -8; q <= 8; q += 1.4) seg(q, -10.5, q * 1.12, -0.5, SHELL, 0.5, 0.45 / k); for (let q = -9.5; q < 0; q += 1.5) seg(-8.6, q, 8.6, q, SHELL, 0.4, 0.45 / k); } else seg(-8.4, -3, 8.4, -3, c, 1, 1.5 / k);
    path([[-15, -12], [15, -14], [15, -11.5], [-15, -9.5]]); g.closePath(); fill(board); ink(c, 1, 1.2 / k);
    for (const e of [-13, 13]) for (let n = -1; n <= 1; n++) seg(e + n * 1.8, e < 0 ? -9.8 : -11.6, e + n * 1.8, -5, SHELL, 0.9, 0.7 / k);
  }); });
  /** 颜回：青绿的光 */
  const yan = (x, y, r, a = 1) => { glow(x, y, r * 4.4, r * 4, LEAF, 0.5 * a); light(x, y, r, LEAF, a); };
  /** 挂衣服的横杆 */
  const bar = (a, b, y, F) => { for (const x of [a, b]) seg(x, F + 2, x, y - 8, BARK, 1, 3); seg(a - 6, y, b + 6, y, BARK, 1, 3.4); };
  /** 筐，底在 (x, y)；full 装了土 */
  const basket = (x, y, r, full = 1) => { if (full > 0.05) { ell(x, y - r * 0.9, r * 0.86, r * 0.55 * full, 0, Math.PI, TAU); fill('#6a5236'); ink('200,160,110', 1, 0.8); } path([[x - r, y - r * 0.9], [x - r * 0.78, y], [x + r * 0.78, y], [x + r, y - r * 0.9]]); g.closePath(); fill('#5a4a2a'); ink(GOLD, 1, 1.1); for (let n = -2; n <= 2; n++) seg(x + n * r * 0.36, y - r * 0.88, x + n * r * 0.29, y, GOLD, 0.6, 0.7); seg(x - r * 0.9, y - r * 0.45, x + r * 0.9, y - r * 0.45, GOLD, 0.6, 0.7); };
  /** 错误：红色的折线；fix 改了多少，改完是一条直的金线 */
  const zig = (x, y, len, fix, a = 1) => { const n = 6, P = Array.from({ length: n + 1 }, (_, m) => [x + (len * m) / n, y + (m % 2 ? -7 : 7) * (1 - fix) * (m === 0 || m === n ? 0.4 : 1)]); path(P); ink(fix > 0.6 ? GOLD : RED, a, 2.6); };
  /** 路边的卧石：有棱角，矮而宽 */
  const stone = (x, y, h, c = PALE) => { path([[x - h * 0.95, y], [x - h * 0.7, y - h * 0.55], [x - h * 0.1, y - h * 0.8], [x + h * 0.55, y - h * 0.5], [x + h, y]]); g.closePath(); fill('#2a3350'); ink(c, 0.9, 1.2); seg(x - h * 0.1, y - h * 0.8, x + h * 0.1, y - h * 0.3, c, 0.3, 0.8); };
  /** 一根禾：底在 (x, y)，高 h；ear 抽穗多少，full 结实多少（空穗直着，实穗垂下来） */
  const stalk = (x, y, h, ear, full, now) => { const w = Math.sin(now * 0.9 + x) * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.4, y - h * 0.5, x + w, y - h); ink(GREEN, 0.95, 2.2); for (const [q, e] of [[0.25, -1], [0.42, 1], [0.6, -1], [0.75, 1]]) if (h > 40) { g.beginPath(); g.moveTo(x + w * q, y - h * q); g.quadraticCurveTo(x + e * 18, y - h * q - 20, x + e * 30, y - h * q - 4); ink(GREEN, 0.9, 1.6); } if (ear <= 0.02) return; const P = bez(x + w, y - h, x + w + 2, y - h - 30 * ear, x + w + 26 * full * ear, y - h - 36 * ear + 34 * full, 8); for (let n = 1; n <= 8; n++) { const [px, py] = P[n]; ell(px + (n % 2 ? 3.4 : -3.4), py, 3.2 * ear, 4.8 * ear, n % 2 ? 0.4 : -0.4); fill(full > 0.5 ? '#ffe2a0' : '#141d38'); ink(full > 0.5 ? GOLD : SHELL, 0.95, 0.9); } path(P); ink(GREEN, 0.8, 1.1); };
  /** 落了叶的树：底在 (x, y)；leaf 还剩多少叶子 */
  const TWIG = [[0, -20, -15, -40], [0, -26, 14, -44], [0, -32, -5, -56], [0, -32, 9, -58], [-15, -40, -25, -49], [14, -44, 24, -51], [-5, -56, -12, -66], [9, -58, 15, -68]];
  const leafy = (x, y, k, leaf, now, seed = 0) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -32, BARK, 1, 3); for (const [a, b, c, d] of TWIG) seg(a, b, c, d, BARK, 0.95, 1.5); if (leaf > 0.02) for (let n = 0; n < 22; n++) { const [r1, r2, r3, r4] = RND[(n + seed * 23) % 400]; if (r4 > leaf) continue; const t = r1 * TAU, q = Math.sqrt(r2) * 24; ell(Math.cos(t) * q + Math.sin(now + n) * 0.6, -46 + Math.sin(t) * q * 0.8, 6.2, 4.4, r3 * 3); fill(`rgb(${lerp(206, 52, leaf)},${lerp(150, 110, leaf)},${lerp(70, 84, leaf)})`); ink(LEAF, 0.5, 0.6); } });
  const pine = (x, y, h, snow) => at(x, y, 0, () => { seg(0, 0, 0, -h * 0.3, BARK, 1, 3.4); for (let n = 0; n < 4; n++) { const w = h * (0.34 - n * 0.065), y0 = -h * (0.2 + n * 0.19), top = y0 - h * 0.3; path([[-w, y0], [-w * 0.5, y0 - h * 0.1], [-w * 0.62, y0 - h * 0.1], [0, top], [w * 0.62, y0 - h * 0.1], [w * 0.5, y0 - h * 0.1], [w, y0]]); g.closePath(); fill('#1d4a3a'); ink(LEAF, 0.95, 1.1); for (let q = -3; q <= 3; q++) seg(q * w * 0.22, y0 - 2, q * w * 0.12, y0 - h * 0.12, LEAF, 0.35, 0.6); if (snow > 0.02) { path([[-w * 0.56, y0 - h * 0.12], [0, top], [w * 0.56, y0 - h * 0.12]]); ink(SNOW, snow, 2.2); } } });
  const cypress = (x, y, h, snow) => at(x, y, 0, () => { seg(0, 0, 0, -h * 0.16, BARK, 1, 3); g.beginPath(); g.moveTo(0, -h); g.bezierCurveTo(h * 0.2, -h * 0.72, h * 0.17, -h * 0.16, 0, -h * 0.1); g.bezierCurveTo(-h * 0.17, -h * 0.16, -h * 0.2, -h * 0.72, 0, -h); fill('#1a4238'); ink(LEAF, 0.95, 1.1); for (let n = 1; n < 7; n++) { const q = -h * (0.16 + n * 0.11), w = h * 0.13 * Math.sin((n / 7) * Math.PI); g.beginPath(); g.moveTo(-w, q); g.quadraticCurveTo(0, q - 7, w, q + 2); ink(LEAF, 0.4, 0.7); } if (snow > 0.02) { g.beginPath(); g.moveTo(-h * 0.07, -h * 0.8); g.quadraticCurveTo(0, -h * 1.02, h * 0.07, -h * 0.8); ink(SNOW, snow, 2.2); } });
  /** 一块玉，底边中点 (x, y) */
  const gui = (x, y, h) => { glow(x, y - h * 0.5, h * 1.1, h * 1.1, LEAF, 0.6); g.beginPath(); g.moveTo(x - h * 0.42, y - h * 0.1); g.bezierCurveTo(x - h * 0.56, y - h * 0.5, x - h * 0.2, y - h * 0.78, x + h * 0.12, y - h * 0.66); g.bezierCurveTo(x + h * 0.5, y - h * 0.6, x + h * 0.6, y - h * 0.2, x + h * 0.36, y); g.lineTo(x - h * 0.3, y); g.closePath(); fill('#8fcfae'); ink(JADE, 1, 1.4); g.beginPath(); g.moveTo(x - h * 0.26, y - h * 0.3); g.quadraticCurveTo(x - h * 0.14, y - h * 0.58, x + h * 0.1, y - h * 0.54); ink('240,255,246', 0.85, 1.1); seg(x + h * 0.1, y - h * 0.2, x + h * 0.3, y - h * 0.3, '70,140,110', 0.7, 0.9); };
  /** 秤：一根横杆，两头各吊一个盘。柱脚在 (x, y) */
  const scale = (x, y, k, tilt) => at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -44, GOLD, 1, 2.6); seg(-9, 0, 9, 0, GOLD, 1, 2.6); at(0, -44, tilt, () => seg(-26, 0, 26, 0, GOLD, 1, 2.4)); for (const e of [-1, 1]) { const px = e * 26 * Math.cos(tilt), py = -44 + e * 26 * Math.sin(tilt); for (const q of [-7, 7]) seg(px, py, px + q, py + 18, SHELL, 0.9, 0.8); g.beginPath(); g.arc(px, py + 18, 8, 0, Math.PI); g.closePath(); fill('#5a4428'); ink(GOLD, 1, 1.1); if (e < 0) { g.beginPath(); g.rect(px - 3.5, py + 12, 7, 6); fill('#8a6a2c'); ink(GOLD, 1, 0.9); } else { ell(px, py + 16, 5, 3.4); fill('#d8ccaa'); ink(SHELL, 1, 0.8); } } });

  return {
    seldom({ s, now }) {
      const F = 204, k = ramp(s, 0.4, 3.2), a = ramp(s, 2.6, 5.6); room(F, now);
      // 他的话一句句流向学生；上面三样（一串贝、天上垂下来的线、金光）安安静静，隔好久才有一点话过去
      for (const x of [176, 262, 348]) seg(x - 26, 124, x + 26, 124, PALE, 0.7, 1.6);
      dim(0.62, () => { seg(176, 50, 176, 112, SHELL, 0.9, 1); for (let n = 0; n < 5; n++) { const y = 62 + n * 11.5; ell(176, y, 4.6, 5.6); fill('#d8ccaa'); ink(SHELL, 1, 0.8); seg(176, y - 3.6, 176, y + 3.6, '90,80,60', 1, 1.1); } seg(262, -400, 262, 100, LAMP, 0.9, 1.2); light(262, 106, 5, LAMP, 1); glow(348, 100, 32, 30, GOLD, 0.7); light(348, 100, 8.5, GOLD, 1); });
      const i = Math.floor(now * 0.16) % 3, u = mod(now * 0.16, 1); for (const [n, x] of [176, 262, 348].entries()) { dash(() => seg(86, F - 50, x - 16, 128, GOLD, 0.25, 1), [2, 7]); if (n === i && u < 0.5) light(lerp(86, x - 16, u * 2), lerp(F - 50, 128, u * 2), 2, GOLD, 0.9); }
      mat(68, F - 6, 40); glow(68, F - 36, 70, 60, GOLD, 0.5); sage(68, F - 36, 13, now);
      for (const [n, [x, y]] of [[168, 236], [226, 250], [284, 250], [342, 236]].entries()) { mat(x, y + 13, 18, PALE, 0.7); wave(86, F - 30, x - 8, y - 10, now + n, GOLD, 0.9, cl(k * 1.5 - n * 0.12), 3); person(x, y, 8, cl(a * 1.6 - n * 0.2)); }
    },

    drive({ s, now, p, B }) {
      const F = 192, pk = p.pick, go = B.p.pick ? 1 : 0, a = go ? 1 : ramp(s, 0.4, 3.4), lit = (n) => 0.55 * (go ? 1 : cl(a * 7 - n)), soft = 1 - 0.62 * pk; stage(now, F, FAR);
      // 一圈本领：竹简、钟、弓和箭靶、鼎、车，样样都亮，没有哪一样特别亮；后来他走到车上，别的暗下去
      dim(soft, () => { glow(50, F - 12, 42, 34, GOLD, lit(0)); slips(28, F + 2, 42, 26, 1); glow(118, F - 30, 42, 42, GOLD, lit(1)); rack(96, 140, F - 58, F + 2); zhong(118, F - 58, 34, 0.6); glow(330, F + 40, 44, 36, GOLD, lit(4)); ding(330, F + 62, 1.05); });
      dim(1 - 0.5 * pk, () => { glow(310, F - 26, 70, 44, GOLD, lit(2)); bow(278, F - 26, 0.9); for (const x of [334, 368]) seg(x, F + 2, x, F - 54, BARK, 1, 2.4); g.beginPath(); g.rect(336, F - 52, 30, 30); fill('#4a4330'); ink(SHELL, 0.95, 1.2); g.beginPath(); g.rect(346, F - 42, 10, 10); fill('#8a4a38'); ink(RED, 0.9, 0.9); });
      dim(1 - 0.5 * pk, () => { mat(262, 262, 20, PALE, 0.7); person(262, 246, 8); wave(256, 236, 214, F - 8, now, LAMP, 0.85, a, 3); });
      const x = 88 + 44 * pk; glow(x + 24, 238, 80, 44, GOLD, lit(5) + 0.35 * pk); if (go) for (let n = 0; n < 9; n++) { const q = mod(n * 70 - now * 46, 630) - 110; seg(q, 272, q + 16, 272, PALE, 0.4 * pk, 1.1); } cart(x, 266, 1, go ? now * 5 : 0.7, go ? now * 2.2 : 0);
      dim(1 - pk, () => mat(200, F + 6, 30)); sage(lerp(200, x - 2, pk), lerp(F - 22, 222, pk), 12.5, now);
    },

    cap({ s, now }) {
      const F = 204, k = ramp(s, 1.6, 4.6), z = ramp(s, 3.8, 6.2); room(F, now); panes([200], 44, F);
      // 左：麻布礼帽，线织得极密；右：丝的礼帽。大家一个个走到右边，孔子也跟过去
      for (const x of [100, 300]) desk(x, F - 44, 46, 44); dim(1 - 0.35 * z, () => mian(100, F - 44, 3.2, 0)); glow(300, F - 64, 80 * (0.4 + 0.6 * k), 56, GOLD, 0.5 * k); mian(300, F - 44, 3.2, 1);
      for (let n = 0; n < 7; n++) { const u = ease(cl(k * 1.6 - n * 0.09)); person(lerp(112 + n * 29, 226 + n * 24, u), 240 + (n % 2) * 13, 7.5); }
      sage(lerp(200, 270, z), F + 12, 12, now);
    },

    bow({ s, now }) {
      const F = 214, T = 132, up = ramp(s, 0.4, 3.6), dip = ramp(s, 4, 5.8); stage(now, F, [[-200, 1.9], [-340, 1.5]]);
      // 堂：高台、台阶、柱子和屋顶。别人都走上台阶，到了堂上才拜（红圈）；孔子留在台阶下面，在下面拜
      g.beginPath(); g.rect(134, 44, R - 134, T - 44); fill('#0c1327'); path([[104, 46], [140, 16], [R, 16], [R, 46]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let x = 150; x < R; x += 16) seg(x, 17, x - 8, 45, PALE, 0.28, 0.6); for (const x of [160, 386, 612]) { g.beginPath(); g.rect(x - 4.5, 46, 9, T - 46); fill('#2a3960'); ink(PALE, 0.85, 0.9); }
      path([[70, F], [70, F - 20.5], [86, F - 20.5], [86, F - 41], [102, F - 41], [102, F - 61.5], [118, F - 61.5], [118, T], [R, T], [R, F]]); g.closePath(); fill('#1f2b4b'); ink(PALE, 0.9, 1.3); for (let q = T + 10; q < F; q += 10) seg(120, q, R, q, PALE, 0.13, 0.5); seg(118, T, R, T, GOLD, 0.7, 1.4);
      mat(330, T - 3, 28); king(330, T - 26, 11);
      for (let n = 0; n < 3; n++) { const u = cl(up * 1.25 - n * 0.12), [x, y] = along([[-44 + n * 24, F - 12], [62, F - 12], [126, T - 13], [196 + n * 38, T - 13]], u), d = u >= 1 ? dip : 0; light(x, y + 6 * d, 8.5, LAMP, 1); ring(x, y + 6 * d, 13.5, RED, d, 2); }
      mat(40, F + 38, 26); seg(8, F + 48, 72, F + 48, GOLD, dip, 2.2); glow(40, F + 14, 60, 50, GOLD, 0.45 + 0.25 * dip); sage(40, F + 12 + 10 * dip, 12, now);
    },

    four({ s, now }) {
      const F = 214, X = [50, 150, 250, 350], a = X.map((_, n) => ramp(s, 1.4 + n * 1.25, 2.6 + n * 1.25)), v = (n, f) => dim(1 - 0.55 * a[n], f); room(F, now); for (const x of [100, 200, 300]) seg(x, 46, x, 158, PALE, 0.32, 1); seg(L, 158, R, 158, PALE, 0.32, 1);
      // 上面四格是四种毛病；连着孔子的线一条一条断开，那一格就暗下去
      for (const [n, x] of X.entries()) { const P = bez(200, F - 8, lerp(200, x, 0.8), 186, x, 160, 20), h = 0.5 * (1 - a[n]); if (h > 0.02) { path(P.slice(0, Math.max(2, Math.round(h * 21)))); ink(COLD, 0.9, 1.5); path(P.slice(21 - Math.max(2, Math.round(h * 21)))); ink(COLD, 0.9, 1.5); } }
      // 凭空猜：罐子盖着，他隔着盖子猜里面是圆的、方的还是尖的
      v(0, () => { jar(66, 150, 44, 1); seg(56, 103, 76, 103, GOLD, 1, 3.4); light(24, 138, 7, LAMP, 1); dash(() => { ring(20, 82, 6.5, LAMP, 0.95, 1.3); g.beginPath(); g.rect(36, 64, 12, 12); ink(LAMP, 0.95, 1.3); path([[60, 84], [67, 70], [74, 84]]); g.closePath(); ink(LAMP, 0.95, 1.3); seg(25, 128, 40, 94, LAMP, 0.6, 1); }, [3, 3]); });
      // 非这样不可：只认一条路，岔路口都自己拦上
      v(1, () => { for (const [P, q] of [[[[150, 122], [116, 96], [112, 70]], [139, 113]], [[[150, 100], [184, 80], [188, 58]], [161, 93]]]) { dash(() => { path(P); ink(PALE, 0.7, 1.4); }, [3, 4]); seg(q[0] - 2, q[1] - 7, q[0] + 2, q[1] + 7, RED, 1, 2.8); } path([[143, 154], [157, 154], [153, 52], [147, 52]]); g.closePath(); fill('#26325a'); ink(PALE, 0.6, 1); steps([[150, 150], [150, 96]], 1, 6, LAMP, 0.7); light(150, 86, 7, LAMP, 1); });
      // 固执：拴在桩上，别人的脚印都往前去了
      v(2, () => { steps([[216, 152], [292, 62]], 1, 9, PALE, 0.6); seg(270, 152, 270, 122, BARK, 1, 3.6); g.beginPath(); g.moveTo(270, 128); g.quadraticCurveTo(252, 150, 234, 136); ink(SHELL, 0.95, 1.4); light(232, 134, 7, LAMP, 1); });
      // 只想着自己：四周的东西都往他身上拉
      v(3, () => { ring(350, 106, 13.5, LAMP, 0.9, 1.4); for (let n = 0; n < 6; n++) { const t = mod(now * 0.22 + n / 6, 1), q = (n / 6) * TAU + 0.3, r = lerp(44, 15, t); seg(350 + Math.cos(q) * 44, 106 + Math.sin(q) * 40, 350 + Math.cos(q) * 16, 106 + Math.sin(q) * 14, COLD, 0.45, 0.9); ell(350 + Math.cos(q) * r, 106 + Math.sin(q) * r * 0.9, 2.8, 2.8); fill('#e6d3a0'); } light(350, 106, 8, LAMP, 1); });
      mat(200, F + 30, 46); glow(200, F + 6, 84 + 30 * a[3], 60 + 10 * a[3], GOLD, 0.45 + 0.35 * a[3]); sage(200, F + 6, 14, now);
    },

    kuang({ now, p }) {
      const F = 112, c = p.close, w = p.wen, h = p.heaven, X = 200, Y = 194; sky(0.85 + 0.15 * h); plane(F);
      // 匡人举着戈围上来；文王的空圈把一条金线交到他这里，身边是钟和竹简；天上一道光照着他，戈到了光圈外面就停住
      if (h > 0.01) { const q = g.createLinearGradient(0, -200, 0, 210); q.addColorStop(0, `rgba(${GOLD},${0.5 * h})`); q.addColorStop(1, `rgba(${GOLD},${0.12 * h})`); g.fillStyle = q; path([[176, -400], [224, -400], [282, 210], [118, 210]]); g.closePath(); g.fill(); }
      const foe = (front) => { for (let n = 0; n < 17; n++) { const [r1, r2, r3] = RND[n + 330], t = ((n + (r1 - 0.5) * 0.9) / 17) * TAU + 0.22, far = 0.9 + r2 * 0.42, x = X + Math.cos(t) * lerp(300, 150, c) * far, y = Y - 8 + Math.sin(t) * lerp(120, 60, c) * (0.92 + r3 * 0.3), e = x < X ? 1 : -1; if ((Math.sin(t) > 0) !== front) continue; light(x, y, 7.5, RED, 1); ge(x + e * 9, y + 9, 34, e * lerp(0.85, 0.2, h) + Math.sin(now * 4 + n) * 0.05 * (1 - h), RED, 1); } };
      foe(false); if (h > 0.01) { ell(X, Y + 2, 104, 44); ink(GOLD, h, 2.4); ell(X, Y + 2, 110, 48); ink(GOLD, 0.35 * h, 1); }
      dash(() => ring(92, 54, 11.5, ORA, w, 1.9), [4, 3]); band(92, 34, 10.5, w); { const P = bez(102, 62, 150, 96, X - 10, Y - 30, 22); line(P, w, GOLD, 0.95, 2); flow(P, now, w, GOLD, 3, 2.4); }
      dim(w, () => { rack(246, 284, Y - 42, Y + 2); zhong(257, Y - 42, 22, w); zhong(274, Y - 42, 17, w); slips(120, Y + 2, 36, 22, 1); });
      glow(X, Y - 14, 70 + 40 * h, 60 + 30 * h, GOLD, 0.55 + 0.3 * h); sage(X, Y - 14, 13, now); for (const [x, y] of [[X - 24, Y + 14], [X + 24, Y + 14], [X, Y + 24]]) person(x, y, 7);
      foe(true);
    },

    steward({ s, now }) {
      const F = 206, a = ramp(s, 0.3, 3), k = ramp(s, 3.4, 6.2); room(F, now);
      // 左下：太宰（紫）问子贡（青）；右边：孔子和他的许多本领一样样亮起来。子贡往天上一指，一道光从上面落到孔子身上
      if (k > 0.01) { const q = g.createLinearGradient(0, -100, 0, 150); q.addColorStop(0, `rgba(${GOLD},${0.55 * k})`); q.addColorStop(1, `rgba(${GOLD},${0.15 * k})`); g.fillStyle = q; path([[288, -400], [312, -400], [336, 150], [264, 150]]); g.closePath(); g.fill(); }
      block(300, 150, 52, F + 4, GOLD); mat(300, 150, 30); glow(300, 124, 60 + 40 * k, 50 + 30 * k, GOLD, 0.5 + 0.3 * k); sage(300, 126, 13, now);
      const I = [[232, 112], [252, 66], [300, 46], [348, 66], [370, 112]]; for (const [n, [x, y]] of I.entries()) { const u = cl(a * 6 - n); glow(x, y, 26, 26, GOLD, 0.55 * u); dim(0.3 + 0.7 * u, () => [() => roll(x, y + 6, 13), () => zhong(x, y - 14, 22, 0.4), () => bow(x, y, 0.55), () => spokes(x, y, 11, now * 0.4, PALE, 1), () => ding(x, y + 12, 0.6)][n]()); }
      mat(64, F + 26, 30, KING); glow(64, F, 44, 40, KING, 0.4); light(64, F, 11, KING, 1); mian(64, F - 19, 0.85, 1); mat(160, F + 26, 28, TEAL); glow(160, F, 44, 40, TEAL, 0.45); light(160, F, 10, TEAL, 1);
      wave(80, F - 2, 146, F - 2, now, KING, 0.9, ramp(s, 0.3, 1.6), 3.4); { const P = bez(168, F - 14, 196, 60, 286, -20, 22); line(P, k, TEAL, 0.95, 2); }
    },

    humble({ s, now }) {
      const F = 186, u = cl((s - 0.5) / 5.8) * 3.99, i = Math.floor(u), X = [84, 164, 244, 324], Y = F + 50, done = (n) => (n < i || (n === i && u - i > 0.5) ? 1 : 0); stage(now, F, FAR); hut(62, F, 1.5, 0.12); for (const [a, b, c, d] of [[40, -52, 52, -40], [84, -60, 76, -44], [30, -20, 40, -6]]) seg(a, F + b, c, F + d, '8,12,26', 1, 3.4); bowl(118, F + 6, 8, 0);
      // 破屋前面，小时候的孔子（小的金光）一样一样学粗活：捆柴、挑水、锄地、舂米
      for (const [n, x] of X.entries()) glow(x, Y - 14, 44, 32, GOLD, 0.55 * done(n));
      for (let n = 0; n < 6; n++) seg(66, Y - 3 - n * 2.6, 102, Y - 5 - n * 2.6 + (n % 2) * 1.4, BARK, 1, 2.6); for (const x of [76, 92]) seg(x, Y - 19, x, Y, SHELL, 0.9, 1.4);
      seg(138, Y - 36, 190, Y - 36, BARK, 1, 2.8); for (const x of [142, 186]) { seg(x - 5, Y - 36, x - 6, Y - 20, SHELL, 0.8, 0.8); seg(x + 5, Y - 36, x + 6, Y - 20, SHELL, 0.8, 0.8); path([[x - 9, Y - 20], [x + 9, Y - 20], [x + 7, Y], [x - 7, Y]]); g.closePath(); fill(BROWN); ink(GOLD, 1, 1.1); seg(x - 8, Y - 16, x + 8, Y - 16, '120,180,240', 0.9, 1.4); }
      seg(226, Y, 258, Y - 42, BARK, 1, 2.8); path([[258, Y - 42], [272, Y - 37], [268, Y - 26], [255, Y - 35]]); g.closePath(); fill('#5a6890'); ink(LAMP, 1, 1.1);
      { const q = i === 3 ? Math.abs(Math.sin(now * 4)) * 10 : 0; path([[306, Y - 22], [342, Y - 22], [336, Y], [312, Y]]); g.closePath(); fill('#3a3f52'); ink(PALE, 0.95, 1.3); ell(324, Y - 22, 18, 4.5); fill('#141d38'); ink(PALE, 0.9, 1); seg(324, Y - 22 - q, 330, Y - 58 - q, BARK, 1, 4); }
      const x = lerp(X[Math.max(0, i - 1)], X[i], ease(cl((u - i) * 2))), y = Y - 58 - Math.abs(Math.sin(now * 3)) * 3; glow(x, y, 34, 30, GOLD, 0.6); light(x, y, 6.5, GOLD, 1); ring(x, y, 11, GOLD, 0.8, 1);
    },

    untried({ s, now }) {
      const F = 192, k = ramp(s, 0.4, 2.2), a = cl((s - 2.4) / 3.8) * 4; stage(now, F, FAR.slice(0, 3)); hall(318, F, 0.72, 0.9);
      // 右：官府的门关上了，通过去的路上没有脚印；左：他身边的技艺（弓、车轮、瑟、竹简）一样样亮起来
      for (const e of [-1, 1]) { g.beginPath(); g.rect(318 + (e < 0 ? -43 : 43 - 43 * k), F - 42, 43 * k, 29); fill('#2a2f44'); ink(PALE, 0.8, 1); } seg(296, F - 27, 340, F - 27, GOLD, ramp(s, 1.8, 2.4), 3);
      path([[308, F + 4], [328, F + 4], [300, 310], [214, 310]]); g.closePath(); fill('#26325a'); ink(PALE, 0.6, 1.2);
      const C = [[34, F - 2], [160, F - 6], [164, 252], [40, 258]]; for (const [n, [x, y]] of C.entries()) { const u = cl(a - n); glow(x, y - 6, 40, 32, GOLD, 0.6 * u); dim(0.4 + 0.6 * u, () => [() => bow(x, y - 4, 0.8), () => spokes(x, y - 6, 15, 0, PALE, 1), () => se(x, y, 32), () => slips(x - 22, y, 44, 22, 1)][n]()); }
      mat(96, F + 32, 44); glow(96, F + 6, 70, 56, GOLD, 0.5); sage(96, F + 6, 13, now);
    },

    ends({ s, now, p, B }) {
      const F = 206, kn = p.knock, go = B.p.knock ? 1 : 0, come = go ? 1 : ramp(s, 0.3, 2.6), q = go ? 1 - kn : ramp(s, 3, 5), A = 76, Z = 324, Y = 132, off = (1 - come) * 300, N = 9; room(F, now);
      // 乡下人带来一根长竹竿（问题）；孔子头上的圈是空的。后来他从竹竿两头一节一节敲过去，敲到中间，整根亮了
      const P = Array.from({ length: N + 1 }, (_, n) => [lerp(A, Z, n / N) + off, Y + Math.sin((n / N) * Math.PI) * 9]); for (const n of [1, N - 1]) { const [x, y] = P[n]; seg(x, F + 2, x, y + 8, BARK, 1, 3); path([[x - 6, y - 2], [x, y + 8], [x + 6, y - 2]]); ink(BARK, 1, 2.4); }
      glow(200, Y + 6, 150 * kn, 30 * kn, GOLD, 0.6 * kn); for (let n = 0; n < N; n++) { const d = Math.min(n, N - 1 - n), u = cl(kn * 5.4 - d); path([P[n], P[n + 1]]); ink(COLD, 1, 7); if (u > 0.01) { path([P[n], P[n + 1]]); ink(GOLD, u, 7); } } for (const [x, y] of P) seg(x, y - 4.5, x, y + 4.5, '20,28,52', 1, 1.6);
      mat(350 + off, F + 34, 24, PALE); person(350 + off, F + 12, 9, cl(kn * 2 - 1));
      if (go && kn < 0.97) { const e = Math.sin(now * 5) > 0 ? 0 : 1, d = Math.min(4, Math.floor(kn * 5.4)), [x, y] = P[e ? N - d : d], t = mod(now * 5 / Math.PI, 1); seg(200 + (e ? 12 : -12), F - 6, x, y + 6, GOLD, 0.9, 1.8); ring(x, y, 5 + 10 * t, GOLD, 1 - t, 1.6); }
      mat(200, F + 36, 40); glow(200, F + 10, 60 + 30 * kn, 50, GOLD, 0.45 + 0.3 * kn); sage(200, F + 10, 13, now); blank(200, F - 8, 21, q);
    },

    phoenix({ s, now }) {
      const F = 152, a = ramp(s, 0.6, 3), d = ramp(s, 3.6, 6.6); sky(1); hills(F - 2, L, R, 0.8); g.fillStyle = '#0d1a36'; g.fillRect(L, F, R - L, 500); seg(L, F, R, F, PALE, 0.6, 1);
      // 天上该有凤凰的地方、河面该浮出图的地方，都只有一圈虚线，是空的；他的光暗下去
      for (let n = 0; n < 34; n++) { const [r1, r2] = RND[n + 40], y = F + 6 + r2 * r2 * 140, x = mod(r1 * 1240 + now * (12 + (y - F) * 0.14), 1240) + L; seg(x, y, x + 14 + (y - F) * 0.2, y, PALE, 0.32, 0.9); }
      dash(() => at(258, 84, -0.12, () => { g.beginPath(); g.ellipse(0, 0, 20, 8, 0, 0, TAU); g.moveTo(17, -4); g.quadraticCurveTo(30, -10, 33, -24); g.lineTo(41, -21); g.moveTo(33, -24); g.quadraticCurveTo(30, -34, 36, -38); g.moveTo(-4, -7); g.quadraticCurveTo(-26, -52, 22, -40); g.quadraticCurveTo(2, -30, 10, -8); g.moveTo(-18, 2); g.quadraticCurveTo(-60, 4, -78, 34); g.moveTo(-18, 0); g.quadraticCurveTo(-64, -12, -92, 12); g.moveTo(-17, -3); g.quadraticCurveTo(-56, -28, -84, -16); ink(LAMP, 0.9 * a, 1.5); }), [4, 4]);
      dash(() => { path([[248, 196], [322, 196], [336, 226], [236, 226]]); g.closePath(); ink(LAMP, 0.9 * a, 1.5); }, [5, 4]);
      path([[L, 206], [60, 202], [136, 214], [172, 244], [186, 330], [L, 330]]); g.closePath(); fill(LAND); ink(PALE, 0.8, 1.3); for (let n = 0; n < 7; n++) seg(L, 218 + n * 9, 120 - n * 6, 220 + n * 9, PALE, 0.14, 0.7);
      glow(92, 184, 70 - 26 * d, 60 - 22 * d, GOLD, 0.6 - 0.28 * d); sage(92, 186 + 4 * d, 12.5, now, 1 - 0.4 * d);
    },

    rise({ s, now, p, B }) {
      const F = 192, go = B.p.pass ? 1 : 0, come = go ? 1 : ramp(s, 0.3, 2.4), up = go ? 1 : ramp(s, 2.6, 4.6), ps = p.pass; stage(now, F, FAR);
      // 三个人走过来：身旁叠着麻衣的、头上浮着礼帽的、拄着杖的，光都比他小。他从席上站起来；后来小步快走，从他们面前过去
      for (const [n, v] of [228, 294, 358].entries()) { const x = v + (1 - come) * 240, y = F - 12; if (n === 0) { folded(x - 21, F + 3, 10); light(x, y, 7.5, LAMP, 1); } else if (n === 1) { light(x, y, 8, KING, 1); mian(x, y - 14, 0.78, 1); } else { at(x + 11, F + 4, 0.14 + Math.sin(now * 3) * 0.05, () => seg(0, 0, 0, -38, BARK, 1, 2.4)); light(x, y, 7.5, LAMP, 0.85); } }
      mat(80, F + 14, 30); ring(80, F - 2, 12, GOLD, 0.3 * up * (1 - ps), 1);
      const [x, y] = along([[80, lerp(F - 2, F - 30, up)], [112, 244], [340, 244]], ps); if (ps > 0.1) { steps([[112, 254], [x - 8, 254]], 1, Math.max(2, Math.round((x - 112) / 6.5)), GOLD, 0.8); for (let n = 0; n < 3; n++) seg(x - 20, y - 6 + n * 6, x - 34, y - 6 + n * 6, GOLD, 0.7 * (1 - ramp(s, 4, 6)), 1.6); }
      glow(x, y, 60, 50, GOLD, 0.5); sage(x, y, 12.5, now);
    },

    high({ s, now }) {
      const F = 228, k = ramp(s, 0.4, 3.8), j = ramp(s, 4.8, 5.8), top = lerp(150, -150, k); sky(1); plane(F);
      // 他抬头看，那座金色的山越长越高，高出画面去；凿上去只冒出几点火星。原来在前面的那点金光，忽然到了他身后
      glow(262, 110, 150, 150, GOLD, 0.35); path([[160, F], [206, lerp(F, top, 0.5)], [240, top + 24], [262, top], [284, top + 30], [318, lerp(F, top, 0.45)], [372, F]]); g.closePath(); fill('#7a6334'); ink(GOLD, 1, 2); for (const [a, b, c, d] of [[0.42, 0.2, 0.3, 0.75], [0.5, 0.1, 0.48, 0.6], [0.62, 0.25, 0.72, 0.8], [0.36, 0.55, 0.28, 0.95]]) seg(lerp(160, 372, a), lerp(top, F, b), lerp(160, 372, c), lerp(top, F, d), GOLD, 0.35, 1); for (let n = 0; n < 7; n++) { const y = F - 14 - n * 30, w = 96 - n * 8; if (y > top + 30) { path([[262 - w, y], [262 - w * 0.5, y - 7], [262 - w * 0.1, y - 2], [262 + w * 0.4, y - 9], [262 + w, y - 1]]); ink('60,46,20', 0.8, 1.6); } }
      dash(() => seg(102, 200, 252, Math.max(top + 8, -30), LEAF, 0.85, 1.3), [4, 4]); if (s > 2) for (let n = 0; n < 4; n++) { const q = -0.6 - n * 0.5 + Math.sin(now * 3) * 0.2, r = 6 + 6 * Math.abs(Math.sin(now * 7 + n)); seg(190, 196, 190 + Math.cos(q) * r - 6, 196 + Math.sin(q) * r, SHELL, 0.9, 1.3); }
      line([[104, 206], [186, 197]], ramp(s, 1.6, 2.4), LEAF, 0.9, 2); yan(92, 208, 10.5);
      sage(150, 236, 8, now, 1 - j); dash(() => ring(150, 236, 12, GOLD, 0.6 * j, 1.2), [3, 3]); glow(34, 214, 40, 36, GOLD, 0.6 * j); sage(34, 214, 8, now, j);
    },

    climb({ s, now, p, B }) {
      const e = p.end, go = B.p.end ? 1 : 0, fan = go ? 1 : ramp(s, 0.3, 2.2), iy = lerp(go ? 5.2 : 0.2 + 5 * ramp(s, 0.8, 6.6), 7, e), pos = (i) => { const f = i - Math.floor(i); return [46 + 32 * i, 215 - 17 * i - Math.sin(Math.PI * f) * 7]; }; sky(1); hills(250, L, R, 0.7);
      // 一级一级的台阶：老师走在前面两级，一条金线牵着他；摊开的竹简让他看得宽，两边两条直的金线把他收住。到了最高一级，前面没有台阶了，那点金光高高地立在上面
      const S = [[30, 300], [30, 244]]; for (let n = 0; n < 8; n++) S.push([30 + 32 * n, 227 - 17 * n], [62 + 32 * n, 227 - 17 * n]); S.push([286, 300]); path(S); g.closePath(); fill('#1f2b4b'); ink(PALE, 0.9, 1.3); g.fillStyle = '#1f2b4b'; g.fillRect(L, 244, 30 - L, 100); seg(L, 244, 30, 244, PALE, 0.9, 1.3);
      for (const o of [-52, 4]) seg(24, 228 + o, 284, 90 + o, GOLD, 0.85 - 0.45 * e, 1.8);
      glow(90, 92, 90 * fan, 40 * fan, GOLD, 0.4 * fan); slips(24, 110, 22 + 110 * fan, 34, 1);
      const [yx, yy] = pos(iy), [tx, ty] = pos(iy + 1.8), sx = lerp(tx, 342, e), sy = lerp(ty, 38, e);
      line([[sx - 8, sy + 6], [yx + 8, yy - 6]], 1, GOLD, 0.8 * (1 - e), 1.5); if (e > 0.01) { dash(() => { for (let n = 0; n < 3; n++) seg(292 + n * 15, 100 - n * 15, 306 + n * 15, 100 - n * 15, PALE, 0.5 * e * (1 - n * 0.3), 1.2); seg(yx + 6, yy - 10, lerp(yx, 342, 0.42), lerp(yy, 38, 0.42), LEAF, 0.85 * e, 1.3); }, [4, 4]); seg(342, 52, 342, 98, GOLD, 0.9 * e, 3); glow(342, 60, 50 * e, 70 * e, GOLD, 0.6 * e); }
      glow(sx, sy, 44, 40, GOLD, 0.55); sage(sx, sy, 11 + 2 * e, now); yan(yx, yy, 10, 1 - 0.25 * e);
    },

    retain({ now, p }) {
      const F = 196, cp = p.caps, off = p.off, nr = p.near, ill = 0.5 + 0.25 * off + 0.25 * nr, far = 1 - 0.7 * nr; room(F, now);
      // 他病着，光很弱。子路让六个同学排成两列，头上各浮一顶粉色的礼帽。后来帽子都掉在地上，一条线直通到天上；最后学生们围到他身边
      if (off > 0.01) { seg(200, F - 38, 200, -300, GOLD, 0.85 * off * far, 1.8); rays(200, 46, 6, 15, 10, GOLD, off * far, now * 0.3); glow(200, 46, 30, 30, GOLD, 0.6 * off * far); }
      mat(200, F + 4, 50); glow(200, F - 20, 56 + 30 * nr, 46 + 24 * nr, GOLD, 0.5 * ill); sage(200, F - 20, 13, now, ill);
      const zx = lerp(326, 292, nr), zy = F - 12; wave(214, F - 20, zx - 14, zy, now, GOLD, 0.95, off * far, 3.4);
      const A = [[52, 236], [108, 250], [164, 240], [236, 240], [292, 250], [348, 236]], N = [[132, F], [150, F + 32], [184, F + 46], [216, F + 46], [250, F + 32], [268, F]];
      for (const [n, [ax, ay]] of A.entries()) { const x = lerp(ax, N[n][0], nr), y = lerp(ay, N[n][1], nr); if (n % 2 === 0) wave(zx - 10, zy + 8, ax, ay - 24, now + n, LAMP, 0.6 * cp * (1 - off), 1, 2.2); line([[x, y - 8], [lerp(x, 200, 0.7), lerp(y, F - 20, 0.7)]], nr, GOLD, 0.8, 1.4); ring(x, y, 12.5, PINK, cp * (1 - off), 1.5); person(x, y, 8, nr); at(ax + 15 * off, lerp(ay - 16, ay + 17, ease(off)), 0.7 * off, () => mian(0, 0, 0.72, off > 0.5 ? 3 : 2, cp * (1 - 0.35 * off))); }
      glow(zx, zy, 40, 36, LAMP, 0.3); light(zx, zy, 10.5, LAMP, 1);
    },

    jade({ s, now, p, B }) {
      const F = 188, w = p.wait, go = B.p.wait ? 1 : 0, a = go ? 1 : ramp(s, 0.3, 2.2); stage(now, F, FAR.slice(0, 3)); track([[L, 248], [R, 248]], 28);
      // 子贡（青）问：玉在匣子和路边的架子之间来回。孔子答了以后，匣子合上放在一边，玉立在路边的架子上亮着；路的那一头只有一个空圈，买玉的人还没来
      dim(1 - 0.5 * w, () => { g.beginPath(); g.rect(48, F + 2, 56, 26); fill(BROWN); ink(GOLD, 0.95, 1.2); g.beginPath(); g.rect(52, F + 5, 48, 7); fill('#0a0e1c'); at(48, F + 2, lerp(-1.15, 0, w), () => { g.beginPath(); g.rect(0, -6, 56, 6); fill(BROWN); ink(GOLD, 0.95, 1.2); }); });
      desk(292, F + 8, 18, 22); dash(() => ring(378, 232, 9.5, ORA, 0.8 * w, 1.6), [4, 3]);
      mat(150, F + 34, 26, TEAL); light(150, F + 12, 10, TEAL, 1); wave(162, F + 8, lerp(206, 244, w) - 14, F + 6, now, TEAL, 0.9, a * (1 - w), 3);
      const sx = lerp(206, 244, w); dim(1 - w, () => mat(206, F + 34, 30)); glow(sx, F + 8, 60, 50, GOLD, 0.5); sage(sx, F + 8, 12.5, now);
      const jx = lerp(176 + 106 * Math.sin(now * 0.9), 292, w), jy = lerp(F - 42 + Math.sin(now * 1.8) * 3, F + 8, w); if (w > 0.5) rays(292, F - 6, 24, 24 + 10 * w, 12, JADE, w, now * 0.2); gui(jx, jy, 30);
    },

    yi({ s, now, p, B }) {
      const F = 124, go = p.go, a = B.p.go ? 1 : ramp(s, 0.4, 2.8), x = lerp(222, 92, go), y = lerp(214, 204, go); sky(0.95); plane(F);
      // 右（西）：有树、有宫室、亮着灯的屋子；左（东）：几间矮屋，黑着。有人劝他；他走过去住下，那边的屋子一间间亮了
      for (const [q, z] of [[250, 1.1], [392, 1.3], [470, 1.3], [600, 1.5], [730, 1.3]]) tree(q, F + 8, z, now); hall(322, F + 8, 0.46, 0.9); for (const [q, t, z] of [[296, 170, 0.8], [368, 190, 0.95], [480, 180, 1], [600, 200, 1], [720, 176, 1]]) hut(q, t, z, 1);
      for (const [n, [q, t, z]] of [[40, 168, 0.7], [138, 162, 0.62], [-40, 196, 0.85], [-150, 170, 0.8], [-270, 190, 0.9], [-380, 172, 0.8]].entries()) hut(q, t, z, 0.03 + 0.95 * cl(go * 1.6 - n * 0.1));
      { const q = g.createLinearGradient(120, 0, 250, 0); q.addColorStop(0, `rgba(5,8,18,${0.5 * (1 - go)})`); q.addColorStop(1, 'rgba(5,8,18,0)'); g.fillStyle = q; g.fillRect(L, -400, 250 - L, 1000); }
      mat(304, 244, 22, PALE, 0.7); person(304, 228, 8.5); wave(292, 222, 238, 214, now, LAMP, 0.9 * (1 - go), a, 3.4);
      dash(() => line([[210, 212], [96, 204]], a * (1 - go), GOLD, 0.8, 1.5), [4, 5]); steps([[222, 224], [x + 12, y + 10]], go, 12, GOLD, 0.7); glow(x, y, 50 + 120 * go, 40 + 60 * go, GOLD, 0.6); sage(x, y, 12.5, now);
    },

    tune({ s, now }) {
      const F = 208, u = cl((s - 0.8) / 4.6) * 8, z = ramp(s, 5.6, 7.2); room(F, now);
      // 钟和磬乱放在地上；一件一件飞回架子：左边一架全是钟，右边一架全是磬，大小排好，然后一起响
      rack(34, 176, 78, F - 18); rack(224, 366, 78, F - 18); glow(105, 110, 90 * z, 50 * z, GOLD, 0.45 * z); glow(295, 106, 90 * z, 44 * z, GOLD, 0.45 * z);
      const P = [[300, F + 24, 1.25], [122, F + 40, -1.1], [350, F + 40, 0.9], [60, F + 30, 1.5], [178, F + 34, -0.8], [262, F + 46, 1.2], [96, F + 22, 0.6], [228, F + 24, -1.35]];
      for (const [n, [x0, y0, r0]] of P.entries()) { const bell = n % 2 === 0, m = n >> 1, t = ease(cl(u - n)), x = lerp(x0, bell ? 56 + m * 33 : 250 + m * 31, t), y = lerp(y0, 78, t) - Math.sin(Math.PI * t) * 34, lit = z * (0.6 + 0.4 * Math.sin(now * 3 + n)); at(x, y, lerp(r0, 0, t), () => (bell ? zhong(0, 0, 40 - m * 6, lit) : qing(0, 0, 14.5 - m * 1.7, lit))); }
      for (const x of [105, 295]) for (let n = 0; n < 3; n++) { const q = mod(now * 0.3 + n / 3, 1); g.beginPath(); g.arc(x, 112, 52 + q * 26, Math.PI * 1.15, Math.PI * 1.85); ink(GOLD, 0.7 * z * (1 - q), 1.3); }
      steps([[430, 262], [228, 250]], 1, 12, GOLD, 0.6); mat(200, 258, 34); glow(200, 236, 60 + 30 * z, 44, GOLD, 0.5); sage(200, 236, 12.5, now);
    },

    fourdo({ s, now }) {
      const F = 196, a = [0, 1, 2, 3].map((n) => ramp(s, 0.4 + n * 1.7, 2.1 + n * 1.7)), Y = F + 38; room(F, now); panes([100, 200, 300]);
      // 四格，每格下面那点金光都是他：事奉公卿（紫，头上浮着礼帽）；给父亲和兄长（橙）端饭；办丧事（橙色的空圈是去世的人，旁边叠着麻衣）；酒坛封着，杯子扣着
      block(64, F - 40, 24, F + 4); light(64, F - 54, 8.5, KING, 1); mian(64, F - 69, 0.72, 1); { const y = Y + 6 * a[0]; line([[42, y - 8], [58, F - 44]], a[0], GOLD, 0.9, 1.6); sage(36, y, 8.5, now); }
      mat(150, F - 4, 38, ORA); light(134, F - 24, 9.5, ORA, 1); light(168, F - 20, 7.5, ORA, 1); bowl(150, lerp(Y - 12, F + 2, a[1]), 7, 0.7, a[1], now); sage(150, Y + 4, 8.5, now);
      dash(() => ring(250, F - 26, 10, ORA, 1, 1.8), [4, 3]); folded(226, Y + 8, 10); { const y = Y + 2 + (0.5 + 0.5 * Math.sin(now * 2.4)) * 6 * a[2]; line([[250, y - 12], [250, F - 14]], a[2], GOLD, 0.9, 1.6); glow(250, y, 30, 26, GOLD, 0.4 * a[2]); sage(252, y, 8.5, now); }
      jar(336, F + 6, 46, 1); seg(326, F - 41, 346, F - 41, GOLD, a[3], 3.4); seg(328, F - 36, 344, F - 36, SHELL, a[3], 1.2); at(372, F + 6, Math.PI * a[3], () => bowl(0, a[3] > 0.5 ? 7 : 0, 6, 0)); ring(352, Y + 2, 14, GOLD, a[3], 1.4); sage(352, Y + 2, 8.5, now);
    },

    river({ now }) {
      const F = 150, d = 0.5 - 0.5 * Math.cos(now * 0.55); sky(1 - 0.6 * d); K.dawn(d * 0.75);
      // 河水不停地往右流，水面漂着的东西一去不回；天亮了又黑、黑了又亮
      if (d < 0.3) K.moon(318, 56, 1 - d / 0.3, F + 10); if (d > 0.42) { const a = cl((d - 0.42) / 0.4); glow(86, 62, 56, 56, '255,214,150', 0.7 * a); ell(86, 62, 13, 13); fill(`rgba(255,228,176,${a})`); }
      hills(F, L, R, 0.8); K.water(0, 6, 0.04, F + 6);
      for (let n = 0; n < 30; n++) { const [r1, r2] = RND[n + 80], y = F + 12 + r2 * 100, x = mod(r1 * 1240 + now * (34 + (y - F) * 0.5), 1240) + L; seg(x, y, x + 24, y + 1, LAMP, 0.45, 1); } for (let n = 0; n < 6; n++) { const [r1, r2, r3] = RND[n + 120], y = F + 24 + r2 * 64, x = mod(r1 * 1240 + now * (26 + (y - F) * 0.4), 1240) + L; ell(x, y, 4.6, 1.9, r3); fill('#3f7a5e'); ink(LEAF, 0.9, 0.7); }
      path([[L, 234], [70, 228], [152, 236], [198, 258], [216, 330], [L, 330]]); g.closePath(); fill(LAND); ink(PALE, 0.85, 1.4); for (let n = 0; n < 9; n++) { const x = 18 + n * 19; seg(x, 232 + (n % 3) * 2, x + 3, 222 + (n % 2) * 3, GREEN, 0.5, 1); }
      glow(112, 206, 70, 60, GOLD, 0.55); sage(112, 206, 13, now);
    },

    beauty({ s, now }) {
      const F = 186, k = ramp(s, 0.8, 4.8); stage(now, F, []);
      // 左：美德（金光），旁边的席子都空着；右：美色（粉光，花瓣绕着飞），大家全挤过去了
      block(84, F - 10, 30, F + 26, GOLD); glow(84, F - 34, 70, 60, GOLD, 0.7); rays(84, F - 34, 19, 27, 14, GOLD, 0.8, now * 0.15); light(84, F - 34, 12, GOLD, 1); for (const x of [30, 84, 138]) mat(x, 250, 17, PALE, 0.55);
      glow(318, F - 30, 84, 70, PINK, 0.65); light(318, F - 30, 12.5, PINK, 1); for (let n = 0; n < 11; n++) { const t = now * 0.6 + n * 1.7; ell(318 + Math.cos(t * 0.7 + n * 2) * (28 + (n % 3) * 9), F - 30 + Math.sin(t + n) * 20, 3.8, 1.9 * Math.abs(Math.sin(t * 2)) + 0.7, t); fill('#f6c6d8'); }
      for (let n = 0; n < 15; n++) { const [r1, r2, r3] = RND[n + 140], u = ease(cl(k * 1.5 - r3 * 0.5)), x0 = 110 + r1 * 180, y0 = 216 + r2 * 40, x = lerp(x0, 318 + (r1 - 0.5) * 140, u), y = lerp(y0, F + 8 + r2 * 56, u); seg(x0, y0, x, y, LAMP, 0.16 * u, 1); light(x, y, 6.5, LAMP, 1); }
    },

    mound({ s, now }) {
      const F = 222, st = ramp(s, 3.2, 5), t = Math.abs(mod(s * 0.62, 2) - 1), P = [[366, F - 10], [338, 188], [296, 142], [250, 92]], [x, y] = along(P, (1 - st) * (1 - t)); stage(now, F, SIDE);
      // 土山只差顶上最后一筐（虚线）；那一筐土放在山脚，他坐在旁边不动了
      path([[62, F], [112, 176], [150, 132], [186, 96], [196, 84], [234, 84], [250, 100], [292, 150], [330, 196], [360, F]]); g.closePath(); fill(EARTH); ink('200,160,110', 0.95, 1.5); for (let n = 0; n < 46; n++) { const [r1, r2] = RND[n + 180], q = 92 + r2 * 122, w = (q - 70) * 1.02, cx = 214 - w + r1 * w * 2; g.beginPath(); g.arc(cx, q, 7, Math.PI * 1.15, Math.PI * 1.85); ink('200,160,110', 0.35, 0.9); }
      dash(() => { path([[196, 84], [215, 60], [234, 84]]); ink(GOLD, 0.95, 1.6); }, [4, 3]); glow(215, 74, 30, 22, GOLD, 0.35 + 0.25 * Math.sin(now * 2));
      steps([[366, F], [338, 198], [296, 152], [254, 102]], 1, 13, SHELL, 0.45);
      if (st < 0.98) basket(x - 12, y + 8, 7, 1); else basket(334, F + 14, 9, 1); light(x, y - (1 - st) * Math.abs(Math.sin(now * 4)) * 2, 9.5, LAMP, 1); if (st > 0.98) mat(366, F + 6, 18, PALE, 0.7);
    },

    flat({ s, now }) {
      const F = 214, grow = 1 + 2.6 * ease(cl(s / 8)), t = mod(now * 0.36, 2), u = t < 1 ? t : 2 - t, x = lerp(330, 214, ease(u)), y = lerp(F + 10, F + 2, u) - Math.abs(Math.sin(now * 5)) * 2; stage(now, F, SIDE);
      // 平地上才有第一筐土那么一小堆；他一筐一筐往返，脚印一直连着，土堆一点点长
      dash(() => { path([[52, F], [200, 62], [348, F]]); ink(PALE, 0.28, 1.2); }, [3, 8]);
      ell(348, F + 18, 26, 7); fill('#070b18'); ink('200,160,110', 0.8, 1); for (const q of [-18, 0, 16]) { g.beginPath(); g.arc(348 + q, F + 12, 6, Math.PI, TAU); fill(EARTH); }
      g.beginPath(); g.moveTo(200 - 13 * grow, F + 2); g.quadraticCurveTo(200, F + 2 - 16 * grow, 200 + 13 * grow, F + 2); g.closePath(); fill(EARTH); ink('200,160,110', 0.95, 1.4); glow(200, F - 4 * grow, 30 * grow, 18 * grow, GOLD, 0.3);
      steps([[332, F + 22], [218, F + 14]], 1, 11, GOLD, 0.7); basket(x - 12, y + 8, 7, t < 1 ? 1 : 0); glow(x, y, 40, 36, LAMP, 0.35); light(x, y, 9.5, LAMP, 1);
    },

    tireless({ s, now }) {
      const F = 198, X = [150, 204, 258, 312, 366], on = ramp(s, 0.2, 1.4), z = ramp(s, 4.6, 6.4); room(F, now);
      // 他讲着，别的学生一个个往下沉、暗下去；只有颜回（青绿）一直坐得直直的，话都到了他那里
      block(64, F - 22, 40, F + 8, GOLD); mat(64, F - 22, 30); glow(64, F - 46, 60, 50, GOLD, 0.5); sage(64, F - 46, 13, now);
      for (const [n, x] of X.entries()) { const me = n === 2, tired = me ? 0 : ramp(s, 1.2 + (n > 2 ? n - 1 : n) * 0.9, 2.8 + (n > 2 ? n - 1 : n) * 0.9), y0 = F + 28 + (n % 2) * 14, y = y0 + 9 * tired; mat(x, y0 + 14, 18, PALE, 0.7); wave(84, F - 42, x - 8, y0 - 10, now + n, GOLD, 0.9 * (1 - 0.85 * tired), on, 3);
        if (me) { glow(x, y, 50 + 30 * z, 44 + 24 * z, GOLD, 0.5 * z); yan(x, y, 9.5); ring(x, y, 15.5, GOLD, z, 1.6); } else { light(x, y, 8, tired > 0.5 ? COLD : LAMP, 1 - 0.5 * tired); for (const q of [-5, 0, 5]) seg(x + q, y - 17, x + q * 1.3, y - 11 + Math.sin(now * 2 + q) * 1.4, COLD, 0.8 * tired, 1.2); } }
    },

    onward({ s, now }) {
      const Y = 208, k = ease(cl(s / 6.2)), end = ramp(s, 6.2, 7.8), x = lerp(44, 322, k); sky(1); plane(118); for (const [q, z] of ROW) tree(q, 128, z, now); track([[L, Y], [R, Y]], 40);
      // 颜回（青绿）的脚印一步接一步，从来没有断过；走到最后，只剩一个空圈。孔子在后面看着
      steps([[-90, Y + 6], [x - 10, Y + 6]], 1, Math.max(2, Math.round((x + 90) / 13)), LEAF, 0.85);
      dim(1 - end, () => { glow(x, Y - 12, 50, 44, LEAF, 0.55); light(x, Y - 12 - Math.abs(Math.sin(now * 4)) * 2, 10, LEAF, 1); }); ring(322, Y - 12, 10.5, LEAF, end, 2);
      dash(() => seg(66, 244, x - 14, Y - 8, GOLD, 0.5, 1.1), [3, 5]); glow(52, 248, 56 - 14 * end, 46 - 10 * end, GOLD, 0.5); sage(52, 248, 11.5, now, 1 - 0.25 * end);
    },

    sprout({ s, now }) {
      const F = 146, a = ramp(s, 0.3, 1.6), b = ramp(s, 1.6, 3.8), c = ramp(s, 3.8, 5.2), d = ramp(s, 5.2, 7), Y = 250; sky(1); K.dawn(0.3); plane(F);
      // 远处一垄垄都结了穗。近处三株：左边只有苗，一直没有长；中间抽了穗，穗是空的、直直立着；右边结了实，穗沉沉地垂下来
      for (let r = 0; r < 3; r++) { seg(L, 170 + r * 16, R, 170 + r * 16, '90,76,56', 0.5, 1); for (let x = L + 8 + r * 7; x < R; x += 22) { const h = (10 + r * 4) * (0.3 * a + 0.7 * b), y = 170 + r * 16; seg(x, y, x + 1, y - h, GREEN, 0.75, 1.2); if (d > 0.1) { ell(x + 2.5, y - h - 1, 1.8, 3 * d, 0.5); fill('#ffe2a0'); } } }
      for (const x of [84, 200, 316]) { ell(x, Y + 2, 30, 5); fill('#2a2418'); }
      for (const [q, len] of [[-0.55, 24], [0.1, 30], [0.6, 22]]) { g.beginPath(); g.moveTo(84, Y); g.quadraticCurveTo(84 + q * 12, Y - len * a * 0.6, 84 + q * len * a, Y - len * a); ink(GREEN, 0.95, 2.2); }
      stalk(200, Y, 24 * a + 118 * b, c, 0, now); stalk(316, Y, 24 * a + 118 * b, c, d, now); glow(336, 110, 40 * d, 40 * d, GOLD, 0.45 * d);
    },

    young({ s, now }) {
      const Y = (x) => 228 - (x - 40) * 0.2, k = ease(cl((s - 0.4) / 6)); sky(1); hills(184, L, R, 0.8); path([[L, Y(L)], [R, Y(R)], [R, 600], [L, 600]]); g.closePath(); fill('#18233f'); seg(L, Y(L), R, Y(R), PALE, 0.9, 1.6); for (let n = 1; n < 6; n++) seg(L, Y(L) + n * n * 4, R, Y(R) + n * n * 4, PALE, 0.13, 0.7);
      // 现在的人站在坡上；后面上来的年轻人起初很小，越走越大、越亮，赶到了他们前面
      for (const x of [196, 244, 292, 340]) light(x, Y(x) - 12, 9, LAMP, 1);
      for (let n = 0; n < 4; n++) { const x = lerp(-40 + n * 26, 222 + n * 48, k), y = Y(x) + 14, r = lerp(4, 11.5, k); steps([[-60 + n * 26, Y(-60) + 26], [x - 8, y + 10]], 1, Math.max(2, Math.round((x + 60) / 16)), GOLD, 0.5); glow(x, y, r * 5, r * 4.4, GOLD, 0.6 * k); person(x, y - Math.abs(Math.sin(now * 4 + n)) * 2, r, 0.25 + 0.6 * k); }
    },

    late({ s, now }) {
      const Y = 212, k = ease(cl((s - 0.4) / 6)), x = lerp(16, 312, k), z = ramp(s, 5.8, 7.4); sky(0.9); plane(118); for (const [q, t, w] of [[60, 150, 0.6], [170, 146, 0.55], [300, 150, 0.6], [-80, 152, 0.7], [470, 150, 0.7], [620, 154, 0.7]]) hut(q, t, w, 1); track([[L, Y], [R, Y]], 38);
      // 路边一块石头是十年。他走过了第四块，快到第五块，光还是那么小、那么暗，头上什么也没有
      for (const [n, q] of [60, 130, 200, 270, 340].entries()) stone(q, Y - 20, 11 + (n % 2) * 3, x > q ? COLD : PALE);
      steps([[-40, Y + 8], [x - 8, Y + 8]], 1, Math.max(2, Math.round((x + 40) / 15)), COLD, 0.55); light(x, Y - 4, 6.5, COLD, 0.72); blank(x, Y - 10, 17, z);
    },

    heed({ now, p }) {
      const F = 204, hear = cl(p.hear * 2), fix = cl(p.fix * 2 - 1), glad = cl(p.glad * 2), dr = cl(p.draw * 2 - 1), fail = p.fail, ok = 1 - fail; room(F, now);
      // 左：一句直话到了他那里，红色的折线（错误）拉直成金线；右：好听话是一团线，把线抽出来，才露出里面的金。最后两个人一个只点头、一个只高兴，折线还在、线团没动，上面的话收回去了
      block(200, 108, 36, F + 4, GOLD); mat(200, 108, 28); glow(200, 84, 60, 50, GOLD, 0.5 * (1 - 0.5 * fail)); sage(200, 84, 13, now, 1 - 0.45 * fail);
      line([[186, 92], [104, 208]], hear * ok, GOLD, 0.95, 2.4); wave(214, 92, 288, 206, now, PINK, 0.95 * ok, glad, 5);
      mat(92, 246, 30, PALE); zig(24, 226, 54, fix); glow(92, 222, 46, 40, GOLD, 0.5 * fix); person(92, 222 + Math.sin(now * 5) * 3 * Math.max(fail, hear * (1 - fix) * 0.6), 11, fix);
      mat(296, 246, 30, PALE); glow(296, 222, 46, 40, GOLD, 0.5 * dr); person(296, 222 - Math.abs(Math.sin(now * 4)) * 5 * glad * (1 - 0.7 * dr), 11, dr);
      { const r = 1 - 0.6 * dr; for (let m = 0; m < 6; m++) { ell(350, 232, 14 * r, 7.5 * r, m * 0.53); ink(PINK, 0.95, 1.2); } line([[350, 226], [366, 196], [372, 150]], dr, PINK, 0.95, 1.6); glow(350, 232, 22 * dr, 20 * dr, GOLD, 0.7 * dr); light(350, 232, 4.5, GOLD, dr); }
    },

    maxims({ s, now }) {
      const F = 200, a = [0, 1, 2].map((n) => ramp(s, 0.4 + n * 2.2, 2.6 + n * 2.2)), Y = F + 34; room(F, now); panes([133, 267]);
      // 尽心守信：两半木契的齿对得上，合成一块；交朋友：线连到亮的那一个，不连暗的那一个；有了错：红折线拉直成金线
      { const o = lerp(20, 0, a[0]), t = F - 86; glow(66, t + 30, 50 * a[0], 50 * a[0], GOLD, 0.55 * a[0]); for (const e of [-1, 1]) { const x = 66 + e * o; path([[x + e * 24, t], [x, t], ...[6, -6, 6, -6].flatMap((w, n) => [[x + w, t + 8 + n * 13], [x, t + 14 + n * 13]]), [x + e * 24, t + 60]]); g.closePath(); fill('#6a4c30'); ink(GOLD, 1, 1.5); } for (const e of [-1, 1]) person(66 + e * 24, Y, 8.5, a[0]); line([[52, Y], [80, Y]], a[0], GOLD, 1, 2); }
      { light(168, F - 40, 8, COLD, 0.6); glow(232, F - 40, 40, 36, GOLD, 0.6); person(232, F - 40, 9.5, 0.85); dash(() => line([[194, Y - 12], [174, F - 30]], 1 - a[1], COLD, 0.8, 1.3), [3, 4]); line([[204, Y - 12], [228, F - 28]], a[1], GOLD, 1, 2.2); person(200, Y, 9.5, 0.7 * a[1]); }
      { zig(300, F - 30, 68, a[2]); glow(334, Y - 4, 46 * a[2], 40 * a[2], GOLD, 0.5 * a[2]); person(334, Y - 4, 10, a[2]); }
    },

    will({ s, now }) {
      const F = 112, k = ramp(s, 0.8, 3.4), t = ramp(s, 3.8, 6.2); sky(0.9); plane(F); seg(222, 120, 222, 270, PALE, 0.25, 1);
      // 左：一支大军，主帅被一根红绳拉走，位子空了，旗子歪了；右：一个普通人，红绳从四面拉他，他身上那道直直向上的金线一点没动
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const x = 20 + c * 25 + r * 6 + Math.sin(now * 6 + r * 2 + c) * 1.6 * k, y = 168 + r * 21; ge(x + 6, y + 8, 22, 0.1 + Math.sin(now * 5 + r + c) * 0.12 * k, PALE, 0.8); light(x, y, 4.6, LAMP, 0.95); }
      at(196, 214, 0.55 * ease(k), () => { seg(0, 0, 0, -58, BARK, 1, 2.6); { const q = Math.sin(now * 3) * 2; path([[0, -57], [16, -52 + q], [34, -46 - q], [16, -44 + q], [0, -39]]); g.closePath(); fill('#46547c'); ink(LAMP, 0.95, 1.3); } });
      dash(() => ring(168, 196, 10, LAMP, k, 1.6), [4, 3]); { const x = lerp(168, 204, k), y = lerp(196, -40, ease(k)); seg(x, y - 8, 214, -80, RED, cl(k * 5), 1.8); light(x, y, 9.5, LAMP, 1); }
      const X = 316, Y = 212; glow(X, 90, 26, 160, GOLD, 0.4); seg(X, Y - 8, X, -300, GOLD, 0.95, 2.6); for (const [n, [x, y]] of [[410, 110], [420, 268], [236, 128], [240, 274]].entries()) { const j = Math.sin(now * 9 + n * 2) * 2.4 * t; seg(X + (x - X) * 0.06, Y + (y - Y) * 0.06, lerp(X, x, t) + j, lerp(Y, y, t) + j, RED, cl(t * 4), 1.8); } glow(X, Y, 50, 44, GOLD, 0.55); person(X, Y, 11, 0.8);
    },

    gown({ s, now }) {
      const F = 200, a = ramp(s, 0.4, 2.4), k = ramp(s, 3, 5.6), T = F - 84; stage(now, F, FAR);
      // 每个人的衣服挂在身旁的横杆上：左边是子路的破袍子，补丁摞补丁，乱麻从破口里露出来；右边两件是皮衣。三点光一样高，子路的一点也没有矮下去
      bar(22, 86, T, F); path([[30, T], [78, T], [83, F - 18], [76, F - 22], [69, F - 15], [60, F - 21], [50, F - 14], [41, F - 20], [26, F - 16]]); g.closePath(); fill('#4a4a50'); ink(COLD, 1, 1.5); for (const [x, y, w, h] of [[34, T + 10, 18, 15], [56, T + 34, 17, 14], [40, T + 44, 13, 16]]) { g.beginPath(); g.rect(x, y, w, h); fill('#6a5a40'); dash(() => ink(SHELL, 0.95, 1.1), [2.4, 2.4]); } for (const [x, y] of [[64, T + 16], [36, T + 32], [68, T + 54]]) { ell(x, y, 4.5, 2.6); fill('#141d38'); for (let n = -2; n <= 2; n++) seg(x + n * 1.8, y, x + n * 3 + (n % 2), y + 7 + Math.abs(n) * 1.5, SHELL, 0.95, 0.9); }
      for (const [n, x0] of [156, 284].entries()) { const c = n ? '#6a5a4c' : '#8a5a30', l = n ? '214,200,180' : '244,190,120'; bar(x0, x0 + 66, T, F); glow(x0 + 33, T + 34, 50 * a, 50 * a, GOLD, 0.35 * a); path([[x0 + 7, T], [x0 + 59, T], [x0 + 65, F - 16], [x0 + 1, F - 16]]); g.closePath(); fill(c); ink(l, 1, 1.5); for (let q = 0; q < 8; q++) { g.beginPath(); g.arc(x0 + 5 + q * 8, F - 16, 4.4, 0, Math.PI); ink(l, 1, 1.3); } for (let r = 0; r < 6; r++) for (let q = 0; q < 7; q++) { const x = x0 + 10 + q * 7.6 + (r % 2) * 3.6, y = T + 12 + r * 9.6; seg(x, y, x + 1.6, y + 4.6, l, 0.55, 0.9); } for (let q = 0; q < 7; q++) { ell(x0 + 12 + q * 7, T + 3, 4.6, 3.6); fill(n ? '#9a8a78' : '#c08a50'); ink(l, 0.9, 0.8); } }
      light(254, F - 16, 10, KING, 1); light(378, F - 16, 10, KING, 1); seg(100, F - 16, 392, F - 16, PALE, 0.22 * k, 0.8);
      glow(120, F - 16, 50 + 24 * k, 44 + 20 * k, LAMP, 0.4 + 0.2 * k); light(120, F - 16, 10.5, LAMP, 1); ring(120, F - 16, 17, GOLD, k, 1.8);
    },

    chant({ s, now, p, B }) {
      const Y = 212, m = p.more, a = B.p.more ? 1 : ramp(s, 0.4, 2.8), t = now * 1.1; sky(1); plane(118); for (const [q, z] of ROW) tree(q, 128, z, now); track([[L, Y], [R, Y]], 42);
      // 子路绕着一个地方转圈，嘴里的两句诗也一圈一圈绕着他。孔子指给他看：路还远远地往前去，前面一个脚印也没有
      { const O = (q, r = 0) => [108 + Math.cos(q) * (64 + r), Y - 40 + Math.sin(q) * (31 + r * 0.5)]; track(Array.from({ length: 49 }, (_, n) => O((n / 48) * TAU)), 10, 0.8); for (let n = 0; n < 22; n++) { const [x, y] = O((n / 22) * TAU, n % 2 ? 2 : -2); ell(x, y, 2.2, 1.4); fill(`rgba(${LAMP},0.75)`); }
        path(Array.from({ length: 44 }, (_, n) => O(t - 0.22 - n * 0.045, Math.sin(n * 0.8 - now * 4) * 3.4 - 13))); ink(LAMP, 0.85 * a, 1.6); const [zx, zy] = O(t); glow(zx, zy - 8, 40, 36, LAMP, 0.35); light(zx, zy - 8, 10.5, LAMP, 1); }
      glow(392, Y - 10, 60 + 50 * m, 36 + 14 * m, GOLD, 0.25 + 0.55 * m); { const P = [[232, Y - 12], [396, Y - 12]]; line(P, m, GOLD, 1, 2.4); flow(P, now, m, GOLD, 3, 2.6); if (m > 0.9) { path([[386, Y - 19], [398, Y - 12], [386, Y - 5]]); ink(GOLD, 1, 2.2); } }
      glow(214, Y - 12, 50, 44, GOLD, 0.5); sage(214, Y - 12, 12.5, now);
    },

    pine({ s, now }) {
      const F = 214, c = ramp(s, 0.6, 4.4), leaf = 1 - ramp(s, 1.4, 5); sky(0.85); hills(F - 6, L, R, 0.85); ground(F); g.fillStyle = `rgba(226,236,250,${0.2 * c})`; g.fillRect(L, F, R - L, 400);
      // 天冷了，下雪；别的树叶子一片片落光，只剩枝子；中间的松树和柏树还是绿的，顶着雪
      for (const [n, [x, k]] of [[48, 1.9], [122, 1.5], [338, 1.7], [-60, 1.8], [-180, 2], [-310, 1.7], [452, 1.9], [570, 1.7], [700, 2]].entries()) { leafy(x, F + 3, k, leaf, now, n); for (let m = 0; m < 5; m++) { const [r1, r2] = RND[n * 5 + m + 240], u = mod(now * (0.16 + r2 * 0.1) + r1, 1), on = Math.sin(Math.PI * cl(c * 1.4)) ; ell(x + (r1 - 0.5) * 60 * k * 0.6 + Math.sin(u * 9 + m) * 8, F - 50 * k + u * 52 * k, 4, 2.4, u * 7); fill(`rgba(206,150,70,${on * (1 - u) * 0.9})`); } }
      pine(200, F + 3, 150, c); cypress(274, F + 3, 132, c); glow(236, 130, 110 * c, 90 * c, LEAF, 0.22 * c);
      for (let n = 0; n < 60; n++) { const [r1, r2, r3] = RND[n + 300], y = mod(r2 * 330 + now * (20 + r3 * 16), 330) - 50; ell(L + r1 * (R - L) + Math.sin(now + n) * 5, y, 1.4, 1.4); fill(`rgba(240,246,255,${0.85 * c})`); }
    },

    threemen({ s, now }) {
      const F = 206, a = [0, 1, 2].map((n) => ramp(s, 0.4 + n * 2.1, 2.8 + n * 2.1)); room(F, now); panes([133, 267]);
      // 有智慧的人：岔路绕来绕去，他走的是直的那一条；有仁德的人：头上压着乌云，他的光还是暖的；勇敢的人：戈指着他，他往前走
      dash(() => { for (const [c, e] of [[[20, 214], [14, 150]], [[112, 206], [120, 136]], [[30, 150], [104, 96]], [[108, 150], [24, 92]]]) { path(bez(66, 236, c[0], c[1], e[0], e[1], 16)); ink(COLD, 0.75, 1.4); seg(e[0] - 4, e[1] - 4, e[0] + 4, e[1] + 4, COLD, 0.8, 1.4); seg(e[0] - 4, e[1] + 4, e[0] + 4, e[1] - 4, COLD, 0.8, 1.4); } }, [4, 4]); line([[66, 240], [66, 74]], a[0], GOLD, 1, 2.4); glow(66, 66, 26, 26, GOLD, 0.7); light(66, 66, 5.5, GOLD, 1); { const y = lerp(230, 112, a[0]); glow(66, y, 40, 36, GOLD, 0.5); person(66, y, 9.5, 0.8); }
      { for (const [x, y, w] of [[176, 96, 26], [206, 88, 32], [230, 100, 24]]) { ell(x + Math.sin(now * 0.5) * 2, y, w, w * 0.56); fill('#0a1124'); ink(PALE, 0.7, 1); } for (let n = 0; n < 12; n++) { const x = 162 + n * 7, u = mod(now * 0.9 + n * 0.37, 1), y = 112 + u * 66; if (y < 206 - 40 * a[1] - 8 || Math.abs(x - 200) > 36) seg(x, y, x - 2, y + 7, COLD, 0.7 * (1 - u), 1.1); } g.beginPath(); g.arc(200, 206, 38, Math.PI, TAU); ink(GOLD, a[1], 2); glow(200, 206, 30 + 30 * a[1], 28 + 24 * a[1], GOLD, 0.7); person(200, 206, 10, 0.5 + 0.5 * a[1]); }
      { const x = lerp(292, 322, a[2]); for (const [n, d] of [-34, 0, 34].entries()) { const q = 362 + Math.abs(d) * 0.4 + Math.sin(now * 6 + n) * 1.6; seg(q, 200 + d, 430, 200 + d * 1.5, RED, 1, 2.2); path([[q - 12, 200 + d], [q + 3, 194 + d], [q, 200 + d], [q + 3, 206 + d]]); g.closePath(); fill('#6a3440'); ink(RED, 1, 1.4); } steps([[282, 214], [x - 6, 214]], 1, 5, GOLD, 0.8); glow(x, 200, 44, 40, GOLD, 0.55); person(x, 200, 10, 0.5 + 0.5 * a[2]); }
    },

    together({ s, now }) {
      const u = cl((s - 0.6) / 5.6) * 3, T = (i) => 218 - 36 * i, at4 = ramp(s, 6, 7.4); sky(1); hills(150, L, R, 0.8); g.fillStyle = LAND; g.fillRect(L, 254, R - L, 300);
      // 四级台阶：竹简（学习）、金色的路面（正道）、立着的金柱（站稳）、秤（变通）。四个人一起出发，每上一级留下一个，最后只有一个到了秤那里
      for (let n = 0; n < 4; n++) block(64 + n * 92, T(n), 46, 300, n === 3 && at4 > 0.5 ? GOLD : PALE); g.fillStyle = '#1a2544'; g.fillRect(L, T(0), 18 - L, 300); seg(L, T(0), 18, T(0), PALE, 0.85, 1.2); g.fillRect(386, T(3), R - 386, 300); seg(386, T(3), R, T(3), PALE, 0.85, 1.2);
      slips(20, T(0), 22, 20, 1); seg(112, T(1), 200, T(1), GOLD, 1, 3.4); glow(156, T(1), 50, 10, GOLD, 0.5); seg(214, T(2), 214, T(2) - 36, GOLD, 1, 3.4); seg(207, T(2), 221, T(2), GOLD, 1, 3); glow(326, T(3) - 30, 44 * at4, 40 * at4, GOLD, 0.5 * at4); scale(326, T(3), 1, Math.sin(now * 1.3) * 0.13);
      const P = (i, o) => { const f = i - Math.floor(i); return [60 + 92 * i + o, T(i) - 11 - Math.sin(Math.PI * f) * 16]; };
      for (const [j, o] of [[0, -6], [1, 4], [2, 20]]) person(...P(Math.min(u, j), o), 8.5); { const [x, y] = P(u, 34 - 8 * cl(u - 2)); glow(x, y, 44, 40, GOLD, 0.55); person(x, y, 10, 0.85); }
    },

    far({ s, now, p, B }) {
      const F = 120, op = p.open, a = B.p.open ? 1 : ramp(s, 0.8, 3.2), C = Array.from({ length: 41 }, (_, n) => { const u = n / 40; return [lerp(150, 318, u) + Math.sin(u * 7) * 20 * (1 - u), lerp(240, 162, u ** 0.8)]; }); sky(1); plane(F);
      // 唐棣树的花翻来翻去；树下的人望着远处那间屋，念头伸出去一截又缩回来。后来整条路亮了：路是通的，上面一个脚印也没有，他还坐在树下
      hut(330, 160, 0.66, 1); light(304, 152, 4, ORA, 1); track(C, 9, 0.45 + 0.55 * op); line(C, op, GOLD, 0.95, 2.2); flow(C, now, op, GOLD, 3, 2.2); glow(326, 156, 40 * op, 30 * op, GOLD, 0.5 * op);
      seg(64, 244, 70, 150, BARK, 1, 6); for (const [x0, y0, x1, y1, w] of [[68, 190, 24, 132, 3.4], [69, 170, 120, 112, 3.4], [70, 152, 66, 84, 3], [46, 160, 12, 172, 2], [96, 140, 138, 150, 2]]) seg(x0, y0, x1, y1, BARK, 1, w);
      for (let n = 0; n < 30; n++) { const [r1, r2, r3] = RND[n + 20], q = r1 * TAU, d = Math.sqrt(r2), x = 72 + Math.cos(q) * d * 66, y = 124 + Math.sin(q) * d * 44, f = Math.cos(now * 1.7 + n * 1.3); ell(x + Math.sin(now * 1.2 + n) * 2, y, 6, 1 + 5 * Math.abs(f), r3 * 3); fill(f > 0 ? '#f6dbe6' : '#c98aa6'); ink(PINK, 0.8, 0.7); }
      for (let n = 0; n < 4; n++) { const u = mod(now * 0.14 + n / 4, 1); ell(40 + n * 26 + Math.sin(u * 8 + n) * 10, 150 + u * 90, 3, 1.6, u * 9); fill(`rgba(246,219,230,${1 - u})`); }
      mat(122, 246, 24, PALE, 0.7); light(122, 228, 10, LAMP, 1); { const r = 0.26 + 0.1 * Math.sin(now * 1.4); dash(() => line(C.map(([x, y]) => [x, y - 14]), r * a * (1 - op), LAMP, 0.9, 1.4), [3, 4]); }
      dim(op, () => { glow(214, 254, 40, 30, GOLD, 0.5); sage(214, 254, 10.5, now); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
