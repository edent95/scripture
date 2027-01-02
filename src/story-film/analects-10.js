// 《论语》第十篇的画面：十八段，几乎没有道理，记的都是孔子平时的样子：在家乡、在朝廷、穿什么、吃什么、怎么坐车、怎么待朋友。只画话里写到的东西，不加人、不加事。
// 谁是哪种光见 analects-kit.js：孔子 = 金；乡亲、同事、朋友和一般人 = 蓝白，子路 = 稍大的蓝白；国君 = 紫，头上浮着窄金圈；上大夫、季康子、官员 = 紫，礼帽浮在上方；外国来的宾客 = 暖白；去世的人只剩一圈（祖先橙，朋友蓝白）。
// 光点身上不穿东西：衣服都挂在横杆上或平铺着，礼帽浮在光的上方。「拜」= 光低下去，地上一道金线。国君给的东西，上面浮一个小金圈。屋子朝南的两幕（傩、生病）右边是东。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp } from './kit.js';
import { BROWN, KING, LAND, LEAF, ORA, RED, RND, WALL, mod, props } from './analects-kit.js';

const B = (at, set, dur = 7.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  B('在家乡，和乡亲们', 'village', 8), B('说话却明白流畅', 'court', 8),
  B('国君还没到', 'rank', 8), B('举止却仍然不失分寸', 'rank', 7.5, { lord: 1 }),
  B('国君召他去接待', 'guest', 7.5, { ph: 0 }), B('向左边的人拱手', 'guest', 8, { ph: 1 }), B('宾客走了以后', 'guest', 8, { ph: 2 }),
  B('不踩门槛', 'gate', 8), B('哪怕座位空着', 'hallup', 7.5, { ph: 0 }), B('走上堂去', 'hallup', 7.5, { ph: 1 }), B('走下一级台阶', 'hallup', 8.5, { ph: 2 }),
  B('好像拿不动似的', 'jade', 8.5), B('献礼物的时候', 'jade', 7.5, { gift: 1 }),
  B('深青带红', 'trim', 8), B('葛布单衣穿在外面', 'summer', 7.5), B('黑色的罩衣配', 'winter', 8.5), B('右边的袖子做得短', 'homewear', 8.5), B('什么饰物都可以佩戴', 'sash', 8.5), B('去吊丧', 'mourn', 8.5),
  B('干净浴衣', 'fast', 8.5),
  B('米不嫌舂得精', 'fine', 7.5), B('气味难闻的不吃', 'refuse', 8.5), B('只有酒不限量', 'measure', 8), B('从街上买来的', 'market', 8), B('不留过夜', 'offering', 8.5), B('吃饭的时候不交谈', 'quiet', 7.5), B('粗饭、菜汤、瓜果', 'taste', 8),
  B('摆得不端正', 'askew', 7.5),
  B('拄拐杖的老人', 'feast', 8), B('驱赶疫鬼', 'nuo', 8),
  B('拜两次', 'regards', 8), B('季康子送药', 'medicine', 8),
  B('马棚失火了', 'fire', 6.5), B('没有问马', 'fire', 8, { ask: 1 }),
  B('国君赐给熟食', 'gifts', 8.5), B('陪国君吃饭', 'dine', 8), B('头朝东躺着', 'sick', 8), B('不等车马驾好', 'summon', 8),
  B('每件事都要问', 'temple', 8),
  B('没有亲人来料理后事', 'funeral', 8), B('即使是车和马', 'presents', 8),
  B('平时在家不摆出', 'athome', 7.5), B('即使是常见面的熟人', 'meet', 8), B('手扶车前的横木', 'crossbar', 8), B('丰盛的菜肴', 'banquet', 7.5), B('急雷、大风', 'storm', 7.5),
  B('先站端正', 'mount', 7.5), B('不回头张望', 'mount', 7.5, { ride: 1 }),
  B('盘旋了一阵', 'ridge', 8, { ph: 0 }), B('山梁上的这些母野鸡', 'ridge', 7.5, { ph: 1 }), B('拱了拱手', 'ridge', 8, { ph: 2 }),
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, {}])), rank: { lord: 0 }, jade: { gift: 0 }, fire: { ask: 0 }, mount: { ride: 0 } };
const COLD = '132,146,176', SHELL = '236,226,196', DARK = '34,45,82', BARK = '170,150,130', JADE = '190,240,214', CHAO = '#2a2440', FOX = '#c2702c', FOXL = '252,196,124', MEAT = '#b8584a', MEATL = '255,170,150';

const sets = (K) => {
  const { g, at, bale, ell, fill, hills, horse, ink, jar, light, path, ring, seg, sky, spokes } = K;
  const { glow, dim, ground, bez, part, along, sage, tree, hut, home, hall, mat, desk, bowl, lamp, cart } = props(K);
  const person = (x, y, r, k = 0, a = 1, c = LAMP) => { light(x, y, r, c, a); if (k > 0.01 && a > 0.5) light(x, y, r, GOLD, cl(k)); };
  const FAR = [[-70, 1.6], [-200, 1.9], [-340, 1.5], [480, 1.6], [610, 1.9], [740, 1.5]], SIDE = [[-200, 1.9], [-340, 1.5], [610, 1.9], [740, 1.5]], ROW = [[-60, 1.2], [-190, 1.5], [-330, 1.2], [470, 1.2], [600, 1.5], [740, 1.2]];
  const stage = (now, F, trees = FAR, clear = 0.95) => { sky(clear); hills(F - 6, L, R, 0.85); ground(F); for (const [x, k] of trees) tree(x, F + 3, k, now); };
  const plane = (H) => { hills(H, L, R, 0.9); g.fillStyle = LAND; g.fillRect(L, H, R - L, 600); seg(L, H, R, H, PALE, 0.6, 1); for (let n = 1; n < 10; n++) seg(L, H + n * n * 2.3, R, H + n * n * 2.3, PALE, 0.12, 0.6); };
  const line = (P, k, c, a, w = 1.4) => { if (k > 0.01 && a > 0.01) { path(part(P, k)); ink(c, a, w); } };
  const flow = (P, now, k, c, n = 3, r = 2.2) => { for (let m = 0; m < n; m++) { const u = mod(now * 0.25 + m / n, 1); if (u < k) light(...along(P, u), r, c, 0.9); } };
  const track = (P, w = 11, a = 1, c = PALE) => { path(P); ink(c, 0.5 * a, w + 1.8); path(P); ink(DARK, 1, w); };
  const steps = (P, k, n = 14, c = PALE, a = 0.65) => { for (let m = 0; m < n; m++) { const u = m / n; if (u < k - 0.03) { const [x, y] = along(P, u); ell(x, y + (m % 2 ? 2 : -2), 2.4, 1.4); fill(`rgba(${c},${a})`); } } };
  const walk = (x0, x1, y, c = GOLD, gap = 8, a = 0.75) => { if (Math.abs(x1 - x0) > gap) steps([[x0, y], [x1, y]], 1, Math.max(2, Math.round(Math.abs(x1 - x0) / gap)), c, a); };
  const dash = (f, d = [5, 4]) => { g.setLineDash(d); f(); g.setLineDash([]); };
  const bump = (s, a, b) => Math.sin(Math.PI * cl((s - a) / (b - a)));
  /** 说出口的话：一条波纹线 */
  const wave = (x0, y0, x1, y1, now, c, a, k = 1, amp = 3.4) => { if (k <= 0.02 || a <= 0.01) return; const d = Math.hypot(x1 - x0, y1 - y0) || 1, m = Math.max(3, Math.ceil(d / 4)), nx = -(y1 - y0) / d, ny = (x1 - x0) / d; path(part(Array.from({ length: m + 1 }, (_, n) => { const u = n / m, q = Math.sin(u * d * 0.2 - now * 2.6) * amp * Math.min(1, u * 5, (1 - u) * 5 + 0.2); return [lerp(x0, x1, u) + nx * q, lerp(y0, y1, u) + ny * q]; }), k)); ink(c, a, 1.7); };
  /** 夯土台，顶面中点 (x, y) */
  const block = (x, y, w, F, c = PALE) => { g.beginPath(); g.rect(x - w, y, w * 2, F - y); fill('#1a2544'); ink(c, 0.85, 1.2); for (let q = y + 8; q < F; q += 8) seg(x - w + 2, q, x + w - 2, q, PALE, 0.15, 0.5); };
  const lampPost = (x, y, h, now) => { seg(x, y, x, y - h, GOLD, 0.95, 2.2); ell(x, y + 1, h * 0.22, 3.4); fill(BROWN); ink(GOLD, 0.9, 1); ell(x, y - h, h * 0.2, 3.4); fill(BROWN); ink(GOLD, 0.95, 1.1); glow(x, y - h - 8, 46, 46, ORA, 0.45); light(x, y - h - 8 + Math.sin(now * 7 + x) * 0.5, 4, GOLD, 1); };
  const room = (F, now) => { sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let x = L + 30; x < R; x += 132) { g.fillStyle = '#26345a'; g.fillRect(x - 5, -400, 10, 400 + F); seg(x - 5, -400, x - 5, F, PALE, 0.4, 0.9); seg(x + 5, -400, x + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); seg(L, 38, R, 38, PALE, 0.25, 0.8); ground(F); for (const x of [-296, -164, 548, 680]) lampPost(x, F + 4, 66, now); };
  const ding = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-13, 0, 13]) seg(e, -13, e * 1.1, 0, GOLD, 1, 3); g.beginPath(); g.moveTo(-18, -32); g.bezierCurveTo(-19, -7, 19, -7, 18, -32); g.closePath(); fill('#26345a'); ink(GOLD, 1, 1.3); seg(-21, -32, 21, -32, GOLD, 1, 2.2); for (const e of [-1, 1]) { g.beginPath(); g.rect(e * 15 - 2.5, -41, 5, 8); ink(GOLD, 1, 1.3); } for (let q = -12; q <= 12; q += 6) ring(q, -25, 1.8, GOLD, 0.7, 0.8); });
  const rack = (x0, x1, y, F) => { for (const x of [x0, x1]) { seg(x, F, x, y - 7, GOLD, 0.9, 2.2); seg(x - 5, F, x + 5, F, GOLD, 0.9, 2); } seg(x0 - 6, y, x1 + 6, y, GOLD, 1, 2.6); };
  const zhong = (x, y, h, lit = 0) => { const w = h * 0.36; seg(x, y, x, y + 4, GOLD, 0.9, 1.2); const t = y + 4; g.beginPath(); g.moveTo(x - w * 0.68, t); g.lineTo(x + w * 0.68, t); g.lineTo(x + w, t + h); g.quadraticCurveTo(x, t + h * 0.8, x - w, t + h); g.closePath(); fill('#26345a'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(GOLD, 0.95, 1.2); seg(x - w * 0.76, t + h * 0.3, x + w * 0.76, t + h * 0.3, GOLD, 0.5, 0.6); };
  const qing = (x, y, w, lit = 0) => { seg(x, y, x, y + 5, GOLD, 0.9, 1); const t = y + 5; path([[x, t], [x + w, t + w * 0.62], [x + w * 0.8, t + w * 1.02], [x, t + w * 0.5], [x - w * 0.62, t + w * 0.9], [x - w * 0.82, t + w * 0.52]]); g.closePath(); fill('#2e3a5c'); if (lit > 0.01) fill(`rgba(${GOLD},${0.6 * cl(lit)})`); ink(PALE, 0.95, 1.1); };
  /** 叠好的布（麻衣、被子），底边中点 (x, y) */
  const folded = (x, y, w, c = SHELL, body = '#5a5648') => { for (let n = 0; n < 4; n++) { g.beginPath(); g.roundRect(x - w + n, y - 4 - n * 4, w * 2 - n * 2, 4, 1.6); fill(body); ink(c, 0.95, 0.9); } };
  /** 君位：浮在光上方的窄金圈 */
  const band = (x, y, w = 13, a = 1) => { if (a <= 0.01) return; glow(x, y, w * 2, w * 1.3, GOLD, 0.6 * a); for (const q of [-2.6, 2.6]) { ell(x, y + q, w, w * 0.3); ink(GOLD, a, 1.8); } for (const e of [-1, 1]) seg(x + e * w, y - 2.6, x + e * w, y + 2.6, GOLD, a, 1.8); };
  const king = (x, y, r = 10, a = 1) => { glow(x, y, r * 6, r * 6, KING, 0.45 * a); light(x, y, r, KING, a); band(x, y - r * 2.1, r * 1.05, a); };
  const panes = (xs, y0 = 44, y1 = 264) => { for (const x of xs) seg(x, y0, x, y1, PALE, 0.32, 1); };
  /** 礼帽：帽身、上面一块长板、前后垂着珠串。底边中点 (x, y)。kind：1 朝廷上戴的，4 黑色的 */
  const MIAN = { 1: ['#3a2456', GOLD, '#8a6a2c'], 4: ['#14141c', '176,176,196', '#22222c'] };
  const mian = (x, y, k, kind = 1, a = 1) => at(x, y, 0, () => { g.scale(k, k); const [body, c, board] = MIAN[kind]; dim(a, () => {
    path([[-9, 0], [9, 0], [7.5, -11], [-7.5, -11]]); g.closePath(); fill(body); ink(c, 1, 1.3 / k); seg(-8.4, -3, 8.4, -3, c, 1, 1.5 / k);
    path([[-15, -12], [15, -14], [15, -11.5], [-15, -9.5]]); g.closePath(); fill(board); ink(c, 1, 1.2 / k);
    for (const e of [-13, 13]) for (let n = -1; n <= 1; n++) seg(e + n * 1.8, e < 0 ? -9.8 : -11.6, e + n * 1.8, -5, SHELL, 0.9, 0.7 / k);
  }); });
  /** 挂衣服的横杆 */
  const bar = (a, b, y, F) => { for (const x of [a, b]) seg(x, F + 2, x, y - 8, BARK, 1, 3); seg(a - 6, y, b + 6, y, BARK, 1, 3.4); };
  /** 挂在横杆上的一件衣服：上边中点 (x, T)，上宽 w、高 h。fur：1 长毛，2 卷毛（羊羔），3 带斑点（小鹿）；mesh：葛布，又薄又透；trim：镶边的颜色 */
  const gar = (x, T, w, h, c, l, o = {}) => dim(o.a ?? 1, () => {
    const P = [[x - w / 2, T], [x + w / 2, T], [x + w / 2 + 5, T + h], [x - w / 2 - 5, T + h]];
    path(P); g.closePath();
    if (o.mesh) { fill('rgba(190,214,160,0.18)'); g.save(); path(P); g.closePath(); g.clip(); for (let q = -h; q < w + h; q += 5) { seg(x - w / 2 - 6 + q, T, x - w / 2 - 6 + q - h * 0.45, T + h, l, 0.55, 0.55); seg(x - w / 2 - 6 + q - h * 0.45, T, x - w / 2 - 6 + q, T + h, l, 0.55, 0.55); } g.restore(); path(P); g.closePath(); ink(l, 0.95, 1.3); return; }
    fill(c); ink(l, 1, 1.4);
    if (o.fur) { for (let q = 0; q * 8 < w + 8; q++) { g.beginPath(); g.arc(x - w / 2 - 2 + q * 8, T + h, 4.2, 0, Math.PI); ink(l, 1, 1.2); } for (let r = 0; r * 9.6 + 14 < h; r++) for (let q = 0; q * 7.6 + 9 < w; q++) { const fx = x - w / 2 + 5 + q * 7.6 + (r % 2) * 3.6, fy = T + 9 + r * 9.6; if (o.fur === 2) { g.beginPath(); g.arc(fx, fy + 2, 2, 0.4, 3.8); ink(l, 0.6, 0.9); } else if (o.fur === 3) { ell(fx, fy + 2, 1.5, 1.5); fill('rgba(255,244,220,0.75)'); } else seg(fx, fy, fx + 1.6, fy + 4.6, l, 0.55, 0.9); } } else { path([[x - 7, T], [x, T + 12], [x + 7, T]]); ink(l, 0.8, 1); }
    if (o.trim) { seg(x - w / 2 + 1, T + 3, x + w / 2 - 1, T + 3, o.trim, 1, 3); seg(x - w / 2 - 3, T + h - 3, x + w / 2 + 3, T + h - 3, o.trim, 1, 3); }
  });
  /** 拜：地上一道金线 */
  const bowbar = (x, y, a, w = 17) => seg(x - w, y, x + w, y, GOLD, a, 2.2);
  /** 快步向前，像鸟张开翅膀：光的两边各三道往后掠的弧线。e0：1 往右走，-1 往左走 */
  const wings = (x, y, a, now, e0 = 1) => { if (a <= 0.01) return; for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const q = 11 + n * 5 + Math.sin(now * 9 + n) * 1.6; g.beginPath(); g.moveTo(x - e0 * 5, y + e * 6); g.quadraticCurveTo(x - e0 * (11 + n * 4), y + e * (q + 4), x - e0 * (27 + n * 5), y + e * q); ink(GOLD, a * (0.95 - n * 0.22), 1.5); } };
  /** 圭：上尖下方的玉器，底边中点 (x, y) */
  const gui = (x, y, h) => { glow(x, y - h * 0.5, h * 0.9, h * 0.9, LEAF, 0.5); path([[x - h * 0.17, y], [x - h * 0.17, y - h * 0.74], [x, y - h], [x + h * 0.17, y - h * 0.74], [x + h * 0.17, y]]); g.closePath(); fill('#9fd6b8'); ink(JADE, 1, 1.2); seg(x, y - h * 0.8, x, y - h * 0.12, '240,255,246', 0.6, 0.7); };
  const flame = (x, y, h, w, now, n = 0) => { if (h < 1) return; const q = Math.sin(now * 6.3 + n * 1.9) * w * 0.5, hh = h * (0.78 + 0.22 * Math.sin(now * 5.1 + n * 2.7)); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w * 1.2, y - hh * 0.5, x + q, y - hh); g.quadraticCurveTo(x + w * 1.2, y - hh * 0.45, x + w, y); g.closePath(); fill(`rgba(${ORA},0.6)`); ink(RED, 0.95, 1.1); };
  const wisp = (x, y, now, c, a, h = 16, n = 3) => { for (let e = 0; e < n; e++) { g.beginPath(); for (let q = 0; q <= h; q += 2) g.lineTo(x + (e - (n - 1) / 2) * 6 + Math.sin(q * 0.6 + now * 2.4 + e) * 2.2, y - q); ink(c, a, 1); } };
  /** 一块肉，底边中点 (x, y) */
  const chunk = (x, y, w = 10, c = MEAT, l = MEATL) => { g.beginPath(); g.roundRect(x - w / 2, y - w * 0.8, w, w * 0.8, 2.5); fill(c); ink(l, 0.9, 0.8); seg(x - w * 0.3, y - w * 0.4, x + w * 0.3, y - w * 0.45, l, 0.5, 0.6); };
  const plate = (x, y, w) => { ell(x, y, w, w * 0.2); fill('#26345a'); ink(GOLD, 0.9, 1); };
  /** 母野鸡：身子中点 (x, y)。flap：null 停着（脚在 y + 8k），否则是扇翅膀的相位 */
  const hen = (x, y, k, flap, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k);
    path([[-6, -2], [-20, -9], [-18, -1], [-7, 2]]); g.closePath(); fill('#7a5c3a'); ink(SHELL, 0.9, 0.8); seg(8, -2, 8.5, -4, SHELL, 0.9, 2.4);
    if (flap === null) for (const q of [-1, 3]) seg(q, 4, q, 8, GOLD, 0.9, 0.9);
    ell(0, 0, 8, 4.6); fill('#8a6a44'); ink(SHELL, 0.95, 0.9); for (let n = -1; n <= 1; n++) seg(-3 + n * 3, -2, -2 + n * 3, 2, '60,44,26', 0.7, 0.7);
    ell(8.5, -4, 2.8, 2.6); fill('#8a6a44'); ink(SHELL, 0.95, 0.8); path([[11, -4.6], [14.5, -3.8], [11, -3]]); ink(GOLD, 1, 1.1);
    if (flap === null) { g.beginPath(); g.arc(-1, 0, 4.4, 0.3, 2.6); ink('60,44,26', 0.8, 0.9); } else { const w = Math.sin(flap); g.beginPath(); g.moveTo(-5, -1); g.quadraticCurveTo(-7, -2 - 9 * w, 2, -3 - 12 * w); g.quadraticCurveTo(3, -2 - 5 * w, 4, -1); g.closePath(); fill('#a88458'); ink(SHELL, 0.95, 0.9); seg(-3, -2 - 4 * w, 1, -3 - 8 * w, '60,44,26', 0.6, 0.7); }
  });
  /** 一只羊，蹄子在 y */
  const sheep = (x, y, k, now) => at(x, y, 0, () => { g.scale(k, k); for (const q of [-8, -4, 5, 9]) seg(q, -8, q, 0, '90,80,70', 1, 1.8); ell(0, -13, 14, 8.5); fill('#d8d2c0'); ink('255,250,236', 0.9, 1); for (let n = 0; n < 7; n++) { g.beginPath(); g.arc(-10 + n * 3.4, -14 + (n % 2) * 4, 2.6, 0.2, 2.8); ink('150,140,120', 0.8, 0.7); } const hb = Math.sin(now * 3) * 1.2; ell(15, -16 + hb, 4.6, 3.6, 0.5); fill('#4a4238'); ink('255,250,236', 0.8, 0.8); seg(12, -19 + hb, 9, -22 + hb, '255,250,236', 0.8, 1); });
  /** 路边的卧石：有棱角，矮而宽 */
  const stone = (x, y, h, c = PALE) => { path([[x - h * 0.95, y], [x - h * 0.7, y - h * 0.55], [x - h * 0.1, y - h * 0.8], [x + h * 0.55, y - h * 0.5], [x + h, y]]); g.closePath(); fill('#2a3350'); ink(c, 0.9, 1.2); };
  /** 没套马的车：车辕搁在地上 */
  const wagon = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); seg(10, -20, 52, -1, GOLD, 0.9, 1.8); path([[-22, -18], [20, -18], [22, -36], [16, -36], [14, -26], [-20, -26]]); g.closePath(); fill(BROWN); ink(GOLD, 0.95, 1.2); for (let q = -16; q < 14; q += 6) seg(q, -25, q, -19, GOLD, 0.5, 0.7); spokes(0, -13, 13, 0, PALE, 1); });

  return {
    village({ s, now }) {
      const F = 190, q = ramp(s, 0.4, 3), V = [[70, 238], [130, 254], [268, 252], [332, 238], [150, 216], [252, 214]]; stage(now, F, FAR); hut(56, F, 1.25, 1); hut(340, F, 1.1, 1); hut(204, F - 2, 0.8, 1, 0.85);
      // 乡亲们你一句我一句；话也到了他这里，他的光低一点，没有话出去
      for (const [n, [a, b]] of [[0, 1], [2, 3], [4, 5], [1, 4], [5, 2]].entries()) wave(V[a][0] + 8, V[a][1] - 4, V[b][0] - 8, V[b][1] - 4, now + n * 1.7, LAMP, 0.5 + 0.3 * Math.sin(now * 1.3 + n * 2), 1, 2.6);
      for (const [x, y] of V) person(x, y, 7.5);
      wave(140, 250, 186, 244, now, LAMP, 0.8 * q, q, 2.6); wave(258, 248, 214, 244, now + 2, LAMP, 0.8 * q, q, 2.6);
      mat(200, 260, 24); glow(200, 240 + 3 * q, 44, 38, GOLD, 0.45); sage(200, 240 + 3 * q, 10.5, now);
    },

    court({ s, now }) {
      const F = 204, k = ramp(s, 0.4, 3.6), a = ramp(s, 2.8, 5.8), P = [[70, 238], [130, 254], [270, 254], [330, 238]]; room(F, now);
      // 宗庙和朝廷：鼎、一架钟。他的话一句一句，平平稳稳送到每个人那里
      ding(40, F + 2, 0.95); rack(322, 386, F - 66, F + 2); zhong(336, F - 66, 30, 0.35); zhong(356, F - 66, 25, 0.35); zhong(374, F - 66, 20, 0.35);
      for (const [n, [x, y]] of P.entries()) { const u = cl(k * 1.5 - n * 0.12), Q = [[200 + (x - 200) * 0.1, F + 2], [x + (200 - x) * 0.06, y - 10]]; mat(x, y + 13, 18, PALE, 0.7); line(Q, u, GOLD, 0.85, 1.6); flow(Q, now + n * 0.9, u, GOLD, 2, 2.1); person(x, y, 8, cl(a * 1.6 - n * 0.2)); }
      mat(200, F + 14, 30); glow(200, F - 8, 60, 50, GOLD, 0.5); sage(200, F - 8, 12.5, now);
    },

    rank({ s, now, p, B }) {
      const F = 204, ld = p.lord, go = B.p.lord ? 1 : 0, a = go ? 1 : ramp(s, 0.4, 2.6), b = go ? 1 : ramp(s, 3, 5.4), hush = 1 - 0.7 * ld, sy = 244 + 3 * b * (1 - ld) + 5 * ld; room(F, now);
      // 台上是国君的位子。左边级别低的（蓝白）：他的话直来直去；右边级别高的（紫，礼帽浮在上方）：话缓缓的，他的光低下去一点
      block(200, 116, 38, F + 2, GOLD); mat(200, 116, 26, KING); dash(() => ring(200, 92, 11, KING, 0.7 * (1 - ld), 1.4), [4, 3]); king(200, 92, 11, ld);
      for (const [x, y] of [[64, 234], [112, 252]]) { mat(x, y + 13, 18, PALE, 0.7); line([[188, 240], [x + 10, y - 2]], a, GOLD, 0.9 * hush, 2.2); person(x, y, 8); }
      for (const [x, y] of [[288, 252], [336, 234]]) { mat(x, y + 13, 18, KING, 0.8); wave(212, 242, x - 11, y - 2, now, GOLD, 0.9 * hush * b, b, 4.4); light(x, y, 8.5, KING, 1); mian(x, y - 15, 0.74, 1); }
      // 国君到了：他的光收得小小的，人还端端正正在席子中间
      mat(200, 266, 24); bowbar(200, 262, ld, 20); glow(200, sy, lerp(58, 30, ld), lerp(48, 26, ld), GOLD, 0.5); sage(200, sy, lerp(12.5, 10.5, ld), now);
    },

    guest({ s, now, B }) {
      const F = 184, ph = B.p.ph ?? 0, Y = 232, c0 = ph > 0 ? 1 : ramp(s, 1.4, 4.6), in0 = ph > 0 ? 1 : ramp(s, 2.2, 5.8), su = ph === 1 ? ramp(s, 0.3, 1.5) : ph > 1 ? 1 : 0, sd = ph === 1 ? ramp(s, 1.7, 2.9) : ph > 1 ? 1 : 0, adv = ph === 1 ? ramp(s, 3.2, 5.6) : ph > 1 ? 1 : 0, out = ph === 2 ? ramp(s, 0.3, 4.2) : 0, back = ph === 2 ? ramp(s, 1.4, 4.8) : 0, rep = ph === 2 ? ramp(s, 4.8, 6.2) : 0;
      const x = ph === 2 ? lerp(268, 126, back) : lerp(lerp(126, 214, c0), 268, adv), gx = ph === 2 ? lerp(318, 382, out) : lerp(480, 318, in0);
      stage(now, F, SIDE); hall(56, F, 0.8); light(56, F - 27, 8, KING, 1); band(56, F - 45, 8); track([[L, Y + 8], [R, Y + 8]], 38);
      // 右边是宾客进来的门：两根方柱，一道横梁
      for (const q of [332, 378]) { g.beginPath(); g.rect(q - 4, F - 56, 8, 82); fill('#2a3960'); ink(PALE, 0.85, 1); } g.beginPath(); g.rect(320, F - 65, 70, 9); fill(WALL); ink(PALE, 0.95, 1.2); seg(316, F - 67, 394, F - 67, GOLD, 0.8, 1.6);
      if (ph === 0) { wave(66, F - 22, 116, Y - 12, now, KING, 0.9, ramp(s, 0.2, 1.4) * (1 - ramp(s, 3.4, 4.6)), 3.2); walk(126, x - 6, Y + 12, GOLD, 4.6, 0.8); }
      // 一起站着接待的同事：他向左边的拱手，又向右边的拱手；然后快步向前，两边像张开的翅膀
      for (const [n, y] of [Y - 25, Y + 23].entries()) { const u = n ? sd : su; if (ph === 1) line([[x + 3, Y + (n ? 10 : -10)], [224, y + (n ? -10 : 10)]], u * (1 - adv), GOLD, 0.9, 1.8); ring(224, y, 12, GOLD, 0.75 * u * (ph === 1 ? 1 : 0.5), 1.2); person(224, y, 7.5); }
      if (ph === 1 && adv > 0.02) { walk(214, x - 6, Y + 12, GOLD, 4.6, 0.8); wings(x, Y, 1, now); }
      if (ph === 2) { walk(268, x + 6, Y + 13, GOLD, 8, 0.55); walk(328, gx - 6, Y + 11, SHELL, 8, 0.75); }
      for (const q of [-12, 12]) light(gx + 22, Y + q, lerp(5, 3.6, out), SHELL, 0.8); glow(gx, Y, 40, 34, SHELL, 0.35); light(gx, Y, lerp(9.5, 6.5, out), SHELL, 1);
      wave(x - 13, Y - 8, 68, F - 22, now, GOLD, 0.95, rep, 3.2);
      glow(x, Y, lerp(58, 40, c0), 44, GOLD, 0.5); sage(x, Y, 12, now);
    },

    gate({ s, now }) {
      const F = 210, k = ramp(s, 0.5, 5.6), P = [[292, 278], [268, 246], [256, F + 2], [252, F - 24]], [x, y] = along(P, k); sky(0.9);
      // 宫墙和宫门：方柱、横梁、大屋顶，脚下一道门槛。他的光收得小小的，贴着门的一边进去，脚印在门槛前后各一个，没有踩在上面
      g.fillStyle = '#18223f'; g.fillRect(L, 92, R - L, F - 92); for (let q = 104; q < F; q += 12) seg(L, q, R, q, PALE, 0.13, 0.5); g.fillStyle = WALL; g.fillRect(L, 80, R - L, 12); seg(L, 80, R, 80, PALE, 0.9, 1.3); seg(L, 92, R, 92, PALE, 0.6, 1); for (let q = L + 6; q < R; q += 12) seg(q, 81, q - 4, 91, PALE, 0.28, 0.6);
      g.save(); g.beginPath(); g.rect(126, 58, 148, F - 58); g.clip(); g.fillStyle = '#0a1022'; g.fillRect(126, 40, 148, F); g.fillStyle = LAND; g.fillRect(126, F - 30, 148, 40); seg(126, F - 30, 274, F - 30, PALE, 0.5, 0.8); hall(200, F - 30, 0.62, 0.9); glow(200, F - 52, 50, 30, KING, 0.3); g.restore();
      for (const q of [118, 282]) { g.beginPath(); g.rect(q - 9, 56, 18, F - 56); fill('#2a3960'); ink(PALE, 0.9, 1.1); for (let t = 70; t < F; t += 14) seg(q - 7, t, q + 7, t, PALE, 0.18, 0.5); }
      g.beginPath(); g.rect(98, 44, 204, 14); fill('#26345a'); ink(PALE, 0.95, 1.2); path([[82, 46], [112, 18], [288, 18], [318, 46]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 18; n++) seg(lerp(112, 288, n / 18), 19, lerp(86, 314, n / 18), 45, PALE, 0.3, 0.6); seg(110, 17, 290, 17, GOLD, 0.9, 2);
      ground(F); g.beginPath(); g.rect(127, F - 7, 146, 9); fill(BROWN); ink(GOLD, 0.95, 1.3);
      for (let n = 0; n < 15; n++) { const u = n / 15; if (u > k - 0.03) break; const [fx, fy] = along(P, u), py = fy + 12; if (py > F - 10 && py < F + 6) continue; ell(fx + (n % 2 ? 2.8 : -2.8), py, 2.4, 1.4); fill(`rgba(${GOLD},0.8)`); }
      glow(x, y, lerp(60, 26, k), lerp(50, 22, k), GOLD, 0.5); sage(x, y, lerp(12.5, 8.5, k), now);
    },

    hallup({ s, now, B }) {
      const F = 214, T = 132, ph = B.p.ph ?? 0, UP = [[84, 246], [60, F - 12], [126, T - 13], [236, T - 13]], DOWN = [[236, T - 13], [126, T - 13], [60, F - 12], [130, 246], [262, 238]]; stage(now, F, [[-200, 1.9], [-340, 1.5]]);
      // 堂：高台、台阶、柱子和屋顶，国君在堂上。地上左边那张紫边的空席是国君的位子，右边是他自己的位置
      g.beginPath(); g.rect(134, 44, R - 134, T - 44); fill('#0c1327'); path([[104, 46], [140, 16], [R, 16], [R, 46]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let x = 150; x < R; x += 16) seg(x, 17, x - 8, 45, PALE, 0.28, 0.6); for (const x of [160, 386, 612]) { g.beginPath(); g.rect(x - 4.5, 46, 9, T - 46); fill('#2a3960'); ink(PALE, 0.85, 0.9); }
      path([[70, F], [70, F - 20.5], [86, F - 20.5], [86, F - 41], [102, F - 41], [102, F - 61.5], [118, F - 61.5], [118, T], [R, T], [R, F]]); g.closePath(); fill('#1f2b4b'); ink(PALE, 0.9, 1.3); for (let q = T + 10; q < F; q += 10) seg(120, q, R, q, PALE, 0.13, 0.5); seg(118, T, R, T, GOLD, 0.7, 1.4);
      mat(330, T - 3, 28, KING); king(330, T - 26, 11);
      mat(26, F + 16, 24, KING); dash(() => ring(26, F - 6, 10, KING, 0.85, 1.5), [4, 3]); mat(262, 258, 24);
      let x, y, tight = 1, wg = 0;
      if (ph === 0) { const k = ramp(s, 0.4, 5), near = cl(1 - Math.abs(lerp(-46, 84, k) - 26) / 46); x = lerp(-46, 84, k); y = 246; walk(-46, x - 6, 258, GOLD, 4.4, 0.8); glow(26, F - 6, 34 * near, 30 * near, KING, 0.45 * near); dash(() => wave(x + 13, y - 6, x + 40, y - 11, now, GOLD, 0.7, 1, 1.5), [3, 4]); }
      else if (ph === 1) { const k = ramp(s, 0.4, 5.2), d = ramp(s, 5.2, 6.6); [x, y] = along(UP, k); y += 4 * d; seg(x - 16, T - 1, x + 16, T - 1, GOLD, d, 2.2); }
      else { const k = ramp(s, 0.4, 6.4); [x, y] = along(DOWN, k); tight = 1 - ramp(k, 0.27, 0.36) * (1 - ramp(k, 0.9, 1)); wg = ramp(k, 0.52, 0.6) * (1 - ramp(k, 0.88, 0.97)); if (k > 0.5) walk(64, Math.min(130, lerp(64, 130, (k - 0.5) * 4)), 256, GOLD, 6, 0.7); if (k > 0.75) walk(130, x - 6, 254, GOLD, 4.6, 0.8); }
      wings(x, y, wg, now); glow(x, y, lerp(70, 30, tight), lerp(58, 26, tight), GOLD, lerp(0.7, 0.5, tight)); sage(x, y, lerp(13, 10, tight), now);
    },

    jade({ s, now, p, B }) {
      const F = 204, gf = p.gift, go = B.p.gift ? 1 : 0, k = go ? 1 : ramp(s, 0.5, 6.6), x = lerp(66, 172, k), y = 238 + 5 * (1 - gf), bob = Math.sin(now * 1.2), tr = Math.sin(now * 21) * 0.8 * (1 - gf); room(F, now);
      // 别国的国君在台上。他捧着圭（上尖下方的玉），光被压得低低的；圭一上一下，脚印又小又密，踩在一条直线上。后来圭交上去了，礼物摆开，他的光舒展开来
      block(330, 124, 46, F + 2, GOLD); mat(338, 124, 26, KING); king(338, 98, 11);
      seg(40, 262, 300, 262, GOLD, 0.6 * (1 - gf), 1); for (let q = 50, n = 0; q < x - 4; q += 4.4, n++) { ell(q, 262 + (n % 2 ? 1.3 : -1.3), 1.8, 1.1); fill(`rgba(${GOLD},${0.85 - 0.5 * gf})`); }
      dim(gf, () => { mat(262, 252, 44, PALE, 0.7); bale(234, 248, 18, 12, 0.95); bale(254, 244, 16, 11, 0.95); jar(276, 252, 22, 1); for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(288 + n, 247 - n * 5, 22 - n * 2, 4.6, 2); fill(['#b8402e', '#c9a23e', '#d9d2bc'][n]); ink(SHELL, 0.8, 0.7); } });
      gui(lerp(x + 25 + tr, 300, gf), lerp(y + 6 - 12 * bob + tr, 124, gf), 30);
      glow(x, y, lerp(38, 72, gf), lerp(32, 58, gf), GOLD, 0.5 + 0.15 * gf); sage(x, y, 12, now);
    },

    trim({ s, now }) {
      const F = 204, T = F - 94, k = ramp(s, 2, 4.8), X = 76 - 12 * k; room(F, now);
      // 横杆上挂着他的衣服，镶的是素边。左边矮几上叠着四种不用的布料：两条镶边用的（深青带红、黑里带红），两匹做衣服的（红、紫），推到一边暗下去
      bar(174, 270, T, F); glow(222, T + 46, 80, 72, GOLD, 0.12 + 0.2 * k); gar(222, T, 60, 82, '#2e4468', LAMP, { trim: '214,220,236' });
      dash(() => line([[128, F - 12], [172, F - 34]], ramp(s, 0.4, 1.4) * (1 - k), COLD, 0.8, 1.2), [3, 4]);
      dim(1 - 0.5 * k, () => { desk(X, F + 2, 52, 26); for (const [n, [c, l, w, q, m0]] of [['#2a2a78', '160,130,214', 9, -38, 2], ['#4a1c2a', '196,116,126', 9, -24, 2], ['#b8402e', '255,156,126', 21, -2, 4], ['#7a3a9e', '218,166,244', 21, 26, 4]].entries()) for (let m = 0; m < m0; m++) { g.beginPath(); g.roundRect(X + q - w / 2, F + 2 - 5.6 - m * 5.6, w, 5.6, 1.6); fill(c); ink(l, 0.9, 0.8); if (n < 0) break; } });
      mat(336, 258, 24); glow(336, 238, 50, 44, GOLD, 0.5); sage(336, 238, 12, now);
    },

    summer({ s, now }) {
      const F = 204, T = F - 94, k = ramp(s, 1, 4.8); room(F, now); bar(118, 300, T, F);
      // 先是一件内衣；又薄又透的葛布单衣套在它外面，里面那件还看得见
      glow(232, T + 44, 74 * k, 68 * k, GOLD, 0.2 * k); gar(232, T, 52, 74, '#d9d2bc', '255,250,236'); gar(lerp(154, 232, k), T, 64, 84, '', '190,224,150', { mesh: 1 });
      mat(64, 258, 24); glow(64, 238, 50, 44, GOLD, 0.5); sage(64, 238, 12, now);
    },

    winter({ s, now }) {
      const F = 204, T = F - 96; room(F, now); bar(20, 380, T, F);
      // 三对：黑罩衣配黑羊羔皮袍，白罩衣配小鹿皮袍，黄罩衣配狐皮袍。每一对左边是罩衣，慢慢罩到右边的皮袍上
      for (const [n, [c, l, fc, fl, kind]] of [['#14161e', PALE, '#26262e', '176,176,196', 2], ['#e6e2d4', '255,255,255', '#b48a58', '244,216,170', 3], ['#c9a23e', '255,230,156', FOX, FOXL, 1]].entries()) { const X = 84 + n * 118, a = ramp(s, 0.3 + n * 1.5, 1.3 + n * 1.5), j = ramp(s, 1 + n * 1.5, 2.6 + n * 1.5); glow(X, T + 44, 58 * j, 62 * j, GOLD, 0.2 * j); gar(X + 17, T, 42, 82, fc, fl, { fur: kind, a }); gar(X - lerp(36, 13, j), T, 42, 72, c, l, { a }); }
      mat(200, 262, 22); glow(200, 244, 40, 34, GOLD, 0.45); sage(200, 244, 10, now);
    },

    homewear({ s, now }) {
      const F = 204, T = F - 100, a = [0, 1, 2].map((n) => ramp(s, 0.4 + n * 2.2, 2 + n * 2.2)); room(F, now); panes([133, 267]);
      // 左：家里穿的皮袍，长到脚边；穿的人的右袖（画面左边）短一截，虚线是原来的长度
      bar(14, 120, T, F); dim(0.35 + 0.65 * a[0], () => { for (const [x0, w] of [[38, 14], [84, 28]]) { g.beginPath(); g.rect(x0, T, w, 24); fill(FOX); ink(FOXL, 1, 1.3); for (let q = x0 + 4; q < x0 + w - 2; q += 6) seg(q, T + 8, q + 1.5, T + 13, FOXL, 0.55, 0.9); } dash(() => { g.beginPath(); g.rect(24, T, 14, 24); ink(FOXL, 0.7, 1); }, [3, 3]); gar(68, T, 32, 96, FOX, FOXL, { fur: 1 }); }); glow(68, T + 50, 50 * a[0], 60 * a[0], GOLD, 0.18 * a[0]);
      // 中：上面是睡觉的席子（一身长），下面的小被子长出一半
      dim(0.35 + 0.65 * a[1], () => { mat(184, F - 6, 22); const Y = F + 34, P = [[160, Y - 8], [228, Y - 8], [236, Y + 8], [152, Y + 8]]; path(P); g.closePath(); fill('#3a4668'); ink(LAMP, 0.95, 1.3); g.save(); path(P); g.closePath(); g.clip(); for (let q = 140; q < 250; q += 9) { seg(q, Y - 9, q + 14, Y + 9, LAMP, 0.25, 0.6); seg(q + 14, Y - 9, q, Y + 9, LAMP, 0.25, 0.6); } g.restore(); dash(() => seg(209, F - 12, 209, Y + 10, GOLD, 0.8 * a[1], 1.1), [3, 3]); for (const q of [184, 209]) seg(q - 2, Y + 12, q + 2, Y + 12, GOLD, 0.9, 1.6); glow(224, Y, 16, 14, GOLD, 0.5); });
      // 右：毛厚的狐皮、貉皮坐垫，叠在席子上
      dim(0.35 + 0.65 * a[2], () => { mat(334, 252, 32); g.beginPath(); g.roundRect(306, 234, 56, 12, 5); fill('#6a5a4c'); ink('214,200,180', 1, 1.2); g.beginPath(); g.roundRect(309, 221, 50, 13, 5); fill(FOX); ink(FOXL, 1, 1.2); for (let q = 311; q < 358; q += 3.4) { seg(q, 222, q + 1.4, 216.5, FOXL, 0.8, 0.8); seg(q - 2, 236, q - 0.6, 231.5, '214,200,180', 0.7, 0.8); } }); glow(334, 228, 50 * a[2], 30 * a[2], GOLD, 0.2 * a[2]);
    },

    sash({ s, now }) {
      const F = 204, T = F - 90, a = (n) => ramp(s, 0.4 + n * 0.7, 1.2 + n * 0.7), c = ramp(s, 4.4, 6.6); room(F, now); panes([200], 44, 226);
      // 左：丧服（麻衣）叠好放在地上了；腰带上一样一样挂回来：玉环、玉璜、珠串、小刀、带穗的玉牌
      bar(36, 168, T, F); g.beginPath(); g.roundRect(46, T - 4, 112, 9, 3); fill('#5a3d28'); ink(GOLD, 0.95, 1.1); for (let q = 52; q < 156; q += 9) seg(q, T - 2, q, T + 3, GOLD, 0.4, 0.6);
      [60, 82, 104, 126, 146].forEach((x, n) => dim(a(n), () => { const y = T + 21 + (n % 2) * 8; seg(x, T + 5, x, y, SHELL, 0.9, 0.9); glow(x, y + 10, 17, 19, GOLD, 0.35);
        if (n === 0) ring(x, y + 8, 7, JADE, 1, 3.2);
        else if (n === 1) { g.beginPath(); g.arc(x, y + 1, 10, 0.3, Math.PI - 0.3); ink(JADE, 1, 4.2); }
        else if (n === 2) for (let m = 0; m < 5; m++) { ell(x, y + 3 + m * 6, 2.7, 2.7); fill(m % 2 ? '#d98a5a' : '#9fd6b8'); ink(SHELL, 0.8, 0.6); }
        else if (n === 3) { path([[x - 3, y], [x + 3, y], [x + 1.6, y + 25], [x - 1.6, y + 25]]); g.closePath(); fill('#6a5a3a'); ink(GOLD, 1, 1); seg(x - 4.5, y + 5, x + 4.5, y + 5, GOLD, 1, 1.5); }
        else { g.beginPath(); g.rect(x - 5, y, 10, 14); fill('#9fd6b8'); ink(JADE, 1, 1.1); for (const q of [-3, 0, 3]) seg(x + q, y + 14, x + q * 1.5, y + 27, ORA, 0.9, 0.9); }
      }));
      dim(0.55, () => folded(66, 256, 14)); mat(150, 262, 20); glow(150, 244, 40, 34, GOLD, 0.45); sage(150, 244, 10, now);
      // 右：礼服的下裙用整幅布，打着褶；别的下裙上头两角裁掉，上窄下宽
      bar(222, 380, T, F); g.beginPath(); g.rect(232, T, 60, 74); fill('#3a2456'); ink(GOLD, 1, 1.3); for (let q = 236; q < 292; q += 5) seg(q, T + 9, q, T + 72, GOLD, 0.45, 0.7); seg(232, T + 7, 292, T + 7, GOLD, 1, 2.2);
      for (const e of [-1, 1]) dim(1 - 0.72 * c, () => { const o = e * 9 * c; path([[334 + e * 30 + o, T + 6 * c], [334 + e * 15 + o, T + 6 * c], [334 + e * 30 + o, T + 74 + 6 * c]]); g.closePath(); fill('#2e4468'); dash(() => ink(LAMP, 0.9, 1), [3, 3]); });
      path([[319, T], [349, T], [364, T + 74], [304, T + 74]]); g.closePath(); fill('#2e4468'); ink(LAMP, 1, 1.4); seg(319, T + 6, 349, T + 6, LAMP, 0.9, 1.8); for (let n = -2; n <= 2; n++) seg(334 + n * 6, T + 8, 334 + n * 12, T + 72, LAMP, 0.25, 0.6);
    },

    mourn({ s, now }) {
      const F = 200, T = F - 86, k = ramp(s, 0.5, 3.2), j = ramp(s, 3.6, 7), x = lerp(150, 94, k), cx = lerp(224, 292, j); stage(now, F, []); seg(200, 40, 200, 300, PALE, 0.55, 1.4);
      // 左：去吊丧。橙色的空圈是去世的人，旁边叠着麻衣；黑羊羔皮袍和黑礼帽留在横杆上，没有带去
      mat(46, F + 10, 24, ORA); dash(() => ring(46, F - 14, 10.5, ORA, 1, 1.8), [4, 3]); folded(22, F + 34, 10); lamp(84, F + 6, 26, 1, now);
      bar(122, 188, T, F); gar(150, T, 36, 70, '#26262e', '176,176,196', { fur: 2 }); mian(188, T - 8, 0.8, 4);
      walk(150, x + 8, 258, GOLD, 8, 0.7); glow(x, 244, 40, 34, GOLD, 0.45); sage(x, 244, 10.5, now);
      // 右：初一（月亮还是暗的），礼帽浮在他头上，往宫里去
      ell(252, 84, 8.5, 8.5); fill('#0a1022'); ink(PALE, 0.55, 1); hall(338, F, 0.6); light(338, F - 20, 6, KING, 1); band(338, F - 33, 6);
      walk(224, cx - 6, 258, GOLD, 7, 0.75); glow(cx, 244, 44, 38, GOLD, 0.5); sage(cx, 244, 11, now); mian(cx, 244 - 21, 0.82, 1, ramp(s, 3.2, 4.2));
    },

    fast({ s, now }) {
      const F = 204, a = [0, 1, 2].map((n) => ramp(s, 0.4 + n * 2.3, 2.2 + n * 2.3)), x = lerp(298, 356, a[2]), y = lerp(F - 14, 234, a[2]); room(F, now); panes([133, 267]);
      // 左：浴盆，旁边挂着布做的浴衣
      dim(0.3 + 0.7 * a[0], () => { path([[12, F + 12], [78, F + 12], [72, F + 40], [18, F + 40]]); g.closePath(); fill(BROWN); ink(GOLD, 0.95, 1.2); for (const q of [F + 21, F + 32]) seg(14, q, 76, q, GOLD, 0.6, 1); ell(45, F + 12, 33, 6); fill('#20406a'); ink('140,190,240', 0.9, 1); wisp(45, F + 4, now, LAMP, 0.5, 18); bar(90, 124, F - 58, F); gar(107, F - 58, 22, 50, '#d9d2bc', '255,250,236'); }); glow(107, F - 30, 30 * a[0], 40 * a[0], GOLD, 0.25 * a[0]);
      // 中：平常吃的（酒坛、肉）推到后面暗下去，换上另一份
      dim(1 - 0.65 * a[1], () => { desk(200, F - 34, 30, 16); jar(186, F - 34, 24, 1); plate(212, F - 35, 11); chunk(209, F - 36, 9); chunk(216, F - 36, 8); });
      dim(0.25 + 0.75 * a[1], () => { desk(200, F + 22, 30, 22); bowl(188, F + 22, 8.5, 0.8, a[1], now); bowl(212, F + 22, 8.5, 0.55, a[1], now); }); glow(200, F + 12, 40 * a[1], 24 * a[1], GOLD, 0.3 * a[1]);
      // 右：平时睡的席子空了，他搬到另一张席子上
      mat(298, F + 6, 18); lamp(282, F + 2, 24, 1 - 0.8 * a[2], now); mat(356, 254, 18); dash(() => ring(298, F - 14, 10, GOLD, 0.6 * a[2], 1.2), [3, 3]); if (a[2] > 0.05) steps([[304, F + 4], [x - 6, y + 12]], 1, 5, GOLD, 0.7); glow(x, y, 42, 36, GOLD, 0.5); sage(x, y, 10.5, now);
    },

    fine({ s, now }) {
      const F = 204, k = ramp(s, 0.5, 6), Y = 252, q = Math.abs(Math.sin(now * 4)) * 12, cuts = 3 + Math.floor(k * 11), kx = 250 + 44 * mod(now * 0.45, 1); room(F, now);
      // 左：石臼和杵，米越舂越白；右：案上的肉和鱼，一刀一刀越切越细
      path([[54, Y - 26], [102, Y - 26], [94, Y], [62, Y]]); g.closePath(); fill('#3a3f52'); ink(PALE, 0.95, 1.3); ell(78, Y - 26, 24, 6); fill('#141d38'); ink(PALE, 0.9, 1);
      for (let n = 0; n < 11; n++) { const [r1, r2] = RND[n + 30]; ell(62 + r1 * 32, Y - 28 + r2 * 4, 2, 1.2, r1 * 3); fill(`rgb(${lerp(150, 252, k)},${lerp(128, 248, k)},${lerp(84, 232, k)})`); } seg(78, Y - 28 - q, 88, Y - 76 - q, BARK, 1, 4.6);
      bowl(132, Y, 10, 0.4 + 0.5 * k); glow(132, Y - 10, 28 * k, 24 * k, GOLD, 0.5 * k);
      desk(298, Y - 28, 58, 28); g.beginPath(); g.rect(250, Y - 40, 44, 12); fill(MEAT); ink(MEATL, 1, 1); for (let m = 1; m < cuts; m++) seg(250 + (44 * m) / cuts, Y - 40, 250 + (44 * m) / cuts, Y - 28, '90,30,26', 0.9, 0.8);
      ell(326, Y - 34, 17, 6); fill('#8aa0b8'); ink(LAMP, 1, 1); path([[341, Y - 34], [351, Y - 40], [351, Y - 28]]); g.closePath(); fill('#8aa0b8'); ink(LAMP, 1, 1); for (let m = 1; m < cuts; m++) { const fx = 311 + (30 * m) / cuts; seg(fx, Y - 39, fx, Y - 29, '40,56,80', 0.8, 0.7); }
      path([[kx - 1, Y - 66], [kx + 6, Y - 66], [kx + 6, Y - 42], [kx - 1, Y - 46]]); g.closePath(); fill('#c9b27a'); ink(GOLD, 1, 1); seg(kx + 2.5, Y - 66, kx + 2.5, Y - 77, BARK, 1, 3.2);
      mat(196, 262, 24); glow(196, 242, 50, 44, GOLD, 0.5); sage(196, 242, 12, now);
    },

    refuse({ s, now }) {
      const F = 204, X = [46, 108, 170, 232, 294, 356], Y0 = 214, a = X.map((_, n) => ramp(s, 0.7 + n * 0.95, 1.7 + n * 0.95)), ok = ramp(s, 6.4, 7.8); room(F, now);
      // 一张长案，六样东西一样一样被推到后面、暗下去：馊饭、烂鱼、坏肉、颜色难看的、一半焦一半生的、切得乱七八糟又没有酱的。他面前只留一碗好的
      path([[26, Y0 - 34], [374, Y0 - 34], [392, Y0], [8, Y0]]); g.closePath(); fill('#2a2a34'); ink(GOLD, 0.9, 1.1); g.beginPath(); g.rect(8, Y0, 384, 5); fill(BROWN); ink(GOLD, 0.95, 1); for (const q of [18, 200, 382]) seg(q, Y0 + 5, q, Y0 + 20, GOLD, 0.9, 2.2);
      X.forEach((x, n) => { const y = Y0 - 4 - 22 * a[n]; dim(1 - 0.62 * a[n], () => {
        if (n === 0) { bowl(x, y, 12, 0); ell(x, y - 9.6, 10, 6, 0, Math.PI, TAU); fill('#8f9a5c'); wisp(x, y - 17, now, '166,190,110', 0.85, 14); }
        else if (n === 1) { plate(x, y - 2, 17); ell(x - 2, y - 7, 12, 4.4); fill('#5e6e66'); ink(COLD, 1, 0.9); path([[x + 9, y - 7], [x + 16, y - 11], [x + 16, y - 3]]); g.closePath(); fill('#5e6e66'); ink(COLD, 1, 0.9); wisp(x, y - 13, now, '166,190,110', 0.85, 14); }
        else if (n === 2) { plate(x, y - 2, 16); chunk(x, y - 3, 18, '#5a3440', '150,110,120'); for (const [dx, dy] of [[-4, -9], [3, -12], [5, -6]]) { ell(x + dx, y + dy, 1.5, 1.5); fill('#3f5a3a'); } wisp(x, y - 18, now, '166,190,110', 0.85, 12); }
        else if (n === 3) { bowl(x, y, 12, 0); ell(x, y - 9.6, 10, 6, 0, Math.PI, TAU); fill('#6a5a86'); for (const [dx, dy] of [[-4, -12], [3, -13], [0, -11]]) { ell(x + dx, y + dy, 1.6, 1.2); fill('#3f6a5a'); } }
        else if (n === 4) { bowl(x, y, 12, 0); ell(x, y - 9.6, 10, 6, 0, Math.PI, Math.PI * 1.5); g.lineTo(x, y - 9.6); fill('#101014'); ell(x, y - 9.6, 10, 6, 0, Math.PI * 1.5, TAU); g.lineTo(x, y - 9.6); fill('#e0a0a0'); }
        else { plate(x - 4, y - 2, 15); for (const P of [[[-14, -4], [-9, -13], [-5, -4]], [[-4, -4], [-3, -9], [4, -11], [2, -4]], [[4, -4], [9, -7], [7, -4]]]) { path(P.map(([dx, dy]) => [x - 4 + dx, y + dy])); g.closePath(); fill(MEAT); ink(MEATL, 0.9, 0.8); } ell(x + 19, y - 3, 6.5, 2.6); fill('#0a0e1c'); ink(GOLD, 0.9, 1); }
      }); });
      desk(252, 240, 16, 16); bowl(252, 240, 10, 0.9, ok, now); glow(252, 230, 30 * ok, 26 * ok, GOLD, 0.5 * ok); mat(200, 264, 24); glow(200, 246, 46, 38, GOLD, 0.5); sage(200, 246, 11.5, now);
    },

    measure({ s, now }) {
      const F = 204, a = ramp(s, 0.5, 3), b = ramp(s, 3.4, 6.6), tilt = -0.17 * a; room(F, now);
      // 后面案上摆着很多肉。秤的左边是饭、右边是他吃的肉，饭那一头沉。右边一个酒坛、一排喝过的杯子，他的光还是稳稳的
      desk(112, F - 14, 88, 20); for (let n = 0; n < 6; n++) { const x = 42 + n * 28; plate(x, F - 15, 12); chunk(x - 5, F - 16, 9); chunk(x + 4, F - 16, 9); chunk(x, F - 23, 9); }
      at(112, 258, 0, () => { seg(0, 0, 0, -40, GOLD, 1, 2.6); seg(-9, 0, 9, 0, GOLD, 1, 2.6); at(0, -40, tilt, () => seg(-30, 0, 30, 0, GOLD, 1, 2.4)); for (const e of [-1, 1]) { const px = e * 30 * Math.cos(tilt), py = -40 + e * 30 * Math.sin(tilt); for (const q of [-8, 8]) seg(px, py, px + q, py + 16, SHELL, 0.9, 0.8); g.beginPath(); g.arc(px, py + 16, 9, 0, Math.PI); g.closePath(); fill('#5a4428'); ink(GOLD, 1, 1.1); if (e < 0) { ell(px, py + 16, 8, 6.5, 0, Math.PI, TAU); fill('#f0ead2'); ink(SHELL, 1, 0.7); } else chunk(px, py + 16, 8); } });
      jar(336, 258, 48, 1); for (let n = 0; n < 5; n++) dim(cl(b * 5 - n), () => bowl(252 + n * 15, 258 - (n % 2) * 7, 5.5, 0));
      mat(200, 262, 24); seg(176, 256, 224, 256, GOLD, 0.8 * b, 1.6); glow(200, 240, 48, 40, GOLD, 0.5); sage(200, 240, 12, now);
    },

    market({ s, now }) {
      const F = 200, k = ramp(s, 0.5, 3.6), j = ramp(s, 3.8, 6.8), x = lerp(-10, 156, k); stage(now, F, []); seg(200, 40, 200, 300, PALE, 0.55, 1.4);
      // 左：街上的摊子，草棚下挂着一条条肉干，地上是酒坛。他的脚印从摊子前面直直走过去，没有停
      for (const q of [30, 152]) seg(q, F + 30, q, F - 62, BARK, 1, 3); path([[16, F - 58], [38, F - 80], [144, F - 80], [166, F - 58]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.3); for (let n = 1; n < 12; n++) seg(lerp(38, 144, n / 12), F - 79, lerp(20, 162, n / 12), F - 59, PALE, 0.3, 0.6); seg(34, F - 44, 148, F - 44, BARK, 1, 2.2);
      for (let n = 0; n < 6; n++) { const q = 50 + n * 17, h = 19 + (n % 3) * 6; seg(q, F - 44, q, F - 40, SHELL, 0.9, 0.8); g.beginPath(); g.roundRect(q - 3.2, F - 40, 6.4, h, 2); fill('#7a4636'); ink('226,156,126', 0.9, 0.8); }
      jar(58, F + 30, 36, 1); jar(92, F + 32, 28, 1); light(130, F + 14, 7.5, LAMP, 1);
      walk(-30, x - 6, 262, GOLD, 8, 0.75); glow(x, 248, 40, 34, GOLD, 0.45); sage(x, 248, 10.5, now);
      // 右：别的碗都撤走了，只留下那一碟姜
      desk(276, F + 22, 54, 26); for (let n = 0; n < 3; n++) dim(1 - j, () => bowl(236 + n * 22 - 60 * ease(cl(j * 1.6 - n * 0.2)), F + 22, 9, 0.25)); plate(310, F + 20, 13); for (const [dx, dy, rx, ry, r] of [[0, -4, 7, 3.4, 0.3], [6, -7, 4.2, 2.6, -0.5], [-6, -6.5, 3.8, 2.4, 0.8]]) { ell(310 + dx, F + 20 + dy, rx, ry, r); fill('#d9b46a'); ink('255,236,170', 0.95, 0.8); } glow(310, F + 14, 26 * j, 20 * j, GOLD, 0.5 * j);
      mat(364, 262, 20); glow(364, 244, 40, 34, GOLD, 0.45); sage(364, 244, 10.5, now);
    },

    offering({ s, now }) {
      const F = 204, eat = ramp(s, 0.8, 2.6), night = ramp(s, 2.6, 5), d = [0, 1, 2, 3].map((n) => ramp(s, 1 + n * 1.4, 1.6 + n * 1.4)); room(F, now); panes([200], 44, 262);
      // 左：国君分的祭肉（上面浮着金圈）。窗外月亮还没升起来，盘子已经空了
      g.save(); g.beginPath(); g.rect(40, 56, 78, 54); g.clip(); sky(1); K.moon(80, lerp(140, 86, night), 1); g.restore(); g.beginPath(); g.rect(40, 56, 78, 54); ink(GOLD, 0.8, 1.5);
      desk(84, F + 14, 38, 24); plate(84, F + 12, 26); band(84, F - 24, 8); dim(1 - eat, () => { chunk(72, F + 11, 12); chunk(86, F + 11, 12); chunk(98, F + 11, 11); chunk(80, F + 2, 11); });
      mat(156, 262, 20); glow(156, 244, 40, 34, GOLD, 0.45); sage(156, 244, 10.5, now);
      // 右：自家的祭肉。一颗石子是一天；到了第四颗，肉暗下去，推开了
      desk(300, F + 14 - 0, 38, 24); { const o = 16 * d[3]; dim(1 - 0.62 * d[3], () => { plate(300 + o, F + 12, 26); for (const [dx, dy, w] of [[-12, -1, 12], [2, -1, 12], [14, -1, 11], [-4, -10, 11]]) chunk(300 + o + dx, F + 12 + dy, w, d[3] > 0.5 ? '#5a4a52' : MEAT, d[3] > 0.5 ? COLD : MEATL); }); }
      for (let n = 0; n < 4; n++) dim(d[n], () => { ell(262 + n * 25, 256, 6, 4.2); fill(n < 3 ? '#cfc6aa' : '#4a5270'); ink(n < 3 ? SHELL : COLD, 1, 1); });
    },

    quiet({ s, now }) {
      const F = 204, w = ramp(s, 0.3, 1.2) * (1 - ramp(s, 1.8, 3.2)), w2 = ramp(s, 3.4, 4.2) * (1 - ramp(s, 4.6, 5.8)), dark = ramp(s, 3.4, 6); room(F, now); panes([200], 44, 262);
      // 左：吃饭。话才起了个头就收回去，两个人对着饭碗，中间没有话
      desk(100, F + 16, 34, 24); bowl(86, F + 16, 8.5, 0.8, 1, now); bowl(114, F + 16, 8.5, 0.8, 1, now); mat(40, 260, 20); mat(160, 260, 20, PALE, 0.7); wave(54, 232, 146, 232, now, GOLD, 0.9, w, 3); person(160, 242, 8.5); glow(40, 242, 44, 38, GOLD, 0.5); sage(40, 242, 11, now);
      // 右：睡觉。灯暗了，被子平铺在席子上，他的光在席子一头，低低的，没有声音
      mat(302, 250, 62); { const P = [[250, 244], [322, 244], [328, 256], [244, 256]]; path(P); g.closePath(); fill('#3a4668'); ink(LAMP, 0.85, 1.2); for (let q = 258; q < 322; q += 10) seg(q, 245, q + 3, 255, LAMP, 0.25, 0.6); }
      lamp(386, F + 34, 34, 1 - 0.88 * dark, now); wave(352, 232, 380, 214, now, GOLD, 0.8, w2, 2.4);
      g.fillStyle = `rgba(5,8,18,${0.34 * dark})`; g.fillRect(201, 40, R - 201, 300);
      glow(346, 243, 34, 26, GOLD, 0.4 - 0.15 * dark); sage(346, 243, 9.5, now, 1 - 0.4 * dark);
    },

    taste({ s, now }) {
      const F = 204, a = [0, 1, 2].map((n) => ramp(s, 0.8 + n * 1.2, 2.2 + n * 1.2)), d = ramp(s, 4.8, 6.4), SRC = [[180, F + 2], [230, F + 2], [278, F + 2]], COL = ['#c8b078', '#7aa860', '#a8d890']; room(F, now);
      // 案上是粗饭、菜汤和瓜。每一样先拿出一点，放进旁边的小碟里；他的光低下去
      desk(230, F + 12, 78, 28); bowl(180, F + 12, 12, 0); ell(180, F + 2.4, 10, 6, 0, Math.PI, TAU); fill('#a8966a'); for (const [dx, dy] of [[-4, -4], [2, -5], [5, -2], [-1, -2]]) { ell(180 + dx, F + 2 + dy, 1.1, 0.8); fill('#5a4a2a'); }
      bowl(230, F + 12, 12, 0); ell(230, F + 2.6, 10, 2.8); fill('#4f7a48'); ink('170,220,150', 0.8, 0.7); wisp(230, F - 2, now, LAMP, 0.5, 14, 2);
      ell(280, F + 3, 16, 9); fill('#3f7a4c'); ink('190,240,190', 0.95, 1.1); for (const q of [-9, -3, 3, 9]) { g.beginPath(); g.ellipse(280, F + 3, Math.abs(q), 9, 0, q < 0 ? Math.PI / 2 : -Math.PI / 2, q < 0 ? Math.PI * 1.5 : Math.PI / 2); ink('190,240,190', 0.5, 0.8); }
      plate(346, F + 34, 17); glow(346, F + 28, 34 * d, 24 * d, GOLD, 0.55 * d);
      SRC.forEach(([x, y], n) => { const u = a[n], tx = 337 + n * 9, ty = F + 31; if (u > 0.01) { ell(lerp(x, tx, u), lerp(y, ty, u) - Math.sin(Math.PI * u) * 26, 2.6, 2.2); fill(COL[n]); } });
      mat(92, 262, 26); bowbar(92, 258, d, 20); glow(92, 240 + 6 * d, 46, 38, GOLD, 0.5); sage(92, 240 + 6 * d, 12, now);
    },

    askew({ s, now }) {
      const F = 204, k = ramp(s, 0.5, 3.6), x = lerp(96, 168, k); room(F, now);
      // 两边的席子端端正正，人都坐在席子上；中间这一张是歪的，空着。他从旁边走到跟前就停住，站在席子外面，没有坐上去
      for (const x of [66, 334]) { mat(x, 254, 26, PALE, 0.75); person(x, 236, 8.5); }
      at(214, 250, 0.36, () => mat(0, 0, 30));
      walk(96, x - 6, 232, GOLD, 8, 0.75); glow(x, 218, 40, 36, GOLD, 0.5); sage(x, 218, 12, now);
    },

    feast({ s, now }) {
      const F = 166, B0 = 240, out = ramp(s, 3.8, 6.4), x = lerp(132, 224, out), y = lerp(B0 - 38, 246, out); stage(now, F, FAR); home(112, B0, 96, 78);
      // 敞开的屋里是酒坛和杯子。拄拐杖的老人一个一个走出去了；他等在后面，最后才出来
      jar(108, B0 - 14, 34, 1); for (const [q, t] of [[84, B0 - 12], [132, B0 - 10], [96, B0 - 2]]) bowl(q, t, 5, 0.4);
      for (const [q, t] of [[40, B0 - 12], [62, B0 - 40], [176, B0 - 44]]) { mat(q, t + 12, 14, PALE, 0.6); person(q, t, 7); }
      for (let n = 0; n < 3; n++) { const u = ramp(s, 0.4 + n * 0.9, 2.8 + n * 0.9), ex = lerp(150 + n * 14, 346 - n * 44, u), ey = lerp(B0 - 10 - n * 3, 248 - n * 2, u); walk(210, ex - 8, ey + 11, PALE, 9, 0.55); at(ex + 10, ey + 12, 0.13 + Math.sin(now * 3 + n) * 0.05 * (u < 1 ? 1 : 0), () => seg(0, 0, 0, -34, BARK, 1, 2.4)); light(ex, ey, 8, LAMP, 0.95); }
      if (out > 0.05) steps([[136, B0 - 26], [x - 4, y + 12]], 1, 6, GOLD, 0.75); glow(x, y, 46, 40, GOLD, 0.5); sage(x, y, 11.5, now);
    },

    nuo({ s, now }) {
      const F = 208, T = F - 36, up = ramp(s, 0.3, 2.2), sy = lerp(T - 26, T + 8, up); sky(0.95); hills(F - 6, L, R, 0.8); ground(F);
      // 朝南的屋子：台基上两道台阶，左西右东。驱疫鬼的队伍举着火把、敲着鼓从门前过；他站在东边（右）的台阶上，礼帽浮在头上
      g.beginPath(); g.rect(98, T - 60, 204, 60); fill('#0c1327'); glow(200, T - 24, 60, 36, ORA, 0.28); for (const q of [102, 166, 234, 298]) { g.beginPath(); g.rect(q - 4, T - 60, 8, 60); fill('#2a3960'); ink(PALE, 0.85, 0.9); }
      path([[70, T - 58], [104, T - 94], [296, T - 94], [330, T - 58]]); g.closePath(); fill(WALL); ink(PALE, 0.95, 1.4); for (let n = 1; n < 20; n++) seg(lerp(104, 296, n / 20), T - 93, lerp(74, 326, n / 20), T - 59, PALE, 0.3, 0.6); seg(102, T - 95, 298, T - 95, GOLD, 0.9, 2);
      g.beginPath(); g.rect(84, T, 232, F - T); fill('#1a2544'); ink(PALE, 0.85, 1.2); for (const X of [128, 272]) for (let n = 0; n < 4; n++) { g.beginPath(); g.rect(X - 20, T + n * 9, 40, 9); fill('#263258'); ink(GOLD, 0.75, 1); }
      glow(272, sy, 50, 44, GOLD, 0.5); sage(272, sy, 11.5, now); mian(272, sy - 21, 0.84, 1);
      for (let n = 0; n < 8; n++) { const x = mod(now * 16 + s * 6 + n * 66, 560) - 80, y = 252 + (n % 2) * 8; if (n % 3 === 1) { ell(x - 11, y - 2, 6.5, 6.5); fill('#6a3d28'); ink(GOLD, 0.95, 1.1); seg(x - 4, y - 8, x - 9, y - 4 + Math.sin(now * 9 + n) * 3, SHELL, 0.9, 1.2); } else { seg(x + 6, y - 2, x + 9, y - 20, BARK, 1, 2); glow(x + 9, y - 26, 22, 22, ORA, 0.5); flame(x + 9, y - 20, 10, 3.2, now, n); } light(x, y, 6.5, LAMP, 1); }
    },

    regards({ s, now }) {
      const F = 122, C = bez(206, 270, 262, 196, 318, F + 4, 30), k = ramp(s, 1.4, 7) * 0.6, d = Math.max(bump(s, 0.5, 2), bump(s, 2.6, 4.1)), [mx, my] = along(C, k); sky(1); plane(F);
      // 路通到远处别国的朋友那里（地平线上那间亮着灯的小屋，路边的石头是国界）。受托的人上路了；他在后面拜了两次，地上两道金线
      hut(330, F + 2, 0.42, 1); light(312, F, 3.2, LAMP, 0.95); for (const [q, z] of [[-60, 1.2], [-190, 1.5], [60, 1], [470, 1.2], [600, 1.5]]) tree(q, F + 8, z, now); { const E = (e) => C.map(([x, y], n) => [x + e * lerp(15, 2, n / 30), y]); path([...E(-1), ...E(1).reverse()]); g.closePath(); fill(`rgb(${DARK})`); path(E(-1)); ink(PALE, 0.5, 1); path(E(1)); ink(PALE, 0.5, 1); } stone(250, 178, 8); stone(322, 150, 6);
      steps(C, k, 22, LAMP, 0.6); wave(164, 232, 200, 250, now, GOLD, 0.9, ramp(s, 0.2, 1.2) * (1 - ramp(s, 1.6, 2.6)), 2.6); glow(mx, my - 8, 30, 26, LAMP, 0.3); person(mx, my - 8, lerp(8.5, 5.5, k / 0.6), 0.55);
      mat(148, 262, 24); seg(130, 255, 166, 255, GOLD, ramp(s, 1.2, 2), 2.2); seg(130, 261, 166, 261, GOLD, ramp(s, 3.3, 4.1), 2.2); glow(148, 236 + 6 * d, 50, 42, GOLD, 0.5); sage(148, 236 + 6 * d, 12, now);
    },

    medicine({ s, now }) {
      const F = 204, k = ramp(s, 0.4, 2.6), d = bump(s, 2.6, 4.2), say = ramp(s, 4.4, 5.8), px = lerp(92, 226, k), py = lerp(238, F + 18, k) - Math.sin(Math.PI * k) * 16; room(F, now);
      // 季康子（紫，礼帽浮在上方）送来的药：一个盖着盖的小罐，一束草药。他拜了，收下；罐子的盖没有打开，杯子扣着
      mat(64, 256, 24, KING); glow(64, 236, 44, 40, KING, 0.4); light(64, 236, 10.5, KING, 1); mian(64, 218, 0.85, 1);
      desk(226, F + 18, 30, 24); jar(px, py, 22, 1); seg(px - 4.5, py - 22.5, px + 4.5, py - 22.5, GOLD, 1, 3.2); for (let e = -2; e <= 2; e++) seg(px + 19, py, px + 19 + e * 3, py - 15, '150,214,150', 0.95, 1.1); seg(px + 15, py - 5, px + 23, py - 5, SHELL, 1, 1.4);
      dim(say, () => at(203, F + 18, Math.PI, () => bowl(0, 6.5, 5.5, 0)));
      mat(306, 262, 26); bowbar(306, 258, ramp(s, 3.2, 4), 20); wave(292, 232, 84, 230, now, GOLD, 0.9, say, 3.2); glow(306, 240 + 6 * d, 50, 42, GOLD, 0.5); sage(306, 240 + 6 * d, 12, now);
    },

    fire({ s, now, p, B }) {
      const F = 184, ak = p.ask, go = B.p.ask ? 1 : 0, fl = (go ? 1 : ramp(s, 0.2, 2.4)) * (1 - 0.5 * ak), G0 = 238, P = [[236, 240], [150, 258], [30, 248]], x = go ? lerp(440, 282, ramp(s, 0.3, 2.4)) : 440; stage(now, F, SIDE);
      // 马棚：柱子、草顶、食槽，顶上着了火。三个人提着水桶。后来他回来了（礼帽还浮在头上），他的话一句一句只到人那里；马就拴在他旁边，没有一句话过去
      for (const q of [66, 128, 190]) seg(q, G0, q, G0 - 62, BARK, 1, 3.4); g.beginPath(); g.rect(84, G0 - 15, 62, 10); fill(BROWN); ink(GOLD, 0.95, 1); seg(66, G0 - 32, 190, G0 - 32, BARK, 1, 2);
      path([[44, G0 - 58], [78, G0 - 92], [178, G0 - 92], [212, G0 - 58]]); g.closePath(); fill('#3a3020'); ink('200,160,110', 0.95, 1.3); for (let n = 1; n < 14; n++) seg(lerp(78, 178, n / 14), G0 - 91, lerp(48, 208, n / 14), G0 - 59, '200,160,110', 0.35, 0.7);
      glow(128, G0 - 92, 130 * fl, 96 * fl, ORA, 0.55 * fl); for (let n = 0; n < 9; n++) flame(56 + n * 18, G0 - 62 - (4 - Math.abs(n - 4)) * 6.5, (26 + (n % 3) * 14) * fl, 7, now, n); for (let n = 0; n < 5; n++) { const u = mod(now * 0.3 + n / 5, 1); g.beginPath(); for (let q = 0; q <= 40; q += 4) g.lineTo(80 + n * 24 + Math.sin(q * 0.16 + now + n) * 6, G0 - 110 - u * 50 - q); ink(COLD, 0.5 * fl * (1 - u), 1.6); }
      seg(372, 236, 372, 210, BARK, 1, 3); seg(372, 214, 352, 200, SHELL, 0.8, 1); horse(326, 236, 0.72, 0.5);
      P.forEach(([q, t], n) => { const u = go ? ramp(s, 2.4 + n, 3.6 + n) : 0, bob = Math.abs(Math.sin(now * 5 + n * 2)) * 2.4 * (1 - ak); wave(x - 13, 246, q + 11, t - 4, now + n, GOLD, 0.9, u, 3); path([[q + 9, t + 2 - bob], [q + 19, t + 2 - bob], [q + 17.5, t + 12 - bob], [q + 10.5, t + 12 - bob]]); g.closePath(); fill(BROWN); ink(GOLD, 0.95, 1); seg(q + 10, t + 4.5 - bob, q + 18, t + 4.5 - bob, '120,180,240', 0.9, 1.4); person(q, t - bob, 8, u); });
      if (go) { glow(x, 250, 50, 42, GOLD, 0.5); sage(x, 250, 12, now); mian(x, 229, 0.82, 1); }
    },

    gifts({ s, now }) {
      const F = 204, a = [0, 1, 2].map((n) => ramp(s, 0.4 + n * 2.3, 2.4 + n * 2.3)), up = ramp(s, 3.8, 5.2); room(F, now); panes([133, 267]);
      // 三样都是国君给的（上面浮着小金圈）。左：熟食，他先把席子摆正，再尝一口
      at(48, 258, 0.32 * (1 - ramp(s, 0.4, 1.6)), () => mat(0, 0, 24)); desk(98, F + 10, 22, 24); bowl(98, F + 10, 10, 0.85, 1, now); band(98, F - 30, 7);
      if (a[0] > 0.9) { const u = mod(now * 0.5, 1); light(lerp(92, 58, u), lerp(F, 236, u), 1.8, GOLD, 1 - u); } glow(48, 240, 40, 34, GOLD, 0.5); sage(48, 240, 10, now);
      // 中：生肉，在鼎里煮熟了，先端到上面供给祖先（橙色的空圈）
      dim(0.3 + 0.7 * a[1], () => { ding(200, 258, 0.85); for (const q of [-7, 0, 7]) flame(200 + q, 258, 13 * a[1], 3.2, now, q); wisp(200, 220, now, LAMP, 0.5 * a[1], 14); band(236, 222, 7); });
      desk(200, 122, 24, 12); dash(() => ring(200, 96, 9.5, ORA, 1, 1.7), [4, 3]); dim(ramp(s, 3.4, 4), () => bowl(200, lerp(214, 122, up), 7.5, 0.9, 1, now)); glow(200, 104, 36 * up, 32 * up, ORA, 0.4 * up);
      // 右：活的牲畜，圈起来养着，旁边放着草料
      dim(0.3 + 0.7 * a[2], () => { for (const q of [284, 318, 352, 386]) seg(q, 260, q, 226, BARK, 1, 2.6); seg(280, 234, 390, 234, BARK, 1, 2); sheep(330, 258, 1.05, now); seg(280, 247, 390, 247, BARK, 1, 2); for (let e = -3; e <= 3; e++) seg(368, 260, 368 + e * 3, 250 - (3 - Math.abs(e)), '150,214,150', 0.9, 1); band(330, 208, 7); });
    },

    dine({ s, now }) {
      const F = 204, k = ramp(s, 0.6, 3.6), e = ramp(s, 1.6, 6.8); room(F, now);
      // 右：国君（紫，金圈）从每样菜里拿出一点，放进旁边的小碟里祭；左：他的饭碗已经动了，先吃了起来
      block(318, 146, 52, F + 2, GOLD); mat(322, 146, 26, KING); king(322, 120, 11);
      desk(292, F + 18, 46, 26); for (const [n, q] of [268, 292, 316].entries()) { bowl(q, F + 18, 9.5, 0.9, 1, now); const u = cl(k * 1.6 - n * 0.3); if (u > 0.01) { ell(lerp(q, 222 + n * 7, u), lerp(F + 8, F + 38, u) - Math.sin(Math.PI * u) * 22, 2.6, 2.2); fill(['#f0ead2', MEAT, '#7aa860'][n]); } }
      plate(229, F + 41, 15); glow(229, F + 36, 30 * k, 22 * k, GOLD, 0.5 * k);
      desk(118, F + 22, 24, 24); bowl(118, F + 22, 11, lerp(0.95, 0.35, e), 1, now); if (e > 0.02 && e < 0.98) { const u = mod(now * 0.9, 1); light(lerp(112, 74, u), lerp(F + 10, 240, u), 2, GOLD, 1 - u); }
      mat(62, 262, 24); glow(62, 242, 48, 40, GOLD, 0.5); sage(62, 242, 12, now);
    },

    sick({ s, now }) {
      const F = 204, k = ramp(s, 0.4, 2.4), v = ramp(s, 2.4, 5.4), Y = 242, o = -34 * (1 - k); room(F, now);
      // 右边是东。他病着，光很弱，在席子东头；朝服平铺在席上，大带从上面拖到席子外面。国君（紫，金圈）从西边进来看他
      lamp(350, F + 10, 40, 1, now); mat(206, Y, 100);
      dim(k, () => { path([[134, Y - 5 + o], [244, Y - 5 + o], [249, Y + 5 + o], [129, Y + 5 + o]]); g.closePath(); fill(CHAO); ink(GOLD, 1, 1.3); for (const q of [150, 170, 210, 230]) seg(q, Y - 4 + o, q - 1, Y + 4 + o, GOLD, 0.3, 0.6); seg(241, Y - 5 + o, 246, Y + 5 + o, GOLD, 1, 2.8); seg(132, Y - 5 + o, 127, Y + 5 + o, GOLD, 0.8, 1.6);
        path([[192, Y - 6 + o], [189, Y + 6 + o], [180, Y + 13], [158, Y + 17], [134, Y + 15]]); ink('226,182,92', 1, 4.4); });
      glow(284, Y - 8, 34, 28, GOLD, 0.3); sage(284, Y - 8, 10, now, 0.6);
      king(lerp(-30, 62, v), 232, 11);
    },

    summon({ s, now }) {
      const F = 178, Y = 240, k = ramp(s, 1.4, 6.6), x = lerp(112, 300, k), w = ramp(s, 0.2, 1.4) * (1 - ramp(s, 2.6, 4)), hx = lerp(196, 150, ramp(s, 0.5, 7.8)); stage(now, F, [[-200, 1.9], [-340, 1.5]]);
      // 远处宫里召他。院子里车还没套好：车辕搁在地上，马刚牵过来。他的脚印已经到了路上，走出去好远
      hall(350, F, 0.5); light(350, F - 17, 5.5, KING, 1); band(350, F - 29, 5.5); track([[L, Y + 8], [R, Y + 8]], 34); wave(338, F - 12, 132, Y - 18, now, KING, 0.85, w, 3);
      hut(-6, F + 8, 1.2, 1); wagon(64, 218, 0.95); horse(hx, 218, 0.62, s * 2.2); seg(hx + 26, 186, hx + 44, 198, SHELL, 0.9, 1); person(hx + 48, 204, 7);
      walk(112, x - 6, Y + 12, GOLD, 9, 0.8); glow(x, Y - 2, 50, 44, GOLD, 0.5); sage(x, Y - 2, 12, now);
    },

    temple({ s, now }) {
      const F = 214, seq = cl((s - 0.3) / 5.6) * 5, xs = [70, 134, 200, 266, 332], lit = xs.map((_, n) => cl(seq - n)), Y = F - 6, i = Math.min(4, Math.floor(seq)), f = seq >= 5 ? 1 : mod(seq, 1), x = lerp(i ? xs[i - 1] : 22, xs[i], ease(f * 1.6)), y = F + 24;
      sky(0.4); g.fillStyle = '#141d38'; g.fillRect(L, -400, R - L, 400 + F); for (let q = 102 - 132 * 4; q < R; q += 132) { g.fillStyle = '#26345a'; g.fillRect(q - 5, -400, 10, 400 + F); seg(q - 5, -400, q - 5, F, PALE, 0.4, 0.9); seg(q + 5, -400, q + 5, F, PALE, 0.4, 0.9); } seg(L, 30, R, 30, GOLD, 0.5, 1.4); ground(F); for (const q of [-300, -150, 540, 700]) lamp(q, F + 4, 70, 1, now);
      // 太庙里的东西一样一样摆着（和第三篇那一幕同一个样子）：鼎、钟、供桌、磬、灯。他走到哪一样前面，就问哪一样
      g.beginPath(); g.rect(30, Y, 340, 9); fill('#27324f'); ink(PALE, 0.95, 1.3); xs.forEach((q, n) => glow(q, Y - 30, 40, 46, GOLD, 0.5 * lit[n]));
      dim(0.5 + 0.5 * lit[0], () => ding(70, Y, 1)); dim(0.5 + 0.5 * lit[1], () => { rack(116, 152, Y - 58, Y); zhong(126, Y - 58, 26, lit[1] * 0.6); zhong(143, Y - 58, 21, lit[1] * 0.6); });
      dim(0.5 + 0.5 * lit[2], () => { desk(200, Y - 22, 24, 22); bowl(190, Y - 22, 7, 0.9, lit[2], now); bowl(210, Y - 22, 7, 0.9, lit[2], now); }); dim(0.5 + 0.5 * lit[3], () => { rack(248, 284, Y - 58, Y); qing(258, Y - 58, 11, lit[3] * 0.6); qing(276, Y - 58, 9, lit[3] * 0.6); }); lamp(332, Y, 54, lit[4], now);
      xs.forEach((q, n) => { if (lit[n] > 0.01) { seg(q, y + 10, q, lerp(y + 10, Y + 10, lit[n]), GOLD, 0.8, 1.1); ell(q, y + 10, 2.4, 2.4); fill('rgba(240,176,58,1)'); } });
      seg(22, y + 10, x, y + 10, GOLD, 0.6, 1.4); glow(x, y, 36, 30, GOLD, 0.5); sage(x, y, 8, now);
    },

    funeral({ s, now }) {
      const F = 124, k = ramp(s, 1.4, 4.4), j = ramp(s, 4.2, 6.6), Y = 218, x = lerp(36, 168, k); sky(0.9); plane(F);
      // 蓝白的空圈是去世的朋友。远处一家家亮着灯，通过来的小路都是空的，没有人来。他走过来，一条金线接上去，身边放下叠好的麻衣，点起一盏灯
      for (const [q, t, w] of [[40, 152, 0.6], [160, 146, 0.5], [344, 150, 0.6], [-90, 154, 0.7], [480, 152, 0.7]]) hut(q, t, w, 1);
      dash(() => { for (const [q, t] of [[40, 156], [160, 150], [344, 154]]) { path(bez(q, t, lerp(q, 238, 0.5), 184, 238, Y - 28, 14)); ink(PALE, 0.42, 1.2); } }, [3, 5]);
      mat(238, Y + 10, 28, PALE, 0.8); dash(() => ring(238, Y - 12, 11, LAMP, 1, 1.9), [4, 3]); lamp(284, Y + 12, 30, j, now); dim(j, () => folded(204, Y + 32, 10));
      walk(20, x - 8, Y + 14, GOLD, 9, 0.75); line([[x + 13, Y - 4], [226, Y - 11]], j, GOLD, 0.95, 2); glow(238, Y - 12, 46 * j, 42 * j, GOLD, 0.45 * j); glow(x, Y, 50, 44, GOLD, 0.5); sage(x, Y, 12, now);
    },

    presents({ s, now }) {
      const F = 182, a = ramp(s, 0.4, 2.8), b = ramp(s, 3.2, 5), d = ramp(s, 5, 6.2), cx = lerp(-130, 62, a), fx = lerp(470, 356, b); stage(now, F, SIDE);
      // 左：朋友送来一辆车、一匹马，他收下，光一动不动；右：朋友送来一盘祭肉，他拜下去，地上一道金线
      glow(cx + 30, 240, 80 * a, 44 * a, LAMP, 0.18 * a); cart(cx, 264, 0.85, a < 1 ? s * 5 : 0.7, a < 1 ? s * 2.2 : 0); person(cx - 34, 236, 8);
      desk(300, 234, 18, 20); dim(b, () => { plate(300, 232, 15); chunk(294, 231, 11); chunk(305, 231, 10); chunk(300, 223, 10); }); glow(300, 222, 30 * b, 24 * b, GOLD, 0.45 * b); person(fx, 238, 8);
      mat(206, 260, 26); bowbar(214, 257, d, 20); glow(206 + 8 * b, 236 + 6 * d, 50, 42, GOLD, 0.5); sage(206 + 8 * b, 236 + 6 * d, 12, now);
    },

    athome({ s, now }) {
      const F = 204, T = F - 92, k = ramp(s, 2, 5); room(F, now);
      // 在家：朝服挂在横杆上，礼帽放在架子上，被子叠在睡觉的席子一头。礼帽从他头上摘下来放到架子上，他的光松松地散开，人也没有坐在席子正中间
      mat(70, 252, 52); folded(34, 250, 15, LAMP, '#3a4668'); lamp(118, F + 8, 30, 1, now);
      bar(304, 380, T, F); gar(342, T, 48, 78, CHAO, GOLD, { trim: '226,182,92' }); desk(274, F - 2, 13, 30); { const u = ramp(s, 0.4, 2.6); mian(lerp(194, 274, u), lerp(220, F - 2, u) - Math.sin(Math.PI * u) * 24, 0.95, 1); }
      mat(206, 262, 30); glow(194, 242, lerp(40, 92, k), lerp(34, 66, k), GOLD, 0.5); sage(194, 242 + Math.sin(now * 1.2) * 1.2, 12.5, now);
    },

    meet({ s, now }) {
      const F = 190, X = [84, 200, 316], a = X.map((_, n) => ramp(s, 0.6 + n * 1.6, 1.8 + n * 1.6)), dip = Math.max(...X.map((_, n) => bump(s, 0.6 + n * 1.6, 2.4 + n * 1.6)), ramp(s, 5.6, 6.4)); stage(now, F, FAR);
      // 从左到右：身旁叠着麻衣的（穿丧服的人）、礼帽浮在头上的（官员）、拄着杖的（盲人）。他对每一个都低下去，光收得紧紧的
      folded(60, F + 14, 10); light(84, F + 2, 8, LAMP, 1); light(200, F + 2, 8.5, KING, 1); mian(200, F - 13, 0.78, 1); at(329, F + 16, 0.14 + Math.sin(now * 3) * 0.04, () => seg(0, 0, 0, -38, BARK, 1, 2.4)); light(316, F + 2, 8, LAMP, 0.85);
      X.forEach((x, n) => { line([[200 + (x - 200) * 0.12, 236], [x + (200 - x) * 0.08, F + 15]], a[n], GOLD, 0.85, 1.6); ring(x, F + 2, 13.5, GOLD, 0.7 * a[n], 1.2); });
      mat(200, 264, 26); bowbar(200, 261, ramp(s, 1, 1.8), 20); glow(200, 244 + 5 * dip, lerp(54, 34, a[0]), lerp(46, 30, a[0]), GOLD, 0.5); sage(200, 244 + 5 * dip, 12, now);
    },

    crossbar({ s, now }) {
      const Y = 208, k = ease(cl((s - 0.3) / 6.2)), xm = lerp(370, 30, k), xt = xm + 186, near = (x) => cl(1 - Math.abs(x - 214) / 66), ln = Math.max(near(xm), near(xt)), cx = 116, cy = Y + 18, sx = cx + 2 + 13 * ln, sy = cy - 48 + 6 * ln; sky(1); plane(118); for (const [q, z] of ROW) tree(q, 128, z, now); track([[L, Y], [R, Y]], 44);
      for (let n = 0; n < 9; n++) { const q = mod(n * 70 - k * 340, 630) - 110; seg(q, Y + 30, q + 16, Y + 30, PALE, 0.35, 1.1); }
      // 车在走。路边先过来一个穿丧服的人（身旁叠着麻衣），又过来一个背图册的人（一摞捆好的木板）；每到跟前，车上的光就往前俯到横木上
      folded(xm - 21, 264, 9); light(xm, 252, 7.5, LAMP, 1);
      for (let m = 0; m < 3; m++) { g.beginPath(); g.rect(xt - 26, 240 + m * 5, 15, 4); fill('#6a5236'); ink(GOLD, 0.9, 0.8); } seg(xt - 18.5, 238, xt - 18.5, 256, SHELL, 0.85, 0.9); light(xt, 252, 7.5, LAMP, 1);
      cart(cx, cy, 0.9, k * 42, k * 19); seg(cx + 13, cy - 34, cx + 27, cy - 34, GOLD, 1, 2.8);
      if (ln > 0.02) seg(sx + 8, sy + 9, near(xm) > near(xt) ? xm : xt, 243, GOLD, 0.55 * ln, 1.2);
      glow(sx, sy, 44, 38, GOLD, 0.5); sage(sx, sy, 10.5, now);
    },

    banquet({ s, now }) {
      const F = 204, k = ramp(s, 0.4, 3.4), up = ramp(s, 3, 4.8), y = lerp(240, 208, up); room(F, now);
      // 菜一样一样端上来，摆了满满一案。他从席子上站起来（席上留下一圈），朝主人那边致意
      desk(216, F + 14, 88, 28); glow(216, F + 2, 110 * k, 32 * k, ORA, 0.28 * k);
      for (let n = 0; n < 6; n++) { const u = ease(cl(k * 1.8 - n * 0.14)), x = lerp(450, 148 + n * 27, u); if (n === 2) ding(x, F + 14, 0.5); else if (n === 4) jar(x, F + 14, 24, 1); else bowl(x, F + 14, 9.5, 0.95, u, now); }
      mat(352, 258, 24, PALE, 0.75); person(352, 238, 10);
      mat(66, 260, 26); ring(66, 240, 12, GOLD, 0.4 * up, 1); dash(() => line([[82, y + 2], [338, 236]], ramp(s, 4.6, 6.2), GOLD, 0.6, 1.2), [2, 5]); glow(66, y, lerp(56, 36, up), lerp(48, 32, up), GOLD, 0.5); sage(66, y, 12, now);
    },

    storm({ s, now }) {
      const F = 150, a = ramp(s, 0.2, 2), t = ramp(s, 1.6, 3.4); sky(1 - 0.7 * a); plane(F);
      // 云压下来；雷是云底下一圈一圈往外炸开的短线（声音，不画闪电），大风横着刮，树都倒向一边。他在屋前坐直了，光收得紧紧的
      g.save(); g.translate(0, 64); K.clouds(a); g.restore(); g.save(); g.translate(70, 98); K.clouds(a * 0.85); g.restore();
      for (const [bx, by, ph0] of [[150, 84, 0], [292, 112, 0.5], [-120, 96, 0.3], [560, 100, 0.7]]) for (let m = 0; m < 2; m++) { const u = mod(now * 0.7 + ph0 + m / 2, 1), r0 = 16 + u * 44; for (let n = 0; n < 9; n++) { const q = Math.PI * (0.14 + (0.72 * n) / 8); seg(bx + Math.cos(q) * r0, by + Math.sin(q) * r0 * 0.8, bx + Math.cos(q) * (r0 + 9), by + Math.sin(q) * (r0 + 9) * 0.8, LAMP, 0.9 * a * (1 - u), 2.2); } }
      for (const [x, h] of [[64, 62], [128, 46], [-80, 60], [-230, 52], [470, 56], [620, 50]]) { const b = 17 * a + Math.sin(now * 5 + x) * 3 * a; g.beginPath(); g.moveTo(x, F + 34); g.quadraticCurveTo(x, F + 34 - h * 0.6, x - b, F + 34 - h); ink(BARK, 1, 3); for (const [dx, dy, r] of [[-8, 2, 10], [6, -2, 11], [-2, -12, 13]]) { ell(x - b * 1.35 + dx, F + 34 - h + dy, r, r * 0.8); fill('#1b3548'); ink(LEAF, 0.85, 1); } }
      for (let n = 0; n < 24; n++) { const [r1, r2, r3] = RND[n + 60], y = 112 + r2 * 160, x = R - mod(r1 * 1240 + now * (260 + r3 * 160), 1240); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 20, y - 3, x - 46 - r3 * 30, y + 2); ink(PALE, 0.5 * a, 1); if (n % 4 === 0) { ell(x - 10, y + 6, 3.4, 1.8, now * 6 + n); fill(`rgba(${LEAF},${0.8 * a})`); } }
      hut(312, 238, 1.25, 1); mat(224, 262, 24); ring(224, 242 - 4 * t, 18, GOLD, 0.8 * t, 1.4); glow(224, 242 - 4 * t, lerp(66, 32, t), lerp(54, 28, t), GOLD, 0.5); sage(224, 242 - 4 * t, lerp(12.5, 10.5, t), now);
    },

    mount({ s, now, p, B }) {
      const Y = 214, rd = p.ride, go = B.p.ride ? 1 : 0, up = go ? 1 : ramp(s, 1.2, 3.6), st = go ? 1 : ramp(s, 3.6, 5), cx = 150, cy = Y + 18, sx = lerp(104, cx - 2, up), sy = lerp(cy + 14, cy - 60, up); sky(1); plane(118);
      for (const [q, z] of ROW) tree(go ? mod(q - now * 40 + 420, 1240) - 420 : q, 128, z, now); track([[L, Y], [R, Y]], 44);
      if (go) for (let n = 0; n < 9; n++) { const q = mod(n * 70 - now * 60, 630) - 110; seg(q, Y + 31, q + 16, Y + 31, PALE, 0.4 * rd, 1.1); }
      cart(cx, cy, 1, go ? now * 5 : 0.7, go ? now * 2.2 : 0);
      // 上车：带子从车栏上垂下来，他拉着它上去，先站直（一条竖直的金线）。车走起来以后，他只往正前方看，一条线直直向前
      g.beginPath(); g.moveTo(cx - 19, cy - 27); g.quadraticCurveTo(lerp(cx - 36, cx - 16, up), lerp(cy - 2, cy - 40, up), sx + 5, sy + 7); ink(SHELL, 0.95, 1.7);
      seg(sx, sy - 25, sx, sy + 17, GOLD, 0.9 * st * (1 - 0.5 * rd), 1.7);
      { const P = [[sx + 14, sy], [R, sy]]; line(P, rd, GOLD, 0.8, 1.8); if (rd > 0.5) for (let m = 0; m < 5; m++) light(sx + 14 + mod(now * 70 + m * 90, 450), sy, 2.2, GOLD, 0.9); }
      glow(sx, sy, 46, 40, GOLD, 0.5); sage(sx, sy, 11, now);
    },

    ridge({ s, now, B }) {
      const ph = B.p.ph ?? 0, RID = [[L, 236], [-60, 214], [60, 186], [150, 150], [214, 128], [262, 120], [318, 132], [372, 160], [470, 196], [R, 230]], come = ph === 0 ? ramp(s, 0, 1.4) : 1, zd = ph === 2 ? ramp(s, 0.3, 1.2) : 0;
      const ry = (x) => { for (let n = 1; n < RID.length; n++) if (x <= RID[n][0]) { const [x0, y0] = RID[n - 1], [x1, y1] = RID[n]; return lerp(y0, y1, (x - x0) / (x1 - x0)); } return 230; };
      sky(1); hills(214, L, R, 0.5);
      // 山梁上四只母野鸡。有人来了，它们一下子飞起来，盘旋一阵，换了个地方落下；他朝它们说话；子路（稍大的蓝白）拱了拱手，它们扇了几下翅膀，飞远了
      path([...RID, [R, 400], [L, 400]]); g.closePath(); fill('#141f3b'); ink(PALE, 0.9, 1.5); for (let n = 1; n < 8; n++) { path(RID.map(([x, y]) => [x, y + n * n * 2.1])); ink(PALE, 0.15, 0.6); } for (let n = 0; n < 26; n++) { const [r1, r2] = RND[n + 100], x = L + r1 * (R - L); seg(x, ry(x), x + (r2 - 0.5) * 5, ry(x) - 4 - r2 * 4, LEAF, 0.55, 0.9); }
      path([[L, 300], [L, 250], [40, 247], [132, 255], [182, 274], [198, 300]]); g.closePath(); fill(LAND); ink(PALE, 0.8, 1.3);
      for (let n = 0; n < 4; n++) {
        const pa = [190 + n * 25, ry(190 + n * 25) - 9.5], pb = [288 + n * 25, ry(288 + n * 25) - 9.5], t = now * 1.5 + n * 1.57, orb = [276 + Math.cos(t) * 54, 64 + Math.sin(t) * 18 + n * 3];
        let x, y, fl = null, k = 1, dir = n % 2 ? -1 : 1;
        if (ph === 0) { const u = ramp(s, 0.5, 1.5), v = ramp(s, 4.8, 6.6); x = lerp(lerp(pa[0], orb[0], u), pb[0], v); y = lerp(lerp(pa[1], orb[1], u), pb[1], v); if (u > 0.02 && v < 0.98) { fl = now * 14 + n; dir = Math.sin(t) > 0 ? -1 : 1; } }
        else if (ph === 1) { [x, y] = pb; }
        else { const f = ramp(s, 1.3, 1.7), w = ramp(s, 3.2, 6.8); x = lerp(pb[0], 326 + n * 17, w); y = lerp(pb[1] - 3 * f * Math.abs(Math.sin(now * 8 + n)) * (1 - w), 56 - n * 9, w); k = 1 - 0.38 * w; dir = 1; if (f > 0.02) fl = now * 16 + n; }
        hen(x, y, 1.2 * k, fl, dir);
      }
      const ox = -60 * (1 - come);
      if (ph === 1) wave(92, 216, 286, 136, now, GOLD, 0.9, ramp(s, 0.4, 2.6), 3.4);
      bowbar(126 + ox, 256, zd, 15); glow(126 + ox, 238 + 5 * zd, 38, 32, LAMP, 0.35); light(126 + ox, 238 + 5 * zd, 9.5, LAMP, 1);
      glow(78 + ox, 226, 48, 40, GOLD, 0.5); sage(78 + ox, 226, 12, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
