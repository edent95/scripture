// 《士师记》第 3 章故事版的画面：俄陀聂、以笏与伊矶伦、珊迦。
// 光照第 1 章：俄陀聂 青绿，以笏 橙，珊迦 黄绿，以色列人 蓝白，外族 暗红；伊矶伦 = 很大的暗红光，外面一道环（经文说他极胖），不戴王冠。
// 刺杀只画一条空了的皮带、一盏灭掉的灯和一点灭掉的光；锁着的门是木门、木门闩，钥匙是古代近东那种一根长木柄带几个木齿的。
import { GOLD, L, LAMP, PALE, R, TAU, cl, lerp, makeFilm, ramp, seeded } from './kit.js';
import { ACHSAH, FOE, GOAT, GRAIN, IRON, JUDGE, LEAF, MUD, STONE, WOOD, judgesLand } from './judges-1.js';

const RND = (() => { const r = seeded(2303); return Array.from({ length: 900 }, () => r()); })();
const OTH = JUDGE.othniel, EHUD = JUDGE.ehud, SHAM = JUDGE.shamgar;
/** 撒点：第 n 个点在 0–1 的方块里，不排成线 */
const sp = (n, k = 0) => [cl(((n * 0.7549 + k * 0.31) % 1) + (RND[(n + 300 + k * 7) % 900] - 0.5) * 0.16), cl(((n * 0.5698 + k * 0.17) % 1) + (RND[(n + 500 + k * 7) % 900] - 0.5) * 0.2)];

export const BEATS = [
  { at: '也教他们的后代学会打仗', set: 'teach', dur: 7, p: {} },
  { at: '五个首领', set: 'coast', dur: 7.5, p: {} },
  { at: '又把自己的女儿嫁给他们的儿子', set: 'wed', dur: 7.5, p: {} },
  { at: '他们服事古珊利萨田八年', set: 'cushan', dur: 7.5, p: {} },
  { at: '他们向耶和华呼求', set: 'oth', dur: 7, p: {} },
  { at: '降在他身上', set: 'spirit', dur: 7.5, p: {} },
  { at: '国里太平了四十年', set: 'rest', dur: 8, p: {} },
  { at: '占了棕树城', set: 'moab', dur: 7.5, p: {} },
  { at: '年年要给他进贡', set: 'serve', dur: 7.5, p: {} },
  { at: '他是个左撇子', set: 'left', dur: 7, p: {} },
  { at: '以笏做了一把两刃的剑', set: 'sword', dur: 8, p: {} },
  { at: '伊矶伦是个极胖的人', set: 'hall', dur: 7, p: { gift: 1, hush: 0 } },
  { at: '自己走到吉甲那里的石像旁边', set: 'stones', dur: 7, p: {} },
  { at: '站在王身边的人就都出去了', set: 'hall', dur: 6.5, p: { gift: 1, hush: 1 } },
  { at: '王就从座位上站起来', set: 'upper', dur: 7, p: { end: 0 } },
  { at: '从右大腿上抽出剑', set: 'upper', dur: 7, p: { end: 1 } },
  { at: '把楼上屋子的门在身后关好', set: 'lock', dur: 7, p: { wait: 0 } },
  { at: '等到不好意思再等', set: 'lock', dur: 8, p: { wait: 1 } },
  { at: '他们就拿钥匙开了', set: 'key', dur: 7, p: {} },
  { at: '以笏逃走了', set: 'flee', dur: 7, p: {} },
  { at: '就在以法莲山地吹号角', set: 'horn', dur: 7.5, p: {} },
  { at: '约旦河渡口', set: 'ford', dur: 7.5, p: {} },
  { at: '国里太平了八十年', set: 'quiet', dur: 8, p: {} },
  { at: '他用赶牛的棍子', set: 'goad', dur: 7, p: {} },
];
const START = { hall: { gift: 0, hush: 0 }, upper: { end: 0 }, lock: { wait: 0 } };
for (const b of BEATS) START[b.set] ??= { on: 0 };

const sets = (K) => {
  const { g, at, ell, fill, ink, jar, light, moon, path, ring, seg, sky } = K;
  const S = judgesLand(K), { above, asherah, baal, banner, blade, box, chief, curve, datePalm, day, fade, folk, foe, goatTent, gust, haze, house, knoll, lamp, land, mat, olive, one, out, ox, plain, prints, quad, ramhorn, rings, road, room, sack, shape, shield, spear, spring, stele, stoneAltar, tell, tufts } = S;
  const ground = (y, c = '#24353c') => S.ground(y, c);
  const water = (pts, now) => { path(pts); g.closePath(); fill('#1f4270'); ink('196,226,255', 0.85, 1.4); };
  /** 一条横过画面的河，y0 到 y1 */
  const river = (y0, y1, now, c = '#1f4270') => { g.fillStyle = c; g.fillRect(L, y0, R - L, y1 - y0); for (let n = 0; n < 6; n++) { const y = lerp(y0 + 4, y1 - 4, n / 5), p = []; for (let x = L; x <= R; x += 10) p.push([x, y + Math.sin(x * 0.06 - now * 1.4 + n * 2) * 1.5]); path(p); ink('196,226,255', 0.45, 1); } for (const y of [y0, y1]) seg(L, y, R, y, '214,234,255', 0.85, 1.6); };
  /** 伊矶伦：很大的暗红光 */
  const eglon = (x, y, now, r = 24, a = 1) => { haze(x, y, r * 4.4, r * 3.6, 0.8 * a, FOE); ell(x, y, r * 1.22, r); g.globalAlpha = a; fill(`rgb(${FOE})`); g.globalAlpha = 1; for (let n = 0; n < 2; n++) { ell(x, y, r * (1.5 + n * 0.28) + Math.sin(now * 1.5) * 0.6, r * (1.28 + n * 0.26)); ink(FOE, (0.8 - n * 0.4) * a, 1.3); } };
  /** 宽木凳，上面铺垫子 */
  const couch = (x, y, k = 1) => at(x, y, 0, () => { g.scale(k, k); for (const e of [-50, 43]) box(e, -20, 8, 20, '#5c4028', WOOD, 1, 1.1); box(-54, -26, 108, 8, '#6a4a2e', '236,190,130', 1, 1.3); shape([[-52, -26], [-54, -37, -44, -37], [44, -37], [54, -37, 52, -26]]); g.closePath(); fill('#7a3a40'); ink('236,150,130', 1, 1.2); for (let n = -4; n <= 4; n++) seg(n * 11, -36, n * 11, -27, '236,150,130', 0.5, 1); });
  /** 石像：立着的粗石，刻了几道 */
  const idols = (now) => { [[128, 206, 1.05], [164, 200, 1.35], [206, 204, 1.15], [244, 200, 1.45]].forEach(([x, y, k], n) => stele(x, y, k, n)); };
  /** 楼上的门：两扇木门在 200，open 开多少，bar 门闩推进去几成；FY 210 */
  const doors = (now, { open = 0, bar = 1, dark = 1 } = {}) => {
    const FY = 210; g.fillStyle = '#3a303e'; g.fillRect(L, -400, R - L, 700); for (let y = 20, m = 0; y < FY; y += 13, m++) { seg(L, y, R, y, MUD, 0.2, 0.7); for (let x = L + (m % 2) * 15; x < R; x += 30) seg(x, y, x, Math.min(FY, y + 13), MUD, 0.16, 0.7); } g.fillStyle = '#2c2838'; g.fillRect(L, FY, R - L, 400); seg(L, FY, R, FY, MUD, 0.9, 1.4);
    box(142, 62, 116, FY - 62, '#080a14', MUD, 1, 2); if (open > 0.02 && !dark) box(144, 64, 112, FY - 66, `rgba(120,70,60,${0.4 * open})`); for (const e of [-1, 1]) { const w = lerp(57, 14, open), x0 = e < 0 ? 143 : 257 - w; box(x0, 63, w, FY - 63, '#5c4028', '236,190,130', 1, 1.5); for (let n = 1; n < 4; n++) seg(x0 + (w * n) / 4, 65, x0 + (w * n) / 4, FY - 2, WOOD, 0.55, 1); for (const v of [84, 188]) box(x0, v, w, 7, '#6a4a2e', '236,190,130', 0.9, 1); } box(130, 50, 140, 13, '#6a4a2e', '236,190,130', 1, 1.5);
    if (open < 0.1) { const x = lerp(204, 176, bar); box(178, 128, 16, 20, '#4a3424', WOOD, 1, 1.2); box(206, 128, 16, 20, '#4a3424', WOOD, 1, 1.2); box(x, 133, 50, 10, '#8a6238', '255,226,174', 1, 1.4); } // 横着推进去的木闩
    for (const x of [-120, 52, 348, 520]) { box(x - 7, 30, 14, FY - 24, '#5a4430', WOOD, 1, 1.3); box(x - 13, 22, 26, 10, '#6a4a2e', WOOD, 1, 1.2); } box(L, 12, R - L, 11, '#5a4430', WOOD, 1, 1.4);
  };
  return {
    teach({ now, s }) {
      day(0.25); land(146); knoll(60, 96, 170, 188, { terr: 3 }); knoll(350, 90, 180, 188, { terr: 3 }); ground(188); for (const [x, y] of [[60, 110], [30, 134], [350, 104], [384, 130]]) { S.fire(x, y, 0.36, now + x, 1); for (let m = 0; m < 4; m++) foe(x - 15 + m * 10, y + 5, 3.2); } // 山上留着外族的火，下面年轻的一代从地上拿起矛
      for (let n = 0; n < 9; n++) { const t = ramp(s, 0.6 + n * 0.42, 1.8 + n * 0.42), x = 60 + n * 36, y = 218 + (n % 3) * 18; const th = ramp(s, 5, 6.2); spear(x + 9 + th * 7, y + 10, 40, 1, lerp(1.5, th * 0.7, t), PALE); one(x, y, LAMP, 5, 1, now); if (n % 3 === 1) shield(x - 14, lerp(y + 12, y, t), 0.62, lerp(1.3, 0, t)); }
    },
    coast({ now, s }) {
      // 面朝北看：左边是海，沿海五座城；尽头是利巴嫩的雪山和香柏树
      day(0.35); shape([[70, 152], [130, 100], [156, 108], [204, 62], [236, 88], [262, 76], [330, 120], [420, 150], [420, 170], [70, 170]]); g.closePath(); fill('#26364c'); ink(PALE, 0.9, 1.4); for (const p of [[[180, 84], [204, 62], [226, 80], [212, 88], [204, 80], [194, 92]], [[248, 84], [262, 76], [284, 92], [268, 90]]]) { path(p); g.closePath(); fill('#c9d5f2'); } ground(152, '#2b3340'); g.fillStyle = '#1c3a62'; const E = (y) => 120 - (y - 152) * 0.62 + Math.sin(y * 0.07) * 8; const P = []; for (let y = 152; y <= 330; y += 6) P.push([E(y), y]); path([[L, 152], ...P, [L, 330]]); g.closePath(); g.fill(); path(P); ink('255,232,190', 0.9, 2); for (let n = 0; n < 9; n++) { const y = 160 + n * (5 + n); seg(L, y, E(y) - 10 - RND[n] * 20, y + Math.sin(now + n), '196,226,255', 0.35, 1); }
      for (const [x, y, k] of [[150, 158, 0.42], [172, 156, 0.36], [268, 156, 0.4], [296, 160, 0.46], [322, 158, 0.38]]) at(x, y, 0, () => { g.scale(k, k); seg(0, 0, 0, -48, WOOD, 1, 4); for (let n = 0; n < 4; n++) { shape([[-26 + n * 5, -16 - n * 10], [0, -28 - n * 10, 26 - n * 5, -16 - n * 10], [0, -21 - n * 10, -26 + n * 5, -16 - n * 10]]); g.closePath(); fill('#2f5a4a'); ink(LEAF, 0.95, 1.4); } }); // 香柏
      [[156, 176, 0.24], [226, 184, 0.28], [134, 208, 0.32], [230, 226, 0.4], [92, 258, 0.5]].forEach(([x, y, k], n) => { const t = ramp(s, 0.5 + (4 - n) * 0.9, 1.5 + (4 - n) * 0.9); tell(x, y, k, now + n, { lit: t, windows: ['240,110,84'] }); if (t > 0.02) chief(x + 110 * k, y - 6, 8 * (0.7 + k), now, t); }); for (const [x, y] of [[300, 192], [346, 206], [318, 234], [372, 246]]) { const t = ramp(s, 5, 6.6); goatTent(x, y, 0.3, now, { lit: t }); foe(x + 24, y + 4, 4, t); foe(x - 24, y + 5, 4, t); }
    },
    wed({ now, s }) {
      day(0.2); land(146); ground(168); const t = ramp(s, 0.6, 3.6), k = ramp(s, 4, 6.8); house(76, 200, 1, now, { stair: -1 }); at(324, 200, 0, () => house(0, 0, 1, now, { stair: 1, c: '#46303c' })); haze(324, 170, 90, 60, 0.6, FOE); baal(200, 188, 0.62, now, { fire: 0.4 + 0.6 * k }); asherah(238, 188, 0.66);
      const go = (x0, x1, y, c) => { const x = lerp(lerp(x0, x1, t), lerp(x1, 200 + Math.sign(x1 - 200) * 34, 0.86), k); one(x, y - Math.sin(Math.PI * t) * 6, c, 6, 1, now); prints((q) => [lerp(x0, lerp(x0, x1, t), q), y + 11], 1, c, 0.9, 0.06); }; go(108, 292, 232, LAMP); go(292, 108, 252, FOE); one(lerp(312, 252, k), lerp(226, 232, k), FOE, 7, 1, now); one(lerp(86, 148, k), lerp(238, 250, k), LAMP, 7, 1, now); for (const [x, c] of [[40, LAMP], [58, LAMP], [350, FOE], [368, FOE]]) one(lerp(x, x + (200 - x) * 0.45, k), 218 + (x % 3) * 4, c, 4.6, 1, now); // 两边的女儿换了家，后来一起站在坛前
    },
    cushan({ now, s }) {
      sky(0.6); land(136); ground(156, '#33363c'); for (const [a, b] of [[262, 14], [352, 16]]) { const p = [], q = []; for (let y = 156; y <= 330; y += 6) { const x = a + (y - 156) * (a < 300 ? -0.12 : 0.3) + Math.sin(y * 0.06) * 6, w = b * (0.5 + (y - 156) / 130); p.push([x - w, y]); q.push([x + w, y]); } path([...p, ...q.reverse()]); g.closePath(); fill('#27507f'); ink('196,226,255', 0.9, 1.3); } // 两条大河
      for (const [x, y, k] of [[308, 196, 0.62], [398, 200, 0.7]]) datePalm(x, y, k, now); haze(306, 226, 90, 60, 0.9, FOE); chief(306, 232, 14, now); mat(306, 256, 34); const n8 = Math.min(8, Math.floor(ramp(s, 0.3, 6.4) * 8.01)); // 每一年一道刻痕
      g.save(); g.translate(0, 62); path([[-4, 122], [8, 104], [30, 94], [38, 72], [62, 58], [88, 63], [112, 54], [134, 74], [140, 92], [166, 102], [180, 122]]); g.closePath(); fill('#46506c'); ink(STONE, 1, 1.5); path([[38, 72], [34, 100], [22, 122]]); ink(STONE, 0.4, 1); path([[134, 74], [136, 104], [148, 122]]); ink(STONE, 0.4, 1); /* 旷野里一块有棱角的大岩石 */ for (let n = 0; n < n8; n++) seg(47 + n * 10.4 + RND[n] * 3, 70 + RND[n + 9] * 9, 45 + n * 10.4 + RND[n + 18] * 4, 100 + RND[n + 27] * 9, '255,236,200', 1, 2.6); g.restore(); for (let n = 0; n < 9; n++) { const u = ((s * 0.13 + n / 9) % 1), x = lerp(-60, 272, u), y = 262 - u * 20 + (n % 2) * 9; folk(x, y, 4.4); if (n % 2) sack(x - 13, y + 7, 0.62); else jar(x - 13, y + 7, 17); }
    },
    oth({ now, s }) {
      day(0.2); land(140); knoll(280, 82, 230, 196, { c: '#3a3344', terr: 0, line: MUD }); ground(196); spring(262, 142, 0.62, now, 1); spring(330, 196, 0.8, now, 1); for (let n = 0; n < 26; n++) { const [a, b] = sp(n), x = 280 + a * 110, y = 200 + b * 14, h = 8 + a * 5; for (const e of [-1, 0, 1]) seg(x, y, x + e * h * 0.4, y - h, LEAF, 0.85, 1.1); } house(170, 200, 0.8, now, { stair: -1 }); const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.8, 5.6); above(150, k, now);
      for (let n = 0; n < 24; n++) { const [a, b] = sp(n), x = 14 + a * 150, y = 226 + b * 40; folk(x, y, 4); const u = (now * 0.2 + n / 24) % 1; if (n % 2) { ell(x + Math.sin(u * 6 + n) * 5, y - 10 - u * 190, 1.8, 1.8); fill(`rgba(${LAMP},${t * (1 - k * 0.7) * Math.sin(Math.PI * u)})`); } } const x = lerp(212, 188, k); one(x, 226, OTH, lerp(6, 10, k), 1, now); one(238, 236, ACHSAH, 6, 1, now); rings(x, 226, k, OTH, 2, 16, now); for (let n = 0; n < 12; n++) { const u = (now * 0.35 + n / 12) % 1; ell(lerp(150, x, u) + Math.sin(u * 5 + n) * 6, lerp(30, 216, u), 1.8, 1.8); fill(`rgba(255,232,176,${k * Math.sin(Math.PI * u)})`); }
    },
    spirit({ now, s }) {
      day(0.15); plain(152); const t = ramp(s, 0.2, 2.6), k = ramp(s, 2.4, 6.8), x = lerp(96, 210, k); gust(x, 206, now, 1 - k * 0.3, 1); one(x, 212, OTH, 10, 1, now); prints((q) => [lerp(20, x, q), 226], 1, OTH, 1.1, 0.09); for (let n = 0; n < 34; n++) { const [a, b] = sp(n), xx = lerp(-120, 0, t) + a * 90 + k * 116, y = 196 + b * 62; folk(xx, y, 4); if (n % 4 === 0) spear(xx + 6, y + 8, 27, 0.95, 0.5 * k, PALE); }
      for (let n = 0; n < 40; n++) { const [a, b] = sp(n, 3), d = RND[n] < 0.5 ? ramp(s, 3 + RND[n + 40] * 3, 3.8 + RND[n + 40] * 3) : 0, xx = 250 + a * 130 + k * (d ? 10 : 90 + RND[n + 80] * 90), y = 192 + b * 66; foe(xx, y, 4.2, 1 - d); if (d) out(xx, y, 4, FOE, d); } const c = lerp(320, 372, k); chief(c, lerp(206, 246, k), lerp(14, 7, k), now, 1 - k * 0.5); at(352, 262, 1.35 * k, () => spear(0, 0, 44, 1, 0, '206,130,96'));
    },
    rest({ now, s }) {
      // 地里种了又收，收了又种；最后那一点青绿的光灭了
      const T = cl(s / 6), y0 = 196, gr = T >= 1 ? 1 : (T * 4) % 1, d = ramp(s, 6, 7.4); day(0.55 - d * 0.35); land(140); knoll(90, 92, 180, y0, { terr: 5 }); knoll(330, 100, 180, y0, { terr: 5 }); ground(y0); for (const [x, y, k] of [[70, 150, 0.45], [122, 184, 0.55], [320, 156, 0.45], [364, 188, 0.55]]) house(x, y, k, now, { lit: 1, stair: 1 }); quad([[60, 268], [96, 212], [312, 212], [348, 268]], '#4a4030', GRAIN, 0.6, 1.1); for (let r = 0; r < 6; r++) for (let n = 0; n < 24; n++) { const v = r / 5, x = lerp(100, 66, v) + (n / 23) * lerp(208, 276, v), y = lerp(214, 264, v), h = 15 * lerp(0.7, 1.1, v) * cl(gr * 1.5 - RND[n + r * 24] * 0.3), w = Math.sin(now * 1.3 + x * 0.05) * 1.6; if (h > 0.5) { seg(x, y, x + w, y - h, gr > 0.7 ? GRAIN : LEAF, 0.9, 1.2); if (gr > 0.6) { ell(x + w, y - h, 1.5, 3); fill(`rgba(${GRAIN},1)`); } } }
      for (let n = 0; n < 8; n++) folk(30 + sp(n)[0] * 340, 276 + sp(n)[1] * 8, 3.8); one(200, 200, OTH, 9, 1 - d, now); out(200, 200, 9, OTH, d); if (T < 1) { const u = (T * 4) % 1; S.sun(lerp(-30, 430, u), 96 - Math.sin(Math.PI * u) * 66, 9, now, 0.9); }
    },
    moab({ now, s }) {
      day(0.15); shape([[210, 150], [270, 70], [330, 84], [390, 58], [470, 74], [R, 60], [R, 170], [210, 170]]); g.closePath(); fill('#3e3242'); ink(MUD, 0.9, 1.4); for (let n = 0; n < 12; n++) seg(268 + n * 26, 92 + (n % 3) * 8, 262 + n * 26, 148, MUD, 0.3, 1); ground(152, '#2f3238'); tell(96, 214, 0.7, now, { lit: 1, open: ramp(s, 4, 5.4), windows: [s > 5 ? '240,110,84' : '206,226,255'] }); for (const [x, y, k] of [[-20, 208, 0.9], [22, 228, 1.05], [182, 218, 0.95]]) datePalm(x, y, k, now); river(172, 188, now); // 三路人从死海东边的高地下来
      const t = ramp(s, 0.2, 3), k = ramp(s, 3, 6.4); [[250, 130, 0], [330, 120, 5], [400, 136, 9]].forEach(([x0, y0, sd], m) => { for (let n = 0; n < 14; n++) { const [a, b] = sp(n, sd), x = lerp(lerp(x0 + a * 40, 262 + a * 80, t), 112 + a * 96, k), y = lerp(lerp(y0 + b * 16, 206 + b * 50, t), 226 + b * 34, k); foe(x, y, 4); if (n % 5 === 0) spear(x + 5, y + 7, 25, 0.95, -0.4, '206,130,96'); } }); eglon(lerp(lerp(330, 292, t), 176, k), lerp(lerp(104, 214, t), 238, k), now, 11); for (let n = 0; n < 8; n++) folk(lerp(80 + n * 8, -70 + n * 10, k), 236 + (n % 3) * 8, 3.8, 1);
    },
    serve({ now, s }) {
      day(0.3); land(140); ground(160); for (const [x, y, k] of [[268, 196, 1.1], [398, 206, 1.15]]) datePalm(x, y, k, now); tell(336, 170, 0.5, now, { lit: 1, windows: ['240,110,84'], open: 1 }); mat(330, 252, 74); couch(334, 240, 0.8); eglon(334, 198, now, 17); const P = curve([-60, 262], [60, 262], [150, 236], [262, 236]); road(P, 22, 22, 0.7); for (let n = 0; n < 10; n++) { const u = ((s * 0.105 + n / 10) % 1), [x, y] = P(u); folk(x, y - 3, 4.6); if (n % 3 === 0) sack(x - 13, y + 5, 0.72); else if (n % 3 === 1) jar(x - 13, y + 5, 20); else S.sheep(x - 20, y + 7, 0.55, now * 5 + n); } const m = Math.floor(ramp(s, 0.4, 7) * 12.01); for (let n = 0; n < m; n++) { const x = 232 + (n % 4) * 18 + (n > 7 ? 10 : 0), y = 268 - Math.floor(n / 4) * 11; n % 2 ? sack(x, y, 0.72) : jar(x, y, 21); }
    },
    left({ now, s }) {
      day(0.35); land(140); ground(164); const t = ramp(s, 0.4, 2.6), k = ramp(s, 3.2, 6); above(228, k * 0.9, now); for (let n = 0; n < 6; n++) { const x = 60 + n * 56, y = 208, me = n === 3, e = me ? -1 : 1, c = me && k > 0.02 ? EHUD : LAMP; one(x, y, c, me ? lerp(7, 10, k) : 7, 1, now); at(x + e * 17, lerp(y + 26, y + 18, t), 0, () => blade(0, 0, 0.62 * (0.6 + 0.4 * t), e * lerp(1.5, 0.12, t))); if (me) rings(x, y, k, EHUD, 2, 16, now); } // 一排人拿起剑，只有他拿在另一边
      for (let n = 0; n < 7; n++) { const u = ramp(s, 3.6 + n * 0.25, 4.6 + n * 0.25); if (u <= 0) continue; const x = 168 + (n % 7) * 20, y = lerp(292, 258, u) + (n % 2) * 6; n % 2 ? sack(x, y, 0.9) : jar(x, y, 28); }
    },
    sword({ now, s }) {
      room(now, { FY: 178 }); lamp(74, 116, now); box(60, 118, 32, 4, '#6a4e34', WOOD, 1, 1); quad([[24, 252], [60, 196], [352, 196], [386, 252]], '#6a4a2e', '236,190,130', 1, 1.6); for (const v of [208, 222, 238]) seg(56 - (v - 196) * 0.62, v, 356 + (v - 196) * 0.6, v, WOOD, 0.5, 1); const t = ramp(s, 0.2, 3.2), k = ramp(s, 3.8, 5.4), c = ramp(s, 5.8, 7.4);
      at(262, 222, 0, () => { shape([[-40, 14], [-46, -4, -30, -8], [30, -10], [46, -4, 40, 14]]); g.closePath(); fill('#525c7a'); ink(STONE, 1, 1.5); }); const rub = Math.sin(now * 5) * 9 * (t < 1 ? 1 : 0); const sx = lerp(118, 122, k) + rub; // 磨石上来回磨：两边都有刃
      at(sx, 224, Math.PI / 2, () => { g.scale(1, 1); shape([[-8, 0], [-9, -60, -7, -112], [-4, -132, 0, -146], [4, -132, 7, -112], [9, -60, 8, 0]]); g.closePath(); const q = g.createLinearGradient(-9, 0, 9, 0); q.addColorStop(0, '#dfe8fb'); q.addColorStop(0.3, '#6a7898'); q.addColorStop(0.7, '#5a6886'); q.addColorStop(1, '#dfe8fb'); fill(q); ink('236,242,255', 1, 1.6); seg(0, -4, 0, -120, IRON, 0.9, 1.2); shape([[-8, 0], [-6, 14, -7, 34], [0, 40, 7, 34], [6, 14, 8, 0]]); g.closePath(); fill('#5c4028'); ink(WOOD, 1, 1.5); for (const v of [8, 16, 24, 31]) seg(-6, v, 6, v, '236,190,130', 0.9, 1.4); });
      if (t < 1) for (let n = 0; n < 9; n++) { const q = (now * 1.8 + n / 9) % 1; ell(236 + RND[n] * 40, 214 - q * 30 * RND[n + 20], 1.5, 1.5); fill(`rgba(255,226,158,${1 - q})`); } fade(k, () => { for (const x of [106, 176]) { box(x, 206, 11, 38, '#6a3f2c', '232,170,140', 1, 1.3); seg(x + 5, 206, x - 6, 186, '232,170,140', 1, 3); seg(x + 5, 244, x - 4, 264, '232,170,140', 1, 3); } }); // 绑它的皮带
      if (c > 0.01) { const x1 = lerp(-60, 330, c); shape([[-80, 186], [60, 176, x1, 188], [x1 + 14, 224, x1 - 4, 268], [80, 280, -80, 272]]); g.closePath(); fill('#8a7f66'); ink('244,232,200', 1, 1.6); for (let n = 0; n < 9; n++) seg(-60 + (n * (x1 + 50)) / 9, 186, -66 + (n * (x1 + 50)) / 9, 270, '244,232,200', 0.35, 1.2); for (const v of [262, 268]) seg(-80, v, x1 - 5, v - 3, '200,90,80', 0.95, 2.2); for (let n = 0; n < 40; n++) { const x = x1 - 6 - n * 10; if (x > -80) seg(x, 268, x - 2, 278, '244,232,200', 0.9, 1.4); } shape([[116, 214], [180, 210, 240, 215], [262, 218, 270, 225], [262, 232, 240, 234], [180, 239, 116, 235]]); ink('74,64,48', 0.75 * ramp(s, 6.8, 7.6), 2); } one(352, 184, EHUD, 9, 1, now);
    },
    hall({ now, s, p, B }) {
      room(now, { FY: 186, win: 60, view: () => { day(0.6); datePalm(60, 128, 0.42, now); } }); lamp(352, 112, now); box(338, 114, 32, 4, '#6a4e34', WOOD, 1, 1); box(118, 96, 44, 90, '#0a0e1c', STONE, 1, 1.6); mat(258, 252, 120); couch(262, 236, 1.05); const h = p.hush; eglon(262, 176, now, 28); one(lerp(120, 176, p.gift), 226, EHUD, 8.5, 1, now); if (!B.p.hush) for (let n = 0; n < 7; n++) { const u = ramp(s, 0.3 + n * 0.35, 1.8 + n * 0.35); if (u > 0) { const x = lerp(20, 92 + n * 13, u) + (n % 2) * 4, y = 262 + (n % 3) * 7; if (n % 2) sack(x, y, 0.95); else jar(x, y, 29); folk(lerp(6, x - 14, u), y - 10, 4.4, 1 - ramp(s, 5, 6.4)); } } else for (let n = 0; n < 7; n++) (n % 2 ? sack(92 + n * 13 + 4, 262 + (n % 3) * 7, 0.95) : jar(92 + n * 13, 262 + (n % 3) * 7, 29));
      [[322, 214], [346, 224], [370, 214], [204, 204], [340, 246], [222, 214], [366, 240]].forEach(([x, y], n) => { const u = h * ramp(s, 1.2 + n * 0.32, 3.6 + n * 0.32) * (h > 0 ? 1 : 0); one(lerp(x, 140, u), lerp(y, 178, u) + Math.sin(Math.PI * u) * 34, FOE, lerp(5.4, 3.6, u), 1 - ramp(u, 0.85, 1), now); }); if (h > 0.02) S.say(262, 176, Math.PI, now, FOE, h * (1 - ramp(s, 2, 4)), 40, 40);
    },
    stones({ now, s }) {
      day(0.45); land(144); ground(170); tell(-60, 178, 0.5, now, { lit: 0.6 }); for (const [x, y, k] of [[-20, 190, 0.7], [24, 194, 0.8]]) datePalm(x, y, k, now); knoll(420, 92, 200, 188, { terr: 5 }); idols(now); road((q) => [lerp(-80, 460, q), 244 - Math.sin(q * 3) * 6], 28, 24, 0.8); const t = ramp(s, 0, 3), k = ramp(s, 3, 6.6), x = lerp(lerp(30, 236, t), 62, k); for (let n = 0; n < 7; n++) folk(lerp(40, 262, t) + n * 13 + k * 120, 236 + (n % 3) * 7, 4.2); prints((q) => [lerp(20, 236, q), 252], t, EHUD, 0.9, 0.06); prints((q) => [lerp(236, x, q), 234], k, EHUD, 1, 0.09); one(x, k > 0 ? 226 : 236, EHUD, 8.5, 1, now);
    },
    upper({ now, s, p }) {
      const e = p.end, t = ramp(s, 0.4, 3.2), r = ramp(s, 3.8, 6), hit = e * ramp(s, 0.8, 2.6), dk = e * ramp(s, 2.6, 5); g.fillStyle = '#2f2a3e'; g.fillRect(L, -400, R - L, 1100); for (let y = -80, m = 0; y < 196; y += 14, m++) seg(L, y, R, y, MUD, 0.14, 0.7); // 楼上：一排木格窗，风吹进来
      for (const x of [-130, 30, 128, 226, 324, 480]) { box(x - 30, 52, 60, 66, '#1c2c50', WOOD, 1, 2.2); g.save(); g.beginPath(); g.rect(x - 29, 53, 58, 64); g.clip(); ell(x + 10, 118, 60, 14); fill('#24353c'); for (let n = 1; n < 4; n++) seg(x - 30 + n * 15, 52, x - 30 + n * 15, 118, WOOD, 1, 4); for (let n = 1; n < 4; n++) seg(x - 30, 52 + n * 16.5, x + 30, 52 + n * 16.5, WOOD, 0.9, 3); g.restore(); } for (let n = 0; n < 5; n++) { const q = (now * 0.12 + n / 5) % 1, pts = []; for (let m = 0; m < 14; m++) pts.push([-40 + q * 420 + m * 6, 136 + n * 9 + Math.sin(m * 0.5 + now + n) * 3]); path(pts); ink(LAMP, 0.5 * Math.sin(Math.PI * q) * (1 - dk), 1.1); }
      g.fillStyle = '#2a2638'; g.fillRect(L, 196, R - L, 400); seg(L, 196, R, 196, MUD, 0.9, 1.4); lamp(82, 148, now, 1 - dk); box(68, 150, 32, 5, '#6a4e34', WOOD, 1, 1); mat(262, 262, 112); couch(270, 246, 1.05); const up = e > 0 ? 1 : r, gx = 262 - up * 22, gy = 188 - up * 24; const gone = e * ramp(s, 1.8, 3.4), fy = lerp(gy, 236, gone); if (gone < 0.98) eglon(gx, fy, now, 28, 1 - gone); if (gone > 0.02) { ell(gx, fy, 34, 24); ink(FOE, 0.85 * gone, 1.4); ell(gx, fy, 44, 32); ink(FOE, 0.3 * gone, 1); }
      const x = e > 0 ? lerp(158, 176, hit) - ramp(s, 4.6, 6.8) * e * 84 : lerp(16, 158, t); one(x, 222, EHUD, 9, 1, now); if (e < 0.02) prints((q) => [lerp(0, x, q), 240], 1, EHUD, 0.9, 0.1); // 皮带空了，掉在地上
      if (e > 0.02) fade(ramp(s, 1.6, 2.6) * e, () => { shape([[112, 262], [130, 250, 150, 260], [172, 270, 188, 258]]); ink('232,170,140', 1, 5); shape([[112, 262], [130, 250, 150, 260], [172, 270, 188, 258]]); ink('106,63,44', 1, 2.6); box(142, 252, 9, 17, '#6a3f2c', '232,170,140', 1, 1.2); }); if (dk > 0.01) { g.fillStyle = `rgba(6,8,20,${0.42 * dk})`; g.fillRect(L, -400, R - L, 1100); one(x, 222, EHUD, 9, 1, now); }
    },
    lock({ now, s, p }) {
      const w = p.wait; doors(now, { open: w > 0 ? 0 : 1 - ramp(s, 0.8, 3), bar: w > 0 ? 1 : ramp(s, 3.2, 4.4) }); const k = w > 0 ? 1 : ramp(s, 4.6, 6.8); if (w < 0.5) { one(lerp(200, 356, k), 232, EHUD, 9, 1, now); prints((q) => [lerp(210, 356, q), 250], k, EHUD, 1, 0.1); }
      if (w > 0.02) { const u = cl(s / 7.4); quad([[lerp(-120, 260, u), 210], [lerp(-60, 320, u), 210], [lerp(-150, 330, u), 300], [lerp(-250, 230, u), 300]], `rgba(255,214,140,${0.36 * w})`); for (let n = 0; n < 5; n++) { const t = ramp(s, 0.2 + n * 0.3, 1.8 + n * 0.3), pace = Math.sin(now * 0.9 + n * 2) * 16 * t * (n % 2); one(lerp(-40, 108 + n * 46, t) + pace, 232 + (n % 2) * 18, FOE, 6.4, 1, now); if (n % 2) prints((q) => [108 + n * 46 - 26 + q * 52, 264], ramp(s, 3, 6), FOE, 0.8, 0.1); } } // 日光从地上慢慢移过去，他们来回走
    },
    key({ now, s }) {
      const t = ramp(s, 0.2, 2), o = ramp(s, 2.8, 5); doors(now, { open: o, bar: 1 - ramp(s, 1.8, 2.8), dark: 0 }); if (o > 0.02) { fade(o, () => { box(158, 172, 84, 37, '#241d2c'); couch(184, 188, 0.42); ell(212, 199, 15, 5.6); ink(FOE, 1, 1.6); ell(212, 199, 21, 8); ink(FOE, 0.4, 1); }); }
      const kx = lerp(330, 230, t) + ramp(s, 3, 4.6) * 88; at(kx, 158 + ramp(s, 3, 4.6) * 40, -0.1, () => { box(0, -4, 92, 8, '#8a6238', '255,226,174', 1, 1.5); for (const v of [4, 13, 22]) box(v, -15, 4.5, 12, '#8a6238', '255,226,174', 1, 1.2); ell(98, 0, 7, 7); ink(WOOD, 1, 2.6); }); foe(kx + 84, 172 + ramp(s, 3, 4.6) * 40, 6); for (let n = 0; n < 5; n++) { const e = n - 2; one(200 + e * 48 + (e > 1 ? 20 : 0), 238 + Math.abs(e) * 5 + (o > 0.5 ? Math.sin(now * 14 + n) * 1.2 : 0), FOE, 6.4, 1, now); }
    },
    flee({ now, s }) {
      sky(0.9); land(144); ground(170); tell(-20, 180, 0.62, now, { lit: 1, open: 1, windows: ['240,110,84'] }); for (let n = 0; n < 9; n++) { const a = now * 0.7 + n * 0.7; foe(-6 + Math.cos(a) * 44, 196 + Math.sin(a) * 9, 3.6); } for (const [x, y, k] of [[44, 190, 0.7], [84, 196, 0.6]]) datePalm(x, y, k, now); knoll(400, 74, 210, 190, { terr: 6 }); idols(now); const P = curve([76, 214], [170, 256], [280, 240], [382, 116]), t = ramp(s, 0, 6.2); prints(P, t, EHUD, 1.2, 0.04); const [x, y] = P(t); one(x, y - 5, EHUD, lerp(10, 7, t), 1, now); for (let n = 1; n < 7; n++) { const [a, b] = P(Math.max(0, t - n * 0.022)); light(a, b - 5, 5 - n * 0.6, EHUD, (0.4 - n * 0.05) * (t < 1 ? 1 : 0)); }
    },
    horn({ now, s }) {
      day(0.25); land(136, 1); knoll(-60, 90, 230, 214, { terr: 6 }); knoll(460, 80, 230, 214, { terr: 6 }); knoll(200, 78, 240, 232, { terr: 7 }); ground(232); const b = ramp(s, 0.3, 1.4) * (1 - ramp(s, 4, 5.4) * 0.6), k = ramp(s, 3.6, 7); ramhorn(188, 88, 1.3, -0.35, now, b); const ex = lerp(170, 150, k), ey = lerp(98, 224, k); one(ex, ey, EHUD, 10, 1, now); prints((q) => [lerp(172, ex, q), lerp(104, ey, q) + 10], k, EHUD, 1.1, 0.1);
      for (let n = 0; n < 46; n++) { const [a, c] = sp(n), e = n % 3 - 1, t = ramp(s, 1 + a * 1.4, 3.6 + a * 1.4), x0 = 200 + (e || (n % 2 ? 1 : -1)) * (150 + a * 120), x = lerp(lerp(x0, 150 + a * 110, t), 172 + a * 120, k), y = lerp(lerp(130 + c * 60, 112 + c * 26, t), 224 + c * 40, k); folk(x, y, 4); if (n % 6 === 0) spear(x + 6, y + 8, 25, t, 0, PALE); }
    },
    ford({ now, s }) {
      // 河横过画面：上面（东岸）是摩押，下面（西岸）是以色列；渡口有一排踏脚石
      day(0.2); shape([[L, 120], [40, 84], [120, 96], [210, 70], [300, 88], [380, 66], [R, 80], [R, 150], [L, 150]]); g.closePath(); fill('#3e3242'); ink(MUD, 0.9, 1.4); ground(132, '#33323a'); river(160, 206, now); g.fillStyle = '#24353c'; g.fillRect(L, 206, R - L, 300); seg(L, 206, R, 206, PALE, 0.8, 1.4); for (const fx of [116, 288]) for (let n = 0; n < 5; n++) { ell(fx + (n % 2) * 9 - 4, 163 + n * 10, 13, 5); fill('#5a6480'); ink(STONE, 1, 1.2); } for (let n = 0; n < 26; n++) { const x = L + sp(n)[0] * (R - L); if (Math.abs(x - 116) < 26 || Math.abs(x - 288) < 26) continue; for (const e of [-1, 0, 1]) seg(x, 210, x + e * 4 + Math.sin(now + x), 192 - sp(n)[1] * 8, LEAF, 0.85, 1.4); } // 芦苇
      const t = ramp(s, 0.2, 3), k = ramp(s, 3.2, 6.4); for (let n = 0; n < 44; n++) { const [a, b] = sp(n), fx = n % 2 ? 116 : 288; const x = lerp(200 + (a - 0.5) * 380, fx + (a - 0.5) * 96, t), y = lerp(300 + b * 30, 216 + b * 34, t); folk(x, y, 4.2); if (n % 5 === 0) spear(x + 6, y + 8, 27, 1, 0, PALE); } one(202, lerp(290, 228, t), EHUD, 10, 1, now); for (let n = 0; n < 30; n++) { const [a, b] = sp(n, 4), m = n % 2 ? 116 : 288; foe(lerp(lerp(m + (a - 0.5) * 120, m + (a - 0.5) * 50, ramp(k, 0, 0.5)), m + (a - 0.5) * 190, ramp(k, 0.6, 1)), 262 * 0 + lerp(lerp(330, 150, 1), 150, 1) - 8 + b * 14 - Math.sin(Math.PI * ramp(k, 0, 1)) * -10, 4.2); }
    },
    quiet({ now, s }) {
      const t = ramp(s, 0.4, 2.8), k = ramp(s, 3, 7); day(0.15 + 0.5 * k); shape([[L, 116], [70, 82], [150, 96], [250, 70], [340, 88], [R, 74], [R, 150], [L, 150]]); g.closePath(); fill('#3e3242'); ink(MUD, 0.8, 1.3); ground(130, '#33323a'); river(150, 172, now); g.fillStyle = '#24353c'; g.fillRect(L, 172, R - L, 300); for (let n = 0; n < 40; n++) { const [a, b] = sp(n), d = ramp(s, 0.2 + a * 1.8, 1 + a * 1.8), x = 20 + a * 360, y = 188 + b * 70; foe(x, y, 4, 1 - d); out(x, y, 4, FOE, d * (1 - k)); }
      [[76, 214, 0.66], [170, 204, 0.6], [264, 208, 0.62], [352, 216, 0.7], [-60, 214, 0.7], [470, 214, 0.7]].forEach(([x, y, q], n) => { const u = ramp(k, n * 0.06, 0.4 + n * 0.06); if (u > 0.02) fade(u, () => house(x, y, q, now, { lit: 1, stair: n % 2 ? 1 : -1 })); }); for (let n = 0; n < 7; n++) fade(ramp(k, 0.3, 0.7), () => S.sheep(40 + n * 52, 250 + (n % 3) * 9, 0.66, 1 + n, 0.5 + 0.5 * Math.sin(now * 0.5 + n))); for (const [x, y] of [[122, 226], [310, 228]]) if (k > 0.3) olive(x, y, 0.7 * ramp(k, 0.3, 0.8), now); one(214, 240, EHUD, 8, k, now);
    },
    goad({ now, s }) {
      day(0.4); land(140); ground(164); for (let r = 0; r < 6; r++) seg(L, 200 + r * 15, R, 200 + r * 15 + Math.sin(r) * 2, WOOD, 0.35, 3); ox(96, 224, 1.05, 1); const t = ramp(s, 0.2, 2.2), k = ramp(s, 2.4, 6.2), sw = Math.sin(s * 3.2) * 0.9 * (k > 0 && k < 1 ? 1 : 0); one(186, 206, SHAM, 10, 1, now); rings(186, 206, k, SHAM, 2, 16, now); at(200, 214, 0.75 + sw, () => { box(-2.6, -118, 5.2, 142, '#6a4a2e', '255,226,174', 1, 1.4); path([[-3, -118], [0, -136], [3, -118]]); g.closePath(); fill(`rgb(${IRON})`); ink('236,242,255', 1, 1); path([[-6, 24], [6, 24], [5, 35], [-5, 35]]); g.closePath(); fill('#6a7898'); ink(IRON, 1, 1.2); }); // 赶牛棍：一头尖，一头有小铲
      for (let n = 0; n < 48; n++) { const [a, b] = sp(n, 2), d = ramp(k, a * 0.85, a * 0.85 + 0.14), x = lerp(430 + a * 100, 254 + a * 150, t) + d * 8, y = 184 + b * 82; foe(x, y, 4, 1 - d); out(x, y, 4, FOE, d); if (n % 6 === 0) at(x + 6, y + 8, 1.35 * d, () => spear(0, 0, 26, 1, 0, '206,130,96')); }
    },
  };
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
