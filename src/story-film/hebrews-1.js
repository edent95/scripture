// 《希伯来书》第 1 章的画面：上帝借儿子说话；儿子比天使尊贵；天地像衣服一样旧了，他始终一样。
// 谁是哪种光（第 1–7 章一致）：儿子耶稣 金光（大一点，带光芒），写信的人没有名字 = 一盏白光 NONAME，听信的人 蓝白；上帝没有样子，只是从高处来的暖白光；
//   天使 一团暖白加长短不一的细光（照路加福音）；摩西 金加一根杖，亚伦 橙，旧约里的百姓 蓝白，仇敌 红。
//
// ── hebProps(K)：第 2–7 章从这里 import ──
//   P = 保罗书信的零件（letterProps），T = 会幕与献祭（riteProps），S = 旷野与西奈山（sinaiProps），C = 亚伯拉罕与麦基洗德（war14），angel 天使
//   land(H, o) 夜里的近东土地；son(x, y, r, now, a) 儿子；high(x, y, r, a) 高处来的光；fall(x0, y0, x1, y1, now, o) 落下来的光粒；
//   folk(list, now, warm, r) 听信的人，warm 0–1 变暖；writer(x, y, r, now) 写信的人；walk(now, on) 走路的起伏；home(x, y, k, lit) 泥砖平顶屋；
//   writing({...}) 写信的桌子；sheet(x, y, w, h, o) 挂着的一块布；seat(x, y, k) 石头宝座；rod(x, y, h) 直的权杖
import { GOLD, L, LAMP, PALE, R, TAU, cl, ease, lerp, makeFilm, ramp, seeded } from './kit.js';
import { letterProps, scatter } from './philippians-1.js';
import { riteProps } from './exodus-29.js';
import { sinaiProps } from './legacy/exodus-19.js';
import { war14 } from './legacy/genesis-14.js';
import { lukeProps } from './legacy/luke-1.js';

export { scatter };
export const NONAME = '246,242,232', WARM = '255,232,184', HOLY = '255,242,212', AARON = '246,152,84', RED = '226,104,80', CLAY = '240,196,140', FAIR = '255,240,212', SOIL = '#2a2438', LINEN = '240,232,212';
export const RND = (() => { const q = seeded(5801); return Array.from({ length: 900 }, () => q()); })();

/** 会幕的院子，第 2、5、7、8、9、13 章也用。T 要有 view、court、shrine、altar（exodus-26.js 的整套）。
 *  yardFront(T, x, y, k, now)  从院门外看：门帘正中落在 (x, y)，白细麻院帷、铜座的柱子，会幕在里面；k 一肘几点
 *  yardFar(T, x, y, k, now)    从高处看整座院子，院子中心在 (x, y)
 *  yardWall(T, y, now, k)      站在院子里看：会幕后面横着的一道白细麻院帷，脚在 y */
export const yardFront = (T, x, y, k, now, { fire = 0.6 } = {}) => { const V = T.view({ x, y, k, ox: 100, oy: 25, ax: 0.2, ay: 0.16, bx: 0.98, by: 0.03 }); T.court(V, now, { inner: () => { T.shrine(V.shift(18, 20), now, { screen: 1 }); T.altar(V, 76, 25, now, { poles: 0, fire }); } }); return V; };
export const yardFar = (T, x, y, k, now, { fire = 0.6, inner = null } = {}) => { const V = T.view({ x, y, k, ox: 50, oy: 25, ax: 0.96, ay: 0.2, bx: 0.62, by: 0.62 }); T.court(V, now, { inner: () => { T.shrine(V.shift(18, 20), now, { screen: 1 }); T.altar(V, 76, 25, now, { poles: 0, fire }); inner?.(V); } }); return V; };
export const yardWall = (T, y, now, k = 7) => { const V = T.view({ x: 200, y, k, ox: 50, oy: 50, ax: 1, ay: 0, bx: 0, by: 0 }); for (const d of [-100, 0, 100]) T.court(V.shift(d, 0), now, { south: 0, west: 0, east: 0, gate: 0, floor: 0 }); };

export const hebProps = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, ring, seg, sky } = K, P = letterProps(K), T = riteProps(K), S = sinaiProps(K), C = war14(K), { angel: big } = lukeProps(K), { haze, box, poly, fade } = P;
  /** 天使：近看照路加福音；远看（k 小）只剩一团光和几道长短不一的细光 */
  const angel = (x, y, now, a = 1, k = 1) => { if (k >= 0.6) return big(x, y, now, a, k); if (a <= 0.01) return; haze(x, y, 96 * k, 0.75 * a, HOLY); for (let n = 0; n < 9; n++) { const t = (n / 9) * TAU + 0.3 + x, q = (22 + ((n * 7) % 5) * 7 + 3 * Math.sin(now * 1.3 + n * 2)) * k; path([[x + Math.cos(t - 0.16) * 9 * k, y + Math.sin(t - 0.16) * 9 * k], [x + Math.cos(t) * q * 1.3, y + Math.sin(t) * q * 1.3], [x + Math.cos(t + 0.16) * 9 * k, y + Math.sin(t + 0.16) * 9 * k]]); g.closePath(); fill(`rgba(${HOLY},${0.42 * a})`); } light(x, y, 11 * k, HOLY, a); };
  const land = (H, { clear = 0.9, hill = 0.7, day = 0, c = SOIL } = {}) => { sky(clear); if (day > 0.01) K.dawn(day); if (hill) hills(H, L - 100, R + 100, hill); S.earth(H, c, '222,190,140', 0.55); };
  const son = (x, y, r, now, a = 1, ray = 1) => { if (a <= 0.01) return; haze(x, y, r * 8, 0.6 * a); if (ray) P.rays(x, y, r * 1.7, r * 2.9, now, 0.8 * a * ray, GOLD, 22); light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), GOLD, a); };
  const high = (x, y, r, a = 1) => { haze(x, y, r, 0.75 * a, HOLY); haze(x, y, r * 0.45, 0.8 * a, '255,250,236'); };
  const fall = (x0, y0, x1, y1, now, { n = 12, k = 1, r = 1.9, sp = 0.22, w = 6, c = WARM, a = 1, ph = 0 } = {}) => P.flow((t) => [lerp(x0, x1, t) + Math.sin(t * 8 + x0) * w, lerp(y0, y1, t)], now, { n, k, r, sp, c, a, ph });
  const folk = (list, now, warm = 0, r = 5.4, a = 1) => list.forEach(([x, y, t = 0], n) => { const w = typeof warm === 'function' ? warm(n) : warm, yy = y + Math.sin(now * 1.1 + t) * 0.7; if (w > 0.02) haze(x, yy, r * 5, 0.5 * w * a); light(x, yy, r, LAMP, a * (1 - w * 0.9)); light(x, yy, r * 1.04, WARM, a * w); });
  const writer = (x, y, r, now, a = 1) => { haze(x, y, r * 6, 0.5 * a, NONAME); light(x, y, r * (1 + 0.04 * Math.sin(now * 2)), NONAME, a); };
  const walk = (now, on = 1) => Math.abs(Math.sin(now * 5)) * 1.8 * on;
  const home = (x, y, k, lit = 1, stair = -1) => { if (lit > 0.02) haze(x, y - 16 * k, 70 * k, 0.45 * lit, '244,176,96'); S.home(x, y, k, { lit, stair }); };
  /** 写信的桌子：摊开的纸、芦苇笔、灯。write 写了几成；没有名字的白光跟着笔走 */
  const writing = ({ now, half = 420, write = 0.5, x = 212, y = 146, w = 188, h = 88, H = 226, lit = 1, who = 1 }) => {
    g.fillStyle = '#171a30'; g.fillRect(L, -400, R - L, H + 400); g.beginPath(); for (let r = 0; r * 13 < H + 90; r++) { const yy = H - r * 13; g.moveTo(L, yy); g.lineTo(R, yy); for (let n = 0; n < 45; n++) { const xx = L + n * 28 + (r % 2) * 14; g.moveTo(xx, yy); g.lineTo(xx, yy - 13); } } ink('222,190,140', 0.09, 0.8); S.earth(H, SOIL, '222,190,140', 0.5);
    haze(48, 120, 210, 0.45 * lit, '244,176,96'); poly([[12, 124], [84, 124], [80, 131], [16, 131]], '#5a4030', CLAY, 0.9, 1.1); P.lamp(50, 124, 0.95, now, lit); P.papyrus(x, y, w, h, { write }); P.table(x, y + h / 2 + 13, w + 10, 36); P.inkpot(x - w / 2 + 14, y + h / 2 + 11, 0.9); P.letter(x + w / 2 + 40, H + 14, 44, -0.1, 1.1);
    if (who > 0.01) { const rows = Math.max(3, Math.floor((h - 18) / 8)), d = Math.min(0.9999, cl(write)) * rows * 3, c = Math.floor(d / rows), r = Math.floor(d) % rows, cw = (w - 24) / 3, px = x - w / 2 + 16 + c * cw + (cw - 10) * 0.92 * (d % 1), py = y - h / 2 + 13 + r * 8; seg(px + 3, py - 6, px + 18, py - 36, CLAY, who, 3); seg(px, py, px + 3, py - 6, '36,26,24', who, 2); writer(px + 24, py - 44, 8, now, who); }
  };
  /** 挂着的一块布，上边中间在 (x, y)。dirt 脏的程度 */
  const sheet = (x, y, w, h, { dirt = 0, now = 0, a = 1, c = '#cfc6b2' } = {}) => fade(a, () => { const D = () => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + w * 0.48, y + h); for (let n = 1; n <= 10; n++) g.lineTo(x + w * (0.48 - n * 0.096), y + h + (n % 2 ? 3 : 0) + Math.sin(now * 1.3 + n) * 1.2); g.closePath(); }; D(); fill(c); g.save(); D(); g.clip(); for (let n = 1; n < 7; n++) { g.beginPath(); g.moveTo(x - w / 2 + (n * w) / 7, y); g.quadraticCurveTo(x - w / 2 + (n * w) / 7 + 3, y + h / 2, x - w / 2 + (n * w) / 7 - 1, y + h + 4); ink('96,88,92', 0.4, 1.2); } if (dirt > 0.01) { g.fillStyle = `rgba(112,84,62,${0.55 * dirt})`; g.fillRect(x - w / 2, y, w, h + 6); for (let n = 0; n < 46; n++) { const u = x + (RND[n] - 0.5) * w, v = y + RND[n + 50] * h; seg(u, v, u + 5 + RND[n + 90] * 12, v + (RND[n + 120] - 0.5) * 9, '62,40,34', 0.6 * dirt, 2 + RND[n + 20] * 5); } } g.restore(); D(); ink('255,248,232', 1, 1.5); });
  /** 石头宝座：三级宽台阶、方座、直靠背，座脚在 (x, y) */
  const seat = (x, y, k = 1, glowA = 1) => at(x, y, 0, () => { g.scale(k, k); if (glowA > 0.01) haze(0, -56, 110, 0.7 * glowA); for (let n = 0; n < 3; n++) box(-62 + n * 9, -8 - n * 8, 124 - n * 18, 8, ['#2b3656', '#33406a', '#3b4a78'][n], FAIR, 0.8, 1.1); box(-25, -92, 50, 46, '#4a4258', GOLD, 1, 1.4); for (let n = -2; n < 3; n++) seg(n * 8.4, -87, n * 8.4, -52, GOLD, 0.4, 0.9); box(-29, -97, 58, 7, '#6a5838', GOLD, 1, 1.3); box(-31, -50, 62, 9, '#6a5838', GOLD, 1, 1.4); box(-28, -41, 56, 17, '#4a4258', GOLD, 1, 1.3); for (let n = -2; n < 3; n++) box(n * 11 - 3.5, -38, 7, 11, null, GOLD, 0.6, 0.8); for (const e of [-1, 1]) { box(e * 31 - 4, -66, 8, 42, '#5a4c44', GOLD, 1, 1.2); } });
  /** 直的权杖 */
  const rod = (x, y, h, t = 0) => at(x, y, t, () => { seg(0, 0, 0, -h, '96,66,34', 1, 5.4); seg(0, 0, 0, -h, GOLD, 1, 3); for (const v of [0.12, 0.5, 0.86]) seg(-4, -h * v, 4, -h * v, '255,240,204', 1, 2.6); ell(0, -h - 3, 5, 5.4); fill('#d9ae5c'); ink('255,240,204', 1, 1.2); });
  return { P, T, S, C, angel, land, son, high, fall, folk, writer, walk, home, writing, sheet, seat, rod, haze, box, poly, fade };
};

export const BEATS = [
  { at: '这卷书没有署名', set: 'write', dur: 7, p: {} },
  { at: '多次、用多种方式', set: 'ways', dur: 8, p: {} },
  { at: '他借着儿子对我们说话', set: 'son1', dur: 7.5, p: {} },
  { at: '也借着他造了诸世界', set: 'worlds', dur: 7.5, p: {} },
  { at: '发出的光', set: 'shine', dur: 7, p: {} },
  { at: '是上帝本体的印记', set: 'seal', dur: 7.5, p: {} },
  { at: '用他带着能力的话托住万有', set: 'hold', dur: 7, p: {} },
  { at: '他做成了洗净罪', set: 'wash', dur: 7.5, p: {} },
  { at: '右边坐下', set: 'seated', dur: 7, p: {} },
  { at: '他就比天使高出多少', set: 'higher', dur: 7, p: {} },
  { at: '我今天生了你', set: 'which', dur: 7.5, p: {} },
  { at: '他把长子带进世界的时候', set: 'born', dur: 7.5, p: {} },
  { at: '使他的天使成为风', set: 'wind', dur: 7.5, p: {} },
  { at: '你的宝座存到永永远远', set: 'reign', dur: 8, p: {} },
  { at: '用喜乐的油膏了你', set: 'oil', dur: 7.5, p: {} },
  { at: '你在起初立了地的根基', set: 'base', dur: 8, p: {} },
  { at: '天地都要像衣服一样变旧', set: 'cloak', dur: 7, p: { worn: 1 } },
  { at: '像外袍一样卷起来', set: 'cloak', dur: 7.5, p: { worn: 1, roll: 1 } },
  { at: '使你的仇敌作你的脚凳', set: 'stool', dur: 7.5, p: {} },
  { at: '天使不都是服役的灵', set: 'sent', dur: 8, p: {} },
];
const START = { ...Object.fromEntries(BEATS.map((b) => [b.set, { x: 0 }])), cloak: { worn: 0, roll: 0 } };

const CROWD = scatter(16, 40, 360, 226, 262, 23, 27), WIDE = scatter(20, L, R, 226, 266, 71, 34).filter(([x]) => x < 10 || x > 390);
const TOWN = [[-300, 218, 0.7], [-190, 214, 0.62], [-80, 220, 0.74], [470, 216, 0.68], [580, 220, 0.72], [700, 214, 0.64]];

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, moon, palm, path, ring, seg, sky, water } = K, H = hebProps(K), { P, T, S, C, angel, land, son, high, fall, folk, walk, home, writing, sheet, seat, rod, haze, box, poly, fade } = H;
  const town = (lit = 0.4) => TOWN.forEach(([x, y, k]) => home(x, y, k, lit));
  /** 印章上刻的花样：一棵枣椰树，两边各一颗星 */
  const mark = (x, y, k, c, a, w) => at(x, y, 0, () => { g.scale(k, k); g.beginPath(); g.moveTo(0, 26); g.lineTo(0, -8); for (const e of [-1, 1]) for (const [u, v, q] of [[20, -18, -26], [24, -6, -18], [18, 8, -8], [10, -27, -26]]) { g.moveTo(0, -8); g.quadraticCurveTo(e * u * 0.6, q, e * u, v); } g.moveTo(-12, 27); g.lineTo(12, 27); for (const e of [-1, 1]) for (let n = 0; n < 3; n++) { const t = (n / 3) * Math.PI + 0.26; g.moveTo(e * 25 + Math.cos(t) * 5.5, 17 + Math.sin(t) * 5.5); g.lineTo(e * 25 - Math.cos(t) * 5.5, 17 - Math.sin(t) * 5.5); } ink(c, a, w); });
  return {
    write: ({ s, now, half }) => writing({ now, half, write: 0.12 + 0.62 * cl(s / 6.6) }),
    ways({ s, now }) {
      // 一座着火的山、一丛烧着的荆棘、一卷写了字的皮卷、一顶停着云的帐幕：一处接一处亮起来，话从那里传给底下的人
      land(150, { hill: 0.5 }); const A = [[52, 150], [150, 176], [252, 168], [350, 176]], q = (n) => ramp(s, 0.2 + n * 1.5, 1.6 + n * 1.5);
      S.sinai(44, 152, 88, 92, now, { cloud: 0.9, fire: q(0) }); S.rock(150, 184, 58, 14); for (let n = -4; n < 5; n++) seg(150, 172, 150 + n * 5, 146 + Math.abs(n) * 3, '150,130,100', 1, 1.5); S.holy(150, 170, 0.62, now, q(1)); fade(0.35 + 0.65 * q(2), () => P.scroll(252, 148, 62, 44, 1, q(2))); if (q(2) > 0) haze(252, 140, 70, 0.5 * q(2)); T.shrine(T.view({ x: 350, y: 168, k: 2.5 }), now, {}); S.cloud(350, 116, 30, 16, now, q(3), 0.4 + 0.6 * q(3), 16);
      A.forEach(([x, y], n) => { const k = q(n); light(x + (n ? 0 : 44), y + 22, 6, WARM, 0.25 + 0.75 * k); for (let m = 0; m < 5; m++) { const X = x - 26 + m * 14 + (n ? 0 : 32), Y = 238 + ((m * 7) % 3) * 9; light(X, Y, 4.6, LAMP, 0.45 + 0.55 * k); if (k > 0.4) P.flow((t) => [lerp(x + (n ? 0 : 44), X, t), lerp(y + 28, Y - 6, t)], now, { n: 3, sp: 0.35, ph: m * 0.21, r: 1.5, a: (k - 0.4) * 1.6 }); } });
    },
    son1({ s, now }) {
      const k = ramp(s, 0.2, 4.6), d = ramp(s, 1.5, 7); land(196, { clear: 1 - 0.5 * d, day: 0.55 * d }); town(0.7); home(70, 214, 0.86, 0.5 + 0.5 * d); home(334, 216, 0.9, 0.5 + 0.5 * d, 1); // 天快亮了；一点金光从高处下来，停在听的人当中
      high(200, -30, 170, 0.8 * k); const y = lerp(-20, 176, k); fall(200, -20, 200, y - 14, now, { n: 14, k }); son(200, y, 12, now); folk(CROWD, now, (n) => ramp(s, 3.6 + (Math.abs(CROWD[n][0] - 200) / 170) * 1.8, 5 + (Math.abs(CROWD[n][0] - 200) / 170) * 1.8), 5.6); folk(WIDE, now, d * 0.8, 5);
    },
    worlds({ s, now }) {
      // 从那一点金光往外，星、月、山、海、树一圈圈出现
      const k = ease(cl((s - 0.1) / 6)), r = lerp(40, 760, k); sky(1); hills(172, L, R, 1); moon(322, 44, 0.95); water(0, 5, 0.03, 190); for (const [x, h] of [[42, 46], [60, 38], [-90, 44], [560, 46]]) { poly([[x - 40, 200], [x - 18, 186], [x + 20, 185], [x + 44, 200]], SOIL, CLAY, 0.7, 1); palm(x, 188, h, 1); }
      P.voyage(292, 214, 0.42, now, 1); const q = g.createRadialGradient(200, 116, r * 0.55, 200, 116, r); q.addColorStop(0, 'rgba(4,6,16,0)'); q.addColorStop(1, 'rgba(4,6,16,1)'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); if (k < 0.97) for (let n = 0; n < 40; n++) { const t = n * 2.4, u = r * (0.62 + RND[n] * 0.3); ell(200 + Math.cos(t) * u, 116 + Math.sin(t) * u, 1.8, 1.8); fill(`rgba(${WARM},${0.9 * (1 - k)})`); } son(200, 116, 13, now);
    },
    shine({ s, now }) {
      // 光源藏在山后面，看不见；看得见的是从那里发出来的光，一路照到近处的屋子和田地
      const k = ramp(s, 0.3, 5.4); sky(1 - 0.6 * k); K.dawn(0.65 * k); high(200, 150, 90 + 260 * k, k); for (let n = 0; n < 34; n++) { const t = Math.PI * (1 + (n + 0.5) / 34), q = (n % 2 ? 0.75 : 1) * (0.94 + 0.06 * Math.sin(now * 1.4 + n)); seg(200 + Math.cos(t) * 66, 156 + Math.sin(t) * 66, 200 + Math.cos(t) * lerp(68, 250, k) * q, 156 + Math.sin(t) * lerp(68, 250, k) * q, HOLY, 0.6 * k, 1.7); }
      const M = [[L, 176], [-200, 140], [-90, 160], [20, 128], [96, 140], [160, 92], [206, 78], [256, 96], [320, 138], [420, 120], [540, 158], [660, 136], [R, 170]]; path([...M, [R, 700], [L, 700]]); g.closePath(); fill('#121a34'); path(M); ink(GOLD, 0.3 + 0.7 * k, 2); for (let n = 1; n < 12; n++) seg(M[n][0], M[n][1], M[n][0] + (n - 6) * 5, 190, PALE, 0.2, 0.8); S.earth(188, '#2a2438', '222,190,140', 0.5);
      if (k > 0) { const q = g.createLinearGradient(0, 188, 0, 300); q.addColorStop(0, `rgba(255,214,140,${0.42 * k})`); q.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = q; g.fillRect(L, 188, R - L, 130); } town(0.3); home(72, 226, 0.8, k); home(316, 232, 0.9, k, 1); folk([[150, 236, 1], [184, 250, 2], [226, 240, 3], [252, 254, 4]], now, k);
    },
    seal({ s, now }) {
      // 左边一枚刻了花样的石印章，按到右边的湿泥上，挪开；泥上留下一模一样的花样
      g.fillStyle = '#17172a'; g.fillRect(L, -400, R - L, 1100); haze(200, 120, 260, 0.35, '244,176,96'); S.earth(196, '#33293a', CLAY, 0.6); P.lamp(48, 220, 1, now); const go = ramp(s, 0.4, 2.2) * (1 - ramp(s, 3.6, 5.2)), done = ramp(s, 2.2, 2.7), gl = ramp(s, 4, 6), sx = lerp(118, 284, go), sy = 132 - Math.sin(go * Math.PI) * 26;
      const clay = () => { poly([[222, 100], [236, 82], [276, 74], [322, 78], [346, 98], [352, 144], [338, 180], [298, 194], [250, 190], [226, 172], [218, 134]], '#7a5238', CLAY, 1, 2); for (let n = 0; n < 22; n++) { ell(232 + RND[n] * 108, 92 + RND[n + 30] * 88, 1.4, 0.9); fill('rgba(240,196,140,0.4)'); } }; clay(); if (done > 0) { path([[-46, 6], [-43, -20], [-27, -42], [2, -48], [30, -40], [45, -17], [46, 12], [33, 37], [6, 48], [-24, 43], [-41, 27]].map(([a, b]) => [284 + a, 132 + b])); g.closePath(); fill(`rgba(72,42,28,${done})`); ink('60,34,24', done, 3); if (gl > 0) haze(284, 132, 84, 0.7 * gl); mark(284, 132, 1.15, '255,226,160', done, 4); }
      for (let n = 6; n >= 0; n--) at(sx - n * 2.6, sy + n * 1.6, 0, () => { path([[-46, 6], [-43, -20], [-27, -42], [2, -48], [30, -40], [45, -17], [46, 12], [33, 37], [6, 48], [-24, 43], [-41, 27]]); g.closePath(); fill(n ? '#4e4a52' : '#6b6670'); ink('232,222,206', n ? 0.3 : 1, n ? 0.8 : 1.8); }); for (let n = 0; n < 16; n++) { ell(sx - 36 + RND[n + 70] * 72, sy - 32 + RND[n + 90] * 64, 1.1, 0.8); fill('rgba(232,222,206,0.4)'); } mark(sx, sy, 1.15, '18,22,46', 1, 5.4); mark(sx, sy, 1.15, LAMP, 0.75, 1.3);
    },
    hold({ s, now }) {
      // 一大块带着山、房子、海水的地在黑里往下沉、歪着；底下的金光亮起来，把它托平、托稳
      const k = ramp(s, 1.2, 4.8); sky(1); haze(200, 268, 240, 0.9 * k); for (let n = 0; n < 11; n++) fall(120 + n * 16, 292, 84 + n * 23, 196 + Math.abs(n - 5) * -3, now, { n: 5, k: 1, sp: 0.3, ph: n * 0.17, a: k, r: 2 }); at(200, lerp(182, 146, k) + Math.sin(now * 0.9) * 1.2, lerp(0.2, 0, k), () => {
        poly([[-168, 0], [-150, 14], [-128, 18], [-112, 36], [-84, 34], [-60, 56], [-30, 50], [-6, 72], [24, 58], [52, 62], [78, 38], [104, 40], [124, 20], [152, 16], [168, 0]], '#3a2f3e', CLAY, 0.95, 1.5); for (let n = 0; n < 26; n++) seg(-140 + n * 11, 6 + (n % 3) * 5, -132 + n * 11, 7 + (n % 3) * 5, CLAY, 0.4, 1); g.beginPath(); g.moveTo(-162, 1); g.quadraticCurveTo(-136, -40, -112, -30); g.quadraticCurveTo(-84, -66, -58, -40); g.quadraticCurveTo(-34, -30, -10, 1); g.closePath(); fill('#3d4a4c'); ink('190,206,170', 0.9, 1.4); for (const [a, b] of [[-124, -14], [-98, -26], [-74, -34], [-52, -18]]) seg(a, b, a + 8, b + 16, '190,206,170', 0.4, 1); home(26, 2, 0.5, 0.4 + 0.6 * k); home(74, 2, 0.42, 0.4 + 0.6 * k, 1); palm(108, 1, 30, 1); palm(-4, 1, 24, 1); ell(136, 2, 26, 4); fill('#2f62a4'); ink(LAMP, 0.9, 1); });
      son(200, 266, 5 + 9 * k, now, 0.3 + 0.7 * k);
    },
    wash({ s, now }) {
      // 一块满是污渍的布，浸进水盆，再挂起来，干干净净
      land(170, { hill: 0.5 }); const a = ramp(s, 0.4, 2.4), b = ramp(s, 3.4, 5.6), k = ramp(s, 2, 3.6), X = 200, Y = 196; seg(44, 88, 44, 214, CLAY, 0.9, 4); seg(356, 88, 356, 214, CLAY, 0.9, 4); g.beginPath(); g.moveTo(44, 92); g.quadraticCurveTo(200, 108, 356, 92); ink(CLAY, 1, 1.8); son(200, 128, 11, now, 0.9);
      const x = b > 0 ? lerp(X, 298, b) : lerp(96, X, a), y = b > 0 ? lerp(Y - 22, 98, b) : lerp(98, Y - 22, a); if (b > 0.6) haze(298, 138, 90, 0.8 * (b - 0.6) * 2.5); g.save(); if (y > 110) { g.beginPath(); g.rect(L, -400, R - L, 400 + Y + 6); g.clip(); } sheet(x, y, 84, 76, { dirt: 1 - k, now }); g.restore(); T.water(X, Y, 1.75, now); if (k > 0) for (let n = 0; n < 9; n++) { ell(160 + n * 10, Y + 1 + (n % 3) * 3, 7, 2); fill(`rgba(84,52,44,${0.4 * k})`); } if (b > 0 && b < 1) for (let n = 0; n < 7; n++) { ell(x - 30 + n * 10, y + 82 + ((now * 60 + n * 23) % 40), 1.6, 3); fill(`rgba(${LAMP},0.9)`); }
      folk(CROWD.slice(0, 7).map(([u, v]) => [u, v + 14]), now, b, 5);
    },
    seated({ s, now }) {
      // 云之上：正中是一大片光；金光从底下的地上升上来，在那片光的右手边坐定（从我们这边看是左）
      const k = ramp(s, 0.2, 4.2), e = ramp(s, 4, 6); sky(1); high(224, 78, 210, 1); for (let n = 0; n < 30; n++) { const t = (n / 30) * TAU; seg(224 + Math.cos(t) * 74, 78 + Math.sin(t) * 74, 224 + Math.cos(t) * (n % 2 ? 100 : 126), 78 + Math.sin(t) * (n % 2 ? 100 : 126), HOLY, 0.5, 1.5); }
      S.earth(276, SOIL, CLAY, 0.6); [-260, -120, 14, 380, 520, 660].forEach((x) => home(x, 279, 0.3, 0.7)); for (const [x, w, sd] of [[-300, 130, 40], [-110, 140, 90], [520, 140, 60], [720, 130, 10]]) S.cloud(x, 206, w, 30, now, 0.2, 0.9, 24, sd); S.cloud(176, 208, 210, 34, now, 0.8, 1, 38); if (e > 0) haze(112, 132, 90, 0.8 * e); fade(0.25 + 0.75 * e, () => seat(112, 196, 0.78, 0)); const y = lerp(268, 138, k); fall(112, 270, 112, y + 12, now, { n: 9, a: 1 - e, sp: -0.25 }); son(112, y, 11, now, 1, 0.4 + 0.6 * e);
    },
    higher({ s, now }) {
      // 六个天使停在云上；金光本来和他们一样高，一直往上，高出许多
      const k = ramp(s, 1, 5.6), y = lerp(182, 44, k); sky(1); S.cloud(200, 236, 260, 26, now, 0.5 * k, 1, 34); S.cloud(-190, 238, 160, 26, now, 0.2, 1, 24, 40); S.cloud(600, 238, 170, 26, now, 0.2, 1, 24, 90); haze(200, y, 100 + 120 * k, 0.6 * k); [[34, 190], [88, 200], [142, 194], [258, 194], [312, 200], [366, 190], [-70, 194], [470, 196]].forEach(([x, v]) => angel(x, v, now, 0.8, 0.44)); for (let n = 0; n < 12; n++) { const v = 182 - n * 11; if (v > y + 14) { ell(200 + (n % 2 ? 3 : -3), v, 2.2, 2.2); fill(`rgba(${WARM},0.75)`); } } son(200, y, lerp(7, 17, k), now);
    },
    which({ s, now }) {
      // 高处的光一个一个经过天使，都没有停；停在金光那里，光倾倒下来
      const W = [[40, 182], [98, 196], [156, 184], [214, 196]], u = cl((s - 0.2) / 4.4) * 4, k = ramp(s, 4.2, 6), x = lerp(40, 318, ease(u / 4)); land(222, { hill: 0.5 }); high(x, 26, 120, 1); if (k < 0.9) fall(x, 40, x, lerp(110, 150, k), now, { n: 7, a: 0.9 * (1 - k), sp: 0.4 }); W.forEach(([a, b]) => angel(a, b, now, 0.75, 0.5)); if (k > 0) for (let n = 0; n < 4; n++) fall(300 + n * 12, 40, 306 + n * 8, 168, now, { n: 9, a: k, sp: 0.3, ph: n * 0.23 }); haze(318, 184, 150, 0.8 * k); son(318, 184, lerp(8, 15, k), now, 1, k); town(0.3);
    },
    born({ s, now }) {
      // 夜里一间泥砖屋，里面一点小小的金光；天使从高处下来，低低地围在屋外
      const k = ramp(s, 0.6, 4.8), b = ramp(s, 4.8, 6.6); land(196, { hill: 0.7 }); town(0.2); S.home(200, 240, 1.7, { lit: 0.25 + 0.75 * ramp(s, 0, 1.4), stair: 0 }); haze(200, 220, 110, 0.7); light(200, 226, 7, GOLD, 1); [[34, 236], [78, 254], [118, 236], [284, 236], [324, 254], [368, 236], [-60, 244], [460, 244]].forEach(([x, y], n) => { const q = ramp(k, n * 0.05, 0.6 + n * 0.05); angel(lerp(200 + (x - 200) * 0.6, x, q), lerp(-40 - (n % 3) * 26, y, q) + 5 * b, now, 0.85, lerp(0.6, 0.4, q)); }); high(200, -40, 190, 0.7);
    },
    wind({ s, now }) {
      // 两个天使：一个散成一阵一阵的风，把草和棕榈吹弯；一个变成一团火
      const k = ramp(s, 0.8, 3); land(214, { hill: 0.7 }); town(0.3); const gust = 0.4 + 0.6 * k; for (let n = 0; n < 24; n++) { const t = (now * 0.32 + n * 0.381) % 1, y = 70 + ((n * 37) % 120), x = lerp(-60, 170, t), len = 54 + (n % 5) * 14; g.beginPath(); for (let m = 0; m <= 10; m++) g.lineTo(x - len / 2 + (m / 10) * len, y + Math.sin(m * 0.5 + n + now) * 5); ink(n % 3 ? LAMP : HOLY, 0.8 * k * Math.sin(Math.PI * t), n % 2 ? 1 : 1.8); }
      for (const [x, h] of [[46, 74], [106, 60]]) at(x, 230, 0.34 * gust + Math.sin(now * 3 + x) * 0.03, () => palm(0, 0, h, 1)); for (let n = 0; n < 30; n++) { const x = -30 + n * 7.6; seg(x, 252 + (n % 3) * 6, x + 10 * gust + Math.sin(now * 4 + n) * 2, 240 + (n % 3) * 6, '150,196,128', 0.8, 1.2); } angel(lerp(110, 60, k), 100, now, 1 - k, 0.7);
      if (k > 0) { haze(298, 180, 150, 0.8 * k, '244,150,70'); for (let n = 0; n < 9; n++) S.tongue(298 + (n - 4) * 13, 240 - Math.abs(n - 4) * 2, (128 - Math.abs(n - 4) * 20) * k * (0.92 + 0.08 * Math.sin(now * 4 + n)), 18, now * 3 + n * 2, k); haze(298, 214, 50, 0.9 * k, HOLY); } angel(298, lerp(100, 190, k), now, 1 - k, 0.7);
    },
    reign({ s, now }) {
      // 日子一天天过去；两边的小王座裂了、塌了，正中的宝座和那根直的权杖一直在
      const u = cl(s / 7) * 3, f = u % 1, up = u >= 3 ? 0.35 : Math.sin(f * Math.PI) * 0.7, H0 = 206; land(H0, { clear: 1 - 0.6 * up, day: up }); if (u < 3) { const x = lerp(-20, 420, f), y = 150 - Math.sin(f * Math.PI) * 110; haze(x, y, 60, 0.7 * up); light(x, y, 9, '255,236,190', cl(up * 3)); }
      [[56, 0.1, 1], [344, 0.36, -1], [-130, 0.3, 1], [540, 0.5, -1]].forEach(([x, t0, e]) => { const b = ramp(s / 7, t0, t0 + 0.34); for (let m = 0; m < 7; m++) if (b > 0.35) fade((b - 0.35) * 2.2, () => S.rock(x - 36 + m * 12, 262 + (m % 3) * 4, 13 + (m % 2) * 5, 9 + (m % 3) * 3, '#3a3f5c')); fade(1 - ramp(b, 0.45, 1), () => at(x, 256, e * 0.5 * b, () => { seat(0, b * 14, 0.62, 0); if (b > 0.05) { path([[-8, -56], [2, -40], [-6, -26], [4, -8]]); ink('10,12,26', Math.min(1, b * 4), 2.4); } })); });
      seat(200, 250, 1.25, 1); haze(200, 176, 70, 0.8); rod(282, 252, 136);
    },
    oil({ s, now }) {
      // 牛角里的油倒在金光上，流满、发亮；旁边的同伴各得几滴
      land(206, { hill: 0.6 }); const tilt = ramp(s, 0.4, 1.8), on = ramp(s, 1.7, 2.4), a = ramp(s, 2.4, 6); T.oilHorn(206, 74, 1.35, tilt); haze(200, 180, 190, 0.3 + 0.6 * a); son(200, 186, 19, now, 1, 0.3 + 0.7 * a); if (on > 0) { T.stream(203, 82, 200, 166, '255,222,120', 5.5, now, on); for (let n = 0; n < 9; n++) { const e = (n - 4) / 4, u = cl(a * 1.5 - Math.abs(e) * 0.4), len = 30 + RND[n] * 26; if (u <= 0) continue; g.beginPath(); g.moveTo(200 + e * 17, 178 - (1 - Math.abs(e)) * 8); g.quadraticCurveTo(200 + e * 24, 186, 200 + e * 23, 186 + len * u); ink('255,222,120', 0.95, 2.6); ell(200 + e * 23, 187 + len * u, 2.2, 3); fill('rgba(255,236,170,1)'); } }
      [[48, 220], [92, 244], [132, 226], [270, 226], [310, 244], [354, 220]].forEach(([x, y], n) => { const k = ramp(s, 4 + n * 0.2, 5 + n * 0.2); folk([[x, y, n]], now, k * 0.55, 7); if (k > 0) for (let m = -1; m < 2; m++) { ell(x + m * 5, y + 10 + (m ? 0 : 4) * k, 1.3, 2.2); fill(`rgba(255,222,120,${k})`); } });
    },
    base({ s, now }) {
      // 先在最底下铺开一层层大石头作地基，再有地面，然后天从中间往两边张开
      const a = cl(s / 3.6), b = ramp(s, 3.4, 4.6), c = ramp(s, 4, 7.4); g.fillStyle = '#05070f'; g.fillRect(L, -400, R - L, 1100); if (c > 0) { g.save(); g.beginPath(); g.ellipse(200, 176, 60 + 720 * c, 40 + 420 * c, 0, Math.PI, TAU); g.lineTo(60 + 940 * c, 178); g.closePath(); g.clip(); sky(1); hills(176, L, R, 0.9); moon(306, 52, 0.95); g.restore(); if (c < 0.98) { g.beginPath(); g.ellipse(200, 176, 60 + 720 * c, 40 + 420 * c, 0, Math.PI, TAU); ink(WARM, 0.9 * (1 - c), 2.4); } }
      let m = 0; for (let r = 0; r < 4; r++) for (let n = 0; n < 23; n++) { const x = L + n * 56 + (r % 2) * 28 - 20, y = 274 - r * 23, d = Math.abs(x + 27 - 200) / 700, t = cl((a * 5 - r - d) * 1.6), w = 53, k = ease(t); m++; if (t <= 0) continue; const dy = -(1 - k) * 46; { const j = (q) => (RND[(m * 5 + q) % 900] - 0.5) * 7, Y = y + dy; poly([[x + 3 + j(0) / 2, Y + 3 + j(1) / 2], [x + 16 + j(2), Y - 1], [x + w - 8 + j(3), Y + 1], [x + w, Y + 9 + j(4)], [x + w - 5 + j(5) / 2, Y + 21], [x + 22 + j(6), Y + 23], [x + 2, Y + 18 + j(7) / 2]], ['#4a4658', '#565064', '#403d50'][m % 3], t < 1 ? GOLD : '222,204,180', 0.9 * cl(t * 3), 1.5); } seg(x + 6, y + dy + 6, x + 16 + (m % 4) * 5, y + dy + 5, LAMP, 0.35 * t, 1); }
      if (b > 0) { g.fillStyle = `rgba(52,64,56,${b})`; g.fillRect(L, 176, R - L, 26); seg(L, 176, R, 176, '150,196,128', b, 2); for (let n = 0; n < 60; n++) seg(L + n * 21, 177, L + n * 21 + 3, 177 - 7 * b, '150,196,128', b, 1.3); for (const x of [60, 82, -90, 520]) fade(b, () => palm(x, 178, 44, 1)); } son(200, lerp(120, 96, b), 12, now);
    },
    cloak({ now, p }) {
      // 夜空像一大块布：先是磨薄、破洞、边上脱线；然后从左边卷起来，露出后面新的天。底下那点金光一直没有变
      const w = p.worn, u = p.roll, X = u > 0.001 ? (u < 0.12 ? lerp(L - 20, -10, u / 0.12) : lerp(-10, 316, ease((u - 0.12) / 0.88))) : L - 60, low = 196; const q = g.createLinearGradient(0, -60, 0, 220); q.addColorStop(0, '#3a5a94'); q.addColorStop(1, '#d9b072'); g.fillStyle = q; g.fillRect(L, -400, R - L, 1100); for (let n = 0; n < 26; n++) { const x = L + RND[n + 200] * 1240, y = -40 + RND[n + 240] * 130; ell(x, y, 1.6, 1.6); fill('rgba(255,250,232,0.9)'); }
      const hem = (x) => low + Math.sin(x * 0.05) * 4 + w * (Math.sin(x * 0.21) * 6 + Math.sin(x * 0.57) * 4); g.save(); g.beginPath(); g.moveTo(X, -400); for (let x = X; x <= R; x += 7) g.lineTo(x, hem(x)); g.lineTo(R, -400); g.closePath(); for (let n = 0; n < 24; n++) { const x = L + n * 52 + RND[n] * 30, y = -20 + RND[n + 50] * 176, r = (7 + RND[n + 90] * 15) * w; if (r < 0.6 || x < X) continue; for (let m = 0; m <= 11; m++) { const t = -(m / 11) * TAU, z = r * (0.7 + 0.45 * RND[(n * 11 + (m % 11)) % 400 + 300]); m ? g.lineTo(x + Math.cos(t) * z * 1.5, y + Math.sin(t) * z) : g.moveTo(x + Math.cos(t) * z * 1.5, y + Math.sin(t) * z); } g.closePath(); } g.clip('evenodd'); sky(1); g.fillStyle = `rgba(92,84,96,${0.34 * w})`; g.fillRect(L, -400, R - L, 700); g.beginPath(); for (let n = 0; n < 62; n++) { const x = L + n * 20; g.moveTo(x, -140); g.quadraticCurveTo(x + 9, 40, x - 3, 230); } ink(PALE, 0.2 + 0.12 * w, 1.1); g.beginPath(); for (let n = 0; n < 56; n++) { g.moveTo(L, -60 + n * 5); g.lineTo(R, -60 + n * 5); } for (let n = 0; n < 200; n++) { g.moveTo(L + n * 6.2, -60); g.lineTo(L + n * 6.2, 210); } ink(PALE, 0.05 + 0.09 * w, 0.7); for (const [d, c, z] of [[20, '178,122,222', 4], [28, GOLD, 1.6], [13, GOLD, 1.6]]) { g.beginPath(); for (let x = Math.max(X, L); x <= R; x += 7) g.lineTo(x, hem(x) - d); ink(c, 0.75, z); } g.restore(); for (let n = 0; n < 24; n++) { const x = L + n * 52 + RND[n] * 30, y = -20 + RND[n + 50] * 176, r = (7 + RND[n + 90] * 15) * w; if (r < 10 || x < X + 20) continue; for (let m = -2; m < 3; m++) { seg(x + m * r * 0.45, y - r, x + m * r * 0.45 + 2, y + r * (m % 2 ? 0.1 : 0.9), '196,206,236', 0.85, 0.9); seg(x + m * r * 0.4, y + r * 1.0, x + m * r * 0.4 - 2, y + r * 1.0 + 3, '196,206,236', 0.8, 0.9); } }
      for (let x = Math.ceil(Math.max(X, L) / 9) * 9; x < R; x += 9) seg(x, hem(x), x + Math.sin(x) * 3 * w, hem(x) + 4 + 9 * w * (0.4 + RND[Math.abs(Math.round(x)) % 400]), PALE, 0.75, 1); if (u > 0.01) { const r = 12 + 16 * u; g.fillStyle = '#25345e'; g.fillRect(X - r, -400, r * 2, 400 + low + 6); for (let n = -3; n <= 3; n++) seg(X + (n / 3) * r, -300, X + (n / 3) * r, low + 6, PALE, Math.abs(n) === 3 ? 1 : 0.35, 1.2); for (let n = 0; n < 4; n++) { ell(X, low + 6, r * (1 - n * 0.24), r * 0.34 * (1 - n * 0.24)); if (!n) fill('#1a2648'); ink(PALE, 0.9, 1.2); } }
      S.earth(226, '#2f2a3a', CLAY, 0.6); town(0.4); son(200, 238, 13, now);
    },
    stool({ s, now }) {
      // 宝座前面空着放脚的地方；红光的矛一根根倒下、并排放平，成了一张矮矮的脚凳
      land(196, { hill: 0.5 }); high(150, 20, 150, 0.7); seat(150, 246, 1.35, 1); son(150, 158, 17, now); for (let n = 0; n < 8; n++) { const k = ramp(s, 0.6 + n * 0.55, 2 + n * 0.55), x0 = 300 + (n % 4) * 32 + Math.floor(n / 4) * 12, y0 = 236 + Math.floor(n / 4) * 20; C.spear(lerp(x0, 232, k) + 0, lerp(y0, 262 - n * 3.4, k) - Math.sin(k * Math.PI) * 18, lerp(78, 92, k), 1, lerp(-0.04, Math.PI / 2, k)); light(lerp(x0 - 9, x0 + 6, k), lerp(y0 - 26, y0 + 4, k), lerp(6, 3.4, k), RED, lerp(1, 0.4, k)); } const e = ramp(s, 5.4, 6.6); if (e > 0) fade(e, () => { haze(276, 240, 80, 0.5); for (const x of [238, 306]) box(x - 6, 226, 12, 42, '#5a4426', GOLD, 1, 1.4); poly([[222, 228], [322, 228], [314, 214], [230, 214]], '#8a6a3a', GOLD, 1, 1.5); box(222, 228, 100, 8, '#6a5028', GOLD, 1, 1.4); });
    },
    sent({ s, now }) {
      // 天使从高处一个个下来，各去一间黑着的屋子；到了哪里，哪里的灯就亮
      land(150, { hill: 0.8 }); high(200, -20, 200, 0.9); const V = [[60, 182, 0.56], [196, 176, 0.5], [336, 184, 0.56], [116, 238, 0.86], [278, 242, 0.9], [-120, 196, 0.6], [-40, 250, 0.9], [480, 190, 0.6], [570, 246, 0.86]]; V.forEach(([x, y, k], n) => { const q = ramp(s, 0.2 + (n % 5) * 0.75, 2.8 + (n % 5) * 0.75), l = ramp(q, 0.8, 1); home(x, y, k, 0.04 + 0.96 * l, n % 2 ? 1 : -1); const X = lerp(200, x + 78 * k * (n % 2 ? -1 : 1), q), Y = lerp(-20, y - 14, q); fall(200, -10, X, Y - 10, now, { n: 6, a: 0.5 * (1 - l), sp: 0.3, w: 3, ph: n * 0.13, r: 1.4 }); light(x - 16 * k * (n % 2 ? -1 : 1), y + 12, 5, l > 0.5 ? WARM : LAMP, 0.4 + 0.6 * l); angel(X, Y, now, cl(q * 5) * 0.9, 0.42); });
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
