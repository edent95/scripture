// 这一章已改写成「讲成故事」。旧画面留在这里,只因为别的章还借用它的零件。
// 《出埃及记》第 12 章故事版的画面：逾越节。小羊、门框上的记号、火烤的肉和无酵饼、半夜一家家的灯灭、连夜离开埃及。
// 光的说法照第 1 章开头：摩西 金加一根杖，亚伦 橙，以色列人 蓝白，长老 稍大的蓝白，法老 大的红加冠（心外面的石头照第 7 章 king），埃及人 红；混杂的人 几种别的颜色。
// 耶和华没有样子：从天上过去的一阵阵光。长子的死只画灯灭了，不画人。门框上的记号 = 暗红的一抹，不淌血；宰羊不画，只剩一根空绳子。
// 逾越节的东西在 passProps(K)，第 13 章从这里 import：记号 marks、牛膝草 hyssop、饼 bread、苦菜 herbs、盘子 dish、带记号的房子 marked、月相 phase。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from '../kit.js';
import { AARON, CORE, FIRE, JETHRO, MUD, RED, REED, SAND, STRAW, WOOD } from './exodus-1.js';
import { plagueProps } from './exodus-7.js';
import { wildProps } from './exodus-16.js';

const RND = (() => { const r = seeded(1212); return Array.from({ length: 1200 }, () => r()); })();
const EGY = '226,140,110', STAIN = ['142,38,46', '104,22,34', '170,56,58'];

export function passProps(K) {
  const { g, at, ell, fill, ink, path, ring, seg } = K;
  const P = { ...wildProps(K), ...plagueProps(K) }, { box, fade, glow, home, quad, shape } = P;
  /** 一抹暗红：从 (x0,y0) 抹到 (x1,y1)，宽 w，t 抹了几成。两头毛糙，不淌 */
  const smear = (x0, y0, x1, y1, w, t, sd = 0) => { if (t <= 0.02) return; seg(lerp(x0, x1, 0.06), lerp(y0, y1, 0.06), lerp(x0, x1, Math.max(0.07, 0.93 * t)), lerp(y0, y1, Math.max(0.07, 0.93 * t)), '118,28,38', 0.92, w * 0.72); const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d; for (let n = 0; n < 9; n++) { const o = ((n + 0.5) / 9 - 0.5) * w, a = RND[sd + n] * 0.1, b = Math.max(a + 0.02, (1 - RND[sd + n + 20] * 0.14) * t), j = (RND[sd + n + 40] - 0.5) * w * 0.12; path([[x0 + dx * a + nx * o, y0 + dy * a + ny * o], [x0 + dx * (a + b) / 2 + nx * (o + j), y0 + dy * (a + b) / 2 + ny * (o + j)], [x0 + dx * b + nx * o, y0 + dy * b + ny * o]]); ink(STAIN[n % 3], 0.95, w / 6.4); } };
  /** 一座房子门上的记号：q 0–3 依次是左门框、门楣、右门框。(x, y, k) 和 home 一样 */
  const marks = (x, y, k, q = 3, sd = 0) => { smear(x - 14 * k, y - 4 * k, x - 14 * k, y - 36 * k, 4.6 * k, cl(q), sd); smear(x - 15 * k, y - 39.6 * k, x + 15 * k, y - 39.6 * k, 4.4 * k, cl(q - 1), sd + 60); smear(x + 14 * k, y - 36 * k, x + 14 * k, y - 4 * k, 4.6 * k, cl(q - 2), sd + 120); };
  /** 关着的门板，盖在 home 的门洞上；c 0 开 1 关 */
  const leaf = (x, y, k, c = 1) => { if (c <= 0.02) return; const w = 22 * k * c; quad([[x - 11 * k, y - 38 * k], [x - 11 * k + w, y - 38 * k], [x - 11 * k + w, y], [x - 11 * k, y]], '#4a3426', WOOD, 1, 1.2); for (let n = 1; n < 4; n++) seg(x - 11 * k + (w * n) / 4, y - 37 * k, x - 11 * k + (w * n) / 4, y - k, WOOD, 0.5, 0.8); };
  const marked = (x, y, k, { lit = 1, q = 3, stair = 0, sd = 0, shut = 0 } = {}) => { home(x, y, k, { lit, stair }); leaf(x, y, k, shut); marks(x, y, k, q, sd); };
  /** 一把牛膝草：秆束在 (x, y)，叶子朝 ang 那边散开；wet 叶尖上的红 */
  const hyssop = (x, y, ang, k, wet = 0) => at(x, y, ang, () => { g.scale(k, k); for (let n = -4; n <= 4; n++) { const e = n * 5.4, tx = 58 - Math.abs(n) * 2.6; g.beginPath(); g.moveTo(-20, n * 0.9); g.quadraticCurveTo(18, n * 1.6, tx, e); ink('120,150,104', 1, 1.5); for (let m = 0; m < 7; m++) { const u = 0.36 + m * 0.1, px = lerp(-20, tx, u), py = lerp(n * 0.9, e, u * u); for (const d of [-1, 1]) { ell(px + 2, py + d * 3, 4, 1.6, d * 0.7); fill(m > 4 && wet > 0.05 ? `rgba(${STAIN[2]},${wet})` : '#4d7a52'); ink('170,214,150', 0.8, 0.6); } } ell(tx, e, 2.4, 2); fill(wet > 0.05 ? `rgb(${STAIN[0]})` : 'rgb(150,140,214)'); } seg(-4, -7, -4, 7, STRAW, 1, 3); });
  /** 一张无酵饼：扁平，上面几块烤焦的斑 */
  const bread = (x, y, r, a = 1, sd = 0) => fade(a, () => { ell(x, y + r * 0.1, r, r * 0.36); fill('#7a5432'); ell(x, y, r, r * 0.34); fill('#c99a5e'); ink('250,218,160', 1, 1.1); for (let n = 0; n < 7; n++) { const t = RND[sd + n] * TAU, q = Math.sqrt(RND[sd + n + 9]) * 0.72; ell(x + Math.cos(t) * r * q, y + Math.sin(t) * r * 0.32 * q, r * 0.12, r * 0.045); fill('rgba(96,56,32,0.85)'); } });
  /** 浅口陶盘，盘口中间在 (x, y)，半宽 r */
  const dish = (x, y, r) => { shape([[x - r, y], [x - r * 0.7, y + r * 0.34, x - r * 0.4, y + r * 0.36], [x + r * 0.4, y + r * 0.36], [x + r * 0.7, y + r * 0.34, x + r, y]]); g.closePath(); fill('#5a3f38'); ink(SAND, 1, 1.2); ell(x, y, r, r * 0.28); fill('#3a2a30'); ink(SAND, 1, 1.2); };
  /** 一把苦菜：带锯齿边的绿叶子 */
  const herbs = (x, y, k) => at(x, y, 0, () => { g.scale(k, k); for (let n = -3; n <= 3; n++) at(0, 0, n * 0.32, () => { shape([[0, 0], [-6, -8], [-4, -10], [-8, -17], [-4, -19], [-6, -26], [0, -34 + Math.abs(n) * 2], [6, -26], [4, -19], [8, -17], [4, -10], [6, -8], [0, 0]]); g.closePath(); fill(n % 2 ? '#3f7048' : '#4f8454'); ink('176,226,140', 0.95, 0.9); seg(0, -1, 0, -28, '200,236,170', 0.8, 0.8); }); });
  /** 月亮：f 0 新月 → 1 满月；wane 1 时亮的在左边 */
  const phase = (x, y, r, f, a = 1, wane = 0) => fade(a, () => { glow(x, y, r * 4, 0.3 + 0.2 * f, GOLD); ell(x, y, r, r); fill('#1b2647'); ink(GOLD, 0.35, 0.8); at(x, y, wane ? Math.PI : 0, () => { g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); const w = r * (2 * f - 1); g.ellipse(0, 0, Math.abs(w), r, 0, Math.PI / 2, -Math.PI / 2, w < 0); g.closePath(); fill('#e9d7a6'); ink(GOLD, 0.9, 1); }); });
  /** 山羊羔，头朝右，蹄在 y=0；短角、竖着的短尾 */
  const kid = (x, y, k, t) => at(x, y, 0, () => { g.scale(k, k); for (const [lx, ph] of [[-12, 0], [-7, 2], [8, 1], [12, 3]]) seg(lx, -15, lx + Math.sin(t + ph) * 2, 0, '232,206,170', 1, 2.6); shape([[-16, -24], [-20, -30, -18, -35]]); ink('232,206,170', 1, 3); shape([[-16, -17], [-18, -29, -8, -29], [4, -29], [12, -30, 15, -39], [18, -45, 25, -41], [31, -37, 32, -34], [31, -30, 24, -32], [20, -24, 15, -17], [0, -12, -16, -17]]); g.closePath(); fill('#7a5c44'); ink('240,216,180', 1, 1.3); for (const e of [0, 3]) { shape([[18 + e, -42], [16 + e, -45, 14 + e, -46]]); ink('250,232,196', 1, 1.8); } shape([[18, -39], [11, -39, 9, -34], [15, -35, 19, -37]]); g.closePath(); fill('#7a5c44'); ink('240,216,180', 1, 1); ell(24, -38, 1.1, 1.1); fill('#120f1c'); });
  /** 夜里的一条街：几座房子 [x, y, k]，每座的样子由 f 给 */
  const lane = (H, f) => H.forEach(([x, y, k], n) => marked(x, y, k, { sd: n * 7 % 300, ...f(n, x) }));
  /** 一阵阵光从右往左过去；lift(x) 给出那里要抬高多少（0–1）。y0–y1 是没有抬高时的一带 */
  const passing = (now, y0, y1, top, lift, a, n0 = 80, c = [GOLD, CORE]) => { if (a <= 0.02) return; for (let n = 0; n < n0; n++) { const yb = lerp(y0, y1, RND[n + 300]), h = R + 90 - ((now * (120 + RND[n + 500] * 80) + RND[n + 400] * 1330) % 1330), w = 50 + RND[n + 600] * 60; g.beginPath(); for (let q = 0; q <= 8; q++) { const x = h + (w * q) / 8, y = lerp(yb, lerp(top, top + (y1 - y0) * 0.3, (yb - y0) / (y1 - y0)), lift(x)); q ? g.lineTo(x, y) : g.moveTo(x, y); } ink(c[n % c.length], a * (0.45 + 0.5 * RND[n + 700]), 1 + RND[n + 800]); } };
  return { ...P, bread, dish, herbs, hyssop, kid, lane, leaf, marked, marks, passing, phase, smear };
}

export const BEATS = [
  { at: '这个月要作你们的头一个月', set: 'month', dur: 7, p: { on: 1 } },
  { at: '各人要按着父家', set: 'take', dur: 7, p: { on: 1 } },
  { at: '就和隔壁最近的邻居合取一只', set: 'share', dur: 7, p: { on: 1 } },
  { at: '你们的小羊要没有残疾', set: 'lamb', dur: 7, p: { on: 1 } },
  { at: '小羊要留到这个月十四日', set: 'keep', dur: 7.5, p: { on: 1 } },
  { at: '涂在吃这小羊的房屋的', set: 'paint', dur: 7, p: { on: 1 } },
  { at: '当夜他们要吃这肉', set: 'roast', dur: 7, p: { on: 1 } },
  { at: '腰上束好带子', set: 'haste', dur: 7, p: { on: 1 } },
  { at: '那一夜我要走遍埃及地', set: 'land', dur: 6.5, p: { on: 1 } },
  { at: '我还要惩罚埃及所有的神', set: 'gods', dur: 7, p: { on: 1 } },
  { at: '我看见这血，就越过你们', set: 'over', dur: 7, p: { on: 1 } },
  { at: '头一天就要把酵从你们家里除掉', set: 'leaven', dur: 7.5, p: { on: 1 } },
  { at: '一直吃到二十一日晚上', set: 'week', dur: 8, p: { on: 1 } },
  { at: '摩西叫了以色列所有的长老来', set: 'elders', dur: 7, p: { on: 1 } },
  { at: '再拿一把牛膝草', set: 'brush', dur: 8, p: { on: 1 } },
  { at: '你们谁也不可走出自己的家门', set: 'shut', dur: 7, p: { on: 1 } },
  { at: '就越过那门，不让那毁灭者', set: 'inside', dur: 7.5, p: { on: 1 } },
  { at: '儿女会问这是什么意思', set: 'ask', dur: 7.5, p: { on: 1 } },
  { at: '百姓就低头下拜', set: 'bow', dur: 7, p: { on: 1 } },
  { at: '到了半夜，耶和华击杀了', set: 'midnight', dur: 8, p: { on: 1 } },
  { at: '埃及有大哭喊', set: 'cry', dur: 7, p: { on: 1 } },
  { at: '法老在夜里叫了摩西和亚伦来', set: 'call', dur: 7, p: { on: 1 } },
  { at: '埃及人也催逼百姓赶快离开', set: 'press', dur: 6.5, p: { on: 1 } },
  { at: '把揉面盆包在衣服里', set: 'dough', dur: 7.5, p: { on: 1 } },
  { at: '向埃及人要了银器、金器和衣服', set: 'gifts', dur: 7, p: { on: 1 } },
  { at: '以色列人从兰塞起行', set: 'depart', dur: 7.5, p: { on: 1 } },
  { at: '还有一大群混杂的人', set: 'mixed', dur: 7, p: { on: 1 } },
  { at: '烤成无酵的饼', set: 'bake', dur: 7, p: { on: 1 } },
  { at: '以色列人住在埃及的时间是四百三十年', set: 'years', dur: 8, p: { on: 1 } },
  { at: '这是耶和华守望的一夜', set: 'watch', dur: 7.5, p: { on: 1 } },
  { at: '受了割礼才可以吃', set: 'who', dur: 7, p: { on: 1 } },
  { at: '它的骨头一根也不可折断', set: 'bone', dur: 7, p: { on: 1 } },
  { at: '都是同一条规矩', set: 'same', dur: 7, p: { on: 1 } },
  { at: '按着他们的队伍从埃及地领了出来', set: 'ranks', dur: 7.5, p: { on: 1 } },
];
// 高处看的房子：彼此隔开，近大远小
const TOWN = (() => { const r = seeded(88), out = []; for (let n = 0; n < 4000 && out.length < 90; n++) { const u = r(), o = { x: L + r() * (R - L), y: 126 + u * 134, z: 0.5 + u * 0.8 }; if (out.every((q) => Math.hypot((q.x - o.x) / 1.5, q.y - o.y) > 24 * o.z)) out.push(o); } return out.sort((a, b) => a.y - b.y); })();
const START = Object.fromEntries(BEATS.map((b) => [b.set, { on: 0 }]));

const sets = (K) => {
  const { g, at, ell, fill, ink, light, moon, palm, path, ring, seg, sky } = K;
  const P = passProps(K), { boss, box, bread, curve, day, desert, dish, donkey, earth, elder, fade, far, fire, foe, folk, glow, hall, herbs, holy, home, house, hyssop, kid, king, lamp, lane, leaf, longTent, marked, marks, moses, nile, one, ox, passing, pharaoh, phase, pot, prints, pylon, quad, rock, room, say, seated, shape, sheep, smear, sun, throne, tongue, trough } = P;
  const lamb = (x, y, k, now, dir = 1, eat = 0) => at(x, y, 0, () => { g.scale(dir, 1); sheep(0, 0, k, now, eat); });
  const night = (y = 150, c = '#231f33') => { sky(1); far(y, 0.8); earth(y + 12, c); };
  const gone = (x, y, r) => P.gone(x, y, r);
  /** 墙剖开的一间屋：左上角 (x, y)，里面暖的 */
  const cut = (x, y, w, h, lit = 1) => { box(x - 9, y - 10, w + 18, h + 10, '#4a3a3c', SAND, 1, 1.4); for (let q = 0; q < h; q += 8) { seg(x - 9, y + q, x, y + q, MUD, 0.7, 0.8); seg(x + w, y + q, x + w + 9, y + q, MUD, 0.7, 0.8); } box(x, y, w, h, '#1c1626', SAND, 0.8, 1); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); glow(x + w / 2, y + h * 0.7, w * 0.8, 0.5 * lit, GOLD); g.restore(); for (let q = x + 8; q < x + w - 4; q += 20) box(q, y - 7, 7, 5, '#6a4a30', WOOD, 0.9, 0.8); };
  /** 地上铺的席子，上面摆着盘子和饼 */
  const spread = (x, y, k, sd = 0) => { quad([[x - 60 * k, y + 10 * k], [x + 60 * k, y + 10 * k], [x + 48 * k, y - 8 * k], [x - 48 * k, y - 8 * k]], '#5a4426', STRAW, 1, 1.1); for (let n = -5; n <= 5; n++) seg(x + n * 9 * k, y - 8 * k, x + n * 11 * k, y + 10 * k, STRAW, 0.3, 0.7); dish(x, y - 3 * k, 20 * k); bread(x - 34 * k, y + 1 * k, 12 * k, 1, sd); bread(x + 35 * k, y + 1 * k, 12 * k, 1, sd + 5); };

  return {
    month({ s, now }) {
      // 新月刚露出一弯；地上十二颗石子排成一年，头一颗亮起来；大麦抽出穗来
      const k = ramp(s, 0.4, 3.4), b = ramp(s, 2.6, 5.4); sky(1); far(140, 0.8); phase(300, lerp(110, 62, k), 17, 0.14, cl(k * 1.6)); earth(150, '#24302e', REED, 0.6); house(-150, 164, 46, 32, 0.8); house(-80, 162, 42, 30, 0.8); house(470, 164, 46, 32, 0.8);
      for (let r = 0; r < 4; r++) for (let n = 0; n < 62; n++) { const x = L + n * 20.4 + (r % 2) * 10 + RND[n + r * 62] * 6, y = 164 + r * 11, h = (15 + r * 3) * (0.8 + RND[n + r * 50 + 200] * 0.4), w = Math.sin(now * 1.1 + x * 0.05) * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x, y - h * 0.6, x + w, y - h); ink('120,170,120', 0.9, 1.1); const e = ramp(k, RND[n + 300] * 0.5, RND[n + 300] * 0.5 + 0.5); for (let m = 0; m < 3; m++) for (const d of [-1, 1]) { ell(x + w + d * 1.6, y - h - 1 + m * 2.8, 1.2 * e, 2 * e, d * 0.4); fill(`rgba(${GOLD},0.95)`); } for (const d of [-1, 0, 1]) seg(x + w, y - h, x + w + d * 2.6 * e, y - h - 7 * e, GOLD, 0.8 * e, 0.6); }
      g.fillStyle = '#2c2433'; g.fillRect(L - 300, 204, R - L + 600, 500); seg(L, 204, R, 204, SAND, 0.8, 1.2);
      for (let n = 0; n < 12; n++) { const x = 40 + n * 29, y = 246 + Math.sin(n * 1.9) * 2, on = n === 0 ? b : 0; if (on) glow(x, y - 3, 60, 0.8 * on, GOLD); shape([[x - 12, y + 3], [x - 12, y - 7, x - 2, y - 8], [x + 11, y - 8, x + 12, y + 1], [x + 9, y + 7, x, y + 6], [x - 9, y + 7, x - 12, y + 3]]); g.closePath(); fill(on > 0.5 ? '#e2b566' : '#4c4a62'); ink(on > 0.5 ? '255,236,190' : PALE, 0.95, 1.2); }
      holy(64, 208, 0.7, now); moses(130, 216, 1.5); one(166, 220, AARON, 6, 1, now);
    },
    take({ s, now }) {
      // 一家一只：小羊由各家的一点光领着，一只一只走到自己家门口
      day(0.45); far(140, 0.7); earth(150, '#33293a', SAND, 0.55); const H = [[-170, 200, 0.86], [-60, 196, 0.8], [52, 200, 0.86], [160, 196, 0.8], [266, 200, 0.86], [372, 196, 0.8], [490, 200, 0.86], [610, 196, 0.8]]; H.forEach(([x, y, k]) => home(x, y, k, { lit: 0.8, stair: 0 }));
      H.forEach(([x, y], n) => { const u = ramp(s, 0.1 + (n % 5) * 0.5, 3.6 + (n % 5) * 0.6), X = lerp(x - 190, x - 4, u), Y = lerp(258, y + 24 + (n % 2) * 8, u); lamb(X, Y, 0.72, u < 1 ? now * 7 : 0); folk(X + 27, Y - 14, 1, 4.6); path([[X + 14, Y - 18], [X + 20, Y - 12], [X + 26, Y - 14]]); ink(STRAW, 0.9, 1); for (let m = 0; m < 3; m++) folk(x + 22 + m * 9, y + 5 + (m % 2) * 4, 1, 3); });
    },
    share({ s, now }) {
      // 两家人都少：右边那家三点光走到左边来，一起围着一只小羊
      const k = ramp(s, 0.6, 5); day(0.35); far(146, 0.7); earth(156, '#33293a', SAND, 0.55); palm(200, 184, 60, 0.85); palm(-90, 184, 52, 0.8); palm(500, 184, 52, 0.8); home(92, 206, 1.35, { lit: 1, stair: -1 }); home(318, 204, 1.2, { lit: lerp(0.9, 0.12, k), stair: 0 }); lamb(116, 246, 1.05, 0, 1); folk(66, 234, 1, 6); folk(84, 252, 1, 5);
      for (let n = 0; n < 3; n++) { const u = ramp(s, 0.5 + n * 0.5, 4.4 + n * 0.4), x = lerp(306 + n * 16, [164, 178, 150][n], u), y = lerp(214, [228, 246, 256][n], u); prints((t) => [lerp(306 + n * 16, x, t), lerp(220, y + 6, t)], u, LAMP, 0.9, 0.1); folk(x, y, 1, [6, 5, 3.8][n]); }
    },
    lamb({ s, now }) {
      // 近看：一只绵羊羔、一只山羊羔，一点光绕着它们细细看一遍，毛色整个亮起来
      const k = ramp(s, 0.2, 6), a = -Math.PI * 0.9 + k * TAU; day(0.4); far(150, 0.7); earth(162, '#2c3a32', REED, 0.6); for (let n = 0; n < 60; n++) { const x = L + n * 21 + RND[n] * 9, y = 180 + RND[n + 70] * 76; for (const d of [-3, 0, 3]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + d * 0.4, y - 6, x + d + Math.sin(now + n), y - 11); ink(REED, 0.7, 1); } } glow(130, 190, 110, 0.55 * k, GOLD); glow(290, 190, 100, 0.55 * k, GOLD); lamb(128, 246, 2.7, 0, 1); kid(276, 246, 2.7, 0); light(205 + Math.cos(a) * 172, 186 + Math.sin(a) * 82, 6.4, LAMP, 1); for (let n = 1; n < 9; n++) { const b = a - n * 0.09; ell(205 + Math.cos(b) * 172, 186 + Math.sin(b) * 82, 2, 2); fill(`rgba(${LAMP},${0.7 - n * 0.07})`); }
    },
    keep({ s, now }) {
      // 小羊拴在门边过了四天，月亮一夜一夜圆起来；到了黄昏，绳子空了
      const k = ramp(s, 0.2, 4.4), e = ramp(s, 5, 6.6); sky(1 - 0.4 * e); K.dawn(0.45 * e); far(152, 0.8); earth(164, '#2a2433', SAND, 0.6); phase(300, lerp(84, 66, k), 21, lerp(0.72, 1, k)); palm(-110, 192, 56, 0.8); palm(420, 190, 56, 0.8); for (const x of [-230, 480, 570]) house(x, 184, 46, 34, 0.8); home(120, 216, 1.7, { lit: 1, stair: -1 }); seg(222, 246, 222, 226, WOOD, 1, 4); const X = 262, d = lerp(0, 1, e);
      if (d < 0.98) fade(1 - d, () => lamb(X, 248, 1.25, 0, 1, 0.3 + 0.3 * Math.sin(now * 0.8))); g.beginPath(); g.moveTo(222, 232); g.quadraticCurveTo(lerp(240, 236, d), lerp(240, 256, d), lerp(278, 262, d), lerp(226, 252, d)); if (d > 0.5) g.quadraticCurveTo(280, 246, 288, 254); ink(STRAW, 1, 2); for (let n = 0; n < 4; n++) { const x = 332 + n * 13; light(x, 252 - (n % 2) * 5, 3.2, n < Math.ceil(k * 4) ? GOLD : PALE, n < Math.ceil(k * 4) ? 0.95 : 0.2); }
    },
    paint({ s, now }) {
      // 一家的门口：左门框、门楣、右门框，一处一处抹上暗红
      const q = cl((s - 0.8) / 1.5, 0, 3); sky(0.8); K.dawn(0.3); far(150, 0.7); earth(166, '#2a2433', SAND, 0.6); for (const x of [-220, -140, 400, 480, 570]) house(x, 186, 50, 36, 0.8); home(200, 232, 2.6, { lit: 0.95, stair: 0 }); marks(200, 232, 2.6, q, 11); const A = q < 1 ? [164, lerp(222, 138, q)] : q < 2 ? [lerp(161, 239, q - 1), 129] : [236, lerp(138, 222, q - 2)], end = q >= 3; light(end ? 262 : A[0] + (q < 1 ? -9 : q > 2 ? 9 : 0), end ? 236 : A[1] + (q >= 1 && q <= 2 ? -9 : 0), 6, LAMP, 1);
      dish(290, 246, 22); ell(290, 246.4, 17, 4); fill(`rgb(${STAIN[1]})`); folk(106, 246, 1, 5.4); folk(88, 252, 1, 4.4); folk(122, 254, 1, 3.4);
    },
    roast({ s, now }) {
      // 屋里：火上架着一根木叉烤肉；席子上一张一张摆出无酵饼，还有一把苦菜
      room(now, { door: 0, warm: 1.2 }); glow(104, 190, 170, 0.5); fire(104, 224, 1.7, now); for (const e of [36, 172]) { path([[e, 236], [e, 158], [e - 7, 146]]); ink(WOOD, 1, 4); seg(e, 158, e + 7, 146, WOOD, 1, 4); } seg(22, 154, 188, 154, '176,120,80', 1, 4.4); at(104, 154, Math.sin(now * 0.8) * 0.12, () => { for (const e of [-1, 1]) { path([[e * 34, 8], [e * 24, 25], [e * 46, 27]]); ink('255,196,140', 1, 10); path([[e * 34, 8], [e * 24, 25], [e * 46, 27]]); ink('138,76,46', 1, 7.4); seg(e * 33, 20, e * 35, 32, STRAW, 1, 2.4); } shape([[-58, -2], [-56, -19, -34, -19], [0, -12, 34, -20], [58, -19, 59, 0], [56, 17, 34, 16], [0, 11, -34, 16], [-56, 16, -58, -2]]); g.closePath(); fill('#8a4c2e'); ink('255,196,140', 1, 1.5); for (let n = 0; n < 6; n++) { g.beginPath(); g.moveTo(-21 + n * 8, -13); g.quadraticCurveTo(-16 + n * 8, 0, -21 + n * 8, 11); ink('74,34,24', 0.8, 1.5); } for (const e of [-46, 46]) seg(e - 5, -8, e + 5, 4, '74,34,24', 0.6, 1.4); });
      quad([[206, 262], [392, 262], [372, 214], [222, 214]], '#5a4426', STRAW, 1, 1.3); for (let n = 0; n < 9; n++) seg(230 + n * 17, 214, 216 + n * 21, 262, STRAW, 0.3, 0.8); [[248, 228], [290, 226], [246, 248], [290, 248]].forEach(([x, y], n) => { const a = ramp(s, 0.5 + n * 0.8, 1.2 + n * 0.8); bread(x, y - (1 - a) * 22, 20, a, n * 11); }); const h = ramp(s, 4, 5.2); dish(344, 238, 27); fade(h, () => herbs(344, 238 - (1 - h) * 18, 0.95)); for (const [x, y, r] of [[214, 196, 6], [262, 192, 6.6], [318, 192, 5.6], [366, 198, 4.4], [392, 226, 5.4]]) folk(x, y + Math.sin(now * 1.4 + x), 1, r);
    },
    haste({ s, now }) {
      // 近看：带子束紧打了结，鞋穿好系上，杖拿起来立直；盘里的饼咬了一半就要走
      const a = ramp(s, 0.3, 2.2), b = ramp(s, 2, 4), c = ramp(s, 3.8, 5.6); room(now, { door: 1, warm: 1 }); glow(200, 160, 200, 0.35, GOLD);
      // 梁下的木杆上搭着外衣，旁边一条腰带慢慢打紧了结（衣和带分开，不然像站着的人）
      seg(34, 40, 34, 72, STRAW, 0.9, 1.2); seg(156, 40, 156, 72, STRAW, 0.9, 1.2); { const D = () => { shape([[34, 70], [92, 70], [94, 120, 92, 186], [64, 190, 35, 186], [33, 120, 34, 70]]); g.closePath(); }; D(); fill('#6c6a86'); ink(LAMP, 1, 1.5); for (const v of [84, 90, 166, 172]) { shape([[34, v], [62, v + 3, 92, v]]); ink(STRAW, 0.8, 1.2); } for (let n = 0; n < 5; n++) seg(43 + n * 10, 98, 43 + n * 10, 158, LAMP, 0.25, 0.9); for (let n = 0; n < 12; n++) seg(37 + n * 5, 187, 37 + n * 5, 194, LAMP, 0.8, 1); } seg(24, 72, 166, 72, WOOD, 1, 4);
      { const y = lerp(176, 118, a), o = lerp(17, 3, a), B = (P, w) => { shape(P); ink('70,40,26', 1, w + 2.6); shape(P); ink('178,116,66', 1, w); }; B([[122, 70], [118, 96, 126 - o, y]], 8); B([[138, 70], [142, 96, 134 + o, y]], 8); B([[126 - o, y], [136, y + 12, 146, y + 44]], 7); B([[134 + o, y], [124, y + 12, 113, y + 38]], 7); if (a > 0.6) { quad([[122, y - 6], [139, y - 5], [138, y + 7], [121, y + 6]], '#a4683c', STRAW, 1, 1.4); seg(124, y - 2, 137, y + 3, STRAW, 0.8, 1); } for (const [u, v] of [[146, 44], [113, 38]]) for (let n = -1; n <= 1; n++) seg(u + n * 2.4, y + v, u + n * 3.4, y + v + 8, STRAW, 1, 1.2); }
      // 一双皮底的鞋：底、几根皮带
      for (const [x, y] of [[196, 236], [204, 256]]) at(lerp(x + 40, x, b), y, -0.04, () => { const S = () => { shape([[-34, 0], [-35, -8, -22, -8], [-4, -5, 10, -9], [34, -11, 36, 0], [34, 9, 12, 8], [-4, 5, -22, 7], [-35, 7, -34, 0]]); g.closePath(); }; S(); fill('#8a5c3a'); ink(STRAW, 1, 1.5); shape([[-30, 0], [-30, -5, -21, -5], [-4, -2, 11, -6], [30, -7, 32, 0]]); ink('90,54,34', 0.8, 1); const h = lerp(17, 9, b); for (const e of [-1, 1]) { shape([[25, -1], [10, -h, -6, e * 6]]); ink('226,170,110', 1, 2.8); } shape([[-6, -6], [-18, -h - 4, -28, -5]]); ink('226,170,110', 1, 2.8); });
      at(300, 250, lerp(1.25, 0.06, c), () => { seg(0, 0, 0, -150, '74,52,34', 1, 7); seg(0, 0, 0, -150, GOLD, 1, 1.6); for (let n = 0; n < 8; n++) seg(-3, -14 - n * 17, 3, -17 - n * 17, GOLD, 0.7, 1); }); light(300 + 12, 250 - lerp(20, 82, c), 7, LAMP, 1);
      {  ell(56, 250, 40, 9); fill('#5a4426'); ink(STRAW, 1, 1.1); g.save(); g.beginPath(); g.rect(20, 230, 46, 30); g.clip(); bread(58, 247, 24, 1, 40); g.restore(); path([[66, 239], [62, 243], [67, 247], [62, 251], [66, 256]]); ink('250,218,160', 1, 1.4); }
    },
    land({ s, now }) {
      // 从高处看埃及的夜：河、宫、一座座房子都亮着灯；光从东边（右）来，一路往西走遍全地
      const k = ramp(s, 0.4, 5.6), X = lerp(900, -60, k); sky(1); far(110, 0.9); g.fillStyle = '#1c2434'; g.fillRect(L - 300, 110, R - L + 600, 700); glow(X, 70, 330, 0.75, FIRE); glow(X, 70, 130, 0.6, CORE); const C = (u) => [lerp(182, 96, u) + Math.sin(u * 5) * 14 * u, lerp(5, 40, u)], lf = [], rt = []; for (let u = 0; u <= 1.3; u += 0.05) { const [c, w] = C(u), y = 110 + 146 * u; lf.push([c - w, y]); rt.unshift([c + w, y]); } quad([...lf, ...rt], '#24508c', LAMP, 0.9, 1.2); for (let n = 0; n < 30; n++) { const u = 0.05 + (n / 30) * 1.2, [c, w] = C(u), q = Math.sin(now * 0.8 + n * 2.1) * 0.3; seg(c + w * (q - 0.5), 110 + 146 * u, c + w * (q + 0.3), 110 + 146 * u, LAMP, 0.4, 0.8); } pylon(-10, 178, 0.5); P.pyramid(-190, 150, 0.5);
      for (const o of TOWN) { const u = (o.y - 110) / 146, [c, w] = C(u); if (Math.abs(o.x - c) < w + 16 * o.z || (Math.abs(o.x + 10) < 62 && o.y < 200)) continue; house(o.x - 11 * o.z, o.y, 22 * o.z, 16 * o.z, 1); if (o.x > X - 40) glow(o.x, o.y - 7 * o.z, 24 * o.z, 0.45, CORE); } passing(now, 26, 150, 26, () => 0, 0.75 * k, 90);
    },
    gods({ s, now }) {
      // 庙里三座石像：鹰、趴着的胡狼、公牛。裂开、歪倒，供着的灯也灭了
      const k = ramp(s, 1, 5.6); hall(now, { base: 196, top: 26, w: 28, lit: 1 - 0.6 * k }); glow(200, 20, 260, 0.5 * ramp(s, 0, 2), CORE); const S = '#5c5a70', E = '206,204,224', base = (x) => { box(x - 42, 214, 84, 24, '#33385c', GOLD, 0.9, 1.3); for (let n = -3; n <= 3; n++) box(x + n * 11 - 4, 219, 8, 14, null, GOLD, 0.45, 0.8); };
      const crack = (pts, a) => { if (a > 0.02) { path(pts.slice(0, 1 + Math.ceil(a * (pts.length - 1)))); ink('18,14,26', 1, 3); path(pts.slice(0, 1 + Math.ceil(a * (pts.length - 1)))); ink(CORE, 0.7, 0.8); } }, t = (n) => ramp(k, n * 0.18, 0.5 + n * 0.18), fall = (n) => ramp(k, 0.4 + n * 0.14, 0.72 + n * 0.14); for (const x of [72, 200, 328]) base(x);
      at(72, 214, -0.5 * fall(0), () => { shape([[-20, 0], [-14, -8], [-26, -4, -34, 0], [-24, -36, -18, -60], [-14, -88, 4, -90], [22, -88, 24, -72], [30, -66, 24, -62], [18, -64, 20, -50], [26, -24, 14, -6], [18, 0]]); g.closePath(); fill(S); ink(E, 1, 1.5); ell(10, -76, 3, 3); fill('#15121f'); ink(E, 1, 1); path([[12, -72], [9, -64], [14, -60]]); ink(E, 0.9, 1.2); for (let n = 0; n < 5; n++) { g.beginPath(); g.moveTo(-14 + n * 3, -52 + n * 4); g.quadraticCurveTo(-20 + n * 4, -26, -26 + n * 6, -4); ink(E, 0.5, 1); } crack([[6, -90], [0, -72], [8, -58], [-4, -42], [4, -26], [-6, -8], [-2, 0]], t(0)); });
      at(200, 214, 0.3 * fall(1), () => { shape([[-42, 0], [-46, -26, -28, -30], [0, -34], [8, -44, 8, -58], [4, -80], [12, -68], [17, -82], [20, -64], [32, -58, 42, -52], [42, -46, 24, -46], [22, -30, 24, -14], [44, -6], [44, 0]]); g.closePath(); fill('#38364c'); ink(E, 1, 1.5); ell(18, -58, 1.8, 1.8); fill(`rgb(${GOLD})`); path([[6, -40], [16, -34], [25, -40]]); ink(GOLD, 0.9, 1.8); crack([[-20, -30], [-14, -20], [-22, -10], [-14, 0]], t(1)); crack([[14, -66], [10, -50], [18, -38], [8, -22], [14, 0]], t(1)); });
      at(328, 214, 0.42 * fall(2), () => { g.scale(0.92, 0.92); for (const x of [-28, -18, 16, 26]) box(x - 4, -26, 8, 26, S, E, 1, 1.2); shape([[-34, -24], [-38, -50, -22, -52], [8, -54], [18, -62, 28, -66], [42, -64, 46, -50], [44, -42, 34, -44], [30, -30, 26, -22], [-6, -18, -34, -24]]); g.closePath(); fill(S); ink(E, 1, 1.5); for (const e of [0, 6]) { shape([[27 + e, -64], [22 + e, -76, 30 + e, -84]]); ink(E, 1, 2.4); } ell(32, -80, 7, 7); fill('#8a6a28'); ink(GOLD, 1, 1.2); ell(36, -56, 1.6, 1.6); fill('#15121f'); crack([[-6, -54], [0, -42], [-10, -34], [-2, -22]], t(2)); crack([[22, -64], [18, -50], [26, -40], [18, -26]], t(2)); });
      for (let n = 0; n < 16; n++) { const u = ramp(k, 0.45 + RND[n] * 0.35, 0.75 + RND[n] * 0.25); if (u > 0) { const x = 40 + n * 21, y = lerp(180, 250 + RND[n + 30] * 14, u * u); quad([[x - 5, y + 3], [x - 3, y - 4], [x + 4, y - 3], [x + 6, y + 3]], S, E, 0.9, 1); } } for (const x of [136, 264]) { lamp(x, 240, 1, now, 1 - ramp(k, 0.5, 0.8)); }
    },
    over({ s, now }) {
      // 一阵阵光横着扫过来，到了门上有记号的房子，就从屋顶上面抬过去；屋里的灯一直亮着
      const a = ramp(s, 0.2, 2.4); sky(1); far(176, 0.8); earth(190, '#231f33'); const lift = (x) => Math.exp(-(((x - 200) / 128) ** 4)); glow(200, 190, 150, 0.4, GOLD); passing(now, 40, 236, 8, lift, a, 130); marked(200, 236, 2.1, { lit: 1, sd: 21 }); for (const [x, y] of [[186, 246], [204, 250], [218, 245]]) folk(x, y - 12, 1, 4);
    },
    leaven({ s, now }) {
      // 拿着灯把屋角、架上、盆里都找一遍：发酵的面团一块一块拿出门去，最后屋里只剩扁平的饼
      room(now, { door: 1, warm: 0.8 }); box(30, 112, 96, 5, '#5a4030', WOOD, 1, 1.1); pot(48, 112, 24); pot(108, 112, 20); dish(120, 212, 48); const lump = (x, y, r) => { if (r < 0.5) return; shape([[x - r, y + r * 0.5], [x - r * 1.1, y - r * 0.8, x, y - r * 0.9], [x + r * 1.1, y - r * 0.8, x + r, y + r * 0.5], [x, y + r * 0.8, x - r, y + r * 0.5]]); g.closePath(); fill('#e4d6b0'); ink('255,248,226', 1, 1.2); for (const [u, v] of [[-0.4, -0.3], [0.2, -0.5], [0.45, 0], [-0.1, 0.1]]) { ell(x + u * r, y + v * r, r * 0.16, r * 0.13); fill('#a08c64'); } };
      const A = [[78, 105, 9], [120, 204, 24], [214, 238, 12], [30, 244, 11]]; let hx = 60, hy = 180; A.forEach(([x, y, r], n) => { const t0 = 0.4 + n * 1.45, u = ramp(s, t0 + 0.4, t0 + 1.7), v = ramp(s, t0 - 0.5, t0 + 0.3), X = lerp(x, 366, u), Y = lerp(y, 214, u) - Math.sin(Math.PI * u) * 22; if (u < 1) lump(X, Y, r * (1 - 0.5 * ramp(u, 0.8, 1))); if (v > 0 && s < t0 + 1.7) { hx = u > 0 ? X - 14 : lerp(hx, x - r - 10, v); hy = u > 0 ? Y - 8 : lerp(hy, y - 6, v); } }); if (s > 6.4) { hx = 262; hy = 196; }
      light(hx, hy, 6.4, LAMP, 1); lamp(hx + 16, hy + 2, 0.72, now, 1); const f = ramp(s, 5.8, 7); fade(f, () => quad([[196, 262], [300, 262], [290, 238], [206, 238]], '#5a4426', STRAW, 1, 1.2)); for (let n = 0; n < 3; n++) bread(222 + n * 27, 248, 13, f, n * 9); folk(330, 236, 1, 5); folk(350, 246, 1, 4);
    },
    week({ s, now }) {
      // 七张饼 = 七天，一天亮一张；月亮从满月一夜一夜缺下去；第一天和第七天，人都聚拢来
      const T = cl((s - 0.4) / 6.4) * 7, d = Math.min(6, Math.floor(T)); night(150); phase(200, 62, 20, lerp(1, 0.5, cl(T / 7)), 1, 1); for (const [x, y] of [[-190, 178], [-110, 182], [470, 180], [560, 178]]) house(x, y, 48, 36, 0.9); quad([[14, 226], [386, 226], [372, 192], [28, 192]], '#5a4426', STRAW, 1, 1.3); for (let n = 0; n < 19; n++) seg(32 + n * 18.6, 192, 20 + n * 20, 226, STRAW, 0.28, 0.8);
      for (let n = 0; n < 7; n++) { const x = 47 + n * 51, on = cl((T - n) * 3); if (on) glow(x, 208, 38, 0.65 * on, GOLD); bread(x, 209, 21, 0.4 + 0.6 * on, n * 13); } const near = Math.max(1 - ramp(T, 0.9, 1.8), ramp(T, 5.6, 6.6)), fx = T < 3.5 ? 47 : 353; for (let n = 0; n < 44; n++) { const hx = -60 + RND[n] * 520, hy = 238 + RND[n + 60] * 26, a = (n * 0.618 % 1) * Math.PI, r = 0.6 + RND[n + 90] * 0.7; folk(lerp(hx, fx + Math.cos(a) * 74 * r, near), lerp(hy, 226 + Math.sin(a) * 34 * r, near), 1, 3.8); }
    },
    elders({ s, now }) {
      // 摩西对着十二位长老说话；说完，他们从右边的羊群里各领一只，往自己家族那边走
      const k = ramp(s, 2.8, 6.4); day(0.35); far(146, 0.7); earth(156, '#33293a', SAND, 0.55); for (const [x, y] of [[-210, 178], [-140, 182], [-70, 178], [470, 180], [550, 178]]) house(x, y, 48, 36, 0.9); palm(60, 178, 50, 0.8); const F = [[250, 190], [292, 184], [336, 192], [378, 186], [270, 212], [316, 214], [362, 212], [404, 208]]; moses(200, 190, 2); say(200, 192, Math.PI * 0.5, now, GOLD, 1 - ramp(s, 2.6, 3.4), 60, 18, 0.9);
      for (let n = 0; n < 12; n++) { const a = Math.PI * (0.06 + (n / 11) * 0.88), x0 = 200 + Math.cos(a) * 108, y0 = 204 + Math.sin(a) * 44, e = n < 6 ? 1 : -1, x1 = 200 + e * (70 + (n % 6) * 46), y1 = 216 + ((n * 5) % 4) * 13, x = lerp(x0, x1, k), y = lerp(y0, y1, k); if (k > 0.02) { const j = ramp(k, 0, 0.5), [fx, fy] = F[n % 8]; lamb(lerp(fx, x - e * 25, j), lerp(fy, y + 12, j), 0.62, k < 1 ? now * 6 : 0, e); } elder(x, y, 1, 5.4); }
      F.forEach(([x, y], n) => { if (k < 0.02) lamb(x, y, 0.62, 0, n % 2 ? 1 : -1); });
    },
    brush({ s, now }) {
      // 近景：牛膝草蘸进盆里，抹过门楣，再抹两边门框
      sky(1); g.fillStyle = '#3a2f3a'; g.fillRect(L - 300, -400, R - L + 600, 1100); for (let n = 0; n < 260; n++) { const x = L + ((n * 61.8) % (R - L)), y = -60 + ((n * 37.3) % 300), w = 6 + (n * 7) % 13; path([[x, y], [x + w * 0.6, y + 2 - (n % 3)], [x + w, y + 0.6]]); ink(MUD, 0.45, 0.9); } g.fillStyle = '#2a2230'; g.fillRect(L - 300, 244, R - L + 600, 400); seg(L, 244, R, 244, SAND, 0.9, 1.4);
      const x0 = 204, x1 = 304, yT = 56; { const q = g.createLinearGradient(0, yT, 0, 244); q.addColorStop(0, '#6a4a34'); q.addColorStop(1, '#d09a58'); box(x0, yT, x1 - x0, 188, q); } glow(254, 170, 120, 0.5, GOLD); folk(238, 206, 1, 6); folk(262, 214, 1, 5); folk(280, 208, 1, 4); box(x0 - 20, yT, 20, 188, '#6a4a30', WOOD, 1, 1.6); box(x1, yT, 20, 188, '#6a4a30', WOOD, 1, 1.6); box(x0 - 30, yT - 22, x1 - x0 + 60, 22, '#7a5634', WOOD, 1, 1.6); for (const e of [x0 - 14, x0 - 7, x1 + 6, x1 + 13]) seg(e, yT + 4, e + 1, 240, '74,48,32', 0.8, 1); for (const v of [yT - 15, yT - 8]) seg(x0 - 28, v, x1 + 28, v + 1, '74,48,32', 0.8, 1);
      const q = cl((s - 2.2) / 1.6, 0, 3); smear(x0 - 26, yT - 11, x1 + 26, yT - 11, 17, cl(q), 5); smear(x1 + 10, yT + 6, x1 + 10, 176, 15, cl(q - 1), 45); smear(x0 - 10, yT + 6, x0 - 10, 176, 15, cl(q - 2), 85);
      dish(92, 226, 48); ell(92, 227, 39, 9); fill(`rgb(${STAIN[1]})`); ink(STAIN[2], 0.9, 1.2); const dip = ramp(s, 0.2, 1), up = ramp(s, 1.3, 2.2); let hx = 92, hy = lerp(120, 172, dip), a = Math.PI / 2; if (up > 0) { const tip = q < 1 ? [lerp(x0 - 26, x1 + 26, q), yT - 11] : q < 2 ? [x1 + 10, lerp(yT + 6, 176, q - 1)] : [x0 - 10, lerp(yT + 6, 176, q - 2)]; a = lerp(Math.PI / 2, q > 2 ? -0.35 : q > 1 ? -2.6 : -1.2, up); const d = 62; hx = lerp(92, tip[0] - Math.cos(a) * d, up); hy = lerp(172, tip[1] - Math.sin(a) * d, up); } hyssop(hx, hy, a, 1.1, dip); light(hx - Math.cos(a) * 22, hy - Math.sin(a) * 22, 8, LAMP, 1);
    },
    shut({ s, now }) {
      // 满月底下：人都进了屋，有记号的门一扇一扇关上，街上空了
      sky(1); moon(200, 44, 1, 0); far(140, 0.8); earth(152, '#231f33'); const H = [[-190, 208, 1], [-62, 204, 0.95], [66, 210, 1.05], [200, 206, 1], [334, 210, 1.05], [466, 206, 1], [596, 210, 1]]; H.forEach(([x, y, k], n) => { const c = ramp(s, 1.6 + (n % 5) * 0.8, 2.6 + (n % 5) * 0.8); glow(x, y - 16, 70, 0.45 * (1 - c * 0.7), GOLD); marked(x, y, k, { lit: 1, sd: n * 9, shut: c }); for (const e of [-34, 26]) glow(x + (e + 4) * k, y - 36 * k, 20, 0.5, GOLD); for (let m = 0; m < 3; m++) { const u = ramp(s, 0.1 + (n % 5) * 0.8 + m * 0.25, 1.3 + (n % 5) * 0.8 + m * 0.25); if (u < 1) folk(lerp(x + 40 - m * 34, x, u), lerp(246 + m * 5, y - 8, u), 1 - ramp(u, 0.8, 1), 4.6); } });
    },
    inside({ s, now }) {
      // 剖开看：右边屋里一家人围着灯；外面一团黑影扑到门口，碰着有记号的门框就停住，翻上屋顶去了
      const a = ramp(s, 0.2, 2.8), b = ramp(s, 3.6, 7); sky(0.9); far(190, 0.7); earth(214, '#1a1828'); cut(196, 112, 190, 102, 1.2); box(187, 146, 9, 68, '#d8a45e', GOLD, 1, 1); box(183, 138, 17, 8, '#7a5634', WOOD, 1, 1.2); smear(191, 210, 191, 150, 9, 1, 30); smear(181, 141, 201, 141, 8, 1, 70); glow(191, 176, 40, 0.6 * a, GOLD); spread(292, 204, 0.9); lamp(292, 194, 0.9, now); for (const [x, y, r] of [[226, 200, 6.4], [248, 188, 6], [336, 188, 6], [358, 200, 5], [310, 182, 4.2], [270, 182, 4.2]]) folk(x, y + Math.sin(now * 1.3 + x) * 0.8, 1, r);
      for (let n = 0; n < 90; n++) { const r = 20 + RND[n] * 24, w = now * 0.9 + n, sx = lerp(-330, 108, a) + (RND[n + 70] - 0.5) * 150, sy = 158 + (RND[n + 140] - 0.5) * 96, u = cl(b * 1.5 - RND[n + 210] * 0.5) * (0.62 + 0.38 * RND[n + 280]), [x0, y0] = curve([Math.min(sx, 176 - r), sy], [130, 20], [250, 40], [470, 62 + RND[n] * 20])(u), x = x0 + Math.sin(w) * 4, y = y0 + Math.cos(w) * 3, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(3,2,8,0.85)'); q.addColorStop(0.6, 'rgba(10,5,14,0.6)'); q.addColorStop(1, 'rgba(60,24,40,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); if (n % 3 === 0) { g.beginPath(); g.ellipse(x, y, r * 1.1, r * 0.5, u * 0.4 - 0.2, w * 0.4, w * 0.4 + 1.3); ink('176,96,112', 0.55, 1.1); } }
    },
    ask({ s, now }) {
      // 将来在那地：葡萄藤、橄榄树、山坡上的房子。小的光问，大的光答；说的那一夜在上面浮出来
      const a = ramp(s, 0.2, 1.6), b = ramp(s, 2.8, 5); sky(0.8); K.dawn(0.3); far(160, 0.9); earth(170, '#2a3a30', REED, 0.6); for (const [x, y, w] of [[-180, 176, 50], [-100, 172, 44], [440, 174, 50], [530, 178, 46]]) { house(x, y, w, 34, 0.9, '#3a3848'); } for (const x of [26, 374]) { path([[x, 214], [x + 3, 196], [x - 2, 178]]); ink('170,140,110', 1, 5); for (const [u, v, r] of [[-16, 172, 16], [14, 170, 17], [0, 158, 17]]) { ell(x + u, v, r, r * 0.72); fill('#3c5a46'); ink('176,210,160', 0.95, 1.1); } for (let n = 0; n < 9; n++) { ell(x - 20 + n * 5, 164 + (n % 3) * 6, 1.8, 2.4); fill('#6a4a80'); } }
      spread(200, 240, 1.15); for (const [x, y, r] of [[130, 226, 7], [272, 226, 7], [106, 248, 4.6], [296, 250, 4.4]]) folk(x, y, 1, r); folk(200, 214, 1, 4.6); K.shout(200, 214, a * (1 - b), 34, LAMP); K.shout(130, 226, b, 40, LAMP); K.shout(272, 226, b, 40, LAMP);
      fade(b, () => { glow(200, 108, 130, 0.5, GOLD); marked(200, 140, 0.95, { sd: 90 }); for (let n = 0; n < 4; n++) { g.beginPath(); for (let q = 0; q <= 24; q++) { const x = 330 - q * 11, y = 118 - Math.exp(-(((x - 200) / 74) ** 4)) * (58 + n * 7) - n * 3; q ? g.lineTo(x, y) : g.moveTo(x, y); } ink(n % 2 ? CORE : GOLD, 0.85 - n * 0.12, 1.5); } });
    },
    bow({ s, now }) {
      // 百姓一片片低下去，再起身散回各家；后面的门上一家一家有了记号
      const k = ramp(s, 0.3, 2), u = ramp(s, 3.2, 6.6); sky(0.8); K.dawn(0.3); far(136, 0.8); earth(146, '#2a2433', SAND, 0.55); const H = [[-170, 184, 0.72], [-76, 182, 0.7], [20, 184, 0.72], [114, 182, 0.7], [208, 184, 0.72], [302, 182, 0.7], [396, 184, 0.72], [500, 182, 0.7], [600, 184, 0.72]]; H.forEach(([x, y, z], n) => marked(x, y, z, { lit: 0.9, sd: n * 11, q: cl(u * 1.6 - ((n * 0.37) % 1) * 0.6) * 3 })); moses(200, 204, 1.7);
      for (let n = 0; n < 80; n++) { const x0 = 200 + (RND[n] - 0.5) * 520, y0 = 222 + RND[n + 90] * 38; if (Math.hypot(x0 - 200, y0 - 206) < 22) continue; const b = ramp(k, RND[n + 170] * 0.4, 0.6 + RND[n + 170] * 0.4) * (1 - ramp(u, 0, 0.25)), [hx, hy] = H[Math.min(8, Math.floor((x0 + 60) / 520 * 7) + 1)], v = ramp(u, 0.2 + RND[n + 250] * 0.3, 1); const x = lerp(x0, hx + (RND[n + 30] - 0.5) * 50, v), y = lerp(y0, hy + 7 + RND[n + 40] * 12, v); folk(x, y + b * 9, 1 - 0.45 * b, 4.2 - 0.9 * b); }
    },
    midnight({ s, now }) {
      // 半夜：一阵光从上面过去，宫里宝座旁的灯灭了，一家家的灯灭了，地牢里的、牛棚里的也灭了；右边有记号的几家还亮着
      const t = (n) => 1 - ramp(s, 1 + n * 0.62, 1.7 + n * 0.62); sky(1); moon(330, 40, 1, 0); far(128, 0.8); earth(140, '#1d1a2c'); passing(now, 20, 116, 20, () => 0, 0.6 * ramp(s, 0, 1.4), 70);
      const win = (x, y, w, h, a) => { box(x, y, w, h, '#0a0d18', SAND, 0.8, 1); if (a > 0.02) { glow(x + w / 2, y + h / 2, 34, 0.6 * a, GOLD); lamp(x + w / 2 - 4, y + h - 5, 0.55, now, a); } else gone(x + w / 2, y + h / 2 + 3, 4); };
      pylon(62, 206, 0.95); box(40, 106, 44, 30, '#0a0d18', GOLD, 1, 1.4); throne(52, 134, 0.3); { const a = t(0); if (a > 0.02) { glow(70, 122, 40, 0.7 * a, GOLD); light(70, 124, 5, RED, a); } else gone(70, 124, 4.4); }
      [[166, 200, 1], [232, 196, 2]].forEach(([x, y, n]) => { home(x, y, 0.62, { lit: t(n), stair: 0 }); if (t(n) < 0.02) gone(x, y - 10, 4); }); for (const [x, n] of [[-250, 2], [-180, 1], [-110, 3]]) house(x, 196, 46, 34, t(n));
      // 地底下的牢：一间石头屋子，上面一个栅口
      box(96, 222, 82, 42, '#12101c', PALE, 0.9, 1.4); for (let n = 0; n < 8; n++) seg(96, 222 + n * 6, 178, 222 + n * 6, PALE, 0.13, 0.7); box(124, 210, 26, 12, '#0a0d18', PALE, 0.9, 1); for (let n = 0; n < 4; n++) seg(128 + n * 6, 210, 128 + n * 6, 222, PALE, 1, 1.6); { const a = t(4); if (a > 0.02) { glow(136, 248, 34, 0.55 * a, GOLD); light(136, 250, 4.6, RED, a); } else gone(136, 250, 4.4); }
      // 牛棚
      for (const x of [206, 292]) seg(x, 262, x, 218, WOOD, 1, 4); quad([[198, 220], [300, 220], [292, 208], [206, 208]], '#5a4a2c', STRAW, 1, 1.2); ox(240, 262, 0.62, 0); { const a = t(5); lamp(278, 238, 0.7, now, a); fade(cl(a, 0.3), () => ox(276, 264, 0.34, 0)); if (a < 0.02) gone(276, 250, 5); }
      for (const [x, y, z, n] of [[352, 206, 0.66, 0], [430, 210, 0.7, 1], [512, 206, 0.66, 2], [600, 210, 0.7, 3]]) { glow(x, y - 12, 50, 0.45, GOLD); marked(x, y, z, { lit: 1, sd: n * 13 }); }
    },
    cry({ s, now }) {
      // 埃及的房子全黑了，红的光从门里出来，哭声从每一家升起来，连成一片
      sky(0.7); far(130, 0.8); earth(142, '#191626'); pylon(200, 180, 0.7); pharaoh(200, 172, 1.05); const H = [[-230, 186], [-160, 192], [-90, 186], [-20, 192], [48, 188], [106, 192], [262, 192], [320, 188], [384, 192], [460, 188], [540, 192], [620, 188], [-120, 238], [-10, 242], [90, 244], [276, 244], [370, 242], [480, 240]]; H.forEach(([x, y], n) => { const k = y > 220 ? 1.25 : 1; house(x - 22 * k, y, 44 * k, 32 * k, 0, '#161a30'); const a = ramp(s, 0.2 + RND[n] * 2, 1.4 + RND[n] * 2); if (a > 0) { foe(x + 16 * k, y + 6, a, 4.4); foe(x + 27 * k, y + 9, a, 3.4); for (let m = 0; m < 4; m++) { const q = (now * 0.24 + m / 4 + RND[n + 40]) % 1, r = 8 + q * 50; g.beginPath(); for (let c = 0; c <= 14; c++) { const t = -Math.PI * (0.2 + c * 0.043); g.lineTo(x + Math.cos(t) * r, y - 28 * k + Math.sin(t) * r + Math.sin(c * 2 + now * 5 + n) * 1.6); } ink(EGY, 0.95 * a * Math.sin(Math.PI * q), 1.6); } } });
    },
    call({ s, now }) {
      // 黑下来的大殿：裹着法老的石头全崩开了；他朝摩西和亚伦喊：出去
      const h = 1 - ramp(s, 0.4, 3); hall(now, { lit: 0.35 }); const [kx, ky] = seated(300, 206, 1.2, 1.2, h, now, 3); for (const [x, y, w, z] of [[214, 238, 26, 18], [246, 250, 22, 15], [330, 246, 30, 20], [366, 236, 20, 14], [306, 256, 18, 12]]) { const a = 1 - h; if (a > 0.1) quad([[x - w / 2, y], [x - w * 0.4, y - z * 0.7 * a], [x, y - z * a], [x + w * 0.4, y - z * 0.7 * a], [x + w / 2, y]], '#5a5668', '206,200,214', 0.95, 1.2); } P.gone(334, 186, 5); const k = ramp(s, 0, 2.2), o = ramp(s, 4.4, 7); moses(lerp(lerp(-40, 122, k), 60, o), 224, 1.9); one(lerp(lerp(-90, 74, k), 14, o), 234, AARON, 7.2, 1, now); K.shout(kx, ky, ramp(s, 2, 3), 170, EGY); for (let n = 0; n < 4; n++) foe(322 + n * 19, 256 + (n % 2) * 6, 1, 4);
    },
    press({ s, now }) {
      // 夜里的街：红的光在后面催，蓝白的光从门里涌出来，全往右边走
      const k = ramp(s, 0, 6); sky(0.9); far(136, 0.8); earth(148, '#1f1b2c'); for (const [x, y, z, n] of [[-200, 194, 0.95, 0], [-80, 190, 0.9, 1], [44, 194, 0.95, 2], [168, 190, 0.9, 3], [292, 194, 0.95, 4], [420, 190, 0.9, 5], [548, 194, 0.95, 6]]) marked(x, y, z, { lit: 0.9, sd: n * 7 }); for (let n = 0; n < 72; n++) { const x0 = -200 + RND[n] * 420, x = x0 + k * (170 + RND[n + 90] * 90), y = 208 + RND[n + 180] * 46; folk(x, y - Math.abs(Math.sin(now * 7 + n)) * 2.4, 1, 4); seg(x - 8, y, x - 17, y, LAMP, 0.4, 1.2); }
      for (let n = 0; n < 9; n++) { const x = -170 + n * 30 + k * 96 + (n % 3) * 16, y = 206 + (n * 17) % 50; foe(x, y, 1, 5.4); K.shout(x, y, 0.9, 26, EGY); }
    },
    dough({ s, now }) {
      // 从侧面看：长长的木揉面盆放在地上，里面是没发起来的面团；一件外衣平平地盖上去，用绳子捆两道，抬着走
      const c = ramp(s, 0.6, 2.8), t = ramp(s, 2.8, 4), m = ramp(s, 4.6, 7.4); sky(0.8); far(150, 0.7); earth(162, '#241f30', SAND, 0.5); marked(-60, 196, 1, { sd: 5 }); marked(400, 196, 1, { sd: 25 });
      const tub = (x, y, z, c, t, lift = 0) => at(x, y - lift, 0, () => { g.scale(z * 0.58, z); // 盆短一点、一人扛一个，不像担架
        if (c < 1) { shape([[-58, -31], [-46, -39, -20, -38], [18, -41, 44, -37], [56, -35, 58, -31]]); g.closePath(); fill('#e4d6b0'); ink('255,248,226', 1, 1.3); }
        quad([[-70, -32], [70, -32], [54, 0], [-54, 0]], '#6b4a35', SAND, 1, 1.6); for (const [u, v, q] of [[-20, 58, 0.5], [-9, 50, 0.35]]) { seg(-v, u, v * 0.4, u + 1, '40,26,20', q, 1.2); seg(v * 0.55, u, v, u, '40,26,20', q, 1.2); } for (const e of [-1, 1]) quad([[e * 69, -31], [e * 82, -29], [e * 80, -23], [e * 65, -23]], '#5a3f38', SAND, 1, 1.3);
        if (c > 0) { const y1 = -34 - 46 * (1 - c), d = 17 * c; fade(cl(c * 3), () => { path([[-76, y1 - 5], [76, y1 - 5], [78, y1 + 3 + d], [52, y1 + d], [22, y1 + 4 + d], [-12, y1 + 1 + d], [-44, y1 + 4 + d], [-78, y1 + d]]); g.closePath(); fill('#5f5c7c'); ink(LAMP, 1, 1.5); seg(-77, y1 + d * 0.72, 77, y1 + d * 0.72 + 1, STRAW, 0.9, 2); for (const u of [-58, -30, 4, 36, 62]) seg(u, y1 - 2, u + 1, y1 + d * 0.6, LAMP, 0.35, 1); }); }
        if (t > 0) fade(t, () => { shape([[-74, -30], [-74, -4, -48, 3], [0, 8, 48, 3], [74, -4, 74, -30], [44, -48, 10, -54], [0, -56, -10, -54], [-44, -48, -74, -30]]); g.closePath(); fill('#5f5c7c'); ink(LAMP, 1, 1.8); for (const u of [-56, -34, -12, 14, 36, 58]) { shape([[u * 0.12, -50], [u * 0.8, -40, u, -6]]); ink(LAMP, 0.45, 1.3); } for (const e of [-1, 1]) { shape([[0, -56], [e * 16, -64, e * 27, -50], [e * 20, -46, e * 4, -50]]); g.closePath(); fill('#73709a'); ink(LAMP, 1, 1.5); } ell(0, -54, 7, 5.4); fill('#73709a'); ink(LAMP, 1, 1.5); }); // 衣角在上头打一个结
      });
      for (const [d, y, z, n] of [[-140, 206, 0.46, 0.2], [146, 204, 0.46, 0.5], [-152, 258, 0.5, 0.35], [158, 260, 0.5, 0]]) { const x = 200 + d + m * 44, h = m > 0 ? 10 * ramp(m, 0, 0.1) + Math.abs(Math.sin(now * 5 + d)) * 1.6 * m : 0; tub(x, y, z, ramp(s, 1 + n * 2, 3 + n * 2), ramp(s, 3 + n, 4 + n), h); folk(x - 38, y - 8 - h, 1, 5); }
      const X = 190 + m * 40, h = m > 0 ? 16 * ramp(m, 0, 0.12) + Math.abs(Math.sin(now * 5)) * 2 * m : 0; tub(X, 240, 1, c, t, h); folk(X - lerp(84, 66, ramp(s, 4, 4.8)), lerp(236, 224, ramp(s, 4, 4.8)) - h, 1, 8); if (m > 0) prints((q) => [lerp(96, X - 96, q), 256], m, LAMP, 1.2, 0.12);
    },
    gifts({ s, now }) {
      // 门口：红的光把银碗、金杯、镯子、叠好的布一件件递过来，蓝白的光收进筐里
      const I = [(x, y) => { ell(x, y - 6, 14, 4); fill('#525c7c'); shape([[x - 14, y - 6], [x - 12, y + 6, x, y + 7], [x + 12, y + 6, x + 14, y - 6]]); g.closePath(); fill('#8f9cc0'); ink('236,242,255', 1, 1.3); }, (x, y) => { shape([[x - 10, y - 13], [x - 6, y + 8], [x + 6, y + 8], [x + 10, y - 13]]); g.closePath(); fill('#a87e34'); ink('255,226,158', 1, 1.3); ell(x, y - 13, 10, 2.6); fill('#5a4018'); ink('255,226,158', 1, 1.1); for (const v of [-6, -3]) seg(x - 8, y + v, x + 8, y + v, '255,226,158', 0.8, 1); }, (x, y) => { ell(x, y, 11, 8); ink('255,226,158', 1, 4); ell(x, y, 11, 8); ink('168,126,52', 1, 1.4); }, (x, y) => { for (let n = 0; n < 3; n++) { g.beginPath(); g.roundRect(x - 16, y - 8 + n * 6, 32, 6, 3); fill(['#7a4a6a', '#94603e', '#4c6a88'][n]); ink('240,226,206', 1, 1); } }];
      night(140); home(70, 206, 1.4, { lit: 0.5, stair: -1 }); home(334, 206, 1.35, { lit: 0.9, stair: 0 }); marks(334, 206, 1.35, 3, 44); home(-120, 200, 1.1, { lit: 0.4, stair: 0 }); home(520, 200, 1.1, { lit: 0.8, stair: 0 }); for (const [x, y] of [[76, 226], [108, 238], [56, 246]]) foe(x, y, 1, 6.4); for (const [x, y] of [[284, 224], [306, 240], [350, 236]]) folk(x, y, 1, 6.4); P.basket(262, 256, 2, '#8a6a34'); P.basket(330, 262, 1.7, '#8a6a34');
      for (let n = 0; n < 7; n++) { const u = ramp(s, 0.2 + n * 0.8, 1.9 + n * 0.8), e = n % 2, tx = e ? 330 : 262, ty = e ? 236 : 226; if (u <= 0) continue; I[n % 4](lerp(112, tx + ((n % 3) - 1) * 13, u), lerp(222, ty - Math.floor(n / 4) * 9, u) - Math.sin(Math.PI * u) * 30); }
    },
    depart({ s, now }) {
      // 天快亮：长长的队伍从兰塞城里出来，绕过田地，往右边（东）去，一直走到眼前
      const k = ramp(s, 0, 7); sky(0.7); K.dawn(0.5); glow(440, 140, 220, 0.4, GOLD); far(128, 0.8); earth(138, '#2a2836', SAND, 0.5); pylon(56, 164, 0.62); for (const [x, y] of [[-90, 160], [-30, 164], [112, 160], [150, 164], [-160, 164]]) house(x, y, 34, 24, 0.4); palm(210, 158, 34, 0.8); palm(-200, 164, 40, 0.8); const Q = curve([56, 164], [150, 214], [390, 146], [300, 210]), Q2 = curve([300, 210], [230, 256], [300, 268], [356, 246]), W = (t) => (t < 0.5 ? Q(t * 2) : Q2(t * 2 - 1));
      for (let n = 0; n < 330; n++) { const t = (n / 330) * k * 1.0, [x, y] = W(t), z = 0.5 + t * 0.9; folk(x + (RND[n] - 0.5) * 26 * z, y + (RND[n + 340] - 0.5) * 16 * z - Math.abs(Math.sin(now * 4 + n)) * z, 1, 1.5 + 2 * t); } const [mx, my] = W(k); moses(mx + 6, my - 4, 0.9 + k * 0.7);
    },
    mixed({ s, now }) {
      // 队伍里不只是以色列人：青的、紫的、橙的、绿的光从旁边走进来；羊群、牛群、驴一起走
      const k = ramp(s, 0.2, 5.4), t = s < 7 ? now * 5 : 0; day(0.45); desert(140, { n: 12 }); const C = [JETHRO, '196,176,236', '244,176,120', '176,226,160', '240,150,150']; for (let n = 0; n < 56; n++) folk(-60 + RND[n] * 520 + k * 20, 186 + RND[n + 60] * 30, 1, 4); for (let n = 0; n < 34; n++) { const e = n % 2 ? 1 : 0, x1 = -20 + RND[n + 130] * 440, u = ramp(s, RND[n + 170] * 2, 2.6 + RND[n + 170] * 2.6); one(lerp(x1 - 110, x1 + 20, u), lerp(e ? 288 : 150, 190 + RND[n + 200] * 34, u), C[n % 5], 4.6, u, now); }
      const X = -30 + k * 40; ox(X + 60, 252, 0.78, t); ox(X + 190, 256, 0.82, t + 2); donkey(X + 330, 250, 0.72, t, 1, 1); ox(X - 110, 254, 0.8, t + 1); donkey(X + 500, 252, 0.72, t + 1); for (const [x, y] of [[118, 262], [250, 264], [286, 256], [384, 262], [10, 262], [-30, 258], [440, 260]]) lamb(X + x, y, 0.62, t + x);
    },
    bake({ s, now }) {
      // 路边：扁石头架在火上，一块块生面团压平，烤成薄饼，不等它发起来
      const k = ramp(s, 0.4, 6); day(0.55); desert(136, { n: 0 }); for (const [x, y] of [[-190, 178], [-90, 172], [40, 172], [150, 168], [330, 174], [440, 178], [560, 174]]) longTent(x, y, 0.62, 0.5); const N = [[108, 226, 1.25, 0], [262, 222, 1.15, 1]]; for (const [x, y, z, n] of N) { fire(x, y + 22 * z, 1.2 * z, now); for (const e of [-1, 1]) rock(x + e * 50 * z, y + 28 * z, 26 * z, 26 * z, '#3a3850'); const slab = (d) => { shape([[x - 64 * z, y + d], [x - 58 * z, y - 9 * z + d], [x - 22 * z, y - 12 * z + d], [x + 20 * z, y - 10 * z + d], [x + 55 * z, y - 11 * z + d], [x + 65 * z, y - 1 * z + d], [x + 50 * z, y + 8 * z + d], [x + 8 * z, y + 11 * z + d], [x - 34 * z, y + 9 * z + d]]); g.closePath(); }; slab(7 * z); fill('#35334a'); ink(PALE, 0.8, 1); slab(0); fill('#57556c'); ink(PALE, 1, 1.4); for (let m = 0; m < 9; m++) seg(x + (RND[m + 90] - 0.5) * 100 * z, y + (RND[m + 99] - 0.5) * 12 * z, x + (RND[m + 90] - 0.5) * 100 * z + 5, y + (RND[m + 99] - 0.5) * 12 * z + 1, PALE, 0.5, 0.8); for (let m = 0; m < 3; m++) { const t = ramp(s, 0.4 + m * 1.2 + n * 0.6, 2.6 + m * 1.2 + n * 0.6), X = x + (m - 1) * 36 * z, r = lerp(8, 16, t) * z; if (t < 0.5) { ell(X, y - 4 * z + t * 6, r, lerp(8, 4, t * 2) * z); fill('#e4d6b0'); ink('255,248,226', 1, 1.2); } else bread(X, y - z, r, 1, m * 7 + n * 3); } }
      quad([[330, 262], [400, 262], [392, 246], [338, 246]], '#5a4426', STRAW, 1, 1.2); for (let n = 0; n < 5; n++) { const a = ramp(k, 0.3 + n * 0.12, 0.42 + n * 0.12); bread(364, 252 - n * 5 - (1 - a) * 14, 20, a, n * 5); } for (const [x, y] of [[30, 214], [186, 200], [186, 246], [344, 214], [366, 226], [16, 244]]) folk(x, y, 1, 6);
    },
    years({ s, now }) {
      // 四百三十颗石子铺成一条路，一颗一年：从雅各一家带着几头驴进来，到后来出城的一大群人
      const k = ramp(s, 0.4, 6.4), W = (t) => { const a = t * Math.PI * 3.5; return [200 + Math.cos(a) * -lerp(150, 158, t) + 0, lerp(116, 236, t) + Math.sin(a * 2) * 4]; }; sky(0.9); far(84, 0.8); earth(94, '#2c2536', SAND, 0.5); const N = 430, at0 = (n) => { const row = Math.floor(n / 72), c = n % 72, u = row % 2 ? 1 - c / 71 : c / 71; return [32 + u * 336 + (RND[n] - 0.5) * 2.4, 122 + row * 20 + (RND[n + 440] - 0.5) * 3 + (c > 66 ? (c - 66) * 3.4 : 0)]; };
      for (let n = 0; n < N; n++) { const [x, y] = at0(n), on = n < k * N; ell(x, y, 2.5, 1.8, RND[n] * 2); fill(on ? `rgba(${n === N - 1 ? CORE : GOLD},0.95)` : 'rgba(120,120,150,0.4)'); if (n === N - 1 && k >= 1) glow(x, y, 34, 0.8, GOLD); }
      donkey(-14, 112, 0.36, 0, 1, 1); one(12, 106, '248,184,104', 4.6, 1, now); for (let n = 0; n < 5; n++) folk(-36 - n * 9, 104 + (n % 2) * 6, 1, 2.8); const m = Math.min(N - 1, Math.floor(k * N)), [px, py] = at0(m); if (k < 1) light(px, py - 6, 3.4, LAMP, 1); for (let n = 0; n < 120; n++) { const a = ramp(k * 1.1 - RND[n + 60] * 0.8, 0.1, 0.24); folk(-40 + ((n * 0.618) % 1) * 480, 244 + RND[n + 700] * 20, a, 3.2); }
    },
    watch({ s, now }) {
      // 满月的夜，高处的光守着往外走的人；右边是后来一代一代的房子，这一夜也都醒着点灯
      const a = ramp(s, 0.2, 2.6); sky(1); moon(330, 36, 1, 0); far(142, 0.9); earth(152, '#231f33'); P.cloud(92, 56, 84, 30, now, 0.85 * a, 1, 34, 0); glow(86, 210, 150, 0.35 * a, CORE); for (let n = 0; n < 54; n++) folk(-60 + RND[n] * 240 + ramp(s, 0, 7) * 18, 200 + RND[n + 60] * 54, 1, 3.8); moses(170, 214, 1.5); const H = [[238, 176, 0.42], [284, 186, 0.52], [336, 200, 0.64], [398, 220, 0.82], [480, 214, 0.76], [560, 222, 0.84], [270, 224, 0.62], [328, 248, 0.8]]; H.forEach(([x, y, z], n) => { const u = ramp(s, 2.2 + n * 0.45, 3 + n * 0.45); glow(x, y - 14 * z, 80 * z, 0.55 * u, GOLD); home(x, y, z, { lit: 0.05 + 0.95 * u, stair: 0 }); for (let m = 0; m < 3; m++) folk(x + (m - 1) * 15 * z, y + 7 * z, 0.3 + 0.7 * u, 5 * z); });
    },
    who({ s, now }) {
      // 门槛前：一家人在屋里围着席子；外面几种颜色的光停住了，其中一点先到火石旁边（割礼用的石刀），再进门坐下
      const k = ramp(s, 1.2, 3), j = ramp(s, 3.6, 6); sky(1); far(176, 0.7); earth(214, '#231f33'); cut(176, 104, 206, 110, 1.2); box(167, 142, 9, 72, '#d8a45e', GOLD, 1, 1); box(163, 134, 17, 8, '#7a5634', WOOD, 1, 1.2); spread(290, 202, 1); lamp(290, 190, 0.8, now); for (const [x, y, r] of [[222, 194, 6.4], [246, 182, 6], [338, 182, 6], [362, 196, 5.4]]) folk(x, y, 1, r); for (const [x, y, c] of [[28, 222, JETHRO], [56, 240, '196,176,236'], [12, 250, '244,176,120'], [-40, 232, JETHRO]]) one(x, y, c, 6, 1, now);
      shape([[88, 230], [106, 217, 130, 218], [152, 219], [154, 229], [128, 235, 88, 230]]); g.closePath(); fill('#a4a6be'); ink(LAMP, 1, 1.5); for (let n = 0; n < 7; n++) path([[102 + n * 7, 219 - Math.sin(n / 2) * 2], [106 + n * 7, 224], [101 + n * 7, 229]]), ink('70,72,100', 0.9, 1.1); glow(122, 226, 44, 0.7 * k * (1 - j * 0.6), GOLD); const x = j > 0 ? lerp(122, 312, j) : lerp(84, 122, k), y = j > 0 ? lerp(210, 180, j) : lerp(228, 210, k); if (j > 0) prints((t) => [lerp(122, x, t), 216 - 8 * t], j, '176,226,160', 1, 0.09); one(x, y, '176,226,160', 6.6, 1, now);
    },
    bone({ s, now }) {
      // 近看盘子：肉吃完了，骨头整根整根排着，一根也没断；门关着
      const k = ramp(s, 0.4, 4.6); room(now, { door: 1, warm: 1 }); box(318, 92, 44, 116, '#4a3426', WOOD, 1, 1.6); for (let n = 1; n < 4; n++) seg(318 + n * 11, 94, 318 + n * 11, 207, WOOD, 0.6, 1); seg(320, 150, 360, 150, WOOD, 1, 5); lamp(64, 196, 1.3, now); dish(200, 214, 112); const B = [[-52, -4, 0.1, 1], [2, -9, -0.06, 1.12], [54, -3, 0.12, 0.95], [-20, 9, -0.05, 0.9], [36, 10, 0.05, 0.86]]; B.forEach(([x, y, r, z], n) => at(200 + x, 214 + y, r, () => { g.scale(z, z * 0.9); shape([[-30, -3], [0, -1.5, 30, -3], [33, -9, 38, -6], [42, -2, 38, 0], [42, 3, 37, 6], [32, 8, 30, 3], [0, 2, -30, 3], [-33, 8, -38, 6], [-42, 3, -38, 0], [-42, -3, -37, -6], [-32, -9, -30, -3]]); g.closePath(); fill('#e8dfc8'); ink('255,250,236', 1, 1.3); seg(-20, 1, 16, 1, '160,146,120', 0.8, 1); const m = 1 - ramp(k, n * 0.14, 0.4 + n * 0.14); if (m > 0.02) { ell(-4, -3, 27 * m, 12 * m); fill('#8a4c2e'); ink('255,196,140', 1, 1.2); } }));
      for (const [x, y, r] of [[92, 178, 7], [138, 166, 7.4], [200, 160, 6.4], [260, 168, 7], [296, 188, 5.4], [70, 236, 6]]) folk(x, y + Math.sin(now * 1.5 + x), 1, r);
    },
    same({ s, now }) {
      // 一张长席，两边坐着蓝白的光和别的颜色的光；同一样的金光一圈一圈罩到每一个身上
      const k = ramp(s, 0.6, 6); room(now, { door: 0, warm: 1 }); quad([[28, 236], [372, 236], [350, 192], [50, 192]], '#5a4426', STRAW, 1, 1.3); for (let n = 0; n < 18; n++) seg(56 + n * 17, 192, 36 + n * 19.4, 236, STRAW, 0.28, 0.8); for (let n = 0; n < 5; n++) bread(76 + n * 62, 214, 19, 1, n * 9); dish(200, 206, 26); herbs(200, 206, 0.7); const C = [LAMP, JETHRO, LAMP, '196,176,236', LAMP, '244,176,120', LAMP, '176,226,160']; for (let r = 0; r < 2; r++) for (let n = 0; n < 8; n++) { const x = (r ? 26 : 52) + n * (r ? 49.6 : 42), y = r ? 254 : 178, a = ramp(k, (n / 8) * 0.8, (n / 8) * 0.8 + 0.2); one(x, y, C[(n + r) % 8], 6.6, 1, now); ring(x, y, 12, GOLD, a, 1.7); glow(x, y, 26, 0.4 * a, GOLD); } lamp(120, 118, 1.2, now); lamp(280, 118, 1.2, now); box(96, 124, 60, 5, '#5a4030', WOOD, 1, 1.1); box(256, 124, 60, 5, '#5a4030', WOOD, 1, 1.1);
    },
    ranks({ s, now }) {
      // 日出，一队一队排得整齐，跟着前面那团光走出埃及
      const k = ramp(s, 0, 7); day(0.75); sun(338, lerp(128, 92, k), 15, now); desert(142, { n: 8 }); pylon(-70, 176, 0.72); P.pyramid(-240, 170, 0.6); glow(372, 176, 150, 0.6, CORE); for (let b = 0; b < 7; b++) for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const x = -250 + b * 88 + c * 11 + r * 5 + k * 62, y = 200 + r * 14 + (RND[b * 24 + r * 6 + c] - 0.5) * 2; if (x > 322) continue; folk(x, y - Math.abs(Math.sin(now * 4 + b + c * 0.2)) * 2, 1, 3.5); } for (let b = 0; b < 7; b++) { const x = -250 + b * 88 + 72 + k * 62; if (x < 322) elder(x, 222, 1, 4.6); } moses(338, 212, 1.7); one(368, 220, AARON, 6.4, 1, now);
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
