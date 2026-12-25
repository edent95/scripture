// 《妙法莲华经》第 18 章（随喜功德品），「讲成故事」：听完的人回去讲给一个人听，一个传一个，传到第五十个，是个放羊的孩子，只听见一句，笑了。佛说，这一笑比有人送了八十年的金子还多。黄昏，孩子叫住一个过路的人，讲给第五十一个。
// 传话的人是谁，经文没有写名字（只说朋友、亲戚），正文里用「就当是」。佛和菩萨只画光；那一句话画成一点小光。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const FOLK18 = { gran: P('#a87048', '#e4ddd0', '#5f7f9a', '#46627c', '#f0d9a0', { veil: '#c9d6de', bun: 1 }), gran2: P('#96603c', '#e4ddd0', '#7a8f62', '#5e724a', '#f0d9a0', { veil: '#dfe0c4', bun: 1 }), grandpa: P('#a86f48', '#efeae2', '#3f7f7a', '#2f625e', '#f0d9a0', { top: '#5a9a92', beard: 1 }) };
const AIR = { cx: 200, cy: 150, z: 1, br: 1, mx: 226, my: 150, mr: 12, vis: 0, gold: 1, four: 1, palm: 0, c: 0 };
const WIDE = { cx: 200, cy: 160, z: 1.1 };
const START = {
  air: { ...AIR, z: 0.85 }, down: { ...WIDE, x: 60 }, well: { ...WIDE }, home: { cx: 200, cy: 190, z: 1.4 }, boat: WIDE, stall: WIDE, road: WIDE, chain: { cx: 90, cy: 200, z: 1.5, on: 0 }, rock: { ...WIDE, sm: 0 },
  airTwo: { ...AIR, cx: 260, z: 1.4 }, beings: { ...WIDE, on: 0 }, gifts: { ...WIDE, z: 1.2 }, years: { ...WIDE, on: 0 }, look: { ...WIDE, on: 0 }, teach: { ...WIDE, on: 0 }, airYes: { ...AIR, cx: 190, z: 1.3 },
  airSay: { ...AIR, cx: 250, z: 1.3 }, both: { ...WIDE, z: 1, on: 0 }, graze: { ...WIDE, sm: 1 }, airMe: { ...AIR, cx: 100, z: 1.2 },
  hall: { ...WIDE, x: 40 }, move: { ...WIDE, on: 0 }, lion: { ...WIDE, z: 1.3 }, call: { ...WIDE, on: 0 }, sweet: { ...WIDE, z: 1.3 }, airSee: { ...AIR, cx: 260, z: 1.6 },
  well2: WIDE, dusk: { ...WIDE, x: 330 }, meet: { ...WIDE, z: 1.4, on: 0 }, airEnd: { ...AIR, cx: 260, z: 1.3 },
};
export const BEATS = chain(START, [
  ['弥勒替大家问了一句', 'air', 7, { mx: 214, my: 144, mr: 14, cx: 230, cy: 150, z: 2 }],
  ['佛说，你想一个人。他听完了', 'air', 6, { br: 1.3, cx: 306, cy: 154, z: 2.2 }],
  ['就当是那个手里拿过花的女人', 'down', 9, { x: 226, cx: 220, cy: 176, z: 1.4 }],
  ['在井边，她讲给姐姐听', 'well', 8, { cx: 206, cy: 188, z: 1.9 }],
  ['晚上，姐姐讲给丈夫听', 'home', 7, { cx: 200, cy: 206, z: 2.1 }],
  ['第二天，丈夫在船上', 'boat', 6, { cx: 200, cy: 160, z: 1.6 }],
  ['朋友到了市场', 'stall', 6, { cx: 210, cy: 180, z: 1.6 }],
  ['卖布的走了很远的路', 'road', 7, { cx: 200, cy: 186, z: 1.6 }],
  ['一个传一个，话越传越短', 'chain', 10, { on: 1, cx: 240, cy: 150, z: 0.85 }],
  ['第五十个人，就当是一个', 'rock', 9, { sm: 1, cx: 206, cy: 176, z: 2.1 }],
  ['佛说，先把这个孩子放在一边', 'airTwo', 6, { mx: 236, cx: 296, cy: 154, z: 2 }],
  ['天上飞的，水里游的', 'beings', 9, { on: 1, cx: 200, cy: 150, z: 0.95 }],
  ['每一个，他都给金子', 'gifts', 8, { cx: 220, cy: 160, z: 1 }],
  ['他送了「整整八十年」', 'years', 10, { on: 1, cx: 214, cy: 176, z: 1.4 }],
  ['有一天他停下手', 'look', 8, { cx: 230, cy: 186, z: 1.9 }],
  ['金子帮不了这个忙', 'look', 7, { on: 1, cx: 130, cy: 186, z: 2.2 }],
  ['他就坐下来教他们', 'teach', 9, { on: 1, cx: 220, cy: 160, z: 1.1 }],
  ['佛问弥勒：这个人的福德', 'airYes', 6, { cx: 300, cy: 154, z: 2 }],
  ['「是的，世尊；是的，善逝。」', 'airYes', 6, { mx: 200, my: 146, mr: 14, cx: 190, cy: 152, z: 1.9 }],
  ['「阿逸多，我告诉你', 'airSay', 7, { br: 1.5, cx: 316, cy: 156, z: 2.7 }],
  ['一边是八十年的金子', 'both', 8, { cx: 100, cy: 166, z: 1.35 }],
  ['另一边，是那个坐在石头上', 'both', 8, { on: 0.5, cx: 312, cy: 172, z: 1.6 }],
  ['佛说：「还是这个随喜的人', 'both', 8, { on: 1, cx: 216, cy: 156, z: 0.95 }],
  ['那孩子不知道有人在说他', 'graze', 9, { cx: 190, cy: 166, z: 1.35 }],
  ['佛说，第五十个人都是这样', 'airMe', 8, { palm: 1, br: 1.3, cx: 170, cy: 146, z: 0.85 }],
  ['还有更小的事', 'hall', 8, { x: 112, cx: 160, cy: 180, z: 1.7 }],
  ['有人坐在那里听，看见后面', 'move', 8, { on: 1, cx: 190, cy: 200, z: 2.2 }],
  ['佛说，凭着那半个座位', 'lion', 7, { cx: 206, cy: 176, z: 1.6 }],
  ['有人在路上对朋友说', 'call', 8, { on: 1, cx: 200, cy: 180, z: 1.8 }],
  ['就这么一句话。他以后', 'sweet', 8, { cx: 214, cy: 172, z: 2.2 }],
  ['「你看，仅仅鼓励一个人', 'airSee', 6, { br: 1.3, cx: 290, cy: 152, z: 1.9 }],
  ['村子里，那个女人又去', 'well2', 8, { cx: 220, cy: 182, z: 1.7 }],
  ['太阳快下山了', 'dusk', 9, { x: 220, cx: 200, cy: 164, z: 1.1 }],
  ['路上有个人迎面走过来', 'meet', 8, { cx: 200, cy: 184, z: 1.7 }],
  ['那一句话，他还记得', 'meet', 8, { on: 1, cx: 206, cy: 186, z: 2.5 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, FOLK18), { airSky, airFloor, tower, poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, bodhisattva, listeners, sitter, walker, cam, ridge, flat, curve, shape, u1, tree, goat } = S;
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
  const airf = (q) => { air(q); if (q.p.c > 0.02) lens(cam(q.p, q.now), 1, () => bodhisattva('160,196,255', 176, lerp(206, 150, q.p.c), q.now, { r: 13 * q.p.c, a: q.p.c })); };
  /** 传来传去的那几句话：一点一点的小光，从嘴边到对方胸口；m 还剩几点 */
  const words = (x0, y0, x1, y1, now, m = 4) => { for (let n = 0; n < m; n++) { const u = u1(now * 0.22 + n / m), a = Math.min(1, u * 5, (1 - u) * 5); spark(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 12, 2.2, a); } };
  const heart = (x, y, a = 1) => { glow(x, y, 26, 0.7 * a, '255,232,160'); spark(x, y, 2.4, a); };
  const petal = (x, y, k) => put(x, y, k, () => { for (let q = 0; q < 5; q++) { const t = (q / 5) * TAU; oval(Math.cos(t) * 3.4, Math.sin(t) * 3.4, 3.3, 2.4, q % 2 ? '#ffffff' : '#fbe6e6', t); } oval(0, 0, 1.7, 1.7, '#f0b451'); });
  const wellhead = () => { oval(206, 236, 36, 10, '#8f8078'); box(172, 212, 68, 24, '#b5a498', 5); for (let n = 0; n < 5; n++) { box(173 + n * 13.6, 214, 12, 9, n % 2 ? '#a5948a' : '#c4b4a8', 2); box(179 + n * 12, 225, 11, 9, n % 2 ? '#c4b4a8' : '#a5948a', 2); } oval(206, 212, 34, 8, '#c4b4a8'); oval(206, 212, 26, 5.6, '#2f5a72'); for (const x of [170, 242]) limb([[x, 236], [x, 150]], '#8a5a34', 5); limb([[164, 152], [248, 152]], '#8a5a34', 5); };
  const pot = (x, y, k) => put(x, y, k, () => { shape('#b8643c', () => { g.moveTo(-6, -24); g.quadraticCurveTo(-18, -12, -8, 0); g.lineTo(8, 0); g.quadraticCurveTo(18, -12, 6, -24); }); oval(0, -24, 7, 2.4, '#8a4a2a'); });
  const village = (v, now, time) => { S.wildroad(v, now, { time, harsh: 0 }); lens(v, 1, () => { S.leafhut(50, 232, 1.4); S.leafhut(392, 230, 1.3); tree(318, 232, 1, '#6f9f62', '#588650'); wellhead(); }); };
  /** 放羊的山坡：孩子坐在石头上。sm 他听懂了、抬起头 */
  const pasture = (now, sm, x = 230) => { shape('#8fae6a', () => { g.moveTo(-1500, 246); g.quadraticCurveTo(200, 214, 1900, 246); g.lineTo(1900, 700); g.lineTo(-1500, 700); }); S.rock(x, 250, 1.7); for (const [a, b, k, f] of [[60, 256, 0.9, 1], [116, 248, 0.75, -1], [322, 258, 0.95, -1], [372, 250, 0.75, 1], [20, 276, 1, 1]]) goat(a + Math.sin(now * 0.2 + a) * 7, b, k, now, { go: 0.25, face: f, c: a % 3 ? '#f1e6d2' : '#b08a64', d: a % 3 ? '#cbb795' : '#8a6a4a' }); person('boy', x - 3, 252, { k: 0.8, face: -1, sit: 1, seat: 44, nod: lerp(0.16, -0.16, sm), h1: [18, -58], h2: [10, -56] }); limb([[x + 20, 254], [x + 27, 176]], '#8a5a34', 3); if (sm > 0.05) heart(x - 5, 188, sm); };
  const G = '#f0b451';
  const YOUNG = ['man', 'woman2', 'farmer', 'friend'];
  /** 收到东西的人：t 0 年轻 → 1 都老了 */
  const crowd = (now, t, o = {}) => { for (let n = 0; n < 5; n++) { const x = 226 + n * 42, y = 248 + (n % 2) * 8, old = { lean: 0.26, nod: 0.16, h1: [24, -44], h2: [18, -44] }, w = YOUNG[n % 4]; if (t < 0.98) fade(1 - t, () => person(w, x, y, { k: 0.94, face: -1, h1: [22, -56], h2: [18, -52], ...o })); if (t > 0.02) fade(t, () => { person(['oldman', 'gran', 'grandpa', 'gran2', 'dirtyman'][n], x, y, { k: 0.9, face: -1, ...old, ...o }); if (!o.sit) limb([[x - 23, y - 42], [x - 26, y]], '#8a5a34', 3.4); }); } };
  const R = {
    down({ now, p, B }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { poly([[-900, 236], [-60, 40], [-20, 24], [26, 40], [110, 236]], '#a5948a'); poly([[-20, 24], [26, 40], [110, 236], [30, 236]], '#8a7a6c'); curve('#d8c49a', 7, () => { g.moveTo(-10, 40); g.quadraticCurveTo(40, 90, 4, 130); g.quadraticCurveTo(-20, 180, 60, 236); }); glow(-20, 14, 70, 0.8, '255,226,150'); S.leafhut(388, 232, 1.4); tree(300, 230, 1); person('laywoman', p.x, 252, { step: B.p.x > p.x + 1 ? p.x / 7 : null, h1: [12, -58], h2: [-8, -42] }); petal(p.x + 9, 188, 1); }); },
    well({ now, p }) { const v = cam(p, now); village(v, now, 'day'); lens(v, 1, () => { const q = Math.sin(now * 2.2) * 5; person('laywoman', 150, 254, { nod: 0.04, h1: [28, -62 + q], h2: [22, -56 - q] }); person('woman', 262, 254, { face: -1, nod: -0.08, h1: [14, -50], h2: [10, -48] }); pot(292, 256, 1); words(166, 164, 256, 194, now, 7); heart(257, 196, 0.7); }); },
    home({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'night' }); lens(v, 1, () => { S.leafhut(200, 240, 2.6, 1); glow(204, 230, 130, 0.7, '255,200,120'); person('woman', 156, 254, { sit: 1, seat: 12, legs: 'cross', h1: [28, -42 + Math.sin(now * 2) * 4], h2: [18, -30] }); person('farmer', 256, 254, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.04, h1: [18, -28], h2: [14, -26] }); S.oil(206, 256, 1.1, now); words(174, 196, 246, 212, now, 5); heart(248, 214, 0.7); }); },
    boat({ now, p }) { const v = cam(p, now); S.ocean(v, now, { time: 'day', on: (w) => S.ship(200, w(200) + 6, 1.15, now, { rot: w.tilt(200), sail: 1, over: () => { person('farmer', -46, 0, { k: 0.72, sit: 1, seat: 10, h1: [26, -44 + Math.sin(now * 2) * 3], h2: [18, -34] }); person('friend', 44, 0, { k: 0.72, face: -1, sit: 1, seat: 10, h1: [18, -26] }); words(-30, -44, 36, -30, now, 4); } }) }); },
    stall({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'day' }); lens(v, 1, () => { person('woman2', 60, 244, { k: 0.9 }); person('merchant', 270, 246, { face: -1, nod: 0.02, h1: [14, -50], h2: [10, -48] }); box(226, 214, 110, 34, '#a8743c', 3); box(222, 209, 118, 8, '#c98f4e', 2); for (let n = 0; n < 5; n++) S.cloth(246 + n * 20, 210 - (n % 2) * 12, 0.62, ['#d9647a', '#5fa8a0', G, '#8a74b8', '#f3ead9'][n], ['#b54a60', '#478880', '#c9913d', '#6a5690', '#d3c4a4'][n]); person('friend', 166, 254, { h1: [30, -64 + Math.sin(now * 2) * 4], h2: [16, -44] }); words(182, 166, 260, 190, now, 3); }); },
    road({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dawn', harsh: 0.4 }); lens(v, 1, () => { person('merchant', 156, 252, { h1: [28, -62 + Math.sin(now * 2) * 3], h2: [-8, -42] }); limb([[128, 196], [150, 180]], '#8a5a34', 3); S.cloth(126, 212, 0.8, '#d9647a', '#b54a60'); person('traveller', 248, 254, { face: -1, h1: [22, -54], h2: [10, -44] }); limb([[226, 200], [224, 254]], '#8a5a34', 3.4); words(172, 164, 240, 194, now, 2); }); },
    /** 弯弯曲曲一条路，五十个人站成一长串，那点光一个一个传过去，越传越小 */
    chain({ now, p }) { const v = cam(p, now); wash(['#3b7fa0', '#8fc4c4', '#f4e2b0'], -140, 130); lens(v, 0.4, () => ridge(120, 26, '#8fb2a8', 0.02, 4)); lens(v, 1, () => { flat(116, '#9ab87c'); flat(180, '#a8c284'); const at = (u) => [70 + u * 330 * (1 - 0.25 * u) + Math.sin(u * 8) * 62 * (1 - u * 0.7), lerp(262, 128, Math.pow(u, 0.75)), lerp(0.95, 0.26, Math.pow(u, 0.7))]; for (let n = 60; n >= 0; n--) { const [x, y, k] = at(n / 60); oval(x, y + 2, 34 * k, 7 * k, '#d8c49a'); } for (let n = 49; n >= 0; n--) { const [x, y, k] = at(n / 49); walker(x, y, k, (n * 5 + (n >> 2)) % 7, { lay: 1, face: n % 2 ? -1 : 1 }); if (n / 49 < p.on) spark(x, y - 34 * k, 2.4 * k + 0.4, 0.8); } const u = p.on, [x, y, k] = at(u); glow(x, y - 40 * k, 60 * k, 0.9, '255,232,160'); spark(x, y - 40 * k, lerp(7, 1.8, u)); }); },
    rock({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { pasture(now, p.sm); person('traveller2', 158, 254, { h1: [26, -62 + Math.sin(now * 2) * 3], h2: [-6, -42] }); if (p.sm < 0.9) words(174, 168, 220, 188, now, 1); }); },
    /** 天上、水里、地上，什么都有；on 金子落到每一个面前 */
    beings({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { flat(262, '#5aa6b8'); for (let n = 0; n < 9; n++) { const x = -60 + n * 66 + Math.sin(now * 0.6 + n) * 10, y = 282 + (n % 3) * 9; put(x, y, 1, () => { oval(0, 0, 12, 5, ['#e8a05a', '#d9647a', '#f0d9a0'][n % 3]); poly([[-10, 0], [-19, -6], [-19, 6]], '#c9803a'); }); } for (let n = 0; n < 8; n++) { const x = -20 + n * 60 + Math.sin(now * 0.4 + n) * 14, y = 50 + (n % 3) * 20, f = Math.sin(now * 7 + n) * 8; curve('#fdf6e6', 3.4, () => { g.moveTo(x - 13, y - f); g.quadraticCurveTo(x - 5, y - 3, x, y); g.quadraticCurveTo(x + 5, y - 3, x + 13, y - f); }); } person('richman', 62, 248, { h1: [32, -72], h2: [26, -66] }); S.ox(150, 248, 0.85, now, { face: -1 }); goat(212, 252, 0.9, now, { face: -1 }); S.deer(258, 246, 0.8); person('poor', 306, 250, { face: -1, k: 0.94, h1: [22, -56] }); person('girl', 344, 252, { face: -1, k: 0.7 }); curve('#5f8f5a', 6, () => { g.moveTo(372, 254); g.quadraticCurveTo(384, 244, 394, 254); g.quadraticCurveTo(404, 262, 416, 250); }); for (let n = 0; n < 40; n++) { const u = u1(RN[n] + now * 0.16), x = 90 + RN[n + 30] * 330 * p.on; oval(lerp(92, x, u), 176 - Math.sin(u * Math.PI) * 90 + u * 66, 3, 3, `rgba(255,214,110,${p.on * Math.min(1, (1 - u) * 5)})`); } }); },
    gifts({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'day', hall: 0, pondAt: 900 }); lens(v, 1, () => { S.mansion(60, 230, 0.9); S.mansion(190, 226, 0.7); S.mansion(300, 226, 0.75); S.mansion(420, 230, 0.95); S.greatcart(320, 256, 0.62, now, { go: 0 }); S.chest(92, 256, 0.9, 1); S.chest(40, 262, 0.9, 3); person('richman', 142, 254, { h1: [36, -60], h2: [30, -56] }); person('woman2', 204, 256, { face: -1, h1: [26, -58], h2: [22, -54] }); box(168, 192, 18, 6, G, 2); oval(177, 191, 7, 4, '#ffe19a'); }); },
    /** 日月飞快地转，排队的人一头黑发慢慢变白 */
    years({ now, p, s }) { const v = cam(p, now), day = Math.sin(s * 1.6); wash(day > 0 ? ['#3b7fa0', '#a8ccc0', '#f4e2b0'] : ['#4a3f7a', '#a0688c', '#f3b08a'], -140, 220); lens(v, 0.3, () => { const a = Math.PI + u1(s * 0.255) * Math.PI, x = 200 + Math.cos(a) * 200, y = 190 + Math.sin(a) * 160; glow(x, y, 70, 0.6, '255,236,180'); oval(x, y, 13, 13, '#fff0c4'); ridge(222, 30, day > 0 ? '#8fb2a8' : '#8a6a98', 0.016, 3); }); lens(v, 1, () => { flat(228, '#c9b98a'); S.mansion(20, 230, 0.8); const t = ramp(p.on, 0.2, 0.9); fade(1 - t, () => person('richman', 130, 254, { h1: [34, -58], h2: [28, -54] })); if (t > 0.02) fade(t, () => person('richman2', 130, 254, { h1: [34, -56], h2: [28, -52], lean: 0.08 })); S.chest(86, 258, 0.9, 1); crowd(now, t); for (let n = 0; n < 6; n++) { const u = u1(now * 0.3 + n / 6); oval(lerp(166, 400, u), 198 - Math.sin(u * Math.PI) * 30, 3, 3, 'rgba(255,214,110,.95)'); } }); },
    look({ now, p }) { const v = cam(p, now); wash(['#4a3f7a', '#a0688c', '#f3b08a', '#fbe0b0'], -140, 220); lens(v, 0.3, () => { glow(300, 180, 100, 0.6, '255,226,160'); oval(300, 180, 16, 16, '#fff0c4'); ridge(222, 30, '#8a6a98', 0.016, 3); }); lens(v, 1, () => { flat(228, '#c0a08a'); S.mansion(20, 230, 0.8, { night: 0 }); S.chest(86, 258, 0.9, 1, 0); person('richman2', 130, 254, { nod: lerp(0.04, 0.2, p.on), h1: [lerp(18, 13, p.on), lerp(-42, -62, p.on)], h2: [10, -44] }); crowd(now, 1); if (p.on > 0.05) heart(136, 196, p.on); }); },
    /** 他坐下来讲；on 每个人心口的暗影散了，亮起来 */
    teach({ now, p }) { const v = cam(p, now); wash(['#3b7fa0', '#a8ccc0', '#f8e6bc'], -140, 220); lens(v, 0.3, () => { glow(320, 60, 100, 0.6, '255,236,180'); oval(320, 60, 15, 15, '#fff2cc'); ridge(222, 30, '#8fb2a8', 0.016, 3); }); lens(v, 1, () => { flat(226, '#b8c48a'); tree(100, 236, 1.9, '#5d9a62', '#47804e'); S.cloth(118, 254, 1.3); person('richman2', 118, 248, { sit: 1, seat: 12, legs: 'cross', h1: [28, -46 + Math.sin(now * 1.6) * 4], h2: [16, -30] }); for (let r = 0; r < 3; r++) for (let n = 0; n < 9; n++) { const i = r * 9 + n, x = 190 + n * 30 + r * 11, y = 240 + r * 15, a = ramp(p.on, 0.4 + RN[i] * 0.12, 0.6 + RN[i] * 0.12); sitter(x, y, 0.72 + r * 0.1, i, { lay: 1, face: -1, bow: 0.4 * (1 - a) }); if (a < 0.98) oval(x, y - 16 - a * 26, 7 + a * 8, 6 + a * 5, `rgba(60,50,86,${0.6 * (1 - a)})`); if (a > 0.05) spark(x, y - 16, 2.3, a); } }); },
    /** 左边八十年的东西和亮起来的人，右边山坡上的孩子；on 孩子那点光越来越亮 */
    both({ now, p }) { const v = cam(p, now); wash(['#3b7fa0', '#8fc4c4', '#f4e2b0'], -140, 224); lens(v, 0.4, () => ridge(224, 26, '#8fb2a8', 0.018, 3)); lens(v, 1, () => { flat(226, '#b8b88a'); S.mansion(-40, 230, 0.9); S.mansion(60, 228, 0.75); S.mansion(150, 228, 0.6); S.greatcart(56, 254, 0.5, now, {}); S.chest(130, 252, 0.8, 1); S.chest(-20, 258, 0.9, 2); for (let n = 0; n < 11; n++) { const x = -50 + n * 22, y = 274 + (n % 2) * 6; sitter(x, y, 0.62, n, { lay: 1 }); spark(x, y - 14, 1.8); } if (p.on > 0.02) glow(327, 188, 40 + 170 * p.on, 0.9 * p.on, '255,232,150'); shape('#8fae6a', () => { g.moveTo(216, 700); g.quadraticCurveTo(230, 236, 330, 232); g.quadraticCurveTo(900, 226, 1900, 250); g.lineTo(1900, 700); }); S.rock(330, 250, 1.7); goat(276, 262, 0.8, now, { go: 0.2 }); goat(394, 258, 0.85, now, { go: 0.2, face: -1, c: '#b08a64', d: '#8a6a4a' }); person('boy', 327, 252, { k: 0.8, face: -1, sit: 1, seat: 44, nod: -0.16, h1: [18, -58], h2: [10, -56] }); heart(325, 188); spark(325, 188, 2.4 + 5 * p.on); }); },
    graze({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => pasture(now, 1)); },
    /** 寺院门口，站着听了一会儿的人 */
    hall({ now, p, B }) { const v = cam(p, now); S.garden(v, now, { time: 'day', hall: 0, pondAt: 900 }); lens(v, 1, () => { box(180, 126, 250, 110, '#ead3a4'); box(196, 140, 218, 96, '#8a5a4a'); glow(350, 190, 80, 0.7, '255,214,140'); S.vault(168, 442, 128, 38, '#c4633f', '#9f4a30'); for (const x of [186, 262, 344, 424]) box(x - 6, 128, 12, 108, '#f3e2bc', 2); limb([[168, 238], [442, 238]], '#c9a66a', 6); monk('kashyapa', 384, 236, { now, k: 0.82, face: -1 }); for (let n = 0; n < 5; n++) sitter(220 + n * 28, 236, 0.76, n * 2, { lay: n % 2 }); person('merchant', p.x, 252, { step: B.p.x > p.x + 1 ? p.x / 7 : null, nod: -0.04, h1: [14, -46], h2: [-6, -42] }); words(366, 186, 140, 184, now, 5); }); },
    /** 挪一挪，让出半个座位 */
    move({ now, p }) { const v = cam(p, now), o = p.on; wash(['#8a5a4a', '#b87f5a', '#e2b07c'], 0, 228); lens(v, 1, () => { for (let n = -12; n < 18; n++) box(n * 104 - 6, -300, 12, 530, '#e8cfa0'); flat(226, '#c08a5c'); limb([[-1500, 226], [1900, 226]], '#9a6a44', 4); for (const [x, i] of [[330, 2], [366, 5], [300, 7]]) sitter(x, 240, 0.9, i, { lay: i % 2 }); box(136, 250, 110, 11, '#c2413c', 4); box(136, 250, 110, 3, G, 1); person('farmer', lerp(188, 218, ramp(o, 0, 0.45)), 254, { sit: 1, seat: 12, legs: 'cross', face: o < 0.75 ? -1 : 1, nod: 0.04, h1: [lerp(16, 26, Math.sin(cl(o) * Math.PI)), -26], h2: [12, -24] }); const d = ramp(o, 0.5, 0.95); if (d < 0.6) person('oldman', lerp(96, 150, cl(d / 0.5)), 256, { lean: 0.1, step: o > 0.48 && d < 0.5 ? now * 5 : null, h1: [20, -46] }); else person('oldman', 162, 254, { sit: 1, seat: 12, legs: 'cross', h1: [16, -26], h2: [12, -24] }); }); },
    lion({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { glow(210, 176, 110, 0.6, '255,226,150'); S.lionseat(210, 250, 1.25, now, 1); person('prince2', 206, 234, { sit: 1, seat: 27, h1: [24, -44], h2: [16, -40] }); person('layman', 100, 252, { lean: 0.1, h1: [18, -58], h2: [14, -56] }); person('lady', 318, 250, { face: -1, h1: [18, -58], h2: [14, -56] }); }); },
    call({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'day' }); lens(v, 1, () => { const o = p.on, q = Math.sin(now * 4) * 5; person('friend', 236, 252, { face: -1, h1: [28, -78 + q], h2: [-22, -66] }); person('man', lerp(116, 164, o), 254, { step: o > 0.03 && o < 0.95 ? now * 5 : null, nod: -0.04, h1: [18, -50] }); words(222, 166, 176, 190, now, 2); person('woman2', 350, 244, { k: 0.9 }); }); },
    /** 他说话，气息像青莲花 */
    sweet({ now, p }) { const v = cam(p, now); S.garden(v, now, { time: 'day', hall: 0, pondAt: 330 }); lens(v, 1, () => { person('friend', 156, 252, { h1: [24, -60 + Math.sin(now * 2) * 3], h2: [12, -46] }); person('lady', 300, 252, { face: -1, nod: -0.1, h1: [12, -56], h2: [10, -54] }); for (let n = 0; n < 7; n++) { const u = u1(now * 0.09 + n / 7), a = Math.min(1, u * 5, (1 - u) * 4); fade(a, () => put(178 + u * 104, 166 - Math.sin(u * 5 + n) * 13, 0.5 + u * 0.55, () => { for (const [r, c] of [[-1, '#5a84d8'], [1, '#5a84d8'], [-0.5, '#86aef0'], [0.5, '#86aef0'], [0, '#c4dcff']]) oval(Math.sin(r) * 7, -Math.cos(r) * 7, 3.2, 8, c, r); oval(0, 0, 3, 2, '#ffe19a'); })); } }); },
    well2({ now, p }) { const v = cam(p, now); village(v, now, 'dawn'); lens(v, 1, () => { const q = u1(now * 0.16), y = 186 + Math.abs(q - 0.5) * 48; g.save(); g.beginPath(); g.rect(160, 100, 100, 112); g.clip(); limb([[206, 152], [206, y - 18]], '#d8c49a', 2); pot(206, y + 6, 0.8); g.restore(); person('laywoman', 268, 254, { face: -1, lean: 0.12, h1: [40, -74 + Math.sin(now * 2) * 6], h2: [36, -62 - Math.sin(now * 2) * 6] }); pot(306, 258, 1); }); },
    dusk({ now, p, B }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dusk', harsh: 0 }); lens(v, 1, () => { const st = Math.abs(B.p.x - p.x) > 1 ? 1 : 0; for (let n = 0; n < 5; n++) goat(p.x - 54 - n * 40, 250 + (n % 2) * 10, 0.85, now + n, { go: st, face: -1, c: n % 3 ? '#e6c8b0' : '#a07a5a', d: n % 3 ? '#c09a84' : '#7a5a44' }); person('boy', p.x, 254, { k: 0.8, face: -1, step: st ? p.x / 6 : null, h1: [20, -58] }); limb([[p.x - 17, 196], [p.x - 20, 254]], '#7a4a2e', 3); heart(p.x - 3, 198, 0.7); }); },
    /** 孩子叫住过路的人；on 他把那一句讲出来 */
    meet({ now, p, B, s }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dusk', harsh: 0 }); lens(v, 1, () => { const first = B.at.startsWith('路上'), u = first ? ramp(s, 0, 4.5) : 1, x = lerp(60, 158, u); for (const [a, b, f] of [[300, 252, -1], [340, 260, 1], [378, 250, -1]]) goat(a, b, 0.85, now, { go: 0.2, face: f, c: '#e6c8b0', d: '#c09a84' }); person('traveller', x, 254, { lean: lerp(0.22, 0.04, u), nod: lerp(0.24, 0.06, u), step: u < 0.98 ? x / 7 : null, h1: [24, -48], h2: [-6, -40] }); limb([[x + 23, 206], [x + 26, 256]], '#7a4a2e', 3.4); const w = first ? Math.sin(now * 6) * 6 * u : 0; person('boy', 238, 254, { k: 0.8, face: -1, nod: -0.16, h1: [28, (first ? -88 : -62) + w], h2: [10, -44] }); if (p.on > 0.03) { glow(200, 188, 80, 0.6 * p.on, '255,232,160'); words(224, 184, 168, 194, now, 1); heart(236, 202, p.on); heart(164, 194, ramp(p.on, 0.6, 1)); } }); },
  };
  for (const k of ['air', 'airTwo', 'airYes', 'airSay', 'airMe', 'airSee', 'airEnd']) R[k] = airf;
  return R;
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
