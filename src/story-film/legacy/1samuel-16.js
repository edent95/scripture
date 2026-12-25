// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 16 章故事版的画面：在伯利恒膏大卫，大卫给扫罗弹琴。
// 光：大卫 = 金（放羊时带一根弯头的杖），撒母耳 = 暖白带一圈，耶西 = 橙，以利押 = 稍大稍高的蓝白，其余的哥哥 = 蓝白，扫罗 = 紫加王冠，仆人 = 小的淡蓝。
// 上帝不画样子，只有从上面来的金光；耶和华的灵 = 一股金色的风；那个恶灵 = 绕着扫罗的一团暗红的影。
// 以后几章共用的布景也在这里：bethlehem(K) 给出大卫、伯利恒、放羊的山坡、盛油的角、琴、金色的风、恶灵、扫罗的屋子、驮东西的驴……从这一章 import。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { SAMUEL } from './1samuel-1.js';
import { SAUL, war } from './1samuel-14.js';

export const DAVID = GOLD, JESSE = '236,158,96', EVIL = '150,46,52';
const STONE = '222,204,170', WOOD = '196,150,100', OIL = '255,214,130', AIDE = '176,206,236';
const RND = (() => { const r = seeded(1916); return Array.from({ length: 1000 }, () => r()); })();

export function bethlehem(K) {
  const { g, at, ell, fill, ink, path, seg } = K;
  const S = war(K), { box, fade, haze, one, shape, sheep, village } = S;
  /** 牧人的杖：弯头，底在 (x, y) */
  const crook = (x, y, k = 1, tilt = 0.05) => at(x, y, tilt, () => { for (const [c, w] of [['120,86,54', 4], ['255,226,158', 1.5]]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -36 * k); g.bezierCurveTo(0, -48 * k, 13 * k, -48 * k, 12 * k, -36 * k); ink(c, 1, w * k); } });
  /** 大卫：金光；st 要不要杖 */
  const david = (x, y, r = 8, now = 0, { a = 1, st = 0 } = {}) => { if (st) fade(a * st, () => crook(x + r * 1.7, y + r * 1.5, r / 8.5)); one(x, y, DAVID, r, a, now); };
  /** 伯利恒：矮坡上的小城，门脚下的中间在 (x, y) */
  const town = (x, y, k, now, lit = 0.7) => at(x, y, 0, () => { g.scale(k, k); village(24, -16, 0.62, lit, now, 0.35); for (const [a, b] of [[-120, -24], [24, 160]]) for (let r = 0; r < 3; r++) for (let q = a, n = 0; q < b; n++) { const w = Math.min(b - q, 13 + RND[(n * 7 + r * 31) % 600] * 10); g.beginPath(); g.roundRect(q, -10 * (r + 1), w - 0.8, 9.4, 3); fill((n + r) % 2 ? '#39425f' : '#424c6a'); ink(STONE, 0.75, 0.8); q += w; } for (const e of [-1, 1]) box(e * 21 - 4, -46, 8, 46, '#6a4a2e', WOOD, 1, 1.3); box(-25, -53, 50, 9, '#6a4a2e', WOOD, 1, 1.3); box(-17, -44, 34, 44, `rgba(255,214,140,${0.25 + 0.4 * lit})`); });
  /** 坡上吃草的羊；(x, y) 坡顶中间，最多 7 只 */
  const flock = (x, y, k, now, n = 5) => { [[-46, 8], [-12, 2], [26, 10], [58, 4], [-30, 24], [12, 26], [46, 24]].slice(0, n).forEach(([a, b], m) => sheep(x + a * k, y + b * k, 0.62 * k, 1 + m, 0.5 + 0.5 * Math.sin(now * 0.5 + m * 2))); };
  /** 盛油的角：尖端在 (x, y)，口朝上（rot 转过来就倒出来）；full 装了几成 */
  const horn = (x, y, k, rot = 0, full = 1) => at(x, y, rot, () => { g.scale(k, k); const B = () => { shape([[0, 0], [-34, -12, -36, -52], [-36, -84, -24, -108], [14, -100], [2, -78, 2, -54], [4, -26, 0, 0]]); g.closePath(); }; B(); fill('#4a3824'); g.save(); B(); g.clip(); if (full > 0) { const y1 = lerp(0, -100, full); g.fillStyle = `rgba(${OIL},0.62)`; g.fillRect(-60, y1, 90, 120); seg(-40, y1, 16, y1 + 1, '255,246,214', 0.95, 2); } for (let n = 1; n < 9; n++) { shape([[-44, -n * 12 + 2], [-20, -n * 12 + 9, 12, -n * 12 - 2]]); ink(GOLD, 0.4, 1); } g.restore(); B(); ink(GOLD, 1, 2); ell(-5, -104, 19.5, 5, 0.2); fill('#2a2018'); if (full > 0.9) { ell(-5, -104, 16, 3.6, 0.2); fill(`rgba(${OIL},0.9)`); } ell(-5, -104, 19.5, 5, 0.2); ink(GOLD, 1, 2); });
  /** 琴（里拉）：两根弯臂、一根横木、一个木箱，底在 (x, y)；play 弹得多响，声音是散开的短弧 */
  const lyre = (x, y, k, now, play = 0, a = 1, rot = 0) => { fade(a, () => at(x, y, rot, () => { g.scale(k, k); shape([[-13, -6], [-24, -26, -16, -48]]); ink(WOOD, 1, 3.6); shape([[13, -6], [25, -28, 19, -57]]); ink(WOOD, 1, 3.6); seg(-20, -46, 24, -58, '236,190,130', 1, 3.4); shape([[-18, -16], [0, -20, 18, -16], [20, 0, 14, 4], [0, 8, -14, 4], [-20, 0, -18, -16]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.5); for (let n = -3; n <= 3; n++) { const w = play * Math.sin(now * 26 + n * 2) * 0.9; shape([[n * 3.2, -5], [n * 4 + w, -28, n * 4.9, -52 - n * 1.3]]); ink(LAMP, 0.95, 0.9); } })); if (play > 0.02) for (let n = 0; n < 5; n++) { const t = (now * 0.34 + n / 5) % 1; for (const e of [-1, 1]) { g.beginPath(); g.arc(x, y - 26 * k, (30 + t * 66) * k, e > 0 ? -0.62 : Math.PI - 0.1, e > 0 ? 0.1 : Math.PI + 0.62); ink('255,232,176', a * play * 0.95 * Math.sin(Math.PI * t), 1.8); } } };
  /** 耶和华的灵：一股金色的风，从右上方卷下来绕进 (x, y)；back 反过来，往外散走 */
  const gust = (x, y, now, a = 1, k = 1, back = 0) => { if (a <= 0.01) return; haze(x, y - 20 * k, 90 * k, 80 * k, 0.8 * a); for (let n = 0; n < 30; n++) { const w = RND[n + 700] - 0.5, P = (q) => { const u = 1 - q, th = 2.6 * q + w * 0.5, rr = (170 * u ** 1.3 + 15 + (n % 16) * 0.9) * k; return [x + Math.cos(-1.25 + th) * rr * (0.9 + w * 0.3) + 40 * u * k, y - 118 * u * k + Math.sin(-1.25 + th) * rr * 0.42]; }; let t = (now * 0.42 + RND[n + 720]) % 1.3; if (back) t = 1.3 - t; const p = []; for (let q = Math.max(0, t - 0.42); q <= Math.min(1, t); q += 0.03) p.push(P(q)); if (p.length > 1) { path(p); ink(n % 3 ? GOLD : '255,240,200', a * 0.9, n % 2 ? 1.2 : 2.1); } } };
  /** 恶灵：一团暗红的影子，一道道绕着 (x, y)；off 松开、飘走几成，往 (tx, ty) 去 */
  const evil = (x, y, k, now, a = 1, off = 0, tx = x, ty = y) => { if (a <= 0.01) return; const cx = lerp(x, tx, off), cy = lerp(y, ty, off); haze(cx, cy, 74 * k, 62 * k, 1.5 * a, '16,4,10'); haze(cx, cy, 84 * k, 70 * k, 0.9 * a, EVIL); for (let n = 0; n < 13; n++) { const r = (20 + n * 2.6) * k, p = []; for (let m = 0; m <= 22; m++) { const q = now * (0.7 + (n % 4) * 0.22) * (n % 2 ? 1 : -1) + n * 1.9 + m * 0.12, v = r * (1 + 0.16 * Math.sin(m * 0.8 + n + now * 2)); p.push([cx + Math.cos(q) * v * 1.12, cy + Math.sin(q) * v * 0.86]); } path(p); ink(n % 3 ? EVIL : '40,10,20', 0.95 * a, n % 2 ? 2.4 : 4); } };
  /** 扫罗在基比亚的屋子：石墙、木梁、一扇窗、一盏灯；地面 196 */
  const hall = (now, { win = 330, view = null } = {}) => { S.room(now, { FY: 196, win, view: view ?? (() => K.sky(1)) }); S.lamp(56, 124, now, 0.8); box(44, 126, 28, 4, '#6a4e34', WOOD, 1, 1); };
  const donkey = (x, y, k, dir, now, walk = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#6f7488', q = '222,226,240'; for (const [e, ph] of [[-24, 0], [-17, 2.2], [14, 1.1], [21, 3.3]]) { const w = Math.sin(now * 5 + ph) * 5 * walk; seg(e, -22, e + w, 0, q, 1, 4.4); seg(e, -22, e + w, -1, '100,106,130', 1, 2.2); } shape([[-30, -44], [-10, -50, 18, -46], [30, -40, 27, -28], [6, -17, -20, -22], [-34, -28, -30, -44]]); g.closePath(); fill(c); ink(q, 1, 1.4); at(20, -42, 0, () => { shape([[-4, 6], [2, -14, 14, -24], [22, -30, 30, -20], [40, -10], [38, -3, 31, -5], [20, -12, 12, 8]]); g.closePath(); fill(c); ink(q, 1, 1.4); for (const e of [0, 6]) { shape([[14 + e, -24], [6 + e, -40, 10 + e, -46], [18 + e, -40, 19 + e, -25]]); g.closePath(); fill(c); ink(q, 1, 1.2); } ell(25, -18, 1.3, 1.3); fill('#1a2442'); }); shape([[-31, -42], [-40, -30, -36, -14]]); ink(q, 1, 1.6); });
  /** 驮着饼的驴：两边的编筐里装满饼 */
  const breadDonkey = (x, y, k, dir, now, walk = 0) => { donkey(x, y, k, dir, now, walk); at(x, y, 0, () => { g.scale(k, k); for (const [a, b] of [[-17, -50], [-3, -54], [11, -50], [-10, -58], [4, -60]]) S.loaf(a, b, 8); shape([[-24, -48], [-20, -24, -14, -23], [9, -23], [15, -24, 19, -48]]); g.closePath(); fill('#6a4a2e'); ink('236,190,130', 1, 1.4); for (const v of [-42, -36, -30]) seg(-22, v, 17, v, '236,190,130', 0.5, 1); }); };
  const goat = (x, y, k, dir, now, walk = 0) => at(x, y, 0, () => { g.scale(k * dir, k); const c = '#5c5266', q = '226,206,196'; [[-13, 0], [-8, 2], [8, 1], [13, 3]].forEach(([e, ph]) => seg(e, -13, e + Math.sin(now * 6 + ph + x) * 3 * walk, 0, q, 1, 2.6)); shape([[-17, -27], [0, -31, 14, -28], [20, -20, 14, -13], [0, -9, -14, -13], [-20, -20, -17, -27]]); g.closePath(); fill(c); ink(q, 1, 1.3); shape([[-17, -27], [-22, -31, -21, -35]]); ink(q, 1, 1.8); shape([[10, -26], [13, -37, 19, -40], [27, -39, 32, -31], [29, -28, 23, -29], [20, -22, 16, -17]]); g.closePath(); fill(c); ink(q, 1, 1.3); shape([[19, -40], [17, -47, 12, -47]]); ink(GOLD, 1, 2); shape([[17, -37], [10, -37, 9, -33]]); ink(q, 1, 1.8); ell(25, -35, 1.1, 1.1); fill('#1a2442'); });
  return { ...S, breadDonkey, crook, david, donkey, evil, flock, goat, gust, hall, horn, lyre, town };
}

export const BEATS = [
  { at: '你为他悲伤，要到什么时候呢', set: 'grieve', dur: 7, p: {} },
  { at: '把你的羊角盛满油', set: 'fill', dur: 7.5, p: {} },
  { at: '会杀我', set: 'afraid', dur: 6.5, p: {} },
  { at: '你手里带一头小母牛', set: 'heifer', dur: 7, p: {} },
  { at: '城里的长老战战兢兢', set: 'arrive', dur: 7.5, p: {} },
  { at: '耶和华的受膏者一定就在他面前了', set: 'eliab', dur: 7, p: {} },
  { at: '耶和华看的是心', set: 'heart', dur: 7.5, p: {} },
  { at: '七个儿子都从他面前走过了', set: 'seven', dur: 8, p: {} },
  { at: '他在放羊', set: 'youngest', dur: 7, p: {} },
  { at: '我们就不坐下来', set: 'fetch', dur: 7, p: {} },
  { at: '膏他，就是他', set: 'chosen', dur: 7.5, p: {} },
  { at: '拿起盛油的角', set: 'anoint', dur: 7, p: {} },
  { at: '猛地降在大卫身上', set: 'rush', dur: 7.5, p: {} },
  { at: '一个恶灵惊扰他', set: 'left', dur: 7.5, p: {} },
  { at: '去找一个会弹琴的人吧', set: 'seek', dur: 7, p: {} },
  { at: '我见过伯利恒人耶西的一个儿子', set: 'told', dur: 7.5, p: {} },
  { at: '一头驴驮的饼', set: 'gifts', dur: 7, p: {} },
  { at: '他就作了扫罗拿武器的人', set: 'serve', dur: 7, p: {} },
  { at: '大卫就拿起琴', set: 'play', dur: 9, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, {}]));

const sets = (K) => {
  const { g, at, dawn, ell, fill, ink, jar, path, ring, sky } = K;
  const S = bethlehem(K), { circlet, above, bowl, breadDonkey, crown, curve, david, day, dots, evil, fade, flock, folk, goat, gust, hall, haze, hill, horn, land, loaf, lyre, mat, olive, one, ox, prints, rings, road, sam, saul, say, seat, shape, shield, skin, spear, stoneAltar, tears, town, tufts, village } = S;
  // 七个哥哥：[高低, 大小]，以利押最高最大
  const BRO = [[-14, 10], [-5, 8], [-2, 7.4], [0, 7], [1, 6.6], [3, 6.2], [4, 5.8]];
  const aide = (x, y, r, now, a = 1) => one(x, y, AIDE, r, a, now);
  /** 祭礼的地方：伯利恒城外，一座坛 */
  const feast = (now, sm = 0.8) => { day(0.4); land(156); town(330, 170, 0.62, now, 0.8); stoneAltar(40, 206, 0.72, now, { fire: 1, smoke: sm }); tufts(200, 76, now, 34); };
  return {
    grieve({ now, s }) {
      sky(1); land(188); hill(330, 146, 130, 206); const t = ramp(s, 1.6, 5.6); village(330, 150, 0.4, 0.5, now, 0.5); fade(1 - 0.75 * t, () => circlet(330, lerp(84, 96, t), 1.8)); above(130, t, now); haze(130, 226, 90, 80, 0.8 * t); sam(130, 226, 15, now, lerp(0.55, 0.95, t)); tears(130, 226, 262, now, 1 - 0.7 * t); jar(64, 262, 30); // 他还在为扫罗哭；远处那顶冠暗下去
    },
    fill({ now, s }) {
      sky(0.9); land(192); const t = ramp(s, 0.6, 4.2), k = ramp(s, 4.4, 6.6); town(336, 192, 0.5, now, 0.5 + 0.5 * k); haze(140, 190, 110, 110, 0.9 * t); at(98, 112, lerp(0.5, 1.75, ramp(s, 0, 1)) * (1 - ramp(s, 4.2, 5)), () => { shape([[-9, -28], [-7, -17], [-26, -8, -21, 10], [-16, 25, 0, 25], [16, 25, 21, 10], [26, -8, 7, -17], [9, -28]]); g.closePath(); fill('#8a5a3a'); ink('244,196,146', 1, 1.6); ell(0, -28, 9, 2.8); fill('#2a1a14'); ell(0, -28, 9, 2.8); ink('244,196,146', 1, 1.4); for (const e of [-1, 1]) { shape([[e * 7, -20], [e * 24, -22, e * 21, -2]]); ink('244,196,146', 1, 2.2); } }); if (s > 0.8 && t < 1) { shape([[125, 118], [142, 120, 143, 160]]); ink(OIL, 0.95, 3.6); } horn(156, 266, 1.02, 0.06, t * 0.98); dots(curve([186, 190], [230, 120], [290, 120], [326, 160]), k, GOLD, 16, 1.9); for (let n = 0; n < 7; n++) folk(300 + n * 11, 206 + (n % 2) * 5, 3.4, 0.8 * k); one(382, 204, GOLD, 4, k, now); haze(382, 204, 30, 26, 0.9 * k);
    },
    afraid({ now, s }) {
      sky(0.8); land(166); town(340, 172, 0.5, now, 0.5); road((q) => [lerp(40, 330, q), lerp(256, 178, q)], 40, 12); const t = ramp(s, 0.6, 3.6), k = ramp(s, 3, 5.4); sam(lerp(112, 88, k), 226, lerp(13, 11, k), now); haze(224, 206, 110, 80, t, SAUL); saul(224, lerp(150, 200, t), 18, now, { a: 0.5 * t }); for (let n = 0; n < 5; n++) { spear(176 + n * 24, 250, 62, 0.5 * t, lerp(0, -0.3, k)); if (n !== 2) one(184 + n * 24, 240, LAMP, 5, 0.4 * t, now); } // 去伯利恒的路上隔着扫罗：只是他心里怕的，所以半透明
    },
    heifer({ now, s }) {
      day(0.55); land(162); above(150, ramp(s, 0, 1.6), now); road((q) => [lerp(-60, 460, q), lerp(250, 232, q)], 40, 34); tufts(196, 76, now, 40); for (const [x, y, k] of [[56, 194, 0.6], [330, 196, 0.6], [-80, 200, 0.8]]) olive(x, y, k, now); const t = ramp(s, 0.2, 6.2), x = lerp(20, 256, t); prints((q) => [lerp(-60, x, q), 250], 1, SAMUEL, 1, 0.05); ox(x - 88, 256, 0.66, t < 1 ? now * 5 : 0.5); path([[x - 48, 224], [x - 22, 232], [x, 222]]); ink(GOLD, 0.95, 1.6); sam(x + 4, 220, 12, now); horn(x + 36, 246, 0.3, 0.2, 1);
    },
    arrive({ now, s }) {
      day(0.45); land(164); town(276, 208, 1.12, now, 0.8); road((q) => [lerp(-60, 268, q), lerp(262, 212, q)], 44, 30); const t = ramp(s, 0.2, 2.4), k = ramp(s, 3.8, 6), x = lerp(-40, 96, t); ox(x - 76, 266, 0.6, t < 1 ? now * 5 : 0.6); sam(x, 234, 13, now); for (let n = 0; n < 7; n++) { const q = ramp(s, 0.8 + n * 0.12, 3 + n * 0.12), j = (1 - k) * 2.2; one(lerp(276, 172 + (n % 4) * 25 + (n > 3 ? 12 : 0), q) + Math.sin(now * 22 + n * 2) * j, lerp(196, 222 + (n > 3 ? 22 : 0), q) + Math.cos(now * 19 + n) * j, LAMP, 7, lerp(0.65, 1, k), now); } say(x, 234, 0, now, SAMUEL, k, 60, 18, 0.45); haze(200, 234, 100, 54, 0.8 * k); one(290, 230, JESSE, 9, ramp(s, 4.6, 5.8), now);
    },
    eliab({ now, s }) {
      feast(now); const t = ramp(s, 0.6, 3), k = ramp(s, 3, 5); sam(104, 232, 14, now); one(316, 224, JESSE, 10, 1, now); BRO.slice(1).forEach(([, r], n) => one(262 + n * 23, 248 + (n % 2) * 10, LAMP, r, 0.8, now)); const x = lerp(266, 184, t), y = 200; prints((q) => [lerp(270, x + 8, q), 252], t, LAMP, 1.2, 0.16); haze(x, y, 80, 80, 0.9 * k, LAMP); one(x, y, LAMP, lerp(11, 15, t), 1, now); fade(0.9 * k, () => circlet(x, y - 34, 1.4)); dots((q) => [lerp(120, x - 18, q), lerp(228, y - 24, q)], k, SAMUEL, 8, 1.7); // 高高的一个；他以为就是他，冠浮在上面
    },
    heart({ now, s }) {
      sky(0.8); land(206); const t = ramp(s, 1.6, 4.8); above(200, t, now); [[52, 188, 22], [112, 212, 15], [166, 196, 19], [222, 218, 13], [276, 200, 17], [332, 226, 10]].forEach(([x, y, r], n) => { one(x, y, LAMP, r, lerp(1, 0.3, t), now); const q = [2.4, 3, 2.6, 3.4, 2.8, 7][n]; haze(x, y, q * 7, q * 7, t * (n === 5 ? 1.5 : 0.7)); one(x, y, n === 5 ? GOLD : '255,226,180', q, t * (n === 5 ? 1 : 0.7), now); }); // 外面的大小不算数，看的是里面那一点
    },
    seven({ now, s }) {
      feast(now, 0.6); const X = (q) => [lerp(356, 42, q), 236 - Math.sin(q * Math.PI) * 20]; sam(200, 178, 13, now); one(376, 214, JESSE, 9, 1, now); BRO.forEach(([d, r], n) => { const q = ramp(s, 0.1 + n * 0.72, 2.6 + n * 0.72), e = lerp(0.04 + n * 0.02, 0.98 - n * 0.085, q), [x, y0] = X(e), y = y0 + d * 0.6 + (n % 2) * 12, dim = ramp(q, 0.45, 0.62); one(x, y, LAMP, r, lerp(1, 0.66, dim), now); if (q > 0.36 && q < 0.6) ring(x, y, r + 7, SAMUEL, Math.sin(((q - 0.36) / 0.24) * Math.PI), 1.8); }); prints((q) => { const [x, y] = X(0.05 + q * 0.6); return [x, y + 26]; }, ramp(s, 0.6, 6), LAMP, 0.9, 0.05); // 一个一个走过去，都暗下来
    },
    youngest({ now, s }) {
      day(0.5); land(176); hill(306, 112, 150, 196); const t = ramp(s, 1.6, 4.4); haze(316, 98, 80, 60, 1.1 * t); flock(292, 112, 1, now, 4); david(330, 92, lerp(5, 9, t), now, { a: lerp(0.35, 1, t), st: 1 }); sam(72, 226, 13, now); one(136, 228, JESSE, 11, 1, now); BRO.forEach(([d, r], n) => one(176 + n * 23, 248 + (n % 2) * 10 + d * 0.4, LAMP, r * 0.8, 0.5, now)); dots(curve([148, 218], [180, 150], [250, 90], [314, 90]), t, JESSE, 20, 1.9);
    },
    fetch({ now, s }) {
      day(0.55); land(176); hill(322, 112, 140, 196); flock(326, 112, 0.9, now, 4); david(342, 94, 7, now, { st: 1 }); mat(128, 262, 108); bowl(100, 256, 0.9); bowl(150, 256, 0.9); for (const x of [122, 176]) loaf(x, 256, 9); // 席子铺好了，没有一个人坐下
      sam(60, 214, 13, now); one(196, 216, JESSE, 10, 1, now); BRO.forEach(([d, r], n) => one(88 + n * 16, 208 + (n % 2) * 7 + d * 0.5, LAMP, r * 0.8, 0.8, now)); const t = ramp(s, 0.6, 6), P = curve([214, 236], [260, 250], [256, 170], [316, 108]); prints(P, t, AIDE, 1.1, 0.06); const [x, y] = P(t); aide(x, y - 6, 6, now);
    },
    chosen({ now, s }) {
      day(0.6); land(176); hill(330, 112, 130, 196); flock(340, 112, 0.8, now, 4); const t = ramp(s, 0.2, 3.8), k = ramp(s, 3.6, 6), P = curve([318, 104], [270, 170], [262, 244], [196, 232]); prints(P, t, DAVID, 1.1, 0.06); const [x, y] = P(t); above(196, k, now); haze(x, y, 100, 90, 1.2 * k); BRO.forEach(([d, r], n) => { const a = lerp(-0.4, 2.7, n / 6); one(196 + Math.cos(a) * 118, 222 + Math.sin(a) * 40 + d * 0.3, LAMP, r * 0.85, 0.65, now); }); one(96, 200, JESSE, 10, 1, now); sam(130, 232, 13, now); david(x, y - 4, lerp(7, 12, k), now, { st: 1 }); rings(x, y - 4, k, GOLD, 3, 20, now);
    },
    anoint({ now, s }) {
      sky(0.6); dawn(0.35); land(180); const t = ramp(s, 0.4, 2.4), k = ramp(s, 2.2, 3.8), y0 = 92; above(214, 0.7 * k, now); BRO.forEach(([d, r], n) => one(48 + n * 52, 206 + (n % 2) * 8 + d * 0.5, LAMP, r, 0.75, now)); haze(214, 236, 110, 90, 1.2 * k); sam(92, 238, 13, now); horn(lerp(118, 92, t), lerp(228, 96, t), 1.05, lerp(0, 1.55, t), 1); if (k > 0) for (const [c, w] of [[OIL, 5], ['255,250,224', 1.8]]) { shape([[206, y0], [215, y0 + 10, 214, lerp(y0 + 4, 224, k)]]); ink(c, 0.95, w); } david(214, 238, lerp(10, 14, k), now); for (let n = 0; n < 9; n++) { const q = (now * 0.5 + n / 9) % 1; ell(214 + (n - 4) * 5 * (0.6 + q), 230 + q * 34, 2.4, 3.4); fill(`rgba(${OIL},${ramp(s, 3.6, 4.4) * (1 - q)})`); }
    },
    rush({ now, s }) {
      sky(0.7); land(186); const t = ramp(s, 0.2, 2), k = ramp(s, 3.6, 7); BRO.forEach(([d, r], n) => one(270 + (n % 4) * 34, 210 + Math.floor(n / 4) * 30 + d * 0.4, LAMP, r * 0.85, 0.6, now)); gust(190, 226, now, t, 1.15); david(190, 226, lerp(9, 15, t), now); rings(190, 226, t, GOLD, 3, 24, now); const x = lerp(120, 10, k); prints((q) => [lerp(128, x + 12, q), 250], k, SAMUEL, 1.1, 0.1); sam(x, 230, 12, now);
    },
    left({ now, s }) {
      hall(now); const t = ramp(s, 0.4, 3), k = ramp(s, 2.8, 5.4); seat(178, 254, 1.3); saul(178, 200, 15, now, { a: lerp(1, 0.75, k) }); if (t < 1) gust(lerp(178, 330, t), lerp(200, 110, t), now, 1 - t * 0.9, lerp(0.9, 0.45, t), 1); dots((q) => [lerp(200, 326, q), lerp(188, 104, q)], t * (1 - k), GOLD, 12, 2); evil(178, 198, lerp(1.7, 1.15, k), now, k); saul(178, 200, 12, now, { a: 0.7 * k }); // 金色的风从窗口出去，暗影绕上来
    },
    seek({ now, s }) {
      hall(now); seat(110, 254, 1.2); evil(110, 204, 0.9, now, 0.7); saul(110, 206, 13, now, { a: 0.85 }); for (let n = 0; n < 5; n++) aide(196 + n * 34, 232 + (n % 2) * 14, 7.5, now); const t = ramp(s, 1, 3.6), k = ramp(s, 4.4, 6.4); say(196, 232, Math.PI, now, AIDE, 1 - k, 34, 12, 0.45); haze(236, 128, 90, 74, 0.9 * t); lyre(236, 164, 1.35, now, 0.5 * t, t); dots((q) => [lerp(140, 206, q), lerp(192, 156, q)], k, SAUL, 7, 2);
    },
    told({ now, s }) {
      hall(now, { win: -70 }); saul(66, 222, 12, now); aide(130, 234, 9, now); say(130, 234, Math.PI, now, AIDE, 1, 24, 13, 0.45); const t = ramp(s, 0.6, 2.6), k = ramp(s, 2.6, 5.6); fade(t, () => { g.save(); ell(254, 132, 122, 76); g.clip(); sky(1); dawn(0.35); land(150); hill(262, 142, 120, 200); flock(236, 150, 0.95, now, 5); above(300, k, now, -60); haze(312, 132, 70, 60, k); david(312, 136, 9.5, now, { st: 1 }); lyre(282, 158, 0.72, now, k, 1); g.restore(); ell(254, 132, 122, 76); ink(AIDE, 0.8, 1.3); });
    },
    gifts({ now, s }) {
      day(0.6); land(158); town(372, 170, 0.5, now, 0.8); village(-4, 168, 0.4, 0.7, now, 0.5); one(352, 184, JESSE, 7, 1, now); road((q) => [lerp(460, -60, q), 236 + Math.sin(q * 4) * 6], 50, 50); tufts(196, 80, now, 40); const t = ramp(s, 0.1, 6.2), x = lerp(330, 160, t), w = t < 1 ? 1 : 0; prints((q) => [lerp(400, x, q), 256], 1, GOLD, 0.9, 0.05); david(x - 66, 226, 11, now, { st: 1 }); breadDonkey(x, 252, 0.95, -1, now, w); path([[x - 58, 226], [x - 44, 224], [x - 34, 216]]); ink(GOLD, 0.9, 1.5); at(x + 27, 232, 0, () => skin(0, 0, 0.62, 0.1)); goat(x + 78, 256, 0.85, -1, now, w); // 饼、一皮袋酒、一只小山羊
    },
    serve({ now, s }) {
      hall(now); seat(112, 254, 1.3); saul(112, 200, 15, now); const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.8, 5), x = lerp(400, 196, t), kx = lerp(300, 236, k); prints((q) => [lerp(410, x + 14, q), 254], t, DAVID, 1.1, 0.09); david(x, 226, 12, now); haze(154, 214, 110, 70, 0.9 * k); rings(x, 226, k, SAUL, 2, 20, now); spear(kx + 6, 258, 104, 1, 0.04); shield(kx + 26, 236, 1.35); lyre(362, 252, 0.8, now, 0);
    },
    play({ now, s }) {
      hall(now); const t = ramp(s, 1.4, 3), k = ramp(s, 3.8, 8); seat(112, 254, 1.3); haze(112, 200, 110, 80, 1.1 * k, SAUL); saul(112, 200, lerp(11, 16, k), now, { a: lerp(0.65, 1, k) }); david(272, 230, 12.5, now); haze(236, 218, 100, 80, 0.9 * t); lyre(228, 254, 1.3, now, t, 1); evil(112, 200, lerp(1.15, 0.6, k), now, 1 - ramp(k, 0.55, 0.95), k, 330, 96); // 影子一圈圈松开，从窗口出去
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
