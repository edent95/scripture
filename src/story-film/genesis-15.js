// 《创世记》第 15 章故事版的画面：不要怕、我没有孩子、数星星、劈开摆好的祭牲、大黑暗、从中间经过的炉子和火把、从埃及河到幼发拉底河。
// 光的颜色照第 12、13 章：亚伯兰 金带光圈，撒莱 淡粉；大马士革人以利以谢 大一点的蓝白；以后的后代 空心小金圈，在别人地上作奴隶的那几代 蓝白（同出埃及记），监工 红；迦南各族 陶橙。
// 上帝只画一团没有边的金光。祭牲只画成分开的两排、盖着深色粗布的一堆堆，不画血肉。冒烟的炉子 = 古代近东烤饼的陶炉（上面开口、底下一个火门）。
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { WOODC } from './genesis-kit.js';
import { RND } from './genesis-9.js';
import { BRICK } from './genesis-10.js';
import { CANAAN } from './genesis-12.js';
import { GREEN, SANDC } from './genesis-13.js';
import { war14 } from './genesis-14.js';

const STRAW = '226,194,112', CLOTH = '196,164,150', DOVE = '#8a6a62', PIGEON = '#7c86a8';

export const BEATS = [
  { at: '亚伯兰，不要怕', set: 'shield', dur: 7.5, p: { on: 1 } },
  { at: '我一直没有孩子', set: 'heir', dur: 7.5, p: { on: 1 } },
  { at: '生在我家里的一个人', set: 'heir', dur: 7, p: { on: 1, give: 1 } },
  { at: '从你自己身上生出来的', set: 'heir', dur: 7.5, p: { on: 1, give: 0, own: 1 } },
  { at: '你望望天', set: 'stars', dur: 8.5, p: { on: 1 } },
  { at: '你的后代也要这样', set: 'stars', dur: 8, p: { on: 1, kin: 1 } },
  { at: '就把这算作他的义', set: 'stars', dur: 7.5, p: { on: 1, kin: 1, faith: 1 } },
  { at: '从迦勒底的吾珥领出来', set: 'ur', dur: 8, p: { on: 1 } },
  { at: '我凭什么知道', set: 'ask', dur: 7.5, p: { on: 1 } },
  { at: '牵一头母牛', set: 'beasts', dur: 8.5, p: { on: 1 } },
  { at: '从中间劈开', set: 'halves', dur: 8, p: { on: 1 } },
  { at: '有猛禽落下来', set: 'halves', dur: 7.5, p: { on: 1, birds: 1 } },
  { at: '可怕的大黑暗', set: 'halves', dur: 8, p: { on: 1, birds: 1, dark: 1 } },
  { at: '那里的人要苦待他们四百年', set: 'bond', dur: 8.5, p: { on: 1 } },
  { at: '带着大批财物出来', set: 'out', dur: 8, p: { on: 1 } },
  { at: '平平安安地回到你祖先那里', set: 'rest', dur: 8, p: { on: 1 } },
  { at: '到第四代', set: 'fourth', dur: 8.5, p: { on: 1 } },
  { at: '忽然有一个冒烟的炉子', set: 'pass', dur: 9, p: { on: 1 } },
  { at: '从埃及河直到那条大河', set: 'land', dur: 8, p: { on: 1 } },
  { at: '有十族人', set: 'ten', dur: 8, p: { on: 1 } },
];
const START = Object.fromEntries([...new Set(BEATS.map((b) => b.set))].map((k) => [k, { on: 0 }]));
START.heir = { on: 0, give: 0, own: 0 }; START.stars = { on: 0, kin: 0, faith: 0 }; START.halves = { on: 0, birds: 0, dark: 0 };

// 满天的星：[x, y, 大小, 闪, 离中间多远]；还有数星星时一颗接一颗连过去的那一串
const STARS15 = (() => { const q = seeded(1505), out = []; for (let n = 0; n < 4000 && out.length < 330; n++) { const x = L + q() * (R - L), y = -90 + q() * 232, r = 0.9 + q() ** 3 * 2.2; if (out.some((o) => Math.hypot(o[0] - x, o[1] - y) < 11)) continue; out.push([x, y, r, q() * TAU, Math.hypot(x - 200, y - 60)]); } return out.sort((a, b) => a[4] - b[4]); })();
const COUNT = (() => { const S = STARS15.filter(([x, y]) => x > 24 && x < 376 && y > 12 && y < 124), out = [S.reduce((a, b) => (a[0] < b[0] ? a : b))], left = new Set(S); left.delete(out[0]); while (out.length < 24 && left.size) { const [x, y] = out.at(-1); let best = null, bd = 1e9; for (const s of left) { const d = Math.hypot(s[0] - x, s[1] - y); if (d < bd) { bd = d; best = s; } } left.delete(best); out.push(best); } return out; })();

/** 第 15、16 章共用：空摇篮、山羊、祭牲、陶炉、火把 */
export const vow15 = (K) => {
  const { g, at, ell, fill, ink, light, path, ring, seg } = K, C = war14(K), { box, glow, haze, see, shape, sheep, tongue } = C;
  /** 草编的摇篮，(x, y) 是筐口中间，约 70 宽。空的 */
  const crib = (x, y, k, a = 1) => see(a, () => at(x, y, 0, () => { g.scale(k, k); ell(0, 0, 35, 10); fill('#1e1826'); ink(STRAW, 1, 1.6); ell(0, 3, 27, 6); fill('#6a5a48'); shape([[-35, 0], [-32, 20, -18, 23], [0, 26, 18, 23], [32, 20, 35, 0], [22, 10, 0, 10], [-22, 10, -35, 0]]); g.closePath(); fill('#5a4426'); ink(STRAW, 1, 1.4); for (let n = -5; n <= 5; n++) seg(n * 6, 10 - Math.abs(n) * 1.4, n * 4.7, 23 - Math.abs(n) * 0.5, STRAW, 0.55, 0.9); for (const v of [14, 19]) { shape([[-32 + v * 0.3, v - 5], [0, v + 4, 32 - v * 0.3, v - 5]]); ink(STRAW, 0.6, 0.9); } }));
  /** 母山羊，头朝右，蹄在 y=0 */
  const goat = (x, y, k, t, dir = 1) => at(x, y, 0, () => { g.scale(k * dir, k); const E = '232,214,190', B = '#5a4a44'; for (const [lx, ph] of [[-18, 0], [-12, 2.3], [12, 1.2], [18, 3.4]]) { const w = Math.sin(t + ph) * 4; for (const [c, q] of [[E, 3.6], ['90,74,68', 1.8]]) { path([[lx, -20], [lx + w * 0.4, -10], [lx + w, 0]]); ink(c, 1, q); } }
    shape([[-24, -34], [-30, -40, -29, -46]]); ink(E, 1, 3); shape([[-24, -34], [-8, -39, 10, -36], [18, -38, 24, -48], [30, -54, 36, -50], [44, -42, 42, -39], [36, -37, 32, -40], [28, -28, 21, -22], [4, -14, -16, -18], [-28, -22, -24, -34]]); g.closePath(); fill(B); ink(E, 1, 1.4); shape([[29, -51], [22, -64, 10, -62]]); ink('250,226,170', 1, 2.6); shape([[32, -52], [27, -66, 16, -67]]); ink('250,226,170', 1, 2.2); shape([[27, -48], [18, -48, 15, -42], [22, -42, 28, -45]]); g.closePath(); fill(B); ink(E, 1, 1.1); ell(35, -47, 1.3, 1.3); fill(`rgb(${GOLD})`); shape([[38, -39], [38, -31, 34, -29]]); ink(E, 1, 1.4); for (let n = 0; n < 6; n++) seg(-16 + n * 6, -20, -17 + n * 6, -14, E, 0.6, 1); });
  /** 公绵羊：绵羊加一对卷角 */
  const ram = (x, y, k, t) => { sheep(x, y, k, t); at(x, y, 0, () => { g.scale(k, k); for (const [c, w] of [['90,62,34', 5], ['250,226,170', 3]]) { g.beginPath(); for (let q = 0; q < 5.2; q += 0.25) g.lineTo(15 - Math.cos(q - 1.2) * (8 - q * 1.1), -31 + Math.sin(q - 1.2) * (8 - q * 1.1)); ink(c, 1, w); } }); };
  /** 站在地上的斑鸠、鸽子 */
  const dove = (x, y, k, c, now) => at(x, y, 0, () => { g.scale(k, k); const b = Math.max(0, Math.sin(now * 2 + x)) * 1.5; for (const e of [-1, 3]) seg(e, -4, e + 1, 0, '236,150,130', 1, 1.2); shape([[-20, -5], [-10, -12, 0, -13], [4, -20 + b, 9, -20 + b], [15, -19 + b, 14, -14 + b], [12, -5, 2, -3], [-8, -2, -20, -5]]); g.closePath(); fill(c); ink('236,232,240', 1, 1.1); seg(14, -16 + b, 18, -15 + b, GOLD, 1, 1.4); ell(10.5, -17 + b, 0.9, 0.9); fill('#0a1022'); shape([[-14, -6], [-6, -11, 3, -9]]); ink('236,232,240', 0.8, 1); });
  /** 祭牲的一半：长长的一堆，盖着深色粗布，布边皱着垂到地上；朝路那一头的上角露出一只角，两半各一只。(x, y) 底边中间，e -1 左排 1 右排，kind 0 母牛 1 母山羊 2 公绵羊，lit 被火照亮几成 */
  const mound = (x, y, k, lit = 0, e = 1, kind = 0) => at(x, y, 0, () => { g.scale(k * e, k); const H = [[[-31, -15], [-42, -24, -36, -38]], [[-31, -15], [-34, -34, -20, -40]], [[-31, -13], [-46, -20, -45, -8], [-43, -2, -38, -7]]][kind]; for (const [c, w] of [['60,40,24', 6], ['250,226,170', 3.8]]) { shape(H); ink(c, 1, w); }
    const D = () => { shape([[-39, 2], [-40, -10, -30, -17], [-20, -21, -12, -17], [0, -13, 10, -18], [24, -22, 33, -12], [40, -6, 42, 3], [36, 0, 31, 5], [25, 1, 19, 6], [12, 1, 5, 5], [-2, 1, -9, 6], [-16, 1, -23, 5], [-30, 0, -39, 2]]); g.closePath(); }; ell(1, 4, 45, 6); fill('rgba(4,5,12,0.6)'); D(); fill('#3b2f3a'); if (lit > 0) { D(); fill(`rgba(196,110,60,${0.45 * lit})`); } D(); ink(lit > 0.3 ? '255,206,150' : CLOTH, 0.75 + 0.25 * lit, 1.3); for (const P of [[[-28, -15], [-22, -6, -30, 0]], [[-12, -16], [-14, -6, -9, 4]], [[-4, -14], [4, -8, 5, 3]], [[14, -17], [10, -8, 19, 4]], [[28, -14], [24, -6, 31, 3]], [[-24, -10], [-10, -4, 0, -9]], [[8, -10], [20, -5, 32, -8]]]) { shape(P); ink(CLOTH, 0.32 + 0.3 * lit, 1); } });
  /** 两排祭牲（母牛、母山羊、公绵羊，由近到远），中间留一条路。k 分开几成；glowY 火走到的 y */
  const PAIRS = [[196, 56, 0.6], [222, 78, 0.8], [258, 106, 1.08]];
  const rows = (k, glowY = -999, a = 1) => see(a, () => PAIRS.forEach(([y, dx, z], n) => { for (const e of [-1, 1]) mound(200 + e * lerp(z * 30, dx, k), y, z, cl(1 - Math.abs(glowY - y) / 46), e, 2 - n); }));
  /** 烤饼的陶炉：上窄下宽，上面开口冒火冒烟，底下一个火门。底边中间在 (x, y) */
  const oven = (x, y, k, now) => { for (let n = 0; n < 7; n++) { const t = (now * 0.2 + n / 7) % 1; haze(x + Math.sin(t * 6 + n) * 10 * k * t - t * 16 * k, y - (50 + t * 92) * k, (13 + t * 30) * k, (12 + t * 20) * k, 1.15 * Math.sin(Math.PI * cl(t * 0.9 + 0.08)), '150,150,172'); } glow(x, y - 30 * k, 110 * k, 0.55); at(x, y, 0, () => { g.scale(k, k); ell(0, 1, 28, 5); fill('rgba(4,5,12,0.6)'); for (const e of [-7, 1, 8]) tongue(e, -45, 20 - Math.abs(e), 8, now * 4 + e, 1); shape([[-24, 0], [-26, -24, -14, -48], [14, -48], [26, -24, 24, 0], [0, 6, -24, 0]]); g.closePath(); const q = g.createLinearGradient(-24, 0, 24, 0); q.addColorStop(0, '#6a4032'); q.addColorStop(0.5, '#a2603e'); q.addColorStop(1, '#6a4032'); fill(q); ink('255,206,150', 1, 1.6); ell(0, -48, 14, 3.6); fill('#ffb25e'); ink('255,226,170', 1, 1.4); for (const v of [-38, -14]) { shape([[-22 - v * 0.12, v], [0, v + 5, 22 + v * 0.12, v]]); ink('255,206,150', 0.4, 1); } shape([[-8, 0], [-9, -14, 0, -15], [9, -14, 8, 0], [0, 3, -8, 0]]); g.closePath(); fill('#ffc06a'); ink('90,44,26', 1, 1.6); }); };
  /** 火把：一束扎紧的芦苇和细木条，顶上烧得很旺。底在 (x, y) */
  const torch = (x, y, k, now) => { glow(x, y - 62 * k, 120 * k, 0.6); at(x, y, 0.06, () => { g.scale(k, k); for (let n = -3; n <= 3; n++) { seg(n * 0.9, 0, n * 1.7, -56, '96,62,34', 1, 3); seg(n * 0.9, 0, n * 1.7, -56, WOODC, 0.9, 1.1); } for (const v of [-10, -26, -42]) { seg(-5, v, 5, v - 1, '90,54,30', 1, 3.4); seg(-5, v, 5, v - 1, STRAW, 1, 1.5); } for (const e of [-4, 4, 0]) tongue(e, -52, e ? 24 : 38, e ? 9 : 12, now * 5 + e, 1); }); };
  /** 以后的后代：空心的小金圈 */
  const tobe = (x, y, r, a = 1, c = GOLD) => { if (a <= 0.01) return; ring(x, y, r + 1.4, c, 0.95 * a, 1.2); light(x, y, r * 0.55, c, 0.4 * a); };
  return { ...C, crib, dove, goat, mound, oven, ram, rows, tobe, torch };
};

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, palm, path, ring, seg, sky } = K, C = vow15(K);
  const { abram, along, arcs, boss, citadel, crib, day, donkey, dove, drying, earth, folk, glory, goat, gone, goods, haze, longTent, mudpit, oak, oven, ox, plant, prints, pylon, pyramid, quad, ram, range, river, rock, rows, sarai, see, shape, sheep, stack, tent, tobe, torch, town, trail, village } = C;
  const servant = (x, y) => { light(x, y, 5.4, LAMP, 1); ring(x, y, 9.4, LAMP, 0.7, 1.1); };
  const HILLS = [[60, 270, 54], [344, 280, 60], [-190, 270, 48], [590, 280, 54]];

  return {
    shield({ now, p }) {
      // 夜里，黑影一样的矛从右边逼过来。一面发着金光的盾（木框绷花牛皮的长方盾，上下平直、腰略收，看得见背面的木握把）立在亚伯兰前面，矛尖到了跟前就停住、暗下去；帐篷安安稳稳
      const k = p.on, a = ramp(k, 0.2, 0.6), f = ramp(k, 0.55, 0.95); sky(1); glory(170, 26, 0.5 + 0.5 * k, now, 54); hills(156, L, R, 0.7); earth(160, '#2a2f38', PALE, 0.5); longTent(66, 208, 1.1, 0.9); haze(330, 206, 130, 80, 0.9 * (1 - f), '110,30,40'); for (let n = 0; n < 9; n++) { const x = lerp(430, 268, ease(cl(k * 1.9))) + (n % 3) * 26, y = 184 + Math.floor(n / 3) * 26; see(1 - 0.72 * f, () => at(x, y, -Math.PI / 2, () => { seg(0, -30, 0, 34, '150,70,70', 1, 2.2); path([[-4, -30], [0, -44], [4, -30]]); g.closePath(); fill('#8a3a40'); ink('240,150,140', 1, 1.1); })); }
      haze(186, 210, 80 * a, 70 * a, a); see(a, () => at(198, 208, 0.13, () => { const S = (m) => { const w = 27 - m, h = 38 - m; shape([[-w, -h], [0, -h + 1.5, w, -h], [w - 6, 0, w, h], [0, h - 1.5, -w, h], [-w + 6, 0, -w, -h]]); g.closePath(); }; S(0); fill('rgba(122,84,48,0.96)'); for (const [x, y, u, v, t] of [[-10, -22, 9, 7, 0.3], [11, -17, 6, 9, -0.2], [-8, 20, 7, 9, 0.5], [12, 24, 7, 5, -0.4]]) { ell(x, y, u, v, t); fill('rgba(196,140,82,0.55)'); } S(0); ink('255,240,204', 1, 2.6); S(5); ink('70,44,26', 0.9, 1.3); for (let n = 0; n < 7; n++) for (const e of [-1, 1]) { const y = -31 + n * 10.3, x = e * (24.5 - 5.4 * (1 - (y / 38) ** 2)); seg(x - 2.6, y - 1.5, x + 2.6, y + 1.5, '255,240,204', 0.9, 1.2); } for (const [c, w] of [['56,34,20', 7], [WOODC, 4]]) { seg(-20, 3, 20, 3, c, 1, w); shape([[-10, 3], [0, -14, 10, 3]]); ink(c, 1, w * 0.8); } })); abram(140, 226, now, 7);
    },
    heir({ now, p }) {
      // 帐篷前：亚伯兰和撒莱，中间一只空摇篮，旁边一堆家产，另一头是仆人以利以谢（蓝白）。第二刻：家产挪到仆人那边。第三刻：家产挪回来，一个空心的小金圈从亚伯兰身上出来，落在摇篮上
      const k = p.on, v = ease(p.give), o = p.own, c = ease(cl(o * 1.3)); sky(1); hills(130, L, R, 0.7); earth(134, '#2f2c36', BRICK, 0.6); longTent(200, 192, 1.95, 0.9); for (const x of [-70, 470]) longTent(x, 180, 0.9, 0.8); glory(200, 30, c, now, 46);
      const gx = lerp(lerp(252, 316, v), 252, c), e = lerp(460, 366, ease(k)); goods(gx, 256, 1.05, ramp(k, 0.45, 0.95)); trail((u) => [lerp(230, gx - 30, u), 262], v, LAMP, 0.8, 6, 1.6); haze(e, 238, 46 * v + 10, 34 * v + 8, 0.9 * v, LAMP); servant(e, 238); crib(170, 240, 0.95); haze(170, 236, 50 * c, 36 * c, c); const ax = 98, ay = 230; abram(ax, ay, now, 6.8); sarai(60, 246, now, 5.4); arcs(ax + 6, ay - 4, now, GOLD, 1 - c, 46, -0.7, 0.4); if (o > 0.01) { const u = ease(cl(o * 1.5 - 0.1)); trail((q) => [lerp(ax, lerp(ax, 170, u), q), lerp(ay, lerp(ay, 230, u), q) - Math.sin(Math.PI * q * u) * 22], 1, GOLD, 0.8, 10, 1.3); tobe(lerp(ax, 170, u), lerp(ay, 230, u) - Math.sin(Math.PI * u) * 22, 4.6, cl(o * 5)); }
    },
    stars({ now, p }) {
      // 帐篷外面，满天的星一颗颗出来。一条细金线从一颗走到下一颗，数过的圈起来：数不完。第二刻：地上也一点一点亮起空心的小金圈，和天上一样多。第三刻：线不数了，光静静落到亚伯兰身上
      const k = p.on, n2 = p.kin, f = p.faith; sky(0.6); for (const [x, y, r, t, d] of STARS15) { const a = ease(cl(k * 2.4 - d / 330)) * (0.75 + 0.25 * Math.sin(now * 1.6 + t)); if (a < 0.02) continue; if (r > 1.6) { const q = r * 3.2; seg(x - q, y, x + q, y, LAMP, 0.6 * a, 0.7); seg(x, y - q, x, y + q, LAMP, 0.6 * a, 0.7); } light(x, y, r * a, r > 1.3 ? '255,240,208' : LAMP, a); }
      { const m = cl(k * 1.5 - 0.5) * (COUNT.length - 1), a = 1 - 0.85 * f, i = Math.floor(m), pts = COUNT.slice(0, i + 1).map((s) => s.slice(0, 2)); if (m > 0 && i < COUNT.length - 1) pts.push([lerp(COUNT[i][0], COUNT[i + 1][0], m - i), lerp(COUNT[i][1], COUNT[i + 1][1], m - i)]); for (let n = 0; n < pts.length; n++) { const b = cl(1 - (pts.length - 1 - n) / 9); if (n && b > 0) seg(...pts[n - 1], ...pts[n], GOLD, 0.85 * a * b, 1.2); if (n < pts.length - 1) ring(...pts[n], 5, GOLD, (0.45 + 0.45 * b) * a, 1); } }
      hills(172, L, R, 0.7); earth(176, '#1f2734', PALE, 0.5); longTent(56, 206, 0.95, 0.9); if (n2 > 0) for (let n = 0; n < 170; n++) { const x = L + RND[n + 300] * (R - L), y = 184 + RND[n + 480] * 96, d = Math.hypot(x - 200, (y - 226) * 2); if (d < 40 || (x > -4 && x < 118 && y < 214)) continue; tobe(x, y, 1.8 + (y - 180) * 0.016, ease(cl(n2 * 2.9 - Math.min(d, 360) / 190))); }
      if (f > 0) { haze(200, 226, 110 * f, 60 * f, 1.2 * f); for (let n = 0; n < 12; n++) { const u = (n / 12 + now * 0.05) % 1; ell(200 + Math.sin(n * 2.3) * 16, lerp(-10, 220, u), 1.6, 1.6); fill(`rgba(255,240,204,${f * Math.sin(Math.PI * u)})`); } } const w = ease(cl(k * 2.2)), ax = lerp(66, 200, w); trail((u) => [lerp(66, ax, u), lerp(214, 236, u)], 1, GOLD, 0.6 * (1 - n2), 10, 1.4); abram(ax, lerp(208, 228, w), now, 7 + 1.4 * f);
    },
    ur({ now, p }) {
      // 右边是吾珥：大河边的泥砖城，一座阶梯形的高台。上帝的光在前面走，亚伯兰跟着，从城外一路走到左边迦南的山地；到了，那片地亮起来
      const k = ease(p.on), F = along([[330, 224], [290, 184], [230, 160], [170, 166], [120, 194], [84, 230]]), [x, y] = F(k), e = ramp(k, 0.7, 1); sky(1); hills(128, L, R, 0.6); earth(132, '#3a3434', BRICK, 0.6); { shape([[L - 60, 134], [110, 134], [150, 180, 130, 230], [120, 270, 140, 330], [L - 60, 330]]); g.closePath(); fill('#2f4a3e'); ink(GREEN, 0.7, 1.1); } range(172, [[30, 130, 34], [100, 90, 24], [-90, 170, 36], [-240, 190, 40]], '#36544a', GREEN, 0.8); for (const [a, b, z] of [[20, 214, 0.7], [118, 214, 0.55], [40, 256, 0.9], [-60, 226, 0.8]]) plant('round', a, b, z, now, a); haze(50, 214, 120 * e, 60 * e, 1.1); river([[256, 134, 2], [286, 168, 5], [262, 214, 12], [300, 300, 24]], now); town(352, 206, 0.8); for (const [a, b, h] of [[246, 200, 30], [396, 224, 34], [280, 244, 34]]) palm(a, b, h, 1);
      trail(F, 1, SANDC, 0.35, 40, 1.2); prints(F, k, GOLD, 1.1, 0.045); const [hx, hy] = F(cl(k + 0.16)); glory(lerp(hx, 90, k), hy - 84, 0.9, now, 34); abram(x, y - 2, now, 6.6);
    },
    ask({ now, p }) {
      // 夜里，亚伯兰只有一顶帐篷；四面的山上、谷里都是别人的城和村子。一片金光铺出去，像是已经归他了，又慢慢淡掉，地还是别人的；他的话一圈圈往上问
      const k = p.on, a = ramp(k, 0.05, 0.4) * (1 - 0.88 * ramp(k, 0.55, 0.95)); sky(1); glory(200, 6, 0.6, now, 36); range(166, HILLS, '#26394a', '140,190,190', 0.8); earth(168, '#2d3a38', GREEN, 0.6); haze(200, 214, 330 * a, 90 * a, 1.2 * a); citadel(52, 118, 0.42); citadel(350, 112, 0.44); for (const [x, y, n] of [[70, 192, 4], [334, 190, 14], [16, 236, 24], [388, 238, 34], [-120, 200, 44], [520, 200, 54], [200, 182, 64]]) { village(x, y, 0.8, 4, n); for (let m = 0; m < 4; m++) light(x - 22 + m * 15, y + 7, 2.7, CANAAN, 1); } tent(156, 246, 1.3); abram(206, 246, now, 7); arcs(206, 238, now, GOLD, ramp(k, 0.3, 0.5), 96, -Math.PI / 2, 0.42);
    },
    beasts({ now, p }) {
      // 牲口一样样牵来：母牛、母山羊、公绵羊；然后是一只斑鸠、一只雏鸽
      const k = p.on, E = [0.32, 0.16, 0, 0.5, 0.62].map((d) => ease(cl((k - d) * 3.4))), go = (n) => (E[n] < 0.98 ? now * 5 : 0); day(0.5); range(142, HILLS, '#33505a', '150,200,190', 0.7); earth(144, '#46493c', GREEN, 0.6); oak(-70, 206, 0.9, now); oak(470, 206, 0.9, now); abram(36, 246, now, 7);
      ox(lerp(-160, 92, E[0]), 208, 1.0, go(0)); goat(lerp(-160, 214, E[1]), 208, 1.05, go(1)); ram(lerp(-160, 322, E[2]), 208, 1.15, go(2)); see(E[3], () => dove(160, 262 - (1 - E[3]) * 50, 1.5, DOVE, now)); see(E[4], () => dove(256, 262 - (1 - E[4]) * 50, 1.25, PIGEON, now));
    },
    halves({ now, p }) {
      // 母牛、山羊、绵羊原来各站在路中间；盖上深色的粗布，每一头分成两半，往两边挪开，摆成两排，中间留出一条路；两只鸟放在路的那一头，没有分开。第二刻：黑色的猛禽俯冲下来，亚伯兰来回跑，把它们赶走。第三刻：太阳落到山后，亚伯兰的光低下去、变小，一大片黑暗从上面压下来
      const o = p.on, k = ramp(o, 0.62, 0.98), cov = ramp(o, 0.42, 0.6), b = p.birds, d = p.dark, e = ease(d); day(0.75 * (1 - e)); if (e < 0.99) C.sun(330, lerp(lerp(56, 92, b), 176, e), 15, now, 1 - 0.7 * e); range(160, HILLS, '#33404e', '150,190,190', 0.7); earth(162, '#4a4438', SANDC, 0.6); shape([[186, 174], [214, 174], [262, 300], [138, 300]]); g.closePath(); fill('rgba(120,102,78,0.4)'); dove(172, 180, 0.7, DOVE, 0); dove(230, 180, 0.6, PIGEON, 0); see(1 - cov, () => { ram(200, 196, 0.62, 0); goat(200, 224, 0.8, 0); ox(200, 260, 0.86, 0); }); rows(k, -999, cov);
      if (b > 0.01 && d < 0.5) for (let n = 0; n < 6; n++) { const s = n % 2 ? 1 : -1, t = cl(b * 1.25 - n * 0.05), dn = ramp(t, 0, 0.42), up = ramp(t, 0.5, 0.95), x = lerp(lerp(200 + s * (60 + n * 22), 200 + s * (54 + n * 9), dn), 200 + s * (70 + (n >> 1) * 52), up), y = lerp(lerp(-20, 168 + (n % 3) * 14, dn), 36 + ((n * 2) % 5) * 15, up); see(1 - d * 2, () => C.eagle(x, y, 0.5, now * 5 + n, s * (dn < 0.98 ? 2.7 : up > 0.02 ? 0.8 : 1.6))); }
      const bx = (q) => 200 + Math.sin(q * Math.PI * 3) * 60 * (1 - e), ax = bx(b), ay = lerp(246, 262, e); if (b > 0.02 && b < 0.99) for (const q of [1, 2, 3]) light(bx(b - q * 0.03), 246, 4 - q, GOLD, 0.5); arcs(ax, ay - 8, now * 1.5, GOLD, Math.sin(Math.PI * cl(b)), 60, -Math.PI / 2, 0.7);
      if (d > 0.01) { g.fillStyle = `rgba(3,4,10,${0.5 * e})`; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let n = 0; n < 20; n++) { const x = L + n * 62 + Math.sin(now * 0.3 + n) * 12, y = lerp(-90, 40 + (n % 4) * 34, e); haze(x, y, 90, 66, 1.8 * e, '2,2,8'); shape([[x - 60, y], [x - 20, y + 16 + Math.sin(now * 0.5 + n) * 4, x + 30, y + 2], [x + 60, y + 14, x + 90, y - 4]]); ink('110,104,140', 0.35 * e, 1); } } abram(lerp(lerp(40, ax, k), 200, e), ay, now, lerp(7, 4.4, e), 1 - 0.35 * e);
    },
    bond({ now, p }) {
      // 上帝说的以后：别人的地上，一排排晒着的砖、和泥的坑、越垒越高的墙。蓝白的光来来回回搬砖，红色的监工拿着棍子。上面四排短线，一排一百年
      const k = p.on, H = Math.round(2 + 7 * ease(k)); day(0.45); pyramid(330, 152, 0.4); pylon(60, 162, 0.42, 1); hills(150, L, R, 0.5); earth(154, '#56442f', SANDC, 0.7); { const N = Math.floor(400 * cl(k * 1.2)); g.beginPath(); for (let n = 0; n < N; n++) { const x = 52 + (n % 100) * 3, y = 34 + Math.floor(n / 100) * 15; g.moveTo(x, y); g.lineTo(x, y - (n % 10 ? 6 : 10)); } ink(LAMP, 0.9, 1); }
      stack(292, 214, 6, H, 15, 7.5); drying(40, 214, 6, 4, 1, 0.92); mudpit(-70, 230, 54, 16, now); drying(480, 214, 7, 4, 1, 1); for (let n = 0; n < 16; n++) { const u = (now * 0.07 + n / 16) % 1, back = u > 0.5, v = back ? 2 - u * 2 : u * 2, x = lerp(196, 288, v), y = (back ? 262 : 232) + Math.sin(v * 5 + n) * 4 - v * 6; folk(x, y, 1, 3); if (!back) quad([[x - 6, y - 12], [x + 6, y - 12], [x + 6, y - 6], [x - 6, y - 6]], '#94694c', SANDC, 1, 0.9); } for (const [x, y, d] of [[238, 204, 1], [340, 246, -1], [96, 206, 1]]) boss(x, y, 1.05, now, d);
    },
    out({ now, p }) {
      // 左边那个国：上帝的光照下来，宫门裂开、灯灭了。蓝白的光一长队从那里走出来往右走，带着驴、羊群和一堆堆财物
      const k = ease(p.on), j = ramp(p.on, 0.05, 0.35), go = k < 0.985 ? now * 5 : 0, X = lerp(120, 392, k); sky(1); { const q = g.createLinearGradient(200, 0, 460, 0); q.addColorStop(0, 'rgba(200,150,96,0)'); q.addColorStop(1, `rgba(210,150,90,${0.5 * k})`); g.fillStyle = q; g.fillRect(200, -300, R, 460); } hills(152, L, R, 0.6); earth(156, '#4a3e34', SANDC, 0.7); haze(52, 130, 70, 110, j); glory(52, 24, j, now, 44); pyramid(-70, 170, 0.5); pylon(56, 190, 0.62, 1 + j); for (const e of [22, 92]) { path([[e, 96], [e + 7, 116], [e - 3, 134], [e + 8, 156], [e, 188]]); ink('8,10,20', j, 2.6); } for (let n = 0; n < 7; n++) gone(-6 + n * 11, 206 + (n % 2) * 8, 3, j);
      const Q = (d, f) => { if (X - d > 70) f(X - d); }; for (let n = 0; n < 84; n++) Q((n % 28) * 11 + RND[n] * 6, (x) => folk(x, 208 + Math.floor(n / 28) * 13 + RND[n + 90] * 6, 1, 2.6 + RND[n + 20])); for (const d of [60, 200]) Q(d, (x) => donkey(x, 266, 0.54, go, 1)); for (const d of [120, 262]) Q(d, (x) => goods(x, 266, 0.72)); for (const d of [158, 172, 14, 30]) Q(d, (x) => sheep(x, 266, 0.5, go));
    },
    rest({ now, p }) {
      // 黄昏，山边有一个石洞。洞里已经有几个安静的光圈（他的祖先）。亚伯兰的光慢慢走过去，走进洞里，在他们旁边停下，变成一圈柔和的光
      const k = ease(p.on), r = ramp(p.on, 0.72, 1), F = along([[352, 250], [290, 246], [206, 246], [146, 226]]), [x, y] = F(k); day(0.6 * (1 - 0.4 * k)); C.sun(338, lerp(112, 140, k), 14, now, 1 - 0.3 * k); hills(166, L, R, 0.6); earth(170, '#4a4438', SANDC, 0.6); path([[L - 60, 246], [L - 60, 84], [-190, 70], [-120, 82], [-60, 58], [10, 64], [60, 50], [130, 58], [176, 78], [206, 84], [222, 126], [240, 150], [246, 196], [262, 222], [252, 240], [120, 248]]); g.closePath(); fill('#4a4454'); ink('206,196,190', 0.9, 1.5); for (const [a, b, c, d] of [[-60, 100, 40, 96], [70, 84, 160, 100], [190, 120, 226, 142], [-180, 130, -70, 122], [-40, 160, 50, 150], [200, 180, 240, 200], [-150, 190, -60, 200], [0, 206, 60, 200], [60, 50, 66, 84], [176, 78, 184, 110], [-60, 58, -54, 100]]) seg(a, b, c, d, '206,196,190', 0.32, 1);
      path([[78, 240], [80, 170], [90, 156], [112, 150], [150, 152], [166, 164], [172, 240]]); g.closePath(); fill('#12101c'); ink('206,196,190', 1, 1.6); haze(125, 216, 56, 34, 0.6 + 0.6 * r); for (const [a, b] of [[94, 230], [106, 214], [118, 230]]) { ring(a, b, 6.5, '255,226,158', 0.9, 1.4); haze(a, b, 14, 12, 0.8); } rock(214, 246, 44, 40, '#5a5466'); oak(400, 236, 0.9, now); plant('flower', 268, 262, 0.8, now, 1); plant('grass', 40, 262, 0.8, now, 2); trail(F, k, GOLD, 0.6, 16, 1.5); abram(x, y, now, 6.6, 1 - 0.55 * r); ring(x, y, 7, '255,226,158', r, 1.6); haze(x, y, 30, 24, r);
    },
    fourth({ now, p }) {
      // 一条长路，从左边别人的地通到右边。一代人的光走一段就停下，只剩圈；下一代接着走；第四代走回到迦南。右边亚摩利人的城里，窗子红了一半，还没有全红
      const k = p.on, F = along([[18, 232], [96, 246], [176, 232], [250, 244], [312, 232]]); sky(1); pyramid(-90, 182, 0.4); pylon(10, 184, 0.34, 1); hills(156, L, R, 0.6); earth(160, '#3f3a36', SANDC, 0.6); { shape([[R + 60, 162], [262, 162], [240, 210, 268, 320], [R + 60, 320]]); g.closePath(); fill('#2f4a3e'); ink(GREEN, 0.8, 1.1); } citadel(346, 200, 0.7, 0.1 + 0.42 * k); for (const [x, y] of [[270, 190], [292, 266], [470, 220]]) plant('round', x, y, 0.7, now, x); trail(F, 1, SANDC, 0.45, 60, 1.2);
      for (let m = 0; m < 4; m++) { const q = k * 4.5 - m * 1.05, t = ease(cl(q)), past = m < 3 ? ramp(q, 1.1, 1.6) : 0; if (q <= 0 && m) continue; const u = (m + t) / 4; for (let n = 0; n < 9; n++) { const [x, y] = F(cl(u - 0.02 - (n % 3) * 0.022)), yy = y + (Math.floor(n / 3) - 1) * 10 + RND[n + m * 9] * 4; if (past > 0.5) ring(x, yy, 3.4, LAMP, 0.7, 1); else light(x, yy, m === 3 ? 3.8 : 3, m === 3 && t > 0.7 ? GOLD : LAMP, 1); } } const e = ramp(k, 0.8, 1); haze(300, 232, 60 * e, 36 * e, e);
    },
    pass({ now, p }) {
      // 天全黑了。两排盖着的祭牲中间，一个冒着浓烟的陶炉和一支烧着的火把，从远处一直走到近处，走到哪里，哪里的布就被照亮。亚伯兰的光在一边睡着，没有走
      const k = ease(cl(p.on * 1.08)), y = lerp(178, 256, k), z = lerp(0.42, 1.2, k); sky(0.75); g.fillStyle = 'rgba(3,4,10,0.45)'; g.fillRect(L - 300, -400, R - L + 600, 1100); range(160, HILLS, '#131a2c', PALE, 0.4); earth(162, '#1c1a22', PALE, 0.35); haze(200, y - 10, 190 * z, 70 * z, 1.3, '255,170,92'); for (let n = 0; n < 24; n++) { const u = n / 24; if (u > k) break; ell(200 + Math.sin(n * 2.4) * 10 * lerp(0.4, 1.2, u), lerp(178, 256, u), 2.4 * lerp(0.5, 1.2, u), 1); fill('rgba(255,200,130,0.75)'); }
      dove(164, 180, 0.7, DOVE, 0); dove(238, 180, 0.6, PIGEON, 0); rows(1, y); oven(200 - 21 * z, y, z, now); torch(200 + 25 * z, y + 2, z, now); abram(36, 262, now, 4.6, 0.7);
    },
    land({ now, p }) {
      // 从高处看整片地：左边是埃及河和金字塔，右边是大河幼发拉底和河边的泥砖城；金光从左边这条河铺到右边那条河，中间的山、树、帐篷都亮
      const k = p.on, f = ease(cl(k * 1.2)); sky(1); glory(200, 16, 1, now, 46); hills(110, L, R, 0.6); earth(114, '#2f3c38', GREEN, 0.5); { shape([[L - 60, 114], [34, 114], [70, 200, 50, 330], [L - 60, 330]]); g.closePath(); fill('#5a4632'); } g.save(); g.beginPath(); g.rect(L - 300, 115, R - L + 600, 500); g.clip(); haze(44 + 156 * f, 200, 60 + 180 * f, 110, 1.5 * cl(f * 3)); haze(44 + 156 * f, 200, 40 + 130 * f, 74, 0.8 * f); g.restore(); river([[40, 116, 2], [22, 150, 6], [48, 190, 11], [18, 236, 17], [40, 310, 28]], now); river([[352, 116, 2], [378, 150, 6], [350, 190, 11], [384, 236, 17], [356, 310, 28]], now); pyramid(-46, 174, 0.44); for (const [x, y, h] of [[-8, 196, 30], [66, 206, 30], [334, 176, 26], [400, 210, 34]]) palm(x, y, h, 1); town(452, 196, 0.6); range(160, [[130, 100, 24], [210, 110, 28], [284, 90, 22]], '#38554a', GREEN, 0.9); range(206, [[120, 100, 20], [280, 100, 20]], '#3a5a4a', GREEN, 0.9); for (const [x, y, z] of [[100, 226, 0.6], [306, 230, 0.6], [150, 180, 0.45], [252, 182, 0.45]]) plant('round', x, y, z, now, x); for (let n = 0; n < 46; n++) { const x = 72 + RND[n + 610] * 256, y = 130 + RND[n + 700] * 150; if (Math.hypot(x - 200, (y - 236) * 1.6) < 34) continue; tobe(x, y, 2.4, cl((44 + 320 * f - x) / 30) * 0.95); } for (const d of [0, Math.PI]) arcs(200, 236, now, GOLD, f, 110, d, 0.22); abram(200, 236, now, 6.8);
    },
    ten({ now, p }) {
      // 同一片地上的十族人：山上、谷里、旷野边，十个地方一个接一个亮起灯来，有的住城，有的住村子，有的住帐篷；亚伯兰的一顶小帐篷在中间
      const k = p.on, W = [[36, 168, 0], [116, 150, 1], [200, 140, 0], [288, 150, 1], [366, 168, 0], [26, 216, 2], [374, 218, 2], [70, 264, 1], [200, 274, 2], [330, 264, 1]]; sky(1); range(116, [[60, 240, 30], [330, 260, 34], [200, 160, 22], [-190, 260, 32], [580, 280, 34]], '#26394a', '140,190,190', 0.7); earth(118, '#2d3f38', GREEN, 0.5); for (let n = 0; n < 22; n++) plant(n % 3 ? 'grass' : 'round', L + n * 57 + RND[n] * 22, 132 + RND[n + 60] * 130, 0.4, now, n);
      W.forEach(([x, y, t], n) => { const a = ease(cl(k * 11 - n)), z = lerp(0.8, 1.15, (y - 140) / 130); haze(x, y - 4, 52 * z * a, 32 * z * a, a, CANAAN); if (t === 0) citadel(x, y, 0.3 * z, 0, 0.4 + 0.6 * a); else if (t === 1) village(x, y, 0.7 * z, 4, n * 11, 0.4 + 0.6 * a); else for (const e of [-1, 1]) longTent(x + e * 22 * z, y + e * 3, 0.42 * z, 0.9 * a); for (let m = 0; m < 5; m++) light(x + (m - 2) * 9 * z, y + 9 * z + (m % 2) * 4, 2.5 * z * (0.5 + 0.5 * a), CANAAN, 0.25 + 0.75 * a); }); haze(200, 210, 80, 40, 0.8); tent(180, 210, 1.2); abram(218, 214, now, 6.4);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
