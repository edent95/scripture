// 《妙法莲华经》第 12 章，「讲成故事」：地里升起一座关着门的塔，要把十方的佛全叫回来才能开；两位佛坐一个座位；佛问谁敢；国王给仙人做奴仆；八岁的龙女递出一颗珠子，舍利弗说不出话。
// 佛、菩萨只画光；从前做国王的那一世还没有成佛，画成人（pastking，王冠另外画）。大家浮上半空以后，都在 sky 这个布景里（塔在右边，脚下是云）。
import { TAU, cl, lerp, makeFilm } from './kit.js';
import { PEAK, lotusStage } from './lotus-stage.js';
import { RN, chain } from './people.js';

const HILL = { cx: 200, cy: 150, z: 0.9, crack: 0, rise: 0, stand: 0, open: 0, say: 0, up: 0, two: 0, half: 0, ray: 0, float: 0, quake: 0 };
const SKY = { cx: 200, cy: 150, z: 0.9, girl: 0, gem: 0, turn: 0, man: 0, zhi: 0, wen: 0, sit: 1, ask: 0, bow: 0, quake: 0, gone: 0, zs: 0, ws: 0 };
const START = {
  hill: HILL, hillUp: { ...HILL, crack: 1, rise: 1, stand: 1, cx: 200, cy: 90, z: 0.9 }, hillRay: { ...HILL, crack: 1, rise: 1, stand: 1, cx: 300, cy: 140, z: 1.8 }, hillOpen: { ...HILL, crack: 1, rise: 1, stand: 1, up: 0, cx: 220, cy: 100, z: 0.85 }, inside: { cx: 200, cy: 150, z: 1.1, open: 0, two: 0, half: 0 }, insideTwo: { cx: 200, cy: 150, z: 1.2, open: 1, two: 0, half: 0 },
  far: { cx: 330, cy: 150, z: 1, on: 0 }, turnround: { cx: 200, cy: 150, z: 1.1, go: 0 }, clear: { cx: 200, cy: 150, z: 1, k: 0 }, seats: { cx: 200, cy: 170, z: 1.5, n: 0.04 }, seatsWide: { cx: 200, cy: 150, z: 1, n: 0.5 },
  sky: SKY, skyTalk: { ...SKY, cx: 300, cy: 150, z: 1.4 }, skyDeva: { ...SKY, cx: 200, cy: 160, z: 1.2 }, skyGirl: { ...SKY, zhi: 1, wen: 1, sit: 0, cx: 200, cy: 160, z: 1.2 }, skyGem: { ...SKY, zhi: 1, wen: 1, sit: 0, girl: 1, cx: 200, cy: 170, z: 1.5 }, skyEnd: { ...SKY, zhi: 1, wen: 1, sit: 0, gone: 1, man: 1, girl: 1, cx: 120, cy: 170, z: 1.5 },
  sumeru: { cx: 200, cy: 150, z: 1, t: 0 }, fist: { cx: 200, cy: 150, z: 1, on: 0 }, fire: { cx: 200, cy: 150, z: 1, x: 40 }, one: { cx: 200, cy: 150, z: 1.1 }, crown: { cx: 200, cy: 150, z: 1.1, off: 0 }, seer: { cx: 200, cy: 150, z: 1.1 }, uphill: { cx: 200, cy: 150, z: 1.1, x: 40 }, chores: { cx: 200, cy: 150, z: 1.1, x: 60 }, feet: { cx: 200, cy: 170, z: 1.2, year: 0 }, deva: { cx: 200, cy: 150, z: 1.1 },
  sea: { cx: 200, cy: 150, z: 1, wen: 0, all: 0 }, seaAll: { cx: 200, cy: 150, z: 1, wen: 1.4, all: 0 }, south: { cx: 200, cy: 150, z: 1, on: 0, quake: 0 },
};
export const BEATS = chain(START, [
  ['裂开了一道细细的缝', 'hill', 7, { crack: 0.35, quake: 1, cx: 150, cy: 210, z: 1.9 }],
  ['坐在旁边的人赶紧往后退', 'hill', 6, { crack: 1, stand: 1, cx: 130, cy: 180, z: 1.4 }],
  ['缝里先出来一个金色的尖顶', 'hill', 9, { rise: 0.62, cx: 180, cy: 130, z: 1.05 }],
  ['它越升越高，离开了地面', 'hill', 8, { rise: 1, quake: 0, cx: 200, cy: 82, z: 0.84 }],
  ['忽然，塔里有人说话', 'hillUp', 7, { say: 1, cx: 152, cy: 46, z: 1.8 }],
  ['大家都站了起来', 'hillUp', 6, { say: 0, cx: 130, cy: 190, z: 1.6 }],
  ['大辩才菩萨替大家问了', 'hillUp', 6, { cx: 256, cy: 140, z: 1.6 }],
  ['他离开这个世界，已经久得', 'ages', 8, { cx: 200, cy: 150, z: 1.2 }],
  ['所以他来了', 'hillUp', 7, { cx: 154, cy: 70, z: 1.3 }],
  ['佛没有马上开门', 'hillUp', 7, { cx: 152, cy: 60, z: 2.6 }],
  ['一道光从佛的两眉之间出去', 'hillRay', 7, { ray: 1, cx: 260, cy: 130, z: 1.05 }],
  ['一个又一个世界亮了', 'far', 9, { on: 1, cx: -120, z: 0.9 }],
  ['那些佛停了下来', 'turnround', 7, { go: 1, cx: 214, cy: 146, z: 1.25 }],
  ['佛把地方腾了出来', 'clear', 9, { k: 1 }],
  ['一棵宝树，树下一个座位', 'seats', 8, { n: 0.3, cx: 214, cy: 176, z: 1.3 }],
  ['坐满了。可是', 'seats', 7, { n: 0.6, cy: 150, z: 0.95 }],
  ['那就再往外铺', 'seatsWide', 9, { n: 1, cy: 140, z: 0.7 }],
  ['佛升到了半空', 'hillOpen', 8, { up: 1, cx: 170, cy: 60, z: 1.5 }],
  ['就像大城门的巨大门扇', 'inside', 8, { open: 1, z: 1.25 }],
  ['多宝佛坐在里面', 'inside', 7, { cx: 200, cy: 150, z: 1.8 }],
  ['他让出了半个座位', 'insideTwo', 9, { half: 1, two: 1, z: 1.6 }],
  ['底下的人仰得脖子都酸了', 'hillFloat', 8, { float: 1, cx: 150, cy: 150, z: 1.15 }],
  ['所有的人都浮到了半空中', 'sky', 7, { cx: 200, cy: 146, z: 0.95 }],
  ['大家都不说话了', 'sky', 7, { cx: 118, cy: 190, z: 1.9 }],
  ['有人一把抓起须弥山', 'sumeru', 9, { t: 1, cx: 214, cy: 130, z: 0.95 }],
  ['把整个天空捏在一个拳头里', 'fist', 8, { on: 1, cx: 206, cy: 150, z: 1.25 }],
  ['背着一捆干草从火里走过去', 'fire', 9, { x: 262, cx: 210, cy: 166, z: 1.35 }],
  ['等我走了以后', 'one', 8, { cx: 204, cy: 186, z: 1.9 }],
  ['佛又问了一遍', 'skyTalk', 6, { cx: 304, cy: 160, z: 2 }],
  ['有一世，他是个国王', 'crown', 6, { cx: 214, cy: 160, z: 1.4 }],
  ['他把王位交给了长子', 'crown', 7, { off: 1, cx: 200, cy: 166, z: 1.6 }],
  ['来了一位仙人', 'seer', 7, { cx: 204, cy: 160, z: 1.5 }],
  ['就跟着他走进了山里', 'uphill', 8, { x: 300, cx: 220, cy: 156, z: 1.2 }],
  ['割草，捡柴，挑水', 'chores', 9, { x: 236, cx: 214, cy: 170, z: 1.15 }],
  ['夜里仙人躺下睡了', 'feet', 9, { year: 1, cx: 206, cy: 186, z: 1.8 }],
  ['那么，那位仙人是谁', 'skyDeva', 6, { cx: 292, cy: 150, z: 1.7 }],
  ['佛说出了一个名字', 'deva', 8, { cx: 200, cy: 160, z: 1.5 }],
  ['大家都愣住了', 'skyDeva', 6, { cx: 90, cy: 196, z: 1.7 }],
  ['提婆达多正是我的善友', 'skyDeva', 6, { cx: 270, cy: 160, z: 1.3 }],
  ['舍利弗把这句话听完', 'skyDeva', 6, { bow: 1, cx: 142, cy: 192, z: 2.7 }],
  ['是跟着宝塔来的', 'skyDeva', 6, { bow: 0, zhi: 1, cx: 214, cy: 156, z: 1.6 }],
  ['海面亮了', 'sea', 9, { wen: 1, cx: 200, cy: 140, z: 1.1 }],
  ['你等着看，文殊说', 'seaAll', 9, { all: 1, cx: 200, cy: 120, z: 0.88 }],
  ['这部经这么深', 'skyGirl', 6, { zs: 1, cx: 150, cy: 172, z: 2 }],
  ['有的，」文殊说', 'palace', 8, { cx: 204, cy: 160, z: 1.35 }],
  ['天底下没有一小块地', 'lives', 9, { cx: 200, cy: 150, z: 1.1 }],
  ['一个小女孩已经站在佛面前', 'skyGirl', 7, { girl: 1, cx: 214, cy: 186, z: 1.9 }],
  ['她向佛行了礼', 'skyGirl', 7, { bow: 2, cx: 224, cy: 196, z: 2.7 }],
  ['舍利弗开口了', 'skyGem', 6, { ask: 1, cx: 160, cy: 184, z: 2 }],
  ['小女孩没有跟他争', 'skyGem', 7, { ask: 0, gem: 0.3, cx: 224, cy: 204, z: 3 }],
  ['她双手捧着，递了过去', 'skyGem', 8, { gem: 1, cx: 268, cy: 172, z: 1.8 }],
  ['她转过头来问他们', 'skyGem', 6, { turn: 1, cx: 196, cy: 192, z: 2.2 }],
  ['你献得很快', 'skyGem', 6, { ask: 1, cx: 150, cy: 184, z: 2.3 }],
  ['还会比这更快', 'skyGem', 6, { ask: 0, cx: 222, cy: 200, z: 2.9 }],
  ['当着所有人的面', 'skyGem', 8, { turn: 0, man: 1, cx: 220, cy: 184, z: 1.8 }],
  ['接着，往南方去了', 'south', 9, { on: 1, cx: 200, cy: 146, z: 1.1 }],
  ['两个世界，一起震动起来', 'south', 7, { quake: 1, cx: 200, cy: 150, z: 0.86 }],
  ['智积没有话说了', 'skyEnd', 7, { bow: 1, cx: 134, cy: 186, z: 2.4 }],
  ['塔还停在半空中', 'skyEnd', 8, { bow: 0, cx: 216, cy: 130, z: 0.86 }],
]);
Object.assign(START, { ages: { cx: 200, cy: 150, z: 1 }, hillFloat: { ...HILL, crack: 1, rise: 1, stand: 1, up: 2, open: 1, two: 1, half: 1, cx: 130, cy: 180, z: 1.5 }, palace: { cx: 200, cy: 150, z: 1.1 }, lives: { cx: 200, cy: 150, z: 0.95 } });

const MORE = {
  seerman: { skin: '#a56c45', hair: '#8d857c', top: null, edge: 'rgba(0,0,0,0)', cloth: '#b9854a', shade: '#956835', sash: '#7a4a2a', beard: '#b9b0a4', bun: 1 },
  devadatta: { skin: '#a8714a', hair: 'rgba(0,0,0,0)', top: '#7d4a3a', edge: 'rgba(0,0,0,0)', cloth: '#7d4a3a', shade: '#5f362c', sash: '#5f362c', gown: 1, robe: 1, shaved: 1, stubble: '#87573a' },
  strong: { skin: '#a56b45', hair: '#241a22', top: null, edge: '#f4cf7d', cloth: '#c96a4c', shade: '#a55039', sash: '#f0b451', beard: '#241a22' },
  dragonking: { skin: '#5f9a9a', hair: '#e9f4ee', top: '#2f6f8a', edge: '#f6d98c', cloth: '#2f6f8a', shade: '#22556c', sash: '#f0b451', crown: 1, beard: 1, gown: 1 },
  dragonboy: { skin: '#c08a68', hair: '#20303a', top: '#d9604a', edge: '#fff0c0', cloth: '#c2413c', shade: '#962f2c', sash: '#f6d98c', crown: 1, bun: 1 },
};

const sets = (K) => {
  const { g } = K, S = lotusStage(K, MORE), { poly, limb, box, oval, glow, fade, put, wash, lens, person, monk, buddha, bodhisattva, listeners, sitter, walker, seat, cam, flat, curve, shape, u1, tree, stupa, beam, stars } = S;
  const jolt = (v, a, now) => ({ ...v, cx: v.cx + Math.sin(now * 23) * 1.8 * a, cy: v.cy + Math.sin(now * 19 + 1) * 1.4 * a });
  const gem = (x, y, k, now, a = 1) => { if (a < 0.02 || k <= 0) return; glow(x, y, 28 * k, 0.5 * a, '150,226,220'); poly([[x - 6 * k, y], [x - 3 * k, y - 6 * k], [x + 3 * k, y - 6 * k], [x + 6 * k, y], [x, y + 7 * k]], '#c4f2ea'); poly([[x - 6 * k, y], [x, y - k], [x, y + 7 * k]], '#7cc9c4'); poly([[x - 3 * k, y - 6 * k], [x + 3 * k, y - 6 * k], [x, y - k]], '#ffffff'); const q = 0.6 + 0.4 * Math.sin(now * 3); limb([[x - 13 * k * q, y], [x + 13 * k * q, y]], `rgba(255,255,250,${0.75 * a})`, 0.9 * k); limb([[x, y - 13 * k * q], [x, y + 13 * k * q]], `rgba(255,255,250,${0.75 * a})`, 0.9 * k); };
  const cloud = (x, y, k, a = 0.9, c = '255,250,240') => { for (const [u, w, h] of [[-44, 42, 12], [-14, 48, 18], [24, 46, 16], [54, 34, 11]]) oval(x + u * k, y - (h - 12) * k, w * k, h * k, `rgba(${c},${a})`); };
  const waveline = (x0, y0, x1, y1, now, a = 1, m = 6) => { for (let n = 0; n < m; n++) { const u = u1(n / m + now * 0.18); oval(lerp(x0, x1, u), lerp(y0, y1, u) - Math.sin(u * Math.PI) * 10, 2, 2, `rgba(255,250,214,${a * Math.sin(Math.PI * u)})`); } };
  /** 塔里：一位或两位佛。原点在门洞中间，门洞半宽约 22 */
  const two = (now, on, half) => { buddha(lerp(0, -10, half), 10, now, { r: 9.5, halo: 0, still: 1 }); if (on > 0.02) buddha(lerp(26, 11, on), 10, now + 2, { r: 9.5, halo: 0, still: 1, a: cl(on * 2) }); box(-24, 24, 48, 7, '#f0b451'); };
  // ── 灵鹫山：塔从 TX 这里升起来 ──
  const TX = 152;
  const hill = ({ now, p }) => {
    const v = jolt(cam(p, now), p.quake, now); S.peak(v, now, { time: 'day', crag: 0 }); const lift = p.float, r = p.rise;
    if (p.ray > 0.02) { g.fillStyle = `rgba(34,30,84,${0.42 * cl(p.ray * 1.4)})`; g.fillRect(-1600, -900, 3600, 2200); }
    lens(v, 1, () => {
      const y = r < 0.66 ? lerp(470, 240, r / 0.66) : lerp(240, 116, (r - 0.66) / 0.34), K1 = 0.86;
      listeners(-620, 78, 203, 23, 3, 0.5, now, { lay: 0.4 }); listeners(410, 1000, 203, 19, 3, 0.5, now, { face: -1, o: 90 });
      if (p.crack > 0.02) S.rift(TX, 236, 176 * (0.6 + 0.4 * p.crack), p.crack * (r > 0.9 ? 0.8 : 1));
      if (r > 0.01) { g.save(); g.beginPath(); g.rect(-700, -900, 1700, r < 0.66 ? 1140 : 1500); g.clip(); stupa(TX, y, K1, now, { open: p.open, air: r > 0.7 ? 1 : 0, inside: () => two(now, p.two, p.half) }); g.restore(); if (r < 0.66 && r > 0.03) { shape('#6a3c34', () => { g.moveTo(TX - 86, 240); g.quadraticCurveTo(TX, 252, TX + 86, 240); g.quadraticCurveTo(TX, 262, TX - 86, 240); }); for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.8); oval(TX - 90 + n * 12, 242 - Math.sin(u * Math.PI) * 24, 2.4, 2, '#a27a5e'); } } }
      if (p.say > 0.02) for (let n = 0; n < 12; n++) { const u = u1(n / 12 + now * 0.2), t = n * 0.9; oval(TX + Math.cos(t) * (20 + u * 110), 46 + Math.sin(t) * (12 + u * 70), 2.6, 2.6, `rgba(255,248,206,${p.say * Math.sin(Math.PI * u)})`); }
      seat(PEAK.seat, 232, 1); const up = cl(p.up); if (p.up < 1.5) buddha(lerp(PEAK.seat, TX + 74, up), lerp(PEAK.light, 62, up), now, { bright: 1 + p.ray * 0.15 });
      if (p.ray > 0.02) { for (const [a, w] of [[0.12, 150], [Math.PI + 0.12, 190], [Math.PI * 1.5, 120], [Math.PI * 1.25, 100], [Math.PI * 1.75, 100]]) beam(PEAK.seat, 134, a, 1300, w, p.ray, '255,244,200', 0.62); oval(PEAK.seat, 134, 3.4, 3.4, '#ffffff'); }
      bodhisattva('pratibhana', 250, 158 - lift * 40, now, { r: 10 });
      const st = p.stand, sway = cl(p.crack * 1.4), F = [['kashyapa', 34, 62, 246], ['subhuti', -18, 24, 250], ['maudgalyayana', 272, 250, 252], ['shariputra', 226, 214, 246]];
      F.forEach(([w, x, x0, y0], i) => { const xx = lerp(x0, x, sway), yy = y0 - lift * (46 + i * 9) + Math.sin(now * 1.1 + i) * 3 * lift, f = i > 1 ? (p.crack > 0.1 && r < 0.95 ? -1 : (i > 1 && r > 0.95 ? -1 : 1)) : 1; if (lift > 0.05) cloud(xx, yy + 6, 0.42, 0.85 * lift); const sit = 1 - cl(st * 1.6); person(w, xx, yy, { face: f, sit, seat: 9, legs: sit > 0.95 ? 'cross' : 'front', step: st > 0.08 && st < 0.9 ? now * 7 : null, h1: r > 0.4 || sit > 0.9 ? [18, sit > 0.9 ? -40 : -66] : [22, -56], h2: r > 0.4 || sit > 0.9 ? [17, sit > 0.9 ? -38 : -64] : [-14, -50], nod: r > 0.5 ? -0.34 : 0.1 }); });
    });
  };
  // ── 半空中的法会 ──
  const TS = 318;
  const sky = ({ now, p }) => {
    const v = jolt(cam(p, now), p.quake, now); wash(['#2f6f9c', '#74b4c6', '#d8e4c8', '#f7e2b4'], -160, 240); lens(v, 0.14, () => { glow(60, 14, 100, 0.5, '255,232,176'); oval(60, 14, 16, 16, '#fff0c4'); }); lens(v, 0.4, () => { for (let n = 0; n < 9; n++) cloud(-520 + n * 170 + Math.sin(now * 0.2 + n) * 6, 190 + RN[n] * 40, 1.1, 0.5); });
    lens(v, 1, () => {
      for (let n = -8; n < 14; n++) cloud(n * 124, 262 + (n % 2) * 6, 1.5, 0.95, '246,236,224'); box(-1600, 262, 3600, 700, '#f0e4d6');
      S.tower(now, 1, { x: TS, k: 0.86 });
      listeners(-620, 60, 222, 24, 3, 0.5, now, { lay: 0.4 }); listeners(420, 1000, 222, 19, 3, 0.5, now, { face: -1, o: 90 });
      const sh = p.bow > 0.5 && p.bow < 1.5 ? p.bow : 0; monk('kashyapa', 30, 256, { now }); monk('ananda', 74, 260, { now });
      const ask = p.ask, sit = p.sit > 0.5; const say = cl(Math.max(ask, p.gone, 1 - p.wen) * 1.4), SX = lerp(-14, 136, say); if (sit) monk('shariputra', 128, 258, { now, nod: sh * 0.5 }); else if (say < 0.04) monk('shariputra', SX, 258, { now }); else person('shariputra', SX, 262, { step: say > 0.04 && say < 0.96 ? SX / 7 : undefined, nod: sh * 0.52, lean: ask * 0.08, h1: ask > 0.3 ? [32, -60 + Math.sin(now * 3) * 3] : sh > 0.3 ? [14, -44] : [18, -52], h2: [14, -48], breath: Math.sin(now * 1.3) * 0.5 });
      if (p.zhi > 0.02) bodhisattva('190,206,255', 178, 170, now, { r: 9.5 + 2.5 * p.zs, a: p.zhi, bright: 1 + 0.4 * p.zs }); if (p.wen > 0.02) bodhisattva('manjushri', 92, 160, now, { r: 10 + 2.5 * p.ws, a: p.wen, bright: 1 + 0.4 * p.ws });
      const q = p.girl, m = p.man, X = 222, Y = 262; if (p.gone < 0.5 && q > 0.02) {
        const change = Math.sin(cl(m) * Math.PI); glow(X, Y - 34, 60 + change * 70, 0.55 + 0.4 * change, '170,240,230');
        const bow = p.bow > 1.05 ? cl(p.bow - 1) : 0, gm = p.gem, reach = cl(gm * 3) * (1 - p.turn); const o = { k: 0.66, face: p.turn > 0.5 ? -1 : 1, lean: bow * 0.42, nod: bow * 0.35, h1: gm > 0.02 && p.turn < 0.5 ? [lerp(20, 34, cl(gm * 2 - 0.6)), -62] : bow > 0.1 ? [26, -58] : p.turn > 0.5 ? [14, -46] : [16, -60], h2: gm > 0.02 && p.turn < 0.5 ? [lerp(18, 32, cl(gm * 2 - 0.6)), -58] : bow > 0.1 ? [24, -55] : undefined, breath: Math.sin(now * 1.6) * 0.5 };
        fade(cl(q * 2.4), () => person(m > 0.5 ? 'dragonboy' : 'dragongirl', X, Y, o)); if (q < 0.98 || change > 0.05) for (let n = 0; n < 14; n++) { const t = n * 0.45 + now * 1.6, R0 = 16 + (n % 4) * 7; oval(X + Math.cos(t) * R0, Y - 8 - u1(n / 14 + now * 0.3) * 80, 2.2, 2.6, `rgba(200,248,240,${q < 0.98 ? 1 - q * 0.6 : change})`); }
        if (change > 0.05) { const z = change; fade(z * 0.9, () => { oval(X, Y - 34, 20, 42, '#f4fffa'); }); }
        if (gm > 0.02) { const u = cl(gm * 1.9 - 0.9), hx = X + 0.66 * lerp(20, 34, cl(gm * 2 - 0.6)) + 2, hy = Y - 44; gem(lerp(hx, TS - 11, u), lerp(hy, 182, u) - Math.sin(u * Math.PI) * 18, 1 - u * 0.25, now); if (u > 0.9) glow(TS, 182, 60, 0.9); }
      }
    });
  };
  const nightworld = (x, y, k, i, on, now) => put(x, y + Math.sin(now * 0.7 + i) * 2, k, () => { if (on > 0.03) glow(0, -18, 92, 0.6 * on, '255,226,150'); const c = (a, b) => (on > 0.5 ? a : b); poly([[-46, 0], [46, 0], [28, 16], [8, 30], [-12, 24], [-32, 12]], c('#7fb0c4', '#2a2a58')); oval(0, 0, 47, 8, c('#bfe4ea', '#34366a')); tree(-24, 0, 0.36, c('#e0b85a', '#2c3f68'), c('#c0943c', '#25345a')); for (let n = 0; n < 3; n++) sitter(-14 + n * 12, 3, 0.36, n + i, { dark: on < 0.5 }); if (on > 0.4) buddha(28, -18, now, { r: 6, halo: 0, still: 1, a: on }); });
  /** 琉璃大地：n 坐满了多少（0–1），一排排宝树，越远越小 */
  const crystal = ({ now, p }) => { const v = cam(p, now); wash(['#24407c', '#6f9ec8', '#f3dcb8'], -140, 130); lens(v, 0.14, () => stars(0.4, now)); lens(v, 1, () => {
    flat(112, '#4f9cc0'); { const q = g.createLinearGradient(0, 112, 0, 340); q.addColorStop(0, '#9fd4e0'); q.addColorStop(1, '#2f78a4'); g.fillStyle = q; g.fillRect(-1600, 112, 3600, 900); } for (let n = -20; n < 26; n++) limb([[200 + (n * 40 - 200) * 0.4, 112], [200 + (n * 40 - 200) * 4, 460]], 'rgba(255,224,140,.55)', 1.4); for (const y of [118, 128, 144, 168, 202, 250, 316]) limb([[-1500, y], [1900, y]], 'rgba(255,224,140,.55)', 1.4);
    let i = 0; [[120, 0.17, 30], [134, 0.26, 44], [156, 0.4, 64], [192, 0.62, 100], [248, 0.92, 150], [330, 1.35, 230]].forEach(([y, k, gap], r) => { for (let n = -9; n <= 9; n++) { const x = 200 + (n + (r % 2) * 0.5) * gap; if (Math.abs(n) > (r < 2 ? 9 : r < 4 ? 5 : r < 5 ? 3 : 1)) continue; i++; const ord = r === 5 ? 1.04 : (Math.abs(n) * 0.75 + (4 - r) * 1.1) / 9.6, on = cl((p.n * 1.25 - ord) * 6); if (on < 0.02) continue; const h = y + 2; if (r > 1) { tree(x + 2, h, k * on * 1.05, '#e6bd5c', '#c4953a'); for (let q = 0; q < 5; q++) oval(x + (RN[i + q] - 0.5) * 60 * k, h - (56 + RN[i + q + 9] * 46) * k, 3 * k, 3 * k, ['#e98a7a', '#8fe0d4', '#fff6d6'][q % 3]); seat(x, h + 6 * k, k * 0.55); if (r > 3 || (r === 3 && Math.abs(n) < 3)) buddha(x, h - 40 * k, now + i, { r: 12 * k, a: on, halo: 0, still: 1 }); else { oval(x, h - 38 * k, 17 * k, 20 * k, `rgba(255,222,140,${0.4 * on})`); oval(x, h - 38 * k, 9 * k, 10 * k, '#fff8de'); } } else { oval(x, h - 12 * k, 26 * k, 30 * k, `rgba(255,222,140,${0.35 * on})`); oval(x, h - 12 * k, 12 * k, 14 * k, '#fff8de'); } } });
  }); };
  const past = (x, y, now, o = {}) => person('pastking', x, y, { breath: Math.sin(now * 1.3) * 0.5, ...o });
  const crownAt = (x, y, k) => put(x, y, k, () => { poly([[-16, 0], [-18, -16], [-9, -8], [0, -21], [9, -8], [18, -16], [16, 0]], '#f4cf7d'); box(-16, -4, 32, 6, '#e0a040', 1); oval(0, -9, 2.6, 2.6, '#c2413c'); for (const s of [-1, 1]) oval(s * 18, -17, 2, 2, '#fff0c0'); });
  const pail = (x, y, k) => put(x, y, k, () => { limb([[-9, -17], [0, -34], [9, -17]], '#8a5a34', 1.8); shape('#a5643a', () => { g.moveTo(-11, -18); g.lineTo(11, -18); g.lineTo(8.6, 0); g.lineTo(-8.6, 0); }); limb([[-10.4, -12], [10.4, -12]], '#e0b060', 2); oval(0, -18, 11, 3.2, '#8fd0dc'); });
  const straw = (x, y, k, rot = 0) => put(x, y, k, () => { for (let n = 0; n < 11; n++) limb([[-26, -8 + n * 1.6], [26 + RN[n] * 6, -10 + n * 2]], n % 2 ? '#e3c46c' : '#c9a548', 2.4); limb([[-6, -11], [-6, 11]], '#8a5a34', 3); limb([[10, -11], [10, 11]], '#8a5a34', 3); }, rot);
  const sumeru = (x, y, k, rot = 0) => put(x, y, k, () => { poly([[-60, 0], [-44, -34], [-34, -40], [-24, -84], [-12, -92], [0, -132], [12, -94], [24, -86], [36, -40], [46, -34], [60, 0]], '#7f9ac0'); poly([[0, -132], [12, -94], [24, -86], [36, -40], [46, -34], [60, 0], [10, 0], [16, -44], [4, -84]], '#5f789f'); poly([[-12, -92], [0, -132], [12, -94], [5, -100], [0, -92], [-5, -101]], '#fdf6e6'); limb([[-44, -34], [46, -34]], '#f0d487', 2.4); limb([[-24, -84], [24, -86]], '#f0d487', 2.4); }, rot);
  const forest = (v, now, time) => S.forest(v, now, { time, deep: 0.3 });
  return {
    hill, hillUp: hill, hillRay: hill, hillOpen: hill, hillFloat: hill, sky, skyTalk: sky, skyDeva: sky, skyGirl: sky, skyGem: sky, skyEnd: sky, seats: crystal, seatsWide: crystal,
    /** 多宝佛的塔，从一个世界到另一个世界，等过了数不清的年月 */
    ages({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#0c1034', '#2c2a62', '#6d4a80'] }); lens(v, 1, () => { for (let n = 0; n < 5; n++) { const x = -60 + n * 130, y = 90 + (n % 2) * 70; nightworld(x, y + 40, 0.5, n, 0.3 + 0.3 * Math.sin(now + n), now); } const y = 226 + Math.sin(now * 0.6) * 5; stupa(200, y, 0.72, now, { air: 1 }); for (let n = 0; n < 24; n++) { const u = u1(RN[n] + now * 0.05), t = RN[n + 40] * TAU; oval(200 + Math.cos(t) * (60 + u * 260), 130 + Math.sin(t) * (40 + u * 170), 1.8, 1.8, `rgba(240,230,255,${0.8 * Math.sin(Math.PI * u)})`); } }); },
    /** 近景：两扇大门 */
    ...Object.fromEntries(['inside', 'insideTwo'].map((nm) => [nm, ({ now, p }) => { const v = cam(p, now); wash(['#2f6f9c', '#8fc0c8', '#f7e2b4'], -140, 260); lens(v, 1, () => {
      box(-700, -400, 1800, 1200, '#f3e2bd'); for (const s of [-1, 1]) { box(200 + s * 170 - 18, -300, 36, 800, '#e0bf86'); limb([[200 + s * 150, -300], [200 + s * 150, 500]], '#f0b451', 5); for (let n = 0; n < 7; n++) oval(200 + s * 170, -40 + n * 46, 7, 7, ['#c2413c', '#3a979c', '#f0b451'][n % 3]); for (let n = 0; n < 9; n++) oval(200 + s * (250 + (n % 3) * 70), -10 + Math.floor(n / 3) * 90, 9, 9, ['#e98a7a', '#8fe0d4', '#f0b451'][n % 3]); }
      box(-700, 246, 1800, 400, '#dcbf8c'); limb([[-700, 246], [1100, 246]], '#f0b451', 6);
      g.save(); g.beginPath(); g.moveTo(84, 246); g.lineTo(84, 110); g.bezierCurveTo(60, 20, 160, -10, 200, -30); g.bezierCurveTo(240, -10, 340, 20, 316, 110); g.lineTo(316, 246); g.closePath(); g.clip(); box(60, -60, 300, 330, '#6d3a2c'); const o = p.open; glow(200, 130, 230, 0.95 * o, '255,226,150'); box(120, 212, 160, 16, '#e0a040', 4); box(110, 226, 180, 22, '#c2413c', 4); for (let n = 0; n < 9; n++) oval(126 + n * 18.5, 211, 10, 6, n % 2 ? '#f6b9c2' : '#e58a9c');
      const h = p.half; buddha(lerp(200, 160, h), 162, now, { r: 21 }); if (p.two > 0.02) buddha(lerp(330, 240, p.two), 162, now + 3, { r: 21, a: cl(p.two * 3) });
      for (const s of [-1, 1]) { const w = lerp(118, 16, o), x0 = 200 + s * 118; poly([[x0, -60], [x0 - s * w, -60 + 0], [x0 - s * w, 246], [x0, 246]], '#a8543a'); limb([[x0 - s * w, -60], [x0 - s * w, 246]], '#f0b451', 5); if (o < 0.9) for (let r = 0; r < 5; r++) for (let n = 0; n < 3; n++) oval(x0 - s * w * (0.24 + n * 0.27), 20 + r * 50, 6 * (0.3 + 0.7 * (1 - o)), 6, '#f0b451'); }
      if (o < 0.5) box(150, 118 - o * 200, 100, 13, '#7a4a2a', 3); g.restore(); curve('#f0b451', 9, () => { g.moveTo(84, 246); g.lineTo(84, 110); g.bezierCurveTo(60, 20, 160, -10, 200, -30); g.bezierCurveTo(240, -10, 340, 20, 316, 110); g.lineTo(316, 246); });
      if (o > 0.1) poly([[92, 250], [308, 250], [420, 520], [-20, 520]], `rgba(255,240,190,${0.4 * o})`);
    }); }])),
    far({ now, p }) { const v = cam(p, now), head = lerp(520, -620, p.on); S.space(v, now, { clouds: 0, cs: ['#0a0e2c', '#1b1f52', '#3f3570'] }); lens(v, 1, () => { const q = g.createLinearGradient(head, 0, head + 900, 0); q.addColorStop(0, 'rgba(255,240,196,0)'); q.addColorStop(0.12, 'rgba(255,240,196,.45)'); q.addColorStop(1, 'rgba(255,236,186,.28)'); poly([[head, 150], [head + 260, 116], [1900, 40], [1900, 250], [head + 260, 178]], q); for (let r = 0; r < 3; r++) for (let n = 0; n < 11; n++) { const i = r * 11 + n, x = -600 + n * 108 + (r % 2) * 54 + RN[i] * 26; if (Math.abs(x - p.cx) > 420) continue; nightworld(x, [76, 172, 262][r] + RN[i + 40] * 16, [0.6, 0.9, 0.72][r], i, cl((x - head) / 90), now); } }); },
    /** 一位佛离开自己的世界，带着侍者动身 */
    turnround({ now, p }) { const v = cam(p, now); S.space(v, now, { cs: ['#141a48', '#3a3a78', '#a8788e'] }); lens(v, 1, () => { const u = p.go; for (const [x, y, k] of [[-40, 60, 0.5], [420, 90, 0.6], [340, 30, 0.4]]) nightworld(x, y, k, 2, 1, now); oval(110, 236, 150, 16, '#bfe4ea'); poly([[-40, 236], [260, 236], [200, 290], [60, 286]], '#7fb0c4'); tree(40, 236, 1, '#e6bd5c', '#c4953a'); seat(110, 238, 0.7); for (let n = 0; n < 4; n++) monk(['monk', 'nun', 'monk3', 'monk2'][n], 6 + (n % 2) * 26 + (n > 1 ? 170 : 0), 244 + (n % 2) * 8, { now, k: 0.66, face: n > 1 ? -1 : 1, palm: 1, nod: -0.1 * u }); const x = lerp(110, 300, u), y = lerp(174, 92, u); for (let n = 0; n < 10; n++) oval(lerp(110, x, n / 10), lerp(174, y, n / 10), 2.2, 2.2, `rgba(255,248,214,${0.25 + n * 0.06})`); buddha(x, y, now, { r: 14 }); bodhisattva('255,214,170', x - 30, y + 18, now, { r: 6, seat: 0, a: cl(u * 3) }); }); },
    /** 山和海让开，地面变成一整块琉璃 */
    clear({ now, p }) { const v = cam(p, now), k = p.k; wash(['#2f5a8c', '#7fb0cc', '#f3dcb8'], -140, 200); lens(v, 1, () => { fade(1 - cl(k * 1.4 - 0.4), () => { put(60, 214, 1, () => { g.scale(1, Math.max(0.01, 1 - k)); sumeru(0, 0, 1.2); }); for (const [x, q] of [[-90, 0.8], [190, 0.7], [330, 1], [470, 0.8]]) put(x, 214, 1, () => { g.scale(1, Math.max(0.01, 1 - k)); poly([[-70 * q, 0], [-20 * q, -90 * q], [6 * q, -76 * q], [30 * q, -110 * q], [80 * q, 0]], '#6f8a86'); poly([[30 * q, -110 * q], [80 * q, 0], [20 * q, 0]], '#587270'); }); }); flat(212, '#3f8ba0'); for (let n = 0; n < 24; n++) { const x = -300 + RN[n] * 1000, y = 222 + RN[n + 30] * 70; limb([[x, y], [x + 26, y + Math.sin(now * 2 + n) * 2]], `rgba(226,246,240,${0.7 * (1 - k)})`, 2); }
      const w = k * 1000; { const q = g.createLinearGradient(0, 212, 0, 330); q.addColorStop(0, '#9fd4e0'); q.addColorStop(1, '#3a84ac'); g.fillStyle = q; } g.fillRect(200 - w, 212, w * 2, 900); g.save(); g.beginPath(); g.rect(200 - w, 212, w * 2, 900); g.clip(); for (let n = -20; n < 26; n++) limb([[200 + (n * 40 - 200) * 0.8, 212], [200 + (n * 40 - 200) * 4, 460]], 'rgba(255,224,140,.6)', 1.6); for (const y of [214, 224, 242, 270, 312]) limb([[-1500, y], [1900, y]], 'rgba(255,224,140,.6)', 1.6); g.restore();
      for (const s of [-1, 1]) if (k < 0.98) glow(200 + s * w, 212, 40, 0.9); for (let n = 0; n < 5; n++) { const u = cl(k * 1.4 - n * 0.08), x = 60 + n * 70; put(x, lerp(214, 40 - n * 6, u), 0.5 * (1 - u * 0.4), () => { oval(0, 6, 52, 14, 'rgba(255,250,240,.9)'); S.hut(-16, 4, 0.7, 1); S.mini(18, 4, 1.1, n); S.mini(30, 5, 0.9, n + 2); }); } }); },
    sumeru({ now, p }) { const v = cam(p, now); S.sky('dawn', v, now, { sun: [330, 110, 20], hills: ['#9a7a9c', '#8a7a94'], y: 210 }); lens(v, 1, () => { flat(222, '#b98f70'); for (let n = 0; n < 16; n++) S.mini(-120 + n * 44, 236 + (n % 2) * 6, 0.7, n, 0); const t = p.t, hold = cl(t * 2.4), fly = cl((t - 0.5) * 2); person('strong', 120, 262, { k: 1.75, lean: fly > 0.05 ? 0.2 : -0.06, h1: fly > 0.05 ? [34, -92] : [12, lerp(-70, -112, hold)], h2: fly > 0.05 ? [30, -78] : [-2, lerp(-66, -110, hold)], nod: -0.2 }); { const x = lerp(128, 318, fly), y = lerp(lerp(170, 66, hold), 64, fly) - Math.sin(fly * Math.PI) * 30; sumeru(x, y, lerp(0.8, 0.16, fly), fly * 3); if (fly > 0.05) for (let n = 1; n < 6; n++) { const q = Math.max(0, fly - n * 0.03); oval(lerp(128, 318, q), lerp(66, 64, q) - Math.sin(q * Math.PI) * 30 - 24, 9 - n, 9 - n, `rgba(255,250,236,${0.5 - n * 0.08})`); } } }); },
    /** 天空被捏进拳头：星星都往他手里流，天只剩一片空白 */
    fist({ now, p }) { const v = cam(p, now), o = cl(p.on); wash([`rgb(${Math.round(lerp(14, 232, o))},${Math.round(lerp(18, 214, o))},${Math.round(lerp(60, 196, o))})`, `rgb(${Math.round(lerp(60, 246, o))},${Math.round(lerp(50, 232, o))},${Math.round(lerp(120, 210, o))})`], -140, 230); lens(v, 1, () => { flat(226, '#b98f70'); const HX = 236, HY = 150; for (let n = 0; n < 70; n++) { const u = cl(o * 1.7 - RN[n] * 0.7), x = lerp(-200 + RN[n + 20] * 800, HX, u * u), y = lerp(-100 + RN[n + 90] * 300, HY, u * u); if (u < 0.97) oval(x, y, 1.8, 1.8, `rgba(255,250,226,${0.95})`); } person('strong', 180, 250, { k: 1.3, step: now * 4, h1: [43, -77], h2: [-14, -44] }); glow(HX, HY, 44, 0.95 * o, '120,130,240'); oval(HX, HY, 11, 11, '#1c2258'); for (let n = 0; n < 8; n++) oval(HX + Math.cos(n * 2.1) * 7 * RN[n + 4], HY + Math.sin(n * 2.1) * 7, 1.1, 1.1, '#fff8dc'); for (let n = 0; n < 4; n++) limb([[HX - 7, HY - 8 + n * 5.2], [HX + 5, HY - 9 + n * 5.4]], '#a56b45', 4); }); },
    fire({ now, p }) { const v = cam(p, now); wash(['#3a1426', '#a8402a', '#f59a3a'], -120, 240); lens(v, 0.6, () => { for (let n = 0; n < 9; n++) S.flames(-260 + n * 110, 236, 90, 120 + RN[n] * 60, now + n); }); lens(v, 1, () => { flat(236, '#4a2028'); S.flames(20, 240, 60, 84, now); S.flames(392, 240, 70, 96, now + 2); const go = p.x < 256; glow(p.x, 190, 60, 0.6, '200,230,255'); person('strong', p.x, 252, { step: go ? p.x / 7 : null, lean: 0.24, h1: [6, -74], h2: [-8, -70] }); straw(p.x - 26, 184, 0.9, -0.5); for (let n = 0; n < 22; n++) { const u = u1(RN[n] + now * 0.3); oval(-60 + RN[n + 30] * 520, 250 - u * 260, 1.9, 1.9, `rgba(255,210,120,${Math.sin(Math.PI * u)})`); } for (let n = 0; n < 5; n++) S.flames(-40 + n * 118, 292, 70, 40, now + n * 2); }); },
    /** 最难的那件事，看上去最小：一个人讲给一个人听 */
    one({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'night' }); lens(v, 1, () => { flat(222, '#343a62'); S.hut(330, 232, 1.1, 0); S.thorn(60, 236, 1, 1); S.oil(202, 250, 1.3, now); monk('monk3', 156, 254, { now, nod: 0.06, h1: [28, -46 + Math.sin(now * 2) * 3], h2: [16, -34] }); person('child', 246, 254, { face: -1, k: 0.72, sit: 1, seat: 9, legs: 'cross', lean: 0.1, h1: [15, -38], h2: [13, -36] }); waveline(174, 198, 238, 208, now, 0.9, 5); }); },
    crown({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'day' }); lens(v, 1, () => { const o = p.off; S.throne(130, 236, 1); const h = cl(o * 1.6), e = h * h * (3 - 2 * h); past(182, 242, now, { nod: 0.06, h1: [lerp(8, 34, e), lerp(-108, -92, e)], h2: [lerp(-4, 30, e), lerp(-108, -88, e)] }); if (o < 0.99) crownAt(lerp(184, 222, e), lerp(138, 146, e), 0.72); else crownAt(258, 142, 0.72); person('prince2', 264, 242, { face: -1, nod: 0.24, h1: [18, -62], h2: [17, -60] }); person('steward', 342, 242, { face: -1, h1: [24, -84] }); const r = Math.sin(now * 9) * 0.3; put(317, 154, 1, () => { limb([[0, 0], [0, 8]], '#8a5a34', 3); shape('#f0b451', () => { g.moveTo(-3, 8); g.quadraticCurveTo(-7, 16, -11, 25); g.lineTo(11, 25); g.quadraticCurveTo(7, 16, 3, 8); }); oval(0, 27, 3, 3, '#a8693c'); }, r); }); },
    seer({ now, p }) { const v = cam(p, now); S.palace(v, now, { time: 'dusk' }); lens(v, 1, () => { past(156, 246, now, { lean: 0.1, nod: 0.1, h1: [18, -66], h2: [17, -63] }); person('seerman', 256, 244, { face: -1, h1: [28, -52], h2: [12, -44], nod: 0.04 }); limb([[228, 246], [226, 150]], '#8a5a34', 4); person('steward', 350, 244, { face: -1, nod: 0.1 }); waveline(240, 158, 168, 172, now, 0.8, 5); }); },
    uphill({ now, p }) { const v = cam(p, now); forest(v, now, 'day'); lens(v, 1, () => { const x = p.x, go = x < 294; poly([[-900, 330], [-900, 262], [400, 236], [1300, 226], [1300, 262], [400, 268]], '#dcc08c'); const y = (q) => 262 - q * 0.05; person('seerman', x + 62, y(x + 62), { step: go ? x / 6 : null, h1: [22, -54] }); limb([[x + 85, y(x + 85) + 2], [x + 83, y(x) - 92]], '#8a5a34', 4); past(x, y(x), now, { step: go ? x / 6 + 1 : null, h1: [18, -56] }); }); },
    /** 奴仆的活：光挑着水桶、背着草 */
    chores({ now, p }) { const v = cam(p, now); forest(v, now, 'dawn'); lens(v, 1, () => { S.leafhut(338, 240, 1.2, 0); for (let n = 0; n < 7; n++) limb([[62 + n * 5, 250], [66 + n * 5, 226 - (n % 3) * 5]], '#7a5236', 4); straw(44, 248, 1, 0); S.basket(116, 250, 1); for (let n = 0; n < 6; n++) oval(104 + n * 5, 231 - (n % 2) * 3, 4, 4, n % 2 ? '#e0603f' : '#f0b451'); const x = p.x, go = x < 230, b = go ? Math.abs(Math.sin(now * 5)) * 3 : 0; curve('#8a5a34', 4.4, () => { g.moveTo(x - 46, 176 - b); g.quadraticCurveTo(x, 162 - b, x + 46, 176 - b); }); for (const s of [-1, 1]) { limb([[x + s * 44, 176 - b], [x + s * 44, 206 - b]], '#c9a26a', 1.6); pail(x + s * 44, 238 - b, 1); } past(x, 252, now, { step: go ? x / 6 : null, h1: [22, -72 - b], h2: [-20, -72 - b] }); person('seerman', 338, 246, { sit: 1, seat: 9, legs: 'cross', face: -1, k: 0.9 }); }); },
    feet({ now, p }) { const v = cam(p, now), y = p.year; forest(v, now, 'night'); lens(v, 1, () => { S.couch(180, 252, 1, '#b08a5a', '#8a6638'); S.sleeper('seerman', 176, 220, 1, now, 1); past(252, 254, now, { face: -1, sit: 1, seat: 9, legs: 'cross', nod: 0.2, lean: 0.08, h1: [22, -34], h2: [18, -30] }); S.oil(80, 250, 1.1, now); for (let n = 0; n < 12; n++) { const u = u1(n / 12 + now * 0.12); put(420 - u * 460, 60 + u * 190 + Math.sin(now + n * 2) * 8, 0.9, () => oval(0, 0, 4.4, 2, n % 3 ? '#8fb07a' : '#e0b05a', now + n), 0); } }); },
    /** 提婆达多：一个人背着大家站在暮色里 */
    deva({ now, p }) { const v = cam(p, now); S.wild(v, now, { time: 'dusk' }); lens(v, 1, () => { flat(222, '#8a5f58'); poly([[-900, 240], [100, 236], [330, 244], [1300, 238], [1300, 262], [330, 270], [-900, 266]], '#b98a70'); person('devadatta', 236, 254, { face: 1, nod: 0.12, h1: [10, -40], breath: Math.sin(now * 1.2) * 0.5 }); poly([[230, 256], [246, 256], [380, 282], [340, 284]], 'rgba(60,30,50,.3)'); for (let n = 0; n < 6; n++) walker(-10 + n * 22, 246 + (n % 2) * 5, 0.86, n, { face: 1 }); S.thorn(350, 246, 1); }); },
    sea: (o) => ocean(o), seaAll: (o) => ocean(o),
    /** 海底的龙宫：龙王和八岁的女儿 */
    palace({ now, p }) { const v = cam(p, now); wash(['#0e3a5c', '#1f6f8a', '#3f9ca4'], -140, 260); lens(v, 0.5, () => { for (let n = 0; n < 6; n++) poly([[60 + n * 70, -300], [90 + n * 70, -300], [40 + n * 90, 400], [-20 + n * 90, 400]], 'rgba(200,244,240,.09)'); }); lens(v, 1, () => { flat(238, '#2a7c88'); for (const x of [30, 122, 290, 382, -70, 482]) { box(x - 9, 40, 18, 200, '#e98a7a', 4); box(x + 2, 40, 7, 200, '#c4633f', 3); oval(x, 40, 17, 8, '#f6d98c'); oval(x, 238, 16, 6, '#f6d98c'); } S.vault(-90, 502, 42, 40, '#3aa79c', '#2a7c78', '#f6d98c'); for (const [x, k, c] of [[-10, 1, '#e0603f'], [346, 1.1, '#e98a7a'], [440, 0.9, '#e0603f'], [70, 0.7, '#f0a07a']]) for (let n = 0; n < 5; n++) curve(c, 5 * k, () => { g.moveTo(x, 246); g.quadraticCurveTo(x + (n - 2) * 9 * k, 226, x + (n - 2) * 13 * k + Math.sin(now + n) * 2, 214 - (n % 2) * 14 * k); });
      person('dragonking', 262, 248, { k: 1.12, face: -1, h1: [16, -56], nod: 0.14 }); person('dragongirl', 190, 250, { k: 0.66, nod: -0.16, h1: [20, -60], h2: [17, -56] }); gem(204, 208, 0.8, now); for (let n = 0; n < 16; n++) { const u = u1(RN[n] + now * 0.12); g.beginPath(); g.arc(40 + RN[n + 20] * 340 + Math.sin(now + n) * 5, 250 - u * 270, 1.5 + RN[n + 9] * 2.6, 0, TAU); g.strokeStyle = 'rgba(220,250,246,.7)'; g.lineWidth = 1.2; g.stroke(); } for (let n = 0; n < 6; n++) { const u = u1(n / 6 + now * 0.05), x = -60 + u * 540, y = 90 + (n % 3) * 40; put(x, y, 0.8, () => { oval(0, 0, 9, 4.6, ['#f0b451', '#f6d6e0', '#e98a7a'][n % 3]); poly([[-7, 0], [-15, -5], [-15, 5]], ['#f0b451', '#f6d6e0', '#e98a7a'][n % 3]); }); } }); },
    /** 佛从前的许多世：每一小块地上都亮过一盏 */
    lives({ now, p }) { const v = cam(p, now); S.sky('dusk', v, now, { sun: [80, 120, 18], hills: ['#7a4a78', '#5f3f68'], y: 150 }); lens(v, 1, () => { flat(150, '#4a3558'); for (let r = 0; r < 7; r++) for (let n = 0; n < 26; n++) { const i = r * 26 + n, y = 158 + r * r * 3 + r * 6, k = 0.5 + r * 0.2, x = 200 + (n - 12.5 + RN[i % 500] * 0.7) * 34 * k, on = 0.5 + 0.5 * Math.sin(now * 0.8 + i * 1.7); oval(x, y, 7 * k, 5 * k, `rgba(255,190,110,${0.22 + 0.2 * on})`); oval(x, y - 1.5 * k, 2.2 * k, 3.2 * k, `rgba(255,240,200,${0.55 + 0.45 * on})`); } buddha(200, 96, now, { r: 16 }); }); },

    /** 南方的世界：宝树下的佛，两个世界一起震动 */
    south({ now, p }) { const v = jolt(cam(p, now), p.quake, now), o = p.on; wash(['#2c5a94', '#8fc6d8', '#f7e6c0'], -140, 210); lens(v, 1, () => { flat(206, '#5fb0c4'); for (let n = -14; n < 20; n++) limb([[200 + (n * 50 - 200) * 0.7, 206], [200 + (n * 50 - 200) * 3, 420]], 'rgba(255,236,170,.6)', 1.5); for (const y of [210, 222, 242, 272]) limb([[-1500, y], [1900, y]], 'rgba(255,236,170,.6)', 1.5); if (o > 0.4) for (let n = 0; n < 14; n++) { const t = n / 14 * TAU + now * 0.05; beam(200, 146, t, 620, 60, cl(o * 2 - 0.8), '255,246,206', 0.32); } S.bodhi(200, 226, 1.05, now, { a: 0.5 * o, leaves: 0 }); for (let n = 0; n < 12; n++) oval(120 + RN[n] * 160, 20 + RN[n + 9] * 60, 4, 4, ['#e98a7a', '#8fe0d4', '#fff6d6'][n % 3]); seat(200, 234, 1); const u = cl(o * 1.6); if (u < 0.98) { const x = lerp(-60, 200, u), y = lerp(40, 146, u) - Math.sin(u * Math.PI) * 30; glow(x, y, 50, 0.9, '190,246,236'); oval(x, y, 8, 8, '#f6fffa'); } else buddha(200, 146, now, { r: 23 }); listeners(-500, 100, 214, 20, 3, 0.52, now, { lay: 0.6 }); listeners(300, 900, 214, 20, 3, 0.52, now, { face: -1, lay: 0.6, o: 70 }); }); S.flowers(now, o); },
  };
  /** 海上：文殊的莲花先升起来，然后几千朵 */
  function ocean({ now, p }) { const v = cam(p, now), w0 = cl(p.wen), al = p.all; S.ocean(v, now, { time: 'dawn', on: (w) => { glow(200, w(200), 150, 0.7, '255,226,150'); for (let n = 0; n < 26; n++) { const r = n % 3, x = -120 + (n * 67) % 640, t = cl(al * 1.8 - RN[n + 5] * 0.8); if (t <= 0.02) continue; const y = lerp(w(x) + 10, 20 + r * 46 + RN[n + 60] * 22, t), k = 0.55 + r * 0.2; S.lotus(x, y + 14 * k, 1.1 * k, '#f09aac', '#fbd3da'); oval(x, y - 6 * k, 9 * k, 10 * k, 'rgba(255,230,170,.45)'); oval(x, y - 6 * k, 5 * k, 5.6 * k, '#fffbe8'); if (t < 0.5) limb([[x - 12, w(x) + 4], [x + 12, w(x) + 4]], 'rgba(255,255,255,.7)', 2); }
      if (p.wen > 0.02) { const y = p.wen > 1.2 ? 60 : lerp(w(200) + 30, 92, w0), x = 200; if (p.wen < 1.2) { put(x, y + 34, 1.9, () => { for (let n = 0; n < 12; n++) { const t = (n - 5.5) / 5.5; shape(n % 2 ? '#fbd3da' : '#f09aac', () => { g.moveTo(t * 14, 0); g.quadraticCurveTo(t * 30 - 6, -6, t * 32, -15 + Math.abs(t) * 7); g.quadraticCurveTo(t * 26 + 5, -2, t * 14 + 3, 0); }); } S.lotus(0, 1, 0.9); }); bodhisattva('manjushri', x, y - 6, now, { r: 15, seat: 0 }); for (let n = 0; n < 9; n++) { const u = u1(n / 9 + now * 0.4); oval(x - 40 + n * 10, y + 30 + u * 50, 1.8, 2.8, `rgba(226,246,250,${1 - u})`); } } } } }); }
};

export const createFilm = (g, opt) => makeFilm(g, { beats: BEATS, start: START, sets }, opt);
