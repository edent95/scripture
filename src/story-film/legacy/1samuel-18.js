// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《撒母耳记上》第 18 章故事版的画面：约拿单与大卫立约，扫罗开始猜忌大卫。
// 光：大卫 金（进了王宫，不再带牧人的杖），扫罗 紫加冠，约拿单 青绿，米拉 浅桃，米甲 玫红，亚得列 天青，唱歌的妇女 淡粉，以色列人 蓝白，非利士人 红（首领有羽毛冠带）。
// 恶灵只画成红黑的烟；上帝不画样子，只有从上面来的金光。非利士人在左（西），以色列人在右。打仗只画矛和尘土；聘礼只画成两袋东西。
// 第 19 到 21 章共用的在这里：court(K) 给出这几个人、王宫、琴、长矛、弓、箭、剑。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { FOE } from './1samuel-1.js';
import { STONE, WOOD } from './1samuel-5.js';
import { hill } from './1samuel-7.js';

export const SAUL = '190,166,232', JON = '104,222,176', MICHAL = '244,140,184', MERAB = '250,196,166', WOMEN = '250,208,216', IRON = '190,202,226';
const ADRIEL = '120,204,220', CORD = '236,190,130';
const RND = (() => { const r = seeded(1818); return Array.from({ length: 700 }, () => r()); })();

export function court(K) {
  const { at, ell, fill, g, ink, path, ring, seg } = K;
  const H = hill(K), C0 = H, { box, crown, fade, haze, one, quad, shape } = H;
  const folk = (x, y, r = 5, a = 1, now = 0) => one(x, y, LAMP, r, a, now), foe = (x, y, r = 5, a = 1, now = 0) => one(x, y, FOE, r, a, now);
  const david = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.45 * a); one(x, y, GOLD, r, a, now); };
  const saul = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, SAUL); one(x, y, SAUL, r, a, now); fade(a, () => crown(x, y - r * 1.05, r / 9)); };
  const jon = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, JON); one(x, y, JON, r, a, now); };
  const michal = (x, y, r, now, a = 1) => { haze(x, y, r * 6, r * 5, 0.4 * a, MICHAL); one(x, y, MICHAL, r, a, now); };
  /** 王宫：和第 8 章一样，石头砌的平顶大屋。底边中间在 (x, y) */
  const palace = (x, y, k, now, lit = 0.9) => at(x, y, 0, () => { g.scale(k, k); haze(0, -60, 150, 90, 0.5 * lit, SAUL); for (const [q, b, w, h] of [[-54, -30, 66, 48], [54, -30, 66, 44], [0, -30, 62, 58]]) { box(q - w / 2, b - h, w, h, '#3a3a5e', STONE, 1, 1.4); for (let v = 9, m = 0; v < h; v += 9, m++) { seg(q - w / 2, b - v, q + w / 2, b - v, STONE, 0.25, 0.7); for (let e = -w / 2 + (m % 2) * 9 + 6; e < w / 2; e += 18) seg(q + e, b - v, q + e, b - v + 9, STONE, 0.18, 0.6); } seg(q - w / 2 - 4, b - h, q + w / 2 + 4, b - h, STONE, 1, 3); for (const e of [-w * 0.25, w * 0.25]) box(q + e - 3, b - h + 13, 6, 9, `rgba(255,206,122,${lit})`); } box(-92, -30, 184, 24, '#46466c', STONE, 1, 1.4); for (const d of [0, 1, 2]) box(-24 - d * 6, -30 + d * 10, 48 + d * 12, 10, '#59598a', STONE, 1, 1); box(-13, -64, 26, 34, `rgba(255,214,140,${lit})`, WOOD, 1, 2); box(-18, -70, 36, 7, '#7a5a34', WOOD, 1, 1.2); });
  /** 扫罗的长矛：杆粗、铁尖大，一眼认得出。底在 (x, y)，尖朝上 */
  const lance = (x, y, h, k = 1, rot = 0) => at(x, y, rot, () => { box(-2.4 * k, -h, 4.8 * k, h, '#6a4a2e', '236,190,130', 1, 1.1); for (let n = 1; n < 5; n++) seg(-2.4 * k, -h * 0.4 - n * 5 * k, 2.4 * k, -h * 0.4 - n * 5 * k - 2, GOLD, 0.8, 1); shape([[-1.8 * k, -h + 1], [-8 * k, -h - 9 * k, 0, -h - 28 * k], [8 * k, -h - 9 * k, 1.8 * k, -h + 1]]); g.closePath(); fill('#56627e'); ink(IRON, 1, 1.5); seg(0, -h - 23 * k, 0, -h, IRON, 0.8, 0.9); });
  /** 琴（当时的里拉琴）：底下一只木音箱，两根一高一低的弯臂，一根斜横木，八根弦。底边中间在 (x, y) */
  const lyre = (x, y, k, now = 0, play = 0) => at(x, y, 0, () => { g.scale(k, k); haze(0, -26, 44, 40, 0.5 * play); shape([[-13, -14], [-19, -30, -13, -48]]); ink(CORD, 1, 4.4); shape([[13, -14], [22, -32, 17, -58]]); ink(CORD, 1, 4.4); seg(-18, -46, 23, -57, CORD, 1, 4.6); for (let n = 0; n < 8; n++) { const e = -10 + n * 2.9, b = Math.sin(now * 22 + n * 2) * 0.9 * play * Math.max(0, Math.sin(now * 2.6 + n)); shape([[e, -7], [e + 1 + b, -28, e * 1.25 + 2, -50 - n * 0.95]]); ink('255,244,214', 0.95, 0.9); } shape([[-18, 0], [-21, -15, -15, -18], [0, -13, 15, -18], [21, -15, 18, 0]]); g.closePath(); fill('#6a4426'); ink(CORD, 1, 1.6); seg(-11, -7, 11, -7, GOLD, 1, 2); });
  /** 弓：握把在 (x, y)，朝 rot 射；draw 弦拉开多少 */
  const bow = (x, y, k, rot = 0, draw = 0) => at(x, y, rot, () => { g.scale(k, k); const e = 34 - draw * 5, b = -13 - draw * 5; shape([[b, -e], [-3, -e * 0.86, 0, -8], [1.6, 0, 0, 8], [-3, e * 0.86, b, e]]); ink('90,58,34', 1, 5); shape([[b, -e], [-3, -e * 0.86, 0, -8], [1.6, 0, 0, 8], [-3, e * 0.86, b, e]]); ink(CORD, 1, 2.8); seg(0.4, -6, 0.4, 6, GOLD, 1, 5); path([[b, -e], [b - 1 - draw * 20, 0], [b, e]]); ink('255,248,228', 1, 1.1); });
  /** 箭：尖在 (x, y)，朝 rot 飞，长 46k */
  const arrow = (x, y, k, rot = 0, c = '255,226,170') => at(x, y, rot, () => { g.scale(k, k); seg(-44, 0, -6, 0, c, 1, 2); path([[1, 0], [-8, -3.8], [-6, 0], [-8, 3.8]]); g.closePath(); fill('#8a94b0'); ink(IRON, 1, 1); for (const e of [-1, 1]) for (const d of [0, 4, 8]) seg(-44 + d, 0, -49 + d, e * 4.4, '236,240,250', 1, 1.2); });
  /** 剑：铁器时代早期的直刃，短握柄缠皮条，没有横护手和圆柄头。刃根在 (x, y)，尖朝上 */
  const sword = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); g.beginPath(); g.roundRect(-2.5, -2, 5, 14, 1.4); fill('#5c4028'); ink(CORD, 1, 1); for (const v of [2, 5, 8]) seg(-2.5, v + 0.8, 2.5, v - 0.8, CORD, 0.8, 0.8); g.beginPath(); for (const [a, b] of [[-3.5, 0], [-3.6, -52], [0, -62], [3.6, -52], [3.5, 0], [2.2, 3], [-2.2, 3]]) g.lineTo(a, b); g.closePath(); fill('#46536f'); ink(IRON, 1, 1.3); seg(0, -2, 0, -55, IRON, 0.7, 0.8); for (const e of [-1, 1]) { ell(e * 1.5, -0.5, 0.6, 0.6); fill(`rgba(${CORD},1)`); } });
  /** 搭在横杆上的一幅长外袍：前后两半垂下来，织边、一排穗子。上边中间在 (x, y) */
  const robe = (x, y, k, c = '#1f5a58', line = JON) => at(x, y, 0, () => { g.scale(k, k); shape([[-37, 0], [-38, 60, -36, 124], [0, 127, 42, 123], [41, 60, 40, 0]]); g.closePath(); fill('#143d42'); ink(line, 0.7, 1.2); for (let n = 0; n < 17; n++) seg(-35 + n * 4.7, 125, -35 + n * 4.7, 131, GOLD, 0.6, 1); // 后面垂下来的那半幅，长一点
    shape([[-42, -3], [0, -6, 36, -3], [35, 50, 37, 106], [0, 111, -44, 107], [-42, 50, -42, -3]]); g.closePath(); fill(c); ink(line, 1, 1.6); for (const [a, b] of [[-31, -33], [-20, -20], [-8, -9], [5, 5], [16, 18], [27, 28]]) { shape([[a, 1], [a + 3, 50, b, 104]]); ink(line, 0.42, 1.1); } for (const [v, w] of [[88, 3], [94, 1.3], [99, 1.3]]) { shape([[-43, v], [0, v + 4, 36.5, v - 1]]); ink(GOLD, 1, w); } shape([[-42, 4], [0, 1, 36, 4]]); ink('4,14,26', 0.5, 2.4); for (let n = 0; n < 17; n++) { const e = -42 + n * 4.8; seg(e, 108 + (n > 2 && n < 14 ? 1 : 0), e, 116, GOLD, 0.95, 1.2); } });
  /** 叠好的一摞衣服，底下露出穗子 */
  const folded = (x, y, k, c = '#4a4a66', line = PALE) => at(x, y, 0, () => { g.scale(k, k); for (let n = 0; n < 3; n++) { const v = -n * 8; shape([[-27 + n, v], [-32 + n, v - 5, -26 + n, v - 9], [0, v - 11, 27 - n, v - 9], [31 - n, v - 4, 27 - n, v]]); g.closePath(); fill(c); ink(line, 1, 1.3); seg(-22, v - 4.5, 24, v - 4.5, line, 0.35, 0.8); } for (let n = 0; n < 9; n++) seg(-24 + n * 6, 0, -24 + n * 6, 5, GOLD, 0.9, 1.1); });
  /** 墙上的灯：一块小木搁板托着 */
  const wallLamp = (x, y, now, a = 1, k = 1.2) => { box(x - 16 * k, y + 5 * k, 34 * k, 4 * k, '#6a4e34', WOOD, 1, 1); C0.lamp(x, y, now, a, k); };
  const belt = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (const [q, c] of [[7, '90,48,40'], [4.4, '190,96,74']]) { shape([[-26, 0], [-14, -11, 0, -4], [12, 4, 26, -5]]); ink(c, 1, q); } for (let n = 0; n < 6; n++) { const u = n / 5; ell(-22 + u * 44, -3.5 + Math.sin(u * 6.2 + 3.6) * 3.2, 1.7, 1.7); fill(`rgb(${GOLD})`); } for (const e of [-2, 1, 4]) seg(26, -5, 33, -5 + e * 2, GOLD, 1, 1.2); });
  /** 恶灵：没有样子，一团红黑的烟罩下来 */
  const gloom = (x, y, w, now, a = 1) => { if (a <= 0.01) return; haze(x, y - 14, w * 1.3, w * 1.1, 0.9 * a, '130,24,30'); for (let n = 0; n < 34; n++) { const u = (now * (0.09 + RND[n + 400] * 0.05) + RND[n + 440]) % 1, e = Math.sin(Math.PI * u), px = x + (RND[n + 480] - 0.5) * w * (0.7 + u * 0.7) + Math.sin(now * 0.8 + n) * 5, py = y + w * 0.16 - (1 - u) * w * 1.35, q = w * (0.13 + RND[n + 520] * 0.13); ell(px, py, q * 1.25, q * 0.85, RND[n + 560]); fill(n % 3 ? `rgba(24,6,14,${0.34 * a * e})` : `rgba(120,24,30,${0.24 * a * e})`); if (n % 4 === 0) { ell(px, py, q * 1.1, q * 0.7, 0, 3.4, 5.6); ink('206,70,60', 0.5 * a * e, 1); } } };
  /** 倒下的人留下的：一根矛横在地上，一圈灭了的光 */
  const fallen = (x, y, r, a = 1) => { fade(a, () => H.spear(x - 14, y + 5, 30, 1.45, '206,130,96')); H.out(x, y, r, a); };
  /** 平地上的尘土 */
  const dust = (x, y, w, now, a = 1) => { if (a <= 0.01) return; for (let n = 0; n < 12; n++) { const u = (now * 0.22 + RND[n + 500]) % 1, e = (RND[n + 520] - 0.5) * w; ell(x + e, y - u * 16, 9 + u * 16, 4 + u * 7); fill(`rgba(176,150,136,${0.2 * a * Math.sin(Math.PI * u)})`); } };
  return { ...H, folded, wallLamp, arrow, belt, bow, david, dust, fallen, foe, folk, gloom, jon, lance, lyre, michal, palace, robe, saul, sword };
}

export const BEATS = [
  { at: '大卫的心连在一起', set: 'bond', dur: 6.5, p: {} },
  { at: '不让他再回他父亲的家', set: 'stay', dur: 6.5, p: {} },
  { at: '把自己身上穿的外袍脱下来', set: 'gifts', dur: 7.5, p: {} },
  { at: '他都办事精明', set: 'sent', dur: 7.5, p: {} },
  { at: '唱歌跳舞，迎接扫罗王', set: 'women', dur: 7, p: {} },
  { at: '她们一唱一和', set: 'song', dur: 7, p: {} },
  { at: '只缺王位了', set: 'angry', dur: 6.5, p: {} },
  { at: '一直怀着猜忌盯着大卫', set: 'eyed', dur: 6.5, p: {} },
  { at: '使人狂乱的灵', set: 'raved', dur: 7, p: {} },
  { at: '扫罗把矛投了出去', set: 'throw', dur: 7, p: {} },
  { at: '却离开了扫罗', set: 'left', dur: 6.5, p: {} },
  { at: '派他作千夫长', set: 'thousand', dur: 7.5, p: {} },
  { at: '的人却都爱大卫', set: 'loved', dur: 6.5, p: {} },
  { at: '我的大女儿米拉', set: 'merab', dur: 6.5, p: {} },
  { at: '我不要亲手害他', set: 'hand', dur: 6.5, p: {} },
  { at: '我的生命又算什么', set: 'who', dur: 6.5, p: {} },
  { at: '就是米何拉人亚得列', set: 'adriel', dur: 7, p: {} },
  { at: '另一个女儿米甲爱大卫', set: 'michal', dur: 6.5, p: {} },
  { at: '她要成为他的网罗', set: 'snare', dur: 7, p: {} },
  { at: '又叫臣仆私下对大卫说', set: 'whisper', dur: 6.5, p: {} },
  { at: '我是个穷人', set: 'poor', dur: 6.5, p: {} },
  { at: '王不要什么聘礼', set: 'price', dur: 7, p: {} },
  { at: '和他的人一起去了', set: 'go', dur: 6.5, p: {} },
  { at: '比王要的多一倍', set: 'field', dur: 7, p: {} },
  { at: '向王交足了数', set: 'paid', dur: 6.5, p: {} },
  { at: '就把女儿米甲给他作妻子', set: 'wed', dur: 7, p: {} },
  { at: '一直作大卫的仇敌', set: 'enemy', dur: 6.5, p: {} },
  { at: '他的名声就非常受人看重', set: 'fame', dur: 7.5, p: {} },
];
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { at, ell, fill, g, ink, jar, moon, path, ring, seg, sky } = K;
  const C = court(K), { circlet, above, arrow, belt, bow, box, carry, crown, curve, david, day, dust, fade, fallen, foe, folk, gloom, haze, house, jon, wallLamp, folded, lance, land, lord, lyre, mat, michal, olive, one, palace, prints, quad, rings, road, robe, room, sack, saul, say, seat, shape, sheep, spear, sword, town, tufts, village } = C;
  const lady = (x, y, r, now, a = 1) => one(x, y, WOMEN, r, a, now);
  /** 手鼓：一圈木框绷着皮，侧着拿 */
  const drum = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); ell(1.6, 1.4, 9, 10); fill('#5c3a26'); ink(CORD, 1, 1.2); ell(0, 0, 8.6, 9.6); fill('#b8a07c'); ink('255,238,204', 1, 1.4); });
  const helm = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); shape([[-15, 6], [-15, -22, 0, -32], [15, -22, 15, 6]]); g.lineTo(9, 8); g.lineTo(8, -4); g.quadraticCurveTo(0, -9, -8, -4); g.lineTo(-9, 8); g.closePath(); fill('#5a3c22'); ink('222,160,92', 1, 1.6); shape([[-14, -8], [0, -14, 14, -8]]); ink('222,160,92', 0.9, 1.1); });
  /** 一堆缴来的矛：n 根，底边中间在 (x, y)，宽 w 高 h */
  const heap = (x, y, w, h, n, t = 1) => { for (let m = 0; m < n * t; m++) { const u = (m + 0.5) / n, e = (RND[m] - 0.5) * w * (1 - u * 0.75), r = 1.35 + (RND[m + 200] - 0.5) * 0.5; spear(x + e - 15, y - u * h + 3, 28, r * (RND[m + 400] > 0.5 ? 1 : -1) + 0, '206,130,96'); } };
  const oak = (x, y, k, now) => olive(x, y, k, now);
  return {
    bond({ now, s }) {
      const t = ramp(s, 0.4, 3), k = ramp(s, 2.6, 5); day(0.4); land(166); for (const [x, y] of [[300, 176], [356, 180], [420, 176], [-30, 178]]) C.booth(x, y, 0.8, 0.5); helm(62, 256, 0.9, 1.4); seat(76, 226, 1.1); saul(76, 186, 10, now); david(268, 220, 11, now); const x = lerp(104, 180, t), y = lerp(204, 220, t); prints((q) => [lerp(100, x - 8, q), lerp(218, 234, q)], 1, JON, 1, 0.14); jon(x, y, 11, now); // 两根线在中间打成一个结
      const m = 224; for (const [a, c, e] of [[x, JON, -1], [268, GOLD, 1]]) { shape([[a - e * -11, y], [lerp(a, m, 0.6), y - 14, m, y]]); if (k > 0) { g.save(); g.beginPath(); g.rect(e < 0 ? a : lerp(a, m - 14, k), 100, e < 0 ? lerp(0, m + 14 - a, k) : a - lerp(a, m - 14, k), 200); g.clip(); shape([[a, 220], [lerp(a, m, 0.5), 214, m - e * -9, 212], [m + e * -13, 220, m, 228], [m + e * 12, 224, m + e * 5, 214]]); ink(c, 1, 3); g.restore(); } } haze(m, 220, 80, 56, 0.9 * k);
    },
    stay({ now, s }) {
      const t = ramp(s, 0.3, 2.4), k = ramp(s, 2.8, 5.8); day(0.45); land(150); palace(92, 206, 0.95, now); house(352, 172, 0.5, now, { stair: 1, lit: 0.9 }); one(352, 160, '236,158,96', 5, 1, now); for (const [x, y, d] of [[304, 184, 0], [322, 192, 1], [390, 190, 2]]) sheep(x, y, 0.42, 0, 0.5 + 0.5 * Math.sin(now * 0.5 + d)); const P = curve([92, 214], [150, 262], [250, 252], [338, 180]); road(P, 26, 12); const q = lerp(lerp(0.2, 0.62, t), 0.03, k), [x, y] = P(q); prints(P, 0.6 * t, GOLD, 1, 0.05, 0.2); david(x, y - 8, lerp(8.5, 10, k), now); saul(lerp(92, 132, t), lerp(196, 226, t), 10, now); say(132, 226, 0, now, SAUL, t * (1 - k), 60, 16); // 走到半路，被叫回王宫来
    },
    gifts({ now, s }) {
      const A = (n) => ramp(s, 0.3 + n * 1.05, 1.5 + n * 1.05); day(0.35); land(172); haze(286, 210, 150, 90, 0.5); mat(278, 262, 104); jon(62, 212, 13 - 0, now); david(364, 206, 12, now); const go = (n, x1, y1, f) => { const t = A(n); fade(t * 4, () => at(lerp(80, x1, t), lerp(196, y1, t) - Math.sin(Math.PI * t) * 34, 0, f)); };
      for (const x of [164, 288]) seg(x, 64, x, 250, '196,150,100', A(0), 3.4); seg(156, 69, 296, 69, '196,150,100', A(0), 4); go(0, 226, 70, () => robe(0, 0, 1.12)); // 一幅长外袍搭在木架上
      go(1, 318, 232, () => folded(0, 0, 1)); go(2, 240, 250, () => sword(0, 0, 0.95, 1.45)); go(3, 324, 158, () => bow(0, 0, 1.05, -0.1)); go(4, 206, 262, () => belt(0, 0, 0.9));
    },
    sent({ now, s }) {
      const t = ramp(s, 0.2, 5.4), k = ramp(s, 5, 7); day(0.45); land(120, 1); const V = [[42, 196], [166, 160], [286, 196]]; palace(366, 158, 0.56, now); saul(346, 168, 6.4, now); V.forEach(([x, y], n) => { const on = ramp(t, 0.18 + n * 0.3, 0.3 + n * 0.3); village(x, y, 0.36, 0.15 + 0.8 * on, now, n + 2); haze(x, y - 10, 50, 34, 0.9 * on); for (let m = 0; m < 5; m++) lady(x - 26 + m * 13, y + 10 + (m % 2) * 5, 3, now, on), folk(x - 20 + m * 13, y + 13 - (m % 2) * 5, 3.4, on, now); }); // 派到哪里，哪里就亮起来
      const S = [[330, 186], [42, 224], [166, 192], [286, 226], [214, 246]], q = cl(t * 1.02 + k * 0.0, 0, 0.9999) * 4, i = Math.floor(q), f = q - i, u = f * f * (3 - 2 * f), a = S[i], b = S[Math.min(4, i + 1)], X = lerp(a[0], b[0], u), Y = lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * -8; for (let n = 0; n < 14; n++) { const e = 34 + (n % 7) * 12 + RND[n] * 5, x = 200 + (n % 2 ? 1 : -1) * e, y = 250 + (n % 3) * 7; spear(x + 4, y + 5, 24, 0, '190,206,240'); folk(x, y, 4.6, k, now); if (k < 0.05 && n < 1) break; } david(X, Y, 9.5, now); for (let n = 1; n < 4; n++) folk(X + (b[0] > a[0] ? -1 : 1) * n * 11, Y + 3 + (n % 2) * 4, 3.6, 1 - k, now);
    },
    women({ now, s }) {
      const t = ramp(s, 0, 5.6); day(0.45); land(140, 1); village(336, 178, 0.62, 0.9, now, 3); road((q) => [lerp(L, 340, q), lerp(250, 182, Math.max(0, (q - 0.5) * 2) ** 2)], 44, 16); const X = lerp(-40, 86, t); for (let n = 0; n < 12; n++) { const x = X - 56 - (n % 6) * 17 - RND[n] * 6, y = 222 + Math.floor(n / 6) * 22 + RND[n + 9] * 6; spear(x + 5, y + 6, 28, 0, '190,206,240'); folk(x, y, 4.8, 1, now); } saul(X, 224, 10.5, now); david(X - 30, 250, 9.5, now);
      for (let n = 0; n < 13; n++) { const q = cl(t * 1.35 - n * 0.045), a = n * 0.55 + now * 0.7, x1 = 236 + Math.cos(a) * 82, y1 = 226 + Math.sin(a) * 22, x = lerp(336, x1, q), y = lerp(180, y1, q) - Math.abs(Math.sin(now * 5 + n)) * 5 * q, r = lerp(3, 6, q); lady(x, y, r, now); if (n % 2 === 0 && q > 0.3) { drum(x + 11 * q, y - 9 * q, 0.72 * q, Math.sin(now * 5 + n) * 0.3); if (n % 4 === 0) say(x + 12, y - 10, -Math.PI / 2, now + n, WOMEN, q * 0.8, 20, 11, 0.6); } } // 绕着圈跳舞，手里拿着手鼓
    },
    song({ now, s }) {
      const a = ramp(s, 0.4, 2.2), b = ramp(s, 2.6, 5.4); day(0.3); land(168); heap(92, 212, 70, 16, 9, a); heap(296, 214, 190, 92, 90, b); haze(296, 170, 130, 80, 0.6 * b); saul(92, 172, 10.5, now); david(296, lerp(196, 100, b), 11, now); for (let n = 0; n < 14; n++) { const e = n < 7, x = e ? 24 + n * 21 : 232 + (n - 7) * 23, y = 246 + (n % 2) * 9 - Math.abs(Math.sin(now * 4 + n)) * 4; lady(x, y, 6, now); if (n % 3 === 1) drum(x + 11, y - 8, 0.72, Math.sin(now * 5 + n) * 0.3); if (n % 3 === 0) say(x, y, -Math.PI / 2, now + n * 0.4, WOMEN, e ? 0.3 + 0.7 * a * (1 - b * 0.7) : b, 30, 11, 0.5); } // 左边一小堆是千千，右边高高一大堆是万万
    },
    angry({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 2.8, 5.4), w = Math.sin(now * 13) * 1.2 * t; day(0.2); land(176); haze(110, 190, 170, 120, 0.9 * t, '210,70,60'); saul(110 + w, 196, lerp(15, 19, t), now); for (let n = 0; n < 6; n++) { const q = (now * 0.55 + n / 6) % 1, x = 142 + q * 50, y = 176 + n * 8 + Math.sin(n * 2) * 4; path([[x, y], [x + 7, y - 5], [x + 13, y + 2], [x + 21, y - 3]]); ink('240,110,86', t * Math.sin(Math.PI * q), 2); } heap(300, 256, 130, 34, 40, 1); david(300, 206, 10, now); fade(k, () => { haze(300, 164, 60, 40, 0.9); circlet(300, lerp(120, 186, k), 1.7, 0.45 + 0.2 * Math.sin(now * 3)); }); // 他好像看见王冠要落到大卫头上
      for (let n = 0; n < 7; n++) lady(222 + n * 26, 270 - (n % 2) * 6, 4.6, now, 0.8);
    },
    eyed({ now, s }) {
      const t = ramp(s, 0.2, 4.6); sky(0.9); moon(344, 36, 1); land(176); box(L, 132, 330 - L - 200, 170, '#2c2c4e', STONE, 1, 1.5); for (let y = 144, m = 0; y < 290; y += 14, m++) { seg(L, y, 130, y, STONE, 0.22, 0.7); for (let x = L + (m % 2) * 14; x < 130; x += 28) seg(x, y, x, y + 14, STONE, 0.18, 0.7); } seg(L, 132, 138, 132, STONE, 1, 4); box(60, 214, 34, 90, 'rgba(255,206,122,0.7)', WOOD, 1, 2); const X = lerp(330, 236, t); haze(104, 112, 80, 60, 0.7 * t, '200,60,60'); saul(104, 112, 13, now); for (let n = 0; n < 5; n++) { const u = 0.16 + n * 0.17, y = lerp(116, 232, u), x = lerp(116, X, u); path([[x - 5, y - 7], [x + 5, y + 1], [x - 4, y + 7]]); ink('240,110,86', t * (0.4 + 0.6 * Math.max(0, Math.sin(now * 3 - n))), 2); } david(X, 240, 10, now); prints((q) => [lerp(392, X + 8, q), 256], 1, GOLD, 1, 0.1); olive(372, 214, 0.8, now); // 他从房顶上，一步不放地跟着看
    },
    raved({ now, s }) {
      const t = ramp(s, 0.4, 3.4); room(now, { FY: 196 }); wallLamp(200, 92, now, 1 - 0.5 * t); seat(98, 250, 1.35); const w = Math.sin(now * 9) * 2.4 * t; saul(98 + w, 200, 13, now); lance(142 + w * 0.6, 256, 128, 1.05, 0.05 + Math.sin(now * 5) * 0.03 * t); gloom(98, lerp(60, 208, t), 78, now, 0.35 + 0.65 * t); for (let n = 0; n < 6; n++) { const q = (now * 0.5 + n / 6) % 1, a = -2.4 + n * 0.75, r = 26 + q * 30, x = 98 + Math.cos(a) * r, y = 196 + Math.sin(a) * r * 0.8; path([[x - 6, y], [x - 1, y - 5], [x + 3, y + 3], [x + 8, y - 2]]); ink('240,140,120', t * Math.sin(Math.PI * q), 1.8); }
      david(312, 214, 11.5, now); lyre(276, 250, 1.35, now, 1); say(276, 206, Math.PI, now, GOLD, 1, 60, 24, 0.5); say(276, 206, -Math.PI / 2, now + 1.4, GOLD, 0.7, 40, 34, 0.5);
    },
    throw({ now, s }) {
      room(now, { FY: 196 }); box(338, -400, R, 660, '#2a3560', STONE, 1, 2); for (let y = -30, m = 0; y < 260; y += 15, m++) { seg(338, y, R, y, STONE, 0.25, 0.7); for (let x = 352 + (m % 2) * 18; x < R; x += 36) seg(x, y, x, y + 15, STONE, 0.2, 0.7); } gloom(66, 214, 60, now, 0.8); saul(66, 206, 13, now); lyre(238, 256, 1.05, now, 0); // 第一次投、没中；拔回来，第二次投、又没中
      const T = [0.5, 1.1, 2.7, 3.5, 4.1], hit = [[338, 118], [338, 196]], one1 = s < T[2]; let x, y; if (s < T[0]) { x = 150; y = 176; } else if (s < T[1]) { const u = (s - T[0]) / (T[1] - T[0]); x = lerp(150, 344, u); y = lerp(176, 118, u); } else if (s < 1.9) { [x, y] = [344, 118]; } else if (s < T[2]) { const u = ramp(s, 1.9, T[2]); x = lerp(344, 150, u); y = lerp(118, 196, u); } else if (s < T[3]) { x = 150; y = 196; } else { const u = cl((s - T[3]) / (T[4] - T[3])); x = lerp(150, 344, u); y = 196; }
      const fly = (s > T[0] && s < T[1]) || (s > T[3] && s < T[4]); if (fly) for (let n = 0; n < 5; n++) seg(x - 150 - RND[n] * 60, y - 6 + n * 3, x - 116, y - 6 + n * 3, IRON, 0.7, 1.2); lance(x - 112 - 20, y, 112, 1, Math.PI / 2); for (const [n, a, b] of [[0, T[1], hit[0]], [1, T[4], hit[1]]]) { const k = ramp(s, a, a + 0.25); if (k > 0) for (let m = 0; m < 6; m++) { const e = -1.2 + m * 0.48; path([[b[0] + 2, b[1]], [b[0] + 14 * k, b[1] + e * 14 * k], [b[0] + 26 * k, b[1] + e * 20 * k + (m % 2) * 4]]); ink('244,236,214', 0.9, 1.3); } }
      const d1 = ramp(s, 0.7, 1.2) * (1 - ramp(s, 2, 2.8)), d2 = ramp(s, 3.5, 4.1), dx = 286 - 26 * d1 - 60 * d2, dy = 192 + 48 * d1 + 58 * d2; for (const [k, a, b] of [[d1, 286, 192], [d2, 286, 192]]) if (k > 0.02) for (let n = 1; n < 5; n++) { ell(lerp(a, dx, n / 5), lerp(b, dy, n / 5), 7, 7); fill(`rgba(${GOLD},${0.14 * k})`); } david(dx, dy, 11, now);
    },
    left({ now, s }) {
      const t = ramp(s, 0.6, 4.6), X = lerp(104, 292, t); sky(0.9); land(180); { const q = g.createLinearGradient(L, 0, 230, 0); q.addColorStop(0, `rgba(4,6,16,${0.75 * t})`); q.addColorStop(0.75, `rgba(4,6,16,${0.65 * t})`); q.addColorStop(1, 'rgba(4,6,16,0)'); g.fillStyle = q; g.fillRect(L, -400, 230 - L, 1100); } above(X, 1, now); for (let n = 0; n < 16; n++) { const q = (now * 0.16 + RND[n]) % 1; ell(X + (RND[n + 30] - 0.5) * 120, lerp(20, 214, q), 1.6, 3.4); fill(`rgba(${GOLD},${0.9 * Math.sin(Math.PI * q)})`); } palace(74, 206, 0.6, now, 1 - 0.8 * t); saul(104 - 22 * t, 232, lerp(13, 9, t), now, 1 - 0.3 * t); david(292, 232, lerp(9, 13, t), now); // 光从扫罗那边，移到了大卫这边
    },
    thousand({ now, s }) {
      const t = ramp(s, 0.2, 7), h0 = lerp(0.03, 0.9, t); day(0.45); land(130, 1); village(362, 176, 0.6, 0.8, now, 5); palace(206, 158, 0.42, now); saul(206, 116, 5.6, now); const P = (q) => { const a = -0.35 + q * TAU * 0.94; return [178 + Math.cos(a) * 158, 214 + Math.sin(a) * -34 + 8]; }; for (let q = 0; q < h0; q += 0.012) { const [x, y] = P(q); for (const d of [-7, 0, 7]) { ell(x + Math.sin(q * 300 + d) * 4, y + 6 + d, 2.2, 1.3); fill(`rgba(${LAMP},0.45)`); } } for (let n = 0; n < 9; n++) { spear(-20 + n * 9, 190 + (n % 3) * 6, 26, 0.1, '206,130,96'); foe(-24 + n * 9, 186 + (n % 3) * 6, 4, 1 - ramp(t, 0.35, 0.6), now); } // 带出去，再带回来
      const h = lerp(0.03, 0.9, t); for (let n = 26; n > 0; n--) { const q = h - 0.03 - n * 0.013; if (q < 0) { continue; } const [x, y] = P(q), z = lerp(0.75, 1.15, cl((y - 180) / 70)); if (n % 2) spear(x + 4, y + 4, 24 * z, 0, '190,206,240'); folk(x + (RND[n] - 0.5) * 6, y + (RND[n + 30] - 0.5) * 12, 4.4 * z, 1, now); } const [x, y] = P(h); david(x, y - 3, lerp(8, 10.5, cl((y - 180) / 60)), now);
    },
    loved({ now, s }) {
      const t = ramp(s, 0.4, 4.4); day(0.5); land(150); village(36, 178, 0.4, 0.8, now, 3); village(348, 180, 0.4, 0.8, now, 6); palace(196, 160, 0.5, now, 0.6); saul(196, 110, 7, now, 0.85); for (let n = 0; n < 40; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), a = (m / 20) * Math.PI - Math.PI / 2, r = 1 + (m % 3) * 0.24, x1 = 200 + e * (54 + Math.cos(a) * 50 * r), y1 = 228 + Math.sin(a) * 26 * r, x = lerp(200 + e * (190 + RND[m] * 60), x1, t), y = lerp(200 + RND[m + 40] * 50, y1, t); folk(x, y, 5, 1, now); haze(x, y, 14, 12, 0.7 * t); } david(200, 230, lerp(10, 13, t), now); haze(200, 230, 150, 70, 0.8 * t); for (let n = 0; n < 6; n++) say(200 + (n < 3 ? -1 : 1) * (74 + (n % 3) * 20), 226, n < 3 ? 0 : Math.PI, now + n * 0.5, LAMP, t * 0.8, 22, 9);
    },
    merab({ now, s }) {
      const t = ramp(s, 0.5, 3.4), k = ramp(s, 3, 5); day(0.4); land(150); palace(322, 208, 0.95, now); saul(330, 226, 12, now); one(lerp(322, 262, t), lerp(198, 232, t), MERAB, 10, ramp(s, 0.2, 1), now); haze(lerp(322, 262, t), 232, 50, 40, 0.5, MERAB); say(330, 226, Math.PI, now, SAUL, 1 - k, 42, 17); david(162, 232, 11, now); for (let n = 0; n < 14; n++) { const x = 4 + (n % 7) * 15 + RND[n] * 5 - 20 * (1 - k), y = 176 + Math.floor(n / 7) * 12; spear(x + 4, y + 5, 26, 0.12, '206,130,96'); foe(x, y, 4.2, 0.35 + 0.65 * k, now); } haze(50, 176, 90, 40, 0.6 * k, FOE); at(118, 246, lerp(0.9, -0.9, k), () => sword(0, 0, 0.7)); // 右边是许给他的大女儿，左边是要他去打的仗
    },
    hand({ now, s }) {
      const t = ramp(s, 0.6, 3), k = ramp(s, 2.6, 5.4); sky(0.6); land(176); haze(-10, 200, 200, 120, 0.8 * k, FOE); lance(300, 262, 124, 1.1, 0); saul(lerp(318, 366, t), 226, 13, now); prints((q) => [lerp(318, lerp(318, 358, t), q), 246], t, SAUL, 1, 0.25); david(196, 226, 11, now); for (let n = 0; n < 13; n++) { const x = lerp(-110, 40, k) + (n % 5) * 22 - Math.floor(n / 5) * 12, y = 196 + Math.floor(n / 5) * 24 + (n % 2) * 5; spear(x + 6, y + 6, 44, lerp(0.1, 1.35, k), '226,140,104'); foe(x, y, 6, 1, now); } // 他把自己的矛插在地上不拿，让别人的矛去对着大卫
    },
    who({ now, s }) {
      const t = ramp(s, 0.6, 3.6); day(0.4); land(150); palace(286, 214, 1.35, now); saul(286, 228, 13, now); house(56, 214, 0.42, now, { stair: 0, lit: 0.8 }); one(56, 222, '236,158,96', 5, 1, now); sheep(92, 224, 0.4, 0, 1); sheep(24, 226, 0.4, 0, 0.3); david(lerp(196, 150, t), lerp(226, 240, t), lerp(12, 7, t), now); say(lerp(196, 150, t), lerp(226, 240, t), 0, now, GOLD, 0.8, 40, 14); prints((q) => [lerp(200, lerp(196, 156, t), q), 254], t, GOLD, 0.9, 0.2); // 他说自己家小小的，配不上那座大房子
    },
    adriel({ now, s }) {
      const t = ramp(s, 0.6, 5.2); day(0.45); land(140); palace(196, 168, 0.72, now); saul(196, 180, 8.5, now); village(364, 190, 0.5, 0.9, now, 4); david(66, 232, 11, now, 1); const P = curve([196, 196], [200, 246], [250, 250], [316, 232]); road((q) => [lerp(196, 420, q), lerp(200, 236, Math.min(1, q * 2))], 14, 26, 0.7); prints(P, t, MERAB, 1, 0.07); const [x, y] = P(t); one(x, y - 8, MERAB, 9.5, 1, now); haze(x, y - 8, 46, 36, 0.5, MERAB); one(344, 224, ADRIEL, 9.5, 1, now); haze(330, 224, 70, 46, 0.7 * ramp(s, 4.6, 6), ADRIEL); mat(110, 250, 26); ring(110, 236, 9, MERAB, 0.9 * ramp(s, 1.6, 3), 1.5); // 大卫旁边的位子空了，她走到另一个人那里去
    },
    michal({ now, s }) {
      const t = ramp(s, 0.4, 2.8), k = ramp(s, 3, 5.4); sky(1); moon(60, 40, 1); land(178); box(208, 92, R, 210, '#2c2c4e', STONE, 1, 1.6); for (let y = 106, m = 0; y < 290; y += 14, m++) { seg(208, y, R, y, STONE, 0.2, 0.7); for (let x = 208 + (m % 2) * 14; x < R; x += 28) seg(x, y, x, y + 14, STONE, 0.15, 0.7); } seg(200, 92, R, 92, STONE, 1, 4); quad([[243, 119], [269, 118], [270, 170], [242, 170]], 'rgba(255,214,140,0.95)', STONE, 1, 1.4); box(236, 112, 41, 6, '#5a4430', WOOD, 1, 1.1); box(238, 170, 36, 5, '#46466c', STONE, 0.9, 1); michal(lerp(290, 256, t), 150, 10.5, now, 0.2 + 0.8 * t); david(108, 236, 11, now); lyre(142, 262, 1, now, 1); say(142, 226, -0.6, now, GOLD, 0.8, 46, 18, 0.4); for (let n = 0; n < 11; n++) { const u = (now * 0.13 + n / 11) % 1; ell(lerp(244, 116, u) + Math.sin(u * 9 + n) * 6, lerp(158, 226, u), 2.6, 1.8, u * 5); fill(`rgba(${MICHAL},${t * Math.sin(Math.PI * u)})`); }
      box(318, 200, 48, 100, 'rgba(255,206,122,0.8)', WOOD, 1, 2.4); saul(342, 236, 11, now); folk(lerp(270, 312, k), lerp(246, 244, k), 6, k, now); say(312, 244, 0, now, LAMP, k, 14, 8); // 窗里的她望着弹琴的他；有人去告诉扫罗
    },
    snare({ now, s }) {
      const t = ramp(s, 0.6, 5); sky(0.7); land(168); olive(226, 214, 1.25, now); olive(372, 220, 1.35, now); const G = (u, v) => [lerp(234, 366, u), lerp(188, 262, v) + Math.sin(Math.PI * u) * lerp(16, 6, v) - (1 - v) * lerp(-60, 0, t)]; haze(300, 226, 90, 50, 0.6, MICHAL); michal(332, 206, 10.5, now); // 两棵树中间张开一张绳网，她在网后面
      for (let n = 0; n <= 11; n++) { const A = [], B = []; for (let q = 0; q <= 1.001; q += 0.1) { A.push(G(n / 11, q)); B.push(G(q, n / 11)); } path(A); ink(CORD, 0.9, 1.3); if (n < 8) { path(B.map((_, m) => G(m / 10, n / 7))); ink(CORD, 0.9, 1.3); for (let m = 0; m <= 11; m++) { const [x, y] = G(m / 11, n / 7); ell(x, y, 1.7, 1.7); fill('rgb(255,222,170)'); } } } const X = lerp(120, 214, t); david(X, 240, 10.5, now); prints((q) => [lerp(100, X - 10, q), 255], 1, GOLD, 1, 0.12); for (let n = 0; n < 12; n++) { const x = lerp(-60, 0, t) + (n % 4) * 22 + (n > 7 ? 8 : 0), y = 190 + Math.floor(n / 4) * 24; spear(x + 5, y + 6, 34, 0.5, '226,140,104'); foe(x, y, 5.6, 1, now); } 
    },
    whisper({ now, s }) {
      const t = ramp(s, 0.3, 2.6); sky(0.9); land(176); palace(330, 178, 0.8, now, 0.7); saul(330, 188, 9, now, 0.8); david(178, 232, 12, now); for (const [x0, x1, y, d] of [[300, 210, 224, Math.PI], [310, 212, 246, Math.PI], [52, 144, 226, 0], [40, 142, 248, 0]]) { const x = lerp(x0, x1, t); folk(x, y, 7.4, 1, now); say(x, y, d, now + y * 0.1, LAMP, ramp(s, 2.2, 3.2), 13, 9, 0.4); prints((q) => [lerp(x0, x + (d ? 8 : -8), q), y + 12], t, LAMP, 0.9, 0.14); } olive(64, 200, 1.1, now); // 臣仆围拢过来，压低声音说
    },
    poor({ now, s }) {
      const t = ramp(s, 0.4, 4); day(0.4); land(160); david(74, 212, 11, now); at(104, 224, 0.05, () => { shape([[0, 24], [0, -40]]); ink(GOLD, 1, 3); shape([[0, -40], [0, -54, 12, -54], [18, -48, 16, -42]]); ink(GOLD, 1, 3); }); sack(134, 250, 0.9); mat(100, 264, 62); say(74, 212, 0, now, GOLD, 0.6, 24, 14); // 一根杖、一个袋子，是他全部的东西；右边是别人家拿得出的聘礼
      const A = (n) => ramp(s, 0.5 + n * 0.55, 1.4 + n * 0.55); haze(292, 210, 130, 70, 0.6 * t); [[0, () => { C.ox(330, 216, 0.95, 0); }], [1, () => { for (const [x, y] of [[226, 212], [256, 206]]) sheep(x, y, 0.72, 0, 0.6); }], [2, () => { jar(224, 258, 46); jar(252, 262, 36); }], [3, () => { for (const [x, y] of [[282, 262], [310, 262], [296, 242]]) sack(x, y, 0.95); }], [4, () => { shape([[334, 262], [336, 244, 356, 236], [378, 242, 384, 262]]); g.closePath(); fill('#8f9bb8'); ink('244,248,255', 1, 1.4); for (let n = 0; n < 15; n++) { ell(343 + RND[n] * 34, 258 - RND[n + 20] * 14, 5, 3.4, RND[n + 40] * 3); fill('#b6c0da'); ink('244,248,255', 1, 0.9); } }]].forEach(([n, f]) => fade(A(n), f));
    },
    price({ now, s }) {
      const t = ramp(s, 0.6, 2.8), k = ramp(s, 2.8, 5.6); sky(0.5); land(170); palace(338, 204, 0.86, now, 0.6); saul(330, 226, 12, now); const x = lerp(304, 214, t); at(x, 254 - Math.sin(Math.PI * t) * 26, 0, () => { g.scale(1.25, 0.8); sack(0, 0, 1.3); }); david(168, 232, 11, now); haze(-10, 190, 200, 90, 0.8 * k, FOE); for (let n = 0; n < 50; n++) { const q = cl(k * 1.4 - RND[n] * 0.4), X = -170 + (n % 17) * 17 + RND[n + 60] * 9, y = 178 + Math.floor(n / 17) * 17 + RND[n + 90] * 5; spear(X + 4, y + 5 + 14 * (1 - q), 30, 0.05, '206,130,96'); foe(X, y + 14 * (1 - q), 4.6, q, now); } // 递过来一只空袋子，那边是密密的敌人
    },
    go({ now, s }) {
      const t = ramp(s, 0, 6); sky(0.95); moon(330, 38, 1); land(150, 1.1); for (const [x, y, k] of [[18, 176, 0.9], [60, 172, 0.8], [-30, 180, 0.9], [96, 176, 0.7], [-80, 174, 0.9]]) C.booth(x, y, k, 0.8, FOE); haze(20, 170, 150, 50, 0.7, FOE); road((q) => [lerp(R, -20, q), lerp(262, 196, Math.max(0, q * 2 - 1.1))], 46, 26); const X = lerp(330, 176, t); prints((q) => [lerp(480, X + 10, q), 258], 1, GOLD, 1, 0.05); for (let n = 0; n < 18; n++) { const x = X + 30 + (n % 6) * 21 + RND[n] * 7, y = 222 + Math.floor(n / 6) * 15 - Math.abs(Math.sin(now * 4 + n)) * 2; spear(x - 4, y + 6, 32, -0.18, '190,206,240'); folk(x, y, 5.2, 1, now); } david(X, 236, 11, now); at(X - 14, 250, -0.7, () => sword(0, 0, 0.7));
    },
    field({ now, s }) {
      const t = ramp(s, 0.4, 5.4); sky(0.5); land(146, 1); haze(140, 180, 260, 70, 0.4 * (1 - t), FOE); for (const [x, y, k] of [[18, 166, 0.7], [-60, 168, 0.8], [90, 162, 0.6]]) C.booth(x, y, k, 0.6 * (1 - t), FOE); for (let n = 0; n < 64; n++) { const row = Math.floor(n / 16), x = -60 + (n % 16) * 23 + RND[n] * 13, y = 180 + row * 22 + RND[n + 70] * 8, q = ramp(t, 0.75 - ((x + 60) / 400) * 0.7, 0.95 - ((x + 60) / 400) * 0.7); spear(x, y + 5, 30 * (0.8 + row * 0.12), lerp(0.05, 1.45 * (RND[n + 140] > 0.5 ? 1 : -1), q), '206,130,96'); if (q < 0.98) foe(x - 4, y, 4.4 + row * 0.5, 1 - q, now); } dust(150, 232, 380, now, Math.sin(Math.PI * cl(t * 1.1)) + 0.25); const X = lerp(420, 214, t); david(X, 226, 12, now); for (let n = 0; n < 8; n++) { const x = X + 34 + (n % 4) * 22, y = 206 + Math.floor(n / 4) * 32; spear(x - 4, y + 6, 34, -0.3, '190,206,240'); folk(x, y, 5.6, 1, now); }
    },
    paid({ now, s }) {
      const t = ramp(s, 0.3, 3.4); room(now, { FY: 186, door: 60, open: 0.8 }); wallLamp(240, 92, now); seat(316, 250, 1.5); saul(316, 194, 14, now); const x = lerp(60, 170, t), y = lerp(184, 224, t); prints((q) => [lerp(60, x - 6, q), lerp(200, y + 16, q)], 1, GOLD, 1, 0.12); david(x, y, 11.5, now); const bag = (n) => { const q = ramp(s, 2.6 + n * 1, 4 + n * 1), X = lerp(x + 12, 232 + n * 34, q), Y = lerp(y + 14, 256 + n * 3, q) - Math.sin(Math.PI * q) * 22; at(X, Y, 0, () => { sack(0, 0, 1.5); shape([[9, -31], [18, -28, 17, -18]]); ink(GOLD, 1, 1.8); }); }; fade(t, () => { bag(0); bag(1); }); for (let n = 0; n < 4; n++) folk(376 + (n % 2) * 16, 210 + n * 13, 5, 0.9, now); // 一百，又一百：两只扎紧的袋子放在王面前
    },
    wed({ now, s }) {
      const t = ramp(s, 0.4, 4.2), k = ramp(s, 4, 6); sky(1); land(164); house(200, 212, 1.5, now, { stair: -1, lit: 1 }); const X = lerp(330, 218, t), Y = lerp(236, 236, t); haze(200, 226, 110, 70, 0.9 * k, MICHAL); prints((q) => [lerp(340, X + 8, q), 252], 1, MICHAL, 1, 0.12); michal(X, Y, 11, now); david(lerp(120, 186, t), 236, 11.5, now); saul(366, 214, 11, now); for (let n = 0; n < 16; n++) { const e = n % 2 ? 1 : -1, m = Math.floor(n / 2), x = 200 + e * (88 + m * 15), y = 256 + (m % 2) * 8; if (e > 0 && m > 4) continue; (m % 2 ? lady : (a, b, c, d) => folk(a, b, c, 1, d))(x, y, 5, now); if (m % 3 === 0) { seg(x + 7, y + 6, x + 9, y - 16, WOOD, 1, 2.2); shape([[x + 9, y - 14], [x + 4, y - 20, x + 9 + Math.sin(now * 6 + n), y - 29], [x + 14, y - 20, x + 9, y - 14]]); fill('rgba(255,206,122,1)'); haze(x + 9, y - 20, 26, 22, 0.9); } } for (let n = 0; n < 18; n++) { const u = (now * 0.12 + RND[n]) % 1; ell(120 + RND[n + 20] * 170, lerp(110, 250, u), 2.4, 1.6, u * 6 + n); fill(`rgba(${MICHAL},${k * Math.sin(Math.PI * u)})`); }
    },
    enemy({ now, s }) {
      const t = ramp(s, 0.4, 4.8); sky(0.8); land(176); above(286, 0.9, now); house(286, 226, 1.1, now, { stair: 1, lit: 1 }); haze(286, 210, 110, 70, 0.8); david(272, 240, 10.5, now); michal(300, 240, 9.5, now); { const q = g.createLinearGradient(L, 0, 210, 0); q.addColorStop(0, `rgba(30,6,16,${0.85 * t})`); q.addColorStop(0.8, `rgba(40,8,20,${0.6 * t})`); q.addColorStop(1, 'rgba(40,8,20,0)'); g.fillStyle = q; g.fillRect(L, -400, 210 - L, 1100); } const X = lerp(168, 62, t); haze(X, 216, 90, 70, 0.8 * t, '200,60,60'); saul(X, 222, 13, now); prints((q) => [lerp(178, X + 10, q), 244], t, SAUL, 1, 0.1); lance(X - 26, 258, 116, 1, lerp(0, 0.42, t)); // 越怕越往后退，矛却朝着那座房子
    },
    fame({ now, s }) {
      const T = cl(s / 6.6), n3 = Math.min(2, Math.floor(T * 3)), u = T >= 1 ? 1 : T * 3 - n3, f = u < 0.45 ? ramp(u, 0, 0.45) : 1 - ramp(u, 0.5, 0.95), g3 = (n3 + ramp(u, 0.45, 0.8)) / 3; day(0.45); land(144, 1); const X = lerp(6, 84, f); for (let n = 0; n < 24; n++) { const x = X - (n % 8) * 20 - RND[n] * 8, y = 190 + Math.floor(n / 8) * 26 + RND[n + 30] * 6; spear(x + 5, y + 6, 32, lerp(-0.5, 0.3, f), '206,130,96'); foe(x, y, 5, 1, now); } for (let n = 0; n < 3; n++) lord(X + 22, 194 + n * 28, 8, now); // 三次出来，三次被挡回去；每挡一次，大卫的光大一圈
      dust(120, 250, 160, now, 0.8); const r = lerp(9, 16, g3); haze(212, 218, 60 + 130 * g3, 40 + 70 * g3, 0.9 * g3); david(lerp(214, 200, f), 220, r, now); for (let n = 0; n < 24; n++) { const x = 256 + (n % 8) * 20 + RND[n] * 8, y = 192 + Math.floor(n / 8) * 26 + RND[n + 50] * 6; spear(x - 5, y + 6, 32, -0.2, '190,206,240'); folk(x, y, 5, 1, now); if (n % 5 === 0) say(x, y, Math.PI, now + n, LAMP, g3, 20, 9); } for (let m = 0; m < 5; m++) one(330 + m * 14, 168 + (m % 2) * 4, SAUL, 3.6, 0.9, now); for (let n = 0; n < 3; n++) if (g3 > (n + 0.6) / 3) fallen(96 + n * 26, 250 - n * 9, 4.6, 1);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
