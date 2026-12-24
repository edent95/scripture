// 《马太福音》第 2 章故事版的画面：东方来的博士和那颗星、希律的不安、三样礼物、连夜逃往埃及、伯利恒灭掉的灯、回到拿撒勒。
// 光的说法与布景照第 1 章（matthew-1.js 开头）：耶稣 金，马利亚 淡粉，约瑟 天蓝，博士 青绿（五点光，经文没说几个人），大希律 暗红紫加金额带，亚基老 紫加金额带，
// 祭司长 米白，文士 淡紫，兵丁 红，天使 暖白带细光；星是青白的一点、四长四短的细芒，没有尾巴。
// 伯利恒的孩子只画一扇扇灭掉的窗。拉结：浅藕荷色的一点光，和落下来的水滴。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp } from './kit.js';
import { FOE, HEROD, HOLY, JOSEPH, KING, MAGI, MARY, PHAR, PRIEST, RND, STAR, STONE, WOOD, matthewProps } from './matthew-1.js';

const RACHEL = '222,196,236';

export const BEATS = [
  { at: '那是希律王在位的时候', set: 'reign', dur: 6.5, p: {} },
  { at: '有几个博士从东方来到了', set: 'arrive', dur: 7.5, p: {} },
  { at: '那生下来作犹太人的王的在哪里', set: 'asking', dur: 7, p: {} },
  { at: '我们在东方看见了他的星', set: 'rising', dur: 7, p: {} },
  { at: '心里很不安', set: 'uneasy', dur: 6.5, p: {} },
  { at: '把所有的祭司长和民间的文士都召集来', set: 'council', dur: 7, p: {} },
  { at: '你在犹大的各城中绝不是最小的', set: 'towns', dur: 7, p: {} },
  { at: '有一位首领要从你那里出来', set: 'shepherd', dur: 7.5, p: {} },
  { at: '仔细问清了那颗星是什么时候出现的', set: 'secret', dur: 7, p: {} },
  { at: '你们去仔细打听那孩子的事', set: 'sent', dur: 7, p: {} },
  { at: '在前面领着他们', set: 'lead', dur: 7.5, p: {} },
  { at: '就在上方停住了', set: 'stop', dur: 7, p: {} },
  { at: '高兴极了', set: 'joy', dur: 6, p: {} },
  { at: '就俯伏在地拜他', set: 'bow', dur: 7, p: {} },
  { at: '黄金、乳香、没药', set: 'gifts', dur: 7.5, p: {} },
  { at: '不要回希律那里去', set: 'warned', dur: 7, p: {} },
  { at: '他们就走了别的路', set: 'other', dur: 7.5, p: {} },
  { at: '逃到埃及去', set: 'flee', dur: 7, p: {} },
  { at: '因为希律就要搜寻这孩子', set: 'search', dur: 7, p: {} },
  { at: '连夜带着孩子和他母亲往埃及去', set: 'night', dur: 7.5, p: {} },
  { at: '一直住到希律死了', set: 'egypt', dur: 8, p: {} },
  { at: '我从埃及把我的儿子叫出来', set: 'called', dur: 7, p: {} },
  { at: '见自己被博士耍了', set: 'fury', dur: 6.5, p: {} },
  { at: '他派人到伯利恒和周围一带', set: 'dark', dur: 9, p: {} },
  { at: '拉结哭她的儿女', set: 'ramah', dur: 8, p: {} },
  { at: '后来，希律也死了', set: 'empty', dur: 6.5, p: {} },
  { at: '到以色列地去', set: 'rise', dur: 7, p: {} },
  { at: '进了以色列地', set: 'enter', dur: 7.5, p: {} },
  { at: '接替希律在犹太作王的', set: 'heir', dur: 7, p: {} },
  { at: '往北边的加利利一带去了', set: 'north', dur: 7.5, p: {} },
  { at: '他要被称为拿撒勒人', set: 'nazareth', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, jar, light, palm, path, ring, seg, sky } = K;
  const { X, G, angel, box, court, crown, curve, day, descend, dream, fade, far, gold, ground, haze, house, jerusalem, king, lamp, mat, olive, one, palace, prints, quad, rings, road, room, say, scroll, shape, star, stone, stream, tufts, village, wild, fire } = matthewProps(K);
  const flame = (x, y, w, h, now) => fire(x, y, w, h, now);
  /** 几位博士：五点青绿的光（不画三个）；f(n) 给第 n 位的位置 */
  const magi = (now, r, f) => { for (let n = 0; n < 5; n++) { const [x, y] = f(n); one(x, y, MAGI, r * (n ? 0.92 : 1.05), 1, now + n); } };
  /** 一家三口：约瑟走在前，马利亚在后，孩子的金光在两人中间。dir 往哪边走 */
  const family = (x, y, now, k = 1, dir = 1) => { one(x + dir * 17 * k, y, JOSEPH, 7 * k, 1, now); one(x - dir * 9 * k, y + 1, MARY, 6.8 * k, 1, now); haze(x + dir * 3 * k, y + 9 * k, 28 * k, 20 * k, 0.9); light(x + dir * 4 * k, y + 9 * k, 3.8 * k, GOLD, 1); };
  const camel = (x, y, k, dir, now, w8 = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#7a6248', q = '238,208,160'; for (const [e, ph] of [[-22, 0], [-15, 2.2], [13, 1.1], [20, 3.3]]) { const w = Math.sin(now * 4 + ph) * 5 * w8; path([[e, -30], [e + w * 0.4, -15], [e + w, 0]]); ink(q, 1, 4); path([[e, -30], [e + w * 0.4, -15], [e + w, -1]]); ink('110,84,60', 1, 1.8); } shape([[-29, -40], [-22, -50, -13, -51], [-6, -70, 4, -68], [12, -64, 15, -50], [22, -48, 27, -42], [38, -36, 41, -54], [42, -70, 50, -76], [60, -78, 66, -70], [66, -65, 57, -66], [52, -64, 51, -52], [48, -28, 28, -28], [4, -22, -18, -27], [-31, -28, -29, -40]]); g.closePath(); fill(c); ink(q, 1, 1.4); ell(57, -72, 1.1, 1.1); fill('#1a1420'); shape([[-29, -40], [-36, -32, -33, -20]]); ink(q, 1, 1.5); for (const e of [-15, 9]) { shape([[e - 9, -52], [e - 12, -34, e - 3, -30], [e + 9, -31, e + 10, -48]]); g.closePath(); fill('#4c3a58'); ink(GOLD, 1, 1.3); seg(e - 9, -44, e + 9, -42, GOLD, 0.7, 1); } });
  const sheep = (x, y, k, now, dir, w8) => at(x, y, 0, () => { g.scale(k * dir, k); for (const [e, ph] of [[-6, 0], [-3, 2], [4, 3.4], [7, 1.2]]) seg(e, -6, e + Math.sin(now * 7 + x * 0.01 + ph) * 2.6 * w8, 0, PALE, 0.95, 1.5); g.beginPath(); for (let n = 0; n <= 11; n++) { const a = (n / 11) * TAU, q = 1 + 0.09 * Math.cos(n * Math.PI); n ? g.quadraticCurveTo(Math.cos(a - 0.28) * 12.6, -11 + Math.sin(a - 0.28) * 8, Math.cos(a) * 11 * q, -11 + Math.sin(a) * 6.8 * q) : g.moveTo(11, -11); } g.closePath(); fill('#5a6a92'); ink(LAMP, 0.95, 1.1); ell(13.5, -13, 4.2, 3, 0.5); fill('#22304f'); ink(LAMP, 1, 1); seg(11, -15, 8.6, -13, LAMP, 0.95, 1.6); });
  const pyramid = (x, y, w) => { path([[x - w, y], [x, y - w * 0.78], [x + w, y]]); g.closePath(); fill('#4a3e4a'); ink(STONE, 0.9, 1.2); path([[x, y - w * 0.78], [x + w * 0.35, y], [x + w, y]]); g.closePath(); fill('rgba(12,14,30,0.4)'); for (let n = 1; n < 7; n++) seg(x - w + (n * w) / 7, y - (n * w * 0.78) / 7, x + w - (n * w) / 7, y - (n * w * 0.78) / 7, STONE, 0.24, 0.6); };
  /** 埃及：平地、一条大河、椰枣树、远处的金字塔 */
  const nile = (d) => { day(d); g.fillStyle = '#332c42'; g.fillRect(L, 142, R - L, 500); seg(L, 142, R, 142, STONE, 0.7, 1); pyramid(78, 142, 40); pyramid(134, 142, 27); pyramid(-120, 142, 34); pyramid(520, 142, 30); };
  const bank = (now) => { stream(150, 180, now, '#24507e'); g.fillStyle = '#3a3246'; g.fillRect(L, 180, R - L, 500); seg(L, 180, R, 180, '150,206,186', 0.9, 1.6); for (const [x, y, h] of [[24, 206, 62], [52, 198, 48], [366, 202, 58], [392, 212, 70], [-90, 208, 64], [-200, 202, 54], [470, 206, 60], [600, 208, 66], [720, 202, 50]]) palm(x, y, h, 0.95); };
  const brick = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); box(-54, -50, 108, 50, '#5e4a48', '240,200,150', 1, 1.4); for (let q = -42, m = 0; q < 0; q += 8, m++) { seg(-54, q, 54, q, '240,200,150', 0.2, 0.6); for (let e = -54 + (m % 2) * 8; e < 54; e += 16) seg(e, q, e, Math.min(0, q + 8), '240,200,150', 0.16, 0.6); } box(-58, -56, 116, 7, '#6e5650', '240,200,150', 1, 1.2); box(-11, -33, 22, 33, 'rgba(255,212,140,0.95)', GOLD, 1, 1.4); for (const e of [-38, 28]) box(e, -36, 9, 9, 'rgba(255,212,140,0.85)', GOLD, 0.8, 1); });

  return {
    reign({ s, now }) {
      sky(1); far(158, 0.8); ground(164, '#161d3a'); palace(116, 184, 1.06, now); king(116, 50, HEROD, now, 9); haze(116, 70, 130, 90, 0.8, HEROD); tufts(200, 70, now, 34); const k = ramp(s, 1.6, 4.6); house(326, 232, 0.72, now, { stair: 0 }); haze(326, 222, 100 * k + 1, 70 * k + 1, k); light(326, 222, 5 * k, GOLD, k); rings(326, 222, k, GOLD, 3, 12, now); one(306, 240, JOSEPH, 4.4, 1, now); one(346, 240, MARY, 4.4, 1, now);
    },
    arrive({ s, now }) {
      sky(1); wild(142, '#2a2740'); jerusalem(62, 186, 0.6, now); const P = curve([430, 178], [340, 250], [220, 262], [96, 196]); road(P, 10, 20); const t = ramp(s, 0, 7) * 0.74 + 0.05, W = s < 7 ? 1 : 0, V = [0, 0.04, 0.2, 0.36, 0.4]; prints(P, t, MAGI, 1.1, 0.03); for (const d of [0.12, 0.28]) if (t > d) { const [x, y] = P(t - d); camel(x, y + 4, 0.62, -1, now, W); } magi(now, 6.8, (n) => { const [x, y] = P(Math.max(0, t - V[n])); return [x, y - 8 + (n % 2) * 9]; }); 
    },
    asking({ s, now }) {
      day(0.3); g.fillStyle = '#1b2342'; g.fillRect(L, 60, R - L, 700); jerusalem(200, 168, 0.3, now); for (const [x, k] of [[-300, 1.3], [-140, 1.4], [44, 1.4], [356, 1.4], [540, 1.4], [700, 1.3]]) house(x, 172, k, now, { stair: 0, lit: 0.8 }); ground(172, '#2a2c48'); const mx = 200, my = 216, O = [[0, -10], [-22, -2], [24, 0], [-11, 12], [13, 12]]; magi(now, 7, (n) => [mx + O[n][0], my + O[n][1]]);
      for (let n = 0; n < 3; n++) { const q = (now * 0.24 + n / 3) % 1; ell(mx, my, 36 + q * 160, 16 + q * 48); ink(MAGI, 0.9 * (1 - q), 1.5); } for (let n = 0; n < 24; n++) { const [, b, c] = RND[n + 60], e = n % 2 ? 1 : -1, x = mx + e * (76 + ((n * 0.618) % 1) * 380), y = 194 + b * 62, k = ramp(s, 0.8 + c * 3, 1.8 + c * 3), near = Math.abs(x - mx) < 190, X1 = near ? lerp(x + e * 40, x - e * 6, k) : x; one(X1, y, LAMP, 4.2, 1, now); if (near && k > 0.5 && n % 2 === 0) say(X1, y - 6, -1.57, now + n, LAMP, k, 14, 6, 0.5); } // 街上的人围过来，互相问，没有人答得上来
    },
    rising({ s, now }) {
      sky(1); far(196, 0.6); g.fillStyle = '#121a34'; g.fillRect(L, 196, R - L, 500); const k = ramp(s, 0.4, 5), sx = 290, sy = lerp(190, 66, k); star(sx, sy, now, lerp(0.6, 1.5, k), ramp(s, 0.2, 1.4)); // 平顶上看星的人；星从地平线上升起来
      box(L - 10, 214, 220 - L, 200, '#2b3050', STONE, 1, 1.6); for (let y = 226, m = 0; y < 300; y += 12, m++) { seg(L, y, 210, y, STONE, 0.18, 0.6); for (let x = L + (m % 2) * 12; x < 210; x += 24) seg(x, y, x, y + 12, STONE, 0.13, 0.6); } box(L - 10, 206, 226 - L, 9, '#3a4068', STONE, 1, 1.2); palm(262, 262, 60, 0.9); palm(376, 268, 76, 0.9); palm(334, 266, 52, 0.7); const Q = [[172, 192], [138, 186], [104, 194], [58, 188], [24, 194]]; magi(now, 7, (n) => Q[n]); if (k > 0.3) Q.forEach(([x, y], n) => { const q = (now * 0.3 + n * 0.21) % 1; for (let m = 0; m < 5; m++) { const u = ((m / 5 + q) % 1) * 0.8 + 0.08; ell(lerp(x, sx, u), lerp(y, sy, u), 1.2, 1.2); fill(`rgba(${STAR},${(k - 0.3) * 0.9 * (1 - u * 0.5)})`); } });
    },
    uneasy({ s, now }) {
      sky(0.9); far(150, 0.7); ground(156, '#17193a'); const j = ramp(s, 0.4, 1.4), sh = Math.sin(now * 13) * 2.4 * j; palace(200, 158, 0.86, now, { lit: 0.55 + 0.45 * Math.sin(now * 5) }); king(200 + sh, 46, HEROD, now, 11); for (let n = 0; n < 5; n++) { const q = (now * 0.3 + n / 5) % 1, r = 18 + q * 260; g.beginPath(); for (let m = 0; m <= 72; m++) { const t = (m / 72) * TAU; g.lineTo(200 + Math.cos(t) * (r + 3 * Math.sin(t * 9 + now * 6 + n)), 50 + Math.sin(t) * (r + 3 * Math.sin(t * 9 + now * 6 + n)) * 0.8); } ink(HEROD, 0.9 * (1 - q) * j, 1.6); }
      for (let n = 0; n < 26; n++) { const [a, b, c] = RND[n + 30], x = -380 + n * 46 + a * 14, y = n % 2 ? 216 : 254, h = 24 + b * 14, k = ramp(s, 1 + Math.abs(x - 200) / 150, 2 + Math.abs(x - 200) / 150), f = 0.6 + 0.4 * Math.sin(now * (5 + c * 5) + n) * k; box(x - 19, y - h, 38, h, n % 3 ? '#26345a' : '#2c3a62', PALE, 0.8, 1.1); seg(x - 21, y - h, x + 21, y - h, STONE, 1, 1.8); box(x - 12, y - h + 8, 8, 9, `rgba(255,206,122,${f})`, GOLD, 0.7, 0.8); one(x + 8 + Math.sin(now * 9 + n) * 2.6 * k, y + 2, LAMP, 4.4, k, now); } // 不安一圈圈传下去，满城的人都出来，灯跟着晃
    },
    council({ s, now }) {
      court(now, 200); king(200, 134, HEROD, now, 9.5); say(200, 140, 1.57, now, HEROD, ramp(s, 2.6, 3.8), 62, 18, 0.7); for (let n = 0; n < 16; n++) { const t = Math.PI * (0.03 + (n / 15) * 0.94), pr = n % 2, X1 = 200 + Math.cos(t) * (pr ? 142 : 168), Y1 = 212 + Math.sin(t) * (pr ? 36 : 50), k = ramp(s, 0.1 + (n % 8) * 0.25, 2 + (n % 8) * 0.25), x = lerp(X1 > 200 ? 460 : -60, X1, k), y = lerp(226, Y1, k); one(x, y, pr ? PHAR : PRIEST, 6.4, 1, now); if (n % 4 === 1) at(x, y + 14, 0, () => { g.beginPath(); g.roundRect(-11, -3, 22, 6, 3); fill('#c0ab7c'); ink('255,240,204', 1, 1); seg(-1, -3, -1, 3, FOE, 1, 1.4); }); }
    },
    towns({ s, now }) {
      sky(1); far(116, 0.7); ground(122, '#17203d'); const k = ramp(s, 1.2, 4.6); for (const [x, y, z] of [[60, 164, 0.56], [196, 142, 0.34], [340, 164, 0.56], [-90, 172, 0.6], [470, 172, 0.6], [620, 176, 0.6], [-240, 174, 0.6]]) village(x, y, z, 0.4, now, x * 0.01 + 3); haze(200, 184, 150 * k + 1, 80 * k + 1, k); for (const [x, y] of [[172, 190], [197, 181], [224, 190], [205, 201]]) house(x, y, 0.32, now, { stair: 0, lit: 0.15 + 0.85 * k }); rings(200, 182, k, GOLD, 3, 36, now); scroll(200, 248, 250, 46, ramp(s, 0, 4), 1, 4); [[34, 224, PRIEST], [52, 246, PHAR], [366, 224, PHAR], [350, 246, PRIEST]].forEach(([x, y, c]) => one(x, y, c, 6, 1, now)); // 小小的伯利恒，在各城当中亮起来
    },
    shepherd({ s, now }) {
      day(0.55); far(140, 0.9); ground(146, '#1f2a4a'); tufts(160, 100, now, 60); village(62, 168, 0.44, 0.9, now, 0.2); olive(18, 214, 0.9, now); const t = 0.12 + 0.86 * ramp(s, 0, 7), W = s < 7 ? 1 : 0, P = curve([80, 180], [140, 250], [240, 240], [350, 196]), [x, y] = P(t); road(P, 12, 14, 0.5); prints(P, t, GOLD, 1, 0.045); for (let n = 0; n < 17; n++) { const [a, b, c] = RND[n + 70], u = t - 0.13 - (n / 17) * 0.62, z = 0.76 + b * 0.3; if (u > 0) { const [p, q] = P(u); sheep(p + (a - 0.5) * 26, q + 8 + (c - 0.5) * 40, z, now, 1, W); } } gold(x, y - 8, now, 9, 3); seg(x + 17, y + 10, x + 18, y - 32, WOOD, 1, 2.6); g.beginPath(); g.arc(x + 12.6, y - 32, 5.4, Math.PI, 0); ink(WOOD, 1, 2.6); for (const [a, b, d] of [[-120, 220, 1], [-60, 244, 1], [440, 230, -1], [520, 250, -1]]) sheep(a, b, 0.9, now, d, 0);
    },
    secret({ s, now }) {
      sky(1); g.fillStyle = '#12142a'; g.fillRect(L, 96, R - L, 600); box(L, 90, R - L, 8, '#3a4068', STONE, 0.9, 1.1); for (let y = 98, m = 0; y < 212; y += 18, m++) { seg(L, y, R, y, STONE, 0.12, 0.6); for (let x = L + (m % 2) * 24; x < R; x += 48) seg(x, y, x, Math.min(212, y + 18), STONE, 0.1, 0.6); } g.fillStyle = '#191630'; g.fillRect(L, 212, R - L, 500); seg(L, 212, R, 212, STONE, 0.6, 1.2); box(326, 118, 60, 94, '#05070f', STONE, 0.9, 1.4); const c = ramp(s, 0, 1.6); for (let n = 0; n < 7; n++) { const e = 326 + n * 8.6 * c, w = Math.sin(now * 0.8 + n) * 1.2; shape([[e, 118], [e + 9, 118], [e + 8 + w, 165, e + 9, 212], [e, 212], [e - 1 + w, 165, e, 118]]); g.closePath(); fill(n % 2 ? '#4a2238' : '#5c2c46'); ink(HEROD, 0.6, 0.9); } box(318, 110, 76, 9, '#5a4430', WOOD, 1, 1.2); // 门帘拉上了
      lamp(190, 244, now, 1, 1.7); haze(200, 220, 180, 70, 0.8); king(86, 222, HEROD, now, 9.5); say(86, 222, 0.1, now, HEROD, 0.9, 40, 16, 0.4); const Q = [[256, 224], [284, 232], [306, 246], [272, 252], [330, 236]]; magi(now, 6.6, (n) => Q[n]); const N = 8, T = ramp(s, 0.8, 6.4) * N; star(334, 34, now, 0.7, 1); for (let n = 0; n < N; n++) { const k = cl(T - n), x = 292 - n * 36, y = 46 - Math.sin(((n + 1) / 9) * Math.PI) * 30 + n * 2, f = Math.abs(((n * 0.25) % 1) - 0.5) * 2; fade(k, () => { ell(x, y, 8.6, 8.6); fill('#e9d7a6'); g.save(); ell(x, y, 8.8, 8.8); g.clip(); ell(x + 17.4 * f + 1, y, 9, 9); fill('#0e1530'); g.restore(); ring(x, y, 8.6, GOLD, 0.7, 0.9); }); if (n && k > 0) seg(x + 25, y - 1, x + 12, y, GOLD, 0.5 * k, 1); } // 墙头上的天：从星出现那夜起，一夜一夜往回数
    },
    sent({ s, now }) {
      sky(1); far(140, 0.7); ground(146, '#17203d'); palace(80, 178, 0.78, now); king(80, 78, HEROD, now, 8); say(96, 84, 0.45, now, HEROD, 1, 80, 16, 0.32); village(352, 172, 0.34, 0.5, now, 0.2); const P = curve([92, 186], [130, 270], [280, 262], [346, 178]); road(P, 18, 8); tufts(196, 70, now, 30); const t = 0.1 + ramp(s, 0.4, 7) * 0.6; for (let q = 0.02, n = 0; q < t - 0.2; q += 0.05, n++) { const [x, y] = P(q), w = 0.75 + 0.25 * Math.sin(now * 2 + n); haze(x, y - 2, 26, 18, w, HEROD); ell(x, y - 2, 6, 4.4); fill('rgba(40,8,24,0.95)'); ink(HEROD, 0.8 * w, 1); } magi(now, 6, (n) => { const [x, y] = P(Math.max(0.02, t - n * 0.035)); return [x, y - 7 + (n % 2) * 5]; }); // 他们走了，王的影子一团一团跟在后面
    },
    lead({ s, now }) {
      sky(1); const t = ramp(s, 0, 7.4); hills(182, L, R, 0.9); g.fillStyle = '#131c38'; g.fillRect(L, 181, R - L, 500); jerusalem(6, 196, 0.34, now, { lit: 0.6 }); village(372, 200, 0.36, 0.4, now, 0.2); const P = curve([10, 204], [120, 286], [250, 262], [352, 206]); road(P, 12, 12); tufts(214, 60, now, 30); const sx = lerp(96, 296, t), sy = 74 - Math.sin(t * Math.PI) * 16; star(sx, sy, now, 1.35); const u = 0.12 + t * 0.56; prints(P, u, MAGI, 1.1, 0.03); magi(now, 6.8, (n) => { const [x, y] = P(Math.max(0.01, u - n * 0.046)); return [x, y - 8 + (n % 2) * 6]; }); const [hx, hy] = P(u); haze(hx, hy - 6, 110, 50, 0.7, STAR);
    },
    stop({ s, now }) {
      sky(1); far(168, 0.7); ground(174, '#151e3a'); village(70, 192, 0.5, 0.2, now, 0.6); village(338, 194, 0.44, 0.2, now, 0.1); const k = ramp(s, 0, 3.4), z = ramp(s, 3, 5.4), x = lerp(-30, 206, k), y = 60 - Math.sin(k * Math.PI) * 14; star(x, y, now, 1.5 + 0.25 * z); haze(206, 140, 110, 130, 0.9 * z, STAR); house(206, 222, 1.12, now, { stair: 1, lit: 0.4 + 0.6 * z, c: '#2c3a62' }); haze(206, 214, 120 * z + 1, 70 * z + 1, z); light(206, 212, 4.4 * z, GOLD, z); const t = ramp(s, 0.4, 5); magi(now, 6.2, (n) => [lerp(-40, 134, t) - n * 20, 252 + (n % 2) * 8]); prints((q) => [lerp(-60, 128, q), 266], t, MAGI, 1, 0.06);
    },
    joy({ s, now }) {
      sky(1); far(222, 0.5); g.fillStyle = '#141d3a'; g.fillRect(L, 222, R - L, 400); star(200, 84, now, 2.3); const k = ramp(s, 0.2, 1.8); for (let n = 0; n < 5; n++) { const x = 200 + (n - 2) * 58, h = Math.abs(Math.sin(now * 3.1 + n * 1.3)) * 40 * k, y = 236 - h - 6; ell(x, 250, 14 - h * 0.18, 3); fill('rgba(4,8,20,0.6)'); haze(x, y, 40, 34, k, MAGI); one(x, y, MAGI, 10, 1, now); rings(x, y, k, MAGI, 2, 15, now); for (let m = 0; m < 9; m++) { const [a, , c] = RND[m + n * 9], q = (now * (0.35 + c * 0.2) + a) % 1; ell(x + (a - 0.5) * 46, y - 12 - q * 46, 1.7, 1.7); fill(`rgba(${m % 2 ? STAR : MAGI},${k * Math.sin(Math.PI * q)})`); } } 
    },
    bow({ s, now }) {
      room(now, { FY: 210, door: 48, open: 0.5, win: 268, view: () => { g.fillStyle = '#0c1430'; g.fillRect(230, 70, 80, 60); star(268, 98, now, 0.6); } }); lamp(362, 120, now, 1, 1.2); box(344, 127, 40, 6, '#5a4430', WOOD, 1, 1); jar(384, 218, 38, 0.9); haze(290, 214, 150, 80, 0.9); mat(300, 250, 62); one(334, 212, MARY, 10, 1, now); light(290, 224, 7, GOLD, 1); rings(290, 224, 0.9, GOLD, 3, 14, now); const Q = [[224, 240], [190, 252], [166, 238], [126, 252], [96, 238]]; magi(now, 7.4, (n) => { const k = ramp(s, n * 0.35, 2.4 + n * 0.35), d = ramp(s, 2.8 + n * 0.3, 4.6 + n * 0.3); return [lerp(48, Q[n][0], k), lerp(lerp(190, Q[n][1] - 60, k), Q[n][1], d)]; }); Q.forEach(([x, y], n) => { const d = ramp(s, 2.8 + n * 0.3, 4.6 + n * 0.3); ell(x, y + 10, 18 * d, 3.6 * d); fill(`rgba(${MAGI},${0.45 * d})`); }); // 一个个进来，低到地上
    },
    gifts({ s, now }) {
      room(now, { FY: 176 }); haze(200, 170, 210, 100, 0.7); one(250, 134, MARY, 9, 1, now); gold(200, 144, now, 9, 3); // 打开三只盒子：黄金、乳香、没药
      [82, 200, 318].forEach((x, n) => { const k = ramp(s, 0.6 + n * 1.5, 2.2 + n * 1.5), y = 256; haze(x, y - 34, 60 * k + 1, 44 * k + 1, k, ['255,214,120', '250,240,206', '232,140,92'][n]); quad([[x - 43, y - 34], [x - 43, y - 37 - 28 * k], [x + 43, y - 37 - 28 * k], [x + 43, y - 34]], '#5a3e2c', GOLD, 1, 1.4); if (k > 0.3) quad([[x - 37, y - 35], [x - 37, y - 34 - 23 * k], [x + 37, y - 34 - 23 * k], [x + 37, y - 35]], '#2a1c1c', WOOD, 0.8, 0.8); fade(k, () => { for (let m = 0; m < 17; m++) { const [a, b, c] = RND[m + n * 20 + 5], u = (m / 16 - 0.5) * 66, v = -34 - (1 - Math.abs(m / 16 - 0.5) * 1.8) * 11 * (m % 2 ? 1 : 0.45); if (n === 0) { if (m % 3 === 0) { ell(x + u, y + v, 7, 4.6, a - 0.5); ink('255,222,130', 1, 2.6); } else quad([[x + u - 7, y + v + 3], [x + u - 5, y + v - 4], [x + u + 6, y + v - 4], [x + u + 8, y + v + 3]], '#d9a94e', '255,240,190', 1, 1); } else if (n === 1) { ell(x + u, y + v, 5.4 + a * 2, 4 + b * 1.6, c); fill('#ead9a4'); ink('255,250,226', 1, 1); } else quad([[x + u - 6, y + v + 3], [x + u - 6 + a * 3, y + v - 4], [x + u + 2, y + v - 6], [x + u + 7, y + v]], '#8a3f28', '244,164,116', 1, 1); } }); box(x - 43, y - 34, 86, 34, '#6a4a34', GOLD, 1, 1.8); for (const e of [-26, 26]) box(x + e - 3, y - 34, 6, 34, '#8a6c38', GOLD, 0.9, 0.8); if (n) for (let m = 0; m < 3; m++) { const pts = []; for (let q = 0; q <= 1.001; q += 0.08) pts.push([x - 14 + m * 14 + Math.sin(q * 5 + now * 1.1 + m) * (2 + q * 6), y - 50 - q * 34]); path(pts); ink(n === 1 ? '250,240,206' : '240,176,136', 0.55 * k, 1.3); } }); const Q = [[28, 204], [128, 200], [152, 206], [268, 206], [376, 204]]; magi(now, 6.4, (n) => Q[n]);
    },
    warned({ s, now }) {
      sky(1); far(200, 0.5); ground(206, '#17203b'); const k = ramp(s, 0.4, 2.4); camel(14, 240, 0.62, 1, now); [[74, 262], [136, 272], [264, 272], [326, 262], [388, 252]].forEach(([x, y]) => { mat(x, y, 34); one(x, y - 11, MAGI, 6, 0.9, now); }); flame(200, 260, 12, 22, now); dream(200, 104, 160, 80, k, now, 200, 232, () => { g.fillStyle = '#1a2142'; g.fillRect(0, 130, 400, 90); palace(286, 152, 0.56, now); king(286, 78, HEROD, now, 6); haze(286, 104, 90, 70, 0.9, HEROD); const P = curve([90, 176], [140, 150], [190, 170], [262, 154]); road(P, 16, 8); const t = 0.06 + 0.4 * ramp(s, 2.2, 4) - 0.12 * ramp(s, 4.6, 6); for (let n = 0; n < 5; n++) { const [x, y] = P(Math.max(0.01, t - n * 0.05)); one(x, y - 5, MAGI, 4.6, 1, now); } const z = ramp(s, 3.2, 5); haze(212, 146, 40 * z + 1, 60 * z + 1, z, HOLY); for (let n = 0; n < 11; n++) { const e = 196 + n * 3.4, y1 = 172 + Math.sin(n) * 5; seg(e, lerp(20, y1, 0), e, lerp(20, y1, z), n % 3 ? GOLD : HOLY, 0.75 * z, 1.1); for (let m = 0; m < 3; m++) { const q = (now * 0.2 + m / 3 + n * 0.17) % 1; if (q < z) { ell(e, lerp(20, y1, q), 1.3, 1.3); fill(`rgba(${HOLY},${0.95 * z})`); } } } }); // 一道光从天上垂下来，拦在通往王宫的路上
    },
    other({ s, now }) {
      const d = ramp(s, 1, 6.4), W = s < 7 ? 1 : 0; sky(1 - 0.5 * d); K.dawn(0.65 * d); wild(136, '#232544'); palace(70, 160, 0.46, now, { lit: 0.8 }); king(70, 100, HEROD, now, 5.6); village(84, 262, 0.36, 0.7, now, 0.2); const A = curve([104, 256], [170, 236], [130, 190], [82, 166]), P = curve([112, 258], [220, 280], [280, 200], [430, 150]); road(A, 14, 8, 0.55); road(P, 18, 8); const t = 0.08 + ramp(s, 0.2, 7) * 0.74, V = [0, 0.04, 0.17, 0.21, 0.3]; prints(P, t, MAGI, 1, 0.03); for (const q of [0.1, 0.25]) if (t > q) { const [x, y] = P(t - q); camel(x, y + 3, 0.5, 1, now, W); } magi(now, 6, (n) => { const [x, y] = P(Math.max(0.01, t - V[n])); return [x, y - 8 + (n % 2) * 8]; });
    },
    flee({ s, now }) {
      const k = ramp(s, 0.2, 2); room(now, { FY: 224 }); jar(376, 230, 40, 0.9); mat(200, 268, 104); one(150, 252, JOSEPH, 9, 1, now); one(250, 252, MARY, 8.4, 0.9, now); light(224, 256, 4.4, GOLD, 1); dream(200, 112, 164, 86, k, now, 154, 248, () => { g.fillStyle = '#2c2a4a'; g.fillRect(0, 132, 400, 90); pyramid(92, 134, 26); pyramid(126, 134, 17); stream(138, 148, now, '#24507e'); g.fillStyle = '#2c2a4a'; g.fillRect(0, 148, 400, 90); for (const [x, h] of [[70, 38], [150, 30]]) palm(x, 156, h, 1); const P = curve([336, 176], [270, 150], [230, 190], [110, 166]); road(P, 10, 14); angel(262, 74, now, 1, 0.74); say(262, 74, 2.5, now, HOLY, 1, 60, 26, 0.4); const [x, y] = P(0.1 + ramp(s, 2.2, 6.4) * 0.62); family(x, y - 8, now, 0.75, -1); });
    },
    search({ s, now }) {
      sky(0.8); far(142, 0.7); ground(148, '#17193a'); palace(92, 178, 0.86, now); king(92, 68, HEROD, now, 9); haze(100, 120, 170, 100, 0.8, HEROD); village(334, 184, 0.42, 0.5, now, 0.2); haze(334, 194, 60, 36, 1); light(334, 194, 5, GOLD, 1); rings(334, 194, 0.7, GOLD, 2, 11, now); // 火把一支支从王宫出来，往四面找
      for (let n = 0; n < 9; n++) { const t = ramp(s, 0.2 + n * 0.2, 5.2 + n * 0.2), X1 = [252, 262, 226, 248, 196, 214, 150, 110, 40][n], Y1 = [186, 216, 200, 246, 226, 260, 246, 262, 240][n], Q = (u) => [lerp(92, X1, u) + Math.sin(u * 7 + n) * 7 * (1 - u), lerp(184, Y1, u)]; for (let u = 0.05; u < t; u += 0.09) { const [a, b] = Q(u); ell(a, b + 7, 1.9, 1.1); fill(`rgba(${FOE},0.5)`); } const [x, y] = Q(t); one(x, y, FOE, 4.6, 1, now); seg(x + 8, y + 5, x + 9, y - 11, WOOD, 1, 2); flame(x + 9, y - 10, 3.4, 10, now + n); }
    },
    night({ s, now }) {
      sky(1); { const x = 318, y = 44; ell(x, y, 13, 13); fill('#e9d7a6'); g.save(); ell(x, y, 13.4, 13.4); g.clip(); ell(x + 7, y - 2, 12.6, 12.6); fill('#0f1730'); g.restore(); } wild(156, '#1a2140'); village(364, 186, 0.44, 0.06, now, 0.2); const P = curve([344, 196], [280, 270], [160, 268], [-30, 200]); road(P, 12, 22); for (const [x, y, k] of [[60, 262, 1.1], [120, 206, 0.8], [296, 268, 1], [208, 206, 0.7]]) stone(x, y, k, Math.round(x)); const t = 0.05 + ramp(s, 0, 7.4) * 0.6, [x, y] = P(t); prints(P, t, JOSEPH, 1.2, 0.035); family(x, y - 12, now, 1.3, -1); // 村里的灯都灭了；三个人往西南走
    },
    egypt({ s, now }) {
      const T = cl(s / 7.6) * 2.8, u = T % 1, d = 0.35 + 0.4 * Math.sin(u * Math.PI); nile(d); X.sun(lerp(420, -20, u), 112 - Math.sin(u * Math.PI) * 78, 10, now, 0.95); bank(now); at(lerp(-60, 330, cl(s / 8)), 168, 0, () => { shape([[-26, -7], [-14, 5, 0, 5], [14, 5, 28, -8], [14, -1, 0, -1], [-14, -1, -26, -7]]); g.closePath(); fill('#7a5a3a'); ink(GOLD, 1, 1.1); seg(2, 0, 2, -28, WOOD, 1, 1.6); quad([[2, -27], [18, -24], [18, -5], [2, -4]], '#6a7298', LAMP, 1, 1); }); brick(210, 244, 0.95); jar(284, 250, 26, 1); family(210, 254, now, 1.05, 1); for (const [x, y] of [[96, 236], [118, 246], [332, 240], [70, 250], [350, 254]]) one(x, y, LAMP, 4, 1, now); // 太阳一次次过去，船来船往
    },
    called({ s, now }) {
      nile(0.25); bank(now); const k = ramp(s, 0.2, 2.6), t = ramp(s, 2.8, 6.8), P = curve([176, 236], [320, 272], [520, 250], [860, 190]); { const pts = []; for (let q = 0; q <= t + 0.001; q += 0.04) pts.push(P(q)); if (pts.length > 1) { path(pts); ink(GOLD, 0.35, 12); path(pts); ink('255,236,186', 1, 2); } } haze(176, -40, 240, 150, k, HOLY); const [x, y] = P(t * 0.26); for (let n = 0; n < 30; n++) { const q = (now * 0.1 + n / 30) % 1, w = Math.sin(n * 2.4) * lerp(26, 7, q); ell(lerp(176, x, q * q) + w, lerp(-6, y - 22, q), 2, 2); fill(`rgba(${HOLY},${cl(q * 5) * cl((1 - q) * 5) * k})`); } haze(x, y, 90, 60, k); prints(P, t * 0.26, GOLD, 1, 0.03); gold(x, y - 6, now, 8 + 2 * k, 3); // 声音从高处来，他往东边走出去
    },
    fury({ s, now }) {
      court(now, 262); const k = ramp(s, 0.4, 3.6), x = 262, y = 134; haze(x, y, 260 * k + 1, 190 * k + 1, 1.3 * k, '226,60,60'); for (let n = 0; n < 7; n++) { const q = (now * 0.42 + n / 7) % 1, r = 20 + q * 230; g.beginPath(); for (let m = 0; m <= 90; m++) { const e = (m / 90) * TAU, w = r + (3 + q * 9) * Math.sin(e * 11 + n * 2 + now * 5); g.lineTo(x + Math.cos(e) * w, y + Math.sin(e) * w * 0.8); } ink('236,84,76', 0.95 * (1 - q) * k, 2.6); } king(x + Math.sin(now * 17) * 1.8 * k, y, HEROD, now, 11);
      for (let n = 0; n < 9; n++) { ell(150 - n * 22, 236 + (n % 2) * 6, 4, 2.2); fill(`rgba(${MAGI},${0.8 - n * 0.07})`); } // 博士早就从另一头走了，只剩一行脚印
    },
    dark({ s, now }) {
      // 伯利恒的窗一扇一扇灭掉。不画人，也不画兵器
      const all = cl(s / 8.4); sky(1 - 0.55 * all); hills(136, L, R, 0.5); g.fillStyle = '#0f1630'; g.fillRect(L, 135, R - L, 500); for (let r = 0; r < 3; r++) for (let m = 0; m < 17; m++) { const n = r * 17 + m, [a, b, c] = RND[(n + 50) % 300], x = -410 + m * 76 + (r % 2) * 38 + (a - 0.5) * 24, y = 166 + r * 42 + (b - 0.5) * 20, k = 0.52 + r * 0.16 + b * 0.12, t0 = 0.6 + ((n * 0.618) % 1) * 6.2, q = 1 - ramp(s, t0, t0 + 0.7), w = 60 + a * 26, h = 42 + c * 24; at(x, y, 0, () => { g.scale(k, k); box(-w / 2, -h, w, h, `rgb(${Math.round(lerp(20, 34, q))},${Math.round(lerp(27, 46, q))},${Math.round(lerp(50, 78, q))})`, PALE, 0.35 + 0.5 * q, 1.4); seg(-w / 2 - 3, -h, w / 2 + 3, -h, STONE, 0.4 + 0.6 * q, 2.4); box(-22, -h + 13, 16, 16, '#060a16', STONE, 0.6, 1.2); if (q > 0.01) { haze(-14, -h + 21, 46, 36, q); box(-21, -h + 14, 14, 14, `rgba(255,208,126,${q})`); light(-14, -h + 21, 4, GOLD, q); } else { const u = (now * 0.12 + c) % 1, pts = []; for (let v = 0; v <= 1.001; v += 0.2) pts.push([-14 + Math.sin(v * 4 + now * 0.6 + n) * 3, -h + 12 - (u * 12 + v * 14)]); path(pts); ink('150,156,180', 0.45 * Math.sin(Math.PI * u), 1.2); } box(8, -26, 14, 26, '#060a16', STONE, 0.5, 1); }); }
      g.fillStyle = `rgba(4,6,16,${0.34 * all})`; g.fillRect(L, -400, R - L, 1100);
    },
    ramah({ s, now }) {
      sky(0.7); hills(152, L, R, 0.5); g.fillStyle = '#10172f'; g.fillRect(L, 151, R - L, 500); shape([[L, 236], [40, 232, 130, 176], [200, 142, 270, 176], [360, 232, R, 238], [R, 700], [L, 700]]); g.closePath(); fill('#18213f'); ink(PALE, 0.7, 1.2); const x = 200, y = 140, k = ramp(s, 0.2, 2); haze(x, y, 110, 80, 0.8, RACHEL); one(x, y, RACHEL, 9 - 1.5 * ramp(s, 3, 7), 1, now); for (let n = 0; n < 6; n++) { const q = (now * 0.13 + n / 6) % 1, r = 18 + q * 230; g.beginPath(); for (let m = 0; m <= 60; m++) { const t = Math.PI * (1 + m / 60), w = r + Math.sin(m * 0.7 + now * 2 + n) * (1.5 + q * 5); g.lineTo(x + Math.cos(t) * w, y + 6 + Math.sin(t) * w * 0.8); } ink(RACHEL, 0.85 * (1 - q) * k, 1.5); }
      for (let n = 0; n < 16; n++) { const [a, b, c] = RND[n + 40], q = (now * (0.16 + c * 0.1) + b) % 1, X1 = x + (a - 0.5) * 60 * (0.4 + q), Y1 = y + 16 + q * 84; shape([[X1, Y1 - 6], [X1 + 3.4, Y1, X1, Y1 + 3], [X1 - 3.4, Y1, X1, Y1 - 6]]); g.closePath(); fill(`rgba(190,212,250,${Math.sin(Math.PI * q) * k})`); } // 哭她的儿女：他们的光都不在了，只剩灭了的小油灯
      for (let n = 0; n < 34; n++) { const [a, b, c] = RND[n + 110], ex = L + ((n * 0.618 + a * 0.02) % 1) * 1240, ey = 240 + b * 24, q = 1 - ramp(s, c * 2, 1.6 + c * 2.4); at(ex, ey, 0, () => { shape([[-8, -2], [-6, 4, 0, 4], [8, 3, 9, -2], [4, -3.4, -8, -2]]); g.closePath(); fill('#3a3444'); ink(PALE, 0.8, 1); }); if (q > 0.02) light(ex + 8, ey - 6, 2.6, GOLD, q); }
    },
    empty({ s, now }) {
      const k = ramp(s, 0.6, 4); court(now, 200, k); if (k < 0.99) one(200, 134, HEROD, 10 * (1 - k * 0.6), 1 - k, now); const y = lerp(124, 157, ramp(s, 2.6, 4.2)); crown(200, y, 1.7); for (const x of [60, 340]) { lamp(x, 214, now, 1 - k, 1.4); const pts = []; for (let q = 0; q <= 1.001; q += 0.08) pts.push([x + 13 + Math.sin(q * 5 + now + x) * 6 * q, 202 - q * 52]); path(pts); ink('170,170,190', 0.6 * k, 1.4); } // 王座空了，灯灭了，座上只留下那条金额带
    },
    rise({ s, now }) {
      const k = ramp(s, 0.2, 2); g.fillStyle = '#2a2236'; g.fillRect(L, -400, R - L, 1100); for (let y = -80, m = 0; y < 224; y += 13, m++) { seg(L, y, R, y, '226,180,130', 0.13, 0.6); for (let x = L + (m % 2) * 13; x < R; x += 26) seg(x, y, x, y + 13, '226,180,130', 0.1, 0.6); } g.fillStyle = '#3a2e3a'; g.fillRect(L, 224, R - L, 500); seg(L, 224, R, 224, '226,180,130', 0.8, 1.2); jar(24, 232, 40, 1); jar(52, 236, 28, 1); mat(200, 268, 104); one(150, 252, JOSEPH, 9, 1, now); one(250, 252, MARY, 8.4, 0.9, now); light(224, 256, 5, GOLD, 1); dream(200, 112, 164, 86, k, now, 154, 248, () => { const d = g.createLinearGradient(0, 30, 0, 150); d.addColorStop(0, '#34426e'); d.addColorStop(1, '#a87a5a'); g.fillStyle = d; g.fillRect(0, 0, 400, 200); hills(142, -80, 480, 1); g.fillStyle = '#22304e'; g.fillRect(0, 141, 400, 90); village(286, 158, 0.38, 0.9, now, 0.2); olive(330, 178, 0.6, now); const P = curve([80, 178], [150, 190], [190, 156], [270, 168]); road(P, 14, 8); angel(140, 74, now, 1, 0.74); say(140, 74, 0.7, now, HOLY, 1, 60, 26, 0.4); const [x, y] = P(0.12 + ramp(s, 2.2, 6.4) * 0.66); family(x, y - 8, now, 0.75, 1); });
    },
    enter({ s, now }) {
      day(0.75); far(126, 0.95); g.fillStyle = '#3a3246'; g.fillRect(L, 132, R - L, 500); shape([[170, 700], [190, 220, 260, 172], [330, 140, 460, 134], [R, 130], [R, 700]]); g.closePath(); fill('#22344e'); ink('150,206,186', 0.9, 1.4); village(338, 164, 0.44, 0.7, now, 0.1); olive(286, 222, 1, now); olive(372, 240, 1.2, now); olive(240, 258, 0.9, now); for (const [x, y, k] of [[30, 206, 0.8], [90, 176, 0.6], [140, 250, 1], [-60, 230, 1]]) stone(x, y, k, Math.abs(Math.round(x))); const P = curve([-40, 214], [100, 280], [200, 180], [322, 178]); road(P, 22, 9); const t = 0.12 + ramp(s, 0, 7) * 0.7, [x, y] = P(t); prints(P, t, JOSEPH, 1.1, 0.035); family(x, y - 11, now, lerp(1.25, 1, t), 1);
    },
    heir({ s, now }) {
      sky(0.8); far(140, 0.7); ground(146, '#17193a'); palace(312, 180, 0.88, now); const c = ramp(s, 0.4, 2.2); king(312, lerp(44, 66, c), KING, now, 9, c); haze(312, 90, 150 * c + 1, 100 * c + 1, 0.9 * c, KING); for (let n = 0; n < 3; n++) { const q = (now * 0.22 + n / 3) % 1; g.beginPath(); g.arc(312, 72, 20 + q * 150, 2.2, 3.5); ink(KING, 0.9 * (1 - q) * c, 1.6); } const P = curve([-30, 262], [70, 262], [170, 262], [290, 194]); road(P, 24, 12); const a = ramp(s, 0, 2.2), b = ramp(s, 3.2, 6.2), t = lerp(0.1, 0.66, a) - 0.42 * b, [x, y] = P(t); prints(P, lerp(0.1, 0.66, a), JOSEPH, 1.1, 0.04); const j = b > 0 && b < 1 ? Math.sin(now * 14) * 1.2 : 0; family(x + j, y - 12, now, 1.2, b > 0.1 ? -1 : 1); tufts(190, 70, now, 20); // 走到一半，看见新王，退了回来
    },
    north({ s, now }) {
      // 从高处看：下面是犹太，上面是加利利，东边一条约旦河
      g.fillStyle = '#1b2745'; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 80; n++) { const [a, b, c] = RND[n + 60], x = L + a * 1240, y = -80 + b * 370; shape([[x - 20 - c * 16, y], [x, y - 11 - c * 8, x + 20 + c * 16, y]]); ink(PALE, 0.28, 0.9); } { const J = [[326, 74], [342, 110, 322, 140], [342, 178, 324, 236]]; shape(J); ink('30,62,108', 1, 8); shape(J); ink(LAMP, 0.7, 1.2); ell(326, 44, 18, 30); fill('#255087'); ink(LAMP, 0.95, 1.3); ell(326, 278, 24, 44); fill('#255087'); ink(LAMP, 0.95, 1.3); } shape([[L, -120], [40, -60, 34, 60], [30, 160, -30, 300], [L, 320]]); g.closePath(); fill('#1d4474'); ink(LAMP, 0.9, 1.4); palace(226, 240, 0.34, now); king(226, 194, KING, now, 5); haze(226, 222, 80, 50, 0.8, KING); const t = 0.05 + ramp(s, 0.4, 7) * 0.86, P = curve([96, 252], [70, 170], [150, 130], [208, 70]); road(P, 10, 10, 0.9); village(232, 62, 0.32, 0.3 + 0.6 * ramp(s, 5, 7), now, 0.5); haze(232, 50, 80, 50, ramp(s, 4.6, 7)); prints(P, t, JOSEPH, 1, 0.045); const [x, y] = P(t); family(x, y - 8, now, 0.95, 1); 
    },
    nazareth({ s, now }) {
      sky(1); far(168, 0.8); ground(174, '#151f3a'); village(200, 196, 0.98, 0.4, now, 0.4); olive(30, 232, 1.1, now); olive(376, 240, 1.2, now); const k = ramp(s, 0.2, 3.2), z = ramp(s, 3, 5.6); house(200, 232, 1.08, now, { stair: 1, lit: 0.3 + 0.7 * k, c: '#2c3a62' }); const x = lerp(20, 200, k), y = lerp(262, 238, k); prints((q) => [lerp(-60, 186, q), lerp(274, 258, q)], k, JOSEPH, 1, 0.05); haze(200, 220, 150 * z + 1, 90 * z + 1, z); one(x + 26, y + 8, JOSEPH, 7.4, 1, now); one(x - 26, y + 8, MARY, 7.2, 1, now); gold(x, y, now, 6 + 2 * z, 3, 1); [[84, 240], [66, 256], [112, 260], [318, 246], [342, 260], [296, 264]].forEach(([a, b], n) => { one(a, b, LAMP, 4.6, z, now); if (z > 0.4) say(a, b, a < 200 ? -0.35 : Math.PI + 0.35, now + n, LAMP, z, 28, 8, 0.45); }); // 邻居们叫他：拿撒勒人
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
