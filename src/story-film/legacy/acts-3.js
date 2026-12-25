// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《使徒行传》第 3 章故事版的画面：美门口的席子和碗、站起来以后留下的脚印、所罗门廊下的话。
// 光的说法照第 1 章（acts-1.js 开头）：彼得 橙，约翰 蓝白带细环，耶稣 金；瘸腿的人是一点灰蓝，站起来以后变暖白，席子空在原地。
import { GOLD, L, LAMP, R, cl, lerp, makeFilm, ramp } from '../kit.js';
import { FOE, HOLY, PHAR, RND, STONE, actsProps, scatter } from './acts-1.js';

const DIM = '140,158,204', WARM = '255,232,176', b = (at, set, dur = 6.5, p = {}) => ({ at, set, dur, p });
export const BEATS = [
  b('下午三点左右', 'up', 7),
  b('有一个从娘胎里就瘸腿的人', 'days', 7.5),
  b('这时候他正被人抬来', 'carry', 7),
  b('求他们施舍', 'ask', 6.5),
  b('你看我们', 'look', 6.5),
  b('指望从他们那里得到些什么', 'hope', 6.5),
  b('金子银子我都没有', 'none', 7),
  b('那人的脚和脚踝立刻有了力气', 'raise', 7),
  b('他一下子跳起来', 'leap', 7.5),
  b('平时坐在美门口讨钱的那个人', 'known', 7),
  b('一齐跑到他们那里', 'run', 7),
  b('好像我们是凭自己的能力', 'notus', 7),
  b('亚伯拉罕、以撒、雅各的上帝', 'fathers', 7.5),
  b('彼拉多决定要释放他', 'pilate', 7.5),
  b('你们杀了那生命的创始者', 'author', 7.5),
  b('耶稣的名使他强壮了', 'strong', 7),
  b('你们是出于不知才这样做的', 'mist', 7),
  b('他的基督要受苦', 'scrolls', 7.5),
  b('使你们的罪被涂掉', 'wiped', 7),
  b('舒畅的日子', 'fresh', 7.5),
  b('天必须留他', 'keep', 7),
  b('摩西说过', 'moses', 7),
  b('从撒母耳起', 'line', 7),
  b('地上的万族', 'nations', 7.5),
  b('转离自己的恶行', 'turn', 7),
];
const START = Object.fromEntries(BEATS.map((q) => [q.set, {}]));
/** 第 3 到 14 章用的画法：约翰和耶稣不画圈（圈里一点像眼睛），公会只点一盏灯，城门是平顶的方门楼。A 是 actsProps(K) */
export function plain(K, A) {
  const { g, at, ell, fill, seg } = K, { box, day, far, haze, house, lamp, one, priest, stones, tiers, wall } = A;
  /** 约翰：白光，外面一团比别人大的蓝色柔光 */
  const john = (x, y, now, r = 5.4, a = 1) => { haze(x, y, r * 6.4, r * 5.2, 0.9 * a, '96,150,255'); one(x, y, LAMP, r * 1.12, a, now); };
  /** 耶稣：金光，外面一大团金色柔光 */
  const jesus = (x, y, now, r = 7.6, a = 1) => { haze(x, y, r * 8, r * 6.6, 0.8 * a); haze(x, y, r * 3.6, r * 3.2, 0.7 * a, '255,232,170'); one(x, y, GOLD, r * 1.15, a, now); };
  const council = (now, { come = 1, press = 0 } = {}) => { g.fillStyle = '#161e3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 330, '#1d2747', 20); for (const x of [-250, -140, -30, 430, 540, 650]) { box(x - 11, -200, 22, 370, '#39425f', STONE, 0.9, 1.3); box(x - 17, 160, 34, 11, '#4a5170', STONE, 1, 1.2); } g.fillStyle = '#23294a'; g.fillRect(L * 2, 170, 2500, 500); seg(L, 170, R, 170, STONE, 0.8, 1.2); box(50, 80, 40, 5, '#5a4430', '196,150,100', 1, 1); lamp(70, 74, now, 1, 1.1); tiers(now, come, press); priest(200, 118, come, 7.4); };
  const cityGate = (x, y, k, now, { lit = 1 } = {}) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-60, 26]) { wall(e, -94, 34, 94, '#364264', 12); box(e - 4, -102, 42, 9, '#59607c', STONE, 1, 1.3); } wall(-26, -90, 52, 90, '#2f3a5a', 12); box(-29, -97, 58, 8, '#4a5170', STONE, 1, 1.2); const q = g.createLinearGradient(0, -70, 0, 0); q.addColorStop(0, `rgba(150,110,76,${lit})`); q.addColorStop(1, `rgba(246,206,140,${lit})`); box(-20, -70, 40, 70, '#070b17'); box(-20, -70, 40, 70, q, '231,191,106', 1, 1.5); box(-27, -80, 54, 11, '#59607c', STONE, 1, 1.3); });
  const outside = (now, { day: d = 0.5 } = {}) => { day(d); far(150, 0.8); at(-150, 122, 0, () => { g.scale(0.62, 0.62); for (const [x, k] of [[-190, 1], [-60, 1.1], [80, 0.95]]) house(x, 0, k, now, { stair: 0, lit: 0.4 }); }); wall(L, 122, 480, 74, '#2b3554', 14); box(L, 115, 478, 8, '#4a5170', STONE, 1, 1.2); cityGate(70, 200, 0.96, now); g.fillStyle = '#212a48'; g.fillRect(L * 2, 194, 2500, 500); seg(L, 194, R, 194, STONE, 0.7, 1.2); stones(204, 70, 21, 34, 0.7); };
  /** 声音：一串串光点从 (x0, y0) 落到 (x1, y1)，三股，不画弧线 */
  const pour = (x0, y0, x1, y1, now, c, a = 1, { n = 30, r = 2.4, w = 14 } = {}) => { if (a <= 0.02) return; for (let m = 0; m < n; m++) { const q = (now * 0.2 + m / n) % 1, d = Math.sin(m * 2.4) * w * (0.35 + Math.sin(Math.PI * q)), h = Math.hypot(x1 - x0, y1 - y0) || 1; const z = r * (0.8 + (m % 3) * 0.16); ell(lerp(x0, x1, q) - ((y1 - y0) / h) * d, lerp(y0, y1, q) + ((x1 - x0) / h) * d, z, z); fill(`rgba(${c},${a * Math.min(1, Math.sin(Math.PI * q) * 2.2)})`); } };
  return { ...A, cityGate, council, jesus, john, outside, pour };
}
const FOLK = scatter(60, L, R, 214, 268, 3301, 21), NEAR = scatter(26, -20, 420, 236, 270, 3302, 22);

const sets = (K) => {
  const A = plain(K, actsProps(K)), { g, at, ell, fill, hills, ink, light, path, seg, sky } = K;
  const { beams, beautiful, box, coin, court, cross, crowd, curve, day, fade, far, ground, haze, hollow, jerusalem, jesus, john, lamp, mat, olive, one, paving, peter, porch, prints, purse, road, scroll, seat, shape, stone, tufts, village, walkers, wall } = A;
  /** 美门跟前：高墙，门在 x，台阶，铺石地 */
  const gate = (now, { x = 262, k = 1.02, open = 0.75, d = 0.55 } = {}) => { day(d); far(150, 0.7); wall(L, 92, 1240, 116, '#2b3554', 16); box(L, 84, 1240, 10, '#4a5170', STONE, 1, 1.2); beautiful(x, 208, k, now, open); paving(206, '#232b49'); for (let n = 0; n < 3; n++) box(x - 62 - n * 8, 206 + n * 6, 124 + n * 16, 6.4, '#414a68', STONE, 0.95, 1); };
  /** 讨钱的木碗 */
  const bowl = (x, y, k, n = 0) => at(x, y, 0, () => { g.scale(k, k); ell(0, -13, 20, 6); fill('#2a1c14'); ink('236,190,130', 1, 1.4); for (let m = 0; m < n; m++) coin([2, -6, 7, -1][m], [-12, -14, -15, -16][m], 4.6); shape([[-20, -13], [-18, 2, -7, 3], [7, 3], [18, 2, 20, -13], [0, -3, -20, -13]]); g.closePath(); fill('#7a5232'); ink('236,190,130', 1, 1.5); });
  return {
    up({ s, now }) {
      const k = ramp(s, 0, 6.6); court(now, { day: 0.6 }); const x = lerp(318, 346, k), y = lerp(44, 78, k); haze(x, y, 80, 70, 0.9); ell(x, y, 11, 11); fill('#ffe09a'); ink('255,244,214', 1, 1); const P = curve([60, 300], [90, 262], [190, 256], [200, 200]); road(P, 26, 14); prints(P, k * 0.9, LAMP, 1, 0.06); walkers(P, k * 0.95 + 0.03, [[0, -6, '244,156,88', 7]], now); const [u, v] = P(Math.max(0, k * 0.95 - 0.07)); john(u + 6, v - 2, now, 5.6); crowd(FOLK.filter(([w], n) => n % 4 === 0 && Math.abs(w - 170) > 90), now, { r: 3.6 });
    },
    days({ s, now }) {
      // 日头一回回过去，他一直在门口那张席子上
      const k = cl(s / 7), t = k >= 1 ? 0.5 : (k * 3) % 1, h = Math.sin(Math.PI * t); gate(now, { x: 270, d: 0.15 + 0.5 * h, open: 0.55 }); const x = lerp(20, 380, t), y = 78 - h * 50; if (h > 0.05) { haze(x, y, 60, 50, h); ell(x, y, 9, 9); fill('#ffe09a'); } mat(116, 240, 44); one(98, 226, DIM, 7, 1, now); bowl(152, 248, 0.8, Math.floor(k * 3)); for (let n = 0; n < 9; n++) { const q = (k * 2.4 + n / 9) % 1; one(lerp(-40, 250, q), lerp(262, 212, q) + (n % 3) * 4, LAMP, lerp(5, 3.6, q), Math.sin(Math.PI * q), now); }
    },
    carry({ s, now }) {
      const k = ramp(s, 0, 5.6), q = ramp(s, 5, 6), x = lerp(-40, 150, k), y = 234 - Math.abs(Math.sin(now * 4)) * 1.4 * (1 - k); gate(now, { x: 278 }); prints((t) => [lerp(-60, x, t), 254], 1, LAMP, 0.9, 0.07); at(0, lerp(-12, 4, q), 0, () => { mat(x, y, 40); for (const e of [-1, 1]) seg(x + e * 38, y - 4, x + e * 60, y - 6, '200,160,110', 1, 3); }); one(x - 8, y - lerp(24, 10, q), DIM, 7, 1, now); for (const e of [-1, 1]) one(x + e * 72, y - 10, LAMP, 5.6, 1, now); peter(lerp(8, 60, k), 216, now, 6); john(lerp(-14, 36, k), 220, now, 5);
    },
    ask({ s, now }) {
      const k = ramp(s, 0.4, 3.6); gate(now, { x: 316, k: 0.92 }); mat(100, 250, 58); one(74, 230, DIM, 9, 1, now); bowl(lerp(120, 184, k), lerp(254, 248, k), 1.5, 3); A.say(74, 230, -0.2, now, DIM, k, 90, 16, 0.4); peter(248, 222, now, 8); john(276, 230, now, 6.6);
    },
    look({ s, now }) {
      const k = ramp(s, 0.6, 3.4); gate(now, { x: 200, k: 1.1, open: 0.9 }); mat(92, 254, 50); haze(200, 226, 190 * k + 1, 34 * k + 1, 1.1 * k); one(92, 230, DIM, 9, 1, now); peter(292, 224, now, 10); john(324, 234, now, 7); for (let n = 0; n < 16; n++) { const q = n / 15; if (q < k) { light(lerp(280, 106, q), 225 - Math.sin(q * Math.PI) * 6, 1.8, '244,156,88', 0.95); light(lerp(312, 106, q), 235 + Math.sin(q * Math.PI) * 5, 1.5, LAMP, 0.9); } } bowl(142, 262, 0.8, 1);
    },
    hope({ s, now }) {
      // 他心里想的是钱：想出来的铜钱落进碗里
      const k = ramp(s, 0.4, 5); gate(now, { x: 340, k: 0.9, d: 0.3 }); haze(196, 90, 120 * k + 1, 70 * k + 1, k); for (let n = 0; n < 14; n++) { const q = (now * 0.22 + n / 14) % 1, x = 196 + (RND[n][0] - 0.5) * 110 * (1 - q * 0.6); fade(k * Math.sin(Math.PI * q) * 0.85, () => coin(x, lerp(56, 206, q), 7)); } mat(78, 264, 50); bowl(196, 250, 2.8, Math.floor(k * 4.01)); one(94, 234, DIM, 10, 1, now); peter(330, 238, now, 7); john(356, 246, now, 5.6);
    },
    none({ s, now }) {
      // 钱袋倒过来是空的；从彼得那边过去的是一股金光
      const k = ramp(s, 0.2, 2), q = ramp(s, 2.6, 6); gate(now, { x: 200, k: 1, d: 0.35 }); fade(1 - k, () => purse(326, 236, 1.7, 0.7)); peter(268, 232, now, 9); john(294, 250, now, 6.4); mat(96, 258, 52); bowl(146, 264, 0.8, 1); haze(lerp(260, 96, q), 230, 90 * q + 1, 46 * q + 1, 1.2 * q); one(96, 234, q > 0.85 ? WARM : DIM, 9, 1, now); for (let n = 0; n < 22; n++) { const u = (now * 0.3 + n / 22) % 1; if (u < q) light(lerp(256, 108, u), 234 - Math.sin(Math.PI * u) * (14 + (n % 3) * 9), 2.1, GOLD, 0.95); }
    },
    raise({ s, now }) {
      // 光离了席子，地上第一次有了他自己的脚印
      const k = ramp(s, 0.4, 3.4), q = ramp(s, 3.4, 6.4); gate(now, { x: 330, k: 0.96, d: 0.55 }); mat(120, 254, 74); haze(lerp(120, 210, k), 224, 110 * k + 1, 60 * k + 1, k); one(lerp(110, 222, k), lerp(234, 196, k), k > 0.5 ? WARM : DIM, lerp(8, 11, k), 1, now); peter(lerp(160, 262, k), 210, now, 8.4); john(lerp(186, 288, k), 226, now, 6); prints((t) => [lerp(200, 300, t), lerp(252, 238, t)], q, GOLD, 2, 0.16); for (let n = 0; n < 12; n++) { const u = (now * 0.3 + n / 12) % 1; light(222 + (RND[n][0] - 0.5) * 44, 246 - u * 40, 1.8, GOLD, k * Math.sin(Math.PI * u)); }
    },
    leap({ s, now }) {
      // 进了圣殿：一跳一跳的光，后面一长串脚印
      const k = ramp(s, 0, 6.8), J = (t) => [lerp(60, 340, t), 236 - Math.abs(Math.sin(t * Math.PI * 5)) * 34], [x, y] = J(k); court(now, { day: 0.6 }); prints((t) => [lerp(40, 350, t), 256], Math.max(0.03, k), GOLD, 1.5, 0.05); for (let n = 1; n < 40; n++) { const t = k - n * 0.014; if (t < 0) break; const [u, v] = J(t); ell(u, v, 1.8, 1.8); fill(`rgba(${GOLD},${0.9 - n * 0.02})`); } haze(x, y, 60, 46, 1); one(x, y, WARM, 8.4, 1, now); peter(x - 40, 238, now, 6.8); john(x - 62, 244, now, 5.6); crowd(FOLK.filter(([, v], n) => n % 3 === 0 && v > 244).map(([u, v, t]) => [u, v + 10, t]), now, { r: 3.4, a: 0.7 });
    },
    known({ s, now }) {
      // 门口的席子空着，碗搁在一边；大家围过来，那一点在门前走来走去
      const k = ramp(s, 0.6, 4.4); gate(now, { x: 270, open: 0.9 }); mat(116, 244, 50); bowl(150, 246, 0.9, 1); const x = 300 + Math.sin(now * 1.1) * 26 * k; prints((t) => [lerp(170, 262, t), lerp(240, 214, t)], 1, GOLD, 1.3, 0.12); one(x, 200 - Math.abs(Math.sin(now * 3)) * 8, WARM, 8, 1, now); NEAR.forEach((_, n) => { const a = n * 1.1, e = lerp(3.4, 1, k), u = 116 + Math.cos(a) * (72 + (n % 3) * 22) * e, v = 248 + Math.sin(a) * (17 + (n % 3) * 6); one(u, v, LAMP, 4.6, ramp(s, 0, 0.6), now); if (n % 5 === 0) A.say(u, v, -0.6, now + n, LAMP, k * 0.8, 20, 8, 0.6); });
    },
    run({ s, now }) {
      const k = ramp(s, 0.2, 5.4); porch(now, { day: 0.55 }); peter(212, 218, now, 8); john(238, 226, now, 6); one(190, 224, WARM, 7, 1, now); haze(212, 220, 80, 40, 0.8); FOLK.forEach(([x, y], n) => { const e = x < 212 ? -1 : 1, q = cl(k * 1.4 - (n % 7) * 0.06), X = lerp(x + e * 300, 212 + (x - 212) * 0.72 + e * 46, q); light(X, y - Math.abs(Math.sin(now * 5 + n)) * 2 * (1 - q), 4.3, LAMP, 1); if (q < 0.95) for (let m = 1; m < 4; m++) { ell(X + e * m * 6, y + 4, 1.5, 0.9); fill(`rgba(${LAMP},${0.5 - m * 0.12})`); } });
    },
    notus({ s, now }) {
      // 大家的目光都落在他身上；他把这些亮都归给上面那一位
      const k = ramp(s, 1.4, 5.4); porch(now, { day: 0.3 }); haze(212, 66, 230 * k + 1, 110 * k + 1, 1.2 * k); if (k > 0.05) fade(k, () => jesus(212, 66, now, 9)); peter(212, 214, now, 8.6); one(176, 222, WARM, 6.6, 1, now); john(246, 222, now, 5.6); NEAR.forEach(([x, y], n) => { one(x, y + 4, LAMP, 4.8, 1, now); for (let m = 0; m < 3; m++) { const u = (now * 0.3 + m / 3 + n * 0.17) % 1; light(lerp(x, 212, u), lerp(y, 222, u), 1.3, LAMP, Math.sin(Math.PI * u) * (1 - k)); } }); for (let n = 0; n < 16; n++) { const u = (now * 0.24 + n / 16) % 1; light(212 + Math.sin(u * 5 + n) * 7, lerp(200, 82, u), 1.9, GOLD, k * Math.sin(Math.PI * u)); }
    },
    fathers({ s, now }) {
      // 三代人的帐棚一代一代亮起来，亮到最后那一位
      day(0.12); far(160, 0.9); ground(166, '#1b2340'); tufts(182, 70, now, 60); olive(-90, 210, 1.1, now); olive(500, 210, 1.1, now); [[46, 214], [142, 202], [232, 212]].forEach(([x, y], n) => { const q = ramp(s, 0.2 + n * 1.2, 1.4 + n * 1.2); haze(x, y - 14, 60 * q + 1, 40 * q + 1, q); tent(x, y, 1, q); one(x + 24, y + 18, n === 0 ? '255,214,150' : LAMP, 6, lerp(0.2, 1, q), now); }); const k = ramp(s, 3.8, 6.6); prints((t) => [lerp(40, 330, t), 252 - t * 14], ramp(s, 0.4, 5), GOLD, 1.1, 0.06); haze(338, 130, 140 * k + 1, 120 * k + 1, 1.2 * k); fade(ramp(s, 3.4, 4.4), () => jesus(338, lerp(226, 122, k), now, 9.6));
    },
    pilate({ s, now }) {
      // 总督的座位前：一位是金的，一个是暗红的；放走的是暗红的那一个
      const k = ramp(s, 1.2, 6); g.fillStyle = '#161e3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -160, 1240, 338, '#28304f', 20); for (const x of [-120, 26, 374, 500]) { box(x - 12, -200, 24, 378, '#414b6a', STONE, 0.95, 1.3); box(x - 18, 166, 36, 12, '#59607c', STONE, 1, 1.2); } paving(178, '#262c4a'); for (let n = 0; n < 3; n++) box(140 - n * 12, 160 + n * 8, 120 + n * 24, 8.6, '#4a5170', STONE, 1, 1.1); seat(200, 160, 1.3); one(250, 146, '214,196,255', 7, 1, now); haze(130, 222, 60, 40, 1); jesus(130, 222, now, 8.6); for (const x of [92, 170]) { one(x, 234, FOE, 5, 1, now); A.spear(x + 8, 246, 70, 0); } const x = lerp(268, 390, k); one(x, 224, '190,70,62', 8, 1, now); prints((t) => [lerp(268, x, t), 240], cl(k * 3), '214,110,96', 1.3, 0.1); A.rope([[258, 250], [270, 246], [282, 253], [294, 248]], 3); NEAR.filter((_, n) => n % 2).forEach(([u, v], n) => { one(u, v + 14, n % 3 ? LAMP : PHAR, 4.8, 1, now); A.say(u, v + 14, -0.6, now + n, LAMP, 0.7, 26, 8, 0.4); });
    },
    author({ s, now }) {
      // 光灭了，成一个空圈；坟墓开了，他又在早晨里亮着
      const k = ramp(s, 0.2, 1.2), q = ramp(s, 2.4, 6); sky(1); K.dawn(0.55 * q); far(160, 0.8); ground(168, '#1b2340'); for (const [u, v, z] of [[330, 206, 1], [370, 214, 1.2], [480, 210, 1.2]]) olive(u, v, z, now); shape([[4, 214], [20, 160, 60, 124], [110, 96, 164, 116], [216, 140, 228, 214]]); g.closePath(); fill('#2b3350'); ink(STONE, 1, 1.6); box(92, 150, 62, 64, '#070b17', STONE, 1, 1.5); if (q > 0) { g.fillStyle = `rgba(255,232,170,${0.85 * q})`; g.fillRect(93, 151, 60, 62); } hollow(196, 240, 8, k * (1 - q)); at(123 - 70 * q, 182, -q * 1.2, () => { shape([[-38, 8], [-40, -22, -18, -36], [10, -44, 30, -24], [44, -4, 34, 18], [18, 40, -12, 36], [-34, 30, -38, 8]]); g.closePath(); fill('#4a5270'); ink(STONE, 1, 1.6); for (let n = 0; n < 6; n++) seg(-20 + n * 8, -14 + ((n * 11) % 30), -13 + n * 8, -17 + ((n * 11) % 30), STONE, 0.4, 1); }); const x = lerp(124, 262, q); if (q > 0.05) { haze(x, 190, 200 * q + 1, 130 * q + 1, 1.2 * q); jesus(x, 190, now, 10 * q); prints((t) => [lerp(140, 262, t), 232], q, GOLD, 1.3, 0.12); } tufts(222, 46, now, 60); for (const [u, v] of [[60, 250], [90, 262], [180, 258]]) one(u, v, u === 90 ? '244,156,88' : LAMP, 5.4, 1, now);
    },
    strong({ s, now }) {
      // 他站在大家当中，亮得最旺；席子卷起来了
      const k = ramp(s, 0.4, 4.6); porch(now, { day: 0.45 }); haze(212, 220, 150 * k + 10, 64 * k + 8, 1.1); for (let n = 0; n < 20; n++) { const u = (now * 0.2 + n / 20) % 1, a = n * 2.4; light(212 + Math.cos(a) * lerp(70, 6, u), 224 + Math.sin(a) * lerp(34, 4, u), 1.9, GOLD, k * Math.sin(Math.PI * u)); } one(212, 222, k > 0.3 ? WARM : DIM, lerp(6, 12, k), 1, now); at(150, 254, 0, () => { box(-26, -8, 52, 11, '#8a6c38', '240,206,140', 1, 1.3); for (const e of [-14, 14]) seg(e, -8, e, 3, '120,80,40', 1, 2.4); }); peter(262, 226, now, 7); john(286, 236, now, 5.6); FOLK.filter((_, n) => n % 2).forEach(([x, y]) => { if (Math.abs(x - 212) > 96) one(x, y + 4, LAMP, 4.4, 1, now); });
    },
    mist({ s, now }) {
      // 雾里看不见近在眼前的那一位；雾慢慢散开
      const k = ramp(s, 1.6, 6); day(0.25 + 0.25 * k); far(160, 0.7); ground(168, '#1b2340'); jerusalem(330, 184, 0.4, now, { lit: 0.6 }); fade(lerp(0.12, 1, k), () => { haze(200, 190, 110, 80, 1); jesus(200, 196, now, 10); }); [[56, 232], [92, 246], [128, 236], [272, 238], [306, 248], [340, 232], [170, 256], [236, 258]].forEach(([x, y], n) => one(lerp(x + Math.sin(now * 0.6 + n * 2) * 16, x, k), y, n % 3 === 1 ? PHAR : LAMP, 5.4, 1, now)); for (let n = 0; n < 30; n++) { const [a, c, d] = RND[n + 40], e = a < 0.5 ? -1 : 1; haze(L + a * (R - L) + e * 200 * k + Math.sin(now * 0.3 + n) * 10, 170 + c * 80, 90 + d * 60, 22 + d * 14, 0.9 * (1 - k), '150,162,196'); }
    },
    scrolls({ s, now }) {
      // 几卷古时候的书先后展开，写的都落到同一个十字架上
      const k = ramp(s, 0.2, 6.4); sky(1); far(196, 0.6); ground(202, '#151d38'); shape([[250, 230], [290, 192, 318, 190], [350, 192, 396, 230]]); g.closePath(); fill('#25304e'); ink(STONE, 0.8, 1.2); haze(318, 140, 90 * k + 1, 90 * k + 1, k, '236,170,110'); cross(318, 194, 104); [[110, 56], [94, 124], [114, 192]].forEach(([x, y], n) => { const q = ramp(k, n * 0.2, n * 0.2 + 0.4); scroll(x, y, lerp(34, 128, q), 44, q, 1, 3); for (let m = 0; m < 10; m++) { const u = m / 10; if (u < ramp(q, 0.4, 1)) light(lerp(x + 76, 306, u), lerp(y, 150, u), 1.7, GOLD, 0.9); } });
    },
    wiped({ s, now }) {
      // 蜡板上一道道记着的欠账，被一片光抹平
      const k = ramp(s, 1, 6), X = 96 + 208 * k; g.fillStyle = '#171f3a'; g.fillRect(L * 2, -500, 2500, 1300); wall(L, -120, 1240, 300, '#1b2443', 20); A.tableTop(170); haze(200, 140, 200, 110, 0.4 + 0.6 * k); box(84, 78, 232, 140, '#5a3e28', '236,190,130', 1, 2); box(96, 90, 208, 116, '#8a4a36', '250,206,160', 0.9, 1.2); g.save(); g.beginPath(); g.rect(X, 88, 400, 130); g.clip(); for (let r = 0; r < 6; r++) for (let n = 0; n < 15; n++) { const [a, c] = RND[(r * 15 + n) % 60]; seg(106 + n * 13, 101 + r * 18, 109 + n * 13 + a * 3, 111 + r * 18 - c * 4, '54,18,16', 0.95, 2.2); } g.restore(); if (k > 0 && k < 1) { haze(X, 148, 34, 90, 1); for (let n = 0; n < 16; n++) light(X + (RND[n][0] - 0.5) * 12, 94 + n * 7, 2, n % 2 ? HOLY : GOLD, 1); } if (k > 0.02) { const q = g.createLinearGradient(96, 0, X, 0); q.addColorStop(0, 'rgba(255,226,170,0.32)'); q.addColorStop(1, 'rgba(255,226,170,0.05)'); g.fillStyle = q; g.fillRect(97, 91, X - 98, 114); }
      lamp(356, 176, now, 1, 1.4); one(44, 232, k > 0.6 ? WARM : DIM, 8, 1, now);
    },
    fresh({ s, now }) {
      // 干裂的地上来了一场雨，青草和水都回来
      const k = ramp(s, 0.6, 6); day(0.4); far(140, 0.8); ground(146, '#3a3036'); fade(k, () => { g.fillStyle = '#1f3d3c'; g.fillRect(L, 147, R - L, 400); }); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n], x = L + a * (R - L), y = 156 + c * 104; path([[x, y], [x + 10 + d * 12, y + 5], [x + 18 + d * 10, y + 1], [x + 34, y + 8]]); ink('200,160,130', 0.6 * (1 - k), 1.2); } for (const [x, w] of [[110, 90], [210, 120], [320, 90], [-140, 110], [520, 110]]) haze(x, 60, w * 1.1, 40, k, '110,130,176'); for (let n = 0; n < 90; n++) { const c = RND[n % 60][1], x = L + ((RND[n % 60][0] * 1240 + n * 137) % 1240), u = (now * 0.9 + c + n * 0.13) % 1; seg(x, lerp(70, 240, u), x - 3, lerp(70, 240, u) + 11, HOLY, 0.75 * k * (1 - ramp(s, 6, 7.4) * 0.6), 1.2); } if (k > 0.1) { tufts(166, 100, now, 100 * k); for (const [x, y] of [[80, 200], [330, 196], [-120, 206], [520, 204]]) olive(x, y, 0.4 + 0.8 * k, now); } fade(k, () => { const P = curve([240, 150], [180, 190], [270, 206], [170, 300]), U = [], V = []; for (let q = 0; q <= 1.001; q += 0.05) { const [x, y] = P(q), w = lerp(3, 26, q); U.push([x - w, y]); V.push([x + w, y]); } path([...U, ...V.reverse()]); g.closePath(); fill('#2c5c96'); ink(HOLY, 0.8, 1.2); }); [[70, 250], [110, 264], [310, 260], [346, 246]].forEach(([x, y]) => one(x, y, k > 0.5 ? WARM : DIM, 5.6, 1, now));
    },
    keep({ s, now }) {
      // 他在天上；底下倒塌的城墙一层层砌回来
      const k = ramp(s, 0.4, 6.4), row = 6.6 * k; sky(1); haze(200, 34, 280, 120, 1.2); jesus(200, 38, now, 10); ground(204, '#17203c'); for (let r = 0; r < 5; r++) for (let n = 0; n < 16; n++) { const x = L + n * 82 + (r % 2) * 41, y = 208 - r * 18, q = ramp(row, r, r + 1.6); if (r < 3 && RND[(r * 16 + n) % 60][0] > 0.35 + r * 0.25) box(x, y, 80, 17.4, '#2f3a5a', STONE, 0.8, 1); else if (q > 0) fade(q, () => box(x, y - (1 - q) * 16, 80, 17.4, '#46507a', GOLD, 0.8, 1)); } stone(60, 246, 0.8, 1); stone(340, 250, 0.7, 2); [[120, 246], [170, 256], [226, 250], [280, 246]].forEach(([x, y], n) => one(x, y, n === 1 ? '244,156,88' : LAMP, 5.4, 1, now));
    },
    moses({ s, now }) {
      // 西奈山，山顶有亮；底下帐棚当中，起来一点更亮的
      const k = ramp(s, 0.4, 3), q = ramp(s, 2.6, 6.4); sky(1); far(176, 0.6); shape([[60, 214], [120, 150, 150, 96], [170, 64, 196, 44], [226, 66, 244, 104], [290, 160, 346, 214]]); g.closePath(); fill('#2b3350'); ink(STONE, 1, 1.6); for (let n = 0; n < 9; n++) seg(140 + n * 12, 120 + (n % 3) * 26, 132 + n * 12, 146 + (n % 3) * 26, STONE, 0.3, 1); haze(196, 44, 130 * k + 20, 70 * k + 10, 1.1); one(170, 60, '255,206,130', lerp(5, 8, k), 1, now); ground(210, '#1b2340'); for (let n = 0; n < 12; n++) tent(-330 + n * 92 + (n % 2) * 14, 236 + (n % 3) * 9, 0.5, 0.5); [[90, 262], [150, 256], [250, 262], [310, 256]].forEach(([x, y]) => one(x, y, LAMP, 4.8, 1, now)); if (q > 0) { const y = lerp(262, 186, q); haze(200, y, 90 * q, 60 * q, 1.1 * q); for (let n = 1; n < 8; n++) light(200 + Math.sin(n) * 2, y + n * 9, 1.6, GOLD, q * (1 - n / 9)); jesus(200, y, now, 9 * q); }
    },
    line({ s, now }) {
      // 一个接一个的先知：各有一盏灯，火一盏传一盏，都照着前头
      const k = ramp(s, 0.2, 6.2), P = curve([-30, 262], [90, 266], [220, 232], [352, 170]); sky(1); far(150, 0.6); ground(156, '#18213d'); road(P, 28, 8); for (let n = 10; n >= 0; n--) { const t = 0.05 + n * 0.088, [x, y] = P(t), q = ramp(k, n * 0.075, n * 0.075 + 0.1), z = lerp(1.25, 0.55, t); box(x - 7 * z, y - 34 * z, 14 * z, 34 * z, '#39425f', STONE, 1, 1.1); if (q > 0.02) lamp(x, y - 35 * z, now + n, q, 0.95 * z); one(x + 19 * z, y - 2, '196,206,240', 5.4 * z, lerp(0.35, 1, q), now); } const q = ramp(k, 0.8, 1); haze(362, 158, 130 * q + 1, 90 * q + 1, 1.2 * q); fade(q, () => jesus(362, 156, now, 8.4));
    },
    nations({ s, now }) {
      // 亚伯拉罕帐棚口一点光；星星数不清，远近的村子一处处亮了
      const k = ramp(s, 0.4, 6.8), V = [[60, 158], [330, 156], [250, 178], [-110, 160], [510, 160], [-250, 176], [650, 178]]; sky(1); for (let n = 0; n < 60; n++) { const [a, c, d] = RND[n]; light(L + a * (R - L), 6 + c * 100, 1 + d * 1.5, n % 4 ? LAMP : GOLD, ramp(k, (n % 12) * 0.04, (n % 12) * 0.04 + 0.2)); } hills(136, L, R, 0.8); ground(140, '#18213d'); V.forEach(([x, y], n) => { village(x, y, 0.34 + (n % 3) * 0.05, ramp(k, 0.3 + n * 0.08, 0.5 + n * 0.08), now, n); for (let m = 0; m < 9; m++) { const u = m / 9; if (u < ramp(k, 0.1 + n * 0.08, 0.4 + n * 0.08)) light(lerp(174, x, u), lerp(232, y, u) - Math.sin(Math.PI * u) * 12, 1.4, GOLD, 0.85); } }); tent(110, 242, 1.2, 1); one(178, 238, '255,214,150', 8, 1, now);
    },
    turn({ s, now }) {
      // 本来往黑处走的人，一个个掉过头来
      day(0.1); far(150, 0.6); ground(156, '#18213d'); const G = g.createLinearGradient(230, 0, 440, 0); G.addColorStop(0, 'rgba(4,6,14,0)'); G.addColorStop(1, 'rgba(4,6,14,0.95)'); g.fillStyle = G; g.fillRect(230, -500, 1200, 1100); haze(20, 170, 190, 130, 1.1); jesus(32, 186, now, 9.6); for (let n = 0; n < 9; n++) { const t0 = 0.8 + n * 0.45, y = 204 + (n % 5) * 14, x0 = 150 + ((n * 47) % 130), a = Math.min(s, t0) * 24, X = x0 + a, x = Math.max(66 + ((n * 31) % 100), X - Math.max(0, s - t0) * 34), back = s > t0; A.prints((t) => [lerp(x0 - 6, X, t), y + 6], 1, DIM, 0.8, 0.18); if (back) A.prints((t) => [lerp(X, x, t), y + 11], 1, GOLD, 0.9, 0.12); one(x, y, back ? WARM : DIM, 6, 1, now); }
    },
  };
  /** 山羊毛帐棚，门口的亮随 q */
  function tent(x, y, k, q) { at(x, y, 0, () => { g.scale(k, k); for (const e of [-1, 1]) { seg(e * 32, -21, e * 56, 2, '200,170,120', 0.7, 0.9); seg(e * 55.2, -2, e * 56.5, 3.5, '200,170,120', 1, 1.6); } shape([[-47, 0], [-39, -11.9, -29.1, -23.8], [-14.1, -24.4, 0, -29], [14.1, -24.4, 29.1, -23.8], [39, -11.9, 47, 0]]); g.closePath(); fill('#2a2430'); ink('206,180,146', 1, 1.5); for (const e of [-32, -21, 21, 32]) seg(e * 0.9, -21, e, -1, '206,180,146', 0.35, 1); box(-12, -21, 24, 21, `rgba(246,206,128,${0.08 + 0.9 * q})`, '206,180,146', 0.9, 1); }); }
};
export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
