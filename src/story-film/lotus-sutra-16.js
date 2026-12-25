// 《妙法莲华经》第 16 章（如来寿量品），「讲成故事」：佛说他觉悟以来久得没法数，一粒灰尘的比方；医生的儿子中了毒，有几个不肯喝药，父亲留下药、传话说自己死了，老二哭醒了，把药喝下去，父亲又回来了。
// 佛和菩萨只画光。医生一家画成人；法会接着上一章，在半空中的宝塔前。
import { TAU, cl, lerp, ramp, makeFilm } from './kit.js';
import { lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const P = (skin, hair, cloth, shade, sash, more = {}) => ({ skin, hair, top: null, gown: 0, edge: '#f4cf7d', cloth, shade, sash, ...more });
const FOLK16 = { son3: P('#b07850', '#2a1f1c', '#5f8fa0', '#477080', '#f0d9a0'), son4: P('#96603c', '#1d1722', '#b5697a', '#90505f', '#f0d9a0') };
const AIR = { cx: 200, cy: 150, z: 1, br: 1, mx: 226, my: 150, mr: 12, vis: 0, gold: 1, four: 1, palm: 0, fl: 0 };
const ROOM = { cx: 200, cy: 160, z: 1, dx: 150, door: 0, night: 0, med: 0, dim: 0, x2: 128 };
const START = {
  air: { ...AIR, z: 0.85 }, airAsk: { ...AIR, cx: 180, z: 1.2 }, grindw: { cx: 200, cy: 150, z: 1, on: 0 }, walk: { cx: 200, cy: 150, z: 1, x: 90, drop: 0 }, line: { cx: 120, cy: 150, z: 1.4, on: 0 }, airNum: { ...AIR, cx: 200, z: 1.5 }, all: { cx: 200, cy: 150, z: 1.3, on: 0 }, airOld: { ...AIR, cx: 250, z: 1.4 },
  names: { cx: 200, cy: 150, z: 1.2 }, airWhy: { ...AIR, cx: 200, z: 1.4 }, well: { cx: 200, cy: 170, z: 1.1 },
  home: ROOM, leave: { cx: 200, cy: 160, z: 1.1, x: 150 }, drink: { ...ROOM, dx: 900 }, back: { ...ROOM, dx: 372, door: 1 }, stone: { cx: 200, cy: 170, z: 1.5 }, give: { ...ROOM, dx: 230 }, sitby: { ...ROOM, dx: 172, night: 1 }, shelf: { ...ROOM, dx: 214, med: 0 }, news: { ...ROOM, dx: 900, door: 0.2, med: 1, dim: 0.2 }, grief: { ...ROOM, dx: 900, med: 1, dim: 0.5 }, wake: { ...ROOM, dx: 900, med: 1, dim: 0.35 }, again: { ...ROOM, dx: 900, med: 0, door: 0 },
  airLie: { ...AIR, cx: 260, z: 1.4 }, peak: { cx: 200, cy: 150, z: 1.1 }, burn: { cx: 200, cy: 160, z: 1.1, on: 0 }, airEnd: { ...AIR, cx: 250, z: 1.3 },
};
export const BEATS = chain(START, [
  ['佛没有马上回答', 'air', 7, { br: 1.2, cx: 280, cy: 150, z: 1.5 }],
  ['说完一遍，又说一遍', 'air', 6, { br: 1.5, cx: 316, cy: 156, z: 2.8 }],
  ['弥勒移到最前面', 'airAsk', 6, { mx: 236, my: 150, mr: 13, cx: 232, cy: 152, z: 2.2 }],
  ['他也求了三遍', 'airAsk', 6, { palm: 1, cx: 170, cy: 152, z: 1.05 }],
  ['佛开口了。人人都以为', 'airOld', 6, { br: 1.4, cx: 300, cy: 154, z: 2 }],
  ['他叫大家想一件事', 'grindw', 9, { on: 1, cx: 200, cy: 150, z: 0.85 }],
  ['有一个人，拿起其中的一粒', 'walk', 7, { x: 150, cx: 172, cy: 176, z: 2 }],
  ['他走过一个世界，又走过', 'walk', 9, { x: 250, drop: 1, cx: 230, cy: 150, z: 0.9 }],
  ['然后他再拿起一粒', 'line', 7, { on: 0.4, cx: 180, cy: 150, z: 1.05 }],
  ['就这样，一直到把所有的灰', 'line', 8, { on: 1, cx: 260, cy: 140, z: 0.72 }],
  ['弥勒答不上来', 'airNum', 6, { cx: 224, cy: 152, z: 2.4 }],
  ['佛说，把这些走过的世界', 'all', 9, { on: 1, cx: 200, cy: 146, z: 0.8 }],
  ['塔前面一点声音也没有', 'airNum', 7, { cx: 210, cy: 146, z: 0.82 }],
  ['佛说，从那时候起', 'names', 9, { cx: 200, cy: 150, z: 0.95 }],
  ['那他为什么总说自己', 'airWhy', 6, { br: 0.35, mx: 240, cx: 270, cy: 154, z: 2 }],
  ['想想家门口的井', 'well', 8, { cx: 206, cy: 176, z: 1.5 }],
  ['佛讲了一个医生的故事', 'home', 8, { pose: 'well', cx: 176, cy: 166, z: 1.25 }],
  ['有一天，他出远门去了', 'leave', 8, { x: 310, cx: 236, cy: 166, z: 1.2 }],
  ['他走了以后，儿子们', 'drink', 7, { pose: 'drink', cx: 136, cy: 184, z: 1.9 }],
  ['毒发作了', 'drink', 7, { pose: 'sick', cx: 150, cy: 190, z: 1.45 }],
  ['就在这时候，父亲回来了', 'back', 7, { pose: 'sick', dx: 300, cx: 236, cy: 164, z: 1.25 }],
  ['爸爸，您平安回来', 'back', 7, { pose: 'plead', dx: 214, cx: 176, cy: 186, z: 1.9 }],
  ['医生去找来最好的草药', 'stone', 8, { cx: 212, cy: 196, z: 2.2 }],
  ['他把药一碗一碗端过来', 'give', 7, { pose: 'plead', hand: 1, dx: 208, cx: 170, cy: 180, z: 1.6 }],
  ['有几个儿子接过碗就喝了', 'give', 7, { pose: 'some', hand: 0, dx: 226, cx: 72, cy: 184, z: 1.9 }],
  ['老二就是其中一个', 'give', 8, { pose: 'refuse', hand: 1, dx: 208, cx: 160, cy: 186, z: 2.4 }],
  ['父亲没有硬灌他', 'sitby', 7, { pose: 'sulk', cx: 150, cy: 178, z: 1.35 }],
  ['后来他说', 'sitby', 7, { pose: 'sulk', cx: 170, cy: 186, z: 2.3 }],
  ['他把那碗药留在架子上', 'shelf', 7, { pose: 'sulk', dx: 236, med: 1, cx: 252, cy: 156, z: 1.9 }],
  ['说完，他出了门', 'shelf', 8, { pose: 'sulk', dx: 460, door: 1, cx: 250, cy: 166, z: 1.15 }],
  ['过了些日子，门口来了', 'news', 7, { pose: 'news', door: 1, cx: 262, cy: 166, z: 1.35 }],
  ['老二看着那扇门', 'news', 6, { pose: 'news', cx: 134, cy: 188, z: 2.6 }],
  ['他们哭了起来', 'grief', 7, { pose: 'grief', cx: 130, cy: 184, z: 1.6 }],
  ['他们哭了很久', 'grief', 8, { pose: 'grief', night: 1, dim: 0.8, cx: 200, cy: 156, z: 0.95 }],
  ['从前疼的时候', 'grief', 7, { pose: 'grief', night: 1, dim: 0.7, cx: 124, cy: 194, z: 2.7 }],
  ['哭着哭着，老二的心', 'wake', 8, { pose: 'look', dim: 0.1, med: 1.6, cx: 190, cy: 168, z: 1.5 }],
  ['那颜色，原来是好看的', 'wake', 7, { pose: 'smell', x2: 224, dim: 0, med: 2, cx: 240, cy: 150, z: 2.9 }],
  ['他两只手端起碗', 'wake', 7, { pose: 'sip', x2: 212, dim: 0, med: 0, cx: 190, cy: 166, z: 1.7 }],
  ['门开了。父亲', 'again', 9, { pose: 'cured', dx: 318, door: 1, cx: 238, cy: 160, z: 1.3 }],
  ['佛讲到这里停了下来', 'airLie', 6, { cx: 200, cy: 146, z: 0.85 }],
  ['不会的，世尊', 'airLie', 6, { palm: 1, cx: 66, cy: 178, z: 1.6 }],
  ['佛说，他也是这样', 'airLie', 6, { br: 1.4, cx: 306, cy: 156, z: 2.3 }],
  ['可是他没有走', 'peak', 8, { cx: 220, cy: 146, z: 0.95 }],
  ['有的人心里迷糊', 'peak', 7, { cx: 256, cy: 168, z: 1.9 }],
  ['他们看出去，看见整个世界', 'burn', 8, { cx: 200, cy: 160, z: 1 }],
  ['就在同一个地方，佛说', 'burn', 9, { on: 1, cx: 200, cy: 150, z: 0.95 }],
  ['那里有园子，有开满花的树', 'burn', 8, { cx: 224, cy: 170, z: 1.6 }],
  ['智者们，不要在这件事上起疑', 'airEnd', 6, { br: 1.4, cx: 296, cy: 152, z: 1.9 }],
  ['佛说，他时时刻刻', 'airEnd', 8, { cx: 170, cy: 146, z: 0.8 }],
  ['弥勒没有再问', 'airEnd', 8, { fl: 1, br: 1, mx: 206, cx: 206, cy: 154, z: 2 }],
]);

const sets = (K) => {
  const { g } = K, S = lotusStage(K, FOLK16), { airSky, airFloor, tower, poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, sitter, cam, flat, curve, shape, u1, tree, bowl, stars, flames } = S;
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
  const petal = (x, y, k, r) => put(x, y, k, () => { for (let q = 0; q < 5; q++) { const t = (q / 5) * TAU; oval(Math.cos(t) * 3, Math.sin(t) * 3, 3, 2.2, q % 2 ? '#fff6ec' : '#fbd3da', t); } oval(0, 0, 1.6, 1.6, '#f0b451'); }, r);
  const airf = (q) => { air(q); if (q.p.fl > 0.02) { const { now, s } = q, v = cam(q.p, now), u = ramp(s, 1, 6); lens(v, 1, () => petal(lerp(150, 194, u) + Math.sin(u * 9) * 10 * (1 - u), lerp(60, 190, u), 1.5, u * 5)); } };
  /** 一个世界：浮着的一小块地，有山有树有房子。i 换样子；a 还剩多少（磨成灰以后没了） */
  const world = (x, y, k, i, a = 1) => { if (a <= 0.02) return; put(x, y, k * (0.4 + 0.6 * a), () => { shape('#7a5a4e', () => { g.moveTo(-40, 0); g.quadraticCurveTo(-20, 34, 2, 38); g.quadraticCurveTo(24, 30, 40, 0); }); oval(0, 0, 41, 9, ['#8fae6a', '#7fa68a', '#b9b06a', '#9a9ac0'][i % 4]); poly([[-26, 0], [-12, -26 - (i % 3) * 6], [4, 0]], ['#6f8fa0', '#8a7f9a', '#a08a70'][i % 3]); if (i % 2) { tree(17, 1, 0.24); tree(27, 3, 0.18); } else S.hut(18, 3, 0.3); }); };
  const cosmos = (v, now) => { wash(['#0c1034', '#262a66', '#6a4a86']); lens(v, 0.14, () => stars(1, now)); };
  const mote = (x, y, r, a = 1) => { glow(x, y, r * 7, 0.7 * a, '255,226,150'); oval(x, y, r, r, `rgba(255,250,224,${a})`); };
  const hop = [[60, 210], [150, 190], [246, 204], [340, 184], [440, 200], [540, 180], [-40, 196], [-140, 214]];

  /** 医生家里：左边坐着四个儿子，墙上一排药罐，架子在 x=262，门在右边 x=372 */
  const bowlUp = (x, y, k, a = 1, sh = 0) => { if (a <= 0.02) return; if (sh) glow(x, y - 12, 46 * sh, 0.7, '150,240,200'); fade(a, () => put(x, y, k, () => { shape('#e2cfa6', () => { g.moveTo(-12, -11); g.quadraticCurveTo(-10, 0, 0, 0); g.quadraticCurveTo(10, 0, 12, -11); }); oval(0, -11, 12, 3.4, '#4fb08a'); limb([[-12, -11], [12, -11]], '#f0b451', 1.2); })); };
  const room = ({ now, p, B }) => {
    const v = cam(p, now), n0 = p.night, pose = B.p.pose ?? 'well', dim = p.dim, hand = B.p.hand ?? 0;
    wash(['#c98a5e', '#e2b07c', '#eec795'], 0, 230); lens(v, 1, () => {
      for (let n = -12; n < 18; n++) box(n * 110 - 6, -300, 12, 530, '#b57a50'); limb([[-1500, 56], [1900, 56]], '#9a5f3e', 10); flat(228, '#a8654a'); limb([[-1500, 228], [1900, 228]], '#8a4f3a', 4); for (let r = 0; r < 4; r++) limb([[-1500, 242 + r * 15], [1900, 242 + r * 15]], '#9a5a42', 1.6);
      // 药罐架子
      for (const y of [100, 134]) { box(30, y, 160, 6, '#8a5330', 2); for (let n = 0; n < 8; n++) { const c = ['#b8643c', '#e0c08a', '#5f8f7a', '#c9803a', '#7a5a8a'][(n + y) % 5], h = 14 + RN[n + y] * 8; put(42 + n * 19.5, y, 1, () => { shape(c, () => { g.moveTo(-5, -h); g.quadraticCurveTo(-10, -h * 0.4, -5, 0); g.lineTo(5, 0); g.quadraticCurveTo(10, -h * 0.4, 5, -h); }); box(-5, -h - 4, 10, 4, '#f0d9a0', 1); }); } } for (let n = 0; n < 6; n++) { const x = 40 + n * 28; limb([[x, 60], [x, 70]], '#8a5330', 1.6); for (let q = -2; q <= 2; q++) limb([[x, 68], [x + q * 3.4, 82]], ['#6f9a5a', '#8fae6a'][n % 2], 2.6); }
      // 窗
      box(214, 84, 40, 44, n0 > 0.5 ? '#141a4c' : '#bfe0dc'); if (n0 > 0.5) oval(240, 96, 5, 5, '#f3eedb'); limb([[212, 84], [256, 84], [256, 128], [212, 128], [212, 84]], '#8a5330', 4);
      // 门
      box(344, 98, 58, 132, n0 > 0.5 ? '#1c2458' : '#fbeab8'); if (p.door > 0.05) { g.save(); g.beginPath(); g.rect(344, 98, 58, 132); g.clip(); flat(206, n0 > 0.5 ? '#2c3a60' : '#a9b878'); tree(392, 208, 0.7); g.restore(); if (n0 < 0.5) { glow(373, 170, 130, 0.5 * p.door, '255,240,196'); poly([[346, 229], [400, 229], [352, 330], [210, 330]], `rgba(255,240,196,${0.3 * p.door})`); } }
      if (pose === 'news') person('runner', 366, 238, { face: -1, nod: 0.3, h1: [15, -56], h2: [12, -54] });
      const D = () => { if (p.dx > 700) return; const go = Math.abs((B.p.dx ?? p.dx) - p.dx) > 1.5, f = (B.p.dx ?? 0) > p.dx + 1.5 ? 1 : p.dx > 300 && B.p.door === 1 && B.p.dx > 400 ? 1 : -1;
        if (B.set === 'sitby') { person('doctor', p.dx, 246, { face: -1, sit: 1, seat: 12, legs: 'cross', nod: 0.14, h1: [24, -34], h2: [14, -20] }); return; }
        if (B.set === 'home') { person('doctor', p.dx, 240, { face: 1, h1: [32, -92 + Math.sin(now) * 2], h2: [22, -66], nod: -0.06 }); put(p.dx + 33, 146, 0.9, () => { shape('#5f8f7a', () => { g.moveTo(-5, -14); g.quadraticCurveTo(-10, -5, -5, 0); g.lineTo(5, 0); g.quadraticCurveTo(10, -5, 5, -14); }); box(-5, -18, 10, 4, '#f0d9a0', 1); }); return; }
        const low = hand && !go, h = hand ? [34, -50] : B.set === 'shelf' && B.p.dx < 300 ? [32, -78] : undefined; person('doctor', p.dx, 242, { face: B.set === 'shelf' && B.p.dx < 300 && !go ? 1 : f, step: go ? p.dx / 7 : null, lean: low ? 0.3 : 0.05, nod: hand || B.set === 'again' ? 0.12 : 0, h1: h, h2: h && [h[0] - 6, h[1] + 2] }); if (hand) bowlUp(p.dx - (low ? 40 : 34), 242 - (low ? 44 : 50), 0.9); };
      if (p.dx > 330) { g.save(); g.beginPath(); g.rect(-1600, -900, 2002, 2200); g.clip(); D(); g.restore(); }
      const d = 0.72 - 0.6 * p.door; poly([[402, 98], [402 - 58 * d / 0.72, 98 + p.door * 6], [402 - 58 * d / 0.72, 230 + p.door * 7], [402, 230]], '#7a4a34'); limb([[340, 231], [340, 94], [406, 94], [406, 231]], '#8a5330', 7);
      // 放药的矮架
      box(240, 178, 52, 6, '#8a5330', 2); limb([[246, 184], [246, 232]], '#8a5330', 5); limb([[286, 184], [286, 232]], '#8a5330', 5); limb([[246, 208], [286, 208]], '#8a5330', 3); if (p.med > 0.02) bowlUp(266, 178, 1.1, Math.min(1, p.med), p.med > 1.05 ? p.med : 0);
      if (p.dx <= 330) D();
      box(-10, 236, 178, 24, '#c2a468', 4); box(-10, 256, 178, 5, '#9a7f48', 2);
      const bob = (n) => Math.sin(now * 1.3 + n), sway = (n) => Math.sin(now * 2.6 + n * 2), one = { sit: 1, seat: 10, legs: 'cross' }, sick = { ...one, lean: 0.62, nod: 0.3, h1: [20, -24], h2: [14, -20] };
      const act = { // [老大, 老二, 老三, 小的]
        well: [{ ...one, h1: [22, -40] }, { ...one, h1: [20, -36], nod: -0.1 }, { ...one, h1: [15, -22] }, { ...one, nod: -0.14, h1: [15, -22] }],
        drink: [{ ...one, h1: [15, -62], h2: [12, -58] }, { ...one, h1: [15, -62], h2: [12, -58], nod: -0.12 }, { ...one, h1: [30, -40] }, { ...one, h1: [24, -46] }],
        sick: [{ ...sick, lean: 0.6 + 0.08 * sway(0) }, { ...sick, lean: 0.7 + 0.08 * sway(1) }, { lie: 1 }, { ...sick, lean: 0.55 + 0.08 * sway(3) }],
        plead: [{ ...one, lean: 0.4, h1: [38, -46] }, { ...one, lean: 0.42 + 0.03 * sway(1), nod: -0.2, h1: [40, -48], h2: [36, -42] }, { ...sick }, { ...one, lean: 0.4, nod: -0.2, h1: [38, -48] }],
        some: [{ ...one, h1: [15, -62], h2: [12, -58], cup: 1, nod: -0.1 }, { ...sick }, { ...one, h1: [15, -62], h2: [12, -58], cup: 1, nod: -0.1 }, { ...sick }],
        refuse: [{ ...one, h1: [15, -22] }, { ...one, lean: -0.12, nod: 0.02, face: -1, h1: [-22, -52], h2: [12, -22] }, { ...one, h1: [15, -22] }, { ...one, lean: 0.3, nod: 0.4, h1: [15, -22] }],
        sulk: [{ ...one, h1: [15, -22], nod: 0.1 }, { ...one, lean: 0.3, nod: 0.35, h1: [18, -24], face: B.set === 'shelf' ? 1 : -1 }, { ...one, h1: [15, -22] }, { ...one, lean: 0.32, nod: 0.35, h1: [18, -24] }],
        news: [{ ...one, h1: [15, -22] }, { ...one, lean: 0.12, nod: -0.05, h1: [16, -22] }, { ...one, h1: [15, -22], nod: 0.1 }, { ...one, lean: 0.12, h1: [15, -22] }],
        grief: [{ ...one, lean: 0.4 + 0.03 * bob(0), nod: 0.45, h1: [23, -48], h2: [20, -46] }, { ...one, lean: 0.44 + 0.03 * sway(1), nod: 0.5, h1: [25, -46], h2: [22, -44] }, { ...one, lean: 0.34, nod: 0.5, h1: [16, -22] }, { ...one, lean: 0.42 + 0.03 * sway(3), nod: 0.5, h1: [24, -46], h2: [21, -44] }],
        look: [{ ...one, lean: 0.3, nod: 0.4, h1: [15, -22] }, { ...one, lean: 0.1, nod: -0.2, h1: [15, -22] }, { ...one, lean: 0.34, nod: 0.5, h1: [16, -22] }, { ...one, lean: 0.4, nod: 0.5, h1: [18, -22] }],
        smell: [{ ...one, lean: 0.2, nod: 0.2, h1: [15, -22] }, { up: 1, lean: 0.34, nod: 0.12, h1: [34, -75], h2: [29, -71] }, { ...one, lean: 0.2, h1: [16, -22] }, { ...one, nod: -0.1, h1: [15, -22] }],
        sip: [{ ...one, h1: [15, -22] }, { up: 1, nod: -0.18, h1: [18, -82], h2: [14, -80], cup: 1 }, { ...one, h1: [15, -22] }, { ...one, h1: [15, -62], h2: [12, -58], cup: 1, nod: -0.1 }],
        cured: [{ up: 1, h1: [18, -50] }, { up: 1, lean: 0.12, h1: [36, -62], h2: [32, -56] }, { up: 1, h1: [16, -48] }, { up: 1, lean: 0.1, h1: [34, -70], h2: [30, -66] }],
      }[pose];
      ['son', 'son2', 'son3', 'son4'].forEach((w, i) => { const { lie, cup, up, face = 1, ...o } = act[i], x = i === 1 ? p.x2 + (pose === 'cured' ? 50 : 0) : i === 3 ? (B.set === 'give' ? -20 : pose === 'cured' ? 230 : 172) : [78, 0, 26][i] + (pose === 'cured' ? 20 : 0), y = [244, 248, 252, 256][i], k = [0.92, 0.94, 0.9, 0.78][i]; if (lie) S.sleeper(w, x + 4, y + 2, 0.82, now * 2.2, 1); else person(w, x, y, { k, face, ...o }); if (cup) bowlUp(x + 17 * k, y - (up ? 82 : 60) * k, 0.72); });
      if (pose === 'drink') put(150, 252, 1, () => { shape('#4a3a5a', () => { g.moveTo(-9, -26); g.quadraticCurveTo(-20, -10, -9, 0); g.lineTo(9, 0); g.quadraticCurveTo(20, -10, 9, -26); }); box(-8, -32, 16, 7, '#6d5684', 2); for (let n = 0; n < 5; n++) { const u = u1(now * 0.2 + n / 5); oval(Math.sin(u * 7 + n) * 5, -34 - u * 30, 3 + u * 4, 3 + u * 3, `rgba(150,110,180,${0.5 * (1 - u)})`); } });
      if (pose === 'drink') for (const [x, y] of [[78 + 14, 244 - 57], [128 + 14, 248 - 58]]) bowl(x, y, 0.6, 0);
      if (pose === 'sick' || (pose === 'plead' && B.set === 'back')) for (let i = 0; i < 4; i++) glow([88, 146, 26, 186][i], 216, 40 + 6 * Math.sin(now * 4 + i), 0.45, '240,90,60');
      if (n0 > 0.5) { g.fillStyle = 'rgba(20,18,64,.42)'; g.fillRect(-1600, -900, 3600, 2200); S.oil(206, 246, 1, now); }
      if (dim > 0.02) { g.fillStyle = `rgba(24,18,54,${0.42 * dim})`; g.fillRect(-1600, -900, 3600, 2200); if (p.med > 0.4) bowlUp(266, 178, 1.1, 0.9, 0.5 + 0.5 * p.med); }
    });
  };
  return {
    air: airf, airAsk: airf, airNum: airf, airOld: airf, airWhy: airf, airLie: airf, airEnd: airf, home: room, drink: room, back: room, give: room, sitby: room, shelf: room, news: room, grief: room, wake: room, again: room,
    /** 许多世界，一个一个磨成灰 */
    grindw({ now, p }) { const v = cam(p, now); cosmos(v, now); lens(v, 1, () => { const Q = [[60, 120, 0.9], [170, 90, 0.7], [280, 124, 1], [380, 96, 0.8], [110, 200, 1.1], [230, 196, 0.9], [340, 206, 1.1], [-40, 170, 1], [460, 176, 1], [-130, 100, 0.8], [560, 110, 0.9], [10, 260, 1], [420, 262, 1]]; Q.forEach(([x, y, k], i) => { const t = ramp(p.on, 0.1 + (i % 7) * 0.09, 0.4 + (i % 7) * 0.09), q = y + Math.sin(now * 0.6 + i) * 3; world(x, q, k, i, 1 - t); if (t > 0.03) for (let n = 0; n < 26; n++) { const a = RN[n + i * 20] * TAU, d = (8 + RN[n + i * 11] * 46) * k * (0.4 + t * 0.9); oval(x + Math.cos(a + now * 0.1) * d, q + 8 + Math.sin(a + now * 0.1) * d * 0.55, 1.3 + RN[n] * 0.9, 1.3 + RN[n] * 0.9, `rgba(246,218,160,${0.9 * t})`); } }); }); },
    /** 拿着一粒灰往东走，脚下是一个接一个的世界 */
    walk({ now, p, B }) { const v = cam(p, now); cosmos(v, now); lens(v, 1, () => { const sh = now * 9, w = 118, j = Math.floor(sh / w), r = sh - j * w; for (let n = -4; n < 8; n++) { const i = (((n + j) % 40) + 40) % 40; world(n * w - r + 40, 224 + (i % 3) * 6, 1.05, i); world(n * w - r * 0.6 + 80, 60 + (i % 4) * 16, 0.4, i + 1); } curve('rgba(255,232,170,.45)', 3, () => { g.moveTo(-900, 212); g.lineTo(1300, 212); }); for (let n = 0; n < 34; n++) oval(-60 + RN[n] * 70 - 90, 170 + RN[n + 9] * 46, 1.4, 1.4, 'rgba(246,218,160,.8)'); person('traveller2', p.x, 214, { step: now * 5, h1: [26, -66], h2: [-8, -40] }); mote(p.x + 27, 214 - 72 + 0, 2.6); }); },
    /** 走过的世界排成一条长线，隔很远才有一粒灰 */
    line({ now, p }) { const v = cam(p, now); cosmos(v, now); lens(v, 1, () => { const N = 46; for (let n = N; n >= 0; n--) { const u = n / N, k = lerp(0.8, 0.05, Math.sqrt(u)), x = 60 + Math.sin(u * 7) * 150 * (1 - u * 0.4) + u * 210, y = lerp(250, 44, Math.sqrt(u)); if (u < p.on * 1.05 + 0.12) { world(x, y, k, n); if (n % 9 === 4) mote(x, y - 20 * k - 4, 1.4 + 2 * k); } } const u = cl(p.on * 0.9), k = lerp(0.8, 0.12, Math.sqrt(u)); person('traveller2', 60 + Math.sin(u * 7) * 150 * (1 - u * 0.4) + u * 210, lerp(250, 44, Math.sqrt(u)), { k: k * 0.8, step: now * 5, h1: [26, -66] }); }); },
    /** 全都成了灰：满天的灰尘绕着一团光 */
    all({ now, p }) { const v = cam(p, now), o = p.on; cosmos(v, now); lens(v, 1, () => { for (let n = 0; n < 420; n++) { const a = RN[n] * TAU + now * 0.02 * (1 + RN[(n * 3) % 600]), d = 30 + Math.pow(RN[(n * 7 + 5) % 600], 0.7) * 430; if (n / 420 > 0.15 + o * 0.9) continue; const q = 0.8 + RN[(n * 5) % 600] * 1.2; oval(200 + Math.cos(a) * d, 146 + Math.sin(a) * d * 0.46, q, q, `rgba(250,${200 + n % 40},150,.85)`); } buddha(200, 146, now, { r: 15 + 8 * o, bright: 0.8 + 0.5 * o }); }); },
    /** 三个不同的世界，都有他在讲 */
    names({ now, p }) { const v = cam(p, now); cosmos(v, now); lens(v, 1, () => { [[70, 214, 1.5, 0], [212, 176, 1.25, 1], [344, 222, 1.45, 2], [-100, 170, 1.2, 3], [500, 176, 1.2, 4]].forEach(([x, y0, k, i]) => { const y = y0 + Math.sin(now * 0.6 + i) * 3; world(x, y, k * 1.25, i); buddha(x + 2, y - 54 * k * 0.8, now, { r: 9.5, bright: 0.8 }); for (let n = 0; n < 5; n++) sitter(x + (n - 2) * 13 * k * 0.8, y + 5 + (n % 2) * 3, 0.36 * k, n * 3 + i, { lay: i % 2 }); }); }); },
    /** 家门口的井，人来人往，没有人看它 */
    well({ now, p }) { const v = cam(p, now); S.wildroad(v, now, { time: 'day', harsh: 0 }); lens(v, 1, () => { S.leafhut(60, 234, 1.4); S.leafhut(380, 232, 1.2); tree(300, 234, 1, '#6f9f62', '#588650'); oval(206, 236, 36, 10, '#8f8078'); box(172, 212, 68, 24, '#b5a498', 5); for (let n = 0; n < 5; n++) { box(173 + n * 13.6, 214, 12, 9, n % 2 ? '#a5948a' : '#c4b4a8', 2); box(179 + n * 12, 225, 11, 9, n % 2 ? '#c4b4a8' : '#a5948a', 2); } oval(206, 212, 34, 8, '#c4b4a8'); oval(206, 212, 26, 5.6, '#2f5a72'); oval(200, 211, 9, 1.6, 'rgba(210,240,246,.7)'); for (const x of [170, 242]) limb([[x, 236], [x, 150]], '#8a5a34', 5); limb([[164, 152], [248, 152]], '#8a5a34', 5); limb([[206, 152], [206, 184]], '#d8c49a', 2); put(206, 200, 0.8, () => poly([[-9, -18], [9, -18], [7, 0], [-7, 0]], '#a8693c'));
      const W = [['farmer', 1, 0], ['woman', -1, 0.36], ['merchant', 1, 0.68]]; W.forEach(([w, f, o]) => { const u = u1(now * 0.045 + o + 0.12), x = f > 0 ? -60 + u * 520 : 460 - u * 520; person(w, x, 258, { k: 0.96, face: f, step: now * 4.6 + o * 9 }); }); }); },
    /** 医生出门：儿子们在门口 */
    leave({ now, p, B }) { const v = cam(p, now); S.wildroad(v, now, { time: 'dawn', harsh: 0 }); lens(v, 1, () => { const L2 = -20; box(L2 - 130, 120, 220, 116, '#e6c79a'); box(L2 + 60, 120, 30, 116, '#cda878'); S.vault(L2 - 140, L2 + 100, 122, 34, '#c4633f', '#9f4a30'); S.arch(L2 + 20, 236, 24, 84, '#5f3a38'); S.arch(L2 - 60, 190, 14, 36, '#5f3a38'); limb([[L2 - 130, 236], [L2 + 90, 236]], '#9f4a30', 4); for (const [w, x, y, k, h] of [['son', 22, 246, 0.92, [20, -78]], ['son3', -22, 244, 0.9, [15, -44]], ['son2', 66, 250, 0.94, [26, -88 + Math.sin(now * 5) * 3]], ['son4', 100, 256, 0.78, [22, -90 + Math.sin(now * 6) * 3]]]) person(w, x, y, { k, h1: h, nod: -0.05 }); const go = Math.abs(B.p.x - p.x) > 1; person('doctor', p.x, 250, { step: go ? p.x / 7 : null, h1: [18, -56], h2: [-6, -46] }); limb([[p.x + 20, 192], [p.x + 22, 252]], '#8a5a34', 4); oval(p.x - 13, 198, 12, 14, '#7a9a6a'); limb([[p.x - 16, 186], [p.x + 6, 164]], '#5f7b50', 3); }); },
    /** 在石头上磨药 */
    stone({ now, p }) { const v = cam(p, now); wash(['#c98a5e', '#e2b07c', '#eec795'], 0, 230); lens(v, 1, () => { for (let n = -12; n < 18; n++) box(n * 110 - 6, -300, 12, 530, '#b57a50'); flat(228, '#a8654a'); limb([[-1500, 228], [1900, 228]], '#8a4f3a', 4); const q = Math.sin(now * 3.2) * 9; person('doctor', 158, 248, { sit: 1, seat: 14, legs: 'cross', lean: 0.42, nod: 0.1, h1: [50 + q, -30], h2: [42 + q, -28] }); poly([[186, 250], [254, 246], [262, 228], [194, 232]], '#9a8f8a'); poly([[186, 250], [254, 246], [254, 254], [188, 258]], '#7a706c'); shape('#4fb08a', () => { g.moveTo(216, 230); g.quadraticCurveTo(236, 218, 252, 229); }); limb([[200 + q, 226], [222 + q, 224]], '#c4b4a8', 10); glow(236, 214, 60, 0.6, '150,240,200'); for (let n = 0; n < 7; n++) { const u = u1(now * 0.22 + n / 7); oval(230 + Math.sin(u * 6 + n) * 12, 216 - u * 60, 2 * (1 - u) + 0.6, 2 * (1 - u) + 0.6, `rgba(210,255,226,${0.9 * (1 - u)})`); } for (const [x, c, d] of [[282, '#6f9a5a', '#e8736a'], [304, '#5d8a6a', '#f3b84a'], [326, '#8fae6a', '#dfe6ff']]) { for (let n = -2; n <= 2; n++) limb([[x, 254], [x + n * 6, 228 - Math.abs(n) * -3]], c, 3); for (let n = -1; n <= 1; n++) oval(x + n * 8, 226, 4, 4, d); } bowlUp(270, 262, 1, 1); bowlUp(118, 264, 1, 1); }); },
    /** 灵鹫山：他还在那里；有个人站在光前面，看着别处找 */
    peak({ now, p }) { const v = cam(p, now); S.peak(v, now, { time: 'day' }); lens(v, 1, () => { listeners(-420, 200, 208, 18, 2, 0.5, now); S.seat(316, 232, 1); buddha(316, 142, now, { r: 22 }); monk('shariputra', 96, 246, { now, palm: 1 }); monk('ananda', 40, 250, { now, palm: 1 }); person('traveller', 236, 252, { face: -1, nod: -0.05 + 0.08 * Math.sin(now * 0.9), h1: [17, -88], h2: [-6, -42] }); }); },
    /** 同一个地方：着火的世界 → 从光里展开的园子（on） */
    burn({ now, p }) { const v = cam(p, now), o = p.on, bx = 214, by = 96; const fire = () => { wash(['#2a0f1e', '#7a2a26', '#d8602e'], -140, 210); lens(v, 0.6, () => { flat(206, '#5a2424'); for (let n = -6; n < 11; n++) { S.townhouse(n * 82 - 20, 216, 58, 66 + (n & 3) * 9, n + 12, { night: 1 }); flames(n * 82 + 10, 150 - (n & 1) * 6, 54, 62 + RN[n + 9] * 30, now + n); } }); lens(v, 1, () => { flat(220, '#4a2024'); for (const [x, k] of [[-90, 1.2], [70, 0.8], [352, 1], [470, 1.3]]) { S.thorn(x, 236, k * 1.1, 1); flames(x, 238, 60 * k, 70 * k, now + x); } glow(200, 230, 260, 0.4, '255,120,50'); person('poor', 150, 254, { lean: 0.3, nod: 0.4, h1: [14, -76], h2: [10, -74] }); person('woman2', 254, 256, { face: -1, lean: 0.32, nod: 0.35, h1: [16, -72], h2: [12, -70] }); for (let n = 0; n < 24; n++) { const u = u1(RN[n] + now * 0.14); oval(-160 + RN[n + 40] * 720, 250 - u * 260, 1.6, 1.6, `rgba(255,190,100,${Math.sin(Math.PI * u)})`); } }); };
      const garden = () => { S.garden(v, now, { time: 'day', pondAt: 320, hall: 0, fall: 1 }); lens(v, 1, () => { S.mansion(20, 226, 0.7); S.mansion(400, 222, 0.7); S.devas(214, 40, 1, now, 7, 48); for (const x of [118, 166, 262, 310]) S.drum(x, 60 + Math.sin(now * 2 + x) * 3, 0.6, '#c2413c'); S.flowers(now, 1, 20); S.blossom(96, 240, 1, now); person('poor', 150, 254, { nod: -0.2 }); person('woman2', 254, 256, { face: -1, nod: -0.2, h1: [22, -72] }); person('lady', 206, 246, { k: 0.86, h1: [18, -58] }); buddha(bx, by, now, { r: 15 }); }); };
      if (o < 0.97) fire(); if (o > 0.02) { const k = 1 + (p.z - 1), x = 200 + (bx - v.cx) * k, y = 138 + (by - v.cy) * k; g.save(); g.beginPath(); g.arc(x, y, Math.max(1, Math.pow(o, 1.6) * 1500), 0, TAU); if (o < 0.97) g.clip(); garden(); g.restore(); } },
  };
};
export const createFilm = (g, o) => makeFilm(g, { beats: BEATS, start: START, sets }, o);
