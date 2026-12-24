// 《马太福音》第 18 章故事版的画面：站在中间的小孩子、大磨石、一百只羊丢一只、弟兄得罪了你、一万他连得与一百个银币。
// 光的说法照第 16 章：耶稣 金，彼得 橙，十二个人 稍大的蓝白，小孩子 小一点的暖白，王 紫加窄金额带。
// 这一章里：得罪人的弟兄 淡青绿，来劝他的人 蓝白；牧人 橙（照路加第 15 章）；欠一万他连得的仆人 黄绿，欠一百个银币的同伴 蓝白，仆人的妻子 粉。
// 砍手、剜眼只画灯和路口；掌刑的人只画成往下的石阶和关上的门。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { CHILD, FOE, GRAIN, HOLY, KING, PETER, PINK, RND, STONE, WOOD, b, matt } from './matthew-16.js';
import { LIME } from './mark-9.js';

const BRO = '150,214,190';

export const BEATS = [
  b('到底谁最大', 'great', 7), b('让他站在他们中间', 'middle', 7), b('变得像小孩子一样', 'turn', 8), b('谁把自己放低', 'low', 7), b('接待一个像这样的小孩子', 'welcome', 7.5),
  b('拴一块大磨石', 'mill', 8), b('有种种使人跌倒的事', 'woe', 7.5), b('把它砍下来扔掉', 'fork', 8), b('只有一只眼进入生命', 'lamps', 7.5),
  b('他们的天使在天上', 'angels', 7), b('其中一只走迷了路', 'stray', 8), b('去找那只迷路的', 'search', 8), b('他为这一只高兴', 'found', 7.5), b('这些小人物中有一个失丧', 'perish', 7.5),
  b('只有你和他两个人的时候', 'alone', 8), b('另外带一两个人一起去', 'witness', 7), b('聚成的群体', 'church', 7.5), b('凡你们在地上捆绑的', 'bind', 8), b('同心合意地求什么事', 'agree', 7), b('有两三个人奉我的名', 'three', 7.5),
  b('我该饶恕他多少次呢', 'seven', 7), b('而是到七十七次', 'many', 8), b('要和他的仆人算账', 'king', 7), b('这人欠王一万他连得', 'debt', 8), b('都卖掉来还债', 'sell', 7.5), b('我都会还给你的', 'beg', 6.5), b('并且免了他的债', 'forgive', 8),
  b('掐着他的喉咙', 'seize', 7.5), b('我会还给你的', 'plead', 6.5), b('把同伴关进监牢', 'prison', 7.5), b('把这一切都告诉了他们的主人', 'tell', 7.5), b('像我怜悯你一样', 'compare', 8), b('把他交给掌刑的人', 'down', 7.5), b('从心里饶恕自己的弟兄', 'heart', 8),
];
const START = Object.fromEntries(BEATS.map((x) => [x.set, {}]));
/** 九十九只羊站的地方（右边留一条空给走丢的那只） */
const FLOCK = (() => { const r = seeded(99), out = []; for (let gap = 1; out.length < 99; gap *= 0.9985) { const a = r() * TAU, q = Math.sqrt(r()), x = 110 + Math.cos(a) * q * 150, y = 212 + Math.sin(a) * q * 40; if (!out.some((o) => Math.hypot((o[0] - x) / 21, (o[1] - y) / 11) < gap)) out.push([x, y, r() < 0.45 ? -1 : 1]); } return out.sort((a, c) => a[1] - c[1]); })();

const sets = (K) => {
  const { g, at, ell, fill, hills, ink, light, path, seg, sky } = K;
  const { angel, box, curve, day, fade, far, flame, ground, haze, him, house, jar, jesus, kdoor, king, lamb, lamp, land, look, mass, one, prints, quad, rays, road, room, sack, say, scroll, shape, sheaf, stone, throne, tufts, village, wavesAt } = matt(K);
  const child = (x, y, r = 5, a = 1) => one(x, y, CHILD, r, a);
  /** 十二个人围坐一圈，8 号是彼得 */
  const RING = Array.from({ length: 12 }, (_, n) => { const a = (n / 12) * TAU + 0.26; return [200 + Math.cos(a) * 128, 200 + Math.sin(a) * 42, n === 8 ? PETER : LAMP]; });
  /** 大磨石：厚的圆石盘，中间一个穿绳的孔 */
  const mill = (x, y, k, rot = 0) => at(x, y, rot, () => { g.scale(k, k); ell(0, 12, 44, 20); fill('#3a4260'); ink(STONE, 1, 1.6); g.fillStyle = '#3a4260'; g.fillRect(-44, 0, 88, 12); seg(-44, 0, -44, 12, STONE, 1, 1.6); seg(44, 0, 44, 12, STONE, 1, 1.6); ell(0, 0, 44, 20); fill('#66708e'); ink(PALE, 1, 1.8); for (let n = 0; n < 14; n++) { const a = (n / 14) * TAU; seg(Math.cos(a) * 15, Math.sin(a) * 7, Math.cos(a + 0.22) * 40, Math.sin(a + 0.22) * 18, '40,48,76', 0.8, 1.4); } ell(0, 0, 10, 4.8); fill('#10142a'); ink(PALE, 1, 1.4); });
  /** 旧绳子 */
  const cord = (pts, w = 3) => { const q = () => { g.beginPath(); g.moveTo(...pts[0]); for (let n = 1; n < pts.length; n += 2) g.quadraticCurveTo(...pts[n], ...pts[n + 1]); }; q(); ink('110,76,50', 1, w + 1.6); q(); ink('226,190,130', 1, w); };
  /** 地上一道裂缝，w 是宽窄 */
  const crack = (x, w) => { if (w < 0.02) return; const Y = [160, 178, 196, 216, 238, 264, 300, 380], J = [0, 7, -4, 8, -6, 5, -3, 0], a = Y.map((y, n) => [x + J[n] - w * (5 + n * 2.6), y]), c = Y.map((y, n) => [x + J[n] * 0.7 + w * (5 + n * 2.6), y]).reverse(); path([...a, ...c]); g.closePath(); fill('#060812'); ink(STONE, 0.9, 1.3); };
  /** 钱袋堆成的山：n 袋 */
  const heap = (x, y, k, n, a = 1) => fade(a, () => { let m = 0; for (let r = 0; r < 7 && m < n; r++) for (let c = 0; c < 8 - r && m < n; c++, m++) sack(x + (c - (7 - r) / 2) * 25 * k, y - r * 20 * k, 0.92 * k); for (let c = 0; c < Math.min(22, n); c++) { const [u, v] = RND[c + 30]; ell(x + (u - 0.5) * 190 * k, y + 5 + v * 11, 5, 2.8); fill('#b6c2de'); ink('244,248,255', 1, 1); } });
  /** 王坐着算账的厅 */
  const court = (now) => { room(now, { FY: 196 }); haze(310, 110, 120, 90, 0.8, KING); throne(310, 176, 0.95); king(310, 118, 8.4, 1, now); };
  /** 石头牢房：门开多少 */
  const cell = (x, y, k, open) => at(x, y, 0, () => { g.scale(k, k); box(-62, -96, 124, 98, '#2b3454', STONE, 1, 1.8); for (let r = 0; r < 6; r++) { seg(-62, -80 + r * 16, 62, -80 + r * 16, STONE, 0.4, 0.9); for (let c = 0; c < 5; c++) seg(-50 + c * 26 + (r % 2) * 12, -96 + r * 16, -50 + c * 26 + (r % 2) * 12, -80 + r * 16, STONE, 0.35, 0.9); } box(-27, -68, 54, 70, '#070914', STONE, 1, 1.6); quad([[-27, -68], [lerp(27, -8, open), -68 + open * 6], [lerp(27, -8, open), 2 + open * 6], [-27, 2]], '#4a3426', WOOD, 1, 1.6); if (open < 0.3) { box(-33, -36, 66, 8, '#7a5a30', WOOD, 1, 1.3); } });

  return {
    great({ s, now }) {
      room(now, { FY: 188, door: 330, open: 0.3 }); lamp(64, 122, now, 1, 1.1); jesus(200, 194, now, 9); const i = Math.floor(s / 0.9), q = (s % 0.9) / 0.9, order = [3, 8, 5, 1, 10, 6, 2, 4]; RING.forEach(([x, y, c], n) => { const me = order.indexOf(n), up = me < 0 ? 0 : me === i ? ramp(q, 0, 0.8) : me < i ? 1 : 0; one(x, y + 12 - up * 5, c, 5.2 + up * (2 + Math.max(0, me) * 0.75)); }); [3, 8].forEach((n) => say(RING[n][0], RING[n][1] + 10, n === 3 ? -1.2 : 0.8, now, RING[n][2], 1, 34, 11, 0.4)); // 一个比一个撑得大
    },
    middle({ s, now }) {
      room(now, { FY: 188, door: 330, open: 1 }); lamp(64, 122, now, 1, 1.1); RING.forEach(([x, y, c], n) => one(x + (n === 0 || n === 11 ? (n ? -8 : 0) : 0), y + 12, c, 5.6)); jesus(168, 206, now, 9); const t = ramp(s, 1, 5), P = curve([330, 186], [282, 200], [262, 214], [206, 214]), [x, y] = P(t); prints((q) => P(q).map((v, n) => v + n * 9), t, CHILD, 0.8, 0.09); haze(206, 210, 80 * ramp(s, 4.4, 6) + 1, 56 * ramp(s, 4.4, 6) + 1, ramp(s, 4.4, 6), CHILD); child(x, y, 5); // 从门口进来，走到圈子中间
    },
    turn({ s, now }) {
      land(0.4, 146, now); haze(300, 170, 110, 90, 1); kdoor(306, 208, 0.62, 0.9, now); const c = ramp(s, 0, 1.8); child(lerp(230, 306, c), lerp(222, 196, c), 4.8, 1 - ramp(s, 1.7, 2.3)); [[172, 218], [120, 226], [68, 220]].forEach(([x0, y0], n) => { const a = 2.4 + n * 1.1, k = ramp(s, a, a + 1.2), t = ramp(s, a + 1.2, a + 2.8), bump = Math.max(0, Math.sin((s - n * 0.3) * 4)) * (1 - k) * 7 * (s > 0.8 ? 1 : 0); one(lerp(x0 + bump, 302 - n * 11, t), lerp(y0, 202 + n * 7, t), k > 0.5 ? CHILD : n ? LAMP : PETER, lerp(13 - n, 4.8, k)); }); // 撑得大的挤不进；变小了，跟着孩子进去
    },
    low({ s, now }) {
      land(0.35, 140, now); for (let n = 0; n < 4; n++) box(L, 150 + n * 25, 172 - L + n * 26, 26, ['#3c4668', '#36405f', '#303956', '#2b334d'][n], STONE, 0.9, 1.3); for (let n = 0; n < 5; n++) him(30 + n * 22, 140, 5.6); child(318, 248, 5.4); const u = ramp(s, 0.6, 5.4), x = lerp(150, 290, u), e = (x - 170) / 26, i = Math.max(0, Math.min(4, Math.floor(e))), y = 140 + i * 25 - (e > 0 && e < 4.4 ? Math.sin((e - Math.floor(e)) * Math.PI) * 6 : 0), v = ramp(s, 4.8, 6.6); haze(x, y, 150 * v + 1, 110 * v + 1, v); rays(303, 240, 26, 40, GOLD, v, 20, 1.5); one(x, y, PETER, lerp(8, 6, u)); // 从高处一直走下来，站到孩子旁边，那里最亮
    },
    welcome({ s, now }) {
      sky(1); far(150, 0.6); ground(156, '#17203a'); village(-60, 186, 0.6, 0.6, now); const o = ramp(s, 1.4, 2.8), t = ramp(s, 2.6, 5), v = ramp(s, 4.8, 6.8); box(176, 112, 190, 118, '#2a3658', PALE, 1, 1.8); box(170, 104, 202, 10, '#33416a', PALE, 1, 1.5); g.save(); g.beginPath(); g.rect(184, 122, 174, 106); g.clip(); g.fillStyle = `rgba(150,108,56,${0.25 + 0.3 * v})`; g.fillRect(184, 122, 174, 106); g.restore(); lamp(338, 150, now); quad([[176, 160], [176 - o * 34, 166], [176 - o * 34, 240], [176, 230]], '#5a4030', WOOD, 1, 1.4); one(lerp(210, 232, t), 206, LAMP, 7); const x = lerp(64, 278, t); child(x, 210, 5); prints((q) => [lerp(30, x - 6, q), 226], 1, CHILD, 0.7, 0.05); jesus(278, 172, now, 9.6, v); haze(278, 190, 110 * v + 1, 80 * v + 1, v); // 开门接进来的是孩子，屋里亮起来的是金光
    },
    mill({ s, now }) {
      sky(1); hills(96, L, R, 0.5); g.fillStyle = '#17386a'; g.fillRect(L, 100, R - L, 700); { const q = g.createLinearGradient(0, 110, 0, 290); q.addColorStop(0, 'rgba(4,8,22,0)'); q.addColorStop(1, 'rgba(3,6,16,0.95)'); g.fillStyle = q; g.fillRect(L, 100, R - L, 700); } wavesAt(104, 150, now, LAMP, 0.4); const t = ramp(s, 1.4, 7), y = lerp(66, 226, t), r = Math.sin(s * 1.1) * 0.14; mill(200, y, lerp(1.35, 1.1, t), r); cord([[200, y], [176, y - 34, 214, y - 50], [250, y - 60, 236, y - 34], [220, y - 20, 196, y - 40], [170, y - 62, 150 + Math.sin(now) * 6, y - 40]], 4); if (y > 96) for (let n = 0; n < 16; n++) { const [u, v] = RND[n + 30], q = (now * 0.3 + v) % 1; ell(200 + (u - 0.5) * 80, lerp(y - 14, 108, q), 1.6 + u * 2.4, 1.6 + u * 2.4); ink('200,226,255', 0.8 * Math.sin(q * Math.PI), 1); } const w = ramp(s, 2.4, 5); if (w > 0 && w < 1) for (const e of [0, 0.4]) { ell(200, 104, 40 + (w + e) * 110, 4 + (w + e) * 7); ink(LAMP, 1 - w, 1.5); } // 只画绳子和石头
    },
    woe({ s, now }) {
      land(0.25, 140, now, '#1d2038'); road((t) => [lerp(L, R, t), 214], 50, 50); const X = [120, 210, 300], rx = lerp(60, 350, ramp(s, 0, 3.4)); X.forEach((x, n) => { if (rx > x) { stone(x - 9, 226, 1.7, n); stone(x + 9, 228, 1.5, n + 3); stone(x, 216, 1.4, n + 6); } }); one(rx, 196, FOE, 7); [0, 1, 2].forEach((n) => { const stop = X[2 - n] - 22, x = Math.min(stop, lerp(-30 - n * 40, 330 - n * 60, ramp(s, 1.2, 6))), k = ramp(s, 3.6 + n * 0.5, 4.8 + n * 0.5); child(x, lerp(208, 240, k), lerp(5.6, 5, k), lerp(1, 0.6, k)); if (k > 0 && k < 1) for (let m = 0; m < 5; m++) seg(x + 8 + m * 3, 224 - m * 5, x + 13 + m * 5, 220 - m * 6, CHILD, 1 - k, 1.4); }); // 有人在路上放石头，小光一个个绊倒
    },
    fork({ s, now }) {
      sky(1); far(140, 0.5); ground(146, '#171d38'); const A = curve([170, 300], [180, 250], [120, 220], [40, 190]), B = curve([170, 300], [180, 250], [262, 220], [336, 180]), M = (t) => [170 + t * 4, lerp(330, 250, t)]; road(M, 34, 30); road(A, 30, 16); road(B, 26, 9); for (let n = 0; n < 5; n++) flame(8 + n * 16, 200, 44 + ((n * 3) % 4) * 9, now, 1, n); haze(40, 180, 110, 80, 0.7, '255,120,70'); haze(340, 158, 90, 76, 1.2); rays(340, 166, 12, 30, GOLD, 1, 18, 1.5); light(340, 166, 8, '255,244,206', 1); // 两盏灯，一盏老往火那边扯；放下它，只带一盏走亮的那条路
      const p = ramp(s, 0, 2.4), d = ramp(s, 3, 3.8), t = ramp(s, 4, 7.4), a = A(0.3 + 0.3 * p), z = B(0.3 + 0.62 * t), x0 = lerp(172, a[0], p), y0 = lerp(238, a[1], p), u = ramp(s, 3.6, 4.6), x = lerp(x0, z[0], u), y = lerp(y0, z[1], u); const lx = lerp(x0 - 26, 74, d), ly = lerp(y0 + 8, 222, d); lamp(lx, ly, now, 1 - d, 1.1); if (d < 1) seg(x - 8, y, lx + 10, ly, FOE, 0.9 * (1 - d), 2); if (d >= 1) for (let n = 0; n < 3; n++) { const q = (now * 0.2 + n / 3) % 1; ell(lx + 10 + Math.sin(q * 6) * 4, ly - 6 - q * 30, 2 + q * 3, 2 + q * 2); fill(`rgba(170,176,196,${0.5 * (1 - q)})`); } one(x, y - 6, LAMP, lerp(7, 5.4, t)); lamp(x + 20 - t * 6, y + 2, now, 1, lerp(1, 0.7, t));
    },
    lamps({ s, now }) {
      room(now, { FY: 206 }); const o = ramp(s, 2, 3.4), v = ramp(s, 3.4, 6); box(60, 156, 150, 8, '#5a4030', WOOD, 1, 1.4); box(74, 164, 8, 48, '#4a3426', WOOD, 1, 1.2); box(188, 164, 8, 48, '#4a3426', WOOD, 1, 1.2); lamp(98, 150, now, 0, 1.6); if (o < 1) flame(112, 146, 40 * (1 - o), now, 1 - o * 0.5); for (let n = 0; n < 12; n++) { const q = (now * 0.12 + n / 12) % 1; haze(114 + Math.sin(q * 5 + n) * 12 + q * 50, 126 - q * 120, 18 + q * 34, 14 + q * 22, 0.9 * Math.sin(q * Math.PI) * lerp(1, 0.15, v), '10,10,18'); } lamp(168, 150, now, 1, 1.6); haze(186, 140, 170 * v + 1, 130 * v + 1, 1.1 * v); // 一盏冒黑烟的灯吹熄了；剩一盏，照得见门在哪里
      fade(0.12 + 0.88 * v, () => { box(284, 92, 66, 116, '#7a5a30', GOLD, 1, 1.8); g.fillStyle = 'rgb(236,196,116)'; g.fillRect(292, 100, 50, 108); }); one(lerp(140, 262, ramp(s, 4, 7)), 232, LAMP, 7.4);
    },
    angels({ s, now }) {
      sky(1); far(196, 0.6); ground(202, '#161d38'); const k = ramp(s, 0.4, 5); haze(200, -10, 380, 170, 1.7 * k, HOLY); for (let n = 0; n < 5; n++) { const x = 56 + n * 72, u = ramp(s, 0.6 + n * 0.6, 2.2 + n * 0.6), y = 118 - (n % 2) * 16; angel(x, y, now + n, u, 0.62); for (let m = 0; m < 4; m++) { const q = (now * 0.3 + m / 4 + n * 0.13) % 1; light(x + Math.sin(q * 4) * 3, lerp(y - 22, 26, q), 1.8, HOLY, u * Math.sin(q * Math.PI)); } child(x, 232 + (n % 2) * 8, 4.6, 0.8); } // 每一个小人物，天上都有一位
    },
    stray({ s, now }) {
      day(0.7); hills(130, L, R, 0.8); ground(150, '#23413c'); mass([[250, 172], [300, 158], [330, 134], [380, 128], [420, 110], [600, 90], [R, 80], [R, 700], [300, 700], [262, 260]], '#2b3350', STONE, 60); tufts(170, 95, now, 40); for (const [x, y, d] of FLOCK) lamb(x - 18, y, 0.3 + (y - 172) * 0.0011, d); one(20, 178, PETER, 7); const P = curve([200, 206], [262, 214], [280, 190], [352, 156]), t = ramp(s, 0.4, 7.2), [x, y] = P(lerp(0.12, 1, t)); prints((q) => P(lerp(0.12, 1, q)), t, GOLD, 0.8, 0.05); haze(x, y - 10, 34, 26, 1); lamb(x, y, 0.5, 1, 1); // 九十九只在草坡上，一只往石头坡那边走远了
    },
    search({ s, now }) {
      sky(1); hills(170, L, R, 0.6); mass([[L, 200], [-60, 176], [20, 168], [90, 176], [130, 196], [180, 176], [230, 150], [290, 138], [340, 160], [400, 150], [R, 120], [R, 700], [L, 700]], '#1a2140', STONE, 70); fade(0.75, () => { for (const [x, y, d] of FLOCK) if (x < 130) lamb(x * 0.5 - 20, 178 + (y - 200) * 0.35, 0.16, d); }); const P = curve([80, 186], [150, 240], [220, 250], [296, 206]), t = ramp(s, 0, 7), [x, y] = P(t); prints(P, t, PETER, 0.9, 0.04); lamb(352, 246, 0.42, -1, 1); fade(1 - ramp(s, 5, 7.4) * 0.9, () => { ell(352, 236, 40, 26); fill('rgba(12,16,34,0.72)'); }); for (const [a, c, k] of [[318, 252, 2.4], [388, 252, 2.6], [336, 262, 1.8], [372, 262, 2]]) stone(a, c, k, a); one(x, y - 10, PETER, 7.6); lamp(x + 20, y - 4, now, 1, 1.3); say(x, y - 10, 0.5, now, PETER, 1, 46, 14, 0.5); // 提着灯翻过石头坡去找
    },
    found({ s, now }) {
      sky(1); K.dawn(0.8 * ramp(s, 2, 6)); hills(150, L, R, 0.7); ground(160, '#20304a'); fade(0.7, () => { for (const [x, y, d] of FLOCK) lamb(x * 0.42 - 6, 160 + (y - 172) * 0.3, 0.13, d); }); haze(50, 168, 90, 30, 0.35, LAMP); const k = ramp(s, 1, 5.4); haze(262, 200, 230 * k + 1, 160 * k + 1, 1.4 * k); rays(262, 196, 70, 70 + 50 * k, GOLD, k, 34, 2); lamb(272, 238, 1.5, -1, 1); const j = Math.abs(Math.sin(now * 4)) * 9 * k; one(lerp(150, 206, ramp(s, 0, 1.4)), 208 - j, PETER, 9); lamp(178, 240, now, 1, 1); // 这一只在面前画得最大、最亮；那九十九只在远处好好的
    },
    perish({ s, now }) {
      sky(1); far(170, 0.6); ground(176, '#161d38'); const k = ramp(s, 1.6, 4), u = ramp(s, 3.8, 6.4), low = s < 3.8 ? lerp(0.5, 0.16, ramp(s, 0, 2.4)) : lerp(0.16, 1, u); haze(200, -20, 360, 160, 0.8 + k * 0.8, HOLY); for (let n = 0; n < 14; n++) { const x = 40 + (n % 7) * 38 + (n > 6 ? 16 : 0), y = n > 6 ? 238 : 214; child(x, y, 4.8, 0.9); } for (let n = 0; n < 34; n++) { const [a, c] = RND[n + 100], q = (now * 0.35 + c) % 1; light(lerp(230 + a * 90, 346 + (a - 0.5) * 14, q), lerp(20, 212, q), 2, HOLY, k * Math.sin(q * Math.PI)); } haze(346, 222, 70 * u + 1, 52 * u + 1, u, HOLY); child(346, 222, 5, low); rays(346, 222, 11, 20, HOLY, u, 14, 1.4); // 边上快灭的那一盏，天上的光特地照过去
    },
    alone({ s, now }) {
      sky(1); far(150, 0.5); ground(158, '#1a2240'); village(200, 154, 0.4, 0.5, now); const t = ramp(s, 0.4, 3), k = ramp(s, 4, 6.8); crack(214, 1 - k); const x = lerp(60, 176, t); prints((q) => [lerp(60, x - 6, q), 230], t, LAMP, 0.9, 0.08); one(x, 212, LAMP, 8); say(x, 212, 0, now, LAMP, ramp(s, 2.8, 3.6) * (1 - k * 0.5), 60, 14, 0.3); const bx = lerp(300, 226, k); one(bx, 212, BRO, 8, lerp(0.6, 1, ramp(s, 3.6, 5))); haze(202, 212, 110 * k + 1, 74 * k + 1, k); // 只有两个人：说开了，裂缝合上
    },
    witness({ s, now }) {
      sky(1); far(150, 0.5); ground(158, '#1a2240'); crack(224, 1); const t = ramp(s, 0.6, 4), a = ramp(s, 3.6, 4.4); one(176, 212, LAMP, 8); [[140, 200], [146, 230]].forEach(([x, y], n) => { const X = lerp(-10 - n * 24, x, t); one(X, y, LAMP, 7); prints((q) => [lerp(-20, X - 6, q), y + 16], t, LAMP, 0.7, 0.09); say(X, y, 0.0, now + n, LAMP, a, 80, 12, 0.24); }); say(176, 212, 0, now, LAMP, a, 60, 13, 0.3); one(lerp(282, 306, ramp(s, 4, 6)), 212, BRO, 8, 0.6);
    },
    church({ s, now }) {
      sky(1); far(150, 0.5); ground(158, '#1a2240'); crack(250, 1); for (let n = 0; n < 30; n++) { const [u, v] = RND[n + 40], a = (n * 2.4), d = Math.sqrt((n + 1) / 30) * 1, x = 118 + Math.cos(a) * d * 96 + (u - 0.5) * 6, y = 212 + Math.sin(a) * d * 36 + (v - 0.5) * 4, k = ramp(s, n * 0.05, 1 + n * 0.05); one(lerp(x - 160, x, k), y, LAMP, 5.6); } for (let n = 0; n < 4; n++) say(180, 196 + n * 11, 0, now + n * 0.4, LAMP, ramp(s, 2.2, 3) * (1 - ramp(s, 5, 6.4) * 0.7), 72, 10, 0.2); const t = ramp(s, 3.4, 7), x = lerp(292, 384, t); prints((q) => [lerp(292, x - 5, q), 222], t, BRO, 0.8, 0.12); one(x, lerp(212, 206, t), BRO, lerp(8, 6.4, t), lerp(0.7, 0.45, t)); // 大家一起劝，他还是走开，成了外人
    },
    bind({ s, now }) {
      sky(1); far(156, 0.5); ground(162, '#1b2341'); haze(200, 40, 300, 120, 1, HOLY); const k = ramp(s, 3.2, 5.6); sheaf(200, 74, 0.72, 1 - k, now, '255,240,206', '255,226,158'); sheaf(200, 206, 0.86, 1 - k, now, GRAIN); RING.forEach(([x, y, c], n) => { if (Math.abs(x - 200) > 60) one(200 + (x - 200) * 1.18, y + 14, c, 5.8); }); for (const e of [-1, 1]) for (let n = 0; n < 7; n++) { const q = (now * 0.28 + n / 7) % 1; light(200 + e * (62 + Math.sin(q * 5) * 4), lerp(196, 84, q), 2, HOLY, Math.sin(q * Math.PI)); } // 地上捆着、天上也捆着；地上松开、天上也松开
    },
    agree({ s, now }) {
      sky(1); far(160, 0.5); ground(166, '#1b2341'); const k = ramp(s, 3, 6); haze(200, -10, 330, 150, 0.7 + k, HOLY); one(164, 222, LAMP, 8); one(236, 222, BRO, 8); for (let n = 0; n < 22; n++) { const q = (now * 0.24 + n / 22) % 1, e = n % 2 ? 1 : -1, x = 200 + e * 36 * Math.pow(1 - q, 1.6) + Math.sin(q * 7 + n) * 4 * (1 - q); light(x, lerp(208, 30, q), 2.4, n % 2 ? BRO : LAMP, Math.sin(q * Math.PI) * ramp(s, 0.4, 1.6)); } haze(200, 214, 150 * k + 1, 80 * k + 1, 1.2 * k); if (k > 0) for (let n = 0; n < 40; n++) { const [u, v] = RND[n + 140], q = (now * 0.3 + v) % 1; ell(200 + (u - 0.5) * 210, lerp(34, 236, q), 1.8, 2.8); fill(`rgba(${GOLD},${k * Math.sin(q * Math.PI)})`); } // 两道光合成一道上去，答应的光落下来
    },
    three({ s, now }) {
      sky(1); far(150, 0.5); ground(156, '#161c36'); village(-120, 184, 0.7, 0.4, now); village(500, 184, 0.7, 0.4, now, 0.5); box(70, 96, 260, 136, '#2a3658', PALE, 1, 1.8); box(62, 86, 276, 12, '#33416a', PALE, 1, 1.5); const v = ramp(s, 2.6, 6); g.fillStyle = `rgba(${lerp(20, 128, v)},${lerp(26, 92, v)},${lerp(48, 52, v)},1)`; g.fillRect(82, 106, 236, 118); lamp(110, 138, now, 0.8, 0.9); const t = ramp(s, 0, 2.2); [[150, 196, LAMP, -1], [250, 196, BRO, 1], [200, 214, PETER, 0]].forEach(([x, y, c, e]) => one(x + e * 40 * (1 - t), y, c, 7)); haze(200, 172, 120 * v + 1, 80 * v + 1, 1.1 * v); jesus(200, 168, now, 10, v); // 屋里只有三个人，中间亮起金光
    },
    seven({ s, now }) {
      land(0.35, 146, now); jesus(318, 206, now, 9.4); const t = ramp(s, 0, 1.6), n0 = Math.floor(cl((s - 1) / 4.4) * 7 + 0.001); one(lerp(60, 90, t), 206, PETER, 8); for (let n = 0; n < 7; n++) if (n < n0) { ell(126 + n * 24, 236, 8, 5); fill('#7c88ac'); ink(PALE, 1, 1.3); } say(90, 206, 0, now, PETER, ramp(s, 0.8, 1.6), 64, 13, 0.3); // 他数了七颗小石子
    },
    many({ s, now }) {
      land(0.45, 120, now); jesus(200, 104, now, 9.4); one(40, 118, PETER, 7); const n0 = Math.round(lerp(7, 77, ramp(s, 0.6, 7))); for (let n = 0; n < n0; n++) { const r = Math.floor(n / 7), c = n % 7, x = 60 + r * 28, y = 146 + c * 15; ell(x, y, 8, 5); fill(r ? '#c9a55c' : '#7c88ac'); ink(r ? GOLD : PALE, 1, 1.2); } haze(200, 192, 200, 80, 0.5 * ramp(s, 3, 7)); // 一行七颗，十一行，七十七颗
    },
    king({ s, now }) {
      court(now); const k = ramp(s, 0.4, 5.4); scroll(110, 104, 128, 76, k, 1, 3); for (let n = 0; n < 6; n++) { const t = ramp(s, n * 0.4, 1.8 + n * 0.4); one(lerp(-40, 226 - n * 34, t), 222 + (n % 2) * 8, n % 3 ? LAMP : PALE, 6.2); }
    },
    debt({ s, now }) {
      court(now); one(262, 226, LIME, 7); const n = Math.round(lerp(1, 36, ramp(s, 0.6, 6.8))); haze(116, 150, 140, 110, 0.4); heap(116, 236, 0.98, n); one(240, 238, LAMP, 5, 0.6); // 欠的钱一袋袋堆成山
    },
    sell({ s, now }) {
      day(0.12); far(150); ground(156, '#1c2038'); house(96, 212, 1.35, now, { stair: 0, lit: 1 - ramp(s, 1.6, 4) }); const k = ramp(s, 1, 6.6), X = (x) => x + 150 * k; [[96, 236, LIME, 7], [122, 240, PINK, 6.4], [142, 244, CHILD, 4.6], [158, 242, CHILD, 4.2]].forEach(([x, y, c, r]) => one(X(x), y, c, r, lerp(1, 0.55, k))); prints((q) => [lerp(90, X(90), q), 256], k, LIME, 0.7, 0.05); one(X(66), 230, FOE, 6.4); one(X(182), 230, FOE, 6.4); [[176, 214, 0], [200, 216, 1], [226, 212, 2]].forEach(([x, y, n]) => { const e = ramp(s, 0.6 + n * 0.5, 4 + n * 0.5), ex = x + 130 * e; if (n === 0) jar(ex, y, 30, 1); else if (n === 1) K.bale(ex, y, 24, 18, 1); else sack(ex, y, 0.8); }); // 一家人和东西都被带走，屋里的灯熄了
    },
    beg({ s, now }) {
      court(now); heap(76, 236, 0.86, 36, 0.8); const k = ramp(s, 1.6, 3.8), x = 244, y = lerp(200, 242, k) + Math.sin(now * 14) * 0.7 * k; one(x, y, LIME, lerp(7.4, 5.4, k), lerp(1, 0.75, k)); say(x, y, -0.95, now, LIME, ramp(s, 3.4, 4.4), 88, 13, 0.34);
    },
    forgive({ s, now }) {
      court(now); const k = ramp(s, 1.2, 5), v = ramp(s, 4, 7); haze(310, 118, 150 * ramp(s, 0, 2) + 1, 120 * ramp(s, 0, 2) + 1, ramp(s, 0, 2)); heap(76, 236, 0.86, 36, 0.8 * (1 - k)); if (k > 0 && k < 1) for (let n = 0; n < 50; n++) { const [u, w] = RND[n + 60]; light(76 + (u - 0.5) * 170, 230 - w * 130 - k * 70, 2.2, GOLD, Math.sin(k * Math.PI)); } haze(230, 222, 130 * v + 1, 90 * v + 1, v); one(lerp(244, 196, v), lerp(240, 220, v), LIME, lerp(5.4, 8.4, v)); rays(lerp(244, 196, v), lerp(240, 220, v), 14, 25, LIME, v, 16, 1.5); say(310, 118, 2.2, now, GOLD, ramp(s, 1, 2) * (1 - v), 100, 14, 0.22); // 像山一样的债，一下子没有了
    },
    seize({ s, now }) {
      day(0.4); far(140); ground(148, '#20263f'); house(70, 192, 1.1, now, { stair: 0 }); village(330, 170, 0.5, 0.7, now); const t = ramp(s, 0.4, 2.6), k = ramp(s, 2.6, 4), sh = Math.sin(now * 22) * 1.8 * k; const x = lerp(110, 206, t); prints((q) => [lerp(90, x - 6, q), 238], t, LIME, 0.9, 0.07); haze(x, 218, 60 * k + 1, 46 * k + 1, k, FOE); one(x + k * 12, 220, LIME, lerp(8, 10, k)); haze(250, 220, 46 * k + 1, 38 * k + 1, 1.2 * k, FOE); for (let n = 0; n < 10; n++) { const a = (n / 10) * TAU, d = 20 - 5 * Math.abs(Math.sin(now * 5)); seg(250 + Math.cos(a) * (d + 12), 220 + Math.sin(a) * (d + 12), 250 + Math.cos(a) * d, 220 + Math.sin(a) * d, FOE, k, 2.4); } one(250 + sh, 220, LAMP, lerp(7, 5.4, k), lerp(1, 0.5, k)); sack(296, 246, 0.72); for (let n = 0; n < 5; n++) { ell(276 - n * 9, 250 + (n % 2) * 4, 4, 2.4); fill('#b6c2de'); ink('244,248,255', 1, 0.9); } // 旁边只有小小一袋
    },
    plead({ s, now }) {
      day(0.4); far(140); ground(148, '#20263f'); house(70, 192, 1.1, now, { stair: 0 }); village(330, 170, 0.5, 0.7, now); haze(196, 204, 60, 50, 0.6, FOE); one(196, 206, LIME, 9.4); const k = ramp(s, 1.6, 3.8), y = lerp(200, 244, k) + Math.sin(now * 14) * 0.7 * k; one(264, y, LAMP, lerp(7, 5, k), lerp(1, 0.75, k)); say(264, y, -2.6, now, LAMP, ramp(s, 3.4, 4.4), 56, 13, 0.4); sack(310, 246, 0.72); // 和他自己刚才求王时一样
    },
    prison({ s, now }) {
      sky(1); far(150, 0.5); ground(156, '#1a1f38'); const t = ramp(s, 0, 2.8), c = ramp(s, 3.2, 5), x = lerp(120, 270, t); cell(270, 232, 1.35, 1 - c); one(x, 212, LAMP, 5.4, lerp(0.7, 0, ramp(s, 3.6, 4.8))); one(t < 1 ? x - 32 : lerp(238, 130, ramp(s, 5, 7)), 236, LIME, 9); prints((q) => [lerp(120, 262, q), 246], t, LAMP, 0.6, 0.08); if (c > 0.95) haze(270, 200, 26, 30, 0.35, LAMP); // 门关上
    },
    tell({ s, now }) {
      court(now); const t = ramp(s, 0.6, 3.6); for (let n = 0; n < 6; n++) { const x = lerp(-60, 218 - (n % 3) * 30, t) - Math.floor(n / 3) * 14, y = 208 + Math.floor(n / 3) * 24 + (n % 3) * 4; one(x, y, LAMP, 6, 0.85); if (n % 2) { const q = (now * 0.35 + n * 0.2) % 1; ell(x + 3, y + 8 + q * 13, 1.7, 2.7); fill(`rgba(170,200,250,${Math.sin(q * Math.PI)})`); } } say(218, 208, -0.75, now, LAMP, ramp(s, 3.4, 4.4), 100, 13, 0.24); const v = ramp(s, 5, 7); haze(310, 118, 100 * v + 1, 80 * v + 1, v, FOE);
    },
    compare({ s, now }) {
      court(now); one(226, 236, LIME, 6.4, 0.9); say(310, 118, 2.2, now, KING, 1, 110, 14, 0.2); const a = ramp(s, 0.8, 3), c = ramp(s, 3.6, 5.6); fade(a * 0.8, () => { heap(84, 190, 0.72, 36); }); fade(c, () => { sack(150, 238, 0.72); haze(150, 228, 46, 34, 1, LAMP); }); // 免掉的一大堆，和他不肯免的这一小袋
    },
    down({ s, now }) {
      sky(1); g.fillStyle = '#151a30'; g.fillRect(L, -900, R - L, 1700); for (let r = -14; r < 20; r++) { seg(L, r * 20, R, r * 20, STONE, 0.16, 1); for (let c = 0; c < 40; c++) seg(L + c * 34 + Math.abs(r % 2) * 17, r * 20, L + c * 34 + Math.abs(r % 2) * 17, r * 20 + 20, STONE, 0.12, 1); } quad([[L, 80], [70, 80], [70, 100], [100, 100], [100, 124], [130, 124], [130, 148], [160, 148], [160, 172], [190, 172], [190, 196], [220, 196], [220, 220], [R, 220], [R, 700], [L, 700]], '#2a3150', STONE, 1, 1.6); const t = ramp(s, 0.4, 5), c = ramp(s, 5.2, 6.8), i = t * 6, x = lerp(50, 316, t), y = x < 70 ? 68 : x > 220 ? 208 : 68 + Math.min(6, Math.floor((x - 70) / 30) + 1) * 24 - Math.abs(Math.sin(i * Math.PI)) * 4; box(280, 130, 76, 92, '#05060e', STONE, 1, 2); one(x, Math.min(y, 208), LIME, 7, lerp(1, 0.25, ramp(s, 2, 6))); if (x - 30 > 0) one(Math.min(x - 34, 256), Math.min(208, x - 34 < 70 ? 68 : 68 + Math.min(6, Math.floor((x - 104) / 30) + 1) * 24), FOE, 6.4); box(280, 130, 76, 90 * c + 0.1, '#3a4362', STONE, c, 1.8); // 往下的石阶，石门落下
    },
    heart({ s, now }) {
      land(0.4, 146, now); jesus(200, 176, now, 9.4); [[70, 214], [150, 232], [250, 232], [330, 214]].forEach(([x, y], n) => { const k = ramp(s, 1.4 + n * 0.9, 3.2 + n * 0.9), d = lerp(27, 13, k); one(x - d, y - 5 * k, n === 1 ? PETER : LAMP, 6.4, lerp(0.75, 1, k)); one(x + d * 0.8, y + 8 * k, BRO, 6.4, lerp(0.55, 1, k)); fade(1 - k, () => { path([[x + 2, y - 22], [x - 4, y - 10], [x + 4, y + 2], [x - 3, y + 12], [x + 1, y + 22]]); ink('6,8,18', 1, 6); path([[x + 2, y - 22], [x - 4, y - 10], [x + 4, y + 2], [x - 3, y + 12], [x + 1, y + 22]]); ink(STONE, 0.8, 1.2); }); haze(x, y, 50 * k + 1, 34 * k + 1, 1.2 * k); }); // 一对对中间的裂缝合上，光从里面亮起来
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
