// 《妙法莲华经》第 15 章（从地踊出品），「讲成故事」：佛说这个世界自己有人传经；大地裂开，涌出数不清的金色菩萨；弥勒数不过来，也想不通，四十多年怎么教得出这么多人，像二十五岁的人指着百岁老人说是自己的儿子。
// 佛和菩萨只画光：涌出来的人是无数小金光，弥勒是一团玫红的光。法会在半空中的宝塔前，脚下是大地。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: cloth, edge: '#f4cf7d', cloth, shade, sash, gown: 1, ...more });
const FOLK15 = {
  youngdad: P('#a87048', '#17121a', '#f3ead9', '#d3c6aa', '#3a6f8a', { top: '#c8503f', gown: 0 }),
  oldson: P('#a07255', '#f4f0e8', '#c9a86a', '#a5864c', '#8a5a34', { top: '#d8bc84', beard: 1 }), oldson2: P('#96664a', '#ece6da', '#8f9aa8', '#707c8a', '#5a4a3a', { top: '#a9b4c0', beard: 1, bun: 1 }), oldson3: P('#a8714a', '#f0ece2', '#b57a5a', '#935e42', '#f0d9a0', { top: '#cc9674', beard: 1, turban: '#f3ead9' }),
};
const AIR = { cx: 200, cy: 150, z: 1, br: 1, mx: 196, my: 178, mr: 10, vis: 0, gold: 0, four: 0, palm: 0 };
const G1 = { ...AIR, gold: 1, four: 1 };
const LAND = { cx: 200, cy: 170, z: 1, crack: 0, rise: 0 };
const START = {
  air: { ...AIR, vis: 0.4, z: 0.9 }, airNo: { ...AIR, vis: 1, cx: 270, z: 1.4 }, land: { ...LAND, z: 0.9 }, cleft: { cx: 200, cy: 170, z: 1.2, open: 0.3, up: 0 }, under: { cx: 200, cy: 150, z: 1, up: 0 }, way: { cx: 200, cy: 150, z: 1, up: 0 },
  airRise: { ...AIR, gold: 0.1, z: 0.8 }, airLong: { ...AIR, gold: 0.8, cx: 100, z: 1 }, airFour: { ...G1, four: 0.4, cx: 220, z: 1.3 }, endless: { cx: 200, cy: 170, z: 1.4, far: 0.45 }, sticks: { cx: 200, cy: 170, z: 1.4, n: 0.1 }, holes: { ...LAND, crack: 1, rise: 0, z: 1.1 },
  airAsk: { ...G1, cx: 200, z: 1.5 }, trees: { cx: 200, cy: 150, z: 0.95, hush: 0 }, airQuiet: { ...G1, z: 0.8 }, airSay: { ...G1, cx: 300, z: 1.6 }, teachAll: { cx: 200, cy: 150, z: 1.1, n: 0 }, under2: { cx: 200, cy: 150, z: 1.5, up: 0 }, gaya: { cx: 200, cy: 150, z: 1, x: 40, on: 0 }, gaya2: { cx: 160, cy: 160, z: 1.1, x: 40, on: 0 },
  airStun: { ...G1, cx: 230, z: 1.6 }, street: { cx: 200, cy: 170, z: 1.2, pt: 0, nod: 0, buzz: 0 }, airEnd: { ...G1, cx: 200, z: 1.3 }, lotusSea: { cx: 200, cy: 160, z: 1.3 }, later: { cx: 200, cy: 170, z: 1.3 },
};
export const BEATS = chain(START, [
  ['从别的世界来的菩萨都站了起来', 'air', 7, { vis: 1, cx: 150, cy: 144, z: 0.95 }],
  ['弥勒也在旁边', 'air', 6, { mx: 200, my: 160, mr: 12, cx: 204, cy: 160, z: 2.1 }],
  ['够了，善男子们', 'airNo', 6, { br: 1.3, cx: 314, cy: 154, z: 2.3 }],
  ['有人？弥勒往四周看了看', 'airNo', 7, { br: 1, mx: 200, my: 160, mr: 12, cx: 150, cy: 150, z: 0.95 }],
  ['佛的话刚说完', 'land', 5, { cx: 200, cy: 166, z: 1.05 }],
  ['在他们脚下很远的地方', 'land', 7, { crack: 0.2, cx: 190, cy: 176, z: 1.7 }],
  ['接着是第二道，第十道', 'land', 8, { crack: 1, cx: 200, cy: 160, z: 0.85 }],
  ['他们从缝里升上来', 'cleft', 8, { open: 1, up: 1, cx: 200, cy: 150, z: 1 }],
  ['他们一直都在，就住在大地底下', 'under', 9, { up: 0.5, cx: 200, cy: 170, z: 0.9 }],
  ['有的后面跟着一大群同伴', 'way', 8, { up: 1, cx: 200, cy: 150, z: 1.15 }],
  ['他们升到宝塔前', 'airRise', 9, { gold: 0.75, cx: 250, cy: 140, z: 0.82 }],
  ['一个行完礼，又来一个', 'airLong', 8, { gold: 1, cx: 60, cy: 150, z: 0.8 }],
  ['可是佛用了神力', 'airLong', 7, { cx: 60, cy: 180, z: 1.6 }],
  ['最前面站着四位', 'airFour', 7, { four: 1, cx: 208, cy: 170, z: 1.8 }],
  ['他们又问，这里的人听不听话', 'airFour', 6, { cx: 206, cy: 184, z: 2.6 }],
  ['佛说，他很好', 'airFour', 6, { br: 1.3, cx: 296, cy: 156, z: 2 }],
  ['弥勒在一边听着', 'airFour', 6, { br: 1, mx: 172, my: 146, mr: 12, cx: 176, cy: 164, z: 2 }],
  ['弥勒去过很多地方', 'endless', 7, { cx: 200, cy: 184, z: 1.8 }],
  ['他试着数。前面一排', 'endless', 9, { far: 1, cx: 200, cy: 128, z: 0.8 }],
  ['他说，就算有人拿着竹签', 'sticks', 9, { n: 1, cx: 210, cy: 170, z: 1.05 }],
  ['往下看，大地上到处都是', 'holes', 7, { cx: 190, cy: 176, z: 1.4 }],
  ['他把心里的话都问了出来', 'airAsk', 6, { mx: 226, my: 150, mr: 13, cx: 236, cy: 152, z: 2.1 }],
  ['宝树底下坐着许多佛', 'trees', 8, { cx: 190, cy: 168, z: 1.35 }],
  ['你们稍等片刻', 'trees', 6, { hush: 1, cx: 268, cy: 170, z: 2 }],
  ['大家都转过去，望着那座塔', 'airQuiet', 6, { cx: 220, cy: 146, z: 0.95 }],
  ['佛叫了弥勒的另一个名字', 'airSay', 6, { br: 1.4, cx: 296, cy: 154, z: 2.2 }],
  ['这些菩萨都是我的儿子', 'airSay', 8, { br: 1.7, cx: 180, cy: 146, z: 0.85 }],
  ['他说，他们都是他从头教起来的', 'teachAll', 8, { n: 1, cx: 200, cy: 160, z: 1.2 }],
  ['他们不爱热闹', 'under2', 8, { cx: 200, cy: 176, z: 1.15 }],
  ['佛又说，他是在伽耶城外', 'gaya', 7, { x: 292, cx: 270, cy: 150, z: 1.2, on: 1 }],
  ['很久以前？弥勒听糊涂了', 'airStun', 6, { mx: 210, my: 158, mr: 12, cx: 212, cy: 158, z: 2.5 }],
  ['佛年轻的时候是一位王子', 'gaya2', 9, { x: 292, cx: 190, cy: 156, z: 0.95 }],
  ['四十多年，教得出这么多人吗', 'endless', 7, { far: 1, cx: 190, cy: 140, z: 1.05 }],
  ['弥勒打了一个比方', 'street', 6, { cx: 142, cy: 172, z: 1.9 }],
  ['他指着几位老人对大家说', 'street', 7, { pt: 1, cx: 206, cy: 172, z: 1.45 }],
  ['老人们一百岁了', 'street', 7, { nod: 1, cx: 268, cy: 172, z: 2 }],
  ['街上的人都站住了', 'street', 7, { buzz: 1, cx: 200, cy: 164, z: 1.05 }],
  ['弥勒说，他自己是信的', 'airEnd', 6, { mx: 226, my: 156, mr: 12, cx: 250, cy: 156, z: 1.9 }],
  ['他担心的是以后的人', 'later', 7, { cx: 210, cy: 176, z: 1.7 }],
  ['那些金色的菩萨合着手掌', 'lotusSea', 8, { cx: 200, cy: 170, z: 1.05 }],
  ['为了消除疑惑', 'airEnd', 6, { mx: 226, my: 150, mr: 13, cx: 222, cy: 150, z: 2.6 }],
  ['弥勒问完了', 'airEnd', 8, { cx: 220, cy: 142, z: 0.8 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, FOLK15), { airSky, airFloor, tower, poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, walker, cam, ridge, flat, curve, u1, tree, rift } = S;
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
  /** 从半空往下看的大地：山、河、田；crack 裂开多少，rise 光升起来多少 */
  const CR = [[196, 196, 130], [60, 214, 150], [330, 218, 140], [130, 250, 170], [276, 256, 180], [-60, 190, 110], [430, 188, 120], [10, 270, 170], [400, 276, 170], [540, 226, 130], [-150, 236, 140]];
  const land = ({ now, p }) => { const v = cam(p, now); wash(['#4f8fae', '#a8cdc8', '#eadfb8'], -60, 150); lens(v, 0.35, () => ridge(142, 26, '#8aa6b8', 0.02, 2)); lens(v, 0.7, () => ridge(156, 16, '#6f9484', 0.024, 1)); lens(v, 1, () => {
    flat(158, '#a9b878'); const F = ['#bcc682', '#96aa6a', '#d3c588', '#a3b574', '#c8bb7a']; for (let r = 0; r < 6; r++) { const y = 160 + r * r * 4.2 + r * 5, h = 9 + r * 8.4, w = 60 + r * 26; for (let n = -8; n < 12; n++) poly([[n * w + r * 17, y], [n * w + w * 0.94 + r * 17, y], [n * w + w * 0.98 + r * 22, y + h * 0.94], [n * w + r * 20, y + h * 0.94]], F[(n * 3 + r * 2 + 90) % 5]); }
    curve('#5aa6b4', 13, () => { g.moveTo(-600, 214); g.bezierCurveTo(-200, 190, -20, 240, 120, 222); g.bezierCurveTo(250, 206, 240, 176, 330, 172); g.bezierCurveTo(420, 168, 600, 176, 1000, 160); }); for (let n = 0; n < 14; n++) tree(-240 + n * 64 + RN[n] * 30, 178 + RN[n + 9] * 70, 0.16 + RN[n + 9] * 0.2, '#4f8a5e', '#3d734c'); for (const [x, y] of [[84, 192], [96, 194], [300, 204], [312, 206], [-40, 220]]) S.hut(x, y, 0.2);
    CR.forEach(([x, y, w], i) => { const o = ramp(p.crack, i * 0.075, i * 0.075 + 0.2); if (o > 0.02) { rift(x, y, w * o, 0.9 * o); poly([[x - 16 * o, y], [x + 16 * o, y], [x + 40 * o, y - 150 * o], [x - 40 * o, y - 150 * o]], `rgba(255,226,150,${0.13 * o})`); if (p.crack > 0.3) for (let n = 0; n < 5; n++) { const u = u1(now * 0.13 + n / 5 + i * 0.13); spark(x + (RN[n + i * 5] - 0.5) * w * 0.4, y - u * 150, 1.7, o * Math.sin(Math.PI * u)); } } });
  }); };
  /** 大地底下：上面一层土壳，下面是很大的虚空，金光住在里面 */
  const under = ({ now, p }) => { const v = cam(p, now); wash(['#141a44', '#2a2a66', '#5a4684'], 40, 280); lens(v, 0.3, () => S.stars(0.7, now)); lens(v, 0.6, () => { for (let n = 0; n < 60; n++) spark(-340 + RN[n + 21] * 1080, 96 + RN[n + 121] * 170 + Math.sin(now * 0.6 + n) * 3, 1.6 + RN[n] * 1.1, 0.8); }); lens(v, 1, () => {
    box(-1600, -900, 3600, 936, '#7fb0b8'); box(-1600, 18, 3600, 20, '#8fae6a'); const q = [[-1600, 34]], b = []; for (let n = -40; n <= 48; n++) { q.push([n * 40, 34]); b.unshift([n * 40, 70 + RN[(n + 60) * 3 % 400] * 26 + Math.sin(n) * 6]); } poly([...q, ...b], '#7a5642'); for (let n = 0; n < 30; n++) oval(-500 + RN[n] * 1400, 44 + RN[n + 50] * 18, 5, 3, '#94694f'); for (let n = -8; n < 14; n++) tree(n * 62, 22, 0.42, '#5d9a62', '#47804e'); for (const x of [40, 230, 420]) S.hut(x, 22, 0.5);
    for (const x of [130, 306]) { poly([[x - 9, 16], [x + 11, 16], [x + 6, 50], [x + 14, 92], [x - 14, 96], [x - 4, 52]], '#ffe6a4'); glow(x, 60, 70, 0.6); }
    for (let n = 0; n < 15; n++) { const x = -60 + n * 38, y = 150 + (n % 3) * 36 + Math.sin(now * 0.7 + n) * 3; const go = n % 4 === 1 ? ramp(p.up, 0, 1) : 0; S.lotus(x, y + 15, 0.6, '#f0a6b4', '#fbdce0'); spark(x, y - go * 40, 5.4); }
    for (const x of [130, 306]) for (let n = 0; n < 4; n++) { const u = u1(now * 0.16 + n / 4); spark(lerp(x + (n - 2) * 24, x, Math.min(1, u * 2)), 160 - u * 150, 3, p.up > 0.02 ? Math.sin(Math.PI * u) : 0.001); }
  }); };
  /** 从伽耶的王城走到那棵树下的一团光（x）；on 觉悟 */
  const gaya = ({ now, p }) => { const v = cam(p, now); S.wild(v, now, { time: 'night' }); lens(v, 0.8, () => { S.mansion(-70, 226, 0.9, { night: 1, lit: 1 }); S.mansion(20, 228, 0.7, { night: 1, lit: 1 }); }); lens(v, 1, () => { S.wall(-1500, 78, 238, 52, 1); S.gate(20, 240, 0.62, { open: 1, night: 1 }); S.bodhi(310, 246, 1, now, { night: 1, leaves: 1, a: ramp(p.on, 0.7, 1) }); if (p.x > 60) S.footprints(60, p.x - 12, 250, 16, 'rgba(210,200,240,.4)'); S.grass(292, 250, 1); buddha(p.x, 206, now, { r: lerp(11, 17, ramp(p.on, 0.6, 1)), halo: ramp(p.on, 0.6, 1) > 0.5 ? 1 : 0 }); }); };
  return {
    air, airNo: air, airRise: air, airLong: air, airFour: air, airAsk: air, airQuiet: air, airSay: air, airStun: air, airEnd: air, land, holes: land, under, under2: under, gaya, gaya2: gaya,
    /** 近看一道大裂缝：光一个个升出来 */
    cleft({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: null, hills: ['#8a5580', '#6a4a72'], y: 176 }); lens(v, 1, () => { flat(182, '#8f9a62'); for (let n = 0; n < 26; n++) { const x = -420 + RN[n] * 1240, y = 190 + RN[n + 40] * 90; limb([[x, y], [x - 3, y - 7]], '#6f7f4a', 2); limb([[x, y], [x + 3, y - 8]], '#7f8f56', 2); } tree(-30, 200, 0.9, '#7a8a5e', '#5f704a'); tree(420, 204, 1, '#7a8a5e', '#5f704a'); const o = p.open;
      poly([[30, 224], [96, 206 - 10 * o], [170, 214 - 14 * o], [240, 204 - 12 * o], [318, 212 - 8 * o], [380, 222], [300, 236 + 16 * o], [214, 232 + 22 * o], [130, 240 + 16 * o]], '#5a3430'); poly([[56, 224], [110, 214 - 6 * o], [176, 220 - 9 * o], [240, 212 - 8 * o], [306, 218 - 5 * o], [352, 223], [292, 230 + 12 * o], [214, 228 + 15 * o], [134, 232 + 11 * o]], '#ffe29a'); glow(204, 214, 200, 0.7 * o); poly([[90, 222], [320, 222], [400, -60], [10, -60]], `rgba(255,232,160,${0.2 * o})`);
      for (const [x, y, k] of [[20, 236, 1], [392, 234, 1.2], [120, 258, 0.8], [300, 262, 0.9]]) S.rock(x, y, k, '#a87f5e', '#865f48'); for (let n = 0; n < 46; n++) { const u = u1(RN[n + 5] + now * (0.07 + RN[n + 60] * 0.05)), a = p.up * Math.min(1, u * 6); if (n / 46 < p.up * 1.1) spark(204 + (RN[n + 100] - 0.5) * lerp(180, 330, u) + Math.sin(now + n) * 3, 220 - u * 260, 2.6 + RN[n + 9] * 3.4, a); } }); },
    /** 升上来的路上：一位带着一大群，一位带着一个，一位自己 */
    way({ now, p }) { const v = cam(p, now), y0 = lerp(70, -4, p.up); S.space(v, now, { cs: ['#2a3a7a', '#7a5a92', '#e0a084'] }); lens(v, 1, () => { for (let r = 0; r < 7; r++) for (let n = 0; n < 5 + r; n++) spark(96 + (n - (4 + r) / 2) * 17 + Math.sin(now * 0.7 + n + r) * 1.5, 140 + r * 15 + y0, 2.6); bodhisattva('earth', 96, 112 + y0, now, { r: 11 }); bodhisattva('earth', 232, 146 + y0, now, { r: 10 }); spark(258, 172 + y0 + Math.sin(now) * 1.5, 4); bodhisattva('earth', 330, 178 + y0, now, { r: 10 }); }); },
    /** 一排一排，一直到天边；弥勒在前面 */
    endless({ now, p }) { const v = cam(p, now); wash(['#2c2660', '#7a5088', '#d98a84', '#f6c690'], -120, 130); lens(v, 1, () => { flat(126, '#7a5a8c'); for (let r = 0; r < 12; r++) { const k = 0.25 + r * 0.1, w = 13 + r * 5.4, y = 122 + r * 3 + r * r * 1.15; const a = ramp(p.far, (11 - r) * 0.05, 0.25 + (11 - r) * 0.06); for (let x = -330 - (r % 2) * w * 0.5; x < 740; x += w) { oval(x, y + 7 * k, 7 * k, 2.4 * k, `rgba(240,166,180,${0.8 * Math.max(a, r > 8 ? 1 : 0)})`); spark(x, y + Math.sin(now * 0.8 + x + r) * 0.8, 4.4 * k, Math.max(a, r > 8 ? 1 : 0)); } } bodhisattva('maitreya', 200 + 120 * Math.sin(now * 0.35) * p.far, 214, now, { r: 13 }); }); },
    /** 拿竹签数的人：竹签堆成了山 */
    sticks({ now, p }) { const v = cam(p, now); wash(['#3a2f6a', '#a0688c', '#f6bd8e', '#fbe6b8'], -120, 160); lens(v, 1, () => { flat(196, '#e9d3a8'); S.river(178, 20, now); for (let r = 0; r < 4; r++) for (let x = -330; x < 740; x += 24) spark(x + (r % 2) * 12, 116 + r * 17 + Math.sin(now * 0.8 + x + r) * 1.2, 2 + r * 0.6); for (let n = 0; n < 40; n++) oval(-240 + RN[n] * 900, 208 + RN[n + 40] * 80, 2.4, 1.1, '#cdb27e');
      const h = p.n; for (let r = 0; r < 8; r++) for (let n = 0; n < 20 - r * 2; n++) { if ((r + n / 20) / 8 > h) continue; const x = 262 + (n - (19 - r * 2) / 2) * 9 + (RN[n + r * 20] - 0.5) * 8, y = 254 - r * 9; limb([[x - 15, y - 3 + RN[n + r * 9] * 5], [x + 15, y - RN[n + r * 7] * 6]], ['#d9b45c', '#c49a44', '#e6c97a'][(n + r) % 3], 3); } const t = u1(now * 0.5); person('oldman', 136, 256, { sit: 1, seat: 9, legs: 'cross', lean: 0.12 + 0.12 * Math.sin(t * TAU), nod: 0.08, h1: [lerp(24, 40, 0.5 + 0.5 * Math.sin(t * TAU)), -26 - 8 * Math.cos(t * TAU)], h2: [16, -22] }); const hx = 136 + lerp(24, 40, 0.5 + 0.5 * Math.sin(t * TAU)); limb([[hx - 4, 256 - 30 - 8 * Math.cos(t * TAU)], [hx + 22, 256 - 36 - 8 * Math.cos(t * TAU)]], '#e6c97a', 3); }); },
    /** 宝树底下的佛（光），旁边的侍者仰着头问 */
    trees({ now, p }) { const v = cam(p, now); airSky(v, now, 1); airFloor(v, now, 1); lens(v, 1, () => { [[-60, 1], [84, 1], [232, 1], [380, 1], [520, 1]].forEach(([x], i) => { put(x, 240, 1.08, () => { limb([[0, 0], [-3, -40], [2, -92]], '#c98a3c', 9); limb([[0, -62], [-28, -92]], '#c98a3c', 5); limb([[1, -66], [28, -96]], '#c98a3c', 5); for (const [a, b, r, c] of [[-32, -104, 24, '#4fa89a'], [32, -106, 24, '#3f9488'], [0, -128, 30, '#5fbcaa'], [-14, -104, 22, '#5fbcaa'], [18, -102, 20, '#4fa89a']]) oval(a, b, r * 1.12, r, c); for (let n = 0; n < 14; n++) { const a = -44 + RN[n + i * 14] * 88, b = -142 + RN[n + i * 14 + 99] * 52; oval(a, b, 3, 3.6, ['#f7d271', '#e8736a', '#dff6ff'][n % 3]); } }); S.seat(x, 246, 0.72); buddha(x, 186, now, { r: 11, bright: 0.7 }); monk(['monk2', 'monk', 'monk4', 'monk3', 'nun2'][i], x + 48, 256, { now, face: -1, k: 0.86, stand: 1 - ramp(p.hush, 0.2, 0.8), bow: 0.25 * (1 - p.hush), h1: p.hush > 0.5 ? undefined : [22, -66] }); }); }); },
    /** 他一个一个从头教起 */
    teachAll({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#2a2a66', '#6a4a86', '#d89a86'] }); lens(v, 1, () => { S.seat(200, 212, 0.9); buddha(200, 136, now, { r: 21 }); for (let n = 0; n < 34; n++) { const r = Math.floor(n / 12), m = n % 12, x = 200 + (m - 5.5) * (30 + r * 7), y = 214 + r * 17 + Math.abs(m - 5.5) * -2, on = ramp(p.n, n / 40, n / 40 + 0.15); oval(x, y, 3 + r, 3.6 + r, 'rgba(226,206,240,.75)'); if (on > 0.02) spark(x, y - 2, 3.6 + r * 0.8, on); } const q = Math.floor(u1(now * 0.12) * 34), r = Math.floor(q / 12), m = q % 12, u = u1(u1(now * 0.12) * 34); spark(lerp(200, 200 + (m - 5.5) * (30 + r * 7), u), lerp(140, 212 + r * 17 - Math.abs(m - 5.5) * 2, u), 2.4, Math.sin(Math.PI * u)); }); },
    /** 二十五岁的父亲，一百岁的儿子 */
    street({ now, p }) { const v = cam(p, now); S.street(v, now, { time: 'day', deck: 0 }); lens(v, 1, () => { const bz = p.buzz; for (let n = 0; n < 9; n++) walker(-70 + n * 22, 222 + (n % 2) * 4, 1, n * 5 + 2, { lay: 1, face: bz > 0.5 && Math.sin(now * 1.3 + n * 2) > 0 ? -1 : 1 }); for (let n = 0; n < 7; n++) walker(330 + n * 22, 222 + (n % 2) * 4, 1, n * 3 + 1, { lay: 1, face: bz > 0.5 && Math.sin(now * 1.5 + n * 2) > 0 ? 1 : -1 });
      person('youngdad', 140, 248, { h1: p.pt > 0.02 ? [lerp(8, 40, p.pt), lerp(-42, -74, p.pt)] : undefined, nod: -0.04, breath: Math.sin(now * 1.4) * 0.5 }); [['oldson', 232], ['oldson2', 278], ['oldson3', 324]].forEach(([w, x], i) => { const nd = p.nod * (0.12 + 0.12 * Math.sin(now * 2 + i)); person(w, x, 250 + (i % 2) * 5, { k: 0.93, face: -1, lean: 0.34, nod: nd - 0.1, h1: [31, -44] }); const hx = x - 31 * 0.93, y = 250 + (i % 2) * 5; limb([[hx, y - 52], [hx - 3, y + 1]], '#8a5a34', 4); });
      if (bz > 0.02) { fade(ramp(bz, 0, 0.3), () => {}); person('merchant', 44, 262, { lean: 0.1, h1: [16, -76], k: 0.98 }); person('woman', 84, 266, { face: -1, k: 0.96, lean: 0.12 + 0.05 * Math.sin(now * 5), h1: [10, -78] }); } }); },
    /** 以后的人：一个刚上路的年轻人坐在灯下，对着经卷停住了 */
    later({ now, p }) { const v = cam(p, now); wash(['#2a2036', '#5a3f4a'], 0, 220); lens(v, 1, () => { box(-1500, 60, 3400, 8, '#33243a'); for (let n = -16; n < 24; n++) limb([[n * 48, 64], [n * 48 + 4, 230]], '#4a3646', 2); box(262, 92, 62, 70, '#1a2050'); for (let n = 0; n < 9; n++) oval(268 + RN[n] * 50, 98 + RN[n + 9] * 56, 1, 1, '#f0ecff'); limb([[258, 164], [328, 164]], '#7a563e', 6); limb([[258, 90], [328, 90]], '#7a563e', 6); limb([[260, 90], [260, 164]], '#7a563e', 5); limb([[326, 90], [326, 164]], '#7a563e', 5); flat(230, '#5f4650'); glow(262, 200, 170, 0.55, '255,190,110'); box(206, 224, 76, 7, '#a8693c', 2); limb([[214, 231], [214, 250]], '#8a5330', 4); limb([[274, 231], [274, 250]], '#8a5330', 4); for (let n = 0; n < 5; n++) { box(212 + n * 0.6, 218 - n * 2.4, 44, 2, n % 2 ? '#e8d6a4' : '#f6e8c0', 1); } limb([[234, 206], [234, 223]], '#b8433a', 1.6); S.oil(268, 224, 1, now); person('lostson2', 172, 252, { sit: 1, seat: 9, legs: 'cross', lean: 0.12, nod: 0.12, h1: [18, -58], h2: [30, -30] }); }); },
    /** 莲花开在水上，每一朵上面一点金光 */
    lotusSea({ now, p }) { const v = cam(p, now); wash(['#3a2f6a', '#a0688c', '#f6bd8e'], -120, 130); lens(v, 1, () => { box(-1600, 128, 3600, 1300, '#4f8fa0'); limb([[-1600, 128], [1900, 128]], '#cfe8dc', 2); for (let n = 0; n < 40; n++) { const x = -420 + u1(RN[n] + now * 0.01) * 1240, y = 138 + RN[n + 40] * 140; limb([[x, y], [x + 14 + y * 0.08, y]], 'rgba(220,242,236,.45)', 1.8); } for (let r = 0; r < 5; r++) { const k = 0.5 + r * 0.36, w = 40 + r * 21, y = 148 + r * 11 + r * r * 5; for (let x = -340 + (r % 2) * w * 0.5; x < 760; x += w) { const b = Math.sin(now * 0.8 + x + r) * 1.2; oval(x + 9 * k, y + 2 * k, 15 * k, 4 * k, '#3f8a6a'); S.lotus(x, y + b, k, '#f09aac', '#fbd3da'); spark(x, y - 27 * k + b, 3.7 * k); } } for (let n = 0; n < 6; n++) { const x = 60 + n * 58; oval(x, 236 + (n % 2) * 14, 2.4, 1.8, 'rgba(240,252,255,.9)'); } }); },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
