// 《妙法莲华经》第 17 章（分别功德品），「讲成故事」：天上落花，最后一排一个女人手心里接住一朵。佛说，苦修八十万亿劫的功德，比不上听见他寿命长久、信了那么一刹那。她看见灵鹫山亮了一下，把花收进怀里，想回去讲给姐姐听。
// 女人是经文里没有的旁观者，正文里说明了。佛和菩萨只画光；法会接着前两章，在半空中的宝塔前。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const AIR = { cx: 200, cy: 150, z: 1, br: 1, mx: 226, my: 150, mr: 12, vis: 0, gold: 1, four: 1, palm: 0, fl: 1, fest: 1 };
const HER = { ...AIR, cx: -110, cy: 200, z: 1.8 };
const START = {
  air: { ...AIR, fl: 0, fest: 0, z: 1.2, cx: 230 }, airUp: { ...AIR, fest: 0, cy: 130 }, her: HER, stair: { cx: 200, cy: 160, z: 1.1, on: 0 }, airM: { ...AIR, z: 1.4 }, her2: HER, airTell: { ...AIR, cx: 260, z: 1.3 },
  gives: { cx: 200, cy: 160, z: 1.1, x: 150 }, insult: { cx: 200, cy: 170, z: 1.3 }, pace: { cx: 200, cy: 160, z: 1.1 }, still: { cx: 200, cy: 170, z: 1.7, on: 0 }, moment: { cx: 200, cy: 160, z: 1.1, on: 0 }, sides: { cx: 130, cy: 160, z: 1.3, on: 0 }, her3: HER, airAny: { ...AIR, cx: 150, z: 1.1 }, her4: { ...HER, z: 2.4 },
  airV: { ...AIR, vis: 1, cx: 60, z: 1.2 }, vision: { cx: 260, cy: 150, z: 1.2, on: 0 }, edge: { cx: 200, cy: 160, z: 1.1 }, carry: { cx: 200, cy: 160, z: 1.1, on: 0 }, her5: { ...HER, z: 2.4 },
  later: { cx: 200, cy: 160, z: 1, x: 40 }, spot: { cx: 200, cy: 170, z: 1.6, on: 0, w: 0 }, her6: HER,
};
export const BEATS = chain(START, [
  ['落下来的是一朵白花', 'air', 8, { fl: 1, cx: 250, cy: 140, z: 1.7 }],
  ['花落在宝塔上', 'air', 6, { cx: 200, cy: 140, z: 0.85 }],
  ['鼓也响了', 'airUp', 7, { fest: 1, cx: 150, cy: 70, z: 1.3 }],
  ['天上的衣服飘下来', 'airUp', 8, { cx: 260, cy: 20, z: 0.85 }],
  ['最后一排坐着一个女人', 'her', 7, { w: 'palm', cx: -104, cy: 204, z: 2.2 }],
  ['今天的话，她有一大半', 'her', 7, { w: 'look', cx: -20, cy: 180, z: 1.05 }],
  ['那一下，她是真的信了', 'her', 6, { w: 'believe', cx: -106, cy: 206, z: 2.9 }],
  ['佛说，刚才那番话讲完', 'airM', 6, { cx: 290, cy: 154, z: 2 }],
  ['有的听过就不会再忘', 'stair', 10, { on: 1, cx: 236, cy: 130, z: 0.95 }],
  ['弥勒高兴得念起诗来', 'airM', 7, { mr: 15, mx: 200, my: 140, cx: 204, cy: 150, z: 2 }],
  ['女人听着那些数目', 'her2', 7, { w: 'turn', cx: -96, cy: 206, z: 2.6 }],
  ['佛叫弥勒想一个人', 'airTell', 6, { mx: 238, cx: 290, cy: 156, z: 2.1 }],
  ['他有什么就给什么', 'gives', 9, { x: 176, cx: 206, cy: 176, z: 1.4 }],
  ['有人骂他，有人看不起他', 'insult', 7, { cx: 204, cy: 180, z: 1.7 }],
  ['他一个人住在树林里', 'pace', 9, { cx: 200, cy: 168, z: 1.3 }],
  ['后来他坐下来', 'still', 10, { on: 1, cx: 200, cy: 150, z: 1 }],
  ['佛又叫弥勒想另一个人', 'moment', 9, { on: 1, cx: 206, cy: 186, z: 1.9 }],
  ['把两边放在一起比', 'sides', 9, { on: 1, cx: 200, cy: 152, z: 0.95 }],
  ['女人抬起了头', 'her3', 5, { w: 'look', cx: -106, cy: 204, z: 2.4 }],
  ['佛说，不管是谁', 'airAny', 7, { br: 1.3, cx: 40, cy: 150, z: 0.85 }],
  ['她手里的花很轻', 'her4', 6, { w: 'close', cx: -96, cy: 212, z: 3.2 }],
  ['有些菩萨已经修行了', 'airV', 7, { cx: 40, cy: 130, z: 1.4 }],
  ['他们听着，心里想', 'airV', 7, { vis: 0.55, br: 1.3, cx: 170, cy: 146, z: 0.95 }],
  ['佛说，心里信得深的人', 'vision', 7, { cx: 230, cy: 156, z: 1 }],
  ['女人从云上往下看', 'edge', 7, { cx: 210, cy: 176, z: 1.3 }],
  ['看着看着，地面亮了起来', 'vision', 10, { on: 1, cx: 200, cy: 160, z: 0.95 }],
  ['她眨了眨眼睛', 'edge', 6, { cx: 236, cy: 196, z: 1.7 }],
  ['佛还说起把这部经抄下来', 'carry', 8, { cx: 200, cy: 180, z: 1.8 }],
  ['这样的人，不必再去造塔', 'carry', 8, { on: 1, cx: 200, cy: 146, z: 0.95 }],
  ['女人没有砖，也没有金子', 'her5', 6, { w: 'shoulder', cx: -108, cy: 200, z: 2.9 }],
  ['佛说起以后的事', 'later', 8, { x: 160, cx: 176, cy: 176, z: 1.4 }],
  ['走累了，他坐下来歇', 'spot', 7, { cx: 190, cy: 192, z: 2 }],
  ['佛说，后来的人应当在那里造', 'spot', 9, { on: 1, cx: 214, cy: 138, z: 0.9 }],
  ['那块土地我已经受用过', 'spot', 9, { w: 1, cx: 200, cy: 180, z: 1.4 }],
  ['女人把那朵花收进', 'her6', 7, { w: 'tuck', cx: -100, cy: 206, z: 2.5 }],
  ['可是她记得的那么少', 'her6', 8, { w: 'think', cx: -60, cy: 176, z: 0.95 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K), { airSky, airFloor, tower, poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, sitter, cam, ridge, flat, curve, shape, u1, tree, stars } = S;
  /** 半空中的法会：脚下是云，远处的山尖从云里露出来；宝塔开着，两位佛并排坐在里面（两团光）。dusk 1 傍晚；br 佛光多亮 */
  const TX = 316, TY = 160; // 塔门的中点
  /** 听的人：后面几排小的，前面几位弟子。palm 合掌 */
  const hearers = (now, { palm = 0, o = 0, left = -460, near = 1 } = {}) => {
    listeners(left, 236, 214, 22, 2, 0.5, now, { bow: palm * 0.3, o }); listeners(404, 1000, 214, 18, 2, 0.5, now, { face: -1, o: 90 });
    for (let n = 0; n < 7; n++) bodhisattva(['255,190,190', '178,236,206', '200,226,255', '214,186,255'][n % 4], [30, 70, 112, 440, 484, -20, -70][n], [150, 134, 150, 138, 152, 142, 154][n], now, { r: 5, seat: 0, bright: 0.5 });
    if (near) { monk('kashyapa', 12, 248, { now, palm }); monk('maudgalyayana', 66, 252, { now, palm }); monk('shariputra', 122, 248, { now, palm }); monk('monk2', -44, 252, { now, palm }); monk('gotami', 446, 248, { now, face: -1, palm }); monk('ananda', 396, 252, { now, face: -1, palm }); }
  };
  /** 一点金色的光（从地里来的菩萨），省 */
  const spark = (x, y, r, a = 1) => { oval(x, y, r * 2.3, r * 2.7, `rgba(255,206,104,${0.34 * a})`); oval(x, y, r, r * 1.3, `rgba(255,250,226,${a})`); };
  const VIS = ['200,226,255', '178,236,206', '255,190,190', '214,186,255'];
  const air = ({ now, p }) => {
    const v = cam(p, now); airSky(v, now, p.gold > 0.02 ? 1 : 0); if (p.gold > 0.02) lens(v, 0.6, () => { for (let r = 0; r < 7; r++) for (let n = 0; n < 30; n++) { const i = r * 30 + n, t = cl(p.gold * 1.6 - RN[(i * 7) % 500] * 0.6); if (t < 0.02) continue; spark(-420 + n * 44 + (r % 2) * 20, lerp(290, 34 + r * 27, t) + Math.sin(now * 0.8 + i) * 2, 1.7 + r * 0.35, t); } });
    airFloor(v, now, p.gold > 0.02 ? 1 : 0);
    lens(v, 1, () => {
      const circ = (side) => { if (p.gold > 0.02) for (let n = 0; n < 22; n++) { const t = (n / 22) * TAU + now * 0.12, b = Math.sin(t); if (b * side > 0 && n / 22 < p.gold) spark(TX + Math.cos(t) * 128, 176 + b * 66 - (n % 3) * 5, 2.6 + b * 0.8); } };
      hearers(now, { palm: p.palm });
      if (p.vis > 0.02) for (let n = 0; n < 24; n++) bodhisattva(VIS[n % 4], -190 + n * 17.5, 190 - 74 * ramp(p.vis, RN[n] * 0.5, 0.5 + RN[n] * 0.5) - (n % 3) * 15, now, { r: 6.5, seat: 0, bright: 0.45 });
      circ(-1); tower(now, p.br); circ(1);
      if (p.four > 0.02) for (let n = 0; n < 4; n++) bodhisattva('earth', 158 + n * 25 - (1 - p.four) * 40, 200 + (n % 2) * 7 + (1 - p.four) * 50, now, { r: 8.5, a: p.four, bright: 0.8 });
      bodhisattva('maitreya', p.mx, p.my, now, { r: p.mr });
    });
  };
  const petal = (x, y, k, r = 0, a = 1) => fade(a, () => put(x, y, k, () => { for (let q = 0; q < 5; q++) { const t = (q / 5) * TAU; oval(Math.cos(t) * 3.4, Math.sin(t) * 3.4, 3.3, 2.4, q % 2 ? '#ffffff' : '#fbe6e6', t); } oval(0, 0, 1.7, 1.7, '#f0b451'); }, r));
  /** 写在贝叶上的经，捆成一叠 */
  const leaves = (x, y, k, r = 0) => { glow(x, y, 34 * k, 0.7, '255,226,150'); put(x, y, k, () => { box(-20, -7, 40, 13, '#8a4a2a', 2); box(-18, -5, 36, 9, '#f0dcae', 1); for (let n = 0; n < 3; n++) limb([[-17, -3 + n * 3], [17, -3 + n * 3]], '#c9a66a', 0.7); for (const u of [-9, 9]) limb([[u, -7], [u, 6]], '#c2413c', 2); }, r); };
  const HX = -110, HY = 256;
  /** 最后一排的女人；w 她在做什么 */
  const woman = (now, w = 'look') => {
    const base = { sit: 1, seat: 12, legs: 'cross', k: 1 }, up = 0.5 + 0.5 * Math.sin(now * 0.8), o = {
      palm: { nod: 0.24, h1: [30, -40], h2: [22, -36] }, look: { nod: -0.06, h1: [24, -28], h2: [16, -26] }, believe: { nod: -0.16, h1: [28, -40], h2: [14, -48] }, turn: { nod: 0.24, h1: [28, -44], h2: [22, -42] },
      close: { nod: 0.2, h1: [23, -44], h2: [21, -42] }, shoulder: { nod: 0.2, face: -1, h1: [6, -56], h2: [20, -30] }, tuck: { nod: 0.24, h1: [14, -36], h2: [18, -26] }, think: { nod: 0.1, h1: [13, -46], h2: [18, -28] } }[w];
    person('laywoman', HX, HY, { ...base, ...o });
    if (w === 'palm') petal(HX + 32, HY - 46, 1.5, now * 0.2); if (w === 'look') petal(HX + 25, HY - 34, 1.2, 0.3); if (w === 'believe') { glow(HX + 8, HY - 40, 40, 0.5 + 0.3 * up, '255,232,170'); petal(HX + 30, HY - 46, 1.4, 0.2); }
    if (w === 'turn') petal(HX + 28, HY - 52, 1.7, Math.sin(now * 1.2) * 1.4); if (w === 'close') { glow(HX + 23, HY - 46, 30, 0.7, '255,232,170'); petal(HX + 24, HY - 51, 1, 0.2); } if (w === 'tuck') petal(HX + 9, HY - 41, 1.1, 0.4);
  };
  /** 天上的热闹：鼓、衣服、香炉、一层层的宝伞 */
  const fest = (now, a) => { if (a < 0.02) return; fade(a, () => {
    for (let n = 0; n < 5; n++) { const x = -40 + n * 66, b = Math.abs(Math.sin(now * 4 + n)); S.drum(x, 62 - (n % 2) * 26, 0.85, n % 2 ? '#3a979c' : '#c2413c'); for (let q = 1; q < 3; q++) curve(`rgba(255,240,200,${0.5 * (1 - b)})`, 1.6, () => { const r = 14 + q * 7 + b * 8; g.arc(x, 40 - (n % 2) * 26, r, -2.3, -0.85); }); }
    for (let n = 0; n < 7; n++) { const u = u1(now * 0.035 + n / 7), x = -230 + n * 112 + Math.sin(now * 0.7 + n) * 14, y = -190 + u * 330, q = Math.sin(now * 1.6 + n) * 6, c = ['#d9647a', '#5fa8a0', '#f0b451', '#8a74b8'][n % 4]; fade(Math.sin(Math.PI * u), () => { shape(c, () => { g.moveTo(x - 20, y); g.quadraticCurveTo(x - 4, y + 9 + q, x + 20, y - 3); g.quadraticCurveTo(x + 16 + q, y + 18, x + 24 + q, y + 34); g.quadraticCurveTo(x + 4, y + 22 + q, x - 14 + q, y + 38); g.quadraticCurveTo(x - 22, y + 18, x - 20, y); }); curve('#fbe6b8', 1.8, () => { g.moveTo(x + 24 + q, y + 34); g.quadraticCurveTo(x + 4, y + 22 + q, x - 14 + q, y + 38); }); }); }
    for (let n = 0; n < 4; n++) { const t = now * 0.22 + n * 1.57, x = 170 + Math.cos(t) * 210, y = -20 + Math.sin(t) * 26; for (let q = 0; q < 5; q++) { const u = u1(now * 0.3 + q / 5 + n * 0.2); oval(x - Math.cos(t + 1.5) * u * 10 + Math.sin(u * 6) * 4, y - 16 - u * 34, 3 + u * 5, 3 + u * 4, `rgba(240,236,255,${0.4 * (1 - u)})`); } shape('#d8a045', () => { g.moveTo(x - 11, y - 12); g.quadraticCurveTo(x - 10, y, x, y); g.quadraticCurveTo(x + 10, y, x + 11, y - 12); }); poly([[x - 6, y + 4], [x - 3, y - 1], [x + 3, y - 1], [x + 6, y + 4]], '#b8812f'); oval(x, y - 12, 11, 3, '#7a4a2a'); }
    for (let n = 0; n < 9; n++) { const y = -62 - n * 27 * a + Math.sin(now + n * 0.5) * 1.5, w = 36 - n * 1.6, x = TX + Math.sin(now * 0.5 + n * 0.4) * 2; limb([[x, y], [x, y + 25]], '#d8a045', 2); shape(['#c2413c', '#f0b451', '#3a979c'][n % 3], () => { g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 25, x + w, y); g.closePath(); }); limb([[x - w, y], [x + w, y]], '#fbe6b8', 2.4); for (let q = -3; q <= 3; q++) oval(x + (q * w) / 3.2, y + 4, 1.8, 2.6, '#fff6de'); spark(x - w - 9, y + 4, 2.4, 0.9); }
  }); };
  const airf = (q) => { const { now, p, B, s } = q, v = cam(p, now); air(q); lens(v, 1, () => { fest(now, p.fest);
    if (p.cx - 230 / p.z < HX + 40) { for (const [x, y, i] of [[-178, 238, 4], [-150, 232, 7], [-196, 254, 2]]) sitter(x, y, 0.9, i, { lay: 1 }); woman(now, B.p.w ?? 'look'); }
    if (p.fl > 0.02) for (let n = 0; n < 34; n++) { const u = u1(RN[n + 11] + now * (0.05 + RN[n] * 0.04)), x = -260 + RN[n + 70] * 860 + Math.sin(now * 0.8 + n) * 12, y = -120 + u * 400; if (x > HX - 34 && x < HX + 62 && y > 120) continue; petal(x, y, 0.9 + RN[n + 3] * 0.8, now * 0.5 + n, p.fl * Math.min(1, u * 6, (1 - u) * 6)); }
    if (B.set === 'air' && B.at.startsWith('落')) { const u = ramp(s, 0, 5); petal(250 + Math.sin(u * 9) * 14 * (1 - u), lerp(30, 176, u), 2, u * 5); } }); };
  const cosmos = (v, now) => { wash(['#0c1034', '#262a66', '#6a4a86']); lens(v, 0.14, () => stars(1, now)); };
  /** 灵鹫山：on 0 平常的山顶 → 1 琉璃地、金绳、宝树 */
  const hill = (v, now, o, z) => { const jewel = () => { wash(['#4a5fa8', '#9a9ad0', '#f3d6c4'], -140, 206); lens(v, 0.4, () => { ridge(206, 26, '#8a8fc8', 0.02, 2); }); lens(v, 1, () => { flat(206, '#3f8fb8'); flat(236, '#4aa0c4'); flat(272, '#5cb2d0'); for (let n = -14; n < 20; n++) { limb([[200 + n * 40, 206], [200 + n * 150, 420]], '#f3cf74', 2); } [212, 224, 242, 270, 312].forEach((y, i) => limb([[-1500, y], [1900, y]], '#f3cf74', 1.4 + i * 0.4)); for (let n = 0; n < 26; n++) { const q = 0.5 + 0.5 * Math.sin(now * 2 + n * 2); oval(-260 + RN[n + 5] * 900, 214 + RN[n + 44] * 90, 7 * q, 1.2, `rgba(236,252,255,${0.8 * q})`); }
      for (const [x, k] of [[-60, 1.25], [60, 1], [452, 1.2], [-190, 1.2], [570, 1.1]]) { tree(x, 236, k * 1.15, '#4fb0a0', '#378c84'); for (let n = 0; n < 12; n++) { const t = n * 2.4, d = 6 + (n / 12) * 30; oval(x + Math.cos(t) * d * k, 236 - 94 * k + Math.sin(t) * d * 0.8 * k, 3 * k, 3.4 * k, ['#e8505a', '#f6cf5a', '#f3f6ff', '#b58af0'][n % 4]); } } }); };
    const body = () => lens(v, 1, () => { listeners(-420, 200, 210, 18, 2, 0.5, now); S.seat(316, 236, 1); buddha(316, 146, now, { r: 21 }); monk('shariputra', 116, 250, { now, palm: 1 }); monk('ananda', 60, 254, { now, palm: 1 }); });
    if (o < 0.99) { S.peak(v, now, { time: 'day' }); body(); } if (o > 0.02) { g.save(); g.beginPath(); g.arc(200 + (316 - v.cx) * z, 138 + (146 - v.cy) * z, Math.max(1, Math.pow(o, 1.6) * 1500), 0, TAU); if (o < 0.97) g.clip(); jewel(); body(); g.restore(); } };
  const R = {
    /** 一级一级往上的光；最上面那个，离大光只差一步 */
    stair({ now, p }) { const v = cam(p, now); cosmos(v, now); lens(v, 1, () => { for (let n = 0; n < 9; n++) { const x = 6 + n * 40, y = 262 - n * 20; box(x - 22, y, 46, 7, '#8a74b8', 3); box(x - 22, y + 6, 46, 260, 'rgba(90,76,140,.5)'); } for (let n = 0; n < 46; n++) { const x = -300 + (n % 23) * 14, y = 264 - Math.floor(n / 23) * 14 - 40 * ramp(p.on, RN[n] * 0.5, 0.5 + RN[n] * 0.5); spark(x, y + Math.sin(now + n) * 2, 2.6); } for (let n = 0; n < 9; n++) { const u = ramp(p.on, n * 0.07, 0.4 + n * 0.07); bodhisattva(VIS[n % 4], 6 + (n - 1 + u) * 40, 244 - (n - 1 + u) * 20 - Math.sin(u * Math.PI) * 12, now, { r: 7 + n * 0.5, bright: 0.6 }); } buddha(396, 46, now, { r: 20, bright: 0.9 }); }); },
    /** 给吃的、穿的、住的 */
    gives({ now, p, B }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { S.leafhut(392, 232, 1.5); S.leafhut(40, 230, 1.1); tree(120, 230, 1.1); const st = B.p.x > p.x + 1 ? p.x / 7 : null; person('layman', p.x, 250, { step: st, h1: [34, -56], h2: [28, -52] }); S.bowl?.(p.x + 38, 194, 0.8, 1); person('poor', 236, 252, { face: -1, lean: 0.12, h1: [26, -56], h2: [22, -52] }); person('girl', 280, 254, { k: 0.72, face: -1, h1: [24, -60] }); person('woman2', 326, 250, { face: -1, h1: [24, -50], h2: [20, -46] }); S.cloth(302, 206, 0.7, '#d9647a', '#b54a60'); S.basket(p.x - 30, 256, 0.9, 0); for (let n = 0; n < 6; n++) oval(p.x - 41 + n * 4.4, 240 - (n % 2) * 4, 4.4, 4.4, n % 2 ? '#e0a040' : '#c9603a'); S.cloth(p.x - 66, 256, 0.9, '#5fa8a0', '#478880'); person('oldman', 392, 246, { k: 0.82, face: -1, h1: [18, -58], h2: [14, -56] }); }); },
    /** 有人指着他骂，他低着头站着 */
    insult({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'day' }); lens(v, 1, () => { const q = Math.sin(now * 6) * 3; person('man2', 110, 250, { lean: 0.16, h1: [36, -72 + q], h2: [10, -42] }); person('merchant', 60, 246, { lean: 0.1, h1: [30, -80 - q], h2: [10, -42] }); person('driver', 306, 250, { face: -1, lean: 0.14, h1: [35, -74 - q], h2: [10, -44] }); person('woman', 358, 246, { face: -1, h1: [14, -76], h2: [10, -72] }); person('layman', 208, 254, { nod: 0.34, h1: [15, -48], h2: [12, -46] }); for (let n = 0; n < 6; n++) { const u = u1(now * 0.6 + n / 6), L = n % 2; oval(L ? lerp(280, 226, u) : lerp(142, 192, u), 176 + Math.sin(n * 2) * 8 + u * u * 50, 2.6, 2.2, '#8a6a4a'); } }); },
    /** 夜里在树林中来回走 */
    pace({ now, p }) { const v = cam(p, now); S.forest(v, now, { time: 'night' }); lens(v, 1, () => { const t = now * 0.42, x = 200 + Math.sin(t) * 76, f = Math.cos(t) >= 0 ? 1 : -1; glow(200, 226, 150, 0.3, '170,190,255'); oval(200, 254, 112, 9, 'rgba(196,190,220,.28)'); person('layman', x, 254, { face: f, step: x / 7, nod: 0.12, h1: [16, -46], h2: [12, -44] }); S.cloth(330, 250, 0.9, '#8a86a8', '#6a6690'); }); },
    /** 坐着不动，日月在头上转过去，树长高 */
    still({ now, p, s }) { const v = cam(p, now), u = u1(s * 0.16), day = Math.sin(u * Math.PI * 2); wash(day > 0 ? ['#4a6fa8', '#a8b4c8', '#f3d0a4'] : ['#0e1236', '#2c3068', '#6a5488'], -140, 214); if (day <= 0) lens(v, 0.14, () => stars(1, now)); lens(v, 0.3, () => { const a = Math.PI + u1(u * 2) * Math.PI, x = 200 + Math.cos(a) * 210, y = 190 + Math.sin(a) * 170; glow(x, y, 80, 0.6, day > 0 ? '255,226,150' : '210,220,255'); oval(x, y, 14, 14, day > 0 ? '#fff0c4' : '#eef0ff'); ridge(214, 40, day > 0 ? '#8a94b4' : '#2f3466', 0.015, 2); }); lens(v, 1, () => { flat(226, day > 0 ? '#8fa070' : '#39466a'); const k = 0.7 + 1.3 * p.on; tree(292, 238, k, day > 0 ? '#5d8f5a' : '#33567a', day > 0 ? '#47744a' : '#284468'); tree(80, 234, 0.6 + 0.8 * p.on, day > 0 ? '#6f9f62' : '#39608a', day > 0 ? '#588650' : '#2c4a70'); glow(200, 206, 80, 0.5, '255,236,190'); S.cloth(200, 256, 1.2, '#d8c49a', '#b8a274'); person('layman', 200, 250, { sit: 1, seat: 10, legs: 'cross', nod: 0.05, h1: [14, -20], h2: [10, -20] }); for (let n = 0; n < 16; n++) { const q = u1(now * 0.16 + n / 16); oval(300 - q * 260 + Math.sin(q * 9 + n) * 12, 130 + q * 124, 2.6, 1.6, 'rgba(236,190,96,.9)', q * 8); } }); },
    /** 另一个人：在田边挑着水，忽然站住 */
    moment({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dawn', harsh: 0 }); lens(v, 1, () => { tree(330, 232, 1.2); S.leafhut(50, 230, 1.2); const o = p.on; glow(206, 196, 30 + 70 * o, 0.8 * o, '255,232,160'); person('farmer', 200, 252, { nod: -0.18 * o, h1: [lerp(18, 13, o), lerp(-40, -56, o)], h2: [-14, -44] }); S.basket(160, 256, 0.8, 0); for (let n = 0; n < 5; n++) limb([[148 + n * 6, 246], [144 + n * 8, 226 - (n % 2) * 5]], '#8fae5a', 2.4); if (o > 0.05) spark(208, 197, 4 * o, 1); }); },
    /** 一边是八十万亿劫堆成的山，另一边是那一刹那 */
    sides({ now, p }) { const v = cam(p, now), o = p.on; wash(['#33285e', '#86497a', '#d98a74', '#f6c690'], -140, 224); lens(v, 0.4, () => ridge(224, 24, '#6a4a78', 0.02, 3)); lens(v, 1, () => { flat(226, '#8a6a86'); flat(262, '#7a5a7a'); for (let r = 0; r < 9; r++) for (let n = 0; n < 11 - r; n++) { const x = 4 + n * 17 + r * 8.5, y = 246 - r * 14; if ((n + r) % 3 === 0) S.basket(x, y, 0.42, 0); else if ((n + r) % 3 === 1) S.cloth(x, y, 0.38, ['#d9647a', '#5fa8a0', '#f0b451'][r % 3], '#a8743c'); else { box(x - 8, y - 12, 16, 12, '#e2cfa6', 1); poly([[x - 10, y - 12], [x, y - 20], [x + 10, y - 12]], '#b8643c'); } } person('layman', 90, 122, { k: 0.5, sit: 1, seat: 10, legs: 'cross', h1: [14, -20] }); const r = 5 + o * 9; glow(330, 206, 40 + 150 * o, 0.5 + 0.5 * o, '255,232,160'); oval(330, 206, r, r * 1.25, '#fffbe6'); petal(330, 246, 1.8, 0.2); for (let n = 0; n < 18; n++) { const u = u1(now * 0.12 + n / 18), t = n * 2.4; oval(330 + Math.cos(t) * (14 + u * 120 * o), 206 + Math.sin(t) * (12 + u * 84 * o), 1.8, 1.8, `rgba(255,246,206,${(1 - u) * o})`); } }); },
    vision({ now, p }) { hill(cam(p, now), now, p.on, p.z); },
    /** 女人趴在云边往下看，山在很下面 */
    edge({ now, p }) { const v = cam(p, now); wash(['#3b7fa0', '#8fc4c4', '#e6e6c6'], -140, 260); lens(v, 0.5, () => { ridge(262, 40, '#8fb2b0', 0.02, 1); }); lens(v, 0.8, () => { flat(276, '#9ab87c'); poly([[190, 330], [246, 236], [270, 222], [318, 218], [340, 232], [420, 330]], '#8a7a6c'); poly([[270, 222], [318, 218], [340, 232], [420, 330], [330, 330]], '#a5948a'); oval(296, 222, 30, 5, '#c9bca0'); for (const x of [276, 288, 320]) tree(x, 224, 0.16); glow(306, 214, 22, 0.8, '255,226,150'); oval(306, 215, 2.4, 2.8, '#fffbe6'); }); lens(v, 1, () => { for (let n = 0; n < 16; n++) oval(-240 + n * 25 + Math.sin(now * 0.4 + n) * 2, 246 + RN[n] * 6, 34, 15, '#f6efe0'); box(-1500, 246, 1660, 300, '#f6efe0'); oval(156, 256, 34, 18, '#f6efe0'); oval(120, 274, 60, 24, '#fffaf0'); for (const [x, y, i] of [[6, 240, 4], [40, 234, 7], [-40, 242, 2]]) sitter(x, y, 0.9, i, { lay: 1 }); person('laywoman', 128, 250, { sit: 1, seat: 10, legs: 'cross', lean: 0.42, nod: 0.24, h1: [34, -12], h2: [22, -10] }); for (let n = 0; n < 12; n++) { const u = u1(RN[n] + now * 0.06); petal(60 + RN[n + 20] * 340 + Math.sin(now + n) * 8, 40 + u * 260, 1, now * 0.5 + n, Math.min(1, u * 6, (1 - u) * 6)); } }); },
    /** 肩上扛着经走路；on 路边的塔一座一座亮起来 */
    carry({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dawn', shift: now * 16, harsh: 0 }); lens(v, 1, () => { if (p.on > 0.02) [[20, 1], [96, 0.7], [312, 0.8], [400, 1.05], [-90, 0.8]].forEach(([x, k], i) => { const a = ramp(p.on, i * 0.14, 0.4 + i * 0.14); fade(a * 0.8, () => { glow(x, 170, 90, 0.5, '255,232,170'); S.stupa(x, 236 + (1 - a) * 14, k * 0.52, now, { shine: 0.4 }); }); }); glow(196, 176, 70, 0.6, '255,232,170'); leaves(180, 168, 1.05, -0.16); person('guide', 200, 254, { step: now * 4.4, h1: [2, -80], h2: [-10, -44] }); }); },
    /** 后来的人带着经走路 */
    later({ now, p, B }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dusk', harsh: 0.3 }); lens(v, 1, () => { S.figtree?.(300, 236, 0.9, now); person('traveller2', p.x, 254, { step: B.p.x > p.x + 1 ? p.x / 7 : null, lean: 0.12, nod: 0.08, h1: [16, -62], h2: [12, -60] }); leaves(p.x + 18, 188, 0.75); }); },
    /** 他歇脚的地方；on 塔立起来；w 佛从前在这里走过、坐过 */
    spot({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dusk', harsh: 0.3 }); lens(v, 1, () => { const o = p.on, w = p.w; if (o > 0.02) fade(o * (1 - w), () => { glow(260, 150, 130, 0.5, '255,232,170'); S.stupa(260, 240 + (1 - o) * 20, 0.85, now, { shine: 0.7 }); for (let n = 0; n < 14; n++) petal(206 + n * 8.4, 246 + (n % 3) * 4, 1.1, n); }); const ta = Math.max(1 - 2 * o, 2 * w - 1); if (ta > 0.02) fade(ta, () => tree(260, 238, 1.5, '#5f7f5a', '#486442')); if (w > 0.02) fade(w, () => { for (let n = 0; n < 9; n++) { const a = ramp(w, n * 0.08, 0.3 + n * 0.08); oval(70 + n * 20, 262 + (n % 2) * 6, 7, 2.6, `rgba(255,232,170,${0.85 * a})`); } buddha(264, 208, now, { r: 13, bright: 0.8 }); }); person('traveller2', 170, 252, { sit: 1, seat: 12, legs: 'cross', nod: 0.05, h1: [24, -34], h2: [18, -30] }); leaves(196, 222, 0.8, 0.05); person('woman2', 100, 254, { sit: 1, seat: 12, legs: 'cross', nod: -0.05, h1: [22, -40], h2: [18, -38] }); person('boy2', 62, 256, { k: 0.72, sit: 1, seat: 12, legs: 'cross', h1: [16, -22] }); }); },
  };
  for (const k of ['air', 'airUp', 'her', 'airM', 'her2', 'airTell', 'her3', 'airAny', 'her4', 'airV', 'her5', 'her6']) R[k] = airf;
  return R;
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
